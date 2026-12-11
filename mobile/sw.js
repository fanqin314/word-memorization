/* ==========================================================================
   随身刷词 · 离线加速 Service Worker
   --------------------------------------------------------------------------
   为什么要它：GitHub Pages 到这边的往返一次 2~3 秒，页面还是一条串行链
   （HTML 等 2.2s → index.js 1.1s → 意象分片 0.6s → 插画 1.0s）。
   每次打开都重付一遍，跟带宽无关——是往返次数的问题。
   装上 SW 后这些往返只付第一次，之后从本地缓存出，打开是毫秒级。

   策略（按资源性质分）：
     图片 / 音频 / 字体      cache-first，命中就直接给，永不再请求
     词表数据（data/）        network-first，2 秒内没回音先用缓存顶住
     页面与脚本样式           stale-while-revalidate，先给缓存再后台换新

   缓存按版本号整体失效：页面 / 脚本 / 样式有更新时，把下面的 CACHE 版本 +1，
   新 SW 激活时会清掉旧缓存，避免用户一直看到旧界面。

   注意：每个 handler 都必须把「写缓存」的 promise 挂到 event.waitUntil，
   并且要在同步阶段挂——放进 await 之后再调用会抛 InvalidStateError，
   结果是缓存静默写不进去（第一次写这一版就踩了，只存下 3 条）。
   ========================================================================== */
'use strict';

const CACHE = 'wm-cache-v2';
const NET_TIMEOUT = 2000;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* 这些扩展名内容基本不变，命中就返回，连后台更新都省了 */
const COLD = /\.(webp|png|jpe?g|gif|svg|ico|mp3|m4a|wav|woff2?|ttf)$/i;

function offline(){
  return new Response('', {status: 504, statusText: 'offline'});
}
function delay(ms){
  return new Promise(done => setTimeout(() => done(null), ms));
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;

  if(COLD.test(url.pathname)){ event.respondWith(cacheFirst(event)); return; }
  if(/\/data\//.test(url.pathname)){ event.respondWith(networkFirst(event)); return; }
  event.respondWith(staleWhileRevalidate(event));
});

/* 命中即返回；没有就去拿，拿到存一份 */
function cacheFirst(event){
  const req = event.request;
  const cacheP = caches.open(CACHE);
  const hitP = cacheP.then(c => c.match(req.url));
  const work = hitP.then(hit => {
    if(hit) return hit;                               /* 有就不再碰网络 */
    return fetch(req).then(res => {
      if(res && (res.ok || res.type === 'opaque')){
        return cacheP.then(c => c.put(req.url, res.clone())).then(() => res);
      }
      return res;
    });
  }).catch(() => offline());
  event.waitUntil(work.catch(() => {}));
  return work;
}

/* 词表优先拿新的，但链路慢到 2 秒还没回音时先用缓存的顶上，别让首屏干等 */
function networkFirst(event){
  const req = event.request;
  const cacheP = caches.open(CACHE);
  const hitP = cacheP.then(c => c.match(req.url));
  const netP = fetch(req).then(res => {
    if(res && res.ok) return cacheP.then(c => c.put(req.url, res.clone())).then(() => res);
    return res;
  }).catch(() => null);
  event.waitUntil(netP.catch(() => {}));               /* 缓存更新跑完再收工 */
  return hitP.then(hit => {
    if(!hit) return netP.then(r => r || offline());
    return Promise.race([netP, delay(NET_TIMEOUT)]).then(r => r || hit);
  });
}

/* 先给缓存（毫秒级出画面），同时后台换成新版本，下次访问即最新 */
function staleWhileRevalidate(event){
  const req = event.request;
  const cacheP = caches.open(CACHE);
  const hitP = cacheP.then(c => c.match(req.url));
  const netP = fetch(req).then(res => {
    if(res && res.ok) return cacheP.then(c => c.put(req.url, res.clone())).then(() => res);
    return res;
  }).catch(() => null);
  event.waitUntil(netP.catch(() => {}));
  return hitP.then(hit => hit || netP.then(r => r || offline()));
}
