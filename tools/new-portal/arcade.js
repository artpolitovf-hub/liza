/* ---------- Игротека: полка хороших игр + «Сделала сама» (view 'arcade', префикс ar-) ---------- */
var AR={open:null,cat:'all'},WW='https:/'+'/';
/* kind: 'own' — наши файлы в new/ar/, 'web' — проверенные сайты без рекламы, чатов и покупок.
   tab:1 — сайт не даёт встроить себя в рамку, открываем в новой вкладке. */
var ARG=[
 {id:'blocks',c:'think',t:'Блокопад',s:'Собирай полные ряды',ic:'🧱',bg:'#2a1a50',u:'ar/blocks.html',k:'own',h:'Фигуры падают сверху. Поворачивай и двигай их, чтобы собрать полный ряд, и он исчезнет. Стрелки или кнопки внизу.'},
 {id:'2048',c:'think',t:'2048',s:'Сложи числа до 2048',ic:'🔢',bg:'#ffb36b',u:'ar/2048.html',k:'own',h:'Двигай все плитки сразу. Две одинаковые сливаются: 2+2=4, 4+4=8… Думай на ход вперёд!'},
 {id:'boxes',c:'think',t:'Ящики',s:'Задвинь ящики на звёздочки',ic:'📦',bg:'#1fb36b',u:'ar/boxes.html',k:'own',h:'Толкай ящики на кружочки. Тянуть нельзя, только толкать! Если застряла, жми «Назад».'},
 {id:'net',c:'think',t:'Трубы',s:'Соедини все трубы',ic:'🔌',bg:'#3d8bff',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/net.html',k:'web',h:'Нажимай на клетки, чтобы поворачивать кусочки. Соедини всё в одну сеть от центра.'},
 {id:'untangle',c:'think',t:'Распутай',s:'Чтобы линии не пересекались',ic:'🕸️',bg:'#7b3dff',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/untangle.html',k:'web',h:'Перетаскивай точки, пока ни одна линия не будет пересекать другую.'},
 {id:'flood',c:'think',t:'Заливка',s:'Залей поле одним цветом',ic:'🎨',bg:'#ff2e6e',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/flood.html',k:'web',h:'Нажимай на цвет, и угол поля перекрасится. Залей всё поле, пока не кончились ходы.'},
 {id:'fifteen',c:'think',t:'Пятнашки',s:'Расставь числа по порядку',ic:'🔟',bg:'#ff8a3d',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/fifteen.html',k:'web',h:'Двигай фишки в пустую клетку, чтобы числа встали по порядку от 1 до 15.'},
 {id:'samegame',c:'think',t:'Шарики',s:'Убирай группы одного цвета',ic:'🔴',bg:'#3ddcff',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/samegame.html',k:'web',h:'Нажми на группу одинаковых шариков, а потом ещё раз, чтобы убрать. Чем больше группа, тем больше очков.'},
 {id:'inertia',c:'think',t:'Скользилка',s:'Собери все алмазы',ic:'💎',bg:'#241a3d',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/inertia.html',k:'web',h:'Шарик катится, пока не упрётся. Собери все алмазы и не попади на мину.'},
 {id:'maze',c:'code',t:'Лабиринт',s:'Программа для человечка',ic:'🧭',bg:'#ffd84d',u:WW+'blockly.games/maze?lang=ru',k:'web',h:'Собери из блоков программу, чтобы человечек дошёл до флажка. Уровни становятся всё хитрее!'},
 {id:'bird',c:'code',t:'Птичка',s:'Научи птицу ловить червяка',ic:'🐦',bg:'#3d8bff',u:WW+'blockly.games/bird?lang=ru',k:'web',h:'Блоками задай, куда лететь птичке: сначала за червяком, потом в гнездо.'},
 {id:'turtle',c:'code',t:'Черепашка',s:'Рисуй программой',ic:'🐢',bg:'#1fb36b',u:WW+'blockly.games/turtle?lang=ru',k:'web',h:'Черепашка рисует то, что ты ей скажешь блоками. Повтори картинку!'},
 {id:'bmusic',c:'code',t:'Музыка-код',s:'Сочини мелодию блоками',ic:'🎼',bg:'#ff2e6e',u:WW+'blockly.games/music?lang=ru',k:'web',h:'Собери мелодию из блоков-нот и повторов.'},
 {id:'celeste',c:'skill',t:'Селеста',s:'Трудный платформер',ic:'🏔️',bg:'#2a1a50',u:WW+'www.lexaloffle.com/bbs/widget.php?pid=15133',k:'web',h:'Стрелки — бежать, C или Z — прыжок, X — рывок в воздухе. Доберись до вершины горы!'},
 {id:'chess',c:'chess',t:'Шахматная задача',s:'Новая каждый день',ic:'♞',bg:'#b58863',u:WW+'lichess.org/training/frame?theme=brown&bg=light',k:'web',h:'Найди лучший ход. Каждый день новая задача.'},
 {id:'songmaker',c:'music',t:'Песенная мастерская',s:'Сочини песню на сетке',ic:'🎹',bg:'#ff8a3d',u:WW+'musiclab.chromeexperiments.com/Song-Maker/',k:'web',h:'Нажимай на клетки, чтобы ставить ноты, внизу — барабаны. Жми ▶ и слушай свою песню.'},
 {id:'rhythm',c:'music',t:'Ритмы',s:'Барабанщики играют твой ритм',ic:'🥁',bg:'#7b3dff',u:WW+'musiclab.chromeexperiments.com/Rhythm/',k:'web',h:'Нажимай на клетки, и барабанщики сыграют твой ритм.'},
 {id:'balance',c:'sci',t:'Качели-весы',s:'Уравновесь качели',ic:'⚖️',bg:'#3ddcff',u:WW+'phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html?locale=ru',k:'web',h:'Ставь кирпичики и человечков на качели так, чтобы они не перевешивали.'},
 {id:'orbits',c:'sci',t:'Гравитация и орбиты',s:'Как Земля летает вокруг Солнца',ic:'🪐',bg:'#241a3d',u:WW+'phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_all.html?locale=ru',k:'web',h:'Посмотри, как планеты летают вокруг Солнца. Что будет, если Солнце станет тяжелее?'},
 {id:'circuit',c:'sci',t:'Электрическая цепь',s:'Зажги лампочку',ic:'💡',bg:'#ffd84d',u:WW+'phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html?locale=ru',k:'web',h:'Соедини проводами батарейку и лампочку, чтобы она загорелась.'},
 {id:'color',c:'sci',t:'Цвета света',s:'Смешай лучи',ic:'🌈',bg:'#ff2e6e',u:WW+'phet.colorado.edu/sims/html/color-vision/latest/color-vision_all.html?locale=ru',k:'web',h:'Включи красный, зелёный и синий фонарики. Какой цвет увидит человечек?'}
];
var ARC=[['all','Все'],['think','Подумать'],['code','Программировать'],['skill','Ловкость'],['chess','Шахматы'],['music','Музыка'],['sci','Опыты']];
function arX(){S.ar=S.ar||{};S.ar.best=S.ar.best||{};S.ar.last=S.ar.last||{};return S.ar}
function arMine(){try{return typeof studioGames==='function'?(studioGames()||[]):[]}catch(e){return []}}
function arCard(g){var st=arX().best[g.id];return '<button class="ar-c" data-arp="'+g.id+'"><span class="ar-i" style="background:'+g.bg+'">'+g.ic+'</span><span class="ar-t"><b>'+esc(g.t)+'</b><small>'+esc(st?'Рекорд: '+st:g.s)+'</small></span>'+(g.k==='own'?'<span class="ar-n">наша</span>':'')+'</button>'}
function arMineCard(g,i){return '<button class="ar-c" data-arm="'+i+'"><span class="ar-i" style="background:'+(g.bg&&/^#|^rgb|^linear/.test(g.bg)?g.bg:'#ffe1ea')+'">'+(g.thumb?'<img src="'+g.thumb+'" alt="">':esc(g.hero||'🎮'))+'</span><span class="ar-t"><b>'+esc(g.title||'Моя игра')+'</b><small>Сделала сама</small></span></button>'}
function arcadeView(){arX();
 if(AR.open){var g=ARG.find(function(x){return x.id===AR.open});if(g)return shell('<div class="ar-pw"><div class="ar-bar"><button class="ar-bk" data-arx="1">← Все игры</button><b>'+g.ic+' '+esc(g.t)+'</b><span class="ar-h">'+esc(g.h)+'</span><button class="ar-fs" data-arfs="1" title="На весь экран">⛶</button></div><div class="ar-fr" id="arfr"><iframe src="'+g.u+'" title="'+esc(g.t)+'" allow="autoplay; fullscreen; microphone" sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"></iframe></div><p class="ar-tab">Игра не открылась? <a href="'+g.u+'" target="_blank" rel="noopener">Открыть в новой вкладке</a></p></div>','arcade')}
 var mine=arMine(),L=ARG.filter(function(g){return AR.cat==='all'||g.c===AR.cat});
 var head='<section class="gph"><div><h1>Игротека</h1><p>Игры, где надо подумать: головоломки, программирование, ловкость, музыка и опыты. Без рекламы и чатов.</p></div><span class="gi">'+thumb('games')+'</span></section>';
 var my='<section class="shelf"><div class="shh"><h2>Сделала сама</h2><em>'+(mine.length?mine.length+' '+plural(mine.length,'игра','игры','игр'):'')+'</em><span class="sp"></span><button class="more" data-go="studio" data-tab="games">Сделать новую →</button></div>'
  +(mine.length?'<div class="ar-g">'+mine.map(arMineCard).join('')+'</div>':'<p class="wempty">Здесь будут твои игры из Студии игродела. Сделай первую, и в неё можно будет играть с подружками!</p>')+'</section>';
 var chips='<div class="ar-ch">'+ARC.map(function(c){return '<button class="chip'+(AR.cat===c[0]?' on':'')+'" data-arc="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div>';
 return shell('<div class="h3w">'+head+my+'<section class="shelf"><div class="shh"><h2>Хорошие игры</h2><em>'+L.length+'</em></div>'+chips+'<div class="ar-g">'+L.map(arCard).join('')+'</div></section></div>','arcade')}
function arClick(d){
 if(d.arp){var g=ARG.find(function(x){return x.id===d.arp});if(!g)return true;arX().last[g.id]=today;save();if(g.tab){window.open(g.u,'_blank','noopener');return true}AR.open=g.id;render();scrollTo(0,0);return true}
 if(d.arx){AR.open=null;render();return true}
 if(d.arc){AR.cat=d.arc;render();return true}
 if(d.arm!==undefined){var m=arMine()[+d.arm];if(m&&m.play)m.play();return true}
 if(d.arfs){var f=document.getElementById('arfr');if(f&&f.requestFullscreen)f.requestFullscreen().catch(function(){});return true}
 return false}
/* очки из наших игр: рекорд + 2 аплодисмента раз в день за игру */
addEventListener('message',function(e){var m=e.data;if(!m||!m.ar||e.origin!==location.origin)return;var a=arX(),id=m.game;
 if(m.score!=null&&+m.score>(a.best[id]||0))a.best[id]=+m.score;
 if(!S.done['ar:'+today]){addStar(2,'ar:'+today);try{toast2('+2 👏 за игру сегодня!')}catch(e){}}else save()});
/* подключение к каркасу */
XV.arcade=arcadeView;V2G.arcade='create';
(function(){var _x=x2Click;x2Click=function(d){return arClick(d)||_x(d)}})();
if(!SHELF.create.some(function(t){return t[3]==='arcade'}))SHELF.create.splice(4,0,['games','Игротека','Головоломки, код, музыка, опыты','arcade','']);
if(SNAV.create&&!SNAV.create.some(function(t){return t[0]==='arcade'}))SNAV.create.splice(3,0,['arcade','Игротека','games']);
