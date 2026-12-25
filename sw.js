// Juratlas, offline copy. The network always comes first; the copy is used only when there is no answer.
// To switch it off for everyone, replace this file with one that calls self.registration.unregister().
const C='juratlas-1',BIG=/^\/ocr\/|\.woff2$|^\/three\.min\.js/,NO=/agent-worker|^\/sw\.js/;
const CORE=['/','/read-my-paper','/app.webmanifest','/icon-192.png','/geist.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('juratlas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const key=r=>{const u=new URL(r.url);return r.mode==='navigate'?u.origin+u.pathname:u.origin+u.pathname};
const put=async(r,s)=>{if(s.ok&&s.type==='basic'&&s.status===200)try{await(await caches.open(C)).put(key(r),s)}catch{}};
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||NO.test(u.pathname)||r.headers.has('range'))return;
if(BIG.test(u.pathname)){e.respondWith(caches.match(key(r)).then(m=>m||fetch(r).then(s=>{e.waitUntil(put(r,s.clone()));return s})));return}
e.respondWith((async()=>{const m=caches.match(key(r)),n=fetch(r).then(s=>{e.waitUntil(put(r,s.clone()));return s});try{const s=await Promise.race([n,new Promise((_,x)=>setTimeout(()=>m.then(z=>z&&x(0)),6000))]);if(s.status<500)return s;return await m||s}catch{return await m||(r.mode==='navigate'&&await caches.match(location.origin+'/'))||n}})())});
