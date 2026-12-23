(function(){
  var header=document.querySelector('.site-header');
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>40)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  var toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
  function setMenu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.setAttribute('aria-label',open?'Close menu':'Open menu')}
  toggle.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}

  var lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img'),items=[].slice.call(document.querySelectorAll('#masonry button')),idx=0,last;
  function show(i){idx=(i+items.length)%items.length;var b=items[idx];lbImg.src=b.dataset.full;lbImg.alt=b.querySelector('img').alt}
  function open(i){last=document.activeElement;show(i);lb.classList.add('open');document.body.style.overflow='hidden';lb.querySelector('.lb-close').focus()}
  function close(){lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus()}
  items.forEach(function(b,i){b.addEventListener('click',function(){open(i)})});
  lb.querySelector('.lb-close').addEventListener('click',close);
  lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1)});
  lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  lb.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
})();
