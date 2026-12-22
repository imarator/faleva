// Yalnız kabuk burada saklanır; şifreli paketi sayfa kendisi saklar.
const AD='kabuk-1',L=['./','manifest.webmanifest','simge-180.png','simge-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kabuk-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/\.(bin|json)$/.test(u.pathname))return;
  const a=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(AD).then(async c=>{
    const v=await c.match(a,{ignoreSearch:true});
    const n=fetch(e.request).then(r=>{if(r.ok&&!r.redirected)c.put(a,r.clone());return r});
    if(v){e.waitUntil(n.catch(()=>{}));return v}
    return n;
  }));
});
