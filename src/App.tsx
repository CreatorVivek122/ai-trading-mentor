import { useState, useCallback } from 'react';
import { Mode, UserProfile, MentorResponse } from './types';
import { Sidebar } from './components/Sidebar';
import { ResponseView } from './components/ResponseView';
import { ChatInput } from './components/ChatInput';
import { analyzeTradeInput } from './services/geminiService';
import { Target, Info, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentMode, setMode] = useState<Mode>(Mode.THINKING_ANALYZER);
  const [profile, setProfile] = useState<UserProfile>({
    experience: 'Beginner',
    weakness: 'Ignoring volatility',
    style: 'Aggressive'
  });
  const [lastResponse, setLastResponse] = useState<MentorResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSend = useCallback(async (input: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await analyzeTradeInput(input, currentMode, profile);
      setLastResponse(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during analysis');
    } finally {
      setIsLoading(false);
    }
  }, [currentMode, profile]);

  const getPlaceholder = () => {
    switch (currentMode) {
      case Mode.THINKING_ANALYZER: return "State your trade reasoning... (e.g. 'I bought NIFTY CE because it broke the 200 EMA')";
      case Mode.DEBATE_MODE: return "State your current market view... (e.g. 'BANKNIFTY is extremely bullish')";
      case Mode.SCENARIO_TRAINER: return "Say 'Give me a scenario' to start practice.";
      case Mode.MISTAKE_LAB: return "Describe a trade where you lost money... (e.g. 'I held a losing option till expiry')";
      case Mode.LEARNING_MODE: return "Which concept do you want to master? (e.g. 'Explain Greeks in plain English')";
      default: return "Input your reasoning or trade data...";
    }
  };

  return (
    <div className="flex bg-[#020617] h-screen w-full overflow-hidden text-slate-200">
      <Sidebar 
        currentMode={currentMode} 
        setMode={setMode} 
        profile={profile} 
        setProfile={setProfile} 
      />

      <main className="flex-1 flex flex-col min-w-0 relative">
        <div className="absolute inset-0 technical-grid pointer-events-none" />
        
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950/50 relative z-10 shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold px-2 py-1 bg-sky-900/30 text-sky-400 border border-sky-800 rounded font-mono uppercase">
              System: Active
            </span>
            <span className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">
              Logic Consistency: <span className="text-emerald-400">84%</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                <Target className="w-4 h-4 text-slate-500" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Trader_One</span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto relative z-10 custom-scrollbar">
          <AnimatePresence mode="wait">
            {!lastResponse && !isLoading ? (
              <motion.div 
                key="welcome"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex flex-col items-center justify-center min-h-full p-8 text-center space-y-8"
              >
                <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-2xl relative">
                  <Target className="w-10 h-10 text-sky-500" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-[#020617] animate-pulse" />
                </div>
                
                <div className="space-y-3 max-w-lg">
                  <h2 className="text-sm font-black tracking-[0.4em] uppercase text-white font-mono">Terminal_Alpha</h2>
                  <p className="text-slate-500 text-xs leading-relaxed uppercase tracking-widest mt-4">
                    Analytical Training Core for Indian Derivatives.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl w-full">
                    <div className="bg-slate-900/40 p-4 border border-slate-800 rounded text-left">
                        <div className="text-[10px] text-sky-500 font-bold font-mono mb-2">01_ANALYSIS</div>
                        <p className="text-[11px] text-slate-500 uppercase tracking-wide">Evaluating trader intuition vs mathematical logic.</p>
                    </div>
                    <div className="bg-slate-900/40 p-4 border border-slate-800 rounded text-left">
                        <div className="text-[10px] text-sky-500 font-bold font-mono mb-2">02_DISCIPLINE</div>
                        <p className="text-[11px] text-slate-500 uppercase tracking-wide">Removing emotional bias from high-stakes decisions.</p>
                    </div>
                </div>
              </motion.div>
            ) : (
              <div className="min-h-full py-4">
                {error && (
                  <div className="max-w-4xl mx-auto mb-6 p-3 bg-rose-500/10 border border-rose-500/20 rounded text-rose-400 text-[10px] uppercase font-bold tracking-widest text-center">
                    Warning: System Exception_ {error}
                  </div>
                )}
                <ResponseView response={lastResponse!} isLoading={isLoading} />
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Input */}
        <div className="relative z-10 w-full mt-auto">
          <ChatInput onSend={handleSend} isLoading={isLoading} placeholder={getPlaceholder()} />
        </div>
      </main>
    </div>
  );
}

