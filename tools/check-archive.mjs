import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFileSync(join(root,p),'utf8');
const exists = p => existsSync(join(root,p));
const {files,WEEKS,SOURCES,germanFiles,fileLocales,shareableFiles} = runInNewContext(
  ['data.js','file-locales.js','share-files.js'].map(read).join('\n') +
  '\n;({files,WEEKS,SOURCES,germanFiles,fileLocales,shareableFiles})',
  {}, {timeout:5000});
const ids = new Set();
const nonempty = s => typeof s === 'string' && s.trim().length > 0;
const https = s => typeof s === 'string' && s.startsWith('https://');
for (const f of files) {
  assert.match(f.id,/^\d{3,}$/);
  assert.equal(f.id,String(f.n).padStart(3,'0'));
  assert(!ids.has(f.id),'Duplicate File '+f.id); ids.add(f.id);
  assert(WEEKS[f.week],'Unknown week: '+f.id);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(f.date) && !Number.isNaN(Date.parse(f.date)),'Invalid date: '+f.id);
  assert(nonempty(f.title)&&nonempty(f.topic)&&nonempty(f.body),'Missing text: '+f.id);
  assert(SOURCES[f.source]&&https(SOURCES[f.source].url),'Missing source: '+f.id);
  if(f.status !== 'published') continue;
  assert(https(f.x),'Missing X link: '+f.id);
  assert(f.cover&&exists(f.cover),'Missing cover: '+f.id);
  assert(exists('thumb-file-'+f.id+'.jpg'),'Missing thumbnail: '+f.id);
  assert(shareableFiles.has(f.id),'Missing share manifest entry: '+f.id);
  assert(exists('file/'+f.id+'/cover.jpg'),'Missing share cover: '+f.id);
  const page=read('file/'+f.id+'/index.html');
  assert(page.includes('#file-'+f.id)&&page.includes('File '+f.id),'Wrong share page: '+f.id);
  assert(germanFiles[f.id]?.length>=3&&germanFiles[f.id].every(nonempty),'Missing German text: '+f.id);
  for(const [lang,locale] of Object.entries(fileLocales)){
    const t=locale.files[f.id];
    assert(t?.length>=2&&t.every(nonempty),'Missing '+lang+' translation: '+f.id);
  }
}
for(const id of shareableFiles) assert(ids.has(id),'Unknown share ID: '+id);
for(const [n,w] of Object.entries(WEEKS)){
  assert(nonempty(w.title),'Missing week title: '+n);
  for(const a of [{title:w.article,url:w.articleUrl,cover:w.articleCover},w.articleDe].filter(Boolean)){
    if(!a.url)continue;
    assert(https(a.url)&&nonempty(a.title),'Incomplete article: week '+n);
    if(a.cover)assert(exists(a.cover),'Missing article cover: week '+n);
  }
}
assert.equal(Object.keys(fileLocales).length,8,'Expected eight additional languages');
console.log('Archive checks passed: '+files.length+' Files, '+Object.keys(WEEKS).length+' weeks.');
