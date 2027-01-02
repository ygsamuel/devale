// Réseau d'abord (toujours la dernière version), copie gardée pour jouer sans connexion
const C='devale-12',F=['./','three.min.js','hero.json','cerf.json','neige.jpg','roche.jpg','ecorce.jpg','planches.jpg','ciel.jpg','ciel2.jpg','aiguilles.jpg','sol.jpg','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('devale-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin)e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())));
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>{const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)));return r})))});
