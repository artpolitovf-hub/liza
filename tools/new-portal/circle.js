/* ---------- «Круг»: подружки (кабинет подружки view 'friend', у Лизы view 'circle', префикс cr-) ---------- */
var FR={name:'',on:0};window.FRM=0;
var CR={feed:[],since:'',mem:[],iv:0,busy:0,col:'#ff2e6e',sz:6,pend:null,seen:{},msg:''};
var CRST=['❤️','😂','😮','👏','🌟','🦄','🐱','🔥'];
var CRG=[['blocks','Блокопад','🧱'],['2048','2048','🔢']];
function crF(n,e){return /а$/.test(n)?n.slice(0,-1)+e:n}
function crMe(){return FRM?FR.name:'Лиза'}
function crFriends(){return CR.mem.filter(function(m){return m.role!=='child'&&m.name!==crMe()}).map(function(m){return m.name})}
function crOther(){if(FRM)return 'Лиза';var f=crFriends();if(!CR.who||f.indexOf(CR.who)<0)CR.who=f[0]||'';return CR.who}
function crPoll(){if(CR.busy||CR.off||!ONLINE)return Promise.resolve();CR.busy=1;
 return gs('circleFeed',CR.since).then(function(r){CR.busy=0;if(r.members)CR.mem=r.members;if(r.rt&&window.LV){LV.rt=r.rt;lvStart()}(r.list||[]).forEach(function(x){if(!CR.feed.some(function(y){return y.id===x.id}))CR.feed.push(x)});
  if(CR.feed.length)CR.since=CR.feed[CR.feed.length-1].id;if(CR.feed.length>400)CR.feed=CR.feed.slice(-400);
  if((view==='friend'||view==='circle'||(view==='duel'&&!DU.run&&!DU.g))&&!crTyping())crRefresh()}).catch(function(e){CR.busy=0;if(/Неизвестная функция|не может выполнять/.test(String(e&&e.message||e)))CR.off=1})}
function crTyping(){var a=document.activeElement;return a&&a.id==='crin'&&a.value}
function crRefresh(){var y=scrollY;render();scrollTo(0,y)}
function crPost(to,k,t,data){return gs('circlePost',to,k,t||'',data==null?null:data).then(function(r){CR.feed.push({id:r.id,d:r.d,from:crMe(),to:to,k:k,t:r.t!=null?r.t:(t||''),data:data});CR.since=r.id;return r})}
function crPair(x,o){return (x.from===crMe()&&x.to===o)||(x.from===o&&x.to===crMe())}
function crTime(d){return String(d||'').slice(11,16)}
/* чат */
function crChat(o){var L=CR.feed.filter(function(x){return (x.k==='msg'||x.k==='voice')&&crPair(x,o)}).slice(-60);
 return '<section class="cr-card cr-chat"><div class="cr-h"><b>💬 Чат с '+esc(crF(o,'ой'))+'</b><span class="cr-mute">только для вас двоих</span></div><div class="cr-msgs" id="crmsgs">'
  +(L.length?L.map(function(x){var me=x.from===crMe();return '<div class="cr-m'+(me?' me':'')+'">'+(x.data&&x.data.game?wkGameMini(x):x.data&&x.data.card?wkCardMini(x):'<div class="cr-b">'+(x.data&&x.data.st?'<span class="cr-big">'+esc(x.data.st)+'</span>':esc(x.t))+'</div>')+'<small>'+crTime(x.d)+'</small></div>'}).join(''):'<p class="cr-mute cr-empty">Напиши первой! Например: «Привет! Сыграем?»</p>')
  +'</div><div class="cr-st">'+CRST.map(function(s){return '<button data-crst="'+s+'" aria-label="Наклейка">'+s+'</button>'}).join('')+'</div>'
  +'<div class="cr-in"><input id="crin" maxlength="200" placeholder="Сообщение…" autocomplete="off"><button class="b1" data-crsend="1">Отправить</button><button class="b3 wk-cb" data-wknew="1" title="Открытка">💌</button></div>'+(CR.msg?'<p class="cr-err">'+esc(CR.msg)+'</p>':'')+'</section>'}
/* вызовы на рекорд (игры Игротеки, где есть счёт) */
function crBest(g){try{return arX().best[g]||0}catch(e){return 0}}
function crCh(o){var L=CR.feed.filter(function(x){return x.k==='challenge'&&crPair(x,o)}).slice(-6).reverse();
 var res=function(id){return CR.feed.filter(function(x){return x.k==='result'&&x.data&&x.data.id===id})[0]};
 var send='<div class="cr-chs">'+CRG.map(function(g){var b=crBest(g[0]);return '<div class="cr-chg"><span>'+g[2]+' '+g[1]+'</span><small>твой рекорд: '+(b||'—')+'</small><button class="b3" data-crch="'+g[0]+'"'+(b?'':' disabled')+'>Вызвать '+esc(crF(o,'у'))+'</button></div>'}).join('')+'</div>';
 var inc=L.map(function(x){var g=CRG.find(function(z){return z[0]===x.data.g})||['','Игра','🎮'],r=res(x.id),mine=x.from===crMe();
  return '<div class="cr-ci'+(r?' done':'')+'"><span class="cr-ic">'+g[2]+'</span><div><b>'+(mine?'Ты вызвала '+esc(x.to):esc(x.from)+' вызывает тебя')+'</b><small>'+g[1]+': побить '+x.data.s+'</small>'+(r?'<em>'+esc(r.from)+(wkFem(r.from)?' побила':' побил')+': '+r.data.s+' 🏆</em>':'')+'</div>'+(!mine&&!r?'<button class="b1" data-cracc="'+x.id+'">Принять</button>':'')+'</div>'}).join('');
 return '<section class="cr-card"><div class="cr-h"><b>🏆 Вызов на рекорд</b><span class="cr-mute">набери очки в игре и брось вызов</span></div>'+(inc||'')+send+'</section>'}
addEventListener('message',function(e){var m=e.data;if(!m||!m.ar||e.origin!==location.origin||!CR.pend)return;var p=CR.pend;
 if(m.game===p.g&&m.score!=null&&+m.score>p.s){CR.pend=null;crPost(p.from,'result','',{id:p.id,g:p.g,s:+m.score}).catch(function(){});try{sfx.great();confetti();toast2('Рекорд побит! '+m.score+' > '+p.s)}catch(_){}}});
/* рисунок по очереди */
function crTurns(o){return CR.feed.filter(function(x){return x.k==='turn'&&!(x.data&&x.data.fb)&&crPair(x,o)})}
function crDraw(o){var T=crTurns(o),last=T[T.length-1],n=T.length;
 var who=!last?'Начни рисунок, а '+esc(o)+' продолжит.':last.from===crMe()?'Ждём, что дорисует '+esc(o)+'. Можно добавить ещё.':esc(last.from)+(wkFem(last.from)?' нарисовала':' нарисовал')+', твоя очередь!';
 return '<section class="cr-card cr-dw"><div class="cr-h"><b>🎨 Рисунок по очереди</b><span class="cr-mute">'+(n?'ход '+(n+1):'новый рисунок')+'</span></div><p class="cr-who">'+who+'</p>'
  +'<div class="cr-cvw"><canvas id="crcv" width="480" height="320"></canvas></div><div class="cr-tools">'+['#241a3d','#ff2e6e','#ff8a3d','#ffd84d','#1fb36b','#3d8bff','#7b3dff','#ffffff'].map(function(c){return '<button class="cr-col'+(CR.col===c?' on':'')+'" style="--c:'+c+'" data-crcol="'+c+'" aria-label="Цвет"></button>'}).join('')
  +'<button class="cr-sz'+(CR.sz===4?' on':'')+'" data-crsz="4">тонко</button><button class="cr-sz'+(CR.sz===12?' on':'')+'" data-crsz="12">толсто</button><span class="cr-sp"></span>'+(n?'<button class="b3" data-crnew="1">Новый</button>':'')+'<button class="b1" data-crturn="1">Передать '+esc(crF(o,'е'))+' →</button></div></section>'}
function crBindDraw(){var cv=document.getElementById('crcv');if(!cv)return;var x=cv.getContext('2d'),o=crOther(),T=crTurns(o),last=CR.fresh?null:T[T.length-1];
 x.fillStyle='#fff';x.fillRect(0,0,480,320);
 if(CR.img&&CR.imgFor===o)x.drawImage(CR.img,0,0);else if(last&&last.data&&last.data.img){var im=new Image();im.onload=function(){x.drawImage(im,0,0)};im.src=last.data.img}
 var dn=0,lx=0,ly=0;function p(e){var b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*480,(e.clientY-b.top)/b.height*320]}
 cv.onpointerdown=function(e){dn=1;var q=p(e);lx=q[0];ly=q[1];try{cv.setPointerCapture(e.pointerId)}catch(_){}x.fillStyle=CR.col;x.beginPath();x.arc(lx,ly,CR.sz/2,0,7);x.fill();e.preventDefault()};
 cv.onpointermove=function(e){if(!dn)return;var q=p(e);x.strokeStyle=CR.col;x.lineWidth=CR.sz;x.lineCap='round';x.beginPath();x.moveTo(lx,ly);x.lineTo(q[0],q[1]);x.stroke();lx=q[0];ly=q[1]};
 cv.onpointerup=cv.onpointercancel=function(){if(dn){dn=0;var im=new Image();im.src=cv.toDataURL('image/png');CR.img=im;CR.imgFor=o}}}
/* работы Лизы, которыми она поделилась, и отклики */
function crReacts(id){var c={};CR.feed.forEach(function(x){if(x.k==='react'&&x.data&&x.data.id===id){c[x.data.s]=(c[x.data.s]||[]).concat([x.from])}});return c}
function crShares(){var L=CR.feed.filter(function(x){return x.k==='share'}).slice(-12).reverse();
 if(!L.length)return FRM?'<p class="cr-mute">Лиза ещё не поделилась работами.</p>':'';
 return '<div class="cr-sh">'+L.map(function(x){var R=crReacts(x.id),mine=x.from===crMe();
  return '<div class="cr-shi"><div class="cr-th">'+(x.data&&x.data.th?'<img src="'+esc(x.data.th)+'" alt="">':'<span>'+(x.data&&x.data.ic||'🎨')+'</span>')+'</div><b>'+esc(x.t||'Работа')+'</b>'
   +'<div class="cr-rx">'+Object.keys(R).map(function(s){return '<span title="'+esc(R[s].join(', '))+'">'+s+' '+R[s].length+'</span>'}).join('')+'</div>'
   +(mine?'':'<div class="cr-st sm">'+CRST.slice(0,6).map(function(s){return '<button data-crrx="'+x.id+'" data-s="'+s+'">'+s+'</button>'}).join('')+'</div>')+'</div>'}).join('')+'</div>'}
function crShareMine(){worksLoad();var W=worksAll().slice(0,8),done={};CR.feed.forEach(function(x){if(x.k==='share'&&x.data)done[x.data.id]=1});
 if(!W.length)return '<p class="cr-mute">Здесь будут твои работы, чтобы показать их подружкам.</p>';
 return '<div class="cr-mine">'+W.map(function(w,i){return '<div class="cr-mi"><div class="cr-th">'+(w.th?'<img src="'+esc(w.th)+'" alt="">':'<span>'+w.ic+'</span>')+'</div><small>'+esc(w.t)+'</small>'+(done[w.id]?'<em>показано ✓</em>':'<button class="b3" data-crshare="'+i+'">Показать</button>')+'</div>'}).join('')+'</div>'}
/* кабинет подружки */
function frShell(inner,cur){var k=[['friend','Мой кабинет','🏠'],['duel','Игры с Лизой','🏓'],['arcade','Игротека','🎮']];if(wkRole(FR.name)==='parent')k.splice(2,0,['album','Фото Лизы','📷']);
 return '<div class="app2 cr-app"><header class="hdr"><div class="hdr-in"><button class="lgo" data-go="friend">'+LOGO2+'<span>'+esc(FR.name)+'</span></button><nav class="tnav">'+k.map(function(t){return '<button class="tn" data-go="'+t[0]+'" aria-current="'+(view===t[0])+'">'+t[2]+' <span>'+t[1]+'</span></button>'}).join('')+'</nav><button class="hav" data-go="pin" title="Выйти">'+esc(FR.name.charAt(0))+'</button></div></header>'
  +'<main class="main m2">'+inner+'</main><nav class="bnav cr-bn" style="grid-template-columns:repeat('+k.length+',minmax(0,1fr))">'+k.map(function(t){return '<button data-go="'+t[0]+'" aria-current="'+(view===t[0])+'"><b>'+t[2]+'</b>'+t[1]+'</button>'}).join('')+'</nav></div>'}
function frView(){var o='Лиза';
 return shell('<div class="h3w cr"><section class="cr-top"><div><h1>Привет, '+esc(FR.name)+'!</h1><p>Здесь всё, что вы делаете вместе с Лизой: чат, вызовы, общий рисунок и игры.</p>'+(wkRole(FR.name)==='parent'?'<button class="b1 wk-phb" data-go="album">📷 Прислать Лизе фото</button>':'')+'</div><span class="gnav cr-gn">'+GENIE_FULL+'</span></section>'
  +'<div class="cr-grid"><div>'+wkQuestCard(o)+crChat(o)+crDraw(o)+wkFlip(o)+'</div><div>'+(LV.rt?lvOnCard():'')+wkGShelf(o)+wkChCard()+crCh(o)+'<section class="cr-card"><div class="cr-h"><b>🖼 Работы Лизы</b><span class="cr-mute">поставь наклейку</span></div>'+crShares()+'</section>'
  +'<section class="cr-card"><div class="cr-h"><b>🏓 Сыграть вдвоём</b></div><p class="cr-mute">Когда вы вместе — на одном экране. Матчи идут в «Чемпионат подружек».</p><div class="du-gb"><button class="b2" data-go="duel">Игры вдвоём</button><button class="b3" data-go="arcade">Игротека</button></div></section></div></div></div>','friend')}
/* у Лизы: «Подружки» */
function crView(){var F=crFriends(),o=crOther();
 if(!F.length)return shell('<div class="h3w cr"><button class="du-bk" data-go="duel">← Вместе</button><section class="cr-top"><div><h1>Мой круг</h1><p>Когда папа добавит родных или подружку, здесь появится ваш чат, вызовы и общий рисунок.</p></div></section></div>','circle');
 return shell('<div class="h3w cr"><button class="du-bk" data-go="duel">← Вместе</button><section class="cr-top"><div><h1>Мой круг</h1><div class="du-chips">'+F.map(function(f){return '<button class="'+(f===o?'on':'')+'" data-crwho="'+esc(f)+'">'+esc(f)+'</button>'}).join('')+'</div></div><span class="gnav cr-gn">'+GENIE_FULL+'</span></section>'
  +'<div class="cr-grid"><div>'+wkQuestCard(o)+crChat(o)+crDraw(o)+wkFlip(o)+'</div><div>'+(LV.rt?lvOnCard():'')+wkGShelf(o)+wkChCard()+crCh(o)+'<section class="cr-card"><div class="cr-h"><b>🖼 Показать кругу</b><span class="cr-mute">родные и подружки поставят наклейку</span></div>'+crShareMine()+crShares()+'</section></div></div></div>','circle')}
function crHomeCard(){if(FRM||!crFriends().length)return '';var o=crOther(),n=CR.feed.filter(function(x){return x.to==='Лиза'&&!CR.seen[x.id]&&x.k!=='react'}).length;
 return '<section class="cr-hc"><b>👭 Мой круг</b><span>'+esc(crFriends().join(', '))+(n?' · новое: '+n:'')+'</span><button class="b1" data-go="circle">Открыть</button></section>'}
function crBind(){if(!ONLINE)return;if(!CR.p0){CR.p0=1;crPoll()}if(!CR.iv)CR.iv=setInterval(function(){if(view==='friend'||view==='circle'||view==='duel')crPoll();else{clearInterval(CR.iv);CR.iv=0}},20000);
 var m=document.getElementById('crmsgs');if(m)m.scrollTop=m.scrollHeight;crBindDraw();wkFlipBind();
 if(view==='circle'||view==='friend')CR.feed.forEach(function(x){if(x.to===crMe())CR.seen[x.id]=1});
 var i=document.getElementById('crin');if(i)i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();crClick({crsend:1})}}}
function crClick(d){
 if(d.crsend){var i=document.getElementById('crin'),t=(i&&i.value||'').trim();if(!t)return true;CR.msg='';i.value='';crPost(crOther(),'msg',t).then(crRefresh).catch(function(e){CR.msg='Не отправилось, попробуй ещё раз';crRefresh()});return true}
 if(d.crst){crPost(crOther(),'msg','',{st:d.crst}).then(crRefresh).catch(function(){});return true}
 if(d.crwho){CR.who=d.crwho;CR.img=null;CR.fresh=0;render();return true}
 if(d.crcol){CR.col=d.crcol;document.querySelectorAll('.cr-col').forEach(function(b){b.classList.toggle('on',b.dataset.crcol===d.crcol)});return true}
 if(d.crsz){CR.sz=+d.crsz;document.querySelectorAll('.cr-sz').forEach(function(b){b.classList.toggle('on',b.dataset.crsz===d.crsz)});return true}
 if(d.crnew){CR.fresh=1;CR.img=null;render();return true}
 if(d.crturn){var cv=document.getElementById('crcv');if(!cv)return true;var u=cv.toDataURL('image/jpeg',.6);if(u.length>44000)u=cv.toDataURL('image/jpeg',.35);
  crPost(crOther(),'turn','',{img:u}).then(function(){CR.fresh=0;CR.img=null;try{sfx.ok();toast2('Рисунок передан!')}catch(_){}render()}).catch(function(){try{toast2('Не отправилось, попробуй ещё раз')}catch(_){}});return true}
 if(d.crch){var b=crBest(d.crch);if(!b)return true;crPost(crOther(),'challenge','',{g:d.crch,s:b}).then(function(){try{toast2('Вызов отправлен!')}catch(_){}render()}).catch(function(){});return true}
 if(d.cracc){var x=CR.feed.find(function(y){return y.id===d.cracc});if(!x)return true;CR.pend={id:x.id,g:x.data.g,s:x.data.s,from:x.from};AR.open=x.data.g;view='arcade';render();scrollTo(0,0);try{toast2('Побей '+x.data.s+'!')}catch(_){}return true}
 if(d.crrx){crPost('','react','',{id:d.crrx,s:d.s}).then(crRefresh).catch(function(){});return true}
 if(d.crshare!==undefined){var w=worksAll()[+d.crshare];if(!w)return true;var th=w.th&&w.th.length<40000?w.th:'';crPost('','share',w.t,{id:w.id,th:th,ic:w.ic}).then(function(){try{toast2('Показано!')}catch(_){}render()}).catch(function(){});return true}
 if(d.frcode){frCodeView();return true}
 if(d.go==='pin'&&window.FRM){LG.forget();LG.adult(2);view='pin';render();return true}
 return false}
/* вход подружки: один раз код на устройстве, дальше — музыкальная игра дня */
function frBoot(r){FR.name=r.name;FR.on=1;window.FRM=1;window.P_USER=null;
 return gs('friendBoot').then(function(b){if(b.members)CR.mem=b.members;if(b.rt){LV.rt=b.rt;lvStart()}LG.adult(2);view='pin';render();crPoll()}).catch(function(e){SETMSG='Не получилось загрузить кабинет: '+(e&&e.message||e);view='setup';render()})}
function frCodeView(){var c=prompt('Твой код (его даёт папа Лизы):');if(!c)return;c=c.trim();
 google.script.run.withSuccessHandler(function(r){if(r&&r.ok&&r.role!=='child'){try{localStorage.setItem('pcode',c);localStorage.setItem('lzmember','1')}catch(_){}window.P_CODE=c;frBoot(r)}else{try{toast2('Код не подошёл')}catch(_){}}}).withFailureHandler(function(){try{toast2('Сервер не ответил')}catch(_){}}).login(c)}
/* подключение */
XV.friend=frView;XV.circle=crView;V2G.circle='duel';V2G.friend='today';
(function(){var _x=x2Click;x2Click=function(d){return crClick(d)||_x(d)}})();
