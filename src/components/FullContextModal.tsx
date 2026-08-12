import React from 'react';
import { X, BookOpen, FileText, CheckCircle, Percent } from 'lucide-react';
import { HandbookChunk, SourceCitation } from '../types';

interface FullContextModalProps {
  isOpen: boolean;
  onClose: () => void;
  chunks: HandbookChunk[];
  citations: SourceCitation[];
  question?: string;
}

export function FullContextModal({
  isOpen,
  onClose,
  chunks,
  citations,
  question
}: FullContextModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Retrieved PDF Context</h2>
              <p className="text-xs text-slate-500 font-medium">
                {chunks.length} matching page chunks injected into Phi-2 / Gemini prompt
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Question Prompt Reference */}
        {question && (
          <div className="px-6 py-3 bg-emerald-50/60 border-b border-emerald-100 text-xs">
            <span className="font-bold text-emerald-800 uppercase text-[10px]">Query:</span>{' '}
            <span className="text-slate-800 italic">"{question}"</span>
          </div>
        )}

        {/* Chunks List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {chunks.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">No chunks met the similarity threshold.</p>
            </div>
          ) : (
            chunks.map((chunk, index) => {
              const citation = citations.find((c) => c.chunkId === chunk.id);

              return (
                <div
                  key={chunk.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-emerald-600 text-white rounded text-[10px] font-bold">
                        Chunk #{index + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-800">{chunk.title}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded">
                        Page {chunk.page}
                      </span>
                      {citation && (
                        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded flex items-center gap-1">
                          Score: {citation.similarityScore}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 font-semibold flex items-center gap-2">
                    <span>Section: {chunk.section}</span>
                    <span>•</span>
                    <span>Source: {chunk.source}</span>
                  </div>

                  <p className="text-sm text-slate-800 leading-relaxed bg-white p-3 rounded-lg border border-slate-200 font-serif">
                    {chunk.content}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {chunk.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 bg-slate-200/60 text-slate-600 rounded-full text-[10px] font-medium"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500 font-medium flex items-center gap-1">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            Strict Grounding Active
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-900 transition-colors"
          >
            Close Context
          </button>
        </div>
      </div>
    </div>
  );
}
