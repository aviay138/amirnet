/* מסלול אמירנט — שכבת החוויה: אייקונים, אוּפִי, עומק תלת־ממדי, מעברים, פיזיקת ההחלקה.
   אין כאן תוכן, נתונים או התקדמות. app.js קורא לפונקציות של window.UI. */
(function(){
'use strict';
var root=document.documentElement;
var RM=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
function calm(){return RM.matches}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function clamp(v,a,b){return v<a?a:v>b?b:v}

/* ---------- אייקונים ---------- */
var P={
  lesson:'<path d="M12 6.5C10 5 7 4.5 3.5 4.8v13.4c3.5-.3 6.5.2 8.5 1.8 2-1.6 5-2.1 8.5-1.800V4.800C17 4.5 14 5 12 6.500z"/><path d="M12 6.500V20"/>',
  practice:'<path d="M4 20l1-4.500L16.5 4l3.5 3.500L8.5 19z"/><path d="M14 6.500l3.5 3.5"/>',
  exam:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.500v4l2.7 1.800M9.5 2.800h5"/>',
  vocab:'<path d="M8 3.500h11.500v13H8z"/><path d="M4.5 7.500v13H16"/>',
  check:'<path d="M4.5 12.500l5 5L19.5 7"/>',
  cross:'<path d="M6 6l12 12M18 6L6 18"/>',
  down:'<path d="M5 9l7 7 7-7"/>',
  fwd:'<path d="M15 5l-7 7 7 7"/>',
  back:'<path d="M9 5l7 7-7 7"/>',
  sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M15.5 9a4.2 4.2 0 010 6M18.2 6.500a7.8 7.8 0 010 11"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.5 12H5M19 12h2.500M5.3 5.300L7 7M17 17l1.7 1.700M18.7 5.300L17 7M7 17l-1.7 1.7"/>',
  moon:'<path d="M20 14.500A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.500z"/>',
  flip:'<path d="M4 9a8 8 0 0114-3l2 2M20 4v4h-4M20 15a8 8 0 01-14 3l-2-2M4 20v-4h4"/>'
};
function icon(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(P[n]||'')+'</svg>'}

/* ---------- אוּפִי ---------- */
function owl(cls,mood){
  return '<span class="oofi '+(cls||'')+'" data-mood="'+(mood||'idle')+'"><svg viewBox="0 0 120 132" aria-hidden="true">'+
  '<g class="o-feet"><path d="M46 118v8M40 127h13M74 118v8M67 127h13"/></g>'+
  '<g class="o-all">'+
    '<g class="o-wing o-wl"><path class="f-deep" d="M25 70C12 76 7 92 13 106c8 2 17-3 21-12z"/><path class="thin" d="M17 98c5 0 9-2 12-5"/></g>'+
    '<g class="o-wing o-wr"><path class="f-deep" d="M95 70c13 6 18 22 12 36-8 2-17-3-21-12z"/><path class="thin" d="M103 98c-5 0-9-2-12-5"/></g>'+
    '<path class="f-body" d="M60 38c26 0 40 20 40 46 0 24-16 36-40 36S20 108 20 84c0-26 14-46 40-46z"/>'+
    '<path class="f-belly" d="M60 72c15 0 24 11 24 24 0 13-10 20-24 20s-24-7-24-20c0-13 9-24 24-24z"/>'+
    '<path class="thin" d="M50 92q4 5 8 0M62 92q4 5 8 0M56 102q4 5 8 0"/>'+
    '<g class="o-head">'+
      '<path class="f-body" d="M20 14c10 1 17 5 22 11 5-2 11-3 18-3s13 1 18 3c5-6 12-10 22-11-1 9-4 16-7 21 4 6 6 12 6 18 0 18-17 27-39 27S21 71 21 53c0-6 2-12 6-18-3-5-6-12-7-21z"/>'+
      '<path class="f-sun" d="M25 19c6 1 11 4 14 8-4 2-7 4-9 7-3-4-4-9-5-15zM95 19c-6 1-11 4-14 8 4 2 7 4 9 7 3-4 4-9 5-15z"/>'+
      '<path class="f-face" d="M60 40c5-6 12-8 19-6 9 2 14 10 14 19 0 11-8 19-19 19-6 0-11-2-14-6-3 4-8 6-14 6-11 0-19-8-19-19 0-9 5-17 14-19 7-2 14 0 19 6z"/>'+
      '<g class="o-eyes"><circle class="f-white" cx="44" cy="53" r="13"/><circle class="f-white" cx="76" cy="53" r="13"/>'+
        '<g class="o-pupils"><circle class="f-ink" cx="45.5" cy="53" r="7"/><circle class="f-ink" cx="74.5" cy="53" r="7"/><circle class="f-glint" cx="48" cy="50" r="2.4"/><circle class="f-glint" cx="77" cy="50" r="2.4"/></g>'+
        '<circle class="o-lid f-deep" cx="44" cy="53" r="13.5"/><circle class="o-lid f-deep" cx="76" cy="53" r="13.5"/></g>'+
      '<g class="o-joy"><path d="M34 56q10-13 20 0M66 56q10-13 20 0"/></g>'+
      '<g class="o-brow o-bl"><path d="M33 36q9-6 18-2"/></g><g class="o-brow o-br"><path d="M87 36q-9-6-18-2"/></g>'+
      '<path class="o-jaw f-beak2" d="M54 67h12l-6 9z"/><path class="f-sun" d="M60 59c5 0 8 4 8 8-5 3-11 3-16 0 0-4 3-8 8-8z"/>'+
    '</g></g></svg></span>';
}
var side=null,hideT=null,quiet=false,lastKey='';
try{quiet=sessionStorage.getItem('owl-off')==='1'}catch(e){}
function owls(){return $$('.oofi')}
function mood(m,ms){
  owls().forEach(function(o){
    clearTimeout(o._t);o.setAttribute('data-mood','idle');void o.offsetWidth;o.setAttribute('data-mood',m);
    if(ms)o._t=setTimeout(function(){o.setAttribute('data-mood',o.getAttribute('data-rest')||'idle')},ms);
  });
}
function talk(o){if(!o||calm())return;o.classList.add('talk');clearTimeout(o._k);o._k=setTimeout(function(){o.classList.remove('talk')},1500)}
function mountOwl(){
  if(side)return side;
  side=document.createElement('div');side.id='owl';side.className='owl';
  side.innerHTML='<button class="owlbtn" type="button" aria-label="אוּפִי, העוזר" aria-expanded="false">'+owl('')+'</button>'+
    '<div class="owlbubble" role="status"><b>אוּפִי</b><span id="owltxt"></span><button class="owlclose" type="button" aria-label="סגירה">'+icon('cross')+'</button></div>';
  document.body.appendChild(side);
  $('.owlbtn',side).addEventListener('click',function(){
    if(side.classList.contains('open'))close();else{open(0);mood('hello',1300)}
  });
  $('.owlclose',side).addEventListener('click',function(){quiet=true;try{sessionStorage.setItem('owl-off','1')}catch(e){}close()});
  return side;
}
function open(ms){
  side.classList.add('open');side.classList.remove('duck');$('.owlbtn',side).setAttribute('aria-expanded','true');
  talk($('.oofi',side));clearTimeout(hideT);if(ms)hideT=setTimeout(close,ms);
}
function close(){clearTimeout(hideT);side.classList.remove('open');$('.owlbtn',side).setAttribute('aria-expanded','false')}
/* o: {ms: כמה זמן להציג, mood, pop: לפתוח בועה, key} */
function say(text,o){
  o=o||{};mountOwl();
  $('#owltxt').textContent=text;side.classList.toggle('mini',!!o.mini);
  if(o.mood)mood(o.mood,o.moodMs||1600);
  if(o.pop&&!quiet&&!side.classList.contains('docked'))open(o.ms||5200);
}
/* ברכה בכניסה למסך: פעם אחת לכל סוג מסך בכל ביקור */
var greeted={};
function greet(key,text,noPop){
  mountOwl();close();
  if(key==='exam-run'){side.classList.add('duck')}
  var first=!greeted[key];greeted[key]=1;lastKey=key;
  say(text,{pop:first&&!noPop,mood:first?'hello':null,ms:6000});
}
/* חיים: מצמוץ, הטיית ראש, ניעור כנפיים, במרווחים לא קבועים */
function life(){
  if(!calm()&&!document.hidden)owls().forEach(function(o){
    var r=Math.random(),c=r<.55?'blink':r<.72?'tiltl':r<.88?'tiltr':'ruffle';
    o.classList.add(c);setTimeout(function(){o.classList.remove(c)},c==='blink'?170:c==='ruffle'?700:1300);
  });
  setTimeout(life,1300+Math.random()*2600);
}
setTimeout(life,1500);
/* העיניים עוקבות אחרי האצבע או העכבר */
var look=0;
function follow(x,y){
  if(look||calm())return;
  look=requestAnimationFrame(function(){look=0;owls().forEach(function(o){
    var r=o.getBoundingClientRect();if(!r.width)return;
    var dx=x-(r.left+r.width/2),dy=y-(r.top+r.height*.4),d=Math.hypot(dx,dy)||1,m=Math.min(4.6,d/28);
    o.style.setProperty('--lx',(dx/d*m).toFixed(2)+'px');o.style.setProperty('--ly',(dy/d*m).toFixed(2)+'px');
  })});
}
window.addEventListener('pointermove',function(e){follow(e.clientX,e.clientY);aim(e.clientX,e.clientY)},{passive:true});
window.addEventListener('pointerdown',function(e){follow(e.clientX,e.clientY)},{passive:true});
window.addEventListener('touchmove',function(e){var t=e.touches[0];if(t){follow(t.clientX,t.clientY);aim(t.clientX,t.clientY)}},{passive:true});

/* ---------- קוביות האותיות והפרלקסה בהירו ---------- */
function cubes(pairs){
  return '<span class="cubes" aria-hidden="true">'+pairs.map(function(p,i){
    return '<span class="slot" style="--i:'+i+'"><span class="cube k'+i+'"><i class="fc ff">'+p[0]+'</i><i class="fc fr">'+p[1]+'</i><i class="fc fb">'+p[0]+'</i><i class="fc fl">'+p[1]+'</i><i class="fc ft"></i><i class="fc fu"></i></span></span>'}).join('')+'</span>';
}
var hero=null,tx=0,ty=0,cx=0,cy=0,loop=0,t0=0;
function aim(x,y){if(hero){tx=clamp(x/innerWidth-.5,-.5,.5);ty=clamp(y/innerHeight-.5,-.5,.5)}}
window.addEventListener('deviceorientation',function(e){if(hero&&e.gamma!=null){tx=clamp(e.gamma/50,-.5,.5);ty=clamp((e.beta-45)/60,-.5,.5)}},{passive:true});
function heroFrame(t){
  loop=0;if(!hero||!hero.isConnected)return;
  if(document.hidden||scrollY>hero.offsetHeight){return}
  cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;
  var s=t/1000,ix=Math.sin(s*.7)*.09,iy=Math.cos(s*.55)*.07,h=hero.style;
  h.setProperty('--px',(cx+ix).toFixed(4));h.setProperty('--py',(cy+iy).toFixed(4));h.setProperty('--sy',(scrollY/500).toFixed(4));
  loop=requestAnimationFrame(heroFrame);
}
function wake(){if(hero&&!loop&&!calm())loop=requestAnimationFrame(heroFrame)}
document.addEventListener('visibilitychange',wake);
function wireHero(){
  hero=$('#main .hero');if(!hero)return;
  tx=ty=0;
  $$('.slot',hero).forEach(function(c){
    var n=0,q=$('.cube',c);c.addEventListener('click',function(){n++;q.style.setProperty('--spin',(n*-90)+'deg');mood('happy',900)});
  });
  wake();
}

/* ---------- עומק בגלילה: הכרטיסים קמים מהדף ככל שהם מתקרבים ---------- */
var risers=[],sc=0,lastY=0;
function onScroll(){
  if(sc)return;sc=requestAnimationFrame(function(){
    sc=0;var y=scrollY,vh=innerHeight;
    if(side&&side.classList.contains('open')&&Math.abs(y-lastY)>24)close();
    if(side&&!side.classList.contains('open')&&Math.abs(y-lastY)>5)side.classList.toggle('duck',(y>lastY&&y>60)||lastKey==='exam-run');
    lastY=y;wake();
    if(calm())return;
    for(var i=0;i<risers.length;i++){
      var w=risers[i],r=w.getBoundingClientRect();
      if(r.bottom<-80||r.top>vh+260)continue;
      var t=clamp((r.top-vh*.6)/(vh*.42),0,1);
      if(w._t===t)continue;w._t=t;
      w.style.setProperty('--t',t.toFixed(3));w.classList.toggle('far',t>0);
    }
  });
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll,{passive:true});

/* ---------- הטיה תחת האצבע ---------- */
function tilt(el){
  if(el._tilt)return;el._tilt=1;el.classList.add('tilt');
  function set(e){
    var r=el.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width,0,1)-.5,y=clamp((e.clientY-r.top)/r.height,0,1)-.5;
    var k=Math.min(1,150/Math.max(r.height,90));
    el.style.setProperty('--dx',(x*9).toFixed(1)+'px');el.style.setProperty('--dy',(y*7).toFixed(1)+'px');
    el.style.setProperty('--rx',(-y*16*k).toFixed(2)+'deg');el.style.setProperty('--ry',(x*13*Math.min(1,340/r.width)).toFixed(2)+'deg');
  }
  function off(){el.classList.remove('on')}
  el.addEventListener('pointerdown',function(e){if(!calm()){el.classList.add('on');set(e)}});
  el.addEventListener('pointermove',function(e){if(!calm()&&(e.pointerType==='mouse'||el.classList.contains('on'))){el.classList.add('on');set(e)}});
  ['pointerup','pointerleave','pointercancel'].forEach(function(n){el.addEventListener(n,off)});
}

/* ---------- יחידות מתקפלות ---------- */
var opened={};
function wireAcc(){
  $$('#main .uhead').forEach(function(b){
    if(b._acc)return;b._acc=1;
    var card=b.parentNode,body=$('.ubody',card),id=card.getAttribute('data-u');
    function set(on){b.setAttribute('aria-expanded',on?'true':'false');card.classList.toggle('open',on);body.inert=!on;if(on)opened[id]=1;else delete opened[id]}
    set(!!opened[id]);
    b.addEventListener('click',function(){var on=!card.classList.contains('open');set(on);card.classList.toggle('unfold',on);setTimeout(onScroll,380)});
  });
}

/* ---------- אחרי כל רינדור ---------- */
function wire(){
  wireAcc();
  $$('#main .resume, #main .tile, #main .lessoncard, #main .stat, #main .uhead, #main .modebtn').forEach(function(el){tilt(el.classList.contains('uhead')?el.parentNode:el)});
  risers=$$('#main .rise');onScroll();
  var dock=$('#main .guide');
  if(side){side.classList.toggle('docked',!!dock);if(dock&&window.IntersectionObserver){
    if(side._io)side._io.disconnect();
    side._io=new IntersectionObserver(function(e){side.classList.toggle('docked',e[e.length-1].isIntersecting)},{rootMargin:'-60px 0px -90px 0px'});side._io.observe(dock);
  }else if(side._io){side._io.disconnect();side._io=null}}
}
/* מעבר בין מסכים: דף שמתהפך סביב השדרה, קדימה או אחורה */
function enter(dir){
  hero=null;wireHero();wire();
  var m=$('#main');if(calm()||!m.animate||!dir)return;
  var a=dir>0?-1:1;
  m.style.transformOrigin=(dir>0?'100%':'0%')+' '+(scrollY+innerHeight*.4)+'px';
  m.animate([{transform:'perspective(1300px) translateX('+(a*46)+'px) rotateY('+(a*-20)+'deg)',opacity:0},{opacity:1,offset:.55},{transform:'perspective(1300px)',opacity:1}],{duration:430,easing:'cubic-bezier(.16,.84,.3,1)'});
}
function turn(el){
  if(calm()||!el||!el.animate)return;
  el.style.transformOrigin='100% 40%';
  el.animate([{transform:'perspective(1000px) translateX(-34px) rotateY(24deg)',opacity:0},{transform:'perspective(1000px)',opacity:1}],{duration:380,easing:'cubic-bezier(.16,.84,.3,1)'});
}

/* ---------- חגיגה ---------- */
function confetti(){
  if(calm())return;
  var cols=['#03b2a8','#ffc62b','#c4164d','#2b45e8','#7a2fd0'],box=document.createElement('div');box.className='confetti';box.setAttribute('aria-hidden','true');
  document.body.appendChild(box);
  for(var i=0;i<34;i++){
    var d=document.createElement('i'),a=Math.random()*Math.PI*2,p=90+Math.random()*190;
    d.style.background=cols[i%5];box.appendChild(d);
    var x=Math.cos(a)*p,y=Math.sin(a)*p*.8-150,rx=Math.random()*900,ry=Math.random()*900;
    d.animate([{transform:'translate3d(0,0,0)',opacity:1},{transform:'translate3d('+x+'px,'+y+'px,0) rotateX('+rx*.5+'deg) rotateY('+ry*.5+'deg)',opacity:1,offset:.35,easing:'cubic-bezier(.4,0,.9,.6)'},{transform:'translate3d('+x*1.35+'px,'+(y+innerHeight*.8)+'px,0) rotateX('+rx+'deg) rotateY('+ry+'deg)',opacity:0}],{duration:1700+Math.random()*900,easing:'cubic-bezier(.1,.8,.3,1)',fill:'forwards'});
  }
  setTimeout(function(){box.remove()},2700);
}

/* ---------- פיזיקת החלקה ----------
   הכרטיס נצמד לאצבע, מסתובב לפי נקודת האחיזה, חוזר בקפיץ או נזרק במהירות שבה שוחרר. */
function swipe(card,next,cb){
  var x=0,y=0,vx=0,vy=0,g=null,raf=0,gone=false,W=function(){return card.offsetWidth},grip=1,tr=[];
  function paint(){
    var rot=clamp(x/W()*17*grip,-26,26),p=clamp(Math.abs(x)/(W()*.3),0,1);
    card.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+rot.toFixed(2)+'deg)';
    card.style.setProperty('--yes',x>0?p.toFixed(2):0);card.style.setProperty('--no',x<0?p.toFixed(2):0);
    if(next)next.style.setProperty('--up',p.toFixed(3));
  }
  function spring(){
    var last=performance.now();
    (function step(now){
      var dt=Math.min(.032,Math.max(.001,(now-last)/1000));last=now;
      for(var i=0;i<2;i++){var h=dt/2;vx+=(-300*x-17*vx)*h;vy+=(-300*y-17*vy)*h;x+=vx*h;y+=vy*h}
      if(Math.abs(x)<.4&&Math.abs(y)<.4&&Math.abs(vx)+Math.abs(vy)<8){x=y=0;card.style.transform='';card.style.setProperty('--yes',0);card.style.setProperty('--no',0);if(next)next.style.setProperty('--up',0);raf=0;return}
      paint();raf=requestAnimationFrame(step);
    })(last);
  }
  function fling(dir,v){
    if(gone)return;gone=true;cancelAnimationFrame(raf);
    card.classList.add('gone');card.removeAttribute('id');card.setAttribute('aria-hidden','true');card.inert=true;
    vx=dir*Math.max(1150,Math.min(3600,Math.abs(v)));
    var last=performance.now(),s=last,lim=innerWidth/2+W();
    if(calm()){card.remove()}
    else (function step(now){
      var dt=Math.min(.032,(now-last)/1000);last=now;vy+=900*dt;x+=vx*dt;y+=vy*dt;
      card.style.setProperty(dir>0?'--yes':'--no',1);
      card.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+clamp(x/W()*17*grip,-40,40).toFixed(2)+'deg)';
      if(Math.abs(x)>lim||now-s>1200)card.remove();else requestAnimationFrame(step);
    })(last);
    cb.done(dir>0);
  }
  card.addEventListener('pointerdown',function(e){
    if(gone||g||(e.button&&e.button!==0)||e.target.closest('button'))return;
    cancelAnimationFrame(raf);var r=card.getBoundingClientRect();
    if(!x)grip=(e.clientY-r.top)<r.height*.6?1:-1;
    g={id:e.pointerId,x:e.clientX-x,y:e.clientY-y,sx:e.clientX,sy:e.clientY,moved:false};tr=[{t:e.timeStamp,x:e.clientX,y:e.clientY}];
    try{card.setPointerCapture(e.pointerId)}catch(_){}
    card.classList.add('held');
  });
  card.addEventListener('pointermove',function(e){
    if(!g||e.pointerId!==g.id)return;
    if(Math.abs(e.clientX-g.sx)>7||Math.abs(e.clientY-g.sy)>7)g.moved=true;
    if(!g.moved)return;
    tr.push({t:e.timeStamp,x:e.clientX,y:e.clientY});while(tr.length>2&&e.timeStamp-tr[0].t>90)tr.shift();
    x=e.clientX-g.x;y=(e.clientY-g.y)*.55;paint();
  });
  function up(e){
    if(!g||e.pointerId!==g.id)return;var m=g.moved;g=null;card.classList.remove('held');
    if(e.type==='pointercancel'){vx=vy=0;spring();return}
    if(!m){if(x||y)spring();else cb.tap();return}
    var a=tr[0],b=tr[tr.length-1],dt=Math.max(1,b.t-a.t),stale=e.timeStamp-b.t>80;
    vx=stale?0:(b.x-a.x)/dt*1000;vy=stale?0:(b.y-a.y)/dt*550;
    var far=Math.abs(x)>W()*.3&&vx*(x>0?1:-1)>-300,fast=Math.abs(vx)>520&&vx*x>0&&Math.abs(x)>18;
    if(far||fast)fling(x>0?1:-1,vx);else spring();
  }
  card.addEventListener('pointerup',up);card.addEventListener('pointercancel',up);
  return {fling:function(dir){grip=1;vy=-160;fling(dir,1500)}};
}

window.UI={icon:icon,owl:owl,cubes:cubes,mount:mountOwl,say:say,greet:greet,mood:mood,talk:talk,wire:wire,enter:enter,turn:turn,confetti:confetti,swipe:swipe,calm:calm};
})();
