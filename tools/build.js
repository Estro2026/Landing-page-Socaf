// Genera dist/<slug>/index.html (solo preview privata). Uso: node tools/build.js
// Varianti di test facoltative: landings/<slug>/variants.json, ognuna in dist/<variante>/ con lo stesso contenuto.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname,'..'), p = (...a) => path.join(root,...a);
const s = require(p('shared/components/sections.js'));
const global_ = JSON.parse(fs.readFileSync(p('shared/content.json'),'utf8'));
const ver = Date.now().toString(36); // evita CSS/JS vecchi in cache durante la review
const out = p('dist'); fs.rmSync(out,{recursive:true,force:true});
const slugs = fs.readdirSync(p('landings')).filter(x => fs.existsSync(p('landings',x,'content.json')));
// Ordine standard delle sezioni dopo la hero; ogni chiave corrisponde all'ancora della sezione.
// Struttura definitiva (Sara, 17/12/2026) = test lavapavimenti-test-noleggio: noleggio e usato sotto la hero, trust prima delle FAQ.
const ORDER = ['offers','types','models','sectors','trust','faq','finalCta'];
// Toni della struttura definitiva: trust blu notte, Noleggio e usato in una schermata (desktop).
const TONES = {trust:'dark', offers:'fit'};
const ANCHOR = {types:'tipologie', models:'modelli', sectors:'settori', offers:'formule', faq:'faq'};
// Tipologie, modelli e settori in un solo contenitore con fondo unico, ciascuna con i suoi spazi standard (Sara, 17/12/2026).
const GROUPS = [['types','models','sectors']];
const LIQUID = JSON.parse(fs.readFileSync(p('shared/liquid.json'),'utf8'));
const built = [];
const render = (slug, c, outSlug, order, tones = TONES, layout = {}) => {
  const d = p('dist',outSlug);
  fs.cpSync(p('landings',slug,'assets'), path.join(d,'assets'), {recursive:true});
  for (const [from,to] of [['shared/assets/logo','logo'],['shared/assets/img','img'],['shared/assets/fonts','fonts'],['shared/styles','styles'],['shared/logic','logic']])
    if (fs.existsSync(p(from))) fs.cpSync(p(from), path.join(d,'shared',to), {recursive:true});
  // Il menu del footer segue l'ordine reale delle sezioni.
  const pos = id => order.findIndex(k => ANCHOR[k] === id);
  const g = {...global_, nav: [...global_.nav].sort((a,b) => pos(a[0]) - pos(b[0]))};
  const names = {types:Object.fromEntries([...(c.types.compare||[]),...c.types.items].map(t=>[t.id,t.name])), models:Object.fromEntries(c.models.items.map(t=>[t.id,t.name])), sectors:Object.fromEntries(c.sectors.items.map(t=>[t.id,t.name]))};
  const sec = {trust:()=>s.trust(g), types:()=>s.types(c,g), models:()=>s.models(c,g), sectors:()=>s.sectors(c,g), offers:()=>s.offers(c,g), faq:()=>s.faq(c,g), finalCta:()=>s.finalCta(c)};
  const html = `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><title>${c.title}</title>
${['tokens','base','sections'].map(n=>`<link rel="stylesheet" href="shared/styles/${n}.css?v=${ver}">`).join('\n')}</head>
<body data-family="${c.slug}"${outSlug!==slug?` data-variant="${outSlug}"`:''}${Object.entries(tones).map(([k,v])=>` data-tone-${k}="${v}"`).join('')}>
<a class="skip" href="#contatti">Vai al modulo</a>
${s.header(g)}
<main>${s.hero(c,g)}${body(order, sec, layout)}</main>
${s.footer(g)}${s.stickyBar(g)}
<p class="preview-flag">Anteprima privata · nessun invio reale</p>
<script>window.LANDING=${JSON.stringify(names).replace(/</g,'\\u003c')}</script>
<script src="shared/logic/app.js?v=${ver}" defer></script></body></html>`;
  fs.writeFileSync(path.join(d,'index.html'), html);
  built.push(outSlug);
};
// Sezioni dopo la hero: grafica Liquid inserita in apertura di sezione; i gruppi (layout.json → groups) condividono un contenitore.
const body = (order, sec, layout) => {
  const lq = layout.liquid || LIQUID;
  const html = Object.fromEntries(order.map(k => [k, sec[k]().replace(/^(<section id="([^"]+)"[^>]*>)/, (m, open, id) => open + (lq[id] || []).map(s.liquid).join(''))]));
  const groups = layout.groups || GROUPS;
  return order.map(k => {
    const gr = groups.find(x => x.includes(k));
    if (!gr) return html[k];
    if (gr[0] !== k) return '';
    return `<div class="sec-group">${gr.map(x => html[x]).join('')}</div>`;
  }).join('');
};
for (const slug of slugs) {
  const lf = p('landings',slug,'layout.json'), layout = fs.existsSync(lf) ? JSON.parse(fs.readFileSync(lf,'utf8')) : {};
  const c = JSON.parse(fs.readFileSync(p('landings',slug,'content.json'),'utf8'));
  render(slug, c, slug, ORDER, TONES, layout);
  const vf = p('landings',slug,'variants.json');
  if (fs.existsSync(vf)) for (const v of JSON.parse(fs.readFileSync(vf,'utf8'))) {
    if (v.order.length !== ORDER.length || !ORDER.every(k => v.order.includes(k))) throw new Error(`variante ${v.slug}: ordine non valido`);
    render(slug, c, v.slug, v.order, {...TONES, ...v.tones}, layout);
  }
}
fs.writeFileSync(p('dist/index.html'), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Preview interna</title><ul>${built.map(x=>`<li><a href="${x}/">${x}</a></li>`).join('')}</ul>`);
console.log('build ok:', built.join(', '));
