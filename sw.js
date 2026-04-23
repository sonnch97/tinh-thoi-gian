self.addEventListener('fetch', (event) => {
  // Đoạn code này giúp app load dữ liệu từ bộ nhớ đệm
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});