/* وضع الأسئلة المقالية والرسومات — إضافة لتطبيق من سيربح الكيمياء */
(function(){
  var ESS_FILES=["ess1b.js","ess2.js","img2.js","ess3.js","img3.js","ess4.js","img5.js","img5b.js","img5c.js","ess5.js","ess6.js","essm.js"];
  var essLoaded={};
  function ESSA(){return (typeof ESS!=="undefined"&&ESS)?ESS:[]}
  function IMSS(){return (typeof IMGS!=="undefined"&&IMGS)?IMGS:{}}
  function loadEssays(cb){
    if(ESSA().length>30){ESS_FILES.forEach(function(f){essLoaded[f]=1});cb();return}
    var need=ESS_FILES.filter(function(f){return !essLoaded[f]});
    if(!need.length){cb();return}
    var left=need.length;
    need.forEach(function(f){var sc=document.createElement("script");sc.src=f;
      sc.onload=sc.onerror=function(){essLoaded[f]=1;if(--left===0)cb()};
      document.head.appendChild(sc)})
  }
  var FIGS=(typeof BOOKFIG!=="undefined"&&BOOKFIG)?BOOKFIG:[];
  FLAGWHY.essay="إجابة نموذجية من إعداد نور على أساس كتاب الوزارة، مفيش مفتاح رسمي مطبوع للأسئلة المقالية";
  FLAGWHY.fig="السؤال معتمد على رسم أو جدول في كتاب الوزارة — بص على الرسم في الكتاب قبل ما تجاوب";
  if(FIGS.length){
    FIGS.forEach(function(q){q.bk=1;BANK.push(q)});
    TYPES.push(["fig","أسئلة فيها رسومات",function(q){return q.img!=null}]);
    SOURCES.push(["bookfig","أسئلة كتاب الوزارة بالرسومات",function(q){return q.bk==1}]);
  }
  var st=document.createElement("style");
  st.textContent=".fig{display:block;max-width:100%;margin:10px auto;border:1px solid #cdd;border-radius:8px;background:#fff;padding:6px}"+
    ".essbox{margin:6px 0 18px;border-bottom:2px dashed #5a1578;padding-bottom:14px}"+
    ".essbox h2{margin:.2em 0}"+
    ".ans{background:#eef7ee;border:2px solid #2a7a2a;border-radius:10px;padding:10px 14px;margin:10px 0;white-space:pre-wrap;font-size:18px}"+
    ".esscard{background:#fff;border-radius:10px;padding:10px 14px;margin:10px 0;border:1px solid #cdd}"+
    ".kind{display:inline-block;background:#5a1578;color:#fff;border-radius:20px;padding:2px 14px;font-size:15px;margin:0 0 8px}";
  document.head.appendChild(st);
  var _show=show;
  show=function(){
    _show();
    var q=S.qs&&S.qs[S.i];
    if(q&&q.img!=null&&IMSS()[q.img]&&!document.querySelector("#app .fig")){
      var stem=document.querySelector("#app .stem");
      if(stem&&!stem.parentNode.querySelector(".qfig")){var im=document.createElement("img");im.className="fig";im.alt="رسم السؤال";im.src=IMSS()[q.img];stem.parentNode.insertBefore(im,stem.nextSibling)}
    }
  };
  var E={ch:0,k:"all",fl:0,qs:null,i:0,sh:false};
  var KINDS=[["all","كل الأنواع"],["علل","علل"],["ماذا يحدث","ماذا يحدث عند"],["قارن","قارن / طابق"],["فسر","فسر واشرح"],["اكتب","اكتب المعادلات"],["صنف","صنف"],["مسألة","مسائل"]];
  var CHL=[[0,"كل الأبواب"],[1,"الباب الأول: العناصر الانتقالية"],[2,"الباب الثاني: التحليل الكيميائي"],[3,"الباب الثالث: الاتزان الكيميائي"],[4,"الباب الرابع: الكيمياء الكهربية"],[5,"الباب الخامس: الكيمياء العضوية"]];
  function ePool(){return ESSA().filter(function(x){return (E.ch==0||x.ch==E.ch)&&(E.k=="all"||x.kind==E.k)&&(!E.fl||x.flag)})}
  function essayHome(){
    var n=ePool().length;
    var h='<h1>الأسئلة المقالية</h1><p>'+ar(ESSA().length)+' سؤال مقالي بإجابة نموذجية لكل سؤال، من «التقويم» اللي في آخر كل باب في كتاب الوزارة.</p>'+
      '<label>الباب'+sel("ech",CHL,E.ch)+'</label><label>نوع السؤال'+sel("ek",KINDS,E.k)+'</label>'+
      '<label>المراجعة'+sel("ef",[[0,"كل الأسئلة"],[1,"⚠️ المعلمة للمراجعة فقط"]],E.fl)+'</label>'+
      (n?'<p>المتاح: '+ar(n)+' سؤال</p>':'<p class="warn">مفيش أسئلة بالاختيارات دي.</p>')+
      '<button class="btn" id="ego"'+(n?'':' disabled')+'>ابدأ</button><button class="btn sec" id="ehm">رجوع</button>'+
      '<div class="note">الإجابات النموذجية من إعداد نور على أساس الكتاب، مش من مفتاح رسمي مطبوع. أي سؤال عليه ⚠️ راجعه مع المدرس.</div>';
    document.getElementById("app").innerHTML=h;window.scrollTo(0,0);
    ["ech","ek","ef"].forEach(function(k){document.getElementById(k).onchange=function(e){
      if(k=="ech")E.ch=Number(e.target.value);else if(k=="ef")E.fl=Number(e.target.value);else E.k=e.target.value;
      essayHome()}});
    document.getElementById("ego").onclick=function(){E.qs=shuffle(ePool());E.i=0;E.sh=false;essayCard()};
    document.getElementById("ehm").onclick=home;
  }
  function essayCard(){
    if(E.i>=E.qs.length)return essayDone();
    var q=E.qs[E.i];
    var h='<p class="src">سؤال '+ar(E.i+1)+' من '+ar(E.qs.length)+' | '+(["","الباب الأول","الباب الثاني","الباب الثالث","الباب الرابع","الباب الخامس"][q.ch])+' | '+esc(q.src)+'</p>'+
      (q.flag?'<div class="flag">⚠️ راجعها مع المدرس: '+FLAGWHY.essay+'</div>':'')+
      '<div class="bar"><div style="width:'+(E.i/E.qs.length*100)+'%"></div></div>'+
      '<div class="esscard"><span class="kind">'+esc(q.kind)+'</span><p class="stem">'+rich(q.stem)+'</p></div>';
    if(q.img!=null&&IMSS()[q.img])h+='<img class="fig" src="'+IMSS()[q.img]+'" alt="رسم السؤال">';
    if(E.sh)h+='<div class="ans"><b>الإجابة النموذجية:</b>\n'+rich(q.ans)+'</div><button class="btn" id="enx">'+(E.i+1>=E.qs.length?"خلصت":"السؤال اللي بعده")+'</button>';
    else h+='<button class="btn" id="esh">اعرض الإجابة النموذجية</button>';
    h+='<button class="btn sec" id="ebk">رجوع للقائمة</button>';
    document.getElementById("app").innerHTML=h;window.scrollTo(0,0);
    if(E.sh)document.getElementById("enx").onclick=function(){E.i++;E.sh=false;essayCard()};
    else document.getElementById("esh").onclick=function(){E.sh=true;essayCard()};
    document.getElementById("ebk").onclick=essayHome;
  }
  function essayDone(){
    document.getElementById("app").innerHTML='<h1>خلصت الأسئلة المقالية</h1><p>راجعت '+ar(E.qs.length)+' سؤال. تقدر ترجع تختار باب تاني.</p><button class="btn" id="ed">رجوع للقائمة</button>';
    document.getElementById("ed").onclick=essayHome;
  }
  var _home=home;
  home=function(){
    _home();
    var app=document.getElementById("app");
    var box=document.createElement("div");box.className="essbox";
    box.innerHTML='<h2>الأسئلة المقالية</h2><p id="ecnt">'+ar(ESSA().length)+' سؤال مقالي (علل، ماذا يحدث، قارن، اكتب المعادلات) بإجابة نموذجية لكل سؤال، باب باب.</p><button class="btn" id="eopen">افتح الأسئلة المقالية</button>';
    var anchor=app.querySelector("label");
    if(anchor)app.insertBefore(box,anchor);else app.insertBefore(box,app.firstChild);
    document.getElementById("eopen").onclick=function(){var b=document.getElementById("eopen");b.textContent="بجيب الأسئلة…";b.disabled=true;loadEssays(function(){essayHome()})};
    loadEssays(function(){var c=document.getElementById("ecnt");if(c)c.textContent=ar(ESSA().length)+" سؤال مقالي (علل، ماذا يحدث، قارن، اكتب المعادلات) بإجابة نموذجية لكل سؤال، باب باب."});
  };
  home();
})();
