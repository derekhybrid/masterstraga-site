(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  /* ---------- Header, progress bar, floating button ---------- */
  var header=$('.site-header'),bar=$('.progress span'),floatCta=$('#float-cta'),start=$('#start'),hero=$('.hero');
  function onScroll(){
    var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;
    header.classList.toggle('scrolled',y>40);
    bar.style.transform='scaleX('+(h>0?y/h:0)+')';
    var sr=start.getBoundingClientRect();
    floatCta.classList.toggle('show',y>innerHeight*.8 && !(sr.top<innerHeight && sr.bottom>0));
    parallax();belt();
  }
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);

  /* ---------- Mobile menu ---------- */
  var toggle=$('.menu-toggle'),nav=$('#nav');
  function setMenu(o){nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o);toggle.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
  toggle.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  $$('a',nav).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

  /* ---------- Hero intro + slideshow ---------- */
  requestAnimationFrame(function(){setTimeout(function(){hero.classList.add('ready');$('.split').classList.add('in')},80)});
  var slides=$$('.hero-slides img'),si=0;
  if(!reduce&&slides.length>1){setInterval(function(){slides[si].classList.remove('active');si=(si+1)%slides.length;slides[si].classList.add('active')},6000)}

  /* ---------- Live status (Eastern time) ---------- */
  var CLASSES={1:[[17.5,18.5]],2:[[16.5,17.5],[17.5,18.5]],3:[[17.5,18.5]],4:[[16.5,17.5],[17.5,18.5]],5:[[17.5,18.5]],6:[[9,10]],0:[]};
  var OPEN={1:[14.5,19.5],2:[14.5,19.5],3:[14.5,19.5],4:[14.5,19.5],5:[14.5,19.5],6:[8.5,10.5]};
  var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  function eastern(){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var o={};p.forEach(function(x){o[x.type]=x.value});
    var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday);
    return {d:d,t:(parseInt(o.hour,10)%24)+parseInt(o.minute,10)/60};
  }
  function fmt(t){var h=Math.floor(t),m=Math.round((t-h)*60),ap=h>=12?'PM':'AM';h=h%12||12;return h+(m?':'+String(m).padStart(2,'0'):'')+' '+ap}
  try{
    var now=eastern(),pill=$('#live-pill'),txt=$('#live-text'),o=OPEN[now.d];
    if(o&&now.t>=o[0]&&now.t<o[1]){txt.textContent='Open now · Master Straga is at the school until '+fmt(o[1]);}
    else{pill.classList.add('closed');
      var nd=null;for(var k=0;k<8;k++){var dd=(now.d+k)%7,oo=OPEN[dd];if(oo&&(k>0||now.t<oo[0])){nd={k:k,d:dd,o:oo};break}}
      txt.textContent=nd?('Closed now · Opens '+(nd.k===0?'today':nd.k===1?'tomorrow':DAYS[nd.d])+' at '+fmt(nd.o[0])):'Call (609) 646-8855';}
    pill.hidden=false;
    var nc=null;for(var j=0;j<8&&!nc;j++){var dj=(now.d+j)%7;(CLASSES[dj]||[]).some(function(c){if(j>0||c[0]>now.t){nc={j:j,d:dj,c:c};return true}})}
    if(nc){$('#next-text').textContent=(nc.j===0?'Today':nc.j===1?'Tomorrow':DAYS[nc.d])+' at '+fmt(nc.c[0]);$('#next-class').hidden=false}
    var td=$('.day[data-d="'+now.d+'"]');if(td)td.classList.add('today');
  }catch(e){}

  /* ---------- Reveal on scroll + counters ---------- */
  function countUp(el){
    var to=+el.dataset.to,plain=el.dataset.plain,dur=1600,st=null,from=plain?Math.max(0,to-60):0;
    if(reduce){return}
    function step(ts){if(!st)st=ts;var p=Math.min(1,(ts-st)/dur),e=1-Math.pow(1-p,3),v=Math.round(from+(to-from)*e);el.textContent=plain?v:v.toLocaleString();if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.classList.contains('count'))countUp(e.target);io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -50px 0px'});
    $$('.reveal,.count').forEach(function(el){io.observe(el)});
  }else{$$('.reveal').forEach(function(el){el.classList.add('in')})}

  /* ---------- Parallax ---------- */
  var px=$$('[data-parallax]');
  function parallax(){if(reduce)return;px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var c=r.top+r.height/2-innerHeight/2;el.style.transform='translate3d(0,'+(-c*parseFloat(el.dataset.parallax))+'px,0)'})}

  /* ---------- Belt progress ---------- */
  var steps=$('#steps'),beltFill=$('#belt-fill');
  function belt(){if(!steps)return;var r=steps.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(r.height+innerHeight*.4);beltFill.style.width=Math.max(0,Math.min(1,p))*100+'%'}

  /* ---------- Magnetic button ---------- */
  if(!reduce&&matchMedia('(hover:hover)').matches){$$('.magnetic').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  })}

  /* ---------- Class finder quiz ---------- */
  var quiz=$('#quiz'),qsteps=$$('.quiz-step',quiz),qbar=$('.quiz-bar span',quiz),ans={},qi=0;
  var RESULTS={
    'My child':{t:"Children's Karate",x:'Built for younger students. Your child will build focus, respect and confidence, and learn to keep trying until they get it right.',i:'Kids classes'},
    'A teen':{t:'Teen & Adult Karate',x:'Teens train alongside adults in fundamentals, conditioning and real self-defense, building discipline that carries into school and sports.',i:'Adult classes'},
    'Me (adult)':{t:'Adult Karate',x:'Technique, conditioning and practical self-defense. A class that gets your heart pumping and builds endurance, at any starting point.',i:'Adult classes'},
    'Our family':{t:'Family Training',x:'Parents and children train side by side, and everyone learns practical self-defense. One of the best things a family can do together.',i:'Family classes'}
  };
  var GOALS={'Confidence':'confidence','Discipline & focus':'discipline and focus','Fitness':'fitness','Self-defense':'self-defense'};
  function showQ(i){qi=i;qsteps.forEach(function(s,k){s.classList.toggle('active',k===i)});qbar.style.width=(Math.min(i,3)/3*100)+'%'}
  $$('.choices button',quiz).forEach(function(b){b.addEventListener('click',function(){
    var st=b.closest('.quiz-step');$$('button',st).forEach(function(x){x.classList.remove('picked')});b.classList.add('picked');
    ans[st.dataset.q]=b.dataset.v;
    setTimeout(function(){if(qi<2)showQ(qi+1);else result()},260);
  })});
  function result(){
    var r=RESULTS[ans.who]||RESULTS['Me (adult)'];
    $('#result-title').textContent=r.t;
    var g=GOALS[ans.goal];
    $('#result-text').textContent=r.x+(g?' Great choice for '+g+'. ':' ')+'Here are the times that fit:';
    var times=[];
    if(ans.when==='Weekday afternoons')times=[['Tue & Thu','4:30 – 5:30 PM'],['Mon – Fri','5:30 – 6:30 PM']];
    else if(ans.when==='Weekday evenings')times=[['Mon – Fri','5:30 – 6:30 PM']];
    else if(ans.when==='Saturday mornings')times=[['Saturday','9:00 – 10:00 AM']];
    else times=[['Mon – Fri','5:30 – 6:30 PM'],['Tue & Thu','4:30 – 5:30 PM'],['Saturday','9:00 – 10:00 AM']];
    var rt=$('#result-times');rt.innerHTML='';
    times.forEach(function(t){var s=document.createElement('span'),b=document.createElement('b');b.textContent=t[0];s.appendChild(b);s.appendChild(document.createTextNode(t[1]));rt.appendChild(s)});
    showQ(3);prefill(ans.who,r.i);
    $('#h-goal').value=ans.goal||'';$('#h-when').value=ans.when||'';
  }
  $('#quiz-restart').addEventListener('click',function(){ans={};$$('.picked',quiz).forEach(function(x){x.classList.remove('picked')});showQ(0)});

  /* ---------- Lead form (2 steps) ---------- */
  var form=$('#lead-form'),fsteps=$$('.fstep',form),fbar=$('#form-bar'),flabel=$('#form-step-label');
  function prefill(who,interest){
    $$('input[name=who]',form).forEach(function(r){r.checked=(r.value===who)});
    if(interest)$('#f-interest').value=interest;
  }
  $$('[data-interest]').forEach(function(a){a.addEventListener('click',function(){$('#f-interest').value=a.dataset.interest})});
  function goStep(n){fsteps.forEach(function(s){s.classList.toggle('active',+s.dataset.step===n)});fbar.style.width=(n*50)+'%';flabel.textContent='Step '+n+' of 2'}
  $('#to-step2').addEventListener('click',function(){
    var ok=!!$('input[name=who]:checked',form);$('#err1').hidden=ok;
    if(ok){goStep(2);setTimeout(function(){$('#f-name').focus()},100)}
  });
  $('#back-step1').addEventListener('click',function(){goStep(1)});
  form.addEventListener('submit',function(e){
    var n=$('#f-name'),p=$('#f-phone'),ok=true;
    [n,p].forEach(function(f){var bad=!f.value.trim();f.classList.toggle('invalid',bad);if(bad)ok=false});
    if(p.value.replace(/\D/g,'').length<10){p.classList.add('invalid');ok=false}
    $('#err2').hidden=ok;
    if(!ok){e.preventDefault();(n.value.trim()?p:n).focus()}
  });

  /* ---------- Gallery strip (drag + buttons) + lightbox ---------- */
  var strip=$('#strip'),down=false,sx=0,sl=0,moved=false;
  strip.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=strip.scrollLeft});
  addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;strip.classList.add('dragging')}strip.scrollLeft=sl-dx});
  addEventListener('pointerup',function(){down=false;strip.classList.remove('dragging')});
  function by(d){strip.scrollBy({left:d*Math.min(480,strip.clientWidth*.8),behavior:reduce?'auto':'smooth'})}
  $('#strip-prev').addEventListener('click',function(){by(-1)});$('#strip-next').addEventListener('click',function(){by(1)});

  var lb=$('#lightbox'),lbImg=$('img',lb),items=$$('#strip button'),idx=0,last;
  function show(i){idx=(i+items.length)%items.length;lbImg.src=items[idx].dataset.full;lbImg.alt=$('img',items[idx]).alt}
  function open(i){last=document.activeElement;show(i);lb.classList.add('open');document.body.style.overflow='hidden';$('.lb-close',lb).focus()}
  function close(){lb.classList.remove('open');document.body.style.overflow='';if(last)last.focus()}
  items.forEach(function(b,i){b.addEventListener('click',function(e){if(moved){e.preventDefault();return}open(i)})});
  $('.lb-close',lb).addEventListener('click',close);
  $('.lb-prev',lb).addEventListener('click',function(){show(idx-1)});
  $('.lb-next',lb).addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  lb.addEventListener('keydown',function(e){if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});

  /* ---------- Testimonial carousel ---------- */
  var cs=$$('#carousel .slide'),dots=$('#dots'),ci=0,timer;
  cs.forEach(function(_,i){var d=document.createElement('button');d.type='button';d.setAttribute('role','tab');d.setAttribute('aria-label','Testimonial '+(i+1));d.addEventListener('click',function(){go(i);restart()});dots.appendChild(d)});
  function go(i){ci=i;cs.forEach(function(s,k){s.classList.toggle('active',k===i)});$$('button',dots).forEach(function(d,k){d.setAttribute('aria-selected',k===i)})}
  function restart(){clearInterval(timer);if(!reduce)timer=setInterval(function(){go((ci+1)%cs.length)},7000)}
  go(0);restart();
  $('#carousel').addEventListener('mouseenter',function(){clearInterval(timer)});
  $('#carousel').addEventListener('mouseleave',restart);

  var y=$('#year');if(y)y.textContent=new Date().getFullYear();
  onScroll();
})();
