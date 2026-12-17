// The Pages project tracks editorial commits on main. Only its temporary
// checkout receives the version of foundation pinned in the build command.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile, writeFile, readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';
import {archiveData} from './archive.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const dir=join(root,'foundation'), out=join(dir,'dist');
const run=(file,args)=>execFileSync(file,args,{cwd:root,encoding:'utf8'});
const source=run('git',['rev-parse','HEAD']).trim();
assert.match(source,/^[0-9a-f]{40}$/);
if(process.env.CF_PAGES){
  assert.equal(process.env.CF_PAGES_BRANCH,'main','Only build the editorial main branch');
  assert.equal(process.env.CF_PAGES_COMMIT_SHA,source,'Unexpected source revision');
  assert.ok(process.env.CF_PAGES_URL,'Missing Pages URL');
}
const node=args=>execFileSync(process.execPath,args,{cwd:root,stdio:'inherit'});
const tests=(await readdir(join(dir,'tests'))).filter(x=>x.endsWith('.test.mjs')).sort();
assert.ok(tests.includes('archive.test.mjs') && tests.includes('foundation.test.mjs'));
node(['--test',...tests.map(x=>join(dir,'tests',x))]);
node([join(dir,'scripts/build.mjs')]);
const {published,focus}=await archiveData(root);
const text=await readFile(join(out,'escape-files/data.js'),'utf8');
const weeks=runInNewContext(text+'\n;WEEKS',{}, {timeout:5000});
const articles=Object.entries(weeks).filter(([,w])=>w.articleUrl);
const latest=articles.at(-1);
for(const [,w] of articles){
  for(const url of [w.articleUrl,w.articleDe?.url].filter(Boolean)){
    const u=new URL(url);
    assert.ok(u.origin==='https://paragraph.com' && u.pathname.startsWith('/@tankothek-2c2d/'),'Review weekly article source');
  }
}
const home=await readFile(join(out,'index.html'),'utf8');
const ids=Array.from(home.matchAll(/href="\/escape-files\/file\/(\d+)\//g),match=>match[1]);
assert.deepEqual(ids,Array.from(focus,f=>f.id));
const status={source,files:published.length,focus:ids,weeklyArticles:articles.length,
  latestArticle:latest?{week:Number(latest[0]),url:latest[1].articleUrl}:null};
await writeFile(join(out,'release.json'),JSON.stringify(status,null,2)+'\n');
await writeFile(join(out,'_headers'),'  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-cache\n',{flag:'a'});
console.log(JSON.stringify(status));
