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
// Con data-avoid l'onda non copre titoli e introduzioni delle sezioni chiare (Sara, 17/12/2026). Della grafica si usa una maschera
// ridotta dei pixel visibili; il punto di contatto scorre lungo l'elemento di aggancio finché nessun pixel tocca un testo.
const AVOID = 'section.light .head > *', G = 8, PAD = 10, MASKS = {};
const mask = src => {
  if (MASKS[src]) return MASKS[src].pts;
  const im = new Image(); MASKS[src] = { pts: null }; im.onload = () => {
    const c = document.createElement('canvas'), cw = Math.ceil(NAT / G), ch = Math.ceil(H / G); c.width = cw; c.height = ch;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0, cw, ch); const a = x.getImageData(0, 0, cw, ch).data, pts = [];
    for (let y = 0; y < ch; y++) for (let k = 0; k < cw; k++) if (a[(y * cw + k) * 4 + 3] > 20) pts.push([(k + .5) / cw, (y + .5) / ch]);
    MASKS[src].pts = pts; all();
  }; im.src = src; return null;
};
const hits = (pts, left, top, w, h, fx, fy, texts) => {
  let n = 0;
  for (const [u, v] of pts) {
    const px = left + (fx ? 1 - u : u) * w, py = top + (fy ? 1 - v : v) * h;
    for (const t of texts) if (px >= t.l && px <= t.r && py >= t.t && py <= t.b) { n++; break; }
  }
  return n;
};
// data-gap: distanza minima dai testi in px (predefinita PAD)
const textRects = (st, pad = PAD) => [...document.querySelectorAll(AVOID)].map(e => e.getBoundingClientRect()).filter(r => r.width && r.height)
  .map(r => ({ l: r.left - pad, r: r.right + pad, t: r.top - st - pad, b: r.bottom - st + pad }));
const place = img => {
  const d = img.dataset, vw = document.documentElement.clientWidth, st = img.parentElement.getBoundingClientRect().top;
  const right = d.side === 'R', bottom = d.at === 'bottom', cy = d.flip ? 1 - CY : CY;
  const rects = [...document.querySelectorAll(d.behind)].map(e => e.getBoundingClientRect())
    .filter(r => r.width && r.height).map(r => ({ l: r.left, r: r.right, t: r.top - st, b: r.bottom - st }))
    .sort((a, b) => d.pick === 'last' ? b.b - a.b : a.t - b.t);
  img.classList.remove('is-placed');
  if (!rects.length) return;
  const pref = Math.min(MAXW, Math.round(vw * (vw < 641 ? 1.4 : +d.ratio)));
  const dims = w => { const h = H * w / NAT; return { x: right ? vw - w : w, h, band: BAND * h }; };
  // candidati: per ogni aggancio (in ordine di preferenza) la larghezza più grande che entra; con il contatto fuori pagina
  // (mobile) vale solo il primo aggancio
  let cands = [];
  if (right ? dims(pref).x <= -M : dims(pref).x >= vw + M) cands = [{ r: rects[0], w: pref }];
  else {
    // l'aggancio più in alto (così l'onda resta visibile sopra il contenuto) o, con data-pick=last, il più in basso; a parità quello che consente l'onda più larga
    const ok = (r, w) => { const k = dims(w); return k.x >= r.l + M && k.x <= r.r - M && r.b - r.t >= 2 * (k.band + M); };
    cands = rects.map(r => { for (let w = pref; w >= 220; w -= 6) if (ok(r, w)) return { r, w }; return null; })
      .filter(Boolean).sort((a, b) => (d.pick === 'last' ? b.r.b - a.r.b : a.r.t - b.r.t) || b.w - a.w);
  }
  if (!cands.length) return;
  const pts = 'avoid' in d ? mask(img.currentSrc || img.src) : null;
  const texts = textRects(st, +d.gap || PAD);
  let best = null;
  const tryAt = (r, w) => {
    const { h, band } = dims(w), y0 = bottom ? r.b - band - M : r.t + band + M, y1 = bottom ? r.t + band + M : r.b - band - M;
    const step = y1 >= y0 ? 8 : -8;
    for (let yc = y0; step > 0 ? yc <= y1 : yc >= y1; yc += step) {
      const top = yc - cy * h, n = pts ? hits(pts, right ? vw - w : 0, top, w, h, right, !!d.flip, texts) : 0;
      if (!best || n < best.n) best = { n, w, top };
      if (!n || !pts) return true;
    }
    return false;
  };
  // prima la larghezza preferita su ogni aggancio; se il testo resta coperto, l'onda si riduce (passi di 36 px, minimo 300)
  if (!cands.some(c => tryAt(c.r, c.w)) && pts) {
    const off = cands.length === 1 && (right ? dims(cands[0].w).x <= -M : dims(cands[0].w).x >= vw + M);
    const ok = (r, w) => { const k = dims(w); return off || (k.x >= r.l + M && k.x <= r.r - M && r.b - r.t >= 2 * (k.band + M)); };
    outer: for (const c of cands) for (let w = c.w - 36; w >= 300; w -= 36) if (ok(c.r, w) && tryAt(c.r, w)) break outer;
  }
  img.style.width = best.w + 'px'; img.style.top = best.top + 'px'; img.classList.add('is-placed');
};
// Arco (Riflessi 01, 736×1254): il lato sinistro del file esce dalla pagina (data-side L, o R specchiato); i fili tagliati
// del bordo alto (x 290–712) vanno dietro un elemento di data-top, quelli del bordo basso (x 120–230) dietro uno di
// data-bottom (in ordine di preferenza). Si usa la scala più piccola che entra, mai oltre 1. Se non entra, compare
// l'onda di riserva che segue (.lq-fallback).
const AW = 736, AH = 1254, TOPX = [290, 712], BOTX = [120, 230], E = 8;
const rectsOf = (sel, st) => [...new Set(sel.split(/,(?![^(]*\))/).flatMap(q => [...document.querySelectorAll(q)]))]
  .map(e => e.getBoundingClientRect()).filter(r => r.width && r.height)
  .map(r => ({ l: r.left, r: r.right, t: r.top - st, b: r.bottom - st }));
// Se dal bordo pagina l'arco non entra, si sposta verso l'interno (dx) purché anche i fili tagliati del lato
// (righe 823–1253) restino dentro l'elemento di arrivo: l'estremità bassa finisce tutta dietro quell'elemento.
const SIDEY = 823;
const arc = img => {
  const d = img.dataset, vw = document.documentElement.clientWidth, st = img.parentElement.getBoundingClientRect().top, R = d.side === 'R';
  const xs = ([a, b], s, dx) => R ? [vw - dx - b * s, vw - dx - a * s] : [dx + a * s, dx + b * s];
  const inX = (r, [a, b]) => a >= r.l + E && b <= r.r - E;
  const tops = rectsOf(d.top, st), bots = rectsOf(d.bottom, st);
  img.classList.remove('is-placed');
  // con data-avoid l'arco non copre i testi: se nessuna posizione lo consente resta nascosto e compare l'onda di riserva
  const pts = 'avoid' in d ? mask(img.currentSrc || img.src) : null;
  if ('avoid' in d && !pts) return;
  const texts = pts ? textRects(st, +d.gap || PAD) : [];
  for (const b of bots) for (let s = .4; s <= 1.0001; s += .01) {
    const h = AH * s;
    for (const t of tops) for (let dx = 0; dx <= vw / 2; dx += 4) {
      const edge = R ? vw - dx : dx;
      if (dx && !(edge >= b.l + E && edge <= b.r - E)) continue;
      if (!inX(b, xs(BOTX, s, dx)) || !inX(t, xs(TOPX, s, dx))) continue;
      const lo = Math.max(t.t + M, b.t + M - h, dx ? b.t + M - SIDEY * s : -Infinity), hi = Math.min(t.b - M, b.b - M - h);
      if (lo > hi) continue;
      let y = lo;
      if (pts) { y = null; for (let yy = lo; yy <= hi; yy += 8) if (!hits(pts, R ? vw - dx - AW * s : dx, yy, AW * s, h, R, false, texts)) { y = yy; break; } }
      if (y === null) continue;
      img.style.width = Math.round(AW * s) + 'px'; img.style.top = y + 'px';
      img.style[R ? 'right' : 'left'] = dx + 'px'; img.classList.add('is-placed'); return;
    }
  }
};
const all = () => {
  document.querySelectorAll('.lq-arc').forEach(arc);
  document.querySelectorAll('.lq-snake').forEach(i => {
    const p = i.previousElementSibling;
    if (i.classList.contains('lq-fallback') && p && p.classList.contains('is-placed')) i.classList.remove('is-placed'); else place(i);
  });
};
addEventListener('resize', all); addEventListener('load', all); document.fonts && document.fonts.ready.then(all); all();
})();
