/*
 * Vitra — configurações padrão, perfil, cidades e entradas.
 */
V.Data = V.Data || {};

// Cidade padrão: Porto Alegre, RS (primeira da lista).
V.Data.cities = [
  { name: 'Porto Alegre', uf: 'RS', lat: -30.0346, lon: -51.2177 },
  { name: 'Caxias do Sul', uf: 'RS', lat: -29.1678, lon: -51.1794 },
  { name: 'Pelotas', uf: 'RS', lat: -31.7654, lon: -52.3376 },
  { name: 'Florianópolis', uf: 'SC', lat: -27.5954, lon: -48.548 },
  { name: 'Curitiba', uf: 'PR', lat: -25.4284, lon: -49.2733 },
  { name: 'São Paulo', uf: 'SP', lat: -23.5505, lon: -46.6333 },
  { name: 'Rio de Janeiro', uf: 'RJ', lat: -22.9068, lon: -43.1729 },
  { name: 'Brasília', uf: 'DF', lat: -15.7939, lon: -47.8828 }
];

V.Data.themes = [
  { id: 'nebula', name: 'Nebulosa' },
  { id: 'aurora', name: 'Aurora' },
  { id: 'ember', name: 'Brasa' },
  { id: 'ocean', name: 'Oceano' }
];

// papéis de parede (fotos em img/fundos/); 'tema' = ilustração do tema visual
V.Data.wallpapers = [
  { id: 'tema',             name: 'Ilustração do tema' },
  { id: 'lago-estrelado',   name: 'Lago estrelado' },
  { id: 'lua-montanha',     name: 'Lua na montanha' },
  { id: 'planeta-vermelho', name: 'Planeta vermelho' },
  { id: 'lago-montanhas',   name: 'Lago entre montanhas' },
  { id: 'barco',            name: 'Barco ao pôr do sol' },
  { id: 'canion',           name: 'Cânion' },
  { id: 'mar',              name: 'Mar e areia' }
];

V.Data.settingsDefaults = {
  theme: 'nebula',
  wallpaper: 'tema',     // fotos próprias: coloque JPEG 1920×1080 em img/fundos/ (veja README)
  banners: 'tmdb',          // 'tmdb' = destaques reais (com chave) | 'demo'
  transparency: 60,        // 0..100
  animations: true,
  carouselSeconds: 8,      // 0 = desligado
  cityIndex: 0,            // Porto Alegre
  weatherMinutes: 15,
  showContinue: false   // seção retirada da tela inicial (18/12/2026)
};

V.Data.profileDefaults = {
  name: 'Usuário',
  avatarColor: '#168BFF',
  greeting: true
};

V.Data.avatarColors = ['#168BFF', '#6845A8', '#E56B9A', '#FF8749', '#1FB57A', '#C9CED8'];

// Entradas: DEMONSTRATIVAS. Trocar a entrada física exige integração com o hardware da TV.
V.Data.inputs = [
  { id: 'hdmi1', name: 'HDMI 1', device: 'Decodificador 4K' },
  { id: 'hdmi2', name: 'HDMI 2', device: 'Xbox One S' },
  { id: 'hdmi3', name: 'HDMI 3', device: 'Livre' },
  { id: 'usb', name: 'USB', device: 'Mídia USB' },
  { id: 'tv', name: 'TV', device: 'Antena digital' }
];

// Dados de clima DEMONSTRATIVOS, usados só quando a API não responde.
V.Data.weatherDemo = { temp: 18, code: 0, isDay: 0, max: 22, min: 14, sunrise: '05:20', sunset: '20:10', demo: true,
  hours: [{ h: '+1h', temp: 18, code: 0, isDay: 0 }, { h: '+2h', temp: 17, code: 1, isDay: 0 }, { h: '+3h', temp: 17, code: 2, isDay: 0 },
          { h: '+4h', temp: 16, code: 3, isDay: 0 }, { h: '+5h', temp: 16, code: 3, isDay: 0 }, { h: '+6h', temp: 15, code: 61, isDay: 0 }] };
