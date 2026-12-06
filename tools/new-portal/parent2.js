/* ---------- кабинет родителей 2.0: Кинозал и творчество ---------- */
var PV2={hist:8};
function pv2Ago(t){var m=Math.round((Date.now()-t)/60000);return m<60?m+' мин назад':m<1440?Math.round(m/60)+' ч назад':new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'short'})}
function pv2Top(){S.kino=S.kino||{};['off','hide','like','seen'].forEach(function(k){S.kino[k]=S.kino[k]||{}});var K=window.LZ_KINO||[],byId={};K.forEach(function(v){byId[v[0]]=v});
 var ch={};K.forEach(function(v){ch[v[2]]=(ch[v[2]]||0)+1});var chs=Object.keys(ch).sort();
 var hid=Object.keys(S.kino.hide).filter(function(k){return S.kino.hide[k]}),hist=(S.kino.hist||[]).slice().reverse().slice(0,PV2.hist),likes=Object.keys(S.kino.like).filter(function(k){return S.kino.like[k]===1}).length,seen=Object.keys(S.kino.seen).length;
 var arts=(GL.list||[]).filter(function(g){return g.kind==='art'}).length,movies=(GL.list||[]).filter(function(g){return g.kind==='movie'}).length,rd=Object.keys((S.rd&&S.rd.done)||{}).length,games=(S.games||[]).length,photos=(typeof AL!=='undefined'&&AL.list)?AL.list.length:0;
 var kp=[['Рисунки',arts,'#ff2e6e'],['Мультики',movies,'#7b3dff'],['Свои игры',games,'#1fb36b'],['Истории',rd,'#ff8a3d'],['Фото',photos,'#3d8bff'],['Роликов',seen,'#e0a100']];
 return '<section class="pv2"><div class="pv2-k">'+kp.map(function(k){return '<div style="--c:'+k[2]+'"><b>'+k[1]+'</b><span>'+k[0]+'</span></div>'}).join('')+'</div>'
 +'<div class="pv2-g"><div class="pv2-c"><h3>Кинозал: каналы</h3><p class="pv2-n">Выключенный канал Лиза не увидит. Сейчас включено '+chs.filter(function(c){return !S.kino.off[c]}).length+' из '+chs.length+'.</p><div class="pv2-ch">'+chs.map(function(c){var off=S.kino.off[c];return '<button class="'+(off?'off':'')+'" data-pv2ch="'+esc(c)+'"><i></i>'+esc(c)+' <small>'+ch[c]+'</small></button>'}).join('')+'</div></div>'
 +'<div class="pv2-c"><h3>Смотрела недавно</h3>'+(hist.length?hist.map(function(h){var v=byId[h[0]];if(!v)return '';var lk=S.kino.like[h[0]];return '<div class="pv2-h"><img src="https:/'+'/i.ytimg.com/vi/'+esc(v[0])+'/mqdefault.jpg" alt="" loading="lazy"><div><b>'+esc(v[1])+'</b><small>'+esc(v[2])+' · '+pv2Ago(h[1])+(lk===1?' · понравилось':lk===-1?' · не понравилось':'')+'</small></div><button class="chip" data-pv2hide="'+esc(v[0])+'">Убрать</button></div>'}).join('')+(S.kino.hist.length>PV2.hist?'<button class="chip" data-pv2more>Показать ещё</button>':''):'<p class="pv2-n">Пока пусто. История появится, когда Лиза посмотрит ролики в новом портале.</p>')
 +'<p class="pv2-n">Понравилось роликов: '+likes+'.</p></div>'
 +'<div class="pv2-c"><h3>Убранные ролики</h3>'+(hid.length?hid.map(function(id){var v=byId[id];return '<div class="pv2-h"><img src="https:/'+'/i.ytimg.com/vi/'+esc(id)+'/mqdefault.jpg" alt="" loading="lazy"><div><b>'+esc(v?v[1]:id)+'</b><small>'+esc(v?v[2]:'')+'</small></div><button class="chip" data-pv2unhide="'+esc(id)+'">Вернуть</button></div>'}).join(''):'<p class="pv2-n">Ничего не убрано. Убрать ролик можно здесь из истории или прямо в Кинозале, когда вы вошли как родитель.</p>')+'</div></div></section>'}
function pv2Click(d){if(view!=='parent')return false;S.kino=S.kino||{};['off','hide'].forEach(function(k){S.kino[k]=S.kino[k]||{}});
 if(d.pv2ch){S.kino.off[d.pv2ch]=S.kino.off[d.pv2ch]?0:1;save();render();return true}
 if(d.pv2hide){S.kino.hide[d.pv2hide]=1;save();render();return true}
 if(d.pv2unhide){delete S.kino.hide[d.pv2unhide];save();render();return true}
 if(d.pv2more!==undefined){PV2.hist+=10;render();return true}
 return false}
var _x2p=x2Click;x2Click=function(d){return pv2Click(d)||_x2p(d)};
