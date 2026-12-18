/*
 * Vitra — estado de conexão.
 * Mostra só o que dá para saber de verdade:
 *  - se o navegador/TV está online (navigator.onLine e eventos online/offline);
 *  - se a última chamada à internet funcionou (marcada pelo serviço de clima ou pelo teste);
 *  - na TV, nome da rede e sinal do Wi-Fi, se a API tizen.systeminfo permitir.
 * No Mac não existe acesso ao Wi-Fi a partir de uma página web: isso aparece como indisponível.
 */
V.Network = (function () {
  'use strict';
  var KEY = 'network';

  function readWifi() {
    if (!V.IS_TV || !tizen.systeminfo) return;
    try {
      tizen.systeminfo.getPropertyValue('WIFI_NETWORK', function (w) {
        V.Store.update(KEY, function (s) { s.wifi = { status: w.status, ssid: w.ssid, signal: Math.round(w.signalStrength * 100) }; });
      }, function () {});
    } catch (e) {}
  }

  return {
    init: function () {
      V.Store.init(KEY, { online: navigator.onLine !== false, lastOk: null, lastFail: null, wifi: null }, false);
      window.addEventListener('online', function () { V.Store.update(KEY, function (s) { s.online = true; }); });
      window.addEventListener('offline', function () { V.Store.update(KEY, function (s) { s.online = false; }); });
      readWifi();
    },
    mark: function (ok) {
      V.Store.update(KEY, function (s) { if (ok) { s.lastOk = Date.now(); s.online = true; } else s.lastFail = Date.now(); });
    },
    // teste rápido de internet usando o próprio serviço de clima
    test: function () { readWifi(); V.Weather.refresh(); },
    state: function () { return V.Store.get(KEY); }
  };
})();
