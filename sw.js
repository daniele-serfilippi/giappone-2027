// Offline support: keeps the page and every photo it references on the device.
// The photo list is read from index.html, so nothing here needs updating when the site changes.
'use strict';
const CACHE = 'giappone-2027';
const PAGE = new URL('./', self.registration.scope).href;
const EXTRA = ['manifest.webmanifest', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-180.png'];
const usable = r => r && r.status === 200 && r.type === 'basic' && !r.redirected;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(refreshPage());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function refreshPage() {
  const r = await fetch(PAGE, {cache: 'no-cache'});
  if (!usable(r)) throw new Error('page ' + r.status);
  await (await caches.open(CACHE)).put(PAGE, r.clone());
  return r.text();
}

async function saveAll(report) {
  const html = await refreshPage();
  const cache = await caches.open(CACHE);
  const paths = new Set([...EXTRA, ...[...html.matchAll(/(?:src|href)="(img\/[^"]+)"/g)].map(m => m[1])]);
  const urls = [...paths].map(p => new URL(p, PAGE).href);
  const wanted = new Set([PAGE, ...urls]);
  const have = new Set((await cache.keys()).map(r => r.url));
  await Promise.all([...have].filter(u => !wanted.has(u)).map(u => cache.delete(u)));
  const queue = urls.filter(u => !have.has(u));
  let done = urls.length - queue.length, failed = 0;
  const worker = async () => {
    for (let u; (u = queue.shift());) {
      try {
        const r = await fetch(u, {cache: 'no-cache'});
        if (!usable(r)) throw new Error(String(r.status));
        await cache.put(u, r);
        done++;
      } catch (err) { failed++; }
      report({done, failed, total: urls.length});
    }
  };
  await Promise.all(Array.from({length: 6}, worker));
  report({done, failed, total: urls.length, finished: true});
}

self.addEventListener('message', e => {
  if (e.data !== 'save' || !e.source) return;
  const report = m => e.source.postMessage({offline: m});
  e.waitUntil(saveAll(report).catch(() => report({error: true})));
});

self.addEventListener('fetch', e => {
  const {request} = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    const path = new URL(request.url).pathname, base = new URL(PAGE).pathname;
    if (path === base || path === base + 'index.html') e.respondWith(page(e));
    return;
  }
  if (/\/img\/|\.webmanifest$/.test(request.url)) e.respondWith(asset(e));
});

// Page: newest version when the network answers quickly, saved copy otherwise.
async function page(e) {
  const cache = await caches.open(CACHE);
  const network = fetch(e.request).then(async r => {
    if (usable(r)) await cache.put(PAGE, r.clone());
    return r;
  });
  e.waitUntil(network.catch(() => {}));
  const saved = await cache.match(PAGE);
  if (!saved) return network;
  const slow = new Promise(res => setTimeout(res, 4000));
  const r = await Promise.race([network.catch(() => null), slow]);
  return r && r.status < 500 ? r : saved;
}

// Photos: saved copy at once, refreshed in the background.
async function asset(e) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(e.request.url);
  const network = fetch(e.request.url, {cache: 'no-cache'}).then(async r => {
    if (usable(r)) await cache.put(e.request.url, r.clone());
    return r;
  });
  if (!saved) return network;
  e.waitUntil(network.catch(() => {}));
  return saved;
}
