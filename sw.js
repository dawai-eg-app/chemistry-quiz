/* كاش التطبيق كله بادئة sayarbah- والمسح محصور فيه بس، لأن الـCache Storage مشترك
   على نفس الـorigin مع تطبيقات تانية (الأحياء، الفيزياء، دوائي، المصحف، الشيت الذكي).
   التخزين بقى ملف ملف بدل addAll عشان ملف واحد ناقص ما يوقفش تحديث العامل كله. */
var P="sayarbah-";
var C=P+"v55-offline";
var F=["./","./index.html","./manifest.webmanifest","./icon-v2-192.png","./icon-v2-512.png","./essay-mode.js","./essays.html","./essm.js","./ess1.js","./ess1b.js","./ess2.js","./ess3.js","./ess4.js","./ess5.js","./img7.js","./img1.js","./q1.js","./q2.js","./q3.js","./q4.js","./q5.js","./q6.js","./q7.js","./q8.js","./q9.js","./q10.js","./q11.js","./q12.js","./q13.js","./q14.js","./q15.js","./q16.js","./q17.js","./q18.js","./q19.js","./q20.js","./q21.js","./q22.js","./q23.js","./q24.js","./img6.js","./ess6.js","./img3b.js"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(F.map(function(u){
      return fetch(new Request(u,{cache:"reload"})).then(function(r){
        if(r&&r.ok){return c.put(u,r)}
      }).catch(function(){});
    }));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(x){return x!==C&&x.indexOf(P)===0}).map(function(x){return caches.delete(x)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  var u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(m){
    var net=fetch(e.request).then(function(r){
      if(r&&r.status===200){var c2=r.clone();caches.open(C).then(function(c){c.put(e.request,c2)})}
      return r;
    }).catch(function(){return null});
    if(m){e.waitUntil(net);return m}
    return net.then(function(r){return r||caches.match("./index.html")});
  }));
});
