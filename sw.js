// Network first, saved copy when offline. Only this app's own files and its fonts.
const C="monsters-2";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","icon.png","manifest.webmanifest","m/mari.webp","m/home.webp","m/bus.webp","m/digi.webp","m/brolly.webp","m/achoo.webp","m/milk.webp","m/mama.webp","m/ptptn.webp","m/trust.webp","m/dress.webp","m/papa.webp","m/cny.webp","m/yeti.webp","m/other.webp","m/hero.webp"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const saved=async()=>await caches.match(e.request)||(e.request.mode==="navigate"&&await caches.match("./"));
  // If the host answers with an error (limit reached, page gone), open the saved copy too.
  e.respondWith(fetch(e.request).then(async r=>{if(r.ok||r.type==="opaque"){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));return r}return await saved()||r}).catch(async()=>await saved()||Response.error()));
});
