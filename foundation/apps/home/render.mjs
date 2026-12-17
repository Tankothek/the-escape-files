import {messages,languages} from '../../packages/i18n/messages.mjs';
import {archiveUrl} from '../../packages/i18n/index.mjs';
export const routes=['','creator','website','marketing','knowledge','gallery'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Each translation contributes to the same grid cell's intrinsic size.
// Empty sizing spans stay outside the accessibility tree and text selection.
function stableText(key, lang) {
 const sizes=Object.keys(languages).filter(code=>code!==lang).map(code=>
   `<span aria-hidden="true" class="measure" lang="${code}" data-copy="${esc(messages[code][key])}"></span>`
 ).join('');
 return `<span class="stable"><span lang="${lang}">${esc(messages[lang][key])}</span>${sizes}</span>`;
}
export function render(lang='en',route='',focus=[]){
 const t=messages[lang]; const base=route==='missing'?'/':route?'../':'./'; const url=p=>`${base}${p?p+'/':''}?lang=${lang}`;
 const link=archiveUrl(lang);
 const recent = focus.map(({id,date,titles})=>
   `<a class="edition" href="/escape-files/file/${id}/?lang=${lang}">
     <img src="/escape-files/thumb-file-${id}.jpg" width="360" height="360" loading="lazy" alt="">
     <span>FILE ${id} · <time datetime="${date}">${new Intl.DateTimeFormat(lang,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(date))}</time></span>
     <strong>${esc(titles[lang])}</strong>
   </a>`).join('');
 const topics = [['library','allFiles'],['weeks','weekly'],['glossaryTitle','glossary'],['learn','questions']]
   .map(([id,key])=>`<a href="${archiveUrl(lang,'#'+id)}">${t[key]}</a>`).join('');
 const cards=['escape-files','creator','website','marketing','knowledge','gallery'].map(p=>`<article class="card ${p==='escape-files'?'featured':''}"><span class="status">${t[p==='escape-files'?'live':'planned']}</span><h3>${p==='escape-files'?'THE ESCAPE FILES':t[p]}</h3><p>${t[p==='escape-files'?'escapeDesc':p+'Desc']}</p><a href="${url(p)}">${p==='escape-files'?t.read:t[p]} <span aria-hidden="true">·</span> ${p==='escape-files'?t.live:t.planned}</a></article>`).join('');
 const header=`<a class="skip" href="#content">${t.skip}</a><header><div class="wrap header"><a class="brand" href="${url('')}" aria-label="Tankothek"><img src="${base}assets/tankothek-original.png" alt="" width="48" height="48">TANKOTHEK</a><nav class="nav" id="navigation" aria-label="${t.menu}"><a href="${url('')}#platform">${stableText('platform',lang)}</a><a href="${url('escape-files')}">THE ESCAPE FILES</a><a href="${url('')}#about">${stableText('about',lang)}</a></nav><div class="language"><label for="language">${t.language}</label><select id="language">${Object.entries(languages).map(([v,n])=>`<option value="${v}" ${v===lang?'selected':''}>${n}</option>`).join('')}</select></div><button class="menu" aria-controls="navigation" aria-expanded="false" aria-label="${t.menu}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button></div></header>`;
 let body;
 if(!route) body=`<main id="content"><section class="wrap hero"><div><p class="eyebrow">${stableText('claim',lang)}</p><h1>${stableText('hero',lang)}</h1><p class="intro">${stableText('guide',lang)}</p><div class="actions"><a class="button primary" href="${link}">${stableText('read',lang)}</a><a class="button" href="#platform">${stableText('explore',lang)}</a></div><p class="hero-note">${stableText('editorial',lang)}</p></div><div class="emblem" aria-hidden="true"><img src="${base}assets/tankothek-original.png" alt="" width="400" height="400" decoding="async"></div></section><section class="light" id="platform"><div class="wrap section"><section class="focus"><h2>THE ESCAPE FILES</h2><div class="grid">${recent}</div><div class="topics">${topics}</div></section><div class="section-lead"><h2>${t.section}</h2><p>${t.sectionIntro}</p></div><div class="grid">${cards}</div></div></section><section class="wrap about" id="about"><h2>${t.aboutTitle}</h2><p>${t.aboutText}</p></section></main>`;
 else if(route==='missing') body=`<main id="content" class="wrap module"><p>404</p><h1>${t.missing}</h1><a class="button primary" href="${url('')}">${t.back}</a></main>`;
 else body=`<main id="content" class="wrap module"><span class="status">${t.planned}</span><h1>${t[route]}</h1><p>${t[route+'Desc']}</p><p>${t.unavailable} ${t.noDate}</p><div class="actions"><a class="button primary" href="${url('')}">${t.back}</a><a class="button" href="${url('escape-files')}">${t.read}</a></div></main>`;
 return header+body+`<footer><div class="wrap footer"><span>© Tankothek</span><span>${t.claim}</span><a href="${link}">THE ESCAPE FILES</a></div></footer>`;
}
export function document(lang,route,focus=[]){const base=route==='missing'?'/':route?'../':'./';const t=messages[lang];return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${esc(t.intro)}"><meta name="robots" content="noindex, nofollow"><meta name="color-scheme" content="dark light"><title>${route?(route==='escape-files'?'THE ESCAPE FILES':t[route])+' · ':''}Tankothek</title><link rel="icon" href="${base}assets/tankothek-original.png"><link rel="stylesheet" href="${base}apps/home/styles.css"><script type="module" src="${base}apps/home/app.mjs"></script></head><body data-route="${route}" data-focus="${esc(JSON.stringify(route ? [] : focus))}">${render(lang,route,focus)}</body></html>`;}
