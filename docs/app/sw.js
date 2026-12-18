const VERSION="977e636622f6e13fc2d5"; const ASSETS=["index.html","app.webmanifest","icon-192.png","icon-512.png","assets/cfb-Cmh3Q7qz.js","assets/index-D90a4DIa.js","assets/index-dV_y1RVs.css","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/office-D9QMvQcK.js","assets/orb-BgAs7HRp.webp","assets/pdf-BYXOhd9g.js","assets/pdf.worker.min-Bv8u2HKX.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/wllama-94UEx0Ty.js","assets/wllama-DTxmcCWH.wasm"];
const root=self.registration.scope
const prefix='lifedesk-ui-'+new URL(root).pathname
const name=prefix+VERSION
const files=new Set(ASSETS.map(file=>new URL(file,root).href))
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(name).then(c=>c.addAll([...files].map(url=>new Request(url,{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url);url.search='';url.hash=''
 const key=url.href===root?new URL('index.html',root).href:url.href
 if(!files.has(key))return
 event.respondWith(caches.open(name).then(async c=>(await c.match(key))||fetch(event.request)))
})
