const V='finanzas-7ed19224';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET')return;
 if(r.mode==='navigate'){
  e.respondWith(new Promise(res=>{
   let done=false;
   const out=x=>{if(!done){done=true;res(x);}};
   const fb=()=>caches.match('./index.html').then(h=>{if(h)out(h);});
   const t=setTimeout(fb,3000);
   fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(n=>{
    clearTimeout(t);
    if(n&&n.ok){const cp=n.clone();caches.open(V).then(c=>c.put('./index.html',cp));out(n);}
    else fb().then(()=>{if(!done)out(n);});
   }).catch(()=>{clearTimeout(t);caches.match('./index.html').then(h=>out(h||Response.error()));});
  }));
  return;
 }
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(x=>{if(x&&x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp));}return x;}).catch(()=>hit);
  return hit||net;
 }));
});
