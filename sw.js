importScripts('./offline-assets.js');
const scope=self.registration.scope;
const allowed=new Set(self.readingFiles.map(path=>new URL(path,scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
    const cache=await caches.open(self.readingCache);
    await cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
    await Promise.all((await caches.keys()).filter(k=>k.startsWith('island-reading-')&&k!==self.readingCache).map(k=>caches.delete(k)));
    await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
    const r=event.request;
    if(r.method!=='GET'||!r.url.startsWith(scope))return;
    const url=new URL(r.url);
    url.search='';url.hash='';
    const key=url.href===scope?scope+'index.html':url.href;
    if(!allowed.has(key)&&r.mode!=='navigate')return;
    event.respondWith(fetch(r).catch(async()=>{
        const cache=await caches.open(self.readingCache);
        const saved=await cache.match(key);
        if(saved)return saved;
        return r.mode==='navigate'?await cache.match(scope+'404.html')||Response.error():Response.error();
    }));
});
