// Schafkopf Trainer – Service Worker: offline spielen + Updates
const VERSION='3.2.0';
const CACHE='sk-'+VERSION;
const FILES=['./','./index.html','./manifest.webmanifest','./firebase-config.js','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/maskable-512.png'].concat(Array.from({length:32},(_,i)=>'./cards/orig/'+String(i).padStart(2,'0')+'.jpg'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sk-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // App-Dateien: zuerst aus dem Speicher (offline), im Hintergrund nichts nachladen – neue Versionen kommen über ein neues sw.js
  if(u.pathname.endsWith('version.txt'))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok&&(u.pathname.endsWith('.html')||u.pathname.includes('/cards/'))){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return res;}).catch(()=>caches.match('./index.html'))));});
