/*
 * Vitra — regras de "Continuar assistindo".
 *
 * Modelo de cada conteúdo:
 *   id, title, image (art), platform, duration (s), watchedTime (s), progress (%, calculado),
 *   lastWatchedAt (ms), status ('watching' | 'paused' | 'completed'), destinationUrl, season, episode
 *
 * - progress = watchedTime / duration × 100 — recalculado em toda gravação, nunca digitado.
 * - A lista é ordenada por lastWatchedAt (mais recente primeiro) a cada leitura.
 * - Ao chegar a 100% o status vira 'completed' e o item sai de "Continuar assistindo"
 *   (vai para "Assistidos").
 */
V.Contents = (function () {
  'use strict';
  var KEY = 'contents';

  function calc(c) {
    c.duration = Math.max(1, +c.duration || 0);
    c.watchedTime = V.clamp(+c.watchedTime || 0, 0, c.duration);
    c.progress = Math.round(c.watchedTime / c.duration * 1000) / 10;
    c.image = c.image || c.art;
    return c;
  }
  function byRecent(a, b) { return b.lastWatchedAt - a.lastWatchedAt; }
  function items() { return V.Store.get(KEY).items; }
  function edit(id, fn) {
    V.Store.update(KEY, function (s) {
      for (var i = 0; i < s.items.length; i++) if (s.items[i].id === id) { fn(s.items[i]); calc(s.items[i]); break; }
    });
  }

  /*
   * Adaptadores para serviços externos (futuro). Cada adaptador teria:
   *   { name, available: bool, fetchHistory: function (cb) { cb(err, [conteúdos]) } }
   * Nenhum serviço de streaming oferece hoje uma API pública de histórico para apps de TV
   * de terceiros, então nenhum vem registrado. Não simulamos integrações.
   */
  var adapters = {};

  return {
    init: function () {
      V.Store.init(KEY, { items: V.Data.contentsSeed.map(function (c) { return calc(V.clone(c)); }) }, true);
      // migração: dados salvos antes ganham campos novos (ex.: photo) e o cálculo é refeito
      var known = {};
      V.Data.contentsSeed.concat(V.Data.contentCatalog).forEach(function (c) { known[c.id] = c; });
      V.Store.update(KEY, function (s) {
        s.items.forEach(function (c) { if (known[c.id] && !c.photo) c.photo = known[c.id].photo; calc(c); });
      });
    },
    calc: calc,
    // em andamento, mais recente primeiro
    continueList: function () {
      return items().filter(function (c) { return c.status !== 'completed'; }).sort(byRecent);
    },
    watchedList: function () {
      return items().filter(function (c) { return c.status === 'completed'; }).sort(byRecent);
    },
    // títulos do catálogo que ainda não estão na lista
    available: function () {
      var have = {};
      items().forEach(function (c) { have[c.id] = 1; });
      return V.Data.contentCatalog.filter(function (c) { return !have[c.id]; });
    },
    get: function (id) {
      var all = items();
      for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
      for (i = 0; i < V.Data.contentCatalog.length; i++) if (V.Data.contentCatalog[i].id === id) return calc(V.clone(V.Data.contentCatalog[i]));
      return null;
    },
    has: function (id) { return items().some(function (c) { return c.id === id; }); },
    remaining: function (c) { return Math.max(0, c.duration - c.watchedTime); },

    // ---- ações (cada uma atualiza a interface sozinha via Store) ----
    play: function (id) { edit(id, function (c) { c.status = 'watching'; c.lastWatchedAt = Date.now(); }); },
    pause: function (id) { edit(id, function (c) { if (c.status !== 'completed') c.status = 'paused'; c.lastWatchedAt = Date.now(); }); },
    // grava o ponto assistido; retorna true se concluiu
    setTime: function (id, sec) {
      var done = false;
      edit(id, function (c) {
        c.watchedTime = V.clamp(sec, 0, c.duration);
        c.lastWatchedAt = Date.now();
        if (c.watchedTime >= c.duration) { c.status = 'completed'; done = true; }
      });
      return done;
    },
    complete: function (id) { edit(id, function (c) { c.watchedTime = c.duration; c.status = 'completed'; c.lastWatchedAt = Date.now(); }); },
    restart: function (id) { edit(id, function (c) { c.watchedTime = 0; c.status = 'paused'; c.lastWatchedAt = Date.now(); }); },
    add: function (id) {
      if (this.has(id)) return;
      var src = null;
      V.Data.contentCatalog.forEach(function (c) { if (c.id === id) src = c; });
      if (!src) return;
      V.Store.update(KEY, function (s) {
        var c = V.clone(src); c.watchedTime = 0; c.status = 'paused'; c.lastWatchedAt = Date.now();
        s.items.push(calc(c));
      });
    },
    remove: function (id) {
      V.Store.update(KEY, function (s) { s.items = s.items.filter(function (c) { return c.id !== id; }); });
    },
    resetDemo: function () {
      V.Store.set(KEY, { items: V.Data.contentsSeed.map(function (c) {
        var x = calc(V.clone(c)); return x;
      }) });
    },
    registerAdapter: function (name, a) { adapters[name] = a; },
    adapters: function () { return adapters; }
  };
})();
