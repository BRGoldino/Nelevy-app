var C='nelevy-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','index.html','manifest.webmanifest','icon-192.png'])}));self.skipWaiting()});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(function(r){if(r.ok){var x=r.clone();caches.open(C).then(function(c){c.put(e.request,x)})}return r}).catch(function(){return caches.match(e.request)}))});
