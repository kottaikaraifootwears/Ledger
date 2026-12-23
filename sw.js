// Network first, cached copy when offline
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || ![location.hostname, 'www.gstatic.com'].includes(url.hostname)) return;
  e.respondWith(caches.open('ledger').then(c =>
    fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })
      .catch(() => c.match(e.request))));
});
