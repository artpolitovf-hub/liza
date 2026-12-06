/* ---------- этап 2: Кинозал, Уголок чтения, Пение, Планетарий, Новости ---------- */
var XV={kino:function(){return kinoView()},read:function(){return readView()},sing:function(){return singView()},planet:function(){return planetView()},news:function(){return newsView()}};
['kino','read','news','planet'].forEach(function(k){V2G[k]='watch'});V2G.sing='create';
SHELF.watch=[['video','Кинозал','Научпоп, музыка, интересное','kino',''],['read','Уголок чтения','Истории по твоему уровню','read',''],['news','Новости','Добрые новости мира','news',''],['planet','Планетарий','Звёзды и планеты','planet','']];
SHELF.create[4]=['sing','Пение','Распевки и «попади в ноту»','sing',''];
GPH.watch=['Смотрю и читаю','Хорошие видео, истории и новости. Папа задаёт правила, а подборка подстраивается под тебя.','video'];
function X2(){S.kino=S.kino||{};['off','like','seen','hide'].forEach(function(k){S.kino[k]=S.kino[k]||{}});S.rd=S.rd||{};S.rd.done=S.rd.done||{};S.sg=S.sg||{};return S}
/* Кинозал: список роликов и рубрик — в new/kino.js (пополняется раз в неделю) */
var KV=window.LZ_KINO||[];
var KCAT=window.LZ_KINO_CAT||{all:'Всё'};
/* свежесть: новинка +3, через неделю +2, через три недели 0 — старое сползает вниз плавно */
function kAge(v){var d=v[5]?Date.parse(v[5]):0;return d?Math.max(0,(Date.now()-d)/864e5):99}
function kNew(v){return kAge(v)<8}
var KS={cat:'all',open:null,src:0};
function kScore(v){var k=S.kino,s=0;if(k.like[v[0]]===1)s+=3;if(k.like[v[0]]===-1)s-=6;
 KV.forEach(function(w){var l=k.like[w[0]];if(!l||w[0]===v[0])return;if(w[2]===v[2])s+=l*1.5;if(w[3]===v[3])s+=l});if(k.seen[v[0]])s-=1.2;s+=Math.max(0,3-kAge(v)/7);return s}
function kList(){X2();var k=S.kino;return KV.filter(function(v){return !k.hide[v[0]]&&!k.off[v[2]]&&(KS.cat==='all'||v[3]===KS.cat)}).map(function(v,i){return [kScore(v)-i*0.01,v]}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return x[1]})}
function kinoView(){X2();var k=S.kino,L=kList(),chans=[];KV.forEach(function(v){if(chans.indexOf(v[2])<0)chans.push(v[2])});
 var card=function(v){var l=k.like[v[0]];return '<div class="kc"><button class="kim" data-kv="'+v[0]+'"><img src="https:/'+'/i.ytimg.com/vi/'+v[0]+'/mqdefault.jpg" alt=""><span class="kd">'+v[4]+' мин</span>'+(k.seen[v[0]]?'<span class="ks">смотрела</span>':kNew(v)?'<span class="ks kn">новинка</span>':'')+'</button><b>'+esc(v[1])+'</b><small>'+esc(v[2])+' · '+(KCAT[v[3]]||'')+'</small><span class="kl"><button class="'+(l===1?'on':'')+'" data-klike="'+v[0]+':1" aria-label="Нравится">👍</button><button class="'+(l===-1?'on':'')+'" data-klike="'+v[0]+':-1" aria-label="Не нравится">👎</button>'+(window.P_PCODE?'<button data-khide="'+v[0]+'">Убрать</button>':'')+'</span></div>'};
 var nOff=Object.keys(k.off).filter(function(c){return k.off[c]}).length;
 var src=KS.src?'<section class="ksrc"><b>Мои источники</b><small>Выключи канал, и его ролики пропадут из подборки. Включить можно в любой момент.</small><div>'+chans.map(function(c){var on=!k.off[c],n=KV.filter(function(v){return v[2]===c}).length;return '<button class="'+(on?'on':'')+'" data-ksrc="'+esc(c)+'"><i></i>'+esc(c)+' <small>'+n+'</small></button>'}).join('')+'</div></section>':'';
 var cur=KS.open?KV.find(function(v){return v[0]===KS.open}):null;
 var pl=cur?'<div class="kpw"><div class="kp"><div class="kph"><b>'+esc(cur[1])+'</b><small>'+esc(cur[2])+'</small><span class="sp"></span><button class="chip" data-kclose>✕ Закрыть</button></div><div class="kfr"><iframe src="https:/'+'/www.youtube-nocookie.com/embed/'+cur[0]+'?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="'+esc(cur[1])+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div class="kpa"><span>Понравилось?</span><button class="b3" data-klike="'+cur[0]+':1">👍 Да</button><button class="b3" data-klike="'+cur[0]+':-1">👎 Не очень</button></div></div></div>':'';
 return shell('<div class="h3w"><section class="gph"><div><h1>Кинозал</h1><p>Мультфильмы, научпоп, природа, музыка, мастерим и English из разных каналов. Новинки — первыми. Ставь 👍 и 👎, и подборка подстроится под тебя.'+(KV.filter(kNew).length?' <b>Новых роликов: '+KV.filter(kNew).length+'</b>':'')+'</p></div><span class="gi">'+thumb('video')+'</span></section>'
  +'<div class="kbar">'+Object.keys(KCAT).map(function(c){return '<button class="chip '+(KS.cat===c?'on':'')+'" data-kcat="'+c+'">'+KCAT[c]+'</button>'}).join('')+'<span class="sp"></span><button class="chip '+(KS.src?'on':'')+'" data-kpanel>Источники'+(nOff?' · выкл '+nOff:'')+'</button></div>'+src
  +(L.length?'<div class="kg">'+L.map(card).join('')+'</div>':'<p class="wempty">Здесь пусто: включи источники или выбери другую рубрику.</p>')+'</div>'+pl,'kino')}
/* Уголок чтения: свои короткие истории */
var RD=[
 {id:'kit',t:'Кит и маяк',lv:1,k:'read',x:['Жил в море маленький кит. Ночью он боялся темноты.','Однажды он увидел на берегу маяк. Маяк мигал: раз, два, три.','Кит подплыл ближе. «Ты кто?» — спросил он. «Я маяк. Я свечу кораблям, чтобы они не заблудились».','С тех пор кит каждую ночь плавал к маяку. Он считал огоньки и больше не боялся.'],q:[['Чего боялся кит?',['темноты','акулы','шторма'],0],['Зачем маяк светит?',['чтобы кораблям было видно','чтобы рыбы спали','для красоты'],0],['Что делал кит у маяка?',['считал огоньки','пел песни','ловил рыбу'],0]]},
 {id:'luna',t:'Почему Луна меняется',lv:2,k:'planet',x:['Вечером Лиза посмотрела в окно. Луна была похожа на дольку апельсина.','«Вчера она была круглой! Кто её откусил?» — удивилась Лиза.','Папа улыбнулся: «Луна сама не светится. Её освещает Солнце. А мы видим только ту часть, на которую падает свет».','Лиза взяла фонарик и мячик. Она светила на мячик с разных сторон и увидела: то круг, то половинка, то тонкий серпик.','«Значит, Луну никто не ест!» — засмеялась она.'],q:[['На что была похожа Луна?',['на дольку апельсина','на звезду','на чашку'],0],['Что освещает Луну?',['Солнце','фонари','Земля светится'],0],['Что Лиза взяла для опыта?',['фонарик и мячик','лампу и тарелку','свечку и книгу'],0]]},
 {id:'muravey',t:'Муравей-строитель',lv:1,k:'draw',x:['Муравей Тим нашёл длинную травинку.','Он тянул её к муравейнику. Травинка была тяжёлая.','Тогда пришли друзья. Они взялись все вместе: раз-два, взяли!','Травинка поехала. Скоро у муравейника появилась новая крыша.'],q:[['Что нашёл Тим?',['травинку','листик','камешек'],0],['Кто помог Тиму?',['друзья','птица','жук'],0],['Что построили из травинки?',['крышу','мост','лодку'],0]]},
 {id:'snow',t:'Снежинка-путешественница',lv:2,k:'today',x:['Высоко в облаке родилась снежинка. У неё было шесть тонких лучиков.','Она полетела вниз и увидела город: крыши, машины, людей в шапках.','Снежинка села Лизе на варежку. «Смотри, она как звёздочка!» — сказала Лиза.','Лиза подышала на неё, и снежинка стала капелькой воды.','«Не грусти, — шепнула капелька. — Весной я стану ручейком, а летом снова поднимусь в облако».'],q:[['Сколько лучиков у снежинки?',['шесть','пять','восемь'],0],['Куда села снежинка?',['на варежку','на нос','на окно'],0],['Кем станет капелька весной?',['ручейком','сосулькой','облаком'],0]]},
 {id:'robot',t:'Робот, который учился смеяться',lv:3,k:'games',x:['В мастерской жил робот Бип. Он умел считать, носить коробки и включать свет. Но смеяться он не умел.','«Что такое смех?» — спросил он у девочки Лизы. Лиза подумала и рассказала ему смешную загадку.','Бип долго мигал лампочками. «Ошибка. Не понимаю», — сказал он.','Тогда Лиза надела кастрюлю на голову и прошлась как робот: топ-топ, бип-бип!','У Бипа вдруг запищал моторчик: «Хи-хи-бип!». «Вот это и есть смех!» — обрадовалась Лиза.','С тех пор Бип каждый день придумывает для Лизы одну шутку. Пока не очень смешную, но он старается.'],q:[['Что умел робот Бип?',['считать и носить коробки','летать','петь песни'],0],['Что Лиза надела на голову?',['кастрюлю','шляпу','корону'],0],['Как засмеялся Бип?',['«Хи-хи-бип!»','«Ха-ха-ха!»','«Бип-бип»'],0]]},
 {id:'kapitan',t:'Как Лиза нашла север',lv:3,k:'riddles',x:['Летом Лиза с папой пошли в лес за черникой. Лес был большой, и Лиза спросила: «А как найти дорогу домой?»','Папа показал ей компас. Стрелка всё время смотрела в одну сторону. «Синий конец показывает на север», — сказал папа.','«А если компаса нет?» Папа подвёл её к старой ели: «Смотри, с одной стороны на коре больше мха. Часто это северная сторона, там меньше солнца».','Ещё папа показал муравейник: с южной стороны он обычно пологий, потому что там теплее.','Домой они вернулись с полным ведёрком черники. А Лиза теперь знает целых три подсказки, где север.'],q:[['Куда показывает стрелка компаса?',['на север','на юг','на дом'],0],['Где на дереве больше мха?',['на северной стороне','на южной','на верхушке'],0],['За чем пошли в лес?',['за черникой','за грибами','за шишками'],0]]}];
var PAPER=[['Николай Носов','«Затейники», «Живая шляпа»'],['Виктор Драгунский','«Денискины рассказы»'],['Владимир Сутеев','«Под грибом», «Кораблик»'],['Корней Чуковский','«Муха-Цокотуха», «Федорино горе»'],['Лев Толстой','«Филипок», рассказы для детей'],['Виталий Бианки','«Лесные домишки», «Как муравьишка домой спешил»']];
var RS={open:null,ans:{},line:-1};
function readView(){X2();var dn=S.rd.done,r=RS.open?RD.find(function(x){return x.id===RS.open}):null;
 if(r){var all=r.q.every(function(q,i){return RS.ans[i]===q[2]});
  return shell('<div class="h3w"><button class="crumb" data-rclose>← Все истории</button><article class="rbook"><div class="rbh"><span class="th rbt">'+thumb(r.k)+'</span><div><span class="rlv">'+'★'.repeat(r.lv)+' уровень '+r.lv+'</span><h1>'+esc(r.t)+'</h1></div><span class="sp"></span><button class="b3" data-rsay>🔊 Послушать</button></div><div class="rtx">'+r.x.map(function(p,i){return '<p class="'+(RS.line===i?'on':'')+'">'+esc(p)+'</p>'}).join('')+'</div></article>'
  +'<section class="rq"><h2>Проверь себя</h2>'+r.q.map(function(q,i){return '<div class="rqi"><b>'+(i+1)+'. '+esc(q[0])+'</b><div>'+q[1].map(function(a,j){var c=RS.ans[i]===j?(j===q[2]?'ok':'no'):'';return '<button class="chip '+c+'" data-rans="'+i+':'+j+'">'+esc(a)+'</button>'}).join('')+'</div></div>'}).join('')
  +(dn[r.id]?'<p class="rok">Прочитано ✓ Молодец!</p>':all?'<button class="b1" data-rdone>Прочитала! +3 👏</button>':'<p class="wempty">Ответь на все вопросы, и история засчитается.</p>')+'</section></div>','read')}
 var cnt=RD.filter(function(x){return dn[x.id]}).length;
 return shell('<div class="h3w"><section class="gph"><div><h1>Уголок чтения</h1><p>Короткие истории по уровню: читай сама или послушай. После истории ответь на три вопроса. Прочитано: '+cnt+' из '+RD.length+'.</p></div><span class="gi">'+thumb('read')+'</span></section>'
  +'<div class="tg2">'+RD.map(function(x){return '<button class="tl2" data-ropen="'+x.id+'">'+thumb(x.k)+'<span class="tt"><b>'+esc(x.t)+'</b><small>'+'★'.repeat(x.lv)+' · '+x.x.length+' абзаца'+(dn[x.id]?' · прочитано ✓':'')+'</small></span>'+(dn[x.id]?'<span class="st" style="background:#dcf5e8;color:#0d7a48">✓</span>':'')+'</button>'}).join('')+'</div>'
  +'<section class="wk"><div class="shh"><h2>Книжки на полку</h2><em>почитать с папой и мамой</em></div><div class="paper">'+PAPER.map(function(p){return '<div><b>'+esc(p[0])+'</b><small>'+esc(p[1])+'</small></div>'}).join('')+'</div></section></div>','read')}
function rSay(){var r=RD.find(function(x){return x.id===RS.open});if(!r)return;var i=0;var nx=function(){if(RS.open!==r.id||i>=r.x.length){RS.line=-1;if(view==='read')render();return}RS.line=i;render();var u=new SpeechSynthesisUtterance(r.x[i]);u.lang='ru-RU';u.rate=.85;u.onend=function(){i++;nx()};try{speechSynthesis.speak(u)}catch(e){}};try{speechSynthesis.cancel()}catch(e){}nx()}
/* Пение: распевки и «попади в ноту» */
var NOTES=[['до',262],['ре',294],['ми',330],['фа',349],['соль',392],['ля',440],['си',494],['до²',523]];
var SGW=[['Лесенка вверх',[0,1,2,3,4]],['Лесенка вниз',[4,3,2,1,0]],['Мажорное трезвучие',[0,2,4,2,0]],['Кукушка',[4,2,4,2]],['Горка',[0,2,4,7,4,2,0]],['Эхо',[0,0,4,4,5,5,4]]];
var SG={tg:2,mic:0,f:0,hit:0,st:null,raf:0,an:null,buf:null};
function singPlay(seq){seq.forEach(function(n,i){setTimeout(function(){tone(NOTES[n][1],420);var el=document.querySelector('[data-sn="'+n+'"]');if(el){el.classList.add('lit');setTimeout(function(){el.classList.remove('lit')},380)}},i*480)})}
function sgStop(){if(SG.raf)cancelAnimationFrame(SG.raf);SG.raf=0;if(SG.st){SG.st.getTracks().forEach(function(t){t.stop()});SG.st=null}SG.mic=0}
function sgPitch(){var a=SG.an,b=SG.buf;a.getFloatTimeDomainData(b);var n=b.length,rms=0;for(var i=0;i<n;i++)rms+=b[i]*b[i];rms=Math.sqrt(rms/n);if(rms<.012)return 0;var sr=AC.sampleRate,best=-1,bc=0;for(var o=Math.floor(sr/1000);o<Math.floor(sr/80);o++){var c=0;for(var j=0;j<n-o;j++)c+=b[j]*b[j+o];if(c>bc){bc=c;best=o}}return best>0?sr/best:0}
function sgLoop(){var f=sgPitch(),t=NOTES[SG.tg2][1],el=document.getElementById('sgn'),tx=document.getElementById('sgt');if(!el){sgStop();return}
 if(f){while(f>t*1.5)f/=2;while(f<t/1.5)f*=2;var c=1200*Math.log2(f/t);c=Math.max(-300,Math.min(300,c));el.style.left=(50+c/6)+'%';var ok=Math.abs(c)<40;el.classList.toggle('ok',ok);SG.hit=ok?SG.hit+1:Math.max(0,SG.hit-1);tx.textContent=ok?'Попала! Держи…':c<0?'Чуть выше ↑':'Чуть ниже ↓';
  if(SG.hit>40){SG.hit=0;sfx.great();var k='sg:'+today;S.sg[k]=(S.sg[k]||0)+1;if(S.sg[k]===3){addStar(2,'sing:'+today);confetti()}save();tx.textContent='Ура! Нота «'+NOTES[SG.tg2][0]+'» поймана! ('+S.sg[k]+' сегодня)'}}
 else{tx.textContent='Спой «а-а-а» в эту ноту'}SG.raf=requestAnimationFrame(sgLoop)}
function sgMic(){if(SG.mic){sgStop();render();return}try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){SG.st=st;SG.mic=1;var s=AC.createMediaStreamSource(st);SG.an=AC.createAnalyser();SG.an.fftSize=2048;SG.buf=new Float32Array(2048);s.connect(SG.an);render();tone(NOTES[SG.tg2][1],700);SG.raf=requestAnimationFrame(sgLoop)}).catch(function(){toast2('Нет доступа к микрофону')})}
function singView(){X2();if(SG.tg2==null||!NOTES[SG.tg2])SG.tg2=2;var n=S.sg['sg:'+today]||0;
 return shell('<div class="h3w"><section class="gph"><div><h1>Пение</h1><p>Распевка из лесенок и «Попади в ноту»: послушай ноту, спой её, и стрелка покажет, выше нужно или ниже. Три пойманные ноты в день = +2 👏.</p></div><span class="gi">'+thumb('sing')+'</span></section>'
  +'<section class="wk"><div class="shh"><h2>Распевка</h2><em>слушай и повторяй</em></div><div class="sgk">'+NOTES.map(function(x,i){return '<button data-sn="'+i+'" data-snote="'+i+'"><b>'+x[0]+'</b></button>'}).join('')+'</div><div class="sgw">'+SGW.map(function(w,i){return '<button class="b3" data-sgw="'+i+'">▶ '+w[0]+'</button>'}).join('')+'</div></section>'
  +'<section class="wk"><div class="shh"><h2>Попади в ноту</h2><em>'+(n?'сегодня поймано: '+n:'нужен микрофон')+'</em></div><div class="sgk sm">'+NOTES.slice(0,6).map(function(x,i){return '<button class="'+(SG.tg2===i?'on':'')+'" data-sgt="'+i+'"><b>'+x[0]+'</b></button>'}).join('')+'</div>'
  +'<div class="sgm"><span class="sgz"></span><i id="sgn"></i></div><p id="sgt" class="sgtx">'+(SG.mic?'Слушаю…':'Нажми «Включить микрофон» и спой ноту «'+NOTES[SG.tg2][0]+'»')+'</p><div class="sgw"><button class="'+(SG.mic?'b3':'b1')+'" data-sgmic>'+(SG.mic?'■ Выключить микрофон':'🎤 Включить микрофон')+'</button><button class="b3" data-snote="'+SG.tg2+'">🔊 Послушать ноту</button></div></section></div>','sing')}
/* Планетарий: прототип на отдельной странице, встроен рамкой */
function planetView(){return shell('<div class="plw"><iframe src="planet.html" title="Планетарий" loading="lazy"></iframe></div>','planet')}
/* Новости для Лизы */
var NEWS=window.LZ_NEWS||[];
function newsView(){var L=NEWS;return shell('<div class="h3w"><section class="gph"><div><h1>Новости для Лизы</h1><p>Добрые и интересные новости о мире, науке, природе и мультфильмах. Короткими словами, для семи лет.</p></div><span class="gi">'+thumb('news')+'</span></section>'
 +(L.length?'<div class="nwg">'+L.map(function(n){return '<article class="nw"><span class="th">'+thumb(n.k||'news')+'</span><div><small>'+esc(n.d)+' · '+esc(n.cat)+'</small><h3>'+esc(n.t)+'</h3><p>'+esc(n.x)+'</p>'+(n.q?'<p class="nwq">🤔 '+esc(n.q)+'</p>':'')+'<button class="chip" data-nsay="'+esc(n.t+'. '+n.x)+'">🔊 Послушать</button></div></article>'}).join('')+'</div>':'<p class="wempty">Новости скоро появятся.</p>')+'</div>','news')}
function x2Click(d){
 if(d.kv){X2();KS.open=d.kv;S.kino.seen[d.kv]=1;save();render();return true}
 if(d.kclose!==undefined){KS.open=null;render();return true}
 if(d.kcat){KS.cat=d.kcat;render();return true}
 if(d.kpanel!==undefined){KS.src=!KS.src;render();return true}
 if(d.ksrc){X2();S.kino.off[d.ksrc]=S.kino.off[d.ksrc]?0:1;save();render();return true}
 if(d.klike){X2();var p=d.klike.split(':'),id=p[0],v=+p[1];S.kino.like[id]=S.kino.like[id]===v?0:v;if(S.kino.like[id]===1)sfx.ok();save();if(KS.open)KS.open=null;render();return true}
 if(d.khide){X2();S.kino.hide[d.khide]=1;save();render();return true}
 if(d.ropen){RS.open=d.ropen;RS.ans={};RS.line=-1;render();scrollTo(0,0);return true}
 if(d.rclose!==undefined){RS.open=null;try{speechSynthesis.cancel()}catch(e){}render();return true}
 if(d.rsay!==undefined){rSay();return true}
 if(d.rans){var q=d.rans.split(':').map(Number),r=RD.find(function(x){return x.id===RS.open});RS.ans[q[0]]=q[1];if(r&&r.q[q[0]][2]===q[1])sfx.ok();else sfx.no();render();return true}
 if(d.rdone!==undefined){X2();if(!S.rd.done[RS.open]){S.rd.done[RS.open]=today;addStar(3,'read:'+RS.open);sfx.great();confetti()}render();return true}
 if(d.snote!==undefined){tone(NOTES[+d.snote][1],600);return true}
 if(d.sgw!==undefined){singPlay(SGW[+d.sgw][1]);return true}
 if(d.sgt!==undefined){SG.tg2=+d.sgt;SG.hit=0;tone(NOTES[SG.tg2][1],600);if(!SG.mic)render();else{document.querySelectorAll('[data-sgt]').forEach(function(b){b.classList.toggle('on',+b.dataset.sgt===SG.tg2)})}return true}
 if(d.sgmic!==undefined){sgMic();return true}
 if(d.alstk){AL.cl.stk=(AL.cl.stk||[]).concat([d.alstk]).slice(-6);render();alCollageDraw();return true}
 if(d.alstkx!==undefined){AL.cl.stk=[];render();alCollageDraw();return true}
 if(d.lpc){LPI[d.lpc]=(LPI[d.lpc]||0)+1;render();return true}
 if(d.nsay!==undefined){say(d.nsay);return true}
 return false}
/* коллаж: наклейки */
var STK_POS=[[.9,.08,-12],[.08,.1,10],[.92,.62,8],[.06,.7,-8],[.5,.04,0],[.75,.9,14]];
function alStk(x,W,H){var L=(AL.cl&&AL.cl.stk)||[];L.forEach(function(e,i){var p=STK_POS[i%STK_POS.length];x.save();x.translate(p[0]*W,p[1]*H);x.rotate(p[2]*Math.PI/180);x.font='120px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=12;x.fillText(e,0,0);x.restore()})}
function alStkUI(){var L=(AL.cl&&AL.cl.stk)||[];return '<h4>Наклейки</h4><div class="mchips">'+['⭐','💖','☀️','✨','🌈','🦋','🐚','🎀'].map(function(e){return '<button class="chip" data-alstk="'+e+'">'+e+'</button>'}).join('')+(L.length?'<button class="chip" data-alstkx>Убрать все</button>':'')+'</div>'}
