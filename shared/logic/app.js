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
  const draw = () => {
    const W = main.clientWidth, H = main.scrollHeight, key = W + 'x' + H;
    if (key === last || !W) return; last = key;
    const top = main.getBoundingClientRect().top + scrollY;
    const first = $('main > section.light'); if (!first) return;
    const y0 = first.getBoundingClientRect().top + scrollY - top + (W < 820 ? 140 : 300);
    const mob = W < 820;
    // Linea guida come nella copertina della brochure: archi lunghi e ampi, un po' asimmetrici.
    // A y0 il nastro è al suo punto più a destra, accanto al titolo della prima sezione chiara.
    const lam = mob ? 1500 : 2400, A = W * (mob ? .3 : .33), cx = W * .5;
    const S = [];
    for (let y = -200; y <= H + 200; y += 5) {
      const t = (y - y0) / lam * 2 * Math.PI + Math.PI / 2;
      S.push([cx + A * Math.sin(t) + W * .05 * Math.sin(2 * t + .6), y, t]);
    }
    // Nastro di vetro a sezione costante, come la forma "a gancio" delle pagine interne della brochure:
    // corpo trasparente, bordi azzurri, riflessi bianchi laterali e rifrazioni rosse morbide.
    const R = (mob ? 70 : 150) / 2, N = [];
    S.forEach(([x, y, t], i) => {
      const q = S[Math.min(i + 1, S.length - 1)], o = S[Math.max(i - 1, 0)];
      const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
      N.push({ x, y, nx: -dy / l, ny: dx / l, t });
    });
    const off = (d) => 'M' + N.map(n => (n.x + n.nx * d).toFixed(1) + ' ' + (n.y + n.ny * d).toFixed(1)).join(' L');
    const wire = 'M' + N.map(n => { const d = R + (mob ? 30 : 64) + (mob ? 14 : 30) * Math.sin(n.t * 1.5 + 1);
      return (n.x + n.nx * d).toFixed(1) + ' ' + (n.y + n.ny * d).toFixed(1); }).join(' L');
    const k = mob ? .5 : 1, c = off(0), sw = (v, extra = '') => `fill="none" stroke-linecap="round" stroke-width="${v}" ${extra}`;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs>
<filter id="sn-b1" x="-5%" y="-1%" width="110%" height="102%"><feGaussianBlur stdDeviation="${1.2 * k}"/></filter>
<filter id="sn-b4" x="-5%" y="-1%" width="110%" height="102%"><feGaussianBlur stdDeviation="${4 * k}"/></filter>
<filter id="sn-b12" x="-5%" y="-1%" width="110%" height="102%"><feGaussianBlur stdDeviation="${12 * k}"/></filter>
<filter id="sn-b20" x="-10%" y="-2%" width="120%" height="104%"><feGaussianBlur stdDeviation="${20 * k}"/></filter></defs>
<path d="${c}" ${sw(2 * R, `stroke="rgba(0,30,42,.08)" filter="url(#sn-b20)" transform="translate(0 ${30 * k})"`)}/>
<g filter="url(#sn-b1)">
<path d="${c}" ${sw(2 * R, 'stroke="rgba(110,165,215,.5)"')}/>
<path d="${c}" ${sw(2 * R - 8 * k, 'stroke="rgba(246,250,253,.86)"')}/>
<path d="${c}" ${sw(2 * R - 22 * k, 'stroke="rgba(236,244,250,.5)"')}/></g>
<path d="${off(-R * .42)}" ${sw(R * .7, 'stroke="rgba(150,192,230,.42)" filter="url(#sn-b12)"')}/>
<path d="${off(R * .5)}" ${sw(R * .55, 'stroke="rgba(70,130,210,.2)" filter="url(#sn-b12)"')}/>
<path d="${off(R * .28)}" ${sw(R * .42, `stroke="#e4002b" stroke-opacity=".34" stroke-dasharray="${mob ? '120 900' : '260 1600'}" filter="url(#sn-b12)"`)}/>
<path d="${off(-R * .74)}" ${sw(9 * k, 'stroke="#fff" filter="url(#sn-b4)"')}/>
<path d="${off(-R * .74)}" ${sw(2.5 * k, 'stroke="#fff"')}/>
<path d="${off(R * .8)}" ${sw(4 * k, 'stroke="rgba(255,255,255,.85)" filter="url(#sn-b1)"')}/>
<path d="${off(-R)}" ${sw(1 * k, 'stroke="rgba(0,30,42,.16)"')}/>
<path d="${off(R)}" ${sw(1.2 * k, 'stroke="rgba(2,60,130,.28)"')}/>
<path d="${wire}" ${sw(2.4 * k, 'stroke="#fff"')}/>
<path d="${wire}" ${sw(.9 * k, 'stroke="rgba(0,30,42,.2)" transform="translate(1.5 1.5)"')}/>`;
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
