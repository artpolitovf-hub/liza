/* ---------- Живые комнаты через Firebase: кто онлайн, приглашения, рисунок вместе, 5 в ряд и пинг-понг по сети, указатель второго (view 'live', префикс lv-) ---------- */
var LVH='https:/'+'/';
var LV={imc:{},photo:null,db:LVH+'liza-portal-default-rtdb.asia-southeast1.firebasedatabase.app',key:'AIzaSyDWTChpQcwngV28o84MwTDdZBdz__bk_GM',tok:'',exp:0,rt:'',es:{},on:{},room:null,id:'',side:0,peer:'',hb:0,raf:0,cur:{},lastCur:0,col:'#ff2e6e',sz:6,buf:[],bt:0,started:0};
var LVG={mk:['🛠','Делаем игру вместе'],draw:['🎨','Рисуем вместе'],five:['⭕','5 в ряд'],pong:['🏓','Пинг-понг']};
function lvMe(){return crMe()}
function lvAuth(){if(LV.tok&&Date.now()<LV.exp-120000)return Promise.resolve(LV.tok);
 var s=null;try{s=JSON.parse(localStorage.getItem('lzfb')||'null')}catch(e){}
 var p=s&&s.rf?fetch(LVH+'securetoken.googleapis.com/v1/token?key='+LV.key,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(s.rf)}).then(function(r){return r.json()}).then(function(j){if(!j.id_token)throw 0;return {t:j.id_token,rf:j.refresh_token,e:+j.expires_in}})
  :Promise.reject(0);
 return p.catch(function(){return fetch(LVH+'identitytoolkit.googleapis.com/v1/accounts:signUp?key='+LV.key,{method:'POST',headers:{'Content-Type':'application/json'},body:'{"returnSecureToken":true}'}).then(function(r){return r.json()}).then(function(j){if(!j.idToken)throw new Error('Firebase: нет входа');return {t:j.idToken,rf:j.refreshToken,e:+j.expiresIn}})})
  .then(function(a){LV.tok=a.t;LV.exp=Date.now()+a.e*1000;try{localStorage.setItem('lzfb',JSON.stringify({rf:a.rf}))}catch(e){}return a.t})}
function lvKey(s){return String(s).replace(/[.$#\[\]\/]/g,'_')}
function lvUrl(p){return LV.db+'/c/'+LV.rt+'/'+p+'.json?auth='+LV.tok}
function lvW(p,v,m){return lvAuth().then(function(){return fetch(lvUrl(p),{method:m||'PUT',body:v===undefined?undefined:JSON.stringify(v)})}).then(function(r){return r.json()}).catch(function(){})}
function lvListen(k,p,cb){lvUnlisten(k);lvAuth().then(function(){var es=new EventSource(lvUrl(p));LV.es[k]=es;
  ['put','patch'].forEach(function(t){es.addEventListener(t,function(e){var d;try{d=JSON.parse(e.data)}catch(_){return}cb(t,d.path,d.data)})});
  es.addEventListener('auth_revoked',function(){LV.tok='';lvListen(k,p,cb)});es.onerror=function(){if(es.readyState===2){delete LV.es[k];setTimeout(function(){if(!LV.es[k])lvListen(k,p,cb)},4000)}}}).catch(function(){})}
function lvUnlisten(k){if(LV.es[k]){LV.es[k].close();delete LV.es[k]}}
/* применить put/patch к зеркалу объекта */
function lvApply(o,t,path,data){var ks=path.split('/').filter(Boolean);if(!ks.length){if(t==='put')return data||{};Object.keys(data||{}).forEach(function(k){if(data[k]===null)delete o[k];else o[k]=data[k]});return o}
 var x=o;for(var i=0;i<ks.length-1;i++){if(typeof x[ks[i]]!=='object'||!x[ks[i]])x[ks[i]]={};x=x[ks[i]]}var L=ks[ks.length-1];
 if(t==='put'){if(data===null)delete x[L];else x[L]=data}else{if(typeof x[L]!=='object'||!x[L])x[L]={};Object.keys(data||{}).forEach(function(k){if(data[k]===null)delete x[L][k];else x[L][k]=data[k]})}return o}
/* старт: присутствие и входящие приглашения */
function lvStart(){if(LV.started||!LV.rt||!ONLINE)return;LV.started=1;var me=lvKey(lvMe());
 var beat=function(){lvW('on/'+me,{t:{'.sv':'timestamp'},v:view})};beat();LV.hb=setInterval(beat,30000);
 var on={};lvListen('on','on',function(t,p,d){on=lvApply(on,t,p,d);LV.on=on;lvOnRefresh()});
 var inv={};lvListen('inv','inv/'+me,function(t,p,d){inv=lvApply(inv,t,p,d);var ids=Object.keys(inv||{});var x=ids.map(function(i){return Object.assign({id:i},inv[i])}).filter(function(v){return v.from&&Date.now()-(v.t||0)<600000})[0];if(x)lvInvite(x)})}
function lvOnline(){var now=Date.now(),me=lvMe();return Object.keys(LV.on||{}).filter(function(k){var v=LV.on[k];return k!==lvKey(me)&&v&&now-(v.t||0)<75000}).map(function(k){return k})}
function lvOnRefresh(){var b=document.getElementById('lvon');if(b)b.innerHTML=lvOnInner()}
function lvOnInner(){var L=lvOnline(),ppl=crFriends();if(FRM)ppl=['Лиза'];
 if(!LV.rt)return '<p class="cr-mute">Живые игры включатся, когда сервер ответит.</p>';
 return '<div class="lv-pp">'+ppl.map(function(n){var on=L.indexOf(lvKey(n))>=0;return '<div class="lv-p'+(on?' on':'')+'"><b><i></i>'+esc(n)+'</b><small>'+(on?'в сети':'не в сети')+'</small><div class="lv-gs">'+Object.keys(LVG).map(function(g){return '<button data-lvinv="'+esc(n)+'" data-g="'+g+'" title="'+LVG[g][1]+'"'+(on?'':' disabled')+'>'+LVG[g][0]+'</button>'}).join('')+'</div></div>'}).join('')+'</div><p class="cr-mute lv-hint">Нажми значок игры рядом с тем, кто в сети: 🎨 рисуем вместе, ⭕ 5 в ряд, 🏓 пинг-понг.</p>'}
function lvOnCard(){lvStart();return '<section class="cr-card lv-card"><div class="cr-h"><b>🟢 Играть через интернет</b><span class="cr-mute">видно, кто сейчас в портале</span></div><div id="lvon">'+lvOnInner()+'</div></section>'}
/* приглашения */
function lvRid(){var a='abcdefghijkmnpqrstuvwxyz23456789',s='';for(var i=0;i<12;i++)s+=a[Math.floor(Math.random()*a.length)];return s}
function lvSend(peer,g){var id=lvRid(),me=lvMe(),rm={g:g,a:me,b:peer,t:{'.sv':'timestamp'},st:'wait'};if(g==='mk'){LV.mkJ=JSON.stringify(GM.cfg);rm.cfg={j:LV.mkJ,by:me}}lvW('rooms/'+id,rm).then(function(){return lvW('inv/'+lvKey(peer)+'/'+id,{from:me,g:g,t:Date.now()})});
 lvEnter(id,0,peer,g);try{toast2('Зовём '+peer+'…')}catch(e){}}
function lvInvite(x){if(LV.id===x.id||document.getElementById('lvinvm'))return;var g=LVG[x.g]||['🎮','игру'];
 var m=document.createElement('div');m.id='lvinvm';m.className='lv-inv';m.innerHTML='<div class="lv-invb"><div class="lv-invi">'+g[0]+'</div><b>'+esc(x.from)+' зовёт: '+esc(g[1])+'</b><p>Играем вместе через интернет?</p><div class="du-gb"><button class="b1" id="lvyes">Играем!</button><button class="b3" id="lvno">Не сейчас</button></div></div>';
 document.body.appendChild(m);try{sfx.great()}catch(e){}
 var me=lvKey(lvMe());document.getElementById('lvyes').onclick=function(){m.remove();lvW('inv/'+me+'/'+x.id,null,'DELETE');lvW('rooms/'+x.id+'/st','go');lvEnter(x.id,1,x.from,x.g)};
 document.getElementById('lvno').onclick=function(){m.remove();lvW('inv/'+me+'/'+x.id,null,'DELETE');lvW('rooms/'+x.id+'/st','no')}}
function lvEnter(id,side,peer,g){lvLeave(1);LV.id=id;LV.side=side;LV.peer=peer;LV.room={g:g,st:side?'go':'wait'};LV.cur={};LV.rec=0;
 lvListen('room','rooms/'+id,function(t,p,d){var prev=LV.room&&LV.room.st;LV.room=lvApply(LV.room||{},t,p,d);lvOnRoom(p,prev)});view='live';render();scrollTo(0,0)}
function lvLeave(silent){LV.mk=0;clearInterval(LV.mkI);lvVoOff(silent);lvUnlisten('room');cancelAnimationFrame(LV.raf);LV.raf=0;clearInterval(LV.pt);LV.pt=0;if(LV.id&&!silent)lvW('rooms/'+LV.id+'/left/'+lvKey(lvMe()),true);LV.id='';LV.room=null}
/* голос: WebRTC P2P, сигналы через комнату (без trickle) */
var LVICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]};
function lvVoBar(){var R=LV.room;if(!R||R.st!=='go')return '';var vo=R.vo||{},pk=lvKey(LV.peer),pOn=!!vo[pk],p=esc(LV.peer);
 if(!LV.mic)return pOn?'<div class="lv-vo call"><span>🎤 '+p+' хочет говорить голосом</span><button class="b1" data-lvvo="on">Говорить</button></div>':'<div class="lv-vo"><button class="b2" data-lvvo="on">🎤 Включить голос</button><small>'+p+' услышит, когда тоже включит</small></div>';
 var cs=LV.pc?LV.pc.connectionState:'',t=!pOn?'🎤 Ждём, когда '+p+' включит голос…':cs==='connected'?'🔊 Говорим':cs==='failed'?'😕 Сеть не пускает голос. Пишите смайликами':'⏳ Соединяем…';
 return '<div class="lv-vo on"><span>'+t+'</span><button class="b3" data-lvvo="mute">'+(LV.mute?'🔇 Микрофон выключен':'🎙 Микрофон включён')+'</button><button class="b3" data-lvvo="off">Выключить голос</button></div>'}
function lvVoRefresh(){var b=document.getElementById('lvvo');if(b)b.innerHTML=lvVoBar()}
function lvVoOn(){if(!navigator.mediaDevices||!window.RTCPeerConnection){try{toast2('Этот браузер не умеет голос')}catch(e){}return}
 navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(st){if(!LV.id){st.getTracks().forEach(function(t){t.stop()});return}
  LV.mic=st;LV.mute=0;lvW('rooms/'+LV.id+'/vo/'+lvKey(lvMe()),Date.now());lvVoRefresh()}).catch(function(){try{toast2('Разреши микрофон в браузере, и попробуй ещё раз')}catch(e){}})}
function lvVoClosePc(){if(LV.pc){try{LV.pc.close()}catch(e){}}LV.pc=null;LV.vN=0;LV.vPeer=0;var a=document.getElementById('lvau');if(a)a.srcObject=null}
function lvVoOff(silent){lvVoClosePc();if(LV.mic){LV.mic.getTracks().forEach(function(t){t.stop()})}LV.mic=null;
 if(LV.id&&!silent){lvW('rooms/'+LV.id+'/vo/'+lvKey(lvMe()),null,'DELETE');if(LV.side===0)lvW('rooms/'+LV.id+'/sig',null,'DELETE')}lvVoRefresh()}
function lvVoPc(){var pc=new RTCPeerConnection(LVICE);LV.pc=pc;
 pc.ontrack=function(e){var a=document.getElementById('lvau');if(!a){a=document.createElement('audio');a.id='lvau';a.autoplay=true;a.setAttribute('playsinline','');document.body.appendChild(a)}a.srcObject=e.streams[0]||new MediaStream([e.track]);var pl=a.play();if(pl&&pl.catch)pl.catch(function(){})};
 pc.onconnectionstatechange=function(){if(LV.pc===pc)lvVoRefresh()};return pc}
function lvVoGather(pc){return new Promise(function(ok){if(pc.iceGatheringState==='complete')return ok();var t=setTimeout(ok,3000);pc.addEventListener('icegatheringstatechange',function(){if(pc.iceGatheringState==='complete'){clearTimeout(t);ok()}})})}
function lvVoSync(){var R=LV.room;if(!R||!LV.id)return;var vo=R.vo||{},pv=vo[lvKey(LV.peer)],sig=R.sig||{};
 if(!LV.mic){lvVoRefresh();return}
 if(!pv){if(LV.pc)lvVoClosePc();lvVoRefresh();return}
 if(LV.side===0){
  if(!LV.pc||LV.vPeer!==pv){lvVoClosePc();LV.vPeer=pv;var n=Date.now(),pc=lvVoPc();LV.vN=n;LV.mic.getTracks().forEach(function(t){pc.addTrack(t,LV.mic)});
   pc.createOffer().then(function(o){return pc.setLocalDescription(o)}).then(function(){return lvVoGather(pc)}).then(function(){if(LV.pc===pc)lvW('rooms/'+LV.id+'/sig',{o:{sdp:pc.localDescription.sdp,n:n}})}).catch(function(){})}
  else if(sig.a&&sig.a.n===LV.vN&&LV.pc.signalingState==='have-local-offer'){LV.pc.setRemoteDescription({type:'answer',sdp:sig.a.sdp}).catch(function(){})}}
 else if(sig.o&&sig.o.n&&sig.o.n!==LV.vN){lvVoClosePc();var n2=sig.o.n,pc2=lvVoPc();LV.vN=n2;LV.mic.getTracks().forEach(function(t){pc2.addTrack(t,LV.mic)});
  pc2.setRemoteDescription({type:'offer',sdp:sig.o.sdp}).then(function(){return pc2.createAnswer()}).then(function(a){return pc2.setLocalDescription(a)}).then(function(){return lvVoGather(pc2)}).then(function(){if(LV.pc===pc2)lvW('rooms/'+LV.id+'/sig/a',{sdp:pc2.localDescription.sdp,n:n2})}).catch(function(){})}
 lvVoRefresh()}
/* комната */
function lvView(){var R=LV.room;if(R&&R.g==='mk'&&R.st==='go'&&!(R.left&&R.left[lvKey(LV.peer)])){lvMkGo();return shell('<div class="h3w"><p>Открываем Студию…</p></div>','studio')}if(!R)return shell('<div class="h3w"><p>Комната закрыта.</p><button class="b2" data-go="duel">← Вместе</button></div>','duel');
 var g=LVG[R.g]||['🎮',''],peer=LV.peer,me=lvMe(),left=R.left&&R.left[lvKey(peer)];
 var head='<div class="du-bar"><button class="du-bk" data-lvquit="1">← Выйти</button><b>'+g[0]+' '+g[1]+'</b><span class="lv-live">● вживую с '+esc(crF(peer,'ой'))+'</span></div>';
 var body=R.st==='wait'?'<div class="lv-wait"><div class="lv-spin">'+g[0]+'</div><b>Ждём '+esc(crF(peer,'у'))+'…</b><p>Приглашение отправлено. Как только '+esc(peer)+' нажмёт «Играем!», игра начнётся.</p></div>'
  :R.st==='no'?'<div class="lv-wait"><b>'+esc(peer)+' сейчас не может.</b><p>Попробуйте чуть позже.</p><button class="b2" data-lvquit="1">Хорошо</button></div>'
  :left?'<div class="lv-wait"><b>'+esc(peer)+' вышла из игры.</b><button class="b2" data-lvquit="1">Выйти</button></div>'
  :'<div class="lv-stage" id="lvst">'+(lvIsAr(R.g)?lvArHtml(R.g):R.g==='draw'?lvDrawHtml():R.g==='five'?'<div id="lvfive"></div>':'<div id="lvpong"></div>')+'<div class="lv-cur" id="lvcur"><i></i><span>'+esc(peer)+'</span></div></div>'
   +'<div id="lvvo">'+lvVoBar()+'</div>'+'<div class="lv-chat"><div class="cr-st">'+CRST.map(function(s){return '<button data-lvst="'+s+'">'+s+'</button>'}).join('')+'</div><div class="lv-said" id="lvsaid"></div></div>';
 return shell('<div class="h3w du lv">'+head+body+'</div>','duel')}
function lvOnRoom(p,prev){var R=LV.room;if(!R)return;
 if(R.g==='mk'&&LV.mk){if(/^\/cfg/.test(p)||p==='/')lvMkApply();if(/^\/(st|left)/.test(p)&&view==='studio')render();if(/^\/cur/.test(p))lvShowCur();if(/^\/(vo|sig)/.test(p))lvVoSync();return}
 if(prev!==R.st||/^\/(st|left)/.test(p)){if(view==='live')render();return}
 if(/^\/(vo|sig)/.test(p)||p==='/')lvVoSync();
 if(/^\/cur/.test(p))lvShowCur();
 if(/^\/say/.test(p))lvShowSay();
 if(R.g==='draw'&&/^\/s/.test(p))lvDrawSync();
 if(R.g==='five'&&(/^\/m/.test(p)||p==='/'))lvFiveDraw();
 if(R.g==='pong'&&LV.side===0&&/^\/gy/.test(p)){LV.gy=R.gy}
 if(R.g==='pong'&&LV.side===1&&/^\/p/.test(p)){LV.ps=R.p;LV.pst=performance.now()}
 if(lvIsAr(R.g)&&(/^\/ev/.test(p)||p==='/'))lvArPump();
 if(/^\/rev/.test(p)&&R.rev&&R.rev!==LV.revSeen){LV.revSeen=R.rev;LV.rec=0;if(lvIsAr(R.g)){if(LV.evSeen)LV.evSeen={};lvArPost({lz:'rematch'})}else lvBindGame()}}
function lvBind(){if(view!=='live'||!LV.room||LV.room.st!=='go')return;var st=document.getElementById('lvst');if(!st)return;
 st.addEventListener('pointermove',function(e){var b=st.getBoundingClientRect(),n=performance.now();if(n-LV.lastCur<90)return;LV.lastCur=n;lvW('rooms/'+LV.id+'/cur/'+lvKey(lvMe()),{x:+((e.clientX-b.left)/b.width).toFixed(3),y:+((e.clientY-b.top)/b.height).toFixed(3)})});
 lvShowCur();lvShowSay();lvBindGame()}
function lvShowCur(){var R=LV.room,c=document.getElementById('lvcur'),st=document.getElementById('lvst');if(!R||!c||!st)return;var v=R.cur&&R.cur[lvKey(LV.peer)];if(!v){c.style.display='none';return}
 c.style.display='block';c.style.left=(v.x*100)+'%';c.style.top=(v.y*100)+'%'}
function lvShowSay(){var R=LV.room,s=document.getElementById('lvsaid');if(!R||!s||!R.say)return;var L=Object.keys(R.say).map(function(k){return R.say[k]}).sort(function(a,b){return a.t-b.t}).slice(-6);
 s.innerHTML=L.map(function(x){return '<span class="'+(x.n===lvMe()?'me':'')+'"><small>'+esc(x.n)+'</small>'+esc(x.s)+'</span>'}).join('')}
function lvBindGame(){var R=LV.room;if(!R)return;if(lvIsAr(R.g)){LV.evSeen=null;return}if(R.g==='draw')lvDrawBind();else if(R.g==='five')lvFiveDraw();else lvPong()}
/* запись результата в чемпионат: пишет только сторона a */
function lvRecord(sa,sb){if(LV.rec)return;LV.rec=1;var R=LV.room,me=lvMe(),w=sa>sb?0:sb>sa?1:-1;
 if(w===(LV.side)){try{sfx.great();confetti()}catch(e){}}
 if(LV.side!==0)return;var X=duX(),peer=LV.peer,pl=(CR.mem||[]).find(function(m){return m.name===(FRM?me:peer)}),lg=FRM?duMyLg():pl&&pl.role==='friend'?'fr':'fam';
 var rec={t:Date.now(),d:today,g:lvIsAr(R.g)?R.g:R.g==='five'?'five':'pong',a:R.a,b:R.b,sa:sa,sb:sb,w:w,lg:lg,net:1};X.res.push(rec);save();crPost(peer,'match','',rec).catch(function(){})}
/* --- рисуем вместе --- */
var LVSTP=['⭐','❤️','🌸','🐱','🐶','🦄','🌈','☀️','🏠','🌳','🚀','🎈'];
function lvImgAt(x,im,X,Y,w){var h=w*im.naturalHeight/im.naturalWidth;x.save();x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=10;x.fillStyle='#fff';x.fillRect(X-w/2-6,Y-h/2-6,w+12,h+12);x.shadowBlur=0;x.drawImage(im,X-w/2,Y-h/2,w,h);x.restore()}
function lvRedrawAll(){var cv=document.getElementById('lvcv');if(!cv)return;var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,800,500);LV.drawn={};LV.redraw=1;lvDrawSync();LV.redraw=0}
function lvPhotoBtn(){var b=document.querySelector('[data-lvphoto]');if(b){b.classList.toggle('on',!!LV.photo);b.textContent=LV.photo?'📷 Нажми, куда поставить':'📷 Фото'}}
function lvPickPhoto(){var f=document.getElementById('lvfile');if(!f)return;f.value='';f.onchange=function(){var file=f.files&&f.files[0];if(!file)return;var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){var k=Math.min(1,420/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
  LV.photo=c.toDataURL('image/jpeg',.72);LV.stamp='';document.querySelectorAll('[data-lvstamp]').forEach(function(b){b.classList.remove('on')});lvPhotoBtn();try{toast2('Теперь нажми на рисунок, куда поставить фото')}catch(_){}};
 im.onerror=function(){try{toast2('Это фото не открылось')}catch(_){}};im.src=u};f.click()}
function lvStampAt(x,e,X,Y,Z){x.save();x.font=Z+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,X,Y);x.restore()}
function lvDrawHtml(){return '<canvas id="lvcv" width="800" height="500"></canvas><div class="cr-tools lv-tools">'+['#241a3d','#ff2e6e','#ff8a3d','#ffd84d','#1fb36b','#3d8bff','#7b3dff','#ffffff'].map(function(c){return '<button class="cr-col'+(LV.col===c?' on':'')+'" style="--c:'+c+'" data-lvcol="'+c+'"></button>'}).join('')+'<button class="cr-sz'+(LV.sz===4?' on':'')+'" data-lvsz="4">тонко</button><button class="cr-sz'+(LV.sz===14?' on':'')+'" data-lvsz="14">толсто</button></div><div class="cr-tools lv-stamps"><small>Наклейки:</small>'+LVSTP.map(function(e){return '<button class="lv-stp'+(LV.stamp===e?' on':'')+'" data-lvstamp="'+e+'">'+e+'</button>'}).join('')+'<button class="b3 lv-ph'+(LV.photo?' on':'')+'" data-lvphoto="1">📷 Фото</button><input type="file" id="lvfile" accept="image/*" hidden><span class="cr-sp"></span><button class="b3" data-lvclr="1">Очистить</button><button class="b1" data-lvsave="1">В портфолио</button></div>'}
function lvDrawBind(){var cv=document.getElementById('lvcv');if(!cv)return;LV.drawn={};var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,800,500);x.lineCap='round';x.lineJoin='round';lvDrawSync();
 var dn=0,last=null;function p(e){var b=cv.getBoundingClientRect();return [Math.round((e.clientX-b.left)/b.width*800),Math.round((e.clientY-b.top)/b.height*500)]}
 cv.onpointerdown=function(e){if(LV.photo){var q1=p(e),ph=LV.photo,w=LV.sz>8?380:240;LV.photo=null;lvPhotoBtn();var im=new Image();im.onload=function(){lvImgAt(x,im,q1[0],q1[1],w)};im.src=ph;LV.imc[ph.slice(-40)]=im;lvW('rooms/'+LV.id+'/s',{n:lvMe(),im:ph,p:q1[0]+','+q1[1],w:w},'POST').then(function(r){if(r&&r.name)LV.drawn[r.name]=1});e.preventDefault();return}
 if(LV.stamp){var q0=p(e),z=LV.sz>8?96:56;lvStampAt(x,LV.stamp,q0[0],q0[1],z);lvW('rooms/'+LV.id+'/s',{n:lvMe(),e:LV.stamp,p:q0[0]+','+q0[1],w:z},'POST').then(function(r){if(r&&r.name)LV.drawn[r.name]=1});e.preventDefault();return}dn=1;last=p(e);LV.buf=[last];try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()};
 cv.onpointermove=function(e){if(!dn)return;var q=p(e);x.strokeStyle=LV.col;x.lineWidth=LV.sz;x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(q[0],q[1]);x.stroke();last=q;LV.buf.push(q);if(LV.buf.length>12)lvFlush()};
 cv.onpointerup=cv.onpointercancel=function(){if(dn){dn=0;lvFlush();LV.buf=[]}}}
function lvFlush(){if(LV.buf.length<1)return;var pts=LV.buf.slice();LV.buf=[pts[pts.length-1]];if(pts.length===1)pts.push(pts[0]);
 lvW('rooms/'+LV.id+'/s',{n:lvMe(),c:LV.col,w:LV.sz,p:pts.map(function(q){return q[0]+','+q[1]}).join(' ')},'POST').then(function(r){if(r&&r.name)LV.drawn[r.name]=1})}
function lvDrawSync(){var cv=document.getElementById('lvcv'),R=LV.room;if(!cv||!R)return;var x=cv.getContext('2d');LV.drawn=LV.drawn||{};
 if(R.clr&&R.clr!==LV.clrSeen){LV.clrSeen=R.clr;LV.drawn={};x.fillStyle='#fff';x.fillRect(0,0,800,500)}
 Object.keys(R.s||{}).sort().forEach(function(k){if(LV.drawn[k])return;var s=R.s[k];LV.drawn[k]=1;if(s.n===lvMe()&&!LV.redraw)return;var P=String(s.p).split(' ').map(function(t){return t.split(',').map(Number)});if(s.e){lvStampAt(x,s.e,P[0][0],P[0][1],s.w||56);return}if(s.im){var ck=s.im.slice(-40),ci=LV.imc[ck];if(ci&&ci.complete&&ci.naturalWidth){lvImgAt(x,ci,P[0][0],P[0][1],s.w||240)}else if(!ci){ci=new Image();LV.imc[ck]=ci;ci.onload=lvRedrawAll;ci.src=s.im}return}
  x.strokeStyle=s.c;x.lineWidth=s.w;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(P[0][0],P[0][1]);P.forEach(function(q){x.lineTo(q[0],q[1])});x.stroke()})}
/* --- 5 в ряд по сети: a ставит ✕ и ходит первой --- */
function lvFiveDraw(){var el=document.getElementById('lvfive'),R=LV.room;if(!el||!R)return;var N=10,b=Array(N*N).fill(-1),M=R.m||{},ks=Object.keys(M).sort(),last=-1;
 ks.forEach(function(k){var m=M[k];if(b[m.i]<0){b[m.i]=m.p;last=m.i}});var turn=ks.length%2,win=null;
 function line(i,p){var x=i%N,y=Math.floor(i/N),best=[];[[1,0],[0,1],[1,1],[1,-1]].forEach(function(d){var c=[i];[1,-1].forEach(function(s){var k=1;while(1){var xx=x+d[0]*k*s,yy=y+d[1]*k*s;if(xx<0||yy<0||xx>=N||yy>=N||b[yy*N+xx]!==p)break;c.push(yy*N+xx);k++}});if(c.length>best.length)best=c});return best}
 if(last>=0){var l=line(last,b[last]);if(l.length>=5)win=l}var full=b.indexOf(-1)<0;var mine=turn===LV.side&&!win&&!full;
 el.innerHTML='<div class="du-fw"><div class="du-ft">'+(win?(b[last]===LV.side?'Ты победила! 🏆':esc(LV.peer)+' победила!')+' <button class="b2" data-lvrev="1">Ещё раз</button>':full?'Ничья! <button class="b2" data-lvrev="1">Ещё раз</button>':mine?'Твой ход '+(LV.side?'<i class="o">○</i>':'<i class="x">✕</i>'):'Ходит '+esc(LV.peer)+'…')+'</div><div class="du-fb">'+b.map(function(v,i){return '<button data-lvf="'+i+'" class="'+(v===0?'x':v===1?'o':'')+(i===last?' last':'')+(win&&win.indexOf(i)>=0?' win':'')+'"'+(v>=0||!mine?' disabled':'')+'>'+(v===0?'✕':v===1?'○':'')+'</button>'}).join('')+'</div></div>';
 el.onpointerdown=function(e){var t=e.target.closest('[data-lvf]');if(!t||t.disabled)return;e.preventDefault();var i=+t.dataset.lvf;t.disabled=true;t.className=LV.side?'o':'x';t.textContent=LV.side?'○':'✕';
  lvW('rooms/'+LV.id+'/m/'+String(ks.length).padStart(3,'0'),{i:i,p:LV.side});try{sfx.tap()}catch(_){}};
 if(win)lvRecord(b[last]===0?1:0,b[last]===1?1:0)}
/* --- пинг-понг по сети: сторона a считает мяч, b шлёт свою ракетку --- */
function lvPong(){var el=document.getElementById('lvpong');if(!el)return;cancelAnimationFrame(LV.raf);clearInterval(LV.pt);var W=800,H=480,host=LV.side===0,R=LV.room;
 el.innerHTML='<canvas id="lvpc" width="'+W+'" height="'+H+'"></canvas><div class="du-hint">Твоя ракетка '+(host?'слева':'справа')+'. Води пальцем или мышкой по полю. До 5 очков. <button class="b3" data-lvrev="1">Ещё раз</button></div>';
 var cv=el.querySelector('canvas'),x=cv.getContext('2d'),me=H/2,ha=90,st={bx:W/2,by:H/2,vx:0,vy:0,ya:H/2,yb:H/2,sa:0,sb:0,sv:1.2,dir:1,over:0};LV.gy=H/2;LV.ps=null;
 cv.onpointerdown=cv.onpointermove=function(e){var b=cv.getBoundingClientRect();me=(e.clientY-b.top)/b.height*H;e.preventDefault()};
 if(host)LV.pt=setInterval(function(){lvW('rooms/'+LV.id+'/p',{bx:Math.round(st.bx),by:Math.round(st.by),vx:Math.round(st.vx),vy:Math.round(st.vy),ya:Math.round(st.ya),sa:st.sa,sb:st.sb,o:st.over})},70);
 else LV.pt=setInterval(function(){lvW('rooms/'+LV.id+'/gy',Math.round(me))},70);
 var last=0;function step(t){LV.raf=requestAnimationFrame(step);var dt=Math.min(.033,last?(t-last)/1000:0);last=t;
  if(host){st.ya=Math.max(ha/2,Math.min(H-ha/2,me));st.yb+=Math.max(-900*dt,Math.min(900*dt,(LV.gy||H/2)-st.yb));
   if(!st.over){if(st.sv>0){st.sv-=dt;if(st.sv<=0){var a=(Math.random()-.5)*.8;st.vx=Math.cos(a)*300*st.dir;st.vy=Math.sin(a)*300;st.bx=W/2;st.by=H/2}}
   else{st.bx+=st.vx*dt;st.by+=st.vy*dt;if(st.by<10){st.by=10;st.vy=Math.abs(st.vy)}if(st.by>H-10){st.by=H-10;st.vy=-Math.abs(st.vy)}
    if(st.vx<0&&st.bx<44&&st.bx>20&&Math.abs(st.by-st.ya)<ha/2+10)hit(st.ya,1);if(st.vx>0&&st.bx>W-44&&st.bx<W-20&&Math.abs(st.by-st.yb)<ha/2+10)hit(st.yb,-1);
    if(st.bx<-20){st.sb++;goal(-1)}else if(st.bx>W+20){st.sa++;goal(1)}}}}
  else{var p=LV.ps;if(p){var age=(performance.now()-(LV.pst||0))/1000;st.bx=p.bx+p.vx*Math.min(age,.25);st.by=p.by+p.vy*Math.min(age,.25);st.ya=p.ya;st.sa=p.sa;st.sb=p.sb;st.vx=p.vx;if(p.o&&!st.over){st.over=1;lvRecord(st.sa,st.sb)}}st.yb=Math.max(ha/2,Math.min(H-ha/2,me))}
  draw()}
 function hit(py,dir){var off=(st.by-py)/(ha/2),sp=Math.min(850,Math.hypot(st.vx,st.vy)*1.06);st.vx=Math.cos(off*.9)*sp*dir;st.vy=Math.sin(off*.9)*sp;st.bx=dir>0?44:W-44;try{sfx.tap()}catch(e){}}
 function goal(d){st.dir=d;st.sv=1;st.vx=st.vy=0;st.bx=W/2;st.by=H/2;try{sfx.ok()}catch(e){}if(st.sa>=5||st.sb>=5){st.over=1;lvRecord(st.sa,st.sb)}}
 function draw(){x.fillStyle='#16123a';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.18)';x.setLineDash([10,14]);x.lineWidth=4;x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke();x.setLineDash([]);
  x.font='800 64px Unbounded,Manrope,sans-serif';x.textAlign='center';x.fillStyle='rgba(255,255,255,.22)';x['fillText'](st.sa,W/2-90,80);x['fillText'](st.sb,W/2+90,80);
  x.fillStyle=host?'#ff2e6e':'#3d8bff';x.fillRect(14,st.ya-ha/2,16,ha);x.fillStyle=host?'#3d8bff':'#ff2e6e';x.fillRect(W-30,st.yb-ha/2,16,ha);
  x.fillStyle='#fff';x.beginPath();x.arc(st.bx,st.by,10,0,7);x.fill();
  if(st.over){x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,W,H);x.fillStyle='#ffd84d';x.font='800 40px Unbounded,Manrope,sans-serif';var won=(st.sa>st.sb)===host;x['fillText'](won?'Победа! 🏆':'Хорошая игра!',W/2,H/2);x.font='700 22px Manrope,sans-serif';x.fillStyle='#fff';x['fillText']('Нажми «Ещё раз» внизу',W/2,H/2+40)}}
 LV.raf=requestAnimationFrame(step)}
function lvClick(d){
 if(d.lvinv){lvSend(d.lvinv,d.g);return true}
 if(d.lvvo){if(d.lvvo==='on')lvVoOn();else if(d.lvvo==='off')lvVoOff();else if(LV.mic){LV.mute=!LV.mute;LV.mic.getTracks().forEach(function(t){t.enabled=!LV.mute});lvVoRefresh()}return true}
 if(d.lvquit){var wasMk=LV.mk;lvLeave();view=wasMk?'studio':FRM?'friend':'duel';render();return true}
 if(d.lvst){lvW('rooms/'+LV.id+'/say',{n:lvMe(),s:d.lvst,t:{'.sv':'timestamp'}},'POST');return true}
 if(d.lvphoto){if(LV.photo){LV.photo=null;lvPhotoBtn()}else lvPickPhoto();return true}
 if(d.lvstamp){LV.stamp=LV.stamp===d.lvstamp?'':d.lvstamp;document.querySelectorAll('[data-lvstamp]').forEach(function(b){b.classList.toggle('on',b.dataset.lvstamp===LV.stamp)});return true}
 if(d.lvcol){LV.stamp='';document.querySelectorAll('[data-lvstamp]').forEach(function(b){b.classList.remove('on')});LV.col=d.lvcol;document.querySelectorAll('[data-lvcol]').forEach(function(b){b.classList.toggle('on',b.dataset.lvcol===d.lvcol)});return true}
 if(d.lvsz){LV.sz=+d.lvsz;document.querySelectorAll('[data-lvsz]').forEach(function(b){b.classList.toggle('on',b.dataset.lvsz===d.lvsz)});return true}
 if(d.lvclr){lvW('rooms/'+LV.id,{s:null,clr:Date.now()},'PATCH');return true}
 if(d.lvsave){var cv=document.getElementById('lvcv');if(cv&&ONLINE&&!FRM){var u=cv.toDataURL('image/png'),th=document.createElement('canvas');th.width=200;th.height=125;th.getContext('2d').drawImage(cv,0,0,200,125);gs('saveArt',u,'Рисунок с '+crF(LV.peer,'ой'),th.toDataURL('image/jpeg',.7)).then(function(){try{toast2('Сохранено в портфолио!')}catch(e){}}).catch(function(){})}else{try{toast2(FRM?'Рисунок сохранится у Лизы, когда она нажмёт эту кнопку':'Нет связи')}catch(e){}}return true}
 if(d.lvrev){var R=LV.room;if(!R)return true;LV.rec=0;lvW('rooms/'+LV.id,{m:null,p:null,ev:null,rev:Date.now()},'PATCH');return true}
 return false}
/* подключение */
XV.live=lvView;V2G.live='duel';
(function(){var _x=x2Click;x2Click=function(d){return lvClick(d)||_x(d)}})();

/* --- делаем игру вместе: общая Студия игродела в реальном времени --- */
function lvMkGo(){if(LV.mk)return;LV.mk=1;LV.mkReady=LV.side===0?1:0;var R=LV.room;if(R&&R.cfg&&R.cfg.j){try{GM.cfg=JSON.parse(R.cfg.j);LV.mkJ=R.cfg.j;LV.mkReady=1}catch(e){}}GM.play=0;GM.g=null;GM.msg='';MV.tab='games';
 setTimeout(function(){view='studio';render();scrollTo(0,0)},0);clearInterval(LV.mkI);
 LV.mkI=setInterval(function(){if(!LV.mk){clearInterval(LV.mkI);return}if(view!=='studio'||!LV.mkReady)return;var j;try{j=JSON.stringify(GM.cfg)}catch(e){return}if(j!==LV.mkJ){LV.mkJ=j;lvW('rooms/'+LV.id+'/cfg',{j:j,by:lvMe()})}},400)}
function lvMkApply(){var R=LV.room;if(!R||!R.cfg)return;if(R.cfg.by===lvMe()||R.cfg.j===LV.mkJ){LV.mkReady=1;return}LV.mkJ=R.cfg.j;try{GM.cfg=JSON.parse(R.cfg.j)}catch(e){return}LV.mkReady=1;
 if(view!=='studio'||GM.play)return;var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.closest('.gm2'))return;var y=scrollY;render();scrollTo(0,y)}
function lvMkWrap(inner){var R=LV.room||{},pk=lvKey(LV.peer),left=R.left&&R.left[pk],wait=R.st==='wait';
 return '<div id="lvst" class="lv-mkst"><div class="lv-mkbar"><b>🛠 Делаем игру вместе с '+esc(crF(LV.peer,'ой'))+'</b><span class="lv-live">'+(left?'● '+esc(LV.peer)+' '+(wkFem(LV.peer)?'вышла':'вышел'):'● вживую')+'</span><span class="cr-mute">всё, что меняет один, сразу видит второй</span><span class="cr-sp"></span><button class="b3" data-lvquit="1">Закончить</button></div><div id="lvvo">'+lvVoBar()+'</div>'+inner+'<div class="lv-cur" id="lvcur"><i></i><span>'+esc(LV.peer)+'</span></div></div>'}
function lvMkLaunch(){if(!LV.rt||!window.ONLINE)return '';lvStart();var L=lvOnline(),ppl=FRM?['Лиза']:crFriends();if(!ppl.length)return '';
 return '<div class="lv-mkl"><b>👫 Сделать игру вместе:</b>'+ppl.map(function(n){var on=L.indexOf(lvKey(n))>=0;return '<button class="'+(on?'b1':'b3')+'" data-lvinv="'+esc(n)+'" data-g="mk"'+(on?'':' disabled title="не в сети"')+'>'+(on?'🟢 ':'')+esc(n)+'</button>'}).join('')+'<small class="cr-mute">'+(L.length?'нажми на того, кто в сети':'позови, когда кто-то будет в портале')+'</small></div>'}
function lvMkBind(){var st=document.getElementById('lvst');if(!st||!LV.mk)return;lvShowCur();
 st.addEventListener('pointermove',function(e){var b=st.getBoundingClientRect(),n=performance.now();if(n-LV.lastCur<90)return;LV.lastCur=n;lvW('rooms/'+LV.id+'/cur/'+lvKey(lvMe()),{x:+((e.clientX-b.left)/b.width).toFixed(3),y:+((e.clientY-b.top)/b.height).toFixed(3)})})}

/* --- игры Игротеки на двоих через интернет (iframe new/ar/*.html) ---
 Регистрация (из arcade.js): lvRegisterGame('c4','🔴','Четыре в ряд','ar/c4.html')
 Протокол postMessage (только с iframe этой комнаты):
  портал → игра: {lz:'room',side:0|1,me,peer,first:0}  (side 0 — пригласивший, ходит первым; игра сбрасывается)
                 сразу после 'room' — повтор всех ходов с начала партии ({lz:'msg',d,mine:true} — свои), чтобы восстановить партию после перерисовки
                 {lz:'msg',d}  — ход/состояние от партнёра; {lz:'rematch'} — начать заново; {lz:'peerLeft'}
  игра → портал: {lz:'ready'} — после загрузки (портал ответит 'room'); {lz:'send',d} — отправить партнёру (JSON, ≤8 КБ);
                 {lz:'end',sa,sb} — итог матча (очки стороны 0 и 1), пишется в чемпионат один раз */
var LVSRC={};
function lvIsAr(g){return /^ar_/.test(g||'')}
function lvRegisterGame(id,ic,name,src){id=String(id).replace(/[^a-z0-9]/gi,'');LVG['ar_'+id]=[ic,name];LVSRC['ar_'+id]=src}
window.lvRegisterGame=lvRegisterGame;
function lvArHtml(g){return '<iframe id="lvar" class="lv-ar" src="'+esc(LVSRC[g]||'about:blank')+'" allow="autoplay"></iframe>'}
function lvArWin(){var f=document.getElementById('lvar');return f&&f.contentWindow}
function lvArPost(o){var w=lvArWin();if(w)try{w.postMessage(o,'*')}catch(e){}}
function lvArStart(){LV.evSeen={};lvArPost({lz:'room',side:LV.side,me:lvMe(),peer:LV.peer,first:0});lvArPump(1)}
function lvArPump(all){var R=LV.room;if(!R||!LV.evSeen)return;var E=R.ev||{};Object.keys(E).sort().forEach(function(k){if(LV.evSeen[k])return;LV.evSeen[k]=1;var e=E[k];if(!e)return;if(e.f!==LV.side)lvArPost({lz:'msg',d:e.d});else if(all)lvArPost({lz:'msg',d:e.d,mine:true})})}
window.addEventListener('message',function(e){var w=lvArWin();if(!w||e.source!==w||!LV.id)return;var m=e.data||{};
 if(m.lz==='ready'){lvArStart();return}
 if(m.lz==='send'){var j;try{j=JSON.stringify(m.d)}catch(_){return}if(!j||j.length>8000)return;lvW('rooms/'+LV.id+'/ev',{f:LV.side,d:m.d,t:{'.sv':'timestamp'}},'POST');return}
 if(m.lz==='end'){lvRecord(+m.sa||0,+m.sb||0)}});
