/*
 * Vitra — estado reativo.
 * Cada "fatia" (settings, apps, contents, profile…) é observável: quem se inscreve com on()
 * é avisado a cada mudança e a interface se atualiza sem recarregar a página.
 */
V.Store = (function () {
  'use strict';
  var state = {}, subs = {}, persisted = {};

  function isObj(o) { return o && typeof o === 'object' && !Array.isArray(o); }
  function merge(def, saved) {
    if (!isObj(def) || !isObj(saved)) return saved;
    var out = {};
    for (var k in def) out[k] = saved[k] !== undefined ? saved[k] : V.clone(def[k]);
    return out;
  }
  function emit(key) {
    var v = state[key];
    (subs[key] || []).forEach(function (f) { f(v); });
    (subs['*'] || []).forEach(function (f) { f(v, key); });
  }

  return {
    init: function (key, def, persist) {
      var saved = persist ? V.Storage.load(key) : null;
      state[key] = saved !== null && saved !== undefined ? merge(def, saved) : V.clone(def);
      if (persist) persisted[key] = true;
    },
    get: function (key) { return state[key]; },
    set: function (key, value) {
      state[key] = value;
      if (persisted[key]) V.Storage.save(key, value);
      emit(key);
    },
    // recebe uma cópia, altera e grava
    update: function (key, fn) {
      var c = V.clone(state[key]);
      var r = fn(c);
      this.set(key, r === undefined ? c : r);
    },
    on: function (key, fn) { (subs[key] = subs[key] || []).push(fn); },
    reset: function (key, def) { this.set(key, V.clone(def)); }
  };
})();
