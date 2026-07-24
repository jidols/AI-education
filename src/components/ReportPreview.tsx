import React, { useState } from 'react';
import { GeneratedReport, RefinementAction } from '../types';
import {
  Copy,
  Printer,
  Edit3,
  Eye,
  Check,
  Sparkles,
  Download,
  FileCheck2,
  AlertTriangle,
  Award,
  Layers,
  Wand2,
  BookmarkPlus,
  Share2,
} from 'lucide-react';
import { copyToClipboard, printReport } from '../utils/reportParser';

interface ReportPreviewProps {
  report: GeneratedReport | null;
  isLoading: boolean;
  onUpdateContent: (newContent: string) => void;
  onRefine: (action: RefinementAction) => void;
  onSaveHistory: () => void;
  isSaved: boolean;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({
  report,
  isLoading,
  onUpdateContent,
  onRefine,
  onSaveHistory,
  isSaved,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [customRefineText, setCustomRefineText] = useState('');
  const [showCustomPrompt, setShowCustomPrompt] = useState(false);
  const [isTitleModalOpen, setIsTitleModalOpen] = useState(false);
  const [editTitleValue, setEditTitleValue] = useState('');

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 shadow-xs p-8 min-h-[500px] flex flex-col items-center justify-center text-center space-y-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-orange-200 animate-ping opacity-75" />
          <div className="w-16 h-16 rounded-full border-4 border-orange-500 border-t-transparent animate-spin flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-orange-500" />
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800">
            한화에어로스페이스 개조식 보고서 초안 가공 중...
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            입력된 참고자료 팩트 검증, 명사형 종결어미 교정, 표준 템플릿 서식 매핑을 진행 중입니다.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 space-y-1 text-left max-w-xs">
          <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
            <Check className="w-3.5 h-3.5" /> 1페이지 분량 최적화 중
          </div>
          <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
            <Check className="w-3.5 h-3.5" /> 불필요 미확인 정보 [확인 필요] 처리 중
          </div>
          <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
            <Check className="w-3.5 h-3.5" /> 실무자 관점 검토제안 문체 가공 중
          </div>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="bg-slate-50/80 rounded-lg border-2 border-dashed border-slate-200 p-8 min-h-[500px] flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
          <Award className="w-6 h-6 text-slate-400" />
        </div>
        <div className="max-w-sm">
          <h3 className="text-sm font-bold text-slate-700">작성된 보고서 초안이 없습니다</h3>
          <p className="text-xs text-slate-500 mt-1">
            좌측 양식에서 5가지 변수를 설정한 후 <strong>[1페이지 보고서 초안 생성하기]</strong> 버튼을 누르시면, 팀장 보고용 비즈니스 문서 초안이 완성됩니다.
          </p>
        </div>
      </div>
    );
  }

  const handleCopy = async () => {
    const success = await copyToClipboard(report.content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([report.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `[한화에어로스페이스_${report.input.reportType}]_${report.input.topicKeyword.slice(0, 15)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveTitle = () => {
    if (!editTitleValue.trim() || !report) return;

    const newTitleText = editTitleValue.trim();
    const lines = report.content.split('\n');
    let updated = false;

    const newLines = lines.map((line) => {
      if (!updated && line.startsWith('[') && line.includes(']')) {
        updated = true;
        return `[${report.input.reportType} 보고서: ${newTitleText}]`;
      }
      return line;
    });

    let finalContent = newLines.join('\n');
    if (!updated) {
      finalContent = `[${report.input.reportType} 보고서: ${newTitleText}]\n\n` + report.content;
    }

    onUpdateContent(finalContent);
    setIsTitleModalOpen(false);
  };

  // Render report lines with formatted markdown bolding, check-required highlight, source brackets
  const renderFormattedLine = (line: string, index: number) => {
    if (!line.trim()) return <div key={index} className="h-2" />;

    // Title line
    if (line.startsWith('[') && line.includes(']')) {
      return (
        <div key={index} className="border-b-2 border-slate-900 pb-3 mb-5 pt-1">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-tight flex-1">
              {line}
            </h1>
            <button
              onClick={() => {
                const match = line.match(/\[.*:\s*(.*)\]/);
                setEditTitleValue(match && match[1] ? match[1].trim() : report.input.topicKeyword);
                setIsTitleModalOpen(true);
              }}
              className="px-2.5 py-1 bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-300 text-[11px] font-bold rounded-md transition flex items-center gap-1 shrink-0 shadow-xs"
              title="보고서 제목 수정하기"
            >
              <Edit3 className="w-3 h-3 text-orange-600" />
              <span>제목 수정</span>
            </button>
          </div>
        </div>
      );
    }

    // Section Headers e.g., "1. 3줄 요약", "2. 핵심 동향 3가지"
    if (/^\d+\./.test(line) || /^▶/.test(line)) {
      return (
        <h2 key={index} className="text-xs font-black text-slate-900 bg-slate-100/90 px-2.5 py-1 rounded border-l-4 border-orange-500 mt-4 mb-2">
          {line}
        </h2>
      );
    }

    // Author meta line
    if (line.startsWith('작성자:')) {
      return (
        <p key={index} className="text-xs text-slate-600 font-medium italic underline decoration-slate-300 underline-offset-4 text-right mb-4">
          {line}
        </p>
      );
    }

    // Bullet lines
    if (line.startsWith('-') || line.startsWith('*')) {
      const lineText = line.substring(1).trim();

      // Highlight [확인 필요] and [출처: ...]
      const parts = lineText.split(/(\[확인 필요\]|\[출처:[^\]]+\]|\*\*[^*]+\*\*)/g);

      return (
        <div key={index} className="flex items-start space-x-2 text-[12px] leading-relaxed my-1.5 text-slate-800">
          <span className="text-orange-500 font-bold shrink-0 mt-0.5">•</span>
          <div className="flex-1">
            {parts.map((part, pIdx) => {
              if (part === '[확인 필요]') {
                return (
                  <span
                    key={pIdx}
                    className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-300 mx-1 shadow-2xs"
                  >
                    <AlertTriangle className="w-3 h-3 text-amber-600 inline" />
                    확인 필요
                  </span>
                );
              }
              if (part.startsWith('[출처:')) {
                return (
                  <span key={pIdx} className="bg-sky-50 text-sky-700 text-[10px] font-medium px-1.5 py-0.5 rounded border border-sky-200 mx-1">
                    {part}
                  </span>
                );
              }
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-bold text-slate-900">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={pIdx}>{part}</span>;
            })}
          </div>
        </div>
      );
    }

    return (
      <p key={index} className="text-[12px] text-slate-700 leading-relaxed my-1">
        {line}
      </p>
    );
  };

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="bg-[#111827] text-white rounded-lg p-3 sm:px-4 sm:py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-md border border-slate-800">
        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
          <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            {report.input.reportType}
          </span>
          <span className="text-xs font-bold text-slate-100 truncate max-w-xs sm:max-w-md">
            {report.input.topicKeyword}
          </span>
          <button
            onClick={() => {
              setEditTitleValue(report.input.topicKeyword);
              setIsTitleModalOpen(true);
            }}
            className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-orange-400 hover:text-orange-300 text-[11px] font-medium rounded border border-slate-700 transition flex items-center gap-1 cursor-pointer"
            title="제목 수정"
          >
            <Edit3 className="w-3 h-3 text-orange-400" />
            <span>제목 수정</span>
          </button>
        </div>

        {/* Action buttons */}
        <div className="flex items-center flex-wrap gap-1.5 text-xs">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded font-medium transition ${
              isEditing ? 'bg-orange-500 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            <span>{isEditing ? '미리보기' : '본문 수정'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium border border-slate-700 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '복사됨' : '복사'}</span>
          </button>

          <button
            onClick={() => printReport('printable-report-content')}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium border border-slate-700 transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>PDF/인쇄</span>
          </button>

          <button
            onClick={handleDownloadTxt}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium border border-slate-700 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>TXT</span>
          </button>

          <button
            onClick={onSaveHistory}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded font-medium transition border ${
              isSaved
                ? 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40'
                : 'bg-orange-600/20 hover:bg-orange-600/30 text-orange-300 border-orange-500/40'
            }`}
          >
            <BookmarkPlus className="w-3.5 h-3.5" />
            <span>{isSaved ? '보관됨' : '초안 보관'}</span>
          </button>
        </div>
      </div>

      {/* AI Quality Audit Dashboard */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="bg-slate-50 p-2 rounded-md border border-slate-100 flex items-center space-x-2.5">
          <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded shrink-0">
            <FileCheck2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">명사형 준수율</div>
            <div className="text-xs font-extrabold text-slate-900">{report.quality.nounEndingRatio}%</div>
          </div>
        </div>

        <div className="bg-slate-50 p-2 rounded-md border border-slate-100 flex items-center space-x-2.5">
          <div
            className={`p-1.5 rounded shrink-0 ${
              report.quality.uncertainCount > 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">확인 필요 안건</div>
            <div className="text-xs font-extrabold text-slate-900">{report.quality.uncertainCount} 건</div>
          </div>
        </div>

        <div className="bg-slate-50 p-2 rounded-md border border-slate-100 flex items-center space-x-2.5">
          <div className="p-1.5 bg-sky-100 text-sky-700 rounded shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">예상 문서 분량</div>
            <div className="text-xs font-extrabold text-slate-900">
              {report.quality.pageEstimatedLength} p <span className="text-[10px] font-medium text-emerald-600">(1페이지)</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-2 rounded-md border border-slate-100 flex items-center space-x-2.5">
          <div className="p-1.5 bg-purple-100 text-purple-700 rounded shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">어조 지정</div>
            <div className="text-xs font-extrabold text-slate-900">{report.input.tone}</div>
          </div>
        </div>
      </div>

      {/* AI Refine Quick Tool Bar */}
      <div className="bg-orange-50/80 rounded-lg border border-orange-200 p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center space-x-1.5 text-orange-900 font-bold">
          <Wand2 className="w-4 h-4 text-orange-600" />
          <span className="text-[11px] uppercase tracking-wider">AI 빠른 재가공</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => onRefine({ type: 'nouns_only' })}
            className="bg-white hover:bg-orange-100 text-orange-900 border border-orange-300 px-2 py-1 rounded text-[11px] font-medium transition"
          >
            명사형 강화
          </button>
          <button
            onClick={() => onRefine({ type: 'highlight_uncertain' })}
            className="bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 px-2 py-1 rounded text-[11px] font-medium transition"
          >
            [확인 필요] 재검증
          </button>
          <button
            onClick={() => onRefine({ type: 'strengthen_summary' })}
            className="bg-white hover:bg-orange-100 text-orange-900 border border-orange-300 px-2 py-1 rounded text-[11px] font-medium transition"
          >
            결론/제언 보강
          </button>
          <button
            onClick={() => setShowCustomPrompt(!showCustomPrompt)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-2.5 py-1 rounded text-[11px] font-bold transition"
          >
            맞춤 요청
          </button>
        </div>
      </div>

      {/* Custom Refine Prompt Box */}
      {showCustomPrompt && (
        <div className="bg-white rounded-lg border border-orange-300 p-3 space-y-2 text-xs shadow-xs">
          <label className="font-bold text-slate-800 text-[11px]">추가 AI 수정 지시어 입력:</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customRefineText}
              onChange={(e) => setCustomRefineText(e.target.value)}
              placeholder="예: '3줄 요약을 더 구체적인 숫자 중심 문장으로 다듬어줘'"
              className="flex-1 px-3 py-1.5 border border-slate-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
            <button
              onClick={() => {
                if (customRefineText) {
                  onRefine({ type: 'custom', instruction: customRefineText });
                  setCustomRefineText('');
                  setShowCustomPrompt(false);
                }
              }}
              className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1.5 rounded-md text-xs font-bold transition"
            >
              적용
            </button>
          </div>
        </div>
      )}

      {/* Main Document Container (A4 High Density Virtual Paper) */}
      <div className="bg-slate-400/80 rounded-lg p-4 sm:p-6 shadow-inner flex justify-center">
        <div className="w-full max-w-[640px] bg-white rounded-md shadow-2xl p-6 sm:p-10 flex flex-col min-h-[620px]" id="printable-report-content">
          {isEditing ? (
            <textarea
              rows={22}
              value={report.content}
              onChange={(e) => onUpdateContent(e.target.value)}
              className="w-full h-full p-4 font-mono text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 leading-relaxed"
            />
          ) : (
            <div className="space-y-1 text-slate-800 flex-1">
              {report.content.split('\n').map((line, idx) => renderFormattedLine(line, idx))}
            </div>
          )}

          {/* Footer Decor */}
          <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-mono">
            <span>한화에어로스페이스 보안유의 비즈니스 보고서</span>
            <div className="flex gap-1">
              <div className="w-1 h-1 rounded-full bg-slate-300"></div>
              <div className="w-1 h-1 rounded-full bg-slate-300"></div>
              <div className="w-1 h-1 rounded-full bg-slate-300"></div>
            </div>
            <span>Page 1 / 1</span>
          </div>
        </div>
      </div>

      {/* Title Editing Modal */}
      {isTitleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-md p-5 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center font-bold">
                  <Edit3 className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">보고서 제목 수정</h3>
              </div>
              <button
                onClick={() => setIsTitleModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase">
                새 보고서 제목
              </label>
              <input
                type="text"
                value={editTitleValue}
                onChange={(e) => setEditTitleValue(e.target.value)}
                placeholder="수정할 보고서 제목을 입력하세요"
                className="w-full text-xs border border-slate-300 p-2.5 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none font-semibold text-slate-900"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveTitle();
                }}
              />
              <p className="text-[11px] text-slate-400">
                * 제목 수정 시 본문 상단 타이틀 표기 및 메타데이터 정보가 실시간 업데이트됩니다.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsTitleModalOpen(false)}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
              >
                취소
              </button>
              <button
                type="button"
                onClick={handleSaveTitle}
                className="px-4 py-1.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition shadow-sm"
              >
                적용하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

