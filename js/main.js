// 방전관과 분광기: 전원장치를 안전하게 다루고, CD 분광기로 선 스펙트럼을 관찰·촬영한다.
import { GASES, KNOWN, TUBES, ELEMENT_ORIGIN } from './data.js';
import { SCENE_SVG } from './scene.js';
import { renderSpectrum, lamAt, photoCanvas, wlRGB, distFactor } from './spectrum.js';
import { toast } from './toast.js';
import { phoneDock } from './phone.js';

phoneDock(['#mission']);   // 휴대폰: 할 일 패널을 그림 아래로

const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KEY = 'spectrumTube.v1';
const TUBE = Object.fromEntries(TUBES.map(t => [t.id, t]));

/* ---------- 상태 ---------- */
function fresh() {
  const pool = [...KNOWN].sort(() => Math.random() - .5);
  return { tubeIn: null, plugged: false, sw: false, lights: true, unknown: { A: pool[0], B: pool[1] },
    obs: Object.fromEntries(TUBES.map(t => [t.id, { marks: [], photos: [], answer: null, tries: 0 }])), mistakes: {}, finished: false };
}
let st;
try { st = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch { st = fresh(); }
st.sw = false;                          // 다시 열면 전원은 꺼진 채로
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* 저장 실패는 무시 */ } };
let held = null, onTime = 0, warnedLong = false;
const temps = {};                       // 관 온도 0~1
const gasOf = id => TUBE[id]?.unknown ? st.unknown[id] : id;
const power = () => st.sw && st.plugged;
const glowing = () => power() && !!st.tubeIn;

/* ---------- 실수 기록 ---------- */
const MISTAKE = {
  insertOn: ['danger', '전원이 켜진 채로 방전관을 끼우려 했어요. 수천 V 고전압에 감전될 수 있어요!', '스위치를 끄고 끼워요.'],
  touchOn: ['danger', '켜진 방전관·소켓을 만지려 했어요. 고전압에 감전될 수 있어요!', '관을 빼거나 만질 때는 먼저 스위치를 꺼요.'],
  hot: ['warn', '방금까지 켜져 있던 관은 뜨거워요. 손을 델 수 있어요.', '스위치를 끄고 관이 식을 때까지 잠깐 기다려요.'],
  noTube: ['warn', '관을 끼우지 않고 켰어요. 빈 소켓에 고전압이 걸려요.', '관을 먼저 끼우고 스위치를 켜요.'],
  long: ['warn', '방전관을 30초 넘게 켜 두었어요. 관이 뜨거워지고 수명이 줄어요.', '관찰과 촬영이 끝나면 바로 스위치를 꺼요.'],
  unplugOn: ['warn', '스위치를 켠 채로 플러그를 뽑았어요.', '스위치를 먼저 끄고 플러그를 뽑아요.'],
  close: ['warn', '분광기를 고전압 관에 너무 가까이 댔어요.', '관에 닿지 않게 10 cm 넘게 떨어져서 봐요.'],
  zoom: ['warn', '카메라를 확대해서 찍었어요. 「원소의 기원」 사진 분석에서 파장 눈금이 틀어져요.', '배율 1.0배로 찍어요.'],
  lightsPhoto: ['warn', '교실 전등을 켠 채로 찍었어요. 형광등 빛의 선이 섞여요.', '전등을 끄고 찍어요.'],
};
function mistake(k) {
  const [lv, text, fix] = MISTAKE[k];
  toast(lv, text);
  const m = st.mistakes[k] || { count: 0 };
  m.count++; st.mistakes[k] = m; save();
}

/* ---------- 장면 ---------- */
$('scene').innerHTML = SCENE_SVG;
const svg = $('labSvg');
const SLOT_Y = i => 497 + i * 28;

function tubeH(x, y, op = 1) {
  return `<g transform="translate(${x} ${y})" opacity="${op}">
    <rect x="0" y="-6" width="14" height="12" rx="2" fill="#b9c0c9"/><rect x="186" y="-6" width="14" height="12" rx="2" fill="#b9c0c9"/>
    <rect x="14" y="-9" width="42" height="18" rx="9" fill="#e6f0f5" fill-opacity=".85" stroke="#9fb3bf" stroke-width="1.2"/>
    <rect x="144" y="-9" width="42" height="18" rx="9" fill="#e6f0f5" fill-opacity=".85" stroke="#9fb3bf" stroke-width="1.2"/>
    <rect x="52" y="-2.5" width="96" height="5" fill="#e6f0f5" stroke="#9fb3bf" stroke-width="1"/>
    <path d="M20 -5 H50" stroke="#fff" stroke-width="2" opacity=".8"/></g>`;
}
const TV = { x: 500, cap1: 348, b1: [362, 410], cap: [410, 516], b2: [516, 552], cap2: 552 };
function tubeV() {
  return `<rect x="490" y="${TV.cap1}" width="20" height="14" rx="2" fill="#b9c0c9"/><rect x="490" y="${TV.cap2}" width="20" height="14" rx="2" fill="#b9c0c9"/>
    <rect x="490" y="${TV.b1[0]}" width="20" height="${TV.b1[1] - TV.b1[0]}" rx="10" fill="#e6f0f5" fill-opacity=".75" stroke="#9fb3bf"/>
    <rect x="490" y="${TV.b2[0]}" width="20" height="${TV.b2[1] - TV.b2[0]}" rx="10" fill="#e6f0f5" fill-opacity=".75" stroke="#9fb3bf"/>
    <rect x="497.5" y="${TV.cap[0] - 2}" width="5" height="${TV.cap[1] - TV.cap[0] + 4}" fill="#e6f0f5" stroke="#9fb3bf" stroke-width="1"/>
    <path d="M494 368 V404" stroke="#fff" stroke-width="2" opacity=".8"/>`;
}
function tubeGlow(G, k) {
  const h = TV.cap[1] - TV.cap[0];
  return `<defs><radialGradient id="tubeSpill"><stop offset="0" stop-color="${G.glow}" stop-opacity="${.32 * k}"/><stop offset=".55" stop-color="${G.glow}" stop-opacity="${.1 * k}"/><stop offset="1" stop-color="${G.glow}" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="500" cy="462" rx="190" ry="250" fill="url(#tubeSpill)"/>
    <ellipse cx="500" cy="652" rx="190" ry="30" fill="url(#tubeSpill)"/>
    <rect x="482" y="${TV.cap[0] - 6}" width="36" height="${h + 12}" rx="18" fill="${G.glow}" filter="url(#glowF)" opacity="${.9 * k}"/>
    <rect x="490" y="${TV.b1[0] + 4}" width="20" height="${TV.b1[1] - TV.b1[0] - 8}" rx="10" fill="${G.glow}" opacity="${.55 * k}" filter="url(#glowS)"/>
    <rect x="490" y="${TV.b2[0] + 4}" width="20" height="${TV.b2[1] - TV.b2[0] - 8}" rx="10" fill="${G.glow}" opacity="${.55 * k}" filter="url(#glowS)"/>
    <rect x="496" y="${TV.cap[0]}" width="8" height="${h}" fill="${G.glow}" filter="url(#glowS)"/>
    <rect x="498.5" y="${TV.cap[0]}" width="3" height="${h}" fill="${G.core}"/>`;
}
const shimmer = (x, y) => `<g opacity=".8" stroke="#ff9a3c" stroke-width="2.5" fill="none" stroke-linecap="round">
  <path d="M${x - 10} ${y} q5 -8 0 -16 q-5 -8 0 -16"/><path d="M${x} ${y - 4} q5 -8 0 -16 q-5 -8 0 -16"/><path d="M${x + 10} ${y} q5 -8 0 -16 q-5 -8 0 -16"/></g>`;

function draw() {
  // 보관함
  $('slots').innerHTML = TUBES.map((t, i) => {
    const away = st.tubeIn === t.id || held === t.id;
    return `<g class="slotTube" data-id="${t.id}">
      <rect x="64" y="${SLOT_Y(i) - 13}" width="282" height="26" fill="transparent"/>
      <text x="72" y="${SLOT_Y(i) + 5}" font-size="14" font-weight="800" fill="${t.unknown ? '#ffd34d' : '#fff'}">${t.label}</text>
      <rect x="138" y="${SLOT_Y(i) - 4}" width="200" height="8" rx="4" fill="#1d1f23"/>
      ${away ? '' : tubeH(138, SLOT_Y(i))}</g>`;
  }).join('');
  // 끼운 관
  $('tubeIn').innerHTML = st.tubeIn ? tubeV() : '';
  // 전원선과 플러그
  const [px, py] = st.plugged ? [370, 401] : [404, 470];
  $('plug').setAttribute('transform', `translate(${px} ${py})`);
  $('cord').setAttribute('d', `M446 612 C 400 622, ${px + 40} ${py + 70}, ${px + 8} ${py}`);
  // 스위치
  $('rocker').setAttribute('points', st.sw ? '569,591 583,585 583,597 569,603' : '569,595 583,589 583,601 569,607');
  $('rocker').setAttribute('fill', st.sw ? '#ff5a4f' : '#b71c1c');
  $('pilot').setAttribute('fill', power() ? '#ff3b30' : '#4a1d1d');
  // 전등
  $('dark').setAttribute('opacity', st.lights ? 0 : .74);
  $('lightKnob').setAttribute('y', st.lights ? 156 : 171);
  // 빛나는 것들
  let lit = '';
  if (glowing()) lit += tubeGlow(GASES[gasOf(st.tubeIn)], st.lights ? .7 : 1);
  if (power()) lit += `<circle cx="576" cy="566" r="5" fill="#ff3b30"/><circle cx="576" cy="566" r="12" fill="#ff3b30" opacity=".3"/>`;
  if (st.tubeIn && !power() && (temps[st.tubeIn] || 0) > .35) lit += shimmer(500, 280);
  TUBES.forEach((t, i) => { if (st.tubeIn !== t.id && held !== t.id && (temps[t.id] || 0) > .35) lit += shimmer(240, SLOT_Y(i) - 6); });
  $('lit').innerHTML = lit;
  // 기록지 위 표시
  $('sheetMarks').innerHTML = TUBES.map((t, i) => {
    const o = st.obs[t.id], ok = done(t.id);
    return `<text x="1106" y="${521 + i * 30}" font-size="12" fill="#3b4652">${t.label} ${ok ? '✓' : o.marks.length ? '…' : ''}</text>`;
  }).join('');
  mission(); nowText();
}

/* ---------- 미션 ---------- */
const done = id => { const o = st.obs[id]; return o.marks.length >= 2 && o.photos.length >= 1 && (!TUBE[id].unknown || o.answer === st.unknown[id]); };
const allDone = () => TUBES.every(t => done(t.id));
const cleaned = () => !st.sw && !st.plugged && !st.tubeIn && !held && st.lights;
function mission() {
  const n = TUBES.filter(t => done(t.id)).length;
  $('recCount').textContent = `${n}/6`;
  $('mission').innerHTML = `<h2>관찰 미션 <small>${n}/6</small></h2>
    <ul>${TUBES.map(t => { const o = st.obs[t.id];
      return `<li class="${done(t.id) ? 'ok' : ''}"><b>${t.label}</b> ${t.name}
        <span title="표시한 선">${o.marks.length >= 2 ? '✓' : o.marks.length}선</span><span title="사진">${o.photos.length ? '✓' : '·'}📷</span>${t.unknown ? `<span title="정체">${o.answer === st.unknown[t.id] ? '✓' : '?'}</span>` : ''}</li>`; }).join('')}</ul>
    <p>방전관마다 <b>밝은 선 2개 이상 표시</b>하고 <b>사진 1장</b>. 미지 기체는 정체까지!</p>`;
}
function nowText() {
  let t;
  const T = st.tubeIn && TUBE[st.tubeIn];
  if (held) t = '전원장치 소켓에 끼우거나, 보관함을 눌러 돌려놓아요';
  else if (allDone() && cleaned()) t = '관찰 완료! 🎉 「원소의 기원」에서 사진을 분석해 봐요';
  else if (allDone() && !cleaned()) t = st.sw ? '정리: 스위치를 꺼요' : st.plugged ? '정리: 플러그를 뽑아요' : st.tubeIn ? ((temps[st.tubeIn] || 0) > .35 ? '관이 식을 때까지 잠깐 기다려요' : '정리: 관을 빼서 보관함에 넣어요') : '정리: 교실 전등을 켜요';
  else if (!st.tubeIn) t = st.sw ? '스위치를 끄고 관을 끼워요' : '보관함에서 관찰할 방전관을 골라 전원장치에 끼워요';
  else if (!st.plugged) t = '전원 플러그를 콘센트에 꽂아요';
  else if (!st.sw) t = done(st.tubeIn) ? ((temps[st.tubeIn] || 0) > .35 ? '관이 식을 때까지 잠깐 기다려요 🔥' : '관을 빼서 보관함에 넣고 다른 관을 끼워요') : '전원 스위치를 켜요';
  else if (st.lights) t = '교실 전등을 꺼서 어둡게 해요';
  else if (st.obs[st.tubeIn].marks.length < 2) t = 'CD 분광기를 눌러 스펙트럼을 보고, 밝은 선을 2개 이상 눌러 표시해요';
  else if (!st.obs[st.tubeIn].photos.length) t = '분광기 화면에서 📷 디벗으로 사진을 찍어요';
  else if (T.unknown && st.obs[st.tubeIn].answer !== st.unknown[st.tubeIn]) t = '📋 관찰 기록에서 원소의 지문과 비교해 정체를 골라요';
  else t = '관찰 끝! 스위치를 꺼요';
  $('now').textContent = t;
}

/* ---------- 조작 ---------- */
function svgPoint(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
svg.addEventListener('pointermove', e => {
  if (!held) return;
  const p = svgPoint(e);
  $('hand').innerHTML = tubeH(p.x - 100, p.y);
});
svg.addEventListener('click', e => {
  const el = e.target.closest('.hot, .slotTube');
  if (!el) return;
  const id = el.id;
  if (el.classList.contains('slotTube') || id === 'tubeBox') return clickBox(el.dataset?.id);
  if (id === 'socket') return clickSocket();
  if (id === 'switch') return clickSwitch();
  if (id === 'plug') return clickPlug();
  if (id === 'lightSwitch') { st.lights = !st.lights; save(); draw(); if (!st.lights && glowing()) toast('tip', '어두우니 방전관 빛이 또렷해요.'); return; }
  if (id === 'scope' || id === 'tablet') return openView();
  if (id === 'sheet') return openRecord();
});
function clickBox(tid) {
  if (held) {
    temps[held] = temps[held] || 0;
    held = null; $('hand').innerHTML = ''; draw(); return;
  }
  if (!tid || st.tubeIn === tid) return;
  if ((temps[tid] || 0) > .35) { mistake('hot'); return; }
  held = tid;
  toast('tip', `${TUBE[tid].name} 방전관을 들었어요. 가운데 부분(가는 관)은 약하니 양 끝을 잡아요.`);
  draw();
}
function clickSocket() {
  if (held) {
    if (power()) { mistake('insertOn'); return; }
    if (st.tubeIn) { toast('tip', '이미 관이 끼워져 있어요. 먼저 빼요.'); return; }
    st.tubeIn = held; held = null; $('hand').innerHTML = ''; save(); draw();
    toast('ok', '관을 끼웠어요. (위 소켓에 밀어 올린 뒤 아래 소켓에 내려 끼워요)');
    return;
  }
  if (power()) { mistake('touchOn'); return; }
  if (!st.tubeIn) { toast('tip', '보관함에서 방전관을 골라 들고 와요.'); return; }
  if ((temps[st.tubeIn] || 0) > .35) { mistake('hot'); return; }
  held = st.tubeIn; st.tubeIn = null; save(); draw();
}
function clickSwitch() {
  st.sw = !st.sw; onTime = 0; warnedLong = false;
  if (st.sw) {
    if (!st.plugged) toast('tip', '스위치를 켰지만 플러그가 빠져 있어 전원이 들어오지 않아요.');
    else if (!st.tubeIn) mistake('noTube');
  }
  save(); draw();
}
function clickPlug() {
  if (st.plugged && st.sw) mistake('unplugOn');
  st.plugged = !st.plugged; onTime = 0; save(); draw();
}

// 시간: 켜진 관은 데워지고, 끈 관은 식는다
setInterval(() => {
  const dt = .25;
  if (glowing()) {
    onTime += dt;
    temps[st.tubeIn] = Math.min(1, (temps[st.tubeIn] || 0) + dt / 15);
    if (onTime > 30 && !warnedLong) { warnedLong = true; mistake('long'); }
  }
  let changed = false;
  for (const k of Object.keys(temps)) {
    if (glowing() && k === st.tubeIn) continue;
    const before = temps[k];
    temps[k] = Math.max(0, temps[k] - dt / 9);
    if ((before > .35) !== (temps[k] > .35)) changed = true;
  }
  if (changed) draw();
  checkFinish();
}, 250);

/* ---------- 분광기로 보기 ---------- */
const cv = $('specCv'), cx = cv.getContext('2d');
let geom = null, warnedClose = false;
const viewParams = () => ({ gas: glowing() ? gasOf(st.tubeIn) : null, lights: st.lights, angle: +$('ang').value, dist: +$('dist').value, zoom: 1, seed: 3, scale: $('scaleChk').checked });
function openView() {
  if (held) { toast('tip', '관을 먼저 내려놓아요.'); return; }
  $('view').hidden = false; warnedClose = false;
  const T = st.tubeIn && TUBE[st.tubeIn];
  $('vTube').innerHTML = glowing() ? `<b>${esc(T.name)}</b> 방전관을 보고 있어요.` : st.lights ? '방전관이 꺼져 있어요. 지금은 <b>형광등 빛</b>이 보여요.' : '방전관이 꺼져 있어 아무것도 보이지 않아요.';
  if (glowing() && st.lights) toast('tip', '교실이 밝으면 형광등 빛의 선이 섞여 보여요. 전등을 끄면 또렷해요.');
  renderView();
}
function renderView() {
  const p = viewParams();
  $('angOut').textContent = `${p.angle > 0 ? '+' : ''}${p.angle}°`;
  $('distOut').textContent = `${p.dist} cm`;
  geom = renderSpectrum(cx, cv.width, cv.height, p);
  let msg = '';
  if (!p.gas) msg = st.lights ? '형광등의 스펙트럼 (방전관은 꺼져 있음)' : '깜깜해요. 방전관 전원을 켜요.';
  else if (Math.abs(p.angle) > 6) msg = '선이 짧고 기울어 보여요. 분광기 방향을 0°(관과 나란하게)로 맞춰요.';
  else if (distFactor(p.dist) < .25) msg = '선이 흐려요. 조금 더 가까이 가 봐요.';
  else msg = '가운데가 곧바로 지나온 빛(0차), 양옆이 무지개 쪽 선이에요. 밝은 선을 눌러 표시해요.';
  $('vMsg').textContent = msg;
  if (p.gas && p.dist < 10 && !warnedClose) { warnedClose = true; mistake('close'); }
  renderMarks();
}
for (const id of ['ang', 'dist', 'scaleChk']) $(id).addEventListener('input', renderView);
$('closeView').onclick = () => { $('view').hidden = true; draw(); };
cv.addEventListener('click', e => {
  if (!geom) return;
  const r = cv.getBoundingClientRect();
  const x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height;
  if (!glowing()) { toast('tip', '방전관을 켜야 선을 표시할 수 있어요.'); return; }
  if (Math.abs(+$('ang').value) > 6) { toast('tip', '먼저 분광기 방향을 맞춰 선을 길고 곧게 만들어요.'); return; }
  const lam = lamAt(geom, x, y);
  if (lam == null || lam < 380 || lam > 760) return;
  const cand = geom.visible.filter(v => v.a > .06 && Math.abs(v.lam - lam) < 12).sort((a, b) => Math.abs(a.lam - lam) - Math.abs(b.lam - lam))[0];
  if (!cand) { toast('tip', '그 자리엔 밝은 선이 없어요. 선 위를 정확히 눌러요.'); return; }
  const o = st.obs[st.tubeIn];
  if (o.marks.includes(cand.lam)) { toast('tip', '이미 표시한 선이에요.'); return; }
  o.marks.push(cand.lam); o.marks.sort((a, b) => a - b); save();
  toast('ok', `${Math.round(cand.lam)} nm 선을 표시했어요.`);
  renderMarks(); draw();
});
function chip(lam) {
  const c = wlRGB(lam), lum = .3 * c[0] + .59 * c[1] + .11 * c[2];
  return `<span class="chip" style="background:rgb(${c});color:${lum > 110 ? '#111' : '#fff'}">${Math.round(lam)} nm</span>`;
}
function renderMarks() {
  const o = st.tubeIn && st.obs[st.tubeIn];
  $('marks').innerHTML = o && o.marks.length ? o.marks.map(l => `<button class="chipBtn" data-l="${l}" title="눌러서 지우기">${chip(l)}</button>`).join('') : '<span class="none">아직 없어요</span>';
  $('marks').querySelectorAll('[data-l]').forEach(b => b.onclick = () => { o.marks = o.marks.filter(x => x !== +b.dataset.l); save(); renderMarks(); draw(); });
}
$('shoot').onclick = () => {
  if (!glowing()) { toast('tip', '방전관을 켜고 찍어요.'); return; }
  const p = { ...viewParams(), zoom: +$('zoom').value, seed: Math.floor(Math.random() * 1e9), scale: false };
  if (p.zoom !== 1) mistake('zoom');
  if (p.lights) mistake('lightsPhoto');
  else if (Math.abs(p.angle) > 6) toast('tip', '분광기 방향이 어긋난 채로 찍혔어요. 맞추고 다시 찍어 봐요.');
  else if (distFactor(p.dist) < .25) toast('tip', '사진이 어두워요. 조금 더 가까이에서 찍어 봐요.');
  const o = st.obs[st.tubeIn];
  o.photos.push(p); if (o.photos.length > 3) o.photos.shift(); save();
  $('flash').classList.remove('go'); void $('flash').offsetWidth; $('flash').classList.add('go');
  if (p.zoom === 1 && !p.lights) toast('ok', '찰칵! 📋 관찰 기록에서 사진을 내려받아 「원소의 기원」에서 분석할 수 있어요.');
  draw();
};

/* ---------- 관찰 기록 ---------- */
$('eoLink').href = ELEMENT_ORIGIN;
$('recordBtn').onclick = openRecord;
$('closeRec').onclick = () => { $('record').hidden = true; draw(); };
function strip(lines, marks = [], h = 26) {
  const c = document.createElement('canvas'); c.width = 520; c.height = h;
  const g = c.getContext('2d'); g.fillStyle = '#0b0c10'; g.fillRect(0, 0, 520, h);
  const X = l => (l - 380) / 370 * 520;
  for (const [l, I] of lines) { const k = wlRGB(l); g.fillStyle = `rgba(${k},${Math.min(1, .35 + I)})`; g.fillRect(X(l) - 1.5, 0, 3, h); }
  for (const l of marks) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(l), h - 6); g.lineTo(X(l) - 5, h); g.lineTo(X(l) + 5, h); g.closePath(); g.stroke(); }
  return c.toDataURL();
}
function axis() { return `<div class="axis"><span>380</span><span>450</span><span>500</span><span>550</span><span>600</span><span>650</span><span>700</span><span>750 nm</span></div>`; }
function openRecord() {
  const rows = TUBES.map(t => {
    const o = st.obs[t.id], G = GASES[gasOf(t.id)];
    const seen = o.marks.length > 0;
    const thumbs = o.photos.map((p, i) => `<figure><img src="${photoCanvas(p, 240).toDataURL('image/jpeg', .8)}" alt="${esc(t.name)} 사진 ${i + 1}"><button class="btn sm" data-dl="${t.id}:${i}">💾 저장</button>${p.zoom !== 1 ? '<small class="bad">줌 사진</small>' : p.lights ? '<small class="bad">전등 켬</small>' : ''}</figure>`).join('');
    const pick = t.unknown ? `<label class="who">정체: <select data-ans="${t.id}" ${o.answer === st.unknown[t.id] ? 'disabled' : ''}>
        <option value="">고르기</option>${KNOWN.map(k => `<option value="${k}" ${o.answer === k ? 'selected' : ''}>${GASES[k].name} (${GASES[k].sym})</option>`).join('')}</select>
        ${o.answer === st.unknown[t.id] ? '<b class="good">✓ 정답</b>' : ''}</label>` : '';
    return `<tr class="${done(t.id) ? 'ok' : ''}">
      <th><span class="sw" style="background:${seen ? G.glow : '#c9ced6'}"></span>${t.label}<br><small>${esc(t.name)}</small></th>
      <td>${o.marks.length ? `<img class="strip" src="${strip(o.marks.map(l => [l, .9]), o.marks)}" alt="">` + o.marks.map(chip).join('') : '<span class="none">분광기로 보고 선을 표시해요</span>'}${pick}</td>
      <td class="ph">${thumbs || '<span class="none">사진 없음</span>'}</td></tr>`;
  }).join('');
  const refs = KNOWN.map(k => `<div class="ref"><b>${GASES[k].name} ${GASES[k].sym}</b><img class="strip" src="${strip(GASES[k].lines)}" alt="${GASES[k].name} 방출선"><small>${esc(GASES[k].note)}</small></div>`).join('');
  $('recBody').innerHTML = `
    <div class="recGrid"><table class="rec"><thead><tr><th>방전관</th><th>내가 표시한 선 (▲) · 정체</th><th>디벗 사진</th></tr></thead><tbody>${rows}</tbody></table>
    <aside class="refs"><h3>원소의 지문</h3><p class="note">「원소의 기원」 사이트와 같은 자료예요. 내가 표시한 선(▲)과 위치를 비교해요.</p>${axis()}${refs}
    <p class="note">💾 저장한 사진은 3264×2448 크기로, 실제 CD 분광기 사진과 같은 눈금이에요. 「원소의 기원」 → 내 사진 분석하기에 올리면 봉우리의 파장을 읽을 수 있어요.</p></aside></div>`;
  $('recBody').querySelectorAll('[data-dl]').forEach(b => b.onclick = () => download(b.dataset.dl));
  $('recBody').querySelectorAll('[data-ans]').forEach(s => s.onchange = () => answer(s.dataset.ans, s.value));
  $('record').hidden = false;
}
function answer(id, v) {
  const o = st.obs[id];
  if (!v) return;
  if (o.marks.length < 2) { toast('tip', '먼저 분광기로 밝은 선을 2개 이상 표시하고 비교해요.'); openRecord(); return; }
  o.tries++; o.answer = v; save();
  if (v === st.unknown[id]) toast('ok', `정답! ${TUBE[id].name}는 ${GASES[v].name}이에요. ${GASES[v].note}`);
  else toast('warn', `${GASES[v].name}의 지문과 선 위치가 맞지 않아요. 다시 비교해 봐요.`);
  openRecord(); draw();
}
function download(key) {
  const [id, i] = key.split(':');
  const p = st.obs[id].photos[+i];
  photoCanvas(p).toBlob(b => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = `spectrum_${TUBE[id].unknown ? 'unknown' + id : id}_${+i + 1}.jpg`;   // 한글 이름은 일부 기기에서 깨져 영문으로
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, 'image/jpeg', .92);
}

/* ---------- 마무리 ---------- */
function checkFinish() {
  if (st.finished || !allDone() || !cleaned()) return;
  st.finished = true; save(); showResult();
}
function showResult() {
  const ms = Object.entries(st.mistakes);
  const photos = TUBES.reduce((n, t) => n + st.obs[t.id].photos.length, 0);
  $('result').innerHTML = `<div class="resBox">
    <h2>🎉 방전관 관찰 완료!</h2>
    <p>방전관 6개의 선 스펙트럼을 관찰하고, 미지 기체 두 개의 정체를 밝혔어요. 정리까지 잘 마쳤어요.</p>
    <ul class="sum"><li>관찰한 방전관 <b>6 / 6</b></li><li>찍은 사진 <b>${photos}장</b></li><li>미지 기체 A = <b>${GASES[st.unknown.A].name}</b>, B = <b>${GASES[st.unknown.B].name}</b></li></ul>
    <h3>${ms.length ? '⚠️ 실제 실험에서 조심할 점' : '✅ 위험한 실수 없이 마쳤어요'}</h3>
    ${ms.length ? `<ul class="mis">${ms.map(([k, m]) => `<li class="${MISTAKE[k][0]}"><b>${esc(MISTAKE[k][1])}</b> (${m.count}번)<br>→ ${esc(MISTAKE[k][2])}</li>`).join('')}</ul>` : ''}
    <div class="row">
      <a class="btn primary" href="${ELEMENT_ORIGIN}" target="_blank" rel="noopener">원소의 기원에서 사진 분석하기 ↗</a>
      <button class="btn" id="again">처음부터 다시</button>
      <a class="btn" href="https://taek31231.github.io/virtual_earth_science_lab/">🏫 지구과학실로</a>
      <button class="btn" id="closeRes">닫기</button>
    </div></div>`;
  $('result').hidden = false;
  $('again').onclick = () => { if (confirm('기록을 지우고 처음부터 할까요?')) { st = fresh(); save(); $('result').hidden = true; draw(); } };
  $('closeRes').onclick = () => { $('result').hidden = true; };
}

new MutationObserver(() => { document.body.classList.toggle('ovl', ['view', 'record', 'result'].some(id => !$(id).hidden)); })
  .observe($('stage'), { attributes: true, subtree: true, attributeFilter: ['hidden'] });
draw();
if (!Object.values(st.obs).some(o => o.marks.length)) toast('tip', '보관함에서 방전관을 하나 골라 전원장치에 끼워 보세요. 끼우기 전에 스위치가 꺼져 있는지 꼭 확인해요!');
