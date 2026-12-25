const CACHE='halflife-v21';
const ROOT=new URL('./',self.location.href);
const url=p=>new URL(p,ROOT).href;
const FILES=['index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add(new Request(url('index.html'),{cache:'reload'}));await Promise.allSettled(FILES.slice(1).map(p=>c.add(new Request(url(p),{cache:'reload'}))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('halflife-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(ROOT.href))return;e.respondWith((async()=>{const c=await caches.open(CACHE);const k=r.mode==='navigate'?url('index.html'):r;try{const response=await fetch(r,{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);await c.put(k,response.clone()).catch(()=>{});return response}catch{return await c.match(k)||Response.error()}})())});
