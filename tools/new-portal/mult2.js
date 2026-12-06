/* ---------- Мультстудия 2.0: панель инструментов, дорожки сцены, секрет мультипликатора ---------- */
var MV2={tip:-1};
var MV2RAIL=[['bg','Фон','<rect x="5" y="7" width="30" height="24" rx="5" fill="#bfe9ff"/><path d="M5 26l9-9 7 7 5-4 9 8v3H5z" fill="#1fb36b"/><circle cx="27" cy="14" r="3.5" fill="#ffd84d"/>'],
 ['hero','Герои','<circle cx="20" cy="21" r="13" fill="#ffd84d"/><circle cx="15" cy="19" r="2" fill="#241a3d"/><circle cx="25" cy="19" r="2" fill="#241a3d"/><path d="M14 25q6 5 12 0" stroke="#241a3d" stroke-width="2.2" fill="none" stroke-linecap="round"/>'],
 ['move','Движение','<path d="M6 32Q10 10 20 20T34 8" stroke="#ff2e6e" stroke-width="3" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/><circle cx="6" cy="32" r="3.5" fill="#ff2e6e"/><circle cx="34" cy="8" r="3.5" fill="#ff2e6e"/>'],
 ['draw','Кисть','<path d="M8 32l14-14 4 4-14 14H8z" fill="#ff8a3d"/><path d="M24 16l6-6 4 4-6 6z" fill="#7b3dff"/>'],
 ['say','Слова','<path d="M6 8h28a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H16l-7 6v-6H6a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="#3d8bff"/><path d="M11 16h18M11 21h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>']];
var MV2TIPS=[['Сжатие и растяжение','Когда мячик падает, он сплющивается, а когда взлетает, вытягивается. Так он кажется живым. Попробуй сделать героя больше и меньше.','bounce — прыгать мячиком'],
 ['Сначала замах','Перед прыжком герой немного приседает. Зритель успевает понять, что сейчас будет. Поставь паузу перед большим движением.','jump — прыгать'],
 ['Медленно в начале и в конце','Настоящие предметы разгоняются и тормозят плавно. Путь пальцем рисуй медленно у краёв и быстрее в середине.','slow — медленно'],
 ['Одна сцена, одна мысль','В каждой сцене пусть происходит одно главное событие. Три сцены: начало, приключение, конец. Это уже история!','story — история'],
 ['Слова и движение вместе','Пусть герой говорит в тот момент, когда двигается. Поставь реплику на ту секунду, где начинается прыжок.','talk — говорить'],
 ['Крупный и мелкий план','Важного героя сделай большим, а далёкого маленьким. Так в мультике появляется глубина.','big — большой, small — маленький']];
var MV2SAY=['Hello!','I can jump!','Look at me!','Good morning!','Let’s go!','Thank you!','I am happy!','Good night!'];
function mv2Rail(P){return MV2RAIL.map(function(r){return '<button class="'+(P===r[0]?'on':'')+'" data-mpanel="'+r[0]+'"><svg viewBox="0 0 40 40" aria-hidden="true">'+r[2]+'</svg><span>'+r[1]+'</span></button>'}).join('')}
function mv2Head(P){var r=MV2RAIL.find(function(x){return x[0]===P})||MV2RAIL[0];
 return '<div class="mv2-ph"><svg viewBox="0 0 40 40" aria-hidden="true">'+r[2]+'</svg><b>'+r[1]+'</b></div>'+(P==='say'?'<div class="mv2-en"><small>Скажи по-английски</small><div>'+MV2SAY.map(function(w){return '<button data-mv2say="'+esc(w)+'">'+esc(w)+'</button>'}).join('')+'</div></div>':'')}
function mv2Tracks(){var sc=mSc();if(!sc)return '';var dur=sc.dur||6,mus=(MMUS.find(function(m){return m[0]===MV.mus})||['','Тишина'])[1];
 var rows=sc.a.map(function(a,i){var an=(MANIM.find(function(m){return m[0]===a.anim})||['','Стоит',''])[1],p=a.say?Math.min(92,Math.max(0,(a.sayAt||0)/dur*100)):0;
  return '<button class="mv2-tr'+(MV.sel===i?' on':'')+'" data-mv2sel="'+i+'"><span class="mv2-who">'+(a.e?esc(a.e):'<i class="mv2-pic"></i>')+'</span><span class="mv2-line"><i class="mv2-bar">'+an+'</i>'+(a.say?'<i class="mv2-say" style="left:'+p+'%">'+esc(String(a.say).slice(0,22))+'</i>':'')+'</span></button>'}).join('');
 var ticks='';for(var t=0;t<=dur;t+=2)ticks+='<span style="left:'+(t/dur*100)+'%">'+t+' с</span>';
 return '<div class="mv2-tl"><div class="mv2-tlh"><b>Дорожки сцены '+(MV.cur+1)+'</b><small>'+dur+' секунд · нажми на героя, чтобы его настроить</small></div><div class="mv2-ticks"><span class="mv2-who"></span><span class="mv2-line">'+ticks+'</span></div>'
 +(rows||'<p class="mv2-empty">Добавь героев во вкладке «Герои», и здесь появятся их дорожки.</p>')
 +'<div class="mv2-tr mv2-mus"><span class="mv2-who">♪</span><span class="mv2-line"><i class="mv2-bar">Музыка: '+esc(mus)+'</i></span></div></div>'}
function mv2Secret(){var n=MV2TIPS.length,i=MV2.tip<0?Math.abs([...today].reduce(function(a,c){return a+c.charCodeAt(0)},0))%n:MV2.tip%n,t=MV2TIPS[i];
 return '<div class="mv2-sec"><span class="mv2-sg">'+GFACE(48)+'</span><div><small>Секрет мультипликатора</small><b>'+t[0]+'</b><p>'+t[1]+'</p><em>'+t[2]+'</em></div><button class="chip" data-mv2tip>Ещё секрет</button></div>'}
function mv2Click(d){if(view!=='studio'||MV.tab!=='mult')return false;
 if(d.mv2tip!==undefined){var n=MV2TIPS.length;MV2.tip=(MV2.tip<0?Math.abs([...today].reduce(function(a,c){return a+c.charCodeAt(0)},0))%n:MV2.tip)+1;render();return true}
 if(d.mv2sel!==undefined){MV.sel=+d.mv2sel;if(MV.panel!=='move'&&MV.panel!=='say')MV.panel='move';render();return true}
 if(d.mv2say){var s=MV.sel!=null&&mSc().a[MV.sel];if(!s){try{toast2('Сначала выбери героя на сцене или в дорожках')}catch(e){}return true}var inp=document.getElementById('msay');if(inp){inp.value=(inp.value?inp.value+' ':'')+d.mv2say;inp.focus()}return true}
 return false}
var _x2m=x2Click;x2Click=function(d){return mv2Click(d)||_x2m(d)};
