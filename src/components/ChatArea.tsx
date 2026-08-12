import React, { useState } from 'react';
import { ChatMessage, HandbookChunk, SourceCitation } from '../types';
import {
  Sprout,
  Bot,
  User,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Volume2,
  Mic,
  Copy,
  Check
} from 'lucide-react';

interface ChatAreaProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onOpenContextModal: (chunks: HandbookChunk[], citations: SourceCitation[], question?: string) => void;
}

export function ChatArea({ messages, isLoading, onOpenContextModal }: ChatAreaProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFeedback = (id: string, type: 'up' | 'down') => {
    setFeedback((prev) => ({ ...prev, [id]: type }));
  };

  return (
    <section className="flex-1 p-6 md:p-8 overflow-y-auto space-y-6 bg-white">
      {messages.length === 0 && !isLoading && (
        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 my-12 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-xs">
            <Sprout className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Welcome to Smart Agriculture Assistant
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ask any question on crop cultivation, soil testing, irrigation, pests, seeds, or pesticide safety. All answers are grounded strictly in the <strong className="text-slate-700">Farmer's Handbook</strong> with verified page citations.
            </p>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-600 space-y-1 text-left w-full">
            <div className="font-bold text-emerald-800 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Grounding Guarantees:
            </div>
            <ul className="list-disc list-inside space-y-0.5 text-slate-500">
              <li>Refuses out-of-domain questions with exact fallback message</li>
              <li>Never invents pesticide dosages or chemical safety steps</li>
              <li>Supports both text and speech-to-text queries</li>
            </ul>
          </div>
        </div>
      )}

      {messages.map((msg) => {
        const isUser = msg.role === 'user';
        const details = msg.responseDetails;

        if (isUser) {
          return (
            <div key={msg.id} className="flex justify-end">
              <div className="bg-emerald-600 text-white p-4 rounded-2xl rounded-tr-none max-w-lg shadow-sm shadow-emerald-100 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[10px] text-emerald-200 font-semibold mb-1">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> Farmer Query
                  </span>
                  {msg.audioInput && (
                    <span className="px-1.5 py-0.5 bg-emerald-700 text-white rounded flex items-center gap-1 text-[9px]">
                      <Mic className="w-2.5 h-2.5" /> Audio Input
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{msg.content}</p>
                <div className="text-[9px] text-emerald-200/80 text-right font-mono pt-1">
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        }

        // Assistant Message
        const isFallbackRefusal = details?.answer?.includes("could not find");

        return (
          <div key={msg.id} className="flex justify-start items-start gap-4">
            {/* Assistant Avatar */}
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200 text-emerald-600 shadow-xs">
              <Bot className="w-4 h-4" />
            </div>

            <div className="space-y-3 max-w-2xl w-full">
              {/* Answer Card */}
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl rounded-tl-none shadow-xs space-y-4">
                {/* Refusal Fallback Warning Banner */}
                {isFallbackRefusal ? (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Out-of-Handbook Fallback Triggered</span>
                    </div>
                    <p className="text-sm font-semibold text-amber-800">
                      "I could not find this information in the Farmer's Handbook."
                    </p>
                    <p className="text-[11px] text-amber-700/80">
                      The assistant is strictly grounded and refuses to generate pretrained or unverified agricultural advice.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Short Answer */}
                    {details?.shortAnswer && (
                      <div>
                        <h3 className="text-xs font-bold text-emerald-700 uppercase mb-2 tracking-wide flex items-center gap-1.5">
                          <Sprout className="w-3.5 h-3.5" /> Short Answer:
                        </h3>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          {details.shortAnswer}
                        </p>
                      </div>
                    )}

                    {/* What to do Steps */}
                    {details?.whatToDo && details.whatToDo.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold text-emerald-700 uppercase mb-2 tracking-wide">
                          What to do:
                        </h3>
                        <ul className="text-sm space-y-2 ml-4 list-decimal marker:font-bold marker:text-emerald-600 text-slate-800">
                          {details.whatToDo.map((step, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Safety Warnings */}
                    {details?.safety && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs space-y-1">
                        <div className="font-bold text-red-800 uppercase tracking-wider flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-600" /> Safety Warning:
                        </div>
                        <p className="text-red-900 font-medium leading-relaxed">
                          {details.safety}
                        </p>
                      </div>
                    )}

                    {/* Source Citation & Context Button */}
                    <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-bold uppercase">
                          Source Citation
                        </span>
                        {details?.sources && details.sources.length > 0 ? (
                          <span className="text-xs text-slate-600 italic font-medium">
                            {details.sources[0].source}, Page {details.sources[0].page}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500 italic">Farmer's Handbook</span>
                        )}
                      </div>

                      {details?.retrievedChunks && details.retrievedChunks.length > 0 && (
                        <button
                          onClick={() =>
                            onOpenContextModal(
                              details.retrievedChunks,
                              details.sources,
                              msg.content
                            )
                          }
                          className="text-xs text-emerald-600 font-bold hover:underline flex items-center gap-1"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>View Full Context ({details.retrievedChunks.length} Chunks)</span>
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Message Actions */}
              <div className="flex items-center gap-4 text-slate-400 px-1 text-xs">
                <button
                  onClick={() => handleCopy(msg.id, msg.content)}
                  className="hover:text-slate-600 flex items-center gap-1 transition-colors"
                  title="Copy text"
                >
                  {copiedId === msg.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                </button>

                <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
                  <button
                    onClick={() => handleFeedback(msg.id, 'up')}
                    className={`p-1 rounded hover:bg-slate-100 transition-colors ${
                      feedback[msg.id] === 'up' ? 'text-emerald-600 font-bold' : ''
                    }`}
                    title="Helpful Answer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleFeedback(msg.id, 'down')}
                    className={`p-1 rounded hover:bg-slate-100 transition-colors ${
                      feedback[msg.id] === 'down' ? 'text-red-600 font-bold' : ''
                    }`}
                    title="Unhelpful Answer"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                {details?.latencyMs && (
                  <span className="text-[10px] text-slate-400 font-mono ml-auto">
                    {details.latencyMs}ms
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="flex justify-start items-start gap-4 animate-pulse">
          <div className="w-8 h-8 rounded-full bg-slate-200 shrink-0" />
          <div className="bg-slate-100 border border-slate-200 p-6 rounded-2xl rounded-tl-none max-w-lg w-full space-y-3">
            <div className="h-4 bg-slate-200 rounded w-1/3" />
            <div className="h-3 bg-slate-200 rounded w-full" />
            <div className="h-3 bg-slate-200 rounded w-5/6" />
            <div className="h-3 bg-slate-200 rounded w-2/3" />
          </div>
        </div>
      )}
    </section>
  );
}
