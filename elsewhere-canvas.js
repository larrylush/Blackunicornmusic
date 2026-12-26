/* A dependency-free, perspective-layered Canvas 2D renderer for browsers without WebGL. */
(()=>{
'use strict';
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sin=Math.sin,cos=Math.cos;
class CanvasWorlds{
 constructor(canvas,callbacks={}){
  this.canvas=canvas;this.onArtwork=callbacks.onArtwork||(()=>{});
  this.mode=0;this.seed=0;this.time=0;this.speed=.5;this.fade=1;this.paused=false;
  this.artReady=false;this.artFailed=false;this.transition=null;this.raf=0;this.visible=true;
  this.loop=this.loop.bind(this);this.resize=this.resize.bind(this);
 }
 init(){
  this.ctx=this.canvas.getContext('2d',{alpha:false});
  if(!this.ctx)throw Error('Canvas 2D unavailable');
  this.resize();
  if('ResizeObserver'in window){this.observer=new ResizeObserver(this.resize);this.observer.observe(this.canvas)}
  else window.addEventListener('resize',this.resize);
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden){cancelAnimationFrame(this.raf);this.raf=0}
   else this.start()
  });
  if('IntersectionObserver'in window){
   this.io=new IntersectionObserver(entries=>{
    this.visible=entries[0].isIntersecting;
    if(this.visible)this.start();else{cancelAnimationFrame(this.raf);this.raf=0}
   });this.io.observe(this.canvas)
  }
  this.loadArtwork();return true
 }
 async loadArtwork(){
  try{
   const images=await Promise.all(Array.from({length:8},(_,i)=>new Promise((resolve,reject)=>{
    const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src='sonic-deck-mobile-assets/wilf-0'+(i+1)+'.webp'
   })));
   this.art=images.map(im=>{
    const a=document.createElement('canvas');a.width=a.height=512;
    const c=a.getContext('2d'),size=Math.min(im.width,im.height)*.87;
    c.drawImage(im,(im.width-size)/2,(im.height-size)/2,size,size,0,0,512,512);
    c.globalCompositeOperation='destination-in';
    const g=c.createRadialGradient(256,256,180,256,256,255);
    g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');
    c.fillStyle=g;c.fillRect(0,0,512,512);return a
   });
   this.artReady=true;this.onArtwork(true);if(this.paused)this.draw()
  }catch{this.artFailed=true;this.onArtwork(false)}
 }
 resize(){
  let r=this.canvas.getBoundingClientRect();if(!r.width||!r.height)return;
  let scale=Math.min(1,Math.sqrt((r.width<750?260000:540000)/(r.width*r.height)));
  this.canvas.width=Math.max(2,Math.round(r.width*scale));this.canvas.height=Math.max(2,Math.round(r.height*scale));this.draw()
 }
 start(){if(this.raf||this.paused||document.hidden||!this.visible)return;this.last=0;this.lastDraw=0;this.raf=requestAnimationFrame(this.loop)}
 setPaused(value){this.paused=value;if(value){cancelAnimationFrame(this.raf);this.raf=0;if(this.transition){this.mode=this.transition.mode;this.seed=this.transition.seed;this.fade=1;this.transition=null;this.draw()}}else this.start()}
 setSpeed(value){this.speed=clamp(Number(value)||.5,.15,1.5)}
 change(mode,seed=0,immediate=false){if(immediate||this.paused){this.mode=mode;this.seed=seed;this.transition=null;this.fade=1;this.draw()}else{this.transition={mode,seed,elapsed:0,from:this.fade,changed:false};this.start()}}
 loop(ms){
  this.raf=0;if(this.paused||document.hidden||!this.visible)return;
  const dt=this.last?Math.min(.13,(ms-this.last)/1000):0;this.last=ms;this.time+=dt*this.speed;
  if(this.transition){const tr=this.transition;tr.elapsed+=dt;if(tr.elapsed<1.3)this.fade=tr.from*(1-tr.elapsed/1.3);else{if(!tr.changed){this.mode=tr.mode;this.seed=tr.seed;tr.changed=true}this.fade=Math.min(1,(tr.elapsed-1.3)/1.7);if(this.fade>=1)this.transition=null}}
  if(ms-this.lastDraw>40){this.lastDraw=ms;this.draw()}this.raf=requestAnimationFrame(this.loop)
 }
 gradient(x0,y0,x1,y1,stops){const g=this.ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(([p,c])=>g.addColorStop(p,c));return g}
 glow(x,y,r,colour){const c=this.ctx,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,colour);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 land(w,h,t){
  const c=this.ctx,hor=h*.56;
  c.fillStyle=this.gradient(0,0,0,h,[[0,'#111f35'],[.46,'#586b80'],[.62,'#728181'],[1,'#102b3c']]);c.fillRect(0,0,w,h);
  const mx=w*(.73+.025*sin(t*.022)),my=h*.18;
  this.glow(mx,my,h*.17,'#e1d9a34d');c.fillStyle='#ded9b8';c.beginPath();c.arc(mx,my,h*.022,0,TAU);c.fill();
  this.glow(w*.32,h*.27,h*.08,'#bbc9df35');c.fillStyle='#b9ccdf';c.beginPath();c.arc(w*.32,h*.27,h*.012,0,TAU);c.fill();
  // Moving mountain strata are separately sampled at different world depths.
  const pal=['#536579','#485b6c','#374b60','#2c4052','#203344','#182a3a'];
  for(let k=0;k<6;k++){
   let floor=hor+k*h*.041,amplitude=h*(.12+k*.044),phase=t*(.015+k*.014)+this.seed*.6;
   c.beginPath();c.moveTo(0,h);
   for(let j=0;j<=96;j++){
    let x=j/96,px=x*8+phase;
    let valley=1-Math.exp(-Math.pow((x-.51-.04*sin(t*.028))/.22,2));
    let ridge=.48+.25*sin(px*1.6+k)+.14*sin(px*3.7+k*1.4)+.09*sin(px*8.4)+.035*sin(px*17.8);
    c.lineTo(x*w,floor-amplitude*(.22+valley*ridge*.99))
   }
   c.lineTo(w,h);c.closePath();c.fillStyle=pal[k];c.fill();
   c.save();c.globalAlpha=.10+.014*k;
   let fog=this.gradient(0,floor-h*.09,0,floor+h*.07,[[0,'#c9dade00'],[.7,'#c9dade'],[1,'#c9dade00']]);c.fillStyle=fog;c.fillRect(0,floor-h*.09,w,h*.16);c.restore();
  }
  // The river contains depth-scaled ripples with a moving moon reflection.
  c.beginPath();c.moveTo(w*.50,hor+h*.02);c.bezierCurveTo(w*.42,h*.68,w*.23,h*.84,w*.02,h);c.lineTo(w*.98,h);c.bezierCurveTo(w*.70,h*.82,w*.58,h*.68,w*.50,hor+h*.02);c.closePath();
  c.save();c.clip();c.fillStyle=this.gradient(0,hor,0,h,[[0,'#687d88'],[.52,'#284651'],[1,'#112b3b']]);c.fillRect(0,hor,w,h-hor);
  for(let i=0;i<42;i++){
   const d=((i/42+t*.007)%1),y=hor+(h-hor)*d*d,x=w*(.5+.22*sin(t*.035+i*2.1)*d);
   c.strokeStyle='rgba(190,210,210,'+(.03+.13*d)+')';c.lineWidth=.3+1.6*d;c.beginPath();c.moveTo(x-w*(.02+.13*d),y);c.lineTo(x+w*(.02+.13*d),y+sin(t*.19+i)*1.3);c.stroke()
  }
  c.restore();
  for(let i=0;i<4;i++){const x=w*(.5+.38*sin(t*(.019+i*.005)+i*2)),y=h*(.47+i*.08);this.glow(x,y,h*(.18+i*.06),'#9cb6c41d')}
 }
 interior(w,h,t){
  const c=this.ctx,x=w*(.5+.028*sin(t*.07)),y=h*.49+h*.019*cos(t*.052),f=h*.83;
  c.fillStyle=this.gradient(0,0,0,h,[[0,'#111d30'],[.48,'#26384d'],[1,'#14283b']]);c.fillRect(0,0,w,h);this.glow(x,y,h*.36,'#826d9a6b');
  const spacing=3.5,travel=t*.48,shift=spacing-(travel%spacing);const floor=h*.94;
  c.strokeStyle='#6c8c9c35';c.lineWidth=1;
  for(let i=-12;i<=12;i++){c.beginPath();c.moveTo(x,y);c.lineTo(x+i*w*.13,h);c.stroke()}
  for(let i=30;i>=0;i--){
   let z=shift+i*spacing,sc=f/(z+1),cx=x+sc*.11*sin(t*.06),base=y+sc*1.52;
   let half=sc*2.1,rise=sc*2.75;
   if(base>h*1.7&&half>w*1.2)continue;
   c.strokeStyle='rgba(138,170,182,'+Math.min(.42,.06+sc*.002)+')';c.lineWidth=Math.max(.4,sc*.012);c.beginPath();c.moveTo(0,base);c.lineTo(w,base);c.stroke();
   c.beginPath();c.moveTo(cx-half,base);c.lineTo(cx-half,y);c.bezierCurveTo(cx-half,y-rise*.8,cx-half*.45,y-rise,cx,y-rise);c.bezierCurveTo(cx+half*.45,y-rise,cx+half,y-rise*.8,cx+half,y);c.lineTo(cx+half,base);
   c.lineWidth=Math.max(1,sc*.22);c.strokeStyle='rgba(158,139,116,'+Math.min(.93,.22+sc*.007)+')';c.stroke();
   c.lineWidth=Math.max(.75,sc*.045);c.strokeStyle='rgba(217,180,127,'+Math.min(.75,.11+sc*.004)+')';c.stroke();
   if(sc>12){this.glow(cx-half,y,sc*.35,'#d7a06526');this.glow(cx+half,y,sc*.35,'#9ccde926')}
  }
 }
 abstract(w,h,t){
  const c=this.ctx,x=w*.5+h*.045*sin(t*.05),y=h*.50+h*.03*cos(t*.07);
  c.fillStyle=this.gradient(0,0,w,h,[[0,'#11152b'],[.55,'#1c203c'],[1,'#0e2031']]);c.fillRect(0,0,w,h);this.glow(x,y,h*.6,'#7c589341');
  const hues=[180,230,286,326,42];const step=2.2,travel=t*.30,first=step-travel%step;
  for(let i=22;i>=0;i--){
   const z=first+i*step,rad=h*1.6/(z+1),phase=z*.27+travel*.27+this.seed*.51;
   c.beginPath();
   for(let j=0;j<=96;j++){
    const a=j/96*TAU,r=rad*(1+.16*sin(a*3+phase)+.10*sin(a*5-phase)),px=x+cos(a+phase*.18)*r*1.55,py=y+sin(a+phase*.18)*r;
    j?c.lineTo(px,py):c.moveTo(px,py)
   }
   c.closePath();c.lineWidth=Math.max(.7,rad*.06);c.strokeStyle='hsla('+hues[(i+this.seed)%5]+',60%,66%,'+Math.min(.50,.10+rad/h*.25)+')';c.stroke();
   c.lineWidth=Math.max(.5,rad*.019);c.strokeStyle='hsla('+hues[(i+this.seed+1)%5]+',75%,76%,.48)';c.stroke()
  }
 }
 bloom(w,h,t){
  const c=this.ctx,x=w*.5+h*.025*sin(t*.031),y=h*.50+h*.023*cos(t*.028),maxR=Math.hypot(w/2,h/2)*1.3;
  c.fillStyle='#0c1528';c.fillRect(0,0,w,h);
  const period=Math.log(2.42),zoom=t*.105;
  let layer=Math.ceil(Math.log(maxR/h)/period-zoom);
  for(let i=0;i<14;i++,layer--){
   const r=h*Math.exp(period*(layer+zoom));if(r<.7)break;
   const hue=190+74*sin(layer*.94+this.seed*.55),angle=layer*.35+t*.025;
   this.glow(x,y,r,'hsla('+hue+',65%,49%,.12)');
   for(let j=0;j<3;j++){
    c.beginPath();for(let k=0;k<=180;k++){
     let a=k/180*TAU,rr=r*(.78+j*.095+.12*cos(a*8+angle)+.038*sin(a*16-angle)),px=x+cos(a+angle)*rr,py=y+sin(a+angle)*rr;
     k?c.lineTo(px,py):c.moveTo(px,py)
    }c.closePath();c.strokeStyle='hsla('+(hue+j*27)+',55%,68%,'+(.20+j*.11)+')';c.lineWidth=Math.max(.5,r*(.029-j*.009));c.stroke()
   }
  }
 }
 wilf(w,h,t){
  if(!this.artReady){this.bloom(w,h,t);return}
  const c=this.ctx,x=w*.5+h*.052*sin(t*.032),y=h*.5+h*.035*cos(t*.027);
  const maxR=Math.hypot(w/2+Math.abs(x-w/2),h/2+Math.abs(y-h/2))*1.48;
  const travel=t*.092,period=Math.log(3);
  let layer=Math.ceil(Math.log(maxR/h)/period-travel);
  c.fillStyle='#111924';c.fillRect(0,0,w,h);
  for(let i=0;i<12;i++,layer--){
   const radius=h*Math.exp(period*(layer+travel));if(radius<1)break;
   const tile=((layer+this.seed)%8+8)%8;
   c.save();c.translate(x,y);c.rotate(.29*sin(layer*1.71)+t*.035);
   c.drawImage(this.art[tile],-radius,-radius,radius*2,radius*2);c.restore()
  }
  const shade=c.createRadialGradient(x,y,0,x,y,maxR);shade.addColorStop(0,'#11192b00');shade.addColorStop(.9,'#11192b22');shade.addColorStop(1,'#11192b44');c.fillStyle=shade;c.fillRect(0,0,w,h)
 }
 draw(){
  if(!this.ctx)return;
  const c=this.ctx,w=this.canvas.width,h=this.canvas.height,t=this.time;
  if(this.mode===0)this.land(w,h,t);
  else if(this.mode===1)this.interior(w,h,t);
  else if(this.mode===2)this.abstract(w,h,t);
  else if(this.mode===3)this.bloom(w,h,t);
  else this.wilf(w,h,t);
  if(this.fade<1){c.fillStyle='rgba(8,15,27,'+(1-this.fade)+')';c.fillRect(0,0,w,h)}
 }
}
window.ElsewhereCanvas=CanvasWorlds;
})();
