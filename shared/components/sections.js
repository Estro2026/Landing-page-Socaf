// Componenti condivisi: ricevono i contenuti e restituiscono HTML. Nessun testo di landing qui.
const e = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const img = (name, alt, cls='', eager=false) => `<img class="${cls}" src="assets/${name}.webp" alt="${e(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
// testo con **grassetto** e {{parole sulla stessa riga}}
const rich = s => e(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\{\{(.+?)\}\}/g,'<span class="nowrap">$1</span>');
const missing = label => `<div class="ph" role="img" aria-label="Foto ${e(label)} non disponibile">Foto ${e(label)} da fornire</div>`;
const cta = (label, ctx, cls='btn') => `<a class="${cls}" href="#contatti" ${Object.entries(ctx).map(([k,v])=>`data-${k}="${e(v)}"`).join(' ')}>${e(label)}</a>`;
// Vetro liquido: forma estratta dalla brochure V2, solo decorativa.
const ribbon = cls => `<img class="ribbon ${cls}" src="shared/img/glass-ribbon.webp" alt="" aria-hidden="true" loading="lazy" decoding="async">`;
// Grafica Liquid (Riflessi di Sara, 17/12/2026), solo decorativa e mai ingrandita: la inserisce build.js secondo
// shared/liquid.json o landings/<slug>/layout.json; app.js la aggancia agli elementi che ne nascondono le estremità.
// onda (Riflessi 03): un lato esce dalla pagina, l'altro va dietro un elemento opaco (behind).
// arco (Riflessi 01): il lato esce dalla pagina, il bordo alto va dietro «top», quello basso dietro «bottom».
exports.liquid = o => o.img === 'arco'
  ? `<img class="liquid lq-arc" src="shared/img/liquid/arco.webp" alt="" aria-hidden="true" width="736" height="1254" data-side="${o.side}" data-top="${e(o.top)}" data-bottom="${e(o.bottom)}"${o.avoid === false ? '' : ' data-avoid'} loading="lazy" decoding="async">${o.fallback ? exports.liquid({...o.fallback, fallback: 1}) : ''}`
  : `<img class="liquid lq-snake${o.fallback ? ' lq-fallback' : ''}" src="shared/img/liquid/onda.webp" alt="" aria-hidden="true" width="1122" height="890" data-side="${o.side}" data-behind="${e(o.behind)}" data-ratio="${o.ratio || .8}"${o.at ? ` data-at="${o.at}"` : ''}${o.pick ? ` data-pick="${o.pick}"` : ''}${o.avoid === false ? '' : ' data-avoid'}${o.gap ? ` data-gap="${o.gap}"` : ''}${o.mobile === false ? ' data-mobile="0"' : ''}${o.flip === false ? '' : ' data-flip="1"'} loading="lazy" decoding="async">`;
// I nomi dei marchi non vanno a capo; la «e» che li precede resta con il marchio.
const brand = s => s.replace(/(e )?Tecno Clean/g, m => `<span class="nowrap">${m.replace(/ /g, '&nbsp;')}</span>`);
const socialIcon = { facebook: '<path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/>', instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>', linkedin: '<path fill="currentColor" d="M4.5 9h3v11h-3zM6 3.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6M10 9h2.9v1.5c.4-.8 1.4-1.7 3-1.7 3.1 0 3.6 2 3.6 4.7V20h-3v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3z"/>', youtube: '<path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8M10 15V9l5.2 3z"/>', x: '<path fill="currentColor" d="M17.6 3.5h3l-6.6 7.5 7.7 9.5h-6l-4.7-6-5.4 6h-3l7-8L2.3 3.5h6.2l4.3 5.6zm-1 15.3h1.7L7.5 5.2H5.7z"/>' };
const eyebrow = (g, id) => { const n = g.nav.find(([k]) => k === id); return n ? `<p class="eyebrow">${e(n[1])}</p>` : ''; };
const phoneIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';

exports.header = g => `<header class="site-header" id="top">
<div class="hdr-shell">
<a class="hdr-logo" href="#hero" aria-label="Socaf, soluzioni per il cleaning: torna all'inizio"><img class="logo-w" src="shared/logo/socaf21-payoff-rgb-white.svg" alt="" width="118" height="42"><img class="logo-c" src="shared/logo/socaf21-payoff-rgb.svg" alt="" width="118" height="42"></a>
<a class="hdr-phone" href="${g.phone.href}" aria-label="Chiama il numero verde ${g.phone.label}">${phoneIcon}<span class="lbl" aria-hidden="true">Numero verde</span><span class="num">${g.phone.label}</span></a>
${cta('Richiedi informazioni',{source:'header'},'btn btn-sm hdr-cta')}
</div></header>`;

const field = (id,label,type,auto,extra='',req=true) => `<div class="field"><label for="${id}">${label}${req?' <span aria-hidden="true">*</span>':''}</label>
<input id="${id}" name="${id}" type="${type}" autocomplete="${auto}"${req?' required':''} aria-describedby="${id}-err" ${extra}><p class="err" id="${id}-err"></p></div>`;

// WhatsApp: link reale solo con numero confermato in shared/content.json; altrimenti avviso di anteprima.
const wa = (g, label, cls = '') => g.whatsapp
  ? `<a class="${cls}" href="https://wa.me/${g.whatsapp}" target="_blank" rel="noopener" data-whatsapp>${label}</a>`
  : `<button class="${cls}" type="button" data-whatsapp>${label}</button>`;
const micro = (txt, g) => e(txt).replace(e(g.phone.label), `<a href="${g.phone.href}">${e(g.phone.label)}</a>`).replace('WhatsApp', wa(g, 'WhatsApp', 'link-btn'));
exports.hero = (c, g) => `<section id="hero" class="hero${c.hero.cut?'':' is-photo'}"><div class="wrap hero-grid">
<div class="hero-stage">
<div class="hero-bg" aria-hidden="true">${img(c.hero.img,'','',true)}</div>
${ribbon('r-hero')}${ribbon('r-hero2')}
<div class="hero-copy"><h1>${e(c.hero.h1)}</h1><p class="sub">${e(c.hero.sub)}</p>${cta('Richiedi informazioni',{source:'hero'},'btn hero-cta')}</div>
<figure class="hero-machine"><span class="hm">${img(c.hero.cut||c.hero.img,c.hero.alt,'',true)}</span></figure>
</div>
${exports.leadForm(c, g)}
</div></section>`;

exports.leadForm = (c, g) => `<div id="contatti" class="form-card glass-surface">
<h2 id="form-title" tabindex="-1">${e(c.form.title)}</h2><p class="lead">${e(c.form.text)}</p>
<form novalidate aria-labelledby="form-title">
<div class="context" hidden><ul></ul></div>
<div class="row">${field('nome','Nome e cognome','text','name')}${field('azienda','Azienda','text','organization')}</div>
<div class="row">${field('email','Email','email','email')}${field('telefono','Telefono','tel','tel','inputmode="tel"',c.form.phone_required!==false)}</div>
<fieldset class="field offer" aria-describedby="offer-err"><legend>Tipo di richiesta <span aria-hidden="true">*</span></legend><div class="choices">
${[['new','Macchina nuova'],['rental','Macchina a noleggio'],['used','Macchina usata']].map(([v,l])=>`<label><input type="radio" name="offer_type" value="${v}" required><span>${l}</span></label>`).join('')}
</div><p class="err" id="offer-err"></p></fieldset>
<div class="field"><label for="messaggio">Messaggio</label><textarea id="messaggio" name="messaggio" rows="2" placeholder="${e(c.form.placeholder)}"></textarea></div>
<div class="field check"><label><input type="checkbox" id="privacy" name="privacy" required aria-describedby="privacy-err"> <span>Consenso <a href="${g.privacy_url}" target="_blank" rel="noopener">privacy<span class="sr-only"> (si apre in una nuova scheda)</span></a> *</span></label><p class="err" id="privacy-err"></p></div>
<button class="btn btn-block" type="submit">${e(c.form.submit)}</button>
<p class="status" role="status" aria-live="polite"></p>
</form><p class="micro">${micro(c.form.micro, g)}</p></div>`;

exports.trust = g => `<section id="trust" class="trust on-red"><div class="wrap">
<h2>${brand(e(g.trust.title))}</h2>
<ul class="logos"><li><img src="shared/logo/socaf21-payoff-rgb-white.svg" alt="Socaf" loading="lazy"></li></ul>
<ul class="proofs">${g.trust.items.map(t=>`<li class="glass-tint">${e(t)}</li>`).join('')}</ul></div></section>`;

// Confronto tra due tipologie principali: macro-card affiancate con foto, punti e tag.
const compare = c => `<div class="compare-grid">${c.types.compare.map(t=>`<article class="compare-card glass-visual reveal"><div class="media${t.cut?' cut':''}"${t.pos?` style="--pos:${e(t.pos)}"`:''}>${img(t.img,(c.alt_noun||'')+' '+t.name)}</div>
<div class="body"><h3>${e(t.name)}</h3><ul class="points">${t.points.map(p=>`<li>${e(p)}</li>`).join('')}</ul><p class="tags">${e(t.tags)}</p></div></article>`).join('')}</div>
${c.types.others?`<h3 class="types-sub reveal">${e(c.types.others)}</h3>`:''}`;
exports.types = (c,g) => `<section id="tipologie" class="types light"><div class="wrap">
<header class="head wide reveal">${eyebrow(g,'tipologie')}<h2 class="one-line">${e(c.types.title)}</h2><p>${e(c.types.intro)}</p></header>
${c.types.compare?compare(c):''}<ul class="type-grid n${c.types.items.length}">${c.types.items.map(t=>`<li class="type-card glass-visual reveal"><div class="media${t.cut?' cut':''}"${t.pos?` style="--pos:${e(t.pos)}"`:''}>${t.img?img(t.img,(c.alt_noun||'Lavapavimenti')+' '+t.name):missing(t.name)}</div>
<div class="body"><h3>${e(t.name)}</h3><p>${e(t.text)}</p><p class="tags">${e(t.tags)}</p></div></li>`).join('')}
<li class="type-foot on-red reveal"><p class="note">${e(c.types.note)}</p>
${cta(c.types.cta,{source:'tipologie',request:'consultation'},'btn btn-white')}</li></ul></div></section>`;

exports.models = (c,g) => { const m=c.models; const typeName = id => [...(c.types.compare||[]),...c.types.items].find(t=>t.id===id).name;
return `<section id="modelli" class="models light"><div class="wrap">
<header class="head reveal">${eyebrow(g,'modelli')}<h2>${e(m.title)}</h2>${m.intro?`<p>${e(m.intro)}</p>`:''}</header>
<ul class="model-grid n${m.items.length}">${m.items.map(x=>`<li class="model glass-visual reveal">
<div class="media${x.cut?' cut':''}">${x.img?img(x.img,x.name):missing(x.name)}</div>
<div class="model-body"><p class="kind">${e(x.kind||typeName(x.type))}</p><h3>${e(x.name)}</h3>
<dl>${x.specs.map((v,i)=>`<div><dt>${e(m.labels[i])}</dt><dd>${rich(v)}</dd></div>`).join('')}</dl>
${cta(m.cta,{source:'modello',model:x.id,type:x.type},'btn')}</div></li>`).join('')}</ul></div></section>`; };

exports.sectors = (c,g) => `<section id="settori" class="sectors light"><div class="wrap">
<header class="head wide reveal">${eyebrow(g,'settori')}<h2 class="one-line">${e(c.sectors.title)}</h2>${c.sectors.intro?`<p>${e(c.sectors.intro)}</p>`:''}</header></div>
<ul class="sector-grid n${c.sectors.items.length}${c.sectors.layout?' l-'+e(c.sectors.layout):''}">${c.sectors.items.map(s=>`<li class="sector s-${e(s.id)} ${s.img?'photo text-'+(s.text_pos||'bottom'):s.style}"${s.pos?` style="--pos:${e(s.pos)}"`:''}>${s.img?img(s.img,''):''}
<div class="body"><h3>${e(s.name)}</h3><p>${e(s.text)}</p>${cta(s.cta,{source:'settore',sector:s.id,request:s.request},'more')}</div></li>`).join('')}</ul></section>`;

exports.offers = (c,g) => { const {rental:r,used:u}=c.offers; return `<section id="formule" class="offers light">
<div class="wrap offers-head">${eyebrow(g,'formule')}<h2 class="reveal">${e(c.offers.title)}</h2></div>
<div class="wrap offer-grid"${c.offers.minRatio?` style="--media-min:${+c.offers.minRatio}"`:''}>
<article class="offer rental on-red reveal"><div class="offer-media"${(c.offers.pos||{}).rental?` style="--pos:${e(c.offers.pos.rental)}"`:''}>${img((c.offers.img||{}).rental||'noleggio','')}</div><div class="offer-body"><h3>${e(r.title)}</h3><p class="offer-lead">${e(r.lead)}</p>
<dl class="plans">${r.plans.map(([t,d])=>{const i=t.indexOf(', ');return `<div class="glass-tint"><dt>${i>0?`<span class="plan-name">${e(t.slice(0,i))}<span class="sr-only">,</span></span> <span class="plan-time">${e(t.slice(i+2))}</span>`:e(t)}</dt><dd>${e(d)}</dd></div>`}).join('')}</dl>
${cta(r.cta,{source:'noleggio',offer:'rental',request:'quote'},'btn btn-white')}</div></article>
<article class="offer used glass-visual reveal"><div class="offer-media"${(c.offers.pos||{}).used?` style="--pos:${e(c.offers.pos.used)}"`:''}>${img((c.offers.img||{}).used||'usato','')}</div><div class="offer-body"><h3>${e(u.title)}</h3><p class="offer-lead">${e(u.lead)}</p>
${cta(u.cta,{source:'usato',offer:'used',request:'availability'},'btn')}</div></article></div>
<div class="assist"><div class="wrap"><p>${e(g.assistance.text)}</p>${cta(g.assistance.cta,{source:'assistenza',request:'assistance'},'btn btn-line')}</div></div></section>`; };

exports.faq = (c,g) => `<section id="faq" class="faq light"><div class="wrap faq-grid">
<header class="head reveal">${eyebrow(g,'faq')}<h2>${e(c.faq.title)}</h2></header>
<div class="faq-list glass-visual reveal">${c.faq.items.map(([q,a],i)=>`<div class="qa"><h3><button type="button" aria-expanded="true" aria-controls="a${i}">${e(q)}</button></h3><div class="answer" id="a${i}"><p>${rich(a)}</p></div></div>`).join('')}</div></div></section>`;

exports.finalCta = c => `<section id="cta-finale" class="final on-red${c.finalCta.photo?' is-photo':''}${c.finalCta.onRed?' is-onred':''}"><div class="wrap">
<div class="final-copy reveal"><h2>${e(c.finalCta.title)}</h2><p>${e(c.finalCta.text)}</p>${cta(c.finalCta.cta,{source:'cta-finale'},'btn btn-white')}</div>
<div class="final-media"><img class="product" src="assets/${c.finalCta.img}.webp"${c.finalCta.onRed?` style="--photo-bg:${e(c.finalCta.onRed)}"`:''} alt="${e(c.finalCta.alt)}" loading="lazy" decoding="async"></div></div></section>`;

exports.footer = g => `<footer class="site-footer"><div class="wrap">
<div class="ft-cols">
<div class="ft-brand"><img src="shared/logo/socaf21-payoff-rgb-white.svg" alt="Socaf, soluzioni per il cleaning" width="118" height="42" loading="lazy"></div>
<div><h4>Contatti</h4><ul><li>Numero verde <a class="strong" href="${g.phone.href}">${g.phone.label}</a></li><li><a href="mailto:${g.footer.email}">${g.footer.email}</a></li><li>${e(g.footer.address)}</li></ul></div>
<div><h4>In questa pagina</h4><ul>${g.nav.map(([id,l])=>`<li><a href="#${id}">${e(l)}</a></li>`).join('')}</ul></div>
</div>
<div class="ft-bottom"><div class="ft-legal">${g.footer.legal.map(t=>`<p>${e(t)}</p>`).join('')}
<p class="ft-policy">${g.footer.policies.map(([l,u])=>`<a href="${u}" target="_blank" rel="noopener">${e(l)}<span class="sr-only"> (si apre in una nuova scheda)</span></a>`).join('')}</p></div>
<ul class="ft-social" aria-label="Socaf sui social">${g.social.map(([k,l,u])=>`<li><a href="${u}" target="_blank" rel="noopener" aria-label="${e(l)} (si apre in una nuova scheda)"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">${socialIcon[k]}</svg></a></li>`).join('')}</ul></div></div></footer>`;

exports.stickyBar = g => `<nav class="sticky" aria-label="Contatti rapidi">
${cta('Richiedi informazioni',{source:'sticky'},'btn')}
<a class="btn btn-glass" href="${g.phone.href}">Chiama</a>
${wa(g, 'WhatsApp', 'btn btn-glass')}</nav>`;
