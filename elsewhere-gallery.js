const $=id=>document.getElementById(id);
const art=Array.from({length:8},(_,i)=>({id:i,title:'Exhibit '+String(i+1).padStart(2,'0'),artist:'Wilf Frost',src:'sonic-deck-mobile-assets/wilf-'+String(i+1).padStart(2,'0')+'.webp'}));
const names={atrium:'Atrium',north:'Gallery I',west:'Gallery II',shop:'Gift shop',cinema:'The cinema',garden:'The garden'};
const films=[{id:'Rp7op43eUYw',title:'Light Machine'},{id:'ObaIEBai33Q',title:'Chill Out Space – Celestial Vision'},{id:'crDyjXmDb28',title:'Departures'},{id:'b_eLcfwnf6Y',title:'Film 4'}];
const places={atrium:[0,0,0],north:[0,-12,0],west:[-13,0,Math.PI/2],shop:[13,0,-Math.PI/2],cinema:[0,12,Math.PI],garden:[0,-30.5,0]};
let THREE,scene,camera,renderer,started=false,room='atrium',yaw=0,pitch=0,keys=new Set(),walls=[],targets=[],textureLoader,dialog=$('detail'),productsPromise,projected=[],outlooks=[],gardenPlants=[],gardenWater=null;
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a};
const clearMovement=()=>keys.clear();window.addEventListener('blur',clearMovement);document.addEventListener('visibilitychange',clearMovement);
function showDialog(title,content){clearMovement();dialog.classList.remove('film-view');$('detail-title').textContent=title;$('detail-body').replaceChildren(content);if(!dialog.open)dialog.showModal()}
$('detail-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(dialog.open)return;$('detail-body').replaceChildren();dialog.classList.remove('film-view')});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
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
function openProduct(p){
 const wrap=el('div','art-detail'),im=el('img');im.alt=p.title||'Product';if(safeURL(p.img))im.src=safeURL(p.img);const text=el('div');text.append(el('p','muted',p.category||''),el('h3',null,p.title||'Product'),el('p',null,p.description||''),el('p','muted',p.sold?'Sold':p.price||'See seller for price'));const url=safeURL(p.url);if(url&&!p.sold){const a=el('a','pill','View / buy from '+(p.seller||'seller')+' ↗');a.href=url;a.target='_blank';a.rel='noopener';text.append(a)}wrap.append(im,text);showDialog('The gift shop',wrap)
}
function openFilm(film){
 const frame=el('div','film-player'),iframe=el('iframe');iframe.title=film.title;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.src='https://www.youtube-nocookie.com/embed/'+film.id+'?autoplay=1&rel=0&playsinline=1';frame.append(iframe);const controls=el('div','film-switch');for(const f of films){const b=el('button','pill',f.title);b.setAttribute('aria-pressed',String(f.id===film.id));b.onclick=()=>openFilm(f);controls.append(b)}const external=el('a','pill','Open on YouTube ↗');external.href='https://www.youtube.com/watch?v='+film.id;external.target='_blank';external.rel='noopener';external.onclick=()=>dialog.close();controls.append(external);const content=document.createDocumentFragment();content.append(frame,controls);showDialog(film.title,content);dialog.classList.add('film-view')
}
function fallback(){const content=el('div'),grid=el('div','fallback-grid');for(const item of art){const b=el('button'),img=el('img');img.src=item.src;img.alt=item.artist+' '+item.title;b.append(img,el('small',null,item.title));b.onclick=()=>inspect(item);grid.append(b)}content.append(el('p','muted','Wilf Frost — the exhibition in still images.'),grid);const shop=el('button','pill','Visit the gift shop');shop.onclick=()=>openShop();content.append(shop);showDialog('Wilf Frost',content)}
$('fallback-btn').onclick=fallback;$('open-shop').onclick=()=>openShop();$('open-cinema').onclick=()=>started?goRoom('cinema'):openFilm(films[0]);$('fullscreen').onclick=()=>{try{if(document.fullscreenElement){document.exitFullscreen()?.catch(()=>{})}else{document.documentElement.requestFullscreen?.()?.catch(()=>{})}}catch{}};document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Minimise ⤡':'Fullscreen ⤢'});
function setRoom(n){if(n===room&&$('room-name').textContent===names[n])return;room=n;$('room-name').textContent=names[n];document.querySelectorAll('[data-room]').forEach(x=>x.setAttribute('aria-current',String(x.dataset.room===n)))}
function goRoom(n){if(!camera)return;const p=places[n];if(!p)return;camera.position.set(p[0],1.68,p[1]);yaw=p[2];pitch=0;setRoom(n);clearMovement()}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{if(started)goRoom(b.dataset.room);else if(b.dataset.room==='shop')openShop();else if(b.dataset.room==='cinema')openFilm(films[0]);else fallback()});
for(const b of document.querySelectorAll('[data-move]')){const k=b.dataset.move;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(k)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>keys.delete(k)))}
function inputKey(e,down){if(dialog.open||!started)return;const k=e.key.toLowerCase(),map={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};if(k==='e'&&down&&!e.repeat){pick(renderer.domElement.clientWidth/2,renderer.domElement.clientHeight/2);return}const v=map[k]||k;if('wasd'.includes(v)&&v.length===1){e.preventDefault();down?keys.add(v):keys.delete(v)}}
window.addEventListener('keydown',e=>inputKey(e,true));window.addEventListener('keyup',e=>inputKey(e,false));
function material(color,roughness=.72,metalness=0,extra={}){return new THREE.MeshStandardMaterial({color,roughness,metalness,...extra})}
let stone,wall,ceiling,wood,metal,glass,panel,plinth,softShadow,darkWall,darkFloor,amber,archStone;
function makeNoiseTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const c=canvas.getContext('2d');c.fillStyle='#b9b5aa';c.fillRect(0,0,512,512);let r=193;function rand(){r=(r*16807)%2147483647;return r/2147483647}
 for(let i=0;i<20000;i++){let x=rand()*512,y=rand()*512,g=145+Math.floor(rand()*96);c.fillStyle='rgba('+g+','+(g-3)+','+(g-9)+','+(.04+rand()*.10)+')';c.fillRect(x,y,1+rand()*2.2,1+rand()*2.2)}
 c.strokeStyle='#77726945';c.lineWidth=1.5;c.strokeRect(0,0,512,512);c.strokeStyle='#f0eee055';c.strokeRect(2,2,508,508);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function shadowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,3,64,64,63);g.addColorStop(0,'rgba(24,22,18,.30)');g.addColorStop(.55,'rgba(24,22,18,.14)');g.addColorStop(1,'rgba(24,22,18,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function box(w,h,d,x,y,z,mat,{collide=false,parent=scene,shadow=true}={}){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);if(collide)walls.push({mesh:m,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});return m}
function floor(w,d,x,z,mat=stone){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);m.receiveShadow=true;scene.add(m)}
function wallAt(x,z,w,d,mat=wall){return box(w,7.4,d,x,3.7,z,mat,{collide:true})}
function horizontal(z,x0,x1,gap=0){if(!gap)return wallAt((x0+x1)/2,z,x1-x0,.30);const mid=(x0+x1)/2;wallAt((x0+mid-gap/2)/2,z,mid-gap/2-x0,.30);wallAt((mid+gap/2+x1)/2,z,x1-mid-gap/2,.30);box(gap,2.1,.30,mid,6.35,z,wall)}
function vertical(x,z0,z1,gap=0){if(!gap)return wallAt(x,(z0+z1)/2,.30,z1-z0);const mid=(z0+z1)/2;wallAt(x,(z0+mid-gap/2)/2,.30,mid-gap/2-z0);wallAt(x,(mid+gap/2+z1)/2,.30,z1-mid-gap/2);box(.30,2.1,gap,x,6.35,mid,wall)}
function makePlane(w,h,mat,x,y,z,rot=0,parent=scene){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=rot;parent.add(m);return m}
function lightAt(x,z,power=85){const l=new THREE.PointLight(0xffedcd,power,20,2);l.position.set(x,6.45,z);scene.add(l)}
function tube(points,radius,mat,parent=scene){const curve=new THREE.CatmullRomCurve3(points);const m=new THREE.Mesh(new THREE.TubeGeometry(curve,64,radius,10,false),mat);m.castShadow=false;m.receiveShadow=true;parent.add(m);return m}
function vaultSurface(x,z,w,d,a,b,mat){const v=[],ind=[],uv=[],n=48;for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;for(const end of [-1,1]){v.push(x+w*.5*Math.cos(t),4.8+3.1*Math.sin(t),z+end*d*.5);uv.push(i/n,(end+1)/2)}if(i<n){const k=i*2;ind.push(k,k+1,k+2,k+1,k+3,k+2)}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat);m.receiveShadow=true;m.castShadow=mat!==panel;scene.add(m);return m}
function overhead(x,z,w,d,dark=false){
 const roof=dark?darkWall:ceiling;vaultSurface(x,z,w,d,0,Math.PI*.40,roof);vaultSurface(x,z,w,d,Math.PI*.60,Math.PI,roof);vaultSurface(x,z,w,d,Math.PI*.40,Math.PI*.60,dark?darkWall:panel);
 for(let offset=-d*.5+1;offset<d*.5;offset+=3.1){const points=Array.from({length:25},(_,i)=>{const a=i/24*Math.PI;return new THREE.Vector3(x+(w*.5-.16)*Math.cos(a),4.72+3.03*Math.sin(a),z+offset)});tube(points,dark?.065:.18,dark?darkWall:archStone);if(!dark){const p=points.map(v=>new THREE.Vector3(v.x,v.y-.19,v.z));tube(p,.026,amber)}}
 if(!dark){lightAt(x,z-4);lightAt(x,z+4)}
}
function archPortal(x,z,rot,gap=5.2,dark=false){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);let inner=gap/2-.1,outer=inner+.65,spring=2.85,ri=2.2,ro=2.8;const shape=new THREE.Shape();shape.moveTo(-outer,0);shape.lineTo(-outer,spring);shape.absellipse(0,spring,outer,ro,Math.PI,0,true);shape.lineTo(outer,0);shape.lineTo(inner,0);shape.lineTo(inner,spring);shape.absellipse(0,spring,inner,ri,0,Math.PI,false);shape.lineTo(-inner,0);shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.65,bevelEnabled:true,bevelSize:.095,bevelThickness:.085,bevelSegments:3,steps:1,curveSegments:32});geo.translate(0,0,-.325);const frame=new THREE.Mesh(geo,dark?darkWall:archStone);frame.castShadow=true;frame.receiveShadow=true;g.add(frame);
 const line=[];for(let i=0;i<=40;i++){const a=Math.PI-i*Math.PI/40;line.push(new THREE.Vector3((inner+.06)*Math.cos(a),spring+(ri+.06)*Math.sin(a),.40))}tube(line,.032,amber,g)
}
function floatingRibbon(points,width,thickness,mat){const path=new THREE.CatmullRomCurve3(points);const v=[],idx=[],n=90;for(let i=0;i<=n;i++){const t=i/n,p=path.getPoint(t),d=path.getTangent(t),side=new THREE.Vector3(-d.z,0,d.x).normalize();for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){v.push(p.x+side.x*a*width/2,p.y+b*thickness/2,p.z+side.z*a*width/2)}if(i<n){const k=i*4;for(let j=0;j<4;j++){const m=(j+1)%4;idx.push(k+j,k+m,k+4+j,k+m,k+4+m,k+4+j)}}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();const a=new THREE.Mesh(geo,mat);a.castShadow=true;a.receiveShadow=true;scene.add(a);tube(path.getPoints(70).map(p=>p.clone().add(new THREE.Vector3(0,-thickness*.52,0))),.038,amber)}
function sculptedAtrium(){floatingRibbon([[-9,5.2,5],[-5,5.8,2],[-1,6.65,-2],[3,6.05,-5],[8,5.1,-5]].map(p=>new THREE.Vector3(...p)),1.6,.24,archStone);floatingRibbon([[9,4.7,6],[5,5.3,2],[1,5.75,-1],[-4,5.3,-4],[-8,4.7,-6]].map(p=>new THREE.Vector3(...p)),1.15,.22,archStone)}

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
function photoSurface(mesh,url,w,h,kind){
 const src=safeURL(url);if(!src)return;const mat=mesh.material;
 textureLoader.load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const ratio=t.image.width/t.image.height,target=w/h;
 // Fit complete product image inside its display face without stretching.
 if(kind==='product'){if(ratio>target)mesh.scale.y=target/ratio;else mesh.scale.x=ratio/target}
 else if(ratio>target){t.repeat.x=target/ratio;t.offset.x=(1-t.repeat.x)/2}else{t.repeat.y=ratio/target;t.offset.y=(1-t.repeat.y)/2}
 mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true
 },undefined,()=>{
  // Cross-origin artwork may be displayed by the browser even when WebGL disallows sampling. Project an ordinary image precisely onto its 3D display.
  const img=el('img','projected-image');img.src=src;img.alt='';img.draggable=false;img.style.objectFit=kind==='product'?'contain':'cover';$('view').append(img);projected.push({mesh,img,w,h,kind});
 })
}
function updateProjected(){
 if(!projected.length)return;scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);const rect=renderer.domElement.getBoundingClientRect(),width=rect.width,height=rect.height;const ray=new THREE.Raycaster(),centre=new THREE.Vector3(),normal=new THREE.Vector3(),v=new THREE.Vector3();const blockers=walls.map(b=>b.mesh).filter(Boolean);
 for(const a of projected){const {mesh,img,w,h,kind}=a;const hide=()=>{img.style.display='none'};if((kind==='product'&&room!=='shop')||(kind==='film'&&room!=='cinema')){hide();continue}
  mesh.getWorldPosition(centre);normal.set(0,0,1).transformDirection(mesh.matrixWorld);v.copy(camera.position).sub(centre);const distance=v.length();if(normal.dot(v)<.40||distance<.75||distance>35){hide();continue}
  ray.set(camera.position,centre.clone().sub(camera.position).normalize());const hit=ray.intersectObjects(blockers,false)[0];if(hit&&hit.distance<distance-.10){hide();continue}
  const corner=(x,y)=>{const world=mesh.localToWorld(new THREE.Vector3(x,y,0)),p=world.clone().project(camera),view=world.clone().applyMatrix4(camera.matrixWorldInverse);return [(p.x+1)*width/2,(1-p.y)*height/2,p.z,view.z]};
  const A=corner(-w/2,h/2),B=corner(w/2,h/2),C=corner(w/2,-h/2),D=corner(-w/2,-h/2),q=[A,B,C,D];if(q.some(p=>p[3]>-.4||p[2]<-1||p[2]>1||!Number.isFinite(p[0])||!Number.isFinite(p[1]))||Math.max(...q.map(p=>p[0]))<0||Math.min(...q.map(p=>p[0]))>width||Math.max(...q.map(p=>p[1]))<0||Math.min(...q.map(p=>p[1]))>height){hide();continue}
  // Four projected corners define a homography, not an affine approximation. This prevents skewed or exploding shelf images when viewed obliquely.
  const dx1=B[0]-C[0],dx2=D[0]-C[0],dx3=A[0]-B[0]+C[0]-D[0],dy1=B[1]-C[1],dy2=D[1]-C[1],dy3=A[1]-B[1]+C[1]-D[1],det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.01){hide();continue}
  const g=(dx3*dy2-dx2*dy3)/det,j=(dx1*dy3-dx3*dy1)/det;if([1+g,1+j,1+g+j].some(n=>n<.08||!Number.isFinite(n))){hide();continue}
  const ax=B[0]-A[0]+g*B[0],bx=D[0]-A[0]+j*D[0],ay=B[1]-A[1]+g*B[1],by=D[1]-A[1]+j*D[1];const matrix=[ax/100,ay/100,0,g/100,bx/100,by/100,0,j/100,0,0,1,0,A[0],A[1],0,1];if(matrix.some(n=>!Number.isFinite(n))){hide();continue}img.style.display='block';img.style.zIndex=String(1000-Math.round(distance*20));img.style.transform='matrix3d('+matrix.join(',')+')';
 }
}
function productShelf(x,z,rot,title,items){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);const shelfMat=wood;const count=4,spacing=1.47;const width=count*spacing+.45;const base=box(width,.32,1.10,0,.16,0,shelfMat,{parent:g});const rotated=Math.abs(Math.sin(rot))>.5;walls.push({mesh:base,x0:x-(rotated?1.10:width)/2,x1:x+(rotated?1.10:width)/2,z0:z-(rotated?width:1.10)/2,z1:z+(rotated?width:1.10)/2});box(width,3.8,.12,0,2.1,-.46,archStone,{parent:g});
 for(let row=0;row<2;row++){const y=.67+row*1.52;box(width,.11,1.02,0,y,0,shelfMat,{parent:g});box(width,.035,.055,0,y+.045,.51,amber,{parent:g,shadow:false});for(let col=0;col<count;col++){const p=items[row*count+col];if(!p)continue;const xx=(col-(count-1)/2)*spacing,yy=y+.67;
  const mat=new THREE.MeshBasicMaterial({color:0xbcb8ae,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});const size=1.10;let depth=p.category==='Art'?.055:p.category==='CDs'?.10:.20;
  const body=box(size+.045,size+.045,depth,xx,yy,.12,plinth,{parent:g,shadow:true});body.userData.product=p;targets.push(body);const photo=makePlane(size,size,mat,xx,yy,.16+depth/2,0,g);photo.userData.product=p;targets.push(photo);photoSurface(photo,p.img,size,size,'product');
  const label=makePlane(1.34,.22,new THREE.MeshBasicMaterial({map:textTexture([p.title.length>35?p.title.slice(0,32)+'…':p.title,p.sold?'Sold':p.price||'View details'],512,128),transparent:true,depthWrite:false}),xx,y-.055,.57,0,g);label.userData.product=p;targets.push(label)
 }}
 for(const xx of [-width/2,width/2])box(.13,3.8,1.12,xx,2.1,0,shelfMat,{parent:g});box(width,.19,1.09,0,4.0,0,shelfMat,{parent:g});const signmat=new THREE.MeshBasicMaterial({map:textTexture([title],1024,180),transparent:true,depthWrite:false});makePlane(width,0.68,signmat,0,4.4,.15,0,g)
}
function cinemaScreen(film,x,y,z,rot,w,h,featured=false){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);box(w+.16,h+.16,.17,0,0,0,metal,{parent:g,shadow:false});
 const mat=new THREE.MeshBasicMaterial({color:0x788782});const m=makePlane(w,h,mat,0,0,.12,0,g);m.userData.film=film;targets.push(m);photoSurface(m,'https://i.ytimg.com/vi/'+film.id+'/hqdefault.jpg',w,h,'film');
 const label=new THREE.MeshBasicMaterial({map:textTexture([film.title,featured?'CLICK TO PLAY':'PLAY FILM'],1024,256,{dark:true}),transparent:true,depthWrite:false});const l=makePlane(Math.min(w,6),.75,label,0,-h/2-.45,.14,0,g);l.userData.film=film;targets.push(l)
}
function cinema(){
 floor(20,18,0,18,darkFloor);overhead(0,18,20,18,true);wallAt(-10.15,18,.30,18,darkWall);wallAt(10.15,18,.30,18,darkWall);wallAt(0,27.15,20,.30,darkWall);archPortal(0,9,0,5.2,true);
 // Screen in the enclosed, darkened screening space; four selectable films.
 cinemaScreen(films[0],0,4.0,26.94,Math.PI,12.4,6.0,true);
 for(let i=1;i<films.length;i++){const x=i%2?-9.95:9.95,z=i===3?20.5:15.5,rot=i%2?Math.PI/2:-Math.PI/2;cinemaScreen(films[i],x,3.25,z,rot,3.7,2.08)}
 for(const z of [16.4,19.5,22.6])for(const x of [-4.6,-2.8,2.8,4.6]){box(1.46,.50,1.25,x,.53,z,wood,{collide:true});box(1.46,1.12,.22,x,.91,z-.54,darkWall);box(1.55,.10,1.31,x,.22,z,metal)}
 for(const x of [-9,-1.7,1.7,9]){box(.055,.032,17.1,x,.026,18,amber,{shadow:false})}
 for(const x of [-8.9,8.9])for(const z of [12,20,25]){let l=new THREE.PointLight(0xff9f58,3.5,5,2);l.position.set(x,1.1,z);scene.add(l)}
 const m=new THREE.MeshBasicMaterial({map:textTexture(['THE CINEMA','ELSEWHERE ON SCREEN'],1024,256,{dark:true}),transparent:true});makePlane(7,1.6,m,0,6.1,9.21,0)
}
function outlook(x,z,rot){
 const g=new THREE.Group();g.position.set(x,3.8,z);g.rotation.y=rot;scene.add(g);
 const frame=box(6.6,4.0,.13,0,0,.045,metal,{parent:g,shadow:false});const mat=new THREE.MeshBasicMaterial({color:0x9caea6});
 const im=makePlane(6.36,3.78,mat,0,0,.125,0,g);
 const shift={value:new THREE.Vector2()},windowCenter=x<0?-.04:.04;
 // View-dependent depth reprojection: distant canopy stays slower than nearby trunks and forest floor.
 mat.onBeforeCompile=shader=>{shader.uniforms.uWindowMotion=shift;shader.fragmentShader='uniform vec2 uWindowMotion;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
 #ifdef USE_MAP
 vec2 q=vMapUv;
 float front=max((1.-smoothstep(.02,.47,q.y)),smoothstep(.15,.48,abs(q.x-.5))*.75);
 float depth=.24+.76*front;
 vec2 p=q-uWindowMotion*depth;
 vec4 sampledDiffuseColor=texture2D(map,clamp(p,vec2(.002),vec2(.998)));
 diffuseColor*=sampledDiffuseColor;
 #endif
 `)};mat.customProgramCacheKey=()=> 'elsewhere-forest-parallax-v1';
 outlooks.push({group:g,shift});
 textureLoader.load('assets/images/elsewhere-forest.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;const ratio=t.image.width/t.image.height,target=6.36/3.78;const rx=(ratio>target?target/ratio:1)*.84,ry=(ratio<target?ratio/target:1)*.84;t.repeat.set(rx,ry);t.offset.set((1-rx)/2+windowCenter,(1-ry)/2);mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true});
 for(const x of [-2.12,0,2.12])box(.045,3.8,.05,x,0,.16,metal,{parent:g,shadow:false});
 box(6.48,.055,.05,0,-.8,.16,metal,{parent:g,shadow:false});
}
function updateOutlooks(){for(const {group,shift} of outlooks){const pos=group.worldToLocal(camera.position.clone());if(pos.z<.4)continue;const d=Math.max(2.5,pos.z);shift.value.set(THREE.MathUtils.clamp(pos.x/d,-1.2,1.2)*.045,THREE.MathUtils.clamp((pos.y-.3)/d,-1.2,1.2)*.035)}}

function gardenGroundTexture(kind){
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');let seed=731;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 ctx.fillStyle=kind==='grass'?'#627b3b':'#b9aa89';ctx.fillRect(0,0,512,512);
 for(let i=0;i<47000;i++){const x=rand()*512,y=rand()*512,L=rand();ctx.fillStyle=kind==='grass'?(L<.33?'#354e2e':L<.67?'#8c9b50':'#a7a268'):(L<.34?'#8f826b':L<.68?'#dbcfac':'#a89b81');ctx.globalAlpha=.32+rand()*.45;ctx.fillRect(x,y,kind==='grass'?1+rand()*1.8:1+rand()*3,kind==='grass'?2+rand()*5:1+rand()*2.5)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function gardenPath(points,width,mat,closed=false){
 const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,.025,z)),closed);const n=closed?160:60,vs=[],uv=[],idx=[];
 for(let i=0;i<=n;i++){const u=i/n,p=curve.getPointAt(u),t=curve.getTangentAt(u);for(const d of [-1,1]){const x=p.x+t.z*width*.5*d,z=p.z-t.x*width*.5*d;vs.push(x,.025,z);uv.push(x/2,z/2)}if(i<n){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;scene.add(mesh)
}
function buildGarden(){
 const grassTex=gardenGroundTexture('grass');grassTex.repeat.set(16,12);
 const lawn=material(0xffffff,.98,0,{map:grassTex});floor(42,30.5,0,-42.25,lawn);
 const farLawn=new THREE.Mesh(new THREE.PlaneGeometry(90,60),lawn);farLawn.rotation.x=-Math.PI/2;farLawn.position.set(0,-.055,-46);scene.add(farLawn);
 const gravel=material(0xffffff,.94,0,{map:gardenGroundTexture('gravel'),side:THREE.DoubleSide});
 const loop=Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;return [8.8*Math.sin(a),-44+10.3*Math.cos(a)]});
 gardenPath(loop,2.7,gravel,true);gardenPath([[0,-27.1],[0,-30.8],[0,-33.95]],2.8,gravel);
 gardenPath([[-8.75,-44],[-11.8,-44.5],[-14,-48],[-15,-52.7]],2.1,gravel);
 gardenPath([[8.75,-44],[12,-44.4],[14.5,-39],[15,-34]],2.1,gravel);
 gardenPath([[0,-54.1],[0,-55.65]],2.2,gravel);
 const coping=material(0xc4bda9,.82);const rim=Array.from({length:97},(_,i)=>{const a=i/96*2*Math.PI;return new THREE.Vector3(5.43*Math.sin(a),.12,-44+7.43*Math.cos(a))});tube(rim,.15,coping);
 const pondGeo=new THREE.CircleGeometry(1,96);const uniforms={uTime:{value:0}};
 const pondMat=new THREE.ShaderMaterial({uniforms,vertexShader:'varying vec2 vUV; varying vec3 vWorld; void main(){vUV=uv; vWorld=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);}',fragmentShader:`varying vec2 vUV; varying vec3 vWorld; uniform float uTime;
 void main(){vec2 p=vWorld.xz; float a=sin(dot(p,vec2(2.4,1.2))+uTime*.68);float b=sin(dot(p,vec2(-1.3,3.8))-uTime*.52);float c=sin(dot(p,vec2(5.0,-2.9))+uTime*.86);
 vec3 n=normalize(vec3(.045*a+.014*c,1.,.04*b+.016*c));vec3 v=normalize(cameraPosition-vWorld);float f=pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec3 col=mix(vec3(.055,.20,.16),vec3(.39,.55,.60),.45*f+.16);float gleam=pow(max(0.,dot(reflect(-normalize(vec3(-.6,.8,.25)),n),v)),72.);col+=vec3(.50,.40,.23)*gleam;col+=.012*(a+b);
 gl_FragColor=vec4(col,1.); 
 #include <colorspace_fragment>
 }`});
 const pond=new THREE.Mesh(pondGeo,pondMat);pond.rotation.x=-Math.PI/2;pond.scale.set(5.34,7.34,1);pond.position.set(0,.045,-44);scene.add(pond);gardenWater=uniforms.uTime;
 // The distant photograph is set on a large curved horizon, not attached to the camera.
 const panoramaMat=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.BackSide,toneMapped:false});
 const panorama=new THREE.Mesh(new THREE.CylinderGeometry(44,44,43,72,1,true,Math.PI/2,Math.PI),panoramaMat);panorama.position.set(0,17,-43);scene.add(panorama);
 const path='assets/images/elsewhere-garden-';
 textureLoader.load(path+'panorama.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;panoramaMat.map=t;panoramaMat.needsUpdate=true});
 const plants={
 maple:[[-16,-32,7.9],[16,-36,8.0],[-18,-48,8.2],[15.4,-52,7.2],[-9,-56,6.6],[18,-56,8.1]],
 cypress:[[-19,-35,7.7],[-19.5,-41,8.4],[-20,-53,7.2],[-17,-56,7.9],[-13,-56.5,7.0],[11,-56.7,7.8],[18.5,-48,8.6],[19.4,-41,7.2],[18.5,-32,6.5],[7.3,-57,6.6]],
 boxwood:[[-10.8,-34.9,1.35],[-13,-36.8,1.65],[-16,-41,1.8],[-12.6,-49.8,1.25],[-7,-55,1.7],[5.3,-55.5,1.8],[11.3,-52,1.6],[15,-45.9,1.45],[12,-36,1.7],[7.8,-31.6,1.3],[-7.6,-31.6,1.3],[-17.8,-55,1.55]],
 flowers:[[-5.7,-32.3,1.15],[-7.6,-33,1.1],[-11.9,-34.2,1.3],[-12.6,-41.8,1.45],[-7.9,-50.5,1.1],[-11,-53.8,1.35],[-17.5,-50.9,1.5],[9.2,-50.6,1.3],[6.1,-54.8,1.1],[12.6,-55,1.4],[16.4,-48,1.5],[15.1,-39.2,1.3],[11.4,-34.5,1.3],[5.7,-32.3,1.1],[-18.3,-37.4,1.3],[19,-53,1.35]]
 };
 for(const [kind,positions] of Object.entries(plants)){
  textureLoader.load(path+kind+'.webp',t=>{
   t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
   const mat=new THREE.MeshBasicMaterial({map:t,alphaTest:.37,side:THREE.DoubleSide,toneMapped:false});
   const ratio=t.image.width/t.image.height;
   for(let i=0;i<positions.length;i++){const [x,z,height]=positions[i],w=height*ratio;const mesh=makePlane(w,height,mat,x,height*.5-.035,z);mesh.rotation.y=Math.atan2(-x,-30-z);gardenPlants.push(mesh);floorShadow(x,z,Math.max(1.6,w*.84),Math.max(1.2,w*.47));if(kind==='maple'||kind==='cypress'){const collision=kind==='maple'?.44:.52;walls.push({mesh,x0:x-collision,x1:x+collision,z0:z-collision,z1:z+collision})}}
  });
 }
 // Actual furniture and planters occupy the walkable garden.
 bench(-12.4,-39,true);bench(12.1,-49,true);bench(-4.2,-55.2);bench(4.2,-32.1);
 const planterMat=material(0xb7aa94,.84);
 for(const x of [-3.6,3.6]){const pot=new THREE.Mesh(new THREE.CylinderGeometry(.63,.48,.66,32),planterMat);pot.position.set(x,.33,-29.4);pot.castShadow=true;pot.receiveShadow=true;scene.add(pot);walls.push({mesh:pot,x0:x-.58,x1:x+.58,z0:-30,z1:-28.8});}
 textureLoader.load(path+'boxwood.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;const mat=new THREE.MeshBasicMaterial({map:t,alphaTest:.37,side:THREE.DoubleSide,toneMapped:false});for(const x of [-3.6,3.6]){const mesh=makePlane(1.3,1.15,mat,x,1.17,-29.4);gardenPlants.push(mesh)}});
 sign(['ELSEWHERE'],0,6.25,-27.39,Math.PI,4.7,1);
}
function updateGarden(now){
 if(camera.position.z>-18)return;
 if(gardenWater)gardenWater.value=now*.001;
 for(const p of gardenPlants)p.rotation.y=Math.atan2(camera.position.x-p.position.x,camera.position.z-p.position.z);
}

function build(){
 stone=material(0xffffff,.28,.10,{map:makeNoiseTexture()});const plaster=makeNoiseTexture();plaster.repeat.set(4,4);wall=material(0xf0e3d1,.84,0,{map:plaster});ceiling=material(0xeee5d7,.76,0,{side:THREE.DoubleSide});archStone=material(0xe6d2b7,.55,0,{map:plaster});wood=material(0x926a48,.45);metal=material(0x323837,.34,.50);plinth=material(0xe1ddce,.67);panel=new THREE.MeshBasicMaterial({color:0xfff6df,side:THREE.DoubleSide});amber=new THREE.MeshBasicMaterial({color:0xffd49a});darkWall=material(0x171b20,.94,0,{side:THREE.DoubleSide});darkFloor=material(0x15191e,.89);softShadow=new THREE.MeshBasicMaterial({map:shadowTexture(),transparent:true,depthWrite:false});
 for(const [x,z] of [[0,0],[0,-18],[-20,0],[20,0]]){floor(20,18,x,z);overhead(x,z,20,18)}
 horizontal(9.15,-30,-10);horizontal(9.15,10,30);horizontal(9,-10,10,5.2);horizontal(-27.15,-10,10,5.2);archPortal(0,-27.15,0);vertical(-10.15,-27,-9);vertical(10.15,-27,-9);
 horizontal(-9.15,-30,-10);horizontal(-9.15,10,30);vertical(-30.15,-9,9);vertical(30.15,-9,9);
 horizontal(-9,-10,10,5.2);vertical(-10,-9,9,5.2);vertical(10,-9,9,5.2);archPortal(0,-9,0);archPortal(-10,0,Math.PI/2);archPortal(10,0,-Math.PI/2);sculptedAtrium();
 for(const x of [-7,7])for(const z of [-5,5]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.28,.50,5.3,36),archStone);p.position.set(x,2.65,z);p.castShadow=true;p.receiveShadow=true;scene.add(p);walls.push({mesh:p,x0:x-.45,x1:x+.45,z0:z-.45,z1:z+.45});floorShadow(x,z,1.8,1.8)}
 sign(['ELSEWHERE','WILF FROST · EXHIBITION'],0,5.55,-8.81,0,7.5,1.7);
 sign(['GALLERY I','WILF FROST'],1,5.9,-9.19,Math.PI,4,1.1);
 sign(['GALLERY II'], -9.81,5.75,0,Math.PI/2,4.8,1.1);
 sign(['GIFT SHOP'],9.81,5.75,0,-Math.PI/2,4.8,1.1);
 outlook(-6.1,8.78,Math.PI);outlook(6.1,8.78,Math.PI);sign(['THE CINEMA'],0,6.25,8.78,Math.PI,5,1.1);
 sign(['THE GARDEN'],0,6.28,-26.91,0,4.7,1.0);artFrame(art[0],-5,-26.91,0);artFrame(art[1],5,-26.91,0);artFrame(art[2],-9.91,-18,Math.PI/2);artFrame(art[3],9.91,-18,-Math.PI/2);
 artFrame(art[4],-29.91,-4,Math.PI/2);artFrame(art[5],-29.91,4,Math.PI/2);artFrame(art[6],-20,-8.91,0);artFrame(art[7],-20,8.91,Math.PI);
 bench(0,-20);bench(-22,0,true);bench(-4.3,2,true);bench(4.3,2,true);
 sign(['The gift shop','ORIGINAL ART · MUSIC · MERCHANDISE'],20,4.5,-8.97,0,8,1.6);
 getProducts().then(products=>{
 const artProducts=products.filter(p=>p.category==='Art'),others=products.filter(p=>p.category!=='Art');
 productShelf(28.9,-4.4,-Math.PI/2,'Original artwork',artProducts.slice(0,8));
 productShelf(28.9,4.0,-Math.PI/2,'More Wilf Frost',artProducts.slice(8,16));
 productShelf(20,-7.7,0,'Music & merchandise',others.slice(0,8));
 productShelf(20,7.7,Math.PI,'Editions & collections',others.slice(8,16));
 renderer.shadowMap.needsUpdate=true
 });bench(20,3);cinema();buildGarden();
 // Architectural sky: a single soft directional source and diffuse environmental fill.
 const hemi=new THREE.HemisphereLight(0xeef4fd,0x887663,1.35);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff2d9,2.5);sun.position.set(-25,40,5);sun.target.position.set(0,0,-23);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-53,right:53,top:51,bottom:-51,near:1,far:120});sun.shadow.normalBias=.035;sun.shadow.bias=-.00015;sun.shadow.radius=3;scene.add(sun,sun.target)
}
function walkable(x,z){
 const r=.34;const garden=(x>-21+r&&x<21-r&&z>-57.5+r&&z<-27.35)||(Math.abs(x)<2.65&&z<-26.3&&z>-28.4);const inPlan=garden||(x>-10+r&&x<10-r&&z>-27+r&&z<27-r)||(x>-30+r&&x<30-r&&z>-9+r&&z<9-r);if(!inPlan)return false;
 if(garden&&(x/5.65)**2+((z+44)/7.65)**2<1)return false;
 return !walls.some(b=>x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)
}
function pick(x,y){if(dialog.open||!renderer)return;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(x/rect.width*2-1,-y/rect.height*2+1),camera);const hit=ray.intersectObjects([...targets,...walls.map(w=>w.mesh)],false)[0];if(hit?.object.userData.item)inspect(hit.object.userData.item);else if(hit?.object.userData.product)openProduct(hit.object.userData.product);else if(hit?.object.userData.film)openFilm(hit.object.userData.film);else if(hit?.object.userData.shop)openShop(hit.object.userData.shop)}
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
 const p=camera.position;setRoom(p.z<-27.35?'garden':p.x>10?'shop':p.x<-10?'west':p.z<-9?'north':p.z>9?'cinema':'atrium');updateGarden(now);updateOutlooks();renderer.render(scene,camera);updateProjected()
}
async function start(){
 try{
  try{THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js')}catch{THREE=await import('https://unpkg.com/three@0.160.1/build/three.module.js')}
  renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  scene=new THREE.Scene();scene.background=new THREE.Color(0xe1e7e5);camera=new THREE.PerspectiveCamera(73,innerWidth/innerHeight,.10,160);textureLoader=new THREE.TextureLoader();$('view').append(renderer.domElement);build();resize();window.addEventListener('resize',resize);goRoom('atrium');controls();started=true;$('loading').hidden=true;requestAnimationFrame(frame);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();started=false;$('load-status').textContent='3D graphics are unavailable on this device.';$('loading').hidden=false});
 }catch(e){console.warn('Elsewhere gallery:',e);$('load-status').textContent='3D graphics could not start. You can still browse the exhibition and shop.'}
}
start();