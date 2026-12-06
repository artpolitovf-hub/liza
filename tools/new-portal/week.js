/* ---------- открытки, вызов недели, квест недели (wk-) ---------- */
var WKS={c:{th:0,st:'🌟'},busy:0};
var WKTH=[['Праздник','linear-gradient(135deg,#ff2e6e,#ff8a3d)','🎉🎈✨'],['Небо','linear-gradient(160deg,#3d8bff,#7b3dff)','⭐🌙✨'],['Лето','linear-gradient(160deg,#ffd84d,#1fb36b)','🌻🦋☀️'],['Море','linear-gradient(160deg,#3ddcff,#3d8bff)','🐠🌊🐚'],['Сладости','linear-gradient(135deg,#ffb3d9,#c9a7ff)','🍭🧁🍬'],['Зима','linear-gradient(160deg,#dff3ff,#9cc9ff)','❄️⛄🎄'],['Лес','linear-gradient(160deg,#9be15d,#00b09b)','🌲🍄🦊'],['Космос','linear-gradient(160deg,#241a3d,#7b3dff)','🚀🪐🌟']];
var WKST=['🌟','❤️','🦄','🐱','🐶','🌈','🎁','🌸','🍰','🎨','🏆','😘','🤗','👑','🦋','🎵'];
var WKG=[['blocks','Блокопад','🧱','очков'],['2048','2048','🔢','очков'],['boxes','Ящики','📦','уровней']];
function wkOf(n){return /[гкхжшчщ]а$/.test(n)?n.slice(0,-1)+'и':crF(n,'ы')}
function wkStart(t){var d=new Date(t||Date.now());d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function wkKey(){var d=new Date(wkStart());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function wkNo(){var d=new Date(wkStart());return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/6048e5)}
function wkGame(){return WKG[wkNo()%WKG.length]}
function wkLeft(){var n=Math.ceil((wkStart()+6048e5-Date.now())/864e5);return n<=1?'последний день':'ещё '+n+' '+plural(n,'день','дня','дней')}
function wkThis(x){return +String(x.id).slice(0,13)>=wkStart()}
function wkRole(n){var m=(CR.mem||[]).find(function(z){return z.name===n});return m?m.role:''}
/* --- открытки --- */
function wkCardFace(c,t,from,big){var th=WKTH[c.th]||WKTH[0];
 return '<div class="wk-cf'+(big?' wk-big':'')+'" style="background:'+th[1]+'"><span class="wk-dec">'+th[2]+'</span><span class="wk-st">'+esc(c.st||'🌟')+'</span>'+(t?'<p>'+esc(t)+'</p>':'')+(from?'<small>от '+esc(wkOf(from))+'</small>':'')+'</div>'}
function wkCardMini(x){return '<button class="wk-mini" data-wkshow="'+x.id+'">'+wkCardFace(x.data.card,x.t,'',0)+'</button>'}
function wkModal(html){var m=document.getElementById('wkm');if(!m){m=document.createElement('div');m.id='wkm';m.className='lv-inv wk-m';document.body.appendChild(m);
  m.addEventListener('click',function(e){if(e.target===m){m.remove();return}var b=e.target.closest('button');if(b)wkClick(b.dataset)})}m.innerHTML='<div class="lv-invb wk-mb">'+html+'</div>';return m}
function wkCardEd(){var o=crOther(),c=WKS.c,i=document.getElementById('wkt'),t=i?i.value:(WKS.t||'');
 var m=wkModal('<b>💌 Открытка для '+esc(wkOf(o))+'</b><div id="wkprev">'+wkCardFace(c,t,crMe(),1)+'</div>'
  +'<div class="wk-row">'+WKTH.map(function(h,k){return '<button class="wk-th'+(c.th===k?' on':'')+'" style="background:'+h[1]+'" data-wkth="'+k+'" title="'+h[0]+'"></button>'}).join('')+'</div>'
  +'<div class="wk-row">'+WKST.map(function(s){return '<button class="wk-sti'+(c.st===s?' on':'')+'" data-wkst="'+s+'">'+s+'</button>'}).join('')+'</div>'
  +'<input id="wkt" maxlength="120" placeholder="Что написать? Например: «Ты лучшая!»" value="'+esc(t)+'">'
  +'<div class="du-gb"><button class="b1" data-wksend="1">Отправить</button><button class="b3" data-wkclose="1">Отмена</button></div>');
 var inp=document.getElementById('wkt');inp.oninput=function(){WKS.t=inp.value;document.getElementById('wkprev').innerHTML=wkCardFace(WKS.c,inp.value,crMe(),1)}}
function wkShow(id){var x=CR.feed.find(function(y){return y.id===id});if(!x||!x.data||!x.data.card)return;
 wkModal(wkCardFace(x.data.card,x.t,x.from,1)+'<div class="du-gb"><button class="b1" data-wkclose="1">'+(x.from===crMe()?'Закрыть':'Спасибо!')+'</button>'+(x.from!==crMe()?'<button class="b3" data-wknew="1">Ответить открыткой</button>':'')+'</div>');try{sfx.great()}catch(e){}}
/* --- вызов недели --- */
function wkRes(){var k=wkKey(),b={};CR.feed.forEach(function(x){if(x.k==='result'&&x.data&&x.data.wk===k&&x.data.g===wkGame()[0]){if(!(x.from in b)||x.data.s>b[x.from])b[x.from]=x.data.s}});return b}
function wkRows(lg){var b=wkRes();return Object.keys(b).filter(function(n){var r=wkRole(n);return n==='Лиза'||!lg||(lg==='fr'?r==='friend':r!=='friend')}).map(function(n){return {n:n,s:b[n]}}).sort(function(a,c){return c.s-a.s})}
function wkTable(lg,title){var R=wkRows(lg);return (title?'<small class="wk-lg">'+title+'</small>':'')+(R.length?'<ol class="wk-tb">'+R.map(function(r,i){return '<li class="'+(r.n===crMe()?'me':'')+'"><i>'+(['🥇','🥈','🥉'][i]||i+1)+'</i><b>'+esc(r.n)+'</b><em>'+r.s+'</em></li>'}).join('')+'</ol>':'<p class="cr-mute">Пока никто не сыграл. Будь первой!</p>')}
function wkChCard(){if(CR.off||!(CR.mem||[]).length)return '';var g=wkGame(),my=wkRes()[crMe()];
 var tb=FRM?wkTable(wkRole(crMe())==='friend'?'fr':'fam'):(crFriends().some(function(n){return wkRole(n)==='friend'})?wkTable('fam','Семья')+wkTable('fr','Подружки'):wkTable('fam'));
 return '<section class="cr-card wk-ch"><div class="cr-h"><b>🔥 Вызов недели</b><span class="cr-mute">'+wkLeft()+'</span></div><div class="wk-g"><span>'+g[2]+'</span><div><b>'+g[1]+'</b><small>Кто наберёт больше '+g[3]+' до воскресенья. Твой лучший: '+(my||'—')+'</small></div><button class="b1" data-wkplay="'+g[0]+'">Играть</button></div>'+tb+'</section>'}
addEventListener('message',function(e){var m=e.data;if(!m||!m.ar||e.origin!==location.origin||CR.off||!ONLINE||!(CR.mem||[]).length)return;var g=wkGame()[0];
 if(m.game!==g)return;var v=m.score!=null?+m.score:+(m.level||0);if(!v)return;var my=wkRes()[crMe()]||0;if(v<=my||WKS.busy>=v)return;WKS.busy=v;
 crPost('','result','',{wk:wkKey(),g:g,s:v}).then(function(){WKS.busy=0;try{toast2('Вызов недели: '+v+'!')}catch(_){}}).catch(function(){WKS.busy=0})});
/* --- квест недели на двоих --- */
var WKQ=[
 ['card','💌','Отправьте друг другу открытки',function(L,me,o){return L.some(function(x){return x.data&&x.data.card&&x.from===me})&&L.some(function(x){return x.data&&x.data.card&&x.from===o})},'wknew'],
 ['match','🏓','Сыграйте матч вдвоём',function(L){return L.some(function(x){return x.k==='match'})},'duel'],
 ['turn','🎨','Дорисуйте общий рисунок (2 хода)',function(L){return L.filter(function(x){return x.k==='turn'}).length>=2},''],
 ['chat','💬','Напишите друг другу 5 сообщений',function(L){return L.filter(function(x){return x.k==='msg'}).length>=5},''],
 ['ch','🏆','Бросьте вызов на рекорд',function(L){return L.some(function(x){return x.k==='challenge'})},''],
 ['week','🔥','Оба сыграйте в вызов недели',function(L,me,o){var b=wkRes();return !!(b[me]&&b[o])},'wkplay'],
 ['react','🌟','Наклейка на работу Лизы',function(L,me,o){var m=me==='Лиза'?o:me;return CR.feed.some(function(x){return x.k==='react'&&x.from===m&&wkThis(x)})},'']];
function wkQuest(){var n=wkNo(),out=[],i=0;while(out.length<4){var q=WKQ[(n*3+i*2)%WKQ.length];if(out.indexOf(q)<0)out.push(q);i++}return out}
function wkQuestCard(o){if(CR.off||!o)return '';var me=crMe(),L=CR.feed.filter(function(x){return wkThis(x)&&crPair(x,o)}),Q=wkQuest(),ok=Q.map(function(q){return q[3](L,me,o)}),n=ok.filter(Boolean).length,all=n===Q.length,fk='q:'+wkKey()+':'+o;
 if(all&&!FRM&&window.S&&S.done&&!S.done[fk]){S.done[fk]=1;try{addStar(10,'quest');save();setTimeout(function(){confetti();sfx.great();toast2('Квест недели пройден! +10 ⭐')},300)}catch(e){}}
 return '<section class="cr-card wk-q'+(all?' done':'')+'"><div class="cr-h"><b>🧭 Квест недели с '+esc(crF(o,'ой'))+'</b><span class="cr-mute">'+n+' из '+Q.length+(all?' · пройден! 🏅':' · '+wkLeft())+'</span></div><div class="wk-bar"><i style="width:'+Math.round(n/Q.length*100)+'%"></i></div>'
  +'<ul class="wk-ql">'+Q.map(function(q,k){var b=q[4]&&!ok[k]?(q[4]==='duel'?'<button class="b3" data-go="duel">Играть</button>':q[4]==='wknew'?'<button class="b3" data-wknew="1">Открытка</button>':'<button class="b3" data-wkplay="'+wkGame()[0]+'">Играть</button>'):'';return '<li class="'+(ok[k]?'ok':'')+'"><span>'+(ok[k]?'✅':q[1])+'</span><b>'+q[2]+'</b>'+b+'</li>'}).join('')+'</ul>'
  +(all?'<p class="wk-win">🏅 Вы отличная команда! Новый квест — в понедельник.</p>':'<p class="cr-mute">Всё считается само, когда вы делаете это вместе.</p>')+'</section>'}
function wkClick(d){
 if(d.wknew){WKS.t='';wkCardEd();return true}
 if(d.wkth!==undefined&&d.wkth!==''){WKS.c.th=+d.wkth;wkCardEd();return true}
 if(d.wkst){WKS.c.st=d.wkst;wkCardEd();return true}
 if(d.wkclose){var m=document.getElementById('wkm');if(m)m.remove();return true}
 if(d.wkshow){wkShow(d.wkshow);return true}
 if(d.wksend){var i=document.getElementById('wkt'),t=(i&&i.value||'').trim(),c={th:WKS.c.th,st:WKS.c.st},m=document.getElementById('wkm');if(m)m.remove();WKS.t='';
  crPost(crOther(),'msg',t,{card:c}).then(function(){try{sfx.great();toast2('Открытка отправлена!')}catch(_){}crRefresh()}).catch(function(){try{toast2('Не отправилось, попробуй ещё раз')}catch(_){}});return true}
 if(d.wkplay){AR.open=d.wkplay;view='arcade';render();scrollTo(0,0);return true}
 return false}
(function(){var _x=x2Click;x2Click=function(d){return wkClick(d)||_x(d)}})();
