/* Портал Лизы: приём фото из «Поделиться» на телефоне */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);
 if(e.request.method!=='POST'||!/\/share\/?$/.test(u.pathname))return;
 e.respondWith((async function(){var n=0;try{var fd=await e.request.formData(),fs=fd.getAll('photos'),c=await caches.open('liza-share');
  for(var i=0;i<fs.length;i++){var f=fs[i];if(!f||!f.type)continue;await c.put(new URL('shared/'+Date.now()+'-'+i,self.registration.scope).href,new Response(f,{headers:{'content-type':f.type,'x-name':encodeURIComponent(f.name||'photo')}}));n++}}catch(err){}
  return Response.redirect(new URL('./?share='+n,self.registration.scope).href,303)})())});
