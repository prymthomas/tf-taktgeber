// Bei Änderungen an Dateien die Version erhöhen.
const CACHE="takt-v2";
const FILES=["./","index.html","manifest.webmanifest","songs.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("takt-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Online: frische Version holen und merken. Offline: aus dem Cache.
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
