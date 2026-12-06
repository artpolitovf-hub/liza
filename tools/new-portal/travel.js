/* ---------- Путешествия: карта Таиланда с булавками + география ---------- */
XV.travel=function(){return trvView()};V2G.travel='learn';
SHELF.learn.splice(4,0,['world','Путешествия','Карта Таиланда и география','travel','']);
SNAV.learn.splice(4,0,['travel','Путешествия','world']);
var TPL=[['Бангкок',13.756,100.502,'🏙'],['Пхукет',7.95,98.34,'🏝'],['Патонг',7.896,98.296,'🏖'],['Паттайя',12.927,100.877,'🏖'],['Чиангмай',18.788,98.985,'🛕'],['Чианграй',19.910,99.840,'🛕'],['Пай',19.359,98.441,'⛰'],
 ['Самуи',9.512,100.014,'🏝'],['Пханган',9.731,100.036,'🏝'],['Ко Тао',10.096,99.840,'🐠'],['Краби, Ао Нанг',8.032,98.822,'🏖'],['Пхи-Пхи',7.740,98.770,'🏝'],['Ко Ланта',7.624,99.078,'🏝'],['Кхаолак',8.637,98.250,'🏖'],
 ['Кхао Сок',8.913,98.528,'🐘'],['Хуахин',12.568,99.958,'🏖'],['Ко Чанг',12.055,102.335,'🏝'],['Ко Самет',12.568,101.451,'🏝'],['Аюттхая',14.353,100.568,'🛕'],['Канчанабури',14.023,99.533,'🐘'],['Сукхотай',17.007,99.823,'🛕'],
 ['Районг',12.682,101.276,'🏙'],['Ко Липе',6.488,99.303,'🐠'],['Хатъяй',7.009,100.475,'🏙'],['Удонтхани',17.415,102.787,'🏙'],['Кхорат',14.979,102.098,'🏙'],['Аэропорт Суварнабхуми',13.690,100.750,'✈️'],['Аэропорт Пхукета',8.113,98.317,'✈️']];
var TEM=['📍','🏖','🏝','🏙','🛕','🐘','🐠','⛰','🍜','✈️','🏨','🎡'];
var TCO={THA:['🇹🇭','Таиланд','Бангкок','тайский','Савади кха!','Страна слонов и храмов. Её называют «страной улыбок». Тайцы здороваются, сложив ладошки вместе.'],
 MMR:['🇲🇲','Мьянма','Нейпьидо','бирманский','Мингалаба!','Сосед на западе. Там тысячи золотых пагод, а люди мажут щёки жёлтой пастой из коры, чтобы защититься от солнца.'],
 LAO:['🇱🇦','Лаос','Вьентьян','лаосский','Сабайди!','Сосед на северо-востоке. У Лаоса совсем нет моря! Зато через всю страну течёт большая река Меконг.'],
 KHM:['🇰🇭','Камбоджа','Пномпень','кхмерский','Сусдей!','Сосед на востоке. Там стоит Ангкор-Ват, самый большой храм в мире. Он нарисован прямо на флаге!'],
 VNM:['🇻🇳','Вьетнам','Ханой','вьетнамский','Синь тяо!','Длинная узкая страна вдоль моря. Там растёт много риса и носят шляпы-конусы.'],
 MYS:['🇲🇾','Малайзия','Куала-Лумпур','малайский','Апа кабар?','Сосед на юге. В её столице стоят башни-близнецы Петронас, а в джунглях живут орангутаны.'],
 CHN:['🇨🇳','Китай','Пекин','китайский','Ни хао!','Огромная страна на севере. Там живут панды и стоит Великая Китайская стена.'],
 IND:['🇮🇳','Индия','Нью-Дели','хинди','Намасте!','Большая страна на западе, за Бенгальским заливом. Там придумали шахматы.'],
 BGD:['🇧🇩','Бангладеш','Дакка','бенгальский','Нонтошкар!','Страна рек: их там больше семисот. Там живут бенгальские тигры.'],
 IDN:['🇮🇩','Индонезия','Джакарта','индонезийский','Селамат паги!','Страна из тысяч островов. Тут видна только верхушка острова Суматра.']};
var TLB=[['Таиланд',101.0,15.9,1],['Мьянма',95.9,20.4],['Лаос',102.9,19.4],['Камбоджа',104.8,12.9],['Вьетнам',108.0,14.2],['Малайзия',101.9,4.8],['Китай',100.7,22.15],['Индонезия',96.6,4.4]];
var TSEA=[['Андаманское',96.6,10.6,'море'],['Сиамский',101.5,10.4,'залив'],['Южно-Китайское',107.9,9.6,'море'],['Бенгальский',93.6,15.2,'залив']];
var TCAP=[['Бангкок',13.756,100.502,1],['Вьентьян',17.975,102.633],['Пномпень',11.556,104.928],['Нейпьидо',19.763,96.079],['Ханой',21.028,105.854]];
var TV={add:0,sel:null,f:null,info:null,q:'',del:0,z:null,pv:null,ld:0};
function T1(){S.trv=S.trv||{};S.trv.p=S.trv.p||{};return S.trv}
function tPins(){var p=T1().p;return Object.keys(p).map(function(k){return p[k]}).filter(function(x){return x&&!x.x})}
function tXY(lat,lon){var M=TMAP;return [(lon-M.L0)*M.K*M.C,(M.B1-lat)*M.K]}
function tLL(x,y){var M=TMAP;return [M.B1-y/M.K,x/(M.K*M.C)+M.L0]}
function tPV(){if(TV.pv)return TV.pv;TV.pv=TMAP.pv.map(function(p){return p.d.split('Z').filter(Boolean).map(function(r){return r.slice(1).split('L').map(function(q){var a=q.split(' ');return [+a[0],+a[1]]})})});return TV.pv}
function tInRing(x,y,r){var c=false;for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))c=!c}return c}
function tProv(x,y){var P=tPV();for(var i=0;i<P.length;i++){var n=0;P[i].forEach(function(r){if(tInRing(x,y,r))n++});if(n%2)return i}return -1}
function tCountry(x,y){if(tProv(x,y)>=0)return 'THA';for(var i=0;i<TMAP.co.length;i++){var c=TMAP.co[i];if(c.id==='THA')continue;var n=0;c.d.split('Z').filter(Boolean).forEach(function(r){var R=r.slice(1).split('L').map(function(q){var a=q.split(' ');return [+a[0],+a[1]]});if(tInRing(x,y,R))n++});if(n%2)return c.id}return ''}
function tNear(lat,lon){var b=null,bd=1e9;TPL.forEach(function(p){var d=Math.hypot(p[1]-lat,(p[2]-lon)*Math.cos(lat*Math.PI/180));if(d<bd){bd=d;b=p}});return bd<0.12?b:null}
function tLoad(){if(window.TMAP||TV.ld)return;TV.ld=1;var s=document.createElement('script');s.src='tmap.js?v=1';s.onload=function(){if(view==='travel')render()};s.onerror=function(){TV.ld=0;toast2('Карта не загрузилась, попробуй ещё раз')};document.head.appendChild(s)}
function tProvVisited(){var o={};if(!window.TMAP)return o;tPins().forEach(function(p){var q=tXY(p.lat,p.lon),i=tProv(q[0],q[1]);if(i>=0)o[i]=(o[i]||0)+(p.v||1)});return o}
function tPinSvg(p){var q=tXY(p.lat,p.lon),on=TV.sel===p.id;return '<g class="tpin'+(on?' on':'')+'" data-pin="'+p.id+'" transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+')"><g class="tps"><path d="M0 0C-4-9-15-15-15-27a15 15 0 0 1 30 0C15-15 4-9 0 0Z"/><text y="-21" class="tpe">'+esc(p.em||'📍')+'</text>'+((p.v||1)>1?'<circle cx="13" cy="-38" r="10"/><text x="13" y="-34" class="tpn">'+(p.v>99?'99':p.v)+'</text>':'')+'</g></g>'}
function tMapSvg(){var M=TMAP,vis=tProvVisited(),z=TV.z||[0,0,M.W,M.H];
 var co=M.co.filter(function(c){return c.id!=='THA'}).map(function(c){return '<path class="tco tco-'+c.id+'" d="'+c.d+'"/>'}).join('');
 var tha=M.co.find(function(c){return c.id==='THA'});
 var pv=M.pv.map(function(p,i){return '<path class="tpv'+(vis[i]?' vis':'')+'" d="'+p.d+'"/>'}).join('');
 var pvl=M.pv.map(function(p){return '<text class="tpl" x="'+p.c[0]+'" y="'+p.c[1]+'">'+esc(p.n)+'</text>'}).join('');
 var lb=TLB.map(function(l){var q=tXY(l[2],l[1]);return '<text class="tlb'+(l[3]?' tbig':'')+'" x="'+q[0].toFixed(0)+'" y="'+q[1].toFixed(0)+'">'+l[0]+'</text>'}).join('');
 var sea=TSEA.map(function(l){var q=tXY(l[2],l[1]);return '<text class="tsea" x="'+q[0].toFixed(0)+'" y="'+q[1].toFixed(0)+'">'+l[0]+'<tspan x="'+q[0].toFixed(0)+'" dy="22">'+l[3]+'</tspan></text>'}).join('');
 var cap=TCAP.map(function(c){var q=tXY(c[1],c[2]);return '<g class="tcap'+(c[3]?' tmain':'')+'" transform="translate('+q[0].toFixed(0)+' '+q[1].toFixed(0)+')">'+(c[3]?'<path d="M0-9L2.6-3.2 9-2.8 4-1.2 5.6 6 0 2.4-5.6 6-4-1.2-9-2.8-2.6-3.2Z"/>':'<circle r="4.5"/>')+'<text x="9" y="5">'+c[0]+'</text></g>'}).join('');
 var add=TV.f&&!TV.f.id?(function(){var q=tXY(TV.f.lat,TV.f.lon);return '<g class="tpin new" transform="translate('+q[0].toFixed(1)+' '+q[1].toFixed(1)+')"><g class="tps"><path d="M0 0C-4-9-15-15-15-27a15 15 0 0 1 30 0C15-15 4-9 0 0Z"/><text y="-21" class="tpe">'+esc(TV.f.em)+'</text></g></g>'})():'';
 var pins=tPins().sort(function(a,b){return b.lat-a.lat}).map(tPinSvg).join('');
 return '<svg id="tmap" class="tmap'+(TV.add?' adding':'')+'" viewBox="'+z.join(' ')+'" preserveAspectRatio="xMidYMid meet"><rect x="-2000" y="-2000" width="5000" height="5000" class="tsea-bg"/>'+co+'<g class="ttha">'+pv+'<path class="tout" d="'+tha.d+'"/></g>'+sea+lb+'<g class="tpls">'+pvl+'</g>'+cap+'<g id="tpins">'+pins+add+'</g></svg>'}
function tEditor(){var f=TV.f;if(!f)return '';var isNew=!f.id,q=tXY(f.lat,f.lon),pi=window.TMAP?tProv(q[0],q[1]):-1,pn=pi>=0?TMAP.pv[pi].n:'';
 return '<section class="ted"><div class="ted-h"><b>'+(isNew?'Новая булавка':'Булавка')+'</b><small>'+(pn?'провинция '+esc(pn):'')+'</small><span class="sp"></span><button class="chip" data-tclose>✕</button></div>'
  +'<label class="ted-l">Как называется место</label><input id="trv-n" class="ted-i" maxlength="60" value="'+esc(f.n)+'" placeholder="Например: пляж Ката">'
  +'<label class="ted-l">Значок</label><div class="ted-em">'+TEM.map(function(e){return '<button class="chip'+(f.em===e?' on':'')+'" data-tem="'+e+'">'+e+'</button>'}).join('')+'</div>'
  +'<label class="ted-l">Сколько раз была</label><div class="ted-v"><button class="chip" data-tvis="-1" aria-label="Меньше">−</button><b>'+f.v+'</b><span>'+plural(f.v,'раз','раза','раз')+'</span><button class="chip" data-tvis="1" aria-label="Больше">+</button></div>'
  +'<label class="ted-l">Что запомнилось</label><textarea id="trv-t" class="ted-i" rows="3" maxlength="600" placeholder="Кого видела, что ела, что понравилось">'+esc(f.t||'')+'</textarea>'
  +'<p class="ted-ph">📷 Фото к месту добавим следующим шагом.</p>'
  +'<div class="ted-b"><button class="go" data-tsave>'+(isNew?'Поставить булавку':'Сохранить')+'</button>'+(isNew?'':'<button class="chip" data-tagain>Была ещё раз! +1</button><button class="chip no" data-tdel>'+(TV.del?'Точно удалить?':'Удалить')+'</button>')+'</div></section>'}
function tInfo(){var i=TV.info;if(!i)return '';var c=TCO[i.co];if(!c&&i.pv==null)return '';
 var h='<section class="tinf"><button class="chip tinf-x" data-tinfx>✕</button>';
 if(i.pv!=null&&i.pv>=0){var p=TMAP.pv[i.pv],n=tPins().filter(function(x){var q=tXY(x.lat,x.lon);return tProv(q[0],q[1])===i.pv});h+='<div class="tinf-k">Таиланд · провинция</div><h3>'+esc(p.n)+'</h3><p>'+(n.length?'Ты здесь была: '+n.map(function(x){return esc(x.n)}).join(', ')+'.':'Здесь ты ещё не была. Если была, нажми «Поставить булавку» и коснись карты.')+'</p>'}
 if(c)h+=(i.pv!=null?'<hr>':'')+'<div class="tinf-c"><span class="tfl">'+c[0]+'</span><div><div class="tinf-k">Страна</div><h3>'+c[1]+'</h3></div></div><p>'+c[5]+'</p><div class="tinf-g"><span>Столица<b>'+c[2]+'</b></span><span>Язык<b>'+c[3]+'</b></span><span>«Привет»<b>'+c[4]+'</b></span></div><button class="chip" data-nsay="'+esc(c[1]+'. Столица — '+c[2]+'. '+c[5])+'">🔊 Послушать</button>';
 return h+'</section>'}
function trvView(){T1();var M=window.TMAP;if(!M)tLoad();
 if(TV.tab&&TV.tab!=='map'){var X={diary:diaryView,great:greatView,week:weekView,pass:passView}[TV.tab];return shell('<div class="h3w"><section class="gph tgph"><div><h1>Путешествия</h1></div><span class="gi">'+thumb('world')+'</span></section>'+tTabs()+'<div class="tpane">'+X()+'</div></div>','travel')}
 var P=tPins(),vis=M?tProvVisited():{},nv=P.reduce(function(a,p){return a+(p.v||1)},0),np=Object.keys(vis).length;
 var head='<section class="gph"><div><h1>Путешествия</h1><p>Карта наших поездок и география. Ставь булавку там, где ты была, и узнавай, кто живёт по соседству.</p></div><span class="gi">'+thumb('world')+'</span></section>';
 var stat='<div class="tst"><span><b>'+P.length+'</b>'+plural(P.length,'место','места','мест')+'</span><span><b>'+nv+'</b>'+plural(nv,'посещение','посещения','посещений')+'</span><span><b>'+np+'</b>из 77 провинций</span><span><b>1</b>страна</span></div>';
 var sug='';if(TV.q){var qq=TV.q.toLowerCase();var L=TPL.filter(function(p){return p[0].toLowerCase().indexOf(qq)>=0}).slice(0,6);sug='<div class="tsug">'+(L.length?L.map(function(p){return '<button class="chip" data-tpl="'+TPL.indexOf(p)+'">'+p[3]+' '+p[0]+'</button>'}).join(''):'<small>Не нашла. Нажми «Поставить булавку» и коснись карты.</small>')+'</div>'}
 var bar='<div class="tbar"><button class="go tadd'+(TV.add?' on':'')+'" data-tadd>'+(TV.add?'Коснись карты, где была…':'📍 Поставить булавку')+'</button><input id="trv-q" class="ted-i tq" placeholder="Найти место: Пхукет, Самуи…" value="'+esc(TV.q)+'" autocomplete="off"></div>'+sug;
 var map=M?'<div class="tmw">'+tMapSvg()+'<div class="tzm"><button data-tz="1" aria-label="Приблизить">+</button><button data-tz="-1" aria-label="Отдалить">−</button><button data-tz="0" aria-label="Вся карта">⤢</button></div>'+(TV.add?'<div class="thint">Коснись карты там, где ты была</div>':'')+'</div>':'<div class="tmw tld">Загружаю карту…</div>';
 var list=P.slice().sort(function(a,b){return (b.v||1)-(a.v||1)||String(b.d).localeCompare(String(a.d))});
 var mine='<section class="tmy"><div class="shh"><h2>Мои места</h2><em>'+(P.length?'нажми, чтобы найти на карте':'')+'</em></div>'+(P.length?'<div class="tml">'+list.map(function(p){return '<button class="tmi'+(TV.sel===p.id?' on':'')+'" data-tpin="'+p.id+'"><span class="tmi-e">'+esc(p.em||'📍')+'</span><span class="tmi-t"><b>'+esc(p.n)+'</b><small>'+(p.t?esc(p.t.slice(0,70)):'')+'</small></span><span class="tmi-v">×'+(p.v||1)+'</span></button>'}).join('')+'</div>':'<p class="wempty">Пока ни одной булавки. Нажми «Поставить булавку» и коснись карты, или найди место в поиске.</p>')+'</section>';
 var side='<div class="tside">'+tEditor()+tInfo()+mine+'</div>';
 var soon='<section class="shelf"><div class="shh"><h2>Ещё в Путешествиях</h2></div><div class="tg2">'+[['photo','Дневник путешественницы','Фото, наклейки и новые слова из поездки','diary'],['read','Великие путешествия','Одиссей, Марко Поло, Магеллан, Гагарин','great'],['world','Страна недели','Флаг, животные, еда и штамп в паспорт','week'],['portfolio','Паспорт','Штампы за страны и путешествия','pass']].map(function(t){return '<button class="tl2" data-ttab="'+t[3]+'">'+thumb(t[0])+'<span class="tt"><b>'+t[1]+'</b><small>'+t[2]+'</small></span></button>'}).join('')+'</div></section>';
 return shell('<div class="h3w">'+head+tTabs()+stat+bar+'<div class="tlay">'+map+side+'</div>'+soon+'</div>','travel')}
function tSetZ(z){var M=TMAP,w=Math.max(M.W/12,Math.min(M.W*1.1,z[2])),h=w*M.H/M.W;var cx=z[0]+z[2]/2,cy=z[1]+z[3]/2;var x=Math.max(-w*.4,Math.min(M.W-w*.6,cx-w/2)),y=Math.max(-h*.4,Math.min(M.H-h*.6,cy-h/2));TV.z=[x,y,w,h];var s=document.getElementById('tmap');if(s){s.setAttribute('viewBox',TV.z.map(function(v){return v.toFixed(1)}).join(' '));tScalePins(s)}}
function tScalePins(s){var z=TV.z||[0,0,TMAP.W,TMAP.H],r=s.getBoundingClientRect(),k=r.width?Math.max(z[2]/r.width,z[3]/r.height)*1.05:1;k=Math.max(.15,Math.min(3,k));s.style.setProperty('--pk',k);s.querySelectorAll('.tps').forEach(function(g){g.setAttribute('transform','scale('+k.toFixed(3)+')')});s.classList.toggle('zin',(TV.z?TV.z[2]:TMAP.W)<TMAP.W/2.4)}
function tZoom(f,cx,cy){var z=TV.z||[0,0,TMAP.W,TMAP.H];if(cx==null){cx=z[0]+z[2]/2;cy=z[1]+z[3]/2}var w=z[2]/f,h=z[3]/f;tSetZ([cx-(cx-z[0])/f,cy-(cy-z[1])/f,w,h])}
function tFocus(p){var q=tXY(p.lat,p.lon),w=TMAP.W/4;tSetZ([q[0]-w/2,q[1]-w*TMAP.H/TMAP.W/2,w,w*TMAP.H/TMAP.W])}
function tPt(s,e){var m=s.getScreenCTM();if(!m)return [0,0];var p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());return [p.x,p.y]}
function tShow(){if(innerWidth<860)setTimeout(function(){var c=document.querySelector('.ted,.tinf');if(c)c.scrollIntoView({behavior:'smooth',block:'nearest'})},60)}
function tTap(s,e){var pin=e.target.closest&&e.target.closest('[data-pin]');
 if(pin&&!TV.add){var p=T1().p[pin.dataset.pin];if(p){TV.sel=p.id;TV.f={id:p.id,n:p.n,em:p.em||'📍',v:p.v||1,t:p.t||'',lat:p.lat,lon:p.lon};TV.info=null;TV.del=0;render();tShow()}return}
 var q=tPt(s,e),ll=tLL(q[0],q[1]);
 if(TV.add){var near=tNear(ll[0],ll[1]),pi=tProv(q[0],q[1]);TV.add=0;TV.sel=null;TV.info=null;TV.del=0;
  TV.f={id:'',n:near?near[0]:(pi>=0?TMAP.pv[pi].n:''),em:near?near[3]:'📍',v:1,t:'',lat:near?near[1]:+ll[0].toFixed(4),lon:near?near[2]:+ll[1].toFixed(4)};
  if(pi<0&&tCountry(q[0],q[1])==='')toast2('Это море! Но если ты была на корабле, булавка тоже подойдёт ⛵');render();tShow();setTimeout(function(){var i=document.getElementById('trv-n');if(i&&!TV.f.n)i.focus()},50);return}
 var pi2=tProv(q[0],q[1]),co=pi2>=0?'THA':tCountry(q[0],q[1]);TV.info=co||pi2>=0?{co:co,pv:pi2>=0?pi2:null}:null;if(!TV.info)return;TV.f=null;TV.sel=null;render();tShow()}
function trvBind(){if(view!=='travel')return;trvBind2();var s=document.getElementById('tmap'),q=document.getElementById('trv-q');
 if(q)q.oninput=function(){TV.q=q.value;var p=q.selectionStart;render();var n=document.getElementById('trv-q');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}};
 var n=document.getElementById('trv-n'),t=document.getElementById('trv-t');if(n)n.oninput=function(){if(TV.f)TV.f.n=n.value};if(t)t.oninput=function(){if(TV.f)TV.f.t=t.value};
 if(!s)return;tScalePins(s);var pts={},st=null,moved=0;
 s.addEventListener('pointerdown',function(e){s.setPointerCapture(e.pointerId);pts[e.pointerId]=[e.clientX,e.clientY];moved=0;st={z:(TV.z||[0,0,TMAP.W,TMAP.H]).slice(),pts:JSON.parse(JSON.stringify(pts)),r:s.getBoundingClientRect()}});
 s.addEventListener('pointermove',function(e){if(!pts[e.pointerId]||!st)return;pts[e.pointerId]=[e.clientX,e.clientY];var ids=Object.keys(pts),r=st.r,sc=Math.max(st.z[2]/r.width,st.z[3]/r.height);
  if(ids.length===1&&st.pts[ids[0]]){var a=st.pts[ids[0]],dx=e.clientX-a[0],dy=e.clientY-a[1];if(Math.abs(dx)+Math.abs(dy)>6)moved=1;if(moved)tSetZ([st.z[0]-dx*sc,st.z[1]-dy*sc,st.z[2],st.z[3]])}
  else if(ids.length>=2&&st.pts[ids[0]]&&st.pts[ids[1]]){moved=1;var a0=st.pts[ids[0]],b0=st.pts[ids[1]],a1=pts[ids[0]],b1=pts[ids[1]];var d0=Math.hypot(a0[0]-b0[0],a0[1]-b0[1])||1,d1=Math.hypot(a1[0]-b1[0],a1[1]-b1[1])||1,f=d1/d0;
   var mx=(a0[0]+b0[0])/2-r.left,my=(a0[1]+b0[1])/2-r.top;var ox=(r.width*sc-st.z[2])/2,oy=(r.height*sc-st.z[3])/2;var cx=st.z[0]-ox+mx*sc,cy=st.z[1]-oy+my*sc;var w=st.z[2]/f,h=st.z[3]/f;
   var mdx=((a1[0]+b1[0])/2-(a0[0]+b0[0])/2)*sc/f,mdy=((a1[1]+b1[1])/2-(a0[1]+b0[1])/2)*sc/f;tSetZ([cx-(cx-st.z[0])/f-mdx,cy-(cy-st.z[1])/f-mdy,w,h])}});
 var up=function(e){if(!pts[e.pointerId])return;var one=Object.keys(pts).length===1;delete pts[e.pointerId];if(one&&!moved&&e.type==='pointerup')tTap(s,e);st=Object.keys(pts).length?{z:(TV.z||[0,0,TMAP.W,TMAP.H]).slice(),pts:JSON.parse(JSON.stringify(pts)),r:s.getBoundingClientRect()}:null};
 s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
 s.addEventListener('wheel',function(e){e.preventDefault();var q=tPt(s,e);tZoom(e.deltaY<0?1.25:0.8,q[0],q[1])},{passive:false})}
function tSave(){var f=TV.f;if(!f)return;var nm=String(f.n||'').trim();if(!nm){toast2('Напиши, как называется место');var i=document.getElementById('trv-n');if(i)i.focus();return}var T=T1(),isNew=!f.id;
 var id=f.id||('p'+Date.now().toString(36));T.p[id]={id:id,n:nm.slice(0,60),em:f.em||'📍',v:Math.max(1,f.v|0),t:String(f.t||'').slice(0,600),lat:f.lat,lon:f.lon,d:(T.p[id]&&T.p[id].d)||today,u:today};
 if(isNew){addStar(1,'trv:'+id);sfx.great();toast2('Булавка стоит! 📍')}else{sfx.ok();toast2('Сохранила')}save();TV.f=null;TV.sel=id;TV.del=0;render()}
function trvClick(d){if(view!=='travel')return false;if(trvClick2(d))return true;
 if(d.tadd!==undefined){TV.add=TV.add?0:1;TV.f=null;TV.info=null;TV.sel=null;render();return true}
 if(d.tz!==undefined){var v=+d.tz;if(!window.TMAP)return true;if(v===0){TV.z=null;tSetZ([0,0,TMAP.W,TMAP.H])}else tZoom(v>0?1.5:1/1.5);return true}
 if(d.tem){if(TV.f){TV.f.em=d.tem;render()}return true}
 if(d.tvis){if(TV.f){TV.f.v=Math.max(1,Math.min(999,(TV.f.v||1)+(+d.tvis)));render()}return true}
 if(d.tsave!==undefined){tSave();return true}
 if(d.tagain!==undefined){var p=TV.f&&T1().p[TV.f.id];if(p){p.v=(p.v||1)+1;p.u=today;TV.f.v=p.v;save();sfx.great();confetti&&confetti();toast2('Ура! Уже '+p.v+' '+plural(p.v,'раз','раза','раз'));render()}return true}
 if(d.tdel!==undefined){if(!TV.del){TV.del=1;render();return true}var p2=TV.f&&T1().p[TV.f.id];if(p2){p2.x=1;save();toast2('Булавку убрала')}TV.f=null;TV.sel=null;TV.del=0;render();return true}
 if(d.tclose!==undefined){TV.f=null;TV.sel=null;TV.del=0;render();return true}
 if(d.tinfx!==undefined){TV.info=null;render();return true}
 if(d.tpin){var p3=T1().p[d.tpin];if(p3){TV.sel=p3.id;TV.info=null;TV.del=0;TV.f={id:p3.id,n:p3.n,em:p3.em||'📍',v:p3.v||1,t:p3.t||'',lat:p3.lat,lon:p3.lon};render();if(window.TMAP)tFocus(p3);var m=document.querySelector('.tmw');if(m&&m.getBoundingClientRect().top<0)m.scrollIntoView({behavior:'smooth'})}return true}
 if(d.tpl!==undefined){var x=TPL[+d.tpl];if(x){var ex=tPins().find(function(p){return p.n===x[0]});TV.q='';TV.add=0;TV.info=null;TV.del=0;if(ex){TV.sel=ex.id;TV.f={id:ex.id,n:ex.n,em:ex.em||'📍',v:ex.v||1,t:ex.t||'',lat:ex.lat,lon:ex.lon}}else{TV.sel=null;TV.f={id:'',n:x[0],em:x[3],v:1,t:'',lat:x[1],lon:x[2]}}render();if(window.TMAP)tFocus({lat:x[1],lon:x[2]})}return true}
 return false}
