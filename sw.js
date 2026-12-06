const prefix='calendar:winter-post:'+self.registration.scope+':';
const cacheName=prefix+'66f3200ea63d';
const assets=["manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "pwa.js"];
const url=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(cacheName);await cache.addAll(assets.map(p=>new Request(url(p),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),scope=new URL(self.registration.scope);if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL(url('index.html')).pathname)){event.respondWith((async()=>{const c=await caches.open(cacheName);return (await c.match(url('index.html')))||fetch(r);})());return;}
 if(assets.some(p=>url(p)===u.href))event.respondWith((async()=>{const c=await caches.open(cacheName);return (await c.match(r))||fetch(r);})());});
