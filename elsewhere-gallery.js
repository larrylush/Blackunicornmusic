const $=id=>document.getElementById(id);
const art=Array.from({length:8},(_,i)=>({id:i,title:'Exhibit '+String(i+1).padStart(2,'0'),artist:'Wilf Frost',src:'sonic-deck-mobile-assets/wilf-'+String(i+1).padStart(2,'0')+'.webp'}));
const names={atrium:'Atrium',north:'Gallery I',west:'Gallery II',shop:'Gift shop'};
const places={atrium:[0,6.8,0],north:[0,-12,0],west:[-13,0,Math.PI/2],shop:[13,0,-Math.PI/2]};
let THREE,scene,camera,renderer,started=false,room='atrium',yaw=0,pitch=0,keys=new Set(),walls=[],targets=[],textureLoader,dialog=$('detail'),productsPromise;
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a};
const clearMovement=()=>keys.clear();window.addEventListener('blur',clearMovement);document.addEventListener('visibilitychange',clearMovement);
function showDialog(title,content){clearMovement();$('detail-title').textContent=title;$('detail-body').replaceChildren(content);if(!dialog.open)dialog.showModal()}
$('detail-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
function inspect(item){const a=el('div','art-detail'),im=el('img');im.src=item.src;im.alt=item.artist+' — '+item.title;const b=el('div');b.append(el('p','muted',item.artist),el('h3',null,item.title),el('p','muted','From the Wilf Frost exhibition.'));const shop=el('button','pill','Browse original art');shop.onclick=()=>openShop('Art');b.append(shop);a.append(im,b);showDialog(item.artist,a)}
function safeURL(value){try{const u=new URL(value,location.href);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}}
function getProducts(){return productsPromise??=fetch('merch.json').then(r=>{if(!r.ok)throw Error('catalogue unavailable');return r.json()}).then(a=>Array.isArray(a)?a:[]).catch(()=>[])}
async function openShop(filter='All'){
 const wrap=el('div'),tabs=el('div','shop-tabs'),grid=el('div','products');wrap.append(tabs,grid);const all=el('a','pill','Full Black Unicorn shop ↗');all.href='merch.html';wrap.append(el('p','muted','Purchase and availability are managed by the original sellers.'),all);
 for(const [label,val] of [['All','All'],['Wilf Frost art','Art'],['Music & books','Music'],['Merchandise','Merchandise']]){const b=el('button','pill',label);b.setAttribute('aria-pressed',String(filter===val));b.onclick=()=>openShop(val);tabs.append(b)}
 grid.append(el('p','muted','Loading the catalogue…'));showDialog('The gift shop',wrap);
 const products=await getProducts();if(!wrap.isConnected)return;grid.replaceChildren();
 const selected=products.filter(p=>filter==='Art'?p.category==='Art':filter==='Music'?/CD|vinyl|art & books/i.test(p.category||''):filter==='Merchandise'?/shirt|hoodie|clothing/i.test(p.category||''):p.category==='Art'||/CD|vinyl|art & books|shirt|hoodie/i.test(p.category||''));
 const ordered=filter==='All'?[...selected.filter(p=>p.category==='Art'),...selected.filter(p=>p.category!=='Art')]:selected;
 if(!ordered.length){grid.append(el('p','muted','Open the full shop to browse available products.'));return}
 for(const p of ordered.slice(0,24)){let url=safeURL(p.url);if(!url)continue;const card=el('article','product'),img=el('img');img.loading='lazy';img.alt=p.title||'Product';const source=safeURL(p.img);if(source)img.src=source;card.append(img,el('h3',null,p.title||'Product'),el('p',null,p.category||''),el('p',null,p.sold?'Sold':p.price||'See seller for price'));if(!p.sold){const a=el('a','pill','View '+(p.seller||'product')+' ↗');a.href=url;a.target='_blank';a.rel='noopener';card.append(a)}grid.append(card)}
}
function fallback(){const content=el('div'),grid=el('div','fallback-grid');for(const item of art){const b=el('button'),img=el('img');img.src=item.src;img.alt=item.artist+' '+item.title;b.append(img,el('small',null,item.title));b.onclick=()=>inspect(item);grid.append(b)}content.append(el('p','muted','Wilf Frost — the exhibition in still images.'),grid);const shop=el('button','pill','Visit the gift shop');shop.onclick=()=>openShop();content.append(shop);showDialog('Wilf Frost',content)}
$('fallback-btn').onclick=fallback;$('open-shop').onclick=()=>openShop();$('fullscreen').onclick=()=>{try{if(document.fullscreenElement){document.exitFullscreen()?.catch(()=>{})}else{document.documentElement.requestFullscreen?.()?.catch(()=>{})}}catch{}};document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Minimise ⤡':'Fullscreen ⤢'});
function setRoom(n){if(n===room&&$('room-name').textContent===names[n])return;room=n;$('room-name').textContent=names[n];document.querySelectorAll('[data-room]').forEach(x=>x.setAttribute('aria-current',String(x.dataset.room===n)))}
function goRoom(n){if(!camera)return;const p=places[n];if(!p)return;camera.position.set(p[0],1.68,p[1]);yaw=p[2];pitch=0;setRoom(n);clearMovement()}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{if(started)goRoom(b.dataset.room);else if(b.dataset.room==='shop')openShop();else fallback()});
for(const b of document.querySelectorAll('[data-move]')){const k=b.dataset.move;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(k)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>keys.delete(k)))}
function inputKey(e,down){if(dialog.open||!started)return;const k=e.key.toLowerCase(),map={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};if(k==='e'&&down&&!e.repeat){pick(renderer.domElement.clientWidth/2,renderer.domElement.clientHeight/2);return}const v=map[k]||k;if('wasd'.includes(v)&&v.length===1){e.preventDefault();down?keys.add(v):keys.delete(v)}}
window.addEventListener('keydown',e=>inputKey(e,true));window.addEventListener('keyup',e=>inputKey(e,false));
function material(color,roughness=.72,metalness=0,extra={}){return new THREE.MeshStandardMaterial({color,roughness,metalness,...extra})}
let stone,wall,ceiling,wood,metal,glass,panel,plinth,softShadow;
function makeNoiseTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const c=canvas.getContext('2d');c.fillStyle='#b9b5aa';c.fillRect(0,0,512,512);let r=193;function rand(){r=(r*16807)%2147483647;return r/2147483647}
 for(let i=0;i<20000;i++){let x=rand()*512,y=rand()*512,g=145+Math.floor(rand()*96);c.fillStyle='rgba('+g+','+(g-3)+','+(g-9)+','+(.04+rand()*.10)+')';c.fillRect(x,y,1+rand()*2.2,1+rand()*2.2)}
 c.strokeStyle='#77726945';c.lineWidth=1.5;c.strokeRect(0,0,512,512);c.strokeStyle='#f0eee055';c.strokeRect(2,2,508,508);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function shadowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,3,64,64,63);g.addColorStop(0,'rgba(24,22,18,.30)');g.addColorStop(.55,'rgba(24,22,18,.14)');g.addColorStop(1,'rgba(24,22,18,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function box(w,h,d,x,y,z,mat,{collide=false,parent=scene,shadow=true}={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);if(collide)walls.push({mesh:m,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});return m}
function floor(w,d,x,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),stone);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);m.receiveShadow=true;scene.add(m)}
function wallAt(x,z,w,d){return box(w,7.4,d,x,3.7,z,wall,{collide:true})}
function horizontal(z,x0,x1,gap=0){if(!gap)return wallAt((x0+x1)/2,z,x1-x0,.30);const mid=(x0+x1)/2;wallAt((x0+mid-gap/2)/2,z,mid-gap/2-x0,.30);wallAt((mid+gap/2+x1)/2,z,x1-mid-gap/2,.30);box(gap,2.1,.30,mid,6.35,z,wall)}
function vertical(x,z0,z1,gap=0){if(!gap)return wallAt(x,(z0+z1)/2,.30,z1-z0);const mid=(z0+z1)/2;wallAt(x,(z0+mid-gap/2)/2,.30,mid-gap/2-z0);wallAt(x,(mid+gap/2+z1)/2,.30,z1-mid-gap/2);box(.30,2.1,gap,x,6.35,mid,wall)}
function makePlane(w,h,mat,x,y,z,rot=0,parent=scene){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=rot;parent.add(m);return m}
function lightAt(x,z,power=85){const l=new THREE.PointLight(0xffedcd,power,20,2);l.position.set(x,6.45,z);scene.add(l)}
function overhead(x,z,w,d){
 // Broad luminous skylight strips flank a deep central ceiling slot.
 const wing=(w-5)/2;box(wing,.35,d,x-(w-wing)/2,7.55,z,ceiling);box(wing,.35,d,x+(w-wing)/2,7.55,z,ceiling);
 const sky=box(5,.12,d-1,x,7.88,z,panel,{shadow:false});
 for(let i=-d/2+1;i<d/2;i+=3.8)box(5.3,.16,.13,x,7.68,z+i,metal,{shadow:false});
 for(const offset of [-w*.31,w*.31]){box(.10,.09,d-1.6,x+offset,7.30,z,panel,{shadow:false})}
 lightAt(x,z-4);lightAt(x,z+4)
}
function floorShadow(x,z,w,d){let m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),softShadow);m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);scene.add(m)}
function bench(x,z,rot=false){
 const w=rot?1.2:3.8,d=rot?3.8:1.2;floorShadow(x,z,w+1.6,d+1.6);box(w,.18,d,x,.56,z,wood,{collide:true});box(rot?.9:2.9,.45,rot?2.9:.9,x,.25,z,plinth)
}
function textTexture(lines,w=1024,h=256,{dark=false}={}){
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.clearRect(0,0,w,h);ctx.fillStyle=dark?'#efe9d8':'#3e453d';ctx.textAlign='center';ctx.textBaseline='middle';
 lines.forEach((v,i)=>{ctx.font=(i===0?'400 ':'500 ')+Math.floor(i===0?h*.26:h*.115)+'px '+(i===0?'Georgia':'Arial');ctx.fillText(v,w/2,h*(lines.length===1?.5:(i===0?.37:.72)),w*.94)});
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t
}
function sign(lines,x,y,z,rot,w=5,h=1.25){const m=new THREE.MeshBasicMaterial({map:textTexture(lines),transparent:true,depthWrite:false,side:THREE.FrontSide});return makePlane(w,h,m,x,y,z,rot)}
function artFrame(item,x,z,rot){
 const g=new THREE.Group();g.position.set(x,2.75,z);g.rotation.y=rot;scene.add(g);
 let groupWidth=3.45,groupHeight=3.05;
 const imageMat=new THREE.MeshBasicMaterial({color:0xffffff});const painting=makePlane(groupWidth,groupHeight,imageMat,0,0,.105,0,g);
 const shell=box(groupWidth+.18,groupHeight+.18,.13,0,0,.025,metal,{parent:g});const mount=box(groupWidth+.06,groupHeight+.06,.035,0,0,.085,plinth,{parent:g,shadow:false});painting.userData.item=item;targets.push(painting);
 const labelMat=new THREE.MeshBasicMaterial({map:textTexture([item.title,item.artist],512,256),transparent:true,depthWrite:false});const label=makePlane(1.05,.48,labelMat,groupWidth/2+.63,-1.05,.12,0,g);label.userData.item=item;targets.push(label);
 textureLoader.load(item.src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const ratio=t.image.width/t.image.height;let w=Math.min(3.55,3.0*ratio),h=w/ratio;if(h>3){h=3;w=h*ratio}
  painting.scale.set(w/groupWidth,h/groupHeight,1);shell.scale.set((w+.18)/(groupWidth+.18),(h+.18)/(groupHeight+.18),1);mount.scale.set((w+.06)/(groupWidth+.06),(h+.06)/(groupHeight+.06),1);label.position.set(w/2+.65,-h/2+.16,.12);imageMat.map=t;imageMat.needsUpdate=true;renderer.shadowMap.needsUpdate=true
 },undefined,()=>{imageMat.color.set(0x53615a)});
 // Small accent spotlight illuminates the frame and surrounding plaster.
 const l=new THREE.SpotLight(0xffedda,40,9,Math.PI/5,.8,2);const normal=new THREE.Vector3(Math.sin(rot),0,Math.cos(rot));l.position.copy(g.position).addScaledVector(normal,2.7);l.position.y=6.9;l.target.position.copy(g.position);scene.add(l,l.target)
}
function shopDisplay(x,z,rot,title,subtitle,filter){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);floorShadow(x,z,4.2,2.7);
 box(3.5,.9,1.15,0,.45,0,wood,{parent:g});box(3.5,.08,1.2,0,.94,0,plinth,{parent:g});
 const m=new THREE.MeshBasicMaterial({map:textTexture([title,subtitle],1024,512,{dark:true}),transparent:true});const screen=makePlane(3.15,1.6,m,0,1.9,.22,0,g);screen.userData.shop=filter;targets.push(screen);
 const back=box(3.25,1.7,.07,0,1.9,.16,metal,{parent:g,shadow:false});back.userData.shop=filter;targets.push(back);
 // A couple of sculptural display objects, not purchasable inventory.
 for(let i=0;i<3;i++){const a=box(.34+.08*i,.44+.12*i,.3,-1.25+i*.42,1.18,0,plinth,{parent:g});a.rotation.y=.18*i}
}
function outlook(x,z,rot){
 const g=new THREE.Group();g.position.set(x,3.8,z);g.rotation.y=rot;scene.add(g);
 const frame=box(6.6,4.0,.13,0,0,.045,metal,{parent:g,shadow:false});const mat=new THREE.MeshBasicMaterial({color:0x9caea6});
 const im=makePlane(6.36,3.78,mat,0,0,.125,0,g);
 textureLoader.load('assets/images/elsewhere-forest.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;const ratio=t.image.width/t.image.height,target=6.36/3.78;if(ratio>target){t.repeat.x=target/ratio;t.offset.x=(1-t.repeat.x)/2}else{t.repeat.y=ratio/target;t.offset.y=(1-t.repeat.y)/2}mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true});
 for(const x of [-2.12,0,2.12])box(.045,3.8,.05,x,0,.16,metal,{parent:g,shadow:false});
 box(6.48,.055,.05,0,-.8,.16,metal,{parent:g,shadow:false});
}
function build(){
 stone=material(0xffffff,.38,.04,{map:makeNoiseTexture()});wall=material(0xddd8ca,.84);ceiling=material(0xeee9dc,.85);wood=material(0x8e6949,.58);metal=material(0x393e3a,.45,.45);plinth=material(0xe1ddce,.67);panel=new THREE.MeshBasicMaterial({color:0xfff5e1});softShadow=new THREE.MeshBasicMaterial({map:shadowTexture(),transparent:true,depthWrite:false});
 for(const [x,z] of [[0,0],[0,-18],[-20,0],[20,0]]){floor(20,18,x,z);overhead(x,z,20,18)}
 horizontal(9.15,-30,30);horizontal(-27.15,-10,10);vertical(-10.15,-27,-9);vertical(10.15,-27,-9);
 horizontal(-9.15,-30,-10);horizontal(-9.15,10,30);vertical(-30.15,-9,9);vertical(30.15,-9,9);
 horizontal(-9,-10,10,5.2);vertical(-10,-9,9,5.2);vertical(10,-9,9,5.2);
 for(const x of [-7,7])for(const z of [-5,5]){box(.52,7.4,.52,x,3.7,z,wall,{collide:true});floorShadow(x,z,1.8,1.8)}
 sign(['ELSEWHERE','WILF FROST · EXHIBITION'],0,5.55,-8.81,0,7.5,1.7);
 sign(['GALLERY I','WILF FROST'],1,5.9,-9.19,Math.PI,4,1.1);
 sign(['GALLERY II'], -9.81,5.75,0,Math.PI/2,4.8,1.1);
 sign(['GIFT SHOP'],9.81,5.75,0,-Math.PI/2,4.8,1.1);
 outlook(-5.3,8.98,Math.PI);outlook(5.3,8.98,Math.PI);sign(['The Gallery','BLACK UNICORN MUSIC'],0,6.25,8.98,Math.PI,8,1.1);
 artFrame(art[0],-5,-26.91,0);artFrame(art[1],5,-26.91,0);artFrame(art[2],-9.91,-18,Math.PI/2);artFrame(art[3],9.91,-18,-Math.PI/2);
 artFrame(art[4],-29.91,-4,Math.PI/2);artFrame(art[5],-29.91,4,Math.PI/2);artFrame(art[6],-20,-8.91,0);artFrame(art[7],-20,8.91,Math.PI);
 bench(0,-20);bench(-22,0,true);bench(-4.3,2,true);bench(4.3,2,true);
 sign(['The gift shop','ORIGINAL ART · MUSIC · MERCHANDISE'],20,4.5,-8.97,0,8,1.6);
 shopDisplay(29, -4,-Math.PI/2,'Original art','Wilf Frost','Art');shopDisplay(29,4,-Math.PI/2,'Artist merchandise','Clothing & editions','Merchandise');shopDisplay(20,-7.8,0,'Music & books','Black Unicorn Records','Music');bench(20,5);
 // Architectural sky: a single soft directional source and diffuse environmental fill.
 const hemi=new THREE.HemisphereLight(0xeef4fd,0x887663,2.0);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff2d9,2.2);sun.position.set(-14,28,12);sun.target.position.set(0,0,-6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:80});sun.shadow.normalBias=.035;sun.shadow.bias=-.00015;sun.shadow.radius=3;scene.add(sun,sun.target)
}
function walkable(x,z){
 const r=.34;const inPlan=(x>-10+r&&x<10-r&&z>-27+r&&z<9-r)||(x>-30+r&&x<30-r&&z>-9+r&&z<9-r);if(!inPlan)return false;
 return !walls.some(b=>x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)
}
function pick(x,y){if(dialog.open||!renderer)return;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(x/rect.width*2-1,-y/rect.height*2+1),camera);const hit=ray.intersectObjects([...targets,...walls.map(w=>w.mesh)],false)[0];if(hit?.object.userData.item)inspect(hit.object.userData.item);else if(hit?.object.userData.shop)openShop(hit.object.userData.shop)}
function controls(){
 const canvas=renderer.domElement;let drag=null;
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false}});
 canvas.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;if(drag.moved){const sensitivity=4.014/Math.max(500,canvas.clientWidth);yaw-=(e.clientX-drag.lastX)*sensitivity;pitch=Math.max(-1.22,Math.min(1.22,pitch-(e.clientY-drag.lastY)*sensitivity))}drag.lastX=e.clientX;drag.lastY=e.clientY});
 canvas.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.moved){const r=canvas.getBoundingClientRect();pick(e.clientX-r.left,e.clientY-r.top)}drag=null});canvas.addEventListener('pointercancel',()=>drag=null)
}
function resize(){if(!renderer)return;const w=window.innerWidth,h=window.innerHeight;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,w<700?1.45:1.8,Math.sqrt(2350000/(w*h))));renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
let last=0;
function frame(now){requestAnimationFrame(frame);if(!started||document.hidden){last=now;return}const dt=Math.min(.05,(now-(last||now))/1000);last=now;
 if(!dialog.open){const forward=Number(keys.has('w'))-Number(keys.has('s')),strafe=Number(keys.has('d'))-Number(keys.has('a'));if(forward||strafe){const v=dt*3.35/Math.max(1,Math.hypot(forward,strafe)),dx=(-Math.sin(yaw)*forward+Math.cos(yaw)*strafe)*v,dz=(-Math.cos(yaw)*forward-Math.sin(yaw)*strafe)*v;const p=camera.position;if(walkable(p.x+dx,p.z))p.x+=dx;if(walkable(p.x,p.z+dz))p.z+=dz}}
 camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);
 const p=camera.position;setRoom(p.x>10?'shop':p.x<-10?'west':p.z<-9?'north':'atrium');renderer.render(scene,camera)
}
async function start(){
 try{
  try{THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js')}catch{THREE=await import('https://unpkg.com/three@0.160.1/build/three.module.js')}
  renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  scene=new THREE.Scene();scene.background=new THREE.Color(0xe1e7e5);camera=new THREE.PerspectiveCamera(73,innerWidth/innerHeight,.08,105);textureLoader=new THREE.TextureLoader();$('view').append(renderer.domElement);build();resize();window.addEventListener('resize',resize);goRoom('atrium');controls();started=true;$('loading').hidden=true;requestAnimationFrame(frame);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();started=false;$('load-status').textContent='3D graphics are unavailable on this device.';$('loading').hidden=false});
 }catch(e){console.warn('Elsewhere gallery:',e);$('load-status').textContent='3D graphics could not start. You can still browse the exhibition and shop.'}
}
start();