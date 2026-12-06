/* ---------- открытки, вызов недели, квест недели (wk-) ---------- */
var WKS={c:{th:0,st:'🌟'},busy:0};
var WKTH=[['Праздник','linear-gradient(135deg,#ff2e6e,#ff8a3d)','🎉🎈✨'],['Небо','linear-gradient(160deg,#3d8bff,#7b3dff)','⭐🌙✨'],['Лето','linear-gradient(160deg,#ffd84d,#1fb36b)','🌻🦋☀️'],['Море','linear-gradient(160deg,#3ddcff,#3d8bff)','🐠🌊🐚'],['Сладости','linear-gradient(135deg,#ffb3d9,#c9a7ff)','🍭🧁🍬'],['Зима','linear-gradient(160deg,#dff3ff,#9cc9ff)','❄️⛄🎄'],['Лес','linear-gradient(160deg,#9be15d,#00b09b)','🌲🍄🦊'],['Космос','linear-gradient(160deg,#241a3d,#7b3dff)','🚀🪐🌟']];
var WKST=['🌟','❤️','🦄','🐱','🐶','🌈','🎁','🌸','🍰','🎨','🏆','😘','🤗','👑','🦋','🎵'];
var WKG=[['blocks','Блокопад','🧱','очков'],['2048','2048','🔢','очков'],['boxes','Ящики','📦','уровней']];
function wkFem(n){n=String(n||'');return !/^(Папа|Пап|Дедушка|Деда|Дед|Дядя|Дядюшка)/i.test(n)&&/[ая]$/.test(n)&&!/(Илья|Никита|Саша|Миша|Женя|Ваня|Петя|Дима|Лёша|Коля|Вова)$/.test(n)}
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
 return '<div class="wk-cf'+(big?' wk-big':'')+(c.ph?' wk-ph':'')+'" style="background:'+(c.ph?'linear-gradient(transparent 45%,rgba(0,0,0,.55)),url('+c.ph+') center/cover,':'')+th[1]+'"><span class="wk-dec">'+th[2]+'</span><span class="wk-st">'+esc(c.st||'🌟')+'</span>'+(t?'<p>'+esc(t)+'</p>':'')+(from?'<small>от '+esc(wkOf(from))+'</small>':'')+'</div>'}
function wkCardMini(x){return '<button class="wk-mini" data-wkshow="'+x.id+'">'+wkCardFace(x.data.card,x.t,'',0)+'</button>'}
function wkModal(html){var m=document.getElementById('wkm');if(!m){m=document.createElement('div');m.id='wkm';m.className='lv-inv wk-m';document.body.appendChild(m);
  m.addEventListener('click',function(e){if(e.target===m){m.remove();return}var b=e.target.closest('button');if(b)x2Click(b.dataset)})}m.innerHTML='<div class="lv-invb wk-mb">'+html+'</div>';return m}
function wkCardEd(){var o=crOther(),c=WKS.c,i=document.getElementById('wkt'),t=i?i.value:(WKS.t||'');
 var m=wkModal('<b>💌 Открытка для '+esc(wkOf(o))+'</b><div id="wkprev">'+wkCardFace(c,t,crMe(),1)+'</div>'
  +'<div class="wk-row">'+WKTH.map(function(h,k){return '<button class="wk-th'+(c.th===k?' on':'')+'" style="background:'+h[1]+'" data-wkth="'+k+'" title="'+h[0]+'"></button>'}).join('')+'</div>'
  +'<div class="wk-row">'+WKST.map(function(s){return '<button class="wk-sti'+(c.st===s?' on':'')+'" data-wkst="'+s+'">'+s+'</button>'}).join('')+'</div>'
  +'<div class="wk-row"><button class="b3" data-wkcph="1">📷 '+(c.ph?'Другое фото':'Добавить фото')+'</button>'+(c.ph?'<button class="b3" data-wkcphx="1">Убрать фото</button>':'')+'</div>'+'<input id="wkt" maxlength="120" placeholder="Что написать? Например: «Ты лучшая!»" value="'+esc(t)+'">'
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
 if(d.wkcph){var i0=document.getElementById('wkt');WKS.t=i0?i0.value:WKS.t;wkCardPhoto();return true}
 if(d.wkcphx){WKS.c.ph=null;var i1=document.getElementById('wkt');WKS.t=i1?i1.value:WKS.t;wkCardEd();return true}
 if(d.wkclose){var m=document.getElementById('wkm');if(m)m.remove();return true}
 if(d.wkshow){wkShow(d.wkshow);return true}
 if(d.wksend){var i=document.getElementById('wkt'),t=(i&&i.value||'').trim(),c={th:WKS.c.th,st:WKS.c.st};if(WKS.c.ph)c.ph=WKS.c.ph;WKS.c.ph=null,m=document.getElementById('wkm');if(m)m.remove();WKS.t='';
  crPost(crOther(),'msg',t,{card:c}).then(function(){try{sfx.great();toast2('Открытка отправлена!')}catch(_){}crRefresh()}).catch(function(){try{toast2('Не отправилось, попробуй ещё раз')}catch(_){}});return true}
 if(d.wkplay){AR.open=d.wkplay;view='arcade';render();scrollTo(0,0);return true}
 return false}
(function(){var _x=x2Click;x2Click=function(d){return wkClick(d)||_x(d)}})();
/* --- мультик по очереди: каждый добавляет кадр, смотрим вместе --- */
WKS.col='#241a3d';WKS.sz=5;WKS.fb='';WKS.play=0;
function wkFrames(o){var L=CR.feed.filter(function(x){return x.k==='turn'&&x.data&&x.data.fb&&crPair(x,o)}),cur=WKS.fbNew&&WKS.fbFor===o?WKS.fbNew:(L.length?L[L.length-1].data.fb:'');return {id:cur,F:L.filter(function(x){return x.data.fb===cur})}}
function wkFlip(o){if(CR.off||!o)return '';var r=wkFrames(o),F=r.F,last=F[F.length-1];
 var who=!F.length?'Нарисуй первый кадр, а '+esc(o)+' нарисует следующий. Чуть-чуть меняй картинку, и она оживёт!':last.from===crMe()?'Ждём кадр от '+esc(wkOf(o))+'. Можно добавить ещё свой.':esc(last.from)+(wkFem(last.from)?' добавила':' добавил')+' кадр, твоя очередь!';
 return '<section class="cr-card wk-fb"><div class="cr-h"><b>🎬 Мультик по очереди</b><span class="cr-mute">'+(F.length?F.length+' '+plural(F.length,'кадр','кадра','кадров'):'новый мультик')+'</span></div><p class="cr-who">'+who+'</p>'
  +(F.length?'<div class="wk-fbp"><canvas id="wkfp" width="480" height="300"></canvas><div class="wk-strip">'+F.map(function(x,i){return '<img src="'+x.data.img+'" alt="кадр '+(i+1)+'" title="'+esc(x.from)+'">'}).join('')+'</div><div class="du-gb"><button class="b2" data-wkplay2="1">'+(WKS.play?'⏸ Стоп':'▶ Смотреть мультик')+'</button>'+(F.length>=2?(FRM?'<small class="cr-mute">Лиза может сохранить мультик к себе</small>':'<button class="b3" data-wkfbsave="1">💾 В мои мультики</button>'):'')+'</div></div>':'')
  +'<div class="wk-fbe"><img id="wkon" alt="">'+'<canvas id="wkfc" width="480" height="300"></canvas></div>'
  +'<div class="cr-tools">'+['#241a3d','#ff2e6e','#ff8a3d','#ffd84d','#1fb36b','#3d8bff','#7b3dff','#ffffff'].map(function(c){return '<button class="cr-col'+(WKS.col===c?' on':'')+'" style="--c:'+c+'" data-wkcol="'+c+'" aria-label="Цвет"></button>'}).join('')
  +'<button class="cr-sz'+(WKS.sz===5?' on':'')+'" data-wksz="5">тонко</button><button class="cr-sz'+(WKS.sz===14?' on':'')+'" data-wksz="14">толсто</button><span class="cr-sp"></span>'
  +(last?'<button class="b3" data-wkcopy="1">Взять прошлый кадр</button>':'')+'<button class="b3" data-wkclr="1">Очистить</button>'+(F.length?'<button class="b3" data-wkfbnew="1">Новый мультик</button>':'')
  +'<button class="b1" data-wkadd="1"'+(F.length>=24?' disabled':'')+'>Добавить кадр →</button></div></section>'}
function wkFlipBind(){var cv=document.getElementById('wkfc');if(!cv)return;var o=crOther(),r=wkFrames(o),last=r.F[r.F.length-1],x=cv.getContext('2d');
 var on=document.getElementById('wkon');if(last){on.src=last.data.img;on.style.display=''}else on.style.display='none';
 if(WKS.draft&&WKS.draftFor===o)x.drawImage(WKS.draft,0,0);
 var dn=0,lx=0,ly=0;function p(e){var b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*480,(e.clientY-b.top)/b.height*300]}
 cv.onpointerdown=function(e){dn=1;var q=p(e);lx=q[0];ly=q[1];try{cv.setPointerCapture(e.pointerId)}catch(_){}x.globalCompositeOperation=WKS.col==='#ffffff'?'destination-out':'source-over';x.fillStyle=WKS.col;x.beginPath();x.arc(lx,ly,WKS.sz/2,0,7);x.fill();e.preventDefault()};
 cv.onpointermove=function(e){if(!dn)return;var q=p(e);x.strokeStyle=WKS.col;x.lineWidth=WKS.sz;x.lineCap='round';x.beginPath();x.moveTo(lx,ly);x.lineTo(q[0],q[1]);x.stroke();lx=q[0];ly=q[1]};
 cv.onpointerup=cv.onpointercancel=function(){if(dn){dn=0;x.globalCompositeOperation='source-over';var im=new Image();im.src=cv.toDataURL('image/png');WKS.draft=im;WKS.draftFor=o}};
 wkPlayer()}
function wkPlayer(){clearInterval(WKS.pt);var c=document.getElementById('wkfp');if(!c)return;var o=crOther(),F=wkFrames(o).F,x=c.getContext('2d'),I=F.map(function(f){var im=new Image();im.src=f.data.img;return im}),i=F.length-1;
 function show(k){var im=I[k];if(!im)return;if(im.complete)x.drawImage(im,0,0,480,300);else im.onload=function(){x.drawImage(im,0,0,480,300)}}
 show(i);if(WKS.play)WKS.pt=setInterval(function(){if(!document.getElementById('wkfp')){clearInterval(WKS.pt);WKS.play=0;return}i=(i+1)%I.length;show(i)},250)}
function wkFlipClick(d){
 if(d.wkcol){WKS.col=d.wkcol;document.querySelectorAll('[data-wkcol]').forEach(function(b){b.classList.toggle('on',b.dataset.wkcol===d.wkcol)});return true}
 if(d.wksz){WKS.sz=+d.wksz;document.querySelectorAll('[data-wksz]').forEach(function(b){b.classList.toggle('on',b.dataset.wksz===d.wksz)});return true}
 if(d.wkplay2){WKS.play=!WKS.play;var b=document.querySelector('[data-wkplay2]');if(b)b.textContent=WKS.play?'⏸ Стоп':'▶ Смотреть мультик';wkPlayer();return true}
 if(d.wkclr){WKS.draft=null;var cv=document.getElementById('wkfc');if(cv)cv.getContext('2d').clearRect(0,0,480,300);return true}
 if(d.wkcopy){var F=wkFrames(crOther()).F,l=F[F.length-1];if(!l)return true;var im=new Image();im.onload=function(){var cv=document.getElementById('wkfc');if(!cv)return;var x=cv.getContext('2d');x.clearRect(0,0,480,300);x.drawImage(im,0,0,480,300);var d2=new Image();d2.src=cv.toDataURL('image/png');WKS.draft=d2;WKS.draftFor=crOther()};im.src=l.data.img;return true}
 if(d.wkfbsave){var o2=crOther(),F2=wkFrames(o2).F;if(F2.length<2||!ONLINE)return true;var fps=4,ti='Мультик с '+crF(o2,'ой'),sc={bg:'stage',fx:'none',dur:Math.max(3,Math.min(20,F2.length/fps*2)),a:[],vf:F2.map(function(f){return f.data.img}),fps:fps};
  var th=F2[F2.length-1].data.img;try{toast2('Сохраняю…')}catch(_){}
  gs('movieSave','',ti,JSON.stringify({title:ti,mus:'fun',sc:[sc]}),th.length<48000?th:'').then(function(){try{GL.list=null}catch(_){}try{sfx.great();toast2('Мультик сохранён в «Мои работы»!')}catch(_){}}).catch(function(){try{toast2('Не сохранилось, попробуй ещё раз')}catch(_){}});return true}
 if(d.wkfbnew){WKS.fbNew='m'+Date.now();WKS.fbFor=crOther();WKS.draft=null;WKS.play=0;render();return true}
 if(d.wkadd){var cv2=document.getElementById('wkfc');if(!cv2)return true;var o=crOther(),r=wkFrames(o),t=document.createElement('canvas');t.width=480;t.height=300;var tx=t.getContext('2d');tx.fillStyle='#fff';tx.fillRect(0,0,480,300);tx.drawImage(cv2,0,0);
  var u=t.toDataURL('image/jpeg',.6);if(u.length>44000)u=t.toDataURL('image/jpeg',.35);var id=r.id||('m'+Date.now());
  crPost(o,'turn','',{fb:id,img:u,n:r.F.length+1}).then(function(){WKS.fbNew='';WKS.draft=null;try{sfx.ok();toast2('Кадр добавлен!')}catch(_){}crRefresh()}).catch(function(){try{toast2('Не отправилось, попробуй ещё раз')}catch(_){}});return true}
 return false}
(function(){var _x=x2Click;x2Click=function(d){return wkFlipClick(d)||_x(d)}})();
/* --- игры друг для друга: Лиза отправляет игру из Студии, круг играет, рекорды возвращаются --- */
WKS.gp=null;
function wkGames(o){return CR.feed.filter(function(x){return x.k==='msg'&&x.data&&x.data.game&&(!o||crPair(x,o))})}
function wkGRes(gid){var b={};CR.feed.forEach(function(x){if(x.k==='result'&&x.data&&x.data.gid===gid){var lo=x.data.low;if(!(x.from in b)||(lo?x.data.s<b[x.from]:x.data.s>b[x.from]))b[x.from]=x.data.s}});return b}
function wkGLine(x){var g=x.data.game,b=wkGRes(g.gid),ks=Object.keys(b),lo=g.cfg.type==='maze';ks.sort(function(a,c){return lo?b[a]-b[c]:b[c]-b[a]});
 return ks.length?ks.slice(0,3).map(function(n,i){return (['🥇','🥈','🥉'][i])+' '+esc(n)+' '+b[n]+(lo?' сек':'')}).join(' · '):'рекордов пока нет'}
function wkGameMini(x){var g=x.data.game;return '<div class="wk-gm"><span>'+esc(g.cfg.hero||'🎮')+'</span><div><b>'+esc(g.cfg.n||'Игра')+'</b><small>'+wkGLine(x)+'</small></div><button class="b1" data-wkgp="'+x.id+'">Играть</button></div>'}
function wkGShelf(o){if(CR.off||!o)return '';var L=wkGames(o).slice(-6).reverse(),mine=S.games||[];
 return '<section class="cr-card wk-gs"><div class="cr-h"><b>🎮 Игры друг для друга</b><span class="cr-mute">сделай игру в Студии и отправь '+esc(crF(o,'е'))+'</span></div>'
  +(L.length?L.map(wkGameMini).join(''):'')
  +((mine.length?'<div class="wk-gsend">'+mine.map(function(g,i){return '<button class="b3" data-wkgsend="'+i+'">'+esc(g.hero||'⭐')+' '+esc(g.n||'Моя игра')+' →</button>'}).join('')+'</div>':'<p class="cr-mute">Пока нет своих игр. <button class="b3" data-wkgmake="1">Сделать игру</button></p>'))+'</section>'}
function wkGPlay(id){var x=CR.feed.find(function(y){return y.id===id});if(!x)return;if(FRM){try{if(GL.list===null)GL.list=[]}catch(_){}}var g=x.data.game;WKS.gp={id:id,gid:g.gid,from:x.from,cfg:g.cfg,back:view,best:null};
 GM.cfg=JSON.parse(JSON.stringify(g.cfg));GM.g=null;GM.msg='';GM.play=0;MV.tab='games';view='studio';render();scrollTo(0,0);wkGWatch()}
function wkGWatch(){clearInterval(WKS.gw);var was=0;WKS.gw=setInterval(function(){if(!WKS.gp||view!=='studio'){clearInterval(WKS.gw);return}
 if(GM.play)was=1;else if(was){was=0;var c=WKS.gp.cfg,t=c.type||'catch',s=null;if(t==='maze'){if(/^Ура/.test(GM.msg||''))s=Math.max(1,Math.round(GM.t))}else s=GM.score;
  if(s!=null&&(t==='maze'||s>0)){var me=crMe(),b=wkGRes(WKS.gp.gid)[me],lo=t==='maze';if(b==null||(lo?s<b:s>b)){var to=WKS.gp.from===me?'':WKS.gp.from;crPost(to||crOther(),'result','',{gid:WKS.gp.gid,s:s,low:lo?1:0}).then(function(){try{toast2('Новый рекорд: '+s+(lo?' сек':'')+'!')}catch(_){}}).catch(function(){})}}}},300)}
function wkGuestView(){var c=GM.cfg,x=CR.feed.find(function(y){return y.id===WKS.gp.id});c.type=c.type||'catch';
 var stat=GM.play?(c.type==='quiz'?'Отвечай на вопросы!':c.type==='maze'?'Жизни: <span id="glf">'+'❤️'.repeat(GM.life)+'</span>':'Очки: <span id="gsc">'+GM.score+'</span> · Жизни: <span id="glf">'+'❤️'.repeat(GM.life)+'</span>'):(GM.msg?esc(GM.msg):'');
 return '<div class="gm2 wk-gp"><div class="gm2-bar"><div><h1>'+esc(c.hero||'🎮')+' '+esc(c.n||'Игра')+'</h1><small>Игру сделал'+(x&&wkFem(x.from)?'а':'')+' '+esc(x?x.from:'')+'. '+(x?'Рекорды: '+wkGLine(x):'')+'</small></div><span class="sp"></span><button class="chip" data-wkgpx="1">← Назад</button></div>'
  +'<div class="gm2-mid"><div class="gm2-cv" id="gm2cv"><canvas id="gcv" width="'+MW+'" height="'+MH+'"></canvas><div class="gm2-q" id="gm2q"'+(GM2.q?'':' hidden')+'>'+gm2QHtml()+'</div></div>'
  +'<div class="gm2-ctl">'+(GM.play?'<button class="go" data-gstop>Стоп</button>':'<button class="go" data-gplay>Играть</button>')+'<b class="gsc">'+stat+'</b></div>'
  +(c.type==='maze'&&GM.play?'<div class="gpad"><button data-gmv="-1:0">▲</button><div><button data-gmv="0:-1">◀</button><button data-gmv="1:0">▼</button><button data-gmv="0:1">▶</button></div></div>':'')
  +'<p class="gm2-hint">'+({catch:'Води героя пальцем или стрелками.',maze:'Нажимай на соседние клетки или стрелки.',jump:'Нажми на поле или пробел, чтобы прыгнуть.',quiz:'Нажимай на ответ.'})[c.type]+'</p></div></div>'}
function wkGClick(d){
 if(d.wkgp){wkGPlay(d.wkgp);return true}
 if(d.wkgpx){var b=WKS.gp?WKS.gp.back:'';WKS.gp=null;GM.play=0;clearInterval(WKS.gw);view=b||(FRM?'friend':'circle');render();scrollTo(0,0);return true}
 if(d.wkgmake){view='studio';MV.tab='games';render();scrollTo(0,0);return true}
 if(d.wkgsend!==undefined&&d.wkgsend!==''){var g=(S.games||[])[+d.wkgsend];if(!g)return true;var cfg=JSON.parse(JSON.stringify(g)),o=crOther();if(JSON.stringify(cfg).length>40000){delete cfg.heroArt}
  crPost(o,'msg','',{game:{gid:'g'+Date.now(),cfg:cfg}}).then(function(){try{sfx.great();toast2('Игра отправлена '+crF(o,'е')+'!')}catch(_){}crRefresh()}).catch(function(){try{toast2('Не отправилось, попробуй ещё раз')}catch(_){}});return true}
 if(d.go&&WKS.gp){WKS.gp=null;clearInterval(WKS.gw)}
 return false}
(function(){var _x=x2Click;x2Click=function(d){return wkGClick(d)||_x(d)}})();
/* --- фото из альбома Лизы везде: общий выбор фото --- */
function wkAlbumEnsure(){try{if(typeof AL!=='undefined'&&AL.list==null&&ONLINE&&!AL.ld&&(!FRM||wkRole(FR.name)==='parent')){AL.ld=1;alLoad()}}catch(e){}}
(function chk(){setTimeout(function(){if(window.LZ_READY||FRM)wkAlbumEnsure();if(typeof AL==='undefined'||AL.list==null)chk()},4000)})();
function wkPhotos(){return (typeof AL!=='undefined'&&AL.list||[]).filter(function(it){return it.kind!=='video'&&it.thumb})}
function wkAlbumPick(cb,dev){WKS.pkcb=cb;WKS.pkdev=dev||null;WKS.pkal=WKS.pkal||'';wkAlbumEnsure();wkPickDraw()}
function wkPickDraw(){var P=wkPhotos(),als={};P.forEach(function(it){if(it.album)als[it.album]=1});var L=P.filter(function(it){return !WKS.pkal||it.album===WKS.pkal});
 wkModal('<b>📷 Выбери фото</b><div class="wk-row">'+['',].concat(Object.keys(als)).map(function(a){return '<button class="wk-chip'+(WKS.pkal===a?' on':'')+'" data-wkpkal="'+esc(a)+'">'+(a?esc(a):'Все')+'</button>'}).join('')+'</div>'
  +(L.length?'<div class="wk-pkg">'+L.slice(0,60).map(function(it){return '<button data-wkpk="'+esc(it.id)+'"><img src="'+it.thumb+'" alt=""></button>'}).join('')+'</div>':'<p class="cr-mute">'+(typeof AL!=='undefined'&&AL.list==null?'Загружаю альбом…':'В альбоме пока нет фото')+'</p>')
  +'<div class="du-gb">'+(WKS.pkdev?'<button class="b2" data-wkpkdev="1">📱 С устройства</button>':'')+'<button class="b3" data-wkclose="1">Отмена</button></div>');
 if(typeof AL!=='undefined'&&AL.list==null)setTimeout(function(){if(document.getElementById('wkm')&&WKS.pkcb)wkPickDraw()},2500)}
function wkShrink(data,max,q){return new Promise(function(ok,no){var im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',q||.72))};im.onerror=no;im.src=data})}
function wkPickClick(d){
 if(d.wkpick){var key=d.wkpick;wkAlbumPick(function(it){var o={};o[key]=String(it.id);x2Click(o)});return true}
 if(d.wkpkal!==undefined&&d.wkpkal!==null&&'wkpkal' in d){WKS.pkal=d.wkpkal;wkPickDraw();return true}
 if(d.wkpk){var it=wkPhotos().find(function(x){return String(x.id)===d.wkpk}),cb=WKS.pkcb,m=document.getElementById('wkm');if(m)m.remove();WKS.pkcb=null;if(it&&cb)cb(it);return true}
 if(d.wkpkdev){var cb2=WKS.pkdev,m2=document.getElementById('wkm');if(m2)m2.remove();WKS.pkcb=null;if(cb2)cb2();return true}
 return false}
/* фото в открытке */
function wkCardPhoto(){wkAlbumPick(function(it){try{toast2('Загружаю фото…')}catch(_){}alGet(it).then(function(d){return wkShrink(d,380,.7)}).then(function(u){WKS.c.ph=u;wkCardEd()}).catch(function(){try{toast2('Фото не загрузилось')}catch(_){}wkCardEd()})},function(){
 var f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=function(){var x=f.files&&f.files[0];if(!x){wkCardEd();return}var r=new FileReader();r.onload=function(){wkShrink(r.result,380,.7).then(function(u){WKS.c.ph=u;wkCardEd()}).catch(function(){wkCardEd()})};r.readAsDataURL(x)};f.click()})}
/* фото в живом рисунке: альбом или устройство */
(function(){if(typeof lvPickPhoto!=='function')return;var _lp=lvPickPhoto;lvPickPhoto=function(){if(!wkPhotos().length||(FRM&&wkRole(FR.name)!=='parent'))return _lp();
 wkAlbumPick(function(it){try{toast2('Загружаю фото…')}catch(_){}alGet(it).then(function(d){return wkShrink(d,420,.72)}).then(function(u){LV.photo=u;LV.stamp='';lvPhotoBtn();try{toast2('Теперь нажми на рисунок, куда поставить фото')}catch(_){}}).catch(function(){})},function(){_lp()})}})();
/* родители присылают фото в альбом Лизы */
(function(){if(typeof alUpload!=='function')return;var _au=alUpload;alUpload=function(files){var n=files&&files.length||0,al=['all','fav','video'].indexOf(AL.f)>=0?'':AL.f;
 return Promise.resolve(_au(files)).then(function(){if(window.FRM&&n&&!CR.off){var me=crMe();crPost('Лиза','msg',(n>1?'📷 Прислал'+(wkFem(me)?'а':'')+' тебе '+n+' фото':'📷 Прислал'+(wkFem(me)?'а':'')+' тебе фото')+(al?' в альбом «'+al+'»':'')+'. Посмотри в «Мои фото»!').catch(function(){})}})}})();
(function(){var _x=x2Click;x2Click=function(d){return wkPickClick(d)||_x(d)}})();
/* индикатор: сохраняется ли прогресс Лизы на сервере */
function lzSync(){if(window.FRM)return '';var t=window.LZ_SAVED,why=!ONLINE?'нет связи с сервером':!window.P_USER?'вход без кода Лизы — прогресс только в этом браузере':!window.LZ_READY?'загружаюсь…':window.LZ_SERR?'сервер не принял: '+esc(window.LZ_SERR).slice(0,80):'';
 var ok=!why;return '<div class="lz-sync'+(ok?' ok':' bad')+'" id="lzsync">'+(ok?'☁️ Прогресс сохраняется на сервере'+(t?' · последний раз в '+new Date(t).toTimeString().slice(0,5):''):'⚠️ '+why)+'</div>'}
