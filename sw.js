/* Bộ Công Cụ YHCT — service worker: chạy ngoại tuyến, cập nhật nền
   © PhuocLanh. Bảo lưu mọi quyền. */
const VER = 'yhct-v11.32.1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function sameOrigin(req){ try { return new URL(req.url).origin === self.location.origin; } catch(e){ return false; } }
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !sameOrigin(req)) return;          /* không chặn tài nguyên ngoài */
  const isPage = /\/(index\.html)?$/.test(new URL(req.url).pathname);   /* chỉ trang chính, không chiếm trang khác */
  if (isPage){
    /* Trang chính: trả bản đã lưu ngay (mở nhanh, chạy ngoại tuyến), tải bản mới ở nền */
    e.respondWith(caches.open(VER).then(async c => {
      const cached = await c.match('./index.html');
      const net = fetch(req, {cache:'no-cache'}).then(async r => {
        if (r && r.ok && r.type === 'basic'){
          const old = cached && (cached.headers.get('etag') || cached.headers.get('last-modified'));
          const neu = r.headers.get('etag') || r.headers.get('last-modified');
          await c.put('./index.html', r.clone());
          if (cached && old && neu && old !== neu){
            const cs = await self.clients.matchAll({type:'window'});
            cs.forEach(cl => cl.postMessage({type:'yhSwUpdate'}));
          }
        }
        return r;
      }).catch(() => null);
      if (cached){ e.waitUntil(net); return cached; }
      return (await net) || new Response('<meta charset="utf-8"><p style="font-family:sans-serif;padding:20px">Chưa có bản lưu ngoại tuyến. Hãy mở khi có mạng một lần.</p>', {headers:{'Content-Type':'text/html; charset=utf-8'}});
    }));
    return;
  }
  e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => {
    if (r && r.ok && r.type === 'basic'){ const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)); }
    return r;
  })));
});
