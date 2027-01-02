/* מסלול אמירנט — app engine. Plain JS, hash router, localStorage progress. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function en(s){return '<span class="en">'+s+'</span>'} // trusted content only

/* ---------- data ---------- */
var UNITS=(window.UNITS||[]).slice();
var PRACTICE=window.PRACTICE||{};
var VOCAB=window.VOCAB||[];
var EXAMS=window.EXAMS||[];
var BANDS=[
  {id:'יסוד',color:'#03b2a8',note:'מתחילים מאפס: אותיות, צלילים, משפט ראשון.'},
  {id:'בסיס',color:'#2b45e8',note:'זמנים, שמות עצם, תארים, מודאליים. כאן נבנה את הבסיס של הבחינה.'},
  {id:'בינוני',color:'#7a2fd0',note:'מבנים שמפרידים בין 110 ל־134: סביל, תנאים, זיקות, בניית מילים.'},
  {id:'אמירנט',color:'#c4164d',note:'שלושת סוגי השאלות, הפרקים הניסיוניים ואסטרטגיית בחינה.'}
];
var TYPES={
  sc:{he:'השלמת משפטים',short:'השלמה'},
  rs:{he:'ניסוח מחדש',short:'ניסוח'},
  rc:{he:'הבנת הנקרא',short:'קריאה'},
  gr:{he:'דקדוק בהקשר',short:'דקדוק'},
  wf:{he:'יצירת מילה',short:'יצירת מילה'},
  voc:{he:'אוצר מילים',short:'אוצר מילים'}
};

/* ---------- store ---------- */
var KEY='amirnet-v1';
var DEF={done:{},seen:0,ok:0,wrong:[],exams:[],days:[]};
var S=load();
function load(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object'){for(var k in DEF){if(!(k in v))v[k]=DEF[k]}return v}}catch(e){}return JSON.parse(JSON.stringify(DEF))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function touchDay(){var t=today();if(S.days.indexOf(t)<0){S.days.push(t);if(S.days.length>400)S.days=S.days.slice(-400);save()}}
function streak(){var n=0,d=new Date();for(;;){var k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(S.days.indexOf(k)>=0){n++;d.setDate(d.getDate()-1)}else{if(n===0&&k===today()){d.setDate(d.getDate()-1);continue}break}}return n}
function unitById(id){for(var i=0;i<UNITS.length;i++)if(UNITS[i].id===id)return UNITS[i];return null}
function lessonById(id){for(var i=0;i<UNITS.length;i++){var u=UNITS[i];for(var j=0;j<u.lessons.length;j++)if(u.lessons[j].id===id)return {unit:u,lesson:u.lessons[j],idx:j}}return null}
function bandColor(b){for(var i=0;i<BANDS.length;i++)if(BANDS[i].id===b)return BANDS[i].color;return '#03b2a8'}
function allLessons(){var out=[];UNITS.forEach(function(u){u.lessons.forEach(function(l){out.push({unit:u,lesson:l})})});return out}
var UI=window.UI,I=UI.icon;
function stripSpk(t){return String(t||'').replace(/^🔊\s*/,'')}
function pct(a,b){return b?Math.round(100*a/b):0}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

/* ---------- clip index (for pre-rendered sentence audio) ---------- */
window.__amirnetClips=function(){
  var out={};
  function add(t){t=String(t||'').replace(/\s+/g,' ').trim();if(t&&!out[clipKey(t)])out[clipKey(t)]=t}
  try{
    var P=window.PRACTICE||{};Object.keys(P).forEach(function(k){(P[k]||[]).forEach(function(q){add(fullReadText(q))})});
    (window.EXAMS||[]).forEach(function(e){(e.sections||[]).forEach(function(sc){if(sc.passage)add(sc.passage);(sc.questions||[]).forEach(function(q){add(fullReadText(q))})})});
    (window.UNITS||[]).forEach(function(u){u.lessons.forEach(function(l){(l.quiz||[]).forEach(function(q){add(fullReadText(q))})})});
  }catch(e){}
  return out;
};
/* ---------- question helpers ---------- */
function fullReadText(q){
  var parts=[];
  if(q.p)parts.push(q.p);
  if(q.pid&&window.PASSAGES&&window.PASSAGES[q.pid])parts.push(window.PASSAGES[q.pid]);
  if(q.en)parts.push(q.en);
  if(q.q)parts.push(q.q);
  (q.a||[]).forEach(function(t,i){parts.push('Option '+(i+1)+': '+t)});
  return parts.join(' . ');
}

/* מזהה שאלה: המשפט, השאלה והתשובות יחד. בהרבה שאלות q ריק, ולכן הוא לבדו לא מספיק */
function qKey(q){return [q.en||'',q.q||'',(q.a||[]).join('/')].join('|')}
function recordAnswer(q,type,ok){
  S.seen++;if(ok)S.ok++;
  var k=qKey(q),i=-1;
  for(var j=0;j<S.wrong.length;j++)if((S.wrong[j].full?qKey(S.wrong[j].full):S.wrong[j].q)===k){i=j;break}
  if(ok){if(i>=0)S.wrong.splice(i,1)}
  else if(i<0){S.wrong.push({type:type,q:k,full:q});if(S.wrong.length>120)S.wrong.shift()}
  touchDay();save();
}

/* question card renderer used by lesson quizzes and practice */
function renderQuestion(q,type,opts){
  opts=opts||{};
  var wrap=document.createElement('div');
  wrap.className='quiz';
  var ptxt=q.p||(q.pid&&window.PASSAGES?window.PASSAGES[q.pid]:'');
  var pkey=q.pid?('p_'+q.pid):'';
  var pass=ptxt?(audioEl(pkey)+'<div class="passage" data-clip="'+pkey+'"><h4>קטע קריאה</h4><div class="en">'+ptxt.replace(/\n\n/g,'</p><p>')+'</div></div>'):'';
  wrap.innerHTML=pass+
    '<div class="qhead"><span>'+(TYPES[type]?TYPES[type].he:'שאלה')+'</span><span class="qnum"></span></div>'+
    '<div class="question">'+(q.en?'<span class="en">'+q.en+'</span>':'')+(q.q?esc(q.q):'')+'</div>'+
    '<div class="answers"></div><p class="verdict"></p><div class="why" hidden></div>';
  var ans=$('.answers',wrap),verdict=$('.verdict',wrap),why=$('.why',wrap);
  var qonly=[q.en||'',q.q||''].filter(Boolean).join(' . ');
  var qnode=$('.question',wrap);
  if(qnode&&qonly)qnode.insertBefore(spkInline(qonly,'השמע את השאלה בלבד'),qnode.firstChild);
  var all=document.createElement('div');all.className='readallrow';
  all.appendChild(spkBtn('השמעת השאלה והתשובות',function(){return fullReadText(q)}));
  wrap.insertBefore(all,verdict);
  q.a.forEach(function(text,i){
    var b=document.createElement('button');
    b.type='button';b.className='choice';
    b.innerHTML='<span class="en">'+text+'</span>';
    b.appendChild(spkInline(text,'השמע את התשובה הזו בלבד'));
    b.addEventListener('click',function(){
      var ok=(i===q.c);
      $$('.choice',ans).forEach(function(c,ci){c.disabled=true;if(ci===q.c)c.classList.add('good');if(ci===i&&!ok)c.classList.add('bad')});
      verdict.textContent=ok?'נכון.':'לא נכון. התשובה הנכונה: '+q.a[q.c];
      verdict.className='verdict '+(ok?'good':'bad');
      if(q.e){why.hidden=false;why.innerHTML='<b>למה</b>'+q.e}
      recordAnswer(q,type,ok);
      owlReact(ok);
      if(opts.onAnswer)opts.onAnswer(ok);
      var nx=$('.next',wrap);if(nx)nx.hidden=false;
    });
    ans.appendChild(b);
  });
  return wrap;
}

/* ---------- views ---------- */
var main=document.getElementById('main');

function setTab(name){
  $$('.tabs a').forEach(function(a){if(a.getAttribute('data-tab')===name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function topProgress(p){document.getElementById('bar').style.width=p+'%'}
function showMine(){var m=document.getElementById('mine');if(m)m.textContent=doneCount()+'/'+allLessons().length}

function nextLesson(){
  var all=allLessons();
  for(var i=0;i<all.length;i++)if(!S.done[all[i].lesson.id])return all[i];
  return all[all.length-1];
}
function doneCount(){return allLessons().filter(function(x){return S.done[x.lesson.id]}).length}

function typeTile(href,type,label,n,unit){
  return '<a class="tile t-'+type+'" href="'+href+'"><span class="near">'+I(type)+'</span><b class="mid">'+label+'</b><small><span>'+n+'</span> '+unit+'</small></a>';
}
function lessonRow(l,i){
  var d=!!S.done[l.id],n=(l.quiz||[]).length;
  return '<a class="lrow'+(d?' done':'')+'" href="#/lesson/'+l.id+'"><span class="lnum">'+(d?I('check'):(i+1))+'</span><b>'+esc(l.t)+'</b>'+
    '<em class="pill '+(n?'t-practice':'t-lesson')+'">'+(n?I('practice')+n+' שאלות':'קריאה')+'</em></a>';
}
function bandHead(b,done,total){
  return '<header class="bandhead"><h2>'+b.id+'</h2>'+(total?'<span class="cnt">'+done+'/'+total+' שיעורים</span><span class="meter"><i style="width:'+pct(done,total)+'%"></i></span>':'')+'</header>';
}
function viewHome(){
  setTab('home');
  var all=allLessons(),done=doneCount(),p=pct(done,all.length);
  topProgress(p);
  var nx=nextLesson(),left=all.length-done,nq=EXAMS.length;
  var qAll=0;all.forEach(function(x){qAll+=(x.lesson.quiz||[]).length});Object.keys(PRACTICE).forEach(function(t){qAll+=PRACTICE[t].length});EXAMS.forEach(function(e){e.sections.forEach(function(x){qAll+=x.items.length})});
  var h='<section class="hero"><span class="cuts"><span class="cut c1" aria-hidden="true">a</span><span class="cut c2" aria-hidden="true">ש</span><span class="cut c3" aria-hidden="true">g</span><span class="cut c4" aria-hidden="true">ב</span><span class="cut c5" aria-hidden="true">e</span></span>'+
    '<h1 class="logo" aria-label="מסלול אמירנט">'+UI.cubes([['מ','M'],['ס','S'],['ל','L'],['ו','U'],['ל','L']])+'<span class="plaque" aria-hidden="true">אמירנט</span></h1>'+
    '<p class="lead">מהאות הראשונה באנגלית ועד סימולציה מלאה של הבחינה. לומדים לבד, בטלפון, בקצב שלך.</p>'+
    '<div class="guide">'+UI.owl('big','point')+'<p class="speech"><b>אוּפִי</b>'+(left?(done?'הצעד הבא שלך כבר מחכה כאן למטה. עוד '+left+' שיעורים במסלול.':'אני אוּפִי. נתחיל מהשיעור הראשון, ואחריו כל השאר יסתדרו לבד.'):'סיימת את כל השיעורים. עכשיו הזמן לסימולציה מלאה.')+'</p></div>'+
    '<a class="resume" href="#/lesson/'+nx.lesson.id+'"><span class="play near">'+I('fwd')+'</span><span class="rt mid"><small>'+(done?'ממשיכים מאיפה שעצרת':'מתחילים כאן')+'</small><strong>'+esc(nx.lesson.t)+'</strong><small>'+esc(nx.unit.title)+' · '+done+' מתוך '+all.length+' שיעורים</small></span></a>'+
    '<nav class="tiles" aria-label="מה יש בכל חלק">'+typeTile('#/learn','lesson','שיעור',all.length,'שיעורים')+typeTile('#/practice','practice','תרגול',qAll,'שאלות')+typeTile('#/exam','exam','מבחן',nq,'סימולציות')+typeTile('#/vocab','vocab','אוצר מילים',VOCAB.length,'מילים')+'</nav>'+
    '<ul class="facts"><li>23 שאלות · 39 דקות</li><li>ציון 50–150</li><li>פטור מ־134</li><li>7–8 פרקים</li></ul>'+
    '<button class="install" id="install" type="button">להוסיף למסך הבית</button>'+
    '<div class="installhelp" id="ih" hidden></div>'+
    '</section>';
  BANDS.forEach(function(b){
    var units=UNITS.filter(function(u){return u.band===b.id});
    if(!units.length)return;
    var ud=0,ul=0;units.forEach(function(u){u.lessons.forEach(function(l){ul++;if(S.done[l.id])ud++})});
    h+='<section class="band">'+bandHead(b,ud,ul)+'<p class="bandnote">'+b.note+'</p><ol class="path">';
    units.forEach(function(u){
      var qc=0,dn=0;u.lessons.forEach(function(l){qc+=(l.quiz||[]).length;if(S.done[l.id])dn++});
      var full=dn===u.lessons.length,now=u.id===nx.unit.id&&left>0;
      h+='<li class="step rise'+(full?' full':'')+(now?' now':'')+'"><span class="coin" style="--p:'+pct(dn,u.lessons.length)+'"><i><span class="sr">יחידה </span>'+(full?I('check'):u.num)+'</i></span>'+
        '<article class="unitcard" data-u="'+u.id+'"><button class="uhead" type="button" aria-expanded="false">'+(now?'<em class="here">אתה כאן</em>':'')+
        '<h3>'+esc(u.title)+'</h3><p>'+esc(u.sub||'')+'</p><span class="umeta"><span class="pill t-lesson">'+I('lesson')+u.lessons.length+' שיעורים</span><span class="pill t-practice">'+I('practice')+qc+' שאלות</span><span class="mins">'+esc(u.min||'')+' דק׳</span></span><span class="chev">'+I('down')+'</span></button>'+
        '<div class="ubody"><div class="fold"><div class="sheet">';
      u.lessons.forEach(function(l,i){h+=lessonRow(l,i)});
      h+='<a class="uopen" href="#/unit/'+u.id+'">פתח את היחידה'+I('fwd')+'</a></div></div></div></article></li>';
    });
    h+='</ol></section>';
  });
  h+='<section class="band last"><header class="bandhead"><h2>הבחינה</h2></header><p class="bandnote">מה בדיוק קורה שם, כמה זה שווה, ואיך מתרגלים. כל הפרטים הרשמיים ממאל״ו.</p><div class="mini"><a class="t-ink" href="#/about">מבנה הבחינה<small>פרקים, זמנים, ציונים</small></a><a class="t-exam" href="#/exam">סימולציות<small>3 מבחנים מלאים</small></a><a class="t-practice" href="#/practice">תרגול ממוקד<small>לפי סוג שאלה</small></a><a class="t-vocab" href="#/vocab">אוצר מילים<small>'+VOCAB.length+' מילים</small></a></div></section>';
  h+='<footer><span>מסלול אמירנט</span><span>תוכן מקורי, לא מועתק מחומרי קורסים</span><a href="#/about">מקורות ומידע על הבחינה</a></footer>';
  main.innerHTML=h;
  wireInstall();
}

function viewLearn(){
  setTab('learn');
  topProgress(pct(doneCount(),allLessons().length));
  var h='<h1 class="ph t-lesson">'+I('lesson')+'הלימוד</h1><p class="lead">'+allLessons().length+' שיעורים ב־'+UNITS.length+' יחידות, מהבסיס ועד סוגי השאלות של אמירנט. כל שיעור קצר, עם דוגמאות ותרגול בסוף.</p>';
  BANDS.forEach(function(b){
    var units=UNITS.filter(function(u){return u.band===b.id});
    if(!units.length)return;
    var d=0,n=0;units.forEach(function(u){u.lessons.forEach(function(l){n++;if(S.done[l.id])d++})});
    h+='<section class="band">'+bandHead(b,d,n)+'<div class="shelf">';
    units.forEach(function(u){
      h+='<div class="rise"><article class="unitblock"><h3><a href="#/unit/'+u.id+'"><span class="unum"><span class="sr">יחידה </span>'+u.num+'</span>'+esc(u.title)+I('fwd')+'</a></h3>';
      u.lessons.forEach(function(l,i){h+=lessonRow(l,i)});
      h+='</article></div>';
    });
    h+='</div></section>';
  });
  main.innerHTML=h;
}

function viewUnit(id){
  setTab('learn');
  var u=unitById(id);if(!u)return viewLearn();
  topProgress(pct(doneCount(),allLessons().length));
  var h='<section class="banner t-lesson">'+I('lesson')+'<p class="kicker">'+esc(u.band)+' · יחידה '+u.num+'</p><h1>'+esc(u.title)+'</h1><p>'+esc(u.sub||'')+'</p></section>';
  var qn=0;u.lessons.forEach(function(l){qn+=(l.quiz||[]).length});
  h+='<div class="unitsum"><span><b>'+u.lessons.length+'</b> שיעורים</span><span class="t-practice"><b>'+qn+'</b> שאלות תרגול</span><span class="t-ink"><b>'+esc(u.min||'—')+'</b> דקות</span></div>';
  if(u.goal)h+='<div class="key"><h3>בסוף היחידה תדע</h3><p>'+esc(u.goal)+'</p></div>';
  h+='<h2 class="sechead">השיעורים ביחידה</h2><div class="lessonlist">';
  u.lessons.forEach(function(l,i){
    h+='<a class="lessoncard t-lesson '+(S.done[l.id]?'done':'')+'" href="#/lesson/'+l.id+'"><span class="lnum near">'+(S.done[l.id]?I('check'):(i+1))+'</span><div><em class="tag">שיעור</em>'+esc(l.t)+'<small>'+esc(l.min||'')+' דקות קריאה'+(l.quiz&&l.quiz.length?' · '+l.quiz.length+' שאלות':'')+'</small></div>'+I('fwd')+'</a>';
  });
  h+='</div>';
  h+='<div class="pager"><a href="#/learn">'+I('back')+'כל היחידות</a>'+(u.lessons[0]?'<a class="fwd" href="#/lesson/'+u.lessons[0].id+'">מתחילים'+I('fwd')+'</a>':'')+'</div>';
  main.innerHTML=h;
  main.insertAdjacentHTML('beforeend','<footer><span>יחידה '+u.num+' · '+esc(u.title)+'</span></footer>');
}

function viewLesson(id){
  setTab('learn');
  var found=lessonById(id);if(!found)return viewLearn();
  var u=found.unit,l=found.lesson;
  var all=allLessons(),pos=-1;
  for(var i=0;i<all.length;i++)if(all[i].lesson.id===id)pos=i;
  var prev=pos>0?all[pos-1]:null,nxt=pos<all.length-1?all[pos+1]:null;
  topProgress(pct(pos,all.length));
  var h='<section class="banner t-lesson">'+I('lesson')+'<p class="kicker">'+esc(u.band)+' · יחידה '+u.num+' · שיעור '+(found.idx+1)+'</p><h1>'+esc(l.t)+'</h1><p>'+esc(u.title)+'</p></section>';
  h+='<article class="read">'+(l.body||'')+'</article>';
  if(l.key&&l.key.length){
    h+='<h2 class="sechead sechead-key">סיכום השיעור</h2><div class="key"><h3>מה לזכור</h3><ul>'+l.key.map(function(k){return '<li>'+k+'</li>'}).join('')+'</ul></div>';
  }
  if(l.quiz&&l.quiz.length){
    h+='<section class="t-practice quizzone"><h2 class="sechead sechead-quiz">'+I('practice')+'תרגול · '+l.quiz.length+' שאלות</h2><p class="lead">אם טעית, ההסבר יופיע מיד.</p><button class="startquiz" id="startquiz" type="button">התחל תרגול · '+l.quiz.length+' שאלות</button><div id="lessonquiz" hidden></div></section>';
  }
  h+='<button class="donebtn" id="done" type="button" aria-pressed="'+(S.done[id]?'true':'false')+'">'+(S.done[id]?I('check')+'השיעור הושלם':'סמן כהשלמתי')+'</button>';
  h+='<div class="pager">'+(prev?'<a href="#/lesson/'+prev.lesson.id+'">'+I('back')+'הקודם</a>':'<a href="#/learn">'+I('back')+'כל היחידות</a>')+(nxt?'<a class="fwd" href="#/lesson/'+nxt.lesson.id+'">הבא'+I('fwd')+'</a>':'<a class="fwd" href="#/practice">לתרגול'+I('fwd')+'</a>')+'</div>';
  h+='<p class="tapnote">טיפ: הקש על כל מילה באנגלית בעמוד כדי לשמוע אותה.</p>';
  h+='<footer><span>'+esc(u.title)+'</span></footer>';
  main.innerHTML=h;
  if(l.quiz&&l.quiz.length){
    var sq=$('#startquiz');
    sq.addEventListener('click',function(){
      var box=$('#lessonquiz');
      if(!box.dataset.built){
        l.quiz.forEach(function(q,qi){
          var w=renderQuestion(q,'gr',{});
          $('.qnum',w).textContent=(qi+1)+'/'+l.quiz.length;
          box.appendChild(w);
        });
        box.dataset.built='1';
      }
      box.hidden=false;sq.hidden=true;wireAudio();UI.turn(box);UI.say(OWL_TIPS.quiz,{pop:true,mood:'hello'});
    });
  }
  $('#done').addEventListener('click',function(){
    var b=this;
    if(S.done[id]){delete S.done[id];b.textContent='סמן כהשלמתי';b.setAttribute('aria-pressed','false')}
    else{S.done[id]=today();b.innerHTML=I('check')+'השיעור הושלם';b.setAttribute('aria-pressed','true');touchDay();celebrate()}
    save();showMine();
  });
}

/* ---------- practice ---------- */
var run=null;
function poolFor(type){
  var arr=[];
  if(type==='wrong'){S.wrong.forEach(function(w){if(w.full)arr.push(w.full)})}
  else if(type==='mixed'){Object.keys(PRACTICE).forEach(function(t){(PRACTICE[t]||[]).forEach(function(q){arr.push(q)})})}
  else{(PRACTICE[type]||[]).forEach(function(q){arr.push(q)})}
  /* also fold in unit quizzes of the matching type when practising a type */
  return arr;
}
function viewPractice(){
  setTab('practice');
  topProgress(pct(doneCount(),allLessons().length));
  var counts={};Object.keys(PRACTICE).forEach(function(t){counts[t]=(PRACTICE[t]||[]).length});
  var h='<h1 class="ph t-practice">'+I('practice')+'תרגול</h1><p class="lead">בוחרים סוג שאלה ומספר שאלות. כל שאלה מגיעה עם הסבר בעברית, והטעויות נשמרות לתרגול חוזר.</p>';
  h+='<div class="panel"><div class="fieldhead"><span class="label">סוג השאלות</span></div><div class="chips" id="types">';
  Object.keys(TYPES).forEach(function(t,i){
    h+='<label class="chip"><input type="radio" name="type" value="'+t+'"'+(i===0?' checked':'')+'><span>'+TYPES[t].he+' ('+(counts[t]||0)+')</span></label>';
  });
  h+='<label class="chip"><input type="radio" name="type" value="mixed"><span>מעורב</span></label>';
  if(S.wrong.length)h+='<label class="chip"><input type="radio" name="type" value="wrong"><span>הטעויות שלי ('+S.wrong.length+')</span></label>';
  h+='</div><div class="fieldhead"><span class="label">כמה שאלות</span></div><div class="chips" id="counts">';
  [5,10,20].forEach(function(n,i){h+='<label class="chip"><input type="radio" name="n" value="'+n+'"'+(i===1?' checked':'')+'><span>'+n+'</span></label>'});
  h+='</div><button class="startbtn" id="start" type="button">מתחילים</button></div>';
  h+='<div class="mini"><a class="t-exam" href="#/exam">סימולציה מלאה<small>23 שאלות עם טיימר</small></a><a class="t-vocab" href="#/vocab">אוצר מילים<small>'+VOCAB.length+' מילים עם כרטיסיות</small></a></div>';
  main.innerHTML=h;
  $('#start').addEventListener('click',function(){
    var t=$('input[name=type]:checked').value,n=+$('input[name=n]:checked').value;
    var pool=shuffle(poolFor(t)).slice(0,n);
    if(!pool.length){alert('אין עדיין שאלות בסוג הזה.');return}
    run={pool:pool,i:0,right:0,type:t};
    renderRun();
  });
}
function renderRun(){
  setTab('practice');
  var q=run.pool[run.i];
  var type=(run.type==='mixed'||run.type==='wrong')?guessType(q):run.type;
  topProgress(pct(run.i,run.pool.length));
  main.innerHTML='<section class="banner slim t-practice">'+I('practice')+'<p class="kicker">תרגול · '+(TYPES[type]?TYPES[type].he:'מעורב')+'</p><h1>שאלה '+(run.i+1)+' מתוך '+run.pool.length+'</h1><p>נכון עד עכשיו: '+run.right+'</p></section>'+
    '<div class="bar t-practice"><i style="width:'+pct(run.i,run.pool.length)+'%"></i></div><div id="qbox" class="t-practice"></div>';
  var w=renderQuestion(q,type,{onAnswer:function(ok){if(ok)run.right++}});
  $('.qnum',w).textContent=(run.i+1)+'/'+run.pool.length;
  var next=document.createElement('button');
  next.className='next';next.type='button';next.hidden=true;
  next.textContent=(run.i<run.pool.length-1)?'לשאלה הבאה':'לסיכום';
  next.addEventListener('click',function(){
    if(run.i<run.pool.length-1){run.i++;renderRun()}
    else finishRun();
  });
  w.appendChild(next);
  $('#qbox').appendChild(w);
  wireAudio();UI.wire();UI.turn(w);
  window.scrollTo({top:0,behavior:'instant'});
}
function guessType(q){
  if(q.p||q.pid)return 'rc';
  if(q.type)return q.type;
  var t=q.en||q.q||'';
  if(/^(In |Which |The |According |What |Why |How |It can be )/.test(t))return 'rs';
  return 'sc';
}
function finishRun(){
  setTab('practice');
  var p=pct(run.right,run.pool.length);
  topProgress(100);
  main.innerHTML='<section class="banner t-practice">'+I('practice')+'<p class="kicker">סוף התרגול</p><h1>'+run.right+' מתוך '+run.pool.length+'</h1><p>'+p+'% נכונות</p></section>'+
    '<div class="result t-practice">'+p+'%</div>'+
    '<p class="lead">'+(p>=80?'יפה מאוד. אפשר להעלות רמה: תרגול מסוג אחר או סימולציה מלאה.':p>=60?'בסדר. כדאי לחזור על ההסברים של השאלות שטעית בהן, ואז לתרגל שוב.':'כדאי לחזור ליחידות הרלוונטיות לפני עוד תרגול. כל טעות שמורה ב״הטעויות שלי״.')+'</p>'+
    '<div class="mini"><a class="t-practice" href="#/practice">עוד תרגול<small>לפי סוג</small></a><a class="t-exam" href="#/exam">סימולציה<small>בתנאי בחינה</small></a><a class="t-lesson" href="#/learn">ליחידות<small>לחזור על החומר</small></a></div>';
  window.scrollTo({top:0,behavior:'instant'});UI.wire();UI.turn(main);
  if(p>=80){UI.confetti();UI.say(OWL_TIPS.runGood,{pop:true,mood:'happy'})}else UI.say(OWL_TIPS.runMore,{pop:true,mood:'hello'});
}

/* ---------- exam ---------- */
var exam=null;
function viewExam(){
  setTab('exam');
  topProgress(pct(doneCount(),allLessons().length));
  var h='<h1 class="ph t-exam">'+I('exam')+'מבחן</h1><p class="lead">סימולציה בתנאי הבחינה: פרק אחר פרק, טיימר לכל פרק, ואין חזרה לפרק שהסתיים. בסוף תקבל ציון מוערך ופירוט לפי סוג שאלה.</p>';
  h+='<div class="panel"><div class="fieldhead"><span class="label">מה קורה בבחינה</span></div><div class="table"><table><thead><tr><th>פרק</th><th>סוג</th><th>שאלות</th><th>זמן</th></tr></thead><tbody>'+
    '<tr><td>1</td><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td></tr>'+
    '<tr><td>2</td><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td></tr>'+
    '<tr><td>3</td><td>קטע קריאה</td><td>5</td><td>15 דק׳</td></tr>'+
    '<tr><td>4</td><td>ניסוח מחדש</td><td>3</td><td>6 דק׳</td></tr>'+
    '<tr><td>5</td><td>ניסוח מחדש</td><td>3</td><td>6 דק׳</td></tr>'+
    '<tr><td>6</td><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td></tr>'+
    '<tr><td>7</td><td>פרק ניסיוני</td><td>4–5</td><td>3–7 דק׳</td></tr>'+
    '</tbody></table></div><p class="lead sm">הפרק הניסיוני לא מוריד מהציון ותשובה נכונה בו יכולה להוסיף עד 2 נקודות.</p></div>';
  h+='<div class="lessonlist">';
  EXAMS.forEach(function(e){
    var last=null;S.exams.slice().reverse().forEach(function(r){if(!last&&r.id===e.id)last=r});
    h+='<a class="lessoncard t-exam" href="#/exam/'+e.id+'"><span class="lnum near">'+I('exam')+'</span><div>'+esc(e.name)+'<small>'+esc(e.note||'')+(last?' · ניסיון אחרון: '+last.score:'')+'</small></div>'+I('fwd')+'</a>';
  });
  h+='</div>';
  if(S.exams.length){
    h+='<h2>הניסיונות שלי</h2><ul class="hist">'+S.exams.slice().reverse().slice(0,8).map(function(r){return '<li><span>'+esc(r.date)+' · '+esc(r.name)+'</span><b>'+r.score+'</b></li>'}).join('')+'</ul>';
  }
  h+='<div class="tip"><strong>לפני שמתחילים</strong>סימולציה היא לא מבחן אמיתי. הציון שתקבל כאן הוא הערכה גסה לפי אחוז הנכונות, לא ציון של מאל״ו. הבחינה האמיתית אדפטיבית, ולכן שני אנשים עם אותה נכונות יכולים לקבל ציונים שונים.</div>';
  main.innerHTML=h;
}
function startExam(id){
  var e=null;EXAMS.forEach(function(x){if(x.id===id)e=x});
  if(!e)return viewExam();
  exam={def:e,si:0,qi:0,ans:{},left:0,timer:null,started:Date.now()};
  renderExamSection(true);
}
function renderExamSection(fresh){
  clearInterval(exam.timer);
  var sec=exam.def.sections[exam.si];
  exam.left=sec.minutes*60;
  if(fresh)exam.qi=0;
  setTab('exam');
  var total=exam.def.sections.length;
  var h='<div class="exambar"><div><div class="clock" id="clock">'+fmt(exam.left)+'</div><div class="sec">פרק '+(exam.si+1)+' מתוך '+total+' · '+esc(sec.title)+'</div></div><button type="button" class="exambar-spk" id="readall">'+I('sound')+'הקראה</button><div class="sec">'+(exam.si+1)+'/'+total+'</div></div>';
  h+='<div id="secbody"></div>';
  main.innerHTML=h;
  drawQuestion();
  exam.timer=setInterval(function(){
    exam.left--;
    var c=$('#clock');
    if(c){c.textContent=fmt(exam.left);if(exam.left<=30)c.classList.add('low')}
    if(exam.left<=0){clearInterval(exam.timer);nextSection()}
  },1000);
  topProgress(pct(exam.si,total));
}
function fmt(s){s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function drawQuestion(){
  var sec=exam.def.sections[exam.si],q=sec.items[exam.qi],body=$('#secbody');
  var dots='';
  sec.items.forEach(function(_,i){dots+='<button type="button" data-q="'+i+'" '+(i===exam.qi?'aria-current="true"':'')+' class="'+(exam.ans[exam.si+'-'+i]!=null?'answered':'')+'">'+(i+1)+'</button>'});
  var h='<div class="qdots">'+dots+'</div>';
  var simNum=(exam.def.id||'').replace(/[^0-9]/g,'');
  if(sec.passage){var skey=simNum?('p_exam'+simNum):'';h+=audioEl(skey)+'<div class="passage" data-clip="'+skey+'"><h4>'+esc(sec.passageTitle||'קטע קריאה')+'</h4><div class="en">'+sec.passage+'</div></div>'}
  h+='<div id="qbox"></div>';
  body.innerHTML=h;
  var qq={q:q.q,en:q.en,a:q.a,c:q.c,e:q.e,p:null};
  var w=document.createElement('div');w.className='quiz';
  w.innerHTML='<div class="qhead"><span>'+(TYPES[sec.type]?TYPES[sec.type].he:'שאלה')+'</span><span class="qnum">'+(exam.qi+1)+'/'+sec.items.length+'</span></div>'+
    '<div class="question">'+(q.en?'<span class="en">'+q.en+'</span>':'')+(q.q?esc(q.q):'')+'</div><div class="answers"></div>';
  var ans=$('.answers',w);
  var qonly=[q.en||'',q.q||''].filter(Boolean).join(' . ');
  var qnode=$('.question',w);
  if(qnode&&qonly)qnode.insertBefore(spkInline(qonly,'השמע את השאלה בלבד'),qnode.firstChild);
  q.a.forEach(function(t,i){
    var b=document.createElement('button');b.type='button';b.className='choice';
    if(exam.ans[exam.si+'-'+exam.qi]===i)b.classList.add('picked');
    b.innerHTML='<span class="en">'+t+'</span>';
    b.appendChild(spkInline(t,'השמע את התשובה הזו בלבד'));
    b.addEventListener('click',function(){
      exam.ans[exam.si+'-'+exam.qi]=i;
      $$('.choice',ans).forEach(function(c){c.classList.remove('picked')});
      b.classList.add('picked');
      var d=$('.qdots [data-q="'+exam.qi+'"]');if(d)d.classList.add('answered');
    });
    ans.appendChild(b);
  });
  $('#qbox').appendChild(w);
  var nav=document.createElement('div');nav.className='pager';
  nav.innerHTML='<a href="#" id="prevq">'+I('back')+'הקודמת</a><a class="fwd" href="#" id="nextq">'+(exam.qi<sec.items.length-1?'הבאה':'סוף הפרק')+I('fwd')+'</a>';
  $('#qbox').appendChild(nav);
  $('#prevq').addEventListener('click',function(ev){ev.preventDefault();if(exam.qi>0){exam.qi--;drawQuestion()}});
  $('#nextq').addEventListener('click',function(ev){ev.preventDefault();if(exam.qi<sec.items.length-1){exam.qi++;drawQuestion()}else nextSection()});
  $$('.qdots [data-q]').forEach(function(b){b.addEventListener('click',function(){exam.qi=+b.getAttribute('data-q');drawQuestion()})});
  var ra=$('#readall');
  if(ra)ra.addEventListener('click',function(){
    var sc=exam.def.sections[exam.si],qq=sc.items[exam.qi];
    var txt=(sc.passage?(sc.passage+' . '):'')+fullReadText(qq);
    speak(txt);
  });
  wireAudio();UI.wire();
}
function nextSection(){
  clearInterval(exam.timer);
  if(exam.si<exam.def.sections.length-1){
    exam.si++;exam.qi=0;
    var sec=exam.def.sections[exam.si];
    renderExamSection(true);
    window.scrollTo({top:0,behavior:'instant'});UI.turn($('#secbody'));
  }else finishExam();
}
function finishExam(){
  clearInterval(exam.timer);
  var total=0,right=0,byType={};
  exam.def.sections.forEach(function(sec,si){
    var s=byType[sec.type]||(byType[sec.type]={n:0,ok:0});
    sec.items.forEach(function(q,qi){
      if(sec.pilot)return; // pilot section not counted
      total++;s.n++;
      if(exam.ans[si+'-'+qi]===q.c){right++;s.ok++}
    });
  });
  var ratio=total?right/total:0;
  var score=Math.round(50+100*Math.pow(ratio,0.85));
  var rec={id:exam.def.id,name:exam.def.name,date:new Date().toLocaleDateString('he-IL'),score:score,right:right,total:total};
  S.exams.push(rec);if(S.exams.length>40)S.exams=S.exams.slice(-40);touchDay();save();celebrate();
  topProgress(100);
  var h='<section class="banner t-exam">'+I('exam')+'<p class="kicker">סוף הסימולציה</p><h1>'+right+' מתוך '+total+'</h1><p>ציון מוערך: '+score+'</p></section>';
  h+='<div class="result t-exam">'+score+'</div><p class="lead">הערכה גסה: 50 + 100 × (אחוז הנכונות)^0.85. הציון האמיתי נקבע על ידי מאל״ו, בבחינה אדפטיבית.</p>';
  h+='<div class="table"><table><thead><tr><th>סוג שאלה</th><th>נכון</th><th>אחוז</th></tr></thead><tbody>';
  Object.keys(byType).forEach(function(t){var b=byType[t];h+='<tr><td>'+TYPES[t].he+'</td><td>'+b.ok+'/'+b.n+'</td><td>'+pct(b.ok,b.n)+'%</td></tr>'});
  h+='</tbody></table></div>';
  h+='<div class="tip"><strong>מה עכשיו</strong>'+(score>=134?'אתה בטווח הפטור. שווה עוד סימולציה אחת כדי לראות יציבות.':score>=120?'אתה קרוב. הפרש של 2–3 תשובות נכונות מפריד בינך לבין הפטור. תרגול ממוקד בסוג החלש ביותר יעזור.':'כדאי לחזור ליחידות של הסוג החלש, ואז סימולציה נוספת.')+'</div>';
  h+='<div class="mini"><a class="t-exam" href="#/exam">סימולציה נוספת<small>עוד ניסיון</small></a><a class="t-practice" href="#/practice">תרגול ממוקד<small>לפי סוג</small></a><a class="t-ink" href="#/progress">ההתקדמות שלי<small>מה כבר עשיתי</small></a></div>';
  main.innerHTML=h;
  window.scrollTo({top:0,behavior:'instant'});UI.wire();
}

/* ---------- vocab ---------- */
var vocabState={q:'',letter:'',mode:'list'};
function viewVocab(){
  setTab('vocab');
  topProgress(pct(doneCount(),allLessons().length));
  var h='<h1 class="ph t-vocab">'+I('vocab')+'אוצר מילים</h1><p class="lead">'+VOCAB.length+' מילים שמופיעות שוב ושוב באמירנט ובטקסטים אקדמיים. אפשר לחפש, לסנן לפי אות, או לתרגל בכרטיסיות.</p>';
  h+='<div class="modes t-vocab"><button type="button" class="modebtn main" id="swipebtn">'+'<span class="near">'+I('vocab')+'</span>מצב החלקה</button><button type="button" class="modebtn" id="cards">'+'<span class="near">'+I('flip')+'</span>כרטיסיות (20)</button></div>';
  h+='<input class="search" id="vq" type="search" placeholder="חיפוש מילה או תרגום" value="'+esc(vocabState.q)+'">';
  h+='<div class="letters" id="letters"><button type="button" data-l="" aria-pressed="'+(vocabState.letter===''?'true':'false')+'">הכל</button>';
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function(ch){h+='<button type="button" data-l="'+ch+'" aria-pressed="'+(vocabState.letter===ch?'true':'false')+'">'+ch+'</button>'});
  h+='</div>';
  h+='<div id="vlist"></div>';
  main.innerHTML=h;
  $('#vq').addEventListener('input',function(){vocabState.q=this.value;drawVocab()});
  $$('#letters button').forEach(function(b){b.addEventListener('click',function(){vocabState.letter=b.getAttribute('data-l');$$('#letters button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});drawVocab()})});
  $('#cards').addEventListener('click',function(){flashcards(filteredVocab(),20)});
  $('#swipebtn').addEventListener('click',function(){deck=null;location.hash='#/swipe'});
  drawVocab();
}
function filteredVocab(){
  var q=vocabState.q.trim().toLowerCase(),l=vocabState.letter;
  return VOCAB.filter(function(v){
    if(l&&v.w[0].toUpperCase()!==l)return false;
    if(!q)return true;
    return v.w.toLowerCase().indexOf(q)>=0||(v.he||'').indexOf(q)>=0;
  });
}
function drawVocab(){
  var list=filteredVocab(),box=$('#vlist');
  if(!list.length){box.innerHTML='<p class="lead">לא נמצאו מילים.</p>';return}
  var byLetter={};
  list.forEach(function(v){var c=v.w[0].toUpperCase();(byLetter[c]=byLetter[c]||[]).push(v)});
  var h='<p class="lead sm">'+list.length+' מילים</p>';
  Object.keys(byLetter).sort().forEach(function(c){
    h+='<h2 class="lt">'+c+'</h2>';
    byLetter[c].forEach(function(v){
      h+='<div class="entry"><div class="w">'+esc(v.w)+(v.pos?'<small>'+esc(v.pos)+'</small>':'')+'</div><div class="he">'+esc(v.he)+'</div>'+
        (v.ex?'<div class="exs">'+esc(v.ex)+'</div>':'')+'<div class="lvl">'+['','A1','A2','B1','B2'][v.lvl||2]+'</div></div>';
    });
  });
  box.innerHTML=h;
  wireAudio();
}
function flashcards(pool,n){
  var cards=shuffle(pool).slice(0,n||20);
  if(!cards.length){alert('אין מילים לבחירה.');return}
  var i=0,flipped=false;
  function draw(){
    var v=cards[i];
    main.innerHTML='<section class="banner slim t-vocab">'+I('vocab')+'<p class="kicker">כרטיסיות</p><h1>'+(i+1)+' / '+cards.length+'</h1><p>הקש על הכרטיס כדי להפוך</p></section>'+
      '<div class="stage t-vocab"><button type="button" class="card tapcard" id="flash"><span class="inner"><span class="face front"><span class="cw">'+esc(v.w)+'</span></span><span class="face backf"><span class="che">'+esc(v.he)+'</span>'+(v.ex?'<span class="cex">'+esc(v.ex)+'</span>':'')+'</span></span></button></div>'+
      '<div class="row2"><button type="button" id="say">'+I('sound')+'השמע את המילה</button></div>'+
      '<div class="row2"><button type="button" id="prev">'+I('back')+'הקודם</button><button type="button" id="next">הבא'+I('fwd')+'</button></div>'+
      '<div class="pager"><a href="#/vocab" id="tovocab">'+I('back')+'לאוצר המילים</a></div>';
    $('#flash').addEventListener('click',function(){flipped=!flipped;this.classList.toggle('flipped',flipped)});
    $('#say').addEventListener('click',function(){speak(cards[i].w)});
    $('#next').addEventListener('click',function(){if(i<cards.length-1){i++;flipped=false;draw();UI.turn($('.stage'))}else{viewVocab();UI.wire()}});
    $('#prev').addEventListener('click',function(){if(i>0){i--;flipped=false;draw();UI.turn($('.stage'))}});
    $('#tovocab').addEventListener('click',function(e){e.preventDefault();viewVocab();UI.wire()});
  }
  draw();
}




/* ---------- אוּפִי: מה הוא אומר (הדמות עצמה ב־ui.js) ---------- */
var OWL_TIPS={
  home:'אני אוּפִי. נתחיל מהשיעור הראשון, ואחריו כל השאר יסתדרו לבד.',
  learn:'בוחרים יחידה, קוראים שיעור קצר, ועונים על השאלות בסוף. זה הכל.',
  unit:'כל יחידה היא שני שיעורים. קדימה, הראשון מחכה.',
  lesson:'קרא עד הסוף, ואז התרגול. אם טעית, ההסבר יופיע מיד.',
  practice:'אם לא בטוח, ענה בכל זאת. גם טעות מלמדת, וההסבר יגיע.',
  exam:'בבחינה האמיתית אין קנס על ניחוש. סמן תשובה תמיד, גם בלי ביטחון.',
  vocab:'החלק ימינה אם אתה מכיר, שמאלה אם לא. מה שלא תכיר יחזור.',
  swipe:'החלק ימינה אם אתה מכיר. מה שלא, יחזור עוד ארבעה כרטיסים.',
  progress:'רואה את הפסים? זה כל המסלול שלך במסך אחד.',
  about:'זה כל מה שצריך לדעת על הבחינה. שווה לקרוא פעם אחת עד הסוף.',
  quiz:'קוראים את המשפט עד הסוף, ורק אז את התשובות.',
  runGood:'איזה יופי. אפשר לעלות רמה.',
  runMore:'כל טעות שמורה ב״הטעויות שלי״. חוזרים עליהן, וזה נדבק.'
};
var OWL_YES=['בדיוק.','יפה, זה זה.','מצוין. ממשיכים.','קלעת.'],OWL_NO=['לא נורא. ההסבר כאן למטה.','כמעט. שווה לקרוא למה.','טעות טובה ללמוד ממנה.'],owlN=0;
function owlReact(ok){var a=ok?OWL_YES:OWL_NO;UI.say(a[owlN++%a.length],{pop:true,mini:true,ms:1900,mood:ok?'happy':'soft'})}
function owlFor(){
  var parts=location.hash.replace(/^#/,'').split('/').filter(function(x){return x}),seg=parts[0]||'home',text=OWL_TIPS[seg]||OWL_TIPS.home;
  if(seg==='home'){var nx=nextLesson(),all=allLessons().length,d=doneCount();text='הצעד הבא שלך: '+nx.lesson.t+' ('+nx.unit.title+'). עוד '+(all-d)+' שיעורים במסלול.'}
  if(seg==='exam'&&parts[1])return UI.greet('exam-run',OWL_TIPS.exam,true);
  UI.greet(seg,text,seg==='home'||seg==='swipe');
}
function celebrate(){
  UI.confetti();UI.say('כל הכבוד. זה עוד צעד במסלול.',{pop:true,mood:'happy',ms:3600});
}

/* ---------- swipe deck (כרטיסיות החלקה) ---------- */
var deck=null;
function deckPool(){
  var known=S.known||(S.known={});
  var pool=VOCAB.filter(function(v){return !known[v.w]});
  return shuffle(pool);
}
function cardFace(x,isNext){
  return '<div class="card'+(isNext?' next':'')+'" '+(isNext?'aria-hidden="true"':'id="card" role="button" tabindex="0" aria-label="'+esc(x.w)+'. הקש כדי לראות תרגום"')+'><span class="inner">'+
    '<span class="face front"><span class="cw">'+esc(x.w)+'</span>'+(x.pos?'<span class="cpos">'+esc(x.pos)+'</span>':'')+'<span class="chint">הקש כדי לראות תרגום</span></span>'+
    '<span class="face backf"><span class="cw2">'+esc(x.w)+'</span><span class="che">'+esc(x.he)+'</span>'+(x.ex?'<span class="cex">'+esc(x.ex)+'</span>':'')+'</span></span>'+
    '<span class="stamp yes">מכיר</span><span class="stamp no">לא מכיר</span></div>';
}
var deckCtl=null;
function viewSwipe(){
  setTab('vocab');
  var known=S.known||{},total=VOCAB.length,done=Object.keys(known).length;
  if(!deck||deck.finished){deck={q:deckPool(),i:0,right:0,left:0,flipped:false,finished:false}}
  topProgress(pct(done,total));
  if(!deck.q.length||deck.i>=deck.q.length){return deckSummary(done,total)}
  main.innerHTML='<section class="banner slim t-vocab">'+I('vocab')+'<p class="kicker" id="dkick"></p><h1 id="dhead"></h1><p>גרור את הכרטיס. ימינה = מכיר, שמאלה = עוד לא.</p></section>'+
   '<div class="deckbar t-vocab"><i id="dbar"></i></div>'+
   '<div class="stage deck t-vocab" id="stage"></div>'+
   '<div class="row2 judge"><button type="button" id="yes" class="yes">'+I('check')+'מכיר</button><button type="button" id="no" class="no">לא מכיר'+I('cross')+'</button></div>'+
   '<div class="pager clear"><a href="#/vocab">'+I('back')+'לאוצר המילים</a><a href="#/swipe" id="redeck">התחל מחדש</a></div>';
  $('#yes').addEventListener('click',function(){deckCtl.fling(1)});
  $('#no').addEventListener('click',function(){deckCtl.fling(-1)});
  $('#redeck').addEventListener('click',function(e){e.preventDefault();deck=null;viewSwipe();UI.wire();UI.turn($('#stage'))});
  drawDeck();
}
function deckHead(){
  $('#dkick').textContent='כרטיסיות החלקה · '+(deck.i+1)+' מתוך '+deck.q.length;
  $('#dhead').textContent=deck.flipped?'מה זה אומר?':'מכיר את המילה?';
}
/* רק הכרטיסים מתחלפים. הכרטיס שנזרק ממשיך לעוף מעל, והבא כבר מוכן מתחתיו */
function drawDeck(){
  var st=$('#stage'),v=deck.q[deck.i],nv=deck.q[deck.i+1],done=Object.keys(S.known||{}).length;
  var from=0,o=$('.card.next',st);if(o){from=parseFloat(o.style.getPropertyValue('--up'))||0}
  $$('.card:not(.gone)',st).forEach(function(c){c.remove()});
  st.insertAdjacentHTML('afterbegin',(nv?cardFace(nv,true):'')+cardFace(v,false));
  var card=$('#card'),next=$('.card.next',st);
  if(o&&!UI.calm()&&card.animate)card.animate([{transform:'translateY('+(18*(1-from))+'px) scale('+(.93+.07*from)+')'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,1.4,.4,1)'});
  if(deck.flipped)card.classList.add('flipped');
  $('#dbar').style.width=pct(done,VOCAB.length)+'%';topProgress(pct(done,VOCAB.length));deckHead();
  function flip(){deck.flipped=!deck.flipped;card.classList.toggle('flipped',deck.flipped);deckHead()}
  deckCtl=UI.swipe(card,next,{tap:flip,done:answerCard});
  card.addEventListener('keydown',function(e){
    if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}
    else if(e.key==='ArrowRight'){e.preventDefault();deckCtl.fling(1);refocus()}
    else if(e.key==='ArrowLeft'){e.preventDefault();deckCtl.fling(-1);refocus()}
  });
}
function refocus(){var c=$('#card');if(c)c.focus({preventScroll:true})}
function answerCard(known){
  var v=deck.q[deck.i];
  if(known){(S.known=S.known||{})[v.w]=today();deck.right++}
  else{
    deck.left++;
    var back=Math.min(deck.q.length,deck.i+4);
    deck.q.splice(back,0,v);
  }
  save();deck.i++;deck.flipped=false;
  UI.mood(known?'happy':'soft',900);
  if(deck.i>=deck.q.length){deck.finished=true;viewSwipe();UI.wire();UI.confetti();return}
  drawDeck();
}
function deckSummary(done,total){
  setTab('vocab');topProgress(pct(done,total));
  main.innerHTML='<section class="banner t-vocab">'+I('vocab')+'<p class="kicker">סוף הסבב</p><h1>'+done+' מתוך '+total+' מילים</h1><p>מילים שסימנת כמכיר לא יחזרו. אפשר לחזור לסבב חדש עם מה שנשאר.</p></section>'+
   '<div class="result t-vocab">'+pct(done,total)+'%</div>'+
   '<div class="mini"><a class="t-vocab" href="#/swipe">סבב חדש<small>עוד מילים שלא סימנת</small></a><a class="t-vocab" href="#/vocab">אוצר המילים<small>חיפוש וכרטיסיות</small></a></div>';
}

/* ---------- progress ---------- */
function viewProgress(){
  setTab('home');
  topProgress(pct(doneCount(),allLessons().length));
  var all=allLessons(),done=doneCount();
  var h='<h1>ההתקדמות שלי</h1>';
  h+='<div class="stats"><div class="stat"><b>'+pct(done,all.length)+'%</b><small>מהמסלול</small></div><div class="stat"><b>'+done+'/'+all.length+'</b><small>שיעורים</small></div><div class="stat"><b>'+pct(S.ok,S.seen)+'%</b><small>נכונות בתרגול</small></div><div class="stat"><b>'+streak()+'</b><small>ימים ברצף</small></div></div>';
  h+='<h2>לפי שלב</h2>';
  BANDS.forEach(function(b){
    var units=UNITS.filter(function(u){return u.band===b.id}),ud=0,ul=0;
    units.forEach(function(u){u.lessons.forEach(function(l){ul++;if(S.done[l.id])ud++})});
    h+='<div class="stage-row"><b>'+b.id+'</b><span>'+ud+'/'+ul+'</span><div class="bar"><i style="width:'+pct(ud,ul)+'%"></i></div></div>';
  });
  if(S.exams.length){
    h+='<h2>סימולציות</h2><ul class="hist">'+S.exams.slice().reverse().map(function(r){return '<li><span>'+esc(r.date)+' · '+esc(r.name)+'</span><b>'+r.score+' ('+r.right+'/'+r.total+')</b></li>'}).join('')+'</ul>';
  }
  if(S.wrong.length)h+='<div class="mini"><a class="t-practice" href="#/practice">תרגול הטעויות<small>'+S.wrong.length+' שאלות שמחכות</small></a></div>';
  h+='<h2>איפוס</h2><p class="lead">מוחק את כל ההתקדמות במכשיר הזה. אין דרך חזרה.</p><button class="install danger" id="reset" type="button">לאפס את ההתקדמות</button>';
  main.innerHTML=h;
  $('#reset').addEventListener('click',function(){
    if(confirm('לאפס את כל ההתקדמות? השיעורים, התרגולים והסימולציות יימחקו.')){S=JSON.parse(JSON.stringify(DEF));save();viewProgress();showMine();UI.wire()}
  });
}

/* ---------- about ---------- */
function viewAbout(){
  setTab('exam');
  topProgress(pct(doneCount(),allLessons().length));
  main.innerHTML='<section class="banner t-exam">'+I('exam')+'<p class="kicker">הבחינה</p><h1>מה זה אמירנט</h1><p>כל מה שכדאי לדעת לפני שנרשמים, על פי הפרטים הרשמיים של מאל״ו.</p></section>'+
  '<article class="read">'+
  '<h2>בקצרה</h2>'+
  '<p>אמירנט היא בחינת ידע באנגלית ממוחשבת של המרכז הארצי לבחינות ולהערכה (מאל״ו). היא בודקת <b>קריאה ואוצר מילים</b> ומשמשת מוסדות אקדמיים למיון לרמות אנגלית, לקבלה ללימודים ולפטור מקורסי חובה. היא לא בודקת דיבור ולא כתיבה (נכון להיום).</p>'+
  '<h2>מבנה הבחינה</h2>'+
  '<p>שישה פרקי ליבה שנספרים לציון, ובהם 23 שאלות ו־39 דקות בסך הכל, ואחריהם פרק ניסיוני אחד או שניים. בסך הכל 7–8 פרקים, כחמישים דקות.</p>'+
  '<div class="table"><table><thead><tr><th>פרק</th><th>סוג</th><th>שאלות</th><th>זמן</th></tr></thead><tbody><tr><td>1</td><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td></tr><tr><td>2</td><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td></tr><tr><td>3</td><td>קטע קריאה עם שאלות</td><td>5</td><td>15 דק׳</td></tr><tr><td>4</td><td>ניסוח מחדש</td><td>3</td><td>6 דק׳</td></tr><tr><td>5</td><td>ניסוח מחדש</td><td>3</td><td>6 דק׳</td></tr><tr><td>6</td><td>השלמת משפטים</td><td>4</td><td>4 דק׳</td></tr><tr><td>7–8</td><td>ניסיוני (לא נספר לרעה)</td><td>4–5</td><td>3–7 דק׳</td></tr></tbody></table></div>'+
  '<p>הבחינה <b>אדפטיבית ברמת הפרק</b>: בסוף כל פרק המערכת מעריכה את רמתך ובוחרת את הפרק הבא בהתאם. אפשר לחזור לשאלות בתוך אותו פרק, אבל לא לפרק שהסתיים.</p>'+
  '<h2>סוגי השאלות</h2>'+
  '<p><b>השלמת משפטים:</b> משפט עם מילה חסרה, ובוחרים את המילה המתאימה ביותר מבין ארבע. בודק אוצר מילים, שילובי מילים והיגיון של המשפט.</p>'+
  '<p><b>ניסוח מחדש:</b> משפט באנגלית, ובוחרים את המשפט שמעביר את אותה משמעות בדיוק. לא ניסוח יפה, לא רעיון קרוב: אותו תוכן.</p>'+
  '<p><b>קטע קריאה:</b> טקסט אקדמי עם חמש שאלות: רעיון מרכזי, פרט, מסקנה, משמעות מילה בהקשר ומטרת הכותב.</p>'+
  '<p>בפרקים הניסיוניים מופיעים סוגים חדשים שמאל״ו בודק: דקדוק בהקשר, יצירת מילה, השלמת קטע שמע, שאלות על הרצאה או שיחה, ולעיתים מטלת כתיבה אחת (12 דקות) במקום שני פרקים.</p>'+
  '<h2>ציון ופטור</h2>'+
  '<p>הציון בסולם 50–150, שקול לציון האנגלית בפסיכומטרי. כל מוסד קובע בעצמו מה עושים עם הציון, אבל המקובל: <b>134 ומעלה פטור מקורסי רמת אנגלית</b>, 120–133 קורס אחד, 100–119 שניים. חשוב לבדוק את הטבלה של המוסד שלך, כי היא לא אחידה.</p>'+
  '<div class="warn"><b>חשוב:</b> פטור מקורסי רמת אנגלית לא מבטל קורסי תוכן באנגלית. וכל מוסד רשאי לקבוע רף אחר. הטבלה כאן היא כללית בלבד.</div>'+
  '<h2>איך נרשמים</h2>'+
  '<ul><li>הרשמה דרך האזור האישי באתר מאל״ו, על בסיס מקום פנוי. בוחרים מקום ותאריך, לא שעה.</li><li>עלות הרשמה רגילה: 315 ₪. שינוי מועד: 142 ₪.</li><li>חייבים להמתין 35 יום בין בחינה לבחינה.</li><li>הציון מופיע באזור האישי בתוך כ־10 ימים. בסוף הבחינה מוצג ציון ראשוני על המסך.</li></ul>'+
  '<h2>בחדר הבחינה</h2>'+
  '<ul><li>אסור טלפון, שעון חכם, אוזניות או חומר עזר. מקבלים דף טיוטה אחד.</li><li>מקבלים אוזניות: אפשר לשמוע הקראה של הטקסטים והשאלות.</li><li>אין הפסקות. יציאה לשירותים על חשבון הזמן.</li><li>אין קנס על ניחוש: שאלה שלא ענית נחשבת שגויה, אז תמיד סמן תשובה.</li></ul>'+
  '<h2>מה משתנה</h2>'+
  '<p>מאל״ו הודיע שהבחינה תשתנה בהדרגה החל מ־2027, עם תוספת של הבנת הנשמע וכתיבה, ובהמשך גם דיבור. נכון לעכשיו לא פורסם לוח זמנים מדויק, ולכן המסלול כאן בנוי על המבנה הקיים, עם תרגול גם בסוגי הפרקים הניסיוניים שכבר מופיעים.</p>'+
  '<h2>מקורות</h2>'+
  '<ul><li><a href="https://www.nite.org.il/other-tests/amirnet/" target="_blank" rel="noopener">עמוד הבחינה באתר מאל״ו</a></li><li><a href="https://www.nite.org.il/other-tests/amirnet/faq/" target="_blank" rel="noopener">שאלות ותשובות רשמיות</a></li><li><a href="https://www.nite.org.il/other-tests/amirnet/tips/" target="_blank" rel="noopener">הנחיות לנבחנים (כולל טבלת הפרקים)</a></li><li><a href="https://www.nite.org.il/other-tests/amirnet/scores/significance/" target="_blank" rel="noopener">משמעות הציונים</a></li></ul>'+
  '<p class="lead">התוכן במסלול הזה נכתב מאפס עבור האתר. הוא לא מועתק מחומרי קורסים או מבחנים מסחריים. שאלות התרגול נכתבו בסגנון הבחינה, לא מתוכה.</p>'+
  '</article>'+
  '<div class="mini"><a class="t-lesson" href="#/learn">להתחיל ללמוד<small>מהיחידה הראשונה</small></a><a class="t-exam" href="#/exam">סימולציה<small>לראות איפה אתה</small></a></div>';
}


var AUDIO={};window.__audioKeys=function(){return Object.keys(AUDIO).length};
try{fetch('assets/audio/manifest.json').then(function(r){return r.json()}).then(function(m){AUDIO=m||{};upgradePassages()}).catch(function(){})}catch(e){}
function hasPlayer(p){
  if(!p)return false;
  if(p.querySelector('audio'))return true;
  var prev=p.previousElementSibling;
  if(prev&&prev.classList&&prev.classList.contains('audioplayer'))return true;
  return false;
}
function upgradePassages(){
  var ps=document.querySelectorAll('.passage[data-clip]');
  Array.prototype.forEach.call(ps,function(p){
    var key=p.getAttribute('data-clip');
    if(hasPlayer(p)){Array.prototype.forEach.call(p.querySelectorAll('.spk'),function(b){b.remove()});return}
    if(!key||!AUDIO[key])return;
    var holder=document.createElement('div');holder.innerHTML=audioEl(key);
    if(holder.firstChild)p.parentNode.insertBefore(holder.firstChild,p);
    Array.prototype.forEach.call(p.querySelectorAll('.spk'),function(b){b.remove()});
  });
}
function audioEl(key){
  var src=AUDIO[key]; if(!src)return '';
  return '<div class="audioplayer"><audio controls preload="metadata" src="'+src+'"></audio></div>';
}
/* ---------- audio: הקראה של טקסט אנגלי (כמו אפשרות ההשמעה בבחינה) ---------- */
var voice=null;
function pickVoice(){
  try{
    var vs=window.speechSynthesis.getVoices()||[];
    for(var i=0;i<vs.length;i++){var v=vs[i];if(/^en[-_]/.test(v.lang)&&/Google|Samantha|Daniel|Alex|Karen|Serena/i.test(v.name)){voice=v;return}}
    for(var j=0;j<vs.length;j++){if(/^en/.test(vs[j].lang)){voice=vs[j];return}}
  }catch(e){}
}
if(window.speechSynthesis){pickVoice();window.speechSynthesis.onvoiceschanged=pickVoice}
var _ap=null;
function playFile(src){
  try{
    if(_ap){_ap.pause()}
    _ap=new Audio(src);_ap.playbackRate=0.95;_ap.play();return true;
  }catch(e){return false}
}
function clipKey(t){
  var s=String(t||'').replace(/\s+/g,' ').trim(),h=2166136261;
  for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=(h*16777619)>>>0}
  return 's_'+h.toString(36);
}
function speak(text){
  var raw=String(text||'').trim().toLowerCase();
  var k='w_'+raw.replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'');
  if(AUDIO[k])return playFile(AUDIO[k]);
  var k2='w_'+raw.replace(/[^a-z'\- ]/g,'');
  if(AUDIO[k2])return playFile(AUDIO[k2]);
  var sk=clipKey(text);
  if(AUDIO[sk])return playFile(AUDIO[sk]);
  if(!window.speechSynthesis||!text)return false;
  try{
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(String(text).replace(/\s+/g,' ').trim());
    u.lang='en-US';u.rate=0.92;u.pitch=1;
    if(voice)u.voice=voice;
    window.speechSynthesis.speak(u);
    return true;
  }catch(e){return false}
}
function spkInline(text,label){
  var b=document.createElement('button');
  b.type='button';b.className='spkmini';b.setAttribute('aria-label',label||'השמע');
  b.innerHTML='🔊';
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();speak(text)});
  return b;
}
function spkBtn(label,getText){
  var b=document.createElement('button');
  b.type='button';b.className='spk';b.innerHTML=I('sound')+'<span>'+esc(stripSpk(label)||'השמע')+'</span>';
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();speak(typeof getText==='function'?getText():getText)});
  return b;
}
/* ---------- tap any English word to hear it ---------- */
function wordAtPoint(x,y){
  var r=null;
  try{
    if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);
    else if(document.caretPositionFromPoint){var pos=document.caretPositionFromPoint(x,y);if(pos)r={startContainer:pos.offsetNode,startOffset:pos.offset}}
  }catch(e){return ''}
  if(!r||!r.startContainer||r.startContainer.nodeType!==3)return '';
  var t=r.startContainer.textContent||'',o=r.startOffset||0,a=o,b=o;
  while(a>0&&/[A-Za-z'\-]/.test(t.charAt(a-1)))a--;
  while(b<t.length&&/[A-Za-z'\-]/.test(t.charAt(b)))b++;
  var w=t.slice(a,b);
  return (w.length>1&&/[A-Za-z]/.test(w))?w:'';
}
function wireWordTap(){
  if(document.documentElement.dataset.wtap)return;
  document.documentElement.dataset.wtap='1';
  document.addEventListener('click',function(e){
    var el=e.target;
    if(!el||!el.closest)return;
    if(el.closest('button,a,input,textarea,select,label,.spk,.spkmini'))return;
    var host=el.closest('.read,.key,.passage,.en,.why,.cex,.exs,.entry,.question');
    if(!host)return;
    var w=wordAtPoint(e.clientX,e.clientY);
    if(w)speak(w);
  });
}
function wireAudio(){
  var root=document.getElementById('main');if(!root)return;
  var targets=root.querySelectorAll('.ex>.en, .entry .w, .card .cw');
  Array.prototype.forEach.call(targets,function(el){
    if(el.dataset.spk)return;
    if(el.closest('button'))return;
    var host=el.closest('.passage');
    if(host&&host.querySelector('audio'))return;   /* the real player is already there */
    el.dataset.spk='1';
    var b=spkBtn('השמע',function(){return el.textContent.replace('🔊','')});
    if(el.closest('.passage')){el.parentNode.insertBefore(b,el.nextSibling);return}
    b.classList.add('ico');
    var ln=document.createElement('span');ln.className='line';el.parentNode.insertBefore(ln,el);ln.appendChild(b);ln.appendChild(el);
  });
  upgradePassages();
  var pv=root.querySelector('.passage');
  if(pv&&!pv.dataset.spk&&!hasPlayer(pv)){pv.dataset.spk='1';
    var pb=spkBtn('השמעת הקטע',function(){var e=pv.querySelector('.en');return e?e.textContent:''});
    pb.className='spk wide';
    pv.insertBefore(pb,pv.firstChild);
  }
}

/* ---------- router ---------- */
var trail=[],spots={};
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('scroll',function(){if(trail.length)spots[trail[trail.length-1]]=window.scrollY},{passive:true});
try{wireWordTap()}catch(e){}
function route(){
  /* כיוון המעבר, וחזרה למקום שבו היינו כשחוזרים אחורה */
  var here=location.hash.replace(/^#/,'')||'/',dir=0,back=false;
  if(trail.length&&trail[trail.length-1]!==here){
    back=trail.length>1&&trail[trail.length-2]===here;dir=back?-1:1;
  }
  if(back)trail.pop();else if(trail[trail.length-1]!==here)trail.push(here);
  var spot=back?(spots[here]||0):0;
  var hash=location.hash.replace(/^#/,'')||'/';
  var parts=hash.split('/').filter(function(x){return x!==''});
  try{
    if(parts.length===0){viewHome()}
    else if(parts[0]==='learn'){viewLearn()}
    else if(parts[0]==='unit'){viewUnit(parts[1])}
    else if(parts[0]==='lesson'){viewLesson(parts[1])}
    else if(parts[0]==='practice'){viewPractice()}
    else if(parts[0]==='exam'){if(parts[1])startExam(parts[1]);else viewExam()}
    else if(parts[0]==='vocab'){viewVocab()}
    else if(parts[0]==='swipe'){viewSwipe()}
    else if(parts[0]==='progress'){viewProgress()}
    else if(parts[0]==='about'){viewAbout()}
    else viewHome();
  }catch(err){
    main.innerHTML='<h1>משהו נשבר</h1><p class="lead">'+esc(err.message)+'</p><div class="pager"><a href="#/">חזרה להתחלה</a></div>';
    if(window.console)console.error(err);
  }
  if(parts[0]!=='exam'&&exam&&exam.timer)clearInterval(exam.timer);
  wireAudio();
  if(dir)window.scrollTo({top:spot,behavior:'instant'});
  owlFor();showMine();UI.enter(dir);
  if(dir)main.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);
document.addEventListener('DOMContentLoaded',function(){
  /* theme */
  var t=document.getElementById('theme'),mq=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)');
  function paint(v){
    document.documentElement.setAttribute('data-theme',v);
    t.innerHTML=I(v==='dark'?'sun':'moon');t.setAttribute('aria-label',v==='dark'?'מצב בהיר':'מצב כהה');
    var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',v==='dark'?'#1a1814':'#f0ede4');
  }
  function saved(){try{return localStorage.getItem('amirnet-theme')||''}catch(e){return ''}}
  function sync(){paint(saved()||(mq&&mq.matches?'dark':'light'))}
  sync();if(mq&&mq.addEventListener)mq.addEventListener('change',sync);
  t.addEventListener('click',function(){var v=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';try{localStorage.setItem('amirnet-theme',v)}catch(e){}paint(v)});
  route();
});

/* install prompt */
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e});
function wireInstall(){
  var b=document.getElementById('install');if(!b)return;
  var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
  if(standalone){b.hidden=true;return}
  b.addEventListener('click',function(){
    if(deferred){deferred.prompt();deferred=null;return}
    var ih=document.getElementById('ih');
    ih.hidden=false;
    ih.innerHTML='באייפון: פותחים את Safari, לוחצים על כפתור השיתוף (הריבוע עם החץ), וגוללים ל״הוסף למסך הבית״. במחשב: כפתור ההתקנה בסרגל הכתובת.';
  });
}
/* service worker */
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
