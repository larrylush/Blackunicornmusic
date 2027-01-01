/* Elsewhere: original procedural visual worlds. WebGL 1, no dependencies.
   Photographic depth fields, moving translucent atmospheres and softly focused infinite journeys. */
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
uniform float uTime,uSeed,uFade,uArtReady,uPhotoReady;
uniform int uMode;
uniform sampler2D uArtwork,uPhotos;
const float TAU=6.28318530718;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float mistNoise(vec2 p){return noise(p)*.65+noise(p*2.35+6.1)*.25+noise(p*5.2)*.10;}
vec3 photo(float id,vec2 p){
 vec2 cell=vec2(mod(id,2.),floor(id/2.));
 return texture2D(uPhotos,(cell+clamp(p,vec2(.002),vec2(.998)))/vec2(2.,5.)).rgb;
}
vec3 painting(float id,vec2 p){
 vec2 cell=vec2(mod(id,4.),floor(id/4.));
 return texture2D(uArtwork,(cell+clamp(p,vec2(.004),vec2(.996)))/vec2(4.,2.)).rgb;
}
vec2 cover(vec2 uv){
 float fit=max(1.,uResolution.x/uResolution.y/(16./9.));
 return .5+uv*vec2(.28125,-.5)/fit;
}
float windowMask(float id,vec2 p){
 float left=step(2.5,id)>.5?.425:.435;
 float right=step(2.5,id)>.5?.772:.974;
 float top=step(2.5,id)>.5?mix(.24,.02,clamp((p.x-left)/(right-left),0.,1.)):.045;
 float bottom=step(2.5,id)>.5?.53:.57;
 return smoothstep(left,left+.035,p.x)*(1.-smoothstep(right-.025,right,p.x))*smoothstep(top,top+.035,p.y)*(1.-smoothstep(bottom-.045,bottom,p.y));
}
float sceneDepth(float id,vec2 p){
 float lower=smoothstep(.43,.98,p.y);
 if(id<1.5){
  float bank=pow(abs(p.x-.5)*2.,1.5)*smoothstep(.18,.72,p.y);
  return clamp(.08+.60*lower+.47*bank,0.,1.);
 }
 float edge=smoothstep(.22,.48,abs(p.x-.53));
 float ceiling=1.-smoothstep(.05,.33,p.y);
 float front=max(smoothstep(.53,1.,p.y),max(edge*.78,ceiling*.48));
 return mix(.28+.61*front,.075,windowMask(id,p));
}
vec3 relief(float id,vec2 uv,float t){
 vec2 p=cover(uv);
 // A relief depth field separates near furniture/ridges, middle ground and distant skies.
 // Sample each part with a different scale and translation as the virtual camera glides.
 float travel=.5+.5*sin(t*.072+uSeed*.62);
 vec2 drift=vec2(sin(t*.074+uSeed*.45),cos(t*.053))*.036;
 float d=sceneDepth(id,p);
 vec2 q=.5+(p-.5)*(1.-.035-.045*travel-d*(.065+.125*travel))+drift*(.35+1.25*d);
 d=sceneDepth(id,q);
 q=.5+(p-.5)*(1.-.035-.045*travel-d*(.065+.125*travel))+drift*(.35+1.25*d);
 if(id<.5){
  float water=smoothstep(.62,.85,q.y)*(1.-smoothstep(.16,.47,abs(q.x-.50)));
  q.x+=water*(.0028*sin(q.y*140.+t*.55)+.0018*sin(q.y*79.-t*.35));
 }
 vec3 c=photo(id,q);
 if(id<1.5){
  // Two transparent fog volumes advance at different world depths.
  float veil=exp(-pow((uv.y+.21+.045*sin(t*.047))/.19,2.))*smoothstep(.38,.7,mistNoise(vec2(uv.x*2.5+t*.038,uv.y*8.+t*.008)));
  float fore=exp(-pow((uv.y+.71)/.22,2.))*smoothstep(.42,.8,mistNoise(uv*vec2(2.6,6.)+vec2(-t*.056,t*.009)));
  vec3 fog=mix(vec3(.48,.62,.73),vec3(.85,.61,.41),step(.5,id));
  c=mix(c,fog,.21*veil+.22*fore);
  // Distant light quietly evolves, keeping the original image as the visual anchor.
  c+=vec3(.12,.10,.10)*exp(-dot(uv-vec2(.43+.12*sin(t*.034),.22),uv-vec2(.43+.12*sin(t*.034),.22))*2.2)*(.15+.25*sin(t*.041));
 }else{
  // An impossible landscape glimmers behind the original windows, keeping the rooms intact.
  float win=windowMask(id,q);
  float luminance=dot(c,vec3(.299,.587,.114));
  vec2 alien=vec2(.28+.60*q.x+.023*sin(t*.048),.13+.65*q.y+.02*cos(t*.041));
  vec3 other=photo(mod(id,2.),alien);
  vec3 veil=photo(4.+mod(id,2.),.5+(q-.5)*.8+vec2(t*.012,0.));
  other=mix(other,veil,.19+.10*sin(t*.045));
  c=mix(c,other,win*(.16+.30*(.5+.5*sin(t*.052+id)))*smoothstep(.025,.19,luminance));
  float light=exp(-pow((uv.x-.53-.13*sin(t*.037))/.6,2.))*exp(-pow((uv.y+.1)/.75,2.));
  c+=vec3(.17,.13,.09)*light*(.10+.12*sin(t*.032));
 }
 return c;
}
vec3 atmosphere(vec2 uv,float t){
 float t0=t*.072,style=mod(uSeed,6.);
 vec2 p=cover(uv);
 float energy=style<.5?1.:style<1.5?1.35:style<2.5?1.15:style<3.5?.7:1.55;
 vec2 flow=vec2(.041*sin(p.y*8.+t0)+.025*sin(t0*.42+p.x*4.),.037*cos(p.x*7.-t0*.66))*energy;
 vec2 q=.5+rot(.055*sin(t0*.8))*(p-.5)*(.87+.07*sin(t0*.44))+flow;
 vec2 q2=.5+rot(-.11*sin(t0*.53+.9))*(p-.5)*(.82+.07*cos(t0*.39))-flow*.8;
 q2+=vec2(.035*cos(t0*.31),.019*sin(t0*.5));
 float blend=.25+.22*sin(t0*.61+uSeed*.83);
 vec3 a=photo(4.+mod(uSeed,2.),q),b=photo(5.-mod(uSeed,2.),q2);
 vec3 c=mix(a,b,blend);
 float sweep=smoothstep(.42,.83,mistNoise(p*vec2(3.2,5.)+vec2(t0*.42,-t0*.09)));
 vec3 front=photo(4.,.5+rot(t0*.16)*(p-.5)*.78+flow*1.5);
 c=mix(c,front,.20*sweep);
 if(style>.5&&style<1.5){
  // Amber and turquoise currents slipping past one another like a liquid aurora.
  vec2 v=.5+(p-.5)*.82+vec2(.065*sin(p.y*9.+t0*.74),.040*cos(p.x*7.-t0*.51));
  vec3 warm=photo(5.,v);
  c=mix(c,warm,.40+.23*sin(t0*.5+sweep*2.));
  c+=vec3(.11,.055,.018)*sweep*.64;
 }else if(style>1.5&&style<2.5){
  // Subtle chromatic dispersion and organic refraction, without hard edges.
  vec2 r=vec2(.006+.009*sweep,.004*cos(t0+p.x*4.));
  vec3 prism=vec3(photo(4.,q+r).r,photo(4.,q).g,photo(4.,q-r).b);
  c=mix(c,prism,.52);
  c+=.11*photo(5.,q2+flow*.36);
 }else if(style>2.5&&style<3.5){
  // Reflected silk: a soft mirror plane moves through an asymmetrical field.
  vec2 mirror=vec2(.5+sqrt(pow(q.x-.5-.035*sin(t0*.43),2.)+.0015),q.y);
  vec3 m=photo(5.,mirror);
  c=mix(c,m,.42+.17*sin(t0*.46));
  c*=vec3(.91,.98,1.05);
 }else if(style>3.5&&style<4.5){
  // Nebula: overlapping distant colour clouds, foreground wisps and gently flowing light.
  vec2 n=.5+rot(.22*sin(t0*.42))*(p-.5)*(.74+.12*cos(t0*.28))+flow*.86;
  c=mix(photo(5.,n),c,.58);
  float haze=smoothstep(.38,.72,mistNoise(p*vec2(4.,5.)+vec2(t0*.16,-t0*.1)));
  c=mix(c,vec3(.17,.085,.31)+photo(4.,q2)*.48,.34*haze);
  c*=vec3(.72,.76,1.04);
 }else if(style>4.5){
  // A fluid chromatic tide: ribbons of colour follow changing turbulent isosurfaces.
  vec2 field=p*vec2(4.4,6.0)+vec2(t0*.2,-t0*.12);
  float n=mistNoise(field+vec2(mistNoise(field*.6+t0*.13)*2.1,0.));
  float folds=.5+.5*sin(n*14.+p.x*4.-t0*.38);
  vec3 colour=mix(vec3(.055,.20,.27),vec3(.52,.20,.42),smoothstep(.15,.83,n));
  colour=mix(colour,vec3(.80,.51,.22),smoothstep(.79,.99,folds)*.40);
  colour*=.38+.78*smoothstep(.15,.88,folds);
  c=mix(c,colour+photo(4.,q2)*.35,.61);
 }
 return c*1.02;
}
// Gentle perspective relief, with conservative displacement to preserve straight architecture.
vec3 imagined(float id,vec2 uv,float t){
 vec2 p=cover(uv);
 float forest=1.-step(.3,abs(id-8.));
 float edge=smoothstep(.15,.55,abs(p.x-.5));
 float nearFloor=smoothstep(.48,.98,p.y);
 float depth=.15+.57*max(nearFloor,edge*.65);
 float travel=.5+.5*sin(t*.047+uSeed*.8);
 vec2 shift=vec2(sin(t*.039+uSeed*.8),cos(t*.031))*.013;
 vec2 q=.5+(p-.5)*(1.-.065-.035*travel-depth*(.023+.047*travel))+shift*(.4+depth);
 vec3 c=photo(id,q);
 float light=exp(-dot(uv-vec2(.22*sin(t*.024),.35),uv-vec2(.22*sin(t*.024),.35))*1.6);
 c+=vec3(.06,.046,.026)*light*(.5+.5*sin(t*.029));
 float veil=exp(-pow((uv.y+.2+.035*sin(t*.031))/.32,2.))*smoothstep(.38,.75,mistNoise(vec2(uv.x*2.7+t*.02,uv.y*4.5)));
 return mix(c,vec3(.57,.68,.59),forest*veil*.08);
}
vec3 photoSoft(float id,vec2 p,float b){
 vec3 c=photo(id,p)*.26;
 c+=(photo(id,p+vec2(b,0.))+photo(id,p-vec2(b,0.))+photo(id,p+vec2(0.,b*1.78))+photo(id,p-vec2(0.,b*1.78)))*.12;
 c+=(photo(id,p+vec2(b,b))+photo(id,p+vec2(-b,b))+photo(id,p+vec2(b,-b))+photo(id,p-vec2(b,b)))*.065;
 return c;
}
vec3 artSoft(float id,vec2 p,float b){
 vec3 c=painting(id,p)*.26;
 c+=(painting(id,p+vec2(b,0.))+painting(id,p-vec2(b,0.))+painting(id,p+vec2(0.,b))+painting(id,p-vec2(0.,b)))*.12;
 c+=(painting(id,p+vec2(b,b))+painting(id,p+vec2(-b,b))+painting(id,p+vec2(b,-b))+painting(id,p-vec2(b,b)))*.065;
 return c;
}
vec3 portalLevel(vec2 uv,float layer,float t,float blur,bool wilf){
 float id=mod(layer+uSeed,wilf?8.:6.);
 vec2 p=rot(.17*sin(layer*1.71)+.021*t)*uv;
 p+=.021*sin(p.yx*3.1+vec2(layer*.6,t*.035));
 vec2 local=.5+p*(wilf?vec2(.405,-.405):vec2(.39,-.49));
 if(wilf)return artSoft(id,local,blur);
 return photoSoft(id,local,blur*.8);
}
vec3 dreamZoom(vec2 uv,float t,bool wilf){
 // A wider field of view, small distant portal, and a focus point gliding in from beyond the frame.
 float aspect=uResolution.x/uResolution.y;
 float side=mod(uSeed,2.)<.5?-1.:1.;
 float eased=smoothstep(0.,wilf?7.2:7.8,t);
 vec2 focus=vec2(side*aspect*(1.09*(1.-eased)+.045*sin(t*.022)*eased),
                 mix(.29,.06,eased)+.04*cos(t*.027)*eased);
 vec2 p=rot(.028*sin(t*.031))*(uv-focus);
 float realR=length(p),ratio=wilf?4.4:3.85;
 // Cap the minimum level, with smaller, progressive optical defocus rather than subpixel recursion.
 float r=max(realR,.052),travel=t*(wilf?.088:.064);
 float layer=ceil(log(r)/log(ratio)-travel);
 float scale=pow(ratio,layer+travel);
 vec2 plane=p/scale;
 float depth=r/scale;
 float dof=1.-smoothstep(.043,.29,realR);
 float blur=.0013+.048*dof*dof;
 vec3 outer=portalLevel(plane,layer,t,blur,wilf);
 vec3 inner=portalLevel(plane*ratio,layer-1.,t,blur+.006*dof,wilf);
 float seam=1./ratio;
 float blend=smoothstep(seam+.001,seam+.135,depth);
 vec3 c=mix(inner,outer,blend);
 vec3 centre=portalLevel(vec2(0.),layer,t,.105,wilf);
 c=mix(c,centre,1.-smoothstep(.015,.083,realR));
 float rim=exp(-pow((depth-seam-.075)*18.,2.))*smoothstep(seam,seam+.045,depth);
 c=mix(c,c*.90+vec3(.04,.045,.055),rim*.20);
 return c*(wilf?.85:.91);
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uResolution)/uResolution.y*2.;
 vec3 c=vec3(.033,.06,.085);
 if(uMode==4&&uArtReady>.5)c=dreamZoom(uv,uTime,true);
 else if(uPhotoReady>.5){
  if(uMode<2){float id=float(uMode*2)+mod(uSeed,2.);c=relief(id,uv,uTime);}
  else if(uMode==2)c=atmosphere(uv,uTime);
  else if(uMode>=5)c=imagined(float(uMode+1),uv,uTime);
  else c=dreamZoom(uv,uTime,false);
 }
 float vignette=1.-.16*smoothstep(.6,1.9,length(uv*vec2(.76,1.)));
 c*=vignette;
 c=mix(vec3(.018,.032,.054),c,uFade);
 gl_FragColor=vec4(clamp(c,0.,1.),1.);
}
`;
  class Renderer {
    constructor(canvas, callbacks={}) {
      this.canvas=canvas; this.onLost=callbacks.onLost||(()=>{}); this.onReady=callbacks.onReady||(()=>{}); this.onArtwork=callbacks.onArtwork||(()=>{}); this.onPhotos=callbacks.onPhotos||(()=>{});
      this.mode=0; this.seed=0; this.time=0; this.zoomTime=0; this.speed=.5; this.artReady=false; this.artLoading=false; this.artFailed=false; this.paused=false;
      this.maxFPS=24; this.pixelBudget=860000; this.scale=1; this.lastDraw=0; this.lastFrame=0;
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
      for(const name of ['uResolution','uTime','uMode','uSeed','uFade','uArtwork','uArtReady','uPhotos','uPhotoReady'])this.uniforms[name]=gl.getUniformLocation(program,name);
      const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const pos=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
      this.artTexture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.artTexture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      this.photoTexture=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.photoTexture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      this.artReady=false;this.artFailed=false;this.photoReady=false;this.photoFailed=false;
      this.alive=true;this.resize();if(this.atlas)this.uploadArtwork();else this.loadArtwork();
      if(this.photoAtlas)this.uploadPhotos();else this.loadPhotos();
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
    loadPhotos(){
      if(this.photoLoading||this.photoReady)return;
      this.photoLoading=true;
      const paths=['landscape','landscape-2','interior-1','interior-2','abstract-1','abstract-2','airport','library','forest','observatory'].map(n=>'assets/images/elsewhere-'+n+'.webp');
      Promise.all(paths.map(src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src}))).then(images=>{
        const tileH=Math.min(567,Math.floor(this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE)/5)),tileW=Math.floor(tileH*16/9),atlas=document.createElement('canvas');atlas.width=tileW*2;atlas.height=tileH*5;
        const ctx=atlas.getContext('2d',{alpha:false});
        images.forEach((img,i)=>{
          const x=(i%2)*tileW,y=Math.floor(i/2)*tileH;
          if(i<6){ctx.drawImage(img,x,y,tileW,tileH);return}
          const scale=Math.max(tileW/img.naturalWidth,tileH/img.naturalHeight),sw=tileW/scale,sh=tileH/scale;
          ctx.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,x,y,tileW,tileH);
        });
        this.photoAtlas=atlas;this.photoLoading=false;if(this.alive)this.uploadPhotos();
      }).catch(()=>{this.photoLoading=false;this.photoFailed=true;this.onPhotos(false)});
    }
    uploadPhotos(){
      const gl=this.gl;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.photoTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,this.photoAtlas);
      this.photoReady=gl.getError()===gl.NO_ERROR;this.photoFailed=!this.photoReady;
      this.onPhotos(this.photoReady);if(this.paused)this.draw();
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
      const mobile=rect.width<750,budget=Math.min(this.pixelBudget,mobile?480000:this.pixelBudget)*this.scale*this.scale;
      const ratio=Math.min(1.0,Math.sqrt(budget/(rect.width*rect.height)));
      const w=Math.max(2,Math.round(rect.width*ratio)),h=Math.max(2,Math.round(rect.height*ratio));
      if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;this.gl.viewport(0,0,w,h);this.draw()}
    }
    draw(){
      if(!this.alive)return;
      const gl=this.gl,u=this.uniforms;
      gl.useProgram(this.program);gl.uniform2f(u.uResolution,this.canvas.width,this.canvas.height);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.artTexture);gl.uniform1i(u.uArtwork,0);gl.uniform1f(u.uArtReady,this.artReady?1:0);
      gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.photoTexture);gl.uniform1i(u.uPhotos,1);gl.uniform1f(u.uPhotoReady,this.photoReady?1:0);
      gl.uniform1f(u.uTime,this.mode>=3?this.zoomTime:this.time);gl.uniform1i(u.uMode,this.mode);gl.uniform1f(u.uSeed,this.seed);gl.uniform1f(u.uFade,this.fade);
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
        if(this.transition){this.applyScene(this.transition.mode,this.transition.seed);this.transition=null;this.fade=1;this.draw()}
      }else this.start();
    }
    setSpeed(speed){this.speed=Math.max(.15,Math.min(1.5,Number(speed)||.5))}
    applyScene(mode,seed){
      if(mode>=3&&(this.mode!==mode||this.seed!==seed))this.zoomTime=0;
      this.mode=mode;this.seed=seed;
    }
    change(mode,seed=0,immediate=false){
      if(!this.alive)return;
      if(immediate||this.paused){this.applyScene(mode,seed);this.transition=null;this.fade=1;this.draw();return}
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
      const rate=this.mode===4?.15:this.speed;this.time+=dt*rate;if(this.mode>=3)this.zoomTime+=dt*rate;
      if(this.transition){
        const tr=this.transition;tr.elapsed+=dt;
        if(tr.elapsed<1.3){this.fade=tr.from*(1-tr.elapsed/1.3)}
        else{
          if(!tr.changed){this.applyScene(tr.mode,tr.seed);tr.changed=true}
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
