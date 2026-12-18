/*
 * Vitra — destaques de filmes e séries pelo TMDB (The Movie Database).
 * - Em alta na semana, em português do Brasil, com imagem de fundo.
 * - Onde assistir no Brasil (dados JustWatch, via TMDB) → o botão abre o app da TV.
 * - Guarda o resultado por 6 horas. Sem chave ou sem internet, o Vitra usa os banners de demonstração.
 * Créditos obrigatórios: "This product uses the TMDB API but is not endorsed or certified by TMDB."
 */
V.TMDB = (function () {
  'use strict';
  var KEY = 'tmdb', API = 'https://api.themoviedb.org/3', IMG = 'https://image.tmdb.org/t/p/';
  var TTL = 6 * 3600000, busy = false;

  // provedores do TMDB → apps do Vitra (pelo nome, que é mais estável que o número)
  var PROVIDERS = [
    [/netflix/i, 'netflix'], [/amazon prime|prime video/i, 'prime'], [/disney/i, 'disney'],
    [/^max$|hbo/i, 'hbomax'], [/globoplay/i, 'globoplay'], [/apple tv/i, 'appletv'],
    [/paramount/i, 'paramount'], [/pluto/i, 'pluto'], [/youtube/i, 'youtube']
  ];

  function key() { return (V.TMDB_KEY || '').replace(/\s+/g, ''); }
  function hasKey() { return key().length >= 20; }

  function get(path, cb) {
    var k = key(), bearer = k.indexOf('eyJ') === 0;
    var url = API + path + (bearer ? '' : (path.indexOf('?') >= 0 ? '&' : '?') + 'api_key=' + encodeURIComponent(k));
    var x = new XMLHttpRequest(), done = false;
    var to = setTimeout(function () { if (!done) { done = true; try { x.abort(); } catch (e) {} cb('tempo esgotado'); } }, 10000);
    x.onreadystatechange = function () {
      if (x.readyState !== 4 || done) return;
      done = true; clearTimeout(to);
      if (x.status === 401) return cb('chave recusada');
      if (x.status !== 200) return cb('erro ' + x.status);
      try { cb(null, JSON.parse(x.responseText)); } catch (e) { cb('resposta inválida'); }
    };
    x.open('GET', url, true);
    if (bearer) x.setRequestHeader('Authorization', 'Bearer ' + k);
    x.setRequestHeader('Accept', 'application/json');
    x.send();
  }

  function appFor(providers) {
    var list = (providers || []).slice().sort(function (a, b) { return a.display_priority - b.display_priority; });
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < PROVIDERS.length; j++) {
        if (PROVIDERS[j][0].test(list[i].provider_name)) {
          var app = V.Apps.get(PROVIDERS[j][1]);
          if (app) return { app: app, provider: list[i].provider_name };
        }
      }
    }
    return list.length ? { app: null, provider: list[0].provider_name } : null;
  }

  function slideFor(it, where) {
    var tv = it.media_type === 'tv', title = tv ? it.name : it.title;
    var year = ((tv ? it.first_air_date : it.release_date) || '').slice(0, 4);
    var app = where && where.app;
    return {
      id: 'tmdb-' + it.media_type + '-' + it.id, tmdb: true,
      brand: app ? app.name.toUpperCase() : 'EM ALTA', brandSub: app ? '' : 'nesta semana',
      title: V.esc(title), subtitle: [year, tv ? 'Série' : 'Filme', where ? 'no ' + where.provider : ''].filter(Boolean).join(' · '),
      overview: it.overview || '',
      cta: app ? 'Abrir ' + app.name : 'Sobre o título',
      img: IMG + 'w1280' + it.backdrop_path,
      action: app ? { type: 'open', app: app.id } : { type: 'info' }
    };
  }

  function refresh(force) {
    var cur = V.Store.get(KEY);
    if (!hasKey()) { V.Store.set(KEY, { status: 'nokey', slides: cur.slides || [], at: cur.at }); return; }
    if (busy) return;
    if (!force && cur.at && Date.now() - cur.at < TTL && cur.slides && cur.slides.length) return;
    busy = true;
    get('/trending/all/week?language=pt-BR', function (err, data) {
      if (err) { busy = false; V.Store.set(KEY, { status: 'error', error: err, slides: cur.slides || [], at: cur.at }); return; }
      var items = (data.results || []).filter(function (r) {
        return (r.media_type === 'movie' || r.media_type === 'tv') && r.backdrop_path && (r.title || r.name);
      }).slice(0, 5);
      var out = [], left = items.length;
      if (!left) { busy = false; V.Store.set(KEY, { status: 'error', error: 'sem destaques', slides: cur.slides || [], at: cur.at }); return; }
      items.forEach(function (it, i) {
        get('/' + it.media_type + '/' + it.id + '/watch/providers', function (e2, wp) {
          var br = !e2 && wp && wp.results && wp.results.BR;
          out[i] = slideFor(it, br ? appFor(br.flatrate) : null);
          if (--left === 0) {
            busy = false;
            V.Store.set(KEY, { status: 'ok', slides: out, at: Date.now() });
          }
        });
      });
    });
  }

  return {
    init: function () { V.Store.init(KEY, { status: 'nokey', slides: [], at: null }, true); },
    hasKey: hasKey,
    refresh: refresh,
    // slides prontos para o banner (vazio = usar os de demonstração)
    slides: function () {
      if (V.Store.get('settings').banners !== 'tmdb' || !hasKey()) return [];
      return V.Store.get(KEY).slides || [];
    },
    credit: 'This product uses the TMDB API but is not endorsed or certified by TMDB.'
  };
})();
