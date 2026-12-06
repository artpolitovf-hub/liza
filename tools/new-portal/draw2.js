/* ---------- Рисовалка 2.0 ---------- */
var D2={br:'marker',pal:0,col:'#ff2e6e',size:14,sym:0,mg:'',pat:'dots',stk:'⭐',layer:1,hideBg:0,les:-1,step:0,undo:[],redo:[],snaps:[],busy:0,tl:0,bg:null};
var D2BR=[['pencil','Карандаш'],['marker','Фломастер'],['water','Акварель'],['crayon','Мелок'],['glitter','Блёстки'],['neon','Неон'],['rainbow','Радуга'],['dots','Пунктир'],['eraser','Ластик']];
var D2PAL=[['Закат',['#ff2e6e','#ff5c8d','#ff8a3d','#ffb020','#ffd84d','#9e1035','#5a1e6e','#ffe1ea']],['Море',['#0b3d91','#1f5fd6','#3d8bff','#00a3c4','#5fd3e6','#bfe9ff','#1fb36b','#ffffff']],['Лес',['#0d5c36','#1fb36b','#7ee0b5','#8a5a2b','#c98b4a','#ffd84d','#e94f37','#f3efe0']],['Конфеты',['#ff8fb1','#ffb3c7','#c9a7ff','#9b5cff','#8fd8ff','#a8f0c6','#fff1a8','#ffffff']],['Космос',['#120d33','#251c5c','#5a54ff','#9b5cff','#ff6f9b','#3db8ff','#ffd84d','#ffffff']]];
var D2MG=[['fill','Заливка'],['pfill','Узор'],['stamp','Штампы'],['line','Линейка'],['circle','Круг']];
var D2PT=[['dots','Горошек'],['stripes','Полоски'],['hearts','Сердечки'],['stars','Звёздочки']];
var D2SYM=[[0,'Обычно'],[2,'Зеркало'],[4,'Зеркало ×4'],[6,'Калейдоскоп']];
var D2LES=[
 {t:'Котик',en:'cat — котик',s:[['Нарисуй круг: это голова.','M370 250a110 100 0 1 0 220 0a110 100 0 1 0-220 0'],['Добавь два ушка-треугольника.','M395 190L380 100L450 160M565 190L580 100L510 160'],['Глазки и носик.','M421 240a14 18 0 1 0 28 0a14 18 0 1 0-28 0M511 240a14 18 0 1 0 28 0a14 18 0 1 0-28 0M468 285L492 285L480 300Z'],['Усы: по три с каждой стороны.','M455 295L360 280M455 305L360 310M455 315L370 340M505 295L600 280M505 305L600 310M505 315L590 340'],['Тело и хвостик. А теперь раскрась котика!','M400 340Q380 520 480 530Q580 520 560 340M560 480Q680 470 650 380']]},
 {t:'Домик',en:'house — домик',s:[['Квадрат: это стены дома.','M330 280H630V530H330Z'],['Треугольник сверху: крыша.','M300 285L480 140L660 285Z'],['Дверь и окошко с рамой.','M440 530V420H520V530M360 330H430V390H360ZM395 330V390M360 360H430'],['Труба и дымок.','M560 205V150H600V240M580 140Q560 110 590 90Q620 70 600 40'],['Солнце и травка. Раскрась домик!','M750 110a50 50 0 1 0 100 0a50 50 0 1 0-100 0M60 540Q120 500 180 540Q240 500 300 540M660 540Q720 500 780 540Q840 500 900 540']]},
 {t:'Рыбка',en:'fish — рыбка',s:[['Овал: тело рыбки.','M310 300a170 110 0 1 0 340 0a170 110 0 1 0-340 0'],['Хвост-треугольник сзади.','M650 300L790 200L790 400Z'],['Глаз и улыбка.','M357 275a18 18 0 1 0 36 0a18 18 0 1 0-36 0M330 330Q350 350 375 335'],['Плавники и чешуйки-дужки.','M470 195Q520 130 580 205M480 400Q520 460 560 400M450 280Q470 300 450 320M510 280Q530 300 510 320M570 280Q590 300 570 320'],['Пузырьки и водоросли. Раскрась море!','M246 180a14 14 0 1 0 28 0a14 14 0 1 0-28 0M221 110a9 9 0 1 0 18 0a9 9 0 1 0-18 0M120 580Q90 500 130 440Q160 380 120 330M860 580Q890 500 850 440']]}
];
function d2Prev(k,c){var p='M8 30Q22 8 36 22T64 18';
 if(k==='pencil')return '<path d="'+p+'" stroke="'+c+'" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".85"/>';
 if(k==='marker')return '<path d="'+p+'" stroke="'+c+'" stroke-width="8" fill="none" stroke-linecap="round"/>';
 if(k==='water')return '<path d="'+p+'" stroke="'+c+'" stroke-width="14" fill="none" stroke-linecap="round" opacity=".35"/><path d="'+p+'" stroke="'+c+'" stroke-width="6" fill="none" stroke-linecap="round" opacity=".3"/>';
 if(k==='crayon')return '<path d="'+p+'" stroke="'+c+'" stroke-width="8" fill="none" stroke-dasharray="2 2" opacity=".8"/>';
 if(k==='glitter')return [[10,28],[20,16],[30,22],[40,14],[50,24],[60,16],[16,22],[46,18],[34,28]].map(function(q,i){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i%3?1.6:2.6)+'" fill="'+(i%3?c:'#ffd84d')+'"/>'}).join('');
 if(k==='neon')return '<path d="'+p+'" stroke="'+c+'" stroke-width="10" fill="none" stroke-linecap="round" opacity=".45"/><path d="'+p+'" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
 if(k==='rainbow')return '<defs><linearGradient id="d2rb"><stop offset="0" stop-color="#ff2e6e"/><stop offset=".33" stop-color="#ffd84d"/><stop offset=".66" stop-color="#1fb36b"/><stop offset="1" stop-color="#3d8bff"/></linearGradient></defs><path d="'+p+'" stroke="url(#d2rb)" stroke-width="8" fill="none" stroke-linecap="round"/>';
 if(k==='dots')return [10,20,30,40,50,60].map(function(x,i){return '<circle cx="'+x+'" cy="'+[28,18,20,22,20,17][i]+'" r="3.2" fill="'+c+'"/>'}).join('');
 return '<rect x="18" y="10" width="30" height="20" rx="4" fill="#ffb3c7" transform="rotate(-20 33 20)"/><rect x="18" y="10" width="12" height="20" rx="3" fill="#7b3dff" transform="rotate(-20 33 20)"/>'}
function d2Icon(k){var m={fill:'<path d="M10 22l10-12 12 10-10 12z" fill="#3d8bff"/><path d="M34 22q4 6 0 9q-4-3 0-9z" fill="#3d8bff"/>',pfill:'<rect x="6" y="6" width="28" height="28" rx="6" fill="#ffe1ea"/><g fill="#ff2e6e"><circle cx="13" cy="13" r="3"/><circle cx="27" cy="13" r="3"/><circle cx="20" cy="20" r="3"/><circle cx="13" cy="27" r="3"/><circle cx="27" cy="27" r="3"/></g>',stamp:'<path d="M20 5l4.4 9.6 10.6 1.2-7.9 7.1 2.3 10.4L20 28.2 10.6 33.3l2.3-10.4L5 15.8l10.6-1.2z" fill="#ffd84d"/>',line:'<path d="M6 32L34 8" stroke="#7b3dff" stroke-width="4" stroke-linecap="round"/><circle cx="6" cy="32" r="3.5" fill="#7b3dff"/><circle cx="34" cy="8" r="3.5" fill="#7b3dff"/>',circle:'<circle cx="20" cy="20" r="13" fill="none" stroke="#1fb36b" stroke-width="4"/>'};return '<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true">'+m[k]+'</svg>'}
function d2Tools(){var P=D2PAL[D2.pal][1];
 return '<div class="d2-sec"><b>Кисти</b><div class="d2-brs">'+D2BR.map(function(b){return '<button class="d2-br'+(!D2.mg&&D2.br===b[0]?' on':'')+'" data-d2br="'+b[0]+'"><svg viewBox="0 0 72 40" aria-hidden="true">'+d2Prev(b[0],D2.col)+'</svg><span>'+b[1]+'</span></button>'}).join('')+'</div></div>'
 +'<div class="d2-sec"><b>Размер</b><div class="d2-sz"><input type="range" min="2" max="60" value="'+D2.size+'" id="d2size" aria-label="Размер кисти"><i style="width:'+Math.min(40,D2.size)+'px;height:'+Math.min(40,D2.size)+'px;background:'+D2.col+'"></i></div></div>'
 +'<div class="d2-sec"><b>Палитра</b><div class="d2-pt">'+D2PAL.map(function(p,i){return '<button class="'+(D2.pal===i?'on':'')+'" data-d2pal="'+i+'">'+p[0]+'</button>'}).join('')+'</div><div class="d2-cols">'+P.concat(['#241a3d']).map(function(c){return '<button class="'+(D2.col===c?'on':'')+'" data-d2col="'+c+'" style="--c:'+c+'" aria-label="Цвет '+c+'"></button>'}).join('')+'<label class="d2-own" title="Свой цвет"><input type="color" id="d2own" value="'+D2.col+'" aria-label="Свой цвет"></label></div></div>'
 +'<div class="d2-sec"><b>Волшебство</b><div class="d2-sym">'+D2SYM.map(function(s){return '<button class="'+(D2.sym===s[0]?'on':'')+'" data-d2sym="'+s[0]+'">'+s[1]+'</button>'}).join('')+'</div><div class="d2-mg">'+D2MG.map(function(m){return '<button class="'+(D2.mg===m[0]?'on':'')+'" data-d2mg="'+m[0]+'">'+d2Icon(m[0])+'<span>'+m[1]+'</span></button>'}).join('')+'</div>'
 +(D2.mg==='pfill'?'<div class="d2-sym">'+D2PT.map(function(p){return '<button class="'+(D2.pat===p[0]?'on':'')+'" data-d2pat="'+p[0]+'">'+p[1]+'</button>'}).join('')+'</div>':'')
 +(D2.mg==='stamp'?'<div class="d2-stk">'+STK.map(function(s){return '<button class="'+(D2.stk===s?'on':'')+'" data-d2stk="'+s+'">'+s+'</button>'}).join('')+'</div>':'')+'</div>'
 +'<div class="d2-sec"><b>Слои</b><div class="d2-lay">'+[[1,'Рисунок'],[0,'Фон']].map(function(l){return '<div class="d2-lr'+(D2.layer===l[0]?' on':'')+'"><button data-d2lay="'+l[0]+'">'+l[1]+(D2.layer===l[0]?' · рисую тут':'')+'</button>'+(l[0]===0?'<button class="d2-eye" data-d2eye aria-label="Показать или скрыть фон">'+(D2.hideBg?'скрыт':'виден')+'</button>':'')+'</div>'}).join('')+'</div></div>'}
function d2Lesson(){if(D2.les<0)return '<div class="d2-les"><b class="d2-h">Урок шаг за шагом</b><p>Выбери, что рисуем. Я покажу пунктиром, а ты обведёшь.</p><div class="d2-lb">'+D2LES.map(function(l,i){return '<button data-d2les="'+i+'">'+l.t+'</button>'}).join('')+'</div></div>';
 var L=D2LES[D2.les],s=L.s[D2.step];
 return '<div class="d2-les"><b class="d2-h">Рисуем: '+L.t+'</b><div class="d2-stp">'+L.s.map(function(x,i){return '<i class="'+(i<D2.step?'ok':i===D2.step?'cur':'')+'"></i>'}).join('')+'</div><p class="d2-sx"><span>Шаг '+(D2.step+1)+' из '+L.s.length+'.</span> '+s[0]+'</p><p class="d2-en">'+L.en+'</p><div class="d2-lb"><button data-d2step="-1"'+(D2.step?'':' disabled')+'>Назад</button><button class="pri" data-d2step="1">'+(D2.step===L.s.length-1?'Готово!':'Дальше')+'</button><button data-d2les="-1">Закрыть</button></div></div>'}
function drawView2(){return '<div class="d2">'
 +'<div class="d2-bar"><div class="d2-tt"><h1>Рисовалка</h1><small>Кисти, волшебство, слои и уроки</small></div><span class="sp"></span>'
 +'<button class="chip" data-d2act="undo">Назад</button><button class="chip" data-d2act="redo">Вперёд</button><button class="chip" data-d2act="clear">Очистить</button><button class="chip" data-d2act="tl">Таймлапс</button><button class="chip" data-d2act="mult">Сделать мультик</button><button class="chip pri" data-d2act="save">В портфолио</button></div>'
 +'<div class="d2-wrap"><aside class="d2-tools" id="d2tools">'+d2Tools()+'</aside>'
 +'<div class="d2-mid"><div class="d2-board" id="d2board"><canvas id="d2bg" width="960" height="600"></canvas><canvas id="d2fg" width="960" height="600"></canvas><canvas id="d2gd" width="960" height="600"></canvas><canvas id="d2tmp" width="960" height="600"></canvas></div><p class="d2-msg" id="d2msg"></p></div>'
 +'<aside class="d2-side" id="d2side">'+d2Lesson()+'</aside></div>'
 +'<div class="d2-tlw" id="d2tlw" hidden><div><canvas id="d2tlc" width="480" height="300"></canvas><p>Таймлапс: как рождался рисунок</p><button class="chip" data-d2act="tlx">Закрыть</button></div></div></div>'}
function d2El(i){return document.getElementById(i)}
function d2Msg(t){var m=d2El('d2msg');if(m)m.textContent=t||''}
function d2Ref(){var t=d2El('d2tools');if(t)t.innerHTML=d2Tools();var s=d2El('d2side');if(s)s.innerHTML=d2Lesson();d2Guide();d2BindInputs();var b=d2El('d2bg');if(b)b.style.visibility=D2.hideBg?'hidden':'visible'}
function d2Guide(){var g=d2El('d2gd');if(!g)return;var x=g.getContext('2d');x.clearRect(0,0,960,600);if(D2.les<0)return;var L=D2LES[D2.les];
 x.lineCap='round';x.lineJoin='round';
 for(var i=0;i<=D2.step;i++){var p=new Path2D(L.s[i][1]);x.setLineDash(i===D2.step?[14,12]:[]);x.lineWidth=i===D2.step?5:3;x.strokeStyle=i===D2.step?'rgba(123,61,255,.75)':'rgba(123,61,255,.18)';x.stroke(p)}x.setLineDash([])}
function d2Ctx(){return d2El(D2.layer?'d2fg':'d2bg').getContext('2d')}
function d2Push(){var c=d2El(D2.layer?'d2fg':'d2bg');D2.undo.push([D2.layer,c.getContext('2d').getImageData(0,0,960,600)]);if(D2.undo.length>25)D2.undo.shift();D2.redo=[]}
function d2Pts(p){var cx=480,cy=300,px=p[0],py=p[1];if(D2.sym===2)return [p,[cx*2-px,py]];if(D2.sym===4)return [p,[cx*2-px,py],[px,cy*2-py],[cx*2-px,cy*2-py]];
 if(D2.sym===6){var a=Math.atan2(py-cy,px-cx),d=Math.hypot(px-cx,py-cy),o=[];for(var i=0;i<6;i++){var t=a+i*Math.PI/3;o.push([cx+d*Math.cos(t),cy+d*Math.sin(t)])}return o}return [p]}
function d2Seg(x,a,b){var A=d2Pts(a),B=d2Pts(b),S=D2.size,c=D2.col,k=D2.br;
 for(var i=0;i<A.length;i++){var x1=A[i][0],y1=A[i][1],x2=B[i][0],y2=B[i][1];x.save();x.lineCap='round';x.lineJoin='round';
  x.globalCompositeOperation=k==='eraser'?'destination-out':'source-over';
  if(k==='glitter'){for(var q=0;q<5;q++){var r=Math.random()*S,an=Math.random()*6.28;x.fillStyle=Math.random()<.3?'#fff':Math.random()<.3?'#ffd84d':c;x.globalAlpha=.5+Math.random()*.5;x.beginPath();x.arc(x2+r*Math.cos(an),y2+r*Math.sin(an),Math.random()*2.6+.8,0,6.28);x.fill()}x.restore();continue}
  if(k==='crayon'){var n=Math.max(2,Math.hypot(x2-x1,y2-y1)/2);x.fillStyle=c;for(var j=0;j<n;j++){var t2=j/n,px=x1+(x2-x1)*t2,py=y1+(y2-y1)*t2;for(var z=0;z<4;z++){x.globalAlpha=.25+Math.random()*.5;x.fillRect(px+(Math.random()-.5)*S,py+(Math.random()-.5)*S,1.6,1.6)}}x.restore();continue}
  if(k==='dots'){x.fillStyle=c;var dd=Math.hypot(x2-x1,y2-y1);D2.acc=(D2.acc||0)+dd;var gap=Math.max(8,S*1.8);while(D2.acc>=gap){D2.acc-=gap;var f=dd?1-D2.acc/dd:0;x.beginPath();x.arc(x1+(x2-x1)*f,y1+(y2-y1)*f,S/2,0,6.28);x.fill()}x.restore();continue}
  x.strokeStyle=k==='rainbow'?'hsl('+D2.hue+',90%,58%)':c;x.lineWidth=S;
  if(k==='pencil'){x.lineWidth=Math.max(1.5,S*.3);x.globalAlpha=.85}
  if(k==='water'){x.globalAlpha=.07;x.lineWidth=S*2;x.shadowBlur=S;x.shadowColor=c;for(var w=0;w<3;w++){x.beginPath();x.moveTo(x1+(Math.random()-.5)*4,y1+(Math.random()-.5)*4);x.lineTo(x2,y2);x.stroke()}x.restore();continue}
  if(k==='neon'){x.shadowBlur=S*1.4;x.shadowColor=c;x.strokeStyle='#fff';x.lineWidth=Math.max(2,S*.45)}
  x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke();
  if(k==='neon'){x.globalAlpha=.6;x.strokeStyle=c;x.lineWidth=S;x.shadowBlur=0;x.globalCompositeOperation='destination-over';x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()}
  x.restore()}D2.hue=((D2.hue||0)+4)%360}
function d2Hex(c){var n=parseInt(c.slice(1),16);return [n>>16&255,n>>8&255,n&255]}
function d2Pattern(x){var t=document.createElement('canvas');t.width=t.height=40;var q=t.getContext('2d'),c=D2.col;q.fillStyle='#ffffff';q.globalAlpha=1;q.fillStyle=c;
 if(D2.pat==='dots'){q.globalAlpha=.25;q.fillRect(0,0,40,40);q.globalAlpha=1;q.beginPath();q.arc(10,10,5,0,6.28);q.arc(30,30,5,0,6.28);q.fill()}
 if(D2.pat==='stripes'){q.globalAlpha=.25;q.fillRect(0,0,40,40);q.globalAlpha=1;q.fillRect(0,0,40,10);q.fillRect(0,20,40,10)}
 if(D2.pat==='hearts'){q.globalAlpha=.2;q.fillRect(0,0,40,40);q.globalAlpha=1;q.beginPath();q.moveTo(20,30);q.bezierCurveTo(4,18,10,6,20,14);q.bezierCurveTo(30,6,36,18,20,30);q.fill()}
 if(D2.pat==='stars'){q.globalAlpha=.2;q.fillRect(0,0,40,40);q.globalAlpha=1;q.font='20px serif';q.textAlign='center';q.textBaseline='middle';q.fillText('★',20,21)}
 return x.createPattern(t,'repeat')}
function d2Fill(x,p,pat){var W=960,H=600,img=x.getImageData(0,0,W,H),d=img.data,sx=Math.round(p[0]),sy=Math.round(p[1]);if(sx<0||sy<0||sx>=W||sy>=H)return;
 var i0=(sy*W+sx)*4,r0=d[i0],g0=d[i0+1],b0=d[i0+2],a0=d[i0+3],T=48;
 var match=function(i){return Math.abs(d[i]-r0)+Math.abs(d[i+1]-g0)+Math.abs(d[i+2]-b0)+Math.abs(d[i+3]-a0)<=T};
 var mask=new Uint8Array(W*H),st=[sx,sy],cnt=0;
 while(st.length){var yy=st.pop(),xx=st.pop(),l=xx;while(l>=0&&!mask[yy*W+l]&&match((yy*W+l)*4))l--;l++;var r=xx;while(r<W&&!mask[yy*W+r]&&match((yy*W+r)*4))r++;
  for(var k=l;k<r;k++){mask[yy*W+k]=1;cnt++;if(yy>0&&!mask[(yy-1)*W+k]&&match(((yy-1)*W+k)*4))st.push(k,yy-1);if(yy<H-1&&!mask[(yy+1)*W+k]&&match(((yy+1)*W+k)*4))st.push(k,yy+1)}}
 var m=document.createElement('canvas');m.width=W;m.height=H;var mx=m.getContext('2d'),mi=mx.createImageData(W,H);for(var j=0;j<W*H;j++)if(mask[j]){mi.data[j*4+3]=255}mx.putImageData(mi,0,0);
 mx.globalCompositeOperation='source-in';mx.fillStyle=pat?d2Pattern(mx):D2.col;mx.fillRect(0,0,W,H);
 x.save();x.globalCompositeOperation='source-over';x.drawImage(m,0,0);x.restore()}
function d2Shape(x,a,b,kind){d2Pts(a).forEach(function(A,i){var B=d2Pts(b)[i];x.save();x.lineCap='round';x.strokeStyle=D2.col;x.lineWidth=Math.max(3,D2.size*.6);x.beginPath();
 if(kind==='line'){x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1])}else{x.arc(A[0],A[1],Math.hypot(B[0]-A[0],B[1]-A[1]),0,6.28)}x.stroke();x.restore()})}
function d2Comp(w,h,onlyFg){var t=document.createElement('canvas');t.width=w;t.height=h;var q=t.getContext('2d');if(!onlyFg){q.fillStyle='#fff';q.fillRect(0,0,w,h);if(!D2.hideBg)q.drawImage(d2El('d2bg'),0,0,w,h)}q.drawImage(d2El('d2fg'),0,0,w,h);return t}
function d2Keep(){var f=d2El('d2fg'),b=d2El('d2bg');if(!f)return;ST.frames=[f.toDataURL('image/png')];ST.cur=0;D2.bg=b.toDataURL('image/png');
 D2.snaps.push(d2Comp(240,150).toDataURL('image/jpeg',.6));if(D2.snaps.length>90)D2.snaps=D2.snaps.filter(function(_,i){return i%2===0})}
function d2Img(c,src){if(!src)return;var im=new Image();im.onload=function(){c.getContext('2d').drawImage(im,0,0,960,600)};im.src=src}
function d2BindInputs(){var s=d2El('d2size');if(s)s.oninput=function(){D2.size=+s.value;var i=s.nextElementSibling;if(i){var z=Math.min(40,D2.size);i.style.width=i.style.height=z+'px'}};
 var o=d2El('d2own');if(o)o.oninput=function(){D2.col=o.value};if(o)o.onchange=function(){D2.col=o.value;d2Ref()}}
function bindDraw2(){var f=d2El('d2fg');if(!f)return;var bg=d2El('d2bg'),tmp=d2El('d2tmp');
 var bx=bg.getContext('2d');bx.fillStyle='#ffffff';bx.fillRect(0,0,960,600);if(D2.bg)d2Img(bg,D2.bg);d2Img(f,ST.frames&&ST.frames[ST.cur]);
 bg.style.visibility=D2.hideBg?'hidden':'visible';d2Guide();d2BindInputs();
 var down=0,last=null,start=null;
 var pos=function(e){var r=tmp.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*600/r.height]};
 tmp.onpointerdown=function(e){e.preventDefault();tmp.setPointerCapture(e.pointerId);var p=pos(e),x=d2Ctx();d2Push();
  if(D2.mg==='fill'||D2.mg==='pfill'){d2Pts(p).forEach(function(q){d2Fill(x,q,D2.mg==='pfill')});try{sfx.tap()}catch(er){}d2Keep();return}
  if(D2.mg==='stamp'){d2Pts(p).forEach(function(q){x.font=(D2.size*3+24)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(D2.stk,q[0],q[1])});try{sfx.tap()}catch(er){}d2Keep();return}
  down=1;last=p;start=p;D2.acc=0;if(!D2.mg)d2Seg(x,p,p)};
 tmp.onpointermove=function(e){if(!down)return;var p=pos(e);if(D2.mg==='line'||D2.mg==='circle'){var t=tmp.getContext('2d');t.clearRect(0,0,960,600);d2Shape(t,start,p,D2.mg);last=p;return}d2Seg(d2Ctx(),last,p);last=p};
 tmp.onpointerup=tmp.onpointercancel=function(){if(!down)return;down=0;if(D2.mg==='line'||D2.mg==='circle'){tmp.getContext('2d').clearRect(0,0,960,600);d2Shape(d2Ctx(),start,last,D2.mg)}d2Keep()}}
function d2Save(onlyFg,title,done){var c=d2Comp(960,600,onlyFg),png=c.toDataURL('image/png'),th=onlyFg?d2Comp(240,150,1).toDataURL('image/png'):d2Comp(240,150).toDataURL('image/jpeg',.72),sm=d2Comp(480,300,onlyFg).toDataURL('image/jpeg',.8);
 ST.gal=ST.gal||[];ST.gal.unshift(onlyFg?png:sm);ST.gal=ST.gal.slice(0,12);try{localStorage.setItem('liza-gal',JSON.stringify(ST.gal))}catch(e){}
 if(ONLINE){d2Msg('Сохраняю…');gs('saveArt',png,title,th).then(function(){GL.list=null;galLoad();d2Msg('Сохранено!');if(done)done()}).catch(function(){d2Msg('Не сохранилось, попробуй ещё раз')})}else{d2Msg('Сохранено!');if(done)done()}}
function d2Click(d){if(view!=='studio')return false;
 if(d.d2br){D2.br=d.d2br;D2.mg='';d2Ref();return true}
 if(d.d2col){D2.col=d.d2col;if(D2.br==='eraser')D2.br='marker';d2Ref();return true}
 if(d.d2pal!==undefined){D2.pal=+d.d2pal;D2.col=D2PAL[D2.pal][1][0];d2Ref();return true}
 if(d.d2sym!==undefined){D2.sym=+d.d2sym;d2Ref();return true}
 if(d.d2mg){D2.mg=D2.mg===d.d2mg?'':d.d2mg;d2Ref();return true}
 if(d.d2pat){D2.pat=d.d2pat;d2Ref();return true}
 if(d.d2stk){D2.stk=d.d2stk;d2Ref();return true}
 if(d.d2lay!==undefined){D2.layer=+d.d2lay;d2Ref();return true}
 if(d.d2eye!==undefined){D2.hideBg=D2.hideBg?0:1;d2Ref();return true}
 if(d.d2les!==undefined){D2.les=+d.d2les;D2.step=0;d2Ref();if(D2.les>=0)try{genieSay('Рисуем '+D2LES[D2.les].t.toLowerCase()+'! '+D2LES[D2.les].s[0][0])}catch(e){}return true}
 if(d.d2step!==undefined){var L=D2LES[D2.les];if(!L)return true;var n=D2.step+(+d.d2step);if(n>=L.s.length){try{sfx.great();confetti();addStar(1,'draw-les:'+today)}catch(e){}D2.les=-1;D2.step=0;d2Ref();d2Msg('Урок пройден! Можно раскрасить и сохранить в портфолио.');return true}D2.step=Math.max(0,n);d2Ref();try{genieSay(L.s[D2.step][0])}catch(e){}return true}
 if(d.d2act){var a=d.d2act,f=d2El('d2fg');if(!f)return true;
  if(a==='undo'&&D2.undo.length){var u=D2.undo.pop(),c=d2El(u[0]?'d2fg':'d2bg');D2.redo.push([u[0],c.getContext('2d').getImageData(0,0,960,600)]);c.getContext('2d').putImageData(u[1],0,0);d2Keep()}
  else if(a==='redo'&&D2.redo.length){var r=D2.redo.pop(),c2=d2El(r[0]?'d2fg':'d2bg');D2.undo.push([r[0],c2.getContext('2d').getImageData(0,0,960,600)]);c2.getContext('2d').putImageData(r[1],0,0);d2Keep()}
  else if(a==='clear'){d2Push();var x=d2Ctx();if(D2.layer){x.clearRect(0,0,960,600)}else{x.fillStyle='#fff';x.fillRect(0,0,960,600)}d2Keep()}
  else if(a==='save'){d2Save(0,'Рисунок Лизы',function(){try{sfx.great();speak('Красота! Рисунок в портфолио');addStar(1,'studio')}catch(e){}})}
  else if(a==='mult'){d2Save(1,'Герой для мультика',function(){MV.tab='mult';MV.cat='Рисунки';try{toast2('Твой рисунок теперь герой! Он в списке «Рисунки»')}catch(e){}render()})}
  else if(a==='tl'){var w=d2El('d2tlw'),tc=d2El('d2tlc'),q=tc.getContext('2d'),fr=D2.snaps.slice(),k=0;if(!fr.length){d2Msg('Сначала порисуй, а потом смотри таймлапс');return true}w.hidden=false;clearInterval(D2.tl);
   D2.tl=setInterval(function(){if(!d2El('d2tlc')||w.hidden){clearInterval(D2.tl);return}var im=new Image();im.onload=function(){q.clearRect(0,0,480,300);q.drawImage(im,0,0,480,300)};im.src=fr[Math.min(k,fr.length-1)];k++;if(k>fr.length+8)k=0},140)}
  else if(a==='tlx'){d2El('d2tlw').hidden=true;clearInterval(D2.tl)}
  return true}
 return false}
var _x2c=x2Click;x2Click=function(d){return d2Click(d)||_x2c(d)};
/* --- фото как фон и 15 эффектов --- */
var D2FX=[['none','Без эффекта'],['comic','Комикс'],['water','Акварель'],['pencil','Карандаш'],['bw','Чёрно-белое'],['sepia','Старинное фото'],['pop','Поп-арт'],['neon','Неон'],['mosaic','Мозаика'],['candy','Конфетное'],['night','Ночь'],['sunset','Закат'],['negative','Негатив'],['halftone','Горошек'],['crayon','Мелки'],['rainbow','Радуга']];
D2.fx='none';D2.photo=null;
function d2PhotoTools(){var al=(typeof AL!=='undefined'&&AL.list)?AL.list.filter(function(it){return it.kind!=='video'&&it.thumb}).slice(0,8):[];
 if(typeof AL!=='undefined'&&AL.list===null&&!AL.ld){AL.ld=1;try{alLoad()}catch(e){}}
 return '<div class="d2-sec"><b>Фото</b><label class="d2-up"><input type="file" accept="image/*" id="d2file">Добавить фото</label>'
 +(al.length?'<small class="d2-sm">или из альбома</small><div class="d2-alb">'+al.map(function(it){return '<button data-d2alb="'+esc(it.id)+'"><img src="'+it.thumb+'" alt=""></button>'}).join('')+'<button class="wk-more" data-wkpick="d2alb">Все фото…</button></div>':'')
 +(D2.photo?'<small class="d2-sm">Эффект для фото</small><div class="d2-fx">'+D2FX.map(function(f){return '<button class="'+(D2.fx===f[0]?'on':'')+'" data-d2fx="'+f[0]+'">'+f[1]+'</button>'}).join('')+'</div><button class="d2-x" data-d2nophoto>Убрать фото</button>':'<small class="d2-sm">Фото станет фоном, а рисовать можно поверх.</small>')+'</div>'}
function d2SetPhoto(src){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=960;c.height=600;var q=c.getContext('2d'),r=Math.max(960/im.width,600/im.height);q.fillStyle='#fff';q.fillRect(0,0,960,600);q.drawImage(im,(960-im.width*r)/2,(600-im.height*r)/2,im.width*r,im.height*r);
  D2.photo=c.toDataURL('image/jpeg',.9);D2.phImg=null;D2.fx='none';D2.hideBg=0;D2.layer=1;var b=d2El('d2bg');if(b){D2.layer=0;d2Push();D2.layer=1;b.getContext('2d').drawImage(c,0,0);d2Keep()}d2Ref();d2Msg('Фото на месте! Рисуй поверх или выбери эффект.')};im.src=src}
function d2Fx(name){var b=d2El('d2bg');if(!b||!D2.photo)return;var go=function(im){var c=document.createElement('canvas');c.width=960;c.height=600;var q=c.getContext('2d');q.drawImage(im,0,0);
  var id=q.getImageData(0,0,960,600);d2FxApply(name,id,q,c);D2.layer=0;d2Push();D2.layer=1;var bx=b.getContext('2d');bx.clearRect(0,0,960,600);bx.drawImage(c,0,0);d2Keep()};
 if(D2.phImg&&D2.phImg.complete)go(D2.phImg);else{D2.phImg=new Image();D2.phImg.onload=function(){go(D2.phImg)};D2.phImg.src=D2.photo}}
function d2Edges(d,W,H){var g=new Float32Array(W*H),e=new Float32Array(W*H),i,x,y;for(i=0;i<W*H;i++)g[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];
 for(y=1;y<H-1;y++)for(x=1;x<W-1;x++){i=y*W+x;var gx=-g[i-W-1]-2*g[i-1]-g[i+W-1]+g[i-W+1]+2*g[i+1]+g[i+W+1],gy=-g[i-W-1]-2*g[i-W]-g[i-W+1]+g[i+W-1]+2*g[i+W]+g[i+W+1];e[i]=Math.sqrt(gx*gx+gy*gy)}return [g,e]}
function d2Blur(c,k){var t=document.createElement('canvas');t.width=Math.round(960/k);t.height=Math.round(600/k);var tq=t.getContext('2d');tq.imageSmoothingQuality='high';tq.drawImage(c,0,0,t.width,t.height);var q=c.getContext('2d');q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(t,0,0,960,600)}
function d2FxApply(n,id,q,c){var W=960,H=600,d=id.data,i,x,y,L=W*H;var cl=function(v){return v<0?0:v>255?255:v};
 if(n==='none')return;
 if(n==='water'){d2Blur(c,5);id=q.getImageData(0,0,W,H);d=id.data;for(i=0;i<L;i++){for(var k=0;k<3;k++)d[i*4+k]=cl(Math.round(d[i*4+k]/36)*36*1.05+18+(Math.random()-.5)*14)}q.putImageData(id,0,0);q.globalAlpha=.25;d2Blur(c,2);q.globalAlpha=1;return}
 if(n==='mosaic'){var s=16;for(y=0;y<H;y+=s)for(x=0;x<W;x+=s){i=(Math.min(H-1,y+s/2)*W+Math.min(W-1,x+s/2))*4;q.fillStyle='rgb('+d[i]+','+d[i+1]+','+d[i+2]+')';q.fillRect(x,y,s-1,s-1)}return}
 if(n==='halftone'){q.fillStyle='#fffaf0';q.fillRect(0,0,W,H);var s2=12;for(y=0;y<H;y+=s2)for(x=0;x<W;x+=s2){i=((y+6)*W+x+6)*4;if(i>=d.length)continue;var lum=(.3*d[i]+.59*d[i+1]+.11*d[i+2])/255;q.fillStyle='rgb('+d[i]+','+d[i+1]+','+d[i+2]+')';q.beginPath();q.arc(x+6,y+6,(1-lum)*6.5+1,0,6.28);q.fill()}return}
 if(n==='comic'||n==='pencil'||n==='neon'){var ge=d2Edges(d,W,H),g=ge[0],e=ge[1];
  for(i=0;i<L;i++){var p=i*4;
   if(n==='comic'){for(var k2=0;k2<3;k2++)d[p+k2]=cl(Math.round(d[p+k2]/64)*64*1.12);if(e[i]>110){d[p]=d[p+1]=d[p+2]=20}}
   if(n==='pencil'){var v=255-Math.min(255,e[i]*1.4);v=cl(v*.9+g[i]*.12+((i%W+Math.floor(i/W))%5===0?-12:0));d[p]=d[p+1]=d[p+2]=v}
   if(n==='neon'){var m=Math.min(1,e[i]/180);d[p]=cl(d[p]*m*2.2);d[p+1]=cl(d[p+1]*m*2.2);d[p+2]=cl(d[p+2]*m*2.6+12)}}
  q.putImageData(id,0,0);if(n==='neon'){q.globalCompositeOperation='lighter';q.filter&&(q.filter='blur(3px)');q.drawImage(c,0,0);q.filter='none';q.globalCompositeOperation='source-over'}return}
 for(i=0;i<L;i++){var o=i*4,r=d[o],gg=d[o+1],bb=d[o+2],gr=.3*r+.59*gg+.11*bb;x=i%W;y=(i/W)|0;
  if(n==='bw'){var cg=cl((gr-128)*1.25+128);d[o]=d[o+1]=d[o+2]=cg}
  else if(n==='sepia'){var vg=1-Math.min(.55,Math.hypot(x-480,y-300)/900);d[o]=cl((r*.393+gg*.769+bb*.189)*vg);d[o+1]=cl((r*.349+gg*.686+bb*.168)*vg);d[o+2]=cl((r*.272+gg*.534+bb*.131)*vg)}
  else if(n==='pop'){d[o]=r>120?255:r>60?200:40;d[o+1]=gg>120?230:gg>60?70:20;d[o+2]=bb>120?255:bb>60?150:90}
  else if(n==='candy'){d[o]=cl(r*.65+255*.35+12);d[o+1]=cl(gg*.65+255*.35-4);d[o+2]=cl(bb*.65+255*.35+14)}
  else if(n==='night'){d[o]=cl(r*.32);d[o+1]=cl(gg*.42);d[o+2]=cl(bb*.75+40)}
  else if(n==='sunset'){var t=y/H;d[o]=cl(r*1.18+30*(1-t));d[o+1]=cl(gg*.88+10);d[o+2]=cl(bb*.62+40*t)}
  else if(n==='negative'){d[o]=255-r;d[o+1]=255-gg;d[o+2]=255-bb}
  else if(n==='crayon'){var nz=(Math.random()-.5)*60+(((x+y)%6)<2?28:0);for(var k3=0;k3<3;k3++)d[o+k3]=cl(Math.round(d[o+k3]/51)*51+nz)}
  else if(n==='rainbow'){var h=(x/W*360+y/H*60)%360,l=gr/255,cc=(1-Math.abs(2*l-1))*.9,hh=h/60,xx=cc*(1-Math.abs(hh%2-1)),rgb=hh<1?[cc,xx,0]:hh<2?[xx,cc,0]:hh<3?[0,cc,xx]:hh<4?[0,xx,cc]:hh<5?[xx,0,cc]:[cc,0,xx],mm=l-cc/2;d[o]=cl((rgb[0]+mm)*255);d[o+1]=cl((rgb[1]+mm)*255);d[o+2]=cl((rgb[2]+mm)*255)}}
 q.putImageData(id,0,0)}
var _d2t=d2Tools;d2Tools=function(){return d2PhotoTools()+_d2t()};
var _d2bi=d2BindInputs;d2BindInputs=function(){_d2bi();var f=d2El('d2file');if(f)f.onchange=function(){var fl=f.files&&f.files[0];if(!fl)return;var rd=new FileReader();rd.onload=function(){d2SetPhoto(rd.result)};rd.readAsDataURL(fl)}};
var _d2c=d2Click;d2Click=function(d){if(view!=='studio')return false;
 if(d.d2fx){D2.fx=d.d2fx;d2Msg('Колдую…');setTimeout(function(){d2Fx(D2.fx);d2Ref();d2Msg(D2FX.find(function(f){return f[0]===D2.fx})[1]+'!')},30);return true}
 if(d.d2nophoto!==undefined){var b=d2El('d2bg');D2.layer=0;d2Push();D2.layer=1;b.getContext('2d').fillStyle='#fff';b.getContext('2d').fillRect(0,0,960,600);D2.photo=null;D2.fx='none';d2Keep();d2Ref();return true}
 if(d.d2alb){var it=(AL.list||[]).find(function(x){return String(x.id)===d.d2alb});if(it){d2Msg('Загружаю фото…');alGet(it).then(d2SetPhoto).catch(function(){d2Msg('Фото не загрузилось')})}return true}
 return _d2c(d)};
