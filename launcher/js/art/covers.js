/*
 * Vitra — capas ilustradas originais para os conteúdos e o banner.
 * Cada título ganha uma cena própria que evoca o clima da produção, sem copiar pôsteres
 * oficiais (que são protegidos por direitos autorais). Geradas uma vez e guardadas em cache.
 */
V.Covers = (function () {
  'use strict';
  var A = V.Art, cache = {};

  function sky(ctx, w, h, stops, y1) { ctx.fillStyle = A.grad(ctx, 0, 0, 0, y1 || h, stops); ctx.fillRect(0, 0, w, h); }
  function rect(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }

  var ART = {
    // pós-apocalipse tomado pela natureza, luz âmbar
    ruins: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#18302C'], [0.45, '#5E7655'], [0.8, '#D9A55A'], [1, '#F2C982']]);
      A.glow(ctx, w * 0.72, h * 0.62, w * 0.5, '#FFC877', 0.5);
      for (var i = 0; i < 14; i++) {
        var bw = w * (0.05 + R() * 0.09), bh = h * (0.25 + R() * 0.55), bx = i / 14 * w * 1.1 - w * 0.05 + R() * 20;
        ctx.save(); ctx.translate(bx + bw / 2, h * 0.86); ctx.rotate(i === 9 ? 0.16 : (R() - 0.5) * 0.04);
        ctx.fillStyle = 'rgba(' + (16 + R() * 14 | 0) + ',' + (34 + R() * 16 | 0) + ',' + (30 + R() * 10 | 0) + ',.96)';
        ctx.beginPath(); ctx.moveTo(-bw / 2, 0); ctx.lineTo(-bw / 2, -bh);
        for (var s = 0; s < 5; s++) ctx.lineTo(-bw / 2 + bw * (s + 0.5) / 5, -bh + (R() * 0.12 * bh) * (R() < 0.6 ? 1 : 0));
        ctx.lineTo(bw / 2, -bh * (0.9 + R() * 0.1)); ctx.lineTo(bw / 2, 0); ctx.fill();
        for (var y = -bh + 14; y < -10; y += 16) for (var x = -bw / 2 + 6; x < bw / 2 - 6; x += 12)
          if (R() < 0.45) rect(ctx, x, y, 5, 7, 'rgba(6,12,10,.7)');
        for (var v = 0; v < 6; v++) {
          ctx.fillStyle = 'rgba(' + (40 + R() * 40 | 0) + ',' + (80 + R() * 50 | 0) + ',40,.55)';
          ctx.beginPath(); ctx.ellipse((R() - 0.5) * bw, -R() * bh * 0.7, bw * (0.1 + R() * 0.25), bh * (0.04 + R() * 0.12), 0, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < 5; i++) {
        ctx.fillStyle = 'rgba(255,220,150,.06)'; ctx.beginPath();
        var sx = w * (0.4 + i * 0.12); ctx.moveTo(sx, 0); ctx.lineTo(sx + w * 0.05, 0); ctx.lineTo(sx - w * 0.2, h); ctx.lineTo(sx - w * 0.28, h); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = A.grad(ctx, 0, h * 0.8, 0, h, [[0, 'rgba(40,70,30,.0)'], [1, 'rgba(26,48,20,.95)']]); ctx.fillRect(0, h * 0.8, w, h * 0.2);
      for (i = 0; i < 160; i++) { rect(ctx, R() * w, h - R() * h * 0.14, 1.5, -(6 + R() * 18), 'rgba(70,110,50,.7)'); }
    },
    // deserto nuclear retrô, céu azul e amarelo
    wasteland: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#1F4E7A'], [0.45, '#7FA6B8'], [0.7, '#E8B25A'], [1, '#F6D88E']], h * 0.66);
      A.glow(ctx, w * 0.3, h * 0.55, w * 0.35, '#FFF0B0', 0.7);
      ctx.fillStyle = '#FFF4D0'; ctx.beginPath(); ctx.arc(w * 0.3, h * 0.55, h * 0.08, 0, 7); ctx.fill();
      var m = A.ridge(R, w, { minGap: w * 0.08, maxGap: w * 0.2, rough: 20, start: 0.3 });
      A.ridgePath(ctx, m, h * 0.66, h * 0.12, h); ctx.fillStyle = '#A0703F'; ctx.fill();
      ctx.fillStyle = A.grad(ctx, 0, h * 0.66, 0, h, [[0, '#C99556'], [1, '#5E3B1C']]); ctx.fillRect(0, h * 0.66, w, h);
      ctx.strokeStyle = 'rgba(60,30,10,.4)'; ctx.lineWidth = 1.5;
      for (var i = 0; i < 40; i++) { var x = R() * w, y = h * 0.7 + R() * h * 0.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (R() - 0.5) * 60, y + R() * 14); ctx.lineTo(x + (R() - 0.5) * 80, y + R() * 20); ctx.stroke(); }
      // caixa-d'água enferrujada
      var tx = w * 0.72, ty = h * 0.3, tw = w * 0.1;
      ctx.fillStyle = '#2A1A10';
      [[-0.4, 0.45], [0.4, 0.45], [-0.15, 0.4], [0.15, 0.4]].forEach(function (l) {
        ctx.save(); ctx.translate(tx + l[0] * tw, ty + tw * 0.5); ctx.rotate(-l[0] * l[1] * 0.5); ctx.fillRect(-2, 0, 4, h * 0.36); ctx.restore();
      });
      ctx.beginPath(); ctx.ellipse(tx, ty + tw * 0.2, tw * 0.55, tw * 0.15, 0, 0, 7); ctx.fill();
      ctx.fillRect(tx - tw * 0.55, ty - tw * 0.25, tw * 1.1, tw * 0.45);
      ctx.beginPath(); ctx.moveTo(tx - tw * 0.6, ty - tw * 0.25); ctx.lineTo(tx, ty - tw * 0.6); ctx.lineTo(tx + tw * 0.6, ty - tw * 0.25); ctx.fill();
      ctx.fillStyle = 'rgba(255,200,120,.25)'; ctx.fillRect(tx - tw * 0.55, ty - tw * 0.2, tw * 0.25, tw * 0.35);
    },
    // castelo no penhasco, dragão e brasas
    dragonfire: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#0A0406'], [0.5, '#3A0B0E'], [0.85, '#A3261A'], [1, '#E0602A']]);
      A.glow(ctx, w * 0.6, h, w * 0.6, '#FF5A20', 0.55);
      ctx.fillStyle = '#0B0406';
      ctx.beginPath(); ctx.moveTo(w * 0.45, h); ctx.lineTo(w * 0.56, h * 0.62); ctx.lineTo(w * 0.62, h * 0.58); ctx.lineTo(w * 0.98, h * 0.6); ctx.lineTo(w, h); ctx.fill();
      [[0.6, 0.32, 0.05], [0.68, 0.22, 0.06], [0.77, 0.3, 0.05], [0.86, 0.4, 0.05], [0.93, 0.34, 0.04]].forEach(function (t) {
        var x = w * t[0], top = h * t[1], tw = w * t[2];
        ctx.fillRect(x - tw / 2, top, tw, h * 0.6 - top);
        ctx.beginPath(); ctx.moveTo(x - tw * 0.65, top); ctx.lineTo(x, top - tw * 1.3); ctx.lineTo(x + tw * 0.65, top); ctx.fill();
        for (var y = top + 10; y < h * 0.58; y += 18) if (R() < 0.5) { ctx.fillStyle = 'rgba(255,140,60,.75)'; ctx.fillRect(x - 2, y, 4, 7); ctx.fillStyle = '#0B0406'; }
      });
      ctx.fillRect(w * 0.6, h * 0.42, w * 0.33, h * 0.2);
      // dragão
      ctx.save(); ctx.translate(w * 0.27, h * 0.3); ctx.scale(w / 960, w / 960); ctx.fillStyle = '#050203';
      ctx.beginPath(); ctx.moveTo(-90, 12); ctx.quadraticCurveTo(-30, -4, 40, 6); ctx.quadraticCurveTo(90, 10, 120, -6); ctx.lineTo(128, 0); ctx.quadraticCurveTo(90, 22, 40, 20); ctx.quadraticCurveTo(-20, 22, -90, 12); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-10, 6); ctx.quadraticCurveTo(-60, -90, -150, -120); ctx.quadraticCurveTo(-110, -70, -120, -40); ctx.quadraticCurveTo(-80, -50, -70, -20); ctx.quadraticCurveTo(-40, -30, 20, 8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(20, 8); ctx.quadraticCurveTo(40, -100, 10, -150); ctx.quadraticCurveTo(70, -100, 90, -60); ctx.quadraticCurveTo(80, -20, 50, 10); ctx.fill();
      ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < 90; i++) { var s = 1 + R() * 2.5; ctx.fillStyle = 'rgba(255,' + (120 + R() * 100 | 0) + ',40,' + (0.3 + R() * 0.6).toFixed(2) + ')'; ctx.fillRect(R() * w, h * 0.3 + R() * h * 0.7, s, s); }
      ctx.restore();
    },
    // corredor branco e estéril com carpete verde
    corridor: function (ctx, w, h, R) {
      var vx = w * 0.5, vy = h * 0.46, bw = w * 0.07, bh = h * 0.12;
      rect(ctx, 0, 0, w, h, '#E9ECE6');
      ctx.fillStyle = '#F7F8F4'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(vx + bw, vy - bh); ctx.lineTo(vx - bw, vy - bh); ctx.fill();
      ctx.fillStyle = A.grad(ctx, 0, vy, 0, h, [[0, '#3F7A5A'], [1, '#1F4D36']]);
      ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w, h); ctx.lineTo(vx + bw, vy + bh); ctx.lineTo(vx - bw, vy + bh); ctx.fill();
      ctx.fillStyle = '#D5DAD2'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(vx - bw, vy - bh); ctx.lineTo(vx - bw, vy + bh); ctx.lineTo(0, h); ctx.fill();
      ctx.fillStyle = '#DDE1D9'; ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(vx + bw, vy - bh); ctx.lineTo(vx + bw, vy + bh); ctx.lineTo(w, h); ctx.fill();
      rect(ctx, vx - bw, vy - bh, bw * 2, bh * 2, '#C9CEC6');
      for (var i = 1; i < 6; i++) {
        var t = Math.pow(i / 6, 1.6), x0 = vx - bw - (vx - bw) * (1 - t), y0 = (vy - bh) * t, lw = w * 0.05 * (1 - t) + 6;
        ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(vx - (vx - x0) * 0.4 - lw, y0 * 0.9, lw * 2 + (vx - x0) * 0.8, 3 + 6 * (1 - t));
      }
      ctx.strokeStyle = 'rgba(80,90,80,.25)'; ctx.lineWidth = 1.5;
      for (i = 0; i < 4; i++) { var t2 = 0.25 + i * 0.18, dx = (vx - bw) * (1 - t2); ctx.strokeRect(dx * 0.9 + 4, h * (0.3 + t2 * 0.1), w * 0.025 * (1 - t2) + 6, h * 0.35 * (1 - t2 * 0.8)); }
      ctx.fillStyle = '#1B2530'; var fx = vx + bw * 0.2, fy = vy + bh * 0.95;
      ctx.fillRect(fx - 5, fy - 34, 10, 34); ctx.beginPath(); ctx.arc(fx, fy - 40, 6, 0, 7); ctx.fill();
    },
    // três sóis num céu alienígena
    threesuns: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#0C0510'], [0.4, '#3A0F26'], [0.75, '#B0402C'], [1, '#F08A3A']]);
      A.stars(ctx, R, w, h, 160, h * 0.45);
      [[0.25, 0.32, 0.07, '#FFE2A0'], [0.55, 0.2, 0.045, '#FFF4E0'], [0.78, 0.4, 0.09, '#FFB070']].forEach(function (s) {
        A.glow(ctx, w * s[0], h * s[1], h * s[2] * 5, s[3], 0.55);
        ctx.fillStyle = s[3]; ctx.beginPath(); ctx.arc(w * s[0], h * s[1], h * s[2], 0, 7); ctx.fill();
      });
      var d = A.ridge(R, w, { minGap: w * 0.1, maxGap: w * 0.25, rough: 10, start: 0.4 });
      A.ridgePath(ctx, d, h * 0.8, h * 0.18, h); ctx.fillStyle = '#2A0C10'; ctx.fill();
      var d2 = A.ridge(R, w, { minGap: w * 0.15, maxGap: w * 0.3, rough: 8, start: 0.3 });
      A.ridgePath(ctx, d2, h * 0.95, h * 0.14, h); ctx.fillStyle = '#120507'; ctx.fill();
    },
    // cidade vertical em neon
    neoncity: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#0A0716'], [0.5, '#2A1240'], [1, '#0B2A38']]);
      A.glow(ctx, w * 0.5, h * 0.15, w * 0.5, '#FFB84D', 0.35);
      for (var l = 0; l < 3; l++) for (var i = 0; i < 16; i++) {
        var bw = w * (0.03 + R() * 0.05), bh = h * (0.3 + R() * 0.6) * (1 - l * 0.15), bx = R() * w;
        rect(ctx, bx, h - bh, bw, bh, ['#1A1030', '#120A22', '#08050F'][l]);
        for (var y = h - bh + 8; y < h; y += 12) for (var x = bx + 4; x < bx + bw - 4; x += 9)
          if (R() < 0.22) rect(ctx, x, y, 4, 5, R() < 0.5 ? 'rgba(255,60,200,.8)' : 'rgba(60,230,255,.8)');
      }
      A.glow(ctx, w * 0.3, h * 0.8, w * 0.3, '#E040FB', 0.25);
      A.glow(ctx, w * 0.8, h * 0.7, w * 0.3, '#00E5FF', 0.22);
    },
    // cozinha profissional em aço
    kitchen: function (ctx, w, h, R) {
      rect(ctx, 0, 0, w, h, '#1E2A33');
      for (var y = 0; y < h * 0.6; y += 22) for (var x = (y / 22 % 2) * 11; x < w; x += 22) rect(ctx, x + 1, y + 1, 20, 20, 'rgba(220,235,240,' + (0.08 + R() * 0.05).toFixed(3) + ')');
      A.glow(ctx, w * 0.5, h * 0.1, w * 0.45, '#FFD9A0', 0.45);
      for (var i = 0; i < 6; i++) {
        var px = w * (0.15 + i * 0.14), py = h * (0.28 + (i % 2) * 0.05), pr = h * (0.07 + R() * 0.04);
        ctx.strokeStyle = '#8A949A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, py - pr); ctx.stroke();
        ctx.fillStyle = A.rgrad(ctx, px - pr * 0.3, py - pr * 0.3, 0, pr, [[0, '#E6ECEF'], [1, '#5E686E']]);
        ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fill();
      }
      ctx.fillStyle = A.grad(ctx, 0, h * 0.62, 0, h, [[0, '#C9D1D6'], [0.15, '#8E989E'], [1, '#3A4248']]); ctx.fillRect(0, h * 0.62, w, h);
      rect(ctx, 0, h * 0.62, w, 3, 'rgba(255,255,255,.7)');
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < 30; i++) rect(ctx, R() * w, h * 0.66 + R() * h * 0.3, R() * w * 0.2, 1, 'rgba(255,255,255,.08)');
      ctx.restore();
    },
    // poço subterrâneo com escada em espiral
    silo: function (ctx, w, h, R) {
      rect(ctx, 0, 0, w, h, '#0D1512');
      A.glow(ctx, w * 0.5, h * 0.55, h * 0.7, '#7FCFA0', 0.35);
      for (var i = 14; i >= 0; i--) {
        var t = i / 14, rx = w * (0.08 + t * 0.6), ry = rx * 0.32, cy = h * (0.55 - t * 0.35);
        ctx.strokeStyle = 'rgba(' + (150 + t * 60 | 0) + ',' + (190 + t * 40 | 0) + ',170,' + (0.2 + t * 0.6).toFixed(2) + ')';
        ctx.lineWidth = 1 + t * 5; ctx.beginPath(); ctx.ellipse(w * 0.5, cy, rx, ry, 0, 0, 7); ctx.stroke();
        for (var k = 0; k < 18; k++) { var a = k / 18 * Math.PI * 2 + i * 0.3; rect(ctx, w * 0.5 + Math.cos(a) * rx, cy + Math.sin(a) * ry, 2, 10 + t * 18, 'rgba(160,200,180,' + (0.15 + t * 0.4).toFixed(2) + ')'); }
      }
    },
    // estrada à noite
    highway: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#0A0E22'], [0.5, '#3A2A5E'], [0.62, '#E0805A'], [1, '#0A0A12']], h * 0.62);
      A.stars(ctx, R, w, h, 80, h * 0.35);
      rect(ctx, 0, h * 0.6, w, h, '#0B0B12');
      for (var i = 0; i < 60; i++) rect(ctx, R() * w, h * 0.585 + R() * 6, 2, 2, 'rgba(255,' + (180 + R() * 70 | 0) + ',120,.8)');
      var vx = w * 0.5, vy = h * 0.6;
      ctx.fillStyle = '#16161F'; ctx.beginPath(); ctx.moveTo(vx - 6, vy); ctx.lineTo(vx + 6, vy); ctx.lineTo(w * 0.95, h); ctx.lineTo(w * 0.05, h); ctx.fill();
      for (i = 0; i < 8; i++) { var t0 = Math.pow(i / 8, 2), t1 = Math.pow((i + 0.5) / 8, 2); ctx.fillStyle = 'rgba(255,220,120,.85)'; ctx.beginPath(); ctx.moveTo(vx - 1 - t0 * 6, vy + (h - vy) * t0); ctx.lineTo(vx + 1 + t0 * 6, vy + (h - vy) * t0); ctx.lineTo(vx + 1 + t1 * 6, vy + (h - vy) * t1); ctx.lineTo(vx - 1 - t1 * 6, vy + (h - vy) * t1); ctx.fill(); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(255,40,60,.7)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(w * 0.3, h); ctx.lineTo(vx - 8, vy + 4); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,240,200,.6)'; ctx.beginPath(); ctx.moveTo(w * 0.72, h); ctx.lineTo(vx + 8, vy + 4); ctx.stroke();
      ctx.restore();
    },
    // dunas sob duas luas
    dunes: function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#2A1630'], [0.5, '#B0503A'], [0.8, '#F09A50'], [1, '#FFD090']]);
      [[0.7, 0.22, 0.06], [0.82, 0.3, 0.03]].forEach(function (m) { A.glow(ctx, w * m[0], h * m[1], h * m[2] * 3, '#FFE8D0', 0.35); ctx.fillStyle = '#FFF0E0'; ctx.beginPath(); ctx.arc(w * m[0], h * m[1], h * m[2], 0, 7); ctx.fill(); });
      for (var i = 0; i < 4; i++) {
        var y0 = h * (0.55 + i * 0.12);
        ctx.fillStyle = ['#C4703A', '#A85A2E', '#7E4020', '#4E2612'][i];
        ctx.beginPath(); ctx.moveTo(0, h);
        for (var x = 0; x <= w; x += w / 40) ctx.lineTo(x, y0 + Math.sin(x / w * 6 + i * 2) * h * 0.04 + Math.sin(x / w * 13 + i) * h * 0.015);
        ctx.lineTo(w, h); ctx.fill();
      }
    },
    // destaque do banner: lago ao pôr do sol com cordilheira iluminada
    'worlds': function (ctx, w, h, R) {
      var hz = h * 0.66;
      sky(ctx, w, h, [[0, '#141C46'], [0.3, '#3A2A6E'], [0.55, '#B04A8A'], [0.8, '#FF7A4A'], [1, '#FFB070']], hz);
      A.stars(ctx, R, w, h, 120, hz * 0.4);
      A.clouds(ctx, R, w, h, hz * 0.25, hz * 0.85, 26, '#FFA060', '#E56B9A', '#4A2A70');
      A.glow(ctx, w * 0.62, hz, w * 0.45, '#FF8749', 0.6);
      ctx.fillStyle = A.rgrad(ctx, w * 0.82, h * 0.16, 0, h * 0.09, [[0, '#E0E4FF'], [0.7, '#8A86B8'], [1, '#3A3660']]);
      ctx.beginPath(); ctx.arc(w * 0.82, h * 0.16, h * 0.07, 0, 7); ctx.fill();
      var far = A.ridge(R, w, { x0: w * 0.3, x1: w * 1.02, minGap: w * 0.025, maxGap: w * 0.06, rough: 220, start: 0.1,
        shape: function (t) { return 0.2 + 0.8 * Math.exp(-Math.pow((t - 0.72) / 0.12, 2)); } });
      A.ridgePath(ctx, far, hz, h * 0.42, hz + 1);
      ctx.fillStyle = A.grad(ctx, 0, hz - h * 0.42, 0, hz, [[0, '#F07AA0'], [0.35, '#7A3A7A'], [1, '#241434']]); ctx.fill();
      A.shadeFaces(ctx, far, hz, h * 0.42, hz + 1, '#FFB0A0', 0.7, 0.5, w * 0.95);
      A.ridgeLine(ctx, far, hz, h * 0.42); ctx.strokeStyle = 'rgba(255,190,200,.7)'; ctx.lineWidth = 1.5; ctx.stroke();
      var near = A.ridge(R, w, { x0: w * 0.42, x1: w * 0.75, minGap: w * 0.02, maxGap: w * 0.045, rough: 260, start: 0.05,
        shape: function (t) { return Math.exp(-Math.pow((t - 0.6) / 0.08, 2)); } });
      A.ridgePath(ctx, near, hz, h * 0.5, hz + 1);
      ctx.fillStyle = A.grad(ctx, 0, hz - h * 0.5, 0, hz, [[0, '#4A2440'], [1, '#120A1C']]); ctx.fill();
      A.shadeFaces(ctx, near, hz, h * 0.5, hz + 1, '#FF9A80', 0.85, 0.6, w);
      var lo = A.ridge(R, w, { x1: w * 0.5, minGap: w * 0.04, maxGap: w * 0.08, rough: 30, start: 0.4, shape: function (t) { return Math.max(0.1, 0.7 - t); } });
      A.ridgePath(ctx, lo, hz, h * 0.2, hz + 1); ctx.fillStyle = '#0C0814'; ctx.fill();
      A.reflect(ctx, w, h, hz, R, 3, 0.15, 0.55);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = A.grad(ctx, 0, 0, w, 0, [[0.3, 'rgba(255,150,90,0)'], [0.62, 'rgba(255,150,90,.6)'], [0.95, 'rgba(255,150,90,0)']]);
      ctx.fillRect(0, hz - 1, w, 2); ctx.restore();
    },
    'nebula-hero': function (ctx, w, h, R) {
      sky(ctx, w, h, [[0, '#080B14'], [0.5, '#1A1240'], [1, '#3A1A50']]);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      [[0.35, 0.4, 0.45, '#6845A8', 0.4], [0.55, 0.6, 0.4, '#E56B9A', 0.3], [0.25, 0.75, 0.35, '#168BFF', 0.25], [0.7, 0.3, 0.3, '#FF8749', 0.18]].forEach(function (n) {
        ctx.fillStyle = A.rgrad(ctx, w * n[0], h * n[1], 0, w * n[2], [[0, V.hexA(n[3], n[4])], [1, V.hexA(n[3], 0)]]); ctx.fillRect(0, 0, w, h);
      });
      ctx.restore();
      A.stars(ctx, R, w, h, 300, h);
      var cx = w * 0.76, cy = h * 0.55, r = h * 0.42;
      A.glow(ctx, cx, cy, r * 1.5, '#6C8CFF', 0.35);
      ctx.fillStyle = A.rgrad(ctx, cx - r * 0.4, cy + r * 0.3, 0, r * 1.4, [[0, '#9AB8FF'], [0.5, '#4E4C9A'], [1, '#100E2A']]);
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(220,200,255,' + (0.1 + i * 0.05).toFixed(2) + ')'; ctx.lineWidth = 2 + i; ctx.beginPath(); ctx.ellipse(cx, cy, r * (1.6 + i * 0.07), r * 0.28, -0.25, 0, 7); ctx.stroke(); }
      ctx.restore();
      ctx.fillStyle = A.rgrad(ctx, w * 0.5, h * 0.22, 0, h * 0.07, [[0, '#FFD6E6'], [1, '#8A3C6A']]); ctx.beginPath(); ctx.arc(w * 0.5, h * 0.22, h * 0.06, 0, 7); ctx.fill();
      ctx.fillStyle = A.rgrad(ctx, w * 0.6, h * 0.85, 0, h * 0.05, [[0, '#FFD0A0'], [1, '#7A3A20']]); ctx.beginPath(); ctx.arc(w * 0.6, h * 0.85, h * 0.04, 0, 7); ctx.fill();
    }
  };

  function url(key, w, h) {
    var id = key + '@' + w + 'x' + h;
    if (cache[id]) return cache[id];
    var c = A.canvas(w, h), ctx = c.getContext('2d'), seed = 0;
    for (var i = 0; i < key.length; i++) seed = seed * 31 + key.charCodeAt(i) | 0;
    (ART[key] || ART['nebula-hero'])(ctx, w, h, A.rng(seed));
    // vinheta leve
    ctx.fillStyle = A.rgrad(ctx, w / 2, h / 2, Math.min(w, h) * 0.4, Math.max(w, h) * 0.75, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.45)']]);
    ctx.fillRect(0, 0, w, h);
    cache[id] = c.toDataURL('image/jpeg', 0.86);
    return cache[id];
  }

  /*
   * Capas próprias: coloque em launcher/img/capas/ um arquivo JPG com o nome do campo
   * "photo" do conteúdo (ex.: the-last-of-us.jpg). O Vitra confere quais existem ao abrir
   * e usa a foto; se não houver, usa a capa ilustrada acima como reserva.
   */
  var photos = {};
  function photoPath(name) { return 'img/capas/' + name + '.jpg'; }
  function probe(names, done) {
    var left = names.length;
    if (!left) return done && done();
    names.forEach(function (n) {
      var im = new Image();
      im.onload = function () { photos[n] = true; if (--left === 0 && done) done(); };
      im.onerror = function () { photos[n] = false; if (--left === 0 && done) done(); };
      im.src = photoPath(n);
    });
  }
  function photo(c) { return c && c.photo && photos[c.photo] ? photoPath(c.photo) : null; }

  return { url: url, keys: Object.keys(ART), probe: probe, photo: photo, photoPath: photoPath, hasPhoto: function (n) { return !!photos[n]; } };
})();
