/* Keeps the app working offline once it has been opened. Change V when you update the app's files. */
const V='music-accounts-v1';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png',
 'inter.woff2','inter-tight.woff2','jspdf.umd.min.js','jszip.min.js','exceljs.min.js','xlsx.full.min.js','pdf.min.js','pdf.worker.min.js',
 'tesseract.min.js','tesseract-worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ca=>ca.put('index.html',c))}return res})
   .catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
  if(res.ok&&res.type==='basic'){const c=res.clone();caches.open(V).then(ca=>ca.put(r,c))}return res})));
});
