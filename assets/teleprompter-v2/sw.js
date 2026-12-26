// Network first, so updates arrive; the saved copy is used when offline.
const NAME='teleprompter2-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!/^https?:$/.test(u.protocol)||e.request.headers.has('range'))return;
  e.respondWith((async()=>{const c=await caches.open(NAME);
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}
    catch(x){const h=await c.match(e.request);if(h)return h;throw x}})());
});
