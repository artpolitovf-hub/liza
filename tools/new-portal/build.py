import re,sys
src=open(sys.argv[1],encoding='utf-8').read()
css=open('new.css',encoding='utf-8').read()
js=open('thumbs.js',encoding='utf-8').read()+open('new.js',encoding='utf-8').read()
hr=open('home_ret.js',encoding='utf-8').read()
def rep(s,a,b,cnt=1):
    n=s.count(a)
    assert n==cnt,(a[:60],n)
    return s.replace(a,b)
s=src
s=rep(s,'<title>Портал Лизы</title><link rel="icon" href="favicon.svg"','<title>Портал Лизы</title><link rel="icon" href="../favicon.svg"')
s=rep(s,'<link rel="icon" href="favicon.ico"','<link rel="icon" href="../favicon.ico"')
s=rep(s,'<link rel="apple-touch-icon" href="apple-touch-icon.png"','<link rel="apple-touch-icon" href="../apple-touch-icon.png"')
s=rep(s,'<meta name="theme-color" content="#f4f3ef">','<meta name="theme-color" content="#f7f3ee">')
s=rep(s,'<meta name="theme-color" content="#ff2e6e">','')
s=s.replace('family=Unbounded:wght@600;700;800','family=Unbounded:wght@500;600;700;800',1)
i=s.index('</style>');s=s[:i]+css+s[i:]
# shell
m=re.search(r'function shell\(inner,cur\)\{\n.*?\n.*?</main></div>`\}\n',s)
assert m; s=s[:m.start()]+js+s[m.end():]
# topbar -> пусто (шапка уже в каркасе)
m=re.search(r'function topbar\(\)\{.*?\n return `<div class="top">.*?</div>`\}\n',s)
assert m; s=s[:m.start()]+"function topbar(){return ''}\n"+s[m.end():]
# главная
m=re.search(r' return shell\(`\$\{topbar\(\)\}<div class="home2">.*?\n.*?\'home\'\)\}\n',s)
assert m; s=s[:m.start()]+hr+s[m.end():]
s=rep(s,"view==='home'?homeView():","view==='home'?homeView():GROUPS[view]?groupView(view):")
s=rep(s,"if(view==='studio')render()","if(view==='studio'||view==='works'||view==='home')render()",3)
s=rep(s,"if(view==='album')render()","if(view==='album'||view==='works'||view==='home')render()",2)
s=rep(s," if(d.go){if(d.go!=='secret')",
 " if(d.ws!==undefined){if(!S.done['ws:'+today]){addStar(5,'ws:'+today);sfx.great();confetti()}render();return}\n"
 " if(d.soon){toast2('«'+d.soon+'» скоро откроется');return}\n"
 " if(d.wopen){const p=d.wopen.indexOf(':'),w=d.wopen.slice(0,p),id=d.wopen.slice(p+1);if(w==='album'){view='album';AL.mode='grid';alClick({alopen:id})}else{view='studio';MV.tab='gal';galClick({glopen:id})}scrollTo(0,0);return}\n"
 " if(d.go&&d.tab){MV.tab=d.tab;MV.play=0;mMusicStop()}\n"
 " if(d.go){if(d.go!=='secret')")
s=rep(s,"if(d.go==='pin')gateNew();view=d.go;render();return}","if(d.go==='pin')gateNew();view=d.go;render();scrollTo(0,0);return}")
s=rep(s,"if(d.go==='pin')gateNew();view=d.go;","if(d.go==='pin'){gateNew();LG.forget()}view=d.go;")
open(sys.argv[2],'w',encoding='utf-8').write(s)
print('ok',len(s))
s=open(sys.argv[2],encoding='utf-8').read()
s=s.replace('<div class="logo"><i></i><span style="margin-left:14px">liza</span></div>','<div class="logo lgx">${LOGO2}<span>Портал Лизы</span></div>')
s=s.replace('<div class="logo"><i></i><span style="margin-left:14px">liza · родители</span></div>','<div class="logo lgx">${LOGO2}<span>Портал Лизы · родителям</span></div>')
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
js2=open('new2.js',encoding='utf-8').read()+'\n'+open('arcade.js',encoding='utf-8').read()+'\n'+open('duel.js',encoding='utf-8').read()+'\n'+open('circle.js',encoding='utf-8').read()+'\n'+open('live.js',encoding='utf-8').read()+'\n'+open('week.js',encoding='utf-8').read()+'\n'+open('day2.js',encoding='utf-8').read()
s=rep(s,"const plural=(n,a,b,c)=>",js2+"\nconst plural=(n,a,b,c)=>")
s=rep(s,"view==='home'?homeView():GROUPS[view]?groupView(view):","view==='home'?homeView():GROUPS[view]?groupView(view):XV[view]?XV[view]():")
s=rep(s,"const b=e.target.closest('button');if(!b)return;const d=b.dataset;","const b=e.target.closest('button');if(!b)return;const d=b.dataset;\n if(x2Click(d))return;")
s=rep(s,"function render(){\n clearInterval(timer);","function render(){\n clearInterval(timer);if(view!=='sing'&&SG.mic)sgStop();if(view!=='read'&&RS.line>=0){RS.line=-1;try{speechSynthesis.cancel()}catch(e){}}")
s=rep(s,"<script>window.LIZA_API=","<script src=\"news.js\"></script><script src=\"kino.js\"></script><script>window.LIZA_API=")
open(sys.argv[2],'w',encoding='utf-8').write(s)
import urllib.parse,json as _j
s=open(sys.argv[2],encoding='utf-8').read()
thb=_j.loads(open('thumbs.js',encoding='utf-8').read()[len('var THB='):].rstrip().rstrip(';'))
nj=open('new.js',encoding='utf-8').read()
for k in ('math','rus','sport','world'):
    m=re.search(r"THB\."+k+r"='(.*?)';",nj); thb[k]=m.group(1)
def uri(k): return 'url("data:image/svg+xml,'+urllib.parse.quote(thb[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ',1))+'")'
stk='.rzh{--stk:%s}.sch-h{--stk:%s}.alh{--stk:%s}\n'%(uri('riddles'),uri('lessons'),uri('photo'))
i=s.index('</style>');s=s[:i]+stk+s[i:]
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
s=rep(s,"x.fillText(AL.cl.txt,W/2,H-bot/2-10)}}","x.fillText(AL.cl.txt,W/2,H-bot/2-10)}alStk(x,W,H)}")
s=rep(s,'<h4>Надпись</h4><input id="altxt"','${alStkUI()}<h4>Надпись</h4><input id="altxt"')
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
def cut(s,k,end):
    i=s.index(k);j=s.index(end,i+len(k));return s[:i]+s[j+len(end):],i
s,i1=cut(s,'const GHEAD=`','`;')
s,i2=cut(s,'const GFACE=(sz=52)=>`','`;')
s,i3=cut(s,'const GENIE_FULL=`','`;')
gj=open('genie.js',encoding='utf-8').read()
s=s[:i1]+gj+s[i1:]
s=rep(s,"function genieSay(t){","function genieSay(t){gTalk(t);")
gc=open('genie.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+gc+s[i:]
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
i=s.index('function guideLine(){');j=s.index('Вперёд!`}',i)+len('Вперёд!`}')+1
s=s[:i]+r'''function guideLine(){const sl=schoolLine();if(sl)return sl;const T5=tasksAll(),left=T5.filter((x,i)=>!S.tasks[today+i]);const dayDone=S.done['day:'+today];const n=left.length;
 if(!n)return 'Все дела на сегодня сделаны, ты умница! Можно порисовать, посмотреть мультик или спросить меня о чём угодно.';
 if(!dayDone)return n>1?`Давай сначала порычим, как тигрята: пять минут звука «Р». А потом ещё ${n-1} ${plural(n-1,'дело','дела','дел')} по урокам. Я рядом!`:'Давай порычим, как тигрята: пять минут звука «Р», и на сегодня всё!';
 return `Разминка готова, р-р-р! Осталось ${n} ${plural(n,'дело','дела','дел')}. Первое: «${left[0][1].replace(/«|»/g,'').replace(/^Фоксфорд,?\s*/,'').slice(0,50)}». Справимся вместе?`}
'''+s[j:]
s=rep(s,"if(st==='live')return `Сейчас идёт ${n.subj.toLowerCase()} — беги на урок!`;","if(st==='live')return `Сейчас урок: ${n.subj.toLowerCase()}. Беги скорее, тебя ждут!`;")
s=rep(s,"— ${n.subj.toLowerCase()}. Я тихонько напомню за 10 минут.`","будет ${n.subj.toLowerCase()}. Я напомню за 10 минут, не переживай.`")
s=re.sub(r"<p>Почему, как, сколько, что значит\. Джинн объяснит просто и подскажет, но домашку за тебя не сделает [^<]*</p>","<p>Спрашивай что хочешь: почему, как, сколько, что значит. Я объясню просто, а с домашкой помогу подсказкой, ведь ты и сама справишься 😉</p>",s,count=1)
s=rep(s,"<span class=\"kick\">Джинн из лампы</span><h2>Спроси о чём угодно</h2>","<span class=\"kick\">Джинн из лампы</span><h2>Спроси меня о чём угодно</h2>")
s=rep(s,"speak('Привет, Лиза! Добро пожаловать на сцену!',{rate:.95})","speak('Ура, получилось! Дверь открыта!',{rate:.95})")
lgc=open('gate2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+lgc+s[i:]
s=rep(s,"const plural=(n,a,b,c)=>",open('gate2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,"function pinView(){","function pinView(){return LG.view();")
s=rep(s,"if(view==='train')bindTrain();","if(view==='train')bindTrain();\n if(view==='pin')LG.bind();else LG.stop();")
dcs=open('draw2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+dcs+s[i:]
s=rep(s,"const plural=(n,a,b,c)=>",open('draw2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,"if(MV.tab==='mult')return shell(`${STABS()}${multView()}`,'studio');","if(MV.tab==='mult')return shell(`${STABS()}${multView()}`,'studio');return shell(`${STABS()}${drawView2()}`,'studio');")
s=rep(s,"else if(MV.tab==='draw')bindStudio()}","else if(MV.tab==='draw'){bindStudio();bindDraw2()}else bindDraw2()}")
gcs=open('games2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+gcs+s[i:]
s=rep(s,"const plural=(n,a,b,c)=>",open('games2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,"if(MV.tab==='games')return shell(`${STABS()}${gmView()}`,'studio');","if(MV.tab==='games')return shell(`${WKS.gp?wkGuestView():LV.mk?lvMkWrap(gmView2()):STABS()+lvMkLaunch()+gmView2()}`,'studio');")
s=rep(s,"if(it.bad){GM.life--;sfx.no();GM.flash=.3}else{GM.score++;sfx.tap&&sfx.tap();GM.pop={x:it.x,y:it.y,t:.5}}const a=document.getElementById('gsc'),l=document.getElementById('glf');if(a)a.textContent=GM.score;if(l)l.textContent='❤️'.repeat(Math.max(0,GM.life));","gmRule(it.bad?'bad':'good',it.x,it.y);")
s=rep(s,"if(o.bad){GM.life--;sfx.no();GM.flash=.3}else{GM.score++;sfx.tap&&sfx.tap();GM.pop={x:o.x,y:oy,t:.5}}const a=document.getElementById('gsc'),l=document.getElementById('glf');if(a)a.textContent=GM.score;if(l)l.textContent='❤️'.repeat(Math.max(0,GM.life));","gmRule(o.bad?'bad':'good',o.x,oy);")
s=rep(s,"if(GM.play){GM.t+=dt;if(GM.keys)","if(GM.play&&!GM.pz){GM.t+=dt;if(GM.keys)")
s=rep(s,"if(GM.play){GM.t+=dt;const sp=","if(GM.play&&!GM.pz){GM.t+=dt;const sp=")
s=rep(s,"x.fillText(c.hero,","gmHeroDraw(x,c,",3)
mcs=open('mult2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+mcs+s[i:]
s=rep(s,"const plural=(n,a,b,c)=>",open('mult2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,'<div class="mult">','<div class="mult mv2">')
s=rep(s,'<div class="mwrap"><div class="mstage">','<div class="mwrap mv2w"><nav class="mv2-rail">${mv2Rail(P)}</nav><div class="mstage">')
s=rep(s,"""<div class="mtabs">${[['bg','Фон'],['draw','Рисовать'],['hero','Герои'],['move','Движение'],['say','Слова']].map(([k,n])=>`<button class="${P===k?'on':''}" data-mpanel="${k}">${n}</button>`).join('')}</div>""","${mv2Head(P)}")
s=rep(s,"""data-mdelsc>🗑 Убрать сцену</button>`:''}</div></div>""","""data-mdelsc>🗑 Убрать сцену</button>`:''}</div>${mv2Tracks()}${mv2Secret()}</div>""")
s=rep(s,"mBg(x,sc.bg,opt.bgt!=null?opt.bgt:t);","mv2Bg(x,sc,opt.bgt!=null?opt.bgt:t);")
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
tcs=open('travel.css',encoding='utf-8').read()+open('travel2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+tcs+s[i:]
s=rep(s,"const plural=(n,a,b,c)=>",open('travel.js',encoding='utf-8').read()+open('travel2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s," if(x2Click(d))return;"," if(x2Click(d))return;\n if(trvClick(d))return;")
s=rep(s,"if(view==='train')bindTrain();","if(view==='train')bindTrain();\n if(view==='travel')trvBind();")
acs=open('arcade.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+acs+s[i:]
pcs=open('parent2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+pcs+s[i:]
s=rep(s,"const plural=(n,a,b,c)=>",open('parent2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,'<div class="pgrid"><div class="card2"><h3>Неделя</h3>','${pv2Top()}<div class="pgrid"><div class="card2"><h3>Неделя</h3>')
s=rep(s,"S.kino.seen[d.kv]=1;","S.kino.seen[d.kv]=1;S.kino.hist=(S.kino.hist||[]).filter(function(h){return h[0]!==d.kv}).concat([[d.kv,Date.now()]]).slice(-60);")
s=rep(s,"const plural=(n,a,b,c)=>",open('share2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,"if(view==='pin')LG.bind();else LG.stop();","if(view==='pin')LG.bind();else LG.stop();\n if(view!=='pin'&&view!=='loading'&&view!=='setup')shrCheck();")
s=rep(s,"</head>",'<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#ff2e6e">\n</head>')
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
dcs=open('duel.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+dcs+s[i:]
s=rep(s,"if(view==='pin')LG.bind();else LG.stop();","if(view==='pin')LG.bind();else LG.stop();\n if(view==='duel')duBind();else duStop();")
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
s=rep(s,"window.P_PCODE=pc;PG.msg='';view='parent';render()","window.P_PCODE=pc;PG.msg='';LG.adult(1);view='pin';render()",2)
open(sys.argv[2],'w',encoding='utf-8').write(s)
s=open(sys.argv[2],encoding='utf-8').read()
s=rep(s,"if(view==='duel')duBind();else duStop();","if(view==='duel')duBind();else duStop();\n if(view==='duel'||view==='circle'||view==='friend')crBind();\n if(view==='live')lvBind();else if(LV.id&&!(LV.mk&&view==='studio'))lvLeave();\n if(LV.mk&&view==='studio')lvMkBind();")
s=rep(s,"function bootLoad(){return gs('boot')","function bootLoad(){if(window.P_USER&&P_USER.role!=='child'&&localStorage.getItem('lzmember')==='1')return frBoot(P_USER);return gs('boot')")
s=rep(s,"function shell(inner,cur){","function shell(inner,cur){if(window.FRM)return frShell(inner,cur);")
crs=open('circle.css',encoding='utf-8').read()+open('live.css',encoding='utf-8').read()+open('week.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+crs+s[i:]
# альбом в кабинете родителя: заголовок «Фото Лизы»
s=rep(s,'<span class="kick">Фотоальбом</span><h2>Мои фото и видео</h2>','<span class="kick">Фотоальбом</span><h2>${window.FRM?\'Фото Лизы\':\'Мои фото и видео\'}</h2>${window.FRM?\'<p class="cr-mute">Нажми «+ Фото и видео» — Лиза увидит их в своём альбоме и сможет рисовать на них, делать коллажи и мультики.</p>\':\'\'}')
# Джинн 2.0: контекст портала, разговор голосом, память в кабинете родителей (genie2.js/css, gt-/gnp-)
s=rep(s,"async function genieAsk(q){","async function genieAskOld(q){")
s=rep(s,"function genieView(){","function genieViewOld(){")
s=rep(s,"const plural=(n,a,b,c)=>",open('genie2.js',encoding='utf-8').read()+"\nconst plural=(n,a,b,c)=>")
s=rep(s,"${pv2Top()}","${pv2Top()}${gnParent()}")
g2c=open('genie2.css',encoding='utf-8').read()
i=s.index('</style>');s=s[:i]+g2c+s[i:]
# кабинет взрослого/подружки на устройстве Лизы не пишет в её localStorage
s=rep(s,"const save=()=>{try{localStorage.setItem('liza',JSON.stringify(S))}","const save=()=>{try{localStorage.setItem(window.FRM?'liza-member':'liza',JSON.stringify(S))}")
# индикатор сохранения на сервере
s=rep(s,"gs('saveState',JSON.stringify(S)).catch(()=>{})","gs('saveState',JSON.stringify(S)).then(()=>{window.LZ_SAVED=Date.now();window.LZ_SERR='';var e=document.getElementById('lzsync');if(e)e.outerHTML=lzSync()}).catch(e=>{window.LZ_SERR=String(e&&e.message||e)})")
open(sys.argv[2],'w',encoding='utf-8').write(s)
