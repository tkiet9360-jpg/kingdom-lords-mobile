const CACHE='kingdom-lords-v3';
const CORE=['./','./index.html','./manifest.webmanifest','./assets/buildings/castle.svg','./assets/buildings/farm.svg','./assets/buildings/house.svg','./assets/buildings/market.svg','./assets/buildings/fountain.svg','./assets/nature/pine.svg','./assets/nature/oak.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match('./index.html'))))});
