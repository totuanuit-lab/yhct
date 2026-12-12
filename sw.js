/* Bộ Công Cụ YHCT — service worker: chạy ngoại tuyến, cập nhật nền
   © PhuocLanh. Bảo lưu mọi quyền.
   v11.34.2: không dựng lại Request điều hướng (một số trình duyệt nhân Chromium cũ báo lỗi → hiện "Chưa có bản lưu"),
             thử mạng lần 2, trang dự phòng có nút Thử lại / Gỡ bộ nhớ đệm, cài đặt tải index.html một lần. */
const VER = 'yhct-v11.34.2';
const CORE = ['./index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const PAGE = './index.html';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(CORE).catch(() => c.add(PAGE).catch(() => null))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const mine = await caches.open(VER), has = await mine.match(PAGE);
    const ks = await caches.keys();
    /* chỉ xóa bản cũ khi bản mới đã có trang chính — tránh mất cả hai */
    if (has) await Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)));
    if (self.registration.navigationPreload) { try { await self.registration.navigationPreload.disable(); } catch(e){} }
    await self.clients.claim();
  })());
});
function sameOrigin(req){ try { return new URL(req.url).origin === self.location.origin; } catch(e){ return false; } }
async function anyCachedPage(){
  const own = await caches.open(VER).then(c => c.match(PAGE));
  if (own) return own;
  return caches.match(PAGE, {ignoreSearch:true}) || null;      /* còn bản của phiên bản trước thì vẫn mở được */
}
async function fromNet(url){
  try { return await fetch(url, {cache:'no-cache', credentials:'same-origin', redirect:'follow'}); }
  catch(e){ try { return await fetch(url); } catch(e2){ return null; } }
}
const FALLBACK = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bộ Công Cụ YHCT</title>'
 + '<body style="font-family:system-ui,sans-serif;padding:24px;max-width:640px;line-height:1.55;color:#17312b">'
 + '<h3 style="margin:0 0 8px">Chưa tải được ứng dụng</h3>'
 + '<p>Máy chưa có bản lưu ngoại tuyến và lần tải vừa rồi không thành công. Kiểm tra mạng rồi bấm <b>Thử lại</b>. Nếu vẫn không được, bấm <b>Gỡ bộ nhớ đệm và tải lại</b> (không mất dữ liệu bệnh án/ghi chú đã lưu trong máy).</p>'
 + '<p><button onclick="location.reload()" style="font:inherit;padding:8px 16px;margin-right:8px">↻ Thử lại</button>'
 + '<button id="rs" style="font:inherit;padding:8px 16px">Gỡ bộ nhớ đệm và tải lại</button></p><p id="st" style="color:#666"></p>'
 + '<script>document.getElementById("rs").onclick=async function(){document.getElementById("st").textContent="Đang gỡ…";try{var r=await navigator.serviceWorker.getRegistrations();for(var i=0;i<r.length;i++)await r[i].unregister();var k=await caches.keys();for(var j=0;j<k.length;j++)await caches.delete(k[j])}catch(e){}location.reload()};'
 + 'addEventListener("online",function(){location.reload()});var n=0,t=setInterval(function(){if(navigator.onLine&&++n<=6)fetch(location.href,{cache:"no-store"}).then(function(r){if(r.ok){clearInterval(t);location.reload()}}).catch(function(){})},5000);</script>';

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !sameOrigin(req)) return;          /* không chặn tài nguyên ngoài */
  const u = new URL(req.url);
  const isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname);
  if (isPage && /\/(index\.html)?$/.test(u.pathname)){
    e.respondWith((async () => {
      const c = await caches.open(VER), cached = await anyCachedPage();
      const net = fromNet(u.origin + u.pathname).then(async r => {
        if (r && r.ok && r.type === 'basic'){
          const old = cached && (cached.headers.get('etag') || cached.headers.get('last-modified'));
          const neu = r.headers.get('etag') || r.headers.get('last-modified');
          try { await c.put(PAGE, r.clone()); } catch(err){}
          if (cached && old && neu && old !== neu){
            const cs = await self.clients.matchAll({type:'window'});
            cs.forEach(cl => cl.postMessage({type:'yhSwUpdate'}));
          }
        }
        return r;
      });
      if (cached){ e.waitUntil(net); return cached; }
      const r = await net;
      if (r) return r;                                               /* có mạng: trả thẳng kết quả máy chủ */
      return new Response(FALLBACK, {headers:{'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'no-store'}});
    })());
    return;
  }
  if (req.mode === 'navigate') return;                            /* trang khác: để trình duyệt tự tải */
  e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => {
    if (r && r.ok && r.type === 'basic'){ const cp = r.clone(); caches.open(VER).then(c => c.put(req, cp)).catch(() => {}); }
    return r;
  })));
});
