import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,innerWidth/innerHeight,.08,130),renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=T.SRGBColorSpace;document.body.append(renderer.domElement);
const mat=(c)=>new T.MeshStandardMaterial({color:c,roughness:.88}),grass=mat(0x65834b),wood=mat(0x795034),stone=mat(0x777d70),leaf=mat(0x426b36);
function mesh(g,m,x,y,z,parent=scene){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
const box=(w,h,d,x,y,z,m)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
const h=(x,z)=>Math.max(0,Math.min(3.4,(z+12)*.115))+.18*Math.sin(x*.32)*Math.sin(z*.25)*Math.min(1,Math.max(0,(z+12)/4));
const ground=new T.PlaneGeometry(64,58,100,100);ground.rotateX(-Math.PI/2);const p=ground.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,h(p.getX(i),p.getZ(i)));ground.computeVertexNormals();mesh(ground,grass,0,0,0);
const waterMat=new T.MeshStandardMaterial({color:0x588f8d,roughness:.23,metalness:.25,transparent:true,opacity:.91});
const water=mesh(new T.PlaneGeometry(64,4,100,12),waterMat,0,.07,-14);water.rotation.x=-Math.PI/2;
let seed=82;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
for(let i=0;i<100;i++){const x=(rand()-.5)*60,z=-12+rand()*.65;const o=mesh(new T.DodecahedronGeometry(.2+rand()*.45,0),stone,x,h(x,z),z);o.scale.set(1.5,.65,1)}
for(const x of [-2,2])for(const z of [20,24])box(.19,2.8,.19,x,h(x,z)+1.4,z,wood);
for(const x of [-2,2])box(.2,.22,4.6,x,h(x,22)+2.65,22,wood);
for(let z=20;z<=24;z+=.45)box(4.6,.15,.13,0,h(0,22)+2.8,z,wood);
for(const x of [-1.5,1.5])box(.16,.55,.5,x,h(x,-8)+.28,-8,wood);box(3.5,.14,.65,0,h(0,-8)+.58,-8,wood);
const trees=[];for(let i=0;i<65;i++){const x=(rand()-.5)*58,z=(rand()-.5)*50;if(Math.abs(x)<5&&z>-12||z>-17&&z<-11)continue;const y=h(x,z),t=2+rand()*4;mesh(new T.CylinderGeometry(.13,.25,t,7),wood,x,y+t/2,z);const crown=mesh(new T.IcosahedronGeometry(1.3+rand(),1),leaf,x,y+t,z);crown.scale.y=1.4;trees.push(crown)}
const cap=mat(0xb65a39),stem=mat(0xe4d5b5),flower=mat(0xd9bdde);
for(let i=0;i<110;i++){const x=(rand()-.5)*40,z=-11+rand()*34;if(Math.abs(x)<2)continue;const y=h(x,z);if(i%3===0){mesh(new T.CylinderGeometry(.035,.05,.22,6),stem,x,y+.11,z);const m=mesh(new T.SphereGeometry(.15,10,6,0,Math.PI*2,0,Math.PI/2),cap,x,y+.22,z)}else{mesh(new T.IcosahedronGeometry(.09,0),flower,x,y+.17,z)}}
const butterflies=[];for(let i=0;i<14;i++){const g=new T.Group();scene.add(g);const m=new T.MeshBasicMaterial({color:[0xffd76b,0xe6a8ff,0xa8ddff][i%3],side:T.DoubleSide});const l=mesh(new T.CircleGeometry(.10,8),m,-.08,0,0,g),r=mesh(new T.CircleGeometry(.10,8),m,.08,0,0,g);butterflies.push({g,l,r,x:(rand()-.5)*20,z:-9+rand()*25,p:rand()*6.28})}
const hemi=new T.HemisphereLight(0xdcecff,0x596745,1.5),sun=new T.DirectionalLight(0xffe6c3,2);scene.add(hemi,sun);sun.position.set(-15,25,10);
let yaw=0,pitch=0,x=0,z=23,seated=false;const keys=new Set();let drag=null;
addEventListener('keydown',e=>keys.add(e.key.toLowerCase()));addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
renderer.domElement.onpointerdown=e=>{drag=[e.clientX,e.clientY];renderer.domElement.setPointerCapture(e.pointerId)};renderer.domElement.onpointermove=e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.004;pitch=Math.max(-1.3,Math.min(1.3,pitch-(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY]};renderer.domElement.onpointerup=renderer.domElement.onpointercancel=()=>drag=null;
for(const [id,key] of [['forward','w'],['back','s']]){const b=document.getElementById(id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(key)};b.onpointerup=b.onpointercancel=()=>keys.delete(key)}
document.getElementById('sit').onclick=()=>{seated=!seated;if(seated){x=0;z=-7.8;yaw=0;pitch=-.12}document.getElementById('sit').textContent=seated?'Stand up':'Sit by the stream'};
let audio,gain;document.getElementById('sound').onclick=async()=>{if(!audio){audio=new AudioContext();const b=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=.96*v+.04*(Math.random()*2-1);d[i]=v}const n=audio.createBufferSource();n.buffer=b;n.loop=true;const f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=1700;gain=audio.createGain();n.connect(f).connect(gain).connect(audio.destination);n.start();await audio.resume()}else if(audio.state==='running')await audio.suspend();else await audio.resume();document.getElementById('sound').textContent=audio.state==='running'?'Mute stream':'Stream sound'};
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
let last=performance.now();function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;const t=now*.001;
const date=new Date(),hour=date.getHours()+date.getMinutes()/60,day=Math.max(0,Math.sin((hour-6)/12*Math.PI));hemi.intensity=.22+day*1.35;sun.intensity=day*2;scene.background=new T.Color(0x101b32).lerp(new T.Color(0xb4d0d5),day);scene.fog=new T.FogExp2(scene.background,.018);
if(!seated){const f=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0),s=(keys.has('d')?1:0)-(keys.has('a')?1:0);x=T.MathUtils.clamp(x+(-Math.sin(yaw)*f+Math.cos(yaw)*s)*dt*2.7,-28,28);z=T.MathUtils.clamp(z+(-Math.cos(yaw)*f-Math.sin(yaw)*s)*dt*2.7,-11.2,26)}
camera.position.set(x,h(x,z)+(seated?1.15:1.68),z);camera.rotation.set(pitch,yaw,0,'YXZ');
const wp=water.geometry.attributes.position;for(let i=0;i<wp.count;i++)wp.setZ(i,.025*Math.sin(wp.getX(i)*3+t*2+wp.getY(i)*4));wp.needsUpdate=true;water.geometry.computeVertexNormals();
for(const b of butterflies){b.g.visible=day>.15;b.g.position.set(b.x+Math.sin(t*.5+b.p)*1.5,h(b.x,b.z)+1+Math.sin(t+b.p)*.35,b.z+Math.cos(t*.4+b.p));b.l.rotation.y=Math.sin(t*16+b.p)*.9;b.r.rotation.y=-b.l.rotation.y}
if(gain)gain.gain.setTargetAtTime(.035+.22/(1+Math.abs(z+12)*.22),audio.currentTime,.3);renderer.render(scene,camera)}requestAnimationFrame(frame);
