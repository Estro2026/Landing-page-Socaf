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
    const mob = W < 820;
    const y0 = first.getBoundingClientRect().top + scrollY - top + (mob ? 140 : 300);
    // Come la copertina della brochure V2: una lastra sottile di vetro che scende in archi ampi e,
    // dove attraversa la pagina in diagonale, si gira di taglio (riflesso rosso). Un secondo filo di vetro
    // la incrocia a specchio e chiude le forme a mandorla.
    const lam = mob ? 1500 : 2500, A = W * (mob ? .34 : .36), cx = W * .5;
    const strand = (sign, ph, amp) => { const S = [];
      for (let y = -300; y <= H + 300; y += 6) {
        const t = (y - y0) / lam * 2 * Math.PI + Math.PI / 2 + ph;
        S.push({ x: cx + sign * amp * (Math.sin(t) + .1 * Math.sin(2 * t)), y, t });
      }
      S.forEach((n, i) => { const q = S[Math.min(i + 1, S.length - 1)], o = S[Math.max(i - 1, 0)];
        const dx = q.x - o.x, dy = q.y - o.y, l = Math.hypot(dx, dy) || 1; n.nx = -dy / l; n.ny = dx / l; });
      return S; };
    const main1 = strand(1, 0, A), wire1 = strand(-1, .35, A * .9);
    // Larghezza della lastra: piena dove curva, di taglio dove attraversa (torsione).
    const base = mob ? 120 : 270;
    main1.forEach(n => { const sn = Math.sin(n.t); n.f = Math.sign(sn || 1) * Math.max(Math.pow(Math.abs(sn), 1.4), .015); n.w = base * n.f / 2; });
    wire1.forEach(n => { n.w = (mob ? 5 : 9) * (1 + .6 * Math.sin(n.t * 2)) / 2; });
    const at = (n, u) => (n.x + n.nx * n.w * u).toFixed(1) + ' ' + (n.y + n.ny * n.w * u).toFixed(1);
    const line = (L, u) => 'M' + L.map(n => at(n, u)).join(' L');
    const band = (L, u1, u2) => 'M' + L.map(n => at(n, u1)).join(' L') + ' L' + L.slice().reverse().map(n => at(n, u2)).join(' L') + ' Z';
    // Tratti di taglio: a una torsione sì e una no il riflesso è rosso, nelle altre bianco.
    let red = '', white = '', run = [], idx = 0;
    const flush = () => { if (run.length > 3) { const d = line(run, 0); (idx++ % 2 ? white += d : red += d); } run = []; };
    main1.forEach(n => Math.abs(n.f) < .22 ? run.push(n) : flush()); flush();
    const k = mob ? .55 : 1;
    // Vetro: bordi più densi che sfumano verso il centro trasparente, una luce bianca ampia e una azzurra.
    const tone = [[-1, -.9, .26], [-.9, -.76, .15], [-.76, -.55, .07], [.55, .76, .07], [.76, .9, .15], [.9, 1, .24]];
    const sheet = L => `<g filter="url(#sn-b1)">${tone.map(([a, b, o]) => `<path d="${band(L, a, b)}" fill="rgba(62,104,150,${o})"/>`).join('')}
<path d="${band(L, .45, .78)}" fill="rgba(79,189,247,.12)"/></g>
<path d="${band(L, -.62, -.18)}" fill="#fff" fill-opacity=".55" filter="url(#sn-b6)"/>
<path d="${line(L, -.36)}" fill="none" stroke="#fff" stroke-width="${2 * k}" filter="url(#sn-b1)"/>
<path d="${line(L, -1)}" fill="none" stroke="rgba(0,30,42,.4)" stroke-width="${1 * k}"/>
<path d="${line(L, -.95)}" fill="none" stroke="#fff" stroke-width="${2.4 * k}"/>
<path d="${line(L, 1)}" fill="none" stroke="rgba(0,30,42,.32)" stroke-width="${1 * k}"/>
<path d="${line(L, .92)}" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="${1.8 * k}"/>`;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><filter id="sn-b1" x="-5%" y="-1%" width="110%" height="102%"><feGaussianBlur stdDeviation="${1.4 * k}"/></filter>
<filter id="sn-b3" x="-5%" y="-1%" width="110%" height="102%"><feGaussianBlur stdDeviation="${3 * k}"/></filter>
<filter id="sn-b6" x="-5%" y="-1%" width="110%" height="102%"><feGaussianBlur stdDeviation="${6 * k}"/></filter></defs>
<path d="${line(wire1, 0)}" fill="none" stroke="rgba(0,30,42,.16)" stroke-width="${7 * k}" filter="url(#sn-b6)" transform="translate(0 ${8 * k})"/>
${sheet(wire1)}
${sheet(main1)}
<path d="${red}" fill="none" stroke="#e4002b" stroke-opacity=".6" stroke-linecap="round" stroke-width="${12 * k}" filter="url(#sn-b6)"/>
<path d="${red}" fill="none" stroke="#f33f54" stroke-linecap="round" stroke-width="${3 * k}" filter="url(#sn-b3)"/>
<path d="${white}" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="${8 * k}" filter="url(#sn-b3)"/>
<path d="${red}${white}" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="${1.6 * k}"/>`;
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
