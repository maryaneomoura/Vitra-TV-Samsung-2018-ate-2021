/*
 * Vitra — ferramentas de desenho compartilhadas pelo fundo e pelas capas.
 * Toda arte é original e gerada por código (sem imagens externas).
 */
V.Art = (function () {
  'use strict';

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function grad(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  function rgrad(ctx, x, y, r0, r1, stops) {
    var g = ctx.createRadialGradient(x, y, r0, x, y, r1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  function glow(ctx, x, y, r, color, a) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rgrad(ctx, x, y, 0, r, [[0, V.hexA(color, a)], [0.35, V.hexA(color, a * 0.4)], [1, V.hexA(color, 0)]]);
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }
  function stars(ctx, R, w, h, n, maxY, size) {
    for (var i = 0; i < n; i++) {
      var y = Math.pow(R(), 1.6) * maxY, a = (0.25 + R() * 0.75) * (1 - y / maxY * 0.8);
      ctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')';
      var s = (R() < 0.04 ? 2.2 : R() < 0.3 ? 1.4 : 0.9) * (size || 1);
      ctx.fillRect(R() * w, y, s, s);
    }
  }
  // cordilheira pontiaguda: picos escolhidos + deslocamento do ponto médio entre eles
  function ridge(R, w, opt) {
    var peaks = [], x = opt.x0 || 0, x1 = opt.x1 || w;
    peaks.push([x, opt.start != null ? opt.start : 0.3 + R() * 0.3]);
    while (x < x1) {
      x += opt.minGap + R() * (opt.maxGap - opt.minGap);
      var c = opt.shape ? opt.shape(Math.min(x, x1) / w) : 1;
      var prev = peaks[peaks.length - 1][1];
      peaks.push([Math.min(x, x1), V.clamp(prev * 0.55 + (0.45 + R() * 0.55) * c * 0.45 + (R() - 0.5) * 0.25 * c, 0.05, 1)]);
    }
    var pts = [];
    for (var i = 0; i < peaks.length - 1; i++) {
      var a = peaks[i], b = peaks[i + 1], valley = Math.min(a[1], b[1]) * (0.62 + R() * 0.28);
      seg(pts, a[0], a[1], (a[0] + b[0]) / 2 + (R() - 0.5) * (b[0] - a[0]) * 0.3, valley, R, opt.rough, 5);
      seg(pts, (a[0] + b[0]) / 2, valley, b[0], b[1], R, opt.rough, 5);
    }
    pts.push(peaks[peaks.length - 1]);
    pts.peaks = peaks;
    return pts;
  }
  function seg(pts, x0, y0, x1, y1, R, rough, depth) {
    if (depth === 0) { pts.push([x0, y0]); return; }
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + (R() - 0.5) * Math.abs(x1 - x0) * rough * 0.00001;
    seg(pts, x0, y0, mx, my, R, rough, depth - 1);
    seg(pts, mx, my, x1, y1, R, rough, depth - 1);
  }
  // desenha a cordilheira: alturas 0..1 multiplicadas por amp, a partir de baseY
  function ridgePath(ctx, pts, baseY, amp, bottom) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], bottom);
    pts.forEach(function (p) { ctx.lineTo(p[0], baseY - p[1] * amp); });
    ctx.lineTo(pts[pts.length - 1][0], bottom);
    ctx.closePath();
  }
  // relevo: a face de cada pico voltada para a luz recebe cor, a outra fica na sombra
  function shadeFaces(ctx, pts, baseY, amp, bottom, litColor, litA, shadowA, lightX) {
    var pk = pts.peaks; if (!pk) return;
    ctx.save();
    ridgePath(ctx, pts, baseY, amp, bottom); ctx.clip();
    for (var i = 1; i < pk.length - 1; i++) {
      var x = pk[i][0], y = baseY - pk[i][1] * amp, xl = (pk[i - 1][0] + x) / 2, xr = (pk[i + 1][0] + x) / 2;
      var lit = x < lightX ? [xr, x] : [xl, x], dark = x < lightX ? [xl, x] : [xr, x];
      var g = ctx.createLinearGradient(0, y, 0, bottom);
      g.addColorStop(0, V.hexA(litColor, litA)); g.addColorStop(0.7, V.hexA(litColor, litA * 0.15)); g.addColorStop(1, V.hexA(litColor, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lit[0], bottom); ctx.lineTo(x + (lit[0] - x) * 0.15, bottom); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lit[0], y + (bottom - y) * 0.55); ctx.lineTo(lit[0], bottom); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(4,3,12,' + shadowA + ')';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(dark[0], bottom); ctx.lineTo(x, bottom); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  function ridgeLine(ctx, pts, baseY, amp) {
    ctx.beginPath();
    pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], baseY - p[1] * amp); else ctx.moveTo(p[0], baseY - p[1] * amp); });
  }
  // reflexo no lago: copia a faixa acima do horizonte invertida, com leve ondulação
  function reflect(ctx, w, h, hz, R, ripple, darkTop, darkBot) {
    var rh = h - hz, src = document.createElement('canvas');
    src.width = w; src.height = rh;
    src.getContext('2d').drawImage(ctx.canvas, 0, hz - rh, w, rh, 0, 0, w, rh);
    var strip = Math.max(2, Math.round(h / 270));
    for (var y = 0; y < rh; y += strip) {
      var k = y / rh, off = (R() - 0.5) * ripple * (0.2 + k * 2.2);
      ctx.drawImage(src, 0, rh - y - strip, w, strip, off, hz + y, w, strip);
    }
    ctx.fillStyle = grad(ctx, 0, hz, 0, h, [[0, 'rgba(4,6,16,' + darkTop + ')'], [1, 'rgba(2,3,10,' + darkBot + ')']]);
    ctx.fillRect(0, hz, w, rh);
    // linhas de brilho na água
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < 70; i++) {
      var yy = hz + Math.pow(R(), 1.5) * rh, len = 20 + R() * w * 0.18;
      ctx.fillStyle = 'rgba(255,220,240,' + (0.02 + R() * 0.05).toFixed(3) + ')';
      ctx.fillRect(R() * w, yy, len, 1 + (yy - hz) / rh * 1.5);
    }
    ctx.restore();
  }
  // bancos de nuvens iluminados por baixo (pôr do sol)
  function clouds(ctx, R, w, h, y0, y1, n, lit, mid, dark) {
    ctx.save();
    for (var i = 0; i < n; i++) {
      var cy = y0 + Math.pow(R(), 0.8) * (y1 - y0), cx = R() * w, cw = w * (0.08 + R() * 0.22), ch = h * (0.008 + R() * 0.022);
      var k = (cy - y0) / (y1 - y0);
      for (var j = 0; j < 7; j++) {
        var x = cx + (R() - 0.5) * cw, y = cy + (R() - 0.5) * ch * 1.4, rw = cw * (0.25 + R() * 0.45), rh = ch * (0.6 + R() * 0.8);
        var g = ctx.createLinearGradient(0, y - rh, 0, y + rh);
        g.addColorStop(0, V.hexA(dark, 0.35 + k * 0.2));
        g.addColorStop(0.55, V.hexA(mid, 0.4 + k * 0.25));
        g.addColorStop(1, V.hexA(lit, 0.55 + k * 0.35));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(x, y, rw, rh, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  return { shadeFaces: shadeFaces, clouds: clouds, rng: rng, grad: grad, rgrad: rgrad, glow: glow, stars: stars, ridge: ridge, ridgePath: ridgePath, ridgeLine: ridgeLine, reflect: reflect, canvas: canvas };
})();
