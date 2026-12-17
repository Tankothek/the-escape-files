import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {archiveData,buildArchive} from '../scripts/archive.mjs';
import {render} from '../apps/home/render.mjs';
import {languages} from '../packages/i18n/messages.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
test('source archive passes its own integrity and translation checks',()=>{
  execFileSync(process.execPath,[join(root,'tools/check-archive.mjs')],{stdio:'inherit'});
});

test('each published File opens locally with the original content, cover, thumbnail and share image',async t=>{
  const out=await mkdtemp(join(tmpdir(),'tankothek-test-'));
  t.after(()=>rm(out,{recursive:true,force:true}));
  const archive=join(out,'escape-files');
  const same=async path=>assert.ok((await readFile(join(root,path))).equals(await readFile(join(archive,path))),path);
  const {published,articleCovers}=await archiveData(root);
  const focus=await buildArchive(root,out,'https://preview.example.org');
  assert.equal((await readdir(join(archive,'file'))).length,published.length);
  for(const name of ['data.js','file-locales.js','magazine-content.js','glossary.js','learn.js','term-examples.js','examples.js',...articleCovers]) await same(name);
  for(const {id,cover} of published){
    for(const name of [cover,'thumb-file-'+id+'.jpg','file/'+id+'/cover.jpg']) await same(name);
    const page=await readFile(join(archive,'file',id,'index.html'),'utf8');
    assert.ok(page.includes('../../#file-'+id));
    assert.ok(page.includes('https://preview.example.org/escape-files/file/'+id+'/cover.jpg'));
    assert.doesNotMatch(page,/tankothek\.github\.io|<script>|<style>/);
  }
  const main=await readFile(join(archive,'index.html'),'utf8');
  assert.doesNotMatch(main,/tankothek\.github\.io|<script>|<style>|site-insights/);
  assert.match(main,/tankothek-home/);
  for(const [,path] of main.matchAll(/(?:src|href)="([\w.-]+\.(?:css|js))(?:\?[^"]*)?"/g)) await readFile(join(archive,path));
  for(const lang of Object.keys(languages)){
    const home=render(lang,'',focus);
    const teaserIds=Array.from(home.matchAll(/href="\/escape-files\/file\/(\d+)\//g),match=>match[1]);
    assert.deepEqual(teaserIds,Array.from(published.slice(0,3),row=>row.id));
    assert.doesNotMatch(home,/tankothek\.github\.io|undefined/);
  }
});
