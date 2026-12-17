import {mkdir,cp,writeFile,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {buildArchive} from './archive.mjs';
import {document,routes} from '../apps/home/render.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=path.join(root,'dist');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const dir of ['apps','packages','assets'])await cp(path.join(root,dir),path.join(out,dir),{recursive:true});
const origin=new URL(process.env.SITE_ORIGIN || process.env.CF_PAGES_URL || 'https://tankothek.com');
if(origin.protocol!=='https:') throw Error('Expected HTTPS site origin');
const focus=await buildArchive(path.resolve(root,'..'),out,origin.origin);
for(const route of routes){const dir=path.join(out,route);await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'index.html'),document('en',route,focus));}
await writeFile(path.join(out,'404.html'),document('en','missing'));
await writeFile(path.join(out,'_redirects'),[
  '/the-escape-files/* /escape-files/:splat 302',
  '/the-escape-files /escape-files/ 302',
  ''
].join('\n'));
await writeFile(path.join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
await writeFile(path.join(out,'_headers'),"/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'\n");
console.log('Built seven static routes in foundation/dist. Preview only; no deployment.');
