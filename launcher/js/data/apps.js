/*
 * Vitra — aplicativos.
 * "installed" reflete a lista lida da TV pelo SDB em 18/12/2026 (etapa 2).
 * "tizenId" é o identificador real do app na TV (abre o app nativo); "url" é o destino web.
 * Os logotipos são marcas registradas: aqui cada app aparece com o nome escrito nas cores
 * da marca. Na TV, o ícone real pode vir do próprio sistema.
 */
V.Data = V.Data || {};

V.Data.apps = [
  { id: 'netflix', name: 'Netflix', color: '#E50914', bg: ['#141414', '#000000'], word: 'NETFLIX', wordColor: '#E50914', wordSize: 30, url: 'https://www.netflix.com', tizenId: 'RN1MCdNq8t.Netflix', installed: true, onHome: true, order: 0, cat: 'video' },
  { id: 'prime', name: 'Prime Video', color: '#1A98FF', bg: ['#1f9cff', '#0a4fbf'], word: 'prime<br>video', wordColor: '#ffffff', wordSize: 32, url: 'https://www.primevideo.com', tizenId: 'evKhCgZelL.AmazonIgnitionLauncher2', installed: true, onHome: true, order: 1, cat: 'video' },
  { id: 'disney', name: 'Disney+', color: '#1C3FAA', bg: ['#1b2f78', '#0a123d'], word: 'Disney+', wordColor: '#ffffff', wordSize: 34, serif: true, url: 'https://www.disneyplus.com', tizenId: 'MCmYXNxgcu.DisneyPlus', installed: true, onHome: true, order: 2, cat: 'video' },
  { id: 'youtube', name: 'YouTube', color: '#FF0033', bg: ['#1a1a1a', '#0c0c0c'], word: '<i class="yt"></i>YouTube', wordColor: '#ffffff', wordSize: 25, url: 'https://www.youtube.com', tizenId: '9Ur5IzDKqV.TizenYouTube', installed: true, onHome: true, order: 3, cat: 'video' },
  { id: 'hbomax', name: 'HBO Max', color: '#5B2BE0', bg: ['#2a1470', '#0b0626'], word: 'HBO<br>max', wordColor: '#ffffff', wordSize: 36, url: 'https://www.hbomax.com', tizenId: null, installed: false, onHome: true, order: 4, cat: 'video' },
  { id: 'globoplay', name: 'Globoplay', color: '#FF4E1B', bg: ['#ff6a2b', '#e0122c'], word: 'globoplay', wordColor: '#ffffff', wordSize: 27, url: 'https://globoplay.globo.com', tizenId: 'EUJSYi9GRg.globo', installed: true, onHome: true, order: 5, cat: 'video' },
  { id: 'appletv', name: 'Apple TV', color: '#A2AAAD', bg: ['#1c1c1e', '#000000'], word: 'Apple TV', wordColor: '#ffffff', wordSize: 30, url: 'https://tv.apple.com', tizenId: 'com.samsung.tv.aria-video', installed: true, onHome: true, order: 6, cat: 'video' },
  { id: 'paramount', name: 'Paramount+', color: '#0064FF', bg: ['#2a6cff', '#0a2fa8'], word: 'Paramount+', wordColor: '#ffffff', wordSize: 25, url: 'https://www.paramountplus.com', tizenId: null, installed: false, onHome: true, order: 7, cat: 'video' },
  { id: 'tvplus', name: 'Samsung TV Plus', color: '#1E66F5', bg: ['#26282e', '#121317'], word: '<b class="tvp"></b>Samsung<br>TV Plus', wordColor: '#ffffff', wordSize: 22, url: 'https://www.samsungtvplus.com', tizenId: 'com.samsung.tv.tvPlusDeeplinker', installed: true, onHome: true, order: 8, cat: 'video' },
  // Outros apps encontrados na TV (podem ser adicionados à tela inicial)
  { id: 'spotify', name: 'Spotify', color: '#1ED760', bg: ['#1ed760', '#0f8a3b'], word: 'Spotify', wordColor: '#0b0b0b', wordSize: 30, url: 'https://open.spotify.com', tizenId: 'rJeHak5zRg.Spotify', installed: true, onHome: false, order: 9, cat: 'music' },
  { id: 'pluto', name: 'Pluto TV', color: '#FFD23F', bg: ['#2b2b2b', '#0d0d0d'], word: 'pluto<br>tv', wordColor: '#FFD23F', wordSize: 32, url: 'https://pluto.tv', tizenId: 'X1pKpFCiUu.PlutoTV', installed: true, onHome: false, order: 10, cat: 'video' },
  { id: 'ge', name: 'Globo Esporte', color: '#2ECC40', bg: ['#38d14c', '#0b7a22'], word: 'ge', wordColor: '#ffffff', wordSize: 52, url: 'https://ge.globo', tizenId: 'fAlksTgbZz.PremierePlay', installed: true, onHome: false, order: 11, cat: 'video' },
  { id: 'redbull', name: 'Red Bull TV', color: '#DB0A40', bg: ['#1d2a66', '#0a1030'], word: 'Red Bull<br>TV', wordColor: '#ffffff', wordSize: 26, url: 'https://www.redbull.com/tv', tizenId: '4OAwqypfRT.RedBullTV', installed: true, onHome: false, order: 12, cat: 'video' },
  { id: 'vivoplay', name: 'Vivo Play', color: '#9B3DF0', bg: ['#9b3df0', '#4a108c'], word: 'vivo<br>play', wordColor: '#ffffff', wordSize: 30, url: 'https://www.vivoplay.com.br', tizenId: 'rwCJUxJ61C.VivoPLAY', installed: true, onHome: false, order: 13, cat: 'video' },
  { id: 'ytmusic', name: 'YouTube Music', color: '#FF0033', bg: ['#1a1a1a', '#000000'], word: 'YT<br>Music', wordColor: '#ff3355', wordSize: 30, url: 'https://music.youtube.com', tizenId: null, installed: false, onHome: false, order: 14, cat: 'music' },
  { id: 'deezer', name: 'Deezer', color: '#A238FF', bg: ['#a238ff', '#4b12a0'], word: 'deezer', wordColor: '#ffffff', wordSize: 30, url: 'https://www.deezer.com', tizenId: null, installed: false, onHome: false, order: 15, cat: 'music' }
];
