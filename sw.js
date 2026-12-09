// Syarat dari Chrome supaya tombol "Instal" muncul. Tidak menyimpan data apa pun.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta name="viewport" content="width=device-width"><p style="font:16px sans-serif;padding:24px">Tidak ada internet. Coba lagi nanti.</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
