export type ReportType = '산업 동향' | '주간 업무' | '회의 결과' | '출장 결과' | '기타';

export type ToneType = '간결형' | '상세형';

export interface ReportInput {
  authorTeam: string; // {{작성자_소속팀}}
  reportType: ReportType; // {{보고서_종류}}
  topicKeyword: string; // {{주제_키워드}}
  referenceData: string; // {{참고_자료}}
  tone: ToneType; // {{어조_선택}}
}

export interface PresetSample {
  id: string;
  title: string;
  badge: ReportType;
  input: ReportInput;
  description: string;
}

export interface RefinementAction {
  type: 'nouns_only' | 'highlight_uncertain' | 'strengthen_summary' | 'custom';
  instruction?: string;
}

export interface QualityReport {
  nounEndingRatio: number; // percentage of lines ending with nouns or (~임, ~함)
  uncertainCount: number; // count of [확인 필요]
  factCount: number; // count of fact items / sources
  pageEstimatedLength: number; // estimate relative page height (0.8 - 1.2 pages)
  hasSourceCitations: boolean;
}

export interface GeneratedReport {
  id: string;
  createdAt: string;
  input: ReportInput;
  content: string;
  quality: QualityReport;
}
