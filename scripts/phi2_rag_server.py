"""
Microsoft Phi-2 (`microsoft/phi-2`) RAG Pipeline Server
======================================================
This standalone Python script runs Microsoft Phi-2 (2.7B LLM) with PyTorch and FAISS
to serve grounded RAG queries for the Farmer's Handbook on Basic Agriculture.

Requirements:
    pip install torch transformers sentence-transformers faiss-cpu fastapi uvicorn pydantic

Usage:
    python scripts/phi2_rag_server.py
"""

import os
import time
from typing import List, Optional
import torch
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoModelForCausalLM, AutoTokenizer
from sentence_transformers import SentenceTransformer
import numpy as np

# --- CONFIGURATION ---
PHI2_MODEL_ID = os.getenv("PHI2_MODEL_ID", "microsoft/phi-2")
EMBEDDING_MODEL_ID = "sentence-transformers/all-MiniLM-L6-v2"
PORT = int(os.getenv("PORT", 8000))
HOST = "0.0.0.0"

REFUSAL_MESSAGE = "I could not find this information in the Farmer's Handbook."

# --- HANDBOOK KNOWLEDGE BASE (SAMPLE DATASET) ---
HANDBOOK_DOCS = [
    {
        "id": "chunk-01",
        "page": 4,
        "section": "Crop Production",
        "title": "Kharif vs Rabi Crop Classification",
        "text": "Kharif crops are sown at the start of the monsoon (June-July) and harvested in Sep-Oct (paddy rice, maize, cotton, groundnut). Rabi crops are sown post-monsoon (Oct-Nov) and harvested in March-April (wheat, mustard, chickpea).",
    },
    {
        "id": "chunk-02",
        "page": 6,
        "section": "Crop Production",
        "title": "Wheat Sowing & CRI Stage",
        "text": "Sow wheat at 4-5 cm depth with 20-22.5 cm row spacing. Crown Root Initiation (CRI) stage at 20-25 days post sowing is the most critical stage for 1st irrigation.",
    },
    {
        "id": "chunk-03",
        "page": 22,
        "section": "Irrigation Systems",
        "title": "Drip Irrigation Efficiency",
        "text": "Drip irrigation delivers water drop-by-drop directly to plant roots with up to 90% water use efficiency compared to surface flooding. Enables fertigation and reduces weed growth.",
    },
    {
        "id": "chunk-04",
        "page": 34,
        "section": "Pest Management",
        "title": "Neem Seed Kernel Extract (NSKE 5%)",
        "text": "To prepare 100L of 5% NSKE: grind 5kg clean dried neem kernels, soak in 100L water overnight with 200g detergent, filter through cloth and spray against sucking pests like aphids and whiteflies.",
    },
    {
        "id": "chunk-05",
        "page": 50,
        "section": "Pesticide Safety",
        "title": "Personal Protective Equipment (PPE)",
        "text": "Mandatory PPE for pesticide spraying: long-sleeved shirt, full pants, rubber boots, chemical-resistant gloves, eye goggles, and nose mask. Never spray with bare hands or against wind.",
    },
    {
        "id": "chunk-06",
        "page": 61,
        "section": "Banana Cultivation",
        "title": "Banana Package of Practices",
        "text": "Banana grows best in warm humid climate (27°C). Pit size 30x30x30 cm spaced at 1.5x1.5m. Dip fresh suckers in Aurofungin (10g/100L water) for 1.5 hrs. Fertigation: 180g N, 72g P, 180g K per plant in 7-8 splits.",
    },
    {
        "id": "chunk-07",
        "page": 64,
        "section": "Mango Cultivation",
        "title": "Mango Package of Practices",
        "text": "Ideal temperature 24-27°C. Varieties: Dashehari, Langra, Amrapali. Pit size 1x1x1m exposed to sun for 2-4 weeks. Adult trees (10 yrs+) require 1000g N, 75g P2O5, 75g K2O and 100kg FYM per year.",
    },
    {
        "id": "chunk-08",
        "page": 67,
        "section": "Sugarcane Cultivation",
        "title": "Sugarcane Package of Practices",
        "text": "Deep plough up to 45cm. Select 75,000 two-budded setts/ha. Treat setts for 10 mins in solution of Thiamine, 2.5kg urea, 2.5kg lime in 250L water. Apply 375kg super phosphate in furrows.",
    },
    {
        "id": "chunk-09",
        "page": 97,
        "section": "Pesticide Safety",
        "title": "Pesticide Toxicity Colour Coding",
        "text": "Red band = Very toxic to toxic. Yellow band = Harmful. Blue band = Moderately hazardous. Green band = Acute hazard unlikely in normal use. Imidacloprid and Chlorpyriphos have Yellow label (Category B) - toxic to bees.",
    },
    {
        "id": "chunk-10",
        "page": 134,
        "section": "Farmer Services",
        "title": "Kisan Credit Card (KCC) Scheme",
        "text": "Kisan Credit Card provides adequate and timely short-term credit to farmers for purchasing seeds, fertilizers, and inputs. Toll free Kisan Call Center number is 1800-180-1551 or 1551 (6 AM to 10 PM).",
    }
]

# --- LOAD MODELS ---
print("[Phi-2 Server] Loading SentenceTransformer embedding model...")
embedder = SentenceTransformer(EMBEDDING_MODEL_ID)

# Pre-compute document embeddings
doc_texts = [f"{d['title']} {d['text']}" for d in HANDBOOK_DOCS]
doc_embeddings = embedder.encode(doc_texts, normalize_embeddings=True)

print("[Phi-2 Server] Loading Microsoft Phi-2 model...")
device = "cuda" if torch.cuda.is_available() else "cpu"
torch_dtype = torch.float16 if device == "cuda" else torch.float32

tokenizer = AutoTokenizer.from_pretrained(PHI2_MODEL_ID, trust_remote_code=True)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

phi2_model = AutoModelForCausalLM.from_pretrained(
    PHI2_MODEL_ID,
    torch_dtype=torch_dtype,
    device_map="auto" if device == "cuda" else None,
    trust_remote_code=True
)
if device == "cpu":
    phi2_model.to("cpu")

print(f"[Phi-2 Server] Model successfully loaded on {device}!")

# --- FASTAPI SETUP ---
app = FastAPI(title="Microsoft Phi-2 Agricultural RAG Server")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    question: str
    top_k: Optional[int] = 3
    similarity_threshold: Optional[float] = 0.35

class QueryResponse(BaseModel):
    answer: str
    short_answer: Optional[str] = None
    sources: List[dict]
    is_fallback: bool
    latency_ms: float

def retrieve_chunks(query: str, top_k: int = 3, threshold: float = 0.35):
    query_emb = embedder.encode([query], normalize_embeddings=True)[0]
    scores = np.dot(doc_embeddings, query_emb)
    top_indices = np.argsort(scores)[::-1][:top_k]
    
    retrieved = []
    max_score = 0.0
    for idx in top_indices:
        score = float(scores[idx])
        if score >= threshold:
            retrieved.append((HANDBOOK_DOCS[idx], score))
            if score > max_score:
                max_score = score
    return retrieved, max_score

def build_phi2_prompt(context_text: str, question: str) -> str:
    return f"""Instruct: You are an agricultural assistant grounded strictly in the Farmer's Handbook.
Answer the farmer's question using ONLY the CONTEXT below.
If the answer is not present in the context, reply with exactly: "{REFUSAL_MESSAGE}"

CONTEXT:
{context_text}

QUESTION:
{question}

Output:
"""

@app.post("/ask", response_model=QueryResponse)
async def ask_endpoint(req: QueryRequest):
    start_time = time.time()
    query = req.question.strip()

    if not query:
        raise HTTPException(status_code=400, detail="Query cannot be empty.")

    # Simple salutation check
    if query.lower() in ["hey", "hello", "hi", "greetings"]:
        return QueryResponse(
            answer="Hello! I am your Smart Agricultural Assistant powered by Microsoft Phi-2. How can I help you with the Farmer's Handbook today?",
            short_answer="Hello! How can I help you today?",
            sources=[],
            is_fallback=False,
            latency_ms=round((time.time() - start_time) * 1000, 2)
        )

    # Retrieval
    retrieved, max_score = retrieve_chunks(query, top_k=req.top_k, threshold=req.similarity_threshold)

    if not retrieved:
        return QueryResponse(
            answer=REFUSAL_MESSAGE,
            short_answer=REFUSAL_MESSAGE,
            sources=[],
            is_fallback=True,
            latency_ms=round((time.time() - start_time) * 1000, 2)
        )

    # Build context
    context_str = "\n\n".join([
        f"[Page {doc['page']} - {doc['title']}]\n{doc['text']}"
        for doc, score in retrieved
    ])

    prompt = build_phi2_prompt(context_str, query)
    inputs = tokenizer(prompt, return_tensors="pt", truncation=True, max_length=1024).to(device)

    with torch.no_grad():
        outputs = phi2_model.generate(
            **inputs,
            max_new_tokens=200,
            temperature=0.1,
            do_sample=False,
            pad_token_id=tokenizer.eos_token_id
        )

    generated_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
    ans = generated_text[len(prompt):].strip()

    sources_list = [
        {"page": doc["page"], "source": "Farmer's Handbook", "title": doc["title"], "score": round(score, 3)}
        for doc, score in retrieved
    ]

    return QueryResponse(
        answer=ans if ans else REFUSAL_MESSAGE,
        sources=sources_list,
        is_fallback=False,
        latency_ms=round((time.time() - start_time) * 1000, 2)
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=HOST, port=PORT)
