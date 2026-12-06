/* ---------- Джинн 2.0: контекст портала, разговор голосом, кабинет родителей ---------- */
var GT={on:0,st:'',miss:0,rec:null,pcm:null},GNP={list:null,load:0,msg:'',v:'',m:''};
const GN_LIMIT=40;
function gnCtx(){var L=[];try{var T=tasksAll(),dn=[],lf=[];T.forEach(function(x,i){(S.tasks[today+i]?dn:lf).push(String(x[1]).replace(/«|»/g,'').slice(0,60))});if(T.length)L.push('Дела на сегодня: сделано '+dn.length+' из '+T.length+(lf.length?'; осталось: '+lf.slice(0,3).join('; '):''))}catch(e){}
 try{L.push('Аплодисментов (звёзд) всего: '+S.stars+', дней подряд: '+streak())}catch(e){}
 try{var W=(GL.list||[]).slice(0,4).map(function(g){return (g.kind==='movie'?'мультик':'рисунок')+' «'+String(g.title||'без названия').slice(0,30)+'»'});if(W.length)L.push('Последние работы: '+W.join(', '))}catch(e){}
 try{var G=(S.games||[]).slice(-3).map(function(g){return '«'+String(g.n||'').slice(0,30)+'»'});if(G.length)L.push('Её игры в Студии игродела: '+G.join(', '))}catch(e){}
 try{var K=window.LZ_KINO||[],lk=Object.keys((S.kino&&S.kino.like)||{}).filter(function(k){return S.kino.like[k]===1}).slice(-3).map(function(id){var v=K.find(function(x){return x[0]===id});return v?'«'+v[1]+'»':''}).filter(Boolean);if(lk.length)L.push('В Кинозале понравилось: '+lk.join(', '))}catch(e){}
 try{var P=Object.keys((S.trv&&S.trv.p)||{}).length;if(P)L.push('На карте путешествий отмечено мест: '+P)}catch(e){}
 try{if(typeof view!=='undefined'&&view!=='genie')L.push('Сейчас открыт раздел: '+view)}catch(e){}
 return L.join('\n')}
async function genieAsk(q){q=String(q||'').trim().slice(0,400);if(!q||GN.busy)return;if(gToday()>=GN_LIMIT){S.genie.push({who:'a',t:'На сегодня мои волшебные силы закончились! Приходи завтра, а пока порисуй в Студии 🎨',d:today});render();return ''}
 GN.busy=1;GN.draft='';S.genie.push({who:'q',t:q,d:today});const ans={who:'a',t:'',d:today};S.genie.push(ans);render();
 const hist=S.genie.filter(x=>x.d===today).slice(-13,-1).map(x=>({role:x.who==='q'?'user':'assistant',content:x.t})).filter(m=>m.content);
 try{let text='';
  if(ONLINE){const r=await gs('ask',q,JSON.stringify(hist.slice(0,-1)),gnCtx());text=r&&r.text||'';if(r&&r.need)text='Джинн ещё спит в лампе. Попроси папу разбудить его в кабинете родителей ✨'}
  else if(GN.cap){const r=await GN.cap([{role:'user',content:GENIE_SYS+'\n\nВопрос Лизы: '+hist.map(m=>(m.role==='user'?'Лиза: ':'Джинн: ')+m.content).join('\n')}],{modelTier:'quick',cache:false});text=r.text}
  else text='Джинн появляется только в настоящем портале. Скоро он проснётся! ✨';
  ans.t=text||'Хм, я задумался. Спроси ещё раз?';GN.busy=0;save();addStar(1,'genie');render();if(!GT.on)genieSay(ans.t);return ans.t}
 catch(e){GN.busy=0;ans.t=e&&e.code==='rate_limited'?'Джинн устал, давай чуть позже?':'Лампа мигнула, и ответ потерялся. Попробуй ещё раз.';save();render();return ans.t}}
/* сказать и дождаться конца речи */
const gnSleep=ms=>new Promise(r=>setTimeout(r,ms));
const gnBusy=()=>{try{return speechSynthesis.speaking||(TA&&!TA.paused&&!TA.ended)}catch(e){return false}};
function gnSayWait(t){gTalk(t);if(!S.voice.on)return gnSleep(500);try{speak(t,{kind:'genie'})}catch(e){}const q=TQ;
 const play=(async()=>{await q;await gnSleep(300);while(GT.on&&gnBusy())await gnSleep(250)})();
 const stop=(async()=>{while(GT.on)await gnSleep(300)})();
 return Promise.race([play,stop,gnSleep(Math.min(60000,5000+t.length*120))]).then(()=>gnSleep(250))}
/* распознать одну фразу: встроенное распознавание браузера, иначе запись → сервер */
function gnListen(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;return SR?gnListenSR(SR):gnListenPCM()}
function gnListenSR(SR){return new Promise(res=>{let fin='',last='',ok=0;try{const r=new SR();GT.rec=r;r.lang='ru-RU';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal)fin=t}last=t;gtHint(t||'Слушаю…')};
 r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){GT.deny=1}};
 r.onend=()=>{GT.rec=null;if(!ok){ok=1;res((fin||last).trim())}};r.start()}catch(e){res('')}})}
async function gnListenPCM(){let st=null,ctx=null,pr=null;try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){GT.deny=1;return ''}
 try{ctx=new (window.AudioContext||window.webkitAudioContext)();const src=ctx.createMediaStreamSource(st);pr=ctx.createScriptProcessor(4096,1,1);const buf=[];let spoke=0,quiet=0;const t0=Date.now(),sr=ctx.sampleRate;
  const txt=await new Promise(res=>{GT.pcm=()=>res(null);pr.onaudioprocess=e=>{const d=e.inputBuffer.getChannelData(0);let s=0;for(let i=0;i<d.length;i++)s+=d[i]*d[i];const rms=Math.sqrt(s/d.length);buf.push(new Float32Array(d));
    if(rms>0.02){spoke=1;quiet=0}else if(spoke)quiet+=d.length/sr;
    const el=(Date.now()-t0)/1000;if((spoke&&quiet>1.3)||el>12||(!spoke&&el>7))res(spoke?buf:null)};src.connect(pr);pr.connect(ctx.destination)});
  pr.disconnect();st.getTracks().forEach(t=>t.stop());ctx.close();GT.pcm=null;if(!txt)return '';
  const n=txt.reduce((a,b)=>a+b.length,0),all=new Float32Array(n);let o=0;txt.forEach(b=>{all.set(b,o);o+=b.length});
  const ratio=sr/16000,m=Math.floor(n/ratio),pcm=new Int16Array(m);for(let i=0;i<m;i++){const v=Math.max(-1,Math.min(1,all[Math.floor(i*ratio)]));pcm[i]=v<0?v*0x8000:v*0x7fff}
  const by=new Uint8Array(pcm.buffer);let bin='';for(let i=0;i<by.length;i+=8192)bin+=String.fromCharCode.apply(null,by.subarray(i,i+8192));
  gtSet('think','Разбираю, что ты сказала…');const r=await gs('stt',btoa(bin),16000);if(r&&(r.need||r.off))GT.nostt=1;return (r&&r.text||'').trim()}
 catch(e){try{st&&st.getTracks().forEach(t=>t.stop());ctx&&ctx.close()}catch(_){}return ''}}
function gtHint(t){const h=document.getElementById('gthint');if(h)h.textContent=t}
function gtSet(st,h){GT.st=st;const p=document.getElementById('gtalkp');if(p){p.className='gt-p gt-'+st}gtHint(h)}
async function gtLoop(){if(!ONLINE&&!GN.cap){toast2('Разговор голосом работает в настоящем портале');return}GT.on=1;GT.miss=0;GT.deny=0;GT.nostt=0;render();
 await gnSayWait(rndOf(['Я слушаю! Говори, когда загорится микрофон.','Давай поболтаем! Спрашивай что хочешь.','Привет-привет! О чём поговорим?']));
 while(GT.on){gtSet('listen','Слушаю… говори!');const q=await gnListen();if(!GT.on)break;
  if(GT.deny){GT.on=0;toast2('Разреши микрофон в браузере, и попробуем снова');break}
  if(GT.nostt){GT.on=0;toast2('Разговор голосом на этом устройстве пока не включён. Попроси папу');break}
  if(!q){GT.miss++;if(GT.miss>=2){await gnSayWait('Я тут, в лампе. Позови меня, когда захочешь поболтать!');GT.on=0;break}gtSet('speak','');await gnSayWait('Не расслышал. Скажи ещё раз?');continue}
  GT.miss=0;gtSet('think','Думаю…');const a=await genieAsk(q);if(!GT.on)break;if(!a)break;gtSet('speak','');await gnSayWait(a)}
 GT.on=0;GT.st='';try{GT.rec&&GT.rec.abort()}catch(e){}if(GT.pcm)GT.pcm();render()}
function gtStop(){GT.on=0;try{GT.rec&&GT.rec.abort()}catch(e){}if(GT.pcm)GT.pcm();try{ttsStop()}catch(e){}render()}
function genieView(){const msgs=S.genie.filter(x=>x.d===today);const left=Math.max(0,GN_LIMIT-gToday());
 return shell(`${topbar()}<div class="genie"><section class="ghero"><div class="glamp">${GENIE_FULL}</div><div><span class="kick">Джинн из лампы</span><h2>Спроси меня о чём угодно</h2><p>Спрашивай что хочешь: почему, как, сколько, что значит. Можно просто поболтать голосом! А с домашкой помогу подсказкой, ведь ты и сама справишься 😉</p><small>Осталось вопросов сегодня: ${left}</small></div></section>
 ${GT.on?`<div class="gt-p gt-${GT.st||'listen'}" id="gtalkp"><div class="gt-face">${GFACE(64)}</div><div class="gt-w"><b>Разговор с Джинном</b><span id="gthint">${GT.st==='think'?'Думаю…':GT.st==='speak'?'':'Слушаю… говори!'}</span></div><button class="gt-stop" data-gtstop>Хватит</button></div>`:`<button class="gt-go" data-gtgo><span>🎙️</span><b>Поговорить голосом</b><small>Я буду слушать и отвечать вслух</small></button>`}
 <div class="gchat" id="gchat">${msgs.length?msgs.map((m,i)=>`${m.who==='a'?`<div class="ga">${GFACE(34)}</div>`:''}<div class="gmsg2 ${m.who} ${i===msgs.length-1&&m.who==='a'?'last':''}">${m.t?esc(m.t):'<span class="dots"><i></i><i></i><i></i></span>'}${m.who==='a'&&m.t?`<button class="gs" data-gsay="${i}" aria-label="Послушать">🔊</button>`:''}</div>`).join(''):`<p class="hint" style="text-align:center">Задай первый вопрос, выбери подсказку или поговори со мной голосом</p>`}</div>
 <div class="gsug">${GENIE_ASK.map(q=>`<button data-gask="${esc(q)}">${esc(q)}</button>`).join('')}</div>
 <form id="gform" class="gform"><input id="gq" autocomplete="off" maxlength="400" placeholder="Напиши вопрос джинну…" aria-label="Вопрос джинну">${GN.dic&&!GN.sr?`<button type="button" class="gmic ${GN.listening?'on':''}" id="gmic" data-gmic aria-label="Сказать голосом">🎤</button>`:''}<button class="act b" type="submit" ${GN.busy?'disabled':''}>Спросить</button></form>${GN.sr&&!GT.on?`<button type="button" class="gvoice ${GN.listening?'on':''}" data-gmic><span class="gvi">🎤</span><span id="gmhint">${GN.listening?'Слушаю… говори!':'Нажми и спроси голосом'}</span></button>`:''}
 </div>`,'genie')}
/* кабинет родителей: что Джинн знает о Лизе */
function gnPc(){return window.P_PCODE||window.P_CODE}
function gnLoad(){if(!ONLINE||GNP.load)return;GNP.load=1;gsAs(gnPc(),'genieMemo').then(r=>{GNP.list=r.list||[];GNP.v=r.voice;GNP.m=r.model;GNP.vs=r.voices||[];GNP.key=r.key;GNP.tts=r.tts;GNP.load=0;if(view==='parent')render()}).catch(e=>{GNP.load=0;GNP.list=GNP.list||[];GNP.msg=/Неизвестная функция/.test(e&&e.message||e)?'Нужно установить новый server.js (Джинн 2.0)':'Не получилось загрузить';if(view==='parent')render()})}
const GN_MODELS=[['claude-opus-5-5','Самый умный (Opus)'],['claude-sonnet-5-5','Умный и быстрый (Sonnet)'],['claude-haiku-5-5','Простой и дешёвый (Haiku)']];
function gnParent(){if(!ONLINE)return '';if(GNP.list===null&&!GNP.msg)gnLoad();const L=GNP.list||[],par=L.filter(x=>x.who!=='Джинн').slice().reverse(),gen=L.filter(x=>x.who==='Джинн').slice().reverse();
 const row=x=>`<div class="gnp-r"><span>${esc(x.t)}</span><small>${esc(x.d)}${x.who!=='Джинн'?' · '+esc(x.who):''}</small><button class="chip" data-gnpdel="${x.row}">Убрать</button></div>`;
 return `<section class="gnp"><div class="gnp-h">${GFACE(44)}<div><h3>Джинн: что он знает о Лизе</h3><p class="pv2-n">Напишите, что сейчас важно: что учите, что любит, что получается и что трудно. Джинн учитывает это в разговоре. Чаты Лизы с подружками он не видит.</p></div></div>${GNP.msg?`<p class="gnp-m">${esc(GNP.msg)}</p>`:''}
 <form id="gnpform" class="gnp-f"><input id="gnpt" maxlength="300" placeholder="Например: сейчас учим таблицу умножения на 2; обожает котов"><button class="act b" type="submit">Добавить</button></form>
 <div class="gnp-g"><div><h4>От родителей</h4>${par.length?par.map(row).join(''):'<p class="pv2-n">Пока пусто.</p>'}</div><div><h4>Джинн запомнил сам</h4>${gen.length?gen.slice(0,20).map(row).join(''):'<p class="pv2-n">Пока пусто. Джинн будет записывать сюда интересы и успехи Лизы из разговоров.</p>'}</div></div>
 ${GNP.m?`<div class="gnp-s"><div><h4>Голос Джинна</h4><div class="gnp-ch">${(GNP.vs||[]).map(v=>`<button class="${v===GNP.v?'on':''}" data-gnpv="${v}">${v===GNP.v?'✓ ':''}${v}</button>`).join('')}</div><p class="pv2-n">Нажмите имя, чтобы послушать и выбрать.${GNP.tts?'':' Озвучка не включена: нет ключа GOOGLE_TTS_KEY.'}</p></div>
 <div><h4>Ум Джинна</h4><div class="gnp-ch">${GN_MODELS.map(m=>`<button class="${m[0]===GNP.m?'on':''}" data-gnpm="${m[0]}">${m[0]===GNP.m?'✓ ':''}${m[1]}</button>`).join('')}</div>${GNP.key?'':'<p class="gnp-m">Нет ключа ANTHROPIC_API_KEY: Джинн спит.</p>'}</div></div>`:''}</section>`}
function gnClick(d){
 if(d.gtgo!==undefined){gtLoop();return true}
 if(d.gtstop!==undefined){gtStop();return true}
 if(view!=='parent')return false;
 if(d.gnpdel){gsAs(gnPc(),'genieNoteDel',+d.gnpdel).then(()=>{GNP.list=(GNP.list||[]).filter(x=>x.row!==+d.gnpdel);render()}).catch(()=>{});return true}
 if(d.gnpv){const v=d.gnpv;speak('Привет, Лиза! Я Джинн из лампы. Загадаю тебе загадку?',{kind:'g:'+v});gsAs(gnPc(),'genieSet','voice',v).then(()=>{GNP.v=v;try{Object.keys(TTSC).forEach(k=>{if(k.indexOf('genie|')===0)delete TTSC[k]})}catch(e){}render()}).catch(()=>{});return true}
 if(d.gnpm){const m=d.gnpm;gsAs(gnPc(),'genieSet','model',m).then(()=>{GNP.m=m;render()}).catch(()=>{});return true}
 return false}
(function(){var _x=x2Click;x2Click=function(d){return gnClick(d)||_x(d)}})();
document.addEventListener('submit',function(e){if(e.target&&e.target.id==='gnpform'){e.preventDefault();e.stopImmediatePropagation();const i=document.getElementById('gnpt'),t=(i&&i.value||'').trim();if(!t)return;GNP.msg='Сохраняю…';render();gsAs(gnPc(),'genieNote',t).then(()=>{GNP.msg='';GNP.list=null;gnLoad();render()}).catch(()=>{GNP.msg='Не получилось сохранить';render()})}},true);
