/*
 * Vitra — gerenciador de foco (navegação por controle remoto e teclado).
 *
 * A tela é dividida em "zonas" (menu, banner, linha de apps…). Cada zona informa seus itens,
 * o tipo de movimento ('h' horizontal, 'v' vertical, 'grid') e para onde ir ao sair por cada lado.
 * Sobreposições (pesquisa, perfil…) abrem "camadas": Voltar fecha a camada e devolve o foco.
 * O foco nunca some: se a zona de destino estiver vazia, ele permanece onde está.
 */
V.Focus = (function () {
  'use strict';
  var zones = {}, cur = null, layers = [];
  var stage, lens, lastKey = null, onRootBack = null;

  function posOf(el) {
    var x = 0, y = 0, n = el;
    while (n && n !== stage) {
      x += n.offsetLeft; y += n.offsetTop;
      if (n.__tx) x += n.__tx;
      if (n.__ty) y += n.__ty;
      n = n.offsetParent;
    }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  function itemsOf(z) { var a = z.items(); return a ? Array.prototype.slice.call(a) : []; }
  function targetOf(z, i) {
    var it = itemsOf(z)[i];
    if (!it) return null;
    return z.target ? (z.target(it) || it) : (it.querySelector && it.querySelector('.sq')) || it;
  }
  function curEl() { var z = zones[cur]; return z ? targetOf(z, z.idx) : null; }

  function nearestIdx(z, fromEl, dir) {
    var items = itemsOf(z);
    if (!fromEl || !items.length) return 0;
    var f = posOf(fromEl), fx = f.x + f.w / 2, fy = f.y + f.h / 2;
    var best = 0, bd = 1e12;
    items.forEach(function (it, i) {
      var t = z.target ? (z.target(it) || it) : (it.querySelector('.sq') || it);
      var p = posOf(t), dx = p.x + p.w / 2 - fx, dy = p.y + p.h / 2 - fy;
      var d = (dir === 'U' || dir === 'D') ? Math.abs(dx) * 3 + Math.abs(dy) : Math.abs(dy) * 3 + Math.abs(dx);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }

  // próximo item na direção pedida, pela posição na tela (para páginas com seções)
  function spatialNext(z, i, dir) {
    var items = itemsOf(z), f = posOf(targetOf(z, i)), fx = f.x + f.w / 2, fy = f.y + f.h / 2;
    var best = -1, bs = 1e12;
    items.forEach(function (it, k) {
      if (k === i) return;
      var p = posOf(z.target ? (z.target(it) || it) : it), cx = p.x + p.w / 2, cy = p.y + p.h / 2;
      var dx = cx - fx, dy = cy - fy, main, side;
      if (dir === 'L') { main = -dx; side = Math.abs(dy); }
      if (dir === 'R') { main = dx; side = Math.abs(dy); }
      if (dir === 'U') { main = -dy; side = Math.abs(dx); }
      if (dir === 'D') { main = dy; side = Math.abs(dx); }
      if (main < 12) return;
      if ((dir === 'L' || dir === 'R') && side > Math.max(f.h, p.h) * .6) return;
      var sc = main + side * 2.2;
      if (sc < bs) { bs = sc; best = k; }
    });
    return best;
  }

  function go(id, idx, dir) {
    var z = zones[id];
    if (!z || (z.enabled && !z.enabled())) return false;
    var n = itemsOf(z).length;
    if (!n) return false;
    if (idx === 'near') idx = nearestIdx(z, curEl(), dir);
    z.idx = V.clamp(idx == null ? (z.idx || 0) : idx, 0, n - 1);
    var prev = cur;
    cur = id;
    if (prev && prev !== id && zones[prev] && zones[prev].leave) zones[prev].leave();
    if (z.enter && prev !== id) z.enter(z.idx);
    if (z.focus) z.focus(z.idx);
    render();
    return true;
  }

  function move(dir) {
    var z = zones[cur]; if (!z) return;
    var n = itemsOf(z).length, i = z.idx, j = -1, cols = z.cols || 1;
    if (z.type === 'h') { if (dir === 'L' && i > 0) j = i - 1; if (dir === 'R' && i < n - 1) j = i + 1; }
    else if (z.type === 'v') { if (dir === 'U' && i > 0) j = i - 1; if (dir === 'D' && i < n - 1) j = i + 1; }
    else if (z.type === 'spatial') j = spatialNext(z, i, dir);
    else if (z.type === 'grid') {
      var c = i % cols;
      if (dir === 'L' && c > 0) j = i - 1;
      if (dir === 'R' && c < cols - 1 && i < n - 1) j = i + 1;
      if (dir === 'U' && i - cols >= 0) j = i - cols;
      if (dir === 'D') { if (i + cols < n) j = i + cols; else if (Math.floor(i / cols) < Math.floor((n - 1) / cols)) j = n - 1; }
    }
    if (j >= 0) { z.idx = j; if (z.focus) z.focus(j); render(); return; }
    var nb = z.nav && z.nav[dir];
    if (typeof nb === 'function') nb = nb(i);
    if (typeof nb === 'string') nb = { zone: nb, idx: 'near' };
    if (!nb || !go(nb.zone, nb.idx === undefined ? 'near' : nb.idx, dir)) {
      if (nb && nb.fallback && go(nb.fallback, 'near', dir)) return;
      bump();
    }
  }

  function bump() {
    if (!lens) return;
    lens.classList.remove('bump'); void lens.offsetWidth; lens.classList.add('bump');
  }

  function render() {
    var olds = stage.querySelectorAll('.f');
    for (var i = 0; i < olds.length; i++) olds[i].classList.remove('f');
    var z = zones[cur]; if (!z) return;
    if (z.scroll) z.scroll(z.idx);
    var it = itemsOf(z)[z.idx], t = targetOf(z, z.idx);
    if (!it || !t) return;
    it.classList.add('f');
    if (z.noLens) { lens.style.opacity = 0; return; }
    lens.style.opacity = 1;
    var p = posOf(t), pad = z.pad == null ? 8 : z.pad, g = z.grow;
    if (g == null) g = it.classList.contains('tile') ? 0.03 : it.classList.contains('cc') ? 0.025 : it.classList.contains('chan') ? 0.02 : 0;
    var gw = g * p.w, gh = g * p.h, lift = z.lift || 0;
    lens.style.left = (p.x - pad - gw) + 'px';
    lens.style.top = (p.y - pad - gh + lift) + 'px';
    lens.style.width = (p.w + 2 * (pad + gw)) + 'px';
    lens.style.height = (p.h + 2 * (pad + gh)) + 'px';
    var rad = z.radius == null ? (parseFloat(getComputedStyle(t).borderTopLeftRadius) || 20) * (1 + g) + pad : z.radius;
    lens.style.borderRadius = rad + 'px';
    var key = cur + ':' + z.idx;
    if (lastKey && lastKey !== key) { lens.classList.remove('squish'); void lens.offsetWidth; lens.classList.add('squish'); }
    lastKey = key;
  }

  function open(layer) {
    // layer: { el, zone, idx, onClose }
    var fz = zones[cur], fit = fz ? itemsOf(fz)[fz.idx] : null;
    layers.push({ layer: layer, from: cur, fromIdx: fz ? fz.idx : 0, fromId: fit && fit.getAttribute ? fit.getAttribute('data-id') : null });
    layer.el.classList.add('on');
    V.$('scrim').classList.add('on');
    if (V.UI && V.UI.alignGlass) V.UI.alignGlass();
    if (!go(layer.zone, layer.idx || 0)) render();
  }
  function close() {
    var top = layers.pop(); if (!top) return;
    top.layer.el.classList.remove('on');
    if (!layers.length) V.$('scrim').classList.remove('on');
    if (top.layer.onClose) top.layer.onClose();
    // volta ao mesmo item (pelo id), mesmo que a lista tenha sido reordenada
    var idx = top.fromIdx, z = zones[top.from];
    if (z && top.fromId) itemsOf(z).forEach(function (it, k) { if (it.getAttribute('data-id') === top.fromId) idx = k; });
    if (!go(top.from, idx)) render();
  }

  return {
    init: function (stageEl, lensEl, rootBack) { stage = stageEl; lens = lensEl; onRootBack = rootBack; },
    add: function (z) { z.idx = z.idx || 0; zones[z.id] = z; },
    zone: function (id) { return zones[id]; },
    current: function () { return cur; },
    go: go,
    move: move,
    render: render,
    posOf: posOf,
    open: open,
    close: close,
    layerOpen: function () { return layers.length > 0; },
    topLayer: function () { return layers.length ? layers[layers.length - 1].layer : null; },
    ok: function () { var z = zones[cur]; if (z && z.ok) z.ok(z.idx, itemsOf(z)[z.idx]); },
    key: function (k) { var z = zones[cur]; return !!(z && z.key && z.key(k, z.idx)); },
    back: function () {
      var z = zones[cur];
      if (z && z.back && z.back() === true) return;
      if (layers.length) return close();
      if (onRootBack) onRootBack();
    },
    // clique/toque: elemento com data-z (zona) e data-i (índice)
    click: function (el) {
      var zid = el.getAttribute('data-z'), i = +el.getAttribute('data-i');
      if (go(zid, i)) { var z = zones[zid]; if (z.ok) z.ok(z.idx, itemsOf(z)[z.idx]); }
    }
  };
})();
