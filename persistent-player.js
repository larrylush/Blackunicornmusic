(()=>{const pages=new Set(['index.html','catalogue.html','merch.html','artists.html','Profile.html','BlackUnicornAudio.html','BUATerms.html','contact.html','legal.html','sitemap.html','support.html','studio-stories.html','studio-story-ego-the-killer-ingredient.html']);const root=new URL('.',location.href);const standalone=document.documentElement.hasAttribute('data-bu-radio');if(!standalone&&window.parent!==window&&window.parent.BUPlayer){window.BUPlayer=window.parent.BUPlayer;document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(e.defaultPrevented||!a||a.hasAttribute('data-analytics-preferences')||a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const u=new URL(a.href);if(u.origin===root.origin&&pages.has(u.pathname.split('/').pop())&&!a.closest('#features06-7-grid')){e.preventDefault();window.parent.BUPlayer.navigate(u.href)}},true);return}
const canonical=document.querySelector('link[rel="canonical"]');const initialCanonical=canonical?.href;const initial=location.href;const panel=document.createElement('aside');panel.id='bu-global-player';panel.hidden=true;panel.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:2147483640;background:#121212;color:white;width:100vw!important;max-width:100vw!important;min-width:0!important;margin:0!important;box-sizing:border-box;padding:0;box-shadow:none;font:14px system-ui';panel.style.setProperty('background','#121212','important');panel.innerHTML='<div id="bu-player-controls" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;padding:16px 16px"><a id="bu-buy" target="_blank" rel="noopener" style="color:white">Buy release</a><button id="bu-shuffle">Shuffle</button><button id="bu-tracks">Tracks</button><button id="bu-minimise" aria-label="Minimise player" aria-expanded="true">−</button><button id="bu-stop" aria-label="Close player">×</button></div><div id="bu-player-body" style="display:flex;align-items:stretch;width:100%;overflow:hidden;background:#121212"><canvas id="bu-left" aria-hidden="true" style="flex:1;min-width:0;width:0;height:120px!important;max-height:120px!important;min-height:120px!important;align-self:flex-start;display:block;background:#121212!important"></canvas><div id="bu-frame" style="width:min(700px,100%);flex:0 0 auto;max-width:100%;display:block;position:relative;min-height:120px;background:#333"></div><canvas id="bu-right" aria-hidden="true" style="flex:1;min-width:0;width:0;height:120px!important;max-height:120px!important;min-height:120px!important;align-self:flex-start;display:block;background:#121212!important"></canvas></div>';document.documentElement.append(panel);const mobileStyle=document.createElement('style');mobileStyle.textContent='@media(max-width:767px){#bu-global-player #bu-playing{display:none!important}#bu-global-player #bu-player-controls{justify-content:center;flex-wrap:wrap!important;gap:6px!important;padding:12px 10px!important}#bu-global-player #bu-player-controls button{padding:5px 9px!important}#bu-global-player #bu-buy{white-space:nowrap;font-size:13px}}';document.head.append(mobileStyle);const fade=document.createElement('div');fade.setAttribute('aria-hidden','true');fade.style.cssText='position:absolute;bottom:100%;left:0;right:0;height:64px;background:linear-gradient(to bottom,transparent,rgba(18,18,18,.35) 45%,#121212);pointer-events:none';panel.prepend(fade);panel.style.setProperty('overflow','visible','important');for(const b of panel.querySelectorAll('button')){b.style.cssText='appearance:none!important;display:inline-flex!important;align-items:center;justify-content:center;color:#eee!important;background:#191919!important;border:1px solid #666!important;border-radius:5px;padding:5px 12px;font:inherit;cursor:pointer;opacity:1!important;visibility:visible!important'}let frame=null,current=null,expanded=false,minimised=false,records=[],bag=[];const $=id=>panel.querySelector('#'+id);function resize(){if(standalone)return;const docs=[document];try{if(frame?.contentDocument)docs.push(frame.contentDocument)}catch(e){}for(const d of docs){const radio=d.getElementById('radio');if(radio)radio.hidden=!panel.hidden;try{d.defaultView.dispatchEvent(new d.defaultView.Event('bu-player-change'))}catch(e){}}if(frame)frame.style.height='calc(100% - '+(panel.hidden?0:panel.offsetHeight)+'px)';else document.body.style.paddingBottom=panel.hidden?'':panel.offsetHeight+'px'}const audio=new Audio();
audio.preload='none';
let playlist=[],radioIndex=-1,coverUrl,coverRequest,loading;
const musicRoot=new URL('arcade-music/',root);
const cloudRoot=new URL('https://black-unicorn-radio.blackunirecords.workers.dev/');
const cloudTracks=new Map();
async function cloudRadio(){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),6000);
 const response=await fetch(new URL('playlists/radio.json',cloudRoot),{cache:'no-store',signal:controller.signal}).finally(()=>clearTimeout(timeout));
 if(!response.ok)throw Error('Cloud radio unavailable');
 const data=await response.json();if(!Array.isArray(data))throw Error('Invalid playlist');
 for(const entry of data){
  if(!entry||typeof entry.filename!=='string'||typeof entry.id!=='string'||entry.key!=='audio/'+entry.id+'.mp3'||!/^[a-f0-9]{64}$/.test(entry.id))continue;
  cloudTracks.set('r2:'+entry.id,entry);
 }
 return [...cloudTracks.keys()];
}
const trackFilename=name=>cloudTracks.get(name)?.filename||name;
const trackSource=name=>cloudTracks.has(name)?new URL(cloudTracks.get(name).key,cloudRoot).href:new URL(encodeURIComponent(name),musicRoot).href;
const radioView=document.createElement('div');
radioView.innerHTML=`
<style>
#bu-radio{box-sizing:border-box;height:120px;display:flex;align-items:center;background:#333;color:#fff;text-align:left;font:14px/1.3 system-ui}
#bu-art{flex:none;width:min(120px,24vw);height:120px;display:grid;place-items:center;background:linear-gradient(135deg,#402c56,#162634);color:#e8bb77;font-size:30px}
#bu-art img{width:100%;height:100%;max-height:120px;object-fit:contain;display:block}
#bu-meta{padding:0 16px;flex:1;min-width:0}
#bu-station{color:#e8bb77;font:bold 10px system-ui;letter-spacing:.14em}
#bu-title{margin:4px 0 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:bold 16px system-ui}
#bu-radio #bu-album{display:block;color:#e8bb77;font:13px system-ui;margin:0 0 7px;text-decoration:underline;text-underline-offset:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bu-radio #bu-album[hidden]{display:none}
#bu-radio #bu-title{margin:2px 0}
#bu-transport{display:flex;align-items:center;gap:6px}
#bu-transport button{cursor:pointer;border:1px solid #777;background:#252525;color:white;border-radius:50%;width:32px;height:32px;padding:0;font:14px system-ui}
#bu-transport #bu-play[aria-label="Pause"]::before{content:'';display:inline-block;width:10px;height:12px;box-sizing:border-box;border-inline:3px solid currentColor;vertical-align:middle}
#bu-transport button:hover,#bu-list button:hover{color:#e8bb77;border-color:#e8bb77}
#bu-radio #bu-seek{flex:1;width:0;min-width:25px;padding:0;margin:0;accent-color:#e8bb77}
#bu-time{font:12px system-ui;font-variant-numeric:tabular-nums}
#bu-list{overflow:auto;max-height:calc(min(350px,45vh) - 120px);background:#292929}
#bu-list button{display:block;color:white;text-align:left;width:100%;font:14px system-ui;padding:9px 14px;background:none;border:0;border-top:1px solid #444;cursor:pointer}
#bu-list button[aria-current=true]{color:#e8bb77;background:#202020}
@media(max-width:520px){#bu-meta{padding:0 9px}#bu-title{font-size:14px}#bu-time{display:none}#bu-transport{gap:4px}}
</style>
<div id="bu-radio">
 <a id="bu-art" aria-label="View album in catalogue">♫</a>
 <div id="bu-meta">
  <div id="bu-station">BLACK UNICORN RADIO</div>
  <div id="bu-title" aria-live="polite">Loading tracks…</div>
  <a id="bu-album" hidden></a>
  <div id="bu-transport">
   <button id="bu-radio-prev" aria-label="Previous track">❮</button>
   <button id="bu-play" aria-label="Play">▶</button>
   <button id="bu-radio-next" aria-label="Next track">❯</button>
   <input type="range" id="bu-seek" min="0" max="1000" value="0" aria-label="Seek">
   <span id="bu-time"></span>
  </div>
 </div>
</div><div id="bu-list" hidden></div>`;
const radioEl=id=>radioView.querySelector('#bu-'+id);
const isRadio=()=>current?.kind==='radio';
const title=name=>trackFilename(name).replace(/^\d+\s*(?:[-_.]\s*|\s+)/,'').replace(/\.[^.]+$/,'').replace(/^quietman - /i,'Quietman — ');
const params=new URLSearchParams(location.search);
const radioCookie='bu_radio_state';
const privateEmbed=standalone&&params.has('embed');
function readRadioState(){
 if(privateEmbed)return {};
 try{return JSON.parse(decodeURIComponent(document.cookie.split('; ').find(x=>x.startsWith(radioCookie+'='))?.slice(radioCookie.length+1)||'null'))||{}}catch{return {}}
}
let radioSaved=readRadioState(),radioWantsPlay=true,radioSaveAt=0,radioOffset=null,radioTransferred=false;
function saveRadio(force=false,closing=false){
 if(privateEmbed||radioTransferred||(!closing&&(!isRadio()||!audio.hasAttribute('src')))||(!force&&Date.now()-radioSaveAt<5000))return;
 radioSaveAt=Date.now();
 radioSaved={track:playlist[radioIndex]||radioSaved.track||'',filename:playlist[radioIndex]?trackFilename(playlist[radioIndex]):radioSaved.filename||'',position:radioOffset??(Number.isFinite(audio.currentTime)?Math.max(0,audio.currentTime):0),playing:radioWantsPlay,open:!closing,minimised:!!minimised};
 try{document.cookie=radioCookie+'='+encodeURIComponent(JSON.stringify(radioSaved))+'; Max-Age=2592000; Path='+root.pathname+'; SameSite=Lax; Secure'}catch{}
}
function pauseRadio(){radioWantsPlay=false;audio.pause();saveRadio(true)}
const popupMode=standalone&&params.has('popup');
const extras=document.createElement('div');
extras.id='bu-radio-actions';
extras.innerHTML=`
<a href="${root.href}" target="_blank" rel="noopener" aria-label="Black Unicorn Music homepage" id="bu-radio-brand">
<img alt="" width="34" height="34" src="${new URL('assets/images/black-unicorn-footer-300.png',root)}">
<span>BLACK<br>UNICORN<br><i>MUSIC</i></span></a>
<button id="bu-share">Share</button>
<button id="bu-embed">Embed</button>
<button id="bu-popout">Pop out</button>`;
$('bu-player-controls').prepend(extras);
const radioCSS=document.createElement('style');
radioCSS.textContent=`
#bu-radio-actions{display:contents}
#bu-global-player:not(.bu-on-air) #bu-popout{display:none!important}
#bu-global-player #bu-player-controls{padding:10px 6px!important;gap:6px!important}
#bu-radio-brand{display:flex;align-items:center;gap:6px;color:white!important;text-decoration:none!important;margin-right:8px;font:900 11px/.94 Arial,sans-serif;letter-spacing:-.4px;text-align:left}
#bu-radio-brand i{font-style:normal;font-weight:400;letter-spacing:1.6px}
#bu-radio-brand img{display:block;width:34px!important;height:34px!important;object-fit:contain}
#bu-radio-actions button{cursor:pointer;color:#eee;background:#191919;border-radius:5px;border:1px solid #666;padding:5px 12px;font:inherit}
#bu-global-player #bu-player-controls button:hover{border-color:#e8bb77!important;color:#e8bb77!important}
html[data-bu-radio] #bu-global-player #bu-player-controls{padding:8px 6px!important}
#bu-radio-dialog{box-sizing:border-box;width:min(400px,94vw);padding:14px 16px;color:#eee;background:#202020;border:1px solid #555;border-radius:10px;font:14px system-ui}
#bu-social:not(:empty){display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px}
#bu-social a{padding:9px 3px;text-align:center;border:1px solid #806944;border-radius:5px;color:#edc58b;background:#141414;font:600 14px system-ui;text-decoration:none}
#bu-social a:hover,#bu-social a:focus-visible{background:#e8bb77;color:#111}
#bu-radio-dialog::backdrop{background:#0009}
#bu-radio-dialog textarea{display:block;width:100%;margin:10px 0;box-sizing:border-box;padding:8px;background:#111;color:#fff;resize:none;font:12px monospace;border:1px solid #666}
#bu-radio-dialog button{font:inherit;padding:5px 10px;cursor:pointer;border:none;border-radius:4px;background:#e8bb77;color:#111}
#bu-radio-dialog button:last-child{float:right;background:#444;color:white}
@media(max-width:680px){
 #bu-global-player #bu-radio-brand{width:100%;justify-content:center;margin:0}
 #bu-global-player #bu-player-controls{gap:4px!important}
 #bu-global-player #bu-player-controls button{font-size:12px!important;padding:5px 6px!important}
}
@media(max-width:390px){#bu-global-player #bu-player-controls button{padding:5px 4px!important;font-size:11px!important}}
`;
document.head.append(radioCSS);
const dialog=document.createElement('dialog');
dialog.id='bu-radio-dialog';
dialog.setAttribute('aria-labelledby','bu-share-heading');
dialog.innerHTML='<strong id="bu-share-heading"></strong><div id="bu-social"></div><textarea readonly rows="3" aria-label="Share link or embed code"></textarea><button>Copy</button><button>Close</button>';
document.body.append(dialog);
const code=dialog.querySelector('textarea'),copy=dialog.querySelector('button');
dialog.lastElementChild.onclick=()=>dialog.close();
copy.onclick=async()=>{
 code.select();
 try{await navigator.clipboard.writeText(code.value);copy.textContent='Copied'}
 catch{copy.textContent='Select and copy';code.focus();code.select()}
};
function offer(label,text,links=[]){
 const menu=dialog.querySelector('#bu-social');
 menu.replaceChildren();
 for(const [title,href] of links){
   const a=document.createElement('a');
   a.textContent=title;a.href=href;a.target='_blank';a.rel='noopener noreferrer';
   menu.append(a);
 }
 dialog.firstElementChild.textContent=label;
 code.value=text;copy.textContent=links.length?'Copy Link':'Copy';
 dialog.showModal();
 if(links.length)menu.firstChild.focus();else code.select();
}
function radioLink(){
 const link=new URL('radio.html',root);
 if(playlist[radioIndex])link.searchParams.set('track',playlist[radioIndex]);
 return link;
}
$('bu-share').onclick=()=>{
 const url=isRadio()?radioLink().href:current.url;
 const name=isRadio()?'Black Unicorn Music Radio':'Black Unicorn Music';
 const caption=isRadio()?radioEl('title').textContent:[current.artist,current.title].filter(Boolean).join(' — ');
 const link=encodeURIComponent(url);
 const title=encodeURIComponent(caption+' · '+name);
 const post=title+'%20'+link;
 offer(isRadio()?'Share Black Unicorn Music Radio':'Share '+caption,url,[
   ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+link],
   ['X','https://twitter.com/intent/tweet?text='+title+'&url='+link],
   ['WhatsApp','https://wa.me/?text='+post],
   ['Bluesky','https://bsky.app/intent/compose?text='+post]
 ]);
};
$('bu-embed').onclick=()=>{
 if(!isRadio()){
   const source=$('bu-frame').querySelector('iframe');
   const embed=document.createElement('iframe');
   embed.title=['Black Unicorn Music',current.artist,current.title].filter(Boolean).join(' — ');
   embed.src=source.src.replace('/autoplay=true/','/');
   embed.width='100%';embed.height=expanded?'350':'120';
   embed.style.cssText='border:0;max-width:700px';
   offer('Embed '+current.title,embed.outerHTML);
   return;
 }
 const link=radioLink();link.searchParams.set('embed','1');
 const src=link.href.replaceAll('&','&amp;');
 offer('Embed Black Unicorn Music Radio',`<iframe title="Black Unicorn Music Radio" src="${src}" width="100%" height="220" style="border:0;max-width:700px" allow="autoplay; clipboard-write; web-share"></iframe>`);
};
let popout;
$('bu-popout').onclick=()=>{
 const link=radioLink();
 link.searchParams.set('popup','1');
 link.searchParams.set('time',audio.currentTime.toFixed(2));
 if(audio.paused)link.searchParams.set('paused','1');
 const win=window.open(link.href,'BlackUnicornMusicRadio','popup,width=460,height=220,resizable=yes,scrollbars=yes');
 if(!win){offer('Popout blocked · Open this link in a new window',link.href);return}
 saveRadio(true);popout=win;radioTransferred=true;
 audio.pause();win.focus();
};
if(standalone){
 for(const el of [radioEl('album'),radioEl('art')]){el.target='_blank';el.rel='noopener'}
 for(const id of ['bu-minimise','bu-stop'])$(id).style.setProperty('display','none','important');
 if(popupMode)$('bu-popout').style.setProperty('display','none','important');
}

function renderRadioList(){
 radioEl('list').replaceChildren(...playlist.map((n,i)=>{
  const btn=document.createElement('button');btn.textContent=title(n);btn.onclick=()=>tune(i);btn.setAttribute('aria-current',String(i===radioIndex));return btn;
 }));
}
let radioRefreshing=false;
async function refreshRadioPlaylist(){
 if(!isRadio()||loading||radioRefreshing)return;
 radioRefreshing=true;
 try{
  const cloud=await cloudRadio();
  const existing=new Set(playlist);
  const added=cloud.filter(n=>!existing.has(n));
  if(!added.length)return;
  playlist.push(...added);
  renderRadioList();
  if(!audio.hasAttribute('src'))startRadio(true);
 }catch{}finally{radioRefreshing=false}
}
function loadRadio(){
 if(loading)return loading;
 if(playlist.length)return Promise.resolve();
 loading=(async()=>{
   const cloudPromise=cloudRadio().catch(()=>[]);
   let names=[];
   try{const response=await fetch(new URL('tracks.json',musicRoot),{cache:'no-store'});if(response.ok){const data=await response.json();if(Array.isArray(data))names=data;}}catch{}
   if(!names.length)try{
     const response=await fetch('https://api.github.com/repos/larrylush/Blackunicornmusic/contents/arcade-music?ref=nov26',{cache:'no-store'});
     if(response.ok)names=(await response.json()).filter(f=>f.type==='file').map(f=>f.name);
   }catch{}
   if(!names.length){
     try{names=Object.values(await (await fetch(new URL('games.json',musicRoot))).json())}catch{}
   }
   const legacy=[...new Set(names)].filter(n=>typeof n==='string'&&!n.includes('/')&&/\.(mp3|wav|m4a|aac|aiff?|flac)$/i.test(n)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
   const cloud=await cloudPromise;
   const uploadedNames=new Set(cloud.map(n=>trackFilename(n).toLowerCase()));
   playlist=[...cloud,...legacy.filter(n=>!uploadedNames.has(n.toLowerCase()))];
   renderRadioList();
   if(!playlist.length)radioEl('title').textContent='Radio unavailable · Press play to retry';
 })().finally(()=>{loading=null});
 return loading;
}
function clearArt(){
 coverRequest?.abort();
 if(coverUrl)URL.revokeObjectURL(coverUrl);
 coverUrl=null;radioEl('art').textContent='♫';
}
let tags={};
function showMetadata(){
 if(!isRadio())return;
 const normal=s=>(s||'').trim().toLowerCase();
 const album=records.find(r=>r.kind==='album'&&normal(r.title)===normal(tags.TALB)&&
   [r.artist,...(r.credits||[])].some(a=>normal(a)===normal(tags.TPE1)));
 if(tags.TIT2)radioEl('title').textContent=radioEl('title').title=[album?.artist||tags.TPE1,tags.TIT2].filter(Boolean).join(' — ');
 radioEl('album').hidden=!album;
 radioEl('art').removeAttribute('href');
 if(!album)return;
 const url=new URL('catalogue.html',root);
 url.searchParams.set('search',album.title);
 if(album.embed)url.searchParams.set('release',album.embed);
 radioEl('album').textContent=album.title+' · Catalogue';
 radioEl('art').href=radioEl('album').href=url.href;
 if(!coverUrl&&album.img){
   const img=new Image();img.src=album.img;img.alt='';radioEl('art').replaceChildren(img);
 }
}
function textTag(data){
 const encoding=['iso-8859-1','utf-16le','utf-16be','utf-8'][data[0]];
 const big=data[0]===1&&data[1]===254&&data[2]===255;
 return new TextDecoder(big?'utf-16be':encoding).decode(data.subarray(1)).split('\0')[0].trim();
}
async function artwork(url){
 clearArt();
 const request=coverRequest=new AbortController();
 try{
   const response=await fetch(url,{headers:{Range:'bytes=0-2097151'},signal:request.signal});
   if(!response.ok||request!==coverRequest)return;
   const b=new Uint8Array(await response.arrayBuffer());
   const str=(i,n)=>String.fromCharCode(...b.slice(i,i+n));
   const size=(i,base)=>b.slice(i,i+4).reduce((a,v)=>a*base+v,0);
   if(request!==coverRequest||str(0,3)!=='ID3')return;
   for(let i=10;i+10<=Math.min(b.length,10+size(6,128));){
     const len=size(i+4,b[3]===4?128:256),end=i+10+len;
     if(!len||end>b.length)return;
     const tag=str(i,4);
     if(['TIT2','TPE1','TALB'].includes(tag)){
       tags[tag]=textTag(b.subarray(i+10,end));
       showMetadata();
     }
     if(tag==='APIC'&&!coverUrl){
       // Some releases omit the MIME label. Identify the embedded image directly.
       let j=i+10;
       while(j<end&&!(b[j]===255&&b[j+1]===216)&&!(b[j]===137&&str(j+1,3)==='PNG'))j++;
       if(j===end){i=end;continue}
       const img=new Image();img.alt='';
       img.src=coverUrl=URL.createObjectURL(new Blob([b.slice(j,end)],{type:b[j]===255?'image/jpeg':'image/png'}));
       radioEl('art').replaceChildren(img);
     }
     i=end;
   }
 }catch{}
}
function stopRadio(){
 if(!isRadio())return;
 saveRadio(true,true);
 panel.classList.remove('bu-on-air');
 audio.pause();audio.removeAttribute('src');audio.load();clearArt();
 $('bu-buy').style.removeProperty('display');
 $('bu-tracks').removeAttribute('aria-expanded');
}
function resumeRadio(){
 radioTransferred=false;radioWantsPlay=true;saveRadio(true);
 const src=audio.src;
 audio.play().catch(e=>{
   if(isRadio()&&src===audio.src&&e.name!=='AbortError')
     radioEl('station').textContent=e.name==='NotAllowedError'?'Press play to listen':'Track unavailable · Try next';
 });
}
function tune(i,autoplay=true,offset=0){
 if(!isRadio()||!playlist.length)return;
 radioTransferred=false;radioWantsPlay=!!autoplay;radioOffset=Number.isFinite(offset)&&offset>0?offset:0;
 radioIndex=(i+playlist.length)%playlist.length;
 const name=playlist[radioIndex];
 tags={};showMetadata();
 radioEl('title').textContent=radioEl('title').title=title(name);
 radioEl('seek').value=0;radioEl('time').textContent='';
 radioEl('station').textContent='Connecting…';
 Array.from(radioEl('list').children).forEach((el,k)=>el.setAttribute('aria-current',String(k===radioIndex)));
 audio.src=trackSource(name);
 audio.onloadedmetadata=()=>{
   if(radioOffset!==null&&Number.isFinite(audio.duration))audio.currentTime=Math.max(0,Math.min(radioOffset,audio.duration-.1));
   radioOffset=null;saveRadio(true);
 };
 if(autoplay)resumeRadio();
 else {audio.preload='metadata';audio.load();radioEl('station').textContent='Black Unicorn Radio'}
 artwork(audio.src);saveRadio(true);
}
function startRadio(restore=false){
 function begin(){
   if(!isRadio()||audio.hasAttribute('src'))return;
   const explicit=standalone&&params.has('track'),requested=explicit?params.get('track'):radioSaved.track;
   const found=playlist.findIndex(n=>n===requested||trackFilename(n)===requested||(!explicit&&trackFilename(n)===radioSaved.filename));
   const index=Math.max(0,found);
   const paused=restore&&(standalone&&(params.has('embed')||params.has('paused'))||!explicit&&radioSaved.playing===false);
   const offset=popupMode?Number(params.get('time')):!explicit&&found>=0?Number(radioSaved.position)||0:0;
   tune(index,!paused,offset);
 }
 if(playlist.length)begin();else loadRadio().then(begin);
}
function openRadio(restore=false){
 restore=restore===true;
 if(isRadio()){setMinimised(false);if(audio.paused)radioEl('play').click();return}
 panel.classList.add('bu-on-air');
 current={kind:'radio'};expanded=false;radioEl('list').hidden=true;
 $('bu-tracks').setAttribute('aria-expanded','false');
 $('bu-buy').style.setProperty('display','none','important');
 $('bu-frame').replaceChildren(radioView);
 visualReady=true;visualStart=performance.now();panel.hidden=false;setMinimised(false);
 if(restore&&!standalone&&radioSaved.minimised)setMinimised(true);
 startRadio(restore);
}
audio.onplaying=()=>{radioEl('station').textContent='BLACK UNICORN RADIO'};
audio.onwaiting=()=>{radioEl('station').textContent='Buffering…'};
audio.onplay=audio.onpause=()=>{
 radioEl('play').textContent=audio.paused?'▶':'';
 radioEl('play').setAttribute('aria-label',audio.paused?'Play':'Pause');
};
audio.onended=()=>tune(radioIndex+1);
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
audio.ontimeupdate=()=>{
 if(!Number.isFinite(audio.duration)||!audio.duration)return;
 radioEl('time').textContent=clock(audio.currentTime)+' / '+clock(audio.duration);
 radioEl('seek').value=1000*audio.currentTime/audio.duration;saveRadio();
};
audio.addEventListener('seeked',()=>saveRadio(true));
window.addEventListener('pagehide',()=>saveRadio(true));
radioEl('seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=e.target.value*audio.duration/1000};
radioEl('play').onclick=()=>!audio.hasAttribute('src')?startRadio():audio.paused?resumeRadio():pauseRadio();
radioEl('radio-prev').onclick=()=>tune(radioIndex-1);
radioEl('radio-next').onclick=()=>tune(radioIndex+1);

function play(r){if(!r.embed){window.open(r.url,'_blank','noopener');return}if(current&&current.embed===r.embed&&current.kind===r.kind&&!panel.hidden)return;stopRadio();current=r;$('bu-buy').href=r.url;visualReady=true;visualStart=performance.now();for(const id of ['bu-left','bu-right']){$(id).style.visibility='visible'}const f=document.createElement('iframe');f.addEventListener('load',()=>{if($('bu-frame').querySelector('iframe')!==f)return;f.style.opacity='1';const hold=$('bu-frame').querySelector('.bu-holding');if(hold){hold.style.opacity='0';setTimeout(()=>hold.remove(),900)}},{once:true});f.title='Listen to '+r.title;f.allow='autoplay';f.style.cssText='width:100%!important;max-width:none!important;min-width:0;height:120px!important;max-height:120px;border:0;display:block;margin:0';f.src='https://bandcamp.com/EmbeddedPlayer/'+(r.kind==='track'?'track':'album')+'='+r.embed+'/size=large/bgcol=333333/linkcol=e8bb77/artwork=small/transparent=true/autoplay=true/';f.style.position='relative';f.style.zIndex='1';f.style.opacity='0';f.style.transition='opacity 850ms ease';const hold=document.createElement('div');hold.className='bu-holding';hold.style.cssText='position:absolute;inset:0;background:#333;display:flex;align-items:center;justify-content:center;color:#aaa;font:12px system-ui;letter-spacing:.12em;transition:opacity 850ms ease';hold.textContent='LOADING PLAYER';$('bu-frame').replaceChildren(hold,f);expanded=false;panel.hidden=false;setMinimised(false)}function navigate(url,push=true){if(canonical)canonical.href=url===initial?initialCanonical:url;if(!frame){frame=document.createElement('iframe');frame.title='Black Unicorn website';frame.allow='autoplay';frame.style.cssText='position:fixed;inset:0;width:100%!important;max-width:none!important;height:auto;border:0;z-index:2147483639;background:#111';document.body.append(frame);document.documentElement.style.overflow='hidden'}frame.onload=resize;frame.src=url;if(push)history.pushState({bu:true},'',url);resize()}window.BUPlayer={play,navigate,openRadio,loadRadio,isPlaying:()=>!panel.hidden};window.addEventListener('popstate',()=>{if(frame)navigate(location.href,false)});document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(e.defaultPrevented||!a||a.hasAttribute('data-analytics-preferences')||a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const u=new URL(a.href);if(u.origin===root.origin&&pages.has(u.pathname.split('/').pop())&&!a.closest('#features06-7-grid')&&(frame||!panel.hidden)){e.preventDefault();navigate(u.href)}},true);function setMinimised(value){minimised=value;const body=$('bu-player-body');body.style.display=value?'none':'flex';$('bu-minimise').textContent=value?'＋':'−';$('bu-minimise').setAttribute('aria-label',value?'Expand player':'Minimise player');$('bu-minimise').setAttribute('aria-expanded',String(!value));$('bu-tracks').style.setProperty('display',value?'none':'inline-flex','important');resize()}$('bu-minimise').onclick=()=>{setMinimised(!minimised);saveRadio(true)};$('bu-stop').onclick=()=>{stopRadio();panel.hidden=true;$('bu-frame').replaceChildren();current=null;resize()};$('bu-tracks').onclick=()=>{expanded=!expanded;if(isRadio()){radioEl('list').hidden=!expanded;$('bu-tracks').setAttribute('aria-expanded',String(expanded));resize();return}const f=$('bu-frame').querySelector('iframe');if(f){f.style.setProperty('height',expanded?'min(350px,45vh)':'120px','important');f.style.maxHeight=expanded?'45vh':'120px'}resize()};const reduced=matchMedia('(prefers-reduced-motion: reduce)');let visualReady=false,visualStart=0;function visuals(ms){if(!panel.hidden&&!minimised&&visualReady){for(const id of ['bu-left','bu-right']){const c=$(id),w=c.clientWidth,h=c.clientHeight;if(!w||!h)continue;const d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const ctx=c.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#121212';ctx.fillRect(0,0,w,h);ctx.save();if(id==='bu-left'){ctx.translate(w,0);ctx.scale(-1,1)}const t=reduced.matches?0:(ms-visualStart)*.001;const palette=['#ff167c','#793cff','#146bff','#00eaff','#16ed8a','#d9ff39','#ffac35'];ctx.globalCompositeOperation='lighter';for(let j=0;j<palette.length;j++){const phase=j*2.39996,speed=.35+j*.113;const center=u=>h*.5+h*(.46*Math.sin(u*(2.2+j*.31)-t*speed+phase)+.19*Math.sin(u*5.1+t*(.21+j*.037)+phase*2))*Math.min(1,u*3.5);ctx.beginPath();for(let x=0;x<=w+3;x+=3){const y=center(x/w);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=palette[j];for(const [width,alpha,blur] of [[h*.29,.035,22],[h*.18,.065,14],[h*.10,.15,8],[h*.045,.42,3]]){ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.shadowColor=palette[j];ctx.shadowBlur=blur;ctx.stroke()}ctx.shadowBlur=0;ctx.globalAlpha=1}ctx.globalCompositeOperation='source-over';ctx.restore()}}requestAnimationFrame(visuals)}requestAnimationFrame(visuals);$('bu-shuffle').onclick=()=>{if(isRadio()){tune(radioIndex+1+Math.floor(Math.random()*Math.max(1,playlist.length-1)));return}if(!bag.length)bag=records.filter(r=>r.embed&&r.embed!==current?.embed).map(r=>({r,k:Math.random()})).sort((a,b)=>a.k-b.k).map(x=>x.r);if(bag.length)play(bag.pop())};fetch(new URL('catalogue.json',root)).then(r=>r.json()).then(r=>{records=r;showMetadata()});window.addEventListener('resize',resize);if(standalone||radioSaved.open===true)openRadio(true);setInterval(refreshRadioPlaylist,60000)})();