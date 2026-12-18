/*
 * Vitra — regras dos aplicativos: tela inicial, ordem, instalado/não instalado, atalhos próprios.
 */
V.Apps = (function () {
  'use strict';
  var KEY = 'apps';
  var CUSTOM_COLORS = ['#168BFF', '#6845A8', '#E56B9A', '#FF8749', '#1FB57A'];

  function list() { return V.Store.get(KEY); }
  function byOrder(a, b) { return a.order - b.order; }
  function edit(id, fn) {
    V.Store.update(KEY, function (arr) { arr.forEach(function (a) { if (a.id === id) fn(a); }); });
  }

  return {
    init: function () {
      V.Store.init(KEY, V.Data.apps, true);
      // apps novos em data/apps.js entram no fim, sem perder a organização salva
      var have = {}, cur = list(), max = 0;
      cur.forEach(function (a) { have[a.id] = 1; max = Math.max(max, a.order); });
      var add = V.Data.apps.filter(function (a) { return !have[a.id]; });
      if (add.length) V.Store.set(KEY, cur.concat(add.map(function (a, i) { var c = V.clone(a); c.order = max + 1 + i; return c; })));
      // identificadores corrigidos em data/apps.js valem também para dados já salvos
      var seed = {};
      V.Data.apps.forEach(function (a) { seed[a.id] = a; });
      V.Store.update(KEY, function (arr) {
        arr.forEach(function (a) { var d = seed[a.id]; if (d && d.tizenId && a.tizenId !== d.tizenId) { a.tizenId = d.tizenId; a.installed = true; } });
      });
    },
    all: function () { return list().slice().sort(byOrder); },
    home: function () { return list().filter(function (a) { return a.onHome; }).sort(byOrder); },
    byCat: function (cat) { return list().filter(function (a) { return a.cat === cat; }).sort(byOrder); },
    get: function (id) { var r = null; list().forEach(function (a) { if (a.id === id) r = a; }); return r; },

    setHome: function (id, on) {
      var max = 0; list().forEach(function (a) { if (a.onHome) max = Math.max(max, a.order); });
      edit(id, function (a) { a.onHome = on; if (on) a.order = max + 0.5; });
      this.normalize();
    },
    setInstalled: function (id, v) { edit(id, function (a) { a.installed = v; }); },
    // troca de posição com o vizinho na tela inicial (delta -1 ou +1)
    move: function (id, delta) {
      var h = this.home(), i = -1;
      h.forEach(function (a, k) { if (a.id === id) i = k; });
      var j = i + delta;
      if (i < 0 || j < 0 || j >= h.length) return false;
      var oi = h[i].order, oj = h[j].order;
      V.Store.update(KEY, function (arr) {
        arr.forEach(function (a) { if (a.id === h[i].id) a.order = oj; else if (a.id === h[j].id) a.order = oi; });
      });
      return true;
    },
    normalize: function () {
      V.Store.update(KEY, function (arr) {
        arr.sort(byOrder).forEach(function (a, i) { a.order = i; });
      });
    },
    // atalho próprio para um endereço web
    addCustom: function (name, url) {
      name = String(name || '').trim(); url = String(url || '').trim();
      if (!name) return null;
      if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
      var id = 'custom-' + Date.now().toString(36), n = list().length;
      var color = CUSTOM_COLORS[n % CUSTOM_COLORS.length];
      V.Store.update(KEY, function (arr) {
        arr.push({ id: id, name: name, color: color, bg: [color, '#101A35'], word: V.esc(name), wordColor: '#ffffff',
          wordSize: name.length > 10 ? 20 : 26, url: url || null, tizenId: null, installed: false, custom: true,
          onHome: true, order: 1000, cat: 'video' });
      });
      this.normalize();
      return id;
    },
    // atalho próprio: apaga; app conhecido: só tira da tela inicial
    remove: function (id) {
      var a = this.get(id);
      if (!a) return;
      if (a.custom) V.Store.update(KEY, function (arr) { return arr.filter(function (x) { return x.id !== id; }); });
      else edit(id, function (x) { x.onHome = false; });
    },
    resetOrder: function () {
      var def = {};
      V.Data.apps.forEach(function (a) { def[a.id] = a; });
      V.Store.update(KEY, function (arr) {
        arr.forEach(function (a) { if (def[a.id]) { a.order = def[a.id].order; a.onHome = def[a.id].onHome; } });
      });
      this.normalize();
    },
    /*
     * Na TV: confere quais apps estão realmente instalados (tizen.application.getAppsInfo,
     * que funcionou no teste de 18/12). No navegador do Mac não há como saber: mantém o que foi
     * lido da TV pelo SDB.
     */
    syncInstalled: function () {
      if (!V.IS_TV || !tizen.application || !tizen.application.getAppsInfo) return;
      tizen.application.getAppsInfo(function (infos) {
        var ids = {};
        infos.forEach(function (i) { ids[i.id] = i; });
        V.Store.update(KEY, function (arr) {
          arr.forEach(function (a) {
            if (!a.tizenId) return;
            a.installed = !!ids[a.tizenId];
            a.icon = ids[a.tizenId] && ids[a.tizenId].iconPath ? ids[a.tizenId].iconPath : null;
          });
        });
      }, function () {});
    }
  };
})();
