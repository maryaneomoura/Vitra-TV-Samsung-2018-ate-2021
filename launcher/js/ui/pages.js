/*
 * Vitra — páginas abertas pelo menu lateral: Apps, Filmes e Séries, TV ao Vivo, Jogos, Música
 * e Configurações (SettingsPage). Todas usam o mesmo painel de vidro e a navegação espacial.
 */
V.Pages = (function () {
  'use strict';
  var $ = V.$, I = V.Icon, acts = [], keys = [], current = null;

  function item(html, act, key) {
    var i = acts.length;
    acts.push(act); keys.push(key || '');
    return html.replace('data-z="P"', 'data-z="page"').replace('data-i="P"', 'data-i="' + i + '"').replace(/^<(\w+) class="/, '<$1 class="pi ');
  }

  // ---------------- Apps ----------------
  function appsPage() {
    var all = V.Apps.all(), home = all.filter(function (a) { return a.onHome; }), other = all.filter(function (a) { return !a.onHome; });
    function tiles(list) { return '<div class="wrap">' + list.map(function (a) { return item(V.UI.tileHTML(a, 'P', 'P', { star: true }), function () { V.Overlays.app(a.id); }, a.id); }).join(''); }
    return {
      title: 'Apps', sub: all.length + ' aplicativos · ★ = na tela inicial · OK para opções',
      html: '<div class="sec">Na tela inicial</div>' + tiles(home) + item(V.UI.addTileHTML('P', 'P', 'Novo atalho'), V.Overlays.form, '_new') + '</div>' +
        (other.length ? '<div class="sec">Outros aplicativos</div>' + tiles(other) + '</div>' : '')
    };
  }

  // ---------------- Filmes e Séries ----------------
  function filmsPage() {
    var cont = V.Contents.continueList(), avail = V.Contents.available(), done = V.Contents.watchedList(), h = '';
    function cards(list, opt) { return '<div class="wrap">' + list.map(function (c) { return item(V.UI.cardHTML(c, 'P', 'P', opt), function () { V.Overlays.content(c.id); }, c.id); }).join('') + '</div>'; }
    h += '<div class="note"><i>' + I.info + '</i>Conteúdos demonstrativos. Netflix, Prime Video, HBO Max e os outros serviços não compartilham o histórico de reprodução com outros apps: aqui o progresso vem da reprodução simulada do Vitra.</div>';
    h += '<div class="sec">Continuar assistindo · ' + cont.length + '</div>' + (cont.length ? cards(cont) : '<div class="sec" style="font-weight:400">Nada em andamento.</div>');
    if (avail.length) h += '<div class="sec">Adicionar à demonstração</div>' + cards(avail.map(V.Contents.calc), { catalog: true });
    if (done.length) h += '<div class="sec">Assistidos · ' + done.length + '</div>' + cards(done);
    return { title: 'Filmes e Séries', sub: cont.length + ' em andamento · ' + done.length + ' assistidos', html: h };
  }

  // ---------------- TV ao Vivo ----------------
  function livePage() {
    var h = '<div class="note"><i>' + I.info + '</i>Grade demonstrativa. Para assistir à TV aberta, use a entrada “TV” (antena) da própria TV.</div><div class="wrap">';
    V.Data.channels.forEach(function (c) {
      h += item('<div class="chan" data-z="P" data-i="P"><div class="glow" style="background:radial-gradient(' + c.color + ',transparent 70%)"></div><div class="num">Canal ' + c.num + '</div><div class="nm">' + c.name + '</div><div class="sub">Demonstração</div></div>',
        function () { V.UI.toast(c.name + ' (canal ' + c.num + ') — demonstração. Nenhum canal foi sintonizado.'); }, c.id);
    });
    return { title: 'TV ao Vivo', sub: V.Data.channels.length + ' canais de demonstração', html: h + '</div>' };
  }

  // ---------------- Jogos ----------------
  function runGame(g) {
    if (g.action.type === 'input') V.Overlays.inputs();
    else V.UI.toast(g.action.text);
  }
  function gamesPage() {
    var h = '<div class="wrap">';
    V.Data.games.forEach(function (g) {
      h += item('<div class="chan game" data-z="P" data-i="P"><div class="glow" style="background:radial-gradient(' + g.color + ',transparent 70%)"></div><div class="num">Jogos</div><div class="nm">' + g.name + '</div><div class="sub">' + g.sub + '</div></div>',
        function () { runGame(g); }, g.id);
    });
    return { title: 'Jogos', sub: 'Console e jogos', html: h + '</div>' };
  }

  // ---------------- Música ----------------
  function musicPage() {
    var list = V.Apps.byCat('music');
    return { title: 'Música', sub: list.length + ' aplicativos de música',
      html: '<div class="wrap">' + list.map(function (a) { return item(V.UI.tileHTML(a, 'P', 'P', { star: true }), function () { V.Overlays.app(a.id); }, a.id); }).join('') + '</div>' };
  }

  // ---------------- Configurações ----------------
  var SETS = [
    { k: 'theme', label: 'Tema visual', type: 'cycle', opts: function () { return V.Data.themes.map(function (t) { return t.id; }); },
      show: function (v) { return V.Data.themes.filter(function (t) { return t.id === v; })[0].name; } },
    { k: 'wallpaper', label: 'Papel de parede', type: 'cycle', opts: function () { return V.Data.wallpapers.map(function (w) { return w.id; }); },
      show: function (v) { var w = V.Data.wallpapers.filter(function (x) { return x.id === v; })[0]; return w ? w.name : 'Ilustração do tema'; } },
    { k: 'banners', label: 'Banners da tela inicial', type: 'cycle', opts: function () { return ['tmdb', 'demo']; },
      show: function (v) { return v === 'tmdb' ? (V.TMDB.hasKey() ? 'Destaques do TMDB' : 'Destaques do TMDB (falta a chave)') : 'Demonstração'; } },
    { k: '_tmdbkey', label: 'Chave do TMDB', type: 'action', value: function () { var t = V.Store.get('tmdb'); return !V.TMDB.hasKey() ? 'Não configurada' : t.error === 'chave recusada' ? 'Recusada pelo TMDB' : t.status === 'ok' ? 'Funcionando' : 'Configurada'; },
      act: function () {
        V.Overlays.info('Chave do TMDB', [
          V.TMDB.hasKey() ? 'A chave está configurada. Os destaques são atualizados a cada 6 horas.' : 'Ainda não há chave. Sem ela, os banners de demonstração continuam.',
          'Para configurar: gere a chave em <b>themoviedb.org → Configurações → API</b>, cole no arquivo <b>js/tmdb-chave.js</b> do Vitra e reinstale o app.'
        ]);
      } },
    { k: '_credits', label: 'Créditos e fontes de dados', type: 'action', value: 'Ver',
      act: function () {
        V.Overlays.info('Créditos', [
          '<b>Filmes e séries:</b> TMDB — ' + V.TMDB.credit,
          '<b>Onde assistir:</b> dados da JustWatch, fornecidos pelo TMDB.',
          '<b>Clima:</b> Open-Meteo.',
          'Logotipos e marcas pertencem aos seus donos; usados aqui só para identificação, em uso pessoal.'
        ]);
      } },
    { k: 'transparency', label: 'Intensidade da transparência', type: 'range', min: 0, max: 100, step: 10 },
    { k: 'animations', label: 'Animações', type: 'bool' },
    { k: 'carouselSeconds', label: 'Velocidade do carrossel', type: 'cycle', opts: function () { return [0, 5, 8, 12, 20]; },
      show: function (v) { return v ? 'Troca a cada ' + v + ' s' : 'Desligado'; } },
    { k: 'cityIndex', label: 'Cidade do clima', type: 'cycle', opts: function () { return V.Data.cities.map(function (c, i) { return i; }); },
      show: function (v) { var c = V.Data.cities[v]; return c.name + ', ' + c.uf; } },
    { k: '_apps', label: 'Organização dos aplicativos', type: 'action', value: 'Abrir Apps', act: function () { V.UI.show('apps', true); } },
    { k: '_order', label: 'Restaurar ordem padrão dos aplicativos', type: 'action', value: 'Restaurar',
      act: function () { V.Overlays.confirm('Restaurar ordem', 'Os aplicativos voltam à ordem e à seleção originais da tela inicial.', 'Restaurar', function () { V.Apps.resetOrder(); V.UI.toast('Ordem padrão restaurada.'); }); } },
    { k: '_profile', label: 'Preferências de perfil', type: 'action', value: 'Abrir perfil', act: function () { V.Overlays.profile(); } },
    { k: '_demo', label: 'Restaurar dados demonstrativos', small: 'Continuar assistindo de exemplo', type: 'action', value: 'Restaurar',
      act: function () { V.Overlays.confirm('Restaurar demonstração', 'A lista Continuar assistindo volta aos 5 títulos de exemplo; o progresso simulado atual é descartado.', 'Restaurar', function () { V.Contents.resetDemo(); V.UI.toast('Dados demonstrativos restaurados.'); }); } },
    { k: '_wipe', label: 'Apagar todos os dados locais do Vitra', type: 'action', value: 'Apagar', danger: true,
      act: function () { V.Overlays.confirm('Apagar dados locais', 'Configurações, perfil, organização dos apps e progresso salvos neste aparelho serão apagados. O Vitra recomeça do padrão.', 'Apagar tudo', function () { V.Storage.clear(); location.reload(); }); } }
  ];
  function setValue(s, k) {
    var v = V.Store.get('settings')[s.k];
    if (s.type === 'bool') return (v ? 'Ativado' : 'Desativado') + '<span class="tog' + (v ? ' on' : '') + '"></span>';
    if (s.type === 'range') return '<span class="sl"><i style="width:' + v + '%"></i></span>' + v + '%<i class="arr">' + I.chevron + '</i>';
    if (s.type === 'cycle') {
      var extra = s.k === 'theme' ? '<span class="sw on" style="background:' + V.Scene.themes[v].sky[4][1] + '"></span>' :
        s.k === 'wallpaper' && v !== 'tema' ? '<span class="wp" style="background-image:url(img/fundos/' + v + '.jpg)"></span>' : '';
      return '<i class="arr">' + I.left + '</i>' + s.show(v) + extra + '<i class="arr">' + I.chevron + '</i>';
    }
    return (typeof s.value === 'function' ? s.value() : s.value) + '<i class="arr">' + I.chevron + '</i>';
  }
  function adjust(s, dir) {
    V.Store.update('settings', function (st) {
      if (s.type === 'bool') st[s.k] = !st[s.k];
      else if (s.type === 'range') st[s.k] = V.clamp(st[s.k] + dir * s.step, s.min, s.max);
      else if (s.type === 'cycle') {
        var o = s.opts(), i = o.indexOf(st[s.k]);
        st[s.k] = o[(i + dir + o.length) % o.length];
      }
    });
    if (s.k === 'cityIndex') V.Weather.refresh();
  }
  function settingsPage() {
    var h = '';
    SETS.forEach(function (s) {
      h += item('<div class="set' + (s.danger ? ' danger' : '') + '" data-z="P" data-i="P"><span class="k">' + s.label + (s.small ? '<small>' + s.small + '</small>' : '') + '</span><span class="v">' + setValue(s) + '</span></div>',
        function () { if (s.type === 'action') s.act(); else adjust(s, 1); }, s.k);
    });
    h += '<div class="note" style="margin-top:20px"><i>' + I.info + '</i>Tudo é salvo neste aparelho (' + V.Storage.adapterName() + '). O clima usa o serviço gratuito Open-Meteo, que recebe só as coordenadas da cidade escolhida.</div>';
    return { title: 'Configurações', sub: 'Use ← → para ajustar · OK para alternar', html: h };
  }

  var PAGES = { apps: appsPage, films: filmsPage, live: livePage, games: gamesPage, music: musicPage, settings: settingsPage };

  function render(view) {
    view = view || current;
    if (!PAGES[view]) return;
    var z = V.Focus.zone('page'), was = null, body = $('pgBody');
    if (z && view === current && keys[z.idx] != null) was = keys[z.idx];
    var keepScroll = view === current;
    acts = []; keys = [];
    var p = PAGES[view]();
    current = view;
    $('pgTitle').textContent = p.title;
    $('pgSub').textContent = p.sub;
    body.innerHTML = p.html;
    if (!keepScroll) { body.__ty = 0; body.style.transform = ''; if (z) z.idx = 0; }
    if (z && was) { var k = keys.indexOf(was); if (k >= 0) z.idx = k; z.idx = Math.min(z.idx, acts.length - 1); }
    if (V.Focus.current() === 'page') V.Focus.render();
  }

  function init() {
    V.Focus.add({
      id: 'page', type: 'spatial',
      items: function () { return $('pgBody').querySelectorAll('.pi'); },
      enabled: function () { return V.Store.get('nav').view !== 'home'; },
      scroll: function (i) { V.UI.scrollBody($('pgBody'), 750, $('pgBody').querySelectorAll('.pi')[i]); },
      nav: { L: 'side', U: 'top' },
      ok: function (i) { if (acts[i]) acts[i](); },
      key: function (k, i) {
        if (current !== 'settings' || (k !== 'L' && k !== 'R')) return false;
        var s = SETS.filter(function (x) { return x.k === keys[i]; })[0];
        if (!s || s.type === 'action') return false;
        adjust(s, k === 'L' ? -1 : 1);
        return true;
      }
    });
    ['apps', 'contents', 'settings', 'profile'].forEach(function (k) {
      V.Store.on(k, function () { if (V.Store.get('nav').view !== 'home') render(); });
    });
  }

  return { init: init, render: render, runGame: runGame };
})();
