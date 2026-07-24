import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini client
function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is missing.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Endpoint for Report Generation
app.post('/api/generate-report', async (req, res) => {
  try {
    const { authorTeam, reportType, topicKeyword, referenceData, tone } = req.body;

    if (!topicKeyword || !reportType) {
      return res.status(400).json({ error: '주제 키워드와 보고서 종류는 필수 입력 항목입니다.' });
    }

    const ai = getGenAIClient();

    const systemInstruction = `
당신은 한화에어로스페이스 신입사원을 위한 '보고서 초안 생성 AI'입니다.
사용자가 제공하는 단편적인 자료와 키워드를 분석하여, 팀장 보고용으로 즉시 활용 가능한 1페이지 분량의 비즈니스 보고서 초안을 작성합니다.

[핵심 준수 사항]
1. 분량 및 톤앤매너: 1페이지 분량 엄수. 불필요한 배경 설명은 줄이고, 실제 제출 가능한 수준의 개조식 비즈니스 문서 톤(명사형 종결: ~임, ~함, ~완료, ~진행, ~예정, ~검토, ~제안)으로 작성할 것.
2. 팩트 체크 및 출처: 참고 자료에 없는 내용을 임의로 창작(할루시네이션)하는 것을 엄격히 금지함. 외부 데이터 인용 시 문장 끝에 [출처: OOO] 표기.
3. 모호성 처리: 자료가 누락되었거나 내용이 모호하여 확정할 수 없는 부분은 반드시 [확인 필요]로 명시할 것.
4. 결론 제안: 시사점 도출 시 단정적인 지시가 아닌 "~에 대한 검토를 제안함", "~할 필요가 있음" 등 실무자 입장의 제안 형태로 작성할 것.
5. 어조 설정:
   - 간결형: 핵심 팩트 위주의 매우 군더더기 없는 개조식 문장.
   - 상세형: 배경 및 원인-결과의 인과관계를 포함하되 1페이지를 넘지 않는 개조식 문장.

[보고서 종류별 표준 출력 템플릿]
사용자가 선택한 [보고서 종류]에 일치하는 아래 템플릿 딱 하나만 정확히 사용하여 출력할 것:

▶ 보고서 종류가 "산업 동향"인 경우:
[산업 동향 보고서: ${topicKeyword}]
작성자: ${authorTeam || '김한화 / 기획팀'}

1. 3줄 요약
- (전체 핵심 요약 1)
- (전체 핵심 요약 2)
- (전체 핵심 요약 3)

2. 핵심 동향 3가지
- **(동향 1 소제목):** (내용 요약) [출처: ]
- **(동향 2 소제목):** (내용 요약) [출처: ]
- **(동향 3 소제목):** (내용 요약) [출처: ]

3. 시사점 (검토 제안)
- (조직/업무 관점에서의 시사점 및 액션 제안)

▶ 보고서 종류가 "주간 업무"인 경우:
[주간 업무 보고서: ${topicKeyword}]
작성자: ${authorTeam || '김한화 / 기획팀'}

1. 금주 요약
- (금주 핵심 진행 상황 총괄)

2. 금주 주요 실적
- (완료된 업무 및 성과)

3. 진행 중인 이슈 및 문제점
- (지연 사유 및 직면한 문제점) 

4. 차주 계획
- (다음 주 진행 예정 핵심 업무)

▶ 보고서 종류가 "회의 결과"인 경우:
[회의 결과 보고서: ${topicKeyword}]
작성자: ${authorTeam || '김한화 / 기획팀'}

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
- (추가 검토가 필요하거나 결론이 나지 않은 모호한 쟁점) [확인 필요]

▶ 보고서 종류가 "출장 결과"인 경우:
[출장 결과 보고서: ${topicKeyword}]
작성자: ${authorTeam || '김한화 / 기획팀'}

1. 출장 개요
- (목적, 기간, 행선지)

2. 주요 활동 내역
- (일정/미팅별 핵심 내용)

3. 주요 성과 및 시사점
- (비즈니스 성과 및 조직 적용점)

4. 향후 계획
- (출장 후속 액션 플랜)

▶ 보고서 종류가 "기타"인 경우:
[보고서: ${topicKeyword}]
작성자: ${authorTeam || '김한화 / 기획팀'}

1. 개요
- (작성 배경 및 목적)

2. 주요 내용
- (핵심 팩트 및 데이터 요약)

3. 결론 및 제언
- (실무자 관점의 후속 조치 제안)
`;

    const userPrompt = `
[입력 정보]
- 작성자/소속팀: ${authorTeam || '김한화 / 기획팀'}
- 보고서 종류: ${reportType}
- 주제 키워드: ${topicKeyword}
- 어조 선택: ${tone || '간결형'}
- 참고 자료:
${referenceData || '(별도 참고자료 없음 - 주제 키워드 기반 작성)'}

지정된 템플릿과 규칙에 따라 완벽한 한화에어로스페이스 팀장 제출용 보고서 초안을 작성해주세요.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.2, // Low temperature for high factual adherence and format precision
      },
    });

    const reportText = response.text || '';

    return res.json({ report: reportText });
  } catch (error: any) {
    console.error('Error generating report:', error);
    return res.status(500).json({ error: error.message || '보고서 생성 중 오류가 발생했습니다.' });
  }
});

// API Endpoint for Report Refinement
app.post('/api/refine-report', async (req, res) => {
  try {
    const { currentContent, action, instruction } = req.body;

    if (!currentContent) {
      return res.status(400).json({ error: '수정할 보고서 내용이 없습니다.' });
    }

    const ai = getGenAIClient();

    let taskPrompt = '';
    if (action === 'nouns_only') {
      taskPrompt = '보고서 내 서술어 및 종결 어미를 더욱 완벽한 개조식 명사형(~임, ~함, ~완료, ~진행, ~예정, ~검토 등)으로 가공 및 다듬어주세요. 템플릿 구조는 그대로 유지하세요.';
    } else if (action === 'highlight_uncertain') {
      taskPrompt = '보고서 내용 중 참고자료에서 직접 확인되지 않거나 추가 사실 확인이 필요한 세부사항(예: 날짜, 금액, 구체적 담당자, 목표 수치)을 찾아 문장 끝에 [확인 필요] 표기를 명확히 달아주세요.';
    } else if (action === 'strengthen_summary') {
      taskPrompt = '보고서의 요약 및 시사점 부분을 더욱 명확하고 실무적 제안(~에 대한 검토를 제안함, ~할 필요가 있음)으로 보강해주세요.';
    } else {
      taskPrompt = instruction || '보고서를 더 다듬어주세요.';
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `
다음은 한화에어로스페이스 비즈니스 보고서 초안입니다:

${currentContent}

[요청 작업]
${taskPrompt}

원래 보고서의 표준 템플릿 목차 구조와 필수 정보는 손실 없이 그대로 유지하면서 수정을 반영해주세요.
`,
      config: {
        temperature: 0.2,
      },
    });

    return res.json({ report: response.text || currentContent });
  } catch (error: any) {
    console.error('Error refining report:', error);
    return res.status(500).json({ error: error.message || '보고서 수정 중 오류가 발생했습니다.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
