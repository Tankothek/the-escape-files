import {chooseLanguage,archiveUrl} from '../../packages/i18n/index.mjs';
import {messages} from '../../packages/i18n/messages.mjs';
import {render} from './render.mjs';
const route=document.body.dataset.route;
let saved;try{saved=localStorage.getItem('tankothek-language')}catch{}
let language=chooseLanguage({query:new URL(location.href).searchParams.get('lang'),saved,browser:navigator.languages});
function apply(){
 document.documentElement.lang=language;
 document.title=(route?(route==='escape-files'?'THE ESCAPE FILES':messages[language][route])+' · ':'')+'Tankothek';
 document.querySelector('meta[name="description"]').content=messages[language].intro;
 document.body.innerHTML=render(language,route);
 document.querySelector('#language').addEventListener('change',e=>{
  language=e.target.value;try{localStorage.setItem('tankothek-language',language)}catch{}
  const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(null,'',url);apply();document.querySelector('#language').focus();
 });
 const menu=document.querySelector('.menu'); const nav=document.querySelector('#navigation');
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
 nav.addEventListener('click',e=>{if(e.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
 document.onkeydown=e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.focus()}};
 // A fragment stays client-side; retain it when continuing to the unchanged archive.
 if(route==='escape-files'&&location.hash)document.querySelector('#archive-link').href=archiveUrl(language,location.hash);
}
apply();
