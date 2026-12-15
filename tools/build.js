// Genera dist/<slug>/index.html (solo preview privata). Uso: node tools/build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname,'..'), p = (...a) => path.join(root,...a);
const s = require(p('shared/components/sections.js'));
const global_ = JSON.parse(fs.readFileSync(p('shared/content.json'),'utf8'));
const ver = Date.now().toString(36); // evita CSS/JS vecchi in cache durante la review
const out = p('dist'); fs.rmSync(out,{recursive:true,force:true});
const slugs = fs.readdirSync(p('landings')).filter(x => fs.existsSync(p('landings',x,'content.json')));
for (const slug of slugs) {
  const c = JSON.parse(fs.readFileSync(p('landings',slug,'content.json'),'utf8')), d = p('dist',slug);
  fs.cpSync(p('landings',slug,'assets'), path.join(d,'assets'), {recursive:true});
  for (const [from,to] of [['shared/assets/logo','logo'],['shared/assets/img','img'],['shared/assets/fonts','fonts'],['shared/styles','styles'],['shared/logic','logic']])
    if (fs.existsSync(p(from))) fs.cpSync(p(from), path.join(d,'shared',to), {recursive:true});
  const names = {types:Object.fromEntries(c.types.items.map(t=>[t.id,t.name])), models:Object.fromEntries(c.models.items.map(t=>[t.id,t.name])), sectors:Object.fromEntries(c.sectors.items.map(t=>[t.id,t.name]))};
  const html = `<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><title>${c.title}</title>
${['tokens','base','sections'].map(n=>`<link rel="stylesheet" href="shared/styles/${n}.css?v=${ver}">`).join('\n')}</head>
<body data-family="${c.slug}">
<a class="skip" href="#contatti">Vai al modulo</a>
${s.header(global_)}
<main data-ribbon="shared/img/glass-ribbon.webp">${s.hero(c,global_)}${s.trust(global_)}${s.types(c,global_)}${s.models(c,global_)}${s.sectors(c,global_)}${s.offers(c,global_)}${s.faq(c,global_)}${s.finalCta(c)}</main>
${s.footer(global_)}${s.stickyBar(global_)}
<p class="preview-flag">Anteprima privata · nessun invio reale</p>
<script>window.LANDING=${JSON.stringify(names).replace(/</g,'\\u003c')}</script>
<script src="shared/logic/app.js?v=${ver}" defer></script></body></html>`;
  fs.writeFileSync(path.join(d,'index.html'), html);
}
fs.writeFileSync(p('dist/index.html'), `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Preview interna</title><ul>${slugs.map(x=>`<li><a href="${x}/">${x}</a></li>`).join('')}</ul>`);
console.log('build ok:', slugs.join(', '));
