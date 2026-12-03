// 11/28 현장 결과 — 이름·학교와 연결되지 않은 합계만(강사 기록 제외, 같은 분이 두 번 입장한 것은 한 명으로).
// 원자료: 연수앱 2일차(Firebase)/tools/out/review-1128/dump.json (공개 안 함), 만든 스크립트 tools/_dump1128.mjs(읽기 전용)
export const DATA = {
  people: 6,
  tess: {
    n: 6,
    counts: [16, 15, 15, 9, 7, 6],
    combos: {
      '6,6,6': 6, '3,3,6,6': 6, '4,4,4,4': 6, '3,7,42': 6, '3,8,24': 6, '4,5,20': 6,
      '3,9,18': 4, '3,12,12': 4, '3,10,15': 4,
      '3,3,3,3,3,3': 3, '3,3,3,4,4': 3, '4,6,12': 3, '4,8,8': 3, '3,4,4,6': 3,
      '3,3,4,12': 2, '3,3,3,3,6': 2, '5,5,10': 1,
    },
  },
  polypad: [
    { img: 'shots/polypad-1.jpg', combo: '5.5.10', tiles: '정오각형 20 · 정십각형 4' },
    { img: 'shots/polypad-2.jpg', combo: '5.5.10', tiles: '정오각형 10 · 정십각형 5' },
    { img: 'shots/polypad-3.jpg', combo: '5.5.10', tiles: '정오각형 30 · 정십각형 3' },
    { img: 'shots/polypad-4.jpg', combo: '5.5.10', tiles: '정오각형 6 · 정십각형 2' },
    { img: 'shots/polypad-5.jpg', combo: '3.3.3.4.4', tiles: '정삼각형 25 · 정사각형 16' },
  ],
};
