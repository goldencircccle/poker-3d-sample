/* 自動產生(vite.sample3d.config.ts 的 offlineCache);不要手改 */
const CACHE = 'poker3d-f15851a81824';
const ASSETS = ["./","./flat.html","./bracelet-event-DPGtY2_l.glb","./cup-year-GmodEHYi.glb","./flat-BtzXcotz.js","./index-Clej38Gp.css","./index-LbZe8y2g.js","./legacy-DtdXHwaU.glb","./logo-DWbyWPrd.webp","./prize-wall-DEzAyfVP.glb","./ring-tour-DXdyugh9.glb","./splash-CbTzIsui.js","./splash-CilevfkX.webp","./apple-touch-icon.png","./art/logo.webp","./art/splash.webp","./cards/atlas.webp","./icon-192.png","./icon-512.png","./manifest.webmanifest","./models/beaver-q.glb","./models/panda-q.glb","./models/polar-bear-q.glb","./models/rabbit-dealer-q.glb","./models/river-otter-q.glb","./models/snow-leopard-q.glb","./sfx/allin.wav","./sfx/bet.wav","./sfx/bubble.wav","./sfx/call.wav","./sfx/check.wav","./sfx/chips1.wav","./sfx/chips2.wav","./sfx/chips3.wav","./sfx/deal1.wav","./sfx/deal2.wav","./sfx/deal3.wav","./sfx/deal4.wav","./sfx/flip1.wav","./sfx/flip2.wav","./sfx/flip3.wav","./sfx/fold.wav","./sfx/heart.wav","./sfx/turn.wav","./sfx/win.wav"];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // PF-46:'no-cache' = 先問網站「有沒有變」(沒變回 304,不重傳),用瀏覽器剛抓過的那份;以前用 reload 模式,會把網頁剛下載的程式、模型整包再抓一遍
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'no-cache' })))));
});

self.addEventListener('activate', (event) => {
  // 只刪 3D 版自己的舊快取(同一個網域還有 2D 遊戲的快取,不能動)
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('poker3d-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const BASE = new URL('./', self.location.href).pathname;
const OFFLINE = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font:16px sans-serif;padding:24px">現在沒有網路,這一頁還沒存到手機裡。連上網路後再開一次就好。<p>You are offline and this page is not saved on your phone yet. Connect and open it again.</p></body>';
// 打包產生的檔名帶雜湊(例如 index-AbC123xY.js),內容永遠不變
const HASHED = /-[A-Za-z0-9_-]{8}.(js|css|webp|png|jpg)$/;

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // 只有首頁與 2D 頁存成「頁面」(其他網址照常上網,不存,免得蓋掉離線首頁)
    const path = url.pathname;
    const key = path === BASE || path === BASE + 'index.html' ? './' : path === BASE + 'flat.html' ? './flat.html' : null;
    if (!key) return;
    event.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then((res) => {
        if (res.ok && (res.headers.get('content-type') || '').includes('text/html')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); }
        return res;
      })
      .catch(() => caches.match(key).then((hit) => hit || new Response(OFFLINE, { headers: { 'content-type': 'text/html; charset=utf-8' } }))));
    return;
  }
  const save = (res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  if (HASHED.test(url.pathname)) {
    // 帶雜湊的:先用存起來的
    event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then(save)));
  } else {
    // 沒帶雜湊的(牌面圖集、角色模型、圖示):有網路先抓新的(更新後第一次打開就是新的),沒網路才用存起來的
    event.respondWith(fetch(req, { cache: 'no-cache' }).then(save).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || Response.error())));
  }
});
