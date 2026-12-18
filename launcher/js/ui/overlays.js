/*
 * Vitra — sobreposições: SearchOverlay, ProfileOverlay, conexão, entradas, detalhes de app,
 * detalhes de conteúdo, atalho próprio e confirmação.
 * Cada uma vira uma "camada" do gerenciador de foco: Voltar fecha e devolve o foco.
 */
V.Overlays = (function () {
  'use strict';
  var $ = V.$, I = V.Icon;

  function isOpen(el) { return el.classList.contains('on'); }
  // monta o conteúdo e numera os itens focáveis (.si)
  function paint(el, html) {
    if (html != null) el.innerHTML = html;
    var items = el.querySelectorAll('.si');
    for (var i = 0; i < items.length; i++) { items[i].setAttribute('data-z', 'ov-' + el.id); items[i].setAttribute('data-i', i); }
    var z = V.Focus.zone('ov-' + el.id);
    if (z) z.idx = Math.min(z.idx, items.length - 1);
    if (V.Focus.current() === 'ov-' + el.id) V.Focus.render();
  }
  function open(el, html, handlers, opt) {
    opt = opt || {};
    V.Focus.add({
      id: 'ov-' + el.id, type: opt.type || 'spatial', pad: opt.pad == null ? 6 : opt.pad,
      items: function () { return el.querySelectorAll('.si'); },
      ok: function (i, it) {
        var a = it.getAttribute('data-a');
        if (a === 'input') { var inp = it.querySelector('input'); if (inp) inp.focus(); return; }
        if (handlers[a]) handlers[a](it);
      },
      key: opt.key, scroll: opt.scroll, nav: {}
    });
    paint(el, html);
    if (isOpen(el)) { V.Focus.go('ov-' + el.id, opt.idx || 0); return; }
    V.Focus.open({ el: el, zone: 'ov-' + el.id, idx: opt.idx || 0, onClose: opt.onClose });
  }
  function close(el) { if (isOpen(el) && V.Focus.topLayer() && V.Focus.topLayer().el === el) V.Focus.close(); }
  function btn(a, label, icon, cls) {
    return '<button class="btn si' + (cls ? ' ' + cls : '') + '" data-a="' + a + '">' + (icon ? '<i>' + I[icon] + '</i>' : '') + label + '</button>';
  }

  // ======================= Pesquisa =======================
  var results = [];
  function searchIndex() {
    var out = [];
    V.Apps.all().forEach(function (a) {
      out.push({ g: 'Aplicativos', label: a.name, sub: a.custom ? 'Atalho web' : a.installed ? 'Aplicativo · instalado na TV' : 'Aplicativo · não instalado',
        icon: '<div class="ic" style="background:linear-gradient(150deg,' + a.bg[0] + ',' + a.bg[1] + ')"></div>', run: function () { app(a.id); } });
    });
    var seen = {};
    V.Store.get('contents').items.concat(V.Data.contentCatalog).forEach(function (c) {
      if (seen[c.id]) return; seen[c.id] = 1;
      var inList = V.Contents.has(c.id), cc = V.Contents.get(c.id);
      out.push({ g: 'Filmes e Séries', label: c.title, sub: V.UI.platformName(c.platform) + ' · ' + (inList ? (cc.status === 'completed' ? 'assistido' : Math.round(cc.progress) + '% assistido') : 'série'),
        icon: '<div class="ic"><img src="' + (V.Covers.photo(c) || V.Covers.url(c.art, 640, 400)) + '"></div>', run: function () { content(c.id); } });
    });
    V.Data.channels.forEach(function (c) {
      out.push({ g: 'Canais', label: c.name, sub: 'Canal ' + c.num + ' · demonstração', icon: '<div class="ic" style="background:' + c.color + '"></div>',
        run: function () { V.UI.toast(c.name + ' (canal ' + c.num + ') — demonstração. A grade real vem do app de TV do sistema.'); } });
    });
    V.Data.games.forEach(function (g) {
      out.push({ g: 'Jogos', label: g.name, sub: g.sub, icon: '<div class="ic" style="background:' + g.color + '"></div>', run: function () { V.Pages.runGame(g); } });
    });
    return out;
  }
  function renderResults(q) {
    var all = searchIndex(), nq = V.norm(q.trim()), groups = {}, order = ['Aplicativos', 'Filmes e Séries', 'Canais', 'Jogos'];
    results = [];
    all.forEach(function (r) {
      if (nq && V.norm(r.label + ' ' + r.sub + ' ' + r.g).indexOf(nq) < 0) return;
      (groups[r.g] = groups[r.g] || []).push(r);
    });
    var html = '';
    order.forEach(function (g) {
      var list = groups[g];
      if (!list) return;
      list = list.slice(0, nq ? 9 : 3);
      html += '<div class="sr-sec">' + (nq ? g : g + ' · sugestões') + '</div>';
      list.forEach(function (r) {
        html += '<div class="sr si" data-a="r" data-k="' + results.length + '">' + r.icon + '<div class="a">' + V.esc(r.label) + '</div><div class="b">' + V.esc(r.sub) + '</div></div>';
        results.push(r);
      });
    });
    if (!html) html = '<div class="sr-empty">Nada encontrado para “' + V.esc(q) + '”. Tente outro nome de filme, série, app, canal ou jogo.</div>';
    var body = $('srBody');
    body.innerHTML = html; body.__ty = 0; body.style.transform = '';
    paint($('ovSearch'));
  }
  function search() {
    var el = $('ovSearch');
    open(el,
      '<h2>Pesquisar</h2>' +
      '<div class="field si" data-a="input" style="margin-top:22px"><i>' + I.search + '</i><input id="srIn" type="text" autocomplete="off" placeholder="Filmes, séries, aplicativos, canais ou jogos"></div>' +
      '<div id="srRes"><div id="srBody"></div></div>',
      { r: function (it) { var r = results[+it.getAttribute('data-k')]; if (r) r.run(); } },
      { scroll: function (i) { var it = el.querySelectorAll('.si')[i]; if (it && it.classList.contains('sr')) V.UI.scrollBody($('srBody'), 700, it); else if (i === 0) { $('srBody').__ty = 0; $('srBody').style.transform = ''; } } });
    var inp = $('srIn');
    inp.addEventListener('input', function () { renderResults(inp.value); });
    renderResults('');
    setTimeout(function () { inp.focus(); }, 60);
  }

  // ======================= Perfil =======================
  function profileHTML() {
    var p = V.Store.get('profile'), s = V.Store.get('settings');
    return '<div class="pf-av" style="background:' + p.avatarColor + '">' + I.user + '</div>' +
      '<h2>Perfil</h2><div class="lead">Preferências guardadas só nesta TV/navegador.</div>' +
      '<div class="field lab si" data-a="input" style="margin-top:22px"><label>Nome do perfil</label><input id="pfName" type="text" maxlength="24" value="' + V.esc(p.name) + '"></div>' +
      '<div class="pf-row">Cor do avatar</div><div class="sws">' + V.Data.avatarColors.map(function (c) {
        return '<span class="swc si' + (c === p.avatarColor ? ' on' : '') + '" data-a="color" data-c="' + c + '" style="background:' + c + '"></span>';
      }).join('') + '</div>' +
      '<div style="margin-top:26px;font-size:0">' + btn('settings', 'Todas as configurações', 'gear') + btn('close', 'Fechar', null, 'pri') + '</div>';
  }
  function profile() {
    var el = $('ovProfile');
    open(el, profileHTML(), {
      color: function (it) { V.Store.update('profile', function (p) { p.avatarColor = it.getAttribute('data-c'); }); paint(el, profileHTML()); bindName(); },
      cont: function () { V.Store.update('settings', function (s) { s.showContinue = !s.showContinue; }); paint(el, profileHTML()); bindName(); },
      settings: function () { close(el); V.UI.show('settings', true); },
      close: function () { close(el); }
    });
    function bindName() {
      var n = $('pfName');
      n.addEventListener('input', function () { var v = n.value.trim(); V.Store.update('profile', function (p) { p.name = v || 'Usuário'; }); });
    }
    bindName();
  }

  // ======================= Conexão =======================
  function wifiHTML() {
    var n = V.Network.state(), w = n.wifi;
    var net = n.online ? 'Online' : 'Sem conexão';
    var last = n.lastOk ? 'Respondeu às ' + V.hhmm(n.lastOk) + ' (serviço de clima)' : n.lastFail ? 'Falhou às ' + V.hhmm(n.lastFail) : 'Ainda não testada';
    var wifi = w ? (w.status === 'ON' || w.ssid ? (w.ssid || 'Rede sem nome') + ' · sinal ' + w.signal + '%' : 'Wi-Fi desligado') :
      'Nome da rede e sinal não ficam disponíveis para páginas web neste aparelho.';
    return '<h2>Conexão</h2>' +
      '<div class="kv"><b>' + net + '</b>Estado informado pelo ' + (V.IS_TV ? 'sistema da TV' : 'navegador') + '</div>' +
      '<div class="kv"><b>Internet</b>' + last + '</div>' +
      '<div class="kv"><b>Wi-Fi</b>' + wifi + '</div>' +
      '<div style="position:absolute;left:52px;bottom:30px;font-size:0">' + btn('test', 'Testar agora', 'refresh') + btn('close', 'Fechar', null, 'pri') + '</div>';
  }
  function wifi() {
    var el = $('ovWifi');
    open(el, wifiHTML(), {
      test: function () { V.Network.test(); V.UI.toast('Testando a conexão…'); },
      close: function () { close(el); }
    }, { idx: 1 });
  }

  // ======================= Entradas =======================
  function inputs() {
    var el = $('ovInputs'), cur = V.Store.get('inputs').current, idx = 0;
    var html = '<h2>Entradas</h2><div class="lead">Demonstração no Mac. Na TV, este card abre as fontes da própria Samsung (HDMI, USB, TV).</div>' +
      V.Data.inputs.map(function (x, i) {
        if (x.id === cur) idx = i;
        var ic = x.id === 'usb' ? I.usb : x.id === 'tv' ? I.antenna : I.hdmi;
        return '<div class="inr si" data-a="pick" data-id="' + x.id + '"><i class="ic">' + ic + '</i><div class="a">' + x.name + '</div><div class="b">' + x.device + '</div>' +
          (x.id === cur ? '<i class="ck">' + I.check + '</i>' : '') + '</div>';
      }).join('');
    open(el, html, {
      pick: function (it) {
        var id = it.getAttribute('data-id'), x = V.Data.inputs.filter(function (i) { return i.id === id; })[0];
        V.Store.set('inputs', { current: id });
        close(el);
        V.UI.toast(x.name + ' marcada no Vitra (demonstração — a entrada da TV não foi trocada).');
      }
    }, { type: 'v', idx: idx });
  }

  // ======================= Detalhes do aplicativo =======================
  var appId = null;
  function appHTML(a) {
    var state = a.custom ? 'Atalho web criado por você' : a.installed ? 'Instalado na TV' : 'Não instalado na TV';
    var dest = V.IS_TV && a.tizenId ? 'Abre o app da TV (' + a.tizenId + ')' : a.url ? 'Destino: ' + a.url : 'Sem destino configurado';
    return '<div class="ad-tile">' + V.UI.tileHTML(a, 'x', 0).replace('class="tile"', 'class="tile" style="transform:scale(1.2);transform-origin:0 0"') + '</div>' +
      '<div class="ad-info"><h2>' + V.esc(a.name) + '</h2><div class="lead">' + state + (a.onHome ? ' · na tela inicial' : '') + '<br>' + V.esc(dest) + '</div></div>' +
      '<div class="ad-btns">' +
      btn('open', 'Abrir', 'play', 'pri') +
      btn('home', a.onHome ? 'Remover da tela inicial' : 'Adicionar à tela inicial', a.onHome ? 'close' : 'plus') +
      (a.onHome ? btn('move', 'Mover', 'move') : '') +
      (a.custom ? btn('del', 'Excluir atalho', 'trash', 'danger') :
        btn('inst', a.installed ? 'Marcar como não instalado' : 'Marcar como instalado', a.installed ? 'close' : 'check')) +
      btn('close', 'Fechar') + '</div>' +
      '<div class="cd-src">' + (a.custom ? '' : '“Instalado” veio da lista de apps lida da TV em 18/12/2026' + (V.IS_TV ? ' e é conferido ao abrir o Vitra.' : '. Marcar aqui só muda o Vitra: não instala nem remove nada.')) + '</div>';
  }
  function app(id) {
    var a = V.Apps.get(id);
    if (!a) { V.UI.toast('Aplicativo não encontrado.'); return; }
    appId = id;
    var el = $('ovApp');
    open(el, appHTML(a), {
      open: function () { V.Launcher.openApp(V.Apps.get(appId)); },
      home: function () { var x = V.Apps.get(appId); V.Apps.setHome(appId, !x.onHome); V.UI.toast(x.onHome ? x.name + ' saiu da tela inicial.' : x.name + ' entrou na tela inicial.'); },
      move: function () { close(el); V.Home.startMove(appId); },
      inst: function () { var x = V.Apps.get(appId); V.Apps.setInstalled(appId, !x.installed); },
      del: function () {
        var x = V.Apps.get(appId);
        confirm('Excluir atalho', 'O atalho “' + x.name + '” será apagado do Vitra.', 'Excluir', function () { V.Apps.remove(appId); close(el); V.UI.toast('Atalho excluído.'); });
      },
      close: function () { close(el); }
    }, { onClose: function () { appId = null; } });
  }

  // ======================= Detalhes do conteúdo =======================
  var contentId = null;
  function contentHTML(c) {
    var inList = V.Contents.has(c.id), app = V.Apps.get(c.platform), btns = '';
    if (!inList) btns = btn('addplay', 'Adicionar e assistir', 'play', 'pri') + btn('add', 'Adicionar à lista', 'plus');
    else if (c.status === 'completed') btns = btn('again', 'Assistir de novo', 'play', 'pri') + btn('remove', 'Remover', 'trash', 'danger');
    else btns = btn('play', c.watchedTime > 0 ? 'Continuar' : 'Assistir', 'play', 'pri') + btn('done', 'Marcar como concluído', 'check') + btn('remove', 'Remover da lista', 'trash', 'danger');
    btns += btn('service', 'Abrir no ' + (app ? app.name : 'serviço'), 'external') + btn('close', 'Fechar');
    var time = !inList ? 'Duração: <b>' + V.dur(c.duration) + '</b>' :
      c.status === 'completed' ? '<b>Concluído</b> ' + V.ago(c.lastWatchedAt) :
      '<b>' + V.dur(c.watchedTime) + '</b> assistidos de ' + V.dur(c.duration) + ' · faltam <b>' + V.dur(V.Contents.remaining(c)) + '</b> · ' + Math.round(c.progress) + '%';
    return '<div class="cd-cover"><img src="' + (V.Covers.photo(c) || V.Covers.url(c.art, 1280, 720)) + '" alt=""></div>' +
      '<div class="cd-info"><span class="pill" style="background:' + (app ? V.hexA(app.color, 0.85) : '') + '">' + V.esc(V.UI.platformName(c.platform)) + '</span>' +
      (inList ? '<span class="pill">' + ({ watching: 'Assistindo', paused: 'Pausado', completed: 'Assistido' })[c.status] + '</span>' : '') +
      '<h2>' + V.esc(c.title) + '</h2><div class="cd-ep">' + V.UI.epText(c, true) + '</div>' +
      (inList ? '<div class="pbar"><i style="width:' + c.progress + '%"></i></div>' : '') +
      '<div class="cd-time">' + time + '</div>' +
      (inList ? '<div class="cd-time">Último acesso: ' + V.ago(c.lastWatchedAt) + ' (' + V.hhmm(c.lastWatchedAt) + ')</div>' : '') + '</div>' +
      '<div class="cd-btns">' + btns + '</div>' +
      '<div class="cd-src">Dados demonstrativos: o progresso é calculado e salvo pelo Vitra (reprodução simulada). O ' + V.esc(V.UI.platformName(c.platform)) +
      ' não compartilha o histórico real com outros apps.</div>';
  }
  function content(id) {
    var c = V.Contents.get(id);
    if (!c) { V.UI.toast('Conteúdo não encontrado.'); return; }
    contentId = id;
    var el = $('ovContent');
    function cur() { return V.Contents.get(contentId); }
    open(el, contentHTML(c), {
      play: function () { V.Player.open(contentId); },
      addplay: function () { V.Contents.add(contentId); V.Player.open(contentId); },
      add: function () { V.Contents.add(contentId); V.UI.toast(cur().title + ' entrou em Continuar assistindo.'); },
      again: function () { V.Contents.restart(contentId); V.Player.open(contentId); },
      done: function () { V.Contents.complete(contentId); V.UI.toast(cur().title + ' concluído — movido para Assistidos.'); },
      remove: function () {
        var t = cur().title;
        confirm('Remover da lista', '“' + t + '” sai de Continuar assistindo e o progresso salvo é apagado.', 'Remover', function () {
          V.Contents.remove(contentId); close(el); V.UI.toast(t + ' removido.');
        });
      },
      service: function () {
        var x = cur(), a = V.Apps.get(x.platform);
        if (V.IS_TV && a && a.tizenId && a.installed) V.Launcher.openApp(a); else V.Launcher.openUrl(x.destinationUrl, a ? a.name : 'o serviço');
      },
      close: function () { close(el); }
    }, { type: 'h', onClose: function () { contentId = null; } });
  }

  // ======================= Atalho próprio =======================
  function form() {
    var el = $('ovForm');
    open(el, '<h2>Novo atalho</h2><div class="lead">Crie um atalho para um site. Ele aparece em Seus Aplicativos.</div>' +
      '<div class="field lab si" data-a="input"><label>Nome</label><input id="fmName" type="text" maxlength="20" placeholder="Ex.: Notícias"></div>' +
      '<div class="field lab si" data-a="input"><label>Endereço (opcional)</label><input id="fmUrl" type="text" placeholder="exemplo.com.br"></div>' +
      '<div style="margin-top:30px;font-size:0">' + btn('save', 'Salvar', 'check', 'pri') + btn('close', 'Cancelar') + '</div>', {
      save: function () {
        var n = $('fmName').value, u = $('fmUrl').value;
        if (!n.trim()) { V.UI.toast('Digite um nome para o atalho.'); V.Focus.go('ov-ovForm', 0); return; }
        V.Apps.addCustom(n, u); close(el); V.UI.toast('Atalho “' + n.trim() + '” criado.');
      },
      close: function () { close(el); }
    }, { type: 'v' });
  }

  // ======================= Confirmação =======================
  function confirm(title, text, okLabel, fn) {
    var el = $('ovConfirm');
    open(el, '<h2>' + V.esc(title) + '</h2><div class="lead">' + V.esc(text) + '</div><div class="btns">' + btn('no', 'Cancelar', null, 'pri') + btn('yes', okLabel, null, 'danger') + '</div>', {
      yes: function () { close(el); fn(); },
      no: function () { close(el); }
    }, { type: 'h' });
  }

  // janela só de leitura (sinopse do banner, créditos): texto em parágrafos e um botão OK
  function info(title, text, sub) {
    var el = $('ovConfirm');
    var paras = [].concat(text).map(function (p) { return '<p>' + p + '</p>'; }).join('');
    open(el, '<h2>' + title + '</h2>' + (sub ? '<div class="lead">' + V.esc(sub) + '</div>' : '') +
      '<div class="credits">' + paras + '</div><div class="btns">' + btn('ok', 'OK', null, 'pri') + '</div>', {
      ok: function () { close(el); }
    }, { type: 'h' });
  }

  function init() {
    V.Store.on('apps', function () { if (appId && isOpen($('ovApp'))) { var a = V.Apps.get(appId); if (a) paint($('ovApp'), appHTML(a)); else close($('ovApp')); } });
    V.Store.on('contents', function () { if (contentId && isOpen($('ovContent'))) paint($('ovContent'), contentHTML(V.Contents.get(contentId))); });
    V.Store.on('network', function () { if (isOpen($('ovWifi'))) paint($('ovWifi'), wifiHTML()); });
  }

  return { init: init, search: search, profile: profile, wifi: wifi, inputs: inputs, app: app, content: content, form: form, confirm: confirm, info: info };
})();
