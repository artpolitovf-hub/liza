/* ---------- Студия игродела 2.0 ---------- */
var GM2={tab:'look',q:null};
var GM2T=[['catch','Ловилка','лови то, что падает','#ffd84d','<rect x="10" y="40" width="44" height="16" rx="6" fill="#ff8a3d"/><path d="M10 40h44l-4 16H14z" fill="#e0731f"/><circle cx="22" cy="14" r="6" fill="#ff2e6e"/><circle cx="40" cy="22" r="5" fill="#1fb36b"/><path d="M32 4l2.4 5 5.4.6-4 3.6 1.2 5.4-5-2.8-5 2.8 1.2-5.4-4-3.6 5.4-.6z" fill="#fff"/>'],
 ['maze','Лабиринт','найди выход','#1fb36b','<rect x="6" y="6" width="52" height="52" rx="8" fill="#0d7a48"/><path d="M16 6v30h14M30 18h18v30M16 48h20" stroke="#bff0d6" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="48" cy="50" r="5" fill="#ffd84d"/>'],
 ['jump','Прыгалка','прыгай через преграды','#3d8bff','<rect x="4" y="50" width="56" height="8" rx="4" fill="#1f5fd6"/><path d="M14 44q8-34 26-30" stroke="#fff" stroke-width="3" stroke-dasharray="4 4" fill="none"/><circle cx="14" cy="42" r="7" fill="#ffd84d"/><path d="M44 50l6-14 6 14z" fill="#ff2e6e"/>'],
 ['quiz','Викторина','свои вопросы','#ff2e6e','<rect x="8" y="8" width="48" height="34" rx="10" fill="#fff"/><path d="M22 50l6-8h8z" fill="#fff"/><text x="32" y="34" text-anchor="middle" font-size="24" font-weight="800" fill="#ff2e6e" font-family="Unbounded,sans-serif">?</text>']];
var GM2R={good:[['p1','+1 очко'],['p2','+2 очка'],['grow','+1 и герой растёт']],bad:[['life','минус жизнь'],['score','минус очко'],['none','ничего, просто «ой»']],at:[['0','никогда'],['5','5 очков'],['10','10 очков'],['15','15 очков']],then:[['en','вопрос English'],['math','вопрос по математике'],['rr','вопрос про звук Р'],['win','победа!'],['fast','игра ускоряется']]};
var GM2EN=[['cat','кошка'],['dog','собака'],['sun','солнце'],['apple','яблоко'],['fish','рыба'],['star','звезда'],['house','дом'],['red','красный'],['blue','синий'],['tree','дерево'],['milk','молоко'],['bird','птица']];
var GM2RR=['рыба','рак','ракета','корова','гора','роза','тигр','шар','краски','ведро','барабан','сыр'],GM2NR=['кот','мяч','лиса','слон','мама','кукла','луна','сок','дом','шапка','ёжик','пила'];
function gm2Rules(c){c.rules=c.rules||{good:'p1',bad:'life',at:'10',then:'en'};return c.rules}
function gm2Arts(){if(typeof ONLINE!=='undefined'&&ONLINE)return (GL.list||[]).filter(function(g){return g.kind==='art'}).map(function(g){return ['g:'+g.id,g.thumb||(GL.th[g.id]!=='…'&&GL.th[g.id])]}).filter(function(a){return a[1]}).slice(0,12);
 return (ST.gal||[]).map(function(s,i){return ['l:'+i,s]}).slice(0,12)}
var GM2IMG={};
function gm2Src(k){var a=gm2Arts().find(function(x){return x[0]===k});return a?a[1]:null}
function gmHeroDraw(x,c,X,Y){var src=c.heroArt&&gm2Src(c.heroArt),m=/(\d+)px/.exec(x.font),sz=(m?+m[1]:80)*(GM.big||1);
 if(!src){if(GM.big&&GM.big>1){x.save();x.font=x.font.replace(/\d+px/,Math.round(sz)+'px');x['fillText'](c.hero,X,Y);x.restore()}else x['fillText'](c.hero,X,Y);return}
 var im=GM2IMG[src];if(!im){im=new Image();im.src=src;GM2IMG[src]=im}
 var w=sz*1.25,h=sz*1.25,cx=X,cy=Y;if(x.textBaseline==='bottom')cy=Y-h/2;else if(x.textBaseline==='middle')cy=Y;
 var sc=1;try{var t=x.getTransform();sc=t.a<0?-1:1}catch(e){}
 x.save();if(sc<0)x.scale(-1,1),cx=-cx;x.beginPath();x.arc(cx,cy,w/2,0,6.28);x.fillStyle='#fff';x.fill();x.lineWidth=5;x.strokeStyle='#ffd84d';x.stroke();x.clip();
 if(im.complete&&im.naturalWidth){var r=Math.max(w/im.naturalWidth,h/im.naturalHeight);x.drawImage(im,cx-im.naturalWidth*r/2,cy-im.naturalHeight*r/2,im.naturalWidth*r,im.naturalHeight*r)}x.restore()}
function gmRule(kind,px,py){var c=GM.cfg,R=gm2Rules(c),prev=GM.score;
 if(kind==='bad'){if(R.bad==='life'){GM.life--;sfx.no();GM.flash=.3}else if(R.bad==='score'){GM.score=Math.max(0,GM.score-1);sfx.no();GM.flash=.2}else{try{sfx.tap()}catch(e){}}}
 else{GM.score+=R.good==='p2'?2:1;if(R.good==='grow')GM.big=Math.min(1.7,(GM.big||1)+.06);try{sfx.tap()}catch(e){}GM.pop={x:px,y:py,t:.5}}
 var a=document.getElementById('gsc'),l=document.getElementById('glf');if(a)a.textContent=GM.score;if(l)l.textContent='❤️'.repeat(Math.max(0,GM.life));
 var at=+R.at;if(at&&Math.floor(prev/at)<Math.floor(GM.score/at)){
  if(R.then==='win'){GM.t=999;return}
  if(R.then==='fast'){GM.t+=8;GM.flash=.15;return}
  gm2Ask(R.then)}}
function gm2MakeQ(k){var sh=function(a){return a.map(function(v){return [Math.random(),v]}).sort(function(p,q){return p[0]-q[0]}).map(function(v){return v[1]})};
 if(k==='en'){var w=GM2EN[Math.floor(Math.random()*GM2EN.length)],o=sh(GM2EN.filter(function(z){return z!==w})).slice(0,2).map(function(z){return z[0]}),a=sh([w[0]].concat(o));return {q:'Как по-английски «'+w[1]+'»?',a:a,k:a.indexOf(w[0])}}
 if(k==='rr'){var r=GM2RR[Math.floor(Math.random()*GM2RR.length)],n=sh(GM2NR).slice(0,2),b=sh([r].concat(n));return {q:'В каком слове есть звук Р?',a:b,k:b.indexOf(r)}}
 var x1=2+Math.floor(Math.random()*9),x2=1+Math.floor(Math.random()*9),plus=Math.random()<.6||x2>x1,res=plus?x1+x2:x1-x2,opts=sh([res,res+1+Math.floor(Math.random()*2),Math.max(0,res-1-Math.floor(Math.random()*2))].filter(function(v,i,s){return s.indexOf(v)===i}));
 while(opts.length<3)opts.push(res+opts.length+2);opts=sh(opts);return {q:'Сколько будет '+x1+(plus?' + ':' − ')+x2+'?',a:opts.map(String),k:opts.indexOf(res)}}
function gm2Ask(k){GM.pz=1;GM2.q=gm2MakeQ(k);var o=document.getElementById('gm2q');if(o){o.innerHTML=gm2QHtml();o.hidden=false}try{speak(GM2.q.q,{kind:'genie'})}catch(e){}}
function gm2QHtml(){var q=GM2.q;if(!q)return '';return '<div class="gm2-qc"><b>Вопрос Джинна</b><p>'+esc(q.q)+'</p><div class="gm2-qa">'+q.a.map(function(a,i){return '<button data-gq2="'+i+'">'+esc(a)+'</button>'}).join('')+'</div><small>Верный ответ: +3 очка</small></div>'}
function gm2Answer(i){var q=GM2.q,o=document.getElementById('gm2q');if(!q)return;var ok=i===q.k;
 if(ok){GM.score+=3;sfx.great();try{speak('Правильно! Плюс три очка!',{kind:'genie'})}catch(e){}}else{sfx.no();try{speak('Правильный ответ: '+q.a[q.k],{kind:'genie'})}catch(e){}}
 if(o){o.querySelectorAll('[data-gq2]').forEach(function(b,j){b.className=j===q.k?'ok':j===i?'no':'';b.disabled=true})}
 var a=document.getElementById('gsc');if(a)a.textContent=GM.score;
 setTimeout(function(){GM2.q=null;GM.pz=0;var o2=document.getElementById('gm2q');if(o2)o2.hidden=true},ok?900:1700)}
function gm2Pick(k,t){var c=GM.cfg;return '<h4>'+t+'</h4><div class="gpick">'+GPICK[k].map(function(e){return '<button class="'+(c[k]===e&&!(k==='hero'&&c.heroArt)?'on':'')+'" data-gset="'+k+':'+e+'">'+e+'</button>'}).join('')+'</div>'}
function gm2Look(c){var arts=gm2Arts();
 return '<h4>Название игры</h4><input id="gname" class="gname" maxlength="30" value="'+esc(c.n||'')+'">'
 +'<h4>Фон</h4><div class="mgrid sm">'+MBG.map(function(b){return '<button class="mopt '+(c.bg===b[0]?'on':'')+'" data-gset="bg:'+b[0]+'"><span>'+b[2]+'</span>'+b[1]+'</button>'}).join('')+'</div>'
 +(c.type==='quiz'?'':gm2Pick('hero','Герой')
 +'<h4>Или мой рисунок</h4>'+(arts.length?'<div class="gm2-arts">'+arts.map(function(a){return '<button class="'+(c.heroArt===a[0]?'on':'')+'" data-ghart="'+a[0]+'"><img src="'+a[1]+'" alt="Мой рисунок"></button>'}).join('')+'</div>':'<p class="gm2-note">Нарисуй героя в Рисовалке и нажми «Сделать мультик» или «В портфолио»: он появится здесь.</p>')
 +gm2Pick('good',c.type==='maze'?'Цель: до чего дойти':c.type==='jump'?'Что собирать':'Что ловить')+gm2Pick('bad',c.type==='maze'?'Ловушки':c.type==='jump'?'Через что прыгать':'От чего уворачиваться'))
 +'<h4>Скорость</h4><div class="mchips">'+[['.7','Медленно'],['1','Нормально'],['1.4','Быстро']].map(function(v){return '<button class="chip '+(String(c.sp)===v[0]?'on':'')+'" data-gset="sp:'+v[0]+'">'+v[1]+'</button>'}).join('')+'</div>'+gmPanelExtra(c)}
function gm2RulesHtml(c){if(c.type!=='catch'&&c.type!=='jump')return '<p class="gm2-note">Правила «когда… то…» есть в Ловилке и Прыгалке. Выбери одну из них сверху.</p>';var R=gm2Rules(c);
 var row=function(when,key,list){return '<div class="gm2-rule"><span class="gm2-w">Когда</span><b>'+when+'</b><span class="gm2-w">то</span><div class="gm2-opts">'+list.map(function(o){return '<button class="'+(String(R[key])===o[0]?'on':'')+'" data-grule="'+key+':'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div></div>'};
 return row((c.type==='jump'?'собрала ':'поймала ')+c.good,'good',GM2R.good)+row('задела '+c.bad,'bad',GM2R.bad)
 +'<div class="gm2-rule"><span class="gm2-w">Когда наберу</span><div class="gm2-opts">'+GM2R.at.map(function(o){return '<button class="'+(String(R.at)===o[0]?'on':'')+'" data-grule="at:'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>'+(+R.at?'<span class="gm2-w">то</span><div class="gm2-opts">'+GM2R.then.map(function(o){return '<button class="'+(R.then===o[0]?'on':'')+'" data-grule="then:'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>':'')+'</div>'
 +'<div class="gm2-code"><b>Учусь программировать</b><p>Правило «когда… то…» — это настоящий код. Так пишут игры программисты:</p><code>когда поймала('+c.good+') → '+({p1:'очки + 1',p2:'очки + 2',grow:'очки + 1; герой.растёт()'})[R.good]+'</code><code>когда задела('+c.bad+') → '+({life:'жизни − 1',score:'очки − 1',none:'звук(«ой»)'})[R.bad]+'</code>'+(+R.at?'<code>если очки кратно '+R.at+' → '+({en:'вопрос(English)',math:'вопрос(математика)',rr:'вопрос(звук Р)',win:'победа()',fast:'скорость + 1'})[R.then]+'</code>':'')+'</div>'}
function gmView2(){var c=GM.cfg;c.type=c.type||'catch';var tab=GM2.tab;
 var pres=(c.type==='catch'?GPRE:GPRE2[c.type]).map(function(g,i){return '<button data-gpre="'+i+'"><span>'+g.hero+'</span>'+g.n+'</button>'}).join('')+S.games.filter(function(g){return (g.type||'catch')===c.type}).map(function(g){return '<button class="my" data-gmy="'+S.games.indexOf(g)+'"><span>'+g.hero+'</span>'+esc(g.n)+'</button>'}).join('');
 var stat=GM.play?(c.type==='quiz'?'Отвечай на вопросы!':c.type==='maze'?'Жизни: <span id="glf">'+'❤️'.repeat(GM.life)+'</span>':'Очки: <span id="gsc">'+GM.score+'</span> · Жизни: <span id="glf">'+'❤️'.repeat(GM.life)+'</span>'):(GM.msg?esc(GM.msg):'');
 return '<div class="gm2"><div class="gm2-bar"><div><h1>Студия игродела</h1><small>Собери свою игру, придумай правила и дай поиграть папе</small></div><span class="sp"></span><button class="chip" data-go="howto">Как это сделано</button><button class="chip" data-gdad>Дать поиграть папе</button><button class="chip pri" data-gsave>Сохранить игру</button></div>'
 +'<div class="gm2-types">'+GM2T.map(function(t){return '<button class="'+(c.type===t[0]?'on':'')+'" data-gtype2="'+t[0]+'" style="--tc:'+t[3]+'"><svg viewBox="0 0 64 64" aria-hidden="true">'+t[4]+'</svg><span><b>'+t[1]+'</b><small>'+t[2]+'</small></span></button>'}).join('')+'</div>'
 +'<div class="gm2-pre"><b>Готовые и мои игры</b>'+pres+'</div>'
 +'<div class="gm2-wrap"><div class="gm2-mid"><div class="gm2-cv" id="gm2cv"><canvas id="gcv" width="'+MW+'" height="'+MH+'"></canvas><div class="gm2-q" id="gm2q"'+(GM2.q?'':' hidden')+'>'+gm2QHtml()+'</div></div>'
 +'<div class="gm2-ctl">'+(GM.play?'<button class="go" data-gstop>Стоп</button>':'<button class="go" data-gplay>Играть</button>')+'<b class="gsc">'+stat+'</b></div>'
 +(c.type==='maze'&&GM.play?'<div class="gpad"><button data-gmv="-1:0">▲</button><div><button data-gmv="0:-1">◀</button><button data-gmv="1:0">▼</button><button data-gmv="0:1">▶</button></div></div>':'')
 +'<p class="gm2-hint">'+({catch:'Води героя пальцем или стрелками.',maze:'Нажимай на соседние клетки или стрелки.',jump:'Нажми на поле или пробел, чтобы прыгнуть.',quiz:'Нажимай на ответ.'})[c.type]+'</p></div>'
 +'<aside class="gm2-side"><div class="gm2-tabs">'+[['look','Оформление'],['rules','Правила'],['qs',c.type==='quiz'?'Вопросы':'Учёба']].map(function(t){return '<button class="'+(tab===t[0]?'on':'')+'" data-gm2tab="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'
 +(tab==='look'?gm2Look(c):tab==='rules'?gm2RulesHtml(c):(c.type==='quiz'?gmPanelExtra(c):'<div class="gm2-code"><b>Вопросы в игре</b><p>В правилах выбери «Когда наберу 10 очков → вопрос». Игра встанет на паузу, Джинн задаст вопрос, а за верный ответ даст +3 очка.</p><p>Есть вопросы по английскому, математике и звуку Р.</p></div><button class="chip pri" data-gm2tab="rules">Открыть правила</button>'))
 +'</aside></div></div>'}
function gm2Click(d){if(view!=='studio'||MV.tab!=='games')return false;
 if(d.gm2tab){GM2.tab=d.gm2tab;render();return true}
 if(d.grule){var p=d.grule.split(':');gm2Rules(GM.cfg)[p[0]]=p[1];render();return true}
 if(d.ghart){GM.cfg.heroArt=d.ghart;render();return true}
 if(d.gset&&d.gset.indexOf('hero:')===0){delete GM.cfg.heroArt}
 if(d.gq2!==undefined){gm2Answer(+d.gq2);return true}
 if(d.gplay!==undefined){GM.big=1;GM.pz=0;GM2.q=null}
 if(d.gstop!==undefined){GM.pz=0;GM2.q=null}
 if(d.gdad!==undefined){var w=document.getElementById('gm2cv');try{if(w&&w.requestFullscreen)w.requestFullscreen()}catch(e){}if(!GM.play){if(GM.cfg.type==='quiz'&&!(GM.cfg.qs||[]).length)return true;gmStart();GM.big=1;render()}return true}
 return false}
var _x2g=x2Click;x2Click=function(d){return gm2Click(d)||_x2g(d)};
window.studioGames=function(){return (S.games||[]).map(function(g,i){return {id:'g'+i,title:g.n||'Моя игра',type:g.type||'catch',hero:g.hero||'⭐',bg:g.bg||'',thumb:null,play:function(){GM.cfg=JSON.parse(JSON.stringify(S.games[i]));GM.g=null;GM.msg='';view='studio';MV.tab='games';gmStart();GM.big=1;GM.pz=0;GM2.q=null;render();scrollTo(0,0)}}})};
