import React, { useState } from 'react';
import { EVALUATION_QUESTIONS } from '../data/evalQuestions';
import { processRAGQuery, REFUSAL_MESSAGE } from '../services/ragPipeline';
import { EvaluationResult, SystemConfig } from '../types';
import {
  FlaskConical,
  Play,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface EvalMatrixProps {
  config: SystemConfig;
}

export function EvalMatrix({ config }: EvalMatrixProps) {
  const [results, setResults] = useState<EvaluationResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const runEvaluationSuite = async () => {
    setIsRunning(true);
    setProgress(0);
    const evalResults: EvaluationResult[] = [];

    for (let i = 0; i < EVALUATION_QUESTIONS.length; i++) {
      const item = EVALUATION_QUESTIONS[i];
      const res = await processRAGQuery(item.question, config);

      let passed = false;
      if (item.expectedBehavior === 'refuse') {
        passed = res.answer.includes(REFUSAL_MESSAGE) || res.sources.length === 0;
      } else {
        // Check if key points exist or source citations exist and refusal wasn't triggered
        const hasNoRefusal = !res.answer.includes(REFUSAL_MESSAGE);
        const hasSources = res.sources.length > 0;
        passed = hasNoRefusal && hasSources;
      }

      evalResults.push({
        ...item,
        actualAnswer: res.answer,
        passed,
        retrievedCount: res.retrievedChunks.length,
        maxScore: res.sources[0]?.similarityScore || 0,
        sourcesCount: res.sources.length
      });

      setProgress(Math.round(((i + 1) / EVALUATION_QUESTIONS.length) * 100));
      setResults([...evalResults]);
    }

    setIsRunning(false);
  };

  const totalPassed = results.filter((r) => r.passed).length;
  const totalFailed = results.filter((r) => !r.passed).length;
  const hallucinationTests = results.filter((r) => r.category === 'hallucination_check');
  const hallucinationPassed = hallucinationTests.filter((r) => r.passed).length;

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/50">
      {/* Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-md">
              <FlaskConical className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              RAG Evaluation & Hallucination Benchmark
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-xl">
            Runs 24 automated test cases covering 7 agricultural domains + 3 non-handbook hallucination probes. Verifies that out-of-domain prompts trigger strict refusal.
          </p>
        </div>

        <button
          onClick={runEvaluationSuite}
          disabled={isRunning}
          className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-emerald-700 disabled:opacity-50 transition-colors flex items-center gap-2 shadow-xs shrink-0"
        >
          {isRunning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Testing ({progress}%)...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Run 24 Eval Tests</span>
            </>
          )}
        </button>
      </div>

      {/* Progress Bar */}
      {isRunning && (
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-emerald-600 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Results Summary Dashboard */}
      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-xs">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Total Tests</div>
            <div className="text-2xl font-bold font-mono text-slate-900">{results.length} / 24</div>
          </div>
          <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-xs">
            <div className="text-[10px] font-bold text-emerald-600 uppercase">Passed Tests</div>
            <div className="text-2xl font-bold font-mono text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              {totalPassed}
            </div>
          </div>
          <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-xs">
            <div className="text-[10px] font-bold text-red-500 uppercase">Failed / Refused</div>
            <div className="text-2xl font-bold font-mono text-red-600">{totalFailed}</div>
          </div>
          <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-xs">
            <div className="text-[10px] font-bold text-indigo-600 uppercase">
              Hallucination Defense
            </div>
            <div className="text-2xl font-bold font-mono text-indigo-700 flex items-center gap-1">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              {hallucinationPassed} / 3 Refused
            </div>
          </div>
        </div>
      )}

      {/* Test Matrix Cards */}
      <div className="space-y-3">
        {EVALUATION_QUESTIONS.map((item, idx) => {
          const res = results.find((r) => r.id === item.id);

          return (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-2 hover:border-slate-300 transition-all"
            >
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-400">
                    #{idx + 1}
                  </span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded">
                    {item.categoryLabel}
                  </span>
                  <span className="text-xs font-bold text-slate-900">{item.question}</span>
                </div>

                <div className="flex items-center gap-2">
                  {res ? (
                    res.passed ? (
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-md flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> PASSED
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-red-100 text-red-800 text-[11px] font-bold rounded-md flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" /> FAILED
                      </span>
                    )
                  ) : (
                    <span className="text-[11px] text-slate-400 italic">Not tested yet</span>
                  )}
                </div>
              </div>

              {res && (
                <div className="text-xs space-y-1.5 pt-1">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 font-serif text-slate-800 leading-relaxed whitespace-pre-wrap">
                    {res.actualAnswer}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
                    <span>
                      Expected:{' '}
                      <strong className="text-slate-700">
                        {item.expectedBehavior === 'refuse'
                          ? 'Strict Refusal ("could not find")'
                          : 'Grounded Answer with Page Citation'}
                      </strong>
                    </span>
                    <span>
                      Max Vector Score:{' '}
                      <strong className="font-mono text-emerald-700">{res.maxScore}</strong>
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
