/* يحفظ التطبيق كامل على الجوال من أول فتحة، وبعدها ما يحتاج إنترنت.
   مع كل تحديث غيّر VERSION عشان الجوال ياخذ الملفات الجديدة. */
const VERSION='saarati-13';
const SHELL=['./','index.html','manifest.webmanifest','fonts.css','core.js','app.js',
  'fonts/changa-arabic-600-normal.woff2','fonts/changa-arabic-700-normal.woff2','fonts/changa-latin-600-normal.woff2','fonts/changa-latin-700-normal.woff2',
  'fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2','fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2','fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2','fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2',
  'fonts/ibm-plex-sans-arabic-latin-400-normal.woff2','fonts/ibm-plex-sans-arabic-latin-500-normal.woff2','fonts/ibm-plex-sans-arabic-latin-600-normal.woff2','fonts/ibm-plex-sans-arabic-latin-700-normal.woff2',
  'icons/icon.svg','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(VERSION);await c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('saarati-')&&k!==VERSION)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(VERSION);
    return await c.match(e.request,{ignoreSearch:true})??(e.request.mode==='navigate'?await c.match('./'):null)??fetch(e.request)})());
});
