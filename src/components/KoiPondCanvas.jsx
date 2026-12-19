import React, { useEffect, useRef } from 'react';
import { zenAudio } from '../utils/sound';

const TWO_PI = Math.PI * 2;

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % TWO_PI) - Math.PI;
  if (diff < -Math.PI) diff += TWO_PI;
  return a + diff * t;
}

function createKoi(isWhite, centerX, centerY, orbitAngle, scale = 1) {
  const segCount = 15;
  const segLen = 9.5 * scale;
  const segments = [];
  for (let i = 0; i < segCount; i++) {
    segments.push({
      x: centerX - Math.cos(orbitAngle) * i * segLen,
      y: centerY - Math.sin(orbitAngle) * i * segLen,
    });
  }
  return {
    isWhite,
    scale,
    segLen,
    segments,
    angle: orbitAngle + Math.PI * 0.5,
    speed: 1.55,
    targetSpeed: 1.55,
    swimPhase: isWhite ? 0 : Math.PI,
    orbitOffset: isWhite ? 0 : Math.PI,
    dartTimer: 0,
    dartTarget: null,
    inkTimer: 0,
  };
}

/**
 * HTML5 Canvas interaktif: sepasang ikan koi hitam (Yin) & putih (Yang)
 * bergaya sumi-e dengan sirip panjang, sulur kumis, sisik halus, riak air,
 * dan jejak asap tinta yang merespons kursor serta klik pengguna.
 */
export default function KoiPondCanvas({ theme = 'dark', mode = 'hybrid', className = '' }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const modeRef = useRef(mode);
  const pointerRef = useRef({ x: 0, y: 0, active: false, lastRipple: 0 });
  const ripplesRef = useRef([]);
  const particlesRef = useRef([]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const getOrbitCenter = () => {
      const isDesktop = width >= 1024;
      if (modeRef.current === 'pond') {
        return {
          cx: isDesktop ? width * 0.64 : width * 0.5,
          cy: isDesktop ? height * 0.48 : height * 0.42,
          r: Math.min(width, height) * (isDesktop ? 0.21 : 0.24),
        };
      }
      return {
        cx: isDesktop ? width * 0.69 : width * 0.5,
        cy: isDesktop ? height * 0.48 : height * 0.36,
        r: Math.min(width, height) * (isDesktop ? 0.29 : 0.3),
      };
    };

    const oc = getOrbitCenter();
    const koiList = [
      createKoi(true, oc.cx + oc.r, oc.cy, 0, width < 640 ? 0.78 : 1.0),
      createKoi(false, oc.cx - oc.r, oc.cy, Math.PI, width < 640 ? 0.78 : 1.0),
    ];

    // Partikel debu tinta / mutiara lembut di air
    const ambientSpecks = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: 0.7 + Math.random() * 1.9,
      alpha: 0.08 + Math.random() * 0.22,
    }));

    const spawnRipple = (x, y, maxR = 110, alpha = 0.34, isClick = false) => {
      ripplesRef.current.push({
        x,
        y,
        r: isClick ? 6 : 4,
        maxR,
        alpha,
        lineWidth: isClick ? 1.5 : 0.9,
      });
      if (isClick) {
        ripplesRef.current.push({
          x,
          y,
          r: 2,
          maxR: maxR * 0.66,
          alpha: alpha * 0.8,
          lineWidth: 0.95,
        });
      }
      if (ripplesRef.current.length > 42) {
        ripplesRef.current.splice(0, ripplesRef.current.length - 42);
      }
    };

    const spawnInkSplash = (x, y, isDarkMode, count = 14) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * TWO_PI;
        const spd = 0.4 + Math.random() * 1.9;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 6,
          life: 1,
          decay: 0.014 + Math.random() * 0.016,
          isWhite: i % 2 === 0 ? true : !isDarkMode,
        });
      }
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current.x = x;
      pointerRef.current.y = y;
      pointerRef.current.active = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

      const now = performance.now();
      if (pointerRef.current.active && now - pointerRef.current.lastRipple > 165) {
        pointerRef.current.lastRipple = now;
        spawnRipple(x, y, 58 + Math.random() * 28, 0.2, false);
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    const onPointerDown = (e) => {
      // Abaikan klik pada tombol/link agar tidak mengganggu interaksi UI
      if (e.target.closest('button, a, input, textarea')) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      spawnRipple(x, y, 160, 0.42, true);
      spawnInkSplash(x, y, themeRef.current === 'dark', 16);
      zenAudio.playRipple(0.75);

      // Arahkan ikan koi terdekat menuju riak klik!
      let closest = koiList[0];
      let minD = Infinity;
      for (const k of koiList) {
        const d = Math.hypot(k.segments[0].x - x, k.segments[0].y - y);
        if (d < minD) {
          minD = d;
          closest = k;
        }
      }
      closest.dartTarget = { x, y };
      closest.dartTimer = 170;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('mouseleave', onPointerLeave);

    // Helper menggambar 1 ikan koi bergaya lukisan tinta (sumi-e)
    const drawKoi = (koi, isDark, drawScale = 1, opacity = 1) => {
      const segs = koi.segments;
      const s = koi.scale * drawScale;
      const w = (idx) => {
        // Profil tubuh ikan koi realistis (moncong bulat -> bahu lebar -> ekor ramping)
        const t = idx / (segs.length - 1);
        const profile =
          t < 0.16
            ? 0.62 + (t / 0.16) * 0.38
            : t < 0.34
              ? 1.0 - ((t - 0.16) / 0.18) * 0.06
              : Math.max(0.14, 0.94 * Math.pow(1 - (t - 0.34) / 0.66, 1.38));
        return profile * 17.5 * s;
      };

      const perp = (i) => {
        const a = segs[Math.max(0, i - 1)];
        const b = segs[Math.min(segs.length - 1, i + 1)];
        const ang = Math.atan2(a.y - b.y, a.x - b.x);
        return { ang, nx: -Math.sin(ang), ny: Math.cos(ang) };
      };

      // Palet adaptif Yin-Yang
      const isWhite = koi.isWhite;
      const bodyFill = isWhite
        ? isDark
          ? 'rgba(244, 246, 255, 0.96)'
          : 'rgba(255, 255, 255, 0.96)'
        : isDark
          ? 'rgba(22, 23, 30, 0.95)'
          : 'rgba(15, 16, 20, 0.95)';

      const bodyHighlight = isWhite
        ? isDark
          ? 'rgba(205, 219, 255, 0.72)'
          : 'rgba(182, 198, 224, 0.58)'
        : isDark
          ? 'rgba(155, 165, 185, 0.32)'
          : 'rgba(90, 96, 110, 0.36)';

      const finColor = isWhite
        ? isDark
          ? 'rgba(218, 229, 255, 0.38)'
          : 'rgba(130, 148, 178, 0.32)'
        : isDark
          ? 'rgba(85, 92, 110, 0.36)'
          : 'rgba(20, 22, 28, 0.42)';

      const outlineColor = isWhite
        ? isDark
          ? 'rgba(255, 255, 255, 0.48)'
          : 'rgba(65, 76, 98, 0.36)'
        : isDark
          ? 'rgba(210, 216, 232, 0.34)'
          : 'rgba(0, 0, 0, 0.42)';

      ctx.save();
      ctx.globalAlpha = opacity;

      // Soft underwater shadow / glow
      ctx.save();
      ctx.shadowColor = isWhite
        ? isDark
          ? 'rgba(200, 220, 255, 0.38)'
          : 'rgba(90, 108, 140, 0.16)'
        : isDark
          ? 'rgba(0, 0, 0, 0.72)'
          : 'rgba(10, 12, 18, 0.25)';
      ctx.shadowBlur = isWhite && isDark ? 24 : 16;
      ctx.shadowOffsetY = isDark ? 0 : 8;

      // 1. Sirip dada panjang seperti kain sutra (veil pectoral fins)
      const p3 = perp(3);
      const finFlap = Math.sin(koi.swimPhase * 0.92) * 0.19;
      for (const side of [-1, 1]) {
        const baseX = segs[3].x + p3.nx * side * w(3) * 0.72;
        const baseY = segs[3].y + p3.ny * side * w(3) * 0.72;
        const fAng = p3.ang + side * (Math.PI * 0.56 + finFlap * side * 0.5);
        const fLen = 46 * s;
        const sweep = 24 * s;

        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.quadraticCurveTo(
          baseX + Math.cos(fAng) * fLen * 0.55 + Math.cos(p3.ang + Math.PI) * sweep * 0.4,
          baseY + Math.sin(fAng) * fLen * 0.55 + Math.sin(p3.ang + Math.PI) * sweep * 0.4,
          baseX + Math.cos(fAng + side * -0.45) * fLen + Math.cos(p3.ang + Math.PI) * sweep,
          baseY + Math.sin(fAng + side * -0.45) * fLen + Math.sin(p3.ang + Math.PI) * sweep
        );
        ctx.quadraticCurveTo(
          baseX + Math.cos(p3.ang + Math.PI) * (fLen * 0.65),
          baseY + Math.sin(p3.ang + Math.PI) * (fLen * 0.65),
          segs[5].x + p3.nx * side * w(5) * 0.65,
          segs[5].y + p3.ny * side * w(5) * 0.65
        );
        ctx.closePath();

        const fg = ctx.createLinearGradient(
          baseX,
          baseY,
          baseX + Math.cos(fAng) * fLen,
          baseY + Math.sin(fAng) * fLen
        );
        fg.addColorStop(0, finColor);
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fg;
        ctx.fill();
      }

      // 2. Sirip perut kecil (pelvic fins)
      const p7 = perp(7);
      for (const side of [-1, 1]) {
        const bx = segs[7].x + p7.nx * side * w(7) * 0.6;
        const by = segs[7].y + p7.ny * side * w(7) * 0.6;
        const ang = p7.ang + side * (Math.PI * 0.68 - finFlap * 0.25);
        const len = 24 * s;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(
          bx + Math.cos(ang) * len * 0.7,
          by + Math.sin(ang) * len * 0.7,
          segs[9].x + p7.nx * side * w(9) * 0.8 + Math.cos(p7.ang + Math.PI) * 14 * s,
          segs[9].y + p7.ny * side * w(9) * 0.8 + Math.sin(p7.ang + Math.PI) * 14 * s
        );
        ctx.lineTo(segs[8].x + p7.nx * side * w(8) * 0.5, segs[8].y + p7.ny * side * w(8) * 0.5);
        ctx.closePath();
        ctx.fillStyle = finColor;
        ctx.fill();
      }

      // 3. Ekor panjang bercabang bergelombang (flowing veil caudal tail)
      const last = segs.length - 1;
      const pt = perp(last);
      const tWave1 = Math.sin(koi.swimPhase * 1.15 - 1.2) * 18 * s;
      const tWave2 = Math.cos(koi.swimPhase * 1.0 - 0.8) * 14 * s;
      const backX = Math.cos(pt.ang + Math.PI);
      const backY = Math.sin(pt.ang + Math.PI);

      for (const fork of [-1, 0, 1]) {
        const tLen = (fork === 0 ? 58 : 74) * s;
        const spread = fork * 26 * s + (fork === 0 ? tWave2 * 0.5 : tWave1 * 0.65);
        const tipX = segs[last].x + backX * tLen + pt.nx * spread;
        const tipY = segs[last].y + backY * tLen + pt.ny * spread;
        const cpX = segs[last].x + backX * (tLen * 0.45) + pt.nx * (spread * 0.35 + tWave2 * 0.3);
        const cpY = segs[last].y + backY * (tLen * 0.45) + pt.ny * (spread * 0.35 + tWave2 * 0.3);

        ctx.beginPath();
        ctx.moveTo(segs[last - 1].x, segs[last - 1].y);
        ctx.quadraticCurveTo(cpX + pt.nx * 9 * s, cpY + pt.ny * 9 * s, tipX, tipY);
        ctx.quadraticCurveTo(cpX - pt.nx * 9 * s, cpY - pt.ny * 9 * s, segs[last].x, segs[last].y);
        ctx.closePath();

        const tg = ctx.createLinearGradient(segs[last].x, segs[last].y, tipX, tipY);
        tg.addColorStop(
          0,
          isWhite
            ? isDark
              ? 'rgba(232, 238, 255, 0.58)'
              : 'rgba(130, 148, 178, 0.48)'
            : isDark
              ? 'rgba(78, 86, 108, 0.58)'
              : 'rgba(12, 14, 18, 0.62)'
        );
        tg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = tg;
        ctx.fill();
      }

      // 4. Tubuh utama (kurva halus dari kiri & kanan segmen tulang belakang)
      const leftPts = [];
      const rightPts = [];
      for (let i = 0; i < segs.length; i++) {
        const { nx, ny } = perp(i);
        const rad = w(i);
        leftPts.push({ x: segs[i].x + nx * rad, y: segs[i].y + ny * rad });
        rightPts.push({ x: segs[i].x - nx * rad, y: segs[i].y - ny * rad });
      }
      const headP = perp(0);
      const snoutX = segs[0].x + Math.cos(headP.ang) * (12 * s);
      const snoutY = segs[0].y + Math.sin(headP.ang) * (12 * s);

      ctx.beginPath();
      ctx.moveTo(snoutX, snoutY);
      for (let i = 0; i < leftPts.length - 1; i++) {
        const mx = (leftPts[i].x + leftPts[i + 1].x) * 0.5;
        const my = (leftPts[i].y + leftPts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(leftPts[i].x, leftPts[i].y, mx, my);
      }
      const tailEnd = segs[segs.length - 1];
      ctx.lineTo(tailEnd.x, tailEnd.y);
      for (let i = rightPts.length - 1; i > 0; i--) {
        const mx = (rightPts[i].x + rightPts[i - 1].x) * 0.5;
        const my = (rightPts[i].y + rightPts[i - 1].y) * 0.5;
        ctx.quadraticCurveTo(rightPts[i].x, rightPts[i].y, mx, my);
      }
      ctx.closePath();

      const bodyGrad = ctx.createLinearGradient(segs[0].x, segs[0].y, tailEnd.x, tailEnd.y);
      bodyGrad.addColorStop(0, bodyFill);
      bodyGrad.addColorStop(0.58, bodyFill);
      bodyGrad.addColorStop(
        1,
        isWhite
          ? isDark
            ? 'rgba(182, 200, 238, 0.72)'
            : 'rgba(165, 180, 206, 0.65)'
          : isDark
            ? 'rgba(35, 38, 48, 0.85)'
            : 'rgba(20, 22, 28, 0.88)'
      );
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.restore();

      // Garis kontur halus agar ikan hitam tetap jelas di dark mode & putih jelas di light mode
      ctx.beginPath();
      ctx.moveTo(snoutX, snoutY);
      for (let i = 0; i < leftPts.length - 1; i++) {
        ctx.lineTo(leftPts[i].x, leftPts[i].y);
      }
      ctx.lineTo(tailEnd.x, tailEnd.y);
      for (let i = rightPts.length - 1; i > 0; i--) {
        ctx.lineTo(rightPts[i].x, rightPts[i].y);
      }
      ctx.closePath();
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = isWhite ? 0.9 : 1.0;
      ctx.stroke();

      // 5. Sirip punggung tipis (dorsal ribbon)
      ctx.beginPath();
      ctx.moveTo(segs[3].x, segs[3].y);
      for (let i = 4; i <= 10; i++) {
        const dp = perp(i);
        const sway = Math.sin(koi.swimPhase - i * 0.45) * 4.2 * s;
        ctx.lineTo(segs[i].x + dp.nx * sway, segs[i].y + dp.ny * sway);
      }
      ctx.strokeStyle = bodyHighlight;
      ctx.lineWidth = 3.2 * s;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 6. Aksen sisik berlian lembut di punggung
      ctx.fillStyle = isWhite
        ? isDark
          ? 'rgba(155, 175, 215, 0.35)'
          : 'rgba(115, 132, 165, 0.28)'
        : isDark
          ? 'rgba(210, 220, 240, 0.16)'
          : 'rgba(120, 128, 145, 0.24)';
      for (let i = 3; i < 10; i++) {
        const sp = perp(i);
        const spread = w(i) * 0.36;
        for (const off of [-1, 0, 1]) {
          if (i % 2 === 0 && off === 0) continue;
          const sx = segs[i].x + sp.nx * off * spread;
          const sy = segs[i].y + sp.ny * off * spread;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.8 * s, 0, TWO_PI);
          ctx.fill();
        }
      }

      // 7. Mata kecil & kumis (barbels) khas koi
      const p1 = perp(1);
      for (const side of [-1, 1]) {
        const ex = segs[1].x + p1.nx * side * (w(1) * 0.62);
        const ey = segs[1].y + p1.ny * side * (w(1) * 0.62);
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2 * s, 0, TWO_PI);
        ctx.fillStyle = isWhite ? '#0f1219' : '#d7dfef';
        ctx.fill();

        // Kumis melengkung
        const bx = snoutX - Math.cos(headP.ang) * 3 * s + headP.nx * side * 5 * s;
        const by = snoutY - Math.sin(headP.ang) * 3 * s + headP.ny * side * 5 * s;
        const wAng = headP.ang + side * (0.65 + Math.sin(koi.swimPhase * 1.2) * 0.12);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(
          bx + Math.cos(wAng) * 8 * s,
          by + Math.sin(wAng) * 8 * s,
          bx + Math.cos(wAng + side * 0.35) * 14 * s,
          by + Math.sin(wAng + side * 0.35) * 14 * s
        );
        ctx.strokeStyle = isWhite
          ? isDark
            ? 'rgba(235, 240, 255, 0.7)'
            : 'rgba(65, 76, 98, 0.62)'
          : isDark
            ? 'rgba(180, 188, 206, 0.62)'
            : 'rgba(15, 16, 20, 0.72)';
        ctx.lineWidth = 1.05 * s;
        ctx.stroke();
      }

      ctx.restore();
    };

    // Loop animasi utama
    let time = 0;
    const animate = () => {
      time += 0.012;
      const isDark = themeRef.current === 'dark';
      const curMode = modeRef.current;

      ctx.clearRect(0, 0, width, height);

      // Background subtle ambient water specks
      for (const sp of ambientSpecks) {
        sp.x += sp.vx;
        sp.y += sp.vy;
        if (sp.x < -10) sp.x = width + 10;
        if (sp.x > width + 10) sp.x = -10;
        if (sp.y < -10) sp.y = height + 10;
        if (sp.y > height + 10) sp.y = -10;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, TWO_PI);
        ctx.fillStyle = isDark
          ? `rgba(235, 238, 248, ${sp.alpha * 0.55})`
          : `rgba(25, 28, 35, ${sp.alpha * 0.45})`;
        ctx.fill();
      }

      // Draw expanding concentric water ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const rp = ripplesRef.current[i];
        rp.r += (rp.maxR - rp.r) * 0.048 + 0.35;
        rp.alpha *= 0.968;
        if (rp.alpha < 0.012 || rp.r >= rp.maxR) {
          ripplesRef.current.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, TWO_PI);
        ctx.strokeStyle = isDark
          ? `rgba(235, 240, 255, ${rp.alpha})`
          : `rgba(24, 28, 38, ${rp.alpha})`;
        ctx.lineWidth = rp.lineWidth;
        ctx.stroke();
      }

      // Draw soft ink/pearl smoke particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.r += 0.16;
        p.life -= p.decay;
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TWO_PI);
        const col = p.isWhite
          ? isDark
            ? `rgba(225, 235, 255, ${p.life * 0.22})`
            : `rgba(120, 138, 168, ${p.life * 0.16})`
          : isDark
            ? `rgba(10, 12, 18, ${p.life * 0.35})`
            : `rgba(14, 16, 22, ${p.life * 0.22})`;
        ctx.fillStyle = col;
        ctx.fill();
      }

      // Update & gambar koi prosedural (pada mode 'hybrid' & 'pond')
      if (curMode !== 'artwork') {
        const orbit = getOrbitCenter();
        const isPond = curMode === 'pond';
        const drawScale = isPond ? (width < 640 ? 1.05 : 1.38) : width < 640 ? 0.65 : 0.82;
        const koiOpacity = isPond ? 0.98 : 0.85;

        // Subtle Yin-Yang water circle guide on Pond mode
        if (isPond) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(orbit.cx, orbit.cy, orbit.r * 1.18, 0, TWO_PI);
          ctx.strokeStyle = isDark ? 'rgba(244, 243, 239, 0.08)' : 'rgba(17, 17, 20, 0.08)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 10]);
          ctx.stroke();
          ctx.restore();
        }

        for (const koi of koiList) {
          let targetX;
          let targetY;

          if (koi.dartTimer > 0 && koi.dartTarget) {
            targetX = koi.dartTarget.x;
            targetY = koi.dartTarget.y;
            koi.dartTimer -= 1;
            koi.targetSpeed = isPond ? 3.1 : 2.7;
            if (Math.hypot(koi.segments[0].x - targetX, koi.segments[0].y - targetY) < 42) {
              koi.dartTimer = 0;
              koi.dartTarget = null;
            }
          } else if (pointerRef.current.active && Math.hypot(pointerRef.current.x - orbit.cx, pointerRef.current.y - orbit.cy) < orbit.r * 2.2) {
            // Mengorbit lembut di sekitar posisi kursor sambil mempertahankan pola Yin-Yang!
            const blendCx = orbit.cx * 0.58 + pointerRef.current.x * 0.42;
            const blendCy = orbit.cy * 0.58 + pointerRef.current.y * 0.42;
            const orbitAng = time * 0.78 + koi.orbitOffset;
            targetX = blendCx + Math.cos(orbitAng) * (orbit.r * 0.88);
            targetY = blendCy + Math.sin(orbitAng) * (orbit.r * 0.88);
            koi.targetSpeed = isPond ? 2.15 : 1.95;
          } else {
            const orbitAng = time * 0.62 + koi.orbitOffset;
            targetX = orbit.cx + Math.cos(orbitAng) * orbit.r;
            targetY = orbit.cy + Math.sin(orbitAng) * orbit.r;
            koi.targetSpeed = isPond ? 1.85 : 1.65;
          }

          const head = koi.segments[0];
          const desiredAngle = Math.atan2(targetY - head.y, targetX - head.x);
          koi.angle = lerpAngle(koi.angle, desiredAngle, 0.055);
          koi.speed += (koi.targetSpeed - koi.speed) * 0.06;
          koi.swimPhase += 0.08 + koi.speed * 0.04;

          // Slight natural wiggle at the nose
          const wiggle = Math.sin(koi.swimPhase) * 0.045;
          head.x += Math.cos(koi.angle + wiggle) * koi.speed;
          head.y += Math.sin(koi.angle + wiggle) * koi.speed;

          // Follow-the-leader articulated spine constraint
          const effSegLen = koi.segLen * (isPond ? (width < 640 ? 1.05 : 1.24) : 0.74);
          for (let i = 1; i < koi.segments.length; i++) {
            const prev = koi.segments[i - 1];
            const cur = koi.segments[i];
            const dx = cur.x - prev.x;
            const dy = cur.y - prev.y;
            const ang = Math.atan2(dy, dx);
            const tailSwing = Math.sin(koi.swimPhase - i * 0.42) * (i * 0.24);
            const perpAng = ang + Math.PI * 0.5;
            cur.x = prev.x + Math.cos(ang) * effSegLen + Math.cos(perpAng) * tailSwing * 0.14;
            cur.y = prev.y + Math.sin(ang) * effSegLen + Math.sin(perpAng) * tailSwing * 0.14;
          }

          // Jejak asap tinta / mutiara halus dari ujung ekor
          koi.inkTimer += 1;
          if (koi.inkTimer % 7 === 0) {
            const tail = koi.segments[koi.segments.length - 1];
            particlesRef.current.push({
              x: tail.x,
              y: tail.y,
              vx: (Math.random() - 0.5) * 0.45,
              vy: (Math.random() - 0.5) * 0.45,
              r: (isPond ? 4.5 : 3.2) + Math.random() * 3.5,
              life: 0.72,
              decay: 0.012,
              isWhite: koi.isWhite,
            });
          }

          drawKoi(koi, isDark, drawScale, koiOpacity);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 ${className}`}
    />
  );
}
