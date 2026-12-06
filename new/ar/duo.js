/* Общая обвязка игр на двоих: выбор режима, чей ход, конец партии, связь с комнатой «Вместе» через родителя.
   Игра задаёт: DUO.init({id,title,rules,ai:true|false,start(),apply(m,p),aiMove(level)}).
   Ход: игра проверяет, что ход можно сделать, и зовёт DUO.play(m). Конец: DUO.end(победитель 0|1|-1 ничья). */
(function(){
var css='.duo-ov{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(255,247,242,.86);z-index:50;font-family:Manrope,system-ui,sans-serif}.duo-ov[hidden]{display:none}'
+'.duo-c{background:#fff;border-radius:26px;padding:24px;max-width:360px;width:calc(100% - 32px);text-align:center;box-shadow:0 20px 50px -20px rgba(36,26,61,.4);color:#241a3d}'
+'.duo-c h1{font-size:28px;margin:0 0 8px}.duo-c p{color:#6b6280;margin:0 0 16px;line-height:1.4}'
+'.duo-b{display:block;width:100%;border:0;border-radius:16px;padding:14px;margin:8px 0;font:800 16px Manrope,system-ui,sans-serif;cursor:pointer;color:#fff;background:#ff2e6e}'
+'.duo-b.v{background:#7b3dff}.duo-b.g{background:#1fb36b}.duo-b.s{background:#f1ecf6;color:#241a3d}'
+'.duo-row{display:flex;gap:8px}.duo-row .duo-b{flex:1}'
+'.duo-bar{display:flex;align-items:center;justify-content:center;gap:10px;font:800 16px Manrope,system-ui,sans-serif;color:#241a3d;padding:8px}'
+'.duo-p{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:14px;background:#fff;opacity:.45;transition:.2s}.duo-p.on{opacity:1;box-shadow:0 0 0 3px currentColor}'
+'.duo-p i{width:16px;height:16px;border-radius:50%;display:inline-block}.duo-p b{color:#241a3d}'
+'.duo-b.s.on{background:#241a3d;color:#fff}.duo-m{border:0;background:#f1ecf6;border-radius:12px;padding:8px 12px;font:800 14px Manrope,system-ui,sans-serif;cursor:pointer;color:#241a3d}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var D=window.DUO={mode:null,me:0,turn:0,over:false,lvl:1,net:false,col:['#ff2e6e','#7b3dff'],names:['Игрок 1','Игрок 2'],busy:false};
var G=null,ov,bar,seq=0;
var SPN=['🐢 Медленно','🚶 Нормально','🐇 Быстро'];D.spd=+(localStorage.getItem('ar-spd')||0);if(!(D.spd>=0&&D.spd<=2))D.spd=0;
D.rate=function(){return G&&G.speeds?G.speeds[D.spd]:1};
function spdRow(){return G.speeds?'<div class="duo-row" style="margin-bottom:6px">'+SPN.map(function(n,i){return '<button class="duo-b s'+(D.spd===i?' on':'')+'" data-spd="'+i+'" style="padding:10px 6px;font-size:13px">'+n+'</button>'}).join('')+'</div>':''}
/* шаги игры с постоянной частотой: скорость не зависит от экрана 60/120/144 Гц */
D.loop=function(step,draw,hz){var acc=0,lt=0;function f(t){if(!lt)lt=t;acc+=Math.min(200,t-lt);lt=t;var iv=1000/(hz*D.rate());while(acc>=iv){step();acc-=iv}draw();requestAnimationFrame(f)}requestAnimationFrame(f)};
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function menu(){var h='<div class="duo-c"><h1>'+G.title+'</h1><p>'+G.rules+'</p>'+spdRow()
 +'<button class="duo-b" data-m="hot">👭 Вдвоём на одном экране</button>'
 +(G.ai?'<div class="duo-row"><button class="duo-b v" data-m="ai0">🤖 Компьютер: легко</button><button class="duo-b v" data-m="ai1">🤖 Трудно</button></div>':'')
 +(G.net!==false?'<p style="margin:12px 0 0;font-size:13px">🌍 С подружкой через интернет: «Вместе» → «Играть через интернет».</p>':'')+'</div>';
 ov.innerHTML=h;ov.hidden=false}
D.init=function(g){G=g;ov=el('<div class="duo-ov"></div>');document.body.appendChild(ov);
 bar=document.getElementById('duo-bar');
 ov.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.spd!=null){D.spd=+b.dataset.spd;localStorage.setItem('ar-spd',D.spd);menu();return}var m=b.dataset.m;
  if(m==='hot')go('hot',0);else if(m==='ai0'||m==='ai1'){D.lvl=+m[2];go('ai',0)}else if(m==='again'){if(D.mode==='net')up({lz:'send',d:{t:'again'}});go(D.mode,D.mode==='net'?D.me:0)}else if(m==='menu'){D.mode=null;menu()}});
 menu();up({lz:'ready'})};
function up(o){try{parent.postMessage(o,'*')}catch(e){}}
function go(mode,me){D.mode=mode;D.me=me;D.turn=0;D.over=false;seq=0;
 D.names=mode==='ai'?['Ты','Компьютер']:mode==='net'?(me===0?['Ты','Подружка']:['Подружка','Ты']):['Игрок 1','Игрок 2'];
 ov.hidden=true;G.start();D.draw();D.kick()}
D.draw=function(){if(!bar)return;bar.innerHTML=[0,1].map(function(p){return '<span class="duo-p'+(D.turn===p&&!D.over?' on':'')+'" style="color:'+D.col[p]+'"><i style="background:'+D.col[p]+'"></i><b>'+D.names[p]+'</b></span>'}).join('')+(G.speeds?'<button class="duo-m" id="duo-spd" title="Скорость">'+SPN[D.spd]+'</button>':'')+'<button class="duo-m" id="duo-menu">Меню</button>';var sb=document.getElementById('duo-spd');if(sb)sb.onclick=function(){D.spd=(D.spd+1)%3;localStorage.setItem('ar-spd',D.spd);D.draw();sb.blur()};
 document.getElementById('duo-menu').onclick=function(){if(D.mode==='net')return;D.mode=null;menu()};var mb=document.getElementById('duo-menu');if(D.mode==='net')mb.style.display='none'};
/* можно ли сейчас ходить с этого экрана */
D.mine=function(){if(D.over||!D.mode||D.busy)return false;if(D.mode==='hot')return true;return D.turn===D.me};
D.play=function(m){if(D.mode==='net')up({lz:'send',d:{t:'mv',m:m}});seq++;G.apply(m,D.turn);if(!D.over){D.draw();D.kick()}};
D.next=function(p){D.turn=p==null?1-D.turn:p};
D.kick=function(){if(D.mode==='ai'&&D.turn===1&&!D.over){D.busy=true;setTimeout(function(){var m=G.aiMove(D.lvl);D.busy=false;if(m!=null&&!D.over){seq++;G.apply(m,1);if(!D.over){D.draw();D.kick()}}},450)}};
D.end=function(w){D.over=true;D.draw();var t=w<0?'Ничья!':D.mode==='ai'?(w===0?'Ты победила! 🎉':'Компьютер выиграл'):D.mode==='net'?(w===D.me?'Ты победила! 🎉':'Подружка победила!'):(D.names[w]+' победил!');
 if(D.mode==='net'){if(D.me===0)up({lz:'end',sa:w===0?1:0,sb:w===1?1:0})}else up({ar:'score',game:G.id,score:w===0&&D.mode==='ai'?1:0});
 beep(w<0?440:660,.2);setTimeout(function(){beep(880,.2)},150);
 setTimeout(function(){ov.innerHTML='<div class="duo-c"><h1>'+t+'</h1><p>'+(G.result?G.result():'')+'</p><button class="duo-b" data-m="again">Ещё раз</button><button class="duo-b s" data-m="menu">Меню</button></div>';ov.hidden=false},700)};
addEventListener('message',function(e){var o=e.data;if(!o||!o.lz)return;
 if(o.lz==='room'){D.peer=o.peer&&(o.peer.n||o.peer.name||(typeof o.peer==='string'?o.peer:''))||'';go('net',o.side===1?1:0)}
 else if(o.lz==='rematch'&&D.mode==='net'){go('net',D.me)}
 else if(o.lz==='msg'&&D.mode==='net'){var m=o.d||{};if(m.t==='again'){go('net',D.me)}else if(m.t==='mv'&&!D.over){seq++;G.apply(m.m,D.turn);if(!D.over)D.draw()}}
 else if(o.lz==='peerLeft'&&D.mode==='net'&&!D.over){D.over=true;ov.innerHTML='<div class="duo-c"><h1>Подружка вышла</h1><p>Партия закончилась.</p></div>';ov.hidden=false}});
var AC=null;var beep=D.beep=function(f,d){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.07,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d+.05);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d+.06)}catch(e){}};
})();
