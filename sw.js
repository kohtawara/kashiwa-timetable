const CACHE='kashiwa-v9';
const FILES=['./','index.html','data.json','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  if(e.request.headers.has('X-Timetable-Refresh')){
   try{return await fetch(e.request,{cache:'no-store',signal:AbortSignal.timeout(15000)})}catch{return new Response('',{status:503})}
  }
  const hit=await c.match(e.request)||(e.request.mode==='navigate'?await c.match('index.html'):undefined);
  if(hit)return hit;
  try{return await fetch(e.request,{signal:AbortSignal.timeout(15000)})}catch{return Response.error()}
 })());
});
