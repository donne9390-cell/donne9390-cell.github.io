/* My AJCAL : ouverture rapide et lecture hors connexion */
var V="ajcal-v4",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:"reload"})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url),same=u.origin===location.origin,sdk=u.hostname==="www.gstatic.com"&&u.pathname.indexOf("/firebasejs/")===0;
 if(!same&&!sdk)return;
 var page=r.mode==="navigate"||(same&&(/\/$/.test(u.pathname)||/index\.html$/.test(u.pathname)));
 if(page){e.respondWith(new Promise(function(ok){var done=0,t=setTimeout(function(){caches.match("index.html").then(function(m){if(m&&!done){done=1;ok(m)}})},3500);
  fetch(r,{cache:"no-cache"}).then(function(res){clearTimeout(t);if(res&&res.ok){var c=res.clone();caches.open(V).then(function(ca){ca.put("index.html",c)})}if(!done){done=1;ok(res)}}).catch(function(){clearTimeout(t);caches.match("index.html").then(function(m){if(!done){done=1;ok(m||Response.error())}})})}));return}
 e.respondWith(caches.match(r).then(function(m){var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque")){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)})}return res}).catch(function(){return m});return m||net}))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){return l.length?l[0].focus():self.clients.openWindow("./")}))});
