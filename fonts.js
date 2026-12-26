/* care. 0.8.5 – personal-use webfont loading, independent of user data and app updates. */
(() => {
 'use strict';
 const api='https://api.fontshare.com/v2/css?f%5B%5D=switzer%401%2C2&display=swap';
 const preview=!!window.CARE_PRIVATE_STARTER;
 let scope=null;try{const u=new URL('./',location.href);if(['https:','http:'].includes(u.protocol))scope=u;}catch{}
 const cacheName=scope?'care-fonts:'+scope.href+':switzer-v1':null;
 const cacheKey=scope?new URL('__care_switzer_v1__.woff2',scope).href:null;
 const googleFamilies=['Montagu+Slab:wght@100..700','Fraunces:ital,wght@0,100..900;1,100..900','JetBrains+Mono:ital,wght@0,100..800;1,100..800','Michroma','Schibsted+Grotesk:ital,wght@0,400..900;1,400..900','Syncopate:wght@400;700','BioRhyme:wght@200..800','Rye','Space+Grotesk:wght@300..700'];
 let status='pending', running=null, fallbackLink=null, previewLinks=[];
 const sample='Deine persönliche Pflege ÄÖÜ äöü ß 0123456789';
 const weightOK=w=>/^\d{3} \d{3}$/.test(w)&&Number(w.split(' ')[0])<=300&&Number(w.split(' ')[1])>=700;
 const validBytes=b=>b.byteLength>=1000&&b.byteLength<=8*1024*1024&&new DataView(b).getUint32(0)===0x774f4632;
 async function request(url,kind){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
  try{const r=await fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,redirect:'error'});if(!r.ok)throw Error('HTTP '+r.status);return kind==='css'?await r.text():await r.arrayBuffer();}finally{clearTimeout(timer);}
 }
 function parse(css,style){
  for(const match of css.matchAll(/@font-face\s*\{([^}]+)\}/gi)){
   const b=match[1];if(!/font-family\s*:\s*['"]?Switzer['"]?\s*;/i.test(b)||!new RegExp('font-style\\s*:\\s*'+style+'\\s*;','i').test(b))continue;
   const w=b.match(/font-weight\s*:\s*(\d{3}\s+\d{3})\s*;/i)?.[1]?.replace(/\s+/g,' ');
   const u=b.match(/url\(\s*['"]?([^'"\s)]+\.woff2(?:\?[^'"\s)]*)?)['"]?\s*\)/i)?.[1];
   if(!w||!weightOK(w)||!u)continue;
   const url=new URL(u,api);if(url.origin!=='https://cdn.fontshare.com'||url.username||url.password)continue;
   return {url:url.href,weight:w};
  }throw Error('Kein passender offizieller variabler Switzer-Webfont');
 }
 async function loadFace(bytes,weight,style){
  if(!validBytes(bytes)||!weightOK(weight))throw Error('Ungültiger Webfont');
  const face=new FontFace('Switzer',bytes,{weight,style,display:'swap'});await face.load();document.fonts.add(face);
 }
 async function openCache(){if(!cacheName)return null;try{return await caches.open(cacheName);}catch{return null;}}
 async function linkFallback(){
  if(fallbackLink)return false;
  const link=document.createElement('link');link.rel='stylesheet';link.href=api;link.referrerPolicy='no-referrer';fallbackLink=link;
  let loaded=false;
  try{await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('Zeitüberschreitung')),10000);link.onload=()=>{clearTimeout(t);ok();};link.onerror=()=>{clearTimeout(t);no(Error('Stylesheet nicht verfügbar'));};document.head.append(link);});
   const faces=await Promise.race([document.fonts.load('400 16px "Switzer"',sample),new Promise((_,no)=>setTimeout(()=>no(Error('Zeitüberschreitung')),10000))]);loaded=faces.length>0&&faces.every(f=>f.status==='loaded');return loaded;
  }catch{return false;}finally{if(!loaded){link.remove();fallbackLink=null;}}
 }
 const loadedStyles=new Set();
 async function run(){
  const cache=await openCache();const missing=[];let allCached=!!cache;
  for(const style of ['normal','italic']){
   if(loadedStyles.has(style))continue;
   const key=style==='normal'?cacheKey:cacheKey?.replace('.woff2','-italic.woff2');
   if(cache){try{const hit=await cache.match(key);if(hit){await loadFace(await hit.arrayBuffer(),hit.headers.get('X-Care-Font-Weight')||'',style);loadedStyles.add(style);continue;}}catch{try{await cache.delete(key);}catch{}}}
   missing.push([style,key]);
  }
  if(!missing.length)return status=status==='pending'?'cached':status;
  if(navigator.onLine===false)return status=loadedStyles.size?'partial':'fallback';
  let css;try{css=await request(api,'css');}catch{}
  for(const [style,key] of missing){try{const data=parse(css||'',style);const bytes=await request(data.url,'font');await loadFace(bytes,data.weight,style);loadedStyles.add(style);if(cache){try{await cache.put(key,new Response(bytes,{headers:{'Content-Type':'font/woff2','X-Care-Font-Weight':data.weight}}));}catch{allCached=false;}}}catch{allCached=false;}}
  if(loadedStyles.size===2)return status=allCached?'downloaded-cached':'downloaded';
  if(await linkFallback())return status='online-only';
  return status=loadedStyles.size?'partial':'fallback';
 }

 function start(){if(!running)running=run().catch(()=>status='fallback').finally(()=>{running=null;window.dispatchEvent(new Event('care-fonts-changed'));});return running;}
 // Individual requests isolate a failed family from the rest.
 function previewFonts(){}
 previewFonts();window.careFonts={start,get status(){return status;},preview};
 window.addEventListener('online',()=>{previewFonts();start();});start();
})();
