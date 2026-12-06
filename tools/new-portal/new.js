/* ---------- новый портал: каркас «Сцена 2» ---------- */
var GRP={today:'Сегодня',learn:'Учусь',create:'Творю',watch:'Смотрю и читаю',works:'Мои работы'};
var GROUPS={learn:1,create:1,watch:1,works:1};
var V2G={home:'today',r:'learn',en:'learn',riddles:'learn',school:'learn',subj:'learn',secret:'learn',genie:'learn',prog:'learn',train:'learn',studio:'create',album:'create',learn:'learn',create:'create',watch:'watch',works:'works'};
var GIC={today:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 learn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8l10-5 10 5-10 5z"/><path d="M6 10v5c3 3 9 3 12 0v-5"/></svg>',
 create:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="11" cy="7" r="1.2"/><circle cx="16" cy="8" r="1.2"/></svg>',
 watch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="3"/><path d="M10 9l5 2.5-5 2.5z"/><path d="M8 21h8"/></svg>',
 works:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>'};
var LOGO2='<svg viewBox="0 0 44 44" role="img" aria-label="Портал Лизы"><rect width="44" height="44" rx="12" fill="#ff2e6e"/><rect x="22" width="22" height="44" rx="12" fill="#7b3dff" opacity=".85"/><text x="20" y="31" text-anchor="middle" font-family="Unbounded,Manrope,sans-serif" font-size="22" font-weight="800" fill="#fff">Л</text><path d="M35 5L36.5 9.5L41 11L36.5 12.5L35 17L33.5 12.5L29 11L33.5 9.5Z" fill="#ffd84d"/></svg>';
function thumb(k){return '<span class="th">'+(THB[k]||THB.today)+'</span>'}
var TOAST2=null;
function toast2(m){var o=document.getElementById('toast2');if(o)o.remove();var t=document.createElement('div');t.id='toast2';t.className='toast2';t.textContent=m;document.body.appendChild(t);clearTimeout(TOAST2);TOAST2=setTimeout(function(){t.remove()},2600)}
function shell(inner,cur){
 var g=V2G[view]||V2G[cur]||'today';
 var tn=function(k){var go=k==='today'?'home':k;return '<button class="tn" data-go="'+go+'" aria-current="'+(g===k)+'">'+GIC[k]+'<span>'+GRP[k]+'</span></button>'};
 var bn=function(k,t){var go=k==='today'?'home':k;return '<button data-go="'+go+'" aria-current="'+(g===k)+'">'+GIC[k]+t+'</button>'};
 var ks=['today','learn','create','watch','works'];
 var crumb=(view!=='home'&&!GROUPS[view]&&g!=='today'&&!(view==='read'&&RS.open))?snav(g):'';
 var av=AVA_IMG?'<img src="'+AVA_IMG+'" alt="Лиза">':'Л';
 return '<div class="app2"><header class="hdr"><div class="hdr-in"><button class="lgo" data-go="home">'+LOGO2+'<span>Портал Лизы</span></button><nav class="tnav">'+ks.map(tn).join('')+'</nav>'
  +'<span class="hst" title="Аплодисменты">👏 '+S.stars+'</span><span class="hst" title="Дней подряд">'+FLAME(streak()>0,16)+' '+streak()+'</span>'
  +'<button class="hpar" data-go="pgate">Родителям</button><button class="hav" data-go="pin" aria-label="Выйти" title="Выйти">'+av+'</button></div></header>'
  +'<main class="main m2">'+crumb+inner+'</main>'
  +'<nav class="bnav">'+bn('today','Сегодня')+bn('learn','Учусь')+bn('create','Творю')+bn('watch','Смотрю')+bn('works','Работы')+'</nav></div>'}

/* мастерская дня: каждый день новая практика */
var WS=[
 ['photo','Фотоохота: найди дома три круглые вещи, сфотографируй и собери из них коллаж.','а по-английски «круглый» — round','album',''],
 ['draw','Нарисуй своё любимое животное в самом необычном месте: на Луне, в метро, в торте.','животное — animal','studio','draw'],
 ['cartoon','Сделай мультик на 3 сцены: как прошло твоё утро.','утро — morning','studio','mult'],
 ['secrets','Придумай загадку про вещь с кухни и запиши её в блокнот секретов.','кухня — kitchen','secret',''],
 ['photo','Цветная охота: сфотографируй что-то синее, что-то жёлтое и что-то красное.','blue · yellow · red','album',''],
 ['games','Собери свою игру-ловилку и дай поиграть маме или папе.','поймай — catch','studio','games'],
 ['draw','Нарисуй карту своей комнаты: где кровать, где стол, где спрятан клад.','карта — map','studio','draw'],
 ['genie','Расскажи Джинну, что сегодня было самое интересное, и спроси у него один вопрос «почему».','почему — why','genie',''],
 ['cartoon','Мультик про тигрёнка, который учится рычать: Р-Р-Р!','тигр — tiger','studio','mult'],
 ['photo','Фото-история в 4 кадрах: как я делаю бутерброд.','бутерброд — sandwich','album',''],
 ['draw','Нарисуй погоду за окном прямо сейчас и подпиши, какая она.','погода — weather','studio','draw'],
 ['riddles','Отгадай три загадки, а потом придумай свою для папы.','загадка — riddle','riddles','']];
function wsToday(){return WS[Math.abs([...today].reduce(function(a,c){return a*31+c.charCodeAt(0)},7))%WS.length]}

var SHELF={
 create:[['cartoon','Мультстудия','Сцены, герои, озвучка','studio','mult'],['draw','Рисовалка','Кисти, слои, галерея','studio','draw'],['photo','Фото','Альбомы и коллажи','album',''],['games','Мои игры','Собери свою игру','studio','games'],['sing','Пение','Распевки и караоке','soon','']],
 learn:[['rsound','Звук Р','Тигриная разминка','r',''],['english','English','Слова, звуки, игры','en',''],['riddles','Загадки','Сундук и детективы','riddles',''],['lessons','Уроки','Фоксфорд на неделю','school',''],['today','Предметы','Математика, чтение, мир','subj',''],['secrets','Секреты и мечты','Блокнот и ключики','secret',''],['genie','Джинн','Спроси о чём угодно','genie',''],['portfolio','Прогресс','Что уже получается','prog','']],
 watch:[['video','Кинозал','Научпоп, музыка, интересное','soon',''],['read','Уголок чтения','Книжки по твоему уровню','soon',''],['news','Новости','Добрые новости мира','soon',''],['planet','Планетарий','Звёзды и планеты','soon','']]};
var GPH={learn:['Учусь','Звуки, слова, загадки и уроки. Учёба внутри игры.','lessons'],create:['Творю','Мультики, рисунки, фото и свои игры. Всё сохраняется в «Мои работы».','draw'],watch:['Смотрю и читаю','Хорошие видео, книжки и новости. Раздел собирается, скоро откроется.','video'],works:['Мои работы','Рисунки, мультики и фото в одном месте.','portfolio']};
function stat2(v){try{
 if(v==='r'){var dd=r2d();return R2DAY.filter(function(x){return (dd[x[0]]||0)>=x[3]}).length+' из 4 сегодня'}
 if(v==='en')return EN.filter(function(w){return box(w[1])>=3}).length+' слов выучено';
 if(v==='riddles')return rzSolvedN()+' отгадано';
 if(v==='secret')return S.nb.keys+' 🔑';
 if(v==='album')return AL.list&&AL.list.length?AL.list.length+' фото и видео':'';
}catch(e){}return ''}
function tileBtn(t){var k=t[0],n=t[1],sub=t[2],go=t[3],tab=t[4],soon=go==='soon',s=soon?'':stat2(go);
 return '<button class="tl2'+(soon?' sn':'')+'" '+(soon?'data-soon="'+esc(n)+'"':'data-go="'+go+'"'+(tab?' data-tab="'+tab+'"':''))+'>'+thumb(k)+'<span class="tt"><b>'+esc(n)+'</b><small>'+esc(s||sub)+'</small></span>'+(soon?'<span class="st">скоро</span>':'')+'</button>'}
function shelf(id,title,note,list,more){return '<section class="shelf"><div class="shh"><h2>'+title+'</h2><em>'+note+'</em><span class="sp"></span>'+(more?'<button class="more" data-go="'+id+'">Все →</button>':'')+'</div><div class="tg2">'+list.map(tileBtn).join('')+'</div></section>'}
function worksAll(){var L=[];(GL.list||[]).forEach(function(g){var th=g.thumb||(GL.th[g.id]&&GL.th[g.id]!=='…'?GL.th[g.id]:'');L.push({src:'gal',id:g.id,th:th,t:g.title||(g.kind==='movie'?'Мультик':'Рисунок'),ic:g.kind==='movie'?'🎬':'🎨',d:String(g.date||'')})});
 (AL.list||[]).forEach(function(q){L.push({src:'album',id:q.id,th:q.thumb||'',t:q.cap||(q.kind==='video'?'Видео':'Фото'),ic:q.kind==='video'?'🎬':'📷',d:String(q.date||q.t||'')})});
 L.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0});return L}
function worksLoad(){if(GL.list===null&&!GL.loading)galLoad();if(AL.list===null&&!AL.ld){if(!ONLINE)AL.list=[];else{AL.ld=1;alLoad()}}}
function polGrid(L){return '<div class="wg">'+L.map(function(w,i){return '<button class="pol" data-wopen="'+w.src+':'+esc(w.id)+'" style="--rt:'+(((i*37)%5-2)*.8)+'deg"><span class="pi"><span>'+(w.th?'<img src="'+w.th+'" alt="">':w.ic)+'</span></span><em>'+esc(w.t)+'</em></button>'}).join('')+'</div>'}
function groupView(g){var h=GPH[g];
 var head='<section class="gph"><div><h1>'+h[0]+'</h1><p>'+h[1]+'</p></div><span class="gi">'+thumb(h[2])+'</span></section>';
 if(g==='works'){worksLoad();var L=worksAll(),busy=(GL.list===null||AL.list===null)&&ONLINE;
  var body=L.length?polGrid(L):'<p class="wempty">'+(busy?'Загружаю работы…':'Пока пусто. Нарисуй что-нибудь или добавь фото, и оно появится здесь.')+'</p>';
  return shell('<div class="h3w">'+head+'<section class="wk"><div class="shh"><h2>Все работы</h2><em>'+(L.length?L.length+' '+plural(L.length,'работа','работы','работ'):'')+'</em><span class="sp"></span><button class="more" data-go="studio" data-tab="gal">Галерея</button><button class="more" data-go="album">Фотоальбом</button></div>'+body+'</section></div>',g)}
 var extra=g==='watch'?'<div class="soonb">Здесь будут Кинозал с хорошими роликами, Уголок чтения, Новости для Лизы и Планетарий. Папа задаёт правила, а подборка подстраивается под тебя.</div>':'';
 return shell('<div class="h3w">'+head+extra+'<div class="tg2">'+SHELF[g].map(tileBtn).join('')+'</div></div>',g)}
THB.math='<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" rx="18" fill="#e2efff"/><circle cx="132" cy="24" r="28" fill="#cfe2ff"/><g transform="rotate(-6 60 60)"><rect x="18" y="34" width="34" height="34" rx="8" fill="#3d8bff"/><text x="35" y="60" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="24" font-weight="800" fill="#fff">2</text></g><text x="66" y="62" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="24" font-weight="800" fill="#7b3dff">+</text><g transform="rotate(5 98 52)"><rect x="80" y="34" width="34" height="34" rx="8" fill="#ff2e6e"/><text x="97" y="60" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="24" font-weight="800" fill="#fff">3</text></g><text x="128" y="62" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="24" font-weight="800" fill="#7b3dff">=</text><g transform="rotate(-8 80 96)"><rect x="24" y="86" width="112" height="18" rx="4" fill="#ffd84d"/><path d="M34 86v7M46 86v5M58 86v7M70 86v5M82 86v7M94 86v5M106 86v7M118 86v5" stroke="#b07d00" stroke-width="2"/></g><path d="M0 -8Q1.2 -1.2 8 0Q1.2 1.2 0 8Q-1.2 1.2 -8 0Q-1.2 -1.2 0 -8Z" transform="translate(144 92)" fill="#ff8a3d"/></svg>';
THB.rus='<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" rx="18" fill="#ffe1ea"/><circle cx="28" cy="96" r="30" fill="#ffc7d6"/><g transform="rotate(-8 40 50)"><rect x="18" y="28" width="40" height="40" rx="9" fill="#ff2e6e"/><text x="38" y="58" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="26" font-weight="800" fill="#fff">А</text></g><g transform="rotate(4 82 56)"><rect x="62" y="36" width="40" height="40" rx="9" fill="#7b3dff"/><text x="82" y="66" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="26" font-weight="800" fill="#ffd84d">Б</text></g><g transform="rotate(-3 124 48)"><rect x="104" y="28" width="40" height="40" rx="9" fill="#ffd84d"/><text x="124" y="58" text-anchor="middle" font-family="Unbounded,sans-serif" font-size="26" font-weight="800" fill="#9e1035">В</text></g><g transform="rotate(-24 100 96)"><rect x="60" y="90" width="64" height="11" rx="4" fill="#1fb36b"/><path d="M124 90 L138 95.5 L124 101Z" fill="#ffe0b0"/><path d="M134 93.5 L138 95.5 L134 97.5Z" fill="#241a3d"/><rect x="54" y="90" width="8" height="11" rx="3" fill="#ff8a3d"/></g><path d="M0 -8Q1.2 -1.2 8 0Q1.2 1.2 0 8Q-1.2 1.2 -8 0Q-1.2 -1.2 0 -8Z" transform="translate(146 100)" fill="#7b3dff"/></svg>';
THB.sport='<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" rx="18" fill="#dcf5e8"/><circle cx="130" cy="28" r="30" fill="#bff0d6"/><path d="M14 92 Q40 20 80 60 T146 40" fill="none" stroke="#ff8a3d" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/><circle cx="60" cy="70" r="30" fill="#ff2e6e"/><path d="M30 70 h60 M60 40 v60" stroke="#fff" stroke-width="4"/><path d="M38 50 Q60 70 38 90 M82 50 Q60 70 82 90" fill="none" stroke="#fff" stroke-width="4"/><g transform="translate(104 64)"><path d="M0 22 L6 0 L22 0 L26 12 L44 16 Q50 18 48 26 L0 26Z" fill="#3d8bff"/><path d="M0 26 H48" stroke="#241a3d" stroke-width="4" stroke-linecap="round"/><path d="M10 6 h8 M12 12 h8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g><path d="M0 -8Q1.2 -1.2 8 0Q1.2 1.2 0 8Q-1.2 1.2 -8 0Q-1.2 -1.2 0 -8Z" transform="translate(22 22)" fill="#ffd84d"/></svg>';
THB.world='<svg viewBox="0 0 160 120" aria-hidden="true"><rect width="160" height="120" rx="18" fill="#e8f7d9"/><circle cx="76" cy="60" r="38" fill="#3db8ff"/><path d="M50 40 Q62 34 70 44 Q78 52 68 58 Q58 62 60 72 Q52 70 48 60 Q44 50 50 40Z M84 30 Q100 34 108 48 Q100 52 92 46 Q84 40 84 30Z M88 70 Q100 64 106 74 Q100 90 88 92 Q82 82 88 70Z" fill="#1fb36b"/><ellipse cx="76" cy="60" rx="52" ry="12" fill="none" stroke="#ffd84d" stroke-width="4" transform="rotate(-18 76 60)"/><path d="M128 84 Q148 74 146 54 Q126 58 124 78Z" fill="#1fb36b"/><path d="M124 92 Q130 72 144 58" stroke="#0d7a48" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M0 -8Q1.2 -1.2 8 0Q1.2 1.2 0 8Q-1.2 1.2 -8 0Q-1.2 -1.2 0 -8Z" transform="translate(24 22)" fill="#ff2e6e"/></svg>';
function subjThumb(s){s=String(s).toLowerCase();return /звук|р$/.test(s)&&/звук/.test(s)?'rsound':/матем|счёт|счет/.test(s)?'math':/русск|письм|пропис/.test(s)?'rus':/чтен|литер/.test(s)?'read':/физк|спорт|зарядк/.test(s)?'sport':/англ|english/.test(s)?'english':/окруж|мир|природ/.test(s)?'world':/музык|пени/.test(s)?'sing':/изо|рисов/.test(s)?'draw':/логик|загад/.test(s)?'riddles':'today'}
var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
function dayRu(d){var m=String(d).match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/);if(!m)return d;var dt=new Date(+m[3],+m[2]-1,+m[1]),t=new Date();t.setHours(0,0,0,0);var df=Math.round((t-dt)/864e5);return df===0?'сегодня':df===1?'со вчера':'с '+(+m[1])+' '+MON[+m[2]-1]}
function taskTx(tx){var m=String(tx).match(/^(Фоксфорд),?\s*урок\s*(\d+)\s*«(.+)»\s*:?\s*(.*)$/i);if(!m)return '<p class="dt2-t">'+esc(tx)+'</p>';var a=m[4]?m[4].charAt(0).toUpperCase()+m[4].slice(1):'';return '<div class="dt2-t"><small class="dt2-k">'+m[1]+' · урок '+m[2]+'</small><b>'+esc(m[3])+'</b>'+(a?'<span class="dt2-x">'+esc(a)+'</span>':'')+'</div>'}
var SNAV={learn:[['r','Звук Р','rsound'],['en','English','english'],['riddles','Загадки','riddles'],['school','Уроки','lessons'],['subj','Предметы','math'],['secret','Секреты','secrets'],['genie','Джинн','genie'],['prog','Прогресс','portfolio']],
 create:[['studio:mult','Мультстудия','cartoon'],['studio:draw','Рисовалка','draw'],['studio:games','Игры','games'],['studio:gal','Галерея','portfolio'],['album','Фото','photo'],['sing','Пение','sing']],
 watch:[['kino','Кинозал','video'],['read','Чтение','read'],['news','Новости','news'],['planet','Планетарий','planet']]};
function snav(g){var L=SNAV[g];if(!L)return '';var curk=view==='studio'?'studio:'+(MV.tab||'draw'):view;
 return '<nav class="snav"><button class="snh" data-go="'+g+'">'+GRP[g]+'</button>'+L.map(function(x){var p=x[0].split(':');return '<button class="sni" data-go="'+p[0]+'"'+(p[1]?' data-tab="'+p[1]+'"':'')+' aria-current="'+(curk===x[0])+'"><span class="snt">'+THB[x[2]]+'</span>'+x[1]+'</button>'}).join('')+'</nav>'}
