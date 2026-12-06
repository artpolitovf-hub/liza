/* ---------- Игротека: полка хороших игр + «Сделала сама» (view 'arcade', префикс ar-) ---------- */
var AR={open:null,cat:'all'},WW='https:/'+'/';
/* kind: 'own' — наши файлы в new/ar/, 'web' — проверенные сайты без рекламы, чатов и покупок.
   tab:1 — сайт не даёт встроить себя в рамку, открываем в новой вкладке. */
var ARG=[
 {id:'blocks',c:'skill',t:'Блокопад',s:'Собирай полные ряды',ic:'🧱',bg:'#2a1a50',u:'ar/blocks.html',k:'own',h:'Собери полный ряд, и он исчезнет. Стрелки или W A S D, пробел — уронить. Можно мышкой. Есть три уровня сложности и «Уборка».'},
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
 {id:'chess',c:'think',t:'Шахматная задача',s:'Новая каждый день',ic:'♞',bg:'#b58863',u:WW+'lichess.org/training/frame?theme=brown&bg=light',k:'web',h:'Найди лучший ход. Каждый день новая задача.'},
 {id:'songmaker',c:'music',t:'Песенная мастерская',s:'Сочини песню на сетке',ic:'🎹',bg:'#ff8a3d',u:WW+'musiclab.chromeexperiments.com/Song-Maker/',k:'web',h:'Нажимай на клетки, чтобы ставить ноты, внизу — барабаны. Жми ▶ и слушай свою песню.'},
 {id:'rhythm',c:'music',t:'Ритмы',s:'Барабанщики играют твой ритм',ic:'🥁',bg:'#7b3dff',u:WW+'musiclab.chromeexperiments.com/Rhythm/',k:'web',h:'Нажимай на клетки, и барабанщики сыграют твой ритм.'},
 {id:'balance',c:'sci',t:'Качели-весы',s:'Уравновесь качели',ic:'⚖️',bg:'#3ddcff',u:WW+'phet.colorado.edu/sims/html/balancing-act/latest/balancing-act_all.html?locale=ru',k:'web',h:'Ставь кирпичики и человечков на качели так, чтобы они не перевешивали.'},
 {id:'orbits',c:'sci',t:'Гравитация и орбиты',s:'Как Земля летает вокруг Солнца',ic:'🪐',bg:'#241a3d',u:WW+'phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_all.html?locale=ru',k:'web',h:'Посмотри, как планеты летают вокруг Солнца. Что будет, если Солнце станет тяжелее?'},
 {id:'circuit',c:'sci',t:'Электрическая цепь',s:'Зажги лампочку',ic:'💡',bg:'#ffd84d',u:WW+'phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html?locale=ru',k:'web',h:'Соедини проводами батарейку и лампочку, чтобы она загорелась.'},
 {id:'color',c:'sci',t:'Цвета света',s:'Смешай лучи',ic:'🌈',bg:'#ff2e6e',u:WW+'phet.colorado.edu/sims/html/color-vision/latest/color-vision_all.html?locale=ru',k:'web',h:'Включи красный, зелёный и синий фонарики. Какой цвет увидит человечек?'},
 {id:'blocksvs',c:'duo',t:'Блокопад вдвоём',s:'Соревнование или вместе',ic:'🧱',bg:'#2a1a50',u:'ar/blocks.html',k:'own',net:1,h:'Выбери в меню: «Кто дольше продержится» или «Вместе на одном поле». Розовая — A D W S и пробел, фиолетовая — стрелки и Enter или мышка.'},
 {id:'hockey',c:'duo',t:'Хоккей на столе',s:'С компьютером, вдвоём и по интернету',ic:'🏒',bg:'#3ddcff',u:'ar/hockey.html',k:'own',net:1,h:'Нижняя бита — мышка или стрелки, верхняя — W A S D. На планшете каждая водит свою биту пальцем. Три уровня сложности, матч до 3, 5 или 7 голов.'},
 {id:'golf',c:'duo',t:'Мини-гольф',s:'9 лунок: мельница, речка, телепорт',ic:'⛳',bg:'#2f8f4e',u:'ar/golf.html',k:'own',net:1,h:'Потяни от мяча назад и отпусти. Одна, против компьютера, вдвоём по очереди или по сети. Три уровня сложности, звёзды за каждую лунку.'},
 {id:'pong',c:'duo',t:'Теннис',s:'Отбей мячик',ic:'🏓',bg:'#241a3d',u:'ar/pong.html',k:'own',net:1,h:'Оранжевая — W и S, фиолетовая — мышка или стрелки. На планшете каждая на своей половине. Против компьютера, вдвоём или по сети. Три уровня сложности, до 5, 7 или 11 очков.'},
 {id:'trails',c:'duo',t:'Дорожки',s:'Не врежься в дорожку',ic:'🐍',bg:'#7b3dff',u:'ar/trails.html',k:'own',net:1,h:'Розовая — W A S D, фиолетовая — мышка или стрелки. Заставь соперницу врезаться первой! Щиты на поле, три уровня сложности, против компьютера, вдвоём или по сети.'},
 {id:'four',c:'duo',t:'Четыре в ряд',s:'Собери четыре фишки в ряд',ic:'🔴',bg:'#3d8bff',u:'ar/four.html',k:'own',net:1,h:'Нажми на столбик — фишка упадёт вниз. Четыре в ряд — победа! Подсказки ★ и ⚠, ход назад, большое поле, три уровня сложности.'},
 {id:'dots',c:'duo',t:'Точки и квадратики',s:'Замкни квадратик — он твой',ic:'⬛',bg:'#ff8a3d',u:'ar/dots.html',k:'own',net:1,h:'По очереди проводите линии. Замкнула квадратик — он твой, и ходишь ещё раз. Поле от 3×3 до 6×6, подсказки ★ и ⚠, три уровня сложности.'},
 {id:'reversi',c:'duo',t:'Реверси',s:'Зажми и переверни фишки',ic:'⚫',bg:'#1fb36b',u:'ar/reversi.html',k:'own',net:1,h:'Зажми фишки соперницы между своими, и они перевернутся. Углы самые ценные! Подсказки, ход назад, поле 6×6 или 8×8, три уровня сложности.'},
 {id:'five',c:'duo',t:'Пять в ряд',s:'Пять камушков в ряд',ic:'⭕',bg:'#ffd84d',u:'ar/five.html',k:'own',net:1,h:'Ставьте камушки по очереди. Пять в ряд — победа! Подсказки покажут, где опасно, ход назад, поле 11–15, три уровня сложности.'},
 {id:'mines',c:'think',t:'Сапёр',s:'Найди все мины по цифрам',ic:'💣',bg:'#ff5e5e',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/mines.html',k:'web',h:'Цифра показывает, сколько мин рядом. Открывай безопасные клетки. Первая клетка всегда безопасна.'},
 {id:'pegs',c:'think',t:'Колышки',s:'Оставь один колышек',ic:'📍',bg:'#ff8a3d',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/pegs.html',k:'web',h:'Перепрыгивай колышком через соседний — тот исчезнет. Оставь на поле как можно меньше.'},
 {id:'sixteen',c:'think',t:'Сдвиги',s:'Двигай ряды целиком',ic:'🔀',bg:'#3d8bff',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/sixteen.html',k:'web',h:'Нажимай на стрелки у краёв: ряд сдвигается целиком. Расставь числа по порядку.'},
 {id:'twiddle',c:'think',t:'Вертушка',s:'Поворачивай квадраты',ic:'🔄',bg:'#7b3dff',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/twiddle.html',k:'web',h:'Нажми, и квадрат из четырёх клеток повернётся. Расставь числа по порядку.'},
 {id:'netslide',c:'think',t:'Трубы-сдвиги',s:'Собери сеть сдвигами',ic:'🧩',bg:'#1fb36b',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/netslide.html',k:'web',h:'Как «Трубы», только ряды сдвигаются целиком. Соедини всю сеть.'},
 {id:'cube',c:'think',t:'Кубик',s:'Собери все синие грани',ic:'🎲',bg:'#3ddcff',u:WW+'www.chiark.greenend.org.uk/~sgtatham/puzzles/js/cube.html',k:'web',h:'Катай кубик стрелками. Когда он попадает на синюю клетку, она прилипает к грани. Собери все!'},
 {id:'bmovie',c:'code',t:'Мультфильм-код',s:'Нарисуй мультик программой',ic:'🎬',bg:'#ff8a3d',u:WW+'blockly.games/movie?lang=ru',k:'web',h:'Блоками нарисуй фигуры и заставь их двигаться. Повтори мультик с картинки.'},
 {id:'kandinsky',c:'music',t:'Рисую музыку',s:'Каждая линия звучит',ic:'🖌️',bg:'#ff2e6e',u:WW+'musiclab.chromeexperiments.com/Kandinsky/',k:'web',h:'Рисуй линии и круги, а потом нажми ▶: рисунок запоёт.'},
 {id:'melody',c:'music',t:'Мелодии',s:'Сочини мелодию',ic:'🎵',bg:'#1fb36b',u:WW+'musiclab.chromeexperiments.com/Melody-Maker/',k:'web',h:'Нажимай на клетки: выше — выше звук. Нажми ▶ и послушай.'},
 {id:'arpeggios',c:'music',t:'Арпеджио',s:'Аккорды рассыпаются на ноты',ic:'🎶',bg:'#7b3dff',u:WW+'musiclab.chromeexperiments.com/Arpeggios/',k:'web',h:'Выбери аккорд на круге и послушай, как он звучит по нотам.'},
 {id:'chords',c:'music',t:'Аккорды',s:'Весёлые и грустные',ic:'🎹',bg:'#ffd84d',u:WW+'musiclab.chromeexperiments.com/Chords/',k:'web',h:'Нажимай на клавиши. Мажор звучит весело, минор — грустно. Слышишь разницу?'},
 {id:'arith',c:'sci',t:'Арифметика на время',s:'Таблица умножения',ic:'✖️',bg:'#3d8bff',u:WW+'phet.colorado.edu/sims/html/arithmetic/latest/arithmetic_all.html?locale=ru',k:'web',h:'Заполняй таблицу умножения, сложения или деления. Чем быстрее, тем больше звёзд.'},
 {id:'fraction',c:'sci',t:'Дроби',s:'Собери дробь',ic:'🍕',bg:'#ff8a3d',u:WW+'phet.colorado.edu/sims/html/build-a-fraction/latest/build-a-fraction_all.html?locale=ru',k:'web',h:'Собери из кусочков нужную часть: половину, треть, четверть.'},
 {id:'area',c:'sci',t:'Строим площадь',s:'Клеточки и фигуры',ic:'📐',bg:'#1fb36b',u:WW+'phet.colorado.edu/sims/html/area-builder/latest/area-builder_all.html?locale=ru',k:'web',h:'Строй фигуры из квадратиков и узнай их площадь и периметр.'},
 {id:'func',c:'sci',t:'Волшебные машинки',s:'Что делает машинка?',ic:'⚙️',bg:'#7b3dff',u:WW+'phet.colorado.edu/sims/html/function-builder/latest/function-builder_all.html?locale=ru',k:'web',h:'Картинка проходит через машинку и меняется. Угадай, что делает каждая машинка.'},
 {id:'cannon',c:'sci',t:'Пушка и мишень',s:'Попади в цель',ic:'🎯',bg:'#ff5e5e',u:WW+'phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_all.html?locale=ru',k:'web',h:'Меняй угол и скорость, чтобы ядро попало в мишень.'},
 {id:'skate',c:'sci',t:'Скейт-парк',s:'Энергия на горке',ic:'🛹',bg:'#3ddcff',u:WW+'phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_all.html?locale=ru',k:'web',h:'Построй горку и посмотри, как высоко заедет скейтер.'},
 {id:'density',c:'sci',t:'Тонет или плавает',s:'Плотность',ic:'🧊',bg:'#3d8bff',u:WW+'phet.colorado.edu/sims/html/density/latest/density_all.html?locale=ru',k:'web',h:'Опускай кубики в воду. Почему одни тонут, а другие плавают?'},
 {id:'plinko',c:'sci',t:'Шарики-лесенка',s:'Куда упадёт шарик',ic:'🎰',bg:'#ffd84d',u:WW+'phet.colorado.edu/sims/html/plinko-probability/latest/plinko-probability_all.html?locale=ru',k:'web',h:'Бросай шарики и смотри, куда они падают чаще. Это вероятность!'}
];
var ARC=[['duo','👭 Вдвоём за одним экраном','Одна играет мышкой, другая клавиатурой. На планшете — каждая на своей половине. С кружочком 🌍 можно и через интернет.'],['think','🧩 Головоломки',''],['skill','⚡ Ловкость',''],['code','🤖 Программирование',''],['music','🎵 Музыка',''],['sci','🔬 Наука и опыты','']];
function arX(){S.ar=S.ar||{};S.ar.best=S.ar.best||{};S.ar.last=S.ar.last||{};return S.ar}
function arMine(){try{return typeof studioGames==='function'?(studioGames()||[]):[]}catch(e){return []}}
function arHash(t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return Math.abs(h)}
function arDay(c){var L=ARG.filter(function(g){return g.c===c});return L.length?L[arHash(today+c)%L.length].id:''}
function arIsDay(id){var g=ARG.find(function(x){return x.id===id});return !!g&&arDay(g.c)===id}
function arSpeak(t){try{var s=speechSynthesis;s.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';var v=s.getVoices().filter(function(x){return /^ru/i.test(x.lang)});u.voice=v.filter(function(x){return /Google/i.test(x.name)})[0]||v.filter(function(x){return /Milena|Irina|Svetlana|Dariya/i.test(x.name)})[0]||v[0]||null;u.pitch=1.35;u.rate=1.02;s.speak(u)}catch(e){}}
var ARSTAR='<svg viewBox="0 0 100 100" class="ar-zv" aria-hidden="true"><path d="M50 6c3 0 5 2 6.5 5l9 18 20 3c6 1 8 8 3.5 12L74 58l3.5 20c1 6-5 10-10.5 7L50 75.5 33 85c-5.5 3-11.5-1-10.5-7L26 58 11 44c-4.5-4-2.5-11 3.5-12l20-3 9-18C45 8 47 6 50 6z" fill="#ffd23f" stroke="#e39500" stroke-width="3" stroke-linejoin="round"/><ellipse cx="40" cy="47" rx="4.2" ry="5.6" fill="#2b1d3d"/><ellipse cx="60" cy="47" rx="4.2" ry="5.6" fill="#2b1d3d"/><ellipse cx="32" cy="57" rx="5" ry="3" fill="#ff8fb1"/><ellipse cx="68" cy="57" rx="5" ry="3" fill="#ff8fb1"/><path d="M43 58q7 7 14 0" fill="#c2185b" stroke="#2b1d3d" stroke-width="2.2" stroke-linecap="round"/></svg>';
function arCard(g){var st=arX().best[g.id];return '<button class="ar-c" data-arp="'+g.id+'"><span class="ar-i" style="background:'+g.bg+'">'+g.ic+'</span><span class="ar-t"><b>'+esc(g.t)+'</b><small>'+esc(st?'Рекорд: '+st:g.s)+'</small></span>'+(g.net?'<span class="ar-n">🌍</span>':'')+(arIsDay(g.id)?'<span class="ar-day">🌟 Игра дня ×2</span>':'')+((arX().webd||{})[g.id]===today?'<span class="ar-ok">✓</span>':'')+'</button>'}
function arMineCard(g,i){return '<button class="ar-c" data-arm="'+i+'"><span class="ar-i" style="background:'+(g.bg&&/^#|^rgb|^linear/.test(g.bg)?g.bg:'#ffe1ea')+'">'+(g.thumb?'<img src="'+g.thumb+'" alt="">':esc(g.hero||'🎮'))+'</span><span class="ar-t"><b>'+esc(g.title||'Моя игра')+'</b><small>Сделала сама</small></span></button>'}
function arcadeView(){arX();
 if(AR.open){var g=ARG.find(function(x){return x.id===AR.open});if(g)return shell('<div class="ar-pw"><div class="ar-bar"><button class="ar-bk" data-arx="1">← Все игры</button><b>'+g.ic+' '+esc(g.t)+'</b>'+arFamTop(g.id)+'<button class="ar-say" data-arsay="1" title="Звёздик расскажет">'+ARSTAR+'<i>🔊</i></button><span class="ar-h">'+esc(g.h)+'</span>'+(g.k==='web'?((arX().webd||{})[g.id]===today?'<span class="ar-dn">✓ Сегодня получилось</span>':'<button class="ar-done" data-ardone="'+g.id+'">✅ Получилось!</button>'):'')+'<button class="ar-fs" data-arfs="1" title="На весь экран">⛶</button></div><div class="ar-fr" id="arfr"><iframe src="'+g.u+'" title="'+esc(g.t)+'" allow="autoplay; fullscreen; microphone" sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"></iframe></div><p class="ar-tab">Игра не открылась? <a href="'+g.u+'" target="_blank" rel="noopener">Открыть в новой вкладке</a></p></div>','arcade')}
 var mine=arMine();
 var head='<section class="gph"><div><h1>Игротека</h1><p>Играй одна и вдвоём, собирай звёзды и значки. Без рекламы и чатов.</p></div><span class="gi">'+thumb('games')+'</span></section>';
 var nav='<nav class="ar-nav">'+ARC.map(function(c){return '<button data-arj="'+c[0]+'">'+c[1]+'</button>'}).join('')+'<button data-arj="mine">⭐ Сделала сама</button><button data-arj="bank">🏆 Копилка</button>'+(arPeople().length&&arOn()?'<button data-arj="fam">👑 Рекорды семьи</button>':'')+'</nav>';
 var my='<section class="shelf" id="ar-s-mine"><div class="shh"><h2>⭐ Сделала сама</h2><em>'+(mine.length?mine.length+' '+plural(mine.length,'игра','игры','игр'):'')+'</em><span class="sp"></span><button class="more" data-go="studio" data-tab="games">Сделать новую →</button><button class="more" data-go="howto">Как это сделано →</button></div>'
  +(mine.length?'<div class="ar-g">'+mine.map(arMineCard).join('')+'</div>':'<p class="wempty">Здесь будут твои игры из Студии игродела. Сделай первую, и в неё можно будет играть с подружками!</p>')+'</section>';
 var ph=matchMedia('(max-width:640px)').matches;AR.more=AR.more||{};
 var shelves=ARC.map(function(c){var L=ARG.filter(function(g){return g.c===c[0]});if(!L.length)return '';var dd=arDay(c[0]);L.sort(function(p,q){return (q.id===dd)-(p.id===dd)});
  var lim=c[0]==='duo'?99:ph?4:10,all=L.length,more=all>lim&&!AR.more[c[0]];if(more)L=L.slice(0,lim);return '<section class="shelf'+(c[0]==='duo'?' ar-duo':'')+'" id="ar-s-'+c[0]+'"><div class="shh"><h2>'+c[1]+'</h2><em>'+L.length+'</em></div>'+(c[2]?'<p class="ar-note">'+c[2]+'</p>':'')+'<div class="ar-g">'+L.map(arCard).join('')+'</div>'+(more?'<button class="ar-more2" data-armore="'+c[0]+'">Показать все '+all+' ▾</button>':'')+'</section>'}).join('');
 arPollCr();return shell('<div class="h3w">'+head+nav+arBank()+arFamily()+shelves.split('<section').slice(0,2).join('<section')+my+shelves.split('<section').slice(2).map(function(x){return '<section'+x}).join('')+'</div>','arcade')}
function arClick(d){
 if(d.arp){var g=ARG.find(function(x){return x.id===d.arp});if(!g)return true;arX().last[g.id]=today;save();if(g.tab){window.open(g.u,'_blank','noopener');return true}AR.open=g.id;if(g.k==='web')arSpeak(g.t+'. '+g.h);render();scrollTo(0,0);return true}
 if(d.arx){AR.open=null;try{speechSynthesis.cancel()}catch(e){}render();return true}
 if(d.arsay){var g0=ARG.find(function(x){return x.id===AR.open});if(g0)arSpeak(g0.t+'. '+g0.h);return true}
 if(d.ardone){var a=arX(),id=d.ardone;a.webd=a.webd||{};a.webg=a.webg||{};if(a.webd[id]===today)return true;a.webd[id]=today;a.webg[id]=1;var r=arStars({game:id,n:1,ev:'web'});save();
  try{toast2(r.n?'+'+r.n+' ⭐ в копилку! Молодец!':'Молодец!');if(r.badges.length)setTimeout(function(){toast2('Новый значок: '+r.badges.map(function(b){return b[0]+' '+b[1]}).join(', '))},1800);arSpeak(r.n?'Молодец! Плюс '+r.n+(r.n===1?' звезда':' звезды')+' в копилку!':'Молодец!')}catch(e){}render();return true}
 if(d.archl){var b=arX().best[d.archl]||0;if(!b||!d.arto)return true;crPost(d.arto,'challenge','',{g:d.archl,s:b}).then(function(){try{toast2('⚔️ Вызов отправлен: '+d.arto)}catch(_){}render()}).catch(function(){try{toast2('Не получилось отправить, попробуй ещё раз')}catch(_){}});return true}
 if(d.armore){AR.more=AR.more||{};AR.more[d.armore]=1;var y=scrollY;render();scrollTo(0,y);return true}
 if(d.arsk!==undefined){arX().skin=d.arsk;save();render();return true}
 if(d.arj){var t=document.getElementById('ar-s-'+d.arj);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return true}
 if(d.arm!==undefined){var m=arMine()[+d.arm];if(m&&m.play)m.play();return true}
 if(d.arfs){var f=document.getElementById('arfr');if(f&&f.requestFullscreen)f.requestFullscreen().catch(function(){});return true}
 return false}
/* ---------- Копилка звёзд за все игры: S.ar.st (всего), S.ar.gs{игра}, S.ar.ev{событие}, S.ar.bd{значок:дата}, S.ar.once, S.ar.day ---------- */
var ARSK=[['','Как в игре',0],['#ff4fa3','Розовый',0],['#7b3dff','Фиолетовый',0],['#1fb36b','Изумрудный',15],['#ff8a3d','Апельсин',30],['#2fb8ff','Небо',50],['#ffc21f','Золото',80],['#e03131','Рубин',120],['#00c2a8','Бирюза',170],['#8a5a3b','Шоколад',230]];
var ARFL=[['2048','','2048: Океан',20],['2048','','2048: Космос',60],['blocks','','Блокопад: Пастель',10],['blocks','','Блокопад: Неон',40]];
function arE(a,k){return +((a.ev||{})[k]||0)}
function arAiW(a){return arE(a,'ai0')+arE(a,'ai1')+arE(a,'ai2')}
var ARB=[['first','🏆','Первая победа','Обыграй компьютер',function(a){return arAiW(a)>=1}],
 ['ai10','🤖','Сильнее робота','10 побед над компьютером',function(a){return arAiW(a)>=10}],
 ['hard','🔥','Чемпионка','Победа на «Трудном»',function(a){return arE(a,'ai2')>=1}],
 ['hard5','🌋','Огонь!','5 побед на «Трудном»',function(a){return arE(a,'ai2')>=5}],
 ['duo','👭','Вместе веселее','5 игр вдвоём',function(a){return arE(a,'duo')+arE(a,'net')>=5}],
 ['net','🌍','Через интернет','Сыграй по сети',function(a){return arE(a,'net')>=1}],
 ['ace','🕳️','С одного удара','Лунка в гольфе с одного удара',function(a){return arE(a,'ace')>=1}],
 ['golf9','⛳','Все 9 лунок','Полный раунд гольфа',function(a){return arE(a,'golf9')>=1}],
 ['t512','🔢','Пятьсот двенадцать','Собери 512 в 2048',function(a){return arE(a,'t512')>=1}],
 ['t2048','👑','2048!','Собери 2048',function(a){return arE(a,'t2048')>=1}],
 ['box5','📦','Грузчица','5 уровней «Ящиков»',function(a){return arE(a,'box')>=5}],
 ['box12','🏗️','Мастер ящиков','12 уровней «Ящиков»',function(a){return arE(a,'box')>=12}],
 ['box24','🏰','Королева склада','Все 24 уровня «Ящиков»',function(a){return arE(a,'box')>=24}],
 ['row20','🧱','20 рядов','20 рядов за игру в Блокопаде',function(a){return arE(a,'row20')>=1}],
 ['web10','🧭','Исследовательница','Справься с 10 разными играми с полок',function(a){return Object.keys(a.webg||{}).length>=10}],
 ['many','🎮','Мастер на все руки','Сыграй в 8 разных игр',function(a){return Object.keys(a.last||{}).length>=8}],
 ['s50','⭐','50 звёзд','Собери 50 звёзд',function(a){return (a.st||0)>=50}],
 ['s100','💫','100 звёзд','Собери 100 звёзд',function(a){return (a.st||0)>=100}],
 ['s250','🌠','250 звёзд','Собери 250 звёзд',function(a){return (a.st||0)>=250}]];
var ARCAP=20;
window.LZAR={get:function(){return arX()},set:function(k,v){arX()[k]=v;save()}};
function arStars(m){var a=arX(),g=String(m.game||'').slice(0,20),n=Math.max(0,Math.min(6,m.n|0)),ev=String(m.ev||'').slice(0,12),cap=false;
 a.ev=a.ev||{};a.gs=a.gs||{};a.once=a.once||{};a.bd=a.bd||{};if(!a.day||a.day.d!==today)a.day={d:today,g:{}};
 if(m.once){if(a.once[m.once]){n=0;ev=''}else a.once[m.once]=1}
 if(ev)a.ev[ev]=(a.ev[ev]||0)+1;
 if(arIsDay(g))n*=2;var left=ARCAP-(a.day.g[g]||0);if(n>left){cap=n>0&&left<=0;n=Math.max(0,left)}
 a.day.g[g]=(a.day.g[g]||0)+n;a.st=(a.st||0)+n;a.gs[g]=(a.gs[g]||0)+n;a.last[g]=a.last[g]||today;
 var nb=[];ARB.forEach(function(b){if(!a.bd[b[0]]&&b[4](a)){a.bd[b[0]]=today;nb.push([b[1],b[2]])}});
 return {n:n,st:a.st,badges:nb,cap:cap}}
addEventListener('message',function(e){var m=e.data;if(!m||!m.ar||e.origin!==location.origin)return;var a=arX(),id=m.game;
 if(m.ar==='stars'){var r=arStars(m);save();try{e.source.postMessage({ar:'got',n:r.n,st:r.st,badges:r.badges,cap:r.cap},'*')}catch(x){}return}
 if(m.score!=null&&+m.score>(a.best[id]||0)){a.best[id]=+m.score;arPostRec(id,+m.score)}
 if(!S.done['ar:'+today]){addStar(2,'ar:'+today);try{toast2('+2 👏 за игру сегодня!')}catch(e){}}else save()});
function arNext(st){var L=ARSK.map(function(x){return [x[2],'цвет «'+x[1]+'»']}).concat(ARFL.map(function(x){return [x[3],'поле «'+x[2]+'»']})).filter(function(x){return x[0]>st}).sort(function(p,q){return p[0]-q[0]});return L[0]||null}
function arBank(){var a=arX(),st=a.st||0,bd=a.bd||{},got=ARB.filter(function(b){return bd[b[0]]}).length,nx=arNext(st),cur=a.skin||'';
 var prev=0;ARSK.concat(ARFL.map(function(x){return [0,0,x[3]]})).forEach(function(x){if(x[2]<=st&&x[2]>prev)prev=x[2]});
 var pr=nx?Math.round((st-prev)/(nx[0]-prev)*100):100;
 return '<section class="ar-bank" id="ar-s-bank"><div class="ar-bk1"><div class="ar-jar"><span>⭐</span><b>'+st+'</b><small>'+plural(st,'звезда','звезды','звёзд')+'</small></div>'
  +'<div class="ar-bk2"><h2>Копилка звёзд</h2><p class="ar-why">Звёзды дают за победы над компьютером (на «Трудном» — больше), за игры вдвоём, лунки в гольфе, ряды в Блокопаде, уровни «Ящиков», плитки в 2048 и за «Получилось!» в головоломках и опытах. В «Игре дня» звёзды двойные.</p>'
  +(nx?'<div class="ar-pr"><i style="width:'+pr+'%"></i></div><p class="ar-nx">Ещё <b>'+(nx[0]-st)+' ⭐</b> — и откроется '+nx[1]+'</p>':'<p class="ar-nx">Ты открыла всё! 🎉</p>')+'</div></div>'
  +'<details class="ar-more"'+(matchMedia('(min-width:641px)').matches?' open':'')+'><summary>🎨 Цвета, поля и значки · '+got+' из '+ARB.length+'</summary><div class="ar-mg">'
  +'<div class="ar-sk"><b>Мой цвет в играх</b><div>'+ARSK.map(function(x){var ok=st>=x[2];return '<button class="ar-sc'+(x[0]===cur?' on':'')+(ok?'':' lk')+'" '+(ok?'data-arsk="'+x[0]+'"':'disabled')+' title="'+x[1]+(ok?'':' — за '+x[2]+' ⭐')+'">'+(x[0]?'<i style="background:'+x[0]+'"></i>':'🎲')+(ok?'':'<em>'+x[2]+'</em>')+'</button>'}).join('')+'</div></div>'
  +'<div class="ar-sk"><b>Поля</b><div>'+ARFL.map(function(x){var ok=st>=x[3];return '<span class="ar-fl'+(ok?' ok':'')+'">'+(ok?'✅ ':'🔒 ')+x[2]+(ok?'':' · '+x[3]+' ⭐')+'</span>'}).join('')+'</div><small>Поле выбирают в меню игры.</small></div>'
  +'<div class="ar-bd"><b>Значки · '+got+' из '+ARB.length+'</b><div class="ar-bdg">'+ARB.map(function(b){var on=bd[b[0]];return '<div class="ar-b'+(on?' on':'')+'" title="'+esc(b[3])+'"><span>'+b[1]+'</span><small>'+esc(b[2])+'</small></div>'}).join('')+'</div></div></div></details></section>'}
/* ---------- Рекорды семьи и «побей мой счёт» (через Круг: k 'result' data {ar:игра,s}, вызов k 'challenge' data {g,s}) ---------- */
var ARREC=[['blocks','Блокопад','🧱','очков'],['2048','2048','🔢','очков'],['golf','Мини-гольф','⛳','звёзд за раунд']];
function arOn(){return typeof CR!=='undefined'&&window.ONLINE&&!CR.off}
function arMeN(){try{return crMe()}catch(e){return 'Лиза'}}
function arFam(g){var b={};if(arOn())CR.feed.forEach(function(x){var d=x.data;if(x.k==='result'&&d&&(d.ar===g||(d.id&&d.g===g))&&+d.s>(b[x.from]||0))b[x.from]=+d.s});
 var me=arMeN(),mb=arX().best[g]||0;if(mb>(b[me]||0))b[me]=mb;
 return Object.keys(b).map(function(n){return {n:n,s:b[n]}}).sort(function(p,q){return q.s-p.s})}
function arPeople(){try{return FRM?['Лиза'].concat(crFriends()):crFriends()}catch(e){return []}}
function arIncoming(){if(!arOn())return [];var me=arMeN();return CR.feed.filter(function(x){return x.k==='challenge'&&x.to===me&&ARREC.some(function(r){return r[0]===x.data.g})&&!CR.feed.some(function(y){return y.k==='result'&&y.data&&y.data.id===x.id})}).slice(-3).reverse()}
function arFamily(){var ppl=arPeople();if(!arOn()||!ppl.length)return '';var me=arMeN(),inc=arIncoming();
 var h='<section class="shelf ar-fam" id="ar-s-fam"><div class="shh"><h2>👑 Рекорды семьи и подружек</h2></div><p class="ar-note">Поставь рекорд, и его увидят все в Круге. Нажми «Побей мой счёт» — и вызови кого-нибудь!</p>';
 if(inc.length)h+='<div class="ar-inc">'+inc.map(function(x){var r=ARREC.find(function(z){return z[0]===x.data.g});return '<div class="ar-ic"><span>'+r[2]+'</span><div><b>'+esc(x.from)+' '+(wkFem(x.from)?'вызвала':'вызвал')+' тебя!</b><small>'+r[1]+': побей '+x.data.s+' '+r[3]+'</small></div><button class="b1" data-cracc="'+x.id+'">Принять ⚔️</button></div>'}).join('')+'</div>';
 h+='<div class="ar-fg">'+ARREC.map(function(r){var L=arFam(r[0]),mine=arX().best[r[0]]||0,med=['🥇','🥈','🥉'];
  return '<div class="ar-fc"><div class="ar-fh"><span>'+r[2]+'</span><b>'+r[1]+'</b><small>'+r[3]+'</small></div><ol>'+(L.length?L.slice(0,4).map(function(x,i){return '<li class="'+(x.n===me?'me':'')+'"><i>'+(med[i]||(i+1))+'</i><span>'+esc(x.n===me?'Ты':x.n)+'</span><b>'+x.s+'</b></li>'}).join(''):'<li class="em">Пока никто не играл</li>')+'</ol>'
   +(mine?'<div class="ar-cw"><small>Побей мой счёт ('+mine+'):</small><div>'+ppl.map(function(n){return '<button data-archl="'+r[0]+'" data-arto="'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div></div>':'<button class="ar-pl" data-arp="'+r[0]+'">Сыграть ▶</button>')+'</div>'}).join('')+'</div></section>';
 return h}
function arFamTop(g){if(!ARREC.some(function(r){return r[0]===g})||!arOn())return '';var L=arFam(g),me=arMeN(),pd=CR.pend&&CR.pend.g===g;if(!L.length)return pd?'<span class="ar-ft">⚔️ Вызов: побей '+CR.pend.s+'!</span>':'';var t=L[0];
 return '<span class="ar-ft">👑 '+(t.n===me?'Рекорд семьи твой: '+t.s:'Рекорд семьи: '+esc(t.n)+' — '+t.s+'. Побей!')+(pd?' · ⚔️ вызов: '+CR.pend.s:'')+'</span>'}
function arPostRec(g,s){if(!arOn()||!ARREC.some(function(r){return r[0]===g}))return;var a=arX();a.posted=a.posted||{};if(s<=(a.posted[g]||0))return;a.posted[g]=s;
 crPost('','result','',{ar:g,s:s}).then(function(){try{toast2('👑 Новый рекорд отправлен в Круг: '+s)}catch(_){}}).catch(function(){a.posted[g]=0})}
function arPollCr(){if(typeof CR==='undefined'||CR.off||!window.ONLINE||CR.arp)return;CR.arp=1;if(typeof CRG!=='undefined'&&!CRG.some(function(x){return x[0]==='golf'}))CRG.push(['golf','Мини-гольф','⛳']);crPoll().then(function(){if(view==='arcade'&&!AR.open){var y=scrollY;render();scrollTo(0,y)}}).catch(function(){})}
/* подключение к каркасу */
XV.arcade=arcadeView;V2G.arcade='create';
(function(){var _x=x2Click;x2Click=function(d){return arClick(d)||_x(d)}})();
if(!SHELF.create.some(function(t){return t[3]==='arcade'}))SHELF.create.splice(4,0,['games','Игротека','Головоломки, код, музыка, опыты','arcade','']);
if(SNAV.create&&!SNAV.create.some(function(t){return t[0]==='arcade'}))SNAV.create.splice(3,0,['arcade','Игротека','games']);

/* ---------- «Как это сделано»: разбираем игры по правилам «когда… то…» (view 'howto', префикс hz-) ---------- */
var HW={g:null,v:{},n:0,tip:'',tool:'#',msg:''};
var HWG={
 blocks:{t:'Блокопад',ic:'🧱',u:'ar/blocks.html',intro:'Любая игра — это набор правил «когда… то…». Вот правила Блокопада. Поменяй одно и посмотри, что случится!',
  r:[{k:'cols',w:'Когда игра начинается,',t:'клеток в ширину',o:[['6','6'],['10','10'],['14','14']],d:'10',tip:'Узкое поле — труднее: фигурам тесно. Широкое — легче, но ряд собирать дольше.'},
   {k:'rows',w:'и',t:'клеток в высоту',o:[['12','12'],['20','20'],['26','26']],d:'20',tip:'Чем ниже поле, тем быстрее оно заполняется. Это тоже делает игру труднее.'},
   {k:'speed',w:'Каждые',t:'фигура падает на клетку',o:[['1500','1,5 секунды'],['800','0,8 секунды'],['300','0,3 секунды']],d:'800',tip:'Скорость — главная ручка сложности. Почти все игры становятся быстрее, когда ты играешь лучше.'},
   {k:'lines',w:'Когда собрано',t:'рядов, уровень +1 и всё быстрее',o:[['3','3'],['10','10'],['30','30']],d:'10',tip:'Так игра растёт вместе с тобой: сначала легко, потом всё труднее.'},
   {k:'pts',w:'Когда ряд исчезает,',t:'очков за ряд',o:[['10,30,50,80','10'],['100,300,500,800','100'],['1000,3000,5000,8000','1000']],d:'100,300,500,800',tip:'Очки сами по себе ничего не меняют, но за ними интересно гнаться. А за 4 ряда сразу дают больше, чем за 4 по одному!'},
   {k:'pieces',w:'Сверху падают',t:'',o:[['0123456','все 7 фигур'],['01','палки и квадраты'],['1','только квадраты'],['56','только змейки']],d:'0123456',tip:'Если падают только квадраты, игра становится совсем лёгкой. А одни змейки — очень трудной!'},
   {k:'ghost',w:'Когда фигура падает, внизу',t:'',o:[['1','видна её тень'],['0','тени нет']],d:'1',tip:'Тень — подсказка, куда упадёт фигура. Хорошие игры помогают игроку, но не играют за него.'}]},
 '2048':{t:'2048',ic:'🔢',u:'ar/2048.html',intro:'В 2048 всего несколько правил, но из них получается целая игра. Поменяй правило и сыграй!',
  r:[{k:'n',w:'Поле размером',t:'клеток',o:[['3','3 × 3'],['4','4 × 4'],['5','5 × 5']],d:'4',tip:'На маленьком поле тесно, и проиграть легко. На большом места много.'},
   {k:'goal',w:'Ты побеждаешь, когда собрала',t:'',o:[['128','128'],['512','512'],['2048','2048']],d:'2048',tip:'Цель — то, ради чего играют. Маленькая цель — быстрая игра.'},
   {k:'four',w:'Когда ты делаешь ход, появляется новая плитка, и это «4»',t:'',o:[['0','никогда'],['0.1','иногда'],['0.5','через раз']],d:'0.1',tip:'Случайность делает каждую игру другой. Попробуй «никогда» и «через раз»: чувствуешь разницу?'},
   {k:'start',w:'В начале на поле',t:'плитки',o:[['1','1'],['2','2'],['4','4']],d:'2',tip:'С чего начинается игра, тоже правило.'}]},
 boxes:{t:'Ящики',ic:'📦',u:'ar/boxes.html',intro:'В Ящиках главное не правила, а уровни. Их придумывают отдельно. Нарисуй свой уровень, проверь, что он проходится, и сыграй!',r:[]}};
function hwX(){var a=arX();a.lv=a.lv||null;return a}
function hwUrl(){var g=HWG[HW.g];if(HW.g==='boxes')return HW.play?g.u+'?lv='+encodeURIComponent(HW.play):g.u;var q=[];g.r.forEach(function(r){var v=HW.v[r.k];if(v!=null&&v!==r.d)q.push(r.k+'='+encodeURIComponent(v))});return g.u+(q.length?'?'+q.join('&'):'')}
function hwGrid(){var a=hwX();if(!a.lv){var W=8,H=7,L=[];for(var y=0;y<H;y++){var r='';for(var x=0;x<W;x++)r+=(y===0||y===H-1||x===0||x===W-1)?'#':' ';L.push(r)}a.lv=L}return a.lv}
function hwSolve(L){var W=L[0].length,walls={},goals=[],bx=[],p=null;L.forEach(function(r,y){for(var x=0;x<W;x++){var c=r[x],k=y*W+x;if(c==='#')walls[k]=1;if('.*+'.indexOf(c)>=0)goals.push(k);if('$*'.indexOf(c)>=0)bx.push(k);if('@+'.indexOf(c)>=0)p=k}});
 if(p==null)return 'Поставь героя.';if(!bx.length)return 'Поставь хотя бы один ящик.';if(bx.length!==goals.length)return 'Ящиков '+bx.length+', а кружков '+goals.length+'. Их должно быть поровну.';
 var G=goals.slice().sort().join(','),D=[-1,1,-W,W],st=p+'|'+bx.slice().sort().join(','),seen={},q=[[p,bx,0]];seen[st]=1;
 for(var i=0;i<q.length;i++){var s=q[i];if(s[1].slice().sort().join(',')===G)return s[2];if(i>150000)return 'Уровень слишком большой, я не успел проверить.';
  for(var d=0;d<4;d++){var n=s[0]+D[d];if(walls[n])continue;var b=s[1],j=b.indexOf(n);if(j>=0){var n2=n+D[d];if(walls[n2]||b.indexOf(n2)>=0)continue;b=b.slice();b[j]=n2}var key=n+'|'+b.slice().sort().join(',');if(!seen[key]){seen[key]=1;q.push([n,b,s[2]+1])}}}
 return 'Этот уровень пройти нельзя. Подвинь ящики или стены.'}
function hwRule(r){var cur=HW.v[r.k]!=null?HW.v[r.k]:r.d;return '<div class="hz-r"><span class="hz-w">'+esc(r.w)+'</span>'+r.o.map(function(o){return '<button class="hz-o'+(o[0]===cur?' on':'')+'" data-hwr="'+r.k+':'+o[0]+'">'+esc(o[1])+'</button>'}).join('')+(r.t?'<span class="hz-w">'+esc(r.t)+'</span>':'')+'</div>'}
function hwEditor(){var L=hwGrid(),T=[['#','Стена','🧱'],['$','Ящик','📦'],['.','Кружок','⭕'],['@','Герой','🙂'],[' ','Стёрка','🧽']],ic={'#':'🧱','$':'📦','.':'⭕','@':'🙂','*':'✅','+':'🙂',' ':''};
 return '<div class="hz-tools">'+T.map(function(t){return '<button class="hz-o'+(HW.tool===t[0]?' on':'')+'" data-hwt="'+(t[0]===' '?'_':t[0])+'">'+t[2]+' '+t[1]+'</button>'}).join('')+'</div>'
  +'<div class="hz-grid" style="grid-template-columns:repeat('+L[0].length+',1fr)">'+L.map(function(r,y){return r.split('').map(function(c,x){return '<button class="hz-cl'+(c==='#'?' wl':'')+'" data-hwc="'+x+','+y+'">'+ic[c]+'</button>'}).join('')}).join('')+'</div>'
  +'<div class="hz-act"><button class="b1 hz-b" data-hwchk="1">Проверить и сыграть</button><button class="b3 hz-b" data-hwclr="1">Очистить</button></div>'+(HW.msg?'<p class="hz-msg">'+esc(HW.msg)+'</p>':'')}
function howtoView(){
 if(!HW.g){var cards=Object.keys(HWG).map(function(k){var g=HWG[k];return '<button class="ar-c" data-hwg="'+k+'"><span class="ar-i" style="background:#f1ecf6">'+g.ic+'</span><span class="ar-t"><b>'+esc(g.t)+'</b><small>'+(k==='boxes'?'Придумай свой уровень':'Поменяй правила')+'</small></span></button>'}).join('');
  return shell('<div class="h3w"><section class="gph"><div><h1>Как это сделано</h1><p>Разбираем настоящие игры: из каких правил они состоят. Меняй правила и смотри, что получится.</p></div><span class="gi">'+thumb('games')+'</span></section><div class="ar-g">'+cards+'</div></div>','howto')}
 var g=HWG[HW.g],say=HW.tip||g.intro;
 var left=HW.g==='boxes'?hwEditor():'<div class="hz-rs">'+g.r.map(hwRule).join('')+'</div><div class="hz-act"><button class="b3 hz-b" data-hwreset="1">Вернуть как было</button><button class="b1 hz-b" data-go="studio" data-tab="games">Собрать свою игру →</button></div>';
 return shell('<div class="hz"><div class="ar-bar"><button class="ar-bk" data-hwx="1">← Все разборы</button><b>'+g.ic+' Как сделан «'+esc(g.t)+'»</b></div>'
  +'<div class="hz-say"><span class="hz-gf">'+GFACE(52)+'</span><p>'+esc(say)+'</p><button class="hz-snd" data-hwsay="1" title="Прочитать вслух">🔊</button></div>'
  +'<div class="hz-cols"><div class="hz-l">'+left+'</div><div class="hz-fr"><iframe src="'+hwUrl()+'" title="'+esc(g.t)+'" sandbox="allow-scripts allow-same-origin"></iframe></div></div></div>','howto')}
function hwClick(d){
 if(d.hwg){HW.g=d.hwg;HW.v={};HW.tip='';HW.msg='';HW.play=null;render();scrollTo(0,0);return true}
 if(d.hwx){HW.g=null;render();return true}
 if(d.hwsay){try{genieSay(HW.tip||HWG[HW.g].intro)}catch(e){}return true}
 if(d.hwreset){HW.v={};HW.tip='Всё как было. Сыграй и сравни!';render();return true}
 if(d.hwr){var p=d.hwr.split(':'),k=p[0],v=p.slice(1).join(':'),r=HWG[HW.g].r.find(function(x){return x.k===k});HW.v[k]=v;HW.tip=r.tip;HW.n++;
  if(HW.n>=3&&!S.done['hw:'+today]){addStar(2,'hw:'+today);try{toast2('+2 👏 ты настоящий игродел!')}catch(e){}}render();return true}
 if(d.hwt){HW.tool=d.hwt==='_'?' ':d.hwt;render();return true}
 if(d.hwc){var xy=d.hwc.split(',').map(Number),L=hwGrid(),t=HW.tool;if(t==='@')L.forEach(function(r,i){L[i]=r.replace('@',' ').replace('+','.')});
  var row=L[xy[1]].split(''),c=row[xy[0]];row[xy[0]]=t==='.'?(c==='$'?'*':c==='@'?'+':'.'):t==='$'?(c==='.'?'*':'$'):t==='@'?(c==='.'?'+':'@'):t;L[xy[1]]=row.join('');HW.msg='';save();render();return true}
 if(d.hwclr){arX().lv=null;hwGrid();HW.msg='';HW.play=null;save();render();return true}
 if(d.hwchk){var L2=hwGrid(),res=hwSolve(L2);if(typeof res==='number'){HW.msg='Проходится! Самый короткий путь — '+res+' '+plural(res,'шаг','шага','шагов')+'. Играй справа →';HW.play=L2.map(function(r){return r.replace(/ /g,'_')}).join('/');sfx.ok()}else{HW.msg=res;HW.play=null;sfx.no()}render();return true}
 return false}
XV.howto=howtoView;V2G.howto='create';
(function(){var _x=x2Click;x2Click=function(d){return hwClick(d)||_x(d)}})();
if(!SHELF.create.some(function(t){return t[3]==='howto'}))SHELF.create.splice(5,0,['games','Как это сделано','Разбираем игры по правилам','howto','']);

/* игры на двоих через интернет («Вместе») */
setTimeout(function(){try{ARG.forEach(function(g){if(g.net)lvRegisterGame(g.id,g.ic,g.t,g.u)})}catch(e){}},0);
