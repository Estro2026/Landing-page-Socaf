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

// Header: capsula scura sulla hero, chiara sul resto della pagina.
const header = $('.site-header');
const hdrH = () => parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 96;
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([en]) => {
    header.classList.toggle('solid', !en.isIntersecting);
  }, { rootMargin: `-${hdrH()}px 0px 0px 0px` }).observe($('.hero-bg'));
  // Comparsa morbida delle sezioni, solo se l'utente non ha chiesto meno movimento.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion');
    const rv = new IntersectionObserver(ens => ens.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(el => rv.observe(el));
  }
}

// Mobile: il logo fisso senza capsula usa la versione a colori sui fondi chiari e quella bianca su scuro, rosso e foto.
const mq = matchMedia('(max-width: 820px)'), logo = $('.hdr-logo');
const lum = c => { const m = (c.match(/[\d.]+/g) || []).map(Number); if (m.length < 3 || (m.length > 3 && m[3] < .5)) return null;
  const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
const underLogo = () => {
  if (!mq.matches) { header.classList.remove('on-light'); return; }
  const r = logo.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  // Si scorre la pila di elementi sotto il logo, dal più alto: il primo fondo pieno decide.
  const stack = document.elementsFromPoint(x, y).filter(n => !header.contains(n) && !n.closest('.preview-flag, .sticky'));
  let light = true;
  for (const n of stack) {
    if (n.tagName === 'IMG') { if (n.closest('.cut')) { light = true; break; } light = false; break; }
    if (n.matches('.on-red, .dark, .sector.red, .sector.photo')) { light = false; break; }
    if (n.matches('.sector.glass')) { light = true; break; }
    const cs = getComputedStyle(n);
    if (/url\(/.test(cs.backgroundImage)) { light = false; break; }
    const l = lum(cs.backgroundColor); if (l !== null) { light = l > .4; break; }
  }
  header.classList.toggle('on-light', light);
};
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { underLogo(); ticking = false; }); } }, { passive: true });
addEventListener('resize', underLogo); document.fonts.ready.then(underLogo); underLogo();

// Titoli su una riga: dal tablet in su, se il titolo non entra, il corpo si riduce quanto basta.
const fit = () => $$('.one-line').forEach(h => { h.style.fontSize = '';
  if (innerWidth >= 768 && h.scrollWidth > h.clientWidth) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * h.clientWidth / h.scrollWidth * .99) + 'px'; });
document.fonts.ready.then(fit); addEventListener('resize', fit); fit();

const bar = $('.sticky');
const size =() => document.body.style.setProperty('--sticky', (bar.offsetHeight || 0) + 'px');
addEventListener('resize', size); size();
// La barra si nasconde mentre si scrive, per non coprire campi con la tastiera aperta.
form.addEventListener('focusin', e => e.target.matches('input:not([type=radio]):not([type=checkbox]),textarea') && document.body.classList.add('typing'));
form.addEventListener('focusout', () => document.body.classList.remove('typing'));
})();
