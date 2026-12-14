// Componenti condivisi: ricevono i contenuti e restituiscono HTML. Nessun testo di landing qui.
const e = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const img = (name, alt, cls='', eager=false) => `<img class="${cls}" src="assets/${name}.webp" alt="${e(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
const missing = label => `<div class="ph" role="img" aria-label="Foto ${e(label)} non disponibile">Foto ${e(label)} da fornire</div>`;
const cta = (label, ctx, cls='btn') => `<a class="${cls}" href="#contatti" ${Object.entries(ctx).map(([k,v])=>`data-${k}="${e(v)}"`).join(' ')}>${e(label)}</a>`;

exports.header = g => `<header class="site-header"><div class="wrap">
<img class="logo" src="shared/logo/socaf21-payoff-rgb.svg" alt="Socaf, soluzioni per il cleaning" width="132">
<a class="phone" href="${g.phone.href}"><span>Chiama</span> ${g.phone.label}</a></div></header>`;

const field = (id,label,type,auto,extra='') => `<div class="field"><label for="${id}">${label} <span aria-hidden="true">*</span></label>
<input id="${id}" name="${id}" type="${type}" autocomplete="${auto}" required aria-describedby="${id}-err" ${extra}><p class="err" id="${id}-err"></p></div>`;

exports.hero = c => `<section id="hero" class="hero"><div class="hero-bg">${img(c.hero.img,c.hero.alt,'',true)}</div>
<img class="bolla" src="shared/img/bolla.webp" alt="">
<div class="wrap hero-grid">
<div class="hero-copy"><h1>${e(c.hero.h1)}</h1><p>${e(c.hero.sub)}</p></div>
${exports.leadForm(c)}
</div></section>`;

exports.leadForm = c => `<div id="contatti" class="form-card glass-surface">
<h2 id="form-title" tabindex="-1">${e(c.form.title)}</h2><p class="lead">${e(c.form.text)}</p>
<form novalidate aria-labelledby="form-title">
<div class="context" hidden><ul></ul></div>
<div class="row">${field('nome','Nome e cognome','text','name')}${field('azienda','Azienda','text','organization')}</div>
<div class="row">${field('email','Email','email','email')}${field('telefono','Telefono','tel','tel','inputmode="tel"')}</div>
<fieldset class="field offer" aria-describedby="offer-err"><legend>Tipo di richiesta <span aria-hidden="true">*</span></legend><div class="choices">
${[['new','Macchina nuova'],['rental','Macchina a noleggio'],['used','Macchina usata']].map(([v,l])=>`<label><input type="radio" name="offer_type" value="${v}" required><span>${l}</span></label>`).join('')}
</div><p class="err" id="offer-err"></p></fieldset>
<div class="field"><label for="messaggio">Messaggio</label><textarea id="messaggio" name="messaggio" rows="2" placeholder="${e(c.form.placeholder)}"></textarea></div>
<div class="field check"><label><input type="checkbox" id="privacy" name="privacy" required aria-describedby="privacy-err"> <span>Consenso privacy *</span></label><p class="err" id="privacy-err"></p></div>
<button class="btn btn-block" type="submit">${e(c.form.submit)}</button>
<p class="status" role="status" aria-live="polite"></p>
</form><p class="micro">${e(c.form.micro)}</p></div>`;

exports.trust = g => `<section id="trust" class="trust on-red"><div class="wrap">
<h2>${e(g.trust.title)}</h2>
<ul class="logos"><li><img src="shared/logo/socaf21-payoff-rgb-white.svg" alt="Socaf" loading="lazy"></li><li><img src="shared/logo/bottoni-bianco.svg" alt="Bottoni" loading="lazy"></li><li><img src="shared/logo/tecnoclean-bianco.svg" alt="Tecno-Clean" loading="lazy"></li></ul>
<ul class="proofs">${g.trust.items.map(t=>`<li>${e(t)}</li>`).join('')}</ul></div></section>`;

exports.types = c => `<section id="tipologie" class="types"><div class="wrap">
<header class="head"><h2>${e(c.types.title)}</h2><p>${e(c.types.intro)}</p></header>
<ul class="type-grid">${c.types.items.map(t=>`<li class="type-card glass-visual"><div class="media${t.cut?' cut':''}">${t.img?img(t.img,'Lavapavimenti '+t.name):missing(t.name)}</div>
<div class="body"><h3>${e(t.name)}</h3><p>${e(t.text)}</p><p class="tags">${e(t.tags)}</p></div></li>`).join('')}</ul>
<p class="note">${e(c.types.note)}</p>
${cta(c.types.cta,{source:'tipologie',request:'consultation'},'btn btn-ghost')}</div></section>`;

exports.models = c => { const m=c.models; const typeName = id => c.types.items.find(t=>t.id===id).name;
return `<section id="modelli" class="models"><div class="wrap">
<header class="head"><h2>${e(m.title)}</h2><p>${e(m.intro)}</p></header>
<ul class="model-grid">${m.items.map(x=>`<li class="model">
<div class="media${x.cut?' cut':''}">${x.img?img(x.img,x.name):missing(x.name)}</div>
<h3>${e(x.name)}</h3><p class="kind">${e(typeName(x.type))}</p>
<dl>${x.specs.map((v,i)=>`<div><dt>${e(m.labels[i])}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
${cta(m.cta,{source:'modello',model:x.id,type:x.type},'btn')}</li>`).join('')}</ul></div></section>`; };

exports.sectors = c => `<section id="settori" class="sectors"><div class="wrap">
<header class="head"><h2>${e(c.sectors.title)}</h2><p>${e(c.sectors.intro)}</p></header>
<ul class="sector-grid">${c.sectors.items.map(s=>`<li class="sector ${s.big?'big':''} ${s.img?'photo':s.style}">${s.img?img(s.img,''):''}
<div class="body"><h3>${e(s.name)}</h3><p>${e(s.text)}</p>${cta(s.cta,{source:'settore',sector:s.id,request:s.request},'more')}</div></li>`).join('')}</ul></div></section>`;

exports.offers = (c,g) => { const {rental:r,used:u}=c.offers; return `<section id="formule" class="offers"><div class="wrap">
<header class="head"><h2>${e(c.offers.title)}</h2></header>
<div class="offer-grid">
<article class="offer-card on-red"><h3>${e(r.title)}</h3><p>${e(r.lead)}</p>
<dl>${r.plans.map(([t,d])=>`<div><dt>${e(t)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl>
${cta(r.cta,{source:'noleggio',offer:'rental',request:'quote'},'btn btn-white')}
<img class="product" src="assets/la511.webp" alt="" loading="lazy"></article>
<article class="offer-card used">${img('usato','')}<div class="body glass-surface"><h3>${e(u.title)}</h3><p>${e(u.lead)}</p>
${cta(u.cta,{source:'usato',offer:'used',request:'availability'},'btn')}</div></article></div>
<div class="assist"><p>${e(g.assistance.text)}</p>${cta(g.assistance.cta,{source:'assistenza',request:'assistance'},'btn btn-ghost')}</div></div></section>`; };

exports.faq = c => `<section id="faq" class="faq"><div class="wrap narrow"><h2>${e(c.faq.title)}</h2>
${c.faq.items.map(([q,a],i)=>`<div class="qa"><h3><button type="button" aria-expanded="true" aria-controls="a${i}">${e(q)}</button></h3><div class="answer" id="a${i}"><p>${e(a)}</p></div></div>`).join('')}</div></section>`;

exports.finalCta = c => `<section id="cta-finale" class="final on-red"><div class="wrap">
<div><h2>${e(c.finalCta.title)}</h2><p>${e(c.finalCta.text)}</p>${cta(c.finalCta.cta,{source:'cta-finale'},'btn btn-white')}</div>
<div class="final-media"><img class="bolla" src="shared/img/bolla.webp" alt="" loading="lazy"><img class="product" src="assets/la511.webp" alt="Lavapavimenti LA 511-40 BT" loading="lazy"></div></div></section>`;

exports.footer = g => `<footer class="site-footer"><div class="wrap"><img src="shared/logo/socaf21-payoff-rgb.svg" alt="Socaf" width="120" loading="lazy">
<p>${e(g.footer.address)}<br><a href="mailto:${g.footer.email}">${g.footer.email}</a> · <a href="${g.phone.href}">${g.phone.label}</a></p></div></footer>`;

exports.stickyBar = g => `<nav class="sticky" aria-label="Contatti rapidi">
${cta('Richiedi informazioni',{source:'sticky'},'btn')}
<a class="btn btn-ghost" href="${g.phone.href}">Chiama</a>
<button class="btn btn-ghost" type="button" data-whatsapp>WhatsApp</button></nav>`;
