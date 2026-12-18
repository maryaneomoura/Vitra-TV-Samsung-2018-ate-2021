/*
 * Vitra — abertura de destinos.
 * Na TV: abre o app nativo com tizen.application.launch (precisa do privilégio application.launch).
 * No Mac: abre o endereço web em uma nova aba. Nunca afirma que algo foi instalado ou que houve login.
 */
V.Launcher = (function () {
  'use strict';
  function toast(t) { if (V.UI) V.UI.toast(t); }

  function openUrl(url, label) {
    if (!url) { toast('Nenhum destino configurado para ' + label + '.'); return false; }
    if (V.IS_TV) {
      // o navegador da TV pode ser aberto por app control; sem isso, apenas informa
      try {
        var ctl = new tizen.ApplicationControl('http://tizen.org/appcontrol/operation/view', url);
        tizen.application.launchAppControl(ctl, null, function () {}, function () { toast('Não foi possível abrir ' + url); });
        return true;
      } catch (e) { toast('Não foi possível abrir ' + url); return false; }
    }
    var w = window.open(url, '_blank');
    toast(w ? 'Abrindo ' + label + ' em uma nova aba' : 'O navegador bloqueou a nova aba de ' + label + '.');
    return true;
  }

  /*
   * Segundo caminho: se a TV recusar o tizen.application.launch, pede ao serviço local da
   * própria TV (porta 8001) que abra o app. A resposta não pode ser lida; só o erro de rede
   * indica falha. Ideia vista em github.com/andrewallen/samsung-tv-home (sem código copiado).
   */
  function viaTvService(id, label) {
    try {
      var x = new XMLHttpRequest();
      x.open('POST', 'http://127.0.0.1:8001/api/v2/applications/' + encodeURIComponent(id));
      x.timeout = 6000;
      x.onerror = x.ontimeout = function () { toast('A TV não abriu ' + label + '. Abra pelo menu Home da Samsung.'); };
      x.send();
    } catch (e) { toast('A TV não abriu ' + label + '. Abra pelo menu Home da Samsung.'); }
  }
  function launch(id, label) {
    try {
      tizen.application.launch(id, function () {}, function () { viaTvService(id, label); });
    } catch (e) { viaTvService(id, label); }
  }

  /*
   * Telas da própria TV. Tenta cada identificador em ordem; se todos forem recusados,
   * mostra a dica. Na TV de 2017 do repositório estudado, só a barra Home
   * (org.volt.firstscreen) abriu; a Fonte é o 1º bloco dela. Precisa ser confirmado na nossa TV.
   */
  var SYSTEM = {
    sources: { label: 'as fontes da TV', ids: ['org.volt.firstscreen', 'org.tizen.SMSourceAPP'],
      fail: 'Não foi possível abrir as fontes. Aperte Source (ou Home) no controle.' }
  };
  function openSystem(key) {
    var s = SYSTEM[key];
    if (!V.IS_TV) { toast('Na TV, isto abre ' + s.label + ' (no Mac é só demonstração).'); return false; }
    var i = 0;
    (function next() {
      if (i >= s.ids.length) { toast(s.fail); return; }
      var id = s.ids[i++];
      try { tizen.application.launch(id, function () {}, function () { next(); }); }
      catch (e) { next(); }
    })();
    return true;
  }

  return {
    openUrl: openUrl,
    openSystem: openSystem,
    openApp: function (app) {
      if (!app) return false;
      if (V.IS_TV && app.tizenId) {
        if (!app.installed) { toast(app.name + ' não está instalado nesta TV.'); return false; }
        toast('Abrindo ' + app.name + '…');
        launch(app.tizenId, app.name);
        return true;
      }
      return openUrl(app.url, app.name);
    }
  };
})();
