const C='sijillat-v8';
const LOCAL=['./','index.html','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','eatizaz-p.jpg','eatizaz-l.jpg'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>
 c.addAll(LOCAL).then(()=>Promise.allSettled(LIBS.map(u=>c.add(new Request(u,{mode:'no-cors'})).catch(()=>{}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sijillat-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 const mine=u.origin===location.origin;
 const lib=LIBS.includes(r.url)||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(r.method!=='GET'||!(mine||lib))return;
 const put=res=>{if(res.ok||res.type==='opaque'){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res};
 // الصفحة وملفاتها: الشبكة أولاً لتصل التحديثات، والمكتبات والخطوط: المحفوظ أولاً
 e.respondWith(mine
  ?fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error())))
  :caches.match(r).then(m=>m||fetch(r).then(put)));
});
