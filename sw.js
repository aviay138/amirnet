/* מסלול אמירנט — offline cache (network-first so updates land immediately) */
const CACHE='amirnet-v3';
const CORE=['./','index.html','assets/style.css','assets/fonts.css','assets/app.js',
 'assets/data/foundations.js','assets/data/basics.js','assets/data/basics2.js',
 'assets/data/intermediate.js','assets/data/intermediate2.js','assets/data/amirnet.js',
 'assets/data/questions.js','assets/data/questions2.js','assets/data/vocab.js',
 'assets/data/exams.js','assets/data/exams2.js','manifest.webmanifest','assets/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||!req.url.startsWith(location.origin))return;
  e.respondWith(fetch(req).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
    return res;
  }).catch(()=>caches.match(req).then(hit=>hit||caches.match('index.html'))));
});
