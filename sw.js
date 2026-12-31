// Network first, saved copy when offline. Only this app's own files and its fonts.
const C="monsters-10";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","icon-3d.png","manifest.webmanifest","m/mari.webp","m/mari-happy.webp","m/home.webp","m/home-happy.webp","m/bus.webp","m/bus-happy.webp","m/digi.webp","m/digi-happy.webp","m/brolly.webp","m/brolly-happy.webp","m/achoo.webp","m/achoo-happy.webp","m/milk.webp","m/milk-happy.webp","m/mama.webp","m/mama-happy.webp","m/ptptn.webp","m/ptptn-happy.webp","m/trust.webp","m/trust-happy.webp","m/dress.webp","m/dress-happy.webp","m/papa.webp","m/papa-happy.webp","m/cny.webp","m/cny-happy.webp","m/yeti.webp","m/yeti-happy.webp","m/other.webp","m/other-happy.webp","m/hero.webp"].map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const saved=async()=>await caches.match(e.request)||(e.request.mode==="navigate"&&await caches.match("./"));
  // If the host answers with an error (limit reached, page gone), open the saved copy too.
  // Pages are always checked with the host, so an update shows straight away.
  e.respondWith((e.request.mode==="navigate"?fetch(e.request.url,{cache:"no-cache"}):fetch(e.request)).then(async r=>{if(r.ok||r.type==="opaque"){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));return r}return await saved()||r}).catch(async()=>await saved()||Response.error()));
});
