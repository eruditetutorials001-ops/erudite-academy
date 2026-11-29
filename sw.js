const V="erudite-v5",SHELL=["/","/icon-192.png?v=2","/icon-512.png?v=2","/manifest.json"],
ASSETS=["/css-base.css","/css-quiz-page.css","/css-screens.css","/css-exam.css","/css-results.css","/css-notify.css","/js-config.js","/js-state.js","/js-auth.js","/js-quiz-list.js","/js-follow-gate.js","/js-quiz-page.js","/js-exam.js","/js-results.js","/js-leaderboard.js","/js-corrections.js","/js-tutor.js","/js-quiz-maker.js","/js-profile.js","/js-home.js","/js-challenge.js","/js-notify.js","/js-app.js","/badge-96.png?v=2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL).then(()=>Promise.all(ASSETS.map(a=>c.add(a).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Network first, so new versions always load; the cache is only the offline fallback.
// Other sites (Supabase, fonts) are never touched.
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok&&res.type==="basic"){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("/"):Response.error()))));
});
// Phone notifications (Web Push). Every push must show a notification, or iPhones cancel the subscription.
// Payload from the send-push function: {t: title, b: message, n: notification id}
self.addEventListener("push",e=>{
  let d={};
  try{d=e.data?e.data.json():{}}catch(_){try{d={b:e.data.text()}}catch(__){}}
  const n=d.n?String(d.n):"";
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.t||"Erudite Academy",{
      body:d.b||"You have a new notification.",
      icon:"/icon-192.png?v=2",
      badge:"/badge-96.png?v=2",
      tag:n?"ea-"+n:"ea",
      data:{n}
    }),
    // If the app is open, tell it to refresh its bell count.
    self.clients.matchAll({type:"window",includeUncontrolled:true}).then(L=>L.forEach(c=>{try{c.postMessage({type:"ea-push"})}catch(_){}})).catch(()=>{})
  ]));
});
// Tapping the notification opens the app on the Notifications page.
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const L=await self.clients.matchAll({type:"window",includeUncontrolled:true}).catch(()=>[]);
    const c=L.find(x=>{try{return new URL(x.url).origin===location.origin}catch(_){return false}});
    if(c){
      try{await c.focus()}catch(_){}
      try{c.postMessage({type:"ea-open"})}catch(_){}
      return;
    }
    return self.clients.openWindow("/?ean=1");
  })());
});
