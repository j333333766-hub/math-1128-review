// 「나의 2026학년도 수업 이야기」 2일차(2026.11.28) 복기 — 연수 사이트 math-1128 의 common.js·story.js 내용을 정적으로 옮김.
// 학생 기록이 쌓이는 실제 앱·db 체험 계정이 필요한 연수용 서버는 싣지 않는다(1일차 복기와 같은 원칙).
import { DATA } from './data.js';

const RED = '#e84118', BLUE = '#17b5e2', YEL = '#e0a800', GRN = '#2e9a5c';
const CALC_COPY = 'https://docs.google.com/spreadsheets/d/1sAgBDU3gAdeaX3Yb-vj_kUcr8O6iFQ0tOwA9cEzLvyw/copy';
const SEAT_COPY = 'https://docs.google.com/spreadsheets/d/1IL_JVTXZDG_FOctMJKEY-gxsF-N89KhUvSvj53l3WqM/copy';
const CALC_WIN = [['1등', '장O환'], ['2등', '조O진']];

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'style') e.style.cssText = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c);
  return e;
}
const emo = (code) => `emoji/${code}.svg`;

// ---------- 2부·3부 정류장 (연수 사이트 story.js PARTS 에서 옮김) ----------
const GAS_HINT = '연수용 사본(가상 학생)이에요. 1학년 1반 1번처럼 아무 번호와 생년월일 2013.01.01.로 들어가 볼 수 있어요.';
const STORY = [
  { term: '1학기', unit: '1·2단원 수와 연산 · 문자와 식', title: '개념별 체험 콘텐츠 + 형성평가 앱',
    tech: ['HTML', '구글 사이트 도구', 'Apps Script', '스프레드시트'],
    text: '교과서에 맞춘 개념별 체험 콘텐츠를 HTML로 짜서 구글 사이트로 제공하고, Apps Script 형성평가(정답 제출) 앱으로 학생들의 학습을 관리했어요.',
    imgs: ['story/u12-site.jpg', 'story/u12-check.jpg'],
    try: [{ label: '1·2단원 체험 콘텐츠(구글 사이트)', url: 'https://sites.google.com/gclass.ice.go.kr/guwolmath1' }, { label: '형성평가 앱 (연수용 · 가상 학생)', url: 'https://j333333766-hub.github.io/math-1128-gas/form/' }],
    demo: GAS_HINT },
  { term: '1학기', unit: '3단원 함수', title: '학생 화면 + 교사 대시보드',
    tech: ['Apps Script', '교사 대시보드', '실시간 모니터링'],
    text: 'Apps Script로 학생 화면과 교사 대시보드를 함께 만들어, 학생들이 어디까지 하고 있는지 교사가 수업 중에 바로 볼 수 있게 했어요.',
    imgs: ['story/u3.jpg'],
    try: [{ label: '3단원 함수 수업 앱 (연수용 · 가상 학생)', url: 'https://j333333766-hub.github.io/math-1128-gas/unit3/' }],
    demo: GAS_HINT },
  { term: '2학기', unit: '4·5단원 도형의 기초 · 도형의 성질', title: '기하 디지털 체험관 + 실시간 현황판',
    tech: ['인터랙티브 HTML', 'three.js', '수학적 다양성의 원리', '실시간 현황판'],
    text: '종이로는 나타내기 어려운 기하 개념을 수학적 다양성의 원리로 조작해 보는 디지털 체험관(27종)을 만들었어요. 교사 현황판에서 어떤 콘텐츠를 하는지, 다른 창·탭에 있는지, 활동 점수까지 실시간으로 봐요.',
    imgs: ['story/u45-content.jpg', 'story/u45-dash.jpg'] },
  { term: '2학기', unit: '오답의 재발견 (회전체) · 창의재단 사업', title: 'Firebase로 키운 수업 플랫폼',
    tech: ['Firebase', '학교 구글 계정 로그인', '나이스 API', '화면 제어'],
    text: '학교 구글 계정으로 로그인해 학습 데이터와 점수가 이어져요. 수업 전 준비학습으로 초등 개념을 진단해 오개념을 미리 모으고, 나이스 API로 시간표를 맞춰 수학일기를 쓰며, 실시간 수업 모니터링과 학생 화면 제어까지 더했어요. 자세한 체험은 1일차 복기 사이트(han.gl/261127)에 있어요.',
    imgs: ['story/odap.jpg'],
    try: [{ label: '1일차 「오답의 재발견」 복기 사이트', url: 'https://han.gl/261127' }] },
  { term: '2학기', unit: '6단원 통계 · 우리 반을 그래프로', title: '우리 반 자료로 하는 실시간 통계 수업',
    tech: ['Firebase', '학교 구글 계정 로그인', '실시간 진행판', 'Gemini 피드백'],
    text: '1차시에 우리 반이 직접 답한 설문이 이후 차시의 자료가 돼요. 14차시를 교사가 단계별로 열면 학생 화면이 함께 넘어가고, 교사 화면 왼쪽에는 문제, 오른쪽에는 반 응답·정답률이 실시간으로 떠요. 자료 카드를 끌어 크기순으로 늘어놓고, 대푯값을 구한 뒤 그 의미를 한 문장으로 쓰면 Gemini가 피드백을 줘요.',
    imgs: [] },
  { term: '함께', unit: '북부수학개념어휘사전', title: '기초학력 학생의 자기주도 학습',
    tech: ['Firebase', '개념 어휘', '자기주도 학습'],
    text: '기초학력 미도달 학생들이 수학 개념 어휘를 스스로 익히며 학습할 수 있는 프로그램이에요.',
    imgs: ['story/bukbu.jpg'],
    try: [{ label: '학습지 미리보기 (로그인 없이)', url: 'https://j333333766-hub.github.io/bukbu-math-vocab-preview/' }] },
];

const EVAL = [
  { term: '수업 중', unit: '형성평가 앱', title: '형성평가 앱으로 학습 관리',
    tech: ['Apps Script', '스프레드시트', '점수 대시보드'],
    text: 'Apps Script 형성평가 앱으로 학생들이 답을 내면 바로 채점되고, 반·문항별 점수가 대시보드에 모여 학습을 관리할 수 있어요.',
    imgs: ['story/u12-check.jpg'],
    try: [{ label: '형성평가 앱 (연수용 · 가상 학생)', url: 'https://j333333766-hub.github.io/math-1128-gas/form/' }],
    demo: GAS_HINT },
  { term: '시험', unit: '디지털 OMR 카드', title: '스마트 채점이 적용된 디지털 OMR',
    tech: ['Apps Script', '자동 채점', '스프레드시트'],
    text: '학생이 디지털 OMR 카드에 답을 표시하면 Apps Script가 정답과 맞춰 바로 채점하고 결과를 시트로 정리해요.',
    imgs: [],
    try: [{ label: '디지털 OMR (연수용 · 가상 학생)', url: 'https://j333333766-hub.github.io/math-1128-gas/omr/' }],
    demo: GAS_HINT },
  { term: '과정', unit: '패들렛 + 제미나이 노트북', title: '학습 과정 기록으로 특기사항 쓰기',
    tech: ['패들렛', '마크다운 내보내기', '제미나이 노트북'],
    text: '학생은 과제를 올릴 때 제목에 학번·이름을 쓰고, 과제마다 배운 점과 느낀 점을 적어요. 교사는 패들렛 고급 공유의 ‘마크다운 문서 내보내기’로 한 파일로 받아 제미나이 노트북에 넣고 특기사항 초안을 만든 뒤, 직접 읽고 고쳐 완성해요.',
    imgs: ['eval/markdown.jpg'],
    try: [{ label: '가상 학생 과제 기록 (패들렛 마크다운 내보내기 모양)', url: 'files/practice-padlet-export.md', dl: true },
          { label: '제미나이 노트북(NotebookLM) 열기', url: 'https://notebooklm.google.com/' }],
    demo: '가상 학생 기록 파일을 받아 제미나이 노트북 소스로 올리고, 학생 한 명의 특기사항 초안을 받아 직접 고쳐 보세요.' },
  { term: '평가', unit: '논·서술형 손글씨 답안', title: 'PDF 분할 + 제미나이 노트북 · 클로드 채점',
    tech: ['PDF 종합툴', '제미나이 노트북', '클로드', '채점기준'],
    text: '스캔한 손글씨 답안지를 PDF 종합툴로 학생별·문항별로 나누고, 제미나이 노트북과 클로드에 채점기준과 함께 넣어 채점 의견을 받아요. 점수와 근거는 교사가 다시 확인해 결정해요(H-A-H).',
    imgs: ['eval/pdftool.jpg', 'eval/notebook-process.jpg'],
    try: [{ label: '실습 ① 회전체 서술형 문항·채점기준', url: 'files/practice-01-rubric.pdf' },
          { label: '실습 ② 가상 학생 답안 12건', url: 'files/practice-02-answers.pdf' },
          { label: '실습 ③ 교사 채점 예시 5건', url: 'files/practice-03-teacher.pdf' },
          { label: '실습 ④ 실습 순서와 프롬프트 5단계', url: 'files/practice-04-prompts.pdf' },
          { label: 'PDF 종합툴 (파일은 내 브라우저 안에서만 처리)', url: 'pdftool/index.html' },
          { label: '제미나이 노트북(NotebookLM) 열기', url: 'https://notebooklm.google.com/' }],
    demo: '실습 ①~③을 제미나이 노트북에 올리고 ④의 프롬프트 5단계로 채점 의견을 받아, 교사 채점과 비교해 보세요. 실습 자료는 모두 강사가 만든 가상 자료예요.' },
  { term: '수업 중', unit: '화면 실시간 모니터링', title: '노트북 수업의 과정 중심 평가 · 이번 주 통계 수업',
    tech: ['학생화면전송 앱', '교사 노트북 서버', 'AI 분석용 고화질 캡처', '학생별 PDF → 구글 드라이브', 'AI 자동 점검 보고서'],
    text: '학생은 「학생화면전송」 앱을 켜고 수업 코드로 접속해요. 교사 노트북에는 반 전체 화면이 격자로 실시간으로 뜨고, 수업이 끝나면 학생마다 그 시간의 화면 캡처가 PDF 한 개로 묶여 구글 드라이브에 올라가요. 평일 15:30에는 AI가 그날 PDF를 읽고 수업별 활동·우선 확인·확인 필요 학생을 정리한 점검 보고서를 써 줘요.',
    case: { h: '연수 주간(11/25~27) 1학년 통계 수업(「우리 반을 그래프로」 대푯값 차시)에서 쓴 기록', items: [
      '11/25(수) 3개 반 77명 · 캡처 13,427장을 AI가 모두 검토해 우선 확인·확인 필요 학생을 골라 주었어요.',
      '11/26(목) 3개 반 79명, 11/27(금) 4개 반 109명의 화면기록 PDF가 수업마다 자동으로 쌓였어요(학생 1명·1시간 = 18~58MB).',
      '과정 평가: 정상 활동 화면으로 그날 차시 활동(최빈값 개념 빈칸 채우기 등)을 실제로 했는지, 어디서 멈췄는지 확인해요.',
      '배운 점: 파일이 10MB를 넘으면 AI가 드라이브에서 바로 못 받아 11/26·27은 대부분 검토하지 못했어요 → 캡처 화질·간격을 줄이거나 학교 컴퓨터를 켜 두기.',
      'AI 판단은 참고용 — 지도 전에는 원본 화면을 직접 봐요.'] },
    imgs: ['eval/monitor.jpg'],
    try: [{ label: '화면 모니터링 프로그램 소개', url: 'https://j33333376-ops.github.io/screen-monitor/%ED%99%8D%EB%B3%B4%ED%8E%98%EC%9D%B4%EC%A7%80.html' }] },
];

// ---------- 단계 (연수 당일 8단계 + 자료 모음) ----------
const STEPS = [
  { id: 'room', no: 1, short: '출석', part: '시작', c: YEL, title: '출석 체크 · 연수실 입장', tag: '시작 · 출석',
    desc: '연수 사이트에 학교·이름을 고르고 들어오면, 강사 큰 화면의 연수실 그림에 내 자리가 생겼어요. 1일차와 같은 교실 그림으로 누가 들어왔는지 한눈에 보며 시작했어요. 수업에서 출석을 부르는 대신 쓸 수 있는 방법이에요.' },
  { id: 'calc', no: 2, short: '계산왕', part: '여는 활동', c: RED, title: '계산왕 뽑기 대회 · 우리 학교로 가져가기', tag: '기존 대회를 새로운 방식으로',
    desc: '종이로 하던 계산 대회를 실시간 누적 점수 앱으로 바꾼 사례예요. 대회는 1일차(11/27)에 했고, 2일차에는 우리 학교에서 바로 쓸 수 있게 구글 시트판 사본을 내 드라이브에 만들어 보았어요.',
    links: [{ label: '우리 학교용 계산왕 시트 사본 만들기', sub: 'han.gl/계산왕시트사본 · 구글 계정 필요', url: CALC_COPY, emoji: '1f4c4', ext: true },
            { label: '계산왕 대회 화면 (인천수학축전 앱)', sub: 'han.gl/수학축전계산왕', url: 'https://imf12-calcking.web.app', emoji: '1f3c6', ext: true }] },
  { id: 'pyth', no: 3, short: '피타고라스 음률', part: '1부 · 수업 사례', c: BLUE, title: '피타고라스 음률 수업 사례', tag: '수학 융합 수업 사례 · 피타고라스 음률',
    desc: '현의 길이 비(2:3, 1:2)로 음을 만드는 피타고라스 음률 수업 사례예요. 이어폰을 끼고 소리를 들으며 ① 완전5도·완전8도 → ② 3옥타브로 넓혀 보기 → ③ 음률 계산기 → ④ 피타고라스 콤마 → ⑤ 숫자로 연주하기 순서로 탐구했어요.',
    links: [{ label: '① 완전5도, 완전8도 이해하기', url: 'tools/fifth-octave.html', emoji: '1f3b5' },
            { label: '② 완전5도, 완전8도 (3옥타브)', url: 'tools/fifth-octave-3.html', emoji: '1f3b6' },
            { label: '③ 피타고라스 음률 계산기', url: 'tools/pyth-calculator.html', emoji: '1f9ee' },
            { label: '④ 피타고라스 콤마 확인하기', url: 'tools/pyth-comma.html', emoji: '1f50d' },
            { label: '⑤ 숫자로 연주하기', sub: '분수·π·e·√n 의 숫자 배열을 음으로', url: 'tools/number-music.html', emoji: '1f3b9' }] },
  { id: 'tess', no: 4, short: '테셀레이션', part: '1부 · 수업 사례', c: GRN, title: '꼭짓점 마스터: 360°의 비밀', tag: '수학 융합 수업 사례 · 테셀레이션',
    desc: '폴리패드로 한 종류의 정다각형으로 평면을 채워 본 뒤, 한 꼭짓점에 정다각형을 모아 내각의 합이 360°가 되는 17가지 조합을 찾았어요. 마지막으로 폴리패드 미션에서 고른 조합으로 테셀레이션을 깔아 보았어요.',
    links: [{ label: '1. 폴리패드로 평면 채우기', sub: '정다각형 한 종류로 빈틈없이', url: 'tools/polypad-free.html', emoji: '1f4d0' },
            { label: '2. 꼭짓점 마스터 (17가지 조합 찾기)', sub: '연수에서 쓴 어려운 버전', url: 'tools/vertex-master.html', emoji: '1f537' },
            { label: '3. 폴리패드로 테셀레이션 깔기', sub: '미션 3가지 · 그림으로 저장', url: 'tools/polypad-tess.html', emoji: '1f9e9' },
            { label: '4. 정규·반정규 테셀레이션 17가지 정리', sub: 'PDF', url: 'files/tess-17.pdf', emoji: '1f4c4', ext: true }] },
  { id: 'seat', no: 5, short: '자리배치', part: '수업 운영', c: YEL, title: '자리배치·체크리스트 체험', tag: '수업 운영 도구',
    desc: '1학년 5개 반(가상 학생 150명)으로 자리배치·랜덤 배치·체크리스트 기록·발표자 뽑기를 직접 해 보았어요. 체크리스트 기록은 강사·연수생 모두 함께 실시간으로 보였어요. 우리 반에 쓰려면 개인정보를 뺀 공유용 시트를 내 드라이브로 사본 만든 뒤 Apps Script로 배포해요.',
    links: [{ label: '자리배치 프로그램 체험판 (가상 학생)', sub: '연수 사이트의 체험판 · 기록은 내 브라우저 계정에만', url: 'https://math-1128.web.app/seat', emoji: '1fa91', ext: true },
            { label: '우리 학교용 자리배치 시트 사본 만들기', sub: '가상 학생 150명 + Apps Script · 구글 계정 필요', url: SEAT_COPY, emoji: '1f4c4', ext: true }] },
  { id: 'story', no: 6, short: '수업이야기', part: '2부', c: RED, title: '나의 2026학년도 수업이야기', tag: '2부 · 1학년 수학, 한 해의 수업 일기',
    desc: 'HTML과 구글 사이트에서 시작해 Apps Script, Firebase로 이어진 여섯 정류장이에요.', evo: ['HTML + 구글 사이트', 'Apps Script', 'Firebase'], stops: STORY },
  { id: 'eval', no: 7, short: '평가이야기', part: '3부', c: BLUE, title: '나의 AI 활용 평가 이야기', tag: '3부 · 평가를 돕는 AI, 판단하는 교사',
    desc: '형성평가와 자동 채점에서 시작해, AI로 과정을 기록하고 논·서술형 답안을 함께 읽는 데까지 온 다섯 정류장이에요.', evo: ['자동 채점', 'AI 기록 정리', 'AI 채점 보조 + 교사 판단', '과정 관찰'], stops: EVAL },
  { id: 'vote', no: 8, short: '실시간 투표', part: '실습', c: GRN, title: 'Gemini로 실시간 투표 그래프 만들기', tag: '실습 · 구글 시트 + Apps Script + Gemini',
    desc: '설계서(요청문)를 Gemini에게 주고 투표 앱을 처음부터 만들어 배포해 보았어요. [실습 안내]를 열어 순서대로 — 새 시트 → 요청문 복사해 Gemini에 → 파일 3개 붙여 넣기 → setup 실행·승인 → 웹 앱 배포(모든 사용자) → 휴대폰으로 투표. 개인 Gmail 계정으로 해 보세요.',
    links: [{ label: '실습 안내 · 요청문 복사 (여기서 시작)', url: 'files/vote-guide.html', emoji: '1f4d6' },
            { label: '새 구글 시트 만들기', url: 'https://sheets.new', emoji: '1f4c4', ext: true },
            { label: 'Gemini 열기', url: 'https://gemini.google.com/app', emoji: '2728', ext: true }] },
  { id: 'links', no: 9, short: '자료·짧은 주소', part: '모아 보기', c: RED, title: '이틀 동안 쓴 자료 · 짧은 주소 모음', tag: '우리 학교로 가져가기',
    desc: '연수에서 보여 드린 도구와 자료를 짧은 주소로 모았어요. 주소를 눌러 열거나 [복사]로 동료에게 바로 나눠 주세요.' },
];

const SHORTS = [
  ['261128', '이 복기 사이트', '2일차 「나의 2026학년도 수업 이야기」를 다시 보기', 'https://han.gl/261128'],
  ['261127', '1일차 복기 사이트', '11/27(금) 「오답의 재발견」을 다시 보기', 'https://han.gl/261127'],
  ['계산왕시트사본', '우리 학교용 계산왕 시트', '구글 시트 사본 만들기(앱스 스크립트 포함)', 'https://han.gl/계산왕시트사본'],
  ['수학축전계산왕', '계산왕 대회 앱', '인천수학축전 실시간 누적 점수 앱', 'https://han.gl/수학축전계산왕'],
  ['오답의재발견영상', '오답의 재발견 한 학기 영상', '유튜브 2분 30초', 'https://han.gl/오답의재발견영상'],
  ['그림판3D', '그림판 3D', '3D 모델(GLB)에 색칠하기', 'https://han.gl/그림판3D'],
  ['AR3D', 'GLB AR 뷰어', '내 3D 작품 파일을 휴대폰에서 AR로 띄우기', 'https://han.gl/AR3D'],
];

// 꼭짓점 17가지 · 평면을 채우는 조합(순서를 맞추면)
const COMBOS = ['3,3,3,3,3,3', '4,4,4,4', '6,6,6', '3,3,3,3,6', '3,3,3,4,4', '3,3,4,12', '3,3,6,6', '3,4,4,6', '3,7,42', '3,8,24', '3,9,18', '3,10,15', '3,12,12', '4,5,20', '4,6,12', '4,8,8', '5,5,10'];
const TILES = { '3,3,3,3,3,3': '3⁶ 정규', '4,4,4,4': '4⁴ 정규', '6,6,6': '6³ 정규', '3,3,3,3,6': '3.3.3.3.6', '3,3,3,4,4': '3.3.3.4.4 · 3.3.4.3.4', '3,3,6,6': '3.6.3.6', '3,4,4,6': '3.4.6.4', '3,12,12': '3.12.12', '4,6,12': '4.6.12', '4,8,8': '4.8.8' };

// ---------- 그리기 ----------
const tools = STEPS.reduce((a, s) => a + (s.links || []).length + (s.stops || []).reduce((b, t) => b + (t.try || []).length, 0), 0);
document.getElementById('stats').append(
  ...[[DATA.people, '명 사이트 참여'], [8, '단계'], [11, '곳 수업·평가 정류장'], [tools, '가지 도구·자료']]
    .map(([n, t]) => el('div', {}, el('b', {}, String(n)), el('span', {}, t))));

const toc = document.getElementById('toc');
for (const s of STEPS) toc.append(el('a', { href: '#' + s.id, style: `--c:${s.c}` }, el('span', { class: 'no' }, s.no), el('span', {}, s.short, el('span', { class: 'part' }, s.part))));

const box = document.getElementById('steps');
for (const s of STEPS) {
  const card = el('section', { class: 'card', id: s.id, style: `--c:${s.c}` },
    el('div', { class: 'step-head' }, el('div', { class: 'step-no' }, s.no), el('span', { class: 'step-tag' }, s.tag), el('h2', {}, s.title)),
    el('p', { class: 'desc' }, s.desc));
  if (s.evo) card.append(el('div', { class: 'evo' }, s.evo.flatMap((t, i) => [i ? el('span', { class: 'arr' }, '→') : null, el('span', { class: 'ev' }, t)])));
  if (s.links) card.append(toolList(s.links));
  if (s.stops) card.append(el('div', { class: 'stops' }, s.stops.map((t, i) => stopCard(t, i + 1))));
  const extra = { calc: calcPart, tess: tessPart, links: linksPart }[s.id];
  if (extra) card.append(...[].concat(extra()));
  box.append(card);
}

function toolList(links) {
  return el('div', { class: 'tools' }, links.map((l) => {
    const inner = [el('img', { src: emo(l.emoji), alt: '' }), el('span', {}, l.label, l.sub ? el('small', {}, l.sub) : null), el('span', { class: 'go', 'aria-hidden': 'true' }, l.ext ? '↗' : '▶')];
    if (l.ext) return el('a', { class: 'tool', href: l.url, target: '_blank', rel: 'noopener' }, inner);
    return el('button', { class: 'tool', type: 'button', onclick: () => openViewer(l.label, l.url) }, inner);
  }));
}

function stopCard(t, n) {
  return el('article', { class: 'stop' },
    el('div', { class: 'stop-top' }, el('span', { class: 'stop-no' }, `정류장 ${n}`), el('span', { class: 'stop-term' }, t.term), el('span', { class: 'stop-unit' }, t.unit)),
    el('h3', {}, t.title),
    el('div', { class: 'chips' }, t.tech.map((x) => el('span', {}, x))),
    el('p', {}, t.text),
    t.case ? el('div', { class: 'stop-case' }, el('b', {}, t.case.h), el('ul', {}, t.case.items.map((x) => el('li', {}, x)))) : null,
    t.imgs.length ? el('div', { class: 'stop-imgs' }, t.imgs.map((src) => el('img', { src, alt: t.title, loading: 'lazy', onclick: () => zoom(src) }))) : null,
    t.try ? el('div', { class: 'stop-links' }, t.try.map((l) => el('a', Object.assign({ href: l.url, target: '_blank', rel: 'noopener' }, l.dl ? { download: '' } : {}), l.label, ' ↗'))) : null,
    t.demo ? el('p', { class: 'note' }, t.demo) : null);
}

function calcPart() {
  return [el('div', { class: 'winners' }, el('b', {}, '🏆 1일차(11/27) 계산왕'),
    ...CALC_WIN.map(([r, n]) => el('span', { class: 'win' }, el('em', {}, r), ` ${n} 선생님`))),
  el('div', { class: 'prizes' },
    ...[['1등', '알지오매스 활용 문항디자인', 'img/book-item-design.jpg', 'https://product.kyobobook.co.kr/detail/S000218972927'],
        ['2등', '알지오매스 활용 중학교 수학 프로젝트 활동', 'img/book-project.jpg', 'https://product.kyobobook.co.kr/detail/S000213104896']]
      .map(([r, t, img, url]) => el('a', { class: 'prize', href: url, target: '_blank', rel: 'noopener' }, el('img', { src: img, alt: '' }),
        el('div', {}, el('b', {}, `🎁 ${r} 선물 · ${CALC_WIN.find((w) => w[0] === r)[1]} 선생님`), el('br'), `『${t}』`))))];
}

function tessPart() {
  const t = DATA.tess;
  const avg = (t.counts.reduce((a, b) => a + b, 0) / t.n).toFixed(1);
  return el('div', { class: 'result' },
    el('h3', {}, `꼭짓점 마스터 — 조합마다 찾은 사람 (${t.n}명)`),
    el('div', { class: 'dots' }, el('span', {}, `평균 ${avg} / 17`), ...t.counts.map((n) => el('span', {}, `${n}가지`))),
    el('div', { class: 'combo-grid' }, COMBOS.map((k) => {
      const n = t.combos[k] || 0;
      return el('div', { class: 'combo' },
        el('b', {}, k.split(',').join('.')),
        TILES[k] ? el('span', { class: 'badge tile' }, '평면을 채움') : el('span', { class: 'badge no' }, '꼭짓점만'),
        el('div', { class: 'meter' }, el('i', { style: `width:${(n / t.n) * 100}%` })),
        el('small', {}, `${n}/${t.n}명 찾음${TILES[k] ? ' · ' + TILES[k] : ''}`));
    })),
    el('p', { class: 'note' }, '6.6.6·3.3.6.6·4.4.4.4와 함께 3.7.42·3.8.24·4.5.20은 모두가 찾았어요. 가장 드물게 찾은 것은 5.5.10(1명)과 3.3.4.12·3.3.3.3.6(2명)이었어요. 17가지 모두 한 꼭짓점에서는 360°가 되지만, 평면 전체를 채우는 것은 10가지(순서까지 따지면 정규 3 + 반정규 8)뿐이에요.'),
    el('h3', { style: 'margin-top:18px' }, '폴리패드 미션 작품'),
    el('div', { class: 'gallery' }, DATA.polypad.map((p, i) => el('figure', {},
      el('img', { src: p.img, alt: `폴리패드 작품 ${i + 1}`, loading: 'lazy', onclick: () => zoom(p.img) }),
      el('figcaption', {}, `${p.combo} · ${p.tiles}`)))),
    el('p', { class: 'note' }, '다섯 작품 중 네 작품이 꼭짓점 마스터에서 가장 찾기 어려웠던 5.5.10을 골라 직접 깔아 보았어요. 한 꼭짓점에서는 정오각형 2개와 정십각형 1개가 딱 맞지만, 이어 붙이다 보면 정오각형끼리 겹치거나 틈이 생겨 평면 전체로는 이어지지 않는다는 것을 그림으로 확인할 수 있어요. 3.3.3.4.4 작품은 띠 모양과 바람개비 모양 배열을 함께 시도했어요.'));
}

function linksPart() {
  return [
    el('table', { class: 'short-table' },
      el('thead', {}, el('tr', {}, el('th', {}, '짧은 주소'), el('th', {}, '무엇'), el('th', {}, '설명'), el('th', {}, ''))),
      el('tbody', {}, SHORTS.map(([alias, what, note, url]) => el('tr', {},
        el('td', {}, el('a', { class: 'sl', href: url, target: '_blank', rel: 'noopener' }, 'han.gl/' + alias)),
        el('td', {}, what), el('td', {}, el('small', {}, note)),
        el('td', {}, el('button', { class: 'copy-b', type: 'button', onclick: (e) => copy(url, e.target) }, '복사')))))),
    el('p', { class: 'note' }, '오답의 재발견·우리 반을 그래프로·기하 디지털 체험관·북부수학개념어휘사전 실제 앱은 학교 학생 기록이 쌓이는 서비스라 주소를 싣지 않았어요. 연수 때 쓴 체험 계정·연수용 시험 서버는 연수가 끝나면 정리해요.'),
  ];
}

function copy(text, btn) {
  const done = () => { btn.textContent = '복사됨'; setTimeout(() => (btn.textContent = '복사'), 1500); };
  (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(done).catch(() => {
    const t = el('textarea', {}, text); document.body.append(t); t.select();
    try { document.execCommand('copy'); done(); } catch { /* 무시 */ } t.remove();
  });
}

// ---------- 보기 창 ----------
const viewer = document.getElementById('viewer'), frame = document.getElementById('viewer-frame');
let lastFocus = null;
function openViewer(title, url) {
  lastFocus = document.activeElement;
  document.getElementById('viewer-title').textContent = title;
  document.getElementById('viewer-new').href = url;
  frame.src = url;
  viewer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('viewer-close').focus();
}
function closeViewer() {
  viewer.classList.add('hidden'); frame.src = 'about:blank'; document.body.style.overflow = '';
  lastFocus?.focus();
}
document.getElementById('viewer-close').addEventListener('click', closeViewer);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!viewer.classList.contains('hidden')) closeViewer(); document.querySelector('.zoom')?.remove(); } });
function zoom(src) {
  const z = el('div', { class: 'zoom', onclick: () => z.remove() }, el('img', { src, alt: '' }));
  document.body.append(z);
}
