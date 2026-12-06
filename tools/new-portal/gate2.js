/* ---------- новый вход: 5 музыкальных игр по дням ---------- */
var LG=(function(){
var N=[261.63,293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];
var NM=['До','Ре','Ми','Фа','Соль','Ля','Си'];
var A=null;
function ac(){if(!A)A=new (window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume();return A}
function tn(f,d,type,vol){try{var a=ac(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime;d=d||.6;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.25,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function bl(i){tn(N[i],1.3,'sine',.28);tn(N[i]*2.01,.7,'sine',.07)}
function oops(){tn(196,.25,'square',.06);setTimeout(function(){tn(165,.3,'square',.06)},130)}
function fan(){[7,9,11,14].forEach(function(n,k){setTimeout(function(){bl(n)},k*120)})}
function R(n){return Math.floor(Math.random()*n)}
var STAR='<svg viewBox="0 0 40 40"><path d="M20 2l5.3 11.6 12.7 1.4-9.5 8.6 2.7 12.4L20 29.6 8.8 36l2.7-12.4L2 15l12.7-1.4z" fill="#fff8c4"/></svg>';
var BUN='<svg viewBox="0 0 64 78"><ellipse cx="24" cy="16" rx="6" ry="15" fill="#fff"/><ellipse cx="40" cy="16" rx="6" ry="15" fill="#fff"/><ellipse cx="24" cy="17" rx="2.6" ry="10" fill="#ffb3c7"/><ellipse cx="40" cy="17" rx="2.6" ry="10" fill="#ffb3c7"/><ellipse cx="32" cy="62" rx="20" ry="16" fill="#fff"/><circle cx="32" cy="40" r="15" fill="#fff"/><circle cx="27" cy="38" r="2.4" fill="#241a3d"/><circle cx="37" cy="38" r="2.4" fill="#241a3d"/><ellipse cx="32" cy="44" rx="3" ry="2" fill="#ff6f9b"/><ellipse cx="24" cy="45" rx="3.5" ry="2" fill="#ffb3c7"/><ellipse cx="40" cy="45" rx="3.5" ry="2" fill="#ffb3c7"/></svg>';
function DROP(c){return '<svg viewBox="0 0 64 78"><path d="M32 4C44 26 56 38 56 52a24 24 0 0 1-48 0C8 38 20 26 32 4z" fill="'+c+'"/><ellipse cx="23" cy="50" rx="5" ry="9" fill="#fff" opacity=".55"/></svg>'}
function BELL(c,w,h){return '<svg viewBox="0 0 56 60" class="lg-bell" style="width:'+w+'px;height:'+h+'px"><path d="M28 4c12 0 18 10 18 24v12l6 8H4l6-8V28C10 14 16 4 28 4z" fill="'+c+'"/><circle cx="28" cy="52" r="6" fill="#ffd84d"/><path d="M18 24q2-10 10-12" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/></svg>'}
var RAIN=['#ff2e6e','#ff8a3d','#ffd84d','#1fb36b','#3d8bff','#5a54ff','#9b5cff'];
var now=new Date(),dn=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5),HI=dn%2===0;
var V=[
 {id:'stars',k:'Звёздное небо',t:'Зажги звёзды-ноты',x:'Джинн сыграет мелодию на звёздах. Нажми их в том же порядке, и сложится созвездие.',bg:'#1d1650',ink:'#fff',g:'Привет, Лиза! Сегодня на небе спрятались звёзды-ноты. Послушай, какие звёзды поют, и зажги их по порядку.',w:'Ты собрала созвездие дня!'},
 {id:'rain',k:'Музыкальный дождь',t:'Поймай свои капли',x:'Послушай золотой колокольчик. Лови только те капли, что звенят так же, как он.',bg:'#3d8bff',ink:'#fff',g:'Привет, Лиза! Пошёл музыкальный дождик. Запомни, как звенит золотой колокольчик, и лови капли с таким же звуком.',w:'Все капли пойманы!'},
 {id:'ladder',k:'Музыкальная лесенка',t:'Пройди путь зайчика',x:'Зайчик прыгает по ступенькам-нотам. Послушай его путь и повтори прыжки.',bg:'#1fb36b',ink:'#fff',g:'Привет, Лиза! Зайчик выучил песенку и прыгает по лесенке. Послушай, куда он скачет, и проведи его так же.',w:'Зайчик дошёл до двери!'},
 {id:'xylo',k:'Ксилофон-радуга',t:'Сыграй как Джинн',x:'Джинн сыграет короткий мотив на радужном ксилофоне. Сыграй его так же.',bg:'#7b3dff',ink:'#fff',g:'Привет, Лиза! Я принёс радужный ксилофон. Сыграю тебе мотив, а ты повтори.',w:'Ты сыграла как настоящий музыкант!'},
 {id:'bub',k:'Поющие пузыри',t:HI?'Лопай высокие':'Лопай низкие',x:HI?'Пузыри поют на разные голоса. Лопай только те, что звучат высоко, тонко, как птичка.':'Пузыри поют на разные голоса. Лопай только те, что звучат низко, басом, как медведь.',bg:'#ff2e6e',ink:'#fff',g:'Привет, Лиза! Сегодня всё в пузырях. '+(HI?'Лопай только высокие, тоненькие.':'Лопай только низкие, басовитые.')+' Слушай внимательно!',w:'Все нужные пузыри лопнули!'}
];
var AD=0,cur=dn%5,prog=0,goal=4,busy=0,tm=[],seq=[],pos=0,live=0,E={};
function el(id){return document.getElementById(id)}
function later(f,ms){tm.push(setTimeout(function(){if(el('lgfd'))f()},ms))}
function stop(){tm.forEach(clearTimeout);tm=[];live=0;busy=0}
function dots(){var d=el('lgdots');if(!d)return;var h='';for(var k=0;k<goal;k++)h+='<i class="'+(k<prog?'lg-on':'')+'"></i>';d.innerHTML=h}
function setP(n){prog=n;dots()}
function msg(t){var m=el('lgmsg');if(!m)return;m.textContent=t;m.classList.add('lg-on');clearTimeout(msg.t);msg.t=setTimeout(function(){m.classList.remove('lg-on')},1600)}
function pk(){return 'lzpass'+(AD||0)}
function td(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function passed(){try{return localStorage.getItem(pk())===td()}catch(e){return false}}
function forget(){try{['lzpass0','lzpass1','lzpass2'].forEach(function(k){localStorage.removeItem(k)})}catch(e){}}
function win(){stop();try{localStorage.setItem(pk(),td())}catch(e){}fan();el('lgwt').textContent=AD?'Добро пожаловать в кабинет!':V[cur].w;el('lgwin').classList.add('lg-on');try{confetti()}catch(e){}window.__hiSaid=1;setTimeout(function(){var t=AD?'Получилось! Добро пожаловать!':'Ура, получилось! Привет, Лиза! С чего начнём?';try{if(typeof genieSay==='function'&&!AD)genieSay(t);else speak(t,{kind:'genie'})}catch(e){}},500);
 setTimeout(function(){if(el('lgwin')&&view==='pin'){view=AD===2?'friend':AD?'parent':'home';AD=0;render()}},3200)}
function wrong(t){oops();var s=el('lgst');s.classList.remove('lg-shake');void s.offsetWidth;s.classList.add('lg-shake');msg(t)}
function playSeq(){busy=1;pos=0;if(E.reset)E.reset();setP(0);msg('Слушай…');seq.forEach(function(i,k){later(function(){E.show(i);E.snd(i)},700+k*650)});later(function(){busy=0;if(E.home)E.home();msg('Теперь ты!')},700+seq.length*650+200)}
function tapRep(i){if(busy||!live)return;E.snd(i);E.show(i);if(i===seq[pos]){pos++;if(E.ok)E.ok(i);setP(pos);if(pos===seq.length){busy=1;later(win,600)}}else{busy=1;wrong('Почти! Послушай ещё раз');later(playSeq,1300)}}
function inside(){var a=[];try{var T5=tasksAll(),left=T5.filter(function(x,i){return !S.tasks[today+i]});if(left.length)a.push(['#ffe1ea','#ff2e6e','Мой день: '+left.length+' '+plural(left.length,'дело','дела','дел'),String(left[0][1]||'').replace(/^Фоксфорд,?\s*/,'').slice(0,44)]);else a.push(['#ffe1ea','#ff2e6e','Мой день','все дела сделаны!'])}catch(e){}
 try{var W=wsToday();a.push(['#fff3c4','#ff8a3d','Мастерская дня',String(W[1]).slice(0,46)+'…'])}catch(e){}
 a.push(['#e3eeff','#3d8bff','Кинозал и чтение','ролики, истории и новости']);
 return a.map(function(r){return '<div class="lg-row"><i style="background:'+r[0]+'"><svg width="26" height="26" viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="'+r[1]+'"/><path d="M9 14l3.5 3.5L19 11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg></i><div><b>'+esc(r[2])+'</b><small>'+esc(r[3])+'</small></div></div>'}).join('')}
function adRows(L){return L.map(function(r){return '<div class="lg-row"><i style="background:'+r[0]+'"><svg width="26" height="26" viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="'+r[1]+'"/><path d="M9 14l3.5 3.5L19 11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg></i><div><b>'+esc(r[2])+'</b><small>'+esc(r[3])+'</small></div></div>'}).join('')}
function adIn2(){return adRows([['#ffe1ea','#ff2e6e','Чат с Лизой','сообщения и наклейки'],['#fff3c4','#ff8a3d','Вызов на рекорд','побей её счёт'],['#e3eeff','#3d8bff','Рисунок по очереди','одна начинает, другая дорисовывает']])}
function adIn(){return [['#ffe1ea','#ff2e6e','Неделя Лизы','дела, звёзды, творчество'],['#e3eeff','#3d8bff','Кинозал','каналы, история просмотров'],['#fff3c4','#ff8a3d','Вместе','семейный чемпионат и игры вдвоём']].map(function(r){return '<div class="lg-row"><i style="background:'+r[0]+'"><svg width="26" height="26" viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="'+r[1]+'"/><path d="M9 14l3.5 3.5L19 11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg></i><div><b>'+esc(r[2])+'</b><small>'+esc(r[3])+'</small></div></div>'}).join('')}
function view2(){var v=V[cur];
 return '<div class="lgp"><div class="lg-wrap"><div class="lg-top"><div class="lg-logo">'+(typeof LOGO2!=='undefined'?LOGO2:'<i>Л</i>')+'Портал Лизы</div><span class="lg-dt">'+esc(now.toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'}))+'</span><span class="lg-sp"></span>'+(AD===2?'<button class="lg-par" id="lgout">Сменить вход</button>':AD?'<button class="lg-par" id="lgkid">← К Лизе</button>':'<button class="lg-par" data-frcode="1">Мой кабинет (не Лиза)</button><button class="lg-par" data-go="pgate">Я родитель: вход по коду</button>')+'</div>'
 +'<div class="lg-main"><section class="lg-stage" id="lgst" style="--sbg:'+v.bg+';--sink:'+v.ink+'"><div class="lg-shd"><em>'+v.k+'</em><h1>'+v.t+'</h1><p>'+v.x+'</p></div><div class="lg-field" id="lgfd"></div>'
 +'<div class="lg-ctl"><button class="lg-cb" id="lgag">'+(v.id==='rain'?'Колокольчик ещё раз':'Послушать ещё раз')+'</button><div class="lg-dots" id="lgdots"></div></div><div class="lg-msg" id="lgmsg"></div>'
 +'<div class="lg-cover" id="lgcv"><button id="lggo">Сыграть</button></div><div class="lg-win" id="lgwin"><div><b>Получилось!</b><p id="lgwt"></p><button id="lgin">'+(AD===2?'В мой кабинет':AD?'В кабинет родителей':'Войти в портал')+'</button></div></div></section>'
 +'<aside class="lg-side"><div class="lg-gc"><div class="lg-gw">'+GENIE_FULL+'</div><div class="lg-bubl">'+(AD===2?'Привет, '+esc(window.FR&&FR.name||'')+'! Сыграй мелодию дня, как Лиза, — и заходи.':AD?'Вход для взрослых: та же игра дня, что и у Лизы. Сыграйте — и кабинет откроется.':v.g)+'</div></div><div class="lg-in"><h3>'+(AD===2?'Вместе с Лизой':AD?'В кабинете':'Внутри тебя ждут')+'</h3>'+(AD===2?adIn2():AD?adIn():inside())+'</div></aside></div></div></div>'}
function bind(){stop();if(passed()){var to=AD===2?'friend':AD?'parent':'home';AD=0;setTimeout(function(){if(view==='pin'){view=to;render()}},0);return}var fd=el('lgfd');if(!fd)return;var v=V[cur];E={};
 if(v.id==='bub')el('lgag').style.display='none';
 if(v.id==='stars'){goal=4;var P=[[12,74],[25,58],[37,66],[50,47],[62,55],[75,38],[87,44]],h='<svg class="lg-lines" viewBox="0 0 100 100" preserveAspectRatio="none" id="lgln"></svg>';
  for(var q=0;q<40;q++)h+='<i style="position:absolute;left:'+R(100)+'%;top:'+R(100)+'%;width:3px;height:3px;border-radius:50%;background:#fff;opacity:'+(.3+Math.random()*.5).toFixed(2)+'"></i>';
  P.forEach(function(p,k){h+='<button class="lg-star" data-li="'+k+'" aria-label="Звезда '+NM[k]+'" style="left:'+p[0]+'%;top:'+p[1]+'%">'+STAR+'</button>'});fd.innerHTML=h;
  var all=[0,1,2,3,4,5,6];seq=[];while(seq.length<4)seq.push(all.splice(R(all.length),1)[0]);var last=null;
  E.snd=function(i){bl(7+i)};E.show=function(i){var b=fd.querySelector('[data-li="'+i+'"]');b.classList.add('lg-fl');later(function(){b.classList.remove('lg-fl')},380)};
  E.reset=function(){fd.querySelectorAll('.lg-star').forEach(function(b){b.classList.remove('lg-lit')});el('lgln').innerHTML='';last=null};
  E.ok=function(i){fd.querySelector('[data-li="'+i+'"]').classList.add('lg-lit');if(last!==null)el('lgln').insertAdjacentHTML('beforeend','<line x1="'+P[last][0]+'" y1="'+P[last][1]+'" x2="'+P[i][0]+'" y2="'+P[i][1]+'" stroke="#ffd84d" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linecap="round"/>');last=i};
  E.start=playSeq;E.tap=tapRep}
 if(v.id==='xylo'){goal=4;fd.innerHTML='<div class="lg-xy">'+RAIN.map(function(c,k){return '<button class="lg-bar" data-li="'+k+'" aria-label="'+NM[k]+'" style="background:'+c+';height:'+(100-k*6)+'%"></button>'}).join('')+'</div>';
  seq=[R(7)];while(seq.length<4){var x=R(7);if(x!==seq[seq.length-1]||Math.random()<.3)seq.push(x)}
  E.snd=function(i){tn(N[7+i],.9,'sine',.3);tn(N[7+i]*4,.15,'sine',.05)};E.show=function(i){var b=fd.querySelector('[data-li="'+i+'"]');b.classList.add('lg-fl');later(function(){b.classList.remove('lg-fl')},220)};
  E.start=playSeq;E.tap=tapRep}
 if(v.id==='ladder'){goal=4;var C=['#0d7a48','#138a55','#1a9a62','#24a86f','#2fb67c','#3bc489'],L=function(k){return 6+k*15},H=function(k){return 48+k*30};
  fd.innerHTML=C.map(function(c,k){return '<button class="lg-stp" data-li="'+k+'" aria-label="Ступенька '+NM[k]+'" style="left:'+L(k)+'%;width:14%;bottom:76px;height:'+H(k)+'px;background:'+c+'">'+NM[k]+'</button>'}).join('')+'<div class="lg-bun" id="lgbun">'+BUN+'</div>';
  var bun=el('lgbun'),go=function(k){bun.style.left=(L(k)+7)+'%';bun.style.bottom=(76+H(k)-6)+'px'};go(0);
  seq=[];var p0=0;while(seq.length<4){var y=p0+[-2,-1,1,2][R(4)];if(y<0||y>5)continue;seq.push(y);p0=y}
  E.snd=function(i){tn(N[7+i],.5,'triangle',.25)};E.show=function(i){go(i);var b=fd.querySelector('[data-li="'+i+'"]');b.classList.add('lg-fl');later(function(){b.classList.remove('lg-fl')},300)};
  E.reset=function(){go(0)};E.home=function(){later(function(){go(0)},250)};E.start=playSeq;E.tap=tapRep}
 if(v.id==='rain'){goal=3;var POOL=[7,9,11,12,14],T=POOL[R(5)];
  fd.innerHTML='<div style="position:absolute;left:50%;bottom:70px;margin-left:-45px;width:90px;height:96px" id="lggb">'+BELL('#ffb020',90,96)+'</div><div class="lg-bells" style="bottom:70px">'+[0,1,2,3].map(function(k){return '<span style="width:44px;opacity:.55;'+(k===2?'margin-left:120px':'')+'">'+BELL(['#bfe9ff','#ffd1e1','#d8caff','#c8f5dc'][k],44,48)+'</span>'}).join('')+'</div>';
  var ringG=function(){bl(T);var b=fd.querySelector('#lggb svg');b.classList.remove('lg-ring');void b.offsetWidth;b.classList.add('lg-ring')};
  var spawn=function(){if(!live)return;var n=T;if(Math.random()>=.45){var o=POOL.filter(function(z){return z!==T});n=o[R(o.length)]}
   var d=document.createElement('button');d.className='lg-drop';d.setAttribute('aria-label','Капля');d.dataset.n=n;d.style.left=(10+R(80))+'%';d.innerHTML=DROP(['#bfe9ff','#e3f4ff','#9fd8ff'][R(3)]);d.addEventListener('animationend',function(){d.remove()});fd.appendChild(d);bl(n);later(spawn,1500+R(500))};
  E.start=function(){fd.style.setProperty('--h',fd.clientHeight+'px');msg('Звук колокольчика');ringG();later(ringG,1200);later(spawn,2600)};E.again=ringG;
  E.tapEl=function(b){if(!b.classList.contains('lg-drop')||b.classList.contains('lg-ok'))return;if(+b.dataset.n===T){b.classList.add('lg-ok');ringG();setP(prog+1);if(prog>=goal)later(win,500)}else{wrong('Это другой звук');b.remove()}}}
 if(v.id==='bub'){goal=5;var LO=[0,1,2,3,4],HH=[10,11,12,13,14];
  var sp=function(){if(!live)return;var isH=Math.random()<.5,n=(isH?HH:LO)[R(5)],b=document.createElement('button');b.className='lg-bub';b.setAttribute('aria-label','Пузырь');b.dataset.h=isH?1:0;b.style.left=(10+R(80))+'%';b.style.setProperty('--c',['#ffd84d','#9b5cff','#3db8ff','#1fb36b','#ff8a3d'][R(5)]);
   b.addEventListener('animationend',function(){b.remove()});fd.appendChild(b);tn(N[n],.7,'sine',.3);later(sp,1100+R(500))};
  E.start=function(){fd.style.setProperty('--h',fd.clientHeight+'px');msg(HI?'Только высокие!':'Только низкие!');later(sp,600)};
  E.tapEl=function(b){if(!b.classList.contains('lg-bub')||b.classList.contains('lg-ok'))return;if((b.dataset.h==='1')===HI){b.classList.add('lg-ok');tn(1500,.08,'sine',.2);setP(prog+1);if(prog>=goal)later(win,400)}else{wrong(HI?'Это низкий звук':'Это высокий звук');b.classList.add('lg-ok')}}}
 setP(0);
 var ko=el('lgout');if(ko)ko.onclick=function(e){e.stopPropagation();try{localStorage.removeItem('pcode');localStorage.removeItem('lzmember')}catch(_){}location.reload()};
 var kb=el('lgkid');if(kb)kb.onclick=function(e){e.stopPropagation();AD=0;render()};
 el('lgin').onclick=function(e){e.stopPropagation();view=AD===2?'friend':AD?'parent':'home';AD=0;render()};
 el('lggo').onclick=function(e){e.stopPropagation();ac();el('lgcv').style.display='none';live=1;try{gTalk(v.g)}catch(x){}E.start()};
 el('lgag').onclick=function(e){e.stopPropagation();if(!live)return;if(E.again)E.again();else if(!busy)playSeq()};
 fd.onpointerdown=function(e){var b=e.target.closest('button');if(!b||!live)return;e.preventDefault();if(E.tapEl)E.tapEl(b);else if(b.dataset.li!==undefined)E.tap(+b.dataset.li)};
}
return {view:view2,bind:bind,stop:stop,pick:function(i){cur=i},adult:function(v){AD=v===2?2:v?1:0},forget:forget};
})();
