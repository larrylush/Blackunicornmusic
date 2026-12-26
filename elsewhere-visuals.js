/* Elsewhere: original procedural visual worlds. WebGL 1, no dependencies.
   Five worlds share a continuous camera clock; Wilf’s original artwork forms recursively nested portals. */
(() => {
  'use strict';
  const vertex = `
    attribute vec2 aPosition;
    void main(){gl_Position=vec4(aPosition,0.0,1.0);}
  `;
  const fragment = `
#ifdef GL_ES
precision highp float;
#endif
uniform vec2 uResolution;
uniform float uTime;
uniform float uSeed;
uniform float uFade;
uniform int uMode;
uniform sampler2D uArtwork;
uniform float uArtReady;
const float PI=3.14159265359;
const float TAU=6.28318530718;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float s=0.0,a=.5;mat2 m=mat2(.8,.6,-.6,.8);
 for(int i=0;i<4;i++){s+=a*noise(p);p=m*p*2.03+vec2(1.7,-2.1);a*=.5;}
 return s;
}
vec3 sky(vec3 d,float t){
 float h=max(d.y,0.);
 vec3 horizon=mix(vec3(.30,.46,.54),vec3(.50,.40,.39),.5+.5*sin(uSeed*.93));
 vec3 c=mix(horizon,vec3(.018,.035,.092),smoothstep(-.05,.86,h));
 float n=fbm(d.xz*4.8/(max(d.y,.08)+.48)+vec2(.007*t,.041*uSeed));
 float cloud=smoothstep(.46,.69,n)*smoothstep(.0,.11,h)*(1.-smoothstep(.55,.9,h));
 c=mix(c,vec3(.58,.54,.56),cloud*.28);
 vec3 sunDir=normalize(vec3(-.25,.25,1.));
 float sun=max(dot(d,sunDir),0.);
 c+=vec3(.26,.17,.13)*pow(sun,18.);
 float moon=smoothstep(.9972,.9982,dot(d,normalize(vec3(.32,.33,1.))));
 c=mix(c,vec3(.82,.83,.76),moon*.94);
 // A distant smaller moon, softly veiled with haze.
 c+=vec3(.25,.33,.41)*smoothstep(.9991,.99945,dot(d,normalize(vec3(-.47,.45,1.))));
 return c;
}
float riverCenter(float z){return 1.7*sin(z*.032)+.65*sin(z*.072);}
float terrain(vec2 p){
 float side=abs(p.x-riverCenter(p.y));
 float bank=smoothstep(2.0,9.0,side);
 float mountains=1.5+10.5*(1.-exp(-side*side*.006));
 float ridge=1.-abs(2.*noise(p*.065+uSeed*.12)-1.);
 float detail=noise(p*.25)*.95+noise(p*.83)*.22;
 return mix(-.72,mountains*(.37+.65*ridge)+detail-1.1,bank);
}
vec3 land(vec2 uv,float t){
 float z=t*.18;
 vec3 ro=vec3(riverCenter(z)+.28*sin(t*.014),2.1+.23*sin(t*.026),z);
 vec3 forward=normalize(vec3((riverCenter(z+9.)-ro.x)*.045,-.045+.018*sin(t*.019),1.));
 vec3 right=normalize(cross(vec3(0.,1.,0.),forward));
 vec3 up=cross(forward,right);
 vec3 rd=normalize(forward*1.52+right*uv.x+up*uv.y);
 vec3 c=sky(rd,t);
 float dist=0.45,hit=0.;
 // Height-field intersection, adaptive steps, plus a real water plane.
 float wt=rd.y<-.001?(-ro.y/rd.y):1e5;
 for(int i=0;i<62;i++){
   vec3 p=ro+rd*dist;
   float h=p.y-terrain(p.xz);
   if(h<.055){hit=1.;break;}
   if(dist>100.||dist>wt)break;
   dist+=clamp(h*.36,.16,3.8);
 }
 if(hit>.5&&dist<wt&&dist<100.){
   vec3 p=ro+rd*dist;
   float e=.12;
   float h=terrain(p.xz);
   vec3 normal=normalize(vec3(h-terrain(p.xz+vec2(e,0.)),e,h-terrain(p.xz+vec2(0.,e))));
   float light=max(dot(normal,normalize(vec3(-.7,.6,.35))),0.);
   float strata=.5+.5*sin(p.y*2.7+noise(p.xz*.19)*3.);
   vec3 rock=mix(vec3(.065,.13,.18),vec3(.24,.31,.32),light*.83);
   rock+=vec3(.035,.023,.02)*strata;
   rock=mix(rock,vec3(.50,.55,.57),smoothstep(8.7,11.0,p.y)*.65);
   float fog=1.-exp(-dist*.026);
   c=mix(rock,sky(normalize(vec3(rd.x,.02,rd.z)),t),fog);
   // Three-dimensional low valley mist. Noise is sampled at world positions.
   float mist=exp(-max(0.,p.y-.5)*.23)*smoothstep(.22,.72,fbm(p.xz*.11+vec2(t*.012,0.)))*(.2+.55*fog);
   c=mix(c,vec3(.38,.47,.52),mist);
 }else if(wt<100.){
   vec3 p=ro+rd*wt;
   float r1=sin(p.z*3.1+p.x*.7-t*.15)*.008;
   float r2=sin(p.z*1.9-p.x*1.7+t*.18)*.012;
   float r3=sin(p.z*5.7+p.x*2.3+t*.21)*.004;
   vec3 n=normalize(vec3(r2+r3,1.,r1));
   vec3 reflected=reflect(rd,n);
   float fresnel=pow(1.-clamp(-dot(rd,n),0.,1.),4.);
   vec3 deep=vec3(.035,.11,.14);
   vec3 ref=sky(reflected,t);
   float glint=pow(max(dot(reflected,normalize(vec3(-.25,.25,1.))),0.),38.);
   c=mix(deep,ref,.35+.60*fresnel)+vec3(.12,.085,.045)*glint;
   float haze=1.-exp(-wt*.023);
   c=mix(c,sky(normalize(vec3(rd.x,.0,rd.z)),t),haze*.84);
 }
 // Moving suspended fog wisps, placed at several world depths instead of a screen overlay.
 for(int i=0;i<4;i++){
   float d=8.+float(i)*12.;
   if(d<min(dist,wt)||hit<.5){
     vec3 q=ro+rd*d;
     float f=exp(-pow((q.y-.72)/1.15,2.))*smoothstep(.40,.73,fbm(q.xz*.19+vec2(t*.013,float(i)*2.1)));
     c=mix(c,vec3(.41,.52,.57),f*.115);
   }
 }
 return c;
}
// An endless architectural nave: true repeated 3-D ribs, floor, walls and openings.
vec2 chamber(vec3 p){
 float qz=mod(p.z+2.6,5.2)-2.6;
 float archRadius=length(vec2(p.x,max(p.y-.34,0.)));
 float rib=max(abs(archRadius-3.10)-.15,abs(qz)-.19);
 float floorD=p.y+1.65;
 float ceili=3.75-archRadius;
 float wall=3.75-abs(p.x);
 // Open alcoves carved into the wall, repeated in perspective.
 float opening=max(abs(qz)-1.77,abs(p.y-.28)-1.43);
 wall=max(wall,-opening);
 float shell=min(ceili,wall);
 float d=floorD;float id=1.;
 if(rib<d){d=rib;id=2.;}
 if(shell<d){d=shell;id=3.;}
 // Repeating inner pilasters.
 float post=max(abs(abs(p.x)-2.94)-.21,abs(qz)-.31);
 if(post<d){d=post;id=2.;}
 return vec2(d,id);
}
vec3 interior(vec2 uv,float t){
 float z=t*.22;
 vec3 ro=vec3(.38*sin(t*.020),-.12+.11*sin(t*.029),z);
 vec3 fw=normalize(vec3(.028*sin(t*.025),.045+.018*sin(t*.017),1.));
 vec3 rt=normalize(cross(vec3(0.,1.,0.),fw)),up=cross(fw,rt);
 vec3 rd=normalize(fw*1.48+rt*uv.x+up*uv.y);
 float d=.03,id=0.;
 for(int i=0;i<67;i++){
   vec2 h=chamber(ro+rd*d);
   if(h.x<.012){id=h.y;break;}
   d+=clamp(h.x*.74,.024,2.3);
   if(d>75.)break;
 }
 vec3 farCol=mix(vec3(.085,.20,.27),vec3(.24,.14,.26),.5+.5*sin(uSeed*.88));
 vec3 c=farCol;
 if(id>0.){
   vec3 p=ro+rd*d;
   float e=.018,h=chamber(p).x;
   vec3 n=normalize(vec3(chamber(p+vec3(e,0.,0.)).x-h,chamber(p+vec3(0.,e,0.)).x-h,chamber(p+vec3(0.,0.,e)).x-h)+.0001);
   float qz=mod(p.z+2.6,5.2)-2.6;
   float pulse=.55+.45*sin(floor((p.z+2.6)/5.2)*.79+uSeed*.6);
   vec3 warm=vec3(.62,.39,.19),cool=vec3(.18,.37,.52);
   float diffuse=.20+.38*max(dot(n,normalize(vec3(-.4,.8,-.4))),0.);
   float glow=exp(-abs(qz)*.8)*(.44+.26*pulse);
   if(id<1.5){
     vec2 grid=abs(fract(p.xz*vec2(.69,.47)+.5)-.5);
     float seam=smoothstep(.465,.495,max(grid.x,grid.y));
     float tile=noise(floor(p.xz*vec2(.69,.47)))*.07;
     c=vec3(.055,.105,.15)+tile+vec3(.12,.19,.23)*glow;
     c*=1.-seam*.38;
     // Floor inlays and soft reflected lanterns reinforce travel and perspective.
     float inlay=exp(-abs(abs(p.x)-2.22)*24.)+exp(-abs(abs(p.x)-.16)*32.);
     c+=warm*inlay*(.16+.22*glow);
     c+=vec3(.2,.15,.075)*exp(-abs(qz)*2.4)*exp(-abs(abs(p.x)-2.7)*1.5);
   }else if(id<2.5){
     c=mix(vec3(.07,.105,.15),vec3(.28,.29,.28),diffuse);
     c+=mix(cool,warm,pulse)*(.40+.23*glow);
     float rad=length(vec2(p.x,max(p.y-.34,0.)));
     float strip=exp(-abs(rad-2.96)*38.)*exp(-abs(qz)*3.);
     c+=vec3(.45,.37,.22)*strip;
   }else{
     float band=.5+.5*sin(p.y*3.1+p.z*.16);
     c=vec3(.08,.14,.18)*(.6+diffuse)+cool*.19*glow;
     c+=vec3(.06,.045,.02)*band;
   }
   c=mix(c,farCol,1.-exp(-d*.035));
 }
 // Soft, distant skylight at the vanishing point (not a fast pulse).
 float v=exp(-dot(uv-vec2(0.,.04),uv-vec2(0.,.04))*8.);
 c+=farCol*v*.36;
 return c;
}
// Deep, semi-transparent organic portals sampled at actual 3-D planes.
// Far-to-near compositing gives occlusion and independent parallax.
vec3 ribbons(vec2 uv,float t){
 vec3 c=mix(vec3(.025,.038,.085),vec3(.092,.077,.155),exp(-dot(uv,uv)*1.5));
 float travel=t*.19,spacing=2.25;
 float first=spacing-mod(travel,spacing);
 vec2 eye=vec2(.22*sin(t*.023),.18*cos(t*.019));
 for(int i=0;i<23;i++){
   float k=float(22-i);
   float d=first+k*spacing;
   float z=travel+d;
   vec2 p=eye+uv*d*.66;
   vec2 bend=vec2(.70*sin(z*.077+uSeed),.52*cos(z*.062+uSeed*.4));
   p=rot(.018*z+sin(z*.093)*.29)*(p-bend);
   float r=length(p),a=atan(p.y,p.x);
   float radius=2.8+.31*sin(z*.19+uSeed)+.28*cos(3.*a+z*.10)+.17*sin(5.*a-z*.085);
   float edge=abs(r-radius);
   float filament=exp(-edge*edge*42.);
   float sheet=exp(-edge*edge*1.5);
   float twist=sin(5.*a+z*.17+uSeed);
   float second=exp(-pow((r-1.55-.31*sin(4.*a-z*.12))*2.2,2.));
   float shadow=exp(-pow((r-radius+.26)*4.,2.));
   vec3 hue=mix(vec3(.19,.62,.65),vec3(.54,.28,.64),.5+.5*sin(a*2.+z*.18+uSeed*.8));
   hue=mix(hue,vec3(.79,.57,.30),.22+.22*sin(z*.08+uSeed));
   float fog=exp(-d*.048)*smoothstep(.12,1.55,d);
   float opacity=clamp((sheet*.16+shadow*.09+second*.12)*fog,0.,.55);
   c=mix(c,hue*.34,opacity);
   c+=hue*(filament*.35+sheet*.035+second*.060)*fog*(.74+.26*twist);
 }
 float halo=exp(-dot(uv,uv)*4.);
 c+=vec3(.09,.15,.20)*halo;
 return c;
}
// Log-polar self-similarity: continuous unbounded zoom phase, no finite zoom image or reset.
vec3 infiniteZoom(vec2 uv,float t){
 vec2 p=rot(t*.009+uSeed*.13)*uv;
 p+=vec2(.035*sin(t*.021),.028*cos(t*.019));
 float r=max(length(p),.00027),a=atan(p.y,p.x);
 float s=log(r)*3.1-t*.23; // constant s follows an exponentially increasing radius.
 float phase=s*TAU;
 float angle=a*8.;
 float flower=cos(angle+sin(phase)*.72);
 float petal=cos(phase+1.20*flower);
 float fine=sin(phase*2.0+.9*cos(angle*2.0+sin(phase)));
 float braid=sin(phase+angle*.5);
 float shell=pow(.5+.5*petal,10.);
 float lace=pow(.5+.5*fine,12.)*.65;
 float fil=exp(-pow((petal-.19)*7.,2.));
 float vault=pow(.5+.5*cos(angle+phase*.0),3.);
 float glass=.5+.5*cos(phase-.65*sin(angle));
 vec3 ink=vec3(.019,.028,.075),teal=vec3(.13,.51,.56),violet=vec3(.41,.19,.55),amber=vec3(.74,.49,.25);
 float pigment=.5+.5*sin(phase+angle*.25+uSeed*.7);
 vec3 hue=mix(teal,violet,pigment);
 hue=mix(hue,amber,.22+.22*sin(phase*2.+uSeed));
 vec3 c=mix(ink,hue*.38,glass*.9);
 c+=hue*shell*.58;
 c+=mix(teal,amber,.5+.5*braid)*lace*.30;
 c+=vec3(.52,.63,.66)*fil*.14;
 c*=.77+.23*vault;
 // Additional nested, smaller repeating motifs provide apparent fractal detail.
 float miniature=pow(.5+.5*cos(phase*4.+cos(angle*3.)*1.4),18.)*pow(.5+.5*sin(angle*2.+phase*2.),5.);
 c+=hue*miniature*.22;
 float centre=1.-smoothstep(.0,.065,r);
 c=mix(c,vec3(.07,.13,.19),centre*.78);
 return c;
}
// Each nested level samples a different original Wilf painting from the atlas.
vec3 artLevel(vec2 uv,float layer,float t){
 float tile=mod(layer+uSeed,8.);
 vec2 cell=vec2(mod(tile,4.),floor(tile/4.));
 // Rotate the planes independently, with soft organic perspective distortion.
 vec2 p=rot(.29*sin(layer*1.71)+.035*t)*uv;
 p+=.045*sin(p.yx*3.1+vec2(layer*.6,t*.035));
 vec2 local=clamp(.5+p*.318,vec2(.004),vec2(.996));
 // Image atlas uses top-to-bottom rows (WebGL canvas upload is not flipped).
 local.y=1.-local.y;
 vec3 c=texture2D(uArtwork,(cell+local)/vec2(4.,2.)).rgb;
 return c;
}
vec3 wilfZoom(vec2 uv,float t){
 if(uArtReady<.5)return infiniteZoom(uv,t);
 vec2 p=uv;
 p.x+=.10*sin(t*.022);p.y+=.08*cos(t*.027);
 p=rot(.035*sin(t*.031))*p;
 float r=max(length(p),.000025);
 float travel=t*.092;
 float layer=ceil(log(r)/log(3.)-travel);
 float scale=pow(3.,layer+travel);
 vec2 plane=p/scale;
 float depth=length(plane);
 vec3 outside=artLevel(plane,layer,t);
 vec3 inside=artLevel(plane*3.,layer-1.,t);
 // Overlap adjacent artwork planes; the same painting is shared across the level
 // handoff, so zooming remains continuous indefinitely without a reset.
 float blend=smoothstep(.334,.49,depth);
 vec3 c=mix(inside,outside,blend);
 float rim=exp(-pow((depth-.405)*24.,2.));
 c*=.81+.19*smoothstep(.34,.72,depth);
 c+=vec3(.11,.075,.038)*rim;
 float centre=1.-smoothstep(.0,.018,r);
 c=mix(c,vec3(.09,.08,.075),centre*.78);
 return c*1.02;
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uResolution)/uResolution.y*2.;
 // A very slow, continuous clock drives camera progression independently of audio.
 vec3 c;
 if(uMode==0)c=land(uv,uTime);
 else if(uMode==1)c=interior(uv,uTime);
 else if(uMode==2)c=ribbons(uv,uTime);
 else if(uMode==3)c=infiniteZoom(uv,uTime);
 else c=wilfZoom(uv,uTime);
 float vignette=1.-.26*smoothstep(.30,1.9,length(uv*vec2(.76,1.)));
 c=max(vec3(0.),c)*vignette;
 // Soft filmic response. No strobing, sudden flashes or harsh white.
 c=1.-exp(-c*1.32);
 c=pow(c,vec3(.84));
 c=mix(vec3(.018,.032,.054),c,uFade);
 gl_FragColor=vec4(c,1.);
}
`;
  class Renderer {
    constructor(canvas, callbacks={}) {
      this.canvas=canvas; this.onLost=callbacks.onLost||(()=>{}); this.onReady=callbacks.onReady||(()=>{}); this.onArtwork=callbacks.onArtwork||(()=>{});
      this.mode=0; this.seed=0; this.time=0; this.speed=.5; this.artReady=false; this.artLoading=false; this.artFailed=false; this.paused=false;
      this.maxFPS=24; this.pixelBudget=540000; this.scale=1; this.lastDraw=0; this.lastFrame=0;
      this.frameAverage=0;this.samples=0;this.raf=0;this.visible=true;this.alive=false;this.fade=1;this.transition=null;
      this.loop=this.loop.bind(this);
      this.resize=this.resize.bind(this);
      this.visibility=this.visibility.bind(this);
      this.canvas.addEventListener('webglcontextlost',event=>{
        event.preventDefault();this.alive=false;cancelAnimationFrame(this.raf);this.raf=0;this.onLost('Graphics context unavailable');
      });
      this.canvas.addEventListener('webglcontextrestored',()=>{
        try{this.init();this.draw();this.onReady();this.start()}catch(e){this.onLost(e.message)}
      });
    }
    compile(type,src){
      const gl=this.gl,shader=gl.createShader(type);
      gl.shaderSource(shader,src);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw Error(msg)}
      return shader;
    }
    init(){
      const gl=this.canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,premultipliedAlpha:false,powerPreference:'low-power'});
      if(!gl)throw Error('WebGL unavailable');
      this.gl=gl;
      const v=this.compile(gl.VERTEX_SHADER,vertex),f=this.compile(gl.FRAGMENT_SHADER,fragment);
      const program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);
      gl.deleteShader(v);gl.deleteShader(f);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
      this.program=program;gl.useProgram(program);
      this.uniforms={};
      for(const name of ['uResolution','uTime','uMode','uSeed','uFade','uArtwork','uArtReady'])this.uniforms[name]=gl.getUniformLocation(program,name);
      const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const pos=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      this.artTexture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.artTexture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      this.artReady=false;this.artFailed=false;
      this.alive=true;this.resize();if(this.atlas)this.uploadArtwork();else this.loadArtwork();
      if(!this.observer){
        if('ResizeObserver' in window){this.observer=new ResizeObserver(this.resize);this.observer.observe(this.canvas)}
        else{window.addEventListener('resize',this.resize);this.observer=true}
        document.addEventListener('visibilitychange',this.visibility);
        if('IntersectionObserver' in window){
          this.io=new IntersectionObserver(entries=>{
            this.visible=entries[0].isIntersecting;
            if(this.visible){this.lastFrame=0;this.start()}else{cancelAnimationFrame(this.raf);this.raf=0}
          },{threshold:0});
          this.io.observe(this.canvas);
        }
      }
      return true;
    }
    loadArtwork(){
      if(this.artLoading||this.artReady)return;
      this.artLoading=true;
      const paths=Array.from({length:8},(_,i)=>'sonic-deck-mobile-assets/wilf-0'+(i+1)+'.webp');
      Promise.all(paths.map(src=>new Promise((resolve,reject)=>{
        const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;
      }))).then(images=>{
        const tile=512,atlas=document.createElement('canvas');atlas.width=tile*4;atlas.height=tile*2;
        const ctx=atlas.getContext('2d',{alpha:false});
        images.forEach((img,i)=>{
          const size=Math.min(img.naturalWidth,img.naturalHeight)*.87;
          const sx=(img.naturalWidth-size)/2,sy=(img.naturalHeight-size)/2;
          ctx.drawImage(img,sx,sy,size,size,(i%4)*tile,Math.floor(i/4)*tile,tile,tile);
        });
        this.atlas=atlas;this.artLoading=false;if(this.alive)this.uploadArtwork();
      }).catch(()=>{this.artLoading=false;this.artFailed=true;this.onArtwork(false)});
    }
    uploadArtwork(){
      const gl=this.gl;
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.artTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,this.atlas);
      this.artReady=gl.getError()===gl.NO_ERROR;this.artFailed=!this.artReady;
      this.onArtwork(this.artReady);if(this.paused)this.draw();
    }
    resize(){
      if(!this.alive)return;
      const rect=this.canvas.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      const mobile=rect.width<750,budget=Math.min(this.pixelBudget,mobile?300000:this.pixelBudget)*this.scale*this.scale;
      const ratio=Math.min(1.0,Math.sqrt(budget/(rect.width*rect.height)));
      const w=Math.max(2,Math.round(rect.width*ratio)),h=Math.max(2,Math.round(rect.height*ratio));
      if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;this.gl.viewport(0,0,w,h);this.draw()}
    }
    draw(){
      if(!this.alive)return;
      const gl=this.gl,u=this.uniforms;
      gl.useProgram(this.program);gl.uniform2f(u.uResolution,this.canvas.width,this.canvas.height);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.artTexture);gl.uniform1i(u.uArtwork,0);gl.uniform1f(u.uArtReady,this.artReady?1:0);
      gl.uniform1f(u.uTime,this.time);gl.uniform1i(u.uMode,this.mode);gl.uniform1f(u.uSeed,this.seed);gl.uniform1f(u.uFade,this.fade);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    start(){
      if(this.raf||!this.alive||this.paused||document.hidden||!this.visible)return;
      this.lastFrame=0;this.raf=requestAnimationFrame(this.loop);
    }
    visibility(){
      if(document.hidden){cancelAnimationFrame(this.raf);this.raf=0;this.lastFrame=0}
      else this.start();
    }
    setPaused(value){
      this.paused=value;
      if(value){
        cancelAnimationFrame(this.raf);this.raf=0;this.lastFrame=0;
        if(this.transition){this.mode=this.transition.mode;this.seed=this.transition.seed;this.transition=null;this.fade=1;this.draw()}
      }else this.start();
    }
    setSpeed(speed){this.speed=Math.max(.15,Math.min(1.5,Number(speed)||.5))}
    change(mode,seed=0,immediate=false){
      if(!this.alive)return;
      if(immediate||this.paused){this.mode=mode;this.seed=seed;this.transition=null;this.fade=1;this.draw();return}
      this.transition={mode,seed,elapsed:0,changed:false,from:this.fade};
      this.start();
    }
    loop(ms){
      this.raf=0;if(!this.alive||this.paused||document.hidden||!this.visible)return;
      const dt=this.lastFrame?Math.min((ms-this.lastFrame)/1000,.13):0;
      this.lastFrame=ms;
      // Adaptive pixel budget when the browser cannot maintain a comfortable animation cadence.
      if(dt>0){
        this.frameAverage+=dt;this.samples++;
        if(this.samples>=48){
          const avg=this.frameAverage/this.samples;
          if(avg>.051&&this.scale>.48){this.scale*=.79;this.resize()}
          this.samples=0;this.frameAverage=0;
        }
      }
      this.time+=dt*this.speed;
      if(this.transition){
        const tr=this.transition;tr.elapsed+=dt;
        if(tr.elapsed<1.3){this.fade=tr.from*(1-tr.elapsed/1.3)}
        else{
          if(!tr.changed){this.mode=tr.mode;this.seed=tr.seed;tr.changed=true}
          this.fade=Math.min(1,(tr.elapsed-1.3)/1.7);
          if(this.fade>=1)this.transition=null;
        }
      }
      if(ms-this.lastDraw>=1000/this.maxFPS-3){this.lastDraw=ms;this.draw()}
      this.raf=requestAnimationFrame(this.loop);
    }
  }
  window.ElsewhereVisuals=Renderer;
})();
