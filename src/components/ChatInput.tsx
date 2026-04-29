import React, { useState } from 'react';
import { Send, Terminal } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, placeholder }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <div className="p-4 md:p-6 border-t border-slate-800 bg-slate-950/50">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-lg group focus-within:border-sky-500 transition-colors">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSubmit();
            }
          }}
          placeholder={placeholder || "Analyze your next trade reasoning..."}
          className="flex-1 bg-transparent px-4 py-2 text-sm text-slate-200 outline-none placeholder:text-slate-600"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="px-6 py-2 bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold rounded uppercase tracking-wider transition-all disabled:opacity-30 disabled:grayscale shrink-0 active:scale-95"
        >
          {isLoading ? 'Processing...' : 'Submit Logic'}
        </button>
      </form>
      <div className="max-w-4xl mx-auto mt-2 flex items-center gap-2 text-[10px] mono text-slate-600 px-2">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
        System Ready_ Waiting for Input
      </div>
    </div>
  );
};
