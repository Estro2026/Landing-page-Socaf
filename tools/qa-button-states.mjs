// QA: contrasto testo/sfondo di tutti i pulsanti negli stati default, hover, active e focus (CDP con Edge headless).
// Uso: node tools/qa-button-states.mjs <larghezza> <altezza>, con la preview attiva su localhost:4173.
// usage: node cdp-shot.mjs <width> <height> <outdir> <selector:offset>...
// Screenshots the landing preview at a viewport, scrolling to each selector.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const [W, H] = process.argv.slice(2);
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9300 + Math.floor(Math.random() * 400);
const prof = process.env.TEMP + '/edgeprof' + port;
const p = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 120; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = l.find(t => t.type === 'page'); if (pg) { ws = new WebSocket(pg.webSocketDebuggerUrl); break; } } catch {}
  await sleep(250);
}
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {};
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d.result); delete pend[d.id]; } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.value;
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: +W < 768 });
await send('Page.enable'); await send('DOM.enable'); await send('CSS.enable');
await send('Page.navigate', { url: 'http://localhost:4173/lavapavimenti/?v=' + Date.now() });
await sleep(2500);
const { root } = await send('DOM.getDocument', { depth: -1 });
const { nodeIds } = await send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.btn, .hdr-phone, .ft-social a' });
await ev(`(()=>{const s=document.createElement('style');s.textContent='*{transition:none!important}';document.head.append(s)})();1`);
await ev(`window.__lum=c=>{const m=c.match(/[\\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])};
window.__bg=el=>{for(let e=el;e;e=e.parentElement){const c=getComputedStyle(e).backgroundColor;const a=(c.match(/[\\d.]+/g)||[]).map(Number);if(a.length>=3&&(a.length<4||a[3]>.5))return c;}return 'rgb(255,255,255)'};
window.__cr=(a,b)=>{const x=__lum(a),y=__lum(b);return ((Math.max(x,y)+.05)/(Math.min(x,y)+.05)).toFixed(2)};1`);
const seen = new Set(), bad = [], all = [];
for (const id of nodeIds) {
  for (const st of [[], ['hover'], ['active'], ['focus', 'focus-visible']]) {
    await send('CSS.forcePseudoState', { nodeId: id, forcedPseudoClasses: st });
    const { object } = await send('DOM.resolveNode', { nodeId: id });
    const r = await send('Runtime.callFunctionOn', { objectId: object.objectId, returnByValue: true, functionDeclaration: `function(){const cs=getComputedStyle(this);const bg=__bg(this);return {k:(this.className||this.tagName)+'|'+this.textContent.trim().slice(0,20),fg:cs.color,bg,cr:__cr(cs.color,bg)}}` });
    const v = r.result.value; const key = v.k + '|' + st[0];
    if (seen.has(key)) continue; seen.add(key);
    all.push(`${st[0] || 'default'} ${v.k} fg=${v.fg} bg=${v.bg} cr=${v.cr}`);
    if (+v.cr < 4.5) bad.push(`${st[0] || 'default'} ${v.k} cr=${v.cr} fg=${v.fg} bg=${v.bg}`);
  }
  await send('CSS.forcePseudoState', { nodeId: id, forcedPseudoClasses: [] });
}
console.log('checked', all.length, 'states'); console.log(bad.join('\n') || 'no state under 4.5');
ws.close(); p.kill();
