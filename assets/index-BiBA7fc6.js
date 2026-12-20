import{m as H,c as D,f as Se,V as y,n as Te,s as S,r as ne,a as wt,b as w,d as T,T as U,P,e as C,h as oe,g as J,i as Kt,j as We,k as W,l as on,o as ot,p as w2,q as Ge,t as Vs,u as re,v as O1,w as ds,x as Ae}from"./anatomy-b7ZJe3J4.js";import{O as zn,W as cs,a as Di,R as Ki,U as Ei,b as L0,c as jt,d as v1,e as Al,L as si,C as Gr,S as qe,P as bs,I as $o,f as us,g as Sn,M as Wt,B as w0,V as Xe,h as f0,Q as He,G as os,E as yo,F as N0,T as Pl,i as y1,N as Hr,j as _i,k as P0,l as lt,m as Ut,n as zo,o as I0,D as Mn,p as k2,q as Ll,r as Ur,s as Ot,t as Rl,u as N1,v as x1,w as z2,x as S2,y as M2,z as j2,A as q2,H as T2,J as Fi,K as F2,X as A2,Y as P2,Z as L2,_ as Q1,$ as R2,a0 as C2,a1 as D2,a2 as w1,a3 as E2,a4 as B2,a5 as Cl,a6 as Dl,a7 as V2,a8 as I1,a9 as G2,aa as H2}from"./engine-gbYsJQAG.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const Cn=globalThis.SKYFALL;function Xi(n){const e=Cn?.files?.[n];return e||"./"+n+(Cn?"?v="+Cn.revision:"")}let Wr;function U2(n){if(n.length!==704**2)throw Error("山林轮廓数据不完整");Wr=n}async function W2(){const n=await fetch(Xi("objects/canopy.bin"));if(!n.ok)throw Error("山林轮廓加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip"));U2(new Uint16Array(await new Response(e).arrayBuffer()))}function is(n,e,t=1.7){if(!Wr)return-24;const s=D(Se((n+176-t)*2),0,703),o=D(Se((n+176+t)*2),0,703),i=D(Se((e+208-t)*2),0,703),a=D(Se((e+208+t)*2),0,703);let r=0;for(let c=i;c<=a;c++)for(let l=s;l<=o;l++)r=H(r,Wr[l+c*704]);return r*.1-24}const El=`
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
`,k1=`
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
`,Bo=20;class O2{camera=new zn(-48,48,48,-48,.1,400.1);origin=y();target=new cs(1536,1536,{format:Ki,depthTexture:new Di(1536,1536,Ei)});track=0;prints=Array.from({length:Bo},()=>new L0);marks=Array.from({length:Bo},()=>new jt(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;uniforms={uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{(t.layers.isEnabled(1)||t.layers.isEnabled(5))&&t.layers.enable(4)})}begin(){this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%Bo}clear(){for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:a}=e.cam.position,r=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((p,f)=>{l-p.x<17&&(c=f+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||r.z&&Math.abs(i-r.x)<22&&Math.abs(a-r.y)<22)return;const h=[1024,1536,2048,2048][D(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,r.set(Math.round(i/16)*16,Math.round(a/16)*16,1/96);const d=this.camera;d.position.set(r.x,320,r.y),d.lookAt(r.x,0,r.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const N2=`
uniform vec4 uSteps[${Bo}];
uniform vec2 uHeel[${Bo}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${Bo};i++){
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
`,Y1=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],oa=240,$1=Y1[0].layers+Y1[1].layers;async function Q2(){const n=await fetch(Xi("objects/skylight.bin"));if(!n.ok)throw Error("天光数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==oa*oa*$1*4)throw Error("天光数据不完整");const s=new v1(t,oa,oa,$1);return s.name="石井村 · 天空遮蔽",s.format=Al,s.magFilter=s.minFilter=si,s.wrapS=s.wrapT=s.wrapR=Gr,s.generateMipmaps=!1,s.needsUpdate=!0,s}const I2=`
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
`,Y2=`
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
`,$2=`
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
`,qt=`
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
`,gs=I2+k1+N2+`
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
`,Vo=`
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
`,K2=qt+gs+`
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
`,_2=`
attribute vec4 mask;
varying vec4 vWeights;
`+Vo.replace("vUv=uv;","vUv=uv; vWeights=mask;"),X2=qt+gs+`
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
`,K1=`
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
`,Bl=`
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
`,Z2=qt+gs+Bl+`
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
`,ri=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,J2=`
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
`,e3=`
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
`+$2+`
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
`,t3=`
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
`,s3=qt+`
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
`,o3=qt+El+`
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
`;function i3(n,e,t){const s={value:518},o=new qe({name:"松岭 · 远林",vertexShader:s3,fragmentShader:o3,uniforms:{...n.uniforms,reach:s,uAtlas:{value:n.maps.canopy},skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight}}),i=new bs,a=ne(82457),r=102.4,c=4/7.5,l=[];for(let d=0;d<12;d++)for(let p=0;p<12;p++){const f=(p-5.5)*r,u=(d-5.5)*r;if(Math.max(Math.abs(f),Math.abs(u))<107||Math.hypot(f,u)>695)continue;const g=[],m=[];let b=360,v=-20;for(let z=0;z<2800;z++){const j=p*192+3+Math.floor(a()*186),M=d*192+3+Math.floor(a()*186),q=(j-1152)*c,F=(M-1152)*c;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const R=j+M*2304,L=t[R]/7.5;if(L>151||L<4)continue;const E=(t[R-2]-t[R+2])/16,V=(t[R-4608]-t[R+4608])/16,B=Math.sqrt(E*E+V*V);if(B>1.94)continue;const K=wt(.046*q,.041*F),_=wt(.015*q,.013*F),Y=D(.79+_*.46+.72*K)*S(1.9,.53,B)*S(149,97,L);if(a()>Y)continue;const se=.52*Te(q*.023,F*.037)+.35*a()+.006*L,A=se>.64?1:se>.25?3:se<-.28&&L<60?2:se<.01?4:0,G=(A===1?7.6:A===3?6.6:A===2?4.5:6.1)*(.57+.22*K+.69*a())*S(1.92,.12,B)+1.51,O=D(.31+.28*a()+.31*_+.23*Te(q*.16,F*.13));g.push(q,L-.35-.59*B,F-32,G),m.push(a(),D(.71+.38*E+.12*V,.5,1),3*A+Math.floor(a()*3),O),b=Math.min(b,L),v=Math.max(v,L+G)}if(!m.length)continue;const x=new $o;for(const z of["position","uv"])x.setAttribute(z,i.getAttribute(z));x.setIndex(i.index),x.setAttribute("root",new us(new Float32Array(g),4)),x.setAttribute("variant",new us(new Float32Array(m),4)),x.instanceCount=g.length/4,x.boundingSphere=new Sn(y(f,(v+b)*.5,u-32),Math.hypot(r*.73+9,(v-b)*.5+3));const k=new Wt(x,o);k.name="石井村 · 远林",k.renderOrder=9,e.add(k),l.push(x)}let h=-1;return()=>{if(h!==n.quality){h=n.quality,s.value=h===0?343:h===1?441:572;for(const d of l)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function a3(){const n=await fetch(Xi("objects/highlands.bin"));if(!n.ok)throw Error("群山数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer()),s=2304,o=s*s;if(t.length!==o*2)throw Error("群山数据不完整");const i=new Float32Array(o);for(let a=0;a<o;){let r=0;for(let c=0;c<s;c++,a++){const l=t[a]+(t[a+o]<<8);r=r+(l>>1^-(l&1))&65535,i[a]=r*.05}}return i}const n3=`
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
`,r3=qt+El+`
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
`;function c3(n,e){const t=new qe({name:"雪岭 · 远山",vertexShader:n3,fragmentShader:r3,uniforms:{...n.uniforms,skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight,schist:{value:n.maps.schist},schistN:{value:n.maps["schist.nor"]},scree:{value:n.maps.feldspar},screeN:{value:n.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(d=>{const p=new bs(o,o,d,d);return p.rotateX(-Math.PI/2),p}),a=[],r=n.air.source.image.data,c=2304/s;for(let d=0;d<s;d++)for(let p=0;p<s;p++){const f=(p+.5-s*.5)*o,u=(d+.5-s*.5)*o;if(Math.max(Math.abs(f),Math.abs(u))+o*.5<168)continue;let g=360,m=-2;for(let x=0;x<c;x+=2)for(let k=0;k<c;k+=2){const z=r[(d*c+x)*2304+p*c+k]/7.5;g=Math.min(g,z),m=Math.max(m,z)}const b=i.map(x=>{const k=new w0;return k.setAttribute("position",x.getAttribute("position")),k.setIndex(x.index),k.boundingSphere=new Sn(new Xe(0,(m+g)*.5,0),Math.hypot(o*.71,12+(m-g)*.5)),k}),v=new Wt(b[3],t);v.position.set(f,0,u-32),v.renderOrder=8,v.name="石井村 · 雪岭",v.userData.charts=b,e.add(v),a.push(v)}const l=i3(n,e,r);let h=-1;return()=>{l();const d=n.quality;if(d!==h){h=d;for(const p of a)p.geometry=p.userData.charts[h]}}}var Dn=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?r(e):r(n),i,a=WebAssembly.instantiate(o,{}).then(function(b){i=b.instance,i.exports.__wasm_call_ctors()});function r(b){for(var v=new Uint8Array(b.length),x=0;x<b.length;++x){var k=b.charCodeAt(x);v[x]=k>96?k-97:k>64?k-39:k+4}for(var z=0,x=0;x<b.length;++x)v[z++]=v[x]<60?s[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,z)}function c(b,v,x,k,z,j,M){var q=b.exports.sbrk,F=k+3&-4,R=q(F*z),L=q(j.length),E=new Uint8Array(b.exports.memory.buffer);E.set(j,L);var V=v(R,k,z,L,j.length);if(V==0&&M&&M(R,F,z),x.set(E.subarray(R,R+k*z)),q(R-q(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],p=0;function f(b){var v={object:new Worker(b),pending:0,requests:{}};return v.object.onmessage=function(x){var k=x.data;v.pending-=k.count,v.requests[k.id][k.action](k.value),delete v.requests[k.id]},v}function u(b){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),k=URL.createObjectURL(x),z=d.length;z<b;++z)d[z]=f(k);for(var z=b;z<d.length;++z)d[z].object.postMessage({});d.length=b,URL.revokeObjectURL(k)}function g(b,v,x,k,z){for(var j=d[0],M=1;M<d.length;++M)d[M].pending<j.pending&&(j=d[M]);return new Promise(function(q,F){var R=new Uint8Array(x),L=++p;j.pending+=b,j.requests[L]={resolve:q,reject:F},j.object.postMessage({id:L,count:b,size:v,source:R,mode:k,filter:z},[R.buffer])})}function m(b){var v=b.data;if(!v.id)return self.close();self.ready.then(function(x){try{var k=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],k,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:k},[k.buffer])}catch(z){self.postMessage({id:v.id,count:v.count,action:"reject",value:z})}})}return{ready:a,supported:!0,useWorkers:function(b){u(b)},decodeVertexBuffer:function(b,v,x,k,z){c(i,i.exports.meshopt_decodeVertexBuffer,b,v,x,k,i.exports[l[z]])},decodeIndexBuffer:function(b,v,x,k){c(i,i.exports.meshopt_decodeIndexBuffer,b,v,x,k)},decodeIndexSequence:function(b,v,x,k){c(i,i.exports.meshopt_decodeIndexSequence,b,v,x,k)},decodeGltfBuffer:function(b,v,x,k,z,j){c(i,i.exports[h[z]],b,v,x,k,i.exports[l[j]])},decodeGltfBufferAsync:function(b,v,x,k,z){return d.length>0?g(b,v,x,h[k],l[z]):a.then(function(){var j=new Uint8Array(b*v);return c(i,i.exports[h[k]],j,b,v,x,i.exports[l[z]]),j})}}})();const Or={plain:{gloss:.038},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{map:"cloth",scale:1.626,normal:.39,gloss:.083,gray:1,brightness:2.373,emission:.339},ceramic:{map:"rock",normal:.183,gray:.935,scale:.96,brightness:3.08,gloss:.69},produce:{map:"lime",scale:2.19,normal:.32,gray:.98,brightness:4.34,gloss:.154},vines:{map:"moss",scale:1.23,normal:.41,gloss:.114,gray:.972,brightness:5.64},awning:{map:"cloth",scale:1.78,normal:.59,gloss:.065,gray:1,brightness:2.32},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function Vl(n,e){if(!Or[e])throw new Error("Unknown material "+e);return n.material(e,Or[e])}const N=(n=0,e=0,t=0)=>new He().setFromEuler(new yo(n,e,t,"YXZ")),Ko=(n=0)=>typeof n=="number"?new He().setFromAxisAngle(y(0,1,0),n):n instanceof yo?new He().setFromEuler(n):n,l3=new f0;function X(n=16777215,e=1){return new f0(n).multiplyScalar(e)}function Je(n,e){return new N0(n,e)}class Y0{p=[];c=[];uv=[];idx=[];pins;parts;fasten(e,t,s){const o=this.parts??=[],i=this.pins??=[];for(let a=o.length;a<this.start;a++)o.push(s),i.push(e.x,e.y,e.z,t)}drape(e,t){const s=this.parts??=[],o=this.pins??=[],i=s.length;for(let a=i;a<this.start;a++){const r=3*(i+(a-i)%e);s.push(5),o.push(this.p[r],this.p[r+1],this.p[r+2],t)}}vertex(e,t,s,o,i,a=16777215,r=1){const c=l3.set(a);return this.c.push(c.r*r,c.g*r,c.b*r),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new w0;if(this.parts&&this.pins){if(this.parts.length!==this.start)throw new Error("Unbound wind geometry");e.setAttribute("hinge",Je(this.pins,4)),e.setAttribute("part",Je(this.parts,1))}return e.setAttribute("position",Je(this.p,3)),e.setAttribute("uv",Je(this.uv,2)),e.setAttribute("color",Je(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function Gl(n,e=1){return e&&n.layers.enable(e),n}function vs(n,e,t,s=1){const o=new Wt(n,e);return Gl(o,s),t.add(o),o}const _1=y(1,0,0),h3=y(0,1,0),X1=y(0,0,1),ia=y(),aa=y();class it{constructor(e=1){this.shadow=e}shadow;at=y();q=N();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const a=new it(i);return a.at=this.point(e,t,s),a.q=this.q.clone().multiply(Ko(o)),a.buckets=this.buckets,a}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new Y0,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,a,r,c=1){return ia.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(ia.x,ia.y,ia.z,i,a,r,c)}patch(e,t,s,o,i,a=1,r=1,c,l=!1){const h=this.shape(e),d=h.start;for(let p=0;p<=o;p++)for(let f=0;f<=s;f++){const u=f/s,g=p/o;if(i(u,g,aa),this.push(h,aa.x,aa.y,aa.z,u*a,g*r,t,c?c(u,g):1),f&&p){const m=d+p*(s+1)+f,b=m-s-2;l?h.quad(b,m-1,m,b+1):h.quad(b,b+1,m,m-1)}}}panel(e,t,s,o,i,a=16777215,r=e.distanceTo(t),c=e.distanceTo(o),l=1){const h=this.shape(i),d=h.start;this.push(h,e.x,e.y,e.z,0,0,a,l),this.push(h,t.x,t.y,t.z,r,0,a,l),this.push(h,s.x,s.y,s.z,r,c,a,l),this.push(h,o.x,o.y,o.z,0,c,a,l),h.quad(d,d+1,d+2,d+3)}box(e,t,s,o,i,a,r,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const d=this.shape(r),p=e-o/2,f=e+o/2,u=t-i/2,g=t+i/2,m=s-a/2,b=s+a/2;let v=d.start;const x=(k,z,j,M,q,F=1)=>h.push(d,k,z,j,M,q,c,F);x(p,u,b,0,0,.9),x(f,u,b,o,0,.9),x(f,g,b,o,i),x(p,g,b,0,i),x(f,u,m,0,0,.9),x(p,u,m,o,0,.9),x(p,g,m,o,i),x(f,g,m,0,i),x(f,u,b,0,0,.9),x(f,u,m,a,0,.9),x(f,g,m,a,i),x(f,g,b,0,i),x(p,u,m,0,0,.9),x(p,u,b,a,0,.9),x(p,g,b,a,i),x(p,g,m,0,i),x(p,g,b,0,0),x(f,g,b,o,0),x(f,g,m,o,a),x(p,g,m,0,a),x(p,u,m,0,0,.63),x(f,u,m,o,0,.63),x(f,u,b,o,a,.63),x(p,u,b,0,a,.63);for(let k=0;k<6;k++,v+=4)d.quad(v,v+1,v+2,v+3);return this}beam(e,t,s,o,i,a=16777215){const r=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new He().setFromUnitVectors(h3,c.clone().normalize());this.box(r.x,r.y,r.z,s,c.length(),o,i,a,l)}rod(e,t,s,o,i,a=16777215,r=9,c=!0){const l=this.shape(i),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const p=h.clone().cross(Math.abs(h.z)>.92?_1:X1).normalize(),f=h.clone().cross(p),u=l.start;for(let g=0;g<=r;g++){const m=g/r*U,b=T(m),v=w(m),x=p.x*b+f.x*v,k=p.y*b+f.y*v,z=p.z*b+f.z*v;if(this.push(l,e.x+x*s,e.y+k*s,e.z+z*s,m*s,0,a,.88),this.push(l,t.x+x*o,t.y+k*o,t.z+z*o,m*s,d,a),g){const j=u+g*2;l.quad(j-2,j,j+1,j-1)}}if(c)for(let g=0;g<2;g++){const m=g?t:e,b=g?o:s;if(b<=0)continue;const v=l.start;for(let x=0;x<r;x++){const k=x/r*U,z=T(k)*b,j=w(k)*b;this.push(l,m.x+p.x*z+f.x*j,m.y+p.y*z+f.y*j,m.z+p.z*z+f.z*j,z,j,a),x>1&&(g?l.idx.push(v,v+x-1,v+x):l.idx.push(v,v+x,v+x-1))}}}cyl(e,t,s,o,i,a,r=16777215,c=12,l=o,h=!0){this.rod(y(e,t-i/2,s),y(e,t+i/2,s),o,l,a,r,c,h)}ball(e,t,s,o,i,a,r,c=16777215,l=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(r,c,l,Math.max(4,Math.round(l*.63)),(p,f,u)=>{const g=(p-.5)*U,m=(f-.5)*P;u.set(e+o*w(g)*T(m),t+i*w(m),s+a*T(g)*T(m))},U*o,P*i,(p,f)=>.7+.3*f)}loft(e,t,s=16777215,o=20,i,a=[-P,P]){const r=this.shape(t),c=r.start,l=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[p,f,u=f,g=0,m=0]=e[d];d&&(h+=Math.hypot(p-e[d-1][0],f-e[d-1][1]));for(let b=0;b<=o;b++){const v=C(a[0],a[1],b/o),x=y(g+f*w(v),p,m+u*T(v)),k=i?.(x,v,d);if(this.push(r,x.x,x.y,x.z,v*l,h,s,k===void 0?1:k),d&&b){const z=c+d*(o+1)+b,j=z-o-2;r.quad(j,j+1,z,z-1)}}}}ring(e,t,s,o,i,a,r,c=16777215,l=24,h=6){this.patch(r,c,l,h,(d,p,f)=>{const u=U*d,g=p*U;f.set(e+w(u)*(o+T(g)*a),t+w(g)*a,s+T(u)*(i+T(g)*a))},o*U,U*a)}tube(e,t,s,o=16777215,i=6){const a=this.shape(s),r=a.start,c=y();let l=y(),h=y(),d=0;for(let p=0;p<e.length;p++){const f=e[p],u=e[Math.min(e.length-1,p+1)].clone().sub(e[Math.max(0,p-1)]).normalize();p?d+=f.distanceTo(e[p-1]):l.copy(u).cross(Math.abs(u.z)>.95?_1:X1).normalize(),h.crossVectors(u,l).normalize(),l.crossVectors(h,u).normalize();const g=typeof t=="number"?t:t[p];for(let m=0;m<=i;m++){const b=m/i*U;if(c.copy(f).addScaledVector(l,T(b)*g).addScaledVector(h,w(b)*g),this.push(a,c.x,c.y,c.z,b*g,d,o),p&&m){const v=r+p*(i+1)+m,x=v-i-2;a.quad(x,x+1,v,v-1)}}}}finish(e,t,s=""){const o=new os;o.name=s;for(const{s:i,key:a,shadow:r}of this.buckets.values()){if(i.idx.length===0)continue;const c=vs(i.geometry(),Vl(e,a),o,r);c.name=s+" · "+a,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Hl{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new it,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const Z1=async(n,e)=>{const t=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{const s=await new Pl().loadAsync(t);return s.flipY=!1,s.colorSpace=e?y1:Hr,s.anisotropy=e?4:2,s.wrapS=s.wrapT=_i,s}finally{URL.revokeObjectURL(t)}};async function d3(n){const e=await fetch(Xi("objects/valley.bin"));if(!e.ok)throw Error("山石与器物资源未能载入");const t=await e.arrayBuffer(),s=new DataView(t);if(s.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const o=s.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,o))),a=([p,f])=>new Uint8Array(t,8+o+p,f),r=[];let c=0;const l=Promise.all(i.materials.map(async({d:p,n:f,mask:u},g)=>{const[m,b]=await Promise.all([Z1(a(p),!0),Z1(a(f),!1)]);r[g]={d:m,n:b,mask:u},n(.1+.88*++c/i.materials.length)}));await Dn.ready;const h=({v:p,i:f,nv:u,ni:g},m,b)=>{const v=new Uint8Array(u*16),x=new Uint16Array(g);Dn.decodeVertexBuffer(v,u,16,a(p)),Dn.decodeIndexBuffer(new Uint8Array(x.buffer),g,2,a(f));const k=new DataView(v.buffer),z=new Float32Array(u*3),j=new Float32Array(u*3),M=new Float32Array(u*2),q=new Float32Array(u*2);for(let R=0;R<u;R++){const L=R*16;for(let E=0;E<3;E++)z[R*3+E]=(k.getUint16(L+E*2,!0)/65535-(E===1?0:.5))*m[E],j[R*3+E]=k.getInt8(L+10+E)/127;q[2*R]=k.getUint16(L+2,!0)/65535,q[2*R+1]=b,M[R*2]=k.getInt16(L+6,!0)/8192,M[R*2+1]=k.getInt16(L+8,!0)/8192}const F=new w0;return F.setAttribute("position",new P0(z,3)),F.setAttribute("normal",new P0(j,3)),F.setAttribute("uv",new P0(M,2)),F.setAttribute("age",new P0(q,2)),F.setIndex(new P0(x,1)),F.computeBoundingSphere(),F},d={};await l;for(const[p,f]of Object.entries(i.models))d[p]=f.map(({dims:u,parts:g})=>({dims:y(...u),parts:g.map(({material:m,lods:b})=>({material:r[m],lods:b.map(v=>h(v,u,p==="fern"?1:p==="flower"?2:r[m].mask?3:0))}))}));return n(1),d}const Ul=`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+Vo.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    w.xz+=.021*breeze*age.x*age.x;
  }
  vPos=w.xyz;`),p3=qt+gs+`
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
`;function f3(n,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new qe({name:e,side:lt,vertexShader:Ul,fragmentShader:p3,uniforms:{...n.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:n.maps.rock},tRockN:{value:n.maps["rock.nor"]},tMoss:{value:n.maps.moss},uFamily:{value:s}}})}function u3(n){const e=t=>n.scans[t][0].parts[0].material.d;return new qe({name:"Cutout depth",side:lt,colorWrite:!1,vertexShader:Ul,uniforms:{uTime:n.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class m3{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,o=1,i=new f0(1,1,1),a=0,r=!1){const c=this.r.scans[e],l=c[a%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const d=typeof o=="number"?l.dims.clone().multiplyScalar(o):y(...o),p=d.clone().divide(l.dims),f=Ko(s),u=y(0,d.y*.5,0).applyQuaternion(f),g=r?t.clone().sub(u):t.clone(),m=g.clone().add(u),b=.5*d.length(),v=["bank","moss","granite","gneiss","ledge","strata"].includes(e),x=["flower","fern"].includes(e),k=e==="splinter",z=x?6+J(2,b)*10:v?6+J(30,b*5.8):k?6:12+b*4,j=x?14+J(2,b)*19:v?J(370,26+b*21):k?13:30+b*18,M=new Ut().compose(g,f,p);if(v&&d.y>.67)for(const q of l.parts)this.sight?.add(q.lods[q.lods.length-1],M);h.slots.push({m:M,t:i,r:b,x:m.x,y:m.y,z:m.z,near:z,far:j})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const a=f3(this.r,e,i.material);i.lods.forEach((r,c)=>{const l=new zo(r,a,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(I0),l.setColorAt(0,new f0),l.instanceColor.setUsage(I0),l.frustumCulled=!1,l.layers.enable(i.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],a=T(.31+Math.atan(Math.tan(e.fov*P/360)*oe(1,e.aspect)/e.zoom));for(const{slots:r,views:c}of this.groups.values()){const l=[0,0];for(const h of r){const d=h.x-s.x,p=h.y-s.y,f=h.z-s.z,u=d*d+p*p+f*f,g=h.far*(h.r>6?1:i)+h.r;if(u>g*g||u>625&&d*o.x+p*o.y+f*o.z<Math.sqrt(u)*a-h.r*1.41-16)continue;const m=h.near*i+h.r,b=u<m*m?0:1,v=l[b]++;for(const x of c[b])x.setMatrixAt(v,h.m),x.setColorAt(v,h.t)}for(let h=0;h<2;h++)for(const d of c[h])d.visible=!!(d.count=l[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const co=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),na=5.6,b3=["clear","cloud","rain","snow","auto"];function g3(n,e){const t=b3.indexOf(n);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const v3=n=>n*n*n*(10+n*(6*n-15)),En=(n,e,t,s)=>Math.abs(n-e)<1e-4?e:n+(e-n)*-Math.expm1(-s/t);function J1(){const n=new Float64Array(co.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:n,restore:r,choose:c,advance:l};function a(h){return Number.isInteger(h)&&h>=0&&h<co.length}function r(h=0){e.length=0,s=i.time=o=0,t=i.index=a(h)?h:0,i.progress=1,n.fill(0),n[t]=1,l(0,0),i.frost=i.snow,o=i.wet=i.rain}function c(h=(i.index+1)%co.length){if(!a(h)||h===i.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:i.index,to:h,start:s}),i.index=h,i.progress=e.length?(s-e.at(-1).start)/na:1,!0}function l(h,d,p=!0){if(p?i.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=na-1e-9;)t=e.shift().to;n.fill(0),n[t]=1;for(const m of e){const b=v3((s-m.start)/na);n[m.from]-=b,n[m.to]+=b}i.progress=e.length?(s-e.at(-1).start)/na:1}const f=1-S(1320,1720,d);i.cover=n[1]*co[1].cover+n[2]+n[3]*co[3].cover,i.shade=i.cover*(1-S(1330,1940,d));const u=S(.12,.96,n[2]),g=S(.09,.95,n[3]);if(i.rain=f*u,i.snow=(1-S(1500,1810,d))*g,h>0){i.frost=En(i.frost,g,g>i.frost?2.45:2.57-1.7*u,h);const m=.46*Math.max(0,i.frost-g);i.wet=En(i.wet,Math.max(m,u),u>i.wet?.76:2.08,h),o=En(o,u,u>o?.93:10.5-9.1*g,h)}i.bow=S(.12,.81,o)*(1-S(.12,.73,i.cover))*(1-S(576,1220,d)),i.wind=(.32*n[1]+u+.47*g)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return r(),i}const Wl=14+10/60,ec=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[Wl,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],z1=n=>(n%24+24)%24;function ra(n){const e=Math.round(z1(n)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const ci=n=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(z1(n+1)/2)]+"时";function Ol(n,e=new Xe){const t=(z1(n)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function y3(){const n=new Xe,e=new Xe,t=new Xe,s=new Xe,o=new Xe,i=new Xe,a=new L0,r=new L0,c=new L0,l=new Xe,h=Object.fromEntries(Object.entries({sunward:n,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:c,meridian:l,weatherFront:r,weatherSurface:a}).map(([g,m])=>[g,{value:m}])),d=new Xe,p=new Xe;let f=NaN;function u(g,m){const b=m?.cover||0,v=m?.shade||0,x=m?.rain||0,k=m?.snow||0;if(a.set(m?.wet||0,m?.frost||0,m?.wind||0,m?.time||0),g===f&&b===r.x&&v===r.y&&x===r.z&&k===r.w)return;r.set(b,v,x,k),f=g,Ol(g,n);const z=n.y;e.copy(n).negate();const j=1-S(-.129,-.053,z),M=j*Math.PI,q=n.x,F=n.z,R=Math.cos(M),L=Math.sin(M);t.set(R*q-L*F,0,L*q+R*F),t.y=Math.sqrt(z*z+.0159),t.normalize();const E=S(-.23,.346,z),V=S(.021,.457,z),B=S(-.267,-.012,z)*(1-S(.001,.39,z)),K=1-S(-.31,-.054,z);c.set(z,E,B,K);const _=g*Math.PI/12;l.set(Math.sin(_),Math.cos(_),S(-.044,.003,z));const Y=S(-.54,.54,-n.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),S(-.043,.177,z)).lerp(p.set(1,1,1),V),s.addScaledVector(d.set(.159,.043,-.037),B*Y),s.multiplyScalar(S(-.109,.097,z)*(.91+.09*V)),s.addScaledVector(d.set(.095,.186,.341),K),s.multiplyScalar(.062+.938*Math.abs(2*j-1)),o.set(.095,.158,.282).lerp(d.set(.415,.41,.527),S(-.255,-.045,z)),o.lerp(p.set(.863,.744,.736),S(-.091,.13,z)).lerp(d.set(1,1,1),V),o.addScaledVector(d.set(.058,.033,-.023),B*Y),o.addScaledVector(d.set(-.036,.032,.079),B*(1-Y)),v&&(s.multiplyScalar((1-.93*v)*(1-.46*x)),o.multiply(d.set(1-.175*v-.135*x,1-.105*v-.09*x,1-.044*v-.046*x)),o.addScaledVector(p.set(.105,.133,.161),k*E)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return u(Wl),{uniforms:h,update:u,sunward:n,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:r,weatherSurface:a,get hour(){return f}}}const x3=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,w3=`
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
`,k3=`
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
`,Na=6.35,Go=22,Bn=.052,ca=()=>({p:new Xe,t:0,power:0,vapor:0});function li(n,e,t,s,o){return n.p.copy(e),n.t=t,n.power=s,n.vapor=o,n}function z3(){const n=Array.from({length:Math.ceil(Na/Bn)+3},ca),e=ca(),t=ca(),s=ca(),o=new Xe,i=new Xe,a=Array.from({length:Go*4},()=>new L0),r=new Xe,c=new Xe,l=Array.from({length:Go*2},()=>new Xe),h={vortexTail:{value:l},vortexData:{value:a},vortexTotal:{value:0},vortexMin:{value:r},vortexMax:{value:c}};let d=0,p=0,f=0;const u=M=>n[(d+M)%n.length],g=(M,q,F,R)=>{d=(d+n.length-1)%n.length,p=Math.min(p+1,n.length),li(u(0),M,q,F,R)},m=M=>M<0?t:M===0?e:u(M-1);function b(M,q,F){if(Math.max(M.power,q.power)<.007||F-q.t>Na+.23)return;const R=h.vortexTotal.value*4;o.subVectors(q.p,M.p);const L=o.lengthSq();L<5e-4||(a[R].set(M.p.x,M.p.y,M.p.z,F-M.t),a[R+1].set(o.x,o.y,o.z,M.t-q.t),a[R+2].set(1/L,M.power,q.power,Math.sqrt(L)),a[R+3].set(M.vapor,q.vapor,0,0),r.min(M.p).min(q.p),c.max(M.p).max(q.p),h.vortexTotal.value++)}const v=new Uint16Array(n.length+1),x=new Uint16Array(v.length),k=new Float64Array(v.length);function z(M,q,F){if(v[M]=q,k[M]=0,q<=M+1)return;const R=m(M),L=m(q);o.subVectors(L.p,R.p);const E=Math.max(1e-5,R.t-L.t);let V=E/1.9,B=M+q>>1;for(let K=M+1;K<q;K++){const _=m(K),Y=(R.t-_.t)/E;i.subVectors(_.p,R.p).addScaledVector(o,-Y);const se=.27+(F-_.t)*.53,A=_.power-R.power-(L.power-R.power)*Y,G=_.vapor-R.vapor-(L.vapor-R.vapor)*Y,O=Math.max(_.power,R.power,L.power),Q=Math.max(i.lengthSq()*Math.min(1,O*10)/(se*se),A*A*219,G*G*43*O);Q>V&&(V=Q,B=K)}x[M]=B,k[M]=V}function j(M,q,F,R,L,E,V=1){const B=M-s.t,K=F.length(),Y=S(445,600,q.y)*(1-S(2970,3120,q.y))*S(13,81,K)*(.62+.38*R)*(L?1.093:1)*S(0,.16,V);if((E||B<0||B>.2)&&(p=0,d=0,f=M,li(s,q,M,Y,V),g(q,M,Y,V)),B>0&&!E)for(;f+Bn<=M;){f+=Bn;const A=D((f-s.t)/B);i.lerpVectors(s.p,q,A),g(i,f,s.power+(Y-s.power)*A,s.vapor+(V-s.vapor)*A)}for(li(e,q,M,Y,V),li(s,q,M,Y,V);p>0&&M-u(p-1).t>Na+.17;)p--;if(h.vortexTotal.value=0,r.setScalar(1e8),c.setScalar(-1e8),!Y&&!u(0).power){let A=!1;for(let G=1;G<p;G++)if(u(G).power>.007){A=!0;break}if(!A)return}if(Y>.01){const A=19+Y*(57+K*.202);li(t,q,M+A/Math.max(52,K),.001,V),t.p.addScaledVector(F,A/K),b(t,e,M)}if(p){z(0,p,M);for(let A=1+h.vortexTotal.value;A<Go;A++){let G=1,O=-1;for(let $=0;$<p;$=v[$])k[$]>G&&(G=k[$],O=$);if(O<0)break;const Q=x[O],ee=v[O];z(O,Q,M),z(Q,ee,M)}for(let A=0;A<p;A=v[A])b(m(A),m(v[A]),M)}const se=.25+Math.max(r.length(),c.length())*2e-6;for(let A=h.vortexTotal.value-1;A>=0;A--){const G=a[A*4],O=a[A*4+1],Q=l[2*A],ee=l[2*A+1];Q.set(G.x+O.x,G.y+O.y,G.z+O.z),ee.copy(Q),Q.min(G).addScalar(-se),ee.max(G).addScalar(se),A+1<h.vortexTotal.value&&(Q.min(l[2*A+2]),ee.max(l[2*A+3]))}r.addScalar(-92),c.addScalar(92)}return{advance:j,uniforms:h}}function S3(n){const e=z3(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new Xe,o=new Xe;let i=-1,a=-1,r=0,c=!1,l=0,h=0,d=0;function p(f){const{p:u,v:g,clock:m}=f,b=m-i,v=f.transit!==a||b<0||b>.218||o.distanceToSquared(u)>(4+b*383)**2;if(!v&&b<=0)return;o.copy(u),a=f.transit,i=m,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,r=0,c=!1,h=0,l=u.y):t.age+=b;const{x,y:k,z}=u,j=k>540&&k<3050,M=(E,V,B)=>n(x+E,k+V,z+B,m,1,f.weather?.cover||0);let q=0,F=0;if(j){q=M(0,0,0)*.38+(M(6,3,-3)+M(-6,-3,3))*.21+(M(-2,7,-4)+M(2,-7,4))*.1;const E=.5*(M(-7,-32,4)+M(7,-32,-4)),V=.49*M(0,-58,0)+.27*(M(9,-52,-7)+M(-9,-51,7));F=S(.01,.68,Math.max(q,M(0,16,0)*.73,E,M(0,-17,0),.61*V))}t.near+=(F-t.near)*(v?1:1-Math.exp(-b*(F>t.near?21:9.4))),e.advance(m,u,g,f.boost,f.paired||f.film!==null,v,t.near),t.density=q,t.inside+=(S(.016,.69,q)-t.inside)*(v?1:1-Math.exp(-b*(q>t.inside?7.7:13.4)));const R=g.y>7&&u.y>=d-.001;if(d=k,t.wind=Math.max(t.inside,.61*t.near)*S(10,150,f.speed),v)return;if(R&&q>.18?(r<.01&&(l=k),r+=b*(.17+.83*q)*Math.min(292,g.y),h=Math.max(h,g.y),r>23&&k-l>31&&(c=!0)):!R||!j?(r=h=0,c=!1):c||(r=Math.max(0,r-b*31)),c&&q<.28&&.25*M(0,13,0)+.26*M(2,29,1)+.24*M(-2,55,0)+.16*M(3,90,0)+.09*M(0,135,0)<.091&&q<.173){const V=S(-.007,.118,Ol(f.hour,s).y);V>.005&&t.age>2.6&&f.film===null&&!f.photo&&(t.age=0,t.strength=V*(.39+.61*S(8,131,h))*(.72+.28*S(23,121,r)),t.crossings++),r=h=0,c=!1}const L=t.age;t.light=t.strength*S(0,.079,L)*(1-S(.096,1.52,L))*Math.exp(-1.17*Math.max(0,L-.112)),t.edge=t.strength*S(0,.065,L)*(1-S(.074,.453,L))}return{state:t,advance:p,uniforms:e.uniforms,sample:n}}const M3=`
uniform vec4 vortexData[${4*Go}];
uniform int vortexTotal;
uniform vec3 vortexTail[${Go*2}];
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
  for(int i=0;i<${Go};i++){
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
  float heal=1.-smoothstep(1.22,${Na},t);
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
`;function j3(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(p){const f=new Float32Array(884736),u=Float32Array.from({length:p*p*p},s),g=new Int32Array(96),m=new Int32Array(96),b=new Float32Array(96);for(let x=0;x<96;x++){const k=x*p/96;g[x]=Math.floor(k),m[x]=(g[x]+1)%p;const z=k-g[x];b[x]=z*z*(3-2*z)}let v=0;for(let x=0;x<96;x++)for(let k=0;k<96;k++){const z=(g[x]*p+g[k])*p,j=(g[x]*p+m[k])*p,M=(m[x]*p+g[k])*p,q=(m[x]*p+m[k])*p,F=b[x],R=b[k];for(let L=0;L<96;L++){const E=g[L],V=m[L],B=b[L];f[v++]=((u[z+E]*(1-B)+u[z+V]*B)*(1-R)+(u[j+E]*(1-B)+u[j+V]*B)*R)*(1-F)+((u[M+E]*(1-B)+u[M+V]*B)*(1-R)+(u[q+E]*(1-B)+u[q+V]*B)*R)*F}}return f}const a=i(6),r=i(12),c=i(24),l=i(48),h=new Float32Array(884736);for(let p=0;p<950;p++){const f=s()*96,u=s()*96,g=s()*96,m=6+s()*6,b=1/(m*m);for(let v=Math.ceil(g-m);v<=g+m;v++){const x=(v-g)**2;for(let k=Math.ceil(u-m);k<=u+m;k++){const z=x+(k-u)**2;if(z>m*m)continue;const j=((v+96)%96*96+(k+96)%96)*96;for(let M=Math.ceil(f-m);M<=f+m;M++){const q=1-(z+(M-f)**2)*b,F=j+(M+96)%96;q>h[F]&&(h[F]=q)}}}}for(let p=0;p<884736;p++)o[p*4]=255*(.58*a[p]+.25*r[p]+.12*c[p]+.05*l[p]),o[p*4+1]=255*(.64*h[p]+.22*c[p]+.14*l[p]),o[p*4+2]=255*a[p],o[p*4+3]=255*(.55*r[p]+.3*c[p]+.15*l[p]);const d=new v1(o,96,96,96);return d.minFilter=d.magFilter=si,d.wrapS=d.wrapT=d.wrapR=_i,d.needsUpdate=!0,d}function q3(n){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(n)for(let i=0;i<768;i++)for(let a=0;a<768;a++){const r=i*768+a,c=n[i*3*(768*3)+a*3],l=a&&i?t[r-768-1]-12*.63/.52:0;t[r]=Math.max(c,l),s[r]=Math.max(0,Math.min(255,Math.round(t[r]/8)))}const o=new Mn(s,768,768,Ki);return o.minFilter=o.magFilter=si,o.needsUpdate=!0,o}function T3(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)o.push([r,c,Math.exp(-(r*r+c*c)/3.5)]);let i=427;for(let r=0;r<1024;r++)s[r]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let r=0;r<1024;r++){let c=0;for(let d=1;d<1024;d++)s[d]<s[c]&&(c=d);const l=c%32,h=c>>5;t[c]=r>>2,s[c]=1e3;for(const[d,p,f]of o)s[(h+p&31)*32+(l+d&31)]+=f}const a=new Mn(t,32,32,Ki);return a.wrapS=a.wrapT=_i,a.needsUpdate=!0,a}const Nl=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${x3}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,F3=`
${Nl}
${w3}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,Ql=`
${Nl}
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
`,A3=`
${Ql}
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
`,P3=`
${Ql}
${M3}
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
${k3}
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
`,L3=`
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
`;function R3(n){const{data:e,width:t}=n.image,s=new Float64Array(4);function o(r,c,l){r=r*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(r),d=Math.floor(c),p=Math.floor(l);r-=h,c-=d,l-=p,h=(h%t+t)%t,d=(d%t+t)%t,p=(p%t+t)%t;const f=h===t-1?4-4*t:4,u=d===t-1?(1-t)*4*t:4*t,g=p===t-1?(1-t)*4*t*t:4*t*t,m=4*(h+t*(d+t*p));for(let b=0;b<4;b++){const v=m+b,x=(e[v]*(1-r)+e[v+f]*r)*(1-c)+(e[v+u]*(1-r)+e[v+f+u]*r)*c,k=(e[v+g]*(1-r)+e[v+f+g]*r)*(1-c)+(e[v+u+g]*(1-r)+e[v+f+u+g]*r)*c;s[b]=(x*(1-l)+k*l)/255}return s}function i(r,c,l,h,d,p){const f=(c-674)/889;if(f<-.11||f>1)return 0;const u=r-1500,g=l+2550,m=r-1.65*h,b=l+.482*h,[v,x,k,z]=o((m-1060)*138e-6,c*206e-6,(b-500)*138e-6),j=l+1147*(k-.493)-436*S(-70,1441,r),M=(1-S(1480**2,3890**2,u*u+g*g))*(1-S(-2940,-1009,j)),q=(1-S(-4420,-2910,l))*(1-S(.2,.71,f)),F=f+(z-.47)*.27+(.5-v)*.115;if(F<=0)return 0;const R=1-S(840,2200,Math.hypot(r-380,l+420)),L=S(-.03,.308,F+.191*k+.151*z-.182),E=M*(1-S(.213,.68,f))*(.25+.75*L),V=R*.157+.361*(1-S(0,.222,F))+.359*f*f+.152*S(-3390,-1480,l)*(1-L)+.064*S(-3130,-1420,l)*(1-S(-710,406,l));let B=v+.131*(k-.5)+.331*M+.411*q+.316*E-V-.657-.043*S(-1570,821,l);const K=((r-112)/571)**2+((l-2617)/467)**2,_=(f-.49+.171*(z-.5))/.195;B=Math.max(B,.459+.411*(k-.5)+.255*(x-.54)-.536*K-.51*_*_);const Y=-.707107*(r-2450+l+3250),se=.707107*(r-2450-l-3250),A=S(32,234,Y)*(1-S(1310,2080,Y))*(1-S(109,564,Math.abs(se)+148*(k-.48))),G=.17+.21*(x-.48)+.11*(z-.47)+.0049*(1208-c);B+=(Math.max(G-.045,Math.min(G+.147,B))-B)*A*S(824,1039,c);const O=((Y+84)/242)**2+(se/320)**2;if(B=Math.min(B,.0062*(1066-c)+.584*O+.513*(x-.47)),p>0){const $=.384+.83*(v-.5)+.27*(x-.43)-2.54*(F-.411)**2;B+=Math.max(0,$-B)*p}if(B<-.27)return 0;const[Q,ee]=o(m*69e-5+z*.057,c*69e-5+z*.057,b*69e-5+z*.057);if(B+=.338*(ee-.486)+.182*(Q-.5),B<.22){const[$,I]=o(m*.00236+.1+Q*.11,c*.00236+h*72e-5+Q*.11,b*.00236+.4+Q*.11);if(B+=.124*(I-.527)+.072*($-.5),d){const[,ce,,Z]=o(m*.00671+$*.09,c*.00671+$*.09+h*.001,b*.00671+$*.09+.1);B+=.044*(ce-.528)+.031*(Z-.5)}}return S(.008,.149,B)*S(0,.13,F)*(1-S(.83,1,f))}function a(r,c,l,h,d){const p=(c-1530)/1450;if(p<=0||p>=1)return 0;const f=r-2.13*h,u=l+.659*h,g=S(1630,2870,Math.hypot(r-1500,l+2550)),[m,,b,v]=o(93e-6*f+.017,146e-6*c+.17,101e-6*u+.51);let x=m+.22*v+.085*b-.824+.128*(g-1)+.022-.144*S(-2850,-860,l);if(x-=.36*(1-S(0,.231,p))+.257*p*p,x<-.231)return 0;const[k,z]=o(f*49e-5+m*.079,c*49e-5+m*.079,u*49e-5+m*.079);x+=.346*(z-.417)+.163*(k-.5);const j=.17*k+h*4e-4,[M,q,,F]=o(f*.00152+j,c*.00152+j,u*.00152+j);return x+=.114*(q-.52)+.071*(F-.5),d&&Math.abs(x)<.177&&(x+=.048*(o(f*.004731+M*.117,c*.004731+M*.117,u*.004731+M*.117)[1]-.57)),S(.024,.159,x)*S(0,.19,p)*(1-S(.666,1,p))}return(r,c,l,h=0,d=1,p=0)=>Math.max(i(r,c,l,h,d,p),a(r,c,l,h,d))}const Nr=7.5,Tt=n=>({value:n});function la(n,e,t){const s=new w0;s.setAttribute("position",new N0([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new qe({uniforms:n,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),a=new Wt(s,i);return a.frustumCulled=!1,a.renderOrder=9998,a}class C3{light=y3();weather=J1();preview=J1();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new cs(512,512,{depthBuffer:!1,format:k2});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new cs(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new Mn(t,2304,2304,Ki,Ll),this.source.magFilter=this.source.minFilter=Ur,this.source.needsUpdate=!0;const o=j3();this.flow=S3(R3(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:Tt(1080),skyEye:Tt(this.eye),uJitter:Tt(T3()),uShift:Tt(0),uCeiling:Tt(q3(t)),uNoise:Tt(o),uTime:Tt(0),uBow:Tt(0),uQuality:Tt(1),uClip:Tt(new jt),uDepth:Tt(null),uTexel:Tt(new jt),uLayer:Tt(this.layer.texture),cloudShade:Tt(this.projected.texture),cloudOrigin:Tt(this.origin),groundHeight:Tt(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=la(i,F3,"sky"),e.add(this.sky),this.shadow=la(i,A3,"shadow"),this.march=la(i,P3,"cloud"),this.resolve=la(i,L3,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:a,eye:r,origin:c,centre:l,light:h}=this;r.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(Nr),a.uTime.value=s,a.uQuality.value=o;const d=s-this.before;if(d!==0){const u=this.rider.set(i.x,i.y,i.z+32).multiplyScalar(Nr);this.speed.copy(u).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(u),this.before=s,this.flow.advance({p:u,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:D(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:p,z:f}=r;(Math.hypot(p-l.x,f-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(p/24),24*Math.round(f/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const a=D(Math.round(o.uQuality.value),0,2),r=Math.min([.32,.528,.715][a],Math.sqrt([145e3,536e3,128e4][a]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*r)),l=Math.max(1,Math.ceil(s.height*r));i.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const Qr=["雷","水","木","火","土"],Qa=["头饰","胸甲","护腕","护腿","鞋子","饰品"],c0=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],S1=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],Il={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},Bi=(n,e)=>Il[n]+" +"+e+(["crit","break","heal","haste","damage"].includes(n)?"%":""),o0=(n,e,t,s,o,i,a,r)=>({slot:n,name:e,icon:t,stat:s,n:o,token:i,source:a,desc:r}),Bt=[o0(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),o0(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),o0(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),o0(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),o0(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),o0(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),o0(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),o0(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),o0(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),o0(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),o0(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),o0(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),o0(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],jn=(n,e)=>!e.token||n.opened.includes(e.token)||n.flags.includes(e.token),an=(n,e)=>Bt.find(t=>t.name===n.gear[e]&&t.slot===e&&jn(n,t))||Bt[e],Yl=["root","force","step","soul","mind"],st=(n,e,t,s,o,i,a,r=!1)=>({x:n,y:e,name:t,icon:s,bonus:o,n:i,parent:a,short:r}),Ws=[st(50,93,"起手式","sword","attack",1,[]),st(26,81,"卸势 · 弹挡","guard","poise",6,[0]),st(74,81,"巧方 · 偏锋","sword","crit",2,[0]),st(11,61,"弹招 · 震击","heavy","break",4,[1]),st(89,61,"借劲身法","roll","step",2,[2]),st(11,40,"蓄势 · 重劈","attack","force",2,[3]),st(50,61,"完美弹反","sword","poise",9,[3,4]),st(89,40,"反震 · 卸劲","guard","defense",6,[4]),st(11,23,"崩决 · 裂地","burst","break",7,[5]),st(89,23,"身形 · 乘风","roll","step",3,[7]),st(50,40,"大结点","spell","attack",3,[6]),st(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),st(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),st(50,2,"终极绝技","burst","crit",4,[11,12]),st(16,74,"小树杈","sword","attack",1,[1],!0),st(31,57,"小树杈","burst","damage",6,[3],!0),st(30,38,"小结点","sword","force",3,[5],!0),st(69,38,"小结点","roll","step",3,[7],!0),st(69,57,"小结点","guard","root",2,[4],!0),st(84,74,"小树杈","pack","energy",6,[2],!0),st(50,77,"小树杈","flame","break",3,[0],!0),st(50,20,"极意 · 破阵","art","soul",4,[10],!0)],D3=["step","force","break","haste","soul","root","heal"],tc=[3,3,8,9,4,3,14],sc=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function nn(n,e){const t=Ws[e],s=D3[n];return e===10?{...t,name:"大结点 · "+S1[n],bonus:s,n:tc[n]}:e===0?{...t,name:"起手式 · "+sc[n][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][n]}:n===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:sc[n][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:H(1,Math.round(tc[n]/2))}:t}const M1=(n,e)=>n+"-"+e,Vi=(n,e,t)=>t===0||n.skills.includes(M1(e,t)),j1=(n,e,t)=>Ws[t].parent.every(s=>Vi(n,e,s)),_o=(n,e)=>e<4||e===4&&(n.flags.includes("under")||n.chapter>=1)||e===5&&n.seen.includes("falls")||e===6&&n.cleared.includes("watcher"),Ir=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function $l(n){return H(0,4+(n.level-1)*2+Se(n.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>n.flags.includes(e)).length+ +(n.chapter>=3)*2+ +(n.chapter>=4)*3-n.skills.length)}const at=(n,e)=>{let t=0;for(const s of n.gear){const o=E3.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of n.skills){const o=Kl.get(s);o&&o.bonus===e&&(t+=o.n)}return t},E3=new Map(Bt.map(n=>[n.name,n])),Kl=new Map(c0.flatMap((n,e)=>Ws.map((t,s)=>[M1(e,s),nn(e,s)]))),_l=n=>J(.7,.082+(at(n,"crit")+at(n,"mind")*.56)*.01),Xl=n=>1.5+at(n,"damage")*.01+at(n,"mind")*.011,Yr=n=>1+at(n,"break")*.01+(n.school===2?.12:0)+at(n,"force")*.017,Zl=n=>n.level*4+at(n,"root")*2+at(n,"defense")+(n.school===5?14:0)+(n.element===4?16:0),rn=n=>1-D(at(n,"haste")/100,0,.39),B3=n=>[8,7,8,6,6].map((e,t)=>e+n.level*2+at(n,Yl[t]));function V3(n){n.element=D(Se(n.element),0,4),n.school=D(Se(n.school),0,6),n.gear=Qa.map((e,t)=>an(n,t).name),n.skills=n.skills.filter(e=>Kl.has(e)&&!e.endsWith("-0")),_o(n,n.school)||(n.school=2)}const Jl=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],Cs=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],q1=["doses","tea","balm","elixir"],$r=n=>n[q1[n.quick]],Kr=n=>(1+at(n,"heal")*.01)*(n.element===2?1.2:1);function G3(n,e){return e==="burst"?n.element===0?1.15:1:e==="spell"?(1+at(n,"soul")*.034)*(n.school===4?1.16:1)*(n.element===1?1.16:1):e==="heavy"?(n.school===1?1.18:1)*(n.element===3?1.12:1):e==="wheel"||e==="lunge"?n.school===3?1.15:1:n.school===0&&e!=="riposte"?1.12:1}const eh=n=>n.school===4?15:18,_r=n=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][n.quick],Dt=2106161,Vn=4805223,$s=16776689,ha=12963802;function H3(){const n=[],e=[],t=[],s=[];function o(c,l,h,d=!1){const p=n.length/3,f=d?c:c+1;for(let u=0;u<=l;u++)for(let g=0;g<f;g++){const[m,b,v,x,k=0]=h(g/c,u/l,g,u),z=new f0(x);if(n.push(m,b,v),e.push(z.r,z.g,z.b),s.push(k),u<l&&g<c){const j=p+u*f+g,M=p+u*f+(g+1)%f;t.push(j,M,j+f,M,M+f,j+f)}}}function i(c,l=0,h=9){o(h,c.length-1,(d,p,f,u)=>{const[g,m,b,v,x,k=0]=c[u];return[l+k+b*w(U*d),m+v*T(U*d),g,x]},!0)}function a(c,l,h,d,p,f,u,g=8){o(g,5,(m,b)=>{const v=P*(b-.5);return[c+d*w(m*U)*T(v),l+p*T(m*U)*T(v),h+f*w(v),u]},!0)}i([[-.344,.01,.015,.021,Dt],[-.246,.008,.075,.086,ha],[-.12,0,.108,.124,$s],[.01,0,.127,.124,$s],[.191,.009,.088,.075,$s],[.322,.016,.042,.034,ha],[.43,.014,.014,.013,Dt]],0,12),i([[-.913,.096,.004,.004,Dt],[-.835,.102,.043,.049,Dt],[-.742,.088,.028,.031,Dt],[-.621,.089,.029,.03,Dt],[-.491,.059,.031,.034,Dt],[-.344,.014,.036,.044,Dt],[-.243,.012,.047,.049,$s]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),a(0,.115,-.836,.044,.043,.073,$s),a(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){a(c*.041,.117,-.859,.009,.012,.013,Dt,6),i([[.156,-.02,.024,.025,Vn],[.323,-.038,.014,.013,Dt],[.551,-.047,.009,.009,Dt],[.597,-.044,.014,.014,Vn],[.648,-.051,.009,.009,Dt],[.941,-.063,.007,.008,Dt],[1.031,-.068,.001,.001,Vn,.022*c]],c*.034,5),o(7,12,(l,h)=>{const d=w(h*P),p=.065+.979*h,f=-.18-.072*w(h*P)+.149*h*h+l*(.312+.178*d-.148*h),u=.058+.041*d+.062*w(P*l)-.036*l-.089*h*h;return[c*p,u,f,l>.91?ha:$s,.93]});for(let l=0;l<19;l++){const h=l/18,d=H(0,(h-.56)/.44),p=.111+.88*h,f=.006+.33*d,u=.046+.022*h+.015*d,g=.272+.14*w(P*h)-.151*d*d,m=-.025+.038*T(P*h);o(3,6,(b,v)=>{const x=p+f*v+(b-.5)*u*1.58*(1-v**4),k=m+v*g-(b-.5)*f*.23,z=.059+.075*w(P*h)-.084*h*h-.049*v+.028*w(P*v)-.015*b+.009*w(4*l)*v;return[x*c,z,k,v<.25?ha:l%3?Dt:3158852,1+.34*v]})}for(let l=0;l<4;l++)o(2,4,(h,d)=>[(.016+l*.024+.051*d+(h-.5)*.054*(1-d**4))*c,.075-.042*d+.024*w(P*d),.15+d*(.335-.033*l),d<.34?$s:Dt])}const r=new w0;return r.setAttribute("position",new N0(n,3)),r.setAttribute("color",new N0(e,3)),r.setAttribute("plume",new N0(s,1)),r.setIndex(t),r.computeVertexNormals(),r}const U3=`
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
`,W3=qt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function hi(n,e,t,s){const o=new Ot(s.map(([a,r,c])=>y(a,r,c)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:n,start:t,road:o,range:i,speed:e}}const oc=[hi(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),hi(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),hi(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),hi(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),hi(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function O3(n,e){const t=oc.reduce((m,b)=>m+b.count,0),s=H3(),o={value:0},i=new us(new Float32Array(t*3),3).setUsage(I0);s.setAttribute("stroke",i);const a=new qe({name:"丹顶鹤",uniforms:{...n.uniforms,stamp:o},vertexColors:!0,vertexShader:U3,fragmentShader:W3,side:lt}),r=new zo(s,a,t);r.name="群鹤 · 沿溪",r.instanceMatrix.setUsage(I0),r.frustumCulled=!1,r.count=0,e.add(r);const c=new Rl,l=y(),h=y(),d=y(),p=y(),f=y(),u=m=>Math.atan2(-m.x,-m.z);function g(m,b){let v=0,x=1/0;o.value=m;for(const[k,{count:z,start:j,road:M,range:q,speed:F}]of oc.entries()){const R=j+m*F;for(let L=0;L<z;L++){const E=L+k*11,V=Math.ceil(L/2),B=(L%2?1:-1)*V*(2.91+.52*T(E*13))+.44*w(m*.56+E),K=V*(3.18+.96*w(1.25*E))+.43*w(m*.53+E),_=Kt((R-K)/q);if(M.getPointAt(_,p),p.distanceToSquared(n.cam.position)>(n.quality===0?135:256)**2)continue;M.getTangentAt(_,l),M.getTangentAt(Kt(_-.008),h),M.getTangentAt(Kt(_+.008),d);const Y=u(l),se=D(We(u(d)-u(h))*F*F/(q*.016*10),-.58,.58),A=m*(8.88+.62*T(E*3.1))+E*2.16,G=.054+.936*S(-.64,.19,w(m*.87+E*.94)+.95*l.y);p.x+=T(Y)*B,p.z-=w(Y)*B,p.y+=.73*w(m*.53+E*.93)+.053*G*T(A)+.12*B*se;const O=p.distanceTo(b);O<x&&(x=O,f.copy(p));const Q=S(8.6,1.46,O);p.y+=3.6*Q,p.x+=Q*2.6*(L%2?1:-1),c.position.copy(p),c.rotation.set(Math.asin(l.y)+.034*T(m*.5+E*.93)+Q*.26,Y+.035*w(m*.94+E*.91),se+.038*w(m*.71+E),"YXZ"),c.scale.setScalar(.858+.068*T(E*5.7)),c.updateMatrix(),r.setMatrixAt(v,c.matrix),i.setXYZ(v,A,H(G,Q),E),v++}}return r.count=v,v&&(r.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),x}return{update:g,closest:f}}const i0=(n,e,t,s,o,i,a)=>({id:n,name:e,x:t,z:s,r:o,look:i,desc:a}),$e=[i0("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),i0("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),i0("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),i0("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),i0("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),i0("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),i0("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),i0("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),i0("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),i0("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),i0("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),i0("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),i0("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],Ia=Object.fromEntries($e.map(n=>[n.id,n])),Gs=-176,Hs=-208,N3=352,Gi=704,rt=Gi+1,Zt=N3/Gi,Oe=(n,e,t,s=!1)=>({name:n,pts:t,width:e,stone:s}),oi=[Oe("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Oe("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Oe("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Oe("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Oe("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Oe("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Oe("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Oe("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Oe("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Oe("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Oe("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Oe("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Oe("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Oe("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Oe("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Oe("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Oe("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Oe("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Oe("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Oe("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Oe("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],th=[Oe("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Oe("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Oe("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Oe("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],sh=[Oe("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Oe("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Oe("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Oe("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],qn=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],da={x:3,z:-93},Xo={x:6.2,z:2.45},Eo={x:-86,z:43},Ft=(n,e,t,s,o,i=12,a=0)=>({x:n,z:e,w:t,d:s,rot:o*P/180,y:i,type:a}),Us=[Ft(9.6,-11.35,10.3,6,-9,12,3),Ft(-9.4,-12.2,9.7,6.2,13,12,2),Ft(-16.3,-1.52,6.4,5.3,77,12,2),Ft(-10,14.4,7.3,5.4,169),Ft(10.8,13.1,8.2,5.3,-149),Ft(17.8,7.2,5.5,4,-83,12,2),Ft(-7.9,-23.6,6.6,4.7,14,13.5),Ft(6.5,-23.2,7,6,-36,13.3,1),Ft(-20.1,-16.9,5,4.7,125,11.9,2),Ft(-24.7,-2,7,5,70,11.6,1),Ft(-17.7,19.8,6,4.5,140,11.3,2),Ft(-8.1,24.7,6.6,5,165,11.3),Ft(9.5,23.5,7.5,4.5,-151,11.5,2),Ft(22.8,-5.7,7.4,5,-45,11.9,1),Ft(21.9,14.1,6.6,5.6,-130,11.4),Ft(16.8,-20.3,6.3,5,-21,12.2,2)];function Q3(n,e,t){const s=n-t.x,o=e-t.z,i=w(t.rot),a=T(t.rot);return{x:a*s-i*o,z:i*s+a*o}}function mo(n,e){const t=s=>oe(n-s.x,e-s.z);return oe(n,e)<4.85?$e[1]:t($e[2])<7.3?$e[2]:W(n)<22&&W(e)<19?$e[0]:W(n+34)<11&&W(e-18)<9||n<-26&&n>-46&&e>26&&e<34?$e[5]:n>74&&e<-117||n>86&&e<-104?$e[12]:n>33&&n<83&&e<-73||n>53&&n<84&&e<-54?$e[11]:n<-36&&e<-62?$e[3]:n<-32&&e<-6.2&&e>=-62&&n>-82?$e[4]:n<-34&&e>-25?$e[6]:n>24&&e>=-71&&e<25?$e[9]:e>47&&n>=-36&&n<25?$e[7]:n>=24&&e>=25?$e[8]:e<-28?$e[10]:$e[0]}function ms(n,e=.6){const t=new Ot(n.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const I3=rt*rt,Ct=()=>new Float32Array(I3),Vt=Ct(),Ds=Ct(),Ho=Ct(),Hi=Ct(),ut=Ct(),oh=Ct(),Q0=Ct(),Xr=Ct(),Zr=Ct(),ih=Ct(),ah=Ct(),ic=Ct(),Jr=Ct(),nh=Ct(),rh=Ct(),cn=Ct(),pa=n=>D(Math.floor(n/Zt),0,Gi);function e1(n,e,t,s,o){const i=pa(n-Gs),a=pa(e-Hs),r=pa(t-Gs),c=pa(s-Hs);for(let l=a;l<=c;l++)for(let h=i;h<=r;h++)o(l*rt+h,Gs+h*Zt,Hs+l*Zt)}function ac(n,e){const t=ms(n,1.3),s=n.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const i=t[o-1],a=t[o];let r=n.width;if(s){let l=1/0;for(let h=1;h<n.pts.length;h++){const d=n.pts[h-1],p=n.pts[h],f=on(i.x,i.z,d[0],d[1],p[0],p[1]),u=oe(i.x-C(d[0],p[0],f),i.z-C(d[1],p[1],f));u<l&&(l=u,r=C(d[3]??n.width,p[3]??n.width,f))}}const c=r+(e?10:6);e1(i.x-c,i.z-c,i.x+c,i.z+c,(l,h,d)=>{const p=on(h,d,i.x,i.z,a.x,a.z),f=h-C(i.x,a.x,p),u=d-C(i.z,a.z,p),g=ot(f*f+u*u),m=C(i.y,a.y,p);if(e){if(n.name==="gorge"&&(d<46.35||h<-47)||n.name==="main"&&(d>46.35||d<-52.25)||n.name==="head"&&(d>=-52.25||d<-108.3)||n.name==="head"&&d>=-60&&W(h+56)>11||n.name==="east"&&d<-127.3)return;const b=g-r;if(b<cn[l]){const v=1/H(.01,oe(a.x-i.x,a.z-i.z));Xr[l]=(a.x-i.x)*v,Zr[l]=(a.z-i.z)*v,cn[l]=b,nh[l]=r,ut[l]=m,oh[l]=n.name==="east"?1:0,rh[l]=n.name==="gorge"?3:n.name==="east"?1.05:2.5,Jr[l]=n.name==="gorge"?1:0}}else{const b=n.name==="ford"||n.name==="bank"||n.name==="streamside"||n.name==="headland",v=1-S(r*.69,r+(b?2.78:5.4),g),x=v-D(g/r)*6e-4;x>ic[l]&&(ih[l]=m,ah[l]=v,ic[l]=x);const k=1-S(r-.3,r+.42,g+Te(h*.83,d*.83)*.32);Ds[l]=H(Ds[l],k),n.stone&&(Ho[l]=H(Ho[l],k))}})}}function Ie(n,e,t,s,o,i){const a=(n-t)/o,r=(e-s)/i;return 1-S(.04,1,a*a+r*r)}function Y3(n,e){const t=wt(n*.069,e*.069),s=Te(n*.5,e*.5),o=S(108,165,H(W(n),W(e+32)));let a=12+S(22,110,-e)*27+S(36,130,W(n))*9+o*(31+t*28)+(5*t+s*.27+Te(.022*n,.022*e)*8)*S(20,70,oe(n,e));if(a+=Ie(n,e,-63,-82,39,38)*4+Ie(n,e,-119,-65,37,39)*17,a+=Ie(n,e,-78,-55,24,21)*20+Ie(n,e,-36,-54,12,17)*12,n<-66&&n>-104&&e<-48&&e>-104){const l=Ie(n,e,-87,-69,13.1,12.4),h=Ie(n,e,-82,-80,14,17);a=C(a,50.6+t*7,h),a=C(a,57.85+t*2+s*.29,l)}if(a+=Ie(n,e,86,46,42,50)*9+Ie(n,e,37,-42,19,30)*9,a+=Ie(n,e,52,56,37,35)*6.66,a+=Ie(n,e,61,-102,28,25)*22,n<-41&&e>9){const l=Ie(n,e,-93,51,55,49),h=25.76-.374*(n+95)-.144*(e-53)+t*1.69+s*.33,d=J(26.13+.031*(n+99)+t*1.29,h);a=C(a,d,l),a+=Ie(n,e,-82,41,9.75,6.9)*1.12}if(n>69&&e<-51){const l=S(103,128,n)*S(-51,-91,e)*S(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=Ie(n,e,155,-146,21,18)*11+Ie(n,e,148,-82,20,19)*5;a=C(a,h+d-S(142,170,n)*13,l);const p=S(69,79,n)*S(-99,-123,e)*S(-169,-143,e);a=C(a,40.7-.132*(e+124)+t*6.3,p);const f=1-S(4,13,W(e+123.5)+t*2);n>124?a=C(a,40.18+t*1.16,f*S(124,132,n)*S(151,139,n)):n<97&&(a=C(a,40.24+t*1.37,f*S(66,74,n)))}const r=103+.15*(e+120)+w(e*.12)*2,c=1-S(14,29,W(n-r)+t*4.8);if(a=C(a,12.7+t*3,c*S(56,106,-e)*S(135,128,-e)),a=C(a,7+t*3,Ie(n,e,54,-74,36,17)),n>70&&e<-52&&e>-117){const l=S(70,82,n)*S(112,90,n)*S(-117,-105,e)*S(-52,-65,e);a=C(a,J(a,15.4+t*8.7+s*1.12),l)}return a=C(a,13+t*2,Ie(n,e,-1,70,55,28)),e<-52.25&&(a=C(a,e<-108.3?57:39.7,Ie(n,e,-59,-75,31,51))),e>=-52.25&&(a=C(a,9+t*1.2,Ie(n,e,-57,-42,24,20))),e>=46.35&&(a-=Ie(n,e,-1,53,21,17)*17),a}function $3(){cn.fill(100),ut.fill(-200);for(const n of sh)ac(n,!0);for(const n of oi)ac(n,!1);e1(-176,-208,176,144,(n,e,t)=>{let s=Y3(e,t);const o=oe(e,t),i=ah[n];if(ut[n]>-100){const a=cn[n]+wt(e*.5,t*.5)*.85,r=nh[n],c=ut[n],l=D(-a/r),h=c-S(0,.8,l)*rh[n]+Te(e*.55,t*.55)*.18,d=Jr[n]?4:.66;s=C(h+D(a,0,8)*d,s,S(0,Jr[n]?7:8.5,a)),Hi[n]=1-S(.4,3.7,a)}if(t>25&&t<35&&e>-40&&e<-23&&(s=C(s,7.12+Te(e*.76,t*.83)*.16,Ie(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=C(s,7.48+Te(e*.57,t*.51)*.14,Ie(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=C(s,8.26+Te(e*.63,t*.74)*.24,Ie(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const r=Ie(e,t,-14.66,75.44,17.31,7.29)*S(72.04,73.93,t);s=C(s,19.39+wt(e*.24,t*.22)*1.21,r)}if(s=C(s,12,1-S(18,30,o)),s=C(s,ih[n]+.022*Te(e*1.65,t*1.65),i),o<11.6&&(s=12,Ds[n]=1,Ho[n]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const a=ct(e,t,10);if(a?.name==="board"){const{pt:r,d:c,y:l}=a,h=a.side,d=S(39,46,r.x)*S(-115,-109,r.z)*(1-S(6.3,11.5,c)),p=wt(e*.28,t*.28),f=Ie(e,t,71.43,-67.25,8,14),u=C(l+13.36+10.13*p,l+2.91+3.63*p,f),g=(.69*Te(e*.48,t*.48)+.36*p)*S(1.87,3.53,c),m=C(u,l-21+p*3.48,S(-5.81,-1.42,h+g));s=C(s,m,d);const b=1-S(1.7,2.4,c);s=C(s,J(s,l-.18),b)}}if(t<-113){const a=J(e-78,132.5-e),r=12+1.5*Te(e/5,t/5),c=S(.59,6.95,a+Te(e*.18,t*.29)*.85)*S(14.3,3,W(t+123.5));s=C(s,J(s,r),c),W(t+123.5)<2&&a>=0&&(s=J(s,39.89-.32*a))}}if(e>-14&&e<15&&t<-93&&t>-118){const a=1-S(6.6,11.6,oe(e-1.2,t+104.8));s=C(s,37.3+Te(e*.71,t*.71)*.041,a),Ho[n]=H(Ho[n],a*.83),Ds[n]=H(Ds[n],a*.92)}Vt[n]=s});for(const n of Us)e1(n.x-11,n.z-11,n.x+11,n.z+11,(e,t,s)=>{const o=Q3(t,s,n),i=H(W(o.x)-n.w/2,W(o.z)-n.d/2),a=1-S(.45,2.6,i);a>0&&(Vt[e]=C(Vt[e],n.y,a*(1-Ds[e]*S(.4,2.6,i))),Q0[e]=H(Q0[e],a))})}function d0(n,e,t){const s=D((e-Gs)/Zt,0,Gi-.001),o=D((t-Hs)/Zt,0,Gi-.001),i=Se(s),a=Se(o),r=a*rt+i,c=s-i,l=o-a;return C(C(n[r],n[r+1],c),C(n[r+rt],n[r+rt+1],c),l)}const ue=(n,e)=>d0(Vt,n,e),Ze=(n,e)=>d0(ut,n,e),Pe=(n,e)=>d0(Ds,n,e),y0=(n,e)=>oe(ue(n+.5,e)-ue(n-.5,e),ue(n,e+.5)-ue(n,e-.5)),Ui=(n,e)=>y(ue(n-.5,e)-ue(n+.5,e),1,ue(n,e-.5)-ue(n,e+.5)).normalize(),T1=th.map(n=>({name:n.name,w:n.width,path:ms(n,.55)}));function ct(n,e,t=0){let s=1/0,o=null;for(const{path:i,w:a,name:r}of T1)if(!(r==="stone"&&(n<-47||n>-21||e<9||e>28))&&!(r==="wood"&&(n<34||n>55||e<1||e>12))&&!(r==="board"&&(n<30-t||n>84+t||e>-54+t||e<-122-t))&&!(r==="rope"&&(n<73-t||n>138+t||e>-118+t||e<-130-t)))for(let c=1;c<i.length;c++){const l=i[c-1],h=i[c],d=on(n,e,l.x,l.z,h.x,h.z),p=n-C(l.x,h.x,d),f=e-C(l.z,h.z,d),u=p*p+f*f;u<s&&u<(a+t)**2&&(s=u,o={d:ot(u),side:(f*(h.x-l.x)-p*(h.z-l.z)<0?-1:1)*ot(u),pt:l.clone().lerp(h,d),dx:p,dz:f,w:a,name:r,y:C(l.y,h.y,d)})}return o}function ch(n,e){const t=ct(n,e);return t?H(t.y,ue(n,e)):ue(n,e)}function K3(n,e){const t=y(0,1,0);let s=ne(72729);function o(a,r,c){return!(ct(a,r,c*.39)||Pe(a,r)>.16||d0(Q0,a,r)>.24||Pe(a+c,r)+Pe(a-c,r)+Pe(a,r+c)+Pe(a,r-c)>.43)}function i(a,r,c,l,h){const d=ue(a,r),p=c*.5;if(d<Ze(a,r)-.61||!o(a,r,p)||y0(a,r)>2.3||e.blocked(a,r,d+.14,p*.41))return;const f=c*h,u=c*(.54+.37*s()),g=f*(.27+s()*.23),m=Ui(a,r).lerp(t,.83).normalize(),v=new He().setFromUnitVectors(t,m).multiply(N(.18*s()-.09,l,.22*s()-.11)),x=s()<.62,k=c<1.72?x?"moss":"bank":s()<.43?"gneiss":"ledge",z=x?14739887:15591135;if(n.add(k,y(a,d+g-f*.5,r),v,[c,f,u],X(z,1.23+s()*.57),Se(20*s()),!0),g>.43&&e.disk(a,r,J(c,u)*.364,d-f*.74,f*1.19,g>1),!(c<1.02))for(let j=0;j<7;j++){const M=U*s(),q=p*(.54+.56*s()),F=a+T(M)*q,R=r+w(M)*q,L=ue(F,R);if(L<Ze(F,R)||!o(F,R,.13)||y0(F,R)>1.69)continue;const E=s()<.67;n.add(E?"fern":"flower",y(F,L-.078,R),N(.14*w(M),s()*U,.13*T(M)),.69+s()*.9,X(E?14216615:16378348,.81+.42*s()),j)}}for(const[a,r,c,l,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=ne(Se(a*7941+r*1757));for(let d=0;d<l;d++){const p=d?c*(.32+1.06*s()):0,f=s()*U,u=c*(d?.14+.6*s():1);i(a+p*T(f),r+p*w(f),u,h+s()*.47-.17,.41+.41*s())}}for(let a=0;a<74;a++){s=ne(71649+a*117);const c=a%2===0?7.42+s()*24.7:-9.21-s()*22.81,l=44+.48*s()+(1-H(0,c)*.027)*s()*6.42,h=ue(c,l);if(!o(c,l,2.42)||h<1.2)continue;const d=1.55+s()**1.4*6.87,p=.51+1.12*s(),f=J(19,h+13)*(.42+.57*s()),u=a%3?"granite":"gneiss",g=-.34+s()*.76;n.add(u,y(c,h-f+p,l),N((s()-.5)*.26,g,(s()-.5)*.41),[d,f,2.85+d*.55],X(15719618,1.18+s()*.66),a);for(let m=0;m<3;m++)n.add("fern",y(c+(s()-.5)*d*.31,h+.05,l+s()),s()*U,1.16+s()*.92,X(11849859,.86+s()*.56),m)}for(const a of oi){const r=ms(a,.883);for(let c=1;c<r.length;c++){const l=r[c],h=r[c-1];if(oe(l.x,l.z)<16||(s=ne(Se(17913+l.x*157.26+l.z*614.51)),s()>.482||ct(l.x,l.z,.31)))continue;const d=Math.atan2(l.z-h.z,l.x-h.x)+P*.5,p=(s()>.51?-1:1)*a.width*C(.68,1.23,s()),f=1+Se(5*s()),u=d+s()*1.24;for(let g=0;g<f;g++){const m=l.x+p*T(d)+(s()-.5)*.71,b=l.z+p*w(d)+(s()-.5)*.71,v=ue(m,b),x=Pe(m,b);if(v<Ze(m,b)||d0(Q0,m,b)>.2||y0(m,b)>1.12)continue;const k=.054+s()**1.7*(x>.55?.142:.48),z=k*(.37+s()*.32),j=Ui(m,b),M=new He().setFromUnitVectors(t,j);M.multiply(N(s()*.22,u+s()*.62,s()*.13));const q=s()>.43?15721679:13618613;n.add(g%4?"bank":"moss",y(m,v-.153*z,b),M,[k,z,k*(.42+.64*s())],X(q,.88+.57*s()),c+g,!0)}}}}function _3(n,e){const t=ne(5681);function s(l,h,d,p){const f=Ko(p);return(u,g,m,b,v=1,x=0,k=16777215,z=1,j=0)=>{const M=y(g,m,b).applyQuaternion(f).add(y(l,h,d)),q=f.clone().multiply(Ko(x));if(n.add(u,M,q,v,X(k,z),j),["barrel","ladder","stump"].includes(u)&&m<.42){const F=Array.isArray(v)?v[1]:v*(u==="barrel"?.89:u==="ladder"?1.27:.55);e.disk(M.x,M.z,u==="stump"?.32:.285,M.y-.14,F+.12,!1)}}}const o=s(0,12,0,0);o("bucket",.084,.762,.168,1.145,.17,14735816,1.14),o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,N(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const a=Us[0],r=s(a.x,a.y,a.z,a.rot);r("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),r("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),r("axe",-4.67,.779,4.08,1.26,N(.09,1.27,-1.99),11843006),r("stool",-1.3,.14,2.42,1.14,-.61,16767656),r("hammer",-1.42,1.184,1.14,1.63,N(-.22,.25,P*.5),14209215,1.27),r("hammer",1.94,.135,4.21,1.43,N(0,.25,-.31)),r("basket",-4.18,1.141,1.23,1.41,.21),r("bucket",1.21,.14,2.41,1.26,.52,12565169),r("barrel",4.71,.14,2.08,.95,1.65,12034443),r("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),r("ladder",-2.69,.14,-1.69,1.35,1.42),r("broom",-1.94,.14,2.88,1.12,N(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;r("splinter",h,.018,d,.37+t()*.57,t()*U,14729367,1.32,l)}for(let l=1;l<Us.length;l++){const h=Us[l],d=s(h.x,h.y,h.z,h.rot),p=h.d*.5,f=h.w*.5,u=l%2===0?1:-1;l%3!==1&&d("barrel",(f-.71)*u,.052,p+.96,.77+t()*.32,t()*U,11707016,1.09,l),l>1&&(l%4===1||l===3)&&d("ladder",(f-.5)*u,.032,p+1.29,.99+t()*.21,-.23,11970186,1.38),d(l%3===2?"stool":"basket",(f-.72)*-u,.074,p+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&d("bucket",(f-1.29)*u,.091,p+1.26,1.14,U*t(),13812654),d("broom",1.03*u,.065,p+1,.87+t()*.14,N(-.42,.27,-.26*u),13548196),l%3===0&&d("pot",1.74*-u,.092,p+1.34,1.02,3.8*t(),12238761)}const c=s(Xo.x,12,Xo.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",T(h)*1.17,-.047,w(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],N(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=l>3;for(let p=0;p<(d?6:3);p++)o(p===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*U,14218145,1.18,p)}}function X3(n){const e=ne(7441),t=y(0,1,0);function s(o,i,a,r,c){const l=ue(o,i),h=y0(o,i);if(l<Ze(o,i)-.042||h>.9||d0(Q0,o,i)>.23||Pe(o,i)>.41||ct(o,i,.47))return;const d=Ui(o,i).lerp(t,r==="root"?.11:.75).normalize(),p=new He().setFromUnitVectors(t,d).multiply(Ko(e()*U)),f=.81+e()*.73,u=r==="fern"?14808493:r==="flower"?16378865:15458001;n.add(r,y(o,l-(r==="root"?.032:.026)*a,i),p,a,X(u,f),c)}for(const o of oi){const i=ms(o,1.56);for(let a=1;a<i.length;a++){const r=i[a],c=i[a-1];if(oe(r.x,r.z)<19)continue;const h=Math.atan2(r.z-c.z,r.x-c.x);for(const d of[-1,1]){if(e()<.32)continue;const p=h+P*.5*d,f=d0(Hi,r.x,r.z)>.27||o.name==="bamboo"||o.name==="brook",u=f||e()>.51?"fern":"flower";for(let g=0;g<(u==="fern"?2:3);g++){const m=o.width*(.96+e()*.41),b=r.x+T(p)*m+e()-.5,v=r.z+w(p)*m+e()-.5;s(b,v,(u==="fern"?.71:.85)+e()*(f?1.05:.79),u,Se(30*e()))}e()<.19&&s(r.x+T(p)*(o.width+.29),r.z+w(p)*(o.width+.29),.56+e()*.69,"root",a)}}}for(let o=0;o<9300;o++){const i=e()*260-130,a=e()*229-134;if(oe(i,a)<23||Te(.11*i,.13*a)<-.14)continue;const r=d0(Hi,i,a)>.16,c=r||e()>.43?"fern":e()>.28?"flower":"splinter";s(i,a,.78+e()*(r?1.27:.81),c,o)}for(const[o,i,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let r=0;r<22;r++){const c=e()*U,l=e()*2.25;s(o+T(c)*l,i+w(c)*l,a*(.84+e()*.61),r%5?"fern":"flower",r)}}const ks=n=>Se(n/8);class Z3{bins=new Map;ray=new N1;local=new N1;target=y();a=y();b=y();c=y();hit=y();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),i={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let a=ks(s.min.x);a<=ks(s.max.x);a++)for(let r=ks(s.min.z);r<=ks(s.max.z);r++){const c=a*1024+r;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(i)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a:i,b:a,c:r,local:c,hit:l}=this,h=o.at(s+.21,this.target),d=ks(J(e.x,h.x)),p=ks(H(e.x,h.x)),f=ks(J(e.z,h.z)),u=ks(H(e.z,h.z)),g=++this.tick;for(let m=d;m<=p;m++)for(let b=f;b<=u;b++){const v=this.bins.get(m*1024+b);if(v)for(const x of v){if(x.stamp===g)continue;x.stamp=g;const{mesh:k,bounds:z}=x;if(J(e.y,h.y)>z.max.y||H(e.y,h.y)<z.min.y||!o.intersectsBox(z))continue;c.copy(o).applyMatrix4(x.local);const j=k.index,M=k.attributes.position,q=j?.count??M.count;for(let F=0;F<q;F+=3){if(i.fromBufferAttribute(M,j?j.getX(F):F),a.fromBufferAttribute(M,j?j.getX(F+1):F+1),r.fromBufferAttribute(M,j?j.getX(F+2):F+2),!c.intersectTriangle(i,a,r,!1,l))continue;const R=l.applyMatrix4(x.world).distanceTo(e);if(!(R<.025||R>s+.18)&&(s=H(.17,R-.172),s<=.17))return .17}}}return s}}const U0=9,Gn=(n,e)=>Math.floor(n/U0)*1024+Math.floor(e/U0);class lh{sight=new Z3;floor=ch;terrain=ue;water=Ze;limit=(e,t)=>W(e)<=152&&t<=110&&t>=-179;support=(e,t)=>H(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,i,a){const r={x:e,z:t,y:s,hw:o*.5,hd:i*.5,c:T(a),s:w(a)},c=oe(o,i)*.5;for(let l=Math.floor((e-c)/U0);l<=Math.floor((e+c)/U0);l++)for(let h=Math.floor((t-c)/U0);h<=Math.floor((t+c)/U0);h++){const d=l*1024+h;this.treads.has(d)||this.treads.set(d,[]),this.treads.get(d).push(r)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const i=this.treads.get(Gn(e,t));if(i)for(const a of i){if(a.y<=o||a.y>s+.32)continue;const r=e-a.x,c=t-a.z;W(r*a.c-c*a.s)<=a.hw&&W(r*a.s+c*a.c)<=a.hd&&(o=a.y)}return o};cells=new Map;add(e){const t=oe(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/U0);s<=Math.floor((e.x+t)/U0);s++)for(let o=Math.floor((e.z-t)/U0);o<=Math.floor((e.z+t)/U0);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,a,r=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+a,hw:o*.5,hd:i*.5,c:T(r),s:w(r),round:!1,camera:c})}disk(e,t,s,o,i,a=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:a})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,J(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+W(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,a=t-o.z;if(o.round){const f=i*i+a*a,u=o.hw+s;if(f>=u*u)return null;const g=ot(f);return{x:g>0?i/g:1,z:g>0?a/g:0,len:u-g}}const r=i*o.c-a*o.s,c=i*o.s+a*o.c;if(W(r)>o.hw+s||W(c)>o.hd+s)return null;const l=r-D(r,-o.hw,o.hw),h=c-D(c,-o.hd,o.hd),d=ot(l*l+h*h);if(d>s)return null;if(d>1e-5)return{x:(l*o.c+h*o.s)/d,z:(h*o.c-l*o.s)/d,len:s-d};if(o.hw-W(r)<o.hd-W(c)){const f=r<0?-1:1;return{x:o.c*f,z:-o.s*f,len:s+o.hw-W(r)}}const p=c<0?-1:1;return{x:o.s*p,z:o.c*p,len:s+o.hd-W(c)}}blocked(e,t,s,o=.37,i=1.6,a=!1){const r=this.cells.get(Gn(e,t));if(r){for(const c of r)if(!(a&&!c.camera||s>=c.y1||s+i<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get(Gn(e.x,e.z));if(!i)break;let a=0;for(const r of i){if(e.y+.16>=r.y1||e.y+s<=r.y0)continue;const c=this.hit(e.x,e.z,t,r);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),a++)}if(!a)break}}move(e,t,s,o=.355,i=!1){const a=H(1,Math.ceil(oe(t,s)/.134)),r=t/a,c=s/a,l=y();for(let h=0;h<a;h++){l.copy(e);let d=!1;for(let p=0;p<3;p++){if(p===1&&W(r)<1e-6||p===2&&W(c)<1e-6)continue;e.copy(l),p!==2&&(e.x+=r),p!==1&&(e.z+=c),this.push(e,o);const f=this.support(e.x,e.z),u=f-l.y;if(!this.limit(e.x,e.z)||u>.33||!i&&u<-.73)continue;const g=e.x-l.x,m=e.z-l.z,b=oe(g,m);if(!(b<1e-6||b>H(.34,.27+W(r)+W(c)))){if(u>b*.68&&!ct(e.x,e.z,.36)){const v=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),x=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),k=(v*g+x*m)/(.58*b);if(k>1.11&&Pe(e.x,e.z)<.71||k>1.67||u>b*2.36+.037)continue}if(!(!i&&u<-.025&&u<-.89*b&&this.support(e.x+.36*g/b,e.z+.36*m/b)<f-.724)){(!i||u>0)&&(e.y=f),d=!0;break}}}d||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,a=e.z+t.z*o,r=e.y+t.y*o;if(H(this.terrain(i,a)+.18,this.water(i,a)+.117)>r||this.blocked(i,a,r-.12,.15,.27,!0)){s=H(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const J3=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function hh(n){const e=ne(19392);for(const[t,s,o,i]of J3){const a=5+Math.floor(e()*6);for(let r=0;r<a;r++){const c=r===0?o:o*(.13+e()**1.6*.48),l=U*e(),h=r===0?0:o*(.81+e()*1.5),d=t+T(l)*h,p=s+w(l)*h,f=Ze(d,p),u=r===0?i:c*C(-.36,.47,e());f<ue(d,p)+.13||Pe(d,p)>.04||ct(d,p,.51)||n(d,p,f,c,u)}}}function ed(){const n=Xr.slice(),e=Zr.slice(),t=new Float32Array(ut.length);function s(o,i,a,r,c){const l=Math.round((o-Gs)/Zt),h=Math.round((i-Hs)/Zt),d=Math.ceil((1.35+3.81*r)/Zt),p=h*rt+l,f=Xr[p],u=Zr[p];for(let g=h-d;g<=h+d;g++)for(let m=l-d;m<=l+d;m++){const b=g*rt+m,v=Gs+m*Zt-o,x=Hs+g*Zt-i,k=f*v+u*x,M=(v*u-x*f+Te(o*.86+k*.47,i)*.17)/(.24+r*.85+H(0,k)*.22),q=k/(k<0?.32+r*1.31:.82+3.71*r),R=(1-S(.06,1.47,oe(q,M)))*D(.74+c*.87)*S(.08,.52,r);t[b]=H(t[b],R);const L=M*R*(1.91-2.78*S(-.11,.35,q));n[b]+=u*L+f*R*.28,e[b]+=f*-L+u*R*.28}}return hh(s),o=>{const i=n[o],a=e[o],r=D(oe(i,a),.31,1.59);return[i/r,a/r,t[o],r]}}function td(n,e){const t=n.terrain(),s=64,o=[];function i(c){const l=[],h=(d,p)=>p*(s+1)+d;for(let d=0;d<s;d+=c)for(let p=0;p<s;p+=c){const f=p===0||d===0||p+c===s||d+c===s,u=h(p,d),g=h(p,d+c),m=h(p+c,d+c),b=h(p+c,d);if(!f){l.push(u,g,b,g,m,b);continue}const v=h(p+c/2,d+c/2),x=(k,z,j)=>{const M=j?c:1;for(let q=0;q<M;q++)l.push(k+(z-k)*q/M,k+(z-k)*(q+1)/M,v)};x(u,g,p===0),x(g,m,d+c===s),x(m,b,p+c===s),x(b,u,d===0)}return new x1(l,1)}const a=i(2),r=i(4);for(let c=0;c<rt-1;c+=s)for(let l=0;l<rt-1;l+=s){const h=new w0,d=[],p=[],f=[],u=[],g=[];for(let m=0;m<=s;m++)for(let b=0;b<=s;b++){const v=(m+c)*rt+b+l,x=Gs+(b+l)*Zt,k=Hs+(m+c)*Zt,z=Vt[v];d.push(x,z,k);const j=Ui(x,k);f.push(j.x,j.y,j.z);let M=0;for(const L of[2,6,14,30])v<rt*L||v>=Vt.length-rt*L||(M+=D(((Vt[v-L]+Vt[v+L]+Vt[v-rt*L]+Vt[v+rt*L])*.25-z)/(L*.55)));let q=H(.31,1-M*.32);const F=1+wt(.08*x,.08*k)*.27;q*=F,p.push(q,q,q);const R=S(16,48,x)*S(58,2,k)*S(-80,-12,k);if(u.push(Ds[v],Ho[v],Hi[v],D(Q0[v]+R*.92)),b&&m&&oe(x-.25,k-.25)>1.22){const L=b+(s+1)*m,E=L-s-2;g.push(E,L-1,E+1,E+1,L-1,L)}}h.setAttribute("position",Je(d,3)),h.setAttribute("normal",Je(f,3)),h.setAttribute("color",Je(p,3)),h.setAttribute("mask",Je(u,4)),h.setIndex(g),vs(h,t,e).name="Land · "+c+","+l,h.computeBoundingSphere(),g.length===s*s*6&&o.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(c,l=!1)=>{const h=l?1/0:[37,54,72,103][n.quality];for(const d of o){const p=d.at.distanceTo(c),f=p<h?d.full:p<h*1.87?a:r;d.geo.index!==f&&d.geo.setIndex(f)}}}const sd=n=>Array.from({length:n},(e,t)=>t);function od(n,e){const t=ne(n),o=new z2(1,e).getAttribute("position"),i=new Y0,a=1.3+t()*.82,r=t()*100,c=t()*.35-.18;for(let p=0;p<o.count;p++){const f=o.getX(p),u=o.getY(p),g=o.getZ(p),m=wt((f*2.2+u)*a+r,g*3.31-.61*u),b=1/ot(H(.11,1-(.35+.12*id(n))*(1-H(W(f),W(u),W(g))))),v=(.97+m*.21)*b,x=f*v+c*u,k=u*v+.055*Te(f*6,g*6),z=g*v,j=.63+.41*S(-.64,.05,k)+m*.19;i.vertex(x,k,z,f,u,16777215,j),i.idx.push(p)}const l=i.geometry(),h=l.getAttribute("normal"),d=l.getAttribute("position");for(let p=0;p<d.count;p++){const f=y(d.getX(p),d.getY(p),d.getZ(p)).normalize(),u=y(h.getX(p),h.getY(p),h.getZ(p)).lerp(f,.57).normalize();h.setXYZ(p,u.x,u.y,u.z)}return l}const id=n=>Te(n*1.734,n*.735)*.5+.5;function ad(n,e,t,s){let o=ne(1542424557),i=ne(72635);const a=(b,v)=>C(b,v,o()),r={tips:[],ledges:[],outcrops:[]},c=ne(810),l=new Hl(92),h=b=>new f0(1.01,1.055,1.185).multiplyScalar(b),d=(b,v,x,k,z,j,M,q,F,R=0)=>{s.add(b,y(v,x,k),N((i()-.5)*.17,z,R),[j,M,q],h(F))},p=(b,v,x,k,z,j,M,q=!1)=>{const L=a(-.4,.4)*z,E=a(-.36,.36)*j,V=o()*U,B=X(o()>.4?16774631:14739962,a(.74,1.18)),K=o(),_=sd(25).map(()=>a(.82,1.2)),Y=l.get(b,v).shape(o()>.42?"cliff":"crag"),se=Y.start,A=a(.43,.79),G=a(2,15),O=K*.5-.25,Q=G*3.92,ee=D(.48+.58*Te(Q,.18),.12,.94),$=S(.12,.41,K)*S(.14,.54,ee),I=ue(b,v),ce=k+J(1.91,z*.22);for(let Z=0;Z<=35;Z++){const te=Z/35,be=w(te*17+V)*.037+Te(G,te*6.6)*.071,fe=S(.69,.83,T((te+V)*31.5))*.056,ge=C(1.16,A,S(.03,.96,te))+be+.013*w(te*47)+fe;for(let le=0;le<=25;le++){const ke=V+le*U/25,Me=w(ke),ve=T(ke),he=wt(Me*3.7+G+te*.86,ve*3.7-te*1.35),pe=w(5*ke+2.4*O*te)-.51*T(ke*3+3.1*he),Ee=D(.89+.111*Te(Me*1.7+G,ve*1.4-K)+O*Me*.25,.66,.97),Re=S(Ee,1.024,te),ze=C(.984,ee,Re),we=1/ot(1-.58*(1-H(Me*Me,ve*ve))),Fe=ge*_[le%25]*we+.21*he+.091*pe,Ce=Z===35?0:H(.037,Fe*ze),me=(.025*he+.008*Te(te*7.2,le%25))*(k-x),ye=D(he*.19+.46+Me*O+.22*w(ke-K*6.18)),Qe=Z===35?0:C(me,(ye-.74)*J(5,z*.61),S(.86,1,te)),mt=C(x,ce,te)+Qe,$0=S(.08,.82,te)*S(1.011,.8,te),Be=b+Me*Ce*z+L*te+$0*z*.122*w(te*6+V),ys=v+ve*Ce*j+E*te+$0*j*.21*T(te*6+V),Ns=(.66+.37*S(.05,.57,te))*(.874+.32*he+.12*pe);if(Y.vertex(Be,mt,ys,le/25,te,B,Ns),le>0&&Z>0){const bt=se+Z*26+le,e0=bt-25-2;Y.quad(e0,e0+1,bt,bt-1)}if(le<25&&mt>I+7&&z>2.48&&Ce>.095&&Z>35*.41&&Z<35&&(Z===34&&$>.3&&c()<.17||Z<34&&c()<.026)){const bt=(.73+c()**1.8*2.2)*D(z*.24,.54,1.42);r.ledges.push([Be-Me*bt*.031,mt-bt*.08,ys-ve*bt*.031,bt])}}}if(o()>.16||q){const Z=D(z*a(.4,.78),2.6,8);$>.12&&r.tips.push([b+L,ce-.21,v+E,Z*(.44+.71*$)])}if(z>2.4&&k>x+17){const Z=ue(b,v),te=k-Z,be=Math.atan2(-b,-v-14)+(i()-.5)*.55,fe=z>5.7?4:2;if(te>8)for(let ge=0;ge<fe;ge++){const le=.09+.76*(ge+i()*.72)/fe,ke=(te*le+Z-x)/(k-x),Me=be+(ge%2?.49:-.53)+(i()-.5)*.47,ve=C(1.09,A*.88,ke),he=ve*(.36+i()*.26),pe=b+L*ke+z*he*w(Me),Ee=v+E*ke+j*he*T(Me),Re=z*ve*(1.27+i()*.49),ze=J(Re*1.81,te*(.26+.28*i())),we=Z+le*te-.29*ze;if((pe+56)**2+(Ee+53)**2<70||Pe(pe,Ee)>.028||ct(pe,Ee,H(1,Re*.35)))continue;const Fe=i()>.54?"ledge":i()>.46?"granite":"gneiss";d(Fe,pe,we,Ee,Me,Re,ze,j*ve,1.18+i()*.44,(i()-.5)*.23)}}q&&t.disk(b,v,J(z,j)*.79,x,k-x,!0)},f=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[b,v,x,k,z]of f){const j=5+Se(o()*4);for(let M=0;M<j;M++){const q=o()*U,F=M===0?0:a(.45,1.18),R=b+k*w(q)*F,L=v+z*T(q)*F,E=M===0?.76:a(.21,.59);Pe(R,L)>.1||ct(R,L,k*E+2)||[0,1,2,3,4,5,6,7].some(V=>Pe(R+T(V*P/4)*k*E,L+w(V*P/4)*z*E)>.17)||p(R,L,ue(R,L)-21,M?C(x,ue(R,L),a(.16,.47)):x,k*E,z*E,!0,!0)}}l.finish(n,e,"Granite needles");function u(b,v,x,k,z,j,M=0,q=!0){const F=Se(o()*4),R=X([13949150,15658468,14475750,13684943,15921895][Se(o()*5)],a(.89,1.33)),L=N(a(-.22,.22),o()*U,a(-.19,.19));if(M===2){const E=i()>.44?"ledge":i()>.47?"granite":"gneiss",V=x<-103&&b>64?b>100?-P*.5:P*.5:0,B=N((i()-.5)*.094,V+(i()-.5)*1.1,(i()-.5)*.143),K=H(1,J(4,Math.ceil(z/k*.566))),_=2.24*k,Y=j*1.96;for(let se=0;se<K;se++){const A=z*2/K,G=v-z+(se+.5)*A;s.add(se%2?"ledge":E,y(b,G,x),B,[_*(.86+i()*.25),A*1.15,Y],h(1.25),0,!0)}}else{const E=M?"moss":"bank",V=F+Se(i()*5);s.add(E,y(b,v,x),L,[2.07*k,2.09*z,j*2.13],R.multiplyScalar(1.33),V,!0)}if(q&&z>.46&&k>.32&&v+z>ue(b,x)+.31&&t.disk(b,x,J(k,j)*.84,v-z,z*1.9,z>1.1),z>1.9){const E=y(0,z*.61,0).applyQuaternion(L).add(y(b,v,x));ct(E.x,E.z,1.3)||r.outcrops.push([E.x,E.y,E.z])}}const g=b=>{o=ne(179233+Math.imul(31991,b)),i=ne(617+Math.imul(38567,b))};for(let b=0;b<6400;b++){g(b);const v=a(-147,149),x=a(-172,106),k=ue(v,x),z=y0(v,x),j=d0(Hi,v,x);if(oe(v,x)<31||Pe(v,x)>.05||ct(v,x,2)||z>1.95||j<.32&&z<.5&&wt(v*.071,x*.071)<.19&&o()>.059)continue;const M=(z>.8?.58:.18)+o()**2*(z>.75?2.15:.85);Pe(v+M,x)+Pe(v-M,x)+Pe(v,x+M)+Pe(v,x-M)>.14||W(k-Ze(v,x))<1.9&&j>.88&&o()>.52||u(v,k-.21*M,x,M,M*a(.49,1.37),M*a(.77,1.22),o()>.24?0:1)}for(let b=0;b<12800;b++){g(8e3+b);const v=a(-80,103),x=a(-86,77),k=ue(v,x),z=k-Ze(v,x);if(z<-1.4||z>1.3||Pe(v,x)>.01||ct(v,x,1))continue;const j=.1+o()**2*1.17;Pe(v+j,x)+Pe(v-j,x)+Pe(v,x+j)+Pe(v,x-j)>.22||u(v,k-.09*j,x,j,j*a(.39,.96),j*a(.68,1.35),o()<.28?1:0)}g(22e3);for(const[b,v]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const x=b===-56?7:b===0?-13:b===-61?40:13,k=b===-56?32:b===0?20:b===-61?16:29;for(const z of[-1,1])for(let j=0;j<29;j++){const M=k*(.2+o()*.91),q=a(.87,3.86),F=b+z*((b===-56?6.37:b===0?7.1:4.7)+o()*6.7+q),R=v+o()*3;ct(F,R,q+1.8)||u(F,x+M*.41,R,q,M*.66,q*a(.73,1.3),2)}}u(-86,ue(-86,43)-.274,43,3.8,2.4,3.1,1),u(-88,ue(-88,46)-.081,46,1.4,1.15,1.45,0),u(-83,ue(-83,44)-.157,44,1.6,1.16,1.34,0);for(const b of[-1,1])for(let v=0;v<34;v++){const x=a(-137,-103),k=a(1.15,3.96),z=(b===1?132:78)-b*(k*.62+a(.44,5.1));let j=ue(b===1?133.5:77,x)-a(.52,5.67);W(x+123.5)<k+2.3?j=J(j,33-k*.74):j+=a(-1.47,3.33),b===-1&&x>-124&&(j=J(j,35.9-k*.55)),!(j<16.3||Pe(z,x)>.025)&&u(z,9+(j-9)*.37,x,k,(j-9)*.63,k*a(.82,1.51),2,!1)}for(const[b,v,x,k,z]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const j=x-k;d("strata",b,x-j*.41-1,v-3.21,0,1.58*z,.36*j,4.4,1.19,.016);for(const M of[-1,1])for(let q=0;q<4;q++){const F=j*(.26+i()*.215),R=b+M*z*(.816+i()*.24),L=v-.73+i()*.73;d(q===0?"gneiss":q%2?"ledge":"granite",R,k+j*q*.202-F*.143,L,-M*.46,z*(.64+i()*.36),F,.58*z,1.25+i()*.18,.12*M)}}g(23102);const m=T1.find(b=>b.name==="board").path;for(let b=21;b<m.length-10;b+=4){const v=m[b],x=m[b+1],k=Math.atan2(v.z-x.z,x.x-v.x),z=w(k),j=T(k),M=4.42+o()*1.33,q=v.x-z*M,F=v.z-j*M,R=v.y+4.75+o()*6.33,L=13.13+o()*8.16,E=3.22+o()*3.22;d(b%3?"ledge":"granite",q,R-L,F,k,E,L,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&r.ledges.push([q+z,R-.48,F+j,3.54+o()*2.17]);const V=M-1.13,B=v.y+2.91+o()*4.1,K=o()-.5;if(b%3){d("moss",v.x-V*z,B-2.7,v.z-V*j,k+.21*K,3.63,2.75,2.35,1.52,.19*K);for(let _=0;_<4;_++){const Y=V-1+.4*o();s.add("fern",y(v.x-Y*z+j*(o()-.5)*1.74,B-.36+o()*.41,v.z-Y*j-z*(o()-.5)*1.76),o()*U,.71+o(),h(1.26),_)}}}g(24125),d("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let b=0;b<=8;b++){const v=-63.3+b*1.87,x=-51.12+o()*.78,k=29.67+o()*.98,z=2.41+o()*1.42,j=4.23+o()*5.21;d(b%2?"granite":"ledge",v,k-j,x,(o()-.5)*.28,z,j,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[b,v,x,k,z,j]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])d("gneiss",b,x-j,v,.14,k,j,z,1.61,.046),k>4.46&&r.ledges.push([b,x-.65,v+.22,2.3+o()*2.16]);return g(26600),hh((b,v,x,k,z)=>{const j=.71*k;u(b,x+z-j*.84,v,k,j,k*(.68+.66*o()),o()<.56?1:0,z>.32)}),r}const Ne=13013584,yt=4276286,dh=10266286,ph=[];function nd(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of ph.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),a=Math.floor(o.z+188);for(let r=Math.max(0,a-8);r<=Math.min(319,a+8);r++)for(let c=Math.max(0,i-8);c<=Math.min(319,i+8);c++){const l=(r*320+c)*2,h=(c-159.5-o.x)**2+(r-187.5-o.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,o.toArray(e,l*4)):(t[l+1]=h,o.toArray(e,(l+1)*4)))}}const s=new Mn(e,320*2,320,Al,Ll);return s.needsUpdate=!0,s}function xo(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s,0,5),r=o,c=a.point(0,0,0),l=a.point(0,.731*r,0);ph.push(new L0(c.x,c.y,c.z,o));const h=a.shape("lamp");a.patch("lamp",i?16040311:12264728,28,12,(p,f,u)=>{const g=U*(p-.5),m=(.144+.124*Math.pow(H(0,w(f*P)),.73))*(1-.016*T(14*g))*r;u.set(w(g)*m,(f-.5)*.681*r,T(g)*m)},1,1,(p,f)=>(.53+.52*w(f*P))*(.973-.053*T(14*p*U))),h.fasten(l,r,0);for(const p of[-1,1])a.cyl(0,p*.355*r,0,.154*r,.086*r,"lamp",5251864,16),a.cyl(0,p*.403*r,0,.135*r,.024*r,"lamp",2955542,16);h.fasten(l,r,1);for(const p of[-1,1])for(const f of[.316,.38])a.cyl(0,p*f*r,0,.158*r,.012*r,"lamp",Ne,16,.158*r,!1);a.ball(0,-.501*r,0,.041*r,.043*r,.041*r,"lamp",Ne,8),a.cyl(0,-.558*r,0,.035*r,.032*r,"lamp",Ne,9),h.fasten(l,r,2),a.cyl(0,.565*r,0,.009*r,.332*r,"lamp",10576692,6);const d=i?11887910:10297105;for(const p of[-1,1]){const f=p*r;a.tube([y(0,-.4*r,0),y(.046*f,-.447*r,0),y(-.032*f,-.502*r,0),y(0,-.555*r,0)],.009*r,"lamp",d,5)}a.cyl(0,-.686*r,0,.041*r,.23*r,"lamp",d,9,.025*r);for(let p=0;p<13;p++){const f=p*U/13,u=T(f)*r,g=w(f)*r,m=.8+.034*w(p*12.66+c.x);a.tube([y(.023*u,-.56*r,.023*g),y(.033*u,-.641*r,.033*g),y(.054*u,-m*r,.054*g)],[.008*r,.009*r,.004*r],"lamp",X(d,.62+.61*W(w(p*4.29))),3)}h.fasten(l,r,3)}function wo(n,e,t,s,o=.35,i=.74,a=!1){const r=n.frame(e,t,s),c=13938566;r.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[a?.083:i-.014,o*.8],[a?.083:i-.014,.001]],"wood",c,16,(l,h,d)=>d>=6?.44:1);for(const l of[.12,.78,.9])r.cyl(0,l*i,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",yt,16);if(r.ring(0,i,0,o*.87,o*.87,.018,"timber",c,16,4),i>.45)for(let l=0;l<14;l++){const h=U*l/14,d=(p,f)=>y(T(h)*o*p,f*i,w(h)*o*p);r.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function bo(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s),r=[[0,.17],[.021,.184],[.038,.176],[.07,.211],[.175,.262],[.27,.286],[.338,.295],[.393,.289],[.438,.268],[.474,.23],[.497,.193],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]],c=i?7749673:5519658;a.loft(r.map(([l,h])=>[l*o,h*o]),"ceramic",c,18,(l,h,d)=>d>15?.16:(.847+.095*w(3*h))*(d>3?1:.63));for(const[l,h]of[[.031,.186],[.318,.296],[.353,.296],[.43,.277],[.448,.264],[.58,.156]])a.ring(0,o*l,0,h*o,h*o,.006*o,"ceramic",l<.35?3153175:9528138,18,4);if(i){a.loft([[.479*o,.221*o],[.569*o,.166*o],[.617*o,.163*o],[.634*o,.103*o],[.638*o,.001]],"linen",9643290,22,(l,h,d)=>{const p=1+(.051-.01*d)*T(h*9);return l.x*=p,l.z*=p,d===0&&(l.y+=.038*o*T(h*3)),.92+.079*T(h*9)});for(const l of[0,1])a.ring(0,(.547+l*.016)*o,0,.19*o,.19*o,.012*o,"fiber",12949860,16,4);a.tube([y(0,.56*o,.18*o),y(.035*o,.51*o,.212*o),y(-.011*o,.4*o,.304*o)],.013*o,"fiber",12161886,4)}}function ii(n,e,t,s,o=.78,i=.65,a=.67){n.box(e,t+i/2,s,o,i,a,"wood",13153686);for(const r of[-1,1]){for(const c of[-1,1])n.box(e+r*(o*.5-.048),t+i/2,s+c*a*.5,.1,i+.04,.054,"timber");n.box(e,t+.08,s+r*a*.5,o,.103,.046,"timber",14273976),n.box(e,t+i-.08,s+r*a*.5,o,.11,.048,"timber",15326142),n.box(e+r*o/2,t+i*.54,s,.046,i*.97,a*.17,"timber")}}function Hn(n,e,t,s,o,i,a,r=!0){const c=n.frame(e,s,t,a);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*o/2,-.13,h*.44),y(l*o/2,i+.17,-h*.055),.049,.039,"wood");c.cyl(l*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-o/2-.22,i,0),y(o/2+.22,i,0),.043,.045,"wood"),r)for(let l=0;l<3;l++){const h=o*.246,d=(l-1)*o*.3,p=[1.03,.836,1.21][l],f=c.frame(d,i,0,0,5),u=[12367006,5729656,9389872][l];for(const g of[-1,1]){const m=p*(g<0?.712:1);f.patch("awning",u,22,18,(b,v,x)=>{const k=J(1,v*12)*P*.5,z=b*9.55+l*1.53,j=w(2*z);x.set((b-.5)*h+.035*v*v*w(z*.24),.057*T(k)-m*H(0,v-.063)+.019*v*w(b*8),g*(.057*w(k)+.024*v*v+.024*j*w(k))+.071*v*w(z*.59))},h,p,(b,v)=>{const x=W(b-.5)>.453||v>.97?.717:v>.86&&v<.945?1.597:1;return(.759+.112*T(b*19)+.124*(1-v))*x}),f.shape("awning").drape(23,m)}for(const g of[-1,1])c.box(d+g*h*.34,i+.058,.012,.029,.127,.047,"aged",13806973,N(-.32,0,.119*g))}}function Ya(n,e,t,s,o,i,a){const r=ne(Math.round(e*1e3+t*100));n.cyl(e,t+.026,s,o,.053,"wood",11897692,22);const c=n.frame(e,t,s);for(let d=0;d<5;d++){const p=o+d*.005;c.ring(0,.049+.016*d,0,p,p,.011,"fiber",X(12818795,.923+.246*r()),26,4)}for(let d=0;d<26;d++){const p=d*U/26;c.rod(y(o*T(p),.029,o*w(p)),y((o+.03)*T(p),.119,(o+.03)*w(p)),.005,.007,"wood",13937778,4,!1)}const l=a===7310134?1:a===15649925?2:0,h=l===1?4:3;for(let d=0;d<h;d++){const p=o*(.868-.203*d),f=2*P*p,u=Math.max(5,Math.round(f/(l===1?.119:.106))),g=r()*U,m=(b,v,x=!1)=>{const k=T(b)*v,z=w(b)*v,j=.099+i*.918*d/(h-1)+r()*.012,M=.907+.22*r(),q=l===1,F=c.frame(k,j,z,N(r()*.49-.23,q?1.5-b+r()*.73:r()*U,r()*.47-.233));F.ball(0,0,0,.051*M,.047*M,(q?.068:.052)*M,"produce",X(a,.725+r()*.514),x?6:10),!l&&!x?(F.cyl(0,.052*M,0,.0034,.024,"wood",9792060,4),r()>.63&&F.ball(.018,.051*M,0,.032,.003,.013,"plain",6517048,5,N(0,.11,-.39))):l===2&&!x&&F.cyl(0,.047*M,0,.008,.024,"fiber",8812391,6,.004)};for(let b=0;b<u;b++)m(b*U/u+g,p);for(let b=p-.096;b>.045;b-=.099){const v=Math.ceil(b*U/.109);for(let x=0;x<v;x++)m(x*U/v,b,d<h-1)}m(0,0,d<h-1)}}function F1(n,e,t,s=.026,o=7,i=12820592){const a=t.clone().sub(e),r=a.length(),c=n.frame(e.x,e.y,e.z,new He().setFromUnitVectors(y(0,1,0),a.normalize()));c.cyl(0,r*.5,0,s*.85,r,"fiber",i,6);const l=H(4,Math.ceil(o*r*7));for(let h=0;h<2;h++){const d=[];for(let p=0;p<=l;p++){const f=p/l*o*r*U+h*P;d.push(y(w(f)*s*.67,p/l*r,T(f)*s*.67))}c.tube(d,s*.49,"fiber",X(i,1.03+.13*h),4)}}function ln(n,e,t,s,o=5){const i=ne(Math.floor(382*e+12*t));for(let a=0;a<o;a++)for(let r=0;r<o-a;r++){const c=e+(r+a*.5-o*.5)*.196,l=t+.12+a*.171,h=s+.31+i()*.14;n.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),n.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function fh(n,e,t,s,o){const i=n.frame(e,t,s,N(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",Ne,8),i.box(0,.887,0,.164,.043,.044,"bronze",Ne),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const S0=(n,e,t=0,s=1)=>({...qn[n],reach:e,drift:t,spray:s}),A1=[{...S0(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...S0(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...S0(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...S0(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...S0(1,4.79,-.33),w:14.73,z:45.02},{...S0(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...S0(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...S0(2,4.42,.95),z:-109.62,w:11.3},{...S0(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...S0(3,5.19,-.47),z:-128.61,w:8.37},{...S0(3,3.68,1.02,.62),x:110.08,w:2.87}],P1=[1,4,7,9].map(n=>{const e=A1[n];return new Xe(e.x+e.drift,e.z+e.reach,e.bottom)}),rd=`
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
}`,cd=qt+gs+`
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
`;function ld(n){for(let e=0;e<3;e++){const t=new Y0,s=[];for(const[r,c]of A1.entries()){const{x:l,z:h,top:d,bottom:p,w:f,drift:u,reach:g,spray:m}=c;if(e>1&&m<.5)continue;const b=Math.max(17,Math.ceil(f*5.6)),v=Math.ceil(18+(d-p)*1.03),x=Math.sqrt((d-p)*2/9.81),k=(1.02+e*.048)/x;for(let z=0;z<=v;z++)for(let j=0;j<=b;j++){const M=j/b,q=z/v,F=q*q,R=r+e*11.13,L=(M-.5)*f,E=Te(L*.65,r*.83),V=Te(L*.91+1.8*e,r+.72),B=C(d+.034,p-.88,F)+Te(L*.73,5)*.086-.064*e,K=C(M-.5,L/f,.5)*f*(1-.051*w(q*3.14)+F*.138+e*.042),_=l+K+q*u+(.47*E+.076*w(q*13+M*6))*q,Y=E*.51+.183*V,se=h+Y+q*g*(.92+e*.109+.22*E+.143*V)+.133*w(L*5.4+q*5)*q,A=t.vertex(_,B,se,M,q);s.push(R,f,k,.58+.42*m),j&&z&&t.quad(A-b-2,A-b-1,A,A-1)}}const o=t.geometry();o.setAttribute("channel",Je(s,4));const i=new qe({uniforms:{...n.uniforms,uLayer:{value:e}},vertexShader:rd,fragmentShader:cd,transparent:!0,depthWrite:!1,side:lt,forceSinglePass:!0}),a=vs(o,i,n.water,0);a.name="飞瀑 · "+e,a.renderOrder=1+e}hd(n)}function hd(n){const e=new Y0,t=[],s=[],o=ne(7046);for(const c of A1){const l=Math.ceil(c.w*c.spray*49),h=c.top-c.bottom;for(let d=0;d<l;d++){const p=d%4===0,f=o(),u=U*o(),g=o(),m=(.37+o()*.97)*(.61+D(h/21)*.58),b=T(u)*m*2.78,v=w(u)*m*2+2.03,x=1.74+m*(p?3.76:5.53),k=c.x+c.drift+(o()-.5)*c.w*.913,z=c.z+c.reach*(.87+.38*o())+o()*1.51,j=e.start,M=(p?.093+.103*o():.39+.42*o())*(h<10?.24:.81);for(const[q,F]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(k,c.bottom-.091,z,q,F),t.push(p?1.12+g*1.67:.026+.083*g,f,M,p?1:0),s.push(b,x,v);e.quad(j,j+1,j+2,j+3)}}const i=e.geometry();i.setAttribute("params",Je(t,4)),i.setAttribute("velocity",Je(s,3));const a=new qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:lt,forceSinglePass:!0,vertexShader:`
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
   }`,fragmentShader:qt+`
   varying vec4 v;
   varying float phase;
   void main(){
     float d=length(v.xy-.5);
     float a=(1.-smoothstep(.03,.495,d))*v.z;
     if(a<.003)discard;
     if(v.w>.5)a*=smoothstep(.19,.74,fbm2(v.xy*5.4+phase*1.65));
     gl_FragColor=vec4(vec3(.77,.947,1.16)*(.064+.85*uDay)+.19*uDirect,a);
   }`}),r=vs(i,a,n.effects,0);r.name="水雾 · 回落",r.renderOrder=3,r.frustumCulled=!1}const uh=`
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
`,dd=`
${k1}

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
`,pd=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,fd=k1+uh+`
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
`,ud=`
uniform mat4 hand;
uniform float time,flakes,viewportHeight;
varying vec2 uvDrop;
varying float amount;
float sampleDrop(float n){return fract(sin(n*471.8)*4375.67);}
void main(){
   float shard=mod(float(gl_InstanceID),5.);
   float id=floor(float(gl_InstanceID)/5.);
   float r=sampleDrop(id+2.9),s=sampleDrop(id+19.2);
   float hit=mix(1.297,2.885,id/19.)+.103*(s-.5);
   float t=time-hit;
   gl_Position=vec4(3.,3.,3.,1.);
   if(t<-.086-.772*flakes||t>.331+.72*flakes)return;
   float a=shard*1.571+6.2831*r;
   vec3 local=vec3(.027+.001*s,-.082+.061*(r-.5),.049*(s-.5));
   vec3 p=(hand*vec4(local,1.)).xyz;
   float size=.00139+.00137*s;
   float lengthen=0.;
   vec3 direction=vec3(.21,-1.,.04);
   amount=1.;
   if(flakes>.5){
      if(shard>0.||id>0.&&mod(id,2.)==0.)return;
      float u=max(-t,0.);
      p+=u*vec3(-.37+.19*sin(u*9.+id),.988+1.36*s,.148*cos(u*6.2+id));
      float melt=1.-smoothstep(.219,.846+.25*r,t);
      amount*=melt*(.63+.31*r);
      size=(.00343+.00304*r)*(.62+.38*melt);
      direction.xy=vec2(cos(a+u*4.74),sin(a+u*4.74));
   }else if(shard==0.){
      p+=direction*min(0.,t)*16.3;
      lengthen=.043*smoothstep(-.003,.014,-t);
      amount=.581*(1.-smoothstep(.036,.212,t));
      size*=.75+.63*smoothstep(-.004,.014,t);
   }else{
      float strength=sampleDrop(id*5.+shard+.4);
      if(t<.0)return;
      vec3 v=vec3(.48*cos(a),.42+.328*r,.48*sin(a))*(.66+strength*.59);
      p+=v*t;
      p.y-=4.901*t*t;
      if(t>.032&&v.y<4.91*t)return;
      size*=.39+.344*s;
      amount*=1.-smoothstep(.042,.147,t);
      lengthen=.0046*(1.-smoothstep(.0,.072,t));
      direction=v-vec3(0.,9.8*t,0.);
   }
   vec4 eye=viewMatrix*vec4(p,1.);
   if(eye.z>-.057)return;
   float pixel=-eye.z*2./(projectionMatrix[1][1]*viewportHeight);
   float radius=max(size,pixel*1.08);
   amount*=smoothstep(1.04,1.311,time)*(1.-smoothstep(2.813,3.139,time))*min(1.,size/radius);
   vec3 wind=mat3(viewMatrix)*direction;
   vec2 axis=normalize(wind.xy+.0001);
   uvDrop=position.xy;
   eye.xy+=uvDrop.y*(radius+lengthen)*axis+uvDrop.x*radius*vec2(axis.y,-axis.x);
   gl_Position=projectionMatrix*eye;
}`,md=`
uniform float flakes;
uniform vec3 tint;
varying vec2 uvDrop;
varying float amount;
void main(){
   float d=length(uvDrop);
   float edge=1.-smoothstep(.54,1.,d);
   float pearl=1.-smoothstep(.073,.42,length(uvDrop-vec2(-.19,.23)));
   float glow=.071+1.036*pearl+.334*smoothstep(.56,.89,d);
   if(flakes>.5){
      float a=atan(uvDrop.y,uvDrop.x);
      float branch=pow(.5+.5*cos(a*6.),4.);
      edge*=1.-smoothstep(.23+branch*.22,.63+branch*.36,d);
      glow=.68+.36*branch;
   }
   gl_FragColor=vec4(tint*glow,edge*amount);
}`;function bd(n){const e=n.r,t=ne(320781),s=31552,o=new Float32Array(s*4);for(let b=0;b<o.length;b++)o[b]=t();const i=new bs(2,2),a=y(),r=y(),c=y(),l=new us(o,4);function h(b){const v=b===1,x=b===2,k=new $o;k.setAttribute("position",i.attributes.position),k.setAttribute("scatter",l),k.setIndex(i.index);const z={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(v)},tick:{value:0},velocity:{value:a},leader:{value:r},viewportHeight:{value:1},tint:{value:y()}},j=new qe({vertexShader:x?fd:dd,fragmentShader:pd,uniforms:z,depthWrite:!1,transparent:!0}),M=new Wt(k,j);return M.name=v?"飞雪":x?"雨珠":"山雨",M.visible=!1,M.frustumCulled=!1,M.renderOrder=233+b,e.effects.add(M),(q,F,R)=>{if(M.visible=q>1e-4,!M.visible)return;k.instanceCount=x?[1172,2856,4932][F]:v?[8768,14532,18192][F]:[15016,24904,s][F],z.intensity.value=q,z.tick.value=R,z.viewportHeight.value=e.sceneTarget.height;const L=z.tint.value;v?L.set(1.18,1.34,1.51):L.set(.73,.929,1.155),L.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),p=h(1),f=h(2),u={hand:{value:new Ut},time:{value:0},flakes:{value:0},viewportHeight:{value:1},tint:{value:y()}},g=new $o;g.setAttribute("position",i.attributes.position),g.setIndex(i.index),g.instanceCount=100;const m=new Wt(g,new qe({uniforms:u,vertexShader:ud,fragmentShader:md,transparent:!0,depthWrite:!1}));return m.visible=!1,m.name="掌心 · 雨雪",m.frustumCulled=!1,m.renderOrder=237,e.effects.add(m),b=>{const v=e.air.active,x=n.zone==="surface",k=Math.min(e.quality,2);r.copy(n.position),r.y+=.98,b>1e-4&&b<.15&&c.distanceToSquared(r)<4?a.subVectors(r,c).multiplyScalar(1/b).clampLength(0,29):a.setScalar(0),c.copy(r),d(x?v.rain:0,k,v.time),p(x?v.snow:0,k,v.time),f(x?v.rain:0,k,v.time);const z=n.actor,j=z.movement.repose.palm;m.visible=x&&z.model.visible&&j.active&&j.time>1.04&&j.time<3.14&&(j.kind==="rain"||j.kind==="snow"),m.visible&&(z.b.handL.updateWorldMatrix(!0,!1),u.hand.value.copy(z.b.handL.matrixWorld),u.time.value=j.time,u.flakes.value=j.kind==="snow"?1:0,u.viewportHeight.value=e.sceneTarget.height,u.tint.value.set(1.54,1.74,2.09).multiply(e.air.light.fill).addScaledVector(e.air.light.key,.43))}}const mh=`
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
}`,bh=qt+gs+uh+`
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
`;function gd(n){const e=new Y0,t=new Map,s=[],o=ed(),i=h=>{if(t.has(h))return t.get(h);const d=Gs+h%rt*Zt,p=Hs+Math.floor(h/rt)*Zt,f=e.vertex(d,ut[h],p,ut[h]-Vt[h],oh[h]);return s.push(...o(h)),t.set(h,f),f};for(let h=rt+1;h<ut.length;h++){if(ut[h]<-100||h%rt===0)continue;const d=h-1-rt,p=h-1,f=h-rt;Math.max(Math.abs(ut[h]-ut[d]),Math.abs(ut[h]-ut[p]),Math.abs(ut[h]-ut[f]))>4||Math.max(ut[h]-Vt[h],ut[d]-Vt[d],ut[p]-Vt[p],ut[f]-Vt[f])<-.42||e.quad(i(d),i(p),i(h),i(f))}const a=e.vertex(0,12.521,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const d=h/48*U,p=e.vertex(1.145*w(d),12.521,1.145*T(d),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(a,p-1,p)}const r={...n.uniforms,uPools:{value:P1},tNormal:{value:n.maps["gravel.nor"]}},c=new qe({uniforms:r,defines:{CURRENT:1},vertexShader:mh,fragmentShader:bh,side:lt}),l=e.geometry();l.setAttribute("streams",Je(s,4)),vs(l,c,n.water,0).name="Jade river",ld(n),vd(n)}function vd(n){const e=new Y0,t=[],s=ne(8676);function o(c,l,h,d,p,f){const u=e.start,g=s();for(const[m,b]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,m,b),t.push(d,g,p,f);e.quad(u,u+1,u+2,u+3)}for(const[c,l]of qn.entries())for(let h=0;h<79;h++)o(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,P1[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*U,h=115+s()*158;o(T(l)*h,12+s()*38,w(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",Je(t,4));const a=new qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:lt,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:qt+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.78,.91,1.05)*(.13+.88*uDay),a);
 }`}),r=vs(i,a,n.effects,0);r.frustumCulled=!1,r.renderOrder=2}const nc=(n,e)=>-.33+S(-37,7,e)*.18,ss=n=>2.7*w((n-4)*.215)*S(2,-8,n)*S(-45,-24,n),rc=n=>Math.exp(-n*n),no=n=>5.76+rc((n+44)/10)*8+rc((n+19)/8)*5+1.2*w(.38*n),t1=(n,e)=>W(n-ss(e));function X0(n,e){const t=t1(n,e),s=no(e),o=wt(n*.26,e*.27)*.57+Te(n*.94,e*.97)*.057,i=1-S(1.9,4.91,t);let a=o+.52-S(-.35,-14.4,e)*.43-.12*S(-26,-40,e);const r=W(n-(w(e*.189)*2.4+2.81)),c=S(-56,-43,e)*S(4,-4,e),l=1-S(5.5,9.6,oe(n,e+45.88)),h=1-S(2.76,6.36,oe(n,e-6.31)),d=1-S(2.13,4.1,oe(n-9,e+20.41));a-=c*(1-S(.3,3.17,r))*1.2,a-=S(-24,-39,e)*(1-l)*1.34,a=C(a,.044+Te(.4*n,.44*e)*.058,i*.58),a=C(a,.064+.11*wt(.28*n,.28*e),l),a=C(a,.086,d),a=C(a,.498,h);const p=C(a,H(a,.016),1-S(1.87,3.3,t)),f=S(.76,1.16,t/s);return p+(1.22+Te(n,e))*f+S(10,15,e)*3.25+S(-54,-60,e)*3.31}function yd(n,e,t){const s=new lh;s.floor=X0,s.water=nc,s.limit=(m,b)=>b>-55.68&&b<10.87&&t1(m,b)<no(b)-.95,s.terrain=(m,b)=>s.limit(m,b)?X0(m,b):19;const o=ne(790772),i=new it(0),a=new it(0),r=new it(0),c=new Y0,l=120,h=264;i.patch("rock",12436670,l,h,(m,b,v)=>{const x=C(-19,19,m),k=C(-61,14,b);v.set(x,X0(x,k),k)},38,75,(m,b)=>.72+.28*Te(m*24,b*50),!0);for(let m=0;m<=h;m++)for(let b=0;b<=l;b++){const v=C(-19,19,b/l),x=C(-61,14,m/h),k=nc(v,x),z=c.vertex(v,k,x,H(0,k-X0(v,x)),1);m&&b&&c.quad(z-l-2,z-1,z,z-l-1)}vs(c.geometry(),new qe({vertexShader:mh,fragmentShader:bh,uniforms:{...n.uniforms,uPools:{value:P1},tNormal:{value:n.maps["gravel.nor"]}},side:lt}),t,0),i.patch("crag",10988996,74,177,(m,b,v)=>{const x=.02+m*P,k=C(-62,14,b),z=wt(w(x)*6+T(x)*3,k*.23)*1.2+Te(x*8,k*1.6)*.49,j=no(k)+.64+z;v.set(ss(k)+j*T(x),-3+(j*.71+4.7+z)*w(x),k)},37,76,(m,b)=>.53+.35*Te(m*28,b*31));for(const m of[-59,13])i.box(0,3.35,m,39,16,4,"cliff",7567752);const d=Array.from({length:4},(m,b)=>od(b+384,2)),p=Array.from({length:4},()=>[]),f=(m,b,v,x,k,z)=>p[Se(o()*4)].push(new Ut().compose(y(m,b,v),N(.21*o(),o()*U,.316*(o()-.5)),y(x,k,z)));for(let m=0;m<485;m++){const b=o()*69-56.91,v=o()>.5?1:-1,x=no(b),k=ss(b)+v*(x+.35+o()),z=.41+o()**2*5.1,j=.44+o()*1.77;f(k,X0(k,b)-.5+z*.54,b,j,z,j*(1+o()))}for(let m=0;m<634;m++){const b=o()*69-57.3,v=ss(b)+(o()-.5)*2*no(b),x=o()*.57+.051,k=X0(v,b);t1(v,b)<2.9||oe(v-8.9,b+20.3)<1.89||oe(v,b+45)<6||f(v,k-.03,b,x,x*(.29+o()*.55),x*.9)}for(const[m,b]of p.entries()){const v=new zo(d[m],n.material("crag",{map:"crag",scale:.12,tri:2}),b.length);b.forEach((x,k)=>{v.setMatrixAt(k,x),s.sight.add(d[m],x)}),e.add(v)}for(let m=0;m<450;m++){const b=C(-54,10,o()),v=no(b),x=o()-.5,k=ss(b)+x*v*1.48,z=-2+(v*.71+4.9)*ot(1-x*x*1.83);if(oe(k,b-8)<1.41)continue;const j=.21+o()**2*3.72;i.rod(y(k+.23*o(),z-j,b),y(k,z+1.24,b),.023,.266+o()*.56,"crag",11645604,6),o()<.084&&W(x)>.29&&i.rod(y(k,-.43,b),y(k+.04,j*.66,b),.32,.024,"crag",13352610,6)}for(let m=0;m<41;m++){const b=o()*61-54,v=m%2?1:-1,x=ss(b)+v*no(b)*(.688+o()*.139),k=X0(x,b),z=a.frame(x,k-.11,b,o()*U);for(let j=0;j<11;j++){const M=.074+o()**2*(m%4===1?1.56:.66),q=z.frame(o()-.5,0,o()-.5,N(o()-.5,.38*j,(o()-.5)*1.5)),F=o()<.3?3508909:3978948;q.loft([[0,M*.16],[M*.72,M*.121],[M,0]],"bright",X(F,.47+.41*o()),5,(R,L,E)=>.062+.55*E+.14*w(L*3))}}for(const[m,b,v]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const x=r.frame(ss(m),X0(ss(m),m)-.32,m);for(const k of[-1,1]){const z=k*b/2,j=x.point(z,0,0);s.disk(j.x,m,.461,j.y-.4,v+.47,!0);const M=x.frame(z,0,0);M.cyl(0,.21,0,.618,.629,"slab",11513250,8),M.cyl(0,.646,0,.533,.296,"granite",9541012,8,.433),M.cyl(0,v*.51,0,.34,v-.56,"brick",8951192,10,.309),M.cyl(0,v-.32,0,.37,.31,"granite",11513248,8,.49);for(const q of[1,v-1.1,v-.776])M.ring(0,q,0,.338,.341,.033,"bronze",Ne,12,5);M.cyl(0,v-.11,0,.55,.213,"granite",10922385,8),m!==-38.56&&(xo(M,-k*.36,v-.99,.34,.853,!0),M.rod(y(0,v-.38,0),y(-k*.47,v-.38,.38),.069,.065,"wood",13811095,7))}x.box(0,v+.06,0,b+1.75,.416,.78,"slab",11645100),x.box(0,v+.286,0,b+2.02,.19,.902,"granite",13023396),x.box(0,v+.402,0,b+2.19,.056,.944,"bronze",Ne),m<-36&&x.box(0,v-.15,.426,.93,.93,.071,"bronze",10126435,N(0,0,P/4))}for(let m=0;m<35;m++){const b=-5-m*.779,v=ss(b),x=X0(v,b),k=r.frame(v,x-.121,b,.21*w(b*.25));for(const z of[-1,1])o()>.18&&k.box(z*.62,-.012,0,1.196,.349,.72,"slab",X(9146508,.71+o()*.71),N(.066*o(),.068*o(),z*o()*.072))}const u=r.frame(0,.488,8.07);F1(u,y(0,.28,0),y(0,7.41,0),.036,5);for(let m=0;m<8;m++)u.ring(0,.035+m*.017,0,.242+m*.023,.243+m*.034,.027,"fiber",13545604,27,4);u.cyl(0,6.313,0,1.49,2.28,"brick",10723992,23,1.31,!1),u.cyl(0,6.011,0,1.404,.039,"fire",9554914,24),u.ring(0,5.193,0,1.446,1.446,.148,"slab",11446946,24,7),wo(u,1.61,0,-.54,.347,.613,!0),ii(u,2.26,0,-1.23);const g=r.frame(0,.058,-50.96);g.cyl(0,.041,0,2.379,.111,"slab",14866621,16),g.ring(0,.116,0,2.171,2.171,.023,"bright",5812141,58,5);for(const m of[-1,1])for(let b=0;b<4;b++)g.box((b+2.45)*.81*m,.141-(b>1?.316:0),-1.26,.61,1.21+b*.47,.58,"slab",9077618,N(.03,0,.05*b));return i.finish(n,e,"暗河 · 钟乳石"),a.finish(n,e,"水晶"),r.finish(n,e,"井下遗迹"),s}function gh(n,e,t,s,o){const i=e.frame(0,0,0,0,0),a=s/2,r=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*r,.046,s+.078,.048,.097,"dark",13940888),e.box(d*a,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,d*(r-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(d*(a-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const p of[-1,1]){const f=i.frame(d*(a-.027),p*(r-.026),.091);f.box(0,0,0,.104,.106,.022,"steel",7889473),f.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),f.box(0,-p*.044,-.004,.064,.127,.021,"steel",10323539);for(const u of[0,.112])f.ball(-d*u,0,.012,.014,.014,.011,"glint",Ne,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!n.maps[c]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*o/s);const p=d.getContext("2d"),f=d.width,u=d.height,g=new S2(d);g.colorSpace=y1,g.anisotropy=8;const m=()=>{p.globalCompositeOperation="source-over",p.fillStyle="#2b2116",p.fillRect(0,0,f,u),p.save(),p.globalAlpha=.49,p.translate(0,u),p.rotate(-P/2),p.drawImage(n.maps.wood.image,0,0,u,f),p.restore();const b=ne(772319),v=p.createLinearGradient(0,0,0,u);v.addColorStop(0,"#ffd985"),v.addColorStop(.33,"#c39a62"),v.addColorStop(.55,"#ffdd99"),v.addColorStop(1,"#a77942"),p.textBaseline="middle",p.textAlign="center";const x=f*.82/t.length;p.font=Math.min(x*.98,u*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[k,z]of[...t].entries()){const j=.09*f+(k+.5)*x,M=u*(.52+.024*b());p.lineWidth=10,p.strokeStyle="#241507",p.strokeText(z,j+2,M+3),p.fillStyle=v,p.fillText(z,j,M)}p.lineWidth=3.1,p.strokeStyle="#c59c5a";for(const k of[-1,1])p.save(),p.translate(k>0?f*.937:f*.063,u*.5),p.rotate(P/4),p.strokeRect(-u*.044,-u*.044,u*.088,u*.088),p.fillRect(-u*.018,-u*.018,u*.036,u*.036),p.restore();for(let k=0;k<25639;k++)p.fillStyle=b()<.56?"#170c0644":"#c7974d1d",p.fillRect(b()*f,b()*u,b()**4*14+.5,b()*2);g.needsUpdate=!0};m(),document.fonts.load("176px Shan",t).then(m).catch(()=>{}),n.maps[c]=g,n.maps[c+".nor"]=n.maps["wood.nor"],Or[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=a-.022,h=r-.021;i.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const Gt=y(-.038,-.086,.006),L1=y(.038,-.086,.006),x0=["L","R"],kt=n=>n==="L"?-1:1,xd={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27,ivory:28,blackSilk:29,mist:30,scarlet:31};class wd{constructor(e){this.role=e,this.hero=e==="hero",this.court=e==="guide"||e==="stranger",this.woman=["vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||this.court,this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,N(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0);for(const t of x0){const s=kt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),this.joint("cap"+t,"body",s*.188,.332,0),this.joint("sleeve"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*.188,.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new Y0;surfaces=[];indices=[];weights=[];hero;woman;court;masked;old;loose;joint(e,t,s,o,i,a=0){const r=t?this.joints.get(t):null,c=y(s,o,i),l=Ko(a),h=r?c.clone().applyQuaternion(r.world).add(r.pos):c.clone(),d=r?r.world.clone().multiply(l):l.clone(),p={id:e,parent:t,at:c,rot:l,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,p)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),a=new it(0);t(a);const r=y();for(const{s:c,key:l}of a.buckets.values()){const h=this.geo.start,d=xd[l];if(d===void 0)throw Error("未知角色材质 "+l);for(let p=0;p<c.p.length;p+=3){r.fromArray(c.p,p);const f=s?.(r);let u=i,g=0;f&&(u=this.ids.get(f[0]),g=D(f[1])),this.indices.push(i,u,0,0),this.weights.push(1-g,g,0,0),r.applyQuaternion(o.world).add(o.pos),this.geo.p.push(r.x,r.y,r.z),this.geo.c.push(c.c[p],c.c[p+1],c.c[p+2]),this.surfaces.push(d)}for(const p of c.uv)this.geo.uv.push(p);for(const p of c.idx)this.geo.idx.push(h+p)}}finish(){const e=this.geo.geometry(),t=e.getAttribute("normal"),s=e.index.array,o=t.array;for(let a=0;a<s.length;a+=3){const r=s[a]*3,c=s[a+1]*3,l=s[a+2]*3;o[r]||o[r+1]||o[r+2]||i(r,c,l),o[c]||o[c+1]||o[c+2]||i(c,r,l),o[l]||o[l+1]||o[l+2]||i(l,c,r)}function i(a,r,c){const l=o[r]||o[r+1]||o[r+2]?r:c;o[a]=o[l],o[a+1]=o[l+1],o[a+2]=o[l+2]}if(this.morphs.size){const a=new Float32Array(this.geo.start*4);for(const[r,c]of this.morphs)a.set(c,r*4);e.setAttribute("gesture",Je(a,4))}return e.setAttribute("surface",Je(this.surfaces,1)),e.setAttribute("skinIndex",new x1(this.indices,4)),e.setAttribute("skinWeight",Je(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const vh=`attribute float surface; varying float vSurface,vKnuckle,vPad; varying vec3 vBind;
`+Vo.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;vPad=0.;"),kd=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp,uPresent;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+vh.replace("vec3 transformed=position;",`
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
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),zd=qt+gs+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle,vPad;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire,tPalm;
uniform vec4 uGear,uFace;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
uniform vec4 uWeld,uLeaf;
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
   float fabric=float(vSurface>12.5||vSurface<1.5||abs(vSurface-5.)<.55);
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
 if(vSurface>11.5&&vSurface<12.5&&uLeaf.w>0.){
    float reach=length(vPos-uLeaf.xyz)/uLeaf.w;
    rgb*=1.-.373*(1.-smoothstep(.0,.462,reach));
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
`;function Sd(n,e,t,s,o){const i=new qe({uniforms:{...n.uniforms,tCloth:{value:n.maps.cloth},tGrain:{value:n.maps["cloth.nor"]},tHide:{value:n.maps.wood},tHideN:{value:n.maps["wood.nor"]},tFace:{value:(s>3?n.maps.wanderers:n.maps.faces)||n.maps.lime},tWeave:{value:s>=2?n.maps.brocade:n.maps.homespun},tAttire:{value:n.maps.clothkit},tPalm:{value:n.maps.dermis},uGear:{value:new L0(0,0,0,0)},uKnot:{value:y()},tDeform:{value:w2},uFace:{value:new L0(0,0,0,0)},uGrasp:{value:new jt},uPresent:{value:new jt},uFocus:{value:new jt},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uLeaf:{value:new L0},uWeld:{value:new L0(0,0,0,0)},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?kd:vh,fragmentShader:zd,vertexColors:!0,side:lt,name:"人物 · "+o}),a=new M2(t.g,i);a.name=o;const r={};for(const{id:c,parent:l,at:h,rot:d}of t.bones){const p=new j2;p.name=c,p.position.copy(h),p.quaternion.copy(d),p.rotation.order="YXZ",r[c]=p,l?r[l].add(p):a.add(p)}return a.bind(new q2(Object.values(r))),a.boundingSphere=new Sn(y(0,.91,0),2.64),a.layers.enable(1),e.add(a),{model:a,bones:r,mat:i}}const fa=Us.find(n=>n.type===3),Tn=new it().frame(fa.x,fa.y,fa.z,fa.rot).frame(2.47,0,4.02,.24),yh=N(.081),l0=Tn.point(.016,1.1295,0),cc=Tn.point(-.232,1.114,0),fo=Tn.point(-.671,1.131,.367),Md=y(0,-.151,-.362).applyQuaternion(yh).add(Gt),hn=Tn.point(1.016,1.1295,0).sub(l0).normalize();function jd(n,e){const t=new it;t.box(0,-.0145,0,.546,.029,.085,"light",16682293);const s=t.finish(n,e,"炉边 · 红铁");return s.position.copy(l0),s.rotation.y=Math.atan2(-hn.z,hn.x),s}function qd(n){const e=new it,t=e.frame(Gt.x,Gt.y,Gt.z,yh),s=5392705,o=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let a=0;a<11;a++){const r=-.139+a*.026;t.rod(y(0,0,r),y(0,0,r+.025),.0215,.0201,"dark",X(14067325,1+.13*T(a*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(n.r,n.b.handR,"林家锻锤")}function Td(n){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const i of[1,-1]){const a=(r,c,l)=>e.clone().addScaledVector(t,r).addScaledVector(s,i*c).add(y(0,i*l,0));n.tube([a(0,0,.017),a(.095,.009,.027),a(.17,0,.015),a(.225,0,.005),a(.41,-.026,0),a(.83,-.017,0),a(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);n.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const Os=()=>y(),ai=()=>new He,Ks=Os(),Un=Os(),dn=Os(),Wn=Os(),pn=Os(),di=Os(),lc=Os(),On=Os(),ua=ai(),Nn=ai(),hc=ai(),dc=ai(),Qn=ai(),pc=ai();function fn(n,e,t,s,o,i){const a=n.b,r=e?a.upperR:a.upperL,c=e?a.foreR:a.foreL,l=e?a.handR:a.handL,h=e?1:-1;dc.copy(a.hip.quaternion).multiply(a.body.quaternion),pc.copy(dc).invert(),Un.copy(t).sub(a.hip.position).applyQuaternion(Qn.copy(a.hip.quaternion).invert()).sub(a.body.position).applyQuaternion(Qn.copy(a.body.quaternion).invert()).sub(r.position);const d=c.position.length(),p=l.position.length(),f=D(Un.length(),.071,d+p-1e-5);di.copy(Un).normalize(),Wn.set(h*(.84-i*.43),-.81+i*.31,.99-i*.6),lc.copy(Wn).addScaledVector(di,-di.dot(Wn)).normalize();const u=(f*f+d*d-p*p)/(2*f);On.copy(di).multiplyScalar(u).addScaledVector(lc,ot(H(0,d*d-u*u))),dn.copy(di).multiplyScalar(f).sub(On),ua.setFromUnitVectors(pn.copy(c.position).normalize(),On.normalize()),Nn.setFromUnitVectors(pn.copy(l.position).normalize(),dn.normalize().applyQuaternion(Qn.copy(ua).invert())),hc.copy(ua).multiply(Nn).invert().multiply(pc).multiply(s),r.quaternion.slerp(ua,o),c.quaternion.slerp(Nn,o),l.quaternion.slerp(hc,o)}const Uo=.48;function xh(n){const e=D((n-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-S(0,.214,n))+t*(1-.62*S(.523,1,n))}function wh(n){const e=n.phase,t=n.workWeight,s=xh(e),o=D((e-.283)/(Uo-.283)),i=.091*w(P*D((e-.48)/.117)),a=.49*(1-S(0,.247,e)),r=1-o*o+i+S(.563,1,e)*.51-a,c=.101*w(P*r),l=n.b;n.model.updateWorldMatrix(!0,!1);const h=N(r*1.343-.081,.032*s-.135*r,c),d=n.model.worldToLocal(l0.clone());Ks.copy(d).sub(pn.copy(Md).applyQuaternion(N(-.081,.032*s)));const p=dn.set(.283,1.685,-.327);Ks.lerp(p,r),Ks.z-=.162*w(P*r),Ks.x+=.041*w(P*r),fn(n,!0,Ks,h,t,r);const f=Math.atan2(fo.x-cc.x,fo.z-cc.z)+n.yaw,u=N(-.031,f,.13);Ks.copy(n.model.worldToLocal(dn.copy(fo))).sub(pn.copy(L1).applyQuaternion(u)),fn(n,!1,Ks,u,t,0);const g=n.mat.uniforms;g.uGrasp.value.set(.994,C(.18,.917,t)),g.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),g.uFocus.value.set(.0044*t,-.008*t)}const Fd=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Ad=`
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
}`;function Pd(n,e){if(!n.effects)return;const t=ne(216),s=new v1(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=_i,s.format=Ki,s.minFilter=s.magFilter=si,s.needsUpdate=!0;const o=new Wt(new T2(1.62,.752,.7),new qe({vertexShader:Fd,fragmentShader:Ad,uniforms:{plume:{value:s},uTime:n.uniforms.uTime,uQuality:n.uniforms.uQuality,uCave:n.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,n.effects.add(o)}const Ld=3880497,A0=13019778,Wi=15983805;function as(n,e,t,s,o=.019,i=7762024){n.rod(y(e,t,s-.017),y(e,t,s+.009),o*1.26,o,"steel",i,7)}function fc(n,e,t=.8){for(const s of[-1,1]){const o=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];n.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}as(n,0,0,.018,.017,Ne)}function uc(n,e){n.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),n.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])n.box(t*.097,0,0,.022,.079,.073,"glint",7829624);as(n,0,0,.036,.012,8415299)}function Rd(n){const e=n.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",A0);e.box(0,.74,0,1.31,.072,.711,"wood",Wi),e.box(0,.647,.26,1.106,.111,.048,"aged",A0);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(y(-.162,.099,.02+o*.008),y(.151,.099,.034+o*.008),.005,.003,"wood",Wi,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}bo(e,0,.78,-.146,.319)}function mc(n,e,t,s,o){const i=n.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",Wi,16),i.cyl(0,.419,0,.201,.043,"timber",A0,14);for(let a=0;a<3;a++){const r=a*U/3,c=(l,h)=>y(l*T(r),h,l*w(r));i.rod(c(.214,0),c(.14,.461),.028,.032,"aged",Wi,7),i.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",A0,6)}}function In(n,e,t,s,o,i){const a=ne(4321+Math.round(10381*e)),r=n.frame(e,t,s);r.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*w(l*6),.74+.23*T(l*19)));for(let c=0;c<17;c++){const l=c*U/17;r.rod(y(T(l)*o*.797,0,w(l)*o*.797),y(T(l)*o,i,w(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);r.ring(0,i*c,0,l,l,.014,"fiber",10384964,20,4)}r.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=a()*U,h=Math.sqrt(a())*o*.829,d=o*(.194+a()*.132);r.box(h*w(l),i+.09-.19*h/o+.092*a(),h*T(l),d,d*.72,d*.93,"coal",X(6773850,.46+.85*a()),N(a(),a()*3.14,a()))}}function Cd(n){const e=n.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])as(t,s*.562,.25+.153*o,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",Ld),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",yt),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function Dd(n,e){const t=n.frame(3.14,.16,.46),s=ne(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const a=i*P/o+.003,r=(i+1)*P/o-.003,c=1.537+.044*s(),l=(g,m,b)=>y(m*T(g),1.019+w(g)*m*.847,b),h=.797,d=1.19+.071*s(),p=X(13149059,.62+s()*.51),f=[l(a,h,c),l(a,d,c),l(r,d,c),l(r,h,c)],u=f.map(g=>y(g.x,g.y,.75));t.panel(f[0],f[1],f[2],f[3],"soot",p);for(let g=0;g<4;g++){const m=(g+1)%4;t.panel(f[m],f[g],u[g],u[m],"soot",X(p,g===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let a=0;a<18;a++){const r=(a-8.5)*.092+(s()-.5)*.044,c=1.06+.139*i+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*W(r)),d=h>.61?16745735:h>.443?15813131:6819840;i<3&&t.ball(r,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",d,5),(i>1||s()>.49)&&t.box(r,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",X(8877162,.27+.85*s()),N(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)as(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",yt),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",yt);for(let a=0;a<3;a++)t.box(i*(1.036+.021*s()),.154+.294*a,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const a=1.49-.018*i,r=2.38+i*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const d=a/3-.011,p=(h-1)*a/3,f=i<4?"soot":"slab",u=X(13088670,.71+s()*.46);t.box(p,r,-.413+(a*.45+s()*.04)*l,d,.297,.219,f,u,N((s()-.5)*.043,0,(s()-.5)*.047)),t.box((a*.43+s()*.033)*l,r,-.413+p*.76,.179,.293,d*.76,f,X(u,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),Pd(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function Ed(n,e){const t=n.frame(0,0,-2.51),s=ne(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",A0),t.box(l,.296,0,.211,.31,.254,"soot",dh),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",A0);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),d=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const p of[-1,1])h.box(0,1.83+p*.764,.091,d+.16,.079,.114,"aged",Wi),h.box(p*d*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let p=-4;p<=4;p++){const f=h.frame(p*d*.094,0,.138,N(0,0,(s()-.5)*.097));s()>.42?fc(f.frame(0,1.89,0,N(0,0,P+(s()-.5)*.06)),.69+.42*s()):uc(f.frame(0,2.194,.037,N(0,0,P)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const o=n.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",A0),o.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",A0);for(const h of[2.38,2.57,2.92])as(o,l,h,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const i=n.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",A0);for(const l of[.187,1.113,2.797,2.98])i.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])i.box(l,1.62,.086,.137,3.028,.173,"aged",A0);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;i.box(h,1.83,.203,.089,1.263,.076,"aged",X(A0,.74+s()*.273)),as(i,h,2.31,.25,.007)}const a=i.frame(.071,2.489,.215,N(-.157,0,.012));a.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),a.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)a.box(l*.966,-.107,.121,.077,.333,.031,"steel",yt),as(a,l*.966,-.048,.143,.014);for(const l of[-1,1])n.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const r=n.frame(-2.86,1.15,1.18);fc(r.frame(-1.379,.041,.14,N(P*.48,.537,-.17)),.732),uc(r.frame(1.143,.046,.223,N(P*.5,1.976,0)),.501);for(let l=0;l<4;l++)r.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",X(6648450,.74+.113*l),N(0,-.16+.052*l,0));for(const l of[-1,1])r.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),as(r,l*.722,.711,-.29,.013);In(n,-4.82,.156,1.73,.316,.551),In(n,-3.272,.139,2.912,.294,.594),In(n,-4.038,.139,2.858,.24,.487),ii(n,-.39,.147,-1.117,.812,.718,.671),Cd(n),Rd(n),mc(n,-1.435,.147,2.48,.48),mc(n,1.307,.143,-.334,-.32);const c=n.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),d=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+d,-.673),y(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])n.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])n.box(.765*l,2.926,3.216,.064,.579,.055,"steel",yt),as(n,.765*l,3.06,3.25,.024);gh(e,n.frame(0,2.815,3.337,N(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function un(n,e,t,s,o,i=1,a=.22){const r=ne(Math.round(e*3881+t*73)),c=Math.round(e/(i?.218:.289)),l=Math.ceil(t*1.7),h=e/2,d=(u,g,m)=>{const b=Math.pow(W(u),4.3),v=(h-a*h*g*g)*u,x=m*t*.5*(1-g),k=o*(.47*g+.53*g*g)+b*(.22+.44*(1-g)**3)*Math.min(e*.153,1.19);return y(v,s+k,x)},p=(u,g,m)=>d(u,g,m);for(const u of[1,-1]){n.frame(0,0,0,0).patch("roof",14409439,c,l,(k,z,j)=>j.copy(p(k*2-1,z,u)),e,t*.63,(k,z)=>.69+z*.14,u<0);const m=(k,z)=>p(k*2-1,z,u);n.patch("dark",16765872,20,6,(k,z,j)=>{j.copy(m(k,z)),j.y-=.115},e,t*.63,void 0,u>0);const b=[],v=[];for(let k=0;k<=c;k++){const z=k/c*2-1;b.push(p(z,0,u).add(y(0,-.125,0))),v.push(p(z,0,u).add(y(0,-.045,u*.027)))}n.tube(b,.099,"timber",14860695,6),n.tube(v,.073,"slab",5660778,6);const x=n.frame(0,0,0,0,0);for(let k=0;k<=c;k++){const z=k/c*2-1,j=k===0||k===c,M=j?.115:.061,q=X(j?7040623:6316645,.71+.55*r()),F=[],R=i?12:6,L=r()-.5;for(let V=0;V<=R;V++)F.push(p(z,V/R,u).add(y(.008*w(L*5+V*2),M*(.34+.199*L),.014*L)));const E=F[0].clone().add(y(.012*L,.007,u*(.141+.057*L)));if(F.unshift(E),x.tube(F,F.map((V,B)=>M*(B===0?1.12:B%2?.937:1.045)),j?"slab":"cap",q,i?7:5),i){const V=E.clone().add(y(0,0,u*.035));x.rod(E,V,M*1.14,M*1.17,"cap",q,9),x.rod(V,V.clone().add(y(0,0,u*.008)),M*.86,M*.86,"plain",X(4144957,.67+.46*r()),8);const B=V.clone().add(y(0,0,u*.016));if(x.rod(V,B,M*.374,M*.339,"cap",9602677,6),k>0){const K=p(z-1/c,0,u),_=[];for(let Y=0;Y<=4;Y++){const se=P*Y/4;_.push(K.clone().add(y(-.087*T(se),.008-.044*w(se),u*(.125+.03*L))))}x.tube(_,.014,"cap",X(7565676,.91+r()*.27),4)}}if(k%2===0){const V=p(z,0,u).add(y(0,-.191,-u*.038)),B=p(z,.46,u).add(y(0,-.192,0));x.rod(V,B,.057,.066,"wood",16041620,6)}}for(const k of[-1,1]){const z=[p(k,.28,u),p(k,.11,u),p(k,0,u),p(k,0,u).add(y(.096*k,.16,u*.14))];n.tube(z,[.117,.135,.15,.028],"slab",5858160,8),n.tube(z.map(j=>j.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const u=n.frame(0,0,0,0,0);for(const g of[-1,1]){const m=[];for(let b=0;b<=c;b+=2){const v=p(b/c*2-1,.028,g);m.push(v.clone().add(y(0,-.233,0)));const x=v.clone().add(y(0,-.21,-g*.26)),k=v.clone().add(y(0,-.217,g*.108));u.rod(x,k,.058,.063,"aged",16637370,6),u.rod(k,k.clone().add(y(0,0,.019*g)),.05,.05,"timber",12031593,6)}u.tube(m,.045,"aged",16237464,5)}}const f=[];for(let u=0;u<=22;u++)f.push(p(u/11-1,1,1).add(y(0,.092,0)));n.tube(f,.143,"slab",4805726,8),n.tube(f.map(u=>u.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const u of[-1,1]){const g=p(u,1,1);n.tube([g.clone().add(y(-.33*u,.099,0)),g.clone().add(y(0,.14,0)),g.clone().add(y(.25*u,.38,0)),g.clone().add(y(.3*u,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function ma(n,e,t,s,o,i,a,r){const c=n.frame(e,t,s);c.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),c.box(0,0,.085,o,i,.033,a?"paper":"plain",a?14258253:4536878);const l=r===0?16768951:14394226;for(const p of[-1,1])c.box(0,p*i*.5,.13,o+.27,.084,.15,"wood",l),c.box(p*o*.5,0,.12,.092,i,.126,"timber",l);const h=c.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(o/.38));for(let p=1;p<d;p++){const f=o*(p/d-.5);h.box(f,0,.133,p===d/2?.068:.032,i,.051,"wood",l)}for(const p of[-.35,-.22,.22,.35])h.box(0,i*p,.128,o,.029,.05,"wood",l);if(r===1&&o>1.2)for(const p of[-1,1])h.box(p*o*.24,0,.146,.33,.33,.018,"timber",16242859,N(0,0,P*.25))}function Bd(n,e,t,s){n.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const a=n.frame(i*.81,e,t+.09,0);a.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),a.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let r=1;r<=4;r++)a.box(-i*(.13+.107*r),1.74,.1,.045,.84,.065,"wood",o);for(const r of[.2,1.21,2.28])a.box(-i*.398,r,.077,.812,.1,.079,"wood",o);a.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),a.cyl(-i*.62,1.13,.16,.058,.08,"bronze",Ne),a.frame(-i*.62,1.078,.185,N(P/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Ne,10,4),n.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}n.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),n.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function R1(n,e,t,s,o){const i=n.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(y(0,-.68,.015),y(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const a of[-1,1])i.rod(y(0,-.43,.03),y(a*.43,.065,.06),.044,.074,"wood",15056273,6)}function bc(n,e,t,s,o,i,a){const r=t/2,c=r+.8,l=o===2?.82:1,h=e>8.4?4:3;n.box(0,s+1.39,0,e,2.76,t,"plaster",X(16774620,l)),n.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),n.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let f=0;f<h+1;f++){const u=(f/h-.5)*e;for(const g of[-1,1])n.box(u,s+1.43,g*r,.16,2.86,.17,"timber")}const d=e*.295;i?ma(n,0,s+1.46,r+.065,e*.25,1.6,!1,1):Bd(n,s,r+.027);for(const f of[-1,1]){ma(n,d*f,s+1.56,r+.006,e*.22,1.24,f>0||o===1,o);const u=n.frame(f*(e*.5+.01),s,0,f*P/2);u.box(0,1.38,0,.176,2.76,.15,"dark"),u.box(0,2.63,.035,t,.14,.13,"timber"),ma(u,-t*.23,1.56,.01,t*.26,1.02,!1,0),n.box(e*.34*f,s+1.38,-r,.12,2.76,.17,"dark")}ma(n.frame(0,0,0,P),0,s+1.57,r+.02,e*.29,1.15,!1,0),n.box(0,s+2.56,r+.06,e+.29,.18,.214,"dark"),n.box(0,s+2.68,-r,e+.35,.23,.28,"timber"),n.box(0,s+2.69,c,e+.34,.23,.235,"timber"),n.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const p=[-e*.49,-e*.157,e*.157,e*.49];for(const f of p)n.cyl(f,s+1.35,c,.113,2.76,"timber",16113605,10,.105),n.cyl(f,s+.14,c,.178,.31,"slab",13025453,8,.165),n.cyl(f,s+.36,c,.132,.114,"metal",yt,8),a&&R1(n,f,s+2.62,c,1);if(i===1){n.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const f of[.21,.87])n.box(0,s+f,c-.04,e+.12,.082,.118,"wood");for(let f=0;f<e/.36;f++)n.box(-e/2+.18+f*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(a||i===0)for(const f of[-1,1])xo(n,f*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function kh(n,e,t,s,o,i){const a=e*.5,r=t*.5;for(const c of[-1,1]){const l=(h,d)=>{const p=(1-Math.abs(h))*d;return y(c*a*(1-i*p*p),s+o*(.36*p+.61*p*p)+.01,h*r)};n.patch("dark",16311238,12,3,(h,d,p)=>p.copy(l(h*1.999-.999,d)),t,o,void 0,c===1);for(const h of[-1,1]){const d=Array.from({length:8},(p,f)=>l(h*(1-f/7),1));n.tube(d,.111,"wood",15584679,6)}n.box(a*c,s+.1,0,.21,.24,t+.24,"timber")}}function Vd(n,e,t){const{x:s,z:o,w:i,d:a,y:r,rot:c,type:l}=e,h=n.frame(s,r,o,c),d=Math.hypot(s,o)<21,p=l===1,f=a*.5+.77;h.box(0,-.81,.31,i+.52,2.14,a+1.63,"wall",14341578),h.box(0,.31,.31,i+.62,.16,a+1.74,"slab");for(let v=0;v<2;v++)h.box(0,.07+v*.133,f+1.13-v*.34,2.51,.18,.66,"granite",12631745);if(bc(h,i,a,.39,l,0,d),p){const v=h.frame(0,0,.18);un(v,i+1.61,a+2.75,3.13,.91,0,.13),h.box(0,3.64,0,i-.04,1.1,a-.04,"board"),bc(h.frame(0,0,.09),i-.37,a-.25,4.1,l,1,!1)}const u=p?6.8:3.13,g=1.7+.25*l+a*.044,m=h.frame(0,0,.29);kh(m,i-.068,a+.43,u-.012,g+.15,.18),un(m,i+1.75,a+2.89,u+.01,g,d?1:0,p?.23:.115);const b=t%2===0?1:-1;t%3===1?ln(h,b*i*.32,.39,f-.27,6):(wo(h,b*i*.31,.39,f-.16,.31,.63),bo(h,b*i*.39,.39,f-.27,.94,!0)),bo(h,-b*i*.33,.39,f-.18,.88,t%3===0),t%2===0&&ii(h,-b*i*.24,.39,f-.32,.5,.45,.47),l===1&&(h.box(-i*.24,u+1.47,-.6,.72,3,.72,"brick"),h.box(-i*.24,u+2.94,-.6,.86,.18,.86,"slab"))}function Gd(n,e,t){const s=n.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,a=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-a+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,h*a,o+.74,.28,.32,"timber");for(const d of[-o/2,-1.68,1.68,o/2])s.cyl(d,1.7,a*h,.138,3.18,"timber",15913143),s.cyl(d,.26,a*h,.226,.39,"slab",dh,8,.199),R1(s,d,3.1,a*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,i+.8,"dark");kh(s,o,i,3.16,2.4,.18),un(s,o+2.12,i+2.26,3.23,2.32,1,.14),Dd(s,t),Ed(s,t);const r=ne(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.307,.997,0),y(-.71,1.058,0),.095,.021,"steel",6841960,16),c.box(.06,1.1017,0,.742,.0195,.311,"glint",8223352);for(const h of[-1,1]){c.box(.06,1.097,h*.154,.74,.013,.013,"metal",6841957,N(P/4));for(const d of[-.26,.374])c.cyl(d,1.111,h*.118,.013,.001,"metal",4538169,12),c.cyl(d,1.111,h*.118,.008,.0016,"steel",6578007,6)}Td(c),wo(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])l.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)fh(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),ii(l,.86,.119,0),ln(s,-3.65,.13,2.35,6),ln(s,-4.64,.13,2.43,4),wo(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=U*h/7;s.rod(y(-2.55+.1*w(d),.3,3.7+.1*T(d)),y(-2.55+.48*w(d),1.29+r()*.52,3.7+.48*T(d)),.023,.016,"metal",yt,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),xo(s,-1.31,2.61,3.28,.72),xo(s,1.28,2.61,3.28,.72)}function zh(n,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const a=i*e*.5;n.box(a,.13,0,.623,.43,.788,"granite"),n.box(a,.48,0,.56,.344,.646,"wall"),n.box(a,.721,0,.62,.14,.72,"granite"),n.cyl(a,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const r of[.87,1.13,t-.56])n.cyl(a,r,0,.186,.085,"metal",yt);R1(n,a,t,0,i),n.rod(y(a,t-1,0),y(a-i*.69,t-.28,0),.08,.079,"wood"),s||xo(n,a-i*.43,t-.99,.3,.91,!0)}if(n.box(0,t-.29,0,e+1.05,.23,.355,"wood"),n.box(0,t+.036,0,e+1.37,.22,.37,"timber"),n.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Ne),!s){n.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])n.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",Ne);for(const i of[-1,1])n.box(i*e*.277,t-.355,.247,.254,.254,.06,"bronze",Ne,N(0,0,.785))}un(n,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function Hd(n,e,t){const s=new it;for(const[o,i]of Us.entries())if(i.type===3){Gd(s,i,n);const a=s.frame(i.x,i.y,i.z,i.rot),r=(c,l,h,d,p)=>{const f=a.point(c,0,l);t.box(f.x,f.z,i.y-.15,h,d,p+.15,i.rot)};r(0,-1.84,i.w,2.4,3.23),r(3.34,.44,3.06,4.22,3),r(-3.23,1.22,4.04,4.82,1.87),r(-.38,2.17,1.04,1.68,.75),r(.373,.94,1.814,.852,1.68),r(2.47,4,.78,.72,1.12),r(4.18,4.03,1,.95,.73),r(-2.55,3.7,.91,.91,1.5);for(const c of[-i.w/2,-1.68,1.68,i.w/2])r(c,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{Vd(s,i,o);const a=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(a.x,a.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(n,e,"石井村")}const go=12499372,$a=10198164;function Ud(n){n.box(0,.013,0,.48,.249,.48,"slab",go),n.box(0,.195,0,.413,.13,.413,"granite",10394767),n.box(0,.66,0,.328,.86,.329,"granite",13092026),n.box(0,1.053,0,.383,.112,.388,"slab",$a),n.box(0,1.148,0,.454,.1,.46,"granite",go),n.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),n.ball(0,1.293,0,.138,.113,.138,"granite",go,9)}function Wd(n,e,t,s){const o=ne(703),i=e[0].clone().lerp(e[e.length-1],.5),a=e[0].distanceTo(i),r=Ge(e[0].z-i.z,i.x-e[0].x),c=n.frame(i.x,0,i.z,r),l=f=>{const u=c.point(D(f,-a,a),0,0);return ct(u.x,u.z).y},h=(f,u,g)=>y((6.53+.63*u)*T(f),6.472+(3.88+.689*u)*w(f),g),d=23;for(let f=0;f<d;f++){const u=P*f/d+.0013,g=P*(f+1)/d-.0013,m=X(12435122,.68+o()*.37),b=t-.047+o()*.03;c.panel(h(u,0,-b),h(u,0,b),h(g,0,b),h(g,0,-b),"granite",X(m,.42));for(const v of[-1,1]){const x=b*v,k=h(u,1,x),z=h(g,1,x);c.panel(h(u,0,x),k,z,h(g,0,x),"granite",m);const j=l(k.x),M=l(z.x),q=v*(t-.19);c.panel(y(k.x,k.y-.07,q),y(z.x,z.y-.07,q),y(z.x,M-.22,q),y(k.x,j-.22,q),"brick",X(12236460,.7+o()*.2)),c.panel(k,z,y(z.x,z.y,q),y(k.x,k.y,q),"moss",10724476),o()<.58&&c.ball(k.x,k.y,x,.35,.11+.12*o(),.14,"moss",9020002,7,N(.02,.11,(u-P/2)*.52))}}for(const f of[-1,1]){c.box(f*(a+7.02)/2,7.41,0,a-7.02,3.99,2*t-.27,"wall",10264214),c.box(f*(a+.82),7.69,0,1.77,3.31,t*2-.23,"brick",$a);for(const u of[-1,1])c.box(f*7.56,7.14,u*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(f*7.5,7.89,u*(t-.184),1.56,.21,.61,"slab",go)}const p=34;for(let f=0;f<p;f++){const u=((f+.5)/p-.5)*2*a,g=l(u),m=2*a/p,b=c.point(u,g,0);s.tread(b.x,b.z,g+.009,m,t*2-.07,r);const v=.39+o()*.24,x=t*2-.069;c.box(u,g-.249,0,m+.004,.21,x-.14,"brick",$a);for(const k of[-1,1]){const z=x*(k<0?v:1-v)-.012;c.box(u,g-.112,k*(x-z)*.5,m-.008,.242,z,"slab",X(13289398,.82+o()*.26)),c.box(u,g+.04,k*(t-.155),m-.014,.378,.35,"granite",X(13157302,.8+o()*.28))}}for(const f of[-1,1]){const u=f*(t-.159);for(let g=0;g<=8;g++){const m=(g/4-1)*a,b=l(m);if(Ud(c.frame(m,b,u)),g>0){const v=m-a/4,x=l(v),k=(v+m)*.5,z=c.frame(k,(x+b)/2,u,N(0,0,Ge(b-x,m-v))),j=oe(m-v,b-x);z.box(0,.819,0,j,.192,.182,"granite",go),z.box(0,.906,0,j,.069,.207,"slab",14209989),z.box(0,.287,0,j,.148,.183,"granite",go);for(let M=-1;M<=1;M++)z.box(M*.49,.53,0,.117,.43,.123,"granite",$a)}}}}function F0(n,e){const t=n[H(0,e-1)],s=n[J(n.length-1,e+1)],o=Ge(t.z-s.z,s.x-t.x),i=n[e];return{p:i,rot:o,d:y(w(o),0,T(o)),at:(a,r=0)=>y(i.x+a*w(o),i.y+r,i.z+a*T(o))}}function jo(n,e,t,s,o=.13,i=4){for(let a=0;a<i;a++)n.ring(e,t+a*.032,s,o,o,.021,"fiber",X(12952689,.75+.22*T(a*3)),9,4)}function Od(n,e,t,s,o){const i=s==="rope",a=s==="board",r=!i&&!a,c=ne(i?655:352),l=e.length-1,h=e.slice(1).reduce((g,m,b)=>g+m.distanceTo(e[b]),0),d=Math.round(h/(r?.329:i?.298:.314)),p=(g,m)=>{const b=D(g/d)*l,v=J(l-1,Math.floor(b));return F0(e,v).at(m).lerp(F0(e,v+1).at(m),b-v)};for(let g=0;g<d;g++){const m=i?.112:.145,b=t+c()*.119,v=t+c()*.112,x=i?.058:.009,k=[p(g+x,-b),p(g+1-x,-b),p(g+1-x,v),p(g+x,v)],z=c()*.015;k.forEach(q=>q.y+=z);const j=k.map(q=>q.clone().add(y(0,-m,0))),M=X(i?14337181:14927512,.66+.48*c());n.panel(k[3],k[0],k[1],k[2],"wood",M),n.panel(j[0],j[3],j[2],j[1],"timber",M);for(let q=0;q<4;q++){const F=(q+1)%4;n.panel(j[q],j[F],k[F],k[q],"wood",X(M,.75))}if(!i)for(const q of[-1,1]){const F=p(g+.48,q*(t-.34));n.cyl(F.x,F.y+z+.005,F.z,.024,.012,"metal",yt,6)}}const f=i?2:r?4:5,u=Array.from(new Set([...Array.from({length:Math.floor(l/f)+1},(g,m)=>m*f),l]));for(const g of[-1,1]){const m=(t-.131)*g;if(i){for(const b of[m,m*.44])n.tube(e.map((v,x)=>F0(e,x).at(b,-.179)),.092,"fiber",9532242,8);for(const b of[1.09,.52])for(let v=0;v<(b>1?3:1);v++)n.tube(e.map((x,k)=>{const z=b+1.17*(W(k/l-.5)*2)**5;return F0(e,k).at(m*1.07+.032*T(v*U/3+k*1.6),z+.032*w(v*U/3+k*1.6))}),b>1?.036:.021,"fiber",v===1?9990473:13281658,6)}else for(const b of[m,m*.49])n.tube(e.map((v,x)=>F0(e,x).at(b,-.27)),.157,"timber",12952958,8);for(let b=0;b<u.length;b++){const v=u[b],x=F0(e,v),k=n.frame(x.p.x,x.p.y,x.p.z,x.rot);if(i){const z=1.09+1.17*(W(v/l-.5)*2)**5;k.rod(y(0,-.242,m),y(0,z+.043,m*1.07),.028,.026,"fiber",12096874,7),jo(k,0,z-.04,m*1.07,.069,3),jo(k,0,-.224,m,.104,3),b%7===0&&v>3&&v<l-4&&k.frame(0,z-.116,m*1.07).patch("linen",10893344,3,8,(M,q,F)=>F.set((M-.5)*.15+.21*q,-q*.42,q*.14+.024*w(q*7)),.15,.41)}else{if(g===1&&(k.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),a&&(k.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),k.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),k.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),r&&v>0&&v<l&&(k.cyl(0,-2.21,m,.167,4.25,"wood",13020290,9),k.cyl(0,-2.255,m,.182,.53,"timber",6051912,9),k.rod(y(0,-.34,m),y(0,-2.29,-m),.077,.084,"timber",15843971,7)),k.box(0,.323,m,.177,1.798,.177,"wood",X(15980473,.86+.14*c())),k.box(0,1.211,m,.214,.085,.203,"timber",14268296),jo(k,0,.872,m,.124,5),jo(k,0,.056,m,.117,3),b){const z=F0(e,u[b-1]);for(const j of[.489,.989])n.rod(z.at(m,j),x.at(m,j),j<.5?.057:.084,j<.5?.058:.081,"wood",14859667,8)}a&&g===1&&b%10===3&&(k.cyl(0,1.73,m,.072,1.89,"wood",13151873,9),k.rod(y(0,2.56,m+.33),y(0,2.56,m-.63),.049,.054,"wood"),xo(k,0,2.026,m-.397,.74,!0))}}}if(i)for(const g of[0,l]){const m=F0(e,g),b=n.frame(m.p.x,m.p.y,m.p.z,m.rot);zh(b.frame(0,-.088,0,P/2),t*2+.07,3.86,!0);for(const v of[-1,1]){const x=v*(t+.036);jo(b,0,1.932,x,.179,9);const k=m.at(x);o.disk(k.x,k.z,.25,k.y-.35,4);const z=g?1:-1;b.cyl(z*1.9,.52,x*1.72,.157,1.48,"wood",14730904,8),jo(b,z*1.9,1,x*1.72,.164),b.rod(y(0,2.14,x),y(z*1.9,1.06,x*1.72),.049,.055,"fiber",12098415)}}}function Nd(n,e){const t=ne(990);for(const s of oi){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=ms(s,s.name==="north"?.54:.486);for(let i=1;i<o.length-1;i++){const a=o[i],{x:r,z:c}=a;if(oe(r,c)<17.6||ct(r,c,.55))continue;const l=(o[i+1].y-o[i-1].y)*.5;if(W(l)<.065&&Te(r*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&r<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const h=ue(r,c),d=F0(o,i).rot,p=n.get(r,c).frame(r,h,c,d),f=s.width*(.83+t()*.085),u=(a.distanceTo(o[i-1])+a.distanceTo(o[i+1]))*.5,g=t()>.58?1:t()*.97-.49;for(const[m,b]of[[-1,g],[g,1]]){if(m===b)continue;const v=X(13618878,.72+.35*t()),x=f*(b-m),k=f*(b+m)*.5,z=.297+t()*.06,j=p.point(0,-.115+z*.5,k);p.box(0,-.115,k,u+.056,z,x-.013,"slab",v,N(t()*.01,0,l*.052)),e.tread(j.x,j.z,j.y,u+.056,x,d)}if(i%3===0&&s.name==="north")for(const m of[-1,1])p.box(0,.027,m*(f+.12),u*2.68,.31,.292,"granite",X(11316898,.69+t()*.34),N(.04,0,Ge(l,u)))}}}function Qd(n,e,t){const s=new it;for(const{name:a,path:r,w:c}of T1){a==="stone"?Wd(s,r,c,t):Od(s,r,c,a,t);for(const l of[-1,1]){const h=l*(c-.138);for(let d=0;d<r.length-1;d++)t.wall(F0(r,d).at(h),F0(r,d+1).at(h),.202,1.14)}s.finish(n,e,"山径 · "+a)}const o=s.frame(da.x,ue(da.x,da.z)-.118,da.z,.281);zh(o,6.19,4.86),gh(n,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const a of[-1,1]){const r=o.point(a*3.095,0,0);t.disk(r.x,r.z,.429,r.y-.48,5.45);const c=o.frame(a*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",go)}s.finish(n,e,"山门");const i=new Hl(42);Nd(i,t),i.finish(n,e,"青石阶")}function gc(n,e,t,s,o,i,a,r,c,l){const h=n.frame(e.x,e.y,e.z,N(s,t,o),5),d=.22+.11*T(c);h.patch("vines",X(r,.88+.19*w(c)),l?8:4,l?7:5,(p,f,u)=>{const g=p*2-1,m=W(g),b=Math.pow(H(.002,w(f*P)),l?.45:.65),v=l?.87+.13*T((f-.3)*P*5.92):.95+.05*T(13*f),x=g*a*b*v*(l?1.29-.66*f:.9+.27*f),k=i*(d*w(P*f)-.11*f*f+.12*m*b+.058*w(c+6.12*f)*g),z=i*(f+(l?.133:.053)*m*b*(1.41*f-.91)+.05*g*b);u.set(x,k,z)},1,1,(p,f)=>(.61+.47*f)*(.83+.27*W(2*p-1)+.34*+(p===.5)),!0),h.shape("vines").fasten(h.at,i,4)}function Id(n,e,t,s){const o=n.frame(e.x,e.y,e.z,N(.19*T(t),t,.12*w(t))),i=.63+s*.55;o.tube([y(),y(.013*i,-.06*i,0),y(0,-.102*i,.01*i)],[.009,.01,.016],"wood",8623171,6),o.loft([[-.374,.006],[-.364,.048],[-.334,.073],[-.3,.08],[-.26,.066],[-.211,.037],[-.18,.046],[-.15,.051],[-.126,.046],[-.105,.021],[-.101,.007]].map(([a,r])=>[a*i,r*i,r*i,a*a*.17*i,.011*i]),"produce",s<.68?9938249:14520633,12,(a,r,c)=>(a.x+=.003*w(r*7),(.788+.258*T(r*5)*T(r*3))*(c<2?.84:1))),o.ball(.023*i,-.374*i,.01*i,.013,.006,.012,"dark",9269821,5)}function Yd(n,e,t,s){const o=n.frame(e.x,e.y,e.z,N(-.44,t,.3));for(let i=0;i<5;i++){const a=i*U/5;o.ball(s*.031*T(a),s*.031*w(a),.015,s*.031,s*.021,.018,"plain",i%2?16438650:15840047,5,N(0,0,a))}o.ball(0,0,.017,.018,.016,.022,"plain",13397011,6)}function $d(n,e,t,s){const o=ne(s),i=Math.floor(e/.56),a=[7244602,8425556,5668929,2639910,6717499];for(let l=0;l<i;l++){const h=-e*.5+.44+l*.55;n.box(h,.131,0,.35,.1,t-.23,"bark",8611922);for(let d=0;d<Math.floor(t/.62);d++){const p=-t/2+.43+d*.58,f=.176+o()*.141;for(let u=0;u<8;u++){const g=2.397*u+o()*.4;gc(n,y(h,.18,p),g,-.17-u*.179,o()*.34-.17,f*(1.06-.045*u),f*(.226+o()*.16),u>5?10137427:a[Math.floor(o()*5)],g+l,!1)}}}const r=n.frame(0,0,-t*.28);for(const l of[-.48,-.19,.19,.48]){r.cyl(l*e,1,0,.04,2.36,"wood",15849620,8,.031);for(let h=0;h<7;h++)r.cyl(l*e,.29*h+.224,0,.042,.015,"dark",14794113,8)}for(const l of[.83,1.43,2.03]){r.rod(y(-e*.54,l,0),y(e*.54,l,0),.034,.035,"wood");for(const h of[-.48,-.19,.19,.48]){r.ring(h*e,l+.04,0,.044,.044,.01,"fiber",13611125,8,4),r.ring(h*e,l-.04,0,.044,.044,.01,"fiber",12031852,8,4);for(const d of[-1,1])r.rod(y(h*e-.05,l+.054*d,.034),y(h*e+.05,l-.055*d,.034),.01,.011,"fiber",12098152,5)}}const c=Math.max(6,Math.round(e/.417));for(let l=0;l<c;l++){const h=e*((l+.5+o()*.28)/c-.5),d=[],p=o()>.5?1:-1,f=U*o();for(let m=0;m<20;m++){const b=J(1,m/15),v=C(.184,2.092,b)+.052*w(m*1.13+f),x=h+.121*w(f+m*.46)+.036*T(m*1.496)+p*.079*H(m-15,0),k=.049*w(f+m*.83)+.035,z=y(x,v,k);if(d.push(z),m<3||m>5&&m<13&&o()<.36)continue;const j=o()>.38?1:-1,M=m*2.395+f,q=z.clone().add(y(.128*T(M),.03+o()*.074,j*(.07+.074*o())));r.tube([z,q],[.007,.0039],"plain",7504949,4);const F=.145+o()*.183;if(gc(r,q,(j>0?0:P)+.83*T(M),o()*.76+.34,.56*w(M),F,F*(.43+o()*.24),a[Math.floor(o()*a.length)],M,!0),o()<.142&&Yd(r,q,M,.54+o()*.46),m===6||m===15){const R=[];for(let L=0;L<17;L++){const E=U*L/7,V=.024-L*83e-5;R.push(z.clone().add(y(p*L*.011,.11*L/16+V*w(E),V*T(E))))}r.tube(R,.0021,"plain",9935672,3)}}if(r.tube(d,d.map((m,b)=>.014-53e-5*b),"plain",6910005,5),l%3===1)continue;const u=d[9+Math.round(o()*8)],g=u.clone().add(y(.072,-.043,.136));r.tube([u,g],[.008,.011],"plain",7901489,5),Id(r,g,l*.63,o())}}function pi(n,e,t,s,o,i,a,r,c,l,h=.013){const d=ne(l);n.shape(r);for(let p=0;p<i;p++){const f=U*(p+a)/i+.004/e,u=U*(p+a+1)/i-.004/e,g=X(c,.67+d()*.562),m=(d()-.5)*(r==="wellstone"?.041:.014),b=e+m*(r==="wellstone"?1.83:1),v=s+o+m,x=(q,F,R)=>y(w(q)*F,R+w(q*42.7+a)*.004,T(q)*F),k=q=>[[f+q/e,t+q],[f+q/e,b-q],[u-q/e,b-q],[u-q/e,t+q]],z=[k(.003),k(.003),k(h)],j=[s,v-h,v];for(let q=0;q<4;q++){const F=(q+1)%4;for(let R=0;R<2;R++){const L=(E,V)=>x(z[V][E][0],z[V][E][1],j[V]);n.panel(L(q,R),L(F,R),L(F,R+1),L(q,R+1),r,g,void 0,void 0,R===0?.82:.96)}}const M=z[2].map(([q,F])=>x(q,F,v));n.panel(M[0],M[1],M[2],M[3],r,g)}}function Kd(n){const e=n.frame(0,12,0),t=[12039848,11249305,12106156,11250085];for(let o=0;o<6;o++)pi(e,1.5-(o-2)*.035,1.081,-.83+o*.28,.284,14+o%3,.61*(o%2),"wellstone",t[o%4],180+o,.026);pi(e,1.55,1.035,.839,.208,17,.25,"wellstone",13158330,91,.029),pi(e,1.596,1.48,-.018,.148,17,.25,"wellstone",11316377,32,.021),e.cyl(0,.075,0,1.338,1.7,"brick",6379853,28,1.31,!1),e.cyl(0,-2.15,0,1.163,2.66,"brick",4607043,32,1.111,!1),e.cyl(0,-2.78,0,1.14,.03,"metal",869969,32);for(const o of[-1,1]){const i=1.32*o;e.box(i,1.698,0,.154,2.07,.171,"wood",10056792),e.box(i,1.68,0,.177,2.022,.152,"wood",11834992),e.box(i,1.073,0,.215,.194,.211,"metal",yt),e.box(i,2.61,0,.202,.059,.21,"metal",yt);for(let a=0;a<6;a++)e.ring(i,2.185+a*.03,0,.137,.127,.016,"fiber",12822131,10,4);e.rod(y(i,2.068,0),y(i,.978,-.611),.062,.079,"wood",12690812,7),e.rod(y(i,2.068,0),y(i,.978,.611),.062,.079,"wood",13413758,7),e.rod(y(i*.95,2.46,0),y(i*1.1,2.46,0),.129,.127,"metal",yt,11)}e.rod(y(-1.65,2.46,0),y(1.74,2.46,0),.089,.089,"timber",14797219,14),e.rod(y(-.53,2.46,0),y(.53,2.46,0),.16,.16,"wood",10978921,16),e.box(1.69,2.666,0,.105,.63,.103,"timber",15255688,N(-.28,0,0)),e.rod(y(1.69,2.94,-.056),y(2.005,2.94,-.056),.052,.061,"wood");for(let o=0;o<=15;o++)e.frame(-.451+.059*o,2.46,0,N(0,0,P*.5)).ring(0,0,0,.166,.166,.035,"fiber",X(14464122,.83+.145*w(o*4)),18,6);F1(e,y(.084,2.466,.168),y(.084,1.418,.168),.019,12),e.frame(.084,1.374,.168,N(P*.5,.17,0)).ring(0,0,0,.03,.061,.013,"fiber",11704418,16);const s=ne(63);for(let o=0;o<53;o++){const i=U*s(),a=T(i)*1.491,r=w(i)*1.491;(s()<.51||r<.1)&&e.ball(a,.09+s()*.11,r,.05+s()*.094,.02+s()*.1,.081,"moss",11385969,7)}for(let o=0;o<7;o++)pi(e,2.14+o*.58,1.56+o*.58,-.036,.088-o*.0047,22+5*o,o%2*.5,"flagstone",o===5?12039852:13288885,o*47,.012);pi(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let o=0;o<144;o++){const i=U*s(),a=1.51+s()**1.71*.33,r=T(i)*a,c=w(i)*a,l=.023+s()**2*.105;e.ball(r,.039+s()*.046,c,l,l*(.28+s()*.34),l*.78,"moss",X(12632965,.52+s()*.7),5)}}function vc(n,e,t,s,o,i,a,r){const c=n.frame(e,i,t,a),l=ne(yc(e,t));r.box(e,t,i-.18,s,o,.93,a,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let h=0;h<4;h++){const d=c.frame(0,0,0,h*P/2),p=h%2===0?s:o,f=h%2===0?o:s;d.box(0,.13,f/2,p+.12,.23,.131,"wood",14003840);for(const g of[.41,.66])d.rod(y(-p*.53,g,f*.5),y(p*.53,g+.022,f*.5),.027,.031,"wood");const u=Math.ceil(p/.6);for(let g=0;g<=u;g++){const m=(g/u-.5)*p;d.cyl(m,.42,f*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const b of[.42,.67])d.cyl(m,b,f*.5,.059,.06,"fiber",14463355,6)}}$d(c,s,o,yc(e,t))}function yc(n,e){return Math.floor(n*1241+e*291)}function _d(n,e,t,s,o){const i=n.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const h of[-1,1])for(const d of[-1,1])i.box(h*1.24,.49,d*.419,.12,.96,.12,"timber"),d<0&&i.cyl(h*1.31,1.15,d*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber");const a=(h,d,p)=>{const f=.049*(1-(h*2-1)**2);return p.set((h-.5)*3.13,2.344-d*.302+.014*T(h*26)-f-.069*w(d*P),-.71+d*1.51)},r=i.frame(0,0,0,0,5);for(const h of[-1,1]){const d=y(1.411*h,2.047,.8),p=y(h*1.31,2.28,-.5);i.rod(p,d,.039,.034,"wood",14663818,8),i.rod(y(h*1.31,1.482,-.5),y(h*1.372,2.11,.294),.024,.03,"wood",14333569,7),i.cyl(h*1.31,2.264,-.5,.073,.11,"fiber",13144665),i.rod(d,y(h*1.527,2.013,.8),.041,.044,"dark",15515266,8),F1(i,y(h*1.35,1.966,.78),y(h*1.313,1.251,-.492),.007,5)}i.rod(y(-1.53,1.992,.779),y(1.53,1.992,.779),.03,.03,"wood",11903082,9);const c=10644290;i.patch("linen",c,27,11,a,3.13,1.58,(h,d)=>.721+.092*T(h*23)+.193*d);for(let h=0;h<11;h++){const d=r.frame(0,0,0),p=h/11,f=h===0||h===10;d.patch("awning",f?5456685:X(c,.75+.165*T(h)),10,8,(u,g,m)=>{a(p+u/11,1,m),m.y-=g*(.121+.05*w(P*u)+.012*T(h*7.35)),m.z+=g*(.036*w(2.71*u+h*2.47)+.033)},.282,.184,(u,g)=>g===.75?1.91:g===.875?.53:.83+.18*g),d.shape("awning").drape(11,.176)}const l=ne(14523);for(const h of[-1.33,1.28]){const d=y(h,1.987,.292),p=.45+.08*l();i.rod(d,d.clone().add(y(0,-p,0)),.005,.006,"fiber");for(let f=0;f<18;f++){const u=f*2.39,g=p*f/18,m=.84+l()*.43,b=d.clone().add(y(.04*T(u),-g,.04*w(u)));i.rod(d.clone().add(y(0,-g+.037,0)),b,.006,.005,"wood",9996354,4,!1);const v=X(l()<.77?11874844:8270357,.713+.43*l()),x=[b,b.clone().add(y(.03*T(u),-.037*m,.03*w(u))),b.clone().add(y(.051*T(u),-.084*m,.054*w(u))),b.clone().add(y(.047*T(u),-.14*m,.049*w(u)))];i.tube(x,[.009,.02,.014,.0022],"produce",v,6)}}Ya(i,-.9,.98,.11,.36,.16,10364434),Ya(i,.01,.98,.08,.36,.14,15840574),Ya(i,.913,.98,.1,.36,.24,7310134),ii(i,-.73,0,.1),bo(i,.47,0,.091,1.24,!0),wo(i,1.76,0,.14,.36,.86)}function Xd(n,e,t){const s=new it;Kd(s),t.finish=(f,u)=>{const g=oe(f,u);return g>=1.56&&g<6.2?12.052-Math.floor((g-1.56)/.58)*.0047:g>6.42&&g<6.79?12.036:t.support(f,u)},t.disk(0,0,1.56,11.68,1.41,!1);for(const f of[-1,1])t.disk(f*1.32,0,.122,12,2.6,!1);vc(s,-9.5,2.36,4.11,2.82,12,-.34,t),vc(s,12.67,5.55,3.45,2.48,12,.31,t),_d(s,-7.66,-6.41,.17,t),Hn(s,-11.17,-3.25,12,2.91,1.93,1.27),Hn(s,20.26,-.12,11.92,2.88,1.95,-.32),Hn(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);ln(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),ii(s,14.04,12,-4.71,.87,.55,.72),bo(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);wo(i,0,0,0,.47,.83),wo(i,.22,0,.77,.35,.64),Ya(i,0,.846,0,.39,.159,15649925);const a=s.frame(-4.23,12,9.19,-.29);a.box(0,.537,0,1.09,.15,1.49,"board");for(const f of[-1,1]){const u=a.frame(f*.666,.5,0,N(0,0,P*.5));u.cyl(0,0,0,.112,.281,"wood",14925966),u.ring(0,0,0,.484,.484,.049,"wood",13150337),u.ring(0,0,0,.524,.524,.021,"metal",yt);for(let g=0;g<6;g++){const m=g*P/6,b=w(m)*.47,v=T(m)*.47;u.rod(y(-b,0,-v),y(b,0,v),.017,.016,"wood")}a.rod(y(.379*f,.5,-.667),y(.44*f,.22,2.23),.046,.04,"wood"),a.box(f*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),a.box(0,.757,-.692,1.08,.39,.072,"wood"),a.box(0,.737,.692,1.08,.32,.072,"wood"),bo(a,-.21,.61,-.284,.9,!0),bo(a,.23,.61,-.231,.798,!0);const r=s.frame(7.21,12,4.64,1.11);for(const f of[-1,1])r.box(.92*f,.27,0,.22,.56,.56,"slab");r.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[f,u,g]of c){const m=ue(f,u);if(t.blocked(f,u,m+.2,.33,2.8)||oe(f,u)>12&&Pe(f,u)>.27)continue;const b=s.frame(f,m,u,g);b.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),b.box(0,1.42,0,.146,2.81,.156,"timber",14269843),b.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),b.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),b.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let v=0;v<4;v++)b.ring(0,2.47+v*.031,0,.102,.099,.016,"fiber",13478512,7,4);xo(b,.565,2.096,0,.806,oe(f,u)>27),t.disk(f,u,.168,m-.12,2.96)}const l=ne(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function p(f,u){const g=X(d[Math.floor(l()*d.length)],.67+l()*.59),m=f.shape("plain"),b=f.push(m,0,.004,0,.5,.5,g,.75);for(let v=0;v<=20;v++){const x=v===20?0:v,k=x<19?(x-9)*.243:P,z=u*(x===19?.17:x%4===1?1-W(x-9)*.04:x%2===0?.64-W(x-9)*.032:.256),j=w(k)*z,M=T(k)*z,q=f.push(m,j,.003+W(j)*.13+M*.051,M,j/u,M/u,g,v%2===0?.72:1.16);v&&m.idx.push(b,q-1,q)}}for(let f=0;f<101;f++){const u=U*l(),g=1.074+.429*l();w(u)<-.53&&l()>.32||p(h.frame(T(u)*g,13.064+l()*.008,w(u)*g,l()*U),.038+.054*l())}s.finish(n,e,"古井 · 村心广场")}const xc=[16449515,15988713,15268588,14938054,15924692],s1=(n,e)=>n<-35&&e>-14&&n>-123&&e<79,o1=(n,e)=>n>28&&e<23&&n<132&&e>-70,Sh=(n,e)=>n>23&&n<88&&e>19&&e<86;class Mh extends Y0{directions=[];kinds=[];branch(e,t,s,o,i,a,r,c=0,l=.72){const h=y().crossVectors(t,Math.abs(t.y)>.92?y(0,0,1):y(0,1,0)).normalize();h.applyAxisAngle(t,s);const d=h.clone().cross(t).normalize();d.y<0&&d.negate();const p=this.start,f=c?2:1;for(let u=0;u<=f;u++)for(let g=0;g<=f;g++){const m=g/f,b=u/f,v=m-.5,x=e.clone().addScaledVector(h,v*o).addScaledVector(t,b*i);x.y-=b*b*.23*i+v*v*.25*o;const k=C(l,1.16,b);this.vertex(x.x,x.y,x.z,m,b,r,k);const z=d.clone().addScaledVector(h,v*.69).addScaledVector(t,.18+b*.32);if(z.y+=.76,z.normalize(),this.directions.push(z.x,z.y,z.z),this.kinds.push(a,b*(.13+.045*i)),g&&u){const j=p+u*(f+1)+g;this.quad(j-f-2,j-f-1,j,j-1)}}}geometry(){const e=super.geometry();return e.setAttribute("normal",Je(this.directions,3)),e.setAttribute("kind",Je(this.kinds,2)),e}}function Zd(n,e,t=0){const s=ne(e),o=(M,q)=>C(M,q,s()),i=new it,a=new Mh,r=new it,c=n==="pine",l=n==="cherry",h=l||n==="maple",d=c?2:l?5:h?4:s()>.5?0:1,p=c?"pine":"bark",f=c?15202014:h?16777215:xc[Se(s()*xc.length)],u=X(f,c?.89:l?1.13:h?.91:.86),g=h?13022887:15391683,m=(M,q,F)=>i.tube(M,q,p,g,F),b=o(.45,1.75)*(h?1.32:1),v=o(-.85,.85),x=[y(0,-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+b*.4,2.9,.02),y(b*.15,4.36,v*.4),y(b*.93,5.34,v*.75),y(b,6.4,v),y(b*.74,7.3,v*1.3)],k=[.7,.59,.39,.34,.305,.249,.168,.094,.022].map(M=>M*(h?1.45:c?.77:1));if(m(x,k,t?13:7),r.tube([x[0],x[2],x[4],x[6],x[8]],k.filter((M,q)=>!(q%2)),p,g,5),t)for(let M=0;M<9;M++){const q=M*U/9,F=T(q),R=w(q);m([y(F*.18,1.3,R*.18),y(F*.35,.57,R*.35),y(F*.89,.18,R*.89),y(F*1.74,-.03,R*1.74),y(F*2.2,-.15,R*2.2)],[.18,.25,.23,.12,.009],8)}const z=t?12:c?7:6;function j(M,q,F,R){const L=R?12:c?5:6;for(let E=0;E<L;E++){const V=q+E*2.4+o(-.32,.32),B=c?o(.06,.74):o(.02,1.14),K=y(T(V),B,w(V)).normalize(),_=M.clone().addScaledVector(K,-F*o(.04,.38));_.y+=o(-.16,.21)*F,a.branch(_,K,o(-1.38,1.38),F*o(1.02,1.56),F*o(.89,1.42),d,X(u,o(.69,1.13)),R?1:0)}}for(let M=0;M<z;M++){const q=M/(z-1),F=2.77+q*4.37+o(-.18,.18),R=x.findIndex(Q=>Q.y>F),L=x[R-1].clone().lerp(x[R],D((F-x[R-1].y)/(x[R].y-x[R-1].y))),E=M*2.41+o(-.45,.45),V=T(E),B=w(E),K=o(.5,1.3)*(c?.67:1.44),_=o(2.6,3.99)*(1-q*.55)*(h?1.38:1),Y=L.clone().add(y(V*_*.37,.23*K+o(-.21,.13),B*_*.37)),se=L.clone().add(y(V*_*.74-B*.27,K*.42,B*_*.74+V*.27)),A=L.clone().add(y(V*_,K,B*_)),G=k[R-1]*(t?.47:.54);r.tube([L,se,A],[G,G*.51,.018],p,g,3),m([L,Y,se,A],[G,G*.67,G*.42,.013],t?8:4);const O=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);j(A,E,O,!!t);for(const Q of[-1,1]){const ee=Q===-1?Y:se,$=E+Q*o(.72,1.3),I=ee.clone().add(y(T($)*_*.43,o(.35,1.02),w($)*_*.43));if((t||Q===-1)&&(m([ee,ee.clone().lerp(I,.57).add(y(.02,-.12,0)),I],[G*.59,G*.31,.011],t?6:4),j(I,$,O*.82,!!t)),t){const ce=se.clone().lerp(A,.69).add(y(T($)*1.17,.42,w($)*1.17));m([se,se.clone().lerp(ce,.51),ce],[.048,.028,.005],4),j(ce,$,O*.61,!1)}}}return j(x[8],0,1.87,!!t),{low:r.shape(p).geometry(),stem:i.shape(p).geometry(),leaf:a.geometry(),bark:p}}function Jd(n){const e=ne(n),t=new it,s=new Mh,o=new it;for(let i=0;i<8;i++){const a=U*i/8,r=i?T(a)*(.22+e()):0,c=i?w(a)*(.22+e()):0,l=10.7+e()*5.6,h=.047+e()*.042,d=t.frame(r,-.75,c,N(w(a)*e()*.19,0,-T(a)*e()*.16)),p=X(e()>.39?8885073:5859128,.74+e()*.45),f=[],u=Math.ceil(l/.81);for(let g=0;g<=u;g++){const m=h*(1-.58*g/u),b=(g+.064*w(g*2.13+a))*l/u;f.push([b,m*1.13],[b+.026,m])}o.frame(r,-.75,c,d.q).loft([[0,h],[l,h*.46]],"plain",p,4),d.loft(f,"plain",p,6,(g,m,b)=>(b%2?.823:1.57)*(.77+.32*g.y/l+.18*T(m*2+a)));for(let g=0;g<9;g++){const m=d.point(0,l*(.364+.59*g/9),0),b=g*2.4+a,v=y(T(b),.37+e()*.72,w(b)).normalize();s.branch(m,v,e()*2-1,1.62+e()*.6,1.72+e()*.98,3,X(13828057,.34+e()*.25))}}return{low:o.shape("plain").geometry(),stem:t.shape("plain").geometry(),leaf:s.geometry(),bark:"plain"}}function ep(n,e,t,s){let o=ne(6445);const i=new Map,a=new Map;function r(m,b,v,x,k,z=0,j=!0){const M=m+(z?"*":String(Se(o()*3)));i.has(M)||i.set(M,m==="cane"?Jd(158+i.size):Zd(m,Se(o()*45353),z));const q=M;if(a.has(q)||a.set(q,[]),a.get(q).push({x:b,y:v,z:x,scale:k,angle:o()*U,tint:X(16777215,.78+o()*.41)}),j){const F=k*(m==="cane"?.6:m==="pine"?.35:m==="maple"||m==="cherry"?.68:.47);t.disk(b,x,F,v-.75,k*4.65,!0)}}r("maple",Xo.x,12,Xo.z,1.12,1),r("cherry",Eo.x,ue(Eo.x,Eo.z)+1.66,Eo.z,1.16,1);for(const[m,b,v]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])r("cherry",m,ue(m,b),b,v,1);for(const[m,b,v]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])Pe(m,b)<.3&&r("pine",m,ue(m,b),b,v,1);for(const[m,b,v]of s.outcrops)o()<.27&&r("pine",m,b-.23,v,.41+o()*.51,0,!1);const c=(m,b,v)=>Pe(m,b)>.03||Pe(m+v,b)+Pe(m-v,b)+Pe(m,b-v)+Pe(m,b+v)>.16||!!ct(m,b,1.85);for(let m=0;m<2700;m++){o=ne(32644+m*29587);const b=o()*315-157,v=o()*290-178,x=ue(b,v),k=Sh(b,v),z=o1(b,v);if(oe(b,v)<32||W(b)<13&&v>-94||s1(b,v)||x<Ze(b,v)+.17||y0(b,v)>1.65||k||c(b,v,1.3)||!z&&(o()>.67||wt(b*.06,v*.06)<-.21)||W(b)<10&&v>=37&&v<100||W(b+56)<15&&v>-62&&v<-23||b>-92&&b<-73&&v>-85&&v<-62||b<-27&&b>-40&&v>23&&v<34||b>75&&b<137&&v<-112&&v>-133||t.blocked(b,v,x,1.12)||oe(b-35,v-10)<5.3||oe(b+95,v+89)<6||oe(b+48,v+25)<5.5)continue;const j=o()<.028?"maple":o()<(z?.83:.27)?"oak":"pine";r(j,b,x-.16,v,(z?.85:.46)+o()*.82,0)}for(let m=0;m<710;m++){o=ne(23531+m*29401);const b=24+o()*63,v=17+o()*68;wt(b*.041,v*.041)<-.34||c(b,v,1.6)||ue(b,v)<Ze(b,v)+.2||y0(b,v)>1.3||(b-51)**2+(v-60)**2<19||oe(b-43.25,v-50.25)<6.46||t.blocked(b,v,ue(b,v),.55)||r("cane",b,ue(b,v),v,.68+.51*o())}o=ne(85743);for(const[m,b,v]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const x=ue(m,b);Pe(m,b)>.13||ct(m,b,.5)||t.blocked(m,b,x,.55)||x<Ze(m,b)||r(b<-31||b>8&&m<-30||m<-17&&b>71?"cherry":"oak",m,x-.13,b,v,1)}r("maple",74.18,ue(74.18,-71.32)-.34,-71.32,.89,1,!1),r("pine",129.7,ue(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[m,b,v,x]of s.tips)r("pine",m,b-.21,v,x/7,0,!1);for(const[m,b,v,x]of s.ledges)r(o()<.74?"pine":"oak",m,b,v,x/7.6,0,!1);const l=n.leaves(),h=Array.from(a,([m,b])=>{const{stem:v,leaf:x,low:k,bark:z}=i.get(m);function j(L,E=!1){const V=new zo(L,E?l:Vl(n,z),b.length);return V.instanceMatrix.setUsage(I0),V.setColorAt(0,new f0),V.instanceColor.setUsage(I0),V.frustumCulled=!1,V.name=m,Gl(V,E?2:1),e.add(V),V}const M=j(v),q=j(k),F=j(x,!0),R=b.map(({x:L,y:E,z:V,scale:B,angle:K,tint:_})=>({x:L,y:E+B*(m.startsWith("cane")?7:4.3),z:V,scale:B,tint:_,transform:new Ut().compose(y(L,E,V),N(0,K,0),y(B,B,B))}));if(!m.startsWith("cane"))for(const L of R)L.scale>.47&&t.sight.add(k,L.transform);return{trees:R,near:M,far:q,crown:F}}),d=y(0,1e6),p=y(),f=y();let u=-1;const g=(m,b)=>{m.count=b,m.visible=b>0,b&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,b*16),m.instanceMatrix.needsUpdate=!0,m.instanceColor.clearUpdateRanges(),m.instanceColor.addUpdateRange(0,b*3),m.instanceColor.needsUpdate=!0)};return(m,b=!1)=>{n.cam.getWorldDirection(f);const v=n.quality;if(!b&&v===u&&d.distanceToSquared(m)<.81&&f.dot(p)>.995)return;u=b?-1:v,d.copy(m),p.copy(f);const x=[21,31,48,79][v],k=T(.29+Math.atan(Math.tan(n.cam.fov*P/360)*oe(1,n.cam.aspect)/n.cam.zoom));for(const{trees:z,near:j,far:M,crown:q}of h){let F=0,R=0,L=0;for(const E of z){const V=E.x-m.x,B=E.y-m.y,K=E.z-m.z,_=V*V+B*B+K*K;if(!b&&_>2601&&V*f.x+B*f.y+K*f.z<Math.sqrt(_)*k-17-E.scale*9)continue;const Y=b||_<(x*(.46+.61*E.scale))**2,se=Y?j:M,A=Y?F++:R++;se.setMatrixAt(A,E.transform),se.setColorAt(A,E.tint),q.setMatrixAt(L,E.transform),q.setColorAt(L++,E.tint)}g(j,F),g(M,R),g(q,L)}}}const tp=()=>{const n=new Y0;for(let s=0;s<2;s++){const o=s*P*.5,i=T(o),a=w(o),r=n.start;for(const[c,l]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])n.vertex(i*c+a*.11*l,l,a*c-i*.11*l,c+.5,l,16777215,.4+.66*l);n.quad(r,r+1,r+2,r+3)}const e=n.geometry(),t=e.getAttribute("normal");for(let s=0;s<t.count;s++)t.setXYZ(s,t.getX(s)*.32,1,t.getZ(s)*.32);return e};function sp(n,e){const t=ne(403),s=new Map;function o(l,h,d,p,f,u,g){const m=T(.34),b=w(.34),v=l+9.5,x=d-2.36,k=l-12.67,z=d-5.55,j=t()*U;if(W(v*m+x*b)<2.087&&W(x*m-v*b)<1.46||W(k*.95233-z*.30506)<1.78&&W(z*.95233+k*.30506)<1.27)return;const M=Se(l/22)+":"+Se(d/22);s.has(M)||s.set(M,[]),s.get(M).push([l,h,d,p,f,u,j,g])}for(let l=0;l<135e3;l++){const h=-146+t()*292,d=-160+t()*258,p=ue(h,d);if(oe(h,d)<11.5||Pe(h,d)>.46||d0(Q0,h,d)>.6||Ze(h,d)>p+.035||y0(h,d)>1.25)continue;const f=wt(h*.24,d*.24);if(f<-.23&&t()<.69)continue;const u=.21+t()*.29+f*.16,m=(p<Ze(h,d)+2||o1(h,d))&&t()<.41,b=m?6:t()<.09?8+Se(t()*4):7;o(h,p-.048,d,b,u*(1.27+t()*.67),u*(m?1.21:1),m?.46:.49+t()*.39)}for(let l=0;l<46200;l++){const h=-126+t()*91,d=-15+t()*96,p=ue(h,d);if(((h+80)/47)**2+((d-36)/47)**2>1+.51*Te(h*.1,d*.1)||Pe(h,d)>.47||p<Ze(h,d)+.3||y0(h,d)>1.05)continue;const u=w(h*.136+d*.33+wt(h*.06,d*.066)*2.9)+Te(h*.36,d*.3)*.38+t()*.23;let g=u<-.63?9:u<-.12?8:u<.19?10:u<.6?11:8;const m=wt(h*.19,d*.19);t()<.24+.37*m||m<-.28?g=7:t()<.18&&(g=8+Se(t()*4));const b=.19+t()*.38+.12*m;o(h,p-.042,d,g,b*1.32,b*(g===9?1.31:1),.64+.49*t())}for(let l=0;l<8100;l++){const h=-31+t()*62,d=-28+t()*58,p=ue(h,d);if(oe(h,d)<11.4||Pe(h,d)>.35||d0(Q0,h,d)>.7||p<Ze(h,d)+.22)continue;const f=.24+.45*t(),u=t()>.43?7:t()>.48?6:8+Se(t()*3);o(h,p-.03,d,u,f*(u===6?1.43:1.23),f,.75+t()*.41)}function i(l,h,d,p,f,u,g=!1){const m=Math.max(4,Math.round(p));for(let b=0;b<m;b++){const v=t()*U,x=d*Math.sqrt(t()),k=l+T(v)*x,z=h+w(v)*x,j=ue(k,z),M=y0(k,z);if(M>1.32||j<Ze(k,z)+.052||ct(k,z,.39)||!g&&(Pe(k,z)>.19||d0(Q0,k,z)>.81))continue;const q=t(),F=q<.24?7:q<.43?6:q<.51&&f>=8?10:f,L=u*(.68+t()*.75)*(1-.6*(x/d)**2)*(F===6?.89:F===9?1.07:1);o(k,j-.04-M*.056,z,F,L*(F===6?1.73:1.32),L,(F<8?.43:.73)+t()*.38)}}for(const[l,h,d,p,f]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])i(l,h,d,22+12*d*d,p,f,oe(l,h)<17);for(let l=0;l<112;l++){const h=l*.27,d=(l%2?1:-1)*(9+t()*26),p=37+t()*10+w(h);ue(d,p)>Ze(d,p)&&i(d,p,1.34+t()*1.82,36,l%3?8:9,.57+t()*.28)}for(const l of Us.slice(2))for(const h of[-1,1]){const d=(l.w*.5+.18)*h,p=l.d*.5+1.56,f=l.x+T(l.rot)*d+w(l.rot)*p,u=l.z-w(l.rot)*d+T(l.rot)*p;Pe(f,u)<.25&&oe(f,u)>11.5&&i(f,u,.95,19,h<0?8:6,.693,!0)}for(const l of oi){const h=ms(l,1.42);for(let d=0;d<h.length-1;d++){const p=h[d],f=h[d+1],u=Math.atan2(f.x-p.x,p.z-f.z);if(oe(p.x,p.z)<15.3||s1(p.x,p.z))continue;const g=Sh(p.x,p.z)||o1(p.x,p.z),m=l.name==="north"||l.name==="pond"||l.name==="cliff";if(t()>(g?.79:m?.72:.43))continue;const b=(l.width+1.03+t()**2*4.14)*(t()<.5?-1:1),v=p.x+T(u)*b,x=p.z+w(u)*b,k=.63+t()*1.76,z=g||t()<.33?6:t()<.67?8:t()<.66?9:10;i(v,x,k,12+10*k,z,(g?.68:.49)+t()*.45)}}for(let l=0;l<159;l++){const h=U*t(),d=1.55+t()**2*.37,p=T(h)*d,f=w(h)*d,u=.07+t()**1.6*.23;o(p,12.04,f,l%9?7:10,u*1.32,u,.66+t()*.22)}const a=n.leaves(),r=[],c=new f0;for(const[l,h]of s){const d=tp(),p=new Float32Array(h.length*2),f=new zo(d,a,h.length),u=new Ut,g=new He,m=y(0,1,0),b=y(),v=y();let x=80;for(let k=0;k<h.length;k++){const[z,j,M,q,F,R,L,E]=h[k];p[k*2]=q,p[k*2+1]=R*.29,u.compose(v.set(z,j,M),g.setFromAxisAngle(m,L),b.set(F,R,F)),f.setMatrixAt(k,u),c.setScalar(E),q===7&&(c.r*=.8,c.g*=.91,c.b*=.57),f.setColorAt(k,c),s1(z,M)&&(x=168)}d.setAttribute("kind",new us(p,2)),f.computeBoundingSphere(),r.push({center:f.boundingSphere.center,m:f,far:x}),f.name="Wildflowers · "+l,e.add(f)}return l=>{const h=n.quality,d=h<1?.52:h<2?.77:1;for(const{center:p,m:f,far:u}of r){const g=p.distanceTo(l);f.visible=g<u*d,f.visible&&(f.count=Math.ceil(f.instanceMatrix.count*C(1,.16,S(30,u*d,g))*(h===0?.68:1)))}}}const a0=12,op=`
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
}`,ip=qt+gs+`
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
}`;function ap(){const n=ne(2421),e=[],t=[],s=[];for(let o=0;o<11;o++){const i=o*2.399+n()*.61,a=.018+n()*.186,r=.063+n()*.083,c=T(i),l=w(i),h=.008+n()*.013,d=.53+.52*n(),p=.58+.56*n(),f=e.length/3;for(const[u,g]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const m=a+r*u*u;e.push(c*m+l*h*g,u*d,l*m-c*h*g),t.push(u,p*(g<0?.81:1.06))}s.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}return{pos:Je(e,3),data:Je(t,2),index:new x1(s,1)}}function np(n,e){const t=ap(),s={value:25},o=new qe({uniforms:{...n.uniforms,uReach:s},vertexShader:op,fragmentShader:ip,side:lt}),i=new os;e.add(i);function a(p,f){const u=ne(4577+p*8192+f),g=[],m=[],b=p*a0,v=f*a0;let x=1/0,k=-1/0;for(let M=0;M<1680;M++){const q=b+u()*a0,F=v+u()*a0;if(oe(q,F)<11.29||d0(Q0,q,F)>.43||Pe(q,F)>.34)continue;const R=ue(q,F);if(R<Ze(q,F)-.04||ct(q,F,.18))continue;const L=ue(q+.5,F)-ue(q-.5,F),E=ue(q,F+.5)-ue(q,F-.5),V=oe(L,E);if(V>1.01||V>.65&&u()>.52)continue;const B=.5+.26*Te(q*.416,F*.416)+.31*Te(q*.19,F*.19);if(u()>.33+B||B<.15)continue;const K=(.119+.32*B)*(.41+u()*.65)*(1-S(.13,.4,Pe(q,F))),_=D(.37+Te(q*.14,F*.14)*.34+.25*Te(q*.58,F*.58)+u()*.14);g.push(q,R-.024,F,K),m.push(u()*U,L,E,_),x=Math.min(x,R),k=Math.max(k,R)}if(!g.length)return null;const z=new $o;z.setAttribute("position",t.pos.clone()),z.setIndex(t.index.clone()),z.setAttribute("blade",t.data.clone()),z.setAttribute("tuft",new us(new Float32Array(g),4)),z.setAttribute("detail",new us(new Float32Array(m),4)),z.instanceCount=g.length/4,z.boundingSphere=new Sn(y(b+a0*.5,(x+k)*.5,v+a0*.5),oe(a0*.74,(k-x)*.5)+.72);const j=new Wt(z,o);return j.name="Meadow · "+p+","+f,i.add(j),j}const r=new Map;let c=500,l=500,h=-1,d=-1;return p=>{const f=n.quality;if(i.visible=f>0,!f||oe(c-p.x,l-p.z)<2.2&&h===f&&n.density===d)return;c=p.x,l=p.z,h=f,d=n.density;const u=s.value=[0,13,23,30][f],g=Se(p.x/a0),m=Se(p.z/a0),b=Math.ceil(u/a0)+1,v=new Set;for(let x=g-b;x<=g+b;x++)for(let k=m-b;k<=m+b;k++){if(oe(p.x-(x+.5)*a0,p.z-(k+.5)*a0)>u+a0*.76)continue;const j=x*1024+k;v.add(j),r.has(j)||r.set(j,a(x,k));const M=r.get(j);if(!M)continue;const q=M.geometry;q.instanceCount=Math.ceil(q.getAttribute("tuft").count*Math.min(1,(f===1?.47:f===2?.82:1)*d)),M.visible=!0}for(const[x,k]of r)v.has(x)||(k&&(k.visible=!1),r.size>72&&(k&&(i.remove(k),k.geometry.dispose()),r.delete(x)))}}class rp{constructor(e){this.r=e,$3(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new m3(e,t,s.sight);this.floor=td(e,t);const i=c3(e,t),a=ad(e,t,s,o);gd(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),Qd(e,t,s),Xd(e,t,s),Hd(e,t,s),this.forest=ep(e,t,s,a);const r=sp(e,t),c=np(e,t);_3(o,s),X3(o),K3(o,s),o.finish(),e.shelter.attach(t),this.cranes=O3(e,t),this.grass=l=>{this.floor(l),this.forest(l),i(),r(l),c(l),o.update()},this.cave=yd(e,this.under,this.river),e.uniforms.uLampGrid.value=nd(),this.switch("surface")}r;surface=new os;under=new os;land=new lh;cave;zone="surface";stream=new os;river=new os;clouds=new os;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const ba=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,55,-9],[67,57,9],[63,27,19],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,66,-9],[73,64,14],[72,46,29],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,85,9],[79,83,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(n=>new Ot(n.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function C1(n,e,t=0){const s=U*(n-Math.floor(n)-.5),o=s<0?-1:1,i=W(s)/P,a=D(e)*(ba.length-1),r=Math.min(ba.length-2,Math.floor(a)),c=a-r,l=g=>{const m=ba[D(g,0,ba.length-1)].getPoint(i);return m.x*=o,m},h=l(r),d=l(r+1),p=h.clone().lerp(d,c*c*(3-2*c));p.addScaledVector(d.clone().sub(l(r-1)),.5*c*(1-c)*(1-c)),p.addScaledVector(h.sub(l(r+2)),.5*c*c*(1-c));const f=p.clone().sub(y(0,.074,.025)).normalize(),u=t+(.0024*w(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return p.addScaledVector(f,u),p.y+=.0011*w(s*29+e*4)+.0018*w(s*9-e*1.7)+.0023*T(34*s)*S(.23,0,e),p.x+=.0034*w(e*P*2.7),p}function cp(n){const e=ne(6354),t=(o,i,a=0)=>{const r=C1(o,i,a),c=S(-.025,-.078,r.z),l=Math.exp(-((r.x-.004)**2/12e-5));r.y+=c*(.0056*S(.4,0,i)-.0031*l+8e-4*T(r.x*72)),r.z+=.0061*c*S(.05,.19,i)+.0019*l*c;const h=S(.047,.072,W(r.x))*S(.143,.064,r.y)*S(-.043,.016,r.y);return r.x*=1.006+.013*w(42*r.y+31*r.z)-.036*h,r.z+=h*S(-.063,-.023,r.z)*S(.048,.008,r.z)*.004,r.z+=.0099*c*S(.111,.143,r.y)*S(.182,.152,r.y),r.y-=.005*S(.138,.21,r.y),r.z+=.0053*S(.12,.185,r.y),r},s=2236192;n.piece("head",o=>{const i=()=>X(s,.59+1.07*e());o.patch("combed",s,96,28,(h,d,p)=>p.copy(t(h,d)),38,1,(h,d)=>.54+.51*w(P*d)+.087*w(h*73));for(let h=0;h<153;h++){const d=h/153,p=.007+e()*.012,f=.0014+.0056*e(),u=.037*(e()-.51),g=e()*U;o.patch("combed",i(),3,16,(m,b,v)=>{const x=d+(m-.5)*p+b*u+w(P*b)*.007*T(d*24+g),k=f*(.28+w(P*m)*.61)*(.32+.71*w(P*b));v.copy(t(x,b,k))},1,1,(m,b)=>.739+.381*w(m*P)-.113*b)}const a=(h,d,p,f=!1,u=1)=>{const g=new Ot(h),m=e()*6.28,b=(e()-.5)*1.26,v=e()*.0013+3e-4;o.patch(f?"fringe":"combed",i().multiplyScalar(u),d>.0026?2:1,12,(x,k,z)=>{z.copy(g.getPoint(k));const j=S(.052,.086,W(z.x))*S(.175,.072,z.y);z.x*=1-.079*j;const M=S(.042,.012,W(z.x))*S(-.077,-.102,z.z);z.y+=M*(.0053+.0012*w(z.x*173)),z.z+=.0039*M,z.z+=S(-.137,-.103,z.z)*S(-.039,-.091,z.z)*S(.127,.161,z.y)*.0052;const q=p+b*k+.16*w(m+k*4.2),F=d*(x-.5)*(.64+w(P*k)*.54)*(1-.972*k**3);z.x+=F*T(q)+v*w(m+9*k),z.z+=F*w(q)+v*T(m+11*k),z.y+=F*.28*w(m+3*k)},1,1,(x,k)=>.89+.24*k)};for(let h=0;h<157;h++){const d=e(),p=(e()-.5)*.068,f=.006+e()*.017,u=Array.from({length:7},(g,m)=>{const b=m/6;return t(d+b*p,.017+b*.93,f*w(P*b)*(.86+.3*T(b*7.1)))});a(u,21e-5+e()*68e-5,d*U,!1,1.08)}{const h=ne(9397);for(let d=0;d<142;d++){const p=h(),f=h(),u=h(),g=(p-.5)*.104,m=S(.033,.052,W(g)),b=.1288-.023*m-.0028*T(g*121)+.0035*w(262*g)-.006*u,v=-.093+(b-.122)*.48+.021*(g/.054)**2,x=(g+.013*w(g*248))*.276,k=[y(g*1.15,.163-.011*m,-.064+.025*m),y(g+x,.152-.011*m,-.089+.021*m),y(g+.67*x,.136-.015*m,v-.001-.008*f),y(g+.29*x,b+.007,v-.005),y(g,b,v+.005)];a(k,16e-5+56e-5*f,.52*(p-.5),!1,1.44)}}for(let h=0;h<129;h++){const d=h%2===0?1:-1,p=d*e()*.117,f=e()-.5,u=.5+p,g=d*.009+f*.017,m=t(u,.079,8e-4);m.y-=.004+e()*.009,m.z-=.0016;const b=m.clone().add(y(-d*.003,-.004,.006)),v=m.clone().lerp(t(u+g,.132,.006),.53);v.x+=.0014*w(p*88+f*.32),v.z-=.003;const x=[b,m,v,t(u+g,.213,.009+.005*e()),t(u+g*.66,.33,.004),t(u,.57,.001)];a(x.reverse(),19e-5+58e-5*e(),.55*d,!1,2.21)}for(const h of[-1,1]){for(let f=0;f<50;f++){const u=e(),g=e()-.5,m=e(),b=e(),v=h*.5,x=[y(h*(.051+g*.026),.157+m*.021,-.046+.044*u),y(h*(.068+m*.009),.138+g*.028,-.072+.052*u),y(h*(.071+u*.008+m*.004),.099+g*.033,-.069+.054*u),y(h*(.071+u*.006+m*.005),.074+g*.028,-.059+.046*u),y(h*(.069+u*.004+.007*g),.037-b*.016,-.052+.038*u),y(h*(.061+u*.012+.009*g),.032-b*.046,-.039+.031*u+.012*g)];a(x,(f<17?.0039:.00116)*(.49+.88*m),v*P,!0,.78)}for(let f=0;f<42;f++){const u=e(),g=e(),m=e()-.5,b=e(),v=h<0?.007:0,x=[y(h*(.012+.029*u),.15+m*.011,-.084+.01*u),y(h*(.036+.019*u),.148+m*.018,-.109+.005*u),y(h*(.062+.013*u),.122+.028*m,-.095+.016*u),y(h*(.063+.018*u),.095+.014*m,-.078+.017*u),y(h*(.058+u*.022+.012*m),.073-.041*g-v,-.077+.016*u+m*.008)];f<12&&(x[1].x*=.76,x[2].x*=.78,x[3].x*=.81,x[4].x*=.82,x[2].z-=.015,x[3].z-=.017,x[4].z-=.021,x[4].y+=.034),a(x,(f<18?64e-5:.00128)*(.3+b),.56*h,!0,1.24)}for(let f=0;f<22;f++){const u=e(),g=e(),m=e()-.5,b=e(),v=f<9,x=v?.019+.024*u:.044+.031*u,k=v?.068+.049*g:.011+.072*g,z=v?-.089+.009*b:-.049+.031*b,j=[y(h*x,.164+g*.019,z+.054),y(h*(x+.017),.164+.014*m,z+.006*m),y(h*(.071+u*.014),.127+b*.027,z-.016*g),y(h*(.075+u*.021),.102+.029*m,z+.012),y(h*(.081+u*.016),.073+.03*m,z+.011),y(h*(.068+u*.021),k,z-.019*m+.008)];v&&(j[1].x*=.75,j[2].x*=.78,j[3].x*=.78,j[4].x*=.82,j[5].x*=.796,j[1].z-=.014,j[2].z-=.015,j[3].z-=.009,j[4].z-=.014,j[3].y+=.016,j[4].y=.091+k*.124),a(j,(f%4?84e-5:.00173)*(.54+g),.6*h,!0,1.17)}const d=ne(447+h*971),p=d()*.007;for(let f=0;f<5;f++){const u=f<2,g=f===0?-.005:f===1?.001:.011,m=.006+.0078*f+p,b=.056+g+(h>0?.002:-.004),v=u?.089-f*.034+d()*.012:.038-.014*(f-2)-.016*d(),x=u?0:.005+.0055*(f-2),k=[y(m*h,.171,-.053),y((m+.011)*h,.159,-.084+.004*f),y((b-.012)*h,.143,-.105+x),y(b*h,.116,-.104+x),y((b+.003)*h,.095,-.098+x),y((b+.012*d())*h,C(.091,v,.49),-.094+1.88*x),y((b-.01+d()*.021)*h,v,-.087+2.4*x)];for(let z=0;z<16;z++){const j=d()-.5,M=(d()-.5)*.003,q=d()-.5,F=k.map((R,L)=>{const E=L/6;return R.clone().add(y(h*j*(.003+.012*w(E*P))+.004*q*E,E*E*.026*q+.001*w(E*7+z),M-.002*j*E+E*E*(z%5===0?-.011*d():.003*j)))});a(F,(z<4?.00179:51e-5)*(.51+.76*d()),.36*h+.27*q,!0,.75+.52*d())}}for(let f=0;f<39;f++){const u=d(),g=d()-.5,m=d(),b=d(),v=-.061+.093*u,x=[y(h*.037,.168,.017),y(h*(.075+.009*m),.151+.018*g,v-.019),y(h*(.088+.008*m),.124+.022*g,v-.016),y(h*(.086+.009*m),.091+.031*g,v-.019),y(h*(.078+.018*m),.091-.064*b,v-.007+.017*g),y(h*(.068+.016*m+.012*g),.078-.113*b,v+.004*b+.024*g)];a(x,(f%9===0?91e-5:43e-5)*(.64+d()*.61),h*.93+.7*g,!0,.97)}for(let f=0;f<60;f++){const u=e(),g=e(),m=(e()-.5)*.022,b=.5+h*(.3+.2*u),v=t(b,.05,.003),x=v.clone();x.y-=.017+.025*g,x.x-=h*.012*e(),x.z+=m;const k=x.clone().add(y(m,-.013*e(),.008*e())),z=[t(b,.58,.003),t(b+.013*h,.35,.011*e()),t(b,.18,.009),v,x,k];a(z,69e-5+e()*.0026,u*h*2,!0,.94)}}const r=ne(67904);for(const h of[-1,1]){const d=(f,u,g)=>{const m=.065+.0091*w(P*u)+.0031*w(f*P+u)-.0039*S(.71,1,u),b=.137-u*(.078+.015*S(.46,.92,f))-.014*w(P*u),v=-.03+u*(.083-.104*f)+.004*f+.007*T(f*6+u*3.2);g.set(m*h,b,v)};o.patch("combed",X(s,.86),18,14,d,4,1,(f,u)=>.61+.249*T(f*13.39+u*6));for(let f=0;f<64;f++){const u=f/63,g=r()-.5,m=r(),b=r(),v=Array.from({length:7},(x,k)=>{const z=k/6,j=y();return d(u,z,j),j.x+=h*(.004+.004*w(z*P)*m+.003*g+.0053*z),j.y+=.019*g*z+.003*b*z*z,j.z+=.007*g-.005*z*m,j});a(v,51e-5+.00156*b,.92*h,!1,.72+.61*m)}for(let f=0;f<33;f++){const u=r(),g=r(),m=-.046+.023*g,b=[y(.053*h,.119,-.069),y(.079*h,.096,m-.016),y((.074+.009*g)*h,.064,m-.009),y((.072+.004*u)*h,.035,m),y((.069+.009*u)*h,.02-.016*u,m+.002*g),y((.065+.009*u)*h,.001-.027*g,m+.0014*u)];a(b,23e-5+47e-5*r(),.78*h,!0,.91+r()*.66)}const p=ne(4999+73*h);for(let f=0;f<42;f++){const u=p(),g=p(),m=p(),b=p(),v=[y(.065*h,.136,.027),y(.082*h,.114,.034-.048*m),y((.082+.005*g)*h,.079,.026-.043*m),y((.074+.004*g)*h,.061-.013*u,.023-.021*m),y((.07+.004*g)*h,.04-.026*u,.026-.018*m+.007*b),y((.064+.006*g)*h,.021-.03*u,.013-.014*m+.012*b)];a(v,f%5===1?51e-5:.0011+.0029*b,-1.16*h,!1,.784+.62*g)}for(let f=0;f<68;f++){const u=.5+h*(.09+.291*p()),g=p(),m=p()-.5,b=.016*p(),v=.006+.166*p(),x=.45+.41*p(),k=Array.from({length:8},(z,j)=>{const M=j/7,q=u+.013*w(M*5+6*g)*M+.056*m*M;return t(q,v+x*M,(.0041+b*(.41+.61*g))*w(P*M))});a(k,29e-5+51e-5*g,h*(.89+m),!1,1.53+.72*g)}for(let f=0;f<31;f++){const u=r(),g=r(),m=r(),b=[y(.058*h,.124,.061),y((.076+.005*u)*h,.101,.046-.039*g),y((.077+.004*m)*h,.076,.037-.021*g),y((.069+.003*m)*h,.044,.032-.012*g),y((.052+.018*m)*h,.012-.019*u,.026+.024*g)];a(b,.0017+.004*u,-.87*h,!1,.893)}for(let f=0;f<39;f++){const u=r(),g=.51+.045*h+.047*h*u,m=r(),b=g+h*.056,v=[t(g,.52),t(g,.38,.006),t(b,.227,.007),t(b+.024*h,.146,.003),t(b+.042*h,.093,.002)],x=v[v.length-1].clone();x.y-=.012+.008*u,x.x+=h*m*.008,x.z-=.009*r(),v.push(x),a(v,18e-5+m*58e-5,.48*h,f%5===1,1.14)}}const c=o.frame(.002,.176,.065,N(.645,.08,-.124));c.ball(0,-.008,0,.043,.033,.048,"hair",s,18);for(let h=0;h<4;h++){const d=c.frame(0,-.008+h*.0057,0,N((h-1.5)*.048,h*.02,-.076+h%2*.147));d.cyl(0,0,0,.049-h*.001,.011,"knotband",X(4539984,.83+e()*.48),33),d.ring(0,.006,0,.049-h*.001,.049-h*.001,.0015,"knotband",X(5328720,.75+e()*.56),34,4)}const l=(h,d,p)=>{const f=C(-P*.5,P*.5,d),u=.035+w(f)*(.033+p)+.0025*w(7*h+5*f)*T(f),g=w(h)*(.043+p)*T(f)-.004*T(f*2),m=T(h)*(.048+p)*T(f)+.011;return y(g,u,m)};c.patch("combed",s,41,14,(h,d,p)=>p.copy(l(U*h+.5*d,d,0)),15,1);for(let h=0;h<64;h++){const d=U*h/64,p=.003+.007*e(),f=.108+.14*e();c.patch("combed",i(),3,11,(u,g,m)=>{m.copy(l(d+f*(u-.5)+.7*g+.19*w(d)*w(3*g),g,p*(.12+.88*w(P*u))))},1,1)}for(let h=0;h<39;h++){const d=h%2?-1:1,p=e()-.5,f=e()-.5,u=e(),g=d*1.71+u*.59,b=new Ot([l(g,.24,0),l(g,.45,.005),l(g+.064*d,.64,.005),y(d*(.036+.012*u),.059+.012*p,.019+.034*f),y(d*(.048+.009*u),.048+.012*p,.013+.039*f),y(d*(.055+.012*u+.009*f),.018+.03*p,.023+.048*f)]).getPoints(9);c.tube(b,b.map((v,x)=>(16e-5+25e-5*u)*(1-.89*(x/9)**2)),"hair",i(),3)}for(let h=0;h<111;h++){const d=U*e(),p=e(),f=h%3===0,u=.76*e(),g=Array.from({length:10},(m,b)=>{const v=b/9;return l(d+u*v,.026+(f?.58:.95)*v,.004+p*(f?.043:.016)*w(P*v*(f?.58:1)))});c.tube(g,g.map((m,b)=>(13e-5+28e-5*p)*(1-.91*(b/9)**4)),"hair",X(s,1.6+e()*.83),3)}}),n.piece("knot",o=>{for(const i of[-1,1]){const a=i>0?.205:.148,r=(c,l,h)=>{h.set((c-.5)*.033+i*(.009+.013*l)+.009*w(4.38*l+i),-.006-l*a+.004*w(5*c)+.004*i,.027+.036*w(l*2.1)+.006*w(c*P*2+l+i)+.0014*w(l*16+c)+.005*w(c*9-l*5))};o.patch("knotband",i>0?4671827:4277324,11,27,r,.089,.29,(c,l)=>.83+.22*w(P*c)-.19*l);for(const c of[.012,.982])o.tube(Array.from({length:21},(l,h)=>{const d=y();return r(c,h/20,d),d}),98e-5,"knotband",4802901,4);for(let c=0;c<14;c++){const l=y();r(e(),1,l),o.rod(l,l.clone().add(y(.002,-.008*e(),.001)),53e-5,13e-5,"knotband",6381155,3)}}o.ball(0,-.007,.034,.023,.018,.016,"knotband",4670283,14)},o=>["knotEnd",S(.035,.152,-o.y)])}const As=10717027,ga=6525834,i1=3485232,jh=(n,e)=>Math.exp(-(n*n)/(e*e));function lp(n){const e=n.frame(0,0,0,N(.068,-.036,.043)),t=e.frame(0,-.002,0);for(let a=0;a<5;a++)t.frame(0,-.006+a*.006,0).ring(0,0,0,.043+.002*w(a),.042,.0032,"metal",a%2?ga:As,37,5);const s=ne(82133);for(let a=0;a<9;a++){const r=e.frame(0,.008,0,U*a/9),c=a===0?.095:.053+.032*s(),l=(d,p,f,u=0)=>{const g=(d-.5)*2;return f.set(.023*g*(.771+.29*w(P*p))*(1-p**2)+p*p*.016,c*p,.042+.011*w(P*p)+.007*g*p+.005*(1-g*g)+u),f};r.patch("metal",a%2?4481117:5523517,6,9,(d,p,f)=>l(d,p,f),.037,.087);for(const d of[0,.483,1])r.tube(Array.from({length:10},(p,f)=>l(d,f/9,y(),61e-5)),.00143,"metal",As,5);const h=l(.49,.29,y(),.002);r.ball(h.x,h.y,h.z,.0047,.009,.00171,"metal",ga,8,N(0,0,-.23))}const o=e.frame(.006,.022,.004,N(.127,.057,.136));o.rod(y(-.108,0,0),y(.096,0,0),.001,.0037,"metal",As,7);for(const a of[.057,.062,.067,.083])o.rod(y(a,0,0),y(a+.003,0,0),.005,.005,"metal",As,8);o.ball(.078,0,0,.009,.006,.006,"metal",ga,10),o.ball(.098,0,0,.007,.005,.005,"metal",As,9);const i=e.frame(0,.019,-.05,N(P/2));i.ring(0,0,0,.022,.022,.0029,"metal",As,23,5),i.ball(0,-.001,0,.009,.005,.016,"metal",ga,13);for(const a of[-1,1])i.tube([y(.006*a,0,.011),y(.026*a,0,.023),y(.035*a,0,.046),y(.032*a,0,.053),y(.024*a,0,.038)],[.0014,.0021,.0029,.0017,48e-5],"metal",As,5)}function qh(n,e){const t=(i,a,r,c=0)=>{const l=(2*i-1)*2.11,h=w(l),d=T(l),p=jh(l,.297),f=S(.952,1.99,W(l)),u=w(l*2.1-2.6*a+.63*T(5*a))+.72*T(6.91*l+a*4.1),g=(.0028*w(19*a+2.44*l)+.00171*w(33*a+4*l))*S(0,.141,a),m=C(.087,.091,a)+.003*T(24*a+6*l)+.004*w(P*a)+c,b=.039+.011*p-.0155*w(1.85*l)**2+.018*f,v=-.123+.064*h*h+.076*f+.014*w(l*3),x=C(.095,.092,a)+.0064*w(P*a)+.009*p+.0034*u+g+c,k=-.027-.005*p+.041*a**3;return r.set(h*m,C(b,v,a)+.0038*u*w(P*a),k-d*x),r},s=e?77:37,o=e?27:16;n.patch("blackSilk",14077899,s,o,t,.931,.439,(i,a)=>.78+.182*T(a*5.1+i)+.088*w(a*21-i*6));for(const[i,a]of[0,.039,.067,.883,.994].entries()){const r=Array.from({length:s+1},(c,l)=>t(l/s,a,y(),.0011));n.tube(r,i===0?.0018:.00114,i===0?"leather":"binding",i===1?6895666:i===3?4207672:i1,4)}if(e)for(const i of[-1,1]){for(let c=0;c<23;c++){const l=.5+i*c*.0148,h=t(l,.059,y(),.0028),d=t(l+.00931*i,.066,y(),.0028);n.rod(h,d,61e-5,54e-5,"binding",8679517,4)}for(let c=0;c<3;c++){const l=.5+(.183+c*.033)*i,h=Array.from({length:19},(d,p)=>{const f=p/18;return t(l-i*.126*f,.082+f*(.41+c*.08),y(),.0023)});n.tube(h,.00126,"binding",c===0?7881527:5325113,5)}const a=t(.5+.213*i,.174,y(),.0043),r=n.frame(a.x,a.y,a.z,N(0,-.964*i,.41));r.box(0,0,0,.018,.014,.002,"metal",7230017,N(0,0,P*.25)),r.ball(0,0,-.0019,.0047,.0047,.0026,"metal",i1,10)}}function hp(n,e){const t=ne(7581);n.piece("knot",s=>{if(e)for(let o=0;o<37;o++){const i=(o/36-.5)*2,a=t(),r=t(),c=.026*a,l=.028*t()-.014,h=.467+.23*r-.117*W(i),d=f=>{const u=f/15,g=i*(.037+.024*S(0,.53,u))+.012*w(u*7+i*.76)+l*u;return y(g,-h*u+.004*T(7*u),.013+c+.08*S(.02,.432,u)+.019*u+.007*w(8*u+a))},p=Array.from({length:16},(f,u)=>d(u));s.tube(p,p.map((f,u)=>(.0041+.006*a)*(.94+.175*w(P*u/15))*(1-S(.673,1.04,u/15))+19e-5),"hair",X(2433574,.54+.79*t()),5);for(let f=0;f<2;f++){const u=t()>.825,g=p.map((m,b)=>m.clone().add(y((t()-.5)*.0027,.004*f,.0038+.0034*T(b*1.22))));s.tube(g,64e-5,"hair",X(u?8877930:4471608,.44+.37*t()),3)}}for(const o of[-1,1]){const i=(e?.391:.226)+(o>0?.048:0),a=(r,c,l)=>{const h=.021+.019*w(P*c),d=e?.151:.096;l.set(o*(.021+.068*c+.024*w(6*c))+(r-.5)*h,-c*i+.011*T(r*P)+.012*w(4*c),.028+d*S(0,1,c)+.02*c+.007*w(P*r+13*c))};s.patch(e?"mist":"scarlet",e?11917011:12222313,7,23,a,.109,1.11),s.tube(Array.from({length:24},(r,c)=>{const l=y();return a(.941,c/23,l),l}),.0012,"metal",As,4)}},s=>["knotEnd",S(.08,.35,-s.y)])}function dp(n){const e=n.role==="guide",t=ne(e?783:4482),s=e?2367522:1907228,o=()=>X(s,.53+.77*t()),i=(a,r,c=0)=>{const l=C1(a,r,c),h=S(0,.28,r)*S(.8,.12,r),d=S(-.016,-.096,l.z),p=jh(l.x-.002,.008);return l.y+=d*(.006*h+.003-.003*p),l.z-=d*.0032*h,l.y-=(e?.002:.007)*S(.6,.95,r),l.x*=1.043,l};n.piece("head",a=>{a.patch("combed",s,97,29,(c,l,h)=>h.copy(i(c,l)),52,1,(c,l)=>.68+.33*w(P*l));for(let c=0;c<83;c++){const l=c/83,h=.012+.008*t(),d=.021*t(),p=.002+.006*t();a.patch("combed",o(),4,13,(f,u,g)=>{g.copy(i(l+h*(f-.5)+d*u,u,(.0018+p*w(P*f))*(.21+.73*w(P*u))))},1.096,1,(f,u)=>.67+.38*w(P*f))}for(let c=0;c<176;c++){const l=t(),h=.014*(t()-.5),d=.0036+.006*t(),p=t(),f=Array.from({length:10},(u,g)=>i(l+h*g/9,.036+.096*g,d*w(P*(g+.09)/10)));a.tube(f,f.map((u,g)=>23e-5+53e-5*w(P*g/9)),"hair",e&&p>.84?X(10984330,.27+.56*t()):o(),3)}for(const c of[-1,1]){const l=new Ot([y(.039*c,.162,-.086),y(.064*c,.131,-.078),y(.073*c,.093,-.059),y(.074*c,.057,-.046),y(.072*c,.022,-.047),y(.073*c,-.009,-.048),y(.069*c,-.04,-.051)]);for(let h=0;h<62;h++){const d=t(),p=.013*(d-.47),f=.012*(t()-.5),u=e?.72+.439*t():.47+.268*t(),g=Array.from({length:12},(b,v)=>{const x=v*u/11,k=l.getPoint(D(x));return k.y-=.23*Math.max(x-1,0),k.x+=c*(f+.0042*w(x*3.16)),k.z+=p+.006*w(4*x+7*d)+.007*x*(t()-.5),k}),m=53e-5+81e-5*t();a.tube(g,g.map((b,v)=>m*(1-S(.422,1,v/11))+84e-6),"hair",e&&t()>.846?X(8483937,.21+.37*t()):o(),3)}}const r=a.frame(0,e?.176:.178,.074,N(e?.261:.488,-.045,.018));r.ball(0,.039,0,.045,.049,.043,"hair",s,23);for(let c=0;c<39;c++){const l=r.frame(0,0,0,U*c/39),h=.041+.01*t();l.tube([y(.004,.002,h*.78),y(-.001,.032,h),y(-.005,.059,h*.977),y(.005,.078,h*.7),y(.009,.086,.006)],[.0028,.005,.0064,.005,.0021],"hair",o(),4)}if(e)lp(r);else{for(let l=0;l<7;l++)r.frame(0,-.005+.0043*l,0,N(.076*w(l*3),0,-.083)).ring(0,0,0,.044,.046,.0042,"binding",X(5710622,.59+.73*t()),29,4);const c=r.frame(0,.009,-.045);c.box(0,0,0,.024,.025,.007,"metal",pp,N(0,0,P*.25)),c.box(0,0,-.004,.014,.016,.005,"metal",i1,N(0,0,P*.25)),qh(a,!0)}}),hp(n,e)}const pp=9200465;function fp(n){return n==="guide"?4:n==="stranger"||n==="bandit"?5:n==="hunter"?6:n==="villager"?7:n==="vendor"?3:n==="elder"?2:n==="smith"?1:0}function up(n,e){const t=ne(3933),s=n.role==="smith",o=()=>X(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const a=t()-.5,r=a*.084,c=W(a)*2,l=t(),h=-.114+.022*c**1.84,d=-.027-.011*l+c*c*.008,p=(.52+t()*.98)*(s?.0013:.00176),f=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(r,d,h+.011),y(r*.99,d-.006,h),y(r*.94,d-f*.64,h-.003+l*.006),y(r*.82,d-f,h+.009)],[28e-5,p,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let a=0;a<(s?87:44);a++){const r=t(),c=.01+t()*.012,l=.003+.029*r,h=.009-.005*r+t()*.004,d=-.116+.015*r*r;e.tube([y(i*l,h,d+.009),y(i*(l+.002),h-.005,d),y(i*(l+.005),h-c*.68,d-.001),y(i*(l+.006),h-c*(.51+.66*r),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function mp(n,e){const t=ne(432+n.role.charCodeAt(0)*37),s=n.role==="smith",o=n.role==="elder",i=s,a=o?6510929:s?3354155:n.masked?1644829:2169886,r=n.masked?7610907:o?5002839:s?5521457:5849916,c=()=>X(a,.41+1.33*t()),l=(f,u,g=0)=>{const m=C1(f,u,g);return m.y-=S(.2,.95,u)*(o?.041:s?.015:0),m.z+=S(.2,.95,u)*(o?.023:s?.012:.004),m};e.patch("combed",a,i?61:36,i?19:13,(f,u,g)=>g.copy(l(f,u)),37,1,(f,u)=>.51+.54*w(P*u));const h=i?76:41;for(let f=0;f<h;f++){const u=f/h,g=.014+.021*t(),m=.007*t(),b=.021*(t()-.5);e.patch("combed",c(),2,i?11:7,(v,x,k)=>{k.copy(l(u+b*x+(v-.5)*g,x,.0011+m*(.147+.86*w(P*v))*w(P*x)))},1,1,(v,x)=>.61+.35*w(P*v)+.2*x)}for(let f=0;f<(i?107:50);f++){const u=t(),g=.05*(t()-.5),m=.004+.013*t(),b=Array.from({length:8},(k,z)=>l(u+z*g/7,z*.134+.029,m*w(z*.42))),v=32e-5+58e-5*t(),x=n.old&&t()<(s?.46:.64);e.tube(b,b.map((k,z)=>v*w(.04+z*.437)),"hair",x?X(11446172,.54+t()*.34):c(),3)}for(const f of[-1,1])for(let u=0;u<(i?34:21);u++){const g=t(),m=t()-.5,b=.037-t()*(n.woman?.084:.035),v=-.069+g*.051,x=n.old&&t()<.32;e.tube([y(f*(.048+m*.012),.167,v+.036),y(f*(.066+m*.018),.131,v-.003),y(f*(.071+.012*g),.098+m*.029,v),y(f*(.07+.01*g),.055+m*.019,v+.007),y(f*(.063+.01*g),b,v+.012+m*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",x?X(9406076,.3+.62*t()):c(),3)}const d=e.frame(0,o?.139:s?.166:.181,o?.103:s?.072:.061,N(o?.88:.52,.041,-.068));d.ball(0,-.012,0,.048,.048,.042,"hair",a,15);const p=s?.046:.05;d.ball(0,.044,0,p,.044,p,"hair",a,16);for(let f=0;f<31;f++){const u=d.frame(0,.045,0,f*U/31),g=p*(.93+.13*t());u.tube([y(.006,.046,0),y(.004,.037,.63*g),y(0,.013,g),y(-.004,-.011,g),y(-.006,-.033,g*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let f=0;f<4;f++)d.ring(0,-.013+f*.006,0,.048,.048,.006,"binding",X(r,.6+.25*t()),19,4);if(n.woman||s){const f=o?7562067:11174227;if(d.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",f,7),n.woman&&d.ball(.093,.027,0,.014,.011,.011,"metal",o?6850936:14455403,9),n.role==="vendor"){const u=d.frame(.03,-.016,-.024,N(-.171,.28,-.352));u.tube([y(0,0,0),y(.024,.032,-.016),y(.041,.049,-.021)],.0022,"binding",7364660,5);for(let g=0;g<7;g++){const m=2.391*g,b=.019*Math.sqrt(g/6),v=u.frame(.034+b*T(m),.044+b*w(m),-.024-t()*.012,N(.18+t()*.33,-.48-.09*g,m));v.ball(0,0,-.001,.0031,.0032,.0027,"metal",10708009,6);for(let x=0;x<4;x++)v.frame(0,0,0,N(-.15,.26,x*P/2)).ball(0,.005,0,.0037,.0052,.0021,"linen",X(16768401,.79+t()*.36),6)}for(const g of[-1,1])e.rod(y(g*.083,.035,-.007),y(g*.084,.013,-.006),.0011,.0014,"metal",f,5),e.ball(g*.084,.011,-.006,.0037,.0068,.0037,"metal",9349525,7)}}n.masked&&qh(e,!1),(s||n.role==="villager")&&up(n,e),(n.woman||n.masked)&&n.piece("knot",f=>{for(const u of[-1,1])f.patch("linen",r,5,14,(g,m,b)=>{b.set((g-.5)*.034+u*(.011+m*.024)+.012*w(m*5+u),-m*(u>0?.225:.173)-.014*g*g,.008+m*.077+.019*w(P*m)+.014*g+.013*w(g*4))},.04,.22,(g,m)=>.87+.29*w(2.1*g));f.ball(0,.001,.011,.023,.021,.017,"linen",X(r,.83),8)},f=>["knotEnd",S(.064,.18,-f.y)])}function bp(n){if(Vs(n,0),Vs(n,1),Vs(n,6),(n.hero||n.role==="smith"||n.role==="guide"||n.woman)&&n.piece("head",e=>{for(const t of[-1,1])for(const s of n.hero||n.role==="smith"?[.00369,.01046,.0167,.0223]:[.00369,.01046]){const o=s<.008?.00389:.00324,i=n.hero?-.10303+25*s*s:-.1047+14*s*s+(n.woman?.0056:n.role==="guide"?.0018:0),a=(n.hero?-.0039:-.00498)+.0016*(s/.0223)**2;e.frame(t*s,a,i,N(-.08,-t*s*(n.hero?38:26),-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*o,.00185],[-.00429,o,.00227],[.002,o,.00238],[.006,.83*o,.00165]],"enamel",13547414,11,(r,c,l)=>.54+.32*w(l*.92))}}),n.hero){cp(n);return}if(n.court){dp(n);return}n.piece("head",e=>mp(n,e))}const Th=16053489,a1=5723218,lo=(n,e)=>Math.exp(-(n*n)/(e*e)),va=.188,gp=.332,n1=.179,Si=(n,e,t,s,o)=>n*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,Fh=n=>.151+.038*S(0,1,n),r1=n=>n1+.181*(.5-.5*T(n*P)),Ah=n=>.097*w(P*n)*(.92+.14*n);function D1(n,e){const t=!e||e.fine;n.piece("body",s=>{for(const o of[-1,1]){const i=e?.shell||(o>0?"shirtBack":"shirt"),a=(l,h,d)=>{const p=(l-.5)*2*o,f=W(p),u=p*1.571,g=D((h-.5)*2),m=D(h*2),b=.0028*w(24*p-5*h+T(h*4.5))+.0021*w(13*p+h*9),v=.006*T(h*76+5*p+w(8*p+h*5))+.003*T(h*119-5*p),x=(b+v*lo(h-.218,.147)+.0016*Te(l*42,h*33))*S(1,.77,f)*S(1,.87,h);if(h<=.5){const Y=.151+.011*lo(m-.48,.27)+.007*lo(m-.78,.138);d.set((Y+x)*w(u),C(-.014,n1,m),o*(.118+.009*w(P*m)+x)*T(u));return}const k=Fh(g),z=C(.151*w(u),p*k,S(0,.8,g)),j=S(.67,1,f),M=.189*f,q=o>0?.398:.278,F=D(M/.087),R=.404-.046*S(.034,.203,M),L=C(q,R,o>0?S(.035,.088,M):F),E=o>0?.068*(1-S(.019,.091,M)):.139*(1-F**1.99),V=C(C(n1,L,g),r1(g),j),B=Si(.118*T(u),.143-.043*f,.121-.016*f,E,g),K=C(B,Ah(g),f**3.15),_=.0052*T(34*f+g*11)*lo(g-.729,.272)*S(.28,.68,f)*S(1,.86,f);d.set(z+x*p,V,o*(K+x+_))};s.patch(i,e?.body??(n.hero?Th:15851464),t?60:24,t?42:14,a,1,1,(l,h)=>{const d=lo(h-.47,.14)*(1-S(.01,.21,Math.min(l,1-l)));return(.73+.31*S(.111,.35,h))*(1-.38*d)*(.96+.057*w(l*22+3*h))});const r=(l,h)=>(a(.5+.5*l,1,h),h.y+=9e-4,h),c=Array.from({length:23},(l,h)=>r(.391+h*.605/22,y()));if(s.tube(c,.00214,"binding",e?.seam??4473415,5),!!t)for(let l=0;l<16;l++){const h=r(.412+.034*l,y()),d=r(.43+.034*l,y());h.y+=.0021,d.y+=.0021,s.rod(h,d,48e-5,6e-4,"binding",7695973,4)}}},s=>{if(s.y<.107)return["hip",.73*S(.107,0,s.y)];const o=S(.081,.149,W(s.x))*S(.106,.177,s.y);return[s.x<0?"capL":"capR",o]})}function wc(n,e,t){const s=!t||t.fine,o=e>0?0:.006,i=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(i.length=8);const a=u=>{const g=i.map((m,b)=>y(m[u]*e,m[u+1],m[u+2]-o*S(4,7,b)));return new Ot(g,!1,"catmullrom",.47)},r=a(0),c=a(3),l=(u,g,m,b=0)=>{const v=r.getPoint(g),x=c.getPoint(g),k=r.getTangent(g),z=y().crossVectors(x.clone().sub(v),k).normalize().multiplyScalar(e);m.copy(v).lerp(x,u);const j=.0029*w(u*P)+7e-4*T(g*44+u)+b;return m.addScaledVector(z,j),m},h=s?6:3,d=i.length*h,p=(u,g,m=0)=>l(u,g/d,y(),m);n.patch("binding",t?.lining??9863531,s?6:3,d,(u,g,m)=>{l(u*.355-.015,g*6.6/(i.length-1),m)},.041,.33,(u,g)=>.51+.25*w(u*P)),n.patch("binding",t?.lining??7693135,s?6:3,d,(u,g,m)=>{l(-.228*u,g*5.75/(i.length-1),m),m.y-=.024*u},.046,.35,()=>.57),n.patch(t?.shell||"shirtBack",t?.body??12960186,s?11:4,d,(u,g,m)=>{l(.03+u*(1.01+.3*S(0,.4,g)),g,m,-.007),m.y-=.004},.31,.746,()=>.72),n.patch(t?.trim||"sleeve",t?.edge??16777215,s?10:5,d,(u,g,m)=>{const b=.23-.21*S(5.2,6.16,g*(i.length-1));l(C(b,1,u),g,m,.0014)},t?.181:.263,t?1.543:.711,(u,g)=>1.02+.09*w(4.3*u)+.052*w(19*g));for(const[u,g]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const m=Array.from({length:d+1},(b,v)=>p(u>.5?u:u-.19*S(5.2,6.16,v/h),v,.0024));n.tube(m,g,t&&u<.99?"metal":"binding",t?.seam??(u<.24?8089697:a1),4)}if(!s)return;const f=Math.ceil(r.getLength()/.0076);for(let u=0;u<f;u++){const g=p(.874,d*(u+.07)/f,.0028),m=p(.873,d*(u+.69)/f,.0028);n.rod(g,m,49e-5,46e-5,"binding",8813421,3)}}function E1(n,e){wc(n,1,e),wc(n,-1,e)}function B1(n,e,t){const s=!t||t.fine,o=kt(e),i=ne(o>0?782:971),a=va*o;n.piece("sleeve"+e,r=>{const c=(h,d,p)=>{const f=U*h+P*o*.5,u=w(f)*o,g=T(f),m=g<0?-1:1,b=.5+Math.asin(D(u,-1,1))/P,v=S(-.77,.87,u),x=S(.977,.406,d),k=.008*w(3*f+d*2.1)+.005*w(5*f-2*d)+.0041*T(2*f-7*d),j=(.0059*w(5*f-1.9*d+.56*T(11*d))+.0032*w(9*f-d*3.3)+.0018*T(f*14+d*4)+.0028*T(21*d+4*f)*lo(d-.29,.21)+.0022*T(36*d-3*f)*lo(d-.54,.29))*x,M=Si(va+.084*u,va+.073*u,.164+.071*u+.024*v,Fh(b),d),q=n.hero||t?Si(.011+.021*v+.006*g,.093+.037*v,.136+.197*v,r1(b),d):Si(.111+.018*v+.006*g,.163+.018*v,.17+.197*v,r1(b),d),F=Si(.092*g,.085*g,.101*g,m*Ah(b),d);p.set(o*(M+j*u)-a,q-gp+k*x,F+j*g)};r.patch(t?.shell||"sleeve",t?.body??(n.hero?Th:15326143),s?84:26,s?33:13,c,1,1,(h,d)=>{const p=U*h+P*o*.5;return(1-.28*S(.09,-1,w(p)*o)*S(.086,.655,d))*(.93+.071*w(d*7+h*9))});const l=(h,d)=>{const p=y();return c(h,d,p),p};t&&r.patch(t.trim,t.edge,s?72:24,5,(h,d,p)=>{c(h,.004+.086*d,p),p.x*=s?1.044:1.075,p.z*=s?1.052:1.074},1.5,.124);for(const h of t?[.004,.093,.973]:[.007,.051,.067,.95,.987])r.tube(Array.from({length:s?85:29},(d,p)=>l(p/(s?84:28),h)),h<.01?.00222:.00106,"binding",t?.seam??(h<.01?4670794:a1),4);if(r.patch(t?.shell||"sleeve",t?.lining??7367009,s?48:24,6,(h,d,p)=>{c(h,0,p),p.x*=1-.46*d,p.z*=1-.35*d,p.y+=.028*d},.93,.15,()=>.65,!0),!t)for(let h=0;h<46;h++){const d=i(),p=l(d,0);r.rod(p,p.clone().add(y(.003,-.008*i(),.001)),69e-5,9e-5,"binding",X(a1,.72+i()),3)}},r=>{const c=r.x*o+va,l=S(.276,.191,c)*(n.hero||t?S(-.177,-.153,r.y):S(-.17,-.144,r.y));return l>0?["cap"+e,l]:null})}const Rs=12552782,vp=9927008,yp=12425335,mn=6176043;function xp(n,e){const t=new Ot([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(o,i,a)=>{a.copy(t.getPoint(i));const r=t.getTangent(i),c=(o-.5)*.031,l=Math.atan2(r.x,Math.hypot(r.y,r.z));return a.x=e*(a.x+c*T(l)),a.y+=c*w(l),a.z+=e*.0024+.0014*w(P*o),a};n.patch("hide",yp,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])n.tube(Array.from({length:34},(i,a)=>s(o,a/33,y())),.00198,"binding",mn,5);for(const o of[0,1])n.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",Rs,7);n.frame(.099*e,.31,-.13,N(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",Rs,14,4)}function wp(n){const e=ne(8168);n.piece("hip",t=>{const s=t.frame(0,.147,0);for(const r of[-1,1])xp(s,r);const o=(r,c,l)=>{const h=2*r-1,d=.101+.097*S(0,.333,c)+.027*c,p=.091-.041*S(.127,.53,c),f=(.01*w(13*h+c*4.6)+.006*T(24*h-c*4))*(.26+.64*c),u=S(.316,.964,c);return l.set(h*d,.268-.717*c+.008*T(4*r+.6)*c+.028*S(.93,1,c)*h*h,-.188+.013*c-.092*u+h*h*p*S(0,.276,c)+f+.004*w(45*c+4*r)),l};s.patch("hide",X(13674117,1.38),42,48,o,1,1,(r,c)=>.95-.43*c+.097*w(6*r+5*c)-.26*S(.828,.97,c));for(const r of[0,1,2,3]){const c=d=>r<2?o(r,d,y()):o(d,r-2,y());s.tube(Array.from({length:41},(d,p)=>c(p/40)),.0046,"binding",5716778,6);const l=r<2?74:40,h=d=>{const p=r<2?o(r===0?.027:.973,d,y()):o(d,r===2?.017:.98,y());return p.z-=.0015,p};for(let d=0;d<l;d++)s.rod(h((d+.04)/l),h((d+.749)/l),96e-5,71e-5,"binding",X(vp,.72+.51*e()),3)}for(const r of[-1,1])s.ball(r*.081,.251,-.19,.006,.006,.0026,"metal",Rs,8);for(const r of[-1,1])s.ball(r*.169,.085,-.128,.006,.006,.0038,"metal",Rs,8);s.patch("hide",13216394,52,7,(r,c,l)=>{const h=r*U;l.set(.208*w(h),-.041+.061*c-.015*T(2*h),.175*T(h)-.024)},2,.37,(r,c)=>.54+.26*w(c*P));for(const r of[-.055,.007])s.ring(0,r,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,N(.056,-.38,-.124));for(const r of[-1,1])i.box(.041*r,0,0,.006,.078,.008,"metal",Rs),i.box(0,.036*r,0,.081,.005,.008,"metal",Rs);i.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",Rs,5);for(let r=0;r<3;r++)s.ball(.017-r*.021,-.022,-.202+.002*r,.0026,.0026,.002,"metal",2434088,6);const a=s.frame(-.198,-.055,-.011,N(-.071,.366,.173));a.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",mn,17),a.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let r=0;r<2;r++){const c=r===0?.042:-.014;a.rod(y(0,-.039,c),y(-.026,.114-.049*r,c),.012,.015,"metal",r===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*S(.084,-.29,t.y)*S(0,.17,W(t.x))]:["body",S(.084,.279,t.y)]),n.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const a=(s-.5)*U,r=.008*T(a*9-3.17*o)+.004*T(19*a+5*o);i.set((.189+.041*o+r)*w(a),.151-o*.29+.012*T(5*a)*o,(.135+.044*o+r)*T(a)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",S(.087,-.18,t.y)])}function kp(n){D1(n),n.piece("body",E1),wp(n);for(const e of x0){const t=kt(e);B1(n,e),n.piece("upper"+e,s=>{const o=(i,a,r)=>{const c=i*U,l=.075+.006*w(P*a)+.0023*w(6*c+8*a);return r.set(l*w(c),-.224+a*.067+.008*T(c),l*1.044*T(c)),r};s.patch("sleeve",13944753,36,7,o,1,.35,(i,a)=>.83-.12*w(9*a));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(a,r)=>o(r/36,i,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,a,r)=>.894+.08*T(4*a)-.17*S(2,5,r))},s=>["fore"+e,.44*S(-.224,-.323,s.y)]);for(const s of[2,4])Vs(n,s+(e==="R"?0:1));n.piece("fore"+e,s=>{const o=(i,a,r)=>{const c=U*i,l=.039+.028*a+.0028*T(39*a-1.78*w(c))+.004*w(a*P);return r.set(l*w(c),-.279+.193*a+.012*T(2*c+a),l*1.052*T(c)),r};s.patch("hide",13412487,32,31,o,1,.99,(i,a)=>.67+.17*T(4*i+a)+.06*w(a*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(a,r)=>o(r/28,i,y())),i<.8?.0044:.0033,"leather",mn,6);for(let i=0;i<2;i++){const a=Array.from({length:31},(r,c)=>o(c/30,.16+i*.52+(i>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(a,.006,"binding",X(mn,.89+i*.36),6)}for(let i=0;i<4;i++){const a=.19+.19*i,r=o(.5-.25*t,a,y());s.ball(r.x*1.053,r.y,r.z,.0033,.0047,.0043,"metal",Rs,7)}})}}const _s=(n,e,t,s,o,i,a,r,c,l=!1)=>({shell:n,trim:e,body:t,edge:s,seam:o,lining:i,sash:a,hide:r,length:c,fine:l}),Ph={guide:_s("ivory","mist",15334143,11917286,11636051,13034459,3890272,5260602,.978,!0),stranger:_s("blackSilk","scarlet",15853284,13019539,9990746,3551282,6561833,3614249,.809,!0),bandit:_s("blackSilk","scarlet",14276566,12754831,7951939,3681062,7350052,4600113,.622),vendor:_s("ivory","scarlet",15243377,16238224,11370837,15125908,6895657,6636084,.947),elder:_s("ivory","mist",7307139,10271402,8482906,12762016,4344134,5259576,.895),hunter:_s("ivory","mist",7500870,13151625,8876098,12097906,4407340,6503721,.613),villager:_s("ivory","ivory",5533815,9941679,7825497,14006681,5260341,6833971,.551)},ps=(n,e)=>Math.exp(-(n*n)/(e*e)),Zo=6791058,Jo=4143424,vo=9398856,kc=10717027;function et(n,e,t,s,o,i,a,r,c,l="binding"){const h=Array.from({length:a+1},(d,p)=>{const f=y();return e(C(t,o,p/a),C(s,i,p/a),f),f});n.tube(h,r,l,c,4)}function Lh(n,e,t,s,o=11){const i=n.frame(e.x,e.y,e.z),a=ne(141);i.cyl(0,-.009,0,.008,.015,"metal",vo,10);for(const r of[-.005,-.012])i.ring(0,r,0,.0083,.0083,.0016,"binding",8737836,9,4);for(let r=0;r<o;r++){const c=r/o*U,l=.007*w(c),h=.007*T(c),d=t*(.91+.14*a());i.tube([y(l*.76,-.013,h*.76),y(l,-.028,h),y(l*1.4,-.57*d,h*1.5+.008),y(l*1.69+a()*.003,-d,h*1.74+.009)],[.0019,.0027,.0026,28e-5],"binding",X(s,.56+.87*a()),3)}}function ei(n,e,t,s,o,i,a){const r=n.frame(e,t,s,N(P/2));r.ring(0,0,0,o,o,.0026,"metal",i,22,4),r.ring(0,-7e-4,0,o*.82,o*.82,o*.116,"metal",a?Zo:Jo,28,6),r.ball(0,.001,0,o*.27,.004,o*.27,"metal",a?Zo:6300196,12);for(let c=0;c<4;c++){const l=r.frame(0,0,0,c*P*.5),h=[y(.03*o,0,.21*o),y(.34*o,0,.27*o),y(.49*o,0,.51*o),y(.33*o,0,.68*o),y(.22*o,0,.51*o)];l.tube(h,.0016,"metal",i,4)}}function zp(n,e){const t=n.masked,s=e.fine,o=n.role==="guide",i=s?64:28;n.piece("hip",a=>{const r=(d,p,f)=>{const u=U*d,m=w(p*27+u+1.2*T(3*u+5*p))*.0027+w(p*13+2*u)*.0024+.011*w(P*p);f.set((.165+m)*w(u),.119+.116*p+.009*w(u+.5),(.137+m)*T(u))};a.patch("linen",e.sash,i,s?24:13,r,1.03,.19,(d,p)=>.78+.16*T(7*p));for(const d of[-1,1]){const p=(f,u,g)=>{const m=U*f,b=.006*w(P*u)+d*.002,v=(u-.5)*.037+.184;g.set((.177+b)*w(m),v+d*.024*w(2*m-.713)+.003*T(5*m),(.147+b)*T(m))};a.patch(e.trim,t?13534822:e.edge,i,6,p,3.34,.138,(f,u)=>.89+.12*w(u*P)),et(a,p,0,.056,1,.056,i,.00171,e.seam),et(a,p,0,.971,1,.971,i,.0015,e.seam)}const c=(d,p,f)=>{const u=U*d,g=.003*T((p-.5)*P);f.set((.183+g)*w(u),.141+.052*p+.0051*T(2*u),(.155+g)*T(u))};a.patch("hide",X(e.hide,3.54),i,6,c,2.46,.223);for(const d of[.03,.941])et(a,c,0,d,1,d,i,.0022,e.hide);const l=o?11374693:t?vo:7758148;if(s||t)for(let d=0;d<10;d++){if(d===5)continue;const p=U*d/10,f=.167+.0051*T(2*p),u=a.frame(.184*w(p),f,.157*T(p),p);u.box(0,0,0,.026,.055,.008,"metal",l),u.box(0,0,.004,.021,.047,.005,"metal",o?3692887:Jo);for(const g of[-.016,.016])u.ball(0,g,.008,.0038,.0038,.0026,"metal",l,6)}const h=a.frame(.013,.177,-.161,N(0,-.081,-.05));h.box(0,0,0,.122,.057,.017,"metal",l),h.box(0,0,-.011,.114,.052,.011,"metal",o?3299674:Jo);for(const d of[-1,1])h.box(.044*d,0,-.019,.021,.019,.003,"metal",l,N(0,0,P/4)),h.ball(.044*d,0,-.019-.003,.008,.007,.003,"metal",o?Zo:4927013,8);if(s&&ei(h,0,0,-.021,.031,e.seam,o),n.role==="hunter"||n.role==="villager"){const d=a.frame(.151,.161,.048,N(-.13,.613,-.14));d.tube([y(0,0,0),y(.044,-.062,-.019),y(.064,-.122,-.022)],.012,"leather",e.hide,6);const p=d.frame(.065,-.18,-.02);p.loft([[-.083,.018,.028],[-.066,.056,.067],[-.031,.058,.072],[.014,.051,.064],[.032,.044,.057],[.043,.028,.041],[.059,.005,.011]],"leather",7294262,21,(f,u,g)=>(f.x+=.004*T(u*5),g===4?.6:1)),p.ring(0,.04,0,.047,.059,.007,"binding",10122833,13,4)}}),n.piece("strap",a=>{const r=a.frame(-.032,.023,-.247,N(.12,.05,-.123));for(const c of[-1,1]){const l=(h,d,p)=>{const f=(h-.5)*.043;p.set(c*(.023+.013*d+w(6*d+c)*.012)+f,.004-d*(c===1?.233:.321),-.015-.048*d+.018*w(d*4+c)+.007*T(9*h+d))};r.patch(e.trim,e.edge,7,13,l,.15,1.1);for(const h of[.04,.96])et(r,l,h,0,h,1,12,.00132,e.seam)}if(s){const c=r.frame(.082,-.016,.015,N(.19,-.021,-.46));c.tube([y(0,0,0),y(.008,-.027,-.013),y(.016,-.089,-.025),y(.016,-.138,-.035)],.0034,"binding",e.sash,6);const l=c.frame(.016,-.162,-.036);ei(l,0,0,0,.038,e.seam,o),Lh(l,y(0,-.036,0),.114,o?3965302:9384488)}},a=>["hip",S(-.11,-.009,a.y)])}function Sp(n,e){const t=e.fine,s=n.role==="guide",o=t?38:19,i=t?42:19,a=e.length>.75;n.piece("hip",r=>{const c=(l,h,d)=>{const p=U*l,f=.161+(a?.096:.061)*h-.006*w(P*h)+h*.006*w(12*p+2*h);d.set(f*w(p),.184-(a?e.length-.091:.423)*h,(.125+(a?.067:.036)*h)*T(p))};r.patch(e.shell,X(e.body,.61),o,15,c,2.3,.88)},r=>[r.x<0?"thighL":"thighR",(a?.63:.77)*S(.12,-.221,r.y)*S(.015,.115,W(r.x))]);for(const r of x0){const c=kt(r);n.piece("robe"+r,l=>{const h=(f,u,g,m=0)=>{const b=u*((a?.112:.087)+.029*w(P*u)),v=S(.14,.937,u),x=C(-.128+.232*v,P+(r==="L"?.287:.042)-v*.397,f),k=.011*w(15*x-2*u+.91*w(4*x))+.0034*w(27*x-4*u)+.003*T(7*x+.75*u),z=.172+b+.014*w(P*u)+m+(.24+.76*S(0,.78,u))*k,j=.122*(1-w(P*f))+.024*T(7*f+c)+.019*w(21*f),M=c*z*w(x),q=.076-u*(e.length-.02)+u**3*j+.009*w(7*f+4*u),F=(z-.027-.024*v)*T(x)+.031*v;g.set(M-c*.122,q,F)};l.patch(e.shell,e.body,o,i,h,1.48,2.24,(f,u)=>(.95-.19*u+.061*w(47*f-3*u))*(.68+.32*S(0,.138,u)));const d=(f,u,g)=>h(f,.946+.054*u,g,.0067);l.patch(e.trim,e.edge,o,4,d,2.27,.173);for(const f of[.056,.969])et(l,d,0,f,1,f,o,.00167,e.seam);const p=(f,u,g)=>h(.934+.066*f,u,g,.0079);if(l.patch(e.trim,e.edge,5,i,p,.193,t?3.67:1.4,(f,u)=>1-.23*u),et(l,p,.024,0,.024,1,i,.00139,e.seam),t)for(const f of[.84,.872,.931])et(l,(g,m,b)=>h(g,f,b,.0012),0,0,1,0,o,94e-5,e.seam)},l=>l.y>-.143?["hip",S(-.143,.061,l.y)]:l.y<-.303?["robeEnd"+r,S(-.303,-.686,l.y)]:null)}n.piece("back",r=>{const c=(d,p,f)=>{const u=(d-.5)*2,g=(s?.185:.126)+p*.062,m=e.length-.015-.088*u*u+.018*T(17*d);f.set(u*g,-p*m+.013*w(8*d),.038+.156*p-.091*u*u+.036*w(P*p)+.017*p*w(32*d+p))},l=t?37:16;r.patch(e.shell,X(e.body,.95),l,i,c,.93,a?1.97:1.21,(d,p)=>.97-.27*p+.058*w(28*d));for(const d of[.026,.976])et(r,c,d,0,d,1,i,.0022,e.seam);const h=(d,p,f)=>{c(d,.939+.061*p,f),f.z+=.003};if(r.patch(e.trim,e.edge,l,3,h,1.86,.246),t)for(const d of[.031,.042,.964,.976])et(r,c,d,0,d,1,i,.00135,e.seam,"metal")},r=>["backEnd",S(-.21,-.493,r.y)])}function Mp(n,e,t){const s=kt(e),o=t.fine,i=n.role==="guide",a=n.court,r=o?44:21;B1(n,e,t),n.piece("fore"+e,c=>{const l=u=>.044+.037*(1-u)+.017*w(P*u),h=(u,g,m)=>{const b=u*U,v=(i?.026:n.woman?.02:.004)*w(P*g)*S(.18,.495,g),x=l(g)*(.793+.207*S(.14,.51,g))+(.0051*w(5*b+2*g)+.0037*T(9*b+11*g)+.0044*T(23*g+3*b));m.set(x*w(b)+v*s*.38,.071-.337*g+.006*T(3*b+5*g),x*1.072*T(b)+v)},d=n.masked?.468:n.woman||i?1:.687,p=(u,g,m)=>h(u,g*d,m);c.patch(t.shell,t.body,r,o?27:14,p,.989,.683,(u,g)=>.77+.13*w(14*g+7*u)+.073*w(19*g+9*u));const f=(u,g,m)=>{p(u,.847+.153*g,m),m.x*=1.047,m.z*=1.05};c.patch(t.trim,t.edge,r,5,f,1.41,.197);for(const u of[.048,.93])et(c,f,0,u,1,u,r,.00161,t.seam);if(c.patch("linen",t.lining,r,3,(u,g,m)=>{f(u,.998,m),m.x*=1-.637*g,m.z*=1-.633*g,m.y+=.027*g},.44,.09,()=>.39),d<1){const u=n.masked?.059:.073,g=(m,b,v)=>{const x=m*U,k=.04+.019*b+.0023*w(31*b+5*x);v.set(k*w(x),-.272+(.276-u)*b,k*1.111*T(x))};c.patch("hide",X(t.hide,3.9),r,15,g,1,.69);for(const m of[.04,.184,.751,.963])et(c,g,0,m,1,m,r,.0031,t.hide);for(let m=0;m<4;m++){const b=-.257+m*.044,v=.043+m*.005,x=c.frame(0,b,0,N(.105*T(3*m),1.1*m,.138*s*w(m*3)));x.loft([[-.016,v,v*1.096],[-.012,v+.006,v*1.096+.007],[.011,v+.008,v*1.09+.008],[.014,v,v*1.09]],"leather",X(t.hide,1.24),r),m%3===0&&x.ring(0,-.011,0,v+.004,v*1.091+.007,.00183,"metal",t.seam,r,4)}if(n.masked){const m=(b,v,x)=>{const k=(b-.5)*2.09+P*.5*s,z=.053+.021*v+.006*ps(b-.5,.089);x.set(w(k)*z,-.241+.112*v+.048*v*ps(b-.5,.271),T(k)*z*1.113)};c.patch("metal",Jo,15,7,m);for(const b of[.03,.947])et(c,m,0,b,1,b,16,.0029,vo,"metal");for(const b of[.067,.433,.57,.94])et(c,m,b,.01,b,.983,7,.00178,6444105,"metal")}}},c=>c.y>-.058?["upper"+e,S(-.061,.062,c.y)]:null),Vs(n,e==="R"?2:3),a&&n.masked&&Vs(n,e==="R"?4:5)}function jp(n){const e=Ph[n.role];D1(n,e),n.piece("body",t=>{if(E1(t,e),n.masked){Fp(n,t,e);return}if(n.role!=="guide")for(const s of[-1,1]){const o=y(.065*s,.273,-.107),i=new Ot([o,y(.104*s,.227,-.116),y(.14*s,.171,-.082),y(.158*s,.157,-.031)]);t.tube(i.getPoints(14),.0018,"binding",e.seam,4)}}),zp(n,e),Sp(n,e),n.role==="guide"&&Ap(n,e),(n.role==="elder"||n.role==="hunter")&&Pp(n,e),n.role==="villager"&&Lp(n,e);for(const t of x0)Mp(n,t,e),n.masked&&Tp(n,t,e)}function qp(n,e){const t=Ph[n.role],s=kt(e),o=t.fine?37:17,i=n.role==="guide",a=n.masked,r=t.seam,c=a||i,l=a?2696749:i?8028798:n.woman?4208178:4603188,h=a?2366753:i?4209460:5062194;n.piece("thigh"+e,d=>{const p=(f,u,g)=>{const m=U*f,b=ps(u-.18,.155),v=.066+.029*u+.008*w(P*u)+(.004+.002*b)*w(m*11+.41*w(11*u))+b*(.0064*T(51*u-4*m)+.004*w(m*3+u*76));g.set(w(m)*v,-.486+.557*u,T(m)*v*1.093-.02*b)};d.patch("linen",l,o,t.fine?28:17,p,.74,.82,(f,u)=>.86-.17*u+.135*w(23*f+4*u))},d=>d.y>-.074?["hip",S(-.072,.061,d.y)]:d.y<-.361?["shin"+e,.886*S(-.36,-.473,d.y)]:null),n.piece("shin"+e,d=>{d.loft([[-.346,.039,.049],[-.227,.051,.056],[-.156,.056,.06],[-.099,.064,.069],[-.083,.075,.081],[-.041,.071,.077],[.004,.073,.077],[.063,.066,.074]],"linen",l,o,(f,u,g)=>{const m=.0043*w(8*u+g)+.0021*w(15*u-g*.416);return f.x+=w(u)*m,f.z+=T(u)*m,.86+.1*w(P*g)});const p=(f,u,g)=>{const m=U*f,b=.053+.018*u+.0057*w(P*u)-.007*ps(u-.19,.143),v=.0021*w(42*u+4*m)+.0039*w(32*u-m*3)*ps(u-.256,.154);g.set((b+v)*w(m),-.442+.348*u+.027*u*u*T(m+P),.021*(1-u)+(b+v)*1.117*T(m))};d.patch("hide",X(h,4.47),o,26,p,.994,1,(f,u)=>.71+.27*u+.056*T(35*f));for(const[f,u]of[.161,.715,.924].entries()){const g=(m,b,v)=>{p(m,u+.072*b,v);const x=m*U;v.x+=.0048*w(x),v.z+=.0055*T(x)};d.patch("leather",X(t.hide,1.21),o,5,g,.6,.042);for(const m of[.02,.983])et(d,g,0,m,1,m,o,.00153,c&&f===2?r:h,c?"metal":"binding");if(c||f===0){const m=y();g(.5+.167*s,.5,m);const b=d.frame(m.x,m.y,m.z,.97*s);b.box(0,0,-.002,.023,.018,.006,"metal",r,N(0,0,P/4)),b.ball(0,0,-.005,.006,.006,.003,"metal",i?Zo:Jo,6)}}if(c)for(const f of[-1,1]){const u=(m,b,v)=>{p(m,b,v),v.z-=.002,v.x+=.0026*f},g=.5-f*.108;et(d,u,g,.029,g,.99,24,.00154,r)}},d=>d.y>-.067?["thigh"+e,.93*S(-.067,.065,d.y)]:null)}function Tp(n,e,t){const s=kt(e),o=n.court;n.piece("upper"+e,i=>{const a=o?4:2,r=o?32:16,c=e==="R"?.91:1.052;for(let l=a-1;l>=0;l--){const h=.043-l*.039,d=(f,u,g,m=0)=>{const b=(f-.5)*3.747,v=T(b*1.68),x=S(1.312,1.895,W(b)),z=.009+.006*ps(b,.135)+m+.004*T(b*6.3)+.009*u-.00272*l,j=(l===0&&o?.018:.004)*(1-u)**2,M=(.094+z-j)*T(b)*c+.009;return g.set(M*s,h-.063*u+.014*v-.027*x-.015*ps(f-.5,.151)*u**3,(.117+z-j*.27)*w(b)),g},p=o?4275780:4404534;i.patch("metal",X(p,1.13-l*.117),r,9,d,.348,.068,(f,u)=>.723+.241*w(u*P)+.1*T(f*P*4)+.097*w(f*51));for(const[f,u]of[[.014,.0026],[.899,.00102],[.98,.0028]]){const g=Array.from({length:r+1},(m,b)=>d(b/r,f,y(),91e-5));i.tube(g,u,"metal",f>.914?t.seam:f<.1?3156266:8414026,4)}for(const f of[.106,.308,.5,.692,.894]){const u=d(f,.64,y(),.0032);i.ball(u.x,u.y,u.z,.0036,.0034,.0035,"metal",vo,6)}if(o)for(const f of[.286,.699]){const u=Array.from({length:9},(g,m)=>d(f-.008*T(m*1.47),m/8,y(),.005));i.tube(u,.0038,"binding",5251099,5)}}{const l=(p,f,u)=>{const g=(p-.5)*3.93,m=(o?.13:.119)*T(g)*f+.003,b=.105-.062*f*f-.033*f*W(w(g));u.set(m*s,b,.147*f*w(g))},h=o?36:18;i.patch("metal",4143416,h,o?11:6,l,.352,.086,(p,f)=>.72+.37*f);for(const p of[.913,.989])et(i,l,0,p,1,p,h,.00254,t.seam,"metal");for(let p=0;p<7;p+=o?1:2){const f=(p+1)/8;et(i,l,f,.09,f,.917,11,.00161,p%2?t.seam:6049351,"metal")}if(!o)return;const d=i.frame(s*.138,.028,0,N(0,-s*1.571,-.12*s));ei(d,0,0,0,.0316,t.seam,!1)}},i=>["cap"+e,.51*S(-.113,.042,i.y)])}function Fp(n,e,t){const s=t.fine,o=(i,a,r,c=0)=>{const l=(i-.5)*2.274;return r.set((.175+c)*w(l),.092+a*.185-.014*T(l*3),-(.158+c-.011*a)*T(l)-.012*ps(l,.234)),r};e.patch("leather",3746598,25,8,o,.37,.17);for(let i=0;i<(s?5:4);i++){const a=s?12:8;for(let r=0;r<a;r++){const c=(h,d,p)=>{const f=(r+h*.941+.018)/a,u=1-.168*ps(d,.16),g=(r+.49+u*(h-.5)*.964)/a,m=.027*T(2*P*f)+.03*(r%2),b=(i+d*(1.19+.039*T(r)))/(s?5.1:4.1)+m;return o(g,b,p,.002+.0071*(1-d)+.0034*w(P*h)+.002*i)};e.patch("metal",X(Jo,.78+.157*T(r*9.107+i*3)),5,4,c,.031,.042,(h,d)=>.64+.228*w(P*h)+.216*T(d*2.73)),et(e,c,0,.053,1,.053,5,.00117,7494213,"metal");const l=c(.512,.381,y());e.ball(l.x,l.y,l.z,.0026,.0026,.0023,"metal",vo,5)}}for(const i of[-1,1]){const a=new Ot([y(.135*i,.137,-.101),y(.147*i,.27,-.095),y(.145*i,.341,-.062),y(.149*i,.376,-.007),y(.137*i,.364,.055),y(.148*i,.291,.094),y(.124*i,.183,.112),y(.088*i,.071,.124)]),r=(l,h,d)=>{d.copy(a.getPoint(h));const p=(l-.5)*.047;d.x+=i*p,d.y+=.0074*w(P*l),d.z+=.0168*(l-.5)*T(h*P)};e.patch("hide",10982262,6,33,r,.731,1.16,(l,h)=>.64+.299*w(h*4.11));for(const l of[.03,.962])et(e,r,l,0,l,1,33,.00243,vo);const c=e.frame(.151*i,.284,-.097,N(.173,-.548*i));c.box(0,0,0,.052,.032,.012,"metal",t.seam),c.box(0,0,-.006,.04,.024,.011,"leather",t.hide),c.ball(0,0,-.013,.005,.005,.003,"metal",vo,7)}if(s){const i=(a,r,c)=>{const l=a*U,h=.111+.057*r+.008*T(r*27+2*l)+.004*T(l*7-r*9);c.set(h*w(l),.412-.131*r+.033*T(l-.492)*r+.014*w(3*l+r*4),(.047+h)*T(l))};e.patch("blackSilk",8549239,58,21,i,1.66,.377,(a,r)=>.742+.179*w(23*r+6*a)),et(e,i,0,.976,1,.976,63,.0027,5519155),ei(e,-.091,.243,-.173,.036,t.seam,!1)}}function Ap(n,e){for(const t of x0){const s=kt(t);n.piece("body",o=>{const i=new Ot([y(.053,.11,.138),y(.071,.236,.131),y(.055,.334,.104),y(.071,.398,.058),y(.084,.406,0),y(.089,.378,-.064),y(.09,.334,-.102),y(.093,.257,-.148),y(.105,.172,-.129),y(.115,.082,-.118),y(.126,.013,-.101)]),a=new Ot([y(.155,.069,.091),y(.173,.161,.088),y(.211,.251,.123),y(.236,.353,.098),y(.239,.389,.003),y(.237,.353,-.096),y(.221,.281,-.137),y(.16,.201,-.118),y(.161,.133,-.069),y(.167,.082,-.061),y(.163,.021,-.054)]),r=(d,p,f,u=0)=>{const g=.007*w(P*d*3.4+p*1.56)+.009*w(P*d)+u;return f.copy(i.getPoint(p)).lerp(a.getPoint(p),d),f.x*=s,f.y+=g*w(P*p)+.009*w(P*d),f.z+=g*T(P*p),f.z+=.005*T(29*d+4*p)*S(0,.34,d),f.multiplyScalar(1-.136*S(.881,.99,p)),f},c=(d,p,f)=>r(.16+.67*d,p,f);o.patch("ivory",15596026,15,46,c,.471,2.47,(d,p)=>.938+.077*w(d*P)+.083*T(p*19));for(const d of[-1,1]){const p=(f,u,g)=>r(d>0?.83+.17*f:.16*f,u,g);o.patch("mist",11913694,6,46,p,.148,2.18);for(const f of[.046,.939])et(o,p,f,0,f,1,46,.00161,e.seam,"metal")}const l=r(.457,.656,y(),.0071),h=o.frame(l.x,l.y,l.z,N(.242,-.391*s,.179*s));ei(h,0,0,0,.024,e.seam,!0);for(let d=0;d<2;d++){const p=Array.from({length:19},(f,u)=>{const g=u/18,m=l.clone().lerp(y(0,.198-d*.015,-.156),g);return m.y-=.033*w(P*g),m.z-=(.0101+d*.003)*w(P*g),m});if(o.tube(p,.00149,"metal",e.seam,4),!d)for(let f=1;f<7;f++){const u=p[f*2];o.ball(u.x,u.y,u.z,.0029,.0031,.0028,"metal",f%2===0?kc:Zo,6)}}},o=>o.y<.106?["hip",S(.106,.039,o.y)]:["cap"+t,.781*S(.129,.226,W(o.x))*S(.151,.288,o.y)])}n.piece("body",t=>{const s=t.frame(0,.191,-.158,N(.152,0,0));ei(s,0,0,0,.0241,e.seam,!0),s.rod(y(0,-.023,0),y(0,-.041,0),.0027,.0021,"metal",kc,6),s.ball(0,-.051,0,.0079,.013,.007,"metal",Zo,11)})}function Pp(n,e){const t=n.role==="hunter",s=ne(t?184:1496),o=t?4139553:9466445,i=t?5455150:7957856;n.piece("body",a=>{const r=(p,f)=>S(.237,.861,W(p))*w(f*P),c=(p,f,u,g=0)=>{const m=U*p-P+.114,b=w(m),v=T(m),x=v*.5+.5,k=.0031*w(7*m+f*27)+.0041*T(13*m-7*f)+.0084*T(31*f+m)+.0033*w(41*f+3*m),z=S(.031,.972,f),j=b*(t?.68:.16),M=.094+k+.009*w(3*m)+.003*x,q=.293-.036*j+.013*w(4*m)+.008*w(m*14),F=.208+.013*x+.041*v*v-.081*j+.017*w(4*m-.78),R=.174+.006*x+.008*w(3*m+1.86),L=k*.693+g+.017*w(f*P)+.008*r(b,f),E=(t?.007:.003)*w(33*m+f*2.1),V=w(P*f*.5);return u.set((C(M,q,V)+L)*b,.416+.021*v+.009*w(4*m)-z*(.427+.024*v-F+E)+k*.633-.019*j+.021*r(b,f),(C(.118,R,V)+L)*v),u};a.patch("linen",i,64,21,c,1.81,.44,(p,f)=>.84+.13*T(27*f)+.15*w(18*p-7*f));const l=(p,f,u)=>c(p,.824+.176*f,u,.00271);a.patch(t?"leather":"ivory",t?5584672:9273446,64,5,l,2.3,.29);for(const p of[.019,.249,.899,.993])et(a,l,0,p,1,p,64,.0021,o);for(let p=0;p<(t?774:67);p++){const f=t?s():p/67,u=t?.468+.52*s():.967,g=c(f,u,y(),.0026),m=y(g.x,0,g.z).normalize(),b=t?.022+.035*s():.019+.013*s(),v=g.clone().addScaledVector(m,.006+s()*.014);v.x+=s()*.014-.007,v.y-=b;const x=g.clone().lerp(v,.58).addScaledVector(m,.006);a.tube([g,x,v],t?[.0038,.0023,9e-5]:[.0023,.0037,.0013],t?"hair":"binding",X(t?s()<.19?9008210:5256745:9596752,.59+.76*s()),3)}const h=c(.011,.604,y(),.0084),d=a.frame(h.x,h.y,h.z,-.19);if(d.ball(0,0,0,.024,.024,.007,"metal",e.seam,12),d.ball(0,0,-.004,.015,.015,.009,"metal",t?5653040:6455669,10),!t){Lh(d,y(0,-.012,-.011),.094,7947060,8);for(let p=0;p<17;p++){const f=.164+p*.0043;a.rod(c(f,.795,y(),.004),c(f+.002,.847,y(),.004),.00112,.00129,"binding",13021319,4)}}},a=>[a.x<0?"capL":"capR",.73*S(.111,.29,W(a.x))])}function Lp(n,e){n.piece("body",t=>{const s=t.frame(0,.202,.201,N(.137,0,.061)),o=ne(1967);s.loft([[-.183,.103,.064],[-.164,.157,.079],[-.097,.173,.093],[.078,.162,.094],[.164,.112,.081],[.17,.002,.003]],"linen",7824453,23,(i,a,r)=>(i.z+=w(11*a+r)*.012,.66+o()*.39));for(const i of[-1,1]){const a=new Ot([y(i*.111,.015,.276),y(i*.111,.224,.298),y(i*.112,.358,.223),y(i*.136,.326,.132),y(i*.137,.37,.069),y(i*.135,.385,-.028),y(i*.122,.329,-.096),y(i*.113,.235,-.121),y(i*.135,.132,-.086),y(i*.164,.073,-.026),y(i*.168,.066,.065),y(i*.117,.04,.189),y(i*.111,.015,.276)]),r=(c,l,h)=>{h.copy(a.getPoint(l)),h.x+=i*(c-.5)*.034,h.z+=.005*(c-.5)*T(l*U)};t.patch("hide",12625285,4,39,r,.38,1.2);for(const c of[.038,.967])et(t,r,c,0,c,1,39,.0026,e.hide)}for(const i of[-.119,-.091,.039,.069])s.frame(0,i,0,N(.061,0,i*.48)).ring(0,0,0,.177,.103,.007,"binding",9991504,21,5)})}const Oi=16,Ni=7,Jt=Oi+1,ko=Jt*(Ni+1),Wo=.089,V1=-.333,Rh=1.713,Rp=y(),ya=y(),xa=y(),fi=y(),Cp=new Ut,Dp=y(),Yn=y(),zc=y(),_t=y(),E0=y(),ho=new He,Ch=n=>"fold"+n,Dh=n=>n<ko?-1:1;function Eh(n){const e=D((.151-n)/.411);return[.154+.069*e,.129+.045*e]}function Bh(n){const e=Dh(n),t=n%ko,s=t%Jt/Oi,o=Math.floor(t/Jt)/Ni,i=C(Wo,V1,o),a=(2*s-1)*Rh,[r,c]=Eh(i);return y(e*r*w(a),i,e*c*T(a))}function Ep(n,e,t){const s=t<0?0:ko,o=n.ids.size;for(let a=s;a<s+ko;a++){const r=Bh(a);n.joint(Ch(a),"hip",r.x,r.y,r.z)}const i=n.joints.get("hip").pos.y;for(let a=e;a<n.geo.start;a++){const[r,c,l]=Rp.fromArray(n.geo.p,a*3).toArray(),[h,d]=Eh(c-i),p=Ge(t*r/h,t*(l-.004)/d),f=D(.5+.5*p/Rh)*Oi,u=D((Wo-c+i)/(Wo-V1))*Ni,g=J(Oi-1,Math.floor(f)),m=J(Ni-1,Math.floor(u)),b=o+m*Jt+g,v=a*4,x=f-g,k=u-m;n.indices[v]=b,n.indices[v+1]=b+1,n.indices[v+2]=b+Jt,n.indices[v+3]=b+Jt+1,n.weights[v]=(1-x)*(1-k),n.weights[v+1]=x*(1-k),n.weights[v+2]=(1-x)*k,n.weights[v+3]=x*k}}class Sc{hip=y();axis=y();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const o=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=o.length(),o.normalize(),this.bend=D(Ge(-o.z,-o.y),-1.68,1.927),this.flex=Ge(o.x,oe(o.y,o.z))}drape(e,t,s,o){const i=this.bend*s<0?C(.934,.978,t):C(.164,.331,t),a=.5*this.bend*i,r=.5*this.flex*(.81+t*.113);return ho.set(w(a)*T(r),-w(a)*w(r),w(r)*T(a),T(r)*T(a)),o.copy(e).sub(this.hip).applyQuaternion(ho).add(this.hip)}collide(e,t,s){const o=D(_t.copy(e).sub(this.hip).dot(this.axis),0,this.length);_t.addScaledVector(this.axis,-o);const i=_t.lengthSq(),a=.097+.016*S(.011,.109,o)+.003*S(.24,.41,o);if(i>.18*.18)return;const r=Dp.copy(t).sub(this.hip);r.addScaledVector(this.axis,-D(r.dot(this.axis),0,this.length));const c=r.lengthSq();if(c<.177*.177&&c>1e-5){r.normalize();const h=r.dot(_t),d=C(.887,.31,S(.131,.177,ot(c)))*a;if(h<d){const p=(d-h)*s;e.addScaledVector(r,p),_t.addScaledVector(r,p)}}const l=_t.lengthSq();l>=a*a||l<1e-7||e.addScaledVector(_t,(a/ot(l)-1)*s)}}function Mc(n,e,t){const s=e%Jt,o=Math.floor(e%ko/Jt);return ya.subVectors(n[s===Oi?e:e+1].p,n[s===0?e:e-1].p).normalize(),xa.subVectors(n[o===0?e:e-Jt].p,n[o===Ni?e:e+Jt].p),fi.crossVectors(ya,xa),fi.lengthSq()<1e-10?t.identity():(fi.normalize(),xa.crossVectors(fi,ya),t.setFromRotationMatrix(Cp.makeBasis(ya,xa,fi)),t)}const Bp=[[-27,-10,-19,0,0,0,0,0,0],[-27,-12,21,0,0,0,0,0,0],[-44,-177,-2,-26,88,2,-77,-8,-3],[-32,-174,-21,-36,89,-4,-82,-18,-5],[-59,-161,22,-15,74,4,-55,0,-2],[-52,-107,-57,-28,27,42,-13,-17,5],[-47,-173,-1,-17,84,2,-72,2,-2],[-14,-123,22,-14,6,-1,-2,-3,0],[-30,-116,40,-4,4,-2,0,-3,0],[-35,-78,-39,-14,-4,18,0,0,0]];class Vp{previousLift=[0,0];clearance(e,t,s){const{body:o}=e.b,i=e.b[`upper${t}`],a=e.b[`fore${t}`],r=e.b[`hand${t}`],c=s>0?e.mat.uniforms.uGrasp.value.x:e.mat.uniforms.uGrasp.value.y,l=c*(1-c),h=Yn.copy(r.position).applyQuaternion(a.quaternion).add(a.position).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(o.quaternion).add(o.position);if(h.y>.29||h.z<-.56||h.z>.48)return 0;ho.copy(o.quaternion).multiply(i.quaternion).multiply(a.quaternion).multiply(r.quaternion);const d=s>0?this.r.axis.x:-this.l.axis.x;let f=.203*S(.17,.51,d)*S(.303,.028,h.y)*S(.558,.341,W(h.z))*S(.512,.328,s*h.x);for(const[u,g,m,b,v,x,k,z,j]of Bp){E0.set((u+b*c+k*l)*s,g+v*c+z*l,m+x*c+j*l).multiplyScalar(.001).applyQuaternion(ho).add(h);const M=s*E0.x;if(M<.048||E0.y>.186)continue;const q=D(.478-E0.y,.314,.742);for(const{p:F}of this.nodes){const R=s*F.x-M+.018;if(R<=f*q)continue;const L=E0.z-F.z,E=E0.y-F.y,V=L*L+E*E;if(V>=.015625)continue;const B=R-12.6*V;B<=0||(f=H(f,B/q*S(.015625,.004,V)))}}return J(.348,f*1.059)}clearHands(e,t){if(e.mood!=="idle"||e.guard||e.walk<.04||t<=0){this.previousLift.fill(0);return}const s=e.b.body;for(let o=0;o<2;o++){const i=o===0?"L":"R",a=o===0?-1:1;if(a>0&&e.carry.progress>0&&e.carry.progress<1){this.previousLift[o]=0;continue}const r=this.clearance(e,i,a),c=this.previousLift[o]=H(r,this.previousLift[o]*Math.exp(-t*15));c<1e-4||(E0.set(0,0,1).applyQuaternion(ho.copy(s.quaternion).invert()),ho.setFromAxisAngle(E0,a*c),e.b[`upper${i}`].quaternion.premultiply(ho))}}nodes=[];edges=[];l=new Sc;r=new Sc;last=-1;constructor(){for(let e=0;e<2*ko;e++){const t=Bh(e),s=e%Jt,o=Math.floor(e%ko/Jt),i={p:t,v:y(),rest:t.clone(),goal:t.clone(),inv:new He,edge:S(.128,.209,W(t.x)),weight:S(Wo,-.106,t.y),blend:S(-.201,.201,t.x)};this.nodes.push(i);const a=(r,c)=>{const l=this.nodes[r];this.edges.push({a:i,b:l,len:i.p.distanceTo(l.p),stiffness:c})};s&&a(e-1,.338),o&&a(e-Jt,.369),s>1&&a(e-2,.143),o>1&&a(e-2*Jt,.169)}for(let e=0;e<this.nodes.length;e++)Mc(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){const{b:o,animTime:i}=e,a=this.nodes,r=t<=0||this.last<0||Math.abs(i-this.last)>.162;this.last=i,this.l.update(o,"L"),this.r.update(o,"R");const c=D(e.walk+.58*e.air+s),l=S(1,6.7,e.speed),h=D(e.turnSpeed,-4,4),d=(.014+.061*l)*c+.097*s,p=w(i*3.71)+.44*T(i*5.13),f=J(.054,H(0,t)),u=r?1:H(1,Math.ceil(f*90)),g=f/u;for(let m=0;m<a.length;m++){const b=a[m],v=b.rest,x=b.goal,k=Dh(m),z=b.weight,j=D((Wo-v.y)/(Wo-V1));this.l.drape(v,b.edge,k,Yn),this.r.drape(v,b.edge,k,zc),x.lerpVectors(Yn,zc,b.blend).lerp(v,1-z);const M=j*j,q=w(5*i+17*v.x-4*j+k*.63)+.54*w(7.16*i+56*v.x-1.35*j);x.z+=M*((k<0?.27:1)*d+.0052*p+(.0026+.009*c)*q),x.x+=M*((.0062+.0049*c)*p+h*(k<0?.008:-.016)),x.y+=M*(.0026*q+H(0,k*d*.48)),r&&(b.p.copy(x),b.v.setScalar(0))}for(let m=0;m<u;m++){if(!r)for(const{p:b,v,weight:x,goal:k}of a){const z=43-21*x;v.addScaledVector(_t.subVectors(k,b),g*z*z).multiplyScalar(1/(1+1.04*g*z)),b.addScaledVector(v,g)}for(let b=0;b<3;b++){for(const{a:v,b:x,len:k,stiffness:z}of this.edges){const j=_t.subVectors(x.p,v.p).length();if(j<1e-6)continue;const M=D(j,k*.836,k*1.145);if(M===j)continue;const q=.5*(j-M)*C(z,.899,S(1.12,1.89,j/k))/j;v.p.addScaledVector(_t,q*v.weight),x.p.addScaledVector(_t,-q*x.weight)}for(const{p:v,v:x,weight:k,goal:z,rest:j}of a){if(k<.01)continue;const M=.014+.066*S(.06,-.29,j.y);_t.subVectors(v,z),_t.lengthSq()>M*M&&v.copy(z).add(_t.setLength(M)),E0.copy(v),this.l.collide(v,z,k),this.r.collide(v,z,k),!r&&E0.distanceToSquared(v)>1e-6&&x.multiplyScalar(.73)}}}for(let m=0;m<a.length;m++){const b=a[m],v=o[Ch(m)];v.position.copy(b.p),Mc(a,m,v.quaternion).multiply(b.inv)}}}const Gp=5987430,Vh=8878186,jc=5063225,qc=8155744,Tc=15921129,Oo=(n,e)=>Math.exp(-(n*n)/(e*e));function Ps(n,e){const t=D(e)*(n.length-1),s=Math.min(n.length-2,Math.floor(t)),o=t-s,i=n[Math.max(0,s-1)],a=n[s],r=n[s+1],c=n[Math.min(n.length-1,s+2)];return a+.5*o*(r-i+o*(2*i-5*a+4*r-c+o*(3*(a-r)+c-i)))}function Hp(n){const e=new Ot([y(.104,.258,.14),y(.126,.297,.108),y(.141,.334,.079),y(.15,.361,.042),y(.15,.369,.009),y(.146,.364,-.031),y(.14,.35,-.065),y(.126,.334,-.095),y(.091,.311,-.131),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.105),y(-.151,.031,-.074),y(-.164,-.008,-.009)]),t=e.getLength(),s=(i,a,r,c=0)=>{const l=e.getPointAt(a),h=e.getTangentAt(a),d=y(.6*D(l.x/.17,-1,1),S(.214,.353,l.y)*S(.139,.036,W(l.z)),D(l.z/.068,-1,1)),p=y().crossVectors(h,d).normalize(),f=y().crossVectors(p,h).normalize(),u=c+.003*w(i*P)+67e-5*w(a*P*15+i*2);return r.copy(l).addScaledVector(p,.035*(i-.5)).addScaledVector(f,u)},o=Math.ceil(t/.007);n.patch("hide",X(16777215,1.26),8,o,s,.17,.97,(i,a)=>.81+.153*w(P*i)+.074*T(a*31));for(const i of[.03,.97]){n.tube(Array.from({length:o+1},(c,l)=>s(i,l/o,y())),.0018,"binding",6309428,5);const a=Math.round(t/.008),r=i<.5?.112:.888;for(let c=0;c<a;c++)n.rod(s(r,(c+.03)/a,y(),.001),s(r,(c+.64)/a,y(),.001),71e-5,57e-5,"binding",9926487,3)}}function Up(n){D1(n),n.piece("body",e=>{E1(e),Hp(e);const t=e.frame(.074,.292,-.15,N(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",qc),t.box(0,s*.021,0,.039,.004,.005,"metal",qc),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*S(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",S(.082,.143,e.x)*S(.257,.355,e.y)]:null)}function Wp(n){n.piece("body",e=>{const t=ne(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let i=0;i<6;i++){const a=i*1.53,r=(l,h,d)=>{const p=U*l,f=-.038+.015*i+.012*w(p+a)+.007*w(p*3+a)+.036*(h-.5),u=.0042*w(P*h)+.0024*w(p*3+h*8+a)+.0011*T(p*23+6*h+a);d.set((.172+.0012*i+u)*w(p),f,(.141+.0011*i+u)*T(p))};e.patch("trouser",X(13684686,.89+.21*t()),49,6,r,.92,.34,(l,h)=>.57+.46*w(h*P));const c=Array.from({length:51},(l,h)=>{const d=y();return r(h/50,.05,d),d});e.tube(c,.0016,"binding",X(jc,.62+t()*.46),4)}const s=e.frame(.058,.002,-.148,N(-.097,-.114,.062)),o=ne(16511);for(const i of[-1,1]){const a=new Ot(i>0?[y(.094,.017,.079),y(.041,.011,.021),y(.003,.024,-.003),y(-.024,.013,-.009),y(-.018,-.008,-.026),y(.005,-.012,-.025),y(.019,-.004,-.003),y(.014,-.026,.026)]:[y(-.079,-.014,.043),y(-.039,-.007,.009),y(-.015,.003,.009),y(.011,.008,-.004),y(.023,.017,-.017),y(.007,.017,-.031),y(-.005,.002,-.033),y(-.009,-.02,-.011),y(-.015,-.037,.031)]),r=(c,l,h,d=0)=>{const p=a.getPoint(l),f=a.getTangent(l),u=y(.23*T(l*6),i*.37*T(7*l),-1).normalize(),g=y().crossVectors(f,u).normalize();u.crossVectors(g,f).normalize();const m=.035*(1-.32*w(P*l))+.0041*w(13*l),b=.006*w(P*c)+.00176*w(17*c+1.82*l)+83e-5*w(43*c-8*l),v=i*(.44*w(l*6)+.171*w(l*11));return g.applyAxisAngle(f,v),u.applyAxisAngle(f,v),h.copy(p).addScaledVector(g,(c-.5)*m).addScaledVector(u,b+d)};s.patch("wrap",i>0?12170675:11184293,13,31,r,.103,.637,(c,l)=>.64+.264*w(l*P)+.082*w(c*28+l*2.1));for(const c of[.019,.97]){s.tube(Array.from({length:32},(l,h)=>r(c,h/31,y(),1e-4)),.00121,"binding",4471861,4);for(let l=0;l<13;l++){const h=o()*.8+.07,d=r(c,h,y());s.rod(d,d.clone().add(y(.002*i,-.007*o(),-.002)),4e-4,1e-4,"binding",5851200,3)}}}},e=>["hip",.82*S(.057,-.065,e.y)]),n.piece("strap",e=>{const t=ne(484);for(const s of[-1,1]){const o=(i,a,r)=>{const c=s>0?.187:.221;r.set((i-.5)*(.044+.002*w(37*a))+s*a*.023+.005*w(6*a+5*i),-a*c+.007*w(7*i)*a**6,-.018-.006*a+.009*w(12*i+a*3.2)+.003*s+.0019*a*w(28*a+6*i))};e.patch("wrap",10196625,12,21,o,.167,.838,(i,a)=>.83+.171*w(14*i+a)-.193*a);for(const i of[.026,.969])e.tube(Array.from({length:22},(a,r)=>{const c=y();return o(i,r/21,c),c}),.0013,"binding",5327165,3);for(let i=0;i<27;i++){const a=y();o(t(),1,a),e.rod(a,a.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",X(jc,.72+t()),4)}}})}function Op(n){const e=ne(7522);for(const t of[-1,1]){const s=n.geo.start;n.piece("hip",o=>{const i=(r,c,l)=>{const h=(r-.5)*P*(.755+.292*(2*r-1)**4),d=W(w(h)),p=1-c,f=.0051*w(32*r+1.63*c)+.0028*T(67*r-2.3*c)+.0031*T(52*r*c*.49),u=p**8*(.0013*T(99*r)+9e-4*w(127*r)+.0017*T(27*r)),g=.151-p*(t<0?.412-.036*r:.425-.014*d)+u,m=.153+p*.068,b=.129+p*.046;l.set(t*w(h)*(m+f*p),g,t*(b*Math.sign(T(h))*W(T(h))**.76+f*.61)+p*.007)};o.patch(t<0?"hemFront":"hemBack",Tc,55,27,i,1,1,(r,c)=>.82+.14*w(r*20+c*3)+.133*(1-c));const a=(r,c)=>{const l=y();return i(r,c,l),l.z+=.0019*t,l};o.tube(Array.from({length:68},(r,c)=>a(c/67,.01)),.0021,"binding",5591114,4);for(let r=0;r<147;r++){const c=e(),l=a(c,0);o.rod(l,l.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",X(Gp,.58+e()*.96),3)}for(const r of[.012,.988]){const c=Array.from({length:24},(l,h)=>a(r,h/23));o.tube(c,.002,"binding",4539201,4)}if(t===-1){o.patch("hemBack",X(Tc,.76),15,24,(c,l,h)=>{i(c*.304,l,h),h.y-=.069*(1-l),h.x-=.0036,h.z+=.0067},.56,.79);for(const c of[.238,.251]){const l=Array.from({length:36},(h,d)=>{const p=a(c,d/35);return p.z-=9e-4,p});o.tube(l,.0015,"binding",c<.25?4736586:5722711,4)}const r=(c,l,h=0)=>{const d=a(.67+.189*c+.008*l,.092+.214*l+.008*c);return d.z-=h+.0017,d.x-=h*.51,d};o.patch("hemBack",14144465,12,9,(c,l,h)=>{h.copy(r(c,l))},.46,.38);for(const c of[0,1])for(const l of[!0,!1])for(let h=0;h<8;h++){const d=(h+.14)/8,p=(h+.62)/8,f=c?.969:.035,u=c?1.02:-.009,g=l?r(d,f,.0015):r(f,d,.0015),m=l?r(p,u,3e-4):r(u,p,3e-4);o.rod(g,m,.00106,78e-5,"binding",X(Vh,.82+.75*e()),3)}}}),Ep(n,s,t)}}function Np(n,e){const t=kt(e),s=ne(t>0?782:971);B1(n,e),n.piece("fore"+e,o=>{const i=(r,c,l)=>{const h=U*r+t*P*.5,d=.0019*w(31*c+1.78*w(h+3*c))+.0015*T(59*c+T(h)),p=.0336+.01067*c-.0014*w(c*P)+d*.66;l.set(p*w(h),-.265+.14*c+.0024*T(h*2+c),p*1.12*T(h))};o.patch("wrap",8744287,31,23,i,1,1,(r,c)=>1-.36*Oo(c,.024));for(let r=0;r<6;r++){const c=(h,d,p)=>{const f=U*h+P/2*t,u=D((r+.17+.461*w(f+r*2)+d*.882)/6,0,1);i(h,u,p);const g=.00191+28e-5*r+.00118*w(P*d)+.001*T(11*f+r);p.x+=w(f)*g,p.z+=T(f)*g};o.patch("hide",X(14997964,.885+.233*s()),28,4,c,1,.39,(h,d)=>.72+.27*w(P*d));const l=Array.from({length:29},(h,d)=>{const p=y();return c(d/28,.081,p),p});o.tube(l,.00121,"binding",5259570,4)}for(const r of[0,1]){const c=(l,h,d)=>{i(l,r,d);const p=1+.073*w(h*P)-.477*S(.4,1,h);d.x*=p,d.z*=p,d.y+=(r?1:-1)*(.0017*h+.0033*w(P*h))};o.patch("hide",11904669,33,6,c,1,.12,(l,h)=>.43+.166*w(P*h),r===0)}const a=(r,c,l)=>{const h=.768+.16*r+.059*w(c*P),d=.327+.163*c-.025*r;i(d,h,l);const p=U*d+t*P*.5,f=.0039+.0013*w(P*r)+.0024*w(P*c);l.x+=f*w(p),l.z+=f*T(p)};o.patch("hide",14735824,7,11,a,.163,.406,(r,c)=>.64+.26*w(r*P));for(const r of[.019,.991]){const c=Array.from({length:12},(l,h)=>{const d=y();return a(r,h/11,d),d});o.tube(c,.00124,"binding",5784372,4)}},o=>{if(o.y<-.219){const i=S(.034,.019,oe(o.x,o.z));return["hand"+e,S(-.221,-.276,o.y)*(.407+.201*i)]}return o.y>-.048?["upper"+e,S(-.045,.063,o.y)]:null}),Vs(n,e==="R"?2:3),Vs(n,e==="R"?4:5)}function Qp(n,e){const t=kt(e),s=ne(t>0?181:295);n.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,a,r)=>{const c=U*i+P/2*t,l=.88+.086*S(.016,.28,a)-.053*S(.55,.92,a),h=Ps([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],a),d=S(.72,.17,a),p=.002*w(c*8-4*a)+.003*w(c*6+a*1.27)+.0039*d*w(58*a+3.3*c+w(c*3))+d*.0023*w(79*a-2*c-a*7),f=-.581+a*.671+.0045*d*T(c*3+4*a);r.set((h+p)*w(c)*l,f,(h*1.068+p)*T(c)-.018*Oo(f+.43,.13))},1,1,(i,a)=>.95+.032*w(a*64+3*i)-.24*S(.4,.74,a))},o=>o.y>-.058?["hip",S(-.058,.079,o.y)]:o.y<-.317?["shin"+e,S(-.33,-.518,o.y)]:null),n.piece("shin"+e,o=>{const i=(a,r,c)=>{const l=U*a,h=.043+.021*S(0,1,r)+.0031*w(r*50+1.6*T(l)+1.05*w(l+4*r))+.001*w(l*7+r);c.set(h*w(l),-.448+.316*r+.007*T(l*2+4.7*r),(h+.002)*T(l)+.008*(1-r))};o.patch("wrap",16775154,36,36,i,1,1,(a,r)=>.89+.096*w(24*r+a*4)-.13*Oo(r,.13)-.14*Oo(r-1,.038));for(let a=0;a<6;a++){const r=a%2===0,c=.078+a*.162,l=(h,d,p)=>{const f=D(c+.089*(d-.5)+.052*w(U*h+(r?.36:3.1)+t*.3));i(h,f,p);const u=U*h,g=.002+.001*w(d*P);p.x+=w(u)*g,p.z+=T(u)*g};o.patch("wrap",X(16774899,.93+.28*s()),34,4,l,.81,.14,(h,d)=>.76+.23*w(P*d)),o.tube(Array.from({length:33},(h,d)=>{const p=y();return l(d/32,.015,p),p}),.0012,"binding",Vh,3)}for(const a of[.01,.99]){const r=Array.from({length:41},(c,l)=>{const h=y();return i(l/40,a,h),h});o.tube(r,.003,"binding",a>.5?7431507:5523258,5)}},o=>o.y<-.33?["foot"+e,.248*S(-.331,-.449,o.y)]:null),Ip(n,e)}function Ip(n,e){const t=kt(e),s=ne(t>0?8176:7649);n.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.031),a=(M,q)=>Math.sign(M)*Math.pow(W(M),q),r=(M,q=0,F=0)=>{const R=U*M,L=T(R),E=a(w(R),.767),V=-.059+(.1335+F)*a(L,.82),B=Oo(V+.015,.061),K=t*(.0042*B-.0037*Oo(V+.148,.048)),_=.055+.0041*S(.016,-.133,V)-.007*B+F,Y=.0118*S(-.144,-.196,V)+.0029*S(.05,.081,V),se=.0037*B*(1-E*t);return y(K+E*_,-.103+Y+se+q,V)},c=[9e-4,2e-4,.0016,.004,.0067,.009,.0119,.014,.0157,.0166,.0178,.0183],l=[-.005,-.0029,-4e-4,2e-4,7e-4,2e-4,.001,7e-4,.0012,7e-4,-3e-4,-.0038],h=[.46,.41,.55,.68,.61,.74,.81,.72,.95,.79,.58,.38],d=(M,q,F)=>{const R=51e-5*w(U*23*M+q*2.3)+82e-5*T(U*7*M);F.copy(r(M,Ps(c,q),Ps(l,q)+R)),F.y+=36e-5*w(U*12*M+q*4)};i.patch("binding",13219223,54,15,d,.69,.036,(M,q)=>Ps(h,q)*(.93+.086*w(U*23*M+q)));for(const M of[.0051,.0119,.016]){const q=Array.from({length:55},(F,R)=>r(R/54,M+67e-5*T(R*U*9/54+M*214),M<.006?0:73e-5));i.tube(q,94e-5,"binding",M<.007?8615266:11707011,3)}const p=y(0,-.1033,-.069);i.patch("binding",10126958,64,7,(M,q,F)=>{F.copy(r(M,.0021,-.002)).lerp(p,q),F.y+=6e-4*w(37*F.z)+48e-5*T(F.x*323)},.69,.18,(M,q)=>.63+.17*w(15*q+10*T(U*M))+.083*q,!0);const f=(M,q)=>Array.from({length:73},(F,R)=>r(R/72,M,q));i.tube(f(.0179,-.0018),.0021,"binding",5391673,5);const u=(M,q)=>r(M,.019-q*.009,36e-5+9e-4*w(P*q)),g=71;for(let M=0;M<g;M++){const q=(M+.05*s())/g,F=X(11968120,.8+.33*s()),R=[u(q,.03),u(q+.084/g,.46),u(q+.15/g,.82)];i.tube(R,[68e-5,.00129,.001],"binding",F,3);const L=r(q,.0045,76e-5),E=r(q+.586/g,.0049,76e-5);i.rod(L,E,91e-5,81e-5,"binding",10851705,4)}const m=[.931,.957,.941,.927,.924,.953,.973,1],b=[.979,.993,.98,.931,.824,.672,.538,.459],v=[-.059,-.059,-.059,-.055,-.046,-.031,-.021,-.012],x=[.015,.018,.032,.045,.053,.067,.079,.106],k=(M,q,F,R=0)=>{const L=M*U,E=S(.04,-.88,T(L)),V=r(M),B=D(q),K=Ps(b,B),_=Ps(x,B),Y=(.0022*w(36*B+1.9*T(L*3+2*q)+.97*w(5*L))+.00136*w(7*L+q*15)+83e-5*T(14*L-q*30))*w(B*P),se=8e-4*w(8*L)+94e-5*T(4*L),A=w(L),G=T(L),O=S(.63,1,B),Q=C(V.x*Ps(m,B),A*.0507,O),ee=C((V.z+.059)*K+Ps(v,B),-.011+G*.0551,O),$=C(V.y,-.103,S(.26,.84,B))+_+O*(.0083*E+.0053*G*G-.0035)+.0024*w(4*L+q*2.51)*w(P*B),I=R+Y+se*S(.16,.89,B)-.008*S(1,1.079,q);F.set(Q+I*A,$+R*.4+Y*.59-.028*S(1,1.12,q),ee+I*G)};i.patch("shoe",15261914,56,23,(M,q,F)=>k(M,q*1.123,F),1,1,(M,q)=>.73+.184*w(P*q)+.069*T(M*U*6+q*8)-.31*S(.895,.98,q));const z=(M,q)=>Array.from({length:57},(F,R)=>{const L=y();return k(R/56,M,L,q),L});i.tube(z(.972,.0014),.0036,"binding",5263442,6),i.tube(z(1,1e-4),.0026,"binding",6183766,5),i.tube(z(.931,.0016),.0012,"binding",9671047,4);for(const M of[-1,1]){const q=(F,R,L,E=0)=>{const V=.25+.224*F-.028*w(P*F),B=.822-.46*(1-(1-F)**1.71)+.021*w(P*F);k(.5+M*(.474-V),B+R,L,.0013+E)};i.patch("shoe",14012101,27,3,(F,R,L)=>q(F,(R-.5)*.077,L,7e-4*w(P*R)),.53,.12,(F,R)=>.79+.16*w(R*P));for(const F of[-.04,.04])i.tube(Array.from({length:30},(R,L)=>{const E=y();return q(L/29,F,E),E}),.0015,"binding",5789267,4);for(let F=0;F<21;F++){const R=y(),L=y();q((F+.11)/21,0,R,.00136),q((F+.72)/21,0,L,.00136),i.rod(R,L,77e-5,67e-5,"binding",11773064,3)}}const j=(M,q,F)=>k((M-.5)*.053,.06+.883*q,F,.0014+.0013*w(P*M));i.patch("shoe",13417902,6,19,j,.095,.53,(M,q)=>.806+.144*w(M*P));for(const M of[.121,.889])i.tube(Array.from({length:26},(q,F)=>{const R=y();return j(M,F/25,R),R}),.00123,"binding",8550504,4)},o=>o.y>-.039?["shin"+e,.974*S(-.036,.011,o.y)]:null)}function Yp(n){Up(n),Op(n),Wp(n);for(const e of x0)Qp(n,e),Np(n,e)}const $p=3682358,Kp=6768176;function $n(n,e,t,s,o=.046,i=7,a=0,r=[-P,P]){n.loft(e,"linen",t,s,(c,l,h)=>{const d=i*l+c.y*8+a,p=T(d)*.62+T(d*2+w(l*3))*.35+.4*w(3*d+l*2),f=1+o*p,u=e[h][3]||0,g=e[h][4]||0;return c.x=u+(c.x-u)*f,c.z=g+(c.z-g)*f,c.y+=o*.14*T(l*3+c.y*5.1),.91+.12*p-.17*+(h===0)},r)}function _p(n,e){const t=kt(e),o=n.court?27:14;n.role!=="smith"?qp(n,e):(n.piece("thigh"+e,i=>{$n(i,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],5130307,o,.093,6,t)},i=>i.y>-.066?["hip",S(-.066,.07,i.y)]:i.y<-.366?["shin"+e,.74*S(-.37,-.514,i.y)]:null),n.piece("shin"+e,i=>{$n(i,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],5130307,o,.092,6,.5);const a=6177072,r=l=>.054+.019*S(0,.84,l),c=[];for(let l=0;l<=10;l++){const h=l/10,d=r(h)+.006*W(w(h*17.1));c.push([-.431+.326*h,d,d*1.04,0,.014*(1-h)])}$n(i,c,a,o,.048,6,.13);for(let l=0;l<5;l++){const h=l/4,d=r(h)+.003,p=i.frame(0,-.405+.285*h,.014*(1-h),N(T(l*2.43)*.137,l*.19,(l%2?-.179:.282)*t));p.loft([[-.021,d,d*1.06],[-.015,d+.005,d*1.06+.005],[.013,d+.005,d*1.07+.005],[.022,d,d*1.06]],"binding",X(a,.78+.21*w(l*2)+.18),10,(f,u,g)=>g===0?.53:1),l%3===0&&p.ring(0,-.016,0,d+.004,d*1.1,.006,"leather",X(Kp,.7),14,4)}},i=>i.y>-.067?["thigh"+e,.92*S(-.067,.065,i.y)]:null)),n.piece("foot"+e,i=>{const a=n.masked?2696497:$p,r=i.frame(0,0,0,-t*.058);r.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,o,(c,l,h)=>(c.y+=.017*S(-.14,-.19,c.z),h===0?.48:.83)),r.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",a,o,(c,l,h)=>(c.y+=.013*S(-.132,-.178,c.z),h===1?.56:1)),r.ring(0,.017,0,.055,.069,.009,"linen",X(a,1.35),o,5);for(let c=0;c<4;c++){const l=-.05-c*.012;r.tube([y(-.046,-.034,l),y(0,.002-.007*c,l-.016),y(.049,-.031,l)],[.004,.005,.004],"linen",6378313,4)}r.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},i=>i.y>-.011?["shin"+e,S(-.014,.054,i.y)]:null)}function Xp(n){const e=new wd(n);if(bp(e),e.hero)return Yp(e),e;e.role==="smith"?kp(e):jp(e);for(const t of x0)_p(e,t);return e}const Fc=8482390,ui=6446682,Zp=4339509;function Jp(n){if(!n.hero&&!n.masked&&n.role!=="hunter")return;const e=n.hero||n.role==="stranger",t=n.masked?12427164:15527144,s=n.masked?4727856:5061424,o=n.masked?10047556:Fc;n.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(a,r,c)=>.86+.13*w(3*r));for(const a of n.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[a-.017,.032,.023],[a-.014,.035,.025],[a+.014,.035,.025],[a+.016,.032,.023]],"metal",a<-.8?ui:o,14),e&&(i.ring(0,a-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,a+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,a,0,.018,.012,"leather",Zp),i.ball(0,a,.026,.007,.007,.003,"metal",Fc,6));if(n.hero)for(const a of[-.181,-.545]){i.box(-.003,a,-.029,.041,.04,.029,"leather",4600358),i.loft([[a-.021,.034,.024],[a-.017,.039,.029],[a+.017,.039,.029],[a+.022,.034,.024]],"leather",6308915,18);for(const r of[-1,1])i.ring(0,a+r*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,a,.029,.005,.005,.0027,"metal",10060134,7);for(const r of[-1,1])i.ball(.021*r,a,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const a of[-1,1])i.rod(y(.029*a,-.937,.005),y(.032*a,0,.006),.0021,.0023,"leather",7755849,5)}),n.piece("weapon",i=>{const a=n.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const r=e?16:10,c=(h,d,p)=>{const f=h*U*r,u=-.119+.226*h+(d-.5)*.0165+.0019*w(f*2+.4),g=.0194+.00168*w(P*d)+.0016*w(P*h)+3e-4*T(5*f+d);p.set(g*w(f),u,g*T(f)*.89)};if(i.patch("hide",n.hero?10131093:11832952,r*(e?19:9),5,c,5,.23,(h,d)=>.64+.38*w(d*P)+.04*w(h*56)),e)for(const h of[.11,.93]){const d=Array.from({length:r*18+1},(p,f)=>{const u=y();return c(f/(r*18),h,u),u});i.tube(d,h<.5?87e-5:62e-5,"binding",h<.5?2104345:6312521,4)}for(const h of[-1,1])i.cyl(0,h*.122,0,.022,.018,"metal",ui,19),i.ring(0,h*.115,0,.021,.022,.0019,"metal",a,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",ui,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",a,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",a,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",a,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",ui,24,(h,d)=>(h.y+=.008*(h.x/.088)**2,.82+.13*T(4*d))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",a,16);for(const h of[-1,1])if(i.box(0,-.147,.027*h,.022,.022,.004,"metal",a,N(0,0,P/4)),i.box(0,-.147,.029*h,.015,.015,.0025,"metal",ui,N(0,0,P/4)),i.ball(0,-.147,.031*h,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const p=i.frame(0,-.144,0),f=[y(d*.014,-.003,.027*h),y(d*.024,.002,.026*h),y(d*.047,.002,.0235*h),y(d*.062,.003,.0196*h),y(d*.079,.005,.012*h)];p.tube(f,.0013,"metal",a,5),p.ball(.032*d,-.004,.025*h,.0024,.0024,.0021,"metal",a,6)}const l=(h,d,p)=>{const f=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][h];return y(f[1]*d,f[0],f[2]*p)};for(let h=1;h<4;h++)for(const d of[-1,1])for(const p of[-1,1])i.panel(l(h-1,0,p),l(h-1,d*.75,p*.46),l(h,d*.75,p*.46),l(h,0,p),"shine",d>0?11253438:7503756),i.panel(l(h-1,d*.75,p*.46),l(h-1,d,0),l(h,d,0),l(h,d*.75,p*.46),"shine",t)}),e&&n.piece("tassel",i=>{const a=n.masked?11279647:7810597;i.tube([y(0,0,0),y(.005,.007,0),y(.015,.011,.002),y(.025,.009,.004),y(.032,.004,.007),y(.037,-.013,.011),y(.043,-.09,.021)],.0033,"binding",a,5);const r=i.frame(.043,-.09,.021,N(-.09,0,0));r.cyl(0,-.008,0,.006,.027,"binding",a,10);for(let c=0;c<8;c++)r.ring(0,-c*.0023,0,.0067,.0067,.0014,"cord",a,10,4);r.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),r.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let c=0;c<18;c++){const l=U*c/18;r.tube([y(.01*T(l),-.052,.01*w(l)),y(.012*T(l),-.09,.013*w(l)),y(.019*T(l),-.132+.017*T(3*l),.017*w(l))],[.0036,.003,.0018],"cord",X(a,.65+.52*w(l)*w(l)),4)}})}function Ac(n,e){return n*e>0?2*n*e/(n+e):0}function Ye(n,e,t){if(e<=n[0][0])return n[0][t];let s=1;for(;s<n.length&&n[s][0]<e;)s++;if(s>=n.length)return n[s-1][t];const o=n[s-2],i=n[s-1],a=n[s],r=n[s+1],c=a[0]-i[0],l=(e-i[0])/c,h=l*l,d=(a[t]-i[t])/c,p=o?Ac((i[t]-o[t])/(i[0]-o[0]),d):0,f=r?Ac(d,(r[t]-a[t])/(r[0]-a[0])):0;return C(i[t],a[t],h*(3-2*l))+c*l*(1-l)*((1-l)*p-l*f)}const Fn=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],An=[1,...Fn.slice(1)],ef=[Fn,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],An],tf=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],An],sf=[Fn,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],An],of=[Fn,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-U+1.36,...An.slice(2)]],G1=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Gh=[[0,1.828,.419],[.147,.943,1.67],...G1.slice(2)];function af(n){switch(n){case"light":return ef;case"reverse":return tf;case"lunge":case"riposte":return sf;case"wheel":case"burst":return of;case"heavy":return G1;case"finish":return Gh}}const Pc=y(0,-.303,.001).normalize(),Kn=y(0,-1,0),ns=new He,Lc=ns.clone(),_n=ns.clone(),Xn=ns.clone(),Rc=ns.clone(),wa=y(),Zn=y(),ka=y(),qo=y(),Jn=y(),Cc=y();function nf(n,e,t){if(e===G1||e===Gh||t<.001)return;const s=n.b,o=n.phase,i=n.mood==="reverse";for(const a of["L","R"]){const r=a==="R",c=r?1:-1,l=r?3:6,h=s[`upper${a}`],d=s[`fore${a}`],p=s[`hand${a}`];wa.set(Ye(e,o,l),Ye(e,o,l+1),Ye(e,o,l+2));const f=D(qo.subVectors(wa,h.position).length(),.113,.5686);qo.normalize();const u=S(-.106,.166,wa.z);ka.set(c*(.719+.176*u),-.89,.36-u*.552),ka.addScaledVector(qo,-ka.dot(qo)).normalize();const g=(f*f+.303**2-.266**2)/(2*f);Zn.copy(qo).multiplyScalar(g).addScaledVector(ka,ot(H(1e-5,.303**2-g*g))),Jn.copy(qo).multiplyScalar(f).sub(Zn).normalize(),ns.setFromUnitVectors(Pc,Zn.normalize());const m=wa.copy(Jn).applyQuaternion(Rc.copy(ns).invert()),b=Math.atan2(-m.x,-m.z);_n.setFromAxisAngle(Pc,-b),ns.multiply(_n),Lc.setFromUnitVectors(Kn,Jn.applyQuaternion(Rc.copy(ns).invert()));const v=S(.23,.495,o)*S(.843,.621,o);Cc.set(-.061*c,-.988,r?-.049:.138*v).normalize(),Xn.setFromUnitVectors(Kn,Cc),r||Xn.multiply(_n.setFromAxisAngle(Kn,v*(i?.76:-.58))),h.quaternion.slerp(ns,t),d.quaternion.slerp(Lc,t),p.quaternion.slerp(Xn,t)}}const Lt=()=>new He,er=y(1,0,0),za=y(0,1,0),B0=y(0,-1,0),At=Lt(),M0=Lt(),zs=Lt(),Ka=Lt(),j0=Lt(),tr=Lt(),V0=y(),sr=y(),Z0=y(),mi=y(),To=y(),Sa=y(),rf=y(),or=y(),Ma=y(),ja=y(),bi=y(),Dc=y(),cf=y(),qa=y(),lf=y(),ir=new Ut,u0=.332,Xs=Math.hypot(.303,.001),ar=y(0,-.303,.001).normalize(),Zs=n=>Ka.copy(n.upperR.quaternion).multiply(n.foreR.quaternion).multiply(n.handR.quaternion),Ta=n=>{const{upperR:e,foreR:t,handR:s}=n;return rf.copy(Gt).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class hf{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=Lt();wrist=0;tail=y();previous=y();end=y();swing=y();holder=Lt();target=Lt();bend=Lt();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||o)){const r=s?.198:.181,l=(this.progress<u0?this.progress*.095/u0:.095+(this.progress-u0)*(r-.095)/(1-u0))+e;this.progress=D(l<.095?u0*l/.095:u0+(1-u0)*(l-.095)/(r-.095))}else this.progress=D(this.progress+e*(t?1/.586:-1/.753));return this.progress>=u0}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:a}=s;if(!e.sword){this.wrist=0;return}j0.copy(Zs(s)).multiply(a.quaternion);const r=or.copy(B0).applyQuaternion(a.quaternion),c=Math.atan2(-r.x,-r.z),l=D(c,-1.49,1.51);this.wrist=t===0?l:re(this.wrist,l,28,t);const h=D(Math.asin(D(r.y,-1,1)),-.36,.4);o.quaternion.multiply(At.setFromAxisAngle(za,this.wrist*.43)),i.quaternion.multiply(At.setFromAxisAngle(za,this.wrist*.57)),i.quaternion.multiply(At.setFromAxisAngle(er,h)),a.quaternion.copy(Zs(s).invert()).multiply(j0)}drawPoint=y();drawLine=y();drawPole=y();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{scabbard:i,weapon:a}=o,r=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:re(this.fast,r?1:0,43,t);const c=S(u0,.56,s),l=S(.469,.933,s),h=S(.592,.951,s);this.drawWeight=S(0,.174,s)*(1-S(.734,1,s));const d=this.drawPoint.set(0,(.144+c*C(.234,.144,this.fast))*i.scale.y,0).applyQuaternion(i.quaternion).add(i.position),p=Sa.copy(Ta(o)),f=this.drawPole;f.set(.607,.527,-.35),f.lerp(bi.set(.551,.317,-.427),l);const u=this.drawLine.copy(B0).applyQuaternion(i.quaternion);if(s>=u0&&(d.lerp(p,l),d.addScaledVector(bi.set(.204,.129,-.048),w(P*l)),e.sword)){const m=Zs(o);j0.copy(m).multiply(a.quaternion);const b=Ma.copy(B0).applyQuaternion(j0);u.lerp(V0.set(.788,-.119,.573),S(.458,.684,s)).normalize(),u.lerp(b,h).normalize(),tr.setFromUnitVectors(B0,u),tr.slerp(j0,S(.812,.997,s)),a.quaternion.copy(m.invert()).multiply(tr),a.position.copy(Gt).add(mi.subVectors(d,p).applyQuaternion(m)),a.scale.y=C(i.scale.y,1,l)}const g=this.drawWeight;o.upperL.rotateZ(-g*.13).rotateX(-.284*g),o.foreL.rotateX(.431*g),o.body.rotation.y+=.134*w(P*s),o.neck.rotation.y-=.082*w(P*s)}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(Zs(s)),a=this.currentAim.copy(B0).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(D(o.dot(a),-1,1));if(l>c){const h=this.axis.crossVectors(a,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=At.setFromAxisAngle(h,l-c);a.applyQuaternion(d),s.weapon.quaternion.premultiply(Ka.copy(i).invert().multiply(d).multiply(i))}}if(a.y<-.28&&this.progress>.72&&e.mood!=="death"){const r=e.socket("weapon",ja.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=w(l),d=T(l),p=(a.x*d-a.z*h)*c,f=(a.x*h+a.z*d)*c,u=e.floor?D(e.floor(r.x+p,r.z+f),e.pos.y-.18,e.pos.y+.38):e.pos.y,g=D((u+.072-r.y)/c,-.974,-.12);if(a.y<g){const b=Math.hypot(a.x,a.z)>.004?Math.atan2(a.x,-a.z):Math.atan2(o.x,-o.z),v=ot(1-g*g);Ma.set(w(b)*v,g,-T(b)*v);const x=At.setFromUnitVectors(a,Ma);s.weapon.quaternion.premultiply(Ka.copy(i).invert().multiply(x).multiply(i)),a.copy(Ma)}}o.copy(a)}overhead(e,t,s){const o=s*S(.641,.965,this.progress);if(o<=0||!e.sword)return;const i=e.b,a=i.weapon;j0.copy(Zs(i)).multiply(a.quaternion);const r=or.copy(B0).applyQuaternion(j0),c=1-S(.087,.723,t),l=S(.595,1,t),h=C(.029,-.064,t)+.056*c,d=.319+c*.354-.221*l,p=-.478+.214*c+.076*l,f=m=>{const b=m?1:-1,v=m?i.upperR:i.upperL,x=m?i.foreR:i.foreL,k=m?i.handR:i.handL,z=Sa.set(h,d,p).addScaledVector(r,m?.061:-.061),j=v.position,M=ja.copy(z),q=cf.copy(m?Gt:L1),F=bi.copy(r).negate(),R=Dc,L=qa,E=this.bend,V=sr;for(let _=0;_<12;_++){const Y=mi.subVectors(M,j),se=D(Y.length(),.098,.5686);Y.normalize();const A=Z0.set(.753*b,-.62+.2*c,.11);A.addScaledVector(Y,-A.dot(Y)).normalize();const G=(se*se+Xs**2-.266**2)/(2*se);if(To.copy(j).addScaledVector(Y,G).addScaledVector(A,ot(H(5e-5,Xs**2-G*G))),V.subVectors(M,To).normalize(),R.crossVectors(F,V),R.lengthSq()<.008&&R.copy(lf.set(0,1,0).cross(F)),R.normalize(),L.crossVectors(F,R).normalize(),E.setFromRotationMatrix(ir.makeBasis(R,L,F)),_<11){if(V0.copy(q).applyQuaternion(E).negate().add(z),M.distanceToSquared(V0)<1e-10)break;M.lerp(V0,_<2?1:.735)}}M0.setFromUnitVectors(ar,V0.subVectors(To,j).normalize()),zs.setFromUnitVectors(B0,V);const B=At.copy(zs).invert().multiply(E);B.set(0,B.y,0,B.w).normalize();const K=this.target.copy(zs).multiply(B);v.quaternion.slerp(M0,o),x.quaternion.slerp(At.copy(M0).invert().multiply(K),o),k.quaternion.slerp(At.copy(K).invert().multiply(E),o)};f(!0),f(!1),a.quaternion.copy(Zs(i).invert()).multiply(j0);const g=Sa.set(h,d,p).addScaledVector(r,.061).sub(Ta(i)).applyQuaternion(Ka);a.position.addScaledVector(g.clampLength(0,.0015),S(.978,1,o))}beforeArm=Lt();beforeFore=Lt();beforeHand=Lt();carried=Lt();tracking=!1;armDir=y();foreDir=y();along=y();normal=y();roll=Lt();flex=Lt();align(e,t){const s=e.b,{handR:o,foreR:i,upperR:a,weapon:r}=s,c=e.sword;if(!c&&!this.drawWeight){this.beforeArm.copy(a.quaternion),this.beforeFore.copy(i.quaternion),this.beforeHand.copy(o.quaternion),this.tracking=!1,this.along.setScalar(0);return}const l=Zs(s);j0.copy(l).multiply(r.quaternion);const h=or.copy(B0).applyQuaternion(j0).negate().normalize(),d=Sa.copy(Ta(s));c?d.add(mi.subVectors(r.position,Gt).applyQuaternion(l)):(d.copy(this.drawPoint),h.copy(this.drawLine).negate());const p=a.position,f=bi.copy(i.position).applyQuaternion(a.quaternion).add(p);this.drawWeight>0&&f.lerp(this.drawPole,c?this.drawWeight:1);const u=Z0.subVectors(f,d);c||u.copy(this.drawPole).sub(d),u.addScaledVector(h,-u.dot(h));const g=u.length();g<.025&&u.set(0,1,0).applyQuaternion(l),u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-5&&u.crossVectors(h,Math.abs(h.x)>.91?za:er),u.normalize();const m=this.normal,b=this.along;if(!c||t<=0||b.lengthSq()<.5)m.copy(u);else{m.applyQuaternion(At.setFromUnitVectors(b,h));const O=Math.atan2(V0.crossVectors(m,u).dot(h),m.dot(u)),Q=C(8.6,19,S(.04,.25,g));m.applyAxisAngle(h,D(O,-Q*t,Q*t)*S(.008,.112,g))}b.copy(h);const v=Dc.crossVectors(m,h).normalize();m.crossVectors(h,v).normalize();const x=this.roll.setFromRotationMatrix(ir.makeBasis(v,m,h)),k=Math.acos(D(qa.set(0,0,1).applyQuaternion(l).dot(h),-1,1));if(c&&(e.mood==="heavy"||e.mood==="finish")){const O=qa.set(0,0,1).applyQuaternion(l),Q=this.flex.copy(l).premultiply(At.setFromUnitVectors(O,h));x.slerp(Q,(1-S(.01,.57,k))*S(.741,.939,this.progress)),m.set(0,1,0).applyQuaternion(x)}if(c&&k<5e-4&&this.drawWeight===0){this.tracking=!1;return}const z=mi.copy(Gt).applyQuaternion(x).negate().add(d).sub(p),j=D(z.length(),.088,Xs+.2654);z.normalize();const M=ja.copy(p).addScaledVector(z,j),q=(j*j+Xs*Xs-.266*.266)/(2*j),F=ot(H(1e-5,Xs*Xs-q*q)),R=To.copy(p).addScaledVector(z,q),L=sr.subVectors(f,R),E=V0.copy(M).addScaledVector(m,.266).sub(R);L.addScaledVector(E,.23),L.addScaledVector(z,-L.dot(z)),L.lengthSq()<1e-4&&L.crossVectors(z,Math.abs(z.x)<.93?er:za),R.addScaledVector(L.normalize(),F);const V=V0.subVectors(To,p).normalize(),B=sr.subVectors(M,To).normalize(),K=D(-B.dot(m),-1,1),_=Math.acos(K),Y=.895+.161*Math.abs(B.dot(v));if(_>Y-.095){const O=_-Y,Q=_-.5*(O+ot(O*O+.009025)),ee=Z0.copy(B).addScaledVector(m,K);ee.lengthSq()<1e-6&&ee.copy(h),B.copy(ee.normalize()).multiplyScalar(w(Q)).addScaledVector(m,-T(Q)),V.copy(z).multiplyScalar(j).addScaledVector(B,-.266).normalize()}const A=e.mood==="finish"||e.mood==="heavy"?S(.668,.975,this.progress):0;if(t>0&&this.tracking&&A<.999&&this.progress>.681){const O=($,I,ce)=>{const Z=D($.dot(I),-1,1);if(Z<Math.cos(J(P,ce*t))){const te=(1-A)*(1-ce*t/Math.acos(Z));I.applyQuaternion(At.identity().slerp(this.flex.setFromUnitVectors(I,$),te))}},Q=S(0,.181,this.progress)*S(.63,.283,this.progress);O(this.armDir,V,18.5+Q*6),O(this.foreDir,B,29+Q*7);const ee=D(-B.dot(m),-1,1);if(ee<.46){const $=Z0.copy(B).addScaledVector(m,ee);$.lengthSq()<1e-4&&$.copy(h),B.copy($.normalize()).multiplyScalar(.8879).addScaledVector(m,-.46).normalize()}}this.armDir.copy(V),this.foreDir.copy(B);const G=Z0.copy(ar).applyQuaternion(a.quaternion);if(M0.setFromUnitVectors(G,V).multiply(a.quaternion),this.tracking&&t>0){const O=this.carried,Q=Z0.copy(ar).applyQuaternion(O);O.premultiply(At.setFromUnitVectors(Q,V)),O.rotateTowards(M0,t*13.4),M0.copy(O)}if(zs.setFromUnitVectors(Z0.copy(m).negate(),B).multiply(x),!c){const O=S(0,u0,this.progress),Q=D(this.progress/u0),ee=.624*Q+.376*O-.033*w(P*Q),$=w(P*ee),I=qa.crossVectors(V,B).normalize();M0.setFromRotationMatrix(ir.makeBasis(I,Z0.copy(V).negate(),mi.crossVectors(I,Z0)));const ce=S(0,.146,this.progress);a.quaternion.slerp(this.beforeArm,ce),i.quaternion.slerp(this.beforeFore,ce),o.quaternion.slerp(this.beforeHand,ce),a.quaternion.slerp(M0,ee-.128*$),i.quaternion.slerp(At.copy(M0).invert().multiply(zs),ee+.205*$),o.quaternion.slerp(At.copy(zs).invert().multiply(x),ee),a.rotation.z+=.117*$,this.tracking=!0,this.carried.copy(a.quaternion);return}if(a.quaternion.copy(M0),i.quaternion.copy(M0).invert().multiply(zs),o.quaternion.copy(zs).invert().multiply(x),this.tracking=!0,this.carried.copy(a.quaternion),r.position.copy(Gt),r.quaternion.copy(At.copy(x).invert()).multiply(j0),this.progress<.67){const O=d.sub(Ta(s)).applyQuaternion(At.copy(x).invert());r.position.addScaledVector(O.clampLength(0,.0038),1-S(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,a=e.socket("weapon",ja.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(a)>.81)&&(this.started=!0,this.end.copy(a).addScaledVector(B0,i),this.swing.setScalar(0),this.tail.copy(a));const r=H(1,Math.ceil(t/.009)),c=t/r;for(let h=0;h<r;h++){const d=bi.copy(this.tail).lerp(a,(h+1)/r);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const p=V0.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(p,i),this.swing.addScaledVector(p,-p.dot(this.swing))}this.previous.copy(a),this.tail.copy(a);const l=V0.subVectors(this.end,a).normalize();if(!e.sword){l.y=J(l.y,-.29);const h=w(e.yaw)*l.z+T(e.yaw)*l.x;h<-.24&&(l.x+=T(e.yaw)*(-.24-h),l.z+=w(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(B0,l)}}const Ai=Uint8Array.from(atob(O1.slice(O1.indexOf(",")+1)),n=>n.charCodeAt(0)),Hh=new Map,Ec=new WeakMap,df=new DataView(Ai.buffer),Mi=n=>df.getUint32(n,!0);for(let n=0;n<Ai.length;n+=32+Mi(n+28)){let e="";for(let t=0;t<12&&Ai[n+t];t++)e+=String.fromCharCode(Ai[n+t]);Hh.set(e,n)}function pf(n,e){const t=Ec.get(e);if(t)return t;const s=Hh.get(n),o=e.attributes.position.count;if(s===void 0||Mi(s+12)!==o||Mi(s+16)!==e.index.count)return[e,e,e];let i=s+32;function a(c){const l=o>65535?new Uint32Array(c):new Uint16Array(c);for(let d=0,p=0;d<c;d++){let f=0,u=0,g;do g=Ai[i++],f|=(g&127)<<u,u+=7;while(g&128);p+=f>>>1^-(f&1),l[d]=p}const h=new w0;for(const[d,p]of Object.entries(e.attributes))h.setAttribute(d,p);return h.setIndex(new P0(l,1)),h.boundingSphere=e.boundingSphere,h}const r=[e,a(Mi(s+20)),a(Mi(s+24))];return Ec.set(e,r),r}function ff(n,e,t){const s=pf(t,e.geometry),o=t==="hero";let i=0;const a=new Xe;n.figures.push((r,c)=>{if(!e.visible)return;a.setFromMatrixPosition(e.matrixWorld),a.y+=e.scale.y*.98;const l=a.distanceTo(n.cam.position)*r/e.scale.y;if(!c){const h=(o?6.2:4.32)*(i===0?1.074:.926),d=(o?18:13.49)*(i===2?.927:1.073);i=l<h?0:l<d?1:2}e.geometry=s[c?l<12?1:2:i]})}const Co=1.47,Uh=2.946,Bc=y(),Js=y(),Vc=y(),uf=y(0,1,0),Wh=n=>n?.0326:.0288;function mf(n,e=!1){return n.socket("handL",y(Wh(e),-.082,.003))}class bf{kind;time=0;cooldown=0;fading=0;interrupted=!1;extent=0;from=[N(0),N(0),N(0)];drawn=0;read=0;toss=0;get active(){return this.kind!==void 0&&!this.interrupted}get holding(){return this.active&&this.time>=Co&&this.time<Uh}reset(){this.kind=void 0,this.cooldown=this.fading=this.time=this.extent=this.read=this.toss=0,this.interrupted=!1,this.drawn=0}observe(e,t,s){if(this.cooldown-=t,this.kind&&(s<=0&&(this.interrupted=!0),this.interrupted?this.fading+=t:this.time+=t,(this.fading>.206||this.time>4.31)&&(this.kind=void 0,this.extent=this.read=this.toss=0)),this.kind||this.cooldown>0||s<3.31||e.zone!=="surface")return;this.cooldown=1.33;const o=e.actor;Js.copy(o.pos),Js.y+=1.63;const i=e.world.c,r=e.weather>.32||e.snow>.33?5.7:1.63;if(i.cameraDistance(Js,uf,r)<r-.15)return;Js.y-=.261;const c=Vc.set(-.478,0,-.879).applyQuaternion(o.model.quaternion);i.cameraDistance(Js,c,.865)<.78||(this.kind=e.weather>.32?"rain":e.snow>.33?"snow":e.fx.leaves.invite(),this.kind&&(this.time=this.fading=0,this.interrupted=!1,this.drawn=0,this.cooldown=26.7+3.7*T(o.animTime)))}begin(e){if(!this.kind)return;e||(this.interrupted=!0);const t=this.time,s=S(.204,0,this.fading);this.extent=S(.252,1.24,t)*S(3.997,3.173,t)*s,this.read=S(1.671,2.535,t)*S(3.382,2.622,t),this.toss=S(2.734,3.02,t)*S(3.602,3.06,t)}aim(e,t){if(!this.active)return;const s=this.time,o=S(.67,1.426,s),i=S(2.865,3.522,s),a=S(0,.272,s)*S(4.294,3.608,s),r=this.kind==="rain"?.041:.124,c=.312+.113*w(4.54*s)*(1-o)-.109*S(1.818,2.51,s)-r*i,l=C(.37,-.449,o)+.047*this.read+.229*i;return[C(e,c,a),C(t,l,a)]}torso(e){if(!this.extent)return;const{body:t,head:s}=e.b;t.rotation.y-=.159*this.extent,t.rotation.z+=.036*this.extent,t.rotation.x-=(.036+.075*this.read)*this.extent,s.rotation.y+=.122*this.extent,s.rotation.z-=.093*this.read*this.extent,s.rotation.x-=.067*this.extent}arm(e){if(!this.extent)return;const{upperL:t,foreL:s,handL:o}=e.b;if(this.interrupted){if(this.drawn&&!e.airborne&&e.mood==="idle"){const k=S(.193,0,this.fading);t.quaternion.slerp(this.from[0],k),t.quaternion.premultiply(N(0,0,-.279*w(P*k)*this.drawn)),s.quaternion.slerp(this.from[1],k),o.quaternion.slerp(this.from[2],k)}return}const i=this.time,a=this.read,r=this.toss,c=S(.31,1.223,i),l=S(3.04,3.959,i),h=this.extent,d=.026*S(1.413,1.692,i)*S(2.02,1.699,i);Js.set(-.221+.078*a-.098*(1-c+l)-.117*r,1.325+.088*a-.26*(1-c+l)+.052*r-d+.008*w(4.31*i),-.516+.122*a+.197*(1-c+l)-.054*r);const p=-.169-.31*a+.197*r,f=1.57+.157*a-.081*(1-c)+.164*r-.323*l,u=1.516-.113*a-.591*(1-c)-.223*r-.895*l,g=N(f,p).multiply(N(0,u));Bc.copy(Js).sub(Vc.set(Wh(this.kind==="peach"),-.082,.003).applyQuaternion(g)),fn(e,!1,Bc,g,h,.195);const m=e.b.handL.quaternion,b=e.b.foreL.quaternion,v=We(2*Math.atan2(m.y,m.w)),x=N(0,D(v,-2.165,2.165)*.88*h);b.multiply(x),m.premultiply(x.invert()),this.from[0].copy(t.quaternion),this.from[1].copy(s.quaternion),this.from[2].copy(o.quaternion),this.drawn=h,e.b.upperR.rotation.x-=h*(.128+.052*a),e.b.foreR.rotation.x+=.101*h}expression(e){if(!this.extent)return;const t=e.mat.uniforms,s=this.time,o=this.extent;t.uGrasp.value.y=C(t.uGrasp.value.y,.247+.088*this.read,o),t.uPresent.value.y=o*(.634-.203*this.read+.036*w(3.82*s)),t.uFace.value.x+=o*(.043+.063*this.read),t.uFace.value.z+=o*(.157-.256*this.read),t.uBlink.value=H(t.uBlink.value,o*.91*S(1.64,1.705,s)*S(1.827,1.725,s))}}const Fa=y(),Ss=y();class gf{palm=new bf;watching;seen=0;wait=0;check=0;observed=!1;active=!1;attention=0;neck=0;gaze=0;elevation=0;eyes=0;glanceY=0;eyesY=0;loose=0;support=0;elapsed=0;side=1;age=0;reset(){this.palm.reset(),this.observed=this.active=!1,this.watching=void 0,this.seen=this.wait=this.check=this.attention=this.eyes=this.eyesY=0,this.neck=this.gaze=this.glanceY=this.elevation=this.loose=this.support=0,this.elapsed=this.age=0,this.side=1}person(e){if(e.zone!=="surface")return;const t=e.actor;let s=4.42,o;Fa.copy(t.pos),Fa.y+=1.64;for(const{a:i}of e.people.all){if(!i.model.visible||i.opacity<.6)continue;Ss.copy(i.pos).sub(Fa),Ss.y+=1.62*i.model.scale.y;const a=Ss.length();if(a<.39||a>3.72||W(Ss.y)>1.28)continue;const r=W(We(Ge(Ss.x,-Ss.z)-t.yaw)),c=a+.83*r-(i===this.watching?.71:0);c>=s||r>1.33||(Ss.multiplyScalar(1/a),!(e.world.c.cameraDistance(Fa,Ss,a)<a-.27)&&(o=i,s=c))}return o}observe(e,t){const{actor:s,battle:o,camera:i}=e;this.observed=!0;const a=!o.threatened&&!o.lock&&!o.current&&!s.sword&&!s.armed&&!s.airborne,r=a&&s.speed<2.34;if(this.check-=t,this.wait-=t,this.age+=t,!r||this.check<=0){this.check=r?.16:0;const m=r&&this.wait<=0?this.person(e):void 0;m!==this.watching&&(this.watching=m,this.seen=0)}const c=this.watching,l=We(i.heading-s.yaw);let h=-D(.62*l,-.787,.787)*S(2.67,1.56,W(l)),d=D(i.pitch*.48,-.31,.258)*S(2.48,1.44,W(l));const p=this.age,f=S(.042,.22,W(w(.97*p)))*S(.15,.51,w(p*.67-.8));if(h+=.157*f*w(.97*p)*S(.92,.215,W(l)),d+=.041*T(1.45*p+.1)*f,c){this.seen+=t;const m=c.pos,b=m.x-s.pos.x,v=m.z-s.pos.z,x=We(Ge(b,-v)-s.yaw),k=Ge(m.y-s.pos.y+1.63*(c.model.scale.y-1)-.025,oe(b,v)),z=S(1.64,1.12,W(x))*S(2.23,1.64,this.seen);h=C(h,-D(x,-1.08,1.08),z),d=C(d,D(k,-.37,.29),z),this.seen>2.24&&(this.wait=4.85+w(p*.37),this.watching=void 0)}this.palm.observe(e,t,a?this.elapsed:0);const u=this.palm.aim(h,d);u&&(h=u[0],d=u[1]);const g=a?S(3.21,.115,s.speed):0;this.attention=re(this.attention,g,a?8:22,t),this.eyes=re(this.eyes,h,25,t),this.eyesY=re(this.eyesY,d,26,t),this.gaze=re(this.gaze,this.eyes,8.35,t),this.neck=re(this.neck,.81*this.gaze,12.56,t),this.glanceY=re(this.glanceY,this.eyesY,9,t),this.elevation=re(this.elevation,.88*this.glanceY,11,t)}begin(e,t){if(this.active=this.observed&&t>0,this.observed=!1,!this.active){this.age&&this.reset();return}const s=e.mood==="idle"&&!e.airborne&&!e.armed&&!e.sword&&!e.guard;s||(this.attention=0);const o=s&&!e.intent&&e.speed<.095;this.palm.begin(o),o?this.elapsed+=t:(this.elapsed=0,e.speed>.91&&(this.side=e.movement.progress<.5?1:-1));const i=this.elapsed,a=this.side*Math.tanh(3.7*T(.618*i-.53+.46*w(.534*i)));this.support=re(this.support,a,3.36,t),this.loose=re(this.loose,S(.134,.705,i),o?5.51:14.2,t),s||(this.loose=0)}posture(e){if(!this.active)return;const{b:t,animTime:s}=e,o=this.loose,i=o*this.support,a=this.neck*this.attention,r=this.elevation*this.attention,c=w(s*2.14+.205*w(s*.76));t.hip.position.x+=.042*i,t.hip.position.y-=o*(.0105+.0016*c),t.hip.position.z+=.006*i,t.hip.rotation.y-=.066*i-.046*a,t.hip.rotation.z+=.061*i,t.body.rotation.x+=.13*r+o*(.019+.014*c),t.body.rotation.y+=.119*a+.105*i,t.body.rotation.z-=.091*i+.019*a,t.neck.rotation.x+=.31*r-.009*o*c,t.neck.rotation.y+=.323*a,t.neck.rotation.z+=.008*a+.021*i,t.head.rotation.x+=.56*r+o*(-.034+.009*w(s*1.59)),t.head.rotation.y+=.512*a-.039*i,t.head.rotation.z+=.019*a-.017*i,this.palm.torso(e)}arms(e){if(!this.active)return;if(this.loose<.001){this.palm.arm(e);return}const{b:t,animTime:s}=e,o=this.loose,i=this.support;for(const a of[-1,1]){const r=a===1?"R":"L",c=.5+.5*a*i,l=.031*w(s*1.59+a*.71)+.014*T(s*2.371-.56*a),h=t[`upper${r}`],d=t[`fore${r}`],p=t[`hand${r}`];h.rotation.x+=o*(.002-.077*c+.067*i*a+l),h.rotation.y+=o*a*(.093+c*.109),h.rotation.z-=o*a*(.019-.043*c)-o*.011*i,d.rotation.x+=o*(.031+.169*c-.019*T(s*1.62+a)),d.rotation.z-=o*a*(.012-.033*c),p.rotation.x+=o*(.022-.094*c),p.rotation.y+=o*a*(.071-.232*c),p.rotation.z+=o*a*(.043+.093*c)}this.palm.arm(e)}expression(e){if(!this.active)return;const t=e.mat.uniforms,s=t.uFocus.value,o=this.age,i=this.attention,a=D((this.eyes-this.neck)*.042,-.012,.012),r=D((this.eyesY-this.elevation)*.038,-.008,.008);s.x=C(s.x,a+.081*s.x,i*.865),s.y=C(s.y,r+.086*s.y,i*.865),t.uGrasp.value.x+=this.loose*(.084+.064*this.support+.023*w(1.314*o)),t.uGrasp.value.y+=this.loose*(.112-.073*this.support+.027*T(1.11*o)),this.palm.expression(e)}}const _a={walk:1.46,jog:3.64,sprint:6.75},vf=.896,Oh=3.84,ji=6.99,Pi=18.41,Aa=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],yf=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],xf=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],wf=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],Nh=y(1,0,0),v0=()=>new He,Qh=(n,e)=>v0().setFromAxisAngle(n,e),kf=new yo,g0=(n,e,t)=>v0().setFromEuler(kf.set(n,e,t,"YXZ")),Gc=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),Ih=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],c1=n=>Oh*Ye(Ih,n,6),zf=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],Sf=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],Mf=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],l1=oe(.43,.019),Yh=oe(.424,.019),$h=l1+Yh-47e-5,jf=Qh(Nh,-Math.atan2(.019,.43)),qf=Qh(Nh,Math.atan2(.019,.424)),Tf=new Ut,h1=y(),nr=y(),d1=y(),W0=y(),rr=y(),Es=y(),cr=y(),Xa=v0(),lr=v0(),hr=v0();function Hc(n,e,t){return nr.subVectors(e,t).normalize(),d1.crossVectors(h1,nr).normalize(),n.setFromRotationMatrix(Tf.makeBasis(h1,nr,d1))}function Uc(n){const e=1-2*(n.x*n.x+n.z*n.z),t=2*(n.y*n.z-n.w*n.x);return H(.102*e-.066*t,.103*e+.079*t,.101*e+.151*t,.094*e+.181*t,.091*e+.192*t)}class bn{constructor(e,t=kt(e)){this.s=e,this.d=t}s;d;goal=y();orient=v0();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],a=e[`foot${s}`];Es.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),W0.subVectors(this.goal,Es);const r=D(W0.length(),.156,$h);W0.normalize(),rr.copy(this.pole).addScaledVector(W0,-this.pole.dot(W0)).normalize(),h1.crossVectors(W0,rr).normalize();const c=(r*r+l1**2-Yh**2)/(2*r),l=ot(H(0,l1**2-c*c));cr.copy(Es).addScaledVector(W0,c).addScaledVector(rr,l),Hc(Xa,Es,cr).multiply(jf),Hc(lr,cr,this.goal).multiply(qf),o.quaternion.slerp(hr.copy(e.hip.quaternion).invert().multiply(Xa),t),i.quaternion.slerp(hr.copy(Xa).invert().multiply(lr),t),a.quaternion.slerp(hr.copy(lr).invert().multiply(this.orient),t)}}const Ff=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],Af=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],Pf=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function Lf(n,e,t,s,o,i,a,r){const{d:c}=i,l=Kt(1+e+(c>0?0:.5)),h=C(C(.614,.309,t),.206,s),d=D((l-h)/(1-h)),p=d>0,f=l/h,u=r*h,g=C(.432,.342,t)-.026*s,m=ge=>C(C(Ye(Ff,d,ge),Ye(Af,d,ge),t),Ye(Pf,d,ge),s),b=m(1);let v=p?g-1+b:g-f,x=p?m(3):C(C(.225,.076,t),-.052,s)*S(.29,0,f)-C(C(.85,.959,t),1.1,s)*S(C(.65,.43,t),1,f);const k=J(1,W(n.dirX)),z=n.dirX,j=n.dirZ;i.stepWeight=re(i.stepWeight,S(.038,.324,n.speed),7.2,o);const M=H(n.walk,i.stepWeight),q=.135+a*.101,F=.083-.032*t-.007*s+.038*k+.096*a,R=w(d*P)*(.027+k*.052),L=u*M,E=v*L;let V=c*C(q,F+R,M)+z*E,B=c*(.061+.134*a)*(1-M)-j*E;const K=m(2)*M,_=w(n.yaw),Y=T(n.yaw),se=!p&&M>.24&&!n.airborne;let A=-c*(.104+.14*a)-.47*z*(.72+.28*j)*M;const G=i.on&&se,O=n.pos.x+Y*V-_*B,Q=n.pos.z+_*V+Y*B;if(G){const ge=i.wx-O,le=i.wz-Q,ke=oe(ge,le),ve=(1-S(.282,.512,ke))*S(.122,.276,M)*S(1.07,.895,f);V+=(ge*Y+le*_)*ve,B+=(le*Y-ge*_)*ve,A+=D(We(i.lockAngle+n.yaw-i.lockYaw-A),-.893,.893)*ve}const ee=se&&!i.on&&(n.drive<-.2?l>h*.36:l<h*.64);se&&!G&&(i.wx=O,i.wz=Q,i.lockYaw=n.yaw,i.lockAngle=A),i.planted=ee,i.on=se,i.phase=l,x*=M*(1-k*.61);const $=x>0?.064:-.182,I=.102*w(x)+$*(1-T(x));V+=I*w(A),B+=I*T(A);const ce=n.floor;let Z=0,te=0;if(ce){const ge=n.pos.x+Y*V-_*B,le=n.pos.z+_*V+Y*B,ke=n.yaw-A,Me=w(ke),ve=T(ke),he=ce(ge,le)-n.pos.y,pe=D(ce(ge+Me*.181,le-ve*.181)-n.pos.y,-.24,.32),Ee=D(ce(ge-Me*.071,le+ve*.071)-n.pos.y,-.24,.32),Re=D(H(he,pe*.28+Ee*.72),-.235,.27);i.level=o===0?Re:re(i.level,Re,p?20:48,o),Z=D(Math.atan2(pe-Ee,.252),-.41,.43),te=D((ce(ge+ve*.056,le+Me*.056)-ce(ge-ve*.056,le-Me*.056))*7,-.29,.29)}const be=1-.76*w(d*P),fe=.105*T(x)+$*w(x)+K+i.level+.012*M*w(d*P);i.toe=x,i.goal.set(V,fe,B),i.orient.copy(g0(x+Z*be,A,te*be)),i.pole.set(c*(.154+.25*a)+z*.65,-.02,-1).normalize()}const Wc=(n,e,t)=>C(C(1.548*D(.19+.81*n/_a.walk,.24,1),2.38,e),3.68,t),Rf=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],Cf=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],Df=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],Oc=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class Ef{repose=new gf;feet=[new bn("L"),new bn("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[v0(),v0()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.repose.reset(),this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.pivotShift=this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+We(this.endYaw-this.startYaw)*S(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const a=Es.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),r=i.goal.x-s.position.x-a.x,c=i.goal.z-s.position.z-a.z,l=i.goal.y+ot(H(.045,$h**2-r*r-c*c))-a.y;(i.on||i.toe>-.57)&&(o=J(o,l))}s.position.y=C(s.position.y,H(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=w(e.yaw),i=T(e.yaw),a=e.pos.x-this.brakingPos.x,r=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,d=c===this.stopFirst,p=d?D(this.coasting/.161):D((this.coasting-.142)/.166),f=S(0,1,p),u=this.plantedPos[c],g=h*(.135+s*.101),m=h*(.061+.134*s),b=e.pos.x+i*g-o*m,v=e.pos.z+o*g+i*m,x=e.floor?D(e.floor(b,v)-e.pos.y,-.24,.246):0,k=oe(g-u.x,m-u.z),z=w(p*P)*D(k*.36,.026,.104);l.goal.set(C(u.x-a*i-r*o,g,f),C(u.y-e.pos.y+this.brakingPos.y,.105+x,f)+z,C(u.z+a*o-r*i,m,f)),l.orient.copy(this.plantedRot[c]).slerp(g0(0,-h*(.104+.14*s),0),f),l.on=p<.01,l.planted=!1,l.toe=0,p===1&&this.coasting-t<(d?.161:.308)&&k>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;shoulderPhase=0;incoming=0;pivotShift=0;beforeYaw=0;stepOrigin=[y(),y()];stepRot=[v0(),v0()];pivotGap=0;heelPivot=!1;hipStart=.945;pivotTime=0;pivotPoint=y();steer(e,t,s,o){let i=We(t-e.yaw);if(W(i)>3.07){if(W(this.yawRate)>.62)i*this.yawRate<0&&(i-=U*Math.sign(i));else if(W(i)>3.122&&!s&&e.speed>.34&&!e.airborne&&e.mood==="idle"){e.b.footL.getWorldPosition(Es),e.b.footR.getWorldPosition(W0);const f=W0.sub(Es),u=f.z*T(e.yaw)-f.x*w(e.yaw);W(u)>.069&&u*i<0&&(i-=U*Math.sign(i))}}const a=W(i),r=s?17.7:e.airborne?10.6:14.8,c=s?24:e.airborne?12:17.9,l=s?72:53,h=D(i*c,-r,r),d=i*this.yawRate<=0?0:this.yawRate,p=h*o+(d-h)*(1-Math.exp(-l*o))/l;if(this.yawRate=W(p)>=a?0:re(d,h,l,o),!e.airborne&&e.mood==="idle"&&a>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&i*this.windup<0)){const f=S(2.56,6.7,e.speed),u=S(.917,3.14,a);this.duration=C(.156+.071*u,.099+.08*u*u,f),this.hipStart=e.b.hip.position.y,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=i;for(let F=0;F<2;F++){const R=e.b["foot"+this.feet[F].s];R.getWorldPosition(this.stepOrigin[F]),R.getWorldQuaternion(this.stepRot[F])}const[g,m]=this.feet,b=g.phase>.64&&g.phase>=m.phase,v=!g.on&&!m.on;this.pivot=g.on!==m.on?g.on?0:1:v&&e.speed>1.64?b?0:1:W(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:i>0?0:1;const x=this.stepOrigin[this.pivot],k=this.stepRot[this.pivot],z=e.floor?.(x.x,x.z)??e.pos.y;this.pivotGap=D(x.y-Uc(k)-z,0,.29);const j=w(e.yaw)*(x.x-e.pos.x)-T(e.yaw)*(x.z-e.pos.z);if(this.heelPivot=this.pivotGap<.067&&j>.13&&this.feet[this.pivot].toe>-.017,this.pivotTime=D(.011+this.pivotGap*.309,.012,.067),this.pivotPoint.copy(x),this.pivotGap>.012){const F=S(.012,.128,this.pivotGap),R=this.feet[this.pivot].d,L=S(0,1,R*i),E=D(.059*e.speed,.104,.292)*(1-.55*L),V=R*(.099+.054*L);this.pivotPoint.x=C(x.x,e.pos.x+E*w(e.yaw)+V*T(e.yaw),F),this.pivotPoint.z=C(x.z,e.pos.z-E*T(e.yaw)+V*w(e.yaw),F)}const M=this.pivot===0?.5:0;this.contactPhase=M+.5;const q=Kt(this.cycle-M+1);this.startPhase=M+D(q>.5?q-1:q,-.04,.257),this.incoming=this.cycle,this.shoulderPhase=M+(q>.861?q-1:q)}return e.yaw+Math.sign(i)*J(a,W(p))}pivotStep(e,t){const{yaw:s}=e,o=t.s==="L"?0:1,i=this.pivot===o,a=this.stepOrigin[o],r=We(s-this.beforeYaw),c=i?S(0,this.pivotTime,this.turnClock):0,l=C(a.x,this.pivotPoint.x,c)-e.pos.x,h=C(a.z,this.pivotPoint.z,c)-e.pos.z,d=l*T(s)+h*w(s),p=h*T(s)-l*w(s),f=this.turnClock/this.duration,u=D((this.pivotTime+.0334)/this.duration,.449,.711),g=i?H(S(u,1.22,f),S(.382,.659,oe(l,h))*S(u,.961,f)):S(0,1,f);if(g>=1)return;const m=w(P*g),b=Xa.copy(g0(0,s,0)).multiply(this.stepRot[o]),v=D(W(r)*.46,0,.54),x=i&&this.heelPivot,k=i?S(.16,.87,W(r))*v*(1-g)*(x?-.29:1):0,z=r-D(r,-.641,.641),j=x?.065:-.154,M=Es.set(0,-.101,j).applyQuaternion(b);b.premultiply(g0(0,-z,0)).multiply(g0(-k,0,0)),M.sub(d1.set(0,-.101,j).applyQuaternion(b)),M.add(W0.set(d,a.y-e.pos.y,p));const q=t.d*M.x;if(q<.039&&(M.x+=t.d*(.039-q)*S(.22,.91,W(r))*S(.01,.42,g)),!i){const F=D(this.windup-r,-P,P),R=1-S(.48,.982,f),L=D(.297+(this.duration-this.turnClock)*H(1.6,e.speed),.2,1.04),E=t.d*(.064+.041*(1-this.gait)),V=w(F)*L+E*T(F),B=E*w(F)-L*T(F);t.goal.x=C(t.goal.x,V,R),t.goal.z=C(t.goal.z,B,R),t.goal.y=C(t.goal.y,.126+.045*w(P*f),R),t.orient.slerp(g0(-.137,-.39*F-.105*t.d,0),R)}if(t.goal.lerp(M,1-g),i){const F=e.floor?D(e.floor(e.pos.x+l,e.pos.z+h)-e.pos.y,-.216,.224):0,R=Uc(b)+F+.002+this.pivotGap*(1-c);t.goal.y=C(R,t.goal.y,g)}t.goal.y+=m*(i?.036:.084),t.goal.x+=m*.048*t.d,t.orient.slerp(b,1-g),t.toe=-k,t.planted=!1,t.on=i&&g===0&&c>=.999}separateSteps(e,t){const s=this.feet[this.pivot],o=this.feet[1-this.pivot],i=s.goal.x*s.d,a=o.d,r=.148+.026*w(P*e),c=D(r-i,.056,.345),l=a*o.goal.x,h=S(0,.238,e)*S(1,.834,e),d=H(0,c-l),p=s.d*D(i-.069,-.116,0)*h*.67;this.pivotShift+=D(p-this.pivotShift,-1.02*t,1.02*t),d>0&&(o.goal.x+=a*d*h,o.goal.y+=J(.034,d*.14)*h);for(const f of this.feet){const u=H(0,.076-f.goal.x*f.d);f.pole.x=C(f.pole.x,f.d*(.216+J(.625,2.06*u)),h),f.pole.normalize()}}sway(e,t,s,o){const{b:i,speed:a,animTime:r,turnSpeed:c}=e,l=e.walk,h=this.turnClock/H(.001,this.duration),d=h<1?Kt(C(this.shoulderPhase,this.contactPhase,h)):this.cycle,p=this.gait,f=this.run,u=Wc(a,p,f),g=Kt(d*2)*.5,m=T(d*U),b=w(d*U+.289),v=w(r*2.38),x=l*(1-o*.72),k=h,z=k<1.23,j=z?w(P*D(k/1.23)):0,M=D(this.windup/P,-1,1)*j,q=z?1:e.dirZ*(e.drive<-.2?-1:1),F=e.dirX,R=.962+.003*v-.069*s-.045*o,L=C(C(Ye(Rf,g,1),Ye(Cf,g,1),p),Ye(Df,g,1),f),E=l*(.154-.043*p)*T(d*U+.211)*q-s*.123-.16*F*l,V=l*b*(.042-.026*p),B=l*w(d*U+.517)*(.043+.003*p),K=.22*this.kick+.019*s*l+.031*o*l;let _=C(R,L-.034*s-.021*o,l)-K;if(_-=this.flight*.141+.081*j,z){const ee=C(this.hipStart,.898-.037*p-.025*f,S(0,.093,this.turnClock));_=C(ee,_,S(.352,1.16,k))}i.hip.position.set(V+.007*w(r*1.2)*(1-l),_,-.039*this.lean),i.hip.rotation.set(-.019*l-.046*l*p,E,B);const Y=q*(.028+.175*p+.13*f)*l,se=T(U*2*d-.65),A=-.18*this.lateral*l,G=S(.031,.233,this.turnClock),O=C(T(this.incoming*U-.336),T(d*U-.336),G),Q=-q*(.215+.076*p+.038*f)*O*x;i.body.rotation.set(-.031-.008*v-Y-.117*this.lean-.16*this.flight+.018*se*l,Q+.129*s-.24*o+.081*F*l-.193*M,A-.8*B-.038*s-.026*m*l),i.neck.rotation.set(.19*Y,.35*e.look-.29*(E+Q)-.079*M,-.11*A),i.head.rotation.set(.59*Y+.051*this.lean+e.tilt+.013*w(r*1.8)+.071*f*l,.65*e.look-.556*(E+Q)+.025*T(r*.813)-.046*c-.115*M,-.407*A+.014*m*l),this.repose.posture(e);for(const ee of this.feet)Lf(e,this.cycle,p,f,t,ee,s,u),z&&!this.braking&&this.pivotStep(e,ee),e.floor&&!this.braking&&ee.planted&&l>.227&&a>.185&&this.footTick<=0&&(this.contacts.push(ee.s),this.footTick=.14);z&&!this.braking?this.separateSteps(D(k),t):this.pivotShift=re(this.pivotShift,0,31,t),i.hip.position.x+=this.pivotShift,this.stop(e,t,s),this.brace(e,1);for(const ee of this.feet){const $=ee.s,I=ee.d,ce=Kt(1+d+(I>0?0:.5)),Z=I>0,te=Kt(1+this.incoming+(I>0?0:.5)),be=C(Ye(Oc,te,1),Ye(Oc,ce,1),G)*q,fe=C(w((te-.056)*U),w((ce-.056)*U),G),ge=w(1.113*r+I*.67),le=-.186+.018*T(2.41*r+.61*I)+.017*ge,ke=.304+.027*w(r*2.32-.26*I)+.039*I+.021*ge,Me=Z?s:o*.64,ve=l*(1-.83*Me)*(1-o*.79),he=.293+.072*be+.062*fe+p*(.957+.144*be+.069*fe)+.131*f,pe=-.13+.171*p+be*(.3+.404*p+.161*f)+.093*f,Ee=C(ke,he,ve),Re=.077*I+.016*l*fe+I*p*(-.106+.082*H(0,be)-.086*f)*l,ze=I*(.239+.013*v+.039*l+.048*l*p-.044*l*be),we=i[`upper${$}`],Fe=i[`fore${$}`],Ce=i[`hand${$}`],me=1-H(o,Me);we.quaternion.slerp(g0(C(le,pe,ve),Re,ze),me),Fe.quaternion.slerp(g0(Ee,I*C(-.095,.062,ve),I*((.055+.034*f)*p*ve-.039)),me),Ce.quaternion.slerp(g0(-.044+.121*fe*l+.045*ge*(1-l),I*C(-.197,.17,l),-I*C(.144,.06,l)),me)}this.repose.arms(e)}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:o,fallSpeed:i}=e;if(this.previous!=="jump"){const[j,M]=this.feet;this.leadLeg=j.on!==M.on?j.on?1:-1:W(j.goal.y-M.goal.y)>.061?j.goal.y>M.goal.y?-1:1:e.walk>.31?j.goal.z>M.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const a=this.leadLeg,r=S(.08,4.6,e.speed),c=.129+.213*r,l=e.pos.x+w(e.yaw)*c,h=e.pos.z-T(e.yaw)*c,d=e.floor?.(l,h)??e.pos.y,p=H(0,e.pos.y-d),f=(i+ot(i*i+2*Pi*p))/Pi,u=D(1-f*Pi/ji);i<0&&(this.descent=D(H(this.descent,u),0,this.descent+t*6));const g=i>0?.5*(1-D(i/ji)):.5+.5*this.descent,m=j=>Ye(Aa,g,j),b=a*(.048+m(3)*.31),v=m(2)*(.67+.4*r),x=a*m(3)*(.83+.26*r),k=-.08*a*w(P*g)-.057*this.lateral,z=T(e.animTime*8);o.hip.position.set(.017*a*w(U*g),m(1),-.028*r),o.hip.rotation.set(-.066*w(P*g),b,k*.58),o.body.rotation.set(v,-x,k*.42),o.neck.rotation.set(-.21*v,.28*(x-b),-.24*k),o.head.rotation.set(-.49*v-.083*S(.42,.763,g)+.042*z,.61*(x-b),-.56*k);for(const j of this.feet){const{s:M,d:q}=j,F=a===q,R=F?yf:xf,L=Z=>Ye(R,g,Z),E=L(2)*(.56+.57*r),V=S(.793,1,g)*(1-r),B=C(E,F?.113:-.131,V),K=C(L(3),F?.066:-.247,V),_=C(L(1),F?.109:.159,V),Y=w(P*g);j.goal.set(q*(L(4)+.043*(1-r)+.037*s)+.072*e.side*Y,_,-B),j.orient.copy(g0(K,-q*(.192+.197*Y),.109*q*Y)),j.pole.set(q*(.213+.133*Y),0,-1).normalize(),j.on=j.planted=!1,j.toe=K,j.solve(o,1);const se=q===1?s:0,A=D(g-(F?.032:.014)),G=Ye(Aa,A,4),O=(F?-G*.857:G)-.131,Q=F?.324+.226*Y:Ye(Aa,A,5),ee=Ye(Aa,A,6)+.089*a*q,$=o[`upper${M}`],I=o[`fore${M}`],ce=o[`hand${M}`];$.rotation.set(C(O,O*.39-.059,se),q*(.144+.179*Y),q*C(ee,.5+.33*Y,se),"YXZ"),I.rotation.set(C(Q,.46+Y*.29,se),.11*q,-q*(.079+.16*Y)),ce.rotation.set(-.152+O*.201,q*(.049+.247*Y),-.198*q)}this.landingForce=D((1.7-i)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:o,sword:i}=e,a=this.evadeLead,r=x=>Ye(Ih,o,x),c=S(0,.206,o)*S(.951,.461,o),l=We(this.evadeYaw-this.evadeFacing),h=w(l),d=T(l),p=D(.81*h+a*.47,-1,1),f=r(2)+.04,u=W(d),g=S(-.12,-.71,d),m=x=>C(Ye(zf,o,x),Ye(Sf,o,x),g),b=r(1);s.hip.position.set(r(5)*a,b-.029*Number(i),0),s.hip.rotation.set(-.072*c,.134*a*c-.43*h*c,p*.09*c),s.body.rotation.set(-.046+f*(.61+.39*d)+.083*c*g,r(3)*a-.26*h*c,r(4)*a-h*.68*c),s.neck.rotation.set(-f*.25*d,.04*a+.094*h*c,h*c*.24),s.head.rotation.set(-f*(.37+.15*d)-.086*c,-.48*a*r(3)-.209*h*c,-.42*r(4)*a+h*c*.21);const v=m(7);for(const x of this.feet){const{s:k,d:z}=x,j=z===a,M=j?1:4,q=m(M+2),F=m(M),R=-z*.16-h*.45*c;let L=z*v*(1-.6*W(h)*c)+h*F,E=-C(d,1,g)*F+.107*h*z*c;const V=j?S(.395,.476,o)*S(.783,.629,o):0;if(V>0){const ee=C(.29,-.21,g),$=z*C(.237,.209,g)*(1-.6*W(h)),I=Oh-c1(o);L=C(L,$+h*(ee+I),V),E=C(E,-C(d,1,g)*ee-d*I+.107*h*z,V)}const B=q*u,K=V*(.102*w(B)+(q<0?-.183:.064)*(1-T(B)));L+=K*w(R),E+=K*T(R);const _=T(e.yaw)*L-w(e.yaw)*E,Y=w(e.yaw)*L+T(e.yaw)*E;let se=0;e.floor&&(se=D(e.floor(e.pos.x+_,e.pos.z+Y)-e.pos.y,-.22,.241)),x.level=re(x.level,se,26,t),x.toe=q;const A=.105*T(B)+(q<0?-.181:.064)*w(B)+m(M+1);x.goal.set(L,A+x.level,E),x.orient.copy(g0(q*u,R,.02*z)),x.pole.set(z*.214+h*.57,0,-1),x.on=j&&o>=.476&&o<=.629;const G=j?4:1,O=ee=>Ye(Mf,o,G+ee),Q=z>0&&i;s[`upper${k}`].rotation.set(Q?-.285-.32*c:C(O(0),.369+.437*Number(j),g*c),z*(j?-.245:.276)*c,z*(Q?.42+.1*c:O(1))),s[`fore${k}`].rotation.set(Q?.594-.22*c:C(O(2),.68+.5*+!j,g*c),z*.21*c,-z*.138*c),s[`hand${k}`].rotation.set(-.15*c,z*.22*c,.083*z)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=T(s),i=w(s);for(let a=0;a<2;a++){const r=this.feet[a];r.on=!1;const c=r.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[a]=D(We(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[a].set(D(o*h.x+i*h.z,-.33,.33),D(h.y,.08,.29),D(-i*h.x+o*h.z,-.41,.41)),this.cutIn[a].x*r.d<.04&&(this.cutIn[a].x=r.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*w(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<J(this.cutRange,t)&&(this.cutRange=H(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:a,phase:r}=e,c=w(i),l=T(i),h=a==="wheel"||a==="burst",d=a==="lunge"||a==="riposte",p=a==="heavy"||a==="finish",f=this.cutBearing,u=H(0,(e.pos.x-this.cutOrigin.x)*w(f)-(e.pos.z-this.cutOrigin.z)*T(f)),g=e.charge>0,m=g?0:this.cutRange,b=m,v=g?0:J(m,u),x=S(.17,1.34,b),k=d?S(.8,1.89,b):0,z=p?.478:h?.51:d?.454:.359,j=S(.078,z,r)*S(.93,z+.071,r),M=S(.626,.976,r),q=S(.013,.244,r),F=h?U*S(.17,.79,r):0,R=.052*w(P*q)+.03*j+.063*x*j;o.hip.position.y-=R,o.hip.position.x+=(-.063*j+.026*q)*(1-M),o.hip.position.z+=.076*w(P*q)-.069*j,o.hip.rotation.z+=.059*j;for(let L=0;L<2;L++){const E=this.feet[L],V=E.d,B=V<0,K=B?p?.232:.022:C(z-.018-.048*x,.164,k),_=B?z:C(p?.802:.734,.682,x),Y=g?0:D((r-K)/(_-K)),se=w(P*Y),A=S(0,1,Y),G=this.cutIn[L],O=V*C(.135,.236,s),Q=V*C(.061,.195,s),ee=V*(.224+.098*x),$=V*(.248+.041*x),I=B?S(p?.805:h?.802:.734,.985,r):0,ce=w(P*I);let Z=C(G.x,(B?$:O)+se*V*.042,A),te=C(G.z,(B?ee:Q)-b,A)+v,be=(B?.067+.063*x:.041+.033*x)*se,fe=(B?-.158:-.565)*se;const ge=this.cutAngle[L];let le=ge+We((B?.126:-.244)-ge)*A;if(!B&&!g){const Fe=p?.268:.079;fe-=S(Fe,Fe+.127,r)*S(Fe+.413,Fe+.15,r)*(.26+.311*x)}if(k>0){const Fe=S(.147,.277,r)*S(B?z:.562,B?.321:.409,r);te=C(te,B?-.495:.514,Fe*k),be+=(B?.035:.136)*Fe*k,fe-=Fe*k*(B?.061:.394)}if(h){const Fe=S(.12,.298,r)*S(.803,.632,r),Ce=F+V*.29;Z=C(Z,V*.248*T(Ce),Fe),te=C(te,-V*.26*w(Ce),Fe),le+=F,be=B?.109*se:.095*w(P*S(.429,.798,r))}Z=C(Z,O,I),te=C(D(te,-.605,.609),Q,I),le=C(le,-V*.244+(h?U:0),I),be+=(.035+.022*x)*ce,fe-=.236*ce;const ke=g?0:We(i-f),Me=Z,ve=te;Z=Me*T(ke)+ve*w(ke),te=ve*T(ke)-Me*w(ke),le+=ke;const he=!h&&(g||r<=K||r>=_&&(I<=0||I>=1));if(he&&E.on){const Fe=E.wx-e.pos.x,Ce=E.wz-e.pos.z,me=l*Fe+c*Ce,ye=l*Ce-c*Fe;oe(me-Z,ye-te)<.265&&(Z=me,te=ye,le=i-E.lockYaw)}else he&&(E.wx=e.pos.x+l*Z-c*te,E.wz=e.pos.z+c*Z+l*te,E.lockYaw=i-le,E.lockAngle=0);const pe=.102*w(fe)-.18*(1-T(fe));Z+=pe*w(le),te+=pe*T(le);const Ee=e.floor,Re=c,ze=l,we=Ee?D(Ee(e.pos.x+ze*Z-Re*te,e.pos.z+Re*Z+ze*te)-e.pos.y,-.235,.241):0;E.level=re(E.level,we,48,t),E.goal.set(Z,.105*T(fe)-.18*w(fe)+be+E.level+(1-q)*H(0,G.y-.105),te),E.orient.copy(g0(fe,le,0)),E.pole.set(-w(le)+.059*V,0,-T(le)).normalize(),E.on=he,E.planted=!1,E.toe=fe,B&&this.previousTime<_&&r>=_&&this.footTick<=0&&b>.158&&(this.contacts.push(E.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:a}=t,r=e.s,c=s[`thigh${r}`],l=s[`shin${r}`],h=s[`foot${r}`],d=s.hip.quaternion.clone(),p=c.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(c.quaternion);const f=l.position.clone().applyQuaternion(d).add(p);d.multiply(l.quaternion);const u=h.position.clone().applyQuaternion(d).add(f);d.multiply(h.quaternion);const g=w(o),m=T(o);let b=-1;const v=(k,z)=>{const j=y(0,z,k).applyQuaternion(d).add(u),M=a?D(a(i.x+m*j.x-g*j.z,i.z+g*j.x+m*j.z)-i.y,-.26,.26):0;b=H(b,M-j.y)};if(v(.064,-.102),v(-.071,-.103),v(-.181,-.094),b<=3e-4)return;e.goal.copy(u),e.goal.y+=b+.001,e.orient.copy(d),e.pole.subVectors(f,p).normalize();const x=u.clone().sub(p).normalize();W(e.pole.dot(x))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:o}=e,i=e.walk,a=e.mood==="dodge",r=a?S(0,.24,e.phase)*S(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),c=T(s*3.93)+.47*w(s*5.19),l=D(o,-4,4);t.strap.rotation.set(.019+.483*H(0,T(U*this.cycle+.29)*i)+.021*w(s*4.12)+.58*Number(a)*r,.056*l+.061*c,-.039+.115*i*w(this.cycle*U)),t.knot.rotation.set(-.082-.73*r+.061*c+.137*i*w(this.cycle*U*2),.139*w(2.91*s)-.071*l,.077*w(s*2.07)+.13*i*w(this.cycle*U)),t.knotEnd.rotation.set(.27*T(s*4.01+.91)*(.47+.82*r)+.13*i*T(this.cycle*U*2),l*.137,.116*w(2.19*s+.63))}apply(e,t,s,o){this.repose.begin(e,t);const{b:i,speed:a,airborne:r,mood:c,phase:l}=e,h=oe(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(z=>z.reset()),e.floor&&a>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>a&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let z=0;z<2;z++)this.plantedPos[z].copy(this.feet[z].goal),this.plantedRot[z].copy(this.feet[z].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||r||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=H(0,this.footTick-t);const p=c==="idle",f=c==="dodge",u=p&&!r;this.turnClock=u&&!this.braking?this.turnClock+t:1,!u&&!r&&(this.yawRate=0);const g=S(1.57,3.25,a),m=S(3.72,6.64,a);this.gait=re(this.gait,g,24,t),this.run=re(this.run,m,15,t),this.lateral=re(this.lateral,D(e.turnSpeed*a*.054,-1,1),11,t),this.lean=re(this.lean,D((a-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-a>.8&&u&&(this.kick=J(.23,this.kick+.043)),this.lastSpeed=a,this.kick*=Math.exp(-t*15);const b=this.previous==="jump"&&!r;if(r||(b?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*Ye(wf,this.landingTime,1)),r)this.jump(e,t,s),this.ribbons(e),i.knot.rotation.x+=.27*D(e.fallSpeed/ji,-1,1),i.knotEnd.rotation.x+=.31*D(e.fallSpeed/ji,-1,1);else if(u){this.previous!=="idle"&&this.feet.forEach(q=>q.on=!1);const z=Wc(a,this.gait,this.run),j=e.drive<-.2?-1:1,M=d>0||e.floor?d:t*a;if(this.turnClock<.24&&(this.incoming=Kt(this.incoming+M/z)),b)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const q=this.turnClock/this.duration;this.cycle=Kt(1+C(this.startPhase,this.contactPhase,q)),e.dirX*=Math.exp(-t*16),e.dirZ=re(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=Kt(this.contactPhase):this.cycle=Kt(this.cycle+j*M/z+1);a<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.ribbons(e)}else if(f)this.evade(e,t),this.ribbons(e);else if(Gc.has(c)&&!r){if(e.charge>0&&e.speed>.04){const z=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],j=z.map(M=>M.quaternion.clone());this.cycle=Kt(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,o),z.forEach((M,q)=>M.quaternion.copy(j[q]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const z of this.feet)z.on=!1;const v=r?"jump":c;if(this.previous!==v||f&&this.previousTime>l){for(const z of this.store)z.start.copy(z.pos),z.rotation.copy(z.q);this.blend=f?.079:this.previous==="dodge"?u?.202:.143:v==="jump"?.112:b?.106:u?.147:.089,this.transition=this.blend}if(this.previous=v,this.previousTime=l,this.store.length===0){const z=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=z.map(j=>({bone:i[j],pos:y(),q:v0(),start:y(),rotation:v0()})),this.blend=0}this.blend=H(0,this.blend-t);const x=this.blend>0&&t>0?S(0,this.transition,this.blend):0;for(const{bone:z,start:j,rotation:M}of this.store)x>0&&(z.position.lerp(j,x),z.quaternion.slerp(M,x));const k=!r&&v!=="rest"&&v!=="death";if(k&&x>0&&(Gc.has(v)||u))for(const z of this.feet)z.on&&z.solve(i,1);if(k&&(x>0||!u||this.braking||this.turnClock<1.24*this.duration))for(const z of this.feet)this.clearGround(z,e);for(const{bone:z,q:j,pos:M}of this.store)M.copy(z.position),j.copy(z.quaternion)}}const dr=new Map;function Bf(n){if(!dr.has(n)){const e=Xp(n);Jp(e),dr.set(n,e.finish())}return dr.get(n)}const pr=new He,gi=new He,qi=y(0,-1,0),Pa=(n,e)=>{const t=new He().setFromUnitVectors(qi,e.normalize());return n.quaternion.copy(t),t},eo=y(),Vf=n=>Math.acos(D(n,-1,1));class Zi{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:a,mat:r}=Sd(e,t,Bf(s),fp(s),o);this.model=i,this.b=a,this.mat=r,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?1.03:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(c*(s==="smith"?1.12:s==="vendor"||s==="elder"?.92:s==="stranger"?1.063:1),c,c),s==="hero"&&(this.drape=new Vp),(t===e.root||!(t instanceof Fi))&&ff(e,i,s),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new Ef;carry=new hf;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;drape;parentRot=new He;equipment(e){const t=this.mat.uniforms;t.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),t.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=D(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.copy(Gt)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const r of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(r.quaternion);const a=eo.set(w(e)*T(t),w(t),-T(e)*T(t));pr.setFromUnitVectors(qi,a),gi.setFromAxisAngle(qi,s),o.weapon.quaternion.copy(i.invert()).multiply(pr).multiply(gi)}o.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*w(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=w(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-P*.5),e.tassel.rotation.set(0,.04*w(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of x0){const a=kt(i),r=Pa(e[`thigh${i}`],y(.348*a,-.041,-.247)),c=Pa(e[`shin${i}`],y(-.405*a,-.019,a>0?-.151:-.018).applyQuaternion(r.clone().invert()));e[`foot${i}`].quaternion.copy(r.multiply(c).invert()).multiply(new He().setFromEuler(new yo(-.069,1.415*a,.938*a,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const h=Pa(e[`upper${i}`],y(a*.056,-.277,-.105)),d=Pa(e[`fore${i}`],y(-.166*a,.004+a*.015,-.198+a*.004).applyQuaternion(h.clone().invert()));e[`hand${i}`].quaternion.copy(h.multiply(d).invert()).multiply(new He().setFromEuler(new yo(.06,-a*.219,-a*(a>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:o,mood:i}=this,a=this.phase,r=this.role==="hero",c=this.role==="bandit"||this.role==="stranger",l=i==="light"||i==="reverse"||i==="finish"||i==="heavy"||i==="lunge"||i==="wheel"||i==="burst"||i==="riposte",h=i!=="rest"&&(this.armed||l||c);this.grip(r?this.carry.advance(e,h,l,this.guard>0||i==="dodge",i==="rest"||i==="death"):h),r&&(o.weapon.scale.y=1,this.sword&&o.weapon.position.copy(Gt));const d=this.speed,p=H(r?.431*S(.014,.452,d):0,S(.08,1.66,d));this.walk=re(this.walk,p,13,e);const f=S(2,6.2,d),u=this.walk;this.air=re(this.air,this.airborne?1:0,15,e),this.turnSpeed=re(this.turnSpeed,D(We(this.yaw-this.oldYaw)/H(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const g=this.drive<-.2?-1:1;d>.04&&(this.dirZ=re(this.dirZ,this.drive*g,12,e),this.dirX=re(this.dirX,this.side*g,12,e));const m=C(.61,1.28,f),b=D(d/(2*m),.19,2.66);this.step+=b*e*g;const v=U*this.step,x=T(v),k=w(v),z=w(s*2.31);this.stance=re(this.stance,this.sword?1:0,12,e),this.combat=re(this.combat,this.guard,18,e);const j=this.stance,M=this.combat,q=i==="impact"?w(a*P):0,F=i==="break"?S(0,.19,a)*S(1,.72,a):0,R=i==="death"?S(0,.77,a):0,L=i==="rest"?S(0,.43,a):0,E=i==="bow"?w(P*a)**1.8:0,V=(1-this.air)*(1-L),B=u*V*(1-R),K=w(P*a),_=r?.01:w(s*.414)*.025,Y=u*(.58+.45*f),se=.048*j+.071*M+.02*q+.19*F;let A=-.038-f*B*.235-.031*B-.011*z+q*.6-.48*F-.56*E,G=-.17*B*x+.15*j-.28*M,O=.025*x*B-.043*j,Q=.969+.004*z-.042*B+.021*f*B+(.019+.017*f)*w(v*2-.63)*B-se,ee=.103*x*B-.115*j,$=0,I=0,ce=1.03,Z=-1.14,te=.31,be=1.21,fe=-.37,ge=0;const le=i==="work"?xh(a)*this.workWeight:0,ke=i==="heal"?S(0,.33,a)*S(1,.68,a):0;if(l){const me=i==="wheel"||i==="burst",ye=i==="lunge"||i==="riposte",Qe=i==="heavy"||i==="finish",mt=i==="reverse"?-1:1,$0=me?.79:ye?.53:Qe?.69:.61,Be=$=S(me?.17:ye?.29:Qe?.358:i==="reverse"?.166:.135,$0,a),ys=S(0,ye?.212:.17,a),Ns=S(1,$0+.034,a);I=ys*Ns;const bt=w(P*Be);A-=I*(.11+.21*bt),G+=I*(ye?-.46+.83*Be:Qe?-.262+.491*Be:mt*(-.73+1.39*Be)),ee+=I*(ye?-.27+.58*Be:Qe?-.155+.316*Be:mt*(-.38+.64*Be)),Q-=I*(.043+bt*.079),O+=I*(ye?.104:Qe?.14:mt*(-.16+.29*Be)),me&&(ee+=Be*U),Qe?(ce=C(.54,-.23,Be),Z=C(1.12,-.97,Be),be=C(.18,-.164,Be),fe=C(2.017,-.617,Be),te=C(1.3,.13,Be),ge=.39):ye?(ce=C(.89,-.116,Be),Z=C(-.399,-.11,Be),be=C(.029,-.088,Be),fe=C(.05,0,Be),te=C(1.68,.093,Be)):(ce=mt*C(1.04,-.71,Be)+.03,Z=(mt===1?.32:-.31)*(1-Be*1.97)-.22,be=mt*C(2.11,-1.82,Be)+(me?-Be*U:0),fe=mt*(.64-1.12*Be)-.1,ge=mt*P*.43,te=.32+.56*(1-bt)),me&&Be>.5&&(be+=U)}i==="spell"&&(A+=.19*w(a*U),G-=.39*K,Q-=.11*K),i==="work"&&(A-=.123*this.workWeight+le*.311,G+=.281*le-.112*this.workWeight,Q-=.029*le,ee+=.06*le,O-=.088*le),this.role==="elder"&&(A-=.162),o.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,o.hip.position.set(.028*B*k+.006*w(1.2*s),C(C(Q,.292,L),.175,R),0),o.hip.rotation.set(R*1.44,ee,.039*B*k-R*.13),o.body.rotation.set(A+R*.196-.132*L,G,.005*z+O+.006*this.turnSpeed*u),o.neck.rotation.set(-.19*A-.039*F,.33*this.look-.27*G,0),o.head.rotation.set(-.66*A+(r?-.025:.015)+.027*w(s*1.9)-.24*F-.269*L+this.tilt,.67*this.look-.5*G+.052*T(s*.93)+_,-O*.46),i==="work"&&(o.head.rotation.x-=.263*this.workWeight-.03*le),o.knot.rotation.set(-.088-.5*Y+.052*w(s*3)+.091*x*B,.22*w(s*2.1)-this.turnSpeed*.07,.091*w(s*2.43)+.09*k*B),o.knotEnd.rotation.set(.21*T(s*3.8+.34)*(.41+Y),this.turnSpeed*.13,.14*w(s*2));const Me=S(-5,3,this.fallSpeed),ve=D(.67*u+.19*f+.39*this.air);for(const me of x0){const ye=kt(me),Qe=ye>0,mt=o["thigh"+me],$0=o["shin"+me],Be=o["foot"+me],ys=o["upper"+me],Ns=o["fore"+me],bt=o["hand"+me],e0=o["robe"+me],So=o["robeEnd"+me],ae=(this.step+(Qe?0:.5)+1e3)%1,Qs=Qe?0:1,xs=.501-.103*f,Mo=D((ae-xs)/(1-xs)),z0=((ae<xs?ae/xs:1-S(0,1,Mo))-.5)*m*(1-f*.21),Is=w(Mo*P),ht=Is*(.127+f*.234)*B;let gt=C(ye*(.076+.145*j+.04*M),z0*this.dirZ,B),vt=ye*(.046+j*.096)*(1-.62*B)+z0*this.dirX*B*.75;if(I>0&&(gt+=ye*I*.093,vt+=ye*I*.038),this.floor&&V>.9&&!R){const Qt=w(this.yaw),sa=T(this.yaw),Ys=vt+ye*.103,x2=this.floor(this.pos.x+sa*Ys-Qt*gt,this.pos.z+Qt*Ys+sa*gt);this.stepLift[Qs]=re(this.stepLift[Qs],D(x2-this.pos.y,-.168,.211),17,e)}const K0=H(.185,Q-.118-ht-this.stepLift[Qs]),_0=J(.8538,oe(K0,vt,gt)),ea=Vf((_0*_0-.43**2-.424**2)/(2*.43*.424));let t0=Ge(-gt,K0)+ea*.496,ws=-ea,ni=Ge(vt,K0);t0=C(t0,Qe?-.13+.57*Me:.97+.18*Me,this.air),ws=C(ws,Qe?-.42-.98*Me:-1.12,this.air),t0=C(t0,1.32,L),ws=C(ws,-2.22,L),ni=C(ni,ye*.84,L),t0=C(t0,.052,R),ws=C(ws,-.23,R),mt.rotation.set(t0,-.36*ee*(i==="wheel"||i==="burst"?0:1)-.058*ye,ni,"ZXY"),$0.rotation.set(ws,0,-ye*L*.26),Be.rotation.set(-(t0+ws)*(.987-.22*Is)-Is*.53+this.air*.362,0,-ni*.89),r||(e0.rotation.set(.42*t0-ve*.33-.07+.053*z,-.093*ye-.09*x*ye*u,ye*(.048+u*.093)+.26*ni),So.rotation.set(-.57*ve+.115*w(s*3.8+ye)+.14*k*ye*u-.075,.069*ye+this.turnSpeed*.05,-.041*ye+.059*w(s*2.6+ye)));const ta=-x*ye;let tt=-.155+.043*T(s*2.34)+ta*B*(.41+f*.39)-.27*f*B,s0=.052*ye+.162*ta*B,Nt=ye*(.222+.087*u+.084*j+.016*z),dt=.26+.047*z+.91*f*B+.24*B;if(Qe&&this.sword){tt=C(tt,-.284+.24*ta*B,.81),dt=C(dt,.61+.137*ta*B,.86),Nt=.433+.103*B;const Qt=M*(1-I);tt=C(tt,.814,Qt),s0=C(s0,.13,Qt),Nt=C(Nt,.116,Qt),dt=C(dt,1.18,Qt),I>0&&(tt=C(tt,Z+P/2-te*.513-A,I),s0=C(s0,-ce-G-ee*(i==="wheel"||i==="burst"?0:.814),I),Nt=C(Nt,.019,I),dt=C(dt,te,I))}if(!Qe){if(r&&l){const Qt=i==="lunge"||i==="riposte",sa=i==="reverse"?1-$:$,Ys=S(0,.524,sa);tt=C(tt,C(.693,Qt?-1.03:-.734,Ys),I),s0=C(s0,C(-.49,.028,Ys),I),Nt=C(Nt,C(-.144,-.615,Ys),I),dt=C(dt,C(1.047,.337,Ys),I)}else tt-=I*.96,dt+=I*.59,Nt-=I*.33;if(tt=C(tt,.75,M),s0=C(s0,-.36,M),dt=C(dt,1.25,M),i==="spell"||i==="point"){const Qt=i==="point"?a:K;tt=C(tt,1.31,Qt),dt=C(dt,.28,Qt),Nt=C(Nt,-.058,Qt),s0=C(s0,-.15,Qt)}tt=C(tt,.53,ke),dt=C(dt,1.967,ke),s0=C(s0,-.556,ke)}i==="work"&&Qe&&(tt=-.21,dt=.354,Nt=.37),i==="reach"&&(tt=C(tt,.882,K),dt=C(dt,.68,K)),tt=C(tt,-.73+ye*.39,this.air),Nt+=ye*.66*this.air,tt+=.38*L,dt+=.97*L,Nt+=ye*.67*R+ye*.35*q,ys.rotation.set(tt,s0,Nt,"YXZ"),Ns.rotation.set(dt,0,-ye*.051),bt.rotation.set(.056*z-.16*M,0,-.073*ye)}o.back.rotation.set(-.09-.53*ve-.057*T(s*2.4)+.069*x*B,.12*w(s*1.4)+this.turnSpeed*.066,-.14+.076*w(s*1.76)),o.backEnd.rotation.set(.13*w(s*3.7+1.7)+.14*u*k-.19*ve,this.turnSpeed*.053,.13*T(s*1.88+1.1)),o.strap.rotation.set(-.069+u*.171*x,.09*z,-.044+.036*k*u),r&&(o.strap.rotation.set(.13+.59*H(0,x*u)+.069*w(s*4.2),.07*z,-.082+.091*k*u),o.body.position.y=.147,o.scabbard.position.set(.166,.385,.144),o.scabbard.scale.set(.837,.767,.86),o.scabbard.rotation.set(-.031-.017*k*B,0,-.477+.012*w(s*1.95),"YXZ"));const he=r&&l?af(i):void 0;he&&(be=Ye(he,a,1),fe=Ye(he,a,2),nf(this,he,S(0,.107,a)*S(1,.897,a))),r&&this.movement.apply(this,e,j,M);const pe=i==="dodge"?S(0,.17,a)*S(.923,.476,a):0,Ee=C(1.36+.13*x*B+pe*1.18,-.83,M),Re=C(-.49+.12*w(s*1.53)*B+pe*.62,.69,M),ze=he?1:I;this.poseWeapon(C(Ee,be,ze),C(Re,fe,ze),C(.35,ge,I)),r&&(this.carry.apply(this,e),this.carry.follow(this,e),(i==="heavy"||i==="finish")&&this.carry.overhead(this,$,I),this.carry.align(this,e),this.carry.tassel(this,e));const we=this.mat.uniforms,Fe=(s+1.3)%18.956,Ce=me=>S(me,me+.062,Fe)*S(me+.183,me+.087,Fe);if(we.uSpeak.value=0,we.uFace.value.set(.16*E,0,-.24*le-.26*q,.28*le),we.uBlink.value=H(R,Ce(.007),Ce(4.731),Ce(7.527),Ce(7.801)*.87,Ce(13.041),Ce(16.5)),r){const me=D(.44*I+.37*I*w(P*$)+.55*M+.19*f*B+.49*pe+q);we.uMuscle.value.set(me,1-o.foreR.quaternion.w**6,1-o.foreL.quaternion.w**6);const ye=w(4.3*s)*.0019+.0013*w(7*s);we.uWisps.value.set(ye-.0018*this.turnSpeed,7e-4*z+.003*B*(1-.7*k),.0013+.0035*B+.0084*B*f+.012*pe+.0011*w(3*s));const Qe=(.0034+.0034*w(s*.91))*Math.tanh(9*w(s*1.04)+1.53*w(s*3.2));we.uFocus.value.set(D(.012*this.look+.002*this.turnSpeed+Qe*(1-j),-.013,.013),D(.0011*w(s*3.07)+.0028*w(s*.61)+.011*this.tilt,-.009,.009)),we.uBlink.value=H(we.uBlink.value,.177*me+.67*q),we.uFace.value.set(-.31*me,.133*f*B,-.44*me-.134*M+.044*z,.22*M-.256*I-.319*q),we.uSpeak.value=.26*I*w(P*$)+.201*q+.099*B*f*z*z}if(we.uGrasp.value.set(this.sword?1:.085+u*.51+pe*.52,i==="heal"?ke*.8:i==="heavy"||i==="finish"?.12+.88*I:.04+u*.56+M*.28+pe*.57),we.uSeal.value=0,we.uPresent.value.set(0,0),we.uSteel.value=this.steel,we.uStrike.value=D(this.hit),we.uFade.value=D(this.opacity),r){const me=(1-u)*(1-M)*(1-I)*(1-pe);we.uGrasp.value.x=C(we.uGrasp.value.x,1,S(.22,.332,this.carry.progress)),this.sword||(we.uGrasp.value.x+=(.126+.021*w(2.39*s-.29))*me),we.uGrasp.value.y+=(.124+.017*w(2.27*s+.66))*me,this.movement.repose.expression(this)}i==="work"&&wh(this),r&&L>.96&&this.seated(),this.finishPose(e,t,!0)}finishPose(e,t=!1,s=!1){!t&&this.drape&&(this.drape.solve(this,e),s&&this.drape.clearHands(this,e));const o=this.b;if(this.role==="guide"){const i=this.animTime,a=pr.copy(o.neck.quaternion).multiply(o.head.quaternion),r=D(this.turnSpeed,-3,3);o.knot.rotation.set(-.032-.025*w(2.01*i)-.193*this.walk,.034*w(1.77*i)-r*.031,.022*w(i*2.29)+r*.019),o.knot.quaternion.premultiply(a.invert().slerp(gi.identity(),.16)),o.knotEnd.rotation.set(.077+.043*w(i*2.31-.78),.068*w(1.81*i)-.034*r,.044*w(2.1*i-.671)+.023*r)}this.fitSleeves()}fitSleeves(){const e=this.b;for(const t of x0){const s=e[`upper${t}`],o=e[`cap${t}`];eo.copy(e[`fore${t}`].position).normalize().applyQuaternion(s.quaternion),eo.x+=kt(t)*.122*S(.73,.967,eo.y),e[`sleeve${t}`].quaternion.setFromUnitVectors(qi,eo.normalize()),eo.y-=.35,gi.setFromUnitVectors(qi,eo.normalize()),o.quaternion.identity().slerp(gi,.45)}}}class Kh{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;orbit=0;get heading(){return this.yaw+this.orbit}right=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0,this.orbit=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,o=t?0:e.lookY*this.sensitivity;this.yaw=We(this.yaw+s*.00257),this.pitch=D(this.pitch-o*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=D(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=J(1,this.shake+e)}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,a=this.pending;this.pending=!1;const r=o.armed||!!t,c=o.speed,l=D((1.3-i.aspect)/.71),h=this.time+=e,d=S(3.1,6.2,c);let p=this.range+(this.photo?0:(r?.89:0)+d*.53+l*.74),f=this.shift*(this.photo?1:r?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const R=t.x-s.x,L=t.z-s.z,E=oe(R,L),V=1-S(2.15,7.3,E);this.yaw=ds(this.yaw,Ge(R,-L),10,e),this.orbit=re(this.orbit,-(.17+.462*V)*(1-.73*l),7.65,e),this.pitch=re(this.pitch,D(Ge(t.y-s.y-1.7,E+p),-.53,.212),7.4,e),p+=.18-.394*V,f=(.606+.095*V)*(1-.61*l)}else this.orbit&&(this.yaw=We(this.heading),this.orbit=0);this.offset=a?f:re(this.offset,f,5.7,e),this.dist=a?p:re(this.dist,p,7.4,e);const u=w(this.heading),g=T(this.heading),m=w(this.pitch),b=T(this.pitch);this.right.set(g,0,u),this.away.set(-u*b,-m,g*b);const v=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,x=s.y+v+(o.airborne?-.09:0)+.009*o.walk*w(o.step*U*2);(a||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,x,s.z),this.pivot.x=re(this.pivot.x,s.x,19,e),this.pivot.z=re(this.pivot.z,s.z,19,e),this.pivot.y=re(this.pivot.y,x,o.airborne?13:11,e);const k=this.offset<0?this.right.clone().negate():this.right,z=this.collision.cameraDistance(this.pivot,k,W(this.offset));this.focus.copy(this.pivot).addScaledVector(k,z);const j=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=a?j:J(j,re(this.actual,j,10,e));const M=S(.39,1.81,this.actual);M<1&&(this.focus.lerp(this.pivot,1-M),this.actual=J(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const q=this.shake*this.shakeScale;i.position.x+=.037*q*T(h*117.6),i.position.y+=.046*q*w(h*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*q*w(h*73)),this.speedFov=re(this.speedFov,this.photo?0:d*4.3+Number(r)*2,4,e);const F=D(this.fov+this.speedFov+l*7,22,87);W(i.fov-F)>.02&&(i.fov=F,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:S(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(Gf.set(-.22,.93,.31))}}const Gf=y(),Hf={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},Nc={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class Uf{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=Hf[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=D(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(this.gamepad=!1,!o&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,a=s.clientY-o.y;W(i)+W(a)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=a*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(W(s.movementX)+W(s.movementY)>1&&(this.gamepad=!1),W(s.movementX)<360&&(this.lookX+=s.movementX),W(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=a=>{if(s!==a.pointerId)return;const r=e.getBoundingClientRect(),c=r.width*.39,l=(a.clientX-r.x-r.width*.5)/c,h=(a.clientY-r.y-r.height*.5)/c,d=oe(l,h);this.gamepad=!1,this.joyRun=d>(this.joyRun?1.01:1.145),this.joyX=l/H(1,d),this.joyY=-h/H(1,d),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",a=>{!this.live||s!==-1||(a.preventDefault(),s=a.pointerId,e.setPointerCapture(s),o(a))}),e.addEventListener("pointermove",o);const i=a=>{s===a.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=Nc[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const o=H(W(e),W(t));if(o<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||o<.55)return;const i=W(e)>W(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(i!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===i?.121:.39,this.axisKey=i,this.gamepad=!0,this.onMenuKey(i))}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.(),a=i?.[this.padIndex]??i?.find(c=>c?.connected);if(this.padLook=0,a){this.padIndex>=0&&a.index!==this.padIndex&&this.detach(),this.padIndex=a.index;const[c=0,l=0,h=0,d=0]=a.axes,p=oe(c,l),f=oe(h,d),u=D((p-this.deadzone)/(.982-this.deadzone)),g=D((f-this.deadzone)/(.978-this.deadzone)),m=u/H(p,.001),b=g*(.39+.61*g)/H(f,.001);this.live?((u>.033||g>.018)&&(this.gamepad=!0),this.waitNeutral=p>.47,this.axisKey=void 0,s+=c*m,o-=l*m,this.padLook=h*b,this.lookX+=this.padLook*e*1068,this.lookY+=d*b*e*851):this.menuStick(c,l,e);for(const[v,x]of Object.entries(Nc)){const k=+v,z=a.buttons[k],j=z?.pressed||(k===6||k===7)&&z?.value>(this.padPressed.has(k)?.21:.47);j&&!this.padPressed.has(k)?(this.gamepad=!0,this.padPressed.add(k),this.live?this.put("pad"+v,x):this.onMenuKey(k===0?"confirm":k===1?"cancel":k===4?"prev":k===5?"next":k===12?"up":k===13?"down":k===14?"left":k===15?"right":x)):!j&&this.padPressed.has(k)&&(this.padPressed.delete(k),this.lift("pad"+v))}}else this.padIndex>=0&&this.detach();const r=H(1,oe(s,o));this.moveX=s/r,this.moveZ=o/r}}const _h=1,Xh="skyfall.shijing.slot.1",Zh="skyfall.shijing.options.1",Qi=n=>n==="old"?"父亲旧剑":"照水",p1=n=>n==="blade"?"裂石":"回风",Jh=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!1,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),Za=()=>({schema:_h,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:Bt.slice(0,6).map(n=>n.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),xe=(n,e)=>n.flags.includes(e),ft=(n,e)=>{n.includes(e)||n.push(e)},gn=n=>["petal","bamboo","spring"].filter(e=>xe(n,e)).length,Rt=n=>110+(n.level-1)*14+at(n,"root")*10+at(n,"hp"),fs=n=>92+(n.level-1)*5+at(n,"step")*4+at(n,"energy"),h0=n=>68+(n.level-1)*6+at(n,"soul")*5+at(n,"mp"),Ii=n=>60+(n.level-1)*6+at(n,"root")*4+at(n,"poise"),Li=n=>3+Number(xe(n,"salve"))+Number(xe(n,"cup")),Yi=n=>n.level>=10?1/0:58+25*n.level+3*(n.level-1)**2,H1=n=>14+(n.level-1)*2+at(n,"force")+at(n,"attack")+(n.weapon==="old"?n.oldRank*4:6+n.waterRank*4),e2=(n,e)=>{const t=e==="old"?n.oldRank:n.waterRank;return{copper:22+t*18,ore:1+t}},Wf=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],Ja=n=>Se(n/3600)+" 时 "+String(Se(n/60)%60).padStart(2,"0")+" 分";function fr(n){if(!n||typeof n!="object")return!1;const e=n;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function Of(){try{return t2(localStorage.getItem(Xh))}catch{return null}}function t2(n){try{if(!n)return null;const e=JSON.parse(n);if(!e||e.schema!==_h||!fr(e.loc)||!e.updated)return null;const t=Za();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:H(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(a=>typeof a=="string"&&a.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=D(Se(t.level),1,10),t.chapter=D(Se(t.chapter),0,5),V3(t),t.quick=D(Se(t.quick),0,3),t.hp=D(t.hp,1,Rt(t)),t.mp=D(t.mp,0,h0(t)),t.doses=D(Se(t.doses),0,Li(t)),t.charge=D(t.charge,0,100),t.oldRank=D(Se(t.oldRank),0,3),t.waterRank=D(Se(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&xe(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),fr(e.pin)&&(t.pin=s(e.pin)),fr(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),ft(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function s2(n){try{return n.updated=Date.now(),localStorage.setItem(Xh,JSON.stringify(n)),!0}catch{return!1}}function Nf(){const n=Jh();try{const e=JSON.parse(localStorage.getItem(Zh)||"{}");for(const t of Object.keys(n))typeof e[t]==typeof n[t]&&Object.assign(n,{[t]:e[t]});n.gamma=D(n.gamma,.65,1.5),n.zoom=D(n.zoom,2,6),n.view=D(n.view,40,74),n.scale=D(n.scale,.6,1.5),[0,30,45,60,90,120].includes(n.fps)||(n.fps=0),n.bloom=D(n.bloom,0,2),n.vignette=D(n.vignette),n.foliage=D(n.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(n.weather)||(n.weather="auto"),n.quality=D(Math.round(n.quality),0,3),n.deadzone=D(n.deadzone,.04,.34),["hybrid","hold","toggle"].includes(n.sprint)||(n.sprint="hybrid"),n.sensitivity=D(n.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])n[t]=D(n[t])}catch{}return n}function o2(n){try{localStorage.setItem(Zh,JSON.stringify(n))}catch{}}const Ue=(n,e,t,s,o,i=2.31,a=0,r="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,yaw:a,zone:r}),k0=[Ue("father","林铁匠","person",10.98,-6,2.94,.18),Ue("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),Ue("seller","阿芷","person",-7.3,-4.57,2.59,2.37),Ue("hunter","顾山","person",-93.9,-87.2,2.88,4.57),Ue("guide","白衣客","person",-1.7,-99.3,3.12,2.53),Ue("well","古井","well",0,0,3.72),Ue("home","枫下","circle",3.26,5.36,2.31,.08),Ue("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),Ue("forest","听竹亭","circle",53.43,34.42,2.4,.12),Ue("pass","山门","circle",6.11,-86.12,2.4,.14),Ue("summit","望云台","circle",-90.2,-105.96,2.4,.39),Ue("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),Ue("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),Ue("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),Ue("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),Ue("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),Ue("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),Ue("walkBox","栈道木箱","chest",54.12,-82.21,2.26,2.96),Ue("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),Ue("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),Ue("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),Ue("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),Ue("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),Ue("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),Ue("anvil","铁砧","forge",11.41,-6.99,2.27,.17),Ue("gate","界碑","monument",118.14,-168.32,2.62,2.31),Ue("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),Ue("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),Ue("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[n,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.01,53.3],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())k0.push(Ue("herb"+n,"青心草","herb",e,t,2.01,n*1.5));for(const[n,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())k0.push(Ue("ore"+n,"赤铜矿","ore",e,t,2.18,.12*n,n>=12?"under":"surface"));const Ke=Object.fromEntries(k0.map(n=>[n.id,n])),ur=k0.filter(n=>n.kind==="circle"),Qf=k0.filter(n=>n.kind==="seal"),It=(n,e,t,s,o,i=9,a="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,zone:a}),U1=[It("petal","失心樵夫","shade",-78.25,50.67,7),It("spring","失心渔夫","shade",-48,-29.32,7.3),It("bamboo","失心猎户","shade",47.44,56.18,7.1),It("hill","山匪","duelist",-5.44,-61.15,8),It("brook","山匪","duelist",66,-6.21,7.8),It("wild","失心猎户","shade",-98.91,-68.22,7.3),It("upper","浊影剑客","duelist",76.39,-134.58,7.3),It("step","山匪","duelist",-27.87,-124.41,7.6),It("cliff","浊影剑客","duelist",136.5,-130,7.5),It("valley","失心樵夫","shade",-19.13,86.9,8.4),It("lake","失心渔夫","shade",-46.27,70.39,7.9),It("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),It("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),It("boss","黑衣人","boss",1.44,-104.9,12.5)],vn=Object.fromEntries(U1.map(n=>[n.id,n])),If=k0.filter(n=>n.kind==="herb"),Qc=k0.filter(n=>n.kind==="chest");function Ji(n,e){return e.id==="father"?n.chapter<4:e.id==="guide"||e.id==="memory"?n.chapter>=4:e.kind==="seal"?!xe(n,e.id):e.kind==="blade"?!xe(n,"riverSword"):e.kind==="herb"||e.kind==="ore"?!n.opened.includes(e.id):!0}const i2={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function mr(n,e){let t=1/0,s;for(const o of e){const i=Ae(n.loc,o)+(n.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function ls(n,e=n.target){let t=e==="main"?Wf[n.chapter]:i2[e],s="",o="",i=null,a=!1;if(e==="main")switch(n.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=Ke.father;break;case 1:{const r=Qf.filter(l=>!xe(n,l.id)),c=mr(n,r);o="平息浊痕  "+gn(n)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=c||Ke.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=Ke.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=vn.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=Ke.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=xe(n,"ember")?null:Ke.memory,a=!0}else if(e==="herbs"){a=xe(n,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const r=xe(n,"needHerbs")&&n.herbs<3;o=a?"药葫芦已扩充":r?"采青心草  "+n.herbs+" / 3":"拜访姜婆婆",i=a?null:r&&mr(n,If.filter(c=>Ji(n,c)))||Ke.aunt}else if(e==="letter")a=xe(n,"letterDone"),o=a?"家书已送达":xe(n,"answer")?"将回信带给阿芷":xe(n,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=a?null:xe(n,"letter")&&!xe(n,"answer")?Ke.hunter:Ke.seller;else if(e==="spring")a=xe(n,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=a?"已取得照水":n.loc.zone==="surface"?"沿古井下到暗河":n.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=a?null:n.loc.zone==="surface"?Ke.well:n.cleared.includes("watcher")?Ke.blade:vn.watcher;else if(e==="vista"){const r=$e.filter(c=>!n.seen.includes(c.id));a=!r.length,o="踏访石井村  "+(13-r.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=mr(n,r.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:a}}function yn(n){const e=n.pin||ls(n).dest;return!e||e.zone===n.loc.zone?e:n.loc.zone==="under"?Ke.rope:Ke.well}const Yf={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},$f=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class Kf{constructor(e,t,s){this.r=e,this.w=t,this.e=s,this.billet=jd(e,t.surface);function o(i,a,r=[],c=0){const l=new Zi(e,t.surface,a,i.name);l.model.visible=!1,l.pos.set(i.x,t.land.support(i.x,i.z),i.z),l.yaw=i.yaw,l.floor=t.land.sole;const h={a:l,q:i,route:r,next:1,wait:c*.81,phase:0,working:!1};return a==="smith"&&(h.hammer=qd(l),l.workWeight=1),a==="vendor"&&r.length&&(l.mat.uniforms.uIndex.value=2),h}for(const i of k0){if(i.kind!=="person")continue;const a=o(i,Yf[i.id]);this.cast.set(i.id,a),this.all.push(a)}for(const[i,[a,r,c]]of $f.entries()){const[l,h]=c[0];this.all.push(o({id:"passer"+i,kind:"person",name:r,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},a,c,i))}}r;w;e;billet;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a,q:r,route:c}=i,l=Ae(a.pos,t.pos),h=Ae(a.pos,this.r.cam.position),d=Ji(s,r)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(a.model.visible=d,!d)continue;a.opacity=1-S(47,57,h);const p=o===r.id;if(p&&r.id==="guide"&&s.chapter===4)continue;const f=Ge(t.pos.x-a.pos.x,a.pos.z-t.pos.z),u=r.id==="father",g=l<(u?i.working?3.11:3.56:2.87)||p;let m=0,b=g?f:r.yaw;if(u){if(p&&s.chapter===2)continue;const v=this.time/1.616%1;i.working=!g,a.workWeight=re(a.workWeight,!g&&W(We(a.yaw-.205))<.21?1:0,14,e),g?a.action("work",i.phase):(a.action("work",v),i.phase<Uo&&v>=Uo&&a.workWeight>.99&&(a.action("work",Uo),this.e.cue("forge",l0.clone(),.87,a)),b=.205),g||(i.phase=v)}else if(c.length){const v=c[i.next];i.wait-=e;const x=v[0]-a.pos.x,k=v[1]-a.pos.z,z=Ge(x,-k);if(g||(b=z),!g&&i.wait<0&&W(We(z-a.yaw))<.68){const j=a.pos.clone();this.w.land.move(a.pos,w(z)*e*1.23,-T(z)*e*1.23,.269),oe(x,k)<.32||Ae(j,a.pos)<.001&&e>.002?(i.next=(i.next+1)%c.length,i.wait=i.next===1?3.87:.56):m=1.23}}else!p&&r.id==="aunt"?a.action("bow",.27+.114*w(this.time*1.45)):a.action("idle",0);a.yaw=ds(a.yaw,b,p?6.72:3.81,e),a.look=g?D(-We(f-a.yaw),-.71,.71):.32*w(this.time*.83+r.x),a.tilt=g?D((t.pos.y-a.pos.y)*.23,-.16,.17):0,a.speed=re(a.speed,m,11,e),a.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=Ae(t.pos,s);if(o<.61&&W(s.y-t.pos.y)<1.2){const i=Ge(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,w(i)*(.613-o),T(i)*(.613-o),.349,e.airborne)}}}}const f1=7528399,_f=16373380;function Xf(n,e){const o=e?1.62:1.14;n.cyl(0,-.147,0,o,.351,"slab",8028797,24,o-.044),n.cyl(0,.036,0,o*.86,.041,"granite",7370873,32);for(const i of[.393,.64,.91,.978]){const a=o*i;n.ring(0,.058,0,a,a,.017,"bronze",i===.64?10194541:Ne,58,5)}for(let i=0;i<16;i++){const a=i/16*U,r=n.frame(0,.066,0,a);if(i%2)r.box(0,0,o*.551,.012,.022,.667*o,"bronze",10454370),r.box(0,0,o*.79,.074,.023,.075,"bronze",Ne,.785);else{for(let c=0;c<3;c++){const l=(.68+c*.08)*o;if(i/2&1<<c)r.box(0,0,l,.298,.012,.046,"bronze",Ne);else for(const h of[-.097,.097])r.box(h,0,l,.119,.012,.041,"bronze",Ne)}r.box(0,0,o*.496,.134,.025,.132,"bronze",12756861,.785),r.box(0,.018,o*.493,.091,.016,.091,"granite",5595995,.785)}}n.cyl(0,.06,0,o*.368,.043,"slab",4345938,32),n.ring(0,.082,0,o*.287,o*.287,.013,"metal",Ne,40,5);for(let i=0;i<8;i++)n.frame(0,.08,0,i*P/4).patch("bronze",Ne,5,4,(r,c,l)=>l.set((r-.5)*.137*w(c*P),.009+.017*w(c*P)*w(r*P),.367*c),.14,.35);if(n.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const i of[-1,1]){const a=n.frame(i*1.25,0,-1.1);a.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),a.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),a.cyl(0,.938,0,.295,.095,"bronze",Ne,8),a.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let r=0;r<6;r++)a.frame(0,.916,0,r*P/3).rod(y(0,0,.12),y(0,.293,.257),.045,.012,"bronze",Ne,6)}}function Ic(n,e){const t=e==="seal",s=e==="soul",o=t?15876632:s?16759872:f1,i=t?.56:s?.31:e==="eye"?1.054:.73;n.ring(0,0,0,i,i,.009,"bright",o,58,4),n.ring(0,.021,0,i*.962,i*.962,.004,"bright",o,58,4);for(let a=0;a<8;a++){const r=n.frame(0,0,0,a*P/4);r.box(0,0,i,.068,.012,.068,"bright",o,.785),r.box(0,-.013,i*.881,.012,.014,i*.14,"bright",o);for(let c=0;c<3;c++)r.box(.071+c*.04,0,i-.014,.01,.012,.045,"bright",o)}for(const a of[-1,1])n.frame(0,0,0,a*P/2).patch("bright",o,1,27,(c,l,h)=>{const d=i*(.87-.69*l),p=U*l;h.set(d*T(p),.034+l*.603+c*.009*w(l*P),d*w(p))},1,.7,(c,l)=>.4+.65*w(l*P))}function Zf(n,e){n.box(0,.238,0,.956,.46,.541,"timber",10249018),n.box(0,.046,0,1.05,.095,.617,"metal",yt),n.box(0,.456,0,1.041,.061,.629,"bronze",Ne),n.box(0,.484,0,.944,.05,.487,"dark"),n.box(0,.517,0,.833,.071,.419,"bright",_f),n.box(0,.538,0,.585,.053,.371,"linen",8922916),n.box(0,.394,.331,.133,.181,.036,"bronze",Ne),n.ring(0,.414,.342,.048,.048,.015,"metal",yt,11,4);for(const o of[-1,1]){n.box(o*.417,.259,0,.069,.42,.604,"metal",yt);for(const i of[.106,.239,.379])n.ball(o*.415,i,.308,.016,.016,.012,"bronze",Ne,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let o=0;o<6;o++){const i=(o-2.5)*.303;s.box(0,-.119+.382*T(i),.382*w(i),1.034,.055,.118,"wood",13011798,N(i,0,0));for(const a of[-1,1])s.box(.417*a,-.118+.382*T(i),.382*w(i),.054,.079,.125,"metal",yt,N(i,0,0)),s.box(.506*a,.019+.169*T(i),.281*w(i),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Ne),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function Jf(n,e){const t=ne(e*391+78);for(let o=0;o<12;o++){const i=n.frame(0,.014,0,o*U/12),a=.23+.26*t(),r=.27*t();i.patch("plain",X(o%3===0?3245655:7250243,.73+t()*.4),4,6,(c,l,h)=>{h.set((c-.5)*.121*w(P*l),a*w(l*2.24),l*r+.017*w(c*P))},.091,.28,(c,l)=>.44+l*.81)}n.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=n.frame(0,.546,0,.54);for(let o=0;o<7;o++)s.frame(0,0,0,o*U/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,N(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function eu(n,e){const t=ne(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const o=.34*t()-.17,i=.34*t()-.17,a=n.frame(o,-.039,i,N(.47*(t()-.5),s*2,.73*(t()-.5))),r=.18+t()*.37;a.loft([[-.043,.109],[.162,.142],[r,.074],[r+.074,.003]],"granite",X(3287346,.31+1.33*t()),6),a.ring(0,r-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function tu(n,e){const t=ne(e);for(let s=0;s<6;s++){const o=n.frame(t()*.41-.19,0,t()*.42-.2,N(t()-.44,0,t()-.63)),i=.119+t()*.249;o.loft([[-.079,.09],[i*.56,.13],[i,.098],[i+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),o.ring(0,i,0,.089,.093,.008,"bright",15767862,6,3)}}function su(n,e,t){switch(e.kind){case"eye":case"circle":Xf(n,e.kind==="eye");break;case"herb":Jf(n,t);break;case"ore":tu(n,t);break;case"seal":eu(n,e.id);break;case"monument":case"tablet":{n.box(0,.122,0,1.78,.358,.92,"granite",11842982),n.box(0,.439,0,1.047,.321,.693,"slab",13026488),n.box(0,1.43,0,.981,1.762,.438,"slab",9013382),n.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),n.box(0,2.4,0,1.37,.26,.645,"granite",11512219),n.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)n.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Ne,N(0,0,.785));break}case"blade":{n.cyl(0,.226,0,.772,.41,"granite",12171953,8,.614),n.cyl(0,.421,0,.474,.26,"slab",7634291,8,.294),n.ring(0,.555,0,.288,.288,.021,"bright",f1,21,4),fh(n,0,.54,0,.08),n.box(-.037,.986,.014,.018,.91,.017,"bright",f1,N(0,0,.08));break}case"ember":{n.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),n.box(.092,.216,0,.159,.151,.241,"metal",yt,.25),n.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class ou{constructor(e,t){this.r=e,this.world=t;for(const[o,i]of k0.entries()){if(["person","well","rope","forge"].includes(i.kind))continue;const a=i.zone==="under"?t.cave:t.land,r=i.zone==="under"?t.under:t.surface,c=a.floor(i.x,i.z),l=y(i.x,c,i.z),h=new it(0),d=new it;i.kind==="chest"?Zf(h,d):su(h,i,o);const p=h.finish(e,r,i.name);p.position.copy(l),i.zone==="surface"&&["circle","eye"].includes(i.kind)&&p.quaternion.setFromUnitVectors(y(0,1,0),Ui(i.x,i.z)),p.rotateY(i.yaw);const f={q:i,body:p,pos:l};if(i.kind==="chest"&&(f.lid=d.finish(e,p,"匣盖"),f.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(i.kind)){const u=new it(0);Ic(u,i.kind),f.fx=u.finish(e,p,"灵纹")}this.entries.push(f)}const s=new it(0);Ic(s,"soul"),s.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=s.finish(e,e.root,"残魂")}r;world;entries=[];souls;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const a=i.q,r=a.zone===this.world.zone&&Ji(s,a)&&i.pos.distanceToSquared(o)<(a.kind==="herb"||a.kind==="ore"?1024:5776);i.body.visible=r,r&&(i.lid&&(i.lid.rotation.x=re(i.lid.rotation.x,s.opened.includes(a.id)?-1.834:0,7,t)),i.fx&&(i.fx.visible=a.kind!=="circle"||s.circles.includes(a.id),i.fx.position.y=(a.kind==="blade"?.573:.187)+(a.kind==="seal"?.553:.048)*(.5+.5*w(e*1.76+a.x)),i.fx.rotation.y=e*(a.kind==="seal"?-1.416:.338),a.kind==="seal"&&(i.fx.rotation.x=.34*T(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:a}=s.souls;this.souls.position.set(i,this.world.c.support(i,a)+.11+.063*w(e*2.66),a),this.souls.rotation.y=e*.88}}}class iu{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const br=y(),La=y(),gr=(n,e)=>Ge(e.pos.x-n.p.x,n.p.z-e.pos.z);function Ri(n,e){br.copy(n.p),br.y+=1.247,La.subVectors(e.pos,n.p),La.y+=e.elite?.118:0;const t=La.length();return t<.47||n.c.cameraDistance(br,La.normalize(),t-.22)>=t-.225}class au{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Ge(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),o=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:o,yaw:o?gr(e,o):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,o=P,i=0){let a=null,r=1/0;for(const c of e.all){if(c===e.lock||!c.active||c.hp<=0||c.spec.zone!==e.zone||W(c.pos.y-e.p.y)>3.4)continue;const l=Ae(e.p,c.pos);if(l>t)continue;const h=We(gr(e,c)-s);if(W(h)>o||i&&i*h<.021)continue;const d=i?W(h)*5.2+l*.174:l+W(h)*3.23-(c.aggro?1.56:0);d>=r||!Ri(e,c)||(r=d,a=c)}return a}frame(e,t){const{input:s,cam:o}=e;if(s.hit("target")){const d=e.lock;e.lock=d?null:this.pick(e,15.5,o.yaw),e.lock?e.e.cue("lock",e.lock.pos):d||o.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const i=e.lock;if(!i)return;if(i.hp<=0||i.distance>19||!i.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=Ri(e,i)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}W(s.padLook)<.29&&(this.latch=!1),this.cool=H(0,this.cool-t);const a=W(s.padLook)>.712&&!this.latch;a&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:D(s.lookX,-112,112));const r=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!r){this.flick=0;return}const c=r||(a?Math.sign(s.padLook):W(this.flick)>73?Math.sign(this.flick):0);if(!c)return;this.flick=0,this.cool=.273;const l=gr(e,i),h=this.pick(e,15.5,l,P,c);h&&(e.lock=h,this.hidden=0,e.e.cue("lock",h.pos))}}const J0=(n,e,t,s,o,i,a,r)=>({duration:n,hit:e,damage:t,poise:s,reach:o,arc:i,cost:a,drift:r}),Ls={light:J0(.529,.376,1,11,2.35,1.235,10,.475),reverse:J0(.512,.394,1.04,14,2.47,1.4,11,.47),finish:J0(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:J0(.874,.564,1.97,35,2.77,.96,22,.932),lunge:J0(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:J0(.876,.413,2.24,31,3.59,P,19,.68),spell:J0(.808,.476,2.09,22,13,.677,8,0),burst:J0(1.41,.461,4.88,69,5.71,P,0,1.17),riposte:J0(.952,.414,4.1,0,2.78,.81,0,.68)},vr=n=>Object.hasOwn(Ls,n),Ms=(n,e)=>Ge(e.x-n.x,n.z-e.z),Pt=(n,e)=>n.clone().add(y(0,e,0)),yr=(n,e,t)=>1-(1-S(n,e,t))**2,nu={shade:64,duelist:93,watcher:235,boss:354},ru={shade:46,duelist:64,watcher:86,boss:105},cu={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},lu={shade:14,duelist:18,watcher:24,boss:25};class hu{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new Zi(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}get preparation(){return this.attack==="heavy"?.268:.187}get swingTime(){return(this.attack==="heavy"?.924:this.attack==="lunge"?.724:.663)*(this.second?.81:1)}get timeToHit(){if(this.state!=="wind"&&(this.state!=="attack"||this.hit))return 1/0;const e=(Ls[this.attack].hit-this.preparation)/(1-this.preparation);return(this.state==="wind"?this.duration+this.swingTime*e:this.duration*e)-this.clock}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(nu[this.kind]*s),this.guard=0,this.maxGuard=ru[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%U,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class du{constructor(e,t,s,o,i,a,r,c,l){this.r=e,this.hero=s,this.input=i,this.cam=a,this.prefs=c,this.e=l,this.s=r,this.c=o,this.all=U1.map((h,d)=>new hu(e,t,h,d))}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;aim=new au;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!xe(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=fs(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&Ri(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=H(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=D(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=H(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,o=0,i=0,a=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:a},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=oe(e,t)<.1,i=o?this.cam.yaw+P:Ge(e,-t),a=this.lock?Ms(this.p,this.lock.pos):o?this.cam.yaw:i,r=w(i-s.yaw);this.lead=W(r)>.27?Math.sign(r):-this.lead,s.movement.beginEvade(s.yaw,i,a,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",vf,w(i),-T(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",a=e==="spell"?eh(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<a){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const r=Ls[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(r.cost))return;s.mp-=a,i&&(this.artCD=4.6*rn(s)),e==="spell"&&(this.spellCD=5.9*rn(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=this.aim.attack(this,e==="spell"?13.6:r.reach+r.drift+1),l=e==="riposte"?o:c.target,h=l?Ms(this.p,l.pos):c.yaw,d=l?J(r.drift,H(0,Ae(this.p,l.pos)-.938)):r.drift,p=y().copy(this.p);d>0&&this.c.move(p,w(h)*d,-T(h)*d);const f=D((p.x-this.p.x)*w(h)-(p.z-this.p.z)*T(h),0,d);this.hero.movement.beginCut(this.hero,f,h),this.set(e,r.duration,w(h),-T(h),t,l||null),this.current.advance=f,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=_r(this.s);if(!$r(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":Cs[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=Rt(this.s))&&(!e.mp||this.s.mp>=h0(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=Ls[e];let i=0;for(const a of this.all){if(!a.active||a.hp<=0||W(a.pos.y-this.p.y)>2.62||e==="riposte"&&a!==t.lock)continue;const r=Ae(a.pos,this.p);if(r>o.reach+.14||!Ri(this,a))continue;const c=Ms(this.p,a.pos);if(W(We(c-this.hero.yaw))>o.arc&&r>1||e==="spell"&&t.lock&&a!==t.lock&&Ae(t.lock.pos,a.pos)>2.36)continue;const l=e==="riposte"||Math.random()<_l(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(H1(s)*o.damage*h*G3(s,e)*(l?Xl(s):1)*(a.boss?.94:1));this.hurtFoe(a,d,o.poise*(1+t.charge*.71)*Yr(s)*(e==="burst"&&s.element===0?1.15:1),l,e),i++,e==="spell"&&this.e.cue("crystal",Pt(a.pos,1.17),1.5)}i>0&&(this.freeze=H(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=J(Rt(s),s.hp+18+(s.school===6?Math.round(Rt(s)*.1):0)),s.mp=J(h0(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=J(h0(s),s.mp+(s.element===1?6.5:4.8)*J(i,2)),s.school===6&&(s.hp=J(Rt(s),s.hp+2*J(i,2)))),e!=="burst"&&this.spark(7.6*J(2,i))))}hurtFoe(e,t,s,o,i){e.hp=H(0,e.hp-t),e.guard=J(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(Pt(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",Pt(e.pos,1.26),o?1.54:1,e.a);const a=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):a?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const r=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,w(this.hero.yaw)*r,-T(this.hero.yaw)*r,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",Pt(e.pos,1.25)),this.e.damage(Pt(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),ft(this.s.cleared,e.id),this.e.damage(Pt(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=Ls[s],i=o.reach+(e.elite?.22:0),a=Ae(this.p,e.pos),r=W(this.p.y-e.pos.y);if(this.isDead||r>2.5||a>i||W(We(Ms(e.pos,this.p)-e.a.yaw))>o.arc+.13||!Ri(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(Pt(this.p,1.86),"无隙","parry"));return}const c=this.guard&&W(We(Ms(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=H(2,Math.round(lu[e.kind]*h*l*98/(98+Zl(this.s))));if(c&&this.parry>0){e.guard=J(e.maxGuard,e.guard+H(25,o.poise*2.21)*Yr(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=J(h0(this.s),this.s.mp+8),this.armor=H(0,this.armor-22),this.energy=J(fs(this.s),this.energy+18),this.e.damage(Pt(this.p,1.84),"卸势","parry"),this.e.cue("parry",Pt(this.p,1.28)),this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=H(0,this.energy-12*l),this.fatigue=.71,d=Math.round(d*.234),this.e.cue("clash",Pt(this.p,1.17))):this.e.cue("hurt",Pt(this.p,1.11)),this.s.hp=H(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(Pt(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=Ii(this.s)||c&&this.energy<.5?(this.armor=Ii(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43);const p=c?.135:.341;this.c.move(this.p,w(e.a.yaw)*p,-T(e.a.yaw)*p,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=Ae(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=H(0,e.alert-t),e.cooldown-=t,o.hit=H(0,o.hit-t*6.4);const a=D(e.clock/H(.001,e.duration)),r=Ae(e.pos,e.spawn),c=Ms(e.pos,this.p),l=W(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=H(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=o.yaw,p="idle",f=0;if(o.steel=re(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",a),o.opacity=1-S(.67,1,a),o.speed=0,o.pose(t),a>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||r>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),!e.boss&&!xe(this.s,"combat")&&this.prefs.help&&(ft(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(Pt(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=o.yaw,o.yaw=e.index*1.23%U+w(this.time*.41+e.index)*.39;break;case"return":{d=Ms(e.pos,e.spawn),o.yaw=ds(o.yaw,d,8.5,t),h=3.1,(r<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const g=e.seq%3===2,m=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=c,o.yaw=ds(o.yaw,c,8.65,t),e.wait=H(0,e.wait-t),i>(m?4.16:g?2.38:1.926)||l>1.66?h=cu[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&W(We(o.yaw-c))<.495?(e.attack=m?"lunge":g?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(g?1.47:m?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",Pt(e.pos,1.6),g?1.3:.75)):e.wait>.04&&(d=c+(i<1.57?P:P*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=ds(o.yaw,c,4.61,t),p=e.attack,f=e.preparation*a,o.steel=w(P*a*.61)*.89,a>=1&&e.start("attack",e.swingTime);break;case"attack":{const g=Ls[e.attack];p=e.attack,f=C(e.preparation,1,a),d=o.yaw,a<.43&&i>1.04&&(h=e.attack==="lunge"?5.13:1.06),f>g.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),a>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":p="impact",f=a,a>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":p="break",f=a,a>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const u=e.state==="attack"?23:13;e.vx=re(e.vx,h*w(d),u,t),e.vz=re(e.vz,-h*T(d),u,t),oe(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&l<1.58&&this.c.move(e.pos,-w(c)*(.879-i),T(c)*(.879-i),.325),o.speed=oe(e.vx,e.vz),o.drive=T(d-o.yaw),o.side=w(d-o.yaw),o.action(p,f),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=D(t.time/t.duration);if(this.hero.action(t.kind,o),vr(t.kind)){const a=t.kind,r=Ls[a],c=t.lock?Ae(t.lock.pos,this.p):99,l=Ge(t.x,-t.z);this.hero.yaw=t.startYaw+We(l-t.startYaw)*S(0,.147,o);const h=a==="heavy"||a==="finish"?.282:.086,d=h>.2?.66:.604,p=J(H(0,c-.938),t.advance*(yr(h,d,o)-yr(h,d,s))),f=H(1,Math.ceil(p/.155));for(let u=0;u<f;u++)this.c.move(this.p,t.x*p/f,t.z*p/f);this.hero.movement.shortenCut(this.hero,t.advance*yr(h,d,o)),o>=r.hit&&!t.hit&&(t.hit=!0,this.hitTest(a,t)),a==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const a=this.s,r=a.hp,c=_r(a),l=q1[a.quick];if(!a[l])return;a[l]--,a.hp=J(Rt(a),a.hp+Math.round(Rt(a)*c.hp*Kr(a))),a.mp=J(h0(a),a.mp+c.mp),this.spark(c.qi),this.e.damage(Pt(this.p,1.69),a.hp>r?"+"+Math.round(a.hp-r):Cs[a.quick],"heal"),this.e.cue("drink",Pt(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const a=c1(o)-c1(s),r=H(1,Math.ceil(a/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<r;c++)this.c.move(this.p,t.x*a/r,t.z*a/r);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&vr(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,o=this.cam,i=this.hero,a=!i.airborne,r=w(o.yaw),c=T(o.yaw),l=s.moveX*c+s.moveZ*r,h=s.moveX*r-s.moveZ*c,d=oe(l,h);(d<.038&&i.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),i.intent=d>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const p=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||p&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||p&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=l,this.evadeZ=h),this.dodgeBuffer>0){const f=d>.1;this.roll(f?l:this.evadeX,f?h:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,i.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&vr(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,i.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(d>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,i.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const f of["attack","art","burst","spell","heal","heavy"])s.hit(f)&&(this.buffer=f,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const f=this.buffer;this.buffer="",this.queue=0,f==="attack"&&this.swing("light"),f==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),f==="spell"&&this.swing("spell"),f==="burst"&&this.swing("burst"),f==="heal"&&this.heal(),f==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(i,0,i.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),i.action("heavy",S(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const f=D(this.heavyTime/.9),u=i.phase;this.heavyTime=0,i.action("idle",0),this.swing("heavy",f),this.current&&this.current.kind==="heavy"&&(this.current.time=u*Ls.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=ji,i.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),i.speed=re(i.speed,0,21,e),this.motion(e);else{const f=this.c.water(this.p.x,this.p.z)>this.p.y+.136,g=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,m=d>.167&&(g||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,b=_a.walk*J(1,d*2.11),v=this.strolling?b:C(b,_a.jog,S(.409,.944,d)),x=J(1,d*1.39),k=(this.heavyTime>0?1.2*x:this.guard?1.92*x:m?H(v,_a.sprint*x):v)*(f?.66:1),z=d>.025?1/d:0;m&&a&&(this.energy=H(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const j=i.airborne?3.55:d>.03?14.7:20;this.velocity.x=re(this.velocity.x,l*z*k,j,e),this.velocity.z=re(this.velocity.z,h*z*k,j,e);const M=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,q=M?Ms(this.p,M.pos):this.guard||this.heavyTime>0?this.cam.yaw:d>.01?Ge(l,-h):i.yaw;i.yaw=i.movement.steer(i,q,!!M||this.guard,e);const F=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,i.airborne);const R=Ae(F,this.p);this.distance+=R,i.speed=re(i.speed,J(7.2,R/H(1e-4,e)),18,e);const L=Ge(this.velocity.x,-this.velocity.z)-i.yaw;i.drive=T(L),i.side=w(L)}if(i.airborne){this.p.y+=e*(this.fall-.5*Pi*e),this.fall-=Pi*e;const f=this.c.support(this.p.x,this.p.z);if(this.p.y<=f){this.p.y=f,i.airborne=!1;const u=this.lastGround.y-f;if(u>5.7)if(u>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const g=J(this.s.hp-1,Math.round((u-5.2)*8));this.s.hp-=H(0,g),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}i.fallSpeed=this.fall,i.guard=this.guard?1:0,i.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=H(0,this.freeze-e),this.slow=H(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=H(0,this.queue-s),this.guardBuffer=H(0,this.guardBuffer-s),this.jumpBuffer=H(0,this.jumpBuffer-s),this.dodgeBuffer=H(0,this.dodgeBuffer-s),this.tired=H(0,this.tired-s),this.grace=H(0,this.grace-s),this.comboGap=H(0,this.comboGap-s),this.fatigue=H(0,this.fatigue-s),this.parry=H(0,this.parry-s),this.artCD=H(0,this.artCD-s),this.spellCD=H(0,this.spellCD-s),this.drinkCD=H(0,this.drinkCD-s),this.latest=H(0,this.latest-s),this.autoStow=H(0,this.autoStow-s),this.tipTimeout=H(0,this.tipTimeout-e),this.damage=H(0,this.damage-e*1.18),this.idleJump=H(0,this.idleJump-s),t.hit=H(0,t.hit-s*5),t.steel=re(t.steel,(this.s.weapon==="river"?.21:0)+D(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=Ae(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));this.isDead?this.motion(s):this.move(s,e);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=J(fs(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=H(0,this.armor-s*18)),this.s.mp=J(h0(this.s),this.s.mp+s*(this.threatened?.63:1.97)),t.pose(s);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",y(0,-.096,-.047)),a=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(a?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const Yc={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},$c={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function Ht(n){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+($c[n]||Yc[n]||Yc.ring)+'" '+($c[n]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const No={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},Mt=(n,e)=>e?(n%e+e)%e:0,D0=n=>n?" paper":"",je=(n,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+n+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",p0=n=>'<div class="gold-line">'+n+"</div>",$i=(n,e="")=>'<section class="lacquer '+e+'">'+n+"</section>",Qo=(n,e)=>n.toFixed(e).replace(/\.0+$/,""),a2=(n,e)=>"<kbd>"+n+"</kbd>"+e;function O0(n,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>'}const Kc={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},R0=n=>Kc[n]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+Kc[n]+'"/></svg>':Ht(n),_c={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},n2=n=>n in _c?O0(_c[n],"bronzes"):R0(n),Pn=n=>O0(n,"marks"),r2=n=>je("goArts",'<span class="coin">'+$l(n)+"</span><small>可用技能点</small>","talents-left");function pu(n,e,t,s){const o=Object.keys(No).map((a,r)=>je("tab-"+a,No[a],"folio-tab"+D0(a===e),!t||a===e)).join(""),i=(a,r,c)=>'<span title="'+r+'" aria-label="'+r+" "+c+'">'+n2(a)+c+"</span>";return'<header class="folio-nav"><div>'+je("prev",s?"LB":"[","turn",!t,"上一页")+o+je("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",n.xp)+i("ingot","铜钱",n.copper)+i("stone","灵晶",n.crystals)+i("circle","精魄",n.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+No[e]+"</div>"}function u1(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(n,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function c2(n,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let a="M"+n+" "+e;for(let r=1;r<=13;r++){const c=Math.sin(r*221+o*379)*9;a+="L"+(n+Math.cos(i)*t*r/13+c)+" "+(e+Math.sin(i)*t*r/13+Math.sin(c)*6)}s+='<path d="'+a+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const de=(n,e=document)=>e.querySelector(n),Yt=(n,e)=>{n.hidden===e&&(n.hidden=!e)},q0=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function to(n,e){const t=de("#"+n),s=D(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const Xc={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},W1=n=>n in Xc?Pn(Xc[n]):Ht(n),so=(n,e,t,s="")=>'<button data-key="'+n+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+W1(e)+"</span></button>",js=(n,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+n+'"><span>'+W1(e)+"</span></button>",fu=()=>'<div class="badge-zone"><span id="area-name">村心广场</span><span id="seal-name">石井村</span></div>',uu=()=>`
 <div id="hud" class="hud">
  ${fu()}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${js("heal","heal","饮药 · T","top")}
    ${js("pack","pack","行囊 · B","west")}
    ${js("map","map","舆图 · M","east")}
    ${js("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${js("spell","spell","流泉诀 · Z","top")}
    ${js("heavy","heavy","重击 · K","west")}
    ${js("guard","guard","卸势或防御 · Q","east")}
    ${js("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${Ht("flame")+Ht("spring")+Ht("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${so("art","art","剑技 · F","round skill")}
    ${so("draw","sword","收剑或拔剑 · V","round")}
    ${so("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${so("jump","jump","跳跃 · 空格","round aux-jump")}
     ${so("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${W1("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${Ht("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${so("pause","menu","暂歇 · Esc")} ${so("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${Ht("circle")}<span>已存档</span></div>
 </div>`,mu=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class bu{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,de("#app").insertAdjacentHTML("beforeend",uu()),this.root=de("#hud");const a=s.all.length;de("#enemy-ui").innerHTML=mu().repeat(a),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const r of this.keyStates)t.bindButton(r,r.dataset.key);t.joystick(de("#walkpad"),de("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=r=>this.tip(r),i.onImpact=r=>this.impact(r)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;lastPlace="";lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;siteName="村心广场";touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.lastPlace=this.lastGoal="",de("#impact-ui").replaceChildren(),de("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,de("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle,o=this.vista||(s.zone==="under"?"地下暗河":mo(s.p.x,s.p.z).name);if(this.lastPlace!==o){this.lastPlace=this.siteName=o;const i=de("#area-name");i.textContent=o;const a=de(".badge-zone");a.style.setProperty("--chars",String(o.length)),a.classList.remove("move-in"),a.offsetWidth,a.classList.add("move-in"),de("#seal-name").textContent=s.zone==="under"?"井下":"石井村"}if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const i=ls(e),a=e.pin?"前往标记处":i.goal,r=de(".quest-tag");Yt(r,(this.prefs.tracking||this.guideTime>0)&&!!a&&!s.pending?.elite),a!==this.lastGoal&&(this.lastGoal=a,de("#quest-goal").textContent=a);const c=yn(e);q0(de("small",r),c&&this.guideTime>0?Math.round(Ae(s.p,c))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=H(t.hp,re(this.lastHP,t.hp,3.2,e)),to("life",t.hp/Rt(t)),to("old-life",this.lastHP/Rt(t)),to("mana",t.mp/h0(t)),to("energy",s.energy/fs(t)),to("armor",s.armor/Ii(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/Rt(t)<.29),this.root.classList.toggle("empty",!$r(t)),Yt(de("#player-poise"),s.armor>0),Yt(de("#breath"),s.energy<fs(t)-.1||o);const i=t.charge>=99.9,a=de("#ultimate");a.classList.toggle("full",i),Yt(a,o||i),a.style.setProperty("--stock",t.charge*3.6+"deg");const r=de("#stats");q0(r,o?Math.ceil(t.hp)+" / "+Rt(t):""),q0(de("#doses"),""+$r(t));const c=(p,f)=>{const u=de(p);u.classList.toggle("cooling",f>.08),u.setAttribute("data-time",f>0?f.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const p=this.keyStates.find(f=>f.dataset.key===d[l]);p&&(p.getAnimations().filter(f=>f.id==="ink-impact").forEach(f=>f.cancel()),p.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",D(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),de("[data-key=guard]").classList.toggle("blocking",s.guard),de("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),de(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return W(o.x)>1+s||W(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){Yt(i,!1);continue}o.elite&&o.aggro&&(t=o);const a=o.pos.clone();a.y+=o.elite?2.37:2.16,Yt(i,this.anchor(i,a)),i.classList.toggle("locked",e.lock===o);const r=o.timeToHit,c=Number.isFinite(r);if(i.classList.toggle("red",c),c){const l=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",r<l),i.style.setProperty("--tell",String(D(r/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),q0(de("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),de("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),de("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),Yt(de("b",i),!o.elite||!o.aggro),Yt(de("em",i),!o.elite||!o.aggro)}Yt(de("#boss-hp"),!!t),t&&(q0(de("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),to("boss-v",t.hp/t.maxHp),to("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,Yt(de("#saving"),this.saveTime>0);const t=de("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",q0(de("b",t),s.text),q0(de("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(D(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,Yt(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(D((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*w(J(1,o.t*5.1)*P))+")"}}prompt(e){const t=de("#interact"),s=e?.label||"";Yt(t,!!s),s&&q0(de("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(q0(de("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=de("#route-arrow"),o=yn(e),i=!!o&&Ae(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(Yt(s,i),!i||!o)return;const a=o.x,r=o.z,c=t.c.support(a,r)+2.23,l=We(Ge(a-t.p.x,t.p.z-r)-t.cam.heading),h=y(a,c,r).project(this.r.cam),d=h.z>1||W(h.x)>.85||W(h.y)>.77;s.classList.toggle("clipped",d);const p=h.z>1?Math.sign(l)*.84:D(h.x,-.84,.84),f=h.z>1?.16:D(h.y,-.55,.74);s.style.left=50+p*50+"%",s.style.top=50-f*50+"%",de("b",s).style.transform=d?"rotate("+l+"rad)":"",q0(de("span",s),Math.round(Ae(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(Yt(this.root,i),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let a="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const r=this.prefs.sprint==="hybrid",c=r?"轻按 Shift":"L",l=r?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",h=this.i.gamepad;this.battle.lock&&this.uxTime<119?a=h?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?a=h?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+c+"  闪避":this.uxTime<11?a=h?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+l+"　·　E  互动":this.uxTime<18&&(a=h?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}a!==this.lastHelp&&(q0(de("#hint"),a),this.lastHelp=a)}}const pt=(n,...e)=>({who:n,lines:e,options:[]}),m0="林铁匠",b0="林洛",Ra="姜婆婆",Fo="阿芷",xr="顾山",Ca="白衣客";function gu(n,e){if(n==="father"){if(e.chapter===0){const s=pt(n,[m0,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[b0,"这是……我爹的字？","surprise"],[m0,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[m0,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[b0,"我去找他们。","resolve"],[m0,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[m0,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=pt(n,[m0,"已经平息了"+["零","一","两","三"][gn(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=pt(n,[b0,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[m0,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[m0,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[b0,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[m0,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=pt(n,[m0,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(n==="aunt"){if(xe(e,"salve"))return pt(n,[Ra,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=pt(n,[Ra,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=pt(n,[Ra,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[Ra,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(n==="seller"){if(xe(e,"letterDone"))return pt(n,[Fo,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(xe(e,"answer")){const s=pt(n,[Fo,"他回信了？这人，连字也不肯多写两个。","surprise"],[Fo,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=xe(e,"letter")?pt(n,[Fo,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):pt(n,[Fo,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[Fo,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[xe(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(n==="hunter"){if(xe(e,"letter")&&!xe(e,"answer")){const t=pt(n,[xr,"花都压扁了，倒还很香。她是不是又催我回去？"],[b0,"只说这几天村里不太平，叫你当心。"],[xr,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return pt(n,[xr,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(n==="guide"){if(e.chapter===4){const t=pt(n,[Ca,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[b0,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[Ca,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[Ca,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[b0,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return pt(n,[Ca,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return n==="memory"?pt(n,[b0,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[b0,"您说炉子响一声，就离天亮近一点。","grief"],[b0,"爹，我回来了。","grief"]):n==="record"?pt(n,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):n==="gate"?pt(n,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):n==="ashes"?pt("ashes",[b0,"爹！","urgent"],[m0,"别回头。剑……握稳了。","urgent"],[m0,"炉边的饭，记得趁热吃。","grief"]):pt(n,[b0,"山外起风了。"])}const vu=`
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
}`,yu=`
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
}`,xu=qt+`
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
}`;function wu(n){const e=new bs(1,1,168,10),t={value:0},s={value:0},o={value:y()},i=h=>{const d=new os;for(let p=0;p<3;p++){const f=new Wt(e,new qe({side:lt,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:t,uSkill:s,uEnd:o,uBand:{value:p}},vertexShader:h?yu:vu,fragmentShader:xu}));f.frustumCulled=!1,f.renderOrder=14,d.add(f)}return d.visible=!1,n.r.effects.add(d),d},a=i(!1),r=i(!0);let c=!1;const l=y();return()=>{const h=n.actor,d=h.phase,p=h.mood,f=p==="burst"||p==="wheel";if(a.visible=f&&d>.238&&d<.948,r.visible=p==="spell"&&d>.167&&d<.608,a.visible&&(a.position.copy(h.pos),a.position.y+=1.037,a.rotation.y=-h.yaw,t.value=D((d-.238)/.71),s.value=p==="burst"?1:0),!r.visible){c=!1;return}const u=n.battle.current?.lock;c||(l.copy(h.socket("handL")),c=!0,o.value.set(12.81*w(h.yaw),.231,-12.81*T(h.yaw))),r.position.copy(l),u&&(o.value.subVectors(u.pos,l),o.value.y+=1.173),t.value=D((d-.167)/.441),s.value=2}}const G0=()=>new Xe,Ci={transparent:!0,depthTest:!0,depthWrite:!1,blending:A2,side:lt,forceSinglePass:!0};function ku(n,e){const t=new bs(1,1,90,8),s=new qe({...Ci,uniforms:e,vertexShader:`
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
    }`}),o=new zo(t,s,5);return o.frustumCulled=!1,n.add(o),o}function zu(n,e){const t=new bs(1,1,72,4),s=new qe({...Ci,uniforms:e,vertexShader:`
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
   }`}),o=new zo(t,s,33);return o.visible=!1,o.frustumCulled=!1,n.add(o),o}function l2(n,e=!1){const s=e?12:14,o=121*s*2,i=new w0,a=new P0(new Float32Array(3*o),3),r=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),p=new Float64Array(s);for(let A=0;A<121;A++){const G=A/120;h[A]=.56+.74*S(.025,.4,G),d[A]=S(.02,.094,G)}for(let A=0;A<s;A++)for(let G=0;G<121;G++){const O=Math.sin(G/120*6.1+A);l[A*121+G]=.24+.53*O*O;const Q=(A*121+G)*2;r.push(-1,G/120,A,1,G/120,A),G>0&&c.push(Q-2,Q-1,Q,Q,Q-1,Q+1)}i.setAttribute("position",a),i.setAttribute("strip",new N0(r,3)),i.setIndex(c);const f={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new Xe(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=ku(n,f),g=zu(n,f),m=new Wt(i,new qe({...Ci,uniforms:f,...e?{defines:{CELADON:1},blending:F2,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));m.frustumCulled=!1,n.add(m);const b=new Wt(new bs(1,1),new qe({...Ci,uniforms:f,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));b.frustumCulled=!1,n.add(b);const v=new w0,x=e?23:64,k=new P0(new Float32Array(x*3),3),z=new P0(new Float32Array(x),1);v.setAttribute("position",k),v.setAttribute("size",z);const j=new P2(v,new qe({...Ci,uniforms:f,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));j.frustumCulled=!1,n.add(j);const M=[],q=G0(),F=G0(),R=G0(),L=G0(),E=G0(),V=G0(),B=G0(),K=G0(),_=G0(),Y=Array.from({length:x},(A,G)=>[G*.61803%1,Math.sin(G*124.25),Math.sin(G*85.2+.7),Math.sin(G*87.48)]),se=Array.from({length:121},G0);return function(A,G,O,Q=0,ee=0,$=0,I=0,ce=!1,Z){const te=I>.002,be=(1-S(.022,.386,Q))*I,fe=S(.023,.727,Q);if(f.form.value=$,g.visible=te&&f.form.value>.007&&f.form.value<.993,g.visible&&(g.position.copy(G.position),g.quaternion.copy(G.quaternion)),u.visible=te&&be>.015,m.visible=te&&Q>.008,j.visible=te&&Q>.32,b.visible=!1,u.visible&&(u.position.copy(G.position),f.still.value=be),f.clock.value=A,f.speed.value=.55*ee+.45*Q,!te){M.length=0;return}if(e||f.tint.value.set(ce?1.35:.036,ce?.58:.759,ce?.08:1.482),!m.visible){M.length=0;return}const ge=G.quaternion;q.set(1,0,0).applyQuaternion(ge),F.set(0,1,0).applyQuaternion(ge),R.set(0,0,1).applyQuaternion(ge),Z?L.copy(Z):L.copy(G.position).addScaledVector(R,.827-.097*fe).addScaledVector(F,-.017+.036*fe);const le=O.position.distanceTo(G.position),ke=Z?0:S(13,54,le),Me=(.53*Q+.14*ee+.191*fe+.247)*I;for(f.strength.value=Me,f.amp.value=e?.861:1,fe>.58&&ke>.02&&Me>.005&&(b.visible=!0,b.position.copy(G.position).addScaledVector(F,.04).addScaledVector(R,.13),b.scale.setScalar((1.4+Math.min(8,le*.097))*ke),b.quaternion.copy(O.quaternion)),M.length&&M[0].p.distanceToSquared(L)>49&&(M.length=0),!M.length||M[0].t<A-1e-5?M.unshift({t:A,p:L.clone()}):M[0].p.copy(L);M.length>2&&M[M.length-2].t<A-.725;)M.pop();let ve=0;for(let he=2;he<s;he++)p[he]=he*2.39996-A*(1.9+he*.088);for(let he=0;he<121;he++){const pe=he/120,Ee=pe*(.372+.628*pe),Re=A-Ee*(Z?.195:.215+.148*fe+.216*ee);for(;ve+2<M.length&&M[ve+1].t>Re;)ve++;const ze=M[ve],we=M[ve+1]||ze,Fe=Z?.23:1;se[he].lerpVectors(ze.p,we.p,D((ze.t-Re)/Math.max(ze.t-we.t,.001))).addScaledVector(R,Z?pe*.164:pe*(1.96+1.35*fe)),se[he].addScaledVector(q,Fe*.088*pe*Math.sin(A*4.41-9*pe)),se[he].y+=Fe*.124*pe*Math.sin(A*4.7-11*pe)}for(let he=0;he<121;he++){const pe=he/120;_.subVectors(se[Math.min(120,he+1)],se[Math.max(0,he-1)]).normalize(),V.subVectors(O.position,se[he]),K.crossVectors(_,V).normalize(),he===0&&K.lengthSq()<.3&&K.copy(q),he!==0&&K.dot(B)<0&&K.negate(),B.copy(K);const Ee=f.speed.value*S(0,.051,pe),Re=(Z?.264:1)*(.065+.081*fe+.063*Q+.035*ee)*(1+pe*.96+ke*1.43)*(1+.109*Ee*Math.sin(52*pe-10*A));for(let ze=0;ze<s;ze++){const we=ze*121+he,Fe=we*2;if(E.copy(se[he]),ze>=2){const me=p[ze]+pe*(6.88+ze*.913)+Math.sin(pe*12-A*4+ze)*.34,ye=.73*Math.sin(21*pe-A*6+ze*1.321)+.26*Math.sin(15*pe-A*3.1+ze*7),Qe=Re*(.64+.118*ze)*l[we]*(h[he]+Ee*d[he]*(.71+.49*ye)),mt=me+Ee*(1.54*ye+.053*ze+3.76*pe);E.addScaledVector(q,Qe*Math.sin(mt)).addScaledVector(F,Qe*Math.cos(mt))}const Ce=ze===0?Re*2.29:ze===1?Re*(.508-.187*Ee):ze<4?Re*(.612-.19*Ee):(ze>9?Re*(.067+.114*Ee):(.008+.0135*Q+.014*Ee)*(Z?.32:1))*(1-pe*.61);a.setXYZ(Fe,E.x-Ce*K.x,E.y-Ce*K.y,E.z-Ce*K.z),a.setXYZ(Fe+1,E.x+Ce*K.x,E.y+Ce*K.y,E.z+Ce*K.z)}}if(j.visible)for(let he=0;he<x;he++){const[pe,Ee,Re,ze]=Y[he],we=(pe+A*(.7+Q*.39+ze*.21))%1,Fe=we*120,Ce=Fe|0;E.lerpVectors(se[Ce],se[Ce+1],Fe-Ce);const me=(Z?.23:1)*(.44+.58*Q+.46*ee)*(.15+we*1.85);E.addScaledVector(q,Ee*me).addScaledVector(F,Re*me+(Z?.096:.33)*we),k.setXYZ(he,E.x,E.y,E.z),z.setX(he,(Z?.49:1)*(.108+.078*ze+.136*Q)*Math.sin(we*Math.PI)*(.76+.48*Math.sin(he+A*11)))}a.needsUpdate=k.needsUpdate=z.needsUpdate=!0}}function Su(){const n=[],e=[];for(let s=0;s<=9;s++){const o=s/9;for(let i=-3;i<=3;i++){const a=i/3,r=a*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*a**4-.128*o**12*(1-Math.abs(a))**3-.035*a*o**6;n.push(c,.179*a*a*(.38+.62*o)+.059*Math.sin(o*5.92+a)-.092*Math.sin(o*3.14),r);const l=n.length/3-1;s&&i>-3&&e.push(l-8,l-1,l,l-8,l,l-7)}}const t=new w0;return t.setAttribute("position",new N0(n,3)),t.setAttribute("rib",new N0(new Float32Array(n.length),3)),t.setIndex(e),t.computeVertexNormals(),t}function Mu(){const n=[],e=[],t=[];function s(c,l,h,d,p,f=1){n.push(c,l,h),t.push(d,p,f)}const o=-.051;function i(c){const l=(c+.5)*.735,h=[.127,.122,.098,.074][Se(W(c+.5))];return[T(l)*h,w(l)*h]}for(let c=-3;c<=3;c++){const l=c*.735,h=W(c),d=[.594,.51,.371,.216][h]*(1-.007*c),p=[.102,.095,.074,.043][h],f=T(l),u=w(l),g=.016+.035*T(4.312*c),m=n.length/3;s(o,.013,0,0,0);for(let v=0;v<4;v++){const x=[0,.409,.602,.824][v]+(h===3?.142:h===2?.061:0)*(4-v)/3;for(let z=-1;z<=1;z++){let j,M,q;if(v===0&&z){const R=i(c+(z===-1?-1:0));j=R[0],M=R[1],q=(j*f+M*u)/d}else{q=v===0?[.203,.216,.242,.323][h]:x;const R=[0,1,.714,.393][v],L=p*R*z*(1+.081*w(2*v-4*c))+.028*q*q*w(c-1.89);j=f*d*q-u*L,M=u*d*q+f*L}const F=.014+.063*M*M+g*q*q+.013*w(7.41*q-c*.98)*q+.024*z*z*w(P*q);s(j+o,v===0&&z?.025:F,M,q,z)}const k=m+1+v*3;for(let z=k;z<k+2;z++)v?e.push(z-3,z,z+1,z-3,z+1,z-2):e.push(m,z,z+1)}const b=.028*w(c-1.89);s(f*d+o-u*b,.038+g,u*d+f*b,1,0),e.push(m+10,m+13,m+11,m+11,m+13,m+12)}const a=n.length/3;for(let c=0;c<=6;c++){const l=c/6,h=o+.022-.462*l,d=.056*l*l-.021*w(l*P);for(let p=-1;p<=1;p++)s(h,.013+.027*w(l*P)+.014*l+.007*(1-p*p),d+p*(.012-.005*l),l,p,-1);if(c)for(let p=a+3*c;p<a+3*c+2;p++)e.push(p-3,p+1,p,p-3,p-2,p+1)}const r=new w0;return r.setAttribute("position",new N0(n,3)),r.setAttribute("rib",new N0(t,3)),r.setIndex(e),r.computeVertexNormals(),r}function Zc(n){const e=n?Mu():Su(),t=Array.from(e.index.array),s=t.length;let o=s;for(const i of[!1,!0]){if(n){for(let a=0;a<98;a+=14){const r=i?[1,4,13,6,3]:[1,4,7,13,9,6,3];for(let c=1;c<r.length;c++)t.push(a,a+r[c-1],a+r[c])}i||t.push(98,100,107,100,109,107,107,109,116,109,118,116)}else{const a=i?[0,3,6,9]:[0,2,4,6,8,9],r=i?[0,3,6]:[0,2,3,4,6];for(let c=1;c<a.length;c++)for(let l=1;l<r.length;l++){const h=a[c-1]*7,d=a[c]*7,p=r[l-1],f=r[l];t.push(h+p,d+p,d+f,h+p,d+f,h+f)}}i||(o=t.length)}return e.setIndex(t),{shape:e,ranges:[[0,s],[s,o-s],[o,t.length-o]]}}const ju=`
attribute vec4 atSize,spin,ink;
attribute vec3 rib;
varying vec3 vRib;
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
   vDrop=vec2(position.x+.5,position.z);vRib=rib;
   lift=spin.w;
   vWorld=atSize.xyz+p*atSize.w;
   vNorm=n;vTint=ink.rgb;
   gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,qu=qt+gs+`
varying vec3 vRib;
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
  if(abs(vRib.z)<.5){
     float detail=1.-smoothstep(.005,.061,fwidth(vDrop.x));
     float flow=vDrop.y/(.384+1.42*anatomy);
     float along=flow*(1.+.041*sin(anatomy*12.+flow*29.))+.029*sin(anatomy*3.);
     float filaments=pow(.5+.5*cos(92.*along),5.)+.47*pow(.5+.5*sin(261.*along),3.);
     float milk=smoothstep(.38,.96,anatomy+abs(vDrop.y));
     tint+=detail*(.079*filaments*(1.-milk*.9)+.041*noise2(vDrop*129.));
     tint+=vec3(.126,.141,.114)*milk;
     tint*=mix(vec3(.91,.47,.69),vec3(1.),smoothstep(.0,.48,anatomy));
  }
  if(vRib.z>.5){
     float along=vRib.x,across=abs(vRib.y);
     float detail=1.-smoothstep(.039,.246,fwidth(along));
     float fine=1.-smoothstep(.008,.062,fwidth(along));
     float midrib=1.-smoothstep(.0,.046+.021*(1.-along),across);
     float phase=along*15.87+.16*sin(22.*along+vRib.y)-across*(1.527-.68*along);
     float tooth=fract(phase);
     if(across>1.-.137*tooth*detail*smoothstep(.254,.411,along))discard;
     float fork=(1.-smoothstep(.006,.089,abs(tooth-.5)))*fine*smoothstep(.14,.39,along);
     float rim=smoothstep(.693,.96,across)*detail;
     float freckles=noise2(vDrop*117.);
     float gold=noise2(vDrop*21.+.58*freckles)*.72+noise2(vDrop*8.9);
     float scorch=.366*along+.433*across+.318*gold;
     tint=vTint*mix(vec3(.768,.307,.234),vec3(1.,1.21,.619),smoothstep(.072,.71,along));
     tint*=.88+(.24*(freckles-.47)+.31*(gold-.813)-.16*rim-.153*fork)*detail;
     tint=mix(tint,vec3(.626,.028,.002),smoothstep(.82,1.28,scorch)*.57);
     vein=smoothstep(.0,.17,along)*(.49*midrib+fork*.088)*detail;
     vein+=(1.-smoothstep(.0,.64,along))*(.227+.682*midrib)*detail;
     tint+=vec3(.46,.156,.023)*vein;
     tint+=vec3(.18,.085,.014)*smoothstep(.813,1.36,gold)*along*detail;
  }
  if(vRib.z<-.5){
     tint=vec3(.368,.054,.012)*(.72+.43*vRib.x+.34*(1.-abs(vRib.y)));
     vein=.19*(1.-abs(vRib.y));
  }
  tint*=1.-.27*uSurface.x;
  tint=mix(tint,vec3(.69,.79,.89),uSurface.y*(1.-lift)*.817);
  vec3 light=shadeSurface(vWorld,n,n,tint,.032,.86,.69);
  light+=uDirect*(.029*vein+flash*.028+tint*(.08*glow+.052*(1.-v)));
  gl_FragColor=vec4(haze(light,vWorld),1.);
}
`;function oo(n,e){const t=n*n+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-H(0,Se((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:ch(n,e)+.009}const Tu=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],Fu=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function Au(n){const e=ne(6732),t=[],s=[],{r:o}=n,i=new Set,a=new qe({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:ju,fragmentShader:qu,side:lt,vertexColors:!1}),r=[Zc(!1),Zc(!0)],c=A=>{const{x:G,z:O}=A,Q=oo(G,O),ee=Ze(G,O);A.liquid=ee>Q,A.fall=A.liquid?ee:Q+.003+.008*A.seed,A.liquid?A.pitch=A.roll=0:(A.pitch=Math.atan2(oo(G+.047,O)-oo(G-.047,O),.094),A.roll=Math.atan2(oo(G,O-.047)-oo(G,O+.047),.094)),A.y=A.fall,A.dy=A.dx=A.dz=0,A.air=!1,A.vortex=0,A.spin=0,A.rest=0,A.age=0},l=(A,G)=>{A.x=A.homeX,A.z=A.homeZ,A.air=!0,A.age=A.rest=0,A.y=G+.9+3.1*e(),A.dx=.13+e()*.5,A.dz=e()*.46-.31,A.dy=-.43-e()*.613,A.pitch=e()*P,A.roll=e()*P,A.spin=e()*4+2.8,A.vortex=0};function h(A,G,O,Q,ee,$=!1,I=!1){const ce=[],Z=ue(A,G),{shape:te,ranges:be}=r[$?1:0],fe=new $o;fe.setIndex(te.index);for(const pe of["position","normal","rib"])fe.setAttribute(pe,te.getAttribute(pe));const ge=new L2(new Float32Array(O*8),8);ge.setUsage(I0),fe.setAttribute("atSize",new Q1(ge,4,0)),fe.setAttribute("spin",new Q1(ge,4,4));const le=new us(new Float32Array(O*4),4);fe.setAttribute("ink",le);const ke=new Wt(fe,a);ke.name=$?"红枫 · 落叶":"桃花 · 落英",ke.renderOrder=3,ke.frustumCulled=!1,ke.visible=!1,o.effects.add(ke);const Me=$?Tu:Fu,ve=new f0,he=Z+ee;for(let pe=0;pe<O;pe++){const Ee=e()*U,Re=!I&&pe%12===1,ze=(Re?.31+e()*.37:.073+e()**.83)*Q,we=A+ze*T(Ee)+($?-.81:0),Fe=G+ze*w(Ee);if(we**2+Fe**2<1.55**2||$&&(we>10||Fe<-6.3)||!Re&&y0(we,Fe)>1.37)continue;const Ce=e(),me={x:we,z:Fe,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*U,roll:0,pitch:0,size:($?.076:.041)*(1+Ce),seed:Ce,homeX:we,homeZ:Fe,age:0,rest:0,sky:Re,air:!1};c(me),Re&&(l(me,he),me.y=C(me.fall,me.y,e())),ve.set(Me[Se(e()*Me.length)]).multiplyScalar((.74+e()*.54)*($?.871:1.19)),le.setXYZW(ce.length,ve.r,ve.g,ve.b,e()),ce.push(me)}if(!I){const pe=ce[0];pe.sky=!0,pe.air=!1,pe.rest=20,pe.size=$?.103:.057,i.add(pe),$&&le.setXYZ(0,1.11,.115,.021)}fe.instanceCount=ce.length,t.push({x:A,y:he,z:G,reach:Q,ranges:be,leaves:ce,mesh:ke,data:ge,catchment:I?0:Q*.832})}h(Xo.x,Xo.z,1640,7.93,3.38,!0),h(Eo.x,Eo.z,2140,10.72,3.21);for(const[A,G,O]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])h(A,G,Math.round(52*O),O,O*.4);for(const[A,G]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])h(A,G,324,7.4,0,!1,!0);const d=y(),p=y(),f=y(),u=y(),g=y(),m=new He;let b,v=0,x=0,k=0,z=0;function j(){const A=n.actor,G=A.pos;let O=-1,Q=1;for(let te=0;te<t.length;te++){const{x:be,z:fe,catchment:ge}=t[te];if(!ge)continue;const le=oe(be-G.x,fe-G.z)/ge;le<Q&&(Q=le,O=te)}if(O<0)return;const{leaves:ee,y:$}=t[O];p.set(-.221,1.325,-.516).applyQuaternion(A.model.quaternion).add(G);const I=f.set(-.664,2.892,-.768).applyQuaternion(A.model.quaternion).add(G);let ce=1.15,Z;for(let te=1;te<ee.length*.48;te++){const be=ee[te];if(!be.sky||!be.air||be.vortex>.1||be.y-G.y<2.27||be.size>(O===0?.111:.064))continue;const fe=oe(I.x-be.x,(I.y-be.y)*.86,I.z-be.z);fe<ce&&(ce=fe,Z=be)}return Z||(Z=ee[0],l(Z,$),Z.x=I.x,Z.y=I.y,Z.z=I.z),b=Z,d.set(b.x,b.y,b.z),u.set(b.dx,b.dy,b.dz).clampLength(0,1.53),v=b.theta,x=We(b.pitch),k=We(b.roll),z=b.age,O===0?"maple":"peach"}function M(A){const G=b;if(!G)return;const O=n.actor,Q=O.movement.repose.palm,ee=Q.time;if(Q.active&&["photo","menu","options","album","help","confirm"].includes(n.mode))return;if(!Q.active||ee>=Uh||n.zone!=="surface"||n.mode!=="play"){if(z>=Co){const ge=G.sign;G.dx+=.427+.18*ge,G.dy=H(.29,G.dy*.42+.71),G.dz-=.22,G.vortex=.185,G.spin=3.94}b=void 0;return}const $=D(ee/Co),I=w(P*$)**2,ce=$*$*(3-2*$),Z=Co*$*(1-$)**2,te=S(.72,1,$),be=mf(O,Q.kind==="peach");f.copy(p).lerp(be,te),f.lerp(d,1-ce).addScaledVector(u,Z),f.x+=I*(.127+.203*w(8.63*$+G.seed)),f.z+=I*(.12*T(10.22*$+G.seed)-.068),f.y+=.923*$*$*(1-$)+I*.082*w(12*$),ee>Co&&(f.y+=.008*w(P*D((ee-Co)/.135))),g.set(1,0,0).applyQuaternion(O.b.handL.getWorldQuaternion(m));const fe=S(.32,1,$);G.pitch=C(x+.573*I*w(9.43*$),-Math.asin(D(g.x,-1,1)),fe),G.roll=C(k-.49*I*T(12.51*$),Math.atan2(g.z,g.y),fe),G.theta=v+G.sign*($*(2-$)*2.63+I*.238),A>0&&(G.dx=D((f.x-G.x)/A,-1.7,1.7),G.dy=D((f.y-G.y)/A,-2.2,1.4),G.dz=D((f.z-G.z)/A,-1.7,1.7)),G.x=f.x,G.y=f.y,G.z=f.z,G.age+=A,z=ee}const q=y(),F=y(),R=y(),L=y();let E=-1,V=0,B=0;function K({name:A,at:G,power:O,actor:Q}){if(n.zone!=="surface")return;const ee=Q||n.actor,$=A==="step"||A==="jump"||A==="land"||A==="splash",I=A==="dodge",ce=A==="swing"||A==="strong"||A==="skill"||A==="burst"||A==="spell"||A==="parry";if(!$&&!I&&!ce)return;const Z=$?A==="step"?.49:.96:I?1.67:A==="swing"?1.92:A==="strong"?2.48:3.98,te=$?A==="step"?.81*O:1.14:I?2.1:A==="swing"?1.55:A==="strong"?2.23:2.91,be=ee.mood==="reverse"||ee.mood==="finish"?-1:1;s.push({x:G.x,y:G.y,z:G.z,vx:w(ee.yaw),vz:-T(ee.yaw),radius:Z,power:te,side:be*(ce?1.72:I?1.37:.24)})}function _(A,G,O,Q,ee){Q<=.058||(A.air=!0,A.vortex=H(A.vortex,.84*Q),A.dx+=G*Q,A.dz+=O*Q,A.dy=J(4.82,H(A.dy,.35)+Q*(1.32+A.seed*.94)),A.spin=J(21,A.spin+Q*(6.75+A.seed*5.9)),A.sign=ee<0?-1:1,A.age=0)}function Y(A,G,O,Q,ee){const $=A.seed;A.age+=O;const I=A.theta;if(A.vortex>.006){const ke=A.vortex*O*(4.33+$*7.91),Me=w(A.age*12+$*U);A.dx+=ke*(T(I)*.37-A.sign*w(I)*Me),A.dz+=ke*(w(I)*.37+A.sign*T(I)*Me),A.dy+=ke*(.46+Me*.53),A.vortex*=Math.exp(-5.67*O)}const ce=w(G*1.46+A.z*.25+A.x*.57)+.37*T(G*3.1+A.z*.73-.23*A.x),Z=T(G*5.21+$*U+A.pitch*.32),te=O*(1.91+1.33*$),be=.33+1.12*ee+.34*ce;A.dx+=te*(be+.45*Z-A.dx),A.dz+=te*(.24*ce-.17+.73*w(G*3.9+A.x*1.5)-A.dz);const fe=A.dy>0?4.36+.97*$:3.47+2.41*$;if(A.dy-=O*(fe+A.dy*(A.dy>0?.76:4.81+1.79*Z)),A.theta+=O*A.spin*A.sign,A.spin+=O*(2.07+2.17*$-A.spin)*1.78,A.pitch+=O*(1.99+Z*1.166+$*1.06+A.vortex)*A.sign,A.roll+=O*(1.24+ce+w(A.age*6.19)),A.x+=A.dx*O,A.y+=A.dy*O,A.z+=A.dz*O,A.y>A.fall+.28&&A.age<.54)return;const ge=oo(A.x,A.z),le=Ze(A.x,A.z);A.fall=H(ge,le),A.y<=A.fall+.009&&A.dy<=0?((A.y<A.fall-.28||oe(A.x-A.homeX,A.z-A.homeZ)>13)&&(A.x=A.homeX,A.z=A.homeZ),c(A)):A.age>14&&(A.x=A.homeX,A.z=A.homeZ,c(A))}function se(A){const G=n.actor,O=G.pos,Q=n.r.cam.position,ee=n.time,$=o.air.active,I=n.zone==="surface",ce=A<=1e-4||E<0,Z=ce?0:A;E=ee;const te=G.tip(-1.18,F),be=G.mood,fe=G.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(be),ge=!ce&&fe?J(22,q.distanceTo(te)/A):0;!ce&&R.distanceToSquared(O)<1.21?L.subVectors(O,R).multiplyScalar(1/A):L.setScalar(0);const le=J(16,L.length()),ke=L.x/(le||1),Me=L.z/(le||1),ve=be==="dodge"||be==="lunge"?1.53:.74,he=D(1-$.wet*.46-$.frost*.81);Z&&b&&M(Z);const pe=G.mat.uniforms.uLeaf.value;b?pe.set(b.x,b.y,b.z,b.size):pe.w=0,V=B=0;const Ee=.5*o.sceneTarget.height*o.cam.projectionMatrix.elements[5];for(const Re of t){const{mesh:ze,leaves:we,x:Fe,z:Ce,y:me,data:ye}=Re,Qe=oe(Fe-Q.x,Ce-Q.z);if(ze.visible=I&&Qe<44&&W(me-Q.y)<32,!ze.visible)continue;const mt=o.quality===0?.51:o.quality===1?.81:1,$0=H(.1,Qe-Re.reach*.92),Be=Ee*.094/$0,[ys,Ns]=Re.ranges[Be>13?0:Be>5?1:2];ze.geometry.setDrawRange(ys,Ns);const bt=ze.geometry.instanceCount=Se(we.length*mt*S(44,23,Qe)),e0=ye.array;for(let So=0;So<bt;So++){const ae=we[So],Qs=ae.x-O.x,xs=ae.z-O.z,Mo=Qs*Qs+xs*xs,Rn=ae.y-O.y;if(Z&&ae!==b&&(ae.air||ae.rest<12||!i.has(ae))){for(const ht of s){const gt=ae.x-ht.x,vt=ae.z-ht.z,K0=gt*gt+vt*vt;if(K0>=ht.radius**2||W(ae.y-ht.y)>(ht.radius<1?.46:1.74))continue;const _0=Math.sqrt(K0)+.043,ea=ht.power*S(1,.04,_0/ht.radius)*(.48+ae.seed*.72),t0=ht.side*D(1-_0/ht.radius,.42,1);_(ae,(gt-vt*t0)/_0+ht.vx*.69,(vt+gt*t0)/_0+ht.vz*.69,ea*he,t0)}if(Mo<9&&W(Rn)<2.31){if(ge>3.42){const ht=on(ae.x,ae.z,q.x,q.z,te.x,te.z),gt=ae.x-C(q.x,te.x,ht),vt=ae.z-C(q.z,te.z,ht),K0=oe(gt,vt,(ae.y-C(q.y,te.y,ht))*.623);if(K0<1.63){const _0=S(1.63,.03,K0)*ge*Z*2.21*he;_(ae,gt*.41+(te.x-q.x)*3.4,vt*.41+(te.z-q.z)*3.4,_0,be==="reverse"?-1:1)}}if(le>.91&&W(Rn)<ve&&Mo<ve*ve){const gt=Me*Qs-ke*xs<0?-1:1,vt=Z*S(ve,0,Math.sqrt(Mo))*le*(1.28+ve*.63)*he;_(ae,ke+gt*Me*2.1,Me-gt*ke*2.1,vt,gt)}}if(ae.air)Y(ae,ee,Z,me,$.wind);else if(ae.liquid){ae.rest+=Z;const ht=ae.x,gt=ae.z;ae.x+=Z*(.083+.143*w(ee+ae.seed*4)),ae.z+=Z*(.214+.49*ae.seed);const vt=Ze(ae.x,ae.z);vt<oo(ae.x,ae.z)||W(vt-ae.fall)>.6?(ae.x=ht,ae.z=gt,c(ae),ae.liquid=!1):(ae.fall=vt,ae.y=vt+.032+.02*w(ae.z*2.61+ae.x*1.77-ee*2.37),ae.theta+=Z*.43),ae.rest>19&&(ae.x=ae.homeX,ae.z=ae.homeZ,c(ae))}else ae.sky&&(ae.rest+=Z,ae.rest>2.1+7.3*ae.seed&&!i.has(ae)&&l(ae,me))}ae.air&&B++;const z0=So*8;let Is=ae===b&&!G.model.visible?0:ae.size;ae.sky&&(Is*=ae.air?S(0,.21,ae.age):1-S(1.17+7.3*ae.seed,2.1+7.3*ae.seed,ae.rest)),!ae.air&&$.frost>.35&&(Is*=1-S(.31,.94,$.frost-.39*ae.seed)),e0[z0]=ae.x,e0[z0+1]=ae.y,e0[z0+2]=ae.z,e0[z0+3]=Is,e0[z0+4]=ae.theta,e0[z0+5]=ae.pitch,e0[z0+6]=ae.roll,e0[z0+7]=ae.air?1:0}ye.clearUpdateRanges(),bt>0&&ye.addUpdateRange(0,bt*8),ye.needsUpdate=!0,V+=bt}R.copy(O),q.copy(F),s.length=0}return{update:se,signal:K,invite:j,get carried(){return b},get active(){return V},get aloft(){return B}}}const Pu=`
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
}`,Lu=qt+`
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
}`,h2={blending:D2,blendSrc:C2,blendDst:R2,transparent:!0,depthWrite:!1,side:lt,forceSinglePass:!0},Da=16748068,Ea=8316159,qs=16767626,Jc=16184807,St=ne(29087),Ve=n=>n*(2*St()-1),el=()=>y(Ve(1),St(),Ve(1)),Le=(n,e)=>C(n,e,St()),Ba=new f0,m1=2048;function vi(n){return new us(new Float32Array(m1*n),n).setUsage(I0)}class Ru{constructor(e){this.g=e;const t=new $o;t.setAttribute("position",Je([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",Je([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=m1,this.seeds.array.fill(-50);const s=new qe({...h2,uniforms:e.r.uniforms,vertexShader:Pu,fragmentShader:Lu});this.obj=vs(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=vi(4);flags=vi(4);origins=vi(3);velocity=vi(3);color=vi(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,a=y(),r=0,c=1,l=1,h=0){const d=this.ix;this.ix=(d+1)%m1,Ba.set(s).multiplyScalar(l),this.seeds.setXYZW(d,this.g.time+h,i,o,c),this.flags.setXYZW(d,t,r,St()*U,St()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,a.x,a.y,a.z),this.color.setXYZ(d,Ba.r,Ba.g,Ba.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const Va=73,Cu=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Du=`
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
}`;class Eu{constructor(e,t){this.g=e,this.a=t;const s=[];for(let i=1;i<Va;i++){const a=i*2;s.push(a-2,a-1,a,a-1,a+1,a)}this.geo.setIndex(s),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const o=new qe({...h2,uniforms:{uColor:{value:this.color}},vertexShader:Cu,fragmentShader:Du});this.m=vs(this.geo,o,e.r.effects,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}g;a;poses=[];p=new P0(new Float32Array(Va*6),3).setUsage(I0);uv=new P0(new Float32Array(Va*4),2).setUsage(I0);geo=new w0;color=new f0;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",a=t==="lunge"||t==="riposte",r=t==="burst"||t==="wheel",c=i?.381:a?.227:r?.231:.247,l=i?.695:a?.643:r?.84:.624,h=this.a.sword&&(i||a||r||t==="light"||t==="reverse")&&s>c&&s<l,d=o?.203:.135;if(h&&e-this.lastTime>.0061){const p=this.a.tip(-.181),f=this.a.tip(a?-1.247:o?-1.56:-1.144),u=this.poses[0];if(u&&e-u.time<.097&&u.a.distanceToSquared(p)<1.63){const g=u.b.clone().sub(u.a),m=f.clone().sub(p),b=Math.min(13,Math.ceil(g.angleTo(m)/.127)),v=m.length();for(let x=1;x<b;x++){const k=x/b,z=u.a.clone().lerp(p,k),j=g.clone().lerp(m,k).setLength(v).add(z);this.poses.unshift({a:z,b:j,time:C(u.time,e,k)})}}else u&&(this.poses.length=0);this.poses.unshift({time:e,a:p,b:f}),this.lastTime=e,this.color.set(this.a===this.g.actor?o||this.g.s.weapon==="river"?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>Va||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:p,a:f,b:u},g)=>{const m=(e-p)/d;this.p.setXYZ(2*g,f.x,f.y,f.z),this.p.setXYZ(2*g+1,u.x,u.y,u.z),this.uv.setXY(2*g,0,m),this.uv.setXY(2*g+1,1,m)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class Bu{constructor(e){this.g=e,this.waves=wu(e),this.wake=l2(e.r.effects,!0),this.leaves=Au(e),this.showers=bd(e),this.air=new Ru(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new Eu(e,t))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new f0(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=H(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const a=y(Ve(1),Ve(.924)+.423,Ve(1)).normalize().multiplyScalar(s*Le(.28,1.16));this.air.point(e,1,St()>.56?t:qs,Le(.017,.047),Le(.18,.49),a,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}scaleSparks(e,t){const s=t>=.96,o=s?74:31,i=e.clone();for(let a=0;a<o;a++){const r=St()*U,c=Le(.45,s?3.93:2.35)*t,l=Le(.096,s?2.19:1.21)*t,h=Le(.027,.053);i.copy(e),i.x+=h*w(r),i.z+=h*T(r),i.y+=.006;const d=Le(.0029,.0091),p=y(w(r)*c,l,T(r)*c),f=St()>.31?16756024:16739097,u=Le(.11,.461),g=(l+Math.sqrt(l*l+.11772))/9.81,m=g<u&&(!s||Math.abs((h+g*c)*T(r))<.127&&Math.abs((h+g*c)*w(r))<.31);this.air.point(i,1,f,d,m?g:u,p,-9.81,1,3.72),m&&(i.addScaledVector(p,g),i.y=e.y+.002,p.multiplyScalar(.336),p.y+=.078,this.air.point(i,1,Da,d*.78,J(u-g,.137),p,-9.81,.92,2.8,g))}this.air.point(e,0,Da,s?.271:.16,.133,y(),0,.928,2.08),s&&this.glow(e,Da,.657)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,a=this.air,r=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?qs:t==="parry"||t==="perfect"||t==="clash"?Ea:Da;t==="execute"&&(r.y+=1.14),this.sparks(r,l,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(r,l,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&a.point(r,4,Jc,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&o>.32&&Ae(r,this.g.r.cam.position)<19&&this.scaleSparks(r,o),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,h=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(r,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const u of["footL","footR"]){const g=l.actor.socket(u,y(0,-.096,-.047));g.y=r.y,l.r.shelter.mark(g,l.actor.yaw,l.time)}}const d=l.zone==="surface"&&h.frost>.31,p=l.zone==="surface"&&h.wet>.4,f=t==="step"?d?5:2:t==="dodge"?15:7;for(let u=0;u<f;u++){const g=el().multiplyScalar(.62);p&&!d?a.point(r,1,11982577,Le(.008,.019),Le(.1,.27),g,-4.6,.47):a.point(r,2,d?16120575:15257514,Le(.1,.414),Le(.19,.57),g,-.4,t==="step"?d?.31:.14:.32)}}if(t==="splash"){r.y=this.g.world.c.water(r.x,r.z)+.072;const l=c.uWakes.value,h=D(o*.82+this.g.actor.speed*.063,.46,1.63);l[this.waterIndex++%l.length].set(r.x,r.z,c.uTime.value,h),a.point(r,5,11334655,1.14*h,.51,y(),0,.48);for(let d=0;d<Math.ceil(22*h);d++){const p=el().multiplyScalar(Le(.65,2.35)*h);p.y=Math.abs(p.y)*.68+Le(.28,1.3)*h,a.point(r,d%4?1:2,d%3?14086655:14811135,Le(.013,.047)*h*(d%4?1:2.6),Le(.192,.43),p,-9.8,d%4?.84:.41)}}if(t==="warning"&&(a.point(r,0,16723993,1.23,.53,y(),0,.57,1.65),a.point(r,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=y(r.x,r.y+.92,r.z),h=t==="burst",d=h?68:t==="spell"?16:22;for(let p=0;p<d;p++){const f=p*2.399963,u=h?Le(2.8,7.39):Le(.74,3.64),g=y(T(f)*u,Ve(1.7),w(f)*u),m=l.clone().addScaledVector(g,.096);a.point(m,1,St()>.67?16771257:9436654,Le(.008,.021),Le(.213,.59),g,-2.65,.84,2.25,(h?.481:.158)+St()*.17)}this.glow(l,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",h=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?qs:Ea,d=t==="take"?13:l?48:86;for(let p=0;p<d;p++){const f=y(Ve(.67),Le(.36,2.14),Ve(.67)),u=y(Ve(.37),St()*(l?1.35:.48),Ve(.37));a.point(r.clone().add(u),l?1:4,h,l?Le(.007,.025):Le(.032,.24),Le(.49,1.51),f,l?-1.74:-.392,.78,1.72,Le(0,.46))}!l&&t!=="take"&&this.glow(r,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,a=o.cam.position,r=e.zone,c=D(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),r==="surface"&&e.world.cranes.update(t,i);const l=o.quality,h=o.uniforms.uDay.value,d=l>1?1:l===1?.71:.43;if(r!==this.lastZone){this.lastZone=r,s.clear();for(const p of this.ribbons)p.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const b of this.ribbons)b.update(t);const p=e.actor,f=p.phase,g=p.sword&&(p.mood==="lunge"||p.mood==="riposte")?S(.177,.313,f)*S(.722,.456,f):0;this.waves(),this.wake(t,p.model,o.cam,.92,.59,1,g*.751,!1,g>0?p.tip(-1.084,this.edge):void 0);const m=r==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const v of e.markers.entries){if(!v.body.visible||Ae(v.pos,a)>24||v.q.zone!==r)continue;const x=v.q.kind,k=v.pos;if(x==="herb"||x==="ore"||x==="chest"&&!e.s.opened.includes(v.q.id)){if(St()>.881){const z=k.clone().add(y(0,x==="ore"?.42:x==="herb"?.63:.907,0));s.point(z,4,qs,.226,.614,y(0,.09,0),0,.93,2.1)}}else if(x==="seal"||x==="blade"||x==="circle"||x==="eye"){const z=x==="seal",j=x!=="circle"||e.s.circles.includes(v.q.id),M=k.clone().add(y(Ve(.39),.19,Ve(.39))),q=z?16733484:j?Ea:qs;St()>.31&&s.point(M,4,q,.094,1.36,y(Ve(.16),.96,Ve(.16)),-.29,1,2.16),z&&(s.point(M,2,2364716,.71,1.32,y(Ve(.14),1.113,Ve(.14)),0,.72),St()>.51&&s.point(M,0,15877156,1.27,.79,y(0,.31,0),0,.12,1.08))}}const b=y(i.x+Ve(9.41),i.y+St()*6,i.z+Ve(9.31));if(m)s.point(b,4,Ea,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const v=h<.72;s.point(b,v?4:0,v?13168497:qs,v?.115:.054,Le(2.7,5.36),y(.36,Ve(.25),.092),0,v?.81:.51,2.3),v&&s.point(b,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!m){if(this.oven+=c,this.oven>=.023/d&&Ae(a,o.uniforms.uFlame.value)<46){this.oven=0;const v=o.uniforms.uFlame.value.clone().add(y(Ve(.599),-.228,Ve(.122)-.417));s.point(v,1,16759380,Le(.004,.012),Le(.55,.94),y(Ve(.24),Le(.79,1.65),.124),-.71,1.17,2.03),St()>.69&&s.point(y(13.1+Ve(.25),12.51,-6.71+Ve(.25)),2,12964822,Le(.061,.213),Le(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/d){this.chimney=0;for(const b of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])Ae(b,a)<122&&s.point(b,2,12829110,1.83+St()*1.08,Le(4.69,6.88),y(-.63+Ve(.27),1.14+Ve(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/d){this.mist=0;for(const b of qn){if(Ae(a,b)>85)continue;const v=y(b.x+Ve(b.w*.47),b.bottom+.02,b.z+4.1+Ve(1.82));s.point(v,6,15398911,Le(1.13,3.83),1.67,y(Ve(1.1),2.76+Ve(1.21),1.37),-1.38,.22),s.point(v,5,13823487,Le(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let x=0;x<4;x++)s.point(v,1,Jc,.043,.76,y(Ve(2.19),Le(2.2,3.91),Le(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const b=yn(e.s);if(b&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const v=b.x-i.x,x=b.z-i.z,k=oe(v,x),z=(3.6-this.travel)%1.21,j=D(z/1.21)*J(k,8.31),M=w(z*U)*.34;if(k>.1){const q=i.x+(v*j-x*M)/k,F=i.z+(x*j+v*M)/k,R=y(q,D(e.world.c.support(q,F)+1.07,i.y-.69,i.y+3.11)+.42*w(z*3.13),F);s.point(R,4,qs,.118,.73,y(Ve(.21),.31,Ve(.21)),0,1,3.9),s.point(R,0,qs,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const Vu=[0,2,4,7,9],io=n=>146.83238*2**(Math.floor(n/5)+Vu[(n%5+5)%5]/12),Gu=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],Hu=[0,-2,-1,-3,0,-2,-4,0],Uu=sh.flatMap(n=>ms(n,2)),ao=(n,e,t,s=.08)=>n.setTargetAtTime(e,t,s);class Wu{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=ne(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let r=0;r<2;r++){const c=o.getChannelData(r);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),a=i.getChannelData(0);for(let r=0;r<a.length;r++)a[r]=this.rnd()*2-1;for(const[r,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=r,h.Q.value=c;const d=e.createStereoPanner();d.connect(this.ambient);const p=this.bus(d,0);l.connect(h).connect(p),l.start(0,this.rnd()*3),this.bands.push({vol:p,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,a,r,c,l=!1){const h=this.ctx,d=h.createGain(),p=h.createStereoPanner();p.pan.value=D(r,-1,1),t.connect(d).connect(p).connect(c);const f=d.gain;f.setValueAtTime(0,s),f.linearRampToValueAtTime(a,s+i),l?(f.linearRampToValueAtTime(.81*a,s+o*.69),f.linearRampToValueAtTime(0,s+o)):f.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,a,r="sine",c=this.effects,l=.004,h=!1){const d=this.ctx.createOscillator();return d.type=r,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+J(.18,o*.8)),this.envelope(d,d,e,o,J(o*.3,l),i,a,c,h),d}air(e,t,s,o,i,a,r=.8,c=this.effects,l=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const p=h.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(t,e),p.frequency.exponentialRampToValueAtTime(s,e+o*.72),p.Q.value=r,d.connect(p),this.envelope(d,p,e,o,J(o*.5,l),i,a,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=io(e),a=o/i-.5,r=Math.floor(a),c=a-r;t=s.createBuffer(1,Math.floor(o*(2.8+J(1,220/i))),o);const l=t.getChannelData(0);let h=0;for(let f=0;f<r;f++)h+=l[f]=.37*(this.rnd()*2-1)+.4*w(U*f/a)+.18*w(2*U*f/a)+.12*w(3*U*f/a);h/=r;for(let f=0;f<r;f++)l[f]-=h;let d=0;const p=Math.exp(-1.94/i);for(let f=r;f<l.length;f++){const u=l[f-r]*(1-c)+(l[f-r-1]||0)*c;l[f]=(u+d)*.5*p,d=u}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const a=this.ctx,r=a.createBufferSource();r.buffer=this.string(t),r.detune.value=(this.rnd()-.5)*4,this.envelope(r,r,e,r.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=io(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const a=this.ctx.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(a);for(const[r,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*r,o*r,s,c,.31,"sine",this.music,.085,!0);a.connect(l.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,a=this.effects){for(const[r,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*r;this.tone(e,h*1.007,h,s*l,c*o,i,"sine",a)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,a=Hu[i],r=Gu[i],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,a+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,io(a),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=a+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,io(l),io(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,io(5+i%4),3.3,.029,-.32,this.music);else{const l=r[o];if(l>=0){const h=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let d=1;for(;o+d<16&&r[o+d]<0;)d++;h&&o+d<18&&this.reed(e,l,J(d+.05,4)*c),(!h||d>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(o===14&&i%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,a+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,a=t-o.z;return D((i*T(s)+a*w(s))/H(2,oe(i,a)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",a=s.prefs,r=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-S(-.1,.31,w((s.s.hour-6)*U/24)),l=i?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),ao(this.master.gain,a.volume,t,.04),ao(this.effects.gain,a.sound*.91,t,.04),ao(this.music.gain,a.music*(r?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),ao(this.ambient.gain,a.ambience*(r?1:.48),t,.19),ao(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,c);let d=0,p=0,f=0,u=0;if(i)d=.67;else{let x=1/0;for(const k of Uu){const z=o.distanceToSquared(k);z<x&&(x=z,p=this.pan(k.x,k.z))}d=1-S(3.3,19,Math.sqrt(x));for(const k of qn){const z=oe(Ae(o,k),o.y-D(o.y,k.bottom,k.top)),j=1-S(2,59,z);j>f&&(f=j,u=this.pan(k.x,k.z))}}const g=i?0:1-S(2,12,oe(Ae(o,{x:13.2,z:-10.1}),o.y-13)),m=s.ride.active&&s.mode==="play"?s.ride.speed:0,b=(i?.65:1+J(1.53,H(0,o.y-13)*.022)+m*1.87)*(.91+.12*w(t*.59)+.15*w(t*.934)+.14*w(t*.21)),v=(x,k,z)=>{const j=this.bands[x];ao(j.vol.gain,k,t,.18),ao(j.pan.pan,z,t,.1)};if(v(0,.143*b+f*.36,.21*w(t*.43)),v(1,.055*b+f*.16,-.51),v(2,.012*b+d*.081+m*.169,m>.1?s.ride.bank:p),v(3,f*.39+g*.126,f>g?u:this.pan(13,-10)),v(4,.067*f+.041*d,u*.71),v(5,.152*l,-.47),v(6,.134*l,.46),v(7,.043*l,-.52),v(8,.027*l,.67),t>this.nextWild){const x=this.rnd()*1.48-.74;if(!i&&!h&&l<.59)if(c<.53){const k=1570+this.rnd()*1190,z=Math.floor(2+this.rnd()*4);for(let j=0;j<z;j++){const M=k*(.88+this.rnd()*.22),q=t+.164*j;this.tone(q,M*.9,M*1.21,.102,.012,x,"sine",this.ambient,.025,!0),this.tone(q+.071,M*1.21,M*.94,.081,.01,x,"sine",this.ambient,.006,!0)}}else for(let k=0;k<9;k++)this.tone(t+k*.094,4520,4820,.057,.008,x,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,x,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,x,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||c>.5?2.6:7.25)}if(t>this.nextDrip){const x=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,p+x*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,x,.83,this.ambient,.001),g>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*g,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const a=D(s,.22,1.84)/(1+i*.092+i*i*.0023),r=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(u,g=.09,m=.8,b=0)=>this.strike(r+b,u*l,m,g*a,c),d=(u,g,m=.25,b=0)=>this.tone(r+b,u*l,u*.33,m,g*a,c),p=(u,g,m,b,v=.008,x=0,k=.74)=>this.air(r+x,u*l,g,m,b*a,c,k,this.effects,v),f=(u,g=.111,m=.1)=>u.forEach((b,v)=>this.pluck(r+v*g,b,m*a,c,this.effects));switch(e){case"step":case"land":case"jump":{const u=ct(t.x,t.z),g=u&&u.name!=="stone",m=this.g.zone==="surface"&&!u&&Pe(t.x,t.z)<.44&&oe(t.x,t.z)>10,b=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(g?178:137,.133*b,.14),g&&(h(344,.021,.124),d(243,.081,.1,.039)),p(m?2750:1651,510,.19,(m?.26:.186)*b,.005),this.air(r+.036,m?3900:2400,940,.17,.082*a*b,.14*this.alternate,.96,this.effects,.017);break}case"splash":p(820,3215,.43,.44,.034);for(let u=0;u<5;u++)this.tone(r+.026*u,320+u*114,1121+u*113,.099,.044*a,c);break;case"swing":case"strong":case"dodge":case"wind":{const u=e==="strong",g=u?1.52:1;p(176/g,2320,.322*g,.85,.092*g,.016,1.57),p(1150,112,.38*g,.58,.051,.129*g),e!=="dodge"&&h(1524,.032,.5,.134*g),u&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const u=e==="burst";p(270,4230,u?.93:.69,.57,.16,.011,1.78),p(2183,121,u?1.49:.87,.66,.135,.159),d(135,.29,u?1.6:.75,.28),f(u?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),u&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),p(1780,189,.292,.78,.003),p(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const u=e==="forge",g=e==="perfect"||e==="parry";p(4150,1390,.26,u?.34:.68,.003),h(u?854:g?1191:693,g?.166:u?.087:.132,g?1.91:.72),d(u?336:177,u?.081:.235),g&&(h(741,.09,1.7,.048),p(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),p(2146,186,.71,.44,.01);for(let u=0;u<6;u++)h(385+718*this.rnd(),.037,.38,u*.038);break;case"return":case"draw":p(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":f(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(p(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":f(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),p(620,3640,.86,.14,.27),h(io(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),p(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":p(1300,3870,.22,.169,.04),f([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":p(2470,980,.074,.106,.002),this.tone(r,e==="lock"?1050:720,680,.107,.056*a,c);break;default:p(915,390,.27,.17)}}}const n0=(n,e,t,s,o,i,a,r=54)=>({place:Ia[n],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:a,fov:r}),hs=[n0("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),n0("well",-1.8,1.69,18,-.316,2.76,13.92,57),n0("smith",6.54,-1.4,2,.048,2.97,11.59,56),n0("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),n0("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),n0("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),n0("bamboo",44.03,52.55,160,.059,2.96,12.64,57),n0("walk",75.13,-104.4,164,-.079,3.02,9.27,56),n0("rope",75.89,-117.76,69,.027,3.04,11.32,59),n0("brook",37.31,15.49,36,.004,2.94,10.37,56),n0("valley",-15.3,73.69,16,-.188,2.9,14.23,59),n0("road",1.74,-75.25,-5,.192,3.02,11.63,58),n0("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)];class Ou{index=-1;time=0;start=0;lens=new w1;player=y();lamp=y();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new Zi(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new Kh(e.r,t,e.world.land)}this.double.equipment(e.s.gear)}draw(e,t){const s=this.double,o=this.follow,{r:i,world:a}=e,r=hs[this.index],c=this.time+=t,l=c-this.start,h=i.cam,d=this.lens.copy(h),p=D((1.21-h.aspect)/.47),f=i.gl.domElement.width,u=i.gl.domElement.height,g=e.actor.model.visible;this.player.copy(i.uniforms.uPlayer.value),this.lamp.copy(i.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const m of i.effects.children)m.visible&&m!==a.clouds&&(m.visible=!1,this.hidden.push(m));try{i.cam=d,this.pending&&(this.pending=!1,s.pos.set(r.x,a.land.support(r.x,r.z),r.z),s.yaw=r.yaw,o.reset(r.yaw,r.pitch),s.pose(0));const m=w(l*.22);s.look=.12*w(1.07*c+.6),s.pose(t),o.yaw=r.yaw+.052*m,o.range=r.range+.46+.094*w(c*.53),o.shift=.89,o.pitch=r.pitch-.018+.011*w(.41*l),o.fov=r.fov+1.2,o.frame(t),d.setViewOffset(f,u,-f*.132*(1-p),u*(.037+.186*p),f,u),d.updateMatrixWorld(),a.update(r.hour),a.cranes.update(e.time+c,s.pos),i.shelter.begin(),i.shelter.feet(s,d.position);for(const b of e.people.all)i.shelter.feet(b.a,d.position);i.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=g,i.cam=h,i.uniforms.uPlayer.value.copy(this.player),i.uniforms.uLantern.value.copy(this.lamp);for(const m of this.hidden)m.visible=!0;this.hidden.length=0}}}const tl=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,Nu=`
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
 }`,Qu=`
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
 }`;function Iu(n,e,t){const s=ne(2029),o={value:0},i=new qe({uniforms:{...t,tStone:{value:n.maps.crag},tBump:{value:n.maps["crag.nor"]}},vertexShader:tl,fragmentShader:Nu,side:lt}),a=(r,c,l)=>{for(let h=0;h<c;h++){const d=c===1?0:.004+s()*.004,p=U/c,f=r.map(([v,x])=>new jt(v,x)),u=new B2(f,c===1?120:16,h*p+l+d,p-2*d),g=u.getAttribute("position"),m=c>1?(s()-.5)*.005:0;for(let v=0;v<g.count;v++){const x=v<f.length||v+f.length>=g.count;g.setY(v,g.getY(v)+m-(x&&c>1?.007:0)+(s()-.5)*.0018)}u.computeVertexNormals();const b=new Wt(u,i);b.name="静台 · 石座",e.add(b)}};a([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),a([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[r,c,l,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const p=new Wt(new bs(c,l),new qe({uniforms:{seconds:o,kind:{value:r}},vertexShader:tl,fragmentShader:Qu,transparent:!0,depthWrite:!1,side:E2}));p.position.set(0,h,d),r===2&&(p.rotation.x=-P*.5),p.renderOrder=2+r,p.name="静台 · 流岚",e.add(p)}return o}const wr=y(-.67,.85,1.07).normalize();class Yu{canvas=document.createElement("canvas");gl;camera=new w1(31,1,.12,16);light=new zn(-1.2,1.2,1.2,-1.2,.05,7);scene=new Fi;pedestal=new os;actor;clock=0;angle=0;target=0;scale=1;active="";shadow;depth;lightToNDC=new Ut;mist;pointer=-1;x=0;constructor(e){this.gl=new Cl({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new Zi(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new Di(2048,2048,Ei);s.compareFunction=Dl,s.magFilter=s.minFilter=si,this.shadow=new cs(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:wr}}),this.depth=new qe({vertexShader:t.vertexShader,uniforms:{tDeform:t.uniforms.tDeform,uFace:t.uniforms.uFace,uBlink:t.uniforms.uBlink,uSpeak:t.uniforms.uSpeak,uSeal:t.uniforms.uSeal,uGrasp:t.uniforms.uGrasp,uPresent:t.uniforms.uPresent,uMuscle:t.uniforms.uMuscle,uWisps:t.uniforms.uWisps},side:lt,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.scene.add(this.pedestal),this.mist=Iu(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:wr}});const o=this.canvas;o.onpointerdown=i=>{this.pointer=i.pointerId,this.x=i.clientX,o.setPointerCapture(this.pointer),i.preventDefault()},o.onpointermove=i=>{i.pointerId===this.pointer&&(this.target+=(i.clientX-this.x)*.014,this.x=i.clientX)},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>{this.pointer=-1},o.ondblclick=()=>{this.target=0,this.scale=1},o.addEventListener("wheel",i=>{this.scale=D(this.scale-i.deltaY*74e-5,.81,1.49),i.preventDefault()},{passive:!1})}mount(e,t){this.active!==t&&(this.angle=this.target=0,this.scale=1,this.active=t),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:a,light:r,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),d=Math.round(l.width*h),p=Math.round(l.height*h);if(!d||!p)return;(s.width!==d||s.height!==p)&&o.setSize(d,p,!1);const f=this.active==="realm",u=this.active==="gear";this.clock+=e,this.mist.value=this.clock,this.angle=re(this.angle,this.target,16,e);const g=w(this.clock*.77);i.yaw=P+(f?0:u?-.153:.216)+.019*g-this.angle,i.tilt=f?0:-.066,i.look=(f?0:.046)*w(this.clock*.61),i.equipment(t.gear),i.armed=!1,i.steel=t.weapon==="river"?.86:0,i.action(f?"rest":"idle",1),i.pose(e),this.pedestal.visible=f;const m=f?1.478:u?2.05:1.35,b=f?.462:u?.964:1.2;a.aspect=d/p,a.zoom=this.scale;const v=m*.5/Math.tan(a.fov*P/360);a.position.set(0,b+(f?.214:u?.13:.123),v),a.lookAt(0,b,0),a.updateProjectionMatrix(),r.position.copy(wr).multiplyScalar(3.36),r.position.y+=b,r.lookAt(0,b,0),r.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.setRenderTarget(this.shadow),this.pedestal.visible=!1,c.overrideMaterial=this.depth,o.render(c,r),this.pedestal.visible=f,c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,a)}}const H0=(n,e,t,s="")=>'<div class="stat-line">'+n2(n)+e+"<span>"+t+s+"</span></div>",$u=(n,e,t="",s="")=>je(n,e,"coin "+t,!0,s);function d2(n,e=!1){const t=B3(n),s=["root","force","step","spirit","eye"],o=Yl.map((r,c)=>H0(s[c],Il[r],t[c])).join(""),i=H0("heart","气血",Rt(n))+H0("leaf","体力",fs(n))+H0("spirit","法力",h0(n))+H0("shield","架势",Ii(n)),a=H0("sword","攻击",H1(n))+H0("shield","防御",Zl(n))+H0("burst","暴击率",Qo(_l(n)*100,1),"%")+H0("art","暴击伤害",Qo(Xl(n)*100,1),"%")+H0("guard","削架",Qo(Yr(n)*100,1),"%");return'<aside class="character-sheet">'+p0(e?"战斗属性":"基础属性")+(e?a:o)+p0("四条资源")+i+"</aside>"}function Ku(n,e,t,s){const o=n.level<4?0:n.level<8?1:2,i=["初期","中期","后期"],a=["炼气","筑基","金丹","元婴","化神"],r=n.level<10?D(n.xp/Yi(n)):1;let c="";for(let u=0;u<10;u++){const g=(161+u*24.22222222222222)*Math.PI/180,m="left:"+(217+Math.cos(g)*181)+"px;top:"+(217+Math.sin(g)*181)+"px";c+='<i class="bead'+(u<n.level?" lit":"")+(u===n.level-1?" current":"")+'" style="'+m+'" title="炼气 '+(u+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(n.level-1+r)/9)+' 360"/></svg>',d=a.map((u,g)=>$u("tier-"+g,u,(g?"sealed":"enlightened")+(s===g?" pointed":""),u+(g?" · 后续境界":" · 当前境界"))).join(""),p=s>0?"<b>"+a[s]+" · 未开启</b>须先修至"+a[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":n.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",f=$i("<b>灵根共鸣</b>"+Qr.map((u,g)=>je("element-"+g,"<b>"+u+"</b>"+Jl[g],"element"+D0(n.element===g))).join("")+je("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+c2(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+n.level+' 层</div><div class="phases">'+i.map((u,g)=>'<span class="'+(g===o?"now":g<o?"before":"")+'"><i></i>'+u+"</span>").join("")+'</div><div class="exp-head">修为<span>'+n.xp+" / "+(n.level>=10?"圆满":Yi(n))+'</span></div><div class="exp-track"><i style="width:'+100*r+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+p0("灵根")+'<div class="root-pair">'+je("roots",'<span class="hex-bead">'+(n.element===0?Pn(7):R0(["surge","spring","leaf","flame","stone"][n.element]))+"</span>主灵根 · "+Qr[n.element]+"<small>灵根共鸣</small>","root-icon")+je("closedRoot",'<span class="hex-bead">'+R0("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+$i(p,"benefits")+"</section>"+r2(n)+d2(n,e)+(t?f:"")}function _u(n,e,t,s){const o=Qa.concat("武器").map((m,b)=>{const v=b===6,x=an(n,Math.min(5,b)),k=v?n.weapon==="old"?13:14:x.icon,z=v?Qi(n.weapon):x.name;return je("slot-"+b,O0(k,"gear")+"<span><small>"+m+"</small>"+z+"</span>","gear-slot"+D0(e===b))}).join(""),i=e===6,a=i?[13,14]:Bt.filter(m=>m.slot===e).map(m=>m.icon),r=i?n.weapon==="old"?13:14:an(n,e).icon;a.includes(t)||(t=r);const c=m=>m<13?Bt[m].name:Qi(m===13?"old":"river"),l=m=>m===13||m===14&&xe(n,"riverSword")||m<13&&jn(n,Bt[m]),h=Bt[t],d=t===r?"已装备":l(t)?"换上":"尚未取得",p=i?"淬炼 +"+(t===13?n.oldRank:n.waterRank):Qa[e],f=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,u=m=>i?"攻击 "+H1({...n,weapon:m===13?"old":"river"}):Bi(Bt[m].stat,Bt[m].n),g=a.map(m=>je("garment-"+m,O0(m,"gear")+(l(m)?"":"<em>"+R0("lock")+"</em>")+(r===m?"<small>◆</small>":""),"item-cell"+D0(m===t),!0,c(m))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+p0("衣装与佩剑")+o+'</div><section class="gear-alts">'+p0(Qa[e]||"佩剑")+'<div class="gear-cells">'+g+"</div>"+$i("<small>"+p+"</small><b>"+c(t)+'</b><div class="gilt">'+u(t)+"</div>"+(r!==t?'<div class="faint">当前　'+u(r)+"</div>":"")+'<div class="item-desc">'+f+"</div>"+(l(t)?"":'<div class="known">出处　'+(i?"井底暗河":h.source)+"</div>")+je("wear",d,"gilt-btn",l(t)&&t!==r),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+n.level+" 层</div>"+d2(n,!s)+'<div class="weapon-foot">'+p0("剑技 · "+p1(n.art))+je("stance","切换为"+(n.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const Xu={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},p2=[3,1,7,14,4,15,12],Zu=[0,1,2,3,4,5,6,7,8,9,10,13];function Ju(n,e,t,s){const o=s?250:530,i=414;let a="",r="";const c=p=>{const f=Ws[p];return[s?(.5+Math.sign(f.x-50)*.39)*o:f.x*o/100,f.y*i/100]},l=_o(n,e),h=p=>l&&Vi(n,e,p),d=p=>l&&j1(n,e,p);for(const[p,f]of Ws.entries()){if(s&&!Zu.includes(p))continue;const u=nn(e,p),[g,m]=c(p);for(const q of p===13&&s?[10]:f.parent){const[F,R]=c(q),L=h(p)?"live":d(p)?"possible":"",E="M"+F+" "+R+"L"+g+" "+m;a+='<path class="'+L+'" d="'+E+'"/>',L&&(a+='<path class="live shimmer" style="animation-delay:-'+p*.891+'s" d="'+E+'"/>')}const b=p===10,v=h(p),x=d(p),k=p===t,z=b?p2[e]:Xu[u.icon]??2,j=u.short?u.name+"<br>"+Bi(u.bonus,u.n):s&&p===13?"终极绝技":u.name,M=(u.short?"tiny ":"")+(b?"core ":"")+(v?"lit":x?"possible":"dim")+(k?" lit-focus":"");r+='<div class="vertex" style="left:'+g+"px;top:"+m+'px">'+je("talent-"+p,Pn(z)+(x?"":"<em>"+R0("lock")+"</em>")+"<small>"+j+"</small>",M,!0,u.name+" · "+Bi(u.bonus,u.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+a+"</svg>"+c2(o*.5,i*.4,93)+r+"</div>"}function e4(n,e,t,s){const o=c0.map(([b,v],x)=>(x===0?"<div>武学 · 流派</div>":x===3?"<div>法术 · 修派</div>":"")+je("branch-"+x,b+" · "+v+(n.school===x?"<small>主攻</small>":_o(n,x)?"":R0("lock")),"branch"+D0(e===x))).join(""),i=_o(n,e),a=nn(e,t),r=Vi(n,e,t),c=i&&j1(n,e,t),l=n.skills.filter(b=>b.startsWith(e+"-")).length,h=i?r?n.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",d=t===0?c0[e][2]:Bi(a.bonus,a.n),p=r?"已习得":c?"消耗技能点 1":"需先习得 "+a.parent.filter(b=>!Vi(n,e,b)).map(b=>nn(e,b).name.split(" · ").at(-1)).join("、"),f=i?p:Ir[e],u=(i&&t>0?"习得后常驻生效。":"")+c0[e][3],m=[p1(n.art),"流泉诀","千川",S1[n.school]].map((b,v)=>je("move-"+v,"<span>"+Pn([n.art==="blade"?14:1,4,13,p2[n.school]][v])+"</span><small>"+b+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+p0("流派与修派")+o+"</div>"+$i("<b>"+c0[e][0]+" · "+c0[e][1]+"</b>已激活节点　"+(l+Number(i))+" / "+Ws.length+"<br>"+c0[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+p0("功法天赋树"+(s?"":" · "+c0[e][0]))+"</div>"+Ju(n,e,t,s)+r2(n)+$i("<b>"+a.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+f+'</div><div class="node-effect"><span>【功法效果】</span>'+u+"<span>【主攻加成】</span>"+c0[e][2]+'</div><div class="choice-pair">'+je("learn",h,"gilt-btn",!!(c&&(!r||n.school!==e)))+je("school",n.school===e?"已主攻":"设为主攻","gilt-btn",i&&n.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+p1(n.art)+'</div><div class="arsenal">'+m+"</div>","node-info")}const t4=(n,e)=>[(n.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+Qo(4.6*rn(n),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+eh(n)+"，调息 "+Qo(5.9*rn(n),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",S1[n.school]+" · "+c0[n.school][2]][e],nt=(n,e,t,s,o,i,a,r)=>({name:n,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:a,quick:r}),en=["道具","材料","装备","卷册","信物"],f2=["默认","数量","品阶"],s4=["凡品","良品","珍品","逸品","仙品"];function Do(n,e,t){const s=[nt("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),nt(Cs[0],1,n.doses,0,2,"服用后回复 "+Math.round(59*Kr(n))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),nt(Cs[1],2,n.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),nt(Cs[2],3,n.balm,0,1,"服用后回复 "+Math.round(32*Kr(n))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),nt(Cs[3],4,n.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),nt("行路札记",5,n.seen.length,0,1,"石井村十三景，已记下 "+n.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),nt("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),nt("青心草",7,n.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),nt("赤铜矿",8,n.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),nt("铜钱",9,n.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),nt("灵晶",10,n.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),nt("精魄",11,n.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=a=>({...nt(Qi(a===13?"old":"river"),a,1,2,a===13?1:4,a===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:a});s.push(o(13)),xe(n,"riverSword")&&s.push(o(14));for(const a of Bt.filter(r=>jn(n,r)))s.push({...nt(a.name,a.icon,1,2,a.token?3:1,Bi(a.stat,a.n)+`
`+a.desc,a.source),gear:!0,wear:a.icon});s.push({...nt("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),xe(n,"page")&&s.push(nt("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),xe(n,"record")&&s.push(nt("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(nt("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),xe(n,"letter")&&!xe(n,"letterDone")&&s.push(nt(xe(n,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),xe(n,"letterDone")&&s.push(nt("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(xe(n,"ember")||n.chapter>=5)&&s.push(nt("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(a=>a.kind===e);return t&&i.sort((a,r)=>t===1?r.quantity-a.quantity:r.rarity-a.rarity),i}function xn(n,e){return e.quick!==void 0?n.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&n.gear[5]===e.name:e.wear>=13?e.wear===(n.weapon==="old"?13:14):n.gear.includes(e.name)}const u2=n=>n.quick!==void 0?"使用":n.wear!==void 0||n.icon===0?"装备":n.kind===3?"参悟":n.kind===4||n.icon===5?"翻阅":"检视";function o4(n,e,t,s,o){const i=en.map((u,g)=>je("group-"+g,R0(["pack","stone","coat","scroll","gem"][g]),"item-type"+D0(g===e),!0,u)).join(""),a=Do(n,e,s),r=Mt(t,a.length),c=a[r],l=Array.from({length:16},(u,g)=>{const m=a[g];if(!m)return'<div class="item-cell"></div>';const b=O0(m.icon,m.gear?"gear":"relics"),v=m.quantity>0?m.quantity:"—";return je("item-"+g,b+"<span>"+v+"</span>"+(xn(n,m)?"<small>"+(m.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+m.rarity+D0(g===r),!0,m.name)}).join(""),h=q1.map((u,g)=>je("quick-"+g,O0(g+1)+"<small>"+n[u]+"</small>","swift"+(n.quick===g?" active":""),!0,Cs[g])).join(""),d=xn(n,c),p='<div class="item-quality rare'+c.rarity+'">'+s4[c.rarity]+"</div>"+p0(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+Li(n):"")+"<br>"+en[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+je("use",u2(c),"gilt-btn")+(c.quick!==void 0?je(d&&c.quick?"craft":"prepare",d?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!c.quick):"")+"</div>",f=je("inspect",O0(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+je("priorGroup","‹","turn")+i+je("nextGroup","›","turn")+'</div><div class="group-name">'+en[e]+'</div><div class="item-grid">'+l+"</div>"+je("sort",R0("sort")+"排序　"+f2[s],"sort-items")+'<div class="belt">'+je("group-0",O0(n.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+p+'</div><div class="exhibit-shadow"></div>'+f+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+f+"<b>"+c.name+"</b>"+je("inspect","收起","gilt-btn")+"</div>":"")}const b1=["游记","头目","异众","人物","山川志","纪行"],i4=["main","spring","herbs","letter","vista"],zt=(n,e,t,s,o,i="",a=!1)=>({name:n,picture:e,tag:t,verse:s,body:o,foot:i,hidden:a}),a4=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function tn(n,e){switch(e){case 0:return i4.map((t,s)=>{const o=ls(n,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+n.seen.length+" / 13":"支线 · 石井村";return{...zt(i2[t],[10,11,12,13,14][s],o.goal,a4[s],o.text,i),quest:t}});case 1:return[zt("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),zt("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",n.chapter<3)];case 2:return[zt("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),zt("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),zt("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),zt("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),zt("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[zt("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),zt("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),zt("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),zt("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),zt("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",n.chapter<4)];case 4:return $e.map((t,s)=>({...zt(t.name,s,"人界 · 石井村",n.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",n.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",n.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[zt("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+n.seen.length+` / 13
归元阵　`+n.circles.length+` / 6
开启宝箱　`+Qc.filter(t=>n.opened.includes(t.id)).length+" / "+Qc.length+`
破敌　`+n.victories+`
卸势　`+n.parries+`
完美闪避　`+n.dodges+`
处决　`+n.finishers,"主灵根 · "+Qr[n.element]),zt("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),zt("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function n4(n,e,t,s){const o=tn(n,e),i=Mt(t,o.length),a=o[i],r=a.quest,c=r&&n.target===r,l=o.map((b,v)=>je("entry-"+v,(b.hidden?"？？？":b.name)+(b.quest===n.target?"<i>◆</i>":b.site&&n.seen.includes($e[v].id)?"<i>·</i>":""),"record"+D0(v===i))).join(""),h=b1.map((b,v)=>je("chapter-"+v,(e===v?"▾　":"　")+b,"chapter"+D0(e===v))+(e===v?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),d=a.hidden?"未录":a.name,p=a.hidden?"行至山门再记。":a.tag,f=a.hidden?"":O0(a.picture,e===4?"landprints":"etching"),u=je("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+p+"</span><i>石井<br>村志</i>"+f+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),g=a.hidden?"此人尚未现身。":a.body,m=r&&ls(n,r).dest?je("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?je("forget","停止追踪","gilt-btn"):""):a.site?je("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+p0("影神图 · "+b1[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+p0(d)+'<div class="poem">'+(a.hidden?"":a.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+g.replace(/\n/g,"<br>")+"</div>"+(a.hidden?"":'<div class="book-foot">'+a.foot+"</div>")+(r?'<div class="entry-tag">'+p+"</div>":"")+'<div class="record-actions">'+m+"</div>"+je("unroll",a2("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+u+'<div class="inscription"><b>'+d+"</b>"+g+"</div>"+je("unroll","合拢长卷","gilt-btn")+"</section>":u)}const kr=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],r4=["pad","monitor","settings","audio","text","compass","folder"],ro=(n,e,t,s,o)=>({key:n,name:e,desc:t,values:s,labels:o}),T0=(n,e,t)=>ro(n,e,t,[!1,!0],["关闭","开启"]),Et=(n,e,t,s=0,o=1,i=.05,a=100)=>({key:n,name:e,desc:t,band:[s,o,i,a]}),r0=(n,e,t,s)=>({key:n,name:e,desc:s,read:t}),sl=["轻量","均衡","精细","极致"],ol=n=>n.r.gl.domElement.width+" × "+n.r.gl.domElement.height;function zr(n,e,t){switch(n.prefs,e){case 0:return[r0("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),Et("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),T0("inverted","纵向反转","反转环视时镜头的上下方向。"),T0("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),Et("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),Et("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),ro("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),T0("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),Et("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[r0("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),r0("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),r0("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),r0("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),r0("resolution","渲染分辨率",ol(n),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),ro("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),T0("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...Et("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},Et("shake","镜头抖动","降低受击时的画面晃动。"),Et("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[ro("quality","画面品质","控制阴影、草木与体积光。精细、极致在设备支持时启用多重采样，改善发丝和远景边缘。手动更改会关闭自动调节。",[0,1,2,3],sl),T0("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+sl[n.r.quality]+"。"),ro("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),Et("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),Et("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),Et("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),Et("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),r0("resolution","渲染分辨率",ol(n),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[Et("volume","主音量","调整游历、菜单与战斗的总音量。"),Et("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),Et("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),Et("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),r0("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[T0("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),T0("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),T0("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),T0("showFps","性能信息","显示帧率与当前渲染分辨率。"),T0("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[ro("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),ro("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),T0("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[r0("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[r0("slot","游历时长",n.saved?Ja(n.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[r0("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...n.saved?[r0("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],r0("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class c4{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return zr(this.g,this.group,this.inGame)}choose(e){this.group=Mt(e,kr.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return Qo(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?R0("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||zr(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=Mt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,a)=>i.classList.toggle("paper",a===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[Mt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=Mt(this.row,t.length);const s=t[this.row],o=kr.map((r,c)=>je("prefs-"+c,R0(r4[c])+r,"prefs-group"+D0(c===this.group))).join(""),i=t.map((r,c)=>{const l=je("option-"+c,r.name,"pref-label")+'<div class="option-value">'+this.value(r)+"</div>";return(r.header?p0(r.header):"")+'<div data-row="'+c+'" class="option-row'+D0(c===this.row)+'">'+l+"</div>"}).join(""),a=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:zr(e,2,this.inGame)[3])+"</div>"+je("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+je("exit",R0("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+p0(kr[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+a}}class l4{constructor(e){this.g=e,this.prefs=new c4(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return tn(this.g.s,this.chapter)[this.entry]}get activeItem(){return Do(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(No,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=Mt(e,7),this.garment=this.slot===6?this.g.s.weapon==="old"?13:14:an(this.g.s,this.slot).icon}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,tn(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",u2(t)],t.quick!==void 0?[t.quick&&xn(e,t)?"craft":"prepare",t.quick&&xn(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,a,r)=>je(i,t?r:a2(a,r),"command"),o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+o.map(([i,a],r)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[r],a)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=Ku(t,this.details,this.roots,this.tier);break;case"gear":o=_u(t,this.slot,this.garment,this.details);break;case"arts":o=e4(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=o4(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=n4(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+pu(e.s,s,this.title,e.input.gamepad)+u1()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new Yu(this.g.r)),this.studio.mount(e,this.page),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),a=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*a:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*a)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,Rt(s)),s.mp=Math.min(s.mp,h0(s)),o.energy=Math.min(o.energy,fs(s)),o.armor=Math.min(o.armor,Ii(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(No);this.g.openTab(t[Mt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=Mt(e,en.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=Mt(e,b1.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=Mt(e,c0.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!_o(s,e))return this.notice(Ir[e]);if(Vi(s,e,t))return this.act("school");if(!j1(s,e,t))return this.notice("需先参悟前置节点");if(!$l(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(M1(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(a=>!a.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+c0[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!xe(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=Bt[t];if(!jn(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!xe(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=Do(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=_r(t);if((!i.hp||t.hp>=Rt(t))&&(!i.mp||t.mp>=h0(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?Bt[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&ls(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?t2(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!s2(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),a=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(No,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=a;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=a,this.roots=!1,this.commit("crystal"),this.notice(Jl[a]);return;case"slot":this.chooseSlot(a);break;case"garment":this.garment=a;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(a);break;case"talent":if(this.node===a){this.learn();return}this.node=a;break;case"learn":this.learn();return;case"school":if(!_o(s,this.branch))return this.notice(Ir[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+c0[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"dual":t.prefs.portrait=!t.prefs.portrait,o2(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":a===0&&t.art(),this.notice(t4(s,a));return;case"group":this.setGroup(a);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=a;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=Do(s,0,this.sort).findIndex(r=>r.quick===a);break;case"sort":{const r=this.activeItem;this.sort=Mt(this.sort+1,f2.length),this.item=Do(s,this.group,this.sort).findIndex(c=>c.name===r.name);break}case"prepare":{const r=this.activeItem.quick;if(r===void 0)return;if(s.quick===r&&r!==0){this.craft();return}s.quick=r,this.commit("take"),this.notice("快捷使用 · "+Cs[r]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(a);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=a;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(a);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=a,this.prefs.list[a]?.band){this.prefs.focus(a);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,Jh()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,a=s||o,r=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)a&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+a*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&a)return this.act("element-"+Mt(r.element+a,5)),!0;s?this.tier=Mt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=this.slot===6?[13,14]:Bt.filter(l=>l.slot===this.slot).map(l=>l.icon);s?this.garment=c[Mt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(!a){this.setBranch(this.branch+i);break}const c=Ws[this.node];let l=1/0,h=this.node;for(const[d,p]of Ws.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const f=p.x-c.x,u=p.y-c.y;if(f*s+u*o<=0)continue;const m=Math.hypot(f,u)+Math.abs(f*o-u*s)*1.3;m<l&&(l=m,h=d)}this.node=h;break}case"pack":a?this.item=Mt(this.item+s+o*4,Do(r,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=Mt(this.entry+o,tn(r,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const xt=1176,Ti=n=>n==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function h4(n,e){const t=document.createElement("canvas");t.width=t.height=xt;const s=t.getContext("2d"),o=s.createImageData(xt,xt),i=o.data,a=Ti(e),r=xt/a.s,c=k=>(k-a.x)*r,l=k=>(k-a.z)*r,h=ne(9005),d=e==="surface",p=d?n.world.land:n.world.cave,f=d?ue:p.floor,u=d?.59:.14,g=d?xt:xt/2,m=new Float32Array((g+1)**2);for(let k=0;k<=g;k++)for(let z=0;z<=g;z++){const j=a.x+z/g*a.s,M=a.z+k/g*a.s;m[k*(g+1)+z]=!d&&!p.limit(j,M)?-6:f(j,M)}const b=(k,z)=>m[D(z,0,g)*(g+1)+D(k,0,g)],v=[89,129,125];for(let k=0;k<xt;k++)for(let z=0;z<xt;z++){const j=(k*xt+z)*4,M=Se(g*z/xt),q=Se(g*k/xt),F=a.x+z/r,R=a.z+k/r,L=b(M,q),E=d?Ze(F,R):-.29,V=d?2:1,B=b(M+V,q)-b(M-V,q),K=b(M,q+V)-b(M,q-V),_=Te(z*.017,k*.017)*5+Te(z*.006,k*.006)*8+(h()-.5)*17,Y=D(.1+.46*oe(B,K)/u),se=D((B*.77+K)*.28,-.81,.96),A=W(L/5-Math.round(L/5)),G=S(14,63,L),O=d&&A<.053&&Y>.23,Q=d?[222,208,172]:[186,177,151],ee=d?[76,96,91]:[52,62,54],$=d&&(F>27&&R>6&&R<82&&F<98||F>28&&R<-5&&R>-50||F<-36&&R>-26&&R<74),I=!d&&L<-5?.81:D(G*.27+Y*.25+.086-.31*se+(O?.154:0)+($?.088:0));for(let ce=0;ce<3;ce++){let Z=C(Q[ce],ee[ce],I);d&&$&&F<0&&(Z+=[12,-4,-1][ce]),(L<E+.009&&L>-5||d&&L<E)&&(Z=v[ce]+.11*_+H(0,15+(L-E)*16),L>E-.16&&(Z+=20));const te=1-S(.012,.089,J(z,k,xt-z,xt-k)/xt);i[j+ce]=D(Z+_-te*29,0,255)}i[j+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const x=(k,z,j)=>{s.beginPath();for(const M of k)s.lineTo(c(M.x),l(M.z));s.strokeStyle=z,s.lineWidth=j,s.stroke()};if(d){for(let z=0;z<8200;z++){const j=h()*297-149,M=h()*290-179;if(ue(j,M)<Ze(j,M)||oe(j,M)<30)continue;const q=j<-40&&j>-118&&M>-9&&M<75,F=j>26&&j<110&&M>-50&&M<87;if(!q&&!F&&(h()<.6||y0(j,M)<.45))continue;const R=c(j),L=l(M);if(q)s.beginPath(),s.arc(R,L,1.61+h()*2.8,0,U),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const E=6+h()*12;s.beginPath(),s.moveTo(R,L-E),s.lineTo(R+1.8,L-E*.74),s.lineTo(R+.16,L-E*.7),s.lineTo(R+E*.25,L),s.lineTo(R-E*.21,L-E*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const z of oi){const j=ms(z,1.62);x(j,"rgba(85,65,43,.47)",6),x(j,"#f2ddaa",3.39)}for(const z of th){const j=ms(z,.71);x(j,"#503c2e",8.61),x(j,"#dbb87d",5),s.setLineDash([1.7,4.2]),x(j,"#614832",5),s.setLineDash([])}const k=(z,j,M,q,F,R)=>{s.beginPath(),s.arc(c(z),l(j),M*r,0,U),s.fillStyle=q,s.strokeStyle=F,s.lineWidth=R,s.fill(),s.stroke()};k(0,0,12.1,"#e5d2a4a6","#81573772",1.4),k(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[z,j]of[[-4,11],[9,7],[-9,-8],[8,-7]])x([{x:z,z:j},{x:0,z:0}],"#b68c60ab",4.5),x([{x:z,z:j},{x:0,z:0}],"#efdea8",3.3);k(0,0,1.67,"#595c52","#543b2c",1.5),k(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[z,j,M]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let q=0;q<61;q++){const F=3.8*ot(h()),R=q*2.4;k(z+F*w(R),j+F*T(R),.39+.86*h(),M+"82",M+"42",.56)}for(const z of Us){s.save(),s.translate(c(z.x),l(z.z)),s.rotate(-z.rot);const j=r*z.w,M=r*z.d;s.fillStyle="#57391e6b",s.fillRect(-j/2+2.2,-M/2+2.5,j+.8,M),s.fillStyle="#47392e",s.fillRect(-j/2,-M/2,j,M),s.beginPath(),s.moveTo(-j/2,-M/2),s.lineTo(j/2,-M/2),s.lineTo(j/2-3,0),s.lineTo(-j/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let q=-j/2+2.3;q<j/2;q+=2.7)s.fillRect(q,-M/2,.72,M);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-j/2,-M/2,j,M),s.fillStyle="#d2b584",s.fillRect(-j/2-2,-.81,j+4,1.62),s.fillStyle=z.type===3?"#ad4127":"#694c35",s.fillRect(-j*.19,M*.45,j*.38,M*.23),s.restore()}for(const[z,j,M]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(M,c(z),l(j))}else for(const[k,z,j]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(j,c(k),l(z));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,xt-26,xt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,xt-38,xt-38),t}class d4{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=de("#map-surface"),this.image=de("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.4:.4,i.clientX,i.clientY)},{passive:!1});const e=new Map,t=()=>{const[i,a]=e.values();return a?{x:(i.x+a.x)/2,y:(i.y+a.y)/2,d:oe(i.x-a.x,i.y-a.y)}:{...i,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",i=>{i.button!==0||i.target.closest("button")||(e.set(i.pointerId,{x:i.clientX,y:i.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(i.pointerId))}),this.wrap.addEventListener("pointermove",i=>{if(!e.has(i.pointerId))return;e.set(i.pointerId,{x:i.clientX,y:i.clientY});const a=t(),r=a.x-s.x,c=a.y-s.y;!this.dragging&&oe(r,c)<4||(this.dragging=!0,s.d>6&&a.d>6&&this.scale(this.zoom*(a.d/s.d-1),s.x,s.y),this.sx+=r,this.sy+=c,this.transform(),s=a)});const o=i=>{if(!e.delete(i.pointerId))return;if(e.size){s=t();return}if(this.dragging||i.type!=="pointerup")return;const a=this.image.getBoundingClientRect(),r=Ti(this.zone),c=(i.clientX-a.left)/a.width*r.s+r.x,l=(i.clientY-a.top)/a.height*r.s+r.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const d=this.zone==="surface"?mo(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,i,a=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:a})}at(e){const t=Ti(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,h4(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const a of $e)this.add({...a,zone:"surface"},a.id,"spot",a.name,a.desc,t.seen.includes(a.id));for(const a of k0){if(!Ji(t,a))continue;const r=t.circles.includes(a.id);a.kind==="circle"?this.add(a,a.id,"circle",a.name+"归元阵",r?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",r):a.kind==="eye"?this.add(a,a.id,"spring",a.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):a.kind==="chest"&&!t.opened.includes(a.id)&&(Ae(a,e.position)<15||t.chapter===5)?this.add(a,a.id,"chest",a.name,"尚未开启的箱子。"):a.kind==="seal"&&t.chapter===1?this.add(a,a.id,"gem",a.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(a.kind)&&this.add(a,a.id,a.kind==="blade"?"sword":"home",a.name,"井下暗河。")}const s=ls(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",ls(t).goal,ls(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=a=>a.kind==="spot"?"<span>"+a.label+"</span>":"",i=this.points.map((a,r)=>'<button class="map-mark mk-'+a.kind+(a.live?" known":" unknown")+'" style="'+this.at(a.p)+'" data-point="'+a.id+'" data-map="'+r+'" aria-label="'+a.label+'" title="'+a.label+'">'+Ht(a.kind==="spot"?"circle":a.kind)+o(a)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+Ht("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(a=>a.addEventListener("click",r=>{r.stopPropagation(),this.choose(this.points[+a.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(a=>a.id==="pin"||a.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=de("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=Ae(e.p,s.loc),a=e.p.zone===s.loc.zone?i<1.5?"当前位置":"约 "+Math.round(i)+" 米":e.p.zone==="under"?"井下":"地表",r=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?$e.findIndex(l=>l.id===(e.kind==="spot"?e.id:mo(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+O0(H(0,c),"landprints")+'</div><div class="small-title">'+[r,a].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",de("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=D(this.sx,-e,e),this.sy=D(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/Ti(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,i=this.wrap.getBoundingClientRect(),a=t===void 0?0:t-i.left-i.width*.5,r=s===void 0?0:s-i.top-i.height*.5;this.zoom=D(o+e,1,5.25),this.sx=a+(this.sx-a)*this.zoom/o,this.sy=r+(this.sy-r)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=Ti(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?mo(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||ls(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),de("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const il={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},De=(n,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+n+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",yi=(n,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+Ht(n)+"</button>",Ao=(n,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+n+"</h2>",es=(n,e)=>'<div class="ledger"><span>'+n+"</span><b>"+e+"</b></div>",al=n=>n.loc.zone==="under"?"地下暗河":mo(n.loc.x,n.loc.z).name,xi=(n,e,t=0,s=1,o=.01)=>'<input aria-label="'+n+'" data-opt="'+n+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',p4=n=>'<div class="small-title">'+n+"</div>",$t=(n,e,t="")=>De(n,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),nl=n=>String(n).padStart(2,"0"),f4=n=>n.chapter>=5?"序章已完结":"序章 · 灰烬",u4=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class m4{constructor(e){this.g=e,this.panels=new l4(e),this.atlas=new d4(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",de("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",de("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;panorama=new Ou;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+hs.length+(e==="prev"?-1:1))%hs.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=de("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+al(e)+"　·　炼气 "+e.level+" 层　·　"+Ja(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?$t("resume","继续游历")+t+$t("new","重新启程"):$t("new","进入石井村")}
      ${$t("tour","十三景巡游")}
      ${$t("options","设　　定")}
      ${$t("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${yi("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",a=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",r=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+De("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+De("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+"</nav>"+(e.prefs.help?'<div class="tour-prompt">'+(s.active?a:r)+"</div>":"")}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+u1()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+yi("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+hs.map((o,i)=>De("tour","<small>"+nl(i+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===i?"<em>当前</em>":""),String(i),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+De("tour-open","前往此景　›","","ink-action")+De("tour-origin","回到取景点","","paper-link")+De("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=de(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const a of this.layer.querySelectorAll(".tour-choice"))a.setAttribute("aria-pressed",String(a===e));const i=hs[t];o.innerHTML='<div class="panorama-title"><strong>'+i.place.name+"</strong><em>"+ci(i.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+nl(t+1)+"　／　13</div><p>"+i.place.desc+"</p></div>",s&&de(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${Ao("暂歇",f4(t)+"　／　"+al(t))}
    <div class="pause-list">
     ${$t("play","继续游历","Esc")}
     ${$t("map","舆　图","M")+$t("pack","行　囊","B")+$t("journal","见　闻","N")}
     ${$t("options","设　定")+$t("manual","操作指南")}
     ${$t("rescue","返回归元阵")}
     ${$t("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${Ja(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${De("minus","−")+De("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${ci(t.hour)}　${ra(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${xe(t,"under")?De("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${ur.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${De("locate",Ht("compass")+"林洛","","chart-link")}${De("focus-goal",Ht("diamond")+"目标","","chart-link")}<span>${Ht("circle")}归元阵</span><span>${Ht("spring")}灵泉</span></div>
      <div class="map-links">${ur.filter(s=>t.circles.includes(s.id)).map(s=>De("warp",Ht("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${p4("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?De("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${u4.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(il).map(s=>De("tab",il[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+u1()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+yi("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=a=>{const r=e2(t,a),c=a==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+Qi(a)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+r.ore+"　铜钱 "+r.copper+"　·　攻击 +4</p>"+De("upgrade","淬炼",a))+"</div>"};o=Ao("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(xe(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=Ao("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+es("修为",t.xp+" / "+(t.level>=10?"圆满":Yi(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+De("grow","打坐升层","","ink-action",t.level>=10||t.xp<Yi(t));else{const i=ci(t.hour)+" "+ra(t.hour)+"　"+co[e.front].name;o=Ao(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+De("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+ec.map(([a,r])=>De("rest",r,String(a),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+ur.filter(a=>a!==s&&t.circles.includes(a.id)).map(a=>De("warp",a.name,a.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":De("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+De("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,a=i&&t.options.length?t.options.map(([r,c])=>De("answer",r,c,"dialog-choice")).join(""):De("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+a+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=ci(e.photoHour)+"　"+ra(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+yi("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${ci(e.photoHour)}　${ra(e.photoHour)}</span>${yi("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${ec.map(([s,o])=>De("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${es("时辰",xi("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${co.map((s,o)=>De("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${es("明暗",xi("light",e.r.atmosphere,.25,2))}
       ${es("视野",xi("fov",e.camera.fov,25,82,1))}
       ${es("距离",xi("zoom",e.camera.range,.68,12))}
       ${es("虚化",xi("lens",e.aperture,0,2.4))}
       ${De("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+De("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${De("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+De("reject","返回")+De("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+Ao("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+De("revive","回到"+Ke[t.last].name+"归元阵")+"</div>";break;case"intro":i='<div id="shadow-line"><b>黑衣人</b>你以为……只有一把剑？</div>'+De("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+Ao("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+es("山川志",t.seen.length+" / 13")+es("破敌",t.victories)+es("游历",Ja(t.elapsed))+"</div>"+De("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}handle(e,t){const s=this.g,o=s.s;switch(de(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const a=this.atlas.chosen;a&&(s.pin(a.id==="pin"?null:a.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+a.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),de('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio?.draw(e,t.s),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=de("#notice");s&&(s.hidden=!0)}}}const Sr=y(),rl=y(),cl=y(),wn=y(),Xt=y(),rs=y(),Io=y(),kn=y(),g1=y(),C0=new He,ll=C0.clone(),po=C0.clone(),uo=C0.clone(),Yo=C0.clone(),hl=C0.clone(),dl=C0.clone(),m2=C0.clone(),Mr=C0.clone(),sn=y(0,-1,0),Ga=y(),jr=y();function b4(n,e,t,s,o){const i=n.b;rl.set(.013*w(o*2.3)-.037*s,.904-.079*t+.008*T(o*3.1),-.025*t),i.hip.position.lerp(rl,e),i.hip.quaternion.slerp(N(-.018,.493,-.039*s),e);for(const a of x0){const r=kt(a),c=r>0,l=i[`thigh${a}`],h=i[`shin${a}`],d=i[`foot${a}`],p=c?-1.071:.099;cl.copy(l.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),wn.set(c?-.021:.004,.11,c?.246:-.242),Xt.subVectors(wn,cl);const f=D(Xt.length(),.13,.854);Xt.normalize(),rs.set(c?.849:-.337,-.05,c?-.563:-1),rs.addScaledVector(Xt,-rs.dot(Xt)).normalize();const u=h.position.length(),g=d.position.length(),m=(f*f+u*u-g*g)/(2*f);Io.copy(Xt).multiplyScalar(m).addScaledVector(rs,ot(H(0,u*u-m*m))),kn.copy(Xt).multiplyScalar(f).sub(Io),po.copy(i.hip.quaternion).invert(),uo.setFromUnitVectors(g1.copy(h.position).normalize(),Io.normalize().applyQuaternion(po)),po.premultiply(m2.copy(uo).invert()),Yo.setFromUnitVectors(g1.copy(d.position).normalize(),kn.normalize().applyQuaternion(po)),hl.copy(Yo).invert().multiply(po).multiply(N(0,p,-.006*r)),l.quaternion.slerp(uo,e),h.quaternion.slerp(Yo,e),d.quaternion.slerp(hl,e)}}function g4(n,e){const t=n.b;Sr.set(0,.144,0),C0.identity();for(const o of[t.scabbard,t.body,t.hip])Sr.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),C0.premultiply(o.quaternion);const s=w(P*e);ll.copy(N(P/2,0,0)),t.weapon.position.copy(Sr).lerp(wn.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*w(2*P*e),t.weapon.position.y+=.431*w(2*P*e),t.weapon.scale.copy(t.scabbard.scale).lerp(wn.set(2.626,1.836,1.74),e),dl.setFromAxisAngle(sn,s*2.21),t.weapon.quaternion.copy(C0).slerp(ll,e).multiply(dl),t.tassel.rotation.set(-.068-.12*w(9*n.animTime)*e,.197*e,.272*w(7*n.animTime)*e)}function v4(n){const e=n.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),n.armed=n.sword=n.airborne=!1,n.speed=n.air=0,n.carry.progress=0,n.movement.reset(),n.action("idle",0),n.pose(0)}function y4(n,e,t,s,o,i,a){const r=n.b;n.armed=!1,n.speed=0,n.airborne=!1,n.guard=0,n.hit=0,n.action("idle",0),n.pose(e,!0);const c=S(.071,.93,s),l=S(.14,.94,s),h=.041*w(t*5.71)+.026*T(t*8.3),d=T(t*2.7);r.root.rotation.set(i*l,0,-a*.413*l),b4(n,l,o,a,t),r.body.quaternion.slerp(N(-.118-.428*o+.018*d,-.429+.253*a,-.142*a),l),r.neck.quaternion.slerp(N(.078+.17*o,-.057*a,.084*a),l),r.head.quaternion.slerp(N(.021+.213*o-.57*i,-.056-.559*a,.183*a+.041*d),l),r.knot.rotation.set(-.264-.791*o+h,.17*a,.053*d),r.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*a,.158*d),r.strap.rotation.set(.41+.21*o+.27*h,a*.44,.201-.29*a);for(const f of x0){const u=kt(f),g=r[`upper${f}`],m=r[`fore${f}`],b=r[`hand${f}`],v=w(s*P),x=o*o;u<0?(Ga.set(-.057-.043*o-.115*v,.237-.041*o+.021*d+.047*v,-.289-.121*o-.042*v),Ga.x-=.061*a,rs.set(-.91,-1,.13),jr.set(.194-.128*o+a*.181,.948-.114*x,-.224-.439*x)):(Ga.set(.104+.237*o+.267*v,.051+.101*o+.077*a+.023*d+.189*v,.229+.207*o-.17*v),rs.set(.786,-.846-.266*o,.391),jr.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const k=H(c,.859*v),z=D(Xt.subVectors(Ga,g.position).length(),.136,.567);Xt.normalize(),rs.addScaledVector(Xt,-Xt.dot(rs)).normalize();const j=(z*z+.303**2-.266**2)/(2*z);Io.copy(Xt).multiplyScalar(j).addScaledVector(rs,ot(H(0,.303**2-j*j))),kn.copy(Xt).multiplyScalar(z).sub(Io),uo.setFromUnitVectors(g1.copy(m.position).normalize(),Io.normalize()),Yo.setFromUnitVectors(sn,kn.normalize().applyQuaternion(po.copy(uo).invert()));const M=Xt.copy(jr).normalize().applyQuaternion(po.copy(uo).multiply(Yo).invert());Mr.setFromUnitVectors(sn,M),Mr.multiply(m2.setFromAxisAngle(sn,u<0?-.432-.41*o:.216)),g.quaternion.slerp(uo,k),m.quaternion.slerp(Yo,k),b.quaternion.slerp(Mr,k)}n.fitSleeves();const p=n.mat.uniforms;p.uGrasp.value.set(.17+.164*o,.162+.74*c),p.uSeal.value=c,p.uSteel.value=c*.68,p.uWisps.value.set(a*.011,.001+.004*o,.004+.019*o),p.uMuscle.value.x=.29*o,p.uFocus.value.set(a*.012,-.0026-.0014*o),r.weapon.parent!==r.root&&r.root.add(r.weapon),n.drape?.solve(n,e,c*o),g4(n,c)}const pl=y(),Ha=y(),qr=y(0,1,0),Po=y(),wi=y(),Tr=y(),x4=n=>Math.hypot(n.x/143,(n.z+34)/136),fl=124;function ul(n,e,t){const s=n.support(e,t);if(!n.limit(e,t)||s<n.water(e,t)-.017||n.blocked(e,t,s+.04,.449,2.07)||is(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=U*o/6;if(W(n.support(e+T(i)*.482,t+w(i)*.482)-s)>.226)return null}return y(e,s,t)}function w4(n,e,t){const s=Ae(e,t),o=Math.ceil(s/.182),i=e.clone();for(let a=0;a<o;a++){i.lerpVectors(e,t,(a+1)/o);const r=n.support(i.x,i.z);if(W(i.y-r)>.29||n.blocked(i.x,i.z,r+.065,.36,1.7))return!1}return!0}function ml(n,e=!1){const t=n.position,s=n.world.land,o=t.clone().addScaledVector(n.ride.velocity,e?0:.197),i=ul(s,o.x,o.z);if(i)return i;for(let a=.61;a<(e?6.11:23.87);a+=.67){const r=Math.ceil(U*a/.8);for(let c=0;c<r;c++){const l=n.camera.yaw+P*Math.ceil(c*.5)*(c%2?-2:2)/r,h=o.x+w(l)*a,d=o.z-T(l)*a,p=ul(s,h,d);if(!(!p||e&&!w4(s,t,p))&&!n.people.all.some(({a:f})=>f.model.visible&&Ae(f.pos,p)<.87))return p}}return null}function k4(n,e,t,s,o,i=2.25){const a=J(42,8+o*1.307);let r=is(n,e,1.72)+i;for(let c=1.27;c<=a;c+=1.32){const l=is(n+t*c,e+s*c,1.576+c*.044)+i,h=S(a,a*.06,c);r=H(r,C(is(n,e,.114),l,h))}return r}class z4{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new Rl;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=l2(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,v4(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=ml(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+Ae(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=H(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=ml(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=Ae(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(qr,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=J(fl,H(o.y+12.3,is(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=ds(s.yaw,Ge(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const a=w(P*D(i/.354));this.form=S(.037,.766,i),s.yaw=this.heading=ds(s.yaw,o.yaw,6.3,t);const r=C(this.target.y,this.high,S(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=r+1.238*w(P*D((i-.138)/.763))-.057*a,s.b.hip.position.y-=.086*a,this.pitch=re(this.pitch,.173*w(P*D(i/1.709)),7.6,t),e.input.lookY||(o.pitch=re(o.pitch,J(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=D(this.elapsed/this.steps),i=S(0,1,o);this.shadow=H(this.shadow,is(C(this.from.x,this.target.x,i),C(this.from.z,this.target.z,i),1.54)+2.34);for(let a=1;a<7;a++){const r=C(i,1,a/7);this.shadow=H(this.shadow,is(C(this.from.x,this.target.x,r),C(this.from.z,this.target.z,r),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=J(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=D(this.elapsed/this.steps);this.form=S(1.01,.637,o);const i=S(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*w(S(.48,.98,o)*P),e.camera.pitch=re(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=re(this.bank,0,5,t),this.boost=re(this.boost,0,9,t),this.pitch=re(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,a=s.pos,r=o.moveX,c=o.moveZ,l=oe(r,c),h=this.age,d=(o.down("run")||o.joyRun)&&l>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=re(this.boost,d?1:0,4.8,t);const p=i.yaw;wi.set(T(p)*r+w(p)*c,0,w(p)*r-T(p)*c);const f=x4(a);if(f>.85){Tr.set(a.x/143,0,(a.z+34)/136).normalize();const _=S(.85,1.023,f),Y=H(0,Tr.dot(wi));wi.addScaledVector(Tr,-Y*_-.47*S(.93,1.06,f))}const u=12.7+this.boost*16.31,g=l>.022?4.23:4.83,m=this.velocity;m.x=re(m.x,u*wi.x,g,t),m.z=re(m.z,u*wi.z,g,t);let b=oe(m.x,m.z);const v=S(.1,6.3,b),x=b>.37?Ge(m.x,-m.z):this.heading,k=D(We(x-this.heading),-.849,.849);this.bank=re(this.bank,D(2.37*k,-1,1)*v,5.75,t),this.heading=s.yaw=ds(this.heading,x,7.97,t);const z=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=D(this.high+z*t*(14.3+this.boost*9.29),-6,fl),z&&(this.high=D(this.high,a.y-7.61,a.y+12));const j=b>.627?m.x/b:0,M=b>.627?m.z/b:0,q=k4(a.x,a.z,j,M,b,2.36),F=is(a.x+m.x*t,a.z+m.z*t,1.531)+1.32,L=H(q,F,this.high+.131*w(h*1.724)+.051*w(h*3.133))-a.y,E=D(L*(L>0?4.17:2.01),-17,25.5);m.y=re(m.y,E,L>0?9.4:5.53,t);const V=a.y+m.y*t,B=S(-.14,1.21,V-F),K=B<1?B:1;a.x+=m.x*t*K,a.z+=m.z*t*K,a.y=V,K<1&&b>2&&(m.x*=1-t*2.536*(1-K),m.z*=1-t*2.536*(1-K)),this.pitch=re(this.pitch,.031+.3*D(m.y/20,-1,1)-.067*v+.013*w(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,a=i.cam;this.age;const r=this.form,c=this.speed,l=D((1.3-a.aspect)/.71),h=s.yaw,d=w(s.pitch),p=T(s.pitch),f=s.range+r*(1.313+c*.715+this.boost*.948)+l*.67,u=C(s.shift*(1-l*.62),.18*l,r);pl.set(T(h),0,w(h)),Po.set(-w(h)*p,-d,T(h)*p),Ha.copy(o.pos).addScaledVector(qr,C(s.lift,1.063,r)).addScaledVector(pl,u-.173*r*this.bank),this.pivot.lerp(Ha,1-Math.exp(-t*17.3)),this.pivot.y=D(this.pivot.y,Ha.y-.36,Ha.y+.36);let g=e.world.c.cameraDistance(this.pivot,Po,f),m=0;if(r>.37){const v=S(.37,.95,r);for(let x=.23;x<g+.19;x+=.227){const k=this.pivot.x+Po.x*x,z=this.pivot.z+Po.z*x,j=(is(k,z,.293)+.55-(this.pivot.y+Po.y*x))/x;if(j>.42){g=J(g,H(.298,x-.34));break}m=H(m,j*v)}}this.chase=J(g,re(this.chase,g,6.29,t)),this.ramp=H(m,re(this.ramp,m,3.28,t));const b=this.chase;a.position.copy(this.pivot).addScaledVector(Po,b),a.position.y+=this.ramp*b,a.lookAt(this.pivot),a.rotateZ(-.057*this.bank*r*e.prefs.shake),a.fov=D(s.fov+l*7+r*(.72*c+this.boost*9.231),27,84),a.updateProjectionMatrix(),a.updateMatrixWorld(),o.opacity=S(.39,1.07,b),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(qr,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:S(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=re(this.speed,D(this.velocity.length()/26),9,t),y4(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const S4="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",M4="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",j4="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",q4="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",bl=/[，。、“”？！…：；]/;class Ln{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let o=0,i=.137;for(let a=0;a<e.length;a++){const r=e[a],c=e[a+1];if(bl.test(r)){i+=r==="…"?.29:r==="。"?.36:r==="，"?.214:.112,o=0;continue}const l=o===0,h=!c||bl.test(c),d=M4.includes(r),p=S4.includes(r),f=h?.94:l?.85:o%3===1?.47:.14,u=(j4.includes(r)?.727:d?.316:p?.526:.47)*(.86+.23*f),g=s*(.143+.061*f+(h?.042:0));this.beats.push({start:i,duration:g,jaw:u,round:p?.68:0,spread:d?.55:0,close:q4.includes(r)?.895:0,swing:f}),i+=g,o++}this.duration=i}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=S(.01,.31,e)*S(t+.33,t-.06,e),this.breath=S(0,.25,e)*S(.76,.27,e);for(const s of this.beats){const o=(e-s.start)/s.duration;if(o<-.56)break;if(o>2)continue;const i=S(-.17,.42,o)*S(1.33,.58,o),a=s.close*S(-.39,.04,o)*S(.39,.08,o);if(this.jaw=H(this.jaw,s.jaw*i),this.round=H(this.round,s.round*S(-.27,.33,o)*S(1.38,.59,o)),this.stretch=H(this.stretch,s.spread*i),a>.06&&(this.stretch=-a),this.beat=H(this.beat,s.swing*w(P*D((o+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const r=e-s.start-s.duration;this.gaze=H(this.gaze,S(-.093,.081,r)*S(.38,.16,r)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=H(this.blink,S(-.01,.049,r)*S(.198,.069,r)))}}this.jaw*=1+J(0,this.stretch),this.stretch=-this.stretch}}function ti(n,e,t,s,o,i){const{b:a,mat:r}=n,c=r.uniforms,{expression:l,phrase:h,beat:d,gaze:p}=t,f=l==="grief"?1:0,u=l==="surprise"?1:0,g=l==="warm"?1:0,m=l==="resolve"?1:0,b=l==="urgent"?1:0,v=l==="concern"?1:0,x=S(.01,u?.143:.36,s),k=x*(.57+.43*h)*(e?1:.56),z=f*S(.13,.61,s)*(1-.46*h),j=e?p:0,M=u*S(1.24,.35,s)*x,q=g*(.71+.29*w(1.5*s)),F=c.uFace.value,R=c.uFocus.value,L=e?o:0;c.uSpeak.value=L,F.x=k*(.58*q-.41*f-.21*v-.42*b-.16*m),F.y=e?t.round:0,F.z=k*(.37*b-.32*m-.19*q-.18*f+.26*v)+.91*M,F.w=e?t.stretch:.13*(v+f)*k;const E=t.breath*(.25+.54*u+.21*f),V=D(z+.31*j+.14*v*k),B=e?d*.027+t.breath*.023:0,K=.013*w(n.animTime*2.13)+.024*w(1.36*s+.4);a.body.rotation.x+=.061*M-.066*z-.064*b*k+.022*E,a.body.rotation.y+=K*k,a.neck.rotation.x+=.046*M-.056*V-B*.38,a.head.rotation.x+=.053*M-.082*V-.028*m*k-B*.64,a.head.rotation.z+=k*(.055*(q+v)-.042*f)+K*.54,a.head.rotation.y+=.044*j-.021*u*k,R.y=D(i*.019-.009*V+.0034*M,-.009,.009),R.x=D(.011*n.look-.005*j+.0028*Math.tanh(9*w(2.51*s+.3)),-.012,.012);const _=e?t.blink:S(.24,.301,s)*S(.43,.33,s)*(.89*f+.8*v);c.uBlink.value=H(c.uBlink.value,_);const Y=e?S(.173,.768,s)*S(2.768,1.25,s)*(.821+.104*w(5*s)):0,se=f+v*.36,A=Y*(.64+.43*g+.68*u),G=Y*(m+b),O=Y*se;a.upperL.rotation.x+=.34*A+.398*G+.187*O,a.upperL.rotation.z-=.107*A+.114*G,a.foreL.rotation.x+=.92*A+.63*G+1.27*O,a.foreL.rotation.y+=.26*A+.223*G+.168*O,a.handL.rotation.z-=.632*A,a.handL.rotation.y+=.544*G-.64*A,c.uGrasp.value.y=D(c.uGrasp.value.y+.32*O-.161*A),n.fitSleeves()}const Lo=y(),Fr=y(),gl=y(),Ar=y(),Pr=y();function vl(n,e){return e.copy(n.pos).addScaledVector(T4,n.model.scale.y*(n.role==="elder"?1.614:1.641))}const T4=y(0,1,0);function yl(n){n.mat.uniforms.uSpeak.value=0,n.mat.uniforms.uFace.value.set(0,0,0,0),n.tilt=0,n.look=0}class F4{direction=y();offset=y();timer=0;jaw=0;line=new Ln;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){yl(e.actor),this.partner&&yl(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:a}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(w(t.yaw),0,-T(t.yaw)),i.normalize();const r=e.r.cam.aspect,c=Ae(s.pos,t.pos),l=D(c*1.063,1.33,2.487)+(o?.206:0);vl(t,Lo);const h=t===e.actor?-1:1;gl.set(-i.z*h,0,i.x*h);let d=-1e5,p=o?1:this.half;const f=D(Ge(.66,c),.32,.749);for(const u of[p,-p])for(const g of[f,f+.24,f+.53,.926,1.211]){Fr.copy(i).multiplyScalar(T(g)).addScaledVector(gl,u*w(g)).normalize();const m=e.world.c.cameraDistance(Lo,Fr,l),b=2.1*J(1,m/l)-W(g-f)*.68-(u===p?0:.47);b<=d||(d=b,this.half=u,this.span=m,a.copy(Fr))}this.height=(o?1.287:t===e.actor?.91:1.012)*H(1,J(1.58,1.15/r)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:a}=e,r=e.talking,c=o.get(r.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=c;const[l,h,d]=r.lines[e.line],p=l==="林洛"?s:c,f=p===s?c:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(h,d));const u=this.timer+=t,g=Ge(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=ds(s.yaw,g,13,t),s.look=.036*w(e.time*.93),this.line.sample(u),this.jaw=re(this.jaw,this.line.jaw,34,t);const m=.019*this.line.beat+.053*w(P*S(0,.37,u))+.017*this.jaw,b=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=D(Ge(b,H(1,Ae(s.pos,c.pos))),-.254,.267)*.86-(p===s?m:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=p===c?m:-s.tilt*.56,c.b.head.rotation.z+=.014*w(u*1.67);for(const F of[s,c])ti(F,F===p,this.line,u,this.jaw,F===s?s.tilt:-s.tilt);this.focus!==p&&this.select(e,p,f),vl(p,Lo);const v=this.span,x=v*(1-.055*S(0,6,e.sceneTime)),k=this.height,z=a.cam,j=z.aspect,M=D((j-.55)/1.16);Ar.copy(Lo).addScaledVector(this.offset,x),Ar.y+=D(this.tilt,-.19,.22)+.014*w(e.time*.83),Pr.copy(Lo).addScaledVector(this.direction,.166*M+.012),Pr.y-=k*(j<1?.194:.173),z.position.copy(Ar),z.fov=D(360/P*Math.atan(k/(2*v)),23,72),z.updateProjectionMatrix(),z.lookAt(Pr),z.updateMatrixWorld();const q=Lo.applyMatrix4(z.matrixWorldInverse);a.displayPass.uniforms.lens.value.set(-q.z-.054,.97),a.uniforms.uPlayer.value.copy(s.pos),a.uniforms.uLantern.value.copy(s.pos),a.uniforms.uLantern.value.y+=.84}}const Lr=y(),b2=y(),A4=y();function Bs(n,e,t,s,o=1,i=0,a=e==="R"?Gt:L1){o<=0||(n.model.worldToLocal(Lr.copy(t)),Lr.sub(b2.copy(a).applyQuaternion(s)),fn(n,e==="R",Lr,s,o,i))}const P4=[new bn("L"),new bn("R")];function xl(n,e,t){if(e<=0)return;const{b:s,model:o}=n,i=n.role==="smith",a=w(P*e),r=i?.479-.073*t:.564-.026*t;s.hip.position.y=C(s.hip.position.y,r,e),s.hip.position.z+=e*(i?.052:.027)+.032*a,s.hip.rotation.y=C(s.hip.rotation.y,i?-.047:.149,e),s.hip.rotation.z+=e*(i?-.038:.062);for(const c of P4){const{d:l}=c,h=!i&&l===-1,d=S(l===1?.05:0,l===1?.962:.889,e),p=C(l*.159,l*(h?.303:i?.202:.164),d),f=i?-.01:.084,u=C(.054*l+f,h?-.389:i?.405-.088*t:.47,d),g=h?.015:-1.299*S(.029,.947,d),m=h?.094:.076,b=.104/o.scale.y+.104*(o.scale.y-1),v=h?b:b*Math.cos(g)-(i?.181:.192)*w(g);c.goal.set(p,v+m*w(P*d),u),c.orient.setFromEuler(new yo(g,-l*(h?.574:.186),l*(h?.006:.113),"YXZ")),c.pole.set(l*(i?.211:h?.664:.208),0,-1).normalize(),c.solve(s,d)}}function _e(n,e,t,s,o=t,i=.87,a=0){const{r,actor:c}=n,l=r.cam,h=s*H(1,1.46/l.aspect);l.position.copy(e),l.fov=D(360/P*Math.atan(.5*h/H(.08,e.distanceTo(t))),16,81),l.updateProjectionMatrix(),l.lookAt(t),a&&l.rotateZ(a),l.updateMatrixWorld();const d=-A4.copy(o).applyMatrix4(l.matrixWorldInverse).z;r.displayPass.uniforms.lens.value.set(d,i),r.uniforms.uPlayer.value.copy(c.pos),r.uniforms.uLantern.value.copy(c.pos),r.uniforms.uLantern.value.y+=.87}const wl=Gt.clone().add(y(0,0,-.362).applyAxisAngle(y(1,0,0),.081)),L4=new He().setFromEuler(new yo(.106,-.71,P/2,"YXZ")).multiply(new He().setFromAxisAngle(y(1,0,0),-.081));class R4{at=y();rotation=new He;grounded=!1;detached=!1;head=y();restore(e){const t=e.people.cast.get("father"),s=t.hammer;this.detached&&t.a.b.handR.add(s),s.position.setScalar(0),s.scale.setScalar(1),s.quaternion.identity(),s.visible=!0,this.detached=this.grounded=!1}fall(e,t){const s=e.people.cast.get("father").hammer;this.detached||(s.updateWorldMatrix(!0,!1),this.at.copy(wl).applyMatrix4(s.matrixWorld),s.getWorldQuaternion(this.rotation).normalize(),e.world.surface.add(s),this.detached=!0);const o=D(t*.744,0,.927),i=this.head.copy(this.at);i.x-=.623*o-.285*o*o,i.z+=.268*o-.113*o*o;const a=e.world.c.sole(i.x,i.z)+.079,r=(Math.sqrt(.14**2+19.62*H(0,this.at.y-a))-.14)/9.81,c=D(o/H(.01,r)),l=H(0,o-r);i.y=this.at.y-.14*o-4.905*o*o,o>=r&&(i.y=a+.031*w(P*D(l/.15))+.005*w(P*D((l-.153)/.072)),!this.grounded&&t<1.38&&e.events.cue("forge",i,.88),this.grounded=!0),s.quaternion.copy(this.rotation).slerp(L4,c),s.rotateZ(.382*w(P*c)+.112*w(47*l)*Math.exp(-l*9)),s.scale.setScalar(C(1.066,1,c)),s.position.copy(i).sub(b2.copy(wl).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion))}}function C4(n){const e=new it,t=4143413,s=11633742,o=14068848,i=[[-37,-11],[-33,-16],[-20,-18],[1,-19],[23,-17],[34,-12],[39,-3],[39,4],[33,13],[25,16],[14,17],[6,17],[3,14],[1,17],[-16,18],[-33,16],[-37,11],[-30,9],[-32,6],[-39,4],[-34,2],[-32,-1],[-37,-3],[-39,-8]],a=(c,l,h=1)=>y(i[c][0]*.001*h,l,i[c][1]*.001*h);for(let c=0;c<i.length;c++){const l=(c+1)%i.length,h=c>15?9470071:5984323;e.panel(a(c,-.0024),a(l,-.0024),a(l,.0024),a(c,.0024),"steel",h);for(const d of[-1,1]){const p=u=>a(u,d*.00358,.954);e.panel(a(c,d*.0024),a(l,d*.0024),p(l),p(c),"metal",h);const f=y(0,d*.00358,0);e.panel(p(c),p(l),f,f,"steel",t,.058,.036),c<15&&e.rod(a(c,d*.00365,.848),a(l,d*.00365,.848),52e-5,51e-5,"bronze",s,5)}}const r=ne(9188);for(const c of[-1,1]){const l=e.frame(0,c*.00365,0,N(c>0?0:P));for(let h=0;h<48;h++){const d=r()*.059-.027,p=(r()-.5)*.026;l.rod(y(d,0,p),y(d-.0016-.006*r(),0,p-.0019*r()),11e-5,4e-5,"metal",X(8546393,.24+r()*.69),4)}l.ring(.011,0,0,.0118,.0118,79e-5,"bronze",s,35,6),l.ring(.011,0,0,.0099,.0099,42e-5,"bronze",o,31,5),l.ring(.03,0,0,.00361,.00361,.00113,"metal",9863529,17,5),l.ball(.03,0,0,.0027,41e-5,.0027,"metal",1382176,9);for(const h of[-1,1]){const d=(p,f)=>y(p*.001,44e-6,f*.001*h);l.tube([d(19,6),d(15,3.3),d(14.3,0),d(10,3.2),d(7,1.6),d(1,1),d(-7,4),d(-14,4),d(-18,11),d(-23,9),d(-29,11)],[37e-5,78e-5,.0012,.00114,91e-5,.001,86e-5,71e-5,8e-4,54e-5,37e-5],"bronze",o,6),l.tube([d(9,2.7),d(9,6),d(12.3,7),d(13,5.3)],65e-5,"bronze",s,5),l.tube([d(-11,4),d(-18,1),d(-21,4),d(-28,5)],49e-5,"bronze",s,5),l.tube([d(-4,4),d(-6,9.2),d(-12,12)],68e-5,"bronze",s,5)}}return e.finish(n.r,n.world.surface,"旧铁片 · 根纹")}const ki=y(0,1,0),g2=y(.031,-.086,.005),v2=y(-.029,-.085,.005),Ts=.572,D4=new Ut().makeBasis(y(0,0,-1),y(-1,0,0),y(0,1,0)),kl=new He().setFromRotationMatrix(D4),zl=n=>n.socket("head",y(0,.058,-.097)),Rr=(n,e,t)=>N(n,e).multiply(N(0,-P/2+t));function Ua(n){n.action("idle",0),n.look=n.tilt=0,n.speed=0,n.walk=0,n.movement.reset(),n.pose(0)}function Cr(n,e,t,s,o){Bs(n,e,t,s,o,.24,e==="L"?g2:v2);const i=n.b[`hand${e}`].quaternion,a=n.b[`fore${e}`].quaternion,r=We(2*Math.atan2(i.y,i.w)),c=N(0,D(r,-2.1,2.1)*.84*o);a.multiply(c),i.premultiply(c.invert())}class E4{origin=y();headYaw=0;guideYaw=0;stamp=-1;clock=0;mouth=0;voice=new Ln;piece;donor=y();receiver=y();spin=new He;turned=new He;active=!1;start(e){if(this.active=e.talking?.who==="guide"&&e.s.chapter===4,!this.active)return;const t=e.actor,s=e.people.get("guide");this.origin.copy(t.pos),this.headYaw=t.yaw,this.guideYaw=s.yaw,this.piece||(this.piece=C4(e)),this.stamp=-1,this.piece.visible=!1;const o=s.pos.x+w(Ts)*1.046,i=s.pos.z-T(Ts)*1.046;t.pos.set(o,e.world.c.support(o,i),i),t.yaw=Ts-P,s.yaw=Ts,Ua(t),Ua(s)}end(e){if(!this.active)return;this.active=!1;const t=e.actor,s=e.people.get("guide");this.piece.visible=!1,t.pos.copy(this.origin),t.yaw=this.headYaw,s.yaw=this.guideYaw,Ua(t),Ua(s),s.mat.uniforms.uSpeak.value=0,s.mat.uniforms.uFace.value.setScalar(0)}frame(e,t){const s=e.actor,o=e.people.get("guide"),i=e.line,[a,r,c]=e.talking.lines[i],l=a==="林洛";i!==this.stamp&&(this.stamp=i,this.clock=this.mouth=0,this.voice.begin(r,c));const h=this.clock+=t;this.voice.sample(h),this.mouth=re(this.mouth,this.voice.jaw,34,t);const d=(se,A,G)=>y(se*T(Ts)+G*w(Ts),A,se*w(Ts)-G*T(Ts)).add(o.pos),p=i===2?S(2.73,3.76,h):i>=3?1:0,f=i<3?0:i===3?h:4.7+h,u=S(0,.959,f),g=S(.308,1.16,f),m=S(1.38,1.657,f),b=S(1.634,2.338,f),v=S(1.831,2.644,f),x=S(2.033,3.154,f),k=i===4?S(.76,2.09,h):0,z=i===0?.082*(1-S(.46,1.27,h)):0,j=S(.217,.873,f);o.tilt=-.053-.236*p+.21*v,o.look=-.137*p+.143*v;const M=i===4?S(1.93,3.21,h):0;s.tilt=.019-z-.425*j+.041*x-.059*k+.286*M,s.look=.102*j-.131*x+.03*M,o.pose(t,!0),s.pose(t,!0),ti(o,!l,this.voice,h,this.mouth,o.tilt),ti(s,l,this.voice,h,this.mouth,s.tilt),o.b.body.rotation.y-=p*.103*(1-v),o.b.body.rotation.x-=.052*u*(1-v),s.b.body.rotation.y+=.131*j-.061*x,s.b.body.rotation.x-=.083*j+.061*k,s.b.neck.rotation.x-=.075*j,s.b.head.rotation.z+=.029*x,i===4&&(s.mat.uniforms.uFace.value.x-=.2+.16*k);const q=S(1.112,1.512,f),F=d(-.125+.006*q,1.258-.016*q+.0018*w(5.7*f),.517+.009*q),R=d(-.145-.061*b,1.154+.112*b,.226+.105*b).lerp(F,u*(1-b));R.y+=.067*w(u*P)+.071*w(P*b)+.019*(1-q)*u;const L=d(-.215,1.019,.764).lerp(F,g);L.y-=.057*w(P*g)+.019*(1-q)*g;const E=w(f*2.864);L.lerp(d(-.072+.095*k+.004*E,1.344+.019*k+.006*w(2.53*f+.6),.707+.113*k+.003*E),x);const V=(.351+.042*E+.019*w(4.13*f))*x+.753*k,B=Rr(1.161+.421*u-.496*b,-.247+.084*u,-.58*(1-u)-.413*b),K=Rr(1.349+.146*g+.353*x+.782*k,.173+.298*x+.217*k,V);Cr(o,"L",R,B,p*(1-v)),Cr(s,"R",L,K,g),o.mat.uniforms.uGrasp.value.y=C(o.mat.uniforms.uGrasp.value.y,.79-.668*S(.973,1.531,f),p),s.mat.uniforms.uGrasp.value.x=C(s.mat.uniforms.uGrasp.value.x,.034+(.129+.023*E)*x+.735*k,g);const _=S(.866,1.146,f)*S(2.316,1.77,f);if(s.mat.uniforms.uPresent.value.x=_*.589+.13*x*(1-k),o.mat.uniforms.uPresent.value.y=_*.789,i===4){const se=S(.221,1.877,h),A=L.clone().add(d(-.013+.057*(1-k),-.05+.023*k,-.066-.137*(1-k)).sub(o.pos)),G=Rr(1.864+.388*k,-.855-.579*k,.385+.954*k);Cr(s,"L",A,G,se),s.mat.uniforms.uGrasp.value.y=C(.21,.38,se),s.mat.uniforms.uBlink.value=Math.max(s.mat.uniforms.uBlink.value,S(1.18,1.52,h)*S(2.137,1.765,h)*.881)}s.finishPose(t),o.finishPose(t);const Y=this.piece;Y.visible=p>.228,o.socket("handL",this.donor.copy(g2)),s.socket("handR",this.receiver.copy(v2)),Y.position.copy(this.donor).lerp(this.receiver,m),o.b.handL.getWorldQuaternion(this.spin).multiply(kl),s.b.handR.getWorldQuaternion(this.turned).multiply(kl).multiply(N(0,P)),Y.quaternion.copy(this.spin).slerp(this.turned,m),i===3&&h>=1.53&&h-t<1.53&&e.events.cue("take",Y.position,.47),this.camera(e,d,h,zl(o),zl(s),Y.position)}camera(e,t,s,o,i,a){const r=e.line,c=S(0,4.61,s);if(r===0){const l=t(-1.696+.41*c,1.614-.08*c,1.79-.13*c),h=o.clone().lerp(i,.218-.106*c).addScaledVector(ki,-.142);_e(e,l,h,1.157-.235*c,o,.89)}else if(r===1){const l=t(-.738+.124*c,1.72-.128*c,-.288+.141*c),h=i.clone().lerp(o,.137).addScaledVector(ki,-.101);_e(e,l,h,.747-.086*c,i,1.084)}else if(r===2||r===3&&s<.679||r===3&&s>4.773){const l=r===2?c:r===3&&s>4.773?1-S(4.78,9.4,s):1,h=t(-.712+.103*l,1.576+.012*l,1.372-.164*l),d=r===3&&s<.679?S(0,.723,s):0,p=o.clone().lerp(i,.066).addScaledVector(ki,-.081-.157*d);_e(e,h,p,.793-.078*l+.211*d,o,.972)}else if(r===3){const l=S(1.763,3.464,s),h=t(-.656+.341*l,1.548+.305*l,.719+.368*l),d=a.clone().addScaledVector(ki,-.043+.033*l);_e(e,h,d,.462-.198*l,a,1.071,.017*w(P*l))}else{const l=t(-.74+.182*c,1.425+.19*c,-.227+.118*c),h=i.clone().lerp(a,.291-.116*c);h.addScaledVector(ki,-.047),_e(e,l,h,.782-.132*c,i,.921)}}}const B4=y(),V4=y(0,1,0),G4=y(0,0,-1),Fs=y(),Wa=y(),Sl=y(),Dr=y(),Er=new He,Ml=new He,H4=new Ut,Br=n=>n.socket("head",y(0,.055,-.099)),ts=(n,e,t)=>y(n,e,t).add(l0);class U4{origin=y();yaw=0;stamp=-1;mouth=0;clock=0;text=new Ln;memory=!1;loose=!1;beats=0;active=!1;start(e){const{actor:t,talking:s}=e;this.memory=s?.who==="memory",this.active=this.memory||s?.who==="father"&&e.s.chapter===2,this.active&&(this.origin.copy(t.pos),this.yaw=t.yaw,this.stamp=-1,this.loose=!1,this.beats=0,t.tilt=t.look=0,t.movement.reset(),t.action("idle",0),t.pose(0),this.memory&&(e.people.billet.visible=!1))}end(e){if(!this.active)return;const{actor:t,people:s}=e,o=s.get("father");if(this.active=!1,t.pos.copy(this.origin),t.yaw=this.yaw,t.look=t.tilt=0,this.loose){const i=t.b;i.scabbard.add(i.weapon),i.weapon.position.set(0,.144,0),i.weapon.scale.setScalar(1),i.weapon.quaternion.identity(),this.loose=!1}s.billet.visible=!0,t.mat.uniforms.uWeld.value.w=0,t.movement.reset(),t.pose(0),o.workWeight=0,o.tilt=o.look=0,o.action("idle",0),o.pose(0)}frame(e,t){const[s,o,i]=e.talking.lines[e.line];this.stamp!==e.line&&(this.stamp=e.line,this.clock=this.mouth=0,this.text.begin(o,i)),this.clock+=t,this.text.sample(this.clock),this.mouth=re(this.mouth,this.text.jaw,34,t),this.memory?this.embers(e,t):this.repair(e,t,s==="林洛")}emote(e,t){ti(e,t,this.text,this.clock,this.mouth,e.tilt)}embers(e,t){const{actor:s,line:o}=e,i=s.b,a=this.clock,r=S(0,4.5,a),c=o===0?S(.29,2.454,a):1,l=o===0?0:o===1?S(.04,1.96,a):1,h=o===2?S(.224,2.81,a):0,d=.014*w(a*2.75),p=S(1.3,2.17,a);s.pos.set(10.309,e.world.land.support(10.309,-6.121),-6.121),s.yaw=.653,s.look=-.027+.07*c,s.tilt=-.107-.241*c,s.action("idle",0),s.pose(t,!0),this.emote(s,!0),i.body.rotation.x-=.138*c+.066*l+.051*h,i.body.rotation.y+=.096*c,i.neck.rotation.x-=.051*h,i.head.rotation.z+=.048*h,i.head.rotation.x+=.04*l-.094*h+d,s.mat.uniforms.uFace.value.x-=.213*h,s.mat.uniforms.uBlink.value=H(s.mat.uniforms.uBlink.value,h*.686);const f=w(P*l),u=l*.029+.01*h,g=fo.clone().add(y(-.031+u,.004+.104*f+.002*d,.026-u*.846));Bs(s,"R",g,N(.507+.362*f,-.163-.054*l,-.127-.151*l),l,.17),s.mat.uniforms.uGrasp.value.x=.19+.576*S(.654,1,l)-.127*h,s.finishPose(t);const m=Br(s);if(o===0){const b=ts(-2.971+.38*r,1.269-.145*r,2.937-.642*r),v=m.clone().lerp(l0,.386);_e(e,b,v.clone().add(y(.065,-.117,0)),2.473-.345*r,v,.49),a>=.813&&a-t<.813&&e.events.cue("forge",l0,.298)}else if(o===1){const b=fo.clone().add(y(.802-.122*r,.356+.051*r,.888-.267*r)),v=fo.clone().add(y(-.062+.078*l,.033+.068*f,.016));_e(e,b,v.clone().add(y(-.083*(1-l),-.018+.034*l,0)),.59-.146*p,v,1.05),a>=1.724&&a-t<1.724&&e.events.cue("take",fo,.29)}else{const b=m.clone().add(y(.557+.194*r,.067-.301*r,-1.517+.246*r)),v=m.clone().add(y(.153,-.062+.012*h,-.029));_e(e,b,v,.812-.171*r,m,1.02)}}placeBlade(e,t,s,o=0){const i=e.actor,a=i.b;this.loose||(i.model.add(a.weapon),e.people.billet.visible=!1,this.loose=!0),Wa.copy(s).normalize().negate(),Dr.crossVectors(Wa,V4).normalize(),Sl.crossVectors(Dr,Wa),Ml.setFromRotationMatrix(H4.makeBasis(Dr,Wa,Sl)),a.weapon.position.copy(i.model.worldToLocal(B4.copy(t))),a.weapon.quaternion.copy(i.model.quaternion).invert().multiply(Ml),a.weapon.scale.setScalar(1),i.carry.tassel(i,0),i.mat.uniforms.uSteel.value=0,i.mat.uniforms.uWeld.value.set(l0.x,l0.y,l0.z,o)}repair(e,t,s){const{actor:o,line:i}=e,a=this.clock,r=e.people.get("father"),c=S(0,3.84,a),l=i===3?S(.136,.793,a):0,h=i===2||i===3,d=i===4,p=i===1?S(1.688,3.287,a):0,f=i===1?S(.44,1.638,a):i>=2?1:0;r.model.visible=!0;const u=d?10.131:9.977,g=d?-6.066:-6.415;o.pos.set(u,e.world.land.support(u,g),g),o.yaw=d?1.39:1.689,o.look=d?-.38:-.193+.962*l,o.tilt=.042-.305*f+.337*l,o.action("idle",0),o.pose(t,!0),this.emote(o,s),o.b.body.rotation.y+=.473*l,o.b.body.rotation.x-=.054*f-.12*l,o.b.foreL.rotation.x+=.519*l;const m=D((a-.194)/1.389,0,1.956);let b=i===2?C(m%1,.482,S(1.553,1.933,m)):i===3?.482:0;const v=i===2&&this.beats<2&&m>=this.beats+Uo;if(v&&(b=Uo),r.workWeight=h?1:p,r.yaw=h?.205:d?-.416:C(-1.199,.205,p),r.look=d?.638:h?.076+.294*l:.137-.143*p,r.tilt=h?.251*l:-.042,r.action("work",b),r.pose(t),this.emote(r,!s),r.b.neck.rotation.x+=.153*l,r.workWeight>0&&wh(r),v&&(this.beats++,e.events.cue("forge",l0.clone(),1,r)),h){Fs.copy(l0).addScaledVector(hn,.558),Fs.y-=.009;const z=i===2?1-.165*S(.861,1.47,a)-.835*S(2.248,3.953,a):0;this.placeBlade(e,Fs,hn.clone().negate(),z)}else d&&this.receipt(e,r,a);r.finishPose(t),o.finishPose(t);const x=Br(o),k=Br(r);if(i===0){const z=ts(-.032+.134*c,.58+.107*c,-.915-.133*c);_e(e,z,x.clone().add(y(.229,-.154,.023)),1.082-.11*c,x,.923)}else if(i===1){const z=ts(-1.713+.487*c,.65-.097*c,-.47+.018*c);_e(e,z,k.clone().add(y(-.091,-.133,-.107)),.967+.109*c,k,.941)}else if(i===2&&a<3.283){const z=S(0,3.317,a),j=ts(-.037,.045-.038*z,.012),M=ts(.448+.131*z,.509+.212*z,-.951+.357*z);_e(e,M,j,.638-.261*z,l0,.917)}else if(i===2){const z=ts(-1.398,.799-.117*c,-.587);_e(e,z,k.clone().add(y(0,-.091,-.133)),.771,k,1.06)}else if(i===3){const z=ts(-.353,.74+.128*l,-.75+.11*l);_e(e,z,x.clone().add(y(.135,-.088,.057-.212*l)),.777-.01*c,x,.92)}else if(a<1.946){const z=o.socket("weapon"),j=ts(-.502,.286+.352*c,-.454+.106*c);_e(e,j,z.clone().add(y(.16,-.014,.026)),.682+.117*c,z,1.06)}else{const z=ts(-2.122+.396*c,.773-.148*c,-.217);_e(e,z,k.clone().add(y(-.064,-.097,-.137)),.881,k,.873)}}receipt(e,t,s){const o=e.actor,i=S(.186,1.239,s),a=S(1.297,2.218,s),r=S(1.764,3.134,s),c=.041*w(P*i);Fs.set(10.369-.097*r,13.189+.026*i+.037*r+c,-6.354-.068*r);const l=y(.948,.174+.206*r,-.227-.344*r).normalize();this.placeBlade(e,Fs,l);const h=Fs.clone().addScaledVector(l,.441);h.y-=.03+.176*a,Bs(t,"L",h,N(.032,1.427,1.518),1-a,.374),t.mat.uniforms.uGrasp.value.y=.057+.11*a;const d=l.clone().applyQuaternion(Er.copy(o.model.quaternion).invert());Er.setFromUnitVectors(G4,d).multiply(N(0,0,-1.471-.126*r)),Bs(o,"R",Fs,Er,i,1.997),o.mat.uniforms.uGrasp.value.x=.13+.87*S(.881,1.28,s),this.beats<3&&i>=1&&(this.beats=3,e.events.cue("draw",Fs.clone(),.45,o))}}const y2=7.26,zi=3.53,jl=4.229,W4=y(0,0,-1),O4=y(),Vr=y(),N4=y(),Q4=new He,I4=N(P/2),Ro=(n,e,t,s)=>S(e,t,n)*S(s,t,n);class Y4{center=y();text=new Ln;hammer=new R4;mouth=0;last=-1;clock=0;frameFocus=y();place=(e,t,s)=>y(e,t,s).add(this.center);start(e){const{actor:t}=e;this.center.set(1.24,e.world.c.support(1.24,-104.27),-104.27),this.last=-1,this.clock=this.mouth=0,this.hammer.restore(e),t.armed=!1,t.look=t.tilt=0,t.pose(0);const s=e.battle.all.find(i=>i.boss).a;s.armed=!0,s.hit=0,s.speed=s.guard=0,s.opacity=1,s.look=s.tilt=0,s.action("idle",0),s.pose(0);const o=e.people.get("father");o.workWeight=0,o.hit=0,o.tilt=o.look=0,o.speed=0,o.action("idle",0),o.pose(0)}finish(e){const t=e.people.get("father"),s=e.battle.all.find(a=>a.boss).a;this.hammer.restore(e),s.model.visible=!1,s.opacity=1,s.hit=0,s.steel=0;const o=Ke.father;t.pos.set(o.x,e.world.land.support(o.x,o.z),o.z),t.model.visible=!1,t.yaw=o.yaw,t.action("idle",0),t.hit=0,t.opacity=1,t.speed=0,t.pose(0);const i=e.actor;i.tilt=i.look=0,i.action("idle",0),i.movement.reset(),i.pose(0),e.r.displayPass.uniforms.lens.value.set(0,0),this.last=-1}shadow(e,t,s,o){const i=e.battle.all.find(b=>b.boss).a,a=i.b;if(i.model.visible=s<4.93,!i.model.visible)return;const r=S(.01,.71,s),c=S(2.29,zi,s),l=S(1.39,2.77,s),h=S(2.931,zi,s)*S(4.59,3.821,s),d=S(2.397,3.48,s),p=Ro(s,2.33,3.58,4.63);i.pos.copy(this.place(.344-.081*c,-.013,-2.65+d*.82)),i.yaw=P+.051,i.opacity=(.69+.31*r)*S(4.914,3.826,s),i.steel=.132,i.armed=!0,i.action("lunge",.093+.317*h),i.pose(t),a.body.rotation.set(-.137-.16*p,.153-.413*h,-.053-.056*p),a.hip.position.y=.847+.079*r-.061*c,a.neck.rotation.set(-.142+.198*r,.046,0),a.head.rotation.set(-.164+.256*r+.086*p,.034-.069*l,.117-.111*l),a.upperL.rotation.set(-.19-.465*h,-.344,-.365-.7*h),a.foreL.rotation.set(.32+.324*l,.061,-.209);const f=i.model.worldToLocal(O4.copy(o)),u=N4.set(.473-.084*l,1.148+.264*l,-.156+.038*l);Vr.subVectors(f,u).normalize();const g=h*(f.distanceTo(u)-1.11);u.addScaledVector(Vr,g);const m=Q4.setFromUnitVectors(W4,Vr);Bs(i,"R",i.model.localToWorld(u),m,1,.92),a.weapon.quaternion.copy(I4),a.weapon.position.copy(Gt),i.mat.uniforms.uGrasp.value.set(1,.531),i.mat.uniforms.uFace.value.set(-.398,0,-.476,.161),i.mat.uniforms.uFocus.value.set(-.001,-.001-.005*p),i.mat.uniforms.uBlink.value*=.23,s>=2.619&&s-t<2.619&&e.events.cue("strong",i.pos,.89,i),s>=zi&&s-t<zi&&(e.events.cue("impact",o,.976),e.events.cue("clash",o,.802)),s>=4.212&&s-t<4.212&&e.events.cue("fall",i.socket("body",y(0,.307,.04)),.83)}actors(e,t,s){const o=e.actor,i=e.people.get("father");e.people.get("guide").model.visible=!1;const a=S(1.571,3.416,s),r=S(2.49,3.482,s),c=Ro(s,zi,3.799,4.86),l=S(3.527,4.416,s),h=S(1.441,1.994,s)*S(3.471,3.059,s),d=Ro(s,1.137,2.29,3.928),p=S(4.51,6.478,s),f=S(4.741,6.598,s),u=S(6.221,7.26,s),g=S(3.74,4.524,s),m=this.place;i.model.visible=!0,i.opacity=1,i.workWeight=0;const b=C(-4.965,0,a);i.pos.copy(m(b+.073*l,0,C(-.172,0,a)+.071*l-.012*u)),i.yaw=P/2+r*1.213+.122*l,i.speed=h*3.971,i.drive=1,i.side=0,i.tilt=0,i.look=0,i.action("idle",0),i.pose(t,!0);const v=i.b.body;xl(i,p,u),v.rotation.x-=.097*h+.104*r-.134*c+.053*p,v.rotation.y+=-.159*r+.157*p,v.rotation.z+=.106*c-.068*p,i.b.neck.rotation.x+=.067*r-.04*c,i.b.head.rotation.x+=.048*r-.044*p-.199*c+.183*u,i.b.head.rotation.z+=.068*c+.076*p,i.b.upperL.rotation.x+=.58*r,i.b.foreL.rotation.x+=.379*r,i.b.upperR.rotation.z+=.246*r,i.b.foreR.rotation.x+=.054*r,i.mat.uniforms.uGrasp.value.set(C(.971,.19,S(4.08,4.306,s)),.143),i.mat.uniforms.uFace.value.set(-.31*h-.6*c,.42*c,.283*r-.52*p,.12*u),i.mat.uniforms.uSpeak.value=.449*c+.124*l,i.mat.uniforms.uBlink.value=H(i.mat.uniforms.uBlink.value,.922*c),o.pos.copy(m(.368+.092*d-.047*g,0,1.12-.278*r-.271*g-.067*p)),o.yaw=-.159-.292*r-.073*p,o.tilt=0,o.look=0,o.action("idle",0),o.pose(t,!0),xl(o,f,u),o.b.body.rotation.x+=.065*d+.098*c-.136*g-.075*p,o.b.body.rotation.y-=.137*d,o.b.head.rotation.x+=.03*d-.067*l-.037*p,o.b.head.rotation.y+=.085*r-.075*p,o.b.foreL.rotation.x+=.263*d+.233*c,o.b.upperR.rotation.z+=.124*d,o.mat.uniforms.uFace.value.set(-.477*l,.131*c,.82*d+.624*l,-.14*g),o.mat.uniforms.uSpeak.value=.125*d+.323*l+.177*c,o.mat.uniforms.uBlink.value=H(o.mat.uniforms.uBlink.value,.53*c);const x=S(3.222,3.802,s);this.contact(o,i,x,g,S(3.826,4.703,s)),i.finishPose(t),o.finishPose(t),s>=jl&&this.hammer.fall(e,s-jl),this.shadow(e,t,s,i.socket("body",y(.005,.154,.116))),s>=5.88&&s-t<5.88&&e.events.cue("land",i.pos,.478);for(const k of[1.98,2.313,2.633,2.93,3.238])s>=k&&s-t<k&&e.events.cue("step",i.pos,.865)}contact(e,t,s,o,i,a=0){Bs(t,"L",e.socket("body",y(.14-.061*a,.251-.257*a,-.116-.033*a)),N(1.58-.407*a,-.451,.289),s,.186),Bs(e,"R",t.socket("upperL",y(.081,-.156,-.017)),N(1.79,.166,-.018),i,.214),Bs(e,"L",t.socket("upperR",y(.068,-.112,-.104)),N(1.283,.418,.544),o,.139),e.mat.uniforms.uGrasp.value.set(.21+.131*i,.21+.091*o),t.mat.uniforms.uGrasp.value.y=.116+s*.193*(1-a)}frame(e,t){const{actor:s,sceneTime:o}=e,i=e.people.get("father"),a=e.battle.all.find(f=>f.boss).a;this.actors(e,t,o);const r=this.place,c=Ro(o,3.524,3.581,3.856)*e.prefs.shake,l=Ro(o,1.616,1.739,1.827),h=a.socket("head",y(0,.05,-.089)),d=s.socket("head",y(0,.043,-.094)),p=document.getElementById("shadow-line");if(p&&(p.style.opacity=String(S(.155,.487,o)*S(2.797,2.39,o))),o<1.724){const f=S(0,1.88,o),u=r(1.38-.271*f,1.69+.025*f,-1.03-.131*f),g=h.clone().add(y(.102,-.093,.02));_e(e,u,g,.804-.262*f,h,1.1,-.016)}else if(o<2.57){s.mat.uniforms.uBlink.value=H(s.mat.uniforms.uBlink.value,l*.85);const f=r(1.31+.046*o,1.619,-.466);_e(e,f,d.clone().add(y(-.015,-.047,-.118)),.564,d,1.06)}else if(o<3.138){const f=S(2.52,3.26,o);_e(e,r(3.721-.401*f,1.241+.082*f,2.11-.51*f),r(-.537+.397*f,1.043,-.204),2.531-.308*f,i.socket("body"),.48,.013*f)}else if(o<4.412){const f=S(3.221,4.53,o),u=i.socket("body",y(0,.183,.087)),g=r(2.176-.241*f,1.287+.241*f,-.791+.358*f),m=u.clone().add(y(0,.076+.062*f+.021*c*T(87*o),.068*f-.154));_e(e,g,m,1.229+.018*f,u,.917,.018+.015*c*w(o*92))}else if(o<5.339){const f=this.hammer.head,u=S(4.325,5.439,o);_e(e,r(-1.756+.054*u,.326,.764-.097*u),f.clone().add(y(.077,.078-.031*u,-.067)),.74-.157*u,f,1.197)}else{const f=S(5.231,7.53,o),u=this.frameFocus.lerpVectors(i.socket("head"),d,.5),g=r(-2.09+.36*f,1.327-.353*f,1.353-.216*f);_e(e,g,u.clone().add(y(.024,-.21+.068*f,0)),1.395-.366*f,u,.827)}}lines(e,t){const{actor:s,line:o}=e,[i,a,r]=e.talking.lines[o],c=e.people.get("father");o!==this.last&&(this.clock=0,this.mouth=0,this.last=o,this.text.begin(a,r));const l=this.clock+=t,h=i==="林洛";this.text.sample(l),this.mouth=re(this.mouth,this.text.jaw,34,t);const d=o===2?S(this.text.duration-.32,this.text.duration+.74,l):0;this.actors(e,t,y2+1),ti(c,!h,this.text,l,this.mouth,.083),ti(s,h,this.text,l,this.mouth,-.083);const p=Ro(l,0,.308,.794),f=w(l*3.42)*.031;s.b.head.rotation.x-=.042+.167*d,s.b.neck.rotation.x-=.085*d,s.b.head.rotation.y+=.024*d,s.mat.uniforms.uFace.value.x-=.234,c.b.head.rotation.x+=.074+.086*p-.526*d+f,c.b.head.rotation.z+=.064+.112*d,c.mat.uniforms.uBlink.value=H(c.mat.uniforms.uBlink.value,.21+.79*d),this.contact(s,c,1,1,1,S(.12,1,d)),s.finishPose(t,!0),c.finishPose(t,!0);const u=S(0,3,l),g=this.place;if(h){const m=s.socket("head",y(0,.048,-.108)),b=m.clone().add(y(-.052,-.036,-.112));_e(e,g(-1.266+.136*u,1.332,-.526),b,.753-.066*u,m,.937)}else{const m=c.socket("head",y(0,.044,-.108)),b=o===1?g(-.856+.097*u,1.243-.104*u,1.436):g(-.712+.15*u,1.161,1.218-.177*u),v=m.clone().add(y(.069,-.046-.047*d,.071-.023*u));_e(e,b,v,o===1?.753:.614-.036*u,m,1.17,-.027*d)}}}const ql=n=>(n+24)%24,$4=(n,e)=>W(We(n-e));class K4{constructor(e){this.r=e;const t=this.world=new rp(e),s=this.actor=new Zi(e,e.root,"hero","林洛"),o=this.input=new Uf(e.gl.domElement),i=this.camera=new Kh(e,s,t.land),a=this.events;this.ride=new z4(e),this.people=new Kf(e,t,a),this.markers=new ou(e,t),this.battle=new du(e,e.root,s,t.land,o,i,this.s,this.prefs,a),this.hud=new bu(e,o,this.battle,this.prefs,a),this.fx=new Bu(this),this.ui=new m4(this),this.audio=new Wu(this),a.onSignal=r=>{this.fx.signal(r),this.audio.signal(r)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=r=>this.key(r),a.onDeath=()=>this.lost(),a.onBoss=()=>{ft(this.s.flags,"atGate"),this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},a.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;dialogue=new F4;farewell=new Y4;hearth=new U4;witness=new E4;ride;world;actor;camera;input;events=new iu;people;markers;s=Za();saved=Of();prefs=Nf();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=Ke.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return g3(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*Nr),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,o2(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=Ke[e]||Ke.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;s2(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="talk"&&e!=="talk"&&(this.hearth.end(this),this.witness.end(this),this.dialogue.end(this)),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){(this.mode==="intro"||this.talking?.who==="ashes")&&this.farewell.finish(this),this.hearth.end(this),this.witness.end(this),this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+hs.length)%hs.length,s=hs[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=Za();o.seen=$e.map(i=>i.id),o.cleared=U1.map(i=>i.id),o.opened=k0.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):Za();if(this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&t.chapter===4&&xe(t,"atGate")){this.bossScene();return}e&&this.events.tip("重返 · "+(this.zone==="under"?"地下暗河":mo(this.position.x,this.position.z).name))}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,a=this.battle;let r=e.x,c=e.z;(!o.limit(r,c)||o.blocked(r,c,o.support(r,c)+.16,.241,1.46))&&(r=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=a.c=o,a.zone=e.zone,i.floor=o.sole,i.yaw=t,i.pos.set(r,o.support(r,c),c),i.stepLift=[0,0],this.s.loc={x:r,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&Ae(i.pos,this.s.pin)<3.55&&(this.s.pin=null),a.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode!=="travel"){if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(){this.sceneTime>.388&&this.transitioning&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),this.sceneTime>=1.11&&(this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=Ke[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=Rt(e),e.mp=h0(e),e.doses=Li(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||xe(e,t)),this.battle.energy=fs(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=ql(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=Yi(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=Rt(e),e.mp=h0(e),this.battle.energy=fs(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=e2(t,e);if(!(e==="river"&&!xe(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=Qi(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!xe(this.s,"riverSword")||(this.s.weapon=e,this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(ft(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=Bt.find(i=>i.token===e.id);e.id==="valleyBox"?(ft(t.flags,"cup"),t.doses=Li(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;ft(t.flags,e.id);const s=gn(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&Ae(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(ft(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=gu(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.hearth.start(this),this.witness.start(this),this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;this.hearth.end(this),this.witness.end(this);const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=gn(s)>=3?2:1,s.target="main",s.pin=null,ft(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=J(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!xe(s,"salve")&&s.herbs>=3?(s.herbs-=3,ft(s.flags,"salve"),s.xp+=57,s.doses=Li(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(ft(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&xe(s,"answer")&&!xe(s,"letterDone")?(ft(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(ft(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(ft(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(ft(s.flags,"record"),xe(s,"riverSword")||(s.target="spring")),t==="memory"&&!xe(s,"ember")&&(ft(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&(this.farewell.finish(this),s.flags=s.flags.filter(i=>i!=="atGate"),this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0)),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(Ke.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&Ae(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let a,r=1/0;for(const c of k0){if(c.zone!==this.zone||!Ji(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||i&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=Ae(s,c);if(l>c.range||W(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=$4(Ge(c.x-s.x,s.z-c.z),this.camera.heading);let d=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(d-=.84),c.kind==="forge"&&e.chapter>=4&&(d-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(d-=.73),c.kind==="ember"&&xe(e,"ember")&&(d+=1.42),d>=r)continue;let p=c.name;c.kind==="person"&&(p="交谈 · "+c.name),c.kind==="circle"&&(p=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(p="修炼 · 灵泉之眼"),c.kind==="chest"&&(p="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(p="采集 · "+c.name),c.kind==="well"&&(p="沿古井下到暗河"),c.kind==="seal"&&(p="净化 · "+c.name),c.kind==="forge"&&(p="淬炼兵器"),c.kind==="ember"&&(p="拾起旧火钳"),c.kind==="blade"&&(p="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(p="查看 · "+c.name),a={id:c.id,label:p,at:y(c.x,s.y,c.z)},r=d}return a}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=Ke[e.id];if(t)switch(t.kind){case"well":this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),ft(this.s.flags,"under"),xe(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null,this.events.tip("井底回声","水流最深处，有一线若隐若现的剑光。",!0)});break;case"rope":this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}ft(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=mo(s.x,s.z);if((o.id==="square"||o.id==="well"||Ae(s,o)<o.r||o.id==="bridge"&&ct(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){ft(t.seen,o.id),t.xp+=12;const a=t.seen.length===$e.length;a&&(t.xp+=128,t.copper+=100,ft(t.flags,"atlas")),this.events.tip(a?"山川志 · 十三景齐集":"初至 · "+o.name,a?"踏遍石井村　·　修为 +140　·　铜钱 +100":"山川志 "+t.seen.length+" / 13　·　修为 +12",a),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&Ae(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.farewell.start(this),this.setMode("intro"),this.save(!1)}endScene(){this.battle.all.find(e=>e.boss).a.model.visible=!1,this.camera.reset(-.66,-.09),this.speak("ashes")}renderScene(e){this.farewell.frame(this,e),this.sceneTime>=y2&&this.endScene()}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*w(s*.071));const i=o.pos,a=.741+.037*w(s*.12),r=-1.47*J(1,t.cam.aspect/1.53),c=w(a),l=T(a),h=3.48+.278*w(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const p=i.x+l*r,f=i.z+c*r;d.position.set(p-c*h,i.y+1.649+.053*w(s*.31),f+l*h),d.lookAt(p+c*14,i.y+2.22,f-l*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const u of this.markers.entries)u.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:a}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),Ae(s.pos,hs[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const r of["realm","arts","gear","settings"])if(t.hit(r)){this.openTab(r);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const r=yn(i);r&&!o.threatened&&(a.yaw=Ge(r.x-s.pos.x,s.pos.z-r.z),a.pitch=-.057),r||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(a.look(t,!!o.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(s.movement.repose.observe(this,e),o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=ql(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?J(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=D(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);i==="talk"&&this.talking?.who==="ashes"?this.farewell.lines(this,t):i==="talk"&&this.witness.active?this.witness.frame(this,t):i==="talk"&&this.hearth.active?this.hearth.frame(this,t):i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const a=s.shelter,r=s.cam.position;a.begin(),a.feet(this.actor,r);for(const c of this.battle.all)(c.active||c.boss&&this.mode==="intro")&&a.feet(c.a,r);if(this.zone==="surface")for(const c of this.people.all)a.feet(c.a,r);s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),a=Ia[e]||Ke[e]||vn[e],r=t??(i?0:a.x),c=s??(i?Number(e.slice(4)||5.6):a.z),l=i?"under":Ia[e]?"surface":Ke[e]?.zone||vn[e]?.zone||"surface",h=o??(Ia[e]?.look??0)*P/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:r,z:c,zone:l},h)}}const Tl=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],_4=n=>new Promise((e,t)=>{new Pl().load(Xi("media/"+n+".webp"),s=>{s.colorSpace=n.endsWith(".nor")?Hr:y1,s.wrapS=s.wrapT=_i,s.anisotropy=n.includes("leaf")||n==="flower"||n==="grove"?2:4,n==="sky"&&(s.wrapT=Gr),n==="canopy"&&(s.wrapS=s.wrapT=Gr,s.colorSpace=Hr,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+n)))});async function X4(n){const e=[...Tl,...Tl.map(a=>a+".nor"),"leaf","grove","flower","sky","faces","wanderers","brocade","dermis","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const a=o.shift();s[a]=await _4(a),n(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const Oa=n=>{const e=new Di(n,n,Ei);return e.format=H2,e.compareFunction=Dl,e.magFilter=e.minFilter=si,new cs(n,n,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1})},Fl=n=>new zn(-n,n,n,-n,.1,670),ie=n=>({value:n});class Z4{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new Cl({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const a=this.gl.extensions.has("EXT_color_buffer_float"),r=this.gl.getContext(),c=p=>r.getInternalformatParameter(r.RENDERBUFFER,p,r.SAMPLES),l=c(a?r.RGBA16F:r.RGBA8),h=c(r.DEPTH_COMPONENT24);this.coverage=[2,4].filter(p=>l?.includes(p)&&h?.includes(p));const d={type:a?V2:I1,generateMipmaps:!1};this.sceneTarget=new cs(4,4,{...d,depthTexture:new Di(4,4,Ei)}),this.waterTarget=new cs(4,4,{...d,depthTexture:new Di(4,4,Ei)}),this.resolvePass=new qe({uniforms:{src:ie(this.sceneTarget.texture),depth:ie(this.sceneTarget.depthTexture)},vertexShader:ri,depthTest:!0,depthWrite:!0,depthFunc:G2,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new cs(4,4,{...d,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new C3(this.root,i,d.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,uSkyField:ie(o),uProbeStrength:ie(o?1:0),uScene:ie(this.sceneTarget.texture),uSceneDepth:ie(this.sceneTarget.depthTexture),uVP:ie(new Ut),uClip:ie(new jt(this.cam.near,this.cam.far)),uScreen:ie(new jt(1,1)),uWakes:ie(Array.from({length:7},()=>new L0(0,0,-30,0))),uTime:ie(0),uDay:ie(1),uRain:ie(0),uSun:ie(1),uCave:ie(0),uQuality:ie(2),uLight:ie(y(-.63,.79,.35).normalize()),uSky:ie(y(.062,.28,.66)),uHorizon:ie(y(.73,.86,1)),uLampGrid:ie(null),uEvening:ie(0),uClouds:ie(t.sky),uDirect:ie(y(1.6,1.44,1.15)),uAmbient:ie(y(.45,.49,.55)),uPlayer:ie(y()),uFlame:ie(y(12.2,13.5,-10.8)),uAura:ie(y()),uLantern:ie(y()),uFlash:ie(0),uMagic:ie(y()),uFarMap:ie(this.far.depthTexture),uCloseMap:ie(this.close.depthTexture),uFarProj:ie(new Ut),uCloseProj:ie(new Ut),uTexel:ie(new jt),tLeaf:ie(t.leaf),tGrove:ie(t.grove),tFlower:ie(t.flower)},this.hungDepth=new qe({defines:{HUNG:1},uniforms:this.uniforms,side:lt,colorWrite:!1,vertexShader:Vo,fragmentShader:this.solidDepth.fragmentShader}),this.plantDepth=u3(this),this.leafDepth=new qe({uniforms:this.uniforms,vertexColors:!0,side:lt,colorWrite:!1,vertexShader:K1,fragmentShader:Bl+"void main(){if(readLeaf().a<.43)discard;gl_FragColor=vec4(1.);}"}),this.bloomPass=new qe({uniforms:{inputTex:ie(null),axis:ie(new jt),threshold:ie(.8)},depthTest:!1,depthWrite:!1,vertexShader:ri,fragmentShader:J2}),this.airPass=new qe({uniforms:{...this.uniforms,eye:ie(y()),worldRay:ie(new Ut),depthTex:ie(this.sceneTarget.depthTexture)},vertexShader:ri,fragmentShader:t3,depthTest:!1,depthWrite:!1}),this.contactPass=new qe({uniforms:{depthTex:ie(this.sceneTarget.depthTexture),pixel:ie(new jt),span:ie(new jt),clipRange:this.uniforms.uClip,sun:this.uniforms.uSun,quality:ie(2),lightView:ie(y())},vertexShader:ri,fragmentShader:Y2,depthTest:!1,depthWrite:!1}),this.displayPass=new qe({uniforms:{contactTex:ie(this.contactMask.texture),lens:ie(new jt),airTex:ie(this.airTarget.texture),airCell:ie(new jt),airEnabled:ie(1),inputTex:ie(this.sceneTarget.texture),depthTex:ie(this.sceneTarget.depthTexture),bloomTex:ie(this.bloomB.texture),pixel:ie(new jt),clipRange:ie(new jt(this.cam.near,this.cam.far)),sunUV:ie(y()),intensity:ie(1),bloomAmount:ie(.11),vignette:ie(1),damage:ie(0),quality:ie(2),exposure:ie(.96),cave:ie(0)},vertexShader:ri,fragmentShader:e3,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new O2;root=new Fi;water=new Fi;effects=new Fi;resolvePass;waterTarget;cam=new w1(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new qe({colorWrite:!1,side:lt,vertexShader:Vo,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});hungDepth;plantDepth;leafDepth=new qe;closeCam=Fl(29);farCam=Fl(224);far=Oa(4096);close=Oa(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;coverage;sceneTarget;airTarget;airPass;contactMask=new cs(4,4,{type:I1,depthBuffer:!1,minFilter:Ur,magFilter:Ur,generateMipmaps:!1});contactPass;bloomA;bloomB;blitCamera=new zn(-1,1,1,-1,0,1);quad=new Wt(new bs(2,2),new qe);bloomPass;displayPass;figures=[];stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e];if(t!==this.far.width||s!==this.close.width){this.far.dispose(),this.close.dispose(),this.far=Oa(t),this.close=Oa(s),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const o=this.gl.getRenderTarget();for(const i of[this.far,this.close])this.gl.setRenderTarget(i),this.gl.clear();this.gl.setRenderTarget(o)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),a=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(a,r,!1);const c=[0,0,88,224][this.quality]*1048576,h=(this.quality===3?[4,2]:[2,4]).find(f=>this.coverage.includes(f)&&a*r*12*f<=c)??0;this.sceneTarget.samples!==h&&(this.sceneTarget.dispose(),this.sceneTarget.samples=h),this.sceneTarget.setSize(a,r),this.waterTarget.setSize(a,r),this.uniforms.uScreen.value.set(a,r);const d=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(a/d)),Math.max(1,Math.floor(r/d)));const p=this.quality>2?3:d;this.airTarget.setSize(Math.max(1,Math.ceil(a/p)),Math.max(1,Math.ceil(r/p))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/a,1/r),this.contactMask.setSize(Math.ceil(a/2),Math.ceil(r/2)),this.contactPass.uniforms.pixel.value.set(1/a,1/r)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:a=1,normal:r=.72,scale:c=1,gray:l=0,tri:h=0,gloss:d=.1,emission:p=0}=t,f={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7,ceramic:8},u=["lamp","vines","awning"].includes(e),g=new qe({name:e,defines:u?{HUNG:1}:{},vertexColors:!0,side:lt,vertexShader:Vo,fragmentShader:K2,uniforms:{...this.uniforms,uAge:ie(f[e]||0),uBase:ie(o?this.maps[o]:null),uDetail:ie(o?this.maps[o+".nor"]:null),uTint:ie(new f0(i).multiplyScalar(a)),uNormalAmp:ie(r),uTiling:ie(o?c:0),uGray:ie(l),uTri:ie(h),uGloss:ie(d),uEmission:ie(p)}});return this.mats.set(e,g),g}leaves(){return new qe({name:"Canopy",vertexShader:K1,fragmentShader:Z2,side:lt,vertexColors:!0,uniforms:this.uniforms})}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=ie(this.maps[s]),e["n"+t]=ie(this.maps[s+".nor"])}return new qe({name:"Mountain floor",vertexShader:_2,fragmentShader:X2,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:a,key:r,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:S(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-S(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),o.shade).multiply(a),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),o.shade).multiply(a),s.uAmbient.value.set(.401,.458,.554).multiply(a),s.uDirect.value.set(2.85,2.339,1.84).multiply(r),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,a=this.uniforms.uLight.value;e.position.copy(a).multiplyScalar(310),e.lookAt(0,0,0);const r=2*e.right/t.width,c=s.clone().applyQuaternion(e.quaternion.clone().invert());c.x=Math.round(c.x/r)*r,c.y=Math.round(c.y/r)*r,c.applyQuaternion(e.quaternion),e.position.add(c),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setRenderTarget(t),i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(2),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),e.layers.set(5),this.root.overrideMaterial=this.hungDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,a=this.uniforms;this.frame++,a.uTime.value=e,this.air.sky.visible=a.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const r=i.getWorldDirection(y()),c=1.881/i.projectionMatrix.elements[5];if(!a.uCave.value){if(this.farDirty||this.quality>0)for(const m of this.figures)m(c,!0);if(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,a.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),a.uFarProj.value),this.farDirty=!1,this.lastLight.copy(a.uLight.value)),this.quality>0){const m=i.position.clone().addScaledVector(r,14);this.shadows(this.closeCam,this.close,m,a.uCloseProj.value)}}const l=o.info.render.calls;for(const m of this.figures)m(c,!1);o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),a.uCave.value||this.air.composite(o,i,this.sceneTarget);const h=this.displayPass.uniforms,d=this.bloomPass.uniforms,p=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;p===this.waterTarget&&(o.setRenderTarget(p),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),a.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),h.inputTex.value=p.texture;const f=this.quality>0;if(f){const m=this.contactPass.uniforms,b=i.projectionMatrix.elements;m.span.value.set(2/b[0],2/b[5]),m.lightView.value.copy(a.uLight.value).transformDirection(i.matrixWorldInverse),m.quality.value=this.quality,m.depthTex.value=p.depthTexture,this.quad.material=this.contactPass,o.setRenderTarget(this.contactMask),o.render(this.quad,this.blitCamera)}if(h.airEnabled.value=f&&a.uSun.value>.05?1:0,h.airEnabled.value){const m=this.airPass.uniforms;m.depthTex.value=p.depthTexture,m.eye.value.copy(i.position),m.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}f&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),d.inputTex.value=p.texture,d.axis.value.set(1.55/this.bloomA.width,0),d.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),d.inputTex.value=this.bloomA.texture,d.axis.value.set(0,1.55/this.bloomB.height),d.threshold.value=0,o.render(this.quad,this.blitCamera)),h.bloomAmount.value=f?.094*this.glow:0,h.vignette.value=this.vignette,h.quality.value=this.quality,h.damage.value=s,h.exposure.value=this.atmosphere*C(1.35,.91,a.uDay.value),h.depthTex.value=p.depthTexture;const u=a.uLight.value,g=u.clone().multiplyScalar(300).add(i.position).project(i);h.sunUV.value.set(g.x*.5+.5,g.y*.5+.5,r.dot(u)),h.intensity.value=f?a.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-l,this.stat.faces=o.info.render.triangles}}async function J4(){const n=de("#load");let e=0,t=0,s=0,o=0;function i(){const m=e*.47+t*.28+s*.12+o*.13;de("#percent").textContent=Math.round(m*100)+"%",de("#progress-fill").style.transform="scaleX("+m+")"}const[a,r,c,l]=await Promise.all([X4(m=>{e=m,i()}),d3(m=>{t=m,i()}),Q2().then(m=>(s=1,i(),m)),Promise.all([a3(),W2()]).then(([m])=>(o=1,i(),m))]),h=de("#world"),d=new Z4(h,a,r,c,l),p=new K4(d);let f=performance.now(),u=f;const g=m=>{const b=p.prefs.fps;if(b&&m+.66<u){requestAnimationFrame(g);return}u=b?Math.max(m-1e3/b*.85,u)+1e3/b:m;const v=Math.max(1e-4,(m-f)/1e3);f=m,p.frame(v),requestAnimationFrame(g)};h.addEventListener("webglcontextlost",m=>{m.preventDefault(),p.mode==="play"&&p.pause(),n.hidden=!1,n.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),p.frame(.001),n.hidden=!0,requestAnimationFrame(g)}J4().catch(n=>{const e=de("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',de("p",e).textContent="请使用支持 WebGL 2 的现代浏览器。"+String(n.message),console.error(n)});
