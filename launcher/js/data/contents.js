/*
 * Vitra — conteúdos DEMONSTRATIVOS de "Continuar assistindo".
 * Nenhum serviço de streaming expõe o histórico de reprodução a apps de terceiros:
 * estes dados existem para demonstrar e simular o recurso. "progress" é sempre calculado
 * (watchedTime / duration × 100); nunca é digitado à mão.
 * "art" escolhe a capa ilustrada original gerada por código (js/art/covers.js).
 */
V.Data = V.Data || {};

(function () {
  var MIN = 60, now = Date.now(), H = 3600000;

  // minutosAtrás: usado só na primeira execução, para montar o histórico de exemplo
  V.Data.contentsSeed = [
    { id: 'tlou-s2e3', title: 'The Last of Us', platform: 'hbomax', season: 2, episode: 3, duration: 58 * MIN, watchedTime: 21 * MIN, ago: 35, status: 'paused', art: 'ruins', photo: 'the-last-of-us', destinationUrl: 'https://www.hbomax.com' },
    { id: 'fallout-s1e5', title: 'Fallout', platform: 'prime', season: 1, episode: 5, duration: 52 * MIN, watchedTime: 39 * MIN, ago: 190, status: 'paused', art: 'wasteland', photo: 'fallout', destinationUrl: 'https://www.primevideo.com' },
    { id: 'hotd-s2e4', title: 'House of the Dragon', platform: 'hbomax', season: 2, episode: 4, duration: 65 * MIN, watchedTime: 12 * MIN, ago: 1460, status: 'paused', art: 'dragonfire', photo: 'house-of-the-dragon', destinationUrl: 'https://www.hbomax.com' },
    { id: 'ruptura-s2e2', title: 'Ruptura', platform: 'appletv', season: 2, episode: 2, duration: 49 * MIN, watchedTime: 30 * MIN, ago: 2900, status: 'paused', art: 'corridor', photo: 'ruptura', destinationUrl: 'https://tv.apple.com' },
    { id: '3corpos-s1e6', title: 'O Problema dos 3 Corpos', platform: 'netflix', season: 1, episode: 6, duration: 56 * MIN, watchedTime: 44 * MIN, ago: 5800, status: 'paused', art: 'threesuns', photo: 'o-problema-dos-3-corpos', destinationUrl: 'https://www.netflix.com' }
  ].map(function (c) {
    c.lastWatchedAt = now - c.ago * 60000;
    delete c.ago;
    return c;
  });

  // Catálogo de títulos que podem ser adicionados à demonstração (ação "Adicionar conteúdo")
  V.Data.contentCatalog = [
    { id: 'arcane-s2e1', title: 'Arcane', platform: 'netflix', season: 2, episode: 1, duration: 41 * MIN, art: 'neoncity', photo: 'arcane', destinationUrl: 'https://www.netflix.com' },
    { id: 'urso-s3e1', title: 'O Urso', platform: 'disney', season: 3, episode: 1, duration: 34 * MIN, art: 'kitchen', photo: 'o-urso', destinationUrl: 'https://www.disneyplus.com' },
    { id: 'silo-s2e1', title: 'Silo', platform: 'appletv', season: 2, episode: 1, duration: 51 * MIN, art: 'silo', photo: 'silo', destinationUrl: 'https://tv.apple.com' },
    { id: 'reacher-s2e1', title: 'Reacher', platform: 'prime', season: 2, episode: 1, duration: 48 * MIN, art: 'highway', photo: 'reacher', destinationUrl: 'https://www.primevideo.com' },
    { id: 'duna-s1e1', title: 'Duna: A Profecia', platform: 'hbomax', season: 1, episode: 1, duration: 62 * MIN, art: 'dunes', photo: 'duna-a-profecia', destinationUrl: 'https://www.hbomax.com' }
  ];
})();
