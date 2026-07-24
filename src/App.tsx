import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ReportForm } from './components/ReportForm';
import { ReportPreview } from './components/ReportPreview';
import { GuideModal } from './components/GuideModal';
import { PromptModal } from './components/PromptModal';
import { SampleModal } from './components/SampleModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ReportInput, GeneratedReport, RefinementAction, PresetSample } from './types';
import { analyzeReportQuality } from './utils/reportParser';
import { SAMPLE_PRESETS } from './data/samples';
import { AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

const INITIAL_INPUT: ReportInput = {
  authorTeam: '김한화 / 기획팀',
  reportType: '산업 동향',
  topicKeyword: '',
  referenceData: '',
  tone: '간결형',
};

export default function App() {
  const [input, setInput] = useState<ReportInput>(INITIAL_INPUT);
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isPromptOpen, setIsPromptOpen] = useState<boolean>(false);
  const [isSampleOpen, setIsSampleOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // History state
  const [history, setHistory] = useState<GeneratedReport[]>([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hanwha_report_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to parse history from localStorage', e);
    }
  }, []);

  const handleInputChange = (updated: Partial<ReportInput>) => {
    setInput((prev) => ({ ...prev, ...updated }));
  };

  const handleReset = () => {
    setInput(INITIAL_INPUT);
    setReport(null);
    setError(null);
  };

  const handleApplyPreset = (preset: PresetSample) => {
    setInput(preset.input);
    setError(null);
  };

  const handleGenerateReport = async () => {
    if (!input.topicKeyword.trim()) {
      setError('주제 키워드를 입력해 주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || '보고서 생성 요청에 실패했습니다.');
      }

      const data = await res.json();
      const content = data.report || '';

      const quality = analyzeReportQuality(content);

      const now = new Date();
      const formattedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(
        now.getDate()
      ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      const newReport: GeneratedReport = {
        id: 'report_' + Date.now(),
        createdAt: formattedDate,
        input: { ...input },
        content,
        quality,
      };

      setReport(newReport);
    } catch (err: any) {
      setError(err.message || '서버 통신 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (action: RefinementAction) => {
    if (!report) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/refine-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentContent: report.content,
          action: action.type,
          instruction: action.instruction,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || '보고서 수정에 실패했습니다.');
      }

      const data = await res.json();
      const newContent = data.report || report.content;

      const newQuality = analyzeReportQuality(newContent);

      setReport({
        ...report,
        content: newContent,
        quality: newQuality,
      });
    } catch (err: any) {
      setError(err.message || '보고서 재가공 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateContent = (newContent: string) => {
    if (!report) return;
    const newQuality = analyzeReportQuality(newContent);
    setReport({
      ...report,
      content: newContent,
      quality: newQuality,
    });
  };

  const handleSaveHistory = () => {
    if (!report) return;
    const exists = history.some((h) => h.id === report.id);
    let updatedHistory = history;
    if (exists) {
      updatedHistory = history.map((h) => (h.id === report.id ? report : h));
    } else {
      updatedHistory = [report, ...history];
    }
    setHistory(updatedHistory);
    try {
      localStorage.setItem('hanwha_report_history', JSON.stringify(updatedHistory));
    } catch (e) {
      console.error('Failed to save history', e);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem('hanwha_report_history', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to delete history', e);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('hanwha_report_history');
    } catch (e) {
      console.error('Failed to clear history', e);
    }
  };

  const isSaved = report ? history.some((h) => h.id === report.id) : false;

  return (
    <div className="min-h-screen bg-slate-100/70 font-sans text-slate-800 flex flex-col">
      {/* Top Header */}
      <Header
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenPrompt={() => setIsPromptOpen(true)}
        onSelectSample={() => setIsSampleOpen(true)}
        historyCount={history.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full space-y-6">
        {/* Error Notification */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl shadow-xs flex items-center justify-between text-xs text-red-800">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-500 hover:text-red-700 font-bold ml-4"
            >
              닫기
            </button>
          </div>
        )}

        {/* Form and Preview Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Form Controls (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            <ReportForm
              input={input}
              onChange={handleInputChange}
              onSubmit={handleGenerateReport}
              onReset={handleReset}
              onSelectSample={() => setIsSampleOpen(true)}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column: Report Document & Preview (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6">
            <ReportPreview
              report={report}
              isLoading={isLoading}
              onUpdateContent={handleUpdateContent}
              onRefine={handleRefine}
              onSaveHistory={handleSaveHistory}
              isSaved={isSaved}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-semibold text-slate-300">
            한화에어로스페이스 신입사원 보고서 초안 생성 AI
          </p>
          <p className="text-slate-500 text-[11px]">
            Powered by Gemini 3.6 Flash &bull; 팀장 보고용 개조식 비즈니스 표준 서식 완벽 지원
          </p>
        </div>
      </footer>

      {/* Modals & Drawer */}
      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
      <PromptModal isOpen={isPromptOpen} onClose={() => setIsPromptOpen(false)} />
      <SampleModal
        isOpen={isSampleOpen}
        onClose={() => setIsSampleOpen(false)}
        onApplyPreset={handleApplyPreset}
      />
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectReport={(selected) => {
          setReport(selected);
          setInput(selected.input);
        }}
        onClearHistory={handleClearHistory}
        onDeleteReport={handleDeleteHistoryItem}
      />
    </div>
  );
}
