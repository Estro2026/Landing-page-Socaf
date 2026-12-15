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

// Serpente di vetro: un solo nastro (ritaglio della brochure V2) che scende dalla hero alla CTA finale.
// È diviso in una fetta per sezione, tutte con le stesse coordinate di pagina: ogni fetta sta sopra lo
// sfondo della sua sezione e sotto i contenuti, così il nastro attraversa anche le sezioni colorate senza tagli.
// Decorativo, fuori dall'albero accessibile.
(() => {
  const main = $('main'), src = main?.dataset.ribbon; if (!src) return;
  const secs = $$('main > section');
  const boxes = secs.map(s => { const d = document.createElement('div'); d.className = 'snake'; d.setAttribute('aria-hidden', 'true'); s.append(d); return d; });
  let last = '';
  const draw = () => {
    const W = main.clientWidth, H = main.scrollHeight, key = W + 'x' + H;
    if (key === last || !W) return; last = key;
    const top = main.getBoundingClientRect().top + scrollY;
    const rects = secs.map(s => { const r = s.getBoundingClientRect(); return [r.top + scrollY - top, r.bottom + scrollY - top]; });
    const mob = W < 820, D = mob ? 700 : 1000, xr = W * (mob ? .92 : .88), xl = W * (mob ? .2 : .4);
    // Termina nelle FAQ con l'estremità sfumata: la CTA finale resta senza grafica (richiesta di Sara).
    const fin = secs.findIndex(s => s.id === 'cta-finale'), end = (fin > 0 ? rects[fin][0] : rects[rects.length - 1][1]) - (mob ? 120 : 200);
    const n = Math.max(1, Math.floor(end / D)), step = end / n;
    const pieces = [];
    for (let i = 0; i < n; i++) {
      const y = i * step, x0 = i % 2 ? xl : xr, x1 = i % 2 ? xr : xl, dx = x1 - x0, len = Math.hypot(dx, step) / .78;
      const ang = -Math.atan2(dx, step) * 180 / Math.PI, h = Math.round(len), w = Math.round(h * 337 / 992);
      pieces.push({ l: (x0 + x1) / 2 - w / 2, t: y + step / 2 - h / 2, w, h, ang, flip: i % 2, r: h / 2 + 10 });
    }
    boxes.forEach((b, k) => {
      const [s0, s1] = rects[k];
      b.innerHTML = k === fin ? '' : pieces.filter(p => p.t + p.h / 2 + p.r > s0 && p.t + p.h / 2 - p.r < s1).map(p =>
        `<img class="ribbon" src="${src}" alt="" width="${p.w}" height="${p.h}" decoding="async" style="left:${Math.round(p.l)}px;top:${Math.round(p.t - s0)}px;height:${p.h}px;transform:rotate(${p.ang.toFixed(1)}deg)${p.flip ? ' scaleX(-1)' : ''}">`).join('');
    });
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
