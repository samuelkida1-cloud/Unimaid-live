
/* UNIMAID LIVE SERVICE WORKER */

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

/* Keep the app installable. No offline caching for now. */
self.addEventListener('fetch', event => {
  // No caching.
});

/* Handle notification clicks */
self.addEventListener('notificationclick', event => {
  event.notification.close();

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    });

    if (windows.length > 0) {
      await windows[0].focus();
      return;
    }

    await self.clients.openWindow(
      self.registration.scope
    );
  })());
});
