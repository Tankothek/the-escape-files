import {readFile, writeFile, mkdir, readdir, copyFile, access} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import {languages} from '../packages/i18n/messages.mjs';

export async function archiveData(source) {
  const sources = await Promise.all(['data.js','file-locales.js'].map(name=>readFile(join(source,name),'utf8')));
  const {files, WEEKS, germanFiles, fileLocales} = runInNewContext(
    sources.join('\n')+'\n;({files,WEEKS,germanFiles,fileLocales})', {}, {timeout:5000});
  const published = files.filter(f=>f.status==='published')
    .sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
  // data.js is delivered whole. Never silently include unpublished entries.
  if(published.length!==files.length || published.length<3) throw Error('Review archive publication status');
  const focus = published.slice(0,3).map(({id, date, title})=>{
    const titles = {};
    for (const lang of Object.keys(languages)) {
      const row = lang==='de' ? germanFiles[id] : fileLocales[lang==='zh'?'zh-CN':lang]?.files[id];
      titles[lang] = lang==='en' ? title : row?.[0];
      if (!titles[lang]) throw Error('Missing title '+lang+' '+id);
    }
    return {id,date,titles};
  });
  const articleCovers=Object.values(WEEKS).flatMap(w=>[w.articleCover,w.articleDe?.cover]).filter(Boolean);
  return {published,focus,weeks:Object.keys(WEEKS).length,articleCovers};
}

export async function buildArchive(source, out, origin) {
  const {published,focus,weeks,articleCovers} = await archiveData(source);
  const target=join(out,'escape-files');
  await mkdir(target,{recursive:true});
  const read=name=>readFile(join(source,name),'utf8');
  const write=(name,body)=>writeFile(join(target,name),body);
  const copy=name=>copyFile(join(source,name),join(target,name));
  const assets = (await readdir(source,{withFileTypes:true})).filter(entry=>entry.isFile() &&
    /^(?:(?:file-|thumb-file-|hero-)\d+|article-cover-[\w-]+|the-escape-files-cover-en(?:-hd)?|favicon-tankothek|brand-t|escapehub-logo|escapehub-token-hero|tankothek-sign-original|tankothek-banner-original|wordmark-source|design-art)\.(?:png|webp|jpg|svg|avif|jpeg)$/i.test(entry.name));
  for (const asset of assets) await copy(asset.name);
  for (const name of articleCovers) await access(join(target,name));
  // Only public runtime files referenced by the magazine belong in this build.
  let html=(await read('index.html')).replace(/<script src="site-insights\.js[^"]*"><\/script>/,'')
    .replace('content="#090b12"','content="#111827"')
    .replace(/<meta name="google-site-verification"[^>]+>/,'')
    .replace(/<details id="privacyChoice"[\s\S]*?<\/details>\s*<footer>/,'<footer>')
    .replace(/<button[^>]+id="privacySettings"[^>]*><\/button>/,'')
    .replace('src="brand-t.webp"','src="../assets/tankothek-original.png"')
    .replace('<a class="wordmark" href="#start">','<a class="wordmark" href="../" id="tankothek-home">')
    .replace('<small>by Tankothek</small>','<small>Tankothek</small>')
    .replace('</head>', '<link rel="stylesheet" href="platform.css"></head>')
    .replace('</body>', '<script src="platform.js"></script></body>');
  if(!html.includes('id="tankothek-home"') || html.includes('site-insights.js')) throw Error('Review magazine template');
  for(const [,file] of html.matchAll(/(?:src|href)="([\w-]+\.(?:js|css))(?:\?[^"]*)?"/g)){
    if(file.startsWith('platform.')) continue;
    if(file==='style.css') await write(file,(await read(file)).replace(/^@import url\('https:\/\/fonts\.googleapis\.com[^\n]+/,''));
    else if(file==='app.js') await write(file,(await read(file))
      .replace("  if (typeof navigator.share === 'function') {", "  url.searchParams.set('lang',archiveLanguage);\n  if (typeof navigator.share === 'function') {"));
    else await copy(file);
  }
  await write('platform.css',`@import url('../packages/design/tokens.css');
:root:not([data-theme="light"]){--bg:var(--midnight);--ink:var(--ivory);--cyan:var(--gold);--gold-text:var(--gold)}
:root[data-theme="light"]{--bg:var(--ivory);--ink:var(--midnight)}
#tankothek-home img{object-fit:contain}
`);
  await write('platform.js',`(() => {
    const picker=document.getElementById('language');
    const home=document.getElementById('tankothek-home');
    function sync(){
      const lang=picker.value.split('-')[0];
      home.href='../?lang='+encodeURIComponent(lang);
    }
    picker.addEventListener('change',sync);
    window.addEventListener('pageshow',sync);
    sync();
  })();`);
  async function page(name, content, prefix) {
    content=content.replaceAll('https://tankothek.github.io/the-escape-files/',origin+'/escape-files/')
      .replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="robots" content="noindex,nofollow">');
    // Keep a strict self-only CSP, including on the per-File entry pages.
    for(const [whole,tag,body] of [...content.matchAll(/<(script|style)>([\s\S]*?)<\/\1>/g)]){
      const ext=tag==='script'?'js':'css';
      const asset='inline-'+createHash('sha256').update(body).digest('hex').slice(0,16)+'.'+ext;
      await write(asset,body);
      content=content.replace(whole,tag==='script'?'<script src="'+prefix+asset+'"></script>':'<link rel="stylesheet" href="'+prefix+asset+'">');
    }
    await write(name,content);
  }
  await page('index.html',html,'');
  await page('learn.html',await read('learn.html'),'');
  for(const {id,cover} of published){
    if(!/^\d{3,}$/.test(id))throw Error('Invalid File ID');
    await access(join(target,cover));
    await access(join(target,'thumb-file-'+id+'.jpg'));
    const dir='file/'+id+'/';
    await mkdir(join(target,dir),{recursive:true});
    await copy(dir+'cover.jpg');
    await page(dir+'index.html',await read(dir+'index.html'),'../../');
  }

  console.log('Integrated '+published.length+' Files, '+weeks+' weeks. Focus: '+focus.map(f=>f.id).join(', '));
  return focus;
}
