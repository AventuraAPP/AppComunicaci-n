// © 2026 Roy Brenes Navarro · Creador de ORIÓN Radio
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('ORIÓN Radio necesita internet. Recuperá la conexión y recargá la página.',{headers:{'Content-Type':'text/plain;charset=utf-8'}})))})
