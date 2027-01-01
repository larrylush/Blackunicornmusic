/* Elsewhere vision — public, no dependencies; 30-minute wall-clock session. */
(() => {
 'use strict';
 if (window.ElsewhereVision) return;
 const KEY='elsewhere-vision-public-v1', DURATION=30*60*1000;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia('(pointer:coarse)').matches;
 let expires=0, last=0, captured=0, fx, ctx, stop, style, sprite, spot=null, nextSpawn=0, live=false;
 let memory=0;
 const dev=/walk-dev\.html$/i.test(location.pathname);
 function read(){try{return Number(localStorage.getItem(KEY))||0}catch{return memory}}
 function write(v){memory=v;try{if(v)localStorage.setItem(KEY,String(v));else localStorage.removeItem(KEY)}catch{}expires=v;sync()}
 function active(){return expires>Date.now()}
 function childShowing(){const f=document.getElementById('meditation-viewer');return f&&f.style.opacity==='1'}
 function parentHidden(){try{return window.parent!==window&&window.parent.__gardenHost&&!window.parent.__gardenHost.isActive()}catch{return false}}
 function init(){
  if(fx)return;
  style=document.createElement('style');style.textContent=
  '#ew-vision-fx{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;z-index:11000;pointer-events:none;opacity:.82;mix-blend-mode:normal}'+
  '#ew-vision-stop{position:fixed!important;left:50%!important;top:max(12px,env(safe-area-inset-top))!important;transform:translateX(-50%);z-index:11001;padding:8px 13px;border:1px solid #e6ddd969;border-radius:22px;background:#172522e8;color:#fff;font:12px system-ui;cursor:pointer;white-space:nowrap;touch-action:manipulation;box-shadow:0 2px 12px #0005}'+
  '#ew-vision-mushroom{position:fixed!important;z-index:1;transform:translate(-50%,-100%);padding:0!important;margin:0!important;border:0!important;border-radius:0!important;background:none!important;min-width:0!important;min-height:0!important;line-height:0;cursor:pointer;touch-action:manipulation;filter:brightness(var(--mushroom-light,1));-webkit-tap-highlight-color:transparent}'+
  '#ew-vision-mushroom svg{width:100%;height:100%;overflow:visible;pointer-events:none}#ew-vision-mushroom:focus-visible{outline:2px solid #e7d8b8;outline-offset:3px}'+
  '#ew-vision-fx[hidden],#ew-vision-stop[hidden],#ew-vision-mushroom[hidden]{display:none!important}';
  document.head.append(style);
  fx=document.createElement('canvas');fx.id='ew-vision-fx';fx.setAttribute('aria-hidden','true');fx.hidden=true;ctx=fx.getContext('2d',{alpha:true});
  stop=document.createElement('button');stop.id='ew-vision-stop';stop.type='button';stop.hidden=true;stop.setAttribute('aria-label','Stop visual effect');stop.onclick=()=>write(0);
  document.body.append(fx,stop);
 }
 function mount(){
  const target=document.fullscreenElement||document.querySelector('dialog[open]')||document.body;
  if(fx.parentNode!==target&&!(target instanceof HTMLIFrameElement)&&!(target instanceof HTMLCanvasElement)&&!(target instanceof HTMLVideoElement)){target.append(fx,stop)}
 }
 function sync(){
  init();expires=read();
  if(expires&&expires<=Date.now()){expires=0;memory=0;try{localStorage.removeItem(KEY)}catch{}}
  const showing=active()&&!childShowing()&&!parentHidden()&&!document.hidden;
  if(showing!==live){live=showing;fx.hidden=stop.hidden=!showing;if(!showing){ctx?.clearRect(0,0,fx.width,fx.height);captured=0}}
  if(showing){mount();let n=Math.max(0,Math.ceil((expires-Date.now())/1000));stop.textContent='Stop vision · '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
  if(sprite&&active())sprite.hidden=true;
 }
 let sceneBuffer,sceneCtx,channelBuffer,channelCtx;
 function prepare(){const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight),s=Math.min(1,(mobile?760:1120)/Math.max(w,h));let a=Math.round(w*s),b=Math.round(h*s);if(fx.width!==a||fx.height!==b){fx.width=a;fx.height=b}return [a,b]}
 function paint(source,life){
  if(!live||!ctx||!active())return;
  const now=performance.now();if(now-last<(mobile?65:45))return;last=now;
  const [w,h]=prepare(),t=reduced.matches?0:(Date.now()-(expires-DURATION))*.001;
  // Slow, non-flashing, continuously evolving optical dispersion.
  const hue=14*Math.sin(t*.12)+9*Math.sin(t*.071);
  const saturation=1.38+.17*Math.sin(t*.17);
  if(!source||!source.width||!source.height){
   ctx.clearRect(0,0,w,h);fx.style.filter='none';
   const filter='saturate('+saturation.toFixed(3)+') hue-rotate('+hue.toFixed(2)+'deg)';
   fx.style.backdropFilter=filter;fx.style.webkitBackdropFilter=filter;
   return;
  }
  fx.style.backdropFilter='none';fx.style.webkitBackdropFilter='none';
  try{
   if(!sceneBuffer){sceneBuffer=document.createElement('canvas');sceneCtx=sceneBuffer.getContext('2d',{alpha:false});channelBuffer=document.createElement('canvas');channelCtx=channelBuffer.getContext('2d',{alpha:false})}
   if(!sceneCtx||!channelCtx)return;
   if(sceneBuffer.width!==w||sceneBuffer.height!==h){sceneBuffer.width=channelBuffer.width=w;sceneBuffer.height=channelBuffer.height=h}
   // Compose a single intact view, with a tiny overscan for dispersion at edges.
   sceneCtx.setTransform(1,0,0,1,0,0);sceneCtx.globalCompositeOperation='source-over';sceneCtx.filter='none';
   sceneCtx.drawImage(source,0,0,w,h);if(life)sceneCtx.drawImage(life,0,0,w,h);
   const shortest=Math.min(w,h);
   // Independent slow depth and angle modulation, with no sudden transitions.
   const depth=.5+.5*Math.sin(t*.093+1.25*Math.sin(t*.027));
   const strength=shortest*(.008+.047*depth);
   const angle=t*.075+1.55*Math.sin(t*.052)+.43*Math.sin(t*.173);
   const dx=Math.cos(angle)*strength,dy=Math.sin(angle)*strength;
   const breathing=shortest*.009*Math.sin(t*.13);
   // Three independently refracted colour channels, no mirrored or repeated image.
   const channels=[
    ['#ff0000',dx,dy,1.012+.028*depth+.008*Math.sin(t*.09)],
    ['#00ff00',-.18*dx,.22*dy,1.010],
    ['#0000ff',-dx*.90+breathing,-dy*.90,1.014+.036*depth+.009*Math.cos(t*.11)]
   ];
   ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';
   ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
   for(const [color,ox,oy,magnification] of channels){
    const zoom=Math.max(magnification,1+2*Math.max(Math.abs(ox)/w,Math.abs(oy)/h)+.004);
    channelCtx.globalCompositeOperation='source-over';channelCtx.filter='none';
    channelCtx.drawImage(sceneBuffer,(w-w*zoom)/2+ox,(h-h*zoom)/2+oy,w*zoom,h*zoom);
    channelCtx.globalCompositeOperation='multiply';channelCtx.fillStyle=color;channelCtx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';ctx.drawImage(channelBuffer,0,0);
   }
   ctx.globalCompositeOperation='source-over';
   // Preserve the actual scene geometry and let the spectrum slowly drift.
   fx.style.filter='saturate('+saturation.toFixed(3)+') hue-rotate('+hue.toFixed(2)+'deg)';
   captured=now;
  }catch{
   ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,w,h);
   fx.style.filter='none';fx.style.backdropFilter='saturate(1.45) hue-rotate('+hue.toFixed(2)+'deg)';fx.style.webkitBackdropFilter=fx.style.backdropFilter;
  }
 }
 function mushroom(project,water,light,pitch){
  if(!sprite){
   sprite=document.createElement('button');sprite.id='ew-vision-mushroom';sprite.type='button';sprite.hidden=true;sprite.title='A curious mushroom — activate a virtual visual effect';sprite.setAttribute('aria-label','Activate virtual mushroom visual effect (30 minutes)');
   sprite.innerHTML='<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="ewcap" cx=".35" cy=".2" r=".8"><stop stop-color="#f58b4c"/><stop offset=".46" stop-color="#d94a22"/><stop offset="1" stop-color="#831d16"/></radialGradient><linearGradient id="ewstem"><stop stop-color="#807968"/><stop offset=".4" stop-color="#f5ecce"/><stop offset="1" stop-color="#b6a58b"/></linearGradient><radialGradient id="ewshadow"><stop stop-color="#16180c" stop-opacity=".66"/><stop offset="1" stop-color="#16180c" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="104" rx="35" ry="6" fill="url(#ewshadow)"/><path d="M43 40 Q46 67 39 96 Q49 107 62 96 Q55 65 58 40Z" fill="url(#ewstem)"/><path d="M38 61 Q52 70 65 59 L58 69 Q50 74 42 68Z" fill="#e0d3b6"/><ellipse cx="50" cy="49" rx="43" ry="11" fill="#d2bca0"/><path d="M6 48 Q8 21 29 9 Q48 -1 68 8 Q91 20 94 48 Q55 65 6 48Z" fill="url(#ewcap)" stroke="#a83c25" stroke-width=".8"/><g fill="#f3e5c7"><path d="M24 24l5 -5 7 3 -2 5 -7 2Z"/><path d="M46 11l5 -2 6 3 -1 6 -7 1Z"/><path d="M65 19l7 2 2 5 -6 3 -5 -4Z"/><path d="M15 37l5 -2 4 5 -2 3 -6 -1Z"/><path d="M39 36l5 -4 6 3 1 4 -8 3Z"/><path d="M59 43l6 -3 5 5 -3 3 -6 0Z"/><path d="M80 37l5 2 1 4 -7 1 -2 -4Z"/></g></svg>';
   sprite.onclick=()=>{if(!active()){write(Date.now()+DURATION);sprite.hidden=true;if(!dev)nextSpawn=expires+600000+Math.random()*1800000}};
   document.body.append(sprite);
  }
  if(active()||!dev&&Date.now()<nextSpawn){sprite.hidden=true;return}
  // A tiny find at the visitor's feet, not an object in the ordinary pond view.
  if(!spot){const candidates=[[.16,.30],[-.18,.32],[.27,.20],[-.26,.23],[.10,.42],[-.13,.45],[.32,.08],[-.32,.08]];spot=candidates.find(([x,z])=>water(x,z)<.12)||null}
  if(!spot||!Number.isFinite(pitch)||pitch> -48){sprite.hidden=true;return}
  const [x,z]=spot,b=project(x,-1.05,z),a=project(x,-.94,z);
  if(!a||!b||b[0]<-25||b[0]>innerWidth+25||b[1]<0||b[1]>innerHeight+30){sprite.hidden=true;return}
  const h=Math.min(62,Math.max(24,Math.hypot(b[0]-a[0],b[1]-a[1])*1.10));
  sprite.style.left=b[0]+'px';sprite.style.top=b[1]+'px';sprite.style.width=h*.91+'px';sprite.style.height=h+'px';sprite.style.setProperty('--mushroom-light',String(Math.max(.32,light)));sprite.hidden=false;
 }
 if(!dev)nextSpawn=Date.now()+180000+Math.random()*900000;
 window.ElsewhereVision={active,paint,mushroom,stop:()=>write(0)};
 addEventListener('storage',e=>{if(e.key===KEY||e.key===null)sync()});addEventListener('pageshow',sync);document.addEventListener('visibilitychange',sync);document.addEventListener('fullscreenchange',sync);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&active())write(0)});
 sync();setInterval(()=>{sync();if(live&&performance.now()-captured>500)paint(null)},250);
})();