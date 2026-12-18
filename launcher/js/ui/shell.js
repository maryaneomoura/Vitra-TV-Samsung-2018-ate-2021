/*
 * Vitra — estrutura da tela: escala, fundo, vidro, relógio, menu lateral, troca de páginas,
 * aviso (toast) e componentes reutilizáveis (ApplicationCard, ContentCard, ProgressBar).
 */
V.UI = (function () {
  'use strict';
  var $ = V.$, stage, bg, curTheme = null, toastT = null;

  var NAV = [
    { id: 'home', label: 'Início', icon: 'home' },
    { id: 'apps', label: 'Apps', icon: 'apps' },
    { id: 'films', label: 'Filmes e Séries', icon: 'media' },
    { id: 'live', label: 'TV ao Vivo', icon: 'tv' },
    { id: 'games', label: 'Jogos', icon: 'game' },
    { id: 'music', label: 'Música', icon: 'music' },
    { id: 'settings', label: 'Configurações', icon: 'gear' }
  ];

  // ---------- escala: a composição 16:9 se adapta a qualquer resolução ----------
  function scale() {
    var h = window.innerHeight - (V.FULL ? 0 : 30);
    return Math.min(window.innerWidth / V.W, h / V.H);
  }
  function fit() {
    var s = scale();
    stage.style.transform = 'scale(' + s + ')';
    stage.style.marginTop = (-540 - (V.FULL ? 0 : 15)) + 'px';
  }

  // ---------- fundo e vidro ----------
  function blurredUrl(src) {
    var c = src, w = src.width, h = src.height;
    for (var i = 0; i < 4; i++) {
      w = Math.round(w / 2); h = Math.round(h / 2);
      var n = V.Art.canvas(w, h); n.getContext('2d').drawImage(c, 0, 0, w, h); c = n;
    }
    var up = V.Art.canvas(480, 270), x = up.getContext('2d');
    // vidro mais vivo: o que aparece atrás do painel fica um pouco mais saturado e claro
    if ('filter' in x) x.filter = 'saturate(1.45) brightness(1.1)';
    x.drawImage(c, 0, 0, 480, 270);
    return up.toDataURL('image/jpeg', 0.82);
  }
  // resolução das artes: 1× no palco 1920×1080, até 2× em telas 4K/Retina
  function quality() { return V.IS_TV ? 1 : V.clamp(scale() * (window.devicePixelRatio || 1), 1, 2); }
  // fundo: foto escolhida (img/fundos/) ou a ilustração do tema; o vidro usa a versão desfocada
  function paintBackground(theme, wall) {
    var key = theme + '|' + (wall || 'tema');
    if (key === curTheme) return;
    curTheme = key;
    var q = quality();
    function done(isPhoto) {
      stage.classList.toggle('photo-bg', !!isPhoto);
      stage.style.setProperty('--blur-img', 'url(' + blurredUrl(bg) + ')');
      alignGlass();
    }
    function scene() {
      bg.width = Math.round(V.W * q); bg.height = Math.round(V.H * q);
      V.Scene.paint(bg, theme); done(false);
    }
    if (!wall || wall === 'tema') return scene();
    var im = new Image();
    im.onload = function () {
      if (curTheme !== key) return;            // trocaram de novo enquanto carregava
      bg.width = Math.round(V.W * q); bg.height = Math.round(V.H * q);
      var c = bg.getContext('2d'), k = Math.max(bg.width / im.width, bg.height / im.height);
      var w = im.width * k, h = im.height * k;
      c.drawImage(im, (bg.width - w) / 2, (bg.height - h) / 2, w, h);
      done(true);
    };
    im.onerror = function () { if (curTheme === key) scene(); };   // foto ausente: volta à ilustração
    im.src = 'img/fundos/' + wall + '.jpg';
  }
  // alinha o fundo desfocado de cada painel de vidro com o que está atrás dele
  function alignGlass() {
    var els = stage.querySelectorAll('.glass');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.offsetParent && el.id !== 'toast') continue;
      var p = V.Focus.posOf(el);
      el.style.setProperty('--bx', -p.x + 'px');
      el.style.setProperty('--by', -p.y + 'px');
    }
  }

  // ---------- aparência a partir das configurações ----------
  function applyLook(s) {
    var t = V.clamp(s.transparency, 0, 100) / 100;
    var a1 = 0.74 - t * 0.55;
    stage.style.setProperty('--ga1', a1.toFixed(3));
    stage.style.setProperty('--ga2', Math.min(0.95, a1 + 0.1).toFixed(3));
    document.body.classList.toggle('anim-off', !s.animations);
    stage.classList.toggle('no-cont', !s.showContinue);
    paintBackground(s.theme, s.wallpaper);
  }

  // ---------- relógio (horário de Brasília, atualizado sozinho) ----------
  function tick() {
    var d = V.brt();
    $('time').textContent = V.pad(d.getHours()) + ':' + V.pad(d.getMinutes());
    $('date').textContent = V.DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + V.MESES[d.getMonth()];
  }

  // ---------- menu lateral e páginas ----------
  function renderSide() {
    var view = V.Store.get('nav').view;
    $('sideList').innerHTML = NAV.map(function (n, i) {
      return '<button class="nav' + (n.id === view ? ' sel' : '') + '" data-z="side" data-i="' + i + '"><i>' + (V.Icon.nav[n.icon] || V.Icon[n.icon]) + '</i><span>' + n.label + '</span></button>';
    }).join('');
  }
  function show(view, focusInto) {
    V.Store.set('nav', { view: view });
    var home = view === 'home';
    stage.classList.toggle('view-page', !home);
    renderSide();
    if (!home) V.Pages.render(view);
    alignGlass();
    if (focusInto) {
      if (home) V.Focus.go('apps', 0) || V.Focus.go('hero', 0);
      else V.Focus.go('page', 0) || V.Focus.go('side', NAV.map(function (n) { return n.id; }).indexOf(view));
    } else V.Focus.render();
  }

  // ---------- aviso ----------
  function toast(text) {
    $('toastTx').textContent = text;
    var t = $('toast');
    t.classList.add('on');
    alignGlass();
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 3400);
  }

  // ---------- componentes ----------
  function platformName(id) { var a = V.Apps.get(id); return a ? a.name : id; }

  // ApplicationCard
  function tileHTML(app, zone, i, opt) {
    opt = opt || {};
    // na TV: ícone oficial fornecido pelo sistema; fora dela: logotipo em SVG; senão, o nome
    var w, logo = V.Logos.svg(app.id, 'tile'), bg = V.Logos.bg(app.id) || app.bg;
    var li = V.Logos.img(app.id);
    if (li) { w = '<img class="ico" src="' + li.src + '" alt="" style="object-fit:' + li.fit + (li.pad ? ';padding:' + li.pad + 'px' : '') + '">'; if (li.bg) bg = [li.bg, li.bg]; }
    else if (V.IS_TV && app.icon) w = '<img class="ico" src="' + app.icon + '" alt="">';
    else if (logo) w = '<div class="logo logo-' + app.id + '">' + logo + '</div>';
    else w = '<div class="word' + (app.serif ? ' serif' : '') + '" style="color:' + app.wordColor + ';font-size:' + app.wordSize + 'px">' + app.word + '</div>';
    return '<div class="tile' + (opt.cls ? ' ' + opt.cls : '') + '" data-z="' + zone + '" data-i="' + i + '" data-id="' + app.id + '">' +
      '<div class="sq" style="background:linear-gradient(150deg,' + bg[0] + ',' + bg[1] + ')">' +
      (opt.star && app.onHome ? '<i class="star">' + V.Icon.star + '</i>' : '') +
      (opt.star && !app.installed && !app.custom ? '<i class="badge" title="Não instalado na TV">' + V.Icon.download + '</i>' : '') +
      (opt.star && app.custom ? '<i class="badge" title="Atalho web">' + V.Icon.external + '</i>' : '') + w + '</div>' +
      '<div class="lbl">' + V.esc(app.name) + '</div></div>';
  }
  function addTileHTML(zone, i, label) {
    return '<div class="tile add" data-z="' + zone + '" data-i="' + i + '" data-id="_add"><div class="sq"><i>' + V.Icon.plus + '</i></div><div class="lbl">' + label + '</div></div>';
  }
  // ProgressBar
  function barHTML(c) { return '<div class="bar"><i style="width:' + c.progress + '%"></i></div>'; }
  function epText(c, long) {
    if (!c.season) return '';
    return long ? 'Temporada ' + c.season + ' · Episódio ' + c.episode : 'T' + c.season + ':E' + c.episode;
  }
  // ContentCard
  function cardHTML(c, zone, i, opt) {
    opt = opt || {};
    var st = '';
    if (c.status === 'watching') st = '<div class="st live"><i>' + V.Icon.play + '</i>Assistindo</div>';
    else if (c.status === 'completed') st = '<div class="st"><i>' + V.Icon.check + '</i>Assistido</div>';
    else if (opt.catalog) st = '<div class="st"><i>' + V.Icon.plus + '</i>Novo</div>';
    else st = '<div class="st"><i>' + V.Icon.pause + '</i>' + Math.round(c.progress) + '%</div>';
    var meta = platformName(c.platform) + (c.season ? ' · ' + epText(c) : '');
    var time = opt.catalog ? V.dur(c.duration) : c.status === 'completed' ? 'Concluído ' + V.ago(c.lastWatchedAt) : 'Faltam ' + V.dur(V.Contents.remaining(c)) + ' · ' + V.ago(c.lastWatchedAt);
    var go = opt.catalog ? 'Ver detalhes' : c.status === 'completed' ? 'Assistir de novo' : 'Continuar';
    var app = V.Apps.get(c.platform);
    var lm = V.Logos.svg(c.platform, 'mark');
    var mark = lm ? '<div class="pm pm-' + c.platform + '">' + lm + '</div>' : app ? '<div class="pm" style="color:' + app.wordColor + '">' + app.word.replace(/<i class="yt"><\/i>/, '') + '</div>' : '';
    var photo = V.Covers.photo(c);
    return '<div class="cc' + (photo ? ' has-photo' : '') + '" data-z="' + zone + '" data-i="' + i + '" data-id="' + c.id + '">' +
      '<img src="' + (photo || V.Covers.url(c.art, 640, 400)) + '" alt="">' + '<div class="sh"></div>' +
      '<div class="ct t-' + c.art + '">' + V.esc(c.title) + '</div>' + mark + st +
      '<div class="go"><i>' + V.Icon.play + '</i>' + go + '</div>' +
      '<div class="tx"><div class="t">' + V.esc(c.title) + '</div><div class="m">' + V.esc(meta) + '</div><div class="m">' + time + '</div></div>' +
      (opt.catalog ? '' : barHTML(c)) + '</div>';
  }
  function addCardHTML(zone, i, label) {
    return '<div class="cc add" data-z="' + zone + '" data-i="' + i + '" data-id="_add"><i>' + V.Icon.plus + '</i>' + label + '</div>';
  }

  // rolagem horizontal de uma fileira para manter o item focado visível
  function scrollRow(row, viewW, idx) {
    var it = row.children[idx];
    if (!it) return;
    var tx = row.__tx || 0, l = it.offsetLeft, r = l + it.offsetWidth;
    if (l + tx < 14) tx = 14 - l;
    if (r + tx > viewW - 24) tx = viewW - 24 - r;
    tx = Math.min(0, tx);
    row.__tx = tx;
    row.style.transform = 'translateX(' + tx + 'px)';
  }
  // rolagem vertical de um conteúdo dentro de uma área recortada
  function scrollBody(body, clipH, it) {
    if (!it) return;
    var ty = body.__ty || 0, t = 0, n = it;
    while (n && n !== body) { t += n.offsetTop; n = n.offsetParent; }
    if (t + ty < 10) ty = 10 - t;
    if (t + it.offsetHeight + ty > clipH - 20) ty = clipH - 20 - t - it.offsetHeight;
    ty = Math.min(0, ty);
    body.__ty = ty;
    body.style.transform = 'translateY(' + ty + 'px)';
  }

  function init() {
    stage = $('stage'); bg = $('bg');
    if (V.FULL) document.body.classList.add('tv');
    if (V.LITE) document.body.classList.add('lite');
    fit();
    window.addEventListener('resize', function () { fit(); });
    $('tbSearch').innerHTML = V.Icon.search;
    $('avatar').innerHTML = V.Icon.user;
    tick();
    setInterval(tick, 1000);
    // o JavaScript fica pausado enquanto outro app está aberto: ao voltar, atualiza na hora
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { tick(); alignGlass(); } });
    renderSide();

    V.Focus.add({
      id: 'side', type: 'v', pad: 0,
      items: function () { return $('sideList').children; },
      nav: { R: function () { return V.Store.get('nav').view === 'home' ? { zone: 'hero', idx: 0 } : { zone: 'page', idx: 'near' }; } },
      ok: function (i) { show(NAV[i].id, true); }
    });
    V.Focus.add({
      id: 'top', type: 'h', pad: 6,
      items: function () { return $('topbar').children; },
      nav: {
        D: function () { return V.Store.get('nav').view === 'home' ? { zone: 'cards', idx: 0 } : { zone: 'page', idx: 'near' }; },
        L: function () { return V.Store.get('nav').view === 'home' ? { zone: 'hero', idx: 0 } : { zone: 'side', idx: 'near' }; }
      },
      ok: function (i) { [V.Overlays.search, V.Overlays.wifi, V.Overlays.profile][i](); }
    });

    V.Store.on('settings', applyLook);
    V.Store.on('profile', function (p) { $('avatar').style.background = p.avatarColor; });
    V.Store.on('network', function (n) {
      var off = !n.online || (n.lastFail && (!n.lastOk || n.lastFail > n.lastOk));
      $('tbWifi').innerHTML = off ? V.Icon.wifiOff : V.Icon.wifi;
      $('tbWifi').classList.toggle('off', !!off);
    });
  }

  return {
    NAV: NAV, quality: quality, init: init, show: show, toast: toast, alignGlass: alignGlass, applyLook: applyLook, fit: fit,
    tileHTML: tileHTML, addTileHTML: addTileHTML, cardHTML: cardHTML, addCardHTML: addCardHTML, barHTML: barHTML,
    epText: epText, platformName: platformName, scrollRow: scrollRow, scrollBody: scrollBody
  };
})();
