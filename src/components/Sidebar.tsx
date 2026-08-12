import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  MessageSquare,
  ShieldAlert,
  Sliders,
  Sprout
} from 'lucide-react';
import { SystemConfig } from '../types';

interface SidebarProps {
  activeView: 'chat' | 'handbook' | 'eval';
  setActiveView: (view: 'chat' | 'handbook' | 'eval') => void;
  onSelectTopic: (question: string) => void;
  config: SystemConfig;
  setConfig: React.Dispatch<React.SetStateAction<SystemConfig>>;
  totalChunks: number;
}

export const TOPICS = [
  {
    icon: '🌱',
    label: 'Crop Production',
    question: 'How deep should wheat seeds be sown and what is the proper row spacing?',
    category: 'crops'
  },
  {
    icon: '🌍',
    label: 'Soil Preparation',
    question: 'How should soil be prepared by puddling for transplanted rice in the monsoon?',
    category: 'soil'
  },
  {
    icon: '💧',
    label: 'Irrigation Systems',
    question: 'What are the main advantages of drip irrigation compared to surface flooding?',
    category: 'irrigation'
  },
  {
    icon: '🐛',
    label: 'Pest Management',
    question: 'How can Neem Seed Kernel Extract (NSKE 5%) be prepared and used against aphids?',
    category: 'pests'
  },
  {
    icon: '🌾',
    label: 'Seed Selection',
    question: 'How can a farmer perform a home seed germination test before sowing?',
    category: 'seeds'
  },
  {
    icon: '🚜',
    label: 'Farm Management',
    question: 'Why is rotating cereal crops with leguminous crops beneficial for soil health?',
    category: 'farm'
  },
  {
    icon: '⚠️',
    label: 'Pesticide Safety',
    question: 'What personal protective equipment (PPE) must be worn when spraying pesticides?',
    category: 'safety',
    isSafety: true
  }
];

export function Sidebar({
  activeView,
  setActiveView,
  onSelectTopic,
  config,
  setConfig,
  totalChunks
}: SidebarProps) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <aside className="w-72 bg-slate-50 border-r border-slate-200 flex flex-col h-full shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center shadow-sm text-white">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-slate-900 leading-none">
              AgriAssistant
            </h1>
            <p className="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider mt-0.5">
              Smart RAG Bot v1.0
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* View Navigation */}
        <div>
          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
            Navigation
          </h2>
          <div className="space-y-1">
            <button
              onClick={() => setActiveView('chat')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeView === 'chat'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200/60'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat Consultation</span>
            </button>
            <button
              onClick={() => setActiveView('handbook')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeView === 'handbook'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Handbook Inspector</span>
            </button>
            <button
              onClick={() => setActiveView('eval')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeView === 'eval'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200/60'
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              <span>Eval Suite (24 Tests)</span>
            </button>
          </div>
        </div>

        {/* Suggested Topics */}
        <div>
          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
            Suggested Topics
          </h2>
          <div className="space-y-1.5">
            {TOPICS.map((topic) => (
              <button
                key={topic.label}
                onClick={() => {
                  setActiveView('chat');
                  onSelectTopic(topic.question);
                }}
                className={`w-full text-left px-3 py-2 text-xs font-medium rounded-md border transition-all flex items-center gap-2 ${
                  topic.isSafety
                    ? 'bg-white border-red-200 text-red-700 hover:bg-red-50 hover:border-red-300'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-800'
                }`}
              >
                <span className="text-sm shrink-0">{topic.icon}</span>
                <span className="truncate">{topic.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* System Status Card */}
        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              System Status
            </h2>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="text-slate-400 hover:text-emerald-600 transition-colors"
              title="Toggle RAG Settings"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium flex items-center gap-1">
                <Cpu className="w-3 h-3 text-emerald-600" /> Model
              </span>
              <select
                value={config.model}
                onChange={(e) => setConfig((prev) => ({ ...prev, model: e.target.value }))}
                className="font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-1.5 py-0.5 text-[10px] focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value="microsoft/phi-2">PHI-2 (Microsoft)</option>
                <option value="gemini-3.6-flash">GEMINI-3.6-FLASH</option>
              </select>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium flex items-center gap-1">
                <Database className="w-3 h-3" /> Index Status
              </span>
              <span className="font-mono font-bold text-emerald-600 text-[11px] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> 100% Ready
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium flex items-center gap-1">
                <FileText className="w-3 h-3" /> Knowledge
              </span>
              <span className="font-mono font-bold text-slate-700 text-[11px] truncate max-w-[110px]" title="Farmer_Handbook.pdf">
                Handbook.pdf
              </span>
            </div>
            <div className="flex justify-between items-center pt-1 border-t border-slate-100">
              <span className="text-slate-500 font-medium">Vector Chunks</span>
              <span className="font-mono font-bold text-slate-800 text-[11px]">
                {totalChunks} Pages/Chunks
              </span>
            </div>
          </div>
        </div>

        {/* RAG Settings Drawer / Controls */}
        {showSettings && (
          <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg space-y-3 text-xs animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-emerald-200/60 pb-1.5">
              <span className="font-bold text-emerald-900 text-[11px] uppercase tracking-wider flex items-center gap-1">
                <Sliders className="w-3 h-3" /> RAG Parameters
              </span>
              <button
                onClick={() => setConfig((prev) => ({ ...prev, strictMode: !prev.strictMode }))}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                  config.strictMode
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                STRICT: {config.strictMode ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-600 font-medium">Top-K Chunks</span>
                <span className="font-mono font-bold text-emerald-800">{config.topK}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={config.topK}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, topK: parseInt(e.target.value) }))
                }
                className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-600 font-medium">Similarity Threshold</span>
                <span className="font-mono font-bold text-emerald-800">
                  {config.similarityThreshold}
                </span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={config.similarityThreshold}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    similarityThreshold: parseFloat(e.target.value)
                  }))
                }
                className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Status */}
      <div className="p-4 bg-slate-100 border-t border-slate-200 text-xs">
        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-tight">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Server Live: Localhost:3000 / RAG Ready</span>
        </div>
      </div>
    </aside>
  );
}
