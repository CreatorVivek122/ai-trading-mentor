import React from 'react';
import { MentorResponse } from '../types';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, TrendingUp, Info } from 'lucide-react';

interface ResponseViewProps {
  response: MentorResponse;
  isLoading?: boolean;
}

export const ResponseView: React.FC<ResponseViewProps> = ({ response, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full p-12">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-slate-800 border-t-sky-400 rounded-full animate-spin" />
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-sky-400 animate-pulse">Running Analysis_v1.0</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto p-4 md:p-8 space-y-6"
    >
      <div className="bg-surface border border-slate-800 border-l-4 border-l-sky-500 rounded-lg p-6 shadow-2xl">
        <div className="flex justify-between items-start mb-8">
          <div className="flex flex-col gap-1">
            <div className="text-[10px] uppercase tracking-widest text-sky-400 font-bold font-mono">
              [ANALYSIS_OUPUT]
            </div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-tight">{response.mode}</h3>
          </div>

          {response.score !== undefined && (
            <div className="text-right">
              <div className="text-[10px] uppercase text-slate-500 mb-1 font-mono">Logic Score</div>
              <div className={`text-3xl font-bold font-mono ${response.score >= 7 ? 'text-emerald-400' : response.score >= 4 ? 'text-amber-500' : 'text-rose-500'}`}>
                {response.score.toString().padStart(2, '0')}<span className="text-sm text-slate-600">/10</span>
              </div>
            </div>
          )}
        </div>

        <p className="text-sm text-slate-300 leading-relaxed italic mb-8 border-l border-slate-700 pl-4 font-light">
          {response.analysis}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900/40 flex flex-col rounded border border-rose-900/30 overflow-hidden">
            <div className="h-24 overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/trading-danger/600/300.jpg" 
                alt="Risk Analysis"
                className="w-full h-full object-cover opacity-40 grayscale sepia brightness-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              <div className="absolute bottom-2 left-4 text-[8px] font-mono text-rose-500/60 uppercase tracking-widest">Visual_Log: RISK_SIG_LOST</div>
            </div>
            <div className="p-5 pt-4">
              <div className="text-[10px] uppercase text-rose-500 font-bold mb-4 font-mono">[KEY MISTAKES]</div>
              <ul className="space-y-3">
                {response.mistakes.map((mistake, i) => (
                  <li key={i} className="text-[11px] text-slate-400 flex items-start gap-2 leading-snug">
                    <span className="text-rose-500 shrink-0">•</span>
                    {mistake}
                  </li>
                ))}
                {response.mistakes.length === 0 && (
                  <li className="text-[11px] text-slate-500 italic">No structural flaws detected.</li>
                )}
              </ul>
            </div>
          </div>

          <div className="bg-slate-900/40 flex flex-col rounded border border-emerald-900/30 overflow-hidden">
            <div className="h-24 overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/trading-chart/600/300.jpg" 
                alt="Strategy Optimization"
                className="w-full h-full object-cover opacity-40 grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              <div className="absolute bottom-2 left-4 text-[8px] font-mono text-emerald-500/60 uppercase tracking-widest">Visual_Log: OPTIM_PATH_FOUND</div>
            </div>
            <div className="p-5 pt-4">
              <div className="text-[10px] uppercase text-emerald-500 font-bold mb-4 font-mono">[IMPROVEMENT]</div>
              <ul className="space-y-3">
                {response.improvement.map((item, i) => (
                  <li key={i} className="text-[11px] text-slate-400 flex items-start gap-2 leading-snug">
                    <span className="text-emerald-500 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
