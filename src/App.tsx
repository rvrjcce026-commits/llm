import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatArea } from './components/ChatArea';
import { InputArea } from './components/InputArea';
import { HandbookInspector } from './components/HandbookInspector';
import { EvalMatrix } from './components/EvalMatrix';
import { FullContextModal } from './components/FullContextModal';
import { HANDBOOK_CHUNKS } from './data/handbookChunks';
import { processRAGQuery } from './services/ragPipeline';
import { ChatMessage, HandbookChunk, SourceCitation, SystemConfig } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<'chat' | 'handbook' | 'eval'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSessionName, setActiveSessionName] = useState('New Consultation');

  // RAG Configuration state
  const [config, setConfig] = useState<SystemConfig>({
    topK: 5,
    similarityThreshold: 0.25,
    model: 'gemini-3.6-flash',
    strictMode: true,
    temperature: 0.1
  });

  // Modal state for full context inspection
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    chunks: HandbookChunk[];
    citations: SourceCitation[];
    question?: string;
  }>({
    isOpen: false,
    chunks: [],
    citations: [],
    question: ''
  });

  const handleSendMessage = async (text: string, isAudio: boolean = false) => {
    if (!text.trim()) return;

    // Set dynamic session title from first prompt
    if (messages.length === 0) {
      setActiveSessionName(text.slice(0, 28) + (text.length > 28 ? '...' : ''));
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      audioInput: isAudio
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const ragResult = await processRAGQuery(text, config);

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: ragResult.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        responseDetails: ragResult
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('RAG Pipeline execution error:', err);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: "I could not find this information in the Farmer's Handbook.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenContextModal = (
    chunks: HandbookChunk[],
    citations: SourceCitation[],
    question?: string
  ) => {
    setModalState({
      isOpen: true,
      chunks,
      citations,
      question
    });
  };

  const handleClearChat = () => {
    setMessages([]);
    setActiveSessionName('New Consultation');
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-800 overflow-hidden">
      {/* Sidebar navigation & controls */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        onSelectTopic={(q) => handleSendMessage(q)}
        config={config}
        setConfig={setConfig}
        totalChunks={HANDBOOK_CHUNKS.length}
      />

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden min-w-0">
        <Header
          activeSessionName={activeSessionName}
          strictMode={config.strictMode}
          currentModel={config.model}
          onClearChat={handleClearChat}
          activeView={activeView}
        />

        {activeView === 'chat' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <ChatArea
              messages={messages}
              isLoading={isLoading}
              onOpenContextModal={handleOpenContextModal}
            />
            <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        )}

        {activeView === 'handbook' && <HandbookInspector />}

        {activeView === 'eval' && <EvalMatrix config={config} />}
      </main>

      {/* Full Context Inspector Drawer/Modal */}
      <FullContextModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
        chunks={modalState.chunks}
        citations={modalState.citations}
        question={modalState.question}
      />
    </div>
  );
}
