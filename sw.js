// shell files are cached for offline start; decrypted pages live in "tr-content" and are filled by index.html
const S='tr-shell-2',C='tr-content',F='tr-fonts',SH=['./','manifest.webmanifest','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(S).then(c=>c.addAll(SH)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tr-shell-')&&x!==S).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location).pathname;if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(F).then(async c=>{const h=await c.match(r.url);if(h)return h;const n=await fetch(r.url,{mode:'cors',credentials:'omit'});if(n.ok)c.put(r.url,n.clone());return n}));
 if(u.origin!==location.origin||!u.pathname.startsWith(base))return;
 const p=u.pathname.slice(base.length);
 if(p.startsWith('app/')||p==='app'){const k=u.origin+u.pathname+(u.pathname.endsWith('/')?'index.html':'');
  return e.respondWith(caches.open(C).then(c=>c.match(k)).then(h=>h||(r.mode==='navigate'?Response.redirect(new URL('./',self.location).href,302):new Response('',{status:404}))))}
 if(p===''||p==='index.html')return {const me=new URL('./',self.location).href,net=fetch(r).then(n=>{if(n.ok){const q=n.clone();caches.open(S).then(c=>c.put('./',q))}return n}),old=caches.match(me);net.catch(()=>{});/* weak signal at sea: do not wait for the network longer than 2 s */return e.respondWith(old.then(h=>h?Promise.race([net,new Promise(k=>setTimeout(()=>k(h),2000))]).catch(()=>h.clone()):net))};
 if(p==='version.json'||p.startsWith('p/'))return;
 e.respondWith(caches.match(r).then(h=>h||fetch(r)))});
