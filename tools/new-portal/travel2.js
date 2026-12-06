/* ---------- Путешествия, часть 2: дневник, великие путешествия, страна недели, паспорт ---------- */
TV.qa={};TV.tab='map';
var TTABS=[['map','Карта','🗺️'],['diary','Дневник','📔'],['great','Великие путешествия','⛵'],['week','Страна недели','🌍'],['pass','Паспорт','🛂']];
function T2(){var T=T1();T.dy=T.dy||{};T.st=T.st||{};return T}
function tTabs(){return '<nav class="ttabs">'+TTABS.map(function(t){return '<button class="'+((TV.tab||'map')===t[0]?'on':'')+'" data-ttab="'+t[0]+'"><span>'+t[2]+'</span>'+t[1]+'</button>'}).join('')+'</nav>'}
function wLoad(){if(window.WMAP||TV.wld)return;TV.wld=1;var s=document.createElement('script');s.src='wmap.js?v=1';s.onload=function(){if(view==='travel')render()};s.onerror=function(){TV.wld=0;toast2('Карта мира не загрузилась')};document.head.appendChild(s)}
function wP(lon,lat){return [(lon+180)*WMAP.K,(WMAP.B1-lat)*WMAP.K]}
function wSeg(pts){var out=[],cur=[];for(var i=0;i<pts.length;i++){var p=pts[i];if(i&&Math.abs(p[0]-pts[i-1][0])>180){var a=pts[i-1],e=a[0]>0?180:-180,f=(e-a[0])/((p[0]+(e>0?360:-360))-a[0]),la=a[1]+(p[1]-a[1])*f;cur.push([e,la]);out.push(cur);cur=[[-e,la]]}cur.push(p)}out.push(cur);return out}
function wLine(pts,cls){return wSeg(pts).map(function(s){return '<polyline class="'+cls+'" points="'+s.map(function(p){var q=wP(p[0],p[1]);return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ')+'"/>'}).join('')}
function wSvg(o){if(!window.WMAP){wLoad();return '<div class="wmap tld">Загружаю карту мира…</div>'}
 var b=o.bb||[-180,-58,180,84],a=wP(b[0],b[3]),c=wP(b[2],b[1]),vw=c[0]-a[0],vh=c[1]-a[1],f=Math.max(vw,vh*1.3)/34,hl=o.hl||[];
 var h='<svg class="wmap" viewBox="'+a[0].toFixed(1)+' '+a[1].toFixed(1)+' '+vw.toFixed(1)+' '+vh.toFixed(1)+'" style="--f:'+f.toFixed(2)+'px"><rect x="-50" y="-50" width="1100" height="500" class="wsea"/>';
 h+=WMAP.c.map(function(x){return '<path class="wc'+(hl.indexOf(x[0])>=0?' on':'')+'" d="'+x[1]+'"/>'}).join('');
 (o.routes||[]).forEach(function(r){h+=wLine(r.pts,'wr-all');if(r.upto>0)h+=wLine(r.pts.slice(0,r.upto+1),'wr-done')});
 (o.marks||[]).forEach(function(m){var q=wP(m[0],m[1]);h+='<g class="wm '+(m[3]||'')+'" transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+')"><circle r="'+(f*.28).toFixed(2)+'"/>'+(m[2]?'<text x="'+(f*.45).toFixed(2)+'" y="'+(f*.33).toFixed(2)+'" style="font-size:'+(f*.95).toFixed(2)+'px">'+esc(m[2])+'</text>':'')+'</g>'});
 if(o.cur){var q=wP(o.cur[0],o.cur[1]);h+='<g class="wcur" transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+')"><circle r="'+(f*.95).toFixed(2)+'"/><text style="font-size:'+(f*1.25).toFixed(2)+'px">'+o.cur[2]+'</text></g>'}
 return h+'</svg>'}
/* квесты */
function tRot(q,k){var n=q[1].length,r=k%n,o=q[1].slice(r).concat(q[1].slice(0,r));return [q[0],o,(q[2]-r+n)%n]}
function tQuiz(qs,key){var A=TV.qa[key]||{},ok=0;var h='<div class="tqz">'+qs.map(function(q,i){var a=A[i];if(a===q[2])ok++;return '<div class="tqq"><b>'+(i+1)+'. '+esc(q[0])+'</b><div>'+q[1].map(function(o,j){var cl=a===j?(j===q[2]?' ok':' no'):'';return '<button class="chip'+cl+'" data-tq="'+key+'|'+i+'|'+j+'">'+esc(o)+'</button>'}).join('')+'</div></div>'}).join('');
 var done=T2().st[key];h+=done?'<p class="tqd">🛂 Штамп уже в паспорте! Получен '+esc(String(done).split('-').reverse().join('.'))+'.</p>':ok===qs.length?'<button class="go tqs" data-tstamp="'+key+'">🛂 Поставить штамп в паспорт</button>':'<p class="tqh">Ответь на все вопросы правильно, и получишь штамп в паспорт путешественницы.</p>';
 return h+'</div>'}
/* ---------- Великие путешествия ---------- */
function tGag(){var i=65*Math.PI/180,u0=Math.asin(Math.sin(45.9*Math.PI/180)/Math.sin(i)),P=[],l0=null;for(var k=0;k<=48;k++){var u=u0+k/48*2*Math.PI,t=k/48*89,la=Math.asin(Math.sin(i)*Math.sin(u))*180/Math.PI,lo=Math.atan2(Math.cos(i)*Math.sin(u),Math.cos(u))*180/Math.PI-360*t/1436;if(l0===null)l0=63.3-lo;lo+=l0;lo=((lo+540)%360)-180;P.push([+lo.toFixed(2),+la.toFixed(2)])}P.push([45.9,51.27]);return P}
var GJ=[
 {id:'odys',t:'Одиссей',sub:'Домой через море чудес',yr:'около 3000 лет назад',em:'⛵',col:'#3d8bff',bb:[4,29.5,31,44],
  pts:[[26.24,39.96,'Троя'],[10.9,33.8,'Остров лотофагов'],[15.1,37.6,'Пещера циклопа'],[14.95,38.48,'Остров Эола'],[13.05,41.23,'Остров Цирцеи'],[14.35,40.55,'Сирены'],[15.63,38.25,'Сцилла и Харибда'],[14.4,35.9,'Остров Калипсо'],[19.9,39.6,'Остров феаков'],[20.7,38.4,'Итака']],
  st:[[0,'Давным-давно, почти три тысячи лет назад, греческий царь Одиссей поплыл домой с войны под городом Троя. Его остров Итака был совсем недалеко, но дорога заняла целых 10 лет! Эту историю рассказал древний поэт Гомер.'],
   [1,'Буря унесла корабли к берегам Африки. Там жили лотофаги. Они ели сладкий цветок лотос, и кто его пробовал, забывал дорогу домой. Одиссей силой увёл друзей на корабль.'],
   [2,'На большом острове (сейчас это Сицилия) жил великан-циклоп Полифем с одним глазом во лбу. Он запер моряков в пещере. Хитрый Одиссей сказал, что его зовут «Никто», и спас друзей, спрятав их под животами овец.'],
   [3,'Бог ветров Эол подарил Одиссею мешок, в котором были заперты все злые ветры. Но моряки подумали, что там золото, и развязали мешок. Буря унесла корабль назад!'],
   [4,'Волшебница Цирцея превратила друзей Одиссея в поросят. Одиссей с помощью волшебной травы победил её чары, и она вернула всем человеческий облик.'],
   [5,'Сирены пели так красиво, что моряки забывали обо всём и прыгали в море. Одиссей залепил друзьям уши воском, а себя велел привязать к мачте. Так он услышал песню и уцелел.'],
   [6,'Узкий пролив между чудовищем Сциллой и водоворотом Харибдой. Сейчас это Мессинский пролив между Италией и Сицилией. «Между Сциллой и Харибдой» до сих пор говорят, когда опасно с обеих сторон.'],
   [7,'Одиссей остался совсем один и попал на остров нимфы Калипсо. Она не отпускала его семь лет. Но он скучал по дому и построил плот.'],
   [8,'Добрый народ феаков выслушал его историю и на быстром корабле отвёз домой.'],
   [9,'Наконец Итака! Дома его ждали жена Пенелопа и сын Телемах, а старый пёс Аргус узнал хозяина первым. Длинное путешествие с приключениями до сих пор называют «одиссеей».']],
  q:[['Как Одиссей назвал себя циклопу?',['Никто','Царь','Друг'],0],['Что моряки сделали с мешком ветров?',['Развязали','Выбросили','Подарили'],0],['Сколько лет Одиссей добирался домой?',['10 лет','1 год','100 лет'],0]]},
 {id:'polo',t:'Марко Поло',sub:'Из Венеции в Китай',yr:'1271–1295',em:'🐫',col:'#ff8a3d',bb:[2,-4,128,56],
  pts:[[12.3,45.4,'Венеция'],[35.07,32.9,'Акра'],[56.3,27.1,'Ормуз'],[73,38,'Памир'],[76,39.5,'Кашгар'],[94.7,40.1,'Пустыня Гоби'],[116.4,39.9,'Пекин'],[118.6,24.9,'Цюаньчжоу'],[95.3,5.5,'Суматра'],[80,7,'Шри-Ланка'],[56.3,27.1,''],[39.7,41,'Трапезунд'],[29,41,'Константинополь'],[12.3,45.4,'']],
  st:[[0,'Марко Поло жил в Венеции, городе на воде, где вместо улиц каналы. Когда ему было 17 лет, в 1271 году, он отправился с папой и дядей в далёкий Китай.'],
   [1,'Сначала по морю до города Акра. Там они взяли святое масло в подарок для правителя Китая.'],
   [2,'Через пустыни Персии дошли до порта Ормуз. Хотели плыть дальше на корабле, но корабли там были сшиты верёвками и казались ненадёжными. Пошли по суше!'],
   [3,'Горы Памир такие высокие, что их называют «Крышей мира». Марко заметил, что там огонь горит хуже и еда варится дольше. Сейчас мы знаем почему: высоко в горах мало воздуха.'],
   [5,'Пустыня Гоби. Ночью путникам чудились голоса, которые звали их в сторону. На верблюдов вешали колокольчики, чтобы никто не потерялся.'],
   [6,'Через три с половиной года они пришли к Хубилай-хану, великому правителю. Марко служил ему 17 лет и удивлялся: бумажным деньгам, чёрным камням, которые горят (это уголь), и почте, где гонцы скакали на сменных лошадях.'],
   [8,'Домой поплыли по морю: 14 кораблей везли принцессу-невесту в Персию. На острове Суматра пять месяцев ждали попутного ветра. Марко увидел носорога и решил, что это единорог!'],
   [13,'Через 24 года путешественники вернулись в Венецию, и родные их не узнали! Потом Марко рассказал о своём путешествии, и книгу о нём читают уже 700 лет.']],
  q:[['В каком городе жил Марко Поло?',['Рим','Венеция','Париж'],1],['Кого Марко принял за единорога?',['Носорога','Слона','Лошадь'],0],['Что удивило Марко в Китае?',['Бумажные деньги','Снег','Кошки'],0]]},
 {id:'colu',t:'Христофор Колумб',sub:'На запад, чтобы попасть в Индию',yr:'1492–1493',em:'🧭',col:'#7b3dff',bb:[-88,8,2,46],
  pts:[[-6.9,37.2,'Палос'],[-17.2,28.1,'Канарские острова'],[-45,26,'Открытый океан'],[-74.5,24.05,'Сан-Сальвадор'],[-77.9,21.5,'Куба'],[-72.2,19.8,'Гаити'],[-25.7,37.7,'Азорские острова'],[-9.14,38.7,'Лиссабон'],[-6.9,37.2,'']],
  st:[[0,'Христофор Колумб верил, что Земля круглая. Значит, в Индию можно приплыть, если плыть не на восток, а на запад! 3 августа 1492 года из Испании вышли три корабля: «Санта-Мария», «Пинта» и «Нинья».'],
   [1,'На Канарских островах починили руль и набрали воды. Дальше только океан, которого ещё не было на картах.'],
   [2,'Больше месяца вокруг только вода. Моряки боялись и хотели повернуть назад. Колумб уговаривал: ещё чуть-чуть!'],
   [3,'12 октября матрос с мачты закричал: «Земля!» Это был остров на Багамах. Колумб думал, что приплыл в Индию, поэтому местных жителей назвал индейцами.'],
   [5,'Потом были большие острова Куба и Гаити. Европейцы впервые увидели кукурузу, гамак и попугаев.'],
   [8,'Колумб вернулся героем, но так и не узнал, что открыл для Европы новую часть света. Её назвали Америкой в честь другого мореплавателя, Америго Веспуччи.']],
  q:[['Куда хотел приплыть Колумб?',['В Индию','В Африку','На Луну'],0],['Сколько было кораблей?',['Три','Десять','Один'],0],['Как потом назвали новую землю?',['Австралия','Америка','Антарктида'],1]]},
 {id:'mage',t:'Фернан Магеллан',sub:'Первое плавание вокруг Земли',yr:'1519–1522',em:'🌏',col:'#1fb36b',bb:[-180,-58,180,62],
  pts:[[-6.35,36.78,'Испания'],[-16,28.3,''],[-43.2,-22.9,'Рио-де-Жанейро'],[-67.7,-49.3,'Патагония'],[-70.5,-53.3,'Магелланов пролив'],[-95,-35,''],[-140,-15,'Тихий океан'],[-175,5,''],[144.8,13.4,'Гуам'],[123.9,10.3,'Филиппины'],[127.4,0.68,'Острова пряностей'],[100,-15,''],[60,-35,''],[18.5,-34.4,'Мыс Доброй Надежды'],[-23.5,15,''],[-6.35,36.78,'']],
  st:[[0,'В 1519 году Фернан Магеллан повёл пять кораблей из Испании. Цель: найти путь к Островам пряностей, где растут гвоздика и мускатный орех. Тогда пряности стоили дороже золота!'],
   [2,'Корабли пересекли Атлантический океан и пришли к Бразилии. Моряки меняли ножницы и колокольчики на кур и фрукты.'],
   [3,'Дальше на юг вдоль Америки. Становилось всё холоднее. Зимовали в бухте, видели пингвинов и очень высоких людей, которых назвали патагонцами.'],
   [4,'Нашли узкий извилистый проход между океанами. Сейчас он называется Магелланов пролив. Ночью на берегу горели костры, и землю назвали Огненной Землёй.'],
   [6,'Новый океан был таким спокойным, что Магеллан назвал его Тихим. Но плыли больше трёх месяцев! Еда кончилась, и моряки грызли сухари и даже кожу с мачт.'],
   [9,'На Филиппинских островах Магеллан погиб в битве. Но его моряки решили продолжить путь.'],
   [10,'Наконец Острова пряностей! Корабль «Виктория» загрузил гвоздику и поплыл домой дальше на запад, вокруг Африки.'],
   [15,'В 1522 году «Виктория» вернулась в Испанию. Из 5 кораблей вернулся один, из 260 моряков всего 18. Но они впервые проплыли вокруг всей Земли и доказали, что она круглая!']],
  q:[['Как Магеллан назвал новый океан?',['Северный','Тихий','Сладкий'],1],['Что искали моряки?',['Пряности','Снег','Динозавров'],0],['Сколько кораблей вернулось домой?',['Пять','Ни одного','Один'],2]]},
 {id:'niki',t:'Афанасий Никитин',sub:'Хождение за три моря',yr:'1466–1475',em:'🐎',col:'#c8124f',bb:[22,8,90,62],
  pts:[[35.9,56.86,'Тверь'],[44,56.3,'Нижний Новгород'],[49.1,55.8,'Казань'],[48,46.35,'Астрахань'],[48.3,42.05,'Дербент'],[49.9,40.4,'Баку'],[53.06,36.56,''],[54.4,31.9,'Йезд'],[56.3,27.1,'Ормуз'],[72.9,18.55,'Чаул'],[77.5,17.9,'Бидар'],[73.2,17.6,''],[56.3,27.1,''],[46.3,38.1,'Тебриз'],[39.7,41,'Трапезунд'],[35.4,45,'Кафа'],[32,54.8,'Смоленск']],
  st:[[0,'Купец Афанасий Никитин жил в Твери. В 1466 году он поплыл по Волге торговать. Он и не знал, что попадёт в далёкую Индию!'],
   [3,'Под Астраханью на купцов напали разбойники и отобрали весь товар. Возвращаться домой без денег было нельзя, и Афанасий пошёл дальше.'],
   [5,'В Баку он видел, как из-под земли горит «неугасимый огонь». Это выходит природный газ.'],
   [8,'Он прошёл через всю Персию до порта Ормуз. Там узнал, что в Индии нет хороших коней, и купил коня, чтобы продать.'],
   [9,'Индия! Было так жарко, что люди ходили почти без одежды. А Афанасий был белый и в кафтане, и на него сбегались посмотреть.'],
   [10,'В городе Бидар он видел султана на золотом троне и боевых слонов. Всё, что видел, он записывал в дневник.'],
   [16,'Обратно он шёл через Персию, Турцию и Крым. Его дневник «Хождение за три моря» дошёл до нас. Три моря — это Каспийское, Аравийское и Чёрное.']],
  q:[['Как называется дневник Никитина?',['Сказка о рыбаке','Хождение за три моря','Вокруг света'],1],['Из какого города был Афанасий?',['Тверь','Москва','Киев'],0],['Что он повёз продавать в Индию?',['Сани','Слона','Коня'],2]]},
 {id:'gaga',t:'Юрий Гагарин',sub:'Первый человек в космосе',yr:'12 апреля 1961',em:'🚀',col:'#241a3d',bb:[-180,-58,180,80],pts:null,
  st:[[0,'12 апреля 1961 года, утро. Космодром Байконур. Юрий Гагарин сел в корабль «Восток» на верхушке ракеты и сказал: «Поехали!»'],
   [5,'Через 10 минут корабль вышел на орбиту. Гагарин стал первым человеком в космосе! Он увидел, что Земля круглая и окружена голубой дымкой.'],
   [18,'Над Тихим океаном. Корабль летел очень быстро: почти 8 километров в секунду. Это от Москвы до Петербурга примерно за минуту!'],
   [30,'Над Америкой была ночь, а потом Гагарин увидел, как встаёт Солнце. В космосе рассвет наступает быстро и очень ярко.'],
   [42,'Над Африкой включился тормозной двигатель, и корабль пошёл вниз. Снаружи он горел, как метеор, а внутри Гагарин был в безопасности.'],
   [49,'Полёт длился 108 минут: один круг вокруг Земли. Гагарин приземлился на парашюте у Волги. Первыми его встретили бабушка с внучкой. А 12 апреля теперь День космонавтики!']],
  q:[['Что сказал Гагарин при старте?',['Ура!','Поехали!','Пока!'],1],['Сколько кругов вокруг Земли он сделал?',['Один','Десять','Сто'],0],['Какой праздник 12 апреля?',['Новый год','День рождения','День космонавтики'],2]]}];
function gjPts(j){if(!j.pts){var P=tGag();j.pts=P.map(function(p,i){return [p[0],p[1],i===0?'Байконур':i===P.length-1?'Приземление':'']})}return j.pts}
function greatView(){var T=T2();
 if(!TV.gj)return '<p class="tlead">Истории про людей, которые первыми увидели новые земли. Читай по шагам, следи за маршрутом на карте, а в конце пройди маленький квест и получи штамп.</p><div class="gjl">'+GJ.map(function(j){var d=T.st['j:'+j.id];return '<button class="gjc" data-tgj="'+j.id+'" style="--c:'+j.col+'"><span class="gje">'+j.em+'</span><span class="gjt"><b>'+j.t+'</b><small>'+j.sub+'</small><em>'+j.yr+'</em></span>'+(d?'<span class="gjs">🛂</span>':'')+'</button>'}).join('')+'</div>';
 var j=GJ.find(function(x){return x.id===TV.gj}),P=gjPts(j),s=TV.gs||0,fin=s>=j.st.length,k=fin?P.length-1:j.st[s][0];
 var marks=P.map(function(p,i){return p[2]&&i<=k?[p[0],p[1],p[2],i===k?'wnow':'']:null}).filter(Boolean);
 var map=wSvg({bb:j.bb,routes:[{pts:P,upto:k}],marks:marks,cur:[P[k][0],P[k][1],j.em]});
 var body=fin?'<h3>Квест: что ты запомнила?</h3>'+tQuiz(j.q.map(function(q,i){return tRot(q,i+GJ.indexOf(j))}),'j:'+j.id)+'<div class="gjn"><button class="chip" data-tgs="-1">← Назад к истории</button></div>'
  :'<div class="gjp"><span>Шаг '+(s+1)+' из '+j.st.length+'</span>'+(P[k][2]?'<b>📍 '+esc(P[k][2])+'</b>':'')+'</div><p class="gjx">'+esc(j.st[s][1])+'</p><div class="gjn">'+(s?'<button class="chip" data-tgs="-1">← Назад</button>':'')+'<button class="chip" data-nsay="'+esc(j.st[s][1])+'">🔊 Послушать</button><span class="sp"></span><button class="go" data-tgs="1">'+(s===j.st.length-1?'К квесту →':'Дальше →')+'</button></div>';
 return '<div class="gjh"><button class="chip" data-tgj="">← Все путешествия</button><h2>'+j.em+' '+j.t+'</h2><em>'+j.yr+'</em></div><div class="gjw" style="--c:'+j.col+'">'+map+'<section class="gjb">'+body+'</section></div>'}
/* ---------- Страна недели ---------- */
var WK=[['JPN','🇯🇵','Япония','Токио','японский','Конничива!',[['🐒','снежная обезьяна'],['🦌','пятнистый олень'],['🐟','карп кои']],[['🍣','суши'],['🍜','рамен']],'Япония — это почти 7000 островов. Там ходит поезд-пуля «Синкансэн»: 300 километров в час!',['Аригато','спасибо']],
 ['EGY','🇪🇬','Египет','Каир','арабский','Ахлян!',[['🐪','верблюд'],['🐊','нильский крокодил'],['🐈','кошка']],[['🫓','лепёшки'],['🫘','фул из бобов']],'Пирамидам Египта больше 4500 лет. А через всю страну течёт Нил, одна из самых длинных рек в мире.',['Шукран','спасибо']],
 ['ITA','🇮🇹','Италия','Рим','итальянский','Чао!',[['🐺','волк'],['🐐','горный козёл'],['🐬','дельфин']],[['🍕','пицца'],['🍝','паста']],'Италия на карте похожа на сапог! А в городе Венеция вместо улиц каналы, и все ездят на лодках.',['Грацие','спасибо']],
 ['BRA','🇧🇷','Бразилия','Бразилиа','португальский','Оля!',[['🦜','попугай ара'],['🐆','ягуар'],['🦥','ленивец']],[['🍍','ананас'],['🥥','кокос']],'В Бразилии растут самые большие на Земле джунгли, Амазония. Их называют «лёгкими планеты».',['Обригада','спасибо']],
 ['AUS','🇦🇺','Австралия','Канберра','английский','Гудэй!',[['🦘','кенгуру'],['🐨','коала'],['🦆','утконос']],[['🍖','барбекю'],['🥧','пирожок с мясом']],'Австралия — страна, которая занимает целый материк. Когда у нас зима, там лето, и Новый год празднуют на пляже.',['Мэйт','друг']],
 ['IND','🇮🇳','Индия','Нью-Дели','хинди','Намасте!',[['🐅','бенгальский тигр'],['🐘','индийский слон'],['🦚','павлин']],[['🍛','карри'],['🫓','лепёшки чапати']],'В Индии придумали шахматы. А павлин — её национальная птица.',['Дханьявад','спасибо']],
 ['FRA','🇫🇷','Франция','Париж','французский','Бонжур!',[['🐓','петух'],['🦌','косуля'],['🐌','виноградная улитка']],[['🥐','круассан'],['🧀','сыр']],'Эйфелева башня летом становится выше на 15 сантиметров: железо от жары расширяется!',['Мерси','спасибо']],
 ['KEN','🇰🇪','Кения','Найроби','суахили','Джамбо!',[['🦁','лев'],['🦒','жираф'],['🦓','зебра']],[['🌽','каша угали'],['🍌','бананы']],'Через Кению проходит экватор. Там проходит великое переселение: миллион антилоп гну идёт через реку.',['Хакуна матата','нет проблем']],
 ['CHN','🇨🇳','Китай','Пекин','китайский','Ни хао!',[['🐼','большая панда'],['🐒','золотистая обезьяна'],['🐉','дракон из легенд']],[['🥟','пельмени цзяоцзы'],['🍚','рис']],'Великая Китайская стена такая длинная, что её строили больше 2000 лет. А ещё в Китае придумали бумагу.',['Сесе','спасибо']],
 ['MEX','🇲🇽','Мексика','Мехико','испанский','Ола!',[['🦋','бабочка монарх'],['🦎','аксолотль'],['🦅','орёл']],[['🌮','тако'],['🌶️','перец чили']],'Древние жители Мексики первыми стали делать напиток из какао. Так появился шоколад!',['Грасиас','спасибо']],
 ['NOR','🇳🇴','Норвегия','Осло','норвежский','Хей!',[['🦌','северный олень'],['🐋','кит'],['🦭','тюлень']],[['🐟','лосось'],['🧇','вафли']],'Летом на севере Норвегии солнце не заходит даже ночью, а зимой в небе светится северное сияние.',['Такк','спасибо']],
 ['THA','🇹🇭','Таиланд','Бангкок','тайский','Савади кха!',[['🐘','слон'],['🦎','геккон токи'],['🐒','макака']],[['🥭','манго с клейким рисом'],['🍜','том ям']],'Слон — символ Таиланда. А полное название Бангкока — самое длинное название города в мире!',['Коп кун кха','спасибо']]];
function wkIdx(){var d=new Date(),j=new Date(d.getFullYear(),0,1),w=Math.floor(((d-j)/864e5+j.getDay()+6)/7);return w%WK.length}
function wkQs(c,i){var others=WK.filter(function(x){return x!==c}),pick=function(f,n){var L=[],k=i*7+3;while(L.length<n){var v=f(others[k%others.length]);if(L.indexOf(v)<0)L.push(v);k+=5}return L};
 var aN=c[6].map(function(a){return a[1]});
 return [tRot(['Какая столица у страны '+c[2]+'?',[c[3]].concat(pick(function(x){return x[3]},2)),0],i),tRot(['Как там говорят «привет»?',[c[5]].concat(pick(function(x){return x[5]},2)),0],i+1),
  tRot(['Кто живёт в стране '+c[2]+'?',[c[6][0][0]+' '+c[6][0][1]].concat(pick(function(x){return x[6][0][0]+' '+x[6][0][1]},4).filter(function(v){return aN.indexOf(v.slice(v.indexOf(' ')+1))<0&&v.indexOf(c[6][0][1])<0}).slice(0,2)),0],i+2)]}
function weekView(){var T=T2(),ci=TV.wk!=null?TV.wk:wkIdx(),c=WK[ci],cur=wkIdx();
 var all='<div class="wkl">'+WK.map(function(x,i){return '<button class="chip'+(i===ci?' on':'')+'" data-twk="'+i+'">'+x[1]+' '+x[2]+(T.st['c:'+x[0]]?' 🛂':'')+(i===cur?' · эта неделя':'')+'</button>'}).join('')+'</div>';
 var card='<section class="wkc"><div class="wkt"><span class="wkf">'+c[1]+'</span><div><small>'+(ci===cur?'Страна этой недели':'Страна')+'</small><h2>'+c[2]+'</h2></div><span class="sp"></span><button class="chip" data-nsay="'+esc(c[2]+'. '+c[8])+'">🔊</button></div><p class="wkx">'+esc(c[8])+'</p>'
  +'<div class="tinf-g"><span>Столица<b>'+c[3]+'</b></span><span>Язык<b>'+c[4]+'</b></span><span>«Привет»<b>'+c[5]+'</b></span></div>'
  +'<h4>Кто там живёт</h4><div class="wka">'+c[6].map(function(a){return '<span><i>'+a[0]+'</i>'+a[1]+'</span>'}).join('')+'</div>'
  +'<h4>Что там едят</h4><div class="wka">'+c[7].map(function(a){return '<span><i>'+a[0]+'</i>'+a[1]+'</span>'}).join('')+'</div>'
  +'<div class="wkw"><small>Слово недели</small><b>'+c[9][0]+'</b> — '+c[9][1]+'</div></section>';
 var map='<div class="wkm">'+wSvg({hl:[c[0]],marks:[]})+'<p class="wkh">'+c[2]+' на карте мира</p></div>';
 return '<p class="tlead">Каждую неделю новая страна: флаг, животные, еда и одно слово на её языке. Ответь на три вопроса и получи штамп в паспорт.</p>'+all+'<div class="wkg">'+card+'<div class="wks">'+map+'<section class="wkc"><h3>Квест</h3>'+tQuiz(wkQs(c,ci),'c:'+c[0])+'</section></div></div>'}
/* ---------- Паспорт ---------- */
function tStamp(t,em,sub,col,i,real){return '<div class="tsp'+(real?' real':'')+'" style="--c:'+col+';--rt:'+(((i*53)%11)-5)*2+'deg"><span class="tse">'+em+'</span><b>'+esc(t)+'</b><small>'+esc(sub)+'</small></div>'}
function passView(){var T=T2(),L=[],i=0,P=tPins();
 if(P.length)L.push(tStamp('Таиланд','🇹🇭','была '+P.reduce(function(a,p){return a+(p.v||1)},0)+' '+plural(P.reduce(function(a,p){return a+(p.v||1)},0),'раз','раза','раз'),'#ff2e6e',i++,1));
 WK.forEach(function(c){var d=T.st['c:'+c[0]];if(d)L.push(tStamp(c[2],c[1],'изучила '+String(d).slice(8,10)+'.'+String(d).slice(5,7),'#3d8bff',i++))});
 GJ.forEach(function(j){var d=T.st['j:'+j.id];if(d)L.push(tStamp(j.t,j.em,'прошла путь','#1fb36b',i++))});
 var tot=1+WK.length+GJ.length;
 return '<section class="tpass"><div class="tph"><span>🛂</span><div><small>Паспорт путешественницы</small><h2>Лиза</h2><em>'+L.length+' '+plural(L.length,'штамп','штампа','штампов')+'</em></div></div>'
  +(L.length?'<div class="tspg">'+L.join('')+'</div>':'<p class="wempty">Пока пусто. Поставь булавку на карте, пройди квест в «Великих путешествиях» или в «Стране недели», и здесь появится первый штамп.</p>')
  +'<p class="tpl2">Розовый штамп — страна, где ты была по-настоящему. Синий — страна, которую изучила. Зелёный — великое путешествие. Всего можно собрать '+tot+' и больше: страны будут добавляться.</p></section>'}
/* ---------- Дневник путешественницы ---------- */
var DSTK=['☀️','🌊','🐚','🌴','🐘','🐠','🍉','🥥','🛕','⛵','🏝','🦋','🌺','🍦','🐒','✈️','📸','💖'];
function dyList(){var D=T2().dy;return Object.keys(D).map(function(k){return D[k]}).filter(function(x){return x&&!x.x}).sort(function(a,b){return String(b.c).localeCompare(String(a.c))})}
function dyPh(id){var q=(AL.list||[]).find(function(x){return x.id===id});return q&&q.thumb?q.thumb:''}
function dyEnsureAl(){if(AL.list===null&&!AL.ld){if(!ONLINE)AL.list=[];else{AL.ld=1;alLoad()}}}
function diaryView(){var T=T2();dyEnsureAl();
 if(TV.de)return dyEditor();
 if(TV.dv){var e=T.dy[TV.dv];if(e)return dyPage(e)}
 var L=dyList();
 return '<p class="tlead">Страница на каждую поездку: фото, наклейки, что ты видела и новое слово на местном языке. Можно заполнять прямо в пути с телефона.</p><div class="tbar"><button class="go tadd" data-tdnew>📔 Новая страница</button></div>'
  +(L.length?'<div class="dyl">'+L.map(function(e,i){var th=(e.ph||[]).map(dyPh).filter(Boolean)[0];return '<button class="dyc" data-tdv="'+e.id+'" style="--rt:'+(((i*37)%5-2)*.8)+'deg"><span class="dyi">'+(th?'<img src="'+th+'" alt="">':'<i>'+((e.stk||[])[0]||'📔')+'</i>')+'</span><b>'+esc(e.t)+'</b><small>'+esc(e.w||'')+'</small></button>'}).join('')+'</div>':'<p class="wempty">Пока нет ни одной страницы. Нажми «Новая страница» и расскажи о любой поездке: хоть о Таиланде, хоть о походе в парк.</p>')}
function dyPage(e){var P=e.pin?T1().p[e.pin]:null,ph=(e.ph||[]).map(function(id){return [id,dyPh(id)]});
 var stk=(e.stk||[]).map(function(s,i){var p=[[90,3,10],[93,30,-8],[89,58,12],[93,84,-10],[74,2,-6],[64,93,8],[2,94,-6],[34,94,6]][i%8];return '<span class="dys" style="left:'+p[0]+'%;top:'+p[1]+'%;--x:'+p[0]+';--y:'+p[1]+';--rt:'+p[2]+'deg">'+s+'</span>'}).join('');
 return '<div class="gjh"><button class="chip" data-tdv="">← Все страницы</button><span class="sp"></span><button class="chip" data-tded="'+e.id+'">✏️ Изменить</button></div>'
  +'<article class="dyp">'+stk+'<h2>'+esc(e.t)+'</h2><p class="dyw">'+esc(e.w||'')+(P?' · 📍 '+esc(P.n):'')+'</p>'
  +(ph.length?'<div class="dyph">'+ph.map(function(x,i){return '<span class="pol" style="--rt:'+(((i*41)%7-3)*1.5)+'deg"><span class="pi"><span>'+(x[1]?'<img src="'+x[1]+'" alt="">':'📷')+'</span></span></span>'}).join('')+'</div>':'')
  +(e.saw?'<h4>Что я видела</h4><p class="dyt">'+esc(e.saw)+'</p>':'')
  +(e.wd&&e.wd[0]?'<div class="wkw"><small>Новое слово</small><b>'+esc(e.wd[0])+'</b>'+(e.wd[1]?' — '+esc(e.wd[1]):'')+'</div>':'')
  +(e.mood?'<p class="dym">Настроение: <span>'+e.mood+'</span></p>':'')+'</article>'}
function dyEditor(){var f=TV.de,P=tPins(),al=(AL.list||[]).filter(function(q){return q.kind==='photo'});
 return '<section class="ted dye"><div class="ted-h"><b>'+(f.id?'Страница дневника':'Новая страница')+'</b><span class="sp"></span><button class="chip" data-tdx>✕</button></div>'
  +'<label class="ted-l">Куда ездили</label><input id="trv-dt" class="ted-i" maxlength="60" value="'+esc(f.t)+'" placeholder="Например: Пхукет с мамой и папой">'
  +'<label class="ted-l">Когда</label><input id="trv-dw" class="ted-i" maxlength="40" value="'+esc(f.w)+'" placeholder="Например: лето 2026">'
  +(P.length?'<label class="ted-l">Булавка на карте</label><div class="ted-em">'+P.map(function(p){return '<button class="chip'+(f.pin===p.id?' on':'')+'" data-tdpin="'+p.id+'">'+esc((p.em||'📍')+' '+p.n)+'</button>'}).join('')+'</div>':'')
  +'<label class="ted-l">Фото</label><div class="dyal">'+(f.ph||[]).map(function(id){var t=dyPh(id);return '<button class="dyt2 on" data-tdph="'+id+'">'+(t?'<img src="'+t+'" alt="">':'📷')+'</button>'}).join('')
  +'<label class="dyt2 dyup">'+(TV.dup?'<span>⏳</span>':'<span>＋</span><small>Новое фото</small>')+'<input id="trv-dup" type="file" accept="image/*" multiple hidden></label></div>'
  +(al.length?'<details class="dyfrom"><summary>Выбрать из фотоальбома ('+al.length+')</summary><div class="dyal">'+al.slice(0,60).map(function(q){var on=(f.ph||[]).indexOf(q.id)>=0;return '<button class="dyt2'+(on?' on':'')+'" data-tdph="'+q.id+'">'+(q.thumb?'<img src="'+q.thumb+'" alt="">':'📷')+'</button>'}).join('')+'</div></details>':(AL.list===null&&ONLINE?'<p class="ted-ph">Загружаю фотоальбом…</p>':''))
  +'<label class="ted-l">Наклейки</label><div class="ted-em">'+DSTK.map(function(s){return '<button class="chip'+((f.stk||[]).indexOf(s)>=0?' on':'')+'" data-tdstk="'+s+'">'+s+'</button>'}).join('')+'</div>'
  +'<label class="ted-l">Что я видела</label><textarea id="trv-ds" class="ted-i" rows="4" maxlength="1500" placeholder="Что было интересного? Кого встретила? Что попробовала?">'+esc(f.saw)+'</textarea>'
  +'<label class="ted-l">Новое слово на местном языке</label><div class="dywd"><input id="trv-d1" class="ted-i" maxlength="40" value="'+esc(f.wd[0])+'" placeholder="Савади кха"><input id="trv-d2" class="ted-i" maxlength="40" value="'+esc(f.wd[1])+'" placeholder="привет"></div>'
  +'<label class="ted-l">Настроение</label><div class="ted-em">'+['😍','😄','🤩','😌','🥵','😴'].map(function(m){return '<button class="chip'+(f.mood===m?' on':'')+'" data-tdmood="'+m+'">'+m+'</button>'}).join('')+'</div>'
  +'<div class="ted-b"><button class="go" data-tdsave>Сохранить страницу</button>'+(f.id?'<button class="chip no" data-tddel>'+(TV.del?'Точно удалить?':'Удалить')+'</button>':'')+'</div></section>'}
async function dyUpload(files){files=[].slice.call(files||[]);if(!files.length||!TV.de)return;TV.dup=1;render();var ok=0;
 S.alb=S.alb||{};S.alb.albums=S.alb.albums||[];if(!S.alb.albums.find(function(a){return a.n==='Путешествия'})){S.alb.albums.push({n:'Путешествия',e:'✈️'});save()}
 for(var i=0;i<files.length;i++){var f=files[i];if(String(f.type).indexOf("image")!==0)continue;try{var data=await alImg(f,1800,.86),th=await alThumbSq(data),id;
  if(ONLINE){var r=await gs('albumAdd',data,'photo','Путешествия','',th);id=r.id;AL.list=AL.list||[];AL.list.unshift({id:r.id,date:r.date,kind:'photo',album:'Путешествия',cap:'',thumb:th,fav:false});AL.full[r.id]=data}
  else{id='l'+Date.now()+i;AL.list=AL.list||[];AL.list.unshift({id:id,date:today,kind:'photo',album:'Путешествия',cap:'',thumb:th,fav:false,local:data})}
  if(TV.de){TV.de.ph=(TV.de.ph||[]).concat([id]);ok++}}catch(e){}}
 TV.dup=0;if(ok)toast2('Фото добавлено и сохранено в альбом «Путешествия»');else toast2('Фото не добавилось, попробуй ещё раз');if(view==='travel')render()}
function dySync(){var g=function(i){var e=document.getElementById(i);return e?e.value:null},f=TV.de;if(!f)return;var v;if((v=g('trv-dt'))!==null)f.t=v;if((v=g('trv-dw'))!==null)f.w=v;if((v=g('trv-ds'))!==null)f.saw=v;if((v=g('trv-d1'))!==null)f.wd[0]=v;if((v=g('trv-d2'))!==null)f.wd[1]=v}
function trvBind2(){var u=document.getElementById('trv-dup');if(u)u.onchange=function(){dySync();dyUpload(u.files);u.value=''};
 ['trv-dt','trv-dw','trv-ds','trv-d1','trv-d2'].forEach(function(i){var e=document.getElementById(i);if(e)e.oninput=dySync})}
function trvClick2(d){
 if(d.ttab){TV.tab=d.ttab;TV.gj=null;TV.dv=null;TV.de=null;TV.del=0;render();scrollTo(0,0);return true}
 if(d.tgj!==undefined){TV.gj=d.tgj||null;TV.gs=0;render();scrollTo(0,0);return true}
 if(d.tgs){var j=GJ.find(function(x){return x.id===TV.gj});TV.gs=Math.max(0,Math.min(j.st.length,(TV.gs||0)+(+d.tgs)));render();var w=document.querySelector('.gjw');if(w&&w.getBoundingClientRect().top<0)w.scrollIntoView();return true}
 if(d.tq){var p=d.tq.split('|');TV.qa[p[0]]=TV.qa[p[0]]||{};TV.qa[p[0]][+p[1]]=+p[2];var qs=p[0].charAt(0)==='j'?GJ.find(function(x){return 'j:'+x.id===p[0]}).q.map(function(q,i){return tRot(q,i+GJ.findIndex(function(x){return 'j:'+x.id===p[0]}))}):wkQs(WK.find(function(c){return 'c:'+c[0]===p[0]}),WK.findIndex(function(c){return 'c:'+c[0]===p[0]}));
  if(qs[+p[1]][2]===+p[2])sfx.ok();else sfx.no();render();return true}
 if(d.tstamp){var T=T2();if(!T.st[d.tstamp]){T.st[d.tstamp]=today;addStar(3,'trv:'+d.tstamp);save();sfx.great();confetti();toast2('Штамп в паспорте! 🛂')}render();return true}
 if(d.twk!==undefined){TV.wk=+d.twk;render();return true}
 if(d.tdnew!==undefined){TV.de={id:'',t:'',w:'',pin:'',ph:[],stk:[],saw:'',wd:['',''],mood:''};TV.dv=null;TV.del=0;render();return true}
 if(d.tdv!==undefined){TV.dv=d.tdv||null;TV.de=null;render();scrollTo(0,0);return true}
 if(d.tded){var e=T2().dy[d.tded];if(e){TV.de=JSON.parse(JSON.stringify(e));TV.de.wd=TV.de.wd||['',''];TV.de.ph=TV.de.ph||[];TV.de.stk=TV.de.stk||[];TV.del=0;render()}return true}
 if(d.tdx!==undefined){TV.de=null;TV.del=0;render();return true}
 if(d.tdpin){dySync();TV.de.pin=TV.de.pin===d.tdpin?'':d.tdpin;if(!TV.de.t){var pp=T1().p[d.tdpin];if(pp)TV.de.t=pp.n}render();return true}
 if(d.tdph){dySync();var L=TV.de.ph,i=L.indexOf(d.tdph);if(i>=0)L.splice(i,1);else L.push(d.tdph);var op=document.querySelector('.dyfrom[open]');render();if(op){var o=document.querySelector('.dyfrom');if(o)o.open=true}return true}
 if(d.tdstk){dySync();var S2=TV.de.stk,k=S2.indexOf(d.tdstk);if(k>=0)S2.splice(k,1);else if(S2.length<8)S2.push(d.tdstk);render();return true}
 if(d.tdmood){dySync();TV.de.mood=TV.de.mood===d.tdmood?'':d.tdmood;render();return true}
 if(d.tdsave!==undefined){dySync();var f=TV.de;if(!String(f.t).trim()){toast2('Напиши, куда ездили');return true}var D=T2().dy,isNew=!f.id,id=f.id||('d'+Date.now().toString(36));
  D[id]={id:id,t:String(f.t).trim().slice(0,60),w:String(f.w||'').slice(0,40),pin:f.pin||'',ph:(f.ph||[]).slice(0,24),stk:(f.stk||[]).slice(0,8),saw:String(f.saw||'').slice(0,1500),wd:[String(f.wd[0]||'').slice(0,40),String(f.wd[1]||'').slice(0,40)],mood:f.mood||'',c:(D[id]&&D[id].c)||Date.now()};
  if(isNew){addStar(2,'trv:d:'+id);sfx.great();confetti()}else sfx.ok();save();TV.de=null;TV.dv=id;render();scrollTo(0,0);return true}
 if(d.tddel!==undefined){if(!TV.del){TV.del=1;render();return true}var D2=T2().dy;if(TV.de&&D2[TV.de.id])D2[TV.de.id].x=1;save();TV.de=null;TV.dv=null;TV.del=0;toast2('Страницу убрала');render();return true}
 return false}
