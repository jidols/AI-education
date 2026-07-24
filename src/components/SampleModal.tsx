import React from 'react';
import { X, Sparkles, ArrowRight, Layers } from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/samples';
import { PresetSample } from '../types';

interface SampleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPreset: (preset: PresetSample) => void;
}

export const SampleModal: React.FC<SampleModalProps> = ({ isOpen, onClose, onApplyPreset }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-amber-500 rounded-lg text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">한화에어로스페이스 샘플 시나리오</h3>
              <p className="text-xs text-slate-400">원클릭으로 실무 예시 데이터를 로드하여 테스트해보세요.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Presets */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
          {SAMPLE_PRESETS.map((sample) => (
            <div
              key={sample.id}
              onClick={() => {
                onApplyPreset(sample);
                onClose();
              }}
              className="group border border-slate-200 hover:border-orange-500 bg-white hover:bg-orange-50/40 p-4 rounded-xl cursor-pointer transition shadow-xs hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="bg-orange-100 text-orange-800 font-bold text-[11px] px-2 py-0.5 rounded">
                    {sample.badge}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{sample.input.tone}</span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 group-hover:text-orange-700 transition">
                  {sample.title}
                </h4>

                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                  {sample.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-orange-600">
                <span>데이터 즉시 적용</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold transition"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
