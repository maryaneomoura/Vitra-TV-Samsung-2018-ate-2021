/*
 * Vitra — player de REPRODUÇÃO SIMULADA.
 * Não reproduz vídeo de nenhum serviço: simula o avanço do tempo para demonstrar o
 * "Continuar assistindo". A cada segundo: atualiza watchedTime, recalcula progress,
 * grava lastWatchedAt, reordena a lista e salva. Ao sair, o ponto fica salvo; ao voltar, é recuperado.
 */
V.Player = (function () {
  'use strict';
  var $ = V.$, I = V.Icon, id = null, t = 0, playing = false, timer = null, speedIdx = 0;
  var SPEEDS = [1, 10, 60];

  function c() { return V.Contents.get(id); }
  function html() {
    var x = c();
    return '<img id="plImg" src="' + (V.Covers.photo(x) || V.Covers.url(x.art, 1280, 720)) + '" alt="">' +
      '<div id="plShade"></div>' +
      '<div id="plTop"><span id="plDemo">REPRODUÇÃO SIMULADA · DEMONSTRAÇÃO</span>' +
      '<div id="plTitle">' + V.esc(x.title) + '</div><div id="plEp">' + V.esc(V.UI.platformName(x.platform)) + (x.season ? ' · ' + V.UI.epText(x, true) : '') + '</div></div>' +
      '<div id="plBottom"><div id="plBar"><i></i></div><div id="plTimes"><b id="plNow"></b><span id="plLeft"></span></div>' +
      '<div id="plCtl">' +
      '<button class="btn round si" data-a="rw" title="Voltar 30 s"><i>' + I.back + '</i></button>' +
      '<button class="btn round si pri" data-a="pp"><i id="plPP"></i></button>' +
      '<button class="btn round si" data-a="ff" title="Avançar 30 s"><i>' + I.fwd + '</i></button>' +
      '<button class="btn si" data-a="speed"><i>' + I.speed + '</i><span id="plSpeed"></span></button>' +
      '<button class="btn si" data-a="done"><i>' + I.check + '</i>Concluir</button>' +
      '<button class="btn si" data-a="exit"><i>' + I.close + '</i>Sair e salvar</button>' +
      '</div></div>';
  }
  function update() {
    var x = c(); if (!x) return;
    $('plBar').firstChild.style.width = (t / x.duration * 100) + '%';
    $('plNow').textContent = V.clock(t) + ' / ' + V.clock(x.duration);
    $('plLeft').textContent = 'faltam ' + V.dur(x.duration - t) + ' · ' + (Math.round(t / x.duration * 1000) / 10) + '%';
    $('plPP').innerHTML = playing ? I.pause : I.play;
    $('plSpeed').textContent = 'Velocidade ' + SPEEDS[speedIdx] + '×';
    $('player').classList.toggle('playing', playing);
  }
  function save() { if (id && V.Contents.has(id)) return V.Contents.setTime(id, t); return false; }
  function setPlaying(p) {
    playing = p;
    if (p) V.Contents.play(id); else V.Contents.pause(id);
    update();
  }
  function seek(d) {
    var x = c();
    t = V.clamp(t + d, 0, x.duration);
    if (save()) return finish();
    update();
  }
  function step() {
    if (!playing || !id) return;
    t = Math.min(c().duration, t + SPEEDS[speedIdx]);
    if (save()) return finish();
    update();
  }
  function finish() {
    var title = c().title;
    stop();
    V.Focus.close();
    V.UI.toast(title + ' concluído — saiu de Continuar assistindo e foi para Assistidos.');
  }
  function stop() { clearInterval(timer); timer = null; playing = false; }
  function exit() {
    if (!id) return;
    save();
    if (c().status !== 'completed') V.Contents.pause(id);
    stop();
    V.Focus.close();
    V.UI.toast('Progresso salvo em ' + V.clock(t) + '.');
  }

  function open(cid) {
    var x = V.Contents.get(cid);
    if (!x) return;
    if (!V.Contents.has(cid)) V.Contents.add(cid);
    id = cid; x = c();
    if (x.status === 'completed') { V.Contents.restart(cid); x = c(); }
    t = x.watchedTime; speedIdx = 0;
    var el = $('player');
    el.innerHTML = html();
    var items = el.querySelectorAll('.si');
    for (var i = 0; i < items.length; i++) { items[i].setAttribute('data-z', 'player'); items[i].setAttribute('data-i', i); }
    V.Focus.open({ el: el, zone: 'player', idx: 1, onClose: function () { stop(); id = null; } });
    setPlaying(true);
    clearInterval(timer);
    timer = setInterval(step, 1000);
  }

  function init() {
    V.Focus.add({
      id: 'player', type: 'h', pad: 6,
      items: function () { return $('player').querySelectorAll('.si'); },
      ok: function (i, it) {
        var a = it.getAttribute('data-a');
        if (a === 'pp') setPlaying(!playing);
        else if (a === 'rw') seek(-30);
        else if (a === 'ff') seek(30);
        else if (a === 'speed') { speedIdx = (speedIdx + 1) % SPEEDS.length; update(); }
        else if (a === 'done') { t = c().duration; if (save()) finish(); }
        else if (a === 'exit') exit();
      },
      key: function (k) {
        if (k === 'PP') { setPlaying(!playing); return true; }
        if (k === 'PLAY') { setPlaying(true); return true; }
        if (k === 'PAUSE') { setPlaying(false); return true; }
        if (k === 'FF') { seek(30); return true; }
        if (k === 'RW') { seek(-30); return true; }
        if (k === 'STOP') { exit(); return true; }
        if (k === 'U' || k === 'D') return true;
        return false;
      },
      back: function () { exit(); return true; }
    });
  }

  return { init: init, open: open };
})();
