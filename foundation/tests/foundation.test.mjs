import test from 'node:test';import assert from 'node:assert/strict';
import {messages,keys,languages} from '../packages/i18n/messages.mjs';
import {chooseLanguage,archiveUrl} from '../packages/i18n/index.mjs';
import {render,document,routes} from '../apps/home/render.mjs';
import {readFile} from 'node:fs/promises';import {createHash} from 'node:crypto';
test('all ten locales contain complete nonempty messages',()=>{
 assert.deepEqual(Object.keys(languages),['en','de','es','fr','pt','tr','ru','zh','ja','ko']);
 for(const row of Object.values(messages)){assert.deepEqual(Object.keys(row),keys);for(const v of Object.values(row))assert.ok(typeof v==='string'&&v.trim());}
});
test('language precedence and invalid/untrusted values',()=>{
 assert.equal(chooseLanguage({query:'DE-at',saved:'fr',browser:['ja']}),'de');
 assert.equal(chooseLanguage({query:'<script>',saved:'ko',browser:['de']}),'ko');
 assert.equal(chooseLanguage({browser:['xx','zh-CN']}),'zh');assert.equal(chooseLanguage({}),'en');
});
test('every route is localized, navigable and honest about planned modules',()=>{
 for(const lang of Object.keys(languages))for(const route of routes){const html=document(lang,route);assert.ok(html.includes(`lang="${lang}"`));assert.ok(!html.includes('undefined'));assert.ok(html.includes('id="content"'));assert.ok(html.includes(`?lang=${lang}`));if(route&&route!=='escape-files'){assert.ok(html.includes(messages[lang].unavailable));assert.ok(!html.includes('<form'));}}
});
test('archive destination preserves supported language and fragment',()=>{
 assert.equal(archiveUrl('de','#file-053'),'/escape-files/?lang=de#file-053');
 assert.equal(new URL(archiveUrl('zh'),'https://example.org').searchParams.get('lang'),'zh-CN');
 assert.equal(archiveUrl('javascript:alert(1)'),'/escape-files/?lang=en');
});
test('logo is an unchanged copy of the existing repository asset',async()=>{
 const hash=b=>createHash('sha256').update(b).digest('hex');
 assert.equal(hash(await readFile(new URL('../assets/tankothek-original.png',import.meta.url))),'f1445aa662a5fc07dffd252a7e8c324a14748be81fa83a479a6989c3a0648c58');
});

test('archive shortcuts keep the selected language and use the original sections',()=>{
 for (const lang of Object.keys(languages)) {
  const page=render(lang,'');
  for(const id of ['library','weeks','glossaryTitle','learn']){
   assert.ok(page.includes('/escape-files/?lang='+(lang==='zh'?'zh-CN':lang)+'#'+id));
  }
  const missing=document(lang,'missing');
  assert.ok(missing.includes(messages[lang].missing));
  assert.ok(missing.includes('href="/?lang='+lang+'"'));
 }
});

test('language changes keep the same hero sizing inputs without duplicating live controls',()=>{
 for (const lang of Object.keys(languages)) {
  const page=render(lang,'');
  const hero=page.split('<section class="wrap hero">')[1].split('</section>')[0];
  assert.equal((hero.match(/<h1>/g)||[]).length,1);
  assert.equal((hero.match(/<img /g)||[]).length,1);
  assert.equal((hero.match(/<a /g)||[]).length,2);
  const fields=hero.split('<span class="stable">').slice(1);
  assert.equal(fields.length,6);
  for (const field of fields) {
   const copies=Array.from(field.matchAll(/<span aria-hidden="true" class="measure" lang="([^"]+)"/g),m=>m[1]);
   assert.deepEqual(copies,Object.keys(languages).filter(l=>l!==lang));
   assert.ok(field.startsWith('<span lang="'+lang+'">'));
  }
 }
});
