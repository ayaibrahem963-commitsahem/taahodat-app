const CACHE_NAME = 'taahodat-final-v100';

// äßÊÝí ÈÊÎÒíä ÇáÕÝÍÉ ÇáÑÆíÓíÉ æÇáãáÝÇÊ ÇáÃÓÇÓíÉ ÝÞØ
const ASSETS = [
    './',
    './index.html',
    './manifest.json'
];

// ÇáÊËÈíÊ: ÊÎÒíä ÇáãáÝÇÊ ÇáÃÓÇÓíÉ
self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// ÇáÊäÔíØ: ÍÐÝ ÇáßÇÔ ÇáÞÏíã
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// ÇáÌáÈ: ÇÓÊÑÇÊíÌíÉ ÂãäÉ ÊÊÌäÈ ÎØÃ ÇáÊÍæíá
self.addEventListener('fetch', (event) => {
    // áÇ äÊÏÎá ÅáÇ Ýí ØáÈÇÊ ÇáÕÝÍÇÊ (navigate)
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).catch(() => {
                // ÚäÏ ÇäÞØÇÚ ÇáÅäÊÑäÊ¡ äÑÌÚ ÇáÕÝÍÉ ÇáãÎÒäÉ
                return caches.match('./index.html');
            })
        );
    }
});
