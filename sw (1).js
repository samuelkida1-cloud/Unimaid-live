/* Unimaid Live service worker: shows push notifications and opens the right screen when tapped. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});   /* lets the browser offer "Install app"; no caching */

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    /* if the app is open and on screen, the live in-app updates already tell the student */
    if (wins.some(w => w.visibilityState === 'visible' && w.focused)) return;
    await self.registration.showNotification(data.title || 'Unimaid Live', {
      body: data.body || '',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      tag: data.tag || 'unimaid-live',
      renotify: true,
      data: { open: data.open || '' }
    });
  })());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const open = (event.notification.data && event.notification.data.open) || '';
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (wins.length){
      const w = wins[0];
      try { await w.focus(); } catch (e) {}
      w.postMessage({ type: 'open', open });
      return;
    }
    await self.clients.openWindow(new URL('./?open=' + encodeURIComponent(open), self.registration.scope).href);
  })());
});
