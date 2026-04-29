import React from 'react';
import { Mode, UserProfile } from '../types';
import { Target, Users, BookOpen, AlertTriangle, Brain, MessageSquare, ChevronRight, User } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  currentMode: Mode;
  setMode: (mode: Mode) => void;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

const MODES = [
  { id: Mode.THINKING_ANALYZER, name: 'Thinking Analyzer', icon: Brain, desc: 'Analyze your trade logic' },
  { id: Mode.DEBATE_MODE, name: 'Debate Mode', icon: Users, desc: 'Challenge your assumptions' },
  { id: Mode.SCENARIO_TRAINER, name: 'Scenario Trainer', icon: Target, desc: 'Practice with mock scenarios' },
  { id: Mode.MISTAKE_LAB, name: 'Mistake Lab', icon: AlertTriangle, desc: 'Learn from past losses' },
  { id: Mode.PERSONALITY_ENGINE, name: 'Personality Engine', icon: User, desc: 'Analyze your trading style' },
  { id: Mode.LEARNING_MODE, name: 'Learning Mode', icon: BookOpen, desc: 'Master deep concepts' },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentMode, setMode, profile, setProfile }) => {
  return (
    <div className="w-64 h-screen border-r border-slate-800 flex flex-col bg-[#020617] overflow-y-auto shrink-0 relative z-10">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xs font-bold tracking-[0.2em] uppercase font-mono text-sky-400">
          AI Trading Mentor
        </h1>
        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">Indian F&O Specialist</p>
      </div>

      <nav className="flex-1 py-4">
        <div className="px-6 py-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2">Operating Modes</div>
        <div className="space-y-0">
          {MODES.map((mode, index) => (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setMode(mode.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-all text-left border-l-2 ${
                currentMode === mode.id 
                  ? 'bg-slate-800/50 text-sky-400 border-sky-400' 
                  : 'text-slate-400 border-transparent hover:bg-slate-800/30'
              }`}
            >
              <div className={`w-2 h-2 rounded-full shrink-0 ${currentMode === mode.id ? 'bg-sky-400' : 'bg-slate-600'}`} />
              <div className="font-medium tracking-tight whitespace-nowrap uppercase text-[11px] mono">
                {mode.id}
              </div>
            </motion.button>
          ))}
        </div>
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-3 font-bold">User Profile</div>
        <div className="bg-slate-900/50 p-3 border border-slate-800 rounded">
          <div className="flex justify-between items-center text-[11px] mb-2">
            <span className="text-slate-500">Exp:</span>
            <select 
              value={profile.experience}
              onChange={(e) => setProfile({ ...profile, experience: e.target.value as any })}
              className="bg-transparent font-semibold text-warning-500 outline-none cursor-pointer"
            >
              <option className="bg-bg">Beginner</option>
              <option className="bg-bg">Intermediate</option>
              <option className="bg-bg">Advanced</option>
            </select>
          </div>
          <div className="flex justify-between items-center text-[11px] mb-2">
            <span className="text-slate-500">Style:</span>
            <select 
              value={profile.style}
              onChange={(e) => setProfile({ ...profile, style: e.target.value as any })}
              className="bg-transparent font-semibold text-danger-500 outline-none cursor-pointer"
            >
              <option className="bg-bg">Aggressive</option>
              <option className="bg-bg">Conservative</option>
              <option className="bg-bg">Systematic</option>
              <option className="bg-bg">Discretionary</option>
            </select>
          </div>
          <div className="flex flex-col gap-1 text-[11px]">
            <span className="text-slate-500">Bias/Weakness:</span>
            <input 
              type="text"
              value={profile.weakness}
              onChange={(e) => setProfile({ ...profile, weakness: e.target.value })}
              className="bg-slate-950 border border-slate-800 rounded px-2 py-1 font-semibold text-slate-300 outline-none w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
