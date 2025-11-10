const CACHE_NAME = 'emergency-toolbox-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css',
    'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js'
    // 實際部署時，請將 icon-192.png 和 icon-512.png 加入此列表
];

// 安裝 Service Worker 並緩存資產
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// 攔截請求並從緩存中提供資源
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // 緩存中找到資源，直接返回
                if (response) {
                    return response;
                }
                // 緩存中沒有，發起網路請求
                return fetch(event.request);
            })
    );
});

// 啟用 Service Worker 並清理舊緩存
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName); // 刪除不在白名單的舊緩存
                    }
                })
            );
        })
    );
});