// The app moved to /backstory/. This replaces the old offline copy: it clears its caches, removes itself,
// and reloads any open pages so they follow the move. Diaries are kept, as they're stored per site, not per path.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
