const C="sitecam-6",F=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const s=new AbortController(),t=setTimeout(()=>s.abort(),3000);const r=await fetch(e.request.url,{signal:s.signal,cache:"no-cache"});clearTimeout(t);if(r.ok&&!u.search)c.put(e.request,r.clone());return r}catch(x){return(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==="navigate"?c.match("index.html"):Response.error())}})())});
