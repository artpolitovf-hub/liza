/* Общее меню перед игрой: GM.menu({ic,t,sub,set:[{lb,a,v,it:[[знач,'текст']]}],modes:[{go,k,ic,t,d}],help,extra,h}) возвращает HTML.
   Кнопки используют те же data-атрибуты, что и раньше, поэтому обработчики игр не меняются. */
var GM={theme:function(acc,g1,g2){var s=document.documentElement.style;s.setProperty('--acc',acc);s.setProperty('--g1',g1||acc);s.setProperty('--g2',g2||acc)},
 menu:function(o){var h='<div class="gm-hd"><div class="gm-ic">'+o.ic+'</div><div><h1>'+o.t+'</h1>'+(o.sub?'<div class="gm-sub">'+o.sub+'</div>':'')+'</div><button class="gm-say" data-gmsay="1" title="Звёздик расскажет">🔊</button></div>';
  if(o.set&&o.set.length)h+='<div class="gm-set">'+o.set.map(function(s){return '<div class="gm-row"><div class="gm-lb">'+s.lb+'</div><div class="gm-seg">'+s.it.map(function(i){return '<button class="ch'+(String(i[0])===String(s.v)?' on':'')+'" data-'+s.a+'="'+i[0]+'">'+i[1]+'</button>'}).join('')+'</div></div>'}).join('')+'</div>';
  if(o.modes&&o.modes.length)h+='<div class="gm-h">'+(o.h||'Как играем?')+'</div><div class="gm-modes">'+o.modes.map(function(m){return '<button class="gm-mode gm-'+(m.k||'ai')+'" data-go="'+m.go+'"><span class="gm-pic">'+m.ic+'</span><b>'+m.t+'</b>'+(m.d?'<small>'+m.d+'</small>':'')+'</button>'}).join('')+'</div>';
  var xr=GM.skinRow?GM.skinRow()+GM.fieldRow():'';if(xr)h=h.replace(/<div class="gm-h">|$/,function(m){return (h.indexOf('gm-set')>=0?'':'')+'<div class="gm-set gm-me">'+xr+'</div>'+m});
  if(o.extra)h+=o.extra;
  if(o.help)h+='<details class="gm-help"><summary>❓ Как играть</summary><div class="hint">'+o.help+'</div></details>';
  return h},
 dif:function(v){return {lb:'Сложность',a:'dif',v:v,it:[[0,'🐣 Лёгкий'],[1,'🙂 Средний'],[2,'🔥 Трудный']]}},
 hint:function(v){return {lb:'Подсказки',a:'hint',v:v?1:0,it:[[1,'💡 Есть'],[0,'Без них']]}},
 wait:function(){return '<div class="gm-wait">⏳ Ждём, когда подружка начнёт…</div>'}};
/* ---------- Копилка звёзд: награды, свой цвет, поля ----------
   Игра шлёт в портал {ar:'stars',game,n,ev,once}; портал считает звёзды и значки и отвечает {ar:'got',n,badges}. */
GM.SK=[['','Как в игре',0],['#ff4fa3','Розовый',0],['#7b3dff','Фиолетовый',0],['#1fb36b','Изумрудный',15],['#ff8a3d','Апельсин',30],['#2fb8ff','Небо',50],['#ffc21f','Золото',80],['#e03131','Рубин',120],['#00c2a8','Бирюза',170],['#8a5a3b','Шоколад',230]];
GM.P=function(){try{return parent!==window&&parent.LZAR?parent:null}catch(e){return null}};
GM.W=function(){var p=GM.P();try{return p&&p.LZAR.get()||{}}catch(e){return {}}};
GM.total=function(){return +(GM.W().st||0)};
GM.saveW=function(k,v){var p=GM.P();if(p)try{p.LZAR.set(k,v)}catch(e){}};
GM.toast=function(h){var t=document.createElement('div');t.className='gm-toast';t.innerHTML=h;document.body.appendChild(t);setTimeout(function(){t.classList.add('out')},2300);setTimeout(function(){t.remove()},2800)};
GM.award=function(g,n,ev,once){try{if(GM.P())parent.postMessage({ar:'stars',game:g,n:n|0,ev:ev||'',once:once||''},'*')}catch(e){}};
GM.end=function(g,w){var m=window.MODE,d=+window.dif||0,n=0,ev='';
 if(m==='ai'){if(w===0){n=[1,2,3][d]||1;ev='ai'+d}else ev='ail'}else if(m==='net'){n=2;ev='net'}else if(m){n=1;ev='duo'}
 GM.award(g,n,ev)};
/* свой цвет игрока: меняет PC[0] */
GM.near=function(a,b){function h(c){c=c.replace('#','');return [0,2,4].map(function(i){return parseInt(c.substr(i,2),16)})}try{var x=h(a),y=h(b);return Math.abs(x[0]-y[0])+Math.abs(x[1]-y[1])+Math.abs(x[2]-y[2])<170}catch(e){return false}};
GM.skin=function(){var PC=window.PC;if(!PC||GM.noSkin)return;if(!GM.pc)GM.pc=PC.slice();var c=GM.W().skin||'';PC[0]=c||GM.pc[0];PC[1]=GM.pc[1];
 if(c&&GM.near(c,PC[1]))PC[1]=GM.near(c,'#2f8bff')?'#ff8a3d':'#2f8bff'};
GM.skinRow=function(){if(!window.PC||GM.noSkin||!GM.P())return '';var st=GM.total(),cur=GM.W().skin||'',L=GM.SK.filter(function(s){return st>=s[2]});if(L.length<2)return '';
 return '<div class="gm-row"><div class="gm-lb">Мой цвет</div><div class="gm-seg gm-sk">'+L.map(function(s){return '<button class="ch'+(s[0]===cur?' on':'')+'" data-gmskin="'+s[0]+'" title="'+s[1]+'">'+(s[0]?'<i style="background:'+s[0]+'"></i>':'🎲')+'</button>'}).join('')+'</div></div>'};
/* поля: GM.fields(game,[{n,need,v}],apply) — возвращает выбранное значение */
GM.FL={};
GM.fields=function(g,list,apply){GM.FL[g]={l:list,f:apply};GM.fg=g;var i=+((GM.W().fld||{})[g]||0);if(!list[i]||GM.total()<list[i].need)i=0;return list[i].v};
GM.fieldRow=function(){var g=GM.fg,F=g&&GM.FL[g];if(!F||!GM.P())return '';var st=GM.total(),cur=+((GM.W().fld||{})[g]||0);
 return '<div class="gm-row"><div class="gm-lb">Поле</div><div class="gm-seg">'+F.l.map(function(x,i){return st>=x.need?'<button class="ch'+(i===cur?' on':'')+'" data-gmfld="'+i+'">'+x.n+'</button>':'<button class="ch lk" disabled title="Откроется за '+x.need+' ⭐">🔒 '+x.need+'⭐</button>'}).join('')+'</div></div>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-gmskin],[data-gmfld]');if(!b)return;e.stopPropagation();e.preventDefault();
 var seg=b.parentNode;[].forEach.call(seg.children,function(x){x.classList.toggle('on',x===b)});
 if(b.dataset.gmskin!=null){GM.saveW('skin',b.dataset.gmskin);GM.skin()}
 else{var g=GM.fg,W=GM.W(),fl=Object.assign({},W.fld||{});fl[g]=+b.dataset.gmfld;GM.saveW('fld',fl);var F=GM.FL[g];if(F&&F.f)F.f(F.l[+b.dataset.gmfld].v)}},true);
document.addEventListener('DOMContentLoaded',function(){GM.skin()});
/* ---------- Звёздик: талисман-проводник, говорит голосом (Лизе меньше читать) ---------- */
GM.STAR='<svg class="gm-st" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="gmsg" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6b8"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#f5a300"/></radialGradient></defs>'
 +'<path d="M50 6c3 0 5 2 6.5 5l9 18 20 3c6 1 8 8 3.5 12L74 58l3.5 20c1 6-5 10-10.5 7L50 75.5 33 85c-5.5 3-11.5-1-10.5-7L26 58 11 44c-4.5-4-2.5-11 3.5-12l20-3 9-18C45 8 47 6 50 6z" fill="url(#gmsg)" stroke="#e39500" stroke-width="2.5" stroke-linejoin="round"/>'
 +'<g class="gm-eye"><ellipse cx="40" cy="47" rx="4.2" ry="5.6" fill="#2b1d3d"/><ellipse cx="60" cy="47" rx="4.2" ry="5.6" fill="#2b1d3d"/><circle cx="41.5" cy="45" r="1.6" fill="#fff"/><circle cx="61.5" cy="45" r="1.6" fill="#fff"/></g>'
 +'<ellipse cx="32" cy="57" rx="5" ry="3" fill="#ff8fb1" opacity=".7"/><ellipse cx="68" cy="57" rx="5" ry="3" fill="#ff8fb1" opacity=".7"/>'
 +'<path class="gm-mo" d="M43 58q7 7 14 0" fill="#c2185b" stroke="#2b1d3d" stroke-width="2.2" stroke-linecap="round"/></svg>';
GM.V=function(){try{return localStorage.getItem('ar-voice')!=='0'}catch(e){return true}};
GM.pal=function(){if(GM.pe)return GM.pe;var d=document.createElement('div');d.className='gm-pal';d.innerHTML='<div class="gm-bub"></div>'+GM.STAR;document.body.appendChild(d);
 d.onclick=function(e){e.stopPropagation();if(GM.lastS)GM.speak(GM.lastS)};GM.pe=d;return d};
GM.clean=function(t){return String(t).replace(/<[^>]+>/g,' ').replace(/[\u{1F000}-\u{1FAFF}☀-➿️‍⭐]/gu,'').replace(/\s+/g,' ').trim()};
GM.say=function(html,speech,ms){var d=GM.pal();d.querySelector('.gm-bub').innerHTML=html;d.classList.add('on');GM.lastS=speech||GM.clean(html);clearTimeout(GM.st);
 GM.st=setTimeout(function(){d.classList.remove('on')},ms||Math.max(3800,GM.lastS.length*75));if(GM.V())GM.speak(GM.lastS)};
GM.voice=null;GM.pickV=function(){try{var v=speechSynthesis.getVoices().filter(function(x){return /^ru/i.test(x.lang)});GM.voice=v.filter(function(x){return /Google/i.test(x.name)})[0]||v.filter(function(x){return /Milena|Irina|Svetlana|Dariya|female/i.test(x.name)})[0]||v[0]||null}catch(e){}};
try{GM.pickV();speechSynthesis.onvoiceschanged=GM.pickV}catch(e){}
GM.speak=function(t){try{if(!window.speechSynthesis)return;var s=speechSynthesis;s.cancel();var u=new SpeechSynthesisUtterance(GM.clean(t));u.lang='ru-RU';if(GM.voice)u.voice=GM.voice;u.rate=1.02;u.pitch=1.35;
 var p=GM.pe;if(p)p.classList.add('talk');u.onend=u.onerror=function(){if(p)p.classList.remove('talk')};s.speak(u)}catch(e){}};
GM.stars=function(n){return n===1?'звезда':n>1&&n<5?'звезды':'звёзд'};
/* реплики на конец игры: GM.end кладёт фразу, ответ портала добавляет звёзды */
GM.endSay=function(m,w){var L=m==='ai'?(w===0?['Ура! Ты победила!','Победа! Вот это ход!','Здорово! Компьютер повержен!']:w<0?['Ничья! Почти получилось.']:['Компьютер сегодня сильный. Попробуй ещё раз!','Ничего, в следующий раз получится!']):['Здорово поиграли вместе!','Отличная игра!'];
 GM.pend=L[Math.floor(Math.random()*L.length)];clearTimeout(GM.pt);GM.pt=setTimeout(function(){if(GM.pend){GM.say(GM.pend);GM.pend=null}},700)};
(function(){var e0=GM.end;GM.end=function(g,w){GM.endSay(window.MODE,w);e0(g,w)}})();
addEventListener('message',function(e){var m=e.data;if(!m||m.ar!=='got')return;var t=GM.pend||'',n=m.n|0;GM.pend=null;clearTimeout(GM.pt);
 if(n>0)t+=(t?' ':'')+'<b>+'+n+' ⭐</b> в копилку!';var sp=GM.clean(t.replace('<b>+'+n+' ⭐</b>','Плюс '+n+' '+GM.stars(n)));
 (m.badges||[]).forEach(function(b){t+='<br><span class="gm-bd">'+b[0]+'</span> Новый значок: <b>'+b[1]+'</b>!';sp+=' И новый значок: '+b[1]+'!'});
 if(m.cap&&!n)t+=(t?'<br>':'')+'На сегодня звёзды в этой игре кончились. Попробуй другую!';
 if(t)GM.say(t,m.cap&&!n?GM.clean(t):sp)});
/* «Как играть» и режимы голосом: кнопка 🔊 в меню, подсказка при наведении мышкой */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-gmsay]');if(!b)return;e.stopPropagation();e.preventDefault();var c=b.closest('.card');
 var t=c?[].map.call(c.querySelectorAll('.gm-hd h1,.gm-sub'),function(x){return x.textContent}).join('. '):'';var h=c&&c.querySelector('.gm-help .hint');GM.say(GM.HELLO||'Привет! Я Звёздик.',GM.clean(t+'. '+(h?h.textContent:'')))},true);
document.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse'||!GM.V())return;var b=e.target.closest&&e.target.closest('.gm-mode');if(!b||b===GM.hov)return;GM.hov=b;clearTimeout(GM.ht);
 GM.ht=setTimeout(function(){if(GM.hov===b&&navigator.userActivation&&navigator.userActivation.hasBeenActive)GM.speak(b.textContent)},350)});
document.addEventListener('pointerout',function(e){if(GM.hov&&!(e.relatedTarget&&GM.hov.contains(e.relatedTarget)))GM.hov=null});
/* истории: GM.story(key,i,text) — говорит один раз за открытие игры */
GM.told={};GM.story=function(k,t){if(GM.told[k]||!t)return;GM.told[k]=1;GM.sq=k;var n=0;function w(){if(GM.sq!==k)return;if(document.querySelector('#gmov:not([hidden]),#ov:not([hidden])')&&n++<240){setTimeout(w,500);return}setTimeout(function(){if(GM.sq===k)GM.say(t)},350)}setTimeout(w,60)};
/* ---------- Фоновая музыка (своя, генерируется на ходу) и переключатели 🎵 / 🗣️ ---------- */
GM.MOOD={blocks:[62,100,'square'],'2048':[65,84,'triangle'],boxes:[60,80,'triangle'],golf:[67,88,'triangle'],hockey:[64,112,'square'],pong:[62,108,'square'],trails:[57,116,'sawtooth'],four:[60,90,'triangle'],dots:[65,84,'sine'],reversi:[57,76,'sine'],five:[62,80,'sine']};
GM.M={on:false,ac:null,t:0,step:0,iv:0};
GM.mOn=function(){try{return localStorage.getItem('ar-music')!=='0'}catch(e){return true}};
GM.game=(location.pathname.split('/').pop()||'').replace('.html','');
GM.mStart=function(){var M=GM.M;if(M.on||!GM.mOn()||document.hidden)return;try{M.ac=M.ac||new (window.AudioContext||window.webkitAudioContext)();if(M.ac.state==='suspended')M.ac.resume();
 M.g=M.g||(function(){var g=M.ac.createGain();g.gain.value=.5;var f=M.ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2600;g.connect(f);f.connect(M.ac.destination);return g})();
 M.on=true;M.t=M.ac.currentTime+.1;M.step=0;M.iv=setInterval(GM.mTick,90)}catch(e){}};
GM.mStop=function(){var M=GM.M;M.on=false;clearInterval(M.iv)};
GM.mNote=function(midi,t,d,type,vol){var M=GM.M,o=M.ac.createOscillator(),g=M.ac.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(midi-69)/12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.04,d/4));g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(M.g);o.start(t);o.stop(t+d+.05)};
GM.mTick=function(){var M=GM.M;if(!M.on)return;var mo=GM.MOOD[GM.game]||[62,90,'triangle'],root=mo[0],e8=60/mo[1]/2,PR=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],PEN=[0,2,4,7,9,12,14,16];
 while(M.t<M.ac.currentTime+.4){var bar=Math.floor(M.step/8)%4,ch=PR[bar],s=M.step%8;
  if(s===0){ch.forEach(function(n){GM.mNote(root-12+n,M.t,e8*8,'sine',.022)});GM.mNote(root-24+ch[0],M.t,e8*3,'triangle',.05)}
  if(s===4)GM.mNote(root-24+ch[0]+(bar%2?7:0),M.t,e8*3,'triangle',.04);
  var rnd=Math.sin(M.step*12.9898+GM.game.length*78.233)*43758.5453;rnd-=Math.floor(rnd);
  if(s%2===0||rnd>.55){var n=s%2===0?ch[(s/2)%3]:PEN[Math.floor(rnd*PEN.length)];GM.mNote(root+n,M.t,e8*1.6,mo[2],mo[2]==='sine'?.03:mo[2]==='triangle'?.028:.012)}
  M.t+=e8;M.step++}};
document.addEventListener('pointerdown',function(){GM.mStart()},true);
document.addEventListener('keydown',function(){GM.mStart()},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)GM.mStop();else if(GM.M.ac)GM.mStart()});
GM.tbar=function(){var t=document.querySelector('body>.top');if(!t){t=document.createElement('div');t.className='top gm-own';document.body.appendChild(t)}if(t.querySelector('.gm-tg'))return;var inner=false;
 function mk(id,ic,off,ti){var b=document.createElement('button');b.className='gm-tg'+(inner?' btn':'');b.id=id;b.title=ti;b.textContent=ic;if(off)b.classList.add('off');t.insertBefore(b,t.firstChild);return b}
 var v=mk('gmv','🗣️',!GM.V(),'Голос Звёздика'),m=mk('gmm','🎵',!GM.mOn(),'Музыка');
 m.onclick=function(e){e.stopPropagation();var on=!GM.mOn();try{localStorage.setItem('ar-music',on?'1':'0')}catch(_){}m.classList.toggle('off',!on);if(on)GM.mStart();else GM.mStop();m.blur()};
 v.onclick=function(e){e.stopPropagation();var on=!GM.V();try{localStorage.setItem('ar-voice',on?'1':'0')}catch(_){}v.classList.toggle('off',!on);if(on)GM.say('Я снова с тобой!');else try{speechSynthesis.cancel()}catch(_){}v.blur()}};
document.addEventListener('DOMContentLoaded',GM.tbar);
/* ---------- Красивый итог игры: кубок/рукопожатие, конфетти, звёзды из копилки ---------- */
GM.mood=function(t){if(/Ничья|Поровну/i.test(t))return 'draw';if(/Компьютер (победил|выиграл|собрал)|Ходов больше нет|проиграла|Попробуй ещё/i.test(t))return 'lose';
 if(/победил|выиграл|Ура|пройден|Готово|Отличн|команда|Рекорд|Молодец|собрала/i.test(t))return 'win';return 'mid'};
GM.confetti=function(){var c=document.createElement('canvas'),x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,P=[],C=['#ff4fa3','#ffd23f','#3ddcff','#7b3dff','#1fb36b','#ff8a3d'];c.className='gm-cf';document.body.appendChild(c);
 for(var i=0;i<140;i++)P.push({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,a:Math.random()*6,va:(Math.random()-.5)*.3,c:C[i%C.length]});
 var t0=performance.now();(function f(t){var k=(t-t0)/1000;x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=Math.max(0,1-k/2.6);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});
  if(k<2.6)requestAnimationFrame(f);else c.remove()})(t0)};
GM.got=null;
GM.chips=function(){var s=document.getElementById('gmrs'),g=GM.got;if(!s||!g||performance.now()-g.t>9000||s.dataset.n)return;s.dataset.n=1;
 var h='';if(g.n>0)h+='<span class="gm-chip">+'+g.n+' ⭐</span>';(g.b||[]).forEach(function(b){h+='<span class="gm-chip gm-cb">'+b[0]+' '+b[1]+'</span>'});s.innerHTML=h};
GM.scan=function(){[].forEach.call(document.querySelectorAll('.ov'),function(o){if(o.hidden||getComputedStyle(o).display==='none')return;var c=o.querySelector('.card');if(!c||c.querySelector('.gm-hd'))return;var h1=c.querySelector('h1');if(!h1)return;
  var md=GM.mood(c.textContent),r=c.querySelector('.gm-rh');if(md==='mid')return;
  if(!r){r=document.createElement('div');r.className='gm-rh';c.insertBefore(r,c.firstChild);var s=document.createElement('div');s.id='gmrs';s.className='gm-rs';h1.parentNode.insertBefore(s,h1.nextSibling)}
  var key=md+'|'+h1.textContent+'|'+(c.textContent.length);if(r.dataset.k===key)return;r.dataset.k=key;r.className='gm-rh gm-'+md;r.textContent=md==='win'?'🏆':md==='draw'?'🤝':'💪';c.classList.add('gm-res');
  var s2=document.getElementById('gmrs');if(s2){s2.innerHTML='';delete s2.dataset.n}
  r.style.animation='none';void r.offsetWidth;r.style.animation='';if(md==='win')GM.confetti();setTimeout(GM.chips,300)})};
new MutationObserver(function(){clearTimeout(GM.sct);GM.sct=setTimeout(GM.scan,60)}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','style']});
addEventListener('message',function(e){var m=e.data;if(!m||m.ar!=='got')return;GM.got={n:m.n|0,b:m.badges||[],t:performance.now()};setTimeout(GM.chips,50)});
/* если внизу есть сенсорные кнопки (#pad), поднимаем панель 🎵🗣️🔊 над ними */
setInterval(function(){var p=document.getElementById('pad');document.body.classList.toggle('gm-pad',!!p&&p.style.display!=='none'&&p.offsetHeight>0)},400);
