import { HANDBOOK_CHUNKS } from '../data/handbookChunks';
import { HandbookChunk, SourceCitation } from '../types';

const STOP_WORDS = new Set([
  'how', 'what', 'where', 'when', 'which', 'why', 'who', 'the', 'and', 'for', 'are', 'can', 'you',
  'with', 'about', 'does', 'give', 'have', 'make', 'need', 'used', 'best', 'good', 'some', 'your',
  'that', 'this', 'from', 'they', 'them', 'their', 'will', 'been', 'also', 'into', 'than', 'more',
  'were', 'was', 'been', 'have', 'has', 'had', 'should', 'would', 'could', 'tell', 'show', 'know',
  'exact', 'recommended'
]);

const OUT_OF_HANDBOOK_TERMS = [
  'bank of america', 'quantum', 'qubit', 'qiskit', 'martian', 'cypermethrin 25ec',
  'bitcoin', 'cryptocurrency', 'stock market', 'wall street', 'tesla', 'iphone',
  'android', 'javascript', 'python', 'react', 'chatgpt', 'openai', 'mars', 'nasa', 'spacex'
];

export function isOutOfHandbookQuery(query: string): boolean {
  const lower = query.toLowerCase();
  return OUT_OF_HANDBOOK_TERMS.some((term) => lower.includes(term));
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

// Compute Term Frequency (TF) vector for a document
function computeTF(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  const totalTokens = tokens.length || 1;
  for (const token of tokens) {
    tf.set(token, (tf.get(token) || 0) + 1);
  }
  for (const [key, val] of tf.entries()) {
    tf.set(key, val / totalTokens);
  }
  return tf;
}

// Inverse Document Frequency (IDF) index built from all chunks
const chunkTokensMap = new Map<string, string[]>();
const idfMap = new Map<string, number>();
const N = HANDBOOK_CHUNKS.length;

// Precompute tokens and IDF
HANDBOOK_CHUNKS.forEach((chunk) => {
  const combinedText = `${chunk.title} ${chunk.section} ${chunk.content} ${chunk.keywords.join(' ')}`;
  const tokens = tokenize(combinedText);
  chunkTokensMap.set(chunk.id, tokens);
  const uniqueTokens = new Set(tokens);
  for (const token of uniqueTokens) {
    idfMap.set(token, (idfMap.get(token) || 0) + 1);
  }
});

for (const [token, docCount] of idfMap.entries()) {
  idfMap.set(token, Math.log((N + 1) / (docCount + 1)) + 1);
}

// Precompute TF-IDF vector for each chunk
const chunkVectorsMap = new Map<string, Map<string, number>>();

HANDBOOK_CHUNKS.forEach((chunk) => {
  const tokens = chunkTokensMap.get(chunk.id) || [];
  const tf = computeTF(tokens);
  const tfidf = new Map<string, number>();
  for (const [token, tfVal] of tf.entries()) {
    const idfVal = idfMap.get(token) || 1;
    // Boost keyword matches and section titles
    let boost = 1.0;
    if (chunk.keywords.some(k => k.toLowerCase() === token)) boost += 1.5;
    if (chunk.title.toLowerCase().includes(token)) boost += 2.0;
    tfidf.set(token, tfVal * idfVal * boost);
  }
  chunkVectorsMap.set(chunk.id, tfidf);
});

// Calculate Cosine Similarity between two TF-IDF vectors
function cosineSimilarity(vecA: Map<string, number>, vecB: Map<string, number>): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const [token, valA] of vecA.entries()) {
    normA += valA * valA;
    if (vecB.has(token)) {
      dotProduct += valA * (vecB.get(token) || 0);
    }
  }

  for (const valB of vecB.values()) {
    normB += valB * valB;
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function searchHandbookChunks(
  query: string,
  topK: number = 5,
  similarityThreshold: number = 0.20
): { retrievedChunks: HandbookChunk[]; citations: SourceCitation[]; maxScore: number } {
  if (isOutOfHandbookQuery(query)) {
    return { retrievedChunks: [], citations: [], maxScore: 0 };
  }

  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) {
    return { retrievedChunks: [], citations: [], maxScore: 0 };
  }

  const queryTF = computeTF(queryTokens);
  const queryTFIDF = new Map<string, number>();
  for (const [token, tfVal] of queryTF.entries()) {
    const idfVal = idfMap.get(token) || Math.log(N + 1) + 1;
    queryTFIDF.set(token, tfVal * idfVal);
  }

  const scoredChunks: { chunk: HandbookChunk; score: number }[] = [];

  for (const chunk of HANDBOOK_CHUNKS) {
    const chunkTFIDF = chunkVectorsMap.get(chunk.id)!;
    const baseScore = cosineSimilarity(queryTFIDF, chunkTFIDF);

    let keywordBoost = 0;
    const lowerTitle = chunk.title.toLowerCase();
    const lowerContent = chunk.content.toLowerCase();
    const chunkKeywords = chunk.keywords.map((k) => k.toLowerCase());

    for (const token of queryTokens) {
      if (chunkKeywords.some((k) => k === token || k.includes(token) || token.includes(k))) {
        keywordBoost += 0.20;
      }
      if (lowerTitle.includes(token)) {
        keywordBoost += 0.25;
      }
      if (lowerContent.includes(token)) {
        keywordBoost += 0.08;
      }
    }

    keywordBoost = Math.min(0.60, keywordBoost);

    const finalScore = Math.min(1.0, baseScore + keywordBoost);
    scoredChunks.push({ chunk, score: finalScore });
  }

  // Sort descending by similarity score
  scoredChunks.sort((a, b) => b.score - a.score);

  const maxScore = scoredChunks[0]?.score || 0;

  // Filter out chunks below similarity threshold
  const filtered = scoredChunks.filter((item) => item.score >= similarityThreshold).slice(0, topK);

  const retrievedChunks = filtered.map((f) => f.chunk);
  const citations: SourceCitation[] = filtered.map((f) => ({
    page: f.chunk.page,
    source: f.chunk.source,
    section: f.chunk.section,
    chunkId: f.chunk.id,
    snippet: f.chunk.content.slice(0, 150) + '...',
    similarityScore: Number(f.score.toFixed(3))
  }));

  return {
    retrievedChunks,
    citations,
    maxScore: Number(maxScore.toFixed(3))
  };
}
