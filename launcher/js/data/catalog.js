/*
 * Vitra — banner, canais e jogos (DEMONSTRATIVOS).
 */
V.Data = V.Data || {};

// Slides do banner. "action": { type: 'app', app } abre o app; { type: 'content', id } abre o conteúdo.
V.Data.slides = [
  { id: 's1', brand: 'SAMSUNG', brandSub: 'TV Plus', title: 'Descubra<br>novos mundos', subtitle: 'Filmes, séries e canais gratuitos', cta: 'Assistir agora', art: 'worlds', photo: 'destaque-tv-plus', action: { type: 'app', app: 'tvplus' } },
  { id: 's2', brand: 'HBO', brandSub: 'max', title: 'The Last<br>of Us', subtitle: 'Continue a temporada 2 de onde parou', cta: 'Continuar', art: 'ruins', photo: 'the-last-of-us', action: { type: 'content', id: 'tlou-s2e3' } },
  { id: 's3', brand: 'prime', brandSub: 'video', title: 'Fallout', subtitle: 'O deserto nuclear espera por você', cta: 'Continuar', art: 'wasteland', photo: 'fallout', action: { type: 'content', id: 'fallout-s1e5' } },
  { id: 's4', brand: 'Apple', brandSub: 'TV', title: 'Ruptura', subtitle: 'O mistério da empresa continua', cta: 'Continuar', art: 'corridor', photo: 'ruptura', action: { type: 'content', id: 'ruptura-s2e2' } },
  { id: 's5', brand: 'NETFLIX', brandSub: '', title: 'O Problema<br>dos 3 Corpos', subtitle: 'Uma ameaça vinda das estrelas', cta: 'Continuar', art: 'threesuns', photo: 'o-problema-dos-3-corpos', action: { type: 'content', id: '3corpos-s1e6' } }
];

// Canais (demonstração). Na TV, abrir abre o app "TV ao vivo" do sistema.
V.Data.channels = [
  { id: 'c1', name: 'Notícias 24h', num: '4.1', color: '#E53935' },
  { id: 'c2', name: 'Esportes Ao Vivo', num: '5.1', color: '#1FB57A' },
  { id: 'c3', name: 'Cinema Clássico', num: '7.1', color: '#6845A8' },
  { id: 'c4', name: 'Documentários', num: '9.1', color: '#FF8749' },
  { id: 'c5', name: 'Música Retrô', num: '12.1', color: '#E56B9A' },
  { id: 'c6', name: 'Culinária', num: '13.1', color: '#F4B400' },
  { id: 'c7', name: 'Ciência & Espaço', num: '21.1', color: '#168BFF' },
  { id: 'c8', name: 'Infantil', num: '26.1', color: '#55B5FF' }
];

// Jogos (demonstração). O Xbox fica na entrada HDMI 2.
V.Data.games = [
  { id: 'g1', name: 'Xbox One S', sub: 'Console na entrada HDMI 2', color: '#1FB57A', action: { type: 'input', id: 'hdmi2' } },
  { id: 'g2', name: 'Xbox Cloud Gaming', sub: 'Não disponível nesta TV (2018)', color: '#107C10', action: { type: 'info', text: 'O app de jogos na nuvem do Xbox existe só para TVs Samsung 2021 em diante.' } },
  { id: 'g3', name: 'Jogos no navegador', sub: 'Em breve no Vitra', color: '#6845A8', action: { type: 'info', text: 'Jogos leves em HTML podem entrar numa próxima versão do Vitra.' } }
];
