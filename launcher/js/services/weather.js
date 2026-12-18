/*
 * Vitra — serviço de clima.
 * Fonte: Open-Meteo (gratuito, sem chave). Só as coordenadas da cidade escolhida são enviadas.
 * Estados: 'loading' | 'ok' | 'stale' (sem conexão, mostrando a última leitura) | 'demo' (dados de exemplo).
 * Nunca mostra número fixo como se fosse atual: o modo demonstração aparece identificado no card.
 */
V.Weather = (function () {
  'use strict';
  var KEY = 'weather', timer = null;

  var CODES = [
    [[0], 'Céu Limpo', 'clear'],
    [[1], 'Poucas Nuvens', 'partly'],
    [[2], 'Parcialmente Nublado', 'partly'],
    [[3], 'Nublado', 'cloud'],
    [[45, 48], 'Neblina', 'fog'],
    [[51, 53, 55, 56, 57], 'Garoa', 'rain'],
    [[61, 63, 65, 66, 67], 'Chuva', 'rain'],
    [[71, 73, 75, 77, 85, 86], 'Neve', 'snow'],
    [[80, 81, 82], 'Pancadas de Chuva', 'rain'],
    [[95, 96, 99], 'Trovoada', 'storm']
  ];
  function describe(code) {
    for (var i = 0; i < CODES.length; i++) if (CODES[i][0].indexOf(code) >= 0) return { text: CODES[i][1], icon: CODES[i][2] };
    return { text: 'Indisponível', icon: 'cloud' };
  }
  function city() { return V.Data.cities[V.Store.get('settings').cityIndex] || V.Data.cities[0]; }

  function fetchNow(c, cb) {
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + c.lat + '&longitude=' + c.lon +
      '&current=temperature_2m,weather_code,is_day' +
      '&hourly=temperature_2m,weather_code,is_day' +
      '&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset' +
      '&forecast_days=2&timezone=America%2FSao_Paulo';
    var x = new XMLHttpRequest(), done = false;
    var to = setTimeout(function () { if (!done) { done = true; try { x.abort(); } catch (e) {} cb('timeout'); } }, 9000);
    x.onreadystatechange = function () {
      if (x.readyState !== 4 || done) return;
      done = true; clearTimeout(to);
      try {
        var j = JSON.parse(x.responseText), cur = j.current;
        if (x.status !== 200 || !cur) throw 0;
        cb(null, parse(j));
      } catch (e) { cb('erro ' + x.status); }
    };
    x.open('GET', url, true);
    x.send();
  }

  // próximas 6 horas (a partir da hora seguinte), máxima/mínima do dia e nascer/pôr do sol
  function parse(j) {
    var cur = j.current, h = j.hourly || {}, dl = j.daily || {}, hours = [];
    var now = (cur.time || '').slice(0, 13);            // "2026-12-18T16"
    var t = h.time || [], start = 0;
    for (var i = 0; i < t.length; i++) if (t[i].slice(0, 13) === now) { start = i + 1; break; }
    for (var k = start; k < t.length && hours.length < 6; k++) {
      hours.push({ h: parseInt(t[k].slice(11, 13), 10) + 'h', temp: Math.round(h.temperature_2m[k]), code: h.weather_code[k], isDay: h.is_day[k] });
    }
    function hm(s) { return s ? s.slice(11, 16) : '--:--'; }
    return {
      temp: Math.round(cur.temperature_2m), code: cur.weather_code, isDay: cur.is_day,
      max: dl.temperature_2m_max ? Math.round(dl.temperature_2m_max[0]) : null,
      min: dl.temperature_2m_min ? Math.round(dl.temperature_2m_min[0]) : null,
      sunrise: hm(dl.sunrise && dl.sunrise[0]), sunset: hm(dl.sunset && dl.sunset[0]),
      hours: hours
    };
  }

  function refresh() {
    var c = city(), prev = V.Store.get(KEY);
    V.Store.set(KEY, { status: 'loading', city: c.name, data: prev && prev.city === c.name ? prev.data : null, updatedAt: prev && prev.updatedAt });
    fetchNow(c, function (err, d) {
      if (!err) {
        if (V.Network) V.Network.mark(true);
        V.Store.set(KEY, { status: 'ok', city: c.name, data: d, updatedAt: Date.now() });
        return;
      }
      if (V.Network) V.Network.mark(false);
      var p = V.Store.get(KEY);
      if (p.data && p.updatedAt && Date.now() - p.updatedAt < 6 * 3600000) {
        V.Store.set(KEY, { status: 'stale', city: c.name, data: p.data, updatedAt: p.updatedAt, error: err });
      } else {
        V.Store.set(KEY, { status: 'demo', city: c.name, data: V.clone(V.Data.weatherDemo), updatedAt: null, error: err });
      }
    });
  }

  return {
    init: function () { V.Store.init(KEY, { status: 'loading', city: '', data: null, updatedAt: null }, true); },
    describe: describe,
    refresh: refresh,
    start: function () {
      refresh();
      clearInterval(timer);
      timer = setInterval(refresh, Math.max(5, V.Store.get('settings').weatherMinutes) * 60000);
    }
  };
})();
