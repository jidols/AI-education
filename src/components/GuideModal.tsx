import React from 'react';
import { X, BookOpen, CheckCircle, AlertTriangle, Lightbulb, FileText } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-orange-500 rounded-lg text-white">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">한화에어로스페이스 보고서 작성 가이드</h3>
              <p className="text-xs text-slate-400">신입사원을 위한 1페이지 팀장 보고서 작성 수칙</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-xs text-slate-700 max-h-[75vh] overflow-y-auto">
          {/* Rule 1 */}
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs">
                1
              </span>
              <span>1페이지 분량 엄수 및 개조식 문체 (~임, ~함)</span>
            </div>
            <p className="text-slate-600 leading-relaxed pl-7">
              팀장은 바쁜 일정 속에서 수많은 보고서를 검토합니다. 1페이지를 넘는 장문은 읽기 부담스럽습니다. 수식어나 연결어(~하고, ~하여서)를 전면 제거하고 명사형 어미로 종결합니다.
            </p>
            <div className="pl-7 grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-red-50 border border-red-200 p-2 rounded text-red-800">
                <strong>❌ 지양:</strong> 폴란드 현지 계약 진행 상황을 검토하였고 문제가 없음을 확인하였습니다.
              </div>
              <div className="bg-emerald-50 border border-emerald-200 p-2 rounded text-emerald-800">
                <strong>⭕ 권장:</strong> 폴란드 현지 계약 이행 점검 완료 (특이사항 없음).
              </div>
            </div>
          </div>

          {/* Rule 2 */}
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs">
                2
              </span>
              <span>할루시네이션(임의 창작) 금지 및 출처 명시</span>
            </div>
            <p className="text-slate-600 leading-relaxed pl-7">
              방산 및 우주 항공 비즈니스는 엄격한 보안과 정확한 수치가 핵심입니다. 참고자료에 없는 수치나 일정, 금액을 임의로 상정하여 지어내지 않습니다.
            </p>
            <div className="pl-7 bg-sky-50 border border-sky-200 p-2.5 rounded text-sky-900 text-[11px]">
              <strong>출처 표기 예시:</strong> - K9A1 슬로바키아 도입 협상 가속화 [출처: 동유럽 방산저널 2026.06]
            </div>
          </div>

          {/* Rule 3 */}
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs">
                3
              </span>
              <span>미확인 안건은 반드시 [확인 필요] 표기</span>
            </div>
            <p className="text-slate-600 leading-relaxed pl-7">
              자료가 모호하거나 추가 결재/예산 확인이 필요한 수치는 어설프게 단정짓지 말고 <strong>[확인 필요]</strong> 태그를 명시하여 보고합니다.
            </p>
            <div className="pl-7 bg-amber-50 border border-amber-200 p-2.5 rounded text-amber-900 text-[11px] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>예시: - 3분기 추가 설비 투자 예산 반영 여부 (기획실 협의 진행 중) [확인 필요]</span>
            </div>
          </div>

          {/* Rule 4 */}
          <div className="space-y-2">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-xs">
                4
              </span>
              <span>시사점 및 결론은 실무자 관점의 검토 제안 문체</span>
            </div>
            <p className="text-slate-600 leading-relaxed pl-7">
              상급자에게 "~하라"는 지시형 어조 대신 실무자 입장에서 정중히 검토를 요청하는 문체(~에 대한 검토를 제안함, ~할 필요가 있음)를 사용합니다.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition"
          >
            확인 및 시작하기
          </button>
        </div>
      </div>
    </div>
  );
};
