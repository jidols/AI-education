import React, { useRef } from 'react';
import {
  ReportInput,
  ReportType,
  ToneType,
} from '../types';
import {
  TrendingUp,
  Calendar,
  Users,
  Briefcase,
  FileSpreadsheet,
  Upload,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Zap,
} from 'lucide-react';

interface ReportFormProps {
  input: ReportInput;
  onChange: (updated: Partial<ReportInput>) => void;
  onSubmit: () => void;
  onReset: () => void;
  onSelectSample: () => void;
  isLoading: boolean;
}

const REPORT_TYPES: { type: ReportType; label: string; icon: React.ReactNode; desc: string; sections: string[] }[] = [
  {
    type: '산업 동향',
    label: '산업 동향',
    icon: <TrendingUp className="w-4 h-4" />,
    desc: '글로벌 방산/우주/항공 시장 정보 및 뉴스 분석',
    sections: ['3줄 요약', '핵심 동향 3가지 [출처 표기]', '시사점 (검토 제안)'],
  },
  {
    type: '주간 업무',
    label: '주간 업무',
    icon: <Calendar className="w-4 h-4" />,
    desc: '금주 성과, 이행 이슈 및 차주 핵심 진척 계획',
    sections: ['금주 요약', '금주 주요 실적', '진행 중인 이슈 및 문제점', '차주 계획'],
  },
  {
    type: '회의 결과',
    label: '회의 결과',
    icon: <Users className="w-4 h-4" />,
    desc: '회의 개요, 핵심 논의, 결정사항, Action Item',
    sections: ['회의 개요', '주요 안건', '논의 요지', '결정 사항', '후속 조치', '담당자 및 일정', '확인 필요 사항 [확인 필요]'],
  },
  {
    type: '출장 결과',
    label: '출장 결과',
    icon: <Briefcase className="w-4 h-4" />,
    desc: '사업장/고객사/협력사 방문 실적 및 적용점',
    sections: ['출장 개요', '주요 활동 내역', '주요 성과 및 시사점', '향후 계획'],
  },
  {
    type: '기타',
    label: '기타 보고',
    icon: <FileSpreadsheet className="w-4 h-4" />,
    desc: '자율 안건, DX 제안, 일반 기획/보고안',
    sections: ['개요', '주요 내용', '결론 및 제언'],
  },
];

const DEPT_CHIPS = [
  '김한화 / 기획팀',
  '이우주 / 우주사업부',
  '박항공 / 항공엔진사업부',
  '최방산 / 해외영업팀',
  '정연구 / R&D센터',
  '한품질 / 품질보증팀',
];

export const ReportForm: React.FC<ReportFormProps> = ({
  input,
  onChange,
  onSubmit,
  onReset,
  onSelectSample,
  isLoading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        const existing = input.referenceData ? input.referenceData + '\n\n' : '';
        onChange({ referenceData: existing + `[첨부파일: ${file.name}]\n` + text });
      }
    };
    reader.readAsText(file);
  };

  const selectedTypeInfo = REPORT_TYPES.find((r) => r.type === input.reportType) || REPORT_TYPES[0];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-6">
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>보고서 입력 변수 설정</span>
            <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              5가지 필수 변수
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            단편적인 참고자료 및 키워드를 입력하시면 팀장 보고용 개조식 초안으로 가공됩니다.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSelectSample}
            className="text-xs text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-2.5 py-1.5 rounded-lg font-medium transition flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>샘플 불러오기</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg font-medium transition flex items-center gap-1"
            title="모든 입력 초기화"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>초기화</span>
          </button>
        </div>
      </div>

      {/* Variable 1: 작성자 소속팀 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
            <span className="text-orange-600 font-extrabold">*</span> 1. 작성자 및 소속팀
          </label>
          <span className="text-[11px] text-slate-400">기본값: 김한화 / 기획팀</span>
        </div>
        <input
          type="text"
          value={input.authorTeam}
          onChange={(e) => onChange({ authorTeam: e.target.value })}
          placeholder="예: 김한화 / 기획팀"
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-slate-50/50"
        />
        {/* Quick Dept Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {DEPT_CHIPS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => onChange({ authorTeam: dept })}
              className={`text-[11px] px-2.5 py-1 rounded-md transition font-medium ${
                input.authorTeam === dept
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Variable 2: 보고서 종류 */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
          <span className="text-orange-600 font-extrabold">*</span> 2. 보고서 종류 (템플릿 지정)
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {REPORT_TYPES.map((rt) => {
            const isSelected = input.reportType === rt.type;
            return (
              <button
                key={rt.type}
                type="button"
                onClick={() => onChange({ reportType: rt.type })}
                className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50/70 text-orange-900 shadow-sm ring-2 ring-orange-400/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`p-1.5 rounded-lg mb-1 ${
                    isSelected ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {rt.icon}
                </div>
                <span className="text-xs font-bold">{rt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Template Section Guide */}
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-800 bg-slate-200 text-[11px] px-2 py-0.5 rounded">
              선택된 템플릿 목차
            </span>
            <span className="text-slate-500">{selectedTypeInfo.desc}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {selectedTypeInfo.sections.map((sec, idx) => (
              <span key={idx} className="bg-white border border-slate-200 px-2 py-0.5 rounded text-[11px] font-mono text-slate-700">
                {sec}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Variable 3: 주제 키워드 (보고서 제목) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-[11px] font-bold text-slate-500 uppercase">
            3. 주제 키워드 (보고서 제목)
          </label>
          <span className="text-[10px] text-orange-600 font-semibold">* 필수 입력</span>
        </div>
        <input
          type="text"
          value={input.topicKeyword}
          onChange={(e) => onChange({ topicKeyword: e.target.value })}
          placeholder="예: 폴란드 K2 전차 2차 이행계약 현황 및 대응 전략"
          className="w-full text-xs border border-slate-200 p-2.5 rounded-md focus:ring-1 focus:ring-orange-500 outline-none font-semibold text-slate-900 bg-white"
        />
      </div>

      {/* Variable 4: 참고 자료 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
            <span>4. 참고 자료 (기초 데이터 / 메모 / 회의록)</span>
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-[11px] text-slate-600 hover:text-orange-600 flex items-center gap-1 border border-slate-200 hover:border-orange-300 px-2 py-0.5 rounded bg-white transition"
            >
              <Upload className="w-3 h-3" />
              <span>파일 연결 (.txt)</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".txt,.md,.json,.csv"
              className="hidden"
            />
            <span className="text-[11px] text-slate-400">{input.referenceData.length} 자</span>
          </div>
        </div>

        <textarea
          rows={5}
          value={input.referenceData}
          onChange={(e) => onChange({ referenceData: e.target.value })}
          placeholder="뉴스 기사, 회의 메모, 수치 데이터, 전자우편 내용 등을 붙여넣으세요. 참고자료에 없는 세부사항은 환각(할루시네이션) 없이 [확인 필요] 표기됩니다."
          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent font-mono leading-relaxed bg-slate-50/30"
        />

        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 bg-amber-50/60 border border-amber-200/60 p-2 rounded-lg">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>
            <strong>할루시네이션 방지 지침:</strong> 입력된 자료에 없는 가상의 금액·날짜·숫자는 임의 창작되지 않으며, 누락된 핵심 쟁점은 <strong>[확인 필요]</strong>로 명시됩니다.
          </span>
        </div>
      </div>

      {/* Variable 5: 어조 선택 */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
          <span className="text-orange-600 font-extrabold">*</span> 5. 어조 선택 (Tone)
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onChange({ tone: '간결형' })}
            className={`p-3 rounded-xl border text-left transition flex items-start space-x-3 ${
              input.tone === '간결형'
                ? 'border-orange-500 bg-orange-50/60 ring-2 ring-orange-400/30'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                input.tone === '간결형' ? 'border-orange-600 bg-orange-600' : 'border-slate-300'
              }`}
            >
              {input.tone === '간결형' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span>간결형 (핵심 팩트 위주)</span>
                <span className="bg-slate-200 text-slate-700 text-[10px] px-1.5 py-0.2 rounded font-normal">
                  팀장 빠른 보고용
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                군더더기를 전면 배제하고 수치, 핵심 사실, 액션 아이템 중심의 아주 짧은 개조식 문장 구성.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onChange({ tone: '상세형' })}
            className={`p-3 rounded-xl border text-left transition flex items-start space-x-3 ${
              input.tone === '상세형'
                ? 'border-orange-500 bg-orange-50/60 ring-2 ring-orange-400/30'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                input.tone === '상세형' ? 'border-orange-600 bg-orange-600' : 'border-slate-300'
              }`}
            >
              {input.tone === '상세형' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span>상세형 (배경 및 인과관계 포함)</span>
                <span className="bg-slate-200 text-slate-700 text-[10px] px-1.5 py-0.2 rounded font-normal">
                  기획안/임원 보고용
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                추진 배경, 발생 원인 및 기대 효과의 논리적 연결 고리를 개조식으로 충실히 기술.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Rules compliance banner */}
      <div className="bg-slate-900 text-slate-200 p-3.5 rounded-xl text-xs space-y-1.5">
        <div className="font-semibold text-orange-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-orange-400" />
          <span>한화에어로스페이스 신입사원 보고서 자동 적용 수칙</span>
        </div>
        <ul className="text-[11px] text-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 pl-5 list-disc">
          <li>1페이지 분량 엄수 (넘치지 않는 가독성)</li>
          <li>개조식 명사형 어조 (~임, ~함, ~완료 종결)</li>
          <li>출처 명시 [출처: OOO]</li>
          <li>미확정 안건은 [확인 필요] 명시</li>
          <li>시사점은 실무자 제안형 문체로 작성</li>
          <li>지정된 템플릿 구조 100% 반영</li>
        </ul>
      </div>

      {/* Submit Button */}
      <button
        type="button"
        disabled={isLoading || !input.topicKeyword}
        onClick={onSubmit}
        className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-lg transition flex items-center justify-center space-x-2 ${
          isLoading || !input.topicKeyword
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-amber-500 via-orange-600 to-orange-700 hover:from-amber-600 hover:to-orange-800 text-white shadow-orange-500/25 active:scale-[0.99]'
        }`}
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>한화에어로스페이스 1페이지 보고서 초안 생성 중...</span>
          </>
        ) : (
          <>
            <Zap className="w-4 h-4 fill-white" />
            <span>1페이지 보고서 초안 생성하기</span>
          </>
        )}
      </button>
    </div>
  );
};
