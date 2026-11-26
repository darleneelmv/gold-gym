/* =====================================================================
   Ilustraciones en SVG: productos de la barra (lata, botella, barra,
   suplemento, malteada) y equipo dorado. Se usan cuando no hay foto.
   Uso: SG.vasoSVG('#5A3220', { id: 'choco' })  -> texto <svg>
   ===================================================================== */
(function (raiz) {
  const SG = (raiz.SG = raiz.SG || {});

  function mezclar(hex, otro, t) {
    const a = hex.match(/\w\w/g).map((x) => parseInt(x, 16));
    const b = otro.match(/\w\w/g).map((x) => parseInt(x, 16));
    return `#${a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
  }
  SG.mezclarColor = mezclar;

  // ===================================================================
  //  Productos de la barra / tienda (lata, botella, barra, bote) y
  //  equipo de gym en dorado. Todo en SVG: no necesitan foto.
  // ===================================================================
  const okColor = (c) => (/^#[0-9a-f]{6}$/i.test(c || '') ? c : '#E2AE37');
  const limpio = (t) => String(t || '').replace(/[&<>"']/g, '');
  const FUENTE = "'Big Shoulders Display','Arial Narrow',Arial,sans-serif";

  /** Adivina qué dibujar por el nombre (se puede forzar con m.tipo). */
  SG.tipoProducto = function tipoProducto(m) {
    const t = String((m && (m.tipo || m.nombre)) || '').toLowerCase();
    if (/malteada|batido|licuado|shake/.test(t)) return 'vaso';
    if (/barra|bar\b|galleta/.test(t)) return 'barra';
    if (/monster|volt|red ?bull|energ|lata|boost/.test(t)) return 'lata';
    if (/agua|electrolit|suero|sport|gatorade|powerade|bebida|botella/.test(t)) return 'botella';
    return 'bote';
  };

  function lata(c, k, nombre) {
    const cl = mezclar(c, '#ffffff', 0.35), os = mezclar(c, '#000000', 0.55);
    const n = limpio(nombre).toUpperCase().slice(0, 10);
    const fs = n.length > 7 ? 30 : n.length > 5 ? 38 : 46;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" role="img" aria-label="Lata">
  <defs>
    <linearGradient id="lc${k}" x1="0" x2="1"><stop offset="0" stop-color="${os}"/><stop offset=".22" stop-color="${cl}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${os}"/></linearGradient>
    <linearGradient id="lm${k}" x1="0" x2="1"><stop offset="0" stop-color="#6b6f75"/><stop offset=".3" stop-color="#f4f5f7"/><stop offset=".6" stop-color="#a9adb3"/><stop offset="1" stop-color="#55595e"/></linearGradient>
  </defs>
  <path d="M52 52 Q52 36 66 32 L134 32 Q148 36 148 52 L152 70 L152 272 L148 290 Q146 302 132 304 L68 304 Q54 302 52 290 L48 272 L48 70 Z" fill="url(#lc${k})"/>
  <path d="M52 52 Q52 36 66 32 L134 32 Q148 36 148 52 L152 70 L48 70 Z" fill="url(#lm${k})"/>
  <path d="M48 272 L152 272 L148 290 Q146 302 132 304 L68 304 Q54 302 52 290 Z" fill="url(#lm${k})"/>
  <ellipse cx="100" cy="34" rx="34" ry="6" fill="#d9dce0" stroke="#8a8e94" stroke-width="2"/>
  <rect x="88" y="27" width="22" height="8" rx="4" fill="#b9bdc2"/>
  <path d="M48 120 L152 104 L152 150 L48 166 Z" fill="#000" opacity=".28"/>
  <text x="100" y="${148 - (46 - fs) / 3}" text-anchor="middle" font-family="${FUENTE}" font-weight="900" font-size="${fs}" fill="#fff" transform="rotate(-8.7 100 136)" letter-spacing="1">${n}</text>
  <path d="M62 190 Q100 214 138 190" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
  <rect x="62" y="74" width="10" height="194" rx="5" fill="#fff" opacity=".28"/>
</svg>`;
  }

  function botella(c, k, nombre) {
    const cl = mezclar(c, '#ffffff', 0.55), os = mezclar(c, '#000000', 0.35);
    const n = limpio(nombre).toUpperCase().slice(0, 11);
    const fs = n.length > 8 ? 24 : n.length > 5 ? 30 : 38;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" role="img" aria-label="Botella">
  <defs>
    <linearGradient id="bc${k}" x1="0" x2="1"><stop offset="0" stop-color="${os}" stop-opacity=".95"/><stop offset=".25" stop-color="${cl}" stop-opacity=".95"/><stop offset=".55" stop-color="${c}" stop-opacity=".92"/><stop offset="1" stop-color="${os}" stop-opacity=".95"/></linearGradient>
  </defs>
  <rect x="78" y="6" width="44" height="34" rx="6" fill="#f3f3f3" stroke="#bbb" stroke-width="2"/>
  <path d="M80 14 h40 M80 22 h40 M80 30 h40" stroke="#c9c9c9" stroke-width="2"/>
  <path d="M82 40 L118 40 L120 58 Q150 76 150 112 L150 286 Q150 310 126 310 L74 310 Q50 310 50 286 L50 112 Q50 76 80 58 Z" fill="url(#bc${k})" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
  <rect x="50" y="150" width="100" height="92" fill="#fff"/>
  <rect x="50" y="150" width="100" height="10" fill="${c}"/>
  <rect x="50" y="232" width="100" height="10" fill="${c}"/>
  <text x="100" y="${204 + (38 - fs) / 4}" text-anchor="middle" font-family="${FUENTE}" font-weight="900" font-size="${fs}" fill="${os}" letter-spacing="1">${n}</text>
  <path d="M64 92 Q62 120 64 140 M64 254 L64 292" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".5"/>
</svg>`;
  }

  function barra(c, k, nombre) {
    const cl = mezclar(c, '#ffffff', 0.3), os = mezclar(c, '#000000', 0.45);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" role="img" aria-label="Barra">
  <defs><linearGradient id="br${k}" x1="0" x2="1"><stop offset="0" stop-color="${os}"/><stop offset=".3" stop-color="${cl}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${os}"/></linearGradient></defs>
  <g transform="rotate(-14 100 160)">
    <path d="M62 30 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 l6 -8 l6 8 L138 290 l-6 8 l-6 -8 l-6 8 l-6 -8 l-6 8 l-6 -8 l-6 8 l-6 -8 l-6 8 l-6 -8 l-6 8 l-6 -8 Z" fill="url(#br${k})"/>
    <rect x="62" y="44" width="76" height="232" rx="6" fill="#000" opacity=".12"/>
    <rect x="62" y="110" width="76" height="100" fill="#111"/>
    <text x="100" y="152" text-anchor="middle" font-family="${FUENTE}" font-weight="900" font-size="26" fill="#F2C14E">PRO</text>
    <text x="100" y="184" text-anchor="middle" font-family="${FUENTE}" font-weight="900" font-size="26" fill="#fff">TEÍNA</text>
    <rect x="72" y="52" width="8" height="216" rx="4" fill="#fff" opacity=".3"/>
  </g>
</svg>`;
  }

  function bote(c, k, nombre) {
    const cl = mezclar(c, '#ffffff', 0.35), os = mezclar(c, '#000000', 0.5);
    const n = limpio(nombre).toUpperCase().split(/\s+/)[0].slice(0, 9);
    const fs = n.length > 7 ? 28 : n.length > 5 ? 34 : 40;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" role="img" aria-label="Suplemento">
  <defs>
    <linearGradient id="tb${k}" x1="0" x2="1"><stop offset="0" stop-color="#0d0d0d"/><stop offset=".25" stop-color="#3a3a3a"/><stop offset=".5" stop-color="#1a1a1a"/><stop offset="1" stop-color="#050505"/></linearGradient>
    <linearGradient id="tt${k}" x1="0" x2="1"><stop offset="0" stop-color="${os}"/><stop offset=".3" stop-color="${cl}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${os}"/></linearGradient>
  </defs>
  <rect x="34" y="64" width="132" height="44" rx="10" fill="url(#tt${k})"/>
  <path d="M40 76 h120 M40 86 h120 M40 96 h120" stroke="#000" stroke-opacity=".18" stroke-width="2"/>
  <path d="M40 108 L160 108 L156 296 Q156 310 140 310 L60 310 Q44 310 44 296 Z" fill="url(#tb${k})"/>
  <rect x="42" y="150" width="116" height="104" fill="${c}"/>
  <rect x="42" y="150" width="116" height="104" fill="url(#tt${k})" opacity=".55"/>
  <text x="100" y="${208 + (40 - fs) / 4}" text-anchor="middle" font-family="${FUENTE}" font-weight="900" font-size="${fs}" fill="#fff" letter-spacing="1">${n}</text>
  <rect x="70" y="222" width="60" height="4" rx="2" fill="#fff" opacity=".7"/>
  <rect x="56" y="118" width="9" height="180" rx="4" fill="#fff" opacity=".22"/>
  <g transform="translate(130 6) rotate(28)">
    <ellipse cx="22" cy="30" rx="22" ry="12" fill="#f2f2f2"/><ellipse cx="22" cy="27" rx="17" ry="7" fill="${cl}"/>
    <rect x="18" y="-26" width="8" height="50" rx="4" fill="#f2f2f2"/>
  </g>
</svg>`;
  }

  SG.productoSVG = function productoSVG(m, { id = 'p' } = {}) {
    const c = okColor(m && m.color);
    const k = String(id).replace(/[^a-z0-9]/gi, '');
    const n = (m && m.nombre) || '';
    switch (SG.tipoProducto(m)) {
      case 'lata': return lata(c, k, n);
      case 'botella': return botella(c, k, n);
      case 'barra': return barra(c, k, n);
      case 'vaso': return SG.vasoSVG(c, { id: k });
      default: return bote(c, k, n);
    }
  };

  // Equipo dorado (para el inicio)
  const ORO = (k) => `<linearGradient id="oro${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1BC"/><stop offset=".35" stop-color="#F2C14E"/><stop offset=".6" stop-color="#A8720C"/><stop offset=".8" stop-color="#E9B640"/><stop offset="1" stop-color="#FFE49A"/></linearGradient>`;
  SG.equipoSVG = function equipoSVG(tipo, id = 'e') {
    const k = String(id).replace(/[^a-z0-9]/gi, '');
    if (tipo === 'disco') return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" aria-hidden="true"><defs>${ORO(k)}</defs>
  <circle cx="100" cy="100" r="96" fill="url(#oro${k})"/><circle cx="100" cy="100" r="80" fill="#111"/><circle cx="100" cy="100" r="74" fill="none" stroke="url(#oro${k})" stroke-width="3"/>
  <circle cx="100" cy="100" r="22" fill="url(#oro${k})"/><circle cx="100" cy="100" r="10" fill="#050505"/>
  <path id="arco${k}" d="M38 100 A62 62 0 0 1 162 100" fill="none"/><path id="arcb${k}" d="M44 108 A56 56 0 0 0 156 108" fill="none"/>
  <text font-family="${FUENTE}" font-weight="900" font-size="24" fill="url(#oro${k})" letter-spacing="4"><textPath href="#arco${k}" startOffset="50%" text-anchor="middle">GOLD GYM</textPath></text>
  <text font-family="${FUENTE}" font-weight="900" font-size="20" fill="#fff" letter-spacing="3"><textPath href="#arcb${k}" startOffset="50%" text-anchor="middle">20 KG</textPath></text></svg>`;
    if (tipo === 'pesa') return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 110" aria-hidden="true"><defs>${ORO(k)}</defs>
  <rect x="58" y="46" width="124" height="18" rx="6" fill="#c9cdd2"/><rect x="58" y="46" width="124" height="5" rx="2" fill="#fff" opacity=".6"/>
  <rect x="34" y="8" width="28" height="94" rx="9" fill="url(#oro${k})"/><rect x="10" y="22" width="24" height="66" rx="8" fill="url(#oro${k})"/>
  <rect x="178" y="8" width="28" height="94" rx="9" fill="url(#oro${k})"/><rect x="206" y="22" width="24" height="66" rx="8" fill="url(#oro${k})"/></svg>`;
    if (tipo === 'rusa') return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true"><defs>${ORO(k)}</defs>
  <path d="M58 92 C40 30 62 8 100 8 C138 8 160 30 142 92" fill="none" stroke="url(#oro${k})" stroke-width="24" stroke-linecap="round"/>
  <circle cx="100" cy="140" r="74" fill="url(#oro${k})"/><path d="M40 170 Q100 214 160 170" stroke="#000" stroke-opacity=".2" stroke-width="10" fill="none"/>
  <text x="100" y="152" text-anchor="middle" font-family="${FUENTE}" font-weight="900" font-size="34" fill="#111">16</text></svg>`;
    return '';
  };

  SG.vasoSVG = function vasoSVG(color = '#E2AE37', { id = 'v', etiqueta = 'GOLD' } = {}) {
    const c = /^#[0-9a-f]{6}$/i.test(color) ? color : '#E2AE37';
    const claro = mezclar(c, '#ffffff', 0.35);
    const oscuro = mezclar(c, '#000000', 0.35);
    const crema = mezclar(c, '#ffffff', 0.86);
    const k = String(id).replace(/[^a-z0-9]/gi, '');
    // Motas de ingredientes dentro del vaso (posiciones fijas = siempre igual)
    const motas = [[78, 170, 3], [118, 186, 2.4], [96, 214, 2.8], [132, 228, 2], [70, 240, 2.2], [110, 258, 3], [88, 196, 1.8], [126, 160, 2]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${oscuro}" opacity=".45"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" class="vaso-svg" role="img" aria-label="Malteada">
  <defs>
    <linearGradient id="liq${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${claro}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${oscuro}"/></linearGradient>
    <linearGradient id="bri${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".18" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity="0"/><stop offset=".93" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="tapa${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
    <clipPath id="cuerpo${k}"><path d="M30 118 L170 118 L152 304 Q151 312 143 312 L57 312 Q49 312 48 304 Z"/></clipPath>
  </defs>
  <!-- popote -->
  <rect x="112" y="-6" width="13" height="120" rx="5" fill="#E2AE37" transform="rotate(14 118 60)"/>
  <rect x="115" y="-6" width="3" height="120" fill="#fff" opacity=".35" transform="rotate(14 118 60)"/>
  <!-- cuerpo -->
  <g clip-path="url(#cuerpo${k})">
    <rect x="20" y="100" width="160" height="220" fill="url(#liq${k})"/>
    ${motas}
    <path d="M-10 262 L210 232 L210 262 L-10 292 Z" fill="#111"/>
    <text x="100" y="266" text-anchor="middle" font-family="'Big Shoulders Display','Arial Narrow',Arial,sans-serif" font-weight="900" font-size="21" letter-spacing="2" fill="#fff" transform="rotate(-7.8 100 262)">${etiqueta}</text>
    <rect x="20" y="100" width="160" height="220" fill="url(#bri${k})"/>
  </g>
  <path d="M30 118 L170 118 L152 304 Q151 312 143 312 L57 312 Q49 312 48 304 Z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <!-- crema batida -->
  <path d="M34 120 C30 104 46 96 56 100 C58 84 78 80 88 90 C94 74 120 74 124 90 C136 80 156 88 152 102 C166 102 172 116 164 122 Z" fill="${crema}"/>
  <path d="M52 104 C66 98 74 108 88 100 M104 92 C116 100 128 92 140 100" stroke="${oscuro}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
  <!-- tapa domo -->
  <path d="M26 120 C26 66 174 66 174 120 Z" fill="url(#tapa${k})" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
  <rect x="22" y="114" width="156" height="10" rx="5" fill="#fff" opacity=".85"/>
  <path d="M48 92 C58 78 78 72 92 72" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>
</svg>`;
  };
})(typeof window !== 'undefined' ? window : globalThis);
