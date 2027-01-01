const $=id=>document.getElementById(id);
const artworkLabels=[
 {title:'Happy in Their Skins',verified:true,source:'https://www.wilfisms.com/buy-art#comp-mj92wifb'},
 {title:'Two figures beneath a heart',verified:false},
 {title:'Two blue tree-huggers',verified:false},
 {title:'Figures embracing a tree',verified:false},
 {title:'Tattooed Angel',verified:true,source:'https://www.wilfisms.com/buy-art#comp-mj92fnjn'},
 {title:'Winged figure holding hearts',verified:false},
 {title:'Me Myself and I',verified:true,source:'https://www.wilfisms.com/currentwork'},
 {title:'Figure embracing a pale tree',verified:false}
];
const art=artworkLabels.map((a,i)=>({...a,id:i,artist:'Wilf Frost',src:'sonic-deck-mobile-assets/wilf-'+String(i+1).padStart(2,'0')+'.webp'}));

// Wilf Frost — Thames driftwood. Approximate reconstructions, enlarged to 80 cm from the
// two artist photographs. Image-space profiles deliberately exclude the photo
// background, and only the observed, painted front is photo-textured.
const driftwoodExhibits=[
 {id:'wilf-driftwood-babushkas',artist:'Wilf Frost',title:'Babushkas',verified:false,sculpture:true,src:'assets/images/wilf-driftwood-babushkas.jpg',source:'https://www.wilfisms.com/painting-on-reclaimed-materials'},
 {id:'wilf-driftwood-number-5',artist:'Wilf Frost',title:'Number 5',verified:true,sculpture:true,src:'assets/images/wilf-driftwood-number-5.jpg',source:'https://www.wilfisms.com/painting-on-reclaimed-materials'}
];

const lindeArt=Array.from({length:16},(_,i)=>({id:'linde-'+(i+1),artist:'Linde',title:'Work '+String(i+1).padStart(2,'0'),verified:false,linde:true,src:'assets/images/linde/linde-'+String(i+1).padStart(2,'0')+'.webp'}));
const names={atrium:'Atrium',north:'Gallery I',west:'Gallery II',shop:'Gift shop',cinema:'Projection dome',garden:'The gardens',sauna:'Sunleaf Sauna',upper:'Linde · Upper gallery',library:'The library',terrace:'Library terrace',theatre:'Theatre · Live space',stairs:'Spiral staircase',lift:'Elevator'};
const films=[{id:'Rp7op43eUYw',title:'Light Machine'},{id:'ObaIEBai33Q',title:'Chill Out Space – Celestial Vision'},{id:'crDyjXmDb28',title:'Departures'},{id:'b_eLcfwnf6Y',title:'Film 4'}];
const places={atrium:[0,0,0],north:[0,-12,0],west:[-13,0,Math.PI/2],shop:[13,0,-Math.PI/2],cinema:[0,16.3,Math.PI],garden:[0,-30.5,0],sauna:[26.5,-36.8,0],upper:[8.75,4.7,Math.PI/2]};
let THREE,scene,camera,renderer,started=false,room='atrium',yaw=0,pitch=0,keys=new Set(),walls=[],targets=[],textureLoader,dialog=$('detail'),productsPromise,projected=[],outlooks=[],gardenPlants=[],gardenWater=null;
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a};
const touchMoves=new Map();let sceneGesture=null,holdTimer=null;
const artworkOrbits=[];let artworkOrbit=null,orbitCandidate=null,orbitUIKey='';
let sculptureGlassReflection=null;
function releaseTouch(id){touchMoves.delete(id);document.querySelectorAll('[data-move]').forEach(b=>b.toggleAttribute('data-held',[...touchMoves.values()].includes(b.dataset.move)))}
function cancelSceneGesture(){if(holdTimer!==null){clearTimeout(holdTimer);holdTimer=null}if(sceneGesture)releaseTouch(sceneGesture.id);sceneGesture=null}
function clearTouchMovement(){cancelSceneGesture();touchMoves.clear();document.querySelectorAll('[data-move]').forEach(b=>b.removeAttribute('data-held'))}
const clearMovement=()=>{keys.clear();clearTouchMovement();stopArtworkOrbit()};
const moving=k=>keys.has(k)||[...touchMoves.values()].includes(k);
window.addEventListener('blur',clearMovement);window.addEventListener('pagehide',clearMovement);window.addEventListener('orientationchange',clearMovement);document.addEventListener('visibilitychange',clearMovement);
window.addEventListener('pointerup',e=>{releaseTouch(e.pointerId);if(sceneGesture?.id===e.pointerId)cancelSceneGesture()});
window.addEventListener('pointercancel',e=>{releaseTouch(e.pointerId);if(sceneGesture?.id===e.pointerId)cancelSceneGesture()});
for(const event of ['touchend','touchcancel'])window.addEventListener(event,e=>{if(!e.touches.length)clearTouchMovement()},{passive:true});
function closeMobileMenus(){for(const [id,panel] of [['mobile-controls-toggle','gallery-controls'],['room-toggle','room-panel']]){const b=$(id),p=$(panel);if(b&&p){b.setAttribute('aria-expanded','false');p.dataset.open='false'}}}
function setupMobileMenus(){
 for(const [id,panel] of [['mobile-controls-toggle','gallery-controls'],['room-toggle','room-panel']]){
  const b=$(id),p=$(panel);if(!b||!p)continue;
  b.addEventListener('click',()=>{const open=p.dataset.open!=='true';closeMobileMenus();clearMovement();p.dataset.open=String(open);b.setAttribute('aria-expanded',String(open))});
 }
}
setupMobileMenus();
function showDialog(title,content){closeMobileMenus();clearMovement();dialog.classList.remove('film-view','reading-view');$('detail-title').textContent=title;$('detail-body').replaceChildren(content);if(!dialog.open)dialog.showModal()}
$('detail-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(dialog.open)return;$('detail-body').replaceChildren();dialog.classList.remove('film-view','reading-view');if(!started)try{getAudioBridge()?.setGain(gallerySession,1)}catch{}});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
function inspect(item){const a=el('div','art-detail'),im=el('img');im.src=item.src;im.alt=item.artist+' — '+item.title;const b=el('div');b.append(el('p','muted',item.artist),el('h3',null,item.title),el('p','muted',item.sculpture?'Thames driftwood · originals approximately 40 cm tall; displayed at twice life size (80 cm). Rounded 3D interpretation from a front photograph; depth and weathered timber reverse are estimated.':item.linde?'Linde exhibition · original title not yet supplied.':item.verified?'From the Wilf Frost exhibition.':'Descriptive label — original title not yet confirmed.'));if(item.source){const source=el('a','pill','Wilf’s website ↗');source.href=item.source;source.target='_blank';source.rel='noopener';b.append(source)}const shop=el('button','pill','Browse original art');shop.onclick=()=>openShop('Art');if(!item.linde)b.append(shop);a.append(im,b);showDialog(item.artist,a)}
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
 const frame=el('div','film-player'),iframe=el('iframe');iframe.title=film.title;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.src='https://www.youtube-nocookie.com/embed/'+film.id+'?autoplay=1&rel=0&playsinline=1';frame.append(iframe);const controls=el('div','film-switch');for(const f of films){const b=el('button','pill',f.title);b.setAttribute('aria-pressed',String(f.id===film.id));b.onclick=()=>openFilm(f);controls.append(b)}const external=el('a','pill','Open on YouTube ↗');external.href='https://www.youtube.com/watch?v='+film.id;external.target='_blank';external.rel='noopener';external.onclick=()=>dialog.close();controls.append(external);const content=document.createDocumentFragment();content.append(frame,controls);showDialog(film.title,content);dialog.classList.add('film-view');if(!started)try{getAudioBridge()?.setGain(gallerySession,0)}catch{}
}
function fallback(){const content=el('div'),grid=el('div','fallback-grid');for(const item of [...art,...driftwoodExhibits,...lindeArt]){const b=el('button'),img=el('img');img.src=item.src;img.alt=item.artist+' '+item.title;b.append(img,el('small',null,item.title));b.onclick=()=>inspect(item);grid.append(b)}const bio=el('button','pill','About Wilf Frost');bio.onclick=showWilfBio;content.append(el('p','muted','Wilf Frost and Linde — the exhibitions in still images.'),bio,grid);const shop=el('button','pill','Visit the gift shop');shop.onclick=()=>openShop();content.append(shop);showDialog('The exhibitions',content)}
$('fallback-btn').onclick=fallback;for(const i of [-1,0,1,2]){const b=$('floor-'+i);if(b)b.onclick=()=>liftCall(i)};$('dome-play').onclick=()=>{if(!domeSource||domeLoadError){openFilm(films[0]);return}if(domeVideo.ended)domeVideo.currentTime=0;if(domeVideo.paused)playDome();else domeVideo.pause();updateDomeUI()};$('fullscreen').onclick=()=>{try{if(document.fullscreenElement){document.exitFullscreen()?.catch(()=>{})}else{document.documentElement.requestFullscreen?.()?.catch(()=>{})}}catch{}};document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Minimise ⤡':'Fullscreen ⤢'});
function setRoom(n){if(n===room&&$('room-name').textContent===names[n])return;room=n;$('room-name').textContent=names[n];if($('mobile-room-name'))$('mobile-room-name').textContent=names[n];document.querySelectorAll('[data-room]').forEach(x=>x.setAttribute('aria-current',String(x.dataset.room===n)))}
function goRoom(n){closeMobileMenus();clearMovement();if(!camera||liftTravel)return;standUp();if(stairProgress!==null){level=stairProgress>=.5?1:0;stairProgress=null;camera.position.y=LEVEL*level+1.68}if(n==='theatre'){if(level===-1){camera.position.set(-3.5,-LEVEL+1.68,4.7);yaw=Math.PI/2;pitch=0;setRoom(n)}else liftCall(-1);return}if(n==='upper'||n==='library'){liftCall(n==='upper'?1:2);return}if(level){liftCall(0,n);return}const p=places[n];if(!p)return;camera.position.set(p[0],1.68,p[1]);yaw=p[2];pitch=0;setRoom(n);clearMovement()}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{if(started)goRoom(b.dataset.room);else if(b.dataset.room==='shop')openShop();else if(b.dataset.room==='cinema')openFilm(films[0]);else fallback()});
for(const b of document.querySelectorAll('[data-move]')){
 const k=b.dataset.move;
 b.addEventListener('pointerdown',e=>{if(!started||dialog.open||liftTravel||seated)return;e.preventDefault();closeMobileMenus();stopArtworkOrbit();cancelSceneGesture();try{b.setPointerCapture(e.pointerId)}catch{}touchMoves.set(e.pointerId,k);b.setAttribute('data-held','')});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>releaseTouch(e.pointerId));
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
function inputKey(e,down){if(dialog.open||!started)return;const k=e.key.toLowerCase();if(k==='escape'&&down&&artworkOrbit){stopArtworkOrbit();e.preventDefault();return}if(k==='escape'&&down&&seated){standUp();return}const map={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};if(k==='e'&&down&&!e.repeat){pick(renderer.domElement.clientWidth/2,renderer.domElement.clientHeight/2);return}const v=map[k]||k;if('wasd'.includes(v)&&v.length===1){e.preventDefault();if(down)stopArtworkOrbit();down?keys.add(v):keys.delete(v)}}
window.addEventListener('keydown',e=>inputKey(e,true));window.addEventListener('keyup',e=>inputKey(e,false));
function material(color,roughness=.72,metalness=0,extra={}){return new THREE.MeshStandardMaterial({color,roughness,metalness,...extra})}
let stone,wall,ceiling,wood,metal,glass,panel,plinth,softShadow,darkWall,darkFloor,amber,archStone;
// Photographed, licensed PBR texture sets, with physical-scale UVs and native Three materials.
function pbrTexture(name,color=false){
 const t=textureLoader.load('assets/images/gallery-materials/'+name+'.jpg',()=>{renderer.shadowMap.needsUpdate=true});
 if(color)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());return t;
}
function pbrSet(name){return {map:pbrTexture(name+'-color',true),normalMap:pbrTexture(name+'-normal'),roughnessMap:pbrTexture(name+'-roughness')}}
function concreteMaterial(color,roughness,detail,side=THREE.FrontSide){
 const m=material(color,roughness,0,{...detail,normalScale:new THREE.Vector2(.29,.29),side,envMapIntensity:.30});m.userData.concrete=true;if(detail.map?.userData.wallFinish){m.userData.wallFinish=true;applyWallFinish(m)}return m;
}
function applyWallFinish(m){
 m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
 vec2 wallUV(vec2 p){vec2 q=1.-abs(mod(p,2.)-1.);return vec2(.20,.40)+q*vec2(.24,.23);}
 `);for(const [chunk,v] of [['map_fragment','vMapUv'],['roughnessmap_fragment','vRoughnessMapUv'],['normal_fragment_maps','vNormalMapUv']]){const source=THREE.ShaderChunk[chunk];shader.fragmentShader=shader.fragmentShader.replace('#include <'+chunk+'>',source.replaceAll(v,'wallUV('+v+')'))}};
 m.customProgramCacheKey=()=> 'gallery-wall-interior-cast-v10';
}
function concreteClone(m){const c=m.clone();if(c.userData.wallFinish)applyWallFinish(c);return c}
function uvScale(geometry,w,h){const uv=geometry.attributes.uv;if(uv)for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w*.55,uv.getY(i)*h*.55);return geometry}
function architecturalEnvironment(){
 // A restrained architectural reflection environment (not a fake 2D room image).
 try{const env=new THREE.Scene();env.background=new THREE.Color(0x9ca5ad);
 const panel=(w,h,x,y,z,rx,ry,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);env.add(m)};
 panel(8,7,-4,2,0,0,Math.PI/2,0xffe6c6);panel(8,5,0,4,0,Math.PI/2,0,0xe7efff);panel(7,4,0,1,-4,0,0,0xf5ebd8);
 const generator=new THREE.PMREMGenerator(renderer);const rt=generator.fromScene(env,.035);scene.environment=rt.texture;generator.dispose();env.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
 }catch(e){console.warn('Reflection environment unavailable:',e.message)}
}
function shadowTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,3,64,64,63);g.addColorStop(0,'rgba(24,22,18,.30)');g.addColorStop(.55,'rgba(24,22,18,.14)');g.addColorStop(1,'rgba(24,22,18,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function box(w,h,d,x,y,z,mat,{collide=false,parent=scene,shadow=true}={}){const geo=new THREE.BoxGeometry(w,h,d);if(mat.userData.concrete||mat.userData.wood){const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++){const f=Math.floor(i/4),u=f<2?d:w,v=f<2?h:f<4?d:h,scale=mat.userData.wallFinish?.20:.55;uv.setXY(i,uv.getX(i)*u*scale+(mat.userData.wallFinish?(f<2?z:x)*scale:0),uv.getY(i)*v*scale+(mat.userData.wallFinish?(f>=2&&f<4?z:y)*scale:0))}}const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);if(collide)walls.push({mesh:m,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});return m}
function floor(w,d,x,z,mat=stone){const geo=new THREE.PlaneGeometry(w,d);if(mat.userData.concrete){const u=geo.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w*.55,u.getY(i)*d*.55)}const m=new THREE.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);m.receiveShadow=true;scene.add(m)}
function wallAt(x,z,w,d,mat=wall){const m=box(w,7.4,d,x,3.7,z,mat,{collide:true});const g=m.geometry,ix=g.index.array;g.setIndex(Array.from(ix.slice(0,12)).concat(Array.from(ix.slice(24,36))));g.clearGroups();return m}
function horizontal(z,x0,x1,gap=0){if(!gap)return wallAt((x0+x1)/2,z,x1-x0,.30);const mid=(x0+x1)/2;wallAt((x0+mid-gap/2)/2,z,mid-gap/2-x0,.30);wallAt((mid+gap/2+x1)/2,z,x1-mid-gap/2,.30);box(gap,2.1,.30,mid,6.35,z,wall)}
function vertical(x,z0,z1,gap=0){if(!gap)return wallAt(x,(z0+z1)/2,.30,z1-z0);const mid=(z0+z1)/2;wallAt(x,(z0+mid-gap/2)/2,.30,mid-gap/2-z0);wallAt(x,(mid+gap/2+z1)/2,.30,z1-mid-gap/2);box(.30,2.1,gap,x,6.35,mid,wall)}
function makePlane(w,h,mat,x,y,z,rot=0,parent=scene){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=rot;parent.add(m);return m}
function lightAt(x,z,power=85){const l=new THREE.PointLight(0xffedcd,power,20,2);l.position.set(x,6.45,z);scene.add(l)}
function tube(points,radius,mat,parent=scene){const curve=new THREE.CatmullRomCurve3(points);const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.min(48,Math.max(14,Math.ceil(curve.getLength()/0.85))),radius,radius>.13?8:6,false),mat);m.castShadow=false;m.receiveShadow=true;parent.add(m);return m}
// Keep the exterior architectural sweep, but cut away any part that crosses
// an exhibition room's finished wall or vaulted ceiling. The central atrium
// and its ceiling, balustrade and library ribs are deliberately NOT clipped.
let exteriorGalleryVolumes=null;
function galleryInteriorVolumes(){
 if(exteriorGalleryVolumes)return exteriorGalleryVolumes;
 const volumes=[],flat=(x,y,z,d)=>[x,y,z,d];
 for(const [x,z] of [[-20,0],[20,0],[0,-18]]){
  const rx=10.035,rz=9.035,ry=2.585,spring=7.18;
  const planes=[flat(0,0,1,-z+rz),flat(0,0,-1,z+rz),flat(0,1,0,0)];
  // Tangent planes circumscribe the continuous half-elliptical vault, including
  // the solid room below it. A small allowance prevents slivers at roof seams.
  for(let i=0;i<=36;i++){
   const a=i/36*Math.PI,c=Math.cos(a)/rx,q=Math.sin(a)/ry;
   planes.push(flat(-c,-q,0,1+c*x+q*spring));
  }
  volumes.push({planes,bounds:[x-rx,0,z-rz,x+rx,spring+ry,z+rz]});
 }
 // Only the occupied upper exhibition level, never the open atrium below.
 const rx=9.75,rz=8.70,y0=LEVEL,y1=LEVEL*2-.08;
 const planes=[flat(0,1,0,-y0),flat(0,-1,0,y1)];
 for(let i=0;i<64;i++){
  const a=i/64*Math.PI*2;planes.push(flat(-Math.cos(a)/rx,0,-Math.sin(a)/rz,1));
 }
 volumes.push({planes,bounds:[-rx-.02,y0,-rz-.02,rx+.02,y1,rz+.02]});
 exteriorGalleryVolumes=volumes;return volumes;
}
function trimStructurePolygon(poly,volume){
 const distance=(v,p)=>v[0]*p[0]+v[1]*p[1]+v[2]*p[2]+p[3];
 const b=volume.bounds;
 // Most exterior triangles miss every interior volume altogether.
 for(let j=0;j<3;j++)if(poly.every(v=>v[j]<b[j])||poly.every(v=>v[j]>b[j+3]))return [poly];
 if(volume.planes.some(p=>poly.every(v=>distance(v,p)<=0)))return [poly];
 let remaining=poly;const outside=[];
 for(const p of volume.planes){
  if(remaining.length<3)break;
  const d=remaining.map(v=>distance(v,p));
  if(d.every(v=>v>=0))continue;
  if(d.every(v=>v<=0)){outside.push(remaining);remaining=[];break}
  const inc=[],out=[];
  for(let i=0;i<remaining.length;i++){
   const a=remaining[i],j=(i+1)%remaining.length,c=remaining[j],da=d[i],dc=d[j];
   if(da>=0)inc.push(a);else out.push(a);
   if((da<0&&dc>0)||(da>0&&dc<0)){
    const t=da/(da-dc),v=a.slice(0,8).map((w,k)=>w+(c[k]-w)*t);
    inc.push(v);out.push(v);
   }else if(da===0)out.push(a);
  }
  if(out.length>=3)outside.push(out);
  remaining=inc;
 }
 // No area was actually inside: retain the original triangle as-is.
 return remaining.length<3?[poly]:outside;
}
function exteriorStructureTube(points,radius,mat){
 const mesh=tube(points,radius,mat),g=mesh.geometry,a=g.attributes,p=a.position,n=a.normal,u=a.uv;
 const verts=Array.from({length:p.count},(_,i)=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),u.getX(i),u.getY(i)]);
 const volumes=galleryInteriorVolumes(),positions=[],normals=[],uvs=[],indices=[],used=new Map();
 const vertex=v=>{if(used.has(v))return used.get(v);const i=positions.length/3;positions.push(...v.slice(0,3));const l=Math.hypot(v[3],v[4],v[5])||1;normals.push(v[3]/l,v[4]/l,v[5]/l);uvs.push(v[6],v[7]);used.set(v,i);return i};
 let changed=false;
 for(let i=0;i<g.index.count;i+=3){
  const tri=[verts[g.index.getX(i)],verts[g.index.getX(i+1)],verts[g.index.getX(i+2)]];
  let polys=[tri];
  for(const volume of volumes){polys=polys.flatMap(poly=>trimStructurePolygon(poly,volume));if(!polys.length)break}
  if(polys.length!==1||polys[0]!==tri)changed=true;
  for(const q of polys)for(let k=1;k+1<q.length;k++){
   const a=q[0],b=q[k],c=q[k+1],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
   if(Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)>1e-8)indices.push(vertex(a),vertex(b),vertex(c));
  }
 }
 if(!changed)return mesh;
 if(!indices.length){scene.remove(mesh);g.dispose();return null}
 const clipped=new THREE.BufferGeometry();clipped.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));clipped.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));clipped.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));clipped.setIndex(indices);clipped.computeBoundingSphere();mesh.geometry=clipped;g.dispose();return mesh;
}
function vaultSurface(x,z,w,d,a,b,mat){const v=[],ind=[],uv=[],n=Math.max(16,Math.ceil(72*Math.abs(b-a)/Math.PI));for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;for(const end of [-1,1]){v.push(x+w*.5*Math.cos(t),7.18+2.55*Math.sin(t),z+end*d*.5);uv.push(i/n*w*.66,(end+1)/2*d*.42)}if(i<n){const k=i*2;ind.push(k,k+1,k+2,k+1,k+3,k+2)}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat);m.receiveShadow=true;m.castShadow=mat!==panel;scene.add(m);return m}
function overhead(x,z,w,d,dark=false){
 const roof=dark?darkWall:ceiling;vaultSurface(x,z,w,d,0,Math.PI*.40,roof);vaultSurface(x,z,w,d,Math.PI*.60,Math.PI,roof);vaultSurface(x,z,w,d,Math.PI*.40,Math.PI*.60,dark?darkWall:panel);
 // Continuous, uninterrupted vault surfaces replace decorative cross-ribs.

 if(!dark){lightAt(x,z-4);lightAt(x,z+4)}
}
function archPortal(x,z,rot,gap=5.2,dark=false){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);let inner=gap/2-.1,outer=inner+.65,spring=2.85,ri=2.2,ro=2.8;const infill=new THREE.Shape();infill.moveTo(-gap/2-.16,spring);infill.lineTo(-gap/2-.16,5.48);infill.lineTo(gap/2+.16,5.48);infill.lineTo(gap/2+.16,spring);infill.lineTo(inner,spring);infill.absellipse(0,spring,inner,ri,0,Math.PI,false);infill.lineTo(-gap/2-.16,spring);infill.closePath();const fillGeo=new THREE.ExtrudeGeometry(infill,{depth:.38,bevelEnabled:false,curveSegments:28});fillGeo.translate(0,0,-.19);const fill=new THREE.Mesh(fillGeo,dark?wall:archStone);fill.castShadow=true;fill.receiveShadow=true;g.add(fill);const shape=new THREE.Shape();shape.moveTo(-outer,0);shape.lineTo(-outer,spring);shape.absellipse(0,spring,outer,ro,Math.PI,0,true);shape.lineTo(outer,0);shape.lineTo(inner,0);shape.lineTo(inner,spring);shape.absellipse(0,spring,inner,ri,0,Math.PI,false);shape.lineTo(-inner,0);shape.closePath();const geo=new THREE.ExtrudeGeometry(shape,{depth:.65,bevelEnabled:true,bevelSize:.095,bevelThickness:.085,bevelSegments:2,steps:1,curveSegments:28});geo.translate(0,0,-.325);const frame=new THREE.Mesh(geo,dark?darkWall:archStone);frame.castShadow=true;frame.receiveShadow=true;g.add(frame);
 const line=[];for(let i=0;i<=40;i++){const a=Math.PI-i*Math.PI/40;line.push(new THREE.Vector3((inner+.06)*Math.cos(a),spring+(ri+.06)*Math.sin(a),.40))}tube(line,.032,amber,g)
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
// Adapted from Wilf's own opening-page introduction at wilfisms.com.
const wilfBio=[
 'Wilf Frost is a contemporary artist who works with oils on canvas as well as reclaimed timber. Trained at the Royal College of Art, he draws on street art and the energy of city life, moving between abstract forms and recognisable imagery.',
 'His vivid colours and textured surfaces evoke the character of urban environments. Working with discarded wood gives overlooked materials a new life, celebrating their imperfections and bringing sustainability into his practice.'
];
function showWilfBio(){
 const content=el('div','artist-bio');
 for(const p of wilfBio)content.append(el('p',null,p));
 const link=el('a','pill','Wilf’s website ↗');link.href='https://www.wilfisms.com/';link.target='_blank';link.rel='noopener';content.append(link);
 showDialog('Wilf Frost',content);
}
function buildWilfBioSign(){
 // The spare east-facing interior wall, south of the entrance in Gallery II.
 const w=3.65,h=1.85;const g=new THREE.Group();g.position.set(-10.188,2.38,6.20);g.rotation.y=-Math.PI/2;scene.add(g);
 const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=972;const ctx=canvas.getContext('2d');
 ctx.fillStyle='#eee9df';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.textBaseline='top';ctx.textAlign='left';
 const left=104,right=canvas.width-104;
 ctx.fillStyle='#26352d';ctx.font='400 112px Georgia';ctx.fillText('Wilf Frost',left,58);
 ctx.fillStyle='#97a798';ctx.fillRect(left,193,right-left,3);
 ctx.fillStyle='#303830';
 // Measure and wrap with the actual canvas font; no squeezed or clipped lines.
 function wrap(p,max){const lines=[];let line='';for(const word of p.split(/\s+/)){const next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>max){lines.push(line);line=word}else line=next}if(line)lines.push(line);return lines}
 let size=55,groups,lineHeight;
 do{ctx.font='400 '+size+'px Arial';groups=wilfBio.map(p=>wrap(p,right-left));lineHeight=Math.round(size*1.35);if(groups.reduce((a,b)=>a+b.length,0)*lineHeight+27<=598)break;size--}while(size>38);
 let yy=239;for(const lines of groups){for(const line of lines){ctx.fillText(line,left,yy);yy+=lineHeight}yy+=27}
 ctx.fillStyle='#647267';ctx.font='400 33px Arial';ctx.fillText('Adapted from the artist’s introduction · wilfisms.com',left,890);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 box(w+.05,h+.05,.045,0,0,0,material(0x696d63,.75),{parent:g,shadow:false});
 const sign=makePlane(w,h,new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),0,0,.026,0,g);sign.userData.wilfBio=true;targets.push(sign);
}
function sign(lines,x,y,z,rot,w=5,h=1.25){const m=new THREE.MeshBasicMaterial({map:textTexture(lines),transparent:true,depthWrite:false,side:THREE.FrontSide});return makePlane(w,h,m,x,y,z,rot)}
function doorwayPlaque(lines,x,y,z,rot,width=2.65){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);
 const plate=material(0xece9df,.49,.08);box(width,.82,.055,0,0,0,plate,{parent:g,shadow:false});
 const m=new THREE.MeshBasicMaterial({map:textTexture(lines,1024,256),transparent:true,depthWrite:false});
 makePlane(width-.13,.73,m,0,0,.035,0,g)
}
function artFrame(item,x,z,rot,floorOffset=0){
 const g=new THREE.Group();g.position.set(x,2.75+floorOffset,z);g.rotation.y=rot;scene.add(g);
 artworkOrbits.push({x,z,y:2.75+floorOffset,rot,level:0,room:x<-10?'west':'north',kind:'wall',near:5.5,min:2.75,max:4.2,arc:.55,title:item.title});
 let groupWidth=3.45,groupHeight=3.05;
 const imageMat=new THREE.MeshBasicMaterial({color:0xffffff});const painting=makePlane(groupWidth,groupHeight,imageMat,0,0,.105,0,g);
 const shell=box(groupWidth+.18,groupHeight+.18,.13,0,0,.025,metal,{parent:g});const mount=box(groupWidth+.06,groupHeight+.06,.035,0,0,.085,plinth,{parent:g,shadow:false});painting.userData.item=item;targets.push(painting);
 const labelMat=new THREE.MeshBasicMaterial({map:textTexture([item.title,item.verified?item.artist:'Title unconfirmed · '+item.artist],768,256),transparent:true,depthWrite:false});const label=makePlane(1.55,.55,labelMat,groupWidth/2+.90,-1.05,.12,0,g);label.userData.item=item;targets.push(label);
 textureLoader.load(item.src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const ratio=t.image.width/t.image.height;let w=Math.min(3.55,3.0*ratio),h=w/ratio;if(h>3){h=3;w=h*ratio}
  painting.scale.set(w/groupWidth,h/groupHeight,1);shell.scale.set((w+.18)/(groupWidth+.18),(h+.18)/(groupHeight+.18),1);mount.scale.set((w+.06)/(groupWidth+.06),(h+.06)/(groupHeight+.06),1);label.position.set(w/2+.90,-h/2+.16,.12);imageMat.map=t;imageMat.needsUpdate=true;renderer.shadowMap.needsUpdate=true
 },undefined,()=>{imageMat.color.set(0x53615a)});
 // Small accent spotlight illuminates the frame and surrounding plaster.
 const l=new THREE.SpotLight(0xffedda,40,9,Math.PI/5,.8,2);const normal=new THREE.Vector3(Math.sin(rot),0,Math.cos(rot));l.position.copy(g.position).addScaledVector(normal,2.7);l.position.y=6.9+floorOffset;l.target.position.copy(g.position);scene.add(l,l.target)
}

// The width silhouette is traced in source-photo pixel coordinates. Each row
// becomes a rounded wooden cross-section, with a closed back, edges and ends.
// Closed, continuously curved cross-sections with a natural driftwood reverse.
// Both the silhouette and the front UVs come from the artist photographs.
function driftwoodModel(item,photoSize,profile,depth,woodOffset,x,z,rotation,baseY,texture,backUniform){
 const g=new THREE.Group();g.position.set(x,baseY,z);g.rotation.y=rotation;scene.add(g);
 const [pw,ph]=photoSize,top=profile[0][0],bottom=profile.at(-1)[0],height=.80,scale=height/(bottom-top);
 const centre=(Math.min(...profile.map(r=>r[1]))+Math.max(...profile.map(r=>r[2])))/2;
 const segments=40;
 // Interpolate intermediate cross-sections to avoid a stair-stepped contour.
 const rows=[];for(let j=0;j<profile.length-1;j++){
  const a=profile[j],b=profile[j+1],n=Math.max(1,Math.ceil((b[0]-a[0])/7));
  for(let k=0;k<n;k++){const t=k/n;rows.push(a.map((v,i)=>v+(b[i]-v)*t))}
 }rows.push(profile.at(-1));
 const v=[],uv=[],woodUV=[],mask=[],idx=[];
 const add=(p,tex,grain,m)=>{v.push(...p);uv.push(...tex);woodUV.push(...grain);mask.push(m);return v.length/3-1};
 for(let j=0;j<rows.length;j++){
  const [py,l,r]=rows[j],t=(py-top)/(bottom-top),yy=(bottom-py)*scale,width=(r-l)*scale;
  const thickness=Math.min(depth,width*.91)*(.96+.035*Math.sin(t*21)+.026*Math.cos(t*37));
  const bow=.006*Math.sin(t*10)+.003*Math.cos(t*19);
  for(let i=0;i<segments;i++){
   const a=2*Math.PI*i/segments,s=Math.sin(a),f=Math.cos(a);
   // Elliptical sections make the front, edge and back one contiguous surface.
   const px=(l+r)/2+(r-l)*s/2,xx=(px-centre)*scale;
   const zz=bow+thickness*.5*f*(1+.035*Math.sin(3*a+t*12));
   const inset=Math.min(2.7,(r-l)*.12),u=(px-inset*s)/pw;
   // Painted surface wraps gently at each side; fade to a longitudinal wood grain.
   const paint=THREE.MathUtils.smoothstep(f,-.20,.27);
   add([xx,yy,zz],[u,1-py/ph],[.08+woodOffset+i/segments*.64,.03+(1-t)*.94],paint);
  }
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<segments;i++){
  const a=j*segments+i,b=j*segments+(i+1)%segments,c=a+segments,d=b+segments;idx.push(a,c,b,b,c,d);
 }
 // Closed ends. The narrow photographed top merges into a smooth rounded end;
 // the bottom remains flat at the mounting surface so it sits on the plinth.
 for(const j of [0,rows.length-1]){
  const [py,l,r]=rows[j],t=(py-top)/(bottom-top);
  const c=add([((l+r)/2-centre)*scale,(bottom-py)*scale,.006*Math.sin(t*10)+.003*Math.cos(t*19)],[(l+r)/2/pw,1-py/ph],[.40+woodOffset,.03+(1-t)*.94],0);
  for(let i=0;i<segments;i++){const a=j*segments+i,b=j*segments+(i+1)%segments;if(j===0)idx.push(c,a,b);else idx.push(c,b,a)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
 geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setAttribute('woodUV',new THREE.Float32BufferAttribute(woodUV,2));
 geo.setAttribute('woodPaint',new THREE.Float32BufferAttribute(mask,1));geo.setIndex(idx);geo.computeVertexNormals();
 // Lower reflectivity preserves the artist's paint contrast under the fixed exhibit spots.
 // The back uses its own UV channel and an interpreted weathered driftwood albedo.
 const mat=material(0xffffff,.91,0,{map:texture,envMapIntensity:.12,side:THREE.FrontSide});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uDriftwood=backUniform;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute float woodPaint; attribute vec2 woodUV; varying float vWoodPaint; varying vec2 vWoodUV;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWoodPaint = woodPaint; vWoodUV = woodUV;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uDriftwood; varying float vWoodPaint; varying vec2 vWoodUV;').replace('#include <color_fragment>',`
   vec3 paint = diffuseColor.rgb;
   float lum = dot(paint, vec3(.2126,.7152,.0722));
   paint = clamp(mix(vec3(lum),paint,1.20),0.0,1.0);
   paint = pow(paint,vec3(1.10))*.88;
   vec3 grain = texture2D(uDriftwood, vWoodUV).rgb * vec3(.93,.91,.89);
   diffuseColor.rgb = mix(grain,paint,vWoodPaint);
  `);
 };
 mat.customProgramCacheKey=()=> 'wilf-rounded-driftwood-v3';
 const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.item=item;g.add(mesh);targets.push(mesh);return g;
}
function buildWilfDriftwood(){
 // Gallery II, the west side gallery; in the round on a compact cylindrical plinth.
 const x=-20,z=0,baseY=.84,radius=.455;
 artworkOrbits.push({x,z,y:1.24,level:0,room:'west',kind:'round',near:4.7,min:1.65,max:2.6,title:'Wilf Frost sculptures'});
 const baseMat=material(0xece7df,.66),recessMat=material(0x736d65,.86);
 floorShadow(x,z,1.55,1.55);
 function cylinder(rt,rb,h,y,mat){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,64),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;
 }
 const body=cylinder(radius,radius,.785,.4225,baseMat);
 cylinder(.421,.421,.03,.015,recessMat);
 // A polished, slightly tinted glass cap, still exactly at the sculpture bases.
 const glassCap=new THREE.MeshPhysicalMaterial({color:0xc9d2cf,roughness:.095,metalness:.10,clearcoat:1,clearcoatRoughness:.065,envMapIntensity:.65});
 cylinder(radius,radius-.015,.025,.8275,glassCap);
 sculptureGlassReflection=makeSculptureGlassReflection(x,z,baseY,radius-.003);
 walls.push({mesh:body,cx:x,cz:z,radius,x0:x-radius,x1:x+radius,z0:z-radius,z1:z+radius});
 const backUniform={value:wood.map}; // preloaded timber is a temporary/failure fallback
 textureLoader.load('assets/images/gallery-materials/driftwood-color.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;backUniform.value=t;renderer.shadowMap.needsUpdate=true});
 const photo=driftwoodExhibits.map(item=>{
  const t=textureLoader.load(item.src,()=>{renderer.shadowMap.needsUpdate=true});
  t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
 });
 // The first photograph contains two pieces. Preserve both individually.
 const left=[[92,120,138],[97,109,144],[107,104,149],[122,102,154],[126,97,170],[132,88,184],[142,82,193],[161,81,204],[181,82,211],[205,84,214],[226,86,216],[245,90,216],[266,92,216],[289,93,216],[319,94,215],[346,96,214],[373,98,214],[397,99,214],[415,99,213],[432,99,210],[452,98,207],[473,98,204],[496,97,204],[521,98,204],[540,98,202],[562,100,199],[580,100,195],[594,103,190],[598,116,184]];
 const right=[[114,350,374],[119,329,386],[128,315,391],[143,308,394],[162,305,397],[177,305,404],[191,306,410],[212,308,414],[237,310,415],[263,309,414],[288,307,417],[315,308,418],[340,308,418],[365,308,419],[390,308,421],[417,308,421],[442,309,422],[470,308,422],[500,308,423],[529,308,423],[551,309,423],[575,312,423],[588,319,420],[597,339,418]];
 const number5=[[23,253,261],[28,244,270],[36,232,278],[50,218,281],[71,212,287],[91,212,291],[112,214,293],[136,214,295],[152,211,301],[163,210,312],[174,209,324],[190,208,327],[211,209,327],[245,210,327],[277,210,329],[307,210,331],[335,211,331],[365,212,332],[395,212,330],[425,212,329],[454,213,328],[485,213,330],[515,213,329],[545,213,329],[575,214,331],[605,216,332],[635,219,332],[660,220,331],[679,224,332],[694,238,331],[701,262,330],[707,310,325]];

 const exhibits=[
  [driftwoodExhibits[0],[478,618],left,.19,.00,photo[0]],
  [driftwoodExhibits[0],[478,618],right,.17,.12,photo[0]],
  [driftwoodExhibits[1],[542,718],number5,.15,.25,photo[1]]
 ];
 exhibits.forEach(([item,size,profile,depth,woodOffset,tex],i)=>{
  const a=Math.PI/2+i*2*Math.PI/3,dx=Math.sin(a),dz=Math.cos(a),r=.232;
  driftwoodModel(item,size,profile,depth,woodOffset,x+dx*r,z+dz*r,a,baseY,tex,backUniform);
  const label=makePlane(.29,.095,new THREE.MeshBasicMaterial({map:textTexture([item.title,'Wilf Frost'],768,256),transparent:true,depthWrite:false}),x+dx*(radius+.012),.68,z+dz*(radius+.012),a);
  label.userData.item=item;targets.push(label);
  const light=new THREE.SpotLight(0xfff4e8,16,6,Math.PI/7,.8,2);light.userData.sculptureAccent=true;light.position.set(x+dx*1.35,3.55,z+dz*1.35);light.target.position.set(x+dx*r,1.20,z+dz*r);scene.add(light,light.target);
 });
}

// A true planar reflection on the circular glass cap. Render from the reflected
// eye, clip below the glass, and project the live image back onto the disc.
function makeSculptureGlassReflection(x,z,y,radius){
 const rt=new THREE.WebGLRenderTarget(256,256,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
 const matrix=new THREE.Matrix4(),mirror=new THREE.PerspectiveCamera();
 const uniforms={uReflection:{value:rt.texture},uMatrix:{value:matrix},uReady:{value:0}};
 const mat=new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,toneMapped:true,
  vertexShader:`uniform mat4 uMatrix;varying vec3 vWorld;varying vec4 vReflect;
  void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;vReflect=uMatrix*vec4(vWorld,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,
  fragmentShader:`uniform sampler2D uReflection;uniform float uReady;varying vec3 vWorld;varying vec4 vReflect;
  void main(){vec2 uv=vReflect.xy/max(.001,vReflect.w);vec3 v=normalize(cameraPosition-vWorld);
   float edge=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
   vec3 refl=texture2D(uReflection,clamp(uv,vec2(.001),vec2(.999))).rgb;
   float fresnel=.32+.60*pow(1.-clamp(v.y,0.,1.),3.);
   gl_FragColor=vec4(refl*vec3(.97,1.,.985),fresnel*edge*uReady);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const disc=new THREE.Mesh(new THREE.CircleGeometry(radius,80),mat);
 disc.rotation.x=-Math.PI/2;disc.position.set(x,y+.0005,z);disc.renderOrder=3;scene.add(disc);
 const normal=new THREE.Vector3(0,1,0),plane=new THREE.Plane(),clip=new THREE.Vector4(),q=new THREE.Vector4(),direction=new THREE.Vector3(),up=new THREE.Vector3(),target=new THREE.Vector3();
 const frustum=new THREE.Frustum(),viewProjection=new THREE.Matrix4(),bounds=new THREE.Sphere(new THREE.Vector3(x,y,z),radius+.04);
 let last=-Infinity,previousPos=new THREE.Vector3(1e6,0,0),previousQuat=new THREE.Quaternion(),previousProjection=new THREE.Matrix4(),lightingKey='';
 function update(now,viewCamera){
  if(room!=='west'||level!==0||liftTravel||viewCamera.position.y<=y||viewCamera.position.distanceTo(disc.position)>7.5)return;
  viewCamera.updateMatrixWorld(true);
  viewProjection.multiplyMatrices(viewCamera.projectionMatrix,viewCamera.matrixWorldInverse);
  frustum.setFromProjectionMatrix(viewProjection);if(!frustum.intersectsSphere(bounds))return;
  const lightKey=buildingLightLevel+'|'+daylight,changed=lightKey!==lightingKey||!previousProjection.equals(viewCamera.projectionMatrix);
  const moved=previousPos.distanceToSquared(viewCamera.position)>.000025||1-Math.abs(previousQuat.dot(viewCamera.quaternion))>.000002;
  // Refresh while the viewpoint moves, but avoid the second render elsewhere.
  // A slow idle refresh also picks up textures that finish loading asynchronously.
  if(now-last<160||(!moved&&!changed&&now-last<1200))return;
  last=now;lightingKey=lightKey;previousPos.copy(viewCamera.position);previousQuat.copy(viewCamera.quaternion);previousProjection.copy(viewCamera.projectionMatrix);
  mirror.position.copy(viewCamera.position);mirror.position.y=2*y-viewCamera.position.y;
  viewCamera.getWorldDirection(direction);direction.reflect(normal);
  up.set(0,1,0).applyQuaternion(viewCamera.quaternion).reflect(normal);mirror.up.copy(up);
  mirror.lookAt(target.copy(mirror.position).add(direction));mirror.updateMatrixWorld(true);
  mirror.near=viewCamera.near;mirror.far=viewCamera.far;mirror.layers.mask=viewCamera.layers.mask;mirror.projectionMatrix.copy(viewCamera.projectionMatrix);
  matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
  // Oblique near-plane clip (only artwork and room ABOVE the real glass).
  plane.setFromNormalAndCoplanarPoint(normal,disc.position).applyMatrix4(mirror.matrixWorldInverse);
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);const p=mirror.projectionMatrix.elements;
  q.set((Math.sign(clip.x)+p[8])/p[0],(Math.sign(clip.y)+p[9])/p[5],-1.,(1.+p[10])/p[14]);
  const d=clip.dot(q);if(Math.abs(d)<1e-6)return;clip.multiplyScalar(2./d);p[2]=clip.x;p[6]=clip.y;p[10]=clip.z+1.-.001;p[14]=clip.w;mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  const prior=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate,needsShadow=renderer.shadowMap.needsUpdate,xr=renderer.xr.enabled,restoreScopes=restoreReflectionScopes(mirror);
  disc.visible=false;renderer.xr.enabled=false;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;
  try{renderer.setRenderTarget(rt);renderer.state.buffers.depth.setMask(true);renderer.clear();renderer.render(scene,mirror);uniforms.uReady.value=1}
  catch(e){uniforms.uReady.value=0;console.warn('Sculpture glass reflection unavailable',e);sculptureGlassReflection=null}
  finally{renderer.setRenderTarget(prior);renderer.xr.enabled=xr;renderer.shadowMap.autoUpdate=shadow;renderer.shadowMap.needsUpdate=needsShadow;restoreScopes();disc.visible=true}
 }
 return {update};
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
 if(!projected.length)return;if(room!=='shop'&&room!=='cinema'||level===-1||camera.layers.isEnabled(3)){for(const a of projected)if(a.img.style.display!=='none')a.img.style.display='none';return}scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);const rect=renderer.domElement.getBoundingClientRect(),width=rect.width,height=rect.height;const ray=new THREE.Raycaster(),centre=new THREE.Vector3(),normal=new THREE.Vector3(),v=new THREE.Vector3();const blockers=walls.map(b=>b.mesh).filter(Boolean);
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
// The full interior south wall of the gift shop, with no shelving in front.
function buildQuietmanMural(){
 const left=10.15,right=30,w=right-left,h=9.73,x=(left+right)/2,z=8.985;
 const m=material(0xffffff,.94,0,{envMapIntensity:.22});
 // A continuous surface follows the barrel vault all the way to its apex.
 // World-space vertical UVs keep lettering straight rather than bending it.
 const vertices=[],uvs=[],indices=[],n=128,a0=Math.acos((left-20)/10);
 for(let i=0;i<=n;i++){
  const a=a0*(1-i/n),xx=20+10*Math.cos(a),top=7.18+2.55*Math.sin(a),u=(right-xx)/w;
  vertices.push(xx,0,z,xx,top,z);uvs.push(u,0,u,top/h);
  if(i<n){const k=i*2;indices.push(k,k+1,k+2,k+1,k+3,k+2)}
 }
 const plane=surface(vertices,indices,m,uvs,false);plane.visible=false;
 textureLoader.load('assets/images/gallery-materials/quietman-mural.jpg',t=>{
  t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());
  const imageRatio=t.image.width/t.image.height,wallRatio=w/h;
  // Preserve the artwork's proportions and crop evenly about QUIETMAN.
  const rx=Math.min(1,wallRatio/imageRatio),ry=Math.min(1,imageRatio/wallRatio);
  t.repeat.set(rx,ry);t.offset.set((1-rx)/2,(1-ry)/2);m.map=t;m.needsUpdate=true;plane.visible=true;
 },undefined,()=>{plane.visible=false});
 for(const lx of [14.5,20,25.5]){
  const l=new THREE.SpotLight(0xfff6eb,36,13,.70,.85,2);l.position.set(lx,6.45,5.25);l.target.position.set(lx,3.55,z);scene.add(l,l.target);
 }
 for(const lx of [16,24]){const l=new THREE.SpotLight(0xfff6eb,22,12,.64,.85,2);l.position.set(lx,6.55,4.5);l.target.position.set(lx,7.9,z);scene.add(l,l.target)}
 artworkOrbits.push({x,z,y:4.35,rot:Math.PI,level:0,room:'shop',kind:'wall',near:9,min:4.5,max:7.3,arc:.50,title:'QUIETMAN mural'});
}
function productShelf(x,z,rot,title,items){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);const shelfMat=wood;const count=4,spacing=1.47;const width=count*spacing+.45;const base=box(width,.32,1.10,0,.16,0,shelfMat,{parent:g});const rotated=Math.abs(Math.sin(rot))>.5;walls.push({mesh:base,x0:x-(rotated?1.10:width)/2,x1:x+(rotated?1.10:width)/2,z0:z-(rotated?width:1.10)/2,z1:z+(rotated?width:1.10)/2});box(width,3.8,.12,0,2.1,-.46,archStone,{parent:g});
 for(let row=0;row<2;row++){const y=.67+row*1.52;box(width,.11,1.02,0,y,0,shelfMat,{parent:g});box(width,.035,.055,0,y+.045,.51,amber,{parent:g,shadow:false});for(let col=0;col<count;col++){const p=items[row*count+col];if(!p)continue;const xx=(col-(count-1)/2)*spacing,yy=y+.67;
  const mat=new THREE.MeshBasicMaterial({color:0xbcb8ae,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});const size=1.10;let depth=p.category==='Art'?.055:p.category==='CDs'?.10:.20;
  const body=box(size+.045,size+.045,depth,xx,yy,.12,plinth,{parent:g,shadow:true});body.userData.product=p;targets.push(body);const photo=makePlane(size,size,mat,xx,yy,.16+depth/2,0,g);photo.userData.product=p;targets.push(photo);photoSurface(photo,p.img,size,size,'product');
  box(1.38,.26,.025,xx,y-.10,.56,plinth,{parent:g,shadow:false});const label=makePlane(1.31,.24,new THREE.MeshBasicMaterial({map:textTexture([p.title.length>35?p.title.slice(0,32)+'…':p.title,p.sold?'Sold':p.price||'View details'],512,128),transparent:true,depthWrite:false}),xx,y-.10,.58,0,g);label.userData.product=p;targets.push(label)
 }}
 for(const xx of [-width/2,width/2])box(.13,3.8,1.12,xx,2.1,0,shelfMat,{parent:g});box(width,.28,1.09,0,4.0,0,shelfMat,{parent:g});box(width-.18,.35,.035,0,4.0,.573,plinth,{parent:g,shadow:false});const signmat=new THREE.MeshBasicMaterial({map:textTexture([title],1024,160),transparent:true,depthWrite:false});makePlane(width-.26,.32,signmat,0,4.0,.599,0,g)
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
 ctx.fillStyle=kind==='grass'?'#374a32':'#827665';ctx.fillRect(0,0,512,512);
 for(let i=0;i<47000;i++){const x=rand()*512,y=rand()*512,L=rand();ctx.fillStyle=kind==='grass'?(L<.33?'#2b3826':L<.67?'#546b43':'#66694a'):(L<.34?'#5f5646':L<.68?'#a6987e':'#84765f');ctx.globalAlpha=.32+rand()*.45;ctx.fillRect(x,y,kind==='grass'?1+rand()*1.8:1+rand()*3,kind==='grass'?2+rand()*5:1+rand()*2.5)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function gardenPath(points,width,mat,closed=false){
 const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,.025,z)),closed);const n=closed?160:60,vs=[],uv=[],idx=[];
 for(let i=0;i<=n;i++){const u=i/n,p=curve.getPointAt(u),t=curve.getTangentAt(u);for(const d of [-1,1]){const x=p.x+t.z*width*.5*d,z=p.z-t.x*width*.5*d;vs.push(x,.025,z);uv.push(x/2,z/2)}if(i<n){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;scene.add(mesh)
}
// Sunleaf: a small walkable timber retreat in the garden, modelled from the
// four supplied photographs. All coordinates in the model are real metre units.
const SAUNA={x:26.5,z:-44,half:2.08,y0:.10,y1:2.86,depth:3.85,doorX:-.94,doorW:1.08};
let saunaRoot=null,saunaDoor=null,saunaDoorOpen=0,saunaMood='blue',saunaLights=[],saunaLeds=[],saunaSeats=[],saunaBenchPolygons=[];
const SAUNA_DETAIL={claddingY:1.28,artY0:1.30,artY1:1.925,artZ0:-2.85,artZ1:-2.23};
const saunaEnabled=false;
function isSaunaArea(x,z){return saunaEnabled&&Math.abs(x-SAUNA.x)<4.9&&z>SAUNA.z-4.55&&z<SAUNA.z+7.7}
function isSaunaInterior(x,z){return saunaEnabled&&Math.abs(x-SAUNA.x)<SAUNA.half-.10&&z>SAUNA.z-SAUNA.depth+.10&&z<SAUNA.z-.11}
function saunaDoorBlocked(x,z,r=.33){
 const a=SAUNA;if(!saunaDoor||saunaDoorOpen>.68)return false;
 return Math.abs(x-a.x-a.doorX)<a.doorW/2+r&&Math.abs(z-a.z-.04)<.09+r;
}
function saunaBenchBlocked(x,z,r=.33){
 const px=x-SAUNA.x,pz=z-SAUNA.z;if(Math.abs(px)>2.6||pz>0||pz< -SAUNA.depth-.4)return false;
 for(const poly of saunaBenchPolygons){let inside=false,near=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [ax,az]=poly[j],[bx,bz]=poly[i];if((az>pz)!==(bz>pz)&&px<(bx-ax)*(pz-az)/(bz-az)+ax)inside=!inside;
  const dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1)));if(Math.hypot(px-ax-t*dx,pz-az-t*dz)<r)near=true}if(inside||near)return true
 }return false
}
function saunaInteriorTimberTexture(pts){
 const starts=[0];for(let i=0;i<pts.length;i++)starts.push(starts[i]+Math.hypot(pts[(i+1)%pts.length][0]-pts[i][0],pts[(i+1)%pts.length][1]-pts[i][1]));
 const total=starts.at(-1),n=Math.ceil(total/.23),warm=['#d7b78e','#e7cda5','#734d37','#e0bf95','#543727','#c5a27c'],pale=['#ddc6a5','#e7d2b1','#d5bd98','#e2cba8'];
 return saunaCanvas(2048,768,(c,w,h)=>{
  let seed=9421;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  let k=0;for(let i=0;i<n;i++){const u=(i+.5)/n*total;while(k+1<starts.length-1&&starts[k+1]<u)k++;const t=(u-starts[k])/(starts[k+1]-starts[k]||1),y=pts[k][1]+(pts[(k+1)%pts.length][1]-pts[k][1])*t,l=i*w/n,b=w/n;c.fillStyle=y<SAUNA_DETAIL.claddingY?pale[i%pale.length]:warm[i%warm.length];c.fillRect(l,0,b+1,h);c.save();c.beginPath();c.rect(l,0,b,h);c.clip();for(let j=0;j<20;j++){const x=l+rand()*b;c.strokeStyle='rgba(62,34,17,'+(.022+.065*rand())+')';c.lineWidth=.5+rand()*1.1;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+(rand()-.5)*8,h*.29,x+(rand()-.5)*7,h*.72,x,h);c.stroke()}c.fillStyle='rgba(62,41,26,.42)';c.fillRect(l,0,1.3,h);c.fillStyle='rgba(255,235,212,.23)';c.fillRect(l+1.5,0,.8,h);c.restore()}
 })
}
function saunaOutline(hw,y0,y1,r){
 const raw=[];for(const [x,y,a] of [[hw-r,y0+r,-90],[hw-r,y1-r,0],[-hw+r,y1-r,90],[-hw+r,y0+r,180]])for(let i=0;i<=8;i++){const t=(a+i*90/8)*Math.PI/180;raw.push([x+r*Math.cos(t),y+r*Math.sin(t)])}
 const out=[];for(let i=0;i<raw.length;i++){const p=raw[i],q=raw[(i+1)%raw.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.16));for(let j=0;j<n;j++)out.push([p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n])}return out
}
function saunaCanvas(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function saunaTimberTexture(palette,count=18){
 return saunaCanvas(1024,512,(c,w,h)=>{
  let seed=5943;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  for(let i=0;i<count;i++){const x=i*w/count,b=w/count;c.fillStyle=palette[i%palette.length];c.fillRect(x,0,b+1,h);c.save();c.beginPath();c.rect(x,0,b,h);c.clip();
   for(let j=0;j<20;j++){const u=x+rand()*b,a=.025+rand()*.10;c.strokeStyle='rgba(53,30,16,'+a+')';c.lineWidth=.5+rand()*1.7;c.beginPath();c.moveTo(u,0);c.bezierCurveTo(u+3*Math.sin(j),h*.3,u-3*Math.cos(j),h*.7,u+rand()*2,h);c.stroke()}
   c.fillStyle='rgba(34,20,13,.4)';c.fillRect(x,0,1.3,h);c.fillStyle='rgba(255,235,192,.15)';c.fillRect(x+1.6,0,1,h);c.restore();
  }
 })
}
function saunaSunburstTexture(){
 return saunaCanvas(1024,680,(c,w,h)=>{
  const x=w*.5,y=h*(SAUNA.y1-1.98)/(SAUNA.y1-SAUNA.y0),r=h*.59/(SAUNA.y1-SAUNA.y0),clad=h*(SAUNA.y1-SAUNA_DETAIL.claddingY)/(SAUNA.y1-SAUNA.y0),colors=['#e3c9a3','#77523b','#bf976b','#543629','#e3c49b','#986b49'];
  c.fillStyle='#be966a';c.fillRect(0,0,w,h);c.save();c.beginPath();c.rect(0,0,w,clad);c.clip();
  for(let i=0;i<24;i++){const a=i*Math.PI/12,b=(i+1)*Math.PI/12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*w*1.6,y+Math.sin(a)*w*1.6);c.lineTo(x+Math.cos(b)*w*1.6,y+Math.sin(b)*w*1.6);c.closePath();c.fillStyle=colors[i%colors.length];c.fill();c.save();c.clip();c.strokeStyle='rgba(46,27,18,.10)';c.lineWidth=1;for(let k=-15;k<=15;k++){const a2=(a+b)/2;c.beginPath();c.moveTo(x+k*4,y+k*3);c.lineTo(x+k*4+Math.cos(a2)*w*1.5,y+k*3+Math.sin(a2)*w*1.5);c.stroke()}c.restore();c.strokeStyle='rgba(44,23,14,.6)';c.lineWidth=2;c.stroke()}
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle='#e3c69d';c.fill();c.save();c.clip();for(let i=0;i<110;i++){const xx=x-r+i*r/54;c.strokeStyle='rgba(100,62,28,'+(.03+.045*(i%4))+')';c.lineWidth=1;c.beginPath();c.moveTo(xx,y-r);c.bezierCurveTo(xx+3,y-r/2,xx-3,y+r/2,xx,y+r);c.stroke()}c.restore();c.strokeStyle='#4b2d1f';c.lineWidth=5;c.stroke();c.restore();
  // The actual rear wall is bright horizontal cladding below the sunburst.
  const board=h*.135/(SAUNA.y1-SAUNA.y0),palette=['#e6cfa9','#dac09b','#e2c7a2','#ead5b4'];for(let i=0;clad+i*board<h;i++){const yy=clad+i*board;c.fillStyle=palette[i%4];c.fillRect(0,yy,w,board);c.fillStyle='#9e805c';c.fillRect(0,yy, w,1.8);c.fillStyle='rgba(255,243,210,.48)';c.fillRect(0,yy+2,w,1.3);for(let j=0;j<13;j++){const q=yy+4+j*board/15;c.strokeStyle='rgba(131,91,49,.10)';c.lineWidth=.8;c.beginPath();c.moveTo(0,q);c.bezierCurveTo(w*.37,q+Math.sin(j)*1.8,w*.64,q-1.8,w,q);c.stroke()}}
 })
}
function saunaLogo(){
 return saunaCanvas(768,768,(c,w,h)=>{
  const x=w/2,y=h*.39,r=w*.235;
  const g=c.createRadialGradient(x,y,r*.92,x,y,r*1.48);g.addColorStop(0,'rgba(255,179,73,.90)');g.addColorStop(.52,'rgba(255,146,40,.35)');g.addColorStop(1,'rgba(255,130,30,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#231d18';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  c.save();c.beginPath();c.arc(x,y,r*.81,0,Math.PI*2);c.clip();c.strokeStyle='#efb875';c.lineWidth=1.6;
  for(let j=0;j<29;j++){c.beginPath();c.arc(x-r*.57,y+r*.70,r*.65+j*3.1,-Math.PI,0);c.stroke();c.beginPath();c.arc(x+r*.57,y+r*.70,r*.65+j*3.1,-Math.PI,0);c.stroke()}
  c.lineWidth=4;c.beginPath();c.arc(x,y,r*.81,0,Math.PI*2);c.stroke();c.beginPath();c.ellipse(x-r*.28,y+r*.20,r*.45,r*.69,-.55,0,Math.PI*2);c.stroke();c.beginPath();c.ellipse(x+r*.28,y+r*.20,r*.45,r*.69,.55,0,Math.PI*2);c.stroke();c.restore();
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f0bd80';c.font='500 23px Arial';c.fillText('SUNLEAF SAUNA',x,y+r*.69,r*1.5);
  c.font='400 41px Arial';c.shadowColor='#ff993c';c.shadowBlur=14;c.fillText('S U N L E A F   S A U N A',x,h*.76,w*.96);
 })
}
function saunaStainedGlass(){
 return saunaCanvas(320,480,(c,w,h)=>{
  c.fillStyle='#263f37';c.fillRect(0,0,w,h);const x=w*.5,y=h*.63;
  for(let i=0;i<12;i++){const a=Math.PI+i*Math.PI/12,b=a+Math.PI/12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*w*2,y+Math.sin(a)*w*2);c.lineTo(x+Math.cos(b)*w*2,y+Math.sin(b)*w*2);c.closePath();c.fillStyle=['#da762a','#eec447','#a64a2f','#ddd58a','#679481','#42664e'][i%6];c.fill();c.strokeStyle='#352920';c.lineWidth=4;c.stroke()}
  c.fillStyle='#edb844';c.beginPath();c.arc(x,y,55,0,Math.PI*2);c.fill();c.strokeStyle='#352920';c.lineWidth=5;c.stroke();c.fillStyle='#58875b';c.beginPath();c.ellipse(x-45,y+58,30,85,-.55,0,Math.PI*2);c.fill();c.stroke();c.beginPath();c.ellipse(x+45,y+58,30,85,.55,0,Math.PI*2);c.fill();c.stroke();c.strokeRect(2,2,w-4,h-4)
 })
}
function buildSunleaf(){
 const a=SAUNA,H=a.y1-a.y0,mid=(a.y1+a.y0)/2,root=new THREE.Group();root.name='Sunleaf Sauna';root.position.set(a.x,0,a.z);scene.add(root);saunaRoot=root;
 const timber=(color,rough=.74)=>{const m=wood.clone();m.color.set(color);m.roughness=rough;m.envMapIntensity=.32;m.side=THREE.DoubleSide;return m};
 const cedar=timber(0xb67845),trim=timber(0x986039),pale=timber(0xe4cba3),screen=timber(0x85705e),deck=timber(0xb39878),dark=material(0x302722,.82,.05),steel=material(0x92969a,.35,.72),black=material(0x232627,.84,.12);
 const outer=saunaOutline(a.half,a.y0,a.y1,.88),inner=outer.map(([x,y])=>[x*.948,mid+(y-mid)*.928]);
 const innerMat=material(0xffffff,.85,0,{map:saunaInteriorTimberTexture(inner),side:THREE.DoubleSide,envMapIntensity:.12});
 const rearMat=material(0xffffff,.84,0,{map:saunaSunburstTexture(),side:THREE.DoubleSide,envMapIntensity:.14});
 const shingleTex=saunaCanvas(512,512,(c,w,h)=>{c.fillStyle='#4e5053';c.fillRect(0,0,w,h);for(let row=0;row<8;row++)for(let col=-1;col<9;col++){const x=col*64+(row%2)*32,y=row*64;c.fillStyle=['#44474a','#515457','#595b5e','#494c50'][(row*7+col+20)%4];c.fillRect(x,y,64,64);c.strokeStyle='#292c2f';c.lineWidth=1.7;c.strokeRect(x,y,64,64);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(x+1,y+1,62,1)}});
 shingleTex.wrapS=shingleTex.wrapT=THREE.RepeatWrapping;
 const roof=material(0xffffff,.91,.02,{map:shingleTex,side:THREE.DoubleSide,envMapIntensity:.18});
 const glassMat=new THREE.MeshPhysicalMaterial({color:0x9ca5a5,roughness:.095,metalness:.06,clearcoat:1,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:.65});
 const add=(w,h,d,x,y,z,m,parent=root,shadow=true)=>box(w,h,d,x,y,z,m,{parent,shadow});
 const block=(x,z,w,d)=>walls.push({mesh:null,x0:a.x+x-w/2,x1:a.x+x+w/2,z0:a.z+z-d/2,z1:a.z+z+d/2});
 const shell=(pts,z0,z1,mat,roofOnly=false,cutArt=false)=>{
  const v=[],idx=[],uv=[];let len=0;const perimeter=pts.reduce((sum,p,i)=>sum+Math.hypot(pts[(i+1)%pts.length][0]-p[0],pts[(i+1)%pts.length][1]-p[1]),0),det=SAUNA_DETAIL,scale=roofOnly?1.9:perimeter;
  const quad=(p,q,u0,u1,front,back)=>{const k=v.length/3,vy=z=>roofOnly?Math.abs(z-z0)/1.9:(z-z0)/(z1-z0);v.push(p[0],p[1],front,p[0],p[1],back,q[0],q[1],front,q[0],q[1],back);uv.push(u0/scale,vy(front),u0/scale,vy(back),u1/scale,vy(front),u1/scale,vy(back));idx.push(k,k+1,k+2,k+1,k+3,k+2)};
  for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(!roofOnly||Math.min(p[1],q[1])>1.45){
    if(cutArt&&Math.abs(p[0]-q[0])<.00001&&Math.abs(p[0])>1.8&&Math.abs(p[1]-q[1])>.0001){
     const ts=[0,1,...[det.artY0,det.artY1].map(y=>(y-p[1])/(q[1]-p[1])).filter(t=>t>0&&t<1)].sort((a,b)=>a-b);
     for(let j=0;j<ts.length-1;j++){const t=ts[j],u=ts[j+1],A=[p[0],p[1]+(q[1]-p[1])*t],B=[q[0],p[1]+(q[1]-p[1])*u],y=(A[1]+B[1])/2;
      if(y>det.artY0&&y<det.artY1){quad(A,B,len+d*t,len+d*u,z0,det.artZ1);quad(A,B,len+d*t,len+d*u,det.artZ0,z1)}else quad(A,B,len+d*t,len+d*u,z0,z1)
     }
    }else quad(p,q,len,len+d,z0,z1)
   }len+=d}
  return surface(v,idx,mat,uv,true,root)
 };
 const face=(pts,z,mat,holes=[],repeat=1)=>{
  const shape=new THREE.Shape();pts.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();shape.holes.push(...holes);
  const g=new THREE.ShapeGeometry(shape,40),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)/(a.half*2)+.5)*repeat,(p.getY(i)-a.y0)/H*repeat);
  const mesh=new THREE.Mesh(g,mat);mesh.position.z=z;mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh
 };
 const rim=(out,inn,z,m)=>{const v=[],idx=[],uv=[];for(let i=0;i<=out.length;i++){const j=i%out.length;for(const p of [out[j],inn[j]]){v.push(p[0],p[1],z);uv.push(p[0]*2,p[1]*2)}if(i<out.length){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}return surface(v,idx,m,uv,true,root)};
 const outdoor=add(8.35,.105,11.3,0,.0525,1.20,deck,root,false);for(let i=0;i<34;i++)add(8.34,.009,.012,0,.112,-4.40+i*.33,dark,root,false);
 // Two timber-clad entrance panels, softly lit sign, and a clear central gateway.
 for(const sign of [-1,1]){const x=sign*2.15;add(2.72,2.85,.19,x,1.52,5.08,screen);add(2.83,.08,.29,x,2.99,5.08,black);block(x,5.08,2.72,.23);for(let i=0;i<19;i++){const px=x-1.30+i*.144;add(.014,2.77,.018,px,1.51,5.185,dark,root,false);add(.014,2.77,.018,px,1.51,4.975,dark,root,false)}}
 const logoMat=new THREE.MeshBasicMaterial({map:saunaLogo(),transparent:true,depthWrite:false,toneMapped:false});
 makePlane(2.48,2.48,logoMat,-2.15,1.65,5.197,0,root);
 const lanternGlow=new THREE.MeshBasicMaterial({color:0xffb86f,toneMapped:false});
 function light(color,power,distance,x,y,z,kind){const l=new THREE.PointLight(color,0,distance,2);l.position.set(x,y,z);l.userData.saunaLight=true;l.visible=false;root.add(l);saunaLights.push({light:l,power,kind});return l}
 for(const side of [-1,1]){add(.16,.27,.12,side*1.05,2.35,5.20,black);add(.11,.12,.025,side*1.05,2.29,5.27,lanternGlow,root,false);light(0xffb36e,24,5.5,side*1.75,1.05,5.65,'exterior')}
 // Open courtyard furniture, usable by visitors. Every seat has a clear stand point.
 function benchSeat(x,z,w,d,top,faceX,faceZ,inside){
  const g=new THREE.Group();g.position.set(x,0,z);root.add(g);const planks=d>w?Math.ceil(w/.135):Math.ceil(d/.135);
  const slab=add(w,.11,d,0,top-.055,0,pale,g);const seam=dark;
  for(let i=1;i<planks;i++)if(d>w)add(.008,.003,d-.018,-w/2+i*w/planks,top+.001,0,seam,g,false);else add(w-.018,.003,.008,0,top+.001,-d/2+i*d/planks,seam,g,false);
  for(const z2 of [-d*.31,d*.31])add(w*.80,top-.13,.15,0,(top-.13)/2+.11,z2,trim,g);
  const rot=Math.atan2(-faceX,-faceZ);const seat={sauna:true,inside,x:a.x+x,z:a.z+z,y:top+.90,rot,exitX:a.x+x+faceX*(w/2+.63),exitZ:a.z+z+faceZ*(d/2+.63)};
  slab.userData.seat=seat;targets.push(slab);saunaSeats.push(seat);block(x,z,w,d);batchFurniture(g);return g
 }
 for(const side of [-1,1]){benchSeat(side*3.12,2.28,.68,2.55,.61,-side,0,false);benchSeat(side*2.15,6.08,2.32,.62,.56,0,1,false);add(.72,.12,.72,side*3.05,.68,4.02,deck);add(.47,.52,.47,side*3.05,.37,4.02,trim);block(side*3.05,4.02,.72,.72);
  for(const z of [4.02,6.1]){const x=side*3.05,y=z===4.02?.84:.66;add(.14,.20,.14,x,y,z,black);add(.09,.13,.09,x,y+.02,z,lanternGlow,root,false)}}
 // Real rounded pod shell with cut-out entry and round glass window.
 const edge=outer.map(([x,y])=>[x*.966,mid+(y-mid)*.936]);shell(outer,.16,-a.depth,cedar);shell(inner,.04,-a.depth+.06,innerMat,false,true);
 const roofPts=outer.map(([x,y])=>[x*1.021,mid+(y-mid)*1.025]);shell(roofPts,.29,-a.depth-.10,roof,true);
 rim(outer,edge,.175,trim);rim(outer,edge,-a.depth-.015,trim);
 const doorLeft=a.doorX-a.doorW/2,doorRight=a.doorX+a.doorW/2,doorBottom=.18,doorTop=2.19,winX=.91,winY=1.46,winR=.79;
 const hole=new THREE.Path();hole.moveTo(doorLeft,doorBottom);hole.lineTo(doorLeft,doorTop);hole.lineTo(doorRight,doorTop);hole.lineTo(doorRight,doorBottom);hole.closePath();
 const circular=new THREE.Path();circular.absarc(winX,winY,winR,0,Math.PI*2,true);face(outer,.055,cedar,[hole,circular],3.2);
 face(outer,-a.depth,cedar,[],3.2);face(inner,-a.depth+.075,rearMat);
 // The lower pale cladding meets the radial timber at a shallow horizontal cap.
 add(3.88,.085,.075,0,SAUNA_DETAIL.claddingY,-a.depth+.115,pale);
 const ring=new THREE.Mesh(new THREE.RingGeometry(winR-.015,winR+.105,56),trim);ring.position.set(winX,winY,.082);root.add(ring);
 const pane=new THREE.Mesh(new THREE.CircleGeometry(winR-.005,56),glassMat);pane.position.set(winX,winY,.060);root.add(pane);
 for(const x of [doorLeft-.028,doorRight+.028])add(.075,doorTop-doorBottom+.08,.14,x,(doorTop+doorBottom)/2,.095,trim);
 add(a.doorW+.13,.075,.14,a.doorX,doorTop+.035,.095,trim);
 // Glazed outward-opening door follows visitors automatically, like the gallery doors.
 saunaDoor=new THREE.Group();saunaDoor.position.set(doorLeft,doorBottom,.13);root.add(saunaDoor);const dh=doorTop-doorBottom;
 for(const x of [.046,a.doorW-.046])add(.092,dh,.08,x,dh/2,0,trim,saunaDoor);for(const y of [.045,dh-.045])add(a.doorW,.09,.08,a.doorW/2,y,0,trim,saunaDoor);
 add(a.doorW-.17,dh-.16,.026,a.doorW/2,dh/2,0,glassMat,saunaDoor,false);add(.095,.29,.12,a.doorW-.17,.95,.055,steel,saunaDoor,false);
 // Invisible collision boundaries match the actual front openings and side walls.
 const wallLeft=-a.half,wallRight=a.half;
 block((wallLeft+doorLeft)/2,.05,doorLeft-wallLeft,.13);block((doorRight+wallRight)/2,.05,wallRight-doorRight,.13);
 block(-a.half+.06,-a.depth/2,.14,a.depth);block(a.half-.06,-a.depth/2,.14,a.depth);block(0,-a.depth+.055,a.half*2,.14);
 const floorMat=material(0xa6a5a0,.74,.015,{envMapIntensity:.10});
 add(3.77,.10,a.depth-.17,0,.15,-a.depth/2,floorMat);
 add(3.60,.075,1.49,0,.236,-2.945,floorMat);add(3.60,.022,.035,0,.274,-2.20,black,root,false);
 // Mitred benches: actual angular volumes and individual lengthwise joints,
 // low forward seating and elevated trapezoidal benches at the heater end.
 function angularBench(side,points,top,seatZ){
  const poly=points.map(([x,z])=>[side*x,z]),g=new THREE.Group();root.add(g);saunaBenchPolygons.push(poly);
  const center=poly.reduce((v,p)=>[v[0]+p[0]/poly.length,v[1]+p[1]/poly.length],[0,0]);
  const inset=(k)=>poly.map(p=>[center[0]+(p[0]-center[0])*k,center[1]+(p[1]-center[1])*k]);
  const prism=(p,y,thick,mat,bevel=.009)=>{const shape=new THREE.Shape();p.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();
   const geo=new THREE.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:1});geo.rotateX(-Math.PI/2);geo.translate(0,y-thick,0);
   const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=false;mesh.receiveShadow=true;g.add(mesh);return mesh};
  const slab=prism(poly,top,.105,pale,.011),base=inset(.83);for(let y=.30;y<top-.12;y+=.095)prism(base,Math.min(y+.082,top-.12),.081,pale,.003);
  const min=Math.min(...poly.map(p=>p[0])),max=Math.max(...poly.map(p=>p[0]));
  for(let x=min+.13;x<max-.06;x+=.135){const crossings=[];for(let i=0,j=poly.length-1;i<poly.length;j=i++){const p=poly[j],q=poly[i];if((p[0]>x)!==(q[0]>x))crossings.push(p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]))}crossings.sort((a,b)=>a-b);for(let j=0;j+1<crossings.length;j+=2)add(.005,.002,crossings[j+1]-crossings[j]-.026,x,top+.012,(crossings[j]+crossings[j+1])/2,dark,g,false)}
  const seat={sauna:true,inside:true,x:a.x+side*1.41,z:a.z+seatZ,y:top+.90,rot:side*Math.PI/2,exitX:a.x+side*.17,exitZ:a.z+seatZ};slab.userData.seat=seat;targets.push(slab);saunaSeats.push(seat);
 }
 for(const side of [-1,1])angularBench(side,[[1.83,-.90],[1.83,-2.13],[.93,-2.13],[.93,-1.69],[1.29,-.90]],.64,-1.52);
 angularBench(1,[[1.83,-2.13],[1.83,-3.66],[.82,-3.66],[.69,-2.85],[1.02,-2.13]],.94,-2.90);
 angularBench(-1,[[1.83,-2.13],[1.83,-2.57],[.89,-2.57],[.72,-2.39],[1.01,-2.13]],.91,-2.36);
 for(const side of [-1,1]){
  // Pale horizontal lower cladding and an LED concealed under its backrest.
  add(.095,.18,2.54,side*1.847,1.12,-2.05,pale);const ledMat=new THREE.MeshBasicMaterial({color:0x5bdeff,toneMapped:false});saunaLeds.push(ledMat);
  add(.024,.024,2.50,side*1.787,1.025,-2.05,ledMat,root,false);add(.030,.022,2.43,side*1.62,.37,-2.02,ledMat,root,false);light(0x5bdeff,26,4.1,side*1.27,.42,-2.15,'mood')
 }
 const ceilLED=new THREE.MeshBasicMaterial({color:0xfce6cb,toneMapped:false});add(.026,.028,3.55,0,2.72,-1.9,ceilLED,root,false);light(0xffe6c6,25,5,0,2.49,-1.85,'interior');
 // True rectangular recesses in the vertical wall, not raised picture blocks.
 const det=SAUNA_DETAIL,iw=a.half*.948,cy=(det.artY0+det.artY1)/2,cz=(det.artZ0+det.artZ1)/2,wh=det.artY1-det.artY0,ww=det.artZ1-det.artZ0;
 for(const side of [-1,1]){
  const lining=side*(iw+.035),back=side*(iw+.067),frame=side*(iw-.018);
  add(.028,wh,ww,side*(iw+.078),cy,cz,dark);
  for(const yy of [det.artY0+.021,det.artY1-.021])add(.082,.042,ww,lining,yy,cz,trim);
  for(const zz of [det.artZ0+.023,det.artZ1-.023])add(.082,wh,.046,lining,cy,zz,trim);
  for(const yy of [det.artY0,det.artY1])add(.039,.075,ww+.12,frame,yy,cz,trim);
  for(const zz of [det.artZ0,det.artZ1])add(.039,wh+.12,.075,frame,cy,zz,trim);
  const stained=new THREE.MeshBasicMaterial({map:saunaStainedGlass(),toneMapped:true});makePlane(ww-.10,wh-.10,stained,back,cy,cz,side===1?-Math.PI/2:Math.PI/2,root);
  const g=new THREE.Group();g.position.set(side*1.47,2.38,-1.38);g.rotation.z=-side*.34;root.add(g);add(.34,.20,.63,0,0,0,pale,g);const speaker=new THREE.Mesh(new THREE.CircleGeometry(.111,24),black);speaker.rotation.x=Math.PI/2;speaker.position.set(0,-.102,0);g.add(speaker)
 }
 // Compact wood-burning heater, stones and stainless flue. Decorative only.
 function cyl(rt,rb,height,x,y,z,m,n=24){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,height,n),m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh}
 const sx=-1.24,sz=-3.00;cyl(.34,.36,.78,sx,.59,sz,black);cyl(.365,.365,.13,sx,1.02,sz,steel);cyl(.10,.10,2.60,sx,2.30,sz,steel,18);cyl(.15,.15,.07,sx,3.61,sz,steel,18);block(sx,sz,.77,.77);
 const rock=material(0x74706b,.95),basket=new THREE.Group();root.add(basket);for(let i=0;i<11;i++){const angle=i*2.39996,r=.26*Math.sqrt(i/11);const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.075+(i%3)*.018,0),rock);b.position.set(sx+Math.cos(angle)*r,1.13+(i%3)*.025,sz+Math.sin(angle)*r);b.scale.set(1.2,.72,.88);basket.add(b)}
 add(.24,.23,.04,sx,.56,sz+.36,steel);add(.15,.025,.085,sx,.57,sz+.405,black);
 // Timber privacy panels and climbing greenery wrap around the retreat.
 // Keep the entire front entry and existing bench exits clear.
 const fenceSlatTexture=saunaTimberTexture(['#85705e','#8d7865','#796653','#907b66'],15);
 function fencePanel(x,z,rot,length,trellis){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;root.add(g);const height=2.28,lo=-length/2,hi=length/2;
  for(const xx of [lo+.04,hi-.04])add(.13,height+.13,.14,xx,height/2+.065,0,screen,g);
  for(const yy of [.22,height-.04])add(length,.105,.12,0,yy,0,screen,g);
  if(!trellis){const m=screen.clone();m.map=fenceSlatTexture;m.normalMap=null;m.roughnessMap=null;m.color.set(0xffffff);m.side=THREE.DoubleSide;const p=new THREE.Mesh(new THREE.PlaneGeometry(length-.14,height-.31),m);p.position.set(0,height/2+.08,0);p.receiveShadow=true;g.add(p)}
  else{
   const bar=(x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);if(len<.04)return;const m=add(.037,len,.040,(x0+x1)/2,(y0+y1)/2,0,trim,g,false);m.rotation.z=-Math.atan2(dx,dy)};
   const L=lo+.095,R=hi-.095,B=.27,T=height-.11;
   for(const slope of [-1,1])for(let b=B-length;b<T+length;b+=.34){const candidates=[[L,b+slope*L],[R,b+slope*R],[(B-b)/slope,B],[(T-b)/slope,T]].filter(([x,y])=>x>=L-1e-6&&x<=R+1e-6&&y>=B-1e-6&&y<=T+1e-6);if(candidates.length>=2)bar(...candidates[0],...candidates[candidates.length-1])}
   // One small real three-dimensional leaf mesh per panel; no alpha cards,
   // animations or separate objects for hundreds of leaves.
   const v=[],idx=[],colors=[];let seed=Math.floor((x+10)*1239+(z+10)*7221);const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
   for(let vine=0;vine<5;vine++){const baseX=L+.15+(R-L-.30)*vine/4;for(let i=0;i<26;i++){const t=i/25,y=.26+t*(T-.22),xx=Math.max(L+.04,Math.min(R-.04,baseX+.17*Math.sin(t*7+vine)+(rand()-.5)*.24)),zz=(rand()-.5)*.25;
    for(const dir of [-1,1]){const a=rand()*Math.PI*.65+.16,dx=dir*Math.cos(a),dy=Math.sin(a),l=.085+rand()*.10,w=l*(.35+rand()*.19),q=v.length/3,k=.73+rand()*.36;v.push(xx,y,zz,xx+dx*l*.48-dy*w,y+dy*l*.48+dx*w,zz+.026,xx+dx*l,y+dy*l,zz+.018,xx+dx*l*.48+dy*w,y+dy*l*.48-dx*w,zz-.025);for(let j=0;j<4;j++)colors.push(.10*k,.25*k+.035*(j===1),.065*k);idx.push(q,q+1,q+2,q,q+2,q+3)}
   }}
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();const leaf=new THREE.Mesh(geo,material(0xffffff,.93,0,{vertexColors:true,side:THREE.DoubleSide,envMapIntensity:.10}));g.add(leaf);
  }
  batchFurniture(g);
  if(Math.abs(Math.cos(rot))<.1)block(x,z,.16,length);else block(x,z,length,.16);
 }
 for(const side of [-1,1])for(let i=0;i<5;i++)fencePanel(side*4.43,-3.57+i*2.08,Math.PI/2,2.10,i===1||i===3);
 for(let i=0;i<4;i++)fencePanel(-3.32+i*2.21,-4.76,0,2.23,i===0||i===3);
 for(const side of [-1,1])fencePanel(side*3.97,5.08,0,.93,true);
 // All decorative boards are merged by material; doors and clickable seats
 // stay separate. No extra reflection, shadow or volumetric render pass.
 batchFurniture(root);
 const gravel=material(0xffffff,.94,0,{map:gardenGroundTexture('gravel'),side:THREE.DoubleSide});
 gardenPath([[15,-34],[20,-34.5],[24.8,-36.0],[a.x,a.z+7.05]],2.25,gravel);
}
function updateSunleaf(dt){
 if(!saunaRoot||!camera)return;
 const p=camera.position,a=SAUNA,ground=level===0&&!liftTravel&&stairProgress===null,area=ground&&isSaunaArea(p.x,p.z),inside=ground&&isSaunaInterior(p.x,p.z),near=ground&&Math.hypot(p.x-a.x,p.z-a.z)<13.5;
 const nearDoor=ground&&Math.hypot(p.x-a.x-a.doorX,p.z-a.z)<1.9;
 saunaDoorOpen+=((nearDoor?1:0)-saunaDoorOpen)*Math.min(1,dt*4.5);saunaDoor.rotation.y=-Math.PI*.52*saunaDoorOpen;
 const mood={blue:0x66cfff,green:0x63e8a4,amber:0xffb473}[saunaMood]||0x66cfff;
 for(const m of saunaLeds)m.color.set(mood).multiplyScalar(.20+.80*buildingLightLevel);
 for(const l of saunaLights){const outside=l.kind==='exterior';l.light.visible=near&&(outside?nightAmount>.015:area||inside);l.light.intensity=l.power*buildingLightLevel*(outside?nightAmount:1);if(l.kind==='mood')l.light.color.set(mood)}
 const control=$('sauna-controls');if(control)control.hidden=!inside;
}
function buildGarden(){
 const gravel=material(0xffffff,.94,0,{map:gardenGroundTexture('gravel'),side:THREE.DoubleSide});
 const loop=Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;return [8.8*Math.sin(a),-44+10.3*Math.cos(a)]});
 gardenPath(loop,2.7,gravel,true);gardenPath([[0,-27.08],[0,-30.8],[0,-33.95]],3.35,gravel);
 gardenPath([[-8.75,-44],[-11.8,-44.5],[-14,-48],[-15,-52.7]],2.1,gravel);
 gardenPath([[8.75,-44],[12,-44.4],[14.5,-39],[15,-34]],2.1,gravel);
 gardenPath([[0,-54.1],[0,-55.65]],2.2,gravel);
 const coping=material(0xc4bda9,.82);const rim=Array.from({length:97},(_,i)=>{const a=i/96*2*Math.PI;return new THREE.Vector3(5.43*Math.sin(a),.12,-44+7.43*Math.cos(a))});tube(rim,.15,coping);
 const pondGeo=new THREE.CircleGeometry(1,128);makeReflectingWater(pondGeo,0,-44,5.34,7.34);
 // The distant photograph is set on a large curved horizon, not attached to the camera.
 // The continuous world panorama is built by buildWorld().
 // Quiet forest clearing: no billboard vegetation or ornamental planters.
 bench(-12.4,-39,true);bench(12.1,-49,true);bench(-4.2,-55.2);bench(4.2,-32.1);
 // Quiet little groups of real, curved ornamental grasses. One mesh for all
 // blades, no spheres, billboard trees, alpha sorting, or animated foliage.
 const blades=[],indices=[],colors=[];let seed=918273;
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 function tuft(x,z,size){
  const count=14;
  for(let j=0;j<count;j++){
   const a=rand()*Math.PI*2,dx=Math.cos(a),dz=Math.sin(a),l=size*(.55+rand()*.65),bend=l*(.34+rand()*.60),width=size*(.042+rand()*.036),off=rand()*size*.15;
   const shade=new THREE.Color().setRGB(.12+rand()*.075,.19+rand()*.085,.075+rand()*.07);
   const base=blades.length/3;
   for(let k=0;k<=3;k++){
    const t=k/3,h=l*(t-.20*t*t),r=off+bend*t*t,w=width*(1-t)*.5+.001;
    for(const side of [-1,1]){blades.push(x+dx*r+dz*w*side,.012+h,z+dz*r-dx*w*side);colors.push(shade.r*(.62+.52*t),shade.g*(.68+.46*t),shade.b*(.66+.48*t))}
    if(k<3){const i=base+2*k;indices.push(i,i+2,i+1,i+1,i+2,i+3)}
   }
  }
 }
 for(const side of [-1,1])for(const [x,z,count] of [[15.8,-39,4],[17.8,-47,5],[11.3,-56.4,4]]){
  for(let i=0;i<count;i++)tuft(side*(x+(rand()-.5)*.8),z+(i-(count-1)/2)*.75,.48+rand()*.28);
 }
 const planting=new THREE.BufferGeometry();planting.setAttribute('position',new THREE.Float32BufferAttribute(blades,3));planting.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));planting.setIndex(indices);planting.computeVertexNormals();
 const grasses=new THREE.Mesh(planting,material(0xffffff,.96,0,{vertexColors:true,side:THREE.DoubleSide,envMapIntensity:.12}));grasses.name='small-ornamental-grass-beds';grasses.receiveShadow=true;scene.add(grasses);
 sign(['ELSEWHERE'],0,6.25,-27.39,Math.PI,4.7,1);if(saunaEnabled)buildSunleaf();
}
function updateGarden(now){if(gardenWater)gardenWater.value=now*.001}

function marbleTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024;const c=canvas.getContext('2d'),im=c.createImageData(1024,1024),a=im.data;
 let seed=123456;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){let q=x/1024,p=y/1024;
 const flow=q*1.9+p*.74+.05*Math.sin(p*15)+.018*Math.cos(q*29+p*19)+.029*Math.sin((p+q)*25);
 const vein=Math.pow(Math.abs(Math.cos(flow*10)),30);const fog=Math.sin(q*24+p*7)*Math.sin(p*18-q*11)*4;
 const v=224+fog+3*rnd()-18*vein;let i=(y*1024+x)*4;a[i]=v+6;a[i+1]=v+4;a[i+2]=v;a[i+3]=255}
 c.putImageData(im,0,0);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(4,4);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
// The architecture is generated as actual 3D surfaces, not camera-attached scenery.
const LEVEL=7.65, STAIR_A=3.68, STAIR_GAP=.24, STAIR_IN=.22, STAIR_OUT=.48, LIFT={x:8.75,z:4.7}, DOME={z:21.5,r:10.3,base:2.55};
let stairProgress=null,seated=null,librarySeats=[],libraryBlocks=[],slidingDoors=[];
let level=0,liftTravel=null,liftCabin,liftDoors=[],liftDoorTime=1,domeVideo,domeMaterial,domeReady=false,domeInside=false,domeSource='',domePlayTried=false,domeObjectURL='',domeLoadError='',domePlaybackKey='',domeLastSave=0,domeHosted=false,domeSeekPending=false;
const ellipse=(x,z,rx,rz)=>Math.hypot(x/rx,z/rz);
function surface(vertices,indices,mat,uvs=null,shadow=true,parent=scene){
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 if(!uvs&&mat.userData.concrete){uvs=[];for(let i=0;i<vertices.length;i+=3)uvs.push((vertices[i]+vertices[i+2])*.32,vertices[i+1]*.32)}if(uvs)g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();
 const m=new THREE.Mesh(g,mat);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m
}
function annulus(rx,rz,inner,outer,y,thick,mat){
 const v=[],idx=[],uv=[],n=128;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;for(const [r,h] of [[inner,y],[outer,y],[outer,y-thick],[inner,y-thick]]){const x=rx*r*Math.cos(a),z=rz*r*Math.sin(a);v.push(x,h,z);uv.push(x*.13,z*.13)}if(i<n){const j=i*4;for(let k=0;k<4;k++){const k2=(k+1)%4;idx.push(j+k,j+4+k,j+k2,j+k2,j+4+k,j+4+k2)}}}
 return surface(v,idx,mat,uv)
}
function ellipticalWall(rx,rz,y0,y1,min,max,mat,{segments=100,offset=0,wave=0}={}){
 const v=[],idx=[],uv=[];for(let i=0;i<=segments;i++){const a=min+(max-min)*i/segments;for(const [y,h] of [[y0,0],[y1,1]]){const r=1+offset+(wave*Math.sin(a*3+0.6))*h;v.push(rx*r*Math.cos(a),y,rz*r*Math.sin(a));uv.push(i/segments*(max-min)*(rx+rz)*.21,y*.42)}if(i<segments){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}}
 return surface(v,idx,mat,uv,mat!==glass)
}
function ringCurve(rx,rz,y,amp,phase=0){
 return Array.from({length:129},(_,i)=>{let a=i/128*Math.PI*2;return new THREE.Vector3(rx*Math.cos(a),y+amp*Math.sin(a*2+phase),rz*Math.sin(a))})
}
function ringArc(rx,rz,y,amp,start,end,phase=0){return Array.from({length:129},(_,i)=>{const a=start+(end-start)*i/128;return new THREE.Vector3(rx*Math.cos(a),y+amp*Math.sin(a*2+phase),rz*Math.sin(a))})}
function floorPlane(w,d,x,y,z,mat){const m=new THREE.Mesh(mat.userData.concrete?uvScale(new THREE.PlaneGeometry(w,d),w,d):new THREE.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m}
function closeAtriumRoofCorners(){
 // Solid transition from rectangular lower walls to the elliptical balcony footprint.
 // Every point lies outside the elliptical floor; the open central atrium is preserved.
 const v=[],idx=[],uv=[],n=160;
 for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),q=Math.sin(a);
  const x=9.8*c,z=8.75*q;const k=Math.min(10.24/Math.max(.0001,Math.abs(c)),9.22/Math.max(.0001,Math.abs(q)));
  for(const [xx,zz] of [[x,z],[k*c,k*q]]){v.push(xx,LEVEL-.40,zz);uv.push(xx*.55,zz*.55)}
  if(i<n){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}
 }
 const m=concreteClone(ceiling);m.side=THREE.DoubleSide;surface(v,idx,m,uv);
 // Upper structural join, spanning the same footprint and sealing open triangular slivers.
 for(const x of [-10.06,10.06])box(.40,.55,18.42,x,LEVEL-.29,0,archStone);
 for(const z of [-9.05,9.05])box(20.3,.55,.42,0,LEVEL-.29,z,archStone);
}
function buildUpperGallery(){
 // Both elevations and the external enclosure are derived from the same plan.
 const doubleStone=concreteClone(archStone);doubleStone.side=THREE.DoubleSide;
 const marble=concreteClone(stone);marble.side=THREE.DoubleSide;
 const glassMat=glass;
 // The lift annex is part of the actual upper floor, not a disconnected cage.
 box(3.9,.46,3.38,8.65,LEVEL-.25,4.7,doubleStone);
 annulus(9.8,8.75,.48,1,LEVEL,.46,marble);
 annulus(9.95,8.9,.48,1.02,LEVEL-.12,.28,doubleStone);
 // Real, transparent outer glazing, interrupted by opaque curving exhibition walls.
 
 const sections=[[.86,Math.PI*2+.26]];
 for(const [a,b] of sections){ellipticalWall(9.72,8.67,LEVEL,LEVEL*2-.08,a,b,doubleStone,{segments:128,wave:0});}for(const [a,z] of [[.26,3.04],[.86,6.36]]){const x=9.72*Math.cos(a),zz=8.67*Math.sin(a),w=Math.hypot(x-10.43,zz-z);const infill=box(w+.15,LEVEL-.12,.33,(x+10.43)/2,LEVEL+(LEVEL-.12)/2,(zz+z)/2,doubleStone);infill.rotation.y=-Math.atan2(z-zz,10.43-x)} 
 // The rail is exactly at the edge of the usable upper gallery.
 ellipticalWall(9.8*.48,8.75*.48,LEVEL+.06,LEVEL+1.15,0,Math.PI*2,glassMat,{segments:96});
 tube(ringArc(9.8*.48,8.75*.48,LEVEL+1.16,0,0,Math.PI*2),.052,metal);
 // Continuous glass balustrade needs no separate internal support posts.
 // Cantilevered, white sculptural exoskeleton. The roof and balcony band follow the actual upper level.
 exteriorStructureTube(ringArc(9.62,8.61,LEVEL-.28,.12,.92,Math.PI*2+.22),.22,doubleStone);exteriorStructureTube(ringArc(10.02,8.95,LEVEL*2-.12,.10,.92,Math.PI*2+.22,1),.25,doubleStone);
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.14;if(i===0||i===1)continue;
  const points=Array.from({length:32},(_,j)=>{const u=j/31,q=a+.38*Math.sin(u*Math.PI);const r=1.0+.12*Math.sin(u*Math.PI);return new THREE.Vector3(Math.cos(q)*10.1*r,LEVEL-.4+(LEVEL+.27)*u,Math.sin(q)*9*r)});
  exteriorStructureTube(points,.19,doubleStone)
 }
 // The continuous balcony and closed rectangular-to-elliptical transition already seal this area; no suspended structural ribbons.
 for(const a of [.65,2.2,3.8,5.4]){const l=new THREE.PointLight(0xffebd5,66,15,2);l.position.set(7.1*Math.cos(a),13.3,6.2*Math.sin(a));scene.add(l)}
 // Upper gallery signage is mounted above the lift door inside its shaft face.
 // Linde's works are arranged evenly around the opaque curved exhibition wall, avoiding lift opening.
 const upperScope=scopeBegin(),frameMat=material(0x151515,.55,.13),mountMat=material(0xd9d3c4,.85);
 for(let i=0;i<lindeArt.length;i++){
 const a=.99+i*(Math.PI*2-.79)/15,x=9.45*Math.cos(a),z=8.40*Math.sin(a),rot=Math.atan2(-x,-z),item=lindeArt[i];
 const g=new THREE.Group();g.position.set(x,LEVEL+2.42,z);g.rotation.y=rot;scene.add(g);
 artworkOrbits.push({x,z,y:LEVEL+2.42,rot,level:1,room:'upper',kind:'wall',near:3.7,min:1.65,max:2.55,arc:.42,title:item.title});
 const imgMat=new THREE.MeshBasicMaterial({color:0xffffff});const painting=makePlane(1,1,imgMat,0,0,.115,0,g);painting.visible=false;painting.userData.item=item;targets.push(painting);
 textureLoader.load(item.src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const ratio=t.image.width/t.image.height,h=Math.min(2.20,1.88/ratio),w=h*ratio;
  box(w+.28,h+.28,.13,0,0,.025,frameMat,{parent:g});box(w+.18,h+.18,.035,0,0,.09,mountMat,{parent:g,shadow:false});painting.scale.set(w,h,1);imgMat.map=t;imgMat.needsUpdate=true;painting.visible=true;
  const label=makePlane(.82,.24,new THREE.MeshBasicMaterial({map:textTexture([item.title,'Linde'],512,192,{dark:true}),transparent:true,depthWrite:false}),0,-h/2-.31,.13,0,g);label.userData.item=item;targets.push(label);renderer.shadowMap.needsUpdate=true;
 });
 
 }scopeEnd('upper',upperScope);
 

}
function sector(rx,rz,r0,r1,a0,a1,top,depth,mat,segments=12){
 const v=[],idx=[],uv=[];for(let i=0;i<=segments;i++){const a=a0+(a1-a0)*i/segments;for(const [r,y] of [[r0,top],[r1,top],[r1,top-depth],[r0,top-depth]]){const x=rx*r*Math.cos(a),z=rz*r*Math.sin(a);v.push(x,y,z);uv.push(x*.21,z*.21)}if(i<segments){const k=i*4;for(let j=0;j<4;j++){const h=(j+1)%4;idx.push(k+j,k+4+j,k+h,k+h,k+4+j,k+4+h)}}}
 idx.push(0,1,2,0,2,3);const k=segments*4;idx.push(k,k+2,k+1,k,k+3,k+2);return surface(v,idx,mat,uv)
}
function tryWalk(x,z){if(!walkable(x,z))return false;camera.position.x=x;camera.position.z=z;return true}
// A full third floor, enclosed by panoramic glazing with a shallow glass dome.
const libraryBooks=[
 {id:'alice',title:"Alice's Adventures in Wonderland",author:'Lewis Carroll',pg:11},
 {id:'time-machine',title:'The Time Machine',author:'H. G. Wells',pg:35},
 {id:'frankenstein',title:'Frankenstein',author:'Mary Shelley',pg:84},
 {id:'secret-garden',title:'The Secret Garden',author:'Frances Hodgson Burnett',pg:113},
 {id:'dorian-gray',title:'The Picture of Dorian Gray',author:'Oscar Wilde',pg:174},
 {id:'treasure-island',title:'Treasure Island',author:'Robert Louis Stevenson',pg:120}
];
const TERRACE_A=Math.PI*1.5,TERRACE_GAP=.30;
function angDiff(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b))}
function libraryBlock(x,z,rot,w,d){libraryBlocks.push({x,z,rot,w,d})}
function libraryWalkable(x,z){
 const r=ellipse(x,z,9.8,8.75),a=Math.atan2(z/8.75,x/9.8),extension=Math.abs(angDiff(a,TERRACE_A))<TERRACE_GAP-.045&&r<1.225;
 const annex=x>6.70&&x<10.1&&z>3.43&&z<5.96;
 if(!annex&&r>.963&&!extension)return false;
 if(x>7.23&&((z>3.0&&z<3.43)||(z>5.96&&z<6.45)))return false;
 for(const b of libraryBlocks){const dx=x-b.x,dz=z-b.z,u=dx*Math.cos(b.rot)-dz*Math.sin(b.rot),v=dx*Math.sin(b.rot)+dz*Math.cos(b.rot);if(Math.abs(u)<b.w/2+.24&&Math.abs(v)<b.d/2+.24)return false}
 return true
}
// The bevel is actual curved geometry, not a flat normal-map trick. Grid points
// are concentrated in the rounded corners, so large flat surfaces cost very little.
function furnitureBox(w,h,d,r,detail,mat,x,y,z,parent){
 const soft=!!mat.userData.weave,n=2*detail+(soft?2:1),geo=new THREE.BoxGeometry(1,1,1,n,n,n),p=geo.attributes.position,no=geo.attributes.normal,uv=geo.attributes.uv;
 const hw=w/2,hh=h/2,hd=d/2; r=Math.min(r,hw*.96,hh*.96,hd*.96);
 const remap=(v,half)=>{const i=Math.round((v+.5)*n);return i<=detail?-half+r*i/detail:soft&&i===detail+1?0:half-r*(n-i)/detail};
 const scale=mat.userData.weave?12:mat.userData.leather?5:mat.userData.wood?.55:1,faceCount=(n+1)*(n+1);
 for(let i=0;i<p.count;i++){
  const a=remap(p.getX(i),hw),b=remap(p.getY(i),hh),c=remap(p.getZ(i),hd);
  const u=THREE.MathUtils.clamp(a,-hw+r,hw-r),v=THREE.MathUtils.clamp(b,-hh+r,hh-r),q=THREE.MathUtils.clamp(c,-hd+r,hd-r);
  let dx=a-u,dy=b-v,dz=c-q;const len=Math.hypot(dx,dy,dz)||1;dx/=len;dy/=len;dz/=len;
  let px=u+r*dx,py=v+r*dy,pz=q+r*dz;
  if(soft){const fx=Math.max(0,1-(px/hw)**2),fy=Math.max(0,1-(py/hh)**2),fz=Math.max(0,1-(pz/hd)**2);px+=dx*Math.min(.024,hw*.14)*fy*fz;py+=dy*Math.min(.035,hh*.20)*fx*fz;pz+=dz*Math.min(.027,hd*.16)*fx*fy}
  p.setXYZ(i,px,py,pz);no.setXYZ(i,dx,dy,dz);
  const face=Math.floor(i/faceCount);uv.setXY(i,uv.getX(i)*(face<2?d:w)*scale,uv.getY(i)*(face<2?h:face<4?d:h)*scale);
 }
 p.needsUpdate=no.needsUpdate=uv.needsUpdate=true;geo.computeBoundingSphere();
 const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh
}
function wovenUpholstery(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(128,128);let seed=84;
 for(let yy=0;yy<128;yy++)for(let xx=0;xx<128;xx++){
  seed=seed*16807%2147483647;const warp=Math.cos(xx*Math.PI/4),weft=Math.cos(yy*Math.PI/4);
  const crossing=((xx>>3)+(yy>>3))%2===0,thread=crossing?warp+.28*weft:weft+.28*warp;
  const v=226+4.4*thread+4*(seed/2147483647-.5),k=(yy*128+xx)*4;
  im.data[k]=v;im.data[k+1]=v;im.data[k+2]=v;im.data[k+3]=255;
 }
 ctx.putImageData(im,0,0);const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const fabric=material(0xbeb3a4,.94,0,{map,bumpMap:map,bumpScale:.00028,envMapIntensity:.22});fabric.userData.weave=true;return fabric
}
// Batch the high-detail furniture by material and interaction target. This
// keeps the shader and draw-call cost of the new furniture close to the old one.
function batchFurniture(parent){
 const groups=new Map();
 for(const mesh of parent.children){
  if(!mesh.isMesh||mesh.material.transparent||mesh.material.isMeshBasicMaterial)continue;
  const tag=mesh.userData.seat?'seat':mesh.userData.book?.id||'static';
  const key=mesh.material.uuid+'|'+tag+'|'+Number(mesh.castShadow);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(mesh)
 }
 for(const list of groups.values()){
  if(list.length<2)continue;
  const pos=[],norm=[],uv=[],idx=[],v=new THREE.Vector3(),n=new THREE.Vector3(),normalMatrix=new THREE.Matrix3();
  for(const mesh of list){
   mesh.updateMatrix();normalMatrix.getNormalMatrix(mesh.matrix);
   const attrs=mesh.geometry.attributes,base=pos.length/3;
   for(let i=0;i<attrs.position.count;i++){
    v.fromBufferAttribute(attrs.position,i).applyMatrix4(mesh.matrix);pos.push(v.x,v.y,v.z);
    n.fromBufferAttribute(attrs.normal,i).applyMatrix3(normalMatrix).normalize();norm.push(n.x,n.y,n.z);
    uv.push(attrs.uv.getX(i),attrs.uv.getY(i))
   }
   for(let i=0;i<mesh.geometry.index.count;i++)idx.push(base+mesh.geometry.index.getX(i))
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeBoundingSphere();
  const first=list[0],merged=new THREE.Mesh(geo,first.material);merged.userData=first.userData;merged.castShadow=first.castShadow;merged.receiveShadow=true;parent.add(merged);
  if(first.userData.seat||first.userData.book)targets.push(merged);
  for(const mesh of list){const i=targets.indexOf(mesh);if(i>=0)targets.splice(i,1);parent.remove(mesh);mesh.geometry.dispose()}
 }
}
// A restrained leather-grain material and original gold-stamped bindings.
function leatherGrain(){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),im=ctx.createImageData(256,256);let seed=6781;
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  seed=seed*16807%2147483647;
  const p=x*Math.PI/32,q=y*Math.PI/32,grain=Math.sin(p*7+Math.sin(q*5))*Math.cos(q*7+Math.sin(p*3));
  const fine=Math.cos(p*11+q*9)*Math.cos(q*12-p*9),v=225+5*grain+3.4*fine+6*(seed/2147483647-.5),k=(y*256+x)*4;
  im.data[k]=im.data[k+1]=im.data[k+2]=v;im.data[k+3]=255
 }
 ctx.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function giltCover(book){
 const c=document.createElement('canvas');c.width=768;c.height=1024;const ctx=c.getContext('2d');
 ctx.strokeStyle='#cfb477';ctx.fillStyle='#e1ca8c';ctx.lineWidth=4;ctx.strokeRect(38,42,692,940);ctx.lineWidth=2;ctx.strokeRect(52,56,664,912);
 for(const [x,y,sx,sy] of [[85,88,1,1],[683,88,-1,1],[85,936,1,-1],[683,936,-1,-1]]){
  ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.beginPath();ctx.moveTo(0,67);ctx.bezierCurveTo(0,15,12,0,67,0);ctx.moveTo(0,27);ctx.bezierCurveTo(17,44,33,23,27,0);ctx.stroke();ctx.restore()
 }
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='400 74px Georgia';
 let lines=[],line='';for(const word of book.title.split(' ')){const candidate=line?line+' '+word:word;if(line&&ctx.measureText(candidate).width>590){lines.push(line);line=word}else line=candidate}if(line)lines.push(line);
 const titleY=405-(lines.length-1)*42;lines.forEach((v,i)=>ctx.fillText(v,384,titleY+i*84,585));
 ctx.font='32px Georgia';ctx.fillText(book.author.toUpperCase(),384,655,560);
 ctx.beginPath();ctx.moveTo(260,737);ctx.lineTo(508,737);ctx.stroke();ctx.beginPath();ctx.arc(384,780,12,0,Math.PI*2);ctx.stroke();
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
}
function furnitureContact(g,w,d){
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(w,d),softShadow);sm.rotation.x=-Math.PI/2;sm.position.y=.008;g.add(sm)
}
function buildLibrary(){
 const y=LEVEL*2,mat=concreteClone(archStone);mat.side=THREE.DoubleSide;
 const marble=concreteClone(stone);marble.side=THREE.DoubleSide;
 // The upper gallery is now capped by a continuous marble library floor.
 const slab=new THREE.Mesh(uvScale(new THREE.CylinderGeometry(1,1,.46,128),19.6,17.5),marble);slab.scale.set(9.8,1,8.75);slab.position.set(0,y-.23,0);slab.castShadow=true;slab.receiveShadow=true;scene.add(slab);
 box(3.9,.45,3.38,8.65,y-.24,LIFT.z,mat);
 const sections=[[0,.24],[.90,TERRACE_A-TERRACE_GAP],[TERRACE_A+TERRACE_GAP,Math.PI*2]];
 for(const [a,b] of sections){ellipticalWall(9.8,8.75,y,y+3.68,a,b,glass,{segments:90});tube(ringArc(9.8,8.75,y+3.68,0,a,b),.095,metal);}
 // Full dome over the whole floor: the ribs and glass follow the same ellipse.
 const canopyGlass=glass.clone();canopyGlass.side=THREE.DoubleSide;canopyGlass.opacity=.12;canopyGlass.roughness=.15;canopyGlass.envMapIntensity=.32;canopyGlass.depthWrite=false;
 const dome=new THREE.Mesh(uvScale(new THREE.SphereGeometry(1,64,28,0,Math.PI*2,0,Math.PI/2),57,15),canopyGlass);dome.scale.set(9.8,6.6,8.75);dome.position.y=y+3.68;dome.castShadow=false;dome.receiveShadow=false;dome.name='library-ceiling-ready-for-original-fish-master';scene.add(dome);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const points=Array.from({length:36},(_,j)=>{const t=j/35*Math.PI/2;return new THREE.Vector3(9.8*Math.sin(t)*Math.cos(a),y+3.68+6.6*Math.cos(t),8.75*Math.sin(t)*Math.sin(a))});tube(points,.055,metal)}
 for(const t of [Math.PI/7,Math.PI/3,Math.PI/2])tube(ringCurve(9.8*Math.sin(t),8.75*Math.sin(t),y+3.68+6.6*Math.cos(t),0),.072,metal);
 // Open-air north balcony, curved to match the building.
 sector(9.8,8.75,.95,1.26,TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP,y-.006,.38,mat,40);
 ellipticalWall(9.8*1.26,8.75*1.26,y+.05,y+1.14,TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP,glass,{segments:40});
 tube(ringArc(9.8*1.26,8.75*1.26,y+1.16,0,TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP),.06,metal);
 for(const a of [TERRACE_A-TERRACE_GAP,TERRACE_A+TERRACE_GAP]){const points=[1,1.26].map(r=>new THREE.Vector3(9.8*r*Math.cos(a),y+1.16,8.75*r*Math.sin(a)));tube(points,.06,metal);const v=[points[0].x,y+.05,points[0].z,points[1].x,y+.05,points[1].z,points[0].x,y+1.12,points[0].z,points[1].x,y+1.12,points[1].z];surface(v,[0,1,2,2,1,3],glass,null,false);const post=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.15,10),metal);post.position.set(points[1].x,y+.58,points[1].z);scene.add(post)}
 // A single, purpose-built walnut library cabinet. Solid beveled timber,
 // recessed black plinth, divided bays, and individually bound volumes.
 const libraryScope=scopeBegin(),shelfMat=wood.clone();shelfMat.color.set(0xd2c7b9);shelfMat.roughness=.87;shelfMat.roughnessMap=null;shelfMat.normalScale.set(.09,.09);shelfMat.envMapIntensity=.20;shelfMat.userData.wood=true;
 const rearMat=shelfMat.clone();rearMat.color.set(0xb1a69a);const bookTrim=material(0x332c27,.69),pageMat=material(0xc9bd9e,.96);
 const g=new THREE.Group(),x=-.8,z=7.65,rot=Math.PI,w=5.15,d=.67;g.name='bespoke-walnut-bookcase';g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);libraryBlock(x,z,rot,w,d);
 furnitureContact(g,w+.38,d+.3);
 const cabinet=(ww,hh,dd,r,xx,yy,zz,mat=shelfMat)=>furnitureBox(ww,hh,dd,r,2,mat,xx,yy,zz,g);
 cabinet(w-.26,.12,d-.13,.014,0,.065,-.025,bookTrim);
 cabinet(w,.12,d,.022,0,.18,0);cabinet(w,.12,d,.022,0,1.10,0);cabinet(w+.055,.125,d+.035,.027,0,2.13,0);
 cabinet(w-.18,1.88,.065,.016,0,1.17,-d/2+.033,rearMat);
 for(const xx of [-w/2+.073,w/2-.073])cabinet(.145,2.11,d,.018,xx,1.12,0);
 for(const xx of [-w/6,w/6])cabinet(.08,1.89,d-.09,.012,xx,1.15,-.026);
 // The six readable titles are arranged with the front covers facing the viewer.
 const colors=[0x284b3a,0x713b33,0x453544,0x31503a,0x775137,0x304452],grain=leatherGrain(),bindings=colors.map(c=>{const m=material(c,.58,0,{map:grain,bumpMap:grain,bumpScale:.0013,envMapIntensity:.30});m.userData.leather=true;return m}),accent=material(0xb79b5d,.43,.48);
 for(let i=0;i<libraryBooks.length;i++){
  const book=libraryBooks[i],xx=(i-2.5)*.80,bookH=.68+(i%3)*.035,bw=.49,base=1.164,thick=.105;
  const cover=bindings[i],pg=furnitureBox(bw-.03,bookH-.045,thick-.025,.009,1,pageMat,xx,base+bookH/2,.095,g);
  const volume=furnitureBox(bw,bookH,.022,.009,2,cover,xx,base+bookH/2,.153,g);
  const back=furnitureBox(bw,bookH,.018,.007,1,cover,xx,base+bookH/2,.039,g);
  const spine=furnitureBox(.045,bookH,thick+.035,.016,2,cover,xx-bw/2+.012,base+bookH/2,.095,g);
  for(const item of [pg,volume,back,spine]){item.userData.book=book;targets.push(item)}
  const titleMat=new THREE.MeshBasicMaterial({map:giltCover(book),transparent:true,depthWrite:false});titleMat.userData.libraryBookLabel=true;
  const label=makePlane(bw-.025,bookH-.025,titleMat,xx,base+bookH*.50,.166,0,g);label.userData.book=book;targets.push(label);
  for(const oy of [.10,.23,bookH-.11]){const band=box(.049,.019,thick+.035,xx-bw/2+.011,base+oy,.095,cover,{parent:g,shadow:false});band.userData.book=book;targets.push(band)}
 }
 // Three small groups of unlabelled decorative volumes beneath the readable books.
 // Vary the thickness, height and muted jewel tones; use small book-shaped solids.
 for(let bay=0;bay<3;bay++){
  let cx=(bay-1)*w/3-.54;
  for(let j=0;j<6;j++){
   const bw=.105+.062*((j*7+bay*3)%5)/4,bh=.51+.26*((j*3+bay)%7)/6,dep=.36+.045*(j%3),color=bindings[(j+bay*2)%colors.length];
   cx+=bw/2;
   // Real page blocks and paired leather boards with rounded, ribbed spines.
   box(bw-.023,bh-.035,dep-.045,cx,.242+bh*.5,.014,pageMat,{parent:g});
   for(const side of [-1,1])box(.014,bh,dep,cx+side*(bw/2-.007),.242+bh*.5,.035,color,{parent:g});
   furnitureBox(bw,bh,.068,.015,1,color,cx,.242+bh*.5,.035+dep*.5-.026,g);
   for(const pos of [.09,bh*.32,bh*.67,bh-.085]){
    box(bw*.96,.018,.012,cx,.242+pos,.035+dep*.5+.009,color,{parent:g,shadow:false});
    box(bw*.76,.006,.003,cx,.242+pos+.023,.035+dep*.5+.011,accent,{parent:g,shadow:false});
   }
   cx+=bw/2+.017;
  }
 }
 batchFurniture(g);
 // One designed three-seat upholstered sofa, with rounded tailored cushions,
 // layered back and arm upholstery, woven material, discreet recessed base.
 const fabric=wovenUpholstery(),baseFabric=fabric.clone();baseFabric.color.set(0xa69b8c);baseFabric.userData.weave=true;
 const seamMat=material(0x948678,.89),feet=material(0x373431,.48,.42);
 for(const [x,z,rot] of [[0,2.7,Math.PI]]){
  const sofa=new THREE.Group();sofa.name='tailored-three-seat-sofa';sofa.position.set(x,y,z);sofa.rotation.y=rot;scene.add(sofa);libraryBlock(x,z,rot,3.18,1.38);furnitureContact(sofa,3.6,1.75);
  const seat={x,z,rot};librarySeats.push(seat);
  const pad=(ww,hh,dd,r,n,xx,yy,zz,mat=fabric,target=true)=>{
   const m=furnitureBox(ww,hh,dd,r,n,mat,xx,yy,zz,sofa);if(target){m.userData.seat=seat;targets.push(m)}return m
  };
  pad(2.93,.13,1.10,.046,3,0,.125,-.025,feet,false);
  pad(3.13,.37,1.30,.16,4,0,.31,0,baseFabric);
  pad(3.12,.64,.25,.115,4,0,.71,-.515,baseFabric);
  for(const side of [-1,1]){
   pad(.35,.68,1.26,.165,4,side*1.40,.63,-.015);
   pad(.14,.46,1.05,.065,3,side*1.23,.67,.015,baseFabric);
   for(const zz of [-.42,.42])pad(.10,.12,.10,.018,1,side*1.22,.075,zz,feet,false);
  }
  for(const xx of [-.78,0,.78]){
   const sc=pad(.755,.235,.89,.108,4,xx,.555,.102);
   const back=pad(.756,.68,.245,.118,4,xx,.896,-.30);back.rotation.x=-.11;
   // Subtle tailored welt along the visible front/lower edge of each seat cushion.
   const line=[[-.29,.43,.475],[-.18,.43,.499],[0,.43,.507],[.18,.43,.499],[.29,.43,.475]].map(([a,b,c])=>new THREE.Vector3(xx+a,b,c));
   tube(line,.008,seamMat,sofa);
  }
  const pillowMat=fabric.clone();pillowMat.color.set(0x8e9b90);pillowMat.userData.weave=true;
  const left=pad(.47,.47,.18,.086,4,-1.02,.92,-.13,pillowMat);left.rotation.set(-.19,-.16,-.19);
  const right=pad(.44,.44,.17,.081,4,1.03,.90,-.12,pillowMat);right.rotation.set(-.18,.14,.18);batchFurniture(sofa);
 }
 // Reading pools: shaded fixtures, metal stems and small walnut side tables.
 for(const [x,z] of [[1.95,2.7]]){
  const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);libraryBlock(x,z,0,.7,.7);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.075,48),shelfMat);top.position.y=.56;g.add(top);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.58,24),metal);stem.position.y=.29;g.add(stem);
  const lampStem=new THREE.Mesh(new THREE.CylinderGeometry(.022,.032,.64,20),metal);lampStem.position.y=.91;g.add(lampStem);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(.15,.26,.23,40,1,true),material(0x8e785b,.82,0,{side:THREE.DoubleSide,emissive:0xa87842,emissiveIntensity:0}));shade.material.userData.libraryLampShade=true;shade.position.y=1.27;g.add(shade);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.068,24,12),new THREE.MeshBasicMaterial({color:0xffd49f}));glow.material.userData.buildingGlow=true;glow.position.y=1.23;g.add(glow);
  const lamp=new THREE.PointLight(0xffce92,11,4,2);lamp.userData.libraryReadingLamp=true;lamp.position.y=1.17;g.add(lamp);
 }
 // Three dimmable overhead lights; the terrace follows daylight independently.
 for(const a of [.9,3.8]){const l=new THREE.PointLight(0xffe6c6,43,12,2);l.userData.libraryDaylight=true;l.userData.libraryOverhead=true;l.position.set(a===.9?0:5.2*Math.cos(a),y+3.2,a===.9?5.15:4.7*Math.sin(a));scene.add(l)}
 const central=new THREE.PointLight(0xffeddb,36,13,2);central.userData.libraryDaylight=true;central.userData.libraryOverhead=true;central.position.set(0,y+6.4,0);scene.add(central);
 const terraceLight=new THREE.PointLight(0xffddaa,12,6,2);terraceLight.userData.libraryDaylight=true;terraceLight.position.set(0,y+2,-9.6);scene.add(terraceLight);scopeEnd('library',libraryScope);
}
function nearestSeat(){if(!camera)return null;const p=camera.position,inside=isSaunaInterior(p.x,p.z),pool=level===2?librarySeats:level===0&&isSaunaArea(p.x,p.z)?saunaSeats.filter(s=>s.inside===inside&&Math.hypot(s.x-p.x,s.z-p.z)<2.1):[];return pool.reduce((best,s)=>!best||Math.hypot(s.x-p.x,s.z-p.z)<Math.hypot(best.x-p.x,best.z-p.z)?s:best,null)}
function sitAt(s){if(!s||liftTravel)return;if(s.sauna){if(level!==0||!isSaunaArea(camera.position.x,camera.position.z)||s.inside!==isSaunaInterior(camera.position.x,camera.position.z)||Math.hypot(s.x-camera.position.x,s.z-camera.position.z)>2.7)return;clearMovement();seated=s;camera.position.set(s.x,s.y,s.z);yaw=s.rot;pitch=-.035;updateSeatUI();return}if(level!==2)return;clearMovement();seated=s;camera.position.set(s.x,LEVEL*2+1.13,s.z);yaw=s.rot+Math.PI;pitch=-.035;updateSeatUI()}
function standUp(){if(!seated)return;const s=seated;seated=null;if(camera){if(s.sauna)camera.position.set(s.exitX,1.68,s.exitZ);else camera.position.set(s.x+Math.sin(s.rot)*1.13,LEVEL*2+1.68,s.z+Math.cos(s.rot)*1.13);pitch=0}updateSeatUI()}
function updateSeatUI(){const b=$('sit-control'),books=$('library-books');if(!b)return;b.hidden=!!liftTravel||!(level===2&&room!=='terrace'||level===0&&room==='sauna'&&(seated||nearestSeat()));b.textContent=seated?'Stand up':'Sit down';b.setAttribute('aria-pressed',String(!!seated));if(books)books.hidden=level!==2||!!liftTravel||room==='terrace'}
function showBooks(){const content=el('div','book-list');for(const b of libraryBooks){const card=el('button','book-choice');card.append(el('strong',null,b.title),el('span',null,b.author));card.onclick=()=>readBook(b);content.append(card)}showDialog('The library',content)}
let readRequest=0;
async function readBook(book){
 if(level===2&&!seated)sitAt(nearestSeat());const token=++readRequest;
 const container=el('div','book-reader'),spread=el('div','book-spread'),left=el('article','book-leaf left-leaf'),right=el('article','book-leaf right-leaf'),controls=el('div','reading-controls'),meta=el('span','book-progress'),prev=el('button','pill','← Previous'),next=el('button','pill','Next →'),smaller=el('button','pill','A−'),larger=el('button','pill','A+'),source=el('a','source-book','Project Gutenberg ↗'),author=el('p','book-author',book.author);
 const content=()=>el('div','leaf-text');
 const lc=content(),rc=content(),ln=el('div','leaf-number'),rn=el('div','leaf-number');
 left.append(lc,ln);right.append(rc,rn);lc.textContent='Opening book…';spread.append(left,right);
 source.href='https://www.gutenberg.org/ebooks/'+book.pg;source.target='_blank';source.rel='noopener';
 controls.append(prev,meta,next,smaller,larger);container.append(author,spread,controls,source);
 showDialog(book.title,container);dialog.classList.add('reading-view');prev.disabled=next.disabled=true;
 try{
  const response=await fetch('assets/books/'+book.id+'.txt.gz');if(!response.ok)throw Error('Book unavailable');const raw=(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()).replace(/\r/g,'');if(token!==readRequest||!container.isConnected)return;
  const st=raw.indexOf('*** START OF THE PROJECT GUTENBERG EBOOK'),en=raw.lastIndexOf('*** END OF THE PROJECT GUTENBERG EBOOK');
  if(st<0||en<0)throw Error('Invalid edition');const text=raw.slice(raw.indexOf('\n',st)+1,en).trim();
  const pars=text.split(/\n\s*\n/).map(x=>x.replace(/\s*\n\s*/g,' ').trim()).filter(Boolean);let pages=[],offsets=[],index=0,size=18,bookmark=0;
  const compact=matchMedia('(max-width:760px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');let turning=false;
  try{const saved=localStorage.getItem('elsewhere-book-word-'+book.id);bookmark=saved===null?(Number(localStorage.getItem('elsewhere-book-'+book.id))||0)*240:Number(saved)||0;size=Math.max(15,Math.min(25,Number(localStorage.getItem('elsewhere-book-size'))||18))}catch{}
  const stride=()=>compact.matches?1:2;
  const align=()=>{if(!compact.matches)index-=index%2};
  const paginate=()=>{
   spread.style.setProperty('--reading-size',size+'px');right.hidden=compact.matches;
   const ctx=document.createElement('canvas').getContext('2d');ctx.font=size+'px Georgia';
   const width=Math.max(100,lc.clientWidth*.95),capacity=Math.max(3,Math.floor(lc.clientHeight/(size*1.52))-1);pages=[];offsets=[];
   let lines=0,pieces=[],wordsSoFar=0,start=0;
   const flush=()=>{if(pieces.length){offsets.push(start);pages.push(pieces);pieces=[];lines=0;start=wordsSoFar}};
   for(const para of pars){const words=para.split(/\s+/);let row='',rowN=0,segment=[],segmentN=0;
    const addRow=()=>{if(!rowN)return;if(lines>=capacity){if(segment.length){pieces.push(segment.join(' '));segment=[];segmentN=0}flush()}segment.push(row);segmentN+=rowN;wordsSoFar+=rowN;lines++;row='';rowN=0};
    for(const word of words){const test=row?row+' '+word:word;if(row&&ctx.measureText(test).width>width)addRow();row=row?row+' '+word:word;rowN++}
    addRow();if(segment.length)pieces.push(segment.join(' '));lines++;if(lines>=capacity)flush()
   }
   flush();if(!pages.length){pages=[['']];offsets=[0]}
   index=0;for(let i=0;i<offsets.length&&offsets[i]<=bookmark;i++)index=i;align()
  };
  paginate();
  const fill=(node,num,i)=>{node.replaceChildren(...(pages[i]||[]).map(t=>el('p',null,t)));node.scrollTop=0;num.textContent=pages[i]?String(i+1):''};
  const paint=()=>{spread.style.setProperty('--reading-size',size+'px');fill(lc,ln,index);fill(rc,rn,index+1);right.hidden=compact.matches;
   meta.textContent=(index+1)+(stride()===2&&index+1<pages.length?'–'+(index+2):'')+' / '+pages.length;prev.disabled=turning||index===0;next.disabled=turning||index+stride()>=pages.length;
   try{localStorage.setItem('elsewhere-book-word-'+book.id,offsets[index]||0);localStorage.setItem('elsewhere-book-size',size)}catch{}
  };
  const makeFace=(where,num)=>{const face=el('div','turn-face '+where),txt=el('div','leaf-text'),pageNum=el('div','leaf-number');fill(txt,pageNum,num);face.append(txt,pageNum);return face};
  const turn=direction=>{
   if(turning)return;const target=index+direction*stride();if(target<0||target>=pages.length)return;
   if(compact.matches||reduced.matches){index=target;paint();return}
   turning=true;const sheet=el('div','turn-sheet '+(direction>0?'turn-next':'turn-prev'));
   const outgoing=direction>0?index+1:index,arriving=direction>0?target:target+1;
   sheet.append(makeFace('front',outgoing),makeFace('back',arriving));index=target;paint();spread.append(sheet);
   let done=false;const finish=()=>{if(done)return;done=true;sheet.remove();turning=false;if(container.isConnected)paint()};
   sheet.addEventListener('animationend',finish,{once:true});setTimeout(finish,850);
  };
  prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);smaller.onclick=()=>{if(!turning){bookmark=offsets[index]||0;size=Math.max(15,size-1);paginate();paint()}};larger.onclick=()=>{if(!turning){bookmark=offsets[index]||0;size=Math.min(25,size+1);paginate();paint()}};
  container.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();turn(1)}else if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}});
  const onLayout=()=>{if(!container.isConnected){compact.removeEventListener('change',onLayout);return}bookmark=offsets[index]||0;paginate();paint()};compact.addEventListener('change',onLayout);
  dialog.addEventListener('close',()=>compact.removeEventListener('change',onLayout),{once:true});
  paint()
 }catch(e){lc.textContent='This edition could not be opened. You can read the original on Project Gutenberg.';right.hidden=true}
}

$('library-books').onclick=showBooks;

// Cut the real shaft from existing static architecture before adding the cabin.
// Triangle clipping preserves texture coordinates/normals, including the curved slabs.
// The ground floor remains intact and no per-frame clipping is needed.
const liftShaft={x0:7.38,x1:10.22,z0:3.21,z1:6.19,y0:-.12,y1:LEVEL*2+3.95};
function carveLiftShaft(){
 scene.updateMatrixWorld(true);
 const b=liftShaft,planes=[v=>v[0]-b.x0,v=>b.x1-v[0],v=>v[2]-b.z0,v=>b.z1-v[2],v=>v[1]-b.y0,v=>b.y1-v[1]];
 const intersect=(a,c,t)=>a.map((v,i)=>v+(c[i]-v)*t);
 const split=(poly,plane)=>{
  const inside=[],outside=[];let a=poly[poly.length-1],da=plane(a);
  for(const c of poly){const dc=plane(c),ai=da>=0,ci=dc>=0;
   if(ai!==ci){const cross=intersect(a,c,da/(da-dc));inside.push(cross);outside.push(cross)}
   (ci?inside:outside).push(c);a=c;da=dc;
  }
  return [inside,outside];
 };
 const candidates=[];scene.traverse(o=>{if(!o.isMesh||o.material?.transparent||!o.geometry?.attributes.position)return;
  const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const r=g.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(r.max.x>b.x0&&r.min.x<b.x1&&r.max.z>b.z0&&r.min.z<b.z1&&r.max.y>b.y0&&r.min.y<b.y1)candidates.push(o)
 });
 for(const o of candidates){
  const g=o.geometry,a=g.attributes,p=a.position,n=a.normal,uv=a.uv;if(!n||!uv)continue;
  const inv=o.matrixWorld.clone().invert(),w=new THREE.Vector3(),v=new THREE.Vector3(),norm=new THREE.Vector3();
  const read=i=>{w.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);return [w.x,w.y,w.z,n.getX(i),n.getY(i),n.getZ(i),uv.getX(i),uv.getY(i)]};
  const fragments=[],count=g.index?g.index.count:p.count;let changed=false;
  for(let i=0;i<count;i+=3){const tri=[0,1,2].map(j=>read(g.index?g.index.getX(i+j):i+j));let inside=tri,kept=[];
   for(const plane of planes){if(inside.length<3)break;const [next,out]=split(inside,plane);if(out.length>=3)kept.push(out);inside=next;}
   if(inside.length>=3){changed=true;fragments.push(...kept)}else fragments.push(tri);
  }
  if(!changed)continue;
  const positions=[],normals=[],uvs=[];
  const append=a=>{v.set(a[0],a[1],a[2]).applyMatrix4(inv);norm.set(a[3],a[4],a[5]).normalize();positions.push(v.x,v.y,v.z);normals.push(norm.x,norm.y,norm.z);uvs.push(a[6],a[7])};
  for(const poly of fragments)for(let k=1;k+1<poly.length;k++){append(poly[0]);append(poly[k]);append(poly[k+1]);}
  const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));out.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));out.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));out.computeBoundingSphere();o.geometry=out;g.dispose();
  o.userData.liftShaftCut=true;
 }
}
const liftLandingDoors=[];let basementLandingDoors=[],createLiftLandingLeaf=null;
function buildLift(){
 const shaftMat=concreteClone(archStone);shaftMat.side=THREE.DoubleSide;
 // A thick architectural pier surrounding the elevator. Doors face the atrium.
 const shaftTop=LEVEL*2+3.95;box(.42,shaftTop,3.42,10.43,shaftTop/2,LIFT.z,shaftMat,{collide:true});
 for(const z of [3.04,6.36])box(3.52,shaftTop,.34,8.78,shaftTop/2,z,shaftMat,{collide:true});
 box(3.65,.24,3.68,8.8,shaftTop,4.7,shaftMat);
 for(const y of [0,LEVEL,LEVEL*2]){const frameMat=metal;for(const z of [3.35,6.05])box(.15,3.08,.14,7.32,y+1.54,z,frameMat);
  box(.18,.28,2.84,7.32,y+3.1,LIFT.z,frameMat);box(.10,.026,2.8,7.26,y+.025,LIFT.z,metal,{shadow:false});
  doorwayPlaque(y===0?['ELEVATOR','THEATRE · GALLERIES · LIBRARY']:y===LEVEL?['UPPER GALLERY','LINDE · EXHIBITION']:['THE LIBRARY','READING ROOM · TERRACE'],7.16,y+3.62,LIFT.z,-Math.PI/2,2.74)
 }
 // Close the vertical shaft face between the actual floor openings.
 box(.20,LEVEL-3.24,3.28,7.325,(LEVEL+3.24)/2,LIFT.z,shaftMat);
 box(.20,LEVEL-3.24,3.28,7.325,(LEVEL*3+3.24)/2,LIFT.z,shaftMat);
 box(.20,shaftTop-(LEVEL*2+3.24),3.28,7.325,(shaftTop+LEVEL*2+3.24)/2,LIFT.z,shaftMat);
 liftCabin=new THREE.Group();liftCabin.position.set(LIFT.x,0,LIFT.z);liftCabin.rotation.y=-Math.PI/2;scene.add(liftCabin);
 const base=box(2.65,.17,2.55,0,-.055,0,plinth,{parent:liftCabin});box(2.65,.14,2.55,0,2.96,0,metal,{parent:liftCabin});
 box(2.66,2.84,.12,0,1.42,-1.2,wall,{parent:liftCabin});
 for(const x of [-1.25,1.25])box(.12,2.85,2.52,x,1.42,0,wall,{parent:liftCabin});
 // Glazed lift leaves, built from shared low-poly meshes. A single pane
 // and a slim continuous aluminium surround avoid a costly transmission pass.
 const doorGlass=glass.clone();doorGlass.color.set(0xc8d7d9);doorGlass.opacity=.22;doorGlass.roughness=.12;doorGlass.metalness=.08;doorGlass.envMapIntensity=.6;doorGlass.depthWrite=false;doorGlass.forceSinglePass=true;
 const doorFrame=material(0x626963,.35,.64),w=1.28,h=2.82,rim=.055;
 const shape=new THREE.Shape();shape.moveTo(-w/2,-h/2);shape.lineTo(w/2,-h/2);shape.lineTo(w/2,h/2);shape.lineTo(-w/2,h/2);shape.closePath();
 const hole=new THREE.Path();hole.moveTo(-w/2+rim,-h/2+rim);hole.lineTo(-w/2+rim,h/2-rim);hole.lineTo(w/2-rim,h/2-rim);hole.lineTo(w/2-rim,-h/2+rim);hole.closePath();shape.holes.push(hole);
 const borderGeometry=new THREE.ExtrudeGeometry(shape,{depth:.052,bevelEnabled:false,steps:1,curveSegments:1});borderGeometry.translate(0,0,-.026);
 const paneGeometry=new THREE.PlaneGeometry(w-2*rim,h-2*rim);
 function glazedLeaf(parent,x,y,z,rot=0){
  const leaf=new THREE.Group();leaf.name='glazed-lift-door';leaf.position.set(x,y,z);parent.add(leaf);
  const glazing=new THREE.Group();glazing.rotation.y=rot;leaf.add(glazing);
  const frame=new THREE.Mesh(borderGeometry,doorFrame);frame.receiveShadow=true;glazing.add(frame);
  const pane=new THREE.Mesh(paneGeometry,doorGlass);pane.castShadow=false;pane.receiveShadow=false;glazing.add(pane);return leaf;
 }
 createLiftLandingLeaf=glazedLeaf;
 // Only the occupied landing may open; the transparent doors stay closed
 // across unused landings.
 for(let f=0;f<3;f++){const doors=[];for(const sign of [-1,1]){
  doors.push(glazedLeaf(scene,7.27,f*LEVEL+1.42,LIFT.z+sign*.64,Math.PI/2))
 }liftLandingDoors.push(doors)}
 for(const x of [-.64,.64])liftDoors.push(glazedLeaf(liftCabin,x,1.42,1.26));
 const light=new THREE.PointLight(0xffedc4,18,5,2);light.position.set(0,2.65,0);liftCabin.add(light);
 // The same cabin serves the isolated basement render layer.
 liftCabin.traverse(o=>o.layers.enable(3));
}
// A separate, lazy-created below-ground black box. The room and its lamps use
// layer 3; only the existing lift cabin is shared with the main building.
const THEATRE={west:-16.5,east:7.25,north:-8.5,south:8.5,height:5.7};
let theatreGroup=null,theatreBackdrop=null,theatreMode='house',theatreLightingKey='';
let theatreSpots=[],theatreLenses=[],theatreFill=null;
function theatreWalkable(x,z,r=.33){
 const t=THEATRE,room=x>t.west+r&&x<t.east-r&&z>t.north+r&&z<t.south-r;
 // The doorway and cabin have an overlapping navigable footprint.
 const annex=x>6.70&&x<10.1&&z>3.43&&z<5.96;
 return room||annex;
}
function buildTheatre(){
 const t=THEATRE,y=-LEVEL,root=new THREE.Group();root.name='Underground black-box theatre';
 const w=t.east-t.west,d=t.south-t.north,cx=(t.east+t.west)/2,H=t.height;
 const matte=(color,roughness=.91)=>material(color,roughness,0,{envMapIntensity:0,fog:false});
 const black=matte(0x171719),floorMat=matte(0x2a292c,.77),roof=matte(0x111114),acoustic=matte(0x202023),rig=matte(0x343338,.48);
 const add=(w,h,d,x,Y,z,mat)=>box(w,h,d,x,Y,z,mat,{parent:root,shadow:false});
 add(w+.32,.18,d+.32,cx,y-.09,0,floorMat);
 add(w+.32,.24,d+.32,cx,y+H+.12,0,roof);
 add(.24,H,d+.24,t.west-.12,y+H/2,0,black);
 for(const z of [t.north-.12,t.south+.12])add(w+.48,H,.24,cx,y+H/2,z,black);
 // The east wall is solid except for the actual lift doorway.
 const doorLo=3.35,doorHi=6.05,doorH=3.10;
 for(const [a,b] of [[t.north,doorLo],[doorHi,t.south]])add(.24,H,b-a,t.east+.12,y+H/2,(a+b)/2,black);
 add(.24,H-doorH,doorHi-doorLo,t.east+.12,y+(doorH+H)/2,LIFT.z,black);
 // Fully enclosed shaft extends up to the ground-floor shaft seam. Its
 // upper part is drawn only during a basement transition, never outdoors.
 const shaftH=LEVEL+2.9;
 add(.42,shaftH,3.42,10.43,y+shaftH/2,LIFT.z,black);
 for(const z of [3.04,6.36])add(3.52,shaftH,.34,8.78,y+shaftH/2,z,black);
 add(.20,shaftH-doorH,3.28,7.325,y+(shaftH+doorH)/2,LIFT.z,black);
 add(3.48,.18,3.3,8.82,y-.12,LIFT.z,black);
 for(const z of [doorLo,doorHi])add(.15,3.08,.14,7.32,y+1.54,z,rig);
 add(.18,.28,2.84,7.32,y+3.1,LIFT.z,rig);
 add(.10,.026,2.8,7.26,y+.025,LIFT.z,rig);
 basementLandingDoors=[-1,1].map(sign=>createLiftLandingLeaf(root,7.27,y+1.42,LIFT.z+sign*.64,Math.PI/2));
 // Flat acoustic treatment with no protruding structures, furniture or stage.
 for(const z of [t.north+.04,t.south-.04])for(let i=0;i<7;i++)add(2.94,3.85,.075,t.west+2.0+i*3.22,y+2.62,z,acoustic);
 for(let i=0;i<5;i++)add(.075,3.85,2.62,t.west+.04,y+2.62,-6.45+i*3.22,acoustic);
 // Discreet illuminated wayfinding above the only entrance; no permanent stage.
 const plaque=new THREE.MeshBasicMaterial({map:textTexture(['ELEVATOR','GALLERIES · LIBRARY'],1024,256,{dark:true}),transparent:true,depthWrite:false,toneMapped:false});
 makePlane(2.72,.60,plaque,7.12,y+3.58,LIFT.z,-Math.PI/2,root);
 const marker=new THREE.MeshBasicMaterial({color:0x9ed6af,toneMapped:false});add(.026,.035,.68,7.10,y+3.19,LIFT.z,marker);
 // Three ceiling pipes, twelve physical PAR cans, six modest actual light
 // sources. No shadow maps or volumetric passes; all are isolated below ground.
 const bodyGeo=new THREE.CylinderGeometry(.13,.21,.38,12),lensGeo=new THREE.CylinderGeometry(.174,.174,.025,12);
 const colors=[0xffae6b,0x718cff,0xe68ecf,0x70d7cf],down=new THREE.Vector3(0,-1,0);
 for(let j=0;j<3;j++){
  const x=-12.3+j*8.15,barY=y+H-.48;
  add(.115,.115,14.4,x,barY,0,rig);
  for(const z of [-6.65,6.65])add(.055,.48,.055,x,barY+.24,z,rig);
  for(let k=0;k<4;k++){
   const z=-5.85+k*3.90,spotX=x+(j===0?2.45:j===2?-2.45:0),spotZ=z*.57;
   const fixture=new THREE.Group();fixture.position.set(x,barY-.33,z);const direction=new THREE.Vector3(spotX-x,y+.04-fixture.position.y,spotZ-z).normalize();fixture.quaternion.setFromUnitVectors(down,direction);root.add(fixture);
   const body=new THREE.Mesh(bodyGeo,rig);fixture.add(body);
   const lensMat=new THREE.MeshBasicMaterial({color:0xffe6bf,toneMapped:false}),lens=new THREE.Mesh(lensGeo,lensMat);lens.position.y=-.203;fixture.add(lens);
   const gel=colors[Math.floor((j*4+k)/2)%colors.length];theatreLenses.push({mat:lensMat,color:gel});
   if((j+k)%2===0){const lamp=new THREE.SpotLight(0xffe8ce,0,13,Math.PI/4.5,.68,2);lamp.position.set(x,barY-.47,z);lamp.target.position.set(spotX,y+.025,spotZ);root.add(lamp,lamp.target);theatreSpots.push({light:lamp,color:gel});}
  }
 }
 theatreFill=new THREE.HemisphereLight(0xd6d9e8,0x49454c,.42);root.add(theatreFill);
 // Merge repetitive opaque meshes to reduce the room's draw calls.
 batchFurniture(root);
 root.traverse(o=>o.layers.set(3));theatreBackdrop=new THREE.Color(0x09090b);
 theatreLightingKey='';return root;
}
function ensureTheatre(){
 if(!theatreGroup)theatreGroup=buildTheatre();
 if(theatreGroup.parent!==scene)scene.add(theatreGroup);
 updateTheatreLighting();
}
function updateTheatreLighting(){
 if(!theatreGroup)return;
 const key=theatreMode+'|'+buildingLightLevel;
 if(key===theatreLightingKey)return;theatreLightingKey=key;
 const master=buildingLightLevel,show=theatreMode==='show',blackout=theatreMode==='blackout';
 theatreFill.intensity=(blackout?.025:show?.20:1.62)*master;
 for(const {light,color} of theatreSpots){light.color.set(show?color:0xffe8ce);light.intensity=(blackout?0:show?185:235)*master;light.visible=!blackout&&master>.001}
 for(const {mat,color} of theatreLenses)mat.color.set(show?color:0xffe6bf).multiplyScalar((blackout?.035:.22+.78*master)*master);
}
function syncTheatre(){
 const needed=level===-1||!!(liftTravel&&(liftTravel.from===-1||liftTravel.to===-1));
 if(needed)ensureTheatre();
 else if(theatreGroup?.parent===scene)scene.remove(theatreGroup);
 const control=$('theatre-controls');if(control)control.hidden=level!==-1||!!liftTravel;
 // While the cabin crosses the underground threshold, switch to the dark
 // enclosed shaft. Above it, the existing gallery remains the sole scene.
 return needed&&(level===-1&&!liftTravel||liftCabin.position.y< -1.50);
}
function updateLiftDoors(open){
 for(let i=0;i<liftDoors.length;i++){const d=liftDoors[i];d.position.x=(i===0?-1:1)*(.64+.64*open);d.scale.x=Math.max(.001,1-open);d.visible=open<.997}
 for(const f of [-1,0,1,2]){
  const amount=Math.abs(liftCabin.position.y-f*LEVEL)<.035?open:0,doors=f===-1?basementLandingDoors:liftLandingDoors[f];
  doors.forEach((d,i)=>{d.position.z=LIFT.z+(i===0?-1:1)*(.64+.64*amount);d.scale.z=Math.max(.001,1-amount);d.visible=amount<.997})
 }
}
function liftCall(target,destination=null){
 if(liftTravel||!camera||![-1,0,1,2].includes(target))return;stopArtworkOrbit();standUp();if(stairProgress!==null){level=stairProgress>=.5?1:0;stairProgress=null;}
 if(target===-1||level===-1)ensureTheatre();
 if(target===level){camera.position.set(6.48,1.68+level*LEVEL,LIFT.z);yaw=Math.PI/2;pitch=0;updateLiftUI();return}
 clearMovement();camera.position.set(LIFT.x,1.68+level*LEVEL,LIFT.z);yaw=Math.PI/2;pitch=0;
 // Entering from the current level summons the empty cabin before the trip if necessary.
 liftCabin.position.y=level*LEVEL;liftDoorTime=1;
 liftTravel={start:performance.now(),from:level,to:target,destination,opened:false};playDoorSound();
 updateLiftUI()
}
function updateLift(now){
 if(!liftCabin)return;
 if(liftTravel){const t=(now-liftTravel.start)/1000,travel=4.2*Math.abs(liftTravel.to-liftTravel.from);if(t>travel+.65&&!liftTravel.opened){liftTravel.opened=true;playDoorSound()}
  liftDoorTime=t<.65?1-t/.65:t>travel+.65?Math.min(1,(t-travel-.65)/.65):0;
  let u=THREE.MathUtils.clamp((t-.65)/travel,0,1);u=u*u*(3-2*u);
  const height=LEVEL*THREE.MathUtils.lerp(liftTravel.from,liftTravel.to,u);
  liftCabin.position.y=height;camera.position.set(LIFT.x,height+1.68,LIFT.z);
  if(t>travel+1.3){const destination=liftTravel.destination;level=liftTravel.to;liftTravel=null;camera.position.set(6.48,level*LEVEL+1.68,LIFT.z);yaw=Math.PI/2;pitch=0;liftDoorTime=1;clearMovement();if(destination)goRoom(destination)}
 }else{
  // Rest the empty cabin on the visitor's level; room shortcuts remain available.
  liftCabin.position.y=level*LEVEL;liftDoorTime=1
 }
 updateLiftDoors(liftDoorTime);updateLiftUI();
}
function updateLiftUI(){const b=$('lift-panel');if(!b||!camera)return;const inside=Math.abs(camera.position.x-LIFT.x)<1.17&&Math.abs(camera.position.z-LIFT.z)<1.19&&stairProgress===null;b.hidden=!inside;for(const i of [-1,0,1,2]){const btn=$('floor-'+i);if(btn){btn.disabled=!!liftTravel||i===level;btn.setAttribute('aria-current',String(i===level))}}}
function buildDome(){
 const {z,r,base}=DOME, outer=concreteClone(archStone);outer.side=THREE.DoubleSide;
 // A dark passage provides a light lock between the atrium and the dome.
 floorPlane(5.6,2.85,0,.005,10.1,darkFloor);
 for(const x of [-2.7,2.7])box(.25,3.8,2.63,x,1.9,10.205,darkWall,{collide:true});
 box(5.6,.20,2.3,0,3.83,10.04,darkWall);archPortal(0,9,0,5.2,true);
 // Solid transom behind the atrium arch closes the sky gap without entering the optical dome.
 box(5.46,1.94,.26,0,4.52,9.54,darkWall,{shadow:true});
 const disc=new THREE.Mesh(new THREE.CircleGeometry(r,128),darkFloor);disc.rotation.x=-Math.PI/2;disc.position.set(0,.01,z);disc.receiveShadow=true;scene.add(disc);
 // The optical and outer shells share the same doorway cut-out. The original
 // entrance is recessed behind the dome wall, with no freestanding frame.
 const radius=r-.055,entryHeight=3.63;
 function domeSurface(rad,fullWall){
  const gap=Math.asin(2.6/rad),doorStart=Math.PI*1.5-gap,doorEnd=Math.PI*1.5+gap;
  const azimuths=Array.from({length:81},(_,i)=>i*Math.PI*2/80);
  azimuths.push(doorStart,doorEnd);azimuths.sort((a,b)=>a-b);
  const angles=azimuths.filter((a,i)=>i===0||Math.abs(a-azimuths[i-1])>1e-8),stride=angles.length;
  const cutoff=Math.acos((entryHeight-base)/rad),polar=Array.from({length:41},(_,i)=>i*Math.PI/80);
  polar.push(cutoff);polar.sort((a,b)=>a-b);
  const p=[],uv=[],indices=[];
  for(const t of polar){
   const rr=rad*Math.sin(t),yy=rad*Math.cos(t);
   for(const a of angles){p.push(rr*Math.cos(a),yy,rr*Math.sin(a));uv.push(a*rad*.55,yy*.55)}
  }
  if(fullWall)for(const a of angles){p.push(rad*Math.cos(a),-base,rad*Math.sin(a));uv.push(a*rad*.55,-base*.55)}
  const last=polar.length+(fullWall?1:0)-1;
  for(let j=0;j<last;j++)for(let i=0;i<stride-1;i++){
   const midpoint=(angles[i]+angles[i+1])/2;
   if(polar[j]>=cutoff-1e-8&&midpoint>doorStart&&midpoint<doorEnd)continue;
   const k=j*stride+i;
   if(j!==0)indices.push(k,k+1,k+stride);
   indices.push(k+1,k+stride+1,k+stride)
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere();return geo
 }
 const domeShell=new THREE.Mesh(domeSurface(r+.15,true),outer);domeShell.position.set(0,base,z);domeShell.castShadow=true;domeShell.receiveShadow=true;scene.add(domeShell);
 const cinemaScope=scopeBegin(),screenGeo=domeSurface(radius,true);
 // The original circular 180-degree master is remapped continuously over the
 // slightly larger angular field. Its outer edge now reaches the floor, without
 // repeating pixels, cropping the image, or mirroring it on the lower walls.
 const uniforms={uFilm:{value:null},uReady:{value:0},uClock:{value:0},uRotation:{value:0},uMaxTheta:{value:Math.atan2(radius,-base)}};
 domeMaterial=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms,toneMapped:false,
  vertexShader:'varying vec3 vDome;void main(){vDome=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vDome;uniform sampler2D uFilm;uniform float uReady;uniform float uClock;uniform float uRotation;uniform float uMaxTheta;
  void main(){vec3 n=normalize(vDome);float t=acos(clamp(n.y,-1.,1.));float a=atan(n.z,n.x)+uRotation;vec2 uv=vec2(.5)+(.5*clamp(t/uMaxTheta,0.,1.))*vec2(cos(a),sin(a));
  vec3 c=vec3(.012,.017,.025);if(uReady>.5){c=texture2D(uFilm,uv).rgb;}else{float fade=pow(max(0.,n.y),5.);c+=vec3(.022,.035,.055)*fade;}gl_FragColor=vec4(c,1.);}`});
 const screen=new THREE.Mesh(screenGeo,domeMaterial);screen.position.set(0,base,z);screen.name='floor-to-zenith projection';scene.add(screen);
 // Discreet floor wayfinding: no portal frame or large signage in the dome.
 const doorwayGap=Math.asin(2.75/(r-.22)),edge=ringArc(r-.22,r-.22,.035,0,Math.PI*1.5+doorwayGap,Math.PI*3.5-doorwayGap).map(p=>{p.z+=z;return p});tube(edge,.012,amber);
 const exitMarker=document.createElement('canvas');exitMarker.width=512;exitMarker.height=512;const ec=exitMarker.getContext('2d');
 ec.fillStyle='#e7d8af';ec.strokeStyle='#e7d8af';ec.lineWidth=18;ec.lineCap='round';ec.lineJoin='round';
 ec.beginPath();ec.moveTo(256,210);ec.lineTo(256,77);ec.moveTo(202,132);ec.lineTo(256,77);ec.lineTo(310,132);ec.stroke();
 ec.font='600 74px Arial';ec.textAlign='center';ec.fillText('EXIT',256,335);
 const exitTex=new THREE.CanvasTexture(exitMarker);exitTex.colorSpace=THREE.SRGBColorSpace;
 const marker=new THREE.Mesh(new THREE.PlaneGeometry(2.05,2.05),new THREE.MeshBasicMaterial({map:exitTex,transparent:true,opacity:.94,depthWrite:false,toneMapped:false}));marker.rotation.x=-Math.PI/2;marker.position.set(0,.026,z-r+2.35);scene.add(marker);
 
 const plaque=makePlane(4.0,1.1,new THREE.MeshBasicMaterial({map:textTexture(['The Light Machine','FULLDOME EXHIBITION'],1024,256,{dark:true}),transparent:true,depthWrite:false}),0,2.2,z+r-.18,Math.PI);plaque.userData.film=films[0];targets.push(plaque);scopeEnd('cinema',cinemaScope);
 // Optional first-party square video source. The original catalogue remains untouched.
 domeVideo=document.createElement('video');domeVideo.preload='metadata';domeVideo.playsInline=true;domeVideo.crossOrigin='anonymous';domeVideo.loop=true;domeVideo.volume=0;
 const setSource=cfg=>{if(!cfg||!cfg.source)return;const url=cfg.local?cfg.source:safeURL(cfg.source);if(!url)return;
  saveDomePosition(true);domeVideo.pause();domeReady=false;domeLoadError='';domeMaterial.uniforms.uReady.value=0;domeSource=url;domeHosted=!cfg.local;domePlaybackKey='elsewhere-dome-position:'+ (cfg.local?cfg.identity:url);domeLastSave=0;domeSeekPending=true;domeMaterial.uniforms.uRotation.value=Number(cfg.rotationRadians)||0;
  if(cfg.local)domeVideo.removeAttribute('crossorigin');else domeVideo.crossOrigin='anonymous';domeVideo.src=url;domeVideo.load();updateDomeUI();if(domeInside)playDome()
 };
 domeVideo.addEventListener('loadedmetadata',()=>{try{const resume=Number(localStorage.getItem(domePlaybackKey));if(Number.isFinite(resume)&&resume>0&&resume<domeVideo.duration-.15)domeVideo.currentTime=resume}catch{}domeSeekPending=false});
 domeVideo.addEventListener('timeupdate',()=>saveDomePosition(false));
 domeVideo.addEventListener('pause',()=>{saveDomePosition(true);updateDomeUI()});
 domeVideo.addEventListener('play',updateDomeUI);
 window.addEventListener('pagehide',()=>saveDomePosition(true));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){saveDomePosition(true);if(!domeVideo.paused){domeVideo.pause();domePlayTried=false}}else if(domeInside&&!domePlayTried&&domeSource)playDome()});
 domeVideo.addEventListener('loadeddata',()=>{if(domeVideo.videoWidth!==domeVideo.videoHeight){domeLoadError='The dome requires a square video master.';domeVideo.pause();updateDomeUI();return}if(domeMaterial.uniforms.uFilm.value)domeMaterial.uniforms.uFilm.value.dispose();const texture=new THREE.VideoTexture(domeVideo);texture.colorSpace=THREE.SRGBColorSpace;domeMaterial.uniforms.uFilm.value=texture;domeMaterial.uniforms.uReady.value=1;domeReady=true;updateDomeUI()});
 domeVideo.addEventListener('error',()=>{domeLoadError='Projection temporarily unavailable.';domeReady=false;domeMaterial.uniforms.uReady.value=0;updateDomeUI()});
 $('dome-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(domeObjectURL)URL.revokeObjectURL(domeObjectURL);domeObjectURL=URL.createObjectURL(file);setSource({source:domeObjectURL,local:true,identity:file.name+':'+file.size+':'+file.lastModified,rotationRadians:0});e.target.value=''});
 fetch('elsewhere-dome-film.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(setSource).catch(()=>{});
}
function saveDomePosition(force=false){
 if(!domeVideo||!domePlaybackKey||domeSeekPending||domeVideo.readyState<1||!Number.isFinite(domeVideo.currentTime))return;
 const now=Date.now();if(!force&&now-domeLastSave<1500)return;domeLastSave=now;
 try{localStorage.setItem(domePlaybackKey,String(domeVideo.currentTime))}catch{}
}
function isDome(x,z){return Math.hypot(x,z-DOME.z)<DOME.r-.25&&z>12}
function playDome(){
 if(!domeSource||!domeVideo||document.hidden)return;
 domePlayTried=true;domeVideo.play().then(()=>updateDomeUI()).catch(()=>updateDomeUI())
}
function updateDomeUI(){
 const dock=$('dome-hud'),b=$('dome-play'),status=$('dome-status');
 if(!dock||!domeVideo)return;dock.hidden=!domeInside;$('dome-load').hidden=domeHosted&&!domeLoadError;
 if(!domeSource){status.textContent='The Light Machine';b.textContent='Watch';b.title='Watch film';b.hidden=false}else if(domeLoadError){status.textContent=domeLoadError;b.textContent='Watch';b.title='Watch film';b.hidden=false}
 else if(domeReady){status.textContent='The Light Machine';b.textContent=domeVideo.ended?'Replay':domeVideo.paused?'Play':'Pause';b.title=domeVideo.ended?'Replay film':domeVideo.paused?'Start projection':'Pause projection';b.hidden=false}
 else{status.textContent='Preparing film…';b.textContent='Play';b.title='Start projection';b.hidden=false}
}
function updateDome(dt,now){
 if(!domeVideo)return;const inside=!level&&!liftTravel&&stairProgress===null&&isDome(camera.position.x,camera.position.z);
 if(inside!==domeInside){domeInside=inside;if(inside){if(domeSource)playDome()}else{domePlayTried=false;domeVideo.pause();domeVideo.volume=0;saveDomePosition(true)}}
 const volume=domeInside&&!dialog.open&&soundEnabled&&!document.hidden?1:0;domeVideo.volume=THREE.MathUtils.clamp(domeVideo.volume+(volume-domeVideo.volume)*Math.min(1,dt*3),0,1);
 if(!domeInside&&domeVideo.volume<.025&&!domeVideo.paused){domeVideo.pause();domeVideo.volume=0}
 if(domeMaterial)domeMaterial.uniforms.uClock.value=now*.001;if(inside)updateDomeUI();else if(!$('dome-hud').hidden)$('dome-hud').hidden=true
}
function buildWorld(){
 const lawnTex=gardenGroundTexture('grass');lawnTex.repeat.set(70,70);
 const lawn=material(0xffffff,.93,0,{map:lawnTex,transparent:true,depthWrite:false,fog:false});
 lawn.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGardenWorld;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGardenWorld=(modelMatrix*vec4(position,1.)).xyz;');shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vGardenWorld;').replace('#include <opaque_fragment>','float edge=length(vGardenWorld.xz-vec2(0.,-7.));float verge=smoothstep(46.,76.,edge+2.7*sin(vGardenWorld.x*.17)+2.4*sin(vGardenWorld.z*.15));diffuseColor.rgb*=mix(vec3(1.),vec3(.55,.64,.50),verge);diffuseColor.a*=1.-smoothstep(54.,104.,edge);\n#include <opaque_fragment>')};
 lawn.customProgramCacheKey=()=> 'garden-fade-v11';floorPlane(218,218,0,-.055,-7,lawn);
 const pathMat=material(0xffffff,.86,0,{map:gardenGroundTexture('gravel'),side:THREE.DoubleSide});
 // A continuous, walkable courtyard circuit surrounds the actual museum footprint.
 gardenPath([[-35,-2],[-38,-15],[-21,-30],[0,-32],[22,-30],[39,-15],[39,9],[24,22],[16,34],[0,38],[-17,34],[-29,19],[-37,9]],3.5,pathMat,true);
 setupSky();
 // The distant forest is the photograph. Leave the lawn open and let
 // the slightly darker woodland verge merge smoothly with that horizon.

}
// Architectural sliding doors, synchronized with distance from the listener.
function buildSlidingDoors(){
 function pair(x,y,z,rot,width,height,terrace=false){
  const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;scene.add(g);
  const glazing=terrace?new THREE.MeshPhysicalMaterial({color:0x98c8cb,transparent:true,opacity:.30,roughness:.14,metalness:.18,depthWrite:false,side:THREE.DoubleSide}):material(0x171b1c,.78,.20,{envMapIntensity:.12});
  const leaves=[];for(const sign of [-1,1]){const leaf=new THREE.Group();leaf.position.x=sign*width/4;g.add(leaf);box(width/2-.055,height,.072,0,height/2,0,glazing,{parent:leaf,shadow:false});for(const xx of [-width/4+.035,width/4-.035])box(.063,height,.10,xx,height/2,0,metal,{parent:leaf});box(width/2,.055,.10,0,height-.032,0,metal,{parent:leaf});box(width/2,.055,.10,0,.03,0,metal,{parent:leaf});box(.045,.53,.065,-sign*(width/4-.18),height*.48,.073,metal,{parent:leaf});leaves.push(leaf)}
  box(width+.23,.13,.23,0,height+.06,0,metal,{parent:g});box(width+.10,.025,.18,0,.018,0,metal,{parent:g});
  for(const sign of [-1,1])box(.13,height+.14,.22,sign*(width/2+.065),height/2,0,metal,{parent:g});
  if(!terrace){box(5.6,.68,.35,0,3.90,0,darkWall,{parent:g});for(const sign of [-1,1])box(width/2+.15,height+.12,.26,sign*(width*.75+.15),height/2,0,darkWall,{parent:g});}else{box(width+.3,.31,.40,0,height+.18,0,archStone,{parent:g});for(const sign of [-1,1])box(.40,height+.34,.55,sign*(width/2+.17),height/2,0,archStone,{parent:g});}
  if(!terrace){for(const leaf of leaves)batchFurniture(leaf);batchFurniture(g);g.traverse(o=>o.layers.enable(2))}
  slidingDoors.push({g,leaves,width,terrace,open:0,want:false})
 }
 pair(0,0,10.98,0,4.90,3.55,false);pair(0,LEVEL*2,-8.34,0,5.55,3.40,true)
}
function updateSlidingDoors(dt){
 if(!camera)return;
 for(const d of slidingDoors){
  const p=camera.position,q=Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z),allowed=d.terrace?level===2:level===0&&stairProgress===null;
  const want=allowed&&!liftTravel&&q<(d.want?4.1:3.3);
  if(want!==d.want){d.want=want;playDoorSound()}
  d.open+=((want?1:0)-d.open)*Math.min(1,dt*3.7);
  for(let i=0;i<2;i++){const sign=i?1:-1;d.leaves[i].position.x=sign*(d.width/4+(d.width/2+.045)*d.open)}
 }
}
let ambienceAudio=[],doorSample=null;
function environmentAudio(){
 if(pondCtx)return pondCtx;
 const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return null;
 try{pondCtx=new Context();return pondCtx}catch{return null}
}
function seamlessBuffer(ctx,decoded,seconds){
 const n=decoded.length,m=Math.min(Math.floor(n/4),Math.max(2,Math.round(seconds*decoded.sampleRate)));
 if(m<2)return decoded;
 const output=ctx.createBuffer(decoded.numberOfChannels,n-m,decoded.sampleRate);
 for(let c=0;c<decoded.numberOfChannels;c++){
  const input=decoded.getChannelData(c),out=output.getChannelData(c);
  out.set(input.subarray(m,n-m),m);
  for(let i=0;i<m;i++){const t=i/(m-1)*Math.PI*.5;out[i]=Math.max(-1,Math.min(1,input[n-m+i]*Math.cos(t)+input[i]*Math.sin(t)))}
 }
 return output;
}
function startSeamlessLoop(state,seconds){
 if(state.source||state.pending||!pondCtx)return;
 const ctx=pondCtx;
 state.pending=fetch(state.url).then(r=>{if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()})
 .then(data=>ctx.decodeAudioData(data)).then(decoded=>{
  const src=ctx.createBufferSource();src.buffer=seamlessBuffer(ctx,decoded,seconds);src.loop=true;src.loopStart=0;src.loopEnd=src.buffer.duration;src.connect(state.gain);src.start();state.source=src
 }).catch(e=>console.warn('Environment loop unavailable:',e.message)).finally(()=>{state.pending=null});
}
function unlockAmbience(){
 const ctx=environmentAudio();
 if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  if(!ambienceAudio.length){for(const name of ['day','night']){const gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);ambienceAudio.push({url:'assets/audio/elsewhere-garden-'+name+'.mp3',gain,source:null,pending:null,last:-1})}}
  for(const a of ambienceAudio)startSeamlessLoop(a,1.5);
 }
 if(!doorSample){doorSample=new Audio('assets/audio/elsewhere-sliding-door.mp3');doorSample.preload='auto';doorSample.volume=0;doorSample.play().then(()=>{doorSample.pause();doorSample.currentTime=0;doorSample.volume=.38}).catch(()=>{doorSample.volume=.38})}
}
function playDoorSound(){if(!doorSample||!soundEnabled||document.hidden)return;try{doorSample.currentTime=0;doorSample.play().catch(()=>{})}catch{}}
function updateAmbience(dt){
 if(!pondCtx||!ambienceAudio.length)return;const exterior=room==='garden'||room==='terrace'||room==='sauna'&&!isSaunaInterior(camera.position.x,camera.position.z);
 const target=soundEnabled&&!dialog.open&&!document.hidden&&exterior?.58:0;
 const weights=[daylight,1-daylight];for(let i=0;i<ambienceAudio.length;i++){const a=ambienceAudio[i],v=target*weights[i];if(Math.abs(v-a.last)>.002){a.gain.gain.setTargetAtTime(v,pondCtx.currentTime,.45);a.last=v}}
}
const gallerySession=new URL(location.href).searchParams.get('gallerySession');
function getAudioBridge(){try{const p=window.opener&&!window.opener.closed?window.opener:window.parent!==window?window.parent:null;return p?.ElsewhereGalleryAudio||null}catch{return null}}
let galleryGain=1,lastGalleryGain=-1,bridge=getAudioBridge();
function updateGalleryMusic(dt){
 bridge=bridge||getAudioBridge();if(!bridge||!gallerySession)return;
 const filmPlaying=(domeInside&&domeVideo&&!domeVideo.paused&&!domeVideo.ended)||(dialog.open&&dialog.classList.contains('film-view'));
 const target=filmPlaying?0:room==='cinema'?.22:room==='garden'||room==='terrace'||room==='sauna'?.42:1;
 galleryGain+=(target-galleryGain)*Math.min(1,dt*3);if(Math.abs(galleryGain-target)<.006)galleryGain=target;
 if(Math.abs(galleryGain-lastGalleryGain)>.006||galleryGain===target&&lastGalleryGain!==target){try{bridge.setGain(gallerySession,galleryGain);lastGalleryGain=galleryGain}catch{}}
}
function leaveGallery(e){
 const b=getAudioBridge();if(b&&gallerySession){e.preventDefault();try{b.close(gallerySession);if(window.opener&&!window.opener.closed){window.opener.focus();window.close()}}catch{}}
}
document.querySelectorAll('a[href="elsewhere.html#gallery"]').forEach(a=>a.addEventListener('click',leaveGallery));
window.addEventListener('pagehide',()=>{try{getAudioBridge()?.setGain(gallerySession,1)}catch{}});
if(gallerySession){let fullscreenTried=false;function enterFull(){if(fullscreenTried)return;fullscreenTried=true;try{if(!document.fullscreenElement&&window.parent===window)document.documentElement.requestFullscreen?.()?.catch(()=>{})}catch{}}window.addEventListener('pointerdown',enterFull,{once:true});window.addEventListener('keydown',enterFull,{once:true})}

function exteriorShell(){
 const outer=concreteClone(archStone);outer.side=THREE.DoubleSide;
 // The wing roofs terminate in curved gables instead of open gaps.
 for(const [x,z] of [[-20,0],[20,0],[0,-18]]){
  for(const end of [-1,1]){
   const v=[],idx=[],uv=[];const n=72;
   for(let i=0;i<=n;i++){const t=i/n*Math.PI,xx=x+10*Math.cos(t),y=7.205+2.55*Math.sin(t);v.push(xx,7.15,z+end*9,xx,y,z+end*9);uv.push(i/n,0,i/n,1);if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
   surface(v,idx,outer,uv)
  }
  const perimeter=Array.from({length:129},(_,i)=>{const a=i*Math.PI*2/128,c=Math.cos(a),q=Math.sin(a);return new THREE.Vector3(x+10.55*Math.sign(c)*Math.pow(Math.abs(c),.42),7.4+.22*Math.sin(2*a),z+9.55*Math.sign(q)*Math.pow(Math.abs(q),.42))});
  const wingBand=(points,radius)=>{if(x!==20){exteriorStructureTube(points,radius,outer);return}
   let section=[];for(const p of points){const inside=p.x>6.70-radius&&p.x<10.67+radius&&p.z>2.65-radius&&p.z<6.75+radius;if(inside){if(section.length>1)exteriorStructureTube(section,radius,outer);section=[]}else section.push(p)}
   if(section.length>1)exteriorStructureTube(section,radius,outer)
  };
  wingBand(perimeter,.32);
  // The upper floating decorative band was removed; the continuous main eave remains.
 }
 // Curved white-concrete outer skins are real geometry, preserving the existing
 // flat internal exhibition surfaces. Their floor-level collision follows the skin.
 const facade=(a,b,nx,nz)=>{const v=[],idx=[],uv=[],n=24,rows=6;
  for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;
   for(let j=0;j<=rows;j++){const h=j/rows,curve=Math.sin(t*Math.PI),bow=.18+curve*(.24+.92*Math.sin(h*Math.PI))+.16*Math.sin(h*Math.PI*2);v.push(x+nx*bow,h*7.55,z+nz*bow);uv.push(t*5,h*2)}
   if(i<n)for(let j=0;j<rows;j++){const k=i*(rows+1)+j,l=k+rows+1;idx.push(k,l,k+1,k+1,l,l+1)}
   if(i<n){const t2=(i+1)/n,x2=a[0]+(b[0]-a[0])*t2,z2=a[1]+(b[1]-a[1])*t2;let d=.18+Math.sin((t+t2)*Math.PI/2)*.82+.14;
    walls.push({mesh:null,x0:Math.min(x,x2)+Math.min(0,nx*d)-.09,x1:Math.max(x,x2)+Math.max(0,nx*d)+.09,z0:Math.min(z,z2)+Math.min(0,nz*d)-.09,z1:Math.max(z,z2)+Math.max(0,nz*d)+.09})}
  }surface(v,idx,outer,uv)
 };
 for(const side of [-1,1]){
  const lo=Math.min(side*10.15,side*30.15),hi=Math.max(side*10.15,side*30.15);
  facade([lo,-9.15],[hi,-9.15],0,-1);facade([lo,9.15],[hi,9.15],0,1);
  facade([side*30.15,-9.15],[side*30.15,9.15],side,0);
  facade([side*10.15,-27.15],[side*10.15,-9.15],side,0);
  facade([side*2.85,-27.15],[side*10.15,-27.15],0,-1)
 }
 // No detached exterior flares: the arch and gable define the garden entry.
}
// Atmosphere, real-time reflections and positional water audio.
// The browser's own civil clock supplies the visitor's time zone, including DST.
function localClockMinutes(date=new Date()){return date.getHours()*60+date.getMinutes()}
let dayHour=localClockMinutes()/60,daylight=1,nightAmount=0,skyUniforms=null,sunLight=null,ambientLight=null;
let followLocalTime=true,lastLocalMinute=-1,nextLocalClockCheck=0;
function updateLocalClock(now,force=false){
 if(!followLocalTime||(!force&&now<nextLocalClockCheck))return;
 nextLocalClockCheck=now+1000;const minute=localClockMinutes();
 if(force||minute!==lastLocalMinute){lastLocalMinute=minute;setTimeOfDay(minute/60)}
}
function setFollowLocalTime(enabled){
 followLocalTime=enabled;const control=$('time-local');control.setAttribute('aria-pressed',String(enabled));control.title=enabled?'Following your local time; click to pause':'Return to your local time';
 if(enabled)updateLocalClock(performance.now(),true);
}
let interiorLights=[],exteriorLights=[],gardenTint=null;
let pondAudio=null,pondCtx=null,pondGain=null,pondPan=null,soundEnabled=true,pondReflection=null;
const skyGLSL=`
uniform float uDay;uniform float uTwilight;uniform vec3 uSunDir;
float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),u.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=noise2(p)*a;p=mat2(.8,-.6,.6,.8)*p*2.08+3.1;a*=.49;}return v;}
vec3 skyColor(vec3 d){
 float h=max(0.,d.y),fade=pow(h,.48);
 vec3 noon=mix(vec3(.64,.77,.91),vec3(.055,.25,.58),fade);
 float facing=pow(max(0.,dot(normalize(vec3(d.x,.08,d.z)),normalize(vec3(uSunDir.x,.08,uSunDir.z)))),4.);
 noon=mix(noon,mix(vec3(.84,.34,.105),vec3(.23,.24,.46),fade),uTwilight*(.28+.57*facing));
 vec3 night=mix(vec3(.030,.055,.10),vec3(.002,.006,.023),fade);
 vec3 col=mix(night,noon,uDay);col+=uTwilight*vec3(.10,.024,.004)*pow(1.-h,6.);
 float sd=max(0.,dot(d,uSunDir));col+=uDay*vec3(1.,.75,.39)*(pow(sd,1900.)*4.5+pow(sd,24.)*.20);
 vec3 moonDir=normalize(vec3(-uSunDir.x,.42,-uSunDir.z));float md=max(0.,dot(d,moonDir));
 col+=(1.-uDay)*vec3(.54,.65,.90)*(4.*pow(md,2600.)+.075*pow(md,60.));
 // Sparse, stable stars on the celestial sphere.
 vec2 st=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5)*vec2(840.,420.);
 float k=hash21(floor(st)),spot=1.-smoothstep(.06,.19,length(fract(st)-.5));
 col+=(1.-uDay)*(1.-uTwilight)*smoothstep(.08,.30,h)*step(.994,k)*spot*vec3(.65,.78,1.)*(.65+k);
 // Soft multilayer clouds are generated over the entire sky; no horizon ring.
 vec2 q=d.xz/(max(.10,h)+.10)*1.45+vec2(1.7,-.9);
 float cloud=smoothstep(.55,.79,fbm(q))*smoothstep(.19,.42,h);
 col=mix(col,mix(vec3(.025,.043,.082),vec3(.80,.86,.92),uDay),cloud*(.62+.23*uDay));
 return col;
}
`;
// A little one-dimensional coverage texture defines the opaque woodland skyline.
// It is periodic around the horizon, so the panorama has no seam and no extra meshes.
function woodlandSkyline(){
 const size=4096,bytes=new Uint8Array(size);let seed=74121;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const harmonic=n=>Array.from({length:n},rand);
 const bands=[harmonic(10),harmonic(37),harmonic(257),harmonic(809)];
 const sample=(a,x)=>{const u=x*a.length,i=Math.floor(u),f=u-i,t=f*f*(3-2*f);return a[i%a.length]*(1-t)+a[(i+1)%a.length]*t};
 const heights=new Float32Array(size);
 for(let i=0;i<size;i++){const x=i/size;heights[i]=.305+.085*sample(bands[0],x)+.027*sample(bands[1],x)}
 // Overlap narrow, uneven crowns: the ridge reads as trees rather than mountains.
 for(let j=0;j<175;j++){
  const center=Math.round((j+rand()*.65)*size/175)%size,broad=rand()>.42,radius=Math.round((broad?13:7)+rand()*19);
  const base=heights[center]-.014,peak=base+.022+rand()*(broad?.044:.064),power=.70+rand()*.55;
  for(let k=-radius;k<=radius;k++){const i=(center+k+size)%size,x=Math.abs(k/radius);
   const shape=broad?Math.pow(Math.max(0,1-x*x),.62):Math.pow(Math.max(0,1-x),power);
   const detail=(.003*Math.sin(k*1.7+j*2.9)+.0035*Math.sin(k*.59+j*1.9))*(1-x);
   heights[i]=Math.max(heights[i],base+(peak-base)*shape+detail)
  }
 }
 for(let i=0;i<size;i++){
  const x=i/size,h=heights[i]+.007*(sample(bands[2],x)-.5)+.004*(sample(bands[3],x)-.5);
  bytes[i]=Math.round(255*THREE.MathUtils.clamp((h-.27)/.32,0,1))
 }
 const tex=new THREE.DataTexture(bytes,size,1,THREE.RedFormat);tex.wrapS=THREE.RepeatWrapping;tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true;return tex;
}
function setupSky(){
 skyUniforms={uDay:{value:1},uTwilight:{value:0},uSunDir:{value:new THREE.Vector3(-.6,.7,.25).normalize()},uPhoto:{value:null},uCanopy:{value:woodlandSkyline()},uLoaded:{value:0}};
 const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyUniforms,toneMapped:false,
 vertexShader:'varying vec3 vWorld; varying vec2 vUV;void main(){vUV=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}',
 fragmentShader:`varying vec3 vWorld;varying vec2 vUV;uniform sampler2D uPhoto;uniform sampler2D uCanopy;uniform float uLoaded;${skyGLSL}
 void main(){vec3 dir=normalize(vWorld-vec3(0.,0.,-7.));vec3 sky=skyColor(dir);
 // The sky (including stars and clouds) is completely occluded below the
 // irregular canopy. Only the tiny antialiased edge can blend with the sky.
 float top=.27+.32*texture2D(uCanopy,vec2(vUV.x,.5)).r;
 float edge=clamp(fwidth(dir.y)*.65,.0008,.0028);
 float mask=(1.-smoothstep(top-edge,top+edge,dir.y))*uLoaded;
 vec3 col=sky;
 if(mask>0.){
  float h=asin(clamp(dir.y,-1.,1.));
  vec2 coord=vec2(vUV.x*4.+.50,clamp((h+.16)/.68,.015,.985));
  vec3 photo=texture2D(uPhoto,coord).rgb;
  // Close the cropped photographic trunks with textured foliage at the crown.
  float crown=smoothstep(top-.09,top-.015,dir.y);
  if(crown>0.){
   vec3 leaves=texture2D(uPhoto,vec2(coord.x,clamp(coord.y*.49,.14,.48))).rgb;
   photo=mix(photo,leaves*vec3(.54,.65,.53),crown);
  }
  vec3 forestDay=photo*vec3(.76,.81,.72);
  forestDay=mix(forestDay,vec3(.19,.25,.23),.10);
  vec3 forestNight=photo*vec3(.018,.035,.065)+vec3(.002,.003,.006);
  vec3 forest=mix(forestNight,forestDay,uDay);forest=mix(forest,forest*vec3(1.13,.85,.67),uTwilight*.35);
  col=mix(sky,forest,mask);
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(235,64,32),mat);sky.position.set(0,0,-7);sky.renderOrder=-100;scene.add(sky);
 textureLoader.load('assets/images/elsewhere-forest.webp',t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.MirroredRepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;skyUniforms.uPhoto.value=t;skyUniforms.uLoaded.value=1;if(pondReflection)pondReflection.invalidate()});
}
function addNightLighting(){
 // Retain original exhibit/architectural lights and use them more strongly after sunset.
 scene.traverse(o=>{if((o.isPointLight||o.isSpotLight)&&!o.userData.saunaLight)interiorLights.push([o,o.intensity])});
 const points=[[-31.6,-5,-29.6,-3],[-31.6,5,-29.6,3],[31.6,-5,29.6,-3],[31.6,5,29.6,3],[-12,-20,-9.6,-20],[12,-20,9.6,-20],[-6.5,-29,-6,-26.8],[6.5,-29,6,-26.8],[-12,21,-9.2,21],[12,21,9.2,21],[0,34,0,30.5]];
 const fixtureMat=material(0x393e3d,.46,.25);const glowMat=new THREE.MeshBasicMaterial({color:0xffe6b5});glowMat.userData.nightFixture=true;
 for(const [x,z,tx,tz] of points){const l=new THREE.SpotLight(0xffdca2,0,19,Math.PI/4,.88,1.6);l.position.set(x,.32,z);l.userData.buildingFacade=true;l.target.position.set(tx,6.1,tz);scene.add(l,l.target);exteriorLights.push([l,115]);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.13,.17,.22,14),fixtureMat);b.position.set(x,.12,z);scene.add(b);
  const a=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),glowMat);a.position.set(x,.25,z);scene.add(a)
 }
 // Warm pathway pools, kept small and unobtrusive.
 for(const [x,z] of [[-8,-34],[8,-34],[-10,-44],[10,-44],[-5,-54],[5,-54],[-34,-16],[34,-16],[-22,31],[22,31]]){
  const l=new THREE.PointLight(0xffcb82,0,7,2);l.position.set(x,.65,z);scene.add(l);exteriorLights.push([l,13]);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.045,.065,.75,12),fixtureMat);stem.position.set(x,.375,z);scene.add(stem);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),glowMat);glow.position.set(x,.77,z);scene.add(glow)
 }
}
// One manual master for the complete building. 100% is the original light
// intensity; 70% is the default, with the sculpture display rig exempt.
let activeLightLevel='',buildingLightLevel=.70,sunBaseIntensity=0;
try{const saved=localStorage.getItem('elsewhere-building-light');if(saved!==null&&Number.isFinite(Number(saved)))buildingLightLevel=Math.max(0,Math.min(1,Number(saved)))}catch{}
const libraryDayFactor=()=>THREE.MathUtils.smoothstep(daylight,.015,.80);
const buildingInterior=()=>room==='sauna'?isSaunaInterior(camera.position.x,camera.position.z):room!=='garden'&&room!=='terrace';
function syncBuildingDimmer(){
 const value=Math.round(buildingLightLevel*100),input=$('building-light-slider'),output=$('building-light-value');
 if(input)input.value=String(value);if(output)output.textContent=value+'%';
}
function applyBuildingLights(){
 for(const [light,base] of interiorLights){
  if(light.userData.sculptureAccent){light.intensity=base;continue}
  let factor=.94+nightAmount*.25;
  if(light.userData.libraryOverhead)factor=.94;
  else if(light.userData.libraryDaylight)factor=.94*libraryDayFactor();
  else if(light.userData.libraryReadingLamp)factor=.94+nightAmount*.62;
  light.intensity=base*factor*buildingLightLevel;
 }
 for(const [light,base] of exteriorLights)light.intensity=base*nightAmount*.55*(light.userData.buildingFacade?buildingLightLevel:1);
 if(panel)panel.color.setRGB(.86+.10*daylight,.76+.12*daylight,.62+.15*daylight).multiplyScalar(buildingLightLevel);
 if(amber)amber.color.setRGB(1,.65+.16*daylight,.31+.24*daylight).multiplyScalar(buildingLightLevel);
}
function setBuildingDimmer(value){
 buildingLightLevel=THREE.MathUtils.clamp(Number(value)/100,0,1);
 try{localStorage.setItem('elsewhere-building-light',String(buildingLightLevel))}catch{}
 applyBuildingLights();activeLightLevel='';lastLibraryLighting='';updateLightVisibility();syncBuildingDimmer();
 if(pondReflection)pondReflection.invalidate();if(renderer)renderer.shadowMap.needsUpdate=true;
}

const originalEnvironmentIntensity=new Map(),libraryLabels=new Set(),libraryShades=new Set(),buildingGlows=new Map();
let lastLibraryLighting='';
function updateLibraryLighting(){
 const floor=liftTravel?liftTravel.to:level,inside=buildingInterior(),master=inside?buildingLightLevel:1;
 const key=floor+'|'+inside+'|'+master+'|'+daylight;
 if(key===lastLibraryLighting)return;lastLibraryLighting=key;
 // Dim reflected and diffuse interior light as well as actual fixtures.
 // The sky/day-night cycle, terrace and garden are not globally darkened.
 const lightFactor=floor===2&&inside?Math.max(libraryDayFactor(),buildingLightLevel):1;
 scene.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){
  if(m?.isMeshStandardMaterial&&!originalEnvironmentIntensity.has(m))originalEnvironmentIntensity.set(m,m.envMapIntensity);
  if(m?.userData.libraryBookLabel)libraryLabels.add(m);
  if(m?.userData.libraryLampShade)libraryShades.add(m);
  if(m?.userData.buildingGlow&&!buildingGlows.has(m))buildingGlows.set(m,m.color.clone());
 }});
 for(const [m,base] of originalEnvironmentIntensity)m.envMapIntensity=base*master*(.035+.965*lightFactor);
 for(const m of libraryLabels)m.color.setScalar(.12+.88*buildingLightLevel*lightFactor);
 for(const m of libraryShades)m.emissiveIntensity=.33*nightAmount*buildingLightLevel;
 for(const [m,base] of buildingGlows)m.color.copy(base).multiplyScalar(buildingLightLevel);
 if(ambientLight)ambientLight.intensity=(.32+1.38*daylight)*master*(.14+.86*lightFactor);
 if(sunLight)sunLight.intensity=sunBaseIntensity*master;
 if(glass)glass.emissiveIntensity=.20*nightAmount*master*lightFactor;
}
// Conservative room/portal visibility for heavy exhibit content. Architectural
// walls, sky, transparent enclosure and shared structure stay in the scene.
// Three.js still frustum-culls individual meshes within the enabled groups.
const visibilityScopes=[],lightPositions=new WeakMap();
let viewProjectionScratch=null,lightSphereScratch=null;
let visibleZones=null,viewFrustum=null,portalBoxes=null,saunaCullBox=null,visibilitySignature='',scopedShadowPending=false,lastScopedShadow=0;
const roomPortals=[
 ['atrium','north',[-2.9,0,-9.6],[2.9,5.9,-8.4]],
 ['atrium','west',[-10.6,0,-2.9],[-9.4,5.9,2.9]],
 ['atrium','shop',[9.4,0,-2.9],[10.6,5.9,2.9]],
 ['atrium','cinema',[-2.9,0,8.35],[2.9,5.9,9.65]],
 ['north','garden',[-2.9,0,-27.9],[2.9,5.9,-26.4]]
];
function scopeBegin(){return new Set(scene.children)}
function scopeEnd(zone,before){
 const contents=scene.children.filter(o=>!before.has(o));if(!contents.length)return;
 const group=new THREE.Group();group.name='Visibility sector: '+zone;for(const o of contents)group.add(o);scene.add(group);visibilityScopes.push({zone,group});return group;
}
function scopeBuild(zone,fn){const before=scopeBegin();fn();return scopeEnd(zone,before)}
function groundZone(x,z){
 if(isSaunaArea(x,z)||!groundBuilding(x,z))return 'garden';
 if(z>9)return 'cinema';if(x>10)return 'shop';if(x< -10)return 'west';if(z< -9)return 'north';return 'atrium'
}
function reachableVisibility(start,portalVisible,floor,transition=false){
 const all=['atrium','north','west','shop','cinema','garden','upper','library','sauna'];
 if(transition)return new Set(all);
 if(floor===-1)return new Set();
 const zones=new Set(floor===2?['library','garden']:floor===1?['upper','atrium','garden']:[start]);
 let change=true;while(change){change=false;for(let i=0;i<roomPortals.length;i++){const [a,b]=roomPortals[i];if(zones.has(a)===zones.has(b)||!portalVisible(i))continue;zones.add(a);zones.add(b);change=true}}
 if(zones.has('atrium')&&floor<2)zones.add('upper');
 if(zones.has('garden')){zones.add('sauna');if(floor!==1)zones.add('library')}
 return zones
}
function updateScopedVisibility(now){
 if(!camera)return;
 if(!viewFrustum){viewFrustum=new THREE.Frustum();viewProjectionScratch=new THREE.Matrix4();lightSphereScratch=new THREE.Sphere();portalBoxes=roomPortals.map(p=>new THREE.Box3(new THREE.Vector3(...p[2]),new THREE.Vector3(...p[3])));saunaCullBox=new THREE.Box3(new THREE.Vector3(SAUNA.x-5.3,-.25,SAUNA.z-5.3),new THREE.Vector3(SAUNA.x+5.3,4.0,SAUNA.z+7.5))}
 camera.updateMatrixWorld(true);viewFrustum.setFromProjectionMatrix(viewProjectionScratch.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 const p=camera.position,start=room==='sauna'?'garden':room;
 const zones=reachableVisibility(start,i=>viewFrustum.intersectsBox(portalBoxes[i])||portalBoxes[i].distanceToPoint(p)<1.15,level,!!liftTravel||stairProgress!==null);
 const signature=[...zones].sort().join('|');visibleZones=zones;
 if(signature!==visibilitySignature)visibilitySignature=signature;
 for(const {zone,group} of visibilityScopes){const want=zones.has(zone);if(group.visible!==want){group.visible=want;if(want)scopedShadowPending=true}}
 if(saunaRoot){const want=zones.has('garden')&&(viewFrustum.intersectsBox(saunaCullBox)||saunaCullBox.distanceToPoint(p)<7);if(want&&!saunaRoot.visible)scopedShadowPending=true;saunaRoot.visible=want}
 if(scopedShadowPending&&now-lastScopedShadow>1800){renderer.shadowMap.needsUpdate=true;lastScopedShadow=now;scopedShadowPending=false}
}
function restoreReflectionScopes(mirror){
 const states=visibilityScopes.map(({group})=>[group,group.visible]),priorSauna=saunaRoot?.visible;
 if(mirror&&portalBoxes){const f=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse));
  const zones=reachableVisibility(room==='sauna'?'garden':room,i=>f.intersectsBox(portalBoxes[i])||portalBoxes[i].distanceToPoint(camera.position)<1.15,level,!!liftTravel||stairProgress!==null);
  for(const {zone,group} of visibilityScopes)group.visible=zones.has(zone);
  if(saunaRoot)saunaRoot.visible=zones.has('garden')&&(f.intersectsBox(saunaCullBox)||saunaCullBox.distanceToPoint(camera.position)<7);
 }else for(const [g] of states)g.visible=true;
 return ()=>{for(const [g,v] of states)g.visible=v;if(saunaRoot&&priorSauna!==undefined)saunaRoot.visible=priorSauna}
}
function lightInView(light,pos){
 if(!started||!viewFrustum||!visibleZones)return true;
 const r=light.distance||18;
 // Off-camera lights may still illuminate visible geometry.
 return camera.position.distanceToSquared(pos)<(r+1)*(r+1)||viewFrustum.intersectsSphere(lightSphereScratch.set(pos,r+1))
}
let resolutionScale=1,resolutionBase=1,lastAdaptiveCheck=0,frameAverage=16.7,fastChecks=0;
function adaptResolution(now,ms){
 if(ms<=0)return;ms=Math.min(ms,250);frameAverage=frameAverage*.94+ms*.06;
 if(now-lastAdaptiveCheck<2000||!renderer)return;lastAdaptiveCheck=now;
 let next=resolutionScale;
 if(frameAverage>31){next=Math.max(mobileRecovery ? .85 : .75,resolutionScale-.10);fastChecks=0}
 else if(frameAverage<19){if(++fastChecks>=3){next=Math.min(1,resolutionScale+.08);fastChecks=0}}
 else fastChecks=0;
 if(Math.abs(next-resolutionScale)>.01){resolutionScale=next;renderer.setPixelRatio(resolutionBase*resolutionScale)}
}
const mobileRecovery=matchMedia('(pointer:coarse)').matches;
let lastLightVisibility=-Infinity;
function updateLightVisibility(){const now=performance.now();if(started&&now-lastLightVisibility<150)return;lastLightVisibility=now;
 const activeFloor=liftTravel?liftTravel.to:level;const key=activeFloor+'|'+(nightAmount>.015)+'|'+(daylight>.015)+'|'+buildingInterior()+'|'+buildingLightLevel;
 const candidates=[];
 for(const [l] of interiorLights){
  if(l.parent===liftCabin){l.visible=buildingLightLevel>.001;continue}
  let pos=lightPositions.get(l);if(!pos){pos=l.getWorldPosition(new THREE.Vector3());lightPositions.set(l,pos)}
  const floor=pos.y>=LEVEL*2-.5?2:pos.y>=LEVEL-.5?1:0,zone=floor===2?'library':floor===1?'upper':groundZone(pos.x,pos.z);
  const reach=!visibleZones||visibleZones.has(zone);
  l.visible=floor===activeFloor&&reach&&lightInView(l,pos)&&(l.userData.sculptureAccent||buildingLightLevel>.001)&&(l.userData.libraryOverhead||!l.userData.libraryDaylight||daylight>.015);
  if(l.visible)candidates.push([l,camera.position.distanceToSquared(pos)]);
 }
 if(mobileRecovery){candidates.sort((a,b)=>a[1]-b[1]);for(let i=0;i<candidates.length;i++)candidates[i][0].visible=i<2;}
 const outsideCandidates=[];
 for(const [l] of exteriorLights){let pos=lightPositions.get(l);if(!pos){pos=l.getWorldPosition(new THREE.Vector3());lightPositions.set(l,pos)}
  const distance=camera.position.distanceToSquared(pos);l.visible=false;
  if(activeFloor>=0&&nightAmount>.015&&(!visibleZones||visibleZones.has('garden'))&&distance<1600&&lightInView(l,pos))outsideCandidates.push([l,distance]);
 }
 // Keep the existing six-light exterior budget, but choose the nearest
 // potentially contributing lights rather than the first six in the list.
 outsideCandidates.sort((a,b)=>a[1]-b[1]);for(let i=0;i<Math.min(mobileRecovery?0:6,outsideCandidates.length);i++)outsideCandidates[i][0].visible=true;
 if(activeLightLevel!==key){activeLightLevel=key;updateLibraryLighting()}if(mobileRecovery&&ambientLight)ambientLight.intensity=Math.max(ambientLight.intensity,1.05);
}
function setTimeOfDay(hour){
 dayHour=((Number(hour)%24)+24)%24;const theta=(dayHour-6)/24*Math.PI*2,alt=Math.sin(theta);
 daylight=THREE.MathUtils.smoothstep(alt,-.18,.34);nightAmount=1-daylight;
 const twilight=Math.max(0,1-Math.abs(alt)/.38);
 const dir=new THREE.Vector3(Math.cos(theta)*.88,Math.max(-.25,alt),-.42).normalize();
 if(skyUniforms){skyUniforms.uDay.value=daylight;skyUniforms.uTwilight.value=twilight;skyUniforms.uSunDir.value.copy(dir)}
 if(sunLight){sunLight.position.copy(dir).multiplyScalar(44).add(new THREE.Vector3(0,5,-12));sunLight.position.y=Math.max(4,sunLight.position.y);sunBaseIntensity=2.3*THREE.MathUtils.smoothstep(alt,-.04,.5);sunLight.color.setRGB(1,.89+.10*daylight,.72+.24*daylight);sunLight.castShadow=alt>-.025}
 if(ambientLight){ambientLight.intensity=.32+1.38*daylight;ambientLight.color.setRGB(.42+.49*daylight,.55+.40*daylight,.85+.15*daylight);ambientLight.groundColor.setRGB(.17+.49*daylight,.19+.44*daylight,.25+.33*daylight)}
 applyBuildingLights();
 if(glass){glass.color.setRGB(.70+.15*daylight,.78+.17*daylight,.79+.17*daylight);glass.emissive=new THREE.Color(0xffcf88)}
 // Force a refresh even when the time control changes without changing floors.
 lastLibraryLighting='';activeLightLevel='';updateLightVisibility();syncBuildingDimmer();
 if(!gardenTint)gardenTint=new THREE.Color();gardenTint.setRGB(.055+.745*daylight,.075+.805*daylight,.12+.68*daylight);
 if(scene.fog)scene.fog.color.setRGB(.009+.11*daylight,.014+.17*daylight,.025+.13*daylight);
 if(pondReflection){pondReflection.uniforms.uDay.value=daylight;pondReflection.invalidate()}
 if(renderer)renderer.shadowMap.needsUpdate=true;
 const mins=Math.round(dayHour*60)%1440;const text=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');$('time-display').textContent=text;$('time-slider').value=String(mins);
}
function makeReflectingWater(geo,x,z,rx,rz){
 const waterY=.055;
 const rt=new THREE.WebGLRenderTarget(320,200,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});
 const matrix=new THREE.Matrix4(),mirror=new THREE.PerspectiveCamera();
 const uniforms={uTime:{value:0},uDay:{value:daylight},uReflection:{value:rt.texture},uMatrix:{value:matrix}};
 const mat=new THREE.ShaderMaterial({uniforms,toneMapped:false,
 vertexShader:`uniform mat4 uMatrix;varying vec3 vWorld;varying vec4 vReflect;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;vReflect=uMatrix*vec4(vWorld,1.);gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,
 fragmentShader:`uniform float uTime;uniform float uDay;uniform sampler2D uReflection;varying vec3 vWorld;varying vec4 vReflect;
 void main(){vec2 p=vWorld.xz;float a=sin(dot(p,vec2(2.4,1.2))+uTime*.68),b=sin(dot(p,vec2(-1.3,3.8))-uTime*.52),c=sin(dot(p,vec2(5.,-2.9))+uTime*.86);
 vec3 n=normalize(vec3(.031*a+.010*c,1.,.026*b+.012*c));vec3 v=normalize(cameraPosition-vWorld);
 vec2 uv=vReflect.xy/max(.001,vReflect.w);uv+=vec2(.008*a+.003*c,.007*b-.003*c);
 vec3 refl=texture2D(uReflection,clamp(uv,vec2(.003),vec2(.997))).rgb;
 float f=.27+.70*pow(1.-clamp(dot(n,v),0.,1.),4.);
 vec3 deep=mix(vec3(.007,.016,.028),vec3(.027,.115,.14),uDay);
 vec3 color=mix(deep,refl,f);color+=.006*uDay*(a+b);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`});
 const pond=new THREE.Mesh(geo,mat);pond.rotation.x=-Math.PI/2;pond.scale.set(rx,rz,1);pond.position.set(x,waterY,z);scene.add(pond);gardenWater=uniforms.uTime;
 const normal=new THREE.Vector3(0,1,0),plane=new THREE.Plane(),clip=new THREE.Vector4(),q=new THREE.Vector4(),direction=new THREE.Vector3(),up=new THREE.Vector3(),target=new THREE.Vector3();
 let lastReflection=-1,previousPos=new THREE.Vector3(1e6,0,0),previousQuat=new THREE.Quaternion();
 pond.onBeforeRender=(renderer,scene,viewCamera)=>{
  if(mobileRecovery||viewCamera!==camera||viewCamera.position.y<waterY||viewCamera.position.y>5||room!=='garden'||viewCamera.position.distanceTo(pond.position)>25)return;
  const now=performance.now();const moved=previousPos.distanceToSquared(viewCamera.position)>.018||1-Math.abs(previousQuat.dot(viewCamera.quaternion))>.00008;
  if(lastReflection>=0&&!moved)return;
  if(lastReflection>=0&&now-lastReflection<330)return;
  lastReflection=now;previousPos.copy(viewCamera.position);previousQuat.copy(viewCamera.quaternion);
  mirror.position.copy(viewCamera.position);mirror.position.y=2*waterY-viewCamera.position.y;
  viewCamera.getWorldDirection(direction);direction.reflect(normal);
  up.set(0,1,0).applyQuaternion(viewCamera.quaternion).reflect(normal);mirror.up.copy(up);
  target.copy(mirror.position).add(direction);mirror.lookAt(target);mirror.updateMatrixWorld(true);
  mirror.far=viewCamera.far;mirror.near=viewCamera.near;mirror.projectionMatrix.copy(viewCamera.projectionMatrix);
  matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
  // Oblique near-plane clip, keeping only scenery above the reflected water surface.
  plane.setFromNormalAndCoplanarPoint(normal,pond.position).applyMatrix4(mirror.matrixWorldInverse);
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant);const p=mirror.projectionMatrix.elements;
  q.set((Math.sign(clip.x)+p[8])/p[0],(Math.sign(clip.y)+p[9])/p[5],-1.,(1.+p[10])/p[14]);
  clip.multiplyScalar(2./clip.dot(q));p[2]=clip.x;p[6]=clip.y;p[10]=clip.z+1.-.003;p[14]=clip.w;
  const prior=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate,needsShadow=renderer.shadowMap.needsUpdate,xr=renderer.xr.enabled,restoreScopes=restoreReflectionScopes(mirror);
  pond.visible=false;renderer.xr.enabled=false;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;
  try{renderer.setRenderTarget(rt);renderer.state.buffers.depth.setMask(true);renderer.clear();renderer.render(scene,mirror)}
  finally{renderer.setRenderTarget(prior);renderer.xr.enabled=xr;renderer.shadowMap.autoUpdate=shadow;renderer.shadowMap.needsUpdate=needsShadow;restoreScopes();pond.visible=true}
 };
 pondReflection={pond,uniforms,target:rt,invalidate:()=>{lastReflection=-1}};return pond;
}
function initPondAudio(){
 const ctx=environmentAudio();if(!ctx)return;
 if(!pondGain)try{
  pondGain=ctx.createGain();pondGain.gain.value=0;
  pondPan=ctx.createPanner();pondPan.panningModel='equalpower';pondPan.distanceModel='linear';pondPan.rolloffFactor=0;
  pondGain.connect(pondPan).connect(ctx.destination);pondAudio={url:'assets/audio/elsewhere-pond.mp3',gain:pondGain,source:null,pending:null};
 }catch(e){console.warn('Pond audio unavailable',e)}
 if(pondAudio)startSeamlessLoop(pondAudio,.85);if(ctx.state==='suspended')ctx.resume().catch(()=>{});
}
function updatePondAudio(){
 if(!pondCtx||!pondGain||!pondPan||!camera)return;
 const p=camera.position,dx=p.x,dz=p.z+44,d=Math.hypot(dx/5.34,dz/7.34);
 const reach=Math.max(0,(d-1)*Math.min(5.34,7.34));
 const volume=(!level&&!liftTravel&&stairProgress===null&&soundEnabled&&!dialog.open&&!document.hidden&&reach<22)? .42*Math.pow(1-THREE.MathUtils.clamp(reach/22,0,1),2.3):0;
 const t=pondCtx.currentTime;pondGain.gain.setTargetAtTime(volume,t,.35);
 const scale=1/Math.max(1,d);const sx=dx*scale,sz=-44+dz*scale;
 if(pondPan.positionX){pondPan.positionX.value=sx;pondPan.positionY.value=.16;pondPan.positionZ.value=sz}
 else pondPan.setPosition(sx,.16,sz);
 const l=pondCtx.listener;const f=new THREE.Vector3();camera.getWorldDirection(f);
 if(l.positionX){l.positionX.value=p.x;l.positionY.value=p.y;l.positionZ.value=p.z;l.forwardX.value=f.x;l.forwardY.value=f.y;l.forwardZ.value=f.z;l.upX.value=0;l.upY.value=1;l.upZ.value=0}
 else{l.setPosition(p.x,p.y,p.z);l.setOrientation(f.x,f.y,f.z,0,1,0)}
}

function build(){
 const detail=pbrSet('wall'),marble=pbrSet('marble'),timber=pbrSet('wood');detail.map.userData.wallFinish=true;
 stone=concreteMaterial(0xffffff,.55,marble);stone.normalScale.set(.21,.21);stone.envMapIntensity=.48;stone.roughness=.58;
 wall=concreteMaterial(0xe5e2dc,.90,detail);ceiling=concreteMaterial(0xece7df,.91,detail,THREE.DoubleSide);archStone=concreteMaterial(0xd0cdc6,.85,detail);
 glass=new THREE.MeshPhysicalMaterial({color:0xc9d2d0,roughness:.08,metalness:.08,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide,envMapIntensity:.7});
 wood=material(0xdfc9af,.70,.0,{...timber,normalScale:new THREE.Vector2(.25,.25),envMapIntensity:.45});wood.userData.wood=true;
 metal=material(0x494845,.35,.60,{envMapIntensity:.55});plinth=material(0xe5dece,.72);panel=new THREE.MeshBasicMaterial({color:0xe9deca,side:THREE.DoubleSide});amber=new THREE.MeshBasicMaterial({color:0xeccba3});
 darkWall=concreteMaterial(0x272725,.93,detail,THREE.DoubleSide);darkFloor=concreteMaterial(0x393631,.89,detail);softShadow=new THREE.MeshBasicMaterial({map:shadowTexture(),transparent:true,depthWrite:false});
 scopeBuild('atrium',()=>floor(20,18,0,0));for(const [x,z,zone] of [[0,-18,'north'],[-20,0,'west'],[20,0,'shop']]){scopeBuild(zone,()=>{floor(20,18,x,z);overhead(x,z,20,18)})}
 horizontal(9.15,-30,-10);horizontal(9.15,10,30);horizontal(9,-10,10,5.2);horizontal(-27.15,-10,10,5.2);archPortal(0,-27.15,0);vertical(-10.15,-27,-9);vertical(10.15,-27,-9);
 horizontal(-9.15,-30,-10);horizontal(-9.15,10,30);vertical(-30.15,-9,9);vertical(30.15,-9,9);
 horizontal(-9,-10,10,5.2);vertical(-10,-9,9,5.2);vertical(10,-9,9,5.2);archPortal(0,-9,0);archPortal(-10,0,Math.PI/2);archPortal(10,0,-Math.PI/2);

 // Eye-level directional signage, mounted on the correct side of each portal.
 doorwayPlaque(['GALLERY I','WILF FROST'],4.25,2.08,-8.79,0);
 doorwayPlaque(['GALLERY II','WILF FROST'],-9.79,2.08,-4.25,Math.PI/2);
 doorwayPlaque(['GIFT SHOP','ART · MUSIC · MERCHANDISE'],9.79,2.08,-4.25,-Math.PI/2);
 doorwayPlaque(['PROJECTION DOME','THE LIGHT MACHINE'],-4.25,2.08,8.79,Math.PI);
 doorwayPlaque(['ATRIUM'],4.25,2.08,-9.21,Math.PI);
 doorwayPlaque(['ATRIUM'],-10.21,2.08,-4.25,-Math.PI/2);
 doorwayPlaque(['ATRIUM'],10.21,2.08,-4.25,Math.PI/2);

 doorwayPlaque(['THE GARDENS'],0,5.87,-26.92,0,3.0);const northScope=scopeBegin();artFrame(art[0],-5,-26.91,0);artFrame(art[1],5,-26.91,0);artFrame(art[2],-9.91,-18,Math.PI/2);artFrame(art[3],9.91,-18,-Math.PI/2);scopeEnd('north',northScope);
 const westScope=scopeBegin();buildWilfDriftwood();buildWilfBioSign();
 artFrame(art[4],-29.91,-4,Math.PI/2);artFrame(art[5],-29.91,4,Math.PI/2);artFrame(art[6],-20,-8.91,0);artFrame(art[7],-20,8.91,Math.PI);scopeEnd('west',westScope);


 scopeBuild('shop',buildQuietmanMural);
 getProducts().then(products=>{
 const shopScope=scopeBegin(),artProducts=products.filter(p=>p.category==='Art'),others=products.filter(p=>p.category!=='Art');
 productShelf(28.9,-4.4,-Math.PI/2,'Original artwork',artProducts.slice(0,8));
 productShelf(28.9,4.0,-Math.PI/2,'More Wilf Frost',artProducts.slice(8,16));
 productShelf(15.6,-7.7,0,'Music & merchandise',others.slice(0,8));
 productShelf(23.0,-7.7,0,'Editions & collections',others.slice(8,16));scopeEnd('shop',shopScope);
 renderer.shadowMap.needsUpdate=true
 });buildWorld();scopeBuild('garden',buildGarden);closeAtriumRoofCorners();buildUpperGallery();buildLibrary();carveLiftShaft();buildLift();const beforeDome=new Set(scene.children);buildDome();for(const obj of scene.children)if(!beforeDome.has(obj))obj.traverse(o=>o.layers.enable(2));buildSlidingDoors();exteriorShell();
 // Architectural sky: a single soft directional source and diffuse environmental fill.
 for(const [x,z] of [[-5,-4],[5,-4],[-5,4],[5,4]]){const lamp=new THREE.PointLight(0xffe9cf,39,12,2);lamp.position.set(x,5.75,z);scene.add(lamp)}const hemi=new THREE.HemisphereLight(0xeaf4ff,0xb6aea1,1.7);ambientLight=hemi;hemi.layers.enable(2);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff4df,2.1);sunLight=sun;sun.position.set(-25,40,5);sun.target.position.set(0,0,-23);sun.castShadow=true;sun.shadow.mapSize.set(mobileRecovery?1024:1536,mobileRecovery?1024:1536);Object.assign(sun.shadow.camera,{left:-59,right:59,top:59,bottom:-59,near:1,far:145});sun.shadow.normalBias=.035;sun.shadow.bias=-.00015;sun.shadow.radius=3;scene.add(sun,sun.target);addNightLighting();updateLocalClock(performance.now(),true);updateLightVisibility()
}
function groundBuilding(x,z){return (Math.abs(x)<10.3&&z>-27.35&&z<9.3)||(Math.abs(x)<30.3&&Math.abs(z)<9.3)||(Math.abs(x)<2.85&&z>8.6&&z<13.1)||Math.hypot(x,z-DOME.z)<DOME.r+.25}
function walkable(x,z){
 const r=.33;if(liftTravel)return false;
 if(level===-1)return theatreWalkable(x,z,r);
 if(level===2)return libraryWalkable(x,z);
 if(level){const d=ellipse(x,z,9.8,8.75),annex=x>6.70&&x<10.1&&z>3.43&&z<5.96;return annex||(d>.48+r/8.75&&d<1-r/8.75&&!(x>7.23&&z>3.0&&z<3.43)&&!(x>7.23&&z>5.96&&z<6.45))}
 if(x<-47||x>47||z<-58||z>47)return false;
 
 const d=Math.hypot(x,z-DOME.z),inDoor=Math.abs(x)<2.26&&z<DOME.z&&z>8.6;
 if(!inDoor&&Math.abs(d-DOME.r)<.43)return false;
 if((x/5.65)**2+((z+44)/7.65)**2<1)return false;
 if(saunaDoorBlocked(x,z,r)||saunaBenchBlocked(x,z,r))return false;
 return !walls.some(b=>b.radius!==undefined?Math.hypot(x-b.cx,z-b.cz)<b.radius+r:x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r)
}
// Collision-checked, cancelable viewing paths, independent of manual navigation.
function getArtworkOrbitCandidate(){
 if(!started||!camera||dialog.open||liftTravel||seated||stairProgress!==null)return null;
 const p=camera.position;let best=null,bestDist=Infinity;
 for(const t of artworkOrbits){
  if(t.room!==room||t.level!==level)continue;
  const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz);
  if(d>t.near||d<.01)continue;
  if(t.kind==='wall'&&(Math.cos(Math.atan2(dx,dz)-t.rot)<.32||(Math.sin(yaw)*dx+Math.cos(yaw)*dz)/d<.15))continue;
  if(d<bestDist){best=t;bestDist=d}
 }
 return best;
}
function orbitPoint(t,angle,r){return {x:t.x+Math.sin(angle)*r,z:t.z+Math.cos(angle)*r}}
function orbitPathClear(x1,z1,x2,z2){
 const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,z2-z1)/.18));
 for(let i=1;i<=n;i++){const u=i/n;if(!walkable(x1+(x2-x1)*u,z1+(z2-z1)*u))return false}
 return true;
}
function planArtworkOrbit(t){
 const p=camera.position,dx=p.x-t.x,dz=p.z-t.z,initial=Math.atan2(dx,dz),d=Math.hypot(dx,dz);
 const radii=[Math.max(t.min,Math.min(t.max,d)),(t.min+t.max)/2,t.min,t.max];
 for(const radius of radii)for(const arc of t.kind==='round'?[Math.PI]:[t.arc,t.arc*.65,t.arc*.38]){
  const wall=t.kind==='wall',a=wall?t.rot+Math.max(-arc,Math.min(arc,angDiff(initial,t.rot))):initial;
  const first=orbitPoint(t,a,radius);if(!orbitPathClear(p.x,p.z,first.x,first.z))continue;
  let valid=true;const start=wall?t.rot-arc:a,span=wall?2*arc:Math.PI*2;
  let prev=orbitPoint(t,start,radius);if(!walkable(prev.x,prev.z))continue;
  for(let i=1;i<=48;i++){const q=orbitPoint(t,start+span*i/48,radius);if(!orbitPathClear(prev.x,prev.z,q.x,q.z)){valid=false;break}prev=q}
  if(valid)return {target:t,angle:a,radius,arc,phase:'approach',dir:1};
 }
 return null;
}
function stopArtworkOrbit(){artworkOrbit=null}
function startArtworkOrbit(){
 if(artworkOrbit){stopArtworkOrbit();updateArtworkOrbitUI();return}
 const t=getArtworkOrbitCandidate();if(!t)return;
 const plan=planArtworkOrbit(t);if(!plan){$('art-orbit').title='Move to a clearer position to orbit this artwork';return}
 clearMovement();artworkOrbit=plan;updateArtworkOrbitUI();
}
function advanceArtworkOrbit(dt){
 const o=artworkOrbit;if(!o)return;
 if(dialog.open||liftTravel||seated||stairProgress!==null||level!==o.target.level){stopArtworkOrbit();return}
 const p=camera.position,t=o.target;
 if(o.phase==='approach'){
  const q=orbitPoint(t,o.angle,o.radius),d=Math.hypot(q.x-p.x,q.z-p.z),u=d<.025?1:Math.min(1,dt*1.6/d),x=p.x+(q.x-p.x)*u,z=p.z+(q.z-p.z)*u;
  if(!orbitPathClear(p.x,p.z,x,z)||!tryWalk(x,z)){stopArtworkOrbit();return}
  if(u===1)o.phase='orbit';
 }else{
  let next=o.angle+dt*.27*o.dir;
  if(t.kind==='wall'){
   const lo=t.rot-o.arc,hi=t.rot+o.arc;
   if(next>hi){next=hi;o.dir=-1}else if(next<lo){next=lo;o.dir=1}
  }
  const q=orbitPoint(t,next,o.radius);
  if(!orbitPathClear(p.x,p.z,q.x,q.z)||!tryWalk(q.x,q.z)){stopArtworkOrbit();return}
  o.angle=next;
 }
 const dx=p.x-t.x,dz=p.z-t.z,aimYaw=Math.atan2(dx,dz),aimPitch=Math.atan2(t.y-p.y,Math.hypot(dx,dz)),blend=1-Math.exp(-dt*5);
 yaw+=angDiff(aimYaw,yaw)*blend;pitch+=(aimPitch-pitch)*blend;
}
function updateArtworkOrbitUI(){
 const b=$('art-orbit');if(!b)return;
 orbitCandidate=artworkOrbit?.target||getArtworkOrbitCandidate();
 b.hidden=!orbitCandidate;
 const active=!!artworkOrbit,label=active?'Stop orbit':orbitCandidate?.kind==='wall'?'View angles':'Orbit';
 const key=active+'|'+(orbitCandidate?.title||'')+'|'+label;
 if(key===orbitUIKey)return;orbitUIKey=key;
 b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Stop artwork orbit':label+' · '+(orbitCandidate?.title||'artwork'));b.title=b.getAttribute('aria-label');
 $('orbit-symbol').textContent=active?'■':'⟳';$('orbit-label').textContent=label;
}
function visibleInScene(o){for(let p=o;p;p=p.parent)if(!p.visible)return false;return true}
function pick(x,y){if(dialog.open||!renderer)return;const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.layers.mask=camera.layers.mask;ray.setFromCamera(new THREE.Vector2(x/rect.width*2-1,-y/rect.height*2+1),camera);const hit=ray.intersectObjects([...targets,...walls.map(w=>w.mesh).filter(Boolean)].filter(visibleInScene),false)[0];if(hit?.object.userData.wilfBio)showWilfBio();else if(hit?.object.userData.book)readBook(hit.object.userData.book);else if(hit?.object.userData.seat)sitAt(hit.object.userData.seat);else if(hit?.object.userData.item)inspect(hit.object.userData.item);else if(hit?.object.userData.product)openProduct(hit.object.userData.product);else if(hit?.object.userData.film)openFilm(hit.object.userData.film);else if(hit?.object.userData.shop)openShop(hit.object.userData.shop)}
function controls(){
 const canvas=renderer.domElement;
 $('art-orbit').onclick=startArtworkOrbit;
 $('time-slider').addEventListener('input',e=>{setFollowLocalTime(false);setTimeOfDay(Number(e.target.value)/60)});
 $('time-local').onclick=()=>setFollowLocalTime(!followLocalTime);
 $('theatre-lighting').addEventListener('change',e=>{theatreMode=['house','show','blackout'].includes(e.target.value)?e.target.value:'house';updateTheatreLighting()});
 $('sauna-lighting').addEventListener('change',e=>{saunaMood=['blue','green','amber'].includes(e.target.value)?e.target.value:'blue'});
 $('water-sound').onclick=()=>{soundEnabled=!soundEnabled;initPondAudio();unlockAmbience();$('water-sound').textContent=soundEnabled?'Sound on':'Sound off';$('water-sound').setAttribute('aria-pressed',String(soundEnabled))};
 $('dome-load').onclick=()=>$('dome-file').click();
 const unlock=()=>{initPondAudio();if(pondCtx?.state==='suspended')pondCtx.resume().catch(()=>{});unlockAmbience()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){updateAmbience(0);if(pondGain&&pondCtx)pondGain.gain.setTargetAtTime(0,pondCtx.currentTime,.1)}});
 window.addEventListener('pointerdown',unlock,{passive:true});window.addEventListener('keydown',unlock,{passive:true});
 $('building-light-slider').addEventListener('input',e=>setBuildingDimmer(e.target.value));
 $('fov-slider').addEventListener('input',e=>{camera.fov=Number(e.target.value);camera.updateProjectionMatrix();$('fov-value').textContent=camera.fov+'°'});$('sit-control').onclick=()=>seated?standUp():sitAt(nearestSeat());

 const view=$('view');
 view.addEventListener('contextmenu',e=>{e.preventDefault();clearTouchMovement()});
 canvas.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 canvas.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 canvas.addEventListener('dragstart',e=>e.preventDefault());
 canvas.addEventListener('touchcancel',clearTouchMovement,{passive:true});
 canvas.addEventListener('touchend',e=>{if(!e.touches.length)clearTouchMovement()},{passive:true});
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.pointerType==='mouse')return;if(sceneGesture){if(e.pointerType!=='mouse')cancelSceneGesture();return}
  closeMobileMenus();if(dialog.open)return;stopArtworkOrbit();
  try{canvas.setPointerCapture(e.pointerId)}catch{}
  const touch=e.pointerType==='touch'||e.pointerType==='pen';if(touch&&e.cancelable)e.preventDefault();const g={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false,walking:false,touch};sceneGesture=g;
  if(touch){holdTimer=setTimeout(()=>{holdTimer=null;if(sceneGesture!==g||g.moved||document.hidden||dialog.open||liftTravel||seated)return;g.walking=true;touchMoves.set(g.id,'w')},260)}
 });
 canvas.addEventListener('pointermove',e=>{
  const g=sceneGesture;if(!g||g.id!==e.pointerId)return;
  if(e.pointerType==='mouse'&&e.buttons===0){cancelSceneGesture();return}
  if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>(g.touch?9:5)){g.moved=true;if(holdTimer!==null){clearTimeout(holdTimer);holdTimer=null}}
  if(g.moved){const sensitivity=4.014/Math.max(500,canvas.clientWidth);yaw-=(e.clientX-g.lastX)*sensitivity;pitch=Math.max(-1.52,Math.min(1.52,pitch-(e.clientY-g.lastY)*sensitivity))}
  g.lastX=e.clientX;g.lastY=e.clientY;
 });
 canvas.addEventListener('pointerup',e=>{const g=sceneGesture;if(!g||g.id!==e.pointerId)return;const tap=!g.moved&&!g.walking;cancelSceneGesture();if(tap){const r=canvas.getBoundingClientRect();pick(e.clientX-r.left,e.clientY-r.top)}});
 for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>{if(sceneGesture?.id===e.pointerId)cancelSceneGesture()});

}
const quality='standard';
function resize(){if(!renderer)return;const w=window.innerWidth,h=window.innerHeight;resolutionBase=Math.min(window.devicePixelRatio||1,mobileRecovery ? 3 : 1.15,Math.sqrt((mobileRecovery ? 3500000 : 2100000)/(w*h)));renderer.setPixelRatio(resolutionBase*resolutionScale);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
let last=0;
function frame(now){requestAnimationFrame(frame);if(!started||document.hidden){last=now;return}const ms=now-(last||now),dt=Math.min(.05,ms/1000);last=now;adaptResolution(now,ms);updateLocalClock(now);
 if(artworkOrbit)advanceArtworkOrbit(dt);
 else if(!dialog.open&&!liftTravel&&!seated){const forward=Number(moving('w'))-Number(moving('s')),strafe=Number(moving('d'))-Number(moving('a'));if(forward||strafe){const v=dt*3.35/Math.max(1,Math.hypot(forward,strafe)),dx=(-Math.sin(yaw)*forward+Math.cos(yaw)*strafe)*v,dz=(-Math.cos(yaw)*forward-Math.sin(yaw)*strafe)*v;const p=camera.position;tryWalk(p.x+dx,p.z);tryWalk(p.x,p.z+dz)}}
 camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);
 updateLift(now);const theatreOnly=syncTheatre();const p=camera.position;setRoom(liftTravel?'lift':level===-1?'theatre':stairProgress!==null?'stairs':level===2?(ellipse(p.x,p.z,9.8,8.75)>1?'terrace':'library'):level?'upper':isSaunaArea(p.x,p.z)?'sauna':!groundBuilding(p.x,p.z)?'garden':p.z>9?'cinema':p.x>10?'shop':p.x<-10?'west':p.z<-9?'north':'atrium');updateSlidingDoors(dt);updateSunleaf(dt);updateSeatUI();updateArtworkOrbitUI();updateGalleryMusic(dt);updateAmbience(dt);if(!theatreOnly){updateGarden(now);updateOutlooks()}updateDome(dt,now);updatePondAudio();updateScopedVisibility(now);updateLightVisibility();const domeDoor=slidingDoors[0],projectionOnly=level===0&&domeInside&&p.z>15.2&&domeDoor&&!domeDoor.want&&domeDoor.open<.02;camera.layers.set(theatreOnly?3:projectionOnly?2:0);if(!dialog.open){if(theatreOnly){const bg=scene.background;scene.background=theatreBackdrop;try{renderer.render(scene,camera)}finally{scene.background=bg}}else{if(sculptureGlassReflection&&!mobileRecovery)sculptureGlassReflection.update(now,camera);renderer.render(scene,camera)}if(!projectionOnly)updateProjected()}
}
async function start(){
 try{
  try{THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js')}catch{THREE=await import('https://unpkg.com/three@0.160.1/build/three.module.js')}
  renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;renderer.shadowMap.enabled=!mobileRecovery;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  scene=new THREE.Scene();scene.background=new THREE.Color(0xc9dce7);scene.fog=new THREE.Fog(0x65746a,38,112);camera=new THREE.PerspectiveCamera(Number($('fov-slider').value)||90,innerWidth/innerHeight,.10,310);THREE.Cache.enabled=true;
  const loading=$('loading'),status=$('load-status'),bar=document.createElement('progress');bar.max=100;bar.value=0;bar.setAttribute('aria-label','Gallery asset loading');bar.style.cssText='display:block;width:min(260px,65vw);height:6px;margin:18px auto;accent-color:#c5b99c';status.after(bar);status.textContent='Preparing Elsewhere…';
  const manager=new THREE.LoadingManager();let failures=0,settled=false,resolveAssets;const assets=new Promise(resolve=>{resolveAssets=resolve});manager.onProgress=(url,loaded,total)=>{bar.value=Math.min(95,Math.floor(loaded/Math.max(1,total)*95));status.textContent='Loading gallery · '+Math.floor(bar.value)+'%'};manager.onError=()=>{failures++};manager.onLoad=()=>{settled=true;resolveAssets()};
  textureLoader=new THREE.TextureLoader(manager);$('view').append(renderer.domElement);
  await getProducts();manager.itemStart('gallery-construction');build();architecturalEnvironment();if(mobileRecovery){scene.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!m||(!m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial))continue;if(m.isMeshPhysicalMaterial){m.clearcoat=0;m.transmission=0;}m.needsUpdate=true;}})}await Promise.resolve();manager.itemEnd('gallery-construction');
  if(!settled)await assets;
  status.textContent='Preparing the gallery…';bar.value=97;resize();window.addEventListener('resize',resize);goRoom('atrium');controls();await new Promise(resolve=>requestAnimationFrame(resolve));renderer.compile(scene,camera);renderer.render(scene,camera);bar.value=100;status.textContent=failures?'Gallery ready · some images unavailable':'Gallery ready · 100%';await new Promise(resolve=>setTimeout(resolve,failures?1200:250));started=true;loading.hidden=true;requestAnimationFrame(frame);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();started=false;try{getAudioBridge()?.setGain(gallerySession,1)}catch{};$('load-status').textContent='3D graphics are unavailable on this device.';$('loading').hidden=false});
 }catch(e){console.warn('Elsewhere gallery:',e);$('load-status').textContent='3D graphics could not start. You can still browse the exhibition and shop.'}
}
start();


