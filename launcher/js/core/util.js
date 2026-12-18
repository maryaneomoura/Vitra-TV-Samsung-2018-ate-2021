/*
 * Vitra — utilitários comuns.
 * Todo o código é ES5 para rodar no motor da TV (Chromium 56) sem etapa de build.
 */
var V = window.V = {};

V.IS_TV = typeof window.tizen !== 'undefined';
// modo leve (TV, ou ?tv=1 para testar no Mac): menos sombras e animações contínuas
V.LITE = V.IS_TV || /[?&]tv=1/.test(location.search);
// tela cheia sem a legenda do Mac (na TV, ou com ?full=1 para testes)
V.FULL = V.IS_TV || /[?&]full=1/.test(location.search);
V.W = 1920;
V.H = 1080;

V.$ = function (id) { return document.getElementById(id); };
V.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
};
V.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
V.clone = function (o) { return JSON.parse(JSON.stringify(o)); };
V.hexA = function (hex, a) {
  var n = parseInt(hex.slice(1), 16);
  return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
};
V.pad = function (n) { return n < 10 ? '0' + n : '' + n; };

/*
 * Horário de Brasília (America/Sao_Paulo). O Brasil não usa horário de verão desde 2019,
 * então o fuso é UTC-3 fixo. Calculado a partir do relógio real do aparelho, sem depender
 * dos dados de fuso do navegador (que a TV pode não ter).
 */
V.brt = function () {
  var d = new Date();
  return new Date(d.getTime() + d.getTimezoneOffset() * 60000 - 3 * 3600000);
};
V.DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
V.MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
V.hhmm = function (ts) {
  var d = ts ? new Date(ts + new Date().getTimezoneOffset() * 60000 - 3 * 3600000) : V.brt();
  return V.pad(d.getHours()) + ':' + V.pad(d.getMinutes());
};

// "1 h 12 min", "23 min", "45 s"
V.dur = function (sec) {
  sec = Math.max(0, Math.round(sec));
  var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  if (h) return h + ' h ' + (m ? m + ' min' : '');
  if (m) return m + ' min';
  return sec + ' s';
};
// "00:42:10"
V.clock = function (sec) {
  sec = Math.max(0, Math.round(sec));
  return V.pad(Math.floor(sec / 3600)) + ':' + V.pad(Math.floor(sec % 3600 / 60)) + ':' + V.pad(sec % 60);
};
V.ago = function (ts) {
  var m = Math.round((Date.now() - ts) / 60000);
  if (m < 2) return 'agora';
  if (m < 60) return 'há ' + m + ' min';
  var h = Math.round(m / 60);
  if (h < 24) return 'há ' + h + ' h';
  var d = Math.round(h / 24);
  return d === 1 ? 'ontem' : 'há ' + d + ' dias';
};

// remove acentos e caixa para a busca
V.norm = function (s) {
  return String(s).toLowerCase()
    .replace(/[áàâãä]/g, 'a').replace(/[éèêë]/g, 'e').replace(/[íìîï]/g, 'i')
    .replace(/[óòôõö]/g, 'o').replace(/[úùûü]/g, 'u').replace(/ç/g, 'c');
};
