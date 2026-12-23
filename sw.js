const CACHE_NAME = 'showmix-v1';
const urlsToCache = [
 '/',
 '/style.css',
 '/images/logo.png'
];

self.addEventListener('install',event=>
 {
  event.waitUntil(caches.open(CACHE_NAME)
  .then(chache=> cache.addAll(urlsToCache))
  );
 });
 self.addEventListener('fetch'event=>
  {
   event.respondWith(
    caches.match(event.request)
    .then(respond=>response||fetch(event.request)
   )
 );
});