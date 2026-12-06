/* ---------- Мультстудия 2.0: панель инструментов, дорожки сцены, секрет мультипликатора ---------- */
var MV2={tip:-1};
var MV2RAIL=[['bg','Фон','<rect x="5" y="7" width="30" height="24" rx="5" fill="#bfe9ff"/><path d="M5 26l9-9 7 7 5-4 9 8v3H5z" fill="#1fb36b"/><circle cx="27" cy="14" r="3.5" fill="#ffd84d"/>'],
 ['hero','Герои','<circle cx="20" cy="21" r="13" fill="#ffd84d"/><circle cx="15" cy="19" r="2" fill="#241a3d"/><circle cx="25" cy="19" r="2" fill="#241a3d"/><path d="M14 25q6 5 12 0" stroke="#241a3d" stroke-width="2.2" fill="none" stroke-linecap="round"/>'],
 ['move','Движение','<path d="M6 32Q10 10 20 20T34 8" stroke="#ff2e6e" stroke-width="3" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/><circle cx="6" cy="32" r="3.5" fill="#ff2e6e"/><circle cx="34" cy="8" r="3.5" fill="#ff2e6e"/>'],
 ['draw','Кисть','<path d="M8 32l14-14 4 4-14 14H8z" fill="#ff8a3d"/><path d="M24 16l6-6 4 4-6 6z" fill="#7b3dff"/>'],
 ['say','Слова','<path d="M6 8h28a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H16l-7 6v-6H6a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" fill="#3d8bff"/><path d="M11 16h18M11 21h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>']];
var MV2TIPS=[['Сжатие и растяжение','Когда мячик падает, он сплющивается, а когда взлетает, вытягивается. Так он кажется живым. Попробуй сделать героя больше и меньше.','bounce — прыгать мячиком'],
 ['Сначала замах','Перед прыжком герой немного приседает. Зритель успевает понять, что сейчас будет. Поставь паузу перед большим движением.','jump — прыгать'],
 ['Медленно в начале и в конце','Настоящие предметы разгоняются и тормозят плавно. Путь пальцем рисуй медленно у краёв и быстрее в середине.','slow — медленно'],
 ['Одна сцена, одна мысль','В каждой сцене пусть происходит одно главное событие. Три сцены: начало, приключение, конец. Это уже история!','story — история'],
 ['Слова и движение вместе','Пусть герой говорит в тот момент, когда двигается. Поставь реплику на ту секунду, где начинается прыжок.','talk — говорить'],
 ['Крупный и мелкий план','Важного героя сделай большим, а далёкого маленьким. Так в мультике появляется глубина.','big — большой, small — маленький']];
var MV2SAY=['Hello!','I can jump!','Look at me!','Good morning!','Let’s go!','Thank you!','I am happy!','Good night!'];
function mv2Rail(P){return MV2RAIL.map(function(r){return '<button class="'+(P===r[0]?'on':'')+'" data-mpanel="'+r[0]+'"><svg viewBox="0 0 40 40" aria-hidden="true">'+r[2]+'</svg><span>'+r[1]+'</span></button>'}).join('')}
function mv2Head(P){var r=MV2RAIL.find(function(x){return x[0]===P})||MV2RAIL[0];
 return '<div class="mv2-ph"><svg viewBox="0 0 40 40" aria-hidden="true">'+r[2]+'</svg><b>'+r[1]+'</b></div>'+(P==='say'?'<div class="mv2-en"><small>Скажи по-английски</small><div>'+MV2SAY.map(function(w){return '<button data-mv2say="'+esc(w)+'">'+esc(w)+'</button>'}).join('')+'</div></div>':'')}
function mv2Tracks(){var sc=mSc();if(!sc)return '';var dur=sc.dur||6,mus=(MMUS.find(function(m){return m[0]===MV.mus})||['','Тишина'])[1];
 var rows=sc.a.map(function(a,i){var an=(MANIM.find(function(m){return m[0]===a.anim})||['','Стоит',''])[1],p=a.say?Math.min(92,Math.max(0,(a.sayAt||0)/dur*100)):0;
  return '<button class="mv2-tr'+(MV.sel===i?' on':'')+'" data-mv2sel="'+i+'"><span class="mv2-who">'+(a.e?esc(a.e):'<i class="mv2-pic"></i>')+'</span><span class="mv2-line"><i class="mv2-bar">'+an+'</i>'+(a.say?'<i class="mv2-say" style="left:'+p+'%">'+esc(String(a.say).slice(0,22))+'</i>':'')+'</span></button>'}).join('');
 var ticks='';for(var t=0;t<=dur;t+=2)ticks+='<span style="left:'+(t/dur*100)+'%">'+t+' с</span>';
 return '<div class="mv2-tl"><div class="mv2-tlh"><b>Дорожки сцены '+(MV.cur+1)+'</b><small>'+dur+' секунд · нажми на героя, чтобы его настроить</small></div><div class="mv2-ticks"><span class="mv2-who"></span><span class="mv2-line">'+ticks+'</span></div>'
 +(rows||'<p class="mv2-empty">Добавь героев во вкладке «Герои», и здесь появятся их дорожки.</p>')
 +'<div class="mv2-tr mv2-mus"><span class="mv2-who">♪</span><span class="mv2-line"><i class="mv2-bar">Музыка: '+esc(mus)+'</i></span></div></div>'}
function mv2Secret(){var n=MV2TIPS.length,i=MV2.tip<0?Math.abs([...today].reduce(function(a,c){return a+c.charCodeAt(0)},0))%n:MV2.tip%n,t=MV2TIPS[i];
 return '<div class="mv2-sec"><span class="mv2-sg">'+GFACE(48)+'</span><div><small>Секрет мультипликатора</small><b>'+t[0]+'</b><p>'+t[1]+'</p><em>'+t[2]+'</em></div><button class="chip" data-mv2tip>Ещё секрет</button></div>'}
function mv2Click(d){if(view!=='studio'||MV.tab!=='mult')return false;
 if(d.mv2tip!==undefined){var n=MV2TIPS.length;MV2.tip=(MV2.tip<0?Math.abs([...today].reduce(function(a,c){return a+c.charCodeAt(0)},0))%n:MV2.tip)+1;render();return true}
 if(d.mv2sel!==undefined){MV.sel=+d.mv2sel;if(MV.panel!=='move'&&MV.panel!=='say')MV.panel='move';render();return true}
 if(d.mv2say){var s=MV.sel!=null&&mSc().a[MV.sel];if(!s){try{toast2('Сначала выбери героя на сцене или в дорожках')}catch(e){}return true}var inp=document.getElementById('msay');if(inp){inp.value=(inp.value?inp.value+' ':'')+d.mv2say;inp.focus()}return true}
 return false}
var _x2m=x2Click;x2Click=function(d){return mv2Click(d)||_x2m(d)};
/* --- фото и видео в Мультстудии --- */
var MV2IMG={},MV2ORIG={};
function mv2Im(src){var im=MV2IMG[src];if(!im){im=new Image();im.src=src;MV2IMG[src]=im}return im}
function mv2Cover(x,im,W,H){var r=Math.max(W/im.naturalWidth,H/im.naturalHeight);x.drawImage(im,(W-im.naturalWidth*r)/2,(H-im.naturalHeight*r)/2,im.naturalWidth*r,im.naturalHeight*r)}
function mv2Bg(x,sc,t){if(sc.vf&&sc.vf.length){var fps=sc.fps||6,k=Math.floor((t||0)*fps)%sc.vf.length;if(k<0)k=0;var im=mv2Im(sc.vf[k]);if(im.complete&&im.naturalWidth){mv2Cover(x,im,MW,MH);return}var f0=mv2Im(sc.vf[0]);if(f0.complete&&f0.naturalWidth){mv2Cover(x,f0,MW,MH);return}}
 if(sc.ph){var p=mv2Im(sc.ph);if(p.complete&&p.naturalWidth){mv2Cover(x,p,MW,MH);return}}mBg(x,sc.bg,t)}
function mv2Media(){var sc=mSc(),al=(typeof AL!=='undefined'&&AL.list)?AL.list.filter(function(it){return it.kind!=='video'&&it.thumb}).slice(0,8):[];
 if(typeof AL!=='undefined'&&AL.list===null&&!AL.ld){AL.ld=1;try{alLoad()}catch(e){}}
 var has=sc&&(sc.ph||(sc.vf&&sc.vf.length));
 return '<div class="mv2-med"><b>Своё фото или видео</b><div class="mv2-mb"><label><input type="file" accept="image/*" data-mv2file="ph">Фото</label><label><input type="file" accept="video/*" data-mv2file="vid">Видео</label><button data-mv2cam>Снять покадрово</button></div>'
 +(al.length?'<small>Из альбома</small><div class="d2-alb">'+al.map(function(it){return '<button data-mv2alb="'+esc(it.id)+'"><img src="'+it.thumb+'" alt=""></button>'}).join('')+'<button class="wk-more" data-wkpick="mv2alb">Все фото…</button></div>':'')
 +(has?'<small>Эффект для '+(sc.vf&&sc.vf.length?'видео ('+sc.vf.length+' кадров)':'фото')+'</small><div class="d2-fx">'+D2FX.map(function(f){return '<button class="'+((sc.fxp||'none')===f[0]?'on':'')+'" data-mv2fx="'+f[0]+'">'+f[1]+'</button>'}).join('')+'</div><button class="d2-x" data-mv2nomed>Убрать фото или видео</button>':'<small>Фото, видео или покадровая съёмка станут фоном этой сцены.</small>')+'</div>'}
function mv2Snap(src,W,H,q){return new Promise(function(res){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=W;c.height=H;mv2Cover(c.getContext('2d'),im,W,H);res(c.toDataURL('image/jpeg',q||.82))};im.onerror=function(){res(null)};im.src=src})}
function mv2SetPhoto(src){mv2Snap(src,960,540,.85).then(function(d){if(!d)return;var sc=mSc();sc.ph=d;delete sc.vf;sc.fxp='none';MV2ORIG[d]=d;MV.msg='Фото стало фоном сцены!';render()})}
function mv2Video(file){var v=document.createElement('video'),u=URL.createObjectURL(file),fr=[],fps=6;v.muted=true;v.playsInline=true;v.preload='auto';v.src=u;MV.msg='Нарезаю видео на кадры…';render();
 v.onloadedmetadata=function(){var dur=Math.min(6,v.duration||6),n=Math.max(1,Math.floor(dur*fps)),i=0,c=document.createElement('canvas');c.width=640;c.height=360;var q=c.getContext('2d');
  var next=function(){if(i>=n){URL.revokeObjectURL(u);var sc=mSc();sc.vf=fr;sc.fps=fps;delete sc.ph;sc.fxp='none';MV2ORIG[fr[0]]=fr.slice();MV.msg='Видео стало фоном: '+fr.length+' кадров';render();return}v.currentTime=Math.min(v.duration-.05,i/fps)};
  v.onseeked=function(){var r=Math.max(640/v.videoWidth,360/v.videoHeight);q.drawImage(v,(640-v.videoWidth*r)/2,(360-v.videoHeight*r)/2,v.videoWidth*r,v.videoHeight*r);fr.push(c.toDataURL('image/jpeg',.72));i++;next()};next()};
 v.onerror=function(){MV.msg='Это видео не открылось. Попробуй другое (mp4)';render()}}
function mv2FxOne(src,n,W,H){return new Promise(function(res){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=960;c.height=600;var q=c.getContext('2d');q.drawImage(im,0,0,960,600);if(n!=='none'){var id=q.getImageData(0,0,960,600);d2FxApply(n,id,q,c)}var o=document.createElement('canvas');o.width=W;o.height=H;o.getContext('2d').drawImage(c,0,0,W,H);res(o.toDataURL('image/jpeg',.8))};im.src=src})}
function mv2Fx(n){var sc=mSc();MV.msg='Колдую…';render();
 if(sc.vf&&sc.vf.length){var base=MV2ORIG[sc.vf0k]||sc.vf;if(!sc.vf0k){sc.vf0k='k'+Date.now();MV2ORIG[sc.vf0k]=sc.vf.slice();base=sc.vf}
  Promise.all(base.map(function(f){return mv2FxOne(f,n,640,360)})).then(function(a){sc.vf=a;sc.fxp=n;MV.msg='';render()});return}
 if(sc.ph){if(!sc.ph0k){sc.ph0k='k'+Date.now();MV2ORIG[sc.ph0k]=sc.ph}var b=MV2ORIG[sc.ph0k]||sc.ph;mv2FxOne(b,n,960,540).then(function(d){sc.ph=d;sc.fxp=n;MV.msg='';render()})}}
/* герой из фото: обвести пальцем и вырезать */
function mv2Modal(html){var m=document.getElementById('mv2mod');if(m)m.remove();m=document.createElement('div');m.id='mv2mod';m.className='mv2-mod';m.innerHTML='<div class="mv2-mb2">'+html+'</div>';document.body.appendChild(m);return m}
function mv2Cut(src){var im=new Image();im.onload=function(){var S=420,m=mv2Modal('<h3>Обведи героя пальцем</h3><p>Нарисуй линию вокруг того, что хочешь вырезать. Конец соединится сам.</p><canvas id="mv2cc" width="'+S+'" height="'+S+'"></canvas><div class="mv2-row"><button class="go" id="mv2cut">Вырезать и на сцену</button><button class="chip" id="mv2again">Обвести заново</button><button class="chip" id="mv2x">Отмена</button></div>');
  var c=m.querySelector('#mv2cc'),x=c.getContext('2d'),r=Math.min(S/im.width,S/im.height),w=im.width*r,h=im.height*r,ox=(S-w)/2,oy=(S-h)/2,pts=[],dn=0;
  var draw=function(){x.clearRect(0,0,S,S);x.fillStyle='#f4eefb';x.fillRect(0,0,S,S);x.drawImage(im,ox,oy,w,h);if(pts.length>1){x.save();x.strokeStyle='#ff2e6e';x.lineWidth=4;x.setLineDash([10,7]);x.beginPath();x.moveTo(pts[0][0],pts[0][1]);pts.forEach(function(p){x.lineTo(p[0],p[1])});if(!dn)x.closePath();x.stroke();x.restore()}};draw();
  var pos=function(e){var b=c.getBoundingClientRect();return [(e.clientX-b.left)*S/b.width,(e.clientY-b.top)*S/b.height]};
  c.onpointerdown=function(e){e.preventDefault();c.setPointerCapture(e.pointerId);pts=[pos(e)];dn=1;draw()};c.onpointermove=function(e){if(dn){pts.push(pos(e));draw()}};c.onpointerup=function(){dn=0;draw()};
  m.querySelector('#mv2again').onclick=function(){pts=[];draw()};m.querySelector('#mv2x').onclick=function(){m.remove()};
  m.querySelector('#mv2cut').onclick=function(){if(pts.length<8){pts=[[ox,oy],[ox+w,oy],[ox+w,oy+h],[ox,oy+h]]}
   var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]}),x0=Math.max(0,Math.min.apply(0,xs)),y0=Math.max(0,Math.min.apply(0,ys)),x1=Math.min(S,Math.max.apply(0,xs)),y1=Math.min(S,Math.max.apply(0,ys)),bw=x1-x0,bh=y1-y0;if(bw<10||bh<10)return;
   var k=Math.min(2.2,300/Math.max(bw,bh)),o=document.createElement('canvas');o.width=Math.round(bw*k);o.height=Math.round(bh*k);var q=o.getContext('2d');q.scale(k,k);q.translate(-x0,-y0);q.beginPath();q.moveTo(pts[0][0],pts[0][1]);pts.forEach(function(p){q.lineTo(p[0],p[1])});q.closePath();q.clip();q.drawImage(im,ox,oy,w,h);
   var sq=document.createElement('canvas'),M=Math.max(o.width,o.height);sq.width=sq.height=M;sq.getContext('2d').drawImage(o,(M-o.width)/2,M-o.height);
   var sc=mSc();sc.a.push({e:'',src:sq.toDataURL('image/png'),x:300+(sc.a.length*90)%420,y:440,s:1.6,anim:'pop'});MV.sel=sc.a.length-1;MV.panel='move';m.remove();try{sfx.great()}catch(er){}MV.msg='Новый герой на сцене! Выбери, что он делает.';render()};
 };im.src=src}
/* покадровая съёмка камерой */
function mv2Cam(){var fr=[],st=null,m=mv2Modal('<h3>Покадровая съёмка</h3><p>Поставь игрушку, нажми «Кадр», чуть подвинь её и снова «Кадр». Прошлый кадр просвечивает, чтобы двигать было удобно.</p><div class="mv2-camw"><video id="mv2v" autoplay playsinline muted></video><img id="mv2on" alt=""></div><div class="mv2-row"><button class="go" id="mv2shot">Кадр</button><b id="mv2n">0 кадров</b><button class="chip" id="mv2flip">Другая камера</button><button class="chip pri" id="mv2ok">Готово</button><button class="chip" id="mv2x">Отмена</button></div>'),face='environment';
 var v=m.querySelector('#mv2v'),on=m.querySelector('#mv2on');
 var start=function(){if(st)st.getTracks().forEach(function(t){t.stop()});navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:1280},height:{ideal:720}},audio:false}).then(function(s){st=s;v.srcObject=s}).catch(function(){m.querySelector('p').textContent='Камера не включилась. Разреши доступ к камере в браузере и попробуй ещё раз.'})};
 var close=function(){if(st)st.getTracks().forEach(function(t){t.stop()});m.remove()};
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){m.querySelector('p').textContent='На этом устройстве камера недоступна.'}else start();
 m.querySelector('#mv2flip').onclick=function(){face=face==='environment'?'user':'environment';start()};
 m.querySelector('#mv2shot').onclick=function(){if(!v.videoWidth)return;var c=document.createElement('canvas');c.width=640;c.height=360;var r=Math.max(640/v.videoWidth,360/v.videoHeight);c.getContext('2d').drawImage(v,(640-v.videoWidth*r)/2,(360-v.videoHeight*r)/2,v.videoWidth*r,v.videoHeight*r);var d=c.toDataURL('image/jpeg',.72);fr.push(d);on.src=d;on.style.opacity=.35;m.querySelector('#mv2n').textContent=fr.length+' '+plural(fr.length,'кадр','кадра','кадров');try{sfx.tap()}catch(e){}if(fr.length>=60)m.querySelector('#mv2shot').disabled=true};
 m.querySelector('#mv2x').onclick=close;
 m.querySelector('#mv2ok').onclick=function(){if(!fr.length){close();return}var sc=mSc();sc.vf=fr;sc.fps=5;delete sc.ph;sc.fxp='none';sc.dur=Math.max(sc.dur||6,Math.min(12,Math.ceil(fr.length/5)));close();MV.msg='Мультик из '+fr.length+' кадров готов! Нажми «Эту сцену».';render()}}
function mv3Click(d){if(view!=='studio'||MV.tab!=='mult')return false;
 if(d.mv2cam!==undefined){mv2Cam();return true}
 if(d.mv2fx){mv2Fx(d.mv2fx);return true}
 if(d.mv2nomed!==undefined){var sc=mSc();delete sc.ph;delete sc.vf;sc.fxp='none';render();return true}
 if(d.mv2alb){var it=(AL.list||[]).find(function(x){return String(x.id)===d.mv2alb});if(it){MV.msg='Загружаю фото…';render();alGet(it).then(MV.panel==='hero'?mv2Cut:mv2SetPhoto).catch(function(){MV.msg='Фото не загрузилось';render()})}return true}
 return false}
var _x2m3=x2Click;x2Click=function(d){return mv3Click(d)||_x2m3(d)};
document.addEventListener('change',function(e){var t=e.target;if(!t||!t.dataset||!t.dataset.mv2file)return;var f=t.files&&t.files[0];if(!f)return;var k=t.dataset.mv2file;
 if(k==='vid'){mv2Video(f);return}var rd=new FileReader();rd.onload=function(){if(k==='hero')mv2Cut(rd.result);else mv2SetPhoto(rd.result)};rd.readAsDataURL(f)});
var _mv2h=mv2Head;mv2Head=function(P){return _mv2h(P)+(P==='bg'?mv2Media():P==='hero'?'<div class="mv2-med"><b>Герой из фото</b><div class="mv2-mb"><label><input type="file" accept="image/*" data-mv2file="hero">Выбрать фото</label></div>'+((typeof AL!=='undefined'&&AL.list&&AL.list.length)?'<small>или из альбома</small><div class="d2-alb">'+AL.list.filter(function(it){return it.kind!=='video'&&it.thumb}).slice(0,8).map(function(it){return '<button data-mv2alb="'+esc(it.id)+'"><img src="'+it.thumb+'" alt=""></button>'}).join('')+'<button class="wk-more" data-wkpick="mv2alb">Все фото…</button></div>':'')+'<small>Обведи пальцем игрушку или себя, и герой оживёт на сцене.</small></div>':'')};
