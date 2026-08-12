export interface HandbookChunk {
  id: string;
  page: number;
  source: string;
  section: string;
  title: string;
  content: string;
  keywords: string[];
}

export interface SourceCitation {
  page: number;
  source: string;
  section: string;
  chunkId: string;
  snippet: string;
  similarityScore: number;
}

export interface RAGResponse {
  answer: string;
  shortAnswer?: string;
  whatToDo?: string[];
  safety?: string;
  sources: SourceCitation[];
  retrievedChunks: HandbookChunk[];
  isFallback: boolean;
  latencyMs: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  responseDetails?: RAGResponse;
  audioInput?: boolean;
}

export interface EvaluationItem {
  id: string;
  category: 'crops' | 'soil' | 'irrigation' | 'pests' | 'seeds' | 'farm_management' | 'pesticide_safety' | 'hallucination_check';
  categoryLabel: string;
  question: string;
  expectedBehavior: 'answer' | 'refuse';
  keyPoints?: string[];
}

export interface EvaluationResult extends EvaluationItem {
  actualAnswer: string;
  passed: boolean;
  retrievedCount: number;
  maxScore: number;
  sourcesCount: number;
}

export interface SystemConfig {
  topK: number;
  similarityThreshold: number;
  model: string;
  strictMode: boolean;
  temperature: number;
}
