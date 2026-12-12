(function(){
  var tb=document.getElementById('themeBtn');
  if(tb){tb.addEventListener('click',function(){
    var h=document.documentElement;
    var t=h.dataset.theme==='dark'?'light':'dark';
    h.dataset.theme=t; try{localStorage.setItem('itqan-theme',t);}catch(e){}
  });}
  var b=document.getElementById('menuBtn'),n=document.getElementById('nav');
  if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
  var f=document.getElementById('bookForm');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(f),name=(d.get('name')||'').trim();
    var m=document.getElementById('formMsg');
    if(!name){m.textContent='اكتب اسماً أولاً (يكفي اسم أول).';return;}
    var t='السلام عليكم، أرغب بطلب موعد.\nالاسم: '+name+'\nنوع الجلسة: '+d.get('kind')+'\nالوقت الأنسب للتواصل: '+d.get('when');
    var note=(d.get('note')||'').trim(); if(note) t+='\nملاحظة: '+note;
    m.innerHTML='نص طلبك جاهز. افتح بوت الحجز في تيليجرام وأرسله له:<br><a class="btn gold" href="https://t.me/Hajez2029_bot" rel="noopener">✈️ فتح بوت الحجز</a><div class="tiny" style="margin-top:10px;white-space:pre-line;text-align:right;background:#fff;padding:10px;border-radius:8px">'+t.replace(/</g,'&lt;')+'</div>';
  });}
  var fab=document.querySelector('.fab');
  if(fab&&'IntersectionObserver' in window){
    var vis=new Set();
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target)});
      fab.classList.toggle('hide',vis.size>0);
    },{rootMargin:'-8px'});
    var heroCta=document.querySelector('.hero .btn.gold,.hero-logo .btn');
    var book=document.getElementById('book');
    [heroCta,book].forEach(function(el){if(el)io.observe(el)});
  }
})();
