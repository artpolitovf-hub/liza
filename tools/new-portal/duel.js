/* ---------- «Вместе»: игры вдвоём, чемпионаты (view 'duel', префикс du-) ---------- */
var DU={g:null,opp:null,ser:2,lvl:1,fora:null,tab:'fam',add:0,run:null,raf:0,tm:[]};
var DUG=[
 {id:'pong',ic:'🏓',t:'Пинг-понг',s:'Отбивай мяч, кто первый забьёт 5',bg:'#3d8bff',h:'Левая ракетка — Лиза: тяни пальцем по левой половине или клавиши W и S. Правая — соперник: правая половина или стрелки ↑ ↓.'},
 {id:'math',ic:'🧮',t:'Дуэль счёта',s:'Кто быстрее решит, 7 верных',bg:'#7b3dff',h:'Каждый отвечает на своей половине экрана. Ошибся — пропускаешь секунду. На клавиатуре: Лиза 1 2 3, соперник 8 9 0.'},
 {id:'react',ic:'⚡',t:'Реакция',s:'Жми на зелёный первой',bg:'#1fb36b',h:'Ждите, пока круг станет зелёным, и жмите на свою половину. Нажал раньше — очко сопернику. Клавиши: Лиза A, соперник L.'},
 {id:'five',ic:'⭕',t:'5 в ряд',s:'Поставь пять значков в линию',bg:'#ff2e6e',h:'Ходите по очереди. Кто первым поставит 5 своих значков в ряд (прямо или наискосок), тот выиграл.'}];
var DUL={fam:'Семейный чемпионат',fr:'Чемпионат подружек'};
var DUGN={n:'Джинн',e:'🧞',lg:'',bot:1};
function duX(){if(!S.duel)S.duel={pl:window.FRM?[{n:FR.name,e:'🙂',lg:duMyLg()}]:[{n:'Папа',e:'👨',lg:'fam'},{n:'Вика',e:'👩',lg:'fam'}],res:[],best:{}};return S.duel}
function duMe(){return window.FRM?FR.name:'Лиза'}
function duMyLg(){var m=(CR.mem||[]).find(function(x){return x.name===FR.name});return m&&m.role!=='friend'?'fam':'fr'}
function duPl(n){if(n==='Лиза')return {n:'Лиза',e:'👧',lg:'*'};if(window.FRM&&n===FR.name)return {n:n,e:'🙂',lg:duMyLg()};if(n==='Джинн')return DUGN;return duX().pl.find(function(p){return p.n===n})||{n:n,e:'🙂',lg:'fam'}}
function duMonth(){return today.slice(0,7)}
function duWeek(){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
/* таблица лиги: очки за матчи сезона (месяц), победа +3, ничья +1, участие +1 */
function duTable(lg,since){var X=duX(),T={};
 function row(n){return T[n]||(T[n]={n:n,m:0,w:0,p:0})}
 row('Лиза');X.pl.filter(function(p){return p.lg===lg}).forEach(function(p){row(p.n)});
 duAll().forEach(function(r){if(r.lg!==lg)return;if(since?r.t<since:r.d.slice(0,7)!==duMonth())return;
  [[r.a,r.w===0],[r.b,r.w===1]].forEach(function(z){var o=row(z[0]);o.m++;o.p+=1+(z[1]?3:r.w===-1?1:0);if(z[1])o.w++})});
 return Object.keys(T).map(function(k){return T[k]}).sort(function(a,b){return b.p-a.p||b.w-a.w||a.m-b.m})}
function duAll(){var X=duX(),L=X.res.slice(),T={};L.forEach(function(r){T[r.t]=1});(CR.feed||[]).forEach(function(x){if(x.k==='match'&&x.data&&!T[x.data.t]){T[x.data.t]=1;L.push(x.data)}});return L}
function duLeader(lg){var t=duTable(lg,duWeek());return t[0]&&t[0].p>0?t[0]:null}
function duAva(n){var p=duPl(n);return '<span class="du-av">'+p.e+'</span>'}
function duTableHtml(lg){var t=duTable(lg),wl=duLeader(lg);
 return '<div class="du-tb"><div class="du-tr du-th"><span>#</span><span>Игрок</span><span>Матчи</span><span>Победы</span><span>Очки</span></div>'
  +t.map(function(r,i){return '<div class="du-tr'+(r.n===duMe()?' me':'')+'"><span class="du-pos">'+(i===0&&r.p>0?'🥇':i===1&&r.p>0?'🥈':i===2&&r.p>0?'🥉':i+1)+'</span><span class="du-nm">'+duAva(r.n)+esc(r.n)+(wl&&wl.n===r.n?' <i class="du-cup" title="Лидер недели">🏆</i>':'')+'</span><span>'+r.m+'</span><span>'+r.w+'</span><b>'+r.p+'</b></div>'}).join('')
  +'</div>'}
function duRecent(){var L=duAll().sort(function(a,b){return a.t-b.t}).slice(-6).reverse();if(!L.length)return '<p class="du-mute">Здесь появятся сыгранные матчи.</p>';
 return '<div class="du-rc">'+L.map(function(r){var g=DUG.find(function(x){return x.id===r.g})||{ic:'🎮',t:''};var w=r.w===0?r.a:r.w===1?r.b:'';
  return '<div class="du-rci"><span class="du-rg">'+g.ic+'</span><span>'+esc(r.a)+' <b>'+r.sa+':'+r.sb+'</b> '+esc(r.b)+'</span><em>'+(w?'победа: '+esc(w):'ничья')+(r.lg?'':' · тренировка')+'</em></div>'}).join('')+'</div>'}
/* блок на главной: вместе — сверху */
function duHome(){if(window.FRM)return '';var l=duLeader('fam'),t=duTable('fam'),me=t.find(function(r){return r.n==='Лиза'})||{p:0},pos=t.indexOf(me)+1;
 return '<section class="du-hm"><div class="du-hm-t"><span class="du-hm-ic">🏓⚡🧮</span><div><b>Играем вместе</b><p>'+(l?'Лидер недели: '+duAva(l.n)+esc(l.n)+' · ':'')+'Лиза в семейном чемпионате — '+(me.p?pos+' место, '+me.p+' '+plural(me.p,'очко','очка','очков'):'пока без очков, сыграй первый матч!')+'</p></div></div>'
  +'<div class="du-hm-a"><button class="b1" data-go="duel">Сыграть вдвоём</button><button class="b3" data-dug="pong" data-duopp="Джинн">Пинг-понг с Джинном</button></div></section>'}
function duelView(){var X=duX();
 if(DU.run)return shell(duPlayHtml(),'duel');
 if(DU.g)return shell(duSetupHtml(),'duel');
 if(window.FRM)DU.tab=duMyLg();var lg=DU.tab,par=!!window.P_PCODE;
 var net='<section class="du-net"><div><b>Через интернет</b><p>Скоро: позовёшь маму, бабушку или подружку из дома. Рядом с игрой будет чат и голос, а матч сразу попадёт в таблицу.</p></div><span class="du-soon">скоро</span></section>';
 var games='<div class="du-gg">'+DUG.map(function(g){var b=X.best[g.id];return '<div class="du-gc" style="--c:'+g.bg+'"><div class="du-gi">'+g.ic+'</div><b>'+g.t+'</b><span>'+g.s+'</span>'+(b?'<em>'+duBestTxt(g.id,b)+'</em>':'')+'<div class="du-gb"><button class="b2" data-dug="'+g.id+'">Вдвоём</button><button class="b3" data-dug="'+g.id+'" data-duopp="Джинн">С Джинном</button></div></div>'}).join('')+'</div>';
 var pl=X.pl.filter(function(p){return p.lg===lg});
 var adder=DU.add?'<div class="du-add"><input id="duN" maxlength="16" placeholder="Имя: бабушка Галя"><select id="duE">'+['👵','👴','👩','👨','🧑','👧','👦','🐱','🦊','🐼'].map(function(e){return '<option>'+e+'</option>'}).join('')+'</select><button class="b2" data-duadd2="1">Добавить</button><button class="b3" data-duadd="0">Отмена</button></div>'
  :'<button class="b3 du-addb" data-duadd="1">+ Добавить игрока</button>';
 var plh='<div class="du-pls">'+pl.map(function(p){return '<span class="du-pl">'+p.e+' '+esc(p.n)+(par?'<button data-dudel="'+esc(p.n)+'" title="Убрать">✕</button>':'')+'</span>'}).join('')+adder+'</div>';
 return shell('<div class="h3w du"><section class="du-top"><div><h1>Вместе</h1><p>Играй с семьёй и подружками. Кто больше наберёт очков за месяц, тот чемпион!</p></div><span class="gnav du-gn">'+GENIE_FULL+'</span></section>'
  +'<section class="shelf"><div class="shh"><h2>Игры вдвоём</h2><em>на одном экране или с Джинном</em></div>'+games+'</section>'+(typeof crHomeCard==='function'?crHomeCard():'')+(typeof wkChCard==='function'?wkChCard():'')+(window.LV&&LV.rt?lvOnCard():net)
  +'<section class="du-ch"><div class="du-tabs">'+(window.FRM?[duMyLg()]:['fam','fr']).map(function(k){return '<button class="'+(lg===k?'on':'')+'" data-dutab="'+k+'">'+(k==='fam'?'👨‍👩‍👧 ':'👭 ')+DUL[k]+'</button>'}).join('')+'</div>'
  +'<p class="du-mute">Сезон: '+new Date().toLocaleDateString('ru-RU',{month:'long'})+'. Победа +3, ничья +1, за каждый матч +1. Лидер недели получает кубок 🏆.</p>'
  +duTableHtml(lg)+plh+'</section><section class="shelf"><div class="shh"><h2>Последние матчи</h2></div>'+duRecent()+'</section></div>','duel')}
function duBestTxt(g,b){return g==='react'?'рекорд Лизы: '+b+' мс':g==='math'?'лучшая серия: '+b:g==='pong'?'длинный розыгрыш: '+b:'побед над Джинном: '+b}
function duSetupHtml(){var g=DUG.find(function(x){return x.id===DU.g}),X=duX(),bot=DU.opp==='Джинн';
 var opp=bot||window.FRM?'':'<div class="du-row"><b>С кем играешь?</b><div class="du-chips">'+X.pl.map(function(p){return '<button class="'+(DU.opp===p.n?'on':'')+'" data-duopp="'+esc(p.n)+'">'+p.e+' '+esc(p.n)+'<small>'+(p.lg==='fam'?'семья':'подружка')+'</small></button>'}).join('')+'</div></div>';
 var lvl=bot?'<div class="du-row"><b>Джинн играет</b><div class="du-chips">'+['легко','средне','трудно'].map(function(t,i){return '<button class="'+(DU.lvl===i?'on':'')+'" data-dulvl="'+i+'">'+t+'</button>'}).join('')+'</div></div>':'';
 var ser='<div class="du-row"><b>Матч до</b><div class="du-chips">'+[1,2,3].map(function(n){return '<button class="'+(DU.ser===n?'on':'')+'" data-duser="'+n+'">'+n+' '+plural(n,'победы','побед','побед')+'</button>'}).join('')+'</div></div>';
 var fo=!bot&&(DU.opp||window.FRM)?'<div class="du-row"><b>Фора для Лизы</b><div class="du-chips"><button class="'+(duFora()?'on':'')+'" data-dufora="1">Да</button><button class="'+(!duFora()?'on':'')+'" data-dufora="0">Нет, на равных</button></div><small class="du-mute">'+duForaTxt(g.id)+'</small></div>':'';
 return '<div class="h3w du"><button class="du-bk" data-duback="1">← Вместе</button><section class="du-set" style="--c:'+g.bg+'"><div class="du-gi big">'+g.ic+'</div><div><h1>'+g.t+'</h1><p>'+esc(g.h)+'</p></div></section>'
  +'<section class="du-opts">'+opp+lvl+ser+fo+'<button class="b1 du-go" data-dustart="1"'+(bot||DU.opp||window.FRM?'':' disabled')+'>Начать матч</button></section></div>'}
function duFora(){if(DU.fora!=null)return DU.fora;if(window.FRM)return duMyLg()==='fam';var p=duPl(DU.opp);return p.lg==='fam'}
function duForaTxt(g){return g==='pong'?'У Лизы ракетка больше, у соперника меньше.':g==='math'?'Сопернику достаются примеры потруднее.':g==='react'?'Сопернику добавляется 0,15 секунды.':'Лиза ходит первой и в каждой партии.'}
/* ---------- матч ---------- */
function duStartMatch(){var bot=DU.opp==='Джинн',F=window.FRM;DU.run={g:DU.g,a:bot&&F?FR.name:'Лиза',b:bot?'Джинн':F?FR.name:DU.opp,bot:bot,lvl:DU.lvl,fora:!bot&&duFora(),ser:DU.ser,wa:0,wb:0,st:null,over:0,lg:bot?'':F?duMyLg():duPl(DU.opp).lg};duNewRound()}
function duNewRound(){var r=DU.run;r.st=null;r.msg=''}
function duPlayHtml(){var r=DU.run,g=DUG.find(function(x){return x.id===r.g});
 var sb='<div class="du-sb"><span class="du-sa">'+duAva(r.a)+esc(r.a)+'</span><span class="du-ss"><b>'+r.wa+'</b> : <b>'+r.wb+'</b><small>партии · до '+r.ser+'</small></span><span class="du-sbb">'+esc(r.b)+duAva(r.b)+'</span></div>';
 var end=r.over?'<div class="du-end"><div class="du-endb"><div class="du-tro">'+(r.wa>r.wb?'🏆':'🤝')+'</div><h2>'+(r.wa>r.wb?'Победа: '+esc(r.a)+'!':r.wb>r.wa?'Победа: '+esc(r.b)+'!':'Ничья!')+'</h2><p>'+r.wa+' : '+r.wb+(r.lg?' · +'+(r.wa>r.wb?4:1)+' '+plural(r.wa>r.wb?4:1,'очко','очка','очков')+' '+esc(r.a)+' в «'+DUL[r.lg]+'»':' · тренировка с Джинном')+'</p><div class="du-gb"><button class="b1" data-durev="1">Реванш</button><button class="b3" data-duback="1">Другая игра</button></div></div></div>':'';
 return '<div class="du du-pw"><div class="du-bar"><button class="du-bk" data-duquit="1">← Выйти</button><b>'+g.ic+' '+g.t+'</b>'+(r.fora?'<span class="du-fo">фора</span>':'')+'</div>'+sb+'<div class="du-stage du-'+r.g+'" id="dustage"></div>'+end+'</div>'}
function duRoundWin(w){var r=DU.run;if(!r||r.over)return;if(w===0)r.wa++;else r.wb++;duStopLoops();
 if(r.wa>=r.ser||r.wb>=r.ser){r.over=1;duFinish()}else{try{sfx.ok()}catch(e){}setTimeout(function(){if(DU.run===r){duNewRound();render()}},900)}
 var s=document.querySelector('.du-ss');if(s)s.innerHTML='<b>'+r.wa+'</b> : <b>'+r.wb+'</b><small>партии · до '+r.ser+'</small>'}
function duFinish(){var r=DU.run,X=duX(),w=r.wa>r.wb?0:r.wb>r.wa?1:-1;
 X.res.push({t:Date.now(),d:today,g:r.g,a:r.a,b:r.b,sa:r.wa,sb:r.wb,w:w,lg:r.lg});if(X.res.length>300)X.res=X.res.slice(-300);
 if(r.bot&&w===0&&r.g==='five')X.best.five=(X.best.five||0)+1;
 var k='du:'+today;if(!window.FRM&&(S.done[k]||0)<5)addStar(w===0?3:1,k);else save();
 var opp=r.a===duMe()?r.b:r.a;if(r.lg&&ONLINE&&window.P_CODE!=null&&(CR.mem||[]).some(function(m){return m.name===opp})){var rec=X.res[X.res.length-1];crPost(opp,'match','',rec).catch(function(){})}
 try{if(w===0){sfx.great();confetti();genieSay(r.bot?'Ты обыграла меня! Ещё разок?':'Победа! '+r.a+', ты чемпион матча!')}else genieSay(r.bot?'В этот раз я. Реванш?':'Хорошая игра! Реванш?')}catch(e){}
 setTimeout(render,700)}
function duStopLoops(){cancelAnimationFrame(DU.raf);DU.raf=0;DU.tm.forEach(clearTimeout);DU.tm=[]}
function duStop(){duStopLoops()}
function duBind(){duStopLoops();var r=DU.run,el=document.getElementById('dustage');if(!r||!el||r.over)return;
 if(r.g==='pong')duPong(el);else if(r.g==='math')duMath(el);else if(r.g==='react')duReact(el);else duFive(el)}
function duLater(f,ms){DU.tm.push(setTimeout(f,ms))}
/* ---------- пинг-понг ---------- */
function duPong(el){var r=DU.run,W=800,H=480;el.innerHTML='<canvas id="dupc" width="'+W+'" height="'+H+'"></canvas><div class="du-hint">'+(r.bot?'Тяни пальцем или мышкой по полю, клавиши W и S':esc(r.a)+' — левая половина, '+esc(r.b)+' — правая')+'</div>';
 var cv=el.querySelector('canvas'),x=cv.getContext('2d');
 var st=r.st||(r.st={sa:0,sb:0,ya:H/2,yb:H/2,bx:W/2,by:H/2,vx:0,vy:0,serve:1.2,dir:Math.random()<.5?-1:1,hits:0,best:0});
 var ha=r.fora?120:90,hb=r.fora?72:90,keys={},tch={};
 function serve(){st.bx=W/2;st.by=H/2;var sp=r.bot?[260,320,380][r.lvl]:320;var a=(Math.random()-.5)*.8;st.vx=Math.cos(a)*sp*st.dir;st.vy=Math.sin(a)*sp;st.hits=0}
 function pos(e){var b=cv.getBoundingClientRect();return {x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H}}
 cv.onpointerdown=cv.onpointermove=function(e){var p=pos(e);if(e.type==='pointerdown')try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(e.type==='pointermove'&&e.pointerType==='mouse'&&!e.buttons&&!r.bot)return;
  var side=r.bot?0:(tch[e.pointerId]!=null?tch[e.pointerId]:p.x<W/2?0:1);tch[e.pointerId]=side;if(side===0)st.ya=p.y;else st.yb=p.y;e.preventDefault()};
 cv.onpointerup=cv.onpointercancel=function(e){delete tch[e.pointerId]};
 DU.keys=keys;
 var last=0;
 function step(t){DU.raf=requestAnimationFrame(step);var dt=Math.min(.033,last?(t-last)/1000:0);last=t;
  if(keys.w)st.ya-=420*dt;if(keys.s)st.ya+=420*dt;
  if(!r.bot){if(keys.u)st.yb-=420*dt;if(keys.d)st.yb+=420*dt}
  else{var tgt=st.vx>0?st.by:H/2,ms=[190,280,400][r.lvl],err=[60,30,10][r.lvl];var dy=tgt+Math.sin(t/400)*err-st.yb;st.yb+=Math.max(-ms*dt,Math.min(ms*dt,dy))}
  st.ya=Math.max(ha/2,Math.min(H-ha/2,st.ya));st.yb=Math.max(hb/2,Math.min(H-hb/2,st.yb));
  if(st.serve>0){st.serve-=dt;if(st.serve<=0)serve()}
  else{st.bx+=st.vx*dt;st.by+=st.vy*dt;
   if(st.by<10){st.by=10;st.vy=Math.abs(st.vy)}if(st.by>H-10){st.by=H-10;st.vy=-Math.abs(st.vy)}
   if(st.vx<0&&st.bx<44&&st.bx>20&&Math.abs(st.by-st.ya)<ha/2+10){st.bx=44;hit(st.ya,ha,1)}
   if(st.vx>0&&st.bx>W-44&&st.bx<W-20&&Math.abs(st.by-st.yb)<hb/2+10){st.bx=W-44;hit(st.yb,hb,-1)}
   if(st.bx<-20){st.sb++;goal(-1)}else if(st.bx>W+20){st.sa++;goal(1)}}
  draw()}
 function hit(py,h,dir){var off=(st.by-py)/(h/2),sp=Math.min(900,Math.hypot(st.vx,st.vy)*1.06);var a=off*.9;st.vx=Math.cos(a)*sp*dir;st.vy=Math.sin(a)*sp;st.hits++;if(st.hits>st.best)st.best=st.hits;try{sfx.tap()}catch(e){}}
 function goal(d){st.dir=d;st.serve=1;st.vx=st.vy=0;st.bx=W/2;st.by=H/2;try{sfx.ok()}catch(e){}
  var X=duX();if(st.best>(X.best.pong||0)){X.best.pong=st.best}
  if(st.sa>=5||st.sb>=5){var w=st.sa>=5?0:1;r.st=null;save();duRoundWin(w)}}
 function draw(){x.fillStyle='#16123a';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.18)';x.setLineDash([10,14]);x.lineWidth=4;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke();x.setLineDash([]);
  x.font='800 64px Unbounded,Manrope,sans-serif';x.textAlign='center';x.fillStyle='rgba(255,255,255,.22)';x['fillText'](st.sa,W/2-90,80);x['fillText'](st.sb,W/2+90,80);
  x.fillStyle='#ff2e6e';rr(14,st.ya-ha/2,16,ha);x.fillStyle=r.bot?'#ffd84d':'#3d8bff';rr(W-30,st.yb-hb/2,16,hb);
  x.fillStyle='#fff';x.beginPath();x.arc(st.bx,st.by,10,0,7);x.fill();
  if(st.serve>0&&st.vx===0){x.font='700 26px Manrope,sans-serif';x.fillStyle='#ffd84d';x['fillText']('Подача…',W/2,H/2-30)}}
 function rr(a,b,w,h){x.beginPath();x.roundRect?x.roundRect(a,b,w,h,8):x.rect(a,b,w,h);x.fill()}
 DU.raf=requestAnimationFrame(step)}
/* ---------- дуэль счёта ---------- */
function duQ(hard){var o=Math.random(),a,b,q,ans;
 if(!hard){if(o<.5){a=2+Math.floor(Math.random()*9);b=1+Math.floor(Math.random()*9);q=a+' + '+b;ans=a+b}else{a=6+Math.floor(Math.random()*13);b=1+Math.floor(Math.random()*Math.min(9,a-1));q=a+' − '+b;ans=a-b}}
 else{if(o<.4){a=12+Math.floor(Math.random()*40);b=11+Math.floor(Math.random()*40);q=a+' + '+b;ans=a+b}else if(o<.7){a=3+Math.floor(Math.random()*7);b=3+Math.floor(Math.random()*7);q=a+' × '+b;ans=a*b}else{a=40+Math.floor(Math.random()*50);b=11+Math.floor(Math.random()*29);q=a+' − '+b;ans=a-b}}
 var opts=[ans];while(opts.length<3){var v=ans+(Math.floor(Math.random()*7)-3)*(hard?2:1);if(v>=0&&opts.indexOf(v)<0)opts.push(v)}opts.sort(function(){return Math.random()-.5});return {q:q,a:ans,o:opts}}
function duMath(el){var r=DU.run,st=r.st||(r.st={sa:0,sb:0,lock:[0,0],strk:0,cur:null});
 function nq(){st.cur=[duQ(false),duQ(r.fora)];draw();if(r.bot){var d=[4200,3000,2000][r.lvl]+Math.random()*1200;duLater(function(){if(!DU.run||DU.run.st!==st)return;if(Math.random()<[.75,.85,.93][r.lvl])pick(1,st.cur[1].a);else pick(1,-999)},d)}}
 function half(i){var q=st.cur[i];return '<div class="du-mh'+(st.lock[i]>Date.now()?' lock':'')+'" data-side="'+i+'"><div class="du-mn">'+(i?esc(r.b):esc(r.a))+' · '+(i?st.sb:st.sa)+'/7</div><div class="du-mq">'+q.q+' = ?</div><div class="du-mo">'+q.o.map(function(v,k){return '<button data-duans="'+i+':'+v+'"'+(i&&r.bot?' disabled':'')+'><small>'+(i?[8,9,0][k]:k+1)+'</small>'+v+'</button>'}).join('')+'</div></div>'}
 function draw(){el.innerHTML='<div class="du-mw">'+half(0)+half(1)+'</div>'}
 function pick(i,v){if(!st.cur||st.lock[i]>Date.now())return;if(v===st.cur[i].a){if(i===0){st.sa++;st.strk++;var X=duX();if(st.strk>(X.best.math||0))X.best.math=st.strk}else{st.sb++;st.strk=0}try{sfx.ok()}catch(e){}
   if(st.sa>=7||st.sb>=7){var w=st.sa>=7?0:1;r.st=null;save();duRoundWin(w);return}DU.tm.forEach(clearTimeout);DU.tm=[];nq()}
  else{st.lock[i]=Date.now()+1200;if(i===0)st.strk=0;try{sfx.no()}catch(e){}draw();duLater(draw,1250)}}
 el.onpointerdown=function(e){var b=e.target.closest('[data-duans]');if(!b||b.disabled)return;e.preventDefault();var p=b.dataset.duans.split(':');pick(+p[0],+p[1])};
 DU.mpick=function(i,k){if(st.cur)pick(i,st.cur[i].o[k])};
 if(st.cur)draw();else nq()}
/* ---------- реакция ---------- */
function duReact(el){var r=DU.run,st=r.st||(r.st={sa:0,sb:0,ph:0,t0:0});
 function draw(msg){el.innerHTML='<div class="du-rw ph'+st.ph+'"><button class="du-rb" data-dur="0"><b>'+esc(r.a)+'</b><span>'+st.sa+'/5</span></button><div class="du-rl"><i></i><p>'+(msg||'')+'</p></div><button class="du-rb" data-dur="1"'+(r.bot?' disabled':'')+'><b>'+esc(r.b)+'</b><span>'+st.sb+'/5</span></button></div>'}
 function go(){st.ph=1;draw('Приготовились…');duLater(function(){st.ph=2;st.t0=performance.now();draw('ЖМИ!');
   if(r.bot)duLater(function(){press(1)},[430,330,250][r.lvl]+Math.random()*120)},1500+Math.random()*2500)}
 function press(i){if(st.ph===1){DU.tm.forEach(clearTimeout);DU.tm=[];point(1-i,(i?esc(r.b):esc(r.a))+' — рано!');return}
  if(st.ph!==2)return;var ms=performance.now()-st.t0;if(i===1&&r.fora)ms+=150;
  if(i===1&&r.fora){var wait=150;st.ph=3;duLater(function(){if(st.ph===3)win(1,ms)},wait);st.pend=1;return}
  if(st.ph===3&&i===0){st.ph=2}win(i,ms)}
 function win(i,ms){if(st.ph===4)return;st.ph=4;DU.tm.forEach(clearTimeout);DU.tm=[];if(i===0){var X=duX(),m=Math.round(ms);if(!X.best.react||m<X.best.react)X.best.react=m}point(i,(i?esc(r.b):esc(r.a))+' — '+Math.round(ms)+' мс')}
 function point(i,msg){if(i===0)st.sa++;else st.sb++;st.ph=4;try{sfx.tap()}catch(e){}draw(msg);
  if(st.sa>=5||st.sb>=5){var w=st.sa>=5?0:1;r.st=null;save();duLater(function(){duRoundWin(w)},900);return}duLater(go,1400)}
 el.onpointerdown=function(e){var b=e.target.closest('[data-dur]');if(!b||b.disabled)return;e.preventDefault();var i=+b.dataset.dur;if(st.ph===3&&i===0){st.ph=2;win(0,performance.now()-st.t0);return}press(i)};
 DU.rpress=function(i){if(st.ph===3&&i===0){st.ph=2;win(0,performance.now()-st.t0);return}press(i)};
 draw('');duLater(go,600)}
/* ---------- 5 в ряд ---------- */
function duFive(el){var r=DU.run,N=10,st=r.st||(r.st={b:Array(N*N).fill(-1),turn:(r.fora||r.bot?0:(r.wa+r.wb)%2),last:-1,win:null});
 function line(i,p){var x=i%N,y=Math.floor(i/N),best=[];[[1,0],[0,1],[1,1],[1,-1]].forEach(function(d){var c=[i];[1,-1].forEach(function(s){var k=1;while(1){var xx=x+d[0]*k*s,yy=y+d[1]*k*s;if(xx<0||yy<0||xx>=N||yy>=N||st.b[yy*N+xx]!==p)break;c.push(yy*N+xx);k++}});if(c.length>best.length)best=c});return best}
 function draw(){el.innerHTML='<div class="du-fw"><div class="du-ft">'+(st.win?'':'Ходит: '+(st.turn?esc(r.b)+' <i class="o">○</i>':esc(r.a)+' <i class="x">✕</i>'))+'</div><div class="du-fb">'+st.b.map(function(v,i){return '<button data-duf="'+i+'" class="'+(v===0?'x':v===1?'o':'')+(i===st.last?' last':'')+(st.win&&st.win.indexOf(i)>=0?' win':'')+'"'+(v>=0||st.win||(r.bot&&st.turn)?' disabled':'')+'>'+(v===0?'✕':v===1?'○':'')+'</button>'}).join('')+'</div></div>'}
 function put(i){if(st.win||st.b[i]>=0)return;var p=st.turn;st.b[i]=p;st.last=i;try{sfx.tap()}catch(e){}var l=line(i,p);
  if(l.length>=5){st.win=l;draw();r.st=null;save();duLater(function(){duRoundWin(p)},1100);return}
  if(st.b.indexOf(-1)<0){st.win=[];draw();r.st=null;duLater(function(){duNewRound();render()},1100);return}
  st.turn=1-p;draw();if(r.bot&&st.turn===1)duLater(bot,450+Math.random()*400)}
 function score(i,p){st.b[i]=p;var n=line(i,p).length;st.b[i]=-1;return n}
 function bot(){var bestI=-1,bs=-1,lv=r.lvl;st.b.forEach(function(v,i){if(v>=0)return;var x=i%N,y=Math.floor(i/N),near=0;
   for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<N&&yy<N&&st.b[yy*N+xx]>=0)near=1}
   if(!near&&st.last>=0)return;var me=score(i,1),op=score(i,0);var s=(me>=5?1000:me*me*3)+(op>=5?900:op*op*(lv===0?1:2.6))+Math.random()*(lv===0?14:lv===1?5:1);if(s>bs){bs=s;bestI=i}});
  if(bestI<0)bestI=Math.floor(N*N/2)+N/2;put(bestI)}
 el.onpointerdown=function(e){var b=e.target.closest('[data-duf]');if(!b||b.disabled)return;e.preventDefault();put(+b.dataset.duf)};
 draw();if(r.bot&&st.turn===1&&!st.win)duLater(bot,600)}
/* ---------- клики и клавиши ---------- */
function duClick(d){
 if(d.dutab){DU.tab=d.dutab;DU.add=0;render();return true}
 if(d.duadd!==undefined){DU.add=+d.duadd;render();if(DU.add){var i=document.getElementById('duN');if(i)i.focus()}return true}
 if(d.duadd2){var n=(document.getElementById('duN').value||'').trim().slice(0,16),e=document.getElementById('duE').value;if(!n||n==='Лиза'||n==='Джинн'||duX().pl.some(function(p){return p.n===n})){try{sfx.no()}catch(_){}return true}duX().pl.push({n:n,e:e,lg:DU.tab});DU.add=0;save();render();return true}
 if(d.dudel){if(!window.P_PCODE)return true;var X=duX();X.pl=X.pl.filter(function(p){return p.n!==d.dudel});save();render();return true}
 if(d.dug){DU.g=d.dug;DU.opp=d.duopp||null;DU.fora=null;DU.run=null;if(view!=='duel'){view='duel'}render();scrollTo(0,0);return true}
 if(d.duopp&&DU.g){DU.opp=d.duopp;DU.fora=null;render();return true}
 if(d.dulvl){DU.lvl=+d.dulvl;render();return true}
 if(d.duser){DU.ser=+d.duser;render();return true}
 if(d.dufora){DU.fora=d.dufora==='1';render();return true}
 if(d.dustart){if(!DU.opp&&!window.FRM)return true;duStartMatch();render();scrollTo(0,0);return true}
 if(d.durev){duStartMatch();render();return true}
 if(d.duquit){duStopLoops();DU.run=null;render();return true}
 if(d.duback){duStopLoops();DU.run=null;DU.g=null;render();return true}
 return false}
addEventListener('keydown',function(e){if(view!=='duel'||!DU.run||DU.run.over)return;var k=e.key.toLowerCase(),g=DU.run.g,K=DU.keys||{},dn=e.type==='keydown';
 if(g==='pong'){if(k==='w'||k==='ц')K.w=1;else if(k==='s'||k==='ы')K.s=1;else if(k==='arrowup')K.u=1;else if(k==='arrowdown')K.d=1;else return;e.preventDefault()}
 else if(g==='math'&&DU.mpick&&!e.repeat){var m={'1':[0,0],'2':[0,1],'3':[0,2],'8':[1,0],'9':[1,1],'0':[1,2]}[k];if(m&&!(m[0]===1&&DU.run.bot))DU.mpick(m[0],m[1])}
 else if(g==='react'&&DU.rpress&&!e.repeat){if(k==='a'||k==='ф')DU.rpress(0);else if((k==='l'||k==='д')&&!DU.run.bot)DU.rpress(1)}});
addEventListener('keyup',function(e){var K=DU.keys;if(!K)return;var k=e.key.toLowerCase();if(k==='w'||k==='ц')K.w=0;if(k==='s'||k==='ы')K.s=0;if(k==='arrowup')K.u=0;if(k==='arrowdown')K.d=0});
/* подключение к каркасу */
XV.duel=duelView;V2G.duel='duel';GRP.duel='Вместе';
GIC.duel='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="8" r="3"/><path d="M2.5 20c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5"/><path d="M13 15.4c1-.3 2.1-.4 3.5-.4 2.7 0 4.9 1.7 5.5 5"/></svg>';
(function(){var _x=x2Click;x2Click=function(d){return duClick(d)||_x(d)}})();
