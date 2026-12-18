/*
 * Vitra — inicialização (App) e controle remoto/teclado.
 */
(function () {
  'use strict';
  var $ = V.$;

  // estado
  V.Store.init('settings', V.Data.settingsDefaults, true);
  // "Continuar assistindo" saiu da tela inicial: desliga também em configurações já salvas
  if (!V.Store.get('settings').contRemoved) V.Store.update('settings', function (s) { s.showContinue = false; s.contRemoved = true; });
  V.Store.init('profile', V.Data.profileDefaults, true);
  V.Store.init('nav', { view: 'home' }, true);
  V.Store.init('inputs', { current: 'hdmi1' }, true);
  V.Apps.init();
  V.Contents.init();
  V.Network.init();
  V.Weather.init();
  V.TMDB.init();

  // interface
  V.Focus.init($('stage'), $('lens'), function () {
    // Voltar sem camada aberta: página → Início; Início → menu lateral
    if (V.Store.get('nav').view !== 'home') { V.UI.show('home'); V.Focus.go('side', 0); return; }
    if (V.Focus.current() !== 'side') V.Focus.go('side', 0);
  });
  V.UI.init();
  V.Home.init();
  V.Overlays.init();
  V.Player.init();
  V.Pages.init();
  V.UI.applyLook(V.Store.get('settings'));
  V.Store.set('profile', V.Store.get('profile'));
  V.Store.set('network', V.Store.get('network'));

  var view = V.Store.get('nav').view;
  V.UI.show(view);
  if (view === 'home') V.Focus.go('apps', 0); else V.Focus.go('page', 0);

  // capas próprias em img/capas/ (se existirem, substituem as ilustradas)
  var names = {};
  V.Data.contentsSeed.concat(V.Data.contentCatalog, V.Data.slides).forEach(function (c) { if (c.photo) names[c.photo] = 1; });
  V.Covers.probe(Object.keys(names), function () {
    V.Store.set('contents', V.Store.get('contents'));
    V.Home.setSlide(V.Home.slide());
  });

  V.Weather.start();
  V.TMDB.refresh();
  V.Apps.syncInstalled();

  // de volta de outro app (Netflix, YouTube…): clima, apps instalados e conexão em dia
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    V.Apps.syncInstalled();
    V.TMDB.refresh();
    V.Network.test();   // relê o Wi-Fi e atualiza o clima
  });

  // ---------- teclas ----------
  var K = { 37: 'L', 38: 'U', 39: 'R', 40: 'D', 13: 'OK', 10009: 'BACK', 27: 'BACK', 8: 'BACK',
    415: 'PLAY', 19: 'PAUSE', 10252: 'PP', 32: 'PP', 413: 'STOP', 417: 'FF', 412: 'RW',
    403: 'RED', 404: 'GREEN', 405: 'YELLOW', 406: 'BLUE', 427: 'CHUP', 428: 'CHDN' };
  if (V.IS_TV && tizen.tvinputdevice) {
    ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'MediaFastForward', 'MediaRewind',
     'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue', 'ChannelUp', 'ChannelDown'].forEach(function (k) {
      try { tizen.tvinputdevice.registerKey(k); } catch (e) {}
    });
  }

  document.addEventListener('keydown', function (e) {
    var a = document.activeElement, code = e.keyCode;
    // digitando num campo: só as teclas de saída são tratadas
    if (a && a.tagName === 'INPUT') {
      if (code === 40 || code === 13 || code === 65376) { a.blur(); V.Focus.move('D'); e.preventDefault(); }
      else if (code === 38) { a.blur(); V.Focus.move('U'); e.preventDefault(); }
      else if (code === 27 || code === 10009 || code === 65385) { a.blur(); e.preventDefault(); }
      return;
    }
    var k = K[code];
    if (!k) return;
    e.preventDefault();
    if (V.Focus.key(k)) return;
    if (k === 'L' || k === 'R' || k === 'U' || k === 'D') V.Focus.move(k);
    else if (k === 'OK') V.Focus.ok();
    else if (k === 'BACK') V.Focus.back();
    else if ((k === 'CHUP' || k === 'CHDN') && V.Store.get('nav').view === 'home') V.Home.setSlide(V.Home.slide() + (k === 'CHUP' ? 1 : -1));
    else if (k === 'YELLOW' && V.Focus.current() === 'apps') V.Focus.ok();
    else if (k === 'BLUE') V.UI.show('settings', true);
  });

  // clique / toque
  $('stage').addEventListener('click', function (e) {
    var n = e.target;
    while (n && n !== this && !n.getAttribute('data-z')) n = n.parentNode;
    if (n && n !== this) { e.preventDefault(); V.Focus.click(n); }
  });
  window.addEventListener('resize', function () { V.UI.alignGlass(); V.Focus.render(); });
})();
