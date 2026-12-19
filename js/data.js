// 방전관 자료. 선의 파장은 「원소의 기원」 사이트(thepalebluedot) 의 원소 지문과 똑같이 맞췄다.
// lines: [파장 nm, 상대 밝기 0~1]
export const GASES = {
  H: { name: '수소', sym: 'H₂', glow: '#ea8cf4', core: '#f7d2ff',
    lines: [[410.2, .14], [434.0, .3], [486.1, .55], [656.3, 1]],
    note: '발머 계열. 656.3 nm 붉은 선이 가장 밝아요. 관은 분홍빛 보라색으로 빛나요.' },
  He: { name: '헬륨', sym: 'He', glow: '#ffb79c', core: '#ffe6da',
    lines: [[447.1, .35], [471.3, .12], [492.2, .16], [501.6, .35], [587.6, 1], [667.8, .45], [706.5, .4]],
    note: '노란 587.6 nm 선이 가장 밝아요. 태양 스펙트럼에서 먼저 발견된 원소예요.' },
  Ne: { name: '네온', sym: 'Ne', glow: '#ff5b2e', core: '#ffc3a8',
    lines: [[585.2, .55], [588.2, .3], [594.5, .45], [603.0, .3], [607.4, .4], [614.3, .5], [621.7, .3], [633.4, .6], [640.2, .85], [650.7, .5]],
    note: '빨강·주황 쪽에 선이 몰려 있어서 네온사인이 붉게 보여요.' },
  Hg: { name: '수은', sym: 'Hg', glow: '#a9bfff', core: '#e6ecff',
    lines: [[404.7, .4], [435.8, .8], [546.1, 1], [577.0, .45], [579.1, .45]],
    note: '형광등 속에 들어 있어요. 초록 546.1 nm 선이 특히 밝아요.' },
};
export const KNOWN = ['H', 'He', 'Ne', 'Hg'];

// 보관함의 관 순서. 미지 기체 A·B 의 정체는 처음 열 때 무작위로 정해진다.
export const TUBES = [
  { id: 'H', label: 'H₂', name: '수소' },
  { id: 'He', label: 'He', name: '헬륨' },
  { id: 'Ne', label: 'Ne', name: '네온' },
  { id: 'Hg', label: 'Hg', name: '수은' },
  { id: 'A', label: '?A', name: '미지 기체 A', unknown: true },
  { id: 'B', label: '?B', name: '미지 기체 B', unknown: true },
];

// 형광등(교실 전등) 빛: 수은선 + 형광체의 넓은 띠
export const ROOM_LIGHT = {
  lines: [[404.7, .25], [435.8, .5], [546.1, .7], [577.0, .25], [579.1, .25]],
  bands: [[487, .25, 14], [545, .35, 12], [611, .45, 10], [590, .15, 30]],
};

// 「원소의 기원」 사진 분석 눈금 (긴 변 3264 px 기준, 0차에서 거리 r)
export const CAL = { W: 3264, H: 2448, lam0: 527.8, r0: 995.2, slope: 0.43549 };
export const rOf = lam => (lam - CAL.lam0) / CAL.slope + CAL.r0;
export const lamOf = r => CAL.lam0 + CAL.slope * (r - CAL.r0);

export const ELEMENT_ORIGIN = 'https://taek31231.github.io/thepalebluedot/#run/element_origin.html';
