import React from 'react';
import { Plane, FileText, BookOpen, Terminal, Sparkles, User } from 'lucide-react';

interface HeaderProps {
  onOpenGuide: () => void;
  onOpenPrompt: () => void;
  onSelectSample: () => void;
  historyCount: number;
  onOpenHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGuide,
  onOpenPrompt,
  onSelectSample,
  historyCount,
  onOpenHistory,
}) => {
  return (
    <header className="h-14 bg-[#111827] border-b border-slate-800 text-white sticky top-0 z-30 shadow-md shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        {/* Brand logo & title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center font-black text-white text-base shadow-sm shrink-0">
            H
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm tracking-tight">Hanwha Aerospace AI Assistant</span>
              <span className="bg-orange-500/20 text-orange-400 border border-orange-500/40 text-[10px] font-bold px-1.5 py-0.2 rounded uppercase tracking-wider hidden sm:inline-block">
                Smart Reporting v2.0
              </span>
            </div>
            <span className="text-slate-400 text-[10px] uppercase tracking-widest truncate">
              팀장 보고용 1페이지 개조식 보고서 초안 생성기
            </span>
          </div>
        </div>

        {/* Action bar */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden lg:flex items-center text-slate-400 text-xs gap-1.5 bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-700/60">
            <User className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-slate-300 font-medium text-[11px]">김한화 사원 | 기획팀</span>
          </div>

          <div className="hidden lg:block h-4 w-px bg-slate-700" />

          <button
            onClick={onSelectSample}
            className="flex items-center space-x-1 py-1.5 px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md border border-slate-700 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>샘플</span>
          </button>

          <button
            onClick={onOpenGuide}
            className="flex items-center space-x-1 py-1.5 px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md border border-slate-700 transition"
          >
            <BookOpen className="w-3.5 h-3.5 text-sky-400" />
            <span>가이드</span>
          </button>

          <button
            onClick={onOpenPrompt}
            className="flex items-center space-x-1 py-1.5 px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md border border-slate-700 transition"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>표준 템플릿</span>
          </button>

          {historyCount > 0 && (
            <button
              onClick={onOpenHistory}
              className="flex items-center space-x-1 py-1.5 px-2.5 bg-orange-600/20 hover:bg-orange-600/30 text-orange-300 text-xs font-medium rounded-md border border-orange-500/30 transition"
            >
              <FileText className="w-3.5 h-3.5 text-orange-400" />
              <span>보관함 ({historyCount})</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

