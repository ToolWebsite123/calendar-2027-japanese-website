const CACHE="koyomi-v3";
const ASSETS=["./","rokuyo","holidays","monthly","age","era","countdown","moon","kichijitsu","days","finder","myholidays","overlay","family","assets/style.css?v=3","assets/qrcode.min.js?v=3","assets/common.js?v=3","assets/icon-192.png","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;})
 .catch(()=>caches.match(e.request).then(r=>r||caches.match("./"))));});
