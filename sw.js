const CACHE='kashiwa-v6';
const FILES=['./','index.html','data.json','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('kashiwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r}return e.request.headers.has('X-Timetable-Refresh')?r:(await c.match(e.request))||r}catch(err){if(e.request.headers.has('X-Timetable-Refresh'))return new Response('',{status:503});return (await c.match(e.request))||(e.request.mode==='navigate'?await c.match('./'):undefined)||Response.error()}})())});
