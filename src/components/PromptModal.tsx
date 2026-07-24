import React from 'react';
import { X, Terminal, Code, Check } from 'lucide-react';

interface PromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromptModal: React.FC<PromptModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-500 rounded-lg text-white">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">보고서 종류별 표준 템플릿 프롬프트 구조</h3>
              <p className="text-xs text-slate-400">AI가 적용하는 한화에어로스페이스 5대 양식 서식 정의</p>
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
        <div className="p-6 space-y-4 text-xs font-mono bg-slate-950 text-emerald-400 max-h-[70vh] overflow-y-auto leading-relaxed border-t border-slate-800">
          <div>
            <span className="text-slate-500">// 1. 산업 동향 템플릿</span>
            <pre className="text-slate-200 whitespace-pre-wrap font-mono mt-1 bg-slate-900 p-3 rounded border border-slate-800">
{`[산업 동향 보고서: {{주제_키워드}}]
작성자: {{작성자_소속팀}}

1. 3줄 요약
- (전체 핵심 요약 1)
- (전체 핵심 요약 2)
- (전체 핵심 요약 3)

2. 핵심 동향 3가지
- **(동향 1 소제목):** (내용 요약) [출처: ]
- **(동향 2 소제목):** (내용 요약) [출처: ]
- **(동향 3 소제목):** (내용 요약) [출처: ]

3. 시사점 (검토 제안)
- (조직/업무 관점에서의 시사점 및 액션 제안)`}
            </pre>
          </div>

          <div>
            <span className="text-slate-500">// 2. 주간 업무 템플릿</span>
            <pre className="text-slate-200 whitespace-pre-wrap font-mono mt-1 bg-slate-900 p-3 rounded border border-slate-800">
{`[주간 업무 보고서: {{주제_키워드}}]
작성자: {{작성자_소속팀}}

1. 금주 요약
- (금주 핵심 진행 상황 총괄)

2. 금주 주요 실적
- (완료된 업무 및 성과)

3. 진행 중인 이슈 및 문제점
- (지연 사유 및 직면한 문제점) 

4. 차주 계획
- (다음 주 진행 예정 핵심 업무)`}
            </pre>
          </div>

          <div>
            <span className="text-slate-500">// 3. 회의 결과 템플릿</span>
            <pre className="text-slate-200 whitespace-pre-wrap font-mono mt-1 bg-slate-900 p-3 rounded border border-slate-800">
{`[회의 결과 보고서: {{주제_키워드}}]
작성자: {{작성자_소속팀}}

1. 회의 개요
- (목적, 일시, 장소, 참석자 등)

2. 주요 안건
- (회의를 관통하는 핵심 논의 주제)

3. 논의 요지
- (발언 내용을 그대로 길게 옮기지 말고, 핵심 쟁점만 압축하여 작성)

4. 결정 사항
- (합의되고 결정된 사항 명확히 기재)

5. 후속 조치
- (결정 사항에 따른 구체적인 Action Item)

6. 담당자 및 일정
- (후속 조치별 담당자 및 완료 목표 일정)

7. 확인 필요 사항
- (추가 검토가 필요하거나 결론이 나지 않은 모호한 쟁점) [확인 필요]`}
            </pre>
          </div>

          <div>
            <span className="text-slate-500">// 4. 출장 결과 템플릿</span>
            <pre className="text-slate-200 whitespace-pre-wrap font-mono mt-1 bg-slate-900 p-3 rounded border border-slate-800">
{`[출장 결과 보고서: {{주제_키워드}}]
작성자: {{작성자_소속팀}}

1. 출장 개요
- (목적, 기간, 행선지)

2. 주요 활동 내역
- (일정/미팅별 핵심 내용)

3. 주요 성과 및 시사점
- (비즈니스 성과 및 조직 적용점)

4. 향후 계획
- (출장 후속 액션 플랜)`}
            </pre>
          </div>

          <div>
            <span className="text-slate-500">// 5. 기타 템플릿</span>
            <pre className="text-slate-200 whitespace-pre-wrap font-mono mt-1 bg-slate-900 p-3 rounded border border-slate-800">
{`[보고서: {{주제_키워드}}]
작성자: {{작성자_소속팀}}

1. 개요
- (작성 배경 및 목적)

2. 주요 내용
- (핵심 팩트 및 데이터 요약)

3. 결론 및 제언
- (실무자 관점의 후속 조치 제안)`}
            </pre>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-900 border-t border-slate-800 p-4 flex justify-between items-center text-xs text-slate-400">
          <span>Gemini 3.6 Flash 모델 기반 시스템 프롬프트 가동</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
