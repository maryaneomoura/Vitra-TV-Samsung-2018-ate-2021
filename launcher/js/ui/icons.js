/*
 * Vitra — ícones em SVG (traço simples, desenhados para o projeto).
 */
V.Icon = (function () {
  'use strict';
  function svg(body, vb, fill) {
    return '<svg viewBox="' + (vb || '0 0 24 24') + '" fill="' + (fill ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }
  var I = {
    home: svg('<path d="M3.5 10.5 12 4l8.5 6.5"/><path d="M5.5 9v10.5h4.5v-6h4v6h4.5V9"/>'),
    apps: svg('<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>'),
    media: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/>'),
    tv: svg('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8.5 21h7M9 2.8l3 3 3-3"/>'),
    game: svg('<path d="M7 8h10a4 4 0 0 1 3.9 4.8l-.8 3.8a2.2 2.2 0 0 1-3.9.8L14.5 15h-5l-1.7 2.4a2.2 2.2 0 0 1-3.9-.8l-.8-3.8A4 4 0 0 1 7 8z"/><path d="M8 10.5v3M6.5 12h3"/><circle cx="15.8" cy="11" r=".6" fill="currentColor"/><circle cx="17.3" cy="12.6" r=".6" fill="currentColor"/>'),
    music: svg('<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'),
    gear: svg('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.6"/>'),
    search: svg('<circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2 20 20"/>'),
    wifi: svg('<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.8 12.6a9.2 9.2 0 0 1 12.4 0"/><path d="M9.1 16.1a4.5 4.5 0 0 1 5.8 0"/><circle cx="12" cy="19.3" r="1.1" fill="currentColor"/>'),
    wifiOff: svg('<path d="M2.5 9a14 14 0 0 1 6-3.3M13.5 5a14 14 0 0 1 8 4"/><path d="M5.8 12.6a9.2 9.2 0 0 1 3.4-1.9M15.5 11a9.2 9.2 0 0 1 2.7 1.6"/><path d="M9.1 16.1a4.5 4.5 0 0 1 5.8 0"/><circle cx="12" cy="19.3" r="1.1" fill="currentColor"/><path d="M3 3l18 18"/>'),
    user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.2" height="15" rx="1"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1"/></svg>',
    back: svg('<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/><text x="12" y="15.2" font-size="6.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">30</text>'),
    fwd: svg('<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/><text x="12" y="15.2" font-size="6.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">30</text>'),
    check: svg('<path d="M5 12.5 10 17.5 19 7"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    trash: svg('<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>'),
    move: svg('<path d="M8 8 4 12l4 4M16 8l4 4-4 4M4 12h16"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    external: svg('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
    plug: svg('<path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0z"/><path d="M12 16v5"/>'),
    hdmi: svg('<path d="M3 8h18v5l-3 3H6l-3-3z"/><path d="M7 11h10"/>'),
    monitor: svg('<rect x="3" y="4.5" width="18" height="12" rx="1.8"/><path d="M9 20h6M12 16.5V20"/>'),
    usb: svg('<path d="M12 3v15"/><circle cx="12" cy="19.5" r="1.8"/><path d="M12 13l-4-3V7.5M12 11l4-2.5V6"/><rect x="6.8" y="5.5" width="2.4" height="2" /><circle cx="16" cy="5.2" r="1.2"/>'),
    antenna: svg('<path d="M12 11v10M8 21h8"/><circle cx="12" cy="9" r="2"/><path d="M7.5 4.5a6.4 6.4 0 0 0 0 9M16.5 4.5a6.4 6.4 0 0 1 0 9"/>'),
    chevron: svg('<path d="M9 5l7 7-7 7"/>'),
    left: svg('<path d="M15 5l-7 7 7 7"/>'),
    download: svg('<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>'),
    refresh: svg('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>'),
    speed: svg('<path d="M5 18a8.5 8.5 0 1 1 14 0"/><path d="M12 13.5 16 9"/><circle cx="12" cy="13.5" r="1.3" fill="currentColor"/>'),
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/></svg>',
    info: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.2"/>'),
    channel: svg('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 13.5h7"/>')
  };

  // ícones do clima, coloridos
  var W = {
    sunBody: '<circle cx="32" cy="30" r="11" fill="#FFD36A"/><g stroke="#FFD36A" stroke-width="3" stroke-linecap="round"><path d="M32 10v5M32 45v5M12 30h5M47 30h5M18 16l3.5 3.5M42.5 40.5 46 44M18 44l3.5-3.5M42.5 19.5 46 16"/></g>',
    moonBody: '<path d="M38 12a17 17 0 1 0 14 24A14 14 0 0 1 38 12z" fill="#E8E4FF"/><circle cx="31" cy="34" r="2" fill="#C9C2F0"/><circle cx="24" cy="26" r="1.5" fill="#C9C2F0"/>',
    cloud: '<path d="M20 50h26a10 10 0 0 0 0-20 14 14 0 0 0-27-2A11 11 0 0 0 20 50z" fill="#EEF2FA"/>',
    cloudDark: '<path d="M20 46h26a10 10 0 0 0 0-20 14 14 0 0 0-27-2A11 11 0 0 0 20 46z" fill="#B9C2D6"/>',
    rain: '<g stroke="#55B5FF" stroke-width="3" stroke-linecap="round"><path d="M24 52l-3 6M34 52l-3 6M44 52l-3 6"/></g>',
    bolt: '<path d="M34 48l-6 10h6l-3 8 10-12h-6l4-6z" fill="#FFD36A"/>',
    snow: '<g fill="#FFFFFF"><circle cx="24" cy="56" r="2.2"/><circle cx="34" cy="58" r="2.2"/><circle cx="44" cy="56" r="2.2"/></g>',
    fog: '<g stroke="#C9CED8" stroke-width="3" stroke-linecap="round"><path d="M14 38h36M18 46h30M14 54h32"/></g>'
  };
  function weather(kind, isDay) {
    var sky = isDay ? W.sunBody : W.moonBody, b;
    if (kind === 'clear') b = sky;
    else if (kind === 'partly') b = '<g transform="translate(-6,-6) scale(.85)">' + sky + '</g>' + W.cloud;
    else if (kind === 'cloud') b = W.cloud;
    else if (kind === 'rain') b = W.cloudDark + W.rain;
    else if (kind === 'storm') b = W.cloudDark + W.bolt;
    else if (kind === 'snow') b = W.cloud + W.snow;
    else if (kind === 'fog') b = W.fog;
    else b = W.cloud;
    return '<svg viewBox="0 0 64 64">' + b + '</svg>';
  }

  // ícones preenchidos do menu lateral (como na referência)
  function solid(body) { return '<svg viewBox="0 0 24 24" fill="currentColor">' + body + '</svg>'; }
  I.nav = {
    home: solid('<path d="M12 3.2 2.6 10.6a1 1 0 0 0 1.2 1.6l.7-.5V20a1 1 0 0 0 1 1h4.3v-6h4.4v6h4.3a1 1 0 0 0 1-1v-8.3l.7.5a1 1 0 0 0 1.2-1.6z"/>'),
    apps: solid('<rect x="3" y="3" width="8" height="8" rx="2.2"/><rect x="13" y="3" width="8" height="8" rx="2.2"/><rect x="3" y="13" width="8" height="8" rx="2.2"/><rect x="13" y="13" width="8" height="8" rx="2.2"/>'),
    media: '<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2.5" fill="currentColor"/><path d="M5 7h14v10H5z" fill="#0B1022" opacity=".55"/><path d="M6.5 15.5l3.4-4 2.6 3 2-2.2 3 3.2z" fill="currentColor"/><circle cx="16" cy="9.3" r="1.4" fill="currentColor"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="2.5" y="5.5" width="19" height="13" rx="2.2"/><path d="M8 21.5h8"/></svg>',
    game: solid('<path d="M7.2 6.5h9.6a5 5 0 0 1 4.9 6l-.9 4.4a2.6 2.6 0 0 1-4.6 1L14.6 16H9.4l-1.6 1.9a2.6 2.6 0 0 1-4.6-1l-.9-4.4a5 5 0 0 1 4.9-6zM7.5 9.5v1.7H5.8v1.6h1.7v1.7h1.6v-1.7h1.7v-1.6H9.1V9.5zm8.8.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-2.1 2.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z" fill-rule="evenodd"/>'),
    music: solid('<path d="M20 3.2 9 5.4v10.4a3.4 3.4 0 1 0 2 3.1V9.6l7-1.4v5.6a3.4 3.4 0 1 0 2 3.1z"/>'),
    gear: solid('<path d="M13.6 2.5l.5 2.4a7.6 7.6 0 0 1 2 .9l2.1-1.4 2.2 2.2-1.4 2.1c.4.6.7 1.3.9 2l2.4.5v3.2l-2.4.5a7.6 7.6 0 0 1-.9 2l1.4 2.1-2.2 2.2-2.1-1.4c-.6.4-1.3.7-2 .9l-.5 2.4h-3.2l-.5-2.4a7.6 7.6 0 0 1-2-.9l-2.1 1.4-2.2-2.2 1.4-2.1a7.6 7.6 0 0 1-.9-2l-2.4-.5v-3.2l2.4-.5c.2-.7.5-1.4.9-2L3.7 6.6l2.2-2.2 2.1 1.4c.6-.4 1.3-.7 2-.9l.5-2.4zM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z" fill-rule="evenodd"/>')
  };
  I.weather = weather;
  return I;
})();
