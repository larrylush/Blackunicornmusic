/* A dependency-free, perspective-layered Canvas 2D renderer for browsers without WebGL. */
(()=>{
'use strict';
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sin=Math.sin,cos=Math.cos;
class CanvasWorlds{
 constructor(canvas,callbacks={}){
  this.canvas=canvas;this.onArtwork=callbacks.onArtwork||(()=>{});this.onPhotos=callbacks.onPhotos||(()=>{});
  this.mode=0;this.seed=0;this.time=0;this.zoomTime=0;this.speed=.5;this.fade=1;this.paused=false;
  this.quality=1;this.renderTotal=0;this.renderSamples=0;this.artReady=false;this.artFailed=false;this.photoReady=false;this.photoFailed=false;this.transition=null;this.raf=0;this.visible=true;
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
  this.loadArtwork();this.loadPhotos();return true
 }
 photoPaths(){return ['landscape','landscape-2','interior-1','interior-2','abstract-1','abstract-2','airport','library','forest','observatory'].map(n=>'assets/images/elsewhere-'+n+'.webp')}
 loadImages(paths){return Promise.all(paths.map(src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})))}
 smooth(a,b,v){let x=clamp((v-a)/(b-a),0,1);return x*x*(3-2*x)}
 windowMask(id,x,y){
  const left=id===3?.425:.435,right=id===3?.772:.974;
  const top=id===3?.24-.22*clamp((x-left)/(right-left),0,1):.045,bottom=id===3?.53:.57;
  return this.smooth(left,left+.035,x)*(1-this.smooth(right-.025,right,x))*this.smooth(top,top+.035,y)*(1-this.smooth(bottom-.045,bottom,y))
 }
 depth(id,x,y){
  const lower=this.smooth(.43,.98,y);
  if(id<2)return clamp(.08+.60*lower+.47*Math.pow(Math.abs(x-.5)*2,1.5)*this.smooth(.18,.72,y),0,1);
  let edge=this.smooth(.22,.48,Math.abs(x-.53)),ceiling=1-this.smooth(.05,.33,y);
  let front=Math.max(this.smooth(.53,1,y),edge*.78,ceiling*.48);
  const win=this.windowMask(id,x,y);return (.28+.61*front)*(1-win)+.075*win
 }
 maskLayer(img,mask){
  const w=864,h=486,a=document.createElement('canvas');a.width=w;a.height=h;
  const c=a.getContext('2d');c.drawImage(img,0,0,w,h);
  const pixels=c.getImageData(0,0,w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const ix=(y*w+x)*4;pixels.data[ix+3]=Math.round(255*clamp(mask(x/(w-1),y/(h-1),pixels.data[ix],pixels.data[ix+1],pixels.data[ix+2]),0,1))
  }
  c.putImageData(pixels,0,0);return a
 }
 portalTexture(img,art=false,soft=false){
  const size=art?640:864,a=document.createElement('canvas');a.width=a.height=size;
  const c=a.getContext('2d'),crop=Math.min(img.width,img.height)*(art?.97:1);
  if(soft){ // Produce a true low-frequency, soft-focus version once, rather than tiny live images.
   const tiny=document.createElement('canvas');tiny.width=tiny.height=34;
   const tc=tiny.getContext('2d');tc.drawImage(img,(img.width-crop)/2,(img.height-crop)/2,crop,crop,0,0,34,34);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.filter='blur(11px)';c.drawImage(tiny,0,0,size,size);c.filter='none'
  }else c.drawImage(img,(img.width-crop)/2,(img.height-crop)/2,crop,crop,0,0,size,size);
  c.globalCompositeOperation='destination-in';
  const g=c.createRadialGradient(size/2,size/2,size*.365,size/2,size/2,size*.499);
  g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,size,size);
  return a
 }
 async loadPhotos(){
  try{
   this.photos=await this.loadImages(this.photoPaths());
   this.layers=this.photos.slice(0,4).map((img,id)=>[
    this.maskLayer(img,(x,y)=>this.smooth(.24,.56,this.depth(id,x,y))*.72),
    this.maskLayer(img,(x,y)=>this.smooth(.52,.84,this.depth(id,x,y))*.93)
   ]);
   this.windows=[2,3].map(id=>{
    const a=document.createElement('canvas');a.width=864;a.height=486;const c=a.getContext('2d');
    c.drawImage(this.photos[id%2],0,0,864,486);c.globalAlpha=.30;c.drawImage(this.photos[4+id%2],0,0,864,486);c.globalAlpha=1;
    return this.maskLayer(a,(x,y)=>this.windowMask(id,x,y))
   });
   this.ribbonLayers=this.photos.slice(4,6).map(img=>this.maskLayer(img,(x,y,r,g,b)=>this.smooth(.09,.50,(r*.26+g*.55+b*.19)/255)*.80));
   this.dream=this.photos.slice(0,6).map(img=>this.portalTexture(img));this.dreamSoft=this.photos.slice(0,6).map(img=>this.portalTexture(img,false,true));
   this.imaginedLayers=this.photos.slice(6).map(img=>{const a=document.createElement("canvas");a.width=864;a.height=486;const ctx=a.getContext("2d");const scale=Math.max(864/img.width,486/img.height);ctx.drawImage(img,(864-img.width*scale)/2,(486-img.height*scale)/2,img.width*scale,img.height*scale);return this.maskLayer(a,(x,y)=>this.smooth(.42,.95,Math.max(y,Math.abs(x-.5)*1.25))*.75)});
   this.photoReady=true;this.onPhotos(true);if(this.paused)this.draw()
  }catch{this.photoFailed=true;this.onPhotos(false)}
 }
 async loadArtwork(){
  try{
   const images=await this.loadImages(Array.from({length:8},(_,i)=>'sonic-deck-mobile-assets/wilf-0'+(i+1)+'.webp'));
   this.art=images.map(img=>this.portalTexture(img,true,false));this.artSoft=images.map(img=>this.portalTexture(img,true,true));
   this.artReady=true;this.onArtwork(true);if(this.paused)this.draw()
  }catch{this.artFailed=true;this.onArtwork(false)}
 }
 resize(){
  let r=this.canvas.getBoundingClientRect();if(!r.width||!r.height)return;
  let scale=Math.min(1,Math.sqrt((r.width<750?430000:820000)*this.quality*this.quality/(r.width*r.height)));
  this.canvas.width=Math.max(2,Math.round(r.width*scale));this.canvas.height=Math.max(2,Math.round(r.height*scale));this.draw()
 }
 start(){if(this.raf||this.paused||document.hidden||!this.visible)return;this.last=0;this.lastDraw=0;this.raf=requestAnimationFrame(this.loop)}
 setPaused(value){this.paused=value;if(value){cancelAnimationFrame(this.raf);this.raf=0;if(this.transition){this.applyScene(this.transition.mode,this.transition.seed);this.fade=1;this.transition=null;this.draw()}}else this.start()}
 setSpeed(value){this.speed=clamp(Number(value)||.5,.15,1.5)}
 applyScene(mode,seed){if(mode>=3&&(this.mode!==mode||this.seed!==seed))this.zoomTime=0;this.mode=mode;this.seed=seed}
 change(mode,seed=0,immediate=false){if(immediate||this.paused){this.applyScene(mode,seed);this.transition=null;this.fade=1;this.draw()}else{this.transition={mode,seed,elapsed:0,from:this.fade,changed:false};this.start()}}
 loop(ms){
  this.raf=0;if(this.paused||document.hidden||!this.visible)return;
  const dt=this.last?Math.min(.13,(ms-this.last)/1000):0;this.last=ms;const rate=this.mode===4?.15:this.speed;this.time+=dt*rate;if(this.mode>=3)this.zoomTime+=dt*rate;
  if(this.transition){const tr=this.transition;tr.elapsed+=dt;if(tr.elapsed<1.3)this.fade=tr.from*(1-tr.elapsed/1.3);else{if(!tr.changed){this.applyScene(tr.mode,tr.seed);tr.changed=true}this.fade=Math.min(1,(tr.elapsed-1.3)/1.7);if(this.fade>=1)this.transition=null}}
  if(ms-this.lastDraw>40){
   this.lastDraw=ms;const start=performance.now();this.draw();this.renderTotal+=performance.now()-start;this.renderSamples++;
   if(this.renderSamples>=32){if(this.renderTotal/this.renderSamples>37&&this.quality>.62){this.quality*=.85;this.resize()}this.renderSamples=0;this.renderTotal=0}
  }this.raf=requestAnimationFrame(this.loop)
 }
 gradient(x0,y0,x1,y1,stops){const g=this.ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(([p,c])=>g.addColorStop(p,c));return g}
 glow(x,y,r,colour){const c=this.ctx,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,colour);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 // Camera projections of softly separated layers. Unlike a single pan/zoom,
 // each plane has a distinct position, scale and movement.
 coverImage(img,w,h,scale=1,dx=0,dy=0,angle=0,alpha=1){
  const c=this.ctx,aspect=img.width/img.height,sw=Math.max(w,h*aspect)*scale,sh=sw/aspect;
  c.save();c.globalAlpha=alpha;c.translate(w/2+dx,h/2+dy);if(angle)c.rotate(angle);
  c.drawImage(img,-sw/2,-sh/2,sw,sh);c.restore();
 }
 relief(w,h,t,id){
  const c=this.ctx,travel=.5+.5*sin(t*.072+this.seed*.62),dx=sin(t*.074+this.seed*.45)*w*.028,dy=cos(t*.053)*h*.036;
  c.fillStyle='#111f32';c.fillRect(0,0,w,h);
  this.coverImage(this.photos[id],w,h,1.07+.036*travel,dx*.35,dy*.35);
  if(id>=2){
   this.coverImage(this.windows[id-2],w,h,1.07+.036*travel,dx*.35,dy*.35,0,.24+.17*sin(t*.052+id));
  }
  this.coverImage(this.layers[id][0],w,h,1.085+.059*travel,dx*.68,dy*.68);
  this.coverImage(this.layers[id][1],w,h,1.10+.102*travel,dx*1.05,dy*1.05);
  if(id<2){
   const colour=id===0?'rgba(130,177,200,':'rgba(224,167,122,';
   for(let i=0;i<5;i++){
    let x=w*(.5+.39*sin(t*(.021+i*.004)+i*1.6)),y=h*(.51+i*.086+.04*sin(t*.037+i));
    const radius=h*(.17+i*.035);
    c.save();c.translate(x,y);c.scale(2.4,.48);
    const g=c.createRadialGradient(0,0,0,0,0,radius);g.addColorStop(0,colour+(.065+i*.009)+')');g.addColorStop(1,'#00000000');
    c.fillStyle=g;c.fillRect(-radius,-radius,2*radius,2*radius);c.restore()
   }
  }else{
   this.glow(w*(.62+.07*sin(t*.05)),h*.32,h*.65,'#d7ad8220');
   // Atmospheric motes at three independent perspective depths.
   for(let i=0;i<15;i++){
    let z=((i*.217+t*.008)%1),x=w*(.42+.54*((sin(i*4.9)*.5+.5))+(.045*sin(t*.07+i))*z),y=h*(.18+.43*((cos(i*8.6)*.5+.5))+.035*sin(t*.09+i));
    this.glow(x,y,h*(.003+.013*z),'rgba(222,207,167,'+(.03+.07*z)+')')
   }
  }
 }
 imagined(w,h,t,id){
  const c=this.ctx,travel=.5+.5*sin(t*.047+this.seed*.8),dx=w*.012*sin(t*.039+this.seed*.8),dy=h*.014*cos(t*.031);
  const img=this.photos[id],layer=this.imaginedLayers[id-6];
  this.coverImage(img,w,h,1.065+.032*travel,dx*.45,dy*.45);
  this.coverImage(layer,w,h,1.08+.055*travel,dx*.95,dy*.95,0,.62);
  this.glow(w*(.5+.10*sin(t*.024)),h*.31,h*.68,'rgba(244,220,170,'+(.03+.01*sin(t*.029))+')');
  if(id===8)for(let i=0;i<3;i++){c.save();c.translate(w*(.5+.2*sin(t*.025+i)),h*(.5+i*.12));c.scale(2.4,.43);this.glow(0,0,h*.21,'rgba(155,185,158,.035)');c.restore()}
 }
 abstract(w,h,t){
  const c=this.ctx,style=this.seed%6,idx=this.seed%2,p=this.photos[4+idx],q=this.photos[5-idx],phase=t*.072;
  c.fillStyle='#101e30';c.fillRect(0,0,w,h);
  const energy=style===0?1:style===1?1.35:style===2?1.15:style===3?.7:1.55;
  this.coverImage(p,w,h,1.14+.045*sin(phase*.44)*energy,w*.036*sin(phase*.37)*energy,h*.029*cos(phase*.39),.035*sin(phase*.67)*energy);
  c.save();c.globalCompositeOperation='screen';
  if(style===2)c.filter='hue-rotate(25deg)';
  this.coverImage(this.ribbonLayers[1-idx],w,h,1.18+.09*sin(phase*.48)*energy,w*.06*sin(phase*.37+1)*energy,h*.06*cos(phase*.39),.10*sin(phase*.53)*energy,.45+.13*sin(phase*.61));
  if(style===2)c.filter='hue-rotate(-30deg)';
  this.coverImage(this.ribbonLayers[idx],w,h,1.20+.12*cos(phase*.46),-w*.055*cos(phase*.35)*energy,h*.035*sin(phase*.46),-.055*sin(phase*.89)*energy,.30);
  c.restore();
  this.coverImage(q,w,h,1.18+.04*cos(phase*.44),w*.045*cos(phase*.35),-h*.035*sin(phase*.46),-.055*sin(phase*.81),.14);
  if(style===1){
   this.coverImage(this.photos[5],w,h,1.15+.09*sin(phase*.5),-w*.08*cos(phase*.39),h*.035*sin(phase*.46),.065*sin(phase*.58),.38+.10*sin(phase*.66));
   this.glow(w*(.56+.21*sin(phase*.37)),h*.43,h*.53,'#d7a25429');
  }else if(style===2){
   c.save();c.globalCompositeOperation='screen';c.filter='hue-rotate(50deg) saturate(1.25)';
   this.coverImage(this.ribbonLayers[0],w,h,1.18+.03*cos(phase*.54),w*.035*sin(phase*.27+.4),h*.025*cos(phase*.39),-.07*sin(phase*.51),.21);c.restore();
  }else if(style===3){
   c.save();c.translate(w,0);c.scale(-1,1);
   this.coverImage(this.photos[5],w,h,1.12+.05*sin(phase*.36),w*.035*sin(phase*.4),-h*.04*cos(phase*.49),-.03*sin(phase*.45),.42+.12*sin(phase*.6));c.restore();
  }else if(style===4){
   c.save();c.globalCompositeOperation='screen';
   this.coverImage(this.ribbonLayers[1],w,h,1.40+.13*cos(phase*.48),w*.10*sin(phase*.36),h*.07*cos(phase*.49),.17*sin(phase*.32),.34);c.restore();
   this.glow(w*(.38+.16*sin(phase*.44)),h*.48,h*.51,'#8e5dc343');
   this.glow(w*(.70+.08*cos(phase*.33)),h*.36,h*.34,'#457cc32c');
   c.fillStyle='#160b382b';c.fillRect(0,0,w,h);
   this.glow(w*(.43+.15*sin(phase*.29)),h*.65,h*.60,'#4e288b37');
  }else if(style===5){
   // Hand-drawn broad luminous waves, with different movement and colour on each plane.
   c.fillStyle='#10162966';c.fillRect(0,0,w,h);
   const hues=['rgba(49,135,174,.22)','rgba(155,76,151,.21)','rgba(206,139,63,.15)','rgba(64,175,148,.17)'];
   c.save();c.globalCompositeOperation='screen';
   for(let i=0;i<8;i++){
    const y=h*(.12+i*.113+.15*sin(phase*.33+i*1.27)),wave=h*(.15+.04*sin(phase*.57+i));
    const grad=c.createLinearGradient(0,y-h*.18,w,y+h*.18);
    grad.addColorStop(0,'#00000000');grad.addColorStop(.28,hues[i%4]);grad.addColorStop(.75,hues[(i+1)%4]);grad.addColorStop(1,'#00000000');
    c.strokeStyle=grad;c.lineWidth=h*(.075+.05*sin(i+phase*.47));c.lineCap='round';
    c.beginPath();c.moveTo(-w*.1,y);c.bezierCurveTo(w*.18,y+wave,w*.42,y-wave,w*.62,y+wave*.72);c.bezierCurveTo(w*.8,y+wave*1.1,w*.94,y-wave*.9,w*1.1,y-wave*.4);c.stroke()
   }
   c.restore();
  }
 }
 zoom(w,h,t,wilf){
  const images=wilf?this.art:this.dream,soft=wilf?this.artSoft:this.dreamSoft;
  if(!images||!soft){if(this.photoReady)this.abstract(w,h,t);return}
  const c=this.ctx,side=this.seed%2===0?-1:1,arrival=this.smooth(0,wilf?7.2:7.8,t);
  const x=w/2+side*w/2*(1.09*(1-arrival)+.045*sin(t*.022)*arrival);
  const y=h/2-h/2*((.29*(1-arrival)+.06*arrival)+.04*cos(t*.027)*arrival);
  const maxR=Math.hypot(w/2+Math.abs(x-w/2),h/2+Math.abs(y-h/2))*1.40;
  const travel=t*(wilf?.088:.064),period=Math.log(wilf?4.4:3.85);
  let layer=Math.ceil(Math.log(maxR/h)/period-travel);
  c.fillStyle='#111924';c.fillRect(0,0,w,h);
  for(let i=0;i<12;i++,layer--){
   const radius=h*Math.exp(period*(layer+travel));
   if(radius<h*.052)break; // no subpixel layers; a smaller optical soft-focus region.
   const tile=((layer+this.seed)%images.length+images.length)%images.length;
   c.save();c.translate(x,y);c.rotate(.17*sin(layer*1.71)+t*.021);
   const blur=1-this.smooth(.050,.19,radius/h);
   c.drawImage(images[tile],-radius,-radius,radius*2,radius*2);
   if(blur>0){c.globalAlpha=blur;c.drawImage(soft[tile],-radius,-radius,radius*2,radius*2)}
   c.restore()
  }
  const g=c.createRadialGradient(x,y,0,x,y,h*.052);g.addColorStop(0,'#c4c9d31a');g.addColorStop(1,'#c4c9d300');
  c.fillStyle=g;c.fillRect(x-h*.052,y-h*.052,h*.104,h*.104);
  c.fillStyle=wilf?'#07102128':'#07102117';c.fillRect(0,0,w,h);
 }
 draw(){
  if(!this.ctx)return;
  const c=this.ctx,w=this.canvas.width,h=this.canvas.height,t=this.mode>=3?this.zoomTime:this.time;
  c.fillStyle='#111f32';c.fillRect(0,0,w,h);
  if(this.mode===4&&this.artReady)this.zoom(w,h,t,true);
  else if(this.photoReady){
   if(this.mode<2)this.relief(w,h,t,this.mode*2+this.seed%2);
   else if(this.mode===2)this.abstract(w,h,t);
   else if(this.mode>=5)this.imagined(w,h,t,this.mode+1);
   else this.zoom(w,h,t,false);
  }
  if(this.fade<1){c.fillStyle='rgba(8,15,27,'+(1-this.fade)+')';c.fillRect(0,0,w,h)}
 }
}
window.ElsewhereCanvas=CanvasWorlds;
})();
