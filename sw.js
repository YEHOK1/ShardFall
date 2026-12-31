// Offline play: always try the network first so a new upload shows up, fall back to the saved copy
const CACHE='shardfall-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const own=r.url.startsWith(self.location.origin);
 if(!own&&!/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(r.url))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(own&&r.mode=='navigate'?'./':r,copy))}return res}).catch(()=>caches.match(r.mode=='navigate'?'./':r,{ignoreSearch:own})))});
