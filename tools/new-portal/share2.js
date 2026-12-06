/* ---------- фото с телефона: «Поделиться» → альбом ---------- */
var SHR={done:0,files:[]};
function shrCheck(){if(window.FRM&&wkRole(FR.name)!=='parent')return;if(SHR.done||!/[?&]share=/.test(location.search)||!window.caches)return;SHR.done=1;
 caches.open('liza-share').then(function(c){return c.keys().then(function(ks){return Promise.all(ks.map(function(k){return c.match(k).then(function(r){return r.blob().then(function(b){return {k:k,f:new File([b],decodeURIComponent(r.headers.get('x-name')||'photo'),{type:b.type})}})})}))})}).then(function(L){
  try{history.replaceState(null,'',location.pathname)}catch(e){}if(!L.length)return;SHR.files=L;shrShow()}).catch(function(){})}
function shrAlbums(){var s={};(AL.list||[]).forEach(function(x){if(x.album)s[x.album]=1});['Дом','Прогулки','Школа','Творчество','Путешествия','Друзья'].forEach(function(a){s[a]=s[a]||1});return Object.keys(s)}
function shrShow(){var m=document.getElementById('shrm');if(m)m.remove();m=document.createElement('div');m.id='shrm';m.className='mv2-mod';var L=SHR.files,urls=L.map(function(x){return URL.createObjectURL(x.f)});
 m.innerHTML='<div class="mv2-mb2 shr"><h3>С телефона пришло: '+L.length+' '+plural(L.length,'файл','файла','файлов')+'</h3><div class="shr-th">'+L.map(function(x,i){return x.f.type.indexOf('video')===0?'<video src="'+urls[i]+'" muted></video>':'<img src="'+urls[i]+'" alt="">'}).join('')+'</div><p>В какой альбом положить?</p><div class="shr-al">'+shrAlbums().map(function(a){return '<button data-shral="'+esc(a)+'">'+esc(a)+'</button>'}).join('')+'<button data-shral="">Без альбома</button></div><div class="mv2-row"><input id="shrnew" maxlength="30" placeholder="Новый альбом"><button class="chip pri" id="shrnewb">Создать и положить</button></div><button class="chip" id="shrx">Потом</button></div>';
 document.body.appendChild(m);
 var go=function(al){m.remove();AL.f=al||'all';view='album';render();var files=L.map(function(x){return x.f});Promise.resolve(alUpload(files)).then(function(){caches.open('liza-share').then(function(c){L.forEach(function(x){c.delete(x.k)})});try{toast2('Готово! Фото в альбоме'+(al?' «'+al+'»':''))}catch(e){}})};
 m.querySelectorAll('[data-shral]').forEach(function(b){b.onclick=function(){go(b.dataset.shral)}});
 m.querySelector('#shrnewb').onclick=function(){var v=(m.querySelector('#shrnew').value||'').trim();if(v)go(v)};
 m.querySelector('#shrx').onclick=function(){m.remove()}}
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(function(){})}catch(e){}}
