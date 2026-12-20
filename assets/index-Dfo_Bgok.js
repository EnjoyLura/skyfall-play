import{m as V,c as D,f as we,V as y,n as ze,s as j,r as se,a as bt,b as k,d as T,T as G,P,e as R,h as ee,g as Z,i as Wt,j as We,k as U,l as Qa,o as st,p as f2,q as Ee,t as qs,u as ne,v as V1,w as ss,x as je}from"./anatomy-DHOJx2Aw.js";import{O as hn,W as J0,a as xi,R as Ri,U as wi,b as B0,c as wt,d as l1,e as kl,L as Go,C as Fr,S as Me,P as rs,I as Di,f as as,g as dn,M as Kt,B as m0,V as _e,h as r0,Q as Ve,G as $0,E as io,F as Ts,T as zl,i as h1,N as Ar,j as Ei,k as M0,l as ct,m as Yt,n as co,o as G0,D as pn,p as u2,q as Sl,r as Pr,s as Et,t as Ml,u as G1,v as d1,w as m2,x as b2,y as g2,z as v2,A as y2,H as x2,J as ui,K as w2,X as k2,Y as z2,Z as S2,_ as H1,$ as M2,a0 as j2,a1 as q2,a2 as p1,a3 as T2,a4 as F2,a5 as jl,a6 as ql,a7 as A2,a8 as U1,a9 as P2,aa as L2}from"./engine-gbYsJQAG.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const Sn=globalThis.SKYFALL;function Bi(n){const e=Sn?.files?.[n];return e||"./"+n+(Sn?"?v="+Sn.revision:"")}let Lr;function C2(n){if(n.length!==704**2)throw Error("山林轮廓数据不完整");Lr=n}async function R2(){const n=await fetch(Bi("objects/canopy.bin"));if(!n.ok)throw Error("山林轮廓加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip"));C2(new Uint16Array(await new Response(e).arrayBuffer()))}function K0(n,e,t=1.7){if(!Lr)return-24;const s=D(we((n+176-t)*2),0,703),o=D(we((n+176+t)*2),0,703),i=D(we((e+208-t)*2),0,703),a=D(we((e+208+t)*2),0,703);let r=0;for(let c=i;c<=a;c++)for(let l=s;l<=o;l++)r=V(r,Lr[l+c*704]);return r*.1-24}const Tl=`
uniform vec3 skyFill,keyLight;
vec3 airPath(vec3 col,vec3 location){
  vec3 ray=location-cameraPosition;
  vec3 dir=normalize(ray);
  float range=length(ray)*7.5;
  float alt=location.y*7.5;
  float glare=pow(max(.0,dot(dir,uLight)),4.);
  float density=exp(-max(abs(cameraPosition.y)*7.5+alt-240.,0.)*.00051);
  float travel=max(.0,range-93.);
  float fog=1.-exp(-pow(travel*.00024,1.42)*(.245+.755*density));
  vec3 hazeColor=mix(vec3(.147,.297,.488),vec3(.512,.679,.876),smoothstep(181.,6720.,range))*skyFill;
  float dawn=pow(max(.0,dot(dir,uSkyOrb)),4.);
  hazeColor=mix(hazeColor,mix(vec3(.242,.162,.265),vec3(.891,.501,.293),dawn),.72*uClimate.z);
  hazeColor+=glare*vec3(.273,.216,.15)*keyLight;
  hazeColor=mix(hazeColor,vec3(.443,.556,.667)*skyFill,uWeather.y*.81);
  float veil=(.000071*uWeather.y+.00039*uWeather.z+.000258*uWeather.w)*max(0.,range-36.);
  fog=1.-pow(1.-fog,1.+uClimate.z*.501+uClimate.w*.17)*exp(-veil);
  fog=max(fog,smoothstep(3870.,5620.,range));
  return mix(col,hazeColor,fog);
}
`,f1=`
uniform vec3 uStormOrigin;
uniform sampler2D uRoofMap;
vec2 roofUV(vec2 p){
 return (p-uStormOrigin.xy)*vec2(1.,-1.)*uStormOrigin.z+.5;
}
float roofHeight(vec2 p){
 return 319.9-400.*textureLod(uRoofMap,roofUV(p),.0).x;
}
float exposedToSky(vec3 p){
 vec2 q=abs(roofUV(p.xz)-.5);
 float fade=smoothstep(.44,.498,max(q.x,q.y));
 if(fade==1.||uStormOrigin.z==.0)return 1.;
 float top=roofHeight(p.xz);
 return mix(smoothstep(-.235,-.059,p.y-top),1.,fade);
}
`,wo=20;class D2{camera=new hn(-48,48,48,-48,.1,400.1);origin=y();target=new J0(1536,1536,{format:Ri,depthTexture:new xi(1536,1536,wi)});track=0;prints=Array.from({length:wo},()=>new B0);marks=Array.from({length:wo},()=>new wt(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;uniforms={uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{(t.layers.isEnabled(1)||t.layers.isEnabled(5))&&t.layers.enable(4)})}begin(){this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%wo}clear(){for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:a}=e.cam.position,r=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((p,f)=>{l-p.x<17&&(c=f+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||r.z&&Math.abs(i-r.x)<22&&Math.abs(a-r.y)<22)return;const h=[1024,1536,2048,2048][D(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,r.set(Math.round(i/16)*16,Math.round(a/16)*16,1/96);const d=this.camera;d.position.set(r.x,320,r.y),d.lookAt(r.x,0,r.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const E2=`
uniform vec4 uSteps[${wo}];
uniform vec2 uHeel[${wo}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${wo};i++){
    if(i>=uMarks)break;
    vec4 stamp=uSteps[i];
    vec2 q=p.xz-stamp.xy;
    if(dot(q,q)>.054||abs(p.y-uHeel[i].y)>.21)continue;
    float w=1.-smoothstep(7.,17.,uTime-uHeel[i].x);
    vec2 dir=stamp.zw;
    vec2 uv=vec2(dot(q,dir),dot(q,vec2(dir.y,-dir.x)));
    vec2 heel=(uv+vec2(.0,.062))/vec2(.049,.061);
    vec2 toe=(uv-vec2(.0,.060))/vec2(.061,.09);
    float d=min(dot(toe,toe),dot(heel,heel));
    float sole=1.-smoothstep(.59,1.37,d);
    float border=smoothstep(.68,1.14,d)*(1.-smoothstep(1.19,2.26,d));
    float printDepth=(.81-.105*cos(uv.y*185.))*sole-.19*border;
    if(abs(printDepth*w)>abs(strength))strength=printDepth*w;
  }
  return strength;
}
`,O1=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],Qi=240,W1=O1[0].layers+O1[1].layers;async function B2(){const n=await fetch(Bi("objects/skylight.bin"));if(!n.ok)throw Error("天光数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==Qi*Qi*W1*4)throw Error("天光数据不完整");const s=new l1(t,Qi,Qi,W1);return s.name="石井村 · 天空遮蔽",s.format=kl,s.magFilter=s.minFilter=Go,s.wrapS=s.wrapT=s.wrapR=Fr,s.generateMipmaps=!1,s.needsUpdate=!0,s}const V2=`
uniform highp sampler3D uSkyField;
uniform float uProbeStrength;
float skyVisibility(vec3 pos,vec3 geo,vec3 n){
   if(uProbeStrength<=0.||uCave>.5)return 1.;
   vec3 a=(pos+geo*.193+vec3(.0,.068,.0)).xzy;
   vec3 v=(a-vec3(-36.,-39.,9.))/vec3(72.,72.,15.);
   vec3 b=(pos+geo*.674+vec3(0.,.235,.0)).xzy;
   vec3 w=(b-vec3(-160.,-184.,-1.))/vec3(320.,320.,96.);
   vec3 t=abs(v-.5),u=abs(w-.5);
   float fade=smoothstep(.395,.485,max(t.x,max(t.y,t.z)));
   float leave=smoothstep(.432,.498,max(u.x,max(u.y,u.z)));
   if(leave>=1.)return 1.;
   vec4 light=vec4(1.,1.,.5,.5);
   if(fade<1.)light=textureLod(uSkyField,vec3(v.xy,clamp(v.z*40.,.5,39.5)/120.),0.);
   if(fade>0.){
      vec4 distant=textureLod(uSkyField,vec3(w.xy,(40.+clamp(w.z*80.,.5,79.5))/120.),0.);
      light=mix(light,distant,fade);
   }
   float slope=dot(light.ba-.5,n.xz);
   float visibility=mix(light.r,light.g,sat(n.y))+.73*slope;
   return mix(1.,sat(visibility),uProbeStrength*(1.-leave));
}
`,G2=`
uniform sampler2D depthTex;
uniform vec2 pixel,span,clipRange;
uniform vec3 lightView;
uniform float quality,sun;
float readZ(vec2 uv){
 float d=textureLod(depthTex,uv,0.).r;
 return clipRange.x*clipRange.y/max(.001,clipRange.y-d*(clipRange.y-clipRange.x));
}
vec3 point(vec2 uv,float z){return vec3((uv-.5)*span*z,-z);}
vec3 differential(vec2 uv,vec3 p,vec2 v){
 vec3 a=point(uv+v,readZ(uv+v))-p;
 vec3 b=p-point(uv-v,readZ(uv-v));
 return abs(a.z)<abs(b.z)?a:b;
}
// The height of a nearby obstruction above the receiver's tangent plane.
// Use the tallest horizon in each azimuth. Counting every sample separately
// would darken one wide surface repeatedly and miss a thin sill beside it.
float horizon(vec2 uv,vec3 p,vec3 n,vec2 dir,float steps,float px,float rad,float seed){
 float high=0.;
 for(int j=0;j<5;j++){
    if(float(j)>=steps)break;
    float band=(float(j)+.56+.35*seed)/steps;
    float r=1.32+px*band*band*sqrt(band);
    vec2 q=uv+floor(dir*r+.5)*pixel;
    vec3 d=point(q,readZ(q))-p;
    float l2=max(dot(d,d),1.e-9);
    float weight=max(0.,1.-l2/(rad*rad));
    float slope=dot(n,d)*inversesqrt(l2);
    high=max(high,(slope-.067)*weight*weight);
 }
 return high;
}
// Fill short gaps at the feet and between small objects that are thinner
// than a shadow-map texel. Bound thickness to reject unrelated silhouettes.
float traceSun(vec3 p,vec3 n,float texel,float noise){
 float facing=dot(n,lightView);
 if(quality<1.5||facing<.035||sun<.025||p.z< -31.)return 0.;
 float maxLength=min(.324,.107-p.z*.019);
 float bias=.0017+texel*.86;
 vec3 start=p+n*bias;
 float hit=0.;
 int taps=quality>2.5?12:8;
 for(int i=0;i<12;i++){
    if(i>=taps)break;
    float t=(float(i)+.48+noise*.49)/float(taps);
    vec3 probe=start+lightView*(maxLength*t*(.41+.59*t));
    vec2 uv=probe.xy/(-probe.z*span)+.5;
    if(any(greaterThan(abs(uv-.5),vec2(.5))))break;
    float under=-probe.z-readZ(uv);
    float edge=smoothstep(.28*bias,1.74*bias,under);
    edge*=1.-smoothstep(.022+texel*2.,.069+texel*4.,under);
    hit=max(hit,edge*(1.-t*t));
 }
 return hit*smoothstep(.035,.26,facing)*(1.-smoothstep(14.,31.,-p.z));
}
void main(){
 vec2 uv=(floor(gl_FragCoord.xy)*2.+.5)*pixel;
 float z=readZ(uv);
 float code=log2(1.+min(z,128.))*31.875;
 vec2 guide=vec2(floor(code)/255.,fract(code));
 if(z>108.){
    gl_FragColor=vec4(0.,0.,guide);
    return;
 }
 vec3 p=point(uv,z);
 vec3 dx=differential(uv,p,vec2(pixel.x,0.));
 vec3 dy=differential(uv,p,vec2(0.,pixel.y));
 vec3 n=cross(dx,dy);
 n*=inversesqrt(max(1.e-25,dot(n,n)));
 n=dot(n,p)>0.?-n:n;
 float texel=pixel.y*span.y*z;
 float rad=min(1.64,.279+.041*z);
 float px=clamp(rad/texel,3.,quality>1.5?116.:55.);
 float count=quality>2.5?8.:quality>1.5?6.:4.;
 float steps=quality>2.5?5.:quality>1.5?4.:3.;
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float a=6.28318531/count;
 vec2 d=vec2(cos(a*noise),sin(a*noise));
 mat2 spin=mat2(cos(a),sin(a),-sin(a),cos(a));
 float occ=0.;
 for(int i=0;i<8;i++){
    if(float(i)>=count)break;
    occ+=horizon(uv,p,n,d,steps,px,rad,fract(noise+.38197*float(i)));
    d=spin*d;
 }
 float shadow=traceSun(p,n,texel,noise);
 gl_FragColor=vec4(occ/count,shadow,guide);
}
`,H2=`
uniform sampler2D contactTex;
float guideDepth(float z){return log2(1.+min(z,128.))*.125;}
vec2 factors(vec2 obscured,float z){
 float near=1.-smoothstep(27.,108.,z);
 float horizon=.571*(1.-exp(-3.01*obscured.x))*near;
 return vec2(1.-horizon,1.-intensity*obscured.y*.315);
}
// The camera kernel itself already gathers many samples. Supply one
// depth-tested visibility sample to each, not a sharp shadow pasted on
// top of the final defocused image.
float diskContact(vec2 q,float z){
 if(quality<.5||z>108.)return 1.;
 vec4 cell=textureLod(contactTex,q,0.);
 float err=abs(cell.b+cell.a/255.-guideDepth(z));
 float amount=1.-smoothstep(.0022,.0067,err);
 vec2 factor=factors(cell.rg*amount,z);
 return factor.x*factor.y;
}
vec2 visibility(float z){
 if(quality<.5||z>108.)return vec2(1.);
 float code=guideDepth(z);
 float width=.00094+.00086/max(.59,z);
 vec2 frag=(gl_FragCoord.xy-.5)*.5;
 vec2 centre=floor(frag+.25);
 ivec2 hi=textureSize(contactTex,0)-1;
 vec2 sum=vec2(0.);
 float total=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 at=centre+vec2(x,y);
    vec4 cell=texelFetch(contactTex,clamp(ivec2(at),ivec2(0),hi),0);
    float difference=(cell.b+cell.a/255.-code)/width;
    vec2 v=at-frag;
    float spatial=max(0.,1.-.318*dot(v,v));
    float weight=spatial/(1.+difference*difference);
    sum+=cell.rg*weight;
    total+=weight;
 }
 vec2 obscured=sum/max(total,.255);
 return factors(obscured,z);
}
`,kt=`
uniform float uTime, uDay, uSun, uCave, uRain;
uniform vec3 uLight, uSky, uHorizon, uDirect, uAmbient, uPlayer;
uniform sampler2D uClouds,uLampGrid,uCloudShade;
uniform vec3 uCloudOrigin,uSkyOrb,uMoonOrb;
uniform vec4 uWeather,uSurface,uClimate;
uniform float uEvening;
uniform vec3 uLantern, uFlame, uAura;
uniform vec3 uMagic;
uniform float uFlash;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm2(vec2 p){
 mat2 r=mat2(1.6,1.2,-1.2,1.6);
 return .50*noise2(p)+.25*noise2(r*p)+.125*noise2(r*r*p)+.0625*noise2(r*r*r*p);
}
float sunVisibility(vec3 point){
 if(uCloudOrigin.z<=0.||uCave>.5)return 1.;
 vec3 p=(point+vec3(0.,0.,32.))*7.5;
 vec2 uv=(p.xz-p.y*(uLight.xz/max(uLight.y,.06))-uCloudOrigin.xy)*uCloudOrigin.z+.5;
 float edge=smoothstep(.0,.125,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 float cloud=textureLod(uCloudShade,uv,0.).r;
 float ridge=textureLod(uCloudShade,(p.xz-uCloudOrigin.xy)*uCloudOrigin.z+.5,0.).g*2670.;
 float visible=smoothstep(-76.,12.,p.y-ridge+18.);
 float shade=1.-.387*edge*cloud*(1.-smoothstep(756.,1320.,p.y));
 return shade*mix(.261,1.,visible);
}
vec3 skyAt(vec3 d){
 float star=pow(max(dot(d,uSkyOrb),.0),2000.);
 float sunwards=sat(dot(d,uSkyOrb));
 float altitude=max(d.y,0.);
 vec2 coord=vec2(atan(d.z,d.x)*.159155+.525+uTime*.00038,asin(clamp(d.y,-.9999,.9999))*.31831+.50);
 vec3 sampleSky=textureLod(uClouds,coord,.25).rgb;
 vec3 top=mix(uSky,uHorizon,exp(-altitude*6.2));
 float cloud=smoothstep(.18,.94,sampleSky.r)*smoothstep(-.025,.16,altitude);
 vec3 sky=mix(top,vec3(1.02,1.03,1.025)*uDay+vec3(.034,.05,.086),cloud);
 sky+=uDirect*(pow(sunwards,10.)*.17+pow(sunwards,96.)*.52+star*7.);
 if(uDay<.75){
   float moon=smoothstep(.99976,.99983,dot(d,uMoonOrb));
   float stars=step(.998,hash(floor(coord*1800.)))*smoothstep(.04,.44,d.y);
   sky+=(stars*.4+moon*1.5+pow(max(0.,dot(d,uMoonOrb)),210.)*.35)*vec3(.8,.92,1.)*(1.-uDay);
 }
 return sky;
}
vec3 haze(vec3 c,vec3 p){
 vec3 ray=p-cameraPosition; float d=length(ray);
 float scatter=pow(max(0.,dot(ray/max(.001,d),uLight)),5.);
 float low=clamp(exp(-.025*(p.y-12.)),.3,2.);
 float mass=d*(.00061+.00113*low+.0000051*d+uRain*.0071+uWeather.w*.0046+uWeather.y*.00041);
 vec3 fog=mix(uHorizon*vec3(.276,.506,.796),uHorizon*vec3(.642,.825,1.),smoothstep(95.,610.,d));
 fog+=uDirect*.114*scatter;
 if(uCave>.5){mass=d*.035;fog=vec3(.009,.031,.044);}
 return mix(c,fog,min(.996,1.-exp(-mass*max(.0,smoothstep(0.,58.,d)*.84+.16))));
}
`,cs=V2+f1+E2+`
uniform highp sampler2DShadow uCloseMap, uFarMap;
uniform mat4 uCloseProj, uFarProj;
uniform vec2 uTexel;
uniform float uQuality;
float shadTap(highp sampler2DShadow atlas,vec3 sc,float radius){
 vec2 e=vec2(.84,.32)*radius;
 return .25*(texture(atlas,vec3(sc.xy+e,sc.z))+texture(atlas,vec3(sc.xy-e,sc.z))
       +texture(atlas,vec3(sc.xy+vec2(-e.y,e.x),sc.z))+texture(atlas,vec3(sc.xy+vec2(e.y,-e.x),sc.z)));
}
float shadows(vec3 p,vec3 n){
 if(uCave>.5)return 0.;
 float slope=1.-abs(dot(n,uLight));
 vec3 q=(uCloseProj*vec4(p+n*(.019+.022*slope)+uLight*.014,1.)).xyz*.5+.5;
 vec3 q2=(uFarProj*vec4(p+n*(.082+.107*slope)+uLight*.065,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 float nearW=1.-smoothstep(.425,.495,edge);
 float a=1.,b=1.;
 if(nearW>.0&&uQuality>.1)a=shadTap(uCloseMap,q,uTexel.x*1.12);
 else nearW=0.;
 if(nearW<1.&&min(q2.x,q2.y)>.0&&max(q2.x,q2.y)<1.)b=shadTap(uFarMap,q2,uTexel.y*.85);
 return mix(b,a,nearW);
}
vec3 localLight(vec3 pos,vec3 p,vec3 n,vec3 rgb,float radius){
 vec3 v=pos-p;
 float d2=dot(v,v);
 return rgb*(.22+.78*max(0.,dot(n,normalize(v))))*max(0.,1.-d2/(radius*radius))/(1.+d2*.63);
}
vec3 shadeSurface(vec3 p,vec3 n,vec3 geo,vec3 color,float gloss,float occ,float leaf){
 vec3 view=normalize(cameraPosition-p);
 float ndl=dot(n,uLight),ndl2=max(.0,dot(geo,uLight));
 float f=shadows(p,geo)*sunVisibility(p);
 float hemi=.5+.5*n.y;
 vec3 amb=uAmbient*mix(vec3(.64,.52,.40),vec3(.97,1.09,1.32),hemi);
 float wrap=max(.0,ndl*.91+.09);
 float transmit=max(.0,-ndl)*leaf;
 float skyLit=smoothstep(-.6,1.,n.y);
 float rim=sat(1.-abs(dot(n,view)));
 float ao=occ*mix(.8,1.,skyLit);
 float open=skyVisibility(p,geo,n);
 float ambientLift=mix(.207,1.135,open*(1.56-.56*open));
 vec3 bounce=mix(vec3(.148,.086,.041),vec3(.058,.047,.031),open);
 vec3 light=(amb*ambientLift+bounce*uDay*(.21+.79*(1.-hemi)))*ao;
 ao*=mix(.34,1.,open);
 vec3 direct=uDirect*(wrap+transmit*.67)*f;
 float forward=pow(sat(dot(uLight,-view)),4.);
 direct+=uDirect*f*(forward*leaf*.92);
 vec3 h=normalize(view+uLight);
 float spec=pow(max(.0,dot(n,h)),mix(12.,116.,gloss));
 float fres=.05+.95*pow(rim,5.);
 vec3 sheen=gloss*(spec*(gloss+.24)*f*uDirect*max(0.,ndl)+fres*uHorizon*.36*ao);
 float flicker=.92+.06*sin(uTime*18.)+.04*sin(uTime*39.);
 if(uCave>.5){
   vec3 wick=vec3(.58,.86,1.);
   light+=localLight(vec3(0.,4.3,7.4),p,n,wick*19.,11.);
   light+=localLight(vec3(-4.7,1.8,-9.2),p,n,vec3(.22,2.91,4.3),9.);
   light+=localLight(vec3(6.6,1.,-20.7),p,n,vec3(.19,3.4,4.28),10.);
   light+=localLight(vec3(-1.,2.,-26.1),p,n,vec3(9.,3.3,.36)*flicker,14.);
   light+=localLight(vec3(-6.,3.,-39.7),p,n,vec3(.19,3.9,6.7),10.);
   light+=localLight(vec3(.0,3.2,-50.),p,n,vec3(.73,16.,21.),16.);
 }else{
    light+=localLight(uFlame,p,n,vec3(7.,1.9,.28)*flicker,6.);
    if(uEvening>.01&&p.y<58.){
      ivec2 cell=ivec2(floor(p.xz+vec2(160.,188.)))*ivec2(2,1);
      if(all(greaterThanEqual(cell,ivec2(0)))&&all(lessThan(cell,ivec2(640,320)))){
        for(int j=0;j<2;j++){
          vec4 bulb=texelFetch(uLampGrid,cell+ivec2(j,0),0);
          if(bulb.w>0.)light+=localLight(bulb.xyz,p,n,vec3(4.91,1.73,.35)*uEvening*bulb.w*(.81+.18*flicker),6.41);
        }
      }
    }
 }
 light+=localLight(uAura,p,n,uMagic*uFlash,5.8);
 light+=localLight(uLantern,p,n,vec3(.54,.87,1.0)*mix(.48,1.34,uCave)*(1.-uDay*.94),6.);
 return color*(light+direct*(.72+.28*occ))+sheen;
}
// Contact and dampness shared by the village's stonework and terrain.
uniform vec3 uRootFeet[16],uToeFeet[16];
uniform int uSoles;
float footShade(vec3 p){
 vec3 d=(p-uPlayer)*vec3(1.33,1.86,1.08);
 float shade=1.-.47*exp(-dot(d,d)*3.3);
 if(uSoles<1||dot(p-cameraPosition,p-cameraPosition)>185.)return shade;
 float dark=0.;
 for(int i=0;i<16;i++){
   if(i>=uSoles)break;
   vec3 q=p-uRootFeet[i];
   if(dot(q,q)>.481)continue;
   vec3 v=uToeFeet[i]-uRootFeet[i];
   q-=v*clamp(dot(q,v)/max(.00001,dot(v,v)),0.,1.);
   q.y*=1.63;
   float gap=dot(q,q);
   dark=max(dark,.68*exp(-gap*155.)+.21*exp(-gap*17.));
 }
 return shade*(1.-dark);
}
float yard(vec3 p){
 float well=max(0.,length(p.xz)-1.45);
 float tree=max(0.,length(p.xz-vec2(6.2,2.45))-.88);
 float occ=1.-.63*exp(-well*2.77)-.54*exp(-tree*1.4);
 return mix(1.,occ,1.-smoothstep(.03,.89,abs(p.y-12.)));
}
float puddles(vec2 pt){
 if(uCave>.5)return 0.;
 float a=fbm2(pt*vec2(.67,1.43));
 return smoothstep(.54,.658,a+noise2(pt*9.4)*.053+.092*uSurface.x)*(.24+.76*uSurface.x);
}
// Settled snow survives changes in precipitation. Break its edge with
// height, slope and the actual material detail rather than a white tint.
float weathering(vec3 p,vec3 geo,inout vec3 n,inout vec3 c,inout float gloss,float herb){
 if(uCave>.5||max(uSurface.x,uSurface.y)<.003)return 0.;
 float open=exposedToSky(p);
 if(uSurface.y>.02&&herb<.5&&geo.y>.66&&distance(p,cameraPosition)<22.){
   // Allow drifting snow on the edges of a canopy without making
   // enclosed floors and covered bridges as bright as the road.
   vec2 q=p.xz*2.6;
   float edge=.18+.41*noise2(q)+.112*noise2(q*4.2);
   float spill=exposedToSky(p+vec3(.516,0.,-.857)*edge)+exposedToSky(p-vec3(.24,0.,.98)*edge)
              +exposedToSky(p+vec3(-.87,0.,.451)*edge)+exposedToSky(p+vec3(.938,0.,.353)*edge);
   open=mix(open,.25*spill,.614);
 }
 if(open<.001)return 0.;
 float wet=uSurface.x*open;
 float stain=0.;
 if(uMarks>0&&geo.y>.39&&herb<.5&&distance(cameraPosition,p)<27.)stain=impression(p);
 gloss=min(.96,gloss+.24*wet);
 c*=1.-wet*(.17+.23*max(.0,stain));
 if(uSurface.y<.004)return wet;
 vec2 uv=p.xz+p.y*vec2(.09,-.25);
 float crust=.48*noise2(uv*6.11)+.21*noise2(uv*36.)+.31*noise2(uv*1.6);
 float ground=smoothstep(.07,.69,.79*geo.y+.21*n.y+.475*(crust-.51));
 float load=clamp(ground*(.94-.31*herb)+.32*herb*(.71+.29*n.y),.0,1.);
 float depth=smoothstep(.055,.739,load+uSurface.y-1.+.59*(crust-.424));
 depth*=open*smoothstep(.0,.53,uSurface.y)*load;
 depth=sat(depth*(1.-.68*stain));
 depth*=mix(.926,.46+.39*smoothstep(.31,.79,crust),herb);
 float grain=sat(.31+crust*.21+dot(c,vec3(.113,.169,.073)));
 vec3 white=mix(vec3(.595,.698,.801),vec3(.951,.998,1.08),grain)*mix(.81,1.03,crust);
 c=mix(c,white,depth);
 n=normalize(mix(n,geo,.61*depth));
 gloss=mix(gloss,.039,depth);
 c*=1.-.31*stain;
 return wet;
}
vec3 wetReflection(vec3 p,vec3 n,float wet){
 vec3 v=normalize(cameraPosition-p);
 vec3 N=normalize(mix(vec3(0.,1.,0.),n,.186));
 vec3 ray=reflect(-v,N);
 float fres=pow(1.-sat(dot(v,N)),3.6);
 float sparkle=pow(sat(dot(uLight,ray)),111.);
 return wet*wet*(fres*(.21*uSky+.18*uHorizon)+sparkle*.61*uDirect);
}
vec3 normalAt(vec3 pos,vec3 n,vec2 tc,sampler2D map,float amp){
 vec3 px=dFdx(pos),py=dFdy(pos);
 vec2 ux=dFdx(tc),uy=dFdy(tc);
 vec3 a=cross(py,n),b=cross(n,px);
 vec3 T=a*ux.x+b*uy.x, B=a*ux.y+b*uy.y;
 float fix=inversesqrt(max(max(dot(T,T),dot(B,B)),1.e-12));
 vec3 m=texture2D(map,tc).rgb*2.-1.;
 return normalize(n*max(.4,m.z)+(T*m.x+B*m.y)*fix*amp);
}
`,ko=`
#include <skinning_pars_vertex>
#ifdef HUNG
 // A common pin for each suspended item keeps fittings and silk together.
 // part 0 = shade, 1 = lacquer, 2 = brass, 3 = cord and fringe,
 // 4 = vine, 5 = linen. The shadow pass evaluates the same displacement.
 uniform float uTime;
 uniform vec4 uSurface;
 attribute vec4 hinge;
 attribute float part;
 varying float vPart;
 mat2 spin(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
 void gust(inout vec3 p,inout vec3 n){
    vPart=part;
    vec3 d=p-hinge.xyz;
    float scale=hinge.w;
    float storm=uSurface.z;
    float phase=dot(hinge.xz,vec2(.496,.28));
    float wind=.61*sin(1.4*uTime+phase)+.26*sin(3.1*uTime+.23*hinge.x+1.02*hinge.z);
    wind=wind*(1.+storm*.71)+storm*.64;
    if(part<3.5){
       float freq=uTime*3.64*inversesqrt(max(.42,scale))+phase;
       float swing=sin(freq)*.012+wind*.052;
       float roll=.47*swing+.011*sin(freq*.814);
       float tip=max(0.,-d.y/scale-1.12);
       d.xz+=vec2(1.,.56)*(wind*.32+.11*sin(freq-.8))*tip*tip*scale;
       mat2 a=spin(swing),b=spin(-roll);
       d.xy=a*d.xy;d.yz=b*d.yz;
       n.xy=a*n.xy;n.yz=b*n.yz;
       p=hinge.xyz+d;
    }else{
       float leaf=1.-step(4.5,part);
       float edge=pow(clamp(length(d)/scale,0.,1.),1.6);
       float flutter=sin(uTime*(3.12+leaf*2.5)+dot(p,vec3(2.49,3.,4.57)));
       vec3 drift=vec3(1.,.053+.115*flutter,.55);
       p+=drift*edge*scale*(wind+.234*flutter)*mix(.059,.167,leaf);
    }
 }
#endif
varying vec2 vUv;
varying vec3 vTint,vPos,vNormal;
void main(){
 vUv=uv;
 vec3 objectNormal=normal;
 vec3 transformed=position;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 vec3 nor=objectNormal;
 vTint=vec3(1.);
 #ifdef USE_COLOR
 vTint=color.rgb;
 #endif
 vec4 p=vec4(transformed,1.);
 #ifdef USE_INSTANCING
   p=instanceMatrix*p;
   mat3 m=mat3(instanceMatrix);
   nor=m*(nor/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
 #endif
 #ifdef USE_INSTANCING_COLOR
 vTint*=instanceColor;
 #endif
 #ifdef HUNG
   gust(p.xyz,nor);
 #endif
 vec3 worldNormal=(vec4(normalMatrix*nor,0.)*viewMatrix).xyz;
 float len2=dot(worldNormal,worldNormal);
 vNormal=len2>1.e-16?worldNormal*inversesqrt(len2):vec3(0.,1.,0.);
 vec4 w=modelMatrix*p;
 vPos=w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
}
`,U2=kt+cs+`
varying vec2 vUv;
varying vec3 vTint,vPos,vNormal;
uniform sampler2D uBase,uDetail;
uniform vec3 uTint;
uniform float uGloss,uNormalAmp,uGray,uTiling,uEmission,uTri,uAge;
#ifdef HUNG
varying float vPart;
float filament(float x,float thick){
 float edge=max(.0001,fwidth(x));
 float f=abs(fract(x+.5)-.5);
 return mix(1.-smoothstep(thick-edge*.51,thick+edge*.51,f),2.*thick,smoothstep(.28,.93,edge));
}
vec3 mulberryPaper(vec3 paper,vec3 gn){
 float flank=abs(dot(gn,normalize(cameraPosition-vPos)));
 float along=filament(vUv.x*14.,.032);
 float rib=filament(vUv.y*19.,.043);
 float rim=abs(vUv.y-.5)*2.;
 float copper=smoothstep(.804,.822,rim)*(1.-smoothstep(.84,.866,rim));
 copper+=smoothstep(.92,.94,rim);
 float seam=filament(vUv.x*14.+.5,.028);
 // A chased, eight petalled ornament sits on the centre of each side.
 vec2 mark=(vec2(fract(vUv.x*2.+.5),vUv.y)-.5)*vec2(1.21,1.);
 float a=atan(mark.y,mark.x+.00001),r=length(mark);
 float g=r-.142-.023*cos(8.*a);
 float aa=min(.024,max(.001,fwidth(r)));
 float ink=1.-smoothstep(.002,.005+aa,abs(g));
 float rimInk=1.-smoothstep(.002,.005+aa,abs(r-.207));
 float flower=1.-smoothstep(.003,.008+aa,abs(r-.082-.039*cos(4.*a)));
 float fade=1.-smoothstep(.009,.041,fwidth(mark.y));
 copper+=max(rimInk*.46,max(ink,flower)*.7)*fade;
 vec2 local=vUv*vec2(1.68,.74);
 float grains=fbm2(local*68.)-.47;
 vec3 dye=paper*(1.+.416*grains);
 dye*=1.0-.19*along-.234*rib-.095*seam;
 float light=.58+.39*flank;
 light*=.212+.79*(1.-pow(max(.0,rim),1.63));
 dye=mix(dye,vec3(.6,.298,.078)*(.6+.41*grains),copper*.81);
 vec3 candle=dye*vec3(1.,2.12,1.52)+vec3(.088,.019,.002);
 float pulse=1.+.029*sin(8.41*uTime+vPos.x)+.022*sin(14.71*uTime+.43*vPos.z);
 return dye*.092+candle*light*mix(.22,3.29*pulse,uEvening);
}
#endif
void main(){
 vec3 n=normalize(vNormal);
 if(!gl_FrontFacing)n=-n;
 vec3 gn=n;
 vec3 col=vTint*uTint;
 vec2 st=vUv*uTiling;
 if(uTiling>0.){
    vec3 tex;
    if(uTri>.5){
       vec3 b=pow(abs(n),vec3(2.15));b/=max(.001,dot(b,vec3(1.)));
       vec3 p=vPos*uTiling;
       tex=texture2D(uBase,p.zy).rgb*b.x+texture2D(uBase,p.xz).rgb*b.y+texture2D(uBase,p.xy).rgb*b.z;
       vec3 nx=texture2D(uDetail,p.zy).rgb*2.-1.,ny=texture2D(uDetail,p.xz).rgb*2.-1.,nz=texture2D(uDetail,p.xy).rgb*2.-1.;
       vec3 nd=vec3(0.,nx.y,nx.x)*b.x+vec3(ny.x,0.,ny.y)*b.y+vec3(nz.x,nz.y,0.)*b.z;
       n=normalize(gn+nd*uNormalAmp);
    }else{
       tex=texture2D(uBase,st).rgb;
       n=normalAt(vPos,gn,st,uDetail,uNormalAmp);
    }
    col*=mix(tex,vec3(dot(tex,vec3(.3,.55,.15))),uGray);
 }
 float occ=1.;
 if(uTri>1.5&&uTri<2.5){
   float moss=smoothstep(.39,.94,gn.y*.64+noise2(vPos.xz*1.6)*.44+.33*noise2(vPos.xz*.33));
   float grit=noise2(vPos.xz*13.);
   if(uTri>2.15){
     vec3 derivative=normalize(cross(dFdx(vPos),dFdy(vPos)));
     n=normalize(mix(n,derivative,.371));
     vec2 uv=vPos.xz+vPos.y*vec2(-.143,.153);
     float fracture=fbm2(uv*vec2(.81,.65));
     float lode=fbm2(uv*.157);
     float y=vPos.y+dot(vPos.xz,vec2(.133,-.213))+.63*fracture;
     float p=sin(y*1.858)+.42*sin(y*5.47+fracture*.9)+.24*cos(y*15.41+grit);
     float band=smoothstep(.76,1.32,p-.86*fracture);
     float seam=smoothstep(.25,.81,fracture);
     float wetStone=.67+.63*lode+.22*fracture-.31*band;
     vec3 q=mix(vec3(.048,.071,.096),vec3(.225,.182,.121),lode);
     vec3 detail=texture2D(uBase,vPos.xy*.38+vPos.zy*.47).rgb;
     float lum=clamp(dot(detail,vec3(.71,1.44,.68)),.1,1.3);
     wetStone*=.773+.62*lum;
     col=mix(col,q,.34)*wetStone;
     float cling=smoothstep(.59,.76,.48*lode+.56*fracture+.41*max(.0,gn.y)+.064*grit);
     float green=clamp(.57*moss+.88*cling,0.,1.);
     col=mix(col,mix(vec3(.018,.05,.013),vec3(.108,.171,.041),seam)*(.76+.54*grit),green);
     occ*=mix(.654,1.,seam);
   }else col=mix(col,col*vec3(.64,1.14,.24)*(.7+.5*grit),moss*mix(.78,.18,uCave));
 }
 float gloss=uGloss;
 float wet=0.;
 if(uAge>0.){
   vec2 q=vPos.xz+vPos.y*vec2(.54,-1.42);
   float patchTone=noise2(q*.73);
   float wash=noise2(q*4.78)*.65+noise2(q*17.)*.35;
   float grit=noise2(q*56.);
   float fine=1.-smoothstep(12.,44.,distance(cameraPosition,vPos));
   if(uAge<1.5){
     // Limewash thins near the sill and gathers soot under an overhang.
     float vein=fbm2(vPos.xz*4.69+vPos.y*.16);
     float down=smoothstep(.48,.75,vein);
     float f=fbm2(q*1.73);
     vec3 lichen=mix(vec3(.68,.523,.342),vec3(.239,.211,.123),down);
     float high=1.-smoothstep(.032,.432,min(abs(fract((vPos.y-.357)/3.14)-.9),.432));
     float dirt=smoothstep(.593,.752,.36*vein+.37*wash+.34*f+.073*grit+.096*high);
     col*=mix(vec3(1.09,1.06,.98),lichen,dirt*.74);
     col*=.79+.296*patchTone+.137*grit;
     occ*=.929+.066*f;
   }else if(uAge<3.5){
     // Caps have a burnt lip, edge chip and overlap every third metre.
     float cap=step(2.5,uAge);
     float u=vUv.y*(3.071+.12*cap)+.014*wash;
     float v=fract(u);
     float soft=clamp(fwidth(u),.019,.58);
     float dim=1.-smoothstep(.0,.057+soft,v);
     float rim=1.-smoothstep(.0,.04+soft,1.-v);
     float chip=step(.743,grit)*smoothstep(.066,.93,patchTone);
     float cell=hash(vec2(floor(vUv.x*4.),floor(u)));
     col*=mix(vec3(.99,.933,.89),vec3(.808,.891,.988),patchTone);
     col*=mix(.78,1.14,cell)*(.71+.43*wash+.13*grit);
     col*=1.+(.42*rim-.612*dim-.24*chip)*(1.-soft)*(.67+.33*cap);
     float garden=fbm2(q*.639)+.36*wash+.16*dim+.081*grit;
     float growth=smoothstep(.737,.96,garden)*smoothstep(.09,.81,gn.y);
     col=mix(col,mix(vec3(.035,.052,.015),vec3(.127,.132,.035),wash),growth*.78);
     occ*=.76+.278*gn.y;
     gloss*=.72+.23*rim-.47*growth;
     n=normalize(n+vec3(.0,.107*(rim-dim)*cap*fine,.0));
   }else if(uAge<4.5){
     // Exposed timber greys and splits along the grain.
     float grain=fbm2(vUv*vec2(32.,.63)+vPos.y*.025);
     float grooves=smoothstep(.641,.837,grain+.081*grit);
     float stain=smoothstep(.37,.78,.76*patchTone+.22*wash+.084*grit);
     vec3 grey=vec3(dot(col,vec3(.32,.52,.16)))*vec3(1.13,1.04,.94);
     col=mix(col,grey,.14+.53*stain);
     col*=(.71+.37*patchTone+.139*wash+.119*grit)*(1.-.39*grooves*fine);
   }else if(uAge<5.5){
     float h=distance(vPos.xz,uFlame.xz);
     float stain=1.-smoothstep(.36,1.73,h+.34*wash);
     col*=mix(vec3(1.),vec3(.348,.283,.231),stain)*(.691+.42*wash+.22*grit);
   }else if(uAge<6.5){
     float heat=1.-smoothstep(.58,1.33,length((vPos-uFlame)*vec3(1.,1.1,.938)));
     float ember=smoothstep(.4,.79,grit*.27+.77*wash);
     col*=1.-heat*.32;
     col+=vec3(1.,.086,.002)*heat*ember*(.3+.17*sin(17.*uTime+patchTone*97.));
   }else if(uAge<7.5){
     float tarnish=smoothstep(.526,.788,wash*.54+patchTone*.39+grit*.16);
     col=mix(col,col*vec3(.81,.284,.14),tarnish*.56);
     gloss*=.84+.28*wash-.31*tarnish;
   }else{
     float throwLine=sin((vPos.y+.0017*wash)*617.)*fine;
     float slip=smoothstep(.32,.65,noise2(vPos.xz*31.)+.16*grit);
     gloss*=.66+.27*slip+.084*throwLine;
     col*=.712+.356*wash+.076*throwLine+.26*grit;
     n=normalize(n+vec3(.0,.033*throwLine,.0));
   }
 }
 if(uTri>2.5){
    vec2 pt=vPos.xz+vec2(.56,1.31)*vPos.y;
    float lichen=fbm2(pt*7.85)*.7+noise2(pt*2.72)*.27+.14*noise2(pt*49.);
    float moss;
    if(uTri<3.5){
      float high=vPos.y-12.;
      float joint=1.-smoothstep(.006,.051,abs(fract((high+.83)/.28+.5)-.5)*.28);
      moss=smoothstep(.595,.75,lichen+.18*joint+.124*(1.-sat(high*1.6)));
      occ*=.46+.54*smoothstep(.0,.54,high);
      col*=.94+noise2(pt*92.)*.21;
      col*=mix(.39,1.,smoothstep(1.07,1.22,length(vPos.xz)));
    }else{
      float joint=1.-smoothstep(.005,.071,abs(fract((length(vPos.xz)-1.56)/.58+.5)-.5)*.58);
      moss=smoothstep(.654,.82,lichen+.177*joint);
      wet=puddles(vPos.xz)*(1.-moss);
      col*=1.-.39*wet;
      occ*=yard(vPos);
      gloss+=.285*wet;
    }
    col=mix(col,col*vec3(.39,.78,.14)*(.6+noise2(pt*111.)),moss);
 }
 occ*=footShade(vPos);
 #ifdef HUNG
    if(vPart>.5&&vPart<2.5){
       col=mix(col,vTint,.79);
       gloss=vPart<1.5?.26:.574;
    }
    if(vPart>3.5&&vPart<4.5){
       float flesh=1.-smoothstep(.002,.024,abs(vUv.x-.5));
       float branching=filament((vUv.y-.27*abs(vUv.x-.5))*6.,.039);
       col*=.932+.226*flesh+.132*branching;
    }else if(vPart>4.5){
       float dye=fbm2(vUv*vec2(17.,5.4));
       float line=filament(vUv.y*16.,.031);
       float warp=filament(vUv.x*86.,.132);
       float weft=filament(vUv.y*147.,.14);
       float worn=smoothstep(.57,.71,dye+.17*warp);
       vec3 dust=vec3(dot(col,vec3(.354,.61,.19)));
       col=mix(col,dust,.46*worn)*(.712+.096*warp+.093*weft+.453*dye);
       col*=1.+.163*line+.16*noise2(vUv*82.);
    }
 #endif
 if(uEmission<.001)weathering(vPos,gn,n,col,gloss,0.);
 vec3 c=shadeSurface(vPos,n,gn,col,gloss,occ,.0);
 if(uTri>3.5)c+=wetReflection(vPos,n,wet*(1.-uSurface.y));
 c*=mix(1.,occ,.51);
 #ifdef HUNG
    if(vPart<.5)c+=mulberryPaper(col,gn);
    if(vPart>3.5&&vPart<4.5)c+=col*uDirect*.204*sat(dot(-gn,uLight))*occ;
 #else
    c+=uEmission*col;
 #endif
 if(abs(uEmission-.113)<.002)c+=uEvening*col*vec3(2.1,1.86,.98);
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`,O2=`
attribute vec4 mask;
varying vec4 vWeights;
`+ko.replace("vUv=uv;","vUv=uv; vWeights=mask;"),W2=kt+cs+`
varying vec4 vWeights;
varying vec3 vPos,vNormal,vTint;
uniform sampler2D tGrass,tTrail,tEarth,tRock,tCobble,tGravel,nCobble,nRock,nTrail;
void main(){
 vec3 gn=normalize(vNormal);
 vec3 n=gn;
 vec2 xz=vPos.xz;
 float dirt=vWeights.x,pave=vWeights.y,shore=vWeights.z,grime=vWeights.w;
 float ld=distance(vPos,cameraPosition);
 float macro=noise2(xz*.25)*.57+noise2(xz*.067)*.43;
 float edge=noise2(xz*3.1)*.34-.17;
 float slope=1.-gn.y;
 float rock=smoothstep(.20,.58,slope+edge*.6);
 vec2 uv=xz*.273;
 vec3 meadow=texture2D(tGrass,uv).rgb;
 float lum=dot(meadow,vec3(.28,.63,.09));
 vec3 grass=vec3(lum)*mix(vec3(.176,.265,.084),vec3(.746,.852,.286),macro)*.92;
 vec3 soil=texture2D(tEarth,xz*.25).rgb;
 grass=mix(grass,soil*vec3(1.,1.11,.74),smoothstep(.05,.91,grime+(macro-.5)*.6));
 vec3 stone=texture2D(tTrail,xz*.3).rgb;
 vec3 cobble=texture2D(tCobble,xz*.234).rgb;
 vec3 shingle=texture2D(tGravel,xz*.33).rgb;
 // The shoulder erodes through the path in pockets. Combine large-scale
 // strata, loose aggregate and a world-space close-up detail octave.
 float wear=fbm2(xz*1.69);
 float stain=noise2(xz*7.62);
 float fragments=texture2D(tGravel,xz*.714).g;
 float grain=clamp(.67+fragments*2.28,.68,1.51);
 float breakup=.39*(wear-.46)+.28*(stain-.5)+edge*.5+.21*(grain-1.);
 float path=smoothstep(.043,.856,dirt+breakup);
 float paved=smoothstep(.061,.928,pave+breakup);
 float loose=smoothstep(.316,.697,wear+.14*stain+.17*(macro-.43));
 float wetShore=smoothstep(.13,.95,shore+breakup*1.16);
 vec3 gravel=mix(shingle*vec3(.65,.708,.57),soil*vec3(.74,.859,.67),.34*loose);
 vec3 c=mix(grass,gravel,wetShore*(.33+.5*loose));
 vec3 sand=mix(stone*vec3(.85,.72,.59),mix(soil*.78,shingle,loose),.16+.29*loose);
 float joint=1.-smoothstep(.26,.92,dirt);
 sand=mix(sand,gravel*vec3(.77,.81,.89),.63*joint+.26*wetShore);
 c=mix(c,mix(sand,cobble*vec3(1.026,1.114,1.176),paved),path);
 c*=mix(.66+.44*stain,grain,.57)+.34*(macro-.43);
 vec2 cragUV=vec2(abs(gn.x)>abs(gn.z)?vPos.z:vPos.x,vPos.y);
 cragUV+=vec2(cragUV.y*.102,-cragUV.x*.187);
 vec3 crag=texture2D(tRock,cragUV*.153).rgb;
 vec3 seams=texture2D(tRock,cragUV*.58).rgb;
 float wetRock=fbm2(cragUV*vec2(.42,.121));
 float lode=clamp(.42+dot(seams,vec3(.69,1.49,.83)),.39,1.41);
 crag=mix(crag,vec3(.061,.078,.075),.23)*mix(vec3(.68,.81,.78),vec3(1.04,1.,.88),wetRock);
 crag*=lode*(.71+.68*wetRock);
 float moss=smoothstep(.61,.88,.44*gn.y+.72*wetRock+.17*wear+.082*stain);
 crag=mix(crag,grass*vec3(.61,.86,.58),moss);
 c=mix(c,crag,rock);
 vec3 tn=texture2D(nTrail,xz*.25).xyz*2.-1.;
 vec3 cn=texture2D(nCobble,xz*.234).xyz*2.-1.;
 vec3 det=mix(tn*.96,cn*1.16,paved);
 vec3 detail=texture2D(nRock,xz*.68).xyz*2.-1.;
 det+=detail*(.25+.19*loose)*(1.-.5*paved);
 vec3 rn=texture2D(nRock,cragUV*.153).xyz*2.-1.;
 rn+=.51*(texture2D(nRock,cragUV*.58).xyz*2.-1.);
 n=normalize(gn+mix(det.xzy*vec3(.86,0.,.86),vec3(rn.x,rn.y,rn.x)*.88,rock));
 c*=vTint;
 float rainFilm=puddles(xz)*paved;
 c*=1.-rainFilm*.24;
 float gloss=(.083+.19*shore+.148*paved)+rainFilm*.41;
 weathering(vPos,gn,n,c,gloss,0.);
 float contact=footShade(vPos)*yard(vPos);
 vec3 lit=shadeSurface(vPos,n,gn,c,gloss,.95*contact,.0);
 lit+=wetReflection(vPos,n,rainFilm)*.73*(1.-uSurface.y);
 lit*=mix(1.,contact,.64);
 gl_FragColor=vec4(haze(lit,vPos),1.);
}
`,N1=`
uniform float uTime;
uniform vec4 uSurface;
uniform vec3 uPlayer;
attribute vec2 kind;
varying vec3 vPos,vNorm,vCol;
varying vec2 vTc,vKey;
void main(){
 vTc=uv;vKey=kind;
 #ifdef USE_INSTANCING
 vKey.y*=uv.y;
 #endif
 vec3 pos=position;
 vec3 normalDir=normal;
 vec3 tint=color;
 #ifdef USE_INSTANCING
 pos=(instanceMatrix*vec4(pos,1.)).xyz;
 normalDir=mat3(instanceMatrix)*normal;
 #endif
 #ifdef USE_INSTANCING_COLOR
 tint*=instanceColor;
 #endif
 vec3 p=(modelMatrix*vec4(pos,1.)).xyz;
 float wind=.46*sin(1.4*uTime+.5*p.x+.27*p.z)+.22*sin(3.1*uTime+.23*p.x+1.02*p.z)+.065*sin(4.7*uTime+p.x*2.9);
 float wt=vKey.y*(wind*(1.+.81*uSurface.z)+uSurface.z*.51);
 p+=vec3(wt,wt*.14,wt*.52);
 vec2 diff=p.xz-uPlayer.xz;
 if(kind.x>5.5&&abs(p.y-uPlayer.y)<1.25){
   float f=(1.-smoothstep(.0,.72,length(diff)))*vKey.y*2.7;
   p.xz+=diff*f;p.y-=f*.28;
 }
 vPos=p;vNorm=normalize(mat3(modelMatrix)*normalDir);vCol=tint;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Fl=`
uniform sampler2D tLeaf,tGrove,tFlower;
varying vec3 vPos,vNorm,vCol;
varying vec2 vTc,vKey;
vec4 readLeaf(){
 float k=floor(vKey.x+.1);
 float sub=mod(k,4.);
 vec2 xy=vec2(mod(sub,2.),1.-floor(sub*.5));
 vec2 uv=.5*(xy+mix(vec2(.012),vec2(.988),vTc));
 vec4 c;
 if(k<3.5)c=texture2D(tLeaf,uv);
 else if(k<7.5)c=texture2D(tGrove,uv);
 else c=texture2D(tFlower,uv);
 return c;
}
`,N2=kt+cs+Fl+`
void main(){
 vec4 t=readLeaf();
 float d=distance(cameraPosition,vPos);
 float cut=mix(.43,.24,smoothstep(7.,95.,d));
 if(t.a<cut)discard;
 // Open the foliage around the third-person sightline, preserving the far canopy.
 if(d<8.&&vKey.x<6.){
   vec3 toPlayer=uPlayer+vec3(0.,1.26,0.)-cameraPosition;
   float q=clamp(dot(vPos-cameraPosition,toPlayer)/max(.01,dot(toPlayer,toPlayer)),0.,1.);
   float mask=distance(vPos,cameraPosition+q*toPlayer);
   float show=smoothstep(.68,1.41,mask)*smoothstep(.34,1.06,d);
   if(show<1.&&hash(gl_FragCoord.xy)>.0+show)discard;
 }
 vec3 n=normalize(vNorm);
 vec3 col=t.rgb*vCol;
 col=mix(vec3(dot(col,vec3(.27,.61,.12))),col,vKey.x<6.?.86:.81);
 float occ=.64+.36*vTc.y;
 vec3 geo=n;
 float shine=.05;
 weathering(vPos,geo,n,col,shine,1.);
 vec3 c=shadeSurface(vPos,n,geo,col,shine,occ,.85);
 c+=col*vec3(.17,.126,.039)*pow(sat(dot(normalize(vPos-cameraPosition),uLight)),4.)*uSun;
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`,Io=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Q2=`
uniform sampler2D inputTex;
uniform vec2 axis;
uniform float threshold;
varying vec2 vUv;
vec3 tap(vec2 q){
 vec3 c=texture2D(inputTex,q).rgb;
 // A non-finite HDR outlier must never propagate across the two filters.
 if(any(isnan(c))||any(isinf(c)))return vec3(0.);
 float br=max(c.r,max(c.g,c.b));
 return c*smoothstep(threshold*.65,threshold+.001,br);
}
void main(){
 vec3 sum=tap(vUv)*.227027;
 sum+=(tap(vUv+axis*1.3846)+tap(vUv-axis*1.3846))*.316216;
 sum+=(tap(vUv+axis*3.2308)+tap(vUv-axis*3.2308))*.070270;
 gl_FragColor=vec4(sum,1.);
}
`,I2=`
uniform sampler2D inputTex,depthTex,bloomTex,airTex;
uniform vec2 airCell;
uniform float airEnabled;
uniform float intensity,bloomAmount,vignette,exposure,damage,quality,cave;
uniform vec2 pixel,clipRange,lens;
uniform vec3 sunUV;
varying vec2 vUv;
float depth(vec2 q){
 float d=textureLod(depthTex,q,0.).r;
 return clipRange.x*clipRange.y/max(.001,clipRange.y-d*(clipRange.y-clipRange.x));
}
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 aa(vec2 uv,vec3 c){
 vec3 a=texture2D(inputTex,uv+pixel*vec2(-1.,-1.)).rgb;
 vec3 b=texture2D(inputTex,uv+pixel*vec2(1.,-1.)).rgb;
 vec3 d=texture2D(inputTex,uv+pixel*vec2(-1.,1.)).rgb;
 vec3 e=texture2D(inputTex,uv+pixel*vec2(1.,1.)).rgb;
 float ia=luma(a),ib=luma(b),id=luma(d),ie=luma(e),ic=luma(c);
 float lo=min(ic,min(min(ia,ib),min(id,ie)));
 float hi=max(ic,max(max(ia,ib),max(id,ie)));
 // Retain fine textile, tile and foliage contrast under subpixel AA.
 vec3 soft=(a+b+d+e)*.25;
 float ratio=(hi-lo)/max(.08,hi);
 float sharp=smoothstep(.023,.163,ratio)*(1.-smoothstep(.491,.931,ratio));
 vec3 enhance=clamp(c-soft,-.41*c,.43*c)*sharp*(quality>1.5?.41:.29);
 if(hi-lo<max(.018,hi*.19))return c+enhance;
 vec2 dir=vec2(id+ie-ia-ib,ia+id-ib-ie);
 dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+max(.006,(ia+ib+id+ie)*.03125)),vec2(-6.),vec2(6.))*pixel;
 vec3 c0=.5*(texture2D(inputTex,uv+dir*.167).rgb+texture2D(inputTex,uv-dir*.167).rgb);
 vec3 c1=c0*.5+.25*(texture2D(inputTex,uv+dir*.5).rgb+texture2D(inputTex,uv-dir*.5).rgb);
 return mix(c, (luma(c1)<lo||luma(c1)>hi)?c0:c1,.31+.48*smoothstep(.23,.96,ratio))+enhance;
}
`+H2+`
// Sensor-scaled circle of confusion. A nearby silhouette must not bleed
// into the background as the focus passes from speaker to listener.
vec3 defocus(vec2 uv,float z,vec3 center){
 if(lens.y<.001)return center;
 float focus=lens.x>0.?lens.x:depth(vec2(.5));
 float coc=clamp(abs(focus/z-1.)-.058,0.,1.42);
 float r=clamp(coc*lens.y*.0077/pixel.y,0.,15.);
 if(r<.43)return center;
 float sum=.91;
 vec3 light=center*sum;
 float n=quality<.5?9.:21.;
 vec2 dir=vec2(.754,.657);
 for(int i=0;i<21;i++){
   if(float(i)>=n)break;
   vec2 q=uv+pixel*r*sqrt((float(i)+.21)/n)*dir;
   float d=depth(q);
   float valid=smoothstep(.052,.316,abs(focus/d-1.)+.061)+.017;
   vec3 col=textureLod(inputTex,q,.0).rgb*diskContact(q,d);
   float gain=min(.46,luma(col)*.36);
   float w=mix(1.,valid,smoothstep(.18,.5,coc))*(1.+gain);
   light+=w*col;sum+=w;
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 return mix(center,light/sum,smoothstep(.38,1.76,r));
}
vec3 film(vec3 x){
 x=max(vec3(0.),x);
 // Soft shoulder, keeping greens and mid-tone wood intact.
 return (x*(1.99*x+.145))/(x*(1.91*x+.826)+.193);
}
void main(){
 vec2 uv=vUv;
 float z=depth(uv);
 vec3 c=texture2D(inputTex,uv).rgb;
 if(quality>.5)c=aa(uv,c);
 vec2 visibilityMask=visibility(z);
 c*=visibilityMask.x*visibilityMask.y;
 c=defocus(uv,z,c);
 vec3 glow=texture2D(bloomTex,uv).rgb;
 c+=glow*bloomAmount;
 if(airEnabled>.5){
   vec3 amount=vec3(.0);
   float weight=0.,point=log2(z+1.)/11.;
   for(int i=0;i<5;i++){
     vec2 u=vec2(i==1?1.:i==2?-1.:0.,i==3?1.:i==4?-1.:0.);
     vec4 haze=texture2D(airTex,uv+u*airCell*.83);
     float diff=haze.w-point;
     float a=(i==0?1.6:1.)/(1.+diff*diff*2200.);
     amount+=haze.rgb*a;weight+=a;
   }
   c+=min(1.,weight)*amount/max(.00001,weight);
 }
 if(intensity>.01&&sunUV.z>.0){
   vec2 delta=sunUV.xy-uv;
   float ds=length(delta);
   float beam=0.;
   float jitter=fract(dot(gl_FragCoord.xy,vec2(.37,.618)));
   for(int i=0;i<16;i++){
     float t=(float(i)+jitter)/16.;
     vec2 coord=uv+delta*.62*t;
     beam+=smoothstep(.72,1.48,luma(textureLod(bloomTex,clamp(coord,vec2(.001),vec2(.999)),0.).rgb))*(1.-t);
   }
   c+=vec3(1.,.82,.54)*intensity*(.009*beam+.012)*exp(-ds*2.31);
 }
 vec2 v=(uv-.5)*vec2(1.2,1.);
 float border=dot(v,v);
 c*=1.-.29*vignette*border;
 c=film(c*exposure);
 // Subtle cool shadows and a warm shoulder under daylight.
 float light=luma(c);
 float day=smoothstep(.06,.61,light);
 vec3 grade=mix(vec3(.95,.994,1.04),vec3(1.027,1.014,.978),day);
 c=mix(vec3(light),c,1.067)*mix(grade,vec3(1.),cave*.77);
 c+=vec3(.44,-.05,-.06)*damage*smoothstep(.05,.51,border);
 c=pow(max(vec3(0.),c),vec3(1./2.2));
 c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.003;
 gl_FragColor=vec4(c,1.);
}
`,Y2=`
uniform highp sampler2DShadow uCloseMap, uFarMap;
uniform mat4 uCloseProj,uFarProj,worldRay;
uniform sampler2D depthTex;
uniform vec3 eye,uDirect,uLight;
uniform float uQuality,uSun,uRain,uTime;
uniform vec2 uClip;
varying vec2 vUv;
void main(){
 float d=textureLod(depthTex,vUv,0.).r;
 float z=uClip.x*uClip.y/max(.001,uClip.y-d*(uClip.y-uClip.x));
 vec3 v=(worldRay*vec4(vUv*2.-1.,1.,1.)).xyz;
 float len=length(v);
 vec3 dir=v/len;
 float endDist=min(76.,z*len);
 vec3 origin=(uCloseProj*vec4(eye,1.)).xyz*.5+.5;
 vec3 origin2=(uFarProj*vec4(eye,1.)).xyz*.5+.5;
 vec3 step1=(uCloseProj*vec4(dir,0.)).xyz*.5;
 vec3 step2=(uFarProj*vec4(dir,0.)).xyz*.5;
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float sum=0.;
 float k=uQuality>2.5?44.:uQuality>1.5?32.:20.;
 float ds=endDist/k;
 for(int j=0;j<44;j++){
    if(float(j)>=k)break;
    float t=(float(j)+jitter)*ds;
    vec3 a=origin+step1*t;
    vec3 b=origin2+step2*t;
    float vis=0.;
    if(max(abs(a.x-.5),abs(a.y-.5))<.494)vis=texture(uCloseMap,a);
    else if(max(abs(b.x-.5),abs(b.y-.5))<.494)vis=texture(uFarMap,b);
    float weight=1./(1.+.044*t+.00083*t*t);
    sum+=vis*weight*ds;
 }
 float forward=max(0.,dot(dir,uLight));
 float phase=.256+.938*pow(forward,3.1)+3.56*pow(forward,14.);
 vec3 c=uDirect*sum*phase*.00108*uSun*(.45+.55*smoothstep(4.,23.,endDist));
 gl_FragColor=vec4(c,log2(z+1.)/11.);
}
`,$2=kt+`
attribute vec4 root,variant;
uniform float reach;
varying vec2 st;
varying vec4 atlas,tree,habitat;
varying vec3 pos,side,upper,N;
void main(){
 vec3 delta=cameraPosition-root.xyz;
 float distanceToEye=length(delta*vec3(1.,.61,1.));
 float h=root.w;
 float species=floor(variant.z/3.);
 float ink=1.-smoothstep(.721*reach,reach,distanceToEye);
 tree=vec4(species,variant.y,variant.w,ink);
 if(ink<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
 float breeze=sin(root.x*.69+root.z*.83-uTime*1.72)*.63+.31*cos(root.z*1.87+uTime*2.31);
 breeze+=uSurface.z*(1.41+1.22*breeze);
 float phase=variant.x*6.283185;
 st=uv;
 vec3 center=root.xyz+vec3(0.,h*.5,0.);
 vec3 dir=normalize(cameraPosition-center);
 side=normalize(vec3(dir.z+.00001,0.,-dir.x));
 upper=dir.y<0.?vec3(0.,1.,0.):cross(dir,side);
 pos=center+(side*position.x+upper*position.y)*h*1.40;
 float heading=mod((atan(dir.x,dir.z)+phase)*(6./6.2831853),6.);
 float pitch=asin(clamp(dir.y,0.,1.))*(2./1.57079633);
 atlas=vec4(heading,pitch,variant.z,dir.y);
 pos.x+=h*breeze*.008*uv.y*uv.y;
 N=dir;
 vec3 local=(pos-root.xyz)/h;
 float form=species==4.?4.56:species==1.?3.95:2.23;
 habitat=vec4(local.x*form,(local.y-.61)*2.31,local.z*form,local.y);
 tree.y*=sunVisibility(root.xyz);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,K2=kt+Tl+`
varying vec2 st;
varying vec4 atlas,tree,habitat;
varying vec3 pos,side,upper,N;
uniform sampler2D uAtlas;
  vec4 samplePose(float heading,float pitch){
    vec2 q=st-.5;
    float theta=pitch*(1.57079633/2.);
    float lean=max(.0,atlas.w);
    // At high elevation the whole crown rotates into plan view. The root
    // stays in contact with its slope while the upper part changes pose.
    float spin=(atlas.x-heading)*6.2831853/6.*sin(theta);
    q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
    q.y+=(sqrt(max(.0,1.-lean*lean))-cos(theta))*(.5/1.400)*
         (1.-smoothstep(.1,.49,st.y))*(1.-smoothstep(.54,1.,lean));
    float row=mod(heading,6.)+pitch*6.;
    vec2 at=vec2(atlas.z,17.-row);
    vec4 raw=texture2D(uAtlas,(at+clamp(q+.5,.004,.996))/vec2(15.,18.),-.77);
    raw.rg=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*(raw.rg-.5*raw.a)+.5*raw.a;
    return raw;
  }
  // Blend the silhouettes in premultiplied space, favouring the
  // better-covered view on the edge of a branch.
  vec4 joinViews(vec4 a,vec4 b,float t){
    return mix(a,b,t+(b.a-a.a)*t*(1.-t)*.57);
  }
  vec4 pose(float pitch){
    float a=floor(atlas.x),blend=smoothstep(.323,.677,fract(atlas.x));
    vec4 p=samplePose(a,pitch);
    if(blend>.003)p=joinViews(p,samplePose(a+1.,pitch),blend);
    return p;
  }

void main(){
 float slope=min(2.,atlas.y);
 float lo=floor(slope),blend=smoothstep(.157,.843,fract(slope));
 vec4 b=pose(lo);
 if(blend>.003)b=joinViews(b,pose(lo+1.),blend);
 if(b.a<.27+(1.-tree.w)*.74)discard;
 b.rgb/=max(.001,b.a);
 vec2 normal=clamp(2.*b.rg-1.,-1.,1.);
 vec3 n=normalize(side*normal.x+upper*normal.y+N*sqrt(max(.0,1.-dot(normal,normal))));
 float value=clamp((b.b-.339)/.657,.19,1.);
 float bark=1.-smoothstep(.164,.296,b.b);
 float type=tree.x,lit=tree.y,variation=tree.z;
 vec3 pigment=mix(vec3(.179,.316,.204),vec3(.516,.589,.218),variation);
 if(type==1.)pigment=mix(vec3(.124,.224,.191),vec3(.318,.433,.249),variation);
 if(type==2.)pigment=mix(vec3(.859,.354,.497),vec3(1.,.841,.82),variation);
 if(type==3.)pigment=mix(vec3(.117,.262,.199),vec3(.367,.458,.197),variation);
 if(type==4.)pigment=mix(vec3(.259,.417,.211),vec3(.577,.693,.252),variation);
 float exposure=clamp(dot(n,uLight)*.68+.32,.0,1.);
 float thin=clamp(dot(-uLight,N),.0,1.);
 float height=smoothstep(.205,.97,habitat.w);
 float luminous=(.36+value*.962)*(.79+.19*height+.16*smoothstep(-.28,.64,dot(habitat.xyz,uLight)));
 vec3 leaf=pigment*pigment*luminous*luminous;
 float rim=smoothstep(.16,.86,n.y*.47+.43*height+.32*value);
 float dust=max(uSurface.y,smoothstep(121.,168.,pos.y))*rim*(.37+.62*height)*(.80+.17*variation);
 leaf=mix(leaf,vec3(.824,.916,1.)*(.41+.59*luminous),dust);
 vec3 sky=vec3(.268,.397,.523)*(.798+.29*n.y)*skyFill;
 vec3 direct=vec3(1.25,1.177,.841)*exposure*lit;
 direct+=vec3(.273,.287,.119)*thin*thin*lit*value*exposure;
 direct*=keyLight;
 vec3 c=leaf*(sky+direct)+skyFill*vec3(.004,.006,.008);
 vec3 stem=vec3(.102,.063,.04)*(.82+.44*value)*(sky*.76+direct);
 c=mix(c,stem,bark)*(.35+.75*smoothstep(.21,.91,habitat.w));
 gl_FragColor=vec4(airPath(c,pos),1.);
}
`;function _2(n,e,t){const s={value:518},o=new Me({name:"松岭 · 远林",vertexShader:$2,fragmentShader:K2,uniforms:{...n.uniforms,reach:s,uAtlas:{value:n.maps.canopy},skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight}}),i=new rs,a=se(82457),r=102.4,c=4/7.5,l=[];for(let d=0;d<12;d++)for(let p=0;p<12;p++){const f=(p-5.5)*r,u=(d-5.5)*r;if(Math.max(Math.abs(f),Math.abs(u))<107||Math.hypot(f,u)>695)continue;const b=[],m=[];let g=360,v=-20;for(let x=0;x<2800;x++){const M=p*192+3+Math.floor(a()*186),S=d*192+3+Math.floor(a()*186),q=(M-1152)*c,F=(S-1152)*c;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const A=M+S*2304,L=t[A]/7.5;if(L>151||L<4)continue;const C=(t[A-2]-t[A+2])/16,B=(t[A-4608]-t[A+4608])/16,E=Math.sqrt(C*C+B*B);if(E>1.94)continue;const O=bt(.046*q,.041*F),I=bt(.015*q,.013*F),Q=D(.79+I*.46+.72*O)*j(1.9,.53,E)*j(149,97,L);if(a()>Q)continue;const $=.52*ze(q*.023,F*.037)+.35*a()+.006*L,H=$>.64?1:$>.25?3:$<-.28&&L<60?2:$<.01?4:0,W=(H===1?7.6:H===3?6.6:H===2?4.5:6.1)*(.57+.22*O+.69*a())*j(1.92,.12,E)+1.51,X=D(.31+.28*a()+.31*I+.23*ze(q*.16,F*.13));b.push(q,L-.35-.59*E,F-32,W),m.push(a(),D(.71+.38*C+.12*B,.5,1),3*H+Math.floor(a()*3),X),g=Math.min(g,L),v=Math.max(v,L+W)}if(!m.length)continue;const w=new Di;for(const x of["position","uv"])w.setAttribute(x,i.getAttribute(x));w.setIndex(i.index),w.setAttribute("root",new as(new Float32Array(b),4)),w.setAttribute("variant",new as(new Float32Array(m),4)),w.instanceCount=b.length/4,w.boundingSphere=new dn(y(f,(v+g)*.5,u-32),Math.hypot(r*.73+9,(v-g)*.5+3));const z=new Kt(w,o);z.name="石井村 · 远林",z.renderOrder=9,e.add(z),l.push(w)}let h=-1;return()=>{if(h!==n.quality){h=n.quality,s.value=h===0?343:h===1?441:572;for(const d of l)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function X2(){const n=await fetch(Bi("objects/highlands.bin"));if(!n.ok)throw Error("群山数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer()),s=2304,o=s*s;if(t.length!==o*2)throw Error("群山数据不完整");const i=new Float32Array(o);for(let a=0;a<o;){let r=0;for(let c=0;c<s;c++,a++){const l=t[a]+(t[a+o]<<8);r=r+(l>>1^-(l&1))&65535,i[a]=r*.05}}return i}const Z2=`
varying vec3 location,geo;
varying float convex,alt;
uniform sampler2D uGroundField;
float elevation(ivec2 p){
 return texelFetch(uGroundField,clamp(p,ivec2(0),ivec2(2303)),0).r;
}
void main(){
 vec3 point=(modelMatrix*vec4(position,1.)).xyz;
 ivec2 st=ivec2(floor((point.xz+vec2(0.,32.))*1.875+1152.5));
 float h=elevation(st);
 float a=elevation(st+ivec2(-2,0)),b=elevation(st+ivec2(2,0));
 float c=elevation(st+ivec2(0,-2)),d=elevation(st+ivec2(0,2));
 float r=max(abs(point.x),abs(point.z+32.));
 geo=normalize(vec3(a-b,16.,c-d));
 convex=clamp(.55+(h-(a+b+c+d)*.25)/32.,0.,1.);
 alt=h;
 point.y=h/7.5-7.*(1.-smoothstep(174.2,176.2,r));
 location=point;
 gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,J2=kt+Tl+`
uniform sampler2D schist,schistN,scree,screeN;

varying vec3 location,geo;
varying float convex,alt;
void main(){
  vec3 slope=normalize(geo);
  vec2 p=location.xz*7.5;
  vec2 wall=vec2(dot(p,vec2(.717,-.698)),alt*.862+dot(p,vec2(.187,.192)));
  vec3 fracture=texture2D(schist,wall*.0078).rgb;
  vec3 rc=texture2D(schist,p*.0028).rgb;
  vec3 turf=texture2D(scree,p*.009).rgb;
  vec2 normalA=texture2D(schistN,wall*.0078).rg*2.-1.;
  vec2 normalB=texture2D(screeN,p*.009).rg*2.-1.;
  float grain=fbm2(p*.018);
  float face=1.-smoothstep(.34,.96,slope.y);
  vec3 n=normalize(slope+vec3(normalA.x,normalA.y,-normalA.x)*(.17*face)+vec3(normalB.x,.0,normalB.y)*.137);
  float layer=alt*.113+dot(p,vec2(.036,-.038))+fracture.g*13.8+rc.r*4.1;
  float band=sin(layer)+.66*sin(layer*2.41+fracture.g*4.7)+.29*sin(layer*6.51+grain*2.1);
  float fissure=abs(sin(wall.x*.337+alt*.067+6.*rc.r+2.*fracture.g));
  float bedding=sat(.39+(rc.r-.22)*1.44+(grain-.41)*.63+(convex-.45)*.45+band*.038);
  vec3 rock=mix(vec3(.129,.157,.202),vec3(.486,.461,.421),bedding);
  rock*=(.695+.04*band+.69*fracture.r)*(.63+.37*smoothstep(.0,.138,fissure));
  float forest=smoothstep(.34,.71,grain+.25*slope.y)*smoothstep(.13,.73,n.y);
  vec3 grass=mix(vec3(.281,.301,.144),vec3(.044,.106,.053),forest)*(.54+1.66*turf.g);
  float clear=smoothstep(832.,1346.,alt-237.*grain);
  vec3 c=mix(grass,rock,max(clear,max(face,.43*convex)));
  float drift=(grain-.49)*472.+(rc.r-.24)*369.+(fracture.g-.27)*156.;
  float snow=smoothstep(953.,1125.,alt-(1.-n.y)*1056.+drift);
  snow=max(snow,uSurface.y*smoothstep(.3,.88,n.y+.21*(grain-.5)));
  float diff=max(dot(n,uLight),0.);
  float sh=sunVisibility(location);
  float occlusion=.64+.51*convex;

  vec3 sun=keyLight*diff*sh;
  vec3 scatter=skyFill*vec3(.189,.262,.396)*(.61+.52*n.y);
  vec3 light=scatter+sun*vec3(1.058,.996,.891);
  vec3 crystal=vec3(.259,.388,.624)*skyFill*(.63+.42*n.y)+vec3(1.22,1.11,.987)*sun;
  vec3 col=mix(light*c,crystal*vec3(.954,.986,1.)*(.94+grain*.19),snow)*occlusion;
  gl_FragColor=vec4(airPath(col,location),1.);
}
`;function e3(n,e){const t=new Me({name:"雪岭 · 远山",vertexShader:Z2,fragmentShader:J2,uniforms:{...n.uniforms,skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight,schist:{value:n.maps.schist},schistN:{value:n.maps["schist.nor"]},scree:{value:n.maps.feldspar},screeN:{value:n.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(d=>{const p=new rs(o,o,d,d);return p.rotateX(-Math.PI/2),p}),a=[],r=n.air.source.image.data,c=2304/s;for(let d=0;d<s;d++)for(let p=0;p<s;p++){const f=(p+.5-s*.5)*o,u=(d+.5-s*.5)*o;if(Math.max(Math.abs(f),Math.abs(u))+o*.5<168)continue;let b=360,m=-2;for(let w=0;w<c;w+=2)for(let z=0;z<c;z+=2){const x=r[(d*c+w)*2304+p*c+z]/7.5;b=Math.min(b,x),m=Math.max(m,x)}const g=i.map(w=>{const z=new m0;return z.setAttribute("position",w.getAttribute("position")),z.setIndex(w.index),z.boundingSphere=new dn(new _e(0,(m+b)*.5,0),Math.hypot(o*.71,12+(m-b)*.5)),z}),v=new Kt(g[3],t);v.position.set(f,0,u-32),v.renderOrder=8,v.name="石井村 · 雪岭",v.userData.charts=g,e.add(v),a.push(v)}const l=_2(n,e,r);let h=-1;return()=>{l();const d=n.quality;if(d!==h){h=d;for(const p of a)p.geometry=p.userData.charts[h]}}}var Mn=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?r(e):r(n),i,a=WebAssembly.instantiate(o,{}).then(function(g){i=g.instance,i.exports.__wasm_call_ctors()});function r(g){for(var v=new Uint8Array(g.length),w=0;w<g.length;++w){var z=g.charCodeAt(w);v[w]=z>96?z-97:z>64?z-39:z+4}for(var x=0,w=0;w<g.length;++w)v[x++]=v[w]<60?s[v[w]]:(v[w]-60)*64+v[++w];return v.buffer.slice(0,x)}function c(g,v,w,z,x,M,S){var q=g.exports.sbrk,F=z+3&-4,A=q(F*x),L=q(M.length),C=new Uint8Array(g.exports.memory.buffer);C.set(M,L);var B=v(A,z,x,L,M.length);if(B==0&&S&&S(A,F,x),w.set(C.subarray(A,A+z*x)),q(A-q(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],p=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(w){var z=w.data;v.pending-=z.count,v.requests[z.id][z.action](z.value),delete v.requests[z.id]},v}function u(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),w=new Blob([v],{type:"text/javascript"}),z=URL.createObjectURL(w),x=d.length;x<g;++x)d[x]=f(z);for(var x=g;x<d.length;++x)d[x].object.postMessage({});d.length=g,URL.revokeObjectURL(z)}function b(g,v,w,z,x){for(var M=d[0],S=1;S<d.length;++S)d[S].pending<M.pending&&(M=d[S]);return new Promise(function(q,F){var A=new Uint8Array(w),L=++p;M.pending+=g,M.requests[L]={resolve:q,reject:F},M.object.postMessage({id:L,count:g,size:v,source:A,mode:z,filter:x},[A.buffer])})}function m(g){var v=g.data;if(!v.id)return self.close();self.ready.then(function(w){try{var z=new Uint8Array(v.count*v.size);c(w,w.exports[v.mode],z,v.count,v.size,v.source,w.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:z},[z.buffer])}catch(x){self.postMessage({id:v.id,count:v.count,action:"reject",value:x})}})}return{ready:a,supported:!0,useWorkers:function(g){u(g)},decodeVertexBuffer:function(g,v,w,z,x){c(i,i.exports.meshopt_decodeVertexBuffer,g,v,w,z,i.exports[l[x]])},decodeIndexBuffer:function(g,v,w,z){c(i,i.exports.meshopt_decodeIndexBuffer,g,v,w,z)},decodeIndexSequence:function(g,v,w,z){c(i,i.exports.meshopt_decodeIndexSequence,g,v,w,z)},decodeGltfBuffer:function(g,v,w,z,x,M){c(i,i.exports[h[x]],g,v,w,z,i.exports[l[M]])},decodeGltfBufferAsync:function(g,v,w,z,x){return d.length>0?b(g,v,w,h[z],l[x]):a.then(function(){var M=new Uint8Array(g*v);return c(i,i.exports[h[z]],M,g,v,w,i.exports[l[x]]),M})}}})();const Cr={plain:{gloss:.038},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{map:"cloth",scale:1.626,normal:.39,gloss:.083,gray:1,brightness:2.373,emission:.339},ceramic:{map:"rock",normal:.183,gray:.935,scale:.96,brightness:3.08,gloss:.69},produce:{map:"lime",scale:2.19,normal:.32,gray:.98,brightness:4.34,gloss:.154},vines:{map:"moss",scale:1.23,normal:.41,gloss:.114,gray:.972,brightness:5.64},awning:{map:"cloth",scale:1.78,normal:.59,gloss:.065,gray:1,brightness:2.32},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function Al(n,e){if(!Cr[e])throw new Error("Unknown material "+e);return n.material(e,Cr[e])}const N=(n=0,e=0,t=0)=>new Ve().setFromEuler(new io(n,e,t,"YXZ")),Lo=(n=0)=>typeof n=="number"?new Ve().setFromAxisAngle(y(0,1,0),n):n instanceof io?new Ve().setFromEuler(n):n,t3=new r0;function K(n=16777215,e=1){return new r0(n).multiplyScalar(e)}function Ze(n,e){return new Ts(n,e)}class H0{p=[];c=[];uv=[];idx=[];pins;parts;fasten(e,t,s){const o=this.parts??=[],i=this.pins??=[];for(let a=o.length;a<this.start;a++)o.push(s),i.push(e.x,e.y,e.z,t)}drape(e,t){const s=this.parts??=[],o=this.pins??=[],i=s.length;for(let a=i;a<this.start;a++){const r=3*(i+(a-i)%e);s.push(5),o.push(this.p[r],this.p[r+1],this.p[r+2],t)}}vertex(e,t,s,o,i,a=16777215,r=1){const c=t3.set(a);return this.c.push(c.r*r,c.g*r,c.b*r),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new m0;if(this.parts&&this.pins){if(this.parts.length!==this.start)throw new Error("Unbound wind geometry");e.setAttribute("hinge",Ze(this.pins,4)),e.setAttribute("part",Ze(this.parts,1))}return e.setAttribute("position",Ze(this.p,3)),e.setAttribute("uv",Ze(this.uv,2)),e.setAttribute("color",Ze(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function Pl(n,e=1){return e&&n.layers.enable(e),n}function ls(n,e,t,s=1){const o=new Kt(n,e);return Pl(o,s),t.add(o),o}const Q1=y(1,0,0),s3=y(0,1,0),I1=y(0,0,1),Ii=y(),Yi=y();class ot{constructor(e=1){this.shadow=e}shadow;at=y();q=N();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const a=new ot(i);return a.at=this.point(e,t,s),a.q=this.q.clone().multiply(Lo(o)),a.buckets=this.buckets,a}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new H0,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,a,r,c=1){return Ii.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(Ii.x,Ii.y,Ii.z,i,a,r,c)}patch(e,t,s,o,i,a=1,r=1,c,l=!1){const h=this.shape(e),d=h.start;for(let p=0;p<=o;p++)for(let f=0;f<=s;f++){const u=f/s,b=p/o;if(i(u,b,Yi),this.push(h,Yi.x,Yi.y,Yi.z,u*a,b*r,t,c?c(u,b):1),f&&p){const m=d+p*(s+1)+f,g=m-s-2;l?h.quad(g,m-1,m,g+1):h.quad(g,g+1,m,m-1)}}}panel(e,t,s,o,i,a=16777215,r=e.distanceTo(t),c=e.distanceTo(o),l=1){const h=this.shape(i),d=h.start;this.push(h,e.x,e.y,e.z,0,0,a,l),this.push(h,t.x,t.y,t.z,r,0,a,l),this.push(h,s.x,s.y,s.z,r,c,a,l),this.push(h,o.x,o.y,o.z,0,c,a,l),h.quad(d,d+1,d+2,d+3)}box(e,t,s,o,i,a,r,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const d=this.shape(r),p=e-o/2,f=e+o/2,u=t-i/2,b=t+i/2,m=s-a/2,g=s+a/2;let v=d.start;const w=(z,x,M,S,q,F=1)=>h.push(d,z,x,M,S,q,c,F);w(p,u,g,0,0,.9),w(f,u,g,o,0,.9),w(f,b,g,o,i),w(p,b,g,0,i),w(f,u,m,0,0,.9),w(p,u,m,o,0,.9),w(p,b,m,o,i),w(f,b,m,0,i),w(f,u,g,0,0,.9),w(f,u,m,a,0,.9),w(f,b,m,a,i),w(f,b,g,0,i),w(p,u,m,0,0,.9),w(p,u,g,a,0,.9),w(p,b,g,a,i),w(p,b,m,0,i),w(p,b,g,0,0),w(f,b,g,o,0),w(f,b,m,o,a),w(p,b,m,0,a),w(p,u,m,0,0,.63),w(f,u,m,o,0,.63),w(f,u,g,o,a,.63),w(p,u,g,0,a,.63);for(let z=0;z<6;z++,v+=4)d.quad(v,v+1,v+2,v+3);return this}beam(e,t,s,o,i,a=16777215){const r=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new Ve().setFromUnitVectors(s3,c.clone().normalize());this.box(r.x,r.y,r.z,s,c.length(),o,i,a,l)}rod(e,t,s,o,i,a=16777215,r=9,c=!0){const l=this.shape(i),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const p=h.clone().cross(Math.abs(h.z)>.92?Q1:I1).normalize(),f=h.clone().cross(p),u=l.start;for(let b=0;b<=r;b++){const m=b/r*G,g=T(m),v=k(m),w=p.x*g+f.x*v,z=p.y*g+f.y*v,x=p.z*g+f.z*v;if(this.push(l,e.x+w*s,e.y+z*s,e.z+x*s,m*s,0,a,.88),this.push(l,t.x+w*o,t.y+z*o,t.z+x*o,m*s,d,a),b){const M=u+b*2;l.quad(M-2,M,M+1,M-1)}}if(c)for(let b=0;b<2;b++){const m=b?t:e,g=b?o:s;if(g<=0)continue;const v=l.start;for(let w=0;w<r;w++){const z=w/r*G,x=T(z)*g,M=k(z)*g;this.push(l,m.x+p.x*x+f.x*M,m.y+p.y*x+f.y*M,m.z+p.z*x+f.z*M,x,M,a),w>1&&(b?l.idx.push(v,v+w-1,v+w):l.idx.push(v,v+w,v+w-1))}}}cyl(e,t,s,o,i,a,r=16777215,c=12,l=o,h=!0){this.rod(y(e,t-i/2,s),y(e,t+i/2,s),o,l,a,r,c,h)}ball(e,t,s,o,i,a,r,c=16777215,l=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(r,c,l,Math.max(4,Math.round(l*.63)),(p,f,u)=>{const b=(p-.5)*G,m=(f-.5)*P;u.set(e+o*k(b)*T(m),t+i*k(m),s+a*T(b)*T(m))},G*o,P*i,(p,f)=>.7+.3*f)}loft(e,t,s=16777215,o=20,i,a=[-P,P]){const r=this.shape(t),c=r.start,l=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[p,f,u=f,b=0,m=0]=e[d];d&&(h+=Math.hypot(p-e[d-1][0],f-e[d-1][1]));for(let g=0;g<=o;g++){const v=R(a[0],a[1],g/o),w=y(b+f*k(v),p,m+u*T(v)),z=i?.(w,v,d);if(this.push(r,w.x,w.y,w.z,v*l,h,s,z===void 0?1:z),d&&g){const x=c+d*(o+1)+g,M=x-o-2;r.quad(M,M+1,x,x-1)}}}}ring(e,t,s,o,i,a,r,c=16777215,l=24,h=6){this.patch(r,c,l,h,(d,p,f)=>{const u=G*d,b=p*G;f.set(e+k(u)*(o+T(b)*a),t+k(b)*a,s+T(u)*(i+T(b)*a))},o*G,G*a)}tube(e,t,s,o=16777215,i=6){const a=this.shape(s),r=a.start,c=y();let l=y(),h=y(),d=0;for(let p=0;p<e.length;p++){const f=e[p],u=e[Math.min(e.length-1,p+1)].clone().sub(e[Math.max(0,p-1)]).normalize();p?d+=f.distanceTo(e[p-1]):l.copy(u).cross(Math.abs(u.z)>.95?Q1:I1).normalize(),h.crossVectors(u,l).normalize(),l.crossVectors(h,u).normalize();const b=typeof t=="number"?t:t[p];for(let m=0;m<=i;m++){const g=m/i*G;if(c.copy(f).addScaledVector(l,T(g)*b).addScaledVector(h,k(g)*b),this.push(a,c.x,c.y,c.z,g*b,d,o),p&&m){const v=r+p*(i+1)+m,w=v-i-2;a.quad(w,w+1,v,v-1)}}}}finish(e,t,s=""){const o=new $0;o.name=s;for(const{s:i,key:a,shadow:r}of this.buckets.values()){if(i.idx.length===0)continue;const c=ls(i.geometry(),Al(e,a),o,r);c.name=s+" · "+a,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Ll{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new ot,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const Y1=async(n,e)=>{const t=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{const s=await new zl().loadAsync(t);return s.flipY=!1,s.colorSpace=e?h1:Ar,s.anisotropy=e?4:2,s.wrapS=s.wrapT=Ei,s}finally{URL.revokeObjectURL(t)}};async function o3(n){const e=await fetch(Bi("objects/valley.bin"));if(!e.ok)throw Error("山石与器物资源未能载入");const t=await e.arrayBuffer(),s=new DataView(t);if(s.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const o=s.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,o))),a=([p,f])=>new Uint8Array(t,8+o+p,f),r=[];let c=0;const l=Promise.all(i.materials.map(async({d:p,n:f,mask:u},b)=>{const[m,g]=await Promise.all([Y1(a(p),!0),Y1(a(f),!1)]);r[b]={d:m,n:g,mask:u},n(.1+.88*++c/i.materials.length)}));await Mn.ready;const h=({v:p,i:f,nv:u,ni:b},m,g)=>{const v=new Uint8Array(u*16),w=new Uint16Array(b);Mn.decodeVertexBuffer(v,u,16,a(p)),Mn.decodeIndexBuffer(new Uint8Array(w.buffer),b,2,a(f));const z=new DataView(v.buffer),x=new Float32Array(u*3),M=new Float32Array(u*3),S=new Float32Array(u*2),q=new Float32Array(u*2);for(let A=0;A<u;A++){const L=A*16;for(let C=0;C<3;C++)x[A*3+C]=(z.getUint16(L+C*2,!0)/65535-(C===1?0:.5))*m[C],M[A*3+C]=z.getInt8(L+10+C)/127;q[2*A]=z.getUint16(L+2,!0)/65535,q[2*A+1]=g,S[A*2]=z.getInt16(L+6,!0)/8192,S[A*2+1]=z.getInt16(L+8,!0)/8192}const F=new m0;return F.setAttribute("position",new M0(x,3)),F.setAttribute("normal",new M0(M,3)),F.setAttribute("uv",new M0(S,2)),F.setAttribute("age",new M0(q,2)),F.setIndex(new M0(w,1)),F.computeBoundingSphere(),F},d={};await l;for(const[p,f]of Object.entries(i.models))d[p]=f.map(({dims:u,parts:b})=>({dims:y(...u),parts:b.map(({material:m,lods:g})=>({material:r[m],lods:g.map(v=>h(v,u,p==="fern"?1:p==="flower"?2:r[m].mask?3:0))}))}));return n(1),d}const Cl=`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+ko.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    w.xz+=.021*breeze*age.x*age.x;
  }
  vPos=w.xyz;`),i3=kt+cs+`
varying vec2 profile,vUv;
varying vec3 vPos,vNormal,vTint;
uniform sampler2D albedo,detail,tRock,tRockN,tMoss;
uniform float uFamily;
void main(){
 vec3 g=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
 vec3 px=dFdx(vPos),py=dFdy(vPos);
 vec2 ux=dFdx(vUv),uy=dFdy(vUv);
 vec3 ax=cross(py,g),ay=cross(g,px);
 vec3 T=ax*ux.x+ay*uy.x,B=ax*ux.y+ay*uy.y;
 vec4 tex=texture2D(albedo,vUv);
 vec3 m=texture2D(detail,vUv).rgb;
 if(profile.y>.5&&tex.a<.43)discard;
 vec2 tangent=m.xy*2.-1.;
 float fac=inversesqrt(max(max(dot(T,T),dot(B,B)),1.e-18));
 vec3 n=normalize(g*sqrt(max(.17,1.-dot(tangent,tangent)))+(T*tangent.x-B*tangent.y)*fac);
 float power=clamp(1.-m.z,.045,.54);
 vec3 color=tex.rgb*vTint;
 float ao=.64+.36*smoothstep(0.,.32,profile.x);
 float wetness=0.;
 float leaf=0.;
 if(uFamily>.5 && uFamily<2.5){
    // Add metre-scale grains and streaks in world space so re-scaled
    // scans keep their character next to one another.
    vec3 w=pow(abs(g),vec3(4.));
    w/=max(.0001,w.x+w.y+w.z);
    vec3 tc=vPos*(uFamily>1.5?.224:.57);
    vec3 extra=texture2D(tRock,tc.yz).rgb*w.x+texture2D(tRock,tc.xz).rgb*w.y+texture2D(tRock,tc.xy).rgb*w.z;
    float mineral=clamp(dot(extra,vec3(1.18,2.76,1.32)),.29,1.85);
    vec3 a=texture2D(tRockN,tc.yz).rgb*2.-1.;
    vec3 b=texture2D(tRockN,tc.xz).rgb*2.-1.;
    vec3 c=texture2D(tRockN,tc.xy).rgb*2.-1.;
    vec3 grit=vec3(0.,a.xy)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.xy,0.)*w.z;
    n=normalize(n+grit*(uFamily>1.5?.71:.36));
    color*=mix(1.,mineral,uFamily>1.5?.54:.26);
    float damp=noise2(vPos.xz*.47+vPos.y*.28);
    float moss=smoothstep(.78,1.36,g.y*.74+noise2(vPos.xz*2.37)*.38+.55*damp);
    vec3 green=texture2D(tMoss,.32*vPos.xz).rgb;
    color=mix(color,green*vec3(.61,.81,.37),moss*(uFamily>1.5?.72:.56));
    wetness=max(wetness,.44*(1.-smoothstep(.0,.24,profile.x)));
    ao*=mix(.73,1.,smoothstep(.0,.62,profile.x));
    power=min(power,.172);
 }else if(uFamily>2.5){
    leaf=.76;
    color*=vec3(1.13,1.22,.91);
    n=normalize(n+vec3(.0,.29,.0));
    power=.122;
    ao*=.52+.48*profile.x;
 }
 color*=1.-.26*wetness;
 weathering(vPos,g,n,color,power,leaf);
 vec3 lit=shadeSurface(vPos,n,g,color,power+.19*wetness,ao,leaf);
 gl_FragColor=vec4(haze(lit*footShade(vPos),vPos),1.);
}
`;function a3(n,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new Me({name:e,side:ct,vertexShader:Cl,fragmentShader:i3,uniforms:{...n.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:n.maps.rock},tRockN:{value:n.maps["rock.nor"]},tMoss:{value:n.maps.moss},uFamily:{value:s}}})}function n3(n){const e=t=>n.scans[t][0].parts[0].material.d;return new Me({name:"Cutout depth",side:ct,colorWrite:!1,vertexShader:Cl,uniforms:{uTime:n.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class r3{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,o=1,i=new r0(1,1,1),a=0,r=!1){const c=this.r.scans[e],l=c[a%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const d=typeof o=="number"?l.dims.clone().multiplyScalar(o):y(...o),p=d.clone().divide(l.dims),f=Lo(s),u=y(0,d.y*.5,0).applyQuaternion(f),b=r?t.clone().sub(u):t.clone(),m=b.clone().add(u),g=.5*d.length(),v=["bank","moss","granite","gneiss","ledge","strata"].includes(e),w=["flower","fern"].includes(e),z=e==="splinter",x=w?6+Z(2,g)*10:v?6+Z(30,g*5.8):z?6:12+g*4,M=w?14+Z(2,g)*19:v?Z(370,26+g*21):z?13:30+g*18,S=new Yt().compose(b,f,p);if(v&&d.y>.67)for(const q of l.parts)this.sight?.add(q.lods[q.lods.length-1],S);h.slots.push({m:S,t:i,r:g,x:m.x,y:m.y,z:m.z,near:x,far:M})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const a=a3(this.r,e,i.material);i.lods.forEach((r,c)=>{const l=new co(r,a,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(G0),l.setColorAt(0,new r0),l.instanceColor.setUsage(G0),l.frustumCulled=!1,l.layers.enable(i.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],a=T(.31+Math.atan(Math.tan(e.fov*P/360)*ee(1,e.aspect)/e.zoom));for(const{slots:r,views:c}of this.groups.values()){const l=[0,0];for(const h of r){const d=h.x-s.x,p=h.y-s.y,f=h.z-s.z,u=d*d+p*p+f*f,b=h.far*(h.r>6?1:i)+h.r;if(u>b*b||u>625&&d*o.x+p*o.y+f*o.z<Math.sqrt(u)*a-h.r*1.41-16)continue;const m=h.near*i+h.r,g=u<m*m?0:1,v=l[g]++;for(const w of c[g])w.setMatrixAt(v,h.m),w.setColorAt(v,h.t)}for(let h=0;h<2;h++)for(const d of c[h])d.visible=!!(d.count=l[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const $s=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),$i=5.6,c3=["clear","cloud","rain","snow","auto"];function l3(n,e){const t=c3.indexOf(n);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const h3=n=>n*n*n*(10+n*(6*n-15)),jn=(n,e,t,s)=>Math.abs(n-e)<1e-4?e:n+(e-n)*-Math.expm1(-s/t);function $1(){const n=new Float64Array($s.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:n,restore:r,choose:c,advance:l};function a(h){return Number.isInteger(h)&&h>=0&&h<$s.length}function r(h=0){e.length=0,s=i.time=o=0,t=i.index=a(h)?h:0,i.progress=1,n.fill(0),n[t]=1,l(0,0),i.frost=i.snow,o=i.wet=i.rain}function c(h=(i.index+1)%$s.length){if(!a(h)||h===i.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:i.index,to:h,start:s}),i.index=h,i.progress=e.length?(s-e.at(-1).start)/$i:1,!0}function l(h,d,p=!0){if(p?i.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=$i-1e-9;)t=e.shift().to;n.fill(0),n[t]=1;for(const m of e){const g=h3((s-m.start)/$i);n[m.from]-=g,n[m.to]+=g}i.progress=e.length?(s-e.at(-1).start)/$i:1}const f=1-j(1320,1720,d);i.cover=n[1]*$s[1].cover+n[2]+n[3]*$s[3].cover,i.shade=i.cover*(1-j(1330,1940,d));const u=j(.12,.96,n[2]),b=j(.09,.95,n[3]);if(i.rain=f*u,i.snow=(1-j(1500,1810,d))*b,h>0){i.frost=jn(i.frost,b,b>i.frost?2.45:2.57-1.7*u,h);const m=.46*Math.max(0,i.frost-b);i.wet=jn(i.wet,Math.max(m,u),u>i.wet?.76:2.08,h),o=jn(o,u,u>o?.93:10.5-9.1*b,h)}i.bow=j(.12,.81,o)*(1-j(.12,.73,i.cover))*(1-j(576,1220,d)),i.wind=(.32*n[1]+u+.47*b)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return r(),i}const Rl=14+10/60,K1=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[Rl,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],u1=n=>(n%24+24)%24;function Ki(n){const e=Math.round(u1(n)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const Yo=n=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(u1(n+1)/2)]+"时";function Dl(n,e=new _e){const t=(u1(n)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function d3(){const n=new _e,e=new _e,t=new _e,s=new _e,o=new _e,i=new _e,a=new B0,r=new B0,c=new B0,l=new _e,h=Object.fromEntries(Object.entries({sunward:n,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:c,meridian:l,weatherFront:r,weatherSurface:a}).map(([b,m])=>[b,{value:m}])),d=new _e,p=new _e;let f=NaN;function u(b,m){const g=m?.cover||0,v=m?.shade||0,w=m?.rain||0,z=m?.snow||0;if(a.set(m?.wet||0,m?.frost||0,m?.wind||0,m?.time||0),b===f&&g===r.x&&v===r.y&&w===r.z&&z===r.w)return;r.set(g,v,w,z),f=b,Dl(b,n);const x=n.y;e.copy(n).negate();const M=1-j(-.129,-.053,x),S=M*Math.PI,q=n.x,F=n.z,A=Math.cos(S),L=Math.sin(S);t.set(A*q-L*F,0,L*q+A*F),t.y=Math.sqrt(x*x+.0159),t.normalize();const C=j(-.23,.346,x),B=j(.021,.457,x),E=j(-.267,-.012,x)*(1-j(.001,.39,x)),O=1-j(-.31,-.054,x);c.set(x,C,E,O);const I=b*Math.PI/12;l.set(Math.sin(I),Math.cos(I),j(-.044,.003,x));const Q=j(-.54,.54,-n.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),j(-.043,.177,x)).lerp(p.set(1,1,1),B),s.addScaledVector(d.set(.159,.043,-.037),E*Q),s.multiplyScalar(j(-.109,.097,x)*(.91+.09*B)),s.addScaledVector(d.set(.095,.186,.341),O),s.multiplyScalar(.062+.938*Math.abs(2*M-1)),o.set(.095,.158,.282).lerp(d.set(.415,.41,.527),j(-.255,-.045,x)),o.lerp(p.set(.863,.744,.736),j(-.091,.13,x)).lerp(d.set(1,1,1),B),o.addScaledVector(d.set(.058,.033,-.023),E*Q),o.addScaledVector(d.set(-.036,.032,.079),E*(1-Q)),v&&(s.multiplyScalar((1-.93*v)*(1-.46*w)),o.multiply(d.set(1-.175*v-.135*w,1-.105*v-.09*w,1-.044*v-.046*w)),o.addScaledVector(p.set(.105,.133,.161),z*C)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return u(Rl),{uniforms:h,update:u,sunward:n,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:r,weatherSurface:a,get hour(){return f}}}const p3=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,f3=`
vec3 starHash(vec2 cell){
  vec3 p=fract(cell.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yzz)*p.zyx);
}
vec3 stars(vec2 uv,float frequency,float radius,float px){
  vec2 p=uv*frequency;
  vec2 cell=floor(p);
  vec3 rnd=starHash(cell);
  vec2 d=fract(p)-(.13+.74*rnd.xy);
  float s=length(d);
  float width=max(radius,px*frequency*.61);
  float brightness=pow(rnd.z,20.);
  float shine=exp(-s*s/(width*width))*.86;
  shine+=.143*exp(-s*21.)*step(.932,brightness);
  float tint=fract((rnd.x+rnd.z)*23.);
  vec3 light=mix(vec3(.44,.687,1.),vec3(1.,.81,.585),tint);
  return light*brightness*shine*clamp(1.58*radius/width,.39,1.);
}
vec3 starlight(vec3 rd,float h){
  vec3 d=rd;
  d.xz=mat2(meridian.y,meridian.x,-meridian.x,meridian.y)*d.xz;
  vec2 uv=d.xz/(.81+max(.0,h));
  float px=1.31/max(540.,uHeight);
  float coord=dot(d,vec3(.472,-.371,-.797));
  vec3 pos=d*vec3(.8,.437,.61);
  vec4 high=textureLod(uNoise,pos,0.);
  vec4 grain=textureLod(uNoise,pos*3.52+high.a*.14,0.);
  float dust=textureLod(uNoise,pos*11.5,0.).r;
  float path=coord+.22*(high.r-.49)+.133*(grain.r-.5);
  float arc=exp(-path*path*17.);
  float knots=pow(clamp(1.27*high.r+.56*grain.r+.33*dust-.56,.0,1.),2.);
  float core=exp(-path*path*175.)*smoothstep(.31,.84,grain.a);
  float altitude=smoothstep(644.,2050.,skyEye.y);
  vec3 milky=mix(vec3(.026,.147,.32),vec3(.216,.063,.293),smoothstep(.29,.708,high.a));
  vec3 lights=milky*arc*(.087+.909*knots)*(1.-.83*core);
  float stream=exp(-abs(path)*11.2);
  float dustLanes=smoothstep(.235,.725,grain.r*.46+high.g*.29+dust*.25);
  lights+=vec3(.331,.268,.341)*pow(max(.0,knots),2.7)*exp(-abs(path)*8.4);
  lights+=vec3(.048,.129,.117)*dustLanes*stream*smoothstep(-.09,.24,path);
  lights+=vec3(.135,.091,.164)*smoothstep(.17,.72,grain.b)*knots*exp(-abs(path+.064)*17.);
  lights*=.83+.72*altitude;
  lights+=stars(uv,32.,.035,px)*1.91;
  lights+=stars(uv+vec2(.432,2.975),80.,.067,px)*(.402+1.49*arc);
  lights+=stars(uv+vec2(1.13,.43),193.,.073,px)*(.081+.62*arc*knots);
  // Short high-altitude trails, anchored to the sky and visible in
  // the reflected eye. There is no screen-wide layer of dust at night.
  float phase=uTime/10.3;
  vec3 seed=starHash(vec2(floor(phase),.734));
  float t=fract(phase)*10.3;
  if(t<1.34){
    float a=(seed.x-.5)*3.63;
    vec3 centre=normalize(vec3(sin(a),.42+.51*seed.y,-cos(a)));
    vec3 side=vec3(cos(a),0.,sin(a));
    vec3 slope=normalize((-1.+2.*step(.5,seed.z))*.72*side+.694*cross(centre,side));
    vec3 trail=normalize(centre+slope*(t-.35)*.75);
    float behind=dot(rd-trail,slope);
    float line=abs(dot(rd,cross(trail,slope)));
    float life=smoothstep(.0,.163,t)*(1.-smoothstep(.51,1.32,t));
    float taper=exp(-abs(behind)*10.)*(1.-smoothstep(-.005,.001,behind))*smoothstep(-.39,-.128,behind);
    float lengthwise=dot(rd,trail);
    float beam=exp(-line*1071.)+.182*exp(-line*244.);
    lights+=vec3(.561,.836,1.28)*life*smoothstep(.85,.98,lengthwise)*
      (beam*taper+1.53*exp(-length(rd-trail)*372.));
  }
  return lights*smoothstep(.032,.244,h);
}
vec3 moon(vec3 rd){
  float angle=length(rd-moonward);
  vec3 c=vec3(.416,.61,1.)*(.085*exp(-angle*4.3)+.221*exp(-angle*18.)+.36*exp(-angle*38.));
  if(angle<.041){
    vec3 axis=normalize(cross(vec3(0.,1.,0.),moonward));
    vec2 p=vec2(dot(axis,rd),dot(cross(moonward,axis),rd))/.038;
    vec3 normal=vec3(p,sqrt(max(0.,1.-dot(p,p))));
    float lit=smoothstep(-.15,.437,dot(normal,vec3(-.48,.29,.74)));
    vec4 land=textureLod(uNoise,normal*.245,0.);
    vec4 fleck=textureLod(uNoise,normal*.994+land.r*.21,0.);
    float level=.91+.175*normal.z-.44*smoothstep(.52,.84,land.b*.73+fleck.r*.27)+.17*(fleck.a-.5);
    float fade=1.-smoothstep(.037,.0385,angle);
    c=mix(c,vec3(.856,.942,1.14)*level*(.238+.951*lit),fade);
  }
  return c*smoothstep(-.016,.051,moonward.y);
}
vec3 upperAir(vec3 rd){
  float h=max(.0,rd.y);
  float height=clamp((skyEye.y-31.)/3190.,.0,1.);
  float mu=max(.0,dot(rd,sunward));
  float sunset=climate.z;
  float dark=climate.w;
  float day=climate.y;
  float nearSun=pow(mu,3.27);
  float evening=smoothstep(-.54,.54,-sunward.x);
  // Rose light above a long amber horizon fades to indigo on the dark
  // side. A separate violet belt is visible opposite a low sun.
  vec3 bottom=mix(vec3(.121,.152,.407),vec3(.562,.792,1.035),day);
  bottom=mix(bottom,mix(vec3(.538,.326,.477),vec3(.719,.281,.199),evening),sunset);
  bottom=mix(bottom,vec3(.038,.089,.19),dark);
  vec3 crown=mix(vec3(.008,.018,.126),vec3(.014,.176,.556),day);
  crown=mix(crown,mix(vec3(.116,.223,.54),vec3(.209,.146,.379),evening),sunset*.89);
  crown=mix(crown,vec3(.001,.006,.032),dark);
  crown*=1.-height*vec3(.75,.622,.463);
  vec3 sky=mix(crown,bottom,exp(-h*(vec3(11.,6.1,3.45)+height*2.55)));
  float belt=exp(-abs(h-.128)*8.1);
  sky+=vec3(.143,.021,.076)*belt*sunset*(1.-nearSun);
  vec3 twilight=mix(vec3(.44,.193,.306),vec3(1.,.598,.307),smoothstep(-.12,.116,climate.x));
  twilight=mix(twilight*vec3(.83,1.02,1.16),twilight*vec3(1.32,.978,.634),evening);
  sky+=sunset*twilight*((.34+.86*nearSun)*exp(-h*3.95)+.25*nearSun);
  sky+=vec3(.048,.079,.099)*mu*mu*day*smoothstep(0.,.29,h);
  if(dark>.0001){
    sky+=starlight(rd,h)*dark*dark;
    sky+=moon(rd)*dark;
  }
  if (h>.002){
    // Rounded high cloudlets on a shallow curved shell. The weather map
    // breaks up groups of cells, and a separate low-frequency flow rotates
    // the folds locally. No axis of the noise is stretched into stripes.
    float depth=5870.-skyEye.y;
    float radius=30600.;
    float range=2.*depth/(sqrt(h*h+2.*depth/radius)+h);
    vec3 p=skyEye+rd*range;
    vec3 flow=(p+vec3(-5.3,.24,1.81)*uTime)*.000027;
    vec4 weather=textureLod(uNoise,flow+vec3(.13,.5,.21),0.);
    vec3 q=flow*2.67+.116*(weather.gba-.5);
    vec4 cell=textureLod(uNoise,q,0.);
    vec4 detail=textureLod(uNoise,q*2.91+.112*(cell.agr-.5),0.);
    float erosion=textureLod(uNoise,q*7.07+.07*detail.rgb,0.).a;
    float bank=.53*weather.r+.23*weather.b+.24*cell.r;
    float fold=.39*cell.g+.277*cell.r+.191*detail.g+.142*erosion;
    float cover=smoothstep(.397,.728,bank+.311*(fold-.473));
    float veil=smoothstep(.365,.733,fold)*cover*smoothstep(.024,.19,h);
    float edge=.43+.37*detail.r+.2*erosion;
    vec3 high=mix(vec3(.829,.922,1.093),vec3(1.29,.641,.421),sunset);
    high*=.78+.31*edge;
    high+=vec3(.137,.107,.081)*nearSun;
    high=mix(high,vec3(.045,.091,.169),dark);
    sky=mix(sky,high,veil*(.337+.176*height)*(1.-.82*dark));
  }
  vec3 gold=mix(vec3(1.,.899,.699),mix(vec3(1.,.651,.39),vec3(1.,.463,.165),evening),sunset);
  float size=.011+.006*sunset;
  float halo=1./(1.046-mu);
  float disc=1.-smoothstep(size*.931,size*1.09,length(rd-sunward));
  float intensity=.011*max(.0,halo-.984)+.281*pow(mu,28.)+.78*pow(mu,176.)+1.33*pow(mu,1535.);
  float shines=smoothstep(-.048,.021,climate.x);
  sky+=gold*intensity*shines+vec3(1.,.9,.78)*13.2*disc*shines;
  if(weatherFront.y>0.){
    // A cool ceiling catches a broad diffused patch around the sun.
    // The view above this layer retains the original deep blue sky.
    float front=weatherFront.y;
    float bank=textureLod(uNoise,vec3(rd.xz*.27+vec2(uTime*.00074,-uTime*.00021),h*.21),0.).r;
    vec3 mist=mix(vec3(.458,.568,.695),vec3(.211,.307,.436),smoothstep(.0,.78,h));
    mist*=skyFill*(.84+.43*bank);
    mist+=skyFill*(.025+.16*pow(mu,9.))*day;
    mist+=vec3(.218,.086,.045)*nearSun*sunset;
    mist*=1.-.22*weatherFront.z;
    // Match the low sky to aerial extinction through gaps in the ridges.
    // Keep the zenith dark, with a soft glow just above the distant rain.
    vec3 rim=vec3(.453,.583,.712)*skyFill+vec3(.135,.049,.024)*sunset*pow(mu,4.);
    mist=mix(rim,mist,smoothstep(.006,.29,h));
    sky=mix(sky,mist,smoothstep(.0,.995,front));
  }
  return sky;
}
`,u3=`
float towerField(vec3 p,bool detail){
  float y=(p.y-1530.)/1450.;
  if(y<0.||y>1.)return 0.;
  vec3 advected=p-vec3(2.13,0.,-.659)*uTime;
  vec2 pos=p.xz;
  float openSea=smoothstep(1630.,2870.,length(pos-vec2(1500.,-2550.)));
  float plains=smoothstep(-2850.,-860.,pos.y);
  float mass=1.-.144*plains;
  vec4 column=textureLod(uNoise,advected*vec3(.000093,.000146,.000101)+vec3(.017,.17,.51),0.);
  float c=column.r+.22*column.a+.085*column.b-.824;
  c+=.128*(openSea-1.)+mass-.978;
  float profile=.36*(1.-smoothstep(0.,.231,y))+.257*y*y;
  c-=profile;
  if(c<-.231)return 0.;
  vec4 cell=textureLod(uNoise,advected*.00049+column.r*.079,0.);
  c+=.346*(cell.g-.417)+.163*(cell.r-.5);
  // Rim and erosion together are bounded by [-.12214, .11086].
  // The density smoothstep is constant beyond these padded limits.
  if(c<-.088)return 0.;
  if(detail&&c<.283){
    vec4 rim=textureLod(uNoise,advected*.00152+.17*cell.r+uTime*.0004,0.);
    c+=.114*(rim.g-.52)+.071*(rim.a-.5);
    if(uQuality>.5&&abs(c)<.177)c+=.048*(textureLod(uNoise,advected*.004731+rim.a*.117,0.).g-.57);
  }
  return smoothstep(.024,.159,c)*smoothstep(0.,.19,y)*(1.-smoothstep(.666,1.,y));
}
vec4 highCumulus(vec3 ro,vec3 rd,float farPoint,float xi){
  vec2 span=slab(ro.y,rd.y,1530.,2980.,min(17500.,farPoint));
  vec2 nearWake=wakeRange(ro,rd);
  if(nearWake.x<15.&&nearWake.y>1.&&ro.y>1531.&&ro.y<2979.)span.x=1.16;
  if(span.y<=span.x)return vec4(0.);
  float mu=cloudAngle(rd);
  float t=span.x,quality=uQuality<.5?2.17:uQuality<1.5?1.21:.854;
  vec4 sum=vec4(0.);
  // A distance-only step used to skip entire billows near the horizon.
  // Limit it to the scale of the smaller folds, with enough steps to
  // traverse the complete 17.5 km slab even in the highest quality mode.
  for(int i=0;i<344;i++){
    if(t>=span.y||sum.a>.99)break;
    bool local=t+24.>nearWake.x&&t<nearWake.y;
    float stepDist=min(66.,25.+t*.013)*quality;
    if(local)stepDist=min(stepDist,(.311+t*.077)*(.57+.51*quality));
    float stepSize=min(span.y-t,stepDist);
    float d=t+stepSize*mix(.5,xi,local?mix(.48,1.,smoothstep(0.,154.,t)):1.);
    vec3 p=ro+rd*d;
    vec4 wake=vec4(1.,0.,0.,0.);
    if(local)p=turnCloud(p,wake);
    float den=wake.x>.001?towerField(p,true)*wake.x:0.;
    den=max(den,wake.w);
    if(den>.001){
      float s=.35*den+.84*towerField(p+uSun*127.,false)+1.28*towerField(p+uSun*336.,false);
      vec3 lit=cloudColour(clamp((p.y-1540.)/1390.,.0,1.),mu,s,1.-exp(-d*.000077));
      lit=cloudRim(lit,wake,den);
      float amount=(1.-exp(-den*stepSize*(.0186+.103*wake.z)))*mix(smoothstep(.0,99.,d),smoothstep(1.14,4.61,d),smoothstep(.0,.51,wake.z))*(1.-smoothstep(10300.,17500.,d));
      sum+=vec4(lit,1.)*amount*(1.-sum.a);
    }
    t+=stepSize;
  }
  return sum;
}
`,La=6.35,zo=22,qn=.052,_i=()=>({p:new _e,t:0,power:0,vapor:0});function $o(n,e,t,s,o){return n.p.copy(e),n.t=t,n.power=s,n.vapor=o,n}function m3(){const n=Array.from({length:Math.ceil(La/qn)+3},_i),e=_i(),t=_i(),s=_i(),o=new _e,i=new _e,a=Array.from({length:zo*4},()=>new B0),r=new _e,c=new _e,l=Array.from({length:zo*2},()=>new _e),h={vortexTail:{value:l},vortexData:{value:a},vortexTotal:{value:0},vortexMin:{value:r},vortexMax:{value:c}};let d=0,p=0,f=0;const u=S=>n[(d+S)%n.length],b=(S,q,F,A)=>{d=(d+n.length-1)%n.length,p=Math.min(p+1,n.length),$o(u(0),S,q,F,A)},m=S=>S<0?t:S===0?e:u(S-1);function g(S,q,F){if(Math.max(S.power,q.power)<.007||F-q.t>La+.23)return;const A=h.vortexTotal.value*4;o.subVectors(q.p,S.p);const L=o.lengthSq();L<5e-4||(a[A].set(S.p.x,S.p.y,S.p.z,F-S.t),a[A+1].set(o.x,o.y,o.z,S.t-q.t),a[A+2].set(1/L,S.power,q.power,Math.sqrt(L)),a[A+3].set(S.vapor,q.vapor,0,0),r.min(S.p).min(q.p),c.max(S.p).max(q.p),h.vortexTotal.value++)}const v=new Uint16Array(n.length+1),w=new Uint16Array(v.length),z=new Float64Array(v.length);function x(S,q,F){if(v[S]=q,z[S]=0,q<=S+1)return;const A=m(S),L=m(q);o.subVectors(L.p,A.p);const C=Math.max(1e-5,A.t-L.t);let B=C/1.9,E=S+q>>1;for(let O=S+1;O<q;O++){const I=m(O),Q=(A.t-I.t)/C;i.subVectors(I.p,A.p).addScaledVector(o,-Q);const $=.27+(F-I.t)*.53,H=I.power-A.power-(L.power-A.power)*Q,W=I.vapor-A.vapor-(L.vapor-A.vapor)*Q,X=Math.max(I.power,A.power,L.power),_=Math.max(i.lengthSq()*Math.min(1,X*10)/($*$),H*H*219,W*W*43*X);_>B&&(B=_,E=O)}w[S]=E,z[S]=B}function M(S,q,F,A,L,C,B=1){const E=S-s.t,O=F.length(),Q=j(445,600,q.y)*(1-j(2970,3120,q.y))*j(13,81,O)*(.62+.38*A)*(L?1.093:1)*j(0,.16,B);if((C||E<0||E>.2)&&(p=0,d=0,f=S,$o(s,q,S,Q,B),b(q,S,Q,B)),E>0&&!C)for(;f+qn<=S;){f+=qn;const H=D((f-s.t)/E);i.lerpVectors(s.p,q,H),b(i,f,s.power+(Q-s.power)*H,s.vapor+(B-s.vapor)*H)}for($o(e,q,S,Q,B),$o(s,q,S,Q,B);p>0&&S-u(p-1).t>La+.17;)p--;if(h.vortexTotal.value=0,r.setScalar(1e8),c.setScalar(-1e8),!Q&&!u(0).power){let H=!1;for(let W=1;W<p;W++)if(u(W).power>.007){H=!0;break}if(!H)return}if(Q>.01){const H=19+Q*(57+O*.202);$o(t,q,S+H/Math.max(52,O),.001,B),t.p.addScaledVector(F,H/O),g(t,e,S)}if(p){x(0,p,S);for(let H=1+h.vortexTotal.value;H<zo;H++){let W=1,X=-1;for(let ie=0;ie<p;ie=v[ie])z[ie]>W&&(W=z[ie],X=ie);if(X<0)break;const _=w[X],re=v[X];x(X,_,S),x(_,re,S)}for(let H=0;H<p;H=v[H])g(m(H),m(v[H]),S)}const $=.25+Math.max(r.length(),c.length())*2e-6;for(let H=h.vortexTotal.value-1;H>=0;H--){const W=a[H*4],X=a[H*4+1],_=l[2*H],re=l[2*H+1];_.set(W.x+X.x,W.y+X.y,W.z+X.z),re.copy(_),_.min(W).addScalar(-$),re.max(W).addScalar($),H+1<h.vortexTotal.value&&(_.min(l[2*H+2]),re.max(l[2*H+3]))}r.addScalar(-92),c.addScalar(92)}return{advance:M,uniforms:h}}function b3(n){const e=m3(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new _e,o=new _e;let i=-1,a=-1,r=0,c=!1,l=0,h=0,d=0;function p(f){const{p:u,v:b,clock:m}=f,g=m-i,v=f.transit!==a||g<0||g>.218||o.distanceToSquared(u)>(4+g*383)**2;if(!v&&g<=0)return;o.copy(u),a=f.transit,i=m,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,r=0,c=!1,h=0,l=u.y):t.age+=g;const{x:w,y:z,z:x}=u,M=z>540&&z<3050,S=(C,B,E)=>n(w+C,z+B,x+E,m,1,f.weather?.cover||0);let q=0,F=0;if(M){q=S(0,0,0)*.38+(S(6,3,-3)+S(-6,-3,3))*.21+(S(-2,7,-4)+S(2,-7,4))*.1;const C=.5*(S(-7,-32,4)+S(7,-32,-4)),B=.49*S(0,-58,0)+.27*(S(9,-52,-7)+S(-9,-51,7));F=j(.01,.68,Math.max(q,S(0,16,0)*.73,C,S(0,-17,0),.61*B))}t.near+=(F-t.near)*(v?1:1-Math.exp(-g*(F>t.near?21:9.4))),e.advance(m,u,b,f.boost,f.paired||f.film!==null,v,t.near),t.density=q,t.inside+=(j(.016,.69,q)-t.inside)*(v?1:1-Math.exp(-g*(q>t.inside?7.7:13.4)));const A=b.y>7&&u.y>=d-.001;if(d=z,t.wind=Math.max(t.inside,.61*t.near)*j(10,150,f.speed),v)return;if(A&&q>.18?(r<.01&&(l=z),r+=g*(.17+.83*q)*Math.min(292,b.y),h=Math.max(h,b.y),r>23&&z-l>31&&(c=!0)):!A||!M?(r=h=0,c=!1):c||(r=Math.max(0,r-g*31)),c&&q<.28&&.25*S(0,13,0)+.26*S(2,29,1)+.24*S(-2,55,0)+.16*S(3,90,0)+.09*S(0,135,0)<.091&&q<.173){const B=j(-.007,.118,Dl(f.hour,s).y);B>.005&&t.age>2.6&&f.film===null&&!f.photo&&(t.age=0,t.strength=B*(.39+.61*j(8,131,h))*(.72+.28*j(23,121,r)),t.crossings++),r=h=0,c=!1}const L=t.age;t.light=t.strength*j(0,.079,L)*(1-j(.096,1.52,L))*Math.exp(-1.17*Math.max(0,L-.112)),t.edge=t.strength*j(0,.065,L)*(1-j(.074,.453,L))}return{state:t,advance:p,uniforms:e.uniforms,sample:n}}const g3=`
uniform vec4 vortexData[${4*zo}];
uniform int vortexTotal;
uniform vec3 vortexTail[${zo*2}];
uniform vec3 vortexMin,vortexMax;
vec2 wakeRange(vec3 p,vec3 dir){
  if(vortexTotal==0)return vec2(1e7,-1e7);
  vec3 inv=1./(mix(vec3(-1.),vec3(1.),step(vec3(0.),dir))*max(vec3(.000001),abs(dir)));
  vec3 a=(vortexMin-p)*inv,b=(vortexMax-p)*inv;
  vec3 near=min(a,b),far=max(a,b);
  return vec2(max(near.x,max(near.y,near.z)),min(far.x,min(far.y,far.z)));
}
// A smaller pair of vortices forms in the freshly cleared air near the
// rider. Backtrace the curl to the time each parcel met the shoulder of
// the pressure wave. Both the outer tube and the fine wisps are volumes.
vec2 whitewater(vec2 crossSection,float age,float time,float speed,float side){
  float travel=clamp(age*speed,-5.,64.);
  float a=clamp((travel+2.5)/21.,0.,1.);
  float root=smoothstep(-2.68,2.4,travel)*(1.-smoothstep(16.,59.,travel));
  float az=side*2.17;
  float roll=3.61*a-2.91*time+az+.291*sin(time*6.1-az);
  float k=max(0.,travel+.64);
  float base=sqrt(k);
  vec4 fluff=textureLod(uNoise,vec3(travel*.026-time*.227,.026*time,.17*side),0.);
  float rhythm=.5+.47*sin(.57*travel+az-9.37*time+5.24*fluff.g);
  float rise=-.31+.39*base+.991*sin(1.24*base+roll)+2.99*(fluff.r-.465)+.16*rhythm;
  float radius=(.216+.318*base+1.17*a)*(.89+.974*rhythm);
  vec2 centre=vec2(.871+.335*k+.29*sin(roll+base)+.37*rhythm,rise);
  vec2 off=(crossSection-centre)/radius;
  float d=length(off);
  if(d>1.62)return vec2(0.);
  float spin=(1.59+1.07*base+1.21*sin(time*3.31+az)+.49*sin(time*5.1))*exp(-1.39*d*d);
  float c=cos(spin),s=sin(spin);
  vec2 p=mat2(c,s,-s,c)*off;
  vec3 q=vec3(p,travel*.142+az-time*3.7);
  vec4 u=textureLod(uNoise,q*.113,0.);
  vec4 j=textureLod(uNoise,q*.276+.079*u.rgb,0.);
  vec4 vapor=textureLod(uNoise,vec3(off,travel*.115)*.411+time*vec3(.187,-.23,-.623)+.053*j.bra,0.);
  float pulse=.5+.43*sin(7.28*p.y+4.73*p.x+1.68*u.g+.31*travel+az);
  float erosion=1.31*(u.g-.491)+.62*(j.g-.51)+.52*(u.a-.45)+.43*pulse;
  float weight=smoothstep(-.09,.63,.436-.93*d+erosion+1.98*(vapor.g-.47)+1.12*(vapor.r-.51));
  float t=weight*root*smoothstep(.39,1.37,crossSection.x);
  float key=clamp(.395+.43*off.y-.241*side*off.x+.75*(j.r-.49)+.48*(vapor.r-.5)+.32*(u.g-.4)-.187*weight+.294*pulse,.1,1.18);
  return vec2(t,key);
}
// xy = density multiplier, local light. z = turbulent rim. The return
// value is the original parcel of air sampled at its displaced position.
vec3 turnCloud(vec3 p,out vec4 wake){
  wake=vec4(1.,0.,0.,0.);
  float distance2=92.*92.,age=0.,power=0.,vapor=0.,speedIn=0.;
  vec3 radial=vec3(0.),axis=vec3(0.,0.,1.);
  for(int i=0;i<${zo};i++){
    if(i>=vortexTotal)break;
    // Keep the cheap first links. Only stop if the box enclosing ALL
    // remaining segments is already farther than the best projection.
    if(i>=2){
      vec3 margin=max(vec3(0.),max(vortexTail[2*i]-p,p-vortexTail[2*i+1]));
      if(dot(margin,margin)>distance2)break;
    }
    vec4 a=vortexData[i*4],b=vortexData[i*4+1],c=vortexData[i*4+2];
    vec3 off=p-a.xyz;
    float u=clamp(dot(off,b.xyz)*c.x,0.,1.);
    vec3 delta=off-b.xyz*u;
    float d2=dot(delta,delta);
    if(d2<distance2){
      distance2=d2;
      radial=delta;
      axis=b.xyz/c.w;
      age=a.w+b.w*u;
      power=mix(c.y,c.z,u);
      vec2 m=vortexData[i*4+3].xy;
      vapor=mix(m.x,m.y,u);
      speedIn=clamp(c.w/max(.002,b.w),26.,362.);
    }
  }
  if(power<.012)return p;
  float t=max(0.,age);
  float heal=1.-smoothstep(1.22,${La},t);
  float jet=power*heal;
  float radius=(10.61+21.61*(1.-exp(-3.36*t))+7.1*(1.-exp(-1.02*t)))*jet;
  if(radius<.19)return p;
  float level=1.-smoothstep(.45,.981,abs(axis.y));
  radius*=mix(.653,1.,level);
  vec3 up=normalize(vec3(.00001,1.,0.)-axis*axis.y);
  float h=dot(radial,up)*level;
  vec3 crossway=radial-h*up;
  float d=length(crossway);
  if(d>2.39*radius+4.||h>4.75*radius+4.||h< -2.1*radius)return p;
  vec3 outward=crossway/max(.014,d);
  // In a steep climb the plane normal to the route becomes horizontal.
  // Turn the entrained air around the shaft instead of lifting a ball.
  up=mix(cross(axis,outward),up,level);
  float fraction=smoothstep(.0,.243,jet);
  float scaled=1./max(1.34,radius);
  vec2 st=vec2(d,h)*scaled;
  float front=clamp(-age*speedIn*.017,0.,1.);
  st*=vec2(1.-.22*front,1.-.34*front);
  vec3 wind=vec3(.44,.91,-.32);
  float detail=1.-smoothstep(10.,30.,radius);
  float speed=min(1.,jet+.089);
  vec3 bend=p-radial;
  vec3 scroll=p+vec3(-1.65,0.,.482)*uTime;
  // Expand small scallops into tumbling masses. The air is sampled
  // along a curve about each roll, away from the axis of the wake.
  vec4 terrain=textureLod(uNoise,scroll*.0137+wind*.019*t,0.);
  vec4 broad=textureLod(uNoise,scroll*.00437+.082*terrain.abr+wind*(uTime*.0026-t*.019),0.);
  vec4 mass=textureLod(uNoise,bend*.00531+outward*.149+vec3(.0,t*.041,.0),0.);
  // Every stretch of the bank separates at a slightly different
  // rate. The lee side also sheds small fingers into the trough.
  float spinUp=smoothstep(.012,.39,t);
  vec4 drift=textureLod(uNoise,bend*.00171+vec3(0.,.175,.538)+outward*.147+wind*(.0071*t),0.);
  float spread=clamp(1.+.683*(drift.r-.5)+.45*(mass.g-.434),.733,1.31);
  st.x*=mix(1.,spread,spinUp);
  st.y-=spinUp*(.84*(drift.g-.45)+.47*(mass.b-.5));
  float scallop=.57*(broad.g-.42)+.62*(broad.r-.49)+.26*(terrain.g-.43);
  float corrugation=scallop+.44*(mass.g-.447);
  vec2 eddy=st-vec2(1.37+corrugation,.557+.68*(mass.r-.45)+corrugation*.69);
  float r2=dot(eddy,eddy);
  float phase=(1.13+3.24*(1.-exp(-t*1.94))+1.71*t)*exp(-1.49*r2);
  float c=cos(phase),s=sin(phase);
  vec2 rolled=mat2(c,s,-s,c)*eddy;
  vec2 twist=rolled-eddy;
  vec3 coord=scroll+(twist.x*outward+twist.y*up)*radius;
  vec4 cells=textureLod(uNoise,coord*.01871+vec3(.43,.27,.52)-wind*.039*t+.027*terrain.ara,0.);
  vec4 fine=textureLod(uNoise,coord*.0419+.049*cells.ara-vec3(.0,t*.056,.0),0.);
  vec3 pos=coord*.0984+.056*fine.bgg-wind*.073*t;
  vec4 edgeNoise=textureLod(uNoise,pos,0.);
  float fractal=.77*(cells.g-.42)+.44*(cells.r-.51)+.36*(fine.g-.42)+.19*(edgeNoise.g-.42);
  float rim=.63*corrugation+fractal*(.77+.21*detail);
  float shape=length(vec2(st.x,st.y*mix(.646,.052,smoothstep(-.31,.53,st.y))));
  float ceiling=1.-smoothstep(2.86,4.16,st.y);
  float hollow=1.-smoothstep(1.12,1.616,shape+rim);
  float wall=exp(-1.816*r2);
  float eddyCore=exp(-3.11*r2);
  float halo=1.-smoothstep(1.47,2.29,length(st*vec2(.96,.77))+rim*.34);
  float channel=clamp(fraction*ceiling*hollow,0.,1.);
  float edge=smoothstep(.67,1.15,shape+rim);
  float fray=smoothstep(.07,.59,st.y+.27*fractal);
  float churn=sin(5.61*rolled.x+8.13*rolled.y+3.12*fractal+3.43*scallop+2.1*t);
  float volume=.37+.824*fractal-.699*r2+.143*churn+.38*scallop+.29*(edgeNoise.r-.45);
  float body=smoothstep(-.084,.284,volume);
  float lip=body*fraction*vapor*halo*speed*smoothstep(.479,1.11,shape+.69*fractal);
  wake.w=lip*(.111+1.28*smoothstep(.025,.693,volume));
  float turbulence=clamp(.63+fractal*1.3,.075,1.16);
  wake.x=(1.-channel)*mix(1.,mix(.23+.77*edge,turbulence,fray),halo*fraction);
  // Density differences along the key light carve out the small
  // billows and keep the far lip brighter than the wall facing away.
  vec4 facing=textureLod(uNoise,pos+uSun*.057,0.);
  vec4 soft=textureLod(uNoise,coord*.0419+.049*cells.ara-vec3(.0,t*.056,.0)+uSun*.061,0.);
  float ndl=.556*(edgeNoise.g-facing.g)+.716*(fine.g-soft.g);
  vec3 normal=normalize(outward*(rolled.x-.283)+up*(rolled.y+.53)+1.37*(cells.gba-.5));
  float key=.57+.51*dot(normal,uSun);
  float helix=smoothstep(-.08,.61,volume-.086*churn);
  float light=.101*churn+.393*key+.255*clamp(st.y,-1.,1.)+.275+.46*fractal+ndl*.71-.13*spinUp*(.45+.55*churn);
  float depth=1.-smoothstep(-1.41,.56,st.y);
  wake.y=fraction*clamp((light-.188*helix)*(1.-.41*depth),.0,1.28);
  wake.z=fraction*halo*mix(.34+.34*helix,1.-.091*spinUp,level);
  wake.w*=mix(.407,1.,level);
  if(age>-.136&&age<1.39&&jet>.077&&dot(radial,radial)<461.){
    float side=mix(.77*outward.x+.68*outward.z,dot(cross(axis,vec3(.0,1.,.0)),outward),level);
    vec2 plume=whitewater(vec2(d,h),age,uTime,speedIn,side);
    float weight=plume.x*pow(max(.0,jet*vapor),.69)*(1.-smoothstep(.57,1.24,age));
    wake.w=max(wake.w,weight*3.74);
    wake.y=mix(wake.y,plume.y,smoothstep(.021,.32,weight));
    wake.z=max(wake.z,smoothstep(.001,.23,weight));
  }
  float gather=halo*fraction;
  vec3 shift=outward*(.34*twist.x-.66*wall-.16*edge)+
      up*(.43*twist.y-((.61+.51*power+.42*fractal)*wall+.38*eddyCore)*level);
  return p+radius*gather*shift;
}
vec3 cloudRim(vec3 light,vec4 wake,float depth){
  if(wake.z<.001)return light;
  float lit=clamp(wake.y,.0,1.05);
  vec3 fill=vec3(.048,.117,.271)*skyFill;
  vec3 highlight=vec3(1.058,1.021,.948)*keyLight;
  vec3 colour=fill*(.64+.61*lit)+highlight*(.044+1.24*lit*lit);
  colour+=vec3(.063,.143,.235)*climate.w*lit;
  return mix(light,colour,wake.z*(.81+.137*min(1.,depth)));
}
`;function v3(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(p){const f=new Float32Array(884736),u=Float32Array.from({length:p*p*p},s),b=new Int32Array(96),m=new Int32Array(96),g=new Float32Array(96);for(let w=0;w<96;w++){const z=w*p/96;b[w]=Math.floor(z),m[w]=(b[w]+1)%p;const x=z-b[w];g[w]=x*x*(3-2*x)}let v=0;for(let w=0;w<96;w++)for(let z=0;z<96;z++){const x=(b[w]*p+b[z])*p,M=(b[w]*p+m[z])*p,S=(m[w]*p+b[z])*p,q=(m[w]*p+m[z])*p,F=g[w],A=g[z];for(let L=0;L<96;L++){const C=b[L],B=m[L],E=g[L];f[v++]=((u[x+C]*(1-E)+u[x+B]*E)*(1-A)+(u[M+C]*(1-E)+u[M+B]*E)*A)*(1-F)+((u[S+C]*(1-E)+u[S+B]*E)*(1-A)+(u[q+C]*(1-E)+u[q+B]*E)*A)*F}}return f}const a=i(6),r=i(12),c=i(24),l=i(48),h=new Float32Array(884736);for(let p=0;p<950;p++){const f=s()*96,u=s()*96,b=s()*96,m=6+s()*6,g=1/(m*m);for(let v=Math.ceil(b-m);v<=b+m;v++){const w=(v-b)**2;for(let z=Math.ceil(u-m);z<=u+m;z++){const x=w+(z-u)**2;if(x>m*m)continue;const M=((v+96)%96*96+(z+96)%96)*96;for(let S=Math.ceil(f-m);S<=f+m;S++){const q=1-(x+(S-f)**2)*g,F=M+(S+96)%96;q>h[F]&&(h[F]=q)}}}}for(let p=0;p<884736;p++)o[p*4]=255*(.58*a[p]+.25*r[p]+.12*c[p]+.05*l[p]),o[p*4+1]=255*(.64*h[p]+.22*c[p]+.14*l[p]),o[p*4+2]=255*a[p],o[p*4+3]=255*(.55*r[p]+.3*c[p]+.15*l[p]);const d=new l1(o,96,96,96);return d.minFilter=d.magFilter=Go,d.wrapS=d.wrapT=d.wrapR=Ei,d.needsUpdate=!0,d}function y3(n){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(n)for(let i=0;i<768;i++)for(let a=0;a<768;a++){const r=i*768+a,c=n[i*3*(768*3)+a*3],l=a&&i?t[r-768-1]-12*.63/.52:0;t[r]=Math.max(c,l),s[r]=Math.max(0,Math.min(255,Math.round(t[r]/8)))}const o=new pn(s,768,768,Ri);return o.minFilter=o.magFilter=Go,o.needsUpdate=!0,o}function x3(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)o.push([r,c,Math.exp(-(r*r+c*c)/3.5)]);let i=427;for(let r=0;r<1024;r++)s[r]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let r=0;r<1024;r++){let c=0;for(let d=1;d<1024;d++)s[d]<s[c]&&(c=d);const l=c%32,h=c>>5;t[c]=r>>2,s[c]=1e3;for(const[d,p,f]of o)s[(h+p&31)*32+(l+d&31)]+=f}const a=new pn(t,32,32,Ri);return a.wrapS=a.wrapT=Ei,a.needsUpdate=!0,a}const El=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${p3}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,w3=`
${El}
${f3}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,Bl=`
${El}
uniform sampler2D uDepth;
uniform sampler2D uCeiling;
uniform vec2 uClip;
uniform float uQuality;

uniform sampler2D uJitter;
uniform float uShift;
float body(vec3 p, bool detail){
  float h=(p.y-674.)*(1./889.);
  if(h<-.11||h>1.)return 0.;
  vec3 q=(p-vec3(1060.,0.,500.))*vec3(.000138,.000206,.000138);
  vec4 n=textureLod(uNoise,q,0.);
  // Anchor weather to the landmarks while advecting the turbulence.
  vec2 region=p.xz+vec2(1.65,-.482)*uTime;
  vec2 loc=region-vec2(1500.,-2550.);
  float overcast=1.-smoothstep(1480.*1480.,3890.*3890.,dot(loc,loc));
  // Keep the southern edge of the great cloud bank scalloped. The main
  // valley looks into the blue gaps, with the deeper shelf to the north.
  float boundary=region.y+1147.*(n.b-.493)-436.*smoothstep(-70.,1441.,region.x);
  overcast*=1.-smoothstep(-2940.,-1009.,boundary);
  // A lower blanket of cloud extends to the high northern ridges.
  float stratus=(1.-smoothstep(-4420.,-2910.,region.y))*(1.-smoothstep(.2,.71,h));
  float h0 = h+(n.a-.47)*.27+(.5-n.r)*.115;
  float valley=1.-smoothstep(840.,2200.,length(region-vec2(380.,-420.)));
  float edgeSea=smoothstep(-3390.,-1480.,region.y);
  float profile = valley*.157+.361*(1.-smoothstep(0.,.222,h0)) + .359*h*h;
  float shelf=overcast*(1.-smoothstep(.213,.68,h));
  float dune=smoothstep(-.03,.308,h0+(.191*n.b+.151*n.a-.182));
  shelf*=mix(.25,1.,dune);
  profile+=.152*edgeSea*(1.-dune);
  profile+=.064*smoothstep(-3130.,-1420.,region.y)*(1.-smoothstep(-710.,406.,region.y));
  float f=n.r+.131*(n.b-.5)+.331*overcast+.411*stratus+.316*shelf-profile-.657-.043*smoothstep(-1570.,821.,region.y);
  // The updraft over the starting bend feeds a detached cottony bank.
  // It is high and compact enough to leave the river vista unobstructed.
  vec2 thermal=(region-vec2(112.,2617.))/vec2(571.,467.);
  float thermalY=(h-.49+.171*(n.a-.5))/.195;
  float cap=.459+.411*(n.b-.5)+.255*(n.g-.54)-.536*dot(thermal,thermal)-.51*thermalY*thermalY;
  f=max(f,cap);
  // The north-west ridge holds an orographic bank. A saddle on its
  // windward side leaves a vista before the first wall of cloud.
  vec2 passXZ=region-vec2(2450.,-3250.);
  float along=-.707107*(passXZ.x+passXZ.y),side=.707107*(passXZ.x-passXZ.y);
  float skirt=smoothstep(32.,234.,along)*(1.-smoothstep(1310.,2080.,along))
        *(1.-smoothstep(109.,564.,abs(side)+148.*(n.b-.48)));
  float bank=.17+.21*(n.g-.48)+.11*(n.a-.47)+.0049*(1208.-p.y);
  f=mix(f,clamp(f,bank-.045,bank+.147),skirt*smoothstep(824.,1039.,p.y));
  vec2 saddle=vec2((along+84.)/242.,side/320.);
  f=min(f,.0062*(1066.-p.y)+.584*dot(saddle,saddle)+.513*(n.g-.47));
  // Grow a low, broken shelf into a continuous rain deck. Match the
  // density probe in cloudprofile.js so the wake finds the new cloud.
  if(weatherFront.x>0.){
    float sheet=.384+.83*(n.r-.5)+.27*(n.g-.43)-2.54*(h0-.411)*(h0-.411);
    f=mix(f,max(f,sheet),weatherFront.x);
  }
  if(f<-.27) return 0.;
  vec4 cell = textureLod(uNoise,p*.00069+n.a*.057,0.);
  f += .338*(cell.g-.486)+.182*(cell.r-.5);
  // The remaining [0,1] noise taps can add at most .094652 + .036268.
  // Skip taps only if the full sum is already outside the density ramp.
  if(detail && f<.22){
    if(f<-.124)return 0.;
    vec4 edge = textureLod(uNoise,p*.00236+vec3(.1,uTime*.00072,.4)+cell.r*.11,0.);
    f+=.124*(edge.g-.527)+.072*(edge.r-.5);
    if(f<-.029)return 0.;
    if (uQuality>.5 && f<.189) {
      vec4 turbulence=textureLod(uNoise,p*.00671+edge.r*.09+vec3(0.,uTime*.001,.1),0.);
      f+=.044*(turbulence.g-.528)+.031*(turbulence.a-.5);
    }
  }
  return smoothstep(.008,.149,f)*smoothstep(0.,.13,h0)*(1.-smoothstep(.83,1.,h));
}
`,k3=`
${Bl}
uniform vec3 cloudOrigin;
uniform sampler2D groundHeight;
void main(){
  vec2 foot=cloudOrigin.xy+(vUv-.5)/cloudOrigin.z;
  vec3 p=vec3(foot.x,0.,foot.y);
  vec3 wind=vec3(-1.65,0.,.482)*uTime;
  float sum=0.;
  for(int i=0;i<14;i++){
    vec3 place=p+uSun*((666.+float(i)*63.)/uSun.y)+wind;
    sum+=body(place,false);
  }
  float shade=1.-exp(-.47*sum);
  // Project mountain horizons in the actual direction of daylight.
  // A spare channel carries the lowest unobstructed elevation. Receivers
  // above a ridge (trees, spray) therefore do not inherit its whole shadow.
  float ceiling=0.;
  float range=16.;
  for(int j=0;j<34;j++){
    float ground=textureLod(groundHeight,(foot+range*uSun.xz+4610.)/9216.,0.).r;
    ceiling=max(ceiling,ground-range*uSun.y);
    range=range*1.13+12.;
  }
  gl_FragColor=vec4(shade,ceiling/2670.,0.,1.);
}
`,z3=`
${Bl}
${g3}
float cloudAngle(vec3 dir){
  return max(.0,dot(dir,sunward)*(1.-2.*climate.w));
}
vec3 cloudColour(float top,float mu,float shadow,float farFog){
  float sun=exp(-shadow*1.894);
  float scatter=exp(-shadow*.637);
  float forward=pow(mu,7.)*.204+pow(mu,35.)*.822;
  float warm=climate.z;
  float evening=smoothstep(-.54,.54,-sunward.x);
  float elevation=smoothstep(-.139,.027,climate.x);
  vec3 diffuse=mix(vec3(.186,.278,.407),vec3(.327,.429,.575),top);
  diffuse*=.728+.27*scatter;
  vec3 direct=vec3(1.,.934,.809)*keyLight;
  vec3 ambient=diffuse*skyFill;
  vec3 grazing=mix(vec3(.948,.452,.411),vec3(1.33,.682,.402),elevation);
  // Single scattering lights the rim. Two softer lobes preserve light
  // inside a deep bank without flattening the folds of its upper surface.
  vec3 bounced=mix(vec3(.218,.256,.316),vec3(.235,.123,.223),warm);
  ambient+=bounced*skyFill*(.144+.291*scatter+.195*top);
  ambient+=warm*(.282+.663*mu)*vec3(.244,.101,.111)*(.73+.29*top);
  vec3 lit=ambient+direct*((.592+forward)*sun+.128*scatter);
  lit+=grazing*warm*(.142+.286*mu)*(sun+.113*scatter);
  lit*=mix(vec3(1.),mix(vec3(.943,1.013,1.119),vec3(1.141,.948,.778),evening),warm);
  lit+=vec3(.024,.063,.089)*climate.w*(.2+.73*mu)*sun;
  vec3 horizon=mix(vec3(.553,.71,.919),mix(vec3(.666,.385,.517),vec3(.978,.374,.231),evening),warm);
  horizon*=mix(vec3(.247,.217,.385),vec3(1.),smoothstep(-.182,.001,climate.x));
  horizon=mix(horizon,vec3(.053,.112,.217),climate.w);
  if(weatherFront.y>0.){
    float grey=dot(lit,vec3(.22,.61,.17));
    lit=mix(lit,grey*vec3(.83,.952,1.093),weatherFront.y*.44);
    lit*=1.-weatherFront.z*(.10+.24*(1.-top));
    horizon=mix(horizon,vec3(.455,.592,.718)*skyFill,weatherFront.y);
  }
  return mix(lit,horizon+keyLight*.097*mu,farFog*.861);
}
vec3 illuminate(vec3 p, float density,float mu,float farFog) {
  float top=clamp((p.y-682.)/842.,0.,1.);
  float shadow=.185*density + .76*body(p+uSun*38.,true)
                         + .83*body(p+uSun*91.,false)
                         + 1.18*body(p+uSun*226.,false);
  if(uQuality>1.5) shadow+=1.4*body(p+uSun*448.,false);
  vec3 col=cloudColour(top,mu,shadow,farFog);
  float bottom=(1.-smoothstep(.155,.54,top))*smoothstep(.66,2.,shadow);
  if(bottom>.0){
    vec4 dep=textureLod(uNoise,p*vec3(.00054,.00024,.00054),0.);
    col+=bottom*skyFill*(vec3(.069,.084,.091)+vec3(.138,.153,.163)*
        smoothstep(.184,.85,.57*dep.g+.43*dep.a));
  }
  return col;
}
vec2 slab(float y,float direction, float floorY, float ceiling, float limit){
  float inv = 1./(abs(direction)<.00001?.00001:direction);
  vec2 q=(vec2(floorY,ceiling)-y)*inv;
  return vec2(max(15.,min(q.x,q.y)),min(limit,max(q.x,q.y)));
}
${u3}
vec4 cumulus(vec3 ro,vec3 rd, float farPoint,float xi) {
  vec2 span=slab(ro.y,rd.y,578.,1563.,min(13800.,farPoint));
  vec2 nearWake=wakeRange(ro,rd);
  bool within=nearWake.x<15.&&nearWake.y>1.&&ro.y>580.&&ro.y<1560.;
  if(within)span.x=1.16;
  if(span.y<=span.x) return vec4(0.);
  vec4 sum=vec4(0.);
  float mu=cloudAngle(rd);
  float grain=uQuality<.5?.83:(uQuality<1.5?.435:.293);
  float distanceAlong=span.x;
  float stepSize=0.;
  vec3 wind=vec3(-1.65,0.,.482)*uTime;
  for(int i=0;i<276;i++){
    if(distanceAlong>=span.y || sum.a>.992)break;
    bool local=distanceAlong+10.>nearWake.x&&distanceAlong<nearWake.y;
    float stepDist=min(134.,15.8+distanceAlong*.036)*grain;
    if(local)stepDist=min(stepDist,(.269+distanceAlong*.063)*(.64+grain));
    stepSize=min(span.y-distanceAlong,stepDist);
    float d=distanceAlong+stepSize*mix(.5,xi,local?mix(.77,1.,smoothstep(0.,70.,distanceAlong)):1.);
    vec3 p=ro+rd*d;
    vec4 wake=vec4(1.,0.,0.,0.);
    if(local)p=turnCloud(p,wake);
    p+=wind;
    float den=wake.x>.001?body(p,true)*wake.x:0.;
    den=max(den,wake.w);
    if(den>.002){
      float farFog=1.-exp(-d*(.000088+weatherFront.y*(.000035+.000182*weatherFront.z+.000137*weatherFront.w)));
      vec3 color=cloudRim(illuminate(p,den,mu,farFog),wake,den);
      float coverage=1.-exp(-den*stepSize*(.042+.181*wake.z));
      coverage *= mix(smoothstep(0.,85.,d),smoothstep(1.14,4.61,d),smoothstep(.0,.51,wake.z))*(1.-smoothstep(8200.,13800.,d));
      sum+=vec4(color,1.)*(coverage*(1.-sum.a));
    }
    distanceAlong+=stepSize;
  }
  return sum;
}
// Distant slanting rain drifts in and out between the ridges. In broken
// cloud, instead sample the actual projected gaps for shafts of sunlight.
// Restrict this to the lower air beyond the playable foreground.
uniform sampler2D cloudShade;
uniform vec3 cloudOrigin;
vec4 valleyWeather(vec3 ro,vec3 rd,float endT,float xi){
  float exposure=weatherFront.y;
  if(exposure<.001||endT<120.)return vec4(0.);
  vec2 span=slab(ro.y,rd.y,8.,809.,min(endT,3480.));
  span.x=max(span.x,120.);
  if(span.y<=span.x)return vec4(0.);
  float curtain=weatherFront.z+.53*weatherFront.w;
  float rays=smoothstep(.045,.24,exposure)*(1.-smoothstep(.26,.58,exposure));
  rays*=smoothstep(.008,.136,climate.x)*step(.000001,cloudOrigin.z);
  if(curtain+rays<.001)return vec4(0.);
  float stride=(span.y-span.x)/12.;
  vec2 offset=uSun.xz/max(.09,uSun.y);
  float drops=0.,beams=0.;
  for(int j=0;j<12;j++){
    float travel=span.x+stride*(float(j)+mix(.5,xi,.59));
    vec3 p=ro+rd*travel;
    float edge=smoothstep(120.,498.,travel)*(1.-smoothstep(2330.,3480.,travel));
    edge*=smoothstep(8.,106.,p.y)*(1.-smoothstep(581.,809.,p.y));
    if(curtain>.001){
      vec2 drift=p.xz+vec2(.18,.068)*p.y-vec2(6.33,2.16)*weatherSurface.w;
      vec3 cell=vec3(drift*.000269,p.y*.000032);
      vec4 pattern=textureLod(uNoise,cell,0.);
      float veil=textureLod(uNoise,cell*3.71+pattern.g*.041,0.).r;
      drops+=edge*smoothstep(.475,.683,pattern.r*.78+veil*.22);
    }
    if(rays>.001){
      vec2 uv=(p.xz-p.y*offset-cloudOrigin.xy)*cloudOrigin.z+.5;
      float cloud=textureLod(cloudShade,uv,0.).r;
      float gap=1.-smoothstep(.064,.43,cloud);
      float wall=textureLod(uCeiling,p.xz/9216.+.50065,0.).r*2040.;
      beams+=edge*gap*smoothstep(-4.,38.,p.y-wall);
    }
  }
  float alpha=1.-exp(-drops*stride*curtain*.000209);
  float forward=max(0.,dot(rd,uSun));
  float lit=beams*rays*stride*(.000017+.000087*forward*forward);
  return vec4(skyFill*vec3(.433,.501,.578)*alpha+keyLight*vec3(1.,.921,.772)*lit,alpha);
}
// Sunlight returned by droplets after a passing shower. Evaluate the
// primary bow around the antisolar direction on the same rays (including
// reflections) as the cloud layer. A short path through rain cannot light
// the foreground, and a ridge in shadow dims its section of the arc.
uniform float uBow;
vec3 afterRain(vec3 ro,vec3 rd,float endT){
  float axis=-dot(rd,sunward);
  if(axis<.704||axis>.799||endT<121.)return vec3(0.);
  vec2 span=slab(ro.y,rd.y,0.,1080.,min(1990.,endT));
  float path=span.y-span.x;
  if(path<120.)return vec3(0.);
  vec3 site=ro+rd*mix(span.x,span.y,.48);
  float wall=textureLod(uCeiling,site.xz/9216.+.50065,0.).r*2040.;
  float lit=mix(.35,1.,smoothstep(-75.,81.,site.y-wall));
  vec3 cell=site*.00034-vec3(.0019,.0,.00071)*weatherSurface.w;
  float veil=textureLod(uNoise,cell,0.).r;
  float light=smoothstep(.009,.154,sunward.y)*smoothstep(120.,1240.,path)*lit;
  // Disperse the outer red caustic through the inner blue-violet edge.
  vec3 band=(axis-vec3(.7419,.7523,.7634))*vec3(102.,94.,95.);
  vec3 spectrum=exp(-band*band)+.16*exp(-.2*band*band);
  return spectrum*(.137+.123*veil)*light*uBow;
}
vec4 mountainMist(vec3 ro,vec3 rd,float endT,float xi){
  vec2 span=slab(ro.y,rd.y,45.,687.,min(endT,4100.));
  if(span.y<=span.x)return vec4(0.);
  vec2 a=ro.xz-vec2(0.,-1450.);
  float nearest=clamp(-dot(a,rd.xz)/max(.001,dot(rd.xz,rd.xz)),span.x,span.y);
  if(length(a+rd.xz*nearest)>2040.)return vec4(0.);
  float stepSize=(span.y-span.x)/23.;
  vec4 mist=vec4(0.);
  float forward=pow(max(dot(uSun,rd),.0),3.);
  for(int i=0;i<23;i++){
    float k=span.x+(float(i)+xi)*stepSize;
    vec3 p=ro+rd*k;
    if(k<=235.||k>=3720.||p.y<117.||p.y>499.)continue;
    float edge=1.-smoothstep(490.,2020.,length(p.xz-vec2(0.,-1450.)));
    if(edge<.003)continue;
    vec3 q=p*vec3(.00029,.00113,.00029)+vec3(-.00056,0.,.00018)*uTime;
    vec4 n=textureLod(uNoise,q,0.);
    float f=textureLod(uNoise,q*3.92,0.).r;
    float dy=abs(p.y-308.-143.*(n.a-.5));
    float den=smoothstep(.509,.79,.65*n.r+.35*f)*(1.-smoothstep(0.,119.,dy));
    float gateY=textureLod(uCeiling,p.xz/9216.+.50065,0.).r*2040.;
    float lit=smoothstep(-21.,27.,p.y-gateY);
    float extinction=den*.00146*edge*smoothstep(235.,721.,k)*(1.-smoothstep(2240.,3720.,k));
    float alpha=1.-exp(-extinction*stepSize);
    vec3 color=mix(vec3(.208,.328,.445),vec3(.678,.785,.88),lit)*surfaceLight+vec3(.337,.28,.204)*forward*lit*keyLight;
    mist+=vec4(color,1.)*(alpha*(1.-mist.a));
  }
  return mist;
}
void main(){
  float z=texture2D(uDepth,vUv).r;
  float viewDepth=(uClip.x*uClip.y)/(uClip.y-z*(uClip.y-uClip.x));
  vec3 rd=normalize(vRay);
  float farPoint=z>.999999?24000.:viewDepth*length(vRay)*7.5;
  if(farPoint<108.){gl_FragColor=vec4(0.);return;}
  float xi=mix(.5,fract(texture2D(uJitter,gl_FragCoord.xy/32.).r+uShift),.867);
  vec4 cloud=cumulus(skyEye,rd,farPoint,xi);
  // Upper towers are sorted by height. Skip the extra march when
  // lower cumulus, terrain or a mountain already blocks the whole ray.
  if(skyEye.y>1510.||cloud.a<.985){
    vec4 tower=highCumulus(skyEye,rd,farPoint,xi);
    cloud=rd.y<.0?tower+cloud*(1.-tower.a):cloud+tower*(1.-cloud.a);
  }
  vec4 mist=mountainMist(skyEye,rd,farPoint,xi);
  if(weatherFront.y>0.){
    vec4 air=valleyWeather(skyEye,rd,farPoint,xi);
    mist+=air*(1.-mist.a);
  }
  if(uBow>.0001&&sunward.y>.009)mist.rgb+=afterRain(skyEye,rd,farPoint);
  gl_FragColor=rd.y>0.?mist+cloud*(1.-mist.a):cloud+mist*(1.-cloud.a);
}
`,S3=`
uniform sampler2D uLayer;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 d=uTexel*.503;
  vec4 c=texture2D(uLayer,vUv)*.176;
  c+=.086*(texture2D(uLayer,vUv+vec2(0.,d.y))+texture2D(uLayer,vUv-vec2(0.,d.y))+texture2D(uLayer,vUv+vec2(d.x,0.))+texture2D(uLayer,vUv-vec2(d.x,0.)));
  c+=.12*(texture2D(uLayer,vUv+d)+texture2D(uLayer,vUv-d)
           +texture2D(uLayer,vUv+vec2(d.x,-d.y))+texture2D(uLayer,vUv+vec2(-d.x,d.y)));
  gl_FragColor=c;
}
`;function M3(n){const{data:e,width:t}=n.image,s=new Float64Array(4);function o(r,c,l){r=r*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(r),d=Math.floor(c),p=Math.floor(l);r-=h,c-=d,l-=p,h=(h%t+t)%t,d=(d%t+t)%t,p=(p%t+t)%t;const f=h===t-1?4-4*t:4,u=d===t-1?(1-t)*4*t:4*t,b=p===t-1?(1-t)*4*t*t:4*t*t,m=4*(h+t*(d+t*p));for(let g=0;g<4;g++){const v=m+g,w=(e[v]*(1-r)+e[v+f]*r)*(1-c)+(e[v+u]*(1-r)+e[v+f+u]*r)*c,z=(e[v+b]*(1-r)+e[v+f+b]*r)*(1-c)+(e[v+u+b]*(1-r)+e[v+f+u+b]*r)*c;s[g]=(w*(1-l)+z*l)/255}return s}function i(r,c,l,h,d,p){const f=(c-674)/889;if(f<-.11||f>1)return 0;const u=r-1500,b=l+2550,m=r-1.65*h,g=l+.482*h,[v,w,z,x]=o((m-1060)*138e-6,c*206e-6,(g-500)*138e-6),M=l+1147*(z-.493)-436*j(-70,1441,r),S=(1-j(1480**2,3890**2,u*u+b*b))*(1-j(-2940,-1009,M)),q=(1-j(-4420,-2910,l))*(1-j(.2,.71,f)),F=f+(x-.47)*.27+(.5-v)*.115;if(F<=0)return 0;const A=1-j(840,2200,Math.hypot(r-380,l+420)),L=j(-.03,.308,F+.191*z+.151*x-.182),C=S*(1-j(.213,.68,f))*(.25+.75*L),B=A*.157+.361*(1-j(0,.222,F))+.359*f*f+.152*j(-3390,-1480,l)*(1-L)+.064*j(-3130,-1420,l)*(1-j(-710,406,l));let E=v+.131*(z-.5)+.331*S+.411*q+.316*C-B-.657-.043*j(-1570,821,l);const O=((r-112)/571)**2+((l-2617)/467)**2,I=(f-.49+.171*(x-.5))/.195;E=Math.max(E,.459+.411*(z-.5)+.255*(w-.54)-.536*O-.51*I*I);const Q=-.707107*(r-2450+l+3250),$=.707107*(r-2450-l-3250),H=j(32,234,Q)*(1-j(1310,2080,Q))*(1-j(109,564,Math.abs($)+148*(z-.48))),W=.17+.21*(w-.48)+.11*(x-.47)+.0049*(1208-c);E+=(Math.max(W-.045,Math.min(W+.147,E))-E)*H*j(824,1039,c);const X=((Q+84)/242)**2+($/320)**2;if(E=Math.min(E,.0062*(1066-c)+.584*X+.513*(w-.47)),p>0){const ie=.384+.83*(v-.5)+.27*(w-.43)-2.54*(F-.411)**2;E+=Math.max(0,ie-E)*p}if(E<-.27)return 0;const[_,re]=o(m*69e-5+x*.057,c*69e-5+x*.057,g*69e-5+x*.057);if(E+=.338*(re-.486)+.182*(_-.5),E<.22){const[ie,J]=o(m*.00236+.1+_*.11,c*.00236+h*72e-5+_*.11,g*.00236+.4+_*.11);if(E+=.124*(J-.527)+.072*(ie-.5),d){const[,de,,oe]=o(m*.00671+ie*.09,c*.00671+ie*.09+h*.001,g*.00671+ie*.09+.1);E+=.044*(de-.528)+.031*(oe-.5)}}return j(.008,.149,E)*j(0,.13,F)*(1-j(.83,1,f))}function a(r,c,l,h,d){const p=(c-1530)/1450;if(p<=0||p>=1)return 0;const f=r-2.13*h,u=l+.659*h,b=j(1630,2870,Math.hypot(r-1500,l+2550)),[m,,g,v]=o(93e-6*f+.017,146e-6*c+.17,101e-6*u+.51);let w=m+.22*v+.085*g-.824+.128*(b-1)+.022-.144*j(-2850,-860,l);if(w-=.36*(1-j(0,.231,p))+.257*p*p,w<-.231)return 0;const[z,x]=o(f*49e-5+m*.079,c*49e-5+m*.079,u*49e-5+m*.079);w+=.346*(x-.417)+.163*(z-.5);const M=.17*z+h*4e-4,[S,q,,F]=o(f*.00152+M,c*.00152+M,u*.00152+M);return w+=.114*(q-.52)+.071*(F-.5),d&&Math.abs(w)<.177&&(w+=.048*(o(f*.004731+S*.117,c*.004731+S*.117,u*.004731+S*.117)[1]-.57)),j(.024,.159,w)*j(0,.19,p)*(1-j(.666,1,p))}return(r,c,l,h=0,d=1,p=0)=>Math.max(i(r,c,l,h,d,p),a(r,c,l,h,d))}const Rr=7.5,zt=n=>({value:n});function Xi(n,e,t){const s=new m0;s.setAttribute("position",new Ts([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new Me({uniforms:n,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),a=new Kt(s,i);return a.frustumCulled=!1,a.renderOrder=9998,a}class j3{light=d3();weather=$1();preview=$1();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new J0(512,512,{depthBuffer:!1,format:u2});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new J0(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new pn(t,2304,2304,Ri,Sl),this.source.magFilter=this.source.minFilter=Pr,this.source.needsUpdate=!0;const o=v3();this.flow=b3(M3(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:zt(1080),skyEye:zt(this.eye),uJitter:zt(x3()),uShift:zt(0),uCeiling:zt(y3(t)),uNoise:zt(o),uTime:zt(0),uBow:zt(0),uQuality:zt(1),uClip:zt(new wt),uDepth:zt(null),uTexel:zt(new wt),uLayer:zt(this.layer.texture),cloudShade:zt(this.projected.texture),cloudOrigin:zt(this.origin),groundHeight:zt(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=Xi(i,w3,"sky"),e.add(this.sky),this.shadow=Xi(i,k3,"shadow"),this.march=Xi(i,z3,"cloud"),this.resolve=Xi(i,S3,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:a,eye:r,origin:c,centre:l,light:h}=this;r.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(Rr),a.uTime.value=s,a.uQuality.value=o;const d=s-this.before;if(d!==0){const u=this.rider.set(i.x,i.y,i.z+32).multiplyScalar(Rr);this.speed.copy(u).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(u),this.before=s,this.flow.advance({p:u,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:D(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:p,z:f}=r;(Math.hypot(p-l.x,f-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(p/24),24*Math.round(f/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const a=D(Math.round(o.uQuality.value),0,2),r=Math.min([.32,.528,.715][a],Math.sqrt([145e3,536e3,128e4][a]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*r)),l=Math.max(1,Math.ceil(s.height*r));i.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const Dr=["雷","水","木","火","土"],Ca=["头饰","胸甲","护腕","护腿","鞋子","饰品"],s0=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],m1=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],Vl={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},ki=(n,e)=>Vl[n]+" +"+e+(["crit","break","heal","haste","damage"].includes(n)?"%":""),Xt=(n,e,t,s,o,i,a,r)=>({slot:n,name:e,icon:t,stat:s,n:o,token:i,source:a,desc:r}),Lt=[Xt(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),Xt(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),Xt(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),Xt(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),Xt(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),Xt(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),Xt(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),Xt(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),Xt(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),Xt(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),Xt(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),Xt(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),Xt(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],fn=(n,e)=>!e.token||n.opened.includes(e.token)||n.flags.includes(e.token),Ia=(n,e)=>Lt.find(t=>t.name===n.gear[e]&&t.slot===e&&fn(n,t))||Lt[e],Gl=["root","force","step","soul","mind"],tt=(n,e,t,s,o,i,a,r=!1)=>({x:n,y:e,name:t,icon:s,bonus:o,n:i,parent:a,short:r}),Ls=[tt(50,93,"起手式","sword","attack",1,[]),tt(26,81,"卸势 · 弹挡","guard","poise",6,[0]),tt(74,81,"巧方 · 偏锋","sword","crit",2,[0]),tt(11,61,"弹招 · 震击","heavy","break",4,[1]),tt(89,61,"借劲身法","roll","step",2,[2]),tt(11,40,"蓄势 · 重劈","attack","force",2,[3]),tt(50,61,"完美弹反","sword","poise",9,[3,4]),tt(89,40,"反震 · 卸劲","guard","defense",6,[4]),tt(11,23,"崩决 · 裂地","burst","break",7,[5]),tt(89,23,"身形 · 乘风","roll","step",3,[7]),tt(50,40,"大结点","spell","attack",3,[6]),tt(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),tt(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),tt(50,2,"终极绝技","burst","crit",4,[11,12]),tt(16,74,"小树杈","sword","attack",1,[1],!0),tt(31,57,"小树杈","burst","damage",6,[3],!0),tt(30,38,"小结点","sword","force",3,[5],!0),tt(69,38,"小结点","roll","step",3,[7],!0),tt(69,57,"小结点","guard","root",2,[4],!0),tt(84,74,"小树杈","pack","energy",6,[2],!0),tt(50,77,"小树杈","flame","break",3,[0],!0),tt(50,20,"极意 · 破阵","art","soul",4,[10],!0)],q3=["step","force","break","haste","soul","root","heal"],_1=[3,3,8,9,4,3,14],X1=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function Ya(n,e){const t=Ls[e],s=q3[n];return e===10?{...t,name:"大结点 · "+m1[n],bonus:s,n:_1[n]}:e===0?{...t,name:"起手式 · "+X1[n][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][n]}:n===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:X1[n][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:V(1,Math.round(_1[n]/2))}:t}const b1=(n,e)=>n+"-"+e,zi=(n,e,t)=>t===0||n.skills.includes(b1(e,t)),g1=(n,e,t)=>Ls[t].parent.every(s=>zi(n,e,s)),Co=(n,e)=>e<4||e===4&&(n.flags.includes("under")||n.chapter>=1)||e===5&&n.seen.includes("falls")||e===6&&n.cleared.includes("watcher"),Er=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function Hl(n){return V(0,4+(n.level-1)*2+we(n.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>n.flags.includes(e)).length+ +(n.chapter>=3)*2+ +(n.chapter>=4)*3-n.skills.length)}const it=(n,e)=>{let t=0;for(const s of n.gear){const o=T3.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of n.skills){const o=Ul.get(s);o&&o.bonus===e&&(t+=o.n)}return t},T3=new Map(Lt.map(n=>[n.name,n])),Ul=new Map(s0.flatMap((n,e)=>Ls.map((t,s)=>[b1(e,s),Ya(e,s)]))),Ol=n=>Z(.7,.082+(it(n,"crit")+it(n,"mind")*.56)*.01),Wl=n=>1.5+it(n,"damage")*.01+it(n,"mind")*.011,Br=n=>1+it(n,"break")*.01+(n.school===2?.12:0)+it(n,"force")*.017,Nl=n=>n.level*4+it(n,"root")*2+it(n,"defense")+(n.school===5?14:0)+(n.element===4?16:0),$a=n=>1-D(it(n,"haste")/100,0,.39),F3=n=>[8,7,8,6,6].map((e,t)=>e+n.level*2+it(n,Gl[t]));function A3(n){n.element=D(we(n.element),0,4),n.school=D(we(n.school),0,6),n.gear=Ca.map((e,t)=>Ia(n,t).name),n.skills=n.skills.filter(e=>Ul.has(e)&&!e.endsWith("-0")),Co(n,n.school)||(n.school=2)}const Ql=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],zs=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],v1=["doses","tea","balm","elixir"],Vr=n=>n[v1[n.quick]],Gr=n=>(1+it(n,"heal")*.01)*(n.element===2?1.2:1);function P3(n,e){return e==="burst"?n.element===0?1.15:1:e==="spell"?(1+it(n,"soul")*.034)*(n.school===4?1.16:1)*(n.element===1?1.16:1):e==="heavy"?(n.school===1?1.18:1)*(n.element===3?1.12:1):e==="wheel"||e==="lunge"?n.school===3?1.15:1:n.school===0&&e!=="riposte"?1.12:1}const Il=n=>n.school===4?15:18,Hr=n=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][n.quick],At=2106161,Tn=4805223,Ds=16776689,Zi=12963802;function L3(){const n=[],e=[],t=[],s=[];function o(c,l,h,d=!1){const p=n.length/3,f=d?c:c+1;for(let u=0;u<=l;u++)for(let b=0;b<f;b++){const[m,g,v,w,z=0]=h(b/c,u/l,b,u),x=new r0(w);if(n.push(m,g,v),e.push(x.r,x.g,x.b),s.push(z),u<l&&b<c){const M=p+u*f+b,S=p+u*f+(b+1)%f;t.push(M,S,M+f,S,S+f,M+f)}}}function i(c,l=0,h=9){o(h,c.length-1,(d,p,f,u)=>{const[b,m,g,v,w,z=0]=c[u];return[l+z+g*k(G*d),m+v*T(G*d),b,w]},!0)}function a(c,l,h,d,p,f,u,b=8){o(b,5,(m,g)=>{const v=P*(g-.5);return[c+d*k(m*G)*T(v),l+p*T(m*G)*T(v),h+f*k(v),u]},!0)}i([[-.344,.01,.015,.021,At],[-.246,.008,.075,.086,Zi],[-.12,0,.108,.124,Ds],[.01,0,.127,.124,Ds],[.191,.009,.088,.075,Ds],[.322,.016,.042,.034,Zi],[.43,.014,.014,.013,At]],0,12),i([[-.913,.096,.004,.004,At],[-.835,.102,.043,.049,At],[-.742,.088,.028,.031,At],[-.621,.089,.029,.03,At],[-.491,.059,.031,.034,At],[-.344,.014,.036,.044,At],[-.243,.012,.047,.049,Ds]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),a(0,.115,-.836,.044,.043,.073,Ds),a(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){a(c*.041,.117,-.859,.009,.012,.013,At,6),i([[.156,-.02,.024,.025,Tn],[.323,-.038,.014,.013,At],[.551,-.047,.009,.009,At],[.597,-.044,.014,.014,Tn],[.648,-.051,.009,.009,At],[.941,-.063,.007,.008,At],[1.031,-.068,.001,.001,Tn,.022*c]],c*.034,5),o(7,12,(l,h)=>{const d=k(h*P),p=.065+.979*h,f=-.18-.072*k(h*P)+.149*h*h+l*(.312+.178*d-.148*h),u=.058+.041*d+.062*k(P*l)-.036*l-.089*h*h;return[c*p,u,f,l>.91?Zi:Ds,.93]});for(let l=0;l<19;l++){const h=l/18,d=V(0,(h-.56)/.44),p=.111+.88*h,f=.006+.33*d,u=.046+.022*h+.015*d,b=.272+.14*k(P*h)-.151*d*d,m=-.025+.038*T(P*h);o(3,6,(g,v)=>{const w=p+f*v+(g-.5)*u*1.58*(1-v**4),z=m+v*b-(g-.5)*f*.23,x=.059+.075*k(P*h)-.084*h*h-.049*v+.028*k(P*v)-.015*g+.009*k(4*l)*v;return[w*c,x,z,v<.25?Zi:l%3?At:3158852,1+.34*v]})}for(let l=0;l<4;l++)o(2,4,(h,d)=>[(.016+l*.024+.051*d+(h-.5)*.054*(1-d**4))*c,.075-.042*d+.024*k(P*d),.15+d*(.335-.033*l),d<.34?Ds:At])}const r=new m0;return r.setAttribute("position",new Ts(n,3)),r.setAttribute("color",new Ts(e,3)),r.setAttribute("plume",new Ts(s,1)),r.setIndex(t),r.computeVertexNormals(),r}const C3=`
varying vec3 at,tone,axis;
      attribute float plume;
      attribute vec3 stroke;
      uniform float stamp;
      mat2 hinge(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }
void main(){
 vec3 objectNormal=normal;
      float phase=stroke.x-(plume-1.)*.97;
      float spread=stroke.y, side=sign(position.x);
      float flap=.095+spread*.57*sin(phase);
      float fold=-.095+spread*(.59*sin(phase-.89)-.20);
      float outer=smoothstep(.32,.79,abs(position.x));
      if(plume>.1) objectNormal.xy=hinge(side*(flap+outer*fold))*objectNormal.xy;
      vec3 transformed=position;
      if(plume>.1){
        vec2 p=vec2(abs(position.x)-.07, position.y-.055);
        vec2 joint=vec2(.48,.038);
        p=mix(p,joint+hinge(fold)*(p-joint),outer);
        p=hinge(flap)*p;
        transformed.xy=vec2((p.x+.07)*side, p.y+.055);
        transformed.z+=outer*(.059*spread*cos(phase-.74)+.008*sin(stamp*3.+stroke.z));
      }

  axis=mat3(instanceMatrix)*objectNormal;
  tone=color;
  at=(instanceMatrix*vec4(transformed,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}
`,R3=kt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function Ko(n,e,t,s){const o=new Et(s.map(([a,r,c])=>y(a,r,c)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:n,start:t,road:o,range:i,speed:e}}const Z1=[Ko(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),Ko(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),Ko(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),Ko(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),Ko(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function D3(n,e){const t=Z1.reduce((m,g)=>m+g.count,0),s=L3(),o={value:0},i=new as(new Float32Array(t*3),3).setUsage(G0);s.setAttribute("stroke",i);const a=new Me({name:"丹顶鹤",uniforms:{...n.uniforms,stamp:o},vertexColors:!0,vertexShader:C3,fragmentShader:R3,side:ct}),r=new co(s,a,t);r.name="群鹤 · 沿溪",r.instanceMatrix.setUsage(G0),r.frustumCulled=!1,r.count=0,e.add(r);const c=new Ml,l=y(),h=y(),d=y(),p=y(),f=y(),u=m=>Math.atan2(-m.x,-m.z);function b(m,g){let v=0,w=1/0;o.value=m;for(const[z,{count:x,start:M,road:S,range:q,speed:F}]of Z1.entries()){const A=M+m*F;for(let L=0;L<x;L++){const C=L+z*11,B=Math.ceil(L/2),E=(L%2?1:-1)*B*(2.91+.52*T(C*13))+.44*k(m*.56+C),O=B*(3.18+.96*k(1.25*C))+.43*k(m*.53+C),I=Wt((A-O)/q);if(S.getPointAt(I,p),p.distanceToSquared(n.cam.position)>(n.quality===0?135:256)**2)continue;S.getTangentAt(I,l),S.getTangentAt(Wt(I-.008),h),S.getTangentAt(Wt(I+.008),d);const Q=u(l),$=D(We(u(d)-u(h))*F*F/(q*.016*10),-.58,.58),H=m*(8.88+.62*T(C*3.1))+C*2.16,W=.054+.936*j(-.64,.19,k(m*.87+C*.94)+.95*l.y);p.x+=T(Q)*E,p.z-=k(Q)*E,p.y+=.73*k(m*.53+C*.93)+.053*W*T(H)+.12*E*$;const X=p.distanceTo(g);X<w&&(w=X,f.copy(p));const _=j(8.6,1.46,X);p.y+=3.6*_,p.x+=_*2.6*(L%2?1:-1),c.position.copy(p),c.rotation.set(Math.asin(l.y)+.034*T(m*.5+C*.93)+_*.26,Q+.035*k(m*.94+C*.91),$+.038*k(m*.71+C),"YXZ"),c.scale.setScalar(.858+.068*T(C*5.7)),c.updateMatrix(),r.setMatrixAt(v,c.matrix),i.setXYZ(v,H,V(W,_),C),v++}}return r.count=v,v&&(r.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),w}return{update:b,closest:f}}const Zt=(n,e,t,s,o,i,a)=>({id:n,name:e,x:t,z:s,r:o,look:i,desc:a}),Ye=[Zt("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),Zt("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),Zt("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),Zt("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),Zt("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),Zt("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),Zt("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),Zt("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),Zt("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),Zt("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),Zt("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),Zt("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),Zt("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],Ra=Object.fromEntries(Ye.map(n=>[n.id,n])),Fs=-176,As=-208,E3=352,Si=704,nt=Si+1,It=E3/Si,Ue=(n,e,t,s=!1)=>({name:n,pts:t,width:e,stone:s}),Ho=[Ue("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Ue("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Ue("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Ue("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Ue("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Ue("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Ue("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Ue("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Ue("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Ue("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Ue("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Ue("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Ue("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Ue("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Ue("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Ue("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Ue("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Ue("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Ue("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Ue("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Ue("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],Yl=[Ue("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Ue("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Ue("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Ue("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],$l=[Ue("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Ue("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Ue("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Ue("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],un=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],Ji={x:3,z:-93},Ro={x:6.2,z:2.45},xo={x:-86,z:43},St=(n,e,t,s,o,i=12,a=0)=>({x:n,z:e,w:t,d:s,rot:o*P/180,y:i,type:a}),Ps=[St(9.6,-11.35,10.3,6,-9,12,3),St(-9.4,-12.2,9.7,6.2,13,12,2),St(-16.3,-1.52,6.4,5.3,77,12,2),St(-10,14.4,7.3,5.4,169),St(10.8,13.1,8.2,5.3,-149),St(17.8,7.2,5.5,4,-83,12,2),St(-7.9,-23.6,6.6,4.7,14,13.5),St(6.5,-23.2,7,6,-36,13.3,1),St(-20.1,-16.9,5,4.7,125,11.9,2),St(-24.7,-2,7,5,70,11.6,1),St(-17.7,19.8,6,4.5,140,11.3,2),St(-8.1,24.7,6.6,5,165,11.3),St(9.5,23.5,7.5,4.5,-151,11.5,2),St(22.8,-5.7,7.4,5,-45,11.9,1),St(21.9,14.1,6.6,5.6,-130,11.4),St(16.8,-20.3,6.3,5,-21,12.2,2)];function B3(n,e,t){const s=n-t.x,o=e-t.z,i=k(t.rot),a=T(t.rot);return{x:a*s-i*o,z:i*s+a*o}}function eo(n,e){const t=s=>ee(n-s.x,e-s.z);return ee(n,e)<4.85?Ye[1]:t(Ye[2])<7.3?Ye[2]:U(n)<22&&U(e)<19?Ye[0]:U(n+34)<11&&U(e-18)<9||n<-26&&n>-46&&e>26&&e<34?Ye[5]:n>74&&e<-117||n>86&&e<-104?Ye[12]:n>33&&n<83&&e<-73||n>53&&n<84&&e<-54?Ye[11]:n<-36&&e<-62?Ye[3]:n<-32&&e<-6.2&&e>=-62&&n>-82?Ye[4]:n<-34&&e>-25?Ye[6]:n>24&&e>=-71&&e<25?Ye[9]:e>47&&n>=-36&&n<25?Ye[7]:n>=24&&e>=25?Ye[8]:e<-28?Ye[10]:Ye[0]}function ns(n,e=.6){const t=new Et(n.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const V3=nt*nt,Ft=()=>new Float32Array(V3),Ct=Ft(),Ss=Ft(),So=Ft(),Mi=Ft(),pt=Ft(),Kl=Ft(),V0=Ft(),Ur=Ft(),Or=Ft(),_l=Ft(),Xl=Ft(),J1=Ft(),Wr=Ft(),Zl=Ft(),Jl=Ft(),Ka=Ft(),ea=n=>D(Math.floor(n/It),0,Si);function Nr(n,e,t,s,o){const i=ea(n-Fs),a=ea(e-As),r=ea(t-Fs),c=ea(s-As);for(let l=a;l<=c;l++)for(let h=i;h<=r;h++)o(l*nt+h,Fs+h*It,As+l*It)}function ec(n,e){const t=ns(n,1.3),s=n.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const i=t[o-1],a=t[o];let r=n.width;if(s){let l=1/0;for(let h=1;h<n.pts.length;h++){const d=n.pts[h-1],p=n.pts[h],f=Qa(i.x,i.z,d[0],d[1],p[0],p[1]),u=ee(i.x-R(d[0],p[0],f),i.z-R(d[1],p[1],f));u<l&&(l=u,r=R(d[3]??n.width,p[3]??n.width,f))}}const c=r+(e?10:6);Nr(i.x-c,i.z-c,i.x+c,i.z+c,(l,h,d)=>{const p=Qa(h,d,i.x,i.z,a.x,a.z),f=h-R(i.x,a.x,p),u=d-R(i.z,a.z,p),b=st(f*f+u*u),m=R(i.y,a.y,p);if(e){if(n.name==="gorge"&&(d<46.35||h<-47)||n.name==="main"&&(d>46.35||d<-52.25)||n.name==="head"&&(d>=-52.25||d<-108.3)||n.name==="head"&&d>=-60&&U(h+56)>11||n.name==="east"&&d<-127.3)return;const g=b-r;if(g<Ka[l]){const v=1/V(.01,ee(a.x-i.x,a.z-i.z));Ur[l]=(a.x-i.x)*v,Or[l]=(a.z-i.z)*v,Ka[l]=g,Zl[l]=r,pt[l]=m,Kl[l]=n.name==="east"?1:0,Jl[l]=n.name==="gorge"?3:n.name==="east"?1.05:2.5,Wr[l]=n.name==="gorge"?1:0}}else{const g=n.name==="ford"||n.name==="bank"||n.name==="streamside"||n.name==="headland",v=1-j(r*.69,r+(g?2.78:5.4),b),w=v-D(b/r)*6e-4;w>J1[l]&&(_l[l]=m,Xl[l]=v,J1[l]=w);const z=1-j(r-.3,r+.42,b+ze(h*.83,d*.83)*.32);Ss[l]=V(Ss[l],z),n.stone&&(So[l]=V(So[l],z))}})}}function Qe(n,e,t,s,o,i){const a=(n-t)/o,r=(e-s)/i;return 1-j(.04,1,a*a+r*r)}function G3(n,e){const t=bt(n*.069,e*.069),s=ze(n*.5,e*.5),o=j(108,165,V(U(n),U(e+32)));let a=12+j(22,110,-e)*27+j(36,130,U(n))*9+o*(31+t*28)+(5*t+s*.27+ze(.022*n,.022*e)*8)*j(20,70,ee(n,e));if(a+=Qe(n,e,-63,-82,39,38)*4+Qe(n,e,-119,-65,37,39)*17,a+=Qe(n,e,-78,-55,24,21)*20+Qe(n,e,-36,-54,12,17)*12,n<-66&&n>-104&&e<-48&&e>-104){const l=Qe(n,e,-87,-69,13.1,12.4),h=Qe(n,e,-82,-80,14,17);a=R(a,50.6+t*7,h),a=R(a,57.85+t*2+s*.29,l)}if(a+=Qe(n,e,86,46,42,50)*9+Qe(n,e,37,-42,19,30)*9,a+=Qe(n,e,52,56,37,35)*6.66,a+=Qe(n,e,61,-102,28,25)*22,n<-41&&e>9){const l=Qe(n,e,-93,51,55,49),h=25.76-.374*(n+95)-.144*(e-53)+t*1.69+s*.33,d=Z(26.13+.031*(n+99)+t*1.29,h);a=R(a,d,l),a+=Qe(n,e,-82,41,9.75,6.9)*1.12}if(n>69&&e<-51){const l=j(103,128,n)*j(-51,-91,e)*j(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=Qe(n,e,155,-146,21,18)*11+Qe(n,e,148,-82,20,19)*5;a=R(a,h+d-j(142,170,n)*13,l);const p=j(69,79,n)*j(-99,-123,e)*j(-169,-143,e);a=R(a,40.7-.132*(e+124)+t*6.3,p);const f=1-j(4,13,U(e+123.5)+t*2);n>124?a=R(a,40.18+t*1.16,f*j(124,132,n)*j(151,139,n)):n<97&&(a=R(a,40.24+t*1.37,f*j(66,74,n)))}const r=103+.15*(e+120)+k(e*.12)*2,c=1-j(14,29,U(n-r)+t*4.8);if(a=R(a,12.7+t*3,c*j(56,106,-e)*j(135,128,-e)),a=R(a,7+t*3,Qe(n,e,54,-74,36,17)),n>70&&e<-52&&e>-117){const l=j(70,82,n)*j(112,90,n)*j(-117,-105,e)*j(-52,-65,e);a=R(a,Z(a,15.4+t*8.7+s*1.12),l)}return a=R(a,13+t*2,Qe(n,e,-1,70,55,28)),e<-52.25&&(a=R(a,e<-108.3?57:39.7,Qe(n,e,-59,-75,31,51))),e>=-52.25&&(a=R(a,9+t*1.2,Qe(n,e,-57,-42,24,20))),e>=46.35&&(a-=Qe(n,e,-1,53,21,17)*17),a}function H3(){Ka.fill(100),pt.fill(-200);for(const n of $l)ec(n,!0);for(const n of Ho)ec(n,!1);Nr(-176,-208,176,144,(n,e,t)=>{let s=G3(e,t);const o=ee(e,t),i=Xl[n];if(pt[n]>-100){const a=Ka[n]+bt(e*.5,t*.5)*.85,r=Zl[n],c=pt[n],l=D(-a/r),h=c-j(0,.8,l)*Jl[n]+ze(e*.55,t*.55)*.18,d=Wr[n]?4:.66;s=R(h+D(a,0,8)*d,s,j(0,Wr[n]?7:8.5,a)),Mi[n]=1-j(.4,3.7,a)}if(t>25&&t<35&&e>-40&&e<-23&&(s=R(s,7.12+ze(e*.76,t*.83)*.16,Qe(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=R(s,7.48+ze(e*.57,t*.51)*.14,Qe(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=R(s,8.26+ze(e*.63,t*.74)*.24,Qe(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const r=Qe(e,t,-14.66,75.44,17.31,7.29)*j(72.04,73.93,t);s=R(s,19.39+bt(e*.24,t*.22)*1.21,r)}if(s=R(s,12,1-j(18,30,o)),s=R(s,_l[n]+.022*ze(e*1.65,t*1.65),i),o<11.6&&(s=12,Ss[n]=1,So[n]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const a=rt(e,t,10);if(a?.name==="board"){const{pt:r,d:c,y:l}=a,h=a.side,d=j(39,46,r.x)*j(-115,-109,r.z)*(1-j(6.3,11.5,c)),p=bt(e*.28,t*.28),f=Qe(e,t,71.43,-67.25,8,14),u=R(l+13.36+10.13*p,l+2.91+3.63*p,f),b=(.69*ze(e*.48,t*.48)+.36*p)*j(1.87,3.53,c),m=R(u,l-21+p*3.48,j(-5.81,-1.42,h+b));s=R(s,m,d);const g=1-j(1.7,2.4,c);s=R(s,Z(s,l-.18),g)}}if(t<-113){const a=Z(e-78,132.5-e),r=12+1.5*ze(e/5,t/5),c=j(.59,6.95,a+ze(e*.18,t*.29)*.85)*j(14.3,3,U(t+123.5));s=R(s,Z(s,r),c),U(t+123.5)<2&&a>=0&&(s=Z(s,39.89-.32*a))}}if(e>-14&&e<15&&t<-93&&t>-118){const a=1-j(6.6,11.6,ee(e-1.2,t+104.8));s=R(s,37.3+ze(e*.71,t*.71)*.041,a),So[n]=V(So[n],a*.83),Ss[n]=V(Ss[n],a*.92)}Ct[n]=s});for(const n of Ps)Nr(n.x-11,n.z-11,n.x+11,n.z+11,(e,t,s)=>{const o=B3(t,s,n),i=V(U(o.x)-n.w/2,U(o.z)-n.d/2),a=1-j(.45,2.6,i);a>0&&(Ct[e]=R(Ct[e],n.y,a*(1-Ss[e]*j(.4,2.6,i))),V0[e]=V(V0[e],a))})}function a0(n,e,t){const s=D((e-Fs)/It,0,Si-.001),o=D((t-As)/It,0,Si-.001),i=we(s),a=we(o),r=a*nt+i,c=s-i,l=o-a;return R(R(n[r],n[r+1],c),R(n[r+nt],n[r+nt+1],c),l)}const pe=(n,e)=>a0(Ct,n,e),Xe=(n,e)=>a0(pt,n,e),Te=(n,e)=>a0(Ss,n,e),f0=(n,e)=>ee(pe(n+.5,e)-pe(n-.5,e),pe(n,e+.5)-pe(n,e-.5)),ji=(n,e)=>y(pe(n-.5,e)-pe(n+.5,e),1,pe(n,e-.5)-pe(n,e+.5)).normalize(),y1=Yl.map(n=>({name:n.name,w:n.width,path:ns(n,.55)}));function rt(n,e,t=0){let s=1/0,o=null;for(const{path:i,w:a,name:r}of y1)if(!(r==="stone"&&(n<-47||n>-21||e<9||e>28))&&!(r==="wood"&&(n<34||n>55||e<1||e>12))&&!(r==="board"&&(n<30-t||n>84+t||e>-54+t||e<-122-t))&&!(r==="rope"&&(n<73-t||n>138+t||e>-118+t||e<-130-t)))for(let c=1;c<i.length;c++){const l=i[c-1],h=i[c],d=Qa(n,e,l.x,l.z,h.x,h.z),p=n-R(l.x,h.x,d),f=e-R(l.z,h.z,d),u=p*p+f*f;u<s&&u<(a+t)**2&&(s=u,o={d:st(u),side:(f*(h.x-l.x)-p*(h.z-l.z)<0?-1:1)*st(u),pt:l.clone().lerp(h,d),dx:p,dz:f,w:a,name:r,y:R(l.y,h.y,d)})}return o}function eh(n,e){const t=rt(n,e);return t?V(t.y,pe(n,e)):pe(n,e)}function U3(n,e){const t=y(0,1,0);let s=se(72729);function o(a,r,c){return!(rt(a,r,c*.39)||Te(a,r)>.16||a0(V0,a,r)>.24||Te(a+c,r)+Te(a-c,r)+Te(a,r+c)+Te(a,r-c)>.43)}function i(a,r,c,l,h){const d=pe(a,r),p=c*.5;if(d<Xe(a,r)-.61||!o(a,r,p)||f0(a,r)>2.3||e.blocked(a,r,d+.14,p*.41))return;const f=c*h,u=c*(.54+.37*s()),b=f*(.27+s()*.23),m=ji(a,r).lerp(t,.83).normalize(),v=new Ve().setFromUnitVectors(t,m).multiply(N(.18*s()-.09,l,.22*s()-.11)),w=s()<.62,z=c<1.72?w?"moss":"bank":s()<.43?"gneiss":"ledge",x=w?14739887:15591135;if(n.add(z,y(a,d+b-f*.5,r),v,[c,f,u],K(x,1.23+s()*.57),we(20*s()),!0),b>.43&&e.disk(a,r,Z(c,u)*.364,d-f*.74,f*1.19,b>1),!(c<1.02))for(let M=0;M<7;M++){const S=G*s(),q=p*(.54+.56*s()),F=a+T(S)*q,A=r+k(S)*q,L=pe(F,A);if(L<Xe(F,A)||!o(F,A,.13)||f0(F,A)>1.69)continue;const C=s()<.67;n.add(C?"fern":"flower",y(F,L-.078,A),N(.14*k(S),s()*G,.13*T(S)),.69+s()*.9,K(C?14216615:16378348,.81+.42*s()),M)}}for(const[a,r,c,l,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=se(we(a*7941+r*1757));for(let d=0;d<l;d++){const p=d?c*(.32+1.06*s()):0,f=s()*G,u=c*(d?.14+.6*s():1);i(a+p*T(f),r+p*k(f),u,h+s()*.47-.17,.41+.41*s())}}for(let a=0;a<74;a++){s=se(71649+a*117);const c=a%2===0?7.42+s()*24.7:-9.21-s()*22.81,l=44+.48*s()+(1-V(0,c)*.027)*s()*6.42,h=pe(c,l);if(!o(c,l,2.42)||h<1.2)continue;const d=1.55+s()**1.4*6.87,p=.51+1.12*s(),f=Z(19,h+13)*(.42+.57*s()),u=a%3?"granite":"gneiss",b=-.34+s()*.76;n.add(u,y(c,h-f+p,l),N((s()-.5)*.26,b,(s()-.5)*.41),[d,f,2.85+d*.55],K(15719618,1.18+s()*.66),a);for(let m=0;m<3;m++)n.add("fern",y(c+(s()-.5)*d*.31,h+.05,l+s()),s()*G,1.16+s()*.92,K(11849859,.86+s()*.56),m)}for(const a of Ho){const r=ns(a,.883);for(let c=1;c<r.length;c++){const l=r[c],h=r[c-1];if(ee(l.x,l.z)<16||(s=se(we(17913+l.x*157.26+l.z*614.51)),s()>.482||rt(l.x,l.z,.31)))continue;const d=Math.atan2(l.z-h.z,l.x-h.x)+P*.5,p=(s()>.51?-1:1)*a.width*R(.68,1.23,s()),f=1+we(5*s()),u=d+s()*1.24;for(let b=0;b<f;b++){const m=l.x+p*T(d)+(s()-.5)*.71,g=l.z+p*k(d)+(s()-.5)*.71,v=pe(m,g),w=Te(m,g);if(v<Xe(m,g)||a0(V0,m,g)>.2||f0(m,g)>1.12)continue;const z=.054+s()**1.7*(w>.55?.142:.48),x=z*(.37+s()*.32),M=ji(m,g),S=new Ve().setFromUnitVectors(t,M);S.multiply(N(s()*.22,u+s()*.62,s()*.13));const q=s()>.43?15721679:13618613;n.add(b%4?"bank":"moss",y(m,v-.153*x,g),S,[z,x,z*(.42+.64*s())],K(q,.88+.57*s()),c+b,!0)}}}}function O3(n,e){const t=se(5681);function s(l,h,d,p){const f=Lo(p);return(u,b,m,g,v=1,w=0,z=16777215,x=1,M=0)=>{const S=y(b,m,g).applyQuaternion(f).add(y(l,h,d)),q=f.clone().multiply(Lo(w));if(n.add(u,S,q,v,K(z,x),M),["barrel","ladder","stump"].includes(u)&&m<.42){const F=Array.isArray(v)?v[1]:v*(u==="barrel"?.89:u==="ladder"?1.27:.55);e.disk(S.x,S.z,u==="stump"?.32:.285,S.y-.14,F+.12,!1)}}}const o=s(0,12,0,0);o("bucket",.084,.762,.168,1.145,.17,14735816,1.14),o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,N(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const a=Ps[0],r=s(a.x,a.y,a.z,a.rot);r("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),r("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),r("axe",-4.67,.779,4.08,1.26,N(.09,1.27,-1.99),11843006),r("stool",-1.3,.14,2.42,1.14,-.61,16767656),r("hammer",-1.42,1.184,1.14,1.63,N(-.22,.25,P*.5),14209215,1.27),r("hammer",1.94,.135,4.21,1.43,N(0,.25,-.31)),r("basket",-4.18,1.141,1.23,1.41,.21),r("bucket",1.21,.14,2.41,1.26,.52,12565169),r("barrel",4.71,.14,2.08,.95,1.65,12034443),r("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),r("ladder",-2.69,.14,-1.69,1.35,1.42),r("broom",-1.94,.14,2.88,1.12,N(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;r("splinter",h,.018,d,.37+t()*.57,t()*G,14729367,1.32,l)}for(let l=1;l<Ps.length;l++){const h=Ps[l],d=s(h.x,h.y,h.z,h.rot),p=h.d*.5,f=h.w*.5,u=l%2===0?1:-1;l%3!==1&&d("barrel",(f-.71)*u,.052,p+.96,.77+t()*.32,t()*G,11707016,1.09,l),l>1&&(l%4===1||l===3)&&d("ladder",(f-.5)*u,.032,p+1.29,.99+t()*.21,-.23,11970186,1.38),d(l%3===2?"stool":"basket",(f-.72)*-u,.074,p+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&d("bucket",(f-1.29)*u,.091,p+1.26,1.14,G*t(),13812654),d("broom",1.03*u,.065,p+1,.87+t()*.14,N(-.42,.27,-.26*u),13548196),l%3===0&&d("pot",1.74*-u,.092,p+1.34,1.02,3.8*t(),12238761)}const c=s(Ro.x,12,Ro.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",T(h)*1.17,-.047,k(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],N(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=l>3;for(let p=0;p<(d?6:3);p++)o(p===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*G,14218145,1.18,p)}}function W3(n){const e=se(7441),t=y(0,1,0);function s(o,i,a,r,c){const l=pe(o,i),h=f0(o,i);if(l<Xe(o,i)-.042||h>.9||a0(V0,o,i)>.23||Te(o,i)>.41||rt(o,i,.47))return;const d=ji(o,i).lerp(t,r==="root"?.11:.75).normalize(),p=new Ve().setFromUnitVectors(t,d).multiply(Lo(e()*G)),f=.81+e()*.73,u=r==="fern"?14808493:r==="flower"?16378865:15458001;n.add(r,y(o,l-(r==="root"?.032:.026)*a,i),p,a,K(u,f),c)}for(const o of Ho){const i=ns(o,1.56);for(let a=1;a<i.length;a++){const r=i[a],c=i[a-1];if(ee(r.x,r.z)<19)continue;const h=Math.atan2(r.z-c.z,r.x-c.x);for(const d of[-1,1]){if(e()<.32)continue;const p=h+P*.5*d,f=a0(Mi,r.x,r.z)>.27||o.name==="bamboo"||o.name==="brook",u=f||e()>.51?"fern":"flower";for(let b=0;b<(u==="fern"?2:3);b++){const m=o.width*(.96+e()*.41),g=r.x+T(p)*m+e()-.5,v=r.z+k(p)*m+e()-.5;s(g,v,(u==="fern"?.71:.85)+e()*(f?1.05:.79),u,we(30*e()))}e()<.19&&s(r.x+T(p)*(o.width+.29),r.z+k(p)*(o.width+.29),.56+e()*.69,"root",a)}}}for(let o=0;o<9300;o++){const i=e()*260-130,a=e()*229-134;if(ee(i,a)<23||ze(.11*i,.13*a)<-.14)continue;const r=a0(Mi,i,a)>.16,c=r||e()>.43?"fern":e()>.28?"flower":"splinter";s(i,a,.78+e()*(r?1.27:.81),c,o)}for(const[o,i,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let r=0;r<22;r++){const c=e()*G,l=e()*2.25;s(o+T(c)*l,i+k(c)*l,a*(.84+e()*.61),r%5?"fern":"flower",r)}}const ds=n=>we(n/8);class N3{bins=new Map;ray=new G1;local=new G1;target=y();a=y();b=y();c=y();hit=y();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),i={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let a=ds(s.min.x);a<=ds(s.max.x);a++)for(let r=ds(s.min.z);r<=ds(s.max.z);r++){const c=a*1024+r;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(i)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a:i,b:a,c:r,local:c,hit:l}=this,h=o.at(s+.21,this.target),d=ds(Z(e.x,h.x)),p=ds(V(e.x,h.x)),f=ds(Z(e.z,h.z)),u=ds(V(e.z,h.z)),b=++this.tick;for(let m=d;m<=p;m++)for(let g=f;g<=u;g++){const v=this.bins.get(m*1024+g);if(v)for(const w of v){if(w.stamp===b)continue;w.stamp=b;const{mesh:z,bounds:x}=w;if(Z(e.y,h.y)>x.max.y||V(e.y,h.y)<x.min.y||!o.intersectsBox(x))continue;c.copy(o).applyMatrix4(w.local);const M=z.index,S=z.attributes.position,q=M?.count??S.count;for(let F=0;F<q;F+=3){if(i.fromBufferAttribute(S,M?M.getX(F):F),a.fromBufferAttribute(S,M?M.getX(F+1):F+1),r.fromBufferAttribute(S,M?M.getX(F+2):F+2),!c.intersectTriangle(i,a,r,!1,l))continue;const A=l.applyMatrix4(w.world).distanceTo(e);if(!(A<.025||A>s+.18)&&(s=V(.17,A-.172),s<=.17))return .17}}}return s}}const R0=9,Fn=(n,e)=>Math.floor(n/R0)*1024+Math.floor(e/R0);class th{sight=new N3;floor=eh;terrain=pe;water=Xe;limit=(e,t)=>U(e)<=152&&t<=110&&t>=-179;support=(e,t)=>V(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,i,a){const r={x:e,z:t,y:s,hw:o*.5,hd:i*.5,c:T(a),s:k(a)},c=ee(o,i)*.5;for(let l=Math.floor((e-c)/R0);l<=Math.floor((e+c)/R0);l++)for(let h=Math.floor((t-c)/R0);h<=Math.floor((t+c)/R0);h++){const d=l*1024+h;this.treads.has(d)||this.treads.set(d,[]),this.treads.get(d).push(r)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const i=this.treads.get(Fn(e,t));if(i)for(const a of i){if(a.y<=o||a.y>s+.32)continue;const r=e-a.x,c=t-a.z;U(r*a.c-c*a.s)<=a.hw&&U(r*a.s+c*a.c)<=a.hd&&(o=a.y)}return o};cells=new Map;add(e){const t=ee(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/R0);s<=Math.floor((e.x+t)/R0);s++)for(let o=Math.floor((e.z-t)/R0);o<=Math.floor((e.z+t)/R0);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,a,r=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+a,hw:o*.5,hd:i*.5,c:T(r),s:k(r),round:!1,camera:c})}disk(e,t,s,o,i,a=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:a})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,Z(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+U(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,a=t-o.z;if(o.round){const f=i*i+a*a,u=o.hw+s;if(f>=u*u)return null;const b=st(f);return{x:b>0?i/b:1,z:b>0?a/b:0,len:u-b}}const r=i*o.c-a*o.s,c=i*o.s+a*o.c;if(U(r)>o.hw+s||U(c)>o.hd+s)return null;const l=r-D(r,-o.hw,o.hw),h=c-D(c,-o.hd,o.hd),d=st(l*l+h*h);if(d>s)return null;if(d>1e-5)return{x:(l*o.c+h*o.s)/d,z:(h*o.c-l*o.s)/d,len:s-d};if(o.hw-U(r)<o.hd-U(c)){const f=r<0?-1:1;return{x:o.c*f,z:-o.s*f,len:s+o.hw-U(r)}}const p=c<0?-1:1;return{x:o.s*p,z:o.c*p,len:s+o.hd-U(c)}}blocked(e,t,s,o=.37,i=1.6,a=!1){const r=this.cells.get(Fn(e,t));if(r){for(const c of r)if(!(a&&!c.camera||s>=c.y1||s+i<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get(Fn(e.x,e.z));if(!i)break;let a=0;for(const r of i){if(e.y+.16>=r.y1||e.y+s<=r.y0)continue;const c=this.hit(e.x,e.z,t,r);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),a++)}if(!a)break}}move(e,t,s,o=.355,i=!1){const a=V(1,Math.ceil(ee(t,s)/.134)),r=t/a,c=s/a,l=y();for(let h=0;h<a;h++){l.copy(e);let d=!1;for(let p=0;p<3;p++){if(p===1&&U(r)<1e-6||p===2&&U(c)<1e-6)continue;e.copy(l),p!==2&&(e.x+=r),p!==1&&(e.z+=c),this.push(e,o);const f=this.support(e.x,e.z),u=f-l.y;if(!this.limit(e.x,e.z)||u>.33||!i&&u<-.73)continue;const b=e.x-l.x,m=e.z-l.z,g=ee(b,m);if(!(g<1e-6||g>V(.34,.27+U(r)+U(c)))){if(u>g*.68&&!rt(e.x,e.z,.36)){const v=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),w=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),z=(v*b+w*m)/(.58*g);if(z>1.11&&Te(e.x,e.z)<.71||z>1.67||u>g*2.36+.037)continue}if(!(!i&&u<-.025&&u<-.89*g&&this.support(e.x+.36*b/g,e.z+.36*m/g)<f-.724)){(!i||u>0)&&(e.y=f),d=!0;break}}}d||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,a=e.z+t.z*o,r=e.y+t.y*o;if(V(this.terrain(i,a)+.18,this.water(i,a)+.117)>r||this.blocked(i,a,r-.12,.15,.27,!0)){s=V(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const Q3=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function sh(n){const e=se(19392);for(const[t,s,o,i]of Q3){const a=5+Math.floor(e()*6);for(let r=0;r<a;r++){const c=r===0?o:o*(.13+e()**1.6*.48),l=G*e(),h=r===0?0:o*(.81+e()*1.5),d=t+T(l)*h,p=s+k(l)*h,f=Xe(d,p),u=r===0?i:c*R(-.36,.47,e());f<pe(d,p)+.13||Te(d,p)>.04||rt(d,p,.51)||n(d,p,f,c,u)}}}function I3(){const n=Ur.slice(),e=Or.slice(),t=new Float32Array(pt.length);function s(o,i,a,r,c){const l=Math.round((o-Fs)/It),h=Math.round((i-As)/It),d=Math.ceil((1.35+3.81*r)/It),p=h*nt+l,f=Ur[p],u=Or[p];for(let b=h-d;b<=h+d;b++)for(let m=l-d;m<=l+d;m++){const g=b*nt+m,v=Fs+m*It-o,w=As+b*It-i,z=f*v+u*w,S=(v*u-w*f+ze(o*.86+z*.47,i)*.17)/(.24+r*.85+V(0,z)*.22),q=z/(z<0?.32+r*1.31:.82+3.71*r),A=(1-j(.06,1.47,ee(q,S)))*D(.74+c*.87)*j(.08,.52,r);t[g]=V(t[g],A);const L=S*A*(1.91-2.78*j(-.11,.35,q));n[g]+=u*L+f*A*.28,e[g]+=f*-L+u*A*.28}}return sh(s),o=>{const i=n[o],a=e[o],r=D(ee(i,a),.31,1.59);return[i/r,a/r,t[o],r]}}function Y3(n,e){const t=n.terrain(),s=64,o=[];function i(c){const l=[],h=(d,p)=>p*(s+1)+d;for(let d=0;d<s;d+=c)for(let p=0;p<s;p+=c){const f=p===0||d===0||p+c===s||d+c===s,u=h(p,d),b=h(p,d+c),m=h(p+c,d+c),g=h(p+c,d);if(!f){l.push(u,b,g,b,m,g);continue}const v=h(p+c/2,d+c/2),w=(z,x,M)=>{const S=M?c:1;for(let q=0;q<S;q++)l.push(z+(x-z)*q/S,z+(x-z)*(q+1)/S,v)};w(u,b,p===0),w(b,m,d+c===s),w(m,g,p+c===s),w(g,u,d===0)}return new d1(l,1)}const a=i(2),r=i(4);for(let c=0;c<nt-1;c+=s)for(let l=0;l<nt-1;l+=s){const h=new m0,d=[],p=[],f=[],u=[],b=[];for(let m=0;m<=s;m++)for(let g=0;g<=s;g++){const v=(m+c)*nt+g+l,w=Fs+(g+l)*It,z=As+(m+c)*It,x=Ct[v];d.push(w,x,z);const M=ji(w,z);f.push(M.x,M.y,M.z);let S=0;for(const L of[2,6,14,30])v<nt*L||v>=Ct.length-nt*L||(S+=D(((Ct[v-L]+Ct[v+L]+Ct[v-nt*L]+Ct[v+nt*L])*.25-x)/(L*.55)));let q=V(.31,1-S*.32);const F=1+bt(.08*w,.08*z)*.27;q*=F,p.push(q,q,q);const A=j(16,48,w)*j(58,2,z)*j(-80,-12,z);if(u.push(Ss[v],So[v],Mi[v],D(V0[v]+A*.92)),g&&m&&ee(w-.25,z-.25)>1.22){const L=g+(s+1)*m,C=L-s-2;b.push(C,L-1,C+1,C+1,L-1,L)}}h.setAttribute("position",Ze(d,3)),h.setAttribute("normal",Ze(f,3)),h.setAttribute("color",Ze(p,3)),h.setAttribute("mask",Ze(u,4)),h.setIndex(b),ls(h,t,e).name="Land · "+c+","+l,h.computeBoundingSphere(),b.length===s*s*6&&o.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(c,l=!1)=>{const h=l?1/0:[37,54,72,103][n.quality];for(const d of o){const p=d.at.distanceTo(c),f=p<h?d.full:p<h*1.87?a:r;d.geo.index!==f&&d.geo.setIndex(f)}}}const $3=n=>Array.from({length:n},(e,t)=>t);function K3(n,e){const t=se(n),o=new m2(1,e).getAttribute("position"),i=new H0,a=1.3+t()*.82,r=t()*100,c=t()*.35-.18;for(let p=0;p<o.count;p++){const f=o.getX(p),u=o.getY(p),b=o.getZ(p),m=bt((f*2.2+u)*a+r,b*3.31-.61*u),g=1/st(V(.11,1-(.35+.12*_3(n))*(1-V(U(f),U(u),U(b))))),v=(.97+m*.21)*g,w=f*v+c*u,z=u*v+.055*ze(f*6,b*6),x=b*v,M=.63+.41*j(-.64,.05,z)+m*.19;i.vertex(w,z,x,f,u,16777215,M),i.idx.push(p)}const l=i.geometry(),h=l.getAttribute("normal"),d=l.getAttribute("position");for(let p=0;p<d.count;p++){const f=y(d.getX(p),d.getY(p),d.getZ(p)).normalize(),u=y(h.getX(p),h.getY(p),h.getZ(p)).lerp(f,.57).normalize();h.setXYZ(p,u.x,u.y,u.z)}return l}const _3=n=>ze(n*1.734,n*.735)*.5+.5;function X3(n,e,t,s){let o=se(1542424557),i=se(72635);const a=(g,v)=>R(g,v,o()),r={tips:[],ledges:[],outcrops:[]},c=se(810),l=new Ll(92),h=g=>new r0(1.01,1.055,1.185).multiplyScalar(g),d=(g,v,w,z,x,M,S,q,F,A=0)=>{s.add(g,y(v,w,z),N((i()-.5)*.17,x,A),[M,S,q],h(F))},p=(g,v,w,z,x,M,S,q=!1)=>{const L=a(-.4,.4)*x,C=a(-.36,.36)*M,B=o()*G,E=K(o()>.4?16774631:14739962,a(.74,1.18)),O=o(),I=$3(25).map(()=>a(.82,1.2)),Q=l.get(g,v).shape(o()>.42?"cliff":"crag"),$=Q.start,H=a(.43,.79),W=a(2,15),X=O*.5-.25,_=W*3.92,re=D(.48+.58*ze(_,.18),.12,.94),ie=j(.12,.41,O)*j(.14,.54,re),J=pe(g,v),de=z+Z(1.91,x*.22);for(let oe=0;oe<=35;oe++){const ae=oe/35,qe=k(ae*17+B)*.037+ze(W,ae*6.6)*.071,Fe=j(.69,.83,T((ae+B)*31.5))*.056,Ae=R(1.16,H,j(.03,.96,ae))+qe+.013*k(ae*47)+Fe;for(let fe=0;fe<=25;fe++){const Se=B+fe*G/25,Pe=k(Se),Y=T(Se),le=bt(Pe*3.7+W+ae*.86,Y*3.7-ae*1.35),ge=k(5*Se+2.4*X*ae)-.51*T(Se*3+3.1*le),De=D(.89+.111*ze(Pe*1.7+W,Y*1.4-O)+X*Pe*.25,.66,.97),He=j(De,1.024,ae),ve=R(.984,re,He),ye=1/st(1-.58*(1-V(Pe*Pe,Y*Y))),ue=Ae*I[fe%25]*ye+.21*le+.091*ge,xe=oe===35?0:V(.037,ue*ve),he=(.025*le+.008*ze(ae*7.2,fe%25))*(z-w),me=D(le*.19+.46+Pe*X+.22*k(Se-O*6.18)),Oe=oe===35?0:R(he,(me-.74)*Z(5,x*.61),j(.86,1,ae)),ft=R(w,de,ae)+Oe,g0=j(.08,.82,ae)*j(1.011,.8,ae),Ge=g+Pe*xe*x+L*ae+g0*x*.122*k(ae*6+B),lo=v+Y*xe*M+C*ae+g0*M*.21*T(ae*6+B),Wo=(.66+.37*j(.05,.57,ae))*(.874+.32*le+.12*ge);if(Q.vertex(Ge,ft,lo,fe/25,ae,E,Wo),fe>0&&oe>0){const Bt=$+oe*26+fe,Hi=Bt-25-2;Q.quad(Hi,Hi+1,Bt,Bt-1)}if(fe<25&&ft>J+7&&x>2.48&&xe>.095&&oe>35*.41&&oe<35&&(oe===34&&ie>.3&&c()<.17||oe<34&&c()<.026)){const Bt=(.73+c()**1.8*2.2)*D(x*.24,.54,1.42);r.ledges.push([Ge-Pe*Bt*.031,ft-Bt*.08,lo-Y*Bt*.031,Bt])}}}if(o()>.16||q){const oe=D(x*a(.4,.78),2.6,8);ie>.12&&r.tips.push([g+L,de-.21,v+C,oe*(.44+.71*ie)])}if(x>2.4&&z>w+17){const oe=pe(g,v),ae=z-oe,qe=Math.atan2(-g,-v-14)+(i()-.5)*.55,Fe=x>5.7?4:2;if(ae>8)for(let Ae=0;Ae<Fe;Ae++){const fe=.09+.76*(Ae+i()*.72)/Fe,Se=(ae*fe+oe-w)/(z-w),Pe=qe+(Ae%2?.49:-.53)+(i()-.5)*.47,Y=R(1.09,H*.88,Se),le=Y*(.36+i()*.26),ge=g+L*Se+x*le*k(Pe),De=v+C*Se+M*le*T(Pe),He=x*Y*(1.27+i()*.49),ve=Z(He*1.81,ae*(.26+.28*i())),ye=oe+fe*ae-.29*ve;if((ge+56)**2+(De+53)**2<70||Te(ge,De)>.028||rt(ge,De,V(1,He*.35)))continue;const ue=i()>.54?"ledge":i()>.46?"granite":"gneiss";d(ue,ge,ye,De,Pe,He,ve,M*Y,1.18+i()*.44,(i()-.5)*.23)}}q&&t.disk(g,v,Z(x,M)*.79,w,z-w,!0)},f=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[g,v,w,z,x]of f){const M=5+we(o()*4);for(let S=0;S<M;S++){const q=o()*G,F=S===0?0:a(.45,1.18),A=g+z*k(q)*F,L=v+x*T(q)*F,C=S===0?.76:a(.21,.59);Te(A,L)>.1||rt(A,L,z*C+2)||[0,1,2,3,4,5,6,7].some(B=>Te(A+T(B*P/4)*z*C,L+k(B*P/4)*x*C)>.17)||p(A,L,pe(A,L)-21,S?R(w,pe(A,L),a(.16,.47)):w,z*C,x*C,!0,!0)}}l.finish(n,e,"Granite needles");function u(g,v,w,z,x,M,S=0,q=!0){const F=we(o()*4),A=K([13949150,15658468,14475750,13684943,15921895][we(o()*5)],a(.89,1.33)),L=N(a(-.22,.22),o()*G,a(-.19,.19));if(S===2){const C=i()>.44?"ledge":i()>.47?"granite":"gneiss",B=w<-103&&g>64?g>100?-P*.5:P*.5:0,E=N((i()-.5)*.094,B+(i()-.5)*1.1,(i()-.5)*.143),O=V(1,Z(4,Math.ceil(x/z*.566))),I=2.24*z,Q=M*1.96;for(let $=0;$<O;$++){const H=x*2/O,W=v-x+($+.5)*H;s.add($%2?"ledge":C,y(g,W,w),E,[I*(.86+i()*.25),H*1.15,Q],h(1.25),0,!0)}}else{const C=S?"moss":"bank",B=F+we(i()*5);s.add(C,y(g,v,w),L,[2.07*z,2.09*x,M*2.13],A.multiplyScalar(1.33),B,!0)}if(q&&x>.46&&z>.32&&v+x>pe(g,w)+.31&&t.disk(g,w,Z(z,M)*.84,v-x,x*1.9,x>1.1),x>1.9){const C=y(0,x*.61,0).applyQuaternion(L).add(y(g,v,w));rt(C.x,C.z,1.3)||r.outcrops.push([C.x,C.y,C.z])}}const b=g=>{o=se(179233+Math.imul(31991,g)),i=se(617+Math.imul(38567,g))};for(let g=0;g<6400;g++){b(g);const v=a(-147,149),w=a(-172,106),z=pe(v,w),x=f0(v,w),M=a0(Mi,v,w);if(ee(v,w)<31||Te(v,w)>.05||rt(v,w,2)||x>1.95||M<.32&&x<.5&&bt(v*.071,w*.071)<.19&&o()>.059)continue;const S=(x>.8?.58:.18)+o()**2*(x>.75?2.15:.85);Te(v+S,w)+Te(v-S,w)+Te(v,w+S)+Te(v,w-S)>.14||U(z-Xe(v,w))<1.9&&M>.88&&o()>.52||u(v,z-.21*S,w,S,S*a(.49,1.37),S*a(.77,1.22),o()>.24?0:1)}for(let g=0;g<12800;g++){b(8e3+g);const v=a(-80,103),w=a(-86,77),z=pe(v,w),x=z-Xe(v,w);if(x<-1.4||x>1.3||Te(v,w)>.01||rt(v,w,1))continue;const M=.1+o()**2*1.17;Te(v+M,w)+Te(v-M,w)+Te(v,w+M)+Te(v,w-M)>.22||u(v,z-.09*M,w,M,M*a(.39,.96),M*a(.68,1.35),o()<.28?1:0)}b(22e3);for(const[g,v]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const w=g===-56?7:g===0?-13:g===-61?40:13,z=g===-56?32:g===0?20:g===-61?16:29;for(const x of[-1,1])for(let M=0;M<29;M++){const S=z*(.2+o()*.91),q=a(.87,3.86),F=g+x*((g===-56?6.37:g===0?7.1:4.7)+o()*6.7+q),A=v+o()*3;rt(F,A,q+1.8)||u(F,w+S*.41,A,q,S*.66,q*a(.73,1.3),2)}}u(-86,pe(-86,43)-.274,43,3.8,2.4,3.1,1),u(-88,pe(-88,46)-.081,46,1.4,1.15,1.45,0),u(-83,pe(-83,44)-.157,44,1.6,1.16,1.34,0);for(const g of[-1,1])for(let v=0;v<34;v++){const w=a(-137,-103),z=a(1.15,3.96),x=(g===1?132:78)-g*(z*.62+a(.44,5.1));let M=pe(g===1?133.5:77,w)-a(.52,5.67);U(w+123.5)<z+2.3?M=Z(M,33-z*.74):M+=a(-1.47,3.33),g===-1&&w>-124&&(M=Z(M,35.9-z*.55)),!(M<16.3||Te(x,w)>.025)&&u(x,9+(M-9)*.37,w,z,(M-9)*.63,z*a(.82,1.51),2,!1)}for(const[g,v,w,z,x]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const M=w-z;d("strata",g,w-M*.41-1,v-3.21,0,1.58*x,.36*M,4.4,1.19,.016);for(const S of[-1,1])for(let q=0;q<4;q++){const F=M*(.26+i()*.215),A=g+S*x*(.816+i()*.24),L=v-.73+i()*.73;d(q===0?"gneiss":q%2?"ledge":"granite",A,z+M*q*.202-F*.143,L,-S*.46,x*(.64+i()*.36),F,.58*x,1.25+i()*.18,.12*S)}}b(23102);const m=y1.find(g=>g.name==="board").path;for(let g=21;g<m.length-10;g+=4){const v=m[g],w=m[g+1],z=Math.atan2(v.z-w.z,w.x-v.x),x=k(z),M=T(z),S=4.42+o()*1.33,q=v.x-x*S,F=v.z-M*S,A=v.y+4.75+o()*6.33,L=13.13+o()*8.16,C=3.22+o()*3.22;d(g%3?"ledge":"granite",q,A-L,F,z,C,L,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&r.ledges.push([q+x,A-.48,F+M,3.54+o()*2.17]);const B=S-1.13,E=v.y+2.91+o()*4.1,O=o()-.5;if(g%3){d("moss",v.x-B*x,E-2.7,v.z-B*M,z+.21*O,3.63,2.75,2.35,1.52,.19*O);for(let I=0;I<4;I++){const Q=B-1+.4*o();s.add("fern",y(v.x-Q*x+M*(o()-.5)*1.74,E-.36+o()*.41,v.z-Q*M-x*(o()-.5)*1.76),o()*G,.71+o(),h(1.26),I)}}}b(24125),d("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let g=0;g<=8;g++){const v=-63.3+g*1.87,w=-51.12+o()*.78,z=29.67+o()*.98,x=2.41+o()*1.42,M=4.23+o()*5.21;d(g%2?"granite":"ledge",v,z-M,w,(o()-.5)*.28,x,M,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[g,v,w,z,x,M]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])d("gneiss",g,w-M,v,.14,z,M,x,1.61,.046),z>4.46&&r.ledges.push([g,w-.65,v+.22,2.3+o()*2.16]);return b(26600),sh((g,v,w,z,x)=>{const M=.71*z;u(g,w+x-M*.84,v,z,M,z*(.68+.66*o()),o()<.56?1:0,x>.32)}),r}const Ne=13013584,ut=4276286,oh=10266286,ih=[];function Z3(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of ih.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),a=Math.floor(o.z+188);for(let r=Math.max(0,a-8);r<=Math.min(319,a+8);r++)for(let c=Math.max(0,i-8);c<=Math.min(319,i+8);c++){const l=(r*320+c)*2,h=(c-159.5-o.x)**2+(r-187.5-o.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,o.toArray(e,l*4)):(t[l+1]=h,o.toArray(e,(l+1)*4)))}}const s=new pn(e,320*2,320,kl,Sl);return s.needsUpdate=!0,s}function ao(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s,0,5),r=o,c=a.point(0,0,0),l=a.point(0,.731*r,0);ih.push(new B0(c.x,c.y,c.z,o));const h=a.shape("lamp");a.patch("lamp",i?16040311:12264728,28,12,(p,f,u)=>{const b=G*(p-.5),m=(.144+.124*Math.pow(V(0,k(f*P)),.73))*(1-.016*T(14*b))*r;u.set(k(b)*m,(f-.5)*.681*r,T(b)*m)},1,1,(p,f)=>(.53+.52*k(f*P))*(.973-.053*T(14*p*G))),h.fasten(l,r,0);for(const p of[-1,1])a.cyl(0,p*.355*r,0,.154*r,.086*r,"lamp",5251864,16),a.cyl(0,p*.403*r,0,.135*r,.024*r,"lamp",2955542,16);h.fasten(l,r,1);for(const p of[-1,1])for(const f of[.316,.38])a.cyl(0,p*f*r,0,.158*r,.012*r,"lamp",Ne,16,.158*r,!1);a.ball(0,-.501*r,0,.041*r,.043*r,.041*r,"lamp",Ne,8),a.cyl(0,-.558*r,0,.035*r,.032*r,"lamp",Ne,9),h.fasten(l,r,2),a.cyl(0,.565*r,0,.009*r,.332*r,"lamp",10576692,6);const d=i?11887910:10297105;for(const p of[-1,1]){const f=p*r;a.tube([y(0,-.4*r,0),y(.046*f,-.447*r,0),y(-.032*f,-.502*r,0),y(0,-.555*r,0)],.009*r,"lamp",d,5)}a.cyl(0,-.686*r,0,.041*r,.23*r,"lamp",d,9,.025*r);for(let p=0;p<13;p++){const f=p*G/13,u=T(f)*r,b=k(f)*r,m=.8+.034*k(p*12.66+c.x);a.tube([y(.023*u,-.56*r,.023*b),y(.033*u,-.641*r,.033*b),y(.054*u,-m*r,.054*b)],[.008*r,.009*r,.004*r],"lamp",K(d,.62+.61*U(k(p*4.29))),3)}h.fasten(l,r,3)}function no(n,e,t,s,o=.35,i=.74,a=!1){const r=n.frame(e,t,s),c=13938566;r.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[a?.083:i-.014,o*.8],[a?.083:i-.014,.001]],"wood",c,16,(l,h,d)=>d>=6?.44:1);for(const l of[.12,.78,.9])r.cyl(0,l*i,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",ut,16);if(r.ring(0,i,0,o*.87,o*.87,.018,"timber",c,16,4),i>.45)for(let l=0;l<14;l++){const h=G*l/14,d=(p,f)=>y(T(h)*o*p,f*i,k(h)*o*p);r.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function to(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s),r=[[0,.17],[.021,.184],[.038,.176],[.07,.211],[.175,.262],[.27,.286],[.338,.295],[.393,.289],[.438,.268],[.474,.23],[.497,.193],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]],c=i?7749673:5519658;a.loft(r.map(([l,h])=>[l*o,h*o]),"ceramic",c,18,(l,h,d)=>d>15?.16:(.847+.095*k(3*h))*(d>3?1:.63));for(const[l,h]of[[.031,.186],[.318,.296],[.353,.296],[.43,.277],[.448,.264],[.58,.156]])a.ring(0,o*l,0,h*o,h*o,.006*o,"ceramic",l<.35?3153175:9528138,18,4);if(i){a.loft([[.479*o,.221*o],[.569*o,.166*o],[.617*o,.163*o],[.634*o,.103*o],[.638*o,.001]],"linen",9643290,22,(l,h,d)=>{const p=1+(.051-.01*d)*T(h*9);return l.x*=p,l.z*=p,d===0&&(l.y+=.038*o*T(h*3)),.92+.079*T(h*9)});for(const l of[0,1])a.ring(0,(.547+l*.016)*o,0,.19*o,.19*o,.012*o,"fiber",12949860,16,4);a.tube([y(0,.56*o,.18*o),y(.035*o,.51*o,.212*o),y(-.011*o,.4*o,.304*o)],.013*o,"fiber",12161886,4)}}function Uo(n,e,t,s,o=.78,i=.65,a=.67){n.box(e,t+i/2,s,o,i,a,"wood",13153686);for(const r of[-1,1]){for(const c of[-1,1])n.box(e+r*(o*.5-.048),t+i/2,s+c*a*.5,.1,i+.04,.054,"timber");n.box(e,t+.08,s+r*a*.5,o,.103,.046,"timber",14273976),n.box(e,t+i-.08,s+r*a*.5,o,.11,.048,"timber",15326142),n.box(e+r*o/2,t+i*.54,s,.046,i*.97,a*.17,"timber")}}function An(n,e,t,s,o,i,a,r=!0){const c=n.frame(e,s,t,a);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*o/2,-.13,h*.44),y(l*o/2,i+.17,-h*.055),.049,.039,"wood");c.cyl(l*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-o/2-.22,i,0),y(o/2+.22,i,0),.043,.045,"wood"),r)for(let l=0;l<3;l++){const h=o*.246,d=(l-1)*o*.3,p=[1.03,.836,1.21][l],f=c.frame(d,i,0,0,5),u=[12367006,5729656,9389872][l];for(const b of[-1,1]){const m=p*(b<0?.712:1);f.patch("awning",u,22,18,(g,v,w)=>{const z=Z(1,v*12)*P*.5,x=g*9.55+l*1.53,M=k(2*x);w.set((g-.5)*h+.035*v*v*k(x*.24),.057*T(z)-m*V(0,v-.063)+.019*v*k(g*8),b*(.057*k(z)+.024*v*v+.024*M*k(z))+.071*v*k(x*.59))},h,p,(g,v)=>{const w=U(g-.5)>.453||v>.97?.717:v>.86&&v<.945?1.597:1;return(.759+.112*T(g*19)+.124*(1-v))*w}),f.shape("awning").drape(23,m)}for(const b of[-1,1])c.box(d+b*h*.34,i+.058,.012,.029,.127,.047,"aged",13806973,N(-.32,0,.119*b))}}function Da(n,e,t,s,o,i,a){const r=se(Math.round(e*1e3+t*100));n.cyl(e,t+.026,s,o,.053,"wood",11897692,22);const c=n.frame(e,t,s);for(let d=0;d<5;d++){const p=o+d*.005;c.ring(0,.049+.016*d,0,p,p,.011,"fiber",K(12818795,.923+.246*r()),26,4)}for(let d=0;d<26;d++){const p=d*G/26;c.rod(y(o*T(p),.029,o*k(p)),y((o+.03)*T(p),.119,(o+.03)*k(p)),.005,.007,"wood",13937778,4,!1)}const l=a===7310134?1:a===15649925?2:0,h=l===1?4:3;for(let d=0;d<h;d++){const p=o*(.868-.203*d),f=2*P*p,u=Math.max(5,Math.round(f/(l===1?.119:.106))),b=r()*G,m=(g,v,w=!1)=>{const z=T(g)*v,x=k(g)*v,M=.099+i*.918*d/(h-1)+r()*.012,S=.907+.22*r(),q=l===1,F=c.frame(z,M,x,N(r()*.49-.23,q?1.5-g+r()*.73:r()*G,r()*.47-.233));F.ball(0,0,0,.051*S,.047*S,(q?.068:.052)*S,"produce",K(a,.725+r()*.514),w?6:10),!l&&!w?(F.cyl(0,.052*S,0,.0034,.024,"wood",9792060,4),r()>.63&&F.ball(.018,.051*S,0,.032,.003,.013,"plain",6517048,5,N(0,.11,-.39))):l===2&&!w&&F.cyl(0,.047*S,0,.008,.024,"fiber",8812391,6,.004)};for(let g=0;g<u;g++)m(g*G/u+b,p);for(let g=p-.096;g>.045;g-=.099){const v=Math.ceil(g*G/.109);for(let w=0;w<v;w++)m(w*G/v,g,d<h-1)}m(0,0,d<h-1)}}function x1(n,e,t,s=.026,o=7,i=12820592){const a=t.clone().sub(e),r=a.length(),c=n.frame(e.x,e.y,e.z,new Ve().setFromUnitVectors(y(0,1,0),a.normalize()));c.cyl(0,r*.5,0,s*.85,r,"fiber",i,6);const l=V(4,Math.ceil(o*r*7));for(let h=0;h<2;h++){const d=[];for(let p=0;p<=l;p++){const f=p/l*o*r*G+h*P;d.push(y(k(f)*s*.67,p/l*r,T(f)*s*.67))}c.tube(d,s*.49,"fiber",K(i,1.03+.13*h),4)}}function _a(n,e,t,s,o=5){const i=se(Math.floor(382*e+12*t));for(let a=0;a<o;a++)for(let r=0;r<o-a;r++){const c=e+(r+a*.5-o*.5)*.196,l=t+.12+a*.171,h=s+.31+i()*.14;n.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),n.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function ah(n,e,t,s,o){const i=n.frame(e,t,s,N(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",Ne,8),i.box(0,.887,0,.164,.043,.044,"bronze",Ne),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const v0=(n,e,t=0,s=1)=>({...un[n],reach:e,drift:t,spray:s}),w1=[{...v0(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...v0(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...v0(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...v0(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...v0(1,4.79,-.33),w:14.73,z:45.02},{...v0(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...v0(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...v0(2,4.42,.95),z:-109.62,w:11.3},{...v0(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...v0(3,5.19,-.47),z:-128.61,w:8.37},{...v0(3,3.68,1.02,.62),x:110.08,w:2.87}],k1=[1,4,7,9].map(n=>{const e=w1[n];return new _e(e.x+e.drift,e.z+e.reach,e.bottom)}),J3=`
uniform float uTime,uLayer;
attribute vec4 channel;
varying vec4 vChannel;
varying vec2 vUv;
varying vec3 vPos;
void main(){
 vec3 p=position;
 float drop=uv.y;
 float t=uTime*channel.z+channel.x;
 float longitudinal=drop-t;
 float across=uv.x*channel.y;
 float wave=sin(across*2.36+longitudinal*23.12)*sin(longitudinal*44.-across*4.);
 float bias=smoothstep(.0,.36,drop)*(.46+.54*drop)*min(1.,channel.y*.24);
 p.z+=bias*(.277*wave+.127*sin(across*1.57-t*3.5));
 p.x+=bias*(.272*sin(t*2.-drop*5.42+uLayer*3.61)+.09*wave);
 vChannel=channel;
 vUv=uv;vPos=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,ed=kt+cs+`
varying vec2 vUv;
varying vec3 vPos;
varying vec4 vChannel;
uniform float uLayer;
void main(){
 float seed=vChannel.x,w=vChannel.y,supply=vChannel.w;
 float y=vUv.y,t=uTime*vChannel.z;
 float meter=vUv.x*w;
 // UV.y measures free-fall time, giving a continuous physical velocity.
 float motion=y-t;
 float bend=noise2(vec2(meter*1.6+seed,motion*8.9))-.5;
 float u=meter+seed*41.+(.27*bend+.085*sin(motion*13.+meter*2.))*(.31+y);
 float x=u-seed*41.;
 vec2 p=vec2(u,motion*4.34);
 float supplyNoise=noise2(vec2(meter*.724+seed,y*.73-t*.26));
 float broad=fbm2(p*vec2(.727,.866)+.59*bend);
 float narrow=fbm2(p*vec2(4.6,3.34)+.74*broad);
 float froth=fbm2(p*vec2(14.,18.)+1.9*narrow);
 float curtain=smoothstep(.08,.44,supplyNoise+.33*broad-.026);
 float band=abs(x/w-.5)+.16*(.46-supplyNoise)+.07*(.45-froth);
 float edge=1.-smoothstep(.328,.506,band);
 float atom=smoothstep(.31,.92,y);
 float gaps=smoothstep(.07,.66,supplyNoise+.24*broad);
 float body=mix(.22,.84,curtain)*mix(.57,1.12,narrow)*(.83+.17*atom)*(.36+.64*gaps);
 float alpha=body*edge*supply*mix(1.,.37,uLayer*.5);
 alpha*=smoothstep(.0,.047,y+.041)*(1.-smoothstep(.934,1.,y));
 if(alpha<.017)discard;
 float sh=shadows(vPos,vec3(0.,.24,.97))*sunVisibility(vPos);
 float k=smoothstep(.312,.639,.34*narrow+.32*broad+.14*froth+.2*supplyNoise+.037*atom);
 float flex=smoothstep(.35,.72,.57*atom+.52*froth+.22*bend);
 float lit=.068+.63*uDay+.46*sh*uDay;
 vec3 deep=mix(vec3(.018,.096,.111),vec3(.109,.254,.253),broad);
 vec3 white=vec3(.89,1.02,1.09)*(.73+.53*froth);
 vec3 col=mix(deep,white,sat(.073+k*.82+.108*flex))*lit;
 col+=uDirect*sh*(.34*smoothstep(.57,.79,froth)*k+.063*flex);
 gl_FragColor=vec4(haze(col,vPos),alpha);
}
`;function td(n){for(let e=0;e<3;e++){const t=new H0,s=[];for(const[r,c]of w1.entries()){const{x:l,z:h,top:d,bottom:p,w:f,drift:u,reach:b,spray:m}=c;if(e>1&&m<.5)continue;const g=Math.max(17,Math.ceil(f*5.6)),v=Math.ceil(18+(d-p)*1.03),w=Math.sqrt((d-p)*2/9.81),z=(1.02+e*.048)/w;for(let x=0;x<=v;x++)for(let M=0;M<=g;M++){const S=M/g,q=x/v,F=q*q,A=r+e*11.13,L=(S-.5)*f,C=ze(L*.65,r*.83),B=ze(L*.91+1.8*e,r+.72),E=R(d+.034,p-.88,F)+ze(L*.73,5)*.086-.064*e,O=R(S-.5,L/f,.5)*f*(1-.051*k(q*3.14)+F*.138+e*.042),I=l+O+q*u+(.47*C+.076*k(q*13+S*6))*q,Q=C*.51+.183*B,$=h+Q+q*b*(.92+e*.109+.22*C+.143*B)+.133*k(L*5.4+q*5)*q,H=t.vertex(I,E,$,S,q);s.push(A,f,z,.58+.42*m),M&&x&&t.quad(H-g-2,H-g-1,H,H-1)}}const o=t.geometry();o.setAttribute("channel",Ze(s,4));const i=new Me({uniforms:{...n.uniforms,uLayer:{value:e}},vertexShader:J3,fragmentShader:ed,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0}),a=ls(o,i,n.water,0);a.name="飞瀑 · "+e,a.renderOrder=1+e}sd(n)}function sd(n){const e=new H0,t=[],s=[],o=se(7046);for(const c of w1){const l=Math.ceil(c.w*c.spray*49),h=c.top-c.bottom;for(let d=0;d<l;d++){const p=d%4===0,f=o(),u=G*o(),b=o(),m=(.37+o()*.97)*(.61+D(h/21)*.58),g=T(u)*m*2.78,v=k(u)*m*2+2.03,w=1.74+m*(p?3.76:5.53),z=c.x+c.drift+(o()-.5)*c.w*.913,x=c.z+c.reach*(.87+.38*o())+o()*1.51,M=e.start,S=(p?.093+.103*o():.39+.42*o())*(h<10?.24:.81);for(const[q,F]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(z,c.bottom-.091,x,q,F),t.push(p?1.12+b*1.67:.026+.083*b,f,S,p?1:0),s.push(g,w,v);e.quad(M,M+1,M+2,M+3)}}const i=e.geometry();i.setAttribute("params",Ze(t,4)),i.setAttribute("velocity",Ze(s,3));const a=new Me({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0,vertexShader:`
   attribute vec4 params;
   attribute vec3 velocity;
   uniform float uTime;
   varying vec4 v;
   varying float phase;
   void main(){
     float duration=velocity.y*.20387;
     float age=fract(params.y+uTime/duration);
     float t=age*duration;
     vec3 pos=position+velocity*t;
     pos.y-=4.905*t*t;
     vec4 p=viewMatrix*vec4(pos,1.);
     float size=params.x*(1.+age*params.w*.79);
     p.xy+=(uv-.5)*size*vec2(1.,1.14-.33*params.w);
     v=vec4(uv,params.z*sin(age*3.141592)*smoothstep(.33,3.,-p.z)*(1.-smoothstep(49.,145.,-p.z)),params.w);
     phase=params.y+age;
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:kt+`
   varying vec4 v;
   varying float phase;
   void main(){
     float d=length(v.xy-.5);
     float a=(1.-smoothstep(.03,.495,d))*v.z;
     if(a<.003)discard;
     if(v.w>.5)a*=smoothstep(.19,.74,fbm2(v.xy*5.4+phase*1.65));
     gl_FragColor=vec4(vec3(.77,.947,1.16)*(.064+.85*uDay)+.19*uDirect,a);
   }`}),r=ls(i,a,n.effects,0);r.name="水雾 · 回落",r.renderOrder=3,r.frustumCulled=!1}const nh=`
vec3 scramble(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.xxy+p.yzz)*p.zyx);
}
vec4 impactSite(vec2 tile,float t){
  vec3 seed=scramble(vec3(tile,6.27));
  float phase=t*(.81+.64*seed.y)+seed.x;
  vec3 hit=scramble(vec3(tile,floor(phase)+.731));
  return vec4(tile+.5+(hit.xy-.5)*.61,fract(phase),hit.z);
}

vec3 rainRing(vec2 p,float time){
  vec4 strike=impactSite(floor(p),time);
  vec2 gap=p-strike.xy;
  float age=strike.z,energy=strike.w;
  float r=length(gap);
  float radius=(.048+.146*energy)*age*(1.47-.47*age);
  float fade=smoothstep(.0,.052,age)*(1.-smoothstep(.073,.95,age))*(.13+.87*energy);
  // Opposing slopes refract different parts of the reflected scene.
  float x=(r-radius)*(67.-26.*age);
  float slope=x*exp(-x*x)*2.18-(x+1.81)*exp(-(x+1.81)*(x+1.81))*.89;
  vec2 dir=gap/max(.012,r);
  float spark=max(0.,slope*dot(dir,vec2(.358,-.85)));
  return vec3(dir*slope,spark)*fade;
}
`,od=`
${f1}

attribute vec4 scatter;
uniform float intensity,flakes,tick,viewportHeight;
uniform vec3 velocity,leader;
varying vec2 stroke;
varying float alpha,kind;
// Curl falling particles around each rider's slipstream. The field
// opens at the shoulder, reaches full width behind the sword, then fades.
vec3 eddy(vec3 p,vec3 rider,vec3 v){
  float speed=length(v);
  if(speed<1.05)return vec3(0.);
  vec3 axis=v/speed;
  vec3 gap=p-rider;
  float aft=-dot(axis,gap);
  vec3 radial=gap+aft*axis;
  float r=length(radial);
  float force=smoothstep(1.05,10.,speed)*smoothstep(-.51,.43,aft);
  force*=(1.-smoothstep(1.37,4.7,aft))*(1.-smoothstep(.36,1.24,r));
  float roll=.64*sin(aft*.51+tick*4.73);
  return (radial+cross(axis,radial)*roll)*force*(.19+flakes*.24)/max(.34,r);
}
void main(){
  float id=scatter.w,phase=id*876.16;
  vec3 volume=vec3(48.);
  vec3 wind=mix(vec3(2.45+.91*id,-14.-9.4*id,.81),vec3(.74+.42*id,-.81-1.55*id,.31),flakes);
  vec3 p=scatter.xyz*volume+tick*wind;
  float drift=sin(tick*(.93+.74*id)+phase);
  p.xz+=vec2(drift,cos(tick*1.39+phase))*(.093+.53*flakes);
  float wave=.83*tick+.44*p.y;
  vec2 lean=vec2(.84,.39)*(.11+.89*flakes);
  p.xz+=lean*sin(wave);
  wind.xz+=lean*cos(wave)*(.83+.44*wind.y);
  vec3 offset=mod(p-cameraPosition+volume*.5,volume)-volume*.5;
  vec3 site=offset+cameraPosition;
  vec3 air=eddy(site,leader,velocity);
  float dist=length(offset);
  air*=1.-smoothstep(18.,22.8,dist);
  offset+=air;
  vec3 eye=mat3(viewMatrix)*offset;
  if(eye.z>=-.15||dist>22.9||intensity<.00001){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  float openSky=exposedToSky(site+air);
  float widthPx=2.*(-eye.z)/(viewportHeight*projectionMatrix[1][1]);
  float bead=.65+.35*sin(phase*1.87);
  vec3 rel=mat3(viewMatrix)*(wind-velocity+air*4.23);
  vec2 sweep=rel.xy+eye.xy*rel.z/(-eye.z);
  float motion=length(sweep);
  vec2 axis=motion>.001?sweep/motion:vec2(0.,1.);
  float full=mix(.0021+.0029*bead,.009+.019*bead,flakes);
  float radius=max(full,widthPx*mix(.83,1.04,flakes));
  float stretch=min(mix(.64,.31,flakes),motion*mix(.0061,.0021,flakes));
  float extent=radius+stretch;
  stroke=position.xy;
  eye.xy+=axis*stroke.y*extent+vec2(axis.y,-axis.x)*stroke.x*radius;
  gl_Position=projectionMatrix*vec4(eye,1.);
  float fade=smoothstep(.93,2.44,dist)*(1.-smoothstep(13.8,22.9,dist));
  kind=flakes;
  float light=mix(.259+.19*bead,.69+.31*bead,flakes);
  alpha=fade*openSky*intensity*light*(.68+.32*min(1.,full/radius))*(1.+.25*flakes*drift);
}
`,id=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,ad=f1+nh+`
attribute vec4 scatter;
uniform float intensity,tick,viewportHeight;
varying vec2 stroke;
varying float alpha,kind;
void main(){
  vec2 tile=floor(cameraPosition.xz*1.4)+floor(scatter.xy*36.)-18.;
  vec4 hit=impactSite(tile,tick);
  vec2 q=hit.xy/1.4;
  float h=roofHeight(q);
  float u=hit.z;
  float energy=hit.w;
  float r=.015+u*(.027+.126*scatter.w);
  float a=scatter.z*6.283185;
  float y=(.041+.17*energy)*u*(1.-u*2.61);
  if(u>.384||abs(cameraPosition.y-h)>7.7){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec4 p=viewMatrix*vec4(q.x+r*cos(a),h+.018+y,q.y+r*sin(a),1.);
  float dist=length(p.xyz);
  float width=max(.0021+scatter.w*.0051,-p.z*1.82/(viewportHeight*projectionMatrix[1][1]));
  p.xy+=position.xy*width*vec2(1.,1.83-u*1.26);
  stroke=position.xy;kind=0.;
  alpha=(.39+.53*scatter.w)*intensity*(1.-smoothstep(.0,.37,u))*(1.-smoothstep(6.,12.,dist));
  gl_Position=projectionMatrix*p;
}
`;function nd(n){const e=n.r,t=se(320781),s=31552,o=new Float32Array(s*4);for(let u=0;u<o.length;u++)o[u]=t();const i=new rs(2,2),a=y(),r=y(),c=y(),l=new as(o,4);function h(u){const b=u===1,m=u===2,g=new Di;g.setAttribute("position",i.attributes.position),g.setAttribute("scatter",l),g.setIndex(i.index);const v={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(b)},tick:{value:0},velocity:{value:a},leader:{value:r},viewportHeight:{value:1},tint:{value:y()}},w=new Me({vertexShader:m?ad:od,fragmentShader:id,uniforms:v,depthWrite:!1,transparent:!0}),z=new Kt(g,w);return z.name=b?"飞雪":m?"雨珠":"山雨",z.visible=!1,z.frustumCulled=!1,z.renderOrder=233+u,e.effects.add(z),(x,M,S)=>{if(z.visible=x>1e-4,!z.visible)return;g.instanceCount=m?[1172,2856,4932][M]:b?[8768,14532,18192][M]:[15016,24904,s][M],v.intensity.value=x,v.tick.value=S,v.viewportHeight.value=e.sceneTarget.height;const q=v.tint.value;b?q.set(1.18,1.34,1.51):q.set(.73,.929,1.155),q.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),p=h(1),f=h(2);return u=>{const b=e.air.active,m=n.zone==="surface",g=Math.min(e.quality,2);r.copy(n.position),r.y+=.98,u>1e-4&&u<.15&&c.distanceToSquared(r)<4?a.subVectors(r,c).multiplyScalar(1/u).clampLength(0,29):a.setScalar(0),c.copy(r),d(m?b.rain:0,g,b.time),p(m?b.snow:0,g,b.time),f(m?b.rain:0,g,b.time)}}const rh=`
uniform float uTime;
varying vec3 vPos;
varying vec2 vUv;
#ifdef CURRENT
 attribute vec4 streams;
#endif
varying vec4 vFlow;
void main(){
 vec3 p=position;
 #ifdef CURRENT
   vFlow=streams;
 #else
   vFlow=vec4(.13,-1.,0.,.87);
 #endif
 float t=uTime;
 float swell=sin(p.z*1.61+p.x*.717-t*2.7+sin(p.x*.841+t*.49));
 float chop=sin(p.z*2.87-p.x*2.24-t*3.53+swell*1.83);
 p.y+=(.0097*swell+.0071*chop+vFlow.z*(.035+.048*chop))*(uv.y<-.5?.14:1.);
 vUv=uv;vPos=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,ch=kt+cs+nh+`
uniform sampler2D uScene,uSceneDepth,tNormal;
uniform vec2 uScreen,uClip;
uniform mat4 uVP;
uniform vec4 uWakes[7];
uniform vec3 uPools[4];
varying vec4 vFlow;
varying vec3 vPos;
varying vec2 vUv;
float linearZ(float d){return uClip.x*uClip.y/(uClip.y-d*(uClip.y-uClip.x));}
float depth(vec2 q){return linearZ(textureLod(uSceneDepth,q,0.).x);}
vec3 reflection(vec3 p,vec3 dir,vec3 fallback){
 if(uQuality<1.)return fallback;
 vec3 color=fallback;
 float s=.38;
 float past=0.;
 vec2 prev=gl_FragCoord.xy/uScreen;
 for(int i=0;i<20;i++){
   vec3 point=p+dir*s;
   vec4 clip=uVP*vec4(point,1.);
   vec2 q=.5+.5*clip.xy/clip.w;
   if(clip.w<.2||any(greaterThan(abs(q-.5),vec2(.497))))break;
   float dz=clip.w-depth(q);
   if(dz>.0&&dz<.35+s*.18){
     float t=abs(past)/max(.001,abs(past)+dz);
     vec2 edge=min(q,1.-q);
     vec2 hit=mix(prev,q,t);
     color=mix(color,textureLod(uScene,hit,0.).rgb,smoothstep(.0,.095,min(edge.x,edge.y))*.91);
     break;
   }
   past=dz;prev=q;
   s=s*1.19+.22;
 }
 return color;
}
void main(){
 vec3 p=vPos;
 vec3 view=normalize(cameraPosition-p);
 vec2 q=gl_FragCoord.xy/uScreen;
 float d=linearZ(gl_FragCoord.z);
 float below=max(.0,depth(q)-d);
 // The well is fed from below. Tiny concentric ripples originate
 // beneath the hanging pail and die against the inside of the coping.
 if(vUv.y<-.5){
    vec2 rel=p.xz-vec2(.084,.168);
    float r=length(rel);
    float wall=length(p.xz);
    float ring=fract(uTime*.44);
    float t=abs(r-ring*1.46);
    float wave=cos(84.*t)*exp(-19.*t)*(1.-ring);
    vec2 dark=texture2D(tNormal,p.xz*.65+vec2(.011,-.02)*uTime).rg-.5;
    vec2 slope=dark*.13+rel/max(.02,r)*wave*.113;
    vec3 direction=reflect(-view,normalize(vec3(slope.x,1.,slope.y)));
    vec3 lit=reflection(p,direction,skyAt(direction)*.41);
    float bright=.23+.46*pow(sat(1.-view.y),2.1);
    float rim=1.-smoothstep(.73,1.096,wall);
    vec3 body=vec3(.007,.091,.094)*(.47+.42*uDay)+vec3(.011,.044,.063)*noise2(p.xz*6.);
    vec3 water=mix(body,lit,bright)*(.22+.61*rim);
    water+=vec3(.14,.42,.48)*max(.0,wave)*rim*(.24+.76*uDay);
    gl_FragColor=vec4(water,1.);return;
 }
 float h=max(.0,vUv.x);
 float shallow=1.-smoothstep(.05,1.8,h);
 // Two out-of-phase advected patches prevent both texture swimming
 // and UV stretching around the bends of the river.
 vec2 xz=p.xz;
 float turbulence=vFlow.z;
 float speed=(.68+.47*vUv.y)*vFlow.w*(.76+.47*shallow);
 vec2 velocity=vFlow.xy*speed;
 float offset=.5*noise2(xz*.27);
 vec2 phase=fract(vec2(0.,.5)+uTime*.34+offset);
 float w=abs(phase.x*2.-1.);
 vec2 uv0=xz-velocity*((phase.x-.5)*2.941);
 vec2 uv1=xz-velocity*((phase.y-.5)*2.941)+vec2(16.27,8.83);
 mat2 skew=mat2(.794,.608,-.608,.794);
 vec2 a=(mix(texture2D(tNormal,uv0*.247).xy,texture2D(tNormal,uv1*.247).xy,w)-.5)*2.;
 vec2 b=(mix(texture2D(tNormal,skew*uv0*.572).xy,texture2D(tNormal,skew*uv1*.572).xy,w)-.5)*2.;
 float t=uTime;
 vec2 swell=vec2(sin(xz.y*6.59-xz.x*3.17-4.6*t+2.83*a.y),cos(xz.x*5.71+xz.y*4.-t*2.71+3.2*b.y));
 vec2 ripple=(a*.235+skew*b*.19+swell*.023)*(.9+.48*shallow+turbulence*.73);
 float spray=0.;
 if(uRain>.002){
    vec3 ring=rainRing(xz*1.4,uSurface.w);
    float open=uRain*exposedToSky(p);
    spray=ring.z*open;
    ripple+=ring.xy*.671*open;
 }
 float footprints=0.;
 if(distance(xz,uPlayer.xz)<17.&&abs(uPlayer.y-p.y)<5.){
   for(int j=0;j<7;j++){
     vec4 wake=uWakes[j];
     float age=t-wake.z;
     if(age<0.||age>1.64)continue;
     vec2 delta=xz-wake.xy-velocity*age*.46;
     float radius=length(delta);
     float band=radius-.036-age*(1.44-.143*age);
     float k=band*(12.7-4.5*age);
     float strength=wake.w*(1.-smoothstep(.0,1.64,age));
     float slope=(k*exp(-k*k)*.55-(k+1.83)*exp(-(k+1.83)*(k+1.83))*.29);
     ripple+=delta/max(.04,radius)*strength*slope;
     footprints+=strength*exp(-k*k)*(.48+.51*abs(a.x));
   }
 }
 vec3 n=normalize(vec3(ripple.x,1.,ripple.y));
 vec3 R=reflect(-view,n);
 vec3 baseSky=skyAt(vec3(R.x,abs(R.y),R.z));
 vec3 reflectionColor=reflection(p,R,uCave>.5?vec3(.024,.081,.106):min(vec3(1.25),baseSky)*.67);
 float F=.079+.713*pow(sat(1.-dot(view,n)),4.39);
 float sh=shadows(p,vec3(0.,1.,0.));
 vec3 absorbed=mix(vec3(.009,.218,.183),vec3(.003,.165,.164),smoothstep(.3,3.,h));
 absorbed*=.29+uDay*.48+sh*.48;
 vec2 qr=q+ripple*.047*min(1.,below);
 if(depth(qr)<d)qr=q;
 vec3 bed=texture2D(uScene,qr).rgb;
 vec2 refractUV=xz*2.64+ripple*1.24;
 float lightWave=abs(noise2(refractUV+vec2(.22,-.46)*t)+noise2(skew*refractUV+vec2(8.61,t*.321))-1.);
 float caustic=pow(1.-sat(lightWave*5.71),2.)*sh;
 bed*=vec3(.67,1.04,.99)*(1.+.86*caustic);
 float transparency=exp(-min(below,.59+1.33*h)*.695)*.9;
 vec3 c=mix(absorbed,bed,transparency);
 c=mix(c,reflectionColor,F);
 float light=max(0.,dot(uLight,R));
 c+=uDirect*sh*(pow(light,519.)*3.35+pow(light,81.)*.173);
 // Overlapping foam filaments, split into strings by submerged rocks.
 vec2 cur0=uv0*2.48+a*.58;
 vec2 cur1=uv1*2.48+a*.58;
 float crest=mix(fbm2(cur0),fbm2(cur1),w);
 float web=mix(noise2(cur0*3.42+b*.83),noise2(cur1*3.42+b*.83),w);
 float cells=abs(.59*web+crest-.773);
 float lace=(1.-smoothstep(.028,.133,cells))*smoothstep(.24,.61,crest);
 float rim=1.-smoothstep(.021,.43,below+.52*(.54-crest));
 float rapids=mix(.41,.89,vUv.y)*shallow*smoothstep(.38,.69,crest+.13*b.x);
 float churn=smoothstep(.191,.84,turbulence+.73*(crest-.474)+.52*(web-.451));
 float foam=sat(spray*.43+footprints+rim*(.19+lace*.84)+rapids*(.19+.97*lace)+churn*(.44+1.11*lace+.29*web));
 if(uCave<.5){
   float pool=0.,edge=0.;
   for(int j=0;j<4;j++){
     vec3 loc=uPools[j];
     vec2 rel=xz-loc.xy;
     float s=length(vec2(rel.x*(j>1?.66:.49),rel.y));
     float band=sin(s*5.4-uTime*6.17+crest*12.);
     float turbulent=(1.-smoothstep(1.3,10.,s+1.35*(.57-crest)))*step(abs(loc.z-p.y),2.4);
     float circles=(.5+.47*band)*(.42+.58*lace);
     pool=max(pool,turbulent*(.34+circles+.34*lace)+.44*turbulent*turbulent);
     edge=max(edge,(1.-smoothstep(.1,2.6,length((rel+vec2(.0,j==0?8.:4.))*vec2(.28,1.))))*step(loc.z+3.,p.y));
   }
   foam=max(foam,sat(pool+edge*(.31+.47*lace)));
 }
 c=mix(c,vec3(.753,.896,.91)*(.13+.46*uDay+.58*sh),foam);
 gl_FragColor=vec4(haze(c,p),1.);
}
`;function rd(n){const e=new H0,t=new Map,s=[],o=I3(),i=h=>{if(t.has(h))return t.get(h);const d=Fs+h%nt*It,p=As+Math.floor(h/nt)*It,f=e.vertex(d,pt[h],p,pt[h]-Ct[h],Kl[h]);return s.push(...o(h)),t.set(h,f),f};for(let h=nt+1;h<pt.length;h++){if(pt[h]<-100||h%nt===0)continue;const d=h-1-nt,p=h-1,f=h-nt;Math.max(Math.abs(pt[h]-pt[d]),Math.abs(pt[h]-pt[p]),Math.abs(pt[h]-pt[f]))>4||Math.max(pt[h]-Ct[h],pt[d]-Ct[d],pt[p]-Ct[p],pt[f]-Ct[f])<-.42||e.quad(i(d),i(p),i(h),i(f))}const a=e.vertex(0,12.521,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const d=h/48*G,p=e.vertex(1.145*k(d),12.521,1.145*T(d),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(a,p-1,p)}const r={...n.uniforms,uPools:{value:k1},tNormal:{value:n.maps["gravel.nor"]}},c=new Me({uniforms:r,defines:{CURRENT:1},vertexShader:rh,fragmentShader:ch,side:ct}),l=e.geometry();l.setAttribute("streams",Ze(s,4)),ls(l,c,n.water,0).name="Jade river",td(n),cd(n)}function cd(n){const e=new H0,t=[],s=se(8676);function o(c,l,h,d,p,f){const u=e.start,b=s();for(const[m,g]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,m,g),t.push(d,b,p,f);e.quad(u,u+1,u+2,u+3)}for(const[c,l]of un.entries())for(let h=0;h<79;h++)o(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,k1[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*G,h=115+s()*158;o(T(l)*h,12+s()*38,k(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",Ze(t,4));const a=new Me({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:kt+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.78,.91,1.05)*(.13+.88*uDay),a);
 }`}),r=ls(i,a,n.effects,0);r.frustumCulled=!1,r.renderOrder=2}const tc=(n,e)=>-.33+j(-37,7,e)*.18,Y0=n=>2.7*k((n-4)*.215)*j(2,-8,n)*j(-45,-24,n),sc=n=>Math.exp(-n*n),Is=n=>5.76+sc((n+44)/10)*8+sc((n+19)/8)*5+1.2*k(.38*n),Qr=(n,e)=>U(n-Y0(e));function O0(n,e){const t=Qr(n,e),s=Is(e),o=bt(n*.26,e*.27)*.57+ze(n*.94,e*.97)*.057,i=1-j(1.9,4.91,t);let a=o+.52-j(-.35,-14.4,e)*.43-.12*j(-26,-40,e);const r=U(n-(k(e*.189)*2.4+2.81)),c=j(-56,-43,e)*j(4,-4,e),l=1-j(5.5,9.6,ee(n,e+45.88)),h=1-j(2.76,6.36,ee(n,e-6.31)),d=1-j(2.13,4.1,ee(n-9,e+20.41));a-=c*(1-j(.3,3.17,r))*1.2,a-=j(-24,-39,e)*(1-l)*1.34,a=R(a,.044+ze(.4*n,.44*e)*.058,i*.58),a=R(a,.064+.11*bt(.28*n,.28*e),l),a=R(a,.086,d),a=R(a,.498,h);const p=R(a,V(a,.016),1-j(1.87,3.3,t)),f=j(.76,1.16,t/s);return p+(1.22+ze(n,e))*f+j(10,15,e)*3.25+j(-54,-60,e)*3.31}function ld(n,e,t){const s=new th;s.floor=O0,s.water=tc,s.limit=(m,g)=>g>-55.68&&g<10.87&&Qr(m,g)<Is(g)-.95,s.terrain=(m,g)=>s.limit(m,g)?O0(m,g):19;const o=se(790772),i=new ot(0),a=new ot(0),r=new ot(0),c=new H0,l=120,h=264;i.patch("rock",12436670,l,h,(m,g,v)=>{const w=R(-19,19,m),z=R(-61,14,g);v.set(w,O0(w,z),z)},38,75,(m,g)=>.72+.28*ze(m*24,g*50),!0);for(let m=0;m<=h;m++)for(let g=0;g<=l;g++){const v=R(-19,19,g/l),w=R(-61,14,m/h),z=tc(v,w),x=c.vertex(v,z,w,V(0,z-O0(v,w)),1);m&&g&&c.quad(x-l-2,x-1,x,x-l-1)}ls(c.geometry(),new Me({vertexShader:rh,fragmentShader:ch,uniforms:{...n.uniforms,uPools:{value:k1},tNormal:{value:n.maps["gravel.nor"]}},side:ct}),t,0),i.patch("crag",10988996,74,177,(m,g,v)=>{const w=.02+m*P,z=R(-62,14,g),x=bt(k(w)*6+T(w)*3,z*.23)*1.2+ze(w*8,z*1.6)*.49,M=Is(z)+.64+x;v.set(Y0(z)+M*T(w),-3+(M*.71+4.7+x)*k(w),z)},37,76,(m,g)=>.53+.35*ze(m*28,g*31));for(const m of[-59,13])i.box(0,3.35,m,39,16,4,"cliff",7567752);const d=Array.from({length:4},(m,g)=>K3(g+384,2)),p=Array.from({length:4},()=>[]),f=(m,g,v,w,z,x)=>p[we(o()*4)].push(new Yt().compose(y(m,g,v),N(.21*o(),o()*G,.316*(o()-.5)),y(w,z,x)));for(let m=0;m<485;m++){const g=o()*69-56.91,v=o()>.5?1:-1,w=Is(g),z=Y0(g)+v*(w+.35+o()),x=.41+o()**2*5.1,M=.44+o()*1.77;f(z,O0(z,g)-.5+x*.54,g,M,x,M*(1+o()))}for(let m=0;m<634;m++){const g=o()*69-57.3,v=Y0(g)+(o()-.5)*2*Is(g),w=o()*.57+.051,z=O0(v,g);Qr(v,g)<2.9||ee(v-8.9,g+20.3)<1.89||ee(v,g+45)<6||f(v,z-.03,g,w,w*(.29+o()*.55),w*.9)}for(const[m,g]of p.entries()){const v=new co(d[m],n.material("crag",{map:"crag",scale:.12,tri:2}),g.length);g.forEach((w,z)=>{v.setMatrixAt(z,w),s.sight.add(d[m],w)}),e.add(v)}for(let m=0;m<450;m++){const g=R(-54,10,o()),v=Is(g),w=o()-.5,z=Y0(g)+w*v*1.48,x=-2+(v*.71+4.9)*st(1-w*w*1.83);if(ee(z,g-8)<1.41)continue;const M=.21+o()**2*3.72;i.rod(y(z+.23*o(),x-M,g),y(z,x+1.24,g),.023,.266+o()*.56,"crag",11645604,6),o()<.084&&U(w)>.29&&i.rod(y(z,-.43,g),y(z+.04,M*.66,g),.32,.024,"crag",13352610,6)}for(let m=0;m<41;m++){const g=o()*61-54,v=m%2?1:-1,w=Y0(g)+v*Is(g)*(.688+o()*.139),z=O0(w,g),x=a.frame(w,z-.11,g,o()*G);for(let M=0;M<11;M++){const S=.074+o()**2*(m%4===1?1.56:.66),q=x.frame(o()-.5,0,o()-.5,N(o()-.5,.38*M,(o()-.5)*1.5)),F=o()<.3?3508909:3978948;q.loft([[0,S*.16],[S*.72,S*.121],[S,0]],"bright",K(F,.47+.41*o()),5,(A,L,C)=>.062+.55*C+.14*k(L*3))}}for(const[m,g,v]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const w=r.frame(Y0(m),O0(Y0(m),m)-.32,m);for(const z of[-1,1]){const x=z*g/2,M=w.point(x,0,0);s.disk(M.x,m,.461,M.y-.4,v+.47,!0);const S=w.frame(x,0,0);S.cyl(0,.21,0,.618,.629,"slab",11513250,8),S.cyl(0,.646,0,.533,.296,"granite",9541012,8,.433),S.cyl(0,v*.51,0,.34,v-.56,"brick",8951192,10,.309),S.cyl(0,v-.32,0,.37,.31,"granite",11513248,8,.49);for(const q of[1,v-1.1,v-.776])S.ring(0,q,0,.338,.341,.033,"bronze",Ne,12,5);S.cyl(0,v-.11,0,.55,.213,"granite",10922385,8),m!==-38.56&&(ao(S,-z*.36,v-.99,.34,.853,!0),S.rod(y(0,v-.38,0),y(-z*.47,v-.38,.38),.069,.065,"wood",13811095,7))}w.box(0,v+.06,0,g+1.75,.416,.78,"slab",11645100),w.box(0,v+.286,0,g+2.02,.19,.902,"granite",13023396),w.box(0,v+.402,0,g+2.19,.056,.944,"bronze",Ne),m<-36&&w.box(0,v-.15,.426,.93,.93,.071,"bronze",10126435,N(0,0,P/4))}for(let m=0;m<35;m++){const g=-5-m*.779,v=Y0(g),w=O0(v,g),z=r.frame(v,w-.121,g,.21*k(g*.25));for(const x of[-1,1])o()>.18&&z.box(x*.62,-.012,0,1.196,.349,.72,"slab",K(9146508,.71+o()*.71),N(.066*o(),.068*o(),x*o()*.072))}const u=r.frame(0,.488,8.07);x1(u,y(0,.28,0),y(0,7.41,0),.036,5);for(let m=0;m<8;m++)u.ring(0,.035+m*.017,0,.242+m*.023,.243+m*.034,.027,"fiber",13545604,27,4);u.cyl(0,6.313,0,1.49,2.28,"brick",10723992,23,1.31,!1),u.cyl(0,6.011,0,1.404,.039,"fire",9554914,24),u.ring(0,5.193,0,1.446,1.446,.148,"slab",11446946,24,7),no(u,1.61,0,-.54,.347,.613,!0),Uo(u,2.26,0,-1.23);const b=r.frame(0,.058,-50.96);b.cyl(0,.041,0,2.379,.111,"slab",14866621,16),b.ring(0,.116,0,2.171,2.171,.023,"bright",5812141,58,5);for(const m of[-1,1])for(let g=0;g<4;g++)b.box((g+2.45)*.81*m,.141-(g>1?.316:0),-1.26,.61,1.21+g*.47,.58,"slab",9077618,N(.03,0,.05*g));return i.finish(n,e,"暗河 · 钟乳石"),a.finish(n,e,"水晶"),r.finish(n,e,"井下遗迹"),s}function lh(n,e,t,s,o){const i=e.frame(0,0,0,0,0),a=s/2,r=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*r,.046,s+.078,.048,.097,"dark",13940888),e.box(d*a,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,d*(r-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(d*(a-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const p of[-1,1]){const f=i.frame(d*(a-.027),p*(r-.026),.091);f.box(0,0,0,.104,.106,.022,"steel",7889473),f.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),f.box(0,-p*.044,-.004,.064,.127,.021,"steel",10323539);for(const u of[0,.112])f.ball(-d*u,0,.012,.014,.014,.011,"glint",Ne,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!n.maps[c]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*o/s);const p=d.getContext("2d"),f=d.width,u=d.height,b=new b2(d);b.colorSpace=h1,b.anisotropy=8;const m=()=>{p.globalCompositeOperation="source-over",p.fillStyle="#2b2116",p.fillRect(0,0,f,u),p.save(),p.globalAlpha=.49,p.translate(0,u),p.rotate(-P/2),p.drawImage(n.maps.wood.image,0,0,u,f),p.restore();const g=se(772319),v=p.createLinearGradient(0,0,0,u);v.addColorStop(0,"#ffd985"),v.addColorStop(.33,"#c39a62"),v.addColorStop(.55,"#ffdd99"),v.addColorStop(1,"#a77942"),p.textBaseline="middle",p.textAlign="center";const w=f*.82/t.length;p.font=Math.min(w*.98,u*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[z,x]of[...t].entries()){const M=.09*f+(z+.5)*w,S=u*(.52+.024*g());p.lineWidth=10,p.strokeStyle="#241507",p.strokeText(x,M+2,S+3),p.fillStyle=v,p.fillText(x,M,S)}p.lineWidth=3.1,p.strokeStyle="#c59c5a";for(const z of[-1,1])p.save(),p.translate(z>0?f*.937:f*.063,u*.5),p.rotate(P/4),p.strokeRect(-u*.044,-u*.044,u*.088,u*.088),p.fillRect(-u*.018,-u*.018,u*.036,u*.036),p.restore();for(let z=0;z<25639;z++)p.fillStyle=g()<.56?"#170c0644":"#c7974d1d",p.fillRect(g()*f,g()*u,g()**4*14+.5,g()*2);b.needsUpdate=!0};m(),document.fonts.load("176px Shan",t).then(m).catch(()=>{}),n.maps[c]=b,n.maps[c+".nor"]=n.maps["wood.nor"],Cr[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=a-.022,h=r-.021;i.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const Rt=y(-.038,-.086,.006),z1=y(.038,-.086,.006),u0=["L","R"],gt=n=>n==="L"?-1:1,hd={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27,ivory:28,blackSilk:29,mist:30,scarlet:31};class dd{constructor(e){this.role=e,this.hero=e==="hero",this.court=e==="guide"||e==="stranger",this.woman=["vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||this.court,this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,N(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0);for(const t of u0){const s=gt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),this.joint("cap"+t,"body",s*.188,.332,0),this.joint("sleeve"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*.188,.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new H0;surfaces=[];indices=[];weights=[];hero;woman;court;masked;old;loose;joint(e,t,s,o,i,a=0){const r=t?this.joints.get(t):null,c=y(s,o,i),l=Lo(a),h=r?c.clone().applyQuaternion(r.world).add(r.pos):c.clone(),d=r?r.world.clone().multiply(l):l.clone(),p={id:e,parent:t,at:c,rot:l,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,p)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),a=new ot(0);t(a);const r=y();for(const{s:c,key:l}of a.buckets.values()){const h=this.geo.start,d=hd[l];if(d===void 0)throw Error("未知角色材质 "+l);for(let p=0;p<c.p.length;p+=3){r.fromArray(c.p,p);const f=s?.(r);let u=i,b=0;f&&(u=this.ids.get(f[0]),b=D(f[1])),this.indices.push(i,u,0,0),this.weights.push(1-b,b,0,0),r.applyQuaternion(o.world).add(o.pos),this.geo.p.push(r.x,r.y,r.z),this.geo.c.push(c.c[p],c.c[p+1],c.c[p+2]),this.surfaces.push(d)}for(const p of c.uv)this.geo.uv.push(p);for(const p of c.idx)this.geo.idx.push(h+p)}}finish(){const e=this.geo.geometry(),t=e.getAttribute("normal"),s=e.index.array,o=t.array;for(let a=0;a<s.length;a+=3){const r=s[a]*3,c=s[a+1]*3,l=s[a+2]*3;o[r]||o[r+1]||o[r+2]||i(r,c,l),o[c]||o[c+1]||o[c+2]||i(c,r,l),o[l]||o[l+1]||o[l+2]||i(l,c,r)}function i(a,r,c){const l=o[r]||o[r+1]||o[r+2]?r:c;o[a]=o[l],o[a+1]=o[l+1],o[a+2]=o[l+2]}if(this.morphs.size){const a=new Float32Array(this.geo.start*4);for(const[r,c]of this.morphs)a.set(c,r*4);e.setAttribute("gesture",Ze(a,4))}return e.setAttribute("surface",Ze(this.surfaces,1)),e.setAttribute("skinIndex",new d1(this.indices,4)),e.setAttribute("skinWeight",Ze(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const hh=`attribute float surface; varying float vSurface,vKnuckle,vPad; varying vec3 vBind;
`+ko.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;vPad=0.;"),pd=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp,uPresent;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+hh.replace("vec3 transformed=position;",`
 int address=int(gesture.w);
 int channel=address&7;
 int row=address-channel;
 float grasp=clamp(channel==1?uGrasp.x:uGrasp.y,0.,1.);
 float response=channel==0?uBlink:channel<3?grasp:channel==3?uMuscle.x:channel==4?uMuscle.y:uMuscle.z;
 vec3 transformed=position+gesture.xyz*response;
 if(row>0){
    if(channel==0){
       // Eye widening and lower-lid compression share the gaze, so a
       // blink can still close completely in the middle of a reaction.
       float joy=max(-uFace.z,.77*uFace.x);
       transformed+=(motion(row)*max(.0,uFace.z)*1.64+
         motion(row+1)*max(.0,joy))*(1.-uBlink)*.00005;
    }else if(channel==3){
       vec3 lips=motion(row)*(uSpeak*2.42)+motion(row+1)*uFace.y+
          motion(row+2)*max(.0,uFace.w);
       lips+=motion(row+3)*max(.0,uFace.x)*1.49+motion(row+4)*max(.0,-uFace.x)*1.17+
          motion(row+5)*max(.0,-uFace.w);
       transformed+=lips*.00005;
    }else if(channel==1||channel==2){
       transformed+=motion(row)*(grasp*(1.-grasp)/600.);
       vec3 nail=motion(row+1)/32.;
       vUv=vec2(8.,0.)+nail.xy;
       vKnuckle=nail.z;
       float spread=channel==1?uPresent.x:uPresent.y;
       float span=min(3.99998,grasp*4.);
       int k=int(span);
       vec3 n0=k==0?objectNormal:motion(row+2+k)/127.;
       vec3 n1=motion(row+3+k)/127.;
       objectNormal=mix(n0,n1,fract(span));
       if(spread>0.){
          transformed=mix(transformed,position+motion(row+2)/1450.,spread);
          objectNormal=mix(objectNormal,motion(row+7)/127.,spread);
       }
       vPad=channel==1?-normal.x:normal.x;
    }
 }
 if(uSeal>.0&&channel==2){
   vec3 finger=position-vec3(-.188,.882,.001);
   float straight=(1.-smoothstep(.011,.019,finger.z))*smoothstep(-.04,-.029,finger.z)*
                  (1.-smoothstep(-.111,-.074,finger.y));
   vec3 signPose=position;
   signPose.x-=.025*smoothstep(.096,.178,-finger.y);
   signPose.z+=.006*(1.-smoothstep(-.025,-.012,finger.z));
   transformed=mix(transformed,signPose,uSeal*straight);
 }
 if(uSpeak>.0&&surface==10.){
    float lip=1.-smoothstep(.313,.361,uv.y);
    float jaw=(1.-smoothstep(.07,.15,abs(uv.x-.512)))*smoothstep(.092,.261,uv.y);
    float chin=lip*jaw*uSpeak;
    transformed.y-=.0069*chin;
    transformed.z+=.0028*chin;
 }
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),fd=kt+cs+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle,vPad;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire,tPalm;
uniform vec4 uGear,uFace;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
uniform vec4 uWeld;
#ifdef STAGE
 uniform highp sampler2DShadow studioMap;
 uniform mat4 lightToNDC;
 uniform vec3 keyDir;
 float falloff(vec3 p,vec3 normal){
   vec3 q=(lightToNDC*vec4(p+normal*.00146+keyDir*.0011,1.)).xyz*.5+.5;
   float sum=0.;
   for(int i=0;i<15;i++){
     float a=2.39996*float(i),r=sqrt(float(i)+.1)*.00083;
     sum+=texture(studioMap,q+vec3(cos(a)*r,sin(a)*r,0.));
   }
   return sum/15.;
 }
 vec3 lightFigure(vec3 p,vec3 c,vec3 n,vec3 gn,float gloss){
   vec3 V=normalize(cameraPosition-p),K=keyDir,H=normalize(K+V);
   vec3 fill=normalize(vec3(.67,.09,.9)),rim=normalize(vec3(.43,.67,-.81));
   float skin=step(1.5,vSurface)*step(vSurface,3.45)+step(9.5,vSurface)*step(vSurface,12.5);
   float spec=pow(max(0.,dot(n,H)),mix(20.,91.,gloss))*gloss;
   float facing=sat(dot(gn,V)),velvet=pow(1.-facing,3.);
   float key=clamp((dot(K,n)+.09+skin*.18)/1.17,0.,1.);
   float shadow=falloff(p,gn);
   float kick=pow(sat(.1+dot(gn,rim)),2.1);
   vec3 base=vec3(.078,.065,.06)+vec3(.104,.126,.154)*(.12+.88*sat(.3+.62*n.y))+
     vec3(.139,.164,.191)*sat(dot(n,fill));
   vec3 col=c*base;
   col+=(c*key*(1.12+skin*.15)+spec*.45)*vec3(1.11,.916,.785)*(.095+.905*shadow);
   if(vSurface>23.5&&vSurface<26.5){kick*=.58;velvet*=.78;}
   col+=kick*(c*1.48+velvet*.22+gloss*.25)*vec3(1.,.835,.604);
   col+=pow(sat(dot(gn,normalize(vec3(-.71,.23,-.53)))),3.)*(velvet*.21+c*.71)*vec3(.72,.89,.95);
   col+=velvet*(c*.51+.005);
   col*=mix(.61,1.,smoothstep(.04,.73,p.y));
   col=col*(2.12*col+.15)/(col*(2.38*col+.717)+.21);
   return pow(max(vec3(.0),col),vec3(.473));
 }
#endif
void main(){
 vec3 n=vNormal*inversesqrt(max(1.e-12,dot(vNormal,vNormal)));
 if(dot(n,n)<.5)n=vec3(0.,1.,0.);
 if(!gl_FrontFacing)n=-n;
 vec3 gn=n;
 vec3 c=vTint;
 float gloss=.042,ao=1.;
 vec2 uv=vUv;
 vec2 base=uv*1.8;
 vec3 cloth=texture2D(tCloth,base).rgb;
 vec3 woven=normalAt(vPos,n,base,tGrain,.51);
 vec3 hide=texture2D(tHide,uv*vec2(2.1,.65)).rgb;
 vec3 leatherN=normalAt(vPos,n,uv*vec2(2.1,.65),tHideN,.25);
 float tex=dot(cloth,vec3(.27,.56,.17));
 float grain=dot(hide,vec3(.28,.54,.18));
 if(vSurface>27.5){
   float i=floor(vSurface+.1)-28.;
   vec2 tile=vec2(mod(i,2.),1.-floor(i*.5));
   vec2 p=vec2(1.)-abs(1.-mod(uv,2.));
   vec3 damask=texture2D(tWeave,(tile+mix(vec2(.007),vec2(.993),p))*.5).rgb;
   float light=dot(damask,vec3(.225,.62,.155));
   float white=1.-step(.5,i);
   float gold=smoothstep(.13,.39,light)*step(1.5,i);
   float height=light*(.14+.34*gold);
   vec3 ax=dFdx(vPos),ay=dFdy(vPos),tx=cross(ay,gn),ty=cross(gn,ax);
   vec3 bump=(tx*dFdx(height)+ty*dFdy(height))*(.00191/max(abs(dot(tx,ax)),.00000002));
   n=normalize(mix(gn,woven,.32)-clamp(bump,vec3(-.22),vec3(.22)));
   float rib=sin(uv.x*1368.+sin(uv.y*211.))*(1.-smoothstep(.97,3.4,fwidth(uv.x)*1368.));
   c*=damask*(.95+.18*tex+rib*.053);
   c*=mix(vec3(1.),vec3(.98,1.16,1.42),white);
   if(i==1.)c=c*1.51+vec3(.003,.004,.004);
   if(i==2.)c*=vec3(.7,1.056,1.26);
   c+=vec3(.06,.036,.006)*gold;
   gloss=.083+.46*gold+.018*white;
 }else if(vSurface>26.5){
   float open=smoothstep(.03,.62,uSpeak+.32*uMuscle.x);
   c*=mix(.12,.76,open)*(.34+.66*(1.-smoothstep(.005,.029,abs(vBind.x))));
   gloss=.027;
 }else if(vSurface>24.5&&vSurface<25.5){
   c*=.69;gloss=.033;
 }else if(vSurface>23.5){
   float wave=uv.x*112.+.743*sin(uv.y*12.+uv.x*3.)+1.71*sin(uv.y*5.2+uv.x*16.);
   float melanin=noise2(vec2(uv.x*10.,uv.y*2.1));
   c*=vec3(.957,.992,1.105)*(.817+melanin*.341);
   float strand=.89+.251*sin(wave)+.214*cos(wave*1.29)+.187*sin(wave*.376);
   float aa=1.-smoothstep(1.11,5.32,fwidth(uv.x)*91.);
   c*=mix(.86,strand,aa)*(.904+.166*sin(uv.y*4.+uv.x));
   // Anisotropic fibre response. The screen-space gradient of U is
   // perpendicular to the comb direction of each curved lock.
   vec3 fiber=dFdx(vPos)*dFdy(uv.x)-dFdy(vPos)*dFdx(uv.x);
   fiber/=max(.0000000001,length(fiber));
   #ifdef STAGE
    vec3 L=keyDir;
   #else
    vec3 L=uLight;
   #endif
   vec3 H=normalize(L+normalize(cameraPosition-vPos));
   float F=dot(fiber,H);
   float streak=pow(sat(1.-F*F),28.);
   float edge=pow(sat(1.-(F-.17)*(F-.17)),47.);
   float filament=mix(.765,strand,aa)*sat(dot(gn,L)+.39);
   c+=vec3(.016,.014,.013)*streak*filament;
   c+=vec3(.011,.011,.012)*edge*filament*(.58+.36*noise2(uv*vec2(43.,8.)));
   gloss=.023;
   n=normalize(mix(gn,woven,.048));
 }else if(vSurface>20.5){
   c*=.67+.74*tex;
   if(vSurface<21.5){
      // Worn charcoal cloth and pale stone dust. Keep wear attached to
      // the same seams as the sole bends against the shank.
      vec2 st=clamp(uv*vec2(.929,.79)+vec2(.035,.09),.008,.992);
      vec3 clothShoe=texture2D(tAttire,(vec2(.0,1.)+st)*.5).rgb;
      vec2 seed=vBind.xy*27.+vBind.z*vec2(16.,-21.);
      float fleck=fbm2(seed*3.56+.22)+.14*noise2(seed*21.);
      float grime=(1.-smoothstep(.018,.127,vBind.y))*(.49+.59*fleck);
      c*=clothShoe*(.79+.69*fleck)*vec3(1.24,1.221,1.273);
      c+=vec3(.066,.041,.027)*grime*fleck+vec3(.0065,.0054,.005);
      c*=mix(vec3(1.),vec3(.57,1.84,2.24),uGear.w);
   }
   else if(vSurface<22.5)c*=mix(vec3(1.),vec3(.45,.69,1.73),uKnot.x);
   else c=mix(mix(c,vec3(.44,.233,.045),uKnot.y),vec3(.047,.21,.186),uKnot.z);
   gloss=.07;n=normalize(mix(gn,woven,.55));
 }else if(vSurface>12.5){
   float i=floor(vSurface+.1)-13.;
   vec2 baseTile=vec2(mod(i,2.),1.-mod(floor(i*.5),2.));
   vec2 p=(baseTile+clamp(vec2(i==7.&&uv.x>1.?fract(uv.x):uv.x,uv.y),.008,.992))*.5;
   vec3 textile=i<3.5?texture2D(tWeave,p).rgb:texture2D(tAttire,p).rgb;
   bool sash=i==6.&&uIndex==0.&&vBind.y>.73&&abs(vBind.x)<.15;
   if(i==6.&&!sash){
      // Carry the weave over the seam at the rear of the leg with a
      // second chart centred on the join, sharing its filter footprint.
      float overlap=1.-smoothstep(.021,.168,min(uv.x,1.-uv.x));
      vec2 rolled=vec2((uv.x<.5?uv.x+.5:uv.x-.5)*.5,p.y);
      vec3 cover=texture2D(tAttire,clamp(rolled,vec2(.004),vec2(.496))).rgb;
      textile=mix(textile,cover,overlap);
   }
   float level=dot(textile,vec3(.24,.55,.21));
   float detail=(level-.071)*.24;
   vec3 micro=normalAt(vPos,gn,uv*1.08,tGrain,.18);
   vec3 ax=dFdx(vPos),ay=dFdy(vPos);
   vec3 tx=cross(ay,gn),ty=cross(gn,ax);
   float denom=max(abs(dot(tx,ax)),.0000002);
   vec3 grad=(tx*dFdx(detail)+ty*dFdy(detail))*(.006/denom);
   n=normalize(micro-clamp(grad,vec3(-.27),vec3(.27)));
   c*=textile*(.985+.15*tex);
   gloss=i>6.5?.152:.041;
   if(i<4.5){
      c*=mix(vec3(1.,1.056,1.156),vec3(.855,.648,.451),uGear.x);
      if(uGear.x>.5)c+=vec3(.016,.006,.0)*(1.-sat(level*7.));
   }
   if(i==6.&&!sash)c*=mix(vec3(1.54,1.61,1.68),vec3(.54,.47,.43),uGear.z);
   if(i==7.){
      if(uIndex==0.&&vBind.y<1.118){
         c=c*vec3(.961,1.257,1.46)+vec3(.011,.009,.008);
         gloss*=.76;
      }
      c*=mix(vec3(1.),vec3(.43,.52,.61),uGear.y);
   }
   if(sash){
      c=mix(c*.579,vec3(.026,.021,.017),.47);
      c*=vec3(.93,1.071,1.21);
   }
   if((i==6.&&!sash&&uGear.z>.5)||(i==7.&&uGear.y>.5))gloss=.42;
   if(i<4.5){
      // The weave stays crisp along the lapel. Lift the diffuse floor on
      // worn cotton to keep its darker folds from acquiring a lacquer sheen.
      c=mix(c,c*vec3(.86,.842,.84)+vec3(.019,.018,.018),.81);
      n=normalize(mix(gn,n,.73));
   }else if(i==5.)c=mix(c,c*.74+vec3(.013,.012,.011),.8);
   float dust=.068*(1.-smoothstep(.036,.26,uv.y))*(.21+.83*noise2(uv*65.));
   c+=dust*vec3(.165,.126,.097);
 }else if(vSurface<.75){
   float wear=smoothstep(.44,.91,fbm2(uv*27.)+.11*tex);
   c*=clamp(tex*2.66,.24,1.84)*(.78+.41*noise2(uv*18.));
   c=mix(c,c*vec3(1.3,1.16,.92)+.014,wear*.62);
   vec2 weave=uv*1598.;
   float hem=sin(weave.x+1.6*tex)*.048*cos(weave.y*1.4)+.022*sin(weave.x*2.9);
   float aa=1.-smoothstep(.83,3.,length(fwidth(weave)));
   c*=1.+hem*aa;
   n=normalize(mix(gn,woven,.77));gloss=.066;
 }else if(vSurface<1.5){
   c*=clamp(.41+grain*2.33,.42,1.46)*(.84+.31*tex)*(.88+.28*noise2(uv*114.));
   n=leatherN;gloss=.224;
 }else if(vSurface<3.5){
   if(vSurface>2.5){
     vec2 tile=vec2(mod(uIndex,2.),1.-floor(uIndex/2.));
     vec2 faceUv=uv;
     float top=abs(abs(uv.x-.51)-.127);
     float eye=(1.-smoothstep(.062,.11,top))*(1.-smoothstep(.022,.057,abs(uv.y-(uIndex==1.?.647:uIndex==0.?.625:.604))));
     vec2 loc=clamp(faceUv,.009,.991);
     vec3 head=texture2D(tFace,(loc+tile)*.5).rgb;
     vec3 eyelid=texture2D(tFace,(vec2(loc.x,uIndex==1.?.68:uIndex==0.?.653:.633)+tile)*.5).rgb;
     head=mix(head,eyelid,eye*uBlink);
     c=mix(c,head,smoothstep(.193,.265,min(uv.x,1.-uv.x))*smoothstep(.159,.216,uv.y)*(1.-smoothstep(.92,.994,uv.y)));
   }
   if(vSurface<2.5)c*=.91+.11*noise2(uv*66.)+.026*sin(uv.y*325.);
   n=normalize(mix(gn,woven,.097));gloss=.113;
 }else if(vSurface<4.5){
   vec2 st=vBind.xy*31.+vBind.z*vec2(19.,27.);
   float pock=noise2(st*18.)*.63+.37*noise2(st*38.);
   float scratch=pow(noise2(st*vec2(9.,43.)),4.);
   float tarnish=smoothstep(.31,.75,noise2(st)*.74+.26*pock);
   c*=vec3(.84,.86,.85)*(.73+.29*grain+.36*pock-.37*tarnish);
   c+=vec3(.057,.051,.043)*scratch;
   n=normalize(mix(gn,leatherN,.37));gloss=.52+.31*scratch-.19*tarnish;
 }else if(vSurface<5.5){
   float strand=.34+.18*sin(uv.x*2992.+sin(uv.y*78.+uv.x*12.)*.93)+.38*tex;
   c*=.52+strand;gloss=.051;
 }else if(vSurface<6.5){
   c*=vec3(.56,.49,.411)*(.48+tex*.79);gloss=.168;n=normalize(mix(gn,woven,.52));
 }else if(vSurface<7.5){
   gloss=.97;
   c=mix(c,vec3(.06,.81,1.),uSteel);
 }else if(vSurface<8.5){
   gloss=.36;c*=1.-uBlink*.74;
 }else if(vSurface<9.5){
   gloss=.29;
 }else if(vSurface<11.5){
   vec2 loc=clamp(uv,.013,.987);
   vec2 rel=vec2(abs(loc.x-.512)-.126,loc.y-.624);
   vec2 expr=loc;
   float strain=uMuscle.x;
   float dx=abs(loc.x-.512);
   float brow=1.-smoothstep(.017,.061,abs(loc.y-.684));
   float inner=1.-smoothstep(.05,.186,dx);
   if(uIndex==0.){
      expr.y+=brow*(-.0072+.0053*inner+.007*strain+.031*(dx-.117));
      expr.x+=sign(expr.x-.512)*brow*.001;
   }
   expr.y+=brow*(.014*min(.0,uFace.x)*-.78*inner-.014*max(.0,uFace.z));
   expr.y+=strain*(.009*(1.-smoothstep(.055,.166,dx))*(1.-smoothstep(.0,.026,abs(loc.y-.679)))
                      +.008*smoothstep(.024,.071,dx)*(1.-smoothstep(.0,.044,abs(loc.y-.345))));
   vec2 tile=vec2(mod(uIndex,2.),1.-floor(mod(uIndex,4.)/2.));
   vec2 shift=vec2(0.,uIndex==1.?.021:uIndex==0.?.0:-.019);
   float aspect=uIndex==1.?1.046:uIndex==2.?1.034:uIndex==3.?.952:1.;
   if(uIndex>3.5){
      float browY=uIndex==4.?.612:uIndex==5.?.617:uIndex==6.?.619:.614;
      float height=uIndex==4.?1.213:uIndex==5.?1.185:1.225;
      float below=1.-smoothstep(.329,.579,loc.y);
      shift=vec2((uIndex==4.?.001:uIndex==5.?.002:.008)+.008*below,browY-.624);
      expr.y=.624+(expr.y-.624)*mix(height,1.14,smoothstep(.421,.841,loc.y));
      aspect=uIndex==7.?1.188:1.146;
   }
   expr.x=(expr.x-.512)*aspect+.512;
   vec3 sampleColor=texture2D(tFace,(clamp(expr+shift,.009,.99)+tile)*.5).rgb;
   float isEye=(1.-smoothstep(.052,.080,abs(rel.x)))*(1.-smoothstep(.021,.041,abs(rel.y)));
   float crease=rel.y+.008-3.4*rel.x*rel.x;
   float upper=smoothstep(-.004,.005,crease);
   vec3 lid=texture2D(tFace,(vec2(expr.x,mix(.593,.660,upper)+.02*rel.y)+shift+tile)*.5).rgb;
   // The taper on the scanned lashes supplies the dark waterline.
   // Avoid projecting a second lash on the moving upper eyelid.
   lid*=mix(.96,.74,1.-smoothstep(.0003,.009,abs(crease)));
   sampleColor=mix(sampleColor,lid,isEye*smoothstep(.041,.85,uBlink));
   if(uSpeak>.0){
      float span=1.-smoothstep(.015,.09,dx);
      float y0=uIndex==1.?.335:uIndex==3.?.341:.343;
      float lip=abs(loc.y-y0+.003*span);
      float open=uSpeak*span;
      float part=(1.-smoothstep(.004*open,.004+.013*open,lip))*smoothstep(.03,.27,open);
      sampleColor=mix(sampleColor,vec3(.034,.007,.008),.92*part);
   }
   float mask=smoothstep(.048,.083,-vBind.z)*smoothstep(.196,.274,min(uv.x,1.-uv.x))*smoothstep(.185,.245,uv.y)*(1.-smoothstep(.866,.937,uv.y));
   vec2 pore=(vBind.xy+vBind.z*vec2(-.43,.87))*606.;
   c*=.87+.16*noise2(pore)+.083*noise2(pore*.27);
   c=mix(c,sampleColor*vec3(.823,.825,.837),mask);
   if(uIndex==1.)c*=vec3(.88,.864,.819);
   if(vSurface<10.5){
      if(uIndex==0.){
         // Separate ear chart. Fit the scan's concha into the same warm
         // colour range as the temples and soften the edge of the helix.
         float x=abs(vBind.x);
         float h=vBind.y-1.576;
         float cartilage=smoothstep(.066,.079,x)*smoothstep(-.041,-.016,vBind.z)*
             smoothstep(.013,.031,h)*(1.-smoothstep(.079,.098,h));
         float outer=clamp((x-.068+.238*(vBind.z+.005))/.025,.025,.922);
         vec2 earUV=vec2(.512-sign(vBind.x)*(.293+.060*outer),
             .454+.183*sat((h-.024)*17.19));
         vec3 auricle=texture2D(tFace,(earUV+tile)*.5).rgb;
         vec2 fold=vec2((outer-.472)*2.48,(h-.054)*34.75);
         fold.x+=.152*fold.y;
         float ridge=length(fold);
         float helix=smoothstep(.53,.85,ridge)*(1.-smoothstep(.85,1.26,ridge));
         float pinch=(1.-smoothstep(.39,.76,ridge))*.75+
             .32*(1.-smoothstep(.0,.175,abs(ridge-.72)));
         c=mix(c,(c*.344+auricle*.55)*vec3(1.041,.915,.892)*(1.-.74*pinch+.145*helix),cartilage);
         float neck=1.-smoothstep(-.058,.01,h);
         float vein=fbm2((vBind.xy+vBind.z*vec2(.17,-.49))*135.)-.46;
         c*=1.+neck*(.193*vein+.076*noise2(pore*1.7)-.05);
      }
      if((uIndex==0.||uIndex>=4.)&&loc.y>.722){
         // Furrows fan outward from the part. Their roots follow the head
         // in bind space, with finer strokes fading at gameplay distance.
         float x=vBind.x,y=(loc.y-.624)/3.91+.064;
         float fall=smoothstep(.026,.061,abs(x));
         float slope=x-(y-.122)*x*7.2+.0011*sin(y*219.+x*99.);
         float bands=noise2(vec2(slope*187.,y*23.));
         float fiber=noise2(vec2(slope*1880.,y*93.));
         float roots=y-.0064+.017*fall+.0028*cos(x*122.)+.00172*sin(x*282.);
         roots+=.006*(bands-.5)+.0113*(fiber-.5);
         float fuzz=smoothstep(.108,.131,roots)*smoothstep(.056,.082,-vBind.z);
         float wisp=pow(smoothstep(.101,.132,roots),4.)*fiber*smoothstep(.049,.078,-vBind.z);
         c=mix(c,vec3(.014,.011,.011)*(.64+.64*fiber),min(1.,fuzz*.954+wisp*.45));
      }
      float mouth=1.-smoothstep(.015,.023,abs(vBind.x));
      mouth*=1.-smoothstep(.013,.045,abs(loc.y-.34));
      float inside=mouth*smoothstep(-.109,-.104,vBind.z-(uIndex==0.?26.7:23.7)*vBind.x*vBind.x);
      c=mix(c,vec3(.019,.002,.003),inside);
   }
   n=normalize(mix(gn,woven,.066));gloss=.102;
   if(vSurface>10.5){
      // Cornea, limbal ring, iris fibres and a catchlight move as one.
      vec2 q=(vec2((loc.x-.512)-sign(loc.x-.512)*.129,loc.y-.624)-uFocus)/.02534;
      if(uIndex==0.)q*=vec2(1.144,1.164);
      float pupil=length(q);
      float a=atan(q.y,q.x);
      float fibres=.78+.15*sin(a*53.+pupil*5.)+.12*cos(a*24.-pupil*8.);
      vec3 iris=mix(vec3(.008,.003,.002),vec3(.070,.029,.013)*fibres,smoothstep(.32,.52,pupil));
      iris*=1.-.77*smoothstep(.66,.96,pupil);
      vec3 white=vec3(.369,.309,.269)*(.19+.591*(1.-smoothstep(.024,.078,abs(rel.x))));
      // The edge of the sclera warms under the lids and close to the
      // tear duct. Both stay in head space when the gaze shifts.
      float canthus=smoothstep(.021,.063,abs(rel.x));
      white*=mix(vec3(.948,.978,.974),vec3(.59,.323,.262),canthus);
      vec3 eye=mix(iris,white,smoothstep(.879,1.092,pupil));
      eye*=.878-.687*smoothstep(-.005,.017,rel.y+.026*uBlink);
      eye+=vec3(1.36,1.19,1.)*(1.-smoothstep(.021,.183,length(q-vec2(-.271,.215))));
      eye+=vec3(.20,.168,.156)*(1.-smoothstep(.047,.18,length(q-vec2(-.65,.107))));
      eye+=vec3(.096,.076,.06)*(1.-smoothstep(.0,.107,abs(rel.y+.015)*11.))*(1.-sat(pupil));
      eye+=vec3(.21,.19,.17)*(1.-smoothstep(.0,.145,length(q-vec2(.35,.27))));
      float lower=rel.y+.017-.97*rel.x*rel.x-.004*uBlink;
      float glint=(1.-smoothstep(.0,.0055,abs(lower)))*(1.-canthus);
      if(uIndex==0.)eye*=mix(vec3(.77,.714,.703),vec3(1.),1.-smoothstep(.83,1.19,pupil));
      eye+=vec3(.093,.065,.051)*glint;
      eye*=1.-.62*smoothstep(.014,.023,-rel.y);
      c=mix(c,eye,isEye*(1.-smoothstep(.74,.979,uBlink))*.926);
      gloss=.018+.029*(1.-uBlink);
   }
 }else{
   vec2 whorl=vBind.xy*394.+vBind.z*vec2(173.,292.);
   c*=.87+.12*noise2(whorl)+.046*noise2(whorl*2.63);
   n=normalize(mix(gn,woven,.106));gloss=.111;
   if(uv.x<4.&&uIndex==0.){
      // Sun-warmed outer forearm with a cooler interior, fine pores and
      // broken-up colour around the point of the elbow.
      float side=smoothstep(.151,.247,abs(vBind.x));
      vec2 along=vec2((vBind.z+.58*(abs(vBind.x)-.188))*8.16,(vBind.y-.94)*6.82);
      vec2 tile=abs(1.-mod(along+.28,2.))*.467+vec2(.514);
      vec3 skin=texture2D(tPalm,tile).rgb;
      float blush=exp(-pow(abs((vBind.y-1.15)*26.),2.));
      c*=mix(vec3(1.02,.963,.904),vec3(.87,.80,.765),side);
      c*=mix(vec3(1.),clamp(skin*vec3(1.89,3.92,5.73),vec3(.5),vec3(1.65)),.42);
      c*=vec3(1.,1.-blush*.035,1.-blush*.053);
   }
   if(uv.x>4.){
      // Chart the palm in wrist space, before any joint or finger bend.
      // Alternate fold maps across finger joints and thumb pads.
      float joint=smoothstep(.09,1.47,vKnuckle);
      float back=smoothstep(-.41,.39,-vPad);
      float h=.882-vBind.y;
      vec2 st=clamp(vec2(.457+(vBind.z-.001)*10.6,(h+.011)*9.44),.018,.982);
      vec3 palm=texture2D(tPalm,st*.5+vec2(.0,.5)).rgb;
      vec3 dorsal=texture2D(tPalm,st*.5+vec2(.5,.5)).rgb;
      vec3 skin=mix(palm,dorsal,back);
      float tips=smoothstep(.088,.112,h)+.712*(1.-smoothstep(-.051,-.032,vBind.z));
      vec2 tile=vec2(.5+vBind.z*36.1,.51+(h-.143)*27.19)+vBind.x*vec2(5.,7.);
      tile=(.022+.95*abs(1.-mod(tile,2.)))*.5;
      vec3 fold=texture2D(tPalm,tile).rgb;
      vec3 printCol=texture2D(tPalm,tile+vec2(.5,0.)).rgb;
      vec3 pad=mix(printCol,fold,sat(back+.61*joint));
      skin=mix(skin,pad,.796*sat(tips));
      float tone=sat(.33+.91*dot(skin,vec3(.29,.53,.18)));
      vec3 ax=dFdx(vPos),ay=dFdy(vPos),tx=cross(ay,gn),ty=cross(gn,ax);
      float height=tone*.000186;
      vec3 grad=(tx*dFdx(height)+ty*dFdy(height))/max(abs(dot(tx,ax)),.000000002);
      float amount=smoothstep(-.006,.021,h)*(1.-smoothstep(.037,.151,length(fwidth(tile))));
      n=normalize(n-clamp(grad,vec3(-.151),vec3(.151))*amount);
      c*=mix(vec3(1.),clamp(skin*vec3(1.74,3.71,5.83),vec3(.36),vec3(1.94)),.811*amount);
      c*=1.+.051*(1.-back)*amount;
      c*=mix(vec3(1.),vec3(.937,.838,.788),joint);
      vec2 nail=abs(uv-vec2(8.,0.));
      float plate=pow(pow(nail.x,2.62)+pow(nail.y,2.62),1./2.62);
      float aa=clamp(fwidth(plate)*.58,.03,.31);
      float edge=1.-smoothstep(.88-aa,.88+aa,plate);
      c*=.73+.27*smoothstep(.0,.124+aa,abs(.91-plate));
      float tip=1.-smoothstep(-.86-aa,-.65+aa,uv.y+.103*nail.x*nail.x);
      c=mix(c,c*vec3(1.132,1.07,1.057)+vec3(.008,.034,.039)+vec3(.054,.066,.082)*tip,edge);
      gloss=mix(gloss,.306,edge);
   }
 }
 #ifdef STAGE
   vec3 display=lightFigure(vPos,c,n,gn,gloss);
   if(vSurface>9.5&&vSurface<10.5&&uIndex==0.)display=display*.978+vec3(.014,.017,.019);
   if(vSurface>6.5&&vSurface<7.5)display+=vec3(.058,.22,.24)*uSteel;
   gl_FragColor=vec4(display,1.);
 #else
 if(uCave<.5&&max(uSurface.x,uSurface.y)>.005){
   float sky=exposedToSky(vPos);
   float fabric=float(vSurface>11.5||vSurface<1.5||abs(vSurface-5.)<.55);
   float damp=sky*uSurface.x;
   c*=1.-damp*(.05+.22*fabric);
   gloss=min(.93,gloss+damp*(.061+.127*fabric));
   if(uSurface.y>0.&&fabric>.5){
     // Stitch-local seeds keep the fine flakes attached to moving clothes.
     vec2 dust=vec2(dot(vBind,vec3(.61,.57,.83)),dot(vBind,vec3(.72,-.88,.33)));
     float grit=noise2(dust*203.);
     float tuft=smoothstep(.47,.92,gn.y)*smoothstep(.56,.925,grit);
     c=mix(c,vec3(.65,.71,.85),tuft*sky*uSurface.y*.46);
   }
 }
 vec3 rgb=shadeSurface(vPos,n,gn,c,gloss,ao,.0);
 vec3 view=normalize(cameraPosition-vPos);
 float rim=pow(sat(1.-abs(dot(view,gn))),3.);
 float edge=pow(sat(.32+.68*dot(normalize(gn+.16*view),uLight)),2.);
 float filament=step(23.5,vSurface)+1.-step(.48,abs(vSurface-5.));
 rim*=1.-.877*filament;
 rgb+=rim*(uHorizon*.021+(edge+.39*max(dot(-view,uLight),0.))*vec3(.39,.29,.196)*uSun);
 if(vSurface>9.5&&vSurface<12.5){
    float wrap=sat(.43+.57*dot(n,view));
    float face=step(vSurface,11.5);
    vec3 fill=vec3(.103,.129,.162)*(.4+.6*wrap)+vec3(.136,.084,.059)*(.57+.43*n.y);
    float key=pow(sat(dot(n,normalize(vec3(-.48,.59,.37)+view))),2.);
    float scatter=pow(sat(1.-dot(n,view)),1.59)*(.32+.68*sat(dot(n,-uLight)));
    vec3 skinLight=fill*.68+c*.035+vec3(.064,.054,.041)*key+vec3(.28,.085,.043)*scatter;
    rgb+=c*skinLight*mix(.146,1.,uDay)*(.56+.44*face);
 }
 if(vSurface<1.5)rgb+=c*vec3(.044,.057,.066)*uDay;
 if(vSurface>1.5&&vSurface<3.5)rgb+=c*vec3(.12,.049,.032)*rim;
 if(vSurface>6.5&&vSurface<7.5){
   rgb+=vec3(.15,.76,1.0)*uSteel*1.65;
   if(uWeld.w>0.){
     vec3 p=vPos-uWeld.xyz;
     float along=dot(p.xz,vec2(.99656,-.08283));
     float across=dot(p.xz,vec2(.08283,.99656));
     float seam=along+.0069*sin(157.*across+along*27.)+.0025*sin(across*392.+cos(along*19.));
     float heat=exp(-18.*along*along)*sat(1.49*uWeld.w);
     float line=1.-smoothstep(.0009,.004,abs(fract(seam*7.6+.5)-.5)/7.6);
     line*=1.-smoothstep(.187,.208,abs(along));
     rgb=mix(rgb,vec3(2.73,.339,.021),heat*.592)+vec3(3.,1.6,.182)*line*heat*heat;
   }
 }
 if(vSurface>8.5&&vSurface<9.5)rgb+=vec3(1.,.19,.028)*2.8;
 float bruise=uStrike*uStrike;
 rgb+=bruise*(rgb*.49+vec3(.98,.34,.086)*(.035+.47*rim));
 if(uFade<1.&&hash(gl_FragCoord.xy)>uFade)discard;
 gl_FragColor=vec4(haze(rgb,vPos),1.);
 #endif
}
`;function ud(n,e,t,s,o){const i=new Me({uniforms:{...n.uniforms,tCloth:{value:n.maps.cloth},tGrain:{value:n.maps["cloth.nor"]},tHide:{value:n.maps.wood},tHideN:{value:n.maps["wood.nor"]},tFace:{value:(s>3?n.maps.wanderers:n.maps.faces)||n.maps.lime},tWeave:{value:s>=2?n.maps.brocade:n.maps.homespun},tAttire:{value:n.maps.clothkit},tPalm:{value:n.maps.dermis},uGear:{value:new B0(0,0,0,0)},uKnot:{value:y()},tDeform:{value:f2},uFace:{value:new B0(0,0,0,0)},uGrasp:{value:new wt},uPresent:{value:new wt},uFocus:{value:new wt},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uWeld:{value:new B0(0,0,0,0)},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?pd:hh,fragmentShader:fd,vertexColors:!0,side:ct,name:"人物 · "+o}),a=new g2(t.g,i);a.name=o;const r={};for(const{id:c,parent:l,at:h,rot:d}of t.bones){const p=new v2;p.name=c,p.position.copy(h),p.quaternion.copy(d),p.rotation.order="YXZ",r[c]=p,l?r[l].add(p):a.add(p)}return a.bind(new y2(Object.values(r))),a.boundingSphere=new dn(y(0,.91,0),2.64),a.layers.enable(1),e.add(a),{model:a,bones:r,mat:i}}const ta=Ps.find(n=>n.type===3),mn=new ot().frame(ta.x,ta.y,ta.z,ta.rot).frame(2.47,0,4.02,.24),dh=N(.081),o0=mn.point(.016,1.1295,0),oc=mn.point(-.232,1.114,0),Zs=mn.point(-.671,1.131,.367),md=y(0,-.151,-.362).applyQuaternion(dh).add(Rt),Xa=mn.point(1.016,1.1295,0).sub(o0).normalize();function bd(n,e){const t=new ot;t.box(0,-.0145,0,.546,.029,.085,"light",16682293);const s=t.finish(n,e,"炉边 · 红铁");return s.position.copy(o0),s.rotation.y=Math.atan2(-Xa.z,Xa.x),s}function gd(n){const e=new ot,t=e.frame(Rt.x,Rt.y,Rt.z,dh),s=5392705,o=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let a=0;a<11;a++){const r=-.139+a*.026;t.rod(y(0,0,r),y(0,0,r+.025),.0215,.0201,"dark",K(14067325,1+.13*T(a*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(n.r,n.b.handR,"林家锻锤")}function vd(n){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const i of[1,-1]){const a=(r,c,l)=>e.clone().addScaledVector(t,r).addScaledVector(s,i*c).add(y(0,i*l,0));n.tube([a(0,0,.017),a(.095,.009,.027),a(.17,0,.015),a(.225,0,.005),a(.41,-.026,0),a(.83,-.017,0),a(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);n.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const Cs=()=>y(),Oo=()=>new Ve,Es=Cs(),Pn=Cs(),Za=Cs(),Ln=Cs(),Ja=Cs(),_o=Cs(),ic=Cs(),Cn=Cs(),sa=Oo(),Rn=Oo(),ac=Oo(),nc=Oo(),Dn=Oo(),rc=Oo();function Ir(n,e,t,s,o,i){const a=n.b,r=e?a.upperR:a.upperL,c=e?a.foreR:a.foreL,l=e?a.handR:a.handL,h=e?1:-1;nc.copy(a.hip.quaternion).multiply(a.body.quaternion),rc.copy(nc).invert(),Pn.copy(t).sub(a.hip.position).applyQuaternion(Dn.copy(a.hip.quaternion).invert()).sub(a.body.position).applyQuaternion(Dn.copy(a.body.quaternion).invert()).sub(r.position);const d=c.position.length(),p=l.position.length(),f=D(Pn.length(),.071,d+p-1e-5);_o.copy(Pn).normalize(),Ln.set(h*(.84-i*.43),-.81+i*.31,.99-i*.6),ic.copy(Ln).addScaledVector(_o,-_o.dot(Ln)).normalize();const u=(f*f+d*d-p*p)/(2*f);Cn.copy(_o).multiplyScalar(u).addScaledVector(ic,st(V(0,d*d-u*u))),Za.copy(_o).multiplyScalar(f).sub(Cn),sa.setFromUnitVectors(Ja.copy(c.position).normalize(),Cn.normalize()),Rn.setFromUnitVectors(Ja.copy(l.position).normalize(),Za.normalize().applyQuaternion(Dn.copy(sa).invert())),ac.copy(sa).multiply(Rn).invert().multiply(rc).multiply(s),r.quaternion.slerp(sa,o),c.quaternion.slerp(Rn,o),l.quaternion.slerp(ac,o)}const Mo=.48;function ph(n){const e=D((n-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-j(0,.214,n))+t*(1-.62*j(.523,1,n))}function fh(n){const e=n.phase,t=n.workWeight,s=ph(e),o=D((e-.283)/(Mo-.283)),i=.091*k(P*D((e-.48)/.117)),a=.49*(1-j(0,.247,e)),r=1-o*o+i+j(.563,1,e)*.51-a,c=.101*k(P*r),l=n.b;n.model.updateWorldMatrix(!0,!1);const h=N(r*1.343-.081,.032*s-.135*r,c),d=n.model.worldToLocal(o0.clone());Es.copy(d).sub(Ja.copy(md).applyQuaternion(N(-.081,.032*s)));const p=Za.set(.283,1.685,-.327);Es.lerp(p,r),Es.z-=.162*k(P*r),Es.x+=.041*k(P*r),Ir(n,!0,Es,h,t,r);const f=Math.atan2(Zs.x-oc.x,Zs.z-oc.z)+n.yaw,u=N(-.031,f,.13);Es.copy(n.model.worldToLocal(Za.copy(Zs))).sub(Ja.copy(z1).applyQuaternion(u)),Ir(n,!1,Es,u,t,0);const b=n.mat.uniforms;b.uGrasp.value.set(.994,R(.18,.917,t)),b.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),b.uFocus.value.set(.0044*t,-.008*t)}const yd=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,xd=`
precision highp sampler3D;
uniform float uTime, uCave, uQuality;
uniform sampler3D plume;
varying vec3 worldEntry,localEye;
const vec3 span=vec3(.81,.376,.35);
float curl(vec3 v){return texture(plume,v/32.).x;}

void main(){
   if(uCave>.5||length(localEye)>61.)discard;
   vec3 direction=normalize(worldEntry-localEye);
   vec3 travel=(sign(direction)*span-worldEntry)/(direction+vec3(.0000002));
   float length=min(travel.x,min(travel.y,travel.z));
   float slices=uQuality<.5?9.:(dot(localEye,localEye)<54.?24.:13.);
   float stepSize=length/slices;
   vec3 stepRay=direction*stepSize,light=vec3(0.);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   vec3 p=worldEntry+stepRay*(noise*.61+.17);
   float through=1.;
   float t=uTime;
   for(int i=0;i<24;i++){
      if(float(i)>=slices||through<.028)break;
      vec3 point=p;
      p+=stepRay;
      float y=point.y+span.y;
      float edge=point.x*point.x+1.39*y*y;
      float envelope=(1.-smoothstep(.475,.68,edge))*(1.-smoothstep(.181,.348,abs(point.z)));
      if(envelope<=.01)continue;
      vec3 stream=point*vec3(4.6,2.97,3.6)+vec3(.044*t,-t*4.3,t*.58);
      float draft=curl(stream*1.23);
      stream.x+=y*(draft-.447)*2.3;
      float f=curl(stream*1.72+draft*.47);
      float g=curl(stream*3.61+f*1.41+vec3(t*.29,-t*3.77,0.));
      float h=curl(stream*7.31+g+vec3(1.34,t*.4,-2.72));
      float warp=.214*draft+.438*f+.245*g+.103*h;
      float fuel=warp+.116*cos(point.x*19.+draft*2.)+.096*cos(point.z*17.);
      float boundary=.226+1.057*y+.125*abs(point.x)+.09*abs(point.z);
      float heat=(fuel-boundary)*envelope-.23*(1.-envelope);
      float volume=smoothstep(-.018,.042,heat)*smoothstep(.0,.087,y);
      float core=smoothstep(.011,.353,heat);
      vec3 hot=mix(vec3(2.78,.169,.005),vec3(6.72,2.27,.059),core);
      hot+=vec3(1.07,1.7,.552)*smoothstep(.27,.53,heat);
      float lambda=exp(-volume*stepSize*(6.13+12.44*core));
      light+=through*hot*(1.-lambda);
      through*=lambda;
   }
   if(through>=.999)discard;
   gl_FragColor=vec4(light,1.-through);
}`;function wd(n,e){if(!n.effects)return;const t=se(216),s=new l1(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=Ei,s.format=Ri,s.minFilter=s.magFilter=Go,s.needsUpdate=!0;const o=new Kt(new x2(1.62,.752,.7),new Me({vertexShader:yd,fragmentShader:xd,uniforms:{plume:{value:s},uTime:n.uniforms.uTime,uQuality:n.uniforms.uQuality,uCave:n.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,n.effects.add(o)}const kd=3880497,S0=13019778,qi=15983805;function _0(n,e,t,s,o=.019,i=7762024){n.rod(y(e,t,s-.017),y(e,t,s+.009),o*1.26,o,"steel",i,7)}function cc(n,e,t=.8){for(const s of[-1,1]){const o=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];n.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}_0(n,0,0,.018,.017,Ne)}function lc(n,e){n.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),n.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])n.box(t*.097,0,0,.022,.079,.073,"glint",7829624);_0(n,0,0,.036,.012,8415299)}function zd(n){const e=n.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",S0);e.box(0,.74,0,1.31,.072,.711,"wood",qi),e.box(0,.647,.26,1.106,.111,.048,"aged",S0);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(y(-.162,.099,.02+o*.008),y(.151,.099,.034+o*.008),.005,.003,"wood",qi,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}to(e,0,.78,-.146,.319)}function hc(n,e,t,s,o){const i=n.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",qi,16),i.cyl(0,.419,0,.201,.043,"timber",S0,14);for(let a=0;a<3;a++){const r=a*G/3,c=(l,h)=>y(l*T(r),h,l*k(r));i.rod(c(.214,0),c(.14,.461),.028,.032,"aged",qi,7),i.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",S0,6)}}function En(n,e,t,s,o,i){const a=se(4321+Math.round(10381*e)),r=n.frame(e,t,s);r.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*k(l*6),.74+.23*T(l*19)));for(let c=0;c<17;c++){const l=c*G/17;r.rod(y(T(l)*o*.797,0,k(l)*o*.797),y(T(l)*o,i,k(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);r.ring(0,i*c,0,l,l,.014,"fiber",10384964,20,4)}r.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=a()*G,h=Math.sqrt(a())*o*.829,d=o*(.194+a()*.132);r.box(h*k(l),i+.09-.19*h/o+.092*a(),h*T(l),d,d*.72,d*.93,"coal",K(6773850,.46+.85*a()),N(a(),a()*3.14,a()))}}function Sd(n){const e=n.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])_0(t,s*.562,.25+.153*o,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",kd),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",ut),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function Md(n,e){const t=n.frame(3.14,.16,.46),s=se(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const a=i*P/o+.003,r=(i+1)*P/o-.003,c=1.537+.044*s(),l=(b,m,g)=>y(m*T(b),1.019+k(b)*m*.847,g),h=.797,d=1.19+.071*s(),p=K(13149059,.62+s()*.51),f=[l(a,h,c),l(a,d,c),l(r,d,c),l(r,h,c)],u=f.map(b=>y(b.x,b.y,.75));t.panel(f[0],f[1],f[2],f[3],"soot",p);for(let b=0;b<4;b++){const m=(b+1)%4;t.panel(f[m],f[b],u[b],u[m],"soot",K(p,b===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let a=0;a<18;a++){const r=(a-8.5)*.092+(s()-.5)*.044,c=1.06+.139*i+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*U(r)),d=h>.61?16745735:h>.443?15813131:6819840;i<3&&t.ball(r,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",d,5),(i>1||s()>.49)&&t.box(r,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",K(8877162,.27+.85*s()),N(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)_0(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",ut),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",ut);for(let a=0;a<3;a++)t.box(i*(1.036+.021*s()),.154+.294*a,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const a=1.49-.018*i,r=2.38+i*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const d=a/3-.011,p=(h-1)*a/3,f=i<4?"soot":"slab",u=K(13088670,.71+s()*.46);t.box(p,r,-.413+(a*.45+s()*.04)*l,d,.297,.219,f,u,N((s()-.5)*.043,0,(s()-.5)*.047)),t.box((a*.43+s()*.033)*l,r,-.413+p*.76,.179,.293,d*.76,f,K(u,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),wd(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function jd(n,e){const t=n.frame(0,0,-2.51),s=se(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",S0),t.box(l,.296,0,.211,.31,.254,"soot",oh),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",S0);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),d=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const p of[-1,1])h.box(0,1.83+p*.764,.091,d+.16,.079,.114,"aged",qi),h.box(p*d*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let p=-4;p<=4;p++){const f=h.frame(p*d*.094,0,.138,N(0,0,(s()-.5)*.097));s()>.42?cc(f.frame(0,1.89,0,N(0,0,P+(s()-.5)*.06)),.69+.42*s()):lc(f.frame(0,2.194,.037,N(0,0,P)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const o=n.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",S0),o.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",S0);for(const h of[2.38,2.57,2.92])_0(o,l,h,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const i=n.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",S0);for(const l of[.187,1.113,2.797,2.98])i.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])i.box(l,1.62,.086,.137,3.028,.173,"aged",S0);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;i.box(h,1.83,.203,.089,1.263,.076,"aged",K(S0,.74+s()*.273)),_0(i,h,2.31,.25,.007)}const a=i.frame(.071,2.489,.215,N(-.157,0,.012));a.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),a.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)a.box(l*.966,-.107,.121,.077,.333,.031,"steel",ut),_0(a,l*.966,-.048,.143,.014);for(const l of[-1,1])n.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const r=n.frame(-2.86,1.15,1.18);cc(r.frame(-1.379,.041,.14,N(P*.48,.537,-.17)),.732),lc(r.frame(1.143,.046,.223,N(P*.5,1.976,0)),.501);for(let l=0;l<4;l++)r.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",K(6648450,.74+.113*l),N(0,-.16+.052*l,0));for(const l of[-1,1])r.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),_0(r,l*.722,.711,-.29,.013);En(n,-4.82,.156,1.73,.316,.551),En(n,-3.272,.139,2.912,.294,.594),En(n,-4.038,.139,2.858,.24,.487),Uo(n,-.39,.147,-1.117,.812,.718,.671),Sd(n),zd(n),hc(n,-1.435,.147,2.48,.48),hc(n,1.307,.143,-.334,-.32);const c=n.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),d=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+d,-.673),y(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])n.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])n.box(.765*l,2.926,3.216,.064,.579,.055,"steel",ut),_0(n,.765*l,3.06,3.25,.024);lh(e,n.frame(0,2.815,3.337,N(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function en(n,e,t,s,o,i=1,a=.22){const r=se(Math.round(e*3881+t*73)),c=Math.round(e/(i?.218:.289)),l=Math.ceil(t*1.7),h=e/2,d=(u,b,m)=>{const g=Math.pow(U(u),4.3),v=(h-a*h*b*b)*u,w=m*t*.5*(1-b),z=o*(.47*b+.53*b*b)+g*(.22+.44*(1-b)**3)*Math.min(e*.153,1.19);return y(v,s+z,w)},p=(u,b,m)=>d(u,b,m);for(const u of[1,-1]){n.frame(0,0,0,0).patch("roof",14409439,c,l,(z,x,M)=>M.copy(p(z*2-1,x,u)),e,t*.63,(z,x)=>.69+x*.14,u<0);const m=(z,x)=>p(z*2-1,x,u);n.patch("dark",16765872,20,6,(z,x,M)=>{M.copy(m(z,x)),M.y-=.115},e,t*.63,void 0,u>0);const g=[],v=[];for(let z=0;z<=c;z++){const x=z/c*2-1;g.push(p(x,0,u).add(y(0,-.125,0))),v.push(p(x,0,u).add(y(0,-.045,u*.027)))}n.tube(g,.099,"timber",14860695,6),n.tube(v,.073,"slab",5660778,6);const w=n.frame(0,0,0,0,0);for(let z=0;z<=c;z++){const x=z/c*2-1,M=z===0||z===c,S=M?.115:.061,q=K(M?7040623:6316645,.71+.55*r()),F=[],A=i?12:6,L=r()-.5;for(let B=0;B<=A;B++)F.push(p(x,B/A,u).add(y(.008*k(L*5+B*2),S*(.34+.199*L),.014*L)));const C=F[0].clone().add(y(.012*L,.007,u*(.141+.057*L)));if(F.unshift(C),w.tube(F,F.map((B,E)=>S*(E===0?1.12:E%2?.937:1.045)),M?"slab":"cap",q,i?7:5),i){const B=C.clone().add(y(0,0,u*.035));w.rod(C,B,S*1.14,S*1.17,"cap",q,9),w.rod(B,B.clone().add(y(0,0,u*.008)),S*.86,S*.86,"plain",K(4144957,.67+.46*r()),8);const E=B.clone().add(y(0,0,u*.016));if(w.rod(B,E,S*.374,S*.339,"cap",9602677,6),z>0){const O=p(x-1/c,0,u),I=[];for(let Q=0;Q<=4;Q++){const $=P*Q/4;I.push(O.clone().add(y(-.087*T($),.008-.044*k($),u*(.125+.03*L))))}w.tube(I,.014,"cap",K(7565676,.91+r()*.27),4)}}if(z%2===0){const B=p(x,0,u).add(y(0,-.191,-u*.038)),E=p(x,.46,u).add(y(0,-.192,0));w.rod(B,E,.057,.066,"wood",16041620,6)}}for(const z of[-1,1]){const x=[p(z,.28,u),p(z,.11,u),p(z,0,u),p(z,0,u).add(y(.096*z,.16,u*.14))];n.tube(x,[.117,.135,.15,.028],"slab",5858160,8),n.tube(x.map(M=>M.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const u=n.frame(0,0,0,0,0);for(const b of[-1,1]){const m=[];for(let g=0;g<=c;g+=2){const v=p(g/c*2-1,.028,b);m.push(v.clone().add(y(0,-.233,0)));const w=v.clone().add(y(0,-.21,-b*.26)),z=v.clone().add(y(0,-.217,b*.108));u.rod(w,z,.058,.063,"aged",16637370,6),u.rod(z,z.clone().add(y(0,0,.019*b)),.05,.05,"timber",12031593,6)}u.tube(m,.045,"aged",16237464,5)}}const f=[];for(let u=0;u<=22;u++)f.push(p(u/11-1,1,1).add(y(0,.092,0)));n.tube(f,.143,"slab",4805726,8),n.tube(f.map(u=>u.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const u of[-1,1]){const b=p(u,1,1);n.tube([b.clone().add(y(-.33*u,.099,0)),b.clone().add(y(0,.14,0)),b.clone().add(y(.25*u,.38,0)),b.clone().add(y(.3*u,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function oa(n,e,t,s,o,i,a,r){const c=n.frame(e,t,s);c.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),c.box(0,0,.085,o,i,.033,a?"paper":"plain",a?14258253:4536878);const l=r===0?16768951:14394226;for(const p of[-1,1])c.box(0,p*i*.5,.13,o+.27,.084,.15,"wood",l),c.box(p*o*.5,0,.12,.092,i,.126,"timber",l);const h=c.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(o/.38));for(let p=1;p<d;p++){const f=o*(p/d-.5);h.box(f,0,.133,p===d/2?.068:.032,i,.051,"wood",l)}for(const p of[-.35,-.22,.22,.35])h.box(0,i*p,.128,o,.029,.05,"wood",l);if(r===1&&o>1.2)for(const p of[-1,1])h.box(p*o*.24,0,.146,.33,.33,.018,"timber",16242859,N(0,0,P*.25))}function qd(n,e,t,s){n.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const a=n.frame(i*.81,e,t+.09,0);a.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),a.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let r=1;r<=4;r++)a.box(-i*(.13+.107*r),1.74,.1,.045,.84,.065,"wood",o);for(const r of[.2,1.21,2.28])a.box(-i*.398,r,.077,.812,.1,.079,"wood",o);a.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),a.cyl(-i*.62,1.13,.16,.058,.08,"bronze",Ne),a.frame(-i*.62,1.078,.185,N(P/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Ne,10,4),n.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}n.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),n.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function S1(n,e,t,s,o){const i=n.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(y(0,-.68,.015),y(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const a of[-1,1])i.rod(y(0,-.43,.03),y(a*.43,.065,.06),.044,.074,"wood",15056273,6)}function dc(n,e,t,s,o,i,a){const r=t/2,c=r+.8,l=o===2?.82:1,h=e>8.4?4:3;n.box(0,s+1.39,0,e,2.76,t,"plaster",K(16774620,l)),n.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),n.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let f=0;f<h+1;f++){const u=(f/h-.5)*e;for(const b of[-1,1])n.box(u,s+1.43,b*r,.16,2.86,.17,"timber")}const d=e*.295;i?oa(n,0,s+1.46,r+.065,e*.25,1.6,!1,1):qd(n,s,r+.027);for(const f of[-1,1]){oa(n,d*f,s+1.56,r+.006,e*.22,1.24,f>0||o===1,o);const u=n.frame(f*(e*.5+.01),s,0,f*P/2);u.box(0,1.38,0,.176,2.76,.15,"dark"),u.box(0,2.63,.035,t,.14,.13,"timber"),oa(u,-t*.23,1.56,.01,t*.26,1.02,!1,0),n.box(e*.34*f,s+1.38,-r,.12,2.76,.17,"dark")}oa(n.frame(0,0,0,P),0,s+1.57,r+.02,e*.29,1.15,!1,0),n.box(0,s+2.56,r+.06,e+.29,.18,.214,"dark"),n.box(0,s+2.68,-r,e+.35,.23,.28,"timber"),n.box(0,s+2.69,c,e+.34,.23,.235,"timber"),n.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const p=[-e*.49,-e*.157,e*.157,e*.49];for(const f of p)n.cyl(f,s+1.35,c,.113,2.76,"timber",16113605,10,.105),n.cyl(f,s+.14,c,.178,.31,"slab",13025453,8,.165),n.cyl(f,s+.36,c,.132,.114,"metal",ut,8),a&&S1(n,f,s+2.62,c,1);if(i===1){n.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const f of[.21,.87])n.box(0,s+f,c-.04,e+.12,.082,.118,"wood");for(let f=0;f<e/.36;f++)n.box(-e/2+.18+f*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(a||i===0)for(const f of[-1,1])ao(n,f*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function uh(n,e,t,s,o,i){const a=e*.5,r=t*.5;for(const c of[-1,1]){const l=(h,d)=>{const p=(1-Math.abs(h))*d;return y(c*a*(1-i*p*p),s+o*(.36*p+.61*p*p)+.01,h*r)};n.patch("dark",16311238,12,3,(h,d,p)=>p.copy(l(h*1.999-.999,d)),t,o,void 0,c===1);for(const h of[-1,1]){const d=Array.from({length:8},(p,f)=>l(h*(1-f/7),1));n.tube(d,.111,"wood",15584679,6)}n.box(a*c,s+.1,0,.21,.24,t+.24,"timber")}}function Td(n,e,t){const{x:s,z:o,w:i,d:a,y:r,rot:c,type:l}=e,h=n.frame(s,r,o,c),d=Math.hypot(s,o)<21,p=l===1,f=a*.5+.77;h.box(0,-.81,.31,i+.52,2.14,a+1.63,"wall",14341578),h.box(0,.31,.31,i+.62,.16,a+1.74,"slab");for(let v=0;v<2;v++)h.box(0,.07+v*.133,f+1.13-v*.34,2.51,.18,.66,"granite",12631745);if(dc(h,i,a,.39,l,0,d),p){const v=h.frame(0,0,.18);en(v,i+1.61,a+2.75,3.13,.91,0,.13),h.box(0,3.64,0,i-.04,1.1,a-.04,"board"),dc(h.frame(0,0,.09),i-.37,a-.25,4.1,l,1,!1)}const u=p?6.8:3.13,b=1.7+.25*l+a*.044,m=h.frame(0,0,.29);uh(m,i-.068,a+.43,u-.012,b+.15,.18),en(m,i+1.75,a+2.89,u+.01,b,d?1:0,p?.23:.115);const g=t%2===0?1:-1;t%3===1?_a(h,g*i*.32,.39,f-.27,6):(no(h,g*i*.31,.39,f-.16,.31,.63),to(h,g*i*.39,.39,f-.27,.94,!0)),to(h,-g*i*.33,.39,f-.18,.88,t%3===0),t%2===0&&Uo(h,-g*i*.24,.39,f-.32,.5,.45,.47),l===1&&(h.box(-i*.24,u+1.47,-.6,.72,3,.72,"brick"),h.box(-i*.24,u+2.94,-.6,.86,.18,.86,"slab"))}function Fd(n,e,t){const s=n.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,a=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-a+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,h*a,o+.74,.28,.32,"timber");for(const d of[-o/2,-1.68,1.68,o/2])s.cyl(d,1.7,a*h,.138,3.18,"timber",15913143),s.cyl(d,.26,a*h,.226,.39,"slab",oh,8,.199),S1(s,d,3.1,a*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,i+.8,"dark");uh(s,o,i,3.16,2.4,.18),en(s,o+2.12,i+2.26,3.23,2.32,1,.14),Md(s,t),jd(s,t);const r=se(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.307,.997,0),y(-.71,1.058,0),.095,.021,"steel",6841960,16),c.box(.06,1.1017,0,.742,.0195,.311,"glint",8223352);for(const h of[-1,1]){c.box(.06,1.097,h*.154,.74,.013,.013,"metal",6841957,N(P/4));for(const d of[-.26,.374])c.cyl(d,1.111,h*.118,.013,.001,"metal",4538169,12),c.cyl(d,1.111,h*.118,.008,.0016,"steel",6578007,6)}vd(c),no(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])l.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)ah(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),Uo(l,.86,.119,0),_a(s,-3.65,.13,2.35,6),_a(s,-4.64,.13,2.43,4),no(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=G*h/7;s.rod(y(-2.55+.1*k(d),.3,3.7+.1*T(d)),y(-2.55+.48*k(d),1.29+r()*.52,3.7+.48*T(d)),.023,.016,"metal",ut,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),ao(s,-1.31,2.61,3.28,.72),ao(s,1.28,2.61,3.28,.72)}function mh(n,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const a=i*e*.5;n.box(a,.13,0,.623,.43,.788,"granite"),n.box(a,.48,0,.56,.344,.646,"wall"),n.box(a,.721,0,.62,.14,.72,"granite"),n.cyl(a,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const r of[.87,1.13,t-.56])n.cyl(a,r,0,.186,.085,"metal",ut);S1(n,a,t,0,i),n.rod(y(a,t-1,0),y(a-i*.69,t-.28,0),.08,.079,"wood"),s||ao(n,a-i*.43,t-.99,.3,.91,!0)}if(n.box(0,t-.29,0,e+1.05,.23,.355,"wood"),n.box(0,t+.036,0,e+1.37,.22,.37,"timber"),n.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Ne),!s){n.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])n.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",Ne);for(const i of[-1,1])n.box(i*e*.277,t-.355,.247,.254,.254,.06,"bronze",Ne,N(0,0,.785))}en(n,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function Ad(n,e,t){const s=new ot;for(const[o,i]of Ps.entries())if(i.type===3){Fd(s,i,n);const a=s.frame(i.x,i.y,i.z,i.rot),r=(c,l,h,d,p)=>{const f=a.point(c,0,l);t.box(f.x,f.z,i.y-.15,h,d,p+.15,i.rot)};r(0,-1.84,i.w,2.4,3.23),r(3.34,.44,3.06,4.22,3),r(-3.23,1.22,4.04,4.82,1.87),r(-.38,2.17,1.04,1.68,.75),r(.373,.94,1.814,.852,1.68),r(2.47,4,.78,.72,1.12),r(4.18,4.03,1,.95,.73),r(-2.55,3.7,.91,.91,1.5);for(const c of[-i.w/2,-1.68,1.68,i.w/2])r(c,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{Td(s,i,o);const a=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(a.x,a.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(n,e,"石井村")}const so=12499372,Ea=10198164;function Pd(n){n.box(0,.013,0,.48,.249,.48,"slab",so),n.box(0,.195,0,.413,.13,.413,"granite",10394767),n.box(0,.66,0,.328,.86,.329,"granite",13092026),n.box(0,1.053,0,.383,.112,.388,"slab",Ea),n.box(0,1.148,0,.454,.1,.46,"granite",so),n.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),n.ball(0,1.293,0,.138,.113,.138,"granite",so,9)}function Ld(n,e,t,s){const o=se(703),i=e[0].clone().lerp(e[e.length-1],.5),a=e[0].distanceTo(i),r=Ee(e[0].z-i.z,i.x-e[0].x),c=n.frame(i.x,0,i.z,r),l=f=>{const u=c.point(D(f,-a,a),0,0);return rt(u.x,u.z).y},h=(f,u,b)=>y((6.53+.63*u)*T(f),6.472+(3.88+.689*u)*k(f),b),d=23;for(let f=0;f<d;f++){const u=P*f/d+.0013,b=P*(f+1)/d-.0013,m=K(12435122,.68+o()*.37),g=t-.047+o()*.03;c.panel(h(u,0,-g),h(u,0,g),h(b,0,g),h(b,0,-g),"granite",K(m,.42));for(const v of[-1,1]){const w=g*v,z=h(u,1,w),x=h(b,1,w);c.panel(h(u,0,w),z,x,h(b,0,w),"granite",m);const M=l(z.x),S=l(x.x),q=v*(t-.19);c.panel(y(z.x,z.y-.07,q),y(x.x,x.y-.07,q),y(x.x,S-.22,q),y(z.x,M-.22,q),"brick",K(12236460,.7+o()*.2)),c.panel(z,x,y(x.x,x.y,q),y(z.x,z.y,q),"moss",10724476),o()<.58&&c.ball(z.x,z.y,w,.35,.11+.12*o(),.14,"moss",9020002,7,N(.02,.11,(u-P/2)*.52))}}for(const f of[-1,1]){c.box(f*(a+7.02)/2,7.41,0,a-7.02,3.99,2*t-.27,"wall",10264214),c.box(f*(a+.82),7.69,0,1.77,3.31,t*2-.23,"brick",Ea);for(const u of[-1,1])c.box(f*7.56,7.14,u*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(f*7.5,7.89,u*(t-.184),1.56,.21,.61,"slab",so)}const p=34;for(let f=0;f<p;f++){const u=((f+.5)/p-.5)*2*a,b=l(u),m=2*a/p,g=c.point(u,b,0);s.tread(g.x,g.z,b+.009,m,t*2-.07,r);const v=.39+o()*.24,w=t*2-.069;c.box(u,b-.249,0,m+.004,.21,w-.14,"brick",Ea);for(const z of[-1,1]){const x=w*(z<0?v:1-v)-.012;c.box(u,b-.112,z*(w-x)*.5,m-.008,.242,x,"slab",K(13289398,.82+o()*.26)),c.box(u,b+.04,z*(t-.155),m-.014,.378,.35,"granite",K(13157302,.8+o()*.28))}}for(const f of[-1,1]){const u=f*(t-.159);for(let b=0;b<=8;b++){const m=(b/4-1)*a,g=l(m);if(Pd(c.frame(m,g,u)),b>0){const v=m-a/4,w=l(v),z=(v+m)*.5,x=c.frame(z,(w+g)/2,u,N(0,0,Ee(g-w,m-v))),M=ee(m-v,g-w);x.box(0,.819,0,M,.192,.182,"granite",so),x.box(0,.906,0,M,.069,.207,"slab",14209989),x.box(0,.287,0,M,.148,.183,"granite",so);for(let S=-1;S<=1;S++)x.box(S*.49,.53,0,.117,.43,.123,"granite",Ea)}}}}function z0(n,e){const t=n[V(0,e-1)],s=n[Z(n.length-1,e+1)],o=Ee(t.z-s.z,s.x-t.x),i=n[e];return{p:i,rot:o,d:y(k(o),0,T(o)),at:(a,r=0)=>y(i.x+a*k(o),i.y+r,i.z+a*T(o))}}function ho(n,e,t,s,o=.13,i=4){for(let a=0;a<i;a++)n.ring(e,t+a*.032,s,o,o,.021,"fiber",K(12952689,.75+.22*T(a*3)),9,4)}function Cd(n,e,t,s,o){const i=s==="rope",a=s==="board",r=!i&&!a,c=se(i?655:352),l=e.length-1,h=e.slice(1).reduce((b,m,g)=>b+m.distanceTo(e[g]),0),d=Math.round(h/(r?.329:i?.298:.314)),p=(b,m)=>{const g=D(b/d)*l,v=Z(l-1,Math.floor(g));return z0(e,v).at(m).lerp(z0(e,v+1).at(m),g-v)};for(let b=0;b<d;b++){const m=i?.112:.145,g=t+c()*.119,v=t+c()*.112,w=i?.058:.009,z=[p(b+w,-g),p(b+1-w,-g),p(b+1-w,v),p(b+w,v)],x=c()*.015;z.forEach(q=>q.y+=x);const M=z.map(q=>q.clone().add(y(0,-m,0))),S=K(i?14337181:14927512,.66+.48*c());n.panel(z[3],z[0],z[1],z[2],"wood",S),n.panel(M[0],M[3],M[2],M[1],"timber",S);for(let q=0;q<4;q++){const F=(q+1)%4;n.panel(M[q],M[F],z[F],z[q],"wood",K(S,.75))}if(!i)for(const q of[-1,1]){const F=p(b+.48,q*(t-.34));n.cyl(F.x,F.y+x+.005,F.z,.024,.012,"metal",ut,6)}}const f=i?2:r?4:5,u=Array.from(new Set([...Array.from({length:Math.floor(l/f)+1},(b,m)=>m*f),l]));for(const b of[-1,1]){const m=(t-.131)*b;if(i){for(const g of[m,m*.44])n.tube(e.map((v,w)=>z0(e,w).at(g,-.179)),.092,"fiber",9532242,8);for(const g of[1.09,.52])for(let v=0;v<(g>1?3:1);v++)n.tube(e.map((w,z)=>{const x=g+1.17*(U(z/l-.5)*2)**5;return z0(e,z).at(m*1.07+.032*T(v*G/3+z*1.6),x+.032*k(v*G/3+z*1.6))}),g>1?.036:.021,"fiber",v===1?9990473:13281658,6)}else for(const g of[m,m*.49])n.tube(e.map((v,w)=>z0(e,w).at(g,-.27)),.157,"timber",12952958,8);for(let g=0;g<u.length;g++){const v=u[g],w=z0(e,v),z=n.frame(w.p.x,w.p.y,w.p.z,w.rot);if(i){const x=1.09+1.17*(U(v/l-.5)*2)**5;z.rod(y(0,-.242,m),y(0,x+.043,m*1.07),.028,.026,"fiber",12096874,7),ho(z,0,x-.04,m*1.07,.069,3),ho(z,0,-.224,m,.104,3),g%7===0&&v>3&&v<l-4&&z.frame(0,x-.116,m*1.07).patch("linen",10893344,3,8,(S,q,F)=>F.set((S-.5)*.15+.21*q,-q*.42,q*.14+.024*k(q*7)),.15,.41)}else{if(b===1&&(z.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),a&&(z.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),z.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),z.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),r&&v>0&&v<l&&(z.cyl(0,-2.21,m,.167,4.25,"wood",13020290,9),z.cyl(0,-2.255,m,.182,.53,"timber",6051912,9),z.rod(y(0,-.34,m),y(0,-2.29,-m),.077,.084,"timber",15843971,7)),z.box(0,.323,m,.177,1.798,.177,"wood",K(15980473,.86+.14*c())),z.box(0,1.211,m,.214,.085,.203,"timber",14268296),ho(z,0,.872,m,.124,5),ho(z,0,.056,m,.117,3),g){const x=z0(e,u[g-1]);for(const M of[.489,.989])n.rod(x.at(m,M),w.at(m,M),M<.5?.057:.084,M<.5?.058:.081,"wood",14859667,8)}a&&b===1&&g%10===3&&(z.cyl(0,1.73,m,.072,1.89,"wood",13151873,9),z.rod(y(0,2.56,m+.33),y(0,2.56,m-.63),.049,.054,"wood"),ao(z,0,2.026,m-.397,.74,!0))}}}if(i)for(const b of[0,l]){const m=z0(e,b),g=n.frame(m.p.x,m.p.y,m.p.z,m.rot);mh(g.frame(0,-.088,0,P/2),t*2+.07,3.86,!0);for(const v of[-1,1]){const w=v*(t+.036);ho(g,0,1.932,w,.179,9);const z=m.at(w);o.disk(z.x,z.z,.25,z.y-.35,4);const x=b?1:-1;g.cyl(x*1.9,.52,w*1.72,.157,1.48,"wood",14730904,8),ho(g,x*1.9,1,w*1.72,.164),g.rod(y(0,2.14,w),y(x*1.9,1.06,w*1.72),.049,.055,"fiber",12098415)}}}function Rd(n,e){const t=se(990);for(const s of Ho){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=ns(s,s.name==="north"?.54:.486);for(let i=1;i<o.length-1;i++){const a=o[i],{x:r,z:c}=a;if(ee(r,c)<17.6||rt(r,c,.55))continue;const l=(o[i+1].y-o[i-1].y)*.5;if(U(l)<.065&&ze(r*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&r<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const h=pe(r,c),d=z0(o,i).rot,p=n.get(r,c).frame(r,h,c,d),f=s.width*(.83+t()*.085),u=(a.distanceTo(o[i-1])+a.distanceTo(o[i+1]))*.5,b=t()>.58?1:t()*.97-.49;for(const[m,g]of[[-1,b],[b,1]]){if(m===g)continue;const v=K(13618878,.72+.35*t()),w=f*(g-m),z=f*(g+m)*.5,x=.297+t()*.06,M=p.point(0,-.115+x*.5,z);p.box(0,-.115,z,u+.056,x,w-.013,"slab",v,N(t()*.01,0,l*.052)),e.tread(M.x,M.z,M.y,u+.056,w,d)}if(i%3===0&&s.name==="north")for(const m of[-1,1])p.box(0,.027,m*(f+.12),u*2.68,.31,.292,"granite",K(11316898,.69+t()*.34),N(.04,0,Ee(l,u)))}}}function Dd(n,e,t){const s=new ot;for(const{name:a,path:r,w:c}of y1){a==="stone"?Ld(s,r,c,t):Cd(s,r,c,a,t);for(const l of[-1,1]){const h=l*(c-.138);for(let d=0;d<r.length-1;d++)t.wall(z0(r,d).at(h),z0(r,d+1).at(h),.202,1.14)}s.finish(n,e,"山径 · "+a)}const o=s.frame(Ji.x,pe(Ji.x,Ji.z)-.118,Ji.z,.281);mh(o,6.19,4.86),lh(n,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const a of[-1,1]){const r=o.point(a*3.095,0,0);t.disk(r.x,r.z,.429,r.y-.48,5.45);const c=o.frame(a*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",so)}s.finish(n,e,"山门");const i=new Ll(42);Rd(i,t),i.finish(n,e,"青石阶")}function pc(n,e,t,s,o,i,a,r,c,l){const h=n.frame(e.x,e.y,e.z,N(s,t,o),5),d=.22+.11*T(c);h.patch("vines",K(r,.88+.19*k(c)),l?8:4,l?7:5,(p,f,u)=>{const b=p*2-1,m=U(b),g=Math.pow(V(.002,k(f*P)),l?.45:.65),v=l?.87+.13*T((f-.3)*P*5.92):.95+.05*T(13*f),w=b*a*g*v*(l?1.29-.66*f:.9+.27*f),z=i*(d*k(P*f)-.11*f*f+.12*m*g+.058*k(c+6.12*f)*b),x=i*(f+(l?.133:.053)*m*g*(1.41*f-.91)+.05*b*g);u.set(w,z,x)},1,1,(p,f)=>(.61+.47*f)*(.83+.27*U(2*p-1)+.34*+(p===.5)),!0),h.shape("vines").fasten(h.at,i,4)}function Ed(n,e,t,s){const o=n.frame(e.x,e.y,e.z,N(.19*T(t),t,.12*k(t))),i=.63+s*.55;o.tube([y(),y(.013*i,-.06*i,0),y(0,-.102*i,.01*i)],[.009,.01,.016],"wood",8623171,6),o.loft([[-.374,.006],[-.364,.048],[-.334,.073],[-.3,.08],[-.26,.066],[-.211,.037],[-.18,.046],[-.15,.051],[-.126,.046],[-.105,.021],[-.101,.007]].map(([a,r])=>[a*i,r*i,r*i,a*a*.17*i,.011*i]),"produce",s<.68?9938249:14520633,12,(a,r,c)=>(a.x+=.003*k(r*7),(.788+.258*T(r*5)*T(r*3))*(c<2?.84:1))),o.ball(.023*i,-.374*i,.01*i,.013,.006,.012,"dark",9269821,5)}function Bd(n,e,t,s){const o=n.frame(e.x,e.y,e.z,N(-.44,t,.3));for(let i=0;i<5;i++){const a=i*G/5;o.ball(s*.031*T(a),s*.031*k(a),.015,s*.031,s*.021,.018,"plain",i%2?16438650:15840047,5,N(0,0,a))}o.ball(0,0,.017,.018,.016,.022,"plain",13397011,6)}function Vd(n,e,t,s){const o=se(s),i=Math.floor(e/.56),a=[7244602,8425556,5668929,2639910,6717499];for(let l=0;l<i;l++){const h=-e*.5+.44+l*.55;n.box(h,.131,0,.35,.1,t-.23,"bark",8611922);for(let d=0;d<Math.floor(t/.62);d++){const p=-t/2+.43+d*.58,f=.176+o()*.141;for(let u=0;u<8;u++){const b=2.397*u+o()*.4;pc(n,y(h,.18,p),b,-.17-u*.179,o()*.34-.17,f*(1.06-.045*u),f*(.226+o()*.16),u>5?10137427:a[Math.floor(o()*5)],b+l,!1)}}}const r=n.frame(0,0,-t*.28);for(const l of[-.48,-.19,.19,.48]){r.cyl(l*e,1,0,.04,2.36,"wood",15849620,8,.031);for(let h=0;h<7;h++)r.cyl(l*e,.29*h+.224,0,.042,.015,"dark",14794113,8)}for(const l of[.83,1.43,2.03]){r.rod(y(-e*.54,l,0),y(e*.54,l,0),.034,.035,"wood");for(const h of[-.48,-.19,.19,.48]){r.ring(h*e,l+.04,0,.044,.044,.01,"fiber",13611125,8,4),r.ring(h*e,l-.04,0,.044,.044,.01,"fiber",12031852,8,4);for(const d of[-1,1])r.rod(y(h*e-.05,l+.054*d,.034),y(h*e+.05,l-.055*d,.034),.01,.011,"fiber",12098152,5)}}const c=Math.max(6,Math.round(e/.417));for(let l=0;l<c;l++){const h=e*((l+.5+o()*.28)/c-.5),d=[],p=o()>.5?1:-1,f=G*o();for(let m=0;m<20;m++){const g=Z(1,m/15),v=R(.184,2.092,g)+.052*k(m*1.13+f),w=h+.121*k(f+m*.46)+.036*T(m*1.496)+p*.079*V(m-15,0),z=.049*k(f+m*.83)+.035,x=y(w,v,z);if(d.push(x),m<3||m>5&&m<13&&o()<.36)continue;const M=o()>.38?1:-1,S=m*2.395+f,q=x.clone().add(y(.128*T(S),.03+o()*.074,M*(.07+.074*o())));r.tube([x,q],[.007,.0039],"plain",7504949,4);const F=.145+o()*.183;if(pc(r,q,(M>0?0:P)+.83*T(S),o()*.76+.34,.56*k(S),F,F*(.43+o()*.24),a[Math.floor(o()*a.length)],S,!0),o()<.142&&Bd(r,q,S,.54+o()*.46),m===6||m===15){const A=[];for(let L=0;L<17;L++){const C=G*L/7,B=.024-L*83e-5;A.push(x.clone().add(y(p*L*.011,.11*L/16+B*k(C),B*T(C))))}r.tube(A,.0021,"plain",9935672,3)}}if(r.tube(d,d.map((m,g)=>.014-53e-5*g),"plain",6910005,5),l%3===1)continue;const u=d[9+Math.round(o()*8)],b=u.clone().add(y(.072,-.043,.136));r.tube([u,b],[.008,.011],"plain",7901489,5),Ed(r,b,l*.63,o())}}function Xo(n,e,t,s,o,i,a,r,c,l,h=.013){const d=se(l);n.shape(r);for(let p=0;p<i;p++){const f=G*(p+a)/i+.004/e,u=G*(p+a+1)/i-.004/e,b=K(c,.67+d()*.562),m=(d()-.5)*(r==="wellstone"?.041:.014),g=e+m*(r==="wellstone"?1.83:1),v=s+o+m,w=(q,F,A)=>y(k(q)*F,A+k(q*42.7+a)*.004,T(q)*F),z=q=>[[f+q/e,t+q],[f+q/e,g-q],[u-q/e,g-q],[u-q/e,t+q]],x=[z(.003),z(.003),z(h)],M=[s,v-h,v];for(let q=0;q<4;q++){const F=(q+1)%4;for(let A=0;A<2;A++){const L=(C,B)=>w(x[B][C][0],x[B][C][1],M[B]);n.panel(L(q,A),L(F,A),L(F,A+1),L(q,A+1),r,b,void 0,void 0,A===0?.82:.96)}}const S=x[2].map(([q,F])=>w(q,F,v));n.panel(S[0],S[1],S[2],S[3],r,b)}}function Gd(n){const e=n.frame(0,12,0),t=[12039848,11249305,12106156,11250085];for(let o=0;o<6;o++)Xo(e,1.5-(o-2)*.035,1.081,-.83+o*.28,.284,14+o%3,.61*(o%2),"wellstone",t[o%4],180+o,.026);Xo(e,1.55,1.035,.839,.208,17,.25,"wellstone",13158330,91,.029),Xo(e,1.596,1.48,-.018,.148,17,.25,"wellstone",11316377,32,.021),e.cyl(0,.075,0,1.338,1.7,"brick",6379853,28,1.31,!1),e.cyl(0,-2.15,0,1.163,2.66,"brick",4607043,32,1.111,!1),e.cyl(0,-2.78,0,1.14,.03,"metal",869969,32);for(const o of[-1,1]){const i=1.32*o;e.box(i,1.698,0,.154,2.07,.171,"wood",10056792),e.box(i,1.68,0,.177,2.022,.152,"wood",11834992),e.box(i,1.073,0,.215,.194,.211,"metal",ut),e.box(i,2.61,0,.202,.059,.21,"metal",ut);for(let a=0;a<6;a++)e.ring(i,2.185+a*.03,0,.137,.127,.016,"fiber",12822131,10,4);e.rod(y(i,2.068,0),y(i,.978,-.611),.062,.079,"wood",12690812,7),e.rod(y(i,2.068,0),y(i,.978,.611),.062,.079,"wood",13413758,7),e.rod(y(i*.95,2.46,0),y(i*1.1,2.46,0),.129,.127,"metal",ut,11)}e.rod(y(-1.65,2.46,0),y(1.74,2.46,0),.089,.089,"timber",14797219,14),e.rod(y(-.53,2.46,0),y(.53,2.46,0),.16,.16,"wood",10978921,16),e.box(1.69,2.666,0,.105,.63,.103,"timber",15255688,N(-.28,0,0)),e.rod(y(1.69,2.94,-.056),y(2.005,2.94,-.056),.052,.061,"wood");for(let o=0;o<=15;o++)e.frame(-.451+.059*o,2.46,0,N(0,0,P*.5)).ring(0,0,0,.166,.166,.035,"fiber",K(14464122,.83+.145*k(o*4)),18,6);x1(e,y(.084,2.466,.168),y(.084,1.418,.168),.019,12),e.frame(.084,1.374,.168,N(P*.5,.17,0)).ring(0,0,0,.03,.061,.013,"fiber",11704418,16);const s=se(63);for(let o=0;o<53;o++){const i=G*s(),a=T(i)*1.491,r=k(i)*1.491;(s()<.51||r<.1)&&e.ball(a,.09+s()*.11,r,.05+s()*.094,.02+s()*.1,.081,"moss",11385969,7)}for(let o=0;o<7;o++)Xo(e,2.14+o*.58,1.56+o*.58,-.036,.088-o*.0047,22+5*o,o%2*.5,"flagstone",o===5?12039852:13288885,o*47,.012);Xo(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let o=0;o<144;o++){const i=G*s(),a=1.51+s()**1.71*.33,r=T(i)*a,c=k(i)*a,l=.023+s()**2*.105;e.ball(r,.039+s()*.046,c,l,l*(.28+s()*.34),l*.78,"moss",K(12632965,.52+s()*.7),5)}}function fc(n,e,t,s,o,i,a,r){const c=n.frame(e,i,t,a),l=se(uc(e,t));r.box(e,t,i-.18,s,o,.93,a,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let h=0;h<4;h++){const d=c.frame(0,0,0,h*P/2),p=h%2===0?s:o,f=h%2===0?o:s;d.box(0,.13,f/2,p+.12,.23,.131,"wood",14003840);for(const b of[.41,.66])d.rod(y(-p*.53,b,f*.5),y(p*.53,b+.022,f*.5),.027,.031,"wood");const u=Math.ceil(p/.6);for(let b=0;b<=u;b++){const m=(b/u-.5)*p;d.cyl(m,.42,f*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const g of[.42,.67])d.cyl(m,g,f*.5,.059,.06,"fiber",14463355,6)}}Vd(c,s,o,uc(e,t))}function uc(n,e){return Math.floor(n*1241+e*291)}function Hd(n,e,t,s,o){const i=n.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const h of[-1,1])for(const d of[-1,1])i.box(h*1.24,.49,d*.419,.12,.96,.12,"timber"),d<0&&i.cyl(h*1.31,1.15,d*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber");const a=(h,d,p)=>{const f=.049*(1-(h*2-1)**2);return p.set((h-.5)*3.13,2.344-d*.302+.014*T(h*26)-f-.069*k(d*P),-.71+d*1.51)},r=i.frame(0,0,0,0,5);for(const h of[-1,1]){const d=y(1.411*h,2.047,.8),p=y(h*1.31,2.28,-.5);i.rod(p,d,.039,.034,"wood",14663818,8),i.rod(y(h*1.31,1.482,-.5),y(h*1.372,2.11,.294),.024,.03,"wood",14333569,7),i.cyl(h*1.31,2.264,-.5,.073,.11,"fiber",13144665),i.rod(d,y(h*1.527,2.013,.8),.041,.044,"dark",15515266,8),x1(i,y(h*1.35,1.966,.78),y(h*1.313,1.251,-.492),.007,5)}i.rod(y(-1.53,1.992,.779),y(1.53,1.992,.779),.03,.03,"wood",11903082,9);const c=10644290;i.patch("linen",c,27,11,a,3.13,1.58,(h,d)=>.721+.092*T(h*23)+.193*d);for(let h=0;h<11;h++){const d=r.frame(0,0,0),p=h/11,f=h===0||h===10;d.patch("awning",f?5456685:K(c,.75+.165*T(h)),10,8,(u,b,m)=>{a(p+u/11,1,m),m.y-=b*(.121+.05*k(P*u)+.012*T(h*7.35)),m.z+=b*(.036*k(2.71*u+h*2.47)+.033)},.282,.184,(u,b)=>b===.75?1.91:b===.875?.53:.83+.18*b),d.shape("awning").drape(11,.176)}const l=se(14523);for(const h of[-1.33,1.28]){const d=y(h,1.987,.292),p=.45+.08*l();i.rod(d,d.clone().add(y(0,-p,0)),.005,.006,"fiber");for(let f=0;f<18;f++){const u=f*2.39,b=p*f/18,m=.84+l()*.43,g=d.clone().add(y(.04*T(u),-b,.04*k(u)));i.rod(d.clone().add(y(0,-b+.037,0)),g,.006,.005,"wood",9996354,4,!1);const v=K(l()<.77?11874844:8270357,.713+.43*l()),w=[g,g.clone().add(y(.03*T(u),-.037*m,.03*k(u))),g.clone().add(y(.051*T(u),-.084*m,.054*k(u))),g.clone().add(y(.047*T(u),-.14*m,.049*k(u)))];i.tube(w,[.009,.02,.014,.0022],"produce",v,6)}}Da(i,-.9,.98,.11,.36,.16,10364434),Da(i,.01,.98,.08,.36,.14,15840574),Da(i,.913,.98,.1,.36,.24,7310134),Uo(i,-.73,0,.1),to(i,.47,0,.091,1.24,!0),no(i,1.76,0,.14,.36,.86)}function Ud(n,e,t){const s=new ot;Gd(s),t.finish=(f,u)=>{const b=ee(f,u);return b>=1.56&&b<6.2?12.052-Math.floor((b-1.56)/.58)*.0047:b>6.42&&b<6.79?12.036:t.support(f,u)},t.disk(0,0,1.56,11.68,1.41,!1);for(const f of[-1,1])t.disk(f*1.32,0,.122,12,2.6,!1);fc(s,-9.5,2.36,4.11,2.82,12,-.34,t),fc(s,12.67,5.55,3.45,2.48,12,.31,t),Hd(s,-7.66,-6.41,.17,t),An(s,-11.17,-3.25,12,2.91,1.93,1.27),An(s,20.26,-.12,11.92,2.88,1.95,-.32),An(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);_a(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),Uo(s,14.04,12,-4.71,.87,.55,.72),to(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);no(i,0,0,0,.47,.83),no(i,.22,0,.77,.35,.64),Da(i,0,.846,0,.39,.159,15649925);const a=s.frame(-4.23,12,9.19,-.29);a.box(0,.537,0,1.09,.15,1.49,"board");for(const f of[-1,1]){const u=a.frame(f*.666,.5,0,N(0,0,P*.5));u.cyl(0,0,0,.112,.281,"wood",14925966),u.ring(0,0,0,.484,.484,.049,"wood",13150337),u.ring(0,0,0,.524,.524,.021,"metal",ut);for(let b=0;b<6;b++){const m=b*P/6,g=k(m)*.47,v=T(m)*.47;u.rod(y(-g,0,-v),y(g,0,v),.017,.016,"wood")}a.rod(y(.379*f,.5,-.667),y(.44*f,.22,2.23),.046,.04,"wood"),a.box(f*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),a.box(0,.757,-.692,1.08,.39,.072,"wood"),a.box(0,.737,.692,1.08,.32,.072,"wood"),to(a,-.21,.61,-.284,.9,!0),to(a,.23,.61,-.231,.798,!0);const r=s.frame(7.21,12,4.64,1.11);for(const f of[-1,1])r.box(.92*f,.27,0,.22,.56,.56,"slab");r.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[f,u,b]of c){const m=pe(f,u);if(t.blocked(f,u,m+.2,.33,2.8)||ee(f,u)>12&&Te(f,u)>.27)continue;const g=s.frame(f,m,u,b);g.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),g.box(0,1.42,0,.146,2.81,.156,"timber",14269843),g.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),g.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),g.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let v=0;v<4;v++)g.ring(0,2.47+v*.031,0,.102,.099,.016,"fiber",13478512,7,4);ao(g,.565,2.096,0,.806,ee(f,u)>27),t.disk(f,u,.168,m-.12,2.96)}const l=se(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function p(f,u){const b=K(d[Math.floor(l()*d.length)],.67+l()*.59),m=f.shape("plain"),g=f.push(m,0,.004,0,.5,.5,b,.75);for(let v=0;v<=20;v++){const w=v===20?0:v,z=w<19?(w-9)*.243:P,x=u*(w===19?.17:w%4===1?1-U(w-9)*.04:w%2===0?.64-U(w-9)*.032:.256),M=k(z)*x,S=T(z)*x,q=f.push(m,M,.003+U(M)*.13+S*.051,S,M/u,S/u,b,v%2===0?.72:1.16);v&&m.idx.push(g,q-1,q)}}for(let f=0;f<101;f++){const u=G*l(),b=1.074+.429*l();k(u)<-.53&&l()>.32||p(h.frame(T(u)*b,13.064+l()*.008,k(u)*b,l()*G),.038+.054*l())}s.finish(n,e,"古井 · 村心广场")}const mc=[16449515,15988713,15268588,14938054,15924692],Yr=(n,e)=>n<-35&&e>-14&&n>-123&&e<79,$r=(n,e)=>n>28&&e<23&&n<132&&e>-70,bh=(n,e)=>n>23&&n<88&&e>19&&e<86;class gh extends H0{directions=[];kinds=[];branch(e,t,s,o,i,a,r,c=0,l=.72){const h=y().crossVectors(t,Math.abs(t.y)>.92?y(0,0,1):y(0,1,0)).normalize();h.applyAxisAngle(t,s);const d=h.clone().cross(t).normalize();d.y<0&&d.negate();const p=this.start,f=c?2:1;for(let u=0;u<=f;u++)for(let b=0;b<=f;b++){const m=b/f,g=u/f,v=m-.5,w=e.clone().addScaledVector(h,v*o).addScaledVector(t,g*i);w.y-=g*g*.23*i+v*v*.25*o;const z=R(l,1.16,g);this.vertex(w.x,w.y,w.z,m,g,r,z);const x=d.clone().addScaledVector(h,v*.69).addScaledVector(t,.18+g*.32);if(x.y+=.76,x.normalize(),this.directions.push(x.x,x.y,x.z),this.kinds.push(a,g*(.13+.045*i)),b&&u){const M=p+u*(f+1)+b;this.quad(M-f-2,M-f-1,M,M-1)}}}geometry(){const e=super.geometry();return e.setAttribute("normal",Ze(this.directions,3)),e.setAttribute("kind",Ze(this.kinds,2)),e}}function Od(n,e,t=0){const s=se(e),o=(S,q)=>R(S,q,s()),i=new ot,a=new gh,r=new ot,c=n==="pine",l=n==="cherry",h=l||n==="maple",d=c?2:l?5:h?4:s()>.5?0:1,p=c?"pine":"bark",f=c?15202014:h?16777215:mc[we(s()*mc.length)],u=K(f,c?.89:l?1.13:h?.91:.86),b=h?13022887:15391683,m=(S,q,F)=>i.tube(S,q,p,b,F),g=o(.45,1.75)*(h?1.32:1),v=o(-.85,.85),w=[y(0,-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+g*.4,2.9,.02),y(g*.15,4.36,v*.4),y(g*.93,5.34,v*.75),y(g,6.4,v),y(g*.74,7.3,v*1.3)],z=[.7,.59,.39,.34,.305,.249,.168,.094,.022].map(S=>S*(h?1.45:c?.77:1));if(m(w,z,t?13:7),r.tube([w[0],w[2],w[4],w[6],w[8]],z.filter((S,q)=>!(q%2)),p,b,5),t)for(let S=0;S<9;S++){const q=S*G/9,F=T(q),A=k(q);m([y(F*.18,1.3,A*.18),y(F*.35,.57,A*.35),y(F*.89,.18,A*.89),y(F*1.74,-.03,A*1.74),y(F*2.2,-.15,A*2.2)],[.18,.25,.23,.12,.009],8)}const x=t?12:c?7:6;function M(S,q,F,A){const L=A?12:c?5:6;for(let C=0;C<L;C++){const B=q+C*2.4+o(-.32,.32),E=c?o(.06,.74):o(.02,1.14),O=y(T(B),E,k(B)).normalize(),I=S.clone().addScaledVector(O,-F*o(.04,.38));I.y+=o(-.16,.21)*F,a.branch(I,O,o(-1.38,1.38),F*o(1.02,1.56),F*o(.89,1.42),d,K(u,o(.69,1.13)),A?1:0)}}for(let S=0;S<x;S++){const q=S/(x-1),F=2.77+q*4.37+o(-.18,.18),A=w.findIndex(_=>_.y>F),L=w[A-1].clone().lerp(w[A],D((F-w[A-1].y)/(w[A].y-w[A-1].y))),C=S*2.41+o(-.45,.45),B=T(C),E=k(C),O=o(.5,1.3)*(c?.67:1.44),I=o(2.6,3.99)*(1-q*.55)*(h?1.38:1),Q=L.clone().add(y(B*I*.37,.23*O+o(-.21,.13),E*I*.37)),$=L.clone().add(y(B*I*.74-E*.27,O*.42,E*I*.74+B*.27)),H=L.clone().add(y(B*I,O,E*I)),W=z[A-1]*(t?.47:.54);r.tube([L,$,H],[W,W*.51,.018],p,b,3),m([L,Q,$,H],[W,W*.67,W*.42,.013],t?8:4);const X=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);M(H,C,X,!!t);for(const _ of[-1,1]){const re=_===-1?Q:$,ie=C+_*o(.72,1.3),J=re.clone().add(y(T(ie)*I*.43,o(.35,1.02),k(ie)*I*.43));if((t||_===-1)&&(m([re,re.clone().lerp(J,.57).add(y(.02,-.12,0)),J],[W*.59,W*.31,.011],t?6:4),M(J,ie,X*.82,!!t)),t){const de=$.clone().lerp(H,.69).add(y(T(ie)*1.17,.42,k(ie)*1.17));m([$,$.clone().lerp(de,.51),de],[.048,.028,.005],4),M(de,ie,X*.61,!1)}}}return M(w[8],0,1.87,!!t),{low:r.shape(p).geometry(),stem:i.shape(p).geometry(),leaf:a.geometry(),bark:p}}function Wd(n){const e=se(n),t=new ot,s=new gh,o=new ot;for(let i=0;i<8;i++){const a=G*i/8,r=i?T(a)*(.22+e()):0,c=i?k(a)*(.22+e()):0,l=10.7+e()*5.6,h=.047+e()*.042,d=t.frame(r,-.75,c,N(k(a)*e()*.19,0,-T(a)*e()*.16)),p=K(e()>.39?8885073:5859128,.74+e()*.45),f=[],u=Math.ceil(l/.81);for(let b=0;b<=u;b++){const m=h*(1-.58*b/u),g=(b+.064*k(b*2.13+a))*l/u;f.push([g,m*1.13],[g+.026,m])}o.frame(r,-.75,c,d.q).loft([[0,h],[l,h*.46]],"plain",p,4),d.loft(f,"plain",p,6,(b,m,g)=>(g%2?.823:1.57)*(.77+.32*b.y/l+.18*T(m*2+a)));for(let b=0;b<9;b++){const m=d.point(0,l*(.364+.59*b/9),0),g=b*2.4+a,v=y(T(g),.37+e()*.72,k(g)).normalize();s.branch(m,v,e()*2-1,1.62+e()*.6,1.72+e()*.98,3,K(13828057,.34+e()*.25))}}return{low:o.shape("plain").geometry(),stem:t.shape("plain").geometry(),leaf:s.geometry(),bark:"plain"}}function Nd(n,e,t,s){let o=se(6445);const i=new Map,a=new Map;function r(m,g,v,w,z,x=0,M=!0){const S=m+(x?"*":String(we(o()*3)));i.has(S)||i.set(S,m==="cane"?Wd(158+i.size):Od(m,we(o()*45353),x));const q=S;if(a.has(q)||a.set(q,[]),a.get(q).push({x:g,y:v,z:w,scale:z,angle:o()*G,tint:K(16777215,.78+o()*.41)}),M){const F=z*(m==="cane"?.6:m==="pine"?.35:m==="maple"||m==="cherry"?.68:.47);t.disk(g,w,F,v-.75,z*4.65,!0)}}r("maple",Ro.x,12,Ro.z,1.12,1),r("cherry",xo.x,pe(xo.x,xo.z)+1.66,xo.z,1.16,1);for(const[m,g,v]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])r("cherry",m,pe(m,g),g,v,1);for(const[m,g,v]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])Te(m,g)<.3&&r("pine",m,pe(m,g),g,v,1);for(const[m,g,v]of s.outcrops)o()<.27&&r("pine",m,g-.23,v,.41+o()*.51,0,!1);const c=(m,g,v)=>Te(m,g)>.03||Te(m+v,g)+Te(m-v,g)+Te(m,g-v)+Te(m,g+v)>.16||!!rt(m,g,1.85);for(let m=0;m<2700;m++){o=se(32644+m*29587);const g=o()*315-157,v=o()*290-178,w=pe(g,v),z=bh(g,v),x=$r(g,v);if(ee(g,v)<32||U(g)<13&&v>-94||Yr(g,v)||w<Xe(g,v)+.17||f0(g,v)>1.65||z||c(g,v,1.3)||!x&&(o()>.67||bt(g*.06,v*.06)<-.21)||U(g)<10&&v>=37&&v<100||U(g+56)<15&&v>-62&&v<-23||g>-92&&g<-73&&v>-85&&v<-62||g<-27&&g>-40&&v>23&&v<34||g>75&&g<137&&v<-112&&v>-133||t.blocked(g,v,w,1.12)||ee(g-35,v-10)<5.3||ee(g+95,v+89)<6||ee(g+48,v+25)<5.5)continue;const M=o()<.028?"maple":o()<(x?.83:.27)?"oak":"pine";r(M,g,w-.16,v,(x?.85:.46)+o()*.82,0)}for(let m=0;m<710;m++){o=se(23531+m*29401);const g=24+o()*63,v=17+o()*68;bt(g*.041,v*.041)<-.34||c(g,v,1.6)||pe(g,v)<Xe(g,v)+.2||f0(g,v)>1.3||(g-51)**2+(v-60)**2<19||ee(g-43.25,v-50.25)<6.46||t.blocked(g,v,pe(g,v),.55)||r("cane",g,pe(g,v),v,.68+.51*o())}o=se(85743);for(const[m,g,v]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const w=pe(m,g);Te(m,g)>.13||rt(m,g,.5)||t.blocked(m,g,w,.55)||w<Xe(m,g)||r(g<-31||g>8&&m<-30||m<-17&&g>71?"cherry":"oak",m,w-.13,g,v,1)}r("maple",74.18,pe(74.18,-71.32)-.34,-71.32,.89,1,!1),r("pine",129.7,pe(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[m,g,v,w]of s.tips)r("pine",m,g-.21,v,w/7,0,!1);for(const[m,g,v,w]of s.ledges)r(o()<.74?"pine":"oak",m,g,v,w/7.6,0,!1);const l=n.leaves(),h=Array.from(a,([m,g])=>{const{stem:v,leaf:w,low:z,bark:x}=i.get(m);function M(L,C=!1){const B=new co(L,C?l:Al(n,x),g.length);return B.instanceMatrix.setUsage(G0),B.setColorAt(0,new r0),B.instanceColor.setUsage(G0),B.frustumCulled=!1,B.name=m,Pl(B,C?2:1),e.add(B),B}const S=M(v),q=M(z),F=M(w,!0),A=g.map(({x:L,y:C,z:B,scale:E,angle:O,tint:I})=>({x:L,y:C+E*(m.startsWith("cane")?7:4.3),z:B,scale:E,tint:I,transform:new Yt().compose(y(L,C,B),N(0,O,0),y(E,E,E))}));if(!m.startsWith("cane"))for(const L of A)L.scale>.47&&t.sight.add(z,L.transform);return{trees:A,near:S,far:q,crown:F}}),d=y(0,1e6),p=y(),f=y();let u=-1;const b=(m,g)=>{m.count=g,m.visible=g>0,g&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,g*16),m.instanceMatrix.needsUpdate=!0,m.instanceColor.clearUpdateRanges(),m.instanceColor.addUpdateRange(0,g*3),m.instanceColor.needsUpdate=!0)};return(m,g=!1)=>{n.cam.getWorldDirection(f);const v=n.quality;if(!g&&v===u&&d.distanceToSquared(m)<.81&&f.dot(p)>.995)return;u=g?-1:v,d.copy(m),p.copy(f);const w=[21,31,48,79][v],z=T(.29+Math.atan(Math.tan(n.cam.fov*P/360)*ee(1,n.cam.aspect)/n.cam.zoom));for(const{trees:x,near:M,far:S,crown:q}of h){let F=0,A=0,L=0;for(const C of x){const B=C.x-m.x,E=C.y-m.y,O=C.z-m.z,I=B*B+E*E+O*O;if(!g&&I>2601&&B*f.x+E*f.y+O*f.z<Math.sqrt(I)*z-17-C.scale*9)continue;const Q=g||I<(w*(.46+.61*C.scale))**2,$=Q?M:S,H=Q?F++:A++;$.setMatrixAt(H,C.transform),$.setColorAt(H,C.tint),q.setMatrixAt(L,C.transform),q.setColorAt(L++,C.tint)}b(M,F),b(S,A),b(q,L)}}}const Qd=()=>{const n=new H0;for(let s=0;s<2;s++){const o=s*P*.5,i=T(o),a=k(o),r=n.start;for(const[c,l]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])n.vertex(i*c+a*.11*l,l,a*c-i*.11*l,c+.5,l,16777215,.4+.66*l);n.quad(r,r+1,r+2,r+3)}const e=n.geometry(),t=e.getAttribute("normal");for(let s=0;s<t.count;s++)t.setXYZ(s,t.getX(s)*.32,1,t.getZ(s)*.32);return e};function Id(n,e){const t=se(403),s=new Map;function o(l,h,d,p,f,u,b){const m=T(.34),g=k(.34),v=l+9.5,w=d-2.36,z=l-12.67,x=d-5.55,M=t()*G;if(U(v*m+w*g)<2.087&&U(w*m-v*g)<1.46||U(z*.95233-x*.30506)<1.78&&U(x*.95233+z*.30506)<1.27)return;const S=we(l/22)+":"+we(d/22);s.has(S)||s.set(S,[]),s.get(S).push([l,h,d,p,f,u,M,b])}for(let l=0;l<135e3;l++){const h=-146+t()*292,d=-160+t()*258,p=pe(h,d);if(ee(h,d)<11.5||Te(h,d)>.46||a0(V0,h,d)>.6||Xe(h,d)>p+.035||f0(h,d)>1.25)continue;const f=bt(h*.24,d*.24);if(f<-.23&&t()<.69)continue;const u=.21+t()*.29+f*.16,m=(p<Xe(h,d)+2||$r(h,d))&&t()<.41,g=m?6:t()<.09?8+we(t()*4):7;o(h,p-.048,d,g,u*(1.27+t()*.67),u*(m?1.21:1),m?.46:.49+t()*.39)}for(let l=0;l<46200;l++){const h=-126+t()*91,d=-15+t()*96,p=pe(h,d);if(((h+80)/47)**2+((d-36)/47)**2>1+.51*ze(h*.1,d*.1)||Te(h,d)>.47||p<Xe(h,d)+.3||f0(h,d)>1.05)continue;const u=k(h*.136+d*.33+bt(h*.06,d*.066)*2.9)+ze(h*.36,d*.3)*.38+t()*.23;let b=u<-.63?9:u<-.12?8:u<.19?10:u<.6?11:8;const m=bt(h*.19,d*.19);t()<.24+.37*m||m<-.28?b=7:t()<.18&&(b=8+we(t()*4));const g=.19+t()*.38+.12*m;o(h,p-.042,d,b,g*1.32,g*(b===9?1.31:1),.64+.49*t())}for(let l=0;l<8100;l++){const h=-31+t()*62,d=-28+t()*58,p=pe(h,d);if(ee(h,d)<11.4||Te(h,d)>.35||a0(V0,h,d)>.7||p<Xe(h,d)+.22)continue;const f=.24+.45*t(),u=t()>.43?7:t()>.48?6:8+we(t()*3);o(h,p-.03,d,u,f*(u===6?1.43:1.23),f,.75+t()*.41)}function i(l,h,d,p,f,u,b=!1){const m=Math.max(4,Math.round(p));for(let g=0;g<m;g++){const v=t()*G,w=d*Math.sqrt(t()),z=l+T(v)*w,x=h+k(v)*w,M=pe(z,x),S=f0(z,x);if(S>1.32||M<Xe(z,x)+.052||rt(z,x,.39)||!b&&(Te(z,x)>.19||a0(V0,z,x)>.81))continue;const q=t(),F=q<.24?7:q<.43?6:q<.51&&f>=8?10:f,L=u*(.68+t()*.75)*(1-.6*(w/d)**2)*(F===6?.89:F===9?1.07:1);o(z,M-.04-S*.056,x,F,L*(F===6?1.73:1.32),L,(F<8?.43:.73)+t()*.38)}}for(const[l,h,d,p,f]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])i(l,h,d,22+12*d*d,p,f,ee(l,h)<17);for(let l=0;l<112;l++){const h=l*.27,d=(l%2?1:-1)*(9+t()*26),p=37+t()*10+k(h);pe(d,p)>Xe(d,p)&&i(d,p,1.34+t()*1.82,36,l%3?8:9,.57+t()*.28)}for(const l of Ps.slice(2))for(const h of[-1,1]){const d=(l.w*.5+.18)*h,p=l.d*.5+1.56,f=l.x+T(l.rot)*d+k(l.rot)*p,u=l.z-k(l.rot)*d+T(l.rot)*p;Te(f,u)<.25&&ee(f,u)>11.5&&i(f,u,.95,19,h<0?8:6,.693,!0)}for(const l of Ho){const h=ns(l,1.42);for(let d=0;d<h.length-1;d++){const p=h[d],f=h[d+1],u=Math.atan2(f.x-p.x,p.z-f.z);if(ee(p.x,p.z)<15.3||Yr(p.x,p.z))continue;const b=bh(p.x,p.z)||$r(p.x,p.z),m=l.name==="north"||l.name==="pond"||l.name==="cliff";if(t()>(b?.79:m?.72:.43))continue;const g=(l.width+1.03+t()**2*4.14)*(t()<.5?-1:1),v=p.x+T(u)*g,w=p.z+k(u)*g,z=.63+t()*1.76,x=b||t()<.33?6:t()<.67?8:t()<.66?9:10;i(v,w,z,12+10*z,x,(b?.68:.49)+t()*.45)}}for(let l=0;l<159;l++){const h=G*t(),d=1.55+t()**2*.37,p=T(h)*d,f=k(h)*d,u=.07+t()**1.6*.23;o(p,12.04,f,l%9?7:10,u*1.32,u,.66+t()*.22)}const a=n.leaves(),r=[],c=new r0;for(const[l,h]of s){const d=Qd(),p=new Float32Array(h.length*2),f=new co(d,a,h.length),u=new Yt,b=new Ve,m=y(0,1,0),g=y(),v=y();let w=80;for(let z=0;z<h.length;z++){const[x,M,S,q,F,A,L,C]=h[z];p[z*2]=q,p[z*2+1]=A*.29,u.compose(v.set(x,M,S),b.setFromAxisAngle(m,L),g.set(F,A,F)),f.setMatrixAt(z,u),c.setScalar(C),q===7&&(c.r*=.8,c.g*=.91,c.b*=.57),f.setColorAt(z,c),Yr(x,S)&&(w=168)}d.setAttribute("kind",new as(p,2)),f.computeBoundingSphere(),r.push({center:f.boundingSphere.center,m:f,far:w}),f.name="Wildflowers · "+l,e.add(f)}return l=>{const h=n.quality,d=h<1?.52:h<2?.77:1;for(const{center:p,m:f,far:u}of r){const b=p.distanceTo(l);f.visible=b<u*d,f.visible&&(f.count=Math.ceil(f.instanceMatrix.count*R(1,.16,j(30,u*d,b))*(h===0?.68:1)))}}}const Jt=12,Yd=`
attribute vec4 tuft;
attribute vec4 detail;
attribute vec2 blade;
uniform float uTime, uReach, uRain;
uniform vec3 uPlayer;
varying vec3 vPos, vShade, vNormal;
varying float vHeight;
void main(){
 float angle=detail.x;
 mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 vec2 xy=spin*position.xz;
 vec3 foot=tuft.xyz;
 float fade=1.-smoothstep(uReach*.53,uReach,distance(foot,cameraPosition));
 vec3 p=foot+vec3(xy.x,dot(xy,detail.yz),xy.y);
 vec2 d=p.xz-uPlayer.xz;
 float press=(1.-smoothstep(.04,.63,length(d)))*(1.-smoothstep(.2,1.,abs(p.y-uPlayer.y)));
 float sway=.42*sin(uTime*1.86+p.x*.69+p.z*.7)+.18*sin(uTime*4.23+p.z*2.52+.37*p.x)+.13*sin(2.2*uTime+p.x*3.68);
 float h=position.y*tuft.w*fade;
 p.y+=h*(1.-press*.77);
 p.xz+=h*blade.x*(vec2(.65,.32)*sway*(1.+.62*uRain)+press*normalize(d+.0001));
 vPos=p;
 vNormal=normalize(vec3(-detail.y,1.,-detail.z)+vec3(xy.x,0.,xy.y)*1.4);
 vHeight=blade.x;
 float color=detail.w;
 vec3 low=mix(vec3(.021,.054,.013),vec3(.096,.113,.023),color);
 vec3 tip=mix(vec3(.086,.216,.037),vec3(.36,.31,.087),color);
 vShade=mix(low,tip,blade.x)*blade.y;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,$d=kt+cs+`
varying vec3 vPos, vShade, vNormal;
varying float vHeight;
void main(){
 vec3 n=normalize(vNormal);
 float direct=shadows(vPos,n)*sunVisibility(vPos);
 vec3 sun=uDirect*direct*(.31+.59*max(0.,dot(n,uLight)));
 vec3 view=normalize(vPos-cameraPosition);
 vec3 glow=direct*uDirect*.81*pow(sat(dot(view,uLight)),3.)*vHeight;
 float snow=uSurface.y;
 vec3 tip=mix(vShade,vec3(.61,.71,.86),snow*(.42+.47*vHeight));
 vec3 c=tip*(uAmbient*(.56+.36*vHeight)+sun+glow)*(.84+.17*vHeight);
 gl_FragColor=vec4(haze(c,vPos),1.);
}`;function Kd(){const n=se(2421),e=[],t=[],s=[];for(let o=0;o<11;o++){const i=o*2.399+n()*.61,a=.018+n()*.186,r=.063+n()*.083,c=T(i),l=k(i),h=.008+n()*.013,d=.53+.52*n(),p=.58+.56*n(),f=e.length/3;for(const[u,b]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const m=a+r*u*u;e.push(c*m+l*h*b,u*d,l*m-c*h*b),t.push(u,p*(b<0?.81:1.06))}s.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}return{pos:Ze(e,3),data:Ze(t,2),index:new d1(s,1)}}function _d(n,e){const t=Kd(),s={value:25},o=new Me({uniforms:{...n.uniforms,uReach:s},vertexShader:Yd,fragmentShader:$d,side:ct}),i=new $0;e.add(i);function a(p,f){const u=se(4577+p*8192+f),b=[],m=[],g=p*Jt,v=f*Jt;let w=1/0,z=-1/0;for(let S=0;S<1680;S++){const q=g+u()*Jt,F=v+u()*Jt;if(ee(q,F)<11.29||a0(V0,q,F)>.43||Te(q,F)>.34)continue;const A=pe(q,F);if(A<Xe(q,F)-.04||rt(q,F,.18))continue;const L=pe(q+.5,F)-pe(q-.5,F),C=pe(q,F+.5)-pe(q,F-.5),B=ee(L,C);if(B>1.01||B>.65&&u()>.52)continue;const E=.5+.26*ze(q*.416,F*.416)+.31*ze(q*.19,F*.19);if(u()>.33+E||E<.15)continue;const O=(.119+.32*E)*(.41+u()*.65)*(1-j(.13,.4,Te(q,F))),I=D(.37+ze(q*.14,F*.14)*.34+.25*ze(q*.58,F*.58)+u()*.14);b.push(q,A-.024,F,O),m.push(u()*G,L,C,I),w=Math.min(w,A),z=Math.max(z,A)}if(!b.length)return null;const x=new Di;x.setAttribute("position",t.pos.clone()),x.setIndex(t.index.clone()),x.setAttribute("blade",t.data.clone()),x.setAttribute("tuft",new as(new Float32Array(b),4)),x.setAttribute("detail",new as(new Float32Array(m),4)),x.instanceCount=b.length/4,x.boundingSphere=new dn(y(g+Jt*.5,(w+z)*.5,v+Jt*.5),ee(Jt*.74,(z-w)*.5)+.72);const M=new Kt(x,o);return M.name="Meadow · "+p+","+f,i.add(M),M}const r=new Map;let c=500,l=500,h=-1,d=-1;return p=>{const f=n.quality;if(i.visible=f>0,!f||ee(c-p.x,l-p.z)<2.2&&h===f&&n.density===d)return;c=p.x,l=p.z,h=f,d=n.density;const u=s.value=[0,13,23,30][f],b=we(p.x/Jt),m=we(p.z/Jt),g=Math.ceil(u/Jt)+1,v=new Set;for(let w=b-g;w<=b+g;w++)for(let z=m-g;z<=m+g;z++){if(ee(p.x-(w+.5)*Jt,p.z-(z+.5)*Jt)>u+Jt*.76)continue;const M=w*1024+z;v.add(M),r.has(M)||r.set(M,a(w,z));const S=r.get(M);if(!S)continue;const q=S.geometry;q.instanceCount=Math.ceil(q.getAttribute("tuft").count*Math.min(1,(f===1?.47:f===2?.82:1)*d)),S.visible=!0}for(const[w,z]of r)v.has(w)||(z&&(z.visible=!1),r.size>72&&(z&&(i.remove(z),z.geometry.dispose()),r.delete(w)))}}class Xd{constructor(e){this.r=e,H3(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new r3(e,t,s.sight);this.floor=Y3(e,t);const i=e3(e,t),a=X3(e,t,s,o);rd(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),Dd(e,t,s),Ud(e,t,s),Ad(e,t,s),this.forest=Nd(e,t,s,a);const r=Id(e,t),c=_d(e,t);O3(o,s),W3(o),U3(o,s),o.finish(),e.shelter.attach(t),this.cranes=D3(e,t),this.grass=l=>{this.floor(l),this.forest(l),i(),r(l),c(l),o.update()},this.cave=ld(e,this.under,this.river),e.uniforms.uLampGrid.value=Z3(),this.switch("surface")}r;surface=new $0;under=new $0;land=new th;cave;zone="surface";stream=new $0;river=new $0;clouds=new $0;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const ia=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,55,-9],[67,57,9],[63,27,19],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,66,-9],[73,64,14],[72,46,29],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,85,9],[79,83,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(n=>new Et(n.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function M1(n,e,t=0){const s=G*(n-Math.floor(n)-.5),o=s<0?-1:1,i=U(s)/P,a=D(e)*(ia.length-1),r=Math.min(ia.length-2,Math.floor(a)),c=a-r,l=b=>{const m=ia[D(b,0,ia.length-1)].getPoint(i);return m.x*=o,m},h=l(r),d=l(r+1),p=h.clone().lerp(d,c*c*(3-2*c));p.addScaledVector(d.clone().sub(l(r-1)),.5*c*(1-c)*(1-c)),p.addScaledVector(h.sub(l(r+2)),.5*c*c*(1-c));const f=p.clone().sub(y(0,.074,.025)).normalize(),u=t+(.0024*k(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return p.addScaledVector(f,u),p.y+=.0011*k(s*29+e*4)+.0018*k(s*9-e*1.7)+.0023*T(34*s)*j(.23,0,e),p.x+=.0034*k(e*P*2.7),p}function Zd(n){const e=se(6354),t=(o,i,a=0)=>{const r=M1(o,i,a),c=j(-.025,-.078,r.z),l=Math.exp(-((r.x-.004)**2/12e-5));r.y+=c*(.0056*j(.4,0,i)-.0031*l+8e-4*T(r.x*72)),r.z+=.0061*c*j(.05,.19,i)+.0019*l*c;const h=j(.047,.072,U(r.x))*j(.143,.064,r.y)*j(-.043,.016,r.y);return r.x*=1.006+.013*k(42*r.y+31*r.z)-.036*h,r.z+=h*j(-.063,-.023,r.z)*j(.048,.008,r.z)*.004,r.z+=.0099*c*j(.111,.143,r.y)*j(.182,.152,r.y),r.y-=.005*j(.138,.21,r.y),r.z+=.0053*j(.12,.185,r.y),r},s=2236192;n.piece("head",o=>{const i=()=>K(s,.59+1.07*e());o.patch("combed",s,96,28,(h,d,p)=>p.copy(t(h,d)),38,1,(h,d)=>.54+.51*k(P*d)+.087*k(h*73));for(let h=0;h<153;h++){const d=h/153,p=.007+e()*.012,f=.0014+.0056*e(),u=.037*(e()-.51),b=e()*G;o.patch("combed",i(),3,16,(m,g,v)=>{const w=d+(m-.5)*p+g*u+k(P*g)*.007*T(d*24+b),z=f*(.28+k(P*m)*.61)*(.32+.71*k(P*g));v.copy(t(w,g,z))},1,1,(m,g)=>.739+.381*k(m*P)-.113*g)}const a=(h,d,p,f=!1,u=1)=>{const b=new Et(h),m=e()*6.28,g=(e()-.5)*1.26,v=e()*.0013+3e-4;o.patch(f?"fringe":"combed",i().multiplyScalar(u),d>.0026?2:1,12,(w,z,x)=>{x.copy(b.getPoint(z));const M=j(.052,.086,U(x.x))*j(.175,.072,x.y);x.x*=1-.079*M;const S=j(.042,.012,U(x.x))*j(-.077,-.102,x.z);x.y+=S*(.0053+.0012*k(x.x*173)),x.z+=.0039*S,x.z+=j(-.137,-.103,x.z)*j(-.039,-.091,x.z)*j(.127,.161,x.y)*.0052;const q=p+g*z+.16*k(m+z*4.2),F=d*(w-.5)*(.64+k(P*z)*.54)*(1-.972*z**3);x.x+=F*T(q)+v*k(m+9*z),x.z+=F*k(q)+v*T(m+11*z),x.y+=F*.28*k(m+3*z)},1,1,(w,z)=>.89+.24*z)};for(let h=0;h<157;h++){const d=e(),p=(e()-.5)*.068,f=.006+e()*.017,u=Array.from({length:7},(b,m)=>{const g=m/6;return t(d+g*p,.017+g*.93,f*k(P*g)*(.86+.3*T(g*7.1)))});a(u,21e-5+e()*68e-5,d*G,!1,1.08)}{const h=se(9397);for(let d=0;d<142;d++){const p=h(),f=h(),u=h(),b=(p-.5)*.104,m=j(.033,.052,U(b)),g=.1288-.023*m-.0028*T(b*121)+.0035*k(262*b)-.006*u,v=-.093+(g-.122)*.48+.021*(b/.054)**2,w=(b+.013*k(b*248))*.276,z=[y(b*1.15,.163-.011*m,-.064+.025*m),y(b+w,.152-.011*m,-.089+.021*m),y(b+.67*w,.136-.015*m,v-.001-.008*f),y(b+.29*w,g+.007,v-.005),y(b,g,v+.005)];a(z,16e-5+56e-5*f,.52*(p-.5),!1,1.44)}}for(let h=0;h<129;h++){const d=h%2===0?1:-1,p=d*e()*.117,f=e()-.5,u=.5+p,b=d*.009+f*.017,m=t(u,.079,8e-4);m.y-=.004+e()*.009,m.z-=.0016;const g=m.clone().add(y(-d*.003,-.004,.006)),v=m.clone().lerp(t(u+b,.132,.006),.53);v.x+=.0014*k(p*88+f*.32),v.z-=.003;const w=[g,m,v,t(u+b,.213,.009+.005*e()),t(u+b*.66,.33,.004),t(u,.57,.001)];a(w.reverse(),19e-5+58e-5*e(),.55*d,!1,2.21)}for(const h of[-1,1]){for(let f=0;f<50;f++){const u=e(),b=e()-.5,m=e(),g=e(),v=h*.5,w=[y(h*(.051+b*.026),.157+m*.021,-.046+.044*u),y(h*(.068+m*.009),.138+b*.028,-.072+.052*u),y(h*(.071+u*.008+m*.004),.099+b*.033,-.069+.054*u),y(h*(.071+u*.006+m*.005),.074+b*.028,-.059+.046*u),y(h*(.069+u*.004+.007*b),.037-g*.016,-.052+.038*u),y(h*(.061+u*.012+.009*b),.032-g*.046,-.039+.031*u+.012*b)];a(w,(f<17?.0039:.00116)*(.49+.88*m),v*P,!0,.78)}for(let f=0;f<42;f++){const u=e(),b=e(),m=e()-.5,g=e(),v=h<0?.007:0,w=[y(h*(.012+.029*u),.15+m*.011,-.084+.01*u),y(h*(.036+.019*u),.148+m*.018,-.109+.005*u),y(h*(.062+.013*u),.122+.028*m,-.095+.016*u),y(h*(.063+.018*u),.095+.014*m,-.078+.017*u),y(h*(.058+u*.022+.012*m),.073-.041*b-v,-.077+.016*u+m*.008)];f<12&&(w[1].x*=.76,w[2].x*=.78,w[3].x*=.81,w[4].x*=.82,w[2].z-=.015,w[3].z-=.017,w[4].z-=.021,w[4].y+=.034),a(w,(f<18?64e-5:.00128)*(.3+g),.56*h,!0,1.24)}for(let f=0;f<22;f++){const u=e(),b=e(),m=e()-.5,g=e(),v=f<9,w=v?.019+.024*u:.044+.031*u,z=v?.068+.049*b:.011+.072*b,x=v?-.089+.009*g:-.049+.031*g,M=[y(h*w,.164+b*.019,x+.054),y(h*(w+.017),.164+.014*m,x+.006*m),y(h*(.071+u*.014),.127+g*.027,x-.016*b),y(h*(.075+u*.021),.102+.029*m,x+.012),y(h*(.081+u*.016),.073+.03*m,x+.011),y(h*(.068+u*.021),z,x-.019*m+.008)];v&&(M[1].x*=.75,M[2].x*=.78,M[3].x*=.78,M[4].x*=.82,M[5].x*=.796,M[1].z-=.014,M[2].z-=.015,M[3].z-=.009,M[4].z-=.014,M[3].y+=.016,M[4].y=.091+z*.124),a(M,(f%4?84e-5:.00173)*(.54+b),.6*h,!0,1.17)}const d=se(447+h*971),p=d()*.007;for(let f=0;f<5;f++){const u=f<2,b=f===0?-.005:f===1?.001:.011,m=.006+.0078*f+p,g=.056+b+(h>0?.002:-.004),v=u?.089-f*.034+d()*.012:.038-.014*(f-2)-.016*d(),w=u?0:.005+.0055*(f-2),z=[y(m*h,.171,-.053),y((m+.011)*h,.159,-.084+.004*f),y((g-.012)*h,.143,-.105+w),y(g*h,.116,-.104+w),y((g+.003)*h,.095,-.098+w),y((g+.012*d())*h,R(.091,v,.49),-.094+1.88*w),y((g-.01+d()*.021)*h,v,-.087+2.4*w)];for(let x=0;x<16;x++){const M=d()-.5,S=(d()-.5)*.003,q=d()-.5,F=z.map((A,L)=>{const C=L/6;return A.clone().add(y(h*M*(.003+.012*k(C*P))+.004*q*C,C*C*.026*q+.001*k(C*7+x),S-.002*M*C+C*C*(x%5===0?-.011*d():.003*M)))});a(F,(x<4?.00179:51e-5)*(.51+.76*d()),.36*h+.27*q,!0,.75+.52*d())}}for(let f=0;f<39;f++){const u=d(),b=d()-.5,m=d(),g=d(),v=-.061+.093*u,w=[y(h*.037,.168,.017),y(h*(.075+.009*m),.151+.018*b,v-.019),y(h*(.088+.008*m),.124+.022*b,v-.016),y(h*(.086+.009*m),.091+.031*b,v-.019),y(h*(.078+.018*m),.091-.064*g,v-.007+.017*b),y(h*(.068+.016*m+.012*b),.078-.113*g,v+.004*g+.024*b)];a(w,(f%9===0?91e-5:43e-5)*(.64+d()*.61),h*.93+.7*b,!0,.97)}for(let f=0;f<60;f++){const u=e(),b=e(),m=(e()-.5)*.022,g=.5+h*(.3+.2*u),v=t(g,.05,.003),w=v.clone();w.y-=.017+.025*b,w.x-=h*.012*e(),w.z+=m;const z=w.clone().add(y(m,-.013*e(),.008*e())),x=[t(g,.58,.003),t(g+.013*h,.35,.011*e()),t(g,.18,.009),v,w,z];a(x,69e-5+e()*.0026,u*h*2,!0,.94)}}const r=se(67904);for(const h of[-1,1]){const d=(f,u,b)=>{const m=.065+.0091*k(P*u)+.0031*k(f*P+u)-.0039*j(.71,1,u),g=.137-u*(.078+.015*j(.46,.92,f))-.014*k(P*u),v=-.03+u*(.083-.104*f)+.004*f+.007*T(f*6+u*3.2);b.set(m*h,g,v)};o.patch("combed",K(s,.86),18,14,d,4,1,(f,u)=>.61+.249*T(f*13.39+u*6));for(let f=0;f<64;f++){const u=f/63,b=r()-.5,m=r(),g=r(),v=Array.from({length:7},(w,z)=>{const x=z/6,M=y();return d(u,x,M),M.x+=h*(.004+.004*k(x*P)*m+.003*b+.0053*x),M.y+=.019*b*x+.003*g*x*x,M.z+=.007*b-.005*x*m,M});a(v,51e-5+.00156*g,.92*h,!1,.72+.61*m)}for(let f=0;f<33;f++){const u=r(),b=r(),m=-.046+.023*b,g=[y(.053*h,.119,-.069),y(.079*h,.096,m-.016),y((.074+.009*b)*h,.064,m-.009),y((.072+.004*u)*h,.035,m),y((.069+.009*u)*h,.02-.016*u,m+.002*b),y((.065+.009*u)*h,.001-.027*b,m+.0014*u)];a(g,23e-5+47e-5*r(),.78*h,!0,.91+r()*.66)}const p=se(4999+73*h);for(let f=0;f<42;f++){const u=p(),b=p(),m=p(),g=p(),v=[y(.065*h,.136,.027),y(.082*h,.114,.034-.048*m),y((.082+.005*b)*h,.079,.026-.043*m),y((.074+.004*b)*h,.061-.013*u,.023-.021*m),y((.07+.004*b)*h,.04-.026*u,.026-.018*m+.007*g),y((.064+.006*b)*h,.021-.03*u,.013-.014*m+.012*g)];a(v,f%5===1?51e-5:.0011+.0029*g,-1.16*h,!1,.784+.62*b)}for(let f=0;f<68;f++){const u=.5+h*(.09+.291*p()),b=p(),m=p()-.5,g=.016*p(),v=.006+.166*p(),w=.45+.41*p(),z=Array.from({length:8},(x,M)=>{const S=M/7,q=u+.013*k(S*5+6*b)*S+.056*m*S;return t(q,v+w*S,(.0041+g*(.41+.61*b))*k(P*S))});a(z,29e-5+51e-5*b,h*(.89+m),!1,1.53+.72*b)}for(let f=0;f<31;f++){const u=r(),b=r(),m=r(),g=[y(.058*h,.124,.061),y((.076+.005*u)*h,.101,.046-.039*b),y((.077+.004*m)*h,.076,.037-.021*b),y((.069+.003*m)*h,.044,.032-.012*b),y((.052+.018*m)*h,.012-.019*u,.026+.024*b)];a(g,.0017+.004*u,-.87*h,!1,.893)}for(let f=0;f<39;f++){const u=r(),b=.51+.045*h+.047*h*u,m=r(),g=b+h*.056,v=[t(b,.52),t(b,.38,.006),t(g,.227,.007),t(g+.024*h,.146,.003),t(g+.042*h,.093,.002)],w=v[v.length-1].clone();w.y-=.012+.008*u,w.x+=h*m*.008,w.z-=.009*r(),v.push(w),a(v,18e-5+m*58e-5,.48*h,f%5===1,1.14)}}const c=o.frame(.002,.176,.065,N(.645,.08,-.124));c.ball(0,-.008,0,.043,.033,.048,"hair",s,18);for(let h=0;h<4;h++){const d=c.frame(0,-.008+h*.0057,0,N((h-1.5)*.048,h*.02,-.076+h%2*.147));d.cyl(0,0,0,.049-h*.001,.011,"knotband",K(4539984,.83+e()*.48),33),d.ring(0,.006,0,.049-h*.001,.049-h*.001,.0015,"knotband",K(5328720,.75+e()*.56),34,4)}const l=(h,d,p)=>{const f=R(-P*.5,P*.5,d),u=.035+k(f)*(.033+p)+.0025*k(7*h+5*f)*T(f),b=k(h)*(.043+p)*T(f)-.004*T(f*2),m=T(h)*(.048+p)*T(f)+.011;return y(b,u,m)};c.patch("combed",s,41,14,(h,d,p)=>p.copy(l(G*h+.5*d,d,0)),15,1);for(let h=0;h<64;h++){const d=G*h/64,p=.003+.007*e(),f=.108+.14*e();c.patch("combed",i(),3,11,(u,b,m)=>{m.copy(l(d+f*(u-.5)+.7*b+.19*k(d)*k(3*b),b,p*(.12+.88*k(P*u))))},1,1)}for(let h=0;h<39;h++){const d=h%2?-1:1,p=e()-.5,f=e()-.5,u=e(),b=d*1.71+u*.59,g=new Et([l(b,.24,0),l(b,.45,.005),l(b+.064*d,.64,.005),y(d*(.036+.012*u),.059+.012*p,.019+.034*f),y(d*(.048+.009*u),.048+.012*p,.013+.039*f),y(d*(.055+.012*u+.009*f),.018+.03*p,.023+.048*f)]).getPoints(9);c.tube(g,g.map((v,w)=>(16e-5+25e-5*u)*(1-.89*(w/9)**2)),"hair",i(),3)}for(let h=0;h<111;h++){const d=G*e(),p=e(),f=h%3===0,u=.76*e(),b=Array.from({length:10},(m,g)=>{const v=g/9;return l(d+u*v,.026+(f?.58:.95)*v,.004+p*(f?.043:.016)*k(P*v*(f?.58:1)))});c.tube(b,b.map((m,g)=>(13e-5+28e-5*p)*(1-.91*(g/9)**4)),"hair",K(s,1.6+e()*.83),3)}}),n.piece("knot",o=>{for(const i of[-1,1]){const a=i>0?.205:.148,r=(c,l,h)=>{h.set((c-.5)*.033+i*(.009+.013*l)+.009*k(4.38*l+i),-.006-l*a+.004*k(5*c)+.004*i,.027+.036*k(l*2.1)+.006*k(c*P*2+l+i)+.0014*k(l*16+c)+.005*k(c*9-l*5))};o.patch("knotband",i>0?4671827:4277324,11,27,r,.089,.29,(c,l)=>.83+.22*k(P*c)-.19*l);for(const c of[.012,.982])o.tube(Array.from({length:21},(l,h)=>{const d=y();return r(c,h/20,d),d}),98e-5,"knotband",4802901,4);for(let c=0;c<14;c++){const l=y();r(e(),1,l),o.rod(l,l.clone().add(y(.002,-.008*e(),.001)),53e-5,13e-5,"knotband",6381155,3)}}o.ball(0,-.007,.034,.023,.018,.016,"knotband",4670283,14)},o=>["knotEnd",j(.035,.152,-o.y)])}const ys=10717027,aa=6525834,Kr=3485232,vh=(n,e)=>Math.exp(-(n*n)/(e*e));function Jd(n){const e=n.frame(0,0,0,N(.068,-.036,.043)),t=e.frame(0,-.002,0);for(let a=0;a<5;a++)t.frame(0,-.006+a*.006,0).ring(0,0,0,.043+.002*k(a),.042,.0032,"metal",a%2?aa:ys,37,5);const s=se(82133);for(let a=0;a<9;a++){const r=e.frame(0,.008,0,G*a/9),c=a===0?.095:.053+.032*s(),l=(d,p,f,u=0)=>{const b=(d-.5)*2;return f.set(.023*b*(.771+.29*k(P*p))*(1-p**2)+p*p*.016,c*p,.042+.011*k(P*p)+.007*b*p+.005*(1-b*b)+u),f};r.patch("metal",a%2?4481117:5523517,6,9,(d,p,f)=>l(d,p,f),.037,.087);for(const d of[0,.483,1])r.tube(Array.from({length:10},(p,f)=>l(d,f/9,y(),61e-5)),.00143,"metal",ys,5);const h=l(.49,.29,y(),.002);r.ball(h.x,h.y,h.z,.0047,.009,.00171,"metal",aa,8,N(0,0,-.23))}const o=e.frame(.006,.022,.004,N(.127,.057,.136));o.rod(y(-.108,0,0),y(.096,0,0),.001,.0037,"metal",ys,7);for(const a of[.057,.062,.067,.083])o.rod(y(a,0,0),y(a+.003,0,0),.005,.005,"metal",ys,8);o.ball(.078,0,0,.009,.006,.006,"metal",aa,10),o.ball(.098,0,0,.007,.005,.005,"metal",ys,9);const i=e.frame(0,.019,-.05,N(P/2));i.ring(0,0,0,.022,.022,.0029,"metal",ys,23,5),i.ball(0,-.001,0,.009,.005,.016,"metal",aa,13);for(const a of[-1,1])i.tube([y(.006*a,0,.011),y(.026*a,0,.023),y(.035*a,0,.046),y(.032*a,0,.053),y(.024*a,0,.038)],[.0014,.0021,.0029,.0017,48e-5],"metal",ys,5)}function yh(n,e){const t=(i,a,r,c=0)=>{const l=(2*i-1)*2.11,h=k(l),d=T(l),p=vh(l,.297),f=j(.952,1.99,U(l)),u=k(l*2.1-2.6*a+.63*T(5*a))+.72*T(6.91*l+a*4.1),b=(.0028*k(19*a+2.44*l)+.00171*k(33*a+4*l))*j(0,.141,a),m=R(.087,.091,a)+.003*T(24*a+6*l)+.004*k(P*a)+c,g=.039+.011*p-.0155*k(1.85*l)**2+.018*f,v=-.123+.064*h*h+.076*f+.014*k(l*3),w=R(.095,.092,a)+.0064*k(P*a)+.009*p+.0034*u+b+c,z=-.027-.005*p+.041*a**3;return r.set(h*m,R(g,v,a)+.0038*u*k(P*a),z-d*w),r},s=e?77:37,o=e?27:16;n.patch("blackSilk",14077899,s,o,t,.931,.439,(i,a)=>.78+.182*T(a*5.1+i)+.088*k(a*21-i*6));for(const[i,a]of[0,.039,.067,.883,.994].entries()){const r=Array.from({length:s+1},(c,l)=>t(l/s,a,y(),.0011));n.tube(r,i===0?.0018:.00114,i===0?"leather":"binding",i===1?6895666:i===3?4207672:Kr,4)}if(e)for(const i of[-1,1]){for(let c=0;c<23;c++){const l=.5+i*c*.0148,h=t(l,.059,y(),.0028),d=t(l+.00931*i,.066,y(),.0028);n.rod(h,d,61e-5,54e-5,"binding",8679517,4)}for(let c=0;c<3;c++){const l=.5+(.183+c*.033)*i,h=Array.from({length:19},(d,p)=>{const f=p/18;return t(l-i*.126*f,.082+f*(.41+c*.08),y(),.0023)});n.tube(h,.00126,"binding",c===0?7881527:5325113,5)}const a=t(.5+.213*i,.174,y(),.0043),r=n.frame(a.x,a.y,a.z,N(0,-.964*i,.41));r.box(0,0,0,.018,.014,.002,"metal",7230017,N(0,0,P*.25)),r.ball(0,0,-.0019,.0047,.0047,.0026,"metal",Kr,10)}}function ep(n,e){const t=se(7581);n.piece("knot",s=>{if(e)for(let o=0;o<37;o++){const i=(o/36-.5)*2,a=t(),r=t(),c=.026*a,l=.028*t()-.014,h=.467+.23*r-.117*U(i),d=f=>{const u=f/15,b=i*(.037+.024*j(0,.53,u))+.012*k(u*7+i*.76)+l*u;return y(b,-h*u+.004*T(7*u),.013+c+.08*j(.02,.432,u)+.019*u+.007*k(8*u+a))},p=Array.from({length:16},(f,u)=>d(u));s.tube(p,p.map((f,u)=>(.0041+.006*a)*(.94+.175*k(P*u/15))*(1-j(.673,1.04,u/15))+19e-5),"hair",K(2433574,.54+.79*t()),5);for(let f=0;f<2;f++){const u=t()>.825,b=p.map((m,g)=>m.clone().add(y((t()-.5)*.0027,.004*f,.0038+.0034*T(g*1.22))));s.tube(b,64e-5,"hair",K(u?8877930:4471608,.44+.37*t()),3)}}for(const o of[-1,1]){const i=(e?.391:.226)+(o>0?.048:0),a=(r,c,l)=>{const h=.021+.019*k(P*c),d=e?.151:.096;l.set(o*(.021+.068*c+.024*k(6*c))+(r-.5)*h,-c*i+.011*T(r*P)+.012*k(4*c),.028+d*j(0,1,c)+.02*c+.007*k(P*r+13*c))};s.patch(e?"mist":"scarlet",e?11917011:12222313,7,23,a,.109,1.11),s.tube(Array.from({length:24},(r,c)=>{const l=y();return a(.941,c/23,l),l}),.0012,"metal",ys,4)}},s=>["knotEnd",j(.08,.35,-s.y)])}function tp(n){const e=n.role==="guide",t=se(e?783:4482),s=e?2367522:1907228,o=()=>K(s,.53+.77*t()),i=(a,r,c=0)=>{const l=M1(a,r,c),h=j(0,.28,r)*j(.8,.12,r),d=j(-.016,-.096,l.z),p=vh(l.x-.002,.008);return l.y+=d*(.006*h+.003-.003*p),l.z-=d*.0032*h,l.y-=(e?.002:.007)*j(.6,.95,r),l.x*=1.043,l};n.piece("head",a=>{a.patch("combed",s,97,29,(c,l,h)=>h.copy(i(c,l)),52,1,(c,l)=>.68+.33*k(P*l));for(let c=0;c<83;c++){const l=c/83,h=.012+.008*t(),d=.021*t(),p=.002+.006*t();a.patch("combed",o(),4,13,(f,u,b)=>{b.copy(i(l+h*(f-.5)+d*u,u,(.0018+p*k(P*f))*(.21+.73*k(P*u))))},1.096,1,(f,u)=>.67+.38*k(P*f))}for(let c=0;c<176;c++){const l=t(),h=.014*(t()-.5),d=.0036+.006*t(),p=t(),f=Array.from({length:10},(u,b)=>i(l+h*b/9,.036+.096*b,d*k(P*(b+.09)/10)));a.tube(f,f.map((u,b)=>23e-5+53e-5*k(P*b/9)),"hair",e&&p>.84?K(10984330,.27+.56*t()):o(),3)}for(const c of[-1,1]){const l=new Et([y(.039*c,.162,-.086),y(.064*c,.131,-.078),y(.073*c,.093,-.059),y(.074*c,.057,-.046),y(.072*c,.022,-.047),y(.073*c,-.009,-.048),y(.069*c,-.04,-.051)]);for(let h=0;h<62;h++){const d=t(),p=.013*(d-.47),f=.012*(t()-.5),u=e?.72+.439*t():.47+.268*t(),b=Array.from({length:12},(g,v)=>{const w=v*u/11,z=l.getPoint(D(w));return z.y-=.23*Math.max(w-1,0),z.x+=c*(f+.0042*k(w*3.16)),z.z+=p+.006*k(4*w+7*d)+.007*w*(t()-.5),z}),m=53e-5+81e-5*t();a.tube(b,b.map((g,v)=>m*(1-j(.422,1,v/11))+84e-6),"hair",e&&t()>.846?K(8483937,.21+.37*t()):o(),3)}}const r=a.frame(0,e?.176:.178,.074,N(e?.261:.488,-.045,.018));r.ball(0,.039,0,.045,.049,.043,"hair",s,23);for(let c=0;c<39;c++){const l=r.frame(0,0,0,G*c/39),h=.041+.01*t();l.tube([y(.004,.002,h*.78),y(-.001,.032,h),y(-.005,.059,h*.977),y(.005,.078,h*.7),y(.009,.086,.006)],[.0028,.005,.0064,.005,.0021],"hair",o(),4)}if(e)Jd(r);else{for(let l=0;l<7;l++)r.frame(0,-.005+.0043*l,0,N(.076*k(l*3),0,-.083)).ring(0,0,0,.044,.046,.0042,"binding",K(5710622,.59+.73*t()),29,4);const c=r.frame(0,.009,-.045);c.box(0,0,0,.024,.025,.007,"metal",sp,N(0,0,P*.25)),c.box(0,0,-.004,.014,.016,.005,"metal",Kr,N(0,0,P*.25)),yh(a,!0)}}),ep(n,e)}const sp=9200465;function op(n){return n==="guide"?4:n==="stranger"||n==="bandit"?5:n==="hunter"?6:n==="villager"?7:n==="vendor"?3:n==="elder"?2:n==="smith"?1:0}function ip(n,e){const t=se(3933),s=n.role==="smith",o=()=>K(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const a=t()-.5,r=a*.084,c=U(a)*2,l=t(),h=-.114+.022*c**1.84,d=-.027-.011*l+c*c*.008,p=(.52+t()*.98)*(s?.0013:.00176),f=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(r,d,h+.011),y(r*.99,d-.006,h),y(r*.94,d-f*.64,h-.003+l*.006),y(r*.82,d-f,h+.009)],[28e-5,p,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let a=0;a<(s?87:44);a++){const r=t(),c=.01+t()*.012,l=.003+.029*r,h=.009-.005*r+t()*.004,d=-.116+.015*r*r;e.tube([y(i*l,h,d+.009),y(i*(l+.002),h-.005,d),y(i*(l+.005),h-c*.68,d-.001),y(i*(l+.006),h-c*(.51+.66*r),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function ap(n,e){const t=se(432+n.role.charCodeAt(0)*37),s=n.role==="smith",o=n.role==="elder",i=s,a=o?6510929:s?3354155:n.masked?1644829:2169886,r=n.masked?7610907:o?5002839:s?5521457:5849916,c=()=>K(a,.41+1.33*t()),l=(f,u,b=0)=>{const m=M1(f,u,b);return m.y-=j(.2,.95,u)*(o?.041:s?.015:0),m.z+=j(.2,.95,u)*(o?.023:s?.012:.004),m};e.patch("combed",a,i?61:36,i?19:13,(f,u,b)=>b.copy(l(f,u)),37,1,(f,u)=>.51+.54*k(P*u));const h=i?76:41;for(let f=0;f<h;f++){const u=f/h,b=.014+.021*t(),m=.007*t(),g=.021*(t()-.5);e.patch("combed",c(),2,i?11:7,(v,w,z)=>{z.copy(l(u+g*w+(v-.5)*b,w,.0011+m*(.147+.86*k(P*v))*k(P*w)))},1,1,(v,w)=>.61+.35*k(P*v)+.2*w)}for(let f=0;f<(i?107:50);f++){const u=t(),b=.05*(t()-.5),m=.004+.013*t(),g=Array.from({length:8},(z,x)=>l(u+x*b/7,x*.134+.029,m*k(x*.42))),v=32e-5+58e-5*t(),w=n.old&&t()<(s?.46:.64);e.tube(g,g.map((z,x)=>v*k(.04+x*.437)),"hair",w?K(11446172,.54+t()*.34):c(),3)}for(const f of[-1,1])for(let u=0;u<(i?34:21);u++){const b=t(),m=t()-.5,g=.037-t()*(n.woman?.084:.035),v=-.069+b*.051,w=n.old&&t()<.32;e.tube([y(f*(.048+m*.012),.167,v+.036),y(f*(.066+m*.018),.131,v-.003),y(f*(.071+.012*b),.098+m*.029,v),y(f*(.07+.01*b),.055+m*.019,v+.007),y(f*(.063+.01*b),g,v+.012+m*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",w?K(9406076,.3+.62*t()):c(),3)}const d=e.frame(0,o?.139:s?.166:.181,o?.103:s?.072:.061,N(o?.88:.52,.041,-.068));d.ball(0,-.012,0,.048,.048,.042,"hair",a,15);const p=s?.046:.05;d.ball(0,.044,0,p,.044,p,"hair",a,16);for(let f=0;f<31;f++){const u=d.frame(0,.045,0,f*G/31),b=p*(.93+.13*t());u.tube([y(.006,.046,0),y(.004,.037,.63*b),y(0,.013,b),y(-.004,-.011,b),y(-.006,-.033,b*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let f=0;f<4;f++)d.ring(0,-.013+f*.006,0,.048,.048,.006,"binding",K(r,.6+.25*t()),19,4);if(n.woman||s){const f=o?7562067:11174227;if(d.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",f,7),n.woman&&d.ball(.093,.027,0,.014,.011,.011,"metal",o?6850936:14455403,9),n.role==="vendor"){const u=d.frame(.03,-.016,-.024,N(-.171,.28,-.352));u.tube([y(0,0,0),y(.024,.032,-.016),y(.041,.049,-.021)],.0022,"binding",7364660,5);for(let b=0;b<7;b++){const m=2.391*b,g=.019*Math.sqrt(b/6),v=u.frame(.034+g*T(m),.044+g*k(m),-.024-t()*.012,N(.18+t()*.33,-.48-.09*b,m));v.ball(0,0,-.001,.0031,.0032,.0027,"metal",10708009,6);for(let w=0;w<4;w++)v.frame(0,0,0,N(-.15,.26,w*P/2)).ball(0,.005,0,.0037,.0052,.0021,"linen",K(16768401,.79+t()*.36),6)}for(const b of[-1,1])e.rod(y(b*.083,.035,-.007),y(b*.084,.013,-.006),.0011,.0014,"metal",f,5),e.ball(b*.084,.011,-.006,.0037,.0068,.0037,"metal",9349525,7)}}n.masked&&yh(e,!1),(s||n.role==="villager")&&ip(n,e),(n.woman||n.masked)&&n.piece("knot",f=>{for(const u of[-1,1])f.patch("linen",r,5,14,(b,m,g)=>{g.set((b-.5)*.034+u*(.011+m*.024)+.012*k(m*5+u),-m*(u>0?.225:.173)-.014*b*b,.008+m*.077+.019*k(P*m)+.014*b+.013*k(b*4))},.04,.22,(b,m)=>.87+.29*k(2.1*b));f.ball(0,.001,.011,.023,.021,.017,"linen",K(r,.83),8)},f=>["knotEnd",j(.064,.18,-f.y)])}function np(n){if(qs(n,0),qs(n,1),qs(n,6),(n.hero||n.role==="smith"||n.role==="guide"||n.woman)&&n.piece("head",e=>{for(const t of[-1,1])for(const s of n.hero||n.role==="smith"?[.00369,.01046,.0167,.0223]:[.00369,.01046]){const o=s<.008?.00389:.00324,i=n.hero?-.10303+25*s*s:-.1047+14*s*s+(n.woman?.0056:n.role==="guide"?.0018:0),a=(n.hero?-.0039:-.00498)+.0016*(s/.0223)**2;e.frame(t*s,a,i,N(-.08,-t*s*(n.hero?38:26),-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*o,.00185],[-.00429,o,.00227],[.002,o,.00238],[.006,.83*o,.00165]],"enamel",13547414,11,(r,c,l)=>.54+.32*k(l*.92))}}),n.hero){Zd(n);return}if(n.court){tp(n);return}n.piece("head",e=>ap(n,e))}const xh=16053489,_r=5723218,Ks=(n,e)=>Math.exp(-(n*n)/(e*e)),na=.188,rp=.332,Xr=.179,li=(n,e,t,s,o)=>n*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,wh=n=>.151+.038*j(0,1,n),Zr=n=>Xr+.181*(.5-.5*T(n*P)),kh=n=>.097*k(P*n)*(.92+.14*n);function j1(n,e){const t=!e||e.fine;n.piece("body",s=>{for(const o of[-1,1]){const i=e?.shell||(o>0?"shirtBack":"shirt"),a=(l,h,d)=>{const p=(l-.5)*2*o,f=U(p),u=p*1.571,b=D((h-.5)*2),m=D(h*2),g=.0028*k(24*p-5*h+T(h*4.5))+.0021*k(13*p+h*9),v=.006*T(h*76+5*p+k(8*p+h*5))+.003*T(h*119-5*p),w=(g+v*Ks(h-.218,.147)+.0016*ze(l*42,h*33))*j(1,.77,f)*j(1,.87,h);if(h<=.5){const Q=.151+.011*Ks(m-.48,.27)+.007*Ks(m-.78,.138);d.set((Q+w)*k(u),R(-.014,Xr,m),o*(.118+.009*k(P*m)+w)*T(u));return}const z=wh(b),x=R(.151*k(u),p*z,j(0,.8,b)),M=j(.67,1,f),S=.189*f,q=o>0?.398:.278,F=D(S/.087),A=.404-.046*j(.034,.203,S),L=R(q,A,o>0?j(.035,.088,S):F),C=o>0?.068*(1-j(.019,.091,S)):.139*(1-F**1.99),B=R(R(Xr,L,b),Zr(b),M),E=li(.118*T(u),.143-.043*f,.121-.016*f,C,b),O=R(E,kh(b),f**3.15),I=.0052*T(34*f+b*11)*Ks(b-.729,.272)*j(.28,.68,f)*j(1,.86,f);d.set(x+w*p,B,o*(O+w+I))};s.patch(i,e?.body??(n.hero?xh:15851464),t?60:24,t?42:14,a,1,1,(l,h)=>{const d=Ks(h-.47,.14)*(1-j(.01,.21,Math.min(l,1-l)));return(.73+.31*j(.111,.35,h))*(1-.38*d)*(.96+.057*k(l*22+3*h))});const r=(l,h)=>(a(.5+.5*l,1,h),h.y+=9e-4,h),c=Array.from({length:23},(l,h)=>r(.391+h*.605/22,y()));if(s.tube(c,.00214,"binding",e?.seam??4473415,5),!!t)for(let l=0;l<16;l++){const h=r(.412+.034*l,y()),d=r(.43+.034*l,y());h.y+=.0021,d.y+=.0021,s.rod(h,d,48e-5,6e-4,"binding",7695973,4)}}},s=>{if(s.y<.107)return["hip",.73*j(.107,0,s.y)];const o=j(.081,.149,U(s.x))*j(.106,.177,s.y);return[s.x<0?"capL":"capR",o]})}function bc(n,e,t){const s=!t||t.fine,o=e>0?0:.006,i=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(i.length=8);const a=u=>{const b=i.map((m,g)=>y(m[u]*e,m[u+1],m[u+2]-o*j(4,7,g)));return new Et(b,!1,"catmullrom",.47)},r=a(0),c=a(3),l=(u,b,m,g=0)=>{const v=r.getPoint(b),w=c.getPoint(b),z=r.getTangent(b),x=y().crossVectors(w.clone().sub(v),z).normalize().multiplyScalar(e);m.copy(v).lerp(w,u);const M=.0029*k(u*P)+7e-4*T(b*44+u)+g;return m.addScaledVector(x,M),m},h=s?6:3,d=i.length*h,p=(u,b,m=0)=>l(u,b/d,y(),m);n.patch("binding",t?.lining??9863531,s?6:3,d,(u,b,m)=>{l(u*.355-.015,b*6.6/(i.length-1),m)},.041,.33,(u,b)=>.51+.25*k(u*P)),n.patch("binding",t?.lining??7693135,s?6:3,d,(u,b,m)=>{l(-.228*u,b*5.75/(i.length-1),m),m.y-=.024*u},.046,.35,()=>.57),n.patch(t?.shell||"shirtBack",t?.body??12960186,s?11:4,d,(u,b,m)=>{l(.03+u*(1.01+.3*j(0,.4,b)),b,m,-.007),m.y-=.004},.31,.746,()=>.72),n.patch(t?.trim||"sleeve",t?.edge??16777215,s?10:5,d,(u,b,m)=>{const g=.23-.21*j(5.2,6.16,b*(i.length-1));l(R(g,1,u),b,m,.0014)},t?.181:.263,t?1.543:.711,(u,b)=>1.02+.09*k(4.3*u)+.052*k(19*b));for(const[u,b]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const m=Array.from({length:d+1},(g,v)=>p(u>.5?u:u-.19*j(5.2,6.16,v/h),v,.0024));n.tube(m,b,t&&u<.99?"metal":"binding",t?.seam??(u<.24?8089697:_r),4)}if(!s)return;const f=Math.ceil(r.getLength()/.0076);for(let u=0;u<f;u++){const b=p(.874,d*(u+.07)/f,.0028),m=p(.873,d*(u+.69)/f,.0028);n.rod(b,m,49e-5,46e-5,"binding",8813421,3)}}function q1(n,e){bc(n,1,e),bc(n,-1,e)}function T1(n,e,t){const s=!t||t.fine,o=gt(e),i=se(o>0?782:971),a=na*o;n.piece("sleeve"+e,r=>{const c=(h,d,p)=>{const f=G*h+P*o*.5,u=k(f)*o,b=T(f),m=b<0?-1:1,g=.5+Math.asin(D(u,-1,1))/P,v=j(-.77,.87,u),w=j(.977,.406,d),z=.008*k(3*f+d*2.1)+.005*k(5*f-2*d)+.0041*T(2*f-7*d),M=(.0059*k(5*f-1.9*d+.56*T(11*d))+.0032*k(9*f-d*3.3)+.0018*T(f*14+d*4)+.0028*T(21*d+4*f)*Ks(d-.29,.21)+.0022*T(36*d-3*f)*Ks(d-.54,.29))*w,S=li(na+.084*u,na+.073*u,.164+.071*u+.024*v,wh(g),d),q=n.hero||t?li(.011+.021*v+.006*b,.093+.037*v,.136+.197*v,Zr(g),d):li(.111+.018*v+.006*b,.163+.018*v,.17+.197*v,Zr(g),d),F=li(.092*b,.085*b,.101*b,m*kh(g),d);p.set(o*(S+M*u)-a,q-rp+z*w,F+M*b)};r.patch(t?.shell||"sleeve",t?.body??(n.hero?xh:15326143),s?84:26,s?33:13,c,1,1,(h,d)=>{const p=G*h+P*o*.5;return(1-.28*j(.09,-1,k(p)*o)*j(.086,.655,d))*(.93+.071*k(d*7+h*9))});const l=(h,d)=>{const p=y();return c(h,d,p),p};t&&r.patch(t.trim,t.edge,s?72:24,5,(h,d,p)=>{c(h,.004+.086*d,p),p.x*=s?1.044:1.075,p.z*=s?1.052:1.074},1.5,.124);for(const h of t?[.004,.093,.973]:[.007,.051,.067,.95,.987])r.tube(Array.from({length:s?85:29},(d,p)=>l(p/(s?84:28),h)),h<.01?.00222:.00106,"binding",t?.seam??(h<.01?4670794:_r),4);if(r.patch(t?.shell||"sleeve",t?.lining??7367009,s?48:24,6,(h,d,p)=>{c(h,0,p),p.x*=1-.46*d,p.z*=1-.35*d,p.y+=.028*d},.93,.15,()=>.65,!0),!t)for(let h=0;h<46;h++){const d=i(),p=l(d,0);r.rod(p,p.clone().add(y(.003,-.008*i(),.001)),69e-5,9e-5,"binding",K(_r,.72+i()),3)}},r=>{const c=r.x*o+na,l=j(.276,.191,c)*(n.hero||t?j(-.177,-.153,r.y):j(-.17,-.144,r.y));return l>0?["cap"+e,l]:null})}const ks=12552782,cp=9927008,lp=12425335,tn=6176043;function hp(n,e){const t=new Et([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(o,i,a)=>{a.copy(t.getPoint(i));const r=t.getTangent(i),c=(o-.5)*.031,l=Math.atan2(r.x,Math.hypot(r.y,r.z));return a.x=e*(a.x+c*T(l)),a.y+=c*k(l),a.z+=e*.0024+.0014*k(P*o),a};n.patch("hide",lp,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])n.tube(Array.from({length:34},(i,a)=>s(o,a/33,y())),.00198,"binding",tn,5);for(const o of[0,1])n.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",ks,7);n.frame(.099*e,.31,-.13,N(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",ks,14,4)}function dp(n){const e=se(8168);n.piece("hip",t=>{const s=t.frame(0,.147,0);for(const r of[-1,1])hp(s,r);const o=(r,c,l)=>{const h=2*r-1,d=.101+.097*j(0,.333,c)+.027*c,p=.091-.041*j(.127,.53,c),f=(.01*k(13*h+c*4.6)+.006*T(24*h-c*4))*(.26+.64*c),u=j(.316,.964,c);return l.set(h*d,.268-.717*c+.008*T(4*r+.6)*c+.028*j(.93,1,c)*h*h,-.188+.013*c-.092*u+h*h*p*j(0,.276,c)+f+.004*k(45*c+4*r)),l};s.patch("hide",K(13674117,1.38),42,48,o,1,1,(r,c)=>.95-.43*c+.097*k(6*r+5*c)-.26*j(.828,.97,c));for(const r of[0,1,2,3]){const c=d=>r<2?o(r,d,y()):o(d,r-2,y());s.tube(Array.from({length:41},(d,p)=>c(p/40)),.0046,"binding",5716778,6);const l=r<2?74:40,h=d=>{const p=r<2?o(r===0?.027:.973,d,y()):o(d,r===2?.017:.98,y());return p.z-=.0015,p};for(let d=0;d<l;d++)s.rod(h((d+.04)/l),h((d+.749)/l),96e-5,71e-5,"binding",K(cp,.72+.51*e()),3)}for(const r of[-1,1])s.ball(r*.081,.251,-.19,.006,.006,.0026,"metal",ks,8);for(const r of[-1,1])s.ball(r*.169,.085,-.128,.006,.006,.0038,"metal",ks,8);s.patch("hide",13216394,52,7,(r,c,l)=>{const h=r*G;l.set(.208*k(h),-.041+.061*c-.015*T(2*h),.175*T(h)-.024)},2,.37,(r,c)=>.54+.26*k(c*P));for(const r of[-.055,.007])s.ring(0,r,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,N(.056,-.38,-.124));for(const r of[-1,1])i.box(.041*r,0,0,.006,.078,.008,"metal",ks),i.box(0,.036*r,0,.081,.005,.008,"metal",ks);i.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",ks,5);for(let r=0;r<3;r++)s.ball(.017-r*.021,-.022,-.202+.002*r,.0026,.0026,.002,"metal",2434088,6);const a=s.frame(-.198,-.055,-.011,N(-.071,.366,.173));a.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",tn,17),a.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let r=0;r<2;r++){const c=r===0?.042:-.014;a.rod(y(0,-.039,c),y(-.026,.114-.049*r,c),.012,.015,"metal",r===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*j(.084,-.29,t.y)*j(0,.17,U(t.x))]:["body",j(.084,.279,t.y)]),n.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const a=(s-.5)*G,r=.008*T(a*9-3.17*o)+.004*T(19*a+5*o);i.set((.189+.041*o+r)*k(a),.151-o*.29+.012*T(5*a)*o,(.135+.044*o+r)*T(a)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",j(.087,-.18,t.y)])}function pp(n){j1(n),n.piece("body",q1),dp(n);for(const e of u0){const t=gt(e);T1(n,e),n.piece("upper"+e,s=>{const o=(i,a,r)=>{const c=i*G,l=.075+.006*k(P*a)+.0023*k(6*c+8*a);return r.set(l*k(c),-.224+a*.067+.008*T(c),l*1.044*T(c)),r};s.patch("sleeve",13944753,36,7,o,1,.35,(i,a)=>.83-.12*k(9*a));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(a,r)=>o(r/36,i,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,a,r)=>.894+.08*T(4*a)-.17*j(2,5,r))},s=>["fore"+e,.44*j(-.224,-.323,s.y)]);for(const s of[2,4])qs(n,s+(e==="R"?0:1));n.piece("fore"+e,s=>{const o=(i,a,r)=>{const c=G*i,l=.039+.028*a+.0028*T(39*a-1.78*k(c))+.004*k(a*P);return r.set(l*k(c),-.279+.193*a+.012*T(2*c+a),l*1.052*T(c)),r};s.patch("hide",13412487,32,31,o,1,.99,(i,a)=>.67+.17*T(4*i+a)+.06*k(a*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(a,r)=>o(r/28,i,y())),i<.8?.0044:.0033,"leather",tn,6);for(let i=0;i<2;i++){const a=Array.from({length:31},(r,c)=>o(c/30,.16+i*.52+(i>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(a,.006,"binding",K(tn,.89+i*.36),6)}for(let i=0;i<4;i++){const a=.19+.19*i,r=o(.5-.25*t,a,y());s.ball(r.x*1.053,r.y,r.z,.0033,.0047,.0043,"metal",ks,7)}})}}const Bs=(n,e,t,s,o,i,a,r,c,l=!1)=>({shell:n,trim:e,body:t,edge:s,seam:o,lining:i,sash:a,hide:r,length:c,fine:l}),zh={guide:Bs("ivory","mist",15334143,11917286,11636051,13034459,3890272,5260602,.978,!0),stranger:Bs("blackSilk","scarlet",15853284,13019539,9990746,3551282,6561833,3614249,.809,!0),bandit:Bs("blackSilk","scarlet",14276566,12754831,7951939,3681062,7350052,4600113,.622),vendor:Bs("ivory","scarlet",15243377,16238224,11370837,15125908,6895657,6636084,.947),elder:Bs("ivory","mist",7307139,10271402,8482906,12762016,4344134,5259576,.895),hunter:Bs("ivory","mist",7500870,13151625,8876098,12097906,4407340,6503721,.613),villager:Bs("ivory","ivory",5533815,9941679,7825497,14006681,5260341,6833971,.551)},os=(n,e)=>Math.exp(-(n*n)/(e*e)),Do=6791058,Eo=4143424,oo=9398856,gc=10717027;function Je(n,e,t,s,o,i,a,r,c,l="binding"){const h=Array.from({length:a+1},(d,p)=>{const f=y();return e(R(t,o,p/a),R(s,i,p/a),f),f});n.tube(h,r,l,c,4)}function Sh(n,e,t,s,o=11){const i=n.frame(e.x,e.y,e.z),a=se(141);i.cyl(0,-.009,0,.008,.015,"metal",oo,10);for(const r of[-.005,-.012])i.ring(0,r,0,.0083,.0083,.0016,"binding",8737836,9,4);for(let r=0;r<o;r++){const c=r/o*G,l=.007*k(c),h=.007*T(c),d=t*(.91+.14*a());i.tube([y(l*.76,-.013,h*.76),y(l,-.028,h),y(l*1.4,-.57*d,h*1.5+.008),y(l*1.69+a()*.003,-d,h*1.74+.009)],[.0019,.0027,.0026,28e-5],"binding",K(s,.56+.87*a()),3)}}function Bo(n,e,t,s,o,i,a){const r=n.frame(e,t,s,N(P/2));r.ring(0,0,0,o,o,.0026,"metal",i,22,4),r.ring(0,-7e-4,0,o*.82,o*.82,o*.116,"metal",a?Do:Eo,28,6),r.ball(0,.001,0,o*.27,.004,o*.27,"metal",a?Do:6300196,12);for(let c=0;c<4;c++){const l=r.frame(0,0,0,c*P*.5),h=[y(.03*o,0,.21*o),y(.34*o,0,.27*o),y(.49*o,0,.51*o),y(.33*o,0,.68*o),y(.22*o,0,.51*o)];l.tube(h,.0016,"metal",i,4)}}function fp(n,e){const t=n.masked,s=e.fine,o=n.role==="guide",i=s?64:28;n.piece("hip",a=>{const r=(d,p,f)=>{const u=G*d,m=k(p*27+u+1.2*T(3*u+5*p))*.0027+k(p*13+2*u)*.0024+.011*k(P*p);f.set((.165+m)*k(u),.119+.116*p+.009*k(u+.5),(.137+m)*T(u))};a.patch("linen",e.sash,i,s?24:13,r,1.03,.19,(d,p)=>.78+.16*T(7*p));for(const d of[-1,1]){const p=(f,u,b)=>{const m=G*f,g=.006*k(P*u)+d*.002,v=(u-.5)*.037+.184;b.set((.177+g)*k(m),v+d*.024*k(2*m-.713)+.003*T(5*m),(.147+g)*T(m))};a.patch(e.trim,t?13534822:e.edge,i,6,p,3.34,.138,(f,u)=>.89+.12*k(u*P)),Je(a,p,0,.056,1,.056,i,.00171,e.seam),Je(a,p,0,.971,1,.971,i,.0015,e.seam)}const c=(d,p,f)=>{const u=G*d,b=.003*T((p-.5)*P);f.set((.183+b)*k(u),.141+.052*p+.0051*T(2*u),(.155+b)*T(u))};a.patch("hide",K(e.hide,3.54),i,6,c,2.46,.223);for(const d of[.03,.941])Je(a,c,0,d,1,d,i,.0022,e.hide);const l=o?11374693:t?oo:7758148;if(s||t)for(let d=0;d<10;d++){if(d===5)continue;const p=G*d/10,f=.167+.0051*T(2*p),u=a.frame(.184*k(p),f,.157*T(p),p);u.box(0,0,0,.026,.055,.008,"metal",l),u.box(0,0,.004,.021,.047,.005,"metal",o?3692887:Eo);for(const b of[-.016,.016])u.ball(0,b,.008,.0038,.0038,.0026,"metal",l,6)}const h=a.frame(.013,.177,-.161,N(0,-.081,-.05));h.box(0,0,0,.122,.057,.017,"metal",l),h.box(0,0,-.011,.114,.052,.011,"metal",o?3299674:Eo);for(const d of[-1,1])h.box(.044*d,0,-.019,.021,.019,.003,"metal",l,N(0,0,P/4)),h.ball(.044*d,0,-.019-.003,.008,.007,.003,"metal",o?Do:4927013,8);if(s&&Bo(h,0,0,-.021,.031,e.seam,o),n.role==="hunter"||n.role==="villager"){const d=a.frame(.151,.161,.048,N(-.13,.613,-.14));d.tube([y(0,0,0),y(.044,-.062,-.019),y(.064,-.122,-.022)],.012,"leather",e.hide,6);const p=d.frame(.065,-.18,-.02);p.loft([[-.083,.018,.028],[-.066,.056,.067],[-.031,.058,.072],[.014,.051,.064],[.032,.044,.057],[.043,.028,.041],[.059,.005,.011]],"leather",7294262,21,(f,u,b)=>(f.x+=.004*T(u*5),b===4?.6:1)),p.ring(0,.04,0,.047,.059,.007,"binding",10122833,13,4)}}),n.piece("strap",a=>{const r=a.frame(-.032,.023,-.247,N(.12,.05,-.123));for(const c of[-1,1]){const l=(h,d,p)=>{const f=(h-.5)*.043;p.set(c*(.023+.013*d+k(6*d+c)*.012)+f,.004-d*(c===1?.233:.321),-.015-.048*d+.018*k(d*4+c)+.007*T(9*h+d))};r.patch(e.trim,e.edge,7,13,l,.15,1.1);for(const h of[.04,.96])Je(r,l,h,0,h,1,12,.00132,e.seam)}if(s){const c=r.frame(.082,-.016,.015,N(.19,-.021,-.46));c.tube([y(0,0,0),y(.008,-.027,-.013),y(.016,-.089,-.025),y(.016,-.138,-.035)],.0034,"binding",e.sash,6);const l=c.frame(.016,-.162,-.036);Bo(l,0,0,0,.038,e.seam,o),Sh(l,y(0,-.036,0),.114,o?3965302:9384488)}},a=>["hip",j(-.11,-.009,a.y)])}function up(n,e){const t=e.fine,s=n.role==="guide",o=t?38:19,i=t?42:19,a=e.length>.75;n.piece("hip",r=>{const c=(l,h,d)=>{const p=G*l,f=.161+(a?.096:.061)*h-.006*k(P*h)+h*.006*k(12*p+2*h);d.set(f*k(p),.184-(a?e.length-.091:.423)*h,(.125+(a?.067:.036)*h)*T(p))};r.patch(e.shell,K(e.body,.61),o,15,c,2.3,.88)},r=>[r.x<0?"thighL":"thighR",(a?.63:.77)*j(.12,-.221,r.y)*j(.015,.115,U(r.x))]);for(const r of u0){const c=gt(r);n.piece("robe"+r,l=>{const h=(f,u,b,m=0)=>{const g=u*((a?.112:.087)+.029*k(P*u)),v=j(.14,.937,u),w=R(-.128+.232*v,P+(r==="L"?.287:.042)-v*.397,f),z=.011*k(15*w-2*u+.91*k(4*w))+.0034*k(27*w-4*u)+.003*T(7*w+.75*u),x=.172+g+.014*k(P*u)+m+(.24+.76*j(0,.78,u))*z,M=.122*(1-k(P*f))+.024*T(7*f+c)+.019*k(21*f),S=c*x*k(w),q=.076-u*(e.length-.02)+u**3*M+.009*k(7*f+4*u),F=(x-.027-.024*v)*T(w)+.031*v;b.set(S-c*.122,q,F)};l.patch(e.shell,e.body,o,i,h,1.48,2.24,(f,u)=>(.95-.19*u+.061*k(47*f-3*u))*(.68+.32*j(0,.138,u)));const d=(f,u,b)=>h(f,.946+.054*u,b,.0067);l.patch(e.trim,e.edge,o,4,d,2.27,.173);for(const f of[.056,.969])Je(l,d,0,f,1,f,o,.00167,e.seam);const p=(f,u,b)=>h(.934+.066*f,u,b,.0079);if(l.patch(e.trim,e.edge,5,i,p,.193,t?3.67:1.4,(f,u)=>1-.23*u),Je(l,p,.024,0,.024,1,i,.00139,e.seam),t)for(const f of[.84,.872,.931])Je(l,(b,m,g)=>h(b,f,g,.0012),0,0,1,0,o,94e-5,e.seam)},l=>l.y>-.143?["hip",j(-.143,.061,l.y)]:l.y<-.303?["robeEnd"+r,j(-.303,-.686,l.y)]:null)}n.piece("back",r=>{const c=(d,p,f)=>{const u=(d-.5)*2,b=(s?.185:.126)+p*.062,m=e.length-.015-.088*u*u+.018*T(17*d);f.set(u*b,-p*m+.013*k(8*d),.038+.156*p-.091*u*u+.036*k(P*p)+.017*p*k(32*d+p))},l=t?37:16;r.patch(e.shell,K(e.body,.95),l,i,c,.93,a?1.97:1.21,(d,p)=>.97-.27*p+.058*k(28*d));for(const d of[.026,.976])Je(r,c,d,0,d,1,i,.0022,e.seam);const h=(d,p,f)=>{c(d,.939+.061*p,f),f.z+=.003};if(r.patch(e.trim,e.edge,l,3,h,1.86,.246),t)for(const d of[.031,.042,.964,.976])Je(r,c,d,0,d,1,i,.00135,e.seam,"metal")},r=>["backEnd",j(-.21,-.493,r.y)])}function mp(n,e,t){const s=gt(e),o=t.fine,i=n.role==="guide",a=n.court,r=o?44:21;T1(n,e,t),n.piece("fore"+e,c=>{const l=u=>.044+.037*(1-u)+.017*k(P*u),h=(u,b,m)=>{const g=u*G,v=(i?.026:n.woman?.02:.004)*k(P*b)*j(.18,.495,b),w=l(b)*(.793+.207*j(.14,.51,b))+(.0051*k(5*g+2*b)+.0037*T(9*g+11*b)+.0044*T(23*b+3*g));m.set(w*k(g)+v*s*.38,.071-.337*b+.006*T(3*g+5*b),w*1.072*T(g)+v)},d=n.masked?.468:n.woman||i?1:.687,p=(u,b,m)=>h(u,b*d,m);c.patch(t.shell,t.body,r,o?27:14,p,.989,.683,(u,b)=>.77+.13*k(14*b+7*u)+.073*k(19*b+9*u));const f=(u,b,m)=>{p(u,.847+.153*b,m),m.x*=1.047,m.z*=1.05};c.patch(t.trim,t.edge,r,5,f,1.41,.197);for(const u of[.048,.93])Je(c,f,0,u,1,u,r,.00161,t.seam);if(c.patch("linen",t.lining,r,3,(u,b,m)=>{f(u,.998,m),m.x*=1-.637*b,m.z*=1-.633*b,m.y+=.027*b},.44,.09,()=>.39),d<1){const u=n.masked?.059:.073,b=(m,g,v)=>{const w=m*G,z=.04+.019*g+.0023*k(31*g+5*w);v.set(z*k(w),-.272+(.276-u)*g,z*1.111*T(w))};c.patch("hide",K(t.hide,3.9),r,15,b,1,.69);for(const m of[.04,.184,.751,.963])Je(c,b,0,m,1,m,r,.0031,t.hide);for(let m=0;m<4;m++){const g=-.257+m*.044,v=.043+m*.005,w=c.frame(0,g,0,N(.105*T(3*m),1.1*m,.138*s*k(m*3)));w.loft([[-.016,v,v*1.096],[-.012,v+.006,v*1.096+.007],[.011,v+.008,v*1.09+.008],[.014,v,v*1.09]],"leather",K(t.hide,1.24),r),m%3===0&&w.ring(0,-.011,0,v+.004,v*1.091+.007,.00183,"metal",t.seam,r,4)}if(n.masked){const m=(g,v,w)=>{const z=(g-.5)*2.09+P*.5*s,x=.053+.021*v+.006*os(g-.5,.089);w.set(k(z)*x,-.241+.112*v+.048*v*os(g-.5,.271),T(z)*x*1.113)};c.patch("metal",Eo,15,7,m);for(const g of[.03,.947])Je(c,m,0,g,1,g,16,.0029,oo,"metal");for(const g of[.067,.433,.57,.94])Je(c,m,g,.01,g,.983,7,.00178,6444105,"metal")}}},c=>c.y>-.058?["upper"+e,j(-.061,.062,c.y)]:null),qs(n,e==="R"?2:3),a&&n.masked&&qs(n,e==="R"?4:5)}function bp(n){const e=zh[n.role];j1(n,e),n.piece("body",t=>{if(q1(t,e),n.masked){yp(n,t,e);return}if(n.role!=="guide")for(const s of[-1,1]){const o=y(.065*s,.273,-.107),i=new Et([o,y(.104*s,.227,-.116),y(.14*s,.171,-.082),y(.158*s,.157,-.031)]);t.tube(i.getPoints(14),.0018,"binding",e.seam,4)}}),fp(n,e),up(n,e),n.role==="guide"&&xp(n,e),(n.role==="elder"||n.role==="hunter")&&wp(n,e),n.role==="villager"&&kp(n,e);for(const t of u0)mp(n,t,e),n.masked&&vp(n,t,e)}function gp(n,e){const t=zh[n.role],s=gt(e),o=t.fine?37:17,i=n.role==="guide",a=n.masked,r=t.seam,c=a||i,l=a?2696749:i?8028798:n.woman?4208178:4603188,h=a?2366753:i?4209460:5062194;n.piece("thigh"+e,d=>{const p=(f,u,b)=>{const m=G*f,g=os(u-.18,.155),v=.066+.029*u+.008*k(P*u)+(.004+.002*g)*k(m*11+.41*k(11*u))+g*(.0064*T(51*u-4*m)+.004*k(m*3+u*76));b.set(k(m)*v,-.486+.557*u,T(m)*v*1.093-.02*g)};d.patch("linen",l,o,t.fine?28:17,p,.74,.82,(f,u)=>.86-.17*u+.135*k(23*f+4*u))},d=>d.y>-.074?["hip",j(-.072,.061,d.y)]:d.y<-.361?["shin"+e,.886*j(-.36,-.473,d.y)]:null),n.piece("shin"+e,d=>{d.loft([[-.346,.039,.049],[-.227,.051,.056],[-.156,.056,.06],[-.099,.064,.069],[-.083,.075,.081],[-.041,.071,.077],[.004,.073,.077],[.063,.066,.074]],"linen",l,o,(f,u,b)=>{const m=.0043*k(8*u+b)+.0021*k(15*u-b*.416);return f.x+=k(u)*m,f.z+=T(u)*m,.86+.1*k(P*b)});const p=(f,u,b)=>{const m=G*f,g=.053+.018*u+.0057*k(P*u)-.007*os(u-.19,.143),v=.0021*k(42*u+4*m)+.0039*k(32*u-m*3)*os(u-.256,.154);b.set((g+v)*k(m),-.442+.348*u+.027*u*u*T(m+P),.021*(1-u)+(g+v)*1.117*T(m))};d.patch("hide",K(h,4.47),o,26,p,.994,1,(f,u)=>.71+.27*u+.056*T(35*f));for(const[f,u]of[.161,.715,.924].entries()){const b=(m,g,v)=>{p(m,u+.072*g,v);const w=m*G;v.x+=.0048*k(w),v.z+=.0055*T(w)};d.patch("leather",K(t.hide,1.21),o,5,b,.6,.042);for(const m of[.02,.983])Je(d,b,0,m,1,m,o,.00153,c&&f===2?r:h,c?"metal":"binding");if(c||f===0){const m=y();b(.5+.167*s,.5,m);const g=d.frame(m.x,m.y,m.z,.97*s);g.box(0,0,-.002,.023,.018,.006,"metal",r,N(0,0,P/4)),g.ball(0,0,-.005,.006,.006,.003,"metal",i?Do:Eo,6)}}if(c)for(const f of[-1,1]){const u=(m,g,v)=>{p(m,g,v),v.z-=.002,v.x+=.0026*f},b=.5-f*.108;Je(d,u,b,.029,b,.99,24,.00154,r)}},d=>d.y>-.067?["thigh"+e,.93*j(-.067,.065,d.y)]:null)}function vp(n,e,t){const s=gt(e),o=n.court;n.piece("upper"+e,i=>{const a=o?4:2,r=o?32:16,c=e==="R"?.91:1.052;for(let l=a-1;l>=0;l--){const h=.043-l*.039,d=(f,u,b,m=0)=>{const g=(f-.5)*3.747,v=T(g*1.68),w=j(1.312,1.895,U(g)),x=.009+.006*os(g,.135)+m+.004*T(g*6.3)+.009*u-.00272*l,M=(l===0&&o?.018:.004)*(1-u)**2,S=(.094+x-M)*T(g)*c+.009;return b.set(S*s,h-.063*u+.014*v-.027*w-.015*os(f-.5,.151)*u**3,(.117+x-M*.27)*k(g)),b},p=o?4275780:4404534;i.patch("metal",K(p,1.13-l*.117),r,9,d,.348,.068,(f,u)=>.723+.241*k(u*P)+.1*T(f*P*4)+.097*k(f*51));for(const[f,u]of[[.014,.0026],[.899,.00102],[.98,.0028]]){const b=Array.from({length:r+1},(m,g)=>d(g/r,f,y(),91e-5));i.tube(b,u,"metal",f>.914?t.seam:f<.1?3156266:8414026,4)}for(const f of[.106,.308,.5,.692,.894]){const u=d(f,.64,y(),.0032);i.ball(u.x,u.y,u.z,.0036,.0034,.0035,"metal",oo,6)}if(o)for(const f of[.286,.699]){const u=Array.from({length:9},(b,m)=>d(f-.008*T(m*1.47),m/8,y(),.005));i.tube(u,.0038,"binding",5251099,5)}}{const l=(p,f,u)=>{const b=(p-.5)*3.93,m=(o?.13:.119)*T(b)*f+.003,g=.105-.062*f*f-.033*f*U(k(b));u.set(m*s,g,.147*f*k(b))},h=o?36:18;i.patch("metal",4143416,h,o?11:6,l,.352,.086,(p,f)=>.72+.37*f);for(const p of[.913,.989])Je(i,l,0,p,1,p,h,.00254,t.seam,"metal");for(let p=0;p<7;p+=o?1:2){const f=(p+1)/8;Je(i,l,f,.09,f,.917,11,.00161,p%2?t.seam:6049351,"metal")}if(!o)return;const d=i.frame(s*.138,.028,0,N(0,-s*1.571,-.12*s));Bo(d,0,0,0,.0316,t.seam,!1)}},i=>["cap"+e,.51*j(-.113,.042,i.y)])}function yp(n,e,t){const s=t.fine,o=(i,a,r,c=0)=>{const l=(i-.5)*2.274;return r.set((.175+c)*k(l),.092+a*.185-.014*T(l*3),-(.158+c-.011*a)*T(l)-.012*os(l,.234)),r};e.patch("leather",3746598,25,8,o,.37,.17);for(let i=0;i<(s?5:4);i++){const a=s?12:8;for(let r=0;r<a;r++){const c=(h,d,p)=>{const f=(r+h*.941+.018)/a,u=1-.168*os(d,.16),b=(r+.49+u*(h-.5)*.964)/a,m=.027*T(2*P*f)+.03*(r%2),g=(i+d*(1.19+.039*T(r)))/(s?5.1:4.1)+m;return o(b,g,p,.002+.0071*(1-d)+.0034*k(P*h)+.002*i)};e.patch("metal",K(Eo,.78+.157*T(r*9.107+i*3)),5,4,c,.031,.042,(h,d)=>.64+.228*k(P*h)+.216*T(d*2.73)),Je(e,c,0,.053,1,.053,5,.00117,7494213,"metal");const l=c(.512,.381,y());e.ball(l.x,l.y,l.z,.0026,.0026,.0023,"metal",oo,5)}}for(const i of[-1,1]){const a=new Et([y(.135*i,.137,-.101),y(.147*i,.27,-.095),y(.145*i,.341,-.062),y(.149*i,.376,-.007),y(.137*i,.364,.055),y(.148*i,.291,.094),y(.124*i,.183,.112),y(.088*i,.071,.124)]),r=(l,h,d)=>{d.copy(a.getPoint(h));const p=(l-.5)*.047;d.x+=i*p,d.y+=.0074*k(P*l),d.z+=.0168*(l-.5)*T(h*P)};e.patch("hide",10982262,6,33,r,.731,1.16,(l,h)=>.64+.299*k(h*4.11));for(const l of[.03,.962])Je(e,r,l,0,l,1,33,.00243,oo);const c=e.frame(.151*i,.284,-.097,N(.173,-.548*i));c.box(0,0,0,.052,.032,.012,"metal",t.seam),c.box(0,0,-.006,.04,.024,.011,"leather",t.hide),c.ball(0,0,-.013,.005,.005,.003,"metal",oo,7)}if(s){const i=(a,r,c)=>{const l=a*G,h=.111+.057*r+.008*T(r*27+2*l)+.004*T(l*7-r*9);c.set(h*k(l),.412-.131*r+.033*T(l-.492)*r+.014*k(3*l+r*4),(.047+h)*T(l))};e.patch("blackSilk",8549239,58,21,i,1.66,.377,(a,r)=>.742+.179*k(23*r+6*a)),Je(e,i,0,.976,1,.976,63,.0027,5519155),Bo(e,-.091,.243,-.173,.036,t.seam,!1)}}function xp(n,e){for(const t of u0){const s=gt(t);n.piece("body",o=>{const i=new Et([y(.053,.11,.138),y(.071,.236,.131),y(.055,.334,.104),y(.071,.398,.058),y(.084,.406,0),y(.089,.378,-.064),y(.09,.334,-.102),y(.093,.257,-.148),y(.105,.172,-.129),y(.115,.082,-.118),y(.126,.013,-.101)]),a=new Et([y(.155,.069,.091),y(.173,.161,.088),y(.211,.251,.123),y(.236,.353,.098),y(.239,.389,.003),y(.237,.353,-.096),y(.221,.281,-.137),y(.16,.201,-.118),y(.161,.133,-.069),y(.167,.082,-.061),y(.163,.021,-.054)]),r=(d,p,f,u=0)=>{const b=.007*k(P*d*3.4+p*1.56)+.009*k(P*d)+u;return f.copy(i.getPoint(p)).lerp(a.getPoint(p),d),f.x*=s,f.y+=b*k(P*p)+.009*k(P*d),f.z+=b*T(P*p),f.z+=.005*T(29*d+4*p)*j(0,.34,d),f.multiplyScalar(1-.136*j(.881,.99,p)),f},c=(d,p,f)=>r(.16+.67*d,p,f);o.patch("ivory",15596026,15,46,c,.471,2.47,(d,p)=>.938+.077*k(d*P)+.083*T(p*19));for(const d of[-1,1]){const p=(f,u,b)=>r(d>0?.83+.17*f:.16*f,u,b);o.patch("mist",11913694,6,46,p,.148,2.18);for(const f of[.046,.939])Je(o,p,f,0,f,1,46,.00161,e.seam,"metal")}const l=r(.457,.656,y(),.0071),h=o.frame(l.x,l.y,l.z,N(.242,-.391*s,.179*s));Bo(h,0,0,0,.024,e.seam,!0);for(let d=0;d<2;d++){const p=Array.from({length:19},(f,u)=>{const b=u/18,m=l.clone().lerp(y(0,.198-d*.015,-.156),b);return m.y-=.033*k(P*b),m.z-=(.0101+d*.003)*k(P*b),m});if(o.tube(p,.00149,"metal",e.seam,4),!d)for(let f=1;f<7;f++){const u=p[f*2];o.ball(u.x,u.y,u.z,.0029,.0031,.0028,"metal",f%2===0?gc:Do,6)}}},o=>o.y<.106?["hip",j(.106,.039,o.y)]:["cap"+t,.781*j(.129,.226,U(o.x))*j(.151,.288,o.y)])}n.piece("body",t=>{const s=t.frame(0,.191,-.158,N(.152,0,0));Bo(s,0,0,0,.0241,e.seam,!0),s.rod(y(0,-.023,0),y(0,-.041,0),.0027,.0021,"metal",gc,6),s.ball(0,-.051,0,.0079,.013,.007,"metal",Do,11)})}function wp(n,e){const t=n.role==="hunter",s=se(t?184:1496),o=t?4139553:9466445,i=t?5455150:7957856;n.piece("body",a=>{const r=(p,f)=>j(.237,.861,U(p))*k(f*P),c=(p,f,u,b=0)=>{const m=G*p-P+.114,g=k(m),v=T(m),w=v*.5+.5,z=.0031*k(7*m+f*27)+.0041*T(13*m-7*f)+.0084*T(31*f+m)+.0033*k(41*f+3*m),x=j(.031,.972,f),M=g*(t?.68:.16),S=.094+z+.009*k(3*m)+.003*w,q=.293-.036*M+.013*k(4*m)+.008*k(m*14),F=.208+.013*w+.041*v*v-.081*M+.017*k(4*m-.78),A=.174+.006*w+.008*k(3*m+1.86),L=z*.693+b+.017*k(f*P)+.008*r(g,f),C=(t?.007:.003)*k(33*m+f*2.1),B=k(P*f*.5);return u.set((R(S,q,B)+L)*g,.416+.021*v+.009*k(4*m)-x*(.427+.024*v-F+C)+z*.633-.019*M+.021*r(g,f),(R(.118,A,B)+L)*v),u};a.patch("linen",i,64,21,c,1.81,.44,(p,f)=>.84+.13*T(27*f)+.15*k(18*p-7*f));const l=(p,f,u)=>c(p,.824+.176*f,u,.00271);a.patch(t?"leather":"ivory",t?5584672:9273446,64,5,l,2.3,.29);for(const p of[.019,.249,.899,.993])Je(a,l,0,p,1,p,64,.0021,o);for(let p=0;p<(t?774:67);p++){const f=t?s():p/67,u=t?.468+.52*s():.967,b=c(f,u,y(),.0026),m=y(b.x,0,b.z).normalize(),g=t?.022+.035*s():.019+.013*s(),v=b.clone().addScaledVector(m,.006+s()*.014);v.x+=s()*.014-.007,v.y-=g;const w=b.clone().lerp(v,.58).addScaledVector(m,.006);a.tube([b,w,v],t?[.0038,.0023,9e-5]:[.0023,.0037,.0013],t?"hair":"binding",K(t?s()<.19?9008210:5256745:9596752,.59+.76*s()),3)}const h=c(.011,.604,y(),.0084),d=a.frame(h.x,h.y,h.z,-.19);if(d.ball(0,0,0,.024,.024,.007,"metal",e.seam,12),d.ball(0,0,-.004,.015,.015,.009,"metal",t?5653040:6455669,10),!t){Sh(d,y(0,-.012,-.011),.094,7947060,8);for(let p=0;p<17;p++){const f=.164+p*.0043;a.rod(c(f,.795,y(),.004),c(f+.002,.847,y(),.004),.00112,.00129,"binding",13021319,4)}}},a=>[a.x<0?"capL":"capR",.73*j(.111,.29,U(a.x))])}function kp(n,e){n.piece("body",t=>{const s=t.frame(0,.202,.201,N(.137,0,.061)),o=se(1967);s.loft([[-.183,.103,.064],[-.164,.157,.079],[-.097,.173,.093],[.078,.162,.094],[.164,.112,.081],[.17,.002,.003]],"linen",7824453,23,(i,a,r)=>(i.z+=k(11*a+r)*.012,.66+o()*.39));for(const i of[-1,1]){const a=new Et([y(i*.111,.015,.276),y(i*.111,.224,.298),y(i*.112,.358,.223),y(i*.136,.326,.132),y(i*.137,.37,.069),y(i*.135,.385,-.028),y(i*.122,.329,-.096),y(i*.113,.235,-.121),y(i*.135,.132,-.086),y(i*.164,.073,-.026),y(i*.168,.066,.065),y(i*.117,.04,.189),y(i*.111,.015,.276)]),r=(c,l,h)=>{h.copy(a.getPoint(l)),h.x+=i*(c-.5)*.034,h.z+=.005*(c-.5)*T(l*G)};t.patch("hide",12625285,4,39,r,.38,1.2);for(const c of[.038,.967])Je(t,r,c,0,c,1,39,.0026,e.hide)}for(const i of[-.119,-.091,.039,.069])s.frame(0,i,0,N(.061,0,i*.48)).ring(0,0,0,.177,.103,.007,"binding",9991504,21,5)})}const Ti=16,Fi=7,$t=Ti+1,ro=$t*(Fi+1),jo=.089,F1=-.333,Mh=1.713,zp=y(),ra=y(),ca=y(),Zo=y(),Sp=new Yt,Mp=y(),Bn=y(),vc=y(),Nt=y(),F0=y(),_s=new Ve,jh=n=>"fold"+n,qh=n=>n<ro?-1:1;function Th(n){const e=D((.151-n)/.411);return[.154+.069*e,.129+.045*e]}function Fh(n){const e=qh(n),t=n%ro,s=t%$t/Ti,o=Math.floor(t/$t)/Fi,i=R(jo,F1,o),a=(2*s-1)*Mh,[r,c]=Th(i);return y(e*r*k(a),i,e*c*T(a))}function jp(n,e,t){const s=t<0?0:ro,o=n.ids.size;for(let a=s;a<s+ro;a++){const r=Fh(a);n.joint(jh(a),"hip",r.x,r.y,r.z)}const i=n.joints.get("hip").pos.y;for(let a=e;a<n.geo.start;a++){const[r,c,l]=zp.fromArray(n.geo.p,a*3).toArray(),[h,d]=Th(c-i),p=Ee(t*r/h,t*(l-.004)/d),f=D(.5+.5*p/Mh)*Ti,u=D((jo-c+i)/(jo-F1))*Fi,b=Z(Ti-1,Math.floor(f)),m=Z(Fi-1,Math.floor(u)),g=o+m*$t+b,v=a*4,w=f-b,z=u-m;n.indices[v]=g,n.indices[v+1]=g+1,n.indices[v+2]=g+$t,n.indices[v+3]=g+$t+1,n.weights[v]=(1-w)*(1-z),n.weights[v+1]=w*(1-z),n.weights[v+2]=(1-w)*z,n.weights[v+3]=w*z}}class yc{hip=y();axis=y();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const o=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=o.length(),o.normalize(),this.bend=D(Ee(-o.z,-o.y),-1.68,1.927),this.flex=Ee(o.x,ee(o.y,o.z))}drape(e,t,s,o){const i=this.bend*s<0?R(.934,.978,t):R(.164,.331,t),a=.5*this.bend*i,r=.5*this.flex*(.81+t*.113);return _s.set(k(a)*T(r),-k(a)*k(r),k(r)*T(a),T(r)*T(a)),o.copy(e).sub(this.hip).applyQuaternion(_s).add(this.hip)}collide(e,t,s){const o=D(Nt.copy(e).sub(this.hip).dot(this.axis),0,this.length);Nt.addScaledVector(this.axis,-o);const i=Nt.lengthSq(),a=.097+.016*j(.011,.109,o)+.003*j(.24,.41,o);if(i>.18*.18)return;const r=Mp.copy(t).sub(this.hip);r.addScaledVector(this.axis,-D(r.dot(this.axis),0,this.length));const c=r.lengthSq();if(c<.177*.177&&c>1e-5){r.normalize();const h=r.dot(Nt),d=R(.887,.31,j(.131,.177,st(c)))*a;if(h<d){const p=(d-h)*s;e.addScaledVector(r,p),Nt.addScaledVector(r,p)}}const l=Nt.lengthSq();l>=a*a||l<1e-7||e.addScaledVector(Nt,(a/st(l)-1)*s)}}function xc(n,e,t){const s=e%$t,o=Math.floor(e%ro/$t);return ra.subVectors(n[s===Ti?e:e+1].p,n[s===0?e:e-1].p).normalize(),ca.subVectors(n[o===0?e:e-$t].p,n[o===Fi?e:e+$t].p),Zo.crossVectors(ra,ca),Zo.lengthSq()<1e-10?t.identity():(Zo.normalize(),ca.crossVectors(Zo,ra),t.setFromRotationMatrix(Sp.makeBasis(ra,ca,Zo)),t)}const qp=[[-27,-10,-19,0,0,0,0,0,0],[-27,-12,21,0,0,0,0,0,0],[-44,-177,-2,-26,88,2,-77,-8,-3],[-32,-174,-21,-36,89,-4,-82,-18,-5],[-59,-161,22,-15,74,4,-55,0,-2],[-52,-107,-57,-28,27,42,-13,-17,5],[-47,-173,-1,-17,84,2,-72,2,-2],[-14,-123,22,-14,6,-1,-2,-3,0],[-30,-116,40,-4,4,-2,0,-3,0],[-35,-78,-39,-14,-4,18,0,0,0]];class Tp{previousLift=[0,0];clearance(e,t,s){const{body:o}=e.b,i=e.b[`upper${t}`],a=e.b[`fore${t}`],r=e.b[`hand${t}`],c=s>0?e.mat.uniforms.uGrasp.value.x:e.mat.uniforms.uGrasp.value.y,l=c*(1-c),h=Bn.copy(r.position).applyQuaternion(a.quaternion).add(a.position).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(o.quaternion).add(o.position);if(h.y>.29||h.z<-.56||h.z>.48)return 0;_s.copy(o.quaternion).multiply(i.quaternion).multiply(a.quaternion).multiply(r.quaternion);const d=s>0?this.r.axis.x:-this.l.axis.x;let f=.203*j(.17,.51,d)*j(.303,.028,h.y)*j(.558,.341,U(h.z))*j(.512,.328,s*h.x);for(const[u,b,m,g,v,w,z,x,M]of qp){F0.set((u+g*c+z*l)*s,b+v*c+x*l,m+w*c+M*l).multiplyScalar(.001).applyQuaternion(_s).add(h);const S=s*F0.x;if(S<.048||F0.y>.186)continue;const q=D(.478-F0.y,.314,.742);for(const{p:F}of this.nodes){const A=s*F.x-S+.018;if(A<=f*q)continue;const L=F0.z-F.z,C=F0.y-F.y,B=L*L+C*C;if(B>=.015625)continue;const E=A-12.6*B;E<=0||(f=V(f,E/q*j(.015625,.004,B)))}}return Z(.348,f*1.059)}clearHands(e,t){if(e.mood!=="idle"||e.guard||e.walk<.04||t<=0){this.previousLift.fill(0);return}const s=e.b.body;for(let o=0;o<2;o++){const i=o===0?"L":"R",a=o===0?-1:1;if(a>0&&e.carry.progress>0&&e.carry.progress<1){this.previousLift[o]=0;continue}const r=this.clearance(e,i,a),c=this.previousLift[o]=V(r,this.previousLift[o]*Math.exp(-t*15));c<1e-4||(F0.set(0,0,1).applyQuaternion(_s.copy(s.quaternion).invert()),_s.setFromAxisAngle(F0,a*c),e.b[`upper${i}`].quaternion.premultiply(_s))}}nodes=[];edges=[];l=new yc;r=new yc;last=-1;constructor(){for(let e=0;e<2*ro;e++){const t=Fh(e),s=e%$t,o=Math.floor(e%ro/$t),i={p:t,v:y(),rest:t.clone(),goal:t.clone(),inv:new Ve,edge:j(.128,.209,U(t.x)),weight:j(jo,-.106,t.y),blend:j(-.201,.201,t.x)};this.nodes.push(i);const a=(r,c)=>{const l=this.nodes[r];this.edges.push({a:i,b:l,len:i.p.distanceTo(l.p),stiffness:c})};s&&a(e-1,.338),o&&a(e-$t,.369),s>1&&a(e-2,.143),o>1&&a(e-2*$t,.169)}for(let e=0;e<this.nodes.length;e++)xc(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){const{b:o,animTime:i}=e,a=this.nodes,r=t<=0||this.last<0||Math.abs(i-this.last)>.162;this.last=i,this.l.update(o,"L"),this.r.update(o,"R");const c=D(e.walk+.58*e.air+s),l=j(1,6.7,e.speed),h=D(e.turnSpeed,-4,4),d=(.014+.061*l)*c+.097*s,p=k(i*3.71)+.44*T(i*5.13),f=Z(.054,V(0,t)),u=r?1:V(1,Math.ceil(f*90)),b=f/u;for(let m=0;m<a.length;m++){const g=a[m],v=g.rest,w=g.goal,z=qh(m),x=g.weight,M=D((jo-v.y)/(jo-F1));this.l.drape(v,g.edge,z,Bn),this.r.drape(v,g.edge,z,vc),w.lerpVectors(Bn,vc,g.blend).lerp(v,1-x);const S=M*M,q=k(5*i+17*v.x-4*M+z*.63)+.54*k(7.16*i+56*v.x-1.35*M);w.z+=S*((z<0?.27:1)*d+.0052*p+(.0026+.009*c)*q),w.x+=S*((.0062+.0049*c)*p+h*(z<0?.008:-.016)),w.y+=S*(.0026*q+V(0,z*d*.48)),r&&(g.p.copy(w),g.v.setScalar(0))}for(let m=0;m<u;m++){if(!r)for(const{p:g,v,weight:w,goal:z}of a){const x=43-21*w;v.addScaledVector(Nt.subVectors(z,g),b*x*x).multiplyScalar(1/(1+1.04*b*x)),g.addScaledVector(v,b)}for(let g=0;g<3;g++){for(const{a:v,b:w,len:z,stiffness:x}of this.edges){const M=Nt.subVectors(w.p,v.p).length();if(M<1e-6)continue;const S=D(M,z*.836,z*1.145);if(S===M)continue;const q=.5*(M-S)*R(x,.899,j(1.12,1.89,M/z))/M;v.p.addScaledVector(Nt,q*v.weight),w.p.addScaledVector(Nt,-q*w.weight)}for(const{p:v,v:w,weight:z,goal:x,rest:M}of a){if(z<.01)continue;const S=.014+.066*j(.06,-.29,M.y);Nt.subVectors(v,x),Nt.lengthSq()>S*S&&v.copy(x).add(Nt.setLength(S)),F0.copy(v),this.l.collide(v,x,z),this.r.collide(v,x,z),!r&&F0.distanceToSquared(v)>1e-6&&w.multiplyScalar(.73)}}}for(let m=0;m<a.length;m++){const g=a[m],v=o[jh(m)];v.position.copy(g.p),xc(a,m,v.quaternion).multiply(g.inv)}}}const Fp=5987430,Ah=8878186,wc=5063225,kc=8155744,zc=15921129,qo=(n,e)=>Math.exp(-(n*n)/(e*e));function xs(n,e){const t=D(e)*(n.length-1),s=Math.min(n.length-2,Math.floor(t)),o=t-s,i=n[Math.max(0,s-1)],a=n[s],r=n[s+1],c=n[Math.min(n.length-1,s+2)];return a+.5*o*(r-i+o*(2*i-5*a+4*r-c+o*(3*(a-r)+c-i)))}function Ap(n){const e=new Et([y(.104,.258,.14),y(.126,.297,.108),y(.141,.334,.079),y(.15,.361,.042),y(.15,.369,.009),y(.146,.364,-.031),y(.14,.35,-.065),y(.126,.334,-.095),y(.091,.311,-.131),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.105),y(-.151,.031,-.074),y(-.164,-.008,-.009)]),t=e.getLength(),s=(i,a,r,c=0)=>{const l=e.getPointAt(a),h=e.getTangentAt(a),d=y(.6*D(l.x/.17,-1,1),j(.214,.353,l.y)*j(.139,.036,U(l.z)),D(l.z/.068,-1,1)),p=y().crossVectors(h,d).normalize(),f=y().crossVectors(p,h).normalize(),u=c+.003*k(i*P)+67e-5*k(a*P*15+i*2);return r.copy(l).addScaledVector(p,.035*(i-.5)).addScaledVector(f,u)},o=Math.ceil(t/.007);n.patch("hide",K(16777215,1.26),8,o,s,.17,.97,(i,a)=>.81+.153*k(P*i)+.074*T(a*31));for(const i of[.03,.97]){n.tube(Array.from({length:o+1},(c,l)=>s(i,l/o,y())),.0018,"binding",6309428,5);const a=Math.round(t/.008),r=i<.5?.112:.888;for(let c=0;c<a;c++)n.rod(s(r,(c+.03)/a,y(),.001),s(r,(c+.64)/a,y(),.001),71e-5,57e-5,"binding",9926487,3)}}function Pp(n){j1(n),n.piece("body",e=>{q1(e),Ap(e);const t=e.frame(.074,.292,-.15,N(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",kc),t.box(0,s*.021,0,.039,.004,.005,"metal",kc),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*j(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",j(.082,.143,e.x)*j(.257,.355,e.y)]:null)}function Lp(n){n.piece("body",e=>{const t=se(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let i=0;i<6;i++){const a=i*1.53,r=(l,h,d)=>{const p=G*l,f=-.038+.015*i+.012*k(p+a)+.007*k(p*3+a)+.036*(h-.5),u=.0042*k(P*h)+.0024*k(p*3+h*8+a)+.0011*T(p*23+6*h+a);d.set((.172+.0012*i+u)*k(p),f,(.141+.0011*i+u)*T(p))};e.patch("trouser",K(13684686,.89+.21*t()),49,6,r,.92,.34,(l,h)=>.57+.46*k(h*P));const c=Array.from({length:51},(l,h)=>{const d=y();return r(h/50,.05,d),d});e.tube(c,.0016,"binding",K(wc,.62+t()*.46),4)}const s=e.frame(.058,.002,-.148,N(-.097,-.114,.062)),o=se(16511);for(const i of[-1,1]){const a=new Et(i>0?[y(.094,.017,.079),y(.041,.011,.021),y(.003,.024,-.003),y(-.024,.013,-.009),y(-.018,-.008,-.026),y(.005,-.012,-.025),y(.019,-.004,-.003),y(.014,-.026,.026)]:[y(-.079,-.014,.043),y(-.039,-.007,.009),y(-.015,.003,.009),y(.011,.008,-.004),y(.023,.017,-.017),y(.007,.017,-.031),y(-.005,.002,-.033),y(-.009,-.02,-.011),y(-.015,-.037,.031)]),r=(c,l,h,d=0)=>{const p=a.getPoint(l),f=a.getTangent(l),u=y(.23*T(l*6),i*.37*T(7*l),-1).normalize(),b=y().crossVectors(f,u).normalize();u.crossVectors(b,f).normalize();const m=.035*(1-.32*k(P*l))+.0041*k(13*l),g=.006*k(P*c)+.00176*k(17*c+1.82*l)+83e-5*k(43*c-8*l),v=i*(.44*k(l*6)+.171*k(l*11));return b.applyAxisAngle(f,v),u.applyAxisAngle(f,v),h.copy(p).addScaledVector(b,(c-.5)*m).addScaledVector(u,g+d)};s.patch("wrap",i>0?12170675:11184293,13,31,r,.103,.637,(c,l)=>.64+.264*k(l*P)+.082*k(c*28+l*2.1));for(const c of[.019,.97]){s.tube(Array.from({length:32},(l,h)=>r(c,h/31,y(),1e-4)),.00121,"binding",4471861,4);for(let l=0;l<13;l++){const h=o()*.8+.07,d=r(c,h,y());s.rod(d,d.clone().add(y(.002*i,-.007*o(),-.002)),4e-4,1e-4,"binding",5851200,3)}}}},e=>["hip",.82*j(.057,-.065,e.y)]),n.piece("strap",e=>{const t=se(484);for(const s of[-1,1]){const o=(i,a,r)=>{const c=s>0?.187:.221;r.set((i-.5)*(.044+.002*k(37*a))+s*a*.023+.005*k(6*a+5*i),-a*c+.007*k(7*i)*a**6,-.018-.006*a+.009*k(12*i+a*3.2)+.003*s+.0019*a*k(28*a+6*i))};e.patch("wrap",10196625,12,21,o,.167,.838,(i,a)=>.83+.171*k(14*i+a)-.193*a);for(const i of[.026,.969])e.tube(Array.from({length:22},(a,r)=>{const c=y();return o(i,r/21,c),c}),.0013,"binding",5327165,3);for(let i=0;i<27;i++){const a=y();o(t(),1,a),e.rod(a,a.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",K(wc,.72+t()),4)}}})}function Cp(n){const e=se(7522);for(const t of[-1,1]){const s=n.geo.start;n.piece("hip",o=>{const i=(r,c,l)=>{const h=(r-.5)*P*(.755+.292*(2*r-1)**4),d=U(k(h)),p=1-c,f=.0051*k(32*r+1.63*c)+.0028*T(67*r-2.3*c)+.0031*T(52*r*c*.49),u=p**8*(.0013*T(99*r)+9e-4*k(127*r)+.0017*T(27*r)),b=.151-p*(t<0?.412-.036*r:.425-.014*d)+u,m=.153+p*.068,g=.129+p*.046;l.set(t*k(h)*(m+f*p),b,t*(g*Math.sign(T(h))*U(T(h))**.76+f*.61)+p*.007)};o.patch(t<0?"hemFront":"hemBack",zc,55,27,i,1,1,(r,c)=>.82+.14*k(r*20+c*3)+.133*(1-c));const a=(r,c)=>{const l=y();return i(r,c,l),l.z+=.0019*t,l};o.tube(Array.from({length:68},(r,c)=>a(c/67,.01)),.0021,"binding",5591114,4);for(let r=0;r<147;r++){const c=e(),l=a(c,0);o.rod(l,l.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",K(Fp,.58+e()*.96),3)}for(const r of[.012,.988]){const c=Array.from({length:24},(l,h)=>a(r,h/23));o.tube(c,.002,"binding",4539201,4)}if(t===-1){o.patch("hemBack",K(zc,.76),15,24,(c,l,h)=>{i(c*.304,l,h),h.y-=.069*(1-l),h.x-=.0036,h.z+=.0067},.56,.79);for(const c of[.238,.251]){const l=Array.from({length:36},(h,d)=>{const p=a(c,d/35);return p.z-=9e-4,p});o.tube(l,.0015,"binding",c<.25?4736586:5722711,4)}const r=(c,l,h=0)=>{const d=a(.67+.189*c+.008*l,.092+.214*l+.008*c);return d.z-=h+.0017,d.x-=h*.51,d};o.patch("hemBack",14144465,12,9,(c,l,h)=>{h.copy(r(c,l))},.46,.38);for(const c of[0,1])for(const l of[!0,!1])for(let h=0;h<8;h++){const d=(h+.14)/8,p=(h+.62)/8,f=c?.969:.035,u=c?1.02:-.009,b=l?r(d,f,.0015):r(f,d,.0015),m=l?r(p,u,3e-4):r(u,p,3e-4);o.rod(b,m,.00106,78e-5,"binding",K(Ah,.82+.75*e()),3)}}}),jp(n,s,t)}}function Rp(n,e){const t=gt(e),s=se(t>0?782:971);T1(n,e),n.piece("fore"+e,o=>{const i=(r,c,l)=>{const h=G*r+t*P*.5,d=.0019*k(31*c+1.78*k(h+3*c))+.0015*T(59*c+T(h)),p=.0336+.01067*c-.0014*k(c*P)+d*.66;l.set(p*k(h),-.274+.149*c+.0043*T(h*2+c),p*1.12*T(h))};o.patch("wrap",8744287,31,23,i,1,1,(r,c)=>1-.36*qo(c,.024));for(let r=0;r<6;r++){const c=(h,d,p)=>{const f=G*h+P/2*t,u=D((r+.17+.461*k(f+r*2)+d*.882)/6,0,1);i(h,u,p);const b=.00191+28e-5*r+.00118*k(P*d)+.001*T(11*f+r);p.x+=k(f)*b,p.z+=T(f)*b};o.patch("hide",K(14997964,.885+.233*s()),28,4,c,1,.39,(h,d)=>.72+.27*k(P*d));const l=Array.from({length:29},(h,d)=>{const p=y();return c(d/28,.081,p),p});o.tube(l,.00121,"binding",5259570,4)}for(const r of[0,1]){const c=(l,h,d)=>{i(l,r,d);const p=1+.099*k(h*P)-.266*j(.4,1,h);d.x*=p,d.z*=p,d.y+=(r?1:-1)*(.0017+.0033*k(P*h))};o.patch("hide",13287345,33,6,c,1,.12,(l,h)=>.57+.24*k(P*h),r===0)}const a=(r,c,l)=>{const h=.768+.16*r+.059*k(c*P),d=.327+.163*c-.025*r;i(d,h,l);const p=G*d+t*P*.5,f=.0039+.0013*k(P*r)+.0024*k(P*c);l.x+=f*k(p),l.z+=f*T(p)};o.patch("hide",14735824,7,11,a,.163,.406,(r,c)=>.64+.26*k(r*P));for(const r of[.019,.991]){const c=Array.from({length:12},(l,h)=>{const d=y();return a(r,h/11,d),d});o.tube(c,.00124,"binding",5784372,4)}},o=>o.y>-.048?["upper"+e,j(-.045,.063,o.y)]:null),qs(n,e==="R"?2:3),qs(n,e==="R"?4:5)}function Dp(n,e){const t=gt(e),s=se(t>0?181:295);n.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,a,r)=>{const c=G*i+P/2*t,l=.88+.086*j(.016,.28,a)-.053*j(.55,.92,a),h=xs([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],a),d=j(.72,.17,a),p=.002*k(c*8-4*a)+.003*k(c*6+a*1.27)+.0039*d*k(58*a+3.3*c+k(c*3))+d*.0023*k(79*a-2*c-a*7),f=-.581+a*.671+.0045*d*T(c*3+4*a);r.set((h+p)*k(c)*l,f,(h*1.068+p)*T(c)-.018*qo(f+.43,.13))},1,1,(i,a)=>.95+.032*k(a*64+3*i)-.24*j(.4,.74,a))},o=>o.y>-.058?["hip",j(-.058,.079,o.y)]:o.y<-.317?["shin"+e,j(-.33,-.518,o.y)]:null),n.piece("shin"+e,o=>{const i=(a,r,c)=>{const l=G*a,h=.043+.021*j(0,1,r)+.0031*k(r*50+1.6*T(l)+1.05*k(l+4*r))+.001*k(l*7+r);c.set(h*k(l),-.448+.316*r+.007*T(l*2+4.7*r),(h+.002)*T(l)+.008*(1-r))};o.patch("wrap",16775154,36,36,i,1,1,(a,r)=>.89+.096*k(24*r+a*4)-.13*qo(r,.13)-.14*qo(r-1,.038));for(let a=0;a<6;a++){const r=a%2===0,c=.078+a*.162,l=(h,d,p)=>{const f=D(c+.089*(d-.5)+.052*k(G*h+(r?.36:3.1)+t*.3));i(h,f,p);const u=G*h,b=.002+.001*k(d*P);p.x+=k(u)*b,p.z+=T(u)*b};o.patch("wrap",K(16774899,.93+.28*s()),34,4,l,.81,.14,(h,d)=>.76+.23*k(P*d)),o.tube(Array.from({length:33},(h,d)=>{const p=y();return l(d/32,.015,p),p}),.0012,"binding",Ah,3)}for(const a of[.01,.99]){const r=Array.from({length:41},(c,l)=>{const h=y();return i(l/40,a,h),h});o.tube(r,.003,"binding",a>.5?7431507:5523258,5)}},o=>o.y<-.33?["foot"+e,.248*j(-.331,-.449,o.y)]:null),Ep(n,e)}function Ep(n,e){const t=gt(e),s=se(t>0?8176:7649);n.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.031),a=(S,q)=>Math.sign(S)*Math.pow(U(S),q),r=(S,q=0,F=0)=>{const A=G*S,L=T(A),C=a(k(A),.767),B=-.059+(.1335+F)*a(L,.82),E=qo(B+.015,.061),O=t*(.0042*E-.0037*qo(B+.148,.048)),I=.055+.0041*j(.016,-.133,B)-.007*E+F,Q=.0118*j(-.144,-.196,B)+.0029*j(.05,.081,B),$=.0037*E*(1-C*t);return y(O+C*I,-.103+Q+$+q,B)},c=[9e-4,2e-4,.0016,.004,.0067,.009,.0119,.014,.0157,.0166,.0178,.0183],l=[-.005,-.0029,-4e-4,2e-4,7e-4,2e-4,.001,7e-4,.0012,7e-4,-3e-4,-.0038],h=[.46,.41,.55,.68,.61,.74,.81,.72,.95,.79,.58,.38],d=(S,q,F)=>{const A=51e-5*k(G*23*S+q*2.3)+82e-5*T(G*7*S);F.copy(r(S,xs(c,q),xs(l,q)+A)),F.y+=36e-5*k(G*12*S+q*4)};i.patch("binding",13219223,54,15,d,.69,.036,(S,q)=>xs(h,q)*(.93+.086*k(G*23*S+q)));for(const S of[.0051,.0119,.016]){const q=Array.from({length:55},(F,A)=>r(A/54,S+67e-5*T(A*G*9/54+S*214),S<.006?0:73e-5));i.tube(q,94e-5,"binding",S<.007?8615266:11707011,3)}const p=y(0,-.1033,-.069);i.patch("binding",10126958,64,7,(S,q,F)=>{F.copy(r(S,.0021,-.002)).lerp(p,q),F.y+=6e-4*k(37*F.z)+48e-5*T(F.x*323)},.69,.18,(S,q)=>.63+.17*k(15*q+10*T(G*S))+.083*q,!0);const f=(S,q)=>Array.from({length:73},(F,A)=>r(A/72,S,q));i.tube(f(.0179,-.0018),.0021,"binding",5391673,5);const u=(S,q)=>r(S,.019-q*.009,36e-5+9e-4*k(P*q)),b=71;for(let S=0;S<b;S++){const q=(S+.05*s())/b,F=K(11968120,.8+.33*s()),A=[u(q,.03),u(q+.084/b,.46),u(q+.15/b,.82)];i.tube(A,[68e-5,.00129,.001],"binding",F,3);const L=r(q,.0045,76e-5),C=r(q+.586/b,.0049,76e-5);i.rod(L,C,91e-5,81e-5,"binding",10851705,4)}const m=[.931,.957,.941,.927,.924,.953,.973,1],g=[.979,.993,.98,.931,.824,.672,.538,.459],v=[-.059,-.059,-.059,-.055,-.046,-.031,-.021,-.012],w=[.015,.018,.032,.045,.053,.067,.079,.106],z=(S,q,F,A=0)=>{const L=S*G,C=j(.04,-.88,T(L)),B=r(S),E=D(q),O=xs(g,E),I=xs(w,E),Q=(.0022*k(36*E+1.9*T(L*3+2*q)+.97*k(5*L))+.00136*k(7*L+q*15)+83e-5*T(14*L-q*30))*k(E*P),$=8e-4*k(8*L)+94e-5*T(4*L),H=k(L),W=T(L),X=j(.63,1,E),_=R(B.x*xs(m,E),H*.0507,X),re=R((B.z+.059)*O+xs(v,E),-.011+W*.0551,X),ie=R(B.y,-.103,j(.26,.84,E))+I+X*(.0083*C+.0053*W*W-.0035)+.0024*k(4*L+q*2.51)*k(P*E),J=A+Q+$*j(.16,.89,E)-.008*j(1,1.079,q);F.set(_+J*H,ie+A*.4+Q*.59-.028*j(1,1.12,q),re+J*W)};i.patch("shoe",15261914,56,23,(S,q,F)=>z(S,q*1.123,F),1,1,(S,q)=>.73+.184*k(P*q)+.069*T(S*G*6+q*8)-.31*j(.895,.98,q));const x=(S,q)=>Array.from({length:57},(F,A)=>{const L=y();return z(A/56,S,L,q),L});i.tube(x(.972,.0014),.0036,"binding",5263442,6),i.tube(x(1,1e-4),.0026,"binding",6183766,5),i.tube(x(.931,.0016),.0012,"binding",9671047,4);for(const S of[-1,1]){const q=(F,A,L,C=0)=>{const B=.25+.224*F-.028*k(P*F),E=.822-.46*(1-(1-F)**1.71)+.021*k(P*F);z(.5+S*(.474-B),E+A,L,.0013+C)};i.patch("shoe",14012101,27,3,(F,A,L)=>q(F,(A-.5)*.077,L,7e-4*k(P*A)),.53,.12,(F,A)=>.79+.16*k(A*P));for(const F of[-.04,.04])i.tube(Array.from({length:30},(A,L)=>{const C=y();return q(L/29,F,C),C}),.0015,"binding",5789267,4);for(let F=0;F<21;F++){const A=y(),L=y();q((F+.11)/21,0,A,.00136),q((F+.72)/21,0,L,.00136),i.rod(A,L,77e-5,67e-5,"binding",11773064,3)}}const M=(S,q,F)=>z((S-.5)*.053,.06+.883*q,F,.0014+.0013*k(P*S));i.patch("shoe",13417902,6,19,M,.095,.53,(S,q)=>.806+.144*k(S*P));for(const S of[.121,.889])i.tube(Array.from({length:26},(q,F)=>{const A=y();return M(S,F/25,A),A}),.00123,"binding",8550504,4)},o=>o.y>-.039?["shin"+e,.974*j(-.036,.011,o.y)]:null)}function Bp(n){Pp(n),Cp(n),Lp(n);for(const e of u0)Dp(n,e),Rp(n,e)}const Vp=3682358,Gp=6768176;function Vn(n,e,t,s,o=.046,i=7,a=0,r=[-P,P]){n.loft(e,"linen",t,s,(c,l,h)=>{const d=i*l+c.y*8+a,p=T(d)*.62+T(d*2+k(l*3))*.35+.4*k(3*d+l*2),f=1+o*p,u=e[h][3]||0,b=e[h][4]||0;return c.x=u+(c.x-u)*f,c.z=b+(c.z-b)*f,c.y+=o*.14*T(l*3+c.y*5.1),.91+.12*p-.17*+(h===0)},r)}function Hp(n,e){const t=gt(e),o=n.court?27:14;n.role!=="smith"?gp(n,e):(n.piece("thigh"+e,i=>{Vn(i,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],5130307,o,.093,6,t)},i=>i.y>-.066?["hip",j(-.066,.07,i.y)]:i.y<-.366?["shin"+e,.74*j(-.37,-.514,i.y)]:null),n.piece("shin"+e,i=>{Vn(i,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],5130307,o,.092,6,.5);const a=6177072,r=l=>.054+.019*j(0,.84,l),c=[];for(let l=0;l<=10;l++){const h=l/10,d=r(h)+.006*U(k(h*17.1));c.push([-.431+.326*h,d,d*1.04,0,.014*(1-h)])}Vn(i,c,a,o,.048,6,.13);for(let l=0;l<5;l++){const h=l/4,d=r(h)+.003,p=i.frame(0,-.405+.285*h,.014*(1-h),N(T(l*2.43)*.137,l*.19,(l%2?-.179:.282)*t));p.loft([[-.021,d,d*1.06],[-.015,d+.005,d*1.06+.005],[.013,d+.005,d*1.07+.005],[.022,d,d*1.06]],"binding",K(a,.78+.21*k(l*2)+.18),10,(f,u,b)=>b===0?.53:1),l%3===0&&p.ring(0,-.016,0,d+.004,d*1.1,.006,"leather",K(Gp,.7),14,4)}},i=>i.y>-.067?["thigh"+e,.92*j(-.067,.065,i.y)]:null)),n.piece("foot"+e,i=>{const a=n.masked?2696497:Vp,r=i.frame(0,0,0,-t*.058);r.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,o,(c,l,h)=>(c.y+=.017*j(-.14,-.19,c.z),h===0?.48:.83)),r.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",a,o,(c,l,h)=>(c.y+=.013*j(-.132,-.178,c.z),h===1?.56:1)),r.ring(0,.017,0,.055,.069,.009,"linen",K(a,1.35),o,5);for(let c=0;c<4;c++){const l=-.05-c*.012;r.tube([y(-.046,-.034,l),y(0,.002-.007*c,l-.016),y(.049,-.031,l)],[.004,.005,.004],"linen",6378313,4)}r.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},i=>i.y>-.011?["shin"+e,j(-.014,.054,i.y)]:null)}function Up(n){const e=new dd(n);if(np(e),e.hero)return Bp(e),e;e.role==="smith"?pp(e):bp(e);for(const t of u0)Hp(e,t);return e}const Sc=8482390,Jo=6446682,Op=4339509;function Wp(n){if(!n.hero&&!n.masked&&n.role!=="hunter")return;const e=n.hero||n.role==="stranger",t=n.masked?12427164:15527144,s=n.masked?4727856:5061424,o=n.masked?10047556:Sc;n.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(a,r,c)=>.86+.13*k(3*r));for(const a of n.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[a-.017,.032,.023],[a-.014,.035,.025],[a+.014,.035,.025],[a+.016,.032,.023]],"metal",a<-.8?Jo:o,14),e&&(i.ring(0,a-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,a+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,a,0,.018,.012,"leather",Op),i.ball(0,a,.026,.007,.007,.003,"metal",Sc,6));if(n.hero)for(const a of[-.181,-.545]){i.box(-.003,a,-.029,.041,.04,.029,"leather",4600358),i.loft([[a-.021,.034,.024],[a-.017,.039,.029],[a+.017,.039,.029],[a+.022,.034,.024]],"leather",6308915,18);for(const r of[-1,1])i.ring(0,a+r*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,a,.029,.005,.005,.0027,"metal",10060134,7);for(const r of[-1,1])i.ball(.021*r,a,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const a of[-1,1])i.rod(y(.029*a,-.937,.005),y(.032*a,0,.006),.0021,.0023,"leather",7755849,5)}),n.piece("weapon",i=>{const a=n.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const r=e?16:10,c=(h,d,p)=>{const f=h*G*r,u=-.119+.226*h+(d-.5)*.0165+.0019*k(f*2+.4),b=.0194+.00168*k(P*d)+.0016*k(P*h)+3e-4*T(5*f+d);p.set(b*k(f),u,b*T(f)*.89)};if(i.patch("hide",n.hero?10131093:11832952,r*(e?19:9),5,c,5,.23,(h,d)=>.64+.38*k(d*P)+.04*k(h*56)),e)for(const h of[.11,.93]){const d=Array.from({length:r*18+1},(p,f)=>{const u=y();return c(f/(r*18),h,u),u});i.tube(d,h<.5?87e-5:62e-5,"binding",h<.5?2104345:6312521,4)}for(const h of[-1,1])i.cyl(0,h*.122,0,.022,.018,"metal",Jo,19),i.ring(0,h*.115,0,.021,.022,.0019,"metal",a,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",Jo,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",a,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",a,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",a,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",Jo,24,(h,d)=>(h.y+=.008*(h.x/.088)**2,.82+.13*T(4*d))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",a,16);for(const h of[-1,1])if(i.box(0,-.147,.027*h,.022,.022,.004,"metal",a,N(0,0,P/4)),i.box(0,-.147,.029*h,.015,.015,.0025,"metal",Jo,N(0,0,P/4)),i.ball(0,-.147,.031*h,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const p=i.frame(0,-.144,0),f=[y(d*.014,-.003,.027*h),y(d*.024,.002,.026*h),y(d*.047,.002,.0235*h),y(d*.062,.003,.0196*h),y(d*.079,.005,.012*h)];p.tube(f,.0013,"metal",a,5),p.ball(.032*d,-.004,.025*h,.0024,.0024,.0021,"metal",a,6)}const l=(h,d,p)=>{const f=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][h];return y(f[1]*d,f[0],f[2]*p)};for(let h=1;h<4;h++)for(const d of[-1,1])for(const p of[-1,1])i.panel(l(h-1,0,p),l(h-1,d*.75,p*.46),l(h,d*.75,p*.46),l(h,0,p),"shine",d>0?11253438:7503756),i.panel(l(h-1,d*.75,p*.46),l(h-1,d,0),l(h,d,0),l(h,d*.75,p*.46),"shine",t)}),e&&n.piece("tassel",i=>{const a=n.masked?11279647:7810597;i.tube([y(0,0,0),y(.005,.007,0),y(.015,.011,.002),y(.025,.009,.004),y(.032,.004,.007),y(.037,-.013,.011),y(.043,-.09,.021)],.0033,"binding",a,5);const r=i.frame(.043,-.09,.021,N(-.09,0,0));r.cyl(0,-.008,0,.006,.027,"binding",a,10);for(let c=0;c<8;c++)r.ring(0,-c*.0023,0,.0067,.0067,.0014,"cord",a,10,4);r.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),r.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let c=0;c<18;c++){const l=G*c/18;r.tube([y(.01*T(l),-.052,.01*k(l)),y(.012*T(l),-.09,.013*k(l)),y(.019*T(l),-.132+.017*T(3*l),.017*k(l))],[.0036,.003,.0018],"cord",K(a,.65+.52*k(l)*k(l)),4)}})}function Mc(n,e){return n*e>0?2*n*e/(n+e):0}function Ie(n,e,t){if(e<=n[0][0])return n[0][t];let s=1;for(;s<n.length&&n[s][0]<e;)s++;if(s>=n.length)return n[s-1][t];const o=n[s-2],i=n[s-1],a=n[s],r=n[s+1],c=a[0]-i[0],l=(e-i[0])/c,h=l*l,d=(a[t]-i[t])/c,p=o?Mc((i[t]-o[t])/(i[0]-o[0]),d):0,f=r?Mc(d,(r[t]-a[t])/(r[0]-a[0])):0;return R(i[t],a[t],h*(3-2*l))+c*l*(1-l)*((1-l)*p-l*f)}const bn=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],gn=[1,...bn.slice(1)],Np=[bn,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],gn],Qp=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],gn],Ip=[bn,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],gn],Yp=[bn,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-G+1.36,...gn.slice(2)]],A1=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Ph=[[0,1.828,.419],[.147,.943,1.67],...A1.slice(2)];function $p(n){switch(n){case"light":return Np;case"reverse":return Qp;case"lunge":case"riposte":return Ip;case"wheel":case"burst":return Yp;case"heavy":return A1;case"finish":return Ph}}const jc=y(0,-.303,.001).normalize(),Gn=y(0,-1,0),X0=new Ve,qc=X0.clone(),Hn=X0.clone(),Un=X0.clone(),Tc=X0.clone(),la=y(),On=y(),ha=y(),po=y(),Wn=y(),Fc=y();function Kp(n,e,t){if(e===A1||e===Ph||t<.001)return;const s=n.b,o=n.phase,i=n.mood==="reverse";for(const a of["L","R"]){const r=a==="R",c=r?1:-1,l=r?3:6,h=s[`upper${a}`],d=s[`fore${a}`],p=s[`hand${a}`];la.set(Ie(e,o,l),Ie(e,o,l+1),Ie(e,o,l+2));const f=D(po.subVectors(la,h.position).length(),.113,.5686);po.normalize();const u=j(-.106,.166,la.z);ha.set(c*(.719+.176*u),-.89,.36-u*.552),ha.addScaledVector(po,-ha.dot(po)).normalize();const b=(f*f+.303**2-.266**2)/(2*f);On.copy(po).multiplyScalar(b).addScaledVector(ha,st(V(1e-5,.303**2-b*b))),Wn.copy(po).multiplyScalar(f).sub(On).normalize(),X0.setFromUnitVectors(jc,On.normalize());const m=la.copy(Wn).applyQuaternion(Tc.copy(X0).invert()),g=Math.atan2(-m.x,-m.z);Hn.setFromAxisAngle(jc,-g),X0.multiply(Hn),qc.setFromUnitVectors(Gn,Wn.applyQuaternion(Tc.copy(X0).invert()));const v=j(.23,.495,o)*j(.843,.621,o);Fc.set(-.061*c,-.988,r?-.049:.138*v).normalize(),Un.setFromUnitVectors(Gn,Fc),r||Un.multiply(Hn.setFromAxisAngle(Gn,v*(i?.76:-.58))),h.quaternion.slerp(X0,t),d.quaternion.slerp(qc,t),p.quaternion.slerp(Un,t)}}const qt=()=>new Ve,Nn=y(1,0,0),da=y(0,1,0),A0=y(0,-1,0),Mt=qt(),y0=qt(),ps=qt(),Ba=qt(),x0=qt(),Qn=qt(),P0=y(),In=y(),W0=y(),ei=y(),fo=y(),pa=y(),_p=y(),Yn=y(),fa=y(),ua=y(),ti=y(),Ac=y(),Xp=y(),ma=y(),Zp=y(),$n=new Yt,c0=.332,Vs=Math.hypot(.303,.001),Kn=y(0,-.303,.001).normalize(),Gs=n=>Ba.copy(n.upperR.quaternion).multiply(n.foreR.quaternion).multiply(n.handR.quaternion),ba=n=>{const{upperR:e,foreR:t,handR:s}=n;return _p.copy(Rt).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class Jp{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=qt();wrist=0;tail=y();previous=y();end=y();swing=y();holder=qt();target=qt();bend=qt();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||o)){const r=s?.198:.181,l=(this.progress<c0?this.progress*.095/c0:.095+(this.progress-c0)*(r-.095)/(1-c0))+e;this.progress=D(l<.095?c0*l/.095:c0+(1-c0)*(l-.095)/(r-.095))}else this.progress=D(this.progress+e*(t?1/.586:-1/.753));return this.progress>=c0}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:a}=s;if(!e.sword){this.wrist=0;return}x0.copy(Gs(s)).multiply(a.quaternion);const r=Yn.copy(A0).applyQuaternion(a.quaternion),c=Math.atan2(-r.x,-r.z),l=D(c,-1.49,1.51);this.wrist=t===0?l:ne(this.wrist,l,28,t);const h=D(Math.asin(D(r.y,-1,1)),-.36,.4);o.quaternion.multiply(Mt.setFromAxisAngle(da,this.wrist*.43)),i.quaternion.multiply(Mt.setFromAxisAngle(da,this.wrist*.57)),i.quaternion.multiply(Mt.setFromAxisAngle(Nn,h)),a.quaternion.copy(Gs(s).invert()).multiply(x0)}drawPoint=y();drawLine=y();drawPole=y();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{scabbard:i,weapon:a}=o,r=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:ne(this.fast,r?1:0,43,t);const c=j(c0,.56,s),l=j(.469,.933,s),h=j(.592,.951,s);this.drawWeight=j(0,.174,s)*(1-j(.734,1,s));const d=this.drawPoint.set(0,(.144+c*R(.234,.144,this.fast))*i.scale.y,0).applyQuaternion(i.quaternion).add(i.position),p=pa.copy(ba(o)),f=this.drawPole;f.set(.607,.527,-.35),f.lerp(ti.set(.551,.317,-.427),l);const u=this.drawLine.copy(A0).applyQuaternion(i.quaternion);if(s>=c0&&(d.lerp(p,l),d.addScaledVector(ti.set(.204,.129,-.048),k(P*l)),e.sword)){const m=Gs(o);x0.copy(m).multiply(a.quaternion);const g=fa.copy(A0).applyQuaternion(x0);u.lerp(P0.set(.788,-.119,.573),j(.458,.684,s)).normalize(),u.lerp(g,h).normalize(),Qn.setFromUnitVectors(A0,u),Qn.slerp(x0,j(.812,.997,s)),a.quaternion.copy(m.invert()).multiply(Qn),a.position.copy(Rt).add(ei.subVectors(d,p).applyQuaternion(m)),a.scale.y=R(i.scale.y,1,l)}const b=this.drawWeight;o.upperL.rotation.z-=b*.13,o.upperL.rotation.x-=.284*b,o.foreL.rotation.x+=.431*b,o.body.rotation.y+=.134*k(P*s),o.neck.rotation.y-=.082*k(P*s)}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(Gs(s)),a=this.currentAim.copy(A0).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(D(o.dot(a),-1,1));if(l>c){const h=this.axis.crossVectors(a,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=Mt.setFromAxisAngle(h,l-c);a.applyQuaternion(d),s.weapon.quaternion.premultiply(Ba.copy(i).invert().multiply(d).multiply(i))}}if(a.y<-.28&&this.progress>.72&&e.mood!=="death"){const r=e.socket("weapon",ua.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=k(l),d=T(l),p=(a.x*d-a.z*h)*c,f=(a.x*h+a.z*d)*c,u=e.floor?D(e.floor(r.x+p,r.z+f),e.pos.y-.18,e.pos.y+.38):e.pos.y,b=D((u+.072-r.y)/c,-.974,-.12);if(a.y<b){const g=Math.hypot(a.x,a.z)>.004?Math.atan2(a.x,-a.z):Math.atan2(o.x,-o.z),v=st(1-b*b);fa.set(k(g)*v,b,-T(g)*v);const w=Mt.setFromUnitVectors(a,fa);s.weapon.quaternion.premultiply(Ba.copy(i).invert().multiply(w).multiply(i)),a.copy(fa)}}o.copy(a)}overhead(e,t,s){const o=s*j(.641,.965,this.progress);if(o<=0||!e.sword)return;const i=e.b,a=i.weapon;x0.copy(Gs(i)).multiply(a.quaternion);const r=Yn.copy(A0).applyQuaternion(x0),c=1-j(.087,.723,t),l=j(.595,1,t),h=R(.029,-.064,t)+.056*c,d=.319+c*.354-.221*l,p=-.478+.214*c+.076*l,f=m=>{const g=m?1:-1,v=m?i.upperR:i.upperL,w=m?i.foreR:i.foreL,z=m?i.handR:i.handL,x=pa.set(h,d,p).addScaledVector(r,m?.061:-.061),M=v.position,S=ua.copy(x),q=Xp.copy(m?Rt:z1),F=ti.copy(r).negate(),A=Ac,L=ma,C=this.bend,B=In;for(let I=0;I<12;I++){const Q=ei.subVectors(S,M),$=D(Q.length(),.098,.5686);Q.normalize();const H=W0.set(.753*g,-.62+.2*c,.11);H.addScaledVector(Q,-H.dot(Q)).normalize();const W=($*$+Vs**2-.266**2)/(2*$);if(fo.copy(M).addScaledVector(Q,W).addScaledVector(H,st(V(5e-5,Vs**2-W*W))),B.subVectors(S,fo).normalize(),A.crossVectors(F,B),A.lengthSq()<.008&&A.copy(Zp.set(0,1,0).cross(F)),A.normalize(),L.crossVectors(F,A).normalize(),C.setFromRotationMatrix($n.makeBasis(A,L,F)),I<11){if(P0.copy(q).applyQuaternion(C).negate().add(x),S.distanceToSquared(P0)<1e-10)break;S.lerp(P0,I<2?1:.735)}}y0.setFromUnitVectors(Kn,P0.subVectors(fo,M).normalize()),ps.setFromUnitVectors(A0,B);const E=Mt.copy(ps).invert().multiply(C);E.set(0,E.y,0,E.w).normalize();const O=this.target.copy(ps).multiply(E);v.quaternion.slerp(y0,o),w.quaternion.slerp(Mt.copy(y0).invert().multiply(O),o),z.quaternion.slerp(Mt.copy(O).invert().multiply(C),o)};f(!0),f(!1),a.quaternion.copy(Gs(i).invert()).multiply(x0);const b=pa.set(h,d,p).addScaledVector(r,.061).sub(ba(i)).applyQuaternion(Ba);a.position.addScaledVector(b.clampLength(0,.0015),j(.978,1,o))}beforeArm=qt();beforeFore=qt();beforeHand=qt();carried=qt();tracking=!1;armDir=y();foreDir=y();along=y();normal=y();roll=qt();flex=qt();align(e,t){const s=e.b,{handR:o,foreR:i,upperR:a,weapon:r}=s,c=e.sword;if(!c&&!this.drawWeight){this.beforeArm.copy(a.quaternion),this.beforeFore.copy(i.quaternion),this.beforeHand.copy(o.quaternion),this.tracking=!1,this.along.setScalar(0);return}const l=Gs(s);x0.copy(l).multiply(r.quaternion);const h=Yn.copy(A0).applyQuaternion(x0).negate().normalize(),d=pa.copy(ba(s));c?d.add(ei.subVectors(r.position,Rt).applyQuaternion(l)):(d.copy(this.drawPoint),h.copy(this.drawLine).negate());const p=a.position,f=ti.copy(i.position).applyQuaternion(a.quaternion).add(p);this.drawWeight>0&&f.lerp(this.drawPole,c?this.drawWeight:1);const u=W0.subVectors(f,d);c||u.copy(this.drawPole).sub(d),u.addScaledVector(h,-u.dot(h));const b=u.length();b<.025&&u.set(0,1,0).applyQuaternion(l),u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-5&&u.crossVectors(h,Math.abs(h.x)>.91?da:Nn),u.normalize();const m=this.normal,g=this.along;if(!c||t<=0||g.lengthSq()<.5)m.copy(u);else{m.applyQuaternion(Mt.setFromUnitVectors(g,h));const X=Math.atan2(P0.crossVectors(m,u).dot(h),m.dot(u)),_=R(8.6,19,j(.04,.25,b));m.applyAxisAngle(h,D(X,-_*t,_*t)*j(.008,.112,b))}g.copy(h);const v=Ac.crossVectors(m,h).normalize();m.crossVectors(h,v).normalize();const w=this.roll.setFromRotationMatrix($n.makeBasis(v,m,h)),z=Math.acos(D(ma.set(0,0,1).applyQuaternion(l).dot(h),-1,1));if(c&&(e.mood==="heavy"||e.mood==="finish")){const X=ma.set(0,0,1).applyQuaternion(l),_=this.flex.copy(l).premultiply(Mt.setFromUnitVectors(X,h));w.slerp(_,(1-j(.01,.57,z))*j(.741,.939,this.progress)),m.set(0,1,0).applyQuaternion(w)}if(c&&z<5e-4&&this.drawWeight===0){this.tracking=!1;return}const x=ei.copy(Rt).applyQuaternion(w).negate().add(d).sub(p),M=D(x.length(),.088,Vs+.2654);x.normalize();const S=ua.copy(p).addScaledVector(x,M),q=(M*M+Vs*Vs-.266*.266)/(2*M),F=st(V(1e-5,Vs*Vs-q*q)),A=fo.copy(p).addScaledVector(x,q),L=In.subVectors(f,A),C=P0.copy(S).addScaledVector(m,.266).sub(A);L.addScaledVector(C,.23),L.addScaledVector(x,-L.dot(x)),L.lengthSq()<1e-4&&L.crossVectors(x,Math.abs(x.x)<.93?Nn:da),A.addScaledVector(L.normalize(),F);const B=P0.subVectors(fo,p).normalize(),E=In.subVectors(S,fo).normalize(),O=D(-E.dot(m),-1,1),I=Math.acos(O),Q=.895+.161*Math.abs(E.dot(v));if(I>Q-.095){const X=I-Q,_=I-.5*(X+st(X*X+.009025)),re=W0.copy(E).addScaledVector(m,O);re.lengthSq()<1e-6&&re.copy(h),E.copy(re.normalize()).multiplyScalar(k(_)).addScaledVector(m,-T(_)),B.copy(x).multiplyScalar(M).addScaledVector(E,-.266).normalize()}const H=e.mood==="finish"||e.mood==="heavy"?j(.668,.975,this.progress):0;if(t>0&&this.tracking&&H<.999&&this.progress>.681){const X=(ie,J,de)=>{const oe=D(ie.dot(J),-1,1);if(oe<Math.cos(Z(P,de*t))){const ae=(1-H)*(1-de*t/Math.acos(oe));J.applyQuaternion(Mt.identity().slerp(this.flex.setFromUnitVectors(J,ie),ae))}},_=j(0,.181,this.progress)*j(.63,.283,this.progress);X(this.armDir,B,18.5+_*6),X(this.foreDir,E,29+_*7);const re=D(-E.dot(m),-1,1);if(re<.46){const ie=W0.copy(E).addScaledVector(m,re);ie.lengthSq()<1e-4&&ie.copy(h),E.copy(ie.normalize()).multiplyScalar(.8879).addScaledVector(m,-.46).normalize()}}this.armDir.copy(B),this.foreDir.copy(E);const W=W0.copy(Kn).applyQuaternion(a.quaternion);if(y0.setFromUnitVectors(W,B).multiply(a.quaternion),this.tracking&&t>0){const X=this.carried,_=W0.copy(Kn).applyQuaternion(X);X.premultiply(Mt.setFromUnitVectors(_,B)),X.rotateTowards(y0,t*13.4),y0.copy(X)}if(ps.setFromUnitVectors(W0.copy(m).negate(),E).multiply(w),!c){const X=j(0,c0,this.progress),_=D(this.progress/c0),re=.624*_+.376*X-.033*k(P*_),ie=k(P*re),J=ma.crossVectors(B,E).normalize();y0.setFromRotationMatrix($n.makeBasis(J,W0.copy(B).negate(),ei.crossVectors(J,W0)));const de=j(0,.146,this.progress);a.quaternion.slerp(this.beforeArm,de),i.quaternion.slerp(this.beforeFore,de),o.quaternion.slerp(this.beforeHand,de),a.quaternion.slerp(y0,re-.128*ie),i.quaternion.slerp(Mt.copy(y0).invert().multiply(ps),re+.205*ie),o.quaternion.slerp(Mt.copy(ps).invert().multiply(w),re),a.rotation.z+=.117*ie,this.tracking=!0,this.carried.copy(a.quaternion);return}if(a.quaternion.copy(y0),i.quaternion.copy(y0).invert().multiply(ps),o.quaternion.copy(ps).invert().multiply(w),this.tracking=!0,this.carried.copy(a.quaternion),r.position.copy(Rt),r.quaternion.copy(Mt.copy(w).invert()).multiply(x0),this.progress<.67){const X=d.sub(ba(s)).applyQuaternion(Mt.copy(w).invert());r.position.addScaledVector(X.clampLength(0,.0038),1-j(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,a=e.socket("weapon",ua.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(a)>.81)&&(this.started=!0,this.end.copy(a).addScaledVector(A0,i),this.swing.setScalar(0),this.tail.copy(a));const r=V(1,Math.ceil(t/.009)),c=t/r;for(let h=0;h<r;h++){const d=ti.copy(this.tail).lerp(a,(h+1)/r);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const p=P0.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(p,i),this.swing.addScaledVector(p,-p.dot(this.swing))}this.previous.copy(a),this.tail.copy(a);const l=P0.subVectors(this.end,a).normalize();if(!e.sword){l.y=Z(l.y,-.29);const h=k(e.yaw)*l.z+T(e.yaw)*l.x;h<-.24&&(l.x+=T(e.yaw)*(-.24-h),l.z+=k(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(A0,l)}}const mi=Uint8Array.from(atob(V1.slice(V1.indexOf(",")+1)),n=>n.charCodeAt(0)),Lh=new Map,Pc=new WeakMap,ef=new DataView(mi.buffer),hi=n=>ef.getUint32(n,!0);for(let n=0;n<mi.length;n+=32+hi(n+28)){let e="";for(let t=0;t<12&&mi[n+t];t++)e+=String.fromCharCode(mi[n+t]);Lh.set(e,n)}function tf(n,e){const t=Pc.get(e);if(t)return t;const s=Lh.get(n),o=e.attributes.position.count;if(s===void 0||hi(s+12)!==o||hi(s+16)!==e.index.count)return[e,e,e];let i=s+32;function a(c){const l=o>65535?new Uint32Array(c):new Uint16Array(c);for(let d=0,p=0;d<c;d++){let f=0,u=0,b;do b=mi[i++],f|=(b&127)<<u,u+=7;while(b&128);p+=f>>>1^-(f&1),l[d]=p}const h=new m0;for(const[d,p]of Object.entries(e.attributes))h.setAttribute(d,p);return h.setIndex(new M0(l,1)),h.boundingSphere=e.boundingSphere,h}const r=[e,a(hi(s+20)),a(hi(s+24))];return Pc.set(e,r),r}function sf(n,e,t){const s=tf(t,e.geometry),o=t==="hero";let i=0;const a=new _e;n.figures.push((r,c)=>{if(!e.visible)return;a.setFromMatrixPosition(e.matrixWorld),a.y+=e.scale.y*.98;const l=a.distanceTo(n.cam.position)*r/e.scale.y;if(!c){const h=(o?6.2:4.32)*(i===0?1.074:.926),d=(o?18:13.49)*(i===2?.927:1.073);i=l<h?0:l<d?1:2}e.geometry=s[c?l<12?1:2:i]})}const ga=y(),fs=y();class of{watching;seen=0;wait=0;check=0;observed=!1;active=!1;attention=0;neck=0;gaze=0;elevation=0;eyes=0;glanceY=0;eyesY=0;loose=0;support=0;elapsed=0;side=1;age=0;reset(){this.observed=this.active=!1,this.watching=void 0,this.seen=this.wait=this.check=this.attention=this.eyes=this.eyesY=0,this.neck=this.gaze=this.glanceY=this.elevation=this.loose=this.support=0,this.elapsed=this.age=0,this.side=1}person(e){if(e.zone!=="surface")return;const t=e.actor;let s=4.42,o;ga.copy(t.pos),ga.y+=1.64;for(const{a:i}of e.people.all){if(!i.model.visible||i.opacity<.6)continue;fs.copy(i.pos).sub(ga),fs.y+=1.62*i.model.scale.y;const a=fs.length();if(a<.39||a>3.72||U(fs.y)>1.28)continue;const r=U(We(Ee(fs.x,-fs.z)-t.yaw)),c=a+.83*r-(i===this.watching?.71:0);c>=s||r>1.33||(fs.multiplyScalar(1/a),!(e.world.c.cameraDistance(ga,fs,a)<a-.27)&&(o=i,s=c))}return o}observe(e,t){const{actor:s,battle:o,camera:i}=e;this.observed=!0;const a=!o.threatened&&!o.lock&&!o.current&&!s.sword&&!s.armed&&!s.airborne,r=a&&s.speed<2.34;if(this.check-=t,this.wait-=t,this.age+=t,!r||this.check<=0){this.check=r?.16:0;const b=r&&this.wait<=0?this.person(e):void 0;b!==this.watching&&(this.watching=b,this.seen=0)}const c=this.watching,l=We(i.heading-s.yaw);let h=-D(.62*l,-.787,.787)*j(2.67,1.56,U(l)),d=D(i.pitch*.48,-.31,.258)*j(2.48,1.44,U(l));const p=this.age,f=j(.042,.22,U(k(.97*p)))*j(.15,.51,k(p*.67-.8));if(h+=.157*f*k(.97*p)*j(.92,.215,U(l)),d+=.041*T(1.45*p+.1)*f,c){this.seen+=t;const b=c.pos,m=b.x-s.pos.x,g=b.z-s.pos.z,v=We(Ee(m,-g)-s.yaw),w=Ee(b.y-s.pos.y+1.63*(c.model.scale.y-1)-.025,ee(m,g)),z=j(1.64,1.12,U(v))*j(2.23,1.64,this.seen);h=R(h,-D(v,-1.08,1.08),z),d=R(d,D(w,-.37,.29),z),this.seen>2.24&&(this.wait=4.85+k(p*.37),this.watching=void 0)}const u=a?j(3.21,.115,s.speed):0;this.attention=ne(this.attention,u,a?8:22,t),this.eyes=ne(this.eyes,h,25,t),this.eyesY=ne(this.eyesY,d,26,t),this.gaze=ne(this.gaze,this.eyes,8.35,t),this.neck=ne(this.neck,.81*this.gaze,12.56,t),this.glanceY=ne(this.glanceY,this.eyesY,9,t),this.elevation=ne(this.elevation,.88*this.glanceY,11,t)}begin(e,t){if(this.active=this.observed&&t>0,this.observed=!1,!this.active){this.age&&this.reset();return}const s=e.mood==="idle"&&!e.airborne&&!e.armed&&!e.sword&&!e.guard;s||(this.attention=0);const o=s&&!e.intent&&e.speed<.095;o?this.elapsed+=t:(this.elapsed=0,e.speed>.91&&(this.side=e.movement.progress<.5?1:-1));const i=this.elapsed,a=this.side*Math.tanh(3.7*T(.618*i-.53+.46*k(.534*i)));this.support=ne(this.support,a,3.36,t),this.loose=ne(this.loose,j(.134,.705,i),o?5.51:14.2,t),s||(this.loose=0)}posture(e){if(!this.active)return;const{b:t,animTime:s}=e,o=this.loose,i=o*this.support,a=this.neck*this.attention,r=this.elevation*this.attention,c=k(s*2.14+.205*k(s*.76));t.hip.position.x+=.042*i,t.hip.position.y-=o*(.0105+.0016*c),t.hip.position.z+=.006*i,t.hip.rotation.y-=.066*i-.046*a,t.hip.rotation.z+=.061*i,t.body.rotation.x+=.13*r+o*(.019+.014*c),t.body.rotation.y+=.119*a+.105*i,t.body.rotation.z-=.091*i+.019*a,t.neck.rotation.x+=.31*r-.009*o*c,t.neck.rotation.y+=.323*a,t.neck.rotation.z+=.008*a+.021*i,t.head.rotation.x+=.56*r+o*(-.034+.009*k(s*1.59)),t.head.rotation.y+=.512*a-.039*i,t.head.rotation.z+=.019*a-.017*i}arms(e){if(!this.active||this.loose<.001)return;const{b:t,animTime:s}=e,o=this.loose,i=this.support;for(const a of[-1,1]){const r=a===1?"R":"L",c=.5+.5*a*i,l=.031*k(s*1.59+a*.71)+.014*T(s*2.371-.56*a),h=t[`upper${r}`],d=t[`fore${r}`],p=t[`hand${r}`];h.rotation.x+=o*(.002-.077*c+.067*i*a+l),h.rotation.y+=o*a*(.093+c*.109),h.rotation.z-=o*a*(.019-.043*c)-o*.011*i,d.rotation.x+=o*(.031+.169*c-.019*T(s*1.62+a)),d.rotation.z-=o*a*(.012-.033*c),p.rotation.x+=o*(.022-.094*c),p.rotation.y+=o*a*(.071-.232*c),p.rotation.z+=o*a*(.043+.093*c)}}expression(e){if(!this.active)return;const t=e.mat.uniforms,s=t.uFocus.value,o=this.age,i=this.attention,a=D((this.eyes-this.neck)*.042,-.012,.012),r=D((this.eyesY-this.elevation)*.038,-.008,.008);s.x=R(s.x,a+.081*s.x,i*.865),s.y=R(s.y,r+.086*s.y,i*.865),t.uGrasp.value.x+=this.loose*(.084+.064*this.support+.023*k(1.314*o)),t.uGrasp.value.y+=this.loose*(.112-.073*this.support+.027*T(1.11*o))}}const Va={walk:1.46,jog:3.64,sprint:6.75},af=.896,Ch=3.84,di=6.99,bi=18.41,va=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],nf=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],rf=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],cf=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],Rh=y(1,0,0),p0=()=>new Ve,Dh=(n,e)=>p0().setFromAxisAngle(n,e),lf=new io,d0=(n,e,t)=>p0().setFromEuler(lf.set(n,e,t,"YXZ")),Lc=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),Eh=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],Jr=n=>Ch*Ie(Eh,n,6),hf=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],df=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],pf=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],e1=ee(.43,.019),Bh=ee(.424,.019),Vh=e1+Bh-47e-5,ff=Dh(Rh,-Math.atan2(.019,.43)),uf=Dh(Rh,Math.atan2(.019,.424)),mf=new Yt,t1=y(),_n=y(),s1=y(),D0=y(),Xn=y(),Ms=y(),Zn=y(),Ga=p0(),Jn=p0(),er=p0();function Cc(n,e,t){return _n.subVectors(e,t).normalize(),s1.crossVectors(t1,_n).normalize(),n.setFromRotationMatrix(mf.makeBasis(t1,_n,s1))}function Rc(n){const e=1-2*(n.x*n.x+n.z*n.z),t=2*(n.y*n.z-n.w*n.x);return V(.102*e-.066*t,.103*e+.079*t,.101*e+.151*t,.094*e+.181*t,.091*e+.192*t)}class sn{constructor(e,t=gt(e)){this.s=e,this.d=t}s;d;goal=y();orient=p0();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],a=e[`foot${s}`];Ms.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),D0.subVectors(this.goal,Ms);const r=D(D0.length(),.156,Vh);D0.normalize(),Xn.copy(this.pole).addScaledVector(D0,-this.pole.dot(D0)).normalize(),t1.crossVectors(D0,Xn).normalize();const c=(r*r+e1**2-Bh**2)/(2*r),l=st(V(0,e1**2-c*c));Zn.copy(Ms).addScaledVector(D0,c).addScaledVector(Xn,l),Cc(Ga,Ms,Zn).multiply(ff),Cc(Jn,Zn,this.goal).multiply(uf),o.quaternion.slerp(er.copy(e.hip.quaternion).invert().multiply(Ga),t),i.quaternion.slerp(er.copy(Ga).invert().multiply(Jn),t),a.quaternion.slerp(er.copy(Jn).invert().multiply(this.orient),t)}}const bf=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],gf=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],vf=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function yf(n,e,t,s,o,i,a,r){const{d:c}=i,l=Wt(1+e+(c>0?0:.5)),h=R(R(.614,.309,t),.206,s),d=D((l-h)/(1-h)),p=d>0,f=l/h,u=r*h,b=R(.432,.342,t)-.026*s,m=Ae=>R(R(Ie(bf,d,Ae),Ie(gf,d,Ae),t),Ie(vf,d,Ae),s),g=m(1);let v=p?b-1+g:b-f,w=p?m(3):R(R(.225,.076,t),-.052,s)*j(.29,0,f)-R(R(.85,.959,t),1.1,s)*j(R(.65,.43,t),1,f);const z=Z(1,U(n.dirX)),x=n.dirX,M=n.dirZ;i.stepWeight=ne(i.stepWeight,j(.038,.324,n.speed),7.2,o);const S=V(n.walk,i.stepWeight),q=.135+a*.101,F=.083-.032*t-.007*s+.038*z+.096*a,A=k(d*P)*(.027+z*.052),L=u*S,C=v*L;let B=c*R(q,F+A,S)+x*C,E=c*(.061+.134*a)*(1-S)-M*C;const O=m(2)*S,I=k(n.yaw),Q=T(n.yaw),$=!p&&S>.24&&!n.airborne;let H=-c*(.104+.14*a)-.47*x*(.72+.28*M)*S;const W=i.on&&$,X=n.pos.x+Q*B-I*E,_=n.pos.z+I*B+Q*E;if(W){const Ae=i.wx-X,fe=i.wz-_,Se=ee(Ae,fe),Y=(1-j(.282,.512,Se))*j(.122,.276,S)*j(1.07,.895,f);B+=(Ae*Q+fe*I)*Y,E+=(fe*Q-Ae*I)*Y,H+=D(We(i.lockAngle+n.yaw-i.lockYaw-H),-.893,.893)*Y}const re=$&&!i.on&&(n.drive<-.2?l>h*.36:l<h*.64);$&&!W&&(i.wx=X,i.wz=_,i.lockYaw=n.yaw,i.lockAngle=H),i.planted=re,i.on=$,i.phase=l,w*=S*(1-z*.61);const ie=w>0?.064:-.182,J=.102*k(w)+ie*(1-T(w));B+=J*k(H),E+=J*T(H);const de=n.floor;let oe=0,ae=0;if(de){const Ae=n.pos.x+Q*B-I*E,fe=n.pos.z+I*B+Q*E,Se=n.yaw-H,Pe=k(Se),Y=T(Se),le=de(Ae,fe)-n.pos.y,ge=D(de(Ae+Pe*.181,fe-Y*.181)-n.pos.y,-.24,.32),De=D(de(Ae-Pe*.071,fe+Y*.071)-n.pos.y,-.24,.32),He=D(V(le,ge*.28+De*.72),-.235,.27);i.level=o===0?He:ne(i.level,He,p?20:48,o),oe=D(Math.atan2(ge-De,.252),-.41,.43),ae=D((de(Ae+Y*.056,fe+Pe*.056)-de(Ae-Y*.056,fe-Pe*.056))*7,-.29,.29)}const qe=1-.76*k(d*P),Fe=.105*T(w)+ie*k(w)+O+i.level+.012*S*k(d*P);i.toe=w,i.goal.set(B,Fe,E),i.orient.copy(d0(w+oe*qe,H,ae*qe)),i.pole.set(c*(.154+.25*a)+x*.65,-.02,-1).normalize()}const Dc=(n,e,t)=>R(R(1.548*D(.19+.81*n/Va.walk,.24,1),2.38,e),3.68,t),xf=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],wf=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],kf=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],Ec=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class zf{repose=new of;feet=[new sn("L"),new sn("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[p0(),p0()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.repose.reset(),this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.pivotShift=this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+We(this.endYaw-this.startYaw)*j(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const a=Ms.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),r=i.goal.x-s.position.x-a.x,c=i.goal.z-s.position.z-a.z,l=i.goal.y+st(V(.045,Vh**2-r*r-c*c))-a.y;(i.on||i.toe>-.57)&&(o=Z(o,l))}s.position.y=R(s.position.y,V(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=k(e.yaw),i=T(e.yaw),a=e.pos.x-this.brakingPos.x,r=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,d=c===this.stopFirst,p=d?D(this.coasting/.161):D((this.coasting-.142)/.166),f=j(0,1,p),u=this.plantedPos[c],b=h*(.135+s*.101),m=h*(.061+.134*s),g=e.pos.x+i*b-o*m,v=e.pos.z+o*b+i*m,w=e.floor?D(e.floor(g,v)-e.pos.y,-.24,.246):0,z=ee(b-u.x,m-u.z),x=k(p*P)*D(z*.36,.026,.104);l.goal.set(R(u.x-a*i-r*o,b,f),R(u.y-e.pos.y+this.brakingPos.y,.105+w,f)+x,R(u.z+a*o-r*i,m,f)),l.orient.copy(this.plantedRot[c]).slerp(d0(0,-h*(.104+.14*s),0),f),l.on=p<.01,l.planted=!1,l.toe=0,p===1&&this.coasting-t<(d?.161:.308)&&z>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;shoulderPhase=0;incoming=0;pivotShift=0;beforeYaw=0;stepOrigin=[y(),y()];stepRot=[p0(),p0()];pivotGap=0;heelPivot=!1;hipStart=.945;pivotTime=0;pivotPoint=y();steer(e,t,s,o){let i=We(t-e.yaw);if(U(i)>3.07){if(U(this.yawRate)>.62)i*this.yawRate<0&&(i-=G*Math.sign(i));else if(U(i)>3.122&&!s&&e.speed>.34&&!e.airborne&&e.mood==="idle"){e.b.footL.getWorldPosition(Ms),e.b.footR.getWorldPosition(D0);const f=D0.sub(Ms),u=f.z*T(e.yaw)-f.x*k(e.yaw);U(u)>.069&&u*i<0&&(i-=G*Math.sign(i))}}const a=U(i),r=s?17.7:e.airborne?10.6:14.8,c=s?24:e.airborne?12:17.9,l=s?72:53,h=D(i*c,-r,r),d=i*this.yawRate<=0?0:this.yawRate,p=h*o+(d-h)*(1-Math.exp(-l*o))/l;if(this.yawRate=U(p)>=a?0:ne(d,h,l,o),!e.airborne&&e.mood==="idle"&&a>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&i*this.windup<0)){const f=j(2.56,6.7,e.speed),u=j(.917,3.14,a);this.duration=R(.156+.071*u,.099+.08*u*u,f),this.hipStart=e.b.hip.position.y,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=i;for(let F=0;F<2;F++){const A=e.b["foot"+this.feet[F].s];A.getWorldPosition(this.stepOrigin[F]),A.getWorldQuaternion(this.stepRot[F])}const[b,m]=this.feet,g=b.phase>.64&&b.phase>=m.phase,v=!b.on&&!m.on;this.pivot=b.on!==m.on?b.on?0:1:v&&e.speed>1.64?g?0:1:U(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:i>0?0:1;const w=this.stepOrigin[this.pivot],z=this.stepRot[this.pivot],x=e.floor?.(w.x,w.z)??e.pos.y;this.pivotGap=D(w.y-Rc(z)-x,0,.29);const M=k(e.yaw)*(w.x-e.pos.x)-T(e.yaw)*(w.z-e.pos.z);if(this.heelPivot=this.pivotGap<.067&&M>.13&&this.feet[this.pivot].toe>-.017,this.pivotTime=D(.011+this.pivotGap*.309,.012,.067),this.pivotPoint.copy(w),this.pivotGap>.012){const F=j(.012,.128,this.pivotGap),A=this.feet[this.pivot].d,L=j(0,1,A*i),C=D(.059*e.speed,.104,.292)*(1-.55*L),B=A*(.099+.054*L);this.pivotPoint.x=R(w.x,e.pos.x+C*k(e.yaw)+B*T(e.yaw),F),this.pivotPoint.z=R(w.z,e.pos.z-C*T(e.yaw)+B*k(e.yaw),F)}const S=this.pivot===0?.5:0;this.contactPhase=S+.5;const q=Wt(this.cycle-S+1);this.startPhase=S+D(q>.5?q-1:q,-.04,.257),this.incoming=this.cycle,this.shoulderPhase=S+(q>.861?q-1:q)}return e.yaw+Math.sign(i)*Z(a,U(p))}pivotStep(e,t){const{yaw:s}=e,o=t.s==="L"?0:1,i=this.pivot===o,a=this.stepOrigin[o],r=We(s-this.beforeYaw),c=i?j(0,this.pivotTime,this.turnClock):0,l=R(a.x,this.pivotPoint.x,c)-e.pos.x,h=R(a.z,this.pivotPoint.z,c)-e.pos.z,d=l*T(s)+h*k(s),p=h*T(s)-l*k(s),f=this.turnClock/this.duration,u=D((this.pivotTime+.0334)/this.duration,.449,.711),b=i?V(j(u,1.22,f),j(.382,.659,ee(l,h))*j(u,.961,f)):j(0,1,f);if(b>=1)return;const m=k(P*b),g=Ga.copy(d0(0,s,0)).multiply(this.stepRot[o]),v=D(U(r)*.46,0,.54),w=i&&this.heelPivot,z=i?j(.16,.87,U(r))*v*(1-b)*(w?-.29:1):0,x=r-D(r,-.641,.641),M=w?.065:-.154,S=Ms.set(0,-.101,M).applyQuaternion(g);g.premultiply(d0(0,-x,0)).multiply(d0(-z,0,0)),S.sub(s1.set(0,-.101,M).applyQuaternion(g)),S.add(D0.set(d,a.y-e.pos.y,p));const q=t.d*S.x;if(q<.039&&(S.x+=t.d*(.039-q)*j(.22,.91,U(r))*j(.01,.42,b)),!i){const F=D(this.windup-r,-P,P),A=1-j(.48,.982,f),L=D(.297+(this.duration-this.turnClock)*V(1.6,e.speed),.2,1.04),C=t.d*(.064+.041*(1-this.gait)),B=k(F)*L+C*T(F),E=C*k(F)-L*T(F);t.goal.x=R(t.goal.x,B,A),t.goal.z=R(t.goal.z,E,A),t.goal.y=R(t.goal.y,.126+.045*k(P*f),A),t.orient.slerp(d0(-.137,-.39*F-.105*t.d,0),A)}if(t.goal.lerp(S,1-b),i){const F=e.floor?D(e.floor(e.pos.x+l,e.pos.z+h)-e.pos.y,-.216,.224):0,A=Rc(g)+F+.002+this.pivotGap*(1-c);t.goal.y=R(A,t.goal.y,b)}t.goal.y+=m*(i?.036:.084),t.goal.x+=m*.048*t.d,t.orient.slerp(g,1-b),t.toe=-z,t.planted=!1,t.on=i&&b===0&&c>=.999}separateSteps(e,t){const s=this.feet[this.pivot],o=this.feet[1-this.pivot],i=s.goal.x*s.d,a=o.d,r=.148+.026*k(P*e),c=D(r-i,.056,.345),l=a*o.goal.x,h=j(0,.238,e)*j(1,.834,e),d=V(0,c-l),p=s.d*D(i-.069,-.116,0)*h*.67;this.pivotShift+=D(p-this.pivotShift,-1.02*t,1.02*t),d>0&&(o.goal.x+=a*d*h,o.goal.y+=Z(.034,d*.14)*h);for(const f of this.feet){const u=V(0,.076-f.goal.x*f.d);f.pole.x=R(f.pole.x,f.d*(.216+Z(.625,2.06*u)),h),f.pole.normalize()}}sway(e,t,s,o){const{b:i,speed:a,animTime:r,turnSpeed:c}=e,l=e.walk,h=this.turnClock/V(.001,this.duration),d=h<1?Wt(R(this.shoulderPhase,this.contactPhase,h)):this.cycle,p=this.gait,f=this.run,u=Dc(a,p,f),b=Wt(d*2)*.5,m=T(d*G),g=k(d*G+.289),v=k(r*2.38),w=l*(1-o*.72),z=h,x=z<1.23,M=x?k(P*D(z/1.23)):0,S=D(this.windup/P,-1,1)*M,q=x?1:e.dirZ*(e.drive<-.2?-1:1),F=e.dirX,A=.962+.003*v-.069*s-.045*o,L=R(R(Ie(xf,b,1),Ie(wf,b,1),p),Ie(kf,b,1),f),C=l*(.154-.043*p)*T(d*G+.211)*q-s*.123-.16*F*l,B=l*g*(.042-.026*p),E=l*k(d*G+.517)*(.043+.003*p),O=.22*this.kick+.019*s*l+.031*o*l;let I=R(A,L-.034*s-.021*o,l)-O;if(I-=this.flight*.141+.081*M,x){const re=R(this.hipStart,.898-.037*p-.025*f,j(0,.093,this.turnClock));I=R(re,I,j(.352,1.16,z))}i.hip.position.set(B+.007*k(r*1.2)*(1-l),I,-.039*this.lean),i.hip.rotation.set(-.019*l-.046*l*p,C,E);const Q=q*(.028+.175*p+.13*f)*l,$=T(G*2*d-.65),H=-.18*this.lateral*l,W=j(.031,.233,this.turnClock),X=R(T(this.incoming*G-.336),T(d*G-.336),W),_=-q*(.215+.076*p+.038*f)*X*w;i.body.rotation.set(-.031-.008*v-Q-.117*this.lean-.16*this.flight+.018*$*l,_+.129*s-.24*o+.081*F*l-.193*S,H-.8*E-.038*s-.026*m*l),i.neck.rotation.set(.19*Q,.35*e.look-.29*(C+_)-.079*S,-.11*H),i.head.rotation.set(.59*Q+.051*this.lean+e.tilt+.013*k(r*1.8)+.071*f*l,.65*e.look-.556*(C+_)+.025*T(r*.813)-.046*c-.115*S,-.407*H+.014*m*l),this.repose.posture(e);for(const re of this.feet)yf(e,this.cycle,p,f,t,re,s,u),x&&!this.braking&&this.pivotStep(e,re),e.floor&&!this.braking&&re.planted&&l>.227&&a>.185&&this.footTick<=0&&(this.contacts.push(re.s),this.footTick=.14);x&&!this.braking?this.separateSteps(D(z),t):this.pivotShift=ne(this.pivotShift,0,31,t),i.hip.position.x+=this.pivotShift,this.stop(e,t,s),this.brace(e,1);for(const re of this.feet){const ie=re.s,J=re.d,de=Wt(1+d+(J>0?0:.5)),oe=J>0,ae=Wt(1+this.incoming+(J>0?0:.5)),qe=R(Ie(Ec,ae,1),Ie(Ec,de,1),W)*q,Fe=R(k((ae-.056)*G),k((de-.056)*G),W),Ae=k(1.113*r+J*.67),fe=-.186+.018*T(2.41*r+.61*J)+.017*Ae,Se=.304+.027*k(r*2.32-.26*J)+.039*J+.021*Ae,Pe=oe?s:o*.64,Y=l*(1-.83*Pe)*(1-o*.79),le=.293+.072*qe+.062*Fe+p*(.957+.144*qe+.069*Fe)+.131*f,ge=-.13+.171*p+qe*(.3+.404*p+.161*f)+.093*f,De=R(Se,le,Y),He=.077*J+.016*l*Fe+J*p*(-.106+.082*V(0,qe)-.086*f)*l,ve=J*(.239+.013*v+.039*l+.048*l*p-.044*l*qe),ye=i[`upper${ie}`],ue=i[`fore${ie}`],xe=i[`hand${ie}`],he=1-V(o,Pe);ye.quaternion.slerp(d0(R(fe,ge,Y),He,ve),he),ue.quaternion.slerp(d0(De,J*R(-.095,.062,Y),J*((.055+.034*f)*p*Y-.039)),he),xe.quaternion.slerp(d0(-.044+.121*Fe*l+.045*Ae*(1-l),J*R(-.197,.17,l),-J*R(.144,.06,l)),he)}this.repose.arms(e)}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:o,fallSpeed:i}=e;if(this.previous!=="jump"){const[M,S]=this.feet;this.leadLeg=M.on!==S.on?M.on?1:-1:U(M.goal.y-S.goal.y)>.061?M.goal.y>S.goal.y?-1:1:e.walk>.31?M.goal.z>S.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const a=this.leadLeg,r=j(.08,4.6,e.speed),c=.129+.213*r,l=e.pos.x+k(e.yaw)*c,h=e.pos.z-T(e.yaw)*c,d=e.floor?.(l,h)??e.pos.y,p=V(0,e.pos.y-d),f=(i+st(i*i+2*bi*p))/bi,u=D(1-f*bi/di);i<0&&(this.descent=D(V(this.descent,u),0,this.descent+t*6));const b=i>0?.5*(1-D(i/di)):.5+.5*this.descent,m=M=>Ie(va,b,M),g=a*(.048+m(3)*.31),v=m(2)*(.67+.4*r),w=a*m(3)*(.83+.26*r),z=-.08*a*k(P*b)-.057*this.lateral,x=T(e.animTime*8);o.hip.position.set(.017*a*k(G*b),m(1),-.028*r),o.hip.rotation.set(-.066*k(P*b),g,z*.58),o.body.rotation.set(v,-w,z*.42),o.neck.rotation.set(-.21*v,.28*(w-g),-.24*z),o.head.rotation.set(-.49*v-.083*j(.42,.763,b)+.042*x,.61*(w-g),-.56*z);for(const M of this.feet){const{s:S,d:q}=M,F=a===q,A=F?nf:rf,L=oe=>Ie(A,b,oe),C=L(2)*(.56+.57*r),B=j(.793,1,b)*(1-r),E=R(C,F?.113:-.131,B),O=R(L(3),F?.066:-.247,B),I=R(L(1),F?.109:.159,B),Q=k(P*b);M.goal.set(q*(L(4)+.043*(1-r)+.037*s)+.072*e.side*Q,I,-E),M.orient.copy(d0(O,-q*(.192+.197*Q),.109*q*Q)),M.pole.set(q*(.213+.133*Q),0,-1).normalize(),M.on=M.planted=!1,M.toe=O,M.solve(o,1);const $=q===1?s:0,H=D(b-(F?.032:.014)),W=Ie(va,H,4),X=(F?-W*.857:W)-.131,_=F?.324+.226*Q:Ie(va,H,5),re=Ie(va,H,6)+.089*a*q,ie=o[`upper${S}`],J=o[`fore${S}`],de=o[`hand${S}`];ie.rotation.set(R(X,X*.39-.059,$),q*(.144+.179*Q),q*R(re,.5+.33*Q,$),"YXZ"),J.rotation.set(R(_,.46+Q*.29,$),.11*q,-q*(.079+.16*Q)),de.rotation.set(-.152+X*.201,q*(.049+.247*Q),-.198*q)}this.landingForce=D((1.7-i)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:o,sword:i}=e,a=this.evadeLead,r=w=>Ie(Eh,o,w),c=j(0,.206,o)*j(.951,.461,o),l=We(this.evadeYaw-this.evadeFacing),h=k(l),d=T(l),p=D(.81*h+a*.47,-1,1),f=r(2)+.04,u=U(d),b=j(-.12,-.71,d),m=w=>R(Ie(hf,o,w),Ie(df,o,w),b),g=r(1);s.hip.position.set(r(5)*a,g-.029*Number(i),0),s.hip.rotation.set(-.072*c,.134*a*c-.43*h*c,p*.09*c),s.body.rotation.set(-.046+f*(.61+.39*d)+.083*c*b,r(3)*a-.26*h*c,r(4)*a-h*.68*c),s.neck.rotation.set(-f*.25*d,.04*a+.094*h*c,h*c*.24),s.head.rotation.set(-f*(.37+.15*d)-.086*c,-.48*a*r(3)-.209*h*c,-.42*r(4)*a+h*c*.21);const v=m(7);for(const w of this.feet){const{s:z,d:x}=w,M=x===a,S=M?1:4,q=m(S+2),F=m(S),A=-x*.16-h*.45*c;let L=x*v*(1-.6*U(h)*c)+h*F,C=-R(d,1,b)*F+.107*h*x*c;const B=M?j(.395,.476,o)*j(.783,.629,o):0;if(B>0){const re=R(.29,-.21,b),ie=x*R(.237,.209,b)*(1-.6*U(h)),J=Ch-Jr(o);L=R(L,ie+h*(re+J),B),C=R(C,-R(d,1,b)*re-d*J+.107*h*x,B)}const E=q*u,O=B*(.102*k(E)+(q<0?-.183:.064)*(1-T(E)));L+=O*k(A),C+=O*T(A);const I=T(e.yaw)*L-k(e.yaw)*C,Q=k(e.yaw)*L+T(e.yaw)*C;let $=0;e.floor&&($=D(e.floor(e.pos.x+I,e.pos.z+Q)-e.pos.y,-.22,.241)),w.level=ne(w.level,$,26,t),w.toe=q;const H=.105*T(E)+(q<0?-.181:.064)*k(E)+m(S+1);w.goal.set(L,H+w.level,C),w.orient.copy(d0(q*u,A,.02*x)),w.pole.set(x*.214+h*.57,0,-1),w.on=M&&o>=.476&&o<=.629;const W=M?4:1,X=re=>Ie(pf,o,W+re),_=x>0&&i;s[`upper${z}`].rotation.set(_?-.285-.32*c:R(X(0),.369+.437*Number(M),b*c),x*(M?-.245:.276)*c,x*(_?.42+.1*c:X(1))),s[`fore${z}`].rotation.set(_?.594-.22*c:R(X(2),.68+.5*+!M,b*c),x*.21*c,-x*.138*c),s[`hand${z}`].rotation.set(-.15*c,x*.22*c,.083*x)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=T(s),i=k(s);for(let a=0;a<2;a++){const r=this.feet[a];r.on=!1;const c=r.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[a]=D(We(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[a].set(D(o*h.x+i*h.z,-.33,.33),D(h.y,.08,.29),D(-i*h.x+o*h.z,-.41,.41)),this.cutIn[a].x*r.d<.04&&(this.cutIn[a].x=r.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*k(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<Z(this.cutRange,t)&&(this.cutRange=V(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:a,phase:r}=e,c=k(i),l=T(i),h=a==="wheel"||a==="burst",d=a==="lunge"||a==="riposte",p=a==="heavy"||a==="finish",f=this.cutBearing,u=V(0,(e.pos.x-this.cutOrigin.x)*k(f)-(e.pos.z-this.cutOrigin.z)*T(f)),b=e.charge>0,m=b?0:this.cutRange,g=m,v=b?0:Z(m,u),w=j(.17,1.34,g),z=d?j(.8,1.89,g):0,x=p?.478:h?.51:d?.454:.359,M=j(.078,x,r)*j(.93,x+.071,r),S=j(.626,.976,r),q=j(.013,.244,r),F=h?G*j(.17,.79,r):0,A=.052*k(P*q)+.03*M+.063*w*M;o.hip.position.y-=A,o.hip.position.x+=(-.063*M+.026*q)*(1-S),o.hip.position.z+=.076*k(P*q)-.069*M,o.hip.rotation.z+=.059*M;for(let L=0;L<2;L++){const C=this.feet[L],B=C.d,E=B<0,O=E?p?.232:.022:R(x-.018-.048*w,.164,z),I=E?x:R(p?.802:.734,.682,w),Q=b?0:D((r-O)/(I-O)),$=k(P*Q),H=j(0,1,Q),W=this.cutIn[L],X=B*R(.135,.236,s),_=B*R(.061,.195,s),re=B*(.224+.098*w),ie=B*(.248+.041*w),J=E?j(p?.805:h?.802:.734,.985,r):0,de=k(P*J);let oe=R(W.x,(E?ie:X)+$*B*.042,H),ae=R(W.z,(E?re:_)-g,H)+v,qe=(E?.067+.063*w:.041+.033*w)*$,Fe=(E?-.158:-.565)*$;const Ae=this.cutAngle[L];let fe=Ae+We((E?.126:-.244)-Ae)*H;if(!E&&!b){const ue=p?.268:.079;Fe-=j(ue,ue+.127,r)*j(ue+.413,ue+.15,r)*(.26+.311*w)}if(z>0){const ue=j(.147,.277,r)*j(E?x:.562,E?.321:.409,r);ae=R(ae,E?-.495:.514,ue*z),qe+=(E?.035:.136)*ue*z,Fe-=ue*z*(E?.061:.394)}if(h){const ue=j(.12,.298,r)*j(.803,.632,r),xe=F+B*.29;oe=R(oe,B*.248*T(xe),ue),ae=R(ae,-B*.26*k(xe),ue),fe+=F,qe=E?.109*$:.095*k(P*j(.429,.798,r))}oe=R(oe,X,J),ae=R(D(ae,-.605,.609),_,J),fe=R(fe,-B*.244+(h?G:0),J),qe+=(.035+.022*w)*de,Fe-=.236*de;const Se=b?0:We(i-f),Pe=oe,Y=ae;oe=Pe*T(Se)+Y*k(Se),ae=Y*T(Se)-Pe*k(Se),fe+=Se;const le=!h&&(b||r<=O||r>=I&&(J<=0||J>=1));if(le&&C.on){const ue=C.wx-e.pos.x,xe=C.wz-e.pos.z,he=l*ue+c*xe,me=l*xe-c*ue;ee(he-oe,me-ae)<.265&&(oe=he,ae=me,fe=i-C.lockYaw)}else le&&(C.wx=e.pos.x+l*oe-c*ae,C.wz=e.pos.z+c*oe+l*ae,C.lockYaw=i-fe,C.lockAngle=0);const ge=.102*k(Fe)-.18*(1-T(Fe));oe+=ge*k(fe),ae+=ge*T(fe);const De=e.floor,He=c,ve=l,ye=De?D(De(e.pos.x+ve*oe-He*ae,e.pos.z+He*oe+ve*ae)-e.pos.y,-.235,.241):0;C.level=ne(C.level,ye,48,t),C.goal.set(oe,.105*T(Fe)-.18*k(Fe)+qe+C.level+(1-q)*V(0,W.y-.105),ae),C.orient.copy(d0(Fe,fe,0)),C.pole.set(-k(fe)+.059*B,0,-T(fe)).normalize(),C.on=le,C.planted=!1,C.toe=Fe,E&&this.previousTime<I&&r>=I&&this.footTick<=0&&g>.158&&(this.contacts.push(C.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:a}=t,r=e.s,c=s[`thigh${r}`],l=s[`shin${r}`],h=s[`foot${r}`],d=s.hip.quaternion.clone(),p=c.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(c.quaternion);const f=l.position.clone().applyQuaternion(d).add(p);d.multiply(l.quaternion);const u=h.position.clone().applyQuaternion(d).add(f);d.multiply(h.quaternion);const b=k(o),m=T(o);let g=-1;const v=(z,x)=>{const M=y(0,x,z).applyQuaternion(d).add(u),S=a?D(a(i.x+m*M.x-b*M.z,i.z+b*M.x+m*M.z)-i.y,-.26,.26):0;g=V(g,S-M.y)};if(v(.064,-.102),v(-.071,-.103),v(-.181,-.094),g<=3e-4)return;e.goal.copy(u),e.goal.y+=g+.001,e.orient.copy(d),e.pole.subVectors(f,p).normalize();const w=u.clone().sub(p).normalize();U(e.pole.dot(w))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:o}=e,i=e.walk,a=e.mood==="dodge",r=a?j(0,.24,e.phase)*j(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),c=T(s*3.93)+.47*k(s*5.19),l=D(o,-4,4);t.strap.rotation.set(.019+.483*V(0,T(G*this.cycle+.29)*i)+.021*k(s*4.12)+.58*Number(a)*r,.056*l+.061*c,-.039+.115*i*k(this.cycle*G)),t.knot.rotation.set(-.082-.73*r+.061*c+.137*i*k(this.cycle*G*2),.139*k(2.91*s)-.071*l,.077*k(s*2.07)+.13*i*k(this.cycle*G)),t.knotEnd.rotation.set(.27*T(s*4.01+.91)*(.47+.82*r)+.13*i*T(this.cycle*G*2),l*.137,.116*k(2.19*s+.63))}apply(e,t,s,o){this.repose.begin(e,t);const{b:i,speed:a,airborne:r,mood:c,phase:l}=e,h=ee(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(x=>x.reset()),e.floor&&a>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>a&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let x=0;x<2;x++)this.plantedPos[x].copy(this.feet[x].goal),this.plantedRot[x].copy(this.feet[x].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||r||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=V(0,this.footTick-t);const p=c==="idle",f=c==="dodge",u=p&&!r;this.turnClock=u&&!this.braking?this.turnClock+t:1,!u&&!r&&(this.yawRate=0);const b=j(1.57,3.25,a),m=j(3.72,6.64,a);this.gait=ne(this.gait,b,24,t),this.run=ne(this.run,m,15,t),this.lateral=ne(this.lateral,D(e.turnSpeed*a*.054,-1,1),11,t),this.lean=ne(this.lean,D((a-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-a>.8&&u&&(this.kick=Z(.23,this.kick+.043)),this.lastSpeed=a,this.kick*=Math.exp(-t*15);const g=this.previous==="jump"&&!r;if(r||(g?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*Ie(cf,this.landingTime,1)),r)this.jump(e,t,s),this.ribbons(e),i.knot.rotation.x+=.27*D(e.fallSpeed/di,-1,1),i.knotEnd.rotation.x+=.31*D(e.fallSpeed/di,-1,1);else if(u){this.previous!=="idle"&&this.feet.forEach(q=>q.on=!1);const x=Dc(a,this.gait,this.run),M=e.drive<-.2?-1:1,S=d>0||e.floor?d:t*a;if(this.turnClock<.24&&(this.incoming=Wt(this.incoming+S/x)),g)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const q=this.turnClock/this.duration;this.cycle=Wt(1+R(this.startPhase,this.contactPhase,q)),e.dirX*=Math.exp(-t*16),e.dirZ=ne(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=Wt(this.contactPhase):this.cycle=Wt(this.cycle+M*S/x+1);a<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.ribbons(e)}else if(f)this.evade(e,t),this.ribbons(e);else if(Lc.has(c)&&!r){if(e.charge>0&&e.speed>.04){const x=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],M=x.map(S=>S.quaternion.clone());this.cycle=Wt(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,o),x.forEach((S,q)=>S.quaternion.copy(M[q]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const x of this.feet)x.on=!1;const v=r?"jump":c;if(this.previous!==v||f&&this.previousTime>l){for(const x of this.store)x.start.copy(x.pos),x.rotation.copy(x.q);this.blend=f?.079:this.previous==="dodge"?u?.202:.143:v==="jump"?.112:g?.106:u?.147:.089,this.transition=this.blend}if(this.previous=v,this.previousTime=l,this.store.length===0){const x=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=x.map(M=>({bone:i[M],pos:y(),q:p0(),start:y(),rotation:p0()})),this.blend=0}this.blend=V(0,this.blend-t);const w=this.blend>0&&t>0?j(0,this.transition,this.blend):0;for(const{bone:x,start:M,rotation:S}of this.store)w>0&&(x.position.lerp(M,w),x.quaternion.slerp(S,w));const z=!r&&v!=="rest"&&v!=="death";if(z&&w>0&&(Lc.has(v)||u))for(const x of this.feet)x.on&&x.solve(i,1);if(z&&(w>0||!u||this.braking||this.turnClock<1.24*this.duration))for(const x of this.feet)this.clearGround(x,e);for(const{bone:x,q:M,pos:S}of this.store)S.copy(x.position),M.copy(x.quaternion)}}const tr=new Map;function Sf(n){if(!tr.has(n)){const e=Up(n);Wp(e),tr.set(n,e.finish())}return tr.get(n)}const sr=new Ve,si=new Ve,pi=y(0,-1,0),ya=(n,e)=>{const t=new Ve().setFromUnitVectors(pi,e.normalize());return n.quaternion.copy(t),t},Hs=y(),Mf=n=>Math.acos(D(n,-1,1));class Vi{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:a,mat:r}=ud(e,t,Sf(s),op(s),o);this.model=i,this.b=a,this.mat=r,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?1.03:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(c*(s==="smith"?1.12:s==="vendor"||s==="elder"?.92:s==="stranger"?1.063:1),c,c),s==="hero"&&(this.drape=new Tp),(t===e.root||!(t instanceof ui))&&sf(e,i,s),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new zf;carry=new Jp;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;drape;parentRot=new Ve;equipment(e){const t=this.mat.uniforms;t.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),t.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=D(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.copy(Rt)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const r of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(r.quaternion);const a=Hs.set(k(e)*T(t),k(t),-T(e)*T(t));sr.setFromUnitVectors(pi,a),si.setFromAxisAngle(pi,s),o.weapon.quaternion.copy(i.invert()).multiply(sr).multiply(si)}o.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*k(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=k(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-P*.5),e.tassel.rotation.set(0,.04*k(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of u0){const a=gt(i),r=ya(e[`thigh${i}`],y(.348*a,-.041,-.247)),c=ya(e[`shin${i}`],y(-.405*a,-.019,a>0?-.151:-.018).applyQuaternion(r.clone().invert()));e[`foot${i}`].quaternion.copy(r.multiply(c).invert()).multiply(new Ve().setFromEuler(new io(-.069,1.415*a,.938*a,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const h=ya(e[`upper${i}`],y(a*.056,-.277,-.105)),d=ya(e[`fore${i}`],y(-.166*a,.004+a*.015,-.198+a*.004).applyQuaternion(h.clone().invert()));e[`hand${i}`].quaternion.copy(h.multiply(d).invert()).multiply(new Ve().setFromEuler(new io(.06,-a*.219,-a*(a>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:o,mood:i}=this,a=this.phase,r=this.role==="hero",c=this.role==="bandit"||this.role==="stranger",l=i==="light"||i==="reverse"||i==="finish"||i==="heavy"||i==="lunge"||i==="wheel"||i==="burst"||i==="riposte",h=i!=="rest"&&(this.armed||l||c);this.grip(r?this.carry.advance(e,h,l,this.guard>0||i==="dodge",i==="rest"||i==="death"):h),r&&(o.weapon.scale.y=1,this.sword&&o.weapon.position.copy(Rt));const d=this.speed,p=V(r?.431*j(.014,.452,d):0,j(.08,1.66,d));this.walk=ne(this.walk,p,13,e);const f=j(2,6.2,d),u=this.walk;this.air=ne(this.air,this.airborne?1:0,15,e),this.turnSpeed=ne(this.turnSpeed,D(We(this.yaw-this.oldYaw)/V(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const b=this.drive<-.2?-1:1;d>.04&&(this.dirZ=ne(this.dirZ,this.drive*b,12,e),this.dirX=ne(this.dirX,this.side*b,12,e));const m=R(.61,1.28,f),g=D(d/(2*m),.19,2.66);this.step+=g*e*b;const v=G*this.step,w=T(v),z=k(v),x=k(s*2.31);this.stance=ne(this.stance,this.sword?1:0,12,e),this.combat=ne(this.combat,this.guard,18,e);const M=this.stance,S=this.combat,q=i==="impact"?k(a*P):0,F=i==="break"?j(0,.19,a)*j(1,.72,a):0,A=i==="death"?j(0,.77,a):0,L=i==="rest"?j(0,.43,a):0,C=i==="bow"?k(P*a)**1.8:0,B=(1-this.air)*(1-L),E=u*B*(1-A),O=k(P*a),I=r?.01:k(s*.414)*.025,Q=u*(.58+.45*f),$=.048*M+.071*S+.02*q+.19*F;let H=-.038-f*E*.235-.031*E-.011*x+q*.6-.48*F-.56*C,W=-.17*E*w+.15*M-.28*S,X=.025*w*E-.043*M,_=.969+.004*x-.042*E+.021*f*E+(.019+.017*f)*k(v*2-.63)*E-$,re=.103*w*E-.115*M,ie=0,J=0,de=1.03,oe=-1.14,ae=.31,qe=1.21,Fe=-.37,Ae=0;const fe=i==="work"?ph(a)*this.workWeight:0,Se=i==="heal"?j(0,.33,a)*j(1,.68,a):0;if(l){const he=i==="wheel"||i==="burst",me=i==="lunge"||i==="riposte",Oe=i==="heavy"||i==="finish",ft=i==="reverse"?-1:1,g0=he?.79:me?.53:Oe?.69:.61,Ge=ie=j(he?.17:me?.29:Oe?.358:i==="reverse"?.166:.135,g0,a),lo=j(0,me?.212:.17,a),Wo=j(1,g0+.034,a);J=lo*Wo;const Bt=k(P*Ge);H-=J*(.11+.21*Bt),W+=J*(me?-.46+.83*Ge:Oe?-.262+.491*Ge:ft*(-.73+1.39*Ge)),re+=J*(me?-.27+.58*Ge:Oe?-.155+.316*Ge:ft*(-.38+.64*Ge)),_-=J*(.043+Bt*.079),X+=J*(me?.104:Oe?.14:ft*(-.16+.29*Ge)),he&&(re+=Ge*G),Oe?(de=R(.54,-.23,Ge),oe=R(1.12,-.97,Ge),qe=R(.18,-.164,Ge),Fe=R(2.017,-.617,Ge),ae=R(1.3,.13,Ge),Ae=.39):me?(de=R(.89,-.116,Ge),oe=R(-.399,-.11,Ge),qe=R(.029,-.088,Ge),Fe=R(.05,0,Ge),ae=R(1.68,.093,Ge)):(de=ft*R(1.04,-.71,Ge)+.03,oe=(ft===1?.32:-.31)*(1-Ge*1.97)-.22,qe=ft*R(2.11,-1.82,Ge)+(he?-Ge*G:0),Fe=ft*(.64-1.12*Ge)-.1,Ae=ft*P*.43,ae=.32+.56*(1-Bt)),he&&Ge>.5&&(qe+=G)}i==="spell"&&(H+=.19*k(a*G),W-=.39*O,_-=.11*O),i==="work"&&(H-=.123*this.workWeight+fe*.311,W+=.281*fe-.112*this.workWeight,_-=.029*fe,re+=.06*fe,X-=.088*fe),this.role==="elder"&&(H-=.162),o.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,o.hip.position.set(.028*E*z+.006*k(1.2*s),R(R(_,.292,L),.175,A),0),o.hip.rotation.set(A*1.44,re,.039*E*z-A*.13),o.body.rotation.set(H+A*.196-.132*L,W,.005*x+X+.006*this.turnSpeed*u),o.neck.rotation.set(-.19*H-.039*F,.33*this.look-.27*W,0),o.head.rotation.set(-.66*H+(r?-.025:.015)+.027*k(s*1.9)-.24*F-.269*L+this.tilt,.67*this.look-.5*W+.052*T(s*.93)+I,-X*.46),i==="work"&&(o.head.rotation.x-=.263*this.workWeight-.03*fe),o.knot.rotation.set(-.088-.5*Q+.052*k(s*3)+.091*w*E,.22*k(s*2.1)-this.turnSpeed*.07,.091*k(s*2.43)+.09*z*E),o.knotEnd.rotation.set(.21*T(s*3.8+.34)*(.41+Q),this.turnSpeed*.13,.14*k(s*2));const Pe=j(-5,3,this.fallSpeed),Y=D(.67*u+.19*f+.39*this.air);for(const he of u0){const me=gt(he),Oe=me>0,ft=o["thigh"+he],g0=o["shin"+he],Ge=o["foot"+he],lo=o["upper"+he],Wo=o["fore"+he],Bt=o["hand"+he],Hi=o["robe"+he],h2=o["robeEnd"+he],xn=(this.step+(Oe?0:.5)+1e3)%1,wn=Oe?0:1,Ui=.501-.103*f,R1=D((xn-Ui)/(1-Ui)),D1=((xn<Ui?xn/Ui:1-j(0,1,R1))-.5)*m*(1-f*.21),kn=k(R1*P),d2=kn*(.127+f*.234)*E;let No=R(me*(.076+.145*M+.04*S),D1*this.dirZ,E),Oi=me*(.046+M*.096)*(1-.62*E)+D1*this.dirX*E*.75;if(J>0&&(No+=me*J*.093,Oi+=me*J*.038),this.floor&&B>.9&&!A){const Gt=k(this.yaw),Ni=T(this.yaw),Rs=Oi+me*.103,p2=this.floor(this.pos.x+Ni*Rs-Gt*No,this.pos.z+Gt*Rs+Ni*No);this.stepLift[wn]=ne(this.stepLift[wn],D(p2-this.pos.y,-.168,.211),17,e)}const zn=V(.185,_-.118-d2-this.stepLift[wn]),E1=Z(.8538,ee(zn,Oi,No)),B1=Mf((E1*E1-.43**2-.424**2)/(2*.43*.424));let U0=Ee(-No,zn)+B1*.496,hs=-B1,Qo=Ee(Oi,zn);U0=R(U0,Oe?-.13+.57*Pe:.97+.18*Pe,this.air),hs=R(hs,Oe?-.42-.98*Pe:-1.12,this.air),U0=R(U0,1.32,L),hs=R(hs,-2.22,L),Qo=R(Qo,me*.84,L),U0=R(U0,.052,A),hs=R(hs,-.23,A),ft.rotation.set(U0,-.36*re*(i==="wheel"||i==="burst"?0:1)-.058*me,Qo,"ZXY"),g0.rotation.set(hs,0,-me*L*.26),Ge.rotation.set(-(U0+hs)*(.987-.22*kn)-kn*.53+this.air*.362,0,-Qo*.89),r||(Hi.rotation.set(.42*U0-Y*.33-.07+.053*x,-.093*me-.09*w*me*u,me*(.048+u*.093)+.26*Qo),h2.rotation.set(-.57*Y+.115*k(s*3.8+me)+.14*z*me*u-.075,.069*me+this.turnSpeed*.05,-.041*me+.059*k(s*2.6+me)));const Wi=-w*me;let et=-.155+.043*T(s*2.34)+Wi*E*(.41+f*.39)-.27*f*E,_t=.052*me+.162*Wi*E,Vt=me*(.222+.087*u+.084*M+.016*x),lt=.26+.047*x+.91*f*E+.24*E;if(Oe&&this.sword){et=R(et,-.284+.24*Wi*E,.81),lt=R(lt,.61+.137*Wi*E,.86),Vt=.433+.103*E;const Gt=S*(1-J);et=R(et,.814,Gt),_t=R(_t,.13,Gt),Vt=R(Vt,.116,Gt),lt=R(lt,1.18,Gt),J>0&&(et=R(et,oe+P/2-ae*.513-H,J),_t=R(_t,-de-W-re*(i==="wheel"||i==="burst"?0:.814),J),Vt=R(Vt,.019,J),lt=R(lt,ae,J))}if(!Oe){if(r&&l){const Gt=i==="lunge"||i==="riposte",Ni=i==="reverse"?1-ie:ie,Rs=j(0,.524,Ni);et=R(et,R(.693,Gt?-1.03:-.734,Rs),J),_t=R(_t,R(-.49,.028,Rs),J),Vt=R(Vt,R(-.144,-.615,Rs),J),lt=R(lt,R(1.047,.337,Rs),J)}else et-=J*.96,lt+=J*.59,Vt-=J*.33;if(et=R(et,.75,S),_t=R(_t,-.36,S),lt=R(lt,1.25,S),i==="spell"||i==="point"){const Gt=i==="point"?a:O;et=R(et,1.31,Gt),lt=R(lt,.28,Gt),Vt=R(Vt,-.058,Gt),_t=R(_t,-.15,Gt)}et=R(et,.53,Se),lt=R(lt,1.967,Se),_t=R(_t,-.556,Se)}i==="work"&&Oe&&(et=-.21,lt=.354,Vt=.37),i==="reach"&&(et=R(et,.882,O),lt=R(lt,.68,O)),et=R(et,-.73+me*.39,this.air),Vt+=me*.66*this.air,et+=.38*L,lt+=.97*L,Vt+=me*.67*A+me*.35*q,lo.rotation.set(et,_t,Vt,"YXZ"),Wo.rotation.set(lt,0,-me*.051),Bt.rotation.set(.056*x-.16*S,0,-.073*me)}o.back.rotation.set(-.09-.53*Y-.057*T(s*2.4)+.069*w*E,.12*k(s*1.4)+this.turnSpeed*.066,-.14+.076*k(s*1.76)),o.backEnd.rotation.set(.13*k(s*3.7+1.7)+.14*u*z-.19*Y,this.turnSpeed*.053,.13*T(s*1.88+1.1)),o.strap.rotation.set(-.069+u*.171*w,.09*x,-.044+.036*z*u),r&&(o.strap.rotation.set(.13+.59*V(0,w*u)+.069*k(s*4.2),.07*x,-.082+.091*z*u),o.body.position.y=.147,o.scabbard.position.set(.166,.385,.144),o.scabbard.scale.set(.837,.767,.86),o.scabbard.rotation.set(-.031-.017*z*E,0,-.477+.012*k(s*1.95),"YXZ"));const le=r&&l?$p(i):void 0;le&&(qe=Ie(le,a,1),Fe=Ie(le,a,2),Kp(this,le,j(0,.107,a)*j(1,.897,a))),r&&this.movement.apply(this,e,M,S);const ge=i==="dodge"?j(0,.17,a)*j(.923,.476,a):0,De=R(1.36+.13*w*E+ge*1.18,-.83,S),He=R(-.49+.12*k(s*1.53)*E+ge*.62,.69,S),ve=le?1:J;this.poseWeapon(R(De,qe,ve),R(He,Fe,ve),R(.35,Ae,J)),r&&(this.carry.apply(this,e),this.carry.follow(this,e),(i==="heavy"||i==="finish")&&this.carry.overhead(this,ie,J),this.carry.align(this,e),this.carry.tassel(this,e));const ye=this.mat.uniforms,ue=(s+1.3)%18.956,xe=he=>j(he,he+.062,ue)*j(he+.183,he+.087,ue);if(ye.uSpeak.value=0,ye.uFace.value.set(.16*C,0,-.24*fe-.26*q,.28*fe),ye.uBlink.value=V(A,xe(.007),xe(4.731),xe(7.527),xe(7.801)*.87,xe(13.041),xe(16.5)),r){const he=D(.44*J+.37*J*k(P*ie)+.55*S+.19*f*E+.49*ge+q);ye.uMuscle.value.set(he,1-o.foreR.quaternion.w**6,1-o.foreL.quaternion.w**6);const me=k(4.3*s)*.0019+.0013*k(7*s);ye.uWisps.value.set(me-.0018*this.turnSpeed,7e-4*x+.003*E*(1-.7*z),.0013+.0035*E+.0084*E*f+.012*ge+.0011*k(3*s));const Oe=(.0034+.0034*k(s*.91))*Math.tanh(9*k(s*1.04)+1.53*k(s*3.2));ye.uFocus.value.set(D(.012*this.look+.002*this.turnSpeed+Oe*(1-M),-.013,.013),D(.0011*k(s*3.07)+.0028*k(s*.61)+.011*this.tilt,-.009,.009)),ye.uBlink.value=V(ye.uBlink.value,.177*he+.67*q),ye.uFace.value.set(-.31*he,.133*f*E,-.44*he-.134*S+.044*x,.22*S-.256*J-.319*q),ye.uSpeak.value=.26*J*k(P*ie)+.201*q+.099*E*f*x*x}if(ye.uGrasp.value.set(this.sword?1:.085+u*.51+ge*.52,i==="heal"?Se*.8:i==="heavy"||i==="finish"?.12+.88*J:.04+u*.56+S*.28+ge*.57),ye.uSeal.value=0,ye.uPresent.value.set(0,0),ye.uSteel.value=this.steel,ye.uStrike.value=D(this.hit),ye.uFade.value=D(this.opacity),r){const he=(1-u)*(1-S)*(1-J)*(1-ge);ye.uGrasp.value.x=R(ye.uGrasp.value.x,1,j(.22,.332,this.carry.progress)),this.sword||(ye.uGrasp.value.x+=(.126+.021*k(2.39*s-.29))*he),ye.uGrasp.value.y+=(.124+.017*k(2.27*s+.66))*he,this.movement.repose.expression(this)}i==="work"&&fh(this),r&&L>.96&&this.seated(),this.finishPose(e,t,!0)}finishPose(e,t=!1,s=!1){!t&&this.drape&&(this.drape.solve(this,e),s&&this.drape.clearHands(this,e));const o=this.b;if(this.role==="guide"){const i=this.animTime,a=sr.copy(o.neck.quaternion).multiply(o.head.quaternion),r=D(this.turnSpeed,-3,3);o.knot.rotation.set(-.032-.025*k(2.01*i)-.193*this.walk,.034*k(1.77*i)-r*.031,.022*k(i*2.29)+r*.019),o.knot.quaternion.premultiply(a.invert().slerp(si.identity(),.16)),o.knotEnd.rotation.set(.077+.043*k(i*2.31-.78),.068*k(1.81*i)-.034*r,.044*k(2.1*i-.671)+.023*r)}this.fitSleeves()}fitSleeves(){const e=this.b;for(const t of u0){const s=e[`upper${t}`],o=e[`cap${t}`];Hs.copy(e[`fore${t}`].position).normalize().applyQuaternion(s.quaternion),Hs.x+=gt(t)*.122*j(.73,.967,Hs.y),e[`sleeve${t}`].quaternion.setFromUnitVectors(pi,Hs.normalize()),Hs.y-=.35,si.setFromUnitVectors(pi,Hs.normalize()),o.quaternion.identity().slerp(si,.45)}}}class Gh{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;orbit=0;get heading(){return this.yaw+this.orbit}right=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0,this.orbit=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,o=t?0:e.lookY*this.sensitivity;this.yaw=We(this.yaw+s*.00257),this.pitch=D(this.pitch-o*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=D(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=Z(1,this.shake+e)}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,a=this.pending;this.pending=!1;const r=o.armed||!!t,c=o.speed,l=D((1.3-i.aspect)/.71),h=this.time+=e,d=j(3.1,6.2,c);let p=this.range+(this.photo?0:(r?.89:0)+d*.53+l*.74),f=this.shift*(this.photo?1:r?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const A=t.x-s.x,L=t.z-s.z,C=ee(A,L),B=1-j(2.15,7.3,C);this.yaw=ss(this.yaw,Ee(A,-L),10,e),this.orbit=ne(this.orbit,-(.17+.462*B)*(1-.73*l),7.65,e),this.pitch=ne(this.pitch,D(Ee(t.y-s.y-1.7,C+p),-.53,.212),7.4,e),p+=.18-.394*B,f=(.606+.095*B)*(1-.61*l)}else this.orbit&&(this.yaw=We(this.heading),this.orbit=0);this.offset=a?f:ne(this.offset,f,5.7,e),this.dist=a?p:ne(this.dist,p,7.4,e);const u=k(this.heading),b=T(this.heading),m=k(this.pitch),g=T(this.pitch);this.right.set(b,0,u),this.away.set(-u*g,-m,b*g);const v=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,w=s.y+v+(o.airborne?-.09:0)+.009*o.walk*k(o.step*G*2);(a||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,w,s.z),this.pivot.x=ne(this.pivot.x,s.x,19,e),this.pivot.z=ne(this.pivot.z,s.z,19,e),this.pivot.y=ne(this.pivot.y,w,o.airborne?13:11,e);const z=this.offset<0?this.right.clone().negate():this.right,x=this.collision.cameraDistance(this.pivot,z,U(this.offset));this.focus.copy(this.pivot).addScaledVector(z,x);const M=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=a?M:Z(M,ne(this.actual,M,10,e));const S=j(.39,1.81,this.actual);S<1&&(this.focus.lerp(this.pivot,1-S),this.actual=Z(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const q=this.shake*this.shakeScale;i.position.x+=.037*q*T(h*117.6),i.position.y+=.046*q*k(h*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*q*k(h*73)),this.speedFov=ne(this.speedFov,this.photo?0:d*4.3+Number(r)*2,4,e);const F=D(this.fov+this.speedFov+l*7,22,87);U(i.fov-F)>.02&&(i.fov=F,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:j(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(jf.set(-.22,.93,.31))}}const jf=y(),qf={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},Bc={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class Tf{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=qf[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=D(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(this.gamepad=!1,!o&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,a=s.clientY-o.y;U(i)+U(a)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=a*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(U(s.movementX)+U(s.movementY)>1&&(this.gamepad=!1),U(s.movementX)<360&&(this.lookX+=s.movementX),U(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=a=>{if(s!==a.pointerId)return;const r=e.getBoundingClientRect(),c=r.width*.39,l=(a.clientX-r.x-r.width*.5)/c,h=(a.clientY-r.y-r.height*.5)/c,d=ee(l,h);this.gamepad=!1,this.joyRun=d>(this.joyRun?1.01:1.145),this.joyX=l/V(1,d),this.joyY=-h/V(1,d),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",a=>{!this.live||s!==-1||(a.preventDefault(),s=a.pointerId,e.setPointerCapture(s),o(a))}),e.addEventListener("pointermove",o);const i=a=>{s===a.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=Bc[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const o=V(U(e),U(t));if(o<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||o<.55)return;const i=U(e)>U(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(i!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===i?.121:.39,this.axisKey=i,this.gamepad=!0,this.onMenuKey(i))}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.(),a=i?.[this.padIndex]??i?.find(c=>c?.connected);if(this.padLook=0,a){this.padIndex>=0&&a.index!==this.padIndex&&this.detach(),this.padIndex=a.index;const[c=0,l=0,h=0,d=0]=a.axes,p=ee(c,l),f=ee(h,d),u=D((p-this.deadzone)/(.982-this.deadzone)),b=D((f-this.deadzone)/(.978-this.deadzone)),m=u/V(p,.001),g=b*(.39+.61*b)/V(f,.001);this.live?((u>.033||b>.018)&&(this.gamepad=!0),this.waitNeutral=p>.47,this.axisKey=void 0,s+=c*m,o-=l*m,this.padLook=h*g,this.lookX+=this.padLook*e*1068,this.lookY+=d*g*e*851):this.menuStick(c,l,e);for(const[v,w]of Object.entries(Bc)){const z=+v,x=a.buttons[z],M=x?.pressed||(z===6||z===7)&&x?.value>(this.padPressed.has(z)?.21:.47);M&&!this.padPressed.has(z)?(this.gamepad=!0,this.padPressed.add(z),this.live?this.put("pad"+v,w):this.onMenuKey(z===0?"confirm":z===1?"cancel":z===4?"prev":z===5?"next":z===12?"up":z===13?"down":z===14?"left":z===15?"right":w)):!M&&this.padPressed.has(z)&&(this.padPressed.delete(z),this.lift("pad"+v))}}else this.padIndex>=0&&this.detach();const r=V(1,ee(s,o));this.moveX=s/r,this.moveZ=o/r}}const Hh=1,Uh="skyfall.shijing.slot.1",Oh="skyfall.shijing.options.1",Ai=n=>n==="old"?"父亲旧剑":"照水",o1=n=>n==="blade"?"裂石":"回风",Wh=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!1,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),Ha=()=>({schema:Hh,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:Lt.slice(0,6).map(n=>n.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),be=(n,e)=>n.flags.includes(e),dt=(n,e)=>{n.includes(e)||n.push(e)},on=n=>["petal","bamboo","spring"].filter(e=>be(n,e)).length,Tt=n=>110+(n.level-1)*14+it(n,"root")*10+it(n,"hp"),is=n=>92+(n.level-1)*5+it(n,"step")*4+it(n,"energy"),i0=n=>68+(n.level-1)*6+it(n,"soul")*5+it(n,"mp"),Pi=n=>60+(n.level-1)*6+it(n,"root")*4+it(n,"poise"),gi=n=>3+Number(be(n,"salve"))+Number(be(n,"cup")),Li=n=>n.level>=10?1/0:58+25*n.level+3*(n.level-1)**2,P1=n=>14+(n.level-1)*2+it(n,"force")+it(n,"attack")+(n.weapon==="old"?n.oldRank*4:6+n.waterRank*4),Nh=(n,e)=>{const t=e==="old"?n.oldRank:n.waterRank;return{copper:22+t*18,ore:1+t}},Ff=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],Ua=n=>we(n/3600)+" 时 "+String(we(n/60)%60).padStart(2,"0")+" 分";function or(n){if(!n||typeof n!="object")return!1;const e=n;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function Af(){try{return Qh(localStorage.getItem(Uh))}catch{return null}}function Qh(n){try{if(!n)return null;const e=JSON.parse(n);if(!e||e.schema!==Hh||!or(e.loc)||!e.updated)return null;const t=Ha();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:V(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(a=>typeof a=="string"&&a.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=D(we(t.level),1,10),t.chapter=D(we(t.chapter),0,5),A3(t),t.quick=D(we(t.quick),0,3),t.hp=D(t.hp,1,Tt(t)),t.mp=D(t.mp,0,i0(t)),t.doses=D(we(t.doses),0,gi(t)),t.charge=D(t.charge,0,100),t.oldRank=D(we(t.oldRank),0,3),t.waterRank=D(we(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&be(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),or(e.pin)&&(t.pin=s(e.pin)),or(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),dt(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function Ih(n){try{return n.updated=Date.now(),localStorage.setItem(Uh,JSON.stringify(n)),!0}catch{return!1}}function Pf(){const n=Wh();try{const e=JSON.parse(localStorage.getItem(Oh)||"{}");for(const t of Object.keys(n))typeof e[t]==typeof n[t]&&Object.assign(n,{[t]:e[t]});n.gamma=D(n.gamma,.65,1.5),n.zoom=D(n.zoom,2,6),n.view=D(n.view,40,74),n.scale=D(n.scale,.6,1.5),[0,30,45,60,90,120].includes(n.fps)||(n.fps=0),n.bloom=D(n.bloom,0,2),n.vignette=D(n.vignette),n.foliage=D(n.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(n.weather)||(n.weather="auto"),n.quality=D(Math.round(n.quality),0,3),n.deadzone=D(n.deadzone,.04,.34),["hybrid","hold","toggle"].includes(n.sprint)||(n.sprint="hybrid"),n.sensitivity=D(n.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])n[t]=D(n[t])}catch{}return n}function Yh(n){try{localStorage.setItem(Oh,JSON.stringify(n))}catch{}}const Be=(n,e,t,s,o,i=2.31,a=0,r="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,yaw:a,zone:r}),b0=[Be("father","林铁匠","person",10.98,-6,2.94,.18),Be("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),Be("seller","阿芷","person",-7.3,-4.57,2.59,2.37),Be("hunter","顾山","person",-93.9,-87.2,2.88,4.57),Be("guide","白衣客","person",-1.7,-99.3,3.12,2.53),Be("well","古井","well",0,0,3.72),Be("home","枫下","circle",3.26,5.36,2.31,.08),Be("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),Be("forest","听竹亭","circle",53.43,34.42,2.4,.12),Be("pass","山门","circle",6.11,-86.12,2.4,.14),Be("summit","望云台","circle",-90.2,-105.96,2.4,.39),Be("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),Be("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),Be("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),Be("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),Be("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),Be("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),Be("walkBox","栈道木箱","chest",54.12,-82.21,2.26,2.96),Be("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),Be("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),Be("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),Be("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),Be("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),Be("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),Be("anvil","铁砧","forge",11.41,-6.99,2.27,.17),Be("gate","界碑","monument",118.14,-168.32,2.62,2.31),Be("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),Be("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),Be("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[n,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.01,53.3],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())b0.push(Be("herb"+n,"青心草","herb",e,t,2.01,n*1.5));for(const[n,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())b0.push(Be("ore"+n,"赤铜矿","ore",e,t,2.18,.12*n,n>=12?"under":"surface"));const $e=Object.fromEntries(b0.map(n=>[n.id,n])),ir=b0.filter(n=>n.kind==="circle"),Lf=b0.filter(n=>n.kind==="seal"),Ht=(n,e,t,s,o,i=9,a="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,zone:a}),L1=[Ht("petal","失心樵夫","shade",-78.25,50.67,7),Ht("spring","失心渔夫","shade",-48,-29.32,7.3),Ht("bamboo","失心猎户","shade",47.44,56.18,7.1),Ht("hill","山匪","duelist",-5.44,-61.15,8),Ht("brook","山匪","duelist",66,-6.21,7.8),Ht("wild","失心猎户","shade",-98.91,-68.22,7.3),Ht("upper","浊影剑客","duelist",76.39,-134.58,7.3),Ht("step","山匪","duelist",-27.87,-124.41,7.6),Ht("cliff","浊影剑客","duelist",136.5,-130,7.5),Ht("valley","失心樵夫","shade",-19.13,86.9,8.4),Ht("lake","失心渔夫","shade",-46.27,70.39,7.9),Ht("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),Ht("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),Ht("boss","黑衣人","boss",1.44,-104.9,12.5)],an=Object.fromEntries(L1.map(n=>[n.id,n])),Cf=b0.filter(n=>n.kind==="herb"),Vc=b0.filter(n=>n.kind==="chest");function Gi(n,e){return e.id==="father"?n.chapter<4:e.id==="guide"||e.id==="memory"?n.chapter>=4:e.kind==="seal"?!be(n,e.id):e.kind==="blade"?!be(n,"riverSword"):e.kind==="herb"||e.kind==="ore"?!n.opened.includes(e.id):!0}const $h={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function ar(n,e){let t=1/0,s;for(const o of e){const i=je(n.loc,o)+(n.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function es(n,e=n.target){let t=e==="main"?Ff[n.chapter]:$h[e],s="",o="",i=null,a=!1;if(e==="main")switch(n.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=$e.father;break;case 1:{const r=Lf.filter(l=>!be(n,l.id)),c=ar(n,r);o="平息浊痕  "+on(n)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=c||$e.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=$e.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=an.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=$e.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=be(n,"ember")?null:$e.memory,a=!0}else if(e==="herbs"){a=be(n,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const r=be(n,"needHerbs")&&n.herbs<3;o=a?"药葫芦已扩充":r?"采青心草  "+n.herbs+" / 3":"拜访姜婆婆",i=a?null:r&&ar(n,Cf.filter(c=>Gi(n,c)))||$e.aunt}else if(e==="letter")a=be(n,"letterDone"),o=a?"家书已送达":be(n,"answer")?"将回信带给阿芷":be(n,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=a?null:be(n,"letter")&&!be(n,"answer")?$e.hunter:$e.seller;else if(e==="spring")a=be(n,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=a?"已取得照水":n.loc.zone==="surface"?"沿古井下到暗河":n.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=a?null:n.loc.zone==="surface"?$e.well:n.cleared.includes("watcher")?$e.blade:an.watcher;else if(e==="vista"){const r=Ye.filter(c=>!n.seen.includes(c.id));a=!r.length,o="踏访石井村  "+(13-r.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=ar(n,r.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:a}}function nn(n){const e=n.pin||es(n).dest;return!e||e.zone===n.loc.zone?e:n.loc.zone==="under"?$e.rope:$e.well}const Rf={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},Df=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class Ef{constructor(e,t,s){this.r=e,this.w=t,this.e=s,this.billet=bd(e,t.surface);function o(i,a,r=[],c=0){const l=new Vi(e,t.surface,a,i.name);l.model.visible=!1,l.pos.set(i.x,t.land.support(i.x,i.z),i.z),l.yaw=i.yaw,l.floor=t.land.sole;const h={a:l,q:i,route:r,next:1,wait:c*.81,phase:0,working:!1};return a==="smith"&&(h.hammer=gd(l),l.workWeight=1),a==="vendor"&&r.length&&(l.mat.uniforms.uIndex.value=2),h}for(const i of b0){if(i.kind!=="person")continue;const a=o(i,Rf[i.id]);this.cast.set(i.id,a),this.all.push(a)}for(const[i,[a,r,c]]of Df.entries()){const[l,h]=c[0];this.all.push(o({id:"passer"+i,kind:"person",name:r,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},a,c,i))}}r;w;e;billet;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a,q:r,route:c}=i,l=je(a.pos,t.pos),h=je(a.pos,this.r.cam.position),d=Gi(s,r)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(a.model.visible=d,!d)continue;a.opacity=1-j(47,57,h);const p=o===r.id;if(p&&r.id==="guide"&&s.chapter===4)continue;const f=Ee(t.pos.x-a.pos.x,a.pos.z-t.pos.z),u=r.id==="father",b=l<(u?i.working?3.11:3.56:2.87)||p;let m=0,g=b?f:r.yaw;if(u){if(p&&s.chapter===2)continue;const v=this.time/1.616%1;i.working=!b,a.workWeight=ne(a.workWeight,!b&&U(We(a.yaw-.205))<.21?1:0,14,e),b?a.action("work",i.phase):(a.action("work",v),i.phase<Mo&&v>=Mo&&a.workWeight>.99&&(a.action("work",Mo),this.e.cue("forge",o0.clone(),.87,a)),g=.205),b||(i.phase=v)}else if(c.length){const v=c[i.next];i.wait-=e;const w=v[0]-a.pos.x,z=v[1]-a.pos.z,x=Ee(w,-z);if(b||(g=x),!b&&i.wait<0&&U(We(x-a.yaw))<.68){const M=a.pos.clone();this.w.land.move(a.pos,k(x)*e*1.23,-T(x)*e*1.23,.269),ee(w,z)<.32||je(M,a.pos)<.001&&e>.002?(i.next=(i.next+1)%c.length,i.wait=i.next===1?3.87:.56):m=1.23}}else!p&&r.id==="aunt"?a.action("bow",.27+.114*k(this.time*1.45)):a.action("idle",0);a.yaw=ss(a.yaw,g,p?6.72:3.81,e),a.look=b?D(-We(f-a.yaw),-.71,.71):.32*k(this.time*.83+r.x),a.tilt=b?D((t.pos.y-a.pos.y)*.23,-.16,.17):0,a.speed=ne(a.speed,m,11,e),a.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=je(t.pos,s);if(o<.61&&U(s.y-t.pos.y)<1.2){const i=Ee(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,k(i)*(.613-o),T(i)*(.613-o),.349,e.airborne)}}}}const i1=7528399,Bf=16373380;function Vf(n,e){const o=e?1.62:1.14;n.cyl(0,-.147,0,o,.351,"slab",8028797,24,o-.044),n.cyl(0,.036,0,o*.86,.041,"granite",7370873,32);for(const i of[.393,.64,.91,.978]){const a=o*i;n.ring(0,.058,0,a,a,.017,"bronze",i===.64?10194541:Ne,58,5)}for(let i=0;i<16;i++){const a=i/16*G,r=n.frame(0,.066,0,a);if(i%2)r.box(0,0,o*.551,.012,.022,.667*o,"bronze",10454370),r.box(0,0,o*.79,.074,.023,.075,"bronze",Ne,.785);else{for(let c=0;c<3;c++){const l=(.68+c*.08)*o;if(i/2&1<<c)r.box(0,0,l,.298,.012,.046,"bronze",Ne);else for(const h of[-.097,.097])r.box(h,0,l,.119,.012,.041,"bronze",Ne)}r.box(0,0,o*.496,.134,.025,.132,"bronze",12756861,.785),r.box(0,.018,o*.493,.091,.016,.091,"granite",5595995,.785)}}n.cyl(0,.06,0,o*.368,.043,"slab",4345938,32),n.ring(0,.082,0,o*.287,o*.287,.013,"metal",Ne,40,5);for(let i=0;i<8;i++)n.frame(0,.08,0,i*P/4).patch("bronze",Ne,5,4,(r,c,l)=>l.set((r-.5)*.137*k(c*P),.009+.017*k(c*P)*k(r*P),.367*c),.14,.35);if(n.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const i of[-1,1]){const a=n.frame(i*1.25,0,-1.1);a.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),a.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),a.cyl(0,.938,0,.295,.095,"bronze",Ne,8),a.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let r=0;r<6;r++)a.frame(0,.916,0,r*P/3).rod(y(0,0,.12),y(0,.293,.257),.045,.012,"bronze",Ne,6)}}function Gc(n,e){const t=e==="seal",s=e==="soul",o=t?15876632:s?16759872:i1,i=t?.56:s?.31:e==="eye"?1.054:.73;n.ring(0,0,0,i,i,.009,"bright",o,58,4),n.ring(0,.021,0,i*.962,i*.962,.004,"bright",o,58,4);for(let a=0;a<8;a++){const r=n.frame(0,0,0,a*P/4);r.box(0,0,i,.068,.012,.068,"bright",o,.785),r.box(0,-.013,i*.881,.012,.014,i*.14,"bright",o);for(let c=0;c<3;c++)r.box(.071+c*.04,0,i-.014,.01,.012,.045,"bright",o)}for(const a of[-1,1])n.frame(0,0,0,a*P/2).patch("bright",o,1,27,(c,l,h)=>{const d=i*(.87-.69*l),p=G*l;h.set(d*T(p),.034+l*.603+c*.009*k(l*P),d*k(p))},1,.7,(c,l)=>.4+.65*k(l*P))}function Gf(n,e){n.box(0,.238,0,.956,.46,.541,"timber",10249018),n.box(0,.046,0,1.05,.095,.617,"metal",ut),n.box(0,.456,0,1.041,.061,.629,"bronze",Ne),n.box(0,.484,0,.944,.05,.487,"dark"),n.box(0,.517,0,.833,.071,.419,"bright",Bf),n.box(0,.538,0,.585,.053,.371,"linen",8922916),n.box(0,.394,.331,.133,.181,.036,"bronze",Ne),n.ring(0,.414,.342,.048,.048,.015,"metal",ut,11,4);for(const o of[-1,1]){n.box(o*.417,.259,0,.069,.42,.604,"metal",ut);for(const i of[.106,.239,.379])n.ball(o*.415,i,.308,.016,.016,.012,"bronze",Ne,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let o=0;o<6;o++){const i=(o-2.5)*.303;s.box(0,-.119+.382*T(i),.382*k(i),1.034,.055,.118,"wood",13011798,N(i,0,0));for(const a of[-1,1])s.box(.417*a,-.118+.382*T(i),.382*k(i),.054,.079,.125,"metal",ut,N(i,0,0)),s.box(.506*a,.019+.169*T(i),.281*k(i),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Ne),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function Hf(n,e){const t=se(e*391+78);for(let o=0;o<12;o++){const i=n.frame(0,.014,0,o*G/12),a=.23+.26*t(),r=.27*t();i.patch("plain",K(o%3===0?3245655:7250243,.73+t()*.4),4,6,(c,l,h)=>{h.set((c-.5)*.121*k(P*l),a*k(l*2.24),l*r+.017*k(c*P))},.091,.28,(c,l)=>.44+l*.81)}n.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=n.frame(0,.546,0,.54);for(let o=0;o<7;o++)s.frame(0,0,0,o*G/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,N(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function Uf(n,e){const t=se(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const o=.34*t()-.17,i=.34*t()-.17,a=n.frame(o,-.039,i,N(.47*(t()-.5),s*2,.73*(t()-.5))),r=.18+t()*.37;a.loft([[-.043,.109],[.162,.142],[r,.074],[r+.074,.003]],"granite",K(3287346,.31+1.33*t()),6),a.ring(0,r-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function Of(n,e){const t=se(e);for(let s=0;s<6;s++){const o=n.frame(t()*.41-.19,0,t()*.42-.2,N(t()-.44,0,t()-.63)),i=.119+t()*.249;o.loft([[-.079,.09],[i*.56,.13],[i,.098],[i+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),o.ring(0,i,0,.089,.093,.008,"bright",15767862,6,3)}}function Wf(n,e,t){switch(e.kind){case"eye":case"circle":Vf(n,e.kind==="eye");break;case"herb":Hf(n,t);break;case"ore":Of(n,t);break;case"seal":Uf(n,e.id);break;case"monument":case"tablet":{n.box(0,.122,0,1.78,.358,.92,"granite",11842982),n.box(0,.439,0,1.047,.321,.693,"slab",13026488),n.box(0,1.43,0,.981,1.762,.438,"slab",9013382),n.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),n.box(0,2.4,0,1.37,.26,.645,"granite",11512219),n.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)n.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Ne,N(0,0,.785));break}case"blade":{n.cyl(0,.226,0,.772,.41,"granite",12171953,8,.614),n.cyl(0,.421,0,.474,.26,"slab",7634291,8,.294),n.ring(0,.555,0,.288,.288,.021,"bright",i1,21,4),ah(n,0,.54,0,.08),n.box(-.037,.986,.014,.018,.91,.017,"bright",i1,N(0,0,.08));break}case"ember":{n.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),n.box(.092,.216,0,.159,.151,.241,"metal",ut,.25),n.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class Nf{constructor(e,t){this.r=e,this.world=t;for(const[o,i]of b0.entries()){if(["person","well","rope","forge"].includes(i.kind))continue;const a=i.zone==="under"?t.cave:t.land,r=i.zone==="under"?t.under:t.surface,c=a.floor(i.x,i.z),l=y(i.x,c,i.z),h=new ot(0),d=new ot;i.kind==="chest"?Gf(h,d):Wf(h,i,o);const p=h.finish(e,r,i.name);p.position.copy(l),i.zone==="surface"&&["circle","eye"].includes(i.kind)&&p.quaternion.setFromUnitVectors(y(0,1,0),ji(i.x,i.z)),p.rotateY(i.yaw);const f={q:i,body:p,pos:l};if(i.kind==="chest"&&(f.lid=d.finish(e,p,"匣盖"),f.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(i.kind)){const u=new ot(0);Gc(u,i.kind),f.fx=u.finish(e,p,"灵纹")}this.entries.push(f)}const s=new ot(0);Gc(s,"soul"),s.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=s.finish(e,e.root,"残魂")}r;world;entries=[];souls;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const a=i.q,r=a.zone===this.world.zone&&Gi(s,a)&&i.pos.distanceToSquared(o)<(a.kind==="herb"||a.kind==="ore"?1024:5776);i.body.visible=r,r&&(i.lid&&(i.lid.rotation.x=ne(i.lid.rotation.x,s.opened.includes(a.id)?-1.834:0,7,t)),i.fx&&(i.fx.visible=a.kind!=="circle"||s.circles.includes(a.id),i.fx.position.y=(a.kind==="blade"?.573:.187)+(a.kind==="seal"?.553:.048)*(.5+.5*k(e*1.76+a.x)),i.fx.rotation.y=e*(a.kind==="seal"?-1.416:.338),a.kind==="seal"&&(i.fx.rotation.x=.34*T(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:a}=s.souls;this.souls.position.set(i,this.world.c.support(i,a)+.11+.063*k(e*2.66),a),this.souls.rotation.y=e*.88}}}class Qf{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const nr=y(),xa=y(),rr=(n,e)=>Ee(e.pos.x-n.p.x,n.p.z-e.pos.z);function vi(n,e){nr.copy(n.p),nr.y+=1.247,xa.subVectors(e.pos,n.p),xa.y+=e.elite?.118:0;const t=xa.length();return t<.47||n.c.cameraDistance(nr,xa.normalize(),t-.22)>=t-.225}class If{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Ee(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),o=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:o,yaw:o?rr(e,o):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,o=P,i=0){let a=null,r=1/0;for(const c of e.all){if(c===e.lock||!c.active||c.hp<=0||c.spec.zone!==e.zone||U(c.pos.y-e.p.y)>3.4)continue;const l=je(e.p,c.pos);if(l>t)continue;const h=We(rr(e,c)-s);if(U(h)>o||i&&i*h<.021)continue;const d=i?U(h)*5.2+l*.174:l+U(h)*3.23-(c.aggro?1.56:0);d>=r||!vi(e,c)||(r=d,a=c)}return a}frame(e,t){const{input:s,cam:o}=e;if(s.hit("target")){const d=e.lock;e.lock=d?null:this.pick(e,15.5,o.yaw),e.lock?e.e.cue("lock",e.lock.pos):d||o.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const i=e.lock;if(!i)return;if(i.hp<=0||i.distance>19||!i.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=vi(e,i)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}U(s.padLook)<.29&&(this.latch=!1),this.cool=V(0,this.cool-t);const a=U(s.padLook)>.712&&!this.latch;a&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:D(s.lookX,-112,112));const r=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!r){this.flick=0;return}const c=r||(a?Math.sign(s.padLook):U(this.flick)>73?Math.sign(this.flick):0);if(!c)return;this.flick=0,this.cool=.273;const l=rr(e,i),h=this.pick(e,15.5,l,P,c);h&&(e.lock=h,this.hidden=0,e.e.cue("lock",h.pos))}}const N0=(n,e,t,s,o,i,a,r)=>({duration:n,hit:e,damage:t,poise:s,reach:o,arc:i,cost:a,drift:r}),ws={light:N0(.529,.376,1,11,2.35,1.235,10,.475),reverse:N0(.512,.394,1.04,14,2.47,1.4,11,.47),finish:N0(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:N0(.874,.564,1.97,35,2.77,.96,22,.932),lunge:N0(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:N0(.876,.413,2.24,31,3.59,P,19,.68),spell:N0(.808,.476,2.09,22,13,.677,8,0),burst:N0(1.41,.461,4.88,69,5.71,P,0,1.17),riposte:N0(.952,.414,4.1,0,2.78,.81,0,.68)},cr=n=>Object.hasOwn(ws,n),us=(n,e)=>Ee(e.x-n.x,n.z-e.z),jt=(n,e)=>n.clone().add(y(0,e,0)),lr=(n,e,t)=>1-(1-j(n,e,t))**2,Yf={shade:64,duelist:93,watcher:235,boss:354},$f={shade:46,duelist:64,watcher:86,boss:105},Kf={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},_f={shade:14,duelist:18,watcher:24,boss:25};class Xf{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new Vi(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}get preparation(){return this.attack==="heavy"?.268:.187}get swingTime(){return(this.attack==="heavy"?.924:this.attack==="lunge"?.724:.663)*(this.second?.81:1)}get timeToHit(){if(this.state!=="wind"&&(this.state!=="attack"||this.hit))return 1/0;const e=(ws[this.attack].hit-this.preparation)/(1-this.preparation);return(this.state==="wind"?this.duration+this.swingTime*e:this.duration*e)-this.clock}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(Yf[this.kind]*s),this.guard=0,this.maxGuard=$f[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%G,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class Zf{constructor(e,t,s,o,i,a,r,c,l){this.r=e,this.hero=s,this.input=i,this.cam=a,this.prefs=c,this.e=l,this.s=r,this.c=o,this.all=L1.map((h,d)=>new Xf(e,t,h,d))}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;aim=new If;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!be(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=is(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&vi(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=V(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=D(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=V(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,o=0,i=0,a=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:a},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=ee(e,t)<.1,i=o?this.cam.yaw+P:Ee(e,-t),a=this.lock?us(this.p,this.lock.pos):o?this.cam.yaw:i,r=k(i-s.yaw);this.lead=U(r)>.27?Math.sign(r):-this.lead,s.movement.beginEvade(s.yaw,i,a,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",af,k(i),-T(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",a=e==="spell"?Il(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<a){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const r=ws[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(r.cost))return;s.mp-=a,i&&(this.artCD=4.6*$a(s)),e==="spell"&&(this.spellCD=5.9*$a(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=this.aim.attack(this,e==="spell"?13.6:r.reach+r.drift+1),l=e==="riposte"?o:c.target,h=l?us(this.p,l.pos):c.yaw,d=l?Z(r.drift,V(0,je(this.p,l.pos)-.938)):r.drift,p=y().copy(this.p);d>0&&this.c.move(p,k(h)*d,-T(h)*d);const f=D((p.x-this.p.x)*k(h)-(p.z-this.p.z)*T(h),0,d);this.hero.movement.beginCut(this.hero,f,h),this.set(e,r.duration,k(h),-T(h),t,l||null),this.current.advance=f,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=Hr(this.s);if(!Vr(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":zs[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=Tt(this.s))&&(!e.mp||this.s.mp>=i0(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=ws[e];let i=0;for(const a of this.all){if(!a.active||a.hp<=0||U(a.pos.y-this.p.y)>2.62||e==="riposte"&&a!==t.lock)continue;const r=je(a.pos,this.p);if(r>o.reach+.14||!vi(this,a))continue;const c=us(this.p,a.pos);if(U(We(c-this.hero.yaw))>o.arc&&r>1||e==="spell"&&t.lock&&a!==t.lock&&je(t.lock.pos,a.pos)>2.36)continue;const l=e==="riposte"||Math.random()<Ol(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(P1(s)*o.damage*h*P3(s,e)*(l?Wl(s):1)*(a.boss?.94:1));this.hurtFoe(a,d,o.poise*(1+t.charge*.71)*Br(s)*(e==="burst"&&s.element===0?1.15:1),l,e),i++,e==="spell"&&this.e.cue("crystal",jt(a.pos,1.17),1.5)}i>0&&(this.freeze=V(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=Z(Tt(s),s.hp+18+(s.school===6?Math.round(Tt(s)*.1):0)),s.mp=Z(i0(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=Z(i0(s),s.mp+(s.element===1?6.5:4.8)*Z(i,2)),s.school===6&&(s.hp=Z(Tt(s),s.hp+2*Z(i,2)))),e!=="burst"&&this.spark(7.6*Z(2,i))))}hurtFoe(e,t,s,o,i){e.hp=V(0,e.hp-t),e.guard=Z(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(jt(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",jt(e.pos,1.26),o?1.54:1,e.a);const a=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):a?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const r=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,k(this.hero.yaw)*r,-T(this.hero.yaw)*r,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",jt(e.pos,1.25)),this.e.damage(jt(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),dt(this.s.cleared,e.id),this.e.damage(jt(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=ws[s],i=o.reach+(e.elite?.22:0),a=je(this.p,e.pos),r=U(this.p.y-e.pos.y);if(this.isDead||r>2.5||a>i||U(We(us(e.pos,this.p)-e.a.yaw))>o.arc+.13||!vi(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(jt(this.p,1.86),"无隙","parry"));return}const c=this.guard&&U(We(us(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=V(2,Math.round(_f[e.kind]*h*l*98/(98+Nl(this.s))));if(c&&this.parry>0){e.guard=Z(e.maxGuard,e.guard+V(25,o.poise*2.21)*Br(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=Z(i0(this.s),this.s.mp+8),this.armor=V(0,this.armor-22),this.energy=Z(is(this.s),this.energy+18),this.e.damage(jt(this.p,1.84),"卸势","parry"),this.e.cue("parry",jt(this.p,1.28)),this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=V(0,this.energy-12*l),this.fatigue=.71,d=Math.round(d*.234),this.e.cue("clash",jt(this.p,1.17))):this.e.cue("hurt",jt(this.p,1.11)),this.s.hp=V(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(jt(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=Pi(this.s)||c&&this.energy<.5?(this.armor=Pi(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43);const p=c?.135:.341;this.c.move(this.p,k(e.a.yaw)*p,-T(e.a.yaw)*p,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=je(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=V(0,e.alert-t),e.cooldown-=t,o.hit=V(0,o.hit-t*6.4);const a=D(e.clock/V(.001,e.duration)),r=je(e.pos,e.spawn),c=us(e.pos,this.p),l=U(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=V(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=o.yaw,p="idle",f=0;if(o.steel=ne(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",a),o.opacity=1-j(.67,1,a),o.speed=0,o.pose(t),a>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||r>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),!e.boss&&!be(this.s,"combat")&&this.prefs.help&&(dt(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(jt(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=o.yaw,o.yaw=e.index*1.23%G+k(this.time*.41+e.index)*.39;break;case"return":{d=us(e.pos,e.spawn),o.yaw=ss(o.yaw,d,8.5,t),h=3.1,(r<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const b=e.seq%3===2,m=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=c,o.yaw=ss(o.yaw,c,8.65,t),e.wait=V(0,e.wait-t),i>(m?4.16:b?2.38:1.926)||l>1.66?h=Kf[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&U(We(o.yaw-c))<.495?(e.attack=m?"lunge":b?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(b?1.47:m?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",jt(e.pos,1.6),b?1.3:.75)):e.wait>.04&&(d=c+(i<1.57?P:P*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=ss(o.yaw,c,4.61,t),p=e.attack,f=e.preparation*a,o.steel=k(P*a*.61)*.89,a>=1&&e.start("attack",e.swingTime);break;case"attack":{const b=ws[e.attack];p=e.attack,f=R(e.preparation,1,a),d=o.yaw,a<.43&&i>1.04&&(h=e.attack==="lunge"?5.13:1.06),f>b.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),a>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":p="impact",f=a,a>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":p="break",f=a,a>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const u=e.state==="attack"?23:13;e.vx=ne(e.vx,h*k(d),u,t),e.vz=ne(e.vz,-h*T(d),u,t),ee(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&l<1.58&&this.c.move(e.pos,-k(c)*(.879-i),T(c)*(.879-i),.325),o.speed=ee(e.vx,e.vz),o.drive=T(d-o.yaw),o.side=k(d-o.yaw),o.action(p,f),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=D(t.time/t.duration);if(this.hero.action(t.kind,o),cr(t.kind)){const a=t.kind,r=ws[a],c=t.lock?je(t.lock.pos,this.p):99,l=Ee(t.x,-t.z);this.hero.yaw=t.startYaw+We(l-t.startYaw)*j(0,.147,o);const h=a==="heavy"||a==="finish"?.282:.086,d=h>.2?.66:.604,p=Z(V(0,c-.938),t.advance*(lr(h,d,o)-lr(h,d,s))),f=V(1,Math.ceil(p/.155));for(let u=0;u<f;u++)this.c.move(this.p,t.x*p/f,t.z*p/f);this.hero.movement.shortenCut(this.hero,t.advance*lr(h,d,o)),o>=r.hit&&!t.hit&&(t.hit=!0,this.hitTest(a,t)),a==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const a=this.s,r=a.hp,c=Hr(a),l=v1[a.quick];if(!a[l])return;a[l]--,a.hp=Z(Tt(a),a.hp+Math.round(Tt(a)*c.hp*Gr(a))),a.mp=Z(i0(a),a.mp+c.mp),this.spark(c.qi),this.e.damage(jt(this.p,1.69),a.hp>r?"+"+Math.round(a.hp-r):zs[a.quick],"heal"),this.e.cue("drink",jt(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const a=Jr(o)-Jr(s),r=V(1,Math.ceil(a/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<r;c++)this.c.move(this.p,t.x*a/r,t.z*a/r);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&cr(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,o=this.cam,i=this.hero,a=!i.airborne,r=k(o.yaw),c=T(o.yaw),l=s.moveX*c+s.moveZ*r,h=s.moveX*r-s.moveZ*c,d=ee(l,h);(d<.038&&i.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),i.intent=d>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const p=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||p&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||p&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=l,this.evadeZ=h),this.dodgeBuffer>0){const f=d>.1;this.roll(f?l:this.evadeX,f?h:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,i.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&cr(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,i.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(d>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,i.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const f of["attack","art","burst","spell","heal","heavy"])s.hit(f)&&(this.buffer=f,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const f=this.buffer;this.buffer="",this.queue=0,f==="attack"&&this.swing("light"),f==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),f==="spell"&&this.swing("spell"),f==="burst"&&this.swing("burst"),f==="heal"&&this.heal(),f==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(i,0,i.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),i.action("heavy",j(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const f=D(this.heavyTime/.9),u=i.phase;this.heavyTime=0,i.action("idle",0),this.swing("heavy",f),this.current&&this.current.kind==="heavy"&&(this.current.time=u*ws.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=di,i.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),i.speed=ne(i.speed,0,21,e),this.motion(e);else{const f=this.c.water(this.p.x,this.p.z)>this.p.y+.136,b=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,m=d>.167&&(b||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,g=Va.walk*Z(1,d*2.11),v=this.strolling?g:R(g,Va.jog,j(.409,.944,d)),w=Z(1,d*1.39),z=(this.heavyTime>0?1.2*w:this.guard?1.92*w:m?V(v,Va.sprint*w):v)*(f?.66:1),x=d>.025?1/d:0;m&&a&&(this.energy=V(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const M=i.airborne?3.55:d>.03?14.7:20;this.velocity.x=ne(this.velocity.x,l*x*z,M,e),this.velocity.z=ne(this.velocity.z,h*x*z,M,e);const S=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,q=S?us(this.p,S.pos):this.guard||this.heavyTime>0?this.cam.yaw:d>.01?Ee(l,-h):i.yaw;i.yaw=i.movement.steer(i,q,!!S||this.guard,e);const F=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,i.airborne);const A=je(F,this.p);this.distance+=A,i.speed=ne(i.speed,Z(7.2,A/V(1e-4,e)),18,e);const L=Ee(this.velocity.x,-this.velocity.z)-i.yaw;i.drive=T(L),i.side=k(L)}if(i.airborne){this.p.y+=e*(this.fall-.5*bi*e),this.fall-=bi*e;const f=this.c.support(this.p.x,this.p.z);if(this.p.y<=f){this.p.y=f,i.airborne=!1;const u=this.lastGround.y-f;if(u>5.7)if(u>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const b=Z(this.s.hp-1,Math.round((u-5.2)*8));this.s.hp-=V(0,b),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}i.fallSpeed=this.fall,i.guard=this.guard?1:0,i.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=V(0,this.freeze-e),this.slow=V(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=V(0,this.queue-s),this.guardBuffer=V(0,this.guardBuffer-s),this.jumpBuffer=V(0,this.jumpBuffer-s),this.dodgeBuffer=V(0,this.dodgeBuffer-s),this.tired=V(0,this.tired-s),this.grace=V(0,this.grace-s),this.comboGap=V(0,this.comboGap-s),this.fatigue=V(0,this.fatigue-s),this.parry=V(0,this.parry-s),this.artCD=V(0,this.artCD-s),this.spellCD=V(0,this.spellCD-s),this.drinkCD=V(0,this.drinkCD-s),this.latest=V(0,this.latest-s),this.autoStow=V(0,this.autoStow-s),this.tipTimeout=V(0,this.tipTimeout-e),this.damage=V(0,this.damage-e*1.18),this.idleJump=V(0,this.idleJump-s),t.hit=V(0,t.hit-s*5),t.steel=ne(t.steel,(this.s.weapon==="river"?.21:0)+D(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=je(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));this.isDead?this.motion(s):this.move(s,e);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=Z(is(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=V(0,this.armor-s*18)),this.s.mp=Z(i0(this.s),this.s.mp+s*(this.threatened?.63:1.97)),t.pose(s);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",y(0,-.096,-.047)),a=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(a?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const Hc={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},Uc={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function Dt(n){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(Uc[n]||Hc[n]||Hc.ring)+'" '+(Uc[n]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const To={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},xt=(n,e)=>e?(n%e+e)%e:0,T0=n=>n?" paper":"",ke=(n,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+n+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",n0=n=>'<div class="gold-line">'+n+"</div>",Ci=(n,e="")=>'<section class="lacquer '+e+'">'+n+"</section>",Fo=(n,e)=>n.toFixed(e).replace(/\.0+$/,""),Kh=(n,e)=>"<kbd>"+n+"</kbd>"+e;function E0(n,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>'}const Oc={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},j0=n=>Oc[n]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Oc[n]+'"/></svg>':Dt(n),Wc={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},_h=n=>n in Wc?E0(Wc[n],"bronzes"):j0(n),vn=n=>E0(n,"marks"),Xh=n=>ke("goArts",'<span class="coin">'+Hl(n)+"</span><small>可用技能点</small>","talents-left");function Jf(n,e,t,s){const o=Object.keys(To).map((a,r)=>ke("tab-"+a,To[a],"folio-tab"+T0(a===e),!t||a===e)).join(""),i=(a,r,c)=>'<span title="'+r+'" aria-label="'+r+" "+c+'">'+_h(a)+c+"</span>";return'<header class="folio-nav"><div>'+ke("prev",s?"LB":"[","turn",!t,"上一页")+o+ke("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",n.xp)+i("ingot","铜钱",n.copper)+i("stone","灵晶",n.crystals)+i("circle","精魄",n.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+To[e]+"</div>"}function a1(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(n,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function Zh(n,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let a="M"+n+" "+e;for(let r=1;r<=13;r++){const c=Math.sin(r*221+o*379)*9;a+="L"+(n+Math.cos(i)*t*r/13+c)+" "+(e+Math.sin(i)*t*r/13+Math.sin(c)*6)}s+='<path d="'+a+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const ce=(n,e=document)=>e.querySelector(n),Ut=(n,e)=>{n.hidden===e&&(n.hidden=!e)},w0=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function Us(n,e){const t=ce("#"+n),s=D(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const Nc={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},C1=n=>n in Nc?vn(Nc[n]):Dt(n),Os=(n,e,t,s="")=>'<button data-key="'+n+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+C1(e)+"</span></button>",ms=(n,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+n+'"><span>'+C1(e)+"</span></button>",eu=()=>'<div class="badge-zone"><span id="area-name">村心广场</span><span id="seal-name">石井村</span></div>',tu=()=>`
 <div id="hud" class="hud">
  ${eu()}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${ms("heal","heal","饮药 · T","top")}
    ${ms("pack","pack","行囊 · B","west")}
    ${ms("map","map","舆图 · M","east")}
    ${ms("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${ms("spell","spell","流泉诀 · Z","top")}
    ${ms("heavy","heavy","重击 · K","west")}
    ${ms("guard","guard","卸势或防御 · Q","east")}
    ${ms("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${Dt("flame")+Dt("spring")+Dt("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${Os("art","art","剑技 · F","round skill")}
    ${Os("draw","sword","收剑或拔剑 · V","round")}
    ${Os("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${Os("jump","jump","跳跃 · 空格","round aux-jump")}
     ${Os("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${C1("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${Dt("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${Os("pause","menu","暂歇 · Esc")} ${Os("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${Dt("circle")}<span>已存档</span></div>
 </div>`,su=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class ou{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,ce("#app").insertAdjacentHTML("beforeend",tu()),this.root=ce("#hud");const a=s.all.length;ce("#enemy-ui").innerHTML=su().repeat(a),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const r of this.keyStates)t.bindButton(r,r.dataset.key);t.joystick(ce("#walkpad"),ce("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=r=>this.tip(r),i.onImpact=r=>this.impact(r)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;lastPlace="";lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;siteName="村心广场";touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.lastPlace=this.lastGoal="",ce("#impact-ui").replaceChildren(),ce("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,ce("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle,o=this.vista||(s.zone==="under"?"地下暗河":eo(s.p.x,s.p.z).name);if(this.lastPlace!==o){this.lastPlace=this.siteName=o;const i=ce("#area-name");i.textContent=o;const a=ce(".badge-zone");a.style.setProperty("--chars",String(o.length)),a.classList.remove("move-in"),a.offsetWidth,a.classList.add("move-in"),ce("#seal-name").textContent=s.zone==="under"?"井下":"石井村"}if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const i=es(e),a=e.pin?"前往标记处":i.goal,r=ce(".quest-tag");Ut(r,(this.prefs.tracking||this.guideTime>0)&&!!a&&!s.pending?.elite),a!==this.lastGoal&&(this.lastGoal=a,ce("#quest-goal").textContent=a);const c=nn(e);w0(ce("small",r),c&&this.guideTime>0?Math.round(je(s.p,c))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=V(t.hp,ne(this.lastHP,t.hp,3.2,e)),Us("life",t.hp/Tt(t)),Us("old-life",this.lastHP/Tt(t)),Us("mana",t.mp/i0(t)),Us("energy",s.energy/is(t)),Us("armor",s.armor/Pi(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/Tt(t)<.29),this.root.classList.toggle("empty",!Vr(t)),Ut(ce("#player-poise"),s.armor>0),Ut(ce("#breath"),s.energy<is(t)-.1||o);const i=t.charge>=99.9,a=ce("#ultimate");a.classList.toggle("full",i),Ut(a,o||i),a.style.setProperty("--stock",t.charge*3.6+"deg");const r=ce("#stats");w0(r,o?Math.ceil(t.hp)+" / "+Tt(t):""),w0(ce("#doses"),""+Vr(t));const c=(p,f)=>{const u=ce(p);u.classList.toggle("cooling",f>.08),u.setAttribute("data-time",f>0?f.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const p=this.keyStates.find(f=>f.dataset.key===d[l]);p&&(p.getAnimations().filter(f=>f.id==="ink-impact").forEach(f=>f.cancel()),p.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",D(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),ce("[data-key=guard]").classList.toggle("blocking",s.guard),ce("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),ce(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return U(o.x)>1+s||U(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){Ut(i,!1);continue}o.elite&&o.aggro&&(t=o);const a=o.pos.clone();a.y+=o.elite?2.37:2.16,Ut(i,this.anchor(i,a)),i.classList.toggle("locked",e.lock===o);const r=o.timeToHit,c=Number.isFinite(r);if(i.classList.toggle("red",c),c){const l=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",r<l),i.style.setProperty("--tell",String(D(r/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),w0(ce("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),ce("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),ce("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),Ut(ce("b",i),!o.elite||!o.aggro),Ut(ce("em",i),!o.elite||!o.aggro)}Ut(ce("#boss-hp"),!!t),t&&(w0(ce("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),Us("boss-v",t.hp/t.maxHp),Us("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,Ut(ce("#saving"),this.saveTime>0);const t=ce("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",w0(ce("b",t),s.text),w0(ce("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(D(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,Ut(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(D((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*k(Z(1,o.t*5.1)*P))+")"}}prompt(e){const t=ce("#interact"),s=e?.label||"";Ut(t,!!s),s&&w0(ce("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(w0(ce("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=ce("#route-arrow"),o=nn(e),i=!!o&&je(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(Ut(s,i),!i||!o)return;const a=o.x,r=o.z,c=t.c.support(a,r)+2.23,l=We(Ee(a-t.p.x,t.p.z-r)-t.cam.heading),h=y(a,c,r).project(this.r.cam),d=h.z>1||U(h.x)>.85||U(h.y)>.77;s.classList.toggle("clipped",d);const p=h.z>1?Math.sign(l)*.84:D(h.x,-.84,.84),f=h.z>1?.16:D(h.y,-.55,.74);s.style.left=50+p*50+"%",s.style.top=50-f*50+"%",ce("b",s).style.transform=d?"rotate("+l+"rad)":"",w0(ce("span",s),Math.round(je(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(Ut(this.root,i),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let a="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const r=this.prefs.sprint==="hybrid",c=r?"轻按 Shift":"L",l=r?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",h=this.i.gamepad;this.battle.lock&&this.uxTime<119?a=h?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?a=h?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+c+"  闪避":this.uxTime<11?a=h?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+l+"　·　E  互动":this.uxTime<18&&(a=h?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}a!==this.lastHelp&&(w0(ce("#hint"),a),this.lastHelp=a)}}const ht=(n,...e)=>({who:n,lines:e,options:[]}),l0="林铁匠",h0="林洛",wa="姜婆婆",uo="阿芷",hr="顾山",ka="白衣客";function iu(n,e){if(n==="father"){if(e.chapter===0){const s=ht(n,[l0,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[h0,"这是……我爹的字？","surprise"],[l0,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[l0,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[h0,"我去找他们。","resolve"],[l0,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[l0,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=ht(n,[l0,"已经平息了"+["零","一","两","三"][on(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=ht(n,[h0,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[l0,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[l0,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[h0,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[l0,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=ht(n,[l0,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(n==="aunt"){if(be(e,"salve"))return ht(n,[wa,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=ht(n,[wa,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=ht(n,[wa,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[wa,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(n==="seller"){if(be(e,"letterDone"))return ht(n,[uo,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(be(e,"answer")){const s=ht(n,[uo,"他回信了？这人，连字也不肯多写两个。","surprise"],[uo,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=be(e,"letter")?ht(n,[uo,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):ht(n,[uo,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[uo,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[be(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(n==="hunter"){if(be(e,"letter")&&!be(e,"answer")){const t=ht(n,[hr,"花都压扁了，倒还很香。她是不是又催我回去？"],[h0,"只说这几天村里不太平，叫你当心。"],[hr,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return ht(n,[hr,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(n==="guide"){if(e.chapter===4){const t=ht(n,[ka,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[h0,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[ka,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[ka,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[h0,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return ht(n,[ka,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return n==="memory"?ht(n,[h0,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[h0,"您说炉子响一声，就离天亮近一点。","grief"],[h0,"爹，我回来了。","grief"]):n==="record"?ht(n,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):n==="gate"?ht(n,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):n==="ashes"?ht("ashes",[h0,"爹！","urgent"],[l0,"别回头。剑……握稳了。","urgent"],[l0,"炉边的饭，记得趁热吃。","grief"]):ht(n,[h0,"山外起风了。"])}const au=`
uniform float uStage,uSkill,uBand;
varying vec3 v;
varying float eye;
void main(){
  float i=uBand;
  float p=uStage;
  float u=uv.x;
  float t=uv.y;
  float grand=step(.5,uSkill);
  float k=clamp((p-.005*i)*1.27,0.,1.);
  float progress=1.-pow(1.-k,2.);
  float arc=mix(.13,1.,progress);
  float a=1.73-p*(7.7+grand*1.7)+u*arc*(5.41+.27*i)+i*.034;
  float phase=2.*a-i*.491+.21*sin(6.*a+1.8*p);
  float swell=sin(3.14159*u);
  float wave=.049*sin(phase)+.033*sin(a*5.7+2.*p+i);
  float bias=(i-.9)*.179+.068*sin(phase+i*1.3);
  float thin=1.-step(.5,i)*.73;
  float radius=mix(1.2,3.217+grand*2.51,progress)*(1.-.223*u*u)+bias+wave;
  radius-=t*.892*thin*swell;
  float slope=.139+.125*grand+.172*sin(1.91*i);
  float y=.186*cos(1.87*a+.56*p)+.181*sin(a+i*.84)-.452*p+bias*.89;
  y+=slope*(t-.5)*swell+.084*wave*sin(8.*p)+.123*cos(phase+.68*p);
  y+=grand*(.387*sin(i-a-p*1.73)-.201*sin(3.6*p+a));
  vec3 xyz=vec3(sin(a)*radius,y,-cos(a)*radius);
  vec4 q=modelViewMatrix*vec4(xyz,1.);
  v=vec3(u,t,i);
  eye=-q.z;
  gl_Position=projectionMatrix*q;
}`,nu=`
uniform float uStage,uBand;
uniform vec3 uEnd;
varying vec3 v;
varying float eye;
void main(){
  float p=uStage;
  float u=uv.x;
  float t=uv.y;
  float i=uBand;
  float head=smoothstep(.02,.792,p);
  float tail=smoothstep(.18,1.,p);
  float along=mix(head,tail,u);
  vec3 right=normalize(vec3(uEnd.z,0.,-uEnd.x)+vec3(.0001,0.,0.));
  float turn=along*8.9+i*2.094395+p*4.;
  float pressure=sin(3.14159*along);
  float width=(1.-step(.5,i)*.724)*(.166+.32*pressure)*(.17+sin(3.14159*u));
  vec3 xyz=uEnd*along+vec3(0.,.443*pressure,0.);
  float radius=(.071+.185*pressure)*(.45+.477*i);
  xyz+=right*sin(turn)*radius;
  xyz.y+=cos(turn)*radius;
  xyz+=vec3(right.x*sin(turn*1.2),.807,right.z*sin(turn*1.2))*width*(t-.38);
  xyz.y+=.066*pressure*sin(9.81*turn+.23*t);
  vec4 q=modelViewMatrix*vec4(xyz,1.);
  v=vec3(u,t,i);
  eye=-q.z;
  gl_Position=projectionMatrix*q;
}`,ru=kt+`
varying vec3 v;
varying float eye;
uniform float uStage,uSkill;
void main(){
  float u=v.x, p=uStage,i=v.z;
  float spring=step(1.5,uSkill);
  float phase=13.51*u+2.071*i+1.411*p;
  float warp=noise2(vec2(phase,.293*i+p));
  float t=v.y+(warp-.5)*(.057+.129*u);
  float knots=noise2(vec2(phase*2.26,27.*t+warp*2.17));
  float grain=noise2(vec2(phase*4.23+knots*.681,t*71.));
  float stream=smoothstep(.422,.87,.707*knots+.55*grain+.21*warp-.138);
  float water=exp(-5.13*abs(t-.197))*(.28+.96*stream)*(.75+.253*grain);
  float line=exp(-abs(t-.092)*196.)+.35*exp(-abs(t-.195)*171.);
  line+=.32*exp(-abs(t-.38-.04*sin(phase))*162.);
  float spin=.5+.5*sin(phase*1.388+i);
  float flicker=mix(.155,1.,smoothstep(.13,.47,warp*.9+spin*.321));
  float edge=smoothstep(0.,.05,t)*(1.-smoothstep(.655,1.,t));
  float start=smoothstep(0.,.013+spring*.042,u);
  float fade=start*(1.-smoothstep(.17,1.,u))*smoothstep(.44,1.41,eye);
  fade*=smoothstep(0.,.13,p)*(1.-smoothstep(.52,1.,p));
  fade*=mix(1.,.61,step(.5,i))*edge*flicker;
  vec3 jade=mix(vec3(.014,.363,.32),vec3(.046,.897,1.123),warp);
  if(uSkill==1.)jade=mix(vec3(.049,.57,.57),vec3(.76,.71,.371),spin*spin*.91);
  vec3 dye=jade*water*(.38+.32*stream)+vec3(.58,1.13,1.31)*line*1.51;
  float absorption=clamp(fade*(.18*line+.378*water),0.,.7);
  gl_FragColor=vec4(dye*fade,absorption);
}`;function cu(n){const e=new rs(1,1,168,10),t={value:0},s={value:0},o={value:y()},i=h=>{const d=new $0;for(let p=0;p<3;p++){const f=new Kt(e,new Me({side:ct,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:t,uSkill:s,uEnd:o,uBand:{value:p}},vertexShader:h?nu:au,fragmentShader:ru}));f.frustumCulled=!1,f.renderOrder=14,d.add(f)}return d.visible=!1,n.r.effects.add(d),d},a=i(!1),r=i(!0);let c=!1;const l=y();return()=>{const h=n.actor,d=h.phase,p=h.mood,f=p==="burst"||p==="wheel";if(a.visible=f&&d>.238&&d<.948,r.visible=p==="spell"&&d>.167&&d<.608,a.visible&&(a.position.copy(h.pos),a.position.y+=1.037,a.rotation.y=-h.yaw,t.value=D((d-.238)/.71),s.value=p==="burst"?1:0),!r.visible){c=!1;return}const u=n.battle.current?.lock;c||(l.copy(h.socket("handL")),c=!0,o.value.set(12.81*k(h.yaw),.231,-12.81*T(h.yaw))),r.position.copy(l),u&&(o.value.subVectors(u.pos,l),o.value.y+=1.173),t.value=D((d-.167)/.441),s.value=2}}const L0=()=>new _e,yi={transparent:!0,depthTest:!0,depthWrite:!1,blending:k2,side:ct,forceSinglePass:!0};function lu(n,e){const t=new rs(1,1,90,8),s=new Me({...yi,uniforms:e,vertexShader:`
   uniform float clock;
   varying vec3 u;
   void main(){
     float id=float(gl_InstanceID), k=uv.x, edge=uv.y*2.-1.;
     float w=mod(id,2.), h=clock*(1.56-.137*id)+id*2.621;
     float arc=k*(4.3+.27*id)+h;
     float tap=sin(k*3.141592);
     float r=.188+.47*k+.071*sin(arc*2.+id);
     float y=.016-.19*tap+.16*sin(arc+.8*id)+k*k*(.13+.24*w)+.074*sin(h);
     float width=mix(.039,.012,w)*pow(max(.0001,tap),.65)*edge;
     r+=width*.8;
     vec3 p=vec3(cos(arc)*r,y+width,sin(arc)*r)+vec3(0.,.045,0.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     u=vec3(edge,tap,id);
   }`,fragmentShader:`
    varying vec3 u;
    uniform vec3 tint;
    uniform float still,clock;
    void main(){
      float core=exp(-45.*u.x*u.x), edge=exp(-2.7*u.x*u.x);
      float shine=.56+.36*cos(3.2*clock+u.z+u.y*4.);
      gl_FragColor=vec4(tint+core*(vec3(.21)+.28*tint),(.44*edge+.98*core)*shine*still*u.y);
    }`}),o=new co(t,s,5);return o.frustumCulled=!1,n.add(o),o}function hu(n,e){const t=new rs(1,1,72,4),s=new Me({...yi,uniforms:e,vertexShader:`
   uniform float form,clock;
   varying vec3 strip;
   void main(){
     float j=float(gl_InstanceID),s=uv.x,w=uv.y*2.-1.;
     float radius=sin(form*3.141593);
     if(j>6.5){
       // Two strands lift from each vanishing tip. Their starting point
       // follows the blade's clip threshold and its changing model scale.
       float along=mod(j,2.)*2.-1.,hand=mod(floor(j*.5),2.)*2.-1.;
       float cut=max(0.,1.097-1.19*smoothstep(.075,.798,form));
       float reach=min(cut/.51,along>0.?1.84:1.827)*(1.-.35*smoothstep(.11,.78,form));
       float u=s,light=1.,phase=j*2.39996;
       float size=mix(.041,.011,.5+.5*hand);
       if(j>10.5){
         // Small separated highlights travel with the same sweep, never
         // persisting as ambient dust after the change of form.
         float seed=fract(.618034*j);
         float point=fract(form*(1.12+.49*seed)+seed);
         u=point+(s-.5)*(.013+.061*seed);
         light=1.83*smoothstep(0.,.13,point)*(1.-smoothstep(.71,1.,point));
         size=.006+.027*seed;
       }
       float a=phase+.41*clock+3.7*u+.17*sin(phase+u*6.);
       float arch=sin(3.141593*u);
       vec3 p=vec3(hand*(.287+.113*sin(a))*arch,
         -.077*radius+u*(1.29+.32*radius)-.161*arch,
         reach*along*(1.-u)*(1.-u)-.31*u+.17*sin(a)*arch);
       if(j>10.5)p+=.174*arch*vec3(cos(a),sin(phase),sin(a));
       float d=w*size*sin(s*3.141593);
       p+=vec3(d,.74*d,hand*d);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       float pulse=.76+.51*cos(20.*u-22.*form+phase);
       float path=j>10.5?sin(3.14159*s):.37+.63*sin(3.14159*u);
       strip=vec3(w,s,pulse*light*path*radius*(1.-smoothstep(.59,.866,form)));
       return;
     }
     float t=clamp(1.55*form-.53+.69*s-.027*j,0.,1.);
     float lift=smoothstep(.06,.87,t);
     float phase=t*8.69+2.39996*j+clock*.7+sin(4.17*t+j)*.46;
     float r=(.18+.074*j+.24*sin(3.14159*t))*(1.-.43*lift);
     float edge=w*mix(.091,.017,mod(j,2.))*sin(s*3.14159);
     float z=(2.*mod(j,2.)-1.)*(1.8-1.47*t);
     vec3 p=vec3((r+edge)*cos(phase),-.071+2.35*lift+edge,(r+edge)*sin(phase));
     p.z-=.47*lift;
     p=mix(vec3(.39*edge,-.026+edge,z),p,smoothstep(.0,.48,t));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     strip=vec3(w,s,sin(s*3.14159)*radius*radius*(.48+.52*sin(3.14159*t)));
   }`,fragmentShader:`
   uniform vec3 tint;
   varying vec3 strip;
   void main(){
     float k=strip.x*strip.x,core=exp(-37.*k);
     gl_FragColor=vec4(tint*(.92+.51*core)+vec3(.42,.53,.52)*core,
       (.52*exp(-2.6*k)+.85*core)*strip.z);
   }`}),o=new co(t,s,33);return o.visible=!1,o.frustumCulled=!1,n.add(o),o}function Jh(n,e=!1){const s=e?12:14,o=121*s*2,i=new m0,a=new M0(new Float32Array(3*o),3),r=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),p=new Float64Array(s);for(let H=0;H<121;H++){const W=H/120;h[H]=.56+.74*j(.025,.4,W),d[H]=j(.02,.094,W)}for(let H=0;H<s;H++)for(let W=0;W<121;W++){const X=Math.sin(W/120*6.1+H);l[H*121+W]=.24+.53*X*X;const _=(H*121+W)*2;r.push(-1,W/120,H,1,W/120,H),W>0&&c.push(_-2,_-1,_,_,_-1,_+1)}i.setAttribute("position",a),i.setAttribute("strip",new Ts(r,3)),i.setIndex(c);const f={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new _e(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=lu(n,f),b=hu(n,f),m=new Kt(i,new Me({...yi,uniforms:f,...e?{defines:{CELADON:1},blending:w2,premultipliedAlpha:!0}:{},vertexShader:`
   attribute vec3 strip;varying vec3 u;varying float zEye;
   void main(){
     u=strip;
     vec4 eye=viewMatrix*vec4(position,1.);
     zEye=-eye.z;
     gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   varying vec3 u;varying float zEye;uniform vec3 tint;uniform float strength,clock,amp,speed;
   void main(){
     float x=abs(u.x),y=u.y,id=u.z;
     float fade=(1.-smoothstep(.044,.99,y))*smoothstep(-.03,.021,y);
     fade*=1.-smoothstep(.2,.94,y)*.32;
     // The wake can cross the follow camera on rapid terrain changes.
     // Fade those nearby segments before they cover the entire image.
     fade*=mix(1.,smoothstep(1.05,4.09,zEye),smoothstep(.16,.78,speed));
     float alpha=exp(-x*x*(id<.5?4.:2.7));
     float axial=y*2.45-clock*2.61;
     float pitch=clock*8.3-76.*y+id;
     float fire=sin(35.*axial+sin(pitch*1.17)+u.x*3.1+.83*id);
     float noise=sin(124.*y-clock*19.+id+u.x*2.)*.12+sin(47.*y-clock*12.+u.x+id)*.14+.93;
     float shear=sin(6.2831*axial+1.94*id+u.x*.877+fire*.16);
     float wave=max(0.,sin(pitch-.91*fire+.693*u.x));
     float jet=speed*smoothstep(.0,.036,y);
     noise*=1.+jet*(.15*shear+.19*fire+.26*wave*wave-.12);
     vec3 col=tint*.64+vec3(.24,.47,.52)*(1.-x);
     if(id<.5){
       col=tint*(.58-.164*jet);
       alpha*=1.-jet*(.13+.13*shear);
     }
     else if(id<1.5)col=mix(tint*.75,vec3(1.18,2.,2.8),(.24+.48*noise)*(1.-x));
     else if(id<3.5)col=tint*(.39+.17*jet*shear);
     else if(id>9.5){
       float pulse=pow(max(.0,sin(12.6*axial+id*3.73)),3.);
       fade*=jet*max(0.,.2+.61*pulse+.25*shear);
       col=mix(tint,vec3(1.09,1.81,2.03),.44*wave);
     }
     else {
       float turn=sin(id*4.1+y*10.-2.*clock);
       fade*=.11+.54*turn*turn+jet*(.21+.225*wave);
       col=mix(tint,vec3(1.33,1.69,1.85),.39*abs(sin(id)));
     }
     float power=alpha*fade*strength*amp;
     #ifdef CELADON
       // Keep the turquoise body and a pale jade core distinct, including
       // against bright surfaces where additive-only ribbons bleach white.
       float heart=1.-smoothstep(.03,.87,x);
       vec3 celadon=mix(vec3(.014,.691,.434),vec3(.092,1.58,.813),heart);
       if(id<.5)celadon*=.56+.14*shear;
       else if(id<1.5)celadon=mix(vec3(.066,1.19,.691),vec3(.842,2.17,1.65),heart);
       else if(id<3.5)celadon*=.391+.13*jet*shear;
       else celadon=mix(celadon,vec3(.461,1.71,1.04),.31+.28*wave);
       float absorption=clamp(power*(id<.5?.51:.32),.0,.86);
       gl_FragColor=vec4(celadon*noise*power,absorption);
     #else
       gl_FragColor=vec4(col*noise,power);
     #endif
   }`}));m.frustumCulled=!1,n.add(m);const g=new Kt(new rs(1,1),new Me({...yi,uniforms:f,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));g.frustumCulled=!1,n.add(g);const v=new m0,w=e?23:64,z=new M0(new Float32Array(w*3),3),x=new M0(new Float32Array(w),1);v.setAttribute("position",z),v.setAttribute("size",x);const M=new z2(v,new Me({...yi,uniforms:f,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));M.frustumCulled=!1,n.add(M);const S=[],q=L0(),F=L0(),A=L0(),L=L0(),C=L0(),B=L0(),E=L0(),O=L0(),I=L0(),Q=Array.from({length:w},(H,W)=>[W*.61803%1,Math.sin(W*124.25),Math.sin(W*85.2+.7),Math.sin(W*87.48)]),$=Array.from({length:121},L0);return function(H,W,X,_=0,re=0,ie=0,J=0,de=!1,oe){const ae=J>.002,qe=(1-j(.022,.386,_))*J,Fe=j(.023,.727,_);if(f.form.value=ie,b.visible=ae&&f.form.value>.007&&f.form.value<.993,b.visible&&(b.position.copy(W.position),b.quaternion.copy(W.quaternion)),u.visible=ae&&qe>.015,m.visible=ae&&_>.008,M.visible=ae&&_>.32,g.visible=!1,u.visible&&(u.position.copy(W.position),f.still.value=qe),f.clock.value=H,f.speed.value=.55*re+.45*_,!ae){S.length=0;return}if(e||f.tint.value.set(de?1.35:.036,de?.58:.759,de?.08:1.482),!m.visible){S.length=0;return}const Ae=W.quaternion;q.set(1,0,0).applyQuaternion(Ae),F.set(0,1,0).applyQuaternion(Ae),A.set(0,0,1).applyQuaternion(Ae),oe?L.copy(oe):L.copy(W.position).addScaledVector(A,.827-.097*Fe).addScaledVector(F,-.017+.036*Fe);const fe=X.position.distanceTo(W.position),Se=oe?0:j(13,54,fe),Pe=(.53*_+.14*re+.191*Fe+.247)*J;for(f.strength.value=Pe,f.amp.value=e?.861:1,Fe>.58&&Se>.02&&Pe>.005&&(g.visible=!0,g.position.copy(W.position).addScaledVector(F,.04).addScaledVector(A,.13),g.scale.setScalar((1.4+Math.min(8,fe*.097))*Se),g.quaternion.copy(X.quaternion)),S.length&&S[0].p.distanceToSquared(L)>49&&(S.length=0),!S.length||S[0].t<H-1e-5?S.unshift({t:H,p:L.clone()}):S[0].p.copy(L);S.length>2&&S[S.length-2].t<H-.725;)S.pop();let Y=0;for(let le=2;le<s;le++)p[le]=le*2.39996-H*(1.9+le*.088);for(let le=0;le<121;le++){const ge=le/120,De=ge*(.372+.628*ge),He=H-De*(oe?.195:.215+.148*Fe+.216*re);for(;Y+2<S.length&&S[Y+1].t>He;)Y++;const ve=S[Y],ye=S[Y+1]||ve,ue=oe?.23:1;$[le].lerpVectors(ve.p,ye.p,D((ve.t-He)/Math.max(ve.t-ye.t,.001))).addScaledVector(A,oe?ge*.164:ge*(1.96+1.35*Fe)),$[le].addScaledVector(q,ue*.088*ge*Math.sin(H*4.41-9*ge)),$[le].y+=ue*.124*ge*Math.sin(H*4.7-11*ge)}for(let le=0;le<121;le++){const ge=le/120;I.subVectors($[Math.min(120,le+1)],$[Math.max(0,le-1)]).normalize(),B.subVectors(X.position,$[le]),O.crossVectors(I,B).normalize(),le===0&&O.lengthSq()<.3&&O.copy(q),le!==0&&O.dot(E)<0&&O.negate(),E.copy(O);const De=f.speed.value*j(0,.051,ge),He=(oe?.264:1)*(.065+.081*Fe+.063*_+.035*re)*(1+ge*.96+Se*1.43)*(1+.109*De*Math.sin(52*ge-10*H));for(let ve=0;ve<s;ve++){const ye=ve*121+le,ue=ye*2;if(C.copy($[le]),ve>=2){const he=p[ve]+ge*(6.88+ve*.913)+Math.sin(ge*12-H*4+ve)*.34,me=.73*Math.sin(21*ge-H*6+ve*1.321)+.26*Math.sin(15*ge-H*3.1+ve*7),Oe=He*(.64+.118*ve)*l[ye]*(h[le]+De*d[le]*(.71+.49*me)),ft=he+De*(1.54*me+.053*ve+3.76*ge);C.addScaledVector(q,Oe*Math.sin(ft)).addScaledVector(F,Oe*Math.cos(ft))}const xe=ve===0?He*2.29:ve===1?He*(.508-.187*De):ve<4?He*(.612-.19*De):(ve>9?He*(.067+.114*De):(.008+.0135*_+.014*De)*(oe?.32:1))*(1-ge*.61);a.setXYZ(ue,C.x-xe*O.x,C.y-xe*O.y,C.z-xe*O.z),a.setXYZ(ue+1,C.x+xe*O.x,C.y+xe*O.y,C.z+xe*O.z)}}if(M.visible)for(let le=0;le<w;le++){const[ge,De,He,ve]=Q[le],ye=(ge+H*(.7+_*.39+ve*.21))%1,ue=ye*120,xe=ue|0;C.lerpVectors($[xe],$[xe+1],ue-xe);const he=(oe?.23:1)*(.44+.58*_+.46*re)*(.15+ye*1.85);C.addScaledVector(q,De*he).addScaledVector(F,He*he+(oe?.096:.33)*ye),z.setXYZ(le,C.x,C.y,C.z),x.setX(le,(oe?.49:1)*(.108+.078*ve+.136*_)*Math.sin(ye*Math.PI)*(.76+.48*Math.sin(le+H*11)))}a.needsUpdate=z.needsUpdate=x.needsUpdate=!0}}function du(){const n=[],e=[];for(let s=0;s<=6;s++){const o=s/6;for(let i=-2;i<=2;i++){const a=i*.5,r=a*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*a**4-.067*o**12*(1-Math.abs(a))**4;n.push(c,.179*a*a*(.38+.62*o)+.059*Math.sin(o*5.92+a)-.092*Math.sin(o*3.14),r);const l=n.length/3-1;s&&i>-2&&e.push(l-6,l-1,l,l-6,l,l-5)}}const t=new m0;return t.setAttribute("position",new Ts(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function pu(){const n=[0,.015,0],e=[];for(let o=0;o<=20;o++){const i=o===20?0:o,a=i<19?(i-9)*.243:P,r=.53*(i===19?.17:i%4===1?1-U(i-9)*.04:i%2===0?.64-U(i-9)*.032:.256),c=T(a)*r,l=k(a)*r;n.push(c,U(l)*.126+c*.033,l),o&&e.push(0,o,o+1)}const t=n.length/3;n.push(.1,.011,0,-.496,.043,-.014,-.45,.046,.013),e.push(t,t+1,t+2);const s=new m0;return s.setAttribute("position",new Ts(n,3)),s.setIndex(e),s.computeVertexNormals(),s}const fu=`
attribute vec4 atSize,spin,ink;
varying vec3 vWorld,vNorm,vTint;
varying vec2 vDrop;
varying float lift;
mat2 turn(float a){
  vec2 d=vec2(cos(a),sin(a));
  return mat2(d.x,d.y,-d.y,d.x);
}
void main(){
   vec3 p=position,n=normal;
   mat2 a=turn(spin.x),b=turn(spin.y),c=turn(spin.z);
   p.xz=a*p.xz;p.xy=b*p.xy;p.yz=c*p.yz;
   n.xz=a*n.xz;n.xy=b*n.xy;n.yz=c*n.yz;
   vDrop=vec2(position.x+.5,position.z);
   lift=spin.w;
   vWorld=atSize.xyz+p*atSize.w;
   vNorm=n;vTint=ink.rgb;
   gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,uu=kt+cs+`
varying vec3 vWorld,vNorm,vTint;
varying vec2 vDrop;
varying float lift;
void main(){
  vec3 view=normalize(cameraPosition-vWorld);
  vec3 n=normalize(vNorm);
  if(dot(n,view)<.0)n=-n;
  float v=abs(dot(view,n));
  float flash=pow(max(.0,dot(normalize(view+uLight),n)),17.);
  float glow=pow(max(0.,dot(view,-uLight)),3.);
  float anatomy=clamp(vDrop.x,0.,1.);
  float vein=exp(-abs(vDrop.y)*34.)*(1.-.79*anatomy);
  float ribs=cos((abs(vDrop.y)+.1)*71./(.67+anatomy))*(1.-smoothstep(.002,.04,fwidth(vDrop.y)));
  vec3 tint=mix(vTint*vec3(.53,.233,.288),vTint,smoothstep(.03,.87,anatomy));
  tint*=.869+.23*abs(vDrop.y)+.056*ribs;
  tint*=1.-.27*uSurface.x;
  tint=mix(tint,vec3(.69,.79,.89),uSurface.y*(1.-lift)*.817);
  vec3 light=shadeSurface(vWorld,n,n,tint,.032,.86,.69);
  light+=uDirect*(.029*vein+flash*.028+tint*(.08*glow+.052*(1.-v)));
  gl_FragColor=vec4(haze(light,vWorld),1.);
}
`;function Ws(n,e){const t=n*n+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-V(0,we((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:eh(n,e)+.009}const mu=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],bu=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function gu(n){const e=se(6732),t=[],s=[],{r:o}=n,i=new Me({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:fu,fragmentShader:uu,side:ct,vertexColors:!1}),a=[du(),pu()],r=x=>{const{x:M,z:S}=x,q=Ws(M,S),F=Xe(M,S);x.liquid=F>q,x.fall=x.liquid?F:q+.003+.008*x.seed,x.liquid?x.pitch=x.roll=0:(x.pitch=Math.atan2(Ws(M+.047,S)-Ws(M-.047,S),.094),x.roll=Math.atan2(Ws(M,S-.047)-Ws(M,S+.047),.094)),x.y=x.fall,x.dy=x.dx=x.dz=0,x.air=!1,x.vortex=0,x.spin=0,x.rest=0,x.age=0},c=(x,M)=>{x.x=x.homeX,x.z=x.homeZ,x.air=!0,x.age=x.rest=0,x.y=M+.9+3.1*e(),x.dx=.13+e()*.5,x.dz=e()*.46-.31,x.dy=-.43-e()*.613,x.pitch=e()*P,x.roll=e()*P,x.spin=e()*4+2.8,x.vortex=0};function l(x,M,S,q,F,A=!1,L=!1){const C=[],B=pe(x,M),E=a[A?1:0],O=new Di;O.setIndex(E.index);for(const _ of["position","normal"])O.setAttribute(_,E.getAttribute(_));const I=new S2(new Float32Array(S*8),8);I.setUsage(G0),O.setAttribute("atSize",new H1(I,4,0)),O.setAttribute("spin",new H1(I,4,4));const Q=new as(new Float32Array(S*4),4);O.setAttribute("ink",Q);const $=new Kt(O,i);$.name=A?"红枫 · 落叶":"桃花 · 落英",$.renderOrder=3,$.frustumCulled=!1,$.visible=!1,o.effects.add($);const H=A?mu:bu,W=new r0,X=B+F;for(let _=0;_<S;_++){const re=e()*G,ie=!L&&_%12===1,J=(ie?.31+e()*.37:.073+e()**.83)*q,de=x+J*T(re)+(A?-.81:0),oe=M+J*k(re);if(de**2+oe**2<1.55**2||A&&(de>10||oe<-6.3)||!ie&&f0(de,oe)>1.37)continue;const ae=e(),qe={x:de,z:oe,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*G,roll:0,pitch:0,size:(A?.076:.041)*(1+ae),seed:ae,homeX:de,homeZ:oe,age:0,rest:0,sky:ie,air:!1};r(qe),ie&&(c(qe,X),qe.y=R(qe.fall,qe.y,e())),W.set(H[we(e()*H.length)]).multiplyScalar((.74+e()*.54)*(A?.871:1.19)),Q.setXYZW(C.length,W.r,W.g,W.b,e()),C.push(qe)}O.instanceCount=C.length,t.push({x,y:X,z:M,leaves:C,mesh:$,data:I})}l(Ro.x,Ro.z,1640,7.93,3.38,!0),l(xo.x,xo.z,2140,10.72,3.21);for(const[x,M,S]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])l(x,M,Math.round(52*S),S,S*.4);for(const[x,M]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])l(x,M,324,7.4,0,!1,!0);const h=y(),d=y(),p=y(),f=y();let u=-1,b=0,m=0;function g({name:x,at:M,power:S,actor:q}){if(n.zone!=="surface")return;const F=q||n.actor,A=x==="step"||x==="jump"||x==="land"||x==="splash",L=x==="dodge",C=x==="swing"||x==="strong"||x==="skill"||x==="burst"||x==="spell"||x==="parry";if(!A&&!L&&!C)return;const B=A?x==="step"?.49:.96:L?1.67:x==="swing"?1.92:x==="strong"?2.48:3.98,E=A?x==="step"?.81*S:1.14:L?2.1:x==="swing"?1.55:x==="strong"?2.23:2.91,O=F.mood==="reverse"||F.mood==="finish"?-1:1;s.push({x:M.x,y:M.y,z:M.z,vx:k(F.yaw),vz:-T(F.yaw),radius:B,power:E,side:O*(C?1.72:L?1.37:.24)})}function v(x,M,S,q,F){q<=.058||(x.air=!0,x.vortex=V(x.vortex,.84*q),x.dx+=M*q,x.dz+=S*q,x.dy=Z(4.82,V(x.dy,.35)+q*(1.32+x.seed*.94)),x.spin=Z(21,x.spin+q*(6.75+x.seed*5.9)),x.sign=F<0?-1:1,x.age=0)}function w(x,M,S,q,F){const A=x.seed;x.age+=S;const L=x.theta;if(x.vortex>.006){const H=x.vortex*S*(4.33+A*7.91),W=k(x.age*12+A*G);x.dx+=H*(T(L)*.37-x.sign*k(L)*W),x.dz+=H*(k(L)*.37+x.sign*T(L)*W),x.dy+=H*(.46+W*.53),x.vortex*=Math.exp(-5.67*S)}const C=k(M*1.46+x.z*.25+x.x*.57)+.37*T(M*3.1+x.z*.73-.23*x.x),B=T(M*5.21+A*G+x.pitch*.32),E=S*(1.91+1.33*A),O=.33+1.12*F+.34*C;x.dx+=E*(O+.45*B-x.dx),x.dz+=E*(.24*C-.17+.73*k(M*3.9+x.x*1.5)-x.dz);const I=x.dy>0?4.36+.97*A:3.47+2.41*A;if(x.dy-=S*(I+x.dy*(x.dy>0?.76:4.81+1.79*B)),x.theta+=S*x.spin*x.sign,x.spin+=S*(2.07+2.17*A-x.spin)*1.78,x.pitch+=S*(1.99+B*1.166+A*1.06+x.vortex)*x.sign,x.roll+=S*(1.24+C+k(x.age*6.19)),x.x+=x.dx*S,x.y+=x.dy*S,x.z+=x.dz*S,x.y>x.fall+.28&&x.age<.54)return;const Q=Ws(x.x,x.z),$=Xe(x.x,x.z);x.fall=V(Q,$),x.y<=x.fall+.009&&x.dy<=0?((x.y<x.fall-.28||ee(x.x-x.homeX,x.z-x.homeZ)>13)&&(x.x=x.homeX,x.z=x.homeZ),r(x)):x.age>14&&(x.x=x.homeX,x.z=x.homeZ,r(x))}function z(x){const M=n.actor,S=M.pos,q=n.r.cam.position,F=n.time,A=o.air.active,L=n.zone==="surface",C=x<=1e-4||u<0,B=C?0:x;u=F;const E=M.tip(-1.18,d),O=M.mood,I=M.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(O),Q=!C&&I?Z(22,h.distanceTo(E)/x):0;!C&&p.distanceToSquared(S)<1.21?f.subVectors(S,p).multiplyScalar(1/x):f.setScalar(0);const $=Z(16,f.length()),H=f.x/($||1),W=f.z/($||1),X=O==="dodge"||O==="lunge"?1.53:.74,_=D(1-A.wet*.46-A.frost*.81);b=m=0;for(const re of t){const{mesh:ie,leaves:J,x:de,z:oe,y:ae,data:qe}=re,Fe=ee(de-q.x,oe-q.z);if(ie.visible=L&&Fe<44&&U(ae-q.y)<32,!ie.visible)continue;const Ae=o.quality===0?.51:o.quality===1?.81:1,fe=ie.geometry.instanceCount=we(J.length*Ae*j(44,23,Fe)),Se=qe.array;for(let Pe=0;Pe<fe;Pe++){const Y=J[Pe],le=Y.x-S.x,ge=Y.z-S.z,De=le*le+ge*ge,He=Y.y-S.y;if(B){for(const ue of s){const xe=Y.x-ue.x,he=Y.z-ue.z,me=xe*xe+he*he;if(me>=ue.radius**2||U(Y.y-ue.y)>(ue.radius<1?.46:1.74))continue;const Oe=Math.sqrt(me)+.043,ft=ue.power*j(1,.04,Oe/ue.radius)*(.48+Y.seed*.72),g0=ue.side*D(1-Oe/ue.radius,.42,1);v(Y,(xe-he*g0)/Oe+ue.vx*.69,(he+xe*g0)/Oe+ue.vz*.69,ft*_,g0)}if(De<9&&U(He)<2.31){if(Q>3.42){const ue=Qa(Y.x,Y.z,h.x,h.z,E.x,E.z),xe=Y.x-R(h.x,E.x,ue),he=Y.z-R(h.z,E.z,ue),me=ee(xe,he,(Y.y-R(h.y,E.y,ue))*.623);if(me<1.63){const Oe=j(1.63,.03,me)*Q*B*2.21*_;v(Y,xe*.41+(E.x-h.x)*3.4,he*.41+(E.z-h.z)*3.4,Oe,O==="reverse"?-1:1)}}if($>.91&&U(He)<X&&De<X*X){const xe=W*le-H*ge<0?-1:1,he=B*j(X,0,Math.sqrt(De))*$*(1.28+X*.63)*_;v(Y,H+xe*W*2.1,W-xe*H*2.1,he,xe)}}if(Y.air)w(Y,F,B,ae,A.wind);else if(Y.liquid){Y.rest+=B;const ue=Y.x,xe=Y.z;Y.x+=B*(.083+.143*k(F+Y.seed*4)),Y.z+=B*(.214+.49*Y.seed);const he=Xe(Y.x,Y.z);he<Ws(Y.x,Y.z)||U(he-Y.fall)>.6?(Y.x=ue,Y.z=xe,r(Y),Y.liquid=!1):(Y.fall=he,Y.y=he+.032+.02*k(Y.z*2.61+Y.x*1.77-F*2.37),Y.theta+=B*.43),Y.rest>19&&(Y.x=Y.homeX,Y.z=Y.homeZ,r(Y))}else Y.sky&&(Y.rest+=B,Y.rest>2.1+7.3*Y.seed&&c(Y,ae))}Y.air&&m++;const ve=Pe*8;let ye=Y.size;Y.sky&&(ye*=Y.air?j(0,.21,Y.age):1-j(1.17+7.3*Y.seed,2.1+7.3*Y.seed,Y.rest)),!Y.air&&A.frost>.35&&(ye*=1-j(.31,.94,A.frost-.39*Y.seed)),Se[ve]=Y.x,Se[ve+1]=Y.y,Se[ve+2]=Y.z,Se[ve+3]=ye,Se[ve+4]=Y.theta,Se[ve+5]=Y.pitch,Se[ve+6]=Y.roll,Se[ve+7]=Y.air?1:0}qe.clearUpdateRanges(),fe>0&&qe.addUpdateRange(0,fe*8),qe.needsUpdate=!0,b+=fe}p.copy(S),h.copy(d),s.length=0}return{update:z,signal:g,get active(){return b},get aloft(){return m}}}const vu=`
attribute vec4 seed,flags;
attribute vec3 origin,velocity,dye;
uniform float uTime;
varying vec2 coord;
varying vec3 rgb;
varying vec4 state;
void main(){
 float elapsed=uTime-seed.x;
 float t=elapsed/seed.y;
 float k=flags.x;
 coord=uv;
 if(t<0.||t>1.){gl_Position=vec4(-5.,-5.,-5.,1.);return;}
 vec3 p=origin+elapsed*velocity;
 p.y+=flags.y*elapsed*elapsed*.5;
 float w=seed.z;
 float h=w;
 float roll=flags.z;
 if(k==2.||k==6.||k==8.){
   w*=.64+.96*t;
   h=w*(k==8.?1.96:1.);
   roll+=(t-.5)*.64;
 }
 if(k==3.){
    p.x+=.351*sin(3.4*elapsed+flags.z);
    p.y+=.119*sin(5.33*elapsed+flags.z);
    p.z+=.311*cos(2.94*elapsed+flags.z);
    roll+=3.*elapsed;
    h*=.36+.71*abs(cos(5.31*elapsed+flags.z));
 }
 vec4 v=viewMatrix*vec4(p,1.);
 if(k==1.||k==7.){
   vec2 along=(viewMatrix*vec4(velocity+vec3(0.,flags.y*elapsed,0.),0.)).xy;
   roll=-atan(along.x,along.y);
   h=max(w,length(along)*(k==7.?.018:.031));
 }
 float a=cos(roll),b=sin(roll);
 vec2 d=mat2(a,b,-b,a)*vec2(position.x*w,position.y*h);
 if(k==5.){
    float pulse=1.-pow(1.-t,2.);
    v=viewMatrix*vec4(p+vec3(d.x,0.,d.y)*pulse,1.);
 }else v.xy+=d;
 gl_Position=projectionMatrix*v;
 rgb=dye;
 state=vec4(t,k,flags.w,seed.w*smoothstep(.22,.79,-v.z));
}`,yu=kt+`
varying vec2 coord;
varying vec3 rgb;
varying vec4 state;
void main(){
 vec2 p=(coord-.5)*2.;
 float d=length(p);
 if(d>1.)discard;
 float t=state.x,k=state.y;
 float fade=(1.-smoothstep(.45,1.,t))*smoothstep(0.,.13,t);
 vec3 c=rgb;
 float alpha=1.;
 float shape=0.;
 if(k==0.){
   shape=pow(1.-d,2.56)*fade;
   alpha=0.;
 }else if(k==1.||k==7.){
   float h=1.-d;
   shape=h*(1.-t*t)*smoothstep(.0,.018,t);
   alpha=k==7.?.49:0.;
 }else if(k==2.||k==6.||k==8.){
   float cloud=fbm2(p*1.32+state.z*58.+vec2(t*.08,-t*.51));
   shape=smoothstep(.01,.52,cloud-d*d*.49)*(1.-smoothstep(.3,1.,d))*fade;
   alpha=k==8.?0.:1.;
   if(k==8.)c=mix(vec3(1.7,.12,.009),c,pow(1.-t,1.46));
   else c*=.28+.74*uDay;
 }else if(k==3.){
   float a=atan(p.x,p.y);
   float edge=.514+pow(abs(cos(a*2.5)),4.)*.29+.119*cos(a);
   shape=(1.-smoothstep(edge-.088,edge,d))*fade;
   c*=.4+uDay*(.72+.63*pow(abs(cos(t*11.+state.z)),7.));
 }else if(k==4.){
    float star=pow(1.-abs(p.x),33.)*.75+pow(1.-abs(p.y),37.)*.482;
    shape=(star+.443*pow(1.-d,2.)+.84*(1.-smoothstep(.0,.23,d)))*(1.-d)*fade;
    alpha=0.;
 }else if(k==5.){
   shape=(1.-smoothstep(.004,.067,abs(d-.87+.022*sin(atan(p.x,p.y)*15.+t*6.))))*(1.-t)*fade;
   alpha=.06;
 }
 float amount=shape*state.w;
 gl_FragColor=vec4(c*amount,alpha*amount);
}`,e2={blending:q2,blendSrc:j2,blendDst:M2,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0},za=16748068,Sa=8316159,bs=16767626,Qc=16184807,yt=se(29087),Re=n=>n*(2*yt()-1),Ic=()=>y(Re(1),yt(),Re(1)),Le=(n,e)=>R(n,e,yt()),Ma=new r0,n1=2048;function oi(n){return new as(new Float32Array(n1*n),n).setUsage(G0)}class xu{constructor(e){this.g=e;const t=new Di;t.setAttribute("position",Ze([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",Ze([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=n1,this.seeds.array.fill(-50);const s=new Me({...e2,uniforms:e.r.uniforms,vertexShader:vu,fragmentShader:yu});this.obj=ls(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=oi(4);flags=oi(4);origins=oi(3);velocity=oi(3);color=oi(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,a=y(),r=0,c=1,l=1,h=0){const d=this.ix;this.ix=(d+1)%n1,Ma.set(s).multiplyScalar(l),this.seeds.setXYZW(d,this.g.time+h,i,o,c),this.flags.setXYZW(d,t,r,yt()*G,yt()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,a.x,a.y,a.z),this.color.setXYZ(d,Ma.r,Ma.g,Ma.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const ja=73,wu=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,ku=`
varying vec2 st;uniform vec3 uColor;
void main(){
 float u=st.x,v=st.y;
 float mask=pow(max(0.,1.-v),1.27);
 float rim=pow(max(0.,1.-abs(u-.966)*42.),2.);
 float thin=pow(max(0.,1.-abs(u-.935)*250.),2.);
 float shine=.33*smoothstep(.06,.81,u)*(1.-smoothstep(.95,1.,u));
 float thread=.35+.38*pow(max(0.,sin(u*141.7+v*2.58)),6.);
 float b=mask*(shine*thread+rim*.97+thin);
 gl_FragColor=vec4(uColor*b,.16*b);
}`;class zu{constructor(e,t){this.g=e,this.a=t;const s=[];for(let i=1;i<ja;i++){const a=i*2;s.push(a-2,a-1,a,a-1,a+1,a)}this.geo.setIndex(s),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const o=new Me({...e2,uniforms:{uColor:{value:this.color}},vertexShader:wu,fragmentShader:ku});this.m=ls(this.geo,o,e.r.effects,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}g;a;poses=[];p=new M0(new Float32Array(ja*6),3).setUsage(G0);uv=new M0(new Float32Array(ja*4),2).setUsage(G0);geo=new m0;color=new r0;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",a=t==="lunge"||t==="riposte",r=t==="burst"||t==="wheel",c=i?.381:a?.227:r?.231:.247,l=i?.695:a?.643:r?.84:.624,h=this.a.sword&&(i||a||r||t==="light"||t==="reverse")&&s>c&&s<l,d=o?.203:.135;if(h&&e-this.lastTime>.0061){const p=this.a.tip(-.181),f=this.a.tip(a?-1.247:o?-1.56:-1.144),u=this.poses[0];if(u&&e-u.time<.097&&u.a.distanceToSquared(p)<1.63){const b=u.b.clone().sub(u.a),m=f.clone().sub(p),g=Math.min(13,Math.ceil(b.angleTo(m)/.127)),v=m.length();for(let w=1;w<g;w++){const z=w/g,x=u.a.clone().lerp(p,z),M=b.clone().lerp(m,z).setLength(v).add(x);this.poses.unshift({a:x,b:M,time:R(u.time,e,z)})}}else u&&(this.poses.length=0);this.poses.unshift({time:e,a:p,b:f}),this.lastTime=e,this.color.set(this.a===this.g.actor?o||this.g.s.weapon==="river"?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>ja||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:p,a:f,b:u},b)=>{const m=(e-p)/d;this.p.setXYZ(2*b,f.x,f.y,f.z),this.p.setXYZ(2*b+1,u.x,u.y,u.z),this.uv.setXY(2*b,0,m),this.uv.setXY(2*b+1,1,m)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class Su{constructor(e){this.g=e,this.waves=cu(e),this.wake=Jh(e.r.effects,!0),this.leaves=gu(e),this.showers=nd(e),this.air=new xu(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new zu(e,t))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new r0(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=V(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const a=y(Re(1),Re(.924)+.423,Re(1)).normalize().multiplyScalar(s*Le(.28,1.16));this.air.point(e,1,yt()>.56?t:bs,Le(.017,.047),Le(.18,.49),a,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}scaleSparks(e,t){const s=t>=.96,o=s?74:31,i=e.clone();for(let a=0;a<o;a++){const r=yt()*G,c=Le(.45,s?3.93:2.35)*t,l=Le(.096,s?2.19:1.21)*t,h=Le(.027,.053);i.copy(e),i.x+=h*k(r),i.z+=h*T(r),i.y+=.006;const d=Le(.0029,.0091),p=y(k(r)*c,l,T(r)*c),f=yt()>.31?16756024:16739097,u=Le(.11,.461),b=(l+Math.sqrt(l*l+.11772))/9.81,m=b<u&&(!s||Math.abs((h+b*c)*T(r))<.127&&Math.abs((h+b*c)*k(r))<.31);this.air.point(i,1,f,d,m?b:u,p,-9.81,1,3.72),m&&(i.addScaledVector(p,b),i.y=e.y+.002,p.multiplyScalar(.336),p.y+=.078,this.air.point(i,1,za,d*.78,Z(u-b,.137),p,-9.81,.92,2.8,b))}this.air.point(e,0,za,s?.271:.16,.133,y(),0,.928,2.08),s&&this.glow(e,za,.657)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,a=this.air,r=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?bs:t==="parry"||t==="perfect"||t==="clash"?Sa:za;t==="execute"&&(r.y+=1.14),this.sparks(r,l,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(r,l,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&a.point(r,4,Qc,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&o>.32&&je(r,this.g.r.cam.position)<19&&this.scaleSparks(r,o),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,h=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(r,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const u of["footL","footR"]){const b=l.actor.socket(u,y(0,-.096,-.047));b.y=r.y,l.r.shelter.mark(b,l.actor.yaw,l.time)}}const d=l.zone==="surface"&&h.frost>.31,p=l.zone==="surface"&&h.wet>.4,f=t==="step"?d?5:2:t==="dodge"?15:7;for(let u=0;u<f;u++){const b=Ic().multiplyScalar(.62);p&&!d?a.point(r,1,11982577,Le(.008,.019),Le(.1,.27),b,-4.6,.47):a.point(r,2,d?16120575:15257514,Le(.1,.414),Le(.19,.57),b,-.4,t==="step"?d?.31:.14:.32)}}if(t==="splash"){r.y=this.g.world.c.water(r.x,r.z)+.072;const l=c.uWakes.value,h=D(o*.82+this.g.actor.speed*.063,.46,1.63);l[this.waterIndex++%l.length].set(r.x,r.z,c.uTime.value,h),a.point(r,5,11334655,1.14*h,.51,y(),0,.48);for(let d=0;d<Math.ceil(22*h);d++){const p=Ic().multiplyScalar(Le(.65,2.35)*h);p.y=Math.abs(p.y)*.68+Le(.28,1.3)*h,a.point(r,d%4?1:2,d%3?14086655:14811135,Le(.013,.047)*h*(d%4?1:2.6),Le(.192,.43),p,-9.8,d%4?.84:.41)}}if(t==="warning"&&(a.point(r,0,16723993,1.23,.53,y(),0,.57,1.65),a.point(r,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=y(r.x,r.y+.92,r.z),h=t==="burst",d=h?68:t==="spell"?16:22;for(let p=0;p<d;p++){const f=p*2.399963,u=h?Le(2.8,7.39):Le(.74,3.64),b=y(T(f)*u,Re(1.7),k(f)*u),m=l.clone().addScaledVector(b,.096);a.point(m,1,yt()>.67?16771257:9436654,Le(.008,.021),Le(.213,.59),b,-2.65,.84,2.25,(h?.481:.158)+yt()*.17)}this.glow(l,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",h=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?bs:Sa,d=t==="take"?13:l?48:86;for(let p=0;p<d;p++){const f=y(Re(.67),Le(.36,2.14),Re(.67)),u=y(Re(.37),yt()*(l?1.35:.48),Re(.37));a.point(r.clone().add(u),l?1:4,h,l?Le(.007,.025):Le(.032,.24),Le(.49,1.51),f,l?-1.74:-.392,.78,1.72,Le(0,.46))}!l&&t!=="take"&&this.glow(r,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,a=o.cam.position,r=e.zone,c=D(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),r==="surface"&&e.world.cranes.update(t,i);const l=o.quality,h=o.uniforms.uDay.value,d=l>1?1:l===1?.71:.43;if(r!==this.lastZone){this.lastZone=r,s.clear();for(const p of this.ribbons)p.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const g of this.ribbons)g.update(t);const p=e.actor,f=p.phase,b=p.sword&&(p.mood==="lunge"||p.mood==="riposte")?j(.177,.313,f)*j(.722,.456,f):0;this.waves(),this.wake(t,p.model,o.cam,.92,.59,1,b*.751,!1,b>0?p.tip(-1.084,this.edge):void 0);const m=r==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const v of e.markers.entries){if(!v.body.visible||je(v.pos,a)>24||v.q.zone!==r)continue;const w=v.q.kind,z=v.pos;if(w==="herb"||w==="ore"||w==="chest"&&!e.s.opened.includes(v.q.id)){if(yt()>.881){const x=z.clone().add(y(0,w==="ore"?.42:w==="herb"?.63:.907,0));s.point(x,4,bs,.226,.614,y(0,.09,0),0,.93,2.1)}}else if(w==="seal"||w==="blade"||w==="circle"||w==="eye"){const x=w==="seal",M=w!=="circle"||e.s.circles.includes(v.q.id),S=z.clone().add(y(Re(.39),.19,Re(.39))),q=x?16733484:M?Sa:bs;yt()>.31&&s.point(S,4,q,.094,1.36,y(Re(.16),.96,Re(.16)),-.29,1,2.16),x&&(s.point(S,2,2364716,.71,1.32,y(Re(.14),1.113,Re(.14)),0,.72),yt()>.51&&s.point(S,0,15877156,1.27,.79,y(0,.31,0),0,.12,1.08))}}const g=y(i.x+Re(9.41),i.y+yt()*6,i.z+Re(9.31));if(m)s.point(g,4,Sa,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const v=h<.72;s.point(g,v?4:0,v?13168497:bs,v?.115:.054,Le(2.7,5.36),y(.36,Re(.25),.092),0,v?.81:.51,2.3),v&&s.point(g,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!m){if(this.oven+=c,this.oven>=.023/d&&je(a,o.uniforms.uFlame.value)<46){this.oven=0;const v=o.uniforms.uFlame.value.clone().add(y(Re(.599),-.228,Re(.122)-.417));s.point(v,1,16759380,Le(.004,.012),Le(.55,.94),y(Re(.24),Le(.79,1.65),.124),-.71,1.17,2.03),yt()>.69&&s.point(y(13.1+Re(.25),12.51,-6.71+Re(.25)),2,12964822,Le(.061,.213),Le(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/d){this.chimney=0;for(const g of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])je(g,a)<122&&s.point(g,2,12829110,1.83+yt()*1.08,Le(4.69,6.88),y(-.63+Re(.27),1.14+Re(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/d){this.mist=0;for(const g of un){if(je(a,g)>85)continue;const v=y(g.x+Re(g.w*.47),g.bottom+.02,g.z+4.1+Re(1.82));s.point(v,6,15398911,Le(1.13,3.83),1.67,y(Re(1.1),2.76+Re(1.21),1.37),-1.38,.22),s.point(v,5,13823487,Le(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let w=0;w<4;w++)s.point(v,1,Qc,.043,.76,y(Re(2.19),Le(2.2,3.91),Le(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const g=nn(e.s);if(g&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const v=g.x-i.x,w=g.z-i.z,z=ee(v,w),x=(3.6-this.travel)%1.21,M=D(x/1.21)*Z(z,8.31),S=k(x*G)*.34;if(z>.1){const q=i.x+(v*M-w*S)/z,F=i.z+(w*M+v*S)/z,A=y(q,D(e.world.c.support(q,F)+1.07,i.y-.69,i.y+3.11)+.42*k(x*3.13),F);s.point(A,4,bs,.118,.73,y(Re(.21),.31,Re(.21)),0,1,3.9),s.point(A,0,bs,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const Mu=[0,2,4,7,9],Ns=n=>146.83238*2**(Math.floor(n/5)+Mu[(n%5+5)%5]/12),ju=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],qu=[0,-2,-1,-3,0,-2,-4,0],Tu=$l.flatMap(n=>ns(n,2)),Qs=(n,e,t,s=.08)=>n.setTargetAtTime(e,t,s);class Fu{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=se(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let r=0;r<2;r++){const c=o.getChannelData(r);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),a=i.getChannelData(0);for(let r=0;r<a.length;r++)a[r]=this.rnd()*2-1;for(const[r,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=r,h.Q.value=c;const d=e.createStereoPanner();d.connect(this.ambient);const p=this.bus(d,0);l.connect(h).connect(p),l.start(0,this.rnd()*3),this.bands.push({vol:p,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,a,r,c,l=!1){const h=this.ctx,d=h.createGain(),p=h.createStereoPanner();p.pan.value=D(r,-1,1),t.connect(d).connect(p).connect(c);const f=d.gain;f.setValueAtTime(0,s),f.linearRampToValueAtTime(a,s+i),l?(f.linearRampToValueAtTime(.81*a,s+o*.69),f.linearRampToValueAtTime(0,s+o)):f.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,a,r="sine",c=this.effects,l=.004,h=!1){const d=this.ctx.createOscillator();return d.type=r,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+Z(.18,o*.8)),this.envelope(d,d,e,o,Z(o*.3,l),i,a,c,h),d}air(e,t,s,o,i,a,r=.8,c=this.effects,l=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const p=h.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(t,e),p.frequency.exponentialRampToValueAtTime(s,e+o*.72),p.Q.value=r,d.connect(p),this.envelope(d,p,e,o,Z(o*.5,l),i,a,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=Ns(e),a=o/i-.5,r=Math.floor(a),c=a-r;t=s.createBuffer(1,Math.floor(o*(2.8+Z(1,220/i))),o);const l=t.getChannelData(0);let h=0;for(let f=0;f<r;f++)h+=l[f]=.37*(this.rnd()*2-1)+.4*k(G*f/a)+.18*k(2*G*f/a)+.12*k(3*G*f/a);h/=r;for(let f=0;f<r;f++)l[f]-=h;let d=0;const p=Math.exp(-1.94/i);for(let f=r;f<l.length;f++){const u=l[f-r]*(1-c)+(l[f-r-1]||0)*c;l[f]=(u+d)*.5*p,d=u}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const a=this.ctx,r=a.createBufferSource();r.buffer=this.string(t),r.detune.value=(this.rnd()-.5)*4,this.envelope(r,r,e,r.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=Ns(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const a=this.ctx.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(a);for(const[r,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*r,o*r,s,c,.31,"sine",this.music,.085,!0);a.connect(l.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,a=this.effects){for(const[r,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*r;this.tone(e,h*1.007,h,s*l,c*o,i,"sine",a)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,a=qu[i],r=ju[i],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,a+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,Ns(a),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=a+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,Ns(l),Ns(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,Ns(5+i%4),3.3,.029,-.32,this.music);else{const l=r[o];if(l>=0){const h=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let d=1;for(;o+d<16&&r[o+d]<0;)d++;h&&o+d<18&&this.reed(e,l,Z(d+.05,4)*c),(!h||d>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(o===14&&i%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,a+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,a=t-o.z;return D((i*T(s)+a*k(s))/V(2,ee(i,a)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",a=s.prefs,r=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-j(-.1,.31,k((s.s.hour-6)*G/24)),l=i?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),Qs(this.master.gain,a.volume,t,.04),Qs(this.effects.gain,a.sound*.91,t,.04),Qs(this.music.gain,a.music*(r?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),Qs(this.ambient.gain,a.ambience*(r?1:.48),t,.19),Qs(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,c);let d=0,p=0,f=0,u=0;if(i)d=.67;else{let w=1/0;for(const z of Tu){const x=o.distanceToSquared(z);x<w&&(w=x,p=this.pan(z.x,z.z))}d=1-j(3.3,19,Math.sqrt(w));for(const z of un){const x=ee(je(o,z),o.y-D(o.y,z.bottom,z.top)),M=1-j(2,59,x);M>f&&(f=M,u=this.pan(z.x,z.z))}}const b=i?0:1-j(2,12,ee(je(o,{x:13.2,z:-10.1}),o.y-13)),m=s.ride.active&&s.mode==="play"?s.ride.speed:0,g=(i?.65:1+Z(1.53,V(0,o.y-13)*.022)+m*1.87)*(.91+.12*k(t*.59)+.15*k(t*.934)+.14*k(t*.21)),v=(w,z,x)=>{const M=this.bands[w];Qs(M.vol.gain,z,t,.18),Qs(M.pan.pan,x,t,.1)};if(v(0,.143*g+f*.36,.21*k(t*.43)),v(1,.055*g+f*.16,-.51),v(2,.012*g+d*.081+m*.169,m>.1?s.ride.bank:p),v(3,f*.39+b*.126,f>b?u:this.pan(13,-10)),v(4,.067*f+.041*d,u*.71),v(5,.152*l,-.47),v(6,.134*l,.46),v(7,.043*l,-.52),v(8,.027*l,.67),t>this.nextWild){const w=this.rnd()*1.48-.74;if(!i&&!h&&l<.59)if(c<.53){const z=1570+this.rnd()*1190,x=Math.floor(2+this.rnd()*4);for(let M=0;M<x;M++){const S=z*(.88+this.rnd()*.22),q=t+.164*M;this.tone(q,S*.9,S*1.21,.102,.012,w,"sine",this.ambient,.025,!0),this.tone(q+.071,S*1.21,S*.94,.081,.01,w,"sine",this.ambient,.006,!0)}}else for(let z=0;z<9;z++)this.tone(t+z*.094,4520,4820,.057,.008,w,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,w,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,w,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||c>.5?2.6:7.25)}if(t>this.nextDrip){const w=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,p+w*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,w,.83,this.ambient,.001),b>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*b,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const a=D(s,.22,1.84)/(1+i*.092+i*i*.0023),r=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(u,b=.09,m=.8,g=0)=>this.strike(r+g,u*l,m,b*a,c),d=(u,b,m=.25,g=0)=>this.tone(r+g,u*l,u*.33,m,b*a,c),p=(u,b,m,g,v=.008,w=0,z=.74)=>this.air(r+w,u*l,b,m,g*a,c,z,this.effects,v),f=(u,b=.111,m=.1)=>u.forEach((g,v)=>this.pluck(r+v*b,g,m*a,c,this.effects));switch(e){case"step":case"land":case"jump":{const u=rt(t.x,t.z),b=u&&u.name!=="stone",m=this.g.zone==="surface"&&!u&&Te(t.x,t.z)<.44&&ee(t.x,t.z)>10,g=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(b?178:137,.133*g,.14),b&&(h(344,.021,.124),d(243,.081,.1,.039)),p(m?2750:1651,510,.19,(m?.26:.186)*g,.005),this.air(r+.036,m?3900:2400,940,.17,.082*a*g,.14*this.alternate,.96,this.effects,.017);break}case"splash":p(820,3215,.43,.44,.034);for(let u=0;u<5;u++)this.tone(r+.026*u,320+u*114,1121+u*113,.099,.044*a,c);break;case"swing":case"strong":case"dodge":case"wind":{const u=e==="strong",b=u?1.52:1;p(176/b,2320,.322*b,.85,.092*b,.016,1.57),p(1150,112,.38*b,.58,.051,.129*b),e!=="dodge"&&h(1524,.032,.5,.134*b),u&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const u=e==="burst";p(270,4230,u?.93:.69,.57,.16,.011,1.78),p(2183,121,u?1.49:.87,.66,.135,.159),d(135,.29,u?1.6:.75,.28),f(u?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),u&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),p(1780,189,.292,.78,.003),p(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const u=e==="forge",b=e==="perfect"||e==="parry";p(4150,1390,.26,u?.34:.68,.003),h(u?854:b?1191:693,b?.166:u?.087:.132,b?1.91:.72),d(u?336:177,u?.081:.235),b&&(h(741,.09,1.7,.048),p(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),p(2146,186,.71,.44,.01);for(let u=0;u<6;u++)h(385+718*this.rnd(),.037,.38,u*.038);break;case"return":case"draw":p(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":f(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(p(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":f(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),p(620,3640,.86,.14,.27),h(Ns(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),p(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":p(1300,3870,.22,.169,.04),f([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":p(2470,980,.074,.106,.002),this.tone(r,e==="lock"?1050:720,680,.107,.056*a,c);break;default:p(915,390,.27,.17)}}}const e0=(n,e,t,s,o,i,a,r=54)=>({place:Ra[n],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:a,fov:r}),ts=[e0("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),e0("well",-1.8,1.69,18,-.316,2.76,13.92,57),e0("smith",6.54,-1.4,2,.048,2.97,11.59,56),e0("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),e0("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),e0("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),e0("bamboo",44.03,52.55,160,.059,2.96,12.64,57),e0("walk",75.13,-104.4,164,-.079,3.02,9.27,56),e0("rope",75.89,-117.76,69,.027,3.04,11.32,59),e0("brook",37.31,15.49,36,.004,2.94,10.37,56),e0("valley",-15.3,73.69,16,-.188,2.9,14.23,59),e0("road",1.74,-75.25,-5,.192,3.02,11.63,58),e0("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)];class Au{index=-1;time=0;start=0;lens=new p1;player=y();lamp=y();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new Vi(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new Gh(e.r,t,e.world.land)}this.double.equipment(e.s.gear)}draw(e,t){const s=this.double,o=this.follow,{r:i,world:a}=e,r=ts[this.index],c=this.time+=t,l=c-this.start,h=i.cam,d=this.lens.copy(h),p=D((1.21-h.aspect)/.47),f=i.gl.domElement.width,u=i.gl.domElement.height,b=e.actor.model.visible;this.player.copy(i.uniforms.uPlayer.value),this.lamp.copy(i.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const m of i.effects.children)m.visible&&m!==a.clouds&&(m.visible=!1,this.hidden.push(m));try{i.cam=d,this.pending&&(this.pending=!1,s.pos.set(r.x,a.land.support(r.x,r.z),r.z),s.yaw=r.yaw,o.reset(r.yaw,r.pitch),s.pose(0));const m=k(l*.22);s.look=.12*k(1.07*c+.6),s.pose(t),o.yaw=r.yaw+.052*m,o.range=r.range+.46+.094*k(c*.53),o.shift=.89,o.pitch=r.pitch-.018+.011*k(.41*l),o.fov=r.fov+1.2,o.frame(t),d.setViewOffset(f,u,-f*.132*(1-p),u*(.037+.186*p),f,u),d.updateMatrixWorld(),a.update(r.hour),a.cranes.update(e.time+c,s.pos),i.shelter.begin(),i.shelter.feet(s,d.position);for(const g of e.people.all)i.shelter.feet(g.a,d.position);i.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=b,i.cam=h,i.uniforms.uPlayer.value.copy(this.player),i.uniforms.uLantern.value.copy(this.lamp);for(const m of this.hidden)m.visible=!0;this.hidden.length=0}}}const Yc=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Pu=`
 uniform sampler2D tStone,tBump;
 uniform highp sampler2DShadow studioMap;
 uniform mat4 lightToNDC;
 uniform vec3 keyDir;
 varying vec3 p,n;
 varying vec2 st;
 float shadow(vec3 pos){
    vec3 q=(lightToNDC*vec4(pos,1.)).xyz*.5+.5;
    float v=0.;
    for(int i=0;i<12;i++){
       float a=2.39996*float(i),r=sqrt(float(i)+.1)*.003;
       v+=texture(studioMap,q+vec3(cos(a)*r,sin(a)*r,.001));
    }
    return v/12.;
 }
 void main(){
    float r=length(p.xz),a=atan(p.x,p.z),outer=smoothstep(.492,.52,r);
    float horizontal=abs(normalize(n).y);
    vec2 uv=mix(vec2(a*.63,p.y*1.83),p.xz*1.32,smoothstep(.37,.88,horizontal));
    vec3 tex=texture2D(tStone,uv).rgb;
    vec3 grain=texture2D(tBump,uv).rbg*2.-1.;
    vec3 norm=normalize(n+vec3(grain.x,.0,grain.z)*.79);
    float intensity=.41+.62*max(.0,dot(norm,keyDir))*shadow(p)+.17*horizontal;
    float value=dot(tex,vec3(.32,.51,.17));
    vec3 stone=mix(vec3(.13,.124,.099),vec3(.691,.652,.566),smoothstep(.016,.519,value));
    // Worn through-cut rings and a reed pattern inscribed in the rim.
    float cut=abs(fract(r*48.+.2)-.5);
    float lip=1.-smoothstep(.022,.109,cut);
    float line=abs(abs(r-.575)-(.011+.0065*cos(a*36.)));
    float fret=1.-smoothstep(.0,.0028,line);
    vec3 c=stone*intensity;
    c*=1.-lip*.46*smoothstep(.486,.526,r)*(1.-smoothstep(.551,.563,r));
    c=mix(c,vec3(.404,.31,.183),fret*.74);
    float ao=smoothstep(.0,.51,length(p.xz*vec2(1.,1.2)));
    c*=mix(.19,1.,ao)*(.52+.48*smoothstep(-.081,-.012,p.y));
    c+=.056*pow(max(.0,dot(normalize(cameraPosition-p+keyDir),norm)),36.);
    gl_FragColor=vec4(pow(c,vec3(.72)),1.);
 }`,Lu=`
 uniform float seconds;
 uniform float kind;
 varying vec2 st;
 varying vec3 p;
 float hash(vec2 p){
   vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 float noise(vec2 x){
   vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 float vapour(vec2 x){
   float v=0.;
   float amp=.54;
   for(int i=0;i<5;i++){
     v+=amp*noise(x);
     x=mat2(1.74,-1.157,1.157,1.74)*x+4.1;
     amp*=.492;
   }
   return v;
 }
 void main(){
   float t=seconds*.173;
   vec2 uv=st;
   float r=length(p.xz);
   if(kind>1.5){
      float a=atan(p.z,p.x);
      vec2 v=p.xz*4.+vec2(sin(t),cos(t));
      float k=vapour(v+t*.112);
      float d=r+.019*k+.003*cos(a*24.+k*3.);
      float ray=abs(fract(d*29.+.34*sin(a*7.-t*3.))-.5);
      float ring=1.-smoothstep(.011,.121,ray);
      float A=(.104*k+ring*pow(k,2.)*.506)*smoothstep(.61,.685,r)*(1.-smoothstep(.674,.918,r));
      gl_FragColor=vec4(.776,.849,.77,A);
   }else{
     vec2 q=uv*vec2(7.3,3.14);
     q.x-=t*(kind<.5?.52:-.72);
     q.y-=t*.68;
     float drift=vapour(q*.93+t*.23);
     float curl=vapour(q+vec2(1.91*drift,2.48*drift-t*.14));
     float billow=vapour(q*1.79+(vec2(curl,drift)-.5)*vec2(5.3,5.2));
     float wisps=pow(max(0.,1.-abs(billow-.54)*1.57),4.);
     float mask=smoothstep(.016,.24,uv.y)*(1.-smoothstep(.26,.93,uv.y));
     mask*=smoothstep(.02,.20,uv.x)*(1.-smoothstep(.8,.98,uv.x));
     float concentration=smoothstep(.23,.69,drift+.08*(1.-uv.y));
     float alpha=(.057+.338*wisps)*mask*concentration;
     if(kind>.5)alpha*=.17+.65*smoothstep(.14,.42,abs(p.x));
     gl_FragColor=vec4(mix(vec3(.865,.77,.61),vec3(.603,.764,.843),curl),alpha);
   }
 }`;function Cu(n,e,t){const s=se(2029),o={value:0},i=new Me({uniforms:{...t,tStone:{value:n.maps.crag},tBump:{value:n.maps["crag.nor"]}},vertexShader:Yc,fragmentShader:Pu,side:ct}),a=(r,c,l)=>{for(let h=0;h<c;h++){const d=c===1?0:.004+s()*.004,p=G/c,f=r.map(([v,w])=>new wt(v,w)),u=new F2(f,c===1?120:16,h*p+l+d,p-2*d),b=u.getAttribute("position"),m=c>1?(s()-.5)*.005:0;for(let v=0;v<b.count;v++){const w=v<f.length||v+f.length>=b.count;b.setY(v,b.getY(v)+m-(w&&c>1?.007:0)+(s()-.5)*.0018)}u.computeVertexNormals();const g=new Kt(u,i);g.name="静台 · 石座",e.add(g)}};a([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),a([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[r,c,l,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const p=new Kt(new rs(c,l),new Me({uniforms:{seconds:o,kind:{value:r}},vertexShader:Yc,fragmentShader:Lu,transparent:!0,depthWrite:!1,side:T2}));p.position.set(0,h,d),r===2&&(p.rotation.x=-P*.5),p.renderOrder=2+r,p.name="静台 · 流岚",e.add(p)}return o}const dr=y(-.67,.85,1.07).normalize();class Ru{canvas=document.createElement("canvas");gl;camera=new p1(31,1,.12,16);light=new hn(-1.2,1.2,1.2,-1.2,.05,7);scene=new ui;pedestal=new $0;actor;clock=0;angle=0;target=0;scale=1;active="";shadow;depth;lightToNDC=new Yt;mist;pointer=-1;x=0;constructor(e){this.gl=new jl({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new Vi(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new xi(2048,2048,wi);s.compareFunction=ql,s.magFilter=s.minFilter=Go,this.shadow=new J0(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:dr}}),this.depth=new Me({vertexShader:t.vertexShader,uniforms:{tDeform:t.uniforms.tDeform,uFace:t.uniforms.uFace,uBlink:t.uniforms.uBlink,uSpeak:t.uniforms.uSpeak,uSeal:t.uniforms.uSeal,uGrasp:t.uniforms.uGrasp,uPresent:t.uniforms.uPresent,uMuscle:t.uniforms.uMuscle,uWisps:t.uniforms.uWisps},side:ct,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.scene.add(this.pedestal),this.mist=Cu(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:dr}});const o=this.canvas;o.onpointerdown=i=>{this.pointer=i.pointerId,this.x=i.clientX,o.setPointerCapture(this.pointer),i.preventDefault()},o.onpointermove=i=>{i.pointerId===this.pointer&&(this.target+=(i.clientX-this.x)*.014,this.x=i.clientX)},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>{this.pointer=-1},o.ondblclick=()=>{this.target=0,this.scale=1},o.addEventListener("wheel",i=>{this.scale=D(this.scale-i.deltaY*74e-5,.81,1.49),i.preventDefault()},{passive:!1})}mount(e,t){this.active!==t&&(this.angle=this.target=0,this.scale=1,this.active=t),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:a,light:r,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),d=Math.round(l.width*h),p=Math.round(l.height*h);if(!d||!p)return;(s.width!==d||s.height!==p)&&o.setSize(d,p,!1);const f=this.active==="realm",u=this.active==="gear";this.clock+=e,this.mist.value=this.clock,this.angle=ne(this.angle,this.target,16,e);const b=k(this.clock*.77);i.yaw=P+(f?0:u?-.153:.216)+.019*b-this.angle,i.tilt=f?0:-.066,i.look=(f?0:.046)*k(this.clock*.61),i.equipment(t.gear),i.armed=!1,i.steel=t.weapon==="river"?.86:0,i.action(f?"rest":"idle",1),i.pose(e),this.pedestal.visible=f;const m=f?1.478:u?2.05:1.35,g=f?.462:u?.964:1.2;a.aspect=d/p,a.zoom=this.scale;const v=m*.5/Math.tan(a.fov*P/360);a.position.set(0,g+(f?.214:u?.13:.123),v),a.lookAt(0,g,0),a.updateProjectionMatrix(),r.position.copy(dr).multiplyScalar(3.36),r.position.y+=g,r.lookAt(0,g,0),r.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.setRenderTarget(this.shadow),this.pedestal.visible=!1,c.overrideMaterial=this.depth,o.render(c,r),this.pedestal.visible=f,c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,a)}}const C0=(n,e,t,s="")=>'<div class="stat-line">'+_h(n)+e+"<span>"+t+s+"</span></div>",Du=(n,e,t="",s="")=>ke(n,e,"coin "+t,!0,s);function t2(n,e=!1){const t=F3(n),s=["root","force","step","spirit","eye"],o=Gl.map((r,c)=>C0(s[c],Vl[r],t[c])).join(""),i=C0("heart","气血",Tt(n))+C0("leaf","体力",is(n))+C0("spirit","法力",i0(n))+C0("shield","架势",Pi(n)),a=C0("sword","攻击",P1(n))+C0("shield","防御",Nl(n))+C0("burst","暴击率",Fo(Ol(n)*100,1),"%")+C0("art","暴击伤害",Fo(Wl(n)*100,1),"%")+C0("guard","削架",Fo(Br(n)*100,1),"%");return'<aside class="character-sheet">'+n0(e?"战斗属性":"基础属性")+(e?a:o)+n0("四条资源")+i+"</aside>"}function Eu(n,e,t,s){const o=n.level<4?0:n.level<8?1:2,i=["初期","中期","后期"],a=["炼气","筑基","金丹","元婴","化神"],r=n.level<10?D(n.xp/Li(n)):1;let c="";for(let u=0;u<10;u++){const b=(161+u*24.22222222222222)*Math.PI/180,m="left:"+(217+Math.cos(b)*181)+"px;top:"+(217+Math.sin(b)*181)+"px";c+='<i class="bead'+(u<n.level?" lit":"")+(u===n.level-1?" current":"")+'" style="'+m+'" title="炼气 '+(u+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(n.level-1+r)/9)+' 360"/></svg>',d=a.map((u,b)=>Du("tier-"+b,u,(b?"sealed":"enlightened")+(s===b?" pointed":""),u+(b?" · 后续境界":" · 当前境界"))).join(""),p=s>0?"<b>"+a[s]+" · 未开启</b>须先修至"+a[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":n.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",f=Ci("<b>灵根共鸣</b>"+Dr.map((u,b)=>ke("element-"+b,"<b>"+u+"</b>"+Ql[b],"element"+T0(n.element===b))).join("")+ke("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+Zh(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+n.level+' 层</div><div class="phases">'+i.map((u,b)=>'<span class="'+(b===o?"now":b<o?"before":"")+'"><i></i>'+u+"</span>").join("")+'</div><div class="exp-head">修为<span>'+n.xp+" / "+(n.level>=10?"圆满":Li(n))+'</span></div><div class="exp-track"><i style="width:'+100*r+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+n0("灵根")+'<div class="root-pair">'+ke("roots",'<span class="hex-bead">'+(n.element===0?vn(7):j0(["surge","spring","leaf","flame","stone"][n.element]))+"</span>主灵根 · "+Dr[n.element]+"<small>灵根共鸣</small>","root-icon")+ke("closedRoot",'<span class="hex-bead">'+j0("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+Ci(p,"benefits")+"</section>"+Xh(n)+t2(n,e)+(t?f:"")}function Bu(n,e,t,s){const o=Ca.concat("武器").map((m,g)=>{const v=g===6,w=Ia(n,Math.min(5,g)),z=v?n.weapon==="old"?13:14:w.icon,x=v?Ai(n.weapon):w.name;return ke("slot-"+g,E0(z,"gear")+"<span><small>"+m+"</small>"+x+"</span>","gear-slot"+T0(e===g))}).join(""),i=e===6,a=i?[13,14]:Lt.filter(m=>m.slot===e).map(m=>m.icon),r=i?n.weapon==="old"?13:14:Ia(n,e).icon;a.includes(t)||(t=r);const c=m=>m<13?Lt[m].name:Ai(m===13?"old":"river"),l=m=>m===13||m===14&&be(n,"riverSword")||m<13&&fn(n,Lt[m]),h=Lt[t],d=t===r?"已装备":l(t)?"换上":"尚未取得",p=i?"淬炼 +"+(t===13?n.oldRank:n.waterRank):Ca[e],f=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,u=m=>i?"攻击 "+P1({...n,weapon:m===13?"old":"river"}):ki(Lt[m].stat,Lt[m].n),b=a.map(m=>ke("garment-"+m,E0(m,"gear")+(l(m)?"":"<em>"+j0("lock")+"</em>")+(r===m?"<small>◆</small>":""),"item-cell"+T0(m===t),!0,c(m))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+n0("衣装与佩剑")+o+'</div><section class="gear-alts">'+n0(Ca[e]||"佩剑")+'<div class="gear-cells">'+b+"</div>"+Ci("<small>"+p+"</small><b>"+c(t)+'</b><div class="gilt">'+u(t)+"</div>"+(r!==t?'<div class="faint">当前　'+u(r)+"</div>":"")+'<div class="item-desc">'+f+"</div>"+(l(t)?"":'<div class="known">出处　'+(i?"井底暗河":h.source)+"</div>")+ke("wear",d,"gilt-btn",l(t)&&t!==r),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+n.level+" 层</div>"+t2(n,!s)+'<div class="weapon-foot">'+n0("剑技 · "+o1(n.art))+ke("stance","切换为"+(n.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const Vu={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},s2=[3,1,7,14,4,15,12],Gu=[0,1,2,3,4,5,6,7,8,9,10,13];function Hu(n,e,t,s){const o=s?250:530,i=414;let a="",r="";const c=p=>{const f=Ls[p];return[s?(.5+Math.sign(f.x-50)*.39)*o:f.x*o/100,f.y*i/100]},l=Co(n,e),h=p=>l&&zi(n,e,p),d=p=>l&&g1(n,e,p);for(const[p,f]of Ls.entries()){if(s&&!Gu.includes(p))continue;const u=Ya(e,p),[b,m]=c(p);for(const q of p===13&&s?[10]:f.parent){const[F,A]=c(q),L=h(p)?"live":d(p)?"possible":"",C="M"+F+" "+A+"L"+b+" "+m;a+='<path class="'+L+'" d="'+C+'"/>',L&&(a+='<path class="live shimmer" style="animation-delay:-'+p*.891+'s" d="'+C+'"/>')}const g=p===10,v=h(p),w=d(p),z=p===t,x=g?s2[e]:Vu[u.icon]??2,M=u.short?u.name+"<br>"+ki(u.bonus,u.n):s&&p===13?"终极绝技":u.name,S=(u.short?"tiny ":"")+(g?"core ":"")+(v?"lit":w?"possible":"dim")+(z?" lit-focus":"");r+='<div class="vertex" style="left:'+b+"px;top:"+m+'px">'+ke("talent-"+p,vn(x)+(w?"":"<em>"+j0("lock")+"</em>")+"<small>"+M+"</small>",S,!0,u.name+" · "+ki(u.bonus,u.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+a+"</svg>"+Zh(o*.5,i*.4,93)+r+"</div>"}function Uu(n,e,t,s){const o=s0.map(([g,v],w)=>(w===0?"<div>武学 · 流派</div>":w===3?"<div>法术 · 修派</div>":"")+ke("branch-"+w,g+" · "+v+(n.school===w?"<small>主攻</small>":Co(n,w)?"":j0("lock")),"branch"+T0(e===w))).join(""),i=Co(n,e),a=Ya(e,t),r=zi(n,e,t),c=i&&g1(n,e,t),l=n.skills.filter(g=>g.startsWith(e+"-")).length,h=i?r?n.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",d=t===0?s0[e][2]:ki(a.bonus,a.n),p=r?"已习得":c?"消耗技能点 1":"需先习得 "+a.parent.filter(g=>!zi(n,e,g)).map(g=>Ya(e,g).name.split(" · ").at(-1)).join("、"),f=i?p:Er[e],u=(i&&t>0?"习得后常驻生效。":"")+s0[e][3],m=[o1(n.art),"流泉诀","千川",m1[n.school]].map((g,v)=>ke("move-"+v,"<span>"+vn([n.art==="blade"?14:1,4,13,s2[n.school]][v])+"</span><small>"+g+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+n0("流派与修派")+o+"</div>"+Ci("<b>"+s0[e][0]+" · "+s0[e][1]+"</b>已激活节点　"+(l+Number(i))+" / "+Ls.length+"<br>"+s0[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+n0("功法天赋树"+(s?"":" · "+s0[e][0]))+"</div>"+Hu(n,e,t,s)+Xh(n)+Ci("<b>"+a.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+f+'</div><div class="node-effect"><span>【功法效果】</span>'+u+"<span>【主攻加成】</span>"+s0[e][2]+'</div><div class="choice-pair">'+ke("learn",h,"gilt-btn",!!(c&&(!r||n.school!==e)))+ke("school",n.school===e?"已主攻":"设为主攻","gilt-btn",i&&n.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+o1(n.art)+'</div><div class="arsenal">'+m+"</div>","node-info")}const Ou=(n,e)=>[(n.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+Fo(4.6*$a(n),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+Il(n)+"，调息 "+Fo(5.9*$a(n),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",m1[n.school]+" · "+s0[n.school][2]][e],at=(n,e,t,s,o,i,a,r)=>({name:n,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:a,quick:r}),Oa=["道具","材料","装备","卷册","信物"],o2=["默认","数量","品阶"],Wu=["凡品","良品","珍品","逸品","仙品"];function yo(n,e,t){const s=[at("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),at(zs[0],1,n.doses,0,2,"服用后回复 "+Math.round(59*Gr(n))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),at(zs[1],2,n.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),at(zs[2],3,n.balm,0,1,"服用后回复 "+Math.round(32*Gr(n))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),at(zs[3],4,n.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),at("行路札记",5,n.seen.length,0,1,"石井村十三景，已记下 "+n.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),at("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),at("青心草",7,n.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),at("赤铜矿",8,n.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),at("铜钱",9,n.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),at("灵晶",10,n.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),at("精魄",11,n.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=a=>({...at(Ai(a===13?"old":"river"),a,1,2,a===13?1:4,a===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:a});s.push(o(13)),be(n,"riverSword")&&s.push(o(14));for(const a of Lt.filter(r=>fn(n,r)))s.push({...at(a.name,a.icon,1,2,a.token?3:1,ki(a.stat,a.n)+`
`+a.desc,a.source),gear:!0,wear:a.icon});s.push({...at("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),be(n,"page")&&s.push(at("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),be(n,"record")&&s.push(at("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(at("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),be(n,"letter")&&!be(n,"letterDone")&&s.push(at(be(n,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),be(n,"letterDone")&&s.push(at("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(be(n,"ember")||n.chapter>=5)&&s.push(at("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(a=>a.kind===e);return t&&i.sort((a,r)=>t===1?r.quantity-a.quantity:r.rarity-a.rarity),i}function rn(n,e){return e.quick!==void 0?n.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&n.gear[5]===e.name:e.wear>=13?e.wear===(n.weapon==="old"?13:14):n.gear.includes(e.name)}const i2=n=>n.quick!==void 0?"使用":n.wear!==void 0||n.icon===0?"装备":n.kind===3?"参悟":n.kind===4||n.icon===5?"翻阅":"检视";function Nu(n,e,t,s,o){const i=Oa.map((u,b)=>ke("group-"+b,j0(["pack","stone","coat","scroll","gem"][b]),"item-type"+T0(b===e),!0,u)).join(""),a=yo(n,e,s),r=xt(t,a.length),c=a[r],l=Array.from({length:16},(u,b)=>{const m=a[b];if(!m)return'<div class="item-cell"></div>';const g=E0(m.icon,m.gear?"gear":"relics"),v=m.quantity>0?m.quantity:"—";return ke("item-"+b,g+"<span>"+v+"</span>"+(rn(n,m)?"<small>"+(m.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+m.rarity+T0(b===r),!0,m.name)}).join(""),h=v1.map((u,b)=>ke("quick-"+b,E0(b+1)+"<small>"+n[u]+"</small>","swift"+(n.quick===b?" active":""),!0,zs[b])).join(""),d=rn(n,c),p='<div class="item-quality rare'+c.rarity+'">'+Wu[c.rarity]+"</div>"+n0(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+gi(n):"")+"<br>"+Oa[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+ke("use",i2(c),"gilt-btn")+(c.quick!==void 0?ke(d&&c.quick?"craft":"prepare",d?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!c.quick):"")+"</div>",f=ke("inspect",E0(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+ke("priorGroup","‹","turn")+i+ke("nextGroup","›","turn")+'</div><div class="group-name">'+Oa[e]+'</div><div class="item-grid">'+l+"</div>"+ke("sort",j0("sort")+"排序　"+o2[s],"sort-items")+'<div class="belt">'+ke("group-0",E0(n.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+p+'</div><div class="exhibit-shadow"></div>'+f+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+f+"<b>"+c.name+"</b>"+ke("inspect","收起","gilt-btn")+"</div>":"")}const r1=["游记","头目","异众","人物","山川志","纪行"],Qu=["main","spring","herbs","letter","vista"],vt=(n,e,t,s,o,i="",a=!1)=>({name:n,picture:e,tag:t,verse:s,body:o,foot:i,hidden:a}),Iu=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function Wa(n,e){switch(e){case 0:return Qu.map((t,s)=>{const o=es(n,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+n.seen.length+" / 13":"支线 · 石井村";return{...vt($h[t],[10,11,12,13,14][s],o.goal,Iu[s],o.text,i),quest:t}});case 1:return[vt("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),vt("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",n.chapter<3)];case 2:return[vt("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),vt("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),vt("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),vt("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),vt("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[vt("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),vt("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),vt("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),vt("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),vt("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",n.chapter<4)];case 4:return Ye.map((t,s)=>({...vt(t.name,s,"人界 · 石井村",n.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",n.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",n.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[vt("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+n.seen.length+` / 13
归元阵　`+n.circles.length+` / 6
开启宝箱　`+Vc.filter(t=>n.opened.includes(t.id)).length+" / "+Vc.length+`
破敌　`+n.victories+`
卸势　`+n.parries+`
完美闪避　`+n.dodges+`
处决　`+n.finishers,"主灵根 · "+Dr[n.element]),vt("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),vt("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function Yu(n,e,t,s){const o=Wa(n,e),i=xt(t,o.length),a=o[i],r=a.quest,c=r&&n.target===r,l=o.map((g,v)=>ke("entry-"+v,(g.hidden?"？？？":g.name)+(g.quest===n.target?"<i>◆</i>":g.site&&n.seen.includes(Ye[v].id)?"<i>·</i>":""),"record"+T0(v===i))).join(""),h=r1.map((g,v)=>ke("chapter-"+v,(e===v?"▾　":"　")+g,"chapter"+T0(e===v))+(e===v?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),d=a.hidden?"未录":a.name,p=a.hidden?"行至山门再记。":a.tag,f=a.hidden?"":E0(a.picture,e===4?"landprints":"etching"),u=ke("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+p+"</span><i>石井<br>村志</i>"+f+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),b=a.hidden?"此人尚未现身。":a.body,m=r&&es(n,r).dest?ke("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?ke("forget","停止追踪","gilt-btn"):""):a.site?ke("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+n0("影神图 · "+r1[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+n0(d)+'<div class="poem">'+(a.hidden?"":a.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+b.replace(/\n/g,"<br>")+"</div>"+(a.hidden?"":'<div class="book-foot">'+a.foot+"</div>")+(r?'<div class="entry-tag">'+p+"</div>":"")+'<div class="record-actions">'+m+"</div>"+ke("unroll",Kh("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+u+'<div class="inscription"><b>'+d+"</b>"+b+"</div>"+ke("unroll","合拢长卷","gilt-btn")+"</section>":u)}const pr=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],$u=["pad","monitor","settings","audio","text","compass","folder"],Ys=(n,e,t,s,o)=>({key:n,name:e,desc:t,values:s,labels:o}),k0=(n,e,t)=>Ys(n,e,t,[!1,!0],["关闭","开启"]),Pt=(n,e,t,s=0,o=1,i=.05,a=100)=>({key:n,name:e,desc:t,band:[s,o,i,a]}),t0=(n,e,t,s)=>({key:n,name:e,desc:s,read:t}),$c=["轻量","均衡","精细","极致"],Kc=n=>n.r.gl.domElement.width+" × "+n.r.gl.domElement.height;function fr(n,e,t){switch(n.prefs,e){case 0:return[t0("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),Pt("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),k0("inverted","纵向反转","反转环视时镜头的上下方向。"),k0("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),Pt("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),Pt("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),Ys("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),k0("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),Pt("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[t0("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),t0("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),t0("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),t0("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),t0("resolution","渲染分辨率",Kc(n),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),Ys("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),k0("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...Pt("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},Pt("shake","镜头抖动","降低受击时的画面晃动。"),Pt("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[Ys("quality","画面品质","控制阴影、草木与体积光。精细、极致在设备支持时启用多重采样，改善发丝和远景边缘。手动更改会关闭自动调节。",[0,1,2,3],$c),k0("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+$c[n.r.quality]+"。"),Ys("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),Pt("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),Pt("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),Pt("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),Pt("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),t0("resolution","渲染分辨率",Kc(n),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[Pt("volume","主音量","调整游历、菜单与战斗的总音量。"),Pt("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),Pt("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),Pt("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),t0("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[k0("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),k0("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),k0("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),k0("showFps","性能信息","显示帧率与当前渲染分辨率。"),k0("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[Ys("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),Ys("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),k0("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[t0("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[t0("slot","游历时长",n.saved?Ua(n.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[t0("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...n.saved?[t0("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],t0("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class Ku{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return fr(this.g,this.group,this.inGame)}choose(e){this.group=xt(e,pr.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return Fo(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?j0("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||fr(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=xt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,a)=>i.classList.toggle("paper",a===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[xt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=xt(this.row,t.length);const s=t[this.row],o=pr.map((r,c)=>ke("prefs-"+c,j0($u[c])+r,"prefs-group"+T0(c===this.group))).join(""),i=t.map((r,c)=>{const l=ke("option-"+c,r.name,"pref-label")+'<div class="option-value">'+this.value(r)+"</div>";return(r.header?n0(r.header):"")+'<div data-row="'+c+'" class="option-row'+T0(c===this.row)+'">'+l+"</div>"}).join(""),a=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:fr(e,2,this.inGame)[3])+"</div>"+ke("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+ke("exit",j0("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+n0(pr[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+a}}class _u{constructor(e){this.g=e,this.prefs=new Ku(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return Wa(this.g.s,this.chapter)[this.entry]}get activeItem(){return yo(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(To,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=xt(e,7),this.garment=this.slot===6?this.g.s.weapon==="old"?13:14:Ia(this.g.s,this.slot).icon}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,Wa(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",i2(t)],t.quick!==void 0?[t.quick&&rn(e,t)?"craft":"prepare",t.quick&&rn(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,a,r)=>ke(i,t?r:Kh(a,r),"command"),o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+o.map(([i,a],r)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[r],a)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=Eu(t,this.details,this.roots,this.tier);break;case"gear":o=Bu(t,this.slot,this.garment,this.details);break;case"arts":o=Uu(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=Nu(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=Yu(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+Jf(e.s,s,this.title,e.input.gamepad)+a1()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new Ru(this.g.r)),this.studio.mount(e,this.page),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),a=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*a:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*a)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,Tt(s)),s.mp=Math.min(s.mp,i0(s)),o.energy=Math.min(o.energy,is(s)),o.armor=Math.min(o.armor,Pi(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(To);this.g.openTab(t[xt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=xt(e,Oa.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=xt(e,r1.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=xt(e,s0.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!Co(s,e))return this.notice(Er[e]);if(zi(s,e,t))return this.act("school");if(!g1(s,e,t))return this.notice("需先参悟前置节点");if(!Hl(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(b1(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(a=>!a.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+s0[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!be(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=Lt[t];if(!fn(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!be(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=yo(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=Hr(t);if((!i.hp||t.hp>=Tt(t))&&(!i.mp||t.mp>=i0(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?Lt[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&es(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?Qh(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!Ih(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),a=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(To,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=a;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=a,this.roots=!1,this.commit("crystal"),this.notice(Ql[a]);return;case"slot":this.chooseSlot(a);break;case"garment":this.garment=a;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(a);break;case"talent":if(this.node===a){this.learn();return}this.node=a;break;case"learn":this.learn();return;case"school":if(!Co(s,this.branch))return this.notice(Er[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+s0[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"dual":t.prefs.portrait=!t.prefs.portrait,Yh(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":a===0&&t.art(),this.notice(Ou(s,a));return;case"group":this.setGroup(a);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=a;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=yo(s,0,this.sort).findIndex(r=>r.quick===a);break;case"sort":{const r=this.activeItem;this.sort=xt(this.sort+1,o2.length),this.item=yo(s,this.group,this.sort).findIndex(c=>c.name===r.name);break}case"prepare":{const r=this.activeItem.quick;if(r===void 0)return;if(s.quick===r&&r!==0){this.craft();return}s.quick=r,this.commit("take"),this.notice("快捷使用 · "+zs[r]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(a);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=a;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(a);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=a,this.prefs.list[a]?.band){this.prefs.focus(a);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,Wh()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,a=s||o,r=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)a&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+a*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&a)return this.act("element-"+xt(r.element+a,5)),!0;s?this.tier=xt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=this.slot===6?[13,14]:Lt.filter(l=>l.slot===this.slot).map(l=>l.icon);s?this.garment=c[xt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(!a){this.setBranch(this.branch+i);break}const c=Ls[this.node];let l=1/0,h=this.node;for(const[d,p]of Ls.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const f=p.x-c.x,u=p.y-c.y;if(f*s+u*o<=0)continue;const m=Math.hypot(f,u)+Math.abs(f*o-u*s)*1.3;m<l&&(l=m,h=d)}this.node=h;break}case"pack":a?this.item=xt(this.item+s+o*4,yo(r,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=xt(this.entry+o,Wa(r,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const mt=1176,fi=n=>n==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function Xu(n,e){const t=document.createElement("canvas");t.width=t.height=mt;const s=t.getContext("2d"),o=s.createImageData(mt,mt),i=o.data,a=fi(e),r=mt/a.s,c=z=>(z-a.x)*r,l=z=>(z-a.z)*r,h=se(9005),d=e==="surface",p=d?n.world.land:n.world.cave,f=d?pe:p.floor,u=d?.59:.14,b=d?mt:mt/2,m=new Float32Array((b+1)**2);for(let z=0;z<=b;z++)for(let x=0;x<=b;x++){const M=a.x+x/b*a.s,S=a.z+z/b*a.s;m[z*(b+1)+x]=!d&&!p.limit(M,S)?-6:f(M,S)}const g=(z,x)=>m[D(x,0,b)*(b+1)+D(z,0,b)],v=[89,129,125];for(let z=0;z<mt;z++)for(let x=0;x<mt;x++){const M=(z*mt+x)*4,S=we(b*x/mt),q=we(b*z/mt),F=a.x+x/r,A=a.z+z/r,L=g(S,q),C=d?Xe(F,A):-.29,B=d?2:1,E=g(S+B,q)-g(S-B,q),O=g(S,q+B)-g(S,q-B),I=ze(x*.017,z*.017)*5+ze(x*.006,z*.006)*8+(h()-.5)*17,Q=D(.1+.46*ee(E,O)/u),$=D((E*.77+O)*.28,-.81,.96),H=U(L/5-Math.round(L/5)),W=j(14,63,L),X=d&&H<.053&&Q>.23,_=d?[222,208,172]:[186,177,151],re=d?[76,96,91]:[52,62,54],ie=d&&(F>27&&A>6&&A<82&&F<98||F>28&&A<-5&&A>-50||F<-36&&A>-26&&A<74),J=!d&&L<-5?.81:D(W*.27+Q*.25+.086-.31*$+(X?.154:0)+(ie?.088:0));for(let de=0;de<3;de++){let oe=R(_[de],re[de],J);d&&ie&&F<0&&(oe+=[12,-4,-1][de]),(L<C+.009&&L>-5||d&&L<C)&&(oe=v[de]+.11*I+V(0,15+(L-C)*16),L>C-.16&&(oe+=20));const ae=1-j(.012,.089,Z(x,z,mt-x,mt-z)/mt);i[M+de]=D(oe+I-ae*29,0,255)}i[M+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const w=(z,x,M)=>{s.beginPath();for(const S of z)s.lineTo(c(S.x),l(S.z));s.strokeStyle=x,s.lineWidth=M,s.stroke()};if(d){for(let x=0;x<8200;x++){const M=h()*297-149,S=h()*290-179;if(pe(M,S)<Xe(M,S)||ee(M,S)<30)continue;const q=M<-40&&M>-118&&S>-9&&S<75,F=M>26&&M<110&&S>-50&&S<87;if(!q&&!F&&(h()<.6||f0(M,S)<.45))continue;const A=c(M),L=l(S);if(q)s.beginPath(),s.arc(A,L,1.61+h()*2.8,0,G),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const C=6+h()*12;s.beginPath(),s.moveTo(A,L-C),s.lineTo(A+1.8,L-C*.74),s.lineTo(A+.16,L-C*.7),s.lineTo(A+C*.25,L),s.lineTo(A-C*.21,L-C*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const x of Ho){const M=ns(x,1.62);w(M,"rgba(85,65,43,.47)",6),w(M,"#f2ddaa",3.39)}for(const x of Yl){const M=ns(x,.71);w(M,"#503c2e",8.61),w(M,"#dbb87d",5),s.setLineDash([1.7,4.2]),w(M,"#614832",5),s.setLineDash([])}const z=(x,M,S,q,F,A)=>{s.beginPath(),s.arc(c(x),l(M),S*r,0,G),s.fillStyle=q,s.strokeStyle=F,s.lineWidth=A,s.fill(),s.stroke()};z(0,0,12.1,"#e5d2a4a6","#81573772",1.4),z(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[x,M]of[[-4,11],[9,7],[-9,-8],[8,-7]])w([{x,z:M},{x:0,z:0}],"#b68c60ab",4.5),w([{x,z:M},{x:0,z:0}],"#efdea8",3.3);z(0,0,1.67,"#595c52","#543b2c",1.5),z(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[x,M,S]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let q=0;q<61;q++){const F=3.8*st(h()),A=q*2.4;z(x+F*k(A),M+F*T(A),.39+.86*h(),S+"82",S+"42",.56)}for(const x of Ps){s.save(),s.translate(c(x.x),l(x.z)),s.rotate(-x.rot);const M=r*x.w,S=r*x.d;s.fillStyle="#57391e6b",s.fillRect(-M/2+2.2,-S/2+2.5,M+.8,S),s.fillStyle="#47392e",s.fillRect(-M/2,-S/2,M,S),s.beginPath(),s.moveTo(-M/2,-S/2),s.lineTo(M/2,-S/2),s.lineTo(M/2-3,0),s.lineTo(-M/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let q=-M/2+2.3;q<M/2;q+=2.7)s.fillRect(q,-S/2,.72,S);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-M/2,-S/2,M,S),s.fillStyle="#d2b584",s.fillRect(-M/2-2,-.81,M+4,1.62),s.fillStyle=x.type===3?"#ad4127":"#694c35",s.fillRect(-M*.19,S*.45,M*.38,S*.23),s.restore()}for(const[x,M,S]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(S,c(x),l(M))}else for(const[z,x,M]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(M,c(z),l(x));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,mt-26,mt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,mt-38,mt-38),t}class Zu{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=ce("#map-surface"),this.image=ce("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.4:.4,i.clientX,i.clientY)},{passive:!1});const e=new Map,t=()=>{const[i,a]=e.values();return a?{x:(i.x+a.x)/2,y:(i.y+a.y)/2,d:ee(i.x-a.x,i.y-a.y)}:{...i,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",i=>{i.button!==0||i.target.closest("button")||(e.set(i.pointerId,{x:i.clientX,y:i.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(i.pointerId))}),this.wrap.addEventListener("pointermove",i=>{if(!e.has(i.pointerId))return;e.set(i.pointerId,{x:i.clientX,y:i.clientY});const a=t(),r=a.x-s.x,c=a.y-s.y;!this.dragging&&ee(r,c)<4||(this.dragging=!0,s.d>6&&a.d>6&&this.scale(this.zoom*(a.d/s.d-1),s.x,s.y),this.sx+=r,this.sy+=c,this.transform(),s=a)});const o=i=>{if(!e.delete(i.pointerId))return;if(e.size){s=t();return}if(this.dragging||i.type!=="pointerup")return;const a=this.image.getBoundingClientRect(),r=fi(this.zone),c=(i.clientX-a.left)/a.width*r.s+r.x,l=(i.clientY-a.top)/a.height*r.s+r.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const d=this.zone==="surface"?eo(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,i,a=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:a})}at(e){const t=fi(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,Xu(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const a of Ye)this.add({...a,zone:"surface"},a.id,"spot",a.name,a.desc,t.seen.includes(a.id));for(const a of b0){if(!Gi(t,a))continue;const r=t.circles.includes(a.id);a.kind==="circle"?this.add(a,a.id,"circle",a.name+"归元阵",r?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",r):a.kind==="eye"?this.add(a,a.id,"spring",a.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):a.kind==="chest"&&!t.opened.includes(a.id)&&(je(a,e.position)<15||t.chapter===5)?this.add(a,a.id,"chest",a.name,"尚未开启的箱子。"):a.kind==="seal"&&t.chapter===1?this.add(a,a.id,"gem",a.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(a.kind)&&this.add(a,a.id,a.kind==="blade"?"sword":"home",a.name,"井下暗河。")}const s=es(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",es(t).goal,es(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=a=>a.kind==="spot"?"<span>"+a.label+"</span>":"",i=this.points.map((a,r)=>'<button class="map-mark mk-'+a.kind+(a.live?" known":" unknown")+'" style="'+this.at(a.p)+'" data-point="'+a.id+'" data-map="'+r+'" aria-label="'+a.label+'" title="'+a.label+'">'+Dt(a.kind==="spot"?"circle":a.kind)+o(a)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+Dt("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(a=>a.addEventListener("click",r=>{r.stopPropagation(),this.choose(this.points[+a.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(a=>a.id==="pin"||a.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=ce("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=je(e.p,s.loc),a=e.p.zone===s.loc.zone?i<1.5?"当前位置":"约 "+Math.round(i)+" 米":e.p.zone==="under"?"井下":"地表",r=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?Ye.findIndex(l=>l.id===(e.kind==="spot"?e.id:eo(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+E0(V(0,c),"landprints")+'</div><div class="small-title">'+[r,a].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",ce("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=D(this.sx,-e,e),this.sy=D(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/fi(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,i=this.wrap.getBoundingClientRect(),a=t===void 0?0:t-i.left-i.width*.5,r=s===void 0?0:s-i.top-i.height*.5;this.zoom=D(o+e,1,5.25),this.sx=a+(this.sx-a)*this.zoom/o,this.sy=r+(this.sy-r)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=fi(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?eo(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||es(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),ce("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const _c={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Ce=(n,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+n+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",ii=(n,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+Dt(n)+"</button>",mo=(n,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+n+"</h2>",Q0=(n,e)=>'<div class="ledger"><span>'+n+"</span><b>"+e+"</b></div>",Xc=n=>n.loc.zone==="under"?"地下暗河":eo(n.loc.x,n.loc.z).name,ai=(n,e,t=0,s=1,o=.01)=>'<input aria-label="'+n+'" data-opt="'+n+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',Ju=n=>'<div class="small-title">'+n+"</div>",Ot=(n,e,t="")=>Ce(n,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),Zc=n=>String(n).padStart(2,"0"),e4=n=>n.chapter>=5?"序章已完结":"序章 · 灰烬",t4=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class s4{constructor(e){this.g=e,this.panels=new _u(e),this.atlas=new Zu(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",ce("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",ce("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;panorama=new Au;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+ts.length+(e==="prev"?-1:1))%ts.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=ce("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+Xc(e)+"　·　炼气 "+e.level+" 层　·　"+Ua(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?Ot("resume","继续游历")+t+Ot("new","重新启程"):Ot("new","进入石井村")}
      ${Ot("tour","十三景巡游")}
      ${Ot("options","设　　定")}
      ${Ot("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${ii("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",a=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",r=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Ce("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Ce("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+"</nav>"+(e.prefs.help?'<div class="tour-prompt">'+(s.active?a:r)+"</div>":"")}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+a1()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+ii("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+ts.map((o,i)=>Ce("tour","<small>"+Zc(i+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===i?"<em>当前</em>":""),String(i),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Ce("tour-open","前往此景　›","","ink-action")+Ce("tour-origin","回到取景点","","paper-link")+Ce("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=ce(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const a of this.layer.querySelectorAll(".tour-choice"))a.setAttribute("aria-pressed",String(a===e));const i=ts[t];o.innerHTML='<div class="panorama-title"><strong>'+i.place.name+"</strong><em>"+Yo(i.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+Zc(t+1)+"　／　13</div><p>"+i.place.desc+"</p></div>",s&&ce(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${mo("暂歇",e4(t)+"　／　"+Xc(t))}
    <div class="pause-list">
     ${Ot("play","继续游历","Esc")}
     ${Ot("map","舆　图","M")+Ot("pack","行　囊","B")+Ot("journal","见　闻","N")}
     ${Ot("options","设　定")+Ot("manual","操作指南")}
     ${Ot("rescue","返回归元阵")}
     ${Ot("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${Ua(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Ce("minus","−")+Ce("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${Yo(t.hour)}　${Ki(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${be(t,"under")?Ce("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${ir.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Ce("locate",Dt("compass")+"林洛","","chart-link")}${Ce("focus-goal",Dt("diamond")+"目标","","chart-link")}<span>${Dt("circle")}归元阵</span><span>${Dt("spring")}灵泉</span></div>
      <div class="map-links">${ir.filter(s=>t.circles.includes(s.id)).map(s=>Ce("warp",Dt("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${Ju("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Ce("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${t4.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(_c).map(s=>Ce("tab",_c[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+a1()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+ii("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=a=>{const r=Nh(t,a),c=a==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+Ai(a)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+r.ore+"　铜钱 "+r.copper+"　·　攻击 +4</p>"+Ce("upgrade","淬炼",a))+"</div>"};o=mo("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(be(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=mo("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+Q0("修为",t.xp+" / "+(t.level>=10?"圆满":Li(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Ce("grow","打坐升层","","ink-action",t.level>=10||t.xp<Li(t));else{const i=Yo(t.hour)+" "+Ki(t.hour)+"　"+$s[e.front].name;o=mo(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Ce("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+K1.map(([a,r])=>Ce("rest",r,String(a),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+ir.filter(a=>a!==s&&t.circles.includes(a.id)).map(a=>Ce("warp",a.name,a.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Ce("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Ce("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,a=i&&t.options.length?t.options.map(([r,c])=>Ce("answer",r,c,"dialog-choice")).join(""):Ce("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+a+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=Yo(e.photoHour)+"　"+Ki(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+ii("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${Yo(e.photoHour)}　${Ki(e.photoHour)}</span>${ii("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${K1.map(([s,o])=>Ce("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${Q0("时辰",ai("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${$s.map((s,o)=>Ce("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${Q0("明暗",ai("light",e.r.atmosphere,.25,2))}
       ${Q0("视野",ai("fov",e.camera.fov,25,82,1))}
       ${Q0("距离",ai("zoom",e.camera.range,.68,12))}
       ${Q0("虚化",ai("lens",e.aperture,0,2.4))}
       ${Ce("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Ce("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Ce("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Ce("reject","返回")+Ce("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+mo("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Ce("revive","回到"+$e[t.last].name+"归元阵")+"</div>";break;case"intro":i='<div id="shadow-line"><b>黑衣人</b>你以为……只有一把剑？</div>'+Ce("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+mo("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+Q0("山川志",t.seen.length+" / 13")+Q0("破敌",t.victories)+Q0("游历",Ua(t.elapsed))+"</div>"+Ce("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}handle(e,t){const s=this.g,o=s.s;switch(ce(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const a=this.atlas.chosen;a&&(s.pin(a.id==="pin"?null:a.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+a.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),ce('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio?.draw(e,t.s),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=ce("#notice");s&&(s.hidden=!0)}}}const ur=y(),Jc=y(),el=y(),cn=y(),Qt=y(),Z0=y(),Ao=y(),ln=y(),c1=y(),q0=new Ve,tl=q0.clone(),Xs=q0.clone(),Js=q0.clone(),Po=q0.clone(),sl=q0.clone(),ol=q0.clone(),a2=q0.clone(),mr=q0.clone(),Na=y(0,-1,0),qa=y(),br=y();function o4(n,e,t,s,o){const i=n.b;Jc.set(.013*k(o*2.3)-.037*s,.904-.079*t+.008*T(o*3.1),-.025*t),i.hip.position.lerp(Jc,e),i.hip.quaternion.slerp(N(-.018,.493,-.039*s),e);for(const a of u0){const r=gt(a),c=r>0,l=i[`thigh${a}`],h=i[`shin${a}`],d=i[`foot${a}`],p=c?-1.071:.099;el.copy(l.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),cn.set(c?-.021:.004,.11,c?.246:-.242),Qt.subVectors(cn,el);const f=D(Qt.length(),.13,.854);Qt.normalize(),Z0.set(c?.849:-.337,-.05,c?-.563:-1),Z0.addScaledVector(Qt,-Z0.dot(Qt)).normalize();const u=h.position.length(),b=d.position.length(),m=(f*f+u*u-b*b)/(2*f);Ao.copy(Qt).multiplyScalar(m).addScaledVector(Z0,st(V(0,u*u-m*m))),ln.copy(Qt).multiplyScalar(f).sub(Ao),Xs.copy(i.hip.quaternion).invert(),Js.setFromUnitVectors(c1.copy(h.position).normalize(),Ao.normalize().applyQuaternion(Xs)),Xs.premultiply(a2.copy(Js).invert()),Po.setFromUnitVectors(c1.copy(d.position).normalize(),ln.normalize().applyQuaternion(Xs)),sl.copy(Po).invert().multiply(Xs).multiply(N(0,p,-.006*r)),l.quaternion.slerp(Js,e),h.quaternion.slerp(Po,e),d.quaternion.slerp(sl,e)}}function i4(n,e){const t=n.b;ur.set(0,.144,0),q0.identity();for(const o of[t.scabbard,t.body,t.hip])ur.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),q0.premultiply(o.quaternion);const s=k(P*e);tl.copy(N(P/2,0,0)),t.weapon.position.copy(ur).lerp(cn.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*k(2*P*e),t.weapon.position.y+=.431*k(2*P*e),t.weapon.scale.copy(t.scabbard.scale).lerp(cn.set(2.626,1.836,1.74),e),ol.setFromAxisAngle(Na,s*2.21),t.weapon.quaternion.copy(q0).slerp(tl,e).multiply(ol),t.tassel.rotation.set(-.068-.12*k(9*n.animTime)*e,.197*e,.272*k(7*n.animTime)*e)}function a4(n){const e=n.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),n.armed=n.sword=n.airborne=!1,n.speed=n.air=0,n.carry.progress=0,n.movement.reset(),n.action("idle",0),n.pose(0)}function n4(n,e,t,s,o,i,a){const r=n.b;n.armed=!1,n.speed=0,n.airborne=!1,n.guard=0,n.hit=0,n.action("idle",0),n.pose(e,!0);const c=j(.071,.93,s),l=j(.14,.94,s),h=.041*k(t*5.71)+.026*T(t*8.3),d=T(t*2.7);r.root.rotation.set(i*l,0,-a*.413*l),o4(n,l,o,a,t),r.body.quaternion.slerp(N(-.118-.428*o+.018*d,-.429+.253*a,-.142*a),l),r.neck.quaternion.slerp(N(.078+.17*o,-.057*a,.084*a),l),r.head.quaternion.slerp(N(.021+.213*o-.57*i,-.056-.559*a,.183*a+.041*d),l),r.knot.rotation.set(-.264-.791*o+h,.17*a,.053*d),r.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*a,.158*d),r.strap.rotation.set(.41+.21*o+.27*h,a*.44,.201-.29*a);for(const f of u0){const u=gt(f),b=r[`upper${f}`],m=r[`fore${f}`],g=r[`hand${f}`],v=k(s*P),w=o*o;u<0?(qa.set(-.057-.043*o-.115*v,.237-.041*o+.021*d+.047*v,-.289-.121*o-.042*v),qa.x-=.061*a,Z0.set(-.91,-1,.13),br.set(.194-.128*o+a*.181,.948-.114*w,-.224-.439*w)):(qa.set(.104+.237*o+.267*v,.051+.101*o+.077*a+.023*d+.189*v,.229+.207*o-.17*v),Z0.set(.786,-.846-.266*o,.391),br.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const z=V(c,.859*v),x=D(Qt.subVectors(qa,b.position).length(),.136,.567);Qt.normalize(),Z0.addScaledVector(Qt,-Qt.dot(Z0)).normalize();const M=(x*x+.303**2-.266**2)/(2*x);Ao.copy(Qt).multiplyScalar(M).addScaledVector(Z0,st(V(0,.303**2-M*M))),ln.copy(Qt).multiplyScalar(x).sub(Ao),Js.setFromUnitVectors(c1.copy(m.position).normalize(),Ao.normalize()),Po.setFromUnitVectors(Na,ln.normalize().applyQuaternion(Xs.copy(Js).invert()));const S=Qt.copy(br).normalize().applyQuaternion(Xs.copy(Js).multiply(Po).invert());mr.setFromUnitVectors(Na,S),mr.multiply(a2.setFromAxisAngle(Na,u<0?-.432-.41*o:.216)),b.quaternion.slerp(Js,z),m.quaternion.slerp(Po,z),g.quaternion.slerp(mr,z)}n.fitSleeves();const p=n.mat.uniforms;p.uGrasp.value.set(.17+.164*o,.162+.74*c),p.uSeal.value=c,p.uSteel.value=c*.68,p.uWisps.value.set(a*.011,.001+.004*o,.004+.019*o),p.uMuscle.value.x=.29*o,p.uFocus.value.set(a*.012,-.0026-.0014*o),r.weapon.parent!==r.root&&r.root.add(r.weapon),n.drape?.solve(n,e,c*o),i4(n,c)}const il=y(),Ta=y(),gr=y(0,1,0),bo=y(),ni=y(),vr=y(),r4=n=>Math.hypot(n.x/143,(n.z+34)/136),al=124;function nl(n,e,t){const s=n.support(e,t);if(!n.limit(e,t)||s<n.water(e,t)-.017||n.blocked(e,t,s+.04,.449,2.07)||K0(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=G*o/6;if(U(n.support(e+T(i)*.482,t+k(i)*.482)-s)>.226)return null}return y(e,s,t)}function c4(n,e,t){const s=je(e,t),o=Math.ceil(s/.182),i=e.clone();for(let a=0;a<o;a++){i.lerpVectors(e,t,(a+1)/o);const r=n.support(i.x,i.z);if(U(i.y-r)>.29||n.blocked(i.x,i.z,r+.065,.36,1.7))return!1}return!0}function rl(n,e=!1){const t=n.position,s=n.world.land,o=t.clone().addScaledVector(n.ride.velocity,e?0:.197),i=nl(s,o.x,o.z);if(i)return i;for(let a=.61;a<(e?6.11:23.87);a+=.67){const r=Math.ceil(G*a/.8);for(let c=0;c<r;c++){const l=n.camera.yaw+P*Math.ceil(c*.5)*(c%2?-2:2)/r,h=o.x+k(l)*a,d=o.z-T(l)*a,p=nl(s,h,d);if(!(!p||e&&!c4(s,t,p))&&!n.people.all.some(({a:f})=>f.model.visible&&je(f.pos,p)<.87))return p}}return null}function l4(n,e,t,s,o,i=2.25){const a=Z(42,8+o*1.307);let r=K0(n,e,1.72)+i;for(let c=1.27;c<=a;c+=1.32){const l=K0(n+t*c,e+s*c,1.576+c*.044)+i,h=j(a,a*.06,c);r=V(r,R(K0(n,e,.114),l,h))}return r}class h4{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new Ml;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=Jh(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,a4(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=rl(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+je(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=V(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=rl(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=je(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(gr,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=Z(al,V(o.y+12.3,K0(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=ss(s.yaw,Ee(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const a=k(P*D(i/.354));this.form=j(.037,.766,i),s.yaw=this.heading=ss(s.yaw,o.yaw,6.3,t);const r=R(this.target.y,this.high,j(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=r+1.238*k(P*D((i-.138)/.763))-.057*a,s.b.hip.position.y-=.086*a,this.pitch=ne(this.pitch,.173*k(P*D(i/1.709)),7.6,t),e.input.lookY||(o.pitch=ne(o.pitch,Z(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=D(this.elapsed/this.steps),i=j(0,1,o);this.shadow=V(this.shadow,K0(R(this.from.x,this.target.x,i),R(this.from.z,this.target.z,i),1.54)+2.34);for(let a=1;a<7;a++){const r=R(i,1,a/7);this.shadow=V(this.shadow,K0(R(this.from.x,this.target.x,r),R(this.from.z,this.target.z,r),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=Z(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=D(this.elapsed/this.steps);this.form=j(1.01,.637,o);const i=j(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*k(j(.48,.98,o)*P),e.camera.pitch=ne(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=ne(this.bank,0,5,t),this.boost=ne(this.boost,0,9,t),this.pitch=ne(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,a=s.pos,r=o.moveX,c=o.moveZ,l=ee(r,c),h=this.age,d=(o.down("run")||o.joyRun)&&l>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=ne(this.boost,d?1:0,4.8,t);const p=i.yaw;ni.set(T(p)*r+k(p)*c,0,k(p)*r-T(p)*c);const f=r4(a);if(f>.85){vr.set(a.x/143,0,(a.z+34)/136).normalize();const I=j(.85,1.023,f),Q=V(0,vr.dot(ni));ni.addScaledVector(vr,-Q*I-.47*j(.93,1.06,f))}const u=12.7+this.boost*16.31,b=l>.022?4.23:4.83,m=this.velocity;m.x=ne(m.x,u*ni.x,b,t),m.z=ne(m.z,u*ni.z,b,t);let g=ee(m.x,m.z);const v=j(.1,6.3,g),w=g>.37?Ee(m.x,-m.z):this.heading,z=D(We(w-this.heading),-.849,.849);this.bank=ne(this.bank,D(2.37*z,-1,1)*v,5.75,t),this.heading=s.yaw=ss(this.heading,w,7.97,t);const x=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=D(this.high+x*t*(14.3+this.boost*9.29),-6,al),x&&(this.high=D(this.high,a.y-7.61,a.y+12));const M=g>.627?m.x/g:0,S=g>.627?m.z/g:0,q=l4(a.x,a.z,M,S,g,2.36),F=K0(a.x+m.x*t,a.z+m.z*t,1.531)+1.32,L=V(q,F,this.high+.131*k(h*1.724)+.051*k(h*3.133))-a.y,C=D(L*(L>0?4.17:2.01),-17,25.5);m.y=ne(m.y,C,L>0?9.4:5.53,t);const B=a.y+m.y*t,E=j(-.14,1.21,B-F),O=E<1?E:1;a.x+=m.x*t*O,a.z+=m.z*t*O,a.y=B,O<1&&g>2&&(m.x*=1-t*2.536*(1-O),m.z*=1-t*2.536*(1-O)),this.pitch=ne(this.pitch,.031+.3*D(m.y/20,-1,1)-.067*v+.013*k(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,a=i.cam;this.age;const r=this.form,c=this.speed,l=D((1.3-a.aspect)/.71),h=s.yaw,d=k(s.pitch),p=T(s.pitch),f=s.range+r*(1.313+c*.715+this.boost*.948)+l*.67,u=R(s.shift*(1-l*.62),.18*l,r);il.set(T(h),0,k(h)),bo.set(-k(h)*p,-d,T(h)*p),Ta.copy(o.pos).addScaledVector(gr,R(s.lift,1.063,r)).addScaledVector(il,u-.173*r*this.bank),this.pivot.lerp(Ta,1-Math.exp(-t*17.3)),this.pivot.y=D(this.pivot.y,Ta.y-.36,Ta.y+.36);let b=e.world.c.cameraDistance(this.pivot,bo,f),m=0;if(r>.37){const v=j(.37,.95,r);for(let w=.23;w<b+.19;w+=.227){const z=this.pivot.x+bo.x*w,x=this.pivot.z+bo.z*w,M=(K0(z,x,.293)+.55-(this.pivot.y+bo.y*w))/w;if(M>.42){b=Z(b,V(.298,w-.34));break}m=V(m,M*v)}}this.chase=Z(b,ne(this.chase,b,6.29,t)),this.ramp=V(m,ne(this.ramp,m,3.28,t));const g=this.chase;a.position.copy(this.pivot).addScaledVector(bo,g),a.position.y+=this.ramp*g,a.lookAt(this.pivot),a.rotateZ(-.057*this.bank*r*e.prefs.shake),a.fov=D(s.fov+l*7+r*(.72*c+this.boost*9.231),27,84),a.updateProjectionMatrix(),a.updateMatrixWorld(),o.opacity=j(.39,1.07,g),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(gr,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:j(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=ne(this.speed,D(this.velocity.length()/26),9,t),n4(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const d4="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",p4="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",f4="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",u4="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",cl=/[，。、“”？！…：；]/;class yn{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let o=0,i=.137;for(let a=0;a<e.length;a++){const r=e[a],c=e[a+1];if(cl.test(r)){i+=r==="…"?.29:r==="。"?.36:r==="，"?.214:.112,o=0;continue}const l=o===0,h=!c||cl.test(c),d=p4.includes(r),p=d4.includes(r),f=h?.94:l?.85:o%3===1?.47:.14,u=(f4.includes(r)?.727:d?.316:p?.526:.47)*(.86+.23*f),b=s*(.143+.061*f+(h?.042:0));this.beats.push({start:i,duration:b,jaw:u,round:p?.68:0,spread:d?.55:0,close:u4.includes(r)?.895:0,swing:f}),i+=b,o++}this.duration=i}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=j(.01,.31,e)*j(t+.33,t-.06,e),this.breath=j(0,.25,e)*j(.76,.27,e);for(const s of this.beats){const o=(e-s.start)/s.duration;if(o<-.56)break;if(o>2)continue;const i=j(-.17,.42,o)*j(1.33,.58,o),a=s.close*j(-.39,.04,o)*j(.39,.08,o);if(this.jaw=V(this.jaw,s.jaw*i),this.round=V(this.round,s.round*j(-.27,.33,o)*j(1.38,.59,o)),this.stretch=V(this.stretch,s.spread*i),a>.06&&(this.stretch=-a),this.beat=V(this.beat,s.swing*k(P*D((o+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const r=e-s.start-s.duration;this.gaze=V(this.gaze,j(-.093,.081,r)*j(.38,.16,r)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=V(this.blink,j(-.01,.049,r)*j(.198,.069,r)))}}this.jaw*=1+Z(0,this.stretch),this.stretch=-this.stretch}}function Vo(n,e,t,s,o,i){const{b:a,mat:r}=n,c=r.uniforms,{expression:l,phrase:h,beat:d,gaze:p}=t,f=l==="grief"?1:0,u=l==="surprise"?1:0,b=l==="warm"?1:0,m=l==="resolve"?1:0,g=l==="urgent"?1:0,v=l==="concern"?1:0,w=j(.01,u?.143:.36,s),z=w*(.57+.43*h)*(e?1:.56),x=f*j(.13,.61,s)*(1-.46*h),M=e?p:0,S=u*j(1.24,.35,s)*w,q=b*(.71+.29*k(1.5*s)),F=c.uFace.value,A=c.uFocus.value,L=e?o:0;c.uSpeak.value=L,F.x=z*(.58*q-.41*f-.21*v-.42*g-.16*m),F.y=e?t.round:0,F.z=z*(.37*g-.32*m-.19*q-.18*f+.26*v)+.91*S,F.w=e?t.stretch:.13*(v+f)*z;const C=t.breath*(.25+.54*u+.21*f),B=D(x+.31*M+.14*v*z),E=e?d*.027+t.breath*.023:0,O=.013*k(n.animTime*2.13)+.024*k(1.36*s+.4);a.body.rotation.x+=.061*S-.066*x-.064*g*z+.022*C,a.body.rotation.y+=O*z,a.neck.rotation.x+=.046*S-.056*B-E*.38,a.head.rotation.x+=.053*S-.082*B-.028*m*z-E*.64,a.head.rotation.z+=z*(.055*(q+v)-.042*f)+O*.54,a.head.rotation.y+=.044*M-.021*u*z,A.y=D(i*.019-.009*B+.0034*S,-.009,.009),A.x=D(.011*n.look-.005*M+.0028*Math.tanh(9*k(2.51*s+.3)),-.012,.012);const I=e?t.blink:j(.24,.301,s)*j(.43,.33,s)*(.89*f+.8*v);c.uBlink.value=V(c.uBlink.value,I);const Q=e?j(.173,.768,s)*j(2.768,1.25,s)*(.821+.104*k(5*s)):0,$=f+v*.36,H=Q*(.64+.43*b+.68*u),W=Q*(m+g),X=Q*$;a.upperL.rotation.x+=.34*H+.398*W+.187*X,a.upperL.rotation.z-=.107*H+.114*W,a.foreL.rotation.x+=.92*H+.63*W+1.27*X,a.foreL.rotation.y+=.26*H+.223*W+.168*X,a.handL.rotation.z-=.632*H,a.handL.rotation.y+=.544*W-.64*H,c.uGrasp.value.y=D(c.uGrasp.value.y+.32*X-.161*H),n.fitSleeves()}const go=y(),yr=y(),ll=y(),xr=y(),wr=y();function hl(n,e){return e.copy(n.pos).addScaledVector(m4,n.model.scale.y*(n.role==="elder"?1.614:1.641))}const m4=y(0,1,0);function dl(n){n.mat.uniforms.uSpeak.value=0,n.mat.uniforms.uFace.value.set(0,0,0,0),n.tilt=0,n.look=0}class b4{direction=y();offset=y();timer=0;jaw=0;line=new yn;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){dl(e.actor),this.partner&&dl(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:a}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(k(t.yaw),0,-T(t.yaw)),i.normalize();const r=e.r.cam.aspect,c=je(s.pos,t.pos),l=D(c*1.063,1.33,2.487)+(o?.206:0);hl(t,go);const h=t===e.actor?-1:1;ll.set(-i.z*h,0,i.x*h);let d=-1e5,p=o?1:this.half;const f=D(Ee(.66,c),.32,.749);for(const u of[p,-p])for(const b of[f,f+.24,f+.53,.926,1.211]){yr.copy(i).multiplyScalar(T(b)).addScaledVector(ll,u*k(b)).normalize();const m=e.world.c.cameraDistance(go,yr,l),g=2.1*Z(1,m/l)-U(b-f)*.68-(u===p?0:.47);g<=d||(d=g,this.half=u,this.span=m,a.copy(yr))}this.height=(o?1.287:t===e.actor?.91:1.012)*V(1,Z(1.58,1.15/r)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:a}=e,r=e.talking,c=o.get(r.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=c;const[l,h,d]=r.lines[e.line],p=l==="林洛"?s:c,f=p===s?c:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(h,d));const u=this.timer+=t,b=Ee(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=ss(s.yaw,b,13,t),s.look=.036*k(e.time*.93),this.line.sample(u),this.jaw=ne(this.jaw,this.line.jaw,34,t);const m=.019*this.line.beat+.053*k(P*j(0,.37,u))+.017*this.jaw,g=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=D(Ee(g,V(1,je(s.pos,c.pos))),-.254,.267)*.86-(p===s?m:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=p===c?m:-s.tilt*.56,c.b.head.rotation.z+=.014*k(u*1.67);for(const F of[s,c])Vo(F,F===p,this.line,u,this.jaw,F===s?s.tilt:-s.tilt);this.focus!==p&&this.select(e,p,f),hl(p,go);const v=this.span,w=v*(1-.055*j(0,6,e.sceneTime)),z=this.height,x=a.cam,M=x.aspect,S=D((M-.55)/1.16);xr.copy(go).addScaledVector(this.offset,w),xr.y+=D(this.tilt,-.19,.22)+.014*k(e.time*.83),wr.copy(go).addScaledVector(this.direction,.166*S+.012),wr.y-=z*(M<1?.194:.173),x.position.copy(xr),x.fov=D(360/P*Math.atan(z/(2*v)),23,72),x.updateProjectionMatrix(),x.lookAt(wr),x.updateMatrixWorld();const q=go.applyMatrix4(x.matrixWorldInverse);a.displayPass.uniforms.lens.value.set(-q.z-.054,.97),a.uniforms.uPlayer.value.copy(s.pos),a.uniforms.uLantern.value.copy(s.pos),a.uniforms.uLantern.value.y+=.84}}const kr=y(),n2=y(),g4=y();function js(n,e,t,s,o=1,i=0,a=e==="R"?Rt:z1){o<=0||(n.model.worldToLocal(kr.copy(t)),kr.sub(n2.copy(a).applyQuaternion(s)),Ir(n,e==="R",kr,s,o,i))}const v4=[new sn("L"),new sn("R")];function pl(n,e,t){if(e<=0)return;const{b:s,model:o}=n,i=n.role==="smith",a=k(P*e),r=i?.479-.073*t:.564-.026*t;s.hip.position.y=R(s.hip.position.y,r,e),s.hip.position.z+=e*(i?.052:.027)+.032*a,s.hip.rotation.y=R(s.hip.rotation.y,i?-.047:.149,e),s.hip.rotation.z+=e*(i?-.038:.062);for(const c of v4){const{d:l}=c,h=!i&&l===-1,d=j(l===1?.05:0,l===1?.962:.889,e),p=R(l*.159,l*(h?.303:i?.202:.164),d),f=i?-.01:.084,u=R(.054*l+f,h?-.389:i?.405-.088*t:.47,d),b=h?.015:-1.299*j(.029,.947,d),m=h?.094:.076,g=.104/o.scale.y+.104*(o.scale.y-1),v=h?g:g*Math.cos(b)-(i?.181:.192)*k(b);c.goal.set(p,v+m*k(P*d),u),c.orient.setFromEuler(new io(b,-l*(h?.574:.186),l*(h?.006:.113),"YXZ")),c.pole.set(l*(i?.211:h?.664:.208),0,-1).normalize(),c.solve(s,d)}}function Ke(n,e,t,s,o=t,i=.87,a=0){const{r,actor:c}=n,l=r.cam,h=s*V(1,1.46/l.aspect);l.position.copy(e),l.fov=D(360/P*Math.atan(.5*h/V(.08,e.distanceTo(t))),16,81),l.updateProjectionMatrix(),l.lookAt(t),a&&l.rotateZ(a),l.updateMatrixWorld();const d=-g4.copy(o).applyMatrix4(l.matrixWorldInverse).z;r.displayPass.uniforms.lens.value.set(d,i),r.uniforms.uPlayer.value.copy(c.pos),r.uniforms.uLantern.value.copy(c.pos),r.uniforms.uLantern.value.y+=.87}const fl=Rt.clone().add(y(0,0,-.362).applyAxisAngle(y(1,0,0),.081)),y4=new Ve().setFromEuler(new io(.106,-.71,P/2,"YXZ")).multiply(new Ve().setFromAxisAngle(y(1,0,0),-.081));class x4{at=y();rotation=new Ve;grounded=!1;detached=!1;head=y();restore(e){const t=e.people.cast.get("father"),s=t.hammer;this.detached&&t.a.b.handR.add(s),s.position.setScalar(0),s.scale.setScalar(1),s.quaternion.identity(),s.visible=!0,this.detached=this.grounded=!1}fall(e,t){const s=e.people.cast.get("father").hammer;this.detached||(s.updateWorldMatrix(!0,!1),this.at.copy(fl).applyMatrix4(s.matrixWorld),s.getWorldQuaternion(this.rotation).normalize(),e.world.surface.add(s),this.detached=!0);const o=D(t*.744,0,.927),i=this.head.copy(this.at);i.x-=.623*o-.285*o*o,i.z+=.268*o-.113*o*o;const a=e.world.c.sole(i.x,i.z)+.079,r=(Math.sqrt(.14**2+19.62*V(0,this.at.y-a))-.14)/9.81,c=D(o/V(.01,r)),l=V(0,o-r);i.y=this.at.y-.14*o-4.905*o*o,o>=r&&(i.y=a+.031*k(P*D(l/.15))+.005*k(P*D((l-.153)/.072)),!this.grounded&&t<1.38&&e.events.cue("forge",i,.88),this.grounded=!0),s.quaternion.copy(this.rotation).slerp(y4,c),s.rotateZ(.382*k(P*c)+.112*k(47*l)*Math.exp(-l*9)),s.scale.setScalar(R(1.066,1,c)),s.position.copy(i).sub(n2.copy(fl).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion))}}function w4(n){const e=new ot,t=4143413,s=11633742,o=14068848,i=[[-37,-11],[-33,-16],[-20,-18],[1,-19],[23,-17],[34,-12],[39,-3],[39,4],[33,13],[25,16],[14,17],[6,17],[3,14],[1,17],[-16,18],[-33,16],[-37,11],[-30,9],[-32,6],[-39,4],[-34,2],[-32,-1],[-37,-3],[-39,-8]],a=(c,l,h=1)=>y(i[c][0]*.001*h,l,i[c][1]*.001*h);for(let c=0;c<i.length;c++){const l=(c+1)%i.length,h=c>15?9470071:5984323;e.panel(a(c,-.0024),a(l,-.0024),a(l,.0024),a(c,.0024),"steel",h);for(const d of[-1,1]){const p=u=>a(u,d*.00358,.954);e.panel(a(c,d*.0024),a(l,d*.0024),p(l),p(c),"metal",h);const f=y(0,d*.00358,0);e.panel(p(c),p(l),f,f,"steel",t,.058,.036),c<15&&e.rod(a(c,d*.00365,.848),a(l,d*.00365,.848),52e-5,51e-5,"bronze",s,5)}}const r=se(9188);for(const c of[-1,1]){const l=e.frame(0,c*.00365,0,N(c>0?0:P));for(let h=0;h<48;h++){const d=r()*.059-.027,p=(r()-.5)*.026;l.rod(y(d,0,p),y(d-.0016-.006*r(),0,p-.0019*r()),11e-5,4e-5,"metal",K(8546393,.24+r()*.69),4)}l.ring(.011,0,0,.0118,.0118,79e-5,"bronze",s,35,6),l.ring(.011,0,0,.0099,.0099,42e-5,"bronze",o,31,5),l.ring(.03,0,0,.00361,.00361,.00113,"metal",9863529,17,5),l.ball(.03,0,0,.0027,41e-5,.0027,"metal",1382176,9);for(const h of[-1,1]){const d=(p,f)=>y(p*.001,44e-6,f*.001*h);l.tube([d(19,6),d(15,3.3),d(14.3,0),d(10,3.2),d(7,1.6),d(1,1),d(-7,4),d(-14,4),d(-18,11),d(-23,9),d(-29,11)],[37e-5,78e-5,.0012,.00114,91e-5,.001,86e-5,71e-5,8e-4,54e-5,37e-5],"bronze",o,6),l.tube([d(9,2.7),d(9,6),d(12.3,7),d(13,5.3)],65e-5,"bronze",s,5),l.tube([d(-11,4),d(-18,1),d(-21,4),d(-28,5)],49e-5,"bronze",s,5),l.tube([d(-4,4),d(-6,9.2),d(-12,12)],68e-5,"bronze",s,5)}}return e.finish(n.r,n.world.surface,"旧铁片 · 根纹")}const ri=y(0,1,0),r2=y(.031,-.086,.005),c2=y(-.029,-.085,.005),gs=.572,k4=new Yt().makeBasis(y(0,0,-1),y(-1,0,0),y(0,1,0)),ul=new Ve().setFromRotationMatrix(k4),ml=n=>n.socket("head",y(0,.058,-.097)),zr=(n,e,t)=>N(n,e).multiply(N(0,-P/2+t));function Fa(n){n.action("idle",0),n.look=n.tilt=0,n.speed=0,n.walk=0,n.movement.reset(),n.pose(0)}function Sr(n,e,t,s,o){js(n,e,t,s,o,.24,e==="L"?r2:c2);const i=n.b[`hand${e}`].quaternion,a=n.b[`fore${e}`].quaternion,r=We(2*Math.atan2(i.y,i.w)),c=N(0,D(r,-2.1,2.1)*.84*o);a.multiply(c),i.premultiply(c.invert())}class z4{origin=y();headYaw=0;guideYaw=0;stamp=-1;clock=0;mouth=0;voice=new yn;piece;donor=y();receiver=y();spin=new Ve;turned=new Ve;active=!1;start(e){if(this.active=e.talking?.who==="guide"&&e.s.chapter===4,!this.active)return;const t=e.actor,s=e.people.get("guide");this.origin.copy(t.pos),this.headYaw=t.yaw,this.guideYaw=s.yaw,this.piece||(this.piece=w4(e)),this.stamp=-1,this.piece.visible=!1;const o=s.pos.x+k(gs)*1.046,i=s.pos.z-T(gs)*1.046;t.pos.set(o,e.world.c.support(o,i),i),t.yaw=gs-P,s.yaw=gs,Fa(t),Fa(s)}end(e){if(!this.active)return;this.active=!1;const t=e.actor,s=e.people.get("guide");this.piece.visible=!1,t.pos.copy(this.origin),t.yaw=this.headYaw,s.yaw=this.guideYaw,Fa(t),Fa(s),s.mat.uniforms.uSpeak.value=0,s.mat.uniforms.uFace.value.setScalar(0)}frame(e,t){const s=e.actor,o=e.people.get("guide"),i=e.line,[a,r,c]=e.talking.lines[i],l=a==="林洛";i!==this.stamp&&(this.stamp=i,this.clock=this.mouth=0,this.voice.begin(r,c));const h=this.clock+=t;this.voice.sample(h),this.mouth=ne(this.mouth,this.voice.jaw,34,t);const d=($,H,W)=>y($*T(gs)+W*k(gs),H,$*k(gs)-W*T(gs)).add(o.pos),p=i===2?j(2.73,3.76,h):i>=3?1:0,f=i<3?0:i===3?h:4.7+h,u=j(0,.959,f),b=j(.308,1.16,f),m=j(1.38,1.657,f),g=j(1.634,2.338,f),v=j(1.831,2.644,f),w=j(2.033,3.154,f),z=i===4?j(.76,2.09,h):0,x=i===0?.082*(1-j(.46,1.27,h)):0,M=j(.217,.873,f);o.tilt=-.053-.236*p+.21*v,o.look=-.137*p+.143*v;const S=i===4?j(1.93,3.21,h):0;s.tilt=.019-x-.425*M+.041*w-.059*z+.286*S,s.look=.102*M-.131*w+.03*S,o.pose(t,!0),s.pose(t,!0),Vo(o,!l,this.voice,h,this.mouth,o.tilt),Vo(s,l,this.voice,h,this.mouth,s.tilt),o.b.body.rotation.y-=p*.103*(1-v),o.b.body.rotation.x-=.052*u*(1-v),s.b.body.rotation.y+=.131*M-.061*w,s.b.body.rotation.x-=.083*M+.061*z,s.b.neck.rotation.x-=.075*M,s.b.head.rotation.z+=.029*w,i===4&&(s.mat.uniforms.uFace.value.x-=.2+.16*z);const q=j(1.112,1.512,f),F=d(-.125+.006*q,1.258-.016*q+.0018*k(5.7*f),.517+.009*q),A=d(-.145-.061*g,1.154+.112*g,.226+.105*g).lerp(F,u*(1-g));A.y+=.067*k(u*P)+.071*k(P*g)+.019*(1-q)*u;const L=d(-.215,1.019,.764).lerp(F,b);L.y-=.057*k(P*b)+.019*(1-q)*b;const C=k(f*2.864);L.lerp(d(-.072+.095*z+.004*C,1.344+.019*z+.006*k(2.53*f+.6),.707+.113*z+.003*C),w);const B=(.351+.042*C+.019*k(4.13*f))*w+.753*z,E=zr(1.161+.421*u-.496*g,-.247+.084*u,-.58*(1-u)-.413*g),O=zr(1.349+.146*b+.353*w+.782*z,.173+.298*w+.217*z,B);Sr(o,"L",A,E,p*(1-v)),Sr(s,"R",L,O,b),o.mat.uniforms.uGrasp.value.y=R(o.mat.uniforms.uGrasp.value.y,.79-.668*j(.973,1.531,f),p),s.mat.uniforms.uGrasp.value.x=R(s.mat.uniforms.uGrasp.value.x,.034+(.129+.023*C)*w+.735*z,b);const I=j(.866,1.146,f)*j(2.316,1.77,f);if(s.mat.uniforms.uPresent.value.x=I*.589+.13*w*(1-z),o.mat.uniforms.uPresent.value.y=I*.789,i===4){const $=j(.221,1.877,h),H=L.clone().add(d(-.013+.057*(1-z),-.05+.023*z,-.066-.137*(1-z)).sub(o.pos)),W=zr(1.864+.388*z,-.855-.579*z,.385+.954*z);Sr(s,"L",H,W,$),s.mat.uniforms.uGrasp.value.y=R(.21,.38,$),s.mat.uniforms.uBlink.value=Math.max(s.mat.uniforms.uBlink.value,j(1.18,1.52,h)*j(2.137,1.765,h)*.881)}s.finishPose(t),o.finishPose(t);const Q=this.piece;Q.visible=p>.228,o.socket("handL",this.donor.copy(r2)),s.socket("handR",this.receiver.copy(c2)),Q.position.copy(this.donor).lerp(this.receiver,m),o.b.handL.getWorldQuaternion(this.spin).multiply(ul),s.b.handR.getWorldQuaternion(this.turned).multiply(ul).multiply(N(0,P)),Q.quaternion.copy(this.spin).slerp(this.turned,m),i===3&&h>=1.53&&h-t<1.53&&e.events.cue("take",Q.position,.47),this.camera(e,d,h,ml(o),ml(s),Q.position)}camera(e,t,s,o,i,a){const r=e.line,c=j(0,4.61,s);if(r===0){const l=t(-1.696+.41*c,1.614-.08*c,1.79-.13*c),h=o.clone().lerp(i,.218-.106*c).addScaledVector(ri,-.142);Ke(e,l,h,1.157-.235*c,o,.89)}else if(r===1){const l=t(-.738+.124*c,1.72-.128*c,-.288+.141*c),h=i.clone().lerp(o,.137).addScaledVector(ri,-.101);Ke(e,l,h,.747-.086*c,i,1.084)}else if(r===2||r===3&&s<.679||r===3&&s>4.773){const l=r===2?c:r===3&&s>4.773?1-j(4.78,9.4,s):1,h=t(-.712+.103*l,1.576+.012*l,1.372-.164*l),d=r===3&&s<.679?j(0,.723,s):0,p=o.clone().lerp(i,.066).addScaledVector(ri,-.081-.157*d);Ke(e,h,p,.793-.078*l+.211*d,o,.972)}else if(r===3){const l=j(1.763,3.464,s),h=t(-.656+.341*l,1.548+.305*l,.719+.368*l),d=a.clone().addScaledVector(ri,-.043+.033*l);Ke(e,h,d,.462-.198*l,a,1.071,.017*k(P*l))}else{const l=t(-.74+.182*c,1.425+.19*c,-.227+.118*c),h=i.clone().lerp(a,.291-.116*c);h.addScaledVector(ri,-.047),Ke(e,l,h,.782-.132*c,i,.921)}}}const S4=y(),M4=y(0,1,0),j4=y(0,0,-1),vs=y(),Aa=y(),bl=y(),Mr=y(),jr=new Ve,gl=new Ve,q4=new Yt,qr=n=>n.socket("head",y(0,.055,-.099)),I0=(n,e,t)=>y(n,e,t).add(o0);class T4{origin=y();yaw=0;stamp=-1;mouth=0;clock=0;text=new yn;memory=!1;loose=!1;beats=0;active=!1;start(e){const{actor:t,talking:s}=e;this.memory=s?.who==="memory",this.active=this.memory||s?.who==="father"&&e.s.chapter===2,this.active&&(this.origin.copy(t.pos),this.yaw=t.yaw,this.stamp=-1,this.loose=!1,this.beats=0,t.tilt=t.look=0,t.movement.reset(),t.action("idle",0),t.pose(0),this.memory&&(e.people.billet.visible=!1))}end(e){if(!this.active)return;const{actor:t,people:s}=e,o=s.get("father");if(this.active=!1,t.pos.copy(this.origin),t.yaw=this.yaw,t.look=t.tilt=0,this.loose){const i=t.b;i.scabbard.add(i.weapon),i.weapon.position.set(0,.144,0),i.weapon.scale.setScalar(1),i.weapon.quaternion.identity(),this.loose=!1}s.billet.visible=!0,t.mat.uniforms.uWeld.value.w=0,t.movement.reset(),t.pose(0),o.workWeight=0,o.tilt=o.look=0,o.action("idle",0),o.pose(0)}frame(e,t){const[s,o,i]=e.talking.lines[e.line];this.stamp!==e.line&&(this.stamp=e.line,this.clock=this.mouth=0,this.text.begin(o,i)),this.clock+=t,this.text.sample(this.clock),this.mouth=ne(this.mouth,this.text.jaw,34,t),this.memory?this.embers(e,t):this.repair(e,t,s==="林洛")}emote(e,t){Vo(e,t,this.text,this.clock,this.mouth,e.tilt)}embers(e,t){const{actor:s,line:o}=e,i=s.b,a=this.clock,r=j(0,4.5,a),c=o===0?j(.29,2.454,a):1,l=o===0?0:o===1?j(.04,1.96,a):1,h=o===2?j(.224,2.81,a):0,d=.014*k(a*2.75),p=j(1.3,2.17,a);s.pos.set(10.309,e.world.land.support(10.309,-6.121),-6.121),s.yaw=.653,s.look=-.027+.07*c,s.tilt=-.107-.241*c,s.action("idle",0),s.pose(t,!0),this.emote(s,!0),i.body.rotation.x-=.138*c+.066*l+.051*h,i.body.rotation.y+=.096*c,i.neck.rotation.x-=.051*h,i.head.rotation.z+=.048*h,i.head.rotation.x+=.04*l-.094*h+d,s.mat.uniforms.uFace.value.x-=.213*h,s.mat.uniforms.uBlink.value=V(s.mat.uniforms.uBlink.value,h*.686);const f=k(P*l),u=l*.029+.01*h,b=Zs.clone().add(y(-.031+u,.004+.104*f+.002*d,.026-u*.846));js(s,"R",b,N(.507+.362*f,-.163-.054*l,-.127-.151*l),l,.17),s.mat.uniforms.uGrasp.value.x=.19+.576*j(.654,1,l)-.127*h,s.finishPose(t);const m=qr(s);if(o===0){const g=I0(-2.971+.38*r,1.269-.145*r,2.937-.642*r),v=m.clone().lerp(o0,.386);Ke(e,g,v.clone().add(y(.065,-.117,0)),2.473-.345*r,v,.49),a>=.813&&a-t<.813&&e.events.cue("forge",o0,.298)}else if(o===1){const g=Zs.clone().add(y(.802-.122*r,.356+.051*r,.888-.267*r)),v=Zs.clone().add(y(-.062+.078*l,.033+.068*f,.016));Ke(e,g,v.clone().add(y(-.083*(1-l),-.018+.034*l,0)),.59-.146*p,v,1.05),a>=1.724&&a-t<1.724&&e.events.cue("take",Zs,.29)}else{const g=m.clone().add(y(.557+.194*r,.067-.301*r,-1.517+.246*r)),v=m.clone().add(y(.153,-.062+.012*h,-.029));Ke(e,g,v,.812-.171*r,m,1.02)}}placeBlade(e,t,s,o=0){const i=e.actor,a=i.b;this.loose||(i.model.add(a.weapon),e.people.billet.visible=!1,this.loose=!0),Aa.copy(s).normalize().negate(),Mr.crossVectors(Aa,M4).normalize(),bl.crossVectors(Mr,Aa),gl.setFromRotationMatrix(q4.makeBasis(Mr,Aa,bl)),a.weapon.position.copy(i.model.worldToLocal(S4.copy(t))),a.weapon.quaternion.copy(i.model.quaternion).invert().multiply(gl),a.weapon.scale.setScalar(1),i.carry.tassel(i,0),i.mat.uniforms.uSteel.value=0,i.mat.uniforms.uWeld.value.set(o0.x,o0.y,o0.z,o)}repair(e,t,s){const{actor:o,line:i}=e,a=this.clock,r=e.people.get("father"),c=j(0,3.84,a),l=i===3?j(.136,.793,a):0,h=i===2||i===3,d=i===4,p=i===1?j(1.688,3.287,a):0,f=i===1?j(.44,1.638,a):i>=2?1:0;r.model.visible=!0;const u=d?10.131:9.977,b=d?-6.066:-6.415;o.pos.set(u,e.world.land.support(u,b),b),o.yaw=d?1.39:1.689,o.look=d?-.38:-.193+.962*l,o.tilt=.042-.305*f+.337*l,o.action("idle",0),o.pose(t,!0),this.emote(o,s),o.b.body.rotation.y+=.473*l,o.b.body.rotation.x-=.054*f-.12*l,o.b.foreL.rotation.x+=.519*l;const m=D((a-.194)/1.389,0,1.956);let g=i===2?R(m%1,.482,j(1.553,1.933,m)):i===3?.482:0;const v=i===2&&this.beats<2&&m>=this.beats+Mo;if(v&&(g=Mo),r.workWeight=h?1:p,r.yaw=h?.205:d?-.416:R(-1.199,.205,p),r.look=d?.638:h?.076+.294*l:.137-.143*p,r.tilt=h?.251*l:-.042,r.action("work",g),r.pose(t),this.emote(r,!s),r.b.neck.rotation.x+=.153*l,r.workWeight>0&&fh(r),v&&(this.beats++,e.events.cue("forge",o0.clone(),1,r)),h){vs.copy(o0).addScaledVector(Xa,.558),vs.y-=.009;const x=i===2?1-.165*j(.861,1.47,a)-.835*j(2.248,3.953,a):0;this.placeBlade(e,vs,Xa.clone().negate(),x)}else d&&this.receipt(e,r,a);r.finishPose(t),o.finishPose(t);const w=qr(o),z=qr(r);if(i===0){const x=I0(-.032+.134*c,.58+.107*c,-.915-.133*c);Ke(e,x,w.clone().add(y(.229,-.154,.023)),1.082-.11*c,w,.923)}else if(i===1){const x=I0(-1.713+.487*c,.65-.097*c,-.47+.018*c);Ke(e,x,z.clone().add(y(-.091,-.133,-.107)),.967+.109*c,z,.941)}else if(i===2&&a<3.283){const x=j(0,3.317,a),M=I0(-.037,.045-.038*x,.012),S=I0(.448+.131*x,.509+.212*x,-.951+.357*x);Ke(e,S,M,.638-.261*x,o0,.917)}else if(i===2){const x=I0(-1.398,.799-.117*c,-.587);Ke(e,x,z.clone().add(y(0,-.091,-.133)),.771,z,1.06)}else if(i===3){const x=I0(-.353,.74+.128*l,-.75+.11*l);Ke(e,x,w.clone().add(y(.135,-.088,.057-.212*l)),.777-.01*c,w,.92)}else if(a<1.946){const x=o.socket("weapon"),M=I0(-.502,.286+.352*c,-.454+.106*c);Ke(e,M,x.clone().add(y(.16,-.014,.026)),.682+.117*c,x,1.06)}else{const x=I0(-2.122+.396*c,.773-.148*c,-.217);Ke(e,x,z.clone().add(y(-.064,-.097,-.137)),.881,z,.873)}}receipt(e,t,s){const o=e.actor,i=j(.186,1.239,s),a=j(1.297,2.218,s),r=j(1.764,3.134,s),c=.041*k(P*i);vs.set(10.369-.097*r,13.189+.026*i+.037*r+c,-6.354-.068*r);const l=y(.948,.174+.206*r,-.227-.344*r).normalize();this.placeBlade(e,vs,l);const h=vs.clone().addScaledVector(l,.441);h.y-=.03+.176*a,js(t,"L",h,N(.032,1.427,1.518),1-a,.374),t.mat.uniforms.uGrasp.value.y=.057+.11*a;const d=l.clone().applyQuaternion(jr.copy(o.model.quaternion).invert());jr.setFromUnitVectors(j4,d).multiply(N(0,0,-1.471-.126*r)),js(o,"R",vs,jr,i,1.997),o.mat.uniforms.uGrasp.value.x=.13+.87*j(.881,1.28,s),this.beats<3&&i>=1&&(this.beats=3,e.events.cue("draw",vs.clone(),.45,o))}}const l2=7.26,ci=3.53,vl=4.229,F4=y(0,0,-1),A4=y(),Tr=y(),P4=y(),L4=new Ve,C4=N(P/2),vo=(n,e,t,s)=>j(e,t,n)*j(s,t,n);class R4{center=y();text=new yn;hammer=new x4;mouth=0;last=-1;clock=0;frameFocus=y();place=(e,t,s)=>y(e,t,s).add(this.center);start(e){const{actor:t}=e;this.center.set(1.24,e.world.c.support(1.24,-104.27),-104.27),this.last=-1,this.clock=this.mouth=0,this.hammer.restore(e),t.armed=!1,t.look=t.tilt=0,t.pose(0);const s=e.battle.all.find(i=>i.boss).a;s.armed=!0,s.hit=0,s.speed=s.guard=0,s.opacity=1,s.look=s.tilt=0,s.action("idle",0),s.pose(0);const o=e.people.get("father");o.workWeight=0,o.hit=0,o.tilt=o.look=0,o.speed=0,o.action("idle",0),o.pose(0)}finish(e){const t=e.people.get("father"),s=e.battle.all.find(a=>a.boss).a;this.hammer.restore(e),s.model.visible=!1,s.opacity=1,s.hit=0,s.steel=0;const o=$e.father;t.pos.set(o.x,e.world.land.support(o.x,o.z),o.z),t.model.visible=!1,t.yaw=o.yaw,t.action("idle",0),t.hit=0,t.opacity=1,t.speed=0,t.pose(0);const i=e.actor;i.tilt=i.look=0,i.action("idle",0),i.movement.reset(),i.pose(0),e.r.displayPass.uniforms.lens.value.set(0,0),this.last=-1}shadow(e,t,s,o){const i=e.battle.all.find(g=>g.boss).a,a=i.b;if(i.model.visible=s<4.93,!i.model.visible)return;const r=j(.01,.71,s),c=j(2.29,ci,s),l=j(1.39,2.77,s),h=j(2.931,ci,s)*j(4.59,3.821,s),d=j(2.397,3.48,s),p=vo(s,2.33,3.58,4.63);i.pos.copy(this.place(.344-.081*c,-.013,-2.65+d*.82)),i.yaw=P+.051,i.opacity=(.69+.31*r)*j(4.914,3.826,s),i.steel=.132,i.armed=!0,i.action("lunge",.093+.317*h),i.pose(t),a.body.rotation.set(-.137-.16*p,.153-.413*h,-.053-.056*p),a.hip.position.y=.847+.079*r-.061*c,a.neck.rotation.set(-.142+.198*r,.046,0),a.head.rotation.set(-.164+.256*r+.086*p,.034-.069*l,.117-.111*l),a.upperL.rotation.set(-.19-.465*h,-.344,-.365-.7*h),a.foreL.rotation.set(.32+.324*l,.061,-.209);const f=i.model.worldToLocal(A4.copy(o)),u=P4.set(.473-.084*l,1.148+.264*l,-.156+.038*l);Tr.subVectors(f,u).normalize();const b=h*(f.distanceTo(u)-1.11);u.addScaledVector(Tr,b);const m=L4.setFromUnitVectors(F4,Tr);js(i,"R",i.model.localToWorld(u),m,1,.92),a.weapon.quaternion.copy(C4),a.weapon.position.copy(Rt),i.mat.uniforms.uGrasp.value.set(1,.531),i.mat.uniforms.uFace.value.set(-.398,0,-.476,.161),i.mat.uniforms.uFocus.value.set(-.001,-.001-.005*p),i.mat.uniforms.uBlink.value*=.23,s>=2.619&&s-t<2.619&&e.events.cue("strong",i.pos,.89,i),s>=ci&&s-t<ci&&(e.events.cue("impact",o,.976),e.events.cue("clash",o,.802)),s>=4.212&&s-t<4.212&&e.events.cue("fall",i.socket("body",y(0,.307,.04)),.83)}actors(e,t,s){const o=e.actor,i=e.people.get("father");e.people.get("guide").model.visible=!1;const a=j(1.571,3.416,s),r=j(2.49,3.482,s),c=vo(s,ci,3.799,4.86),l=j(3.527,4.416,s),h=j(1.441,1.994,s)*j(3.471,3.059,s),d=vo(s,1.137,2.29,3.928),p=j(4.51,6.478,s),f=j(4.741,6.598,s),u=j(6.221,7.26,s),b=j(3.74,4.524,s),m=this.place;i.model.visible=!0,i.opacity=1,i.workWeight=0;const g=R(-4.965,0,a);i.pos.copy(m(g+.073*l,0,R(-.172,0,a)+.071*l-.012*u)),i.yaw=P/2+r*1.213+.122*l,i.speed=h*3.971,i.drive=1,i.side=0,i.tilt=0,i.look=0,i.action("idle",0),i.pose(t,!0);const v=i.b.body;pl(i,p,u),v.rotation.x-=.097*h+.104*r-.134*c+.053*p,v.rotation.y+=-.159*r+.157*p,v.rotation.z+=.106*c-.068*p,i.b.neck.rotation.x+=.067*r-.04*c,i.b.head.rotation.x+=.048*r-.044*p-.199*c+.183*u,i.b.head.rotation.z+=.068*c+.076*p,i.b.upperL.rotation.x+=.58*r,i.b.foreL.rotation.x+=.379*r,i.b.upperR.rotation.z+=.246*r,i.b.foreR.rotation.x+=.054*r,i.mat.uniforms.uGrasp.value.set(R(.971,.19,j(4.08,4.306,s)),.143),i.mat.uniforms.uFace.value.set(-.31*h-.6*c,.42*c,.283*r-.52*p,.12*u),i.mat.uniforms.uSpeak.value=.449*c+.124*l,i.mat.uniforms.uBlink.value=V(i.mat.uniforms.uBlink.value,.922*c),o.pos.copy(m(.368+.092*d-.047*b,0,1.12-.278*r-.271*b-.067*p)),o.yaw=-.159-.292*r-.073*p,o.tilt=0,o.look=0,o.action("idle",0),o.pose(t,!0),pl(o,f,u),o.b.body.rotation.x+=.065*d+.098*c-.136*b-.075*p,o.b.body.rotation.y-=.137*d,o.b.head.rotation.x+=.03*d-.067*l-.037*p,o.b.head.rotation.y+=.085*r-.075*p,o.b.foreL.rotation.x+=.263*d+.233*c,o.b.upperR.rotation.z+=.124*d,o.mat.uniforms.uFace.value.set(-.477*l,.131*c,.82*d+.624*l,-.14*b),o.mat.uniforms.uSpeak.value=.125*d+.323*l+.177*c,o.mat.uniforms.uBlink.value=V(o.mat.uniforms.uBlink.value,.53*c);const w=j(3.222,3.802,s);this.contact(o,i,w,b,j(3.826,4.703,s)),i.finishPose(t),o.finishPose(t),s>=vl&&this.hammer.fall(e,s-vl),this.shadow(e,t,s,i.socket("body",y(.005,.154,.116))),s>=5.88&&s-t<5.88&&e.events.cue("land",i.pos,.478);for(const z of[1.98,2.313,2.633,2.93,3.238])s>=z&&s-t<z&&e.events.cue("step",i.pos,.865)}contact(e,t,s,o,i,a=0){js(t,"L",e.socket("body",y(.14-.061*a,.251-.257*a,-.116-.033*a)),N(1.58-.407*a,-.451,.289),s,.186),js(e,"R",t.socket("upperL",y(.081,-.156,-.017)),N(1.79,.166,-.018),i,.214),js(e,"L",t.socket("upperR",y(.068,-.112,-.104)),N(1.283,.418,.544),o,.139),e.mat.uniforms.uGrasp.value.set(.21+.131*i,.21+.091*o),t.mat.uniforms.uGrasp.value.y=.116+s*.193*(1-a)}frame(e,t){const{actor:s,sceneTime:o}=e,i=e.people.get("father"),a=e.battle.all.find(f=>f.boss).a;this.actors(e,t,o);const r=this.place,c=vo(o,3.524,3.581,3.856)*e.prefs.shake,l=vo(o,1.616,1.739,1.827),h=a.socket("head",y(0,.05,-.089)),d=s.socket("head",y(0,.043,-.094)),p=document.getElementById("shadow-line");if(p&&(p.style.opacity=String(j(.155,.487,o)*j(2.797,2.39,o))),o<1.724){const f=j(0,1.88,o),u=r(1.38-.271*f,1.69+.025*f,-1.03-.131*f),b=h.clone().add(y(.102,-.093,.02));Ke(e,u,b,.804-.262*f,h,1.1,-.016)}else if(o<2.57){s.mat.uniforms.uBlink.value=V(s.mat.uniforms.uBlink.value,l*.85);const f=r(1.31+.046*o,1.619,-.466);Ke(e,f,d.clone().add(y(-.015,-.047,-.118)),.564,d,1.06)}else if(o<3.138){const f=j(2.52,3.26,o);Ke(e,r(3.721-.401*f,1.241+.082*f,2.11-.51*f),r(-.537+.397*f,1.043,-.204),2.531-.308*f,i.socket("body"),.48,.013*f)}else if(o<4.412){const f=j(3.221,4.53,o),u=i.socket("body",y(0,.183,.087)),b=r(2.176-.241*f,1.287+.241*f,-.791+.358*f),m=u.clone().add(y(0,.076+.062*f+.021*c*T(87*o),.068*f-.154));Ke(e,b,m,1.229+.018*f,u,.917,.018+.015*c*k(o*92))}else if(o<5.339){const f=this.hammer.head,u=j(4.325,5.439,o);Ke(e,r(-1.756+.054*u,.326,.764-.097*u),f.clone().add(y(.077,.078-.031*u,-.067)),.74-.157*u,f,1.197)}else{const f=j(5.231,7.53,o),u=this.frameFocus.lerpVectors(i.socket("head"),d,.5),b=r(-2.09+.36*f,1.327-.353*f,1.353-.216*f);Ke(e,b,u.clone().add(y(.024,-.21+.068*f,0)),1.395-.366*f,u,.827)}}lines(e,t){const{actor:s,line:o}=e,[i,a,r]=e.talking.lines[o],c=e.people.get("father");o!==this.last&&(this.clock=0,this.mouth=0,this.last=o,this.text.begin(a,r));const l=this.clock+=t,h=i==="林洛";this.text.sample(l),this.mouth=ne(this.mouth,this.text.jaw,34,t);const d=o===2?j(this.text.duration-.32,this.text.duration+.74,l):0;this.actors(e,t,l2+1),Vo(c,!h,this.text,l,this.mouth,.083),Vo(s,h,this.text,l,this.mouth,-.083);const p=vo(l,0,.308,.794),f=k(l*3.42)*.031;s.b.head.rotation.x-=.042+.167*d,s.b.neck.rotation.x-=.085*d,s.b.head.rotation.y+=.024*d,s.mat.uniforms.uFace.value.x-=.234,c.b.head.rotation.x+=.074+.086*p-.526*d+f,c.b.head.rotation.z+=.064+.112*d,c.mat.uniforms.uBlink.value=V(c.mat.uniforms.uBlink.value,.21+.79*d),this.contact(s,c,1,1,1,j(.12,1,d)),s.finishPose(t,!0),c.finishPose(t,!0);const u=j(0,3,l),b=this.place;if(h){const m=s.socket("head",y(0,.048,-.108)),g=m.clone().add(y(-.052,-.036,-.112));Ke(e,b(-1.266+.136*u,1.332,-.526),g,.753-.066*u,m,.937)}else{const m=c.socket("head",y(0,.044,-.108)),g=o===1?b(-.856+.097*u,1.243-.104*u,1.436):b(-.712+.15*u,1.161,1.218-.177*u),v=m.clone().add(y(.069,-.046-.047*d,.071-.023*u));Ke(e,g,v,o===1?.753:.614-.036*u,m,1.17,-.027*d)}}}const yl=n=>(n+24)%24,D4=(n,e)=>U(We(n-e));class E4{constructor(e){this.r=e;const t=this.world=new Xd(e),s=this.actor=new Vi(e,e.root,"hero","林洛"),o=this.input=new Tf(e.gl.domElement),i=this.camera=new Gh(e,s,t.land),a=this.events;this.ride=new h4(e),this.people=new Ef(e,t,a),this.markers=new Nf(e,t),this.battle=new Zf(e,e.root,s,t.land,o,i,this.s,this.prefs,a),this.hud=new ou(e,o,this.battle,this.prefs,a),this.fx=new Su(this),this.ui=new s4(this),this.audio=new Fu(this),a.onSignal=r=>{this.fx.signal(r),this.audio.signal(r)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=r=>this.key(r),a.onDeath=()=>this.lost(),a.onBoss=()=>{dt(this.s.flags,"atGate"),this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},a.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;dialogue=new b4;farewell=new R4;hearth=new T4;witness=new z4;ride;world;actor;camera;input;events=new Qf;people;markers;s=Ha();saved=Af();prefs=Pf();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=$e.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return l3(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*Rr),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,Yh(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=$e[e]||$e.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;Ih(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="talk"&&e!=="talk"&&(this.hearth.end(this),this.witness.end(this),this.dialogue.end(this)),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){(this.mode==="intro"||this.talking?.who==="ashes")&&this.farewell.finish(this),this.hearth.end(this),this.witness.end(this),this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+ts.length)%ts.length,s=ts[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=Ha();o.seen=Ye.map(i=>i.id),o.cleared=L1.map(i=>i.id),o.opened=b0.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):Ha();if(this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&t.chapter===4&&be(t,"atGate")){this.bossScene();return}e&&this.events.tip("重返 · "+(this.zone==="under"?"地下暗河":eo(this.position.x,this.position.z).name))}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,a=this.battle;let r=e.x,c=e.z;(!o.limit(r,c)||o.blocked(r,c,o.support(r,c)+.16,.241,1.46))&&(r=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=a.c=o,a.zone=e.zone,i.floor=o.sole,i.yaw=t,i.pos.set(r,o.support(r,c),c),i.stepLift=[0,0],this.s.loc={x:r,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&je(i.pos,this.s.pin)<3.55&&(this.s.pin=null),a.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode!=="travel"){if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(){this.sceneTime>.388&&this.transitioning&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),this.sceneTime>=1.11&&(this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=$e[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=Tt(e),e.mp=i0(e),e.doses=gi(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||be(e,t)),this.battle.energy=is(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=yl(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=Li(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=Tt(e),e.mp=i0(e),this.battle.energy=is(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=Nh(t,e);if(!(e==="river"&&!be(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=Ai(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!be(this.s,"riverSword")||(this.s.weapon=e,this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(dt(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=Lt.find(i=>i.token===e.id);e.id==="valleyBox"?(dt(t.flags,"cup"),t.doses=gi(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;dt(t.flags,e.id);const s=on(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&je(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(dt(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=iu(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.hearth.start(this),this.witness.start(this),this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;this.hearth.end(this),this.witness.end(this);const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=on(s)>=3?2:1,s.target="main",s.pin=null,dt(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=Z(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!be(s,"salve")&&s.herbs>=3?(s.herbs-=3,dt(s.flags,"salve"),s.xp+=57,s.doses=gi(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(dt(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&be(s,"answer")&&!be(s,"letterDone")?(dt(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(dt(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(dt(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(dt(s.flags,"record"),be(s,"riverSword")||(s.target="spring")),t==="memory"&&!be(s,"ember")&&(dt(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&(this.farewell.finish(this),s.flags=s.flags.filter(i=>i!=="atGate"),this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0)),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate($e.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&je(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let a,r=1/0;for(const c of b0){if(c.zone!==this.zone||!Gi(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||i&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=je(s,c);if(l>c.range||U(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=D4(Ee(c.x-s.x,s.z-c.z),this.camera.heading);let d=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(d-=.84),c.kind==="forge"&&e.chapter>=4&&(d-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(d-=.73),c.kind==="ember"&&be(e,"ember")&&(d+=1.42),d>=r)continue;let p=c.name;c.kind==="person"&&(p="交谈 · "+c.name),c.kind==="circle"&&(p=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(p="修炼 · 灵泉之眼"),c.kind==="chest"&&(p="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(p="采集 · "+c.name),c.kind==="well"&&(p="沿古井下到暗河"),c.kind==="seal"&&(p="净化 · "+c.name),c.kind==="forge"&&(p="淬炼兵器"),c.kind==="ember"&&(p="拾起旧火钳"),c.kind==="blade"&&(p="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(p="查看 · "+c.name),a={id:c.id,label:p,at:y(c.x,s.y,c.z)},r=d}return a}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=$e[e.id];if(t)switch(t.kind){case"well":this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),dt(this.s.flags,"under"),be(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null,this.events.tip("井底回声","水流最深处，有一线若隐若现的剑光。",!0)});break;case"rope":this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}dt(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=eo(s.x,s.z);if((o.id==="square"||o.id==="well"||je(s,o)<o.r||o.id==="bridge"&&rt(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){dt(t.seen,o.id),t.xp+=12;const a=t.seen.length===Ye.length;a&&(t.xp+=128,t.copper+=100,dt(t.flags,"atlas")),this.events.tip(a?"山川志 · 十三景齐集":"初至 · "+o.name,a?"踏遍石井村　·　修为 +140　·　铜钱 +100":"山川志 "+t.seen.length+" / 13　·　修为 +12",a),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&je(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.farewell.start(this),this.setMode("intro"),this.save(!1)}endScene(){this.battle.all.find(e=>e.boss).a.model.visible=!1,this.camera.reset(-.66,-.09),this.speak("ashes")}renderScene(e){this.farewell.frame(this,e),this.sceneTime>=l2&&this.endScene()}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*k(s*.071));const i=o.pos,a=.741+.037*k(s*.12),r=-1.47*Z(1,t.cam.aspect/1.53),c=k(a),l=T(a),h=3.48+.278*k(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const p=i.x+l*r,f=i.z+c*r;d.position.set(p-c*h,i.y+1.649+.053*k(s*.31),f+l*h),d.lookAt(p+c*14,i.y+2.22,f-l*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const u of this.markers.entries)u.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:a}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),je(s.pos,ts[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const r of["realm","arts","gear","settings"])if(t.hit(r)){this.openTab(r);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const r=nn(i);r&&!o.threatened&&(a.yaw=Ee(r.x-s.pos.x,s.pos.z-r.z),a.pitch=-.057),r||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(a.look(t,!!o.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(s.movement.repose.observe(this,e),o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=yl(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?Z(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=D(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);i==="talk"&&this.talking?.who==="ashes"?this.farewell.lines(this,t):i==="talk"&&this.witness.active?this.witness.frame(this,t):i==="talk"&&this.hearth.active?this.hearth.frame(this,t):i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const a=s.shelter,r=s.cam.position;a.begin(),a.feet(this.actor,r);for(const c of this.battle.all)(c.active||c.boss&&this.mode==="intro")&&a.feet(c.a,r);if(this.zone==="surface")for(const c of this.people.all)a.feet(c.a,r);s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),a=Ra[e]||$e[e]||an[e],r=t??(i?0:a.x),c=s??(i?Number(e.slice(4)||5.6):a.z),l=i?"under":Ra[e]?"surface":$e[e]?.zone||an[e]?.zone||"surface",h=o??(Ra[e]?.look??0)*P/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:r,z:c,zone:l},h)}}const xl=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],B4=n=>new Promise((e,t)=>{new zl().load(Bi("media/"+n+".webp"),s=>{s.colorSpace=n.endsWith(".nor")?Ar:h1,s.wrapS=s.wrapT=Ei,s.anisotropy=n.includes("leaf")||n==="flower"||n==="grove"?2:4,n==="sky"&&(s.wrapT=Fr),n==="canopy"&&(s.wrapS=s.wrapT=Fr,s.colorSpace=Ar,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+n)))});async function V4(n){const e=[...xl,...xl.map(a=>a+".nor"),"leaf","grove","flower","sky","faces","wanderers","brocade","dermis","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const a=o.shift();s[a]=await B4(a),n(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const Pa=n=>{const e=new xi(n,n,wi);return e.format=L2,e.compareFunction=ql,e.magFilter=e.minFilter=Go,new J0(n,n,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1})},wl=n=>new hn(-n,n,n,-n,.1,670),te=n=>({value:n});class G4{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new jl({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const a=this.gl.extensions.has("EXT_color_buffer_float"),r=this.gl.getContext(),c=p=>r.getInternalformatParameter(r.RENDERBUFFER,p,r.SAMPLES),l=c(a?r.RGBA16F:r.RGBA8),h=c(r.DEPTH_COMPONENT24);this.coverage=[2,4].filter(p=>l?.includes(p)&&h?.includes(p));const d={type:a?A2:U1,generateMipmaps:!1};this.sceneTarget=new J0(4,4,{...d,depthTexture:new xi(4,4,wi)}),this.waterTarget=new J0(4,4,{...d,depthTexture:new xi(4,4,wi)}),this.resolvePass=new Me({uniforms:{src:te(this.sceneTarget.texture),depth:te(this.sceneTarget.depthTexture)},vertexShader:Io,depthTest:!0,depthWrite:!0,depthFunc:P2,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new J0(4,4,{...d,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new j3(this.root,i,d.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,uSkyField:te(o),uProbeStrength:te(o?1:0),uScene:te(this.sceneTarget.texture),uSceneDepth:te(this.sceneTarget.depthTexture),uVP:te(new Yt),uClip:te(new wt(this.cam.near,this.cam.far)),uScreen:te(new wt(1,1)),uWakes:te(Array.from({length:7},()=>new B0(0,0,-30,0))),uTime:te(0),uDay:te(1),uRain:te(0),uSun:te(1),uCave:te(0),uQuality:te(2),uLight:te(y(-.63,.79,.35).normalize()),uSky:te(y(.062,.28,.66)),uHorizon:te(y(.73,.86,1)),uLampGrid:te(null),uEvening:te(0),uClouds:te(t.sky),uDirect:te(y(1.6,1.44,1.15)),uAmbient:te(y(.45,.49,.55)),uPlayer:te(y()),uFlame:te(y(12.2,13.5,-10.8)),uAura:te(y()),uLantern:te(y()),uFlash:te(0),uMagic:te(y()),uFarMap:te(this.far.depthTexture),uCloseMap:te(this.close.depthTexture),uFarProj:te(new Yt),uCloseProj:te(new Yt),uTexel:te(new wt),tLeaf:te(t.leaf),tGrove:te(t.grove),tFlower:te(t.flower)},this.hungDepth=new Me({defines:{HUNG:1},uniforms:this.uniforms,side:ct,colorWrite:!1,vertexShader:ko,fragmentShader:this.solidDepth.fragmentShader}),this.plantDepth=n3(this),this.leafDepth=new Me({uniforms:this.uniforms,vertexColors:!0,side:ct,colorWrite:!1,vertexShader:N1,fragmentShader:Fl+"void main(){if(readLeaf().a<.43)discard;gl_FragColor=vec4(1.);}"}),this.bloomPass=new Me({uniforms:{inputTex:te(null),axis:te(new wt),threshold:te(.8)},depthTest:!1,depthWrite:!1,vertexShader:Io,fragmentShader:Q2}),this.airPass=new Me({uniforms:{...this.uniforms,eye:te(y()),worldRay:te(new Yt),depthTex:te(this.sceneTarget.depthTexture)},vertexShader:Io,fragmentShader:Y2,depthTest:!1,depthWrite:!1}),this.contactPass=new Me({uniforms:{depthTex:te(this.sceneTarget.depthTexture),pixel:te(new wt),span:te(new wt),clipRange:this.uniforms.uClip,sun:this.uniforms.uSun,quality:te(2),lightView:te(y())},vertexShader:Io,fragmentShader:G2,depthTest:!1,depthWrite:!1}),this.displayPass=new Me({uniforms:{contactTex:te(this.contactMask.texture),lens:te(new wt),airTex:te(this.airTarget.texture),airCell:te(new wt),airEnabled:te(1),inputTex:te(this.sceneTarget.texture),depthTex:te(this.sceneTarget.depthTexture),bloomTex:te(this.bloomB.texture),pixel:te(new wt),clipRange:te(new wt(this.cam.near,this.cam.far)),sunUV:te(y()),intensity:te(1),bloomAmount:te(.11),vignette:te(1),damage:te(0),quality:te(2),exposure:te(.96),cave:te(0)},vertexShader:Io,fragmentShader:I2,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new D2;root=new ui;water=new ui;effects=new ui;resolvePass;waterTarget;cam=new p1(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new Me({colorWrite:!1,side:ct,vertexShader:ko,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});hungDepth;plantDepth;leafDepth=new Me;closeCam=wl(29);farCam=wl(224);far=Pa(4096);close=Pa(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;coverage;sceneTarget;airTarget;airPass;contactMask=new J0(4,4,{type:U1,depthBuffer:!1,minFilter:Pr,magFilter:Pr,generateMipmaps:!1});contactPass;bloomA;bloomB;blitCamera=new hn(-1,1,1,-1,0,1);quad=new Kt(new rs(2,2),new Me);bloomPass;displayPass;figures=[];stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e];if(t!==this.far.width||s!==this.close.width){this.far.dispose(),this.close.dispose(),this.far=Pa(t),this.close=Pa(s),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const o=this.gl.getRenderTarget();for(const i of[this.far,this.close])this.gl.setRenderTarget(i),this.gl.clear();this.gl.setRenderTarget(o)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),a=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(a,r,!1);const c=[0,0,88,224][this.quality]*1048576,h=(this.quality===3?[4,2]:[2,4]).find(f=>this.coverage.includes(f)&&a*r*12*f<=c)??0;this.sceneTarget.samples!==h&&(this.sceneTarget.dispose(),this.sceneTarget.samples=h),this.sceneTarget.setSize(a,r),this.waterTarget.setSize(a,r),this.uniforms.uScreen.value.set(a,r);const d=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(a/d)),Math.max(1,Math.floor(r/d)));const p=this.quality>2?3:d;this.airTarget.setSize(Math.max(1,Math.ceil(a/p)),Math.max(1,Math.ceil(r/p))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/a,1/r),this.contactMask.setSize(Math.ceil(a/2),Math.ceil(r/2)),this.contactPass.uniforms.pixel.value.set(1/a,1/r)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:a=1,normal:r=.72,scale:c=1,gray:l=0,tri:h=0,gloss:d=.1,emission:p=0}=t,f={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7,ceramic:8},u=["lamp","vines","awning"].includes(e),b=new Me({name:e,defines:u?{HUNG:1}:{},vertexColors:!0,side:ct,vertexShader:ko,fragmentShader:U2,uniforms:{...this.uniforms,uAge:te(f[e]||0),uBase:te(o?this.maps[o]:null),uDetail:te(o?this.maps[o+".nor"]:null),uTint:te(new r0(i).multiplyScalar(a)),uNormalAmp:te(r),uTiling:te(o?c:0),uGray:te(l),uTri:te(h),uGloss:te(d),uEmission:te(p)}});return this.mats.set(e,b),b}leaves(){return new Me({name:"Canopy",vertexShader:N1,fragmentShader:N2,side:ct,vertexColors:!0,uniforms:this.uniforms})}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=te(this.maps[s]),e["n"+t]=te(this.maps[s+".nor"])}return new Me({name:"Mountain floor",vertexShader:O2,fragmentShader:W2,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:a,key:r,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:j(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-j(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),o.shade).multiply(a),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),o.shade).multiply(a),s.uAmbient.value.set(.401,.458,.554).multiply(a),s.uDirect.value.set(2.85,2.339,1.84).multiply(r),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,a=this.uniforms.uLight.value;e.position.copy(a).multiplyScalar(310),e.lookAt(0,0,0);const r=2*e.right/t.width,c=s.clone().applyQuaternion(e.quaternion.clone().invert());c.x=Math.round(c.x/r)*r,c.y=Math.round(c.y/r)*r,c.applyQuaternion(e.quaternion),e.position.add(c),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setRenderTarget(t),i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(2),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),e.layers.set(5),this.root.overrideMaterial=this.hungDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,a=this.uniforms;this.frame++,a.uTime.value=e,this.air.sky.visible=a.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const r=i.getWorldDirection(y()),c=1.881/i.projectionMatrix.elements[5];if(!a.uCave.value){if(this.farDirty||this.quality>0)for(const m of this.figures)m(c,!0);if(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,a.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),a.uFarProj.value),this.farDirty=!1,this.lastLight.copy(a.uLight.value)),this.quality>0){const m=i.position.clone().addScaledVector(r,14);this.shadows(this.closeCam,this.close,m,a.uCloseProj.value)}}const l=o.info.render.calls;for(const m of this.figures)m(c,!1);o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),a.uCave.value||this.air.composite(o,i,this.sceneTarget);const h=this.displayPass.uniforms,d=this.bloomPass.uniforms,p=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;p===this.waterTarget&&(o.setRenderTarget(p),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),a.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),h.inputTex.value=p.texture;const f=this.quality>0;if(f){const m=this.contactPass.uniforms,g=i.projectionMatrix.elements;m.span.value.set(2/g[0],2/g[5]),m.lightView.value.copy(a.uLight.value).transformDirection(i.matrixWorldInverse),m.quality.value=this.quality,m.depthTex.value=p.depthTexture,this.quad.material=this.contactPass,o.setRenderTarget(this.contactMask),o.render(this.quad,this.blitCamera)}if(h.airEnabled.value=f&&a.uSun.value>.05?1:0,h.airEnabled.value){const m=this.airPass.uniforms;m.depthTex.value=p.depthTexture,m.eye.value.copy(i.position),m.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}f&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),d.inputTex.value=p.texture,d.axis.value.set(1.55/this.bloomA.width,0),d.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),d.inputTex.value=this.bloomA.texture,d.axis.value.set(0,1.55/this.bloomB.height),d.threshold.value=0,o.render(this.quad,this.blitCamera)),h.bloomAmount.value=f?.094*this.glow:0,h.vignette.value=this.vignette,h.quality.value=this.quality,h.damage.value=s,h.exposure.value=this.atmosphere*R(1.35,.91,a.uDay.value),h.depthTex.value=p.depthTexture;const u=a.uLight.value,b=u.clone().multiplyScalar(300).add(i.position).project(i);h.sunUV.value.set(b.x*.5+.5,b.y*.5+.5,r.dot(u)),h.intensity.value=f?a.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-l,this.stat.faces=o.info.render.triangles}}async function H4(){const n=ce("#load");let e=0,t=0,s=0,o=0;function i(){const m=e*.47+t*.28+s*.12+o*.13;ce("#percent").textContent=Math.round(m*100)+"%",ce("#progress-fill").style.transform="scaleX("+m+")"}const[a,r,c,l]=await Promise.all([V4(m=>{e=m,i()}),o3(m=>{t=m,i()}),B2().then(m=>(s=1,i(),m)),Promise.all([X2(),R2()]).then(([m])=>(o=1,i(),m))]),h=ce("#world"),d=new G4(h,a,r,c,l),p=new E4(d);let f=performance.now(),u=f;const b=m=>{const g=p.prefs.fps;if(g&&m+.66<u){requestAnimationFrame(b);return}u=g?Math.max(m-1e3/g*.85,u)+1e3/g:m;const v=Math.max(1e-4,(m-f)/1e3);f=m,p.frame(v),requestAnimationFrame(b)};h.addEventListener("webglcontextlost",m=>{m.preventDefault(),p.mode==="play"&&p.pause(),n.hidden=!1,n.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),p.frame(.001),n.hidden=!0,requestAnimationFrame(b)}H4().catch(n=>{const e=ce("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',ce("p",e).textContent="请使用支持 WebGL 2 的现代浏览器。"+String(n.message),console.error(n)});
