const version='psicolab-__CACHE_ID__'
const urls=/*URLS*/[]
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls))))
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith('psicolab-')&&k!==version)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url)
if(u.origin!==location.origin||e.request.method!=='GET'||e.request.headers.get('RSC'))return
e.respondWith((async()=>{
const c=await caches.open(version)
const item=await c.match(e.request,{ignoreSearch:true,ignoreVary:true})
if(item)return item
try{return await fetch(e.request)}catch{return e.request.mode==='navigate'?await c.match('/offline.html'):Response.error()}
})())
})
