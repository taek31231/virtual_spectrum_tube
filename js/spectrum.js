// CD 분광기로 본 모습 그리기. 분광기 창(눈으로 보기)과 디벗 사진에 같은 함수를 쓴다.
// 사진은 「원소의 기원」 사이트의 사진 분석 눈금과 똑같은 기하로 그려서, 그 사이트에 올리면 파장이 맞게 읽힌다.
import { GASES, ROOM_LIGHT, CAL, rOf } from './data.js';

// 파장 → RGB (원소의 기원 사이트와 같은 식)
export function wlRGB(wl) {
  let r = 0, g = 0, b = 0;
  if (wl >= 380 && wl < 440) { r = -(wl - 440) / 60; b = 1; }
  else if (wl < 490) { g = (wl - 440) / 50; b = 1; }
  else if (wl < 510) { g = 1; b = -(wl - 510) / 20; }
  else if (wl < 580) { r = (wl - 510) / 70; g = 1; }
  else if (wl < 645) { r = 1; g = -(wl - 645) / 65; }
  else if (wl <= 780) { r = 1; }
  let f = 1;
  if (wl >= 380 && wl < 420) f = .3 + .7 * (wl - 380) / 40;
  else if (wl > 700 && wl <= 780) f = .3 + .7 * (780 - wl) / 80;
  const q = x => Math.round(255 * Math.pow(Math.max(0, Math.min(1, x)) * f, .8));
  return [q(r), q(g), q(b)];
}
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

// 작은 의사난수 (사진을 다시 만들어도 똑같이 나오게)
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

// 슬릿이 관과 어긋난 정도 → 선의 길이 비율
export const lenFactor = deg => Math.min(1, 0.08 / Math.max(1e-3, Math.abs(Math.sin(deg * Math.PI / 180))));
// 거리 → 밝기
export const distFactor = cm => Math.min(1.35, Math.pow(28 / cm, 2));
// 눈/카메라 감도
const eyeSens = l => l < 420 ? .35 + .65 * (l - 400) / 20 : l > 680 ? Math.max(0, (730 - l) / 50) : 1;
const camSens = l => l < 430 ? .45 : l > 690 ? Math.max(0, (740 - l) / 50) * .8 : 1;

/**
 * p: { gas, lights, angle(도), dist(cm), zoom, seed, photo, scale(눈금 표시) }
 * 반환: 화면 위에서의 기하 { cx, cy, s, zoom, rot, Lh, visible:[{lam,a}] }
 */
export function renderSpectrum(ctx, W, H, p) {
  const R = rng(p.seed || 7);
  const s = W / CAL.W, zoom = p.zoom || 1;
  const cx = W / 2 + (p.photo ? (R() - .5) * 60 * s : 0), cy = H / 2 + (p.photo ? (R() - .5) * 50 * s : 0);
  const G = p.gas ? GASES[p.gas] : null;
  const b = G ? distFactor(p.dist) : 0;
  const lf = lenFactor(p.angle);
  const Lh = H * 0.2 * zoom * lf;
  const sens = p.photo ? camSens : eyeSens;
  const rot = p.angle * Math.PI / 180;

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.filter = 'none';
  // 배경: 불을 켜면 뿌옇게 밝다
  const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * .7);
  if (p.lights) { bg.addColorStop(0, '#5a5650'); bg.addColorStop(1, '#2c2a27'); }
  else { bg.addColorStop(0, '#0d0c12'); bg.addColorStop(1, '#040406'); }
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  ctx.globalCompositeOperation = 'lighter';
  ctx.translate(cx, cy); ctx.rotate(rot);
  const visible = [];
  const bar = (x, half, w, col, a, blur) => {
    if (a <= 0.003) return;
    ctx.filter = `blur(${Math.max(.5, blur).toFixed(1)}px)`;
    const g = ctx.createLinearGradient(0, -half, 0, half);
    g.addColorStop(0, rgba(col, 0)); g.addColorStop(.18, rgba(col, a)); g.addColorStop(.82, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - w / 2, -half, w, half * 2);
  };
  const W1 = 22 * s * zoom, blur = 13 * s * zoom;
  const drawLine = (lam, a, wid = W1, bl = blur, half = Lh) => {
    const r = rOf(lam) * s * zoom, c = wlRGB(lam);
    for (const sg of [1, -1]) {
      bar(sg * r, half, wid * 2.4, c, a * .35, bl * 2.2);
      bar(sg * r, half, wid, c, a, bl);
    }
  };

  // 형광등 빛 (불을 켜 두었을 때 섞여 보임)
  if (p.lights) {
    const roomHalf = H * 0.2 * zoom;
    for (const [lam, I] of ROOM_LIGHT.lines) drawLine(lam, I * .45 * sens(lam), W1, blur, roomHalf);
    for (const [lam, I, wnm] of ROOM_LIGHT.bands) drawLine(lam, I * .4, wnm / CAL.slope * s * zoom, wnm / CAL.slope * s * zoom * .6, roomHalf);
  }

  if (G) {
    const glow = hex(G.glow), core = hex(G.core);
    // 0차 (곧바로 지나온 빛): 하얗게 포화되고 번진다
    ctx.filter = 'none';
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, W * .14 * zoom);
    halo.addColorStop(0, rgba(glow, .55 * Math.min(1, b)));
    halo.addColorStop(1, rgba(glow, 0));
    ctx.fillStyle = halo; ctx.fillRect(-W * .14 * zoom, -W * .14 * zoom, W * .28 * zoom, W * .28 * zoom);
    bar(0, Lh * 1.08, 70 * s * zoom, glow, .9 * Math.min(1, b * 1.4), 22 * s * zoom);
    bar(0, Lh, 34 * s * zoom, core, Math.min(1, b * 1.6), 6 * s * zoom);
    bar(0, Lh * .96, 16 * s * zoom, [255, 255, 255], Math.min(1, b * 1.6), 3 * s * zoom);
    // ±1차 방출선
    for (const [lam, I] of G.lines) {
      const a = I * b * sens(lam) * (p.lights ? .8 : 1) * (p.photo ? .5 : 1);   // 카메라는 포화되지 않게 조금 어둡게
      drawLine(lam, a);
      visible.push({ lam, a });
    }
  }
  ctx.restore();

  // 사진: 잡음
  if (p.photo) {
    const n = document.createElement('canvas'); n.width = 400; n.height = 300;
    const nc = n.getContext('2d'), im = nc.createImageData(400, 300);
    for (let i = 0; i < im.data.length; i += 4) { const v = R() * (p.lights ? 34 : 16); im.data[i] = v; im.data[i + 1] = v * .95; im.data[i + 2] = v * 1.1; im.data[i + 3] = 255; }
    nc.putImageData(im, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .55; ctx.drawImage(n, 0, 0, W, H); ctx.restore();
  }

  // 눈금 (분광기 창에서만)
  if (p.scale && Math.abs(p.angle) < 4) {
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rot);
    const y = Lh + 24 * (H / 720);
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.lineWidth = 1.5; ctx.font = `${Math.round(13 * H / 720)}px sans-serif`; ctx.textAlign = 'center';
    ctx.beginPath(); ctx.moveTo(rOf(400) * s, y); ctx.lineTo(rOf(720) * s, y); ctx.stroke();
    for (let l = 400; l <= 720; l += 10) {
      const x = rOf(l) * s, big = l % 50 === 0;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + (big ? 12 : 6)); ctx.stroke();
      if (big) ctx.fillText(l, x, y + 28 * H / 720);
    }
    ctx.fillText('nm', rOf(735) * s, y + 28 * H / 720);
    ctx.restore();
  }
  return { cx, cy, s, zoom, rot, Lh, visible };
}

// 분광기 창 위의 점 → 파장 (선 위를 눌렀을 때만)
export function lamAt(geom, x, y) {
  const dx = x - geom.cx, dy = y - geom.cy;
  const c = Math.cos(-geom.rot), sn = Math.sin(-geom.rot);
  const u = dx * c - dy * sn, v = dx * sn + dy * c;
  if (Math.abs(v) > geom.Lh + 14) return null;
  const r = Math.abs(u) / geom.s / geom.zoom;
  return CAL.lam0 + CAL.slope * (r - CAL.r0);
}

// 디벗 사진 (원소의 기원 눈금과 같은 3264×2448) 을 캔버스로
export function photoCanvas(p, w = CAL.W) {
  const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * 3 / 4);
  renderSpectrum(c.getContext('2d'), c.width, c.height, { ...p, photo: true, scale: false });
  return c;
}
