import React from 'react';
import { X, Trash2, Clock, FileText, ChevronRight, Download } from 'lucide-react';
import { GeneratedReport } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: GeneratedReport[];
  onSelectReport: (report: GeneratedReport) => void;
  onClearHistory: () => void;
  onDeleteReport: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectReport,
  onClearHistory,
  onDeleteReport,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Drawer Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-orange-400" />
            <h3 className="text-sm font-bold">보고서 초안 작성 이력 ({history.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {history.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-slate-400 text-xs">
              <FileText className="w-8 h-8 text-slate-300 mb-2" />
              <p>보관된 보고서 초안이 없습니다.</p>
              <p className="text-[11px] text-slate-400 mt-1">
                보고서를 생성한 후 [초안 보관]을 누르면 이곳에 저장됩니다.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 hover:border-orange-400 rounded-xl p-3 bg-white hover:bg-orange-50/30 transition shadow-2xs group flex flex-col justify-between"
              >
                <div
                  className="cursor-pointer space-y-1.5"
                  onClick={() => {
                    onSelectReport(item);
                    onClose();
                  }}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="bg-orange-100 text-orange-800 font-bold px-2 py-0.5 rounded">
                      {item.input.reportType}
                    </span>
                    <span className="text-slate-400 font-mono">{item.createdAt}</span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-orange-700 transition line-clamp-1">
                    {item.input.topicKeyword}
                  </h4>

                  <p className="text-[11px] text-slate-500 font-mono">
                    작성자: {item.input.authorTeam} | 어조: {item.input.tone}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => {
                      onSelectReport(item);
                      onClose();
                    }}
                    className="text-orange-600 hover:text-orange-700 font-bold text-[11px] flex items-center gap-1"
                  >
                    <span>불러오기</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteReport(item.id);
                    }}
                    className="text-slate-400 hover:text-red-600 p-1 rounded transition"
                    title="삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs">
            <button
              onClick={onClearHistory}
              className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>전체 삭제</span>
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-bold"
            >
              닫기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
