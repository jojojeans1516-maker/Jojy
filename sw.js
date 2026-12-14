// Fonctionne uniquement avec une connexion internet : aucun contenu n'est mis en cache.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
e.respondWith(fetch(e.request).catch(()=>new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#04060f;color:#eaf6ff;font-family:system-ui;text-align:center;padding:20px"><div><h1 style="color:#00e5ff">Connexion internet requise</h1><p>Ce site fonctionne uniquement en ligne. Reconnectez-vous puis actualisez la page.</p></div>',{headers:{'Content-Type':'text/html;charset=utf-8'}})))});
