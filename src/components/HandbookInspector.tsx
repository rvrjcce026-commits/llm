import React, { useState } from 'react';
import { HANDBOOK_CHUNKS } from '../data/handbookChunks';
import { BookOpen, Search, FileText, CheckCircle2 } from 'lucide-react';

export function HandbookInspector() {
  const [search, setSearch] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('All');

  const sections = ['All', ...Array.from(new Set(HANDBOOK_CHUNKS.map((c) => c.section)))];

  const filteredChunks = HANDBOOK_CHUNKS.filter((chunk) => {
    const matchesSection = selectedSection === 'All' || chunk.section === selectedSection;
    const matchesSearch =
      search === '' ||
      chunk.title.toLowerCase().includes(search.toLowerCase()) ||
      chunk.content.toLowerCase().includes(search.toLowerCase()) ||
      chunk.keywords.some((k) => k.toLowerCase().includes(search.toLowerCase()));
    return matchesSection && matchesSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/50">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-md">
              <BookOpen className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900">
              Farmer's Handbook Knowledge Repository
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl">
            Complete indexed database extracted from <span className="font-semibold text-slate-700">Farmer_Handbook_Basic_Agriculture.pdf</span>. All RAG responses are strictly vector-matched against these exact 27 chunks.
          </p>
        </div>

        <div className="flex items-center gap-4 text-right">
          <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl">
            <div className="text-xl font-bold text-emerald-800 font-mono">
              {HANDBOOK_CHUNKS.length}
            </div>
            <div className="text-[10px] font-bold text-emerald-600 uppercase">
              Indexed Chunks
            </div>
          </div>
        </div>
      </div>

      {/* Controls & Search */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200">
        {/* Search bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search handbook text or keywords..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {sections.map((sec) => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedSection === sec
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Chunks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredChunks.map((chunk) => (
          <div
            key={chunk.id}
            className="bg-white border border-slate-200 hover:border-emerald-500/50 rounded-2xl p-6 shadow-xs transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start gap-2">
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">
                  {chunk.section}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                  Page {chunk.page}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900">{chunk.title}</h3>

              <p className="text-xs text-slate-700 leading-relaxed font-serif bg-slate-50 p-3 rounded-lg border border-slate-100">
                {chunk.content}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {chunk.keywords.slice(0, 4).map((kw) => (
                  <span
                    key={kw}
                    className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium"
                  >
                    #{kw}
                  </span>
                ))}
              </div>

              <span className="text-[10px] text-slate-400 font-mono">
                ID: {chunk.id}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
