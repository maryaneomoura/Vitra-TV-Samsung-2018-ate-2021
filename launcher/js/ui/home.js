/*
 * Vitra — tela inicial: MainBanner (carrossel), WeatherCard, InputCard,
 * ApplicationsSection e ContinueWatchingSection.
 */
V.Home = (function () {
  'use strict';
  var $ = V.$, slide = 0, front = 'A', timer = null, moving = null;

  // ---------------- banner / carrossel ----------------
  // destaques do TMDB quando houver chave e estiver ligado; senão, banners de demonstração
  function slides() { var t = V.TMDB.slides(); return t.length ? t : V.Data.slides; }
  function buildDots() {
    $('heroDots').innerHTML = slides().map(function (s, i) { return '<span class="dot" data-z="hero" data-i="' + (i + 1) + '"></span>'; }).join('');
    var t = V.TMDB.slides().length;
    $('heroCredit').innerHTML = t ? 'Dados: <b>TMDB</b> · onde assistir: <b>JustWatch</b>' : '';
  }
  function setSlide(i) {
    var n = slides().length;
    slide = (i + n) % n;
    var s = slides()[slide], next = front === 'A' ? 'B' : 'A';
    var img = $('hero' + next);
    img.src = s.img || V.Covers.photo(s) || V.Covers.url(s.art, Math.round(1453 * V.UI.quality()), Math.round(379 * V.UI.quality()));
    img.className = 'hero-img on';
    $('hero' + front).className = 'hero-img';
    front = next;
    $('heroBrand').innerHTML = '<b>' + s.brand + '</b>' + (s.brandSub ? '<span>' + s.brandSub + '</span>' : '');
    $('heroTitle').innerHTML = s.title;
    $('heroSub').textContent = s.subtitle;
    $('heroCta').textContent = s.cta;
    var dots = $('heroDots').children;
    for (var k = 0; k < dots.length; k++) dots[k].className = 'dot' + (k === slide ? ' on' : '');
  }
  function heroPaused() {
    return V.Focus.current() === 'hero' || V.Focus.layerOpen() || V.Store.get('nav').view !== 'home';
  }
  function startAuto() {
    clearInterval(timer);
    var secs = V.Store.get('settings').carouselSeconds;
    if (!secs) return;
    timer = setInterval(function () { if (!heroPaused()) setSlide(slide + 1); }, secs * 1000);
  }
  function runSlide() {
    var s = slides()[slide], a = s.action;
    if (a.type === 'app') V.Overlays.app(a.app);
    else if (a.type === 'open') V.Launcher.openApp(V.Apps.get(a.app));
    else if (a.type === 'info') V.Overlays.info(s.title, s.overview || 'Sem sinopse em português.', s.subtitle);
    else if (a.type === 'content') V.Overlays.content(a.id);
  }

  // ---------------- clima ----------------
  // ícones de linha para nascer e pôr do sol (sol sobre o horizonte, seta para cima/baixo)
  var SUN_BASE = '<path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0"/><path d="M4.2 13.2l1.4.8M19.8 13.2l-1.4.8M12 9.5V11"/>';
  var SUNRISE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + SUN_BASE + '<path d="M12 2.5v4M10 4.5l2-2 2 2"/></svg>';
  var SUNSET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + SUN_BASE + '<path d="M12 2.5v4M10 4.5l2 2 2-2"/></svg>';
  function renderWeather(w) {
    var card = $('wx'), d = w.data, desc = d ? V.Weather.describe(d.code) : null;
    card.classList.toggle('loading', w.status === 'loading' && !d);
    $('wxCity').textContent = w.city || V.Data.cities[V.Store.get('settings').cityIndex].name;
    $('wxIcon').innerHTML = V.Icon.weather(desc ? desc.icon : 'cloud', d ? d.isDay : 0);
    $('wxTemp').textContent = d ? d.temp + '°' : '--°';
    $('wxDesc').textContent = desc ? desc.text : 'Carregando…';
    $('wxRange').textContent = d && d.max != null ? 'Máx. ' + d.max + '° Mín. ' + d.min + '°' : '';
    // previsão por hora (dados antigos salvos sem "hours" simplesmente não mostram a faixa)
    $('wxHours').innerHTML = (d && d.hours ? d.hours : []).map(function (h) {
      return '<div class="wh"><div class="whh">' + h.h + '</div><div class="whi">' + V.Icon.weather(V.Weather.describe(h.code).icon, h.isDay) +
        '</div><div class="wht">' + h.temp + '°</div></div>';
    }).join('');
    $('wxSun').innerHTML = d && d.sunrise ? '<span><i>' + SUNRISE + '</i>Nascer ' + d.sunrise + '</span><span><i>' + SUNSET + '</i>Pôr do sol ' + d.sunset + '</span>' : '';
    var foot = '';
    if (w.status === 'loading') foot = '<span class="spin"></span>' + (d ? 'Atualizando…' : 'Buscando o clima…');
    else if (w.status === 'ok') foot = 'Atualizado às ' + V.hhmm(w.updatedAt);
    else if (w.status === 'stale') foot = '<b>Sem conexão</b> · dados de ' + V.hhmm(w.updatedAt);
    else if (w.status === 'demo') foot = '<b>Demonstração</b> · serviço indisponível';
    $('wxFoot').innerHTML = foot;
  }

  // ---------------- entradas ----------------
  function renderInput() {
    if (V.IS_TV) {   // na TV o card é um atalho real para as fontes da própria TV
      $('inpName').textContent = 'Fontes da TV';
      $('inpDev').textContent = '';
      $('inpMain').querySelector('.dev').innerHTML = V.Icon.hdmi;
      return;
    }
    var cur = V.Store.get('inputs').current, inp = V.Data.inputs[0];
    V.Data.inputs.forEach(function (x) { if (x.id === cur) inp = x; });
    $('inpName').textContent = inp.name;
    $('inpDev').textContent = inp.device + ' · demonstração';
    $('inpMain').querySelector('.dev').innerHTML = inp.id === 'usb' ? V.Icon.usb : inp.id === 'tv' ? V.Icon.antenna : V.Icon.monitor;
  }

  // ---------------- fileiras ----------------
  function keepFocus(zoneId, row, fn) {
    var z = V.Focus.zone(zoneId), was = null;
    if (z && row.children[z.idx]) was = row.children[z.idx].getAttribute('data-id');
    fn();
    if (z && was) {
      for (var i = 0; i < row.children.length; i++) if (row.children[i].getAttribute('data-id') === was) { z.idx = i; break; }
      z.idx = Math.min(z.idx, row.children.length - 1);
    }
    if (V.Focus.current() === zoneId) V.Focus.render();
  }
  function renderApps() {
    var row = $('appsRow');
    keepFocus('apps', row, function () {
      var apps = V.Apps.home();
      row.innerHTML = apps.map(function (a, i) {
        return V.UI.tileHTML(a, 'apps', i, { cls: a.id === moving ? 'moving' : '' });
      }).join('') + V.UI.addTileHTML('apps', apps.length, 'Adicionar');
    });
  }
  function renderCont() {
    var row = $('contRow');
    keepFocus('cont', row, function () {
      var list = V.Contents.continueList();
      row.innerHTML = list.map(function (c, i) { return V.UI.cardHTML(c, 'cont', i); }).join('') +
        (V.Contents.available().length || !list.length ? V.UI.addCardHTML('cont', list.length, list.length ? 'Adicionar conteúdo' : 'Nada em andamento.<br>Adicionar conteúdo') : '');
    });
  }

  // troca o conjunto de banners (demonstração ↔ TMDB) sem perder o foco
  var lastSet = '';
  function refreshSlides() {
    var sig = slides().map(function (s) { return s.id; }).join('|');
    if (sig === lastSet) return;
    lastSet = sig; buildDots(); setSlide(0);
  }

  function init() {
    $('heroBtn').querySelector('i').innerHTML = V.Icon.play;
    $('inpHead').querySelector('i').innerHTML = V.Icon.plug;
    $('inpMain').querySelector('.chev').innerHTML = V.Icon.chevron;
    refreshSlides();

    V.Focus.add({
      id: 'hero', type: 'h', pad: 6,
      items: function () { return [$('heroBtn')].concat(Array.prototype.slice.call($('heroDots').children)); },
      enabled: function () { return V.Store.get('nav').view === 'home'; },
      nav: { L: 'side', U: 'top', D: 'apps' },
      focus: function (i) { if (i > 0 && i - 1 !== slide) setSlide(i - 1); },
      leave: startAuto,
      ok: function (i) { if (i === 0) runSlide(); else V.Focus.go('hero', 0); }
    });
    V.Focus.add({
      id: 'cards', type: 'h', pad: 6,
      items: function () { return [$('wx'), $('inp')]; },
      enabled: function () { return V.Store.get('nav').view === 'home'; },
      nav: { L: 'side', U: 'apps' },
      ok: function (i) {
        if (i === 0) { V.Weather.refresh(); V.UI.toast('Atualizando o clima de ' + V.Data.cities[V.Store.get('settings').cityIndex].name + '…'); }
        else if (V.IS_TV) V.Launcher.openSystem('sources');   // abre a barra Home da Samsung (Fonte é o 1º bloco)
        else V.Overlays.inputs();
      }
    });
    V.Focus.add({
      id: 'apps', type: 'h',
      items: function () { return $('appsRow').children; },
      enabled: function () { return V.Store.get('nav').view === 'home'; },
      scroll: function (i) { V.UI.scrollRow($('appsRow'), 1477, i); },
      nav: { L: 'side', U: { zone: 'hero', idx: 0 }, D: { zone: 'cards', idx: 'near', fallback: 'cont' } },
      ok: function (i, it) {
        if (moving) return stopMove();
        var id = it.getAttribute('data-id');
        if (id === '_add') V.UI.show('apps', true); else V.Overlays.app(id);
      },
      key: function (k, i) {
        if (!moving) return false;
        if (k === 'L' || k === 'R') { V.Apps.move(moving, k === 'L' ? -1 : 1); return true; }
        if (k === 'BACK') { stopMove(); return true; }
        if (k === 'U' || k === 'D') return true;
        return false;
      }
    });
    V.Focus.add({
      id: 'cont', type: 'h',
      items: function () { return $('contRow').children; },
      enabled: function () { return V.Store.get('nav').view === 'home' && V.Store.get('settings').showContinue; },
      scroll: function (i) { V.UI.scrollRow($('contRow'), 1477, i); },
      nav: { L: 'side', U: 'apps' },
      ok: function (i, it) {
        var id = it.getAttribute('data-id');
        if (id === '_add') V.UI.show('films', true); else V.Overlays.content(id);
      }
    });

    V.Store.on('apps', renderApps);
    V.Store.on('contents', renderCont);
    V.Store.on('weather', renderWeather);
    V.Store.on('inputs', renderInput);
    V.Store.on('settings', function (s) { renderWeather(V.Store.get('weather')); startAuto(); refreshSlides(); });
    V.Store.on('tmdb', refreshSlides);
    renderApps(); renderCont(); renderInput(); renderWeather(V.Store.get('weather'));
    startAuto();
  }

  function startMove(id) {
    moving = id;
    V.UI.show('home');
    renderApps();
    var idx = 0;
    V.Apps.home().forEach(function (a, i) { if (a.id === id) idx = i; });
    V.Focus.go('apps', idx);
    V.UI.toast('Use ← → para mover. OK ou Voltar para concluir.');
  }
  function stopMove() {
    moving = null;
    renderApps();
    V.UI.toast('Ordem dos aplicativos salva.');
  }

  return { init: init, startMove: startMove, setSlide: setSlide, slide: function () { return slide; } };
})();
