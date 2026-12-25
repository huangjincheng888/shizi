const key='shizi-1.10',home=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(home,{cache:'reload'})
 if(!r.ok||!(await r.clone().text()).includes('V1.10'))throw Error('更新未就绪')
 await (await caches.open(key)).put(home,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('shizi-')&&k!==key)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode==='navigate'&&[home,home+'index.html',home+'v1.10.html'].includes(u.origin+u.pathname))e.respondWith(caches.open(key).then(c=>c.match(home)).then(r=>r||fetch(e.request)))
})
