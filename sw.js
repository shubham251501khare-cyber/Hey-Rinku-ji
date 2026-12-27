// Rinku AI offline support: always try the network first, use the saved copy when offline
const C='rinku-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(u.pathname,c))}return r}).catch(()=>caches.match(u.pathname).then(m=>m||Response.error())))
});
