/* =====================================================================
   Gold Gym · sitio público (todo el contenido viene del panel
   "Sitio web" del sistema; aquí solo se dibuja y se anima).
   ===================================================================== */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tactil = matchMedia('(hover: none)').matches;
  const dinero = (n) => `$${Number(n || 0).toLocaleString('es-MX', { maximumFractionDigits: Number(n) % 1 ? 2 : 0 })}`;
  const lista = (t) => String(t || '').split(',').map((x) => x.trim()).filter(Boolean);
  const digitos = (t) => String(t || '').replace(/\D/g, '');
  const wa = (num, texto) => {
    const d = digitos(num);
    if (!d) return null;
    return `https://wa.me/${d.length === 10 ? `52${d}` : d}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
  };
  const urlOk = (u) => (u && /^https?:\/\//i.test(u) ? u : null);
  const vaso = (m, id) => (m.imagen ? `<img src="${esc(m.imagen)}" alt="${esc(m.nombre || '')}" loading="lazy">` : window.SG.productoSVG(m, { id }));
  const mezclar = (c, o, t) => window.SG.mezclarColor(/^#[0-9a-f]{6}$/i.test(c || '') ? c : '#E2AE37', o, t);

  // ---------- Íconos ----------
  const I = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.2 3.2 0 0 0 2.1-1.5 2.6 2.6 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6zm0-21.6A11.8 11.8 0 0 0 1.9 17.9L.2 24l6.3-1.6A11.8 11.8 0 1 0 12 .2z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.6L14 1.6c-4 0-4.9 3-4.9 4.9v2H6.8v4h2.4V22H14v-9.5h3.2l.4-4H14z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/></svg>',
    estrella: '<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 0l4.2 13.4L38 9.8l-9.6 10.2L38 30.2l-13.8-3.6L20 40l-4.2-13.4L2 30.2l9.6-10.2L2 9.8l13.8 3.6z"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
  };
  const ADORNOS = {
    pesa: '<svg viewBox="0 0 120 48"><g fill="#fff"><rect x="24" y="20" width="72" height="8" rx="3"/><rect x="14" y="6" width="12" height="36" rx="4"/><rect x="4" y="12" width="9" height="24" rx="3"/><rect x="94" y="6" width="12" height="36" rx="4"/><rect x="107" y="12" width="9" height="24" rx="3"/></g></svg>',
    disco: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#0B0A09"/><circle cx="50" cy="50" r="36" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/><circle cx="50" cy="50" r="10" fill="#fff"/><text x="50" y="26" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="12" fill="#fff">20 KG</text></svg>',
    rusa: '<svg viewBox="0 0 100 110"><path d="M30 46 C20 14 32 4 50 4 C68 4 80 14 70 46" fill="none" stroke="#0B0A09" stroke-width="12" stroke-linecap="round"/><circle cx="50" cy="70" r="37" fill="#0B0A09"/><text x="50" y="78" text-anchor="middle" font-family="Big Shoulders Display, Arial Narrow, sans-serif" font-weight="900" font-size="20" fill="#fff">24</text></svg>',
    rayo: '<svg viewBox="0 0 60 100"><path d="M36 0 L4 58 H28 L20 100 L56 38 H32 Z" fill="#fff" stroke="#0B0A09" stroke-width="4" stroke-linejoin="round"/></svg>',
  };

  // =====================================================================
  //  INTRO
  // =====================================================================
  const intro = $('#intro');
  let introCorriendo = false;
  let terminarIntro = () => {};
  function quitarIntro(inmediato) {
    document.body.classList.remove('con-intro', 'cargando');
    document.body.classList.add('listo');
    if (inmediato) { intro.classList.add('fuera'); return; }
    intro.classList.add('saliendo');
    setTimeout(() => intro.classList.add('fuera'), 720);
  }
  function jugarIntro(colores) {
    let vista = false;
    try { vista = sessionStorage.getItem('sg-intro') === '1'; } catch (e) { /* nada */ }
    if (reducido || vista) return quitarIntro(true);
    try { sessionStorage.setItem('sg-intro', '1'); } catch (e) { /* nada */ }
    introCorriendo = true;
    document.body.classList.add('con-intro');
    const chispas = $('.intro-chispas', intro);
    const pal = ['#FFF1BC', '#F2C14E', '#E2AE37', '#ffffff', '#C9CDD2', '#FFD36B'];
    chispas.innerHTML = Array.from({ length: 34 }, (_, i) => {
      const ang = (i / 34) * Math.PI * 2 + Math.random() * 0.3;
      const dist = 120 + Math.random() * Math.min(innerWidth, 900) * 0.45;
      return `<i style="--x:${Math.cos(ang) * dist}px;--y:${Math.sin(ang) * dist * 0.7 - 40}px;--t:${4 + Math.random() * 10}px;--c:${pal[i % pal.length]};animation-delay:${0.82 + Math.random() * 0.08}s"></i>`;
    }).join('');
    intro.classList.add('jugando');
    let hecho = false;
    terminarIntro = () => { if (hecho) return; hecho = true; introCorriendo = false; quitarIntro(false); };
    setTimeout(terminarIntro, 2050);
    $('.intro-saltar', intro).addEventListener('click', terminarIntro);
    intro.addEventListener('click', terminarIntro);
    addEventListener('keydown', terminarIntro, { once: true });
  }

  // =====================================================================
  //  DIBUJO
  // =====================================================================
  function render(d) {
    const s = d.sitio || {};
    const tx = s.textos || {};
    const N = s.nombre || 'Gold Gym';
    const mal = d.malteadas || [];
    const colores = mal.map((m) => m.color).filter(Boolean);
    const ws = s.whatsapp;
    const ent = s.entrenador || {};
    const secciones = [];
    const nav = [];
    const estatico = !!d.estatico;

    // ---------- Hero ----------
    const titulo = String(tx.hero_titulo || 'GOLD').trim().slice(0, 14) || 'GOLD';
    $('#hero-titulo').innerHTML = [...titulo].map((l, i) => (l === ' ' ? ' ' : `<span class="letra" style="--i:${i}">${esc(l)}</span>`)).join('');
    $('#hero-titulo').setAttribute('aria-label', `${titulo} · ${tx.hero_linea || `${N} Puruándiro`}`);
    $('#hero-linea').textContent = tx.hero_linea || 'Gym · Puruándiro';
    $('#hero-eslogan').textContent = s.eslogan || 'Transforma tu cuerpo y tu vida.';
    $('#hero-acciones').innerHTML = `
      ${(d.planes || []).length ? '<a class="boton boton-oro" href="#planes">Planes y precios</a>' : ''}
      ${ws ? `<a class="boton boton-borde" href="${esc(wa(ws, `Hola, quiero información sobre ${N}.`))}" target="_blank" rel="noopener">${I.wa} Escríbenos</a>` : ''}`;
    const POS = [
      { x: '13%', y: '34%', w: 'clamp(110px, 16vw, 260px)', prof: 26, vel: -0.35, d: '.25s', t: '6s', r1: '-14deg', r2: '-4deg', k: 'pesa' },
      { x: '87%', y: '30%', w: 'clamp(90px, 13vw, 220px)', prof: 34, vel: -0.5, d: '.4s', t: '7s', r1: '8deg', r2: '24deg', k: 'disco' },
      { x: '28%', y: '78%', w: 'clamp(56px, 7vw, 120px)', prof: 12, vel: -0.15, d: '.55s', t: '5s', r1: '-4deg', r2: '6deg', k: 'disco', atras: true },
      { x: '74%', y: '78%', w: 'clamp(70px, 9vw, 150px)', prof: 20, vel: -0.25, d: '.7s', t: '6.5s', r1: '6deg', r2: '-8deg', k: 'rusa' },
    ];
    $('#hero-vasos').innerHTML = POS.map((p, i) => `<div class="vaso-flota ${p.atras ? 'atras' : ''}" style="--x:${p.x};--y:${p.y};--w:${p.w};--prof:${p.prof};--vel:${p.vel};--d:${p.d};--t:${p.t};--r1:${p.r1};--r2:${p.r2}"><div>${window.SG.equipoSVG(p.k, `h${i}`)}</div></div>`).join('')
      + Array.from({ length: 18 }, (_, i) => {
        const c = ['#F2C14E', '#FFE49A', '#E2AE37', '#ffffff'][i % 4];
        return `<i class="particula" style="--x:${(i * 61) % 100}%;--y:${60 + ((i * 37) % 40)}%;--t:${3 + (i % 5) * 2}px;--c:${c};--dur:${9 + (i % 7)}s;--d:${-(i * 1.3)}s"></i>`;
      }).join('');

    // ---------- Cinta ----------
    const palabras = lista(tx.marquesina);
    if (palabras.length) {
      let reps = palabras;
      while (reps.length < 8) reps = reps.concat(palabras);
      const pista = reps.map((p) => `<span><b>${esc(p)}</b>${I.estrella}</span>`).join('');
      secciones.push(`<section class="cinta" id="cinta" aria-label="${esc(palabras.join(', '))}">
        <div class="cinta-banda" aria-hidden="true"><div class="cinta-pista">${pista}${pista}</div></div>
        <div class="cinta-banda" aria-hidden="true"><div class="cinta-pista">${pista}${pista}</div></div>
      </section>`);
    }

    // ---------- Manifiesto ----------
    if (tx.manifiesto) {
      let marca = false;
      const pals = String(tx.manifiesto).split(/\s+/).filter(Boolean).map((w) => {
        let palabra = w;
        const abre = palabra.startsWith('*');
        if (abre) { marca = true; palabra = palabra.slice(1); }
        const cierra = /\*[.,:;!?]*$/.test(palabra);
        palabra = palabra.replace(/\*/g, '');
        const html = `<span class="pal ${marca ? 'marca' : ''}">${esc(palabra)}</span>`;
        if (cierra) marca = false;
        return html;
      }).join(' ');
      const gotas = Array.from({ length: 16 }, (_, i) => `<i class="gota" style="--x:${(i * 53) % 100}%;--t:${5 + (i % 4) * 4}px;--c:${['#E2AE37', '#13110E', '#C9CDD2', '#F2C14E'][i % 4]};--dur:${5 + (i % 5)}s;--d:${-(i * 0.7)}s"></i>`).join('');
      secciones.push(`<section class="manifiesto" id="manifiesto">
        <div class="manifiesto-fijo">
          <div class="manifiesto-lluvia" aria-hidden="true">${gotas}</div>
          <div><span class="manifiesto-etq">${esc(N)} · Puruándiro</span><p class="manifiesto-texto">${pals}</p></div>
          <div class="manifiesto-vaso manifiesto-disco" aria-hidden="true">${window.SG.equipoSVG('disco', 'man')}</div>
        </div>
      </section>`);
    }

    // ---------- Bloque dorado ----------
    const tit = String(tx.bloque_titulo || 'El dolor es temporal.').trim().split(/\s+/);
    const lineas = tit.length <= 3 ? tit : [tit.slice(0, Math.ceil(tit.length / 3)).join(' '), tit.slice(Math.ceil(tit.length / 3), Math.ceil((2 * tit.length) / 3)).join(' '), tit.slice(Math.ceil((2 * tit.length) / 3)).join(' ')];
    const POS_ST = [['5%', '16%', '-8deg'], ['74%', '13%', '7deg'], ['8%', '80%', '5deg'], ['70%', '85%', '-6deg'], ['26%', '6%', '-3deg'], ['42%', '93%', '4deg']];
    const stickers = lista(tx.etiquetas).slice(0, 6).map((t, i) => `<span class="sticker" style="--x:${POS_ST[i][0]};--y:${POS_ST[i][1]};--r:${POS_ST[i][2]}">${esc(t)}</span>`).join('');
    const ad = [['pesa', '78%', '34%', 'clamp(90px,12vw,190px)', '-18deg', 30], ['disco', '4%', '40%', 'clamp(70px,9vw,140px)', '12deg', 22], ['rusa', '84%', '60%', 'clamp(64px,7vw,120px)', '-10deg', 16], ['rayo', '16%', '60%', 'clamp(36px,4vw,64px)', '14deg', 40]];
    secciones.push(`<section class="bloque" id="bloque">
      ${ad.map(([k, x, y, w, r, prof]) => `<div class="adorno" style="--x:${x};--y:${y};--w:${w};--r:${r};--prof:${prof}" aria-hidden="true">${ADORNOS[k]}</div>`).join('')}
      ${stickers}
      <div class="bloque-centro">
        <h2 class="bloque-titulo" data-rev>${lineas.map((l, k) => `<span class="l${k + 1}">${esc(l)}</span>`).join('')}${tx.bloque_script ? `<span class="bloque-script">${esc(tx.bloque_script)}</span>` : ''}</h2>
        <div class="bloque-acciones" data-rev style="--i:2">
          ${(d.planes || []).length ? '<a class="boton boton-negro" href="#planes">Planes y precios</a>' : ''}
          ${ent.nombre ? '<a class="boton boton-oscuro-borde" href="#entrenador">Tu entrenador</a>' : ''}
        </div>
      </div>
    </section>`);

    // ---------- Planes (precio normal y de estudiante) ----------
    const planes = d.planes || [];
    if (planes.length) {
      nav.push(['planes', 'Planes']);
      const base = (n) => String(n || '').replace(/\s*\(?estudiantes?\)?\s*$/i, '').trim();
      const grupos = [];
      planes.forEach((p) => {
        const est = /estudiante/i.test(p.nombre);
        let g = grupos.find((x) => x.nombre.toLowerCase() === base(p.nombre).toLowerCase());
        if (!g) { g = { nombre: base(p.nombre), dias: p.duracion_dias }; grupos.push(g); }
        if (est) g.est = p; else { g.normal = p; g.dias = p.duracion_dias; g.descripcion = p.descripcion; }
      });
      if (d.precio_visita) grupos.unshift({ nombre: 'Visita', dias: 1, normal: { precio: d.precio_visita }, est: d.precio_visita_estudiante ? { precio: d.precio_visita_estudiante } : null, descripcion: 'Entrena un día sin membresía.' });
      const dest = grupos.findIndex((g) => /^mes|mensual/i.test(g.nombre));
      const durTxt = (n) => (Number(n) === 1 ? '1 día' : Number(n) === 7 ? '1 semana · 7 días' : Number(n) === 15 ? '15 días' : Number(n) === 30 ? '1 mes · 30 días' : `${n} días`);
      secciones.push(`<section class="planes" id="planes">
        <div class="planes-cab">
          <div><span class="etiqueta-sec" data-rev>Membresías</span><h2 class="titulo-sec" data-rev style="--i:1">Planes y precios</h2></div>
          <p data-rev style="--i:2">Precios claros, sin inscripción escondida. Si eres estudiante, muestra tu credencial vigente y pagas menos.</p>
        </div>
        <div class="planes-rejilla">
          ${grupos.map((g, i) => {
            const pn = g.normal || g.est;
            return `<article class="plan-t ${i === dest ? 'destacado' : ''}" data-rev style="--i:${i % 4}">
              ${i === dest ? '<span class="plan-sello">El favorito</span>' : ''}
              <h3>${esc(g.nombre)}</h3>
              <p class="precio">${esc(dinero(pn.precio))}<small>MXN</small></p>
              <p class="dur">${esc(durTxt(g.dias))}</p>
              ${g.est && g.normal ? `<p class="plan-est"><span>Estudiante</span><b>${esc(dinero(g.est.precio))}</b></p>` : ''}
              ${g.descripcion ? `<p>${esc(g.descripcion)}</p>` : ''}
            </article>`;
          }).join('')}
        </div>
        <div class="planes-notas" data-rev>
          ${s.pago ? `<p class="planes-nota"><span class="icono-billete" aria-hidden="true">$</span><span><b>Pago en ${esc(String(s.pago).toLowerCase().replace(/^solo /, ''))}</b> directamente en recepción.</span></p>` : ''}
          ${s.horario ? `<p class="planes-nota">${I.reloj}<span>${esc(String(s.horario).split('\n').map((l) => l.trim()).filter((l) => l && !/cerrado/i.test(l)).join(' · '))}</span></p>` : ''}
        </div>
      </section>`);
    }

    // ---------- Entrenador ----------
    if (ent.nombre) {
      nav.push(['entrenador', 'Entrenador']);
      const partes = String(ent.nombre).trim().split(/\s+/);
      const corte = partes.length > 2 ? partes.length - 2 : 1;
      const l1 = partes.slice(0, corte).join(' '), l2 = partes.slice(corte).join(' ');
      const tel = ent.telefono || ws;
      const ig = urlOk(s.instagram);
      const usuarioIg = ig ? (ig.match(/instagram\.com\/([^/?#]+)/i) || [])[1] : '';
      secciones.push(`<section class="entrenador" id="entrenador">
        <div class="entrenador-foto" data-rev>
          <div class="entrenador-marco">
            ${ent.foto ? `<img src="${esc(ent.foto)}" alt="${esc(ent.nombre)}, entrenador de ${esc(N)}" loading="lazy">`
              : `<div class="entrenador-vacio"><img src="img/gold-logo-icono.png" alt="" loading="lazy"><span>Foto próximamente</span></div>`}
          </div>
          <span class="entrenador-chapa">Coach</span>
        </div>
        <div class="entrenador-info">
          <span class="etiqueta-sec" data-rev>Tu entrenador</span>
          <h2 class="entrenador-nombre" data-rev style="--i:1"><span>${esc(l1)}</span><span>${esc(l2)}</span></h2>
          <p class="entrenador-rol" data-rev style="--i:2">${esc(ent.rol || 'Entrenador · Instructor de piso')}</p>
          ${ent.texto ? `<p class="entrenador-texto" data-rev style="--i:2">${esc(ent.texto)}</p>` : ''}
          <ul class="entrenador-datos" data-rev style="--i:3">
            ${lista(ent.especialidades || 'Rutinas personalizadas, Técnica en pesas, Principiantes bienvenidos').map((x) => `<li>${esc(x)}</li>`).join('')}
          </ul>
          <div class="entrenador-acciones" data-rev style="--i:3">
            ${tel ? `<a class="boton boton-wa" href="${esc(wa(tel, `Hola ${partes[0]}, vi la página de ${N} y quiero información.`))}" target="_blank" rel="noopener">${I.wa} WhatsApp</a>
            <a class="boton boton-borde" href="tel:${esc(digitos(tel))}">${I.tel} ${esc(tel)}</a>` : ''}
            ${ig ? `<a class="boton boton-ig" href="${esc(ig)}" target="_blank" rel="noopener">${I.ig} @${esc(usuarioIg || 'instagram')}</a>` : ''}
          </div>
        </div>
      </section>`);
    }

    // ---------- Barra y tienda ----------
    if (mal.length) {
      nav.push(['tienda', 'Tienda']);
      const top = mal.slice(0, 5);
      const slides = top.map((m, i) => {
        const nombre = m.nombre || '';
        const palabra = nombre.split(/\s+/)[0] || nombre;
        const ingr = lista(m.ingredientes).slice(0, 5);
        const burb = Array.from({ length: 10 }, (_, k) => {
          const ang = (k / 10) * Math.PI * 2;
          const rx = 22 + (k % 3) * 6, ry = 30 + (k % 4) * 5;
          return `<i style="--x:${50 + Math.cos(ang) * rx}%;--y:${48 + Math.sin(ang) * ry}%;--t:${8 + (k % 4) * 7}px;--c:${k % 3 === 0 ? 'rgba(255,255,255,.75)' : k % 3 === 1 ? mezclar(m.color, '#ffffff', 0.45) : mezclar(m.color, '#000000', 0.3)};--d:${k * 40}ms;--dur:${3 + (k % 4)}s"></i>`;
        }).join('');
        return `<article class="sabor ${i === 0 ? 'activo' : ''}" data-i="${i}" style="--c:${esc(m.color)}" aria-label="${esc(nombre)}, ${esc(dinero(m.precio))}">
          <p class="sabor-palabra" aria-hidden="true">${esc(palabra)}</p>
          <div class="sabor-burbujas" aria-hidden="true">${burb}</div>
          <div class="sabor-info">
            <p class="sabor-num"><b>${String(i + 1).padStart(2, '0')}</b>/ ${String(top.length).padStart(2, '0')}</p>
            ${m.etiqueta ? `<span class="sabor-tag">${esc(m.etiqueta)}</span>` : ''}
            <h3 class="sabor-nombre">${esc(nombre)}</h3>
            ${m.descripcion ? `<p class="sabor-desc">${esc(m.descripcion)}</p>` : ''}
            ${ingr.length ? `<ul class="sabor-ingr">${ingr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          </div>
          <div class="sabor-vaso"><div>${vaso(m, `s${i}`)}</div></div>
          <div class="sabor-precio">
            <p class="precio-grande">${esc(dinero(m.precio))}<small>MXN</small></p>
            ${m.unidad ? `<p class="proteina"><b>${esc(m.unidad)}</b></p>` : m.proteina_g ? `<p class="proteina"><b>${esc(m.proteina_g)} g</b>de proteína</p>` : ''}
            ${m.extra ? `<p class="sabor-extra">${esc(m.extra)}</p>` : ''}
          </div>
        </article>`;
      }).join('');
      secciones.push(`<section class="barra-intro" id="tienda">
          <span class="etiqueta-sec" data-rev>En recepción</span>
          <h2 class="titulo-sec" data-rev style="--i:1">${esc(tx.malteadas_titulo || 'Barra y suplementos')}</h2>
          ${tx.malteadas_texto ? `<p class="texto-sec" data-rev style="--i:2">${esc(tx.malteadas_texto)}</p>` : ''}
        </section>
        <section class="escaparate" id="escaparate" style="--n:${top.length};--sabor:${esc(top[0].color)}">
          <div class="escena" id="escena" style="--sabor:${esc(top[0].color)}">
            <div class="escena-humo" aria-hidden="true"><i></i><i></i><i></i></div>
            ${slides}
            ${top.length > 1 ? `<nav class="escena-puntos" aria-label="Productos">${top.map((m, i) => `<button type="button" data-ir="${i}" class="${i === 0 ? 'activo' : ''}" aria-label="${esc(m.nombre)}"></button>`).join('')}</nav>` : ''}
            <div class="escena-barra" aria-hidden="true"></div>
          </div>
        </section>
        <section class="menu-precios" aria-labelledby="menu-tit">
          <div class="menu-cab"><h3 id="menu-tit" data-rev>Lista de precios</h3><p data-rev style="--i:1">Bebidas, suplementos y snacks para antes o después de entrenar. Cómpralos en recepción${s.pago ? ` · pago en ${esc(String(s.pago).toLowerCase().replace(/^solo /, ''))}` : ''}.</p></div>
          <ul class="menu-lista">${mal.map((m, i) => `<li data-rev style="--i:${i % 3}"><span class="menu-mini" style="--c:${esc(m.color)}">${vaso(m, `m${i}`)}</span>
            <span><strong>${esc(m.nombre)}</strong><small>${esc([m.unidad, m.extra].filter(Boolean).join(' · ') || (m.proteina_g ? `${m.proteina_g} g de proteína` : m.descripcion || ''))}</small></span><em>${esc(dinero(m.precio))}</em></li>`).join('')}</ul>
        </section>`);
    }

    // ---------- Promociones y novedades ----------
    const promos = d.promociones || [];
    const novedades = d.novedades || [];
    if (promos.length || novedades.length) {
      nav.push(['promociones', promos.length ? 'Promos' : 'Novedades']);
      const fecha = (iso) => new Date(`${String(iso).slice(0, 10)}T12:00:00Z`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', timeZone: 'UTC' });
      secciones.push(`<section class="promos" id="promociones">
        ${promos.length ? `<span class="etiqueta-sec" data-rev>Aprovecha</span><h2 class="titulo-sec" data-rev style="--i:1">Promociones</h2>
        <div class="promos-rejilla">${promos.map((p, i) => `<article class="promo-t" data-rev style="--i:${i % 3}">
          ${p.destacada ? '<span class="promo-sello">¡Promo!</span>' : ''}
          ${p.imagen ? `<img src="${esc(p.imagen)}" alt="" loading="lazy">` : ''}
          <div class="promo-cuerpo"><h3>${esc(p.titulo)}</h3>${p.texto ? `<p>${esc(p.texto)}</p>` : ''}
            <div class="promo-pie"><span>${p.vigente_hasta ? `Válida hasta el ${esc(fecha(p.vigente_hasta))}` : 'Por tiempo limitado'}</span>
            ${ws ? `<a href="${esc(wa(ws, `Hola, me interesa la promoción "${p.titulo}".`))}" target="_blank" rel="noopener">Preguntar →</a>` : ''}</div></div>
        </article>`).join('')}</div>` : ''}
        ${novedades.length ? `<div class="novedades"><h3 data-rev>Lo nuevo en el gym</h3><ol>${novedades.map((n, i) => `<li data-rev style="--i:${i % 3}">
          <time>${esc(fecha(n.created_at))}</time><div><h4>${esc(n.titulo)}</h4>${n.texto ? `<p>${esc(n.texto)}</p>` : ''}${n.imagen ? `<img src="${esc(n.imagen)}" alt="" loading="lazy">` : ''}</div></li>`).join('')}</ol></div>` : ''}
      </section>`);
    }

    // ---------- Galería ----------
    const gal = d.galeria || [];
    if (gal.length) {
      nav.push(['galeria', 'Galería']);
      secciones.push(`<section class="galeria" id="galeria">
        <div class="galeria-cab"><div><span class="etiqueta-sec" data-rev>Así se ve</span><h2 class="titulo-sec" data-rev style="--i:1">El gym</h2></div><p data-rev>${tactil ? 'Desliza para ver más →' : 'Arrastra para ver más →'}</p></div>
        <div class="galeria-pista" id="galeria-pista">${gal.map((g, i) => `<button class="foto" type="button" data-foto="${i}"><img src="${esc(g.imagen)}" alt="${esc(g.titulo)}" loading="lazy" draggable="false"><span>${esc(g.titulo)}</span></button>`).join('')}</div>
      </section>`);
    }

    // ---------- Cierre ----------
    const cierre = String(tx.cierre_titulo || 'Transforma tu cuerpo.').trim().split(/\s+/);
    const maps = urlOk(s.maps_url);
    secciones.push(`<section class="cierre" id="cierre">
      <div class="cierre-luz" aria-hidden="true"></div>
      <div>
        <h2 class="cierre-titulo">${cierre.map((w, i) => `<span class="pal" style="--i:${i}">${esc(w)}</span>`).join(' ')}
          ${tx.cierre_script ? `<span class="cierre-script">${esc(tx.cierre_script)}</span>` : ''}</h2>
        <div class="cierre-acciones">
          ${ws ? `<a class="boton boton-oro" href="${esc(wa(ws, `Hola, quiero inscribirme en ${N}.`))}" target="_blank" rel="noopener">${I.wa} Inscríbete por WhatsApp</a>` : ''}
          ${maps ? `<a class="boton boton-borde" href="${esc(maps)}" target="_blank" rel="noopener">${I.pin} Cómo llegar</a>` : ''}
        </div>
      </div>
    </section>`);

    // ---------- Visítanos ----------
    nav.push(['visitanos', 'Visítanos']);
    const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    const corto = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short' }).format(new Date());
    const hoyN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(corto);
    const esHoy = (etq) => {
      const t = etq.toLowerCase();
      if (t.includes(DIAS[hoyN])) return true;
      const rango = t.match(/(lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo)\s+a\s+(lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo)/);
      if (!rango) return false;
      const n = (x) => DIAS.indexOf(x.replace('miercoles', 'miércoles').replace('sabado', 'sábado'));
      const [a, b] = [n(rango[1]), n(rango[2])];
      return a <= b ? hoyN >= a && hoyN <= b : hoyN >= a || hoyN <= b;
    };
    const horario = String(s.horario || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const i = l.indexOf(':');
      return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : [l, ''];
    });
    const contacto = [
      ws && [wa(ws, `Hola, quiero información sobre ${N}.`), I.wa, `WhatsApp ${ws}${ent.nombre && digitos(ent.telefono) === digitos(ws) ? ` · ${String(ent.nombre).split(/\s+/)[0]}` : ''}`],
      s.telefono && [`tel:${digitos(s.telefono)}`, I.tel, `Llamar al ${s.telefono}`],
      s.email && [`mailto:${s.email}`, I.mail, s.email],
      urlOk(s.facebook) && [s.facebook, I.fb, 'Facebook'],
      urlOk(s.instagram) && [s.instagram, I.ig, `Instagram ${((s.instagram.match(/instagram\.com\/([^/?#]+)/i) || [])[1] ? `@${(s.instagram.match(/instagram\.com\/([^/?#]+)/i) || [])[1]}` : '')}`],
      urlOk(s.tiktok) && [s.tiktok, I.tt, 'TikTok'],
    ].filter(Boolean);
    secciones.push(`<section class="visitanos" id="visitanos">
      <span class="etiqueta-sec" data-rev>Te esperamos</span><h2 class="titulo-sec" data-rev style="--i:1">Visítanos</h2>
      <div class="visitanos-rejilla">
        <article class="caja" data-rev><h3>${I.reloj} Horario</h3>
          ${horario.length ? `<dl class="horario">${horario.map(([a, b]) => `<div class="${esHoy(a) ? 'hoy' : ''}"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : '<p>Pregunta por nuestro horario en recepción.</p>'}
          ${s.pago ? `<p class="pago-caja"><b>$</b> Pago: ${esc(s.pago)}</p>` : ''}
        </article>
        <article class="caja" data-rev style="--i:1"><h3>${I.pin} Ubicación</h3>
          <p class="direccion">${esc(s.direccion || 'Puruándiro, Michoacán')}</p>
          ${s.referencia ? `<p class="referencia">${esc(s.referencia)}</p>` : ''}
          ${maps ? `<a class="boton boton-oro" href="${esc(maps)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}
        </article>
        <article class="caja" data-rev style="--i:2"><h3>${I.msg} Contacto</h3>
          ${contacto.length ? `<ul class="contacto">${contacto.map(([h, ic, t]) => `<li><a href="${esc(h)}" ${/^https?:/.test(h) ? 'target="_blank" rel="noopener"' : ''}>${ic}${esc(t)}</a></li>`).join('')}</ul>` : '<p>Visítanos en recepción.</p>'}
        </article>
      </div>
    </section>`);

    $('#secciones').innerHTML = secciones.join('');

    // ---------- Navegación y pie ----------
    const enlaces = nav.map(([id, t]) => `<a href="#${id}" data-sec="${id}">${esc(t)}</a>`).join('');
    $('#nav').innerHTML = enlaces;
    $('#menu-movil').innerHTML = `${enlaces}${estatico ? '' : '<a href="app">Socios</a>'}<small>${esc(N)} Puruándiro</small>`;
    $$('.cab-socios').forEach((a) => { if (estatico) a.remove(); });
    const redes = contacto.filter(([h]) => /^https?:/.test(h));
    $('#pie').innerHTML = `
      <div class="pie-logo"><img src="img/gold-logo.jpg" alt="${esc(N)}" width="600" height="338" loading="lazy"></div>
      <p class="pie-grande" aria-hidden="true">${esc(N)}</p>
      <div class="pie-fila">
        <span>© ${new Date().getFullYear()} ${esc(N)} Puruándiro · Desarrollado por CodeDMF</span>
        ${redes.length ? `<div class="pie-redes">${redes.map(([h, ic, t]) => `<a href="${esc(h)}" target="_blank" rel="noopener" aria-label="${esc(t)}">${ic}</a>`).join('')}</div>` : ''}
        ${estatico ? `<span>${esc(s.direccion || '')}</span>` : '<a href="app">Acceso para socios y personal →</a>'}
      </div>`;
    if (ws) {
      const b = document.createElement('a');
      b.className = 'wa-flota';
      b.href = wa(ws, `Hola, quiero información sobre ${N}.`);
      b.target = '_blank'; b.rel = 'noopener';
      b.setAttribute('aria-label', 'Escríbenos por WhatsApp');
      b.innerHTML = I.wa;
      document.body.appendChild(b);
    }
    return { galeria: gal, colores };
  }

  // =====================================================================
  //  MOVIMIENTO
  // =====================================================================
  function animar(info) {
    const cab = $('#cab');
    const hero = $('.hero');
    const waBtn = $('.wa-flota');
    const manif = $('#manifiesto');
    const palabras = manif ? $$('.pal', manif) : [];
    const escap = $('#escaparate');
    const escena = $('#escena');
    const sabores = escap ? $$('.sabor', escap) : [];
    const puntos = escap ? $$('[data-ir]', escap) : [];
    let actual = 0;

    // Revelado al aparecer
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    $$('[data-rev], .cierre').forEach((el) => io.observe(el));

    // Sección activa en el menú
    const ioNav = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) $$('#nav a').forEach((a) => a.classList.toggle('activo', a.dataset.sec === e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('#nav a').forEach((a) => { const s = document.getElementById(a.dataset.sec); if (s) ioNav.observe(s); });

    // Mouse sobre el hero y el bloque rojo (paralaje)
    if (!tactil && !reducido) {
      const seguir = (zona) => zona && zona.addEventListener('pointermove', (e) => {
        const r = zona.getBoundingClientRect();
        zona.style.setProperty('--mx', (((e.clientX - r.left) / r.width) - 0.5).toFixed(3));
        zona.style.setProperty('--my', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3));
      });
      seguir(hero);
      seguir($('#bloque'));
    }

    // Escaparate: cambiar de sabor
    function ponerSabor(i) {
      if (i === actual || !sabores[i]) return;
      sabores.forEach((s, k) => {
        s.classList.toggle('activo', k === i);
        s.classList.toggle('salio', k < i);
      });
      puntos.forEach((p, k) => p.classList.toggle('activo', k === i));
      const c = sabores[i].style.getPropertyValue('--c');
      escena.style.setProperty('--sabor', c);
      escap.style.setProperty('--sabor', c);
      actual = i;
    }
    puntos.forEach((p) => p.addEventListener('click', () => {
      const i = Number(p.dataset.ir);
      const tope = escap.offsetTop;
      const recorrido = escap.offsetHeight - innerHeight;
      scrollTo({ top: tope + (recorrido * (i + 0.5)) / sabores.length, behavior: reducido ? 'auto' : 'smooth' });
    }));

    // Ciclo de scroll (una vez por cuadro)
    let pendiente = false;
    let ultimoY = scrollY;
    let velocidad = 0;
    function alBajar() {
      pendiente = false;
      const y = scrollY;
      const vh = innerHeight;
      velocidad = velocidad * 0.8 + (y - ultimoY) * 0.2;
      ultimoY = y;
      cab.classList.toggle('solida', y > 40);
      if (waBtn) {
        waBtn.classList.toggle('ver', y > vh * 0.8);
        if (escap) { const r = escap.getBoundingClientRect(); waBtn.classList.toggle('oculto', r.top < vh * 0.5 && r.bottom > vh * 0.5); }
      }
      if (y < vh * 1.2) hero.style.setProperty('--scroll', y.toFixed(1));
      if (reducido) return;
      if (manif) {
        const r = manif.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / (manif.offsetHeight - vh)));
        manif.style.setProperty('--p', p.toFixed(3));
        const n = Math.round(Math.min(1, p * 1.25) * palabras.length);
        palabras.forEach((w, i) => w.classList.toggle('on', i < n));
      }
      if (escap && sabores.length) {
        const r = escap.getBoundingClientRect();
        const rec = escap.offsetHeight - vh;
        const p = Math.min(0.9999, Math.max(0, -r.top / rec));
        escena.style.setProperty('--p', p.toFixed(4));
        const pos = p * sabores.length;
        const i = Math.floor(pos);
        ponerSabor(i);
        const t = pos - i;
        sabores[i].style.setProperty('--desliza', ((0.5 - t) * 14).toFixed(2));
      }
    }
    addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alBajar); } }, { passive: true });
    addEventListener('resize', alBajar);
    alBajar();

    // Cintas: avanzan solas y aceleran con el scroll
    const bandas = $$('.cinta-pista');
    if (bandas.length && !reducido) {
      bandas.forEach((b) => { b.style.animation = 'none'; });
      const estado = bandas.map((b, k) => ({ b, x: k % 2 ? -b.scrollWidth * 0.19 : 0, dir: k % 2 ? 1 : -1, ancho: 0 }));
      let visible = false;
      new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe($('#cinta'));
      let antes = performance.now();
      const paso = (ahora) => {
        const dt = Math.min(0.05, (ahora - antes) / 1000);
        antes = ahora;
        if (visible) {
          const extra = Math.min(900, Math.abs(velocidad) * 22);
          estado.forEach((s) => {
            s.ancho = s.ancho || s.b.scrollWidth / 2;
            s.x += s.dir * (70 + extra) * dt;
            if (s.x <= -s.ancho) s.x += s.ancho;
            if (s.x > 0) s.x -= s.ancho;
            s.b.style.transform = `translate3d(${s.x.toFixed(1)}px,0,0)`;
          });
        }
        velocidad *= 0.92;
        requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
      addEventListener('resize', () => estado.forEach((s) => { s.ancho = 0; }));
    }

    // Stickers que se pueden arrastrar
    $$('.sticker').forEach((st) => {
      let ox = 0, oy = 0, sx = 0, sy = 0, id = null;
      st.addEventListener('pointerdown', (e) => {
        id = e.pointerId; st.setPointerCapture(id); st.classList.add('arrastrando');
        sx = e.clientX - ox; sy = e.clientY - oy;
      });
      st.addEventListener('pointermove', (e) => {
        if (e.pointerId !== id) return;
        ox = e.clientX - sx; oy = e.clientY - sy;
        st.style.translate = `${ox}px ${oy}px`;
      });
      const soltar = () => { id = null; st.classList.remove('arrastrando'); };
      st.addEventListener('pointerup', soltar);
      st.addEventListener('pointercancel', soltar);
    });

    // Galería: arrastrar con el mouse y ver en grande
    const pista = $('#galeria-pista');
    if (pista) {
      let abajo = false, x0 = 0, s0 = 0, movio = false;
      pista.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; abajo = true; movio = false; x0 = e.clientX; s0 = pista.scrollLeft; pista.classList.add('arrastrando'); });
      addEventListener('pointermove', (e) => { if (!abajo) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) movio = true; pista.scrollLeft = s0 - dx; });
      addEventListener('pointerup', () => { abajo = false; pista.classList.remove('arrastrando'); });
      const lb = $('#lightbox');
      const cerrar = () => { lb.hidden = true; document.body.classList.remove('menu-abierto'); };
      $$('[data-foto]', pista).forEach((b) => b.addEventListener('click', (e) => {
        if (movio) { e.preventDefault(); return; }
        const g = info.galeria[Number(b.dataset.foto)];
        $('img', lb).src = g.imagen; $('img', lb).alt = g.titulo; $('figcaption', lb).textContent = g.titulo;
        lb.hidden = false; document.body.classList.add('menu-abierto');
        $('.lightbox-cerrar', lb).focus();
      }));
      lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lightbox-cerrar')) cerrar(); });
      addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) cerrar(); });
    }

    // Menú en celular
    const bMenu = $('#btn-menu');
    const menu = $('#menu-movil');
    const alternar = (abrir) => {
      bMenu.setAttribute('aria-expanded', String(abrir));
      menu.hidden = !abrir;
      document.body.classList.toggle('menu-abierto', abrir);
      bMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    };
    bMenu.addEventListener('click', () => alternar(menu.hidden));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) alternar(false); });
  }

  // =====================================================================
  //  ARRANQUE
  // =====================================================================
  async function iniciar() {
    let d = null;
    try {
      // Con el sistema: datos en vivo. En GitHub Pages (sin servidor): datos-sitio.json
      if (document.documentElement.dataset.modo !== 'estatico') {
        const r = await Promise.race([
          fetch('api/publico/sitio', { credentials: 'same-origin' }),
          new Promise((_, mal) => setTimeout(() => mal(new Error('lento')), 6000)),
        ]);
        if (r.ok) d = await r.json();
      }
    } catch (e) { d = null; }
    if (!d || !d.sitio) {
      try { const r = await fetch('datos-sitio.json', { cache: 'no-cache' }); d = await r.json(); d.estatico = true; } catch (e) { d = null; }
    }
    if (!d || !d.sitio) d = { sitio: {}, malteadas: [], planes: [], promociones: [], novedades: [], galeria: [] };
    const info = render(d);
    const tx = d.sitio.textos || {};
    if (tx.intro === false) quitarIntro(true); else jugarIntro(info.colores);
    animar(info);
    // Si llegó con #seccion en la dirección, ir ahí cuando ya existe
    if (location.hash && location.hash.length > 1) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView(), introCorriendo ? 2100 : 50);
    }
  }
  iniciar();
})();
