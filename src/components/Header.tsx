import React from 'react';
import { Trash2, ShieldCheck, FileCheck2, Cpu } from 'lucide-react';

interface HeaderProps {
  activeSessionName: string;
  strictMode: boolean;
  currentModel: string;
  onClearChat: () => void;
  activeView: 'chat' | 'handbook' | 'eval';
}

export function Header({ activeSessionName, strictMode, currentModel, onClearChat, activeView }: HeaderProps) {
  const isPhi2 = currentModel.includes('phi-2');

  return (
    <header className="h-16 border-b border-slate-100 flex items-center justify-between px-8 bg-white shrink-0">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-slate-500">
          Active Mode:{' '}
          <span className="text-slate-900 font-semibold">
            {activeView === 'chat'
              ? activeSessionName
              : activeView === 'handbook'
              ? 'Farmer Handbook Document Inspector'
              : 'Evaluation Suite & Hallucination Matrix'}
          </span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="px-2.5 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded text-[10px] font-bold flex items-center gap-1.5 uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5 text-indigo-600" />
          {isPhi2 ? 'ENGINE: PHI-2 (2.7B)' : 'ENGINE: GEMINI-3.6-FLASH'}
        </span>

        <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded text-[10px] font-bold text-slate-600 flex items-center gap-1.5 uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          STRICT MODE: {strictMode ? 'ON' : 'OFF'}
        </span>

        <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-[10px] font-bold text-emerald-700 flex items-center gap-1.5 uppercase tracking-wider">
          <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
          PDF GROUNDED
        </span>

        {activeView === 'chat' && (
          <button
            onClick={onClearChat}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors ml-2"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </header>
  );
}
