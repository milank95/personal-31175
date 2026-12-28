'use strict';
const VERSION='1.1.10', SCOPE=self.registration.scope, PREFIX='care-app:'+SCOPE+':', CACHE=PREFIX+VERSION;
const ASSETS=['./index.html','./styles.css?v='+VERSION,'./app.js?v='+VERSION,'./fonts.js?v='+VERSION,'./manifest.webmanifest','./assets/skin.svg','./assets/body.svg','./assets/oral.svg','./assets/icon-180.png','./assets/icon-180.png?v='+VERSION,'./assets/icon-192.png','./assets/icon-192.png?v='+VERSION,'./assets/icon-512.png','./assets/icon-512.png?v='+VERSION,'./assets/fonts/fonts.css?v='+VERSION,'./assets/fonts/manifest.json'];
const absolute=p=>new URL(p,SCOPE).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  await cache.addAll(ASSETS.map(p=>new Request(absolute(p),{cache:'reload'})));
  const html=await (await cache.match(absolute('./index.html'))).text();
  const js=await (await cache.match(absolute('./app.js?v='+VERSION))).text();
  if(!html.includes('app.js?v='+VERSION+'"')||!html.includes('styles.css?v='+VERSION+'"')||!html.includes('fonts.js?v='+VERSION+'"')||!js.includes("const VERSION='"+VERSION+"'"))throw Error('Mismatched app version');
  const fonts=await (await cache.match(absolute('./assets/fonts/manifest.json'))).json();
  if(!Array.isArray(fonts)||fonts.some(f=>typeof f!=='string'||!/^[a-z0-9-]+\.(?:ttf|woff2)$/.test(f)))throw Error('Invalid font manifest');
  await cache.addAll(fonts.map(f=>new Request(absolute('./assets/fonts/'+f),{cache:'reload'})));
 }catch(e){await caches.delete(CACHE);throw e;}
 // Do not skipWaiting: existing pages must finish using their current version first.
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||!req.url.startsWith(SCOPE)||u.origin!==self.location.origin)return;
 if(req.mode==='navigate'&&(u.pathname===new URL(SCOPE).pathname||u.pathname===new URL('index.html',SCOPE).pathname)){
  event.respondWith(caches.open(CACHE).then(async c=>(await c.match(absolute('./index.html')))||Response.error()));return;
 }
 event.respondWith(caches.open(CACHE).then(async c=>(await c.match(req))||fetch(req)));
});
