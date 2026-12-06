/* Общее меню перед игрой: GM.menu({ic,t,sub,set:[{lb,a,v,it:[[знач,'текст']]}],modes:[{go,k,ic,t,d}],help,extra,h}) возвращает HTML.
   Кнопки используют те же data-атрибуты, что и раньше, поэтому обработчики игр не меняются. */
var GM={theme:function(acc,g1,g2){var s=document.documentElement.style;s.setProperty('--acc',acc);s.setProperty('--g1',g1||acc);s.setProperty('--g2',g2||acc)},
 menu:function(o){var h='<div class="gm-hd"><div class="gm-ic">'+o.ic+'</div><div><h1>'+o.t+'</h1>'+(o.sub?'<div class="gm-sub">'+o.sub+'</div>':'')+'</div></div>';
  if(o.set&&o.set.length)h+='<div class="gm-set">'+o.set.map(function(s){return '<div class="gm-row"><div class="gm-lb">'+s.lb+'</div><div class="gm-seg">'+s.it.map(function(i){return '<button class="ch'+(String(i[0])===String(s.v)?' on':'')+'" data-'+s.a+'="'+i[0]+'">'+i[1]+'</button>'}).join('')+'</div></div>'}).join('')+'</div>';
  if(o.modes&&o.modes.length)h+='<div class="gm-h">'+(o.h||'Как играем?')+'</div><div class="gm-modes">'+o.modes.map(function(m){return '<button class="gm-mode gm-'+(m.k||'ai')+'" data-go="'+m.go+'"><span class="gm-pic">'+m.ic+'</span><b>'+m.t+'</b>'+(m.d?'<small>'+m.d+'</small>':'')+'</button>'}).join('')+'</div>';
  if(o.extra)h+=o.extra;
  if(o.help)h+='<details class="gm-help"><summary>❓ Как играть</summary><div class="hint">'+o.help+'</div></details>';
  return h},
 dif:function(v){return {lb:'Сложность',a:'dif',v:v,it:[[0,'🐣 Лёгкий'],[1,'🙂 Средний'],[2,'🔥 Трудный']]}},
 hint:function(v){return {lb:'Подсказки',a:'hint',v:v?1:0,it:[[1,'💡 Есть'],[0,'Без них']]}},
 wait:function(){return '<div class="gm-wait">⏳ Ждём, когда подружка начнёт…</div>'}};
