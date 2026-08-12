import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Info, Volume2, Sparkles } from 'lucide-react';

interface InputAreaProps {
  onSendMessage: (text: string, isAudio?: boolean) => void;
  isLoading: boolean;
}

export function InputArea({ onSendMessage, isLoading }: InputAreaProps) {
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check Web Speech API support
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInputText(transcript);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleListening = () => {
    if (!speechSupported) {
      alert('Speech-to-text is not supported in this browser window. You can type your query directly.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setInputText('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    onSendMessage(inputText.trim(), isListening);
    setInputText('');
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
  };

  return (
    <footer className="p-6 bg-white border-t border-slate-100 shrink-0">
      <div className="max-w-4xl mx-auto space-y-2">
        {/* Active Speech Indicator */}
        {isListening && (
          <div className="flex items-center justify-between px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs animate-in fade-in">
            <div className="flex items-center gap-2 text-emerald-800 font-bold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <span>Listening... Speak your question now</span>
            </div>
            <button
              onClick={toggleListening}
              className="text-emerald-700 hover:text-emerald-900 font-bold text-[11px] underline"
            >
              Stop Microphone
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            placeholder={
              isListening
                ? 'Listening to speech...'
                : 'Ask a farming question (e.g., How to handle pests in corn?)'
            }
            className="w-full pl-6 pr-28 py-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-xs"
          />

          <div className="absolute right-2 flex items-center gap-1">
            {/* Voice Mic Button */}
            <button
              type="button"
              onClick={toggleListening}
              className={`p-2.5 rounded-lg transition-colors ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'text-slate-400 hover:text-emerald-600 hover:bg-slate-200/60'
              }`}
              title={isListening ? 'Stop Voice Recording' : 'Voice Input (Speech-to-Text)'}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Ask Submit Button */}
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-xs hover:bg-emerald-700 active:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Ask</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="flex justify-center items-center gap-2 pt-1 text-[11px] text-slate-400 font-medium">
          <Info className="w-3.5 h-3.5 text-emerald-600" />
          <span>Results strictly verified against Farmer's Handbook</span>
        </div>
      </div>
    </footer>
  );
}
