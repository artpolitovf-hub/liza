/* Общее меню перед игрой: GM.menu({ic,t,sub,set:[{lb,a,v,it:[[знач,'текст']]}],modes:[{go,k,ic,t,d}],help,extra,h}) возвращает HTML.
   Кнопки используют те же data-атрибуты, что и раньше, поэтому обработчики игр не меняются. */
var GM={theme:function(acc,g1,g2){var s=document.documentElement.style;s.setProperty('--acc',acc);s.setProperty('--g1',g1||acc);s.setProperty('--g2',g2||acc)},
 menu:function(o){var h='<div class="gm-hd"><div class="gm-ic">'+o.ic+'</div><div><h1>'+o.t+'</h1>'+(o.sub?'<div class="gm-sub">'+o.sub+'</div>':'')+'</div></div>';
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
addEventListener('message',function(e){var m=e.data;if(!m||m.ar!=='got')return;
 if(m.n>0)GM.toast('<b>+'+m.n+' ⭐</b> в копилку'+(m.st?' · всего '+m.st:''));
 (m.badges||[]).forEach(function(b,i){setTimeout(function(){GM.toast('<span class="gm-bd">'+b[0]+'</span> Новый значок: <b>'+b[1]+'</b>')},900+i*1400)});
 if(m.cap)GM.toast('На сегодня звёзды в этой игре кончились. Попробуй другую игру!')});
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
