self.addEventListener("fetch",e=>{if(e.request.method!="GET"||e.request.url.includes("supabase.co"))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("menu").then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
