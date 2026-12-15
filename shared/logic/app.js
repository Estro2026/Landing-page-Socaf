// Stato CTA, form dimostrativo, FAQ e tracking mock. Nessun dato lascia il browser.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const form = $('#contatti form'), N = window.LANDING, family = document.body.dataset.family;
const state = { type: null, model: null, sector: null, request: null, source: null };
const REQUEST = { consultation:'Consulenza', site_visit:'Sopralluogo', demo:'Demo', solution:'Soluzione', quote:'Preventivo noleggio', availability:'Disponibilità usato', assistance:'Assistenza' };
const events = window.mockEvents = [];
const track = (event, extra = {}) => events.push({ event, mock: true, landing_family: family, offer_type: form.offer_type.value || null,
  model_id: state.model, type_id: state.type, sector_id: state.sector, request_type: state.request, cta_source: state.source, ...extra });

function renderContext() {
  const items = [['model', state.model && 'Modello: ' + N.models[state.model]], ['type', state.type && 'Tipologia: ' + N.types[state.type]],
    ['sector', state.sector && 'Settore: ' + N.sectors[state.sector]], ['request', state.request && 'Richiesta: ' + REQUEST[state.request]]].filter(x => x[1]);
  const box = $('.context', form); box.hidden = !items.length;
  $('ul', box).replaceChildren(...items.map(([key, label]) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = label + ' ✕'; b.setAttribute('aria-label', 'Rimuovi ' + label);
    b.onclick = () => { state[key] = null; if (key === 'model') state.type = null; renderContext(); $('#form-title').focus(); };
    li.append(b); return li;
  }));
}

$$('a[href="#contatti"][data-source]').forEach(a => a.addEventListener('click', ev => {
  ev.preventDefault();
  const d = a.dataset;
  state.source = d.source;
  // Il contesto nuovo sostituisce quello precedente solo se la CTA ne porta uno; i campi compilati restano.
  if (d.model || d.sector || d.request) Object.assign(state, { model: d.model || null, type: d.type || null, sector: d.sector || null, request: d.request || null });
  if (d.offer) form.querySelector(`[value="${d.offer}"]`).checked = true;
  renderContext(); track('lead_cta_click');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('#contatti').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  $('#form-title').focus({ preventScroll: true });
}));

const MSG = { nome:'Inserisci nome e cognome.', azienda:'Inserisci l’azienda.', email:'Inserisci un’email valida.', telefono:'Inserisci un numero di telefono.', privacy:'Il consenso è necessario.' };
function check(el) {
  const ok = el.checkValidity() && (el.type === 'checkbox' || el.value.trim() !== '');
  el.setAttribute('aria-invalid', !ok); $('#' + el.id + '-err').textContent = ok ? '' : MSG[el.id];
  return ok;
}
const fields = Object.keys(MSG).map(id => $('#' + id));
fields.forEach(el => el.addEventListener('change', () => el.hasAttribute('aria-invalid') && check(el)));
form.addEventListener('change', ev => { if (ev.target.name === 'offer_type') $('#offer-err').textContent = ''; });
form.addEventListener('input', () => { if (!events.some(e => e.event === 'lead_form_start')) track('lead_form_start'); });

const status = $('.status', form), button = $('[type=submit]', form);
form.addEventListener('submit', ev => {
  ev.preventDefault();
  if (button.disabled) return;
  const bad = fields.filter(el => !check(el));
  const noOffer = !form.offer_type.value;
  $('#offer-err').textContent = noOffer ? 'Scegli il tipo di richiesta.' : '';
  if (noOffer) bad.push(form.querySelector('[name=offer_type]'));
  status.className = 'status'; status.textContent = '';
  if (bad.length) { bad.sort((a, b) => a.compareDocumentPosition(b) & 2 ? 1 : -1)[0].focus(); return; }
  button.disabled = true; status.textContent = 'Invio in corso…';
  setTimeout(() => {
    button.disabled = false;
    const fail = new URLSearchParams(location.search).has('fail');
    status.classList.toggle('bad', fail);
    status.textContent = fail ? 'Invio non riuscito (simulazione). I dati sono ancora qui: riprova.' : 'Dimostrazione: richiesta compilata correttamente. Nessun dato è stato inviato.';
    if (!fail) track('Ads_form_submit');
  }, 700);
});

$$('.qa button').forEach(b => {
  const answer = $('#' + b.getAttribute('aria-controls'));
  const set = open => { b.setAttribute('aria-expanded', open); answer.hidden = !open; };
  set(false); b.addEventListener('click', () => set(answer.hidden));
});

$$('[data-whatsapp]').forEach(w => w.addEventListener('click', () => { track('lead_whatsapp_click'); if (w.tagName === 'BUTTON') alert('Anteprima: numero WhatsApp da confermare.'); }));
$$('a[href^="tel:"]').forEach(a => a.addEventListener('click', () => track('lead_phone_click')));

// Header: capsula scura sulla hero, chiara sul resto della pagina; menu e voce attiva.
const header = $('.site-header'), menu = $('.hdr-menu'), nav = $('#hdr-nav');
const hdrH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 96;
if ('IntersectionObserver' in window) {
  const links = new Map($$('a', nav).map(a => [a.getAttribute('href').slice(1), a]));
  new IntersectionObserver(([en]) => {
    header.classList.toggle('solid', !en.isIntersecting);
    if (en.isIntersecting) links.forEach(l => l.removeAttribute('aria-current'));
  }, { rootMargin: `-${hdrH()}px 0px 0px 0px` }).observe($('.hero-bg'));
  const spy = new IntersectionObserver(ens => ens.forEach(en => {
    if (!en.isIntersecting) return;
    links.forEach(l => l.removeAttribute('aria-current')); links.get(en.target.id).setAttribute('aria-current', 'location');
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  // Comparsa morbida delle sezioni, solo se l'utente non ha chiesto meno movimento.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion');
    const rv = new IntersectionObserver(ens => ens.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(el => rv.observe(el));
  }
}
const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
menu.addEventListener('click', () => { const open = !nav.classList.contains('open'); nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); });
$$('a', nav).forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
document.addEventListener('click', ev => { if (!ev.target.closest('.hdr-shell')) closeMenu(); });

// Serpente di vetro: un nastro unico che scende lungo la pagina. Si vede nelle sezioni chiari
// (trasparenti) e passa dietro quelle colorate, che sono opache. Decorativo, fuori dall'albero accessibile.
(() => {
  const main = $('main'); if (!main) return;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'snake'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
  main.prepend(svg);
  let last = '';
  const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t;
    return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); };
  const draw = () => {
    const W = main.clientWidth, H = main.scrollHeight, key = W + 'x' + H;
    if (key === last || !W) return; last = key;
    const top = main.getBoundingClientRect().top + scrollY;
    const zones = $$('main > section.light').map(s => { const r = s.getBoundingClientRect(); return [r.top + scrollY - top, r.height]; });
    if (!zones.length) return;
    const mob = W < 820, xr = W * (mob ? .86 : .84), xl = W * (mob ? .12 : .14);
    // Punti di passaggio: in ogni sezione chiara il nastro entra in alto a destra (accanto al titolo) e scende verso sinistra.
    const pts = [[xl, zones[0][0] - 400]];
    zones.forEach(([y, h], i) => {
      pts.push([i % 2 ? xl + W * .06 : xr, y + Math.min(h * .3, 320)]);
      pts.push([i % 2 ? xr : xl, y + h * .82]);
    });
    const z = zones[zones.length - 1]; pts.push([W * .5, z[0] + z[1] + 400]);
    const P = [pts[0], ...pts, pts[pts.length - 1]], S = [];
    for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < 48; k++) { const t = k / 48;
      S.push([cr(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0], t), cr(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1], t)]); }
    // Larghezza variabile: dove si stringe il nastro "ruota", come le forme della brochure.
    const base = mob ? 64 : 150, N = [];
    let s = 0;
    S.forEach((p, i) => {
      const q = S[Math.min(i + 1, S.length - 1)], o = S[Math.max(i - 1, 0)];
      if (i) s += Math.hypot(p[0] - o[0], p[1] - o[1]);
      let dx = q[0] - o[0], dy = q[1] - o[1]; const l = Math.hypot(dx, dy) || 1;
      const tw = Math.cos(s / (mob ? 560 : 980) * Math.PI);
      N.push({ p, nx: -dy / l, ny: dx / l, w: base * (.12 + .88 * Math.abs(tw)) / 2, fold: Math.abs(tw) < .45 });
    });
    const at = (n, u) => (n.p[0] + n.nx * n.w * u).toFixed(1) + ' ' + (n.p[1] + n.ny * n.w * u).toFixed(1);
    const line = u => 'M' + N.map(n => at(n, u)).join(' L');
    const band = (u1, u2, list = N) => 'M' + list.map(n => at(n, u1)).join(' L') + ' L' + list.slice().reverse().map(n => at(n, u2)).join(' L') + ' Z';
    let folds = '', run = [];
    N.forEach(n => { if (n.fold) run.push(n); else { if (run.length > 2) folds += band(.35, 1, run); run = []; } });
    if (run.length > 2) folds += band(.35, 1, run);
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><filter id="sn-sh" x="-10%" y="-2%" width="120%" height="104%"><feGaussianBlur stdDeviation="${mob ? 8 : 16}"/></filter>
<filter id="sn-soft"><feGaussianBlur stdDeviation="${mob ? .5 : .8}"/></filter><filter id="sn-glow"><feGaussianBlur stdDeviation="${mob ? 2 : 4}"/></filter></defs>
<path d="${band(-1, 1)}" fill="rgba(0,30,42,.11)" filter="url(#sn-sh)" transform="translate(0 ${mob ? 14 : 30})"/>
<g filter="url(#sn-soft)">
<path d="${band(-1, -.55)}" fill="rgba(2,85,179,.13)"/>
<path d="${band(-.55, .2)}" fill="rgba(255,255,255,.82)"/>
<path d="${band(.2, .78)}" fill="rgba(79,189,247,.2)"/>
<path d="${band(.78, 1)}" fill="rgba(0,30,42,.1)"/>
<path d="${line(-1)}" fill="none" stroke="#fff" stroke-width="${mob ? 1.6 : 2.6}"/>
<path d="${line(1)}" fill="none" stroke="#4fbdf7" stroke-opacity=".65" stroke-width="${mob ? 1 : 1.6}"/></g>
<path d="${line(-.3)}" fill="none" stroke="#fff" stroke-width="${mob ? 3 : 6}" stroke-linecap="round" filter="url(#sn-glow)"/>
<path d="${folds}" fill="#f33f54" fill-opacity=".5" filter="url(#sn-glow)"/>`;
  };
  let tm; const later = () => { clearTimeout(tm); tm = setTimeout(draw, 120); };
  new ResizeObserver(later).observe(main); addEventListener('load', draw); draw();
})();

const bar = $('.sticky');
const size =() => document.body.style.setProperty('--sticky', (bar.offsetHeight || 0) + 'px');
addEventListener('resize', size); size();
// La barra si nasconde mentre si scrive, per non coprire campi con la tastiera aperta.
form.addEventListener('focusin', e => e.target.matches('input:not([type=radio]):not([type=checkbox]),textarea') && document.body.classList.add('typing'));
form.addEventListener('focusout', () => document.body.classList.remove('typing'));
})();
