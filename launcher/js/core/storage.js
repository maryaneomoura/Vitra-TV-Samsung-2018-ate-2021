/*
 * Vitra — camada de persistência.
 * Hoje: LocalStorage (continua após recarregar, fechar o navegador ou reiniciar a TV).
 * Amanhã: troque o adaptador por um backend REST com a mesma interface (load/save/clear).
 */
V.Storage = (function () {
  'use strict';
  var PREFIX = 'vitra.v3.';

  var LocalAdapter = {
    name: 'localStorage',
    load: function (key) {
      try { var s = localStorage.getItem(PREFIX + key); return s ? JSON.parse(s) : null; } catch (e) { return null; }
    },
    save: function (key, value) {
      try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) {}
    },
    clear: function () {
      try {
        var ks = [];
        for (var i = 0; i < localStorage.length; i++) if (localStorage.key(i).indexOf(PREFIX) === 0) ks.push(localStorage.key(i));
        ks.forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
    }
  };

  /*
   * Esboço do adaptador futuro. Ainda não há backend: não é usado.
   * Exemplo de uso: V.Storage.use(V.Storage.RestAdapter('https://meu-servidor/api'))
   */
  function RestAdapter(baseUrl) {
    function req(method, key, body) {
      var x = new XMLHttpRequest();
      x.open(method, baseUrl + '/state/' + encodeURIComponent(key), false);
      x.setRequestHeader('Content-Type', 'application/json');
      x.send(body ? JSON.stringify(body) : null);
      return x.status < 300 && x.responseText ? JSON.parse(x.responseText) : null;
    }
    return {
      name: 'rest',
      load: function (k) { return req('GET', k); },
      save: function (k, v) { req('PUT', k, v); },
      clear: function () { req('DELETE', ''); }
    };
  }

  var adapter = LocalAdapter;
  return {
    load: function (k) { return adapter.load(k); },
    save: function (k, v) { adapter.save(k, v); },
    clear: function () { adapter.clear(); },
    use: function (a) { adapter = a; },
    adapterName: function () { return adapter.name; },
    RestAdapter: RestAdapter
  };
})();
