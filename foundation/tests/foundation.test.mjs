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
 assert.equal(archiveUrl('de','#file-053'),'https://tankothek.github.io/the-escape-files/?lang=de#file-053');
 assert.equal(new URL(archiveUrl('zh')).searchParams.get('lang'),'zh-CN');
 assert.equal(new URL(archiveUrl('javascript:alert(1)')).origin,'https://tankothek.github.io');
});
test('logo is an unchanged copy of the existing repository asset',async()=>{
 const hash=b=>createHash('sha256').update(b).digest('hex');
 assert.equal(hash(await readFile(new URL('../assets/tankothek-original.png',import.meta.url))),hash(await readFile(new URL('../../favicon-tankothek.png',import.meta.url))));
});
