const version='psicolab-__CACHE_ID__'
const urls=/*URLS*/[]

// Browsers can request several ranges at once. Share one complete download
// per URL, since Cache Storage cannot store a 206 response.
const downloads = new Map()
async function loadMedia(url) {
  const cache = await caches.open(version).catch(() => null)
  const saved = cache && (await cache.match(url, { ignoreVary: true }).catch(() => null))
  if (saved) return saved

  // Fetch by URL to omit Range and any conditional request headers.
  const response = await fetch(url)
  if (cache && response.status === 200 && !response.redirected) {
    // Even with no space left, the downloaded file is still playable.
    await cache.put(url, response.clone()).catch(() => {})
  }
  return response
}

async function serveMedia(request) {
  const { url } = request
  if (!downloads.has(url)) {
    downloads.set(url, loadMedia(url).finally(() => downloads.delete(url)))
  }
  const response = (await downloads.get(url)).clone()
  const range = request.headers.get('Range')?.trim().match(/^bytes=(\d*)-(\d*)$/i)
  if (response.status !== 200 || !range || !(range[1] || range[2])) return response

  const validator = request.headers.get('If-Range')
  if (validator && validator !== response.headers.get('ETag') &&
      validator !== response.headers.get('Last-Modified')) return response

  const bytes = await response.arrayBuffer()
  const size = bytes.byteLength
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]))
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
  if (start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + size, 'Accept-Ranges': 'bytes' },
    })
  }
  const headers = new Headers(response.headers)
  headers.delete('Content-Encoding')
  headers.set('Accept-Ranges', 'bytes')
  headers.set('Content-Length', String(end - start + 1))
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size)
  return new Response(bytes.slice(start, end + 1), { status: 206, headers })
}

self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(urls))))
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith('psicolab-')&&k!==version)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url)
if(u.origin!==location.origin||e.request.method!=='GET'||e.request.headers.get('RSC'))return
if(/^\/media\/.+\.(mp4|mp3)$/i.test(u.pathname)){
  e.respondWith(serveMedia(e.request).catch(()=>Response.error()))
  return
}
e.respondWith((async()=>{
const c=await caches.open(version)
const item=await c.match(e.request,{ignoreSearch:true,ignoreVary:true})
if(item)return item
if(u.pathname==='/voz/vosk-0.0.8.js'){
  try{
    const worker=await fetch(e.request)
    if(worker.ok)await c.put(e.request,worker.clone()).catch(()=>{})
    return worker
  }catch{return Response.error()}
}
try{return await fetch(e.request)}catch{return e.request.mode==='navigate'?await c.match('/offline.html'):Response.error()}
})())
})
