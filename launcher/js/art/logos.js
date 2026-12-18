/*
 * Vitra — logotipos dos aplicativos em SVG.
 * Desenhos simplificados que identificam cada plataforma na tela inicial (como o ícone
 * de um app), respeitando cores e proporções gerais de cada marca. As marcas pertencem
 * aos seus donos. Na TV, quando disponível, o Vitra usa o ícone oficial que o próprio
 * sistema fornece (tizen.application.getAppsInfo → iconPath).
 *
 * V.Logos.svg(id, 'tile' | 'mark') → string SVG ou null
 */
V.Logos = (function () {
  'use strict';
  var F = "font-family:'Helvetica Neue',Arial,sans-serif;";

  // cada cópia do logotipo recebe ids próprios para os degradês (evita conflito entre cópias)
  var uid = 0;
  function s(vb, body, cls) {
    var k = 'lg' + (++uid) + '_';
    body = body.replace(/id="(\w+)"/g, 'id="' + k + '$1"').replace(/url\(#(\w+)\)/g, 'url(#' + k + '$1)');
    return '<svg class="' + (cls || '') + '" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  }

  var L = {
    netflix: {
      tile: function () {
        return s('0 0 64 110',
          '<defs><linearGradient id="nfS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#B1060F"/><stop offset="1" stop-color="#7A0008"/></linearGradient></defs>' +
          '<rect x="0" y="0" width="18" height="110" fill="url(#nfS)"/><rect x="46" y="0" width="18" height="110" fill="url(#nfS)"/>' +
          '<polygon points="0,0 18,0 64,110 46,110" fill="#E50914"/>' +
          '<polygon points="0,0 18,0 30,29 18,40" fill="rgba(0,0,0,.25)"/>');
      },
      mark: function () {
        return s('0 0 64 110', '<rect width="18" height="110" fill="#B1060F"/><rect x="46" width="18" height="110" fill="#B1060F"/><polygon points="0,0 18,0 64,110 46,110" fill="#E50914"/>');
      }
    },
    prime: {
      tile: function () {
        return s('0 0 120 86',
          '<text x="60" y="34" text-anchor="middle" style="' + F + 'font-weight:700;font-size:34px;letter-spacing:-1px" fill="#fff">prime</text>' +
          '<text x="60" y="64" text-anchor="middle" style="' + F + 'font-weight:700;font-size:30px;letter-spacing:-1px" fill="#fff">video</text>' +
          '<path d="M22 72 Q60 90 96 72" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
          '<path d="M88 68 L98 71 L93 80" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
      },
      mark: function () {
        return s('0 0 120 86',
          '<text x="60" y="34" text-anchor="middle" style="' + F + 'font-weight:700;font-size:34px" fill="#fff">prime</text>' +
          '<text x="60" y="64" text-anchor="middle" style="' + F + 'font-weight:700;font-size:30px" fill="#fff">video</text>' +
          '<path d="M22 72 Q60 90 96 72" stroke="#3EA6FF" stroke-width="5" fill="none" stroke-linecap="round"/>');
      }
    },
    disney: {
      tile: function () {
        return s('0 0 150 80',
          '<defs><linearGradient id="dsA" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#9FE3FF"/></linearGradient></defs>' +
          '<path d="M12 50 Q70 -6 132 36" stroke="url(#dsA)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<text x="60" y="62" text-anchor="middle" style="font-family:\'Snell Roundhand\',\'Brush Script MT\',\'Segoe Script\',cursive;font-weight:700;font-size:40px;font-style:italic" fill="#fff">Disney</text>' +
          '<path d="M134 42 V62 M124 52 H144" stroke="#fff" stroke-width="4" stroke-linecap="round"/>');
      }
    },
    youtube: {
      tile: function () {
        return s('0 0 100 70', '<rect x="0" y="0" width="100" height="70" rx="18" fill="#FF0033"/><polygon points="40,20 40,50 66,35" fill="#fff"/>');
      }
    },
    hbomax: {
      tile: function () {
        return s('0 0 110 92',
          '<text x="4" y="40" style="' + F + 'font-weight:900;font-size:42px;letter-spacing:-2px" fill="#fff">HB</text>' +
          '<circle cx="88" cy="25" r="15" fill="none" stroke="#fff" stroke-width="7.5"/><circle cx="88" cy="25" r="3.5" fill="#fff"/>' +
          '<text x="55" y="84" text-anchor="middle" style="' + F + 'font-weight:900;font-size:44px;letter-spacing:-2px" fill="#fff">max</text>');
      }
    },
    globoplay: {
      tile: function () {
        return s('0 0 150 50', '<text x="75" y="35" text-anchor="middle" style="' + F + 'font-weight:800;font-size:31px;letter-spacing:-1.2px" fill="#fff">globoplay</text>');
      }
    },
    appletv: {
      tile: function () {
        return s('0 0 120 60',
          // maçã estilizada
          '<path d="M30 14c-2 0-5 1.5-6.5 3.5-1.5-2-4.5-3.5-7-3.5C10 14 5 19 5 27c0 10 7 21 12 21 2.6 0 3.6-1.6 6.8-1.6s4 1.6 6.8 1.6C36 48 42 37 43 33c-4-1.8-6-5-6-8.8 0-3.6 2-6.4 4.8-8C40 14.8 35 14 30 14z" fill="#fff"/>' +
          '<path d="M24 12c0-5 4-9 9-9 .3 5-3.8 9-9 9z" fill="#fff"/>' +
          '<text x="84" y="46" text-anchor="middle" style="' + F + 'font-weight:600;font-size:46px;letter-spacing:-1px" fill="#fff">tv</text>');
      }
    },
    paramount: {
      tile: function () {
        var stars = '', i;
        for (i = 0; i < 11; i++) {
          var a = Math.PI * (0.98 + i * 0.104), x = 60 + Math.cos(a) * 38, y = 46 + Math.sin(a) * 34;
          stars += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.6" fill="#fff"/>';
        }
        return s('0 0 120 96', stars +
          '<path d="M28 52 L52 20 L60 30 L66 24 L92 52 Z" fill="#fff"/>' +
          '<path d="M44 40 L52 30 L56 36" stroke="#2A6CFF" stroke-width="2" fill="none"/>' +
          '<text x="60" y="80" text-anchor="middle" style="font-family:\'Snell Roundhand\',\'Brush Script MT\',cursive;font-style:italic;font-weight:700;font-size:23px" fill="#fff">Paramount+</text>');
      }
    },
    tvplus: {
      tile: function () {
        return s('0 0 120 96',
          '<defs><linearGradient id="tpG" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FF4A2A"/><stop offset=".5" stop-color="#FF8A00"/><stop offset="1" stop-color="#1E66F5"/></linearGradient></defs>' +
          '<rect x="38" y="4" width="44" height="34" rx="9" fill="none" stroke="url(#tpG)" stroke-width="7"/>' +
          '<rect x="47" y="13" width="26" height="16" rx="3" fill="#1E66F5"/>' +
          '<text x="60" y="64" text-anchor="middle" style="' + F + 'font-weight:700;font-size:18px" fill="#fff">Samsung</text>' +
          '<text x="60" y="86" text-anchor="middle" style="' + F + 'font-weight:700;font-size:18px" fill="#fff">TV Plus</text>');
      }
    },
    spotify: {
      tile: function () {
        return s('0 0 80 80', '<circle cx="40" cy="40" r="36" fill="#191414"/>' +
          '<path d="M20 30 Q42 22 62 33 M23 42 Q41 36 58 44 M26 53 Q40 48 54 55" stroke="#1ED760" stroke-width="5.5" fill="none" stroke-linecap="round"/>');
      }
    },
    ytmusic: {
      tile: function () {
        return s('0 0 80 80', '<circle cx="40" cy="40" r="36" fill="#FF0033"/><circle cx="40" cy="40" r="20" fill="none" stroke="#fff" stroke-width="3"/><polygon points="34,30 34,50 51,40" fill="#fff"/>');
      }
    },
    deezer: {
      tile: function () {
        var cols = ['#FF0092', '#FFC000', '#00C7F2', '#C1F1FC', '#A238FF'], b = '', i, j, h = [1, 3, 2, 4, 3];
        for (i = 0; i < 5; i++) for (j = 0; j < h[i]; j++) b += '<rect x="' + (6 + i * 15) + '" y="' + (62 - j * 11) + '" width="12" height="8" rx="1.5" fill="' + cols[(i + j) % 5] + '"/>';
        return s('0 0 84 74', b);
      }
    },
    pluto: {
      tile: function () {
        return s('0 0 110 70', '<text x="55" y="34" text-anchor="middle" style="' + F + 'font-weight:900;font-size:34px;letter-spacing:-1px" fill="#FFD23F">pluto</text>' +
          '<text x="55" y="64" text-anchor="middle" style="' + F + 'font-weight:900;font-size:30px" fill="#fff">tv</text>');
      }
    },
    ge: {
      tile: function () { return s('0 0 90 60', '<text x="45" y="48" text-anchor="middle" style="' + F + 'font-weight:900;font-size:56px;letter-spacing:-3px" fill="#fff">ge</text>'); }
    },
    redbull: {
      tile: function () {
        return s('0 0 120 76', '<circle cx="60" cy="24" r="16" fill="#FFCC00"/>' +
          '<path d="M24 30 Q38 18 50 28 L46 36 Q36 30 28 36Z M96 30 Q82 18 70 28 L74 36 Q84 30 92 36Z" fill="#DB0A40"/>' +
          '<text x="60" y="68" text-anchor="middle" style="' + F + 'font-weight:900;font-size:20px" fill="#fff">Red Bull TV</text>');
      }
    },
    vivoplay: {
      tile: function () { return s('0 0 110 70', '<text x="55" y="34" text-anchor="middle" style="' + F + 'font-weight:800;font-size:32px" fill="#fff">vivo</text><text x="55" y="64" text-anchor="middle" style="' + F + 'font-weight:400;font-size:28px" fill="#fff">play</text>'); }
    }
  };

  // fundos dos blocos, no tom de cada marca (como na referência)
  var BG = {
    netflix: ['#1B1B1B', '#050505'], prime: ['#2AA4FF', '#0B5FD8'], disney: ['#1E3A8A', '#0A1446'], youtube: ['#262626', '#0E0E0E'],
    hbomax: ['#6A2BE0', '#2A0E78'], globoplay: ['#FF6A1A', '#E8102E'], appletv: ['#262626', '#060606'], paramount: ['#2D7BFF', '#0A3FC2'],
    tvplus: ['#2A2C33', '#101114'], spotify: ['#1ED760', '#12A447'], ytmusic: ['#262626', '#0E0E0E'], deezer: ['#1A1A1A', '#050505']
  };

  /*
   * Logotipos oficiais fornecidos pela usuária (pasta img/logos/).
   * fill: a imagem já tem fundo próprio e ocupa o bloco inteiro.
   * fit 'contain' + bg: a imagem é mais larga que o bloco; centraliza sobre a mesma cor de fundo.
   */
  // Logos em imagem (opcional): coloque os arquivos oficiais dos apps em img/logos/ e liste aqui,
  // por exemplo  netflix: { src: 'img/logos/netflix.png', fit: 'cover' }.
  // Os logos oficiais NÃO vêm no repositório: são marcas dos seus donos (use só na sua TV).
  var IMG = {};
  function img(id) { return IMG[id] || null; }

  return { img: img,
    has: function (id) { return !!L[id]; },
    svg: function (id, kind) {
      var l = L[id]; if (!l) return null;
      return (kind === 'mark' && l.mark ? l.mark : l.tile)();
    },
    bg: function (id) { return BG[id] || null; }
  };
})();
