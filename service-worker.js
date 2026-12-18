// Retire the old Buchvik offline worker when updating the existing /kids/ app.
// Don't remove unrelated caches or any saved learning progress.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>/^bukvik-static-v\d+$/.test(k)).map(k=>caches.delete(k)));
    await self.registration.unregister();
  })());
});
