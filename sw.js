/* מסלול אמירנט — offline cache (network-first, never caches a failed page) */
const CACHE='amirnet-v11';
const CORE=['./','index.html','assets/style.css','assets/fonts.css','assets/app.js','assets/ui.js',
 'assets/fonts/karantina-700.woff2','assets/fonts/plex-400.woff2','assets/fonts/plex-600-hebrew.woff2','assets/fonts/plex-600-latin.woff2',
 'assets/data/foundations.js','assets/data/basics.js','assets/data/basics2.js',
 'assets/data/intermediate.js','assets/data/intermediate2.js','assets/data/amirnet.js',
 'assets/data/questions.js','assets/data/questions2.js','assets/data/vocab.js',
 'assets/data/exams.js','assets/data/exams2.js','manifest.webmanifest','assets/icon-192.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
const OFFLINE='<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>מסלול אמירנט</title><body style="font-family:system-ui;background:#f0ede4;color:#171613;display:grid;place-items:center;height:100vh;margin:0;text-align:center;padding:24px"><div><h1 style="font-size:22px">אין חיבור כרגע</h1><p style="opacity:.7">האתר ייטען מחדש ברגע שהרשת תחזור.</p><button onclick="location.reload()" style="margin-top:16px;padding:12px 20px;border:2px solid #171613;background:#171613;color:#fff;border-radius:10px;font-size:16px">נסה שוב</button></div></body></html>';
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||!req.url.startsWith(location.origin))return;
  e.respondWith(fetch(req).then(res=>{
    if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});}
    return res;
  }).catch(()=>caches.match(req).then(hit=>{
    if(hit&&hit.ok)return hit;
    if(req.mode==='navigate')return caches.match('index.html').then(h=>h&&h.ok?h:new Response(OFFLINE,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
    return new Response('',{status:504});
  })));
});
