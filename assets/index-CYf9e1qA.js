import{m as H,c as R,f as Se,V as y,n as Te,s as S,r as ne,a as St,b as w,d as q,T as G,P as F,e as L,h as oe,g as J,i as Zt,j as Be,k as W,l as fn,o as it,p as B2,q as Ue,t as Us,u as ae,v as _1,w as ms,x as Ae}from"./anatomy-Q2i2NIub.js";import{O as Pn,W as fs,a as Wi,R as oa,U as Oi,b as C0,c as Ft,d as S1,e as Vl,L as ri,C as Qr,S as je,P as _0,I as Jo,f as vs,g as Ln,M as Et,B as M0,V as Ze,h as g0,Q as We,G as rs,E as zo,F as Y0,T as Gl,i as M1,N as Ir,j as ia,k as z0,l as ht,m as Qt,n as qo,o as K0,D as Rn,p as V2,q as Hl,r as Yr,s as Bt,t as Ul,u as X1,v as j1,w as G2,x as H2,y as Wl,z as U2,A as W2,H as O2,J as Di,K as N2,X as Q2,Y as I2,Z as Y2,_ as Z1,$ as $2,a0 as K2,a1 as _2,a2 as q1,a3 as X2,a4 as Z2,a5 as Ol,a6 as Nl,a7 as J2,a8 as J1,a9 as e3,aa as t3}from"./engine-gbYsJQAG.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const Wn=globalThis.SKYFALL;function aa(r){const e=Wn?.files?.[r];return e||"./"+r+(Wn?"?v="+Wn.revision:"")}let $r;function s3(r){if(r.length!==704**2)throw Error("山林轮廓数据不完整");$r=r}async function o3(){const r=await fetch(aa("objects/canopy.bin"));if(!r.ok)throw Error("山林轮廓加载失败");const e=r.body.pipeThrough(new DecompressionStream("gzip"));s3(new Uint16Array(await new Response(e).arrayBuffer()))}function cs(r,e,t=1.7){if(!$r)return-24;const s=R(Se((r+176-t)*2),0,703),o=R(Se((r+176+t)*2),0,703),i=R(Se((e+208-t)*2),0,703),a=R(Se((e+208+t)*2),0,703);let n=0;for(let c=i;c<=a;c++)for(let l=s;l<=o;l++)n=H(n,$r[l+c*704]);return n*.1-24}const Ql=`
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
`,T1=`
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
`,Wo=20;class i3{camera=new Pn(-48,48,48,-48,.1,400.1);origin=y();target=new fs(1536,1536,{format:oa,depthTexture:new Wi(1536,1536,Oi)});track=0;prints=Array.from({length:Wo},()=>new C0);marks=Array.from({length:Wo},()=>new Ft(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;uniforms={uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{(t.layers.isEnabled(1)||t.layers.isEnabled(5))&&t.layers.enable(4)})}begin(){this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%Wo}clear(){for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:a}=e.cam.position,n=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((f,p)=>{l-f.x<17&&(c=p+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||n.z&&Math.abs(i-n.x)<22&&Math.abs(a-n.y)<22)return;const h=[1024,1536,2048,2048][R(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,n.set(Math.round(i/16)*16,Math.round(a/16)*16,1/96);const d=this.camera;d.position.set(n.x,320,n.y),d.lookAt(n.x,0,n.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const a3=`
uniform vec4 uSteps[${Wo}];
uniform vec2 uHeel[${Wo}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${Wo};i++){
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
`,ec=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],da=240,tc=ec[0].layers+ec[1].layers;async function n3(){const r=await fetch(aa("objects/skylight.bin"));if(!r.ok)throw Error("天光数据加载失败");const e=r.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==da*da*tc*4)throw Error("天光数据不完整");const s=new S1(t,da,da,tc);return s.name="石井村 · 天空遮蔽",s.format=Vl,s.magFilter=s.minFilter=ri,s.wrapS=s.wrapT=s.wrapR=Qr,s.generateMipmaps=!1,s.needsUpdate=!0,s}const r3=`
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
`,c3=`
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
`,l3=`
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
`,At=`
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
`,xs=r3+T1+a3+`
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
`,Oo=`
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
`,h3=At+xs+`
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
`,d3=`
attribute vec4 mask;
varying vec4 vWeights;
`+Oo.replace("vUv=uv;","vUv=uv; vWeights=mask;"),f3=At+xs+`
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
`,sc=`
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
`,Il=`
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
`,p3=At+xs+Il+`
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
`,fi=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,u3=`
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
`,m3=`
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
`+l3+`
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
`,g3=`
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
`,b3=At+`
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
`,v3=At+Ql+`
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
`;function y3(r,e,t){const s={value:518},o=new je({name:"松岭 · 远林",vertexShader:b3,fragmentShader:v3,uniforms:{...r.uniforms,reach:s,uAtlas:{value:r.maps.canopy},skyFill:r.air.light.uniforms.skyFill,keyLight:r.air.light.uniforms.keyLight}}),i=new _0,a=ne(82457),n=102.4,c=4/7.5,l=[];for(let d=0;d<12;d++)for(let f=0;f<12;f++){const p=(f-5.5)*n,u=(d-5.5)*n;if(Math.max(Math.abs(p),Math.abs(u))<107||Math.hypot(p,u)>695)continue;const g=[],m=[];let b=360,v=-20;for(let z=0;z<2800;z++){const M=f*192+3+Math.floor(a()*186),j=d*192+3+Math.floor(a()*186),T=(M-1152)*c,A=(j-1152)*c;if(Math.max(Math.abs(T),Math.abs(A))<176.9)continue;const D=M+j*2304,C=t[D]/7.5;if(C>151||C<4)continue;const E=(t[D-2]-t[D+2])/16,V=(t[D-4608]-t[D+4608])/16,B=Math.sqrt(E*E+V*V);if(B>1.94)continue;const $=St(.046*T,.041*A),X=St(.015*T,.013*A),_=R(.79+X*.46+.72*$)*S(1.9,.53,B)*S(149,97,C);if(a()>_)continue;const se=.52*Te(T*.023,A*.037)+.35*a()+.006*C,P=se>.64?1:se>.25?3:se<-.28&&C<60?2:se<.01?4:0,U=(P===1?7.6:P===3?6.6:P===2?4.5:6.1)*(.57+.22*$+.69*a())*S(1.92,.12,B)+1.51,N=R(.31+.28*a()+.31*X+.23*Te(T*.16,A*.13));g.push(T,C-.35-.59*B,A-32,U),m.push(a(),R(.71+.38*E+.12*V,.5,1),3*P+Math.floor(a()*3),N),b=Math.min(b,C),v=Math.max(v,C+U)}if(!m.length)continue;const x=new Jo;for(const z of["position","uv"])x.setAttribute(z,i.getAttribute(z));x.setIndex(i.index),x.setAttribute("root",new vs(new Float32Array(g),4)),x.setAttribute("variant",new vs(new Float32Array(m),4)),x.instanceCount=g.length/4,x.boundingSphere=new Ln(y(p,(v+b)*.5,u-32),Math.hypot(n*.73+9,(v-b)*.5+3));const k=new Et(x,o);k.name="石井村 · 远林",k.renderOrder=9,e.add(k),l.push(x)}let h=-1;return()=>{if(h!==r.quality){h=r.quality,s.value=h===0?343:h===1?441:572;for(const d of l)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function x3(){const r=await fetch(aa("objects/highlands.bin"));if(!r.ok)throw Error("群山数据加载失败");const e=r.body.pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer()),s=2304,o=s*s;if(t.length!==o*2)throw Error("群山数据不完整");const i=new Float32Array(o);for(let a=0;a<o;){let n=0;for(let c=0;c<s;c++,a++){const l=t[a]+(t[a+o]<<8);n=n+(l>>1^-(l&1))&65535,i[a]=n*.05}}return i}const w3=`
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
`,k3=At+Ql+`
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
`;function z3(r,e){const t=new je({name:"雪岭 · 远山",vertexShader:w3,fragmentShader:k3,uniforms:{...r.uniforms,skyFill:r.air.light.uniforms.skyFill,keyLight:r.air.light.uniforms.keyLight,schist:{value:r.maps.schist},schistN:{value:r.maps["schist.nor"]},scree:{value:r.maps.feldspar},screeN:{value:r.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(d=>{const f=new _0(o,o,d,d);return f.rotateX(-Math.PI/2),f}),a=[],n=r.air.source.image.data,c=2304/s;for(let d=0;d<s;d++)for(let f=0;f<s;f++){const p=(f+.5-s*.5)*o,u=(d+.5-s*.5)*o;if(Math.max(Math.abs(p),Math.abs(u))+o*.5<168)continue;let g=360,m=-2;for(let x=0;x<c;x+=2)for(let k=0;k<c;k+=2){const z=n[(d*c+x)*2304+f*c+k]/7.5;g=Math.min(g,z),m=Math.max(m,z)}const b=i.map(x=>{const k=new M0;return k.setAttribute("position",x.getAttribute("position")),k.setIndex(x.index),k.boundingSphere=new Ln(new Ze(0,(m+g)*.5,0),Math.hypot(o*.71,12+(m-g)*.5)),k}),v=new Et(b[3],t);v.position.set(p,0,u-32),v.renderOrder=8,v.name="石井村 · 雪岭",v.userData.charts=b,e.add(v),a.push(v)}const l=y3(r,e,n);let h=-1;return()=>{l();const d=r.quality;if(d!==h){h=d;for(const f of a)f.geometry=f.userData.charts[h]}}}var On=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?n(e):n(r),i,a=WebAssembly.instantiate(o,{}).then(function(b){i=b.instance,i.exports.__wasm_call_ctors()});function n(b){for(var v=new Uint8Array(b.length),x=0;x<b.length;++x){var k=b.charCodeAt(x);v[x]=k>96?k-97:k>64?k-39:k+4}for(var z=0,x=0;x<b.length;++x)v[z++]=v[x]<60?s[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,z)}function c(b,v,x,k,z,M,j){var T=b.exports.sbrk,A=k+3&-4,D=T(A*z),C=T(M.length),E=new Uint8Array(b.exports.memory.buffer);E.set(M,C);var V=v(D,k,z,C,M.length);if(V==0&&j&&j(D,A,z),x.set(E.subarray(D,D+k*z)),T(D-T(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(b){var v={object:new Worker(b),pending:0,requests:{}};return v.object.onmessage=function(x){var k=x.data;v.pending-=k.count,v.requests[k.id][k.action](k.value),delete v.requests[k.id]},v}function u(b){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),k=URL.createObjectURL(x),z=d.length;z<b;++z)d[z]=p(k);for(var z=b;z<d.length;++z)d[z].object.postMessage({});d.length=b,URL.revokeObjectURL(k)}function g(b,v,x,k,z){for(var M=d[0],j=1;j<d.length;++j)d[j].pending<M.pending&&(M=d[j]);return new Promise(function(T,A){var D=new Uint8Array(x),C=++f;M.pending+=b,M.requests[C]={resolve:T,reject:A},M.object.postMessage({id:C,count:b,size:v,source:D,mode:k,filter:z},[D.buffer])})}function m(b){var v=b.data;if(!v.id)return self.close();self.ready.then(function(x){try{var k=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],k,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:k},[k.buffer])}catch(z){self.postMessage({id:v.id,count:v.count,action:"reject",value:z})}})}return{ready:a,supported:!0,useWorkers:function(b){u(b)},decodeVertexBuffer:function(b,v,x,k,z){c(i,i.exports.meshopt_decodeVertexBuffer,b,v,x,k,i.exports[l[z]])},decodeIndexBuffer:function(b,v,x,k){c(i,i.exports.meshopt_decodeIndexBuffer,b,v,x,k)},decodeIndexSequence:function(b,v,x,k){c(i,i.exports.meshopt_decodeIndexSequence,b,v,x,k)},decodeGltfBuffer:function(b,v,x,k,z,M){c(i,i.exports[h[z]],b,v,x,k,i.exports[l[M]])},decodeGltfBufferAsync:function(b,v,x,k,z){return d.length>0?g(b,v,x,h[k],l[z]):a.then(function(){var M=new Uint8Array(b*v);return c(i,i.exports[h[k]],M,b,v,x,i.exports[l[z]]),M})}}})();const Kr={plain:{gloss:.038},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{map:"cloth",scale:1.626,normal:.39,gloss:.083,gray:1,brightness:2.373,emission:.339},ceramic:{map:"rock",normal:.183,gray:.935,scale:.96,brightness:3.08,gloss:.69},produce:{map:"lime",scale:2.19,normal:.32,gray:.98,brightness:4.34,gloss:.154},vines:{map:"moss",scale:1.23,normal:.41,gloss:.114,gray:.972,brightness:5.64},awning:{map:"cloth",scale:1.78,normal:.59,gloss:.065,gray:1,brightness:2.32},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function Yl(r,e){if(!Kr[e])throw new Error("Unknown material "+e);return r.material(e,Kr[e])}const O=(r=0,e=0,t=0)=>new We().setFromEuler(new zo(r,e,t,"YXZ")),ei=(r=0)=>typeof r=="number"?new We().setFromAxisAngle(y(0,1,0),r):r instanceof zo?new We().setFromEuler(r):r,S3=new g0;function K(r=16777215,e=1){return new g0(r).multiplyScalar(e)}function et(r,e){return new Y0(r,e)}class X0{p=[];c=[];uv=[];idx=[];pins;parts;fasten(e,t,s){const o=this.parts??=[],i=this.pins??=[];for(let a=o.length;a<this.start;a++)o.push(s),i.push(e.x,e.y,e.z,t)}drape(e,t){const s=this.parts??=[],o=this.pins??=[],i=s.length;for(let a=i;a<this.start;a++){const n=3*(i+(a-i)%e);s.push(5),o.push(this.p[n],this.p[n+1],this.p[n+2],t)}}vertex(e,t,s,o,i,a=16777215,n=1){const c=S3.set(a);return this.c.push(c.r*n,c.g*n,c.b*n),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new M0;if(this.parts&&this.pins){if(this.parts.length!==this.start)throw new Error("Unbound wind geometry");e.setAttribute("hinge",et(this.pins,4)),e.setAttribute("part",et(this.parts,1))}return e.setAttribute("position",et(this.p,3)),e.setAttribute("uv",et(this.uv,2)),e.setAttribute("color",et(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function $l(r,e=1){return e&&r.layers.enable(e),r}function ws(r,e,t,s=1){const o=new Et(r,e);return $l(o,s),t.add(o),o}const oc=y(1,0,0),M3=y(0,1,0),ic=y(0,0,1),fa=y(),pa=y();class at{constructor(e=1){this.shadow=e}shadow;at=y();q=O();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const a=new at(i);return a.at=this.point(e,t,s),a.q=this.q.clone().multiply(ei(o)),a.buckets=this.buckets,a}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new X0,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,a,n,c=1){return fa.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(fa.x,fa.y,fa.z,i,a,n,c)}patch(e,t,s,o,i,a=1,n=1,c,l=!1){const h=this.shape(e),d=h.start;for(let f=0;f<=o;f++)for(let p=0;p<=s;p++){const u=p/s,g=f/o;if(i(u,g,pa),this.push(h,pa.x,pa.y,pa.z,u*a,g*n,t,c?c(u,g):1),p&&f){const m=d+f*(s+1)+p,b=m-s-2;l?h.quad(b,m-1,m,b+1):h.quad(b,b+1,m,m-1)}}}panel(e,t,s,o,i,a=16777215,n=e.distanceTo(t),c=e.distanceTo(o),l=1){const h=this.shape(i),d=h.start;this.push(h,e.x,e.y,e.z,0,0,a,l),this.push(h,t.x,t.y,t.z,n,0,a,l),this.push(h,s.x,s.y,s.z,n,c,a,l),this.push(h,o.x,o.y,o.z,0,c,a,l),h.quad(d,d+1,d+2,d+3)}box(e,t,s,o,i,a,n,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const d=this.shape(n),f=e-o/2,p=e+o/2,u=t-i/2,g=t+i/2,m=s-a/2,b=s+a/2;let v=d.start;const x=(k,z,M,j,T,A=1)=>h.push(d,k,z,M,j,T,c,A);x(f,u,b,0,0,.9),x(p,u,b,o,0,.9),x(p,g,b,o,i),x(f,g,b,0,i),x(p,u,m,0,0,.9),x(f,u,m,o,0,.9),x(f,g,m,o,i),x(p,g,m,0,i),x(p,u,b,0,0,.9),x(p,u,m,a,0,.9),x(p,g,m,a,i),x(p,g,b,0,i),x(f,u,m,0,0,.9),x(f,u,b,a,0,.9),x(f,g,b,a,i),x(f,g,m,0,i),x(f,g,b,0,0),x(p,g,b,o,0),x(p,g,m,o,a),x(f,g,m,0,a),x(f,u,m,0,0,.63),x(p,u,m,o,0,.63),x(p,u,b,o,a,.63),x(f,u,b,0,a,.63);for(let k=0;k<6;k++,v+=4)d.quad(v,v+1,v+2,v+3);return this}beam(e,t,s,o,i,a=16777215){const n=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new We().setFromUnitVectors(M3,c.clone().normalize());this.box(n.x,n.y,n.z,s,c.length(),o,i,a,l)}rod(e,t,s,o,i,a=16777215,n=9,c=!0){const l=this.shape(i),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const f=h.clone().cross(Math.abs(h.z)>.92?oc:ic).normalize(),p=h.clone().cross(f),u=l.start;for(let g=0;g<=n;g++){const m=g/n*G,b=q(m),v=w(m),x=f.x*b+p.x*v,k=f.y*b+p.y*v,z=f.z*b+p.z*v;if(this.push(l,e.x+x*s,e.y+k*s,e.z+z*s,m*s,0,a,.88),this.push(l,t.x+x*o,t.y+k*o,t.z+z*o,m*s,d,a),g){const M=u+g*2;l.quad(M-2,M,M+1,M-1)}}if(c)for(let g=0;g<2;g++){const m=g?t:e,b=g?o:s;if(b<=0)continue;const v=l.start;for(let x=0;x<n;x++){const k=x/n*G,z=q(k)*b,M=w(k)*b;this.push(l,m.x+f.x*z+p.x*M,m.y+f.y*z+p.y*M,m.z+f.z*z+p.z*M,z,M,a),x>1&&(g?l.idx.push(v,v+x-1,v+x):l.idx.push(v,v+x,v+x-1))}}}cyl(e,t,s,o,i,a,n=16777215,c=12,l=o,h=!0){this.rod(y(e,t-i/2,s),y(e,t+i/2,s),o,l,a,n,c,h)}ball(e,t,s,o,i,a,n,c=16777215,l=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(n,c,l,Math.max(4,Math.round(l*.63)),(f,p,u)=>{const g=(f-.5)*G,m=(p-.5)*F;u.set(e+o*w(g)*q(m),t+i*w(m),s+a*q(g)*q(m))},G*o,F*i,(f,p)=>.7+.3*p)}loft(e,t,s=16777215,o=20,i,a=[-F,F]){const n=this.shape(t),c=n.start,l=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[f,p,u=p,g=0,m=0]=e[d];d&&(h+=Math.hypot(f-e[d-1][0],p-e[d-1][1]));for(let b=0;b<=o;b++){const v=L(a[0],a[1],b/o),x=y(g+p*w(v),f,m+u*q(v)),k=i?.(x,v,d);if(this.push(n,x.x,x.y,x.z,v*l,h,s,k===void 0?1:k),d&&b){const z=c+d*(o+1)+b,M=z-o-2;n.quad(M,M+1,z,z-1)}}}}ring(e,t,s,o,i,a,n,c=16777215,l=24,h=6){this.patch(n,c,l,h,(d,f,p)=>{const u=G*d,g=f*G;p.set(e+w(u)*(o+q(g)*a),t+w(g)*a,s+q(u)*(i+q(g)*a))},o*G,G*a)}tube(e,t,s,o=16777215,i=6){const a=this.shape(s),n=a.start,c=y();let l=y(),h=y(),d=0;for(let f=0;f<e.length;f++){const p=e[f],u=e[Math.min(e.length-1,f+1)].clone().sub(e[Math.max(0,f-1)]).normalize();f?d+=p.distanceTo(e[f-1]):l.copy(u).cross(Math.abs(u.z)>.95?oc:ic).normalize(),h.crossVectors(u,l).normalize(),l.crossVectors(h,u).normalize();const g=typeof t=="number"?t:t[f];for(let m=0;m<=i;m++){const b=m/i*G;if(c.copy(p).addScaledVector(l,q(b)*g).addScaledVector(h,w(b)*g),this.push(a,c.x,c.y,c.z,b*g,d,o),f&&m){const v=n+f*(i+1)+m,x=v-i-2;a.quad(x,x+1,v,v-1)}}}}finish(e,t,s=""){const o=new rs;o.name=s;for(const{s:i,key:a,shadow:n}of this.buckets.values()){if(i.idx.length===0)continue;const c=ws(i.geometry(),Yl(e,a),o,n);c.name=s+" · "+a,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Kl{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new at,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const ac=async(r,e)=>{const t=URL.createObjectURL(new Blob([r],{type:"image/webp"}));try{const s=await new Gl().loadAsync(t);return s.flipY=!1,s.colorSpace=e?M1:Ir,s.anisotropy=e?4:2,s.wrapS=s.wrapT=ia,s}finally{URL.revokeObjectURL(t)}};async function j3(r){const e=await fetch(aa("objects/valley.bin"));if(!e.ok)throw Error("山石与器物资源未能载入");const t=await e.arrayBuffer(),s=new DataView(t);if(s.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const o=s.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,o))),a=([f,p])=>new Uint8Array(t,8+o+f,p),n=[];let c=0;const l=Promise.all(i.materials.map(async({d:f,n:p,mask:u},g)=>{const[m,b]=await Promise.all([ac(a(f),!0),ac(a(p),!1)]);n[g]={d:m,n:b,mask:u},r(.1+.88*++c/i.materials.length)}));await On.ready;const h=({v:f,i:p,nv:u,ni:g},m,b)=>{const v=new Uint8Array(u*16),x=new Uint16Array(g);On.decodeVertexBuffer(v,u,16,a(f)),On.decodeIndexBuffer(new Uint8Array(x.buffer),g,2,a(p));const k=new DataView(v.buffer),z=new Float32Array(u*3),M=new Float32Array(u*3),j=new Float32Array(u*2),T=new Float32Array(u*2);for(let D=0;D<u;D++){const C=D*16;for(let E=0;E<3;E++)z[D*3+E]=(k.getUint16(C+E*2,!0)/65535-(E===1?0:.5))*m[E],M[D*3+E]=k.getInt8(C+10+E)/127;T[2*D]=k.getUint16(C+2,!0)/65535,T[2*D+1]=b,j[D*2]=k.getInt16(C+6,!0)/8192,j[D*2+1]=k.getInt16(C+8,!0)/8192}const A=new M0;return A.setAttribute("position",new z0(z,3)),A.setAttribute("normal",new z0(M,3)),A.setAttribute("uv",new z0(j,2)),A.setAttribute("age",new z0(T,2)),A.setIndex(new z0(x,1)),A.computeBoundingSphere(),A},d={};await l;for(const[f,p]of Object.entries(i.models))d[f]=p.map(({dims:u,parts:g})=>({dims:y(...u),parts:g.map(({material:m,lods:b})=>({material:n[m],lods:b.map(v=>h(v,u,f==="fern"?1:f==="flower"?2:n[m].mask?3:0))}))}));return r(1),d}const _l=`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+Oo.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    w.xz+=.021*breeze*age.x*age.x;
  }
  vPos=w.xyz;`),q3=At+xs+`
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
`;function T3(r,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new je({name:e,side:ht,vertexShader:_l,fragmentShader:q3,uniforms:{...r.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:r.maps.rock},tRockN:{value:r.maps["rock.nor"]},tMoss:{value:r.maps.moss},uFamily:{value:s}}})}function F3(r){const e=t=>r.scans[t][0].parts[0].material.d;return new je({name:"Cutout depth",side:ht,colorWrite:!1,vertexShader:_l,uniforms:{uTime:r.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class A3{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,o=1,i=new g0(1,1,1),a=0,n=!1){const c=this.r.scans[e],l=c[a%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const d=typeof o=="number"?l.dims.clone().multiplyScalar(o):y(...o),f=d.clone().divide(l.dims),p=ei(s),u=y(0,d.y*.5,0).applyQuaternion(p),g=n?t.clone().sub(u):t.clone(),m=g.clone().add(u),b=.5*d.length(),v=["bank","moss","granite","gneiss","ledge","strata"].includes(e),x=["flower","fern"].includes(e),k=e==="splinter",z=x?6+J(2,b)*10:v?6+J(30,b*5.8):k?6:12+b*4,M=x?14+J(2,b)*19:v?J(370,26+b*21):k?13:30+b*18,j=new Qt().compose(g,p,f);if(v&&d.y>.67)for(const T of l.parts)this.sight?.add(T.lods[T.lods.length-1],j);h.slots.push({m:j,t:i,r:b,x:m.x,y:m.y,z:m.z,near:z,far:M})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const a=T3(this.r,e,i.material);i.lods.forEach((n,c)=>{const l=new qo(n,a,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(K0),l.setColorAt(0,new g0),l.instanceColor.setUsage(K0),l.frustumCulled=!1,l.layers.enable(i.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],a=q(.31+Math.atan(Math.tan(e.fov*F/360)*oe(1,e.aspect)/e.zoom));for(const{slots:n,views:c}of this.groups.values()){const l=[0,0];for(const h of n){const d=h.x-s.x,f=h.y-s.y,p=h.z-s.z,u=d*d+f*f+p*p,g=h.far*(h.r>6?1:i)+h.r;if(u>g*g||u>625&&d*o.x+f*o.y+p*o.z<Math.sqrt(u)*a-h.r*1.41-16)continue;const m=h.near*i+h.r,b=u<m*m?0:1,v=l[b]++;for(const x of c[b])x.setMatrixAt(v,h.m),x.setColorAt(v,h.t)}for(let h=0;h<2;h++)for(const d of c[h])d.visible=!!(d.count=l[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const fo=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),ua=5.6,P3=["clear","cloud","rain","snow","auto"];function L3(r,e){const t=P3.indexOf(r);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const R3=r=>r*r*r*(10+r*(6*r-15)),Nn=(r,e,t,s)=>Math.abs(r-e)<1e-4?e:r+(e-r)*-Math.expm1(-s/t);function nc(){const r=new Float64Array(fo.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:r,restore:n,choose:c,advance:l};function a(h){return Number.isInteger(h)&&h>=0&&h<fo.length}function n(h=0){e.length=0,s=i.time=o=0,t=i.index=a(h)?h:0,i.progress=1,r.fill(0),r[t]=1,l(0,0),i.frost=i.snow,o=i.wet=i.rain}function c(h=(i.index+1)%fo.length){if(!a(h)||h===i.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:i.index,to:h,start:s}),i.index=h,i.progress=e.length?(s-e.at(-1).start)/ua:1,!0}function l(h,d,f=!0){if(f?i.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=ua-1e-9;)t=e.shift().to;r.fill(0),r[t]=1;for(const m of e){const b=R3((s-m.start)/ua);r[m.from]-=b,r[m.to]+=b}i.progress=e.length?(s-e.at(-1).start)/ua:1}const p=1-S(1320,1720,d);i.cover=r[1]*fo[1].cover+r[2]+r[3]*fo[3].cover,i.shade=i.cover*(1-S(1330,1940,d));const u=S(.12,.96,r[2]),g=S(.09,.95,r[3]);if(i.rain=p*u,i.snow=(1-S(1500,1810,d))*g,h>0){i.frost=Nn(i.frost,g,g>i.frost?2.45:2.57-1.7*u,h);const m=.46*Math.max(0,i.frost-g);i.wet=Nn(i.wet,Math.max(m,u),u>i.wet?.76:2.08,h),o=Nn(o,u,u>o?.93:10.5-9.1*g,h)}i.bow=S(.12,.81,o)*(1-S(.12,.73,i.cover))*(1-S(576,1220,d)),i.wind=(.32*r[1]+u+.47*g)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return n(),i}const Xl=14+10/60,rc=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[Xl,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],F1=r=>(r%24+24)%24;function ma(r){const e=Math.round(F1(r)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const pi=r=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(F1(r+1)/2)]+"时";function Zl(r,e=new Ze){const t=(F1(r)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function C3(){const r=new Ze,e=new Ze,t=new Ze,s=new Ze,o=new Ze,i=new Ze,a=new C0,n=new C0,c=new C0,l=new Ze,h=Object.fromEntries(Object.entries({sunward:r,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:c,meridian:l,weatherFront:n,weatherSurface:a}).map(([g,m])=>[g,{value:m}])),d=new Ze,f=new Ze;let p=NaN;function u(g,m){const b=m?.cover||0,v=m?.shade||0,x=m?.rain||0,k=m?.snow||0;if(a.set(m?.wet||0,m?.frost||0,m?.wind||0,m?.time||0),g===p&&b===n.x&&v===n.y&&x===n.z&&k===n.w)return;n.set(b,v,x,k),p=g,Zl(g,r);const z=r.y;e.copy(r).negate();const M=1-S(-.129,-.053,z),j=M*Math.PI,T=r.x,A=r.z,D=Math.cos(j),C=Math.sin(j);t.set(D*T-C*A,0,C*T+D*A),t.y=Math.sqrt(z*z+.0159),t.normalize();const E=S(-.23,.346,z),V=S(.021,.457,z),B=S(-.267,-.012,z)*(1-S(.001,.39,z)),$=1-S(-.31,-.054,z);c.set(z,E,B,$);const X=g*Math.PI/12;l.set(Math.sin(X),Math.cos(X),S(-.044,.003,z));const _=S(-.54,.54,-r.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),S(-.043,.177,z)).lerp(f.set(1,1,1),V),s.addScaledVector(d.set(.159,.043,-.037),B*_),s.multiplyScalar(S(-.109,.097,z)*(.91+.09*V)),s.addScaledVector(d.set(.095,.186,.341),$),s.multiplyScalar(.062+.938*Math.abs(2*M-1)),o.set(.095,.158,.282).lerp(d.set(.415,.41,.527),S(-.255,-.045,z)),o.lerp(f.set(.863,.744,.736),S(-.091,.13,z)).lerp(d.set(1,1,1),V),o.addScaledVector(d.set(.058,.033,-.023),B*_),o.addScaledVector(d.set(-.036,.032,.079),B*(1-_)),v&&(s.multiplyScalar((1-.93*v)*(1-.46*x)),o.multiply(d.set(1-.175*v-.135*x,1-.105*v-.09*x,1-.044*v-.046*x)),o.addScaledVector(f.set(.105,.133,.161),k*E)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return u(Xl),{uniforms:h,update:u,sunward:r,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:n,weatherSurface:a,get hour(){return p}}}const D3=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,E3=`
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
`,B3=`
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
`,Za=6.35,No=22,Qn=.052,ga=()=>({p:new Ze,t:0,power:0,vapor:0});function ui(r,e,t,s,o){return r.p.copy(e),r.t=t,r.power=s,r.vapor=o,r}function V3(){const r=Array.from({length:Math.ceil(Za/Qn)+3},ga),e=ga(),t=ga(),s=ga(),o=new Ze,i=new Ze,a=Array.from({length:No*4},()=>new C0),n=new Ze,c=new Ze,l=Array.from({length:No*2},()=>new Ze),h={vortexTail:{value:l},vortexData:{value:a},vortexTotal:{value:0},vortexMin:{value:n},vortexMax:{value:c}};let d=0,f=0,p=0;const u=j=>r[(d+j)%r.length],g=(j,T,A,D)=>{d=(d+r.length-1)%r.length,f=Math.min(f+1,r.length),ui(u(0),j,T,A,D)},m=j=>j<0?t:j===0?e:u(j-1);function b(j,T,A){if(Math.max(j.power,T.power)<.007||A-T.t>Za+.23)return;const D=h.vortexTotal.value*4;o.subVectors(T.p,j.p);const C=o.lengthSq();C<5e-4||(a[D].set(j.p.x,j.p.y,j.p.z,A-j.t),a[D+1].set(o.x,o.y,o.z,j.t-T.t),a[D+2].set(1/C,j.power,T.power,Math.sqrt(C)),a[D+3].set(j.vapor,T.vapor,0,0),n.min(j.p).min(T.p),c.max(j.p).max(T.p),h.vortexTotal.value++)}const v=new Uint16Array(r.length+1),x=new Uint16Array(v.length),k=new Float64Array(v.length);function z(j,T,A){if(v[j]=T,k[j]=0,T<=j+1)return;const D=m(j),C=m(T);o.subVectors(C.p,D.p);const E=Math.max(1e-5,D.t-C.t);let V=E/1.9,B=j+T>>1;for(let $=j+1;$<T;$++){const X=m($),_=(D.t-X.t)/E;i.subVectors(X.p,D.p).addScaledVector(o,-_);const se=.27+(A-X.t)*.53,P=X.power-D.power-(C.power-D.power)*_,U=X.vapor-D.vapor-(C.vapor-D.vapor)*_,N=Math.max(X.power,D.power,C.power),Q=Math.max(i.lengthSq()*Math.min(1,N*10)/(se*se),P*P*219,U*U*43*N);Q>V&&(V=Q,B=$)}x[j]=B,k[j]=V}function M(j,T,A,D,C,E,V=1){const B=j-s.t,$=A.length(),_=S(445,600,T.y)*(1-S(2970,3120,T.y))*S(13,81,$)*(.62+.38*D)*(C?1.093:1)*S(0,.16,V);if((E||B<0||B>.2)&&(f=0,d=0,p=j,ui(s,T,j,_,V),g(T,j,_,V)),B>0&&!E)for(;p+Qn<=j;){p+=Qn;const P=R((p-s.t)/B);i.lerpVectors(s.p,T,P),g(i,p,s.power+(_-s.power)*P,s.vapor+(V-s.vapor)*P)}for(ui(e,T,j,_,V),ui(s,T,j,_,V);f>0&&j-u(f-1).t>Za+.17;)f--;if(h.vortexTotal.value=0,n.setScalar(1e8),c.setScalar(-1e8),!_&&!u(0).power){let P=!1;for(let U=1;U<f;U++)if(u(U).power>.007){P=!0;break}if(!P)return}if(_>.01){const P=19+_*(57+$*.202);ui(t,T,j+P/Math.max(52,$),.001,V),t.p.addScaledVector(A,P/$),b(t,e,j)}if(f){z(0,f,j);for(let P=1+h.vortexTotal.value;P<No;P++){let U=1,N=-1;for(let Y=0;Y<f;Y=v[Y])k[Y]>U&&(U=k[Y],N=Y);if(N<0)break;const Q=x[N],te=v[N];z(N,Q,j),z(Q,te,j)}for(let P=0;P<f;P=v[P])b(m(P),m(v[P]),j)}const se=.25+Math.max(n.length(),c.length())*2e-6;for(let P=h.vortexTotal.value-1;P>=0;P--){const U=a[P*4],N=a[P*4+1],Q=l[2*P],te=l[2*P+1];Q.set(U.x+N.x,U.y+N.y,U.z+N.z),te.copy(Q),Q.min(U).addScalar(-se),te.max(U).addScalar(se),P+1<h.vortexTotal.value&&(Q.min(l[2*P+2]),te.max(l[2*P+3]))}n.addScalar(-92),c.addScalar(92)}return{advance:M,uniforms:h}}function G3(r){const e=V3(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new Ze,o=new Ze;let i=-1,a=-1,n=0,c=!1,l=0,h=0,d=0;function f(p){const{p:u,v:g,clock:m}=p,b=m-i,v=p.transit!==a||b<0||b>.218||o.distanceToSquared(u)>(4+b*383)**2;if(!v&&b<=0)return;o.copy(u),a=p.transit,i=m,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,n=0,c=!1,h=0,l=u.y):t.age+=b;const{x,y:k,z}=u,M=k>540&&k<3050,j=(E,V,B)=>r(x+E,k+V,z+B,m,1,p.weather?.cover||0);let T=0,A=0;if(M){T=j(0,0,0)*.38+(j(6,3,-3)+j(-6,-3,3))*.21+(j(-2,7,-4)+j(2,-7,4))*.1;const E=.5*(j(-7,-32,4)+j(7,-32,-4)),V=.49*j(0,-58,0)+.27*(j(9,-52,-7)+j(-9,-51,7));A=S(.01,.68,Math.max(T,j(0,16,0)*.73,E,j(0,-17,0),.61*V))}t.near+=(A-t.near)*(v?1:1-Math.exp(-b*(A>t.near?21:9.4))),e.advance(m,u,g,p.boost,p.paired||p.film!==null,v,t.near),t.density=T,t.inside+=(S(.016,.69,T)-t.inside)*(v?1:1-Math.exp(-b*(T>t.inside?7.7:13.4)));const D=g.y>7&&u.y>=d-.001;if(d=k,t.wind=Math.max(t.inside,.61*t.near)*S(10,150,p.speed),v)return;if(D&&T>.18?(n<.01&&(l=k),n+=b*(.17+.83*T)*Math.min(292,g.y),h=Math.max(h,g.y),n>23&&k-l>31&&(c=!0)):!D||!M?(n=h=0,c=!1):c||(n=Math.max(0,n-b*31)),c&&T<.28&&.25*j(0,13,0)+.26*j(2,29,1)+.24*j(-2,55,0)+.16*j(3,90,0)+.09*j(0,135,0)<.091&&T<.173){const V=S(-.007,.118,Zl(p.hour,s).y);V>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=V*(.39+.61*S(8,131,h))*(.72+.28*S(23,121,n)),t.crossings++),n=h=0,c=!1}const C=t.age;t.light=t.strength*S(0,.079,C)*(1-S(.096,1.52,C))*Math.exp(-1.17*Math.max(0,C-.112)),t.edge=t.strength*S(0,.065,C)*(1-S(.074,.453,C))}return{state:t,advance:f,uniforms:e.uniforms,sample:r}}const H3=`
uniform vec4 vortexData[${4*No}];
uniform int vortexTotal;
uniform vec3 vortexTail[${No*2}];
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
  for(int i=0;i<${No};i++){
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
  float heal=1.-smoothstep(1.22,${Za},t);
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
`;function U3(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(f){const p=new Float32Array(884736),u=Float32Array.from({length:f*f*f},s),g=new Int32Array(96),m=new Int32Array(96),b=new Float32Array(96);for(let x=0;x<96;x++){const k=x*f/96;g[x]=Math.floor(k),m[x]=(g[x]+1)%f;const z=k-g[x];b[x]=z*z*(3-2*z)}let v=0;for(let x=0;x<96;x++)for(let k=0;k<96;k++){const z=(g[x]*f+g[k])*f,M=(g[x]*f+m[k])*f,j=(m[x]*f+g[k])*f,T=(m[x]*f+m[k])*f,A=b[x],D=b[k];for(let C=0;C<96;C++){const E=g[C],V=m[C],B=b[C];p[v++]=((u[z+E]*(1-B)+u[z+V]*B)*(1-D)+(u[M+E]*(1-B)+u[M+V]*B)*D)*(1-A)+((u[j+E]*(1-B)+u[j+V]*B)*(1-D)+(u[T+E]*(1-B)+u[T+V]*B)*D)*A}}return p}const a=i(6),n=i(12),c=i(24),l=i(48),h=new Float32Array(884736);for(let f=0;f<950;f++){const p=s()*96,u=s()*96,g=s()*96,m=6+s()*6,b=1/(m*m);for(let v=Math.ceil(g-m);v<=g+m;v++){const x=(v-g)**2;for(let k=Math.ceil(u-m);k<=u+m;k++){const z=x+(k-u)**2;if(z>m*m)continue;const M=((v+96)%96*96+(k+96)%96)*96;for(let j=Math.ceil(p-m);j<=p+m;j++){const T=1-(z+(j-p)**2)*b,A=M+(j+96)%96;T>h[A]&&(h[A]=T)}}}}for(let f=0;f<884736;f++)o[f*4]=255*(.58*a[f]+.25*n[f]+.12*c[f]+.05*l[f]),o[f*4+1]=255*(.64*h[f]+.22*c[f]+.14*l[f]),o[f*4+2]=255*a[f],o[f*4+3]=255*(.55*n[f]+.3*c[f]+.15*l[f]);const d=new S1(o,96,96,96);return d.minFilter=d.magFilter=ri,d.wrapS=d.wrapT=d.wrapR=ia,d.needsUpdate=!0,d}function W3(r){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(r)for(let i=0;i<768;i++)for(let a=0;a<768;a++){const n=i*768+a,c=r[i*3*(768*3)+a*3],l=a&&i?t[n-768-1]-12*.63/.52:0;t[n]=Math.max(c,l),s[n]=Math.max(0,Math.min(255,Math.round(t[n]/8)))}const o=new Rn(s,768,768,oa);return o.minFilter=o.magFilter=ri,o.needsUpdate=!0,o}function O3(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let n=-5;n<=5;n++)for(let c=-5;c<=5;c++)o.push([n,c,Math.exp(-(n*n+c*c)/3.5)]);let i=427;for(let n=0;n<1024;n++)s[n]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let n=0;n<1024;n++){let c=0;for(let d=1;d<1024;d++)s[d]<s[c]&&(c=d);const l=c%32,h=c>>5;t[c]=n>>2,s[c]=1e3;for(const[d,f,p]of o)s[(h+f&31)*32+(l+d&31)]+=p}const a=new Rn(t,32,32,oa);return a.wrapS=a.wrapT=ia,a.needsUpdate=!0,a}const Jl=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${D3}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,N3=`
${Jl}
${E3}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,eh=`
${Jl}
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
`,Q3=`
${eh}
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
`,I3=`
${eh}
${H3}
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
${B3}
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
`,Y3=`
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
`;function $3(r){const{data:e,width:t}=r.image,s=new Float64Array(4);function o(n,c,l){n=n*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(n),d=Math.floor(c),f=Math.floor(l);n-=h,c-=d,l-=f,h=(h%t+t)%t,d=(d%t+t)%t,f=(f%t+t)%t;const p=h===t-1?4-4*t:4,u=d===t-1?(1-t)*4*t:4*t,g=f===t-1?(1-t)*4*t*t:4*t*t,m=4*(h+t*(d+t*f));for(let b=0;b<4;b++){const v=m+b,x=(e[v]*(1-n)+e[v+p]*n)*(1-c)+(e[v+u]*(1-n)+e[v+p+u]*n)*c,k=(e[v+g]*(1-n)+e[v+p+g]*n)*(1-c)+(e[v+u+g]*(1-n)+e[v+p+u+g]*n)*c;s[b]=(x*(1-l)+k*l)/255}return s}function i(n,c,l,h,d,f){const p=(c-674)/889;if(p<-.11||p>1)return 0;const u=n-1500,g=l+2550,m=n-1.65*h,b=l+.482*h,[v,x,k,z]=o((m-1060)*138e-6,c*206e-6,(b-500)*138e-6),M=l+1147*(k-.493)-436*S(-70,1441,n),j=(1-S(1480**2,3890**2,u*u+g*g))*(1-S(-2940,-1009,M)),T=(1-S(-4420,-2910,l))*(1-S(.2,.71,p)),A=p+(z-.47)*.27+(.5-v)*.115;if(A<=0)return 0;const D=1-S(840,2200,Math.hypot(n-380,l+420)),C=S(-.03,.308,A+.191*k+.151*z-.182),E=j*(1-S(.213,.68,p))*(.25+.75*C),V=D*.157+.361*(1-S(0,.222,A))+.359*p*p+.152*S(-3390,-1480,l)*(1-C)+.064*S(-3130,-1420,l)*(1-S(-710,406,l));let B=v+.131*(k-.5)+.331*j+.411*T+.316*E-V-.657-.043*S(-1570,821,l);const $=((n-112)/571)**2+((l-2617)/467)**2,X=(p-.49+.171*(z-.5))/.195;B=Math.max(B,.459+.411*(k-.5)+.255*(x-.54)-.536*$-.51*X*X);const _=-.707107*(n-2450+l+3250),se=.707107*(n-2450-l-3250),P=S(32,234,_)*(1-S(1310,2080,_))*(1-S(109,564,Math.abs(se)+148*(k-.48))),U=.17+.21*(x-.48)+.11*(z-.47)+.0049*(1208-c);B+=(Math.max(U-.045,Math.min(U+.147,B))-B)*P*S(824,1039,c);const N=((_+84)/242)**2+(se/320)**2;if(B=Math.min(B,.0062*(1066-c)+.584*N+.513*(x-.47)),f>0){const Y=.384+.83*(v-.5)+.27*(x-.43)-2.54*(A-.411)**2;B+=Math.max(0,Y-B)*f}if(B<-.27)return 0;const[Q,te]=o(m*69e-5+z*.057,c*69e-5+z*.057,b*69e-5+z*.057);if(B+=.338*(te-.486)+.182*(Q-.5),B<.22){const[Y,I]=o(m*.00236+.1+Q*.11,c*.00236+h*72e-5+Q*.11,b*.00236+.4+Q*.11);if(B+=.124*(I-.527)+.072*(Y-.5),d){const[,ce,,Z]=o(m*.00671+Y*.09,c*.00671+Y*.09+h*.001,b*.00671+Y*.09+.1);B+=.044*(ce-.528)+.031*(Z-.5)}}return S(.008,.149,B)*S(0,.13,A)*(1-S(.83,1,p))}function a(n,c,l,h,d){const f=(c-1530)/1450;if(f<=0||f>=1)return 0;const p=n-2.13*h,u=l+.659*h,g=S(1630,2870,Math.hypot(n-1500,l+2550)),[m,,b,v]=o(93e-6*p+.017,146e-6*c+.17,101e-6*u+.51);let x=m+.22*v+.085*b-.824+.128*(g-1)+.022-.144*S(-2850,-860,l);if(x-=.36*(1-S(0,.231,f))+.257*f*f,x<-.231)return 0;const[k,z]=o(p*49e-5+m*.079,c*49e-5+m*.079,u*49e-5+m*.079);x+=.346*(z-.417)+.163*(k-.5);const M=.17*k+h*4e-4,[j,T,,A]=o(p*.00152+M,c*.00152+M,u*.00152+M);return x+=.114*(T-.52)+.071*(A-.5),d&&Math.abs(x)<.177&&(x+=.048*(o(p*.004731+j*.117,c*.004731+j*.117,u*.004731+j*.117)[1]-.57)),S(.024,.159,x)*S(0,.19,f)*(1-S(.666,1,f))}return(n,c,l,h=0,d=1,f=0)=>Math.max(i(n,c,l,h,d,f),a(n,c,l,h,d))}const _r=7.5,Pt=r=>({value:r});function ba(r,e,t){const s=new M0;s.setAttribute("position",new Y0([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new je({uniforms:r,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),a=new Et(s,i);return a.frustumCulled=!1,a.renderOrder=9998,a}class K3{light=C3();weather=nc();preview=nc();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new fs(512,512,{depthBuffer:!1,format:V2});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new fs(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new Rn(t,2304,2304,oa,Hl),this.source.magFilter=this.source.minFilter=Yr,this.source.needsUpdate=!0;const o=U3();this.flow=G3($3(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:Pt(1080),skyEye:Pt(this.eye),uJitter:Pt(O3()),uShift:Pt(0),uCeiling:Pt(W3(t)),uNoise:Pt(o),uTime:Pt(0),uBow:Pt(0),uQuality:Pt(1),uClip:Pt(new Ft),uDepth:Pt(null),uTexel:Pt(new Ft),uLayer:Pt(this.layer.texture),cloudShade:Pt(this.projected.texture),cloudOrigin:Pt(this.origin),groundHeight:Pt(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=ba(i,N3,"sky"),e.add(this.sky),this.shadow=ba(i,Q3,"shadow"),this.march=ba(i,I3,"cloud"),this.resolve=ba(i,Y3,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:a,eye:n,origin:c,centre:l,light:h}=this;n.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(_r),a.uTime.value=s,a.uQuality.value=o;const d=s-this.before;if(d!==0){const u=this.rider.set(i.x,i.y,i.z+32).multiplyScalar(_r);this.speed.copy(u).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(u),this.before=s,this.flow.advance({p:u,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:R(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:f,z:p}=n;(Math.hypot(f-l.x,p-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(f/24),24*Math.round(p/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const a=R(Math.round(o.uQuality.value),0,2),n=Math.min([.32,.528,.715][a],Math.sqrt([145e3,536e3,128e4][a]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*n)),l=Math.max(1,Math.ceil(s.height*n));i.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const Xr=["雷","水","木","火","土"],Ja=["头饰","胸甲","护腕","护腿","鞋子","饰品"],d0=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],A1=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],th={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},Ni=(r,e)=>th[r]+" +"+e+(["crit","break","heal","haste","damage"].includes(r)?"%":""),n0=(r,e,t,s,o,i,a,n)=>({slot:r,name:e,icon:t,stat:s,n:o,token:i,source:a,desc:n}),bt=[n0(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),n0(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),n0(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),n0(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),n0(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),n0(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),n0(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),n0(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),n0(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),n0(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),n0(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),n0(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),n0(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],Cn=(r,e)=>!e.token||r.opened.includes(e.token)||r.flags.includes(e.token),P1=(r,e)=>bt.find(t=>t.name===r.gear[e]&&t.slot===e&&Cn(r,t))||bt[e],sh=(r,e)=>e===6?r.weapon==="old"?13:14:bt.indexOf(P1(r,e)),oh=r=>r===6?[13,14]:bt.flatMap((e,t)=>e.slot===r?[t]:[]),ih=["root","force","step","soul","mind"],ot=(r,e,t,s,o,i,a,n=!1)=>({x:r,y:e,name:t,icon:s,bonus:o,n:i,parent:a,short:n}),Qs=[ot(50,93,"起手式","sword","attack",1,[]),ot(26,81,"卸势 · 弹挡","guard","poise",6,[0]),ot(74,81,"巧方 · 偏锋","sword","crit",2,[0]),ot(11,61,"弹招 · 震击","heavy","break",4,[1]),ot(89,61,"借劲身法","roll","step",2,[2]),ot(11,40,"蓄势 · 重劈","attack","force",2,[3]),ot(50,61,"完美弹反","sword","poise",9,[3,4]),ot(89,40,"反震 · 卸劲","guard","defense",6,[4]),ot(11,23,"崩决 · 裂地","burst","break",7,[5]),ot(89,23,"身形 · 乘风","roll","step",3,[7]),ot(50,40,"大结点","spell","attack",3,[6]),ot(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),ot(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),ot(50,2,"终极绝技","burst","crit",4,[11,12]),ot(16,74,"小树杈","sword","attack",1,[1],!0),ot(31,57,"小树杈","burst","damage",6,[3],!0),ot(30,38,"小结点","sword","force",3,[5],!0),ot(69,38,"小结点","roll","step",3,[7],!0),ot(69,57,"小结点","guard","root",2,[4],!0),ot(84,74,"小树杈","pack","energy",6,[2],!0),ot(50,77,"小树杈","flame","break",3,[0],!0),ot(50,20,"极意 · 破阵","art","soul",4,[10],!0)],_3=["step","force","break","haste","soul","root","heal"],cc=[3,3,8,9,4,3,14],lc=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function pn(r,e){const t=Qs[e],s=_3[r];return e===10?{...t,name:"大结点 · "+A1[r],bonus:s,n:cc[r]}:e===0?{...t,name:"起手式 · "+lc[r][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][r]}:r===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:lc[r][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:H(1,Math.round(cc[r]/2))}:t}const L1=(r,e)=>r+"-"+e,Qi=(r,e,t)=>t===0||r.skills.includes(L1(e,t)),R1=(r,e,t)=>Qs[t].parent.every(s=>Qi(r,e,s)),ti=(r,e)=>e<4||e===4&&(r.flags.includes("under")||r.chapter>=1)||e===5&&r.seen.includes("falls")||e===6&&r.cleared.includes("watcher"),Zr=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function ah(r){return H(0,4+(r.level-1)*2+Se(r.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>r.flags.includes(e)).length+ +(r.chapter>=3)*2+ +(r.chapter>=4)*3-r.skills.length)}const nt=(r,e)=>{let t=0;for(const s of r.gear){const o=X3.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of r.skills){const o=nh.get(s);o&&o.bonus===e&&(t+=o.n)}return t},X3=new Map(bt.map(r=>[r.name,r])),nh=new Map(d0.flatMap((r,e)=>Qs.map((t,s)=>[L1(e,s),pn(e,s)]))),rh=r=>J(.7,.082+(nt(r,"crit")+nt(r,"mind")*.56)*.01),ch=r=>1.5+nt(r,"damage")*.01+nt(r,"mind")*.011,Jr=r=>1+nt(r,"break")*.01+(r.school===2?.12:0)+nt(r,"force")*.017,lh=r=>r.level*4+nt(r,"root")*2+nt(r,"defense")+(r.school===5?14:0)+(r.element===4?16:0),un=r=>1-R(nt(r,"haste")/100,0,.39),Z3=r=>[8,7,8,6,6].map((e,t)=>e+r.level*2+nt(r,ih[t]));function J3(r){r.element=R(Se(r.element),0,4),r.school=R(Se(r.school),0,6),r.gear=Ja.map((e,t)=>P1(r,t).name),r.skills=r.skills.filter(e=>nh.has(e)&&!e.endsWith("-0")),ti(r,r.school)||(r.school=2)}const hh=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],Es=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],C1=["doses","tea","balm","elixir"],e1=r=>r[C1[r.quick]],t1=r=>(1+nt(r,"heal")*.01)*(r.element===2?1.2:1);function ed(r,e){return e==="burst"?r.element===0?1.15:1:e==="spell"?(1+nt(r,"soul")*.034)*(r.school===4?1.16:1)*(r.element===1?1.16:1):e==="heavy"?(r.school===1?1.18:1)*(r.element===3?1.12:1):e==="wheel"||e==="lunge"?r.school===3?1.15:1:r.school===0&&e!=="riposte"?1.12:1}const dh=r=>r.school===4?15:18,s1=r=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][r.quick],Gt=2106161,In=4805223,Xs=16776689,va=12963802;function td(){const r=[],e=[],t=[],s=[];function o(c,l,h,d=!1){const f=r.length/3,p=d?c:c+1;for(let u=0;u<=l;u++)for(let g=0;g<p;g++){const[m,b,v,x,k=0]=h(g/c,u/l,g,u),z=new g0(x);if(r.push(m,b,v),e.push(z.r,z.g,z.b),s.push(k),u<l&&g<c){const M=f+u*p+g,j=f+u*p+(g+1)%p;t.push(M,j,M+p,j,j+p,M+p)}}}function i(c,l=0,h=9){o(h,c.length-1,(d,f,p,u)=>{const[g,m,b,v,x,k=0]=c[u];return[l+k+b*w(G*d),m+v*q(G*d),g,x]},!0)}function a(c,l,h,d,f,p,u,g=8){o(g,5,(m,b)=>{const v=F*(b-.5);return[c+d*w(m*G)*q(v),l+f*q(m*G)*q(v),h+p*w(v),u]},!0)}i([[-.344,.01,.015,.021,Gt],[-.246,.008,.075,.086,va],[-.12,0,.108,.124,Xs],[.01,0,.127,.124,Xs],[.191,.009,.088,.075,Xs],[.322,.016,.042,.034,va],[.43,.014,.014,.013,Gt]],0,12),i([[-.913,.096,.004,.004,Gt],[-.835,.102,.043,.049,Gt],[-.742,.088,.028,.031,Gt],[-.621,.089,.029,.03,Gt],[-.491,.059,.031,.034,Gt],[-.344,.014,.036,.044,Gt],[-.243,.012,.047,.049,Xs]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),a(0,.115,-.836,.044,.043,.073,Xs),a(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){a(c*.041,.117,-.859,.009,.012,.013,Gt,6),i([[.156,-.02,.024,.025,In],[.323,-.038,.014,.013,Gt],[.551,-.047,.009,.009,Gt],[.597,-.044,.014,.014,In],[.648,-.051,.009,.009,Gt],[.941,-.063,.007,.008,Gt],[1.031,-.068,.001,.001,In,.022*c]],c*.034,5),o(7,12,(l,h)=>{const d=w(h*F),f=.065+.979*h,p=-.18-.072*w(h*F)+.149*h*h+l*(.312+.178*d-.148*h),u=.058+.041*d+.062*w(F*l)-.036*l-.089*h*h;return[c*f,u,p,l>.91?va:Xs,.93]});for(let l=0;l<19;l++){const h=l/18,d=H(0,(h-.56)/.44),f=.111+.88*h,p=.006+.33*d,u=.046+.022*h+.015*d,g=.272+.14*w(F*h)-.151*d*d,m=-.025+.038*q(F*h);o(3,6,(b,v)=>{const x=f+p*v+(b-.5)*u*1.58*(1-v**4),k=m+v*g-(b-.5)*p*.23,z=.059+.075*w(F*h)-.084*h*h-.049*v+.028*w(F*v)-.015*b+.009*w(4*l)*v;return[x*c,z,k,v<.25?va:l%3?Gt:3158852,1+.34*v]})}for(let l=0;l<4;l++)o(2,4,(h,d)=>[(.016+l*.024+.051*d+(h-.5)*.054*(1-d**4))*c,.075-.042*d+.024*w(F*d),.15+d*(.335-.033*l),d<.34?Xs:Gt])}const n=new M0;return n.setAttribute("position",new Y0(r,3)),n.setAttribute("color",new Y0(e,3)),n.setAttribute("plume",new Y0(s,1)),n.setIndex(t),n.computeVertexNormals(),n}const sd=`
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
`,od=At+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function mi(r,e,t,s){const o=new Bt(s.map(([a,n,c])=>y(a,n,c)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:r,start:t,road:o,range:i,speed:e}}const hc=[mi(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),mi(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),mi(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),mi(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),mi(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function id(r,e){const t=hc.reduce((m,b)=>m+b.count,0),s=td(),o={value:0},i=new vs(new Float32Array(t*3),3).setUsage(K0);s.setAttribute("stroke",i);const a=new je({name:"丹顶鹤",uniforms:{...r.uniforms,stamp:o},vertexColors:!0,vertexShader:sd,fragmentShader:od,side:ht}),n=new qo(s,a,t);n.name="群鹤 · 沿溪",n.instanceMatrix.setUsage(K0),n.frustumCulled=!1,n.count=0,e.add(n);const c=new Ul,l=y(),h=y(),d=y(),f=y(),p=y(),u=m=>Math.atan2(-m.x,-m.z);function g(m,b){let v=0,x=1/0;o.value=m;for(const[k,{count:z,start:M,road:j,range:T,speed:A}]of hc.entries()){const D=M+m*A;for(let C=0;C<z;C++){const E=C+k*11,V=Math.ceil(C/2),B=(C%2?1:-1)*V*(2.91+.52*q(E*13))+.44*w(m*.56+E),$=V*(3.18+.96*w(1.25*E))+.43*w(m*.53+E),X=Zt((D-$)/T);if(j.getPointAt(X,f),f.distanceToSquared(r.cam.position)>(r.quality===0?135:256)**2)continue;j.getTangentAt(X,l),j.getTangentAt(Zt(X-.008),h),j.getTangentAt(Zt(X+.008),d);const _=u(l),se=R(Be(u(d)-u(h))*A*A/(T*.016*10),-.58,.58),P=m*(8.88+.62*q(E*3.1))+E*2.16,U=.054+.936*S(-.64,.19,w(m*.87+E*.94)+.95*l.y);f.x+=q(_)*B,f.z-=w(_)*B,f.y+=.73*w(m*.53+E*.93)+.053*U*q(P)+.12*B*se;const N=f.distanceTo(b);N<x&&(x=N,p.copy(f));const Q=S(8.6,1.46,N);f.y+=3.6*Q,f.x+=Q*2.6*(C%2?1:-1),c.position.copy(f),c.rotation.set(Math.asin(l.y)+.034*q(m*.5+E*.93)+Q*.26,_+.035*w(m*.94+E*.91),se+.038*w(m*.71+E),"YXZ"),c.scale.setScalar(.858+.068*q(E*5.7)),c.updateMatrix(),n.setMatrixAt(v,c.matrix),i.setXYZ(v,P,H(U,Q),E),v++}}return n.count=v,v&&(n.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),x}return{update:g,closest:p}}const r0=(r,e,t,s,o,i,a)=>({id:r,name:e,x:t,z:s,r:o,look:i,desc:a}),Ke=[r0("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),r0("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),r0("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),r0("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),r0("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),r0("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),r0("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),r0("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),r0("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),r0("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),r0("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),r0("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),r0("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],en=Object.fromEntries(Ke.map(r=>[r.id,r])),Ws=-176,Os=-208,ad=352,Ii=704,ct=Ii+1,t0=ad/Ii,Ne=(r,e,t,s=!1)=>({name:r,pts:t,width:e,stone:s}),ci=[Ne("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Ne("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Ne("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Ne("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Ne("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Ne("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Ne("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Ne("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Ne("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Ne("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Ne("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Ne("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Ne("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Ne("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Ne("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Ne("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Ne("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Ne("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Ne("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Ne("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Ne("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],fh=[Ne("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Ne("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Ne("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Ne("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],ph=[Ne("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Ne("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Ne("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Ne("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],Dn=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],ya={x:3,z:-93},si={x:6.2,z:2.45},Uo={x:-86,z:43},Lt=(r,e,t,s,o,i=12,a=0)=>({x:r,z:e,w:t,d:s,rot:o*F/180,y:i,type:a}),Ns=[Lt(9.6,-11.35,10.3,6,-9,12,3),Lt(-9.4,-12.2,9.7,6.2,13,12,2),Lt(-16.3,-1.52,6.4,5.3,77,12,2),Lt(-10,14.4,7.3,5.4,169),Lt(10.8,13.1,8.2,5.3,-149),Lt(17.8,7.2,5.5,4,-83,12,2),Lt(-7.9,-23.6,6.6,4.7,14,13.5),Lt(6.5,-23.2,7,6,-36,13.3,1),Lt(-20.1,-16.9,5,4.7,125,11.9,2),Lt(-24.7,-2,7,5,70,11.6,1),Lt(-17.7,19.8,6,4.5,140,11.3,2),Lt(-8.1,24.7,6.6,5,165,11.3),Lt(9.5,23.5,7.5,4.5,-151,11.5,2),Lt(22.8,-5.7,7.4,5,-45,11.9,1),Lt(21.9,14.1,6.6,5.6,-130,11.4),Lt(16.8,-20.3,6.3,5,-21,12.2,2)];function nd(r,e,t){const s=r-t.x,o=e-t.z,i=w(t.rot),a=q(t.rot);return{x:a*s-i*o,z:i*s+a*o}}function yo(r,e){const t=s=>oe(r-s.x,e-s.z);return oe(r,e)<4.85?Ke[1]:t(Ke[2])<7.3?Ke[2]:W(r)<22&&W(e)<19?Ke[0]:W(r+34)<11&&W(e-18)<9||r<-26&&r>-46&&e>26&&e<34?Ke[5]:r>74&&e<-117||r>86&&e<-104?Ke[12]:r>33&&r<83&&e<-73||r>53&&r<84&&e<-54?Ke[11]:r<-36&&e<-62?Ke[3]:r<-32&&e<-6.2&&e>=-62&&r>-82?Ke[4]:r<-34&&e>-25?Ke[6]:r>24&&e>=-71&&e<25?Ke[9]:e>47&&r>=-36&&r<25?Ke[7]:r>=24&&e>=25?Ke[8]:e<-28?Ke[10]:Ke[0]}function ys(r,e=.6){const t=new Bt(r.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const rd=ct*ct,Vt=()=>new Float32Array(rd),Ut=Vt(),Bs=Vt(),Qo=Vt(),Yi=Vt(),gt=Vt(),uh=Vt(),$0=Vt(),o1=Vt(),i1=Vt(),mh=Vt(),gh=Vt(),dc=Vt(),a1=Vt(),bh=Vt(),vh=Vt(),mn=Vt(),xa=r=>R(Math.floor(r/t0),0,Ii);function n1(r,e,t,s,o){const i=xa(r-Ws),a=xa(e-Os),n=xa(t-Ws),c=xa(s-Os);for(let l=a;l<=c;l++)for(let h=i;h<=n;h++)o(l*ct+h,Ws+h*t0,Os+l*t0)}function fc(r,e){const t=ys(r,1.3),s=r.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const i=t[o-1],a=t[o];let n=r.width;if(s){let l=1/0;for(let h=1;h<r.pts.length;h++){const d=r.pts[h-1],f=r.pts[h],p=fn(i.x,i.z,d[0],d[1],f[0],f[1]),u=oe(i.x-L(d[0],f[0],p),i.z-L(d[1],f[1],p));u<l&&(l=u,n=L(d[3]??r.width,f[3]??r.width,p))}}const c=n+(e?10:6);n1(i.x-c,i.z-c,i.x+c,i.z+c,(l,h,d)=>{const f=fn(h,d,i.x,i.z,a.x,a.z),p=h-L(i.x,a.x,f),u=d-L(i.z,a.z,f),g=it(p*p+u*u),m=L(i.y,a.y,f);if(e){if(r.name==="gorge"&&(d<46.35||h<-47)||r.name==="main"&&(d>46.35||d<-52.25)||r.name==="head"&&(d>=-52.25||d<-108.3)||r.name==="head"&&d>=-60&&W(h+56)>11||r.name==="east"&&d<-127.3)return;const b=g-n;if(b<mn[l]){const v=1/H(.01,oe(a.x-i.x,a.z-i.z));o1[l]=(a.x-i.x)*v,i1[l]=(a.z-i.z)*v,mn[l]=b,bh[l]=n,gt[l]=m,uh[l]=r.name==="east"?1:0,vh[l]=r.name==="gorge"?3:r.name==="east"?1.05:2.5,a1[l]=r.name==="gorge"?1:0}}else{const b=r.name==="ford"||r.name==="bank"||r.name==="streamside"||r.name==="headland",v=1-S(n*.69,n+(b?2.78:5.4),g),x=v-R(g/n)*6e-4;x>dc[l]&&(mh[l]=m,gh[l]=v,dc[l]=x);const k=1-S(n-.3,n+.42,g+Te(h*.83,d*.83)*.32);Bs[l]=H(Bs[l],k),r.stone&&(Qo[l]=H(Qo[l],k))}})}}function Ye(r,e,t,s,o,i){const a=(r-t)/o,n=(e-s)/i;return 1-S(.04,1,a*a+n*n)}function cd(r,e){const t=St(r*.069,e*.069),s=Te(r*.5,e*.5),o=S(108,165,H(W(r),W(e+32)));let a=12+S(22,110,-e)*27+S(36,130,W(r))*9+o*(31+t*28)+(5*t+s*.27+Te(.022*r,.022*e)*8)*S(20,70,oe(r,e));if(a+=Ye(r,e,-63,-82,39,38)*4+Ye(r,e,-119,-65,37,39)*17,a+=Ye(r,e,-78,-55,24,21)*20+Ye(r,e,-36,-54,12,17)*12,r<-66&&r>-104&&e<-48&&e>-104){const l=Ye(r,e,-87,-69,13.1,12.4),h=Ye(r,e,-82,-80,14,17);a=L(a,50.6+t*7,h),a=L(a,57.85+t*2+s*.29,l)}if(a+=Ye(r,e,86,46,42,50)*9+Ye(r,e,37,-42,19,30)*9,a+=Ye(r,e,52,56,37,35)*6.66,a+=Ye(r,e,61,-102,28,25)*22,r<-41&&e>9){const l=Ye(r,e,-93,51,55,49),h=25.76-.374*(r+95)-.144*(e-53)+t*1.69+s*.33,d=J(26.13+.031*(r+99)+t*1.29,h);a=L(a,d,l),a+=Ye(r,e,-82,41,9.75,6.9)*1.12}if(r>69&&e<-51){const l=S(103,128,r)*S(-51,-91,e)*S(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=Ye(r,e,155,-146,21,18)*11+Ye(r,e,148,-82,20,19)*5;a=L(a,h+d-S(142,170,r)*13,l);const f=S(69,79,r)*S(-99,-123,e)*S(-169,-143,e);a=L(a,40.7-.132*(e+124)+t*6.3,f);const p=1-S(4,13,W(e+123.5)+t*2);r>124?a=L(a,40.18+t*1.16,p*S(124,132,r)*S(151,139,r)):r<97&&(a=L(a,40.24+t*1.37,p*S(66,74,r)))}const n=103+.15*(e+120)+w(e*.12)*2,c=1-S(14,29,W(r-n)+t*4.8);if(a=L(a,12.7+t*3,c*S(56,106,-e)*S(135,128,-e)),a=L(a,7+t*3,Ye(r,e,54,-74,36,17)),r>70&&e<-52&&e>-117){const l=S(70,82,r)*S(112,90,r)*S(-117,-105,e)*S(-52,-65,e);a=L(a,J(a,15.4+t*8.7+s*1.12),l)}return a=L(a,13+t*2,Ye(r,e,-1,70,55,28)),e<-52.25&&(a=L(a,e<-108.3?57:39.7,Ye(r,e,-59,-75,31,51))),e>=-52.25&&(a=L(a,9+t*1.2,Ye(r,e,-57,-42,24,20))),e>=46.35&&(a-=Ye(r,e,-1,53,21,17)*17),a}function ld(){mn.fill(100),gt.fill(-200);for(const r of ph)fc(r,!0);for(const r of ci)fc(r,!1);n1(-176,-208,176,144,(r,e,t)=>{let s=cd(e,t);const o=oe(e,t),i=gh[r];if(gt[r]>-100){const a=mn[r]+St(e*.5,t*.5)*.85,n=bh[r],c=gt[r],l=R(-a/n),h=c-S(0,.8,l)*vh[r]+Te(e*.55,t*.55)*.18,d=a1[r]?4:.66;s=L(h+R(a,0,8)*d,s,S(0,a1[r]?7:8.5,a)),Yi[r]=1-S(.4,3.7,a)}if(t>25&&t<35&&e>-40&&e<-23&&(s=L(s,7.12+Te(e*.76,t*.83)*.16,Ye(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=L(s,7.48+Te(e*.57,t*.51)*.14,Ye(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=L(s,8.26+Te(e*.63,t*.74)*.24,Ye(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const n=Ye(e,t,-14.66,75.44,17.31,7.29)*S(72.04,73.93,t);s=L(s,19.39+St(e*.24,t*.22)*1.21,n)}if(s=L(s,12,1-S(18,30,o)),s=L(s,mh[r]+.022*Te(e*1.65,t*1.65),i),o<11.6&&(s=12,Bs[r]=1,Qo[r]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const a=lt(e,t,10);if(a?.name==="board"){const{pt:n,d:c,y:l}=a,h=a.side,d=S(39,46,n.x)*S(-115,-109,n.z)*(1-S(6.3,11.5,c)),f=St(e*.28,t*.28),p=Ye(e,t,71.43,-67.25,8,14),u=L(l+13.36+10.13*f,l+2.91+3.63*f,p),g=(.69*Te(e*.48,t*.48)+.36*f)*S(1.87,3.53,c),m=L(u,l-21+f*3.48,S(-5.81,-1.42,h+g));s=L(s,m,d);const b=1-S(1.7,2.4,c);s=L(s,J(s,l-.18),b)}}if(t<-113){const a=J(e-78,132.5-e),n=12+1.5*Te(e/5,t/5),c=S(.59,6.95,a+Te(e*.18,t*.29)*.85)*S(14.3,3,W(t+123.5));s=L(s,J(s,n),c),W(t+123.5)<2&&a>=0&&(s=J(s,39.89-.32*a))}}if(e>-14&&e<15&&t<-93&&t>-118){const a=1-S(6.6,11.6,oe(e-1.2,t+104.8));s=L(s,37.3+Te(e*.71,t*.71)*.041,a),Qo[r]=H(Qo[r],a*.83),Bs[r]=H(Bs[r],a*.92)}Ut[r]=s});for(const r of Ns)n1(r.x-11,r.z-11,r.x+11,r.z+11,(e,t,s)=>{const o=nd(t,s,r),i=H(W(o.x)-r.w/2,W(o.z)-r.d/2),a=1-S(.45,2.6,i);a>0&&(Ut[e]=L(Ut[e],r.y,a*(1-Bs[e]*S(.4,2.6,i))),$0[e]=H($0[e],a))})}function u0(r,e,t){const s=R((e-Ws)/t0,0,Ii-.001),o=R((t-Os)/t0,0,Ii-.001),i=Se(s),a=Se(o),n=a*ct+i,c=s-i,l=o-a;return L(L(r[n],r[n+1],c),L(r[n+ct],r[n+ct+1],c),l)}const ue=(r,e)=>u0(Ut,r,e),Je=(r,e)=>u0(gt,r,e),Pe=(r,e)=>u0(Bs,r,e),S0=(r,e)=>oe(ue(r+.5,e)-ue(r-.5,e),ue(r,e+.5)-ue(r,e-.5)),$i=(r,e)=>y(ue(r-.5,e)-ue(r+.5,e),1,ue(r,e-.5)-ue(r,e+.5)).normalize(),D1=fh.map(r=>({name:r.name,w:r.width,path:ys(r,.55)}));function lt(r,e,t=0){let s=1/0,o=null;for(const{path:i,w:a,name:n}of D1)if(!(n==="stone"&&(r<-47||r>-21||e<9||e>28))&&!(n==="wood"&&(r<34||r>55||e<1||e>12))&&!(n==="board"&&(r<30-t||r>84+t||e>-54+t||e<-122-t))&&!(n==="rope"&&(r<73-t||r>138+t||e>-118+t||e<-130-t)))for(let c=1;c<i.length;c++){const l=i[c-1],h=i[c],d=fn(r,e,l.x,l.z,h.x,h.z),f=r-L(l.x,h.x,d),p=e-L(l.z,h.z,d),u=f*f+p*p;u<s&&u<(a+t)**2&&(s=u,o={d:it(u),side:(p*(h.x-l.x)-f*(h.z-l.z)<0?-1:1)*it(u),pt:l.clone().lerp(h,d),dx:f,dz:p,w:a,name:n,y:L(l.y,h.y,d)})}return o}function yh(r,e){const t=lt(r,e);return t?H(t.y,ue(r,e)):ue(r,e)}function hd(r,e){const t=y(0,1,0);let s=ne(72729);function o(a,n,c){return!(lt(a,n,c*.39)||Pe(a,n)>.16||u0($0,a,n)>.24||Pe(a+c,n)+Pe(a-c,n)+Pe(a,n+c)+Pe(a,n-c)>.43)}function i(a,n,c,l,h){const d=ue(a,n),f=c*.5;if(d<Je(a,n)-.61||!o(a,n,f)||S0(a,n)>2.3||e.blocked(a,n,d+.14,f*.41))return;const p=c*h,u=c*(.54+.37*s()),g=p*(.27+s()*.23),m=$i(a,n).lerp(t,.83).normalize(),v=new We().setFromUnitVectors(t,m).multiply(O(.18*s()-.09,l,.22*s()-.11)),x=s()<.62,k=c<1.72?x?"moss":"bank":s()<.43?"gneiss":"ledge",z=x?14739887:15591135;if(r.add(k,y(a,d+g-p*.5,n),v,[c,p,u],K(z,1.23+s()*.57),Se(20*s()),!0),g>.43&&e.disk(a,n,J(c,u)*.364,d-p*.74,p*1.19,g>1),!(c<1.02))for(let M=0;M<7;M++){const j=G*s(),T=f*(.54+.56*s()),A=a+q(j)*T,D=n+w(j)*T,C=ue(A,D);if(C<Je(A,D)||!o(A,D,.13)||S0(A,D)>1.69)continue;const E=s()<.67;r.add(E?"fern":"flower",y(A,C-.078,D),O(.14*w(j),s()*G,.13*q(j)),.69+s()*.9,K(E?14216615:16378348,.81+.42*s()),M)}}for(const[a,n,c,l,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=ne(Se(a*7941+n*1757));for(let d=0;d<l;d++){const f=d?c*(.32+1.06*s()):0,p=s()*G,u=c*(d?.14+.6*s():1);i(a+f*q(p),n+f*w(p),u,h+s()*.47-.17,.41+.41*s())}}for(let a=0;a<74;a++){s=ne(71649+a*117);const c=a%2===0?7.42+s()*24.7:-9.21-s()*22.81,l=44+.48*s()+(1-H(0,c)*.027)*s()*6.42,h=ue(c,l);if(!o(c,l,2.42)||h<1.2)continue;const d=1.55+s()**1.4*6.87,f=.51+1.12*s(),p=J(19,h+13)*(.42+.57*s()),u=a%3?"granite":"gneiss",g=-.34+s()*.76;r.add(u,y(c,h-p+f,l),O((s()-.5)*.26,g,(s()-.5)*.41),[d,p,2.85+d*.55],K(15719618,1.18+s()*.66),a);for(let m=0;m<3;m++)r.add("fern",y(c+(s()-.5)*d*.31,h+.05,l+s()),s()*G,1.16+s()*.92,K(11849859,.86+s()*.56),m)}for(const a of ci){const n=ys(a,.883);for(let c=1;c<n.length;c++){const l=n[c],h=n[c-1];if(oe(l.x,l.z)<16||(s=ne(Se(17913+l.x*157.26+l.z*614.51)),s()>.482||lt(l.x,l.z,.31)))continue;const d=Math.atan2(l.z-h.z,l.x-h.x)+F*.5,f=(s()>.51?-1:1)*a.width*L(.68,1.23,s()),p=1+Se(5*s()),u=d+s()*1.24;for(let g=0;g<p;g++){const m=l.x+f*q(d)+(s()-.5)*.71,b=l.z+f*w(d)+(s()-.5)*.71,v=ue(m,b),x=Pe(m,b);if(v<Je(m,b)||u0($0,m,b)>.2||S0(m,b)>1.12)continue;const k=.054+s()**1.7*(x>.55?.142:.48),z=k*(.37+s()*.32),M=$i(m,b),j=new We().setFromUnitVectors(t,M);j.multiply(O(s()*.22,u+s()*.62,s()*.13));const T=s()>.43?15721679:13618613;r.add(g%4?"bank":"moss",y(m,v-.153*z,b),j,[k,z,k*(.42+.64*s())],K(T,.88+.57*s()),c+g,!0)}}}}function dd(r,e){const t=ne(5681);function s(l,h,d,f){const p=ei(f);return(u,g,m,b,v=1,x=0,k=16777215,z=1,M=0)=>{const j=y(g,m,b).applyQuaternion(p).add(y(l,h,d)),T=p.clone().multiply(ei(x));if(r.add(u,j,T,v,K(k,z),M),["barrel","ladder","stump"].includes(u)&&m<.42){const A=Array.isArray(v)?v[1]:v*(u==="barrel"?.89:u==="ladder"?1.27:.55);e.disk(j.x,j.z,u==="stump"?.32:.285,j.y-.14,A+.12,!1)}}}const o=s(0,12,0,0);o("bucket",.084,.762,.168,1.145,.17,14735816,1.14),o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,O(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const a=Ns[0],n=s(a.x,a.y,a.z,a.rot);n("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),n("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),n("axe",-4.67,.779,4.08,1.26,O(.09,1.27,-1.99),11843006),n("stool",-1.3,.14,2.42,1.14,-.61,16767656),n("hammer",-1.42,1.184,1.14,1.63,O(-.22,.25,F*.5),14209215,1.27),n("hammer",1.94,.135,4.21,1.43,O(0,.25,-.31)),n("basket",-4.18,1.141,1.23,1.41,.21),n("bucket",1.21,.14,2.41,1.26,.52,12565169),n("barrel",4.71,.14,2.08,.95,1.65,12034443),n("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),n("ladder",-2.69,.14,-1.69,1.35,1.42),n("broom",-1.94,.14,2.88,1.12,O(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;n("splinter",h,.018,d,.37+t()*.57,t()*G,14729367,1.32,l)}for(let l=1;l<Ns.length;l++){const h=Ns[l],d=s(h.x,h.y,h.z,h.rot),f=h.d*.5,p=h.w*.5,u=l%2===0?1:-1;l%3!==1&&d("barrel",(p-.71)*u,.052,f+.96,.77+t()*.32,t()*G,11707016,1.09,l),l>1&&(l%4===1||l===3)&&d("ladder",(p-.5)*u,.032,f+1.29,.99+t()*.21,-.23,11970186,1.38),d(l%3===2?"stool":"basket",(p-.72)*-u,.074,f+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&d("bucket",(p-1.29)*u,.091,f+1.26,1.14,G*t(),13812654),d("broom",1.03*u,.065,f+1,.87+t()*.14,O(-.42,.27,-.26*u),13548196),l%3===0&&d("pot",1.74*-u,.092,f+1.34,1.02,3.8*t(),12238761)}const c=s(si.x,12,si.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",q(h)*1.17,-.047,w(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],O(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=l>3;for(let f=0;f<(d?6:3);f++)o(f===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*G,14218145,1.18,f)}}function fd(r){const e=ne(7441),t=y(0,1,0);function s(o,i,a,n,c){const l=ue(o,i),h=S0(o,i);if(l<Je(o,i)-.042||h>.9||u0($0,o,i)>.23||Pe(o,i)>.41||lt(o,i,.47))return;const d=$i(o,i).lerp(t,n==="root"?.11:.75).normalize(),f=new We().setFromUnitVectors(t,d).multiply(ei(e()*G)),p=.81+e()*.73,u=n==="fern"?14808493:n==="flower"?16378865:15458001;r.add(n,y(o,l-(n==="root"?.032:.026)*a,i),f,a,K(u,p),c)}for(const o of ci){const i=ys(o,1.56);for(let a=1;a<i.length;a++){const n=i[a],c=i[a-1];if(oe(n.x,n.z)<19)continue;const h=Math.atan2(n.z-c.z,n.x-c.x);for(const d of[-1,1]){if(e()<.32)continue;const f=h+F*.5*d,p=u0(Yi,n.x,n.z)>.27||o.name==="bamboo"||o.name==="brook",u=p||e()>.51?"fern":"flower";for(let g=0;g<(u==="fern"?2:3);g++){const m=o.width*(.96+e()*.41),b=n.x+q(f)*m+e()-.5,v=n.z+w(f)*m+e()-.5;s(b,v,(u==="fern"?.71:.85)+e()*(p?1.05:.79),u,Se(30*e()))}e()<.19&&s(n.x+q(f)*(o.width+.29),n.z+w(f)*(o.width+.29),.56+e()*.69,"root",a)}}}for(let o=0;o<9300;o++){const i=e()*260-130,a=e()*229-134;if(oe(i,a)<23||Te(.11*i,.13*a)<-.14)continue;const n=u0(Yi,i,a)>.16,c=n||e()>.43?"fern":e()>.28?"flower":"splinter";s(i,a,.78+e()*(n?1.27:.81),c,o)}for(const[o,i,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let n=0;n<22;n++){const c=e()*G,l=e()*2.25;s(o+q(c)*l,i+w(c)*l,a*(.84+e()*.61),n%5?"fern":"flower",n)}}const Ms=r=>Se(r/8);class pd{bins=new Map;ray=new X1;local=new X1;target=y();a=y();b=y();c=y();hit=y();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),i={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let a=Ms(s.min.x);a<=Ms(s.max.x);a++)for(let n=Ms(s.min.z);n<=Ms(s.max.z);n++){const c=a*1024+n;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(i)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a:i,b:a,c:n,local:c,hit:l}=this,h=o.at(s+.21,this.target),d=Ms(J(e.x,h.x)),f=Ms(H(e.x,h.x)),p=Ms(J(e.z,h.z)),u=Ms(H(e.z,h.z)),g=++this.tick;for(let m=d;m<=f;m++)for(let b=p;b<=u;b++){const v=this.bins.get(m*1024+b);if(v)for(const x of v){if(x.stamp===g)continue;x.stamp=g;const{mesh:k,bounds:z}=x;if(J(e.y,h.y)>z.max.y||H(e.y,h.y)<z.min.y||!o.intersectsBox(z))continue;c.copy(o).applyMatrix4(x.local);const M=k.index,j=k.attributes.position,T=M?.count??j.count;for(let A=0;A<T;A+=3){if(i.fromBufferAttribute(j,M?M.getX(A):A),a.fromBufferAttribute(j,M?M.getX(A+1):A+1),n.fromBufferAttribute(j,M?M.getX(A+2):A+2),!c.intersectTriangle(i,a,n,!1,l))continue;const D=l.applyMatrix4(x.world).distanceTo(e);if(!(D<.025||D>s+.18)&&(s=H(.17,D-.172),s<=.17))return .17}}}return s}}const O0=9,Yn=(r,e)=>Math.floor(r/O0)*1024+Math.floor(e/O0);class xh{sight=new pd;floor=yh;terrain=ue;water=Je;limit=(e,t)=>W(e)<=152&&t<=110&&t>=-179;support=(e,t)=>H(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,i,a){const n={x:e,z:t,y:s,hw:o*.5,hd:i*.5,c:q(a),s:w(a)},c=oe(o,i)*.5;for(let l=Math.floor((e-c)/O0);l<=Math.floor((e+c)/O0);l++)for(let h=Math.floor((t-c)/O0);h<=Math.floor((t+c)/O0);h++){const d=l*1024+h;this.treads.has(d)||this.treads.set(d,[]),this.treads.get(d).push(n)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const i=this.treads.get(Yn(e,t));if(i)for(const a of i){if(a.y<=o||a.y>s+.32)continue;const n=e-a.x,c=t-a.z;W(n*a.c-c*a.s)<=a.hw&&W(n*a.s+c*a.c)<=a.hd&&(o=a.y)}return o};cells=new Map;add(e){const t=oe(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/O0);s<=Math.floor((e.x+t)/O0);s++)for(let o=Math.floor((e.z-t)/O0);o<=Math.floor((e.z+t)/O0);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,a,n=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+a,hw:o*.5,hd:i*.5,c:q(n),s:w(n),round:!1,camera:c})}disk(e,t,s,o,i,a=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:a})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,J(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+W(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,a=t-o.z;if(o.round){const p=i*i+a*a,u=o.hw+s;if(p>=u*u)return null;const g=it(p);return{x:g>0?i/g:1,z:g>0?a/g:0,len:u-g}}const n=i*o.c-a*o.s,c=i*o.s+a*o.c;if(W(n)>o.hw+s||W(c)>o.hd+s)return null;const l=n-R(n,-o.hw,o.hw),h=c-R(c,-o.hd,o.hd),d=it(l*l+h*h);if(d>s)return null;if(d>1e-5)return{x:(l*o.c+h*o.s)/d,z:(h*o.c-l*o.s)/d,len:s-d};if(o.hw-W(n)<o.hd-W(c)){const p=n<0?-1:1;return{x:o.c*p,z:-o.s*p,len:s+o.hw-W(n)}}const f=c<0?-1:1;return{x:o.s*f,z:o.c*f,len:s+o.hd-W(c)}}blocked(e,t,s,o=.37,i=1.6,a=!1){const n=this.cells.get(Yn(e,t));if(n){for(const c of n)if(!(a&&!c.camera||s>=c.y1||s+i<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get(Yn(e.x,e.z));if(!i)break;let a=0;for(const n of i){if(e.y+.16>=n.y1||e.y+s<=n.y0)continue;const c=this.hit(e.x,e.z,t,n);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),a++)}if(!a)break}}move(e,t,s,o=.355,i=!1){const a=H(1,Math.ceil(oe(t,s)/.134)),n=t/a,c=s/a,l=y();for(let h=0;h<a;h++){l.copy(e);let d=!1;for(let f=0;f<3;f++){if(f===1&&W(n)<1e-6||f===2&&W(c)<1e-6)continue;e.copy(l),f!==2&&(e.x+=n),f!==1&&(e.z+=c),this.push(e,o);const p=this.support(e.x,e.z),u=p-l.y;if(!this.limit(e.x,e.z)||u>.33||!i&&u<-.73)continue;const g=e.x-l.x,m=e.z-l.z,b=oe(g,m);if(!(b<1e-6||b>H(.34,.27+W(n)+W(c)))){if(u>b*.68&&!lt(e.x,e.z,.36)){const v=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),x=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),k=(v*g+x*m)/(.58*b);if(k>1.11&&Pe(e.x,e.z)<.71||k>1.67||u>b*2.36+.037)continue}if(!(!i&&u<-.025&&u<-.89*b&&this.support(e.x+.36*g/b,e.z+.36*m/b)<p-.724)){(!i||u>0)&&(e.y=p),d=!0;break}}}d||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,a=e.z+t.z*o,n=e.y+t.y*o;if(H(this.terrain(i,a)+.18,this.water(i,a)+.117)>n||this.blocked(i,a,n-.12,.15,.27,!0)){s=H(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const ud=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function wh(r){const e=ne(19392);for(const[t,s,o,i]of ud){const a=5+Math.floor(e()*6);for(let n=0;n<a;n++){const c=n===0?o:o*(.13+e()**1.6*.48),l=G*e(),h=n===0?0:o*(.81+e()*1.5),d=t+q(l)*h,f=s+w(l)*h,p=Je(d,f),u=n===0?i:c*L(-.36,.47,e());p<ue(d,f)+.13||Pe(d,f)>.04||lt(d,f,.51)||r(d,f,p,c,u)}}}function md(){const r=o1.slice(),e=i1.slice(),t=new Float32Array(gt.length);function s(o,i,a,n,c){const l=Math.round((o-Ws)/t0),h=Math.round((i-Os)/t0),d=Math.ceil((1.35+3.81*n)/t0),f=h*ct+l,p=o1[f],u=i1[f];for(let g=h-d;g<=h+d;g++)for(let m=l-d;m<=l+d;m++){const b=g*ct+m,v=Ws+m*t0-o,x=Os+g*t0-i,k=p*v+u*x,j=(v*u-x*p+Te(o*.86+k*.47,i)*.17)/(.24+n*.85+H(0,k)*.22),T=k/(k<0?.32+n*1.31:.82+3.71*n),D=(1-S(.06,1.47,oe(T,j)))*R(.74+c*.87)*S(.08,.52,n);t[b]=H(t[b],D);const C=j*D*(1.91-2.78*S(-.11,.35,T));r[b]+=u*C+p*D*.28,e[b]+=p*-C+u*D*.28}}return wh(s),o=>{const i=r[o],a=e[o],n=R(oe(i,a),.31,1.59);return[i/n,a/n,t[o],n]}}function gd(r,e){const t=r.terrain(),s=64,o=[];function i(c){const l=[],h=(d,f)=>f*(s+1)+d;for(let d=0;d<s;d+=c)for(let f=0;f<s;f+=c){const p=f===0||d===0||f+c===s||d+c===s,u=h(f,d),g=h(f,d+c),m=h(f+c,d+c),b=h(f+c,d);if(!p){l.push(u,g,b,g,m,b);continue}const v=h(f+c/2,d+c/2),x=(k,z,M)=>{const j=M?c:1;for(let T=0;T<j;T++)l.push(k+(z-k)*T/j,k+(z-k)*(T+1)/j,v)};x(u,g,f===0),x(g,m,d+c===s),x(m,b,f+c===s),x(b,u,d===0)}return new j1(l,1)}const a=i(2),n=i(4);for(let c=0;c<ct-1;c+=s)for(let l=0;l<ct-1;l+=s){const h=new M0,d=[],f=[],p=[],u=[],g=[];for(let m=0;m<=s;m++)for(let b=0;b<=s;b++){const v=(m+c)*ct+b+l,x=Ws+(b+l)*t0,k=Os+(m+c)*t0,z=Ut[v];d.push(x,z,k);const M=$i(x,k);p.push(M.x,M.y,M.z);let j=0;for(const C of[2,6,14,30])v<ct*C||v>=Ut.length-ct*C||(j+=R(((Ut[v-C]+Ut[v+C]+Ut[v-ct*C]+Ut[v+ct*C])*.25-z)/(C*.55)));let T=H(.31,1-j*.32);const A=1+St(.08*x,.08*k)*.27;T*=A,f.push(T,T,T);const D=S(16,48,x)*S(58,2,k)*S(-80,-12,k);if(u.push(Bs[v],Qo[v],Yi[v],R($0[v]+D*.92)),b&&m&&oe(x-.25,k-.25)>1.22){const C=b+(s+1)*m,E=C-s-2;g.push(E,C-1,E+1,E+1,C-1,C)}}h.setAttribute("position",et(d,3)),h.setAttribute("normal",et(p,3)),h.setAttribute("color",et(f,3)),h.setAttribute("mask",et(u,4)),h.setIndex(g),ws(h,t,e).name="Land · "+c+","+l,h.computeBoundingSphere(),g.length===s*s*6&&o.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(c,l=!1)=>{const h=l?1/0:[37,54,72,103][r.quality];for(const d of o){const f=d.at.distanceTo(c),p=f<h?d.full:f<h*1.87?a:n;d.geo.index!==p&&d.geo.setIndex(p)}}}const bd=r=>Array.from({length:r},(e,t)=>t);function vd(r,e){const t=ne(r),o=new G2(1,e).getAttribute("position"),i=new X0,a=1.3+t()*.82,n=t()*100,c=t()*.35-.18;for(let f=0;f<o.count;f++){const p=o.getX(f),u=o.getY(f),g=o.getZ(f),m=St((p*2.2+u)*a+n,g*3.31-.61*u),b=1/it(H(.11,1-(.35+.12*yd(r))*(1-H(W(p),W(u),W(g))))),v=(.97+m*.21)*b,x=p*v+c*u,k=u*v+.055*Te(p*6,g*6),z=g*v,M=.63+.41*S(-.64,.05,k)+m*.19;i.vertex(x,k,z,p,u,16777215,M),i.idx.push(f)}const l=i.geometry(),h=l.getAttribute("normal"),d=l.getAttribute("position");for(let f=0;f<d.count;f++){const p=y(d.getX(f),d.getY(f),d.getZ(f)).normalize(),u=y(h.getX(f),h.getY(f),h.getZ(f)).lerp(p,.57).normalize();h.setXYZ(f,u.x,u.y,u.z)}return l}const yd=r=>Te(r*1.734,r*.735)*.5+.5;function xd(r,e,t,s){let o=ne(1542424557),i=ne(72635);const a=(b,v)=>L(b,v,o()),n={tips:[],ledges:[],outcrops:[]},c=ne(810),l=new Kl(92),h=b=>new g0(1.01,1.055,1.185).multiplyScalar(b),d=(b,v,x,k,z,M,j,T,A,D=0)=>{s.add(b,y(v,x,k),O((i()-.5)*.17,z,D),[M,j,T],h(A))},f=(b,v,x,k,z,M,j,T=!1)=>{const C=a(-.4,.4)*z,E=a(-.36,.36)*M,V=o()*G,B=K(o()>.4?16774631:14739962,a(.74,1.18)),$=o(),X=bd(25).map(()=>a(.82,1.2)),_=l.get(b,v).shape(o()>.42?"cliff":"crag"),se=_.start,P=a(.43,.79),U=a(2,15),N=$*.5-.25,Q=U*3.92,te=R(.48+.58*Te(Q,.18),.12,.94),Y=S(.12,.41,$)*S(.14,.54,te),I=ue(b,v),ce=k+J(1.91,z*.22);for(let Z=0;Z<=35;Z++){const ee=Z/35,ge=w(ee*17+V)*.037+Te(U,ee*6.6)*.071,pe=S(.69,.83,q((ee+V)*31.5))*.056,be=L(1.16,P,S(.03,.96,ee))+ge+.013*w(ee*47)+pe;for(let le=0;le<=25;le++){const ke=V+le*G/25,Me=w(ke),ve=q(ke),he=St(Me*3.7+U+ee*.86,ve*3.7-ee*1.35),fe=w(5*ke+2.4*N*ee)-.51*q(ke*3+3.1*he),Ve=R(.89+.111*Te(Me*1.7+U,ve*1.4-$)+N*Me*.25,.66,.97),Ce=S(Ve,1.024,ee),ze=L(.984,te,Ce),we=1/it(1-.58*(1-H(Me*Me,ve*ve))),Fe=be*X[le%25]*we+.21*he+.091*fe,De=Z===35?0:H(.037,Fe*ze),me=(.025*he+.008*Te(ee*7.2,le%25))*(k-x),ye=R(he*.19+.46+Me*N+.22*w(ke-$*6.18)),Ie=Z===35?0:L(me,(ye-.74)*J(5,z*.61),S(.86,1,ee)),vt=L(x,ce,ee)+Ie,Z0=S(.08,.82,ee)*S(1.011,.8,ee),Ge=b+Me*De*z+C*ee+Z0*z*.122*w(ee*6+V),ks=v+ve*De*M+E*ee+Z0*M*.21*q(ee*6+V),Ys=(.66+.37*S(.05,.57,ee))*(.874+.32*he+.12*fe);if(_.vertex(Ge,vt,ks,le/25,ee,B,Ys),le>0&&Z>0){const yt=se+Z*26+le,o0=yt-25-2;_.quad(o0,o0+1,yt,yt-1)}if(le<25&&vt>I+7&&z>2.48&&De>.095&&Z>35*.41&&Z<35&&(Z===34&&Y>.3&&c()<.17||Z<34&&c()<.026)){const yt=(.73+c()**1.8*2.2)*R(z*.24,.54,1.42);n.ledges.push([Ge-Me*yt*.031,vt-yt*.08,ks-ve*yt*.031,yt])}}}if(o()>.16||T){const Z=R(z*a(.4,.78),2.6,8);Y>.12&&n.tips.push([b+C,ce-.21,v+E,Z*(.44+.71*Y)])}if(z>2.4&&k>x+17){const Z=ue(b,v),ee=k-Z,ge=Math.atan2(-b,-v-14)+(i()-.5)*.55,pe=z>5.7?4:2;if(ee>8)for(let be=0;be<pe;be++){const le=.09+.76*(be+i()*.72)/pe,ke=(ee*le+Z-x)/(k-x),Me=ge+(be%2?.49:-.53)+(i()-.5)*.47,ve=L(1.09,P*.88,ke),he=ve*(.36+i()*.26),fe=b+C*ke+z*he*w(Me),Ve=v+E*ke+M*he*q(Me),Ce=z*ve*(1.27+i()*.49),ze=J(Ce*1.81,ee*(.26+.28*i())),we=Z+le*ee-.29*ze;if((fe+56)**2+(Ve+53)**2<70||Pe(fe,Ve)>.028||lt(fe,Ve,H(1,Ce*.35)))continue;const Fe=i()>.54?"ledge":i()>.46?"granite":"gneiss";d(Fe,fe,we,Ve,Me,Ce,ze,M*ve,1.18+i()*.44,(i()-.5)*.23)}}T&&t.disk(b,v,J(z,M)*.79,x,k-x,!0)},p=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[b,v,x,k,z]of p){const M=5+Se(o()*4);for(let j=0;j<M;j++){const T=o()*G,A=j===0?0:a(.45,1.18),D=b+k*w(T)*A,C=v+z*q(T)*A,E=j===0?.76:a(.21,.59);Pe(D,C)>.1||lt(D,C,k*E+2)||[0,1,2,3,4,5,6,7].some(V=>Pe(D+q(V*F/4)*k*E,C+w(V*F/4)*z*E)>.17)||f(D,C,ue(D,C)-21,j?L(x,ue(D,C),a(.16,.47)):x,k*E,z*E,!0,!0)}}l.finish(r,e,"Granite needles");function u(b,v,x,k,z,M,j=0,T=!0){const A=Se(o()*4),D=K([13949150,15658468,14475750,13684943,15921895][Se(o()*5)],a(.89,1.33)),C=O(a(-.22,.22),o()*G,a(-.19,.19));if(j===2){const E=i()>.44?"ledge":i()>.47?"granite":"gneiss",V=x<-103&&b>64?b>100?-F*.5:F*.5:0,B=O((i()-.5)*.094,V+(i()-.5)*1.1,(i()-.5)*.143),$=H(1,J(4,Math.ceil(z/k*.566))),X=2.24*k,_=M*1.96;for(let se=0;se<$;se++){const P=z*2/$,U=v-z+(se+.5)*P;s.add(se%2?"ledge":E,y(b,U,x),B,[X*(.86+i()*.25),P*1.15,_],h(1.25),0,!0)}}else{const E=j?"moss":"bank",V=A+Se(i()*5);s.add(E,y(b,v,x),C,[2.07*k,2.09*z,M*2.13],D.multiplyScalar(1.33),V,!0)}if(T&&z>.46&&k>.32&&v+z>ue(b,x)+.31&&t.disk(b,x,J(k,M)*.84,v-z,z*1.9,z>1.1),z>1.9){const E=y(0,z*.61,0).applyQuaternion(C).add(y(b,v,x));lt(E.x,E.z,1.3)||n.outcrops.push([E.x,E.y,E.z])}}const g=b=>{o=ne(179233+Math.imul(31991,b)),i=ne(617+Math.imul(38567,b))};for(let b=0;b<6400;b++){g(b);const v=a(-147,149),x=a(-172,106),k=ue(v,x),z=S0(v,x),M=u0(Yi,v,x);if(oe(v,x)<31||Pe(v,x)>.05||lt(v,x,2)||z>1.95||M<.32&&z<.5&&St(v*.071,x*.071)<.19&&o()>.059)continue;const j=(z>.8?.58:.18)+o()**2*(z>.75?2.15:.85);Pe(v+j,x)+Pe(v-j,x)+Pe(v,x+j)+Pe(v,x-j)>.14||W(k-Je(v,x))<1.9&&M>.88&&o()>.52||u(v,k-.21*j,x,j,j*a(.49,1.37),j*a(.77,1.22),o()>.24?0:1)}for(let b=0;b<12800;b++){g(8e3+b);const v=a(-80,103),x=a(-86,77),k=ue(v,x),z=k-Je(v,x);if(z<-1.4||z>1.3||Pe(v,x)>.01||lt(v,x,1))continue;const M=.1+o()**2*1.17;Pe(v+M,x)+Pe(v-M,x)+Pe(v,x+M)+Pe(v,x-M)>.22||u(v,k-.09*M,x,M,M*a(.39,.96),M*a(.68,1.35),o()<.28?1:0)}g(22e3);for(const[b,v]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const x=b===-56?7:b===0?-13:b===-61?40:13,k=b===-56?32:b===0?20:b===-61?16:29;for(const z of[-1,1])for(let M=0;M<29;M++){const j=k*(.2+o()*.91),T=a(.87,3.86),A=b+z*((b===-56?6.37:b===0?7.1:4.7)+o()*6.7+T),D=v+o()*3;lt(A,D,T+1.8)||u(A,x+j*.41,D,T,j*.66,T*a(.73,1.3),2)}}u(-86,ue(-86,43)-.274,43,3.8,2.4,3.1,1),u(-88,ue(-88,46)-.081,46,1.4,1.15,1.45,0),u(-83,ue(-83,44)-.157,44,1.6,1.16,1.34,0);for(const b of[-1,1])for(let v=0;v<34;v++){const x=a(-137,-103),k=a(1.15,3.96),z=(b===1?132:78)-b*(k*.62+a(.44,5.1));let M=ue(b===1?133.5:77,x)-a(.52,5.67);W(x+123.5)<k+2.3?M=J(M,33-k*.74):M+=a(-1.47,3.33),b===-1&&x>-124&&(M=J(M,35.9-k*.55)),!(M<16.3||Pe(z,x)>.025)&&u(z,9+(M-9)*.37,x,k,(M-9)*.63,k*a(.82,1.51),2,!1)}for(const[b,v,x,k,z]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const M=x-k;d("strata",b,x-M*.41-1,v-3.21,0,1.58*z,.36*M,4.4,1.19,.016);for(const j of[-1,1])for(let T=0;T<4;T++){const A=M*(.26+i()*.215),D=b+j*z*(.816+i()*.24),C=v-.73+i()*.73;d(T===0?"gneiss":T%2?"ledge":"granite",D,k+M*T*.202-A*.143,C,-j*.46,z*(.64+i()*.36),A,.58*z,1.25+i()*.18,.12*j)}}g(23102);const m=D1.find(b=>b.name==="board").path;for(let b=21;b<m.length-10;b+=4){const v=m[b],x=m[b+1],k=Math.atan2(v.z-x.z,x.x-v.x),z=w(k),M=q(k),j=4.42+o()*1.33,T=v.x-z*j,A=v.z-M*j,D=v.y+4.75+o()*6.33,C=13.13+o()*8.16,E=3.22+o()*3.22;d(b%3?"ledge":"granite",T,D-C,A,k,E,C,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&n.ledges.push([T+z,D-.48,A+M,3.54+o()*2.17]);const V=j-1.13,B=v.y+2.91+o()*4.1,$=o()-.5;if(b%3){d("moss",v.x-V*z,B-2.7,v.z-V*M,k+.21*$,3.63,2.75,2.35,1.52,.19*$);for(let X=0;X<4;X++){const _=V-1+.4*o();s.add("fern",y(v.x-_*z+M*(o()-.5)*1.74,B-.36+o()*.41,v.z-_*M-z*(o()-.5)*1.76),o()*G,.71+o(),h(1.26),X)}}}g(24125),d("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let b=0;b<=8;b++){const v=-63.3+b*1.87,x=-51.12+o()*.78,k=29.67+o()*.98,z=2.41+o()*1.42,M=4.23+o()*5.21;d(b%2?"granite":"ledge",v,k-M,x,(o()-.5)*.28,z,M,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[b,v,x,k,z,M]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])d("gneiss",b,x-M,v,.14,k,M,z,1.61,.046),k>4.46&&n.ledges.push([b,x-.65,v+.22,2.3+o()*2.16]);return g(26600),wh((b,v,x,k,z)=>{const M=.71*k;u(b,x+z-M*.84,v,k,M,k*(.68+.66*o()),o()<.56?1:0,z>.32)}),n}const Qe=13013584,kt=4276286,kh=10266286,zh=[];function wd(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of zh.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),a=Math.floor(o.z+188);for(let n=Math.max(0,a-8);n<=Math.min(319,a+8);n++)for(let c=Math.max(0,i-8);c<=Math.min(319,i+8);c++){const l=(n*320+c)*2,h=(c-159.5-o.x)**2+(n-187.5-o.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,o.toArray(e,l*4)):(t[l+1]=h,o.toArray(e,(l+1)*4)))}}const s=new Rn(e,320*2,320,Vl,Hl);return s.needsUpdate=!0,s}function So(r,e,t,s,o=1,i=!1){const a=r.frame(e,t,s,0,5),n=o,c=a.point(0,0,0),l=a.point(0,.731*n,0);zh.push(new C0(c.x,c.y,c.z,o));const h=a.shape("lamp");a.patch("lamp",i?16040311:12264728,28,12,(f,p,u)=>{const g=G*(f-.5),m=(.144+.124*Math.pow(H(0,w(p*F)),.73))*(1-.016*q(14*g))*n;u.set(w(g)*m,(p-.5)*.681*n,q(g)*m)},1,1,(f,p)=>(.53+.52*w(p*F))*(.973-.053*q(14*f*G))),h.fasten(l,n,0);for(const f of[-1,1])a.cyl(0,f*.355*n,0,.154*n,.086*n,"lamp",5251864,16),a.cyl(0,f*.403*n,0,.135*n,.024*n,"lamp",2955542,16);h.fasten(l,n,1);for(const f of[-1,1])for(const p of[.316,.38])a.cyl(0,f*p*n,0,.158*n,.012*n,"lamp",Qe,16,.158*n,!1);a.ball(0,-.501*n,0,.041*n,.043*n,.041*n,"lamp",Qe,8),a.cyl(0,-.558*n,0,.035*n,.032*n,"lamp",Qe,9),h.fasten(l,n,2),a.cyl(0,.565*n,0,.009*n,.332*n,"lamp",10576692,6);const d=i?11887910:10297105;for(const f of[-1,1]){const p=f*n;a.tube([y(0,-.4*n,0),y(.046*p,-.447*n,0),y(-.032*p,-.502*n,0),y(0,-.555*n,0)],.009*n,"lamp",d,5)}a.cyl(0,-.686*n,0,.041*n,.23*n,"lamp",d,9,.025*n);for(let f=0;f<13;f++){const p=f*G/13,u=q(p)*n,g=w(p)*n,m=.8+.034*w(f*12.66+c.x);a.tube([y(.023*u,-.56*n,.023*g),y(.033*u,-.641*n,.033*g),y(.054*u,-m*n,.054*g)],[.008*n,.009*n,.004*n],"lamp",K(d,.62+.61*W(w(f*4.29))),3)}h.fasten(l,n,3)}function Mo(r,e,t,s,o=.35,i=.74,a=!1){const n=r.frame(e,t,s),c=13938566;n.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[a?.083:i-.014,o*.8],[a?.083:i-.014,.001]],"wood",c,16,(l,h,d)=>d>=6?.44:1);for(const l of[.12,.78,.9])n.cyl(0,l*i,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",kt,16);if(n.ring(0,i,0,o*.87,o*.87,.018,"timber",c,16,4),i>.45)for(let l=0;l<14;l++){const h=G*l/14,d=(f,p)=>y(q(h)*o*f,p*i,w(h)*o*f);n.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function xo(r,e,t,s,o=1,i=!1){const a=r.frame(e,t,s),n=[[0,.17],[.021,.184],[.038,.176],[.07,.211],[.175,.262],[.27,.286],[.338,.295],[.393,.289],[.438,.268],[.474,.23],[.497,.193],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]],c=i?7749673:5519658;a.loft(n.map(([l,h])=>[l*o,h*o]),"ceramic",c,18,(l,h,d)=>d>15?.16:(.847+.095*w(3*h))*(d>3?1:.63));for(const[l,h]of[[.031,.186],[.318,.296],[.353,.296],[.43,.277],[.448,.264],[.58,.156]])a.ring(0,o*l,0,h*o,h*o,.006*o,"ceramic",l<.35?3153175:9528138,18,4);if(i){a.loft([[.479*o,.221*o],[.569*o,.166*o],[.617*o,.163*o],[.634*o,.103*o],[.638*o,.001]],"linen",9643290,22,(l,h,d)=>{const f=1+(.051-.01*d)*q(h*9);return l.x*=f,l.z*=f,d===0&&(l.y+=.038*o*q(h*3)),.92+.079*q(h*9)});for(const l of[0,1])a.ring(0,(.547+l*.016)*o,0,.19*o,.19*o,.012*o,"fiber",12949860,16,4);a.tube([y(0,.56*o,.18*o),y(.035*o,.51*o,.212*o),y(-.011*o,.4*o,.304*o)],.013*o,"fiber",12161886,4)}}function li(r,e,t,s,o=.78,i=.65,a=.67){r.box(e,t+i/2,s,o,i,a,"wood",13153686);for(const n of[-1,1]){for(const c of[-1,1])r.box(e+n*(o*.5-.048),t+i/2,s+c*a*.5,.1,i+.04,.054,"timber");r.box(e,t+.08,s+n*a*.5,o,.103,.046,"timber",14273976),r.box(e,t+i-.08,s+n*a*.5,o,.11,.048,"timber",15326142),r.box(e+n*o/2,t+i*.54,s,.046,i*.97,a*.17,"timber")}}function $n(r,e,t,s,o,i,a,n=!0){const c=r.frame(e,s,t,a);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*o/2,-.13,h*.44),y(l*o/2,i+.17,-h*.055),.049,.039,"wood");c.cyl(l*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-o/2-.22,i,0),y(o/2+.22,i,0),.043,.045,"wood"),n)for(let l=0;l<3;l++){const h=o*.246,d=(l-1)*o*.3,f=[1.03,.836,1.21][l],p=c.frame(d,i,0,0,5),u=[12367006,5729656,9389872][l];for(const g of[-1,1]){const m=f*(g<0?.712:1);p.patch("awning",u,22,18,(b,v,x)=>{const k=J(1,v*12)*F*.5,z=b*9.55+l*1.53,M=w(2*z);x.set((b-.5)*h+.035*v*v*w(z*.24),.057*q(k)-m*H(0,v-.063)+.019*v*w(b*8),g*(.057*w(k)+.024*v*v+.024*M*w(k))+.071*v*w(z*.59))},h,f,(b,v)=>{const x=W(b-.5)>.453||v>.97?.717:v>.86&&v<.945?1.597:1;return(.759+.112*q(b*19)+.124*(1-v))*x}),p.shape("awning").drape(23,m)}for(const g of[-1,1])c.box(d+g*h*.34,i+.058,.012,.029,.127,.047,"aged",13806973,O(-.32,0,.119*g))}}function tn(r,e,t,s,o,i,a){const n=ne(Math.round(e*1e3+t*100));r.cyl(e,t+.026,s,o,.053,"wood",11897692,22);const c=r.frame(e,t,s);for(let d=0;d<5;d++){const f=o+d*.005;c.ring(0,.049+.016*d,0,f,f,.011,"fiber",K(12818795,.923+.246*n()),26,4)}for(let d=0;d<26;d++){const f=d*G/26;c.rod(y(o*q(f),.029,o*w(f)),y((o+.03)*q(f),.119,(o+.03)*w(f)),.005,.007,"wood",13937778,4,!1)}const l=a===7310134?1:a===15649925?2:0,h=l===1?4:3;for(let d=0;d<h;d++){const f=o*(.868-.203*d),p=2*F*f,u=Math.max(5,Math.round(p/(l===1?.119:.106))),g=n()*G,m=(b,v,x=!1)=>{const k=q(b)*v,z=w(b)*v,M=.099+i*.918*d/(h-1)+n()*.012,j=.907+.22*n(),T=l===1,A=c.frame(k,M,z,O(n()*.49-.23,T?1.5-b+n()*.73:n()*G,n()*.47-.233));A.ball(0,0,0,.051*j,.047*j,(T?.068:.052)*j,"produce",K(a,.725+n()*.514),x?6:10),!l&&!x?(A.cyl(0,.052*j,0,.0034,.024,"wood",9792060,4),n()>.63&&A.ball(.018,.051*j,0,.032,.003,.013,"plain",6517048,5,O(0,.11,-.39))):l===2&&!x&&A.cyl(0,.047*j,0,.008,.024,"fiber",8812391,6,.004)};for(let b=0;b<u;b++)m(b*G/u+g,f);for(let b=f-.096;b>.045;b-=.099){const v=Math.ceil(b*G/.109);for(let x=0;x<v;x++)m(x*G/v,b,d<h-1)}m(0,0,d<h-1)}}function E1(r,e,t,s=.026,o=7,i=12820592){const a=t.clone().sub(e),n=a.length(),c=r.frame(e.x,e.y,e.z,new We().setFromUnitVectors(y(0,1,0),a.normalize()));c.cyl(0,n*.5,0,s*.85,n,"fiber",i,6);const l=H(4,Math.ceil(o*n*7));for(let h=0;h<2;h++){const d=[];for(let f=0;f<=l;f++){const p=f/l*o*n*G+h*F;d.push(y(w(p)*s*.67,f/l*n,q(p)*s*.67))}c.tube(d,s*.49,"fiber",K(i,1.03+.13*h),4)}}function gn(r,e,t,s,o=5){const i=ne(Math.floor(382*e+12*t));for(let a=0;a<o;a++)for(let n=0;n<o-a;n++){const c=e+(n+a*.5-o*.5)*.196,l=t+.12+a*.171,h=s+.31+i()*.14;r.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),r.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function Sh(r,e,t,s,o){const i=r.frame(e,t,s,O(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",Qe,8),i.box(0,.887,0,.164,.043,.044,"bronze",Qe),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const T0=(r,e,t=0,s=1)=>({...Dn[r],reach:e,drift:t,spray:s}),B1=[{...T0(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...T0(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...T0(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...T0(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...T0(1,4.79,-.33),w:14.73,z:45.02},{...T0(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...T0(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...T0(2,4.42,.95),z:-109.62,w:11.3},{...T0(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...T0(3,5.19,-.47),z:-128.61,w:8.37},{...T0(3,3.68,1.02,.62),x:110.08,w:2.87}],V1=[1,4,7,9].map(r=>{const e=B1[r];return new Ze(e.x+e.drift,e.z+e.reach,e.bottom)}),kd=`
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
}`,zd=At+xs+`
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
`;function Sd(r){for(let e=0;e<3;e++){const t=new X0,s=[];for(const[n,c]of B1.entries()){const{x:l,z:h,top:d,bottom:f,w:p,drift:u,reach:g,spray:m}=c;if(e>1&&m<.5)continue;const b=Math.max(17,Math.ceil(p*5.6)),v=Math.ceil(18+(d-f)*1.03),x=Math.sqrt((d-f)*2/9.81),k=(1.02+e*.048)/x;for(let z=0;z<=v;z++)for(let M=0;M<=b;M++){const j=M/b,T=z/v,A=T*T,D=n+e*11.13,C=(j-.5)*p,E=Te(C*.65,n*.83),V=Te(C*.91+1.8*e,n+.72),B=L(d+.034,f-.88,A)+Te(C*.73,5)*.086-.064*e,$=L(j-.5,C/p,.5)*p*(1-.051*w(T*3.14)+A*.138+e*.042),X=l+$+T*u+(.47*E+.076*w(T*13+j*6))*T,_=E*.51+.183*V,se=h+_+T*g*(.92+e*.109+.22*E+.143*V)+.133*w(C*5.4+T*5)*T,P=t.vertex(X,B,se,j,T);s.push(D,p,k,.58+.42*m),M&&z&&t.quad(P-b-2,P-b-1,P,P-1)}}const o=t.geometry();o.setAttribute("channel",et(s,4));const i=new je({uniforms:{...r.uniforms,uLayer:{value:e}},vertexShader:kd,fragmentShader:zd,transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0}),a=ws(o,i,r.water,0);a.name="飞瀑 · "+e,a.renderOrder=1+e}Md(r)}function Md(r){const e=new X0,t=[],s=[],o=ne(7046);for(const c of B1){const l=Math.ceil(c.w*c.spray*49),h=c.top-c.bottom;for(let d=0;d<l;d++){const f=d%4===0,p=o(),u=G*o(),g=o(),m=(.37+o()*.97)*(.61+R(h/21)*.58),b=q(u)*m*2.78,v=w(u)*m*2+2.03,x=1.74+m*(f?3.76:5.53),k=c.x+c.drift+(o()-.5)*c.w*.913,z=c.z+c.reach*(.87+.38*o())+o()*1.51,M=e.start,j=(f?.093+.103*o():.39+.42*o())*(h<10?.24:.81);for(const[T,A]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(k,c.bottom-.091,z,T,A),t.push(f?1.12+g*1.67:.026+.083*g,p,j,f?1:0),s.push(b,x,v);e.quad(M,M+1,M+2,M+3)}}const i=e.geometry();i.setAttribute("params",et(t,4)),i.setAttribute("velocity",et(s,3));const a=new je({uniforms:r.uniforms,transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0,vertexShader:`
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
   }`,fragmentShader:At+`
   varying vec4 v;
   varying float phase;
   void main(){
     float d=length(v.xy-.5);
     float a=(1.-smoothstep(.03,.495,d))*v.z;
     if(a<.003)discard;
     if(v.w>.5)a*=smoothstep(.19,.74,fbm2(v.xy*5.4+phase*1.65));
     gl_FragColor=vec4(vec3(.77,.947,1.16)*(.064+.85*uDay)+.19*uDirect,a);
   }`}),n=ws(i,a,r.effects,0);n.name="水雾 · 回落",n.renderOrder=3,n.frustumCulled=!1}const Mh=`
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
`,jd=`
${T1}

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
`,qd=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,Td=T1+Mh+`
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
`,Fd=`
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
}`,Ad=`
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
}`;function Pd(r){const e=r.r,t=ne(320781),s=31552,o=new Float32Array(s*4);for(let b=0;b<o.length;b++)o[b]=t();const i=new _0(2,2),a=y(),n=y(),c=y(),l=new vs(o,4);function h(b){const v=b===1,x=b===2,k=new Jo;k.setAttribute("position",i.attributes.position),k.setAttribute("scatter",l),k.setIndex(i.index);const z={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(v)},tick:{value:0},velocity:{value:a},leader:{value:n},viewportHeight:{value:1},tint:{value:y()}},M=new je({vertexShader:x?Td:jd,fragmentShader:qd,uniforms:z,depthWrite:!1,transparent:!0}),j=new Et(k,M);return j.name=v?"飞雪":x?"雨珠":"山雨",j.visible=!1,j.frustumCulled=!1,j.renderOrder=233+b,e.effects.add(j),(T,A,D)=>{if(j.visible=T>1e-4,!j.visible)return;k.instanceCount=x?[1172,2856,4932][A]:v?[8768,14532,18192][A]:[15016,24904,s][A],z.intensity.value=T,z.tick.value=D,z.viewportHeight.value=e.sceneTarget.height;const C=z.tint.value;v?C.set(1.18,1.34,1.51):C.set(.73,.929,1.155),C.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),f=h(1),p=h(2),u={hand:{value:new Qt},time:{value:0},flakes:{value:0},viewportHeight:{value:1},tint:{value:y()}},g=new Jo;g.setAttribute("position",i.attributes.position),g.setIndex(i.index),g.instanceCount=100;const m=new Et(g,new je({uniforms:u,vertexShader:Fd,fragmentShader:Ad,transparent:!0,depthWrite:!1}));return m.visible=!1,m.name="掌心 · 雨雪",m.frustumCulled=!1,m.renderOrder=237,e.effects.add(m),b=>{const v=e.air.active,x=r.zone==="surface",k=Math.min(e.quality,2);n.copy(r.position),n.y+=.98,b>1e-4&&b<.15&&c.distanceToSquared(n)<4?a.subVectors(n,c).multiplyScalar(1/b).clampLength(0,29):a.setScalar(0),c.copy(n),d(x?v.rain:0,k,v.time),f(x?v.snow:0,k,v.time),p(x?v.rain:0,k,v.time);const z=r.actor,M=z.movement.repose.palm;m.visible=x&&z.model.visible&&M.active&&M.time>1.04&&M.time<3.14&&(M.kind==="rain"||M.kind==="snow"),m.visible&&(z.b.handL.updateWorldMatrix(!0,!1),u.hand.value.copy(z.b.handL.matrixWorld),u.time.value=M.time,u.flakes.value=M.kind==="snow"?1:0,u.viewportHeight.value=e.sceneTarget.height,u.tint.value.set(1.54,1.74,2.09).multiply(e.air.light.fill).addScaledVector(e.air.light.key,.43))}}const jh=`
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
}`,qh=At+xs+Mh+`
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
`;function Ld(r){const e=new X0,t=new Map,s=[],o=md(),i=h=>{if(t.has(h))return t.get(h);const d=Ws+h%ct*t0,f=Os+Math.floor(h/ct)*t0,p=e.vertex(d,gt[h],f,gt[h]-Ut[h],uh[h]);return s.push(...o(h)),t.set(h,p),p};for(let h=ct+1;h<gt.length;h++){if(gt[h]<-100||h%ct===0)continue;const d=h-1-ct,f=h-1,p=h-ct;Math.max(Math.abs(gt[h]-gt[d]),Math.abs(gt[h]-gt[f]),Math.abs(gt[h]-gt[p]))>4||Math.max(gt[h]-Ut[h],gt[d]-Ut[d],gt[f]-Ut[f],gt[p]-Ut[p])<-.42||e.quad(i(d),i(f),i(h),i(p))}const a=e.vertex(0,12.521,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const d=h/48*G,f=e.vertex(1.145*w(d),12.521,1.145*q(d),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(a,f-1,f)}const n={...r.uniforms,uPools:{value:V1},tNormal:{value:r.maps["gravel.nor"]}},c=new je({uniforms:n,defines:{CURRENT:1},vertexShader:jh,fragmentShader:qh,side:ht}),l=e.geometry();l.setAttribute("streams",et(s,4)),ws(l,c,r.water,0).name="Jade river",Sd(r),Rd(r)}function Rd(r){const e=new X0,t=[],s=ne(8676);function o(c,l,h,d,f,p){const u=e.start,g=s();for(const[m,b]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,m,b),t.push(d,g,f,p);e.quad(u,u+1,u+2,u+3)}for(const[c,l]of Dn.entries())for(let h=0;h<79;h++)o(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,V1[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*G,h=115+s()*158;o(q(l)*h,12+s()*38,w(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",et(t,4));const a=new je({uniforms:r.uniforms,transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:At+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.78,.91,1.05)*(.13+.88*uDay),a);
 }`}),n=ws(i,a,r.effects,0);n.frustumCulled=!1,n.renderOrder=2}const pc=(r,e)=>-.33+S(-37,7,e)*.18,ns=r=>2.7*w((r-4)*.215)*S(2,-8,r)*S(-45,-24,r),uc=r=>Math.exp(-r*r),lo=r=>5.76+uc((r+44)/10)*8+uc((r+19)/8)*5+1.2*w(.38*r),r1=(r,e)=>W(r-ns(e));function ts(r,e){const t=r1(r,e),s=lo(e),o=St(r*.26,e*.27)*.57+Te(r*.94,e*.97)*.057,i=1-S(1.9,4.91,t);let a=o+.52-S(-.35,-14.4,e)*.43-.12*S(-26,-40,e);const n=W(r-(w(e*.189)*2.4+2.81)),c=S(-56,-43,e)*S(4,-4,e),l=1-S(5.5,9.6,oe(r,e+45.88)),h=1-S(2.76,6.36,oe(r,e-6.31)),d=1-S(2.13,4.1,oe(r-9,e+20.41));a-=c*(1-S(.3,3.17,n))*1.2,a-=S(-24,-39,e)*(1-l)*1.34,a=L(a,.044+Te(.4*r,.44*e)*.058,i*.58),a=L(a,.064+.11*St(.28*r,.28*e),l),a=L(a,.086,d),a=L(a,.498,h);const f=L(a,H(a,.016),1-S(1.87,3.3,t)),p=S(.76,1.16,t/s);return f+(1.22+Te(r,e))*p+S(10,15,e)*3.25+S(-54,-60,e)*3.31}function Cd(r,e,t){const s=new xh;s.floor=ts,s.water=pc,s.limit=(m,b)=>b>-55.68&&b<10.87&&r1(m,b)<lo(b)-.95,s.terrain=(m,b)=>s.limit(m,b)?ts(m,b):19;const o=ne(790772),i=new at(0),a=new at(0),n=new at(0),c=new X0,l=120,h=264;i.patch("rock",12436670,l,h,(m,b,v)=>{const x=L(-19,19,m),k=L(-61,14,b);v.set(x,ts(x,k),k)},38,75,(m,b)=>.72+.28*Te(m*24,b*50),!0);for(let m=0;m<=h;m++)for(let b=0;b<=l;b++){const v=L(-19,19,b/l),x=L(-61,14,m/h),k=pc(v,x),z=c.vertex(v,k,x,H(0,k-ts(v,x)),1);m&&b&&c.quad(z-l-2,z-1,z,z-l-1)}ws(c.geometry(),new je({vertexShader:jh,fragmentShader:qh,uniforms:{...r.uniforms,uPools:{value:V1},tNormal:{value:r.maps["gravel.nor"]}},side:ht}),t,0),i.patch("crag",10988996,74,177,(m,b,v)=>{const x=.02+m*F,k=L(-62,14,b),z=St(w(x)*6+q(x)*3,k*.23)*1.2+Te(x*8,k*1.6)*.49,M=lo(k)+.64+z;v.set(ns(k)+M*q(x),-3+(M*.71+4.7+z)*w(x),k)},37,76,(m,b)=>.53+.35*Te(m*28,b*31));for(const m of[-59,13])i.box(0,3.35,m,39,16,4,"cliff",7567752);const d=Array.from({length:4},(m,b)=>vd(b+384,2)),f=Array.from({length:4},()=>[]),p=(m,b,v,x,k,z)=>f[Se(o()*4)].push(new Qt().compose(y(m,b,v),O(.21*o(),o()*G,.316*(o()-.5)),y(x,k,z)));for(let m=0;m<485;m++){const b=o()*69-56.91,v=o()>.5?1:-1,x=lo(b),k=ns(b)+v*(x+.35+o()),z=.41+o()**2*5.1,M=.44+o()*1.77;p(k,ts(k,b)-.5+z*.54,b,M,z,M*(1+o()))}for(let m=0;m<634;m++){const b=o()*69-57.3,v=ns(b)+(o()-.5)*2*lo(b),x=o()*.57+.051,k=ts(v,b);r1(v,b)<2.9||oe(v-8.9,b+20.3)<1.89||oe(v,b+45)<6||p(v,k-.03,b,x,x*(.29+o()*.55),x*.9)}for(const[m,b]of f.entries()){const v=new qo(d[m],r.material("crag",{map:"crag",scale:.12,tri:2}),b.length);b.forEach((x,k)=>{v.setMatrixAt(k,x),s.sight.add(d[m],x)}),e.add(v)}for(let m=0;m<450;m++){const b=L(-54,10,o()),v=lo(b),x=o()-.5,k=ns(b)+x*v*1.48,z=-2+(v*.71+4.9)*it(1-x*x*1.83);if(oe(k,b-8)<1.41)continue;const M=.21+o()**2*3.72;i.rod(y(k+.23*o(),z-M,b),y(k,z+1.24,b),.023,.266+o()*.56,"crag",11645604,6),o()<.084&&W(x)>.29&&i.rod(y(k,-.43,b),y(k+.04,M*.66,b),.32,.024,"crag",13352610,6)}for(let m=0;m<41;m++){const b=o()*61-54,v=m%2?1:-1,x=ns(b)+v*lo(b)*(.688+o()*.139),k=ts(x,b),z=a.frame(x,k-.11,b,o()*G);for(let M=0;M<11;M++){const j=.074+o()**2*(m%4===1?1.56:.66),T=z.frame(o()-.5,0,o()-.5,O(o()-.5,.38*M,(o()-.5)*1.5)),A=o()<.3?3508909:3978948;T.loft([[0,j*.16],[j*.72,j*.121],[j,0]],"bright",K(A,.47+.41*o()),5,(D,C,E)=>.062+.55*E+.14*w(C*3))}}for(const[m,b,v]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const x=n.frame(ns(m),ts(ns(m),m)-.32,m);for(const k of[-1,1]){const z=k*b/2,M=x.point(z,0,0);s.disk(M.x,m,.461,M.y-.4,v+.47,!0);const j=x.frame(z,0,0);j.cyl(0,.21,0,.618,.629,"slab",11513250,8),j.cyl(0,.646,0,.533,.296,"granite",9541012,8,.433),j.cyl(0,v*.51,0,.34,v-.56,"brick",8951192,10,.309),j.cyl(0,v-.32,0,.37,.31,"granite",11513248,8,.49);for(const T of[1,v-1.1,v-.776])j.ring(0,T,0,.338,.341,.033,"bronze",Qe,12,5);j.cyl(0,v-.11,0,.55,.213,"granite",10922385,8),m!==-38.56&&(So(j,-k*.36,v-.99,.34,.853,!0),j.rod(y(0,v-.38,0),y(-k*.47,v-.38,.38),.069,.065,"wood",13811095,7))}x.box(0,v+.06,0,b+1.75,.416,.78,"slab",11645100),x.box(0,v+.286,0,b+2.02,.19,.902,"granite",13023396),x.box(0,v+.402,0,b+2.19,.056,.944,"bronze",Qe),m<-36&&x.box(0,v-.15,.426,.93,.93,.071,"bronze",10126435,O(0,0,F/4))}for(let m=0;m<35;m++){const b=-5-m*.779,v=ns(b),x=ts(v,b),k=n.frame(v,x-.121,b,.21*w(b*.25));for(const z of[-1,1])o()>.18&&k.box(z*.62,-.012,0,1.196,.349,.72,"slab",K(9146508,.71+o()*.71),O(.066*o(),.068*o(),z*o()*.072))}const u=n.frame(0,.488,8.07);E1(u,y(0,.28,0),y(0,7.41,0),.036,5);for(let m=0;m<8;m++)u.ring(0,.035+m*.017,0,.242+m*.023,.243+m*.034,.027,"fiber",13545604,27,4);u.cyl(0,6.313,0,1.49,2.28,"brick",10723992,23,1.31,!1),u.cyl(0,6.011,0,1.404,.039,"fire",9554914,24),u.ring(0,5.193,0,1.446,1.446,.148,"slab",11446946,24,7),Mo(u,1.61,0,-.54,.347,.613,!0),li(u,2.26,0,-1.23);const g=n.frame(0,.058,-50.96);g.cyl(0,.041,0,2.379,.111,"slab",14866621,16),g.ring(0,.116,0,2.171,2.171,.023,"bright",5812141,58,5);for(const m of[-1,1])for(let b=0;b<4;b++)g.box((b+2.45)*.81*m,.141-(b>1?.316:0),-1.26,.61,1.21+b*.47,.58,"slab",9077618,O(.03,0,.05*b));return i.finish(r,e,"暗河 · 钟乳石"),a.finish(r,e,"水晶"),n.finish(r,e,"井下遗迹"),s}function Th(r,e,t,s,o){const i=e.frame(0,0,0,0,0),a=s/2,n=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*n,.046,s+.078,.048,.097,"dark",13940888),e.box(d*a,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,d*(n-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(d*(a-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const f of[-1,1]){const p=i.frame(d*(a-.027),f*(n-.026),.091);p.box(0,0,0,.104,.106,.022,"steel",7889473),p.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),p.box(0,-f*.044,-.004,.064,.127,.021,"steel",10323539);for(const u of[0,.112])p.ball(-d*u,0,.012,.014,.014,.011,"glint",Qe,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!r.maps[c]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*o/s);const f=d.getContext("2d"),p=d.width,u=d.height,g=new H2(d);g.colorSpace=M1,g.anisotropy=8;const m=()=>{f.globalCompositeOperation="source-over",f.fillStyle="#2b2116",f.fillRect(0,0,p,u),f.save(),f.globalAlpha=.49,f.translate(0,u),f.rotate(-F/2),f.drawImage(r.maps.wood.image,0,0,u,p),f.restore();const b=ne(772319),v=f.createLinearGradient(0,0,0,u);v.addColorStop(0,"#ffd985"),v.addColorStop(.33,"#c39a62"),v.addColorStop(.55,"#ffdd99"),v.addColorStop(1,"#a77942"),f.textBaseline="middle",f.textAlign="center";const x=p*.82/t.length;f.font=Math.min(x*.98,u*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[k,z]of[...t].entries()){const M=.09*p+(k+.5)*x,j=u*(.52+.024*b());f.lineWidth=10,f.strokeStyle="#241507",f.strokeText(z,M+2,j+3),f.fillStyle=v,f.fillText(z,M,j)}f.lineWidth=3.1,f.strokeStyle="#c59c5a";for(const k of[-1,1])f.save(),f.translate(k>0?p*.937:p*.063,u*.5),f.rotate(F/4),f.strokeRect(-u*.044,-u*.044,u*.088,u*.088),f.fillRect(-u*.018,-u*.018,u*.036,u*.036),f.restore();for(let k=0;k<25639;k++)f.fillStyle=b()<.56?"#170c0644":"#c7974d1d",f.fillRect(b()*p,b()*u,b()**4*14+.5,b()*2);g.needsUpdate=!0};m(),document.fonts.load("176px Shan",t).then(m).catch(()=>{}),r.maps[c]=g,r.maps[c+".nor"]=r.maps["wood.nor"],Kr[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=a-.022,h=n-.021;i.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const Dd=`
uniform float uRiver;
float incision(float gap,float radius,float aa){
   return 1.-smoothstep(max(.0,radius-aa),radius+aa,abs(gap));
}
vec3 bladeLight(vec2 uv,vec3 geom,vec3 view,inout vec3 c,inout float gloss){
   float t=uv.y,x=abs(uv.x),aa=max(.009,min(.294,.57*fwidth(x)));
   float detail=1.-smoothstep(.05,.368,aa);
   vec3 reflection=reflect(-view,geom);
   float sky=.51+.5*reflection.y;
   float sun=smoothstep(.318,.928,sky);
   float band=abs(dot(reflection,vec3(.536,.312,.623))+.041*sin(t*8.4));
   float silk=.79+.13*noise2(vec2(uv.x*92.,t*4.4))+.09*noise2(uv*vec2(51.,114.));
   float scratch=.046*pow(noise2(uv*vec2(5.7,161.)),4.);
   float taper=smoothstep(.0,.031,t)*(1.-smoothstep(.774,.916,t));
   float groove=.274*taper;
   float channels=incision(x-groove,.032,aa)*taper;
   float ridge=incision(x,.089,aa);
   float bright=incision(x-groove-.063,.031,aa)*taper;
   float edge=smoothstep(.786-aa,.786+aa,x);
   vec3 alloy=mix(vec3(.352,.313,.286),vec3(.168,.306,.392),uRiver);
   vec3 paper=mix(vec3(.84,.79,.707),vec3(.698,.872,.935),uRiver);
   float meander=sin(t*57.+uv.x*3.)*.064+.074*cos(19.7*t);
   float silver=incision(x-.534-meander,.026,aa);
   float filigree=incision(x-.502-meander-.103*sin(t*76.),.013,aa);
   float etch=taper*detail*(silver+filigree*.38)*uRiver;
   float polish=silk+scratch+.168*bright-.43*channels+.241*ridge-.09*etch;
   vec3 hue=mix(alloy,paper,.698*edge);
   hue*=mix(vec3(.72,.67,.63),vec3(1.24,1.39,1.51),sun);
   c=hue*polish+edge*scratch;
   c+=etch*vec3(.18,.41,.487)+.042*detail*silk*bright;
   gloss=.571+.254*edge-.183*channels;
   vec3 reflected=paper*exp(-band*band*28.)*(.116+.067*edge);
   reflected+=paper*.25*incision(x-1.,.061,aa);
   float gleam=incision(x-.749,.039,aa)+.24*ridge;
   float force=smoothstep(.13,1.07,uSteel);
   float glow=force*(.286+.74*edge+.39*gleam)+uRiver*(.34*etch+.109*gleam);
   return reflected+vec3(.139,.672,.958)*glow;
}`,Wt=y(-.038,-.086,.006),G1=y(.038,-.086,.006),It=["L","R"],dt=r=>r==="L"?-1:1,Ed={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27,ivory:28,blackSilk:29,mist:30,scarlet:31,jade:32,gilt:33,silk:34,ironwork:35,pelt:36,bronze:37};class Fh{constructor(e){this.role=e,this.hero=e==="hero",this.court=e==="guide"||e==="stranger",this.woman=["vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||this.court,this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,O(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0),this.hero&&this.joint("charm","body",-.097,.002,-.133,O(0,.558));for(const t of It){const s=dt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),this.joint("cap"+t,"body",s*.188,.332,0),this.joint("sleeve"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*.188,.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new X0;surfaces=[];indices=[];weights=[];hero;woman;court;masked;old;loose;joint(e,t,s,o,i,a=0){const n=t?this.joints.get(t):null,c=y(s,o,i),l=ei(a),h=n?c.clone().applyQuaternion(n.world).add(n.pos):c.clone(),d=n?n.world.clone().multiply(l):l.clone(),f={id:e,parent:t,at:c,rot:l,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,f)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),a=new at(0);t(a);const n=y();for(const{s:c,key:l}of a.buckets.values()){const h=this.geo.start,d=Ed[l];if(d===void 0)throw Error("未知角色材质 "+l);for(let f=0;f<c.p.length;f+=3){n.fromArray(c.p,f);const p=s?.(n);let u=i,g=0;p&&(u=this.ids.get(p[0]),g=R(p[1])),this.indices.push(i,u,0,0),this.weights.push(1-g,g,0,0),n.applyQuaternion(o.world).add(o.pos),this.geo.p.push(n.x,n.y,n.z),this.geo.c.push(c.c[f],c.c[f+1],c.c[f+2]),this.surfaces.push(d)}for(const f of c.uv)this.geo.uv.push(f);for(const f of c.idx)this.geo.idx.push(h+f)}}finish(){const e=this.geo.geometry(),t=e.getAttribute("normal"),s=e.index.array,o=t.array;for(let a=0;a<s.length;a+=3){const n=s[a]*3,c=s[a+1]*3,l=s[a+2]*3;o[n]||o[n+1]||o[n+2]||i(n,c,l),o[c]||o[c+1]||o[c+2]||i(c,n,l),o[l]||o[l+1]||o[l+2]||i(l,c,n)}function i(a,n,c){const l=o[n]||o[n+1]||o[n+2]?n:c;o[a]=o[l],o[a+1]=o[l+1],o[a+2]=o[l+2]}if(this.morphs.size){const a=new Float32Array(this.geo.start*4);for(const[n,c]of this.morphs)a.set(c,n*4);e.setAttribute("gesture",et(a,4))}return e.setAttribute("surface",et(this.surfaces,1)),e.setAttribute("skinIndex",new j1(this.indices,4)),e.setAttribute("skinWeight",et(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const Ah=`attribute float surface; varying float vSurface,vKnuckle,vPad; varying vec3 vBind;
`+Oo.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;vPad=0.;"),Bd=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp,uPresent;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+Ah.replace("vec3 transformed=position;",`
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
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),Vd=At+xs+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle,vPad;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire,tPalm;
uniform vec4 uGear,uFace;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
uniform vec4 uWeld,uLeaf;
${Dd}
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
 vec3 glint=vec3(.0);
 vec2 uv=vUv;
 vec2 base=uv*1.8;
 vec3 cloth=texture2D(tCloth,base).rgb;
 vec3 woven=normalAt(vPos,n,base,tGrain,.51);
 vec3 hide=texture2D(tHide,uv*vec2(2.1,.65)).rgb;
 vec3 leatherN=normalAt(vPos,n,uv*vec2(2.1,.65),tHideN,.25);
 float tex=dot(cloth,vec3(.27,.56,.17));
 float grain=dot(hide,vec3(.28,.54,.18));
 if(vSurface>31.5){
    vec2 st=vec2(vBind.x+.637*vBind.z,vBind.y-.57*vBind.z)*95.;
    float spec=noise2(st*16.3),fold=noise2(st*3.1+.86*spec);
    float pit=noise2(st*.731);
    if(vSurface<32.5){
       // Stone veining remains attached to the carving through a swing.
       float glow=smoothstep(.11,.99,.45*pit+.43*fold+.18*spec);
       float vein=1.-smoothstep(.04,.13,abs(noise2(st*.617+fold*.513)-.54));
       c*=mix(vec3(.599,.633,.555),vec3(1.06,1.11,1.07),glow);
       c+=vec3(.027,.051,.034)*vein;
       c+=vec3(.034,.061,.04)*sat(.49+gn.y*.493);
       gloss=.329+.11*vein;
    }else if(vSurface<33.5){
       c*=.716+.38*fold+.12*spec-.234*pit;
       c+=vec3(.088,.054,.018)*smoothstep(.78,.962,spec);gloss=.657;
    }else if(vSurface<34.5){
       c*=.786+.249*spec+.16*sin(47.*st.y+pit);gloss=.194;
    }else if(vSurface<35.5){
       float scour=pow(noise2(st*vec2(4.3,21.7)),6.);
       c*=.623+.484*fold+.31*spec-.237*pit;
       c+=vec3(.067,.076,.086)*scour;
       n=normalize(mix(gn,leatherN,.241));
       gloss=.47+.18*spec;
    }else if(vSurface<36.5){
       // Pores and polished creases on oiled hide.
       float wear=noise2(st*.52+.21*fold);
       float pore=smoothstep(.56,.94,noise2(23.3*st+pit));
       float crease=1.-smoothstep(.01,.08,abs(fold+.15*pit-.588));
       c*=.583+.417*wear+.437*spec-.25*pore-.197*crease;
       c+=vec3(.033,.019,.009)*smoothstep(.51,.968,.56*pit+.51*spec);
       n=normalize(mix(gn,woven,.226+.156*wear));
       gloss=.104+.173*wear-.062*pore;
    }else{
       float patina=smoothstep(.452,.789,.49*pit+.357*fold+.29*spec);
       c*=.62+.29*pit+.44*spec;
       c=mix(c,vec3(.072,.141,.12)*(.56+spec),.728*patina);
       gloss=.513-.351*patina;
       n=normalize(mix(gn,leatherN,.317));
    }
 }else if(vSurface>27.5){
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
      c*=mix(vec3(1.),vec3(.548,1.13,1.29),uGear.w);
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
      if(abs(vBind.x)>.268)c*=mix(vec3(1.),vec3(.48,.52,.62),uGear.y);
   }
   if(sash){
      c=mix(c*.579,vec3(.026,.021,.017),.47);
      c*=vec3(.93,1.071,1.21);
   }
   if((i==6.&&!sash&&uGear.z>.5)||(i==7.&&abs(vBind.x)>.268&&uGear.y>.5))gloss=.42;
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
   glint=bladeLight(uv,gn,normalize(cameraPosition-vPos),c,gloss);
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
   if(vSurface>6.5&&vSurface<7.5)display+=glint*.537;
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
   rgb+=glint*(.319+.681*uDay+.817*uSteel);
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
`;function Gd(r,e,t,s,o){const i=new je({uniforms:{...r.uniforms,tCloth:{value:r.maps.cloth},tGrain:{value:r.maps["cloth.nor"]},tHide:{value:r.maps.wood},tHideN:{value:r.maps["wood.nor"]},tFace:{value:(s>3?r.maps.wanderers:r.maps.faces)||r.maps.lime},tWeave:{value:s>=2?r.maps.brocade:r.maps.homespun},tAttire:{value:r.maps.clothkit},tPalm:{value:r.maps.dermis},uGear:{value:new C0(0,0,0,0)},uKnot:{value:y()},tDeform:{value:B2},uFace:{value:new C0(0,0,0,0)},uGrasp:{value:new Ft},uPresent:{value:new Ft},uFocus:{value:new Ft},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uLeaf:{value:new C0},uWeld:{value:new C0(0,0,0,0)},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uRiver:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?Bd:Ah,fragmentShader:Vd,vertexColors:!0,side:ht,name:"人物 · "+o}),a=new Wl(t.g,i);a.name=o;const n={};for(const{id:c,parent:l,at:h,rot:d}of t.bones){const f=new U2;f.name=c,f.position.copy(h),f.quaternion.copy(d),f.rotation.order="YXZ",n[c]=f,l?n[l].add(f):a.add(f)}return a.bind(new W2(Object.values(n))),a.boundingSphere=new Ln(y(0,.91,0),2.64),a.layers.enable(1),e.add(a),{model:a,bones:n,mat:i}}const wa=Ns.find(r=>r.type===3),En=new at().frame(wa.x,wa.y,wa.z,wa.rot).frame(2.47,0,4.02,.24),Ph=O(.081),f0=En.point(.016,1.1295,0),mc=En.point(-.232,1.114,0),go=En.point(-.671,1.131,.367),Hd=y(0,-.151,-.362).applyQuaternion(Ph).add(Wt),bn=En.point(1.016,1.1295,0).sub(f0).normalize();function Ud(r,e){const t=new at;t.box(0,-.0145,0,.546,.029,.085,"light",16682293);const s=t.finish(r,e,"炉边 · 红铁");return s.position.copy(f0),s.rotation.y=Math.atan2(-bn.z,bn.x),s}function Wd(r){const e=new at,t=e.frame(Wt.x,Wt.y,Wt.z,Ph),s=5392705,o=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let a=0;a<11;a++){const n=-.139+a*.026;t.rod(y(0,0,n),y(0,0,n+.025),.0215,.0201,"dark",K(14067325,1+.13*q(a*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(r.r,r.b.handR,"林家锻锤")}function Od(r){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const i of[1,-1]){const a=(n,c,l)=>e.clone().addScaledVector(t,n).addScaledVector(s,i*c).add(y(0,i*l,0));r.tube([a(0,0,.017),a(.095,.009,.027),a(.17,0,.015),a(.225,0,.005),a(.41,-.026,0),a(.83,-.017,0),a(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);r.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const Is=()=>y(),hi=()=>new We,Zs=Is(),Kn=Is(),vn=Is(),_n=Is(),yn=Is(),gi=Is(),gc=Is(),Xn=Is(),ka=hi(),Zn=hi(),bc=hi(),vc=hi(),Jn=hi(),yc=hi();function xn(r,e,t,s,o,i){const a=r.b,n=e?a.upperR:a.upperL,c=e?a.foreR:a.foreL,l=e?a.handR:a.handL,h=e?1:-1;vc.copy(a.hip.quaternion).multiply(a.body.quaternion),yc.copy(vc).invert(),Kn.copy(t).sub(a.hip.position).applyQuaternion(Jn.copy(a.hip.quaternion).invert()).sub(a.body.position).applyQuaternion(Jn.copy(a.body.quaternion).invert()).sub(n.position);const d=c.position.length(),f=l.position.length(),p=R(Kn.length(),.071,d+f-1e-5);gi.copy(Kn).normalize(),_n.set(h*(.84-i*.43),-.81+i*.31,.99-i*.6),gc.copy(_n).addScaledVector(gi,-gi.dot(_n)).normalize();const u=(p*p+d*d-f*f)/(2*p);Xn.copy(gi).multiplyScalar(u).addScaledVector(gc,it(H(0,d*d-u*u))),vn.copy(gi).multiplyScalar(p).sub(Xn),ka.setFromUnitVectors(yn.copy(c.position).normalize(),Xn.normalize()),Zn.setFromUnitVectors(yn.copy(l.position).normalize(),vn.normalize().applyQuaternion(Jn.copy(ka).invert())),bc.copy(ka).multiply(Zn).invert().multiply(yc).multiply(s),n.quaternion.slerp(ka,o),c.quaternion.slerp(Zn,o),l.quaternion.slerp(bc,o)}const Io=.48;function Lh(r){const e=R((r-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-S(0,.214,r))+t*(1-.62*S(.523,1,r))}function Rh(r){const e=r.phase,t=r.workWeight,s=Lh(e),o=R((e-.283)/(Io-.283)),i=.091*w(F*R((e-.48)/.117)),a=.49*(1-S(0,.247,e)),n=1-o*o+i+S(.563,1,e)*.51-a,c=.101*w(F*n),l=r.b;r.model.updateWorldMatrix(!0,!1);const h=O(n*1.343-.081,.032*s-.135*n,c),d=r.model.worldToLocal(f0.clone());Zs.copy(d).sub(yn.copy(Hd).applyQuaternion(O(-.081,.032*s)));const f=vn.set(.283,1.685,-.327);Zs.lerp(f,n),Zs.z-=.162*w(F*n),Zs.x+=.041*w(F*n),xn(r,!0,Zs,h,t,n);const p=Math.atan2(go.x-mc.x,go.z-mc.z)+r.yaw,u=O(-.031,p,.13);Zs.copy(r.model.worldToLocal(vn.copy(go))).sub(yn.copy(G1).applyQuaternion(u)),xn(r,!1,Zs,u,t,0);const g=r.mat.uniforms;g.uGrasp.value.set(.994,L(.18,.917,t)),g.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),g.uFocus.value.set(.0044*t,-.008*t)}const Nd=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Qd=`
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
}`;function Id(r,e){if(!r.effects)return;const t=ne(216),s=new S1(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=ia,s.format=oa,s.minFilter=s.magFilter=ri,s.needsUpdate=!0;const o=new Et(new O2(1.62,.752,.7),new je({vertexShader:Nd,fragmentShader:Qd,uniforms:{plume:{value:s},uTime:r.uniforms.uTime,uQuality:r.uniforms.uQuality,uCave:r.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,r.effects.add(o)}const Yd=3880497,R0=13019778,Ki=15983805;function ls(r,e,t,s,o=.019,i=7762024){r.rod(y(e,t,s-.017),y(e,t,s+.009),o*1.26,o,"steel",i,7)}function xc(r,e,t=.8){for(const s of[-1,1]){const o=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];r.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}ls(r,0,0,.018,.017,Qe)}function wc(r,e){r.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),r.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])r.box(t*.097,0,0,.022,.079,.073,"glint",7829624);ls(r,0,0,.036,.012,8415299)}function $d(r){const e=r.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",R0);e.box(0,.74,0,1.31,.072,.711,"wood",Ki),e.box(0,.647,.26,1.106,.111,.048,"aged",R0);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(y(-.162,.099,.02+o*.008),y(.151,.099,.034+o*.008),.005,.003,"wood",Ki,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}xo(e,0,.78,-.146,.319)}function kc(r,e,t,s,o){const i=r.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",Ki,16),i.cyl(0,.419,0,.201,.043,"timber",R0,14);for(let a=0;a<3;a++){const n=a*G/3,c=(l,h)=>y(l*q(n),h,l*w(n));i.rod(c(.214,0),c(.14,.461),.028,.032,"aged",Ki,7),i.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",R0,6)}}function er(r,e,t,s,o,i){const a=ne(4321+Math.round(10381*e)),n=r.frame(e,t,s);n.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*w(l*6),.74+.23*q(l*19)));for(let c=0;c<17;c++){const l=c*G/17;n.rod(y(q(l)*o*.797,0,w(l)*o*.797),y(q(l)*o,i,w(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);n.ring(0,i*c,0,l,l,.014,"fiber",10384964,20,4)}n.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=a()*G,h=Math.sqrt(a())*o*.829,d=o*(.194+a()*.132);n.box(h*w(l),i+.09-.19*h/o+.092*a(),h*q(l),d,d*.72,d*.93,"coal",K(6773850,.46+.85*a()),O(a(),a()*3.14,a()))}}function Kd(r){const e=r.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])ls(t,s*.562,.25+.153*o,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",Yd),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",kt),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function _d(r,e){const t=r.frame(3.14,.16,.46),s=ne(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const a=i*F/o+.003,n=(i+1)*F/o-.003,c=1.537+.044*s(),l=(g,m,b)=>y(m*q(g),1.019+w(g)*m*.847,b),h=.797,d=1.19+.071*s(),f=K(13149059,.62+s()*.51),p=[l(a,h,c),l(a,d,c),l(n,d,c),l(n,h,c)],u=p.map(g=>y(g.x,g.y,.75));t.panel(p[0],p[1],p[2],p[3],"soot",f);for(let g=0;g<4;g++){const m=(g+1)%4;t.panel(p[m],p[g],u[g],u[m],"soot",K(f,g===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let a=0;a<18;a++){const n=(a-8.5)*.092+(s()-.5)*.044,c=1.06+.139*i+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*W(n)),d=h>.61?16745735:h>.443?15813131:6819840;i<3&&t.ball(n,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",d,5),(i>1||s()>.49)&&t.box(n,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",K(8877162,.27+.85*s()),O(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)ls(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",kt),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",kt);for(let a=0;a<3;a++)t.box(i*(1.036+.021*s()),.154+.294*a,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const a=1.49-.018*i,n=2.38+i*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const d=a/3-.011,f=(h-1)*a/3,p=i<4?"soot":"slab",u=K(13088670,.71+s()*.46);t.box(f,n,-.413+(a*.45+s()*.04)*l,d,.297,.219,p,u,O((s()-.5)*.043,0,(s()-.5)*.047)),t.box((a*.43+s()*.033)*l,n,-.413+f*.76,.179,.293,d*.76,p,K(u,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),Id(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function Xd(r,e){const t=r.frame(0,0,-2.51),s=ne(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",R0),t.box(l,.296,0,.211,.31,.254,"soot",kh),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",R0);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),d=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const f of[-1,1])h.box(0,1.83+f*.764,.091,d+.16,.079,.114,"aged",Ki),h.box(f*d*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let f=-4;f<=4;f++){const p=h.frame(f*d*.094,0,.138,O(0,0,(s()-.5)*.097));s()>.42?xc(p.frame(0,1.89,0,O(0,0,F+(s()-.5)*.06)),.69+.42*s()):wc(p.frame(0,2.194,.037,O(0,0,F)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const o=r.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",R0),o.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",R0);for(const h of[2.38,2.57,2.92])ls(o,l,h,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const i=r.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",R0);for(const l of[.187,1.113,2.797,2.98])i.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])i.box(l,1.62,.086,.137,3.028,.173,"aged",R0);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;i.box(h,1.83,.203,.089,1.263,.076,"aged",K(R0,.74+s()*.273)),ls(i,h,2.31,.25,.007)}const a=i.frame(.071,2.489,.215,O(-.157,0,.012));a.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),a.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)a.box(l*.966,-.107,.121,.077,.333,.031,"steel",kt),ls(a,l*.966,-.048,.143,.014);for(const l of[-1,1])r.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const n=r.frame(-2.86,1.15,1.18);xc(n.frame(-1.379,.041,.14,O(F*.48,.537,-.17)),.732),wc(n.frame(1.143,.046,.223,O(F*.5,1.976,0)),.501);for(let l=0;l<4;l++)n.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",K(6648450,.74+.113*l),O(0,-.16+.052*l,0));for(const l of[-1,1])n.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),ls(n,l*.722,.711,-.29,.013);er(r,-4.82,.156,1.73,.316,.551),er(r,-3.272,.139,2.912,.294,.594),er(r,-4.038,.139,2.858,.24,.487),li(r,-.39,.147,-1.117,.812,.718,.671),Kd(r),$d(r),kc(r,-1.435,.147,2.48,.48),kc(r,1.307,.143,-.334,-.32);const c=r.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),d=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+d,-.673),y(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])r.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])r.box(.765*l,2.926,3.216,.064,.579,.055,"steel",kt),ls(r,.765*l,3.06,3.25,.024);Th(e,r.frame(0,2.815,3.337,O(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function wn(r,e,t,s,o,i=1,a=.22){const n=ne(Math.round(e*3881+t*73)),c=Math.round(e/(i?.218:.289)),l=Math.ceil(t*1.7),h=e/2,d=(u,g,m)=>{const b=Math.pow(W(u),4.3),v=(h-a*h*g*g)*u,x=m*t*.5*(1-g),k=o*(.47*g+.53*g*g)+b*(.22+.44*(1-g)**3)*Math.min(e*.153,1.19);return y(v,s+k,x)},f=(u,g,m)=>d(u,g,m);for(const u of[1,-1]){r.frame(0,0,0,0).patch("roof",14409439,c,l,(k,z,M)=>M.copy(f(k*2-1,z,u)),e,t*.63,(k,z)=>.69+z*.14,u<0);const m=(k,z)=>f(k*2-1,z,u);r.patch("dark",16765872,20,6,(k,z,M)=>{M.copy(m(k,z)),M.y-=.115},e,t*.63,void 0,u>0);const b=[],v=[];for(let k=0;k<=c;k++){const z=k/c*2-1;b.push(f(z,0,u).add(y(0,-.125,0))),v.push(f(z,0,u).add(y(0,-.045,u*.027)))}r.tube(b,.099,"timber",14860695,6),r.tube(v,.073,"slab",5660778,6);const x=r.frame(0,0,0,0,0);for(let k=0;k<=c;k++){const z=k/c*2-1,M=k===0||k===c,j=M?.115:.061,T=K(M?7040623:6316645,.71+.55*n()),A=[],D=i?12:6,C=n()-.5;for(let V=0;V<=D;V++)A.push(f(z,V/D,u).add(y(.008*w(C*5+V*2),j*(.34+.199*C),.014*C)));const E=A[0].clone().add(y(.012*C,.007,u*(.141+.057*C)));if(A.unshift(E),x.tube(A,A.map((V,B)=>j*(B===0?1.12:B%2?.937:1.045)),M?"slab":"cap",T,i?7:5),i){const V=E.clone().add(y(0,0,u*.035));x.rod(E,V,j*1.14,j*1.17,"cap",T,9),x.rod(V,V.clone().add(y(0,0,u*.008)),j*.86,j*.86,"plain",K(4144957,.67+.46*n()),8);const B=V.clone().add(y(0,0,u*.016));if(x.rod(V,B,j*.374,j*.339,"cap",9602677,6),k>0){const $=f(z-1/c,0,u),X=[];for(let _=0;_<=4;_++){const se=F*_/4;X.push($.clone().add(y(-.087*q(se),.008-.044*w(se),u*(.125+.03*C))))}x.tube(X,.014,"cap",K(7565676,.91+n()*.27),4)}}if(k%2===0){const V=f(z,0,u).add(y(0,-.191,-u*.038)),B=f(z,.46,u).add(y(0,-.192,0));x.rod(V,B,.057,.066,"wood",16041620,6)}}for(const k of[-1,1]){const z=[f(k,.28,u),f(k,.11,u),f(k,0,u),f(k,0,u).add(y(.096*k,.16,u*.14))];r.tube(z,[.117,.135,.15,.028],"slab",5858160,8),r.tube(z.map(M=>M.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const u=r.frame(0,0,0,0,0);for(const g of[-1,1]){const m=[];for(let b=0;b<=c;b+=2){const v=f(b/c*2-1,.028,g);m.push(v.clone().add(y(0,-.233,0)));const x=v.clone().add(y(0,-.21,-g*.26)),k=v.clone().add(y(0,-.217,g*.108));u.rod(x,k,.058,.063,"aged",16637370,6),u.rod(k,k.clone().add(y(0,0,.019*g)),.05,.05,"timber",12031593,6)}u.tube(m,.045,"aged",16237464,5)}}const p=[];for(let u=0;u<=22;u++)p.push(f(u/11-1,1,1).add(y(0,.092,0)));r.tube(p,.143,"slab",4805726,8),r.tube(p.map(u=>u.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const u of[-1,1]){const g=f(u,1,1);r.tube([g.clone().add(y(-.33*u,.099,0)),g.clone().add(y(0,.14,0)),g.clone().add(y(.25*u,.38,0)),g.clone().add(y(.3*u,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function za(r,e,t,s,o,i,a,n){const c=r.frame(e,t,s);c.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),c.box(0,0,.085,o,i,.033,a?"paper":"plain",a?14258253:4536878);const l=n===0?16768951:14394226;for(const f of[-1,1])c.box(0,f*i*.5,.13,o+.27,.084,.15,"wood",l),c.box(f*o*.5,0,.12,.092,i,.126,"timber",l);const h=c.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(o/.38));for(let f=1;f<d;f++){const p=o*(f/d-.5);h.box(p,0,.133,f===d/2?.068:.032,i,.051,"wood",l)}for(const f of[-.35,-.22,.22,.35])h.box(0,i*f,.128,o,.029,.05,"wood",l);if(n===1&&o>1.2)for(const f of[-1,1])h.box(f*o*.24,0,.146,.33,.33,.018,"timber",16242859,O(0,0,F*.25))}function Zd(r,e,t,s){r.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const a=r.frame(i*.81,e,t+.09,0);a.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),a.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let n=1;n<=4;n++)a.box(-i*(.13+.107*n),1.74,.1,.045,.84,.065,"wood",o);for(const n of[.2,1.21,2.28])a.box(-i*.398,n,.077,.812,.1,.079,"wood",o);a.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),a.cyl(-i*.62,1.13,.16,.058,.08,"bronze",Qe),a.frame(-i*.62,1.078,.185,O(F/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Qe,10,4),r.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}r.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),r.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function H1(r,e,t,s,o){const i=r.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(y(0,-.68,.015),y(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const a of[-1,1])i.rod(y(0,-.43,.03),y(a*.43,.065,.06),.044,.074,"wood",15056273,6)}function zc(r,e,t,s,o,i,a){const n=t/2,c=n+.8,l=o===2?.82:1,h=e>8.4?4:3;r.box(0,s+1.39,0,e,2.76,t,"plaster",K(16774620,l)),r.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),r.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let p=0;p<h+1;p++){const u=(p/h-.5)*e;for(const g of[-1,1])r.box(u,s+1.43,g*n,.16,2.86,.17,"timber")}const d=e*.295;i?za(r,0,s+1.46,n+.065,e*.25,1.6,!1,1):Zd(r,s,n+.027);for(const p of[-1,1]){za(r,d*p,s+1.56,n+.006,e*.22,1.24,p>0||o===1,o);const u=r.frame(p*(e*.5+.01),s,0,p*F/2);u.box(0,1.38,0,.176,2.76,.15,"dark"),u.box(0,2.63,.035,t,.14,.13,"timber"),za(u,-t*.23,1.56,.01,t*.26,1.02,!1,0),r.box(e*.34*p,s+1.38,-n,.12,2.76,.17,"dark")}za(r.frame(0,0,0,F),0,s+1.57,n+.02,e*.29,1.15,!1,0),r.box(0,s+2.56,n+.06,e+.29,.18,.214,"dark"),r.box(0,s+2.68,-n,e+.35,.23,.28,"timber"),r.box(0,s+2.69,c,e+.34,.23,.235,"timber"),r.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const f=[-e*.49,-e*.157,e*.157,e*.49];for(const p of f)r.cyl(p,s+1.35,c,.113,2.76,"timber",16113605,10,.105),r.cyl(p,s+.14,c,.178,.31,"slab",13025453,8,.165),r.cyl(p,s+.36,c,.132,.114,"metal",kt,8),a&&H1(r,p,s+2.62,c,1);if(i===1){r.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const p of[.21,.87])r.box(0,s+p,c-.04,e+.12,.082,.118,"wood");for(let p=0;p<e/.36;p++)r.box(-e/2+.18+p*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(a||i===0)for(const p of[-1,1])So(r,p*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function Ch(r,e,t,s,o,i){const a=e*.5,n=t*.5;for(const c of[-1,1]){const l=(h,d)=>{const f=(1-Math.abs(h))*d;return y(c*a*(1-i*f*f),s+o*(.36*f+.61*f*f)+.01,h*n)};r.patch("dark",16311238,12,3,(h,d,f)=>f.copy(l(h*1.999-.999,d)),t,o,void 0,c===1);for(const h of[-1,1]){const d=Array.from({length:8},(f,p)=>l(h*(1-p/7),1));r.tube(d,.111,"wood",15584679,6)}r.box(a*c,s+.1,0,.21,.24,t+.24,"timber")}}function Jd(r,e,t){const{x:s,z:o,w:i,d:a,y:n,rot:c,type:l}=e,h=r.frame(s,n,o,c),d=Math.hypot(s,o)<21,f=l===1,p=a*.5+.77;h.box(0,-.81,.31,i+.52,2.14,a+1.63,"wall",14341578),h.box(0,.31,.31,i+.62,.16,a+1.74,"slab");for(let v=0;v<2;v++)h.box(0,.07+v*.133,p+1.13-v*.34,2.51,.18,.66,"granite",12631745);if(zc(h,i,a,.39,l,0,d),f){const v=h.frame(0,0,.18);wn(v,i+1.61,a+2.75,3.13,.91,0,.13),h.box(0,3.64,0,i-.04,1.1,a-.04,"board"),zc(h.frame(0,0,.09),i-.37,a-.25,4.1,l,1,!1)}const u=f?6.8:3.13,g=1.7+.25*l+a*.044,m=h.frame(0,0,.29);Ch(m,i-.068,a+.43,u-.012,g+.15,.18),wn(m,i+1.75,a+2.89,u+.01,g,d?1:0,f?.23:.115);const b=t%2===0?1:-1;t%3===1?gn(h,b*i*.32,.39,p-.27,6):(Mo(h,b*i*.31,.39,p-.16,.31,.63),xo(h,b*i*.39,.39,p-.27,.94,!0)),xo(h,-b*i*.33,.39,p-.18,.88,t%3===0),t%2===0&&li(h,-b*i*.24,.39,p-.32,.5,.45,.47),l===1&&(h.box(-i*.24,u+1.47,-.6,.72,3,.72,"brick"),h.box(-i*.24,u+2.94,-.6,.86,.18,.86,"slab"))}function ef(r,e,t){const s=r.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,a=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-a+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,h*a,o+.74,.28,.32,"timber");for(const d of[-o/2,-1.68,1.68,o/2])s.cyl(d,1.7,a*h,.138,3.18,"timber",15913143),s.cyl(d,.26,a*h,.226,.39,"slab",kh,8,.199),H1(s,d,3.1,a*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,i+.8,"dark");Ch(s,o,i,3.16,2.4,.18),wn(s,o+2.12,i+2.26,3.23,2.32,1,.14),_d(s,t),Xd(s,t);const n=ne(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.307,.997,0),y(-.71,1.058,0),.095,.021,"steel",6841960,16),c.box(.06,1.1017,0,.742,.0195,.311,"glint",8223352);for(const h of[-1,1]){c.box(.06,1.097,h*.154,.74,.013,.013,"metal",6841957,O(F/4));for(const d of[-.26,.374])c.cyl(d,1.111,h*.118,.013,.001,"metal",4538169,12),c.cyl(d,1.111,h*.118,.008,.0016,"steel",6578007,6)}Od(c),Mo(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])l.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)Sh(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),li(l,.86,.119,0),gn(s,-3.65,.13,2.35,6),gn(s,-4.64,.13,2.43,4),Mo(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=G*h/7;s.rod(y(-2.55+.1*w(d),.3,3.7+.1*q(d)),y(-2.55+.48*w(d),1.29+n()*.52,3.7+.48*q(d)),.023,.016,"metal",kt,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),So(s,-1.31,2.61,3.28,.72),So(s,1.28,2.61,3.28,.72)}function Dh(r,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const a=i*e*.5;r.box(a,.13,0,.623,.43,.788,"granite"),r.box(a,.48,0,.56,.344,.646,"wall"),r.box(a,.721,0,.62,.14,.72,"granite"),r.cyl(a,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const n of[.87,1.13,t-.56])r.cyl(a,n,0,.186,.085,"metal",kt);H1(r,a,t,0,i),r.rod(y(a,t-1,0),y(a-i*.69,t-.28,0),.08,.079,"wood"),s||So(r,a-i*.43,t-.99,.3,.91,!0)}if(r.box(0,t-.29,0,e+1.05,.23,.355,"wood"),r.box(0,t+.036,0,e+1.37,.22,.37,"timber"),r.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Qe),!s){r.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])r.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",Qe);for(const i of[-1,1])r.box(i*e*.277,t-.355,.247,.254,.254,.06,"bronze",Qe,O(0,0,.785))}wn(r,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function tf(r,e,t){const s=new at;for(const[o,i]of Ns.entries())if(i.type===3){ef(s,i,r);const a=s.frame(i.x,i.y,i.z,i.rot),n=(c,l,h,d,f)=>{const p=a.point(c,0,l);t.box(p.x,p.z,i.y-.15,h,d,f+.15,i.rot)};n(0,-1.84,i.w,2.4,3.23),n(3.34,.44,3.06,4.22,3),n(-3.23,1.22,4.04,4.82,1.87),n(-.38,2.17,1.04,1.68,.75),n(.373,.94,1.814,.852,1.68),n(2.47,4,.78,.72,1.12),n(4.18,4.03,1,.95,.73),n(-2.55,3.7,.91,.91,1.5);for(const c of[-i.w/2,-1.68,1.68,i.w/2])n(c,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{Jd(s,i,o);const a=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(a.x,a.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(r,e,"石井村")}const wo=12499372,sn=10198164;function sf(r){r.box(0,.013,0,.48,.249,.48,"slab",wo),r.box(0,.195,0,.413,.13,.413,"granite",10394767),r.box(0,.66,0,.328,.86,.329,"granite",13092026),r.box(0,1.053,0,.383,.112,.388,"slab",sn),r.box(0,1.148,0,.454,.1,.46,"granite",wo),r.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),r.ball(0,1.293,0,.138,.113,.138,"granite",wo,9)}function of(r,e,t,s){const o=ne(703),i=e[0].clone().lerp(e[e.length-1],.5),a=e[0].distanceTo(i),n=Ue(e[0].z-i.z,i.x-e[0].x),c=r.frame(i.x,0,i.z,n),l=p=>{const u=c.point(R(p,-a,a),0,0);return lt(u.x,u.z).y},h=(p,u,g)=>y((6.53+.63*u)*q(p),6.472+(3.88+.689*u)*w(p),g),d=23;for(let p=0;p<d;p++){const u=F*p/d+.0013,g=F*(p+1)/d-.0013,m=K(12435122,.68+o()*.37),b=t-.047+o()*.03;c.panel(h(u,0,-b),h(u,0,b),h(g,0,b),h(g,0,-b),"granite",K(m,.42));for(const v of[-1,1]){const x=b*v,k=h(u,1,x),z=h(g,1,x);c.panel(h(u,0,x),k,z,h(g,0,x),"granite",m);const M=l(k.x),j=l(z.x),T=v*(t-.19);c.panel(y(k.x,k.y-.07,T),y(z.x,z.y-.07,T),y(z.x,j-.22,T),y(k.x,M-.22,T),"brick",K(12236460,.7+o()*.2)),c.panel(k,z,y(z.x,z.y,T),y(k.x,k.y,T),"moss",10724476),o()<.58&&c.ball(k.x,k.y,x,.35,.11+.12*o(),.14,"moss",9020002,7,O(.02,.11,(u-F/2)*.52))}}for(const p of[-1,1]){c.box(p*(a+7.02)/2,7.41,0,a-7.02,3.99,2*t-.27,"wall",10264214),c.box(p*(a+.82),7.69,0,1.77,3.31,t*2-.23,"brick",sn);for(const u of[-1,1])c.box(p*7.56,7.14,u*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(p*7.5,7.89,u*(t-.184),1.56,.21,.61,"slab",wo)}const f=34;for(let p=0;p<f;p++){const u=((p+.5)/f-.5)*2*a,g=l(u),m=2*a/f,b=c.point(u,g,0);s.tread(b.x,b.z,g+.009,m,t*2-.07,n);const v=.39+o()*.24,x=t*2-.069;c.box(u,g-.249,0,m+.004,.21,x-.14,"brick",sn);for(const k of[-1,1]){const z=x*(k<0?v:1-v)-.012;c.box(u,g-.112,k*(x-z)*.5,m-.008,.242,z,"slab",K(13289398,.82+o()*.26)),c.box(u,g+.04,k*(t-.155),m-.014,.378,.35,"granite",K(13157302,.8+o()*.28))}}for(const p of[-1,1]){const u=p*(t-.159);for(let g=0;g<=8;g++){const m=(g/4-1)*a,b=l(m);if(sf(c.frame(m,b,u)),g>0){const v=m-a/4,x=l(v),k=(v+m)*.5,z=c.frame(k,(x+b)/2,u,O(0,0,Ue(b-x,m-v))),M=oe(m-v,b-x);z.box(0,.819,0,M,.192,.182,"granite",wo),z.box(0,.906,0,M,.069,.207,"slab",14209989),z.box(0,.287,0,M,.148,.183,"granite",wo);for(let j=-1;j<=1;j++)z.box(j*.49,.53,0,.117,.43,.123,"granite",sn)}}}}function L0(r,e){const t=r[H(0,e-1)],s=r[J(r.length-1,e+1)],o=Ue(t.z-s.z,s.x-t.x),i=r[e];return{p:i,rot:o,d:y(w(o),0,q(o)),at:(a,n=0)=>y(i.x+a*w(o),i.y+n,i.z+a*q(o))}}function Ao(r,e,t,s,o=.13,i=4){for(let a=0;a<i;a++)r.ring(e,t+a*.032,s,o,o,.021,"fiber",K(12952689,.75+.22*q(a*3)),9,4)}function af(r,e,t,s,o){const i=s==="rope",a=s==="board",n=!i&&!a,c=ne(i?655:352),l=e.length-1,h=e.slice(1).reduce((g,m,b)=>g+m.distanceTo(e[b]),0),d=Math.round(h/(n?.329:i?.298:.314)),f=(g,m)=>{const b=R(g/d)*l,v=J(l-1,Math.floor(b));return L0(e,v).at(m).lerp(L0(e,v+1).at(m),b-v)};for(let g=0;g<d;g++){const m=i?.112:.145,b=t+c()*.119,v=t+c()*.112,x=i?.058:.009,k=[f(g+x,-b),f(g+1-x,-b),f(g+1-x,v),f(g+x,v)],z=c()*.015;k.forEach(T=>T.y+=z);const M=k.map(T=>T.clone().add(y(0,-m,0))),j=K(i?14337181:14927512,.66+.48*c());r.panel(k[3],k[0],k[1],k[2],"wood",j),r.panel(M[0],M[3],M[2],M[1],"timber",j);for(let T=0;T<4;T++){const A=(T+1)%4;r.panel(M[T],M[A],k[A],k[T],"wood",K(j,.75))}if(!i)for(const T of[-1,1]){const A=f(g+.48,T*(t-.34));r.cyl(A.x,A.y+z+.005,A.z,.024,.012,"metal",kt,6)}}const p=i?2:n?4:5,u=Array.from(new Set([...Array.from({length:Math.floor(l/p)+1},(g,m)=>m*p),l]));for(const g of[-1,1]){const m=(t-.131)*g;if(i){for(const b of[m,m*.44])r.tube(e.map((v,x)=>L0(e,x).at(b,-.179)),.092,"fiber",9532242,8);for(const b of[1.09,.52])for(let v=0;v<(b>1?3:1);v++)r.tube(e.map((x,k)=>{const z=b+1.17*(W(k/l-.5)*2)**5;return L0(e,k).at(m*1.07+.032*q(v*G/3+k*1.6),z+.032*w(v*G/3+k*1.6))}),b>1?.036:.021,"fiber",v===1?9990473:13281658,6)}else for(const b of[m,m*.49])r.tube(e.map((v,x)=>L0(e,x).at(b,-.27)),.157,"timber",12952958,8);for(let b=0;b<u.length;b++){const v=u[b],x=L0(e,v),k=r.frame(x.p.x,x.p.y,x.p.z,x.rot);if(i){const z=1.09+1.17*(W(v/l-.5)*2)**5;k.rod(y(0,-.242,m),y(0,z+.043,m*1.07),.028,.026,"fiber",12096874,7),Ao(k,0,z-.04,m*1.07,.069,3),Ao(k,0,-.224,m,.104,3),b%7===0&&v>3&&v<l-4&&k.frame(0,z-.116,m*1.07).patch("linen",10893344,3,8,(j,T,A)=>A.set((j-.5)*.15+.21*T,-T*.42,T*.14+.024*w(T*7)),.15,.41)}else{if(g===1&&(k.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),a&&(k.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),k.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),k.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),n&&v>0&&v<l&&(k.cyl(0,-2.21,m,.167,4.25,"wood",13020290,9),k.cyl(0,-2.255,m,.182,.53,"timber",6051912,9),k.rod(y(0,-.34,m),y(0,-2.29,-m),.077,.084,"timber",15843971,7)),k.box(0,.323,m,.177,1.798,.177,"wood",K(15980473,.86+.14*c())),k.box(0,1.211,m,.214,.085,.203,"timber",14268296),Ao(k,0,.872,m,.124,5),Ao(k,0,.056,m,.117,3),b){const z=L0(e,u[b-1]);for(const M of[.489,.989])r.rod(z.at(m,M),x.at(m,M),M<.5?.057:.084,M<.5?.058:.081,"wood",14859667,8)}a&&g===1&&b%10===3&&(k.cyl(0,1.73,m,.072,1.89,"wood",13151873,9),k.rod(y(0,2.56,m+.33),y(0,2.56,m-.63),.049,.054,"wood"),So(k,0,2.026,m-.397,.74,!0))}}}if(i)for(const g of[0,l]){const m=L0(e,g),b=r.frame(m.p.x,m.p.y,m.p.z,m.rot);Dh(b.frame(0,-.088,0,F/2),t*2+.07,3.86,!0);for(const v of[-1,1]){const x=v*(t+.036);Ao(b,0,1.932,x,.179,9);const k=m.at(x);o.disk(k.x,k.z,.25,k.y-.35,4);const z=g?1:-1;b.cyl(z*1.9,.52,x*1.72,.157,1.48,"wood",14730904,8),Ao(b,z*1.9,1,x*1.72,.164),b.rod(y(0,2.14,x),y(z*1.9,1.06,x*1.72),.049,.055,"fiber",12098415)}}}function nf(r,e){const t=ne(990);for(const s of ci){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=ys(s,s.name==="north"?.54:.486);for(let i=1;i<o.length-1;i++){const a=o[i],{x:n,z:c}=a;if(oe(n,c)<17.6||lt(n,c,.55))continue;const l=(o[i+1].y-o[i-1].y)*.5;if(W(l)<.065&&Te(n*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&n<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const h=ue(n,c),d=L0(o,i).rot,f=r.get(n,c).frame(n,h,c,d),p=s.width*(.83+t()*.085),u=(a.distanceTo(o[i-1])+a.distanceTo(o[i+1]))*.5,g=t()>.58?1:t()*.97-.49;for(const[m,b]of[[-1,g],[g,1]]){if(m===b)continue;const v=K(13618878,.72+.35*t()),x=p*(b-m),k=p*(b+m)*.5,z=.297+t()*.06,M=f.point(0,-.115+z*.5,k);f.box(0,-.115,k,u+.056,z,x-.013,"slab",v,O(t()*.01,0,l*.052)),e.tread(M.x,M.z,M.y,u+.056,x,d)}if(i%3===0&&s.name==="north")for(const m of[-1,1])f.box(0,.027,m*(p+.12),u*2.68,.31,.292,"granite",K(11316898,.69+t()*.34),O(.04,0,Ue(l,u)))}}}function rf(r,e,t){const s=new at;for(const{name:a,path:n,w:c}of D1){a==="stone"?of(s,n,c,t):af(s,n,c,a,t);for(const l of[-1,1]){const h=l*(c-.138);for(let d=0;d<n.length-1;d++)t.wall(L0(n,d).at(h),L0(n,d+1).at(h),.202,1.14)}s.finish(r,e,"山径 · "+a)}const o=s.frame(ya.x,ue(ya.x,ya.z)-.118,ya.z,.281);Dh(o,6.19,4.86),Th(r,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const a of[-1,1]){const n=o.point(a*3.095,0,0);t.disk(n.x,n.z,.429,n.y-.48,5.45);const c=o.frame(a*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",wo)}s.finish(r,e,"山门");const i=new Kl(42);nf(i,t),i.finish(r,e,"青石阶")}function Sc(r,e,t,s,o,i,a,n,c,l){const h=r.frame(e.x,e.y,e.z,O(s,t,o),5),d=.22+.11*q(c);h.patch("vines",K(n,.88+.19*w(c)),l?8:4,l?7:5,(f,p,u)=>{const g=f*2-1,m=W(g),b=Math.pow(H(.002,w(p*F)),l?.45:.65),v=l?.87+.13*q((p-.3)*F*5.92):.95+.05*q(13*p),x=g*a*b*v*(l?1.29-.66*p:.9+.27*p),k=i*(d*w(F*p)-.11*p*p+.12*m*b+.058*w(c+6.12*p)*g),z=i*(p+(l?.133:.053)*m*b*(1.41*p-.91)+.05*g*b);u.set(x,k,z)},1,1,(f,p)=>(.61+.47*p)*(.83+.27*W(2*f-1)+.34*+(f===.5)),!0),h.shape("vines").fasten(h.at,i,4)}function cf(r,e,t,s){const o=r.frame(e.x,e.y,e.z,O(.19*q(t),t,.12*w(t))),i=.63+s*.55;o.tube([y(),y(.013*i,-.06*i,0),y(0,-.102*i,.01*i)],[.009,.01,.016],"wood",8623171,6),o.loft([[-.374,.006],[-.364,.048],[-.334,.073],[-.3,.08],[-.26,.066],[-.211,.037],[-.18,.046],[-.15,.051],[-.126,.046],[-.105,.021],[-.101,.007]].map(([a,n])=>[a*i,n*i,n*i,a*a*.17*i,.011*i]),"produce",s<.68?9938249:14520633,12,(a,n,c)=>(a.x+=.003*w(n*7),(.788+.258*q(n*5)*q(n*3))*(c<2?.84:1))),o.ball(.023*i,-.374*i,.01*i,.013,.006,.012,"dark",9269821,5)}function lf(r,e,t,s){const o=r.frame(e.x,e.y,e.z,O(-.44,t,.3));for(let i=0;i<5;i++){const a=i*G/5;o.ball(s*.031*q(a),s*.031*w(a),.015,s*.031,s*.021,.018,"plain",i%2?16438650:15840047,5,O(0,0,a))}o.ball(0,0,.017,.018,.016,.022,"plain",13397011,6)}function hf(r,e,t,s){const o=ne(s),i=Math.floor(e/.56),a=[7244602,8425556,5668929,2639910,6717499];for(let l=0;l<i;l++){const h=-e*.5+.44+l*.55;r.box(h,.131,0,.35,.1,t-.23,"bark",8611922);for(let d=0;d<Math.floor(t/.62);d++){const f=-t/2+.43+d*.58,p=.176+o()*.141;for(let u=0;u<8;u++){const g=2.397*u+o()*.4;Sc(r,y(h,.18,f),g,-.17-u*.179,o()*.34-.17,p*(1.06-.045*u),p*(.226+o()*.16),u>5?10137427:a[Math.floor(o()*5)],g+l,!1)}}}const n=r.frame(0,0,-t*.28);for(const l of[-.48,-.19,.19,.48]){n.cyl(l*e,1,0,.04,2.36,"wood",15849620,8,.031);for(let h=0;h<7;h++)n.cyl(l*e,.29*h+.224,0,.042,.015,"dark",14794113,8)}for(const l of[.83,1.43,2.03]){n.rod(y(-e*.54,l,0),y(e*.54,l,0),.034,.035,"wood");for(const h of[-.48,-.19,.19,.48]){n.ring(h*e,l+.04,0,.044,.044,.01,"fiber",13611125,8,4),n.ring(h*e,l-.04,0,.044,.044,.01,"fiber",12031852,8,4);for(const d of[-1,1])n.rod(y(h*e-.05,l+.054*d,.034),y(h*e+.05,l-.055*d,.034),.01,.011,"fiber",12098152,5)}}const c=Math.max(6,Math.round(e/.417));for(let l=0;l<c;l++){const h=e*((l+.5+o()*.28)/c-.5),d=[],f=o()>.5?1:-1,p=G*o();for(let m=0;m<20;m++){const b=J(1,m/15),v=L(.184,2.092,b)+.052*w(m*1.13+p),x=h+.121*w(p+m*.46)+.036*q(m*1.496)+f*.079*H(m-15,0),k=.049*w(p+m*.83)+.035,z=y(x,v,k);if(d.push(z),m<3||m>5&&m<13&&o()<.36)continue;const M=o()>.38?1:-1,j=m*2.395+p,T=z.clone().add(y(.128*q(j),.03+o()*.074,M*(.07+.074*o())));n.tube([z,T],[.007,.0039],"plain",7504949,4);const A=.145+o()*.183;if(Sc(n,T,(M>0?0:F)+.83*q(j),o()*.76+.34,.56*w(j),A,A*(.43+o()*.24),a[Math.floor(o()*a.length)],j,!0),o()<.142&&lf(n,T,j,.54+o()*.46),m===6||m===15){const D=[];for(let C=0;C<17;C++){const E=G*C/7,V=.024-C*83e-5;D.push(z.clone().add(y(f*C*.011,.11*C/16+V*w(E),V*q(E))))}n.tube(D,.0021,"plain",9935672,3)}}if(n.tube(d,d.map((m,b)=>.014-53e-5*b),"plain",6910005,5),l%3===1)continue;const u=d[9+Math.round(o()*8)],g=u.clone().add(y(.072,-.043,.136));n.tube([u,g],[.008,.011],"plain",7901489,5),cf(n,g,l*.63,o())}}function bi(r,e,t,s,o,i,a,n,c,l,h=.013){const d=ne(l);r.shape(n);for(let f=0;f<i;f++){const p=G*(f+a)/i+.004/e,u=G*(f+a+1)/i-.004/e,g=K(c,.67+d()*.562),m=(d()-.5)*(n==="wellstone"?.041:.014),b=e+m*(n==="wellstone"?1.83:1),v=s+o+m,x=(T,A,D)=>y(w(T)*A,D+w(T*42.7+a)*.004,q(T)*A),k=T=>[[p+T/e,t+T],[p+T/e,b-T],[u-T/e,b-T],[u-T/e,t+T]],z=[k(.003),k(.003),k(h)],M=[s,v-h,v];for(let T=0;T<4;T++){const A=(T+1)%4;for(let D=0;D<2;D++){const C=(E,V)=>x(z[V][E][0],z[V][E][1],M[V]);r.panel(C(T,D),C(A,D),C(A,D+1),C(T,D+1),n,g,void 0,void 0,D===0?.82:.96)}}const j=z[2].map(([T,A])=>x(T,A,v));r.panel(j[0],j[1],j[2],j[3],n,g)}}function df(r){const e=r.frame(0,12,0),t=[12039848,11249305,12106156,11250085];for(let o=0;o<6;o++)bi(e,1.5-(o-2)*.035,1.081,-.83+o*.28,.284,14+o%3,.61*(o%2),"wellstone",t[o%4],180+o,.026);bi(e,1.55,1.035,.839,.208,17,.25,"wellstone",13158330,91,.029),bi(e,1.596,1.48,-.018,.148,17,.25,"wellstone",11316377,32,.021),e.cyl(0,.075,0,1.338,1.7,"brick",6379853,28,1.31,!1),e.cyl(0,-2.15,0,1.163,2.66,"brick",4607043,32,1.111,!1),e.cyl(0,-2.78,0,1.14,.03,"metal",869969,32);for(const o of[-1,1]){const i=1.32*o;e.box(i,1.698,0,.154,2.07,.171,"wood",10056792),e.box(i,1.68,0,.177,2.022,.152,"wood",11834992),e.box(i,1.073,0,.215,.194,.211,"metal",kt),e.box(i,2.61,0,.202,.059,.21,"metal",kt);for(let a=0;a<6;a++)e.ring(i,2.185+a*.03,0,.137,.127,.016,"fiber",12822131,10,4);e.rod(y(i,2.068,0),y(i,.978,-.611),.062,.079,"wood",12690812,7),e.rod(y(i,2.068,0),y(i,.978,.611),.062,.079,"wood",13413758,7),e.rod(y(i*.95,2.46,0),y(i*1.1,2.46,0),.129,.127,"metal",kt,11)}e.rod(y(-1.65,2.46,0),y(1.74,2.46,0),.089,.089,"timber",14797219,14),e.rod(y(-.53,2.46,0),y(.53,2.46,0),.16,.16,"wood",10978921,16),e.box(1.69,2.666,0,.105,.63,.103,"timber",15255688,O(-.28,0,0)),e.rod(y(1.69,2.94,-.056),y(2.005,2.94,-.056),.052,.061,"wood");for(let o=0;o<=15;o++)e.frame(-.451+.059*o,2.46,0,O(0,0,F*.5)).ring(0,0,0,.166,.166,.035,"fiber",K(14464122,.83+.145*w(o*4)),18,6);E1(e,y(.084,2.466,.168),y(.084,1.418,.168),.019,12),e.frame(.084,1.374,.168,O(F*.5,.17,0)).ring(0,0,0,.03,.061,.013,"fiber",11704418,16);const s=ne(63);for(let o=0;o<53;o++){const i=G*s(),a=q(i)*1.491,n=w(i)*1.491;(s()<.51||n<.1)&&e.ball(a,.09+s()*.11,n,.05+s()*.094,.02+s()*.1,.081,"moss",11385969,7)}for(let o=0;o<7;o++)bi(e,2.14+o*.58,1.56+o*.58,-.036,.088-o*.0047,22+5*o,o%2*.5,"flagstone",o===5?12039852:13288885,o*47,.012);bi(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let o=0;o<144;o++){const i=G*s(),a=1.51+s()**1.71*.33,n=q(i)*a,c=w(i)*a,l=.023+s()**2*.105;e.ball(n,.039+s()*.046,c,l,l*(.28+s()*.34),l*.78,"moss",K(12632965,.52+s()*.7),5)}}function Mc(r,e,t,s,o,i,a,n){const c=r.frame(e,i,t,a),l=ne(jc(e,t));n.box(e,t,i-.18,s,o,.93,a,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let h=0;h<4;h++){const d=c.frame(0,0,0,h*F/2),f=h%2===0?s:o,p=h%2===0?o:s;d.box(0,.13,p/2,f+.12,.23,.131,"wood",14003840);for(const g of[.41,.66])d.rod(y(-f*.53,g,p*.5),y(f*.53,g+.022,p*.5),.027,.031,"wood");const u=Math.ceil(f/.6);for(let g=0;g<=u;g++){const m=(g/u-.5)*f;d.cyl(m,.42,p*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const b of[.42,.67])d.cyl(m,b,p*.5,.059,.06,"fiber",14463355,6)}}hf(c,s,o,jc(e,t))}function jc(r,e){return Math.floor(r*1241+e*291)}function ff(r,e,t,s,o){const i=r.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const h of[-1,1])for(const d of[-1,1])i.box(h*1.24,.49,d*.419,.12,.96,.12,"timber"),d<0&&i.cyl(h*1.31,1.15,d*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber");const a=(h,d,f)=>{const p=.049*(1-(h*2-1)**2);return f.set((h-.5)*3.13,2.344-d*.302+.014*q(h*26)-p-.069*w(d*F),-.71+d*1.51)},n=i.frame(0,0,0,0,5);for(const h of[-1,1]){const d=y(1.411*h,2.047,.8),f=y(h*1.31,2.28,-.5);i.rod(f,d,.039,.034,"wood",14663818,8),i.rod(y(h*1.31,1.482,-.5),y(h*1.372,2.11,.294),.024,.03,"wood",14333569,7),i.cyl(h*1.31,2.264,-.5,.073,.11,"fiber",13144665),i.rod(d,y(h*1.527,2.013,.8),.041,.044,"dark",15515266,8),E1(i,y(h*1.35,1.966,.78),y(h*1.313,1.251,-.492),.007,5)}i.rod(y(-1.53,1.992,.779),y(1.53,1.992,.779),.03,.03,"wood",11903082,9);const c=10644290;i.patch("linen",c,27,11,a,3.13,1.58,(h,d)=>.721+.092*q(h*23)+.193*d);for(let h=0;h<11;h++){const d=n.frame(0,0,0),f=h/11,p=h===0||h===10;d.patch("awning",p?5456685:K(c,.75+.165*q(h)),10,8,(u,g,m)=>{a(f+u/11,1,m),m.y-=g*(.121+.05*w(F*u)+.012*q(h*7.35)),m.z+=g*(.036*w(2.71*u+h*2.47)+.033)},.282,.184,(u,g)=>g===.75?1.91:g===.875?.53:.83+.18*g),d.shape("awning").drape(11,.176)}const l=ne(14523);for(const h of[-1.33,1.28]){const d=y(h,1.987,.292),f=.45+.08*l();i.rod(d,d.clone().add(y(0,-f,0)),.005,.006,"fiber");for(let p=0;p<18;p++){const u=p*2.39,g=f*p/18,m=.84+l()*.43,b=d.clone().add(y(.04*q(u),-g,.04*w(u)));i.rod(d.clone().add(y(0,-g+.037,0)),b,.006,.005,"wood",9996354,4,!1);const v=K(l()<.77?11874844:8270357,.713+.43*l()),x=[b,b.clone().add(y(.03*q(u),-.037*m,.03*w(u))),b.clone().add(y(.051*q(u),-.084*m,.054*w(u))),b.clone().add(y(.047*q(u),-.14*m,.049*w(u)))];i.tube(x,[.009,.02,.014,.0022],"produce",v,6)}}tn(i,-.9,.98,.11,.36,.16,10364434),tn(i,.01,.98,.08,.36,.14,15840574),tn(i,.913,.98,.1,.36,.24,7310134),li(i,-.73,0,.1),xo(i,.47,0,.091,1.24,!0),Mo(i,1.76,0,.14,.36,.86)}function pf(r,e,t){const s=new at;df(s),t.finish=(p,u)=>{const g=oe(p,u);return g>=1.56&&g<6.2?12.052-Math.floor((g-1.56)/.58)*.0047:g>6.42&&g<6.79?12.036:t.support(p,u)},t.disk(0,0,1.56,11.68,1.41,!1);for(const p of[-1,1])t.disk(p*1.32,0,.122,12,2.6,!1);Mc(s,-9.5,2.36,4.11,2.82,12,-.34,t),Mc(s,12.67,5.55,3.45,2.48,12,.31,t),ff(s,-7.66,-6.41,.17,t),$n(s,-11.17,-3.25,12,2.91,1.93,1.27),$n(s,20.26,-.12,11.92,2.88,1.95,-.32),$n(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);gn(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),li(s,14.04,12,-4.71,.87,.55,.72),xo(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);Mo(i,0,0,0,.47,.83),Mo(i,.22,0,.77,.35,.64),tn(i,0,.846,0,.39,.159,15649925);const a=s.frame(-4.23,12,9.19,-.29);a.box(0,.537,0,1.09,.15,1.49,"board");for(const p of[-1,1]){const u=a.frame(p*.666,.5,0,O(0,0,F*.5));u.cyl(0,0,0,.112,.281,"wood",14925966),u.ring(0,0,0,.484,.484,.049,"wood",13150337),u.ring(0,0,0,.524,.524,.021,"metal",kt);for(let g=0;g<6;g++){const m=g*F/6,b=w(m)*.47,v=q(m)*.47;u.rod(y(-b,0,-v),y(b,0,v),.017,.016,"wood")}a.rod(y(.379*p,.5,-.667),y(.44*p,.22,2.23),.046,.04,"wood"),a.box(p*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),a.box(0,.757,-.692,1.08,.39,.072,"wood"),a.box(0,.737,.692,1.08,.32,.072,"wood"),xo(a,-.21,.61,-.284,.9,!0),xo(a,.23,.61,-.231,.798,!0);const n=s.frame(7.21,12,4.64,1.11);for(const p of[-1,1])n.box(.92*p,.27,0,.22,.56,.56,"slab");n.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[p,u,g]of c){const m=ue(p,u);if(t.blocked(p,u,m+.2,.33,2.8)||oe(p,u)>12&&Pe(p,u)>.27)continue;const b=s.frame(p,m,u,g);b.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),b.box(0,1.42,0,.146,2.81,.156,"timber",14269843),b.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),b.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),b.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let v=0;v<4;v++)b.ring(0,2.47+v*.031,0,.102,.099,.016,"fiber",13478512,7,4);So(b,.565,2.096,0,.806,oe(p,u)>27),t.disk(p,u,.168,m-.12,2.96)}const l=ne(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function f(p,u){const g=K(d[Math.floor(l()*d.length)],.67+l()*.59),m=p.shape("plain"),b=p.push(m,0,.004,0,.5,.5,g,.75);for(let v=0;v<=20;v++){const x=v===20?0:v,k=x<19?(x-9)*.243:F,z=u*(x===19?.17:x%4===1?1-W(x-9)*.04:x%2===0?.64-W(x-9)*.032:.256),M=w(k)*z,j=q(k)*z,T=p.push(m,M,.003+W(M)*.13+j*.051,j,M/u,j/u,g,v%2===0?.72:1.16);v&&m.idx.push(b,T-1,T)}}for(let p=0;p<101;p++){const u=G*l(),g=1.074+.429*l();w(u)<-.53&&l()>.32||f(h.frame(q(u)*g,13.064+l()*.008,w(u)*g,l()*G),.038+.054*l())}s.finish(r,e,"古井 · 村心广场")}const qc=[16449515,15988713,15268588,14938054,15924692],c1=(r,e)=>r<-35&&e>-14&&r>-123&&e<79,l1=(r,e)=>r>28&&e<23&&r<132&&e>-70,Eh=(r,e)=>r>23&&r<88&&e>19&&e<86;class Bh extends X0{directions=[];kinds=[];branch(e,t,s,o,i,a,n,c=0,l=.72){const h=y().crossVectors(t,Math.abs(t.y)>.92?y(0,0,1):y(0,1,0)).normalize();h.applyAxisAngle(t,s);const d=h.clone().cross(t).normalize();d.y<0&&d.negate();const f=this.start,p=c?2:1;for(let u=0;u<=p;u++)for(let g=0;g<=p;g++){const m=g/p,b=u/p,v=m-.5,x=e.clone().addScaledVector(h,v*o).addScaledVector(t,b*i);x.y-=b*b*.23*i+v*v*.25*o;const k=L(l,1.16,b);this.vertex(x.x,x.y,x.z,m,b,n,k);const z=d.clone().addScaledVector(h,v*.69).addScaledVector(t,.18+b*.32);if(z.y+=.76,z.normalize(),this.directions.push(z.x,z.y,z.z),this.kinds.push(a,b*(.13+.045*i)),g&&u){const M=f+u*(p+1)+g;this.quad(M-p-2,M-p-1,M,M-1)}}}geometry(){const e=super.geometry();return e.setAttribute("normal",et(this.directions,3)),e.setAttribute("kind",et(this.kinds,2)),e}}function uf(r,e,t=0){const s=ne(e),o=(j,T)=>L(j,T,s()),i=new at,a=new Bh,n=new at,c=r==="pine",l=r==="cherry",h=l||r==="maple",d=c?2:l?5:h?4:s()>.5?0:1,f=c?"pine":"bark",p=c?15202014:h?16777215:qc[Se(s()*qc.length)],u=K(p,c?.89:l?1.13:h?.91:.86),g=h?13022887:15391683,m=(j,T,A)=>i.tube(j,T,f,g,A),b=o(.45,1.75)*(h?1.32:1),v=o(-.85,.85),x=[y(0,-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+b*.4,2.9,.02),y(b*.15,4.36,v*.4),y(b*.93,5.34,v*.75),y(b,6.4,v),y(b*.74,7.3,v*1.3)],k=[.7,.59,.39,.34,.305,.249,.168,.094,.022].map(j=>j*(h?1.45:c?.77:1));if(m(x,k,t?13:7),n.tube([x[0],x[2],x[4],x[6],x[8]],k.filter((j,T)=>!(T%2)),f,g,5),t)for(let j=0;j<9;j++){const T=j*G/9,A=q(T),D=w(T);m([y(A*.18,1.3,D*.18),y(A*.35,.57,D*.35),y(A*.89,.18,D*.89),y(A*1.74,-.03,D*1.74),y(A*2.2,-.15,D*2.2)],[.18,.25,.23,.12,.009],8)}const z=t?12:c?7:6;function M(j,T,A,D){const C=D?12:c?5:6;for(let E=0;E<C;E++){const V=T+E*2.4+o(-.32,.32),B=c?o(.06,.74):o(.02,1.14),$=y(q(V),B,w(V)).normalize(),X=j.clone().addScaledVector($,-A*o(.04,.38));X.y+=o(-.16,.21)*A,a.branch(X,$,o(-1.38,1.38),A*o(1.02,1.56),A*o(.89,1.42),d,K(u,o(.69,1.13)),D?1:0)}}for(let j=0;j<z;j++){const T=j/(z-1),A=2.77+T*4.37+o(-.18,.18),D=x.findIndex(Q=>Q.y>A),C=x[D-1].clone().lerp(x[D],R((A-x[D-1].y)/(x[D].y-x[D-1].y))),E=j*2.41+o(-.45,.45),V=q(E),B=w(E),$=o(.5,1.3)*(c?.67:1.44),X=o(2.6,3.99)*(1-T*.55)*(h?1.38:1),_=C.clone().add(y(V*X*.37,.23*$+o(-.21,.13),B*X*.37)),se=C.clone().add(y(V*X*.74-B*.27,$*.42,B*X*.74+V*.27)),P=C.clone().add(y(V*X,$,B*X)),U=k[D-1]*(t?.47:.54);n.tube([C,se,P],[U,U*.51,.018],f,g,3),m([C,_,se,P],[U,U*.67,U*.42,.013],t?8:4);const N=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);M(P,E,N,!!t);for(const Q of[-1,1]){const te=Q===-1?_:se,Y=E+Q*o(.72,1.3),I=te.clone().add(y(q(Y)*X*.43,o(.35,1.02),w(Y)*X*.43));if((t||Q===-1)&&(m([te,te.clone().lerp(I,.57).add(y(.02,-.12,0)),I],[U*.59,U*.31,.011],t?6:4),M(I,Y,N*.82,!!t)),t){const ce=se.clone().lerp(P,.69).add(y(q(Y)*1.17,.42,w(Y)*1.17));m([se,se.clone().lerp(ce,.51),ce],[.048,.028,.005],4),M(ce,Y,N*.61,!1)}}}return M(x[8],0,1.87,!!t),{low:n.shape(f).geometry(),stem:i.shape(f).geometry(),leaf:a.geometry(),bark:f}}function mf(r){const e=ne(r),t=new at,s=new Bh,o=new at;for(let i=0;i<8;i++){const a=G*i/8,n=i?q(a)*(.22+e()):0,c=i?w(a)*(.22+e()):0,l=10.7+e()*5.6,h=.047+e()*.042,d=t.frame(n,-.75,c,O(w(a)*e()*.19,0,-q(a)*e()*.16)),f=K(e()>.39?8885073:5859128,.74+e()*.45),p=[],u=Math.ceil(l/.81);for(let g=0;g<=u;g++){const m=h*(1-.58*g/u),b=(g+.064*w(g*2.13+a))*l/u;p.push([b,m*1.13],[b+.026,m])}o.frame(n,-.75,c,d.q).loft([[0,h],[l,h*.46]],"plain",f,4),d.loft(p,"plain",f,6,(g,m,b)=>(b%2?.823:1.57)*(.77+.32*g.y/l+.18*q(m*2+a)));for(let g=0;g<9;g++){const m=d.point(0,l*(.364+.59*g/9),0),b=g*2.4+a,v=y(q(b),.37+e()*.72,w(b)).normalize();s.branch(m,v,e()*2-1,1.62+e()*.6,1.72+e()*.98,3,K(13828057,.34+e()*.25))}}return{low:o.shape("plain").geometry(),stem:t.shape("plain").geometry(),leaf:s.geometry(),bark:"plain"}}function gf(r,e,t,s){let o=ne(6445);const i=new Map,a=new Map;function n(m,b,v,x,k,z=0,M=!0){const j=m+(z?"*":String(Se(o()*3)));i.has(j)||i.set(j,m==="cane"?mf(158+i.size):uf(m,Se(o()*45353),z));const T=j;if(a.has(T)||a.set(T,[]),a.get(T).push({x:b,y:v,z:x,scale:k,angle:o()*G,tint:K(16777215,.78+o()*.41)}),M){const A=k*(m==="cane"?.6:m==="pine"?.35:m==="maple"||m==="cherry"?.68:.47);t.disk(b,x,A,v-.75,k*4.65,!0)}}n("maple",si.x,12,si.z,1.12,1),n("cherry",Uo.x,ue(Uo.x,Uo.z)+1.66,Uo.z,1.16,1);for(const[m,b,v]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])n("cherry",m,ue(m,b),b,v,1);for(const[m,b,v]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])Pe(m,b)<.3&&n("pine",m,ue(m,b),b,v,1);for(const[m,b,v]of s.outcrops)o()<.27&&n("pine",m,b-.23,v,.41+o()*.51,0,!1);const c=(m,b,v)=>Pe(m,b)>.03||Pe(m+v,b)+Pe(m-v,b)+Pe(m,b-v)+Pe(m,b+v)>.16||!!lt(m,b,1.85);for(let m=0;m<2700;m++){o=ne(32644+m*29587);const b=o()*315-157,v=o()*290-178,x=ue(b,v),k=Eh(b,v),z=l1(b,v);if(oe(b,v)<32||W(b)<13&&v>-94||c1(b,v)||x<Je(b,v)+.17||S0(b,v)>1.65||k||c(b,v,1.3)||!z&&(o()>.67||St(b*.06,v*.06)<-.21)||W(b)<10&&v>=37&&v<100||W(b+56)<15&&v>-62&&v<-23||b>-92&&b<-73&&v>-85&&v<-62||b<-27&&b>-40&&v>23&&v<34||b>75&&b<137&&v<-112&&v>-133||t.blocked(b,v,x,1.12)||oe(b-35,v-10)<5.3||oe(b+95,v+89)<6||oe(b+48,v+25)<5.5)continue;const M=o()<.028?"maple":o()<(z?.83:.27)?"oak":"pine";n(M,b,x-.16,v,(z?.85:.46)+o()*.82,0)}for(let m=0;m<710;m++){o=ne(23531+m*29401);const b=24+o()*63,v=17+o()*68;St(b*.041,v*.041)<-.34||c(b,v,1.6)||ue(b,v)<Je(b,v)+.2||S0(b,v)>1.3||(b-51)**2+(v-60)**2<19||oe(b-43.25,v-50.25)<6.46||t.blocked(b,v,ue(b,v),.55)||n("cane",b,ue(b,v),v,.68+.51*o())}o=ne(85743);for(const[m,b,v]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const x=ue(m,b);Pe(m,b)>.13||lt(m,b,.5)||t.blocked(m,b,x,.55)||x<Je(m,b)||n(b<-31||b>8&&m<-30||m<-17&&b>71?"cherry":"oak",m,x-.13,b,v,1)}n("maple",74.18,ue(74.18,-71.32)-.34,-71.32,.89,1,!1),n("pine",129.7,ue(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[m,b,v,x]of s.tips)n("pine",m,b-.21,v,x/7,0,!1);for(const[m,b,v,x]of s.ledges)n(o()<.74?"pine":"oak",m,b,v,x/7.6,0,!1);const l=r.leaves(),h=Array.from(a,([m,b])=>{const{stem:v,leaf:x,low:k,bark:z}=i.get(m);function M(C,E=!1){const V=new qo(C,E?l:Yl(r,z),b.length);return V.instanceMatrix.setUsage(K0),V.setColorAt(0,new g0),V.instanceColor.setUsage(K0),V.frustumCulled=!1,V.name=m,$l(V,E?2:1),e.add(V),V}const j=M(v),T=M(k),A=M(x,!0),D=b.map(({x:C,y:E,z:V,scale:B,angle:$,tint:X})=>({x:C,y:E+B*(m.startsWith("cane")?7:4.3),z:V,scale:B,tint:X,transform:new Qt().compose(y(C,E,V),O(0,$,0),y(B,B,B))}));if(!m.startsWith("cane"))for(const C of D)C.scale>.47&&t.sight.add(k,C.transform);return{trees:D,near:j,far:T,crown:A}}),d=y(0,1e6),f=y(),p=y();let u=-1;const g=(m,b)=>{m.count=b,m.visible=b>0,b&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,b*16),m.instanceMatrix.needsUpdate=!0,m.instanceColor.clearUpdateRanges(),m.instanceColor.addUpdateRange(0,b*3),m.instanceColor.needsUpdate=!0)};return(m,b=!1)=>{r.cam.getWorldDirection(p);const v=r.quality;if(!b&&v===u&&d.distanceToSquared(m)<.81&&p.dot(f)>.995)return;u=b?-1:v,d.copy(m),f.copy(p);const x=[21,31,48,79][v],k=q(.29+Math.atan(Math.tan(r.cam.fov*F/360)*oe(1,r.cam.aspect)/r.cam.zoom));for(const{trees:z,near:M,far:j,crown:T}of h){let A=0,D=0,C=0;for(const E of z){const V=E.x-m.x,B=E.y-m.y,$=E.z-m.z,X=V*V+B*B+$*$;if(!b&&X>2601&&V*p.x+B*p.y+$*p.z<Math.sqrt(X)*k-17-E.scale*9)continue;const _=b||X<(x*(.46+.61*E.scale))**2,se=_?M:j,P=_?A++:D++;se.setMatrixAt(P,E.transform),se.setColorAt(P,E.tint),T.setMatrixAt(C,E.transform),T.setColorAt(C++,E.tint)}g(M,A),g(j,D),g(T,C)}}}const bf=()=>{const r=new X0;for(let s=0;s<2;s++){const o=s*F*.5,i=q(o),a=w(o),n=r.start;for(const[c,l]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])r.vertex(i*c+a*.11*l,l,a*c-i*.11*l,c+.5,l,16777215,.4+.66*l);r.quad(n,n+1,n+2,n+3)}const e=r.geometry(),t=e.getAttribute("normal");for(let s=0;s<t.count;s++)t.setXYZ(s,t.getX(s)*.32,1,t.getZ(s)*.32);return e};function vf(r,e){const t=ne(403),s=new Map;function o(l,h,d,f,p,u,g){const m=q(.34),b=w(.34),v=l+9.5,x=d-2.36,k=l-12.67,z=d-5.55,M=t()*G;if(W(v*m+x*b)<2.087&&W(x*m-v*b)<1.46||W(k*.95233-z*.30506)<1.78&&W(z*.95233+k*.30506)<1.27)return;const j=Se(l/22)+":"+Se(d/22);s.has(j)||s.set(j,[]),s.get(j).push([l,h,d,f,p,u,M,g])}for(let l=0;l<135e3;l++){const h=-146+t()*292,d=-160+t()*258,f=ue(h,d);if(oe(h,d)<11.5||Pe(h,d)>.46||u0($0,h,d)>.6||Je(h,d)>f+.035||S0(h,d)>1.25)continue;const p=St(h*.24,d*.24);if(p<-.23&&t()<.69)continue;const u=.21+t()*.29+p*.16,m=(f<Je(h,d)+2||l1(h,d))&&t()<.41,b=m?6:t()<.09?8+Se(t()*4):7;o(h,f-.048,d,b,u*(1.27+t()*.67),u*(m?1.21:1),m?.46:.49+t()*.39)}for(let l=0;l<46200;l++){const h=-126+t()*91,d=-15+t()*96,f=ue(h,d);if(((h+80)/47)**2+((d-36)/47)**2>1+.51*Te(h*.1,d*.1)||Pe(h,d)>.47||f<Je(h,d)+.3||S0(h,d)>1.05)continue;const u=w(h*.136+d*.33+St(h*.06,d*.066)*2.9)+Te(h*.36,d*.3)*.38+t()*.23;let g=u<-.63?9:u<-.12?8:u<.19?10:u<.6?11:8;const m=St(h*.19,d*.19);t()<.24+.37*m||m<-.28?g=7:t()<.18&&(g=8+Se(t()*4));const b=.19+t()*.38+.12*m;o(h,f-.042,d,g,b*1.32,b*(g===9?1.31:1),.64+.49*t())}for(let l=0;l<8100;l++){const h=-31+t()*62,d=-28+t()*58,f=ue(h,d);if(oe(h,d)<11.4||Pe(h,d)>.35||u0($0,h,d)>.7||f<Je(h,d)+.22)continue;const p=.24+.45*t(),u=t()>.43?7:t()>.48?6:8+Se(t()*3);o(h,f-.03,d,u,p*(u===6?1.43:1.23),p,.75+t()*.41)}function i(l,h,d,f,p,u,g=!1){const m=Math.max(4,Math.round(f));for(let b=0;b<m;b++){const v=t()*G,x=d*Math.sqrt(t()),k=l+q(v)*x,z=h+w(v)*x,M=ue(k,z),j=S0(k,z);if(j>1.32||M<Je(k,z)+.052||lt(k,z,.39)||!g&&(Pe(k,z)>.19||u0($0,k,z)>.81))continue;const T=t(),A=T<.24?7:T<.43?6:T<.51&&p>=8?10:p,C=u*(.68+t()*.75)*(1-.6*(x/d)**2)*(A===6?.89:A===9?1.07:1);o(k,M-.04-j*.056,z,A,C*(A===6?1.73:1.32),C,(A<8?.43:.73)+t()*.38)}}for(const[l,h,d,f,p]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])i(l,h,d,22+12*d*d,f,p,oe(l,h)<17);for(let l=0;l<112;l++){const h=l*.27,d=(l%2?1:-1)*(9+t()*26),f=37+t()*10+w(h);ue(d,f)>Je(d,f)&&i(d,f,1.34+t()*1.82,36,l%3?8:9,.57+t()*.28)}for(const l of Ns.slice(2))for(const h of[-1,1]){const d=(l.w*.5+.18)*h,f=l.d*.5+1.56,p=l.x+q(l.rot)*d+w(l.rot)*f,u=l.z-w(l.rot)*d+q(l.rot)*f;Pe(p,u)<.25&&oe(p,u)>11.5&&i(p,u,.95,19,h<0?8:6,.693,!0)}for(const l of ci){const h=ys(l,1.42);for(let d=0;d<h.length-1;d++){const f=h[d],p=h[d+1],u=Math.atan2(p.x-f.x,f.z-p.z);if(oe(f.x,f.z)<15.3||c1(f.x,f.z))continue;const g=Eh(f.x,f.z)||l1(f.x,f.z),m=l.name==="north"||l.name==="pond"||l.name==="cliff";if(t()>(g?.79:m?.72:.43))continue;const b=(l.width+1.03+t()**2*4.14)*(t()<.5?-1:1),v=f.x+q(u)*b,x=f.z+w(u)*b,k=.63+t()*1.76,z=g||t()<.33?6:t()<.67?8:t()<.66?9:10;i(v,x,k,12+10*k,z,(g?.68:.49)+t()*.45)}}for(let l=0;l<159;l++){const h=G*t(),d=1.55+t()**2*.37,f=q(h)*d,p=w(h)*d,u=.07+t()**1.6*.23;o(f,12.04,p,l%9?7:10,u*1.32,u,.66+t()*.22)}const a=r.leaves(),n=[],c=new g0;for(const[l,h]of s){const d=bf(),f=new Float32Array(h.length*2),p=new qo(d,a,h.length),u=new Qt,g=new We,m=y(0,1,0),b=y(),v=y();let x=80;for(let k=0;k<h.length;k++){const[z,M,j,T,A,D,C,E]=h[k];f[k*2]=T,f[k*2+1]=D*.29,u.compose(v.set(z,M,j),g.setFromAxisAngle(m,C),b.set(A,D,A)),p.setMatrixAt(k,u),c.setScalar(E),T===7&&(c.r*=.8,c.g*=.91,c.b*=.57),p.setColorAt(k,c),c1(z,j)&&(x=168)}d.setAttribute("kind",new vs(f,2)),p.computeBoundingSphere(),n.push({center:p.boundingSphere.center,m:p,far:x}),p.name="Wildflowers · "+l,e.add(p)}return l=>{const h=r.quality,d=h<1?.52:h<2?.77:1;for(const{center:f,m:p,far:u}of n){const g=f.distanceTo(l);p.visible=g<u*d,p.visible&&(p.count=Math.ceil(p.instanceMatrix.count*L(1,.16,S(30,u*d,g))*(h===0?.68:1)))}}}const c0=12,yf=`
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
}`,xf=At+xs+`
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
}`;function wf(){const r=ne(2421),e=[],t=[],s=[];for(let o=0;o<11;o++){const i=o*2.399+r()*.61,a=.018+r()*.186,n=.063+r()*.083,c=q(i),l=w(i),h=.008+r()*.013,d=.53+.52*r(),f=.58+.56*r(),p=e.length/3;for(const[u,g]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const m=a+n*u*u;e.push(c*m+l*h*g,u*d,l*m-c*h*g),t.push(u,f*(g<0?.81:1.06))}s.push(p,p+1,p+2,p+2,p+1,p+3,p+2,p+3,p+4)}return{pos:et(e,3),data:et(t,2),index:new j1(s,1)}}function kf(r,e){const t=wf(),s={value:25},o=new je({uniforms:{...r.uniforms,uReach:s},vertexShader:yf,fragmentShader:xf,side:ht}),i=new rs;e.add(i);function a(f,p){const u=ne(4577+f*8192+p),g=[],m=[],b=f*c0,v=p*c0;let x=1/0,k=-1/0;for(let j=0;j<1680;j++){const T=b+u()*c0,A=v+u()*c0;if(oe(T,A)<11.29||u0($0,T,A)>.43||Pe(T,A)>.34)continue;const D=ue(T,A);if(D<Je(T,A)-.04||lt(T,A,.18))continue;const C=ue(T+.5,A)-ue(T-.5,A),E=ue(T,A+.5)-ue(T,A-.5),V=oe(C,E);if(V>1.01||V>.65&&u()>.52)continue;const B=.5+.26*Te(T*.416,A*.416)+.31*Te(T*.19,A*.19);if(u()>.33+B||B<.15)continue;const $=(.119+.32*B)*(.41+u()*.65)*(1-S(.13,.4,Pe(T,A))),X=R(.37+Te(T*.14,A*.14)*.34+.25*Te(T*.58,A*.58)+u()*.14);g.push(T,D-.024,A,$),m.push(u()*G,C,E,X),x=Math.min(x,D),k=Math.max(k,D)}if(!g.length)return null;const z=new Jo;z.setAttribute("position",t.pos.clone()),z.setIndex(t.index.clone()),z.setAttribute("blade",t.data.clone()),z.setAttribute("tuft",new vs(new Float32Array(g),4)),z.setAttribute("detail",new vs(new Float32Array(m),4)),z.instanceCount=g.length/4,z.boundingSphere=new Ln(y(b+c0*.5,(x+k)*.5,v+c0*.5),oe(c0*.74,(k-x)*.5)+.72);const M=new Et(z,o);return M.name="Meadow · "+f+","+p,i.add(M),M}const n=new Map;let c=500,l=500,h=-1,d=-1;return f=>{const p=r.quality;if(i.visible=p>0,!p||oe(c-f.x,l-f.z)<2.2&&h===p&&r.density===d)return;c=f.x,l=f.z,h=p,d=r.density;const u=s.value=[0,13,23,30][p],g=Se(f.x/c0),m=Se(f.z/c0),b=Math.ceil(u/c0)+1,v=new Set;for(let x=g-b;x<=g+b;x++)for(let k=m-b;k<=m+b;k++){if(oe(f.x-(x+.5)*c0,f.z-(k+.5)*c0)>u+c0*.76)continue;const M=x*1024+k;v.add(M),n.has(M)||n.set(M,a(x,k));const j=n.get(M);if(!j)continue;const T=j.geometry;T.instanceCount=Math.ceil(T.getAttribute("tuft").count*Math.min(1,(p===1?.47:p===2?.82:1)*d)),j.visible=!0}for(const[x,k]of n)v.has(x)||(k&&(k.visible=!1),n.size>72&&(k&&(i.remove(k),k.geometry.dispose()),n.delete(x)))}}class zf{constructor(e){this.r=e,ld(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new A3(e,t,s.sight);this.floor=gd(e,t);const i=z3(e,t),a=xd(e,t,s,o);Ld(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),rf(e,t,s),pf(e,t,s),tf(e,t,s),this.forest=gf(e,t,s,a);const n=vf(e,t),c=kf(e,t);dd(o,s),fd(o),hd(o,s),o.finish(),e.shelter.attach(t),this.cranes=id(e,t),this.grass=l=>{this.floor(l),this.forest(l),i(),n(l),c(l),o.update()},this.cave=Cd(e,this.under,this.river),e.uniforms.uLampGrid.value=wd(),this.switch("surface")}r;surface=new rs;under=new rs;land=new xh;cave;zone="surface";stream=new rs;river=new rs;clouds=new rs;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const Sa=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,55,-9],[67,57,9],[63,27,19],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,66,-9],[73,64,14],[72,46,29],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,85,9],[79,83,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(r=>new Bt(r.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function U1(r,e,t=0){const s=G*(r-Math.floor(r)-.5),o=s<0?-1:1,i=W(s)/F,a=R(e)*(Sa.length-1),n=Math.min(Sa.length-2,Math.floor(a)),c=a-n,l=g=>{const m=Sa[R(g,0,Sa.length-1)].getPoint(i);return m.x*=o,m},h=l(n),d=l(n+1),f=h.clone().lerp(d,c*c*(3-2*c));f.addScaledVector(d.clone().sub(l(n-1)),.5*c*(1-c)*(1-c)),f.addScaledVector(h.sub(l(n+2)),.5*c*c*(1-c));const p=f.clone().sub(y(0,.074,.025)).normalize(),u=t+(.0024*w(s*14+e*2)+.0015*q(s*28+e*3.36))*(1-.76*e);return f.addScaledVector(p,u),f.y+=.0011*w(s*29+e*4)+.0018*w(s*9-e*1.7)+.0023*q(34*s)*S(.23,0,e),f.x+=.0034*w(e*F*2.7),f}function Sf(r){const e=ne(6354),t=(o,i,a=0)=>{const n=U1(o,i,a),c=S(-.025,-.078,n.z),l=Math.exp(-((n.x-.004)**2/12e-5));n.y+=c*(.0056*S(.4,0,i)-.0031*l+8e-4*q(n.x*72)),n.z+=.0061*c*S(.05,.19,i)+.0019*l*c;const h=S(.047,.072,W(n.x))*S(.143,.064,n.y)*S(-.043,.016,n.y);return n.x*=1.006+.013*w(42*n.y+31*n.z)-.036*h,n.z+=h*S(-.063,-.023,n.z)*S(.048,.008,n.z)*.004,n.z+=.0099*c*S(.111,.143,n.y)*S(.182,.152,n.y),n.y-=.005*S(.138,.21,n.y),n.z+=.0053*S(.12,.185,n.y),n},s=2236192;r.piece("head",o=>{const i=()=>K(s,.59+1.07*e());o.patch("combed",s,96,28,(h,d,f)=>f.copy(t(h,d)),38,1,(h,d)=>.54+.51*w(F*d)+.087*w(h*73));for(let h=0;h<153;h++){const d=h/153,f=.007+e()*.012,p=.0014+.0056*e(),u=.037*(e()-.51),g=e()*G;o.patch("combed",i(),3,16,(m,b,v)=>{const x=d+(m-.5)*f+b*u+w(F*b)*.007*q(d*24+g),k=p*(.28+w(F*m)*.61)*(.32+.71*w(F*b));v.copy(t(x,b,k))},1,1,(m,b)=>.739+.381*w(m*F)-.113*b)}const a=(h,d,f,p=!1,u=1)=>{const g=new Bt(h),m=e()*6.28,b=(e()-.5)*1.26,v=e()*.0013+3e-4;o.patch(p?"fringe":"combed",i().multiplyScalar(u),d>.0026?2:1,12,(x,k,z)=>{z.copy(g.getPoint(k));const M=S(.052,.086,W(z.x))*S(.175,.072,z.y);z.x*=1-.079*M;const j=S(.042,.012,W(z.x))*S(-.077,-.102,z.z);z.y+=j*(.0053+.0012*w(z.x*173)),z.z+=.0039*j,z.z+=S(-.137,-.103,z.z)*S(-.039,-.091,z.z)*S(.127,.161,z.y)*.0052;const T=f+b*k+.16*w(m+k*4.2),A=d*(x-.5)*(.64+w(F*k)*.54)*(1-.972*k**3);z.x+=A*q(T)+v*w(m+9*k),z.z+=A*w(T)+v*q(m+11*k),z.y+=A*.28*w(m+3*k)},1,1,(x,k)=>.89+.24*k)};for(let h=0;h<157;h++){const d=e(),f=(e()-.5)*.068,p=.006+e()*.017,u=Array.from({length:7},(g,m)=>{const b=m/6;return t(d+b*f,.017+b*.93,p*w(F*b)*(.86+.3*q(b*7.1)))});a(u,21e-5+e()*68e-5,d*G,!1,1.08)}{const h=ne(9397);for(let d=0;d<142;d++){const f=h(),p=h(),u=h(),g=(f-.5)*.104,m=S(.033,.052,W(g)),b=.1288-.023*m-.0028*q(g*121)+.0035*w(262*g)-.006*u,v=-.093+(b-.122)*.48+.021*(g/.054)**2,x=(g+.013*w(g*248))*.276,k=[y(g*1.15,.163-.011*m,-.064+.025*m),y(g+x,.152-.011*m,-.089+.021*m),y(g+.67*x,.136-.015*m,v-.001-.008*p),y(g+.29*x,b+.007,v-.005),y(g,b,v+.005)];a(k,16e-5+56e-5*p,.52*(f-.5),!1,1.44)}}for(let h=0;h<129;h++){const d=h%2===0?1:-1,f=d*e()*.117,p=e()-.5,u=.5+f,g=d*.009+p*.017,m=t(u,.079,8e-4);m.y-=.004+e()*.009,m.z-=.0016;const b=m.clone().add(y(-d*.003,-.004,.006)),v=m.clone().lerp(t(u+g,.132,.006),.53);v.x+=.0014*w(f*88+p*.32),v.z-=.003;const x=[b,m,v,t(u+g,.213,.009+.005*e()),t(u+g*.66,.33,.004),t(u,.57,.001)];a(x.reverse(),19e-5+58e-5*e(),.55*d,!1,2.21)}for(const h of[-1,1]){for(let p=0;p<50;p++){const u=e(),g=e()-.5,m=e(),b=e(),v=h*.5,x=[y(h*(.051+g*.026),.157+m*.021,-.046+.044*u),y(h*(.068+m*.009),.138+g*.028,-.072+.052*u),y(h*(.071+u*.008+m*.004),.099+g*.033,-.069+.054*u),y(h*(.071+u*.006+m*.005),.074+g*.028,-.059+.046*u),y(h*(.069+u*.004+.007*g),.037-b*.016,-.052+.038*u),y(h*(.061+u*.012+.009*g),.032-b*.046,-.039+.031*u+.012*g)];a(x,(p<17?.0039:.00116)*(.49+.88*m),v*F,!0,.78)}for(let p=0;p<42;p++){const u=e(),g=e(),m=e()-.5,b=e(),v=h<0?.007:0,x=[y(h*(.012+.029*u),.15+m*.011,-.084+.01*u),y(h*(.036+.019*u),.148+m*.018,-.109+.005*u),y(h*(.062+.013*u),.122+.028*m,-.095+.016*u),y(h*(.063+.018*u),.095+.014*m,-.078+.017*u),y(h*(.058+u*.022+.012*m),.073-.041*g-v,-.077+.016*u+m*.008)];p<12&&(x[1].x*=.76,x[2].x*=.78,x[3].x*=.81,x[4].x*=.82,x[2].z-=.015,x[3].z-=.017,x[4].z-=.021,x[4].y+=.034),a(x,(p<18?64e-5:.00128)*(.3+b),.56*h,!0,1.24)}for(let p=0;p<22;p++){const u=e(),g=e(),m=e()-.5,b=e(),v=p<9,x=v?.019+.024*u:.044+.031*u,k=v?.068+.049*g:.011+.072*g,z=v?-.089+.009*b:-.049+.031*b,M=[y(h*x,.164+g*.019,z+.054),y(h*(x+.017),.164+.014*m,z+.006*m),y(h*(.071+u*.014),.127+b*.027,z-.016*g),y(h*(.075+u*.021),.102+.029*m,z+.012),y(h*(.081+u*.016),.073+.03*m,z+.011),y(h*(.068+u*.021),k,z-.019*m+.008)];v&&(M[1].x*=.75,M[2].x*=.78,M[3].x*=.78,M[4].x*=.82,M[5].x*=.796,M[1].z-=.014,M[2].z-=.015,M[3].z-=.009,M[4].z-=.014,M[3].y+=.016,M[4].y=.091+k*.124),a(M,(p%4?84e-5:.00173)*(.54+g),.6*h,!0,1.17)}const d=ne(447+h*971),f=d()*.007;for(let p=0;p<5;p++){const u=p<2,g=p===0?-.005:p===1?.001:.011,m=.006+.0078*p+f,b=.056+g+(h>0?.002:-.004),v=u?.089-p*.034+d()*.012:.038-.014*(p-2)-.016*d(),x=u?0:.005+.0055*(p-2),k=[y(m*h,.171,-.053),y((m+.011)*h,.159,-.084+.004*p),y((b-.012)*h,.143,-.105+x),y(b*h,.116,-.104+x),y((b+.003)*h,.095,-.098+x),y((b+.012*d())*h,L(.091,v,.49),-.094+1.88*x),y((b-.01+d()*.021)*h,v,-.087+2.4*x)];for(let z=0;z<16;z++){const M=d()-.5,j=(d()-.5)*.003,T=d()-.5,A=k.map((D,C)=>{const E=C/6;return D.clone().add(y(h*M*(.003+.012*w(E*F))+.004*T*E,E*E*.026*T+.001*w(E*7+z),j-.002*M*E+E*E*(z%5===0?-.011*d():.003*M)))});a(A,(z<4?.00179:51e-5)*(.51+.76*d()),.36*h+.27*T,!0,.75+.52*d())}}for(let p=0;p<39;p++){const u=d(),g=d()-.5,m=d(),b=d(),v=-.061+.093*u,x=[y(h*.037,.168,.017),y(h*(.075+.009*m),.151+.018*g,v-.019),y(h*(.088+.008*m),.124+.022*g,v-.016),y(h*(.086+.009*m),.091+.031*g,v-.019),y(h*(.078+.018*m),.091-.064*b,v-.007+.017*g),y(h*(.068+.016*m+.012*g),.078-.113*b,v+.004*b+.024*g)];a(x,(p%9===0?91e-5:43e-5)*(.64+d()*.61),h*.93+.7*g,!0,.97)}for(let p=0;p<60;p++){const u=e(),g=e(),m=(e()-.5)*.022,b=.5+h*(.3+.2*u),v=t(b,.05,.003),x=v.clone();x.y-=.017+.025*g,x.x-=h*.012*e(),x.z+=m;const k=x.clone().add(y(m,-.013*e(),.008*e())),z=[t(b,.58,.003),t(b+.013*h,.35,.011*e()),t(b,.18,.009),v,x,k];a(z,69e-5+e()*.0026,u*h*2,!0,.94)}}const n=ne(67904);for(const h of[-1,1]){const d=(p,u,g)=>{const m=.065+.0091*w(F*u)+.0031*w(p*F+u)-.0039*S(.71,1,u),b=.137-u*(.078+.015*S(.46,.92,p))-.014*w(F*u),v=-.03+u*(.083-.104*p)+.004*p+.007*q(p*6+u*3.2);g.set(m*h,b,v)};o.patch("combed",K(s,.86),18,14,d,4,1,(p,u)=>.61+.249*q(p*13.39+u*6));for(let p=0;p<64;p++){const u=p/63,g=n()-.5,m=n(),b=n(),v=Array.from({length:7},(x,k)=>{const z=k/6,M=y();return d(u,z,M),M.x+=h*(.004+.004*w(z*F)*m+.003*g+.0053*z),M.y+=.019*g*z+.003*b*z*z,M.z+=.007*g-.005*z*m,M});a(v,51e-5+.00156*b,.92*h,!1,.72+.61*m)}for(let p=0;p<33;p++){const u=n(),g=n(),m=-.046+.023*g,b=[y(.053*h,.119,-.069),y(.079*h,.096,m-.016),y((.074+.009*g)*h,.064,m-.009),y((.072+.004*u)*h,.035,m),y((.069+.009*u)*h,.02-.016*u,m+.002*g),y((.065+.009*u)*h,.001-.027*g,m+.0014*u)];a(b,23e-5+47e-5*n(),.78*h,!0,.91+n()*.66)}const f=ne(4999+73*h);for(let p=0;p<42;p++){const u=f(),g=f(),m=f(),b=f(),v=[y(.065*h,.136,.027),y(.082*h,.114,.034-.048*m),y((.082+.005*g)*h,.079,.026-.043*m),y((.074+.004*g)*h,.061-.013*u,.023-.021*m),y((.07+.004*g)*h,.04-.026*u,.026-.018*m+.007*b),y((.064+.006*g)*h,.021-.03*u,.013-.014*m+.012*b)];a(v,p%5===1?51e-5:.0011+.0029*b,-1.16*h,!1,.784+.62*g)}for(let p=0;p<68;p++){const u=.5+h*(.09+.291*f()),g=f(),m=f()-.5,b=.016*f(),v=.006+.166*f(),x=.45+.41*f(),k=Array.from({length:8},(z,M)=>{const j=M/7,T=u+.013*w(j*5+6*g)*j+.056*m*j;return t(T,v+x*j,(.0041+b*(.41+.61*g))*w(F*j))});a(k,29e-5+51e-5*g,h*(.89+m),!1,1.53+.72*g)}for(let p=0;p<31;p++){const u=n(),g=n(),m=n(),b=[y(.058*h,.124,.061),y((.076+.005*u)*h,.101,.046-.039*g),y((.077+.004*m)*h,.076,.037-.021*g),y((.069+.003*m)*h,.044,.032-.012*g),y((.052+.018*m)*h,.012-.019*u,.026+.024*g)];a(b,.0017+.004*u,-.87*h,!1,.893)}for(let p=0;p<39;p++){const u=n(),g=.51+.045*h+.047*h*u,m=n(),b=g+h*.056,v=[t(g,.52),t(g,.38,.006),t(b,.227,.007),t(b+.024*h,.146,.003),t(b+.042*h,.093,.002)],x=v[v.length-1].clone();x.y-=.012+.008*u,x.x+=h*m*.008,x.z-=.009*n(),v.push(x),a(v,18e-5+m*58e-5,.48*h,p%5===1,1.14)}}const c=o.frame(.002,.176,.065,O(.645,.08,-.124));c.ball(0,-.008,0,.043,.033,.048,"hair",s,18);for(let h=0;h<4;h++){const d=c.frame(0,-.008+h*.0057,0,O((h-1.5)*.048,h*.02,-.076+h%2*.147));d.cyl(0,0,0,.049-h*.001,.011,"knotband",K(4539984,.83+e()*.48),33),d.ring(0,.006,0,.049-h*.001,.049-h*.001,.0015,"knotband",K(5328720,.75+e()*.56),34,4)}const l=(h,d,f)=>{const p=L(-F*.5,F*.5,d),u=.035+w(p)*(.033+f)+.0025*w(7*h+5*p)*q(p),g=w(h)*(.043+f)*q(p)-.004*q(p*2),m=q(h)*(.048+f)*q(p)+.011;return y(g,u,m)};c.patch("combed",s,41,14,(h,d,f)=>f.copy(l(G*h+.5*d,d,0)),15,1);for(let h=0;h<64;h++){const d=G*h/64,f=.003+.007*e(),p=.108+.14*e();c.patch("combed",i(),3,11,(u,g,m)=>{m.copy(l(d+p*(u-.5)+.7*g+.19*w(d)*w(3*g),g,f*(.12+.88*w(F*u))))},1,1)}for(let h=0;h<39;h++){const d=h%2?-1:1,f=e()-.5,p=e()-.5,u=e(),g=d*1.71+u*.59,b=new Bt([l(g,.24,0),l(g,.45,.005),l(g+.064*d,.64,.005),y(d*(.036+.012*u),.059+.012*f,.019+.034*p),y(d*(.048+.009*u),.048+.012*f,.013+.039*p),y(d*(.055+.012*u+.009*p),.018+.03*f,.023+.048*p)]).getPoints(9);c.tube(b,b.map((v,x)=>(16e-5+25e-5*u)*(1-.89*(x/9)**2)),"hair",i(),3)}for(let h=0;h<111;h++){const d=G*e(),f=e(),p=h%3===0,u=.76*e(),g=Array.from({length:10},(m,b)=>{const v=b/9;return l(d+u*v,.026+(p?.58:.95)*v,.004+f*(p?.043:.016)*w(F*v*(p?.58:1)))});c.tube(g,g.map((m,b)=>(13e-5+28e-5*f)*(1-.91*(b/9)**4)),"hair",K(s,1.6+e()*.83),3)}}),r.piece("knot",o=>{for(const i of[-1,1]){const a=i>0?.205:.148,n=(c,l,h)=>{h.set((c-.5)*.033+i*(.009+.013*l)+.009*w(4.38*l+i),-.006-l*a+.004*w(5*c)+.004*i,.027+.036*w(l*2.1)+.006*w(c*F*2+l+i)+.0014*w(l*16+c)+.005*w(c*9-l*5))};o.patch("knotband",i>0?4671827:4277324,11,27,n,.089,.29,(c,l)=>.83+.22*w(F*c)-.19*l);for(const c of[.012,.982])o.tube(Array.from({length:21},(l,h)=>{const d=y();return n(c,h/20,d),d}),98e-5,"knotband",4802901,4);for(let c=0;c<14;c++){const l=y();n(e(),1,l),o.rod(l,l.clone().add(y(.002,-.008*e(),.001)),53e-5,13e-5,"knotband",6381155,3)}}o.ball(0,-.007,.034,.023,.018,.016,"knotband",4670283,14)},o=>["knotEnd",S(.035,.152,-o.y)])}const Rs=10717027,Ma=6525834,h1=3485232,Vh=(r,e)=>Math.exp(-(r*r)/(e*e));function Mf(r){const e=r.frame(0,0,0,O(.068,-.036,.043)),t=e.frame(0,-.002,0);for(let a=0;a<5;a++)t.frame(0,-.006+a*.006,0).ring(0,0,0,.043+.002*w(a),.042,.0032,"metal",a%2?Ma:Rs,37,5);const s=ne(82133);for(let a=0;a<9;a++){const n=e.frame(0,.008,0,G*a/9),c=a===0?.095:.053+.032*s(),l=(d,f,p,u=0)=>{const g=(d-.5)*2;return p.set(.023*g*(.771+.29*w(F*f))*(1-f**2)+f*f*.016,c*f,.042+.011*w(F*f)+.007*g*f+.005*(1-g*g)+u),p};n.patch("metal",a%2?4481117:5523517,6,9,(d,f,p)=>l(d,f,p),.037,.087);for(const d of[0,.483,1])n.tube(Array.from({length:10},(f,p)=>l(d,p/9,y(),61e-5)),.00143,"metal",Rs,5);const h=l(.49,.29,y(),.002);n.ball(h.x,h.y,h.z,.0047,.009,.00171,"metal",Ma,8,O(0,0,-.23))}const o=e.frame(.006,.022,.004,O(.127,.057,.136));o.rod(y(-.108,0,0),y(.096,0,0),.001,.0037,"metal",Rs,7);for(const a of[.057,.062,.067,.083])o.rod(y(a,0,0),y(a+.003,0,0),.005,.005,"metal",Rs,8);o.ball(.078,0,0,.009,.006,.006,"metal",Ma,10),o.ball(.098,0,0,.007,.005,.005,"metal",Rs,9);const i=e.frame(0,.019,-.05,O(F/2));i.ring(0,0,0,.022,.022,.0029,"metal",Rs,23,5),i.ball(0,-.001,0,.009,.005,.016,"metal",Ma,13);for(const a of[-1,1])i.tube([y(.006*a,0,.011),y(.026*a,0,.023),y(.035*a,0,.046),y(.032*a,0,.053),y(.024*a,0,.038)],[.0014,.0021,.0029,.0017,48e-5],"metal",Rs,5)}function Gh(r,e){const t=(i,a,n,c=0)=>{const l=(2*i-1)*2.11,h=w(l),d=q(l),f=Vh(l,.297),p=S(.952,1.99,W(l)),u=w(l*2.1-2.6*a+.63*q(5*a))+.72*q(6.91*l+a*4.1),g=(.0028*w(19*a+2.44*l)+.00171*w(33*a+4*l))*S(0,.141,a),m=L(.087,.091,a)+.003*q(24*a+6*l)+.004*w(F*a)+c,b=.039+.011*f-.0155*w(1.85*l)**2+.018*p,v=-.123+.064*h*h+.076*p+.014*w(l*3),x=L(.095,.092,a)+.0064*w(F*a)+.009*f+.0034*u+g+c,k=-.027-.005*f+.041*a**3;return n.set(h*m,L(b,v,a)+.0038*u*w(F*a),k-d*x),n},s=e?77:37,o=e?27:16;r.patch("blackSilk",14077899,s,o,t,.931,.439,(i,a)=>.78+.182*q(a*5.1+i)+.088*w(a*21-i*6));for(const[i,a]of[0,.039,.067,.883,.994].entries()){const n=Array.from({length:s+1},(c,l)=>t(l/s,a,y(),.0011));r.tube(n,i===0?.0018:.00114,i===0?"leather":"binding",i===1?6895666:i===3?4207672:h1,4)}if(e)for(const i of[-1,1]){for(let c=0;c<23;c++){const l=.5+i*c*.0148,h=t(l,.059,y(),.0028),d=t(l+.00931*i,.066,y(),.0028);r.rod(h,d,61e-5,54e-5,"binding",8679517,4)}for(let c=0;c<3;c++){const l=.5+(.183+c*.033)*i,h=Array.from({length:19},(d,f)=>{const p=f/18;return t(l-i*.126*p,.082+p*(.41+c*.08),y(),.0023)});r.tube(h,.00126,"binding",c===0?7881527:5325113,5)}const a=t(.5+.213*i,.174,y(),.0043),n=r.frame(a.x,a.y,a.z,O(0,-.964*i,.41));n.box(0,0,0,.018,.014,.002,"metal",7230017,O(0,0,F*.25)),n.ball(0,0,-.0019,.0047,.0047,.0026,"metal",h1,10)}}function jf(r,e){const t=ne(7581);r.piece("knot",s=>{if(e)for(let o=0;o<37;o++){const i=(o/36-.5)*2,a=t(),n=t(),c=.026*a,l=.028*t()-.014,h=.467+.23*n-.117*W(i),d=p=>{const u=p/15,g=i*(.037+.024*S(0,.53,u))+.012*w(u*7+i*.76)+l*u;return y(g,-h*u+.004*q(7*u),.013+c+.08*S(.02,.432,u)+.019*u+.007*w(8*u+a))},f=Array.from({length:16},(p,u)=>d(u));s.tube(f,f.map((p,u)=>(.0041+.006*a)*(.94+.175*w(F*u/15))*(1-S(.673,1.04,u/15))+19e-5),"hair",K(2433574,.54+.79*t()),5);for(let p=0;p<2;p++){const u=t()>.825,g=f.map((m,b)=>m.clone().add(y((t()-.5)*.0027,.004*p,.0038+.0034*q(b*1.22))));s.tube(g,64e-5,"hair",K(u?8877930:4471608,.44+.37*t()),3)}}for(const o of[-1,1]){const i=(e?.391:.226)+(o>0?.048:0),a=(n,c,l)=>{const h=.021+.019*w(F*c),d=e?.151:.096;l.set(o*(.021+.068*c+.024*w(6*c))+(n-.5)*h,-c*i+.011*q(n*F)+.012*w(4*c),.028+d*S(0,1,c)+.02*c+.007*w(F*n+13*c))};s.patch(e?"mist":"scarlet",e?11917011:12222313,7,23,a,.109,1.11),s.tube(Array.from({length:24},(n,c)=>{const l=y();return a(.941,c/23,l),l}),.0012,"metal",Rs,4)}},s=>["knotEnd",S(.08,.35,-s.y)])}function qf(r){const e=r.role==="guide",t=ne(e?783:4482),s=e?2367522:1907228,o=()=>K(s,.53+.77*t()),i=(a,n,c=0)=>{const l=U1(a,n,c),h=S(0,.28,n)*S(.8,.12,n),d=S(-.016,-.096,l.z),f=Vh(l.x-.002,.008);return l.y+=d*(.006*h+.003-.003*f),l.z-=d*.0032*h,l.y-=(e?.002:.007)*S(.6,.95,n),l.x*=1.043,l};r.piece("head",a=>{a.patch("combed",s,97,29,(c,l,h)=>h.copy(i(c,l)),52,1,(c,l)=>.68+.33*w(F*l));for(let c=0;c<83;c++){const l=c/83,h=.012+.008*t(),d=.021*t(),f=.002+.006*t();a.patch("combed",o(),4,13,(p,u,g)=>{g.copy(i(l+h*(p-.5)+d*u,u,(.0018+f*w(F*p))*(.21+.73*w(F*u))))},1.096,1,(p,u)=>.67+.38*w(F*p))}for(let c=0;c<176;c++){const l=t(),h=.014*(t()-.5),d=.0036+.006*t(),f=t(),p=Array.from({length:10},(u,g)=>i(l+h*g/9,.036+.096*g,d*w(F*(g+.09)/10)));a.tube(p,p.map((u,g)=>23e-5+53e-5*w(F*g/9)),"hair",e&&f>.84?K(10984330,.27+.56*t()):o(),3)}for(const c of[-1,1]){const l=new Bt([y(.039*c,.162,-.086),y(.064*c,.131,-.078),y(.073*c,.093,-.059),y(.074*c,.057,-.046),y(.072*c,.022,-.047),y(.073*c,-.009,-.048),y(.069*c,-.04,-.051)]);for(let h=0;h<62;h++){const d=t(),f=.013*(d-.47),p=.012*(t()-.5),u=e?.72+.439*t():.47+.268*t(),g=Array.from({length:12},(b,v)=>{const x=v*u/11,k=l.getPoint(R(x));return k.y-=.23*Math.max(x-1,0),k.x+=c*(p+.0042*w(x*3.16)),k.z+=f+.006*w(4*x+7*d)+.007*x*(t()-.5),k}),m=53e-5+81e-5*t();a.tube(g,g.map((b,v)=>m*(1-S(.422,1,v/11))+84e-6),"hair",e&&t()>.846?K(8483937,.21+.37*t()):o(),3)}}const n=a.frame(0,e?.176:.178,.074,O(e?.261:.488,-.045,.018));n.ball(0,.039,0,.045,.049,.043,"hair",s,23);for(let c=0;c<39;c++){const l=n.frame(0,0,0,G*c/39),h=.041+.01*t();l.tube([y(.004,.002,h*.78),y(-.001,.032,h),y(-.005,.059,h*.977),y(.005,.078,h*.7),y(.009,.086,.006)],[.0028,.005,.0064,.005,.0021],"hair",o(),4)}if(e)Mf(n);else{for(let l=0;l<7;l++)n.frame(0,-.005+.0043*l,0,O(.076*w(l*3),0,-.083)).ring(0,0,0,.044,.046,.0042,"binding",K(5710622,.59+.73*t()),29,4);const c=n.frame(0,.009,-.045);c.box(0,0,0,.024,.025,.007,"metal",Tf,O(0,0,F*.25)),c.box(0,0,-.004,.014,.016,.005,"metal",h1,O(0,0,F*.25)),Gh(a,!0)}}),jf(r,e)}const Tf=9200465;function Ff(r){return r==="guide"?4:r==="stranger"||r==="bandit"?5:r==="hunter"?6:r==="villager"?7:r==="vendor"?3:r==="elder"?2:r==="smith"?1:0}function Af(r,e){const t=ne(3933),s=r.role==="smith",o=()=>K(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const a=t()-.5,n=a*.084,c=W(a)*2,l=t(),h=-.114+.022*c**1.84,d=-.027-.011*l+c*c*.008,f=(.52+t()*.98)*(s?.0013:.00176),p=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(n,d,h+.011),y(n*.99,d-.006,h),y(n*.94,d-p*.64,h-.003+l*.006),y(n*.82,d-p,h+.009)],[28e-5,f,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let a=0;a<(s?87:44);a++){const n=t(),c=.01+t()*.012,l=.003+.029*n,h=.009-.005*n+t()*.004,d=-.116+.015*n*n;e.tube([y(i*l,h,d+.009),y(i*(l+.002),h-.005,d),y(i*(l+.005),h-c*.68,d-.001),y(i*(l+.006),h-c*(.51+.66*n),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function Pf(r,e){const t=ne(432+r.role.charCodeAt(0)*37),s=r.role==="smith",o=r.role==="elder",i=s,a=o?6510929:s?3354155:r.masked?1644829:2169886,n=r.masked?7610907:o?5002839:s?5521457:5849916,c=()=>K(a,.41+1.33*t()),l=(p,u,g=0)=>{const m=U1(p,u,g);return m.y-=S(.2,.95,u)*(o?.041:s?.015:0),m.z+=S(.2,.95,u)*(o?.023:s?.012:.004),m};e.patch("combed",a,i?61:36,i?19:13,(p,u,g)=>g.copy(l(p,u)),37,1,(p,u)=>.51+.54*w(F*u));const h=i?76:41;for(let p=0;p<h;p++){const u=p/h,g=.014+.021*t(),m=.007*t(),b=.021*(t()-.5);e.patch("combed",c(),2,i?11:7,(v,x,k)=>{k.copy(l(u+b*x+(v-.5)*g,x,.0011+m*(.147+.86*w(F*v))*w(F*x)))},1,1,(v,x)=>.61+.35*w(F*v)+.2*x)}for(let p=0;p<(i?107:50);p++){const u=t(),g=.05*(t()-.5),m=.004+.013*t(),b=Array.from({length:8},(k,z)=>l(u+z*g/7,z*.134+.029,m*w(z*.42))),v=32e-5+58e-5*t(),x=r.old&&t()<(s?.46:.64);e.tube(b,b.map((k,z)=>v*w(.04+z*.437)),"hair",x?K(11446172,.54+t()*.34):c(),3)}for(const p of[-1,1])for(let u=0;u<(i?34:21);u++){const g=t(),m=t()-.5,b=.037-t()*(r.woman?.084:.035),v=-.069+g*.051,x=r.old&&t()<.32;e.tube([y(p*(.048+m*.012),.167,v+.036),y(p*(.066+m*.018),.131,v-.003),y(p*(.071+.012*g),.098+m*.029,v),y(p*(.07+.01*g),.055+m*.019,v+.007),y(p*(.063+.01*g),b,v+.012+m*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",x?K(9406076,.3+.62*t()):c(),3)}const d=e.frame(0,o?.139:s?.166:.181,o?.103:s?.072:.061,O(o?.88:.52,.041,-.068));d.ball(0,-.012,0,.048,.048,.042,"hair",a,15);const f=s?.046:.05;d.ball(0,.044,0,f,.044,f,"hair",a,16);for(let p=0;p<31;p++){const u=d.frame(0,.045,0,p*G/31),g=f*(.93+.13*t());u.tube([y(.006,.046,0),y(.004,.037,.63*g),y(0,.013,g),y(-.004,-.011,g),y(-.006,-.033,g*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let p=0;p<4;p++)d.ring(0,-.013+p*.006,0,.048,.048,.006,"binding",K(n,.6+.25*t()),19,4);if(r.woman||s){const p=o?7562067:11174227;if(d.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",p,7),r.woman&&d.ball(.093,.027,0,.014,.011,.011,"metal",o?6850936:14455403,9),r.role==="vendor"){const u=d.frame(.03,-.016,-.024,O(-.171,.28,-.352));u.tube([y(0,0,0),y(.024,.032,-.016),y(.041,.049,-.021)],.0022,"binding",7364660,5);for(let g=0;g<7;g++){const m=2.391*g,b=.019*Math.sqrt(g/6),v=u.frame(.034+b*q(m),.044+b*w(m),-.024-t()*.012,O(.18+t()*.33,-.48-.09*g,m));v.ball(0,0,-.001,.0031,.0032,.0027,"metal",10708009,6);for(let x=0;x<4;x++)v.frame(0,0,0,O(-.15,.26,x*F/2)).ball(0,.005,0,.0037,.0052,.0021,"linen",K(16768401,.79+t()*.36),6)}for(const g of[-1,1])e.rod(y(g*.083,.035,-.007),y(g*.084,.013,-.006),.0011,.0014,"metal",p,5),e.ball(g*.084,.011,-.006,.0037,.0068,.0037,"metal",9349525,7)}}r.masked&&Gh(e,!1),(s||r.role==="villager")&&Af(r,e),(r.woman||r.masked)&&r.piece("knot",p=>{for(const u of[-1,1])p.patch("linen",n,5,14,(g,m,b)=>{b.set((g-.5)*.034+u*(.011+m*.024)+.012*w(m*5+u),-m*(u>0?.225:.173)-.014*g*g,.008+m*.077+.019*w(F*m)+.014*g+.013*w(g*4))},.04,.22,(g,m)=>.87+.29*w(2.1*g));p.ball(0,.001,.011,.023,.021,.017,"linen",K(n,.83),8)},p=>["knotEnd",S(.064,.18,-p.y)])}function Lf(r){if(Us(r,0),Us(r,1),Us(r,6),(r.hero||r.role==="smith"||r.role==="guide"||r.woman)&&r.piece("head",e=>{for(const t of[-1,1])for(const s of r.hero||r.role==="smith"?[.00369,.01046,.0167,.0223]:[.00369,.01046]){const o=s<.008?.00389:.00324,i=r.hero?-.10303+25*s*s:-.1047+14*s*s+(r.woman?.0056:r.role==="guide"?.0018:0),a=(r.hero?-.0039:-.00498)+.0016*(s/.0223)**2;e.frame(t*s,a,i,O(-.08,-t*s*(r.hero?38:26),-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*o,.00185],[-.00429,o,.00227],[.002,o,.00238],[.006,.83*o,.00165]],"enamel",13547414,11,(n,c,l)=>.54+.32*w(l*.92))}}),r.hero){Sf(r);return}if(r.court){qf(r);return}r.piece("head",e=>Pf(r,e))}const Hh=16053489,d1=5723218,bo=(r,e)=>Math.exp(-(r*r)/(e*e)),ja=.188,Rf=.332,f1=.179,Ai=(r,e,t,s,o)=>r*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,Uh=r=>.151+.038*S(0,1,r),p1=r=>f1+.181*(.5-.5*q(r*F)),Wh=r=>.097*w(F*r)*(.92+.14*r),Oh=r=>(e,t,s)=>{const o=(e-.5)*2*r,i=W(o),a=o*1.571,n=R((t-.5)*2),c=R(t*2),l=.0028*w(24*o-5*t+q(t*4.5))+.0021*w(13*o+t*9),h=.006*q(t*76+5*o+w(8*o+t*5))+.003*q(t*119-5*o),d=(l+h*bo(t-.218,.147)+.0016*Te(e*42,t*33))*S(1,.77,i)*S(1,.87,t);if(t<=.5){const A=.151+.011*bo(c-.48,.27)+.007*bo(c-.78,.138);s.set((A+d)*w(a),L(-.014,f1,c),r*(.118+.009*w(F*c)+d)*q(a));return}const f=Uh(n),p=L(.151*w(a),o*f,S(0,.8,n)),u=S(.67,1,i),g=.189*i,m=r>0?.398:.278,b=R(g/.087),v=.404-.046*S(.034,.203,g),x=L(m,v,r>0?S(.035,.088,g):b),k=r>0?.068*(1-S(.019,.091,g)):.139*(1-b**1.99),z=L(L(f1,x,n),p1(n),u),M=Ai(.118*q(a),.143-.043*i,.121-.016*i,k,n),j=L(M,Wh(n),i**3.15),T=.0052*q(34*i+n*11)*bo(n-.729,.272)*S(.28,.68,i)*S(1,.86,i);s.set(p+d*o,z,r*(j+d+T))};function W1(r,e){const t=!e||e.fine;r.piece("body",s=>{for(const o of[-1,1]){const i=e?.shell||(o>0?"shirtBack":"shirt"),a=Oh(o);s.patch(i,e?.body??(r.hero?Hh:15851464),t?60:24,t?42:14,a,1,1,(l,h)=>{const d=bo(h-.47,.14)*(1-S(.01,.21,Math.min(l,1-l)));return(.73+.31*S(.111,.35,h))*(1-.38*d)*(.96+.057*w(l*22+3*h))});const n=(l,h)=>(a(.5+.5*l,1,h),h.y+=9e-4,h),c=Array.from({length:23},(l,h)=>n(.391+h*.605/22,y()));if(s.tube(c,.00214,"binding",e?.seam??4473415,5),!!t)for(let l=0;l<16;l++){const h=n(.412+.034*l,y()),d=n(.43+.034*l,y());h.y+=.0021,d.y+=.0021,s.rod(h,d,48e-5,6e-4,"binding",7695973,4)}}},s=>{if(s.y<.107)return["hip",.73*S(.107,0,s.y)];const o=S(.081,.149,W(s.x))*S(.106,.177,s.y);return[s.x<0?"capL":"capR",o]})}function Tc(r,e,t){const s=!t||t.fine,o=e>0?0:.006,i=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(i.length=8);const a=u=>{const g=i.map((m,b)=>y(m[u]*e,m[u+1],m[u+2]-o*S(4,7,b)));return new Bt(g,!1,"catmullrom",.47)},n=a(0),c=a(3),l=(u,g,m,b=0)=>{const v=n.getPoint(g),x=c.getPoint(g),k=n.getTangent(g),z=y().crossVectors(x.clone().sub(v),k).normalize().multiplyScalar(e);m.copy(v).lerp(x,u);const M=.0029*w(u*F)+7e-4*q(g*44+u)+b;return m.addScaledVector(z,M),m},h=s?6:3,d=i.length*h,f=(u,g,m=0)=>l(u,g/d,y(),m);r.patch("binding",t?.lining??9863531,s?6:3,d,(u,g,m)=>{l(u*.355-.015,g*6.6/(i.length-1),m)},.041,.33,(u,g)=>.51+.25*w(u*F)),r.patch("binding",t?.lining??7693135,s?6:3,d,(u,g,m)=>{l(-.228*u,g*5.75/(i.length-1),m),m.y-=.024*u},.046,.35,()=>.57),r.patch(t?.shell||"shirtBack",t?.body??12960186,s?11:4,d,(u,g,m)=>{l(.03+u*(1.01+.3*S(0,.4,g)),g,m,-.007),m.y-=.004},.31,.746,()=>.72),r.patch(t?.trim||"sleeve",t?.edge??16777215,s?10:5,d,(u,g,m)=>{const b=.23-.21*S(5.2,6.16,g*(i.length-1));l(L(b,1,u),g,m,.0014)},t?.181:.263,t?1.543:.711,(u,g)=>1.02+.09*w(4.3*u)+.052*w(19*g));for(const[u,g]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const m=Array.from({length:d+1},(b,v)=>f(u>.5?u:u-.19*S(5.2,6.16,v/h),v,.0024));r.tube(m,g,t&&u<.99?"metal":"binding",t?.seam??(u<.24?8089697:d1),4)}if(!s)return;const p=Math.ceil(n.getLength()/.0076);for(let u=0;u<p;u++){const g=f(.874,d*(u+.07)/p,.0028),m=f(.873,d*(u+.69)/p,.0028);r.rod(g,m,49e-5,46e-5,"binding",8813421,3)}}function O1(r,e){Tc(r,1,e),Tc(r,-1,e)}function N1(r,e,t){const s=!t||t.fine,o=dt(e),i=ne(o>0?782:971),a=ja*o;r.piece("sleeve"+e,n=>{const c=(h,d,f)=>{const p=G*h+F*o*.5,u=w(p)*o,g=q(p),m=g<0?-1:1,b=.5+Math.asin(R(u,-1,1))/F,v=S(-.77,.87,u),x=S(.977,.406,d),k=.008*w(3*p+d*2.1)+.005*w(5*p-2*d)+.0041*q(2*p-7*d),M=(.0059*w(5*p-1.9*d+.56*q(11*d))+.0032*w(9*p-d*3.3)+.0018*q(p*14+d*4)+.0028*q(21*d+4*p)*bo(d-.29,.21)+.0022*q(36*d-3*p)*bo(d-.54,.29))*x,j=Ai(ja+.084*u,ja+.073*u,.164+.071*u+.024*v,Uh(b),d),T=r.hero||t?Ai(.011+.021*v+.006*g,.093+.037*v,.136+.197*v,p1(b),d):Ai(.111+.018*v+.006*g,.163+.018*v,.17+.197*v,p1(b),d),A=Ai(.092*g,.085*g,.101*g,m*Wh(b),d);f.set(o*(j+M*u)-a,T-Rf+k*x,A+M*g)};n.patch(t?.shell||"sleeve",t?.body??(r.hero?Hh:15326143),s?84:26,s?33:13,c,1,1,(h,d)=>{const f=G*h+F*o*.5;return(1-.28*S(.09,-1,w(f)*o)*S(.086,.655,d))*(.93+.071*w(d*7+h*9))});const l=(h,d)=>{const f=y();return c(h,d,f),f};t&&n.patch(t.trim,t.edge,s?72:24,5,(h,d,f)=>{c(h,.004+.086*d,f),f.x*=s?1.044:1.075,f.z*=s?1.052:1.074},1.5,.124);for(const h of t?[.004,.093,.973]:[.007,.051,.067,.95,.987])n.tube(Array.from({length:s?85:29},(d,f)=>l(f/(s?84:28),h)),h<.01?.00222:.00106,"binding",t?.seam??(h<.01?4670794:d1),4);if(n.patch(t?.shell||"sleeve",t?.lining??7367009,s?48:24,6,(h,d,f)=>{c(h,0,f),f.x*=1-.46*d,f.z*=1-.35*d,f.y+=.028*d},.93,.15,()=>.65,!0),!t)for(let h=0;h<46;h++){const d=i(),f=l(d,0);n.rod(f,f.clone().add(y(.003,-.008*i(),.001)),69e-5,9e-5,"binding",K(d1,.72+i()),3)}},n=>{const c=n.x*o+ja,l=S(.276,.191,c)*(r.hero||t?S(-.177,-.153,n.y):S(-.17,-.144,n.y));return l>0?["cap"+e,l]:null})}const Ds=12552782,Cf=9927008,Df=12425335,kn=6176043;function Ef(r,e){const t=new Bt([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(o,i,a)=>{a.copy(t.getPoint(i));const n=t.getTangent(i),c=(o-.5)*.031,l=Math.atan2(n.x,Math.hypot(n.y,n.z));return a.x=e*(a.x+c*q(l)),a.y+=c*w(l),a.z+=e*.0024+.0014*w(F*o),a};r.patch("hide",Df,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])r.tube(Array.from({length:34},(i,a)=>s(o,a/33,y())),.00198,"binding",kn,5);for(const o of[0,1])r.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",Ds,7);r.frame(.099*e,.31,-.13,O(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",Ds,14,4)}function Bf(r){const e=ne(8168);r.piece("hip",t=>{const s=t.frame(0,.147,0);for(const n of[-1,1])Ef(s,n);const o=(n,c,l)=>{const h=2*n-1,d=.101+.097*S(0,.333,c)+.027*c,f=.091-.041*S(.127,.53,c),p=(.01*w(13*h+c*4.6)+.006*q(24*h-c*4))*(.26+.64*c),u=S(.316,.964,c);return l.set(h*d,.268-.717*c+.008*q(4*n+.6)*c+.028*S(.93,1,c)*h*h,-.188+.013*c-.092*u+h*h*f*S(0,.276,c)+p+.004*w(45*c+4*n)),l};s.patch("hide",K(13674117,1.38),42,48,o,1,1,(n,c)=>.95-.43*c+.097*w(6*n+5*c)-.26*S(.828,.97,c));for(const n of[0,1,2,3]){const c=d=>n<2?o(n,d,y()):o(d,n-2,y());s.tube(Array.from({length:41},(d,f)=>c(f/40)),.0046,"binding",5716778,6);const l=n<2?74:40,h=d=>{const f=n<2?o(n===0?.027:.973,d,y()):o(d,n===2?.017:.98,y());return f.z-=.0015,f};for(let d=0;d<l;d++)s.rod(h((d+.04)/l),h((d+.749)/l),96e-5,71e-5,"binding",K(Cf,.72+.51*e()),3)}for(const n of[-1,1])s.ball(n*.081,.251,-.19,.006,.006,.0026,"metal",Ds,8);for(const n of[-1,1])s.ball(n*.169,.085,-.128,.006,.006,.0038,"metal",Ds,8);s.patch("hide",13216394,52,7,(n,c,l)=>{const h=n*G;l.set(.208*w(h),-.041+.061*c-.015*q(2*h),.175*q(h)-.024)},2,.37,(n,c)=>.54+.26*w(c*F));for(const n of[-.055,.007])s.ring(0,n,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,O(.056,-.38,-.124));for(const n of[-1,1])i.box(.041*n,0,0,.006,.078,.008,"metal",Ds),i.box(0,.036*n,0,.081,.005,.008,"metal",Ds);i.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",Ds,5);for(let n=0;n<3;n++)s.ball(.017-n*.021,-.022,-.202+.002*n,.0026,.0026,.002,"metal",2434088,6);const a=s.frame(-.198,-.055,-.011,O(-.071,.366,.173));a.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",kn,17),a.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let n=0;n<2;n++){const c=n===0?.042:-.014;a.rod(y(0,-.039,c),y(-.026,.114-.049*n,c),.012,.015,"metal",n===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*S(.084,-.29,t.y)*S(0,.17,W(t.x))]:["body",S(.084,.279,t.y)]),r.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const a=(s-.5)*G,n=.008*q(a*9-3.17*o)+.004*q(19*a+5*o);i.set((.189+.041*o+n)*w(a),.151-o*.29+.012*q(5*a)*o,(.135+.044*o+n)*q(a)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",S(.087,-.18,t.y)])}function Vf(r){W1(r),r.piece("body",O1),Bf(r);for(const e of It){const t=dt(e);N1(r,e),r.piece("upper"+e,s=>{const o=(i,a,n)=>{const c=i*G,l=.075+.006*w(F*a)+.0023*w(6*c+8*a);return n.set(l*w(c),-.224+a*.067+.008*q(c),l*1.044*q(c)),n};s.patch("sleeve",13944753,36,7,o,1,.35,(i,a)=>.83-.12*w(9*a));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(a,n)=>o(n/36,i,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,a,n)=>.894+.08*q(4*a)-.17*S(2,5,n))},s=>["fore"+e,.44*S(-.224,-.323,s.y)]);for(const s of[2,4])Us(r,s+(e==="R"?0:1));r.piece("fore"+e,s=>{const o=(i,a,n)=>{const c=G*i,l=.039+.028*a+.0028*q(39*a-1.78*w(c))+.004*w(a*F);return n.set(l*w(c),-.279+.193*a+.012*q(2*c+a),l*1.052*q(c)),n};s.patch("hide",13412487,32,31,o,1,.99,(i,a)=>.67+.17*q(4*i+a)+.06*w(a*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(a,n)=>o(n/28,i,y())),i<.8?.0044:.0033,"leather",kn,6);for(let i=0;i<2;i++){const a=Array.from({length:31},(n,c)=>o(c/30,.16+i*.52+(i>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(a,.006,"binding",K(kn,.89+i*.36),6)}for(let i=0;i<4;i++){const a=.19+.19*i,n=o(.5-.25*t,a,y());s.ball(n.x*1.053,n.y,n.z,.0033,.0047,.0043,"metal",Ds,7)}})}}const Js=(r,e,t,s,o,i,a,n,c,l=!1)=>({shell:r,trim:e,body:t,edge:s,seam:o,lining:i,sash:a,hide:n,length:c,fine:l}),Nh={guide:Js("ivory","mist",15334143,11917286,11636051,13034459,3890272,5260602,.978,!0),stranger:Js("blackSilk","scarlet",15853284,13019539,9990746,3551282,6561833,3614249,.809,!0),bandit:Js("blackSilk","scarlet",14276566,12754831,7951939,3681062,7350052,4600113,.622),vendor:Js("ivory","scarlet",15243377,16238224,11370837,15125908,6895657,6636084,.947),elder:Js("ivory","mist",7307139,10271402,8482906,12762016,4344134,5259576,.895),hunter:Js("ivory","mist",7500870,13151625,8876098,12097906,4407340,6503721,.613),villager:Js("ivory","ivory",5533815,9941679,7825497,14006681,5260341,6833971,.551)},gs=(r,e)=>Math.exp(-(r*r)/(e*e)),oi=6791058,ii=4143424,ko=9398856,Fc=10717027;function tt(r,e,t,s,o,i,a,n,c,l="binding"){const h=Array.from({length:a+1},(d,f)=>{const p=y();return e(L(t,o,f/a),L(s,i,f/a),p),p});r.tube(h,n,l,c,4)}function Qh(r,e,t,s,o=11){const i=r.frame(e.x,e.y,e.z),a=ne(141);i.cyl(0,-.009,0,.008,.015,"metal",ko,10);for(const n of[-.005,-.012])i.ring(0,n,0,.0083,.0083,.0016,"binding",8737836,9,4);for(let n=0;n<o;n++){const c=n/o*G,l=.007*w(c),h=.007*q(c),d=t*(.91+.14*a());i.tube([y(l*.76,-.013,h*.76),y(l,-.028,h),y(l*1.4,-.57*d,h*1.5+.008),y(l*1.69+a()*.003,-d,h*1.74+.009)],[.0019,.0027,.0026,28e-5],"binding",K(s,.56+.87*a()),3)}}function ai(r,e,t,s,o,i,a){const n=r.frame(e,t,s,O(F/2));n.ring(0,0,0,o,o,.0026,"metal",i,22,4),n.ring(0,-7e-4,0,o*.82,o*.82,o*.116,"metal",a?oi:ii,28,6),n.ball(0,.001,0,o*.27,.004,o*.27,"metal",a?oi:6300196,12);for(let c=0;c<4;c++){const l=n.frame(0,0,0,c*F*.5),h=[y(.03*o,0,.21*o),y(.34*o,0,.27*o),y(.49*o,0,.51*o),y(.33*o,0,.68*o),y(.22*o,0,.51*o)];l.tube(h,.0016,"metal",i,4)}}function Gf(r,e){const t=r.masked,s=e.fine,o=r.role==="guide",i=s?64:28;r.piece("hip",a=>{const n=(d,f,p)=>{const u=G*d,m=w(f*27+u+1.2*q(3*u+5*f))*.0027+w(f*13+2*u)*.0024+.011*w(F*f);p.set((.165+m)*w(u),.119+.116*f+.009*w(u+.5),(.137+m)*q(u))};a.patch("linen",e.sash,i,s?24:13,n,1.03,.19,(d,f)=>.78+.16*q(7*f));for(const d of[-1,1]){const f=(p,u,g)=>{const m=G*p,b=.006*w(F*u)+d*.002,v=(u-.5)*.037+.184;g.set((.177+b)*w(m),v+d*.024*w(2*m-.713)+.003*q(5*m),(.147+b)*q(m))};a.patch(e.trim,t?13534822:e.edge,i,6,f,3.34,.138,(p,u)=>.89+.12*w(u*F)),tt(a,f,0,.056,1,.056,i,.00171,e.seam),tt(a,f,0,.971,1,.971,i,.0015,e.seam)}const c=(d,f,p)=>{const u=G*d,g=.003*q((f-.5)*F);p.set((.183+g)*w(u),.141+.052*f+.0051*q(2*u),(.155+g)*q(u))};a.patch("hide",K(e.hide,3.54),i,6,c,2.46,.223);for(const d of[.03,.941])tt(a,c,0,d,1,d,i,.0022,e.hide);const l=o?11374693:t?ko:7758148;if(s||t)for(let d=0;d<10;d++){if(d===5)continue;const f=G*d/10,p=.167+.0051*q(2*f),u=a.frame(.184*w(f),p,.157*q(f),f);u.box(0,0,0,.026,.055,.008,"metal",l),u.box(0,0,.004,.021,.047,.005,"metal",o?3692887:ii);for(const g of[-.016,.016])u.ball(0,g,.008,.0038,.0038,.0026,"metal",l,6)}const h=a.frame(.013,.177,-.161,O(0,-.081,-.05));h.box(0,0,0,.122,.057,.017,"metal",l),h.box(0,0,-.011,.114,.052,.011,"metal",o?3299674:ii);for(const d of[-1,1])h.box(.044*d,0,-.019,.021,.019,.003,"metal",l,O(0,0,F/4)),h.ball(.044*d,0,-.019-.003,.008,.007,.003,"metal",o?oi:4927013,8);if(s&&ai(h,0,0,-.021,.031,e.seam,o),r.role==="hunter"||r.role==="villager"){const d=a.frame(.151,.161,.048,O(-.13,.613,-.14));d.tube([y(0,0,0),y(.044,-.062,-.019),y(.064,-.122,-.022)],.012,"leather",e.hide,6);const f=d.frame(.065,-.18,-.02);f.loft([[-.083,.018,.028],[-.066,.056,.067],[-.031,.058,.072],[.014,.051,.064],[.032,.044,.057],[.043,.028,.041],[.059,.005,.011]],"leather",7294262,21,(p,u,g)=>(p.x+=.004*q(u*5),g===4?.6:1)),f.ring(0,.04,0,.047,.059,.007,"binding",10122833,13,4)}}),r.piece("strap",a=>{const n=a.frame(-.032,.023,-.247,O(.12,.05,-.123));for(const c of[-1,1]){const l=(h,d,f)=>{const p=(h-.5)*.043;f.set(c*(.023+.013*d+w(6*d+c)*.012)+p,.004-d*(c===1?.233:.321),-.015-.048*d+.018*w(d*4+c)+.007*q(9*h+d))};n.patch(e.trim,e.edge,7,13,l,.15,1.1);for(const h of[.04,.96])tt(n,l,h,0,h,1,12,.00132,e.seam)}if(s){const c=n.frame(.082,-.016,.015,O(.19,-.021,-.46));c.tube([y(0,0,0),y(.008,-.027,-.013),y(.016,-.089,-.025),y(.016,-.138,-.035)],.0034,"binding",e.sash,6);const l=c.frame(.016,-.162,-.036);ai(l,0,0,0,.038,e.seam,o),Qh(l,y(0,-.036,0),.114,o?3965302:9384488)}},a=>["hip",S(-.11,-.009,a.y)])}function Hf(r,e){const t=e.fine,s=r.role==="guide",o=t?38:19,i=t?42:19,a=e.length>.75;r.piece("hip",n=>{const c=(l,h,d)=>{const f=G*l,p=.161+(a?.096:.061)*h-.006*w(F*h)+h*.006*w(12*f+2*h);d.set(p*w(f),.184-(a?e.length-.091:.423)*h,(.125+(a?.067:.036)*h)*q(f))};n.patch(e.shell,K(e.body,.61),o,15,c,2.3,.88)},n=>[n.x<0?"thighL":"thighR",(a?.63:.77)*S(.12,-.221,n.y)*S(.015,.115,W(n.x))]);for(const n of It){const c=dt(n);r.piece("robe"+n,l=>{const h=(p,u,g,m=0)=>{const b=u*((a?.112:.087)+.029*w(F*u)),v=S(.14,.937,u),x=L(-.128+.232*v,F+(n==="L"?.287:.042)-v*.397,p),k=.011*w(15*x-2*u+.91*w(4*x))+.0034*w(27*x-4*u)+.003*q(7*x+.75*u),z=.172+b+.014*w(F*u)+m+(.24+.76*S(0,.78,u))*k,M=.122*(1-w(F*p))+.024*q(7*p+c)+.019*w(21*p),j=c*z*w(x),T=.076-u*(e.length-.02)+u**3*M+.009*w(7*p+4*u),A=(z-.027-.024*v)*q(x)+.031*v;g.set(j-c*.122,T,A)};l.patch(e.shell,e.body,o,i,h,1.48,2.24,(p,u)=>(.95-.19*u+.061*w(47*p-3*u))*(.68+.32*S(0,.138,u)));const d=(p,u,g)=>h(p,.946+.054*u,g,.0067);l.patch(e.trim,e.edge,o,4,d,2.27,.173);for(const p of[.056,.969])tt(l,d,0,p,1,p,o,.00167,e.seam);const f=(p,u,g)=>h(.934+.066*p,u,g,.0079);if(l.patch(e.trim,e.edge,5,i,f,.193,t?3.67:1.4,(p,u)=>1-.23*u),tt(l,f,.024,0,.024,1,i,.00139,e.seam),t)for(const p of[.84,.872,.931])tt(l,(g,m,b)=>h(g,p,b,.0012),0,0,1,0,o,94e-5,e.seam)},l=>l.y>-.143?["hip",S(-.143,.061,l.y)]:l.y<-.303?["robeEnd"+n,S(-.303,-.686,l.y)]:null)}r.piece("back",n=>{const c=(d,f,p)=>{const u=(d-.5)*2,g=(s?.185:.126)+f*.062,m=e.length-.015-.088*u*u+.018*q(17*d);p.set(u*g,-f*m+.013*w(8*d),.038+.156*f-.091*u*u+.036*w(F*f)+.017*f*w(32*d+f))},l=t?37:16;n.patch(e.shell,K(e.body,.95),l,i,c,.93,a?1.97:1.21,(d,f)=>.97-.27*f+.058*w(28*d));for(const d of[.026,.976])tt(n,c,d,0,d,1,i,.0022,e.seam);const h=(d,f,p)=>{c(d,.939+.061*f,p),p.z+=.003};if(n.patch(e.trim,e.edge,l,3,h,1.86,.246),t)for(const d of[.031,.042,.964,.976])tt(n,c,d,0,d,1,i,.00135,e.seam,"metal")},n=>["backEnd",S(-.21,-.493,n.y)])}function Uf(r,e,t){const s=dt(e),o=t.fine,i=r.role==="guide",a=r.court,n=o?44:21;N1(r,e,t),r.piece("fore"+e,c=>{const l=u=>.044+.037*(1-u)+.017*w(F*u),h=(u,g,m)=>{const b=u*G,v=(i?.026:r.woman?.02:.004)*w(F*g)*S(.18,.495,g),x=l(g)*(.793+.207*S(.14,.51,g))+(.0051*w(5*b+2*g)+.0037*q(9*b+11*g)+.0044*q(23*g+3*b));m.set(x*w(b)+v*s*.38,.071-.337*g+.006*q(3*b+5*g),x*1.072*q(b)+v)},d=r.masked?.468:r.woman||i?1:.687,f=(u,g,m)=>h(u,g*d,m);c.patch(t.shell,t.body,n,o?27:14,f,.989,.683,(u,g)=>.77+.13*w(14*g+7*u)+.073*w(19*g+9*u));const p=(u,g,m)=>{f(u,.847+.153*g,m),m.x*=1.047,m.z*=1.05};c.patch(t.trim,t.edge,n,5,p,1.41,.197);for(const u of[.048,.93])tt(c,p,0,u,1,u,n,.00161,t.seam);if(c.patch("linen",t.lining,n,3,(u,g,m)=>{p(u,.998,m),m.x*=1-.637*g,m.z*=1-.633*g,m.y+=.027*g},.44,.09,()=>.39),d<1){const u=r.masked?.059:.073,g=(m,b,v)=>{const x=m*G,k=.04+.019*b+.0023*w(31*b+5*x);v.set(k*w(x),-.272+(.276-u)*b,k*1.111*q(x))};c.patch("hide",K(t.hide,3.9),n,15,g,1,.69);for(const m of[.04,.184,.751,.963])tt(c,g,0,m,1,m,n,.0031,t.hide);for(let m=0;m<4;m++){const b=-.257+m*.044,v=.043+m*.005,x=c.frame(0,b,0,O(.105*q(3*m),1.1*m,.138*s*w(m*3)));x.loft([[-.016,v,v*1.096],[-.012,v+.006,v*1.096+.007],[.011,v+.008,v*1.09+.008],[.014,v,v*1.09]],"leather",K(t.hide,1.24),n),m%3===0&&x.ring(0,-.011,0,v+.004,v*1.091+.007,.00183,"metal",t.seam,n,4)}if(r.masked){const m=(b,v,x)=>{const k=(b-.5)*2.09+F*.5*s,z=.053+.021*v+.006*gs(b-.5,.089);x.set(w(k)*z,-.241+.112*v+.048*v*gs(b-.5,.271),q(k)*z*1.113)};c.patch("metal",ii,15,7,m);for(const b of[.03,.947])tt(c,m,0,b,1,b,16,.0029,ko,"metal");for(const b of[.067,.433,.57,.94])tt(c,m,b,.01,b,.983,7,.00178,6444105,"metal")}}},c=>c.y>-.058?["upper"+e,S(-.061,.062,c.y)]:null),Us(r,e==="R"?2:3),a&&r.masked&&Us(r,e==="R"?4:5)}function Wf(r){const e=Nh[r.role];W1(r,e),r.piece("body",t=>{if(O1(t,e),r.masked){Qf(r,t,e);return}if(r.role!=="guide")for(const s of[-1,1]){const o=y(.065*s,.273,-.107),i=new Bt([o,y(.104*s,.227,-.116),y(.14*s,.171,-.082),y(.158*s,.157,-.031)]);t.tube(i.getPoints(14),.0018,"binding",e.seam,4)}}),Gf(r,e),Hf(r,e),r.role==="guide"&&If(r,e),(r.role==="elder"||r.role==="hunter")&&Yf(r,e),r.role==="villager"&&$f(r,e);for(const t of It)Uf(r,t,e),r.masked&&Nf(r,t,e)}function Of(r,e){const t=Nh[r.role],s=dt(e),o=t.fine?37:17,i=r.role==="guide",a=r.masked,n=t.seam,c=a||i,l=a?2696749:i?8028798:r.woman?4208178:4603188,h=a?2366753:i?4209460:5062194;r.piece("thigh"+e,d=>{const f=(p,u,g)=>{const m=G*p,b=gs(u-.18,.155),v=.066+.029*u+.008*w(F*u)+(.004+.002*b)*w(m*11+.41*w(11*u))+b*(.0064*q(51*u-4*m)+.004*w(m*3+u*76));g.set(w(m)*v,-.486+.557*u,q(m)*v*1.093-.02*b)};d.patch("linen",l,o,t.fine?28:17,f,.74,.82,(p,u)=>.86-.17*u+.135*w(23*p+4*u))},d=>d.y>-.074?["hip",S(-.072,.061,d.y)]:d.y<-.361?["shin"+e,.886*S(-.36,-.473,d.y)]:null),r.piece("shin"+e,d=>{d.loft([[-.346,.039,.049],[-.227,.051,.056],[-.156,.056,.06],[-.099,.064,.069],[-.083,.075,.081],[-.041,.071,.077],[.004,.073,.077],[.063,.066,.074]],"linen",l,o,(p,u,g)=>{const m=.0043*w(8*u+g)+.0021*w(15*u-g*.416);return p.x+=w(u)*m,p.z+=q(u)*m,.86+.1*w(F*g)});const f=(p,u,g)=>{const m=G*p,b=.053+.018*u+.0057*w(F*u)-.007*gs(u-.19,.143),v=.0021*w(42*u+4*m)+.0039*w(32*u-m*3)*gs(u-.256,.154);g.set((b+v)*w(m),-.442+.348*u+.027*u*u*q(m+F),.021*(1-u)+(b+v)*1.117*q(m))};d.patch("hide",K(h,4.47),o,26,f,.994,1,(p,u)=>.71+.27*u+.056*q(35*p));for(const[p,u]of[.161,.715,.924].entries()){const g=(m,b,v)=>{f(m,u+.072*b,v);const x=m*G;v.x+=.0048*w(x),v.z+=.0055*q(x)};d.patch("leather",K(t.hide,1.21),o,5,g,.6,.042);for(const m of[.02,.983])tt(d,g,0,m,1,m,o,.00153,c&&p===2?n:h,c?"metal":"binding");if(c||p===0){const m=y();g(.5+.167*s,.5,m);const b=d.frame(m.x,m.y,m.z,.97*s);b.box(0,0,-.002,.023,.018,.006,"metal",n,O(0,0,F/4)),b.ball(0,0,-.005,.006,.006,.003,"metal",i?oi:ii,6)}}if(c)for(const p of[-1,1]){const u=(m,b,v)=>{f(m,b,v),v.z-=.002,v.x+=.0026*p},g=.5-p*.108;tt(d,u,g,.029,g,.99,24,.00154,n)}},d=>d.y>-.067?["thigh"+e,.93*S(-.067,.065,d.y)]:null)}function Nf(r,e,t){const s=dt(e),o=r.court;r.piece("upper"+e,i=>{const a=o?4:2,n=o?32:16,c=e==="R"?.91:1.052;for(let l=a-1;l>=0;l--){const h=.043-l*.039,d=(p,u,g,m=0)=>{const b=(p-.5)*3.747,v=q(b*1.68),x=S(1.312,1.895,W(b)),z=.009+.006*gs(b,.135)+m+.004*q(b*6.3)+.009*u-.00272*l,M=(l===0&&o?.018:.004)*(1-u)**2,j=(.094+z-M)*q(b)*c+.009;return g.set(j*s,h-.063*u+.014*v-.027*x-.015*gs(p-.5,.151)*u**3,(.117+z-M*.27)*w(b)),g},f=o?4275780:4404534;i.patch("metal",K(f,1.13-l*.117),n,9,d,.348,.068,(p,u)=>.723+.241*w(u*F)+.1*q(p*F*4)+.097*w(p*51));for(const[p,u]of[[.014,.0026],[.899,.00102],[.98,.0028]]){const g=Array.from({length:n+1},(m,b)=>d(b/n,p,y(),91e-5));i.tube(g,u,"metal",p>.914?t.seam:p<.1?3156266:8414026,4)}for(const p of[.106,.308,.5,.692,.894]){const u=d(p,.64,y(),.0032);i.ball(u.x,u.y,u.z,.0036,.0034,.0035,"metal",ko,6)}if(o)for(const p of[.286,.699]){const u=Array.from({length:9},(g,m)=>d(p-.008*q(m*1.47),m/8,y(),.005));i.tube(u,.0038,"binding",5251099,5)}}{const l=(f,p,u)=>{const g=(f-.5)*3.93,m=(o?.13:.119)*q(g)*p+.003,b=.105-.062*p*p-.033*p*W(w(g));u.set(m*s,b,.147*p*w(g))},h=o?36:18;i.patch("metal",4143416,h,o?11:6,l,.352,.086,(f,p)=>.72+.37*p);for(const f of[.913,.989])tt(i,l,0,f,1,f,h,.00254,t.seam,"metal");for(let f=0;f<7;f+=o?1:2){const p=(f+1)/8;tt(i,l,p,.09,p,.917,11,.00161,f%2?t.seam:6049351,"metal")}if(!o)return;const d=i.frame(s*.138,.028,0,O(0,-s*1.571,-.12*s));ai(d,0,0,0,.0316,t.seam,!1)}},i=>["cap"+e,.51*S(-.113,.042,i.y)])}function Qf(r,e,t){const s=t.fine,o=(i,a,n,c=0)=>{const l=(i-.5)*2.274;return n.set((.175+c)*w(l),.092+a*.185-.014*q(l*3),-(.158+c-.011*a)*q(l)-.012*gs(l,.234)),n};e.patch("leather",3746598,25,8,o,.37,.17);for(let i=0;i<(s?5:4);i++){const a=s?12:8;for(let n=0;n<a;n++){const c=(h,d,f)=>{const p=(n+h*.941+.018)/a,u=1-.168*gs(d,.16),g=(n+.49+u*(h-.5)*.964)/a,m=.027*q(2*F*p)+.03*(n%2),b=(i+d*(1.19+.039*q(n)))/(s?5.1:4.1)+m;return o(g,b,f,.002+.0071*(1-d)+.0034*w(F*h)+.002*i)};e.patch("metal",K(ii,.78+.157*q(n*9.107+i*3)),5,4,c,.031,.042,(h,d)=>.64+.228*w(F*h)+.216*q(d*2.73)),tt(e,c,0,.053,1,.053,5,.00117,7494213,"metal");const l=c(.512,.381,y());e.ball(l.x,l.y,l.z,.0026,.0026,.0023,"metal",ko,5)}}for(const i of[-1,1]){const a=new Bt([y(.135*i,.137,-.101),y(.147*i,.27,-.095),y(.145*i,.341,-.062),y(.149*i,.376,-.007),y(.137*i,.364,.055),y(.148*i,.291,.094),y(.124*i,.183,.112),y(.088*i,.071,.124)]),n=(l,h,d)=>{d.copy(a.getPoint(h));const f=(l-.5)*.047;d.x+=i*f,d.y+=.0074*w(F*l),d.z+=.0168*(l-.5)*q(h*F)};e.patch("hide",10982262,6,33,n,.731,1.16,(l,h)=>.64+.299*w(h*4.11));for(const l of[.03,.962])tt(e,n,l,0,l,1,33,.00243,ko);const c=e.frame(.151*i,.284,-.097,O(.173,-.548*i));c.box(0,0,0,.052,.032,.012,"metal",t.seam),c.box(0,0,-.006,.04,.024,.011,"leather",t.hide),c.ball(0,0,-.013,.005,.005,.003,"metal",ko,7)}if(s){const i=(a,n,c)=>{const l=a*G,h=.111+.057*n+.008*q(n*27+2*l)+.004*q(l*7-n*9);c.set(h*w(l),.412-.131*n+.033*q(l-.492)*n+.014*w(3*l+n*4),(.047+h)*q(l))};e.patch("blackSilk",8549239,58,21,i,1.66,.377,(a,n)=>.742+.179*w(23*n+6*a)),tt(e,i,0,.976,1,.976,63,.0027,5519155),ai(e,-.091,.243,-.173,.036,t.seam,!1)}}function If(r,e){for(const t of It){const s=dt(t);r.piece("body",o=>{const i=new Bt([y(.053,.11,.138),y(.071,.236,.131),y(.055,.334,.104),y(.071,.398,.058),y(.084,.406,0),y(.089,.378,-.064),y(.09,.334,-.102),y(.093,.257,-.148),y(.105,.172,-.129),y(.115,.082,-.118),y(.126,.013,-.101)]),a=new Bt([y(.155,.069,.091),y(.173,.161,.088),y(.211,.251,.123),y(.236,.353,.098),y(.239,.389,.003),y(.237,.353,-.096),y(.221,.281,-.137),y(.16,.201,-.118),y(.161,.133,-.069),y(.167,.082,-.061),y(.163,.021,-.054)]),n=(d,f,p,u=0)=>{const g=.007*w(F*d*3.4+f*1.56)+.009*w(F*d)+u;return p.copy(i.getPoint(f)).lerp(a.getPoint(f),d),p.x*=s,p.y+=g*w(F*f)+.009*w(F*d),p.z+=g*q(F*f),p.z+=.005*q(29*d+4*f)*S(0,.34,d),p.multiplyScalar(1-.136*S(.881,.99,f)),p},c=(d,f,p)=>n(.16+.67*d,f,p);o.patch("ivory",15596026,15,46,c,.471,2.47,(d,f)=>.938+.077*w(d*F)+.083*q(f*19));for(const d of[-1,1]){const f=(p,u,g)=>n(d>0?.83+.17*p:.16*p,u,g);o.patch("mist",11913694,6,46,f,.148,2.18);for(const p of[.046,.939])tt(o,f,p,0,p,1,46,.00161,e.seam,"metal")}const l=n(.457,.656,y(),.0071),h=o.frame(l.x,l.y,l.z,O(.242,-.391*s,.179*s));ai(h,0,0,0,.024,e.seam,!0);for(let d=0;d<2;d++){const f=Array.from({length:19},(p,u)=>{const g=u/18,m=l.clone().lerp(y(0,.198-d*.015,-.156),g);return m.y-=.033*w(F*g),m.z-=(.0101+d*.003)*w(F*g),m});if(o.tube(f,.00149,"metal",e.seam,4),!d)for(let p=1;p<7;p++){const u=f[p*2];o.ball(u.x,u.y,u.z,.0029,.0031,.0028,"metal",p%2===0?Fc:oi,6)}}},o=>o.y<.106?["hip",S(.106,.039,o.y)]:["cap"+t,.781*S(.129,.226,W(o.x))*S(.151,.288,o.y)])}r.piece("body",t=>{const s=t.frame(0,.191,-.158,O(.152,0,0));ai(s,0,0,0,.0241,e.seam,!0),s.rod(y(0,-.023,0),y(0,-.041,0),.0027,.0021,"metal",Fc,6),s.ball(0,-.051,0,.0079,.013,.007,"metal",oi,11)})}function Yf(r,e){const t=r.role==="hunter",s=ne(t?184:1496),o=t?4139553:9466445,i=t?5455150:7957856;r.piece("body",a=>{const n=(f,p)=>S(.237,.861,W(f))*w(p*F),c=(f,p,u,g=0)=>{const m=G*f-F+.114,b=w(m),v=q(m),x=v*.5+.5,k=.0031*w(7*m+p*27)+.0041*q(13*m-7*p)+.0084*q(31*p+m)+.0033*w(41*p+3*m),z=S(.031,.972,p),M=b*(t?.68:.16),j=.094+k+.009*w(3*m)+.003*x,T=.293-.036*M+.013*w(4*m)+.008*w(m*14),A=.208+.013*x+.041*v*v-.081*M+.017*w(4*m-.78),D=.174+.006*x+.008*w(3*m+1.86),C=k*.693+g+.017*w(p*F)+.008*n(b,p),E=(t?.007:.003)*w(33*m+p*2.1),V=w(F*p*.5);return u.set((L(j,T,V)+C)*b,.416+.021*v+.009*w(4*m)-z*(.427+.024*v-A+E)+k*.633-.019*M+.021*n(b,p),(L(.118,D,V)+C)*v),u};a.patch("linen",i,64,21,c,1.81,.44,(f,p)=>.84+.13*q(27*p)+.15*w(18*f-7*p));const l=(f,p,u)=>c(f,.824+.176*p,u,.00271);a.patch(t?"leather":"ivory",t?5584672:9273446,64,5,l,2.3,.29);for(const f of[.019,.249,.899,.993])tt(a,l,0,f,1,f,64,.0021,o);for(let f=0;f<(t?774:67);f++){const p=t?s():f/67,u=t?.468+.52*s():.967,g=c(p,u,y(),.0026),m=y(g.x,0,g.z).normalize(),b=t?.022+.035*s():.019+.013*s(),v=g.clone().addScaledVector(m,.006+s()*.014);v.x+=s()*.014-.007,v.y-=b;const x=g.clone().lerp(v,.58).addScaledVector(m,.006);a.tube([g,x,v],t?[.0038,.0023,9e-5]:[.0023,.0037,.0013],t?"hair":"binding",K(t?s()<.19?9008210:5256745:9596752,.59+.76*s()),3)}const h=c(.011,.604,y(),.0084),d=a.frame(h.x,h.y,h.z,-.19);if(d.ball(0,0,0,.024,.024,.007,"metal",e.seam,12),d.ball(0,0,-.004,.015,.015,.009,"metal",t?5653040:6455669,10),!t){Qh(d,y(0,-.012,-.011),.094,7947060,8);for(let f=0;f<17;f++){const p=.164+f*.0043;a.rod(c(p,.795,y(),.004),c(p+.002,.847,y(),.004),.00112,.00129,"binding",13021319,4)}}},a=>[a.x<0?"capL":"capR",.73*S(.111,.29,W(a.x))])}function $f(r,e){r.piece("body",t=>{const s=t.frame(0,.202,.201,O(.137,0,.061)),o=ne(1967);s.loft([[-.183,.103,.064],[-.164,.157,.079],[-.097,.173,.093],[.078,.162,.094],[.164,.112,.081],[.17,.002,.003]],"linen",7824453,23,(i,a,n)=>(i.z+=w(11*a+n)*.012,.66+o()*.39));for(const i of[-1,1]){const a=new Bt([y(i*.111,.015,.276),y(i*.111,.224,.298),y(i*.112,.358,.223),y(i*.136,.326,.132),y(i*.137,.37,.069),y(i*.135,.385,-.028),y(i*.122,.329,-.096),y(i*.113,.235,-.121),y(i*.135,.132,-.086),y(i*.164,.073,-.026),y(i*.168,.066,.065),y(i*.117,.04,.189),y(i*.111,.015,.276)]),n=(c,l,h)=>{h.copy(a.getPoint(l)),h.x+=i*(c-.5)*.034,h.z+=.005*(c-.5)*q(l*G)};t.patch("hide",12625285,4,39,n,.38,1.2);for(const c of[.038,.967])tt(t,n,c,0,c,1,39,.0026,e.hide)}for(const i of[-.119,-.091,.039,.069])s.frame(0,i,0,O(.061,0,i*.48)).ring(0,0,0,.177,.103,.007,"binding",9991504,21,5)})}const _i=16,Xi=7,s0=_i+1,jo=s0*(Xi+1),Yo=.089,Q1=-.333,Ih=1.713,Kf=y(),qa=y(),Ta=y(),vi=y(),_f=new Qt,Xf=y(),tr=y(),Ac=y(),Jt=y(),V0=y(),po=new We,Yh=r=>"fold"+r,$h=r=>r<jo?-1:1;function Kh(r){const e=R((.151-r)/.411);return[.154+.069*e,.129+.045*e]}function _h(r){const e=$h(r),t=r%jo,s=t%s0/_i,o=Math.floor(t/s0)/Xi,i=L(Yo,Q1,o),a=(2*s-1)*Ih,[n,c]=Kh(i);return y(e*n*w(a),i,e*c*q(a))}function Zf(r,e,t){const s=t<0?0:jo,o=r.ids.size;for(let a=s;a<s+jo;a++){const n=_h(a);r.joint(Yh(a),"hip",n.x,n.y,n.z)}const i=r.joints.get("hip").pos.y;for(let a=e;a<r.geo.start;a++){const[n,c,l]=Kf.fromArray(r.geo.p,a*3).toArray(),[h,d]=Kh(c-i),f=Ue(t*n/h,t*(l-.004)/d),p=R(.5+.5*f/Ih)*_i,u=R((Yo-c+i)/(Yo-Q1))*Xi,g=J(_i-1,Math.floor(p)),m=J(Xi-1,Math.floor(u)),b=o+m*s0+g,v=a*4,x=p-g,k=u-m;r.indices[v]=b,r.indices[v+1]=b+1,r.indices[v+2]=b+s0,r.indices[v+3]=b+s0+1,r.weights[v]=(1-x)*(1-k),r.weights[v+1]=x*(1-k),r.weights[v+2]=(1-x)*k,r.weights[v+3]=x*k}}class Pc{hip=y();axis=y();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const o=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=o.length(),o.normalize(),this.bend=R(Ue(-o.z,-o.y),-1.68,1.927),this.flex=Ue(o.x,oe(o.y,o.z))}drape(e,t,s,o){const i=this.bend*s<0?L(.934,.978,t):L(.164,.331,t),a=.5*this.bend*i,n=.5*this.flex*(.81+t*.113);return po.set(w(a)*q(n),-w(a)*w(n),w(n)*q(a),q(n)*q(a)),o.copy(e).sub(this.hip).applyQuaternion(po).add(this.hip)}collide(e,t,s){const o=R(Jt.copy(e).sub(this.hip).dot(this.axis),0,this.length);Jt.addScaledVector(this.axis,-o);const i=Jt.lengthSq(),a=.097+.016*S(.011,.109,o)+.003*S(.24,.41,o);if(i>.18*.18)return;const n=Xf.copy(t).sub(this.hip);n.addScaledVector(this.axis,-R(n.dot(this.axis),0,this.length));const c=n.lengthSq();if(c<.177*.177&&c>1e-5){n.normalize();const h=n.dot(Jt),d=L(.887,.31,S(.131,.177,it(c)))*a;if(h<d){const f=(d-h)*s;e.addScaledVector(n,f),Jt.addScaledVector(n,f)}}const l=Jt.lengthSq();l>=a*a||l<1e-7||e.addScaledVector(Jt,(a/it(l)-1)*s)}}function Lc(r,e,t){const s=e%s0,o=Math.floor(e%jo/s0);return qa.subVectors(r[s===_i?e:e+1].p,r[s===0?e:e-1].p).normalize(),Ta.subVectors(r[o===0?e:e-s0].p,r[o===Xi?e:e+s0].p),vi.crossVectors(qa,Ta),vi.lengthSq()<1e-10?t.identity():(vi.normalize(),Ta.crossVectors(vi,qa),t.setFromRotationMatrix(_f.makeBasis(qa,Ta,vi)),t)}const Jf=[[-27,-10,-19,0,0,0,0,0,0],[-27,-12,21,0,0,0,0,0,0],[-44,-177,-2,-26,88,2,-77,-8,-3],[-32,-174,-21,-36,89,-4,-82,-18,-5],[-59,-161,22,-15,74,4,-55,0,-2],[-52,-107,-57,-28,27,42,-13,-17,5],[-47,-173,-1,-17,84,2,-72,2,-2],[-14,-123,22,-14,6,-1,-2,-3,0],[-30,-116,40,-4,4,-2,0,-3,0],[-35,-78,-39,-14,-4,18,0,0,0]];class ep{previousLift=[0,0];clearance(e,t,s){const{body:o}=e.b,i=e.b[`upper${t}`],a=e.b[`fore${t}`],n=e.b[`hand${t}`],c=s>0?e.mat.uniforms.uGrasp.value.x:e.mat.uniforms.uGrasp.value.y,l=c*(1-c),h=tr.copy(n.position).applyQuaternion(a.quaternion).add(a.position).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(o.quaternion).add(o.position);if(h.y>.29||h.z<-.56||h.z>.48)return 0;po.copy(o.quaternion).multiply(i.quaternion).multiply(a.quaternion).multiply(n.quaternion);const d=s>0?this.r.axis.x:-this.l.axis.x;let p=.203*S(.17,.51,d)*S(.303,.028,h.y)*S(.558,.341,W(h.z))*S(.512,.328,s*h.x);for(const[u,g,m,b,v,x,k,z,M]of Jf){V0.set((u+b*c+k*l)*s,g+v*c+z*l,m+x*c+M*l).multiplyScalar(.001).applyQuaternion(po).add(h);const j=s*V0.x;if(j<.048||V0.y>.186)continue;const T=R(.478-V0.y,.314,.742);for(const{p:A}of this.nodes){const D=s*A.x-j+.018;if(D<=p*T)continue;const C=V0.z-A.z,E=V0.y-A.y,V=C*C+E*E;if(V>=.015625)continue;const B=D-12.6*V;B<=0||(p=H(p,B/T*S(.015625,.004,V)))}}return J(.348,p*1.059)}clearHands(e,t){if(e.mood!=="idle"||e.guard||e.walk<.04||t<=0){this.previousLift.fill(0);return}const s=e.b.body;for(let o=0;o<2;o++){const i=o===0?"L":"R",a=o===0?-1:1;if(a>0&&e.carry.progress>0&&e.carry.progress<1){this.previousLift[o]=0;continue}const n=this.clearance(e,i,a),c=this.previousLift[o]=H(n,this.previousLift[o]*Math.exp(-t*15));c<1e-4||(V0.set(0,0,1).applyQuaternion(po.copy(s.quaternion).invert()),po.setFromAxisAngle(V0,a*c),e.b[`upper${i}`].quaternion.premultiply(po))}}nodes=[];edges=[];l=new Pc;r=new Pc;last=-1;constructor(){for(let e=0;e<2*jo;e++){const t=_h(e),s=e%s0,o=Math.floor(e%jo/s0),i={p:t,v:y(),rest:t.clone(),goal:t.clone(),inv:new We,edge:S(.128,.209,W(t.x)),weight:S(Yo,-.106,t.y),blend:S(-.201,.201,t.x)};this.nodes.push(i);const a=(n,c)=>{const l=this.nodes[n];this.edges.push({a:i,b:l,len:i.p.distanceTo(l.p),stiffness:c})};s&&a(e-1,.338),o&&a(e-s0,.369),s>1&&a(e-2,.143),o>1&&a(e-2*s0,.169)}for(let e=0;e<this.nodes.length;e++)Lc(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){const{b:o,animTime:i}=e,a=this.nodes,n=t<=0||this.last<0||Math.abs(i-this.last)>.162;this.last=i,this.l.update(o,"L"),this.r.update(o,"R");const c=R(e.walk+.58*e.air+s),l=S(1,6.7,e.speed),h=R(e.turnSpeed,-4,4),d=(.014+.061*l)*c+.097*s,f=w(i*3.71)+.44*q(i*5.13),p=J(.054,H(0,t)),u=n?1:H(1,Math.ceil(p*90)),g=p/u;for(let m=0;m<a.length;m++){const b=a[m],v=b.rest,x=b.goal,k=$h(m),z=b.weight,M=R((Yo-v.y)/(Yo-Q1));this.l.drape(v,b.edge,k,tr),this.r.drape(v,b.edge,k,Ac),x.lerpVectors(tr,Ac,b.blend).lerp(v,1-z);const j=M*M,T=w(5*i+17*v.x-4*M+k*.63)+.54*w(7.16*i+56*v.x-1.35*M);x.z+=j*((k<0?.27:1)*d+.0052*f+(.0026+.009*c)*T),x.x+=j*((.0062+.0049*c)*f+h*(k<0?.008:-.016)),x.y+=j*(.0026*T+H(0,k*d*.48)),n&&(b.p.copy(x),b.v.setScalar(0))}for(let m=0;m<u;m++){if(!n)for(const{p:b,v,weight:x,goal:k}of a){const z=43-21*x;v.addScaledVector(Jt.subVectors(k,b),g*z*z).multiplyScalar(1/(1+1.04*g*z)),b.addScaledVector(v,g)}for(let b=0;b<3;b++){for(const{a:v,b:x,len:k,stiffness:z}of this.edges){const M=Jt.subVectors(x.p,v.p).length();if(M<1e-6)continue;const j=R(M,k*.836,k*1.145);if(j===M)continue;const T=.5*(M-j)*L(z,.899,S(1.12,1.89,M/k))/M;v.p.addScaledVector(Jt,T*v.weight),x.p.addScaledVector(Jt,-T*x.weight)}for(const{p:v,v:x,weight:k,goal:z,rest:M}of a){if(k<.01)continue;const j=.014+.066*S(.06,-.29,M.y);Jt.subVectors(v,z),Jt.lengthSq()>j*j&&v.copy(z).add(Jt.setLength(j)),V0.copy(v),this.l.collide(v,z,k),this.r.collide(v,z,k),!n&&V0.distanceToSquared(v)>1e-6&&x.multiplyScalar(.73)}}}for(let m=0;m<a.length;m++){const b=a[m],v=o[Yh(m)];v.position.copy(b.p),Lc(a,m,v.quaternion).multiply(b.inv)}}}const tp=5987430,Xh=8878186,Rc=5063225,Cc=8155744,Dc=15921129,$o=(r,e)=>Math.exp(-(r*r)/(e*e));function Vs(r,e){const t=R(e)*(r.length-1),s=Math.min(r.length-2,Math.floor(t)),o=t-s,i=r[Math.max(0,s-1)],a=r[s],n=r[s+1],c=r[Math.min(r.length-1,s+2)];return a+.5*o*(n-i+o*(2*i-5*a+4*n-c+o*(3*(a-n)+c-i)))}function sp(r){const e=new Bt([y(.104,.258,.14),y(.126,.297,.108),y(.141,.334,.079),y(.15,.361,.042),y(.15,.369,.009),y(.146,.364,-.031),y(.14,.35,-.065),y(.126,.334,-.095),y(.091,.311,-.131),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.105),y(-.151,.031,-.074),y(-.164,-.008,-.009)]),t=e.getLength(),s=(i,a,n,c=0)=>{const l=e.getPointAt(a),h=e.getTangentAt(a),d=y(.6*R(l.x/.17,-1,1),S(.214,.353,l.y)*S(.139,.036,W(l.z)),R(l.z/.068,-1,1)),f=y().crossVectors(h,d).normalize(),p=y().crossVectors(f,h).normalize(),u=c+.003*w(i*F)+67e-5*w(a*F*15+i*2);return n.copy(l).addScaledVector(f,.035*(i-.5)).addScaledVector(p,u)},o=Math.ceil(t/.007);r.patch("hide",K(16777215,1.26),8,o,s,.17,.97,(i,a)=>.81+.153*w(F*i)+.074*q(a*31));for(const i of[.03,.97]){r.tube(Array.from({length:o+1},(c,l)=>s(i,l/o,y())),.0018,"binding",6309428,5);const a=Math.round(t/.008),n=i<.5?.112:.888;for(let c=0;c<a;c++)r.rod(s(n,(c+.03)/a,y(),.001),s(n,(c+.64)/a,y(),.001),71e-5,57e-5,"binding",9926487,3)}}function op(r){W1(r),r.piece("body",e=>{O1(e),sp(e);const t=e.frame(.074,.292,-.15,O(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",Cc),t.box(0,s*.021,0,.039,.004,.005,"metal",Cc),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*S(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",S(.082,.143,e.x)*S(.257,.355,e.y)]:null)}function ip(r){r.piece("body",e=>{const t=ne(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let i=0;i<6;i++){const a=i*1.53,n=(l,h,d)=>{const f=G*l,p=-.038+.015*i+.012*w(f+a)+.007*w(f*3+a)+.036*(h-.5),u=.0042*w(F*h)+.0024*w(f*3+h*8+a)+.0011*q(f*23+6*h+a);d.set((.172+.0012*i+u)*w(f),p,(.141+.0011*i+u)*q(f))};e.patch("trouser",K(13684686,.89+.21*t()),49,6,n,.92,.34,(l,h)=>.57+.46*w(h*F));const c=Array.from({length:51},(l,h)=>{const d=y();return n(h/50,.05,d),d});e.tube(c,.0016,"binding",K(Rc,.62+t()*.46),4)}const s=e.frame(.058,.002,-.148,O(-.097,-.114,.062)),o=ne(16511);for(const i of[-1,1]){const a=new Bt(i>0?[y(.094,.017,.079),y(.041,.011,.021),y(.003,.024,-.003),y(-.024,.013,-.009),y(-.018,-.008,-.026),y(.005,-.012,-.025),y(.019,-.004,-.003),y(.014,-.026,.026)]:[y(-.079,-.014,.043),y(-.039,-.007,.009),y(-.015,.003,.009),y(.011,.008,-.004),y(.023,.017,-.017),y(.007,.017,-.031),y(-.005,.002,-.033),y(-.009,-.02,-.011),y(-.015,-.037,.031)]),n=(c,l,h,d=0)=>{const f=a.getPoint(l),p=a.getTangent(l),u=y(.23*q(l*6),i*.37*q(7*l),-1).normalize(),g=y().crossVectors(p,u).normalize();u.crossVectors(g,p).normalize();const m=.035*(1-.32*w(F*l))+.0041*w(13*l),b=.006*w(F*c)+.00176*w(17*c+1.82*l)+83e-5*w(43*c-8*l),v=i*(.44*w(l*6)+.171*w(l*11));return g.applyAxisAngle(p,v),u.applyAxisAngle(p,v),h.copy(f).addScaledVector(g,(c-.5)*m).addScaledVector(u,b+d)};s.patch("wrap",i>0?12170675:11184293,13,31,n,.103,.637,(c,l)=>.64+.264*w(l*F)+.082*w(c*28+l*2.1));for(const c of[.019,.97]){s.tube(Array.from({length:32},(l,h)=>n(c,h/31,y(),1e-4)),.00121,"binding",4471861,4);for(let l=0;l<13;l++){const h=o()*.8+.07,d=n(c,h,y());s.rod(d,d.clone().add(y(.002*i,-.007*o(),-.002)),4e-4,1e-4,"binding",5851200,3)}}}},e=>["hip",.82*S(.057,-.065,e.y)]),r.piece("strap",e=>{const t=ne(484);for(const s of[-1,1]){const o=(i,a,n)=>{const c=s>0?.187:.221;n.set((i-.5)*(.044+.002*w(37*a))+s*a*.023+.005*w(6*a+5*i),-a*c+.007*w(7*i)*a**6,-.018-.006*a+.009*w(12*i+a*3.2)+.003*s+.0019*a*w(28*a+6*i))};e.patch("wrap",10196625,12,21,o,.167,.838,(i,a)=>.83+.171*w(14*i+a)-.193*a);for(const i of[.026,.969])e.tube(Array.from({length:22},(a,n)=>{const c=y();return o(i,n/21,c),c}),.0013,"binding",5327165,3);for(let i=0;i<27;i++){const a=y();o(t(),1,a),e.rod(a,a.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",K(Rc,.72+t()),4)}}})}function ap(r){const e=ne(7522);for(const t of[-1,1]){const s=r.geo.start;r.piece("hip",o=>{const i=(n,c,l)=>{const h=(n-.5)*F*(.755+.292*(2*n-1)**4),d=W(w(h)),f=1-c,p=.0051*w(32*n+1.63*c)+.0028*q(67*n-2.3*c)+.0031*q(52*n*c*.49),u=f**8*(.0013*q(99*n)+9e-4*w(127*n)+.0017*q(27*n)),g=.151-f*(t<0?.412-.036*n:.425-.014*d)+u,m=.153+f*.068,b=.129+f*.046;l.set(t*w(h)*(m+p*f),g,t*(b*Math.sign(q(h))*W(q(h))**.76+p*.61)+f*.007)};o.patch(t<0?"hemFront":"hemBack",Dc,55,27,i,1,1,(n,c)=>.82+.14*w(n*20+c*3)+.133*(1-c));const a=(n,c)=>{const l=y();return i(n,c,l),l.z+=.0019*t,l};o.tube(Array.from({length:68},(n,c)=>a(c/67,.01)),.0021,"binding",5591114,4);for(let n=0;n<147;n++){const c=e(),l=a(c,0);o.rod(l,l.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",K(tp,.58+e()*.96),3)}for(const n of[.012,.988]){const c=Array.from({length:24},(l,h)=>a(n,h/23));o.tube(c,.002,"binding",4539201,4)}if(t===-1){o.patch("hemBack",K(Dc,.76),15,24,(c,l,h)=>{i(c*.304,l,h),h.y-=.069*(1-l),h.x-=.0036,h.z+=.0067},.56,.79);for(const c of[.238,.251]){const l=Array.from({length:36},(h,d)=>{const f=a(c,d/35);return f.z-=9e-4,f});o.tube(l,.0015,"binding",c<.25?4736586:5722711,4)}const n=(c,l,h=0)=>{const d=a(.67+.189*c+.008*l,.092+.214*l+.008*c);return d.z-=h+.0017,d.x-=h*.51,d};o.patch("hemBack",14144465,12,9,(c,l,h)=>{h.copy(n(c,l))},.46,.38);for(const c of[0,1])for(const l of[!0,!1])for(let h=0;h<8;h++){const d=(h+.14)/8,f=(h+.62)/8,p=c?.969:.035,u=c?1.02:-.009,g=l?n(d,p,.0015):n(p,d,.0015),m=l?n(f,u,3e-4):n(u,f,3e-4);o.rod(g,m,.00106,78e-5,"binding",K(Xh,.82+.75*e()),3)}}}),Zf(r,s,t)}}function np(r,e){const t=dt(e),s=ne(t>0?782:971);N1(r,e),r.piece("fore"+e,o=>{const i=(n,c,l)=>{const h=G*n+t*F*.5,d=.0019*w(31*c+1.78*w(h+3*c))+.0015*q(59*c+q(h)),f=.0336+.01067*c-.0014*w(c*F)+d*.66;l.set(f*w(h),-.265+.14*c+.0024*q(h*2+c),f*1.12*q(h))};o.patch("wrap",8744287,31,23,i,1,1,(n,c)=>1-.36*$o(c,.024));for(let n=0;n<6;n++){const c=(h,d,f)=>{const p=G*h+F/2*t,u=R((n+.17+.461*w(p+n*2)+d*.882)/6,0,1);i(h,u,f);const g=.00191+28e-5*n+.00118*w(F*d)+.001*q(11*p+n);f.x+=w(p)*g,f.z+=q(p)*g};o.patch("hide",K(14997964,.885+.233*s()),28,4,c,1,.39,(h,d)=>.72+.27*w(F*d));const l=Array.from({length:29},(h,d)=>{const f=y();return c(d/28,.081,f),f});o.tube(l,.00121,"binding",5259570,4)}for(const n of[0,1]){const c=(l,h,d)=>{i(l,n,d);const f=1+.073*w(h*F)-.477*S(.4,1,h);d.x*=f,d.z*=f,d.y+=(n?1:-1)*(.0017*h+.0033*w(F*h))};o.patch("hide",11904669,33,6,c,1,.12,(l,h)=>.43+.166*w(F*h),n===0)}const a=(n,c,l)=>{const h=.768+.16*n+.059*w(c*F),d=.327+.163*c-.025*n;i(d,h,l);const f=G*d+t*F*.5,p=.0039+.0013*w(F*n)+.0024*w(F*c);l.x+=p*w(f),l.z+=p*q(f)};o.patch("hide",14735824,7,11,a,.163,.406,(n,c)=>.64+.26*w(n*F));for(const n of[.019,.991]){const c=Array.from({length:12},(l,h)=>{const d=y();return a(n,h/11,d),d});o.tube(c,.00124,"binding",5784372,4)}},o=>{if(o.y<-.219){const i=S(.034,.019,oe(o.x,o.z));return["hand"+e,S(-.221,-.276,o.y)*(.407+.201*i)]}return o.y>-.048?["upper"+e,S(-.045,.063,o.y)]:null}),Us(r,e==="R"?2:3),Us(r,e==="R"?4:5)}function rp(r,e){const t=dt(e),s=ne(t>0?181:295);r.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,a,n)=>{const c=G*i+F/2*t,l=.88+.086*S(.016,.28,a)-.053*S(.55,.92,a),h=Vs([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],a),d=S(.72,.17,a),f=.002*w(c*8-4*a)+.003*w(c*6+a*1.27)+.0039*d*w(58*a+3.3*c+w(c*3))+d*.0023*w(79*a-2*c-a*7),p=-.581+a*.671+.0045*d*q(c*3+4*a);n.set((h+f)*w(c)*l,p,(h*1.068+f)*q(c)-.018*$o(p+.43,.13))},1,1,(i,a)=>.95+.032*w(a*64+3*i)-.24*S(.4,.74,a))},o=>o.y>-.058?["hip",S(-.058,.079,o.y)]:o.y<-.317?["shin"+e,S(-.33,-.518,o.y)]:null),r.piece("shin"+e,o=>{const i=(a,n,c)=>{const l=G*a,h=.043+.021*S(0,1,n)+.0031*w(n*50+1.6*q(l)+1.05*w(l+4*n))+.001*w(l*7+n);c.set(h*w(l),-.448+.316*n+.007*q(l*2+4.7*n),(h+.002)*q(l)+.008*(1-n))};o.patch("wrap",16775154,36,36,i,1,1,(a,n)=>.89+.096*w(24*n+a*4)-.13*$o(n,.13)-.14*$o(n-1,.038));for(let a=0;a<6;a++){const n=a%2===0,c=.078+a*.162,l=(h,d,f)=>{const p=R(c+.089*(d-.5)+.052*w(G*h+(n?.36:3.1)+t*.3));i(h,p,f);const u=G*h,g=.002+.001*w(d*F);f.x+=w(u)*g,f.z+=q(u)*g};o.patch("wrap",K(16774899,.93+.28*s()),34,4,l,.81,.14,(h,d)=>.76+.23*w(F*d)),o.tube(Array.from({length:33},(h,d)=>{const f=y();return l(d/32,.015,f),f}),.0012,"binding",Xh,3)}for(const a of[.01,.99]){const n=Array.from({length:41},(c,l)=>{const h=y();return i(l/40,a,h),h});o.tube(n,.003,"binding",a>.5?7431507:5523258,5)}},o=>o.y<-.33?["foot"+e,.248*S(-.331,-.449,o.y)]:null),cp(r,e)}function Zh(r){const e=(c,l)=>Math.sign(c)*Math.pow(W(c),l),t=(c,l=0,h=0)=>{const d=G*c,f=q(d),p=e(w(d),.767),u=-.059+(.1335+h)*e(f,.82),g=$o(u+.015,.061),m=r*(.0042*g-.0037*$o(u+.148,.048)),b=.055+.0041*S(.016,-.133,u)-.007*g+h,v=.0118*S(-.144,-.196,u)+.0029*S(.05,.081,u),x=.0037*g*(1-p*r);return y(m+p*b,-.103+v+x+l,u)},s=[.931,.957,.941,.927,.924,.953,.973,1],o=[.979,.993,.98,.931,.824,.672,.538,.459],i=[-.059,-.059,-.059,-.055,-.046,-.031,-.021,-.012],a=[.015,.018,.032,.045,.053,.067,.079,.106];return{vamp:(c,l,h,d=0)=>{const f=c*G,p=S(.04,-.88,q(f)),u=t(c),g=R(l),m=Vs(o,g),b=Vs(a,g),v=(.0022*w(36*g+1.9*q(f*3+2*l)+.97*w(5*f))+.00136*w(7*f+l*15)+83e-5*q(14*f-l*30))*w(g*F),x=8e-4*w(8*f)+94e-5*q(4*f),k=w(f),z=q(f),M=S(.63,1,g),j=L(u.x*Vs(s,g),k*.0507,M),T=L((u.z+.059)*m+Vs(i,g),-.011+z*.0551,M),A=L(u.y,-.103,S(.26,.84,g))+b+M*(.0083*p+.0053*z*z-.0035)+.0024*w(4*f+l*2.51)*w(F*g),D=d+v+x*S(.16,.89,g)-.008*S(1,1.079,l);h.set(j+D*k,A+d*.4+v*.59-.028*S(1,1.12,l),T+D*z)},outsole:t}}function cp(r,e){const t=dt(e),s=ne(t>0?8176:7649);r.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.031),{outsole:a,vamp:n}=Zh(t),c=[9e-4,2e-4,.0016,.004,.0067,.009,.0119,.014,.0157,.0166,.0178,.0183],l=[-.005,-.0029,-4e-4,2e-4,7e-4,2e-4,.001,7e-4,.0012,7e-4,-3e-4,-.0038],h=[.46,.41,.55,.68,.61,.74,.81,.72,.95,.79,.58,.38],d=(v,x,k)=>{const z=51e-5*w(G*23*v+x*2.3)+82e-5*q(G*7*v);k.copy(a(v,Vs(c,x),Vs(l,x)+z)),k.y+=36e-5*w(G*12*v+x*4)};i.patch("binding",13219223,54,15,d,.69,.036,(v,x)=>Vs(h,x)*(.93+.086*w(G*23*v+x)));for(const v of[.0051,.0119,.016]){const x=Array.from({length:55},(k,z)=>a(z/54,v+67e-5*q(z*G*9/54+v*214),v<.006?0:73e-5));i.tube(x,94e-5,"binding",v<.007?8615266:11707011,3)}const f=y(0,-.1033,-.069);i.patch("binding",10126958,64,7,(v,x,k)=>{k.copy(a(v,.0021,-.002)).lerp(f,x),k.y+=6e-4*w(37*k.z)+48e-5*q(k.x*323)},.69,.18,(v,x)=>.63+.17*w(15*x+10*q(G*v))+.083*x,!0);const p=(v,x)=>Array.from({length:73},(k,z)=>a(z/72,v,x));i.tube(p(.0179,-.0018),.0021,"binding",5391673,5);const u=(v,x)=>a(v,.019-x*.009,36e-5+9e-4*w(F*x)),g=71;for(let v=0;v<g;v++){const x=(v+.05*s())/g,k=K(11968120,.8+.33*s()),z=[u(x,.03),u(x+.084/g,.46),u(x+.15/g,.82)];i.tube(z,[68e-5,.00129,.001],"binding",k,3);const M=a(x,.0045,76e-5),j=a(x+.586/g,.0049,76e-5);i.rod(M,j,91e-5,81e-5,"binding",10851705,4)}i.patch("shoe",15261914,56,23,(v,x,k)=>n(v,x*1.123,k),1,1,(v,x)=>.73+.184*w(F*x)+.069*q(v*G*6+x*8)-.31*S(.895,.98,x));const m=(v,x)=>Array.from({length:57},(k,z)=>{const M=y();return n(z/56,v,M,x),M});i.tube(m(.972,.0014),.0036,"binding",5263442,6),i.tube(m(1,1e-4),.0026,"binding",6183766,5),i.tube(m(.931,.0016),.0012,"binding",9671047,4);for(const v of[-1,1]){const x=(k,z,M,j=0)=>{const T=.25+.224*k-.028*w(F*k),A=.822-.46*(1-(1-k)**1.71)+.021*w(F*k);n(.5+v*(.474-T),A+z,M,.0013+j)};i.patch("shoe",14012101,27,3,(k,z,M)=>x(k,(z-.5)*.077,M,7e-4*w(F*z)),.53,.12,(k,z)=>.79+.16*w(z*F));for(const k of[-.04,.04])i.tube(Array.from({length:30},(z,M)=>{const j=y();return x(M/29,k,j),j}),.0015,"binding",5789267,4);for(let k=0;k<21;k++){const z=y(),M=y();x((k+.11)/21,0,z,.00136),x((k+.72)/21,0,M,.00136),i.rod(z,M,77e-5,67e-5,"binding",11773064,3)}}const b=(v,x,k)=>n((v-.5)*.053,.06+.883*x,k,.0014+.0013*w(F*v));i.patch("shoe",13417902,6,19,b,.095,.53,(v,x)=>.806+.144*w(v*F));for(const v of[.121,.889])i.tube(Array.from({length:26},(x,k)=>{const z=y();return b(v,k/25,z),z}),.00123,"binding",8550504,4)},o=>o.y>-.039?["shin"+e,.974*S(-.036,.011,o.y)]:null)}function lp(r){op(r),ap(r),ip(r);for(const e of It)rp(r,e),np(r,e)}const hp=3682358,dp=6768176;function sr(r,e,t,s,o=.046,i=7,a=0,n=[-F,F]){r.loft(e,"linen",t,s,(c,l,h)=>{const d=i*l+c.y*8+a,f=q(d)*.62+q(d*2+w(l*3))*.35+.4*w(3*d+l*2),p=1+o*f,u=e[h][3]||0,g=e[h][4]||0;return c.x=u+(c.x-u)*p,c.z=g+(c.z-g)*p,c.y+=o*.14*q(l*3+c.y*5.1),.91+.12*f-.17*+(h===0)},n)}function fp(r,e){const t=dt(e),o=r.court?27:14;r.role!=="smith"?Of(r,e):(r.piece("thigh"+e,i=>{sr(i,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],5130307,o,.093,6,t)},i=>i.y>-.066?["hip",S(-.066,.07,i.y)]:i.y<-.366?["shin"+e,.74*S(-.37,-.514,i.y)]:null),r.piece("shin"+e,i=>{sr(i,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],5130307,o,.092,6,.5);const a=6177072,n=l=>.054+.019*S(0,.84,l),c=[];for(let l=0;l<=10;l++){const h=l/10,d=n(h)+.006*W(w(h*17.1));c.push([-.431+.326*h,d,d*1.04,0,.014*(1-h)])}sr(i,c,a,o,.048,6,.13);for(let l=0;l<5;l++){const h=l/4,d=n(h)+.003,f=i.frame(0,-.405+.285*h,.014*(1-h),O(q(l*2.43)*.137,l*.19,(l%2?-.179:.282)*t));f.loft([[-.021,d,d*1.06],[-.015,d+.005,d*1.06+.005],[.013,d+.005,d*1.07+.005],[.022,d,d*1.06]],"binding",K(a,.78+.21*w(l*2)+.18),10,(p,u,g)=>g===0?.53:1),l%3===0&&f.ring(0,-.016,0,d+.004,d*1.1,.006,"leather",K(dp,.7),14,4)}},i=>i.y>-.067?["thigh"+e,.92*S(-.067,.065,i.y)]:null)),r.piece("foot"+e,i=>{const a=r.masked?2696497:hp,n=i.frame(0,0,0,-t*.058);n.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,o,(c,l,h)=>(c.y+=.017*S(-.14,-.19,c.z),h===0?.48:.83)),n.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",a,o,(c,l,h)=>(c.y+=.013*S(-.132,-.178,c.z),h===1?.56:1)),n.ring(0,.017,0,.055,.069,.009,"linen",K(a,1.35),o,5);for(let c=0;c<4;c++){const l=-.05-c*.012;n.tube([y(-.046,-.034,l),y(0,.002-.007*c,l-.016),y(.049,-.031,l)],[.004,.005,.004],"linen",6378313,4)}n.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},i=>i.y>-.011?["shin"+e,S(-.014,.054,i.y)]:null)}function pp(r){const e=new Fh(r);if(Lf(e),e.hero)return lp(e),e;e.role==="smith"?Vf(e):Wf(e);for(const t of It)fp(e,t);return e}const Ec=8482390,yi=6446682,up=4339509;function mp(r){if(!r.hero&&!r.masked&&r.role!=="hunter")return;const e=r.hero||r.role==="stranger",t=r.masked?12427164:15527144,s=r.masked?4727856:5061424,o=r.masked?10047556:Ec;r.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(a,n,c)=>.86+.13*w(3*n));for(const a of r.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[a-.017,.032,.023],[a-.014,.035,.025],[a+.014,.035,.025],[a+.016,.032,.023]],"metal",a<-.8?yi:o,14),e&&(i.ring(0,a-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,a+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,a,0,.018,.012,"leather",up),i.ball(0,a,.026,.007,.007,.003,"metal",Ec,6));if(r.hero)for(const a of[-.181,-.545]){i.box(-.003,a,-.029,.041,.04,.029,"leather",4600358),i.loft([[a-.021,.034,.024],[a-.017,.039,.029],[a+.017,.039,.029],[a+.022,.034,.024]],"leather",6308915,18);for(const n of[-1,1])i.ring(0,a+n*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,a,.029,.005,.005,.0027,"metal",10060134,7);for(const n of[-1,1])i.ball(.021*n,a,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const a of[-1,1])i.rod(y(.029*a,-.937,.005),y(.032*a,0,.006),.0021,.0023,"leather",7755849,5)}),r.piece("weapon",i=>{const a=r.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const n=e?16:10,c=(d,f,p)=>{const u=d*G*n,g=-.119+.226*d+(f-.5)*.0165+.0019*w(u*2+.4),m=.0194+.00168*w(F*f)+.0016*w(F*d)+3e-4*q(5*u+f);p.set(m*w(u),g,m*q(u)*.89)};if(i.patch("hide",r.hero?10131093:11832952,n*(e?19:9),5,c,5,.23,(d,f)=>.64+.38*w(f*F)+.04*w(d*56)),e)for(const d of[.11,.93]){const f=Array.from({length:n*18+1},(p,u)=>{const g=y();return c(u/(n*18),d,g),g});i.tube(f,d<.5?87e-5:62e-5,"binding",d<.5?2104345:6312521,4)}for(const d of[-1,1])i.cyl(0,d*.122,0,.022,.018,"metal",yi,19),i.ring(0,d*.115,0,.021,.022,.0019,"metal",a,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",yi,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",a,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",a,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",a,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",yi,24,(d,f)=>(d.y+=.008*(d.x/.088)**2,.82+.13*q(4*f))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",a,16);for(const d of[-1,1])if(i.box(0,-.147,.027*d,.022,.022,.004,"metal",a,O(0,0,F/4)),i.box(0,-.147,.029*d,.015,.015,.0025,"metal",yi,O(0,0,F/4)),i.ball(0,-.147,.031*d,.004,.004,.0026,"metal",9467995,9),e)for(const f of[-1,1]){const p=i.frame(0,-.144,0),u=[y(f*.014,-.003,.027*d),y(f*.024,.002,.026*d),y(f*.047,.002,.0235*d),y(f*.062,.003,.0196*d),y(f*.079,.005,.012*d)];p.tube(u,.0013,"metal",a,5),p.ball(.032*f,-.004,.025*d,.0024,.0024,.0021,"metal",a,6)}const l=(d,f,p)=>{const u=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][d];return y(u[1]*f,u[0],u[2]*p)};for(let d=1;d<4;d++)for(const f of[-1,1])for(const p of[-1,1])i.panel(l(d-1,0,p),l(d-1,f*.75,p*.46),l(d,f*.75,p*.46),l(d,0,p),"shine",f>0?11253438:7503756),i.panel(l(d-1,f*.75,p*.46),l(d-1,f,0),l(d,f,0),l(d,f*.75,p*.46),"shine",t);const h=i.shape("shine");for(let d=0;d<h.start;d++){const f=-h.p[d*3+1],p=f<.3?.027:f<1?.022:f<1.09?.019:1e-4;h.uv[d*2]=h.p[d*3]/p,h.uv[d*2+1]=f-.191}}),e&&r.piece("tassel",i=>{const a=r.masked?11279647:7810597;i.tube([y(0,0,0),y(.005,.007,0),y(.015,.011,.002),y(.025,.009,.004),y(.032,.004,.007),y(.037,-.013,.011),y(.043,-.09,.021)],.0033,"binding",a,5);const n=i.frame(.043,-.09,.021,O(-.09,0,0));n.cyl(0,-.008,0,.006,.027,"binding",a,10);for(let c=0;c<8;c++)n.ring(0,-c*.0023,0,.0067,.0067,.0014,"cord",a,10,4);n.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),n.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let c=0;c<18;c++){const l=G*c/18;n.tube([y(.01*q(l),-.052,.01*w(l)),y(.012*q(l),-.09,.013*w(l)),y(.019*q(l),-.132+.017*q(3*l),.017*w(l))],[.0036,.003,.0018],"cord",K(a,.65+.52*w(l)*w(l)),4)}})}function Bc(r,e){return r*e>0?2*r*e/(r+e):0}function $e(r,e,t){if(e<=r[0][0])return r[0][t];let s=1;for(;s<r.length&&r[s][0]<e;)s++;if(s>=r.length)return r[s-1][t];const o=r[s-2],i=r[s-1],a=r[s],n=r[s+1],c=a[0]-i[0],l=(e-i[0])/c,h=l*l,d=(a[t]-i[t])/c,f=o?Bc((i[t]-o[t])/(i[0]-o[0]),d):0,p=n?Bc(d,(n[t]-a[t])/(n[0]-a[0])):0;return L(i[t],a[t],h*(3-2*l))+c*l*(1-l)*((1-l)*f-l*p)}const Bn=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],Vn=[1,...Bn.slice(1)],gp=[Bn,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],Vn],bp=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],Vn],vp=[Bn,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],Vn],yp=[Bn,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-G+1.36,...Vn.slice(2)]],I1=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Jh=[[0,1.828,.419],[.147,.943,1.67],...I1.slice(2)];function xp(r){switch(r){case"light":return gp;case"reverse":return bp;case"lunge":case"riposte":return vp;case"wheel":case"burst":return yp;case"heavy":return I1;case"finish":return Jh}}const Vc=y(0,-.303,.001).normalize(),or=y(0,-1,0),hs=new We,Gc=hs.clone(),ir=hs.clone(),ar=hs.clone(),Hc=hs.clone(),Fa=y(),nr=y(),Aa=y(),Po=y(),rr=y(),Uc=y();function wp(r,e,t){if(e===I1||e===Jh||t<.001)return;const s=r.b,o=r.phase,i=r.mood==="reverse";for(const a of["L","R"]){const n=a==="R",c=n?1:-1,l=n?3:6,h=s[`upper${a}`],d=s[`fore${a}`],f=s[`hand${a}`];Fa.set($e(e,o,l),$e(e,o,l+1),$e(e,o,l+2));const p=R(Po.subVectors(Fa,h.position).length(),.113,.5686);Po.normalize();const u=S(-.106,.166,Fa.z);Aa.set(c*(.719+.176*u),-.89,.36-u*.552),Aa.addScaledVector(Po,-Aa.dot(Po)).normalize();const g=(p*p+.303**2-.266**2)/(2*p);nr.copy(Po).multiplyScalar(g).addScaledVector(Aa,it(H(1e-5,.303**2-g*g))),rr.copy(Po).multiplyScalar(p).sub(nr).normalize(),hs.setFromUnitVectors(Vc,nr.normalize());const m=Fa.copy(rr).applyQuaternion(Hc.copy(hs).invert()),b=Math.atan2(-m.x,-m.z);ir.setFromAxisAngle(Vc,-b),hs.multiply(ir),Gc.setFromUnitVectors(or,rr.applyQuaternion(Hc.copy(hs).invert()));const v=S(.23,.495,o)*S(.843,.621,o);Uc.set(-.061*c,-.988,n?-.049:.138*v).normalize(),ar.setFromUnitVectors(or,Uc),n||ar.multiply(ir.setFromAxisAngle(or,v*(i?.76:-.58))),h.quaternion.slerp(hs,t),d.quaternion.slerp(Gc,t),f.quaternion.slerp(ar,t)}}const Ct=()=>new We,cr=y(1,0,0),Pa=y(0,1,0),G0=y(0,-1,0),Mt=Ct(),F0=Ct(),js=Ct(),on=Ct(),b0=Ct(),lr=Ct(),H0=y(),hr=y(),ss=y(),Lo=y(),Ro=y(),xi=y(),kp=y(),dr=y(),La=y(),Ra=y(),wi=y(),Wc=y(),zp=y(),ki=y(),Sp=y(),Ca=new Qt,v0=.332,eo=Math.hypot(.303,.001),fr=y(0,-.303,.001).normalize(),to=r=>on.copy(r.upperR.quaternion).multiply(r.foreR.quaternion).multiply(r.handR.quaternion),Da=r=>{const{upperR:e,foreR:t,handR:s}=r;return kp.copy(Wt).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class Mp{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=Ct();wrist=0;tail=y();previous=y();end=y();swing=y();holder=Ct();target=Ct();bend=Ct();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||o)){const n=s?.198:.181,l=(this.progress<v0?this.progress*.095/v0:.095+(this.progress-v0)*(n-.095)/(1-v0))+e;this.progress=R(l<.095?v0*l/.095:v0+(1-v0)*(l-.095)/(n-.095))}else this.progress=R(this.progress+e*(t?1/.586:-1/.753));return this.progress>=v0}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:a}=s;if(!e.sword){this.wrist=0;return}b0.copy(to(s)).multiply(a.quaternion);const n=dr.copy(G0).applyQuaternion(a.quaternion),c=Math.atan2(-n.x,-n.z),l=R(c,-1.49,1.51);this.wrist=t===0?l:ae(this.wrist,l,28,t);const h=R(Math.asin(R(n.y,-1,1)),-.36,.4);o.quaternion.multiply(Mt.setFromAxisAngle(Pa,this.wrist*.43)),i.quaternion.multiply(Mt.setFromAxisAngle(Pa,this.wrist*.57)),i.quaternion.multiply(Mt.setFromAxisAngle(cr,h)),a.quaternion.copy(to(s).invert()).multiply(b0)}drawPoint=y();drawLine=y();drawPole=y();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{scabbard:i,weapon:a}=o,n=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:ae(this.fast,n?1:0,43,t);const c=S(v0,.56,s),l=S(.469,.933,s),h=S(.592,.951,s);this.drawWeight=S(0,.174,s)*(1-S(.734,1,s));const d=this.drawPoint.set(0,(.144+c*L(.234,.144,this.fast))*i.scale.y,0).applyQuaternion(i.quaternion).add(i.position),f=xi.copy(Da(o)),p=this.drawPole;p.set(.607,.527,-.35),p.lerp(wi.set(.551,.317,-.427),l);const u=this.drawLine.copy(G0).applyQuaternion(i.quaternion);if(s>=v0&&(d.lerp(f,l),d.addScaledVector(wi.set(.204,.129,-.048),w(F*l)),e.sword)){const m=to(o);b0.copy(m).multiply(a.quaternion);const b=La.copy(G0).applyQuaternion(b0);u.lerp(H0.set(.788,-.119,.573),S(.458,.684,s)).normalize(),u.lerp(b,h).normalize(),lr.setFromUnitVectors(G0,u),lr.slerp(b0,S(.812,.997,s)),a.quaternion.copy(m.invert()).multiply(lr),a.position.copy(Wt).add(Lo.subVectors(d,f).applyQuaternion(m)),a.scale.y=L(i.scale.y,1,l)}const g=this.drawWeight;o.upperL.rotateZ(-g*.13).rotateX(-.284*g),o.foreL.rotateX(.431*g),o.body.rotation.y+=.134*w(F*s),o.neck.rotation.y-=.082*w(F*s)}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(to(s)),a=this.currentAim.copy(G0).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(R(o.dot(a),-1,1));if(l>c){const h=this.axis.crossVectors(a,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=Mt.setFromAxisAngle(h,l-c);a.applyQuaternion(d),s.weapon.quaternion.premultiply(on.copy(i).invert().multiply(d).multiply(i))}}if(a.y<-.28&&this.progress>.72&&e.mood!=="death"){const n=e.socket("weapon",Ra.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=w(l),d=q(l),f=(a.x*d-a.z*h)*c,p=(a.x*h+a.z*d)*c,u=e.floor?R(e.floor(n.x+f,n.z+p),e.pos.y-.18,e.pos.y+.38):e.pos.y,g=R((u+.072-n.y)/c,-.974,-.12);if(a.y<g){const b=Math.hypot(a.x,a.z)>.004?Math.atan2(a.x,-a.z):Math.atan2(o.x,-o.z),v=it(1-g*g);La.set(w(b)*v,g,-q(b)*v);const x=Mt.setFromUnitVectors(a,La);s.weapon.quaternion.premultiply(on.copy(i).invert().multiply(x).multiply(i)),a.copy(La)}}o.copy(a)}overhead(e,t,s,o){const i=s*S(.641,.965,this.progress);if(i<=0||!e.sword)return;const a=e.b,n=a.weapon;if(b0.copy(to(a)).multiply(n.quaternion),o){const b=ki.copy(o.dir).normalize().negate(),v=Lo.crossVectors(b,o.face).normalize(),x=xi.crossVectors(v,b);b0.slerp(Mt.setFromRotationMatrix(Ca.makeBasis(v,b,x)),i)}const c=dr.copy(G0).applyQuaternion(b0),l=1-S(.087,.723,t),h=S(.595,1,t),d=o?.at.x??L(.029,-.064,t)+.056*l,f=o?.at.y??.319+l*.354-.221*h,p=o?.at.z??-.478+.214*l+.076*h,u=b=>{const v=b?1:-1,x=b?a.upperR:a.upperL,k=b?a.foreR:a.foreL,z=b?a.handR:a.handL,M=xi.set(d,f,p).addScaledVector(c,b?.061:-.061),j=x.position,T=Ra.copy(M),A=zp.copy(b?Wt:G1),D=wi.copy(c).negate(),C=Wc,E=ki,V=this.bend,B=hr;for(let _=0;_<12;_++){const se=Lo.subVectors(T,j),P=R(se.length(),.098,.5686);se.normalize();const U=ss.set(.753*v,-.62+.2*l,.11);U.addScaledVector(se,-U.dot(se)).normalize();const N=(P*P+eo**2-.266**2)/(2*P);if(Ro.copy(j).addScaledVector(se,N).addScaledVector(U,it(H(5e-5,eo**2-N*N))),B.subVectors(T,Ro).normalize(),C.crossVectors(D,B),C.lengthSq()<.008&&C.copy(Sp.set(0,1,0).cross(D)),C.normalize(),E.crossVectors(D,C).normalize(),V.setFromRotationMatrix(Ca.makeBasis(C,E,D)),_<11){if(H0.copy(A).applyQuaternion(V).negate().add(M),T.distanceToSquared(H0)<1e-10)break;T.lerp(H0,_<2?1:.735)}}F0.setFromUnitVectors(fr,H0.subVectors(Ro,j).normalize()),js.setFromUnitVectors(G0,B);const $=Mt.copy(js).invert().multiply(V);$.set(0,$.y,0,$.w).normalize();const X=this.target.copy(js).multiply($);x.quaternion.slerp(F0,i),k.quaternion.slerp(Mt.copy(F0).invert().multiply(X),i),z.quaternion.slerp(Mt.copy(X).invert().multiply(V),i)};u(!0),u(!1),n.quaternion.copy(to(a).invert()).multiply(b0);const m=xi.set(d,f,p).addScaledVector(c,.061).sub(Da(a)).applyQuaternion(on);n.position.addScaledVector(m.clampLength(0,.0015),S(.978,1,i))}beforeArm=Ct();beforeFore=Ct();beforeHand=Ct();carried=Ct();tracking=!1;armDir=y();foreDir=y();along=y();normal=y();roll=Ct();flex=Ct();align(e,t){const s=e.b,{handR:o,foreR:i,upperR:a,weapon:n}=s,c=e.sword;if(!c&&!this.drawWeight){this.beforeArm.copy(a.quaternion),this.beforeFore.copy(i.quaternion),this.beforeHand.copy(o.quaternion),this.tracking=!1,this.along.setScalar(0);return}const l=to(s);b0.copy(l).multiply(n.quaternion);const h=dr.copy(G0).applyQuaternion(b0).negate().normalize(),d=xi.copy(Da(s));c?d.add(Lo.subVectors(n.position,Wt).applyQuaternion(l)):(d.copy(this.drawPoint),h.copy(this.drawLine).negate());const f=a.position,p=wi.copy(i.position).applyQuaternion(a.quaternion).add(f);this.drawWeight>0&&p.lerp(this.drawPole,c?this.drawWeight:1);const u=ss.subVectors(p,d);c||u.copy(this.drawPole).sub(d),u.addScaledVector(h,-u.dot(h));const g=u.length();g<.025&&u.set(0,1,0).applyQuaternion(l),u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-5&&u.crossVectors(h,Math.abs(h.x)>.91?Pa:cr),u.normalize();const m=this.normal,b=this.along;if(!c||t<=0||b.lengthSq()<.5)m.copy(u);else{m.applyQuaternion(Mt.setFromUnitVectors(b,h));const N=Math.atan2(H0.crossVectors(m,u).dot(h),m.dot(u)),Q=L(8.6,19,S(.04,.25,g));m.applyAxisAngle(h,R(N,-Q*t,Q*t)*S(.008,.112,g))}b.copy(h);const v=Wc.crossVectors(m,h).normalize();m.crossVectors(h,v).normalize();const x=this.roll.setFromRotationMatrix(Ca.makeBasis(v,m,h)),k=Math.acos(R(ki.set(0,0,1).applyQuaternion(l).dot(h),-1,1));if(c&&(e.mood==="heavy"||e.mood==="finish")){const N=ki.set(0,0,1).applyQuaternion(l),Q=this.flex.copy(l).premultiply(Mt.setFromUnitVectors(N,h));x.slerp(Q,(1-S(.01,.57,k))*S(.741,.939,this.progress)),m.set(0,1,0).applyQuaternion(x)}if(c&&k<5e-4&&this.drawWeight===0){this.tracking=!1;return}const z=Lo.copy(Wt).applyQuaternion(x).negate().add(d).sub(f),M=R(z.length(),.088,eo+.2654);z.normalize();const j=Ra.copy(f).addScaledVector(z,M),T=(M*M+eo*eo-.266*.266)/(2*M),A=it(H(1e-5,eo*eo-T*T)),D=Ro.copy(f).addScaledVector(z,T),C=hr.subVectors(p,D),E=H0.copy(j).addScaledVector(m,.266).sub(D);C.addScaledVector(E,.23),C.addScaledVector(z,-C.dot(z)),C.lengthSq()<1e-4&&C.crossVectors(z,Math.abs(z.x)<.93?cr:Pa),D.addScaledVector(C.normalize(),A);const V=H0.subVectors(Ro,f).normalize(),B=hr.subVectors(j,Ro).normalize(),$=R(-B.dot(m),-1,1),X=Math.acos($),_=.895+.161*Math.abs(B.dot(v));if(X>_-.095){const N=X-_,Q=X-.5*(N+it(N*N+.009025)),te=ss.copy(B).addScaledVector(m,$);te.lengthSq()<1e-6&&te.copy(h),B.copy(te.normalize()).multiplyScalar(w(Q)).addScaledVector(m,-q(Q)),V.copy(z).multiplyScalar(M).addScaledVector(B,-.266).normalize()}const P=e.mood==="finish"||e.mood==="heavy"?S(.668,.975,this.progress):0;if(t>0&&this.tracking&&P<.999&&this.progress>.681){const N=(Y,I,ce)=>{const Z=R(Y.dot(I),-1,1);if(Z<Math.cos(J(F,ce*t))){const ee=(1-P)*(1-ce*t/Math.acos(Z));I.applyQuaternion(Mt.identity().slerp(this.flex.setFromUnitVectors(I,Y),ee))}},Q=S(0,.181,this.progress)*S(.63,.283,this.progress);N(this.armDir,V,18.5+Q*6),N(this.foreDir,B,29+Q*7);const te=R(-B.dot(m),-1,1);if(te<.46){const Y=ss.copy(B).addScaledVector(m,te);Y.lengthSq()<1e-4&&Y.copy(h),B.copy(Y.normalize()).multiplyScalar(.8879).addScaledVector(m,-.46).normalize()}}this.armDir.copy(V),this.foreDir.copy(B);const U=ss.copy(fr).applyQuaternion(a.quaternion);if(F0.setFromUnitVectors(U,V).multiply(a.quaternion),this.tracking&&t>0){const N=this.carried,Q=ss.copy(fr).applyQuaternion(N);N.premultiply(Mt.setFromUnitVectors(Q,V)),N.rotateTowards(F0,t*13.4),F0.copy(N)}if(js.setFromUnitVectors(ss.copy(m).negate(),B).multiply(x),!c){const N=S(0,v0,this.progress),Q=R(this.progress/v0),te=.624*Q+.376*N-.033*w(F*Q),Y=w(F*te),I=ki.crossVectors(V,B).normalize();F0.setFromRotationMatrix(Ca.makeBasis(I,ss.copy(V).negate(),Lo.crossVectors(I,ss)));const ce=S(0,.146,this.progress);a.quaternion.slerp(this.beforeArm,ce),i.quaternion.slerp(this.beforeFore,ce),o.quaternion.slerp(this.beforeHand,ce),a.quaternion.slerp(F0,te-.128*Y),i.quaternion.slerp(Mt.copy(F0).invert().multiply(js),te+.205*Y),o.quaternion.slerp(Mt.copy(js).invert().multiply(x),te),a.rotation.z+=.117*Y,this.tracking=!0,this.carried.copy(a.quaternion);return}if(a.quaternion.copy(F0),i.quaternion.copy(F0).invert().multiply(js),o.quaternion.copy(js).invert().multiply(x),this.tracking=!0,this.carried.copy(a.quaternion),n.position.copy(Wt),n.quaternion.copy(Mt.copy(x).invert()).multiply(b0),this.progress<.67){const N=d.sub(Da(s)).applyQuaternion(Mt.copy(x).invert());n.position.addScaledVector(N.clampLength(0,.0038),1-S(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,a=e.socket("weapon",Ra.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(a)>.81)&&(this.started=!0,this.end.copy(a).addScaledVector(G0,i),this.swing.setScalar(0),this.tail.copy(a));const n=H(1,Math.ceil(t/.009)),c=t/n;for(let h=0;h<n;h++){const d=wi.copy(this.tail).lerp(a,(h+1)/n);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const f=H0.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(f,i),this.swing.addScaledVector(f,-f.dot(this.swing))}this.previous.copy(a),this.tail.copy(a);const l=H0.subVectors(this.end,a).normalize();if(!e.sword){l.y=J(l.y,-.29);const h=w(e.yaw)*l.z+q(e.yaw)*l.x;h<-.24&&(l.x+=q(e.yaw)*(-.24-h),l.z+=w(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(G0,l)}}const Ei=Uint8Array.from(atob(_1.slice(_1.indexOf(",")+1)),r=>r.charCodeAt(0)),e2=new Map,Oc=new WeakMap,jp=new DataView(Ei.buffer),Pi=r=>jp.getUint32(r,!0);for(let r=0;r<Ei.length;r+=32+Pi(r+28)){let e="";for(let t=0;t<12&&Ei[r+t];t++)e+=String.fromCharCode(Ei[r+t]);e2.set(e,r)}function t2(r,e){const t=Oc.get(e);if(t)return t;const s=e2.get(r),o=e.attributes.position.count;if(s===void 0||Pi(s+12)!==o||Pi(s+16)!==e.index.count)return[e,e,e];let i=s+32;function a(c){const l=o>65535?new Uint32Array(c):new Uint16Array(c);for(let d=0,f=0;d<c;d++){let p=0,u=0,g;do g=Ei[i++],p|=(g&127)<<u,u+=7;while(g&128);f+=p>>>1^-(p&1),l[d]=f}const h=new M0;for(const[d,f]of Object.entries(e.attributes))h.setAttribute(d,f);return h.setIndex(new z0(l,1)),h.boundingSphere=e.boundingSphere,h}const n=[e,a(Pi(s+20)),a(Pi(s+24))];return Oc.set(e,n),n}function qp(r,e,t,s){const o=t2(t,e.geometry),i=t==="hero";let a=0;const n=new Ze;r.figures.push((c,l)=>{if(!e.visible)return;n.setFromMatrixPosition(e.matrixWorld),n.y+=e.scale.y*.98;const h=n.distanceTo(r.cam.position)*c/e.scale.y;if(!l){const f=(i?6.2:4.32)*(a===0?1.074:.926),p=(i?18:13.49)*(a===2?.927:1.073);a=h<f?0:h<p?1:2}const d=l?h<12?1:2:a;e.geometry=o[d],s?.(d)})}const Tp=9081970,Bi=6508862,s2=11374177,Fp=12697248,Zi=11635797;function Q0(r,e,t,s,o,i,a=6){const n=Array.from({length:e+1},(l,h)=>h/e),c=n.map(l=>{const[h,d,f]=t(l);return y(h,d,f)});r.tube(c,typeof s=="number"?s:n.map(s),o,i,a)}function zn(r,e,t,s,o,i){r.ball(e,t,s,o,o*.94,o,"jade",i,14);for(const a of[-1,1])r.ring(e,t+a*.84*o,s,.566*o,.566*o,74e-5,"gilt",Zi,11,4)}function Ap(r){for(let s=-1;s<=1;s++){const o=s*.014;r.tube([y(-.055,o,.021),y(-.021,o,.003),y(.014,o,.006),y(.053,o,.02)],.0032,"binding",s?Bi:s2,6)}const e=r.frame(0,-.001,-.003,O(F*.5)),t=(s,o,i,a,n,c)=>{e.ring(s,0,o,i,a,n,"jade",c,24,7)};t(0,0,.033,.017,.0038,Tp),t(0,0,.031,.015,.0031,7832934);for(const s of[-1,1]){t(.033*s,0,.009,.012,.00358,10329724),r.ball(.026*s,.01*s,-.004,.01,.011,.0052,"jade",10329714,11),Q0(r,32,i=>{const a=-1.49+i*7.91,n=.014*(1-.91*i);return[s*(.013+n*q(a)),-s*(.001+n*w(a)),-.0035-.003*w(F*i)]},i=>.0046-.0012*i,"jade",11513998,7);for(let i=0;i<3;i++){const a=.286*i-.19;r.ball(.019*s*q(a),.0097*s-.0031*i,-.009,.006,.0021,.00198,"jade",9015920,10,O(.02,0,s*.41))}r.ball(.012*s,-.007*s,-.011,.0023,.0023,.0012,"jade",Fp,9);for(let i=-1;i<=1;i++){const a=n=>[s*(.034+.014*n),i*.003+.0018*w(F*2*n),.006-.017*w(F*n)];Q0(r,12,a,.00177,"binding",5126180,5),Q0(r,12,n=>{const c=a(n);return c[1]+=.00151,c[2]-=77e-5,c},36e-5,"gilt",9071947,3)}for(let i=0;i<4;i++)r.ball(s*(.047+i*.003),0,.003,.0025,.0076,.0046,"binding",i%2?Bi:5457203,9)}r.ball(0,0,-.006,.0063,.0063,.0052,"jade",11908246,12),r.ball(0,0,-.011,.0022,.0022,.0014,"gilt",Zi,9)}function Pp(r){for(const a of[-1,1]){const n=d=>[a*(.008+.016*d*d),-.034+.052*d,.026*d*d-.0051*w(F*d)],[c,l,h]=n(.774);r.ball(c,l,h,.0063,.0057,.0044,"binding",Bi,12),r.ball(c,l,h-.0034,.0041,.0041,.0026,"gilt",Zi,10);for(let d=-1;d<=1;d++){const[f,p,u]=n(.438+.057*d);r.ring(f,p,u,.0022,.0022,.00157,"silk",d?Bi:s2,8,5)}Q0(r,18,n,.00174,"binding",5452581),Q0(r,12,d=>[.011*w(d*F)*a,-.042-.035*d,.0045*q(d*G)],.0018,"binding",Bi)}for(let a=0;a<3;a++)zn(r,0,-.019-a*.008,0,.0051,a===1?11631948:6371884);const e=7837321,t=10399897,s=r.frame(0,-.085,-.001,O(.11,-.1,-.075)),o=a=>.0232*Math.pow(H(0,w(F*a)),.467)*(.91+.17*a+.136*q(a*12.6));s.patch("jade",e,32,33,(a,n,c)=>{const l=G*a,h=.0019*w(n*10.54);c.set(h+o(n)*w(l),-.037+.071*n,.0069*q(l)*Math.pow(H(0,w(F*n)),.268))},1,1,(a,n)=>.78+.22*w(F*n)),s.frame(0,.033,0,O(F/2)).ring(0,0,0,.0087,.009,.0036,"jade",e,18,6);for(const a of[-1,1]){const n=s.frame(0,0,0,O(0,a===1?0:F));for(const c of[-1,1])Q0(n,28,l=>{const h=G*l*1.4+c*.54,d=.013*(1-l)+.003;return[d*w(h)+c*.004,d*q(h)+.012*c,-.0061-.0011*w(l*F)]},l=>.00253-82e-5*l,"jade",t),Q0(n,32,l=>{const h=.035+.89*l;return[c*o(h)*.946+.0019*w(h*10.54),-.037+.071*h,-.002]},.00144,"jade",6718325);zn(n,0,.003,-.008,.0031,12831151)}}function Lp(r){const e=r.frame(.002,.176,.065,O(.645,.08,-.124));e.patch("silk",3296101,42,6,(t,s,o)=>{const i=t*G,a=.051+.00166*w(F*s);o.set(a*w(i),-.013+.028*s+.0021*w(i*3+1.32),a*q(i))},1,.21);for(const t of[-1,1])Q0(e,49,s=>[.0519*w(s*G),.0129*t+.0021*w(s*G*3+1.32),.0519*q(s*G)],.00124,"gilt",11901028,4);for(let t=0;t<10;t++){const s=e.frame(0,0,0,G*t/10).frame(0,1e-4,-.053);Q0(s,14,o=>[.027*(o-.5),.0057*w(o*G),.0019*q(o*G)],79e-5,"gilt",11373147,4),s.ball(0,0,0,.0018,.0018,.0011,"gilt",13018732,6)}e.rod(y(-.078,0,0),y(.076,0,0),.0019,.0039,"gilt",Zi,10);for(const t of[-1,1])zn(e,t*.069,0,0,.0068,t>0?10660513:9598294),e.frame(t*.06,0,0,O(0,0,F*.5)).ring(0,0,0,.0051,.0051,.00165,"gilt",Zi,12,5)}function Rp(r){const e=r.frame(.043,-.09,.021,O(-.09));zn(e,0,-.029,0,.0151,10006162);for(const t of[-1,1])e.ring(0,-.029+.0117*t,0,.009,.009,.0011,"gilt",11897169,17,6);for(let t=0;t<16;t++){const s=G*t/16;Q0(e,8,o=>{const i=.0122+.0046*w(F*o)+.003*o;return[i*w(s+.12*o),-.047-.074*o-.011*w(3*s)*o,i*q(s+.12*o)]},o=>L(.0029,43e-5,o),"silk",K(12620603,.78+.31*W(w(123*t))),4)}}function Cp(r,e){switch(e){case 5:r.piece("charm",Ap);break;case 6:r.piece("head",Lp);break;case 11:r.piece("tassel",Rp);break;case 12:r.piece("charm",Pp);break;default:return!1}return!0}const uo=9925971,Dp=3680551;function Le(r,e,t,s,o,i,a=5){r.tube(Array.from({length:e+1},(n,c)=>t(c/e)),s,o,i,a)}function Ot(r,e,t=.0029,s=11834475){r.ball(e.x,e.y,e.z,t,t,t,"gilt",s,6)}function Ep(r,e){const t=dt(e);r.piece("fore"+e,s=>{const o=(n,c,l=0)=>{const h=Math.pow(.5+.5*q(n),6),d=.0016*q(2*n+.9*c)+42e-5*w(16*n+3*c),f=.0426+.0123*c+d+l,p=.0166*S(.469,.961,q(n-1.95))*(1-c)**2;return y(t*f*q(n),-.249+.115*c+(.014*c-.012*(1-c))*h*.836+p,f*1.11*w(n))};for(const n of[.136,.838]){s.patch("leather",Dp,36,4,(h,d,f)=>{const p=G*h;return f.copy(o(p,n+.172*(d-.5),-.0036+.0014*w(F*d)))});for(const h of[-2.89,2.94]){const d=o(h,n,-.0021);Ot(s,d,.00351)}const c=o(F,n,-.0029),l=s.frame(c.x,c.y,c.z,O(.03,0,t*.093));for(const h of[-1,1])l.box(0,h*.011,0,.003,.003,.023,"gilt",uo),l.box(0,0,h*.011,.003,.024,.003,"gilt",uo);l.rod(y(0,-.001,0),y(-t*.001,.013,0),94e-5,.00116,"gilt",uo,5)}const i=(n,c)=>L(-2.33,2.33,n)*(.912+.088*w(F*c)),a=(n,c,l=0)=>o(i(n,c),c,l);s.patch("ironwork",6709083,34,15,(n,c,l)=>l.copy(a(n,c)),1,1,(n,c)=>.63+.23*S(0,.06,c)+.12*q(5.7*n+c));for(const n of[0,1]){const c=.053+.894*n;Le(s,31,h=>a(h,n),.0032,"ironwork",7694171),Le(s,31,h=>a(h,c,.001),.00106,"gilt",uo),Le(s,10,h=>a(n,h),.0026,"ironwork",5851970),Le(s,10,h=>a(.029+.942*n,h,54e-5),.00102,"gilt",uo);const l=n?.842:.144;for(let h=0;h<7;h++)Ot(s,a(.067+.144*h,l),.00276,h%2?11440755:9864820);if(n)for(let h=0;h<3;h++){const d=.692-h*.021;Le(s,36,f=>a(f,d+.038*q(12.57*f),77e-5),.0011,"ironwork",h===1?3288107:9998732)}}for(const n of[-1,1]){const c=(l,h)=>{const d=9.6*l,f=.116*(1-l)+.019;return a(.5+n*(.104+f*q(d+.83)),.412+.039*n+f*1.12*w(d+.83),h)};Le(s,30,l=>c(l,32e-5),.00229,"ironwork",3156776),Le(s,30,l=>c(l,.00176),.00121,"gilt",10123861),Le(s,17,l=>a(.497+n*(.31-.16*l),.23+.32*l+.044*w(l*F*2),75e-5),.00141,"ironwork",10193526);for(const l of[.314,.543])Ot(s,a(.091+(n+1)*.409,l),.0022)}Ot(s,a(.5,.403),.0053,10384705)},s=>s.y<-.236?["hand"+e,.147*S(-.236,-.271,s.y)]:null)}function Bp(r,e){const t=dt(e),s=ne(t>0?529:160);r.piece("shin"+e,o=>{const i=(c,l,h=0)=>{const d=-.341+.191*l+(.012*l-.007)*q(c*3),f=R((d+.448)/.316),p=.0521+.021*S(0,1,f)+.004*S(.91,.99,f)+h;return y(-p*w(c),d,-(p+.002)*q(c)+.008*(1-f))};for(const c of[.14,.518,.902]){o.patch("pelt",5585965,44,4,(d,f,p)=>{const u=G*d;return p.copy(i(u,c+.132*(f-.5),-.0024+.0012*w(F*f)))},1,.19,(d,f)=>.744+.217*w(F*f));for(const d of[-1,1])Le(o,23,f=>i(1.48+f*3.324,c+d*.052,-.001),.00119,"binding",8480596);for(const d of[2.01,2.31,2.7,3.15,3.51,3.93,4.31])Ot(o,i(d,c,-.002),.00342);const l=i(F-t*.261,c),h=o.frame(l.x,l.y,l.z,-t*.261);for(const d of[-1,1])h.box(d*.012,0,0,.004,.032,.004,"gilt",uo),h.box(0,d*.015,0,.026,.0034,.004,"gilt",uo)}const a=(c,l)=>(c-.5)*3.665*(.958+.042*w(F*l)),n=(c,l,h=0)=>i(a(c,l),l,h);o.patch("pelt",4798764,32,9,(c,l,h)=>h.copy(n(c,l)));for(const c of[0,1])Le(o,28,l=>n(l,c),.0038,"pelt",4666928),Le(o,20,l=>n(c,l),.0042,"pelt",4404273),Le(o,20,l=>n(c===0?.014:.986,l,.00231),.00117,"binding",10585180);for(let c=0;c<4;c++){const l=c%2?8:7;for(let h=0;h<l;h++){const d=s(),f=s(),p=K(d>.47?8809036:d>.12?8414799:6713696,.73+.381*f),u=(g,m,b=0)=>{const v=2*g-1,x=.5-.144*Math.pow(1-m,2)*v*v,k=.032+.936*(h+.5+x*v)/l,z=.048+.221*c+.25*m-.051*(1-v*v)*(1-m),M=.0031+.0058*(1-m)+.0025*q(F*(g-.5));return n(k,z,M+b)};o.patch("bronze",p,6,4,(g,m,b)=>b.copy(u(g,m)),.261,.31,(g,m)=>(.757+.239*w(F*g))*(1-.45*S(.64,.95,m)*(c===3?.18:1))),Le(o,6,g=>u(g,0),.00193,"ironwork",5785909,4),Le(o,6,g=>u(g,.064,4e-4),.00114,"gilt",10323815,4);for(const g of[.264,.741])Ot(o,u(g,.558),.00243,11572069)}}for(const c of[0,1]){const l=(h,d)=>n(h,.9+.102*d,.0064+.0013*w(F*d));c||o.patch("bronze",7955281,32,5,(h,d,f)=>f.copy(l(h,d)),1,.317,(h,d)=>.74+.32*w(F*d)),Le(o,32,h=>l(h,c),.00223,"gilt",9664855)}for(let c=0;c<13;c++)Ot(o,n(.039+.077*c,.951,.0078),.00248)},o=>o.y<-.33?["foot"+e,.248*S(-.331,-.449,o.y)]:null)}function Vp(r,e){const t=dt(e),{outsole:s,vamp:o}=Zh(t),i=3425097,a=3484713,n=9005378;r.piece("foot"+e,c=>{const l=c.frame(0,0,0,-t*.031),h=(d,f,p=.0033)=>{const u=y();return o(d,f,u,p),u};l.patch("pelt",a,60,8,(d,f,p)=>{p.copy(s(d,.0019+.022*f,.00191+.0018*w(F*f)))},1,.135,(d,f)=>.416+.461*f+.073*w(18*f)),Le(l,60,d=>s(d,.019,.0035),.00261,"pelt",7691333),Le(l,60,d=>s(d,.012,.0036),.00196,"pelt",5653559);for(let d=0;d<57;d++){const f=s(d/57,.015,.0041),p=s((d+.59)/57,.0149,.0041);l.rod(f,p,91e-5,79e-5,"binding",10914920,4)}for(const d of[!0,!1]){const f=d?0:.5,p=d?.224:.191,u=(g,m,b=0)=>{const v=.381+.173*q(F*(g-.5)*2),x=d?.914-.324*S(.276,.51,W(g-.5)):v;return h(f+(g-.5)*p*2,.145+(x-.145)*m,.00447+b)};l.patch("pelt",i,31,13,(g,m,b)=>b.copy(u(g,m)),1,.51,(g,m)=>.586+.231*w(F*g)+.222*m),Le(l,34,g=>u(g,1),.00266,"leather",6640189),Le(l,34,g=>u(g,.88,4e-4),.00109,"gilt",n);for(const g of[0,1])Le(l,17,m=>u(g,m),.00234,"pelt",5653814)}for(let d=0;d<4;d++){const f=.254+d*.017,p=.923-.071*d,u=(g,m,b=0)=>{const v=.5+(g-.5)*(1-2*f),x=p-.23*(.5+.5*q(2*F*g))+(m-.5)*.051,k=.0046+.0019*w(F*m);return h(v,x,k+b)};l.patch("pelt",d%2?6047285:6835773,33,3,(g,m,b)=>b.copy(u(g,m)),1,.065),Le(l,32,g=>u(g,0),.00116,"binding",9861462),Le(l,32,g=>u(g,1),.00126,"pelt",3682087);for(const g of[.036,.964])Ot(l,u(g,.5),.00325)}},c=>c.y>-.039?["shin"+e,.974*S(-.036,.011,c.y)]:null),r.piece("shin"+e,c=>{const l=(h,d,f=0)=>{const p=q(h),u=.0589-.0024*w(F*d)+.0013*q(3*h+8.4*d)+f;return y(u*w(h),-.44+.083*d+.0023*q(h+3*d),.007+.0016*d+(u+.0017)*p)};c.patch("pelt",i,42,13,(h,d,f)=>f.copy(l(G*h,d)),1,.37,(h,d)=>.698+.07*w(F*6*d+2*h)+.259*d);for(const h of[.147,.886]){c.patch("pelt",5323049,36,3,(p,u,g)=>g.copy(l(G*p,h+.174*(u-.5),.0026+.001*w(F*u))),1,.107);for(const p of[-1,1])Le(c,44,u=>l(G*u,h+p*.078,.0032),.00173,p===1?"gilt":"binding",p===1?9402195:3418145);for(let p=0;p<12;p++)Ot(c,l(G*p/12,h,.00341),.00194);const d=l(1.37*t,h,.0038),f=c.frame(d.x,d.y,d.z,t*1.37);for(const p of[-1,1])f.box(p*.0092,0,0,.0027,.018,.0027,"gilt",n),f.box(0,p*.0092,0,.0211,.0027,.0027,"gilt",n)}for(const h of[-1,1]){const d=(f,p)=>{const u=1.86*F*f,g=1-f*.863;return l(t*1.596+h*(.213+.312*g*q(u+.836)),.479+.188*g*w(u+.836),p)};Le(c,24,f=>d(f,41e-5),.00274,"pelt",1778981),Le(c,24,f=>d(f,.00158),.00144,"gilt",10650967)}Ot(c,l(t*1.602,.546,.0018),.0043)},c=>c.y<-.33?["foot"+e,.248*S(-.331,-.449,c.y)]:null)}function Gp(r){r.piece("body",i=>{const a=ne(4381),n=[];for(const h of[-1,1]){const d=h<0,f=Oh(h),p=(g,m,b=0)=>{const v=2*g-1,x=W(v),k=S(.684,1,x),z=S(.518,.013,x),M=(d?.979:.982)-(d?.44:.18)*z-.472*k,j=.167+.019*q(F*v),T=L(j,M,m),A=y();f(.5+.466*v*(1-.103*S(.469,.82,T)),T,A);const D=.917+.07*q(F*v*3.124+.26),E=.012+.012*(S(.97,.42,x)*S(.126,.434,T))*D+(d?.015*S(.82,.29,x)*S(.9,.549,T):0)+.002*w(m*21+g*13)+b;return A.x+=E*w(v*1.31)*h*(1-.32*T),A.z+=E*q(v*1.27)*h*(1-.21*k),A.y+=E*S(.678,.97,T)*.7,A};n.push(p);const u=(g,m,b=.002)=>p(g,m,b);i.patch("pelt",d?5849395:5258031,62,39,(g,m,b)=>b.copy(p(g,m)),1,1,(g,m)=>.624+.274*w(F*g)+.102*m+.044*q(16*g+3*m));for(const g of[0,1]){const m=(v,x)=>u(v,g,x),b=(v,x)=>u(g,v,x);for(const[v,x]of[[m,52],[b,24]])Le(i,x,k=>v(k,-.0014),.0051,"pelt",3746078),Le(i,x,k=>v(k,.0024),.0031,"pelt",8939339);Le(i,60,v=>u(v,g===1?.963:.042),.00123,"pelt",3023129);for(let v=0;v<76;v++){const x=g===1?.958:.047,k=u((v+.044)/76,x,.0031),z=u((v+.68)/76,x,.0031);i.rod(k,z,94e-5,81e-5,"binding",K(9993310,.879+.263*a()),4)}}for(const g of[-1,1]){for(let m=0;m<3;m++){const b=.025+.149*m,v=(x,k,z=0)=>{const M=b+x*.146+.011*w(3.4*k+m),j=.086+.751*k,T=.0047*w(F*x)*w(F*k);return p(.5+g*M,j,.0022+z+T)};i.patch("pelt",K(d?7098688:6046773,.889+.158*a()),11,21,(x,k,z)=>z.copy(v(x,k)),.36,.86,(x,k)=>(.637+.283*w(F*x)+.146*k)*(.778+.231*S(0,.165,k))),Le(i,24,x=>v(0,x),.0021,"pelt",4141094),Le(i,24,x=>v(1,x,66e-5),.00156,"pelt",8545098);for(const x of[.089,.913]){for(const k of[.079,.933])Ot(i,v(x,k),.00326,10057034);for(let k=0;k<18;k++){const z=v(x,(k+.09)/18,91e-5),M=v(x,(k+.63)/18,91e-5);i.rod(z,M,69e-5,76e-5,"binding",K(9993310,.69+.24*a()),3)}}}if(Le(i,16,m=>p(.5+g*.013,m),.00271,"pelt",3746078),!!d)for(let m=0;m<3;m++){const b=.207+.271*m,v=(x,k)=>p(.5+g*(.008+.073*x),b+(k-.5)*(.094-.029*x),.0116);if(i.patch("pelt",4009507,13,3,(x,k,z)=>z.copy(v(x,k))),Ot(i,v(.826,.5),.00339),Le(i,8,x=>v(x,.098),.00102,"binding",9004616),Le(i,8,x=>v(x,.936),.00102,"binding",9004616),g===1){const x=p(.5,b,.017);i.rod(y(-.012,x.y,x.z),y(.012,x.y,x.z),.0034,.0027,"gilt",10651484,8),i.frame(0,x.y,x.z,O(0,.2,1.57)).ring(0,0,0,.0046,.0063,.00136,"ironwork",7429455,10,4)}}}}for(const h of[-1,1]){const d=(f,p,u=0)=>{const g=h*(.492+.182*f),m=n[0](.5-.5*g,.844,.0068),b=n[1](.5+.5*g,.843,.0068),v=m.lerp(b,p),x=w(F*p);return v.z+=(p-.5)*(.002+x*.021+u),v.y+=(.065-.009*f)*x+u,v.x+=h*.002*x,v};i.patch("pelt",5783858,9,24,(f,p,u)=>u.copy(d(f,p)),.12,.346,(f,p)=>.691+.243*w(F*f));for(const f of[0,1]){Le(i,22,p=>d(f,p),.00328,"pelt",4665635),Le(i,22,p=>d(.088+.824*f,p,.0013),.00103,"binding",9925714),Le(i,8,p=>d(p,f),.00247,"pelt",7491641);for(const p of[.236,.764])Ot(i,d(p,.083+f*.834,.0032),.00348,8938565)}for(const f of[.249,.722]){const p=(u,g,m=0)=>{const b=.485*h,v=f+.143*(g-.5),x=n[0](.5-b,v,.006),k=n[1](.5+b,v,.006),z=x.lerp(k,u);return z.x+=h*(.011*w(F*u)+m),z};i.patch("pelt",3746078,14,4,(u,g,m)=>m.copy(p(u,g)),.142,.081);for(const u of[0,1])Le(i,14,g=>p(g,u,.0011),.00148,"pelt",8939339),Ot(i,p(.103+u*.793,.5,.0027))}}const c=new Bt([y(.087,.306,-.138),y(.069,.285,-.161),y(.038,.244,-.176),y(.007,.204,-.186),y(-.031,.16,-.176),y(-.076,.118,-.157),y(-.121,.077,-.133),y(-.152,.034,-.087),y(-.169,-.002,-.014)]),l=(h,d,f=0)=>{const p=c.getPointAt(d),u=c.getTangentAt(d),g=y(-S(-.034,-.161,p.x),0,-1+S(-.123,-.012,p.z)),m=y().crossVectors(u,g).normalize(),b=y().crossVectors(m,u).normalize();return p.addScaledVector(m,.039*(h-.5)).addScaledVector(b,f+.0024*w(F*h))};i.patch("hide",16051950,9,53,(h,d,f)=>f.copy(l(h,d)),.16,.62,(h,d)=>.67+.261*w(F*h));for(const h of[.017,.983]){Le(i,52,f=>l(h,f),.00218,"pelt",5849138);const d=h<.5?.097:.903;for(let f=0;f<46;f++)i.rod(l(d,(f+.088)/46,.0011),l(d,(f+.736)/46,.0011),87e-5,81e-5,"binding",11239773,3)}for(const h of[.206,.798])for(const d of[.157,.768])Ot(i,l(h,d),.00324,11374956)},i=>i.y<.107?["hip",.73*S(.107,0,i.y)]:[i.x<0?"capL":"capR",S(.081,.149,W(i.x))*S(.106,.177,i.y)])}function Hp(r,e){if(e===7)Gp(r);else if(e===8)for(const t of It)Ep(r,t);else if(e===9)for(const t of It)Bp(r,t);else if(e===10)for(const t of It)Vp(r,t);else return!1;return!0}const Nc=new Map;function Up(r){if(r<5)return;const e=new Fh("hero");if(!Cp(e,r)&&!Hp(e,r))return;const{g:t}=e.finish();return t.setAttribute("gesture",new z0(new Float32Array(t.attributes.position.count*4),4)),t}function Wp(r){const e=Nc.get(r);if(e)return e;const t=Up(bt.findIndex(s=>s.name===r));if(t)return Nc.set(r,t),t}class Op{selected=[];parts=[];detail=[];level(e){for(let t=0;t<this.parts.length;t++){const s=this.parts[t];s?.visible&&(s.geometry=this.detail[t][e])}}swing=0;speed=0;lift=0;rise=0;pendant=!1;set(e,t){const{model:s}=e;for(let o=0;o<6;o++){if(this.selected[o]===t[o])continue;const i=this.selected[o]=t[o],a=Wp(i);let n=this.parts[o];if(!a){n&&(n.visible=!1);continue}n||(n=this.parts[o]=new Wl(a,e.mat),n.bind(s.skeleton,s.bindMatrix),n.boundingSphere=s.boundingSphere,n.layers.enable(1),s.add(n));const c=bt.findIndex(l=>l.name===i);this.detail[o]=t2(`kit${c}`,a),n.geometry=a,n.name=i,n.visible=!0}this.pendant=t[5]==="青崖佩"}move(e,t){const{charm:s}=e.b;if(s){if(!this.pendant||t<=0||t>.13)this.swing=this.speed=this.rise=this.lift=0;else{const o=e.walk,i=R(e.turnSpeed,-5,5),a=w(e.step*6.283),n=R(.047*i+o*(.206*a+.089*q(e.animTime*4.13)),-.491,.491),c=S(.18,.91,o)*(.106+.084*q(e.step*12.566)),l=e.mood==="dodge"?.469*w(e.phase*3.142):0,h=.051+c+l+.057*H(0,-e.fallSpeed),d=Math.ceil(t*112),f=t/d;for(let p=0;p<d;p++)this.speed=ae(this.speed,(n-this.swing)*28,7.3,f),this.rise=ae(this.rise,(h-this.lift)*18,9.7,f),this.swing=R(this.swing+this.speed*f,-.56,.56),this.lift=R(this.lift+this.rise*f,.019,.758)}s.rotation.set(this.lift,.558,this.swing,"YXZ")}}}const Go=1.47,o2=2.946,Qc=y(),so=y(),Ic=y(),Np=y(0,1,0),i2=r=>r?.0326:.0288;function Qp(r,e=!1){return r.socket("handL",y(i2(e),-.082,.003))}class Ip{kind;time=0;cooldown=0;fading=0;interrupted=!1;extent=0;from=[O(0),O(0),O(0)];drawn=0;read=0;toss=0;get active(){return this.kind!==void 0&&!this.interrupted}get holding(){return this.active&&this.time>=Go&&this.time<o2}reset(){this.kind=void 0,this.cooldown=this.fading=this.time=this.extent=this.read=this.toss=0,this.interrupted=!1,this.drawn=0}observe(e,t,s){if(this.cooldown-=t,this.kind&&(s<=0&&(this.interrupted=!0),this.interrupted?this.fading+=t:this.time+=t,(this.fading>.206||this.time>4.31)&&(this.kind=void 0,this.extent=this.read=this.toss=0)),this.kind||this.cooldown>0||s<3.31||e.zone!=="surface")return;this.cooldown=1.33;const o=e.actor;so.copy(o.pos),so.y+=1.63;const i=e.world.c,n=e.weather>.32||e.snow>.33?5.7:1.63;if(i.cameraDistance(so,Np,n)<n-.15)return;so.y-=.261;const c=Ic.set(-.478,0,-.879).applyQuaternion(o.model.quaternion);i.cameraDistance(so,c,.865)<.78||(this.kind=e.weather>.32?"rain":e.snow>.33?"snow":e.fx.leaves.invite(),this.kind&&(this.time=this.fading=0,this.interrupted=!1,this.drawn=0,this.cooldown=26.7+3.7*q(o.animTime)))}begin(e){if(!this.kind)return;e||(this.interrupted=!0);const t=this.time,s=S(.204,0,this.fading);this.extent=S(.252,1.24,t)*S(3.997,3.173,t)*s,this.read=S(1.671,2.535,t)*S(3.382,2.622,t),this.toss=S(2.734,3.02,t)*S(3.602,3.06,t)}aim(e,t){if(!this.active)return;const s=this.time,o=S(.67,1.426,s),i=S(2.865,3.522,s),a=S(0,.272,s)*S(4.294,3.608,s),n=this.kind==="rain"?.041:.124,c=.312+.113*w(4.54*s)*(1-o)-.109*S(1.818,2.51,s)-n*i,l=L(.37,-.449,o)+.047*this.read+.229*i;return[L(e,c,a),L(t,l,a)]}torso(e){if(!this.extent)return;const{body:t,head:s}=e.b;t.rotation.y-=.159*this.extent,t.rotation.z+=.036*this.extent,t.rotation.x-=(.036+.075*this.read)*this.extent,s.rotation.y+=.122*this.extent,s.rotation.z-=.093*this.read*this.extent,s.rotation.x-=.067*this.extent}arm(e){if(!this.extent)return;const{upperL:t,foreL:s,handL:o}=e.b;if(this.interrupted){if(this.drawn&&!e.airborne&&e.mood==="idle"){const k=S(.193,0,this.fading);t.quaternion.slerp(this.from[0],k),t.quaternion.premultiply(O(0,0,-.279*w(F*k)*this.drawn)),s.quaternion.slerp(this.from[1],k),o.quaternion.slerp(this.from[2],k)}return}const i=this.time,a=this.read,n=this.toss,c=S(.31,1.223,i),l=S(3.04,3.959,i),h=this.extent,d=.026*S(1.413,1.692,i)*S(2.02,1.699,i);so.set(-.221+.078*a-.098*(1-c+l)-.117*n,1.325+.088*a-.26*(1-c+l)+.052*n-d+.008*w(4.31*i),-.516+.122*a+.197*(1-c+l)-.054*n);const f=-.169-.31*a+.197*n,p=1.57+.157*a-.081*(1-c)+.164*n-.323*l,u=1.516-.113*a-.591*(1-c)-.223*n-.895*l,g=O(p,f).multiply(O(0,u));Qc.copy(so).sub(Ic.set(i2(this.kind==="peach"),-.082,.003).applyQuaternion(g)),xn(e,!1,Qc,g,h,.195);const m=e.b.handL.quaternion,b=e.b.foreL.quaternion,v=Be(2*Math.atan2(m.y,m.w)),x=O(0,R(v,-2.165,2.165)*.88*h);b.multiply(x),m.premultiply(x.invert()),this.from[0].copy(t.quaternion),this.from[1].copy(s.quaternion),this.from[2].copy(o.quaternion),this.drawn=h,e.b.upperR.rotation.x-=h*(.128+.052*a),e.b.foreR.rotation.x+=.101*h}expression(e){if(!this.extent)return;const t=e.mat.uniforms,s=this.time,o=this.extent;t.uGrasp.value.y=L(t.uGrasp.value.y,.247+.088*this.read,o),t.uPresent.value.y=o*(.634-.203*this.read+.036*w(3.82*s)),t.uFace.value.x+=o*(.043+.063*this.read),t.uFace.value.z+=o*(.157-.256*this.read),t.uBlink.value=H(t.uBlink.value,o*.91*S(1.64,1.705,s)*S(1.827,1.725,s))}}const Ea=y(),qs=y();class Yp{palm=new Ip;watching;seen=0;wait=0;check=0;observed=!1;active=!1;attention=0;neck=0;gaze=0;elevation=0;eyes=0;glanceY=0;eyesY=0;loose=0;support=0;elapsed=0;side=1;age=0;reset(){this.palm.reset(),this.observed=this.active=!1,this.watching=void 0,this.seen=this.wait=this.check=this.attention=this.eyes=this.eyesY=0,this.neck=this.gaze=this.glanceY=this.elevation=this.loose=this.support=0,this.elapsed=this.age=0,this.side=1}person(e){if(e.zone!=="surface")return;const t=e.actor;let s=4.42,o;Ea.copy(t.pos),Ea.y+=1.64;for(const{a:i}of e.people.all){if(!i.model.visible||i.opacity<.6)continue;qs.copy(i.pos).sub(Ea),qs.y+=1.62*i.model.scale.y;const a=qs.length();if(a<.39||a>3.72||W(qs.y)>1.28)continue;const n=W(Be(Ue(qs.x,-qs.z)-t.yaw)),c=a+.83*n-(i===this.watching?.71:0);c>=s||n>1.33||(qs.multiplyScalar(1/a),!(e.world.c.cameraDistance(Ea,qs,a)<a-.27)&&(o=i,s=c))}return o}exhibit(e,t){this.observed=!0,this.age+=e;const s=this.age,o=-.29*R(t,-1,1)*S(1.67,.88,W(t))+.096*w(s*.695+.1)*w(s*.45);this.attention=1,this.eyes=ae(this.eyes,o,13,e),this.neck=ae(this.neck,this.eyes*.64,6,e),this.glanceY=.019*w(s*.563+.23),this.eyesY=this.glanceY+.021*q(s*1.14),this.elevation=.83*this.glanceY}observe(e,t){const{actor:s,battle:o,camera:i}=e;this.observed=!0;const a=!o.threatened&&!o.lock&&!o.current&&!s.sword&&!s.armed&&!s.airborne,n=a&&s.speed<2.34;if(this.check-=t,this.wait-=t,this.age+=t,!n||this.check<=0){this.check=n?.16:0;const m=n&&this.wait<=0?this.person(e):void 0;m!==this.watching&&(this.watching=m,this.seen=0)}const c=this.watching,l=Be(i.heading-s.yaw);let h=-R(.62*l,-.787,.787)*S(2.67,1.56,W(l)),d=R(i.pitch*.48,-.31,.258)*S(2.48,1.44,W(l));const f=this.age,p=S(.042,.22,W(w(.97*f)))*S(.15,.51,w(f*.67-.8));if(h+=.157*p*w(.97*f)*S(.92,.215,W(l)),d+=.041*q(1.45*f+.1)*p,c){this.seen+=t;const m=c.pos,b=m.x-s.pos.x,v=m.z-s.pos.z,x=Be(Ue(b,-v)-s.yaw),k=Ue(m.y-s.pos.y+1.63*(c.model.scale.y-1)-.025,oe(b,v)),z=S(1.64,1.12,W(x))*S(2.23,1.64,this.seen);h=L(h,-R(x,-1.08,1.08),z),d=L(d,R(k,-.37,.29),z),this.seen>2.24&&(this.wait=4.85+w(f*.37),this.watching=void 0)}this.palm.observe(e,t,a?this.elapsed:0);const u=this.palm.aim(h,d);u&&(h=u[0],d=u[1]);const g=a?S(3.21,.115,s.speed):0;this.attention=ae(this.attention,g,a?8:22,t),this.eyes=ae(this.eyes,h,25,t),this.eyesY=ae(this.eyesY,d,26,t),this.gaze=ae(this.gaze,this.eyes,8.35,t),this.neck=ae(this.neck,.81*this.gaze,12.56,t),this.glanceY=ae(this.glanceY,this.eyesY,9,t),this.elevation=ae(this.elevation,.88*this.glanceY,11,t)}begin(e,t){if(this.active=this.observed&&t>0,this.observed=!1,!this.active){this.age&&this.reset();return}const s=e.mood==="idle"&&!e.airborne&&!e.armed&&!e.sword&&!e.guard;s||(this.attention=0);const o=s&&!e.intent&&e.speed<.095;this.palm.begin(o),o?this.elapsed+=t:(this.elapsed=0,e.speed>.91&&(this.side=e.movement.progress<.5?1:-1));const i=this.elapsed,a=this.side*Math.tanh(3.7*q(.618*i-.53+.46*w(.534*i)));this.support=ae(this.support,a,3.36,t),this.loose=ae(this.loose,S(.134,.705,i),o?5.51:14.2,t),s||(this.loose=0)}posture(e){if(!this.active)return;const{b:t,animTime:s}=e,o=this.loose,i=o*this.support,a=this.neck*this.attention,n=this.elevation*this.attention,c=w(s*2.14+.205*w(s*.76));t.hip.position.x+=.042*i,t.hip.position.y-=o*(.0105+.0016*c),t.hip.position.z+=.006*i,t.hip.rotation.y-=.066*i-.046*a,t.hip.rotation.z+=.061*i,t.body.rotation.x+=.13*n+o*(.019+.014*c),t.body.rotation.y+=.119*a+.105*i,t.body.rotation.z-=.091*i+.019*a,t.neck.rotation.x+=.31*n-.009*o*c,t.neck.rotation.y+=.323*a,t.neck.rotation.z+=.008*a+.021*i,t.head.rotation.x+=.56*n+o*(-.034+.009*w(s*1.59)),t.head.rotation.y+=.512*a-.039*i,t.head.rotation.z+=.019*a-.017*i,this.palm.torso(e)}arms(e){if(!this.active)return;if(this.loose<.001){this.palm.arm(e);return}const{b:t,animTime:s}=e,o=this.loose,i=this.support;for(const a of[-1,1]){const n=a===1?"R":"L",c=.5+.5*a*i,l=.031*w(s*1.59+a*.71)+.014*q(s*2.371-.56*a),h=t[`upper${n}`],d=t[`fore${n}`],f=t[`hand${n}`];h.rotation.x+=o*(.002-.077*c+.067*i*a+l),h.rotation.y+=o*a*(.093+c*.109),h.rotation.z-=o*a*(.019-.043*c)-o*.011*i,d.rotation.x+=o*(.031+.169*c-.019*q(s*1.62+a)),d.rotation.z-=o*a*(.012-.033*c),f.rotation.x+=o*(.022-.094*c),f.rotation.y+=o*a*(.071-.232*c),f.rotation.z+=o*a*(.043+.093*c)}this.palm.arm(e)}expression(e){if(!this.active)return;const t=e.mat.uniforms,s=t.uFocus.value,o=this.age,i=this.attention,a=R((this.eyes-this.neck)*.042,-.012,.012),n=R((this.eyesY-this.elevation)*.038,-.008,.008);s.x=L(s.x,a+.081*s.x,i*.865),s.y=L(s.y,n+.086*s.y,i*.865),t.uGrasp.value.x+=this.loose*(.084+.064*this.support+.023*w(1.314*o)),t.uGrasp.value.y+=this.loose*(.112-.073*this.support+.027*q(1.11*o)),this.palm.expression(e)}}const an={walk:1.46,jog:3.64,sprint:6.75},$p=.896,a2=3.84,Li=6.99,Vi=18.41,Ba=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],Kp=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],_p=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],Xp=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],n2=y(1,0,0),k0=()=>new We,r2=(r,e)=>k0().setFromAxisAngle(r,e),Zp=new zo,w0=(r,e,t)=>k0().setFromEuler(Zp.set(r,e,t,"YXZ")),Yc=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),c2=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],u1=r=>a2*$e(c2,r,6),Jp=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],eu=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],tu=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],m1=oe(.43,.019),l2=oe(.424,.019),h2=m1+l2-47e-5,su=r2(n2,-Math.atan2(.019,.43)),ou=r2(n2,Math.atan2(.019,.424)),iu=new Qt,g1=y(),pr=y(),b1=y(),N0=y(),ur=y(),Gs=y(),mr=y(),nn=k0(),gr=k0(),br=k0();function $c(r,e,t){return pr.subVectors(e,t).normalize(),b1.crossVectors(g1,pr).normalize(),r.setFromRotationMatrix(iu.makeBasis(g1,pr,b1))}function Kc(r){const e=1-2*(r.x*r.x+r.z*r.z),t=2*(r.y*r.z-r.w*r.x);return H(.102*e-.066*t,.103*e+.079*t,.101*e+.151*t,.094*e+.181*t,.091*e+.192*t)}class Sn{constructor(e,t=dt(e)){this.s=e,this.d=t}s;d;goal=y();orient=k0();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],a=e[`foot${s}`];Gs.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),N0.subVectors(this.goal,Gs);const n=R(N0.length(),.156,h2);N0.normalize(),ur.copy(this.pole).addScaledVector(N0,-this.pole.dot(N0)).normalize(),g1.crossVectors(N0,ur).normalize();const c=(n*n+m1**2-l2**2)/(2*n),l=it(H(0,m1**2-c*c));mr.copy(Gs).addScaledVector(N0,c).addScaledVector(ur,l),$c(nn,Gs,mr).multiply(su),$c(gr,mr,this.goal).multiply(ou),o.quaternion.slerp(br.copy(e.hip.quaternion).invert().multiply(nn),t),i.quaternion.slerp(br.copy(nn).invert().multiply(gr),t),a.quaternion.slerp(br.copy(gr).invert().multiply(this.orient),t)}}const au=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],nu=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],ru=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function cu(r,e,t,s,o,i,a,n){const{d:c}=i,l=Zt(1+e+(c>0?0:.5)),h=L(L(.614,.309,t),.206,s),d=R((l-h)/(1-h)),f=d>0,p=l/h,u=n*h,g=L(.432,.342,t)-.026*s,m=be=>L(L($e(au,d,be),$e(nu,d,be),t),$e(ru,d,be),s),b=m(1);let v=f?g-1+b:g-p,x=f?m(3):L(L(.225,.076,t),-.052,s)*S(.29,0,p)-L(L(.85,.959,t),1.1,s)*S(L(.65,.43,t),1,p);const k=J(1,W(r.dirX)),z=r.dirX,M=r.dirZ;i.stepWeight=ae(i.stepWeight,S(.038,.324,r.speed),7.2,o);const j=H(r.walk,i.stepWeight),T=.135+a*.101,A=.083-.032*t-.007*s+.038*k+.096*a,D=w(d*F)*(.027+k*.052),C=u*j,E=v*C;let V=c*L(T,A+D,j)+z*E,B=c*(.061+.134*a)*(1-j)-M*E;const $=m(2)*j,X=w(r.yaw),_=q(r.yaw),se=!f&&j>.24&&!r.airborne;let P=-c*(.104+.14*a)-.47*z*(.72+.28*M)*j;const U=i.on&&se,N=r.pos.x+_*V-X*B,Q=r.pos.z+X*V+_*B;if(U){const be=i.wx-N,le=i.wz-Q,ke=oe(be,le),ve=(1-S(.282,.512,ke))*S(.122,.276,j)*S(1.07,.895,p);V+=(be*_+le*X)*ve,B+=(le*_-be*X)*ve,P+=R(Be(i.lockAngle+r.yaw-i.lockYaw-P),-.893,.893)*ve}const te=se&&!i.on&&(r.drive<-.2?l>h*.36:l<h*.64);se&&!U&&(i.wx=N,i.wz=Q,i.lockYaw=r.yaw,i.lockAngle=P),i.planted=te,i.on=se,i.phase=l,x*=j*(1-k*.61);const Y=x>0?.064:-.182,I=.102*w(x)+Y*(1-q(x));V+=I*w(P),B+=I*q(P);const ce=r.floor;let Z=0,ee=0;if(ce){const be=r.pos.x+_*V-X*B,le=r.pos.z+X*V+_*B,ke=r.yaw-P,Me=w(ke),ve=q(ke),he=ce(be,le)-r.pos.y,fe=R(ce(be+Me*.181,le-ve*.181)-r.pos.y,-.24,.32),Ve=R(ce(be-Me*.071,le+ve*.071)-r.pos.y,-.24,.32),Ce=R(H(he,fe*.28+Ve*.72),-.235,.27);i.level=o===0?Ce:ae(i.level,Ce,f?20:48,o),Z=R(Math.atan2(fe-Ve,.252),-.41,.43),ee=R((ce(be+ve*.056,le+Me*.056)-ce(be-ve*.056,le-Me*.056))*7,-.29,.29)}const ge=1-.76*w(d*F),pe=.105*q(x)+Y*w(x)+$+i.level+.012*j*w(d*F);i.toe=x,i.goal.set(V,pe,B),i.orient.copy(w0(x+Z*ge,P,ee*ge)),i.pole.set(c*(.154+.25*a)+z*.65,-.02,-1).normalize()}const _c=(r,e,t)=>L(L(1.548*R(.19+.81*r/an.walk,.24,1),2.38,e),3.68,t),lu=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],hu=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],du=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],Xc=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class fu{repose=new Yp;feet=[new Sn("L"),new Sn("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[k0(),k0()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.repose.reset(),this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.pivotShift=this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Be(this.endYaw-this.startYaw)*S(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const a=Gs.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),n=i.goal.x-s.position.x-a.x,c=i.goal.z-s.position.z-a.z,l=i.goal.y+it(H(.045,h2**2-n*n-c*c))-a.y;(i.on||i.toe>-.57)&&(o=J(o,l))}s.position.y=L(s.position.y,H(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=w(e.yaw),i=q(e.yaw),a=e.pos.x-this.brakingPos.x,n=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,d=c===this.stopFirst,f=d?R(this.coasting/.161):R((this.coasting-.142)/.166),p=S(0,1,f),u=this.plantedPos[c],g=h*(.135+s*.101),m=h*(.061+.134*s),b=e.pos.x+i*g-o*m,v=e.pos.z+o*g+i*m,x=e.floor?R(e.floor(b,v)-e.pos.y,-.24,.246):0,k=oe(g-u.x,m-u.z),z=w(f*F)*R(k*.36,.026,.104);l.goal.set(L(u.x-a*i-n*o,g,p),L(u.y-e.pos.y+this.brakingPos.y,.105+x,p)+z,L(u.z+a*o-n*i,m,p)),l.orient.copy(this.plantedRot[c]).slerp(w0(0,-h*(.104+.14*s),0),p),l.on=f<.01,l.planted=!1,l.toe=0,f===1&&this.coasting-t<(d?.161:.308)&&k>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;shoulderPhase=0;incoming=0;pivotShift=0;beforeYaw=0;stepOrigin=[y(),y()];stepRot=[k0(),k0()];pivotGap=0;heelPivot=!1;hipStart=.945;pivotTime=0;pivotPoint=y();steer(e,t,s,o){let i=Be(t-e.yaw);if(W(i)>3.07){if(W(this.yawRate)>.62)i*this.yawRate<0&&(i-=G*Math.sign(i));else if(W(i)>3.122&&!s&&e.speed>.34&&!e.airborne&&e.mood==="idle"){e.b.footL.getWorldPosition(Gs),e.b.footR.getWorldPosition(N0);const p=N0.sub(Gs),u=p.z*q(e.yaw)-p.x*w(e.yaw);W(u)>.069&&u*i<0&&(i-=G*Math.sign(i))}}const a=W(i),n=s?17.7:e.airborne?10.6:14.8,c=s?24:e.airborne?12:17.9,l=s?72:53,h=R(i*c,-n,n),d=i*this.yawRate<=0?0:this.yawRate,f=h*o+(d-h)*(1-Math.exp(-l*o))/l;if(this.yawRate=W(f)>=a?0:ae(d,h,l,o),!e.airborne&&e.mood==="idle"&&a>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&i*this.windup<0)){const p=S(2.56,6.7,e.speed),u=S(.917,3.14,a);this.duration=L(.156+.071*u,.099+.08*u*u,p),this.hipStart=e.b.hip.position.y,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=i;for(let A=0;A<2;A++){const D=e.b["foot"+this.feet[A].s];D.getWorldPosition(this.stepOrigin[A]),D.getWorldQuaternion(this.stepRot[A])}const[g,m]=this.feet,b=g.phase>.64&&g.phase>=m.phase,v=!g.on&&!m.on;this.pivot=g.on!==m.on?g.on?0:1:v&&e.speed>1.64?b?0:1:W(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:i>0?0:1;const x=this.stepOrigin[this.pivot],k=this.stepRot[this.pivot],z=e.floor?.(x.x,x.z)??e.pos.y;this.pivotGap=R(x.y-Kc(k)-z,0,.29);const M=w(e.yaw)*(x.x-e.pos.x)-q(e.yaw)*(x.z-e.pos.z);if(this.heelPivot=this.pivotGap<.067&&M>.13&&this.feet[this.pivot].toe>-.017,this.pivotTime=R(.011+this.pivotGap*.309,.012,.067),this.pivotPoint.copy(x),this.pivotGap>.012){const A=S(.012,.128,this.pivotGap),D=this.feet[this.pivot].d,C=S(0,1,D*i),E=R(.059*e.speed,.104,.292)*(1-.55*C),V=D*(.099+.054*C);this.pivotPoint.x=L(x.x,e.pos.x+E*w(e.yaw)+V*q(e.yaw),A),this.pivotPoint.z=L(x.z,e.pos.z-E*q(e.yaw)+V*w(e.yaw),A)}const j=this.pivot===0?.5:0;this.contactPhase=j+.5;const T=Zt(this.cycle-j+1);this.startPhase=j+R(T>.5?T-1:T,-.04,.257),this.incoming=this.cycle,this.shoulderPhase=j+(T>.861?T-1:T)}return e.yaw+Math.sign(i)*J(a,W(f))}pivotStep(e,t){const{yaw:s}=e,o=t.s==="L"?0:1,i=this.pivot===o,a=this.stepOrigin[o],n=Be(s-this.beforeYaw),c=i?S(0,this.pivotTime,this.turnClock):0,l=L(a.x,this.pivotPoint.x,c)-e.pos.x,h=L(a.z,this.pivotPoint.z,c)-e.pos.z,d=l*q(s)+h*w(s),f=h*q(s)-l*w(s),p=this.turnClock/this.duration,u=R((this.pivotTime+.0334)/this.duration,.449,.711),g=i?H(S(u,1.22,p),S(.382,.659,oe(l,h))*S(u,.961,p)):S(0,1,p);if(g>=1)return;const m=w(F*g),b=nn.copy(w0(0,s,0)).multiply(this.stepRot[o]),v=R(W(n)*.46,0,.54),x=i&&this.heelPivot,k=i?S(.16,.87,W(n))*v*(1-g)*(x?-.29:1):0,z=n-R(n,-.641,.641),M=x?.065:-.154,j=Gs.set(0,-.101,M).applyQuaternion(b);b.premultiply(w0(0,-z,0)).multiply(w0(-k,0,0)),j.sub(b1.set(0,-.101,M).applyQuaternion(b)),j.add(N0.set(d,a.y-e.pos.y,f));const T=t.d*j.x;if(T<.039&&(j.x+=t.d*(.039-T)*S(.22,.91,W(n))*S(.01,.42,g)),!i){const A=R(this.windup-n,-F,F),D=1-S(.48,.982,p),C=R(.297+(this.duration-this.turnClock)*H(1.6,e.speed),.2,1.04),E=t.d*(.064+.041*(1-this.gait)),V=w(A)*C+E*q(A),B=E*w(A)-C*q(A);t.goal.x=L(t.goal.x,V,D),t.goal.z=L(t.goal.z,B,D),t.goal.y=L(t.goal.y,.126+.045*w(F*p),D),t.orient.slerp(w0(-.137,-.39*A-.105*t.d,0),D)}if(t.goal.lerp(j,1-g),i){const A=e.floor?R(e.floor(e.pos.x+l,e.pos.z+h)-e.pos.y,-.216,.224):0,D=Kc(b)+A+.002+this.pivotGap*(1-c);t.goal.y=L(D,t.goal.y,g)}t.goal.y+=m*(i?.036:.084),t.goal.x+=m*.048*t.d,t.orient.slerp(b,1-g),t.toe=-k,t.planted=!1,t.on=i&&g===0&&c>=.999}separateSteps(e,t){const s=this.feet[this.pivot],o=this.feet[1-this.pivot],i=s.goal.x*s.d,a=o.d,n=.148+.026*w(F*e),c=R(n-i,.056,.345),l=a*o.goal.x,h=S(0,.238,e)*S(1,.834,e),d=H(0,c-l),f=s.d*R(i-.069,-.116,0)*h*.67;this.pivotShift+=R(f-this.pivotShift,-1.02*t,1.02*t),d>0&&(o.goal.x+=a*d*h,o.goal.y+=J(.034,d*.14)*h);for(const p of this.feet){const u=H(0,.076-p.goal.x*p.d);p.pole.x=L(p.pole.x,p.d*(.216+J(.625,2.06*u)),h),p.pole.normalize()}}sway(e,t,s,o){const{b:i,speed:a,animTime:n,turnSpeed:c}=e,l=e.walk,h=this.turnClock/H(.001,this.duration),d=h<1?Zt(L(this.shoulderPhase,this.contactPhase,h)):this.cycle,f=this.gait,p=this.run,u=_c(a,f,p),g=Zt(d*2)*.5,m=q(d*G),b=w(d*G+.289),v=w(n*2.38),x=l*(1-o*.72),k=h,z=k<1.23,M=z?w(F*R(k/1.23)):0,j=R(this.windup/F,-1,1)*M,T=z?1:e.dirZ*(e.drive<-.2?-1:1),A=e.dirX,D=.962+.003*v-.069*s-.045*o,C=L(L($e(lu,g,1),$e(hu,g,1),f),$e(du,g,1),p),E=l*(.154-.043*f)*q(d*G+.211)*T-s*.123-.16*A*l,V=l*b*(.042-.026*f),B=l*w(d*G+.517)*(.043+.003*f),$=.22*this.kick+.019*s*l+.031*o*l;let X=L(D,C-.034*s-.021*o,l)-$;if(X-=this.flight*.141+.081*M,z){const te=L(this.hipStart,.898-.037*f-.025*p,S(0,.093,this.turnClock));X=L(te,X,S(.352,1.16,k))}i.hip.position.set(V+.007*w(n*1.2)*(1-l),X,-.039*this.lean),i.hip.rotation.set(-.019*l-.046*l*f,E,B);const _=T*(.028+.175*f+.13*p)*l,se=q(G*2*d-.65),P=-.18*this.lateral*l,U=S(.031,.233,this.turnClock),N=L(q(this.incoming*G-.336),q(d*G-.336),U),Q=-T*(.215+.076*f+.038*p)*N*x;i.body.rotation.set(-.031-.008*v-_-.117*this.lean-.16*this.flight+.018*se*l,Q+.129*s-.24*o+.081*A*l-.193*j,P-.8*B-.038*s-.026*m*l),i.neck.rotation.set(.19*_,.35*e.look-.29*(E+Q)-.079*j,-.11*P),i.head.rotation.set(.59*_+.051*this.lean+e.tilt+.013*w(n*1.8)+.071*p*l,.65*e.look-.556*(E+Q)+.025*q(n*.813)-.046*c-.115*j,-.407*P+.014*m*l),this.repose.posture(e);for(const te of this.feet)cu(e,this.cycle,f,p,t,te,s,u),z&&!this.braking&&this.pivotStep(e,te),e.floor&&!this.braking&&te.planted&&l>.227&&a>.185&&this.footTick<=0&&(this.contacts.push(te.s),this.footTick=.14);z&&!this.braking?this.separateSteps(R(k),t):this.pivotShift=ae(this.pivotShift,0,31,t),i.hip.position.x+=this.pivotShift,this.stop(e,t,s),this.brace(e,1);for(const te of this.feet){const Y=te.s,I=te.d,ce=Zt(1+d+(I>0?0:.5)),Z=I>0,ee=Zt(1+this.incoming+(I>0?0:.5)),ge=L($e(Xc,ee,1),$e(Xc,ce,1),U)*T,pe=L(w((ee-.056)*G),w((ce-.056)*G),U),be=w(1.113*n+I*.67),le=-.186+.018*q(2.41*n+.61*I)+.017*be,ke=.304+.027*w(n*2.32-.26*I)+.039*I+.021*be,Me=Z?s:o*.64,ve=l*(1-.83*Me)*(1-o*.79),he=.293+.072*ge+.062*pe+f*(.957+.144*ge+.069*pe)+.131*p,fe=-.13+.171*f+ge*(.3+.404*f+.161*p)+.093*p,Ve=L(ke,he,ve),Ce=.077*I+.016*l*pe+I*f*(-.106+.082*H(0,ge)-.086*p)*l,ze=I*(.239+.013*v+.039*l+.048*l*f-.044*l*ge),we=i[`upper${Y}`],Fe=i[`fore${Y}`],De=i[`hand${Y}`],me=1-H(o,Me);we.quaternion.slerp(w0(L(le,fe,ve),Ce,ze),me),Fe.quaternion.slerp(w0(Ve,I*L(-.095,.062,ve),I*((.055+.034*p)*f*ve-.039)),me),De.quaternion.slerp(w0(-.044+.121*pe*l+.045*be*(1-l),I*L(-.197,.17,l),-I*L(.144,.06,l)),me)}this.repose.arms(e)}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:o,fallSpeed:i}=e;if(this.previous!=="jump"){const[M,j]=this.feet;this.leadLeg=M.on!==j.on?M.on?1:-1:W(M.goal.y-j.goal.y)>.061?M.goal.y>j.goal.y?-1:1:e.walk>.31?M.goal.z>j.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const a=this.leadLeg,n=S(.08,4.6,e.speed),c=.129+.213*n,l=e.pos.x+w(e.yaw)*c,h=e.pos.z-q(e.yaw)*c,d=e.floor?.(l,h)??e.pos.y,f=H(0,e.pos.y-d),p=(i+it(i*i+2*Vi*f))/Vi,u=R(1-p*Vi/Li);i<0&&(this.descent=R(H(this.descent,u),0,this.descent+t*6));const g=i>0?.5*(1-R(i/Li)):.5+.5*this.descent,m=M=>$e(Ba,g,M),b=a*(.048+m(3)*.31),v=m(2)*(.67+.4*n),x=a*m(3)*(.83+.26*n),k=-.08*a*w(F*g)-.057*this.lateral,z=q(e.animTime*8);o.hip.position.set(.017*a*w(G*g),m(1),-.028*n),o.hip.rotation.set(-.066*w(F*g),b,k*.58),o.body.rotation.set(v,-x,k*.42),o.neck.rotation.set(-.21*v,.28*(x-b),-.24*k),o.head.rotation.set(-.49*v-.083*S(.42,.763,g)+.042*z,.61*(x-b),-.56*k);for(const M of this.feet){const{s:j,d:T}=M,A=a===T,D=A?Kp:_p,C=Z=>$e(D,g,Z),E=C(2)*(.56+.57*n),V=S(.793,1,g)*(1-n),B=L(E,A?.113:-.131,V),$=L(C(3),A?.066:-.247,V),X=L(C(1),A?.109:.159,V),_=w(F*g);M.goal.set(T*(C(4)+.043*(1-n)+.037*s)+.072*e.side*_,X,-B),M.orient.copy(w0($,-T*(.192+.197*_),.109*T*_)),M.pole.set(T*(.213+.133*_),0,-1).normalize(),M.on=M.planted=!1,M.toe=$,M.solve(o,1);const se=T===1?s:0,P=R(g-(A?.032:.014)),U=$e(Ba,P,4),N=(A?-U*.857:U)-.131,Q=A?.324+.226*_:$e(Ba,P,5),te=$e(Ba,P,6)+.089*a*T,Y=o[`upper${j}`],I=o[`fore${j}`],ce=o[`hand${j}`];Y.rotation.set(L(N,N*.39-.059,se),T*(.144+.179*_),T*L(te,.5+.33*_,se),"YXZ"),I.rotation.set(L(Q,.46+_*.29,se),.11*T,-T*(.079+.16*_)),ce.rotation.set(-.152+N*.201,T*(.049+.247*_),-.198*T)}this.landingForce=R((1.7-i)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:o,sword:i}=e,a=this.evadeLead,n=x=>$e(c2,o,x),c=S(0,.206,o)*S(.951,.461,o),l=Be(this.evadeYaw-this.evadeFacing),h=w(l),d=q(l),f=R(.81*h+a*.47,-1,1),p=n(2)+.04,u=W(d),g=S(-.12,-.71,d),m=x=>L($e(Jp,o,x),$e(eu,o,x),g),b=n(1);s.hip.position.set(n(5)*a,b-.029*Number(i),0),s.hip.rotation.set(-.072*c,.134*a*c-.43*h*c,f*.09*c),s.body.rotation.set(-.046+p*(.61+.39*d)+.083*c*g,n(3)*a-.26*h*c,n(4)*a-h*.68*c),s.neck.rotation.set(-p*.25*d,.04*a+.094*h*c,h*c*.24),s.head.rotation.set(-p*(.37+.15*d)-.086*c,-.48*a*n(3)-.209*h*c,-.42*n(4)*a+h*c*.21);const v=m(7);for(const x of this.feet){const{s:k,d:z}=x,M=z===a,j=M?1:4,T=m(j+2),A=m(j),D=-z*.16-h*.45*c;let C=z*v*(1-.6*W(h)*c)+h*A,E=-L(d,1,g)*A+.107*h*z*c;const V=M?S(.395,.476,o)*S(.783,.629,o):0;if(V>0){const te=L(.29,-.21,g),Y=z*L(.237,.209,g)*(1-.6*W(h)),I=a2-u1(o);C=L(C,Y+h*(te+I),V),E=L(E,-L(d,1,g)*te-d*I+.107*h*z,V)}const B=T*u,$=V*(.102*w(B)+(T<0?-.183:.064)*(1-q(B)));C+=$*w(D),E+=$*q(D);const X=q(e.yaw)*C-w(e.yaw)*E,_=w(e.yaw)*C+q(e.yaw)*E;let se=0;e.floor&&(se=R(e.floor(e.pos.x+X,e.pos.z+_)-e.pos.y,-.22,.241)),x.level=ae(x.level,se,26,t),x.toe=T;const P=.105*q(B)+(T<0?-.181:.064)*w(B)+m(j+1);x.goal.set(C,P+x.level,E),x.orient.copy(w0(T*u,D,.02*z)),x.pole.set(z*.214+h*.57,0,-1),x.on=M&&o>=.476&&o<=.629;const U=M?4:1,N=te=>$e(tu,o,U+te),Q=z>0&&i;s[`upper${k}`].rotation.set(Q?-.285-.32*c:L(N(0),.369+.437*Number(M),g*c),z*(M?-.245:.276)*c,z*(Q?.42+.1*c:N(1))),s[`fore${k}`].rotation.set(Q?.594-.22*c:L(N(2),.68+.5*+!M,g*c),z*.21*c,-z*.138*c),s[`hand${k}`].rotation.set(-.15*c,z*.22*c,.083*z)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=q(s),i=w(s);for(let a=0;a<2;a++){const n=this.feet[a];n.on=!1;const c=n.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[a]=R(Be(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[a].set(R(o*h.x+i*h.z,-.33,.33),R(h.y,.08,.29),R(-i*h.x+o*h.z,-.41,.41)),this.cutIn[a].x*n.d<.04&&(this.cutIn[a].x=n.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*w(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*q(this.cutBearing);s+.01<J(this.cutRange,t)&&(this.cutRange=H(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:a,phase:n}=e,c=w(i),l=q(i),h=a==="wheel"||a==="burst",d=a==="lunge"||a==="riposte",f=a==="heavy"||a==="finish",p=this.cutBearing,u=H(0,(e.pos.x-this.cutOrigin.x)*w(p)-(e.pos.z-this.cutOrigin.z)*q(p)),g=e.charge>0,m=g?0:this.cutRange,b=m,v=g?0:J(m,u),x=S(.17,1.34,b),k=d?S(.8,1.89,b):0,z=f?.478:h?.51:d?.454:.359,M=S(.078,z,n)*S(.93,z+.071,n),j=S(.626,.976,n),T=S(.013,.244,n),A=h?G*S(.17,.79,n):0,D=.052*w(F*T)+.03*M+.063*x*M;o.hip.position.y-=D,o.hip.position.x+=(-.063*M+.026*T)*(1-j),o.hip.position.z+=.076*w(F*T)-.069*M,o.hip.rotation.z+=.059*M;for(let C=0;C<2;C++){const E=this.feet[C],V=E.d,B=V<0,$=B?f?.232:.022:L(z-.018-.048*x,.164,k),X=B?z:L(f?.802:.734,.682,x),_=g?0:R((n-$)/(X-$)),se=w(F*_),P=S(0,1,_),U=this.cutIn[C],N=V*L(.135,.236,s),Q=V*L(.061,.195,s),te=V*(.224+.098*x),Y=V*(.248+.041*x),I=B?S(f?.805:h?.802:.734,.985,n):0,ce=w(F*I);let Z=L(U.x,(B?Y:N)+se*V*.042,P),ee=L(U.z,(B?te:Q)-b,P)+v,ge=(B?.067+.063*x:.041+.033*x)*se,pe=(B?-.158:-.565)*se;const be=this.cutAngle[C];let le=be+Be((B?.126:-.244)-be)*P;if(!B&&!g){const Fe=f?.268:.079;pe-=S(Fe,Fe+.127,n)*S(Fe+.413,Fe+.15,n)*(.26+.311*x)}if(k>0){const Fe=S(.147,.277,n)*S(B?z:.562,B?.321:.409,n);ee=L(ee,B?-.495:.514,Fe*k),ge+=(B?.035:.136)*Fe*k,pe-=Fe*k*(B?.061:.394)}if(h){const Fe=S(.12,.298,n)*S(.803,.632,n),De=A+V*.29;Z=L(Z,V*.248*q(De),Fe),ee=L(ee,-V*.26*w(De),Fe),le+=A,ge=B?.109*se:.095*w(F*S(.429,.798,n))}Z=L(Z,N,I),ee=L(R(ee,-.605,.609),Q,I),le=L(le,-V*.244+(h?G:0),I),ge+=(.035+.022*x)*ce,pe-=.236*ce;const ke=g?0:Be(i-p),Me=Z,ve=ee;Z=Me*q(ke)+ve*w(ke),ee=ve*q(ke)-Me*w(ke),le+=ke;const he=!h&&(g||n<=$||n>=X&&(I<=0||I>=1));if(he&&E.on){const Fe=E.wx-e.pos.x,De=E.wz-e.pos.z,me=l*Fe+c*De,ye=l*De-c*Fe;oe(me-Z,ye-ee)<.265&&(Z=me,ee=ye,le=i-E.lockYaw)}else he&&(E.wx=e.pos.x+l*Z-c*ee,E.wz=e.pos.z+c*Z+l*ee,E.lockYaw=i-le,E.lockAngle=0);const fe=.102*w(pe)-.18*(1-q(pe));Z+=fe*w(le),ee+=fe*q(le);const Ve=e.floor,Ce=c,ze=l,we=Ve?R(Ve(e.pos.x+ze*Z-Ce*ee,e.pos.z+Ce*Z+ze*ee)-e.pos.y,-.235,.241):0;E.level=ae(E.level,we,48,t),E.goal.set(Z,.105*q(pe)-.18*w(pe)+ge+E.level+(1-T)*H(0,U.y-.105),ee),E.orient.copy(w0(pe,le,0)),E.pole.set(-w(le)+.059*V,0,-q(le)).normalize(),E.on=he,E.planted=!1,E.toe=pe,B&&this.previousTime<X&&n>=X&&this.footTick<=0&&b>.158&&(this.contacts.push(E.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:a}=t,n=e.s,c=s[`thigh${n}`],l=s[`shin${n}`],h=s[`foot${n}`],d=s.hip.quaternion.clone(),f=c.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(c.quaternion);const p=l.position.clone().applyQuaternion(d).add(f);d.multiply(l.quaternion);const u=h.position.clone().applyQuaternion(d).add(p);d.multiply(h.quaternion);const g=w(o),m=q(o);let b=-1;const v=(k,z)=>{const M=y(0,z,k).applyQuaternion(d).add(u),j=a?R(a(i.x+m*M.x-g*M.z,i.z+g*M.x+m*M.z)-i.y,-.26,.26):0;b=H(b,j-M.y)};if(v(.064,-.102),v(-.071,-.103),v(-.181,-.094),b<=3e-4)return;e.goal.copy(u),e.goal.y+=b+.001,e.orient.copy(d),e.pole.subVectors(p,f).normalize();const x=u.clone().sub(f).normalize();W(e.pole.dot(x))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:o}=e,i=e.walk,a=e.mood==="dodge",n=a?S(0,.24,e.phase)*S(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),c=q(s*3.93)+.47*w(s*5.19),l=R(o,-4,4);t.strap.rotation.set(.019+.483*H(0,q(G*this.cycle+.29)*i)+.021*w(s*4.12)+.58*Number(a)*n,.056*l+.061*c,-.039+.115*i*w(this.cycle*G)),t.knot.rotation.set(-.082-.73*n+.061*c+.137*i*w(this.cycle*G*2),.139*w(2.91*s)-.071*l,.077*w(s*2.07)+.13*i*w(this.cycle*G)),t.knotEnd.rotation.set(.27*q(s*4.01+.91)*(.47+.82*n)+.13*i*q(this.cycle*G*2),l*.137,.116*w(2.19*s+.63))}apply(e,t,s,o){this.repose.begin(e,t);const{b:i,speed:a,airborne:n,mood:c,phase:l}=e,h=oe(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(z=>z.reset()),e.floor&&a>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>a&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let z=0;z<2;z++)this.plantedPos[z].copy(this.feet[z].goal),this.plantedRot[z].copy(this.feet[z].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||n||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=H(0,this.footTick-t);const f=c==="idle",p=c==="dodge",u=f&&!n;this.turnClock=u&&!this.braking?this.turnClock+t:1,!u&&!n&&(this.yawRate=0);const g=S(1.57,3.25,a),m=S(3.72,6.64,a);this.gait=ae(this.gait,g,24,t),this.run=ae(this.run,m,15,t),this.lateral=ae(this.lateral,R(e.turnSpeed*a*.054,-1,1),11,t),this.lean=ae(this.lean,R((a-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-a>.8&&u&&(this.kick=J(.23,this.kick+.043)),this.lastSpeed=a,this.kick*=Math.exp(-t*15);const b=this.previous==="jump"&&!n;if(n||(b?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*$e(Xp,this.landingTime,1)),n)this.jump(e,t,s),this.ribbons(e),i.knot.rotation.x+=.27*R(e.fallSpeed/Li,-1,1),i.knotEnd.rotation.x+=.31*R(e.fallSpeed/Li,-1,1);else if(u){this.previous!=="idle"&&this.feet.forEach(T=>T.on=!1);const z=_c(a,this.gait,this.run),M=e.drive<-.2?-1:1,j=d>0||e.floor?d:t*a;if(this.turnClock<.24&&(this.incoming=Zt(this.incoming+j/z)),b)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const T=this.turnClock/this.duration;this.cycle=Zt(1+L(this.startPhase,this.contactPhase,T)),e.dirX*=Math.exp(-t*16),e.dirZ=ae(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=Zt(this.contactPhase):this.cycle=Zt(this.cycle+M*j/z+1);a<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.ribbons(e)}else if(p)this.evade(e,t),this.ribbons(e);else if(Yc.has(c)&&!n){if(e.charge>0&&e.speed>.04){const z=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],M=z.map(j=>j.quaternion.clone());this.cycle=Zt(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,o),z.forEach((j,T)=>j.quaternion.copy(M[T]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const z of this.feet)z.on=!1;const v=n?"jump":c;if(this.previous!==v||p&&this.previousTime>l){for(const z of this.store)z.start.copy(z.pos),z.rotation.copy(z.q);this.blend=p?.079:this.previous==="dodge"?u?.202:.143:v==="jump"?.112:b?.106:u?.147:.089,this.transition=this.blend}if(this.previous=v,this.previousTime=l,this.store.length===0){const z=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=z.map(M=>({bone:i[M],pos:y(),q:k0(),start:y(),rotation:k0()})),this.blend=0}this.blend=H(0,this.blend-t);const x=this.blend>0&&t>0?S(0,this.transition,this.blend):0;for(const{bone:z,start:M,rotation:j}of this.store)x>0&&(z.position.lerp(M,x),z.quaternion.slerp(j,x));const k=!n&&v!=="rest"&&v!=="death";if(k&&x>0&&(Yc.has(v)||u))for(const z of this.feet)z.on&&z.solve(i,1);if(k&&(x>0||!u||this.braking||this.turnClock<1.24*this.duration))for(const z of this.feet)this.clearGround(z,e);for(const{bone:z,q:M,pos:j}of this.store)j.copy(z.position),M.copy(z.quaternion)}}const vr=new Map;function pu(r){if(!vr.has(r)){const e=pp(r);mp(e),vr.set(r,e.finish())}return vr.get(r)}const yr=new We,zi=new We,Ri=y(0,-1,0),Va=(r,e)=>{const t=new We().setFromUnitVectors(Ri,e.normalize());return r.quaternion.copy(t),t},oo=y(),uu=r=>Math.acos(R(r,-1,1));class na{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:a,mat:n}=Gd(e,t,pu(s),Ff(s),o);this.model=i,this.b=a,this.mat=n,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?1.03:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(c*(s==="smith"?1.12:s==="vendor"||s==="elder"?.92:s==="stranger"?1.063:1),c,c),s==="hero"&&(this.drape=new ep),(t===e.root||!(t instanceof Di))&&qp(e,i,s,s==="hero"?l=>this.kit?.level(l):void 0),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new fu;carry=new Mp;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;kit;drape;parentRot=new We;equipment(e,t="old"){const s=this.mat.uniforms;this.role==="hero"&&(this.kit??=new Op).set(this,e),s.uRiver.value=t==="river"?1:0,s.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),s.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=R(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.copy(Wt)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const n of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(n.quaternion);const a=oo.set(w(e)*q(t),w(t),-q(e)*q(t));yr.setFromUnitVectors(Ri,a),zi.setFromAxisAngle(Ri,s),o.weapon.quaternion.copy(i.invert()).multiply(yr).multiply(zi)}o.tassel.rotation.set(.056*q(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*w(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=w(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-F*.5),e.tassel.rotation.set(0,.04*w(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of It){const a=dt(i),n=Va(e[`thigh${i}`],y(.348*a,-.041,-.247)),c=Va(e[`shin${i}`],y(-.405*a,-.019,a>0?-.151:-.018).applyQuaternion(n.clone().invert()));e[`foot${i}`].quaternion.copy(n.multiply(c).invert()).multiply(new We().setFromEuler(new zo(-.069,1.415*a,.938*a,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const h=Va(e[`upper${i}`],y(a*.056,-.277,-.105)),d=Va(e[`fore${i}`],y(-.166*a,.004+a*.015,-.198+a*.004).applyQuaternion(h.clone().invert()));e[`hand${i}`].quaternion.copy(h.multiply(d).invert()).multiply(new We().setFromEuler(new zo(.06,-a*.219,-a*(a>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:o,mood:i}=this,a=this.phase,n=this.role==="hero",c=this.role==="bandit"||this.role==="stranger",l=i==="light"||i==="reverse"||i==="finish"||i==="heavy"||i==="lunge"||i==="wheel"||i==="burst"||i==="riposte",h=i!=="rest"&&(this.armed||l||c);this.grip(n?this.carry.advance(e,h,l,this.guard>0||i==="dodge",i==="rest"||i==="death"):h),n&&(o.weapon.scale.y=1,this.sword&&o.weapon.position.copy(Wt));const d=this.speed,f=H(n?.431*S(.014,.452,d):0,S(.08,1.66,d));this.walk=ae(this.walk,f,13,e);const p=S(2,6.2,d),u=this.walk;this.air=ae(this.air,this.airborne?1:0,15,e),this.turnSpeed=ae(this.turnSpeed,R(Be(this.yaw-this.oldYaw)/H(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const g=this.drive<-.2?-1:1;d>.04&&(this.dirZ=ae(this.dirZ,this.drive*g,12,e),this.dirX=ae(this.dirX,this.side*g,12,e));const m=L(.61,1.28,p),b=R(d/(2*m),.19,2.66);this.step+=b*e*g;const v=G*this.step,x=q(v),k=w(v),z=w(s*2.31);this.stance=ae(this.stance,this.sword?1:0,12,e),this.combat=ae(this.combat,this.guard,18,e);const M=this.stance,j=this.combat,T=i==="impact"?w(a*F):0,A=i==="break"?S(0,.19,a)*S(1,.72,a):0,D=i==="death"?S(0,.77,a):0,C=i==="rest"?S(0,.43,a):0,E=i==="bow"?w(F*a)**1.8:0,V=(1-this.air)*(1-C),B=u*V*(1-D),$=w(F*a),X=n?.01:w(s*.414)*.025,_=u*(.58+.45*p),se=.048*M+.071*j+.02*T+.19*A;let P=-.038-p*B*.235-.031*B-.011*z+T*.6-.48*A-.56*E,U=-.17*B*x+.15*M-.28*j,N=.025*x*B-.043*M,Q=.969+.004*z-.042*B+.021*p*B+(.019+.017*p)*w(v*2-.63)*B-se,te=.103*x*B-.115*M,Y=0,I=0,ce=1.03,Z=-1.14,ee=.31,ge=1.21,pe=-.37,be=0;const le=i==="work"?Lh(a)*this.workWeight:0,ke=i==="heal"?S(0,.33,a)*S(1,.68,a):0;if(l){const me=i==="wheel"||i==="burst",ye=i==="lunge"||i==="riposte",Ie=i==="heavy"||i==="finish",vt=i==="reverse"?-1:1,Z0=me?.79:ye?.53:Ie?.69:.61,Ge=Y=S(me?.17:ye?.29:Ie?.358:i==="reverse"?.166:.135,Z0,a),ks=S(0,ye?.212:.17,a),Ys=S(1,Z0+.034,a);I=ks*Ys;const yt=w(F*Ge);P-=I*(.11+.21*yt),U+=I*(ye?-.46+.83*Ge:Ie?-.262+.491*Ge:vt*(-.73+1.39*Ge)),te+=I*(ye?-.27+.58*Ge:Ie?-.155+.316*Ge:vt*(-.38+.64*Ge)),Q-=I*(.043+yt*.079),N+=I*(ye?.104:Ie?.14:vt*(-.16+.29*Ge)),me&&(te+=Ge*G),Ie?(ce=L(.54,-.23,Ge),Z=L(1.12,-.97,Ge),ge=L(.18,-.164,Ge),pe=L(2.017,-.617,Ge),ee=L(1.3,.13,Ge),be=.39):ye?(ce=L(.89,-.116,Ge),Z=L(-.399,-.11,Ge),ge=L(.029,-.088,Ge),pe=L(.05,0,Ge),ee=L(1.68,.093,Ge)):(ce=vt*L(1.04,-.71,Ge)+.03,Z=(vt===1?.32:-.31)*(1-Ge*1.97)-.22,ge=vt*L(2.11,-1.82,Ge)+(me?-Ge*G:0),pe=vt*(.64-1.12*Ge)-.1,be=vt*F*.43,ee=.32+.56*(1-yt)),me&&Ge>.5&&(ge+=G)}i==="spell"&&(P+=.19*w(a*G),U-=.39*$,Q-=.11*$),i==="work"&&(P-=.123*this.workWeight+le*.311,U+=.281*le-.112*this.workWeight,Q-=.029*le,te+=.06*le,N-=.088*le),this.role==="elder"&&(P-=.162),o.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,o.hip.position.set(.028*B*k+.006*w(1.2*s),L(L(Q,.292,C),.175,D),0),o.hip.rotation.set(D*1.44,te,.039*B*k-D*.13),o.body.rotation.set(P+D*.196-.132*C,U,.005*z+N+.006*this.turnSpeed*u),o.neck.rotation.set(-.19*P-.039*A,.33*this.look-.27*U,0),o.head.rotation.set(-.66*P+(n?-.025:.015)+.027*w(s*1.9)-.24*A-.269*C+this.tilt,.67*this.look-.5*U+.052*q(s*.93)+X,-N*.46),i==="work"&&(o.head.rotation.x-=.263*this.workWeight-.03*le),o.knot.rotation.set(-.088-.5*_+.052*w(s*3)+.091*x*B,.22*w(s*2.1)-this.turnSpeed*.07,.091*w(s*2.43)+.09*k*B),o.knotEnd.rotation.set(.21*q(s*3.8+.34)*(.41+_),this.turnSpeed*.13,.14*w(s*2));const Me=S(-5,3,this.fallSpeed),ve=R(.67*u+.19*p+.39*this.air);for(const me of It){const ye=dt(me),Ie=ye>0,vt=o["thigh"+me],Z0=o["shin"+me],Ge=o["foot"+me],ks=o["upper"+me],Ys=o["fore"+me],yt=o["hand"+me],o0=o["robe"+me],To=o["robeEnd"+me],re=(this.step+(Ie?0:.5)+1e3)%1,$s=Ie?0:1,zs=.501-.103*p,Fo=R((re-zs)/(1-zs)),q0=((re<zs?re/zs:1-S(0,1,Fo))-.5)*m*(1-p*.21),Ks=w(Fo*F),ft=Ks*(.127+p*.234)*B;let xt=L(ye*(.076+.145*M+.04*j),q0*this.dirZ,B),wt=ye*(.046+M*.096)*(1-.62*B)+q0*this.dirX*B*.75;if(I>0&&(xt+=ye*I*.093,wt+=ye*I*.038),this.floor&&V>.9&&!D){const $t=w(this.yaw),ha=q(this.yaw),_s=wt+ye*.103,E2=this.floor(this.pos.x+ha*_s-$t*xt,this.pos.z+$t*_s+ha*xt);this.stepLift[$s]=ae(this.stepLift[$s],R(E2-this.pos.y,-.168,.211),17,e)}const J0=H(.185,Q-.118-ft-this.stepLift[$s]),es=J(.8538,oe(J0,wt,xt)),ca=uu((es*es-.43**2-.424**2)/(2*.43*.424));let i0=Ue(-xt,J0)+ca*.496,Ss=-ca,di=Ue(wt,J0);i0=L(i0,Ie?-.13+.57*Me:.97+.18*Me,this.air),Ss=L(Ss,Ie?-.42-.98*Me:-1.12,this.air),i0=L(i0,1.32,C),Ss=L(Ss,-2.22,C),di=L(di,ye*.84,C),i0=L(i0,.052,D),Ss=L(Ss,-.23,D),vt.rotation.set(i0,-.36*te*(i==="wheel"||i==="burst"?0:1)-.058*ye,di,"ZXY"),Z0.rotation.set(Ss,0,-ye*C*.26),Ge.rotation.set(-(i0+Ss)*(.987-.22*Ks)-Ks*.53+this.air*.362,0,-di*.89),n||(o0.rotation.set(.42*i0-ve*.33-.07+.053*z,-.093*ye-.09*x*ye*u,ye*(.048+u*.093)+.26*di),To.rotation.set(-.57*ve+.115*w(s*3.8+ye)+.14*k*ye*u-.075,.069*ye+this.turnSpeed*.05,-.041*ye+.059*w(s*2.6+ye)));const la=-x*ye;let st=-.155+.043*q(s*2.34)+la*B*(.41+p*.39)-.27*p*B,a0=.052*ye+.162*la*B,Yt=ye*(.222+.087*u+.084*M+.016*z),pt=.26+.047*z+.91*p*B+.24*B;if(Ie&&this.sword){st=L(st,-.284+.24*la*B,.81),pt=L(pt,.61+.137*la*B,.86),Yt=.433+.103*B;const $t=j*(1-I);st=L(st,.814,$t),a0=L(a0,.13,$t),Yt=L(Yt,.116,$t),pt=L(pt,1.18,$t),I>0&&(st=L(st,Z+F/2-ee*.513-P,I),a0=L(a0,-ce-U-te*(i==="wheel"||i==="burst"?0:.814),I),Yt=L(Yt,.019,I),pt=L(pt,ee,I))}if(!Ie){if(n&&l){const $t=i==="lunge"||i==="riposte",ha=i==="reverse"?1-Y:Y,_s=S(0,.524,ha);st=L(st,L(.693,$t?-1.03:-.734,_s),I),a0=L(a0,L(-.49,.028,_s),I),Yt=L(Yt,L(-.144,-.615,_s),I),pt=L(pt,L(1.047,.337,_s),I)}else st-=I*.96,pt+=I*.59,Yt-=I*.33;if(st=L(st,.75,j),a0=L(a0,-.36,j),pt=L(pt,1.25,j),i==="spell"||i==="point"){const $t=i==="point"?a:$;st=L(st,1.31,$t),pt=L(pt,.28,$t),Yt=L(Yt,-.058,$t),a0=L(a0,-.15,$t)}st=L(st,.53,ke),pt=L(pt,1.967,ke),a0=L(a0,-.556,ke)}i==="work"&&Ie&&(st=-.21,pt=.354,Yt=.37),i==="reach"&&(st=L(st,.882,$),pt=L(pt,.68,$)),st=L(st,-.73+ye*.39,this.air),Yt+=ye*.66*this.air,st+=.38*C,pt+=.97*C,Yt+=ye*.67*D+ye*.35*T,ks.rotation.set(st,a0,Yt,"YXZ"),Ys.rotation.set(pt,0,-ye*.051),yt.rotation.set(.056*z-.16*j,0,-.073*ye)}o.back.rotation.set(-.09-.53*ve-.057*q(s*2.4)+.069*x*B,.12*w(s*1.4)+this.turnSpeed*.066,-.14+.076*w(s*1.76)),o.backEnd.rotation.set(.13*w(s*3.7+1.7)+.14*u*k-.19*ve,this.turnSpeed*.053,.13*q(s*1.88+1.1)),o.strap.rotation.set(-.069+u*.171*x,.09*z,-.044+.036*k*u),n&&(o.strap.rotation.set(.13+.59*H(0,x*u)+.069*w(s*4.2),.07*z,-.082+.091*k*u),o.body.position.y=.147,o.scabbard.position.set(.166,.385,.144),o.scabbard.scale.set(.837,.767,.86),o.scabbard.rotation.set(-.031-.017*k*B,0,-.477+.012*w(s*1.95),"YXZ"));const he=n&&l?xp(i):void 0;he&&(ge=$e(he,a,1),pe=$e(he,a,2),wp(this,he,S(0,.107,a)*S(1,.897,a))),n&&this.movement.apply(this,e,M,j);const fe=i==="dodge"?S(0,.17,a)*S(.923,.476,a):0,Ve=L(1.36+.13*x*B+fe*1.18,-.83,j),Ce=L(-.49+.12*w(s*1.53)*B+fe*.62,.69,j),ze=he?1:I;this.poseWeapon(L(Ve,ge,ze),L(Ce,pe,ze),L(.35,be,I)),n&&(this.carry.apply(this,e),this.carry.follow(this,e),(i==="heavy"||i==="finish")&&this.carry.overhead(this,Y,I),this.carry.align(this,e),this.carry.tassel(this,e));const we=this.mat.uniforms,Fe=(s+1.3)%18.956,De=me=>S(me,me+.062,Fe)*S(me+.183,me+.087,Fe);if(we.uSpeak.value=0,we.uFace.value.set(.16*E,0,-.24*le-.26*T,.28*le),we.uBlink.value=H(D,De(.007),De(4.731),De(7.527),De(7.801)*.87,De(13.041),De(16.5)),n){const me=R(.44*I+.37*I*w(F*Y)+.55*j+.19*p*B+.49*fe+T);we.uMuscle.value.set(me,1-o.foreR.quaternion.w**6,1-o.foreL.quaternion.w**6);const ye=w(4.3*s)*.0019+.0013*w(7*s);we.uWisps.value.set(ye-.0018*this.turnSpeed,7e-4*z+.003*B*(1-.7*k),.0013+.0035*B+.0084*B*p+.012*fe+.0011*w(3*s));const Ie=(.0034+.0034*w(s*.91))*Math.tanh(9*w(s*1.04)+1.53*w(s*3.2));we.uFocus.value.set(R(.012*this.look+.002*this.turnSpeed+Ie*(1-M),-.013,.013),R(.0011*w(s*3.07)+.0028*w(s*.61)+.011*this.tilt,-.009,.009)),we.uBlink.value=H(we.uBlink.value,.177*me+.67*T),we.uFace.value.set(-.31*me,.133*p*B,-.44*me-.134*j+.044*z,.22*j-.256*I-.319*T),we.uSpeak.value=.26*I*w(F*Y)+.201*T+.099*B*p*z*z}if(we.uGrasp.value.set(this.sword?1:.085+u*.51+fe*.52,i==="heal"?ke*.8:i==="heavy"||i==="finish"?.12+.88*I:.04+u*.56+j*.28+fe*.57),we.uSeal.value=0,we.uPresent.value.set(0,0),we.uSteel.value=this.steel,we.uStrike.value=R(this.hit),we.uFade.value=R(this.opacity),n){const me=(1-u)*(1-j)*(1-I)*(1-fe);we.uGrasp.value.x=L(we.uGrasp.value.x,1,S(.22,.332,this.carry.progress)),this.sword||(we.uGrasp.value.x+=(.126+.021*w(2.39*s-.29))*me),we.uGrasp.value.y+=(.124+.017*w(2.27*s+.66))*me,this.movement.repose.expression(this)}i==="work"&&Rh(this),n&&C>.96&&this.seated(),this.finishPose(e,t,!0)}finishPose(e,t=!1,s=!1){!t&&this.drape&&(this.drape.solve(this,e),s&&this.drape.clearHands(this,e));const o=this.b;if(this.role==="guide"){const i=this.animTime,a=yr.copy(o.neck.quaternion).multiply(o.head.quaternion),n=R(this.turnSpeed,-3,3);o.knot.rotation.set(-.032-.025*w(2.01*i)-.193*this.walk,.034*w(1.77*i)-n*.031,.022*w(i*2.29)+n*.019),o.knot.quaternion.premultiply(a.invert().slerp(zi.identity(),.16)),o.knotEnd.rotation.set(.077+.043*w(i*2.31-.78),.068*w(1.81*i)-.034*n,.044*w(2.1*i-.671)+.023*n)}this.kit?.move(this,e),this.fitSleeves()}fitSleeves(){const e=this.b;for(const t of It){const s=e[`upper${t}`],o=e[`cap${t}`];oo.copy(e[`fore${t}`].position).normalize().applyQuaternion(s.quaternion),oo.x+=dt(t)*.122*S(.73,.967,oo.y),e[`sleeve${t}`].quaternion.setFromUnitVectors(Ri,oo.normalize()),oo.y-=.35,zi.setFromUnitVectors(Ri,oo.normalize()),o.quaternion.identity().slerp(zi,.45)}}}class d2{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;orbit=0;get heading(){return this.yaw+this.orbit}right=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0,this.orbit=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,o=t?0:e.lookY*this.sensitivity;this.yaw=Be(this.yaw+s*.00257),this.pitch=R(this.pitch-o*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=R(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=J(1,this.shake+e)}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,a=this.pending;this.pending=!1;const n=o.armed||!!t,c=o.speed,l=R((1.3-i.aspect)/.71),h=this.time+=e,d=S(3.1,6.2,c);let f=this.range+(this.photo?0:(n?.89:0)+d*.53+l*.74),p=this.shift*(this.photo?1:n?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const D=t.x-s.x,C=t.z-s.z,E=oe(D,C),V=1-S(2.15,7.3,E);this.yaw=ms(this.yaw,Ue(D,-C),10,e),this.orbit=ae(this.orbit,-(.17+.462*V)*(1-.73*l),7.65,e),this.pitch=ae(this.pitch,R(Ue(t.y-s.y-1.7,E+f),-.53,.212),7.4,e),f+=.18-.394*V,p=(.606+.095*V)*(1-.61*l)}else this.orbit&&(this.yaw=Be(this.heading),this.orbit=0);this.offset=a?p:ae(this.offset,p,5.7,e),this.dist=a?f:ae(this.dist,f,7.4,e);const u=w(this.heading),g=q(this.heading),m=w(this.pitch),b=q(this.pitch);this.right.set(g,0,u),this.away.set(-u*b,-m,g*b);const v=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,x=s.y+v+(o.airborne?-.09:0)+.009*o.walk*w(o.step*G*2);(a||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,x,s.z),this.pivot.x=ae(this.pivot.x,s.x,19,e),this.pivot.z=ae(this.pivot.z,s.z,19,e),this.pivot.y=ae(this.pivot.y,x,o.airborne?13:11,e);const k=this.offset<0?this.right.clone().negate():this.right,z=this.collision.cameraDistance(this.pivot,k,W(this.offset));this.focus.copy(this.pivot).addScaledVector(k,z);const M=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=a?M:J(M,ae(this.actual,M,10,e));const j=S(.39,1.81,this.actual);j<1&&(this.focus.lerp(this.pivot,1-j),this.actual=J(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const T=this.shake*this.shakeScale;i.position.x+=.037*T*q(h*117.6),i.position.y+=.046*T*w(h*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*T*w(h*73)),this.speedFov=ae(this.speedFov,this.photo?0:d*4.3+Number(n)*2,4,e);const A=R(this.fov+this.speedFov+l*7,22,87);W(i.fov-A)>.02&&(i.fov=A,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:S(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(mu.set(-.22,.93,.31))}}const mu=y(),gu={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},Zc={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class bu{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=gu[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=R(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(this.gamepad=!1,!o&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,a=s.clientY-o.y;W(i)+W(a)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=a*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(W(s.movementX)+W(s.movementY)>1&&(this.gamepad=!1),W(s.movementX)<360&&(this.lookX+=s.movementX),W(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=a=>{if(s!==a.pointerId)return;const n=e.getBoundingClientRect(),c=n.width*.39,l=(a.clientX-n.x-n.width*.5)/c,h=(a.clientY-n.y-n.height*.5)/c,d=oe(l,h);this.gamepad=!1,this.joyRun=d>(this.joyRun?1.01:1.145),this.joyX=l/H(1,d),this.joyY=-h/H(1,d),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",a=>{!this.live||s!==-1||(a.preventDefault(),s=a.pointerId,e.setPointerCapture(s),o(a))}),e.addEventListener("pointermove",o);const i=a=>{s===a.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.orbitX=this.orbitY=0,this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;orbitX=0;orbitY=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=Zc[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const o=H(W(e),W(t));if(o<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||o<.55)return;const i=W(e)>W(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(i!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===i?.121:.39,this.axisKey=i,this.gamepad=!0,this.onMenuKey(i))}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.(),a=i?.[this.padIndex]??i?.find(c=>c?.connected);if(this.padLook=this.orbitX=this.orbitY=0,a){this.padIndex>=0&&a.index!==this.padIndex&&this.detach(),this.padIndex=a.index;const[c=0,l=0,h=0,d=0]=a.axes,f=oe(c,l),p=oe(h,d),u=R((f-this.deadzone)/(.982-this.deadzone)),g=R((p-this.deadzone)/(.978-this.deadzone)),m=u/H(f,.001),b=g*(.39+.61*g)/H(p,.001);this.live?((u>.033||g>.018)&&(this.gamepad=!0),this.waitNeutral=f>.47,this.axisKey=void 0,s+=c*m,o-=l*m,this.padLook=h*b,this.lookX+=this.padLook*e*1068,this.lookY+=d*b*e*851):(this.menuStick(c,l,e),this.orbitX=h*b,this.orbitY=d*b);for(const[v,x]of Object.entries(Zc)){const k=+v,z=a.buttons[k],M=z?.pressed||(k===6||k===7)&&z?.value>(this.padPressed.has(k)?.21:.47);M&&!this.padPressed.has(k)?(this.gamepad=!0,this.padPressed.add(k),this.live?this.put("pad"+v,x):this.onMenuKey(k===0?"confirm":k===1?"cancel":k===4?"prev":k===5?"next":k===12?"up":k===13?"down":k===14?"left":k===15?"right":x)):!M&&this.padPressed.has(k)&&(this.padPressed.delete(k),this.lift("pad"+v))}}else this.padIndex>=0&&this.detach();const n=H(1,oe(s,o));this.moveX=s/n,this.moveZ=o/n}}const f2=1,p2="skyfall.shijing.slot.1",u2="skyfall.shijing.options.1",Ji=r=>r==="old"?"父亲旧剑":"照水",v1=r=>r==="blade"?"裂石":"回风",m2=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!1,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),rn=()=>({schema:f2,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:bt.slice(0,6).map(r=>r.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),xe=(r,e)=>r.flags.includes(e),mt=(r,e)=>{r.includes(e)||r.push(e)},Mn=r=>["petal","bamboo","spring"].filter(e=>xe(r,e)).length,Dt=r=>110+(r.level-1)*14+nt(r,"root")*10+nt(r,"hp"),bs=r=>92+(r.level-1)*5+nt(r,"step")*4+nt(r,"energy"),p0=r=>68+(r.level-1)*6+nt(r,"soul")*5+nt(r,"mp"),ea=r=>60+(r.level-1)*6+nt(r,"root")*4+nt(r,"poise"),Gi=r=>3+Number(xe(r,"salve"))+Number(xe(r,"cup")),ta=r=>r.level>=10?1/0:58+25*r.level+3*(r.level-1)**2,Y1=r=>14+(r.level-1)*2+nt(r,"force")+nt(r,"attack")+(r.weapon==="old"?r.oldRank*4:6+r.waterRank*4),g2=(r,e)=>{const t=e==="old"?r.oldRank:r.waterRank;return{copper:22+t*18,ore:1+t}},vu=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],cn=r=>Se(r/3600)+" 时 "+String(Se(r/60)%60).padStart(2,"0")+" 分";function xr(r){if(!r||typeof r!="object")return!1;const e=r;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function yu(){try{return b2(localStorage.getItem(p2))}catch{return null}}function b2(r){try{if(!r)return null;const e=JSON.parse(r);if(!e||e.schema!==f2||!xr(e.loc)||!e.updated)return null;const t=rn();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:H(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(a=>typeof a=="string"&&a.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=R(Se(t.level),1,10),t.chapter=R(Se(t.chapter),0,5),J3(t),t.quick=R(Se(t.quick),0,3),t.hp=R(t.hp,1,Dt(t)),t.mp=R(t.mp,0,p0(t)),t.doses=R(Se(t.doses),0,Gi(t)),t.charge=R(t.charge,0,100),t.oldRank=R(Se(t.oldRank),0,3),t.waterRank=R(Se(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&xe(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),xr(e.pin)&&(t.pin=s(e.pin)),xr(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),mt(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function v2(r){try{return r.updated=Date.now(),localStorage.setItem(p2,JSON.stringify(r)),!0}catch{return!1}}function xu(){const r=m2();try{const e=JSON.parse(localStorage.getItem(u2)||"{}");for(const t of Object.keys(r))typeof e[t]==typeof r[t]&&Object.assign(r,{[t]:e[t]});r.gamma=R(r.gamma,.65,1.5),r.zoom=R(r.zoom,2,6),r.view=R(r.view,40,74),r.scale=R(r.scale,.6,1.5),[0,30,45,60,90,120].includes(r.fps)||(r.fps=0),r.bloom=R(r.bloom,0,2),r.vignette=R(r.vignette),r.foliage=R(r.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(r.weather)||(r.weather="auto"),r.quality=R(Math.round(r.quality),0,3),r.deadzone=R(r.deadzone,.04,.34),["hybrid","hold","toggle"].includes(r.sprint)||(r.sprint="hybrid"),r.sensitivity=R(r.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])r[t]=R(r[t])}catch{}return r}function y2(r){try{localStorage.setItem(u2,JSON.stringify(r))}catch{}}const Oe=(r,e,t,s,o,i=2.31,a=0,n="surface")=>({id:r,name:e,kind:t,x:s,z:o,range:i,yaw:a,zone:n}),j0=[Oe("father","林铁匠","person",10.98,-6,2.94,.18),Oe("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),Oe("seller","阿芷","person",-7.3,-4.57,2.59,2.37),Oe("hunter","顾山","person",-93.9,-87.2,2.88,4.57),Oe("guide","白衣客","person",-1.7,-99.3,3.12,2.53),Oe("well","古井","well",0,0,3.72),Oe("home","枫下","circle",3.26,5.36,2.31,.08),Oe("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),Oe("forest","听竹亭","circle",53.43,34.42,2.4,.12),Oe("pass","山门","circle",6.11,-86.12,2.4,.14),Oe("summit","望云台","circle",-90.2,-105.96,2.4,.39),Oe("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),Oe("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),Oe("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),Oe("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),Oe("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),Oe("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),Oe("walkBox","栈道木箱","chest",54.12,-82.21,2.26,2.96),Oe("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),Oe("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),Oe("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),Oe("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),Oe("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),Oe("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),Oe("anvil","铁砧","forge",11.41,-6.99,2.27,.17),Oe("gate","界碑","monument",118.14,-168.32,2.62,2.31),Oe("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),Oe("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),Oe("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[r,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.01,53.3],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())j0.push(Oe("herb"+r,"青心草","herb",e,t,2.01,r*1.5));for(const[r,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())j0.push(Oe("ore"+r,"赤铜矿","ore",e,t,2.18,.12*r,r>=12?"under":"surface"));const _e=Object.fromEntries(j0.map(r=>[r.id,r])),wr=j0.filter(r=>r.kind==="circle"),wu=j0.filter(r=>r.kind==="seal"),Kt=(r,e,t,s,o,i=9,a="surface")=>({id:r,name:e,kind:t,x:s,z:o,range:i,zone:a}),$1=[Kt("petal","失心樵夫","shade",-78.25,50.67,7),Kt("spring","失心渔夫","shade",-48,-29.32,7.3),Kt("bamboo","失心猎户","shade",47.44,56.18,7.1),Kt("hill","山匪","duelist",-5.44,-61.15,8),Kt("brook","山匪","duelist",66,-6.21,7.8),Kt("wild","失心猎户","shade",-98.91,-68.22,7.3),Kt("upper","浊影剑客","duelist",76.39,-134.58,7.3),Kt("step","山匪","duelist",-27.87,-124.41,7.6),Kt("cliff","浊影剑客","duelist",136.5,-130,7.5),Kt("valley","失心樵夫","shade",-19.13,86.9,8.4),Kt("lake","失心渔夫","shade",-46.27,70.39,7.9),Kt("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),Kt("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),Kt("boss","黑衣人","boss",1.44,-104.9,12.5)],jn=Object.fromEntries($1.map(r=>[r.id,r])),ku=j0.filter(r=>r.kind==="herb"),Jc=j0.filter(r=>r.kind==="chest");function ra(r,e){return e.id==="father"?r.chapter<4:e.id==="guide"||e.id==="memory"?r.chapter>=4:e.kind==="seal"?!xe(r,e.id):e.kind==="blade"?!xe(r,"riverSword"):e.kind==="herb"||e.kind==="ore"?!r.opened.includes(e.id):!0}const x2={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function kr(r,e){let t=1/0,s;for(const o of e){const i=Ae(r.loc,o)+(r.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function ps(r,e=r.target){let t=e==="main"?vu[r.chapter]:x2[e],s="",o="",i=null,a=!1;if(e==="main")switch(r.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=_e.father;break;case 1:{const n=wu.filter(l=>!xe(r,l.id)),c=kr(r,n);o="平息浊痕  "+Mn(r)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=c||_e.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=_e.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=jn.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=_e.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=xe(r,"ember")?null:_e.memory,a=!0}else if(e==="herbs"){a=xe(r,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const n=xe(r,"needHerbs")&&r.herbs<3;o=a?"药葫芦已扩充":n?"采青心草  "+r.herbs+" / 3":"拜访姜婆婆",i=a?null:n&&kr(r,ku.filter(c=>ra(r,c)))||_e.aunt}else if(e==="letter")a=xe(r,"letterDone"),o=a?"家书已送达":xe(r,"answer")?"将回信带给阿芷":xe(r,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=a?null:xe(r,"letter")&&!xe(r,"answer")?_e.hunter:_e.seller;else if(e==="spring")a=xe(r,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=a?"已取得照水":r.loc.zone==="surface"?"沿古井下到暗河":r.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=a?null:r.loc.zone==="surface"?_e.well:r.cleared.includes("watcher")?_e.blade:jn.watcher;else if(e==="vista"){const n=Ke.filter(c=>!r.seen.includes(c.id));a=!n.length,o="踏访石井村  "+(13-n.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=kr(r,n.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:a}}function qn(r){const e=r.pin||ps(r).dest;return!e||e.zone===r.loc.zone?e:r.loc.zone==="under"?_e.rope:_e.well}const zu={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},Su=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class Mu{constructor(e,t,s){this.r=e,this.w=t,this.e=s,this.billet=Ud(e,t.surface);function o(i,a,n=[],c=0){const l=new na(e,t.surface,a,i.name);l.model.visible=!1,l.pos.set(i.x,t.land.support(i.x,i.z),i.z),l.yaw=i.yaw,l.floor=t.land.sole;const h={a:l,q:i,route:n,next:1,wait:c*.81,phase:0,working:!1};return a==="smith"&&(h.hammer=Wd(l),l.workWeight=1),a==="vendor"&&n.length&&(l.mat.uniforms.uIndex.value=2),h}for(const i of j0){if(i.kind!=="person")continue;const a=o(i,zu[i.id]);this.cast.set(i.id,a),this.all.push(a)}for(const[i,[a,n,c]]of Su.entries()){const[l,h]=c[0];this.all.push(o({id:"passer"+i,kind:"person",name:n,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},a,c,i))}}r;w;e;billet;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a,q:n,route:c}=i,l=Ae(a.pos,t.pos),h=Ae(a.pos,this.r.cam.position),d=ra(s,n)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(a.model.visible=d,!d)continue;a.opacity=1-S(47,57,h);const f=o===n.id;if(f&&n.id==="guide"&&s.chapter===4)continue;const p=Ue(t.pos.x-a.pos.x,a.pos.z-t.pos.z),u=n.id==="father",g=l<(u?i.working?3.11:3.56:2.87)||f;let m=0,b=g?p:n.yaw;if(u){if(f&&s.chapter===2)continue;const v=this.time/1.616%1;i.working=!g,a.workWeight=ae(a.workWeight,!g&&W(Be(a.yaw-.205))<.21?1:0,14,e),g?a.action("work",i.phase):(a.action("work",v),i.phase<Io&&v>=Io&&a.workWeight>.99&&(a.action("work",Io),this.e.cue("forge",f0.clone(),.87,a)),b=.205),g||(i.phase=v)}else if(c.length){const v=c[i.next];i.wait-=e;const x=v[0]-a.pos.x,k=v[1]-a.pos.z,z=Ue(x,-k);if(g||(b=z),!g&&i.wait<0&&W(Be(z-a.yaw))<.68){const M=a.pos.clone();this.w.land.move(a.pos,w(z)*e*1.23,-q(z)*e*1.23,.269),oe(x,k)<.32||Ae(M,a.pos)<.001&&e>.002?(i.next=(i.next+1)%c.length,i.wait=i.next===1?3.87:.56):m=1.23}}else!f&&n.id==="aunt"?a.action("bow",.27+.114*w(this.time*1.45)):a.action("idle",0);a.yaw=ms(a.yaw,b,f?6.72:3.81,e),a.look=g?R(-Be(p-a.yaw),-.71,.71):.32*w(this.time*.83+n.x),a.tilt=g?R((t.pos.y-a.pos.y)*.23,-.16,.17):0,a.speed=ae(a.speed,m,11,e),a.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=Ae(t.pos,s);if(o<.61&&W(s.y-t.pos.y)<1.2){const i=Ue(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,w(i)*(.613-o),q(i)*(.613-o),.349,e.airborne)}}}}const y1=7528399,ju=16373380;function qu(r,e){const o=e?1.62:1.14;r.cyl(0,-.147,0,o,.351,"slab",8028797,24,o-.044),r.cyl(0,.036,0,o*.86,.041,"granite",7370873,32);for(const i of[.393,.64,.91,.978]){const a=o*i;r.ring(0,.058,0,a,a,.017,"bronze",i===.64?10194541:Qe,58,5)}for(let i=0;i<16;i++){const a=i/16*G,n=r.frame(0,.066,0,a);if(i%2)n.box(0,0,o*.551,.012,.022,.667*o,"bronze",10454370),n.box(0,0,o*.79,.074,.023,.075,"bronze",Qe,.785);else{for(let c=0;c<3;c++){const l=(.68+c*.08)*o;if(i/2&1<<c)n.box(0,0,l,.298,.012,.046,"bronze",Qe);else for(const h of[-.097,.097])n.box(h,0,l,.119,.012,.041,"bronze",Qe)}n.box(0,0,o*.496,.134,.025,.132,"bronze",12756861,.785),n.box(0,.018,o*.493,.091,.016,.091,"granite",5595995,.785)}}r.cyl(0,.06,0,o*.368,.043,"slab",4345938,32),r.ring(0,.082,0,o*.287,o*.287,.013,"metal",Qe,40,5);for(let i=0;i<8;i++)r.frame(0,.08,0,i*F/4).patch("bronze",Qe,5,4,(n,c,l)=>l.set((n-.5)*.137*w(c*F),.009+.017*w(c*F)*w(n*F),.367*c),.14,.35);if(r.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const i of[-1,1]){const a=r.frame(i*1.25,0,-1.1);a.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),a.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),a.cyl(0,.938,0,.295,.095,"bronze",Qe,8),a.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let n=0;n<6;n++)a.frame(0,.916,0,n*F/3).rod(y(0,0,.12),y(0,.293,.257),.045,.012,"bronze",Qe,6)}}function el(r,e){const t=e==="seal",s=e==="soul",o=t?15876632:s?16759872:y1,i=t?.56:s?.31:e==="eye"?1.054:.73;r.ring(0,0,0,i,i,.009,"bright",o,58,4),r.ring(0,.021,0,i*.962,i*.962,.004,"bright",o,58,4);for(let a=0;a<8;a++){const n=r.frame(0,0,0,a*F/4);n.box(0,0,i,.068,.012,.068,"bright",o,.785),n.box(0,-.013,i*.881,.012,.014,i*.14,"bright",o);for(let c=0;c<3;c++)n.box(.071+c*.04,0,i-.014,.01,.012,.045,"bright",o)}for(const a of[-1,1])r.frame(0,0,0,a*F/2).patch("bright",o,1,27,(c,l,h)=>{const d=i*(.87-.69*l),f=G*l;h.set(d*q(f),.034+l*.603+c*.009*w(l*F),d*w(f))},1,.7,(c,l)=>.4+.65*w(l*F))}function Tu(r,e){r.box(0,.238,0,.956,.46,.541,"timber",10249018),r.box(0,.046,0,1.05,.095,.617,"metal",kt),r.box(0,.456,0,1.041,.061,.629,"bronze",Qe),r.box(0,.484,0,.944,.05,.487,"dark"),r.box(0,.517,0,.833,.071,.419,"bright",ju),r.box(0,.538,0,.585,.053,.371,"linen",8922916),r.box(0,.394,.331,.133,.181,.036,"bronze",Qe),r.ring(0,.414,.342,.048,.048,.015,"metal",kt,11,4);for(const o of[-1,1]){r.box(o*.417,.259,0,.069,.42,.604,"metal",kt);for(const i of[.106,.239,.379])r.ball(o*.415,i,.308,.016,.016,.012,"bronze",Qe,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let o=0;o<6;o++){const i=(o-2.5)*.303;s.box(0,-.119+.382*q(i),.382*w(i),1.034,.055,.118,"wood",13011798,O(i,0,0));for(const a of[-1,1])s.box(.417*a,-.118+.382*q(i),.382*w(i),.054,.079,.125,"metal",kt,O(i,0,0)),s.box(.506*a,.019+.169*q(i),.281*w(i),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Qe),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function Fu(r,e){const t=ne(e*391+78);for(let o=0;o<12;o++){const i=r.frame(0,.014,0,o*G/12),a=.23+.26*t(),n=.27*t();i.patch("plain",K(o%3===0?3245655:7250243,.73+t()*.4),4,6,(c,l,h)=>{h.set((c-.5)*.121*w(F*l),a*w(l*2.24),l*n+.017*w(c*F))},.091,.28,(c,l)=>.44+l*.81)}r.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=r.frame(0,.546,0,.54);for(let o=0;o<7;o++)s.frame(0,0,0,o*G/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,O(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function Au(r,e){const t=ne(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const o=.34*t()-.17,i=.34*t()-.17,a=r.frame(o,-.039,i,O(.47*(t()-.5),s*2,.73*(t()-.5))),n=.18+t()*.37;a.loft([[-.043,.109],[.162,.142],[n,.074],[n+.074,.003]],"granite",K(3287346,.31+1.33*t()),6),a.ring(0,n-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function Pu(r,e){const t=ne(e);for(let s=0;s<6;s++){const o=r.frame(t()*.41-.19,0,t()*.42-.2,O(t()-.44,0,t()-.63)),i=.119+t()*.249;o.loft([[-.079,.09],[i*.56,.13],[i,.098],[i+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),o.ring(0,i,0,.089,.093,.008,"bright",15767862,6,3)}}function Lu(r,e,t){switch(e.kind){case"eye":case"circle":qu(r,e.kind==="eye");break;case"herb":Fu(r,t);break;case"ore":Pu(r,t);break;case"seal":Au(r,e.id);break;case"monument":case"tablet":{r.box(0,.122,0,1.78,.358,.92,"granite",11842982),r.box(0,.439,0,1.047,.321,.693,"slab",13026488),r.box(0,1.43,0,.981,1.762,.438,"slab",9013382),r.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),r.box(0,2.4,0,1.37,.26,.645,"granite",11512219),r.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)r.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Qe,O(0,0,.785));break}case"blade":{r.cyl(0,.226,0,.772,.41,"granite",12171953,8,.614),r.cyl(0,.421,0,.474,.26,"slab",7634291,8,.294),r.ring(0,.555,0,.288,.288,.021,"bright",y1,21,4),Sh(r,0,.54,0,.08),r.box(-.037,.986,.014,.018,.91,.017,"bright",y1,O(0,0,.08));break}case"ember":{r.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),r.box(.092,.216,0,.159,.151,.241,"metal",kt,.25),r.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class Ru{constructor(e,t){this.r=e,this.world=t;for(const[o,i]of j0.entries()){if(["person","well","rope","forge"].includes(i.kind))continue;const a=i.zone==="under"?t.cave:t.land,n=i.zone==="under"?t.under:t.surface,c=a.floor(i.x,i.z),l=y(i.x,c,i.z),h=new at(0),d=new at;i.kind==="chest"?Tu(h,d):Lu(h,i,o);const f=h.finish(e,n,i.name);f.position.copy(l),i.zone==="surface"&&["circle","eye"].includes(i.kind)&&f.quaternion.setFromUnitVectors(y(0,1,0),$i(i.x,i.z)),f.rotateY(i.yaw);const p={q:i,body:f,pos:l};if(i.kind==="chest"&&(p.lid=d.finish(e,f,"匣盖"),p.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(i.kind)){const u=new at(0);el(u,i.kind),p.fx=u.finish(e,f,"灵纹")}this.entries.push(p)}const s=new at(0);el(s,"soul"),s.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=s.finish(e,e.root,"残魂")}r;world;entries=[];souls;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const a=i.q,n=a.zone===this.world.zone&&ra(s,a)&&i.pos.distanceToSquared(o)<(a.kind==="herb"||a.kind==="ore"?1024:5776);i.body.visible=n,n&&(i.lid&&(i.lid.rotation.x=ae(i.lid.rotation.x,s.opened.includes(a.id)?-1.834:0,7,t)),i.fx&&(i.fx.visible=a.kind!=="circle"||s.circles.includes(a.id),i.fx.position.y=(a.kind==="blade"?.573:.187)+(a.kind==="seal"?.553:.048)*(.5+.5*w(e*1.76+a.x)),i.fx.rotation.y=e*(a.kind==="seal"?-1.416:.338),a.kind==="seal"&&(i.fx.rotation.x=.34*q(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:a}=s.souls;this.souls.position.set(i,this.world.c.support(i,a)+.11+.063*w(e*2.66),a),this.souls.rotation.y=e*.88}}}class Cu{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const zr=y(),Ga=y(),Sr=(r,e)=>Ue(e.pos.x-r.p.x,r.p.z-e.pos.z);function Hi(r,e){zr.copy(r.p),zr.y+=1.247,Ga.subVectors(e.pos,r.p),Ga.y+=e.elite?.118:0;const t=Ga.length();return t<.47||r.c.cameraDistance(zr,Ga.normalize(),t-.22)>=t-.225}class Du{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Ue(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),o=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:o,yaw:o?Sr(e,o):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,o=F,i=0){let a=null,n=1/0;for(const c of e.all){if(c===e.lock||!c.active||c.hp<=0||c.spec.zone!==e.zone||W(c.pos.y-e.p.y)>3.4)continue;const l=Ae(e.p,c.pos);if(l>t)continue;const h=Be(Sr(e,c)-s);if(W(h)>o||i&&i*h<.021)continue;const d=i?W(h)*5.2+l*.174:l+W(h)*3.23-(c.aggro?1.56:0);d>=n||!Hi(e,c)||(n=d,a=c)}return a}frame(e,t){const{input:s,cam:o}=e;if(s.hit("target")){const d=e.lock;e.lock=d?null:this.pick(e,15.5,o.yaw),e.lock?e.e.cue("lock",e.lock.pos):d||o.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const i=e.lock;if(!i)return;if(i.hp<=0||i.distance>19||!i.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=Hi(e,i)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}W(s.padLook)<.29&&(this.latch=!1),this.cool=H(0,this.cool-t);const a=W(s.padLook)>.712&&!this.latch;a&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:R(s.lookX,-112,112));const n=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!n){this.flick=0;return}const c=n||(a?Math.sign(s.padLook):W(this.flick)>73?Math.sign(this.flick):0);if(!c)return;this.flick=0,this.cool=.273;const l=Sr(e,i),h=this.pick(e,15.5,l,F,c);h&&(e.lock=h,this.hidden=0,e.e.cue("lock",h.pos))}}const os=(r,e,t,s,o,i,a,n)=>({duration:r,hit:e,damage:t,poise:s,reach:o,arc:i,cost:a,drift:n}),Cs={light:os(.529,.376,1,11,2.35,1.235,10,.475),reverse:os(.512,.394,1.04,14,2.47,1.4,11,.47),finish:os(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:os(.874,.564,1.97,35,2.77,.96,22,.932),lunge:os(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:os(.876,.413,2.24,31,3.59,F,19,.68),spell:os(.808,.476,2.09,22,13,.677,8,0),burst:os(1.41,.461,4.88,69,5.71,F,0,1.17),riposte:os(.952,.414,4.1,0,2.78,.81,0,.68)},Mr=r=>Object.hasOwn(Cs,r),Ts=(r,e)=>Ue(e.x-r.x,r.z-e.z),Rt=(r,e)=>r.clone().add(y(0,e,0)),jr=(r,e,t)=>1-(1-S(r,e,t))**2,Eu={shade:64,duelist:93,watcher:235,boss:354},Bu={shade:46,duelist:64,watcher:86,boss:105},Vu={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},Gu={shade:14,duelist:18,watcher:24,boss:25};class Hu{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new na(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}get preparation(){return this.attack==="heavy"?.268:.187}get swingTime(){return(this.attack==="heavy"?.924:this.attack==="lunge"?.724:.663)*(this.second?.81:1)}get timeToHit(){if(this.state!=="wind"&&(this.state!=="attack"||this.hit))return 1/0;const e=(Cs[this.attack].hit-this.preparation)/(1-this.preparation);return(this.state==="wind"?this.duration+this.swingTime*e:this.duration*e)-this.clock}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(Eu[this.kind]*s),this.guard=0,this.maxGuard=Bu[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%G,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class Uu{constructor(e,t,s,o,i,a,n,c,l){this.r=e,this.hero=s,this.input=i,this.cam=a,this.prefs=c,this.e=l,this.s=n,this.c=o,this.all=$1.map((h,d)=>new Hu(e,t,h,d))}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;aim=new Du;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!xe(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=bs(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&Hi(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=H(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=R(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=H(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,o=0,i=0,a=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:a},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=oe(e,t)<.1,i=o?this.cam.yaw+F:Ue(e,-t),a=this.lock?Ts(this.p,this.lock.pos):o?this.cam.yaw:i,n=w(i-s.yaw);this.lead=W(n)>.27?Math.sign(n):-this.lead,s.movement.beginEvade(s.yaw,i,a,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",$p,w(i),-q(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",a=e==="spell"?dh(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<a){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const n=Cs[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(n.cost))return;s.mp-=a,i&&(this.artCD=4.6*un(s)),e==="spell"&&(this.spellCD=5.9*un(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=this.aim.attack(this,e==="spell"?13.6:n.reach+n.drift+1),l=e==="riposte"?o:c.target,h=l?Ts(this.p,l.pos):c.yaw,d=l?J(n.drift,H(0,Ae(this.p,l.pos)-.938)):n.drift,f=y().copy(this.p);d>0&&this.c.move(f,w(h)*d,-q(h)*d);const p=R((f.x-this.p.x)*w(h)-(f.z-this.p.z)*q(h),0,d);this.hero.movement.beginCut(this.hero,p,h),this.set(e,n.duration,w(h),-q(h),t,l||null),this.current.advance=p,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=s1(this.s);if(!e1(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":Es[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=Dt(this.s))&&(!e.mp||this.s.mp>=p0(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=Cs[e];let i=0;for(const a of this.all){if(!a.active||a.hp<=0||W(a.pos.y-this.p.y)>2.62||e==="riposte"&&a!==t.lock)continue;const n=Ae(a.pos,this.p);if(n>o.reach+.14||!Hi(this,a))continue;const c=Ts(this.p,a.pos);if(W(Be(c-this.hero.yaw))>o.arc&&n>1||e==="spell"&&t.lock&&a!==t.lock&&Ae(t.lock.pos,a.pos)>2.36)continue;const l=e==="riposte"||Math.random()<rh(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(Y1(s)*o.damage*h*ed(s,e)*(l?ch(s):1)*(a.boss?.94:1));this.hurtFoe(a,d,o.poise*(1+t.charge*.71)*Jr(s)*(e==="burst"&&s.element===0?1.15:1),l,e),i++,e==="spell"&&this.e.cue("crystal",Rt(a.pos,1.17),1.5)}i>0&&(this.freeze=H(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=J(Dt(s),s.hp+18+(s.school===6?Math.round(Dt(s)*.1):0)),s.mp=J(p0(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=J(p0(s),s.mp+(s.element===1?6.5:4.8)*J(i,2)),s.school===6&&(s.hp=J(Dt(s),s.hp+2*J(i,2)))),e!=="burst"&&this.spark(7.6*J(2,i))))}hurtFoe(e,t,s,o,i){e.hp=H(0,e.hp-t),e.guard=J(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(Rt(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",Rt(e.pos,1.26),o?1.54:1,e.a);const a=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):a?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const n=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,w(this.hero.yaw)*n,-q(this.hero.yaw)*n,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",Rt(e.pos,1.25)),this.e.damage(Rt(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),mt(this.s.cleared,e.id),this.e.damage(Rt(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=Cs[s],i=o.reach+(e.elite?.22:0),a=Ae(this.p,e.pos),n=W(this.p.y-e.pos.y);if(this.isDead||n>2.5||a>i||W(Be(Ts(e.pos,this.p)-e.a.yaw))>o.arc+.13||!Hi(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(Rt(this.p,1.86),"无隙","parry"));return}const c=this.guard&&W(Be(Ts(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=H(2,Math.round(Gu[e.kind]*h*l*98/(98+lh(this.s))));if(c&&this.parry>0){e.guard=J(e.maxGuard,e.guard+H(25,o.poise*2.21)*Jr(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=J(p0(this.s),this.s.mp+8),this.armor=H(0,this.armor-22),this.energy=J(bs(this.s),this.energy+18),this.e.damage(Rt(this.p,1.84),"卸势","parry"),this.e.cue("parry",Rt(this.p,1.28)),this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=H(0,this.energy-12*l),this.fatigue=.71,d=Math.round(d*.234),this.e.cue("clash",Rt(this.p,1.17))):this.e.cue("hurt",Rt(this.p,1.11)),this.s.hp=H(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(Rt(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=ea(this.s)||c&&this.energy<.5?(this.armor=ea(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43);const f=c?.135:.341;this.c.move(this.p,w(e.a.yaw)*f,-q(e.a.yaw)*f,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=Ae(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=H(0,e.alert-t),e.cooldown-=t,o.hit=H(0,o.hit-t*6.4);const a=R(e.clock/H(.001,e.duration)),n=Ae(e.pos,e.spawn),c=Ts(e.pos,this.p),l=W(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=H(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=o.yaw,f="idle",p=0;if(o.steel=ae(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",a),o.opacity=1-S(.67,1,a),o.speed=0,o.pose(t),a>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||n>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),!e.boss&&!xe(this.s,"combat")&&this.prefs.help&&(mt(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(Rt(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=o.yaw,o.yaw=e.index*1.23%G+w(this.time*.41+e.index)*.39;break;case"return":{d=Ts(e.pos,e.spawn),o.yaw=ms(o.yaw,d,8.5,t),h=3.1,(n<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const g=e.seq%3===2,m=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=c,o.yaw=ms(o.yaw,c,8.65,t),e.wait=H(0,e.wait-t),i>(m?4.16:g?2.38:1.926)||l>1.66?h=Vu[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&W(Be(o.yaw-c))<.495?(e.attack=m?"lunge":g?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(g?1.47:m?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",Rt(e.pos,1.6),g?1.3:.75)):e.wait>.04&&(d=c+(i<1.57?F:F*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=ms(o.yaw,c,4.61,t),f=e.attack,p=e.preparation*a,o.steel=w(F*a*.61)*.89,a>=1&&e.start("attack",e.swingTime);break;case"attack":{const g=Cs[e.attack];f=e.attack,p=L(e.preparation,1,a),d=o.yaw,a<.43&&i>1.04&&(h=e.attack==="lunge"?5.13:1.06),p>g.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),a>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*q(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":f="impact",p=a,a>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":f="break",p=a,a>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const u=e.state==="attack"?23:13;e.vx=ae(e.vx,h*w(d),u,t),e.vz=ae(e.vz,-h*q(d),u,t),oe(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&l<1.58&&this.c.move(e.pos,-w(c)*(.879-i),q(c)*(.879-i),.325),o.speed=oe(e.vx,e.vz),o.drive=q(d-o.yaw),o.side=w(d-o.yaw),o.action(f,p),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=R(t.time/t.duration);if(this.hero.action(t.kind,o),Mr(t.kind)){const a=t.kind,n=Cs[a],c=t.lock?Ae(t.lock.pos,this.p):99,l=Ue(t.x,-t.z);this.hero.yaw=t.startYaw+Be(l-t.startYaw)*S(0,.147,o);const h=a==="heavy"||a==="finish"?.282:.086,d=h>.2?.66:.604,f=J(H(0,c-.938),t.advance*(jr(h,d,o)-jr(h,d,s))),p=H(1,Math.ceil(f/.155));for(let u=0;u<p;u++)this.c.move(this.p,t.x*f/p,t.z*f/p);this.hero.movement.shortenCut(this.hero,t.advance*jr(h,d,o)),o>=n.hit&&!t.hit&&(t.hit=!0,this.hitTest(a,t)),a==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const a=this.s,n=a.hp,c=s1(a),l=C1[a.quick];if(!a[l])return;a[l]--,a.hp=J(Dt(a),a.hp+Math.round(Dt(a)*c.hp*t1(a))),a.mp=J(p0(a),a.mp+c.mp),this.spark(c.qi),this.e.damage(Rt(this.p,1.69),a.hp>n?"+"+Math.round(a.hp-n):Es[a.quick],"heal"),this.e.cue("drink",Rt(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const a=u1(o)-u1(s),n=H(1,Math.ceil(a/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<n;c++)this.c.move(this.p,t.x*a/n,t.z*a/n);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&Mr(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,o=this.cam,i=this.hero,a=!i.airborne,n=w(o.yaw),c=q(o.yaw),l=s.moveX*c+s.moveZ*n,h=s.moveX*n-s.moveZ*c,d=oe(l,h);(d<.038&&i.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),i.intent=d>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const f=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||f&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||f&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=l,this.evadeZ=h),this.dodgeBuffer>0){const p=d>.1;this.roll(p?l:this.evadeX,p?h:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,i.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&Mr(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,i.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(d>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,i.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const p of["attack","art","burst","spell","heal","heavy"])s.hit(p)&&(this.buffer=p,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const p=this.buffer;this.buffer="",this.queue=0,p==="attack"&&this.swing("light"),p==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),p==="spell"&&this.swing("spell"),p==="burst"&&this.swing("burst"),p==="heal"&&this.heal(),p==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(i,0,i.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),i.action("heavy",S(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const p=R(this.heavyTime/.9),u=i.phase;this.heavyTime=0,i.action("idle",0),this.swing("heavy",p),this.current&&this.current.kind==="heavy"&&(this.current.time=u*Cs.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=Li,i.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),i.speed=ae(i.speed,0,21,e),this.motion(e);else{const p=this.c.water(this.p.x,this.p.z)>this.p.y+.136,g=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,m=d>.167&&(g||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,b=an.walk*J(1,d*2.11),v=this.strolling?b:L(b,an.jog,S(.409,.944,d)),x=J(1,d*1.39),k=(this.heavyTime>0?1.2*x:this.guard?1.92*x:m?H(v,an.sprint*x):v)*(p?.66:1),z=d>.025?1/d:0;m&&a&&(this.energy=H(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const M=i.airborne?3.55:d>.03?14.7:20;this.velocity.x=ae(this.velocity.x,l*z*k,M,e),this.velocity.z=ae(this.velocity.z,h*z*k,M,e);const j=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,T=j?Ts(this.p,j.pos):this.guard||this.heavyTime>0?this.cam.yaw:d>.01?Ue(l,-h):i.yaw;i.yaw=i.movement.steer(i,T,!!j||this.guard,e);const A=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,i.airborne);const D=Ae(A,this.p);this.distance+=D,i.speed=ae(i.speed,J(7.2,D/H(1e-4,e)),18,e);const C=Ue(this.velocity.x,-this.velocity.z)-i.yaw;i.drive=q(C),i.side=w(C)}if(i.airborne){this.p.y+=e*(this.fall-.5*Vi*e),this.fall-=Vi*e;const p=this.c.support(this.p.x,this.p.z);if(this.p.y<=p){this.p.y=p,i.airborne=!1;const u=this.lastGround.y-p;if(u>5.7)if(u>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const g=J(this.s.hp-1,Math.round((u-5.2)*8));this.s.hp-=H(0,g),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}i.fallSpeed=this.fall,i.guard=this.guard?1:0,i.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=H(0,this.freeze-e),this.slow=H(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=H(0,this.queue-s),this.guardBuffer=H(0,this.guardBuffer-s),this.jumpBuffer=H(0,this.jumpBuffer-s),this.dodgeBuffer=H(0,this.dodgeBuffer-s),this.tired=H(0,this.tired-s),this.grace=H(0,this.grace-s),this.comboGap=H(0,this.comboGap-s),this.fatigue=H(0,this.fatigue-s),this.parry=H(0,this.parry-s),this.artCD=H(0,this.artCD-s),this.spellCD=H(0,this.spellCD-s),this.drinkCD=H(0,this.drinkCD-s),this.latest=H(0,this.latest-s),this.autoStow=H(0,this.autoStow-s),this.tipTimeout=H(0,this.tipTimeout-e),this.damage=H(0,this.damage-e*1.18),this.idleJump=H(0,this.idleJump-s),t.hit=H(0,t.hit-s*5),t.steel=ae(t.steel,(this.s.weapon==="river"?.21:0)+R(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=Ae(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));this.isDead?this.motion(s):this.move(s,e);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=J(bs(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=H(0,this.armor-s*18)),this.s.mp=J(p0(this.s),this.s.mp+s*(this.threatened?.63:1.97)),t.pose(s);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",y(0,-.096,-.047)),a=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(a?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const tl={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},sl={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function Nt(r){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(sl[r]||tl[r]||tl.ring)+'" '+(sl[r]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const Ko={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},Tt=(r,e)=>e?(r%e+e)%e:0,B0=r=>r?" paper":"",qe=(r,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+r+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",m0=r=>'<div class="gold-line">'+r+"</div>",sa=(r,e="")=>'<section class="lacquer '+e+'">'+r+"</section>",_o=(r,e)=>r.toFixed(e).replace(/\.0+$/,""),w2=(r,e)=>"<kbd>"+r+"</kbd>"+e;function I0(r,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+r%4*100/3+"% "+Math.floor(r/4)*100/3+'%"></i>'}const ol={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},D0=r=>ol[r]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ol[r]+'"/></svg>':Nt(r),il={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},k2=r=>r in il?I0(il[r],"bronzes"):D0(r),Gn=r=>I0(r,"marks"),z2=r=>qe("goArts",'<span class="coin">'+ah(r)+"</span><small>可用技能点</small>","talents-left");function Wu(r,e,t,s){const o=Object.keys(Ko).map((a,n)=>qe("tab-"+a,Ko[a],"folio-tab"+B0(a===e),!t||a===e)).join(""),i=(a,n,c)=>'<span title="'+n+'" aria-label="'+n+" "+c+'">'+k2(a)+c+"</span>";return'<header class="folio-nav"><div>'+qe("prev",s?"LB":"[","turn",!t,"上一页")+o+qe("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",r.xp)+i("ingot","铜钱",r.copper)+i("stone","灵晶",r.crystals)+i("circle","精魄",r.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+Ko[e]+"</div>"}function x1(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(r,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function S2(r,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let a="M"+r+" "+e;for(let n=1;n<=13;n++){const c=Math.sin(n*221+o*379)*9;a+="L"+(r+Math.cos(i)*t*n/13+c)+" "+(e+Math.sin(i)*t*n/13+Math.sin(c)*6)}s+='<path d="'+a+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const de=(r,e=document)=>e.querySelector(r),_t=(r,e)=>{r.hidden===e&&(r.hidden=!e)},A0=(r,e)=>{r.textContent!==e&&(r.textContent=e)};function io(r,e){const t=de("#"+r),s=R(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const al={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},K1=r=>r in al?Gn(al[r]):Nt(r),ao=(r,e,t,s="")=>'<button data-key="'+r+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+K1(e)+"</span></button>",Fs=(r,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+r+'"><span>'+K1(e)+"</span></button>",Ou=()=>'<div class="badge-zone"><span id="area-name">村心广场</span><span id="seal-name">石井村</span></div>',Nu=()=>`
 <div id="hud" class="hud">
  ${Ou()}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${Fs("heal","heal","饮药 · T","top")}
    ${Fs("pack","pack","行囊 · B","west")}
    ${Fs("map","map","舆图 · M","east")}
    ${Fs("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${Fs("spell","spell","流泉诀 · Z","top")}
    ${Fs("heavy","heavy","重击 · K","west")}
    ${Fs("guard","guard","卸势或防御 · Q","east")}
    ${Fs("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${Nt("flame")+Nt("spring")+Nt("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${ao("art","art","剑技 · F","round skill")}
    ${ao("draw","sword","收剑或拔剑 · V","round")}
    ${ao("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${ao("jump","jump","跳跃 · 空格","round aux-jump")}
     ${ao("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${K1("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${Nt("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${ao("pause","menu","暂歇 · Esc")} ${ao("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${Nt("circle")}<span>已存档</span></div>
 </div>`,Qu=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class Iu{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,de("#app").insertAdjacentHTML("beforeend",Nu()),this.root=de("#hud");const a=s.all.length;de("#enemy-ui").innerHTML=Qu().repeat(a),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const n of this.keyStates)t.bindButton(n,n.dataset.key);t.joystick(de("#walkpad"),de("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=n=>this.tip(n),i.onImpact=n=>this.impact(n)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;lastPlace="";lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;siteName="村心广场";touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.lastPlace=this.lastGoal="",de("#impact-ui").replaceChildren(),de("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,de("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle,o=this.vista||(s.zone==="under"?"地下暗河":yo(s.p.x,s.p.z).name);if(this.lastPlace!==o){this.lastPlace=this.siteName=o;const i=de("#area-name");i.textContent=o;const a=de(".badge-zone");a.style.setProperty("--chars",String(o.length)),a.classList.remove("move-in"),a.offsetWidth,a.classList.add("move-in"),de("#seal-name").textContent=s.zone==="under"?"井下":"石井村"}if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const i=ps(e),a=e.pin?"前往标记处":i.goal,n=de(".quest-tag");_t(n,(this.prefs.tracking||this.guideTime>0)&&!!a&&!s.pending?.elite),a!==this.lastGoal&&(this.lastGoal=a,de("#quest-goal").textContent=a);const c=qn(e);A0(de("small",n),c&&this.guideTime>0?Math.round(Ae(s.p,c))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=H(t.hp,ae(this.lastHP,t.hp,3.2,e)),io("life",t.hp/Dt(t)),io("old-life",this.lastHP/Dt(t)),io("mana",t.mp/p0(t)),io("energy",s.energy/bs(t)),io("armor",s.armor/ea(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/Dt(t)<.29),this.root.classList.toggle("empty",!e1(t)),_t(de("#player-poise"),s.armor>0),_t(de("#breath"),s.energy<bs(t)-.1||o);const i=t.charge>=99.9,a=de("#ultimate");a.classList.toggle("full",i),_t(a,o||i),a.style.setProperty("--stock",t.charge*3.6+"deg");const n=de("#stats");A0(n,o?Math.ceil(t.hp)+" / "+Dt(t):""),A0(de("#doses"),""+e1(t));const c=(f,p)=>{const u=de(f);u.classList.toggle("cooling",p>.08),u.setAttribute("data-time",p>0?p.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const f=this.keyStates.find(p=>p.dataset.key===d[l]);f&&(f.getAnimations().filter(p=>p.id==="ink-impact").forEach(p=>p.cancel()),f.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",R(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),de("[data-key=guard]").classList.toggle("blocking",s.guard),de("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),de(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return W(o.x)>1+s||W(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){_t(i,!1);continue}o.elite&&o.aggro&&(t=o);const a=o.pos.clone();a.y+=o.elite?2.37:2.16,_t(i,this.anchor(i,a)),i.classList.toggle("locked",e.lock===o);const n=o.timeToHit,c=Number.isFinite(n);if(i.classList.toggle("red",c),c){const l=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",n<l),i.style.setProperty("--tell",String(R(n/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),A0(de("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),de("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),de("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),_t(de("b",i),!o.elite||!o.aggro),_t(de("em",i),!o.elite||!o.aggro)}_t(de("#boss-hp"),!!t),t&&(A0(de("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),io("boss-v",t.hp/t.maxHp),io("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,_t(de("#saving"),this.saveTime>0);const t=de("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",A0(de("b",t),s.text),A0(de("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(R(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,_t(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(R((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*w(J(1,o.t*5.1)*F))+")"}}prompt(e){const t=de("#interact"),s=e?.label||"";_t(t,!!s),s&&A0(de("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(A0(de("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=de("#route-arrow"),o=qn(e),i=!!o&&Ae(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(_t(s,i),!i||!o)return;const a=o.x,n=o.z,c=t.c.support(a,n)+2.23,l=Be(Ue(a-t.p.x,t.p.z-n)-t.cam.heading),h=y(a,c,n).project(this.r.cam),d=h.z>1||W(h.x)>.85||W(h.y)>.77;s.classList.toggle("clipped",d);const f=h.z>1?Math.sign(l)*.84:R(h.x,-.84,.84),p=h.z>1?.16:R(h.y,-.55,.74);s.style.left=50+f*50+"%",s.style.top=50-p*50+"%",de("b",s).style.transform=d?"rotate("+l+"rad)":"",A0(de("span",s),Math.round(Ae(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(_t(this.root,i),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let a="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const n=this.prefs.sprint==="hybrid",c=n?"轻按 Shift":"L",l=n?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",h=this.i.gamepad;this.battle.lock&&this.uxTime<119?a=h?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?a=h?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+c+"  闪避":this.uxTime<11?a=h?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+l+"　·　E  互动":this.uxTime<18&&(a=h?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}a!==this.lastHelp&&(A0(de("#hint"),a),this.lastHelp=a)}}const ut=(r,...e)=>({who:r,lines:e,options:[]}),y0="林铁匠",x0="林洛",Ha="姜婆婆",Co="阿芷",qr="顾山",Ua="白衣客";function Yu(r,e){if(r==="father"){if(e.chapter===0){const s=ut(r,[y0,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[x0,"这是……我爹的字？","surprise"],[y0,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[y0,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[x0,"我去找他们。","resolve"],[y0,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[y0,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=ut(r,[y0,"已经平息了"+["零","一","两","三"][Mn(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=ut(r,[x0,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[y0,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[y0,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[x0,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[y0,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=ut(r,[y0,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(r==="aunt"){if(xe(e,"salve"))return ut(r,[Ha,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=ut(r,[Ha,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=ut(r,[Ha,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[Ha,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(r==="seller"){if(xe(e,"letterDone"))return ut(r,[Co,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(xe(e,"answer")){const s=ut(r,[Co,"他回信了？这人，连字也不肯多写两个。","surprise"],[Co,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=xe(e,"letter")?ut(r,[Co,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):ut(r,[Co,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[Co,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[xe(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(r==="hunter"){if(xe(e,"letter")&&!xe(e,"answer")){const t=ut(r,[qr,"花都压扁了，倒还很香。她是不是又催我回去？"],[x0,"只说这几天村里不太平，叫你当心。"],[qr,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return ut(r,[qr,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(r==="guide"){if(e.chapter===4){const t=ut(r,[Ua,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[x0,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[Ua,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[Ua,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[x0,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return ut(r,[Ua,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return r==="memory"?ut(r,[x0,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[x0,"您说炉子响一声，就离天亮近一点。","grief"],[x0,"爹，我回来了。","grief"]):r==="record"?ut(r,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):r==="gate"?ut(r,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):r==="ashes"?ut("ashes",[x0,"爹！","urgent"],[y0,"别回头。剑……握稳了。","urgent"],[y0,"炉边的饭，记得趁热吃。","grief"]):ut(r,[x0,"山外起风了。"])}const $u=`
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
}`,Ku=`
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
}`,_u=At+`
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
}`;function Xu(r){const e=new _0(1,1,168,10),t={value:0},s={value:0},o={value:y()},i=h=>{const d=new rs;for(let f=0;f<3;f++){const p=new Et(e,new je({side:ht,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:t,uSkill:s,uEnd:o,uBand:{value:f}},vertexShader:h?Ku:$u,fragmentShader:_u}));p.frustumCulled=!1,p.renderOrder=14,d.add(p)}return d.visible=!1,r.r.effects.add(d),d},a=i(!1),n=i(!0);let c=!1;const l=y();return()=>{const h=r.actor,d=h.phase,f=h.mood,p=f==="burst"||f==="wheel";if(a.visible=p&&d>.238&&d<.948,n.visible=f==="spell"&&d>.167&&d<.608,a.visible&&(a.position.copy(h.pos),a.position.y+=1.037,a.rotation.y=-h.yaw,t.value=R((d-.238)/.71),s.value=f==="burst"?1:0),!n.visible){c=!1;return}const u=r.battle.current?.lock;c||(l.copy(h.socket("handL")),c=!0,o.value.set(12.81*w(h.yaw),.231,-12.81*q(h.yaw))),n.position.copy(l),u&&(o.value.subVectors(u.pos,l),o.value.y+=1.173),t.value=R((d-.167)/.441),s.value=2}}const U0=()=>new Ze,Ui={transparent:!0,depthTest:!0,depthWrite:!1,blending:Q2,side:ht,forceSinglePass:!0};function Zu(r,e){const t=new _0(1,1,90,8),s=new je({...Ui,uniforms:e,vertexShader:`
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
    }`}),o=new qo(t,s,5);return o.frustumCulled=!1,r.add(o),o}function Ju(r,e){const t=new _0(1,1,72,4),s=new je({...Ui,uniforms:e,vertexShader:`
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
   }`}),o=new qo(t,s,33);return o.visible=!1,o.frustumCulled=!1,r.add(o),o}function M2(r,e=!1){const s=e?12:14,o=121*s*2,i=new M0,a=new z0(new Float32Array(3*o),3),n=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),f=new Float64Array(s);for(let P=0;P<121;P++){const U=P/120;h[P]=.56+.74*S(.025,.4,U),d[P]=S(.02,.094,U)}for(let P=0;P<s;P++)for(let U=0;U<121;U++){const N=Math.sin(U/120*6.1+P);l[P*121+U]=.24+.53*N*N;const Q=(P*121+U)*2;n.push(-1,U/120,P,1,U/120,P),U>0&&c.push(Q-2,Q-1,Q,Q,Q-1,Q+1)}i.setAttribute("position",a),i.setAttribute("strip",new Y0(n,3)),i.setIndex(c);const p={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new Ze(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=Zu(r,p),g=Ju(r,p),m=new Et(i,new je({...Ui,uniforms:p,...e?{defines:{CELADON:1},blending:N2,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));m.frustumCulled=!1,r.add(m);const b=new Et(new _0(1,1),new je({...Ui,uniforms:p,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));b.frustumCulled=!1,r.add(b);const v=new M0,x=e?23:64,k=new z0(new Float32Array(x*3),3),z=new z0(new Float32Array(x),1);v.setAttribute("position",k),v.setAttribute("size",z);const M=new I2(v,new je({...Ui,uniforms:p,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));M.frustumCulled=!1,r.add(M);const j=[],T=U0(),A=U0(),D=U0(),C=U0(),E=U0(),V=U0(),B=U0(),$=U0(),X=U0(),_=Array.from({length:x},(P,U)=>[U*.61803%1,Math.sin(U*124.25),Math.sin(U*85.2+.7),Math.sin(U*87.48)]),se=Array.from({length:121},U0);return function(P,U,N,Q=0,te=0,Y=0,I=0,ce=!1,Z){const ee=I>.002,ge=(1-S(.022,.386,Q))*I,pe=S(.023,.727,Q);if(p.form.value=Y,g.visible=ee&&p.form.value>.007&&p.form.value<.993,g.visible&&(g.position.copy(U.position),g.quaternion.copy(U.quaternion)),u.visible=ee&&ge>.015,m.visible=ee&&Q>.008,M.visible=ee&&Q>.32,b.visible=!1,u.visible&&(u.position.copy(U.position),p.still.value=ge),p.clock.value=P,p.speed.value=.55*te+.45*Q,!ee){j.length=0;return}if(e||p.tint.value.set(ce?1.35:.036,ce?.58:.759,ce?.08:1.482),!m.visible){j.length=0;return}const be=U.quaternion;T.set(1,0,0).applyQuaternion(be),A.set(0,1,0).applyQuaternion(be),D.set(0,0,1).applyQuaternion(be),Z?C.copy(Z):C.copy(U.position).addScaledVector(D,.827-.097*pe).addScaledVector(A,-.017+.036*pe);const le=N.position.distanceTo(U.position),ke=Z?0:S(13,54,le),Me=(.53*Q+.14*te+.191*pe+.247)*I;for(p.strength.value=Me,p.amp.value=e?.861:1,pe>.58&&ke>.02&&Me>.005&&(b.visible=!0,b.position.copy(U.position).addScaledVector(A,.04).addScaledVector(D,.13),b.scale.setScalar((1.4+Math.min(8,le*.097))*ke),b.quaternion.copy(N.quaternion)),j.length&&j[0].p.distanceToSquared(C)>49&&(j.length=0),!j.length||j[0].t<P-1e-5?j.unshift({t:P,p:C.clone()}):j[0].p.copy(C);j.length>2&&j[j.length-2].t<P-.725;)j.pop();let ve=0;for(let he=2;he<s;he++)f[he]=he*2.39996-P*(1.9+he*.088);for(let he=0;he<121;he++){const fe=he/120,Ve=fe*(.372+.628*fe),Ce=P-Ve*(Z?.195:.215+.148*pe+.216*te);for(;ve+2<j.length&&j[ve+1].t>Ce;)ve++;const ze=j[ve],we=j[ve+1]||ze,Fe=Z?.23:1;se[he].lerpVectors(ze.p,we.p,R((ze.t-Ce)/Math.max(ze.t-we.t,.001))).addScaledVector(D,Z?fe*.164:fe*(1.96+1.35*pe)),se[he].addScaledVector(T,Fe*.088*fe*Math.sin(P*4.41-9*fe)),se[he].y+=Fe*.124*fe*Math.sin(P*4.7-11*fe)}for(let he=0;he<121;he++){const fe=he/120;X.subVectors(se[Math.min(120,he+1)],se[Math.max(0,he-1)]).normalize(),V.subVectors(N.position,se[he]),$.crossVectors(X,V).normalize(),he===0&&$.lengthSq()<.3&&$.copy(T),he!==0&&$.dot(B)<0&&$.negate(),B.copy($);const Ve=p.speed.value*S(0,.051,fe),Ce=(Z?.264:1)*(.065+.081*pe+.063*Q+.035*te)*(1+fe*.96+ke*1.43)*(1+.109*Ve*Math.sin(52*fe-10*P));for(let ze=0;ze<s;ze++){const we=ze*121+he,Fe=we*2;if(E.copy(se[he]),ze>=2){const me=f[ze]+fe*(6.88+ze*.913)+Math.sin(fe*12-P*4+ze)*.34,ye=.73*Math.sin(21*fe-P*6+ze*1.321)+.26*Math.sin(15*fe-P*3.1+ze*7),Ie=Ce*(.64+.118*ze)*l[we]*(h[he]+Ve*d[he]*(.71+.49*ye)),vt=me+Ve*(1.54*ye+.053*ze+3.76*fe);E.addScaledVector(T,Ie*Math.sin(vt)).addScaledVector(A,Ie*Math.cos(vt))}const De=ze===0?Ce*2.29:ze===1?Ce*(.508-.187*Ve):ze<4?Ce*(.612-.19*Ve):(ze>9?Ce*(.067+.114*Ve):(.008+.0135*Q+.014*Ve)*(Z?.32:1))*(1-fe*.61);a.setXYZ(Fe,E.x-De*$.x,E.y-De*$.y,E.z-De*$.z),a.setXYZ(Fe+1,E.x+De*$.x,E.y+De*$.y,E.z+De*$.z)}}if(M.visible)for(let he=0;he<x;he++){const[fe,Ve,Ce,ze]=_[he],we=(fe+P*(.7+Q*.39+ze*.21))%1,Fe=we*120,De=Fe|0;E.lerpVectors(se[De],se[De+1],Fe-De);const me=(Z?.23:1)*(.44+.58*Q+.46*te)*(.15+we*1.85);E.addScaledVector(T,Ve*me).addScaledVector(A,Ce*me+(Z?.096:.33)*we),k.setXYZ(he,E.x,E.y,E.z),z.setX(he,(Z?.49:1)*(.108+.078*ze+.136*Q)*Math.sin(we*Math.PI)*(.76+.48*Math.sin(he+P*11)))}a.needsUpdate=k.needsUpdate=z.needsUpdate=!0}}function e4(){const r=[],e=[];for(let s=0;s<=9;s++){const o=s/9;for(let i=-3;i<=3;i++){const a=i/3,n=a*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*a**4-.128*o**12*(1-Math.abs(a))**3-.035*a*o**6;r.push(c,.179*a*a*(.38+.62*o)+.059*Math.sin(o*5.92+a)-.092*Math.sin(o*3.14),n);const l=r.length/3-1;s&&i>-3&&e.push(l-8,l-1,l,l-8,l,l-7)}}const t=new M0;return t.setAttribute("position",new Y0(r,3)),t.setAttribute("rib",new Y0(new Float32Array(r.length),3)),t.setIndex(e),t.computeVertexNormals(),t}function t4(){const r=[],e=[],t=[];function s(c,l,h,d,f,p=1){r.push(c,l,h),t.push(d,f,p)}const o=-.051;function i(c){const l=(c+.5)*.735,h=[.127,.122,.098,.074][Se(W(c+.5))];return[q(l)*h,w(l)*h]}for(let c=-3;c<=3;c++){const l=c*.735,h=W(c),d=[.594,.51,.371,.216][h]*(1-.007*c),f=[.102,.095,.074,.043][h],p=q(l),u=w(l),g=.016+.035*q(4.312*c),m=r.length/3;s(o,.013,0,0,0);for(let v=0;v<4;v++){const x=[0,.409,.602,.824][v]+(h===3?.142:h===2?.061:0)*(4-v)/3;for(let z=-1;z<=1;z++){let M,j,T;if(v===0&&z){const D=i(c+(z===-1?-1:0));M=D[0],j=D[1],T=(M*p+j*u)/d}else{T=v===0?[.203,.216,.242,.323][h]:x;const D=[0,1,.714,.393][v],C=f*D*z*(1+.081*w(2*v-4*c))+.028*T*T*w(c-1.89);M=p*d*T-u*C,j=u*d*T+p*C}const A=.014+.063*j*j+g*T*T+.013*w(7.41*T-c*.98)*T+.024*z*z*w(F*T);s(M+o,v===0&&z?.025:A,j,T,z)}const k=m+1+v*3;for(let z=k;z<k+2;z++)v?e.push(z-3,z,z+1,z-3,z+1,z-2):e.push(m,z,z+1)}const b=.028*w(c-1.89);s(p*d+o-u*b,.038+g,u*d+p*b,1,0),e.push(m+10,m+13,m+11,m+11,m+13,m+12)}const a=r.length/3;for(let c=0;c<=6;c++){const l=c/6,h=o+.022-.462*l,d=.056*l*l-.021*w(l*F);for(let f=-1;f<=1;f++)s(h,.013+.027*w(l*F)+.014*l+.007*(1-f*f),d+f*(.012-.005*l),l,f,-1);if(c)for(let f=a+3*c;f<a+3*c+2;f++)e.push(f-3,f+1,f,f-3,f-2,f+1)}const n=new M0;return n.setAttribute("position",new Y0(r,3)),n.setAttribute("rib",new Y0(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function nl(r){const e=r?t4():e4(),t=Array.from(e.index.array),s=t.length;let o=s;for(const i of[!1,!0]){if(r){for(let a=0;a<98;a+=14){const n=i?[1,4,13,6,3]:[1,4,7,13,9,6,3];for(let c=1;c<n.length;c++)t.push(a,a+n[c-1],a+n[c])}i||t.push(98,100,107,100,109,107,107,109,116,109,118,116)}else{const a=i?[0,3,6,9]:[0,2,4,6,8,9],n=i?[0,3,6]:[0,2,3,4,6];for(let c=1;c<a.length;c++)for(let l=1;l<n.length;l++){const h=a[c-1]*7,d=a[c]*7,f=n[l-1],p=n[l];t.push(h+f,d+f,d+p,h+f,d+p,h+p)}}i||(o=t.length)}return e.setIndex(t),{shape:e,ranges:[[0,s],[s,o-s],[o,t.length-o]]}}const s4=`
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
`,o4=At+xs+`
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
`;function no(r,e){const t=r*r+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-H(0,Se((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:yh(r,e)+.009}const i4=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],a4=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function n4(r){const e=ne(6732),t=[],s=[],{r:o}=r,i=new Set,a=new je({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:s4,fragmentShader:o4,side:ht,vertexColors:!1}),n=[nl(!1),nl(!0)],c=P=>{const{x:U,z:N}=P,Q=no(U,N),te=Je(U,N);P.liquid=te>Q,P.fall=P.liquid?te:Q+.003+.008*P.seed,P.liquid?P.pitch=P.roll=0:(P.pitch=Math.atan2(no(U+.047,N)-no(U-.047,N),.094),P.roll=Math.atan2(no(U,N-.047)-no(U,N+.047),.094)),P.y=P.fall,P.dy=P.dx=P.dz=0,P.air=!1,P.vortex=0,P.spin=0,P.rest=0,P.age=0},l=(P,U)=>{P.x=P.homeX,P.z=P.homeZ,P.air=!0,P.age=P.rest=0,P.y=U+.9+3.1*e(),P.dx=.13+e()*.5,P.dz=e()*.46-.31,P.dy=-.43-e()*.613,P.pitch=e()*F,P.roll=e()*F,P.spin=e()*4+2.8,P.vortex=0};function h(P,U,N,Q,te,Y=!1,I=!1){const ce=[],Z=ue(P,U),{shape:ee,ranges:ge}=n[Y?1:0],pe=new Jo;pe.setIndex(ee.index);for(const fe of["position","normal","rib"])pe.setAttribute(fe,ee.getAttribute(fe));const be=new Y2(new Float32Array(N*8),8);be.setUsage(K0),pe.setAttribute("atSize",new Z1(be,4,0)),pe.setAttribute("spin",new Z1(be,4,4));const le=new vs(new Float32Array(N*4),4);pe.setAttribute("ink",le);const ke=new Et(pe,a);ke.name=Y?"红枫 · 落叶":"桃花 · 落英",ke.renderOrder=3,ke.frustumCulled=!1,ke.visible=!1,o.effects.add(ke);const Me=Y?i4:a4,ve=new g0,he=Z+te;for(let fe=0;fe<N;fe++){const Ve=e()*G,Ce=!I&&fe%12===1,ze=(Ce?.31+e()*.37:.073+e()**.83)*Q,we=P+ze*q(Ve)+(Y?-.81:0),Fe=U+ze*w(Ve);if(we**2+Fe**2<1.55**2||Y&&(we>10||Fe<-6.3)||!Ce&&S0(we,Fe)>1.37)continue;const De=e(),me={x:we,z:Fe,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*G,roll:0,pitch:0,size:(Y?.076:.041)*(1+De),seed:De,homeX:we,homeZ:Fe,age:0,rest:0,sky:Ce,air:!1};c(me),Ce&&(l(me,he),me.y=L(me.fall,me.y,e())),ve.set(Me[Se(e()*Me.length)]).multiplyScalar((.74+e()*.54)*(Y?.871:1.19)),le.setXYZW(ce.length,ve.r,ve.g,ve.b,e()),ce.push(me)}if(!I){const fe=ce[0];fe.sky=!0,fe.air=!1,fe.rest=20,fe.size=Y?.103:.057,i.add(fe),Y&&le.setXYZ(0,1.11,.115,.021)}pe.instanceCount=ce.length,t.push({x:P,y:he,z:U,reach:Q,ranges:ge,leaves:ce,mesh:ke,data:be,catchment:I?0:Q*.832})}h(si.x,si.z,1640,7.93,3.38,!0),h(Uo.x,Uo.z,2140,10.72,3.21);for(const[P,U,N]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])h(P,U,Math.round(52*N),N,N*.4);for(const[P,U]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])h(P,U,324,7.4,0,!1,!0);const d=y(),f=y(),p=y(),u=y(),g=y(),m=new We;let b,v=0,x=0,k=0,z=0;function M(){const P=r.actor,U=P.pos;let N=-1,Q=1;for(let ee=0;ee<t.length;ee++){const{x:ge,z:pe,catchment:be}=t[ee];if(!be)continue;const le=oe(ge-U.x,pe-U.z)/be;le<Q&&(Q=le,N=ee)}if(N<0)return;const{leaves:te,y:Y}=t[N];f.set(-.221,1.325,-.516).applyQuaternion(P.model.quaternion).add(U);const I=p.set(-.664,2.892,-.768).applyQuaternion(P.model.quaternion).add(U);let ce=1.15,Z;for(let ee=1;ee<te.length*.48;ee++){const ge=te[ee];if(!ge.sky||!ge.air||ge.vortex>.1||ge.y-U.y<2.27||ge.size>(N===0?.111:.064))continue;const pe=oe(I.x-ge.x,(I.y-ge.y)*.86,I.z-ge.z);pe<ce&&(ce=pe,Z=ge)}return Z||(Z=te[0],l(Z,Y),Z.x=I.x,Z.y=I.y,Z.z=I.z),b=Z,d.set(b.x,b.y,b.z),u.set(b.dx,b.dy,b.dz).clampLength(0,1.53),v=b.theta,x=Be(b.pitch),k=Be(b.roll),z=b.age,N===0?"maple":"peach"}function j(P){const U=b;if(!U)return;const N=r.actor,Q=N.movement.repose.palm,te=Q.time;if(Q.active&&["photo","menu","options","album","help","confirm"].includes(r.mode))return;if(!Q.active||te>=o2||r.zone!=="surface"||r.mode!=="play"){if(z>=Go){const be=U.sign;U.dx+=.427+.18*be,U.dy=H(.29,U.dy*.42+.71),U.dz-=.22,U.vortex=.185,U.spin=3.94}b=void 0;return}const Y=R(te/Go),I=w(F*Y)**2,ce=Y*Y*(3-2*Y),Z=Go*Y*(1-Y)**2,ee=S(.72,1,Y),ge=Qp(N,Q.kind==="peach");p.copy(f).lerp(ge,ee),p.lerp(d,1-ce).addScaledVector(u,Z),p.x+=I*(.127+.203*w(8.63*Y+U.seed)),p.z+=I*(.12*q(10.22*Y+U.seed)-.068),p.y+=.923*Y*Y*(1-Y)+I*.082*w(12*Y),te>Go&&(p.y+=.008*w(F*R((te-Go)/.135))),g.set(1,0,0).applyQuaternion(N.b.handL.getWorldQuaternion(m));const pe=S(.32,1,Y);U.pitch=L(x+.573*I*w(9.43*Y),-Math.asin(R(g.x,-1,1)),pe),U.roll=L(k-.49*I*q(12.51*Y),Math.atan2(g.z,g.y),pe),U.theta=v+U.sign*(Y*(2-Y)*2.63+I*.238),P>0&&(U.dx=R((p.x-U.x)/P,-1.7,1.7),U.dy=R((p.y-U.y)/P,-2.2,1.4),U.dz=R((p.z-U.z)/P,-1.7,1.7)),U.x=p.x,U.y=p.y,U.z=p.z,U.age+=P,z=te}const T=y(),A=y(),D=y(),C=y();let E=-1,V=0,B=0;function $({name:P,at:U,power:N,actor:Q}){if(r.zone!=="surface")return;const te=Q||r.actor,Y=P==="step"||P==="jump"||P==="land"||P==="splash",I=P==="dodge",ce=P==="swing"||P==="strong"||P==="skill"||P==="burst"||P==="spell"||P==="parry";if(!Y&&!I&&!ce)return;const Z=Y?P==="step"?.49:.96:I?1.67:P==="swing"?1.92:P==="strong"?2.48:3.98,ee=Y?P==="step"?.81*N:1.14:I?2.1:P==="swing"?1.55:P==="strong"?2.23:2.91,ge=te.mood==="reverse"||te.mood==="finish"?-1:1;s.push({x:U.x,y:U.y,z:U.z,vx:w(te.yaw),vz:-q(te.yaw),radius:Z,power:ee,side:ge*(ce?1.72:I?1.37:.24)})}function X(P,U,N,Q,te){Q<=.058||(P.air=!0,P.vortex=H(P.vortex,.84*Q),P.dx+=U*Q,P.dz+=N*Q,P.dy=J(4.82,H(P.dy,.35)+Q*(1.32+P.seed*.94)),P.spin=J(21,P.spin+Q*(6.75+P.seed*5.9)),P.sign=te<0?-1:1,P.age=0)}function _(P,U,N,Q,te){const Y=P.seed;P.age+=N;const I=P.theta;if(P.vortex>.006){const ke=P.vortex*N*(4.33+Y*7.91),Me=w(P.age*12+Y*G);P.dx+=ke*(q(I)*.37-P.sign*w(I)*Me),P.dz+=ke*(w(I)*.37+P.sign*q(I)*Me),P.dy+=ke*(.46+Me*.53),P.vortex*=Math.exp(-5.67*N)}const ce=w(U*1.46+P.z*.25+P.x*.57)+.37*q(U*3.1+P.z*.73-.23*P.x),Z=q(U*5.21+Y*G+P.pitch*.32),ee=N*(1.91+1.33*Y),ge=.33+1.12*te+.34*ce;P.dx+=ee*(ge+.45*Z-P.dx),P.dz+=ee*(.24*ce-.17+.73*w(U*3.9+P.x*1.5)-P.dz);const pe=P.dy>0?4.36+.97*Y:3.47+2.41*Y;if(P.dy-=N*(pe+P.dy*(P.dy>0?.76:4.81+1.79*Z)),P.theta+=N*P.spin*P.sign,P.spin+=N*(2.07+2.17*Y-P.spin)*1.78,P.pitch+=N*(1.99+Z*1.166+Y*1.06+P.vortex)*P.sign,P.roll+=N*(1.24+ce+w(P.age*6.19)),P.x+=P.dx*N,P.y+=P.dy*N,P.z+=P.dz*N,P.y>P.fall+.28&&P.age<.54)return;const be=no(P.x,P.z),le=Je(P.x,P.z);P.fall=H(be,le),P.y<=P.fall+.009&&P.dy<=0?((P.y<P.fall-.28||oe(P.x-P.homeX,P.z-P.homeZ)>13)&&(P.x=P.homeX,P.z=P.homeZ),c(P)):P.age>14&&(P.x=P.homeX,P.z=P.homeZ,c(P))}function se(P){const U=r.actor,N=U.pos,Q=r.r.cam.position,te=r.time,Y=o.air.active,I=r.zone==="surface",ce=P<=1e-4||E<0,Z=ce?0:P;E=te;const ee=U.tip(-1.18,A),ge=U.mood,pe=U.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(ge),be=!ce&&pe?J(22,T.distanceTo(ee)/P):0;!ce&&D.distanceToSquared(N)<1.21?C.subVectors(N,D).multiplyScalar(1/P):C.setScalar(0);const le=J(16,C.length()),ke=C.x/(le||1),Me=C.z/(le||1),ve=ge==="dodge"||ge==="lunge"?1.53:.74,he=R(1-Y.wet*.46-Y.frost*.81);Z&&b&&j(Z);const fe=U.mat.uniforms.uLeaf.value;b?fe.set(b.x,b.y,b.z,b.size):fe.w=0,V=B=0;const Ve=.5*o.sceneTarget.height*o.cam.projectionMatrix.elements[5];for(const Ce of t){const{mesh:ze,leaves:we,x:Fe,z:De,y:me,data:ye}=Ce,Ie=oe(Fe-Q.x,De-Q.z);if(ze.visible=I&&Ie<44&&W(me-Q.y)<32,!ze.visible)continue;const vt=o.quality===0?.51:o.quality===1?.81:1,Z0=H(.1,Ie-Ce.reach*.92),Ge=Ve*.094/Z0,[ks,Ys]=Ce.ranges[Ge>13?0:Ge>5?1:2];ze.geometry.setDrawRange(ks,Ys);const yt=ze.geometry.instanceCount=Se(we.length*vt*S(44,23,Ie)),o0=ye.array;for(let To=0;To<yt;To++){const re=we[To],$s=re.x-N.x,zs=re.z-N.z,Fo=$s*$s+zs*zs,Un=re.y-N.y;if(Z&&re!==b&&(re.air||re.rest<12||!i.has(re))){for(const ft of s){const xt=re.x-ft.x,wt=re.z-ft.z,J0=xt*xt+wt*wt;if(J0>=ft.radius**2||W(re.y-ft.y)>(ft.radius<1?.46:1.74))continue;const es=Math.sqrt(J0)+.043,ca=ft.power*S(1,.04,es/ft.radius)*(.48+re.seed*.72),i0=ft.side*R(1-es/ft.radius,.42,1);X(re,(xt-wt*i0)/es+ft.vx*.69,(wt+xt*i0)/es+ft.vz*.69,ca*he,i0)}if(Fo<9&&W(Un)<2.31){if(be>3.42){const ft=fn(re.x,re.z,T.x,T.z,ee.x,ee.z),xt=re.x-L(T.x,ee.x,ft),wt=re.z-L(T.z,ee.z,ft),J0=oe(xt,wt,(re.y-L(T.y,ee.y,ft))*.623);if(J0<1.63){const es=S(1.63,.03,J0)*be*Z*2.21*he;X(re,xt*.41+(ee.x-T.x)*3.4,wt*.41+(ee.z-T.z)*3.4,es,ge==="reverse"?-1:1)}}if(le>.91&&W(Un)<ve&&Fo<ve*ve){const xt=Me*$s-ke*zs<0?-1:1,wt=Z*S(ve,0,Math.sqrt(Fo))*le*(1.28+ve*.63)*he;X(re,ke+xt*Me*2.1,Me-xt*ke*2.1,wt,xt)}}if(re.air)_(re,te,Z,me,Y.wind);else if(re.liquid){re.rest+=Z;const ft=re.x,xt=re.z;re.x+=Z*(.083+.143*w(te+re.seed*4)),re.z+=Z*(.214+.49*re.seed);const wt=Je(re.x,re.z);wt<no(re.x,re.z)||W(wt-re.fall)>.6?(re.x=ft,re.z=xt,c(re),re.liquid=!1):(re.fall=wt,re.y=wt+.032+.02*w(re.z*2.61+re.x*1.77-te*2.37),re.theta+=Z*.43),re.rest>19&&(re.x=re.homeX,re.z=re.homeZ,c(re))}else re.sky&&(re.rest+=Z,re.rest>2.1+7.3*re.seed&&!i.has(re)&&l(re,me))}re.air&&B++;const q0=To*8;let Ks=re===b&&!U.model.visible?0:re.size;re.sky&&(Ks*=re.air?S(0,.21,re.age):1-S(1.17+7.3*re.seed,2.1+7.3*re.seed,re.rest)),!re.air&&Y.frost>.35&&(Ks*=1-S(.31,.94,Y.frost-.39*re.seed)),o0[q0]=re.x,o0[q0+1]=re.y,o0[q0+2]=re.z,o0[q0+3]=Ks,o0[q0+4]=re.theta,o0[q0+5]=re.pitch,o0[q0+6]=re.roll,o0[q0+7]=re.air?1:0}ye.clearUpdateRanges(),yt>0&&ye.addUpdateRange(0,yt*8),ye.needsUpdate=!0,V+=yt}D.copy(N),T.copy(A),s.length=0}return{update:se,signal:$,invite:M,get carried(){return b},get active(){return V},get aloft(){return B}}}const r4=`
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
}`,c4=At+`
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
}`,j2={blending:_2,blendSrc:K2,blendDst:$2,transparent:!0,depthWrite:!1,side:ht,forceSinglePass:!0},Wa=16748068,Oa=8316159,As=16767626,rl=16184807,qt=ne(29087),He=r=>r*(2*qt()-1),cl=()=>y(He(1),qt(),He(1)),Re=(r,e)=>L(r,e,qt()),Na=new g0,w1=2048;function Si(r){return new vs(new Float32Array(w1*r),r).setUsage(K0)}class l4{constructor(e){this.g=e;const t=new Jo;t.setAttribute("position",et([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",et([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=w1,this.seeds.array.fill(-50);const s=new je({...j2,uniforms:e.r.uniforms,vertexShader:r4,fragmentShader:c4});this.obj=ws(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=Si(4);flags=Si(4);origins=Si(3);velocity=Si(3);color=Si(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,a=y(),n=0,c=1,l=1,h=0){const d=this.ix;this.ix=(d+1)%w1,Na.set(s).multiplyScalar(l),this.seeds.setXYZW(d,this.g.time+h,i,o,c),this.flags.setXYZW(d,t,n,qt()*G,qt()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,a.x,a.y,a.z),this.color.setXYZ(d,Na.r,Na.g,Na.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const Qa=73,h4=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,d4=`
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
}`;class f4{constructor(e,t){this.g=e,this.a=t;const s=[];for(let i=1;i<Qa;i++){const a=i*2;s.push(a-2,a-1,a,a-1,a+1,a)}this.geo.setIndex(s),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const o=new je({...j2,uniforms:{uColor:{value:this.color}},vertexShader:h4,fragmentShader:d4});this.m=ws(this.geo,o,e.r.effects,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}g;a;poses=[];p=new z0(new Float32Array(Qa*6),3).setUsage(K0);uv=new z0(new Float32Array(Qa*4),2).setUsage(K0);geo=new M0;color=new g0;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",a=t==="lunge"||t==="riposte",n=t==="burst"||t==="wheel",c=i?.381:a?.227:n?.231:.247,l=i?.695:a?.643:n?.84:.624,h=this.a.sword&&(i||a||n||t==="light"||t==="reverse")&&s>c&&s<l,d=o?.203:.135;if(h&&e-this.lastTime>.0061){const f=this.a.tip(-.181),p=this.a.tip(a?-1.247:o?-1.56:-1.144),u=this.poses[0];if(u&&e-u.time<.097&&u.a.distanceToSquared(f)<1.63){const g=u.b.clone().sub(u.a),m=p.clone().sub(f),b=Math.min(13,Math.ceil(g.angleTo(m)/.127)),v=m.length();for(let x=1;x<b;x++){const k=x/b,z=u.a.clone().lerp(f,k),M=g.clone().lerp(m,k).setLength(v).add(z);this.poses.unshift({a:z,b:M,time:L(u.time,e,k)})}}else u&&(this.poses.length=0);this.poses.unshift({time:e,a:f,b:p}),this.lastTime=e,this.color.set(this.a===this.g.actor?o||this.g.s.weapon==="river"?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>Qa||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:f,a:p,b:u},g)=>{const m=(e-f)/d;this.p.setXYZ(2*g,p.x,p.y,p.z),this.p.setXYZ(2*g+1,u.x,u.y,u.z),this.uv.setXY(2*g,0,m),this.uv.setXY(2*g+1,1,m)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class p4{constructor(e){this.g=e,this.waves=Xu(e),this.wake=M2(e.r.effects,!0),this.leaves=n4(e),this.showers=Pd(e),this.air=new l4(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new f4(e,t))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new g0(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=H(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const a=y(He(1),He(.924)+.423,He(1)).normalize().multiplyScalar(s*Re(.28,1.16));this.air.point(e,1,qt()>.56?t:As,Re(.017,.047),Re(.18,.49),a,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}scaleSparks(e,t){const s=t>=.96,o=s?74:31,i=e.clone();for(let a=0;a<o;a++){const n=qt()*G,c=Re(.45,s?3.93:2.35)*t,l=Re(.096,s?2.19:1.21)*t,h=Re(.027,.053);i.copy(e),i.x+=h*w(n),i.z+=h*q(n),i.y+=.006;const d=Re(.0029,.0091),f=y(w(n)*c,l,q(n)*c),p=qt()>.31?16756024:16739097,u=Re(.11,.461),g=(l+Math.sqrt(l*l+.11772))/9.81,m=g<u&&(!s||Math.abs((h+g*c)*q(n))<.127&&Math.abs((h+g*c)*w(n))<.31);this.air.point(i,1,p,d,m?g:u,f,-9.81,1,3.72),m&&(i.addScaledVector(f,g),i.y=e.y+.002,f.multiplyScalar(.336),f.y+=.078,this.air.point(i,1,Wa,d*.78,J(u-g,.137),f,-9.81,.92,2.8,g))}this.air.point(e,0,Wa,s?.271:.16,.133,y(),0,.928,2.08),s&&this.glow(e,Wa,.657)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,a=this.air,n=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?As:t==="parry"||t==="perfect"||t==="clash"?Oa:Wa;t==="execute"&&(n.y+=1.14),this.sparks(n,l,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(n,l,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&a.point(n,4,rl,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&o>.32&&Ae(n,this.g.r.cam.position)<19&&this.scaleSparks(n,o),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,h=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(n,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const u of["footL","footR"]){const g=l.actor.socket(u,y(0,-.096,-.047));g.y=n.y,l.r.shelter.mark(g,l.actor.yaw,l.time)}}const d=l.zone==="surface"&&h.frost>.31,f=l.zone==="surface"&&h.wet>.4,p=t==="step"?d?5:2:t==="dodge"?15:7;for(let u=0;u<p;u++){const g=cl().multiplyScalar(.62);f&&!d?a.point(n,1,11982577,Re(.008,.019),Re(.1,.27),g,-4.6,.47):a.point(n,2,d?16120575:15257514,Re(.1,.414),Re(.19,.57),g,-.4,t==="step"?d?.31:.14:.32)}}if(t==="splash"){n.y=this.g.world.c.water(n.x,n.z)+.072;const l=c.uWakes.value,h=R(o*.82+this.g.actor.speed*.063,.46,1.63);l[this.waterIndex++%l.length].set(n.x,n.z,c.uTime.value,h),a.point(n,5,11334655,1.14*h,.51,y(),0,.48);for(let d=0;d<Math.ceil(22*h);d++){const f=cl().multiplyScalar(Re(.65,2.35)*h);f.y=Math.abs(f.y)*.68+Re(.28,1.3)*h,a.point(n,d%4?1:2,d%3?14086655:14811135,Re(.013,.047)*h*(d%4?1:2.6),Re(.192,.43),f,-9.8,d%4?.84:.41)}}if(t==="warning"&&(a.point(n,0,16723993,1.23,.53,y(),0,.57,1.65),a.point(n,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=y(n.x,n.y+.92,n.z),h=t==="burst",d=h?68:t==="spell"?16:22;for(let f=0;f<d;f++){const p=f*2.399963,u=h?Re(2.8,7.39):Re(.74,3.64),g=y(q(p)*u,He(1.7),w(p)*u),m=l.clone().addScaledVector(g,.096);a.point(m,1,qt()>.67?16771257:9436654,Re(.008,.021),Re(.213,.59),g,-2.65,.84,2.25,(h?.481:.158)+qt()*.17)}this.glow(l,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",h=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?As:Oa,d=t==="take"?13:l?48:86;for(let f=0;f<d;f++){const p=y(He(.67),Re(.36,2.14),He(.67)),u=y(He(.37),qt()*(l?1.35:.48),He(.37));a.point(n.clone().add(u),l?1:4,h,l?Re(.007,.025):Re(.032,.24),Re(.49,1.51),p,l?-1.74:-.392,.78,1.72,Re(0,.46))}!l&&t!=="take"&&this.glow(n,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,a=o.cam.position,n=e.zone,c=R(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),n==="surface"&&e.world.cranes.update(t,i);const l=o.quality,h=o.uniforms.uDay.value,d=l>1?1:l===1?.71:.43;if(n!==this.lastZone){this.lastZone=n,s.clear();for(const f of this.ribbons)f.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const b of this.ribbons)b.update(t);const f=e.actor,p=f.phase,g=f.sword&&(f.mood==="lunge"||f.mood==="riposte")?S(.177,.313,p)*S(.722,.456,p):0;this.waves(),this.wake(t,f.model,o.cam,.92,.59,1,g*.751,!1,g>0?f.tip(-1.084,this.edge):void 0);const m=n==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const v of e.markers.entries){if(!v.body.visible||Ae(v.pos,a)>24||v.q.zone!==n)continue;const x=v.q.kind,k=v.pos;if(x==="herb"||x==="ore"||x==="chest"&&!e.s.opened.includes(v.q.id)){if(qt()>.881){const z=k.clone().add(y(0,x==="ore"?.42:x==="herb"?.63:.907,0));s.point(z,4,As,.226,.614,y(0,.09,0),0,.93,2.1)}}else if(x==="seal"||x==="blade"||x==="circle"||x==="eye"){const z=x==="seal",M=x!=="circle"||e.s.circles.includes(v.q.id),j=k.clone().add(y(He(.39),.19,He(.39))),T=z?16733484:M?Oa:As;qt()>.31&&s.point(j,4,T,.094,1.36,y(He(.16),.96,He(.16)),-.29,1,2.16),z&&(s.point(j,2,2364716,.71,1.32,y(He(.14),1.113,He(.14)),0,.72),qt()>.51&&s.point(j,0,15877156,1.27,.79,y(0,.31,0),0,.12,1.08))}}const b=y(i.x+He(9.41),i.y+qt()*6,i.z+He(9.31));if(m)s.point(b,4,Oa,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const v=h<.72;s.point(b,v?4:0,v?13168497:As,v?.115:.054,Re(2.7,5.36),y(.36,He(.25),.092),0,v?.81:.51,2.3),v&&s.point(b,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!m){if(this.oven+=c,this.oven>=.023/d&&Ae(a,o.uniforms.uFlame.value)<46){this.oven=0;const v=o.uniforms.uFlame.value.clone().add(y(He(.599),-.228,He(.122)-.417));s.point(v,1,16759380,Re(.004,.012),Re(.55,.94),y(He(.24),Re(.79,1.65),.124),-.71,1.17,2.03),qt()>.69&&s.point(y(13.1+He(.25),12.51,-6.71+He(.25)),2,12964822,Re(.061,.213),Re(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/d){this.chimney=0;for(const b of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])Ae(b,a)<122&&s.point(b,2,12829110,1.83+qt()*1.08,Re(4.69,6.88),y(-.63+He(.27),1.14+He(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/d){this.mist=0;for(const b of Dn){if(Ae(a,b)>85)continue;const v=y(b.x+He(b.w*.47),b.bottom+.02,b.z+4.1+He(1.82));s.point(v,6,15398911,Re(1.13,3.83),1.67,y(He(1.1),2.76+He(1.21),1.37),-1.38,.22),s.point(v,5,13823487,Re(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let x=0;x<4;x++)s.point(v,1,rl,.043,.76,y(He(2.19),Re(2.2,3.91),Re(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const b=qn(e.s);if(b&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const v=b.x-i.x,x=b.z-i.z,k=oe(v,x),z=(3.6-this.travel)%1.21,M=R(z/1.21)*J(k,8.31),j=w(z*G)*.34;if(k>.1){const T=i.x+(v*M-x*j)/k,A=i.z+(x*M+v*j)/k,D=y(T,R(e.world.c.support(T,A)+1.07,i.y-.69,i.y+3.11)+.42*w(z*3.13),A);s.point(D,4,As,.118,.73,y(He(.21),.31,He(.21)),0,1,3.9),s.point(D,0,As,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const u4=[0,2,4,7,9],ro=r=>146.83238*2**(Math.floor(r/5)+u4[(r%5+5)%5]/12),m4=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],g4=[0,-2,-1,-3,0,-2,-4,0],b4=ph.flatMap(r=>ys(r,2)),co=(r,e,t,s=.08)=>r.setTargetAtTime(e,t,s);class v4{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=ne(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let n=0;n<2;n++){const c=o.getChannelData(n);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),a=i.getChannelData(0);for(let n=0;n<a.length;n++)a[n]=this.rnd()*2-1;for(const[n,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=n,h.Q.value=c;const d=e.createStereoPanner();d.connect(this.ambient);const f=this.bus(d,0);l.connect(h).connect(f),l.start(0,this.rnd()*3),this.bands.push({vol:f,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,a,n,c,l=!1){const h=this.ctx,d=h.createGain(),f=h.createStereoPanner();f.pan.value=R(n,-1,1),t.connect(d).connect(f).connect(c);const p=d.gain;p.setValueAtTime(0,s),p.linearRampToValueAtTime(a,s+i),l?(p.linearRampToValueAtTime(.81*a,s+o*.69),p.linearRampToValueAtTime(0,s+o)):p.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,a,n="sine",c=this.effects,l=.004,h=!1){const d=this.ctx.createOscillator();return d.type=n,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+J(.18,o*.8)),this.envelope(d,d,e,o,J(o*.3,l),i,a,c,h),d}air(e,t,s,o,i,a,n=.8,c=this.effects,l=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const f=h.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(t,e),f.frequency.exponentialRampToValueAtTime(s,e+o*.72),f.Q.value=n,d.connect(f),this.envelope(d,f,e,o,J(o*.5,l),i,a,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=ro(e),a=o/i-.5,n=Math.floor(a),c=a-n;t=s.createBuffer(1,Math.floor(o*(2.8+J(1,220/i))),o);const l=t.getChannelData(0);let h=0;for(let p=0;p<n;p++)h+=l[p]=.37*(this.rnd()*2-1)+.4*w(G*p/a)+.18*w(2*G*p/a)+.12*w(3*G*p/a);h/=n;for(let p=0;p<n;p++)l[p]-=h;let d=0;const f=Math.exp(-1.94/i);for(let p=n;p<l.length;p++){const u=l[p-n]*(1-c)+(l[p-n-1]||0)*c;l[p]=(u+d)*.5*f,d=u}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const a=this.ctx,n=a.createBufferSource();n.buffer=this.string(t),n.detune.value=(this.rnd()-.5)*4,this.envelope(n,n,e,n.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=ro(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const a=this.ctx.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(a);for(const[n,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*n,o*n,s,c,.31,"sine",this.music,.085,!0);a.connect(l.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,a=this.effects){for(const[n,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*n;this.tone(e,h*1.007,h,s*l,c*o,i,"sine",a)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,a=g4[i],n=m4[i],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,a+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,ro(a),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=a+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,ro(l),ro(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,ro(5+i%4),3.3,.029,-.32,this.music);else{const l=n[o];if(l>=0){const h=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let d=1;for(;o+d<16&&n[o+d]<0;)d++;h&&o+d<18&&this.reed(e,l,J(d+.05,4)*c),(!h||d>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(o===14&&i%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,a+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,a=t-o.z;return R((i*q(s)+a*w(s))/H(2,oe(i,a)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",a=s.prefs,n=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-S(-.1,.31,w((s.s.hour-6)*G/24)),l=i?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),co(this.master.gain,a.volume,t,.04),co(this.effects.gain,a.sound*.91,t,.04),co(this.music.gain,a.music*(n?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),co(this.ambient.gain,a.ambience*(n?1:.48),t,.19),co(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,c);let d=0,f=0,p=0,u=0;if(i)d=.67;else{let x=1/0;for(const k of b4){const z=o.distanceToSquared(k);z<x&&(x=z,f=this.pan(k.x,k.z))}d=1-S(3.3,19,Math.sqrt(x));for(const k of Dn){const z=oe(Ae(o,k),o.y-R(o.y,k.bottom,k.top)),M=1-S(2,59,z);M>p&&(p=M,u=this.pan(k.x,k.z))}}const g=i?0:1-S(2,12,oe(Ae(o,{x:13.2,z:-10.1}),o.y-13)),m=s.ride.active&&s.mode==="play"?s.ride.speed:0,b=(i?.65:1+J(1.53,H(0,o.y-13)*.022)+m*1.87)*(.91+.12*w(t*.59)+.15*w(t*.934)+.14*w(t*.21)),v=(x,k,z)=>{const M=this.bands[x];co(M.vol.gain,k,t,.18),co(M.pan.pan,z,t,.1)};if(v(0,.143*b+p*.36,.21*w(t*.43)),v(1,.055*b+p*.16,-.51),v(2,.012*b+d*.081+m*.169,m>.1?s.ride.bank:f),v(3,p*.39+g*.126,p>g?u:this.pan(13,-10)),v(4,.067*p+.041*d,u*.71),v(5,.152*l,-.47),v(6,.134*l,.46),v(7,.043*l,-.52),v(8,.027*l,.67),t>this.nextWild){const x=this.rnd()*1.48-.74;if(!i&&!h&&l<.59)if(c<.53){const k=1570+this.rnd()*1190,z=Math.floor(2+this.rnd()*4);for(let M=0;M<z;M++){const j=k*(.88+this.rnd()*.22),T=t+.164*M;this.tone(T,j*.9,j*1.21,.102,.012,x,"sine",this.ambient,.025,!0),this.tone(T+.071,j*1.21,j*.94,.081,.01,x,"sine",this.ambient,.006,!0)}}else for(let k=0;k<9;k++)this.tone(t+k*.094,4520,4820,.057,.008,x,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,x,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,x,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||c>.5?2.6:7.25)}if(t>this.nextDrip){const x=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,f+x*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,x,.83,this.ambient,.001),g>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*g,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const a=R(s,.22,1.84)/(1+i*.092+i*i*.0023),n=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(u,g=.09,m=.8,b=0)=>this.strike(n+b,u*l,m,g*a,c),d=(u,g,m=.25,b=0)=>this.tone(n+b,u*l,u*.33,m,g*a,c),f=(u,g,m,b,v=.008,x=0,k=.74)=>this.air(n+x,u*l,g,m,b*a,c,k,this.effects,v),p=(u,g=.111,m=.1)=>u.forEach((b,v)=>this.pluck(n+v*g,b,m*a,c,this.effects));switch(e){case"step":case"land":case"jump":{const u=lt(t.x,t.z),g=u&&u.name!=="stone",m=this.g.zone==="surface"&&!u&&Pe(t.x,t.z)<.44&&oe(t.x,t.z)>10,b=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(g?178:137,.133*b,.14),g&&(h(344,.021,.124),d(243,.081,.1,.039)),f(m?2750:1651,510,.19,(m?.26:.186)*b,.005),this.air(n+.036,m?3900:2400,940,.17,.082*a*b,.14*this.alternate,.96,this.effects,.017);break}case"splash":f(820,3215,.43,.44,.034);for(let u=0;u<5;u++)this.tone(n+.026*u,320+u*114,1121+u*113,.099,.044*a,c);break;case"swing":case"strong":case"dodge":case"wind":{const u=e==="strong",g=u?1.52:1;f(176/g,2320,.322*g,.85,.092*g,.016,1.57),f(1150,112,.38*g,.58,.051,.129*g),e!=="dodge"&&h(1524,.032,.5,.134*g),u&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const u=e==="burst";f(270,4230,u?.93:.69,.57,.16,.011,1.78),f(2183,121,u?1.49:.87,.66,.135,.159),d(135,.29,u?1.6:.75,.28),p(u?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),u&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),f(1780,189,.292,.78,.003),f(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const u=e==="forge",g=e==="perfect"||e==="parry";f(4150,1390,.26,u?.34:.68,.003),h(u?854:g?1191:693,g?.166:u?.087:.132,g?1.91:.72),d(u?336:177,u?.081:.235),g&&(h(741,.09,1.7,.048),f(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),f(2146,186,.71,.44,.01);for(let u=0;u<6;u++)h(385+718*this.rnd(),.037,.38,u*.038);break;case"return":case"draw":f(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":p(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(f(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":p(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),f(620,3640,.86,.14,.27),h(ro(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),f(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":f(1300,3870,.22,.169,.04),p([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":f(2470,980,.074,.106,.002),this.tone(n,e==="lock"?1050:720,680,.107,.056*a,c);break;default:f(915,390,.27,.17)}}}const l0=(r,e,t,s,o,i,a,n=54)=>({place:en[r],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:a,fov:n}),us=[l0("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),l0("well",-1.8,1.69,18,-.316,2.76,13.92,57),l0("smith",6.54,-1.4,2,.048,2.97,11.59,56),l0("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),l0("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),l0("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),l0("bamboo",44.03,52.55,160,.059,2.96,12.64,57),l0("walk",75.13,-104.4,164,-.079,3.02,9.27,56),l0("rope",75.89,-117.76,69,.027,3.04,11.32,59),l0("brook",37.31,15.49,36,.004,2.94,10.37,56),l0("valley",-15.3,73.69,16,-.188,2.9,14.23,59),l0("road",1.74,-75.25,-5,.192,3.02,11.63,58),l0("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)];class y4{index=-1;time=0;start=0;lens=new q1;player=y();lamp=y();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new na(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new d2(e.r,t,e.world.land)}this.double.equipment(e.s.gear,e.s.weapon)}draw(e,t){const s=this.double,o=this.follow,{r:i,world:a}=e,n=us[this.index],c=this.time+=t,l=c-this.start,h=i.cam,d=this.lens.copy(h),f=R((1.21-h.aspect)/.47),p=i.gl.domElement.width,u=i.gl.domElement.height,g=e.actor.model.visible;this.player.copy(i.uniforms.uPlayer.value),this.lamp.copy(i.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const m of i.effects.children)m.visible&&m!==a.clouds&&(m.visible=!1,this.hidden.push(m));try{i.cam=d,this.pending&&(this.pending=!1,s.pos.set(n.x,a.land.support(n.x,n.z),n.z),s.yaw=n.yaw,o.reset(n.yaw,n.pitch),s.pose(0));const m=w(l*.22);s.look=.12*w(1.07*c+.6),s.pose(t),o.yaw=n.yaw+.052*m,o.range=n.range+.46+.094*w(c*.53),o.shift=.89,o.pitch=n.pitch-.018+.011*w(.41*l),o.fov=n.fov+1.2,o.frame(t),d.setViewOffset(p,u,-p*.132*(1-f),u*(.037+.186*f),p,u),d.updateMatrixWorld(),a.update(n.hour),a.cranes.update(e.time+c,s.pos),i.shelter.begin(),i.shelter.feet(s,d.position);for(const b of e.people.all)i.shelter.feet(b.a,d.position);i.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=g,i.cam=h,i.uniforms.uPlayer.value.copy(this.player),i.uniforms.uLantern.value.copy(this.lamp);for(const m of this.hidden)m.visible=!0;this.hidden.length=0}}}class x4{slot=6;item=13;close=!1;gear=[];showing=0;target=y();grip={at:y(),dir:y(),face:y()};centre=y(0,.958,0);span=2.074;pitch=.092;reset(e){this.showing=0,this.centre.set(0,e==="realm"?.462:e==="gear"?.958:1.2,0),this.span=e==="realm"?1.478:e==="gear"?2.074:1.35,this.pitch=e==="realm"?.157:e==="gear"?.092:.096}select(e,t,s){return this.item=t,this.slot=e,this.close=s,this.close?t===11?1.797:[.642,.108,-1.049,-.753,-.633,-.532,.165][e]:0}pose(e,t,s,o,i){const a=t==="realm",n=t==="gear",c=n&&this.close&&this.slot===6;c?e.carry.progress>.728&&(this.showing=R(this.showing+i*2.314)):this.showing=R(this.showing-i*3.89);const l=S(0,1,this.showing),h=.021*w(o*1.26)+.015*q(o*.67);e.tilt=a?0:L(-.034+h,-.203+.027*w(o*1.441),l),e.look=l*.163+(a?0:.036)*w(o*.61);for(let f=0;f<6;f++)this.gear[f]=n&&f===this.slot?bt[this.item]?.name??s.gear[f]:s.gear[f];const d=n&&this.slot===6?this.item===14?"river":"old":s.weapon;if(e.equipment(this.gear,d),e.steel=d==="river"?.21:0,e.armed=c||this.showing>0,e.action(a?"rest":"idle",1),!a&&!e.armed&&!e.sword&&e.movement.repose.exhibit(i,Be(F-e.yaw)),e.pose(i,!0),l>0&&e.sword){const{at:f,dir:p,face:u}=this.grip;f.set(.105+.024*w(o*.94),.079+.016*w(o*1.52),-.387+.017*q(o*1.12)),p.set(-.611+.052*w(o*1.197),.811+.053*q(o*1.153),-.118-.036*w(o*.623)),u.set(.375*w(o*1.89),.273*w(o*1.93),-1),e.carry.overhead(e,.48,l,this.grip),e.carry.tassel(e,i);const g=e.mat.uniforms;g.uGrasp.value.y=L(g.uGrasp.value.y,1,l),g.uFocus.value.x=L(g.uFocus.value.x,.003-.006*w(o*1.143),l),g.uFocus.value.y=L(g.uFocus.value.y,-.004+.004*w(o*.94),l)}e.finishPose(i)}frame(e,t,s){let o=2.074,i=.092;const a=this.target.set(0,.958,0);if(t==="realm")a.y=.462,o=1.478,i=.157;else if(t==="arts")a.y=1.2,o=1.35,i=.096;else if(this.showing>0||this.close&&this.slot===6){const c=S(.061,.979,this.showing);e.model.localToWorld(a.set(-.174*c,.958+.496*c,-.237*c)),o=L(2.074,1.809,c),i=.077}else if(this.close)switch(this.slot){case 0:e.socket("head",a.set(0,.078,.009)),o=.587,i=.063;break;case 1:e.socket("body",a.set(0,.191,0)),o=.866;break;case 2:e.socket("foreL",a.set(0,-.18,0)),o=.474,i=.058;break;case 3:a.set(0,.316,.013),o=.812,i=.146;break;case 4:a.set(0,.16,.068),o=.617,i=.253;break;case 5:this.item===11?e.socket("tassel",a.set(.031,-.11,.021)):e.socket("charm",a.set(0,this.item===12?-.058:0,0)),o=this.item===11?.431:.307,i=.037;break}const n=1-Math.exp(-9.27*s);this.centre.lerp(a,n),this.span=ae(this.span,o,9.27,s),this.pitch=ae(this.pitch,i,8.2,s)}}const w4=`
varying vec3 world;
void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,k4=`
uniform highp sampler2DShadow studioMap;
uniform mat4 lightToNDC;
uniform sampler2D tStone,tGrain;
uniform vec3 toe[2],heel[2],keyDir;
varying vec3 world;
float light(vec3 p){
    vec3 q=(lightToNDC*vec4(p,1.)).xyz*.5+.5;
    float sum=0.;
    for(int i=0;i<18;i++){
       float a=float(i)*2.39996323,r=sqrt(float(i)+.19)*.0031;
       sum+=texture(studioMap,vec3(q.xy+vec2(sin(a),cos(a))*r,q.z-.00013));
    }
    return sum/18.;
}
float sole(vec3 a,vec3 b){
    vec2 d=b.xz-a.xz;
    float k=clamp(dot(world.xz-a.xz,d)/max(.00001,dot(d,d)),.0,1.);
    vec2 gap=world.xz-a.xz-k*d;
    float r=length(gap),h=max(.0,mix(a.y,b.y,k));
    return (.17+.83*smoothstep(.035,.164,r+.5*h))*(.51+.49*smoothstep(.0,.351,r+h));
}
void main(){
    vec2 p=world.xz;
    vec2 st=p*1.251+vec2(.33,.59);
    vec3 grain=texture2D(tGrain,st).rbg*2.-1.;
    vec3 surface=texture2D(tStone,st).rgb;
    float fleck=dot(surface,vec3(.37,.44,.19));
    vec3 n=normalize(vec3(.0,1.,.0)+.62*grain);
    vec3 v=normalize(cameraPosition-world);
    float lightness=light(world),ndv=max(.0,dot(v,n));
    float lobe=pow(max(.0,dot(n,normalize(v+keyDir))),57.);
    float edge=pow(1.-ndv,3.);
    float rim=pow(max(.0,dot(n,normalize(v+vec3(.59,.45,-.81)))),35.);
    float occlusion=sole(heel[0],toe[0])*sole(heel[1],toe[1]);
    float alpha=length(p*vec2(1.13,1.51));
    alpha=1.-smoothstep(.18,1.01,alpha-.051*fleck);
    float sun=.381+lightness*(.64+.481*max(.0,dot(n,keyDir)));
    vec3 c=(.061+.271*fleck)*vec3(1.,.871,.753)*sun;
    c+=vec3(.086,.117,.136)*edge*(.156+.28*max(.0,grain.z));
    c+=(lobe*.066+rim*.131)*vec3(1.,.828,.56)*(.183+.817*lightness);
    c*=occlusion;
    gl_FragColor=vec4(c,alpha*.966);
}`;function z4(r,e,t,s){const o=[y(),y()],i=[y(),y()],a={studioMap:{value:e},lightToNDC:{value:t},keyDir:{value:s},tStone:{value:r.maps.crag},tGrain:{value:r.maps["crag.nor"]},toe:{value:o},heel:{value:i}},n=new Et(new _0(2.26,2.2),new je({uniforms:a,vertexShader:w4,fragmentShader:k4,transparent:!0,depthWrite:!1}));return n.name="石坪 · 鞋底接触",n.rotation.x=-Math.PI/2,n.position.y=.004,{mesh:n,fit:l=>{for(let h=0;h<2;h++){const d=h===0?"footL":"footR";l.socket(d,o[h].set(0,-.094,-.146)),l.socket(d,i[h].set(0,-.099,.026))}}}}const ll=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,S4=`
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
 }`,M4=`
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
 }`;function j4(r,e,t){const s=ne(2029),o={value:0},i=new je({uniforms:{...t,tStone:{value:r.maps.crag},tBump:{value:r.maps["crag.nor"]}},vertexShader:ll,fragmentShader:S4,side:ht}),a=(n,c,l)=>{for(let h=0;h<c;h++){const d=c===1?0:.004+s()*.004,f=G/c,p=n.map(([v,x])=>new Ft(v,x)),u=new Z2(p,c===1?120:16,h*f+l+d,f-2*d),g=u.getAttribute("position"),m=c>1?(s()-.5)*.005:0;for(let v=0;v<g.count;v++){const x=v<p.length||v+p.length>=g.count;g.setY(v,g.getY(v)+m-(x&&c>1?.007:0)+(s()-.5)*.0018)}u.computeVertexNormals();const b=new Et(u,i);b.name="静台 · 石座",e.add(b)}};a([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),a([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[n,c,l,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const f=new Et(new _0(c,l),new je({uniforms:{seconds:o,kind:{value:n}},vertexShader:ll,fragmentShader:M4,transparent:!0,depthWrite:!1,side:X2}));f.position.set(0,h,d),n===2&&(f.rotation.x=-F*.5),f.renderOrder=2+n,f.name="静台 · 流岚",e.add(f)}return o}const Ia=y(-.67,.85,1.07).normalize();class q4{canvas=document.createElement("canvas");gl;camera=new q1(31,1,.12,16);light=new Pn(-1.2,1.2,1.2,-1.2,.05,7);scene=new Di;pedestal=new rs;actor;clock=0;angle=0;target=0;scale=1;active="";fitting=new x4;floor;zoom=1;shadow;depth;lightToNDC=new Qt;mist;home=0;elevation=0;lift=0;constructor(e){this.gl=new Ol({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new na(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new Wi(2048,2048,Oi);s.compareFunction=Nl,s.magFilter=s.minFilter=ri,this.shadow=new fs(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Ia}}),this.depth=new je({vertexShader:t.vertexShader,uniforms:{tDeform:t.uniforms.tDeform,uFace:t.uniforms.uFace,uBlink:t.uniforms.uBlink,uSpeak:t.uniforms.uSpeak,uSeal:t.uniforms.uSeal,uGrasp:t.uniforms.uGrasp,uPresent:t.uniforms.uPresent,uMuscle:t.uniforms.uMuscle,uWisps:t.uniforms.uWisps},side:ht,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.scene.add(this.pedestal),this.mist=j4(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Ia}}),this.floor=z4(e,s,this.lightToNDC,Ia),this.scene.add(this.floor.mesh);const o=this.canvas,i=new Map,a=()=>{const[n,c]=i.values();return c?Math.max(8,Math.hypot(n.x-c.x,n.y-c.y)):0};o.onpointerdown=n=>{i.size>=2||(i.set(n.pointerId,{x:n.clientX,y:n.clientY}),o.setPointerCapture(n.pointerId),n.preventDefault())},o.onpointermove=n=>{const c=i.get(n.pointerId);if(!c)return;const l=a(),h=n.clientX-c.x,d=n.clientY-c.y;if(c.x=n.clientX,c.y=n.clientY,l)this.scale=R(this.scale*a()/l,.81,1.49);else{const f=5.57/Math.max(240,o.clientWidth);this.target+=h*f,this.elevation=R(this.elevation+.247*f*d,-.282,.451)}},o.onpointerup=o.onpointercancel=o.onlostpointercapture=n=>{i.delete(n.pointerId)},o.ondblclick=()=>{this.target+=Be(this.home-this.target),this.scale=1,this.elevation=0},o.addEventListener("wheel",n=>{this.scale=R(this.scale-n.deltaY*74e-5,.81,1.49),n.preventDefault()},{passive:!1})}orbit(e,t,s){this.canvas.isConnected&&(this.target+=t*e*3.41,this.scale=R(this.scale-e*s*.81,.81,1.49))}mount(e,t,s=6,o=13,i=!1){const a=this.fitting,n=this.active!==t,c=a.close,l=a.slot!==s||a.close!==i||s===5&&a.item!==o,h=a.select(s,o,t==="gear"&&i);e.classList.toggle("is-close",t==="gear"&&i),this.home=h,n?(this.lift=this.elevation=0,this.actor.movement.reset(),this.actor.action(t==="realm"?"rest":"idle",1),this.actor.armed=!1,this.actor.guard=0,this.actor.pose(0),this.active=t,this.angle=this.target=h,this.scale=this.zoom=1,a.reset(t)):t==="gear"&&l&&((i||c)&&(this.target+=Be(h-this.target)),this.scale=1,this.elevation=0),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:a,light:n,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),d=Math.round(l.width*h),f=Math.round(l.height*h);if(!d||!f)return;(s.width!==d||s.height!==f)&&o.setSize(d,f,!1);const p=this.active;if(!p)return;const u=p==="realm",g=p==="gear";this.clock+=e,this.mist.value=this.clock,this.angle=ae(this.angle,this.target,13,e),i.yaw=F+(u?0:g?-.153:.216)+.013*w(this.clock*.77)-this.angle;const m=this.fitting;m.pose(i,p,t,this.clock,e),m.frame(i,p,e),this.zoom=ae(this.zoom,this.scale,13,e);const{centre:b,span:v}=m;this.lift=ae(this.lift,this.elevation,11,e);const x=Math.max(m.close&&(m.slot===3||m.slot===4)?.047:-.27,this.lift+m.pitch);a.aspect=d/f,a.zoom=this.zoom;const k=v*.5/Math.tan(a.fov*F/360);a.position.set(b.x,b.y+k*w(x),b.z+k*q(x)),a.lookAt(b),a.updateProjectionMatrix();const z=u?.462:.941;n.position.copy(Ia).multiplyScalar(3.36),n.position.y+=z,n.lookAt(0,z,0),n.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),o.setRenderTarget(this.shadow),this.pedestal.visible=this.floor.mesh.visible=!1,c.overrideMaterial=this.depth,o.render(c,n),this.pedestal.visible=u,this.floor.mesh.visible=g,g&&this.floor.fit(i),c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,a)}}const W0=(r,e,t,s="")=>'<div class="stat-line">'+k2(r)+e+"<span>"+t+s+"</span></div>",T4=(r,e,t="",s="")=>qe(r,e,"coin "+t,!0,s);function q2(r,e=!1){const t=Z3(r),s=["root","force","step","spirit","eye"],o=ih.map((n,c)=>W0(s[c],th[n],t[c])).join(""),i=W0("heart","气血",Dt(r))+W0("leaf","体力",bs(r))+W0("spirit","法力",p0(r))+W0("shield","架势",ea(r)),a=W0("sword","攻击",Y1(r))+W0("shield","防御",lh(r))+W0("burst","暴击率",_o(rh(r)*100,1),"%")+W0("art","暴击伤害",_o(ch(r)*100,1),"%")+W0("guard","削架",_o(Jr(r)*100,1),"%");return'<aside class="character-sheet">'+m0(e?"战斗属性":"基础属性")+(e?a:o)+m0("四条资源")+i+"</aside>"}function F4(r,e,t,s){const o=r.level<4?0:r.level<8?1:2,i=["初期","中期","后期"],a=["炼气","筑基","金丹","元婴","化神"],n=r.level<10?R(r.xp/ta(r)):1;let c="";for(let u=0;u<10;u++){const g=(161+u*24.22222222222222)*Math.PI/180,m="left:"+(217+Math.cos(g)*181)+"px;top:"+(217+Math.sin(g)*181)+"px";c+='<i class="bead'+(u<r.level?" lit":"")+(u===r.level-1?" current":"")+'" style="'+m+'" title="炼气 '+(u+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(r.level-1+n)/9)+' 360"/></svg>',d=a.map((u,g)=>T4("tier-"+g,u,(g?"sealed":"enlightened")+(s===g?" pointed":""),u+(g?" · 后续境界":" · 当前境界"))).join(""),f=s>0?"<b>"+a[s]+" · 未开启</b>须先修至"+a[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":r.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",p=sa("<b>灵根共鸣</b>"+Xr.map((u,g)=>qe("element-"+g,"<b>"+u+"</b>"+hh[g],"element"+B0(r.element===g))).join("")+qe("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+S2(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+r.level+' 层</div><div class="phases">'+i.map((u,g)=>'<span class="'+(g===o?"now":g<o?"before":"")+'"><i></i>'+u+"</span>").join("")+'</div><div class="exp-head">修为<span>'+r.xp+" / "+(r.level>=10?"圆满":ta(r))+'</span></div><div class="exp-track"><i style="width:'+100*n+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+m0("灵根")+'<div class="root-pair">'+qe("roots",'<span class="hex-bead">'+(r.element===0?Gn(7):D0(["surge","spring","leaf","flame","stone"][r.element]))+"</span>主灵根 · "+Xr[r.element]+"<small>灵根共鸣</small>","root-icon")+qe("closedRoot",'<span class="hex-bead">'+D0("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+sa(f,"benefits")+"</section>"+z2(r)+q2(r,e)+(t?p:"")}function A4(r,e,t,s){const o=Ja.concat("武器").map((m,b)=>{const v=b===6,x=P1(r,Math.min(5,b)),k=v?r.weapon==="old"?13:14:x.icon,z=v?Ji(r.weapon):x.name;return qe("slot-"+b,I0(k,"gear")+"<span><small>"+m+"</small>"+z+"</span>","gear-slot"+B0(e===b))}).join(""),i=e===6,a=oh(e),n=sh(r,e);a.includes(t)||(t=n);const c=m=>m<13?bt[m].name:Ji(m===13?"old":"river"),l=m=>m===13||m===14&&xe(r,"riverSword")||m<13&&Cn(r,bt[m]),h=bt[t],d=t===n?"已装备":l(t)?"换上":"尚未取得",f=i?"淬炼 +"+(t===13?r.oldRank:r.waterRank):Ja[e],p=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,u=m=>i?"攻击 "+Y1({...r,weapon:m===13?"old":"river"}):Ni(bt[m].stat,bt[m].n),g=a.map(m=>qe("garment-"+m,I0(i?m:bt[m].icon,"gear")+(l(m)?"":"<em>"+D0("lock")+"</em>")+(n===m?"<small>◆</small>":""),"item-cell"+B0(m===t),!0,c(m))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+m0("衣装与佩剑")+o+'</div><section class="gear-alts">'+m0(Ja[e]||"佩剑")+'<div class="gear-cells">'+g+"</div>"+sa((t===n?"":'<span class="try">'+(i||e===5?"试佩":"试穿")+"</span>")+"<small>"+f+"</small><b>"+c(t)+'</b><div class="gilt">'+u(t)+"</div>"+(n!==t?'<div class="faint">当前　'+u(n)+"</div>":"")+'<div class="item-desc">'+p+"</div>"+(l(t)?"":'<div class="known">出处　'+(i?"井底暗河":h.source)+"</div>")+qe("wear",d,"gilt-btn",l(t)&&t!==n),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+r.level+" 层</div>"+q2(r,!s)+'<div class="weapon-foot">'+m0("剑技 · "+v1(r.art))+qe("stance","切换为"+(r.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const P4={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},T2=[3,1,7,14,4,15,12],L4=[0,1,2,3,4,5,6,7,8,9,10,13];function R4(r,e,t,s){const o=s?250:530,i=414;let a="",n="";const c=f=>{const p=Qs[f];return[s?(.5+Math.sign(p.x-50)*.39)*o:p.x*o/100,p.y*i/100]},l=ti(r,e),h=f=>l&&Qi(r,e,f),d=f=>l&&R1(r,e,f);for(const[f,p]of Qs.entries()){if(s&&!L4.includes(f))continue;const u=pn(e,f),[g,m]=c(f);for(const T of f===13&&s?[10]:p.parent){const[A,D]=c(T),C=h(f)?"live":d(f)?"possible":"",E="M"+A+" "+D+"L"+g+" "+m;a+='<path class="'+C+'" d="'+E+'"/>',C&&(a+='<path class="live shimmer" style="animation-delay:-'+f*.891+'s" d="'+E+'"/>')}const b=f===10,v=h(f),x=d(f),k=f===t,z=b?T2[e]:P4[u.icon]??2,M=u.short?u.name+"<br>"+Ni(u.bonus,u.n):s&&f===13?"终极绝技":u.name,j=(u.short?"tiny ":"")+(b?"core ":"")+(v?"lit":x?"possible":"dim")+(k?" lit-focus":"");n+='<div class="vertex" style="left:'+g+"px;top:"+m+'px">'+qe("talent-"+f,Gn(z)+(x?"":"<em>"+D0("lock")+"</em>")+"<small>"+M+"</small>",j,!0,u.name+" · "+Ni(u.bonus,u.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+a+"</svg>"+S2(o*.5,i*.4,93)+n+"</div>"}function C4(r,e,t,s){const o=d0.map(([b,v],x)=>(x===0?"<div>武学 · 流派</div>":x===3?"<div>法术 · 修派</div>":"")+qe("branch-"+x,b+" · "+v+(r.school===x?"<small>主攻</small>":ti(r,x)?"":D0("lock")),"branch"+B0(e===x))).join(""),i=ti(r,e),a=pn(e,t),n=Qi(r,e,t),c=i&&R1(r,e,t),l=r.skills.filter(b=>b.startsWith(e+"-")).length,h=i?n?r.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",d=t===0?d0[e][2]:Ni(a.bonus,a.n),f=n?"已习得":c?"消耗技能点 1":"需先习得 "+a.parent.filter(b=>!Qi(r,e,b)).map(b=>pn(e,b).name.split(" · ").at(-1)).join("、"),p=i?f:Zr[e],u=(i&&t>0?"习得后常驻生效。":"")+d0[e][3],m=[v1(r.art),"流泉诀","千川",A1[r.school]].map((b,v)=>qe("move-"+v,"<span>"+Gn([r.art==="blade"?14:1,4,13,T2[r.school]][v])+"</span><small>"+b+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+m0("流派与修派")+o+"</div>"+sa("<b>"+d0[e][0]+" · "+d0[e][1]+"</b>已激活节点　"+(l+Number(i))+" / "+Qs.length+"<br>"+d0[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+m0("功法天赋树"+(s?"":" · "+d0[e][0]))+"</div>"+R4(r,e,t,s)+z2(r)+sa("<b>"+a.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+p+'</div><div class="node-effect"><span>【功法效果】</span>'+u+"<span>【主攻加成】</span>"+d0[e][2]+'</div><div class="choice-pair">'+qe("learn",h,"gilt-btn",!!(c&&(!n||r.school!==e)))+qe("school",r.school===e?"已主攻":"设为主攻","gilt-btn",i&&r.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+v1(r.art)+'</div><div class="arsenal">'+m+"</div>","node-info")}const D4=(r,e)=>[(r.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+_o(4.6*un(r),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+dh(r)+"，调息 "+_o(5.9*un(r),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",A1[r.school]+" · "+d0[r.school][2]][e],rt=(r,e,t,s,o,i,a,n)=>({name:r,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:a,quick:n}),ln=["道具","材料","装备","卷册","信物"],F2=["默认","数量","品阶"],E4=["凡品","良品","珍品","逸品","仙品"];function Ho(r,e,t){const s=[rt("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),rt(Es[0],1,r.doses,0,2,"服用后回复 "+Math.round(59*t1(r))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),rt(Es[1],2,r.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),rt(Es[2],3,r.balm,0,1,"服用后回复 "+Math.round(32*t1(r))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),rt(Es[3],4,r.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),rt("行路札记",5,r.seen.length,0,1,"石井村十三景，已记下 "+r.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),rt("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),rt("青心草",7,r.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),rt("赤铜矿",8,r.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),rt("铜钱",9,r.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),rt("灵晶",10,r.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),rt("精魄",11,r.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=a=>({...rt(Ji(a===13?"old":"river"),a,1,2,a===13?1:4,a===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:a});s.push(o(13)),xe(r,"riverSword")&&s.push(o(14));for(const a of bt.filter(n=>Cn(r,n)))s.push({...rt(a.name,a.icon,1,2,a.token?3:1,Ni(a.stat,a.n)+`
`+a.desc,a.source),gear:!0,wear:bt.indexOf(a)});s.push({...rt("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),xe(r,"page")&&s.push(rt("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),xe(r,"record")&&s.push(rt("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(rt("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),xe(r,"letter")&&!xe(r,"letterDone")&&s.push(rt(xe(r,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),xe(r,"letterDone")&&s.push(rt("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(xe(r,"ember")||r.chapter>=5)&&s.push(rt("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(a=>a.kind===e);return t&&i.sort((a,n)=>t===1?n.quantity-a.quantity:n.rarity-a.rarity),i}function Tn(r,e){return e.quick!==void 0?r.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&r.gear[5]===e.name:e.wear>=13?e.wear===(r.weapon==="old"?13:14):r.gear.includes(e.name)}const A2=r=>r.quick!==void 0?"使用":r.wear!==void 0||r.icon===0?"装备":r.kind===3?"参悟":r.kind===4||r.icon===5?"翻阅":"检视";function B4(r,e,t,s,o){const i=ln.map((u,g)=>qe("group-"+g,D0(["pack","stone","coat","scroll","gem"][g]),"item-type"+B0(g===e),!0,u)).join(""),a=Ho(r,e,s),n=Tt(t,a.length),c=a[n],l=Array.from({length:16},(u,g)=>{const m=a[g];if(!m)return'<div class="item-cell"></div>';const b=I0(m.icon,m.gear?"gear":"relics"),v=m.quantity>0?m.quantity:"—";return qe("item-"+g,b+"<span>"+v+"</span>"+(Tn(r,m)?"<small>"+(m.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+m.rarity+B0(g===n),!0,m.name)}).join(""),h=C1.map((u,g)=>qe("quick-"+g,I0(g+1)+"<small>"+r[u]+"</small>","swift"+(r.quick===g?" active":""),!0,Es[g])).join(""),d=Tn(r,c),f='<div class="item-quality rare'+c.rarity+'">'+E4[c.rarity]+"</div>"+m0(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+Gi(r):"")+"<br>"+ln[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+qe("use",A2(c),"gilt-btn")+(c.quick!==void 0?qe(d&&c.quick?"craft":"prepare",d?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!c.quick):"")+"</div>",p=qe("inspect",I0(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+qe("priorGroup","‹","turn")+i+qe("nextGroup","›","turn")+'</div><div class="group-name">'+ln[e]+'</div><div class="item-grid">'+l+"</div>"+qe("sort",D0("sort")+"排序　"+F2[s],"sort-items")+'<div class="belt">'+qe("group-0",I0(r.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+f+'</div><div class="exhibit-shadow"></div>'+p+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+p+"<b>"+c.name+"</b>"+qe("inspect","收起","gilt-btn")+"</div>":"")}const k1=["游记","头目","异众","人物","山川志","纪行"],V4=["main","spring","herbs","letter","vista"],jt=(r,e,t,s,o,i="",a=!1)=>({name:r,picture:e,tag:t,verse:s,body:o,foot:i,hidden:a}),G4=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function hn(r,e){switch(e){case 0:return V4.map((t,s)=>{const o=ps(r,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+r.seen.length+" / 13":"支线 · 石井村";return{...jt(x2[t],[10,11,12,13,14][s],o.goal,G4[s],o.text,i),quest:t}});case 1:return[jt("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),jt("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",r.chapter<3)];case 2:return[jt("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),jt("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),jt("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),jt("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),jt("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[jt("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),jt("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),jt("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),jt("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),jt("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",r.chapter<4)];case 4:return Ke.map((t,s)=>({...jt(t.name,s,"人界 · 石井村",r.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",r.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",r.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[jt("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+r.seen.length+` / 13
归元阵　`+r.circles.length+` / 6
开启宝箱　`+Jc.filter(t=>r.opened.includes(t.id)).length+" / "+Jc.length+`
破敌　`+r.victories+`
卸势　`+r.parries+`
完美闪避　`+r.dodges+`
处决　`+r.finishers,"主灵根 · "+Xr[r.element]),jt("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),jt("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function H4(r,e,t,s){const o=hn(r,e),i=Tt(t,o.length),a=o[i],n=a.quest,c=n&&r.target===n,l=o.map((b,v)=>qe("entry-"+v,(b.hidden?"？？？":b.name)+(b.quest===r.target?"<i>◆</i>":b.site&&r.seen.includes(Ke[v].id)?"<i>·</i>":""),"record"+B0(v===i))).join(""),h=k1.map((b,v)=>qe("chapter-"+v,(e===v?"▾　":"　")+b,"chapter"+B0(e===v))+(e===v?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),d=a.hidden?"未录":a.name,f=a.hidden?"行至山门再记。":a.tag,p=a.hidden?"":I0(a.picture,e===4?"landprints":"etching"),u=qe("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+f+"</span><i>石井<br>村志</i>"+p+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),g=a.hidden?"此人尚未现身。":a.body,m=n&&ps(r,n).dest?qe("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?qe("forget","停止追踪","gilt-btn"):""):a.site?qe("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+m0("影神图 · "+k1[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+m0(d)+'<div class="poem">'+(a.hidden?"":a.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+g.replace(/\n/g,"<br>")+"</div>"+(a.hidden?"":'<div class="book-foot">'+a.foot+"</div>")+(n?'<div class="entry-tag">'+f+"</div>":"")+'<div class="record-actions">'+m+"</div>"+qe("unroll",w2("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+u+'<div class="inscription"><b>'+d+"</b>"+g+"</div>"+qe("unroll","合拢长卷","gilt-btn")+"</section>":u)}const Tr=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],U4=["pad","monitor","settings","audio","text","compass","folder"],ho=(r,e,t,s,o)=>({key:r,name:e,desc:t,values:s,labels:o}),P0=(r,e,t)=>ho(r,e,t,[!1,!0],["关闭","开启"]),Ht=(r,e,t,s=0,o=1,i=.05,a=100)=>({key:r,name:e,desc:t,band:[s,o,i,a]}),h0=(r,e,t,s)=>({key:r,name:e,desc:s,read:t}),hl=["轻量","均衡","精细","极致"],dl=r=>r.r.gl.domElement.width+" × "+r.r.gl.domElement.height;function Fr(r,e,t){switch(r.prefs,e){case 0:return[h0("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),Ht("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),P0("inverted","纵向反转","反转环视时镜头的上下方向。"),P0("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),Ht("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),Ht("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),ho("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),P0("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),Ht("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[h0("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),h0("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),h0("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),h0("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),h0("resolution","渲染分辨率",dl(r),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),ho("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),P0("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...Ht("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},Ht("shake","镜头抖动","降低受击时的画面晃动。"),Ht("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[ho("quality","画面品质","控制阴影、草木与体积光。精细、极致在设备支持时启用多重采样，改善发丝和远景边缘。手动更改会关闭自动调节。",[0,1,2,3],hl),P0("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+hl[r.r.quality]+"。"),ho("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),Ht("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),Ht("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),Ht("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),Ht("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),h0("resolution","渲染分辨率",dl(r),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[Ht("volume","主音量","调整游历、菜单与战斗的总音量。"),Ht("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),Ht("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),Ht("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),h0("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[P0("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),P0("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),P0("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),P0("showFps","性能信息","显示帧率与当前渲染分辨率。"),P0("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[ho("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),ho("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),P0("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[h0("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[h0("slot","游历时长",r.saved?cn(r.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[h0("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...r.saved?[h0("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],h0("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class W4{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return Fr(this.g,this.group,this.inGame)}choose(e){this.group=Tt(e,Tr.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return _o(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?D0("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||Fr(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=Tt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,a)=>i.classList.toggle("paper",a===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[Tt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=Tt(this.row,t.length);const s=t[this.row],o=Tr.map((n,c)=>qe("prefs-"+c,D0(U4[c])+n,"prefs-group"+B0(c===this.group))).join(""),i=t.map((n,c)=>{const l=qe("option-"+c,n.name,"pref-label")+'<div class="option-value">'+this.value(n)+"</div>";return(n.header?m0(n.header):"")+'<div data-row="'+c+'" class="option-row'+B0(c===this.row)+'">'+l+"</div>"}).join(""),a=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:Fr(e,2,this.inGame)[3])+"</div>"+qe("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+qe("exit",D0("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+m0(Tr[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+a}}class O4{constructor(e){this.g=e,this.prefs=new W4(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;closeUp=!1;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return hn(this.g.s,this.chapter)[this.entry]}get activeItem(){return Ho(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(Ko,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.closeUp=!1,this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=Tt(e,7),this.garment=sh(this.g.s,this.slot)}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,hn(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",A2(t)],t.quick!==void 0?[t.quick&&Tn(e,t)?"craft":"prepare",t.quick&&Tn(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,a,n)=>qe(i,t?n:w2(a,n),"command"),o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+(this.page==="gear"?s("closeup",e?"RS":"V",this.closeUp?"全身":"细看"):"")+o.map(([i,a],n)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[n],a)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=F4(t,this.details,this.roots,this.tier);break;case"gear":o=A4(t,this.slot,this.garment,this.details);break;case"arts":o=C4(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=B4(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=H4(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+Wu(e.s,s,this.title,e.input.gamepad)+x1()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new q4(this.g.r)),this.studio.mount(e,this.page,this.slot,this.garment,this.closeUp),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),a=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*a:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*a)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,Dt(s)),s.mp=Math.min(s.mp,p0(s)),o.energy=Math.min(o.energy,bs(s)),o.armor=Math.min(o.armor,ea(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(Ko);this.g.openTab(t[Tt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.closeUp?(this.closeUp=!1,this.redraw(),!0):this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=Tt(e,ln.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=Tt(e,k1.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=Tt(e,d0.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!ti(s,e))return this.notice(Zr[e]);if(Qi(s,e,t))return this.act("school");if(!R1(s,e,t))return this.notice("需先参悟前置节点");if(!ah(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(L1(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(a=>!a.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+d0[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!xe(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=bt[t];if(!Cn(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!xe(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=Ho(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=s1(t);if((!i.hp||t.hp>=Dt(t))&&(!i.mp||t.mp>=p0(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?bt[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&ps(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?b2(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!v2(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),a=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(Ko,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=a;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=a,this.roots=!1,this.commit("crystal"),this.notice(hh[a]);return;case"closeup":this.closeUp=!this.closeUp;break;case"slot":this.chooseSlot(a);break;case"garment":this.garment=a;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(a);break;case"talent":if(this.node===a){this.learn();return}this.node=a;break;case"learn":this.learn();return;case"school":if(!ti(s,this.branch))return this.notice(Zr[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+d0[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"dual":t.prefs.portrait=!t.prefs.portrait,y2(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":a===0&&t.art(),this.notice(D4(s,a));return;case"group":this.setGroup(a);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=a;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=Ho(s,0,this.sort).findIndex(n=>n.quick===a);break;case"sort":{const n=this.activeItem;this.sort=Tt(this.sort+1,F2.length),this.item=Ho(s,this.group,this.sort).findIndex(c=>c.name===n.name);break}case"prepare":{const n=this.activeItem.quick;if(n===void 0)return;if(s.quick===n&&n!==0){this.craft();return}s.quick=n,this.commit("take"),this.notice("快捷使用 · "+Es[n]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(a);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=a;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(a);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=a,this.prefs.list[a]?.band){this.prefs.focus(a);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,m2()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(this.page==="gear"&&(e==="draw"||e==="target"))return this.act("closeup"),!0;if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,a=s||o,n=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)a&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+a*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&a)return this.act("element-"+Tt(n.element+a,5)),!0;s?this.tier=Tt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=oh(this.slot);s?this.garment=c[Tt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(!a){this.setBranch(this.branch+i);break}const c=Qs[this.node];let l=1/0,h=this.node;for(const[d,f]of Qs.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const p=f.x-c.x,u=f.y-c.y;if(p*s+u*o<=0)continue;const m=Math.hypot(p,u)+Math.abs(p*o-u*s)*1.3;m<l&&(l=m,h=d)}this.node=h;break}case"pack":a?this.item=Tt(this.item+s+o*4,Ho(n,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=Tt(this.entry+o,hn(n,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const zt=1176,Ci=r=>r==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function N4(r,e){const t=document.createElement("canvas");t.width=t.height=zt;const s=t.getContext("2d"),o=s.createImageData(zt,zt),i=o.data,a=Ci(e),n=zt/a.s,c=k=>(k-a.x)*n,l=k=>(k-a.z)*n,h=ne(9005),d=e==="surface",f=d?r.world.land:r.world.cave,p=d?ue:f.floor,u=d?.59:.14,g=d?zt:zt/2,m=new Float32Array((g+1)**2);for(let k=0;k<=g;k++)for(let z=0;z<=g;z++){const M=a.x+z/g*a.s,j=a.z+k/g*a.s;m[k*(g+1)+z]=!d&&!f.limit(M,j)?-6:p(M,j)}const b=(k,z)=>m[R(z,0,g)*(g+1)+R(k,0,g)],v=[89,129,125];for(let k=0;k<zt;k++)for(let z=0;z<zt;z++){const M=(k*zt+z)*4,j=Se(g*z/zt),T=Se(g*k/zt),A=a.x+z/n,D=a.z+k/n,C=b(j,T),E=d?Je(A,D):-.29,V=d?2:1,B=b(j+V,T)-b(j-V,T),$=b(j,T+V)-b(j,T-V),X=Te(z*.017,k*.017)*5+Te(z*.006,k*.006)*8+(h()-.5)*17,_=R(.1+.46*oe(B,$)/u),se=R((B*.77+$)*.28,-.81,.96),P=W(C/5-Math.round(C/5)),U=S(14,63,C),N=d&&P<.053&&_>.23,Q=d?[222,208,172]:[186,177,151],te=d?[76,96,91]:[52,62,54],Y=d&&(A>27&&D>6&&D<82&&A<98||A>28&&D<-5&&D>-50||A<-36&&D>-26&&D<74),I=!d&&C<-5?.81:R(U*.27+_*.25+.086-.31*se+(N?.154:0)+(Y?.088:0));for(let ce=0;ce<3;ce++){let Z=L(Q[ce],te[ce],I);d&&Y&&A<0&&(Z+=[12,-4,-1][ce]),(C<E+.009&&C>-5||d&&C<E)&&(Z=v[ce]+.11*X+H(0,15+(C-E)*16),C>E-.16&&(Z+=20));const ee=1-S(.012,.089,J(z,k,zt-z,zt-k)/zt);i[M+ce]=R(Z+X-ee*29,0,255)}i[M+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const x=(k,z,M)=>{s.beginPath();for(const j of k)s.lineTo(c(j.x),l(j.z));s.strokeStyle=z,s.lineWidth=M,s.stroke()};if(d){for(let z=0;z<8200;z++){const M=h()*297-149,j=h()*290-179;if(ue(M,j)<Je(M,j)||oe(M,j)<30)continue;const T=M<-40&&M>-118&&j>-9&&j<75,A=M>26&&M<110&&j>-50&&j<87;if(!T&&!A&&(h()<.6||S0(M,j)<.45))continue;const D=c(M),C=l(j);if(T)s.beginPath(),s.arc(D,C,1.61+h()*2.8,0,G),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const E=6+h()*12;s.beginPath(),s.moveTo(D,C-E),s.lineTo(D+1.8,C-E*.74),s.lineTo(D+.16,C-E*.7),s.lineTo(D+E*.25,C),s.lineTo(D-E*.21,C-E*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const z of ci){const M=ys(z,1.62);x(M,"rgba(85,65,43,.47)",6),x(M,"#f2ddaa",3.39)}for(const z of fh){const M=ys(z,.71);x(M,"#503c2e",8.61),x(M,"#dbb87d",5),s.setLineDash([1.7,4.2]),x(M,"#614832",5),s.setLineDash([])}const k=(z,M,j,T,A,D)=>{s.beginPath(),s.arc(c(z),l(M),j*n,0,G),s.fillStyle=T,s.strokeStyle=A,s.lineWidth=D,s.fill(),s.stroke()};k(0,0,12.1,"#e5d2a4a6","#81573772",1.4),k(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[z,M]of[[-4,11],[9,7],[-9,-8],[8,-7]])x([{x:z,z:M},{x:0,z:0}],"#b68c60ab",4.5),x([{x:z,z:M},{x:0,z:0}],"#efdea8",3.3);k(0,0,1.67,"#595c52","#543b2c",1.5),k(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[z,M,j]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let T=0;T<61;T++){const A=3.8*it(h()),D=T*2.4;k(z+A*w(D),M+A*q(D),.39+.86*h(),j+"82",j+"42",.56)}for(const z of Ns){s.save(),s.translate(c(z.x),l(z.z)),s.rotate(-z.rot);const M=n*z.w,j=n*z.d;s.fillStyle="#57391e6b",s.fillRect(-M/2+2.2,-j/2+2.5,M+.8,j),s.fillStyle="#47392e",s.fillRect(-M/2,-j/2,M,j),s.beginPath(),s.moveTo(-M/2,-j/2),s.lineTo(M/2,-j/2),s.lineTo(M/2-3,0),s.lineTo(-M/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let T=-M/2+2.3;T<M/2;T+=2.7)s.fillRect(T,-j/2,.72,j);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-M/2,-j/2,M,j),s.fillStyle="#d2b584",s.fillRect(-M/2-2,-.81,M+4,1.62),s.fillStyle=z.type===3?"#ad4127":"#694c35",s.fillRect(-M*.19,j*.45,M*.38,j*.23),s.restore()}for(const[z,M,j]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(j,c(z),l(M))}else for(const[k,z,M]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(M,c(k),l(z));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,zt-26,zt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,zt-38,zt-38),t}class Q4{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=de("#map-surface"),this.image=de("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.4:.4,i.clientX,i.clientY)},{passive:!1});const e=new Map,t=()=>{const[i,a]=e.values();return a?{x:(i.x+a.x)/2,y:(i.y+a.y)/2,d:oe(i.x-a.x,i.y-a.y)}:{...i,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",i=>{i.button!==0||i.target.closest("button")||(e.set(i.pointerId,{x:i.clientX,y:i.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(i.pointerId))}),this.wrap.addEventListener("pointermove",i=>{if(!e.has(i.pointerId))return;e.set(i.pointerId,{x:i.clientX,y:i.clientY});const a=t(),n=a.x-s.x,c=a.y-s.y;!this.dragging&&oe(n,c)<4||(this.dragging=!0,s.d>6&&a.d>6&&this.scale(this.zoom*(a.d/s.d-1),s.x,s.y),this.sx+=n,this.sy+=c,this.transform(),s=a)});const o=i=>{if(!e.delete(i.pointerId))return;if(e.size){s=t();return}if(this.dragging||i.type!=="pointerup")return;const a=this.image.getBoundingClientRect(),n=Ci(this.zone),c=(i.clientX-a.left)/a.width*n.s+n.x,l=(i.clientY-a.top)/a.height*n.s+n.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const d=this.zone==="surface"?yo(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,i,a=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:a})}at(e){const t=Ci(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,N4(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const a of Ke)this.add({...a,zone:"surface"},a.id,"spot",a.name,a.desc,t.seen.includes(a.id));for(const a of j0){if(!ra(t,a))continue;const n=t.circles.includes(a.id);a.kind==="circle"?this.add(a,a.id,"circle",a.name+"归元阵",n?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",n):a.kind==="eye"?this.add(a,a.id,"spring",a.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):a.kind==="chest"&&!t.opened.includes(a.id)&&(Ae(a,e.position)<15||t.chapter===5)?this.add(a,a.id,"chest",a.name,"尚未开启的箱子。"):a.kind==="seal"&&t.chapter===1?this.add(a,a.id,"gem",a.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(a.kind)&&this.add(a,a.id,a.kind==="blade"?"sword":"home",a.name,"井下暗河。")}const s=ps(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",ps(t).goal,ps(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=a=>a.kind==="spot"?"<span>"+a.label+"</span>":"",i=this.points.map((a,n)=>'<button class="map-mark mk-'+a.kind+(a.live?" known":" unknown")+'" style="'+this.at(a.p)+'" data-point="'+a.id+'" data-map="'+n+'" aria-label="'+a.label+'" title="'+a.label+'">'+Nt(a.kind==="spot"?"circle":a.kind)+o(a)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+Nt("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(a=>a.addEventListener("click",n=>{n.stopPropagation(),this.choose(this.points[+a.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(a=>a.id==="pin"||a.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=de("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=Ae(e.p,s.loc),a=e.p.zone===s.loc.zone?i<1.5?"当前位置":"约 "+Math.round(i)+" 米":e.p.zone==="under"?"井下":"地表",n=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?Ke.findIndex(l=>l.id===(e.kind==="spot"?e.id:yo(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+I0(H(0,c),"landprints")+'</div><div class="small-title">'+[n,a].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",de("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=R(this.sx,-e,e),this.sy=R(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/Ci(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,i=this.wrap.getBoundingClientRect(),a=t===void 0?0:t-i.left-i.width*.5,n=s===void 0?0:s-i.top-i.height*.5;this.zoom=R(o+e,1,5.25),this.sx=a+(this.sx-a)*this.zoom/o,this.sy=n+(this.sy-n)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=Ci(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?yo(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||ps(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),de("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const fl={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Ee=(r,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+r+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",Mi=(r,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+Nt(r)+"</button>",Do=(r,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+r+"</h2>",is=(r,e)=>'<div class="ledger"><span>'+r+"</span><b>"+e+"</b></div>",pl=r=>r.loc.zone==="under"?"地下暗河":yo(r.loc.x,r.loc.z).name,ji=(r,e,t=0,s=1,o=.01)=>'<input aria-label="'+r+'" data-opt="'+r+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',I4=r=>'<div class="small-title">'+r+"</div>",Xt=(r,e,t="")=>Ee(r,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),ul=r=>String(r).padStart(2,"0"),Y4=r=>r.chapter>=5?"序章已完结":"序章 · 灰烬",$4=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class K4{constructor(e){this.g=e,this.panels=new O4(e),this.atlas=new Q4(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",de("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",de("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;panorama=new y4;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+us.length+(e==="prev"?-1:1))%us.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=de("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+pl(e)+"　·　炼气 "+e.level+" 层　·　"+cn(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?Xt("resume","继续游历")+t+Xt("new","重新启程"):Xt("new","进入石井村")}
      ${Xt("tour","十三景巡游")}
      ${Xt("options","设　　定")}
      ${Xt("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${Mi("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",a=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",n=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Ee("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Ee("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+"</nav>"+(e.prefs.help?'<div class="tour-prompt">'+(s.active?a:n)+"</div>":"")}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+x1()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+Mi("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+us.map((o,i)=>Ee("tour","<small>"+ul(i+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===i?"<em>当前</em>":""),String(i),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Ee("tour-open","前往此景　›","","ink-action")+Ee("tour-origin","回到取景点","","paper-link")+Ee("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=de(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const a of this.layer.querySelectorAll(".tour-choice"))a.setAttribute("aria-pressed",String(a===e));const i=us[t];o.innerHTML='<div class="panorama-title"><strong>'+i.place.name+"</strong><em>"+pi(i.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+ul(t+1)+"　／　13</div><p>"+i.place.desc+"</p></div>",s&&de(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${Do("暂歇",Y4(t)+"　／　"+pl(t))}
    <div class="pause-list">
     ${Xt("play","继续游历","Esc")}
     ${Xt("map","舆　图","M")+Xt("pack","行　囊","B")+Xt("journal","见　闻","N")}
     ${Xt("options","设　定")+Xt("manual","操作指南")}
     ${Xt("rescue","返回归元阵")}
     ${Xt("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${cn(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Ee("minus","−")+Ee("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${pi(t.hour)}　${ma(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${xe(t,"under")?Ee("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${wr.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Ee("locate",Nt("compass")+"林洛","","chart-link")}${Ee("focus-goal",Nt("diamond")+"目标","","chart-link")}<span>${Nt("circle")}归元阵</span><span>${Nt("spring")}灵泉</span></div>
      <div class="map-links">${wr.filter(s=>t.circles.includes(s.id)).map(s=>Ee("warp",Nt("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${I4("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Ee("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${$4.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(fl).map(s=>Ee("tab",fl[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+x1()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+Mi("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=a=>{const n=g2(t,a),c=a==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+Ji(a)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+n.ore+"　铜钱 "+n.copper+"　·　攻击 +4</p>"+Ee("upgrade","淬炼",a))+"</div>"};o=Do("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(xe(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=Do("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+is("修为",t.xp+" / "+(t.level>=10?"圆满":ta(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Ee("grow","打坐升层","","ink-action",t.level>=10||t.xp<ta(t));else{const i=pi(t.hour)+" "+ma(t.hour)+"　"+fo[e.front].name;o=Do(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Ee("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+rc.map(([a,n])=>Ee("rest",n,String(a),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+wr.filter(a=>a!==s&&t.circles.includes(a.id)).map(a=>Ee("warp",a.name,a.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Ee("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Ee("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,a=i&&t.options.length?t.options.map(([n,c])=>Ee("answer",n,c,"dialog-choice")).join(""):Ee("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+a+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=pi(e.photoHour)+"　"+ma(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+Mi("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${pi(e.photoHour)}　${ma(e.photoHour)}</span>${Mi("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${rc.map(([s,o])=>Ee("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${is("时辰",ji("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${fo.map((s,o)=>Ee("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${is("明暗",ji("light",e.r.atmosphere,.25,2))}
       ${is("视野",ji("fov",e.camera.fov,25,82,1))}
       ${is("距离",ji("zoom",e.camera.range,.68,12))}
       ${is("虚化",ji("lens",e.aperture,0,2.4))}
       ${Ee("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Ee("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Ee("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Ee("reject","返回")+Ee("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+Do("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Ee("revive","回到"+_e[t.last].name+"归元阵")+"</div>";break;case"intro":i='<div id="shadow-line"><b>黑衣人</b>你以为……只有一把剑？</div>'+Ee("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+Do("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+is("山川志",t.seen.length+" / 13")+is("破敌",t.victories)+is("游历",cn(t.elapsed))+"</div>"+Ee("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}handle(e,t){const s=this.g,o=s.s;switch(de(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const a=this.atlas.chosen;a&&(s.pin(a.id==="pin"?null:a.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+a.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),de('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio&&(this.panels.studio.orbit(e,t.input.orbitX,t.input.orbitY),this.panels.studio.draw(e,t.s)),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=de("#notice");s&&(s.hidden=!0)}}}const Ar=y(),ml=y(),gl=y(),Fn=y(),e0=y(),ds=y(),Xo=y(),An=y(),z1=y(),E0=new We,bl=E0.clone(),mo=E0.clone(),vo=E0.clone(),Zo=E0.clone(),vl=E0.clone(),yl=E0.clone(),P2=E0.clone(),Pr=E0.clone(),dn=y(0,-1,0),Ya=y(),Lr=y();function _4(r,e,t,s,o){const i=r.b;ml.set(.013*w(o*2.3)-.037*s,.904-.079*t+.008*q(o*3.1),-.025*t),i.hip.position.lerp(ml,e),i.hip.quaternion.slerp(O(-.018,.493,-.039*s),e);for(const a of It){const n=dt(a),c=n>0,l=i[`thigh${a}`],h=i[`shin${a}`],d=i[`foot${a}`],f=c?-1.071:.099;gl.copy(l.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),Fn.set(c?-.021:.004,.11,c?.246:-.242),e0.subVectors(Fn,gl);const p=R(e0.length(),.13,.854);e0.normalize(),ds.set(c?.849:-.337,-.05,c?-.563:-1),ds.addScaledVector(e0,-ds.dot(e0)).normalize();const u=h.position.length(),g=d.position.length(),m=(p*p+u*u-g*g)/(2*p);Xo.copy(e0).multiplyScalar(m).addScaledVector(ds,it(H(0,u*u-m*m))),An.copy(e0).multiplyScalar(p).sub(Xo),mo.copy(i.hip.quaternion).invert(),vo.setFromUnitVectors(z1.copy(h.position).normalize(),Xo.normalize().applyQuaternion(mo)),mo.premultiply(P2.copy(vo).invert()),Zo.setFromUnitVectors(z1.copy(d.position).normalize(),An.normalize().applyQuaternion(mo)),vl.copy(Zo).invert().multiply(mo).multiply(O(0,f,-.006*n)),l.quaternion.slerp(vo,e),h.quaternion.slerp(Zo,e),d.quaternion.slerp(vl,e)}}function X4(r,e){const t=r.b;Ar.set(0,.144,0),E0.identity();for(const o of[t.scabbard,t.body,t.hip])Ar.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),E0.premultiply(o.quaternion);const s=w(F*e);bl.copy(O(F/2,0,0)),t.weapon.position.copy(Ar).lerp(Fn.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*w(2*F*e),t.weapon.position.y+=.431*w(2*F*e),t.weapon.scale.copy(t.scabbard.scale).lerp(Fn.set(2.626,1.836,1.74),e),yl.setFromAxisAngle(dn,s*2.21),t.weapon.quaternion.copy(E0).slerp(bl,e).multiply(yl),t.tassel.rotation.set(-.068-.12*w(9*r.animTime)*e,.197*e,.272*w(7*r.animTime)*e)}function Z4(r){const e=r.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),r.armed=r.sword=r.airborne=!1,r.speed=r.air=0,r.carry.progress=0,r.movement.reset(),r.action("idle",0),r.pose(0)}function J4(r,e,t,s,o,i,a){const n=r.b;r.armed=!1,r.speed=0,r.airborne=!1,r.guard=0,r.hit=0,r.action("idle",0),r.pose(e,!0);const c=S(.071,.93,s),l=S(.14,.94,s),h=.041*w(t*5.71)+.026*q(t*8.3),d=q(t*2.7);n.root.rotation.set(i*l,0,-a*.413*l),_4(r,l,o,a,t),n.body.quaternion.slerp(O(-.118-.428*o+.018*d,-.429+.253*a,-.142*a),l),n.neck.quaternion.slerp(O(.078+.17*o,-.057*a,.084*a),l),n.head.quaternion.slerp(O(.021+.213*o-.57*i,-.056-.559*a,.183*a+.041*d),l),n.knot.rotation.set(-.264-.791*o+h,.17*a,.053*d),n.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*a,.158*d),n.strap.rotation.set(.41+.21*o+.27*h,a*.44,.201-.29*a);for(const p of It){const u=dt(p),g=n[`upper${p}`],m=n[`fore${p}`],b=n[`hand${p}`],v=w(s*F),x=o*o;u<0?(Ya.set(-.057-.043*o-.115*v,.237-.041*o+.021*d+.047*v,-.289-.121*o-.042*v),Ya.x-=.061*a,ds.set(-.91,-1,.13),Lr.set(.194-.128*o+a*.181,.948-.114*x,-.224-.439*x)):(Ya.set(.104+.237*o+.267*v,.051+.101*o+.077*a+.023*d+.189*v,.229+.207*o-.17*v),ds.set(.786,-.846-.266*o,.391),Lr.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const k=H(c,.859*v),z=R(e0.subVectors(Ya,g.position).length(),.136,.567);e0.normalize(),ds.addScaledVector(e0,-e0.dot(ds)).normalize();const M=(z*z+.303**2-.266**2)/(2*z);Xo.copy(e0).multiplyScalar(M).addScaledVector(ds,it(H(0,.303**2-M*M))),An.copy(e0).multiplyScalar(z).sub(Xo),vo.setFromUnitVectors(z1.copy(m.position).normalize(),Xo.normalize()),Zo.setFromUnitVectors(dn,An.normalize().applyQuaternion(mo.copy(vo).invert()));const j=e0.copy(Lr).normalize().applyQuaternion(mo.copy(vo).multiply(Zo).invert());Pr.setFromUnitVectors(dn,j),Pr.multiply(P2.setFromAxisAngle(dn,u<0?-.432-.41*o:.216)),g.quaternion.slerp(vo,k),m.quaternion.slerp(Zo,k),b.quaternion.slerp(Pr,k)}r.fitSleeves();const f=r.mat.uniforms;f.uGrasp.value.set(.17+.164*o,.162+.74*c),f.uSeal.value=c,f.uSteel.value=c*.68,f.uWisps.value.set(a*.011,.001+.004*o,.004+.019*o),f.uMuscle.value.x=.29*o,f.uFocus.value.set(a*.012,-.0026-.0014*o),n.weapon.parent!==n.root&&n.root.add(n.weapon),r.drape?.solve(r,e,c*o),X4(r,c)}const xl=y(),$a=y(),Rr=y(0,1,0),Eo=y(),qi=y(),Cr=y(),e5=r=>Math.hypot(r.x/143,(r.z+34)/136),wl=124;function kl(r,e,t){const s=r.support(e,t);if(!r.limit(e,t)||s<r.water(e,t)-.017||r.blocked(e,t,s+.04,.449,2.07)||cs(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=G*o/6;if(W(r.support(e+q(i)*.482,t+w(i)*.482)-s)>.226)return null}return y(e,s,t)}function t5(r,e,t){const s=Ae(e,t),o=Math.ceil(s/.182),i=e.clone();for(let a=0;a<o;a++){i.lerpVectors(e,t,(a+1)/o);const n=r.support(i.x,i.z);if(W(i.y-n)>.29||r.blocked(i.x,i.z,n+.065,.36,1.7))return!1}return!0}function zl(r,e=!1){const t=r.position,s=r.world.land,o=t.clone().addScaledVector(r.ride.velocity,e?0:.197),i=kl(s,o.x,o.z);if(i)return i;for(let a=.61;a<(e?6.11:23.87);a+=.67){const n=Math.ceil(G*a/.8);for(let c=0;c<n;c++){const l=r.camera.yaw+F*Math.ceil(c*.5)*(c%2?-2:2)/n,h=o.x+w(l)*a,d=o.z-q(l)*a,f=kl(s,h,d);if(!(!f||e&&!t5(s,t,f))&&!r.people.all.some(({a:p})=>p.model.visible&&Ae(p.pos,f)<.87))return f}}return null}function s5(r,e,t,s,o,i=2.25){const a=J(42,8+o*1.307);let n=cs(r,e,1.72)+i;for(let c=1.27;c<=a;c+=1.32){const l=cs(r+t*c,e+s*c,1.576+c*.044)+i,h=S(a,a*.06,c);n=H(n,L(cs(r,e,.114),l,h))}return n}class o5{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new Ul;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=M2(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,Z4(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=zl(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+Ae(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=H(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=zl(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=Ae(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(Rr,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=J(wl,H(o.y+12.3,cs(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=ms(s.yaw,Ue(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const a=w(F*R(i/.354));this.form=S(.037,.766,i),s.yaw=this.heading=ms(s.yaw,o.yaw,6.3,t);const n=L(this.target.y,this.high,S(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=n+1.238*w(F*R((i-.138)/.763))-.057*a,s.b.hip.position.y-=.086*a,this.pitch=ae(this.pitch,.173*w(F*R(i/1.709)),7.6,t),e.input.lookY||(o.pitch=ae(o.pitch,J(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=R(this.elapsed/this.steps),i=S(0,1,o);this.shadow=H(this.shadow,cs(L(this.from.x,this.target.x,i),L(this.from.z,this.target.z,i),1.54)+2.34);for(let a=1;a<7;a++){const n=L(i,1,a/7);this.shadow=H(this.shadow,cs(L(this.from.x,this.target.x,n),L(this.from.z,this.target.z,n),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=J(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=R(this.elapsed/this.steps);this.form=S(1.01,.637,o);const i=S(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*w(S(.48,.98,o)*F),e.camera.pitch=ae(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=ae(this.bank,0,5,t),this.boost=ae(this.boost,0,9,t),this.pitch=ae(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,a=s.pos,n=o.moveX,c=o.moveZ,l=oe(n,c),h=this.age,d=(o.down("run")||o.joyRun)&&l>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=ae(this.boost,d?1:0,4.8,t);const f=i.yaw;qi.set(q(f)*n+w(f)*c,0,w(f)*n-q(f)*c);const p=e5(a);if(p>.85){Cr.set(a.x/143,0,(a.z+34)/136).normalize();const X=S(.85,1.023,p),_=H(0,Cr.dot(qi));qi.addScaledVector(Cr,-_*X-.47*S(.93,1.06,p))}const u=12.7+this.boost*16.31,g=l>.022?4.23:4.83,m=this.velocity;m.x=ae(m.x,u*qi.x,g,t),m.z=ae(m.z,u*qi.z,g,t);let b=oe(m.x,m.z);const v=S(.1,6.3,b),x=b>.37?Ue(m.x,-m.z):this.heading,k=R(Be(x-this.heading),-.849,.849);this.bank=ae(this.bank,R(2.37*k,-1,1)*v,5.75,t),this.heading=s.yaw=ms(this.heading,x,7.97,t);const z=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=R(this.high+z*t*(14.3+this.boost*9.29),-6,wl),z&&(this.high=R(this.high,a.y-7.61,a.y+12));const M=b>.627?m.x/b:0,j=b>.627?m.z/b:0,T=s5(a.x,a.z,M,j,b,2.36),A=cs(a.x+m.x*t,a.z+m.z*t,1.531)+1.32,C=H(T,A,this.high+.131*w(h*1.724)+.051*w(h*3.133))-a.y,E=R(C*(C>0?4.17:2.01),-17,25.5);m.y=ae(m.y,E,C>0?9.4:5.53,t);const V=a.y+m.y*t,B=S(-.14,1.21,V-A),$=B<1?B:1;a.x+=m.x*t*$,a.z+=m.z*t*$,a.y=V,$<1&&b>2&&(m.x*=1-t*2.536*(1-$),m.z*=1-t*2.536*(1-$)),this.pitch=ae(this.pitch,.031+.3*R(m.y/20,-1,1)-.067*v+.013*w(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,a=i.cam;this.age;const n=this.form,c=this.speed,l=R((1.3-a.aspect)/.71),h=s.yaw,d=w(s.pitch),f=q(s.pitch),p=s.range+n*(1.313+c*.715+this.boost*.948)+l*.67,u=L(s.shift*(1-l*.62),.18*l,n);xl.set(q(h),0,w(h)),Eo.set(-w(h)*f,-d,q(h)*f),$a.copy(o.pos).addScaledVector(Rr,L(s.lift,1.063,n)).addScaledVector(xl,u-.173*n*this.bank),this.pivot.lerp($a,1-Math.exp(-t*17.3)),this.pivot.y=R(this.pivot.y,$a.y-.36,$a.y+.36);let g=e.world.c.cameraDistance(this.pivot,Eo,p),m=0;if(n>.37){const v=S(.37,.95,n);for(let x=.23;x<g+.19;x+=.227){const k=this.pivot.x+Eo.x*x,z=this.pivot.z+Eo.z*x,M=(cs(k,z,.293)+.55-(this.pivot.y+Eo.y*x))/x;if(M>.42){g=J(g,H(.298,x-.34));break}m=H(m,M*v)}}this.chase=J(g,ae(this.chase,g,6.29,t)),this.ramp=H(m,ae(this.ramp,m,3.28,t));const b=this.chase;a.position.copy(this.pivot).addScaledVector(Eo,b),a.position.y+=this.ramp*b,a.lookAt(this.pivot),a.rotateZ(-.057*this.bank*n*e.prefs.shake),a.fov=R(s.fov+l*7+n*(.72*c+this.boost*9.231),27,84),a.updateProjectionMatrix(),a.updateMatrixWorld(),o.opacity=S(.39,1.07,b),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(Rr,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:S(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=ae(this.speed,R(this.velocity.length()/26),9,t),J4(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const i5="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",a5="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",n5="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",r5="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",Sl=/[，。、“”？！…：；]/;class Hn{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let o=0,i=.137;for(let a=0;a<e.length;a++){const n=e[a],c=e[a+1];if(Sl.test(n)){i+=n==="…"?.29:n==="。"?.36:n==="，"?.214:.112,o=0;continue}const l=o===0,h=!c||Sl.test(c),d=a5.includes(n),f=i5.includes(n),p=h?.94:l?.85:o%3===1?.47:.14,u=(n5.includes(n)?.727:d?.316:f?.526:.47)*(.86+.23*p),g=s*(.143+.061*p+(h?.042:0));this.beats.push({start:i,duration:g,jaw:u,round:f?.68:0,spread:d?.55:0,close:r5.includes(n)?.895:0,swing:p}),i+=g,o++}this.duration=i}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=S(.01,.31,e)*S(t+.33,t-.06,e),this.breath=S(0,.25,e)*S(.76,.27,e);for(const s of this.beats){const o=(e-s.start)/s.duration;if(o<-.56)break;if(o>2)continue;const i=S(-.17,.42,o)*S(1.33,.58,o),a=s.close*S(-.39,.04,o)*S(.39,.08,o);if(this.jaw=H(this.jaw,s.jaw*i),this.round=H(this.round,s.round*S(-.27,.33,o)*S(1.38,.59,o)),this.stretch=H(this.stretch,s.spread*i),a>.06&&(this.stretch=-a),this.beat=H(this.beat,s.swing*w(F*R((o+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const n=e-s.start-s.duration;this.gaze=H(this.gaze,S(-.093,.081,n)*S(.38,.16,n)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=H(this.blink,S(-.01,.049,n)*S(.198,.069,n)))}}this.jaw*=1+J(0,this.stretch),this.stretch=-this.stretch}}function ni(r,e,t,s,o,i){const{b:a,mat:n}=r,c=n.uniforms,{expression:l,phrase:h,beat:d,gaze:f}=t,p=l==="grief"?1:0,u=l==="surprise"?1:0,g=l==="warm"?1:0,m=l==="resolve"?1:0,b=l==="urgent"?1:0,v=l==="concern"?1:0,x=S(.01,u?.143:.36,s),k=x*(.57+.43*h)*(e?1:.56),z=p*S(.13,.61,s)*(1-.46*h),M=e?f:0,j=u*S(1.24,.35,s)*x,T=g*(.71+.29*w(1.5*s)),A=c.uFace.value,D=c.uFocus.value,C=e?o:0;c.uSpeak.value=C,A.x=k*(.58*T-.41*p-.21*v-.42*b-.16*m),A.y=e?t.round:0,A.z=k*(.37*b-.32*m-.19*T-.18*p+.26*v)+.91*j,A.w=e?t.stretch:.13*(v+p)*k;const E=t.breath*(.25+.54*u+.21*p),V=R(z+.31*M+.14*v*k),B=e?d*.027+t.breath*.023:0,$=.013*w(r.animTime*2.13)+.024*w(1.36*s+.4);a.body.rotation.x+=.061*j-.066*z-.064*b*k+.022*E,a.body.rotation.y+=$*k,a.neck.rotation.x+=.046*j-.056*V-B*.38,a.head.rotation.x+=.053*j-.082*V-.028*m*k-B*.64,a.head.rotation.z+=k*(.055*(T+v)-.042*p)+$*.54,a.head.rotation.y+=.044*M-.021*u*k,D.y=R(i*.019-.009*V+.0034*j,-.009,.009),D.x=R(.011*r.look-.005*M+.0028*Math.tanh(9*w(2.51*s+.3)),-.012,.012);const X=e?t.blink:S(.24,.301,s)*S(.43,.33,s)*(.89*p+.8*v);c.uBlink.value=H(c.uBlink.value,X);const _=e?S(.173,.768,s)*S(2.768,1.25,s)*(.821+.104*w(5*s)):0,se=p+v*.36,P=_*(.64+.43*g+.68*u),U=_*(m+b),N=_*se;a.upperL.rotation.x+=.34*P+.398*U+.187*N,a.upperL.rotation.z-=.107*P+.114*U,a.foreL.rotation.x+=.92*P+.63*U+1.27*N,a.foreL.rotation.y+=.26*P+.223*U+.168*N,a.handL.rotation.z-=.632*P,a.handL.rotation.y+=.544*U-.64*P,c.uGrasp.value.y=R(c.uGrasp.value.y+.32*N-.161*P),r.fitSleeves()}const Bo=y(),Dr=y(),Ml=y(),Er=y(),Br=y();function jl(r,e){return e.copy(r.pos).addScaledVector(c5,r.model.scale.y*(r.role==="elder"?1.614:1.641))}const c5=y(0,1,0);function ql(r){r.mat.uniforms.uSpeak.value=0,r.mat.uniforms.uFace.value.set(0,0,0,0),r.tilt=0,r.look=0}class l5{direction=y();offset=y();timer=0;jaw=0;line=new Hn;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){ql(e.actor),this.partner&&ql(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:a}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(w(t.yaw),0,-q(t.yaw)),i.normalize();const n=e.r.cam.aspect,c=Ae(s.pos,t.pos),l=R(c*1.063,1.33,2.487)+(o?.206:0);jl(t,Bo);const h=t===e.actor?-1:1;Ml.set(-i.z*h,0,i.x*h);let d=-1e5,f=o?1:this.half;const p=R(Ue(.66,c),.32,.749);for(const u of[f,-f])for(const g of[p,p+.24,p+.53,.926,1.211]){Dr.copy(i).multiplyScalar(q(g)).addScaledVector(Ml,u*w(g)).normalize();const m=e.world.c.cameraDistance(Bo,Dr,l),b=2.1*J(1,m/l)-W(g-p)*.68-(u===f?0:.47);b<=d||(d=b,this.half=u,this.span=m,a.copy(Dr))}this.height=(o?1.287:t===e.actor?.91:1.012)*H(1,J(1.58,1.15/n)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:a}=e,n=e.talking,c=o.get(n.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=c;const[l,h,d]=n.lines[e.line],f=l==="林洛"?s:c,p=f===s?c:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(h,d));const u=this.timer+=t,g=Ue(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=ms(s.yaw,g,13,t),s.look=.036*w(e.time*.93),this.line.sample(u),this.jaw=ae(this.jaw,this.line.jaw,34,t);const m=.019*this.line.beat+.053*w(F*S(0,.37,u))+.017*this.jaw,b=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=R(Ue(b,H(1,Ae(s.pos,c.pos))),-.254,.267)*.86-(f===s?m:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=f===c?m:-s.tilt*.56,c.b.head.rotation.z+=.014*w(u*1.67);for(const A of[s,c])ni(A,A===f,this.line,u,this.jaw,A===s?s.tilt:-s.tilt);this.focus!==f&&this.select(e,f,p),jl(f,Bo);const v=this.span,x=v*(1-.055*S(0,6,e.sceneTime)),k=this.height,z=a.cam,M=z.aspect,j=R((M-.55)/1.16);Er.copy(Bo).addScaledVector(this.offset,x),Er.y+=R(this.tilt,-.19,.22)+.014*w(e.time*.83),Br.copy(Bo).addScaledVector(this.direction,.166*j+.012),Br.y-=k*(M<1?.194:.173),z.position.copy(Er),z.fov=R(360/F*Math.atan(k/(2*v)),23,72),z.updateProjectionMatrix(),z.lookAt(Br),z.updateMatrixWorld();const T=Bo.applyMatrix4(z.matrixWorldInverse);a.displayPass.uniforms.lens.value.set(-T.z-.054,.97),a.uniforms.uPlayer.value.copy(s.pos),a.uniforms.uLantern.value.copy(s.pos),a.uniforms.uLantern.value.y+=.84}}const Vr=y(),L2=y(),h5=y();function Hs(r,e,t,s,o=1,i=0,a=e==="R"?Wt:G1){o<=0||(r.model.worldToLocal(Vr.copy(t)),Vr.sub(L2.copy(a).applyQuaternion(s)),xn(r,e==="R",Vr,s,o,i))}const d5=[new Sn("L"),new Sn("R")];function Tl(r,e,t){if(e<=0)return;const{b:s,model:o}=r,i=r.role==="smith",a=w(F*e),n=i?.479-.073*t:.564-.026*t;s.hip.position.y=L(s.hip.position.y,n,e),s.hip.position.z+=e*(i?.052:.027)+.032*a,s.hip.rotation.y=L(s.hip.rotation.y,i?-.047:.149,e),s.hip.rotation.z+=e*(i?-.038:.062);for(const c of d5){const{d:l}=c,h=!i&&l===-1,d=S(l===1?.05:0,l===1?.962:.889,e),f=L(l*.159,l*(h?.303:i?.202:.164),d),p=i?-.01:.084,u=L(.054*l+p,h?-.389:i?.405-.088*t:.47,d),g=h?.015:-1.299*S(.029,.947,d),m=h?.094:.076,b=.104/o.scale.y+.104*(o.scale.y-1),v=h?b:b*Math.cos(g)-(i?.181:.192)*w(g);c.goal.set(f,v+m*w(F*d),u),c.orient.setFromEuler(new zo(g,-l*(h?.574:.186),l*(h?.006:.113),"YXZ")),c.pole.set(l*(i?.211:h?.664:.208),0,-1).normalize(),c.solve(s,d)}}function Xe(r,e,t,s,o=t,i=.87,a=0){const{r:n,actor:c}=r,l=n.cam,h=s*H(1,1.46/l.aspect);l.position.copy(e),l.fov=R(360/F*Math.atan(.5*h/H(.08,e.distanceTo(t))),16,81),l.updateProjectionMatrix(),l.lookAt(t),a&&l.rotateZ(a),l.updateMatrixWorld();const d=-h5.copy(o).applyMatrix4(l.matrixWorldInverse).z;n.displayPass.uniforms.lens.value.set(d,i),n.uniforms.uPlayer.value.copy(c.pos),n.uniforms.uLantern.value.copy(c.pos),n.uniforms.uLantern.value.y+=.87}const Fl=Wt.clone().add(y(0,0,-.362).applyAxisAngle(y(1,0,0),.081)),f5=new We().setFromEuler(new zo(.106,-.71,F/2,"YXZ")).multiply(new We().setFromAxisAngle(y(1,0,0),-.081));class p5{at=y();rotation=new We;grounded=!1;detached=!1;head=y();restore(e){const t=e.people.cast.get("father"),s=t.hammer;this.detached&&t.a.b.handR.add(s),s.position.setScalar(0),s.scale.setScalar(1),s.quaternion.identity(),s.visible=!0,this.detached=this.grounded=!1}fall(e,t){const s=e.people.cast.get("father").hammer;this.detached||(s.updateWorldMatrix(!0,!1),this.at.copy(Fl).applyMatrix4(s.matrixWorld),s.getWorldQuaternion(this.rotation).normalize(),e.world.surface.add(s),this.detached=!0);const o=R(t*.744,0,.927),i=this.head.copy(this.at);i.x-=.623*o-.285*o*o,i.z+=.268*o-.113*o*o;const a=e.world.c.sole(i.x,i.z)+.079,n=(Math.sqrt(.14**2+19.62*H(0,this.at.y-a))-.14)/9.81,c=R(o/H(.01,n)),l=H(0,o-n);i.y=this.at.y-.14*o-4.905*o*o,o>=n&&(i.y=a+.031*w(F*R(l/.15))+.005*w(F*R((l-.153)/.072)),!this.grounded&&t<1.38&&e.events.cue("forge",i,.88),this.grounded=!0),s.quaternion.copy(this.rotation).slerp(f5,c),s.rotateZ(.382*w(F*c)+.112*w(47*l)*Math.exp(-l*9)),s.scale.setScalar(L(1.066,1,c)),s.position.copy(i).sub(L2.copy(Fl).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion))}}function u5(r){const e=new at,t=4143413,s=11633742,o=14068848,i=[[-37,-11],[-33,-16],[-20,-18],[1,-19],[23,-17],[34,-12],[39,-3],[39,4],[33,13],[25,16],[14,17],[6,17],[3,14],[1,17],[-16,18],[-33,16],[-37,11],[-30,9],[-32,6],[-39,4],[-34,2],[-32,-1],[-37,-3],[-39,-8]],a=(c,l,h=1)=>y(i[c][0]*.001*h,l,i[c][1]*.001*h);for(let c=0;c<i.length;c++){const l=(c+1)%i.length,h=c>15?9470071:5984323;e.panel(a(c,-.0024),a(l,-.0024),a(l,.0024),a(c,.0024),"steel",h);for(const d of[-1,1]){const f=u=>a(u,d*.00358,.954);e.panel(a(c,d*.0024),a(l,d*.0024),f(l),f(c),"metal",h);const p=y(0,d*.00358,0);e.panel(f(c),f(l),p,p,"steel",t,.058,.036),c<15&&e.rod(a(c,d*.00365,.848),a(l,d*.00365,.848),52e-5,51e-5,"bronze",s,5)}}const n=ne(9188);for(const c of[-1,1]){const l=e.frame(0,c*.00365,0,O(c>0?0:F));for(let h=0;h<48;h++){const d=n()*.059-.027,f=(n()-.5)*.026;l.rod(y(d,0,f),y(d-.0016-.006*n(),0,f-.0019*n()),11e-5,4e-5,"metal",K(8546393,.24+n()*.69),4)}l.ring(.011,0,0,.0118,.0118,79e-5,"bronze",s,35,6),l.ring(.011,0,0,.0099,.0099,42e-5,"bronze",o,31,5),l.ring(.03,0,0,.00361,.00361,.00113,"metal",9863529,17,5),l.ball(.03,0,0,.0027,41e-5,.0027,"metal",1382176,9);for(const h of[-1,1]){const d=(f,p)=>y(f*.001,44e-6,p*.001*h);l.tube([d(19,6),d(15,3.3),d(14.3,0),d(10,3.2),d(7,1.6),d(1,1),d(-7,4),d(-14,4),d(-18,11),d(-23,9),d(-29,11)],[37e-5,78e-5,.0012,.00114,91e-5,.001,86e-5,71e-5,8e-4,54e-5,37e-5],"bronze",o,6),l.tube([d(9,2.7),d(9,6),d(12.3,7),d(13,5.3)],65e-5,"bronze",s,5),l.tube([d(-11,4),d(-18,1),d(-21,4),d(-28,5)],49e-5,"bronze",s,5),l.tube([d(-4,4),d(-6,9.2),d(-12,12)],68e-5,"bronze",s,5)}}return e.finish(r.r,r.world.surface,"旧铁片 · 根纹")}const Ti=y(0,1,0),R2=y(.031,-.086,.005),C2=y(-.029,-.085,.005),Ps=.572,m5=new Qt().makeBasis(y(0,0,-1),y(-1,0,0),y(0,1,0)),Al=new We().setFromRotationMatrix(m5),Pl=r=>r.socket("head",y(0,.058,-.097)),Gr=(r,e,t)=>O(r,e).multiply(O(0,-F/2+t));function Ka(r){r.action("idle",0),r.look=r.tilt=0,r.speed=0,r.walk=0,r.movement.reset(),r.pose(0)}function Hr(r,e,t,s,o){Hs(r,e,t,s,o,.24,e==="L"?R2:C2);const i=r.b[`hand${e}`].quaternion,a=r.b[`fore${e}`].quaternion,n=Be(2*Math.atan2(i.y,i.w)),c=O(0,R(n,-2.1,2.1)*.84*o);a.multiply(c),i.premultiply(c.invert())}class g5{origin=y();headYaw=0;guideYaw=0;stamp=-1;clock=0;mouth=0;voice=new Hn;piece;donor=y();receiver=y();spin=new We;turned=new We;active=!1;start(e){if(this.active=e.talking?.who==="guide"&&e.s.chapter===4,!this.active)return;const t=e.actor,s=e.people.get("guide");this.origin.copy(t.pos),this.headYaw=t.yaw,this.guideYaw=s.yaw,this.piece||(this.piece=u5(e)),this.stamp=-1,this.piece.visible=!1;const o=s.pos.x+w(Ps)*1.046,i=s.pos.z-q(Ps)*1.046;t.pos.set(o,e.world.c.support(o,i),i),t.yaw=Ps-F,s.yaw=Ps,Ka(t),Ka(s)}end(e){if(!this.active)return;this.active=!1;const t=e.actor,s=e.people.get("guide");this.piece.visible=!1,t.pos.copy(this.origin),t.yaw=this.headYaw,s.yaw=this.guideYaw,Ka(t),Ka(s),s.mat.uniforms.uSpeak.value=0,s.mat.uniforms.uFace.value.setScalar(0)}frame(e,t){const s=e.actor,o=e.people.get("guide"),i=e.line,[a,n,c]=e.talking.lines[i],l=a==="林洛";i!==this.stamp&&(this.stamp=i,this.clock=this.mouth=0,this.voice.begin(n,c));const h=this.clock+=t;this.voice.sample(h),this.mouth=ae(this.mouth,this.voice.jaw,34,t);const d=(se,P,U)=>y(se*q(Ps)+U*w(Ps),P,se*w(Ps)-U*q(Ps)).add(o.pos),f=i===2?S(2.73,3.76,h):i>=3?1:0,p=i<3?0:i===3?h:4.7+h,u=S(0,.959,p),g=S(.308,1.16,p),m=S(1.38,1.657,p),b=S(1.634,2.338,p),v=S(1.831,2.644,p),x=S(2.033,3.154,p),k=i===4?S(.76,2.09,h):0,z=i===0?.082*(1-S(.46,1.27,h)):0,M=S(.217,.873,p);o.tilt=-.053-.236*f+.21*v,o.look=-.137*f+.143*v;const j=i===4?S(1.93,3.21,h):0;s.tilt=.019-z-.425*M+.041*x-.059*k+.286*j,s.look=.102*M-.131*x+.03*j,o.pose(t,!0),s.pose(t,!0),ni(o,!l,this.voice,h,this.mouth,o.tilt),ni(s,l,this.voice,h,this.mouth,s.tilt),o.b.body.rotation.y-=f*.103*(1-v),o.b.body.rotation.x-=.052*u*(1-v),s.b.body.rotation.y+=.131*M-.061*x,s.b.body.rotation.x-=.083*M+.061*k,s.b.neck.rotation.x-=.075*M,s.b.head.rotation.z+=.029*x,i===4&&(s.mat.uniforms.uFace.value.x-=.2+.16*k);const T=S(1.112,1.512,p),A=d(-.125+.006*T,1.258-.016*T+.0018*w(5.7*p),.517+.009*T),D=d(-.145-.061*b,1.154+.112*b,.226+.105*b).lerp(A,u*(1-b));D.y+=.067*w(u*F)+.071*w(F*b)+.019*(1-T)*u;const C=d(-.215,1.019,.764).lerp(A,g);C.y-=.057*w(F*g)+.019*(1-T)*g;const E=w(p*2.864);C.lerp(d(-.072+.095*k+.004*E,1.344+.019*k+.006*w(2.53*p+.6),.707+.113*k+.003*E),x);const V=(.351+.042*E+.019*w(4.13*p))*x+.753*k,B=Gr(1.161+.421*u-.496*b,-.247+.084*u,-.58*(1-u)-.413*b),$=Gr(1.349+.146*g+.353*x+.782*k,.173+.298*x+.217*k,V);Hr(o,"L",D,B,f*(1-v)),Hr(s,"R",C,$,g),o.mat.uniforms.uGrasp.value.y=L(o.mat.uniforms.uGrasp.value.y,.79-.668*S(.973,1.531,p),f),s.mat.uniforms.uGrasp.value.x=L(s.mat.uniforms.uGrasp.value.x,.034+(.129+.023*E)*x+.735*k,g);const X=S(.866,1.146,p)*S(2.316,1.77,p);if(s.mat.uniforms.uPresent.value.x=X*.589+.13*x*(1-k),o.mat.uniforms.uPresent.value.y=X*.789,i===4){const se=S(.221,1.877,h),P=C.clone().add(d(-.013+.057*(1-k),-.05+.023*k,-.066-.137*(1-k)).sub(o.pos)),U=Gr(1.864+.388*k,-.855-.579*k,.385+.954*k);Hr(s,"L",P,U,se),s.mat.uniforms.uGrasp.value.y=L(.21,.38,se),s.mat.uniforms.uBlink.value=Math.max(s.mat.uniforms.uBlink.value,S(1.18,1.52,h)*S(2.137,1.765,h)*.881)}s.finishPose(t),o.finishPose(t);const _=this.piece;_.visible=f>.228,o.socket("handL",this.donor.copy(R2)),s.socket("handR",this.receiver.copy(C2)),_.position.copy(this.donor).lerp(this.receiver,m),o.b.handL.getWorldQuaternion(this.spin).multiply(Al),s.b.handR.getWorldQuaternion(this.turned).multiply(Al).multiply(O(0,F)),_.quaternion.copy(this.spin).slerp(this.turned,m),i===3&&h>=1.53&&h-t<1.53&&e.events.cue("take",_.position,.47),this.camera(e,d,h,Pl(o),Pl(s),_.position)}camera(e,t,s,o,i,a){const n=e.line,c=S(0,4.61,s);if(n===0){const l=t(-1.696+.41*c,1.614-.08*c,1.79-.13*c),h=o.clone().lerp(i,.218-.106*c).addScaledVector(Ti,-.142);Xe(e,l,h,1.157-.235*c,o,.89)}else if(n===1){const l=t(-.738+.124*c,1.72-.128*c,-.288+.141*c),h=i.clone().lerp(o,.137).addScaledVector(Ti,-.101);Xe(e,l,h,.747-.086*c,i,1.084)}else if(n===2||n===3&&s<.679||n===3&&s>4.773){const l=n===2?c:n===3&&s>4.773?1-S(4.78,9.4,s):1,h=t(-.712+.103*l,1.576+.012*l,1.372-.164*l),d=n===3&&s<.679?S(0,.723,s):0,f=o.clone().lerp(i,.066).addScaledVector(Ti,-.081-.157*d);Xe(e,h,f,.793-.078*l+.211*d,o,.972)}else if(n===3){const l=S(1.763,3.464,s),h=t(-.656+.341*l,1.548+.305*l,.719+.368*l),d=a.clone().addScaledVector(Ti,-.043+.033*l);Xe(e,h,d,.462-.198*l,a,1.071,.017*w(F*l))}else{const l=t(-.74+.182*c,1.425+.19*c,-.227+.118*c),h=i.clone().lerp(a,.291-.116*c);h.addScaledVector(Ti,-.047),Xe(e,l,h,.782-.132*c,i,.921)}}}const b5=y(),v5=y(0,1,0),y5=y(0,0,-1),Ls=y(),_a=y(),Ll=y(),Ur=y(),Wr=new We,Rl=new We,x5=new Qt,Or=r=>r.socket("head",y(0,.055,-.099)),as=(r,e,t)=>y(r,e,t).add(f0);class w5{origin=y();yaw=0;stamp=-1;mouth=0;clock=0;text=new Hn;memory=!1;loose=!1;beats=0;active=!1;start(e){const{actor:t,talking:s}=e;this.memory=s?.who==="memory",this.active=this.memory||s?.who==="father"&&e.s.chapter===2,this.active&&(this.origin.copy(t.pos),this.yaw=t.yaw,this.stamp=-1,this.loose=!1,this.beats=0,t.tilt=t.look=0,t.movement.reset(),t.action("idle",0),t.pose(0),this.memory&&(e.people.billet.visible=!1))}end(e){if(!this.active)return;const{actor:t,people:s}=e,o=s.get("father");if(this.active=!1,t.pos.copy(this.origin),t.yaw=this.yaw,t.look=t.tilt=0,this.loose){const i=t.b;i.scabbard.add(i.weapon),i.weapon.position.set(0,.144,0),i.weapon.scale.setScalar(1),i.weapon.quaternion.identity(),this.loose=!1}s.billet.visible=!0,t.mat.uniforms.uWeld.value.w=0,t.movement.reset(),t.pose(0),o.workWeight=0,o.tilt=o.look=0,o.action("idle",0),o.pose(0)}frame(e,t){const[s,o,i]=e.talking.lines[e.line];this.stamp!==e.line&&(this.stamp=e.line,this.clock=this.mouth=0,this.text.begin(o,i)),this.clock+=t,this.text.sample(this.clock),this.mouth=ae(this.mouth,this.text.jaw,34,t),this.memory?this.embers(e,t):this.repair(e,t,s==="林洛")}emote(e,t){ni(e,t,this.text,this.clock,this.mouth,e.tilt)}embers(e,t){const{actor:s,line:o}=e,i=s.b,a=this.clock,n=S(0,4.5,a),c=o===0?S(.29,2.454,a):1,l=o===0?0:o===1?S(.04,1.96,a):1,h=o===2?S(.224,2.81,a):0,d=.014*w(a*2.75),f=S(1.3,2.17,a);s.pos.set(10.309,e.world.land.support(10.309,-6.121),-6.121),s.yaw=.653,s.look=-.027+.07*c,s.tilt=-.107-.241*c,s.action("idle",0),s.pose(t,!0),this.emote(s,!0),i.body.rotation.x-=.138*c+.066*l+.051*h,i.body.rotation.y+=.096*c,i.neck.rotation.x-=.051*h,i.head.rotation.z+=.048*h,i.head.rotation.x+=.04*l-.094*h+d,s.mat.uniforms.uFace.value.x-=.213*h,s.mat.uniforms.uBlink.value=H(s.mat.uniforms.uBlink.value,h*.686);const p=w(F*l),u=l*.029+.01*h,g=go.clone().add(y(-.031+u,.004+.104*p+.002*d,.026-u*.846));Hs(s,"R",g,O(.507+.362*p,-.163-.054*l,-.127-.151*l),l,.17),s.mat.uniforms.uGrasp.value.x=.19+.576*S(.654,1,l)-.127*h,s.finishPose(t);const m=Or(s);if(o===0){const b=as(-2.971+.38*n,1.269-.145*n,2.937-.642*n),v=m.clone().lerp(f0,.386);Xe(e,b,v.clone().add(y(.065,-.117,0)),2.473-.345*n,v,.49),a>=.813&&a-t<.813&&e.events.cue("forge",f0,.298)}else if(o===1){const b=go.clone().add(y(.802-.122*n,.356+.051*n,.888-.267*n)),v=go.clone().add(y(-.062+.078*l,.033+.068*p,.016));Xe(e,b,v.clone().add(y(-.083*(1-l),-.018+.034*l,0)),.59-.146*f,v,1.05),a>=1.724&&a-t<1.724&&e.events.cue("take",go,.29)}else{const b=m.clone().add(y(.557+.194*n,.067-.301*n,-1.517+.246*n)),v=m.clone().add(y(.153,-.062+.012*h,-.029));Xe(e,b,v,.812-.171*n,m,1.02)}}placeBlade(e,t,s,o=0){const i=e.actor,a=i.b;this.loose||(i.model.add(a.weapon),e.people.billet.visible=!1,this.loose=!0),_a.copy(s).normalize().negate(),Ur.crossVectors(_a,v5).normalize(),Ll.crossVectors(Ur,_a),Rl.setFromRotationMatrix(x5.makeBasis(Ur,_a,Ll)),a.weapon.position.copy(i.model.worldToLocal(b5.copy(t))),a.weapon.quaternion.copy(i.model.quaternion).invert().multiply(Rl),a.weapon.scale.setScalar(1),i.carry.tassel(i,0),i.mat.uniforms.uSteel.value=0,i.mat.uniforms.uWeld.value.set(f0.x,f0.y,f0.z,o)}repair(e,t,s){const{actor:o,line:i}=e,a=this.clock,n=e.people.get("father"),c=S(0,3.84,a),l=i===3?S(.136,.793,a):0,h=i===2||i===3,d=i===4,f=i===1?S(1.688,3.287,a):0,p=i===1?S(.44,1.638,a):i>=2?1:0;n.model.visible=!0;const u=d?10.131:9.977,g=d?-6.066:-6.415;o.pos.set(u,e.world.land.support(u,g),g),o.yaw=d?1.39:1.689,o.look=d?-.38:-.193+.962*l,o.tilt=.042-.305*p+.337*l,o.action("idle",0),o.pose(t,!0),this.emote(o,s),o.b.body.rotation.y+=.473*l,o.b.body.rotation.x-=.054*p-.12*l,o.b.foreL.rotation.x+=.519*l;const m=R((a-.194)/1.389,0,1.956);let b=i===2?L(m%1,.482,S(1.553,1.933,m)):i===3?.482:0;const v=i===2&&this.beats<2&&m>=this.beats+Io;if(v&&(b=Io),n.workWeight=h?1:f,n.yaw=h?.205:d?-.416:L(-1.199,.205,f),n.look=d?.638:h?.076+.294*l:.137-.143*f,n.tilt=h?.251*l:-.042,n.action("work",b),n.pose(t),this.emote(n,!s),n.b.neck.rotation.x+=.153*l,n.workWeight>0&&Rh(n),v&&(this.beats++,e.events.cue("forge",f0.clone(),1,n)),h){Ls.copy(f0).addScaledVector(bn,.558),Ls.y-=.009;const z=i===2?1-.165*S(.861,1.47,a)-.835*S(2.248,3.953,a):0;this.placeBlade(e,Ls,bn.clone().negate(),z)}else d&&this.receipt(e,n,a);n.finishPose(t),o.finishPose(t);const x=Or(o),k=Or(n);if(i===0){const z=as(-.032+.134*c,.58+.107*c,-.915-.133*c);Xe(e,z,x.clone().add(y(.229,-.154,.023)),1.082-.11*c,x,.923)}else if(i===1){const z=as(-1.713+.487*c,.65-.097*c,-.47+.018*c);Xe(e,z,k.clone().add(y(-.091,-.133,-.107)),.967+.109*c,k,.941)}else if(i===2&&a<3.283){const z=S(0,3.317,a),M=as(-.037,.045-.038*z,.012),j=as(.448+.131*z,.509+.212*z,-.951+.357*z);Xe(e,j,M,.638-.261*z,f0,.917)}else if(i===2){const z=as(-1.398,.799-.117*c,-.587);Xe(e,z,k.clone().add(y(0,-.091,-.133)),.771,k,1.06)}else if(i===3){const z=as(-.353,.74+.128*l,-.75+.11*l);Xe(e,z,x.clone().add(y(.135,-.088,.057-.212*l)),.777-.01*c,x,.92)}else if(a<1.946){const z=o.socket("weapon"),M=as(-.502,.286+.352*c,-.454+.106*c);Xe(e,M,z.clone().add(y(.16,-.014,.026)),.682+.117*c,z,1.06)}else{const z=as(-2.122+.396*c,.773-.148*c,-.217);Xe(e,z,k.clone().add(y(-.064,-.097,-.137)),.881,k,.873)}}receipt(e,t,s){const o=e.actor,i=S(.186,1.239,s),a=S(1.297,2.218,s),n=S(1.764,3.134,s),c=.041*w(F*i);Ls.set(10.369-.097*n,13.189+.026*i+.037*n+c,-6.354-.068*n);const l=y(.948,.174+.206*n,-.227-.344*n).normalize();this.placeBlade(e,Ls,l);const h=Ls.clone().addScaledVector(l,.441);h.y-=.03+.176*a,Hs(t,"L",h,O(.032,1.427,1.518),1-a,.374),t.mat.uniforms.uGrasp.value.y=.057+.11*a;const d=l.clone().applyQuaternion(Wr.copy(o.model.quaternion).invert());Wr.setFromUnitVectors(y5,d).multiply(O(0,0,-1.471-.126*n)),Hs(o,"R",Ls,Wr,i,1.997),o.mat.uniforms.uGrasp.value.x=.13+.87*S(.881,1.28,s),this.beats<3&&i>=1&&(this.beats=3,e.events.cue("draw",Ls.clone(),.45,o))}}const D2=7.26,Fi=3.53,Cl=4.229,k5=y(0,0,-1),z5=y(),Nr=y(),S5=y(),M5=new We,j5=O(F/2),Vo=(r,e,t,s)=>S(e,t,r)*S(s,t,r);class q5{center=y();text=new Hn;hammer=new p5;mouth=0;last=-1;clock=0;frameFocus=y();place=(e,t,s)=>y(e,t,s).add(this.center);start(e){const{actor:t}=e;this.center.set(1.24,e.world.c.support(1.24,-104.27),-104.27),this.last=-1,this.clock=this.mouth=0,this.hammer.restore(e),t.armed=!1,t.look=t.tilt=0,t.pose(0);const s=e.battle.all.find(i=>i.boss).a;s.armed=!0,s.hit=0,s.speed=s.guard=0,s.opacity=1,s.look=s.tilt=0,s.action("idle",0),s.pose(0);const o=e.people.get("father");o.workWeight=0,o.hit=0,o.tilt=o.look=0,o.speed=0,o.action("idle",0),o.pose(0)}finish(e){const t=e.people.get("father"),s=e.battle.all.find(a=>a.boss).a;this.hammer.restore(e),s.model.visible=!1,s.opacity=1,s.hit=0,s.steel=0;const o=_e.father;t.pos.set(o.x,e.world.land.support(o.x,o.z),o.z),t.model.visible=!1,t.yaw=o.yaw,t.action("idle",0),t.hit=0,t.opacity=1,t.speed=0,t.pose(0);const i=e.actor;i.tilt=i.look=0,i.action("idle",0),i.movement.reset(),i.pose(0),e.r.displayPass.uniforms.lens.value.set(0,0),this.last=-1}shadow(e,t,s,o){const i=e.battle.all.find(b=>b.boss).a,a=i.b;if(i.model.visible=s<4.93,!i.model.visible)return;const n=S(.01,.71,s),c=S(2.29,Fi,s),l=S(1.39,2.77,s),h=S(2.931,Fi,s)*S(4.59,3.821,s),d=S(2.397,3.48,s),f=Vo(s,2.33,3.58,4.63);i.pos.copy(this.place(.344-.081*c,-.013,-2.65+d*.82)),i.yaw=F+.051,i.opacity=(.69+.31*n)*S(4.914,3.826,s),i.steel=.132,i.armed=!0,i.action("lunge",.093+.317*h),i.pose(t),a.body.rotation.set(-.137-.16*f,.153-.413*h,-.053-.056*f),a.hip.position.y=.847+.079*n-.061*c,a.neck.rotation.set(-.142+.198*n,.046,0),a.head.rotation.set(-.164+.256*n+.086*f,.034-.069*l,.117-.111*l),a.upperL.rotation.set(-.19-.465*h,-.344,-.365-.7*h),a.foreL.rotation.set(.32+.324*l,.061,-.209);const p=i.model.worldToLocal(z5.copy(o)),u=S5.set(.473-.084*l,1.148+.264*l,-.156+.038*l);Nr.subVectors(p,u).normalize();const g=h*(p.distanceTo(u)-1.11);u.addScaledVector(Nr,g);const m=M5.setFromUnitVectors(k5,Nr);Hs(i,"R",i.model.localToWorld(u),m,1,.92),a.weapon.quaternion.copy(j5),a.weapon.position.copy(Wt),i.mat.uniforms.uGrasp.value.set(1,.531),i.mat.uniforms.uFace.value.set(-.398,0,-.476,.161),i.mat.uniforms.uFocus.value.set(-.001,-.001-.005*f),i.mat.uniforms.uBlink.value*=.23,s>=2.619&&s-t<2.619&&e.events.cue("strong",i.pos,.89,i),s>=Fi&&s-t<Fi&&(e.events.cue("impact",o,.976),e.events.cue("clash",o,.802)),s>=4.212&&s-t<4.212&&e.events.cue("fall",i.socket("body",y(0,.307,.04)),.83)}actors(e,t,s){const o=e.actor,i=e.people.get("father");e.people.get("guide").model.visible=!1;const a=S(1.571,3.416,s),n=S(2.49,3.482,s),c=Vo(s,Fi,3.799,4.86),l=S(3.527,4.416,s),h=S(1.441,1.994,s)*S(3.471,3.059,s),d=Vo(s,1.137,2.29,3.928),f=S(4.51,6.478,s),p=S(4.741,6.598,s),u=S(6.221,7.26,s),g=S(3.74,4.524,s),m=this.place;i.model.visible=!0,i.opacity=1,i.workWeight=0;const b=L(-4.965,0,a);i.pos.copy(m(b+.073*l,0,L(-.172,0,a)+.071*l-.012*u)),i.yaw=F/2+n*1.213+.122*l,i.speed=h*3.971,i.drive=1,i.side=0,i.tilt=0,i.look=0,i.action("idle",0),i.pose(t,!0);const v=i.b.body;Tl(i,f,u),v.rotation.x-=.097*h+.104*n-.134*c+.053*f,v.rotation.y+=-.159*n+.157*f,v.rotation.z+=.106*c-.068*f,i.b.neck.rotation.x+=.067*n-.04*c,i.b.head.rotation.x+=.048*n-.044*f-.199*c+.183*u,i.b.head.rotation.z+=.068*c+.076*f,i.b.upperL.rotation.x+=.58*n,i.b.foreL.rotation.x+=.379*n,i.b.upperR.rotation.z+=.246*n,i.b.foreR.rotation.x+=.054*n,i.mat.uniforms.uGrasp.value.set(L(.971,.19,S(4.08,4.306,s)),.143),i.mat.uniforms.uFace.value.set(-.31*h-.6*c,.42*c,.283*n-.52*f,.12*u),i.mat.uniforms.uSpeak.value=.449*c+.124*l,i.mat.uniforms.uBlink.value=H(i.mat.uniforms.uBlink.value,.922*c),o.pos.copy(m(.368+.092*d-.047*g,0,1.12-.278*n-.271*g-.067*f)),o.yaw=-.159-.292*n-.073*f,o.tilt=0,o.look=0,o.action("idle",0),o.pose(t,!0),Tl(o,p,u),o.b.body.rotation.x+=.065*d+.098*c-.136*g-.075*f,o.b.body.rotation.y-=.137*d,o.b.head.rotation.x+=.03*d-.067*l-.037*f,o.b.head.rotation.y+=.085*n-.075*f,o.b.foreL.rotation.x+=.263*d+.233*c,o.b.upperR.rotation.z+=.124*d,o.mat.uniforms.uFace.value.set(-.477*l,.131*c,.82*d+.624*l,-.14*g),o.mat.uniforms.uSpeak.value=.125*d+.323*l+.177*c,o.mat.uniforms.uBlink.value=H(o.mat.uniforms.uBlink.value,.53*c);const x=S(3.222,3.802,s);this.contact(o,i,x,g,S(3.826,4.703,s)),i.finishPose(t),o.finishPose(t),s>=Cl&&this.hammer.fall(e,s-Cl),this.shadow(e,t,s,i.socket("body",y(.005,.154,.116))),s>=5.88&&s-t<5.88&&e.events.cue("land",i.pos,.478);for(const k of[1.98,2.313,2.633,2.93,3.238])s>=k&&s-t<k&&e.events.cue("step",i.pos,.865)}contact(e,t,s,o,i,a=0){Hs(t,"L",e.socket("body",y(.14-.061*a,.251-.257*a,-.116-.033*a)),O(1.58-.407*a,-.451,.289),s,.186),Hs(e,"R",t.socket("upperL",y(.081,-.156,-.017)),O(1.79,.166,-.018),i,.214),Hs(e,"L",t.socket("upperR",y(.068,-.112,-.104)),O(1.283,.418,.544),o,.139),e.mat.uniforms.uGrasp.value.set(.21+.131*i,.21+.091*o),t.mat.uniforms.uGrasp.value.y=.116+s*.193*(1-a)}frame(e,t){const{actor:s,sceneTime:o}=e,i=e.people.get("father"),a=e.battle.all.find(p=>p.boss).a;this.actors(e,t,o);const n=this.place,c=Vo(o,3.524,3.581,3.856)*e.prefs.shake,l=Vo(o,1.616,1.739,1.827),h=a.socket("head",y(0,.05,-.089)),d=s.socket("head",y(0,.043,-.094)),f=document.getElementById("shadow-line");if(f&&(f.style.opacity=String(S(.155,.487,o)*S(2.797,2.39,o))),o<1.724){const p=S(0,1.88,o),u=n(1.38-.271*p,1.69+.025*p,-1.03-.131*p),g=h.clone().add(y(.102,-.093,.02));Xe(e,u,g,.804-.262*p,h,1.1,-.016)}else if(o<2.57){s.mat.uniforms.uBlink.value=H(s.mat.uniforms.uBlink.value,l*.85);const p=n(1.31+.046*o,1.619,-.466);Xe(e,p,d.clone().add(y(-.015,-.047,-.118)),.564,d,1.06)}else if(o<3.138){const p=S(2.52,3.26,o);Xe(e,n(3.721-.401*p,1.241+.082*p,2.11-.51*p),n(-.537+.397*p,1.043,-.204),2.531-.308*p,i.socket("body"),.48,.013*p)}else if(o<4.412){const p=S(3.221,4.53,o),u=i.socket("body",y(0,.183,.087)),g=n(2.176-.241*p,1.287+.241*p,-.791+.358*p),m=u.clone().add(y(0,.076+.062*p+.021*c*q(87*o),.068*p-.154));Xe(e,g,m,1.229+.018*p,u,.917,.018+.015*c*w(o*92))}else if(o<5.339){const p=this.hammer.head,u=S(4.325,5.439,o);Xe(e,n(-1.756+.054*u,.326,.764-.097*u),p.clone().add(y(.077,.078-.031*u,-.067)),.74-.157*u,p,1.197)}else{const p=S(5.231,7.53,o),u=this.frameFocus.lerpVectors(i.socket("head"),d,.5),g=n(-2.09+.36*p,1.327-.353*p,1.353-.216*p);Xe(e,g,u.clone().add(y(.024,-.21+.068*p,0)),1.395-.366*p,u,.827)}}lines(e,t){const{actor:s,line:o}=e,[i,a,n]=e.talking.lines[o],c=e.people.get("father");o!==this.last&&(this.clock=0,this.mouth=0,this.last=o,this.text.begin(a,n));const l=this.clock+=t,h=i==="林洛";this.text.sample(l),this.mouth=ae(this.mouth,this.text.jaw,34,t);const d=o===2?S(this.text.duration-.32,this.text.duration+.74,l):0;this.actors(e,t,D2+1),ni(c,!h,this.text,l,this.mouth,.083),ni(s,h,this.text,l,this.mouth,-.083);const f=Vo(l,0,.308,.794),p=w(l*3.42)*.031;s.b.head.rotation.x-=.042+.167*d,s.b.neck.rotation.x-=.085*d,s.b.head.rotation.y+=.024*d,s.mat.uniforms.uFace.value.x-=.234,c.b.head.rotation.x+=.074+.086*f-.526*d+p,c.b.head.rotation.z+=.064+.112*d,c.mat.uniforms.uBlink.value=H(c.mat.uniforms.uBlink.value,.21+.79*d),this.contact(s,c,1,1,1,S(.12,1,d)),s.finishPose(t,!0),c.finishPose(t,!0);const u=S(0,3,l),g=this.place;if(h){const m=s.socket("head",y(0,.048,-.108)),b=m.clone().add(y(-.052,-.036,-.112));Xe(e,g(-1.266+.136*u,1.332,-.526),b,.753-.066*u,m,.937)}else{const m=c.socket("head",y(0,.044,-.108)),b=o===1?g(-.856+.097*u,1.243-.104*u,1.436):g(-.712+.15*u,1.161,1.218-.177*u),v=m.clone().add(y(.069,-.046-.047*d,.071-.023*u));Xe(e,b,v,o===1?.753:.614-.036*u,m,1.17,-.027*d)}}}const Dl=r=>(r+24)%24,T5=(r,e)=>W(Be(r-e));class F5{constructor(e){this.r=e;const t=this.world=new zf(e),s=this.actor=new na(e,e.root,"hero","林洛"),o=this.input=new bu(e.gl.domElement),i=this.camera=new d2(e,s,t.land),a=this.events;this.ride=new o5(e),this.people=new Mu(e,t,a),this.markers=new Ru(e,t),this.battle=new Uu(e,e.root,s,t.land,o,i,this.s,this.prefs,a),this.hud=new Iu(e,o,this.battle,this.prefs,a),this.fx=new p4(this),this.ui=new K4(this),this.audio=new v4(this),a.onSignal=n=>{this.fx.signal(n),this.audio.signal(n)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=n=>this.key(n),a.onDeath=()=>this.lost(),a.onBoss=()=>{mt(this.s.flags,"atGate"),this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},a.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;dialogue=new l5;farewell=new q5;hearth=new w5;witness=new g5;ride;world;actor;camera;input;events=new Cu;people;markers;s=rn();saved=yu();prefs=xu();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=_e.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return L3(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*_r),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,y2(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=_e[e]||_e.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;v2(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="talk"&&e!=="talk"&&(this.hearth.end(this),this.witness.end(this),this.dialogue.end(this)),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){(this.mode==="intro"||this.talking?.who==="ashes")&&this.farewell.finish(this),this.hearth.end(this),this.witness.end(this),this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+us.length)%us.length,s=us[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=rn();o.seen=Ke.map(i=>i.id),o.cleared=$1.map(i=>i.id),o.opened=j0.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):rn();if(this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear,t.weapon),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&t.chapter===4&&xe(t,"atGate")){this.bossScene();return}e&&this.events.tip("重返 · "+(this.zone==="under"?"地下暗河":yo(this.position.x,this.position.z).name))}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,a=this.battle;let n=e.x,c=e.z;(!o.limit(n,c)||o.blocked(n,c,o.support(n,c)+.16,.241,1.46))&&(n=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=a.c=o,a.zone=e.zone,i.floor=o.sole,i.yaw=t,i.pos.set(n,o.support(n,c),c),i.stepLift=[0,0],this.s.loc={x:n,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&Ae(i.pos,this.s.pin)<3.55&&(this.s.pin=null),a.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear,this.s.weapon),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode!=="travel"){if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(){this.sceneTime>.388&&this.transitioning&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),this.sceneTime>=1.11&&(this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=_e[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=Dt(e),e.mp=p0(e),e.doses=Gi(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||xe(e,t)),this.battle.energy=bs(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=Dl(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=ta(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=Dt(e),e.mp=p0(e),this.battle.energy=bs(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=g2(t,e);if(!(e==="river"&&!xe(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=Ji(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!xe(this.s,"riverSword")||(this.s.weapon=e,this.actor.equipment(this.s.gear,e),this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(mt(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=bt.find(i=>i.token===e.id);e.id==="valleyBox"?(mt(t.flags,"cup"),t.doses=Gi(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;mt(t.flags,e.id);const s=Mn(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&Ae(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(mt(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=Yu(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.hearth.start(this),this.witness.start(this),this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;this.hearth.end(this),this.witness.end(this);const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=Mn(s)>=3?2:1,s.target="main",s.pin=null,mt(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=J(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!xe(s,"salve")&&s.herbs>=3?(s.herbs-=3,mt(s.flags,"salve"),s.xp+=57,s.doses=Gi(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(mt(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&xe(s,"answer")&&!xe(s,"letterDone")?(mt(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(mt(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(mt(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(mt(s.flags,"record"),xe(s,"riverSword")||(s.target="spring")),t==="memory"&&!xe(s,"ember")&&(mt(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&(this.farewell.finish(this),s.flags=s.flags.filter(i=>i!=="atGate"),this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0)),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(_e.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&Ae(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let a,n=1/0;for(const c of j0){if(c.zone!==this.zone||!ra(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||i&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=Ae(s,c);if(l>c.range||W(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=T5(Ue(c.x-s.x,s.z-c.z),this.camera.heading);let d=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(d-=.84),c.kind==="forge"&&e.chapter>=4&&(d-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(d-=.73),c.kind==="ember"&&xe(e,"ember")&&(d+=1.42),d>=n)continue;let f=c.name;c.kind==="person"&&(f="交谈 · "+c.name),c.kind==="circle"&&(f=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(f="修炼 · 灵泉之眼"),c.kind==="chest"&&(f="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(f="采集 · "+c.name),c.kind==="well"&&(f="沿古井下到暗河"),c.kind==="seal"&&(f="净化 · "+c.name),c.kind==="forge"&&(f="淬炼兵器"),c.kind==="ember"&&(f="拾起旧火钳"),c.kind==="blade"&&(f="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(f="查看 · "+c.name),a={id:c.id,label:f,at:y(c.x,s.y,c.z)},n=d}return a}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=_e[e.id];if(t)switch(t.kind){case"well":this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),mt(this.s.flags,"under"),xe(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null,this.events.tip("井底回声","水流最深处，有一线若隐若现的剑光。",!0)});break;case"rope":this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}mt(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=yo(s.x,s.z);if((o.id==="square"||o.id==="well"||Ae(s,o)<o.r||o.id==="bridge"&&lt(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){mt(t.seen,o.id),t.xp+=12;const a=t.seen.length===Ke.length;a&&(t.xp+=128,t.copper+=100,mt(t.flags,"atlas")),this.events.tip(a?"山川志 · 十三景齐集":"初至 · "+o.name,a?"踏遍石井村　·　修为 +140　·　铜钱 +100":"山川志 "+t.seen.length+" / 13　·　修为 +12",a),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&Ae(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.farewell.start(this),this.setMode("intro"),this.save(!1)}endScene(){this.battle.all.find(e=>e.boss).a.model.visible=!1,this.camera.reset(-.66,-.09),this.speak("ashes")}renderScene(e){this.farewell.frame(this,e),this.sceneTime>=D2&&this.endScene()}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*w(s*.071));const i=o.pos,a=.741+.037*w(s*.12),n=-1.47*J(1,t.cam.aspect/1.53),c=w(a),l=q(a),h=3.48+.278*w(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const f=i.x+l*n,p=i.z+c*n;d.position.set(f-c*h,i.y+1.649+.053*w(s*.31),p+l*h),d.lookAt(f+c*14,i.y+2.22,p-l*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const u of this.markers.entries)u.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:a}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),Ae(s.pos,us[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const n of["realm","arts","gear","settings"])if(t.hit(n)){this.openTab(n);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const n=qn(i);n&&!o.threatened&&(a.yaw=Ue(n.x-s.pos.x,s.pos.z-n.z),a.pitch=-.057),n||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(a.look(t,!!o.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(s.movement.repose.observe(this,e),o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=Dl(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?J(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=R(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);i==="talk"&&this.talking?.who==="ashes"?this.farewell.lines(this,t):i==="talk"&&this.witness.active?this.witness.frame(this,t):i==="talk"&&this.hearth.active?this.hearth.frame(this,t):i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const a=s.shelter,n=s.cam.position;a.begin(),a.feet(this.actor,n);for(const c of this.battle.all)(c.active||c.boss&&this.mode==="intro")&&a.feet(c.a,n);if(this.zone==="surface")for(const c of this.people.all)a.feet(c.a,n);s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),a=en[e]||_e[e]||jn[e],n=t??(i?0:a.x),c=s??(i?Number(e.slice(4)||5.6):a.z),l=i?"under":en[e]?"surface":_e[e]?.zone||jn[e]?.zone||"surface",h=o??(en[e]?.look??0)*F/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:n,z:c,zone:l},h)}}const El=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],A5=r=>new Promise((e,t)=>{new Gl().load(aa("media/"+r+".webp"),s=>{s.colorSpace=r.endsWith(".nor")?Ir:M1,s.wrapS=s.wrapT=ia,s.anisotropy=r.includes("leaf")||r==="flower"||r==="grove"?2:4,r==="sky"&&(s.wrapT=Qr),r==="canopy"&&(s.wrapS=s.wrapT=Qr,s.colorSpace=Ir,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+r)))});async function P5(r){const e=[...El,...El.map(a=>a+".nor"),"leaf","grove","flower","sky","faces","wanderers","brocade","dermis","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const a=o.shift();s[a]=await A5(a),r(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const Xa=r=>{const e=new Wi(r,r,Oi);return e.format=t3,e.compareFunction=Nl,e.magFilter=e.minFilter=ri,new fs(r,r,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1})},Bl=r=>new Pn(-r,r,r,-r,.1,670),ie=r=>({value:r});class L5{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new Ol({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const a=this.gl.extensions.has("EXT_color_buffer_float"),n=this.gl.getContext(),c=f=>n.getInternalformatParameter(n.RENDERBUFFER,f,n.SAMPLES),l=c(a?n.RGBA16F:n.RGBA8),h=c(n.DEPTH_COMPONENT24);this.coverage=[2,4].filter(f=>l?.includes(f)&&h?.includes(f));const d={type:a?J2:J1,generateMipmaps:!1};this.sceneTarget=new fs(4,4,{...d,depthTexture:new Wi(4,4,Oi)}),this.waterTarget=new fs(4,4,{...d,depthTexture:new Wi(4,4,Oi)}),this.resolvePass=new je({uniforms:{src:ie(this.sceneTarget.texture),depth:ie(this.sceneTarget.depthTexture)},vertexShader:fi,depthTest:!0,depthWrite:!0,depthFunc:e3,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new fs(4,4,{...d,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new K3(this.root,i,d.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,uSkyField:ie(o),uProbeStrength:ie(o?1:0),uScene:ie(this.sceneTarget.texture),uSceneDepth:ie(this.sceneTarget.depthTexture),uVP:ie(new Qt),uClip:ie(new Ft(this.cam.near,this.cam.far)),uScreen:ie(new Ft(1,1)),uWakes:ie(Array.from({length:7},()=>new C0(0,0,-30,0))),uTime:ie(0),uDay:ie(1),uRain:ie(0),uSun:ie(1),uCave:ie(0),uQuality:ie(2),uLight:ie(y(-.63,.79,.35).normalize()),uSky:ie(y(.062,.28,.66)),uHorizon:ie(y(.73,.86,1)),uLampGrid:ie(null),uEvening:ie(0),uClouds:ie(t.sky),uDirect:ie(y(1.6,1.44,1.15)),uAmbient:ie(y(.45,.49,.55)),uPlayer:ie(y()),uFlame:ie(y(12.2,13.5,-10.8)),uAura:ie(y()),uLantern:ie(y()),uFlash:ie(0),uMagic:ie(y()),uFarMap:ie(this.far.depthTexture),uCloseMap:ie(this.close.depthTexture),uFarProj:ie(new Qt),uCloseProj:ie(new Qt),uTexel:ie(new Ft),tLeaf:ie(t.leaf),tGrove:ie(t.grove),tFlower:ie(t.flower)},this.hungDepth=new je({defines:{HUNG:1},uniforms:this.uniforms,side:ht,colorWrite:!1,vertexShader:Oo,fragmentShader:this.solidDepth.fragmentShader}),this.plantDepth=F3(this),this.leafDepth=new je({uniforms:this.uniforms,vertexColors:!0,side:ht,colorWrite:!1,vertexShader:sc,fragmentShader:Il+"void main(){if(readLeaf().a<.43)discard;gl_FragColor=vec4(1.);}"}),this.bloomPass=new je({uniforms:{inputTex:ie(null),axis:ie(new Ft),threshold:ie(.8)},depthTest:!1,depthWrite:!1,vertexShader:fi,fragmentShader:u3}),this.airPass=new je({uniforms:{...this.uniforms,eye:ie(y()),worldRay:ie(new Qt),depthTex:ie(this.sceneTarget.depthTexture)},vertexShader:fi,fragmentShader:g3,depthTest:!1,depthWrite:!1}),this.contactPass=new je({uniforms:{depthTex:ie(this.sceneTarget.depthTexture),pixel:ie(new Ft),span:ie(new Ft),clipRange:this.uniforms.uClip,sun:this.uniforms.uSun,quality:ie(2),lightView:ie(y())},vertexShader:fi,fragmentShader:c3,depthTest:!1,depthWrite:!1}),this.displayPass=new je({uniforms:{contactTex:ie(this.contactMask.texture),lens:ie(new Ft),airTex:ie(this.airTarget.texture),airCell:ie(new Ft),airEnabled:ie(1),inputTex:ie(this.sceneTarget.texture),depthTex:ie(this.sceneTarget.depthTexture),bloomTex:ie(this.bloomB.texture),pixel:ie(new Ft),clipRange:ie(new Ft(this.cam.near,this.cam.far)),sunUV:ie(y()),intensity:ie(1),bloomAmount:ie(.11),vignette:ie(1),damage:ie(0),quality:ie(2),exposure:ie(.96),cave:ie(0)},vertexShader:fi,fragmentShader:m3,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new i3;root=new Di;water=new Di;effects=new Di;resolvePass;waterTarget;cam=new q1(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new je({colorWrite:!1,side:ht,vertexShader:Oo,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});hungDepth;plantDepth;leafDepth=new je;closeCam=Bl(29);farCam=Bl(224);far=Xa(4096);close=Xa(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;coverage;sceneTarget;airTarget;airPass;contactMask=new fs(4,4,{type:J1,depthBuffer:!1,minFilter:Yr,magFilter:Yr,generateMipmaps:!1});contactPass;bloomA;bloomB;blitCamera=new Pn(-1,1,1,-1,0,1);quad=new Et(new _0(2,2),new je);bloomPass;displayPass;figures=[];stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e];if(t!==this.far.width||s!==this.close.width){this.far.dispose(),this.close.dispose(),this.far=Xa(t),this.close=Xa(s),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const o=this.gl.getRenderTarget();for(const i of[this.far,this.close])this.gl.setRenderTarget(i),this.gl.clear();this.gl.setRenderTarget(o)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),a=Math.max(2,Math.round(e*i)),n=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(a,n,!1);const c=[0,0,88,224][this.quality]*1048576,h=(this.quality===3?[4,2]:[2,4]).find(p=>this.coverage.includes(p)&&a*n*12*p<=c)??0;this.sceneTarget.samples!==h&&(this.sceneTarget.dispose(),this.sceneTarget.samples=h),this.sceneTarget.setSize(a,n),this.waterTarget.setSize(a,n),this.uniforms.uScreen.value.set(a,n);const d=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(a/d)),Math.max(1,Math.floor(n/d)));const f=this.quality>2?3:d;this.airTarget.setSize(Math.max(1,Math.ceil(a/f)),Math.max(1,Math.ceil(n/f))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/a,1/n),this.contactMask.setSize(Math.ceil(a/2),Math.ceil(n/2)),this.contactPass.uniforms.pixel.value.set(1/a,1/n)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:a=1,normal:n=.72,scale:c=1,gray:l=0,tri:h=0,gloss:d=.1,emission:f=0}=t,p={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7,ceramic:8},u=["lamp","vines","awning"].includes(e),g=new je({name:e,defines:u?{HUNG:1}:{},vertexColors:!0,side:ht,vertexShader:Oo,fragmentShader:h3,uniforms:{...this.uniforms,uAge:ie(p[e]||0),uBase:ie(o?this.maps[o]:null),uDetail:ie(o?this.maps[o+".nor"]:null),uTint:ie(new g0(i).multiplyScalar(a)),uNormalAmp:ie(n),uTiling:ie(o?c:0),uGray:ie(l),uTri:ie(h),uGloss:ie(d),uEmission:ie(f)}});return this.mats.set(e,g),g}leaves(){return new je({name:"Canopy",vertexShader:sc,fragmentShader:p3,side:ht,vertexColors:!0,uniforms:this.uniforms})}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=ie(this.maps[s]),e["n"+t]=ie(this.maps[s+".nor"])}return new je({name:"Mountain floor",vertexShader:d3,fragmentShader:f3,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:a,key:n,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:S(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-S(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),o.shade).multiply(a),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),o.shade).multiply(a),s.uAmbient.value.set(.401,.458,.554).multiply(a),s.uDirect.value.set(2.85,2.339,1.84).multiply(n),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,a=this.uniforms.uLight.value;e.position.copy(a).multiplyScalar(310),e.lookAt(0,0,0);const n=2*e.right/t.width,c=s.clone().applyQuaternion(e.quaternion.clone().invert());c.x=Math.round(c.x/n)*n,c.y=Math.round(c.y/n)*n,c.applyQuaternion(e.quaternion),e.position.add(c),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setRenderTarget(t),i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(2),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),e.layers.set(5),this.root.overrideMaterial=this.hungDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,a=this.uniforms;this.frame++,a.uTime.value=e,this.air.sky.visible=a.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const n=i.getWorldDirection(y()),c=1.881/i.projectionMatrix.elements[5];if(!a.uCave.value){if(this.farDirty||this.quality>0)for(const m of this.figures)m(c,!0);if(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,a.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),a.uFarProj.value),this.farDirty=!1,this.lastLight.copy(a.uLight.value)),this.quality>0){const m=i.position.clone().addScaledVector(n,14);this.shadows(this.closeCam,this.close,m,a.uCloseProj.value)}}const l=o.info.render.calls;for(const m of this.figures)m(c,!1);o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),a.uCave.value||this.air.composite(o,i,this.sceneTarget);const h=this.displayPass.uniforms,d=this.bloomPass.uniforms,f=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;f===this.waterTarget&&(o.setRenderTarget(f),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),a.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),h.inputTex.value=f.texture;const p=this.quality>0;if(p){const m=this.contactPass.uniforms,b=i.projectionMatrix.elements;m.span.value.set(2/b[0],2/b[5]),m.lightView.value.copy(a.uLight.value).transformDirection(i.matrixWorldInverse),m.quality.value=this.quality,m.depthTex.value=f.depthTexture,this.quad.material=this.contactPass,o.setRenderTarget(this.contactMask),o.render(this.quad,this.blitCamera)}if(h.airEnabled.value=p&&a.uSun.value>.05?1:0,h.airEnabled.value){const m=this.airPass.uniforms;m.depthTex.value=f.depthTexture,m.eye.value.copy(i.position),m.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}p&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),d.inputTex.value=f.texture,d.axis.value.set(1.55/this.bloomA.width,0),d.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),d.inputTex.value=this.bloomA.texture,d.axis.value.set(0,1.55/this.bloomB.height),d.threshold.value=0,o.render(this.quad,this.blitCamera)),h.bloomAmount.value=p?.094*this.glow:0,h.vignette.value=this.vignette,h.quality.value=this.quality,h.damage.value=s,h.exposure.value=this.atmosphere*L(1.35,.91,a.uDay.value),h.depthTex.value=f.depthTexture;const u=a.uLight.value,g=u.clone().multiplyScalar(300).add(i.position).project(i);h.sunUV.value.set(g.x*.5+.5,g.y*.5+.5,n.dot(u)),h.intensity.value=p?a.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-l,this.stat.faces=o.info.render.triangles}}async function R5(){const r=de("#load");let e=0,t=0,s=0,o=0;function i(){const m=e*.47+t*.28+s*.12+o*.13;de("#percent").textContent=Math.round(m*100)+"%",de("#progress-fill").style.transform="scaleX("+m+")"}const[a,n,c,l]=await Promise.all([P5(m=>{e=m,i()}),j3(m=>{t=m,i()}),n3().then(m=>(s=1,i(),m)),Promise.all([x3(),o3()]).then(([m])=>(o=1,i(),m))]),h=de("#world"),d=new L5(h,a,n,c,l),f=new F5(d);let p=performance.now(),u=p;const g=m=>{const b=f.prefs.fps;if(b&&m+.66<u){requestAnimationFrame(g);return}u=b?Math.max(m-1e3/b*.85,u)+1e3/b:m;const v=Math.max(1e-4,(m-p)/1e3);p=m,f.frame(v),requestAnimationFrame(g)};h.addEventListener("webglcontextlost",m=>{m.preventDefault(),f.mode==="play"&&f.pause(),r.hidden=!1,r.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),f.frame(.001),r.hidden=!0,requestAnimationFrame(g)}R5().catch(r=>{const e=de("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',de("p",e).textContent="请使用支持 WebGL 2 的现代浏览器。"+String(r.message),console.error(r)});
