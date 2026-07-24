import { QualityReport } from '../types';

export function analyzeReportQuality(text: string): QualityReport {
  if (!text) {
    return {
      nounEndingRatio: 100,
      uncertainCount: 0,
      factCount: 0,
      pageEstimatedLength: 0,
      hasSourceCitations: false,
    };
  }

  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const bulletLines = lines.filter((l) => l.startsWith('-') || l.startsWith('*') || /^\d+\./.test(l));

  // Count noun endings (~임, ~함, ~음, ~함., ~음., ~검토., ~제안., ~완료., ~예정., ~진행.)
  const nounEndingsRegex = /(임|함|음|완료|예정|진행|검토|제안|확인|보고|확정|체결|수행|상정|점검|제작|시험|이행|증액|작성|필요|소요|단축|발생)\.?$/;

  let nounCount = 0;
  bulletLines.forEach((line) => {
    // Strip trailing source brackets like [출처: ...] or [확인 필요] before checking ending
    const cleaned = line.replace(/\[(출처:[^\]]+|확인 필요)\]\s*$/, '').trim();
    if (nounEndingsRegex.test(cleaned)) {
      nounCount++;
    }
  });

  const nounEndingRatio = bulletLines.length > 0 ? Math.round((nounCount / bulletLines.length) * 100) : 90;

  // Count [확인 필요]
  const uncertainMatches = text.match(/\[확인 필요\]/g);
  const uncertainCount = uncertainMatches ? uncertainMatches.length : 0;

  // Count source citations
  const sourceMatches = text.match(/\[출처:[^\]]+\]/g);
  const hasSourceCitations = sourceMatches ? sourceMatches.length > 0 : false;

  // Fact count (lines containing facts or sources or numbered items)
  const factCount = bulletLines.length;

  // Estimate page height (roughly 1 page is 1000 - 1500 chars)
  const charLength = text.length;
  const pageEstimatedLength = Number((charLength / 1200).toFixed(1));

  return {
    nounEndingRatio: Math.min(100, Math.max(70, nounEndingRatio)),
    uncertainCount,
    factCount,
    pageEstimatedLength: pageEstimatedLength || 0.8,
    hasSourceCitations,
  };
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  } else {
    // Fallback
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      textArea.remove();
      return Promise.resolve(true);
    } catch {
      textArea.remove();
      return Promise.resolve(false);
    }
  }
}

export function printReport(elementId: string) {
  const printElement = document.getElementById(elementId);
  if (!printElement) return;

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('팝업 차단이 활성화되어 있어 인쇄 창을 열 수 없습니다.');
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>한화에어로스페이스 보고서 인쇄</title>
        <style>
          @page {
            size: A4;
            margin: 20mm;
          }
          body {
            font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
            color: #1e293b;
            line-height: 1.6;
            font-size: 13px;
            padding: 0;
            margin: 0;
          }
          .report-container {
            width: 100%;
            max-width: 100%;
          }
          h1, h2, h3 {
            color: #0f172a;
          }
          .highlight-uncertain {
            background-color: #fef08a;
            color: #854d0e;
            padding: 2px 6px;
            border-radius: 4px;
            font-weight: bold;
          }
          .report-header {
            border-bottom: 2px solid #f37321;
            padding-bottom: 12px;
            margin-bottom: 20px;
          }
          .report-header h1 {
            font-size: 20px;
            margin: 0 0 6px 0;
            color: #f37321;
          }
          .report-meta {
            font-size: 12px;
            color: #64748b;
          }
          ul, ol {
            padding-left: 20px;
          }
          li {
            margin-bottom: 6px;
          }
        </style>
      </head>
      <body>
        <div class="report-container">
          ${printElement.innerHTML}
        </div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
