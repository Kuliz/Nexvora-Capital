"use strict";
const SCOPE = self.registration.scope;
const PREFIX = 'nexvora-pwa:' + SCOPE + ':';
const CACHE = PREFIX + 'v1';
const urls = ["index.html", "install.html", "style.css", "pwa.js", "manifest.webmanifest", "assets/nexvora-brand.webp", "assets/nexvora-logo.webp", "assets/icon-192.png", "assets/icon-512.png", "assets/apple-touch-icon.png", "assets/icon-maskable.png", "config.js", "app.js"].map(path => new URL(path,SCOPE).href);
const allowed = new Set(urls);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request=event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(SCOPE)) return;
  const canonical=new URL(url.pathname,url.origin).href;
  const key = canonical === SCOPE ? new URL('index.html',SCOPE).href : canonical;
  if (!allowed.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') await cache.put(key,response.clone());
      return response;
    } catch (_) {
      return (await cache.match(key)) || new Response('Nexvora is offline. Reconnect to load this page.',{status:503,headers:{'Content-Type':'text/plain'}});
    }
  })());
});
