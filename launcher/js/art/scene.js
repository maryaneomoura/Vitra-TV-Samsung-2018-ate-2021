/*
 * Vitra — fundo cinematográfico (componente Background).
 * Lago espelhado, cordilheira pontiaguda (escura à esquerda, iluminada em violeta/rosa no centro),
 * céu azul-marinho → roxo → magenta → rosa → laranja, planeta gigante rochoso com anéis
 * atravessando o céu, lua menor e formação rochosa no canto inferior direito.
 */
V.Scene = (function () {
  'use strict';
  var A = V.Art;

  var THEMES = {
    nebula: {
      sky: [[0, '#070A16'], [0.3, '#101A35'], [0.52, '#3B2468'], [0.7, '#8B3C8C'], [0.84, '#E56B9A'], [0.95, '#FF8749'], [1, '#FFB27A']],
      horizon: '#FF8749', haze: '#E56B9A', nebula: ['#6845A8', '#E56B9A', '#168BFF'],
      planet: { lit: '#F0A0C8', base: '#6A58B0', dark: '#16143A', rim: '#FFB0D8', atm: '#8C7CFF' },
      ring: ['#CFD8FF', '#F2B6D0', '#9DB4FF'],
      far: ['#E07AB0', '#8A4A9E', '#2A1846'], left: '#06070E', rim: '#C58BE8', rock: '#04050A', moon: ['#DCD8F0', '#6E6890']
    },
    aurora: {
      sky: [[0, '#030A12'], [0.3, '#0A2235'], [0.55, '#0F4A52'], [0.72, '#1F8A78'], [0.86, '#7EE0B0'], [0.96, '#F0E7A0'], [1, '#FFF1B8']],
      horizon: '#9BF0C8', haze: '#3FD6A0', nebula: ['#1FB57A', '#55B5FF', '#6845A8'],
      planet: { lit: '#A6F2E0', base: '#3B7C86', dark: '#0A1E26', rim: '#7EE0B0', atm: '#55E0C0' },
      ring: ['#D8FFF2', '#A6E8FF', '#8FD9C4'],
      far: ['#5CC9A4', '#2A6E70', '#0F2A33'], left: '#03080B', rim: '#8CF0D0', rock: '#020507', moon: ['#E4F4EE', '#5E7E80']
    },
    ember: {
      sky: [[0, '#0B0508'], [0.3, '#24090F'], [0.55, '#5E1420'], [0.72, '#A8322B'], [0.86, '#FF8749'], [0.96, '#FFC070'], [1, '#FFE0A8']],
      horizon: '#FF9A50', haze: '#FF6A3A', nebula: ['#E5463A', '#FF8749', '#6845A8'],
      planet: { lit: '#FFC09A', base: '#8A3B3A', dark: '#200A0E', rim: '#FF8F6A', atm: '#FF7A50' },
      ring: ['#FFE0C8', '#FFB08A', '#F2B6A0'],
      far: ['#E0704A', '#8A3036', '#2E0E16'], left: '#080405', rim: '#FF9A70', rock: '#050203', moon: ['#F4E0D4', '#80605A']
    },
    ocean: {
      sky: [[0, '#020814'], [0.3, '#0A1E40'], [0.55, '#123F7E'], [0.72, '#168BFF'], [0.86, '#55B5FF'], [0.96, '#BFE6FF'], [1, '#E8F6FF']],
      horizon: '#8FD0FF', haze: '#55B5FF', nebula: ['#168BFF', '#55B5FF', '#6845A8'],
      planet: { lit: '#BFE0FF', base: '#3A5FA8', dark: '#081430', rim: '#8FC8FF', atm: '#55B5FF' },
      ring: ['#E0F0FF', '#A8D4FF', '#C8C0FF'],
      far: ['#5A9CE0', '#2A4E8E', '#0C1A38'], left: '#02060C', rim: '#8FD0FF', rock: '#010309', moon: ['#E8F0FA', '#607890']
    }
  };

  function ring(ctx, p, cx, cy, rx, ry, rot, from, to) {
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.globalCompositeOperation = 'lighter';
    var bands = [[1.0, 10, .10, 0], [1.04, 4, .22, 1], [1.08, 16, .08, 2], [1.13, 3, .28, 0], [1.17, 7, .12, 1], [1.24, 2, .2, 2], [1.3, 12, .05, 0]];
    bands.forEach(function (b) {
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * b[0], ry * b[0], 0, from, to);
      ctx.strokeStyle = V.hexA(p.ring[b[3]], b[2]);
      ctx.lineWidth = b[1] * (ctx.canvas.width / 1920);
      ctx.stroke();
    });
    ctx.restore();
  }

  function planet(ctx, p, R, cx, cy, r) {
    // atmosfera
    A.glow(ctx, cx, cy, r * 1.35, p.planet.atm, 0.28);
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = A.rgrad(ctx, cx - r * 0.45, cy + r * 0.35, r * 0.05, r * 1.5, [[0, p.planet.lit], [0.45, p.planet.base], [1, p.planet.dark]]);
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    // textura rochosa: manchas e crateras
    var i, x, y, s;
    for (i = 0; i < 260; i++) {
      x = cx + (R() * 2 - 1) * r; y = cy + (R() * 2 - 1) * r; s = r * (0.01 + Math.pow(R(), 3) * 0.16);
      ctx.fillStyle = R() < 0.5 ? 'rgba(30,20,70,' + (0.04 + R() * 0.08).toFixed(3) + ')' : 'rgba(255,200,230,' + (0.03 + R() * 0.06).toFixed(3) + ')';
      ctx.beginPath(); ctx.ellipse(x, y, s * (1 + R()), s, R() * 3, 0, Math.PI * 2); ctx.fill();
    }
    for (i = 0; i < 70; i++) {
      x = cx + (R() * 2 - 1) * r * 0.9; y = cy + (R() * 2 - 1) * r * 0.9; s = r * (0.012 + Math.pow(R(), 2) * 0.06);
      ctx.fillStyle = 'rgba(20,12,50,.18)'; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(220,225,255,.16)'; ctx.lineWidth = Math.max(1, s * 0.25);
      ctx.beginPath(); ctx.arc(x - s * 0.15, y + s * 0.15, s, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
    }
    // faixas sutis
    for (i = 0; i < 14; i++) {
      ctx.fillStyle = 'rgba(' + (R() < 0.5 ? '20,16,50' : '180,170,255') + ',' + (0.03 + R() * 0.04).toFixed(3) + ')';
      ctx.fillRect(cx - r, cy - r + R() * r * 2, r * 2, r * (0.02 + R() * 0.06));
    }
    // terminador (lado escuro em cima/direita)
    ctx.fillStyle = A.grad(ctx, cx - r * 0.6, cy + r * 0.6, cx + r * 0.9, cy - r * 0.9, [[0, 'rgba(0,0,0,0)'], [0.45, 'rgba(4,5,16,.15)'], [0.8, 'rgba(4,5,16,.72)'], [1, 'rgba(2,2,8,.92)']]);
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    // borda iluminada
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = r * 0.03;
    ctx.strokeStyle = A.grad(ctx, cx - r, cy + r, cx + r * 0.3, cy - r * 0.3, [[0, V.hexA(p.planet.rim, 0.85)], [0.5, V.hexA(p.planet.rim, 0.25)], [1, V.hexA(p.planet.rim, 0)]]);
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.99, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function moon(ctx, p, R, x, y, r) {
    A.glow(ctx, x, y, r * 2.2, p.moon[0], 0.12);
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = A.rgrad(ctx, x - r * 0.4, y + r * 0.2, 0, r * 1.4, [[0, p.moon[0]], [0.6, p.moon[1]], [1, '#16142a']]);
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    for (var i = 0; i < 18; i++) {
      ctx.fillStyle = 'rgba(30,28,60,.25)';
      ctx.beginPath(); ctx.arc(x + (R() * 2 - 1) * r, y + (R() * 2 - 1) * r, r * (0.05 + R() * 0.14), 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = A.grad(ctx, x - r, y, x + r, y - r * 0.5, [[0, 'rgba(0,0,0,0)'], [0.6, 'rgba(4,4,14,.55)'], [1, 'rgba(2,2,8,.9)']]);
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  function paint(cv, themeId) {
    var p = THEMES[themeId] || THEMES.nebula, ctx = cv.getContext('2d'), w = cv.width, h = cv.height, k = w / 1920;
    var R = A.rng(20260526), hz = Math.round(h * 0.645);

    // céu
    ctx.fillStyle = A.grad(ctx, 0, 0, 0, hz, p.sky);
    ctx.fillRect(0, 0, w, hz + 2);
    // nebulosa suave
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    [[0.18, 0.18, 0.32, 0], [0.82, 0.12, 0.28, 1], [0.35, 0.36, 0.3, 2], [0.9, 0.38, 0.22, 0]].forEach(function (n) {
      ctx.fillStyle = A.rgrad(ctx, w * n[0], h * n[1], 0, w * n[2], [[0, V.hexA(p.nebula[n[3]], 0.16)], [1, V.hexA(p.nebula[n[3]], 0)]]);
      ctx.fillRect(0, 0, w, hz);
    });
    ctx.restore();
    A.stars(ctx, R, w, h, 520, hz * 0.75, k);

    // planeta gigante, anéis e lua
    var cx = w * 0.565, cy = h * 0.2, pr = h * 0.31, rot = -0.07;
    ring(ctx, p, cx, cy, w * 0.62, h * 0.075, rot, Math.PI, Math.PI * 2);
    planet(ctx, p, R, cx, cy, pr);
    ring(ctx, p, cx, cy, w * 0.62, h * 0.075, rot, 0, Math.PI);
    moon(ctx, p, R, cx + pr * 1.42, cy + pr * 0.42, pr * 0.13);

    // nuvens do pôr do sol e brilho do horizonte
    A.clouds(ctx, R, w, h, hz * 0.42, hz * 0.9, 30, p.horizon, p.haze, p.nebula[0]);
    A.glow(ctx, w * 0.56, hz, w * 0.55, p.horizon, 0.55);
    A.glow(ctx, w * 0.5, hz - h * 0.05, w * 0.35, p.haze, 0.25);

    // cordilheira distante, iluminada em violeta/rosa (centro mais alto)
    var far = A.ridge(R, w, { x0: -40 * k, x1: w + 40 * k, minGap: 45 * k, maxGap: 120 * k, rough: 260, start: 0.2,
      shape: function (t) { return 0.25 + 0.75 * Math.exp(-Math.pow((t - 0.55) / 0.22, 2)); } });
    A.ridgePath(ctx, far, hz, h * 0.33, hz + 2);
    ctx.fillStyle = A.grad(ctx, 0, hz - h * 0.33, 0, hz, [[0, p.far[0]], [0.45, p.far[1]], [1, p.far[2]]]);
    ctx.fill();
    // faces iluminadas: luz vindo do centro do horizonte
    ctx.save(); ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = A.rgrad(ctx, w * 0.55, hz, 0, w * 0.38, [[0, V.hexA(p.haze, 0.35)], [1, V.hexA(p.haze, 0)]]);
    ctx.fillRect(0, hz - h * 0.4, w, h * 0.4);
    ctx.restore();
    A.shadeFaces(ctx, far, hz, h * 0.33, hz + 2, p.far[0], 0.75, 0.45, w * 0.62);
    A.ridgeLine(ctx, far, hz, h * 0.33);
    ctx.strokeStyle = V.hexA(p.rim, 0.55); ctx.lineWidth = 1.6 * k; ctx.stroke();
    // névoa na base
    ctx.fillStyle = A.grad(ctx, 0, hz - h * 0.08, 0, hz, [[0, V.hexA(p.haze, 0)], [1, V.hexA(p.haze, 0.28)]]);
    ctx.fillRect(0, hz - h * 0.08, w, h * 0.08);

    // cordilheira da esquerda, quase preta
    var left = A.ridge(R, w, { x0: -40 * k, x1: w * 0.52, minGap: 40 * k, maxGap: 100 * k, rough: 300, start: 0.9,
      shape: function (t) { return Math.max(0.12, 1 - t * 1.75); } });
    A.ridgePath(ctx, left, hz, h * 0.36, hz + 2);
    ctx.fillStyle = A.grad(ctx, 0, hz - h * 0.36, 0, hz, [[0, '#14122A'], [0.4, p.left], [1, p.left]]);
    ctx.fill();
    A.shadeFaces(ctx, left, hz, h * 0.36, hz + 2, p.rim, 0.22, 0.3, w * 0.9);
    A.ridgeLine(ctx, left, hz, h * 0.36);
    ctx.strokeStyle = V.hexA(p.rim, 0.22); ctx.lineWidth = 1.4 * k; ctx.stroke();
    // morros baixos à direita
    var right = A.ridge(R, w, { x0: w * 0.7, x1: w + 40 * k, minGap: 60 * k, maxGap: 130 * k, rough: 50, start: 0.2,
      shape: function (t) { return 0.3 + (t - 0.7) * 1.6; } });
    A.ridgePath(ctx, right, hz, h * 0.17, hz + 2);
    ctx.fillStyle = A.grad(ctx, 0, hz - h * 0.17, 0, hz, [[0, '#1A1230'], [1, p.left]]);
    ctx.fill();

    // linha do horizonte e lago espelhado
    A.reflect(ctx, w, h, hz, R, 6 * k, 0.28, 0.78);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = A.grad(ctx, 0, 0, w, 0, [[0, V.hexA(p.horizon, 0)], [0.55, V.hexA(p.horizon, 0.5)], [1, V.hexA(p.horizon, 0)]]);
    ctx.fillRect(0, hz - 1 * k, w, 2 * k);
    ctx.restore();

    // formação rochosa no canto inferior direito
    var rock = A.ridge(R, w, { x0: w * 0.74, x1: w + 30 * k, minGap: 30 * k, maxGap: 70 * k, rough: 320, start: 0.05,
      shape: function (t) { return Math.min(1, (t - 0.74) * 6); } });
    A.ridgePath(ctx, rock, h * 0.97, h * 0.26, h);
    ctx.fillStyle = A.grad(ctx, 0, h * 0.7, 0, h, [[0, '#0C0A18'], [0.5, p.rock], [1, '#000']]);
    ctx.fill();
    A.ridgeLine(ctx, rock, h * 0.97, h * 0.26);
    ctx.strokeStyle = V.hexA(p.rim, 0.3); ctx.lineWidth = 1.5 * k; ctx.stroke();
    // margem escura à esquerda
    ctx.fillStyle = A.grad(ctx, 0, 0, w * 0.25, 0, [[0, 'rgba(2,2,8,.55)'], [1, 'rgba(2,2,8,0)']]);
    ctx.fillRect(0, hz, w * 0.25, h - hz);
  }

  return { paint: paint, themes: THEMES };
})();
