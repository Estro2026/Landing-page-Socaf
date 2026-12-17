// Stato CTA, form dimostrativo, FAQ e tracking mock. Nessun dato lascia il browser.
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const form = $('#contatti form'), N = window.LANDING, family = document.body.dataset.family;
const state = { type: null, model: null, sector: null, request: null, source: null };
const REQUEST = { consultation:'Consulenza', site_visit:'Sopralluogo', demo:'Demo', solution:'Soluzione', information:'Informazioni', quote:'Preventivo noleggio', availability:'Disponibilità usato', assistance:'Assistenza' };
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
  const ok = el.checkValidity() && (el.type === 'checkbox' || !el.required || el.value.trim() !== '');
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

// Grafica Liquid: l'onda (Riflessi 03) ha fili tagliati solo sui due lati. Un lato esce dal bordo della pagina
// (data-side R = destra, specchiata; L = sinistra); l'altro, con un solo punto di contatto, va dietro un elemento opaco
// (data-behind: foto, fascia rossa, CTA finale), appena dentro il suo bordo superiore (data-at top) o inferiore (bottom).
// data-flip ribalta l'onda in verticale. Scala massima 0,7 del file: mai ingrandita. Senza aggancio resta nascosta.
(() => {
const NAT = 1122, H = 890, CY = 480 / 890, BAND = 52 / 890, M = 24, MAXW = Math.round(NAT * .7);
const place = img => {
  const d = img.dataset, vw = document.documentElement.clientWidth, st = img.parentElement.getBoundingClientRect().top;
  const right = d.side === 'R', bottom = d.at === 'bottom', cy = d.flip ? 1 - CY : CY;
  const rects = [...document.querySelectorAll(d.behind)].map(e => e.getBoundingClientRect())
    .filter(r => r.width && r.height).map(r => ({ l: r.left, r: r.right, t: r.top - st, b: r.bottom - st }))
    .sort((a, b) => bottom ? b.b - a.b : a.t - b.t);
  img.classList.remove('is-placed');
  if (!rects.length) return;
  const pref = Math.min(MAXW, Math.round(vw * (vw < 641 ? 1.4 : +d.ratio)));
  const dims = w => { const h = H * w / NAT; return { x: right ? vw - w : w, h, band: BAND * h }; };
  let hit = null, w = pref;
  if (right ? dims(pref).x <= -M : dims(pref).x >= vw + M) hit = rects[0];
  else {
    // l'aggancio più in alto (così l'onda resta visibile sopra il contenuto), a parità quello che consente l'onda più larga
    const ok = (r, w) => { const k = dims(w); return k.x >= r.l + M && k.x <= r.r - M && r.b - r.t >= 2 * (k.band + M); };
    const c = rects.map(r => { for (let w = pref; w >= 220; w -= 6) if (ok(r, w)) return { r, w }; return null; })
      .filter(Boolean).sort((a, b) => a.r.t - b.r.t || b.w - a.w)[0];
    if (c) { hit = c.r; w = c.w; }
  }
  if (!hit) return;
  const { h, band } = dims(w), yc = bottom ? hit.b - band - M : hit.t + band + M;
  img.style.width = w + 'px'; img.style.top = (yc - cy * h) + 'px'; img.classList.add('is-placed');
};
const all = () => document.querySelectorAll('.lq-snake').forEach(place);
addEventListener('resize', all); addEventListener('load', all); document.fonts && document.fonts.ready.then(all); all();
})();
