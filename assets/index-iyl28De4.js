import{m as G,c as R,f as Me,V as y,n as Te,s as j,r as ce,a as yt,b as z,d as T,T as B,P as E,e as P,h as te,g as Z,i as M0,j as Qe,k as W,l as Qi,o as xt,p as Ve,q as Xs,t as re,u as gs,v as ze}from"./anatomy-C_vB4B2v.js";import{O as la,W as $s,D as Ao,R as No,U as Lo,a as j0,b as Lt,c as Kn,d as V1,L as no,C as vn,S as qe,P as Hs,I as Qo,e as Rs,f as ha,M as Pt,B as ls,V as Ie,g as Yt,Q as rt,G as js,E as Co,F as _s,T as U1,h as In,N as yn,i as Yo,j as bs,k as st,l as os,m as C0,n as ys,o as da,p as wl,q as W1,r as kl,s as i0,t as N1,u as Xn,v as zl,w as Sl,x as Ml,y as jl,z as ql,A as Tl,H as Fl,J as Al,K as Ll,X as Cl,Y as pr,Z as Pl,_ as Rl,$ as Dl,a0 as El,a1 as Hl,a2 as Q1,a3 as Li,a4 as Y1,a5 as K1,a6 as Gl,a7 as Ol,a8 as Bl,a9 as Vl}from"./engine-C5Xr2uAP.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const ka=globalThis.SKYFALL;function Ko(n){const e=ka?.files?.[n];return e||"./"+n+(ka?"?v="+ka.revision:"")}let xn;function Ul(n){if(n.length!==704**2)throw Error("山林轮廓数据不完整");xn=n}async function Wl(){const n=await fetch(Ko("objects/canopy.bin"));if(!n.ok)throw Error("山林轮廓加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip"));Ul(new Uint16Array(await new Response(e).arrayBuffer()))}function qs(n,e,t=1.7){if(!xn)return-24;const s=R(Me((n+176-t)*2),0,703),o=R(Me((n+176+t)*2),0,703),i=R(Me((e+208-t)*2),0,703),a=R(Me((e+208+t)*2),0,703);let r=0;for(let c=i;c<=a;c++)for(let l=s;l<=o;l++)r=G(r,xn[l+c*704]);return r*.1-24}const I1=`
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
`,$n=`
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
`,I0=20;class Nl{camera=new la(-48,48,48,-48,.1,400.1);origin=y();target=new $s(1536,1536,{format:No,depthTexture:new Ao(1536,1536,Lo)});track=0;prints=Array.from({length:I0},()=>new j0);marks=Array.from({length:I0},()=>new Lt(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;uniforms={uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{t.layers.isEnabled(1)&&t.layers.enable(4)})}begin(){this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%I0}clear(){for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:a}=e.cam.position,r=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((u,f)=>{l-u.x<17&&(c=f+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||r.z&&Math.abs(i-r.x)<22&&Math.abs(a-r.y)<22)return;const h=[1024,1536,2048,2048][R(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,r.set(Math.round(i/16)*16,Math.round(a/16)*16,1/96);const d=this.camera;d.position.set(r.x,320,r.y),d.lookAt(r.x,0,r.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const Ql=`
uniform vec4 uSteps[${I0}];
uniform vec2 uHeel[${I0}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${I0};i++){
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
`,mr=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],ei=240,br=mr[0].layers+mr[1].layers;async function Yl(){const n=await fetch(Ko("objects/skylight.bin"));if(!n.ok)throw Error("天光数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==ei*ei*br*4)throw Error("天光数据不完整");const s=new Kn(t,ei,ei,br);return s.name="石井村 · 天空遮蔽",s.format=V1,s.magFilter=s.minFilter=no,s.wrapS=s.wrapT=s.wrapR=vn,s.generateMipmaps=!1,s.needsUpdate=!0,s}const Kl=`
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
`,wt=`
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
 float mass=d*(.00081+.00127*low+.0000056*d+uRain*.0071+uWeather.w*.0046+uWeather.y*.00041);
 vec3 fog=mix(uHorizon*vec3(.34,.53,.77),uHorizon*vec3(.68,.80,.94),smoothstep(95.,610.,d));
 fog+=uDirect*.13*scatter;
 if(uCave>.5){mass=d*.035;fog=vec3(.009,.031,.044);}
 return mix(c,fog,min(.996,1.-exp(-mass*max(.0,smoothstep(0.,58.,d)*.84+.16))));
}
`,Gs=Kl+$n+Ql+`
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
`,Po=`
#include <skinning_pars_vertex>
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
 vNormal=normalize((vec4(normalMatrix*nor,0.)*viewMatrix).xyz);
 vec4 w=modelMatrix*p;
 vPos=w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
}
`,Il=wt+Gs+`
varying vec2 vUv;
varying vec3 vTint,vPos,vNormal;
uniform sampler2D uBase,uDetail;
uniform vec3 uTint;
uniform float uGloss,uNormalAmp,uGray,uTiling,uEmission,uTri,uAge;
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
   float moss=smoothstep(.37,.9,gn.y*.64+noise2(vPos.xz*1.6)*.44+.33*noise2(vPos.xz*.33));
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
     vec3 q=mix(vec3(.057,.067,.079),vec3(.198,.161,.121),lode);
     col=mix(col,q,.34)*wetStone;
     float cling=smoothstep(.59,.76,.48*lode+.56*fracture+.41*max(.0,gn.y)+.064*grit);
     float green=clamp(.51*moss+.83*cling,0.,1.);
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
   }else{
     float tarnish=smoothstep(.526,.788,wash*.54+patchTone*.39+grit*.16);
     col=mix(col,col*vec3(.81,.284,.14),tarnish*.56);
     gloss*=.84+.28*wash-.31*tarnish;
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
 if(uEmission<.001)weathering(vPos,gn,n,col,gloss,0.);
 vec3 c=shadeSurface(vPos,n,gn,col,gloss,occ,.0);
 if(uTri>3.5)c+=wetReflection(vPos,n,wet*(1.-uSurface.y));
 c*=mix(1.,occ,.51);
 c+=uEmission*col;
 if(abs(uEmission-.339)<.002)c+=uEvening*col*vec3(4.5,12.,15.);
 if(abs(uEmission-.113)<.002)c+=uEvening*col*vec3(2.1,1.86,.98);
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`,Xl=`
attribute vec4 mask;
varying vec4 vWeights;
`+Po.replace("vUv=uv;","vUv=uv; vWeights=mask;"),$l=wt+Gs+`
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
 vec3 c=mix(grass,shingle*.72,smoothstep(.05,.95,shore+edge));
 float path=smoothstep(.025,.96,dirt+edge*.68);
 float paved=smoothstep(.08,.94,pave+edge);
 c=mix(c,mix(stone*1.02,cobble*vec3(1.23,1.31,1.44),paved),path);
 vec2 cragUV=vec2((abs(gn.x)>abs(gn.z)?vPos.z:vPos.x)*.16,vPos.y*.135);
 vec3 crag=texture2D(tRock,cragUV).rgb;
 c=mix(c,crag*vec3(.87,1.16,1.53),rock);
 vec3 tn=texture2D(nTrail,uv).xyz*2.-1.;
 vec3 cn=texture2D(nCobble,xz*.234).xyz*2.-1.;
 vec3 det=mix(tn*.8,cn*.94,paved);
 vec3 rn=texture2D(nRock,cragUV).xyz*2.-1.;
 n=normalize(gn+mix(det.xzy*vec3(.78,0.,.78),vec3(rn.x,rn.y,rn.x)*.53,rock));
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
`,gr=`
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
`,X1=`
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
`,_l=wt+Gs+X1+`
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
`,ti=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Zl=`
uniform sampler2D inputTex;
uniform vec2 axis;
uniform float threshold;
varying vec2 vUv;
vec3 tap(vec2 q){
 vec3 c=texture2D(inputTex,q).rgb;
 float br=max(c.r,max(c.g,c.b));
 return c*smoothstep(threshold*.65,threshold+.001,br);
}
void main(){
 vec3 sum=tap(vUv)*.227027;
 sum+=(tap(vUv+axis*1.3846)+tap(vUv-axis*1.3846))*.316216;
 sum+=(tap(vUv+axis*3.2308)+tap(vUv-axis*3.2308))*.070270;
 gl_FragColor=vec4(sum,1.);
}
`,Jl=`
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
 if(hi-lo<max(.022,hi*.12))return c;
 vec2 dir=vec2(id+ie-ia-ib,ia+id-ib-ie);
 dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+max(.006,(ia+ib+id+ie)*.03125)),vec2(-6.),vec2(6.))*pixel;
 vec3 c0=.5*(texture2D(inputTex,uv+dir*.167).rgb+texture2D(inputTex,uv-dir*.167).rgb);
 vec3 c1=c0*.5+.25*(texture2D(inputTex,uv+dir*.5).rgb+texture2D(inputTex,uv-dir*.5).rgb);
 return mix(c, (luma(c1)<lo||luma(c1)>hi)?c0:c1,.83);
}
vec3 atView(vec2 p,float z){return vec3((p-.5)*vec2(pixel.y/pixel.x,1.)*1.025*z,-z);}
float ao(vec2 uv,float z){
 vec3 p=atView(uv,z);
 vec3 ddx=dFdx(p),ddy=dFdy(p);
 if(z>108.||quality<.5)return 1.;
 vec3 n=normalize(cross(ddx,ddy));
 if(n.z<0.)n*=-1.;
 float radius=min(1.6,.42+z*.034);
 float px=clamp(radius/(z*pixel.y),4.,67.);
 float ang=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 dir=vec2(cos(ang),sin(ang));
 float occ=0.;
 for(int i=0;i<12;i++){
    vec2 q=uv+pixel*dir*(1.5+px*(.02+float(i*i)*.00694));
    float d=depth(q);
    vec3 diff=atView(q,d)-p;
    float len=length(diff);
    occ+=max(0.,dot(n,diff)/max(.001,len)-.108)*max(0.,1.-len/radius);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 return clamp(1.-occ*.174*(1.-smoothstep(22.,108.,z)),.45,1.);
}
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
   vec3 col=textureLod(inputTex,q,.0).rgb;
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
 c=defocus(uv,z,c);
 c*=ao(uv,z);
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
 c=mix(vec3(luma(c)),c,1.04);
 c+=vec3(.44,-.05,-.06)*damage*smoothstep(.05,.51,border);
 c=pow(max(vec3(0.),c),vec3(1./2.2));
 c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.003;
 gl_FragColor=vec4(c,1.);
}
`,eh=`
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
`,th=wt+`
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
`,sh=wt+I1+`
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
`;function oh(n,e,t){const s={value:518},o=new qe({name:"松岭 · 远林",vertexShader:th,fragmentShader:sh,uniforms:{...n.uniforms,reach:s,uAtlas:{value:n.maps.canopy},skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight}}),i=new Hs,a=ce(82457),r=102.4,c=4/7.5,l=[];for(let d=0;d<12;d++)for(let u=0;u<12;u++){const f=(u-5.5)*r,p=(d-5.5)*r;if(Math.max(Math.abs(f),Math.abs(p))<107||Math.hypot(f,p)>695)continue;const g=[],m=[];let b=360,v=-20;for(let w=0;w<2800;w++){const M=u*192+3+Math.floor(a()*186),S=d*192+3+Math.floor(a()*186),q=(M-1152)*c,F=(S-1152)*c;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const L=M+S*2304,C=t[L]/7.5;if(C>151||C<4)continue;const A=(t[L-2]-t[L+2])/16,D=(t[L-4608]-t[L+4608])/16,H=Math.sqrt(A*A+D*D);if(H>1.94)continue;const V=yt(.046*q,.041*F),Q=yt(.015*q,.013*F),K=R(.79+Q*.46+.72*V)*j(1.9,.53,H)*j(149,97,C);if(a()>K)continue;const N=.52*Te(q*.023,F*.037)+.35*a()+.006*C,O=N>.64?1:N>.25?3:N<-.28&&C<60?2:N<.01?4:0,Y=(O===1?7.6:O===3?6.6:O===2?4.5:6.1)*(.57+.22*V+.69*a())*j(1.92,.12,H)+1.51,se=R(.31+.28*a()+.31*Q+.23*Te(q*.16,F*.13));g.push(q,C-.35-.59*H,F-32,Y),m.push(a(),R(.71+.38*A+.12*D,.5,1),3*O+Math.floor(a()*3),se),b=Math.min(b,C),v=Math.max(v,C+Y)}if(!m.length)continue;const x=new Qo;for(const w of["position","uv"])x.setAttribute(w,i.getAttribute(w));x.setIndex(i.index),x.setAttribute("root",new Rs(new Float32Array(g),4)),x.setAttribute("variant",new Rs(new Float32Array(m),4)),x.instanceCount=g.length/4,x.boundingSphere=new ha(y(f,(v+b)*.5,p-32),Math.hypot(r*.73+9,(v-b)*.5+3));const k=new Pt(x,o);k.name="石井村 · 远林",k.renderOrder=9,e.add(k),l.push(x)}let h=-1;return()=>{if(h!==n.quality){h=n.quality,s.value=h===0?343:h===1?441:572;for(const d of l)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function ih(){const n=await fetch(Ko("objects/highlands.bin"));if(!n.ok)throw Error("群山数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer()),s=2304,o=s*s;if(t.length!==o*2)throw Error("群山数据不完整");const i=new Float32Array(o);for(let a=0;a<o;){let r=0;for(let c=0;c<s;c++,a++){const l=t[a]+(t[a+o]<<8);r=r+(l>>1^-(l&1))&65535,i[a]=r*.05}}return i}const ah=`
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
`,nh=wt+I1+`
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
`;function rh(n,e){const t=new qe({name:"雪岭 · 远山",vertexShader:ah,fragmentShader:nh,uniforms:{...n.uniforms,skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight,schist:{value:n.maps.schist},schistN:{value:n.maps["schist.nor"]},scree:{value:n.maps.feldspar},screeN:{value:n.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(d=>{const u=new Hs(o,o,d,d);return u.rotateX(-Math.PI/2),u}),a=[],r=n.air.source.image.data,c=2304/s;for(let d=0;d<s;d++)for(let u=0;u<s;u++){const f=(u+.5-s*.5)*o,p=(d+.5-s*.5)*o;if(Math.max(Math.abs(f),Math.abs(p))+o*.5<168)continue;let g=360,m=-2;for(let x=0;x<c;x+=2)for(let k=0;k<c;k+=2){const w=r[(d*c+x)*2304+u*c+k]/7.5;g=Math.min(g,w),m=Math.max(m,w)}const b=i.map(x=>{const k=new ls;return k.setAttribute("position",x.getAttribute("position")),k.setIndex(x.index),k.boundingSphere=new ha(new Ie(0,(m+g)*.5,0),Math.hypot(o*.71,12+(m-g)*.5)),k}),v=new Pt(b[3],t);v.position.set(f,0,p-32),v.renderOrder=8,v.name="石井村 · 雪岭",v.userData.charts=b,e.add(v),a.push(v)}const l=oh(n,e,r);let h=-1;return()=>{l();const d=n.quality;if(d!==h){h=d;for(const u of a)u.geometry=u.userData.charts[h]}}}var za=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?r(e):r(n),i,a=WebAssembly.instantiate(o,{}).then(function(b){i=b.instance,i.exports.__wasm_call_ctors()});function r(b){for(var v=new Uint8Array(b.length),x=0;x<b.length;++x){var k=b.charCodeAt(x);v[x]=k>96?k-97:k>64?k-39:k+4}for(var w=0,x=0;x<b.length;++x)v[w++]=v[x]<60?s[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,w)}function c(b,v,x,k,w,M,S){var q=b.exports.sbrk,F=k+3&-4,L=q(F*w),C=q(M.length),A=new Uint8Array(b.exports.memory.buffer);A.set(M,C);var D=v(L,k,w,C,M.length);if(D==0&&S&&S(L,F,w),x.set(A.subarray(L,L+k*w)),q(L-q(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(b){var v={object:new Worker(b),pending:0,requests:{}};return v.object.onmessage=function(x){var k=x.data;v.pending-=k.count,v.requests[k.id][k.action](k.value),delete v.requests[k.id]},v}function p(b){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),k=URL.createObjectURL(x),w=d.length;w<b;++w)d[w]=f(k);for(var w=b;w<d.length;++w)d[w].object.postMessage({});d.length=b,URL.revokeObjectURL(k)}function g(b,v,x,k,w){for(var M=d[0],S=1;S<d.length;++S)d[S].pending<M.pending&&(M=d[S]);return new Promise(function(q,F){var L=new Uint8Array(x),C=++u;M.pending+=b,M.requests[C]={resolve:q,reject:F},M.object.postMessage({id:C,count:b,size:v,source:L,mode:k,filter:w},[L.buffer])})}function m(b){var v=b.data;if(!v.id)return self.close();self.ready.then(function(x){try{var k=new Uint8Array(v.count*v.size);c(x,x.exports[v.mode],k,v.count,v.size,v.source,x.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:k},[k.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(b){p(b)},decodeVertexBuffer:function(b,v,x,k,w){c(i,i.exports.meshopt_decodeVertexBuffer,b,v,x,k,i.exports[l[w]])},decodeIndexBuffer:function(b,v,x,k){c(i,i.exports.meshopt_decodeIndexBuffer,b,v,x,k)},decodeIndexSequence:function(b,v,x,k){c(i,i.exports.meshopt_decodeIndexSequence,b,v,x,k)},decodeGltfBuffer:function(b,v,x,k,w,M){c(i,i.exports[h[w]],b,v,x,k,i.exports[l[M]])},decodeGltfBufferAsync:function(b,v,x,k,w){return d.length>0?g(b,v,x,h[k],l[w]):a.then(function(){var M=new Uint8Array(b*v);return c(i,i.exports[h[k]],M,b,v,x,i.exports[l[w]]),M})}}})();const wn={plain:{gloss:.038},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{emission:.339},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function $1(n,e){if(!wn[e])throw new Error("Unknown material "+e);return n.material(e,wn[e])}const $=(n=0,e=0,t=0)=>new rt().setFromEuler(new Co(n,e,t,"YXZ")),oo=(n=0)=>typeof n=="number"?new rt().setFromAxisAngle(y(0,1,0),n):n instanceof Co?new rt().setFromEuler(n):n,ch=new Yt;function X(n=16777215,e=1){return new Yt(n).multiplyScalar(e)}function ft(n,e){return new _s(n,e)}class Ds{p=[];c=[];uv=[];idx=[];vertex(e,t,s,o,i,a=16777215,r=1){const c=ch.set(a);return this.c.push(c.r*r,c.g*r,c.b*r),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new ls;return e.setAttribute("position",ft(this.p,3)),e.setAttribute("uv",ft(this.uv,2)),e.setAttribute("color",ft(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function _1(n,e=1){return e&&n.layers.enable(e),n}function t0(n,e,t,s=1){const o=new Pt(n,e);return _1(o,s),t.add(o),o}const vr=y(1,0,0),lh=y(0,1,0),yr=y(0,0,1),si=y(),oi=y();class Ze{constructor(e=1){this.shadow=e}shadow;at=y();q=$();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const a=new Ze(i);return a.at=this.point(e,t,s),a.q=this.q.clone().multiply(oo(o)),a.buckets=this.buckets,a}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new Ds,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,a,r,c=1){return si.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(si.x,si.y,si.z,i,a,r,c)}patch(e,t,s,o,i,a=1,r=1,c,l=!1){const h=this.shape(e),d=h.start;for(let u=0;u<=o;u++)for(let f=0;f<=s;f++){const p=f/s,g=u/o;if(i(p,g,oi),this.push(h,oi.x,oi.y,oi.z,p*a,g*r,t,c?c(p,g):1),f&&u){const m=d+u*(s+1)+f,b=m-s-2;l?h.quad(b,m-1,m,b+1):h.quad(b,b+1,m,m-1)}}}panel(e,t,s,o,i,a=16777215,r=e.distanceTo(t),c=e.distanceTo(o),l=1){const h=this.shape(i),d=h.start;this.push(h,e.x,e.y,e.z,0,0,a,l),this.push(h,t.x,t.y,t.z,r,0,a,l),this.push(h,s.x,s.y,s.z,r,c,a,l),this.push(h,o.x,o.y,o.z,0,c,a,l),h.quad(d,d+1,d+2,d+3)}box(e,t,s,o,i,a,r,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const d=this.shape(r),u=e-o/2,f=e+o/2,p=t-i/2,g=t+i/2,m=s-a/2,b=s+a/2;let v=d.start;const x=(k,w,M,S,q,F=1)=>h.push(d,k,w,M,S,q,c,F);x(u,p,b,0,0,.9),x(f,p,b,o,0,.9),x(f,g,b,o,i),x(u,g,b,0,i),x(f,p,m,0,0,.9),x(u,p,m,o,0,.9),x(u,g,m,o,i),x(f,g,m,0,i),x(f,p,b,0,0,.9),x(f,p,m,a,0,.9),x(f,g,m,a,i),x(f,g,b,0,i),x(u,p,m,0,0,.9),x(u,p,b,a,0,.9),x(u,g,b,a,i),x(u,g,m,0,i),x(u,g,b,0,0),x(f,g,b,o,0),x(f,g,m,o,a),x(u,g,m,0,a),x(u,p,m,0,0,.63),x(f,p,m,o,0,.63),x(f,p,b,o,a,.63),x(u,p,b,0,a,.63);for(let k=0;k<6;k++,v+=4)d.quad(v,v+1,v+2,v+3);return this}beam(e,t,s,o,i,a=16777215){const r=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new rt().setFromUnitVectors(lh,c.clone().normalize());this.box(r.x,r.y,r.z,s,c.length(),o,i,a,l)}rod(e,t,s,o,i,a=16777215,r=9,c=!0){const l=this.shape(i),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const u=h.clone().cross(Math.abs(h.z)>.92?vr:yr).normalize(),f=h.clone().cross(u),p=l.start;for(let g=0;g<=r;g++){const m=g/r*B,b=T(m),v=z(m),x=u.x*b+f.x*v,k=u.y*b+f.y*v,w=u.z*b+f.z*v;if(this.push(l,e.x+x*s,e.y+k*s,e.z+w*s,m*s,0,a,.88),this.push(l,t.x+x*o,t.y+k*o,t.z+w*o,m*s,d,a),g){const M=p+g*2;l.quad(M-2,M,M+1,M-1)}}if(c)for(let g=0;g<2;g++){const m=g?t:e,b=g?o:s;if(b<=0)continue;const v=l.start;for(let x=0;x<r;x++){const k=x/r*B,w=T(k)*b,M=z(k)*b;this.push(l,m.x+u.x*w+f.x*M,m.y+u.y*w+f.y*M,m.z+u.z*w+f.z*M,w,M,a),x>1&&(g?l.idx.push(v,v+x-1,v+x):l.idx.push(v,v+x,v+x-1))}}}cyl(e,t,s,o,i,a,r=16777215,c=12,l=o,h=!0){this.rod(y(e,t-i/2,s),y(e,t+i/2,s),o,l,a,r,c,h)}ball(e,t,s,o,i,a,r,c=16777215,l=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(r,c,l,Math.max(4,Math.round(l*.63)),(u,f,p)=>{const g=(u-.5)*B,m=(f-.5)*E;p.set(e+o*z(g)*T(m),t+i*z(m),s+a*T(g)*T(m))},B*o,E*i,(u,f)=>.7+.3*f)}loft(e,t,s=16777215,o=20,i,a=[-E,E]){const r=this.shape(t),c=r.start,l=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[u,f,p=f,g=0,m=0]=e[d];d&&(h+=Math.hypot(u-e[d-1][0],f-e[d-1][1]));for(let b=0;b<=o;b++){const v=P(a[0],a[1],b/o),x=y(g+f*z(v),u,m+p*T(v)),k=i?.(x,v,d);if(this.push(r,x.x,x.y,x.z,v*l,h,s,k===void 0?1:k),d&&b){const w=c+d*(o+1)+b,M=w-o-2;r.quad(M,M+1,w,w-1)}}}}ring(e,t,s,o,i,a,r,c=16777215,l=24,h=6){this.patch(r,c,l,h,(d,u,f)=>{const p=B*d,g=u*B;f.set(e+z(p)*(o+T(g)*a),t+z(g)*a,s+T(p)*(i+T(g)*a))},o*B,B*a)}tube(e,t,s,o=16777215,i=6){const a=this.shape(s),r=a.start,c=y();let l=y(),h=y(),d=0;for(let u=0;u<e.length;u++){const f=e[u],p=e[Math.min(e.length-1,u+1)].clone().sub(e[Math.max(0,u-1)]).normalize();u?d+=f.distanceTo(e[u-1]):l.copy(p).cross(Math.abs(p.z)>.95?vr:yr).normalize(),h.crossVectors(p,l).normalize(),l.crossVectors(h,p).normalize();const g=typeof t=="number"?t:t[u];for(let m=0;m<=i;m++){const b=m/i*B;if(c.copy(f).addScaledVector(l,T(b)*g).addScaledVector(h,z(b)*g),this.push(a,c.x,c.y,c.z,b*g,d,o),u&&m){const v=r+u*(i+1)+m,x=v-i-2;a.quad(x,x+1,v,v-1)}}}}finish(e,t,s=""){const o=new js;o.name=s;for(const{s:i,key:a,shadow:r}of this.buckets.values()){if(i.idx.length===0)continue;const c=t0(i.geometry(),$1(e,a),o,r);c.name=s+" · "+a,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Z1{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new Ze,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const xr=async(n,e)=>{const t=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{const s=await new U1().loadAsync(t);return s.flipY=!1,s.colorSpace=e?In:yn,s.anisotropy=e?4:2,s.wrapS=s.wrapT=Yo,s}finally{URL.revokeObjectURL(t)}};async function hh(n){const e=await fetch(Ko("objects/valley.bin"));if(!e.ok)throw Error("山石与器物资源未能载入");const t=await e.arrayBuffer(),s=new DataView(t);if(s.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const o=s.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,o))),a=([u,f])=>new Uint8Array(t,8+o+u,f),r=[];let c=0;const l=Promise.all(i.materials.map(async({d:u,n:f,mask:p},g)=>{const[m,b]=await Promise.all([xr(a(u),!0),xr(a(f),!1)]);r[g]={d:m,n:b,mask:p},n(.1+.88*++c/i.materials.length)}));await za.ready;const h=({v:u,i:f,nv:p,ni:g},m,b)=>{const v=new Uint8Array(p*16),x=new Uint16Array(g);za.decodeVertexBuffer(v,p,16,a(u)),za.decodeIndexBuffer(new Uint8Array(x.buffer),g,2,a(f));const k=new DataView(v.buffer),w=new Float32Array(p*3),M=new Float32Array(p*3),S=new Float32Array(p*2),q=new Float32Array(p*2);for(let L=0;L<p;L++){const C=L*16;for(let A=0;A<3;A++)w[L*3+A]=(k.getUint16(C+A*2,!0)/65535-(A===1?0:.5))*m[A],M[L*3+A]=k.getInt8(C+10+A)/127;q[2*L]=k.getUint16(C+2,!0)/65535,q[2*L+1]=b,S[L*2]=k.getInt16(C+6,!0)/8192,S[L*2+1]=k.getInt16(C+8,!0)/8192}const F=new ls;return F.setAttribute("position",new bs(w,3)),F.setAttribute("normal",new bs(M,3)),F.setAttribute("uv",new bs(S,2)),F.setAttribute("age",new bs(q,2)),F.setIndex(new bs(x,1)),F.computeBoundingSphere(),F},d={};await l;for(const[u,f]of Object.entries(i.models))d[u]=f.map(({dims:p,parts:g})=>({dims:y(...p),parts:g.map(({material:m,lods:b})=>({material:r[m],lods:b.map(v=>h(v,p,u==="fern"?1:u==="flower"?2:r[m].mask?3:0))}))}));return n(1),d}const J1=`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+Po.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    w.xz+=.021*breeze*age.x*age.x;
  }
  vPos=w.xyz;`),dh=wt+Gs+`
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
`;function uh(n,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new qe({name:e,side:st,vertexShader:J1,fragmentShader:dh,uniforms:{...n.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:n.maps.rock},tRockN:{value:n.maps["rock.nor"]},tMoss:{value:n.maps.moss},uFamily:{value:s}}})}function fh(n){const e=t=>n.scans[t][0].parts[0].material.d;return new qe({name:"Cutout depth",side:st,colorWrite:!1,vertexShader:J1,uniforms:{uTime:n.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class ph{constructor(e,t){this.r=e,this.parent=t}r;parent;groups=new Map;last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,o=1,i=new Yt(1,1,1),a=0,r=!1){const c=this.r.scans[e],l=c[a%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const d=typeof o=="number"?l.dims.clone().multiplyScalar(o):y(...o),u=d.clone().divide(l.dims),f=oo(s),p=y(0,d.y*.5,0).applyQuaternion(f),g=r?t.clone().sub(p):t.clone(),m=g.clone().add(p),b=.5*d.length(),v=["bank","moss","granite","gneiss","ledge","strata"].includes(e),x=["flower","fern"].includes(e),k=e==="splinter",w=x?6+Z(2,b)*10:v?6+Z(30,b*5.8):k?6:12+b*4,M=x?14+Z(2,b)*19:v?Z(370,26+b*21):k?13:30+b*18;h.slots.push({m:new os().compose(g,f,u),t:i,r:b,x:m.x,y:m.y,z:m.z,near:w,far:M})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const a=uh(this.r,e,i.material);i.lods.forEach((r,c)=>{const l=new C0(r,a,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(ys),l.setColorAt(0,new Yt),l.instanceColor.setUsage(ys),l.frustumCulled=!1,l.layers.enable(i.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],a=T(.31+Math.atan(Math.tan(e.fov*E/360)*te(1,e.aspect)/e.zoom));for(const{slots:r,views:c}of this.groups.values()){const l=[0,0];for(const h of r){const d=h.x-s.x,u=h.y-s.y,f=h.z-s.z,p=d*d+u*u+f*f,g=h.far*(h.r>6?1:i)+h.r;if(p>g*g||p>625&&d*o.x+u*o.y+f*o.z<Math.sqrt(p)*a-h.r*1.41-16)continue;const m=h.near*i+h.r,b=p<m*m?0:1,v=l[b]++;for(const x of c[b])x.setMatrixAt(v,h.m),x.setColorAt(v,h.t)}for(let h=0;h<2;h++)for(const d of c[h])d.visible=!!(d.count=l[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const w0=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),ii=5.6,mh=["clear","cloud","rain","snow","auto"];function bh(n,e){const t=mh.indexOf(n);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const gh=n=>n*n*n*(10+n*(6*n-15)),Sa=(n,e,t,s)=>Math.abs(n-e)<1e-4?e:n+(e-n)*-Math.expm1(-s/t);function wr(){const n=new Float64Array(w0.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:n,restore:r,choose:c,advance:l};function a(h){return Number.isInteger(h)&&h>=0&&h<w0.length}function r(h=0){e.length=0,s=i.time=o=0,t=i.index=a(h)?h:0,i.progress=1,n.fill(0),n[t]=1,l(0,0),i.frost=i.snow,o=i.wet=i.rain}function c(h=(i.index+1)%w0.length){if(!a(h)||h===i.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:i.index,to:h,start:s}),i.index=h,i.progress=e.length?(s-e.at(-1).start)/ii:1,!0}function l(h,d,u=!0){if(u?i.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=ii-1e-9;)t=e.shift().to;n.fill(0),n[t]=1;for(const m of e){const b=gh((s-m.start)/ii);n[m.from]-=b,n[m.to]+=b}i.progress=e.length?(s-e.at(-1).start)/ii:1}const f=1-j(1320,1720,d);i.cover=n[1]*w0[1].cover+n[2]+n[3]*w0[3].cover,i.shade=i.cover*(1-j(1330,1940,d));const p=j(.12,.96,n[2]),g=j(.09,.95,n[3]);if(i.rain=f*p,i.snow=(1-j(1500,1810,d))*g,h>0){i.frost=Sa(i.frost,g,g>i.frost?2.45:2.57-1.7*p,h);const m=.46*Math.max(0,i.frost-g);i.wet=Sa(i.wet,Math.max(m,p),p>i.wet?.76:2.08,h),o=Sa(o,p,p>o?.93:10.5-9.1*g,h)}i.bow=j(.12,.81,o)*(1-j(.12,.73,i.cover))*(1-j(576,1220,d)),i.wind=(.32*n[1]+p+.47*g)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return r(),i}const ec=14+10/60,kr=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[ec,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],_n=n=>(n%24+24)%24;function Ma(n){const e=Math.round(_n(n)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const ja=n=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(_n(n+1)/2)]+"时";function tc(n,e=new Ie){const t=(_n(n)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function vh(){const n=new Ie,e=new Ie,t=new Ie,s=new Ie,o=new Ie,i=new Ie,a=new j0,r=new j0,c=new j0,l=new Ie,h=Object.fromEntries(Object.entries({sunward:n,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:c,meridian:l,weatherFront:r,weatherSurface:a}).map(([g,m])=>[g,{value:m}])),d=new Ie,u=new Ie;let f=NaN;function p(g,m){const b=m?.cover||0,v=m?.shade||0,x=m?.rain||0,k=m?.snow||0;if(a.set(m?.wet||0,m?.frost||0,m?.wind||0,m?.time||0),g===f&&b===r.x&&v===r.y&&x===r.z&&k===r.w)return;r.set(b,v,x,k),f=g,tc(g,n);const w=n.y;e.copy(n).negate();const M=1-j(-.129,-.053,w),S=M*Math.PI,q=n.x,F=n.z,L=Math.cos(S),C=Math.sin(S);t.set(L*q-C*F,0,C*q+L*F),t.y=Math.sqrt(w*w+.0159),t.normalize();const A=j(-.23,.346,w),D=j(.021,.457,w),H=j(-.267,-.012,w)*(1-j(.001,.39,w)),V=1-j(-.31,-.054,w);c.set(w,A,H,V);const Q=g*Math.PI/12;l.set(Math.sin(Q),Math.cos(Q),j(-.044,.003,w));const K=j(-.54,.54,-n.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),j(-.043,.177,w)).lerp(u.set(1,1,1),D),s.addScaledVector(d.set(.159,.043,-.037),H*K),s.multiplyScalar(j(-.109,.097,w)*(.91+.09*D)),s.addScaledVector(d.set(.095,.186,.341),V),s.multiplyScalar(.062+.938*Math.abs(2*M-1)),o.set(.095,.158,.282).lerp(d.set(.415,.41,.527),j(-.255,-.045,w)),o.lerp(u.set(.863,.744,.736),j(-.091,.13,w)).lerp(d.set(1,1,1),D),o.addScaledVector(d.set(.058,.033,-.023),H*K),o.addScaledVector(d.set(-.036,.032,.079),H*(1-K)),v&&(s.multiplyScalar((1-.93*v)*(1-.46*x)),o.multiply(d.set(1-.175*v-.135*x,1-.105*v-.09*x,1-.044*v-.046*x)),o.addScaledVector(u.set(.105,.133,.161),k*A)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return p(ec),{uniforms:h,update:p,sunward:n,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:r,weatherSurface:a,get hour(){return f}}}const yh=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,xh=`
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
`,wh=`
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
`,Ci=6.35,X0=22,qa=.052,ai=()=>({p:new Ie,t:0,power:0,vapor:0});function uo(n,e,t,s,o){return n.p.copy(e),n.t=t,n.power=s,n.vapor=o,n}function kh(){const n=Array.from({length:Math.ceil(Ci/qa)+3},ai),e=ai(),t=ai(),s=ai(),o=new Ie,i=new Ie,a=Array.from({length:X0*4},()=>new j0),r=new Ie,c=new Ie,l=Array.from({length:X0*2},()=>new Ie),h={vortexTail:{value:l},vortexData:{value:a},vortexTotal:{value:0},vortexMin:{value:r},vortexMax:{value:c}};let d=0,u=0,f=0;const p=S=>n[(d+S)%n.length],g=(S,q,F,L)=>{d=(d+n.length-1)%n.length,u=Math.min(u+1,n.length),uo(p(0),S,q,F,L)},m=S=>S<0?t:S===0?e:p(S-1);function b(S,q,F){if(Math.max(S.power,q.power)<.007||F-q.t>Ci+.23)return;const L=h.vortexTotal.value*4;o.subVectors(q.p,S.p);const C=o.lengthSq();C<5e-4||(a[L].set(S.p.x,S.p.y,S.p.z,F-S.t),a[L+1].set(o.x,o.y,o.z,S.t-q.t),a[L+2].set(1/C,S.power,q.power,Math.sqrt(C)),a[L+3].set(S.vapor,q.vapor,0,0),r.min(S.p).min(q.p),c.max(S.p).max(q.p),h.vortexTotal.value++)}const v=new Uint16Array(n.length+1),x=new Uint16Array(v.length),k=new Float64Array(v.length);function w(S,q,F){if(v[S]=q,k[S]=0,q<=S+1)return;const L=m(S),C=m(q);o.subVectors(C.p,L.p);const A=Math.max(1e-5,L.t-C.t);let D=A/1.9,H=S+q>>1;for(let V=S+1;V<q;V++){const Q=m(V),K=(L.t-Q.t)/A;i.subVectors(Q.p,L.p).addScaledVector(o,-K);const N=.27+(F-Q.t)*.53,O=Q.power-L.power-(C.power-L.power)*K,Y=Q.vapor-L.vapor-(C.vapor-L.vapor)*K,se=Math.max(Q.power,L.power,C.power),_=Math.max(i.lengthSq()*Math.min(1,se*10)/(N*N),O*O*219,Y*Y*43*se);_>D&&(D=_,H=V)}x[S]=H,k[S]=D}function M(S,q,F,L,C,A,D=1){const H=S-s.t,V=F.length(),K=j(445,600,q.y)*(1-j(2970,3120,q.y))*j(13,81,V)*(.62+.38*L)*(C?1.093:1)*j(0,.16,D);if((A||H<0||H>.2)&&(u=0,d=0,f=S,uo(s,q,S,K,D),g(q,S,K,D)),H>0&&!A)for(;f+qa<=S;){f+=qa;const O=R((f-s.t)/H);i.lerpVectors(s.p,q,O),g(i,f,s.power+(K-s.power)*O,s.vapor+(D-s.vapor)*O)}for(uo(e,q,S,K,D),uo(s,q,S,K,D);u>0&&S-p(u-1).t>Ci+.17;)u--;if(h.vortexTotal.value=0,r.setScalar(1e8),c.setScalar(-1e8),!K&&!p(0).power){let O=!1;for(let Y=1;Y<u;Y++)if(p(Y).power>.007){O=!0;break}if(!O)return}if(K>.01){const O=19+K*(57+V*.202);uo(t,q,S+O/Math.max(52,V),.001,D),t.p.addScaledVector(F,O/V),b(t,e,S)}if(u){w(0,u,S);for(let O=1+h.vortexTotal.value;O<X0;O++){let Y=1,se=-1;for(let le=0;le<u;le=v[le])k[le]>Y&&(Y=k[le],se=le);if(se<0)break;const _=x[se],oe=v[se];w(se,_,S),w(_,oe,S)}for(let O=0;O<u;O=v[O])b(m(O),m(v[O]),S)}const N=.25+Math.max(r.length(),c.length())*2e-6;for(let O=h.vortexTotal.value-1;O>=0;O--){const Y=a[O*4],se=a[O*4+1],_=l[2*O],oe=l[2*O+1];_.set(Y.x+se.x,Y.y+se.y,Y.z+se.z),oe.copy(_),_.min(Y).addScalar(-N),oe.max(Y).addScalar(N),O+1<h.vortexTotal.value&&(_.min(l[2*O+2]),oe.max(l[2*O+3]))}r.addScalar(-92),c.addScalar(92)}return{advance:M,uniforms:h}}function zh(n){const e=kh(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new Ie,o=new Ie;let i=-1,a=-1,r=0,c=!1,l=0,h=0,d=0;function u(f){const{p,v:g,clock:m}=f,b=m-i,v=f.transit!==a||b<0||b>.218||o.distanceToSquared(p)>(4+b*383)**2;if(!v&&b<=0)return;o.copy(p),a=f.transit,i=m,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,r=0,c=!1,h=0,l=p.y):t.age+=b;const{x,y:k,z:w}=p,M=k>540&&k<3050,S=(A,D,H)=>n(x+A,k+D,w+H,m,1,f.weather?.cover||0);let q=0,F=0;if(M){q=S(0,0,0)*.38+(S(6,3,-3)+S(-6,-3,3))*.21+(S(-2,7,-4)+S(2,-7,4))*.1;const A=.5*(S(-7,-32,4)+S(7,-32,-4)),D=.49*S(0,-58,0)+.27*(S(9,-52,-7)+S(-9,-51,7));F=j(.01,.68,Math.max(q,S(0,16,0)*.73,A,S(0,-17,0),.61*D))}t.near+=(F-t.near)*(v?1:1-Math.exp(-b*(F>t.near?21:9.4))),e.advance(m,p,g,f.boost,f.paired||f.film!==null,v,t.near),t.density=q,t.inside+=(j(.016,.69,q)-t.inside)*(v?1:1-Math.exp(-b*(q>t.inside?7.7:13.4)));const L=g.y>7&&p.y>=d-.001;if(d=k,t.wind=Math.max(t.inside,.61*t.near)*j(10,150,f.speed),v)return;if(L&&q>.18?(r<.01&&(l=k),r+=b*(.17+.83*q)*Math.min(292,g.y),h=Math.max(h,g.y),r>23&&k-l>31&&(c=!0)):!L||!M?(r=h=0,c=!1):c||(r=Math.max(0,r-b*31)),c&&q<.28&&.25*S(0,13,0)+.26*S(2,29,1)+.24*S(-2,55,0)+.16*S(3,90,0)+.09*S(0,135,0)<.091&&q<.173){const D=j(-.007,.118,tc(f.hour,s).y);D>.005&&t.age>2.6&&f.film===null&&!f.photo&&(t.age=0,t.strength=D*(.39+.61*j(8,131,h))*(.72+.28*j(23,121,r)),t.crossings++),r=h=0,c=!1}const C=t.age;t.light=t.strength*j(0,.079,C)*(1-j(.096,1.52,C))*Math.exp(-1.17*Math.max(0,C-.112)),t.edge=t.strength*j(0,.065,C)*(1-j(.074,.453,C))}return{state:t,advance:u,uniforms:e.uniforms,sample:n}}const Sh=`
uniform vec4 vortexData[${4*X0}];
uniform int vortexTotal;
uniform vec3 vortexTail[${X0*2}];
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
  for(int i=0;i<${X0};i++){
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
  float heal=1.-smoothstep(1.22,${Ci},t);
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
`;function Mh(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(u){const f=new Float32Array(884736),p=Float32Array.from({length:u*u*u},s),g=new Int32Array(96),m=new Int32Array(96),b=new Float32Array(96);for(let x=0;x<96;x++){const k=x*u/96;g[x]=Math.floor(k),m[x]=(g[x]+1)%u;const w=k-g[x];b[x]=w*w*(3-2*w)}let v=0;for(let x=0;x<96;x++)for(let k=0;k<96;k++){const w=(g[x]*u+g[k])*u,M=(g[x]*u+m[k])*u,S=(m[x]*u+g[k])*u,q=(m[x]*u+m[k])*u,F=b[x],L=b[k];for(let C=0;C<96;C++){const A=g[C],D=m[C],H=b[C];f[v++]=((p[w+A]*(1-H)+p[w+D]*H)*(1-L)+(p[M+A]*(1-H)+p[M+D]*H)*L)*(1-F)+((p[S+A]*(1-H)+p[S+D]*H)*(1-L)+(p[q+A]*(1-H)+p[q+D]*H)*L)*F}}return f}const a=i(6),r=i(12),c=i(24),l=i(48),h=new Float32Array(884736);for(let u=0;u<950;u++){const f=s()*96,p=s()*96,g=s()*96,m=6+s()*6,b=1/(m*m);for(let v=Math.ceil(g-m);v<=g+m;v++){const x=(v-g)**2;for(let k=Math.ceil(p-m);k<=p+m;k++){const w=x+(k-p)**2;if(w>m*m)continue;const M=((v+96)%96*96+(k+96)%96)*96;for(let S=Math.ceil(f-m);S<=f+m;S++){const q=1-(w+(S-f)**2)*b,F=M+(S+96)%96;q>h[F]&&(h[F]=q)}}}}for(let u=0;u<884736;u++)o[u*4]=255*(.58*a[u]+.25*r[u]+.12*c[u]+.05*l[u]),o[u*4+1]=255*(.64*h[u]+.22*c[u]+.14*l[u]),o[u*4+2]=255*a[u],o[u*4+3]=255*(.55*r[u]+.3*c[u]+.15*l[u]);const d=new Kn(o,96,96,96);return d.minFilter=d.magFilter=no,d.wrapS=d.wrapT=d.wrapR=Yo,d.needsUpdate=!0,d}function jh(n){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(n)for(let i=0;i<768;i++)for(let a=0;a<768;a++){const r=i*768+a,c=n[i*3*(768*3)+a*3],l=a&&i?t[r-768-1]-12*.63/.52:0;t[r]=Math.max(c,l),s[r]=Math.max(0,Math.min(255,Math.round(t[r]/8)))}const o=new da(s,768,768,No);return o.minFilter=o.magFilter=no,o.needsUpdate=!0,o}function qh(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)o.push([r,c,Math.exp(-(r*r+c*c)/3.5)]);let i=427;for(let r=0;r<1024;r++)s[r]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let r=0;r<1024;r++){let c=0;for(let d=1;d<1024;d++)s[d]<s[c]&&(c=d);const l=c%32,h=c>>5;t[c]=r>>2,s[c]=1e3;for(const[d,u,f]of o)s[(h+u&31)*32+(l+d&31)]+=f}const a=new da(t,32,32,No);return a.wrapS=a.wrapT=Yo,a.needsUpdate=!0,a}const sc=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${yh}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,Th=`
${sc}
${xh}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,oc=`
${sc}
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
`,Fh=`
${oc}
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
`,Ah=`
${oc}
${Sh}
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
${wh}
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
`,Lh=`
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
`;function Ch(n){const{data:e,width:t}=n.image,s=new Float64Array(4);function o(r,c,l){r=r*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(r),d=Math.floor(c),u=Math.floor(l);r-=h,c-=d,l-=u,h=(h%t+t)%t,d=(d%t+t)%t,u=(u%t+t)%t;const f=h===t-1?4-4*t:4,p=d===t-1?(1-t)*4*t:4*t,g=u===t-1?(1-t)*4*t*t:4*t*t,m=4*(h+t*(d+t*u));for(let b=0;b<4;b++){const v=m+b,x=(e[v]*(1-r)+e[v+f]*r)*(1-c)+(e[v+p]*(1-r)+e[v+f+p]*r)*c,k=(e[v+g]*(1-r)+e[v+f+g]*r)*(1-c)+(e[v+p+g]*(1-r)+e[v+f+p+g]*r)*c;s[b]=(x*(1-l)+k*l)/255}return s}function i(r,c,l,h,d,u){const f=(c-674)/889;if(f<-.11||f>1)return 0;const p=r-1500,g=l+2550,m=r-1.65*h,b=l+.482*h,[v,x,k,w]=o((m-1060)*138e-6,c*206e-6,(b-500)*138e-6),M=l+1147*(k-.493)-436*j(-70,1441,r),S=(1-j(1480**2,3890**2,p*p+g*g))*(1-j(-2940,-1009,M)),q=(1-j(-4420,-2910,l))*(1-j(.2,.71,f)),F=f+(w-.47)*.27+(.5-v)*.115;if(F<=0)return 0;const L=1-j(840,2200,Math.hypot(r-380,l+420)),C=j(-.03,.308,F+.191*k+.151*w-.182),A=S*(1-j(.213,.68,f))*(.25+.75*C),D=L*.157+.361*(1-j(0,.222,F))+.359*f*f+.152*j(-3390,-1480,l)*(1-C)+.064*j(-3130,-1420,l)*(1-j(-710,406,l));let H=v+.131*(k-.5)+.331*S+.411*q+.316*A-D-.657-.043*j(-1570,821,l);const V=((r-112)/571)**2+((l-2617)/467)**2,Q=(f-.49+.171*(w-.5))/.195;H=Math.max(H,.459+.411*(k-.5)+.255*(x-.54)-.536*V-.51*Q*Q);const K=-.707107*(r-2450+l+3250),N=.707107*(r-2450-l-3250),O=j(32,234,K)*(1-j(1310,2080,K))*(1-j(109,564,Math.abs(N)+148*(k-.48))),Y=.17+.21*(x-.48)+.11*(w-.47)+.0049*(1208-c);H+=(Math.max(Y-.045,Math.min(Y+.147,H))-H)*O*j(824,1039,c);const se=((K+84)/242)**2+(N/320)**2;if(H=Math.min(H,.0062*(1066-c)+.584*se+.513*(x-.47)),u>0){const le=.384+.83*(v-.5)+.27*(x-.43)-2.54*(F-.411)**2;H+=Math.max(0,le-H)*u}if(H<-.27)return 0;const[_,oe]=o(m*69e-5+w*.057,c*69e-5+w*.057,b*69e-5+w*.057);if(H+=.338*(oe-.486)+.182*(_-.5),H<.22){const[le,ne]=o(m*.00236+.1+_*.11,c*.00236+h*72e-5+_*.11,b*.00236+.4+_*.11);if(H+=.124*(ne-.527)+.072*(le-.5),d){const[,J,,ae]=o(m*.00671+le*.09,c*.00671+le*.09+h*.001,b*.00671+le*.09+.1);H+=.044*(J-.528)+.031*(ae-.5)}}return j(.008,.149,H)*j(0,.13,F)*(1-j(.83,1,f))}function a(r,c,l,h,d){const u=(c-1530)/1450;if(u<=0||u>=1)return 0;const f=r-2.13*h,p=l+.659*h,g=j(1630,2870,Math.hypot(r-1500,l+2550)),[m,,b,v]=o(93e-6*f+.017,146e-6*c+.17,101e-6*p+.51);let x=m+.22*v+.085*b-.824+.128*(g-1)+.022-.144*j(-2850,-860,l);if(x-=.36*(1-j(0,.231,u))+.257*u*u,x<-.231)return 0;const[k,w]=o(f*49e-5+m*.079,c*49e-5+m*.079,p*49e-5+m*.079);x+=.346*(w-.417)+.163*(k-.5);const M=.17*k+h*4e-4,[S,q,,F]=o(f*.00152+M,c*.00152+M,p*.00152+M);return x+=.114*(q-.52)+.071*(F-.5),d&&Math.abs(x)<.177&&(x+=.048*(o(f*.004731+S*.117,c*.004731+S*.117,p*.004731+S*.117)[1]-.57)),j(.024,.159,x)*j(0,.19,u)*(1-j(.666,1,u))}return(r,c,l,h=0,d=1,u=0)=>Math.max(i(r,c,l,h,d,u),a(r,c,l,h,d))}const kn=7.5,pt=n=>({value:n});function ni(n,e,t){const s=new ls;s.setAttribute("position",new _s([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new qe({uniforms:n,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),a=new Pt(s,i);return a.frustumCulled=!1,a.renderOrder=9998,a}class Ph{light=vh();weather=wr();preview=wr();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new $s(512,512,{depthBuffer:!1,format:wl});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new $s(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new da(t,2304,2304,No,W1),this.source.magFilter=this.source.minFilter=kl,this.source.needsUpdate=!0;const o=Mh();this.flow=zh(Ch(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:pt(1080),skyEye:pt(this.eye),uJitter:pt(qh()),uShift:pt(0),uCeiling:pt(jh(t)),uNoise:pt(o),uTime:pt(0),uBow:pt(0),uQuality:pt(1),uClip:pt(new Lt),uDepth:pt(null),uTexel:pt(new Lt),uLayer:pt(this.layer.texture),cloudShade:pt(this.projected.texture),cloudOrigin:pt(this.origin),groundHeight:pt(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=ni(i,Th,"sky"),e.add(this.sky),this.shadow=ni(i,Fh,"shadow"),this.march=ni(i,Ah,"cloud"),this.resolve=ni(i,Lh,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:a,eye:r,origin:c,centre:l,light:h}=this;r.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(kn),a.uTime.value=s,a.uQuality.value=o;const d=s-this.before;if(d!==0){const p=this.rider.set(i.x,i.y,i.z+32).multiplyScalar(kn);this.speed.copy(p).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(p),this.before=s,this.flow.advance({p,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:R(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:u,z:f}=r;(Math.hypot(u-l.x,f-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(u/24),24*Math.round(f/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const a=R(Math.round(o.uQuality.value),0,2),r=Math.min([.32,.528,.715][a],Math.sqrt([145e3,536e3,128e4][a]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*r)),l=Math.max(1,Math.ceil(s.height*r));i.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const zn=["雷","水","木","火","土"],Pi=["头饰","胸甲","护腕","护腿","鞋子","饰品"],Wt=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],Zn=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],ic={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},Ro=(n,e)=>ic[n]+" +"+e+(["crit","break","heal","haste","damage"].includes(n)?"%":""),Ht=(n,e,t,s,o,i,a,r)=>({slot:n,name:e,icon:t,stat:s,n:o,token:i,source:a,desc:r}),St=[Ht(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),Ht(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),Ht(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),Ht(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),Ht(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),Ht(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),Ht(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),Ht(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),Ht(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),Ht(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),Ht(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),Ht(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),Ht(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],ua=(n,e)=>!e.token||n.opened.includes(e.token)||n.flags.includes(e.token),Yi=(n,e)=>St.find(t=>t.name===n.gear[e]&&t.slot===e&&ua(n,t))||St[e],ac=["root","force","step","soul","mind"],We=(n,e,t,s,o,i,a,r=!1)=>({x:n,y:e,name:t,icon:s,bonus:o,n:i,parent:a,short:r}),s0=[We(50,93,"起手式","sword","attack",1,[]),We(26,81,"卸势 · 弹挡","guard","poise",6,[0]),We(74,81,"巧方 · 偏锋","sword","crit",2,[0]),We(11,61,"弹招 · 震击","heavy","break",4,[1]),We(89,61,"借劲身法","roll","step",2,[2]),We(11,40,"蓄势 · 重劈","attack","force",2,[3]),We(50,61,"完美弹反","sword","poise",9,[3,4]),We(89,40,"反震 · 卸劲","guard","defense",6,[4]),We(11,23,"崩决 · 裂地","burst","break",7,[5]),We(89,23,"身形 · 乘风","roll","step",3,[7]),We(50,40,"大结点","spell","attack",3,[6]),We(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),We(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),We(50,2,"终极绝技","burst","crit",4,[11,12]),We(16,74,"小树杈","sword","attack",1,[1],!0),We(31,57,"小树杈","burst","damage",6,[3],!0),We(30,38,"小结点","sword","force",3,[5],!0),We(69,38,"小结点","roll","step",3,[7],!0),We(69,57,"小结点","guard","root",2,[4],!0),We(84,74,"小树杈","pack","energy",6,[2],!0),We(50,77,"小树杈","flame","break",3,[0],!0),We(50,20,"极意 · 破阵","art","soul",4,[10],!0)],Rh=["step","force","break","haste","soul","root","heal"],zr=[3,3,8,9,4,3,14],Sr=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function Ki(n,e){const t=s0[e],s=Rh[n];return e===10?{...t,name:"大结点 · "+Zn[n],bonus:s,n:zr[n]}:e===0?{...t,name:"起手式 · "+Sr[n][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][n]}:n===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:Sr[n][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:G(1,Math.round(zr[n]/2))}:t}const Jn=(n,e)=>n+"-"+e,Do=(n,e,t)=>t===0||n.skills.includes(Jn(e,t)),er=(n,e,t)=>s0[t].parent.every(s=>Do(n,e,s)),io=(n,e)=>e<4||e===4&&(n.flags.includes("under")||n.chapter>=1)||e===5&&n.seen.includes("falls")||e===6&&n.cleared.includes("watcher"),Sn=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function nc(n){return G(0,4+(n.level-1)*2+Me(n.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>n.flags.includes(e)).length+ +(n.chapter>=3)*2+ +(n.chapter>=4)*3-n.skills.length)}const Ye=(n,e)=>{let t=0;for(const s of n.gear){const o=Dh.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of n.skills){const o=rc.get(s);o&&o.bonus===e&&(t+=o.n)}return t},Dh=new Map(St.map(n=>[n.name,n])),rc=new Map(Wt.flatMap((n,e)=>s0.map((t,s)=>[Jn(e,s),Ki(e,s)]))),cc=n=>Z(.7,.082+(Ye(n,"crit")+Ye(n,"mind")*.56)*.01),lc=n=>1.5+Ye(n,"damage")*.01+Ye(n,"mind")*.011,Mn=n=>1+Ye(n,"break")*.01+(n.school===2?.12:0)+Ye(n,"force")*.017,hc=n=>n.level*4+Ye(n,"root")*2+Ye(n,"defense")+(n.school===5?14:0)+(n.element===4?16:0),Ii=n=>1-R(Ye(n,"haste")/100,0,.39),Eh=n=>[8,7,8,6,6].map((e,t)=>e+n.level*2+Ye(n,ac[t]));function Hh(n){n.element=R(Me(n.element),0,4),n.school=R(Me(n.school),0,6),n.gear=Pi.map((e,t)=>Yi(n,t).name),n.skills=n.skills.filter(e=>rc.has(e)&&!e.endsWith("-0")),io(n,n.school)||(n.school=2)}const dc=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],Ks=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],tr=["doses","tea","balm","elixir"],jn=n=>n[tr[n.quick]],qn=n=>(1+Ye(n,"heal")*.01)*(n.element===2?1.2:1);function Gh(n,e){return e==="burst"?n.element===0?1.15:1:e==="spell"?(1+Ye(n,"soul")*.034)*(n.school===4?1.16:1)*(n.element===1?1.16:1):e==="heavy"?(n.school===1?1.18:1)*(n.element===3?1.12:1):e==="wheel"||e==="lunge"?n.school===3?1.15:1:n.school===0&&e!=="riposte"?1.12:1}const uc=n=>n.school===4?15:18,Tn=n=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][n.quick],kt=2106161,Ta=4805223,l0=16776689,ri=12963802;function Oh(){const n=[],e=[],t=[],s=[];function o(c,l,h,d=!1){const u=n.length/3,f=d?c:c+1;for(let p=0;p<=l;p++)for(let g=0;g<f;g++){const[m,b,v,x,k=0]=h(g/c,p/l,g,p),w=new Yt(x);if(n.push(m,b,v),e.push(w.r,w.g,w.b),s.push(k),p<l&&g<c){const M=u+p*f+g,S=u+p*f+(g+1)%f;t.push(M,S,M+f,S,S+f,M+f)}}}function i(c,l=0,h=9){o(h,c.length-1,(d,u,f,p)=>{const[g,m,b,v,x,k=0]=c[p];return[l+k+b*z(B*d),m+v*T(B*d),g,x]},!0)}function a(c,l,h,d,u,f,p,g=8){o(g,5,(m,b)=>{const v=E*(b-.5);return[c+d*z(m*B)*T(v),l+u*T(m*B)*T(v),h+f*z(v),p]},!0)}i([[-.344,.01,.015,.021,kt],[-.246,.008,.075,.086,ri],[-.12,0,.108,.124,l0],[.01,0,.127,.124,l0],[.191,.009,.088,.075,l0],[.322,.016,.042,.034,ri],[.43,.014,.014,.013,kt]],0,12),i([[-.913,.096,.004,.004,kt],[-.835,.102,.043,.049,kt],[-.742,.088,.028,.031,kt],[-.621,.089,.029,.03,kt],[-.491,.059,.031,.034,kt],[-.344,.014,.036,.044,kt],[-.243,.012,.047,.049,l0]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),a(0,.115,-.836,.044,.043,.073,l0),a(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){a(c*.041,.117,-.859,.009,.012,.013,kt,6),i([[.156,-.02,.024,.025,Ta],[.323,-.038,.014,.013,kt],[.551,-.047,.009,.009,kt],[.597,-.044,.014,.014,Ta],[.648,-.051,.009,.009,kt],[.941,-.063,.007,.008,kt],[1.031,-.068,.001,.001,Ta,.022*c]],c*.034,5),o(7,12,(l,h)=>{const d=z(h*E),u=.065+.979*h,f=-.18-.072*z(h*E)+.149*h*h+l*(.312+.178*d-.148*h),p=.058+.041*d+.062*z(E*l)-.036*l-.089*h*h;return[c*u,p,f,l>.91?ri:l0,.93]});for(let l=0;l<19;l++){const h=l/18,d=G(0,(h-.56)/.44),u=.111+.88*h,f=.006+.33*d,p=.046+.022*h+.015*d,g=.272+.14*z(E*h)-.151*d*d,m=-.025+.038*T(E*h);o(3,6,(b,v)=>{const x=u+f*v+(b-.5)*p*1.58*(1-v**4),k=m+v*g-(b-.5)*f*.23,w=.059+.075*z(E*h)-.084*h*h-.049*v+.028*z(E*v)-.015*b+.009*z(4*l)*v;return[x*c,w,k,v<.25?ri:l%3?kt:3158852,1+.34*v]})}for(let l=0;l<4;l++)o(2,4,(h,d)=>[(.016+l*.024+.051*d+(h-.5)*.054*(1-d**4))*c,.075-.042*d+.024*z(E*d),.15+d*(.335-.033*l),d<.34?l0:kt])}const r=new ls;return r.setAttribute("position",new _s(n,3)),r.setAttribute("color",new _s(e,3)),r.setAttribute("plume",new _s(s,1)),r.setIndex(t),r.computeVertexNormals(),r}const Bh=`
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
`,Vh=wt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function fo(n,e,t,s){const o=new i0(s.map(([a,r,c])=>y(a,r,c)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:n,start:t,road:o,range:i,speed:e}}const Mr=[fo(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),fo(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),fo(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),fo(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),fo(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function Uh(n,e){const t=Mr.reduce((m,b)=>m+b.count,0),s=Oh(),o={value:0},i=new Rs(new Float32Array(t*3),3).setUsage(ys);s.setAttribute("stroke",i);const a=new qe({name:"丹顶鹤",uniforms:{...n.uniforms,stamp:o},vertexColors:!0,vertexShader:Bh,fragmentShader:Vh,side:st}),r=new C0(s,a,t);r.name="群鹤 · 沿溪",r.instanceMatrix.setUsage(ys),r.frustumCulled=!1,r.count=0,e.add(r);const c=new N1,l=y(),h=y(),d=y(),u=y(),f=y(),p=m=>Math.atan2(-m.x,-m.z);function g(m,b){let v=0,x=1/0;o.value=m;for(const[k,{count:w,start:M,road:S,range:q,speed:F}]of Mr.entries()){const L=M+m*F;for(let C=0;C<w;C++){const A=C+k*11,D=Math.ceil(C/2),H=(C%2?1:-1)*D*(2.91+.52*T(A*13))+.44*z(m*.56+A),V=D*(3.18+.96*z(1.25*A))+.43*z(m*.53+A),Q=M0((L-V)/q);if(S.getPointAt(Q,u),u.distanceToSquared(n.cam.position)>(n.quality===0?135:256)**2)continue;S.getTangentAt(Q,l),S.getTangentAt(M0(Q-.008),h),S.getTangentAt(M0(Q+.008),d);const K=p(l),N=R(Qe(p(d)-p(h))*F*F/(q*.016*10),-.58,.58),O=m*(8.88+.62*T(A*3.1))+A*2.16,Y=.054+.936*j(-.64,.19,z(m*.87+A*.94)+.95*l.y);u.x+=T(K)*H,u.z-=z(K)*H,u.y+=.73*z(m*.53+A*.93)+.053*Y*T(O)+.12*H*N;const se=u.distanceTo(b);se<x&&(x=se,f.copy(u));const _=j(8.6,1.46,se);u.y+=3.6*_,u.x+=_*2.6*(C%2?1:-1),c.position.copy(u),c.rotation.set(Math.asin(l.y)+.034*T(m*.5+A*.93)+_*.26,K+.035*z(m*.94+A*.91),N+.038*z(m*.71+A),"YXZ"),c.scale.setScalar(.858+.068*T(A*5.7)),c.updateMatrix(),r.setMatrixAt(v,c.matrix),i.setXYZ(v,O,G(Y,_),A),v++}}return r.count=v,v&&(r.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),x}return{update:g,closest:f}}const Gt=(n,e,t,s,o,i,a)=>({id:n,name:e,x:t,z:s,r:o,look:i,desc:a}),Ne=[Gt("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),Gt("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),Gt("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),Gt("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),Gt("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),Gt("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),Gt("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),Gt("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),Gt("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),Gt("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),Gt("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),Gt("walk","悬崖栈道",61,-83,25,-90,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),Gt("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],Ri=Object.fromEntries(Ne.map(n=>[n.id,n])),$0=-176,_0=-208,Wh=352,Eo=704,tt=Eo+1,Es=Wh/Eo,Oe=(n,e,t,s=!1)=>({name:n,pts:t,width:e,stone:s}),Io=[Oe("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Oe("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Oe("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Oe("flowers",1.5,[[-42,23,9.5],[-52,29,10],[-64,32,11],[-72,44,13],[-80,52,14],[-99,60,16],[-111,58,17.5],[-119,47,19.5],[-124,29,21.5],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Oe("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Oe("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Oe("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Oe("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Oe("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Oe("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,14.3],[-80,52,14]]),Oe("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Oe("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Oe("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Oe("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Oe("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Oe("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],fc=[Oe("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Oe("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Oe("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[61,-83,36.3],[69,-90,37.2],[72,-99,38.3],[78,-108,39.2],[78,-116,40]]),Oe("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],pc=[Oe("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Oe("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Oe("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Oe("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],fa=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],ci={x:3,z:-93},ao={x:6.2,z:2.45},Xi={x:-86,z:43},mt=(n,e,t,s,o,i=12,a=0)=>({x:n,z:e,w:t,d:s,rot:o*E/180,y:i,type:a}),Zs=[mt(9.6,-11.35,10.3,6,-9,12,3),mt(-9.4,-12.2,9.7,6.2,13,12,2),mt(-16.3,-1.52,6.4,5.3,77,12,2),mt(-10,14.4,7.3,5.4,169),mt(10.8,13.1,8.2,5.3,-149),mt(17.8,7.2,5.5,4,-83,12,2),mt(-7.9,-23.6,6.6,4.7,14,13.5),mt(6.5,-23.2,7,6,-36,13.3,1),mt(-20.1,-16.9,5,4.7,125,11.9,2),mt(-24.7,-2,7,5,70,11.6,1),mt(-17.7,19.8,6,4.5,140,11.3,2),mt(-8.1,24.7,6.6,5,165,11.3),mt(9.5,23.5,7.5,4.5,-151,11.5,2),mt(22.8,-5.7,7.4,5,-45,11.9,1),mt(21.9,14.1,6.6,5.6,-130,11.4),mt(16.8,-20.3,6.3,5,-21,12.2,2)];function Nh(n,e,t){const s=n-t.x,o=e-t.z,i=z(t.rot),a=T(t.rot);return{x:a*s-i*o,z:i*s+a*o}}function Ho(n,e){const t=s=>te(n-s.x,e-s.z);return te(n,e)<4.85?Ne[1]:t(Ne[2])<7.3?Ne[2]:W(n)<22&&W(e)<19?Ne[0]:W(n+34)<11&&W(e-18)<9?Ne[5]:n>74&&e<-117||n>86&&e<-104?Ne[12]:n>33&&n<83&&e<-73?Ne[11]:n<-36&&e<-62?Ne[3]:n<-32&&e<-11&&e>=-62&&n>-82?Ne[4]:n<-34&&e>-25?Ne[6]:n>24&&e>=-71&&e<25?Ne[9]:e>47&&n>=-36&&n<25?Ne[7]:n>=24&&e>=25?Ne[8]:e<-28?Ne[10]:Ne[0]}function o0(n,e=.6){const t=new i0(n.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const Qh=tt*tt,Rt=()=>new Float32Array(Qh),Mt=Rt(),Is=Rt(),Z0=Rt(),Go=Rt(),et=Rt(),mc=Rt(),Js=Rt(),bc=Rt(),gc=Rt(),jr=Rt(),Fn=Rt(),vc=Rt(),yc=Rt(),$i=Rt(),li=n=>R(Math.floor(n/Es),0,Eo);function An(n,e,t,s,o){const i=li(n-$0),a=li(e-_0),r=li(t-$0),c=li(s-_0);for(let l=a;l<=c;l++)for(let h=i;h<=r;h++)o(l*tt+h,$0+h*Es,_0+l*Es)}function qr(n,e){const t=o0(n,1.3),s=n.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const i=t[o-1],a=t[o];let r=n.width;if(s){let l=1/0;for(let h=1;h<n.pts.length;h++){const d=n.pts[h-1],u=n.pts[h],f=Qi(i.x,i.z,d[0],d[1],u[0],u[1]),p=te(i.x-P(d[0],u[0],f),i.z-P(d[1],u[1],f));p<l&&(l=p,r=P(d[3]??n.width,u[3]??n.width,f))}}const c=r+(e?10:6);An(i.x-c,i.z-c,i.x+c,i.z+c,(l,h,d)=>{const u=Qi(h,d,i.x,i.z,a.x,a.z),f=h-P(i.x,a.x,u),p=d-P(i.z,a.z,u),g=xt(f*f+p*p),m=P(i.y,a.y,u);if(e){if(n.name==="gorge"&&(d<46.35||h<-47)||n.name==="main"&&(d>46.35||d<-52.25)||n.name==="head"&&(d>=-52.25||d<-108.3)||n.name==="head"&&d>=-60&&W(h+56)>11||n.name==="east"&&d<-127.3)return;const b=g-r;b<$i[l]&&($i[l]=b,vc[l]=r,et[l]=m,mc[l]=n.name==="east"?1:0,yc[l]=n.name==="gorge"?3:n.name==="east"?1.05:2.5,Fn[l]=n.name==="gorge"?1:0)}else{const b=1-j(r*.69,r+5.4,g),v=b-R(g/r)*6e-4;v>jr[l]&&(bc[l]=m,gc[l]=b,jr[l]=v);const x=1-j(r-.3,r+.42,g+Te(h*.83,d*.83)*.32);Is[l]=G(Is[l],x),n.stone&&(Z0[l]=G(Z0[l],x))}})}}function bt(n,e,t,s,o,i){const a=(n-t)/o,r=(e-s)/i;return 1-j(.04,1,a*a+r*r)}function Yh(n,e){const t=yt(n*.069,e*.069),s=Te(n*.5,e*.5),o=j(108,165,G(W(n),W(e+32)));let a=12+j(22,110,-e)*27+j(36,130,W(n))*9+o*(31+t*28)+(5*t+s*.27+Te(.022*n,.022*e)*8)*j(20,70,te(n,e));if(a+=bt(n,e,-63,-82,39,38)*4+bt(n,e,-119,-65,37,39)*17,a+=bt(n,e,-78,-55,24,21)*20+bt(n,e,-36,-54,12,17)*12,a+=bt(n,e,86,46,42,50)*9+bt(n,e,37,-42,19,30)*9,a+=bt(n,e,52,56,37,35)*6.66,a+=bt(n,e,61,-102,28,25)*22+bt(n,e,-83,40,39,27)*3,n>69&&e<-51){const l=j(103,128,n)*j(-51,-91,e)*j(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=bt(n,e,155,-146,21,18)*11+bt(n,e,148,-82,20,19)*5;a=P(a,h+d-j(142,170,n)*13,l);const u=j(69,79,n)*j(-99,-123,e)*j(-169,-143,e);a=P(a,40.7-.132*(e+124)+t*6.3,u);const f=1-j(4,13,W(e+123.5)+t*2);n>124?a=P(a,40.18+t*1.16,f*j(124,132,n)*j(151,139,n)):n<97&&(a=P(a,40.24+t*1.37,f*j(66,74,n)))}const r=103+.15*(e+120)+z(e*.12)*2,c=1-j(14,29,W(n-r)+t*4.8);return a=P(a,12.7+t*3,c*j(56,106,-e)*j(135,128,-e)),a=P(a,7+t*3,bt(n,e,54,-74,36,17)),a=P(a,13+t*2,bt(n,e,-1,70,55,28)),e<-52.25&&(a=P(a,e<-108.3?57:39.7,bt(n,e,-59,-75,31,51))),e>=-52.25&&(a=P(a,9+t*1.2,bt(n,e,-57,-42,24,20))),e>=46.35&&(a-=bt(n,e,-1,53,21,17)*17),a}function Kh(){$i.fill(100),et.fill(-200);for(const n of pc)qr(n,!0);for(const n of Io)qr(n,!1);An(-176,-208,176,144,(n,e,t)=>{let s=Yh(e,t);const o=te(e,t),i=gc[n];if(et[n]>-100){const a=$i[n]+yt(e*.5,t*.5)*.85,r=vc[n],c=et[n],l=R(-a/r),h=c-j(0,.8,l)*yc[n]+Te(e*.55,t*.55)*.18,d=Fn[n]?4:.66;s=P(h+R(a,0,8)*d,s,j(0,Fn[n]?7:8.5,a)),Go[n]=1-j(.4,3.7,a)}if(s=P(s,12,1-j(18,30,o)),s=P(s,bc[n]+.022*Te(e*1.65,t*1.65),i),o<11.6&&(s=12,Is[n]=1,Z0[n]=1),t<-66&&t>-137&&e>26&&e<141){if(t>-119&&e<89){const a=at(e,t,10);if(a?.name==="board"){const{pt:r,dx:c,dz:l,d:h,y:d}=a,u=R((r.x-42)/32),f=c*u+l*(1-u)<0?-h:h,p=j(39,46,r.x)*j(-115,-109,r.z)*(1-j(7,11,h)),g=P(d+17,d-16,j(-3.6,-1.3,f))+Te(e*.4,t*.4)*1.5;s=P(s,g,p);const m=1-j(1.7,2.4,h);s=P(s,Z(s,d-.18),m)}}if(t<-113){const a=Z(e-78,132.5-e),r=12+1.5*Te(e/5,t/5),c=j(.59,6.95,a+Te(e*.18,t*.29)*.85)*j(14.3,3,W(t+123.5));s=P(s,Z(s,r),c),W(t+123.5)<2&&a>=0&&(s=Z(s,39.89-.32*a))}}if(e>-14&&e<15&&t<-93&&t>-118){const a=1-j(6.6,11.6,te(e-1.2,t+104.8));s=P(s,37.3+Te(e*.71,t*.71)*.041,a),Z0[n]=G(Z0[n],a*.83),Is[n]=G(Is[n],a*.92)}Mt[n]=s});for(const n of Zs)An(n.x-11,n.z-11,n.x+11,n.z+11,(e,t,s)=>{const o=Nh(t,s,n),i=G(W(o.x)-n.w/2,W(o.z)-n.d/2),a=1-j(.45,2.6,i);a>0&&(Mt[e]=P(Mt[e],n.y,a*(1-Is[e]*j(.4,2.6,i))),Js[e]=G(Js[e],a))})}function as(n,e,t){const s=R((e-$0)/Es,0,Eo-.001),o=R((t-_0)/Es,0,Eo-.001),i=Me(s),a=Me(o),r=a*tt+i,c=s-i,l=o-a;return P(P(n[r],n[r+1],c),P(n[r+tt],n[r+tt+1],c),l)}const xe=(n,e)=>as(Mt,n,e),nt=(n,e)=>as(et,n,e),Ee=(n,e)=>as(Is,n,e),Cs=(n,e)=>te(xe(n+.5,e)-xe(n-.5,e),xe(n,e+.5)-xe(n,e-.5)),sr=(n,e)=>y(xe(n-.5,e)-xe(n+.5,e),1,xe(n,e-.5)-xe(n,e+.5)).normalize(),xc=fc.map(n=>({name:n.name,w:n.width,path:o0(n,.55)}));function at(n,e,t=0){let s=1/0,o=null;for(const{path:i,w:a,name:r}of xc)if(!(r==="stone"&&(n<-47||n>-21||e<9||e>28))&&!(r==="wood"&&(n<34||n>55||e<1||e>12))&&!(r==="board"&&(n<30-t||n>84+t||e>-75+t||e<-122-t))&&!(r==="rope"&&(n<73-t||n>138+t||e>-118+t||e<-130-t)))for(let c=1;c<i.length;c++){const l=i[c-1],h=i[c],d=Qi(n,e,l.x,l.z,h.x,h.z),u=n-P(l.x,h.x,d),f=e-P(l.z,h.z,d),p=u*u+f*f;p<s&&p<(a+t)**2&&(s=p,o={d:xt(p),pt:l.clone().lerp(h,d),dx:u,dz:f,w:a,name:r,y:P(l.y,h.y,d)})}return o}function wc(n,e){const t=at(n,e);return t?G(t.y,xe(n,e)):xe(n,e)}function Ih(n,e){const t=ce(5681);function s(l,h,d,u){const f=oo(u);return(p,g,m,b,v=1,x=0,k=16777215,w=1,M=0)=>{const S=y(g,m,b).applyQuaternion(f).add(y(l,h,d)),q=f.clone().multiply(oo(x));if(n.add(p,S,q,v,X(k,w),M),["barrel","ladder","stump"].includes(p)&&m<.42){const F=Array.isArray(v)?v[1]:v*(p==="barrel"?.89:p==="ladder"?1.27:.55);e.disk(S.x,S.z,p==="stump"?.32:.285,S.y-.14,F+.12,!1)}}}const o=s(0,12,0,0);o("bucket",.084,.762,.168,1.145,.17,14735816,1.14),o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,$(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const a=Zs[0],r=s(a.x,a.y,a.z,a.rot);r("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),r("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),r("axe",-4.67,.779,4.08,1.26,$(.09,1.27,-1.99),11843006),r("stool",-1.3,.14,2.42,1.14,-.61,16767656),r("hammer",-1.42,1.184,1.14,1.63,$(-.22,.25,E*.5),14209215,1.27),r("hammer",1.94,.135,4.21,1.43,$(0,.25,-.31)),r("basket",-4.18,1.141,1.23,1.41,.21),r("bucket",1.21,.14,2.41,1.26,.52,12565169),r("barrel",4.71,.14,2.08,.95,1.65,12034443),r("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),r("ladder",-2.69,.14,-1.69,1.35,1.42),r("broom",-1.94,.14,2.88,1.12,$(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;r("splinter",h,.018,d,.37+t()*.57,t()*B,14729367,1.32,l)}for(let l=1;l<Zs.length;l++){const h=Zs[l],d=s(h.x,h.y,h.z,h.rot),u=h.d*.5,f=h.w*.5,p=l%2===0?1:-1;l%3!==1&&d("barrel",(f-.71)*p,.052,u+.96,.77+t()*.32,t()*B,11707016,1.09,l),l>1&&(l%4===1||l===3)&&d("ladder",(f-.5)*p,.032,u+1.29,.99+t()*.21,-.23,11970186,1.38),d(l%3===2?"stool":"basket",(f-.72)*-p,.074,u+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&d("bucket",(f-1.29)*p,.091,u+1.26,1.14,B*t(),13812654),d("broom",1.03*p,.065,u+1,.87+t()*.14,$(-.42,.27,-.26*p),13548196),l%3===0&&d("pot",1.74*-p,.092,u+1.34,1.02,3.8*t(),12238761)}const c=s(ao.x,12,ao.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",T(h)*1.17,-.047,z(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],$(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=l>3;for(let u=0;u<(d?6:3);u++)o(u===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*B,14218145,1.18,u)}}function Xh(n){const e=ce(7441),t=y(0,1,0);function s(o,i,a,r,c){const l=xe(o,i),h=Cs(o,i);if(l<nt(o,i)-.042||h>.9||as(Js,o,i)>.23||Ee(o,i)>.41||at(o,i,.47))return;const d=sr(o,i).lerp(t,r==="root"?.11:.75).normalize(),u=new rt().setFromUnitVectors(t,d).multiply(oo(e()*B)),f=.81+e()*.73,p=r==="fern"?14808493:r==="flower"?16378865:15458001;n.add(r,y(o,l-(r==="root"?.032:.026)*a,i),u,a,X(p,f),c)}for(const o of Io){const i=o0(o,1.56);for(let a=1;a<i.length;a++){const r=i[a],c=i[a-1];if(te(r.x,r.z)<19)continue;const h=Math.atan2(r.z-c.z,r.x-c.x);for(const d of[-1,1]){if(e()<.32)continue;const u=h+E*.5*d,f=as(Go,r.x,r.z)>.27||o.name==="bamboo"||o.name==="brook",p=f||e()>.51?"fern":"flower";for(let g=0;g<(p==="fern"?2:3);g++){const m=o.width*(.96+e()*.41),b=r.x+T(u)*m+e()-.5,v=r.z+z(u)*m+e()-.5;s(b,v,(p==="fern"?.71:.85)+e()*(f?1.05:.79),p,Me(30*e()))}e()<.19&&s(r.x+T(u)*(o.width+.29),r.z+z(u)*(o.width+.29),.56+e()*.69,"root",a)}}}for(let o=0;o<9300;o++){const i=e()*260-130,a=e()*229-134;if(te(i,a)<23||Te(.11*i,.13*a)<-.14)continue;const r=as(Go,i,a)>.16,c=r||e()>.43?"fern":e()>.28?"flower":"splinter";s(i,a,.78+e()*(r?1.27:.81),c,o)}for(const[o,i,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let r=0;r<22;r++){const c=e()*B,l=e()*2.25;s(o+T(c)*l,i+z(c)*l,a*(.84+e()*.61),r%5?"fern":"flower",r)}}const Y0=9,Tr=(n,e)=>Math.floor(n/Y0)*1024+Math.floor(e/Y0);class kc{floor=wc;terrain=xe;water=nt;limit=(e,t)=>W(e)<=152&&t<=110&&t>=-179;support=(e,t)=>G(this.floor(e,t),this.water(e,t)-1.14);cells=new Map;add(e){const t=te(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/Y0);s<=Math.floor((e.x+t)/Y0);s++)for(let o=Math.floor((e.z-t)/Y0);o<=Math.floor((e.z+t)/Y0);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,a,r=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+a,hw:o*.5,hd:i*.5,c:T(r),s:z(r),round:!1,camera:c})}disk(e,t,s,o,i,a=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:a})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,Z(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+W(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,a=t-o.z;if(o.round){const f=i*i+a*a,p=o.hw+s;if(f>=p*p)return null;const g=xt(f);return{x:g>0?i/g:1,z:g>0?a/g:0,len:p-g}}const r=i*o.c-a*o.s,c=i*o.s+a*o.c;if(W(r)>o.hw+s||W(c)>o.hd+s)return null;const l=r-R(r,-o.hw,o.hw),h=c-R(c,-o.hd,o.hd),d=xt(l*l+h*h);if(d>s)return null;if(d>1e-5)return{x:(l*o.c+h*o.s)/d,z:(h*o.c-l*o.s)/d,len:s-d};if(o.hw-W(r)<o.hd-W(c)){const f=r<0?-1:1;return{x:o.c*f,z:-o.s*f,len:s+o.hw-W(r)}}const u=c<0?-1:1;return{x:o.s*u,z:o.c*u,len:s+o.hd-W(c)}}blocked(e,t,s,o=.37,i=1.6,a=!1){const r=this.cells.get(Tr(e,t));if(r){for(const c of r)if(!(a&&!c.camera||s>=c.y1||s+i<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get(Tr(e.x,e.z));if(!i)break;let a=0;for(const r of i){if(e.y+.16>=r.y1||e.y+s<=r.y0)continue;const c=this.hit(e.x,e.z,t,r);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),a++)}if(!a)break}}move(e,t,s,o=.355,i=!1){const a=G(1,Math.ceil(te(t,s)/.134)),r=t/a,c=s/a,l=y();for(let h=0;h<a;h++){l.copy(e);let d=!1;for(let u=0;u<3;u++){if(u===1&&W(r)<1e-6||u===2&&W(c)<1e-6)continue;e.copy(l),u!==2&&(e.x+=r),u!==1&&(e.z+=c),this.push(e,o);const f=this.support(e.x,e.z),p=f-l.y;if(!this.limit(e.x,e.z)||p>.33||!i&&p<-.73)continue;const g=e.x-l.x,m=e.z-l.z,b=te(g,m);if(!(b<1e-6||b>G(.34,.27+W(r)+W(c)))){if(p>b*.68&&!at(e.x,e.z,.36)){const v=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),x=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),k=(v*g+x*m)/(.58*b);if(k>1.11&&Ee(e.x,e.z)<.71||k>1.67||p>b*2.36+.037)continue}if(!(!i&&p<-.025&&p<-.89*b&&this.support(e.x+.36*g/b,e.z+.36*m/b)<f-.724)){(!i||p>0)&&(e.y=f),d=!0;break}}}d||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,a=e.z+t.z*o,r=e.y+t.y*o;if(G(this.terrain(i,a)+.18,this.water(i,a)+.117)>r||this.blocked(i,a,r-.12,.15,.27,!0))return G(.17,o-.16)}return s}}function $h(n,e){const t=n.terrain(),s=64,o=[];function i(c){const l=[],h=(d,u)=>u*(s+1)+d;for(let d=0;d<s;d+=c)for(let u=0;u<s;u+=c){const f=u===0||d===0||u+c===s||d+c===s,p=h(u,d),g=h(u,d+c),m=h(u+c,d+c),b=h(u+c,d);if(!f){l.push(p,g,b,g,m,b);continue}const v=h(u+c/2,d+c/2),x=(k,w,M)=>{const S=M?c:1;for(let q=0;q<S;q++)l.push(k+(w-k)*q/S,k+(w-k)*(q+1)/S,v)};x(p,g,u===0),x(g,m,d+c===s),x(m,b,u+c===s),x(b,p,d===0)}return new Xn(l,1)}const a=i(2),r=i(4);for(let c=0;c<tt-1;c+=s)for(let l=0;l<tt-1;l+=s){const h=new ls,d=[],u=[],f=[],p=[],g=[];for(let m=0;m<=s;m++)for(let b=0;b<=s;b++){const v=(m+c)*tt+b+l,x=$0+(b+l)*Es,k=_0+(m+c)*Es,w=Mt[v];d.push(x,w,k);const M=sr(x,k);f.push(M.x,M.y,M.z);let S=0;for(const C of[2,6,14,30])v<tt*C||v>=Mt.length-tt*C||(S+=R(((Mt[v-C]+Mt[v+C]+Mt[v-tt*C]+Mt[v+tt*C])*.25-w)/(C*.55)));let q=G(.31,1-S*.32);const F=1+yt(.08*x,.08*k)*.27;q*=F,u.push(q,q,q);const L=j(16,48,x)*j(58,2,k)*j(-80,-12,k);if(p.push(Is[v],Z0[v],Go[v],R(Js[v]+L*.92)),b&&m&&te(x-.25,k-.25)>1.22){const C=b+(s+1)*m,A=C-s-2;g.push(A,C-1,A+1,A+1,C-1,C)}}h.setAttribute("position",ft(d,3)),h.setAttribute("normal",ft(f,3)),h.setAttribute("color",ft(u,3)),h.setAttribute("mask",ft(p,4)),h.setIndex(g),t0(h,t,e).name="Land · "+c+","+l,h.computeBoundingSphere(),g.length===s*s*6&&o.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(c,l=!1)=>{const h=l?1/0:[37,54,72,103][n.quality];for(const d of o){const u=d.at.distanceTo(c),f=u<h?d.full:u<h*1.87?a:r;d.geo.index!==f&&d.geo.setIndex(f)}}}const _h=n=>Array.from({length:n},(e,t)=>t);function Zh(n,e){const t=ce(n),o=new zl(1,e).getAttribute("position"),i=new Ds,a=1.3+t()*.82,r=t()*100,c=t()*.35-.18;for(let u=0;u<o.count;u++){const f=o.getX(u),p=o.getY(u),g=o.getZ(u),m=yt((f*2.2+p)*a+r,g*3.31-.61*p),b=1/xt(G(.11,1-(.35+.12*Jh(n))*(1-G(W(f),W(p),W(g))))),v=(.97+m*.21)*b,x=f*v+c*p,k=p*v+.055*Te(f*6,g*6),w=g*v,M=.63+.41*j(-.64,.05,k)+m*.19;i.vertex(x,k,w,f,p,16777215,M),i.idx.push(u)}const l=i.geometry(),h=l.getAttribute("normal"),d=l.getAttribute("position");for(let u=0;u<d.count;u++){const f=y(d.getX(u),d.getY(u),d.getZ(u)).normalize(),p=y(h.getX(u),h.getY(u),h.getZ(u)).lerp(f,.57).normalize();h.setXYZ(u,p.x,p.y,p.z)}return l}const Jh=n=>Te(n*1.734,n*.735)*.5+.5;function e2(n,e,t,s){const o=ce(1542424557),i=(g,m)=>P(g,m,o()),a={tips:[],ledges:[],outcrops:[]},r=ce(810),c=new Z1(92),l=ce(72635),h=g=>new Yt(1.01,1.055,1.185).multiplyScalar(g),d=(g,m,b,v,x,k,w,M,S,q=0)=>{s.add(g,y(m,b,v),$((l()-.5)*.17,x,q),[k,w,M],h(S))},u=(g,m,b,v,x,k,w,M=!1)=>{const F=i(-.4,.4)*x,L=i(-.36,.36)*k,C=o()*B,A=X(o()>.4?16774631:14739962,i(.74,1.18)),D=o(),H=_h(25).map(()=>i(.82,1.2)),V=c.get(g,m).shape(o()>.42?"cliff":"crag"),Q=V.start,K=i(.43,.79),N=i(2,15),O=D*.5-.25,Y=N*3.92,se=R(.48+.58*Te(Y,.18),.12,.94),_=j(.12,.41,D)*j(.14,.54,se),oe=xe(g,m),le=v+Z(1.91,x*.22);for(let ne=0;ne<=35;ne++){const J=ne/35,ae=z(J*17+C)*.037+Te(N,J*6.6)*.071,pe=j(.69,.83,T((J+C)*31.5))*.056,Fe=P(1.16,K,j(.03,.96,J))+ae+.013*z(J*47)+pe;for(let me=0;me<=25;me++){const ke=C+me*B/25,ue=z(ke),be=T(ke),Le=yt(ue*3.7+N+J*.86,be*3.7-J*1.35),U=z(5*ke+2.4*O*J)-.51*T(ke*3+3.1*Le),he=R(.89+.111*Te(ue*1.7+N,be*1.4-D)+O*ue*.25,.66,.97),Se=j(he,1.024,J),De=P(.984,se,Se),je=1/xt(1-.58*(1-G(ue*ue,be*be))),ge=Fe*H[me%25]*je+.21*Le+.091*U,ve=ne===35?0:G(.037,ge*De),I=(.025*Le+.008*Te(J*7.2,me%25))*(v-b),de=R(Le*.19+.46+ue*O+.22*z(ke-D*6.18)),Ae=ne===35?0:P(I,(de-.74)*Z(5,x*.61),j(.86,1,J)),Xe=P(b,le,J)+Ae,we=j(.08,.82,J)*j(1.011,.8,J),Zt=g+ue*ve*x+F*J+we*x*.122*z(J*6+C),ds=m+be*ve*k+L*J+we*k*.21*T(J*6+C),n0=(.66+.37*j(.05,.57,J))*(.874+.32*Le+.12*U);if(V.vertex(Zt,Xe,ds,me/25,J,A,n0),me>0&&ne>0){const Jt=Q+ne*26+me,lo=Jt-25-2;V.quad(lo,lo+1,Jt,Jt-1)}if(me<25&&Xe>oe+7&&x>2.48&&ve>.095&&ne>35*.41&&ne<35&&(ne===34&&_>.3&&r()<.17||ne<34&&r()<.026)){const Jt=(.73+r()**1.8*2.2)*R(x*.24,.54,1.42);a.ledges.push([Zt-ue*Jt*.031,Xe-Jt*.08,ds-be*Jt*.031,Jt])}}}if(o()>.16||M){const ne=R(x*i(.4,.78),2.6,8);_>.12&&a.tips.push([g+F,le-.21,m+L,ne*(.44+.71*_)])}if(x>2.4&&v>b+17){const ne=xe(g,m),J=v-ne,ae=Math.atan2(-g,-m-14)+(l()-.5)*.55,pe=x>5.7?4:2;if(J>8)for(let Fe=0;Fe<pe;Fe++){const me=.09+.76*(Fe+l()*.72)/pe,ke=(J*me+ne-b)/(v-b),ue=ae+(Fe%2?.49:-.53)+(l()-.5)*.47,be=P(1.09,K*.88,ke),Le=be*(.36+l()*.26),U=g+F*ke+x*Le*z(ue),he=m+L*ke+k*Le*T(ue),Se=x*be*(1.27+l()*.49),De=Z(Se*1.81,J*(.26+.28*l())),je=ne+me*J-.29*De;if((U+56)**2+(he+53)**2<70||Ee(U,he)>.028||at(U,he,G(1,Se*.35)))continue;const ge=l()>.54?"ledge":l()>.46?"granite":"gneiss";d(ge,U,je,he,ue,Se,De,k*be,1.18+l()*.44,(l()-.5)*.23)}}M&&t.disk(g,m,Z(x,k)*.79,b,v-b,!0)},f=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,58,7,6],[-34,-77,64,9,8],[-62,-114,59,7,6],[-76,-106,89,7,8],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[g,m,b,v,x]of f){const k=5+Me(o()*4);for(let w=0;w<k;w++){const M=o()*B,S=w===0?0:i(.45,1.18),q=g+v*z(M)*S,F=m+x*T(M)*S,L=w===0?.76:i(.21,.59);Ee(q,F)>.1||at(q,F,v*L+2)||[0,1,2,3,4,5,6,7].some(C=>Ee(q+T(C*E/4)*v*L,F+z(C*E/4)*x*L)>.17)||u(q,F,xe(q,F)-21,w?P(b,xe(q,F),i(.16,.47)):b,v*L,x*L,!0,!0)}}c.finish(n,e,"Granite needles");function p(g,m,b,v,x,k,w=0,M=!0){const S=Me(o()*4),q=X([13949150,15658468,14475750,13684943,15921895][Me(o()*5)],i(.89,1.33)),F=$(i(-.22,.22),o()*B,i(-.19,.19));if(w===2){const L=l()>.44?"ledge":l()>.47?"granite":"gneiss",C=b<-103&&g>64?g>100?-E*.5:E*.5:0,A=$((l()-.5)*.094,C+(l()-.5)*1.1,(l()-.5)*.143),D=G(1,Z(4,Math.ceil(x/v*.566))),H=2.24*v,V=k*1.96;for(let Q=0;Q<D;Q++){const K=x*2/D,N=m-x+(Q+.5)*K;s.add(Q%2?"ledge":L,y(g,N,b),A,[H*(.86+l()*.25),K*1.15,V],h(1.25),0,!0)}}else{const L=w?"moss":"bank",C=S+Me(l()*5);s.add(L,y(g,m,b),F,[2.07*v,2.09*x,k*2.13],q.multiplyScalar(1.33),C,!0)}if(M&&x>.46&&v>.32&&m+x>xe(g,b)+.31&&t.disk(g,b,Z(v,k)*.84,m-x,x*1.9,x>1.1),x>1.9){const L=y(0,x*.61,0).applyQuaternion(F).add(y(g,m,b));at(L.x,L.z,1.3)||a.outcrops.push([L.x,L.y,L.z])}}for(let g=0;g<6400;g++){const m=i(-147,149),b=i(-172,106),v=xe(m,b),x=Cs(m,b),k=as(Go,m,b);if(te(m,b)<31||Ee(m,b)>.05||at(m,b,2)||x>1.95||k<.32&&x<.5&&yt(m*.071,b*.071)<.19&&o()>.059)continue;const w=(x>.8?.58:.18)+o()**2*(x>.75?2.15:.85);Ee(m+w,b)+Ee(m-w,b)+Ee(m,b+w)+Ee(m,b-w)>.14||W(v-nt(m,b))<1.9&&k>.88&&o()>.52||p(m,v-.21*w,b,w,w*i(.49,1.37),w*i(.77,1.22),o()>.24?0:1)}for(let g=0;g<12800;g++){const m=i(-80,103),b=i(-86,77),v=xe(m,b),x=v-nt(m,b);if(x<-1.4||x>1.3||Ee(m,b)>.01||at(m,b,1))continue;const k=.1+o()**2*1.17;p(m,v-.09*k,b,k,k*i(.39,.96),k*i(.68,1.35),o()<.28?1:0)}for(const[g,m]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const b=g===-56?7:g===0?-13:g===-61?40:13,v=g===-56?32:g===0?20:g===-61?16:29;for(const x of[-1,1])for(let k=0;k<29;k++){const w=v*(.2+o()*.91),M=i(.87,3.86),S=g+x*((g===-56?6.37:g===0?7.1:4.7)+o()*6.7+M),q=m+o()*3;at(S,q,M+1.8)||p(S,b+w*.41,q,M,w*.66,M*i(.73,1.3),2)}}p(-86,13.3,43,3.8,2.4,3.1,1),p(-88,13.6,46,1.4,1.15,1.45,0),p(-83,13.8,44,1.6,1.16,1.34,0);for(const g of[-1,1])for(let m=0;m<34;m++){const b=i(-137,-103),v=i(1.15,3.96),x=(g===1?132:78)-g*(v*.62+i(.44,5.1));let k=xe(g===1?133.5:77,b)-i(.52,5.67);W(b+123.5)<v+2.3?k=Z(k,33-v*.74):k+=i(-1.47,3.33),!(k<16.3||Ee(x,b)>.025)&&p(x,9+(k-9)*.37,b,v,(k-9)*.63,v*i(.82,1.51),2,!1)}for(const[g,m,b,v,x]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const k=b-v;d("strata",g,b-k*.41-1,m-3.21,0,1.58*x,.36*k,4.4,1.19,.016);for(const w of[-1,1])for(let M=0;M<4;M++){const S=k*(.26+l()*.215),q=g+w*x*(.816+l()*.24),F=m-.73+l()*.73;d(M===0?"gneiss":M%2?"ledge":"granite",q,v+k*M*.202-S*.143,F,-w*.46,x*(.64+l()*.36),S,.58*x,1.25+l()*.18,.12*w)}}return a}const Ge=13013584,ot=4276286,zc=10266286,Sc=[];function t2(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of Sc.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),a=Math.floor(o.z+188);for(let r=Math.max(0,a-8);r<=Math.min(319,a+8);r++)for(let c=Math.max(0,i-8);c<=Math.min(319,i+8);c++){const l=(r*320+c)*2,h=(c-159.5-o.x)**2+(r-187.5-o.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,o.toArray(e,l*4)):(t[l+1]=h,o.toArray(e,(l+1)*4)))}}const s=new da(e,320*2,320,V1,W1);return s.needsUpdate=!0,s}function A0(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s),r=o,c=a.point(0,0,0);Sc.push(new j0(c.x,c.y,c.z,o));const l=[];for(let h=0;h<=9;h++){const d=h/9*E;l.push([(.5-h/9)*.68*r,(.145+.13*z(d))*r])}a.loft(l.reverse(),"lamp",i?16764802:14170389,14,(h,d,u)=>{const f=.94+.06*T(14*d);return h.x*=f,h.z*=f,.51+.65*z(E*u/9)});for(let h=1;h<9;h++){const[,d]=l[h];a.ring(0,l[h][0],0,d,d,.007*r,"dark",14650977,12,3)}for(const h of[-1,1])a.cyl(0,h*.355*r,0,.154*r,.087*r,"dark",14136724,12),a.cyl(0,h*.39*r,0,.147*r,.014*r,"bronze",Ge,12);a.cyl(0,.56*r,0,.012*r,.34*r,"fiber",10978119,6),a.cyl(0,-.45*r,0,.02*r,.18*r,"fiber",14987361,6),a.ball(0,-.52*r,0,.042*r,.042*r,.042*r,"bronze",Ge,7),a.cyl(0,-.652*r,0,.05*r,.227*r,"fiber",12464408,7,.018*r)}function L0(n,e,t,s,o=.35,i=.74,a=!1){const r=n.frame(e,t,s),c=13938566;r.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[a?.083:i-.014,o*.8],[a?.083:i-.014,.001]],"wood",c,16,(l,h,d)=>d>=6?.44:1);for(const l of[.12,.78,.9])r.cyl(0,l*i,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",ot,16);if(r.ring(0,i,0,o*.87,o*.87,.018,"timber",c,16,4),i>.45)for(let l=0;l<14;l++){const h=B*l/14,d=(u,f)=>y(T(h)*o*u,f*i,z(h)*o*u);r.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function q0(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s),r=[[0,.17],[.07,.21],[.27,.285],[.38,.295],[.46,.254],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]];a.loft(r.map(([c,l])=>[c*o,l*o]),"bronze",i?5648678:5717294,15,(c,l,h)=>h>9?.13:.92+.12*z(2*l)),i&&(a.cyl(0,.612*o,0,.212*o,.08*o,"linen",11285018,12,.128*o),a.ring(0,.575*o,0,.177*o,.177*o,.012*o,"fiber",13474659,14,3))}function ro(n,e,t,s,o=.78,i=.65,a=.67){n.box(e,t+i/2,s,o,i,a,"wood",13153686);for(const r of[-1,1]){for(const c of[-1,1])n.box(e+r*(o*.5-.048),t+i/2,s+c*a*.5,.1,i+.04,.054,"timber");n.box(e,t+.08,s+r*a*.5,o,.103,.046,"timber",14273976),n.box(e,t+i-.08,s+r*a*.5,o,.11,.048,"timber",15326142),n.box(e+r*o/2,t+i*.54,s,.046,i*.97,a*.17,"timber")}}function Fa(n,e,t,s,o,i,a,r=!0){const c=n.frame(e,s,t,a);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*o/2,-.13,h*.44),y(l*o/2,i+.17,-h*.055),.049,.039,"wood");c.cyl(l*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-o/2-.22,i,0),y(o/2+.22,i,0),.043,.045,"wood"),r)for(let l=0;l<3;l++){const h=o*.24,d=(l-1)*o*.3,u=[1.03,.83,1.21][l];c.patch("linen",[14602681,6651533,11032374][l],12,5,(f,p,g)=>g.set(d+(f-.5)*h,i+.05-(1-p)*u+.021*z(f*8),.07+.035*z(f*19+l)+.12*(1-p)*z(2+f*6)),h,u,(f,p)=>.87+.09*T(f*19)+.12*p)}}function Di(n,e,t,s,o,i,a,r=34){n.cyl(e,t+.025,s,o,.06,"wood",12818787,20);for(let l=0;l<3;l++)n.ring(e,t+.054+l*.027,s,o+l*.012,o+l*.012,.022,"fiber",13740394,22,5);const c=ce(Math.round(e*1e3+t*100));for(let l=0;l<r;l++){const h=B*c(),d=o*Math.sqrt(c())*.92;n.ball(e+T(h)*d,t+.074+i*(1-d/o)+c()*.03,s+z(h)*d,.048,.038,.069,"plain",X(a,.72+c()*.41),5,$(.1,c()*B,0))}}function Mc(n,e,t,s=.026,o=7,i=12820592){const a=t.clone().sub(e),r=a.length(),c=n.frame(e.x,e.y,e.z,new rt().setFromUnitVectors(y(0,1,0),a.normalize()));c.cyl(0,r*.5,0,s*.85,r,"fiber",i,6);const l=G(4,Math.ceil(o*r*7));for(let h=0;h<2;h++){const d=[];for(let u=0;u<=l;u++){const f=u/l*o*r*B+h*E;d.push(y(z(f)*s*.67,u/l*r,T(f)*s*.67))}c.tube(d,s*.49,"fiber",X(i,1.03+.13*h),4)}}function _i(n,e,t,s,o=5){const i=ce(Math.floor(382*e+12*t));for(let a=0;a<o;a++)for(let r=0;r<o-a;r++){const c=e+(r+a*.5-o*.5)*.196,l=t+.12+a*.171,h=s+.31+i()*.14;n.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),n.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function jc(n,e,t,s,o){const i=n.frame(e,t,s,$(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",Ge,8),i.box(0,.887,0,.164,.043,.044,"bronze",Ge),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const qc=`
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
`,s2=`
${$n}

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
`,o2=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,i2=$n+qc+`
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
`;function a2(n){const e=n.r,t=ce(320781),s=31552,o=new Float32Array(s*4);for(let p=0;p<o.length;p++)o[p]=t();const i=new Hs(2,2),a=y(),r=y(),c=y(),l=new Rs(o,4);function h(p){const g=p===1,m=p===2,b=new Qo;b.setAttribute("position",i.attributes.position),b.setAttribute("scatter",l),b.setIndex(i.index);const v={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(g)},tick:{value:0},velocity:{value:a},leader:{value:r},viewportHeight:{value:1},tint:{value:y()}},x=new qe({vertexShader:m?i2:s2,fragmentShader:o2,uniforms:v,depthWrite:!1,transparent:!0}),k=new Pt(b,x);return k.name=g?"飞雪":m?"雨珠":"山雨",k.visible=!1,k.frustumCulled=!1,k.renderOrder=233+p,e.effects.add(k),(w,M,S)=>{if(k.visible=w>1e-4,!k.visible)return;b.instanceCount=m?[1172,2856,4932][M]:g?[8768,14532,18192][M]:[15016,24904,s][M],v.intensity.value=w,v.tick.value=S,v.viewportHeight.value=e.sceneTarget.height;const q=v.tint.value;g?q.set(1.18,1.34,1.51):q.set(.73,.929,1.155),q.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),u=h(1),f=h(2);return p=>{const g=e.air.active,m=n.zone==="surface",b=Math.min(e.quality,2);r.copy(n.position),r.y+=.98,p>1e-4&&p<.15&&c.distanceToSquared(r)<4?a.subVectors(r,c).multiplyScalar(1/p).clampLength(0,29):a.setScalar(0),c.copy(r),d(m?g.rain:0,b,g.time),u(m?g.snow:0,b,g.time),f(m?g.rain:0,b,g.time)}}const Tc=`
uniform float uTime;
varying vec3 vPos;
varying vec2 vUv;
void main(){
 vec3 p=position;
 p.y+=.021*sin(p.z*2.61+p.x*1.77-uTime*2.37)+.009*sin(p.z*4.7-p.x*4.2-uTime*3.);
 vUv=uv;vPos=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Fc=wt+Gs+qc+`
uniform sampler2D uScene,uSceneDepth,tNormal;
uniform vec2 uScreen,uClip;
uniform mat4 uVP;
varying vec3 vPos;
varying vec2 vUv;
float linearZ(float d){return uClip.x*uClip.y/(uClip.y-d*(uClip.y-uClip.x));}
float depth(vec2 q){return linearZ(textureLod(uSceneDepth,q,0.).x);}
vec3 reflection(vec3 p,vec3 dir,vec3 fallback){
 if(uQuality<1.)return fallback;
 vec3 color=fallback;
 float s=.45;
 float past=0.;
 for(int i=0;i<20;i++){
   vec3 point=p+dir*s;
   vec4 clip=uVP*vec4(point,1.);
   vec2 q=.5+.5*clip.xy/clip.w;
   if(clip.w<.2||any(greaterThan(abs(q-.5),vec2(.497))))break;
   float dz=clip.w-depth(q);
   if(dz>.0&&dz<.35+s*.18){
     float t=abs(past)/max(.001,abs(past)+dz);
     vec2 edge=min(q,1.-q);
     color=mix(color,textureLod(uScene,q,0.).rgb,smoothstep(.0,.095,min(edge.x,edge.y))*.91);
     break;
   }
   past=dz;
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
 float h=max(.0,vUv.x);
 float shallow=1.-smoothstep(.05,1.8,h);
 float speed=.54+.55*vUv.y;
 vec2 flow=vec2(sin(p.z*.15),-1.);
 vec2 xz=p.xz;
 float t=uTime*speed;
 vec2 a=texture2D(tNormal,xz*vec2(.134,.22)+flow*t*.12).xy*2.-1.;
 vec2 b=texture2D(tNormal,xz*vec2(.26,.49)-vec2(t*.04,t*.154)).xy*2.-1.;
 vec2 ripple=a*.264+b*.193;
 float spray=0.;
 if(uRain>.002){
    vec3 ring=rainRing(xz*1.4,uSurface.w);
    float open=uRain*exposedToSky(p);
    spray=ring.z*open;
    ripple+=ring.xy*.671*open;
 }
 ripple+=vec2(sin(xz.y*9.-t*10.+sin(xz.x*6.+t))*sin(xz.x*3.+t),sin(xz.x*4.7+xz.y*2.1+t))*vec2(.063,.047);
 float foot=length(p.xz-uPlayer.xz);
 if(foot<3.&&abs(uPlayer.y-p.y)<1.25)ripple+=normalize(p.xz-uPlayer.xz+.0001)*sin(foot*22.-uTime*9.)*.15*(1.-smoothstep(.3,2.6,foot));
 vec3 n=normalize(vec3(ripple.x,1.,ripple.y));
 vec3 R=reflect(-view,n);
 vec3 baseSky=skyAt(vec3(R.x,abs(R.y),R.z));
 vec3 reflectionColor=reflection(p,R,uCave>.5?vec3(.024,.081,.106):baseSky*.77);
 float F=.11+.79*pow(sat(1.-dot(view,n)),3.7);
 float sh=shadows(p,vec3(0.,1.,0.));
 vec3 absorbed=mix(vec3(.008,.195,.163),vec3(.004,.138,.148),smoothstep(.3,3.,h));
 absorbed*=.29+uDay*.48+sh*.48;
 vec2 qr=q+ripple*.047*min(1.,below);
 if(depth(qr)<d)qr=q;
 vec3 bed=texture2D(uScene,qr).rgb;
 float lightWave=abs(fbm2(xz*3.9+flow*t*.53)+fbm2(xz*3.3+vec2(4.1,-t*.25))-1.);
 float caustic=pow(1.-sat(lightWave*7.),2.)*sh;
 bed*=vec3(.62,1.04,.96)*(1.+.68*caustic);
 float transparency=exp(-min(below,.66+1.2*h)*.68)*.92;
 vec3 c=mix(absorbed,bed,transparency);
 c=mix(c,reflectionColor,F);
 float light=max(0.,dot(uLight,R));
 c+=uDirect*sh*(pow(light,260.)*2.85+pow(light,38.)*.35);
 // Foam streaks collect in the lee of rocks and fan out around each impact pool.
 vec2 current=xz*vec2(2.44,1.3)+flow*t*1.4;
 float crest=fbm2(current+.4*a);
 float cells=abs(fbm2(xz*5.7+current*.83+vec2(t*.56,1.21))+crest-1.);
 float lace=(1.-smoothstep(.018,.135,cells))*smoothstep(.36,.6,crest);
 float rim=1.-smoothstep(.015,.55,below+.42*(.52-crest));
 float rapids=mix(.37,.91,vUv.y)*shallow*smoothstep(.46,.78,crest+.1*b.x);
 float foam=clamp(spray*.43+rim*(.19+lace*.84)+rapids*(.15+.92*lace),0.,1.);
 if(uCave<.5){
   float pool=0.,edge=0.;
   for(int j=0;j<4;j++){
     vec3 loc=j==0?vec3(-56.,-53.,7.55):j==1?vec3(0.,46.,-13.):j==2?vec3(-61.,-109.,40.):vec3(107.,-128.,13.);
     vec2 rel=xz-loc.xy;
     float s=length(vec2(rel.x*(j>1?.66:.49),rel.y-4.5));
     float band=sin(s*5.4-uTime*6.17+crest*12.);
     float turbulent=(1.-smoothstep(1.3,10.,s+1.35*(.57-crest)))*step(abs(loc.z-p.y),2.4);
     float circles=(.5+.47*band)*(.42+.58*lace);
     pool=max(pool,turbulent*(.34+circles+.34*lace)+.44*turbulent*turbulent);
     edge=max(edge,(1.-smoothstep(.1,2.6,length(rel*vec2(.28,1.))))*step(loc.z+3.,p.y));
   }
   foam=max(foam,sat(pool+edge*(.31+.47*lace)));
 }
 c=mix(c,vec3(.753,.896,.91)*(.13+.46*uDay+.58*sh),foam);
 gl_FragColor=vec4(haze(c,p),1.);
}
`,n2=`
uniform float uTime,uSeed,uLayer;
varying vec2 vUv;
varying vec3 vPos;
void main(){
 vec3 p=position;
 float t=uTime*3.66+uSeed,drop=sqrt(uv.y+.008);
 float wave=sin(p.x*6.3+t*1.2)*sin(drop*32.-t*4.+p.x*7.);
 p.z+=(.16*wave+.097*sin(p.x*5.+.5*t))*smoothstep(0.,.1,uv.y);
 p.x+=sin(t*.47-drop*6.+uLayer*3.6)*uv.y*.28;
 vUv=uv;vPos=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,r2=wt+Gs+`
varying vec2 vUv;
varying vec3 vPos;
uniform float uSeed,uLayer;
void main(){
 float y=vUv.y,x=vUv.x;
 float time=uTime*(.84+uLayer*.05);
 // Square root in height gives a velocity increasing with the fall.
 float travel=sqrt(y+.0035)-time*.47;
 float kink=noise2(vec2(x*17.+uSeed,travel*8.))-.5;
 float curl=sin(14.*x+travel*13.)*.01;
 float u=x+.013*kink+curl*(.3+y);
 float width=abs(u-.5);
 vec2 p=vec2(u*29.+uSeed*9.2,travel*16.);
 float ribbon=fbm2(vec2(u*21.+4.6,vUv.y*3.-time*.53));
 float broad=fbm2(p*vec2(.49,.42)+vec2(kink,.4));
 float silk=fbm2(p*vec2(3.9,1.38)+.57*broad);
 float froth=fbm2(p*vec2(5.3,7.2)+2.3*silk);
 float spray=smoothstep(.35,.87,y)*(1.+.4*kink);
 float stria=.38*silk+.24*broad+.21*ribbon+.17*froth;
 float strand=smoothstep(.356,.637,stria+.045*spray);
 float edge=1.-smoothstep(.284,.472,width+.133*(.55-ribbon)+.066*(.54-froth));
 float pass=smoothstep(.265,.558,ribbon*.48+.32*broad+.20*silk);
 float alpha=mix(.24,.88,pass)*edge;
 alpha*=mix(1.,.76,step(.5,uLayer))*mix(1.,.75,step(1.5,uLayer));
 alpha*=smoothstep(.0,.049,y+.042)*(1.-smoothstep(.91,1.,y));
 if(alpha<.016)discard;
 // A dark glassy core, lit edges and fine white droplets caught in sun.
 float sh=shadows(vPos,normalize(vec3(.14,.26,1.)));
 float lit=.16+.79*uDay+(.32*sh-.18)*uDay;
 vec3 deep=mix(vec3(.025,.105,.142),vec3(.111,.285,.31),ribbon);
 vec3 bright=vec3(.9,1.04,1.1)*(.64+.51*froth);
 float breakup=sat(.16*spray+.9*strand+.29*smoothstep(.55,.78,silk));
 vec3 br=mix(deep,bright,breakup)*lit;
 br+=uDirect*.26*smoothstep(.62,.8,froth)*(.2+sh);
 gl_FragColor=vec4(haze(br,vPos),alpha);
}
`;function c2(n){const e=new Ds,t=new Map,s=a=>{if(t.has(a))return t.get(a);const r=$0+a%tt*Es,c=_0+Math.floor(a/tt)*Es,l=e.vertex(r,et[a],c,et[a]-Mt[a],mc[a]);return t.set(a,l),l};for(let a=tt+1;a<et.length;a++){if(et[a]<-100||a%tt===0)continue;const r=a-1-tt,c=a-1,l=a-tt;Math.max(Math.abs(et[a]-et[r]),Math.abs(et[a]-et[c]),Math.abs(et[a]-et[l]))>4||Math.max(et[a]-Mt[a],et[r]-Mt[r],et[c]-Mt[c],et[l]-Mt[l])<-.42||e.quad(s(r),s(c),s(a),s(l))}const o={...n.uniforms,tNormal:{value:n.maps["gravel.nor"]}},i=new qe({uniforms:o,vertexShader:Tc,fragmentShader:Fc,side:st});t0(e.geometry(),i,n.water,0).name="Jade river";for(const[a,r]of fa.entries()){const{x:c,z:l,top:h,bottom:d,w:u}=r;for(let f=0;f<3;f++){const p=new Ds,g=68,m=36;for(let x=0;x<=m;x++)for(let k=0;k<=g;k++){const w=k/g,M=x/m,S=M*M,q=P(h+.036,d-1.3,S)+Te(k*.51,5)*.15,F=c+(w-.5)*u*(1.02+S*.181+f*.095)+.094*z(M*9+w*5)+f*.111,L=a===1?.38:a===0?.06:.28,C=3.63+f*.73+Te(k*.09,a)*1.39,A=l-L+M*C+Te(k*.13,f)*(.27+.42*M)+.173*z(k*.95+M*5)*M,D=p.vertex(F,q,A,w,S);k&&x&&p.quad(D-g-2,D-g-1,D,D-1)}const b=new qe({uniforms:{...n.uniforms,uSeed:{value:a+f*9.41},uLayer:{value:f}},vertexShader:n2,fragmentShader:r2,transparent:!0,depthWrite:!1,side:st,forceSinglePass:!0}),v=t0(p.geometry(),b,n.water,0);v.name="Waterfall "+a,v.renderOrder=1+f}}l2(n)}function l2(n){const e=new Ds,t=[],s=ce(8676);function o(c,l,h,d,u,f){const p=e.start,g=s();for(const[m,b]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,m,b),t.push(d,g,u,f);e.quad(p,p+1,p+2,p+3)}for(const c of fa)for(let l=0;l<79;l++)o(c.x+(s()-.5)*c.w*1.25,c.bottom+.19,c.z+3.77+s()*4.42,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<190;c++){const l=s()*B,h=115+s()*158;o(T(l)*h,12+s()*38,z(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",ft(t,4));const a=new qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:st,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:wt+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.78,.91,1.05)*(.13+.88*uDay),a);
 }`}),r=t0(i,a,n.effects,0);r.frustumCulled=!1,r.renderOrder=2}const Fr=(n,e)=>-.33+j(-37,7,e)*.18,Ms=n=>2.7*z((n-4)*.215)*j(2,-8,n)*j(-45,-24,n),Ar=n=>Math.exp(-n*n),y0=n=>5.76+Ar((n+44)/10)*8+Ar((n+19)/8)*5+1.2*z(.38*n),Ln=(n,e)=>W(n-Ms(e));function xs(n,e){const t=Ln(n,e),s=y0(e),o=yt(n*.26,e*.27)*.57+Te(n*.94,e*.97)*.057,i=1-j(1.9,4.91,t);let a=o+.52-j(-.35,-14.4,e)*.43-.12*j(-26,-40,e);const r=W(n-(z(e*.189)*2.4+2.81)),c=j(-56,-43,e)*j(4,-4,e),l=1-j(5.5,9.6,te(n,e+45.88)),h=1-j(2.76,6.36,te(n,e-6.31)),d=1-j(2.13,4.1,te(n-9,e+20.41));a-=c*(1-j(.3,3.17,r))*1.2,a-=j(-24,-39,e)*(1-l)*1.34,a=P(a,.044+Te(.4*n,.44*e)*.058,i*.58),a=P(a,.064+.11*yt(.28*n,.28*e),l),a=P(a,.086,d),a=P(a,.498,h);const u=P(a,G(a,.016),1-j(1.87,3.3,t)),f=j(.76,1.16,t/s);return u+(1.22+Te(n,e))*f+j(10,15,e)*3.25+j(-54,-60,e)*3.31}function h2(n,e,t){const s=new kc;s.floor=xs,s.water=Fr,s.limit=(m,b)=>b>-55.68&&b<10.87&&Ln(m,b)<y0(b)-.95,s.terrain=(m,b)=>s.limit(m,b)?xs(m,b):19;const o=ce(790772),i=new Ze(0),a=new Ze(0),r=new Ze(0),c=new Ds,l=120,h=264;i.patch("rock",12436670,l,h,(m,b,v)=>{const x=P(-19,19,m),k=P(-61,14,b);v.set(x,xs(x,k),k)},38,75,(m,b)=>.72+.28*Te(m*24,b*50),!0);for(let m=0;m<=h;m++)for(let b=0;b<=l;b++){const v=P(-19,19,b/l),x=P(-61,14,m/h),k=Fr(v,x),w=c.vertex(v,k,x,G(0,k-xs(v,x)),1);m&&b&&c.quad(w-l-2,w-1,w,w-l-1)}t0(c.geometry(),new qe({vertexShader:Tc,fragmentShader:Fc,uniforms:{...n.uniforms,tNormal:{value:n.maps["gravel.nor"]}},side:st}),t,0),i.patch("crag",10988996,74,177,(m,b,v)=>{const x=.02+m*E,k=P(-62,14,b),w=yt(z(x)*6+T(x)*3,k*.23)*1.2+Te(x*8,k*1.6)*.49,M=y0(k)+.64+w;v.set(Ms(k)+M*T(x),-3+(M*.71+4.7+w)*z(x),k)},37,76,(m,b)=>.53+.35*Te(m*28,b*31));for(const m of[-59,13])i.box(0,3.35,m,39,16,4,"cliff",7567752);const d=Array.from({length:4},(m,b)=>Zh(b+384,2)),u=Array.from({length:4},()=>[]),f=(m,b,v,x,k,w)=>u[Me(o()*4)].push(new os().compose(y(m,b,v),$(.21*o(),o()*B,.316*(o()-.5)),y(x,k,w)));for(let m=0;m<485;m++){const b=o()*69-56.91,v=o()>.5?1:-1,x=y0(b),k=Ms(b)+v*(x+.35+o()),w=.41+o()**2*5.1,M=.44+o()*1.77;f(k,xs(k,b)-.5+w*.54,b,M,w,M*(1+o()))}for(let m=0;m<634;m++){const b=o()*69-57.3,v=Ms(b)+(o()-.5)*2*y0(b),x=o()*.57+.051,k=xs(v,b);Ln(v,b)<2.9||te(v-8.9,b+20.3)<1.89||te(v,b+45)<6||f(v,k-.03,b,x,x*(.29+o()*.55),x*.9)}for(const[m,b]of u.entries()){const v=new C0(d[m],n.material("crag",{map:"crag",scale:.12,tri:2}),b.length);b.forEach((x,k)=>v.setMatrixAt(k,x)),e.add(v)}for(let m=0;m<450;m++){const b=P(-54,10,o()),v=y0(b),x=o()-.5,k=Ms(b)+x*v*1.48,w=-2+(v*.71+4.9)*xt(1-x*x*1.83);if(te(k,b-8)<1.41)continue;const M=.21+o()**2*3.72;i.rod(y(k+.23*o(),w-M,b),y(k,w+1.24,b),.023,.266+o()*.56,"crag",11645604,6),o()<.084&&W(x)>.29&&i.rod(y(k,-.43,b),y(k+.04,M*.66,b),.32,.024,"crag",13352610,6)}for(let m=0;m<41;m++){const b=o()*61-54,v=m%2?1:-1,x=Ms(b)+v*y0(b)*(.688+o()*.139),k=xs(x,b),w=a.frame(x,k-.11,b,o()*B);for(let M=0;M<11;M++){const S=.074+o()**2*(m%4===1?1.56:.66),q=w.frame(o()-.5,0,o()-.5,$(o()-.5,.38*M,(o()-.5)*1.5)),F=o()<.3?3508909:3978948;q.loft([[0,S*.16],[S*.72,S*.121],[S,0]],"bright",X(F,.47+.41*o()),5,(L,C,A)=>.062+.55*A+.14*z(C*3))}}for(const[m,b,v]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const x=r.frame(Ms(m),xs(Ms(m),m)-.32,m);for(const k of[-1,1]){const w=k*b/2,M=x.point(w,0,0);s.disk(M.x,m,.461,M.y-.4,v+.47,!0);const S=x.frame(w,0,0);S.cyl(0,.21,0,.618,.629,"slab",11513250,8),S.cyl(0,.646,0,.533,.296,"granite",9541012,8,.433),S.cyl(0,v*.51,0,.34,v-.56,"brick",8951192,10,.309),S.cyl(0,v-.32,0,.37,.31,"granite",11513248,8,.49);for(const q of[1,v-1.1,v-.776])S.ring(0,q,0,.338,.341,.033,"bronze",Ge,12,5);S.cyl(0,v-.11,0,.55,.213,"granite",10922385,8),m!==-38.56&&(A0(S,-k*.36,v-.99,.34,.853,!0),S.rod(y(0,v-.38,0),y(-k*.47,v-.38,.38),.069,.065,"wood",13811095,7))}x.box(0,v+.06,0,b+1.75,.416,.78,"slab",11645100),x.box(0,v+.286,0,b+2.02,.19,.902,"granite",13023396),x.box(0,v+.402,0,b+2.19,.056,.944,"bronze",Ge),m<-36&&x.box(0,v-.15,.426,.93,.93,.071,"bronze",10126435,$(0,0,E/4))}for(let m=0;m<35;m++){const b=-5-m*.779,v=Ms(b),x=xs(v,b),k=r.frame(v,x-.121,b,.21*z(b*.25));for(const w of[-1,1])o()>.18&&k.box(w*.62,-.012,0,1.196,.349,.72,"slab",X(9146508,.71+o()*.71),$(.066*o(),.068*o(),w*o()*.072))}const p=r.frame(0,.488,8.07);Mc(p,y(0,.28,0),y(0,7.41,0),.036,5);for(let m=0;m<8;m++)p.ring(0,.035+m*.017,0,.242+m*.023,.243+m*.034,.027,"fiber",13545604,27,4);p.cyl(0,6.313,0,1.49,2.28,"brick",10723992,23,1.31,!1),p.cyl(0,6.011,0,1.404,.039,"fire",9554914,24),p.ring(0,5.193,0,1.446,1.446,.148,"slab",11446946,24,7),L0(p,1.61,0,-.54,.347,.613,!0),ro(p,2.26,0,-1.23);const g=r.frame(0,.058,-50.96);g.cyl(0,.041,0,2.379,.111,"slab",14866621,16),g.ring(0,.116,0,2.171,2.171,.023,"bright",5812141,58,5);for(const m of[-1,1])for(let b=0;b<4;b++)g.box((b+2.45)*.81*m,.141-(b>1?.316:0),-1.26,.61,1.21+b*.47,.58,"slab",9077618,$(.03,0,.05*b));return i.finish(n,e,"暗河 · 钟乳石"),a.finish(n,e,"水晶"),r.finish(n,e,"井下遗迹"),s}const hi=Zs.find(n=>n.type===3),or=new Ze().frame(hi.x,hi.y,hi.z,hi.rot).frame(2.47,0,4.02,.24),Ei=y(-.016,-.105,-.006),Ac=$(.081),Lc=or.point(.016,1.1295,0),Lr=or.point(-.232,1.114,0),Aa=or.point(-.671,1.131,.367),d2=y(0,-.151,-.362).applyQuaternion(Ac).add(Ei);function u2(n){const e=new Ze,t=e.frame(Ei.x,Ei.y,Ei.z,Ac),s=5392705,o=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let a=0;a<11;a++){const r=-.139+a*.026;t.rod(y(0,0,r),y(0,0,r+.025),.0215,.0201,"dark",X(14067325,1+.13*T(a*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(n.r,n.b.handR,"林家锻锤")}function f2(n){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const i of[1,-1]){const a=(r,c,l)=>e.clone().addScaledVector(t,r).addScaledVector(s,i*c).add(y(0,i*l,0));n.tube([a(0,0,.017),a(.095,.009,.027),a(.17,0,.015),a(.225,0,.005),a(.41,-.026,0),a(.83,-.017,0),a(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);n.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const a0=()=>y(),co=()=>new rt,h0=a0(),La=a0(),Zi=a0(),Ca=a0(),Ji=a0(),po=a0(),Cr=a0(),Pa=a0(),di=co(),Ra=co(),Pr=co(),Rr=co(),Da=co(),Dr=co();function Er(n,e,t,s,o,i){const a=n.b,r=e?a.upperR:a.upperL,c=e?a.foreR:a.foreL,l=e?a.handR:a.handL,h=e?1:-1;Rr.copy(a.hip.quaternion).multiply(a.body.quaternion),Dr.copy(Rr).invert(),La.copy(t).sub(a.hip.position).applyQuaternion(Da.copy(a.hip.quaternion).invert()).sub(a.body.position).applyQuaternion(Da.copy(a.body.quaternion).invert()).sub(r.position);const d=c.position.length(),u=l.position.length(),f=R(La.length(),.071,d+u-1e-5);po.copy(La).normalize(),Ca.set(h*(.84-i*.43),-.81+i*.31,.99-i*.6),Cr.copy(Ca).addScaledVector(po,-po.dot(Ca)).normalize();const p=(f*f+d*d-u*u)/(2*f);Pa.copy(po).multiplyScalar(p).addScaledVector(Cr,xt(G(0,d*d-p*p))),Zi.copy(po).multiplyScalar(f).sub(Pa),di.setFromUnitVectors(Ji.copy(c.position).normalize(),Pa.normalize()),Ra.setFromUnitVectors(Ji.copy(l.position).normalize(),Zi.normalize().applyQuaternion(Da.copy(di).invert())),Pr.copy(di).multiply(Ra).invert().multiply(Dr).multiply(s),r.quaternion.slerp(di,o),c.quaternion.slerp(Ra,o),l.quaternion.slerp(Pr,o)}const Hi=.48;function Cc(n){const e=R((n-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-j(0,.214,n))+t*(1-.62*j(.523,1,n))}function p2(n){const e=n.phase,t=n.workWeight,s=Cc(e),o=R((e-.283)/(Hi-.283)),i=.091*z(E*R((e-.48)/.117)),a=.49*(1-j(0,.247,e)),r=1-o*o+i+j(.563,1,e)*.51-a,c=.101*z(E*r),l=n.b;n.model.updateWorldMatrix(!0,!1);const h=$(r*1.343-.081,.032*s-.135*r,c),d=n.model.worldToLocal(Lc.clone());h0.copy(d).sub(Ji.copy(d2).applyQuaternion($(-.081,.032*s)));const u=Zi.set(.283,1.685,-.327);h0.lerp(u,r),h0.z-=.162*z(E*r),h0.x+=.041*z(E*r),Er(n,!0,h0,h,t,r);const f=Math.atan2(Aa.x-Lr.x,Aa.z-Lr.z)+n.yaw,p=$(-.031,f,.13);h0.copy(n.model.worldToLocal(Zi.copy(Aa))).sub(Ji.set(.016,-.105,-.006).applyQuaternion(p)),Er(n,!1,h0,p,t,0);const g=n.mat.uniforms;g.uGrasp.value.set(.994,P(.18,.917,t)),g.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),g.uFocus.value.set(.0044*t,-.008*t)}const m2=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,b2=`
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
}`;function g2(n,e){if(!n.effects)return;const t=ce(216),s=new Kn(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=Yo,s.format=No,s.minFilter=s.magFilter=no,s.needsUpdate=!0;const o=new Pt(new Sl(1.62,.752,.7),new qe({vertexShader:m2,fragmentShader:b2,uniforms:{plume:{value:s},uTime:n.uniforms.uTime,uQuality:n.uniforms.uQuality,uCave:n.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,n.effects.add(o)}function v2(n,e,t,s,o){const i=e.frame(0,0,0,0,0),a=s/2,r=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*r,.046,s+.078,.048,.097,"dark",13940888),e.box(d*a,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,d*(r-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(d*(a-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const u of[-1,1]){const f=i.frame(d*(a-.027),u*(r-.026),.091);f.box(0,0,0,.104,.106,.022,"steel",7889473),f.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),f.box(0,-u*.044,-.004,.064,.127,.021,"steel",10323539);for(const p of[0,.112])f.ball(-d*p,0,.012,.014,.014,.011,"glint",Ge,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!n.maps[c]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*o/s);const u=d.getContext("2d"),f=d.width,p=d.height,g=new Ml(d);g.colorSpace=In,g.anisotropy=8;const m=()=>{u.globalCompositeOperation="source-over",u.fillStyle="#2b2116",u.fillRect(0,0,f,p),u.save(),u.globalAlpha=.49,u.translate(0,p),u.rotate(-E/2),u.drawImage(n.maps.wood.image,0,0,p,f),u.restore();const b=ce(772319),v=u.createLinearGradient(0,0,0,p);v.addColorStop(0,"#ffd985"),v.addColorStop(.33,"#c39a62"),v.addColorStop(.55,"#ffdd99"),v.addColorStop(1,"#a77942"),u.textBaseline="middle",u.textAlign="center";const x=f*.82/t.length;u.font=Math.min(x*.98,p*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[k,w]of[...t].entries()){const M=.09*f+(k+.5)*x,S=p*(.52+.024*b());u.lineWidth=10,u.strokeStyle="#241507",u.strokeText(w,M+2,S+3),u.fillStyle=v,u.fillText(w,M,S)}u.lineWidth=3.1,u.strokeStyle="#c59c5a";for(const k of[-1,1])u.save(),u.translate(k>0?f*.937:f*.063,p*.5),u.rotate(E/4),u.strokeRect(-p*.044,-p*.044,p*.088,p*.088),u.fillRect(-p*.018,-p*.018,p*.036,p*.036),u.restore();for(let k=0;k<25639;k++)u.fillStyle=b()<.56?"#170c0644":"#c7974d1d",u.fillRect(b()*f,b()*p,b()**4*14+.5,b()*2);g.needsUpdate=!0};m(),document.fonts.load("176px Shan",t).then(m).catch(()=>{}),n.maps[c]=g,n.maps[c+".nor"]=n.maps["wood.nor"],wn[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=a-.022,h=r-.021;i.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const y2=3880497,ss=13019778,Oo=15983805;function Ts(n,e,t,s,o=.019,i=7762024){n.rod(y(e,t,s-.017),y(e,t,s+.009),o*1.26,o,"steel",i,7)}function Hr(n,e,t=.8){for(const s of[-1,1]){const o=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];n.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}Ts(n,0,0,.018,.017,Ge)}function Gr(n,e){n.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),n.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])n.box(t*.097,0,0,.022,.079,.073,"glint",7829624);Ts(n,0,0,.036,.012,8415299)}function x2(n){const e=n.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",ss);e.box(0,.74,0,1.31,.072,.711,"wood",Oo),e.box(0,.647,.26,1.106,.111,.048,"aged",ss);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(y(-.162,.099,.02+o*.008),y(.151,.099,.034+o*.008),.005,.003,"wood",Oo,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}q0(e,0,.78,-.146,.319)}function Or(n,e,t,s,o){const i=n.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",Oo,16),i.cyl(0,.419,0,.201,.043,"timber",ss,14);for(let a=0;a<3;a++){const r=a*B/3,c=(l,h)=>y(l*T(r),h,l*z(r));i.rod(c(.214,0),c(.14,.461),.028,.032,"aged",Oo,7),i.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",ss,6)}}function Ea(n,e,t,s,o,i){const a=ce(4321+Math.round(10381*e)),r=n.frame(e,t,s);r.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*z(l*6),.74+.23*T(l*19)));for(let c=0;c<17;c++){const l=c*B/17;r.rod(y(T(l)*o*.797,0,z(l)*o*.797),y(T(l)*o,i,z(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);r.ring(0,i*c,0,l,l,.014,"fiber",10384964,20,4)}r.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=a()*B,h=Math.sqrt(a())*o*.829,d=o*(.194+a()*.132);r.box(h*z(l),i+.09-.19*h/o+.092*a(),h*T(l),d,d*.72,d*.93,"coal",X(6773850,.46+.85*a()),$(a(),a()*3.14,a()))}}function w2(n){const e=n.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])Ts(t,s*.562,.25+.153*o,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",y2),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",ot),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function k2(n,e){const t=n.frame(3.14,.16,.46),s=ce(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const a=i*E/o+.003,r=(i+1)*E/o-.003,c=1.537+.044*s(),l=(g,m,b)=>y(m*T(g),1.019+z(g)*m*.847,b),h=.797,d=1.19+.071*s(),u=X(13149059,.62+s()*.51),f=[l(a,h,c),l(a,d,c),l(r,d,c),l(r,h,c)],p=f.map(g=>y(g.x,g.y,.75));t.panel(f[0],f[1],f[2],f[3],"soot",u);for(let g=0;g<4;g++){const m=(g+1)%4;t.panel(f[m],f[g],p[g],p[m],"soot",X(u,g===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let a=0;a<18;a++){const r=(a-8.5)*.092+(s()-.5)*.044,c=1.06+.139*i+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*W(r)),d=h>.61?16745735:h>.443?15813131:6819840;i<3&&t.ball(r,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",d,5),(i>1||s()>.49)&&t.box(r,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",X(8877162,.27+.85*s()),$(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)Ts(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",ot),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",ot);for(let a=0;a<3;a++)t.box(i*(1.036+.021*s()),.154+.294*a,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const a=1.49-.018*i,r=2.38+i*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const d=a/3-.011,u=(h-1)*a/3,f=i<4?"soot":"slab",p=X(13088670,.71+s()*.46);t.box(u,r,-.413+(a*.45+s()*.04)*l,d,.297,.219,f,p,$((s()-.5)*.043,0,(s()-.5)*.047)),t.box((a*.43+s()*.033)*l,r,-.413+u*.76,.179,.293,d*.76,f,X(p,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),g2(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function z2(n,e){const t=n.frame(0,0,-2.51),s=ce(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",ss),t.box(l,.296,0,.211,.31,.254,"soot",zc),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",ss);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),d=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const u of[-1,1])h.box(0,1.83+u*.764,.091,d+.16,.079,.114,"aged",Oo),h.box(u*d*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let u=-4;u<=4;u++){const f=h.frame(u*d*.094,0,.138,$(0,0,(s()-.5)*.097));s()>.42?Hr(f.frame(0,1.89,0,$(0,0,E+(s()-.5)*.06)),.69+.42*s()):Gr(f.frame(0,2.194,.037,$(0,0,E)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const o=n.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",ss),o.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",ss);for(const h of[2.38,2.57,2.92])Ts(o,l,h,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const i=n.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",ss);for(const l of[.187,1.113,2.797,2.98])i.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])i.box(l,1.62,.086,.137,3.028,.173,"aged",ss);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;i.box(h,1.83,.203,.089,1.263,.076,"aged",X(ss,.74+s()*.273)),Ts(i,h,2.31,.25,.007)}const a=i.frame(.071,2.489,.215,$(-.157,0,.012));a.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),a.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)a.box(l*.966,-.107,.121,.077,.333,.031,"steel",ot),Ts(a,l*.966,-.048,.143,.014);for(const l of[-1,1])n.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const r=n.frame(-2.86,1.15,1.18);Hr(r.frame(-1.379,.041,.14,$(E*.48,.537,-.17)),.732),Gr(r.frame(1.143,.046,.223,$(E*.5,1.976,0)),.501);for(let l=0;l<4;l++)r.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",X(6648450,.74+.113*l),$(0,-.16+.052*l,0));for(const l of[-1,1])r.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),Ts(r,l*.722,.711,-.29,.013);Ea(n,-4.82,.156,1.73,.316,.551),Ea(n,-3.272,.139,2.912,.294,.594),Ea(n,-4.038,.139,2.858,.24,.487),ro(n,-.39,.147,-1.117,.812,.718,.671),w2(n),x2(n),Or(n,-1.435,.147,2.48,.48),Or(n,1.307,.143,-.334,-.32);const c=n.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),d=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+d,-.673),y(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])n.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])n.box(.765*l,2.926,3.216,.064,.579,.055,"steel",ot),Ts(n,.765*l,3.06,3.25,.024);v2(e,n.frame(0,2.815,3.337,$(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function ea(n,e,t,s,o,i=1,a=.22){const r=ce(Math.round(e*3881+t*73)),c=Math.round(e/(i?.218:.289)),l=Math.ceil(t*1.7),h=e/2,d=(p,g,m)=>{const b=Math.pow(W(p),4.3),v=(h-a*h*g*g)*p,x=m*t*.5*(1-g),k=o*(.47*g+.53*g*g)+b*(.22+.44*(1-g)**3)*Math.min(e*.153,1.19);return y(v,s+k,x)},u=(p,g,m)=>d(p,g,m);for(const p of[1,-1]){n.frame(0,0,0,0).patch("roof",14409439,c,l,(k,w,M)=>M.copy(u(k*2-1,w,p)),e,t*.63,(k,w)=>.69+w*.14,p<0);const m=(k,w)=>u(k*2-1,w,p);n.patch("dark",16765872,20,6,(k,w,M)=>{M.copy(m(k,w)),M.y-=.115},e,t*.63,void 0,p>0);const b=[],v=[];for(let k=0;k<=c;k++){const w=k/c*2-1;b.push(u(w,0,p).add(y(0,-.125,0))),v.push(u(w,0,p).add(y(0,-.045,p*.027)))}n.tube(b,.099,"timber",14860695,6),n.tube(v,.073,"slab",5660778,6);const x=n.frame(0,0,0,0,0);for(let k=0;k<=c;k++){const w=k/c*2-1,M=k===0||k===c,S=M?.115:.061,q=X(M?7040623:6316645,.71+.55*r()),F=[],L=i?12:6,C=r()-.5;for(let D=0;D<=L;D++)F.push(u(w,D/L,p).add(y(.008*z(C*5+D*2),S*(.34+.199*C),.014*C)));const A=F[0].clone().add(y(.012*C,.007,p*(.141+.057*C)));if(F.unshift(A),x.tube(F,F.map((D,H)=>S*(H===0?1.12:H%2?.937:1.045)),M?"slab":"cap",q,i?7:5),i){const D=A.clone().add(y(0,0,p*.035));x.rod(A,D,S*1.14,S*1.17,"cap",q,9),x.rod(D,D.clone().add(y(0,0,p*.008)),S*.86,S*.86,"plain",X(4144957,.67+.46*r()),8);const H=D.clone().add(y(0,0,p*.016));if(x.rod(D,H,S*.374,S*.339,"cap",9602677,6),k>0){const V=u(w-1/c,0,p),Q=[];for(let K=0;K<=4;K++){const N=E*K/4;Q.push(V.clone().add(y(-.087*T(N),.008-.044*z(N),p*(.125+.03*C))))}x.tube(Q,.014,"cap",X(7565676,.91+r()*.27),4)}}if(k%2===0){const D=u(w,0,p).add(y(0,-.191,-p*.038)),H=u(w,.46,p).add(y(0,-.192,0));x.rod(D,H,.057,.066,"wood",16041620,6)}}for(const k of[-1,1]){const w=[u(k,.28,p),u(k,.11,p),u(k,0,p),u(k,0,p).add(y(.096*k,.16,p*.14))];n.tube(w,[.117,.135,.15,.028],"slab",5858160,8),n.tube(w.map(M=>M.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const p=n.frame(0,0,0,0,0);for(const g of[-1,1]){const m=[];for(let b=0;b<=c;b+=2){const v=u(b/c*2-1,.028,g);m.push(v.clone().add(y(0,-.233,0)));const x=v.clone().add(y(0,-.21,-g*.26)),k=v.clone().add(y(0,-.217,g*.108));p.rod(x,k,.058,.063,"aged",16637370,6),p.rod(k,k.clone().add(y(0,0,.019*g)),.05,.05,"timber",12031593,6)}p.tube(m,.045,"aged",16237464,5)}}const f=[];for(let p=0;p<=22;p++)f.push(u(p/11-1,1,1).add(y(0,.092,0)));n.tube(f,.143,"slab",4805726,8),n.tube(f.map(p=>p.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const p of[-1,1]){const g=u(p,1,1);n.tube([g.clone().add(y(-.33*p,.099,0)),g.clone().add(y(0,.14,0)),g.clone().add(y(.25*p,.38,0)),g.clone().add(y(.3*p,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function ui(n,e,t,s,o,i,a,r){const c=n.frame(e,t,s);c.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),c.box(0,0,.085,o,i,.033,a?"paper":"plain",a?14258253:4536878);const l=r===0?16768951:14394226;for(const u of[-1,1])c.box(0,u*i*.5,.13,o+.27,.084,.15,"wood",l),c.box(u*o*.5,0,.12,.092,i,.126,"timber",l);const h=c.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(o/.38));for(let u=1;u<d;u++){const f=o*(u/d-.5);h.box(f,0,.133,u===d/2?.068:.032,i,.051,"wood",l)}for(const u of[-.35,-.22,.22,.35])h.box(0,i*u,.128,o,.029,.05,"wood",l);if(r===1&&o>1.2)for(const u of[-1,1])h.box(u*o*.24,0,.146,.33,.33,.018,"timber",16242859,$(0,0,E*.25))}function S2(n,e,t,s){n.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const a=n.frame(i*.81,e,t+.09,0);a.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),a.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let r=1;r<=4;r++)a.box(-i*(.13+.107*r),1.74,.1,.045,.84,.065,"wood",o);for(const r of[.2,1.21,2.28])a.box(-i*.398,r,.077,.812,.1,.079,"wood",o);a.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),a.cyl(-i*.62,1.13,.16,.058,.08,"bronze",Ge),a.frame(-i*.62,1.078,.185,$(E/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Ge,10,4),n.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}n.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),n.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function ir(n,e,t,s,o){const i=n.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(y(0,-.68,.015),y(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const a of[-1,1])i.rod(y(0,-.43,.03),y(a*.43,.065,.06),.044,.074,"wood",15056273,6)}function Br(n,e,t,s,o,i,a){const r=t/2,c=r+.8,l=o===2?.82:1,h=e>8.4?4:3;n.box(0,s+1.39,0,e,2.76,t,"plaster",X(16774620,l)),n.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),n.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let f=0;f<h+1;f++){const p=(f/h-.5)*e;for(const g of[-1,1])n.box(p,s+1.43,g*r,.16,2.86,.17,"timber")}const d=e*.295;i?ui(n,0,s+1.46,r+.065,e*.25,1.6,!1,1):S2(n,s,r+.027);for(const f of[-1,1]){ui(n,d*f,s+1.56,r+.006,e*.22,1.24,f>0||o===1,o);const p=n.frame(f*(e*.5+.01),s,0,f*E/2);p.box(0,1.38,0,.176,2.76,.15,"dark"),p.box(0,2.63,.035,t,.14,.13,"timber"),ui(p,-t*.23,1.56,.01,t*.26,1.02,!1,0),n.box(e*.34*f,s+1.38,-r,.12,2.76,.17,"dark")}ui(n.frame(0,0,0,E),0,s+1.57,r+.02,e*.29,1.15,!1,0),n.box(0,s+2.56,r+.06,e+.29,.18,.214,"dark"),n.box(0,s+2.68,-r,e+.35,.23,.28,"timber"),n.box(0,s+2.69,c,e+.34,.23,.235,"timber"),n.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const u=[-e*.49,-e*.157,e*.157,e*.49];for(const f of u)n.cyl(f,s+1.35,c,.113,2.76,"timber",16113605,10,.105),n.cyl(f,s+.14,c,.178,.31,"slab",13025453,8,.165),n.cyl(f,s+.36,c,.132,.114,"metal",ot,8),a&&ir(n,f,s+2.62,c,1);if(i===1){n.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const f of[.21,.87])n.box(0,s+f,c-.04,e+.12,.082,.118,"wood");for(let f=0;f<e/.36;f++)n.box(-e/2+.18+f*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(a||i===0)for(const f of[-1,1])A0(n,f*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function Pc(n,e,t,s,o,i){const a=e*.5,r=t*.5;for(const c of[-1,1]){const l=(h,d)=>{const u=(1-Math.abs(h))*d;return y(c*a*(1-i*u*u),s+o*(.36*u+.61*u*u)+.01,h*r)};n.patch("dark",16311238,12,3,(h,d,u)=>u.copy(l(h*1.999-.999,d)),t,o,void 0,c===1);for(const h of[-1,1]){const d=Array.from({length:8},(u,f)=>l(h*(1-f/7),1));n.tube(d,.111,"wood",15584679,6)}n.box(a*c,s+.1,0,.21,.24,t+.24,"timber")}}function M2(n,e,t){const{x:s,z:o,w:i,d:a,y:r,rot:c,type:l}=e,h=n.frame(s,r,o,c),d=Math.hypot(s,o)<21,u=l===1,f=a*.5+.77;h.box(0,-.81,.31,i+.52,2.14,a+1.63,"wall",14341578),h.box(0,.31,.31,i+.62,.16,a+1.74,"slab");for(let v=0;v<2;v++)h.box(0,.07+v*.133,f+1.13-v*.34,2.51,.18,.66,"granite",12631745);if(Br(h,i,a,.39,l,0,d),u){const v=h.frame(0,0,.18);ea(v,i+1.61,a+2.75,3.13,.91,0,.13),h.box(0,3.64,0,i-.04,1.1,a-.04,"board"),Br(h.frame(0,0,.09),i-.37,a-.25,4.1,l,1,!1)}const p=u?6.8:3.13,g=1.7+.25*l+a*.044,m=h.frame(0,0,.29);Pc(m,i-.068,a+.43,p-.012,g+.15,.18),ea(m,i+1.75,a+2.89,p+.01,g,d?1:0,u?.23:.115);const b=t%2===0?1:-1;t%3===1?_i(h,b*i*.32,.39,f-.27,6):(L0(h,b*i*.31,.39,f-.16,.31,.63),q0(h,b*i*.39,.39,f-.27,.94,!0)),q0(h,-b*i*.33,.39,f-.18,.88,t%3===0),t%2===0&&ro(h,-b*i*.24,.39,f-.32,.5,.45,.47),l===1&&(h.box(-i*.24,p+1.47,-.6,.72,3,.72,"brick"),h.box(-i*.24,p+2.94,-.6,.86,.18,.86,"slab"))}function j2(n,e,t){const s=n.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,a=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-a+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,h*a,o+.74,.28,.32,"timber");for(const d of[-o/2,-1.68,1.68,o/2])s.cyl(d,1.7,a*h,.138,3.18,"timber",15913143),s.cyl(d,.26,a*h,.226,.39,"slab",zc,8,.199),ir(s,d,3.1,a*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,i+.8,"dark");Pc(s,o,i,3.16,2.4,.18),ea(s,o+2.12,i+2.26,3.23,2.32,1,.14),k2(s,t),z2(s,t);const r=ce(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.31,1.026,0),y(-.71,1.06,0),.136,.025,"steel",6841960,9),c.box(.016,1.115,0,.546,.029,.085,"light",16682293),f2(c),L0(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])l.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)jc(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),ro(l,.86,.119,0),_i(s,-3.65,.13,2.35,6),_i(s,-4.64,.13,2.43,4),L0(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=B*h/7;s.rod(y(-2.55+.1*z(d),.3,3.7+.1*T(d)),y(-2.55+.48*z(d),1.29+r()*.52,3.7+.48*T(d)),.023,.016,"metal",ot,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),A0(s,-1.31,2.61,3.28,.72),A0(s,1.28,2.61,3.28,.72)}function Rc(n,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const a=i*e*.5;n.box(a,.13,0,.623,.43,.788,"granite"),n.box(a,.48,0,.56,.344,.646,"wall"),n.box(a,.721,0,.62,.14,.72,"granite"),n.cyl(a,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const r of[.87,1.13,t-.56])n.cyl(a,r,0,.186,.085,"metal",ot);ir(n,a,t,0,i),n.rod(y(a,t-1,0),y(a-i*.69,t-.28,0),.08,.079,"wood"),s||A0(n,a-i*.43,t-.99,.3,.91,!0)}if(n.box(0,t-.29,0,e+1.05,.23,.355,"wood"),n.box(0,t+.036,0,e+1.37,.22,.37,"timber"),n.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Ge),!s){n.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])n.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",Ge);n.box(0,t-.355,.304,.32,.32,.048,"bronze",Ge,$(0,0,.785))}ea(n,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function q2(n,e,t){const s=new Ze;for(const[o,i]of Zs.entries())if(i.type===3){j2(s,i,n);const a=s.frame(i.x,i.y,i.z,i.rot),r=(c,l,h,d,u)=>{const f=a.point(c,0,l);t.box(f.x,f.z,i.y-.15,h,d,u+.15,i.rot)};r(0,-1.84,i.w,2.4,3.23),r(3.34,.44,3.06,4.22,3),r(-3.23,1.22,4.04,4.82,1.87),r(-.38,2.17,1.04,1.68,.75),r(.373,.94,1.814,.852,1.68),r(2.47,4,.78,.72,1.12),r(4.18,4.03,1,.95,.73),r(-2.55,3.7,.91,.91,1.5);for(const c of[-i.w/2,-1.68,1.68,i.w/2])r(c,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{M2(s,i,o);const a=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(a.x,a.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(n,e,"石井村")}const T0=12499372,Gi=10198164;function T2(n){n.box(0,.013,0,.48,.249,.48,"slab",T0),n.box(0,.195,0,.413,.13,.413,"granite",10394767),n.box(0,.66,0,.328,.86,.329,"granite",13092026),n.box(0,1.053,0,.383,.112,.388,"slab",Gi),n.box(0,1.148,0,.454,.1,.46,"granite",T0),n.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),n.ball(0,1.293,0,.138,.113,.138,"granite",T0,9)}function F2(n,e,t){const s=ce(703),o=e[0].clone().lerp(e[e.length-1],.5),i=e[0].distanceTo(o),a=Ve(e[0].z-o.z,o.x-e[0].x),r=n.frame(o.x,0,o.z,a),c=u=>{const f=r.point(R(u,-i,i),0,0);return at(f.x,f.z).y},l=(u,f,p)=>y((6.53+.63*f)*T(u),6.472+(3.88+.689*f)*z(u),p),h=23;for(let u=0;u<h;u++){const f=E*u/h+.0013,p=E*(u+1)/h-.0013,g=X(12435122,.68+s()*.37),m=t-.047+s()*.03;r.panel(l(f,0,-m),l(f,0,m),l(p,0,m),l(p,0,-m),"granite",X(g,.42));for(const b of[-1,1]){const v=m*b,x=l(f,1,v),k=l(p,1,v);r.panel(l(f,0,v),x,k,l(p,0,v),"granite",g);const w=c(x.x),M=c(k.x),S=b*(t-.19);r.panel(y(x.x,x.y-.07,S),y(k.x,k.y-.07,S),y(k.x,M-.22,S),y(x.x,w-.22,S),"brick",X(12236460,.7+s()*.2)),r.panel(x,k,y(k.x,k.y,S),y(x.x,x.y,S),"moss",10724476),s()<.58&&r.ball(x.x,x.y,v,.35,.11+.12*s(),.14,"moss",9020002,7,$(.02,.11,(f-E/2)*.52))}}for(const u of[-1,1]){r.box(u*(i+7.02)/2,7.41,0,i-7.02,3.99,2*t-.27,"wall",10264214),r.box(u*(i+.82),7.69,0,1.77,3.31,t*2-.23,"brick",Gi);for(const f of[-1,1])r.box(u*7.56,7.14,f*(t-.175),1.48,1.55,.43,"slab",9013630),r.box(u*7.5,7.89,f*(t-.184),1.56,.21,.61,"slab",T0)}const d=34;for(let u=0;u<d;u++){const f=((u+.5)/d-.5)*2*i,p=c(f),g=2*i/d,m=.39+s()*.24,b=t*2-.069;r.box(f,p-.249,0,g+.004,.21,b-.14,"brick",Gi);for(const v of[-1,1]){const x=b*(v<0?m:1-m)-.012;r.box(f,p-.112,v*(b-x)*.5,g-.008,.242,x,"slab",X(13289398,.82+s()*.26)),r.box(f,p+.04,v*(t-.155),g-.014,.378,.35,"granite",X(13157302,.8+s()*.28))}}for(const u of[-1,1]){const f=u*(t-.159);for(let p=0;p<=8;p++){const g=(p/4-1)*i,m=c(g);if(T2(r.frame(g,m,f)),p>0){const b=g-i/4,v=c(b),x=(b+g)*.5,k=r.frame(x,(v+m)/2,f,$(0,0,Ve(m-v,g-b))),w=te(g-b,m-v);k.box(0,.819,0,w,.192,.182,"granite",T0),k.box(0,.906,0,w,.069,.207,"slab",14209989),k.box(0,.287,0,w,.148,.183,"granite",T0);for(let M=-1;M<=1;M++)k.box(M*.49,.53,0,.117,.43,.123,"granite",Gi)}}}}function ts(n,e){const t=n[G(0,e-1)],s=n[Z(n.length-1,e+1)],o=Ve(t.z-s.z,s.x-t.x),i=n[e];return{p:i,rot:o,d:y(z(o),0,T(o)),at:(a,r=0)=>y(i.x+a*z(o),i.y+r,i.z+a*T(o))}}function P0(n,e,t,s,o=.13,i=4){for(let a=0;a<i;a++)n.ring(e,t+a*.032,s,o,o,.021,"fiber",X(12952689,.75+.22*T(a*3)),9,4)}function A2(n,e,t,s,o){const i=s==="rope",a=s==="board",r=!i&&!a,c=ce(i?655:352),l=e.length-1,h=e.slice(1).reduce((g,m,b)=>g+m.distanceTo(e[b]),0),d=Math.round(h/(r?.329:i?.298:.314)),u=(g,m)=>{const b=R(g/d)*l,v=Z(l-1,Math.floor(b));return ts(e,v).at(m).lerp(ts(e,v+1).at(m),b-v)};for(let g=0;g<d;g++){const m=i?.112:.145,b=t+c()*.119,v=t+c()*.112,x=i?.058:.009,k=[u(g+x,-b),u(g+1-x,-b),u(g+1-x,v),u(g+x,v)],w=c()*.015;k.forEach(q=>q.y+=w);const M=k.map(q=>q.clone().add(y(0,-m,0))),S=X(i?14337181:14927512,.66+.48*c());n.panel(k[3],k[0],k[1],k[2],"wood",S),n.panel(M[0],M[3],M[2],M[1],"timber",S);for(let q=0;q<4;q++){const F=(q+1)%4;n.panel(M[q],M[F],k[F],k[q],"wood",X(S,.75))}if(!i)for(const q of[-1,1]){const F=u(g+.48,q*(t-.34));n.cyl(F.x,F.y+w+.005,F.z,.024,.012,"metal",ot,6)}}const f=i?2:r?4:5,p=Array.from(new Set([...Array.from({length:Math.floor(l/f)+1},(g,m)=>m*f),l]));for(const g of[-1,1]){const m=(t-.131)*g;if(i){for(const b of[m,m*.44])n.tube(e.map((v,x)=>ts(e,x).at(b,-.179)),.092,"fiber",9532242,8);for(const b of[1.09,.52])for(let v=0;v<(b>1?3:1);v++)n.tube(e.map((x,k)=>{const w=b+1.17*(W(k/l-.5)*2)**5;return ts(e,k).at(m*1.07+.032*T(v*B/3+k*1.6),w+.032*z(v*B/3+k*1.6))}),b>1?.036:.021,"fiber",v===1?9990473:13281658,6)}else for(const b of[m,m*.49])n.tube(e.map((v,x)=>ts(e,x).at(b,-.27)),.157,"timber",12952958,8);for(let b=0;b<p.length;b++){const v=p[b],x=ts(e,v),k=n.frame(x.p.x,x.p.y,x.p.z,x.rot);if(i){const w=1.09+1.17*(W(v/l-.5)*2)**5;k.rod(y(0,-.242,m),y(0,w+.043,m*1.07),.028,.026,"fiber",12096874,7),P0(k,0,w-.04,m*1.07,.069,3),P0(k,0,-.224,m,.104,3),b%7===0&&v>3&&v<l-4&&k.frame(0,w-.116,m*1.07).patch("linen",10893344,3,8,(S,q,F)=>F.set((S-.5)*.15+.21*q,-q*.42,q*.14+.024*z(q*7)),.15,.41)}else{if(g===1&&(k.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),a&&(k.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),k.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),k.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),r&&v>0&&v<l&&(k.cyl(0,-2.21,m,.167,4.25,"wood",13020290,9),k.cyl(0,-2.255,m,.182,.53,"timber",6051912,9),k.rod(y(0,-.34,m),y(0,-2.29,-m),.077,.084,"timber",15843971,7)),k.box(0,.323,m,.177,1.798,.177,"wood",X(15980473,.86+.14*c())),k.box(0,1.211,m,.214,.085,.203,"timber",14268296),P0(k,0,.872,m,.124,5),P0(k,0,.056,m,.117,3),b){const w=ts(e,p[b-1]);for(const M of[.489,.989])n.rod(w.at(m,M),x.at(m,M),M<.5?.057:.084,M<.5?.058:.081,"wood",14859667,8)}a&&g===1&&b%5===2&&(k.cyl(0,1.73,m,.072,1.89,"wood",13151873,9),k.rod(y(0,2.56,m+.33),y(0,2.56,m-.63),.049,.054,"wood"),A0(k,0,2.026,m-.397,.74,!0))}}}if(i)for(const g of[0,l]){const m=ts(e,g),b=n.frame(m.p.x,m.p.y,m.p.z,m.rot);Rc(b.frame(0,-.088,0,E/2),t*2+.07,3.86,!0);for(const v of[-1,1]){const x=v*(t+.036);P0(b,0,1.932,x,.179,9);const k=m.at(x);o.disk(k.x,k.z,.25,k.y-.35,4);const w=g?1:-1;b.cyl(w*1.9,.52,x*1.72,.157,1.48,"wood",14730904,8),P0(b,w*1.9,1,x*1.72,.164),b.rod(y(0,2.14,x),y(w*1.9,1.06,x*1.72),.049,.055,"fiber",12098415)}}}function L2(n){const e=ce(990);for(const t of Io){if(!["north","bamboo","brook","pond","flowers","west","saddle"].includes(t.name))continue;const s=o0(t,t.name==="north"?.54:.486);for(let o=1;o<s.length-1;o++){const i=s[o],{x:a,z:r}=i;if(te(a,r)<17.6||at(a,r,.55))continue;const c=(s[o+1].y-s[o-1].y)*.5;if(W(c)<.065&&Te(a*.25,r*.25)<.18||t.name==="flowers"&&r>-8||t.name==="brook"&&a<80||t.name==="pond"&&r>-38||t.name==="bamboo"&&r>74)continue;const l=xe(a,r),h=n.get(a,r).frame(a,l,r,ts(s,o).rot),d=t.width*(.83+e()*.085),u=(i.distanceTo(s[o-1])+i.distanceTo(s[o+1]))*.5,f=e()>.58?1:e()*.97-.49;for(const[p,g]of[[-1,f],[f,1]]){if(p===g)continue;const m=X(13618878,.72+.35*e()),b=d*(g-p);h.box(0,-.115,d*(g+p)*.5,u+.056,.297+e()*.06,b-.013,"slab",m,$(e()*.01,0,c*.052))}if(o%3===0&&t.name==="north")for(const p of[-1,1])h.box(0,.027,p*(d+.12),u*2.68,.31,.292,"granite",X(11316898,.69+e()*.34),$(.04,0,Ve(c,u)))}}}function C2(n,e,t){const s=new Ze;for(const{name:a,path:r,w:c}of xc){a==="stone"?F2(s,r,c):A2(s,r,c,a,t);for(const l of[-1,1]){const h=l*(c-.138);for(let d=0;d<r.length-1;d++)t.wall(ts(r,d).at(h),ts(r,d+1).at(h),.202,1.14)}s.finish(n,e,"山径 · "+a)}const o=s.frame(ci.x,xe(ci.x,ci.z)-.118,ci.z,.281);Rc(o,6.19,4.86);for(const a of[-1,1]){const r=o.point(a*3.095,0,0);t.disk(r.x,r.z,.429,r.y-.48,5.45);const c=o.frame(a*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",T0)}s.finish(n,e,"山门");const i=new Z1(42);L2(i),i.finish(n,e,"青石阶")}function mo(n,e,t,s,o,i,a,r,c,l,h=.013){const d=ce(l);n.shape(r);for(let u=0;u<i;u++){const f=B*(u+a)/i+.004/e,p=B*(u+a+1)/i-.004/e,g=X(c,.67+d()*.562),m=(d()-.5)*(r==="wellstone"?.041:.014),b=e+m*(r==="wellstone"?1.83:1),v=s+o+m,x=(q,F,L)=>y(z(q)*F,L+z(q*42.7+a)*.004,T(q)*F),k=q=>[[f+q/e,t+q],[f+q/e,b-q],[p-q/e,b-q],[p-q/e,t+q]],w=[k(.003),k(.003),k(h)],M=[s,v-h,v];for(let q=0;q<4;q++){const F=(q+1)%4;for(let L=0;L<2;L++){const C=(A,D)=>x(w[D][A][0],w[D][A][1],M[D]);n.panel(C(q,L),C(F,L),C(F,L+1),C(q,L+1),r,g,void 0,void 0,L===0?.82:.96)}}const S=w[2].map(([q,F])=>x(q,F,v));n.panel(S[0],S[1],S[2],S[3],r,g)}}function P2(n){const e=n.frame(0,12,0),t=[12039848,11249305,12106156,11250085];for(let o=0;o<6;o++)mo(e,1.5-(o-2)*.035,1.081,-.83+o*.28,.284,14+o%3,.61*(o%2),"wellstone",t[o%4],180+o,.026);mo(e,1.55,1.035,.839,.208,17,.25,"wellstone",13158330,91,.029),mo(e,1.596,1.48,-.018,.148,17,.25,"wellstone",11316377,32,.021),e.cyl(0,.075,0,1.338,1.7,"brick",6379853,28,1.31,!1),e.cyl(0,-2.15,0,1.163,2.66,"brick",4607043,32,1.111,!1),e.cyl(0,-2.78,0,1.14,.03,"metal",869969,32);for(const o of[-1,1]){const i=1.32*o;e.box(i,1.698,0,.154,2.07,.171,"wood",10056792),e.box(i,1.68,0,.177,2.022,.152,"wood",11834992),e.box(i,1.073,0,.215,.194,.211,"metal",ot),e.box(i,2.61,0,.202,.059,.21,"metal",ot);for(let a=0;a<6;a++)e.ring(i,2.185+a*.03,0,.137,.127,.016,"fiber",12822131,10,4);e.rod(y(i,2.068,0),y(i,.978,-.611),.062,.079,"wood",12690812,7),e.rod(y(i,2.068,0),y(i,.978,.611),.062,.079,"wood",13413758,7),e.rod(y(i*.95,2.46,0),y(i*1.1,2.46,0),.129,.127,"metal",ot,11)}e.rod(y(-1.65,2.46,0),y(1.74,2.46,0),.089,.089,"timber",14797219,14),e.rod(y(-.53,2.46,0),y(.53,2.46,0),.16,.16,"wood",10978921,16),e.box(1.69,2.666,0,.105,.63,.103,"timber",15255688,$(-.28,0,0)),e.rod(y(1.69,2.94,-.056),y(2.005,2.94,-.056),.052,.061,"wood");for(let o=0;o<=15;o++)e.frame(-.451+.059*o,2.46,0,$(0,0,E*.5)).ring(0,0,0,.166,.166,.035,"fiber",X(14464122,.83+.145*z(o*4)),18,6);Mc(e,y(.084,2.466,.168),y(.084,1.418,.168),.019,12),e.frame(.084,1.374,.168,$(E*.5,.17,0)).ring(0,0,0,.03,.061,.013,"fiber",11704418,16);const s=ce(63);for(let o=0;o<53;o++){const i=B*s(),a=T(i)*1.491,r=z(i)*1.491;(s()<.51||r<.1)&&e.ball(a,.09+s()*.11,r,.05+s()*.094,.02+s()*.1,.081,"moss",11385969,7)}for(let o=0;o<7;o++)mo(e,2.14+o*.58,1.56+o*.58,-.036,.088-o*.0047,22+5*o,o%2*.5,"flagstone",o===5?12039852:13288885,o*47,.012);mo(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let o=0;o<144;o++){const i=B*s(),a=1.51+s()**1.71*.33,r=T(i)*a,c=z(i)*a,l=.023+s()**2*.105;e.ball(r,.039+s()*.046,c,l,l*(.28+s()*.34),l*.78,"moss",X(12632965,.52+s()*.7),5)}}function Vr(n,e,t,s,o,i,a,r){const c=n.frame(e,i,t,a),l=ce(R2(e,t));r.box(e,t,i-.18,s,o,.93,a,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let d=0;d<4;d++){const u=c.frame(0,0,0,d*E/2),f=d%2===0?s:o,p=d%2===0?o:s;u.box(0,.13,p/2,f+.12,.23,.131,"wood",14003840);for(const m of[.41,.66])u.rod(y(-f*.53,m,p*.5),y(f*.53,m+.022,p*.5),.027,.031,"wood");const g=Math.ceil(f/.6);for(let m=0;m<=g;m++){const b=(m/g-.5)*f;u.cyl(b,.42,p*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const v of[.42,.67])u.cyl(b,v,p*.5,.059,.06,"fiber",14463355,6)}}for(let d=0;d<Math.floor(s/.56);d++){const u=-s/2+.44+d*.55;c.box(u,.131,0,.35,.1,o-.23,"bark",8611922);for(let f=0;f<Math.floor(o/.62);f++){const p=-o/2+.43+f*.58,g=.15+l()*.23;for(let m=0;m<6;m++){const b=B*m/6;c.ball(u+.08*T(b),g+.032,p+.08*z(b),.077,.19,.055,"plain",X(d%2===0?9875011:6920259,.47+.64*l()),5,$(.4+.55*l(),E*.5-b,.01))}}}const h=c.frame(0,0,-o*.28);for(const d of[-.48,-.19,.19,.48])h.cyl(d*s,1,0,.04,2.36,"wood");for(const d of[1,1.45,2.03]){h.rod(y(-s*.54,d,0),y(s*.54,d,0),.034,.035,"wood");for(let u=0;u<s/.25;u++){const f=l()*s-s*.5,p=d+l()*.12;h.ball(f,p,.012,.116,.168,.062,"plain",X(6656572,.65+l()*.5),6,$(l()-.5,l(),l()*1.5-1)),l()<.24&&h.ball(f+.032,p-.141,.02,.066,.138,.066,"plain",13989676,7)}}}function R2(n,e){return Math.floor(n*1241+e*291)}function D2(n,e,t,s,o){const i=n.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const a of[-1,1])for(const r of[-1,1])i.box(a*1.24,.49,r*.419,.12,.96,.12,"timber"),r<0&&i.cyl(a*1.31,1.15,r*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber"),i.patch("linen",9986100,12,6,(a,r,c)=>c.set((a-.5)*3.13,2.32-r*.33+.04*T(a*17)-.099*z(r*E),-.71+r*1.51),3.1,1.66),Di(i,-.9,.98,.11,.36,.16,10364434),Di(i,.01,.98,.08,.36,.14,15840574),Di(i,.913,.98,.1,.36,.24,7310134),ro(i,-.73,0,.1),q0(i,.47,0,.091,1.24,!0),L0(i,1.76,0,.14,.36,.86)}function E2(n,e,t){const s=new Ze;P2(s),t.disk(0,0,1.56,11.68,1.41,!1);for(const f of[-1,1])t.disk(f*1.32,0,.122,12,2.6,!1);Vr(s,-9.5,2.36,4.11,2.82,12,-.34,t),Vr(s,12.67,5.55,3.45,2.48,12,.31,t),D2(s,-7.66,-6.41,.17,t),Fa(s,-11.17,-3.25,12,2.91,1.93,1.27),Fa(s,20.26,-.12,11.92,2.88,1.95,-.32),Fa(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);_i(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),ro(s,14.04,12,-4.71,.87,.55,.72),q0(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);L0(i,0,0,0,.47,.83),L0(i,.22,0,.77,.35,.64),Di(i,0,.846,0,.39,.159,15649925);const a=s.frame(-4.23,12,9.19,-.29);a.box(0,.537,0,1.09,.15,1.49,"board");for(const f of[-1,1]){const p=a.frame(f*.666,.5,0,$(0,0,E*.5));p.cyl(0,0,0,.112,.281,"wood",14925966),p.ring(0,0,0,.484,.484,.049,"wood",13150337),p.ring(0,0,0,.524,.524,.021,"metal",ot);for(let g=0;g<6;g++){const m=g*E/6,b=z(m)*.47,v=T(m)*.47;p.rod(y(-b,0,-v),y(b,0,v),.017,.016,"wood")}a.rod(y(.379*f,.5,-.667),y(.44*f,.22,2.23),.046,.04,"wood"),a.box(f*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),a.box(0,.757,-.692,1.08,.39,.072,"wood"),a.box(0,.737,.692,1.08,.32,.072,"wood"),q0(a,-.21,.61,-.284,.9,!0),q0(a,.23,.61,-.231,.798,!0);const r=s.frame(7.21,12,4.64,1.11);for(const f of[-1,1])r.box(.92*f,.27,0,.22,.56,.56,"slab");r.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[f,p,g]of c){const m=xe(f,p);if(t.blocked(f,p,m+.2,.33,2.8)||te(f,p)>12&&Ee(f,p)>.27)continue;const b=s.frame(f,m,p,g);b.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),b.box(0,1.42,0,.146,2.81,.156,"timber",14269843),b.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),b.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),b.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let v=0;v<4;v++)b.ring(0,2.47+v*.031,0,.102,.099,.016,"fiber",13478512,7,4);A0(b,.565,2.096,0,.806,te(f,p)>27),t.disk(f,p,.168,m-.12,2.96)}const l=ce(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function u(f,p){const g=X(d[Math.floor(l()*d.length)],.67+l()*.59),m=f.shape("plain"),b=f.push(m,0,.004,0,.5,.5,g,.75);for(let v=0;v<=20;v++){const x=v===20?0:v,k=x<19?(x-9)*.243:E,w=p*(x===19?.17:x%4===1?1-W(x-9)*.04:x%2===0?.64-W(x-9)*.032:.256),M=z(k)*w,S=T(k)*w,q=f.push(m,M,.003+W(M)*.13+S*.051,S,M/p,S/p,g,v%2===0?.72:1.16);v&&m.idx.push(b,q-1,q)}}for(let f=0;f<101;f++){const p=B*l(),g=1.074+.429*l();z(p)<-.53&&l()>.32||u(h.frame(T(p)*g,13.064+l()*.008,z(p)*g,l()*B),.038+.054*l())}s.finish(n,e,"古井 · 村心广场")}const Ur=[16449515,15988713,15268588,14938054,15924692],Cn=(n,e)=>n<-35&&e>-14&&n>-123&&e<79,Pn=(n,e)=>n>28&&e<23&&n<132&&e>-70,Dc=(n,e)=>n>23&&n<88&&e>19&&e<86;class Ec extends Ds{directions=[];kinds=[];branch(e,t,s,o,i,a,r,c=0,l=.72){const h=y().crossVectors(t,Math.abs(t.y)>.92?y(0,0,1):y(0,1,0)).normalize();h.applyAxisAngle(t,s);const d=h.clone().cross(t).normalize();d.y<0&&d.negate();const u=this.start,f=c?2:1;for(let p=0;p<=f;p++)for(let g=0;g<=f;g++){const m=g/f,b=p/f,v=m-.5,x=e.clone().addScaledVector(h,v*o).addScaledVector(t,b*i);x.y-=b*b*.23*i+v*v*.25*o;const k=P(l,1.16,b);this.vertex(x.x,x.y,x.z,m,b,r,k);const w=d.clone().addScaledVector(h,v*.69).addScaledVector(t,.18+b*.32);if(w.y+=.76,w.normalize(),this.directions.push(w.x,w.y,w.z),this.kinds.push(a,b*(.13+.045*i)),g&&p){const M=u+p*(f+1)+g;this.quad(M-f-2,M-f-1,M,M-1)}}}geometry(){const e=super.geometry();return e.setAttribute("normal",ft(this.directions,3)),e.setAttribute("kind",ft(this.kinds,2)),e}}function H2(n,e,t=0){const s=ce(e),o=(S,q)=>P(S,q,s()),i=new Ze,a=new Ec,r=new Ze,c=n==="pine",l=n==="cherry",h=l||n==="maple",d=c?2:l?5:h?4:s()>.5?0:1,u=c?"pine":"bark",f=c?15202014:h?16777215:Ur[Me(s()*Ur.length)],p=X(f,c?.89:l?1.13:h?.91:.86),g=h?13022887:15391683,m=(S,q,F)=>i.tube(S,q,u,g,F),b=o(.45,1.75)*(h?1.32:1),v=o(-.85,.85),x=[y(0,-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+b*.4,2.9,.02),y(b*.15,4.36,v*.4),y(b*.93,5.34,v*.75),y(b,6.4,v),y(b*.74,7.3,v*1.3)],k=[.7,.59,.39,.34,.305,.249,.168,.094,.022].map(S=>S*(h?1.45:c?.77:1));if(m(x,k,t?13:7),r.tube([x[0],x[2],x[4],x[6],x[8]],k.filter((S,q)=>!(q%2)),u,g,5),t)for(let S=0;S<9;S++){const q=S*B/9,F=T(q),L=z(q);m([y(F*.18,1.3,L*.18),y(F*.35,.57,L*.35),y(F*.89,.18,L*.89),y(F*1.74,-.03,L*1.74),y(F*2.2,-.15,L*2.2)],[.18,.25,.23,.12,.009],8)}const w=t?12:c?7:6;function M(S,q,F,L){const C=L?12:c?5:6;for(let A=0;A<C;A++){const D=q+A*2.4+o(-.32,.32),H=c?o(.06,.74):o(.02,1.14),V=y(T(D),H,z(D)).normalize(),Q=S.clone().addScaledVector(V,-F*o(.04,.38));Q.y+=o(-.16,.21)*F,a.branch(Q,V,o(-1.38,1.38),F*o(1.02,1.56),F*o(.89,1.42),d,X(p,o(.69,1.13)),L?1:0)}}for(let S=0;S<w;S++){const q=S/(w-1),F=2.77+q*4.37+o(-.18,.18),L=x.findIndex(_=>_.y>F),C=x[L-1].clone().lerp(x[L],R((F-x[L-1].y)/(x[L].y-x[L-1].y))),A=S*2.41+o(-.45,.45),D=T(A),H=z(A),V=o(.5,1.3)*(c?.67:1.44),Q=o(2.6,3.99)*(1-q*.55)*(h?1.38:1),K=C.clone().add(y(D*Q*.37,.23*V+o(-.21,.13),H*Q*.37)),N=C.clone().add(y(D*Q*.74-H*.27,V*.42,H*Q*.74+D*.27)),O=C.clone().add(y(D*Q,V,H*Q)),Y=k[L-1]*(t?.47:.54);r.tube([C,N,O],[Y,Y*.51,.018],u,g,3),m([C,K,N,O],[Y,Y*.67,Y*.42,.013],t?8:4);const se=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);M(O,A,se,!!t);for(const _ of[-1,1]){const oe=_===-1?K:N,le=A+_*o(.72,1.3),ne=oe.clone().add(y(T(le)*Q*.43,o(.35,1.02),z(le)*Q*.43));if((t||_===-1)&&(m([oe,oe.clone().lerp(ne,.57).add(y(.02,-.12,0)),ne],[Y*.59,Y*.31,.011],t?6:4),M(ne,le,se*.82,!!t)),t){const J=N.clone().lerp(O,.69).add(y(T(le)*1.17,.42,z(le)*1.17));m([N,N.clone().lerp(J,.51),J],[.048,.028,.005],4),M(J,le,se*.61,!1)}}}return M(x[8],0,1.87,!!t),{low:r.shape(u).geometry(),stem:i.shape(u).geometry(),leaf:a.geometry(),bark:u}}function G2(n){const e=ce(n),t=new Ze,s=new Ec,o=new Ze;for(let i=0;i<8;i++){const a=B*i/8,r=i?T(a)*(.22+e()):0,c=i?z(a)*(.22+e()):0,l=9.9+e()*5.9,h=.061+e()*.064,d=t.frame(r,-.75,c,$(z(a)*e()*.19,0,-T(a)*e()*.16)),u=X(e()>.5?6653506:3427876,.59+e()*.5),f=[];for(let p=0;p<=10;p++){const g=h*(1-.54*p/10),m=p*l/10;f.push([m,g*1.19],[m+.024,g])}o.frame(r,-.75,c,d.q).loft([[0,h],[l,h*.46]],"plain",u,4),d.loft(f,"plain",u,6,(p,g,m)=>m%2?.68:1.79);for(let p=0;p<9;p++){const g=d.point(0,l*(.364+.59*p/9),0),m=p*2.4+a,b=y(T(m),.37+e()*.72,z(m)).normalize();s.branch(g,b,e()*2-1,1.62+e()*.6,1.72+e()*.98,3,X(13828057,.34+e()*.25))}}return{low:o.shape("plain").geometry(),stem:t.shape("plain").geometry(),leaf:s.geometry(),bark:"plain"}}function O2(n,e,t,s){const o=ce(6445),i=new Map,a=new Map;function r(m,b,v,x,k,w=0,M=!0){const S=m+(w?"*":String(Me(o()*3)));i.has(S)||i.set(S,m==="cane"?G2(158+i.size):H2(m,Me(o()*45353),w));const q=S;if(a.has(q)||a.set(q,[]),a.get(q).push({x:b,y:v,z:x,scale:k,angle:o()*B,tint:X(16777215,.78+o()*.41)}),M){const F=k*(m==="cane"?.6:m==="pine"?.35:m==="maple"||m==="cherry"?.68:.47);t.disk(b,x,F,v-.75,k*4.65,!0)}}r("maple",ao.x,12,ao.z,1.12,1),r("cherry",Xi.x,15.35,Xi.z,1.18,1);for(const[m,b,v]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-36.7,28.86,.79],[26,-81.4,.63]])r("cherry",m,xe(m,b),b,v,1);for(const[m,b,v]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-52.5,-20,.94],[31,-80,1.3],[35,15,1.23],[-101,-91,1.26],[73.5,-116,1.08],[-92,47,.98]])Ee(m,b)<.3&&r("pine",m,xe(m,b),b,v,1);for(const[m,b,v]of s.outcrops)o()<.27&&r("pine",m,b-.23,v,.41+o()*.51,0,!1);const c=(m,b,v)=>Ee(m,b)>.03||Ee(m+v,b)+Ee(m-v,b)+Ee(m,b-v)+Ee(m,b+v)>.16||!!at(m,b,1.85);for(let m=0;m<2700;m++){const b=o()*315-157,v=o()*290-178,x=xe(b,v),k=Dc(b,v),w=Pn(b,v);if(te(b,v)<32||W(b)<13&&v>-94||Cn(b,v)||x<nt(b,v)+.17||Cs(b,v)>1.65||k||c(b,v,1.3)||!w&&(o()>.67||yt(b*.06,v*.06)<-.21)||W(b)<10&&v>=37&&v<100||W(b+56)<15&&v>-62&&v<-23||b>75&&b<137&&v<-112&&v>-133||t.blocked(b,v,x,1.12)||te(b-35,v-10)<5.3||te(b+95,v+89)<6||te(b+48,v+25)<5.5)continue;const M=o()<.028?"maple":o()<(w?.83:.27)?"oak":"pine";r(M,b,x-.16,v,(w?.85:.46)+o()*.82,0)}for(let m=0;m<710;m++){const b=24+o()*63,v=17+o()*68;yt(b*.041,v*.041)<-.34||c(b,v,1.6)||xe(b,v)<nt(b,v)+.2||Cs(b,v)>1.3||(b-51)**2+(v-60)**2<19||t.blocked(b,v,xe(b,v),.55)||r("cane",b,xe(b,v),v,.68+.51*o())}for(const[m,b,v]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-39.7,28.3,.76],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const x=xe(m,b);Ee(m,b)>.13||at(m,b,.5)||t.blocked(m,b,x,.55)||x<nt(m,b)||r(b<-31||b>8&&m<-30?"cherry":"oak",m,x-.13,b,v,1)}for(const[m,b,v,x]of s.tips)r("pine",m,b-.21,v,x/7,0,!1);for(const[m,b,v,x]of s.ledges)r(o()<.74?"pine":"oak",m,b,v,x/7.6,0,!1);const l=n.leaves(),h=Array.from(a,([m,b])=>{const{stem:v,leaf:x,low:k,bark:w}=i.get(m);function M(C,A=!1){const D=new C0(C,A?l:$1(n,w),b.length);return D.instanceMatrix.setUsage(ys),D.setColorAt(0,new Yt),D.instanceColor.setUsage(ys),D.frustumCulled=!1,D.name=m,_1(D,A?2:1),e.add(D),D}const S=M(v),q=M(k),F=M(x,!0);return{trees:b.map(({x:C,y:A,z:D,scale:H,angle:V,tint:Q})=>({x:C,y:A+H*(m.startsWith("cane")?7:4.3),z:D,scale:H,tint:Q,transform:new os().compose(y(C,A,D),$(0,V,0),y(H,H,H))})),near:S,far:q,crown:F}}),d=y(0,1e6),u=y(),f=y();let p=-1;const g=(m,b)=>{m.count=b,m.visible=b>0,b&&(m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,b*16),m.instanceMatrix.needsUpdate=!0,m.instanceColor.clearUpdateRanges(),m.instanceColor.addUpdateRange(0,b*3),m.instanceColor.needsUpdate=!0)};return(m,b=!1)=>{n.cam.getWorldDirection(f);const v=n.quality;if(!b&&v===p&&d.distanceToSquared(m)<.81&&f.dot(u)>.995)return;p=b?-1:v,d.copy(m),u.copy(f);const x=[21,31,48,79][v],k=T(.29+Math.atan(Math.tan(n.cam.fov*E/360)*te(1,n.cam.aspect)/n.cam.zoom));for(const{trees:w,near:M,far:S,crown:q}of h){let F=0,L=0,C=0;for(const A of w){const D=A.x-m.x,H=A.y-m.y,V=A.z-m.z,Q=D*D+H*H+V*V;if(!b&&Q>2601&&D*f.x+H*f.y+V*f.z<Math.sqrt(Q)*k-17-A.scale*9)continue;const K=b||Q<(x*(.46+.61*A.scale))**2,N=K?M:S,O=K?F++:L++;N.setMatrixAt(O,A.transform),N.setColorAt(O,A.tint),q.setMatrixAt(C,A.transform),q.setColorAt(C++,A.tint)}g(M,F),g(S,L),g(q,C)}}}const B2=()=>{const n=new Ds;for(let s=0;s<2;s++){const o=s*E*.5,i=T(o),a=z(o),r=n.start;for(const[c,l]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])n.vertex(i*c+a*.11*l,l,a*c-i*.11*l,c+.5,l,16777215,.4+.66*l);n.quad(r,r+1,r+2,r+3)}const e=n.geometry(),t=e.getAttribute("normal");for(let s=0;s<t.count;s++)t.setXYZ(s,t.getX(s)*.32,1,t.getZ(s)*.32);return e};function V2(n,e){const t=ce(403),s=new Map;function o(l,h,d,u,f,p,g){const m=Me(l/22)+":"+Me(d/22);s.has(m)||s.set(m,[]),s.get(m).push([l,h,d,u,f,p,t()*B,g])}for(let l=0;l<135e3;l++){const h=-146+t()*292,d=-160+t()*258,u=xe(h,d);if(te(h,d)<11.5||Ee(h,d)>.46||as(Js,h,d)>.6||nt(h,d)>u+.035||Cs(h,d)>1.25)continue;const f=yt(h*.24,d*.24);if(f<-.23&&t()<.69)continue;const p=.21+t()*.29+f*.16,m=(u<nt(h,d)+2||Pn(h,d))&&t()<.41,b=m?6:t()<.09?8+Me(t()*4):7;o(h,u-.048,d,b,p*(1.27+t()*.67),p*(m?1.21:1),m?.46:.49+t()*.39)}for(let l=0;l<46200;l++){const h=-126+t()*91,d=-15+t()*96,u=xe(h,d);if(((h+80)/47)**2+((d-36)/47)**2>1+.51*Te(h*.1,d*.1)||Ee(h,d)>.47||u<nt(h,d)+.3||Cs(h,d)>1.05)continue;const p=z(h*.136+d*.33+yt(h*.06,d*.066)*2.9)+Te(h*.36,d*.3)*.38+t()*.23;let g=p<-.63?9:p<-.12?8:p<.19?10:p<.6?11:8;const m=yt(h*.19,d*.19);t()<.24+.37*m||m<-.28?g=7:t()<.18&&(g=8+Me(t()*4));const b=.19+t()*.38+.12*m;o(h,u-.042,d,g,b*1.32,b*(g===9?1.31:1),.64+.49*t())}for(let l=0;l<8100;l++){const h=-31+t()*62,d=-28+t()*58,u=xe(h,d);if(te(h,d)<11.4||Ee(h,d)>.35||as(Js,h,d)>.7||u<nt(h,d)+.22)continue;const f=.24+.45*t(),p=t()>.43?7:t()>.48?6:8+Me(t()*3);o(h,u-.03,d,p,f*(p===6?1.43:1.23),f,.75+t()*.41)}function i(l,h,d,u,f,p,g=!1){const m=Math.max(4,Math.round(u));for(let b=0;b<m;b++){const v=t()*B,x=d*Math.sqrt(t()),k=l+T(v)*x,w=h+z(v)*x,M=xe(k,w),S=Cs(k,w);if(S>1.32||M<nt(k,w)+.052||at(k,w,.39)||!g&&(Ee(k,w)>.19||as(Js,k,w)>.81))continue;const q=t(),F=q<.24?7:q<.43?6:q<.51&&f>=8?10:f,C=p*(.68+t()*.75)*(1-.6*(x/d)**2)*(F===6?.89:F===9?1.07:1);o(k,M-.04-S*.056,w,F,C*(F===6?1.73:1.32),C,(F<8?.43:.73)+t()*.38)}}for(const[l,h,d,u,f]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])i(l,h,d,22+12*d*d,u,f,te(l,h)<17);for(const l of Zs.slice(2))for(const h of[-1,1]){const d=(l.w*.5+.18)*h,u=l.d*.5+1.56,f=l.x+T(l.rot)*d+z(l.rot)*u,p=l.z-z(l.rot)*d+T(l.rot)*u;Ee(f,p)<.25&&te(f,p)>11.5&&i(f,p,.95,19,h<0?8:6,.693,!0)}for(const l of Io){const h=o0(l,1.42);for(let d=0;d<h.length-1;d++){const u=h[d],f=h[d+1],p=Math.atan2(f.x-u.x,u.z-f.z);if(te(u.x,u.z)<15.3||Cn(u.x,u.z))continue;const g=Dc(u.x,u.z)||Pn(u.x,u.z),m=l.name==="north"||l.name==="pond"||l.name==="cliff";if(t()>(g?.79:m?.72:.43))continue;const b=(l.width+1.03+t()**2*4.14)*(t()<.5?-1:1),v=u.x+T(p)*b,x=u.z+z(p)*b,k=.63+t()*1.76,w=g||t()<.33?6:t()<.67?8:t()<.66?9:10;i(v,x,k,12+10*k,w,(g?.68:.49)+t()*.45)}}for(let l=0;l<159;l++){const h=B*t(),d=1.55+t()**2*.37,u=T(h)*d,f=z(h)*d,p=.07+t()**1.6*.23;o(u,12.04,f,l%9?7:10,p*1.32,p,.66+t()*.22)}const a=n.leaves(),r=[],c=new Yt;for(const[l,h]of s){const d=B2(),u=new Float32Array(h.length*2),f=new C0(d,a,h.length),p=new os,g=new rt,m=y(0,1,0),b=y(),v=y();let x=80;for(let k=0;k<h.length;k++){const[w,M,S,q,F,L,C,A]=h[k];u[k*2]=q,u[k*2+1]=L*.29,p.compose(v.set(w,M,S),g.setFromAxisAngle(m,C),b.set(F,L,F)),f.setMatrixAt(k,p),c.setScalar(A),q===7&&(c.r*=.8,c.g*=.91,c.b*=.57),f.setColorAt(k,c),Cn(w,S)&&(x=168)}d.setAttribute("kind",new Rs(u,2)),f.computeBoundingSphere(),r.push({center:f.boundingSphere.center,m:f,far:x}),f.name="Wildflowers · "+l,e.add(f)}return l=>{const h=n.quality,d=h<1?.52:h<2?.77:1;for(const{center:u,m:f,far:p}of r){const g=u.distanceTo(l);f.visible=g<p*d,f.visible&&(f.count=Math.ceil(f.instanceMatrix.count*P(1,.16,j(30,p*d,g))*(h===0?.68:1)))}}}const Ot=12,U2=`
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
}`,W2=wt+Gs+`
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
}`;function N2(){const n=ce(2421),e=[],t=[],s=[];for(let o=0;o<11;o++){const i=o*2.399+n()*.61,a=.018+n()*.186,r=.063+n()*.083,c=T(i),l=z(i),h=.008+n()*.013,d=.53+.52*n(),u=.58+.56*n(),f=e.length/3;for(const[p,g]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const m=a+r*p*p;e.push(c*m+l*h*g,p*d,l*m-c*h*g),t.push(p,u*(g<0?.81:1.06))}s.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}return{pos:ft(e,3),data:ft(t,2),index:new Xn(s,1)}}function Q2(n,e){const t=N2(),s={value:25},o=new qe({uniforms:{...n.uniforms,uReach:s},vertexShader:U2,fragmentShader:W2,side:st}),i=new js;e.add(i);function a(u,f){const p=ce(4577+u*8192+f),g=[],m=[],b=u*Ot,v=f*Ot;let x=1/0,k=-1/0;for(let S=0;S<1680;S++){const q=b+p()*Ot,F=v+p()*Ot;if(te(q,F)<11.29||as(Js,q,F)>.43||Ee(q,F)>.34)continue;const L=xe(q,F);if(L<nt(q,F)-.04||at(q,F,.18))continue;const C=xe(q+.5,F)-xe(q-.5,F),A=xe(q,F+.5)-xe(q,F-.5),D=te(C,A);if(D>1.01||D>.65&&p()>.52)continue;const H=.5+.26*Te(q*.416,F*.416)+.31*Te(q*.19,F*.19);if(p()>.33+H||H<.15)continue;const V=(.119+.32*H)*(.41+p()*.65)*(1-j(.13,.4,Ee(q,F))),Q=R(.37+Te(q*.14,F*.14)*.34+.25*Te(q*.58,F*.58)+p()*.14);g.push(q,L-.024,F,V),m.push(p()*B,C,A,Q),x=Math.min(x,L),k=Math.max(k,L)}if(!g.length)return null;const w=new Qo;w.setAttribute("position",t.pos.clone()),w.setIndex(t.index.clone()),w.setAttribute("blade",t.data.clone()),w.setAttribute("tuft",new Rs(new Float32Array(g),4)),w.setAttribute("detail",new Rs(new Float32Array(m),4)),w.instanceCount=g.length/4,w.boundingSphere=new ha(y(b+Ot*.5,(x+k)*.5,v+Ot*.5),te(Ot*.74,(k-x)*.5)+.72);const M=new Pt(w,o);return M.name="Meadow · "+u+","+f,i.add(M),M}const r=new Map;let c=500,l=500,h=-1,d=-1;return u=>{const f=n.quality;if(i.visible=f>0,!f||te(c-u.x,l-u.z)<2.2&&h===f&&n.density===d)return;c=u.x,l=u.z,h=f,d=n.density;const p=s.value=[0,13,23,30][f],g=Me(u.x/Ot),m=Me(u.z/Ot),b=Math.ceil(p/Ot)+1,v=new Set;for(let x=g-b;x<=g+b;x++)for(let k=m-b;k<=m+b;k++){if(te(u.x-(x+.5)*Ot,u.z-(k+.5)*Ot)>p+Ot*.76)continue;const M=x*1024+k;v.add(M),r.has(M)||r.set(M,a(x,k));const S=r.get(M);if(!S)continue;const q=S.geometry;q.instanceCount=Math.ceil(q.getAttribute("tuft").count*Math.min(1,(f===1?.47:f===2?.82:1)*d)),S.visible=!0}for(const[x,k]of r)v.has(x)||(k&&(k.visible=!1),r.size>72&&(k&&(i.remove(k),k.geometry.dispose()),r.delete(x)))}}class Y2{constructor(e){this.r=e,Kh(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new ph(e,t);this.floor=$h(e,t);const i=rh(e,t),a=e2(e,t,s,o);c2(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),C2(e,t,s),E2(e,t,s),q2(e,t,s),this.forest=O2(e,t,s,a);const r=V2(e,t),c=Q2(e,t);Ih(o,s),Xh(o),o.finish(),e.shelter.attach(t),this.cranes=Uh(e,t),this.grass=l=>{this.floor(l),this.forest(l),i(),r(l),c(l),o.update()},this.cave=h2(e,this.under,this.river),e.uniforms.uLampGrid.value=t2(),this.switch("surface")}r;surface=new js;under=new js;land=new kc;cave;zone="surface";stream=new js;river=new js;clouds=new js;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const ns=["L","R"],Kt=n=>n==="L"?-1:1,K2={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26};class I2{constructor(e){this.role=e,this.hero=e==="hero",this.woman=["guide","vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||e==="stranger",this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,$(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0);for(const t of ns){const s=Kt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),(this.hero||e==="smith")&&this.joint("cap"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*(this.hero||e==="smith"?.188:this.woman?.182:.203),.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero?(this.joint("robe"+t,"hip",s*.081,.058,0),this.joint("robeEnd"+t,"hip",s*.081,.058,0)):(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new Ds;surfaces=[];indices=[];weights=[];hero;woman;masked;old;loose;joint(e,t,s,o,i,a=0){const r=t?this.joints.get(t):null,c=y(s,o,i),l=oo(a),h=r?c.clone().applyQuaternion(r.world).add(r.pos):c.clone(),d=r?r.world.clone().multiply(l):l.clone(),u={id:e,parent:t,at:c,rot:l,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,u)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),a=new Ze(0);t(a);const r=y();for(const{s:c,key:l}of a.buckets.values()){const h=this.geo.start,d=K2[l];if(d===void 0)throw Error("未知角色材质 "+l);for(let u=0;u<c.p.length;u+=3){r.fromArray(c.p,u);const f=s?.(r);let p=i,g=0;f&&(p=this.ids.get(f[0]),g=R(f[1])),this.indices.push(i,p,0,0),this.weights.push(1-g,g,0,0),r.applyQuaternion(o.world).add(o.pos),this.geo.p.push(r.x,r.y,r.z),this.geo.c.push(c.c[u],c.c[u+1],c.c[u+2]),this.surfaces.push(d)}for(const u of c.uv)this.geo.uv.push(u);for(const u of c.idx)this.geo.idx.push(h+u)}}finish(){const e=this.geo.geometry();if(this.morphs.size){const t=new Float32Array(this.geo.start*4);for(const[s,o]of this.morphs)t.set(o,s*4);e.setAttribute("gesture",ft(t,4))}return e.setAttribute("surface",ft(this.surfaces,1)),e.setAttribute("skinIndex",new Xn(this.indices,4)),e.setAttribute("skinWeight",ft(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const Hc=`attribute float surface; varying float vSurface; varying vec3 vBind;
`+Po.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;"),X2=`attribute vec4 gesture;uniform float uBlink,uSpeak,uSeal;uniform vec2 uGrasp;uniform vec3 uMuscle,uWisps;
`+Hc.replace("vec3 transformed=position;",`float response=gesture.w<.5?uBlink:gesture.w<1.5?uGrasp.x:gesture.w<2.5?uGrasp.y:gesture.w<3.5?uMuscle.x:gesture.w<4.5?uMuscle.y:uMuscle.z;
 vec3 transformed=position+gesture.xyz*response;
 if(uSeal>.0&&gesture.w==2.){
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
    transformed.y-=.0063*chin;
    transformed.z+=.0028*chin;
 }
 if(surface>25.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),$2=wt+Gs+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire;
uniform vec4 uGear;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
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
   col+=kick*(c*1.48+velvet*.22+gloss*.25)*vec3(1.,.835,.604);
   col+=pow(sat(dot(gn,normalize(vec3(-.71,.23,-.53)))),3.)*(velvet*.21+c*.71)*vec3(.72,.89,.95);
   col+=velvet*(c*.51+.005);
   col*=mix(.61,1.,smoothstep(.04,.73,p.y));
   col=col*(2.12*col+.15)/(col*(2.38*col+.717)+.21);
   return pow(max(vec3(.0),col),vec3(.473));
 }
#endif
void main(){
 vec3 n=normalize(vNormal);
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
 if(vSurface>24.5&&vSurface<25.5){
   c*=.69;gloss=.033;
 }else if(vSurface>23.5){
   float wave=uv.x*94.+.88*sin(uv.y*12.+uv.x*3.);
   float strand=.78+.25*sin(wave)+.2*cos(wave*1.29);
   float aa=1.-smoothstep(.89,5.1,fwidth(uv.x)*94.);
   c*=mix(.83,strand,aa)*(.89+.19*sin(uv.y*4.+uv.x));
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
   float streak=pow(sat(1.-F*F),19.);
   c+=vec3(.018,.014,.013)*streak*mix(.71,strand,aa)*sat(dot(gn,L)+.35);
   gloss=.037;
   n=normalize(mix(gn,woven,.048));
 }else if(vSurface>20.5){
   c*=.67+.74*tex;
   if(vSurface<21.5)c*=mix(vec3(1.),vec3(.67,1.83,1.91),uGear.w);
   else if(vSurface<22.5)c*=mix(vec3(1.),vec3(.45,.69,1.73),uKnot.x);
   else c=mix(mix(c,vec3(.44,.233,.045),uKnot.y),vec3(.047,.21,.186),uKnot.z);
   gloss=.07;n=normalize(mix(gn,woven,.55));
 }else if(vSurface>12.5){
   float i=floor(vSurface+.1)-13.;
   vec2 baseTile=vec2(mod(i,2.),1.-mod(floor(i*.5),2.));
   vec2 p=(baseTile+clamp(vec2(i==7.&&uv.x>1.?fract(uv.x):uv.x,uv.y),.008,.992))*.5;
   vec3 textile=i<3.5?texture2D(tWeave,p).rgb:texture2D(tAttire,p).rgb;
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
   if(i==6.)c*=mix(vec3(1.54,1.61,1.68),vec3(.54,.47,.43),uGear.z);
   if(i==7.)c*=mix(vec3(1.),vec3(.43,.52,.61),uGear.y);
   if(i==6.&&uGear.z>.5||i==7.&&uGear.y>.5)gloss=.42;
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
   expr.y+=strain*(.009*(1.-smoothstep(.055,.166,dx))*(1.-smoothstep(.0,.026,abs(loc.y-.679)))
                      +.008*smoothstep(.024,.071,dx)*(1.-smoothstep(.0,.044,abs(loc.y-.345))));
   vec2 tile=vec2(mod(uIndex,2.),1.-floor(uIndex/2.));
   vec2 shift=vec2(0.,uIndex==1.?.021:uIndex==0.?.0:-.019);
   float aspect=uIndex==1.?1.046:uIndex==2.?1.034:uIndex==3.?.952:1.;
   expr.x=(expr.x-.512)*aspect+.512;
   vec3 sampleColor=texture2D(tFace,(clamp(expr+shift,.009,.99)+tile)*.5).rgb;
   float isEye=(1.-smoothstep(.052,.080,abs(rel.x)))*(1.-smoothstep(.021,.041,abs(rel.y)));
   float crease=rel.y+.008-3.4*rel.x*rel.x;
   float upper=smoothstep(-.004,.005,crease);
   vec3 lid=texture2D(tFace,(vec2(expr.x,mix(.593,.660,upper)+.02*rel.y)+shift+tile)*.5).rgb;
   lid*=mix(.92,.26,1.-smoothstep(.0003,.005,abs(crease)));
   sampleColor=mix(sampleColor,lid,isEye*uBlink);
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
   c=mix(c,sampleColor*vec3(.806,.783,.758),mask);
   if(uIndex==1.)c*=vec3(.88,.864,.819);
   n=normalize(mix(gn,woven,.066));gloss=.102;
   if(vSurface>10.5){
      // Cornea, limbal ring, iris fibres and a catchlight move as one.
      vec2 q=(vec2((loc.x-.512)-sign(loc.x-.512)*.129,loc.y-.621)-uFocus)/.02582;
      float pupil=length(q);
      float a=atan(q.y,q.x);
      float fibres=.78+.15*sin(a*53.+pupil*5.)+.12*cos(a*24.-pupil*8.);
      vec3 iris=mix(vec3(.008,.003,.002),vec3(.070,.029,.013)*fibres,smoothstep(.32,.52,pupil));
      iris*=1.-.77*smoothstep(.66,.96,pupil);
      vec3 white=vec3(.321,.254,.217)*(.16+.58*(1.-smoothstep(.024,.078,abs(rel.x))));
      vec3 eye=mix(iris,white,smoothstep(.94,1.06,pupil));
      eye*=.88-.69*smoothstep(-.006,.014,rel.y);
      eye+=vec3(1.36,1.19,1.)*(1.-smoothstep(.036,.202,length(q-vec2(-.27,.29))));
      eye+=vec3(.21,.19,.17)*(1.-smoothstep(.0,.145,length(q-vec2(.35,.27))));
      c=mix(c,eye,isEye*(1.-smoothstep(.39,.96,uBlink))*.68);
      gloss=.018+.029*(1.-uBlink);
   }
 }else{
   c*=.78+.16*noise2(uv*85.);n=normalize(mix(gn,woven,.09));gloss=.121;
 }
 #ifdef STAGE
   vec3 display=lightFigure(vPos,c,n,gn,gloss);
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
 float rim=pow(1.-abs(dot(view,gn)),3.);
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
 if(vSurface>6.5&&vSurface<7.5)rgb+=vec3(.15,.76,1.0)*uSteel*1.65;
 if(vSurface>8.5&&vSurface<9.5)rgb+=vec3(1.,.19,.028)*2.8;
 float bruise=uStrike*uStrike;
 rgb+=bruise*(rgb*.49+vec3(.98,.34,.086)*(.035+.47*rim));
 if(uFade<1.&&hash(gl_FragCoord.xy)>uFade)discard;
 gl_FragColor=vec4(haze(rgb,vPos),1.);
 #endif
}
`;function _2(n,e,t,s,o){const i=new qe({uniforms:{...n.uniforms,tCloth:{value:n.maps.cloth},tGrain:{value:n.maps["cloth.nor"]},tHide:{value:n.maps.wood},tHideN:{value:n.maps["wood.nor"]},tFace:{value:n.maps.faces||n.maps.lime},tWeave:{value:n.maps.homespun},tAttire:{value:n.maps.clothkit},uGear:{value:new j0},uKnot:{value:y()},uGrasp:{value:new Lt},uFocus:{value:new Lt},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?X2:Hc,fragmentShader:$2,vertexColors:!0,side:st,name:"人物 · "+o}),a=new jl(t.g,i);a.name=o;const r={};for(const{id:c,parent:l,at:h,rot:d}of t.bones){const u=new ql;u.name=c,u.position.copy(h),u.quaternion.copy(d),u.rotation.order="YXZ",r[c]=u,l?r[l].add(u):a.add(u)}return a.bind(new Tl(Object.values(r))),a.boundingSphere=new ha(y(0,.91,0),2.64),a.layers.enable(1),e.add(a),{model:a,bones:r,mat:i}}const fi=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,57,-9],[66,65,10],[59,26,26],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,74,-8],[71,76,17],[71,48,36],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,95,9],[79,91,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(n=>new i0(n.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function Ut(n,e,t=0){const s=B*(n-Math.floor(n)-.5),o=s<0?-1:1,i=W(s)/E,a=R(e)*(fi.length-1),r=Math.min(fi.length-2,Math.floor(a)),c=a-r,l=g=>{const m=fi[R(g,0,fi.length-1)].getPoint(i);return m.x*=o,m},h=l(r),d=l(r+1),u=h.clone().lerp(d,c*c*(3-2*c));u.addScaledVector(d.clone().sub(l(r-1)),.5*c*(1-c)*(1-c)),u.addScaledVector(h.sub(l(r+2)),.5*c*c*(1-c));const f=u.clone().sub(y(0,.074,.025)).normalize(),p=t+(.0024*z(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return u.addScaledVector(f,p),u.y+=.0011*z(s*29+e*4)+.0018*z(s*9-e*1.7)+.0023*T(34*s)*j(.23,0,e),u.x+=.0034*z(e*E*2.7),u}function Z2(n){const e=ce(6354),t=2367265;n.piece("head",s=>{const o=()=>X(t,.59+1.07*e());s.patch("combed",t,96,28,(c,l,h)=>h.copy(Ut(c,l)),38,1,(c,l)=>.54+.51*z(E*l)+.087*z(c*73));for(let c=0;c<153;c++){const l=c/153,h=.007+e()*.012,d=.0014+.0056*e(),u=.037*(e()-.51),f=e()*B;s.patch("combed",o(),3,16,(p,g,m)=>{const b=l+(p-.5)*h+g*u+z(E*g)*.007*T(l*24+f),v=d*(.16+z(E*p)*.94)*(.27+.87*z(E*g));m.copy(Ut(b,g,v))},1,1,(p,g)=>.6+.61*z(p*E)-.13*g)}const i=(c,l,h,d=!1,u=1)=>{const f=new i0(c),p=e()*6.28,g=(e()-.5)*1.26,m=e()*.0013+3e-4;s.patch(d?"fringe":"combed",o().multiplyScalar(u),l>.0026?2:1,12,(b,v,x)=>{x.copy(f.getPoint(v));const k=h+g*v+.16*z(p+v*4.2),w=l*(b-.5)*(.64+z(E*v)*.54)*(1-.972*v**3);x.x+=w*T(k)+m*z(p+9*v),x.z+=w*z(k)+m*T(p+11*v),x.y+=w*.28*z(p+3*v)},1,1,(b,v)=>.89+.24*v)};for(let c=0;c<135;c++){const l=e(),h=(e()-.5)*.068,d=.006+e()*.017,u=Array.from({length:7},(f,p)=>{const g=p/6;return Ut(l+g*h,.017+g*.93,d*z(E*g)*(.86+.3*T(g*7.1)))});i(u,21e-5+e()*68e-5,l*B,!1,1.08)}for(let c=0;c<129;c++){const l=c%2===0?1:-1,h=l*e()*.117,d=e()-.5,u=.5+h,f=l*.009+d*.017,p=Ut(u,.079,8e-4);p.y-=.004+e()*.009,p.z-=.0016;const g=p.clone().add(y(-l*.003,-.004,.006)),m=p.clone().lerp(Ut(u+f,.132,.006),.53);m.x+=.0014*z(h*88+d*.32),m.z-=.003;const b=[g,p,m,Ut(u+f,.213,.009+.005*e()),Ut(u+f*.66,.33,.004),Ut(u,.57,.001)];i(b.reverse(),19e-5+58e-5*e(),.55*l,!1,2.21)}for(const c of[-1,1]){for(let l=0;l<50;l++){const h=e(),d=e()-.5,u=e(),f=e(),p=c*.5,g=[y(c*(.051+d*.026),.157+u*.021,-.046+.044*h),y(c*(.068+u*.009),.138+d*.028,-.072+.052*h),y(c*(.071+h*.008+u*.004),.099+d*.033,-.069+.054*h),y(c*(.071+h*.006+u*.005),.074+d*.028,-.059+.046*h),y(c*(.069+h*.004+.007*d),.037-f*.016,-.052+.038*h),y(c*(.061+h*.012+.009*d),.032-f*.046,-.039+.031*h+.012*d)];i(g,(l<17?.0039:.00116)*(.49+.88*u),p*E,!0,.78)}for(let l=0;l<42;l++){const h=e(),d=e(),u=e()-.5,f=e(),p=c<0?.007:0,g=[y(c*(.012+.029*h),.15+u*.011,-.084+.01*h),y(c*(.036+.019*h),.148+u*.018,-.109+.005*h),y(c*(.062+.013*h),.122+.028*u,-.095+.016*h),y(c*(.063+.018*h),.095+.014*u,-.078+.017*h),y(c*(.058+h*.022+.012*u),.073-.041*d-p,-.077+.016*h+u*.008)];l<12&&(g[1].x*=.76,g[2].x*=.78,g[3].x*=.81,g[4].x*=.82,g[2].z-=.015,g[3].z-=.017,g[4].z-=.021,g[4].y+=.034),i(g,(l<18?64e-5:.00128)*(.3+f),.56*c,!0,1.24)}for(let l=0;l<22;l++){const h=e(),d=e(),u=e()-.5,f=e(),p=l<9,g=p?.019+.024*h:.044+.031*h,m=p?.068+.049*d:.011+.072*d,b=p?-.089+.009*f:-.049+.031*f,v=[y(c*g,.164+d*.019,b+.054),y(c*(g+.017),.164+.014*u,b+.006*u),y(c*(.071+h*.014),.127+f*.027,b-.016*d),y(c*(.075+h*.021),.102+.029*u,b+.012),y(c*(.081+h*.016),.073+.03*u,b+.011),y(c*(.068+h*.021),m,b-.019*u+.008)];p&&(v[1].x*=.75,v[2].x*=.78,v[3].x*=.78,v[4].x*=.82,v[5].x*=.796,v[1].z-=.014,v[2].z-=.015,v[3].z-=.009,v[4].z-=.014,v[3].y+=.016,v[4].y=.091+m*.124),i(v,(l%4?84e-5:.00173)*(.54+d),.6*c,!0,1.17)}for(let l=0;l<60;l++){const h=e(),d=e(),u=(e()-.5)*.022,f=.5+c*(.3+.2*h),p=Ut(f,.05,.003),g=p.clone();g.y-=.017+.025*d,g.x-=c*.012*e(),g.z+=u;const m=g.clone().add(y(u,-.013*e(),.008*e())),b=[Ut(f,.58,.003),Ut(f+.013*c,.35,.011*e()),Ut(f,.18,.009),p,g,m];i(b,69e-5+e()*.0026,h*c*2,!0,.94)}}const a=s.frame(0,.181,.059,$(.52,.04,-.094));a.ball(0,-.008,0,.043,.033,.048,"hair",t,18);for(let c=0;c<4;c++){const l=a.frame(0,-.008+c*.0057,0,$((c-1.5)*.048,c*.02,-.076+c%2*.147));l.cyl(0,0,0,.049-c*.001,.011,"knotband",X(4539984,.83+e()*.48),33),l.ring(0,.006,0,.049-c*.001,.049-c*.001,.0015,"knotband",X(5328720,.75+e()*.56),34,4)}const r=(c,l,h)=>{const d=P(-E*.5,E*.5,l),u=.042+z(d)*(.036+h)+.0025*z(7*c+5*d)*T(d),f=z(c)*(.047+h)*T(d)-.004*T(d*2),p=T(c)*(.051+h)*T(d)+.011;return y(f,u,p)};a.patch("combed",t,41,14,(c,l,h)=>h.copy(r(B*c+.5*l,l,0)),15,1);for(let c=0;c<64;c++){const l=B*c/64,h=.003+.007*e(),d=.108+.14*e();a.patch("combed",o(),3,11,(u,f,p)=>{p.copy(r(l+d*(u-.5)+.7*f+.19*z(l)*z(3*f),f,h*(.12+.88*z(E*u))))},1,1)}for(let c=0;c<83;c++){const l=B*e(),h=e(),d=c%3===0,u=.76*e(),f=Array.from({length:10},(p,g)=>{const m=g/9;return r(l+u*m,.026+(d?.58:.95)*m,.004+h*(d?.031:.016)*z(E*m*(d?.58:1)))});a.tube(f,f.map((p,g)=>(13e-5+28e-5*h)*(1-.91*(g/9)**4)),"hair",X(t,1.6+e()*.83),3)}}),n.piece("knot",s=>{for(const o of[-1,1]){const i=o>0?.178:.133,a=(r,c,l)=>{l.set((r-.5)*.029+o*(.011+.014*c)+.008*z(3.7*c+o),-.006-c*i+.004*z(5*r)+.004*o,.027+.036*z(c*2.1)+.006*z(r*E*2+c)+.0014*z(c*16+r))};s.patch("knotband",o>0?5855586:4737881,8,19,a,.042,.18,(r,c)=>.83+.22*z(E*r)-.19*c);for(const r of[.012,.982])s.tube(Array.from({length:21},(c,l)=>{const h=y();return a(r,l/20,h),h}),98e-5,"knotband",4802901,4);for(let r=0;r<14;r++){const c=y();a(e(),1,c),s.rod(c,c.clone().add(y(.002,-.008*e(),.001)),53e-5,13e-5,"knotband",6381155,3)}}s.ball(0,-.007,.034,.023,.018,.016,"knotband",4670283,14)},s=>["knotEnd",j(.035,.152,-s.y)])}const J2=[12947052,11499348,13079401,14394239];function Gc(n){return n==="guide"||n==="vendor"?3:n==="elder"?2:n==="smith"||n==="villager"||n==="bandit"?1:0}function e3(n,e){const t=ce(3933),s=n.role==="smith",o=()=>X(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const a=t()-.5,r=a*.084,c=W(a)*2,l=t(),h=-.114+.022*c**1.84,d=-.027-.011*l+c*c*.008,u=(.52+t()*.98)*(s?.0013:.00176),f=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(r,d,h+.011),y(r*.99,d-.006,h),y(r*.94,d-f*.64,h-.003+l*.006),y(r*.82,d-f,h+.009)],[28e-5,u,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let a=0;a<(s?87:44);a++){const r=t(),c=.01+t()*.012,l=.003+.029*r,h=.009-.005*r+t()*.004,d=-.116+.015*r*r;e.tube([y(i*l,h,d+.009),y(i*(l+.002),h-.005,d),y(i*(l+.005),h-c*.68,d-.001),y(i*(l+.006),h-c*(.51+.66*r),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function t3(n){const e=n.frame(0,0,-.009);e.loft([[-.092,.078,.062],[-.061,.094,.076,0,-.019],[-.028,.101,.091,0,-.022],[.011,.097,.114,0,-.019],[.038,.094,.114,0,-.012]],"linen",2368044,32,(t,s,o)=>(t.y-=o*.004*W(z(s)),t.z*=1+.036*z(7*s+2*o),.61+.22*T(2*o+s))),e.tube([y(-.078,.018,-.07),y(-.042,.024,-.118),y(0,.036,-.134),y(.042,.024,-.118),y(.078,.018,-.07)],.0035,"binding",8399654,5)}function s3(n,e){const t=ce(432+n.role.charCodeAt(0)*37),s=n.role==="smith",o=n.role==="elder",i=n.role==="guide",a=s||i,r=o?6510929:s?3354155:n.masked?1644829:2169886,c=n.masked?7610907:i?9091753:o?5002839:s?5521457:5849916,l=()=>X(r,.41+1.33*t()),h=(p,g,m=0)=>{const b=Ut(p,g,m);return b.y-=j(.2,.95,g)*(o?.041:s?.015:i?.021:0),b.z+=j(.2,.95,g)*(o?.023:s?.012:i?.015:.004),b};e.patch("combed",r,a?61:36,a?19:13,(p,g,m)=>m.copy(h(p,g)),37,1,(p,g)=>.51+.54*z(E*g));const d=a?76:41;for(let p=0;p<d;p++){const g=p/d,m=.014+.021*t(),b=.007*t(),v=.021*(t()-.5);e.patch("combed",l(),2,a?11:7,(x,k,w)=>{w.copy(h(g+v*k+(x-.5)*m,k,.0011+b*(.147+.86*z(E*x))*z(E*k)))},1,1,(x,k)=>.61+.35*z(E*x)+.2*k)}for(let p=0;p<(a?107:50);p++){const g=t(),m=.05*(t()-.5),b=.004+.013*t(),v=Array.from({length:8},(w,M)=>h(g+M*m/7,M*.134+.029,b*z(M*.42))),x=32e-5+58e-5*t(),k=n.old&&t()<(s?.46:.64);e.tube(v,v.map((w,M)=>x*z(.04+M*.437)),"hair",k?X(11446172,.54+t()*.34):l(),3)}for(const p of[-1,1])for(let g=0;g<(a?34:21);g++){const m=t(),b=t()-.5,v=.037-t()*(n.woman?.084:.035),x=-.069+m*.051,k=n.old&&t()<.32;e.tube([y(p*(.048+b*.012),.167,x+.036),y(p*(.066+b*.018),.131,x-.003),y(p*(.071+.012*m),.098+b*.029,x),y(p*(.07+.01*m),.055+b*.019,x+.007),y(p*(.063+.01*m),v,x+.012+b*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",k?X(9406076,.3+.62*t()):l(),3)}const u=e.frame(0,o?.139:i?.157:s?.166:.181,o?.103:i?.085:s?.072:.061,$(o?.88:.52,.041,-.068));u.ball(0,-.012,0,.048,.048,.042,"hair",r,15);const f=i?.061:s?.046:.05;u.ball(0,.044,0,f,.044,f,"hair",r,16);for(let p=0;p<31;p++){const g=u.frame(0,.045,0,p*B/31),m=f*(.93+.13*t());g.tube([y(.006,.046,0),y(.004,.037,.63*m),y(0,.013,m),y(-.004,-.011,m),y(-.006,-.033,m*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",l(),4)}for(let p=0;p<4;p++)u.ring(0,-.013+p*.006,0,.048,.048,.006,"binding",X(c,.6+.25*t()),19,4);if(n.woman||s){const p=i?14792818:8873802;u.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",p,7),n.woman&&u.ball(.093,.027,0,.014,.011,.011,"metal",i?10142888:13408621,9)}n.masked&&t3(e),(s||n.role==="villager")&&e3(n,e),(n.woman||n.masked)&&n.piece("knot",p=>{for(const g of[-1,1])p.patch("linen",c,5,14,(m,b,v)=>{v.set((m-.5)*.034+g*(.011+b*.024)+.012*z(b*5+g),-b*(g>0?.225:.173)-.014*m*m,.008+b*.077+.019*z(E*b)+.014*m+.013*z(m*4))},.04,.22,(m,b)=>.87+.29*z(2.1*m));if(p.ball(0,.001,.011,.023,.021,.017,"linen",X(c,.83),8),i)for(let g=0;g<19;g++){const m=g/19*B,b=z(m)*.035,v=T(m)*.021,x=.415+.173*t();p.tube([y(b*.6,0,v),y(b*.97,-.106,.062+v),y(b,-.21,.07+v),y(b*1.12,-.37,.115+v),y(b*.82,-x,.111+v)],[.005,.013,.012,.008,5e-4],"hair",l(),4)}},p=>["knotEnd",j(.064,.18,-p.y)])}function o3(n){if(Xs(n,0),Xs(n,1),Xs(n,6),n.hero){Z2(n);return}n.piece("head",e=>s3(n,e))}const Oc=16053489,Rn=5723218,k0=(n,e)=>Math.exp(-(n*n)/(e*e)),pi=.188,i3=.332,Dn=.179,So=(n,e,t,s,o)=>n*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,Bc=n=>.151+.038*j(0,1,n),En=n=>Dn+.178*(.5-.5*T(n*E)),Vc=n=>.097*z(E*n)*(.92+.14*n);function Uc(n){n.piece("body",e=>{for(const t of[-1,1]){const s=t>0?"shirtBack":"shirt",o=(r,c,l)=>{const h=(r-.5)*2*t,d=W(h),u=h*1.571,f=R((c-.5)*2),p=R(c*2),g=.0028*z(24*h-5*c+T(c*4.5))+.0021*z(13*h+c*9),m=.006*T(c*76+5*h+z(8*h+c*5))+.003*T(c*119-5*h),b=(g+m*k0(c-.218,.147)+.0016*Te(r*42,c*33))*j(1,.77,d)*j(1,.87,c);if(c<=.5){const V=.151+.011*k0(p-.48,.27)+.007*k0(p-.78,.138);l.set((V+b)*z(u),P(-.014,Dn,p),t*(.118+.009*z(E*p)+b)*T(u));return}const v=Bc(f),x=P(.151*z(u),h*v,j(0,.8,f)),k=j(.67,1,d),w=.189*d,M=t>0?.398:.278,S=R(w/.087),q=.404-.053*j(.054,.213,w),F=P(M,q,t>0?j(.035,.088,w):S),L=t>0?.068*(1-j(.019,.091,w)):.139*(1-S**1.99),C=P(P(Dn,F,f),En(f),k),A=So(.118*T(u),.143-.043*d,.121-.016*d,L,f),D=P(A,Vc(f),d**3.15),H=.0052*T(34*d+f*11)*k0(f-.729,.272)*j(.28,.68,d)*j(1,.86,d);l.set(x+b*h,C,t*(D+b+H))};e.patch(s,n.hero?Oc:15851464,60,42,o,1,1,(r,c)=>{const l=k0(c-.47,.14)*(1-j(.01,.21,Math.min(r,1-r)));return(.73+.31*j(.111,.35,c))*(1-.38*l)*(.96+.057*z(r*22+3*c))});const i=(r,c)=>(o(.5+.5*r,1,c),c.y+=9e-4,c),a=Array.from({length:23},(r,c)=>i(.391+c*.605/22,y()));e.tube(a,.00214,"binding",4473415,5);for(let r=0;r<16;r++){const c=i(.412+.034*r,y()),l=i(.43+.034*r,y());c.y+=.0021,l.y+=.0021,e.rod(c,l,48e-5,6e-4,"binding",7695973,4)}}},e=>{if(e.y<.107)return["hip",.73*j(.107,0,e.y)];const t=j(.081,.149,W(e.x))*j(.106,.177,e.y);return[e.x<0?"capL":"capR",t]})}function Wr(n,e){const t=e>0?0:.006,s=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(s.length=8);const o=d=>{const u=s.map((f,p)=>y(f[d]*e,f[d+1],f[d+2]-t*j(4,7,p)));return new i0(u,!1,"catmullrom",.47)},i=o(0),a=o(3),r=(d,u,f,p=0)=>{const g=i.getPoint(u),m=a.getPoint(u),b=i.getTangent(u),v=y().crossVectors(m.clone().sub(g),b).normalize().multiplyScalar(e);f.copy(g).lerp(m,d);const x=.0029*z(d*E)+7e-4*T(u*44+d)+p;return f.addScaledVector(v,x),f},c=s.length*6,l=(d,u,f=0)=>r(d,u/c,y(),f);n.patch("binding",9863531,6,c,(d,u,f)=>{r(d*.355-.015,u*6.6/(s.length-1),f)},.041,.33,(d,u)=>.51+.25*z(d*E)),n.patch("binding",7693135,6,c,(d,u,f)=>{r(-.228*d,u*5.75/(s.length-1),f),f.y-=.024*d},.046,.35,()=>.57),n.patch("shirtBack",12960186,11,c,(d,u,f)=>{r(.03+d*(1.01+.3*j(0,.4,u)),u,f,-.007),f.y-=.004},.31,.746,()=>.72),n.patch("sleeve",16777215,10,c,(d,u,f)=>{const p=.23-.21*j(5.2,6.16,u*(s.length-1));r(P(p,1,d),u,f,.0014)},.263,.711,(d,u)=>1.02+.09*z(4.3*d)+.052*z(19*u));for(const[d,u]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const f=Array.from({length:c+1},(p,g)=>l(d>.5?d:d-.19*j(5.2,6.16,g/6),g,.0024));n.tube(f,u,"binding",d<.24?8089697:Rn,4)}const h=Math.ceil(i.getLength()/.0076);for(let d=0;d<h;d++){const u=l(.874,c*(d+.07)/h,.0028),f=l(.873,c*(d+.69)/h,.0028);n.rod(u,f,49e-5,46e-5,"binding",8813421,3)}}function Wc(n){Wr(n,1),Wr(n,-1)}function Nc(n,e){const t=Kt(e),s=ce(t>0?782:971),o=pi*t;n.piece("upper"+e,i=>{const a=(c,l,h)=>{const d=B*c+E*t*.5,u=z(d)*t,f=T(d),p=f<0?-1:1,g=.5+Math.asin(R(u,-1,1))/E,m=j(-.77,.87,u),b=j(.977,.406,l),v=.008*z(3*d+l*2.1)+.005*z(5*d-2*l)+.0041*T(2*d-7*l),k=(.0059*z(5*d-1.9*l+.56*T(11*l))+.0032*z(9*d-l*3.3)+.0018*T(d*14+l*4)+.0028*T(21*l+4*d)*k0(l-.29,.21)+.0022*T(36*l-3*d)*k0(l-.54,.29))*b,w=So(pi+.084*u,pi+.073*u,.164+.071*u+.024*m,Bc(g),l),M=n.hero?So(.011+.021*m+.006*f,.093+.037*m,.136+.214*m,En(g),l):So(.111+.018*m+.006*f,.163+.018*m,.17+.197*m,En(g),l),S=So(.092*f,.085*f,.101*f,p*Vc(g),l);h.set(t*(w+k*u)-o,M-i3+v*b,S+k*f)};i.patch("sleeve",n.hero?Oc:15326143,84,33,a,1,1,(c,l)=>{const h=B*c+E*t*.5;return(1-.28*j(.09,-1,z(h)*t)*j(.086,.655,l))*(.93+.071*z(l*7+c*9))});const r=(c,l)=>{const h=y();return a(c,l,h),h};for(const c of[.007,.051,.067,.95,.987])i.tube(Array.from({length:85},(l,h)=>r(h/84,c)),c<.01?.00222:.00106,"binding",c<.01?4670794:Rn,4);i.patch("sleeve",7367009,48,6,(c,l,h)=>{a(c,0,h),h.x*=1-.46*l,h.z*=1-.35*l,h.y+=.028*l},.93,.15,()=>.65,!0);for(let c=0;c<46;c++){const l=s(),h=r(l,0);i.rod(h,h.clone().add(y(.003,-.008*s(),.001)),69e-5,9e-5,"binding",X(Rn,.72+s()),3)}},i=>{const a=i.x*t+pi,r=j(.276,.191,a)*(n.hero?j(-.177,-.153,i.y):j(-.17,-.144,i.y));return r>0?["cap"+e,r]:["fore"+e,.206*j(-.271,-.339,i.y)]})}const Ys=12552782,a3=9927008,n3=12425335,ta=6176043;function r3(n,e){const t=new i0([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(o,i,a)=>{a.copy(t.getPoint(i));const r=t.getTangent(i),c=(o-.5)*.031,l=Math.atan2(r.x,Math.hypot(r.y,r.z));return a.x=e*(a.x+c*T(l)),a.y+=c*z(l),a.z+=e*.0024+.0014*z(E*o),a};n.patch("hide",n3,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])n.tube(Array.from({length:34},(i,a)=>s(o,a/33,y())),.00198,"binding",ta,5);for(const o of[0,1])n.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",Ys,7);n.frame(.099*e,.31,-.13,$(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",Ys,14,4)}function c3(n){const e=ce(8168);n.piece("hip",t=>{const s=t.frame(0,.147,0);for(const r of[-1,1])r3(s,r);const o=(r,c,l)=>{const h=2*r-1,d=.101+.097*j(0,.333,c)+.027*c,u=.091-.041*j(.127,.53,c),f=(.01*z(13*h+c*4.6)+.006*T(24*h-c*4))*(.26+.64*c),p=j(.316,.964,c);return l.set(h*d,.268-.717*c+.008*T(4*r+.6)*c+.028*j(.93,1,c)*h*h,-.188+.013*c-.092*p+h*h*u*j(0,.276,c)+f+.004*z(45*c+4*r)),l};s.patch("hide",X(13674117,1.38),42,48,o,1,1,(r,c)=>.95-.43*c+.097*z(6*r+5*c)-.26*j(.828,.97,c));for(const r of[0,1,2,3]){const c=d=>r<2?o(r,d,y()):o(d,r-2,y());s.tube(Array.from({length:41},(d,u)=>c(u/40)),.0046,"binding",5716778,6);const l=r<2?74:40,h=d=>{const u=r<2?o(r===0?.027:.973,d,y()):o(d,r===2?.017:.98,y());return u.z-=.0015,u};for(let d=0;d<l;d++)s.rod(h((d+.04)/l),h((d+.749)/l),96e-5,71e-5,"binding",X(a3,.72+.51*e()),3)}for(const r of[-1,1])s.ball(r*.081,.251,-.19,.006,.006,.0026,"metal",Ys,8);for(const r of[-1,1])s.ball(r*.169,.085,-.128,.006,.006,.0038,"metal",Ys,8);s.patch("hide",13216394,52,7,(r,c,l)=>{const h=r*B;l.set(.208*z(h),-.041+.061*c-.015*T(2*h),.175*T(h)-.024)},2,.37,(r,c)=>.54+.26*z(c*E));for(const r of[-.055,.007])s.ring(0,r,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,$(.056,-.38,-.124));for(const r of[-1,1])i.box(.041*r,0,0,.006,.078,.008,"metal",Ys),i.box(0,.036*r,0,.081,.005,.008,"metal",Ys);i.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",Ys,5);for(let r=0;r<3;r++)s.ball(.017-r*.021,-.022,-.202+.002*r,.0026,.0026,.002,"metal",2434088,6);const a=s.frame(-.198,-.055,-.011,$(-.071,.366,.173));a.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",ta,17),a.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let r=0;r<2;r++){const c=r===0?.042:-.014;a.rod(y(0,-.039,c),y(-.026,.114-.049*r,c),.012,.015,"metal",r===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*j(.084,-.29,t.y)*j(0,.17,W(t.x))]:["body",j(.084,.279,t.y)]),n.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const a=(s-.5)*B,r=.008*T(a*9-3.17*o)+.004*T(19*a+5*o);i.set((.189+.041*o+r)*z(a),.151-o*.29+.012*T(5*a)*o,(.135+.044*o+r)*T(a)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",j(.087,-.18,t.y)])}function l3(n){Uc(n),n.piece("body",Wc),c3(n);for(const e of ns){const t=Kt(e);Nc(n,e),n.piece("upper"+e,s=>{const o=(i,a,r)=>{const c=i*B,l=.075+.006*z(E*a)+.0023*z(6*c+8*a);return r.set(l*z(c),-.224+a*.067+.008*T(c),l*1.044*T(c)),r};s.patch("sleeve",13944753,36,7,o,1,.35,(i,a)=>.83-.12*z(9*a));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(a,r)=>o(r/36,i,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,a,r)=>.894+.08*T(4*a)-.17*j(2,5,r))},s=>["fore"+e,.44*j(-.224,-.323,s.y)]);for(const s of[2,4])Xs(n,s+(e==="R"?0:1));n.piece("fore"+e,s=>{const o=(i,a,r)=>{const c=B*i,l=.039+.028*a+.0028*T(39*a-1.78*z(c))+.004*z(a*E);return r.set(l*z(c),-.279+.193*a+.012*T(2*c+a),l*1.052*T(c)),r};s.patch("hide",13412487,32,31,o,1,.99,(i,a)=>.67+.17*T(4*i+a)+.06*z(a*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(a,r)=>o(r/28,i,y())),i<.8?.0044:.0033,"leather",ta,6);for(let i=0;i<2;i++){const a=Array.from({length:31},(r,c)=>o(c/30,.16+i*.52+(i>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(a,.006,"binding",X(ta,.89+i*.36),6)}for(let i=0;i<4;i++){const a=.19+.19*i,r=o(.5-.25*t,a,y());s.ball(r.x*1.053,r.y,r.z,.0033,.0047,.0043,"metal",Ys,7)}})}}const h3=5987430,Qc=8878186,mi=5063225,Nr=8155744,Qr=15921129,Oi=(n,e)=>Math.exp(-(n*n)/(e*e));function d3(n,e){const t=R(e)*(n.length-1),s=Math.min(n.length-2,Math.floor(t)),o=t-s,i=n[Math.max(0,s-1)],a=n[s],r=n[s+1],c=n[Math.min(n.length-1,s+2)];return a+.5*o*(r-i+o*(2*i-5*a+4*r-c+o*(3*(a-r)+c-i)))}function u3(n,e,t,s,o,i=20){const a=new i0(e);n.tube(a.getPoints(i),t,s,o,5)}function Yr(n,e,t,s,o,i,a,r,c=1){const l=new i0(e),h=l.getLength(),d=(f,p,g,m=0)=>{const b=l.getPoint(p),v=l.getTangent(p),x=(f-.5)*t,k=Math.atan2(v.y,v.x);return g.set(b.x-z(k)*x,b.y+T(k)*x,b.z+(m+s*z(f*E)+.001*z(p*E*15+f*2))*c),g},u=Math.max(22,Math.ceil(h/.012));n.patch(o,i,8,u,d,.17,.97,(f,p)=>.73+.19*z(E*f)+.074*T(p*31),c>0);for(const f of[.03,.97]){n.tube(Array.from({length:u+1},(p,g)=>d(f,g/u,y())),.0019,"binding",a,5);{const p=Math.round(h/.009),g=f<.5?.122:.878;for(let m=0;m<p;m++)n.rod(d(g,(m+.03)/p,y(),.001),d(g,(m+.64)/p,y(),.001),74e-5,6e-4,"binding",X(a,1.66),3)}}}function f3(n){Uc(n),n.piece("body",e=>{Wc(e);const t=[y(.151,.343,.078),y(.154,.371,.011),y(.145,.354,-.048),y(.13,.339,-.094),y(.091,.311,-.129),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.106),y(-.151,.031,-.074),y(-.164,-.008,-.009)];Yr(e,t,.033,.003,"hide",X(16777215,1.26),6309428,!0,-1);const s=e.frame(.074,.292,-.15,$(.31,-.01,-.73));for(const i of[-1,1])s.box(i*.019,0,0,.004,.043,.005,"metal",Nr),s.box(0,i*.021,0,.039,.004,.005,"metal",Nr),s.ball(0,.037*i,0,.0029,.003,.003,"metal",9335636,7);s.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5);const o=[y(.151,.345,.077),y(.14,.316,.108),y(.117,.278,.142),y(.091,.224,.151),y(.064,.179,.151),y(.017,.101,.145),y(-.015,.055,.142),y(-.064,.008,.135)];Yr(e,o,.038,.002,"hide",14076602,5982011)},e=>e.y<.116?["hip",.71*j(.108,-.01,e.y)]:null)}function p3(n){n.piece("body",e=>{const t=ce(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let o=0;o<6;o++){const i=o*1.53,a=(c,l,h)=>{const d=B*c,u=-.038+.015*o+.012*z(d+i)+.007*z(d*3+i)+.036*(l-.5),f=.0042*z(E*l)+.0024*z(d*3+l*8+i)+.0011*T(d*23+6*l+i);h.set((.172+.0012*o+f)*z(d),u,(.141+.0011*o+f)*T(d))};e.patch("trouser",X(12763847,.85+.18*t()),49,6,a,.92,.34,(c,l)=>.57+.46*z(l*E));const r=Array.from({length:51},(c,l)=>{const h=y();return a(l/50,.05,h),h});e.tube(r,.0016,"binding",X(mi,.62+t()*.46),4)}const s=e.frame(.045,.001,-.139,$(-.1,-.035,.12));s.ball(.016,0,0,.037,.029,.019,"linen",mi,13);for(let o=0;o<4;o++)s.frame(0,0,-.008,$(.1,0,.58)).ring(.016,o*.007-.009,.0015*z(o*2),.032,.019,.005,"binding",X(mi,.58+.19*o),19,6)},e=>["hip",.82*j(.057,-.065,e.y)]),n.piece("strap",e=>{const t=ce(484);for(const s of[-1,1]){const o=(i,a,r)=>{const c=s>0?.192:.227;r.set((i-.5)*.049+s*a*.027+.005*z(6*a+5*i),-a*c+.007*z(7*i)*a**6,-.014-.006*a+.005*z(9*i+a)+.006*s)};e.patch("trouser",12366759,12,21,o,.27,.53,(i,a)=>.78+.22*z(7*i)-.26*a);for(let i=0;i<27;i++){const a=y();o(t(),1,a),e.rod(a,a.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",X(mi,.72+t()),4)}}})}function m3(n){const e=ce(7522);for(const t of[-1,1])n.piece("hip",s=>{const o=(a,r,c)=>{const l=(a-.5)*E*(.755+.292*(2*a-1)**4),h=W(z(l)),d=1-r,u=.0051*z(32*a+1.63*r)+.0028*T(67*a-2.3*r)+.0031*T(52*a*r*.49),f=d**8*(.0013*T(99*a)+9e-4*z(127*a)+.0017*T(27*a)),p=.151-d*(t<0?.412-.036*a:.425-.014*h)+f,g=.153+d*.068,m=.129+d*.046;c.set(t*z(l)*(g+u*d),p,t*(m*Math.sign(T(l))*W(T(l))**.76+u*.61)+d*.007)};s.patch(t<0?"hemFront":"hemBack",Qr,55,27,o,1,1,(a,r)=>.82+.14*z(a*20+r*3)+.133*(1-r));const i=(a,r)=>{const c=y();return o(a,r,c),c.z+=.0019*t,c};s.tube(Array.from({length:68},(a,r)=>i(r/67,.01)),.0021,"binding",5591114,4);for(let a=0;a<147;a++){const r=e(),c=i(r,0);s.rod(c,c.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",X(h3,.58+e()*.96),3)}for(const a of[.012,.988]){const r=Array.from({length:24},(c,l)=>i(a,l/23));s.tube(r,.002,"binding",4539201,4)}if(t===-1){s.patch("hemBack",X(Qr,.76),15,24,(r,c,l)=>{o(r*.304,c,l),l.y-=.069*(1-c),l.x-=.006,l.z+=.016},.56,.79);for(const r of[.238,.251]){const c=Array.from({length:36},(l,h)=>{const d=i(r,h/35);return d.z-=9e-4,d});s.tube(c,.0015,"binding",r<.25?4736586:5722711,4)}const a=(r,c,l=0)=>{const h=i(.67+.189*r+.008*c,.092+.214*c+.008*r);return h.z-=l+.0017,h.x-=l*.51,h};s.patch("hemBack",14144465,12,9,(r,c,l)=>{l.copy(a(r,c))},.46,.38);for(const r of[0,1])for(const c of[!0,!1])for(let l=0;l<8;l++){const h=(l+.14)/8,d=(l+.62)/8,u=r?.969:.035,f=r?1.02:-.009,p=c?a(h,u,.0015):a(u,h,.0015),g=c?a(d,f,3e-4):a(f,d,3e-4);s.rod(p,g,.00106,78e-5,"binding",X(Qc,.82+.75*e()),3)}}},s=>{const o=s.x>0?"R":"L";return[(t<0?"robe":"robeEnd")+o,j(.127,-.218,s.y)*j(.003,.056,W(s.x))]})}function b3(n,e){const t=Kt(e),s=ce(t>0?782:971);Nc(n,e),n.piece("fore"+e,o=>{const i=(a,r,c)=>{const l=B*a+t*E*.5,h=.0019*z(31*r+1.78*z(l+3*r))+.0015*T(59*r+T(l)),d=.033+.012*r-.001*z(r*E)+h;c.set(d*z(l),-.274+.149*r+.0043*T(l*2+r),d*1.12*T(l))};o.patch("wrap",9928048,31,23,i,1,1,(a,r)=>1-.36*Oi(r,.024));for(let a=0;a<6;a++){const r=(l,h,d)=>{const u=B*l+E/2*t,f=R((a+.17+.55*z(u+a*2)+h*.74)/6,0,1);i(l,f,d);const p=.0026+52e-5*a+.0013*z(E*h)+.001*T(11*u+a);d.x+=z(u)*p,d.z+=T(u)*p};o.patch("hide",X(15063250,.73+.33*s()),28,4,r,1,.39,(l,h)=>.72+.27*z(E*h));const c=Array.from({length:29},(l,h)=>{const d=y();return r(h/28,.081,d),d});o.tube(c,.0016,"binding",5717552,4)}},o=>o.y>-.048?["upper"+e,j(-.045,.063,o.y)]:null),Xs(n,e==="R"?2:3),Xs(n,e==="R"?4:5)}function g3(n,e){const t=Kt(e),s=ce(t>0?181:295);n.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,a,r)=>{const c=B*i+E/2*t,l=.88+.086*j(.016,.28,a)-.053*j(.55,.92,a),h=d3([.072,.088,.096,.092,.089,.095,.093,.094,.096,.091,.08,.051],a),d=j(.72,.17,a),u=.002*z(c*8-4*a)+.003*z(c*6+a*1.27)+.0039*d*z(58*a+3.3*c+z(c*3))+d*.0023*z(79*a-2*c-a*7),f=-.581+a*.671+.0045*d*T(c*3+4*a);r.set((h+u)*z(c)*l,f,(h*1.068+u)*T(c)-.018*Oi(f+.43,.13))},1,1,(i,a)=>.95+.032*z(a*64+3*i)-.24*j(.4,.74,a))},o=>o.y>-.058?["hip",j(-.058,.079,o.y)]:o.y<-.317?["shin"+e,j(-.33,-.518,o.y)]:null),n.piece("shin"+e,o=>{const i=(a,r,c)=>{const l=B*a+E*.5*t,h=.044+.022*j(0,1,r)+.0031*z(r*50+1.6*T(l)+1.05*z(l+4*r))+.001*z(l*7+r);c.set(h*z(l),-.435+.303*r+.007*T(l*2+4.7*r),(h+.002)*T(l)+.006*(1-r))};o.patch("wrap",16775154,36,36,i,1,1,(a,r)=>.89+.096*z(24*r+a*4)-.13*Oi(r,.13)-.14*Oi(r-1,.038));for(let a=0;a<6;a++){const r=a%2===0,c=.078+a*.162,l=(h,d,u)=>{const f=R(c+.089*(d-.5)+.052*z(B*h+(r?.36:3.1)+t*.3));i(h,f,u);const p=B*h+E*.5*t,g=.002+.001*z(d*E);u.x+=z(p)*g,u.z+=T(p)*g};o.patch("wrap",X(16774899,.93+.28*s()),34,4,l,.81,.14,(h,d)=>.76+.23*z(E*d)),o.tube(Array.from({length:33},(h,d)=>{const u=y();return l(d/32,.015,u),u}),.0012,"binding",Qc,3)}for(const a of[.01,.99]){const r=Array.from({length:41},(c,l)=>{const h=y();return i(l/40,a,h),h});o.tube(r,.003,"binding",a>.5?7431507:5523258,5)}}),n.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.042),a=r=>j(-.129,-.204,r);i.loft([[-.102,.052,.129,0,-.061],[-.098,.06,.138,0,-.061],[-.089,.06,.137,0,-.061],[-.081,.061,.137,0,-.06],[-.073,.059,.134,0,-.061]],"binding",7430738,32,(r,c,l)=>(r.y+=.013*a(r.z)+.002*T(c*6),.58+.29*z(1.2*l))),i.loft([[-.079,.059,.135,0,-.057],[-.068,.058,.137,0,-.059],[-.049,.055,.131,0,-.057],[-.038,.054,.126,0,-.052],[-.03,.057,.117,0,-.046],[-.019,.055,.09,0,-.022],[.006,.053,.074,0,-.009],[.014,.054,.058],[.029,.051,.057],[.035,.054,.059]],"shoe",4471348,38,(r,c,l)=>(r.y+=.012*a(r.z),r.x+=.003*T(5*c+l*.5),.75+.09*T(c*6+l)));for(const r of[-1,1]){const c=r*.051;u3(i,[y(.05*r,-.004,-.031),y(c,-.036,-.091),y(.044*r,-.044,-.14),y(0,-.036,-.177)],.002,"binding",7627857)}for(let r=0;r<4;r++){const c=-.061-r*.014;i.tube([y(-.043,-.026,c),y(0,.008-.009*r,c-.012),y(.043,-.029,c)],[.003,.005,.003],"binding",5456952,5)}for(const r of[0,1])i.ring(0,.025+r*.006,0,.054,.06,.0045,"binding",5588536,32,6);for(let r=0;r<41;r++){const c=r*B/41;i.ball(.061*z(c),-.08+.013*a(-.06+.137*T(c)),-.06+.137*T(c),.0016,.0018,.0021,"binding",12691331,5)}},o=>o.y>-.01?["shin"+e,.76*j(-.018,.054,o.y)]:null)}function v3(n){f3(n),m3(n),p3(n);for(const e of ns)g3(n,e),b3(n,e)}const ws=(n,e,t,s,o,i)=>({coat:n,inner:e,sash:t,sleeve:s,legs:o,hem:i}),y3={hero:ws(6710900,11182230,5261120,11050638,5721158,7368047),smith:ws(5985617,9995636,6177072,10718323,5130307,7102803),vendor:ws(9986121,15124368,6436405,13939340,6305839,13867103),elder:ws(4544606,12367013,6374967,10787466,3291717,7568759),guide:ws(15920602,10205627,4486532,12045516,10860732,13809793),hunter:ws(5264953,11314561,4337443,9533020,4735536,9144934),bandit:ws(3617857,5250596,6957346,4274500,2697011,8139824),stranger:ws(2236715,10060648,7609378,4535616,2630442,12023112),villager:ws(4546149,12296323,6706235,8943718,5131331,7960936)},qo=11637864,x3=3682358,sa=6768176;function F0(n,e,t,s,o=.046,i=7,a=0,r=[-E,E]){n.loft(e,"linen",t,s,(c,l,h)=>{const d=i*l+c.y*8+a,u=T(d)*.62+T(d*2+z(l*3))*.35+.4*z(3*d+l*2),f=1+o*u,p=e[h][3]||0,g=e[h][4]||0;return c.x=p+(c.x-p)*f,c.z=g+(c.z-g)*f,c.y+=o*.14*T(l*3+c.y*5.1),.91+.12*u-.17*+(h===0)},r)}function bo(n,e,t,s,o,i,a=1,r=!1){const c=(l,h,d)=>{for(let u=1;u<e.length;u++){const f=(p,g)=>{const m=e[p],b=e[Z(e.length-1,p+1)].clone().sub(e[G(0,p-1)]),v=Math.atan2(b.y,b.x);return y(m.x-g*l*z(v),m.y+g*l*T(v),m.z+h*a)};n.panel(f(u-1,-1),f(u,-1),f(u,1),f(u-1,1),o,d,e[u-1].distanceTo(e[u]),l*2)}};c(t/2,0,i),r&&c(t*.395,s,X(i,.75))}function w3(n,e){const t=n.woman,s=n.role==="smith",o=n.hero||n.role==="stranger"||n.role==="guide",i=t?.911:s?1.06:1;n.piece("body",a=>{F0(a,[[-.058,.148,.104],[-.022,.154,.107],[0,.154,.109],[.021,.14,.109],[.044,.15,.121],[.062,.19,.139],[.089,.17,.125],[.115,.183,.126],[.15,.181,.123],[.202,.188,.131],[.25,.199,t?.149:.136,0,t?-.012:0],[.309,.214,.125],[.335,.222,.115],[.354,.213,.113],[.371,.178,.099],[.383,.103,.087],[.385,.042,.042]].map(([d,u,f,p,g])=>[d,u*i,f,p,g]),e.coat,o?52:28,.046,9,.33);const c=a.frame(0,0,-.001);c.loft([[.337,.094,.079],[.386,.095,.078],[.407,.077,.068],[.408,.051,.052]],"linen",X(e.inner,.76),24);for(const d of[1,-1]){const u=d===1?0:.012,f=[y(d*.056,.408,-.046),y(d*.049,.36,-.109),y(d*.024,.323,-.14),y(0,.291,-.153),y(-d*.004,.278,-.158)];bo(c,f,.031,.002,"linen",e.inner,-1);const p=[y(d*.086,.397,-.036),y(d*.076,.355,-.106),y(d*.047,.312,-.146-u),y(0,.253,-.159-u),y(-d*.037,.207,-.143-u),y(-d*.101,.12,-.112),y(-d*.139,.066,-.077)];if(t)for(const g of p)g.y<.32&&g.y>.2&&(g.z-=.028);d===1&&p.splice(4),bo(c,p,.05,.003,"linen",e.hem,-1,!0),o&&c.tube(p,.002,"binding",X(e.hem,.75),5)}a.loft([[-.066,.178,.124],[-.046,.188,.129],[.054,.186,.132],[.068,.18,.123]],"linen",X(e.sash,.62),24);const l=ce(8241);for(let d=0;d<6;d++)a.frame(0,-.041+d*.018,0,$((l()-.55)*.24,.12,(l()-.47)*.19)).loft([[-.017,.185,.136],[-.012,.196,.142],[.002,.199,.144],[.017,.186,.138]],"binding",X(e.sash,.71+l()*.52),o?36:20,(f,p,g)=>(f.y+=.006*T(p*3+d),g===1?.61:1));if(a.loft([[-.015,.194,.144],[-.011,.201,.146],[.014,.201,.146],[.019,.195,.144]],"leather",e.sash,32),n.hero||n.masked||n.role==="hunter"){const d=[y(.185,.352,.041),y(.164,.375,.025),y(.147,.376,-.054),y(.122,.329,-.106),y(.088,.286,-.15),y(.039,.219,-.176),y(-.021,.152,-.163),y(-.084,.076,-.139),y(-.154,-.014,-.112),y(-.184,-.033,-.067)];bo(a,d,.044,.002,"leather",8738363,-1,!0);const u=a.frame(.076,.27,-.162,$(.05,-.24,-.66));for(const f of[-1,1])u.box(.026*f,0,0,.005,.068,.011,"metal",qo),u.box(0,.032*f,0,.056,.005,.011,"metal",qo),u.cyl(0,.066*f,0,.004,.009,"metal",qo,7);a.tube([y(.175,.356,.035),y(.164,.353,.077),y(.141,.285,.146),y(.023,.127,.154),y(-.159,-.016,.092)],.021,"leather",6110248,8)}const h=a.frame(.035,.001,-.151,.21);h.ball(.019,0,0,.038,.032,.022,"linen",e.sash,11);for(const d of[-1,1])h.patch("linen",e.sash,5,7,(u,f,p)=>{p.set((u-.5)*.056+d*f*.044+.008*z(12*f+u),-f*(.23+d*.032)+u*u*.018,-.019-f*.039+.006*z(u*9)*T(f*4))},.062,.25);if(s){const d=[y(-.071,.386,-.055),y(-.06,.338,-.115),y(-.064,.241,-.151),y(-.101,.183,-.14)];bo(a,d,.033,.004,"leather",sa,-1),bo(a,d.map(u=>y(-u.x,u.y,u.z)),.033,.004,"leather",sa,-1),a.patch("leather",7817005,12,12,(u,f,p)=>p.set((u-.5)*(.186+.236*f),.24-.61*f,-.154+.051*(2*u-1)**2-.083*f),.411,.63)}if(n.masked){for(let d=0;d<6;d++)a.frame(0,.212+d*.018,0,$(0,0,d%2?.16:-.11)).loft([[-.03,.198,.157],[-.026,.203,.168],[.001,.203,.162],[.012,.2,.153]],"metal",d%2?3419700:4341061,20);for(let d=0;d<4;d++)a.ring(0,.364+d*.014,0,.109,.096,.028,"linen",X(e.coat,.49+d*.17),19,6)}},a=>a.y<.02?["hip",.61*j(.019,-.069,a.y)]:null)}function Kr(n,e,t){const s=Kt(t),o=n.hero||n.role==="stranger",i=o?27:14;n.piece("thigh"+t,a=>{F0(a,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],e.legs,i,.093,6,s)},a=>a.y>-.066?["hip",j(-.066,.07,a.y)]:a.y<-.366?["shin"+t,.74*j(-.37,-.514,a.y)]:null),n.piece("shin"+t,a=>{F0(a,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],e.legs,i,.092,6,.5);const r=n.hero?9667182:n.masked?4863798:e.sash,c=h=>.054+.019*j(0,.84,h),l=[];for(let h=0;h<=10;h++){const d=h/10,u=c(d)+.006*W(z(d*17.1));l.push([-.431+.326*d,u,u*1.04,0,.014*(1-d)])}F0(a,l,r,i,.048,6,.13);for(let h=0;h<(o?10:5);h++){const d=h/(o?9:4),u=c(d)+.003,f=a.frame(0,-.405+.285*d,.014*(1-d),$(T(h*2.43)*.137,h*.19,(h%2?-.179:.282)*s));f.loft([[-.021,u,u*1.06],[-.015,u+.005,u*1.06+.005],[.013,u+.005,u*1.07+.005],[.022,u,u*1.06]],"binding",X(r,.78+.21*z(h*2)+.18),o?14:10,(p,g,m)=>m===0?.53:1),h%3===0&&f.ring(0,-.016,0,u+.004,u*1.1,.006,"leather",X(sa,.7),14,4)}},a=>a.y>-.067?["thigh"+t,.92*j(-.067,.065,a.y)]:null),n.piece("foot"+t,a=>{const r=n.masked?2696497:x3,c=a.frame(0,0,0,-s*.058);c.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,i,(l,h,d)=>(l.y+=.017*j(-.14,-.19,l.z),d===0?.48:.83)),c.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",r,i,(l,h,d)=>(l.y+=.013*j(-.132,-.178,l.z),d===1?.56:1)),c.ring(0,.017,0,.055,.069,.009,"linen",X(r,1.35),i,5);for(let l=0;l<4;l++){const h=-.05-l*.012;c.tube([y(-.046,-.034,h),y(0,.002-.007*l,h-.016),y(.049,-.031,h)],[.004,.005,.004],"linen",6378313,4)}c.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},a=>a.y>-.011?["shin"+t,j(-.014,.054,a.y)]:null)}function k3(n,e,t){const s=Kt(t),o=n.hero||n.role==="stranger",i=o?28:16,a=J2[Gc(n.role)],r=n.masked?3617597:a,c=n.masked?4010291:6769210,l=n.woman?.117:.097;if(n.piece("upper"+t,h=>{const u=-(n.role==="smith"?.2:.32);if(F0(h,[[u,.087,.086],[u+.021,l,l],[u+.045,.099,.097],[-.134,.086,.093],[-.085,.087,.104],[-.029,.084,.098],[.009,.08,.091],[.043,.062,.071],[.061,.031,.049],[.061,.001,.001]],e.coat,i,.065,7,s),h.ball(0,-.207,0,.053,.124,.056,"skin",r,i/2+1),h.loft([[u-.005,l,.103],[u-.001,l+.005,.105],[u+.021,l+.005,.103],[u+.025,l,.099]],"linen",e.hem,i,(f,p,g)=>(f.y+=.008*T(p*3+s),g===0?.5:1)),n.masked)for(let f=0;f<3;f++){const p=h.frame(0,.011-f*.044,0,$(0,0,-s*.21));p.loft([[-.05,.105,.119],[-.035,.105,.114],[.022,.099,.116],[.06,.074,.097]],"metal",4537152,13),p.ring(0,-.037,0,.105,.116,.006,"metal",qo,14,4)}},h=>h.y>-.061?["body",.77*j(-.076,.065,h.y)*j(.04,-.068,h.x*s)]:h.y<-.265?["fore"+t,.35*j(-.268,-.33,h.y)]:null),n.piece("fore"+t,h=>{n.role!=="smith"&&h.loft([[-.254,.032,.034],[-.166,.034,.037],[-.08,.051,.054],[.006,.055,.055],[.061,.046,.055]],"skin",r,i),n.role!=="smith"&&!n.hero&&F0(h,[[-.146,.047,.051],[-.126,.06,.058],[-.104,.056,.063],[-.079,.067,.069],[-.057,.062,.065],[-.037,.073,.071],[-.006,.071,.07],[.071,.062,.065]],e.sleeve,i,.097,6,s);const u=n.masked||n.role==="smith"?.185:n.hero?.125:.152;h.loft([[-.276,.042,.046],[-.22,.045,.048],[-.26+u,.066,.067]],"leather",X(c,.8),i);for(let f=0;f<(o?7:4);f++){const p=f/(o?6:3),g=.04+p*.016,m=h.frame(0,-.255+u*p,0,$(.29*T(f*2),.04,s*(f%2?.205:-.22)));m.loft([[-.021,g,g+.003],[-.018,g+.006,g+.008],[.015,g+.005,g+.008],[.02,g,g+.004]],"binding",X(c,.9+.34*T(f*2)),15,(b,v,x)=>x===0?.46:1),(f===0||f===(o?6:3))&&m.ring(0,0,0,g+.007,g+.008,.004,"leather",4796458,14,4)}if(o)for(const f of[-1,1])h.frame(0,-.181,0,$(.25*f,0,-f*.51)).ring(0,0,0,.058,.058,.0045,"leather",X(9729117,.91),17,4)},h=>h.y>-.064?["upper"+t,j(-.057,.07,h.y)]:null),!n.masked){Xs(n,t==="R"?2:3),n.role==="smith"&&Xs(n,t==="R"?4:5);return}n.piece("hand"+t,h=>{const d=n.masked?"leather":"skin";h.loft([[-.106,.016,.037],[-.087,.026,.043],[-.056,.027,.045],[-.026,.027,.04],[.011,.032,.035]],d,r,14,(u,f,p)=>p===0?.59:.93);for(let u=0;u<4;u++){const f=-.03+.021*u,p=.066+(u===1?.012:u===3?-.013:0),g=X(r,.96-u*.042),m=y(.009*s,-.082,f),b=y(.012*s,-.093-p*.47,f-.002),v=y(-.005*s,-.09-p*.88,f+.003),x=y(-.023*s,-.091-p*.859,f+.007);h.tube([m,b,v,x],[.011,.011,.009,.007],d,g,o?7:5),h.ball(x.x,x.y,x.z,.007,.008,.008,d,g,6)}h.tube([y(-.012*s,-.031,-.023),y(-.024*s,-.062,-.046),y(-.028*s,-.089,-.041),y(-.032*s,-.1,-.03)],[.018,.016,.012,.009],d,r,7),h.ball(-.033*s,-.1,-.031,.01,.01,.011,d,r,7)})}function z3(n,e){const t=n.hero||n.role==="guide"||n.role==="stranger",s=ce(48),o=n.hero?.423:n.woman?.82:n.loose?.682:.391,i=(a,r)=>.94+.066*T(12*a+.65*r)+.09*z(18*a+1.95*r);n.piece("hip",a=>{F0(a,[[-.233,.232,.16,0,.023],[-.195,.224,.163,0,.018],[-.108,.203,.151,0,.012],[.001,.194,.145],[.09,.175,.128],[.135,.172,.12]],X(e.coat,.78),34,.058,8)},a=>["thigh"+(a.x<0?"L":"R"),j(.04,-.244,a.y)*.86*j(0,.102,W(a.x))]);for(const a of ns){const r=Kt(a);n.piece("robe"+a,c=>{const l=o*(n.hero?a==="R"?.88:.935:a==="R"?.774:.889),h=(d,u,f)=>{const p=P(a==="L"?-1.748:-1.923,1.018,d),g=.193+.076*u+.018*z(p*7.2+u*2),m=.013*T(19.4*d+1.1*u)+.011*T(d*33-u*.7),b=.146+.057*u+.014*W(z(4*d+u));f.set(r*((g+m)*T(p)-.122-u*.017),-l*u+(n.hero?.018:.067)*u*u*z(d*3.4+r)-.016*d,(b+m)*z(p)+u*.024)};if(c.patch("linen",e.coat,t?28:15,t?11:6,h,.589,l,(d,u)=>i(d,u)*(.86+.13*u),a==="L"),c.patch("binding",X(e.hem,.88),19,1,(d,u,f)=>{h(d,.957+.045*u,f),f.x+=r*.003,f.z+=.003*(d-.6)},.58,.028),t){for(let d=0;d<42;d++){const u=s(),f=y();h(u,1,f),c.rod(f,f.clone().add(y(.003,-s()*.014,.001)),93e-5,14e-5,"linen",X(e.hem,1.15),3)}a==="L"&&n.hero&&c.patch("linen",5068903,6,4,(d,u,f)=>{h(.125+d*.168,.66+u*.183,f),f.x-=.003,f.z-=.004},.11,.095)}},c=>c.y>-.157?["hip",j(-.157,.018,c.y)*.95]:["robeEnd"+a,j(-.25,-.424,c.y)])}n.piece("back",a=>{const r=(c,l,h)=>{const d=(c-.5)*2,u=l*.015*z(25*c-l*3)+.01*T(39*c)*l,f=o*(1.074-.218*d*d+.069*z(5*c)+.023*z(14*c));h.set(d*(.168+l*.091)+.018*z(4*l),-l*f+.009*T(16*c)*l+.007*z(c*46),.018+.115*l-.076*d*d+u+.042*z(E*l))};if(a.patch("linen",e.coat,t?28:16,t?13:7,r,.489,o,i),a.patch("binding",e.hem,25,1,(c,l,h)=>{r(c,.979+.022*l,h),h.z+=.003},.48,.014),t){const c=y();for(let l=0;l<87;l++)r(s(),1,c),a.rod(c,c.clone().add(y(s()*.006,-.004-s()*.017,s()*.007)),.001,1e-4,"binding",X(e.hem,.5+s()),3)}},a=>["backEnd",j(-.172,-.472,a.y)]),n.role==="hunter"&&n.piece("strap",a=>{const r=a.frame(.069,-.187,-.025,$(-.13,-.28,-.12));a.tube([y(0,0,0),y(.052,-.054,-.02),y(.075,-.131,-.016)],.013,"leather",sa,6),r.loft([[-.104,.017,.031],[-.092,.052,.067],[-.066,.064,.075],[.003,.062,.071],[.038,.044,.058],[.066,.034,.041],[.077,.004,.011]],"leather",7952194,19,(c,l,h)=>(c.x+=.004*T(l*5),h===4?.6:1)),r.ring(0,.039,0,.049,.056,.009,"binding",9926226,18,5),r.ball(.036,.018,.047,.011,.012,.009,"metal",qo,8);for(const c of[-1,1])a.patch("linen",c<0?10062200:4867408,4,9,(l,h,d)=>d.set(-.092+(l-.5)*.061+h*c*.047,-h*(.356+.071*c)-.016*l,.055+.095*h+.035*z(h*E)+.012*z(l*5.3+h)),.063,.341)})}function S3(n){const e=new I2(n),t=y3[n];if(o3(e),e.hero)return v3(e),e;if(e.role==="smith"){l3(e);for(const s of ns)Kr(e,t,s);return e}w3(e,t);for(const s of ns)Kr(e,t,s),k3(e,t,s);return z3(e,t),e}const Ir=8482390,go=6446682,M3=4339509;function j3(n){if(!n.hero&&!n.masked&&n.role!=="hunter"&&n.role!=="guide")return;const e=n.hero||n.role==="stranger",t=n.masked?12427164:15527144,s=n.masked?4727856:5061424,o=n.masked?10047556:Ir;n.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(a,r,c)=>.86+.13*z(3*r));for(const a of n.hero?[-.942,-.815,-.173,-.018]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[a-.017,.032,.023],[a-.014,.035,.025],[a+.014,.035,.025],[a+.016,.032,.023]],"metal",a<-.8?go:o,14),e&&(i.ring(0,a-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,a+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,a,0,.018,.012,"leather",M3),i.ball(0,a,.026,.007,.007,.003,"metal",Ir,6));if(n.hero)for(const a of[-.158,-.373]){i.box(-.012,a,-.033,.055,.043,.046,"leather",4600358),i.loft([[a-.021,.034,.024],[a-.017,.039,.029],[a+.017,.039,.029],[a+.022,.034,.024]],"leather",6308915,18);for(const r of[-1,1])i.ring(0,a+r*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,a,.029,.005,.005,.0027,"metal",10060134,7);for(const r of[-1,1])i.ball(.021*r,a,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const a of[-1,1])i.rod(y(.029*a,-.937,.005),y(.032*a,0,.006),.0021,.0023,"leather",7755849,5)}),n.piece("weapon",i=>{const a=n.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const r=e?16:10,c=(h,d,u)=>{const f=h*B*r,p=-.119+.226*h+(d-.5)*.0165+.0019*z(f*2+.4),g=.0194+.00168*z(E*d)+.0016*z(E*h)+3e-4*T(5*f+d);u.set(g*z(f),p,g*T(f)*.89)};if(i.patch("hide",n.hero?10131093:11832952,r*(e?19:9),5,c,5,.23,(h,d)=>.64+.38*z(d*E)+.04*z(h*56)),e)for(const h of[.11,.93]){const d=Array.from({length:r*18+1},(u,f)=>{const p=y();return c(f/(r*18),h,p),p});i.tube(d,h<.5?87e-5:62e-5,"binding",h<.5?2104345:6312521,4)}for(const h of[-1,1])i.cyl(0,h*.122,0,.022,.018,"metal",go,19),i.ring(0,h*.115,0,.021,.022,.0019,"metal",a,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",go,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",a,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",a,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",a,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",go,24,(h,d)=>(h.y+=.008*(h.x/.088)**2,.82+.13*T(4*d))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",a,16);for(const h of[-1,1])if(i.box(0,-.147,.027*h,.022,.022,.004,"metal",a,$(0,0,E/4)),i.box(0,-.147,.029*h,.015,.015,.0025,"metal",go,$(0,0,E/4)),i.ball(0,-.147,.031*h,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const u=i.frame(0,-.144,0),f=[y(d*.014,-.003,.027*h),y(d*.024,.002,.026*h),y(d*.047,.002,.0235*h),y(d*.062,.003,.0196*h),y(d*.079,.005,.012*h)];u.tube(f,.0013,"metal",a,5),u.ball(.032*d,-.004,.025*h,.0024,.0024,.0021,"metal",a,6)}const l=(h,d,u)=>{const f=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][h];return y(f[1]*d,f[0],f[2]*u)};for(let h=1;h<4;h++)for(const d of[-1,1])for(const u of[-1,1])i.panel(l(h-1,0,u),l(h-1,d*.75,u*.46),l(h,d*.75,u*.46),l(h,0,u),"shine",d>0?11253438:7503756),i.panel(l(h-1,d*.75,u*.46),l(h-1,d,0),l(h,d,0),l(h,d*.75,u*.46),"shine",t)}),e&&n.piece("tassel",i=>{const a=n.masked?11279647:9973541;i.tube([y(0,0,0),y(.014,.02,.006),y(.034,.007,.011),y(.041,-.035,.016),y(.043,-.09,.021)],.004,"binding",a,5);const r=i.frame(.043,-.09,.021,$(-.09,0,0));r.ball(0,0,0,.012,.017,.011,"metal",o,9),r.ball(0,-.029,0,.012,.012,.011,"metal",4093287,8),r.cyl(0,-.048,0,.015,.018,"metal",o,10);for(let c=0;c<18;c++){const l=B*c/18;r.tube([y(.01*T(l),-.052,.01*z(l)),y(.012*T(l),-.09,.013*z(l)),y(.019*T(l),-.132+.017*T(3*l),.017*z(l))],[.0036,.003,.0018],"cord",X(a,.65+.52*z(l)*z(l)),4)}})}function Xr(n,e){return n*e>0?2*n*e/(n+e):0}function ut(n,e,t){if(e<=n[0][0])return n[0][t];let s=1;for(;s<n.length&&n[s][0]<e;)s++;if(s>=n.length)return n[s-1][t];const o=n[s-2],i=n[s-1],a=n[s],r=n[s+1],c=a[0]-i[0],l=(e-i[0])/c,h=l*l,d=(a[t]-i[t])/c,u=o?Xr((i[t]-o[t])/(i[0]-o[0]),d):0,f=r?Xr(d,(r[t]-a[t])/(r[0]-a[0])):0;return P(i[t],a[t],h*(3-2*l))+c*l*(1-l)*((1-l)*u-l*f)}const pa=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],ma=[1,...pa.slice(1)],q3=[pa,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],ma],T3=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],ma],F3=[pa,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],ma],A3=[pa,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-B+1.36,...ma.slice(2)]],ar=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Yc=[[0,1.828,.419],[.147,.943,1.67],...ar.slice(2)];function L3(n){switch(n){case"light":return q3;case"reverse":return T3;case"lunge":case"riposte":return F3;case"wheel":case"burst":return A3;case"heavy":return ar;case"finish":return Yc}}const $r=y(0,-.303,.001).normalize(),Ha=y(0,-1,0),Fs=new rt,_r=Fs.clone(),Ga=Fs.clone(),Oa=Fs.clone(),Zr=Fs.clone(),bi=y(),Ba=y(),gi=y(),R0=y(),Va=y(),Jr=y();function C3(n,e,t){if(e===ar||e===Yc||t<.001)return;const s=n.b,o=n.phase,i=n.mood==="reverse";for(const a of["L","R"]){const r=a==="R",c=r?1:-1,l=r?3:6,h=s[`upper${a}`],d=s[`fore${a}`],u=s[`hand${a}`];bi.set(ut(e,o,l),ut(e,o,l+1),ut(e,o,l+2));const f=R(R0.subVectors(bi,h.position).length(),.113,.5686);R0.normalize();const p=j(-.106,.166,bi.z);gi.set(c*(.719+.176*p),-.89,.36-p*.552),gi.addScaledVector(R0,-gi.dot(R0)).normalize();const g=(f*f+.303**2-.266**2)/(2*f);Ba.copy(R0).multiplyScalar(g).addScaledVector(gi,xt(G(1e-5,.303**2-g*g))),Va.copy(R0).multiplyScalar(f).sub(Ba).normalize(),Fs.setFromUnitVectors($r,Ba.normalize());const m=bi.copy(Va).applyQuaternion(Zr.copy(Fs).invert()),b=Math.atan2(-m.x,-m.z);Ga.setFromAxisAngle($r,-b),Fs.multiply(Ga),_r.setFromUnitVectors(Ha,Va.applyQuaternion(Zr.copy(Fs).invert()));const v=j(.23,.495,o)*j(.843,.621,o);Jr.set(-.061*c,-.988,r?-.049:.138*v).normalize(),Oa.setFromUnitVectors(Ha,Jr),r||Oa.multiply(Ga.setFromAxisAngle(Ha,v*(i?.76:-.58))),h.quaternion.slerp(Fs,t),d.quaternion.slerp(_r,t),u.quaternion.slerp(Oa,t)}}const is=()=>new rt,e1=y(1,0,0),t1=y(0,1,0),$t=y(0,-1,0),us=is(),D0=is(),vo=is(),Bi=is(),Bs=is(),Ua=is(),Vs=y(),Wa=y(),s1=y(),Us=y(),E0=y(),H0=y(),P3=y(),Na=y(),yo=y(),G0=y(),O0=y(),vi=y(),R3=y(),D3=y(),E3=y(),o1=new os,yi=.332,nr=y(-.016,-.105,-.006),Qa=Math.hypot(.303,.001),i1=y(0,-.303,.001).normalize(),Kc=nr.clone().add(y(0,-.266,0)),H3=Kc.length(),G3=is().setFromUnitVectors(Kc.normalize(),$t),d0=n=>Bi.copy(n.upperR.quaternion).multiply(n.foreR.quaternion).multiply(n.handR.quaternion),a1=n=>{const{upperR:e,foreR:t,handR:s}=n;return P3.copy(nr).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class O3{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=is();wrist=0;tail=y();previous=y();end=y();swing=y();holder=is();target=is();bend=is();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else{const a=t?s?.142:o?.121:.586:.753;this.progress=R(this.progress+e/a*(t?1:-1))}return this.progress>=yi}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:a}=s;if(!e.sword){this.wrist=0;return}Bs.copy(d0(s)).multiply(a.quaternion);const r=Na.copy($t).applyQuaternion(a.quaternion),c=Math.atan2(-r.x,-r.z),l=R(c,-1.49,1.51);this.wrist=t===0?l:re(this.wrist,l,28,t);const h=R(Math.asin(R(r.y,-1,1)),-.36,.4);o.quaternion.multiply(us.setFromAxisAngle(t1,this.wrist*.43)),i.quaternion.multiply(us.setFromAxisAngle(t1,this.wrist*.57)),i.quaternion.multiply(us.setFromAxisAngle(e1,h)),a.quaternion.copy(d0(s).invert()).multiply(Bs)}apply(e,t){const s=this.progress;if(this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{upperR:i,foreR:a,handR:r,scabbard:c,weapon:l}=o,h=e.sword,d=j(.015,.154,s),u=j(.743,1,s),f=d*(1-u),p=j(yi,.544,s),g=j(.501,.724,s),m=j(.7,.963,s),b=H0.set(0,(.144+p*.234)*c.scale.y,0).applyQuaternion(c.quaternion).add(c.position);if(s<yi){G0.set(.441,.226,-.28),O0.set(.39,.571,-.099);const N=j(.079,yi,s);G0.lerp(O0,j(.041,.234,s)),b.lerp(G0,1-N)}else vi.set(.608,.715,.111).lerp(O0.set(.717,.353,-.216),m),b.lerp(vi,g);const v=Na.copy($t).applyQuaternion(c.quaternion);v.lerp(Wa.set(.601,-.155,.894),j(.466,.684,s)).normalize(),h&&(Bs.copy(d0(o)).multiply(l.quaternion),yo.copy($t).applyQuaternion(Bs),v.lerp(yo,j(.659,.923,s)).normalize());const x=i.position;Us.subVectors(H0,x);const k=R(Us.length(),.169,.672);Us.normalize();const w=s1.set(.84,.79+.33*p,-.814).normalize();w.addScaledVector(Us,-w.dot(Us)).normalize();const M=Qa,S=H3,q=(k*k+M*M-S*S)/(2*k),F=xt(G(1e-4,M*M-q*q));E0.copy(x).addScaledVector(Us,q).addScaledVector(w,F);const L=Vs.subVectors(E0,x).normalize(),C=Wa.subVectors(H0,E0).normalize();D0.setFromUnitVectors(i1,L);const A=Us.copy(C).negate(),D=O0.copy(v).negate(),H=vi.crossVectors(A,D);H.lengthSq()<.01&&H.crossVectors(A,e1),H.normalize(),D.crossVectors(H,A).normalize();const V=this.bend.setFromRotationMatrix(o1.makeBasis(H,A,D)).multiply(G3);vo.setFromUnitVectors($t,Vs.copy($t).applyQuaternion(V));const Q=this.target.copy(vo).slerp(V,.42);i.quaternion.slerp(D0,f),a.quaternion.slerp(us.copy(D0).invert().multiply(Q),f),r.quaternion.slerp(us.copy(Q).invert().multiply(V),f);const K=o.upperL;if(K.rotation.z-=f*.13,K.rotation.x-=.284*f,o.foreL.rotation.x+=.431*f,o.body.rotation.y+=.134*z(E*s),o.neck.rotation.y-=.082*z(E*s),h){Ua.setFromUnitVectors($t,v),Ua.slerp(Bs,j(.751,.983,s));const N=d0(o).invert();l.quaternion.copy(N).multiply(Ua);const O=H0.sub(a1(o)).applyQuaternion(N);l.position.copy(nr).addScaledVector(O,1-j(.456,.671,s)),l.scale.y=P(c.scale.y,1,g)}}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(d0(s)),a=this.currentAim.copy($t).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(R(o.dot(a),-1,1));if(l>c){const h=this.axis.crossVectors(a,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=us.setFromAxisAngle(h,l-c);a.applyQuaternion(d),s.weapon.quaternion.premultiply(Bi.copy(i).invert().multiply(d).multiply(i))}}if(a.y<-.28&&this.progress>.72&&e.mood!=="death"){const r=e.socket("weapon",G0.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=z(l),d=T(l),u=(a.x*d-a.z*h)*c,f=(a.x*h+a.z*d)*c,p=e.floor?R(e.floor(r.x+u,r.z+f),e.pos.y-.18,e.pos.y+.38):e.pos.y,g=R((p+.072-r.y)/c,-.974,-.12);if(a.y<g){const b=Math.hypot(a.x,a.z)>.004?Math.atan2(a.x,-a.z):Math.atan2(o.x,-o.z),v=xt(1-g*g);yo.set(z(b)*v,g,-T(b)*v);const x=us.setFromUnitVectors(a,yo);s.weapon.quaternion.premultiply(Bi.copy(i).invert().multiply(x).multiply(i)),a.copy(yo)}}o.copy(a)}overhead(e,t,s){const o=s*j(.641,.965,this.progress);if(o<=0||!e.sword)return;const i=e.b,a=i.weapon;Bs.copy(d0(i)).multiply(a.quaternion);const r=Na.copy($t).applyQuaternion(Bs),c=1-j(.087,.723,t),l=j(.595,1,t),h=P(.029,-.064,t)+.056*c,d=.319+c*.354-.221*l,u=-.478+.214*c+.076*l,f=m=>{const b=m?1:-1,v=m?i.upperR:i.upperL,x=m?i.foreR:i.foreL,k=m?i.handR:i.handL,w=H0.set(h,d,u).addScaledVector(r,m?.061:-.061),M=v.position,S=G0.copy(w),q=R3.set(-.016*b,-.105,-.006),F=O0.copy(r).negate(),L=vi,C=D3,A=this.bend,D=Wa;for(let Q=0;Q<12;Q++){const K=Us.subVectors(S,M),N=R(K.length(),.098,.5686);K.normalize();const O=s1.set(.753*b,-.62+.2*c,.11);O.addScaledVector(K,-O.dot(K)).normalize();const Y=(N*N+Qa**2-.266**2)/(2*N);if(E0.copy(M).addScaledVector(K,Y).addScaledVector(O,xt(G(5e-5,Qa**2-Y*Y))),D.subVectors(S,E0).normalize(),L.crossVectors(F,D),L.lengthSq()<.008&&L.copy(E3.set(0,1,0).cross(F)),L.normalize(),C.crossVectors(F,L).normalize(),A.setFromRotationMatrix(o1.makeBasis(L,C,F)),Q<11){if(Vs.copy(q).applyQuaternion(A).negate().add(w),S.distanceToSquared(Vs)<1e-10)break;S.lerp(Vs,Q<2?1:.735)}}D0.setFromUnitVectors(i1,Vs.subVectors(E0,M).normalize()),vo.setFromUnitVectors($t,D);const H=us.copy(vo).invert().multiply(A);H.set(0,H.y,0,H.w).normalize();const V=this.target.copy(vo).multiply(H);v.quaternion.slerp(D0,o),x.quaternion.slerp(us.copy(D0).invert().multiply(V),o),k.quaternion.slerp(us.copy(V).invert().multiply(A),o)};f(!0),f(!1),a.quaternion.copy(d0(i).invert()).multiply(Bs);const g=H0.set(h,d,u).addScaledVector(r,.061).sub(a1(i)).applyQuaternion(Bi);a.position.addScaledVector(g.clampLength(0,.0015),j(.978,1,o))}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,a=e.socket("weapon",G0.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(a)>.81)&&(this.started=!0,this.end.copy(a).addScaledVector($t,i),this.swing.setScalar(0),this.tail.copy(a));const r=G(1,Math.ceil(t/.009)),c=t/r;for(let h=0;h<r;h++){const d=O0.copy(this.tail).lerp(a,(h+1)/r);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const u=Vs.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(u,i),this.swing.addScaledVector(u,-u.dot(this.swing))}this.previous.copy(a),this.tail.copy(a);const l=Vs.subVectors(this.end,a).normalize();if(!e.sword){l.y=Z(l.y,-.29);const h=z(e.yaw)*l.z+T(e.yaw)*l.x;h<-.24&&(l.x+=T(e.yaw)*(-.24-h),l.z+=z(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors($t,l)}}const Ya={walk:1.46,jog:3.64,sprint:6.75},B3=.896,Ic=3.84,Xc=y(1,0,0),vs=()=>new rt,$c=(n,e)=>vs().setFromAxisAngle(n,e),V3=new Co,x0=(n,e,t)=>vs().setFromEuler(V3.set(n,e,t,"YXZ")),n1=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),_c=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],Hn=n=>Ic*ut(_c,n,6),U3=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],W3=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],N3=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],Gn=te(.43,.019),Zc=te(.424,.019),Jc=Gn+Zc-47e-5,Q3=$c(Xc,-Math.atan2(.019,.43)),Y3=$c(Xc,Math.atan2(.019,.424)),K3=new os,On=y(),Ka=y(),r1=y(),u0=y(),Ia=y(),K0=y(),Xa=y(),$a=vs(),_a=vs(),Za=vs();function c1(n,e,t){return Ka.subVectors(e,t).normalize(),r1.crossVectors(On,Ka).normalize(),n.setFromRotationMatrix(K3.makeBasis(On,Ka,r1))}class l1{constructor(e,t=Kt(e)){this.s=e,this.d=t}s;d;goal=y();orient=vs();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;phase=0;toe=0;planted=!1;reset(){this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],a=e[`foot${s}`];K0.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),u0.subVectors(this.goal,K0);const r=R(u0.length(),.156,Jc);u0.normalize(),Ia.copy(this.pole).addScaledVector(u0,-this.pole.dot(u0)).normalize(),On.crossVectors(u0,Ia).normalize();const c=(r*r+Gn**2-Zc**2)/(2*r),l=xt(G(0,Gn**2-c*c));Xa.copy(K0).addScaledVector(u0,c).addScaledVector(Ia,l),c1($a,K0,Xa).multiply(Q3),c1(_a,Xa,this.goal).multiply(Y3),o.quaternion.slerp(Za.copy(e.hip.quaternion).invert().multiply($a),t),i.quaternion.slerp(Za.copy($a).invert().multiply(_a),t),a.quaternion.slerp(Za.copy(_a).invert().multiply(this.orient),t)}}const I3=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],X3=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],$3=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function _3(n,e,t,s,o,i,a,r){const{d:c}=i,l=M0(1+e+(c>0?0:.5)),h=P(P(.614,.309,t),.206,s),d=R((l-h)/(1-h)),u=d>0,f=l/h,p=r*h,g=P(.432,.342,t)-.026*s,m=ke=>P(P(ut(I3,d,ke),ut(X3,d,ke),t),ut($3,d,ke),s),b=m(1);let v=u?g-1+b:g-f,x=u?m(3):P(P(.225,.076,t),-.052,s)*j(.29,0,f)-P(P(.85,.959,t),1.1,s)*j(P(.65,.43,t),1,f);const k=Z(1,W(n.dirX)),w=n.dirX,M=n.dirZ,S=n.walk,q=.135+a*.101,F=.083-.032*t-.007*s+.038*k+.096*a,L=z(d*E)*(.027+k*.052),C=p*S,A=v*C;let D=c*P(q,F+L,S)+w*A,H=c*(.061+.134*a)*(1-S)-M*A;const V=m(2)*S,Q=z(n.yaw),K=T(n.yaw),N=!u&&S>.24&&n.air<.24;let O=-c*(.104+.14*a)-.47*w*(.72+.28*M)*S;const Y=i.on&&N&&W(Qe(n.yaw-i.lockYaw))<.73,se=n.pos.x+K*D-Q*H,_=n.pos.z+Q*D+K*H;if(Y){const ke=i.wx-se,ue=i.wz-_,be=te(ke,ue),U=(1-j(.241,.416,be))*j(.122,.276,S)*j(1.07,.895,f);D+=(ke*K+ue*Q)*U,H+=(ue*K-ke*Q)*U,O+=Qe(i.lockAngle+n.yaw-i.lockYaw-O)*U}const oe=N&&!i.on&&l<h*.64;N&&!Y&&(i.wx=se,i.wz=_,i.lockYaw=n.yaw,i.lockAngle=O),i.planted=oe,i.on=N,i.phase=l,x*=S*(1-k*.61);const le=x>0?.064:-.182,ne=.102*z(x)+le*(1-T(x));D+=ne*z(O),H+=ne*T(O);const J=n.floor;let ae=0,pe=0;if(J){const ke=n.pos.x+K*D-Q*H,ue=n.pos.z+Q*D+K*H,be=n.yaw-O,Le=z(be),U=T(be),he=J(ke,ue)-n.pos.y,Se=R(J(ke+Le*.181,ue-U*.181)-n.pos.y,-.24,.32),De=R(J(ke-Le*.071,ue+U*.071)-n.pos.y,-.24,.32),je=R(G(he,Se*.28+De*.72),-.235,.27);i.level=o===0?je:re(i.level,je,u?20:48,o),ae=R(Math.atan2(Se-De,.252),-.41,.43),pe=R((J(ke+U*.056,ue+Le*.056)-J(ke-U*.056,ue-Le*.056))*7,-.29,.29)}const Fe=1-.76*z(d*E),me=.105*T(x)+le*z(x)+V+i.level+.012*S*z(d*E);i.toe=x,i.goal.set(D,me,H),i.orient.copy(x0(x+ae*Fe,O,pe*Fe)),i.pole.set(c*(.154+.25*a)+w*.65,-.02,-1).normalize()}const Z3=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],J3=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],ed=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],td=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class sd{feet=[new l1("L"),new l1("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[vs(),vs()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Qe(this.endYaw-this.startYaw)*j(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const a=K0.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),r=i.goal.x-s.position.x-a.x,c=i.goal.z-s.position.z-a.z,l=i.goal.y+xt(G(.045,Jc**2-r*r-c*c))-a.y;(i.on||i.toe>-.57)&&(o=Z(o,l))}s.position.y=P(s.position.y,G(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=z(e.yaw),i=T(e.yaw),a=e.pos.x-this.brakingPos.x,r=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,d=c===this.stopFirst,u=d?R(this.coasting/.161):R((this.coasting-.142)/.166),f=j(0,1,u),p=this.plantedPos[c],g=h*(.135+s*.101),m=h*(.061+.134*s),b=e.pos.x+i*g-o*m,v=e.pos.z+o*g+i*m,x=e.floor?R(e.floor(b,v)-e.pos.y,-.24,.246):0,k=te(g-p.x,m-p.z),w=z(u*E)*R(k*.36,.026,.104);l.goal.set(P(p.x-a*i-r*o,g,f),P(p.y-e.pos.y+this.brakingPos.y,.105+x,f)+w,P(p.z+a*o-r*i,m,f)),l.orient.copy(this.plantedRot[c]).slerp(x0(0,-h*(.104+.14*s),0),f),l.on=u<.01,l.planted=!1,l.toe=0,u===1&&this.coasting-t<(d?.161:.308)&&k>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}sway(e,t,s,o){const{b:i,speed:a,animTime:r,turnSpeed:c}=e,l=e.walk,h=this.cycle,d=this.gait,u=this.run,f=P(P(1.548,2.38,d),3.68,u),p=M0(h*2)*.5,g=T(h*B),m=z(h*B+.289),b=z(r*2.38),v=l*(1-o*.72),x=e.dirZ*(e.drive<-.2?-1:1),k=e.dirX,w=.962+.003*b-.069*s-.045*o,M=P(P(ut(Z3,p,1),ut(J3,p,1),d),ut(ed,p,1),u),S=l*(.154-.043*d)*T(h*B+.211)*x-s*.123-.16*k*l,q=l*m*(.042-.026*d),F=l*z(h*B+.517)*(.043+.003*d),L=.22*this.kick+.019*s*l+.031*o*l;let C=P(w,M-.034*s-.021*o,l)-L;C-=this.flight*.141,i.hip.position.set(q+.007*z(r*1.2)*(1-l),C,-.039*this.lean),i.hip.rotation.set(-.019*l-.046*l*d,S,F);const A=x*(.028+.175*d+.13*u)*l,D=T(B*2*h-.65),H=-.18*this.lateral*l,V=-x*(.223+.132*d+.081*u)*T(h*B-.336)*v;i.body.rotation.set(-.031-.008*b-A-.117*this.lean-.16*this.flight+.018*D*l,V+.129*s-.24*o+.081*k*l,H-.8*F-.038*s-.026*g*l),i.neck.rotation.set(.19*A,.35*e.look-.29*(S+V),-.11*H),i.head.rotation.set(.59*A+.051*this.lean+e.tilt+.013*z(r*1.8)+.071*u*l,.65*e.look-.556*(S+V)+.025*T(r*.813)+.037*c,-.407*H+.014*g*l);for(const Q of this.feet)_3(e,h,d,u,t,Q,s,f),e.floor&&!this.braking&&Q.planted&&l>.49&&a>.28&&this.footTick<=0&&(this.contacts.push(Q.s),this.footTick=.14);this.stop(e,t,s),this.brace(e,1);for(const Q of this.feet){const K=Q.s,N=Q.d,O=Q.phase,Y=N>0,se=ut(td,O,1)*x,_=z((O-.056)*B),oe=-.142+.024*T(2.41*r+.23*N),le=.261+.034*z(r*2.32),ne=Y?s:o*.64,J=l*(1-.83*ne)*(1-o*.79),ae=.293+.072*se+.062*_+d*(.957+.144*se+.069*_)+.131*u,pe=-.13+.171*d+se*(.3+.404*d+.161*u)+.093*u,Fe=P(le,ae,J),me=.077*N+.023*l*_+N*.368*d*G(0,se)*l,ke=N*(.224+.02*b+.044*l*d+.061*l*-se),ue=i[`upper${K}`],be=i[`fore${K}`],Le=i[`hand${K}`],U=1-G(o,ne);ue.quaternion.slerp(x0(P(oe,pe,J),me,ke),U),be.quaternion.slerp(x0(Fe,.146*N*J,-N*(.039+.146*d*J)),U),Le.quaternion.slerp(x0(-.071+.121*_*l,.17*N*l,-.06*N),U)}}evade(e,t){const{b:s,phase:o,sword:i}=e,a=this.evadeLead,r=x=>ut(_c,o,x),c=j(0,.206,o)*j(.951,.461,o),l=Qe(this.evadeYaw-this.evadeFacing),h=z(l),d=T(l),u=R(.81*h+a*.47,-1,1),f=r(2)+.04,p=W(d),g=j(-.12,-.71,d),m=x=>P(ut(U3,o,x),ut(W3,o,x),g),b=r(1);s.hip.position.set(r(5)*a,b-.029*Number(i),0),s.hip.rotation.set(-.072*c,.134*a*c-.43*h*c,u*.09*c),s.body.rotation.set(-.046+f*(.61+.39*d)+.083*c*g,r(3)*a-.26*h*c,r(4)*a-h*.68*c),s.neck.rotation.set(-f*.25*d,.04*a+.094*h*c,h*c*.24),s.head.rotation.set(-f*(.37+.15*d)-.086*c,-.48*a*r(3)-.209*h*c,-.42*r(4)*a+h*c*.21);const v=m(7);for(const x of this.feet){const{s:k,d:w}=x,M=w===a,S=M?1:4,q=m(S+2),F=m(S),L=-w*.16-h*.45*c;let C=w*v*(1-.6*W(h)*c)+h*F,A=-P(d,1,g)*F+.107*h*w*c;const D=M?j(.395,.476,o)*j(.783,.629,o):0;if(D>0){const oe=P(.29,-.21,g),le=w*P(.237,.209,g)*(1-.6*W(h)),ne=Ic-Hn(o);C=P(C,le+h*(oe+ne),D),A=P(A,-P(d,1,g)*oe-d*ne+.107*h*w,D)}const H=q*p,V=D*(.102*z(H)+(q<0?-.183:.064)*(1-T(H)));C+=V*z(L),A+=V*T(L);const Q=T(e.yaw)*C-z(e.yaw)*A,K=z(e.yaw)*C+T(e.yaw)*A;let N=0;e.floor&&(N=R(e.floor(e.pos.x+Q,e.pos.z+K)-e.pos.y,-.22,.241)),x.level=re(x.level,N,26,t),x.toe=q;const O=.105*T(H)+(q<0?-.181:.064)*z(H)+m(S+1);x.goal.set(C,O+x.level,A),x.orient.copy(x0(q*p,L,.02*w)),x.pole.set(w*.214+h*.57,0,-1),x.on=M&&o>=.476&&o<=.629;const Y=M?4:1,se=oe=>ut(N3,o,Y+oe),_=w>0&&i;s[`upper${k}`].rotation.set(_?-.285-.32*c:P(se(0),.369+.437*Number(M),g*c),w*(M?-.245:.276)*c,w*(_?.42+.1*c:se(1))),s[`fore${k}`].rotation.set(_?.594-.22*c:P(se(2),.68+.5*+!M,g*c),w*.21*c,-w*.138*c),s[`hand${k}`].rotation.set(-.15*c,w*.22*c,.083*w)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=T(s),i=z(s);for(let a=0;a<2;a++){const r=this.feet[a];r.on=!1;const c=r.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[a]=R(Qe(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[a].set(R(o*h.x+i*h.z,-.33,.33),R(h.y,.08,.29),R(-i*h.x+o*h.z,-.41,.41)),this.cutIn[a].x*r.d<.04&&(this.cutIn[a].x=r.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*z(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<Z(this.cutRange,t)&&(this.cutRange=G(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:a,phase:r}=e,c=z(i),l=T(i),h=a==="wheel"||a==="burst",d=a==="lunge"||a==="riposte",u=a==="heavy"||a==="finish",f=this.cutBearing,p=G(0,(e.pos.x-this.cutOrigin.x)*z(f)-(e.pos.z-this.cutOrigin.z)*T(f)),g=e.charge>0,m=g?0:this.cutRange,b=m,v=g?0:Z(m,p),x=j(.17,1.34,b),k=d?j(.8,1.89,b):0,w=u?.478:h?.51:d?.454:.359,M=j(.078,w,r)*j(.93,w+.071,r),S=j(.626,.976,r),q=j(.013,.244,r),F=h?B*j(.17,.79,r):0,L=.052*z(E*q)+.03*M+.063*x*M;o.hip.position.y-=L,o.hip.position.x+=(-.063*M+.026*q)*(1-S),o.hip.position.z+=.076*z(E*q)-.069*M,o.hip.rotation.z+=.059*M;for(let C=0;C<2;C++){const A=this.feet[C],D=A.d,H=D<0,V=H?u?.232:.022:P(w-.018-.048*x,.164,k),Q=H?w:P(u?.802:.734,.682,x),K=g?0:R((r-V)/(Q-V)),N=z(E*K),O=j(0,1,K),Y=this.cutIn[C],se=D*P(.135,.236,s),_=D*P(.061,.195,s),oe=D*(.224+.098*x),le=D*(.248+.041*x),ne=H?j(u?.805:h?.802:.734,.985,r):0,J=z(E*ne);let ae=P(Y.x,(H?le:se)+N*D*.042,O),pe=P(Y.z,(H?oe:_)-b,O)+v,Fe=(H?.067+.063*x:.041+.033*x)*N,me=(H?-.158:-.565)*N;const ke=this.cutAngle[C];let ue=ke+Qe((H?.126:-.244)-ke)*O;if(!H&&!g){const I=u?.268:.079;me-=j(I,I+.127,r)*j(I+.413,I+.15,r)*(.26+.311*x)}if(k>0){const I=j(.147,.277,r)*j(H?w:.562,H?.321:.409,r);pe=P(pe,H?-.495:.514,I*k),Fe+=(H?.035:.136)*I*k,me-=I*k*(H?.061:.394)}if(h){const I=j(.12,.298,r)*j(.803,.632,r),de=F+D*.29;ae=P(ae,D*.248*T(de),I),pe=P(pe,-D*.26*z(de),I),ue+=F,Fe=H?.109*N:.095*z(E*j(.429,.798,r))}ae=P(ae,se,ne),pe=P(R(pe,-.605,.609),_,ne),ue=P(ue,-D*.244+(h?B:0),ne),Fe+=(.035+.022*x)*J,me-=.236*J;const be=g?0:Qe(i-f),Le=ae,U=pe;ae=Le*T(be)+U*z(be),pe=U*T(be)-Le*z(be),ue+=be;const he=!h&&(g||r<=V||r>=Q&&(ne<=0||ne>=1));if(he&&A.on){const I=A.wx-e.pos.x,de=A.wz-e.pos.z,Ae=l*I+c*de,Xe=l*de-c*I;te(Ae-ae,Xe-pe)<.265&&(ae=Ae,pe=Xe,ue=i-A.lockYaw)}else he&&(A.wx=e.pos.x+l*ae-c*pe,A.wz=e.pos.z+c*ae+l*pe,A.lockYaw=i-ue,A.lockAngle=0);const Se=.102*z(me)-.18*(1-T(me));ae+=Se*z(ue),pe+=Se*T(ue);const De=e.floor,je=c,ge=l,ve=De?R(De(e.pos.x+ge*ae-je*pe,e.pos.z+je*ae+ge*pe)-e.pos.y,-.235,.241):0;A.level=re(A.level,ve,48,t),A.goal.set(ae,.105*T(me)-.18*z(me)+Fe+A.level+(1-q)*G(0,Y.y-.105),pe),A.orient.copy(x0(me,ue,0)),A.pole.set(-z(ue)+.059*D,0,-T(ue)).normalize(),A.on=he,A.planted=!1,A.toe=me,H&&this.previousTime<Q&&r>=Q&&this.footTick<=0&&b>.158&&(this.contacts.push(A.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:a}=t,r=e.s,c=s[`thigh${r}`],l=s[`shin${r}`],h=s[`foot${r}`],d=s.hip.quaternion.clone(),u=c.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(c.quaternion);const f=l.position.clone().applyQuaternion(d).add(u);d.multiply(l.quaternion);const p=h.position.clone().applyQuaternion(d).add(f);d.multiply(h.quaternion);const g=z(o),m=T(o);let b=-1;const v=(k,w)=>{const M=y(0,w,k).applyQuaternion(d).add(p),S=a?R(a(i.x+m*M.x-g*M.z,i.z+g*M.x+m*M.z)-i.y,-.26,.26):0;b=G(b,S-M.y)};if(v(.064,-.102),v(-.071,-.103),v(-.181,-.094),b<=3e-4)return;e.goal.copy(p),e.goal.y+=b+.001,e.orient.copy(d),e.pole.subVectors(f,u).normalize();const x=p.clone().sub(u).normalize();W(e.pole.dot(x))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}cloth(e,t){const{b:s,animTime:o,turnSpeed:i}=e,a=e.walk,r=e.mood==="dodge",c=r?j(0,.24,e.phase)*j(.9,.455,e.phase):a*(.23+.64*this.gait+.23*this.run),l=T(o*3.93)+.47*z(o*5.19),h=R(i,-4,4);for(const d of this.feet){const{s:u,d:f}=d,p=s[`thigh${u}`],g=K0.set(0,-1,0).applyQuaternion(p.quaternion),m=Math.atan2(-g.z,-g.y),b=Math.atan2(g.x,te(g.z,g.y)),v=-z(this.cycle*B+.46)*f;s[`robe${u}`].rotation.set(.92*G(0,m)+.375*Z(0,m)-.015+.052*v*a+.022*l,.049*f+.021*h-.06*v*c,f*.029+.92*b,"ZXY"),s[`robeEnd${u}`].rotation.set(.91*Z(0,m)+.18*G(0,m)-.016-.416*c+.051*l,.04*h-.08*v*a,f*.02+.74*b,"ZXY")}s.strap.rotation.set(.019+.483*G(0,T(B*this.cycle+.29)*a)+.021*z(o*4.12)+.58*Number(r)*c,.056*h+.061*l,-.039+.115*a*z(this.cycle*B)),s.knot.rotation.set(-.082-.73*c+.061*l+.137*a*z(this.cycle*B*2),.139*z(2.91*o)-.071*h,.077*z(o*2.07)+.13*a*z(this.cycle*B)),s.knotEnd.rotation.set(.27*T(o*4.01+.91)*(.47+.82*c)+.13*a*T(this.cycle*B*2),h*.137,.116*z(2.19*o+.63))}apply(e,t,s,o){const{b:i,speed:a,airborne:r,mood:c,phase:l}=e,h=te(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(k=>k.reset()),e.floor&&a>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>a&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let k=0;k<2;k++)this.plantedPos[k].copy(this.feet[k].goal),this.plantedRot[k].copy(this.feet[k].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||r||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=G(0,this.footTick-t);const u=c==="idle",f=c==="dodge",p=u&&e.air<.47&&!r,g=j(1.57,3.25,a),m=j(3.72,6.64,a);if(this.gait=re(this.gait,g,24,t),this.run=re(this.run,m,15,t),this.lateral=re(this.lateral,R(e.turnSpeed*a*.054,-1,1),11,t),this.lean=re(this.lean,R((a-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-a>.8&&p&&(this.kick=Z(.23,this.kick+.043)),this.lastSpeed=a,this.kick*=Math.exp(-t*15),r?this.flight=1:this.flight*=Math.exp(-t*12),p){this.previous!=="idle"&&this.feet.forEach(S=>S.on=!1);const k=P(P(1.548,2.38,this.gait),3.68,this.run),w=e.drive<-.2?-1:1,M=d>0||e.floor?d:t*a;this.cycle=M0(this.cycle+w*M/k+1),a<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.cloth(e,t)}else if(f)this.evade(e,t),this.cloth(e,t);else if(n1.has(c)&&!r){if(e.charge>0&&e.speed>.04){const k=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],w=k.map(M=>M.quaternion.clone());this.cycle=M0(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,o),k.forEach((M,S)=>M.quaternion.copy(w[S]))}else this.footwork(e,t,s);this.cloth(e,t)}else for(const k of this.feet)k.on=!1;const b=r?"jump":c;if(this.previous!==b||f&&this.previousTime>l){for(const k of this.store)k.start.copy(k.pos),k.rotation.copy(k.q);this.blend=f?.079:this.previous==="dodge"?p?.202:.143:b==="jump"?.098:p?.147:.089,this.transition=this.blend}if(this.previous=b,this.previousTime=l,this.store.length===0){const k=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","robeL","robeR","robeEndL","robeEndR","knot","knotEnd"];this.store=k.map(w=>({bone:i[w],pos:y(),q:vs(),start:y(),rotation:vs()})),this.blend=0}this.blend=G(0,this.blend-t);const v=this.blend>0&&t>0?j(0,this.transition,this.blend):0;for(const{bone:k,start:w,rotation:M}of this.store)v>0&&(k.position.lerp(w,v),k.quaternion.slerp(M,v));const x=!r&&e.air<.26&&b!=="rest"&&b!=="death";if(x&&v>0&&(n1.has(b)||p))for(const k of this.feet)k.on&&k.solve(i,1);if(x&&(v>0||!p||this.braking))for(const k of this.feet)this.clearGround(k,e);for(const{bone:k,q:w,pos:M}of this.store)M.copy(k.position),w.copy(k.quaternion)}}const Ja=new Map;function od(n){if(!Ja.has(n)){const e=S3(n);j3(e),Ja.set(n,e.finish())}return Ja.get(n)}const h1=new rt,xi=new rt,Mo=y(0,-1,0),wi=(n,e)=>{const t=new rt().setFromUnitVectors(Mo,e.normalize());return n.quaternion.copy(t),t},ki=y(),id=n=>Math.acos(R(n,-1,1));class ba{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:a,mat:r}=_2(e,t,od(s),Gc(s),o);this.model=i,this.b=a,this.mat=r,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?.948:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(c*(s==="smith"?1.12:1),c,c),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new sd;carry=new O3;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;parentRot=new rt;equipment(e){const t=this.mat.uniforms;t.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),t.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=R(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.set(-.016,-.105,-.006)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const r of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(r.quaternion);const a=ki.set(z(e)*T(t),z(t),-T(e)*T(t));h1.setFromUnitVectors(Mo,a),xi.setFromAxisAngle(Mo,s),o.weapon.quaternion.copy(i.invert()).multiply(h1).multiply(xi)}o.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*z(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=z(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-E*.5),e.tassel.rotation.set(0,.04*z(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of ns){const a=Kt(i),r=wi(e[`thigh${i}`],y(.348*a,-.041,-.247)),c=wi(e[`shin${i}`],y(-.405*a,-.019,a>0?-.151:-.018).applyQuaternion(r.clone().invert()));e[`foot${i}`].quaternion.copy(r.multiply(c).invert()).multiply(new rt().setFromEuler(new Co(-.069,1.415*a,.938*a,"YXZ"))),e[`robe${i}`].rotation.set(1.19,0,a*.73,"ZXY"),e[`robeEnd${i}`].rotation.set(-.33,.17*a,.237*a),e.strap.rotation.set(.48,.036,.29);const h=wi(e[`upper${i}`],y(a*.056,-.277,-.105)),d=wi(e[`fore${i}`],y(-.166*a,.004+a*.015,-.198+a*.004).applyQuaternion(h.clone().invert()));e[`hand${i}`].quaternion.copy(h.multiply(d).invert()).multiply(new rt().setFromEuler(new Co(.06,-a*.219,-a*(a>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e){const t=this.animTime+=e,{b:s,mood:o}=this,i=this.phase,a=this.role==="hero",r=this.role==="bandit"||this.role==="stranger",c=o==="light"||o==="reverse"||o==="finish"||o==="heavy"||o==="lunge"||o==="wheel"||o==="burst"||o==="riposte",l=o!=="rest"&&(this.armed||c||r);this.grip(a?this.carry.advance(e,l,c,this.guard>0||o==="dodge",o==="rest"||o==="death"):l),a&&(s.weapon.scale.y=1,this.sword&&s.weapon.position.set(-.016,-.105,-.006));const h=this.speed;this.walk=re(this.walk,j(.08,1.66,h),13,e);const d=j(2,6.2,h),u=this.walk;this.air=re(this.air,this.airborne?1:0,15,e),this.turnSpeed=re(this.turnSpeed,R(Qe(this.yaw-this.oldYaw)/G(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const f=this.drive<-.2?-1:1;h>.04&&(this.dirZ=re(this.dirZ,this.drive*f,12,e),this.dirX=re(this.dirX,this.side*f,12,e));const p=P(.61,1.28,d),g=R(h/(2*p),.19,2.66);this.step+=g*e*f;const m=B*this.step,b=T(m),v=z(m),x=z(t*2.31);this.stance=re(this.stance,this.sword?1:0,12,e),this.combat=re(this.combat,this.guard,18,e);const k=this.stance,w=this.combat,M=o==="impact"?z(i*E):0,S=o==="break"?j(0,.19,i)*j(1,.72,i):0,q=o==="death"?j(0,.77,i):0,F=o==="rest"?j(0,.43,i):0,L=o==="bow"?z(E*i)**1.8:0,C=(1-this.air)*(1-F),A=u*C*(1-q),D=z(E*i),H=a?.01:z(t*.414)*.025,V=u*(.58+.45*d),Q=.048*k+.071*w+.02*M+.19*S;let K=-.038-d*A*.235-.031*A-.011*x+M*.6-.48*S-.56*L,N=-.17*A*b+.15*k-.28*w,O=.025*b*A-.043*k,Y=.969+.004*x-.042*A+.021*d*A+(.019+.017*d)*z(m*2-.63)*A-Q,se=.103*b*A-.115*k,_=0,oe=0,le=1.03,ne=-1.14,J=.31,ae=1.21,pe=-.37,Fe=0;const me=o==="work"?Cc(i)*this.workWeight:0,ke=o==="heal"?j(0,.33,i)*j(1,.68,i):0;if(c){const ve=o==="wheel"||o==="burst",I=o==="lunge"||o==="riposte",de=o==="heavy"||o==="finish",Ae=o==="reverse"?-1:1,Xe=ve?.79:I?.53:de?.69:.61,we=_=j(ve?.17:I?.29:de?.358:o==="reverse"?.166:.135,Xe,i),Zt=j(0,I?.212:.17,i),ds=j(1,Xe+.034,i);oe=Zt*ds;const n0=z(E*we);K-=oe*(.11+.21*n0),N+=oe*(I?-.46+.83*we:de?-.262+.491*we:Ae*(-.73+1.39*we)),se+=oe*(I?-.27+.58*we:de?-.155+.316*we:Ae*(-.38+.64*we)),Y-=oe*(.043+n0*.079),O+=oe*(I?.104:de?.14:Ae*(-.16+.29*we)),ve&&(se+=we*B),de?(le=P(.54,-.23,we),ne=P(1.12,-.97,we),ae=P(.18,-.164,we),pe=P(2.017,-.617,we),J=P(1.3,.13,we),Fe=.39):I?(le=P(.89,-.116,we),ne=P(-.399,-.11,we),ae=P(.029,-.088,we),pe=P(.05,0,we),J=P(1.68,.093,we)):(le=Ae*P(1.04,-.71,we)+.03,ne=(Ae===1?.32:-.31)*(1-we*1.97)-.22,ae=Ae*P(2.11,-1.82,we)+(ve?-we*B:0),pe=Ae*(.64-1.12*we)-.1,Fe=Ae*E*.43,J=.32+.56*(1-n0)),ve&&we>.5&&(ae+=B)}o==="spell"&&(K+=.19*z(i*B),N-=.39*D,Y-=.11*D),o==="work"&&(K-=.123*this.workWeight+me*.311,N+=.281*me-.112*this.workWeight,Y-=.029*me,se+=.06*me,O-=.088*me),this.role==="elder"&&(K-=.162),s.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,s.hip.position.set(.028*A*v+.006*z(1.2*t),P(P(Y,.292,F),.175,q),0),s.hip.rotation.set(q*1.44,se,.039*A*v-q*.13),s.body.rotation.set(K+q*.196-.132*F,N,.005*x+O+.006*this.turnSpeed*u),s.neck.rotation.set(-.19*K-.039*S,.33*this.look-.27*N,0),s.head.rotation.set(-.66*K+(a?-.025:.015)+.027*z(t*1.9)-.24*S-.269*F+this.tilt,.67*this.look-.5*N+.052*T(t*.93)+H,-O*.46),o==="work"&&(s.head.rotation.x-=.263*this.workWeight-.03*me),s.knot.rotation.set(-.088-.5*V+.052*z(t*3)+.091*b*A,.22*z(t*2.1)-this.turnSpeed*.07,.091*z(t*2.43)+.09*v*A),s.knotEnd.rotation.set(.21*T(t*3.8+.34)*(.41+V),this.turnSpeed*.13,.14*z(t*2));const ue=j(-5,3,this.fallSpeed),be=R(.67*u+.19*d+.39*this.air);for(const ve of ns){const I=Kt(ve),de=I>0,Ae=s["thigh"+ve],Xe=s["shin"+ve],we=s["foot"+ve],Zt=s["upper"+ve],ds=s["fore"+ve],n0=s["hand"+ve],Jt=s["robe"+ve],lo=s["robeEnd"+ve],va=(this.step+(de?0:.5)+1e3)%1,ya=de?0:1,$o=.501-.103*d,hr=R((va-$o)/(1-$o)),dr=((va<$o?va/$o:1-j(0,1,hr))-.5)*p*(1-d*.21),xa=z(hr*E),yl=xa*(.127+d*.234)*A;let ho=P(I*(.076+.145*k+.04*w),dr*this.dirZ,A),_o=I*(.046+k*.096)*(1-.62*A)+dr*this.dirX*A*.75;if(oe>0&&(ho+=I*oe*.093,_o+=I*oe*.038),this.floor&&C>.9&&!q){const ct=z(this.yaw),Jo=T(this.yaw),c0=_o+I*.103,xl=this.floor(this.pos.x+Jo*c0-ct*ho,this.pos.z+ct*c0+Jo*ho);this.stepLift[ya]=re(this.stepLift[ya],R(xl-this.pos.y,-.168,.211),17,e)}const wa=G(.185,Y-.118-yl-this.stepLift[ya]),ur=Z(.8538,te(wa,_o,ho)),fr=id((ur*ur-.43**2-.424**2)/(2*.43*.424));let Dt=Ve(-ho,wa)+fr*.496,Os=-fr,r0=Ve(_o,wa);if(Dt=P(Dt,de?-.13+.57*ue:.97+.18*ue,this.air),Os=P(Os,de?-.42-.98*ue:-1.12,this.air),Dt=P(Dt,1.32,F),Os=P(Os,-2.22,F),r0=P(r0,I*.84,F),Dt=P(Dt,.052,q),Os=P(Os,-.23,q),Ae.rotation.set(Dt,-.36*se*(o==="wheel"||o==="burst"?0:1)-.058*I,r0,"ZXY"),Xe.rotation.set(Os,0,-I*F*.26),we.rotation.set(-(Dt+Os)*(.987-.22*xa)-xa*.53+this.air*.362,0,-r0*.89),Jt.rotation.set(.42*Dt-be*.33-.07+.053*x,-.093*I-.09*b*I*u,I*(.048+u*.093)+.26*r0),lo.rotation.set(-.57*be+.115*z(t*3.8+I)+.14*v*I*u-.075,.069*I+this.turnSpeed*.05,-.041*I+.059*z(t*2.6+I)),a){const ct=.022*z(t*3.17+I)+.041*v*I*u;Jt.rotation.set(.88*G(0,Dt)+.31*Z(0,Dt)-.095*be+ct,.084*I*u,-.016*I+r0*.86,"ZXY"),lo.rotation.set(.78*Z(0,Dt)+.27*G(0,Dt)-.19*be+ct,-.119*I*u,.01*I+r0*.77,"ZXY")}const Zo=-b*I;let Ue=-.155+.043*T(t*2.34)+Zo*A*(.41+d*.39)-.27*d*A,Et=.052*I+.162*Zo*A,jt=I*(.222+.087*u+.084*k+.016*x),$e=.26+.047*x+.91*d*A+.24*A;if(de&&this.sword){Ue=P(Ue,-.284+.24*Zo*A,.81),$e=P($e,.61+.137*Zo*A,.86),jt=.433+.103*A;const ct=w*(1-oe);Ue=P(Ue,.814,ct),Et=P(Et,.13,ct),jt=P(jt,.116,ct),$e=P($e,1.18,ct),oe>0&&(Ue=P(Ue,ne+E/2-J*.513-K,oe),Et=P(Et,-le-N-se*(o==="wheel"||o==="burst"?0:.814),oe),jt=P(jt,.019,oe),$e=P($e,J,oe))}if(!de){if(a&&c){const ct=o==="lunge"||o==="riposte",Jo=o==="reverse"?1-_:_,c0=j(0,.524,Jo);Ue=P(Ue,P(.693,ct?-1.03:-.734,c0),oe),Et=P(Et,P(-.49,.028,c0),oe),jt=P(jt,P(-.144,-.615,c0),oe),$e=P($e,P(1.047,.337,c0),oe)}else Ue-=oe*.96,$e+=oe*.59,jt-=oe*.33;if(Ue=P(Ue,.75,w),Et=P(Et,-.36,w),$e=P($e,1.25,w),o==="spell"||o==="point"){const ct=o==="point"?i:D;Ue=P(Ue,1.31,ct),$e=P($e,.28,ct),jt=P(jt,-.058,ct),Et=P(Et,-.15,ct)}Ue=P(Ue,.53,ke),$e=P($e,1.967,ke),Et=P(Et,-.556,ke)}o==="work"&&de&&(Ue=-.21,$e=.354,jt=.37),o==="reach"&&(Ue=P(Ue,.882,D),$e=P($e,.68,D)),Ue=P(Ue,-.73+I*.39,this.air),jt+=I*.66*this.air,Ue+=.38*F,$e+=.97*F,jt+=I*.67*q+I*.35*M,Zt.rotation.set(Ue,Et,jt,"YXZ"),ds.rotation.set($e,0,-I*.051),n0.rotation.set(.056*x-.16*w,0,-.073*I)}s.back.rotation.set(-.09-.53*be-.057*T(t*2.4)+.069*b*A,.12*z(t*1.4)+this.turnSpeed*.066,-.14+.076*z(t*1.76)),s.backEnd.rotation.set(.13*z(t*3.7+1.7)+.14*u*v-.19*be,this.turnSpeed*.053,.13*T(t*1.88+1.1)),s.strap.rotation.set(-.069+u*.171*b,.09*x,-.044+.036*v*u),a&&(s.strap.rotation.set(.13+.59*G(0,b*u)+.069*z(t*4.2),.07*x,-.082+.091*v*u),s.body.position.y=.147,s.scabbard.position.set(.167,.392,.149),s.scabbard.scale.set(.854,.869,.901),s.scabbard.rotation.set(-.031-.017*v*A,0,-.433+.012*z(t*1.95),"YXZ"));const Le=a&&c?L3(o):void 0;Le&&(ae=ut(Le,i,1),pe=ut(Le,i,2),C3(this,Le,j(0,.107,i)*j(1,.897,i))),a&&this.movement.apply(this,e,k,w);const U=o==="dodge"?j(0,.17,i)*j(.923,.476,i):0,he=P(1.36+.13*b*A+U*1.18,-.83,w),Se=P(-.49+.12*z(t*1.53)*A+U*.62,.69,w),De=Le?1:oe;this.poseWeapon(P(he,ae,De),P(Se,pe,De),P(.35,Fe,oe)),a&&(this.carry.apply(this,e),this.carry.follow(this,e),(o==="heavy"||o==="finish")&&this.carry.overhead(this,_,oe),this.carry.tassel(this,e));const je=this.mat.uniforms,ge=(t+1.3)%4.671;if(je.uBlink.value=G(q,j(.007,.074,ge)*j(.194,.104,ge)),a){const ve=R(.44*oe+.37*oe*z(E*_)+.55*w+.19*d*A+.49*U+M);je.uMuscle.value.set(ve,1-s.foreR.quaternion.w**6,1-s.foreL.quaternion.w**6);const I=z(4.3*t)*.0019+.0013*z(7*t);je.uWisps.value.set(I-.0018*this.turnSpeed,7e-4*x+.003*A*(1-.7*v),.0013+.0035*A+.0084*A*d+.012*U+.0011*z(3*t));const de=(.0034+.0034*z(t*.91))*Math.tanh(9*z(t*1.04)+1.53*z(t*3.2));je.uFocus.value.set(R(.012*this.look+.002*this.turnSpeed+de*(1-k),-.013,.013),R(.0011*z(t*3.07)+.0028*z(t*.61)+.011*this.tilt,-.009,.009)),je.uBlink.value=G(je.uBlink.value,.21*ve+.46*M)}if(je.uGrasp.value.set(this.sword?1:.085+u*.51+U*.52,o==="heal"?ke*.8:o==="heavy"||o==="finish"?.12+.88*oe:.04+u*.56+w*.28+U*.57),je.uSeal.value=0,je.uSteel.value=this.steel,je.uStrike.value=R(this.hit),je.uFade.value=R(this.opacity),a&&(je.uGrasp.value.x=P(je.uGrasp.value.x,1,j(.22,.332,this.carry.progress))),o==="work"&&p2(this),a&&F>.96&&this.seated(),a||this.role==="smith")for(const ve of ns){const I=s[`upper${ve}`],de=s[`cap${ve}`];ki.copy(Mo).applyQuaternion(I.quaternion),ki.y-=.35,xi.setFromUnitVectors(Mo,ki.normalize()),de.quaternion.identity().slerp(xi,.45)}}}class ad{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;right=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0}look(e){const t=e.lookX*this.sensitivity,s=e.lookY*this.sensitivity;this.yaw=Qe(this.yaw+t*.00257),this.pitch=R(this.pitch-s*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=R(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=Z(1,this.shake+e)}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,a=this.pending;this.pending=!1;const r=o.armed||!!t,c=o.speed,l=R((1.3-i.aspect)/.71),h=this.time+=e,d=j(3.1,6.2,c);let u=this.range+(this.photo?0:(r?.89:0)+d*.53+l*.74),f=this.shift*(this.photo?1:r?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const L=t.x-s.x,C=t.z-s.z,A=te(L,C);this.yaw=gs(this.yaw,Ve(L,-C),9,e),this.pitch=re(this.pitch,R(Ve(t.y-s.y-.87,A+u),-.51,.241),7.4,e),u+=.32,f=.409}this.offset=a?f:re(this.offset,f,5.7,e),this.dist=a?u:re(this.dist,u,7.4,e);const p=z(this.yaw),g=T(this.yaw),m=z(this.pitch),b=T(this.pitch);this.right.set(g,0,p),this.away.set(-p*b,-m,g*b);const v=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,x=s.y+v+(o.airborne?-.09:0)+.009*o.walk*z(o.step*B*2);(a||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,x,s.z),this.pivot.x=re(this.pivot.x,s.x,19,e),this.pivot.z=re(this.pivot.z,s.z,19,e),this.pivot.y=re(this.pivot.y,x,o.airborne?13:11,e);const k=this.offset<0?this.right.clone().negate():this.right,w=this.collision.cameraDistance(this.pivot,k,W(this.offset));this.focus.copy(this.pivot).addScaledVector(k,w);const M=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=a?M:Z(M,re(this.actual,M,10,e));const S=j(.39,1.81,this.actual);S<1&&(this.focus.lerp(this.pivot,1-S),this.actual=Z(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const q=this.shake*this.shakeScale;i.position.x+=.037*q*T(h*117.6),i.position.y+=.046*q*z(h*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*q*z(h*73)),this.speedFov=re(this.speedFov,this.photo?0:d*4.3+Number(r)*2,4,e);const F=R(this.fov+this.speedFov+l*7,22,87);W(i.fov-F)>.02&&(i.fov=F,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:j(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(nd.set(-.22,.93,.31))}}const nd=y(),rd={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},cd={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class ld{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=rd[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=R(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,a=s.clientY-o.y;W(i)+W(a)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=a*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(W(s.movementX)<360&&(this.lookX+=s.movementX),W(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex=s.gamepad.index}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&(this.padIndex=-1,this.gamepad=!1,this.reset())})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;oldLock=!1;aimTouch=-1;padTime=0;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=a=>{if(s!==a.pointerId)return;const r=e.getBoundingClientRect(),c=r.width*.39,l=(a.clientX-r.x-r.width*.5)/c,h=(a.clientY-r.y-r.height*.5)/c,d=te(l,h);this.joyRun=d>1.17,this.joyX=l/G(1,d),this.joyY=-h/G(1,d),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",a=>{!this.live||s!==-1||(a.preventDefault(),s=a.pointerId,e.setPointerCapture(s),o(a))}),e.addEventListener("pointermove",o);const i=a=>{s===a.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const a=navigator.getGamepads?.()?.[G(0,this.padIndex)];if(a){this.padIndex=a.index;const c=l=>Math.sign(l)*R((W(l)-.115)/.885);s+=c(a.axes[0]||0),o-=c(a.axes[1]||0),this.lookX+=c(a.axes[2]||0)*e*952,this.lookY+=c(a.axes[3]||0)*e*756,W(a.axes[0])+W(a.axes[1])>.2&&(this.gamepad=!0);for(const[l,h]of Object.entries(cd)){const d=+l,u=a.buttons[d]?.pressed;u&&!this.padPressed.has(d)?(this.gamepad=!0,this.padPressed.add(d),this.live?this.put("pad"+l,h):this.onMenuKey(d===0?"confirm":d===1?"cancel":d===4?"prev":d===5?"next":d===12?"up":d===13?"down":d===14?"left":d===15?"right":h)):!u&&this.padPressed.has(d)&&(this.padPressed.delete(d),this.lift("pad"+l))}}const r=G(1,te(s,o));this.moveX=s/r,this.moveZ=o/r}}const el=1,tl="skyfall.shijing.slot.1",sl="skyfall.shijing.options.1",Bo=n=>n==="old"?"父亲旧剑":"照水",Bn=n=>n==="blade"?"裂石":"回风",ol=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!1,auto:!0,sensitivity:1,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),Vi=()=>({schema:el,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:St.slice(0,6).map(n=>n.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),fe=(n,e)=>n.flags.includes(e),Je=(n,e)=>{n.includes(e)||n.push(e)},oa=n=>["petal","bamboo","spring"].filter(e=>fe(n,e)).length,vt=n=>110+(n.level-1)*14+Ye(n,"root")*10+Ye(n,"hp"),Ps=n=>92+(n.level-1)*5+Ye(n,"step")*4+Ye(n,"energy"),Nt=n=>68+(n.level-1)*6+Ye(n,"soul")*5+Ye(n,"mp"),Vo=n=>60+(n.level-1)*6+Ye(n,"root")*4+Ye(n,"poise"),To=n=>3+Number(fe(n,"salve"))+Number(fe(n,"cup")),Uo=n=>n.level>=10?1/0:58+25*n.level+3*(n.level-1)**2,rr=n=>14+(n.level-1)*2+Ye(n,"force")+Ye(n,"attack")+(n.weapon==="old"?n.oldRank*4:6+n.waterRank*4),il=(n,e)=>{const t=e==="old"?n.oldRank:n.waterRank;return{copper:22+t*18,ore:1+t}},hd=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],Ui=n=>Me(n/3600)+" 时 "+String(Me(n/60)%60).padStart(2,"0")+" 分";function en(n){if(!n||typeof n!="object")return!1;const e=n;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function dd(){try{return al(localStorage.getItem(tl))}catch{return null}}function al(n){try{if(!n)return null;const e=JSON.parse(n);if(!e||e.schema!==el||!en(e.loc)||!e.updated)return null;const t=Vi();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:G(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(a=>typeof a=="string"&&a.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=R(Me(t.level),1,10),t.chapter=R(Me(t.chapter),0,5),Hh(t),t.quick=R(Me(t.quick),0,3),t.hp=R(t.hp,1,vt(t)),t.mp=R(t.mp,0,Nt(t)),t.doses=R(Me(t.doses),0,To(t)),t.charge=R(t.charge,0,100),t.oldRank=R(Me(t.oldRank),0,3),t.waterRank=R(Me(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&fe(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),en(e.pin)&&(t.pin=s(e.pin)),en(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),Je(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function nl(n){try{return n.updated=Date.now(),localStorage.setItem(tl,JSON.stringify(n)),!0}catch{return!1}}function ud(){const n=ol();try{const e=JSON.parse(localStorage.getItem(sl)||"{}");for(const t of Object.keys(n))typeof e[t]==typeof n[t]&&Object.assign(n,{[t]:e[t]});n.gamma=R(n.gamma,.65,1.5),n.zoom=R(n.zoom,2,6),n.view=R(n.view,40,74),n.scale=R(n.scale,.6,1.5),[0,30,45,60,90,120].includes(n.fps)||(n.fps=0),n.bloom=R(n.bloom,0,2),n.vignette=R(n.vignette),n.foliage=R(n.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(n.weather)||(n.weather="auto"),n.quality=R(Math.round(n.quality),0,3),n.sensitivity=R(n.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])n[t]=R(n[t])}catch{}return n}function rl(n){try{localStorage.setItem(sl,JSON.stringify(n))}catch{}}const Re=(n,e,t,s,o,i=2.31,a=0,r="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,yaw:a,zone:r}),_t=[Re("father","林铁匠","person",10.98,-6,2.94,.18),Re("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),Re("seller","阿芷","person",-7.3,-4.57,2.59,2.37),Re("hunter","顾山","person",-93.9,-87.2,2.88,4.57),Re("guide","白衣客","person",-1.7,-99.3,3.12,2.53),Re("well","古井","well",0,0,3.72),Re("home","枫下","circle",3.26,5.36,2.31,.08),Re("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),Re("forest","听竹亭","circle",53.43,34.42,2.4,.12),Re("pass","山门","circle",6.11,-86.12,2.4,.14),Re("summit","望云台","circle",-90.2,-105.96,2.4,.39),Re("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),Re("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),Re("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),Re("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),Re("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),Re("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),Re("walkBox","栈道木箱","chest",54.61,-82.6,2.26,2.96),Re("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),Re("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),Re("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),Re("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),Re("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),Re("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),Re("anvil","铁砧","forge",11.41,-6.99,2.27,.17),Re("gate","界碑","monument",118.14,-168.32,2.62,2.31),Re("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),Re("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),Re("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[n,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.63,53.32],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())_t.push(Re("herb"+n,"青心草","herb",e,t,2.01,n*1.5));for(const[n,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())_t.push(Re("ore"+n,"赤铜矿","ore",e,t,2.18,.12*n,n>=12?"under":"surface"));const Be=Object.fromEntries(_t.map(n=>[n.id,n])),tn=_t.filter(n=>n.kind==="circle"),fd=_t.filter(n=>n.kind==="seal"),qt=(n,e,t,s,o,i=9,a="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,zone:a}),cr=[qt("petal","失心樵夫","shade",-78.25,50.67,7),qt("spring","失心渔夫","shade",-48,-29.32,7.3),qt("bamboo","失心猎户","shade",47.44,56.18,7.1),qt("hill","山匪","duelist",-5.44,-61.15,8),qt("brook","山匪","duelist",66,-6.21,7.8),qt("wild","失心猎户","shade",-98.91,-68.22,7.3),qt("upper","浊影剑客","duelist",76.39,-134.58,7.3),qt("step","山匪","duelist",-27.87,-124.41,7.6),qt("cliff","浊影剑客","duelist",136.5,-130,7.5),qt("valley","失心樵夫","shade",-19.13,86.9,8.4),qt("lake","失心渔夫","shade",-46.27,70.39,7.9),qt("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),qt("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),qt("boss","黑衣人","boss",1.44,-104.9,12.5)],ia=Object.fromEntries(cr.map(n=>[n.id,n])),pd=_t.filter(n=>n.kind==="herb"),d1=_t.filter(n=>n.kind==="chest");function Xo(n,e){return e.id==="father"?n.chapter<4:e.id==="guide"||e.id==="memory"?n.chapter>=4:e.kind==="seal"?!fe(n,e.id):e.kind==="blade"?!fe(n,"riverSword"):e.kind==="herb"||e.kind==="ore"?!n.opened.includes(e.id):!0}const cl={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function sn(n,e){let t=1/0,s;for(const o of e){const i=ze(n.loc,o)+(n.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function e0(n,e=n.target){let t=e==="main"?hd[n.chapter]:cl[e],s="",o="",i=null,a=!1;if(e==="main")switch(n.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=Be.father;break;case 1:{const r=fd.filter(l=>!fe(n,l.id)),c=sn(n,r);o="平息浊痕  "+oa(n)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=c||Be.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=Be.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=ia.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=Be.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=fe(n,"ember")?null:Be.memory,a=!0}else if(e==="herbs"){a=fe(n,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const r=fe(n,"needHerbs")&&n.herbs<3;o=a?"药葫芦已扩充":r?"采青心草  "+n.herbs+" / 3":"拜访姜婆婆",i=a?null:r&&sn(n,pd.filter(c=>Xo(n,c)))||Be.aunt}else if(e==="letter")a=fe(n,"letterDone"),o=a?"家书已送达":fe(n,"answer")?"将回信带给阿芷":fe(n,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=a?null:fe(n,"letter")&&!fe(n,"answer")?Be.hunter:Be.seller;else if(e==="spring")a=fe(n,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=a?"已取得照水":n.loc.zone==="surface"?"沿古井下到暗河":n.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=a?null:n.loc.zone==="surface"?Be.well:n.cleared.includes("watcher")?Be.blade:ia.watcher;else if(e==="vista"){const r=Ne.filter(c=>!n.seen.includes(c.id));a=!r.length,o="踏访石井村  "+(13-r.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=sn(n,r.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:a}}function aa(n){const e=n.pin||e0(n).dest;return!e||e.zone===n.loc.zone?e:n.loc.zone==="under"?Be.rope:Be.well}const md={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},bd=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class gd{constructor(e,t,s){this.r=e,this.w=t,this.e=s;function o(i,a,r=[],c=0){const l=new ba(e,t.surface,a,i.name);l.model.visible=!1,l.pos.set(i.x,t.land.support(i.x,i.z),i.z),l.yaw=i.yaw,l.floor=t.land.support;const h={a:l,q:i,route:r,next:1,wait:c*.81,phase:0,working:!1};return a==="smith"&&(h.hammer=u2(l),l.workWeight=1),a==="vendor"&&r.length&&(l.mat.uniforms.uIndex.value=2),h}for(const i of _t){if(i.kind!=="person")continue;const a=o(i,md[i.id]);this.cast.set(i.id,a),this.all.push(a)}for(const[i,[a,r,c]]of bd.entries()){const[l,h]=c[0];this.all.push(o({id:"passer"+i,kind:"person",name:r,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},a,c,i))}}r;w;e;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a,q:r,route:c}=i,l=ze(a.pos,t.pos),h=ze(a.pos,this.r.cam.position),d=Xo(s,r)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(a.model.visible=d,!d)continue;a.opacity=1-j(47,57,h);const u=o===r.id,f=Ve(t.pos.x-a.pos.x,a.pos.z-t.pos.z),p=r.id==="father",g=l<(p?i.working?3.11:3.56:2.87)||u;let m=0,b=g?f:r.yaw;if(p){const v=this.time/1.616%1;i.working=!g,a.workWeight=re(a.workWeight,!g&&W(Qe(a.yaw-.205))<.21?1:0,14,e),g?a.action("work",i.phase):(a.action("work",v),i.phase<Hi&&v>=Hi&&a.workWeight>.99&&(a.action("work",Hi),this.e.cue("forge",Lc.clone(),.87,a)),b=.205),g||(i.phase=v)}else if(c.length){const v=c[i.next];i.wait-=e;const x=v[0]-a.pos.x,k=v[1]-a.pos.z,w=Ve(x,-k);if(g||(b=w),!g&&i.wait<0&&W(Qe(w-a.yaw))<.68){const M=a.pos.clone();this.w.land.move(a.pos,z(w)*e*1.23,-T(w)*e*1.23,.269),te(x,k)<.32||ze(M,a.pos)<.001&&e>.002?(i.next=(i.next+1)%c.length,i.wait=i.next===1?3.87:.56):m=1.23}}else u&&o==="guide"&&s.chapter===4?a.action("point",.98):!u&&r.id==="aunt"?a.action("bow",.27+.114*z(this.time*1.45)):a.action("idle",0);a.yaw=gs(a.yaw,b,u?6.72:3.81,e),a.look=g?R(-Qe(f-a.yaw),-.71,.71):.32*z(this.time*.83+r.x),a.tilt=g?R((t.pos.y-a.pos.y)*.23,-.16,.17):0,a.speed=re(a.speed,m,11,e),a.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=ze(t.pos,s);if(o<.61&&W(s.y-t.pos.y)<1.2){const i=Ve(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,z(i)*(.613-o),T(i)*(.613-o),.349,e.airborne)}}}}const Vn=7528399,vd=16373380;function yd(n,e){const o=e?1.62:1.14;n.cyl(0,-.147,0,o,.351,"slab",8028797,24,o-.044),n.cyl(0,.036,0,o*.86,.041,"granite",7370873,32);for(const i of[.393,.64,.91,.978]){const a=o*i;n.ring(0,.058,0,a,a,.017,"bronze",i===.64?10194541:Ge,58,5)}for(let i=0;i<16;i++){const a=i/16*B,r=n.frame(0,.066,0,a);if(i%2)r.box(0,0,o*.551,.012,.022,.667*o,"bronze",10454370),r.box(0,0,o*.79,.074,.023,.075,"bronze",Ge,.785);else{for(let c=0;c<3;c++){const l=(.68+c*.08)*o;if(i/2&1<<c)r.box(0,0,l,.298,.012,.046,"bronze",Ge);else for(const h of[-.097,.097])r.box(h,0,l,.119,.012,.041,"bronze",Ge)}r.box(0,0,o*.496,.134,.025,.132,"bronze",12756861,.785),r.box(0,.018,o*.493,.091,.016,.091,"granite",5595995,.785)}}n.cyl(0,.06,0,o*.368,.043,"slab",4345938,32),n.ring(0,.082,0,o*.287,o*.287,.013,"metal",Ge,40,5);for(let i=0;i<8;i++)n.frame(0,.08,0,i*E/4).patch("bronze",Ge,5,4,(r,c,l)=>l.set((r-.5)*.137*z(c*E),.009+.017*z(c*E)*z(r*E),.367*c),.14,.35);if(n.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const i of[-1,1]){const a=n.frame(i*1.25,0,-1.1);a.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),a.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),a.cyl(0,.938,0,.295,.095,"bronze",Ge,8),a.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let r=0;r<6;r++)a.frame(0,.916,0,r*E/3).rod(y(0,0,.12),y(0,.293,.257),.045,.012,"bronze",Ge,6)}}function u1(n,e){const t=e==="seal",s=e==="soul",o=t?15876632:s?16759872:Vn,i=t?.56:s?.31:e==="eye"?1.054:.73;n.ring(0,0,0,i,i,.009,"bright",o,58,4),n.ring(0,.021,0,i*.962,i*.962,.004,"bright",o,58,4);for(let a=0;a<8;a++){const r=n.frame(0,0,0,a*E/4);r.box(0,0,i,.068,.012,.068,"bright",o,.785),r.box(0,-.013,i*.881,.012,.014,i*.14,"bright",o);for(let c=0;c<3;c++)r.box(.071+c*.04,0,i-.014,.01,.012,.045,"bright",o)}for(const a of[-1,1])n.frame(0,0,0,a*E/2).patch("bright",o,1,27,(c,l,h)=>{const d=i*(.87-.69*l),u=B*l;h.set(d*T(u),.034+l*.603+c*.009*z(l*E),d*z(u))},1,.7,(c,l)=>.4+.65*z(l*E))}function xd(n,e){n.box(0,.238,0,.956,.46,.541,"timber",10249018),n.box(0,.046,0,1.05,.095,.617,"metal",ot),n.box(0,.456,0,1.041,.061,.629,"bronze",Ge),n.box(0,.484,0,.944,.05,.487,"dark"),n.box(0,.517,0,.833,.071,.419,"bright",vd),n.box(0,.538,0,.585,.053,.371,"linen",8922916),n.box(0,.394,.331,.133,.181,.036,"bronze",Ge),n.ring(0,.414,.342,.048,.048,.015,"metal",ot,11,4);for(const o of[-1,1]){n.box(o*.417,.259,0,.069,.42,.604,"metal",ot);for(const i of[.106,.239,.379])n.ball(o*.415,i,.308,.016,.016,.012,"bronze",Ge,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let o=0;o<6;o++){const i=(o-2.5)*.303;s.box(0,-.119+.382*T(i),.382*z(i),1.034,.055,.118,"wood",13011798,$(i,0,0));for(const a of[-1,1])s.box(.417*a,-.118+.382*T(i),.382*z(i),.054,.079,.125,"metal",ot,$(i,0,0)),s.box(.506*a,.019+.169*T(i),.281*z(i),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Ge),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function wd(n,e){const t=ce(e*391+78);for(let o=0;o<12;o++){const i=n.frame(0,.014,0,o*B/12),a=.23+.26*t(),r=.27*t();i.patch("plain",X(o%3===0?3245655:7250243,.73+t()*.4),4,6,(c,l,h)=>{h.set((c-.5)*.121*z(E*l),a*z(l*2.24),l*r+.017*z(c*E))},.091,.28,(c,l)=>.44+l*.81)}n.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=n.frame(0,.546,0,.54);for(let o=0;o<7;o++)s.frame(0,0,0,o*B/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,$(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function kd(n,e){const t=ce(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const o=.34*t()-.17,i=.34*t()-.17,a=n.frame(o,-.039,i,$(.47*(t()-.5),s*2,.73*(t()-.5))),r=.18+t()*.37;a.loft([[-.043,.109],[.162,.142],[r,.074],[r+.074,.003]],"granite",X(3287346,.31+1.33*t()),6),a.ring(0,r-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function zd(n,e){const t=ce(e);for(let s=0;s<6;s++){const o=n.frame(t()*.41-.19,0,t()*.42-.2,$(t()-.44,0,t()-.63)),i=.119+t()*.249;o.loft([[-.079,.09],[i*.56,.13],[i,.098],[i+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),o.ring(0,i,0,.089,.093,.008,"bright",15767862,6,3)}}function Sd(n,e,t){switch(e.kind){case"eye":case"circle":yd(n,e.kind==="eye");break;case"herb":wd(n,t);break;case"ore":zd(n,t);break;case"seal":kd(n,e.id);break;case"monument":case"tablet":{n.box(0,.122,0,1.78,.358,.92,"granite",11842982),n.box(0,.439,0,1.047,.321,.693,"slab",13026488),n.box(0,1.43,0,.981,1.762,.438,"slab",9013382),n.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),n.box(0,2.4,0,1.37,.26,.645,"granite",11512219),n.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)n.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Ge,$(0,0,.785));break}case"blade":{n.cyl(0,.226,0,.772,.41,"granite",12171953,8,.614),n.cyl(0,.421,0,.474,.26,"slab",7634291,8,.294),n.ring(0,.555,0,.288,.288,.021,"bright",Vn,21,4),jc(n,0,.54,0,.08),n.box(-.037,.986,.014,.018,.91,.017,"bright",Vn,$(0,0,.08));break}case"ember":{n.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),n.box(.092,.216,0,.159,.151,.241,"metal",ot,.25),n.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class Md{constructor(e,t){this.r=e,this.world=t;for(const[o,i]of _t.entries()){if(["person","well","rope","forge"].includes(i.kind))continue;const a=i.zone==="under"?t.cave:t.land,r=i.zone==="under"?t.under:t.surface,c=a.floor(i.x,i.z),l=y(i.x,c,i.z),h=new Ze(0),d=new Ze;i.kind==="chest"?xd(h,d):Sd(h,i,o);const u=h.finish(e,r,i.name);u.position.copy(l),i.zone==="surface"&&["circle","eye"].includes(i.kind)&&u.quaternion.setFromUnitVectors(y(0,1,0),sr(i.x,i.z)),u.rotateY(i.yaw);const f={q:i,body:u,pos:l};if(i.kind==="chest"&&(f.lid=d.finish(e,u,"匣盖"),f.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(i.kind)){const p=new Ze(0);u1(p,i.kind),f.fx=p.finish(e,u,"灵纹")}this.entries.push(f)}const s=new Ze(0);u1(s,"soul"),s.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=s.finish(e,e.root,"残魂")}r;world;entries=[];souls;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const a=i.q,r=a.zone===this.world.zone&&Xo(s,a)&&i.pos.distanceToSquared(o)<(a.kind==="herb"||a.kind==="ore"?1024:5776);i.body.visible=r,r&&(i.lid&&(i.lid.rotation.x=re(i.lid.rotation.x,s.opened.includes(a.id)?-1.834:0,7,t)),i.fx&&(i.fx.visible=a.kind!=="circle"||s.circles.includes(a.id),i.fx.position.y=(a.kind==="blade"?.573:.187)+(a.kind==="seal"?.553:.048)*(.5+.5*z(e*1.76+a.x)),i.fx.rotation.y=e*(a.kind==="seal"?-1.416:.338),a.kind==="seal"&&(i.fx.rotation.x=.34*T(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:a}=s.souls;this.souls.position.set(i,this.world.c.support(i,a)+.11+.063*z(e*2.66),a),this.souls.rotation.y=e*.88}}}class jd{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const ks=(n,e,t,s,o,i,a,r)=>({duration:n,hit:e,damage:t,poise:s,reach:o,arc:i,cost:a,drift:r}),Qs={light:ks(.529,.376,1,11,2.35,1.235,10,.475),reverse:ks(.512,.394,1.04,14,2.47,1.4,11,.47),finish:ks(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:ks(.874,.564,1.97,35,2.77,.96,22,.932),lunge:ks(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:ks(.876,.413,2.24,31,3.59,E,19,.68),spell:ks(.808,.476,2.09,22,13,.677,8,0),burst:ks(1.41,.461,4.88,69,5.71,E,0,1.17),riposte:ks(.952,.414,4.1,0,2.78,.81,0,.68)},on=n=>Object.hasOwn(Qs,n),zs=(n,e)=>Ve(e.x-n.x,n.z-e.z),gt=(n,e)=>n.clone().add(y(0,e,0)),an=(n,e,t)=>1-(1-j(n,e,t))**2,qd={shade:64,duelist:93,watcher:235,boss:354},Td={shade:46,duelist:64,watcher:86,boss:105},Fd={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},Ad={shade:14,duelist:18,watcher:24,boss:25};class Ld{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new ba(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(qd[this.kind]*s),this.guard=0,this.maxGuard=Td[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%B,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class Cd{constructor(e,t,s,o,i,a,r,c,l){this.r=e,this.hero=s,this.input=i,this.cam=a,this.prefs=c,this.e=l,this.s=r,this.c=o,this.all=cr.map((h,d)=>new Ld(e,t,h,d))}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;buffer="";queue=0;runTime=0;strolling=!1;dodgeBuffer=0;guardBuffer=0;jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!fe(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=Ps(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.current=null,this.hero.movement.reset(),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68)}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=G(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=R(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=G(this.autoStow,e),this.hero.armed=!0}search(e,t=this.cam.yaw){let s=null,o=1/0;for(const i of this.all){if(!i.active||i.hp<=0||i.distance>e||W(i.pos.y-this.p.y)>3.4)continue;const a=W(Qe(zs(this.p,i.pos)-t)),r=i.distance+Z(5,a*2.7)-(i.aggro?1.8:0);r<o&&(o=r,s=i)}return s}set(e,t,s=0,o=0,i=0,a=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:a},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=te(e,t)<.1,i=o?this.cam.yaw+E:Ve(e,-t),a=this.lock?zs(this.p,this.lock.pos):o?this.cam.yaw:i,r=z(i-s.yaw);this.lead=W(r)>.27?Math.sign(r):-this.lead,s.movement.beginEvade(s.yaw,i,a,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",B3,z(i),-T(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",a=e==="spell"?uc(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<a){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const r=Qs[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(r.cost))return;s.mp-=a,i&&(this.artCD=4.6*Ii(s)),e==="spell"&&(this.spellCD=5.9*Ii(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=e==="riposte"?o:this.lock||this.search(e==="spell"?13.6:r.reach+r.drift+1);let l=c?zs(this.p,c.pos):this.cam.yaw;!c&&this.velocity.lengthSq()>.67&&e!=="spell"&&(l=this.hero.yaw);const h=c?Z(r.drift,G(0,ze(this.p,c.pos)-.938)):r.drift,d=y().copy(this.p);h>0&&this.c.move(d,z(l)*h,-T(l)*h);const u=R((d.x-this.p.x)*z(l)-(d.z-this.p.z)*T(l),0,h);this.hero.movement.beginCut(this.hero,u,l),this.set(e,r.duration,z(l),-T(l),t,c||null),this.current.advance=u,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=Tn(this.s);if(!jn(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":Ks[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=vt(this.s))&&(!e.mp||this.s.mp>=Nt(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=Qs[e];let i=0;for(const a of this.all){if(!a.active||a.hp<=0||W(a.pos.y-this.p.y)>2.62||e==="riposte"&&a!==t.lock)continue;const r=ze(a.pos,this.p);if(r>o.reach+.14)continue;const c=zs(this.p,a.pos);if(W(Qe(c-this.hero.yaw))>o.arc&&r>1||e==="spell"&&t.lock&&a!==t.lock&&ze(t.lock.pos,a.pos)>2.36)continue;const l=e==="riposte"||Math.random()<cc(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(rr(s)*o.damage*h*Gh(s,e)*(l?lc(s):1)*(a.boss?.94:1));this.hurtFoe(a,d,o.poise*(1+t.charge*.71)*Mn(s)*(e==="burst"&&s.element===0?1.15:1),l,e),i++,e==="spell"&&this.e.cue("crystal",gt(a.pos,1.17),1.5)}i>0&&(this.freeze=G(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=Z(vt(s),s.hp+18+(s.school===6?Math.round(vt(s)*.1):0)),s.mp=Z(Nt(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=Z(Nt(s),s.mp+(s.element===1?6.5:4.8)*Z(i,2)),s.school===6&&(s.hp=Z(vt(s),s.hp+2*Z(i,2)))),e!=="burst"&&this.spark(7.6*Z(2,i))))}hurtFoe(e,t,s,o,i){e.hp=G(0,e.hp-t),e.guard=Z(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(gt(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",gt(e.pos,1.26),o?1.54:1,e.a);const a=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):a?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const r=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,z(this.hero.yaw)*r,-T(this.hero.yaw)*r,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",gt(e.pos,1.25)),this.e.damage(gt(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),Je(this.s.cleared,e.id),this.e.damage(gt(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=Qs[s],i=o.reach+(e.elite?.22:0),a=ze(this.p,e.pos),r=W(this.p.y-e.pos.y);if(this.isDead||r>2.5||a>i||W(Qe(zs(e.pos,this.p)-e.a.yaw))>o.arc+.13)return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(gt(this.p,1.86),"无隙","parry"));return}const c=this.guard&&W(Qe(zs(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=G(2,Math.round(Ad[e.kind]*h*l*98/(98+hc(this.s))));if(c&&this.parry>0){e.guard=Z(e.maxGuard,e.guard+G(25,o.poise*2.21)*Mn(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=Z(Nt(this.s),this.s.mp+8),this.armor=G(0,this.armor-22),this.energy=Z(Ps(this.s),this.energy+18),this.e.damage(gt(this.p,1.84),"卸势","parry"),this.e.cue("parry",gt(this.p,1.28)),this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=G(0,this.energy-12*l),this.fatigue=.71,d=Math.round(d*.234),this.e.cue("clash",gt(this.p,1.17))):this.e.cue("hurt",gt(this.p,1.11)),this.s.hp=G(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(gt(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=Vo(this.s)||c&&this.energy<.5?(this.armor=Vo(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43);const u=c?.135:.341;this.c.move(this.p,z(e.a.yaw)*u,-T(e.a.yaw)*u,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=ze(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=G(0,e.alert-t),e.cooldown-=t,o.hit=G(0,o.hit-t*6.4);const a=R(e.clock/G(.001,e.duration)),r=ze(e.pos,e.spawn),c=zs(e.pos,this.p),l=W(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=G(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=o.yaw,u="idle",f=0;if(o.steel=re(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",a),o.opacity=1-j(.67,1,a),o.speed=0,o.pose(t),a>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||r>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),e.boss?this.e.tip("山门 · 黑衣人","守住山门",!0):!fe(this.s,"combat")&&this.prefs.help&&(Je(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(gt(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=o.yaw,o.yaw=e.index*1.23%B+z(this.time*.41+e.index)*.39;break;case"return":{d=zs(e.pos,e.spawn),o.yaw=gs(o.yaw,d,8.5,t),h=3.1,(r<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const g=e.seq%3===2,m=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=c,o.yaw=gs(o.yaw,c,8.65,t),e.wait=G(0,e.wait-t),i>(m?4.16:g?2.38:1.926)||l>1.66?h=Fd[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&W(Qe(o.yaw-c))<.495?(e.attack=m?"lunge":g?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(g?1.47:m?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",gt(e.pos,1.6),g?1.3:.75)):e.wait>.04&&(d=c+(i<1.57?E:E*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=gs(o.yaw,c,4.61,t),u=e.attack,f=(u==="heavy"?.268:.187)*a,o.steel=z(E*a*.61)*.89,a>=1&&e.start("attack",(e.attack==="heavy"?.924:e.attack==="lunge"?.724:.663)*(e.second?.81:1));break;case"attack":{const g=Qs[e.attack];u=e.attack,f=P(u==="heavy"?.268:.187,1,a),d=o.yaw,a<.43&&i>1.04&&(h=e.attack==="lunge"?5.13:1.06),f>g.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),a>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":u="impact",f=a,a>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":u="break",f=a,a>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const p=e.state==="attack"?23:13;e.vx=re(e.vx,h*z(d),p,t),e.vz=re(e.vz,-h*T(d),p,t),te(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&l<1.58&&this.c.move(e.pos,-z(c)*(.879-i),T(c)*(.879-i),.325),o.speed=te(e.vx,e.vz),o.drive=T(d-o.yaw),o.side=z(d-o.yaw),o.action(u,f),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=R(t.time/t.duration);if(this.hero.action(t.kind,o),on(t.kind)){const a=t.kind,r=Qs[a],c=t.lock?ze(t.lock.pos,this.p):99,l=Ve(t.x,-t.z);this.hero.yaw=t.startYaw+Qe(l-t.startYaw)*j(0,.147,o);const h=a==="heavy"||a==="finish"?.282:.086,d=h>.2?.66:.604,u=Z(G(0,c-.938),t.advance*(an(h,d,o)-an(h,d,s))),f=G(1,Math.ceil(u/.155));for(let p=0;p<f;p++)this.c.move(this.p,t.x*u/f,t.z*u/f);this.hero.movement.shortenCut(this.hero,t.advance*an(h,d,o)),o>=r.hit&&!t.hit&&(t.hit=!0,this.hitTest(a,t)),a==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const a=this.s,r=a.hp,c=Tn(a),l=tr[a.quick];if(!a[l])return;a[l]--,a.hp=Z(vt(a),a.hp+Math.round(vt(a)*c.hp*qn(a))),a.mp=Z(Nt(a),a.mp+c.mp),this.spark(c.qi),this.e.damage(gt(this.p,1.69),a.hp>r?"+"+Math.round(a.hp-r):Ks[a.quick],"heal"),this.e.cue("drink",gt(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const a=Hn(o)-Hn(s),r=G(1,Math.ceil(a/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<r;c++)this.c.move(this.p,t.x*a/r,t.z*a/r);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&on(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e){const t=this.input,s=this.cam,o=this.hero,i=!o.airborne,a=z(s.yaw),r=T(s.yaw),c=t.moveX*r+t.moveZ*a,l=t.moveX*a-t.moveZ*r,h=te(c,l);o.intent=h>.07,this.runTime+=t.down("run")?e:0,t.hit("run")&&(this.runTime=0);const d=t.up("run")&&this.runTime<.19;if((t.hit("stroll")||d&&t.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),t.hit("guard")&&(this.guardBuffer=.132),t.hit("jump")&&(this.jumpBuffer=.135),(t.hit("roll")||d&&!t.gamepad)&&(this.dodgeBuffer=.162,this.evadeX=c,this.evadeZ=l),this.dodgeBuffer>0){const u=h>.1;this.roll(u?c:this.evadeX,u?l:this.evadeZ)}if(this.guardBuffer>0&&this.current&&on(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,o.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(h>.12||this.queue>0||t.hit("attack")||this.guardBuffer>0||t.down("guard")||t.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,o.action("idle",0)),t.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),t.hit("target")){const u=this.lock;this.lock=this.lock?null:this.search(15.5),this.lock?this.e.cue("lock",this.lock.pos):u||s.reset(o.yaw,-.137)}this.lock&&(this.lock.hp<=0||this.lock.distance>19||!this.lock.active)&&(this.lock=null);for(const u of["attack","art","burst","spell","heal","heavy"])t.hit(u)&&(this.buffer=u,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(t.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const u=this.buffer;this.buffer="",this.queue=0,u==="attack"&&this.swing("light"),u==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),u==="spell"&&this.swing("spell"),u==="burst"&&this.swing("burst"),u==="heal"&&this.heal(),u==="heavy"&&(t.down("heavy")?(this.hero.movement.beginCut(o,0,o.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),o.action("heavy",j(0,.51,this.heavyTime)*.252),!t.down("heavy")||this.heavyTime>1.19)){const u=R(this.heavyTime/.9),f=o.phase;this.heavyTime=0,o.action("idle",0),this.swing("heavy",u),this.current&&this.current.kind==="heavy"&&(this.current.time=f*Qs.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=6.99,o.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),o.speed=re(o.speed,0,21,e),this.motion(e);else{const u=this.c.water(this.p.x,this.p.z)>this.p.y+.136,f=h>.167&&(t.down("run")&&this.runTime>.179||t.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,p=(this.strolling||h<.53)&&!f,g=(this.heavyTime>0?1.2:this.guard?1.92:f?Ya.sprint:p?Ya.walk:Ya.jog)*(u?.66:1),m=h>.015?Z(1,h*(p?2.08:1.32))/h:0;f&&i&&(this.energy=G(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const b=o.airborne?3.55:h>.03?14.7:20;this.velocity.x=re(this.velocity.x,c*m*g,b,e),this.velocity.z=re(this.velocity.z,l*m*g,b,e);const v=this.lock||(this.guard||this.heavyTime>0?this.search(8.1):null),x=v?zs(this.p,v.pos):this.guard||this.heavyTime>0?this.cam.yaw:h>.01?Ve(c,-l):o.yaw;o.yaw=gs(o.yaw,x,v?21:14,e);const k=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,o.airborne);const w=ze(k,this.p);this.distance+=w,o.speed=re(o.speed,Z(7.2,w/G(1e-4,e)),18,e);const M=Ve(this.velocity.x,-this.velocity.z)-o.yaw;o.drive=T(M),o.side=z(M)}if(o.airborne){this.fall-=18.41*e,this.p.y+=this.fall*e;const u=this.c.support(this.p.x,this.p.z);if(this.p.y<=u){this.p.y=u,o.airborne=!1;const f=this.lastGround.y-u;if(f>5.7)if(f>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const p=Z(this.s.hp-1,Math.round((f-5.2)*8));this.s.hp-=G(0,p),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}o.fallSpeed=this.fall,o.guard=this.guard?1:0,o.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=G(0,this.freeze-e),this.slow=G(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=G(0,this.queue-s),this.guardBuffer=G(0,this.guardBuffer-s),this.jumpBuffer=G(0,this.jumpBuffer-s),this.dodgeBuffer=G(0,this.dodgeBuffer-s),this.tired=G(0,this.tired-s),this.grace=G(0,this.grace-s),this.comboGap=G(0,this.comboGap-s),this.fatigue=G(0,this.fatigue-s),this.parry=G(0,this.parry-s),this.artCD=G(0,this.artCD-s),this.spellCD=G(0,this.spellCD-s),this.drinkCD=G(0,this.drinkCD-s),this.latest=G(0,this.latest-s),this.autoStow=G(0,this.autoStow-s),this.tipTimeout=G(0,this.tipTimeout-e),this.damage=G(0,this.damage-e*1.18),this.idleJump=G(0,this.idleJump-s),t.hit=G(0,t.hit-s*5),t.steel=re(t.steel,(this.s.weapon==="river"?.21:0)+R(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=ze(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));this.isDead?this.motion(s):this.move(s);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=Z(Ps(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=G(0,this.armor-s*18)),this.s.mp=Z(Nt(this.s),this.s.mp+s*(this.threatened?.63:1.97)),t.pose(s);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",y(0,-.096,-.047)),a=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(a?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const f1={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},p1={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function Ct(n){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(p1[n]||f1[n]||f1.ring)+'" '+(p1[n]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const J0={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},ht=(n,e)=>e?(n%e+e)%e:0,hs=n=>n?" paper":"",ye=(n,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+n+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",Qt=n=>'<div class="gold-line">'+n+"</div>",Wo=(n,e="")=>'<section class="lacquer '+e+'">'+n+"</section>",eo=(n,e)=>n.toFixed(e).replace(/\.0+$/,""),ll=(n,e)=>"<kbd>"+n+"</kbd>"+e;function Ls(n,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>'}const m1={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},rs=n=>m1[n]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+m1[n]+'"/></svg>':Ct(n),b1={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},hl=n=>n in b1?Ls(b1[n],"bronzes"):rs(n),ga=n=>Ls(n,"marks"),dl=n=>ye("goArts",'<span class="coin">'+nc(n)+"</span><small>可用技能点</small>","talents-left");function Pd(n,e,t,s){const o=Object.keys(J0).map((a,r)=>ye("tab-"+a,J0[a],"folio-tab"+hs(a===e),!t||a===e)).join(""),i=(a,r,c)=>'<span title="'+r+'" aria-label="'+r+" "+c+'">'+hl(a)+c+"</span>";return'<header class="folio-nav"><div>'+ye("prev",s?"LB":"[","turn",!t,"上一页")+o+ye("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",n.xp)+i("ingot","铜钱",n.copper)+i("stone","灵晶",n.crystals)+i("circle","精魄",n.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+J0[e]+"</div>"}function Rd(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(n,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function ul(n,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let a="M"+n+" "+e;for(let r=1;r<=13;r++){const c=Math.sin(r*221+o*379)*9;a+="L"+(n+Math.cos(i)*t*r/13+c)+" "+(e+Math.sin(i)*t*r/13+Math.sin(c)*6)}s+='<path d="'+a+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const ie=(n,e=document)=>e.querySelector(n),Tt=(n,e)=>{n.hidden===e&&(n.hidden=!e)},es=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function f0(n,e){const t=ie("#"+n),s=R(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const g1={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},lr=n=>n in g1?ga(g1[n]):Ct(n),p0=(n,e,t,s="")=>'<button data-key="'+n+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+lr(e)+"</span></button>",Ws=(n,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+n+'"><span>'+lr(e)+"</span></button>",Dd=()=>'<div class="badge-zone"><span id="area-name">村心广场</span><span id="seal-name">石井村</span></div>',Ed=()=>`
 <div id="hud" class="hud">
  ${Dd()}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${Ws("heal","heal","饮药 · T","top")}
    ${Ws("pack","pack","行囊 · B","west")}
    ${Ws("map","map","舆图 · M","east")}
    ${Ws("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${Ws("spell","spell","流泉诀 · Z","top")}
    ${Ws("heavy","heavy","重击 · K","west")}
    ${Ws("guard","guard","卸势或防御 · Q","east")}
    ${Ws("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${Ct("flame")+Ct("spring")+Ct("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${p0("art","art","剑技 · F","round skill")}
    ${p0("draw","sword","收剑或拔剑 · V","round")}
    ${p0("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${p0("jump","jump","跳跃 · 空格","round aux-jump")}
     ${p0("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${lr("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${Ct("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${p0("pause","menu","暂歇 · Esc")} ${p0("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${Ct("circle")}<span>已存档</span></div>
 </div>`,Hd=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class Gd{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,ie("#app").insertAdjacentHTML("beforeend",Ed()),this.root=ie("#hud");const a=s.all.length;ie("#enemy-ui").innerHTML=Hd().repeat(a),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const r of this.keyStates)t.bindButton(r,r.dataset.key);t.joystick(ie("#walkpad"),ie("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=r=>this.tip(r),i.onImpact=r=>this.impact(r)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;lastPlace="";lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;siteName="村心广场";touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.lastPlace=this.lastGoal="",ie("#impact-ui").replaceChildren(),ie("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,ie("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle,o=this.vista||(s.zone==="under"?"地下暗河":Ho(s.p.x,s.p.z).name);if(this.lastPlace!==o){this.lastPlace=this.siteName=o;const i=ie("#area-name");i.textContent=o;const a=ie(".badge-zone");a.style.setProperty("--chars",String(o.length)),a.classList.remove("move-in"),a.offsetWidth,a.classList.add("move-in"),ie("#seal-name").textContent=s.zone==="under"?"井下":"石井村"}if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const i=e0(e),a=e.pin?"前往标记处":i.goal,r=ie(".quest-tag");Tt(r,(this.prefs.tracking||this.guideTime>0)&&!!a&&!s.pending?.elite),a!==this.lastGoal&&(this.lastGoal=a,ie("#quest-goal").textContent=a);const c=aa(e);es(ie("small",r),c&&this.guideTime>0?Math.round(ze(s.p,c))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=G(t.hp,re(this.lastHP,t.hp,3.2,e)),f0("life",t.hp/vt(t)),f0("old-life",this.lastHP/vt(t)),f0("mana",t.mp/Nt(t)),f0("energy",s.energy/Ps(t)),f0("armor",s.armor/Vo(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/vt(t)<.29),this.root.classList.toggle("empty",!jn(t)),Tt(ie("#player-poise"),s.armor>0),Tt(ie("#breath"),s.energy<Ps(t)-.1||o);const i=t.charge>=99.9,a=ie("#ultimate");a.classList.toggle("full",i),Tt(a,o||i),a.style.setProperty("--stock",t.charge*3.6+"deg");const r=ie("#stats");es(r,o?Math.ceil(t.hp)+" / "+vt(t):""),es(ie("#doses"),""+jn(t));const c=(u,f)=>{const p=ie(u);p.classList.toggle("cooling",f>.08),p.setAttribute("data-time",f>0?f.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const u=this.keyStates.find(f=>f.dataset.key===d[l]);u&&(u.getAnimations().filter(f=>f.id==="ink-impact").forEach(f=>f.cancel()),u.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",R(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),ie("[data-key=guard]").classList.toggle("blocking",s.guard),ie("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),ie(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return W(o.x)>1+s||W(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){Tt(i,!1);continue}o.elite&&o.aggro&&(t=o);const a=o.pos.clone();a.y+=o.elite?2.37:2.16,Tt(i,this.anchor(i,a)),i.classList.toggle("locked",e.lock===o);const r=o.state==="wind"||o.state==="attack"&&!o.hit;if(i.classList.toggle("red",r),r){const c=o.attack==="heavy"?.268:.187,l=(Qs[o.attack].hit-c)/(1-c),h=o.state==="wind"?o.duration-o.clock+l*(o.attack==="heavy"?.924:o.attack==="lunge"?.724:.663)*(o.second?.81:1):o.duration*l-o.clock,d=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",h<d),i.style.setProperty("--tell",String(R(h/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),es(ie("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),ie("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),ie("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),Tt(ie("b",i),!o.elite||!o.aggro),Tt(ie("em",i),!o.elite||!o.aggro)}Tt(ie("#boss-hp"),!!t),t&&(es(ie("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),f0("boss-v",t.hp/t.maxHp),f0("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,Tt(ie("#saving"),this.saveTime>0);const t=ie("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",es(ie("b",t),s.text),es(ie("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(R(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,Tt(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(R((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*z(Z(1,o.t*5.1)*E))+")"}}prompt(e){const t=ie("#interact"),s=e?.label||"";Tt(t,!!s),this.lastLabel!==s&&(es(ie("span",t),s),es(ie("b",t),this.i.touch?"触":this.i.gamepad?"Y":"E"),this.lastLabel=s)}guidance(e){const t=this.battle,s=ie("#route-arrow"),o=aa(e),i=!!o&&ze(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(Tt(s,i),!i||!o)return;const a=o.x,r=o.z,c=t.c.support(a,r)+2.23,l=Qe(Ve(a-t.p.x,t.p.z-r)-t.cam.yaw),h=y(a,c,r).project(this.r.cam),d=h.z>1||W(h.x)>.85||W(h.y)>.77;s.classList.toggle("clipped",d);const u=h.z>1?Math.sign(l)*.84:R(h.x,-.84,.84),f=h.z>1?.16:R(h.y,-.55,.74);s.style.left=50+u*50+"%",s.style.top=50-f*50+"%",ie("b",s).style.transform=d?"rotate("+l+"rad)":"",es(ie("span",s),Math.round(ze(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(Tt(this.root,i),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let a="";this.prefs.help&&!this.i.touch&&!this.i.gamepad&&!s&&(this.battle.threatened&&this.uxTime<119?a="左键  出剑　·　右键  卸势　·　F  剑技　·　轻按 Shift  闪避":this.uxTime<11?a="WASD  移动　·　2  慢走　·　Shift  疾跑 / 闪避　·　E  互动":this.uxTime<18&&(a="M  舆图　·　G  灵光指引　·　Esc  暂歇")),a!==this.lastHelp&&(es(ie("#hint"),a),this.lastHelp=a)}}const _e=(n,...e)=>({who:n,lines:e,options:[]}),It="林铁匠",Xt="林洛",zi="姜婆婆",B0="阿芷",nn="顾山",Si="白衣客";function Od(n,e){if(n==="father"){if(e.chapter===0){const s=_e(n,[It,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。"],[Xt,"这是……我爹的字？"],[It,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。"],[It,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。"],[Xt,"我去找他们。"],[It,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。"],[It,"炉子我替你看着。天黑之前，回来吃饭。"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=_e(n,[It,"已经平息了"+["零","一","两","三"][oa(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=_e(n,[Xt,"都醒了。可每净一处，剑上便多一道裂纹。"],[It,"把剑给我。你小时候总问，这炉子为什么从不熄火。"],[It,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。"],[Xt,"爹，您听见了吗？山门那边有人在叫我的名字。"],[It,"……拿好剑。那人穿的黑袍，和十年前一模一样。"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=_e(n,[It,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(n==="aunt"){if(fe(e,"salve"))return _e(n,[zi,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。"]);if(e.herbs>=3){const s=_e(n,[zi,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=_e(n,[zi,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。"],[zi,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(n==="seller"){if(fe(e,"letterDone"))return _e(n,[B0,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。"]);if(fe(e,"answer")){const s=_e(n,[B0,"他回信了？这人，连字也不肯多写两个。"],[B0,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=fe(e,"letter")?_e(n,[B0,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):_e(n,[B0,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。"],[B0,"信里夹了一朵桂花。他说山上再好，也没有桂花香。"]);return t.options=[[fe(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(n==="hunter"){if(fe(e,"letter")&&!fe(e,"answer")){const t=_e(n,[nn,"花都压扁了，倒还很香。她是不是又催我回去？"],[Xt,"只说这几天村里不太平，叫你当心。"],[nn,"我得守着这条路。替我回一句，等雾一散就到家。"]);return t.options=[["收好回信","deliver"]],t}return _e(n,[nn,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。"])}if(n==="guide"){if(e.chapter===4){const t=_e(n,[Si,"他挡下了那一剑。剑尖离你心口，只剩半寸。"],[Xt,"我明明已经打倒那个人了……为什么还有第二把剑？"],[Si,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。"],[Si,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。"],[Xt,"我想先回家一趟。炉子还没熄。"]);return t.options=[["收下铁片","accept"]],t}return _e(n,[Si,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return n==="memory"?_e(n,[Xt,"小时候我怕黑，您就让我听着打铁声睡。"],[Xt,"您说炉子响一声，就离天亮近一点。"],[Xt,"爹，我回来了。"]):n==="record"?_e(n,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):n==="gate"?_e(n,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):n==="ashes"?_e("ashes",["黑衣人","你以为……只有一把剑？"],[Xt,"爹！"],[It,"别回头。剑……握稳了。"],[It,"炉边的饭，记得趁热吃。"]):_e(n,[Xt,"山外起风了。"])}const Bd=`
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
}`,Vd=`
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
}`,Ud=wt+`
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
}`;function Wd(n){const e=new Hs(1,1,168,10),t={value:0},s={value:0},o={value:y()},i=h=>{const d=new js;for(let u=0;u<3;u++){const f=new Pt(e,new qe({side:st,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:t,uSkill:s,uEnd:o,uBand:{value:u}},vertexShader:h?Vd:Bd,fragmentShader:Ud}));f.frustumCulled=!1,f.renderOrder=14,d.add(f)}return d.visible=!1,n.r.effects.add(d),d},a=i(!1),r=i(!0);let c=!1;const l=y();return()=>{const h=n.actor,d=h.phase,u=h.mood,f=u==="burst"||u==="wheel";if(a.visible=f&&d>.238&&d<.948,r.visible=u==="spell"&&d>.167&&d<.608,a.visible&&(a.position.copy(h.pos),a.position.y+=1.037,a.rotation.y=-h.yaw,t.value=R((d-.238)/.71),s.value=u==="burst"?1:0),!r.visible){c=!1;return}const p=n.battle.current?.lock;c||(l.copy(h.socket("handL")),c=!0,o.value.set(12.81*z(h.yaw),.231,-12.81*T(h.yaw))),r.position.copy(l),p&&(o.value.subVectors(p.pos,l),o.value.y+=1.173),t.value=R((d-.167)/.441),s.value=2}}const fs=()=>new Ie,Fo={transparent:!0,depthTest:!0,depthWrite:!1,blending:Al,side:st,forceSinglePass:!0};function Nd(n,e){const t=new Hs(1,1,90,8),s=new qe({...Fo,uniforms:e,vertexShader:`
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
    }`}),o=new C0(t,s,5);return o.frustumCulled=!1,n.add(o),o}function Qd(n,e){const t=new Hs(1,1,72,4),s=new qe({...Fo,uniforms:e,vertexShader:`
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
   }`}),o=new C0(t,s,33);return o.visible=!1,o.frustumCulled=!1,n.add(o),o}function fl(n,e=!1){const s=e?12:14,o=121*s*2,i=new ls,a=new bs(new Float32Array(3*o),3),r=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),u=new Float64Array(s);for(let O=0;O<121;O++){const Y=O/120;h[O]=.56+.74*j(.025,.4,Y),d[O]=j(.02,.094,Y)}for(let O=0;O<s;O++)for(let Y=0;Y<121;Y++){const se=Math.sin(Y/120*6.1+O);l[O*121+Y]=.24+.53*se*se;const _=(O*121+Y)*2;r.push(-1,Y/120,O,1,Y/120,O),Y>0&&c.push(_-2,_-1,_,_,_-1,_+1)}i.setAttribute("position",a),i.setAttribute("strip",new _s(r,3)),i.setIndex(c);const f={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new Ie(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},p=Nd(n,f),g=Qd(n,f),m=new Pt(i,new qe({...Fo,uniforms:f,...e?{defines:{CELADON:1},blending:Fl,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));m.frustumCulled=!1,n.add(m);const b=new Pt(new Hs(1,1),new qe({...Fo,uniforms:f,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));b.frustumCulled=!1,n.add(b);const v=new ls,x=e?23:64,k=new bs(new Float32Array(x*3),3),w=new bs(new Float32Array(x),1);v.setAttribute("position",k),v.setAttribute("size",w);const M=new Ll(v,new qe({...Fo,uniforms:f,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));M.frustumCulled=!1,n.add(M);const S=[],q=fs(),F=fs(),L=fs(),C=fs(),A=fs(),D=fs(),H=fs(),V=fs(),Q=fs(),K=Array.from({length:x},(O,Y)=>[Y*.61803%1,Math.sin(Y*124.25),Math.sin(Y*85.2+.7),Math.sin(Y*87.48)]),N=Array.from({length:121},fs);return function(O,Y,se,_=0,oe=0,le=0,ne=0,J=!1,ae){const pe=ne>.002,Fe=(1-j(.022,.386,_))*ne,me=j(.023,.727,_);if(f.form.value=le,g.visible=pe&&f.form.value>.007&&f.form.value<.993,g.visible&&(g.position.copy(Y.position),g.quaternion.copy(Y.quaternion)),p.visible=pe&&Fe>.015,m.visible=pe&&_>.008,M.visible=pe&&_>.32,b.visible=!1,p.visible&&(p.position.copy(Y.position),f.still.value=Fe),f.clock.value=O,f.speed.value=.55*oe+.45*_,!pe){S.length=0;return}if(e||f.tint.value.set(J?1.35:.036,J?.58:.759,J?.08:1.482),!m.visible){S.length=0;return}const ke=Y.quaternion;q.set(1,0,0).applyQuaternion(ke),F.set(0,1,0).applyQuaternion(ke),L.set(0,0,1).applyQuaternion(ke),ae?C.copy(ae):C.copy(Y.position).addScaledVector(L,.827-.097*me).addScaledVector(F,-.017+.036*me);const ue=se.position.distanceTo(Y.position),be=ae?0:j(13,54,ue),Le=(.53*_+.14*oe+.191*me+.247)*ne;for(f.strength.value=Le,f.amp.value=e?.861:1,me>.58&&be>.02&&Le>.005&&(b.visible=!0,b.position.copy(Y.position).addScaledVector(F,.04).addScaledVector(L,.13),b.scale.setScalar((1.4+Math.min(8,ue*.097))*be),b.quaternion.copy(se.quaternion)),S.length&&S[0].p.distanceToSquared(C)>49&&(S.length=0),!S.length||S[0].t<O-1e-5?S.unshift({t:O,p:C.clone()}):S[0].p.copy(C);S.length>2&&S[S.length-2].t<O-.725;)S.pop();let U=0;for(let he=2;he<s;he++)u[he]=he*2.39996-O*(1.9+he*.088);for(let he=0;he<121;he++){const Se=he/120,De=Se*(.372+.628*Se),je=O-De*(ae?.195:.215+.148*me+.216*oe);for(;U+2<S.length&&S[U+1].t>je;)U++;const ge=S[U],ve=S[U+1]||ge,I=ae?.23:1;N[he].lerpVectors(ge.p,ve.p,R((ge.t-je)/Math.max(ge.t-ve.t,.001))).addScaledVector(L,ae?Se*.164:Se*(1.96+1.35*me)),N[he].addScaledVector(q,I*.088*Se*Math.sin(O*4.41-9*Se)),N[he].y+=I*.124*Se*Math.sin(O*4.7-11*Se)}for(let he=0;he<121;he++){const Se=he/120;Q.subVectors(N[Math.min(120,he+1)],N[Math.max(0,he-1)]).normalize(),D.subVectors(se.position,N[he]),V.crossVectors(Q,D).normalize(),he===0&&V.lengthSq()<.3&&V.copy(q),he!==0&&V.dot(H)<0&&V.negate(),H.copy(V);const De=f.speed.value*j(0,.051,Se),je=(ae?.264:1)*(.065+.081*me+.063*_+.035*oe)*(1+Se*.96+be*1.43)*(1+.109*De*Math.sin(52*Se-10*O));for(let ge=0;ge<s;ge++){const ve=ge*121+he,I=ve*2;if(A.copy(N[he]),ge>=2){const Ae=u[ge]+Se*(6.88+ge*.913)+Math.sin(Se*12-O*4+ge)*.34,Xe=.73*Math.sin(21*Se-O*6+ge*1.321)+.26*Math.sin(15*Se-O*3.1+ge*7),we=je*(.64+.118*ge)*l[ve]*(h[he]+De*d[he]*(.71+.49*Xe)),Zt=Ae+De*(1.54*Xe+.053*ge+3.76*Se);A.addScaledVector(q,we*Math.sin(Zt)).addScaledVector(F,we*Math.cos(Zt))}const de=ge===0?je*2.29:ge===1?je*(.508-.187*De):ge<4?je*(.612-.19*De):(ge>9?je*(.067+.114*De):(.008+.0135*_+.014*De)*(ae?.32:1))*(1-Se*.61);a.setXYZ(I,A.x-de*V.x,A.y-de*V.y,A.z-de*V.z),a.setXYZ(I+1,A.x+de*V.x,A.y+de*V.y,A.z+de*V.z)}}if(M.visible)for(let he=0;he<x;he++){const[Se,De,je,ge]=K[he],ve=(Se+O*(.7+_*.39+ge*.21))%1,I=ve*120,de=I|0;A.lerpVectors(N[de],N[de+1],I-de);const Ae=(ae?.23:1)*(.44+.58*_+.46*oe)*(.15+ve*1.85);A.addScaledVector(q,De*Ae).addScaledVector(F,je*Ae+(ae?.096:.33)*ve),k.setXYZ(he,A.x,A.y,A.z),w.setX(he,(ae?.49:1)*(.108+.078*ge+.136*_)*Math.sin(ve*Math.PI)*(.76+.48*Math.sin(he+O*11)))}a.needsUpdate=k.needsUpdate=w.needsUpdate=!0}}function Yd(){const n=[],e=[];for(let s=0;s<=6;s++){const o=s/6;for(let i=-2;i<=2;i++){const a=i*.5,r=a*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*a**4-.067*o**12*(1-Math.abs(a))**4;n.push(c,.179*a*a*(.38+.62*o)+.059*Math.sin(o*5.92+a)-.092*Math.sin(o*3.14),r);const l=n.length/3-1;s&&i>-2&&e.push(l-6,l-1,l,l-6,l,l-5)}}const t=new ls;return t.setAttribute("position",new _s(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function Kd(){const n=[0,.015,0],e=[];for(let o=0;o<=20;o++){const i=o===20?0:o,a=i<19?(i-9)*.243:E,r=.53*(i===19?.17:i%4===1?1-W(i-9)*.04:i%2===0?.64-W(i-9)*.032:.256),c=T(a)*r,l=z(a)*r;n.push(c,W(l)*.126+c*.033,l),o&&e.push(0,o,o+1)}const t=n.length/3;n.push(.1,.011,0,-.496,.043,-.014,-.45,.046,.013),e.push(t,t+1,t+2);const s=new ls;return s.setAttribute("position",new _s(n,3)),s.setIndex(e),s.computeVertexNormals(),s}const Id=`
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
`,Xd=wt+Gs+`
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
`;function m0(n,e){const t=n*n+e*e;return t<2.4?t<1.06?10.1:13.056:t<31.47?12.065-G(0,Me((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:wc(n,e)+.009}const $d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],_d=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function Zd(n){const e=ce(6732),t=[],s=[],{r:o}=n,i=new qe({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:Id,fragmentShader:Xd,side:st,vertexColors:!1}),a=[Yd(),Kd()],r=w=>{const{x:M,z:S}=w,q=m0(M,S),F=nt(M,S);w.liquid=F>q,w.fall=w.liquid?F:q+.003+.008*w.seed,w.liquid?w.pitch=w.roll=0:(w.pitch=Math.atan2(m0(M+.047,S)-m0(M-.047,S),.094),w.roll=Math.atan2(m0(M,S-.047)-m0(M,S+.047),.094)),w.y=w.fall,w.dy=w.dx=w.dz=0,w.air=!1,w.vortex=0,w.spin=0,w.rest=0,w.age=0},c=(w,M)=>{w.x=w.homeX,w.z=w.homeZ,w.air=!0,w.age=w.rest=0,w.y=M+.9+3.1*e(),w.dx=.13+e()*.5,w.dz=e()*.46-.31,w.dy=-.43-e()*.613,w.pitch=e()*E,w.roll=e()*E,w.spin=e()*4+2.8,w.vortex=0};function l(w,M,S,q,F,L=!1,C=!1){const A=[],D=xe(w,M),H=a[L?1:0],V=new Qo;V.setIndex(H.index);for(const _ of["position","normal"])V.setAttribute(_,H.getAttribute(_));const Q=new Cl(new Float32Array(S*8),8);Q.setUsage(ys),V.setAttribute("atSize",new pr(Q,4,0)),V.setAttribute("spin",new pr(Q,4,4));const K=new Rs(new Float32Array(S*4),4);V.setAttribute("ink",K);const N=new Pt(V,i);N.name=L?"红枫 · 落叶":"桃花 · 落英",N.renderOrder=3,N.frustumCulled=!1,N.visible=!1,o.effects.add(N);const O=L?$d:_d,Y=new Yt,se=D+F;for(let _=0;_<S;_++){const oe=e()*B,le=!C&&_%12===1,ne=(le?.31+e()*.37:.073+e()**.83)*q,J=w+ne*T(oe)+(L?-.81:0),ae=M+ne*z(oe);if(J**2+ae**2<1.55**2||L&&(J>10||ae<-6.3)||!le&&Cs(J,ae)>1.37)continue;const pe=e(),Fe={x:J,z:ae,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*B,roll:0,pitch:0,size:(L?.076:.041)*(1+pe),seed:pe,homeX:J,homeZ:ae,age:0,rest:0,sky:le,air:!1};r(Fe),le&&(c(Fe,se),Fe.y=P(Fe.fall,Fe.y,e())),Y.set(O[Me(e()*O.length)]).multiplyScalar((.74+e()*.54)*(L?.871:1.19)),K.setXYZW(A.length,Y.r,Y.g,Y.b,e()),A.push(Fe)}V.instanceCount=A.length,t.push({x:w,y:se,z:M,leaves:A,mesh:N,data:Q})}l(ao.x,ao.z,1640,7.93,3.38,!0),l(Xi.x,Xi.z,2140,10.72,3.21);for(const[w,M,S]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-36.7,28.86,7.86],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])l(w,M,Math.round(52*S),S,S*.4);for(const[w,M]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])l(w,M,324,7.4,0,!1,!0);const h=y(),d=y(),u=y(),f=y();let p=-1,g=0,m=0;function b({name:w,at:M,power:S,actor:q}){if(n.zone!=="surface")return;const F=q||n.actor,L=w==="step"||w==="jump"||w==="land"||w==="splash",C=w==="dodge",A=w==="swing"||w==="strong"||w==="skill"||w==="burst"||w==="spell"||w==="parry";if(!L&&!C&&!A)return;const D=L?w==="step"?.49:.96:C?1.67:w==="swing"?1.92:w==="strong"?2.48:3.98,H=L?w==="step"?.81*S:1.14:C?2.1:w==="swing"?1.55:w==="strong"?2.23:2.91,V=F.mood==="reverse"||F.mood==="finish"?-1:1;s.push({x:M.x,y:M.y,z:M.z,vx:z(F.yaw),vz:-T(F.yaw),radius:D,power:H,side:V*(A?1.72:C?1.37:.24)})}function v(w,M,S,q,F){q<=.058||(w.air=!0,w.vortex=G(w.vortex,.84*q),w.dx+=M*q,w.dz+=S*q,w.dy=Z(4.82,G(w.dy,.35)+q*(1.32+w.seed*.94)),w.spin=Z(21,w.spin+q*(6.75+w.seed*5.9)),w.sign=F<0?-1:1,w.age=0)}function x(w,M,S,q,F){const L=w.seed;w.age+=S;const C=w.theta;if(w.vortex>.006){const O=w.vortex*S*(4.33+L*7.91),Y=z(w.age*12+L*B);w.dx+=O*(T(C)*.37-w.sign*z(C)*Y),w.dz+=O*(z(C)*.37+w.sign*T(C)*Y),w.dy+=O*(.46+Y*.53),w.vortex*=Math.exp(-5.67*S)}const A=z(M*1.46+w.z*.25+w.x*.57)+.37*T(M*3.1+w.z*.73-.23*w.x),D=T(M*5.21+L*B+w.pitch*.32),H=S*(1.91+1.33*L),V=.33+1.12*F+.34*A;w.dx+=H*(V+.45*D-w.dx),w.dz+=H*(.24*A-.17+.73*z(M*3.9+w.x*1.5)-w.dz);const Q=w.dy>0?4.36+.97*L:3.47+2.41*L;if(w.dy-=S*(Q+w.dy*(w.dy>0?.76:4.81+1.79*D)),w.theta+=S*w.spin*w.sign,w.spin+=S*(2.07+2.17*L-w.spin)*1.78,w.pitch+=S*(1.99+D*1.166+L*1.06+w.vortex)*w.sign,w.roll+=S*(1.24+A+z(w.age*6.19)),w.x+=w.dx*S,w.y+=w.dy*S,w.z+=w.dz*S,w.y>w.fall+.28&&w.age<.54)return;const K=m0(w.x,w.z),N=nt(w.x,w.z);w.fall=G(K,N),w.y<=w.fall+.009&&w.dy<=0?((w.y<w.fall-.28||te(w.x-w.homeX,w.z-w.homeZ)>13)&&(w.x=w.homeX,w.z=w.homeZ),r(w)):w.age>14&&(w.x=w.homeX,w.z=w.homeZ,r(w))}function k(w){const M=n.actor,S=M.pos,q=n.r.cam.position,F=n.time,L=o.air.active,C=n.zone==="surface",A=w<=1e-4||p<0,D=A?0:w;p=F;const H=M.tip(-1.18,d),V=M.mood,Q=M.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(V),K=!A&&Q?Z(22,h.distanceTo(H)/w):0;!A&&u.distanceToSquared(S)<1.21?f.subVectors(S,u).multiplyScalar(1/w):f.setScalar(0);const N=Z(16,f.length()),O=f.x/(N||1),Y=f.z/(N||1),se=V==="dodge"||V==="lunge"?1.53:.74,_=R(1-L.wet*.46-L.frost*.81);g=m=0;for(const oe of t){const{mesh:le,leaves:ne,x:J,z:ae,y:pe,data:Fe}=oe,me=te(J-q.x,ae-q.z);if(le.visible=C&&me<44&&W(pe-q.y)<32,!le.visible)continue;const ke=o.quality===0?.51:o.quality===1?.81:1,ue=le.geometry.instanceCount=Me(ne.length*ke*j(44,23,me)),be=Fe.array;for(let Le=0;Le<ue;Le++){const U=ne[Le],he=U.x-S.x,Se=U.z-S.z,De=he*he+Se*Se,je=U.y-S.y;if(D){for(const I of s){const de=U.x-I.x,Ae=U.z-I.z,Xe=de*de+Ae*Ae;if(Xe>=I.radius**2||W(U.y-I.y)>(I.radius<1?.46:1.74))continue;const we=Math.sqrt(Xe)+.043,Zt=I.power*j(1,.04,we/I.radius)*(.48+U.seed*.72),ds=I.side*R(1-we/I.radius,.42,1);v(U,(de-Ae*ds)/we+I.vx*.69,(Ae+de*ds)/we+I.vz*.69,Zt*_,ds)}if(De<9&&W(je)<2.31){if(K>3.42){const I=Qi(U.x,U.z,h.x,h.z,H.x,H.z),de=U.x-P(h.x,H.x,I),Ae=U.z-P(h.z,H.z,I),Xe=te(de,Ae,(U.y-P(h.y,H.y,I))*.623);if(Xe<1.63){const we=j(1.63,.03,Xe)*K*D*2.21*_;v(U,de*.41+(H.x-h.x)*3.4,Ae*.41+(H.z-h.z)*3.4,we,V==="reverse"?-1:1)}}if(N>.91&&W(je)<se&&De<se*se){const de=Y*he-O*Se<0?-1:1,Ae=D*j(se,0,Math.sqrt(De))*N*(1.28+se*.63)*_;v(U,O+de*Y*2.1,Y-de*O*2.1,Ae,de)}}if(U.air)x(U,F,D,pe,L.wind);else if(U.liquid){U.rest+=D;const I=U.x,de=U.z;U.x+=D*(.083+.143*z(F+U.seed*4)),U.z+=D*(.214+.49*U.seed);const Ae=nt(U.x,U.z);Ae<m0(U.x,U.z)||W(Ae-U.fall)>.6?(U.x=I,U.z=de,r(U),U.liquid=!1):(U.fall=Ae,U.y=Ae+.032+.02*z(U.z*2.61+U.x*1.77-F*2.37),U.theta+=D*.43),U.rest>19&&(U.x=U.homeX,U.z=U.homeZ,r(U))}else U.sky&&(U.rest+=D,U.rest>2.1+7.3*U.seed&&c(U,pe))}U.air&&m++;const ge=Le*8;let ve=U.size;U.sky&&(ve*=U.air?j(0,.21,U.age):1-j(1.17+7.3*U.seed,2.1+7.3*U.seed,U.rest)),!U.air&&L.frost>.35&&(ve*=1-j(.31,.94,L.frost-.39*U.seed)),be[ge]=U.x,be[ge+1]=U.y,be[ge+2]=U.z,be[ge+3]=ve,be[ge+4]=U.theta,be[ge+5]=U.pitch,be[ge+6]=U.roll,be[ge+7]=U.air?1:0}Fe.clearUpdateRanges(),ue>0&&Fe.addUpdateRange(0,ue*8),Fe.needsUpdate=!0,g+=ue}u.copy(S),h.copy(d),s.length=0}return{update:k,signal:b,get active(){return g},get aloft(){return m}}}const Jd=`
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
}`,eu=wt+`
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
}`,pl={blending:Dl,blendSrc:Rl,blendDst:Pl,transparent:!0,depthWrite:!1,side:st,forceSinglePass:!0},v1=16748068,Mi=8316159,Ns=16767626,y1=16184807,zt=ce(29087),Ce=n=>n*(2*zt()-1),x1=()=>y(Ce(1),zt(),Ce(1)),He=(n,e)=>P(n,e,zt()),ji=new Yt,Un=2048;function xo(n){return new Rs(new Float32Array(Un*n),n).setUsage(ys)}class tu{constructor(e){this.g=e;const t=new Qo;t.setAttribute("position",ft([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",ft([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=Un,this.seeds.array.fill(-50);const s=new qe({...pl,uniforms:e.r.uniforms,vertexShader:Jd,fragmentShader:eu});this.obj=t0(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=xo(4);flags=xo(4);origins=xo(3);velocity=xo(3);color=xo(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,a=y(),r=0,c=1,l=1,h=0){const d=this.ix;this.ix=(d+1)%Un,ji.set(s).multiplyScalar(l),this.seeds.setXYZW(d,this.g.time+h,i,o,c),this.flags.setXYZW(d,t,r,zt()*B,zt()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,a.x,a.y,a.z),this.color.setXYZ(d,ji.r,ji.g,ji.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const qi=73,su=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,ou=`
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
}`;class iu{constructor(e,t){this.g=e,this.a=t;const s=[];for(let i=1;i<qi;i++){const a=i*2;s.push(a-2,a-1,a,a-1,a+1,a)}this.geo.setIndex(s),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const o=new qe({...pl,uniforms:{uColor:{value:this.color}},vertexShader:su,fragmentShader:ou});this.m=t0(this.geo,o,e.r.effects,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}g;a;poses=[];p=new bs(new Float32Array(qi*6),3).setUsage(ys);uv=new bs(new Float32Array(qi*4),2).setUsage(ys);geo=new ls;color=new Yt;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",a=t==="lunge"||t==="riposte",r=t==="burst"||t==="wheel",c=i?.381:a?.227:r?.231:.247,l=i?.695:a?.643:r?.84:.624,h=this.a.sword&&(i||a||r||t==="light"||t==="reverse")&&s>c&&s<l,d=o?.203:.135;if(h&&e-this.lastTime>.0061){const u=this.a.tip(-.181),f=this.a.tip(a?-1.247:o?-1.56:-1.144),p=this.poses[0];if(p&&e-p.time<.097&&p.a.distanceToSquared(u)<1.63){const g=p.b.clone().sub(p.a),m=f.clone().sub(u),b=Math.min(13,Math.ceil(g.angleTo(m)/.127)),v=m.length();for(let x=1;x<b;x++){const k=x/b,w=p.a.clone().lerp(u,k),M=g.clone().lerp(m,k).setLength(v).add(w);this.poses.unshift({a:w,b:M,time:P(p.time,e,k)})}}else p&&(this.poses.length=0);this.poses.unshift({time:e,a:u,b:f}),this.lastTime=e,this.color.set(this.a===this.g.actor?o||this.g.s.weapon==="river"?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>qi||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:u,a:f,b:p},g)=>{const m=(e-u)/d;this.p.setXYZ(2*g,f.x,f.y,f.z),this.p.setXYZ(2*g+1,p.x,p.y,p.z),this.uv.setXY(2*g,0,m),this.uv.setXY(2*g+1,1,m)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class au{constructor(e){this.g=e,this.waves=Wd(e),this.wake=fl(e.r.effects,!0),this.leaves=Zd(e),this.showers=a2(e),this.air=new tu(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new iu(e,t))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new Yt(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=G(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const a=y(Ce(1),Ce(.924)+.423,Ce(1)).normalize().multiplyScalar(s*He(.28,1.16));this.air.point(e,1,zt()>.56?t:Ns,He(.017,.047),He(.18,.49),a,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,a=this.air,r=s.clone();if(this.g.r.uniforms,t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const c=t==="impact"?Ns:t==="parry"||t==="perfect"||t==="clash"?Mi:v1;t==="execute"&&(r.y+=1.14),this.sparks(r,c,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(r,c,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&a.point(r,4,y1,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&ze(r,this.g.r.cam.position)<19&&this.sparks(r,v1,1.65,14),t==="step"||t==="dodge"||t==="land"||t==="jump"){const c=this.g,l=c.r.air.active;if(c.zone==="surface"){if(t==="step")c.r.shelter.mark(r,c.actor.yaw,c.time);else if(t==="land"||t==="jump")for(const f of["footL","footR"]){const p=c.actor.socket(f,y(0,-.096,-.047));p.y=r.y,c.r.shelter.mark(p,c.actor.yaw,c.time)}}const h=c.zone==="surface"&&l.frost>.31,d=c.zone==="surface"&&l.wet>.4,u=t==="step"?h?5:2:t==="dodge"?15:7;for(let f=0;f<u;f++){const p=x1().multiplyScalar(.62);d&&!h?a.point(r,1,11982577,He(.008,.019),He(.1,.27),p,-4.6,.47):a.point(r,2,h?16120575:15257514,He(.1,.414),He(.19,.57),p,-.4,t==="step"?h?.31:.14:.32)}}if(t==="splash"){r.y=this.g.world.c.water(r.x,r.z)+.072,a.point(r,5,11333631,1.68,.82,y(),0,.7);for(let c=0;c<14;c++)a.point(r,1,14086655,.045,.296,x1().multiplyScalar(1.64),-8,.77)}if(t==="warning"&&(a.point(r,0,16723993,1.23,.53,y(),0,.57,1.65),a.point(r,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const c=y(r.x,r.y+.92,r.z),l=t==="burst",h=l?68:t==="spell"?16:22;for(let d=0;d<h;d++){const u=d*2.399963,f=l?He(2.8,7.39):He(.74,3.64),p=y(T(u)*f,Ce(1.7),z(u)*f),g=c.clone().addScaledVector(p,.096);a.point(g,1,zt()>.67?16771257:9436654,He(.008,.021),He(.213,.59),p,-2.65,.84,2.25,(l?.481:.158)+zt()*.17)}this.glow(c,6543827,l?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const c=t==="fall",l=c?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?Ns:Mi,h=t==="take"?13:c?48:86;for(let d=0;d<h;d++){const u=y(Ce(.67),He(.36,2.14),Ce(.67)),f=y(Ce(.37),zt()*(c?1.35:.48),Ce(.37));a.point(r.clone().add(f),c?1:4,l,c?He(.007,.025):He(.032,.24),He(.49,1.51),u,c?-1.74:-.392,.78,1.72,He(0,.46))}!c&&t!=="take"&&this.glow(r,l,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,a=o.cam.position,r=e.zone,c=R(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),r==="surface"&&e.world.cranes.update(t,i);const l=o.quality,h=o.uniforms.uDay.value,d=l>1?1:l===1?.71:.43;if(r!==this.lastZone){this.lastZone=r,s.clear();for(const u of this.ribbons)u.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const b of this.ribbons)b.update(t);const u=e.actor,f=u.phase,g=u.sword&&(u.mood==="lunge"||u.mood==="riposte")?j(.177,.313,f)*j(.722,.456,f):0;this.waves(),this.wake(t,u.model,o.cam,.92,.59,1,g*.751,!1,g>0?u.tip(-1.084,this.edge):void 0);const m=r==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const v of e.markers.entries){if(!v.body.visible||ze(v.pos,a)>24||v.q.zone!==r)continue;const x=v.q.kind,k=v.pos;if(x==="herb"||x==="ore"||x==="chest"&&!e.s.opened.includes(v.q.id)){if(zt()>.881){const w=k.clone().add(y(0,x==="ore"?.42:x==="herb"?.63:.907,0));s.point(w,4,Ns,.226,.614,y(0,.09,0),0,.93,2.1)}}else if(x==="seal"||x==="blade"||x==="circle"||x==="eye"){const w=x==="seal",M=x!=="circle"||e.s.circles.includes(v.q.id),S=k.clone().add(y(Ce(.39),.19,Ce(.39))),q=w?16733484:M?Mi:Ns;zt()>.31&&s.point(S,4,q,.094,1.36,y(Ce(.16),.96,Ce(.16)),-.29,1,2.16),w&&(s.point(S,2,2364716,.71,1.32,y(Ce(.14),1.113,Ce(.14)),0,.72),zt()>.51&&s.point(S,0,15877156,1.27,.79,y(0,.31,0),0,.12,1.08))}}const b=y(i.x+Ce(9.41),i.y+zt()*6,i.z+Ce(9.31));if(m)s.point(b,4,Mi,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const v=h<.72;s.point(b,v?4:0,v?13168497:Ns,v?.115:.054,He(2.7,5.36),y(.36,Ce(.25),.092),0,v?.81:.51,2.3),v&&s.point(b,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!m){if(this.oven+=c,this.oven>=.023/d&&ze(a,o.uniforms.uFlame.value)<46){this.oven=0;const v=o.uniforms.uFlame.value.clone().add(y(Ce(.599),-.228,Ce(.122)-.417));s.point(v,1,16759380,He(.004,.012),He(.55,.94),y(Ce(.24),He(.79,1.65),.124),-.71,1.17,2.03),zt()>.69&&s.point(y(13.1+Ce(.25),12.51,-6.71+Ce(.25)),2,12964822,He(.061,.213),He(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/d){this.chimney=0;for(const b of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])ze(b,a)<122&&s.point(b,2,12829110,1.83+zt()*1.08,He(4.69,6.88),y(-.63+Ce(.27),1.14+Ce(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/d){this.mist=0;for(const b of fa){if(ze(a,b)>85)continue;const v=y(b.x+Ce(b.w*.47),b.bottom+.02,b.z+4.1+Ce(1.82));s.point(v,6,15398911,He(1.13,3.83),1.67,y(Ce(1.1),2.76+Ce(1.21),1.37),-1.38,.22),s.point(v,5,13823487,He(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let x=0;x<4;x++)s.point(v,1,y1,.043,.76,y(Ce(2.19),He(2.2,3.91),He(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const b=aa(e.s);if(b&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const v=b.x-i.x,x=b.z-i.z,k=te(v,x),w=(3.6-this.travel)%1.21,M=R(w/1.21)*Z(k,8.31),S=z(w*B)*.34;if(k>.1){const q=i.x+(v*M-x*S)/k,F=i.z+(x*M+v*S)/k,L=y(q,R(e.world.c.support(q,F)+1.07,i.y-.69,i.y+3.11)+.42*z(w*3.13),F);s.point(L,4,Ns,.118,.73,y(Ce(.21),.31,Ce(.21)),0,1,3.9),s.point(L,0,Ns,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const nu=[0,2,4,7,9],b0=n=>146.83238*2**(Math.floor(n/5)+nu[(n%5+5)%5]/12),ru=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],cu=[0,-2,-1,-3,0,-2,-4,0],lu=pc.flatMap(n=>o0(n,2)),g0=(n,e,t,s=.08)=>n.setTargetAtTime(e,t,s);class hu{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=ce(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let r=0;r<2;r++){const c=o.getChannelData(r);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),a=i.getChannelData(0);for(let r=0;r<a.length;r++)a[r]=this.rnd()*2-1;for(const[r,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=r,h.Q.value=c;const d=e.createStereoPanner();d.connect(this.ambient);const u=this.bus(d,0);l.connect(h).connect(u),l.start(0,this.rnd()*3),this.bands.push({vol:u,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,a,r,c,l=!1){const h=this.ctx,d=h.createGain(),u=h.createStereoPanner();u.pan.value=R(r,-1,1),t.connect(d).connect(u).connect(c);const f=d.gain;f.setValueAtTime(0,s),f.linearRampToValueAtTime(a,s+i),l?(f.linearRampToValueAtTime(.81*a,s+o*.69),f.linearRampToValueAtTime(0,s+o)):f.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,a,r="sine",c=this.effects,l=.004,h=!1){const d=this.ctx.createOscillator();return d.type=r,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+Z(.18,o*.8)),this.envelope(d,d,e,o,Z(o*.3,l),i,a,c,h),d}air(e,t,s,o,i,a,r=.8,c=this.effects,l=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const u=h.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(s,e+o*.72),u.Q.value=r,d.connect(u),this.envelope(d,u,e,o,Z(o*.5,l),i,a,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=b0(e),a=o/i-.5,r=Math.floor(a),c=a-r;t=s.createBuffer(1,Math.floor(o*(2.8+Z(1,220/i))),o);const l=t.getChannelData(0);let h=0;for(let f=0;f<r;f++)h+=l[f]=.37*(this.rnd()*2-1)+.4*z(B*f/a)+.18*z(2*B*f/a)+.12*z(3*B*f/a);h/=r;for(let f=0;f<r;f++)l[f]-=h;let d=0;const u=Math.exp(-1.94/i);for(let f=r;f<l.length;f++){const p=l[f-r]*(1-c)+(l[f-r-1]||0)*c;l[f]=(p+d)*.5*u,d=p}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const a=this.ctx,r=a.createBufferSource();r.buffer=this.string(t),r.detune.value=(this.rnd()-.5)*4,this.envelope(r,r,e,r.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=b0(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const a=this.ctx.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(a);for(const[r,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*r,o*r,s,c,.31,"sine",this.music,.085,!0);a.connect(l.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,a=this.effects){for(const[r,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*r;this.tone(e,h*1.007,h,s*l,c*o,i,"sine",a)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,a=cu[i],r=ru[i],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,a+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,b0(a),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=a+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,b0(l),b0(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,b0(5+i%4),3.3,.029,-.32,this.music);else{const l=r[o];if(l>=0){const h=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let d=1;for(;o+d<16&&r[o+d]<0;)d++;h&&o+d<18&&this.reed(e,l,Z(d+.05,4)*c),(!h||d>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(o===14&&i%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,a+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,a=t-o.z;return R((i*T(s)+a*z(s))/G(2,te(i,a)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",a=s.prefs,r=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-j(-.1,.31,z((s.s.hour-6)*B/24)),l=i?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),g0(this.master.gain,a.volume,t,.04),g0(this.effects.gain,a.sound*.91,t,.04),g0(this.music.gain,a.music*(r?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),g0(this.ambient.gain,a.ambience*(r?1:.48),t,.19),g0(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,c);let d=0,u=0,f=0,p=0;if(i)d=.67;else{let x=1/0;for(const k of lu){const w=o.distanceToSquared(k);w<x&&(x=w,u=this.pan(k.x,k.z))}d=1-j(3.3,19,Math.sqrt(x));for(const k of fa){const w=te(ze(o,k),o.y-R(o.y,k.bottom,k.top)),M=1-j(2,59,w);M>f&&(f=M,p=this.pan(k.x,k.z))}}const g=i?0:1-j(2,12,te(ze(o,{x:13.2,z:-10.1}),o.y-13)),m=s.ride.active&&s.mode==="play"?s.ride.speed:0,b=(i?.65:1+Z(1.53,G(0,o.y-13)*.022)+m*1.87)*(.91+.12*z(t*.59)+.15*z(t*.934)+.14*z(t*.21)),v=(x,k,w)=>{const M=this.bands[x];g0(M.vol.gain,k,t,.18),g0(M.pan.pan,w,t,.1)};if(v(0,.143*b+f*.36,.21*z(t*.43)),v(1,.055*b+f*.16,-.51),v(2,.012*b+d*.081+m*.169,m>.1?s.ride.bank:u),v(3,f*.39+g*.126,f>g?p:this.pan(13,-10)),v(4,.067*f+.041*d,p*.71),v(5,.152*l,-.47),v(6,.134*l,.46),v(7,.043*l,-.52),v(8,.027*l,.67),t>this.nextWild){const x=this.rnd()*1.48-.74;if(!i&&!h&&l<.59)if(c<.53){const k=1570+this.rnd()*1190,w=Math.floor(2+this.rnd()*4);for(let M=0;M<w;M++){const S=k*(.88+this.rnd()*.22),q=t+.164*M;this.tone(q,S*.9,S*1.21,.102,.012,x,"sine",this.ambient,.025,!0),this.tone(q+.071,S*1.21,S*.94,.081,.01,x,"sine",this.ambient,.006,!0)}}else for(let k=0;k<9;k++)this.tone(t+k*.094,4520,4820,.057,.008,x,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,x,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,x,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||c>.5?2.6:7.25)}if(t>this.nextDrip){const x=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,u+x*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,x,.83,this.ambient,.001),g>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*g,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const a=R(s,.22,1.84)/(1+i*.092+i*i*.0023),r=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(p,g=.09,m=.8,b=0)=>this.strike(r+b,p*l,m,g*a,c),d=(p,g,m=.25,b=0)=>this.tone(r+b,p*l,p*.33,m,g*a,c),u=(p,g,m,b,v=.008,x=0,k=.74)=>this.air(r+x,p*l,g,m,b*a,c,k,this.effects,v),f=(p,g=.111,m=.1)=>p.forEach((b,v)=>this.pluck(r+v*g,b,m*a,c,this.effects));switch(e){case"step":case"land":case"jump":{const p=at(t.x,t.z),g=p&&p.name!=="stone",m=this.g.zone==="surface"&&!p&&Ee(t.x,t.z)<.44&&te(t.x,t.z)>10,b=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(g?178:137,.133*b,.14),g&&(h(344,.021,.124),d(243,.081,.1,.039)),u(m?2750:1651,510,.19,(m?.26:.186)*b,.005),this.air(r+.036,m?3900:2400,940,.17,.082*a*b,.14*this.alternate,.96,this.effects,.017);break}case"splash":u(820,3215,.43,.44,.034);for(let p=0;p<5;p++)this.tone(r+.026*p,320+p*114,1121+p*113,.099,.044*a,c);break;case"swing":case"strong":case"dodge":case"wind":{const p=e==="strong",g=p?1.52:1;u(176/g,2320,.322*g,.85,.092*g,.016,1.57),u(1150,112,.38*g,.58,.051,.129*g),e!=="dodge"&&h(1524,.032,.5,.134*g),p&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const p=e==="burst";u(270,4230,p?.93:.69,.57,.16,.011,1.78),u(2183,121,p?1.49:.87,.66,.135,.159),d(135,.29,p?1.6:.75,.28),f(p?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),p&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),u(1780,189,.292,.78,.003),u(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const p=e==="forge",g=e==="perfect"||e==="parry";u(4150,1390,.26,p?.34:.68,.003),h(p?854:g?1191:693,g?.166:p?.087:.132,g?1.91:.72),d(p?336:177,p?.081:.235),g&&(h(741,.09,1.7,.048),u(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),u(2146,186,.71,.44,.01);for(let p=0;p<6;p++)h(385+718*this.rnd(),.037,.38,p*.038);break;case"return":case"draw":u(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":f(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(u(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":f(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),u(620,3640,.86,.14,.27),h(b0(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),u(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":u(1300,3870,.22,.169,.04),f([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":u(2470,980,.074,.106,.002),this.tone(r,e==="lock"?1050:720,680,.107,.056*a,c);break;default:u(915,390,.27,.17)}}}const Bt=(n,e,t,s,o,i,a)=>({place:Ri[n],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:a}),jo=[Bt("square",-1.81,8.57,-5.6,.027,3.14,14.08),Bt("well",-1.86,1.23,29,-.207,2.82,10.24),Bt("smith",7.63,-.87,4,.05,3.21,10.54),Bt("falls",-48.39,-23.83,-12,.129,3.37,14.38),Bt("bridge",-43.2,29.4,28,.011,3.09,11.72),Bt("flowers",-81.75,52.1,50,-.02,3.12,12.64),Bt("bamboo",54,32,4,.051,3.12,9.84),Bt("walk",67.3,-88,-113,-.026,3.18,11.27),Bt("rope",76.75,-130,113,-.063,3.25,11.5),Bt("brook",50.42,4.18,-34,-.082,3.13,10.68),Bt("valley",-5,74,5,-.166,3.15,9.71),Bt("road",6.61,-80,-19,.209,3.46,9.84),Bt("peaks",-79,-91,64,.104,3.14,10.4)],w1=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,du=`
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
 }`,uu=`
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
 }`;function fu(n,e,t){const s=ce(2029),o={value:0},i=new qe({uniforms:{...t,tStone:{value:n.maps.crag},tBump:{value:n.maps["crag.nor"]}},vertexShader:w1,fragmentShader:du,side:st}),a=(r,c,l)=>{for(let h=0;h<c;h++){const d=c===1?0:.004+s()*.004,u=B/c,f=r.map(([v,x])=>new Lt(v,x)),p=new Hl(f,c===1?120:16,h*u+l+d,u-2*d),g=p.getAttribute("position"),m=c>1?(s()-.5)*.005:0;for(let v=0;v<g.count;v++){const x=v<f.length||v+f.length>=g.count;g.setY(v,g.getY(v)+m-(x&&c>1?.007:0)+(s()-.5)*.0018)}p.computeVertexNormals();const b=new Pt(p,i);b.name="静台 · 石座",e.add(b)}};a([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),a([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[r,c,l,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const u=new Pt(new Hs(c,l),new qe({uniforms:{seconds:o,kind:{value:r}},vertexShader:w1,fragmentShader:uu,transparent:!0,depthWrite:!1,side:El}));u.position.set(0,h,d),r===2&&(u.rotation.x=-E*.5),u.renderOrder=2+r,u.name="静台 · 流岚",e.add(u)}return o}const rn=y(-.67,.85,1.07).normalize();class pu{canvas=document.createElement("canvas");gl;camera=new Q1(31,1,.12,16);light=new la(-1.2,1.2,1.2,-1.2,.05,7);scene=new Li;pedestal=new js;actor;clock=0;angle=0;target=0;scale=1;active="";shadow;depth;lightToNDC=new os;mist;pointer=-1;x=0;constructor(e){this.gl=new Y1({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new ba(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new Ao(2048,2048,Lo);s.compareFunction=K1,s.magFilter=s.minFilter=no,this.shadow=new $s(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:rn}}),this.depth=new qe({vertexShader:t.vertexShader,uniforms:{uBlink:t.uniforms.uBlink,uSpeak:t.uniforms.uSpeak,uSeal:t.uniforms.uSeal,uGrasp:t.uniforms.uGrasp,uMuscle:t.uniforms.uMuscle,uWisps:t.uniforms.uWisps},side:st,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.scene.add(this.pedestal),this.mist=fu(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:rn}});const o=this.canvas;o.onpointerdown=i=>{this.pointer=i.pointerId,this.x=i.clientX,o.setPointerCapture(this.pointer),i.preventDefault()},o.onpointermove=i=>{i.pointerId===this.pointer&&(this.target+=(i.clientX-this.x)*.014,this.x=i.clientX)},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>{this.pointer=-1},o.ondblclick=()=>{this.target=0,this.scale=1},o.addEventListener("wheel",i=>{this.scale=R(this.scale-i.deltaY*74e-5,.81,1.49),i.preventDefault()},{passive:!1})}mount(e,t){this.active!==t&&(this.angle=this.target=0,this.scale=1,this.active=t),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:a,light:r,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),d=Math.round(l.width*h),u=Math.round(l.height*h);if(!d||!u)return;(s.width!==d||s.height!==u)&&o.setSize(d,u,!1);const f=this.active==="realm",p=this.active==="gear";this.clock+=e,this.mist.value=this.clock,this.angle=re(this.angle,this.target,16,e);const g=z(this.clock*.77);i.yaw=E+(f?0:p?-.153:.216)+.019*g-this.angle,i.tilt=f?0:-.066,i.look=(f?0:.046)*z(this.clock*.61),i.equipment(t.gear),i.armed=!1,i.steel=t.weapon==="river"?.86:0,i.action(f?"rest":"idle",1),i.pose(e),this.pedestal.visible=f;const m=f?1.478:p?2.05:1.35,b=f?.462:p?.964:1.2;a.aspect=d/u,a.zoom=this.scale;const v=m*.5/Math.tan(a.fov*E/360);a.position.set(0,b+(f?.214:p?.13:.123),v),a.lookAt(0,b,0),a.updateProjectionMatrix(),r.position.copy(rn).multiplyScalar(3.36),r.position.y+=b,r.lookAt(0,b,0),r.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.setRenderTarget(this.shadow),this.pedestal.visible=!1,c.overrideMaterial=this.depth,o.render(c,r),this.pedestal.visible=f,c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,a)}}const ps=(n,e,t,s="")=>'<div class="stat-line">'+hl(n)+e+"<span>"+t+s+"</span></div>",mu=(n,e,t="",s="")=>ye(n,e,"coin "+t,!0,s);function ml(n,e=!1){const t=Eh(n),s=["root","force","step","spirit","eye"],o=ac.map((r,c)=>ps(s[c],ic[r],t[c])).join(""),i=ps("heart","气血",vt(n))+ps("leaf","体力",Ps(n))+ps("spirit","法力",Nt(n))+ps("shield","架势",Vo(n)),a=ps("sword","攻击",rr(n))+ps("shield","防御",hc(n))+ps("burst","暴击率",eo(cc(n)*100,1),"%")+ps("art","暴击伤害",eo(lc(n)*100,1),"%")+ps("guard","削架",eo(Mn(n)*100,1),"%");return'<aside class="character-sheet">'+Qt(e?"战斗属性":"基础属性")+(e?a:o)+Qt("四条资源")+i+"</aside>"}function bu(n,e,t,s){const o=n.level<4?0:n.level<8?1:2,i=["初期","中期","后期"],a=["炼气","筑基","金丹","元婴","化神"],r=n.level<10?R(n.xp/Uo(n)):1;let c="";for(let p=0;p<10;p++){const g=(161+p*24.22222222222222)*Math.PI/180,m="left:"+(217+Math.cos(g)*181)+"px;top:"+(217+Math.sin(g)*181)+"px";c+='<i class="bead'+(p<n.level?" lit":"")+(p===n.level-1?" current":"")+'" style="'+m+'" title="炼气 '+(p+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(n.level-1+r)/9)+' 360"/></svg>',d=a.map((p,g)=>mu("tier-"+g,p,(g?"sealed":"enlightened")+(s===g?" pointed":""),p+(g?" · 后续境界":" · 当前境界"))).join(""),u=s>0?"<b>"+a[s]+" · 未开启</b>须先修至"+a[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":n.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",f=Wo("<b>灵根共鸣</b>"+zn.map((p,g)=>ye("element-"+g,"<b>"+p+"</b>"+dc[g],"element"+hs(n.element===g))).join("")+ye("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+ul(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+n.level+' 层</div><div class="phases">'+i.map((p,g)=>'<span class="'+(g===o?"now":g<o?"before":"")+'"><i></i>'+p+"</span>").join("")+'</div><div class="exp-head">修为<span>'+n.xp+" / "+(n.level>=10?"圆满":Uo(n))+'</span></div><div class="exp-track"><i style="width:'+100*r+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+Qt("灵根")+'<div class="root-pair">'+ye("roots",'<span class="hex-bead">'+(n.element===0?ga(7):rs(["surge","spring","leaf","flame","stone"][n.element]))+"</span>主灵根 · "+zn[n.element]+"<small>灵根共鸣</small>","root-icon")+ye("closedRoot",'<span class="hex-bead">'+rs("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+Wo(u,"benefits")+"</section>"+dl(n)+ml(n,e)+(t?f:"")}function gu(n,e,t,s){const o=Pi.concat("武器").map((m,b)=>{const v=b===6,x=Yi(n,Math.min(5,b)),k=v?n.weapon==="old"?13:14:x.icon,w=v?Bo(n.weapon):x.name;return ye("slot-"+b,Ls(k,"gear")+"<span><small>"+m+"</small>"+w+"</span>","gear-slot"+hs(e===b))}).join(""),i=e===6,a=i?[13,14]:St.filter(m=>m.slot===e).map(m=>m.icon),r=i?n.weapon==="old"?13:14:Yi(n,e).icon;a.includes(t)||(t=r);const c=m=>m<13?St[m].name:Bo(m===13?"old":"river"),l=m=>m===13||m===14&&fe(n,"riverSword")||m<13&&ua(n,St[m]),h=St[t],d=t===r?"已装备":l(t)?"换上":"尚未取得",u=i?"淬炼 +"+(t===13?n.oldRank:n.waterRank):Pi[e],f=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,p=m=>i?"攻击 "+rr({...n,weapon:m===13?"old":"river"}):Ro(St[m].stat,St[m].n),g=a.map(m=>ye("garment-"+m,Ls(m,"gear")+(l(m)?"":"<em>"+rs("lock")+"</em>")+(r===m?"<small>◆</small>":""),"item-cell"+hs(m===t),!0,c(m))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+Qt("衣装与佩剑")+o+'</div><section class="gear-alts">'+Qt(Pi[e]||"佩剑")+'<div class="gear-cells">'+g+"</div>"+Wo("<small>"+u+"</small><b>"+c(t)+'</b><div class="gilt">'+p(t)+"</div>"+(r!==t?'<div class="faint">当前　'+p(r)+"</div>":"")+'<div class="item-desc">'+f+"</div>"+(l(t)?"":'<div class="known">出处　'+(i?"井底暗河":h.source)+"</div>")+ye("wear",d,"gilt-btn",l(t)&&t!==r),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+n.level+" 层</div>"+ml(n,!s)+'<div class="weapon-foot">'+Qt("剑技 · "+Bn(n.art))+ye("stance","切换为"+(n.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const vu={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},bl=[3,1,7,14,4,15,12],yu=[0,1,2,3,4,5,6,7,8,9,10,13];function xu(n,e,t,s){const o=s?250:530,i=414;let a="",r="";const c=u=>{const f=s0[u];return[s?(.5+Math.sign(f.x-50)*.39)*o:f.x*o/100,f.y*i/100]},l=io(n,e),h=u=>l&&Do(n,e,u),d=u=>l&&er(n,e,u);for(const[u,f]of s0.entries()){if(s&&!yu.includes(u))continue;const p=Ki(e,u),[g,m]=c(u);for(const q of u===13&&s?[10]:f.parent){const[F,L]=c(q),C=h(u)?"live":d(u)?"possible":"",A="M"+F+" "+L+"L"+g+" "+m;a+='<path class="'+C+'" d="'+A+'"/>',C&&(a+='<path class="live shimmer" style="animation-delay:-'+u*.891+'s" d="'+A+'"/>')}const b=u===10,v=h(u),x=d(u),k=u===t,w=b?bl[e]:vu[p.icon]??2,M=p.short?p.name+"<br>"+Ro(p.bonus,p.n):s&&u===13?"终极绝技":p.name,S=(p.short?"tiny ":"")+(b?"core ":"")+(v?"lit":x?"possible":"dim")+(k?" lit-focus":"");r+='<div class="vertex" style="left:'+g+"px;top:"+m+'px">'+ye("talent-"+u,ga(w)+(x?"":"<em>"+rs("lock")+"</em>")+"<small>"+M+"</small>",S,!0,p.name+" · "+Ro(p.bonus,p.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+a+"</svg>"+ul(o*.5,i*.4,93)+r+"</div>"}function wu(n,e,t,s){const o=Wt.map(([b,v],x)=>(x===0?"<div>武学 · 流派</div>":x===3?"<div>法术 · 修派</div>":"")+ye("branch-"+x,b+" · "+v+(n.school===x?"<small>主攻</small>":io(n,x)?"":rs("lock")),"branch"+hs(e===x))).join(""),i=io(n,e),a=Ki(e,t),r=Do(n,e,t),c=i&&er(n,e,t),l=n.skills.filter(b=>b.startsWith(e+"-")).length,h=i?r?n.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",d=t===0?Wt[e][2]:Ro(a.bonus,a.n),u=r?"已习得":c?"消耗技能点 1":"需先习得 "+a.parent.filter(b=>!Do(n,e,b)).map(b=>Ki(e,b).name.split(" · ").at(-1)).join("、"),f=i?u:Sn[e],p=(i&&t>0?"习得后常驻生效。":"")+Wt[e][3],m=[Bn(n.art),"流泉诀","千川",Zn[n.school]].map((b,v)=>ye("move-"+v,"<span>"+ga([n.art==="blade"?14:1,4,13,bl[n.school]][v])+"</span><small>"+b+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+Qt("流派与修派")+o+"</div>"+Wo("<b>"+Wt[e][0]+" · "+Wt[e][1]+"</b>已激活节点　"+(l+Number(i))+" / "+s0.length+"<br>"+Wt[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+Qt("功法天赋树"+(s?"":" · "+Wt[e][0]))+"</div>"+xu(n,e,t,s)+dl(n)+Wo("<b>"+a.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+f+'</div><div class="node-effect"><span>【功法效果】</span>'+p+"<span>【主攻加成】</span>"+Wt[e][2]+'</div><div class="choice-pair">'+ye("learn",h,"gilt-btn",!!(c&&(!r||n.school!==e)))+ye("school",n.school===e?"已主攻":"设为主攻","gilt-btn",i&&n.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+Bn(n.art)+'</div><div class="arsenal">'+m+"</div>","node-info")}const ku=(n,e)=>[(n.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+eo(4.6*Ii(n),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+uc(n)+"，调息 "+eo(5.9*Ii(n),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",Zn[n.school]+" · "+Wt[n.school][2]][e],Ke=(n,e,t,s,o,i,a,r)=>({name:n,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:a,quick:r}),Wi=["道具","材料","装备","卷册","信物"],gl=["默认","数量","品阶"],zu=["凡品","良品","珍品","逸品","仙品"];function W0(n,e,t){const s=[Ke("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),Ke(Ks[0],1,n.doses,0,2,"服用后回复 "+Math.round(59*qn(n))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),Ke(Ks[1],2,n.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),Ke(Ks[2],3,n.balm,0,1,"服用后回复 "+Math.round(32*qn(n))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),Ke(Ks[3],4,n.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),Ke("行路札记",5,n.seen.length,0,1,"石井村十三景，已记下 "+n.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),Ke("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),Ke("青心草",7,n.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),Ke("赤铜矿",8,n.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),Ke("铜钱",9,n.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),Ke("灵晶",10,n.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),Ke("精魄",11,n.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=a=>({...Ke(Bo(a===13?"old":"river"),a,1,2,a===13?1:4,a===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:a});s.push(o(13)),fe(n,"riverSword")&&s.push(o(14));for(const a of St.filter(r=>ua(n,r)))s.push({...Ke(a.name,a.icon,1,2,a.token?3:1,Ro(a.stat,a.n)+`
`+a.desc,a.source),gear:!0,wear:a.icon});s.push({...Ke("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),fe(n,"page")&&s.push(Ke("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),fe(n,"record")&&s.push(Ke("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(Ke("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),fe(n,"letter")&&!fe(n,"letterDone")&&s.push(Ke(fe(n,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),fe(n,"letterDone")&&s.push(Ke("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(fe(n,"ember")||n.chapter>=5)&&s.push(Ke("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(a=>a.kind===e);return t&&i.sort((a,r)=>t===1?r.quantity-a.quantity:r.rarity-a.rarity),i}function na(n,e){return e.quick!==void 0?n.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&n.gear[5]===e.name:e.wear>=13?e.wear===(n.weapon==="old"?13:14):n.gear.includes(e.name)}const vl=n=>n.quick!==void 0?"使用":n.wear!==void 0||n.icon===0?"装备":n.kind===3?"参悟":n.kind===4||n.icon===5?"翻阅":"检视";function Su(n,e,t,s,o){const i=Wi.map((p,g)=>ye("group-"+g,rs(["pack","stone","coat","scroll","gem"][g]),"item-type"+hs(g===e),!0,p)).join(""),a=W0(n,e,s),r=ht(t,a.length),c=a[r],l=Array.from({length:16},(p,g)=>{const m=a[g];if(!m)return'<div class="item-cell"></div>';const b=Ls(m.icon,m.gear?"gear":"relics"),v=m.quantity>0?m.quantity:"—";return ye("item-"+g,b+"<span>"+v+"</span>"+(na(n,m)?"<small>"+(m.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+m.rarity+hs(g===r),!0,m.name)}).join(""),h=tr.map((p,g)=>ye("quick-"+g,Ls(g+1)+"<small>"+n[p]+"</small>","swift"+(n.quick===g?" active":""),!0,Ks[g])).join(""),d=na(n,c),u='<div class="item-quality rare'+c.rarity+'">'+zu[c.rarity]+"</div>"+Qt(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+To(n):"")+"<br>"+Wi[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+ye("use",vl(c),"gilt-btn")+(c.quick!==void 0?ye(d&&c.quick?"craft":"prepare",d?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!c.quick):"")+"</div>",f=ye("inspect",Ls(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+ye("priorGroup","‹","turn")+i+ye("nextGroup","›","turn")+'</div><div class="group-name">'+Wi[e]+'</div><div class="item-grid">'+l+"</div>"+ye("sort",rs("sort")+"排序　"+gl[s],"sort-items")+'<div class="belt">'+ye("group-0",Ls(n.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+u+'</div><div class="exhibit-shadow"></div>'+f+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+f+"<b>"+c.name+"</b>"+ye("inspect","收起","gilt-btn")+"</div>":"")}const Wn=["游记","头目","异众","人物","山川志","纪行"],Mu=["main","spring","herbs","letter","vista"],lt=(n,e,t,s,o,i="",a=!1)=>({name:n,picture:e,tag:t,verse:s,body:o,foot:i,hidden:a}),ju=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function Ni(n,e){switch(e){case 0:return Mu.map((t,s)=>{const o=e0(n,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+n.seen.length+" / 13":"支线 · 石井村";return{...lt(cl[t],[10,11,12,13,14][s],o.goal,ju[s],o.text,i),quest:t}});case 1:return[lt("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),lt("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",n.chapter<3)];case 2:return[lt("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),lt("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),lt("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),lt("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),lt("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[lt("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),lt("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),lt("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),lt("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),lt("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",n.chapter<4)];case 4:return Ne.map((t,s)=>({...lt(t.name,s,"人界 · 石井村",n.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",n.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",n.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[lt("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+n.seen.length+` / 13
归元阵　`+n.circles.length+` / 6
开启宝箱　`+d1.filter(t=>n.opened.includes(t.id)).length+" / "+d1.length+`
破敌　`+n.victories+`
卸势　`+n.parries+`
完美闪避　`+n.dodges+`
处决　`+n.finishers,"主灵根 · "+zn[n.element]),lt("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),lt("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function qu(n,e,t,s){const o=Ni(n,e),i=ht(t,o.length),a=o[i],r=a.quest,c=r&&n.target===r,l=o.map((b,v)=>ye("entry-"+v,(b.hidden?"？？？":b.name)+(b.quest===n.target?"<i>◆</i>":b.site&&n.seen.includes(Ne[v].id)?"<i>·</i>":""),"record"+hs(v===i))).join(""),h=Wn.map((b,v)=>ye("chapter-"+v,(e===v?"▾　":"　")+b,"chapter"+hs(e===v))+(e===v?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),d=a.hidden?"未录":a.name,u=a.hidden?"行至山门再记。":a.tag,f=a.hidden?"":Ls(a.picture,e===4?"landprints":"etching"),p=ye("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+u+"</span><i>石井<br>村志</i>"+f+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),g=a.hidden?"此人尚未现身。":a.body,m=r&&e0(n,r).dest?ye("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?ye("forget","停止追踪","gilt-btn"):""):a.site?ye("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+Qt("影神图 · "+Wn[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+Qt(d)+'<div class="poem">'+(a.hidden?"":a.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+g.replace(/\n/g,"<br>")+"</div>"+(a.hidden?"":'<div class="book-foot">'+a.foot+"</div>")+(r?'<div class="entry-tag">'+u+"</div>":"")+'<div class="record-actions">'+m+"</div>"+ye("unroll",ll("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+p+'<div class="inscription"><b>'+d+"</b>"+g+"</div>"+ye("unroll","合拢长卷","gilt-btn")+"</section>":p)}const cn=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],Tu=["pad","monitor","settings","audio","text","compass","folder"],N0=(n,e,t,s,o)=>({key:n,name:e,desc:t,values:s,labels:o}),ms=(n,e,t)=>N0(n,e,t,[!1,!0],["关闭","开启"]),Ft=(n,e,t,s=0,o=1,i=.05,a=100)=>({key:n,name:e,desc:t,band:[s,o,i,a]}),Vt=(n,e,t,s)=>({key:n,name:e,desc:s,read:t}),k1=["轻量","均衡","精细","极致"],z1=n=>n.r.gl.domElement.width+" × "+n.r.gl.domElement.height;function ln(n,e,t){switch(n.prefs,e){case 0:return[Vt("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),Ft("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),ms("inverted","纵向反转","反转环视时镜头的上下方向。"),ms("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),Ft("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),Ft("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1)];case 1:return[Vt("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),Vt("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),Vt("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),Vt("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),Vt("resolution","渲染分辨率",z1(n),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),N0("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),ms("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...Ft("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},Ft("shake","镜头抖动","降低受击时的画面晃动。"),Ft("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[N0("quality","画面品质","控制阴影精度、近景草木与山间体积光的采样。极致适合独立显卡。更改预设会关闭自动调节。",[0,1,2,3],k1),ms("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+k1[n.r.quality]+"。"),N0("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),Ft("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),Ft("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),Ft("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),Ft("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),Vt("resolution","渲染分辨率",z1(n),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[Ft("volume","主音量","调整游历、菜单与战斗的总音量。"),Ft("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),Ft("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),Ft("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),Vt("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[ms("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),ms("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),ms("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),ms("showFps","性能信息","显示帧率与当前渲染分辨率。"),ms("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[N0("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),N0("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),ms("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[Vt("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[Vt("slot","游历时长",n.saved?Ui(n.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[Vt("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...n.saved?[Vt("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],Vt("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class Fu{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return ln(this.g,this.group,this.inGame)}choose(e){this.group=ht(e,cn.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return eo(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?rs("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||ln(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=ht(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,a)=>i.classList.toggle("paper",a===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[ht(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=ht(this.row,t.length);const s=t[this.row],o=cn.map((r,c)=>ye("prefs-"+c,rs(Tu[c])+r,"prefs-group"+hs(c===this.group))).join(""),i=t.map((r,c)=>{const l=ye("option-"+c,r.name,"pref-label")+'<div class="option-value">'+this.value(r)+"</div>";return(r.header?Qt(r.header):"")+'<div data-row="'+c+'" class="option-row'+hs(c===this.row)+'">'+l+"</div>"}).join(""),a=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:ln(e,2,this.inGame)[3])+"</div>"+ye("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+ye("exit",rs("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+Qt(cn[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+a}}class Au{constructor(e){this.g=e,this.prefs=new Fu(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return Ni(this.g.s,this.chapter)[this.entry]}get activeItem(){return W0(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(J0,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=ht(e,7),this.garment=this.slot===6?this.g.s.weapon==="old"?13:14:Yi(this.g.s,this.slot).icon}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,Ni(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",vl(t)],t.quick!==void 0?[t.quick&&na(e,t)?"craft":"prepare",t.quick&&na(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,a,r)=>ye(i,t?r:ll(a,r),"command"),o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+o.map(([i,a],r)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[r],a)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=bu(t,this.details,this.roots,this.tier);break;case"gear":o=gu(t,this.slot,this.garment,this.details);break;case"arts":o=wu(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=Su(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=qu(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+Pd(e.s,s,this.title,e.input.gamepad)+Rd()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new pu(this.g.r)),this.studio.mount(e,this.page),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),a=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*a:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*a)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,vt(s)),s.mp=Math.min(s.mp,Nt(s)),o.energy=Math.min(o.energy,Ps(s)),o.armor=Math.min(o.armor,Vo(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(J0);this.g.openTab(t[ht(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=ht(e,Wi.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=ht(e,Wn.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=ht(e,Wt.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!io(s,e))return this.notice(Sn[e]);if(Do(s,e,t))return this.act("school");if(!er(s,e,t))return this.notice("需先参悟前置节点");if(!nc(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(Jn(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(a=>!a.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+Wt[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!fe(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=St[t];if(!ua(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!fe(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=W0(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=Tn(t);if((!i.hp||t.hp>=vt(t))&&(!i.mp||t.mp>=Nt(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?St[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&e0(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?al(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!nl(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),a=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(J0,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=a;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=a,this.roots=!1,this.commit("crystal"),this.notice(dc[a]);return;case"slot":this.chooseSlot(a);break;case"garment":this.garment=a;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(a);break;case"talent":if(this.node===a){this.learn();return}this.node=a;break;case"learn":this.learn();return;case"school":if(!io(s,this.branch))return this.notice(Sn[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+Wt[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"dual":t.prefs.portrait=!t.prefs.portrait,rl(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":a===0&&t.art(),this.notice(ku(s,a));return;case"group":this.setGroup(a);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=a;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=W0(s,0,this.sort).findIndex(r=>r.quick===a);break;case"sort":{const r=this.activeItem;this.sort=ht(this.sort+1,gl.length),this.item=W0(s,this.group,this.sort).findIndex(c=>c.name===r.name);break}case"prepare":{const r=this.activeItem.quick;if(r===void 0)return;if(s.quick===r&&r!==0){this.craft();return}s.quick=r,this.commit("take"),this.notice("快捷使用 · "+Ks[r]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(a);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=a;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(a);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=a,this.prefs.list[a]?.band){this.prefs.focus(a);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,ol()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,a=s||o,r=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)a&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+a*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&a)return this.act("element-"+ht(r.element+a,5)),!0;s?this.tier=ht(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=this.slot===6?[13,14]:St.filter(l=>l.slot===this.slot).map(l=>l.icon);s?this.garment=c[ht(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(!a){this.setBranch(this.branch+i);break}const c=s0[this.node];let l=1/0,h=this.node;for(const[d,u]of s0.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const f=u.x-c.x,p=u.y-c.y;if(f*s+p*o<=0)continue;const m=Math.hypot(f,p)+Math.abs(f*o-p*s)*1.3;m<l&&(l=m,h=d)}this.node=h;break}case"pack":a?this.item=ht(this.item+s+o*4,W0(r,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=ht(this.entry+o,Ni(r,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const it=1176,Nn=n=>n==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function Lu(n,e){const t=document.createElement("canvas");t.width=t.height=it;const s=t.getContext("2d"),o=s.createImageData(it,it),i=o.data,a=Nn(e),r=it/a.s,c=k=>(k-a.x)*r,l=k=>(k-a.z)*r,h=ce(9005),d=e==="surface",u=d?n.world.land:n.world.cave,f=d?xe:u.floor,p=d?.59:.14,g=d?it:it/2,m=new Float32Array((g+1)**2);for(let k=0;k<=g;k++)for(let w=0;w<=g;w++){const M=a.x+w/g*a.s,S=a.z+k/g*a.s;m[k*(g+1)+w]=!d&&!u.limit(M,S)?-6:f(M,S)}const b=(k,w)=>m[R(w,0,g)*(g+1)+R(k,0,g)],v=[89,129,125];for(let k=0;k<it;k++)for(let w=0;w<it;w++){const M=(k*it+w)*4,S=Me(g*w/it),q=Me(g*k/it),F=a.x+w/r,L=a.z+k/r,C=b(S,q),A=d?nt(F,L):-.29,D=d?2:1,H=b(S+D,q)-b(S-D,q),V=b(S,q+D)-b(S,q-D),Q=Te(w*.017,k*.017)*5+Te(w*.006,k*.006)*8+(h()-.5)*17,K=R(.1+.46*te(H,V)/p),N=R((H*.77+V)*.28,-.81,.96),O=W(C/5-Math.round(C/5)),Y=j(14,63,C),se=d&&O<.053&&K>.23,_=d?[222,208,172]:[186,177,151],oe=d?[76,96,91]:[52,62,54],le=d&&(F>27&&L>6&&L<82&&F<98||F>28&&L<-5&&L>-50||F<-36&&L>-26&&L<74),ne=!d&&C<-5?.81:R(Y*.27+K*.25+.086-.31*N+(se?.154:0)+(le?.088:0));for(let J=0;J<3;J++){let ae=P(_[J],oe[J],ne);d&&le&&F<0&&(ae+=[12,-4,-1][J]),(C<A+.009&&C>-5||d&&C<A)&&(ae=v[J]+.11*Q+G(0,15+(C-A)*16),C>A-.16&&(ae+=20));const pe=1-j(.012,.089,Z(w,k,it-w,it-k)/it);i[M+J]=R(ae+Q-pe*29,0,255)}i[M+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const x=(k,w,M)=>{s.beginPath();for(const S of k)s.lineTo(c(S.x),l(S.z));s.strokeStyle=w,s.lineWidth=M,s.stroke()};if(d){for(let k=0;k<8200;k++){const w=h()*297-149,M=h()*290-179;if(xe(w,M)<nt(w,M)||te(w,M)<30)continue;const S=w<-40&&w>-118&&M>-9&&M<75,q=w>26&&w<110&&M>-50&&M<87;if(!S&&!q&&(h()<.6||Cs(w,M)<.45))continue;const F=c(w),L=l(M);if(S)s.beginPath(),s.arc(F,L,1.61+h()*2.8,0,B),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const C=6+h()*12;s.beginPath(),s.moveTo(F,L-C),s.lineTo(F+1.8,L-C*.74),s.lineTo(F+.16,L-C*.7),s.lineTo(F+C*.25,L),s.lineTo(F-C*.21,L-C*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const k of Io){const w=o0(k,1.62);x(w,"rgba(85,65,43,.47)",6),x(w,"#f2ddaa",3.39)}for(const k of fc){const w=o0(k,.71);x(w,"#503c2e",8.61),x(w,"#dbb87d",5),s.setLineDash([1.7,4.2]),x(w,"#614832",5),s.setLineDash([])}for(const k of Zs){s.save(),s.translate(c(k.x),l(k.z)),s.rotate(-k.rot);const w=r*k.w,M=r*k.d;s.fillStyle="#4a4236",s.fillRect(-w/2,-M/2,w,M),s.fillStyle="#908065",s.fillRect(-w/2+1,-M/2+1,w-2,M*.47),s.fillStyle="#cbb27e",s.fillRect(-w/2-2,-.81,w+4,1.91),s.restore()}for(const[k,w,M]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(M,c(k),l(w))}else for(const[k,w,M]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(M,c(k),l(w));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,it-26,it-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,it-38,it-38),t}class Cu{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=ie("#map-surface"),this.image=ie("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.33:.33)},{passive:!1});let e=-1,t=0,s=0;this.wrap.addEventListener("pointerdown",i=>{i.target.closest("button")||(e=i.pointerId,t=i.clientX,s=i.clientY,this.dragging=!1,this.wrap.setPointerCapture(e))}),this.wrap.addEventListener("pointermove",i=>{if(e!==i.pointerId||this.zoom===1)return;const a=i.clientX-t,r=i.clientY-s;!this.dragging&&te(a,r)<4||(this.dragging=!0,t=i.clientX,s=i.clientY,this.sx+=a,this.sy+=r,this.transform())});const o=i=>{if(e===i.pointerId&&(e=-1,!this.dragging&&i.type==="pointerup")){const a=this.image.getBoundingClientRect(),r=Nn(this.zone),c=(i.clientX-a.left)/a.width*r.s+r.x,l=(i.clientY-a.top)/a.height*r.s+r.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const d=this.zone==="surface"?Ho(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o)}add(e,t,s,o,i,a=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:a})}at(e){const t=Nn(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,Lu(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const a of Ne)this.add({...a,zone:"surface"},a.id,"spot",a.name,a.desc,t.seen.includes(a.id));for(const a of _t){if(!Xo(t,a))continue;const r=t.circles.includes(a.id);a.kind==="circle"?this.add(a,a.id,"circle",a.name+"归元阵",r?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",r):a.kind==="eye"?this.add(a,a.id,"spring",a.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):a.kind==="chest"&&!t.opened.includes(a.id)&&(ze(a,e.position)<15||t.chapter===5)?this.add(a,a.id,"chest",a.name,"尚未开启的箱子。"):a.kind==="seal"&&t.chapter===1?this.add(a,a.id,"gem",a.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(a.kind)&&this.add(a,a.id,a.kind==="blade"?"sword":"home",a.name,"井下暗河。")}const s=e0(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",e0(t).goal,e0(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=a=>a.kind==="spot"?"<span>"+a.label+"</span>":"",i=this.points.map((a,r)=>'<button class="map-mark mk-'+a.kind+(a.live?" known":" unknown")+'" style="'+this.at(a.p)+'" data-point="'+a.id+'" data-map="'+r+'" aria-label="'+a.label+'" title="'+a.label+'">'+Ct(a.kind==="spot"?"circle":a.kind)+o(a)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(t.loc)+";rotate:"+e.actor.yaw+'rad">'+Ct("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(a=>a.addEventListener("click",r=>{r.stopPropagation(),this.choose(this.points[+a.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(a=>a.id==="pin"||a.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=ie("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=e.p.zone===s.loc.zone?"约 "+Math.round(ze(e.p,s.loc))+" 米":e.p.zone==="under"?"井下":"地表",a=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"";t.innerHTML='<div class="small-title">'+[a,i].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",ie("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(r=>r.classList.toggle("picked",this.points[+r.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=R(this.sx,-e,e),this.sy=R(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface")}scale(e){const t=this.zoom;this.zoom=R(t+e,1,4.3),this.sx*=this.zoom/t,this.sy*=this.zoom/t,this.transform()}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),ie("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const S1={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Pe=(n,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+n+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",wo=(n,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+Ct(n)+"</button>",v0=(n,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+n+"</h2>",Ss=(n,e)=>'<div class="ledger"><span>'+n+"</span><b>"+e+"</b></div>",M1=n=>n.loc.zone==="under"?"地下暗河":Ho(n.loc.x,n.loc.z).name,ko=(n,e,t=0,s=1,o=.01)=>'<input aria-label="'+n+'" data-opt="'+n+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',Pu=n=>'<div class="small-title">'+n+"</div>",At=(n,e,t="")=>Pe(n,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),Ru=n=>n.chapter>=5?"序章已完结":"序章 · 灰烬",Du=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab","锁定或解除锁定","准星键"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class Eu{constructor(e){this.g=e,this.panels=new Au(e),this.atlas=new Cu(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",ie("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",ie("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm)return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=ie("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+M1(e)+"　·　炼气 "+e.level+" 层　·　"+Ui(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?At("resume","继续游历")+t+At("new","重新启程"):At("new","进入石井村")}
      ${At("tour","十三景巡游")}
      ${At("options","设　　定")}
      ${At("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${wo("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",a=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",r=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Pe("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Pe("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+'</nav><div class="tour-prompt">'+(s.active?a:r)+"</div>"}album(){const e=this.g.tourIndex;return'<section class="album-copy"><header>'+v0("十三景巡游","石井村　／　山川志")+wo("close","back","返回巡游")+'</header><div class="tour-grid scroller">'+jo.map((t,s)=>Pe("tour","<small>"+String(s+1).padStart(2,"0")+"</small>　"+t.place.name,String(s),"tour-choice"+(e===s?" chosen":""))).join("")+'</div><p>可步行、御剑或留影。巡游不记录进度。</p><div class="link-row">'+Pe("tour-origin","回到取景点")+Pe("exit-tour","返回标题")+"</div></section>"}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${v0("暂歇",Ru(t)+"　／　"+M1(t))}
    <div class="pause-list">
     ${At("play","继续游历","Esc")}
     ${At("map","舆　图","M")+At("pack","行　囊","B")+At("journal","见　闻","N")}
     ${At("options","设　定")+At("manual","操作指南")}
     ${At("rescue","返回归元阵")}
     ${At("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${Ui(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div>
      <div class="zoom-keys">${Pe("minus","−")+Pe("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${fe(t,"under")?Pe("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${tn.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Ct("compass")}林洛 ${Ct("diamond")}目标 ${Ct("circle")}归元阵 ${Ct("spring")}灵泉</div>
      <div class="map-links">${tn.filter(s=>t.circles.includes(s.id)).map(s=>Pe("warp",s.name,s.id,"warp-link")).join("")}</div>
      ${Pu("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Pe("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${Du.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;return this.panels.isOpen()?this.panels.draw():'<section class="pane records"><header><nav>'+(this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(S1).map(s=>Pe("tab",S1[s],s,"nav-tab"+(e===s?" chosen":""))).join(""))+"</nav>"+wo("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=a=>{const r=il(t,a),c=a==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+Bo(a)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+r.ore+"　铜钱 "+r.copper+"　·　攻击 +4</p>"+Pe("upgrade","淬炼",a))+"</div>"};o=v0("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(fe(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=v0("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+Ss("修为",t.xp+" / "+(t.level>=10?"圆满":Uo(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Pe("grow","打坐升层","","ink-action",t.level>=10||t.xp<Uo(t));else{const i=ja(t.hour)+" "+Ma(t.hour)+"　"+w0[e.front].name;o=v0(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Pe("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+kr.map(([a,r])=>Pe("rest",r,String(a),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+tn.filter(a=>a!==s&&t.circles.includes(a.id)).map(a=>Pe("warp",a.name,a.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Pe("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Pe("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,a=i&&t.options.length?t.options.map(([r,c])=>Pe("answer",r,c,"dialog-choice")).join(""):Pe("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+a+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=ja(e.photoHour)+"　"+Ma(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+wo("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${ja(e.photoHour)}　${Ma(e.photoHour)}</span>${wo("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${kr.map(([s,o])=>Pe("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${Ss("时辰",ko("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${w0.map((s,o)=>Pe("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${Ss("明暗",ko("light",e.r.atmosphere,.25,2))}
       ${Ss("视野",ko("fov",e.camera.fov,25,82,1))}
       ${Ss("距离",ko("zoom",e.camera.range,.68,12))}
       ${Ss("虚化",ko("lens",e.aperture,0,2.4))}
       ${Pe("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Pe("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Pe("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Pe("reject","返回")+Pe("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+v0("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Pe("revive","回到"+Be[t.last].name+"归元阵")+"</div>";break;case"intro":i=Pe("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+v0("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+Ss("山川志",t.seen.length+" / 13")+Ss("破敌",t.victories)+Ss("游历",Ui(t.elapsed))+"</div>"+Pe("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}handle(e,t){const s=this.g,o=s.s;switch(ie(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const a=this.atlas.chosen;a&&(s.pin(a.id==="pin"?null:a.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+a.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),ie('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio?.draw(e,t.s),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=ie("#notice");s&&(s.hidden=!0)}}}const hn=y(),j1=y(),q1=y(),ra=y(),dt=y(),As=y(),to=y(),ca=y(),Qn=y(),cs=new rt,T1=cs.clone(),z0=cs.clone(),S0=cs.clone(),so=cs.clone(),F1=cs.clone(),A1=cs.clone(),Yn=cs.clone(),dn=cs.clone(),Q0=y(0,-1,0),Ti=y(),un=y();function Hu(n,e,t,s,o){const i=n.b;j1.set(.013*z(o*2.3)-.037*s,.904-.079*t+.008*T(o*3.1),-.025*t),i.hip.position.lerp(j1,e),i.hip.quaternion.slerp($(-.018,.493,-.039*s),e);for(const a of ns){const r=Kt(a),c=r>0,l=i[`thigh${a}`],h=i[`shin${a}`],d=i[`foot${a}`],u=c?-1.071:.099;q1.copy(l.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),ra.set(c?-.021:.004,.11,c?.246:-.242),dt.subVectors(ra,q1);const f=R(dt.length(),.13,.854);dt.normalize(),As.set(c?.849:-.337,-.05,c?-.563:-1),As.addScaledVector(dt,-As.dot(dt)).normalize();const p=h.position.length(),g=d.position.length(),m=(f*f+p*p-g*g)/(2*f);to.copy(dt).multiplyScalar(m).addScaledVector(As,xt(G(0,p*p-m*m))),ca.copy(dt).multiplyScalar(f).sub(to),z0.copy(i.hip.quaternion).invert(),S0.setFromUnitVectors(Qn.copy(h.position).normalize(),to.normalize().applyQuaternion(z0)),z0.premultiply(Yn.copy(S0).invert()),so.setFromUnitVectors(Qn.copy(d.position).normalize(),ca.normalize().applyQuaternion(z0)),F1.copy(so).invert().multiply(z0).multiply($(0,u,-.006*r)),l.quaternion.slerp(S0,e),h.quaternion.slerp(so,e),d.quaternion.slerp(F1,e);const b=.1*z(5.8*o+r)+.053*z(o*9.4);i[`robe${a}`].quaternion.slerp($((c?.138:.702)+.04*t,.047*r+s*.12,r*(.122+.137*t+b*.41)),e),i[`robeEnd${a}`].quaternion.slerp($(-.23-.72*t+b,.19*r+s*.194,r*(.1+.22*t)),e)}}function Gu(n,e){const t=n.b;hn.set(0,.144,0),cs.identity();for(const o of[t.scabbard,t.body,t.hip])hn.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),cs.premultiply(o.quaternion);const s=z(E*e);T1.copy($(E/2,0,0)),t.weapon.position.copy(hn).lerp(ra.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*z(2*E*e),t.weapon.position.y+=.431*z(2*E*e),t.weapon.scale.copy(t.scabbard.scale).lerp(ra.set(2.626,1.836,1.74),e),A1.setFromAxisAngle(Q0,s*2.21),t.weapon.quaternion.copy(cs).slerp(T1,e).multiply(A1),t.tassel.rotation.set(-.068-.12*z(9*n.animTime)*e,.197*e,.272*z(7*n.animTime)*e)}function Ou(n){const e=n.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),n.armed=n.sword=n.airborne=!1,n.speed=n.air=0,n.carry.progress=0,n.movement.reset(),n.action("idle",0),n.pose(0)}function Bu(n,e,t,s,o,i,a){const r=n.b;n.armed=!1,n.speed=0,n.airborne=!1,n.guard=0,n.hit=0,n.action("idle",0),n.pose(e);const c=j(.071,.93,s),l=j(.14,.94,s),h=.041*z(t*5.71)+.026*T(t*8.3),d=T(t*2.7);r.root.rotation.set(i*l,0,-a*.413*l),Hu(n,l,o,a,t),r.body.quaternion.slerp($(-.118-.428*o+.018*d,-.429+.253*a,-.142*a),l),r.neck.quaternion.slerp($(.078+.17*o,-.057*a,.084*a),l),r.head.quaternion.slerp($(.021+.213*o-.57*i,-.056-.559*a,.183*a+.041*d),l),r.knot.rotation.set(-.264-.791*o+h,.17*a,.053*d),r.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*a,.158*d),r.strap.rotation.set(.41+.21*o+.27*h,a*.44,.201-.29*a);for(const f of ns){const p=Kt(f),g=r[`upper${f}`],m=r[`cap${f}`],b=r[`fore${f}`],v=r[`hand${f}`],x=z(s*E),k=o*o;p<0?(Ti.set(-.057-.043*o-.115*x,.237-.041*o+.021*d+.047*x,-.289-.121*o-.042*x),Ti.x-=.061*a,As.set(-.91,-1,.13),un.set(.194-.128*o+a*.181,.948-.114*k,-.224-.439*k)):(Ti.set(.104+.237*o+.267*x,.051+.101*o+.077*a+.023*d+.189*x,.229+.207*o-.17*x),As.set(.786,-.846-.266*o,.391),un.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const w=G(c,.859*x),M=R(dt.subVectors(Ti,g.position).length(),.136,.567);dt.normalize(),As.addScaledVector(dt,-dt.dot(As)).normalize();const S=(M*M+.303**2-.266**2)/(2*M);to.copy(dt).multiplyScalar(S).addScaledVector(As,xt(G(0,.303**2-S*S))),ca.copy(dt).multiplyScalar(M).sub(to),S0.setFromUnitVectors(Qn.copy(b.position).normalize(),to.normalize()),so.setFromUnitVectors(Q0,ca.normalize().applyQuaternion(z0.copy(S0).invert()));const q=dt.copy(un).normalize().applyQuaternion(z0.copy(S0).multiply(so).invert());dn.setFromUnitVectors(Q0,q),dn.multiply(Yn.setFromAxisAngle(Q0,p<0?-.432-.41*o:.216)),g.quaternion.slerp(S0,w),b.quaternion.slerp(so,w),v.quaternion.slerp(dn,w),dt.copy(Q0).applyQuaternion(g.quaternion),dt.y-=.35,m.quaternion.identity().slerp(Yn.setFromUnitVectors(Q0,dt.normalize()),.45)}const u=n.mat.uniforms;u.uGrasp.value.set(.17+.164*o,.162+.74*c),u.uSeal.value=c,u.uSteel.value=c*.68,u.uWisps.value.set(a*.011,.001+.004*o,.004+.019*o),u.uMuscle.value.x=.29*o,u.uFocus.value.set(a*.012,-.0026-.0014*o),r.weapon.parent!==r.root&&r.root.add(r.weapon),Gu(n,c)}const L1=y(),Fi=y(),fn=y(0,1,0),V0=y(),zo=y(),pn=y(),Vu=n=>Math.hypot(n.x/143,(n.z+34)/136),C1=124;function P1(n,e,t){const s=n.support(e,t);if(!n.limit(e,t)||s<n.water(e,t)-.017||n.blocked(e,t,s+.04,.449,2.07)||qs(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=B*o/6;if(W(n.support(e+T(i)*.482,t+z(i)*.482)-s)>.226)return null}return y(e,s,t)}function Uu(n,e,t){const s=ze(e,t),o=Math.ceil(s/.182),i=e.clone();for(let a=0;a<o;a++){i.lerpVectors(e,t,(a+1)/o);const r=n.support(i.x,i.z);if(W(i.y-r)>.29||n.blocked(i.x,i.z,r+.065,.36,1.7))return!1}return!0}function R1(n,e=!1){const t=n.position,s=n.world.land,o=t.clone().addScaledVector(n.ride.velocity,e?0:.197),i=P1(s,o.x,o.z);if(i)return i;for(let a=.61;a<(e?6.11:23.87);a+=.67){const r=Math.ceil(B*a/.8);for(let c=0;c<r;c++){const l=n.camera.yaw+E*Math.ceil(c*.5)*(c%2?-2:2)/r,h=o.x+z(l)*a,d=o.z-T(l)*a,u=P1(s,h,d);if(!(!u||e&&!Uu(s,t,u))&&!n.people.all.some(({a:f})=>f.model.visible&&ze(f.pos,u)<.87))return u}}return null}function Wu(n,e,t,s,o,i=2.25){const a=Z(42,8+o*1.307);let r=qs(n,e,1.72)+i;for(let c=1.27;c<=a;c+=1.32){const l=qs(n+t*c,e+s*c,1.576+c*.044)+i,h=j(a,a*.06,c);r=G(r,P(qs(n,e,.114),l,h))}return r}class Nu{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new N1;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=fl(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,Ou(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=R1(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+ze(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=G(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=R1(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=ze(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(fn,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=Z(C1,G(o.y+12.3,qs(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=gs(s.yaw,Ve(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const a=z(E*R(i/.354));this.form=j(.037,.766,i),s.yaw=this.heading=gs(s.yaw,o.yaw,6.3,t);const r=P(this.target.y,this.high,j(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=r+1.238*z(E*R((i-.138)/.763))-.057*a,s.b.hip.position.y-=.086*a,this.pitch=re(this.pitch,.173*z(E*R(i/1.709)),7.6,t),e.input.lookY||(o.pitch=re(o.pitch,Z(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=R(this.elapsed/this.steps),i=j(0,1,o);this.shadow=G(this.shadow,qs(P(this.from.x,this.target.x,i),P(this.from.z,this.target.z,i),1.54)+2.34);for(let a=1;a<7;a++){const r=P(i,1,a/7);this.shadow=G(this.shadow,qs(P(this.from.x,this.target.x,r),P(this.from.z,this.target.z,r),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=Z(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=R(this.elapsed/this.steps);this.form=j(1.01,.637,o);const i=j(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*z(j(.48,.98,o)*E),e.camera.pitch=re(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=re(this.bank,0,5,t),this.boost=re(this.boost,0,9,t),this.pitch=re(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,a=s.pos,r=o.moveX,c=o.moveZ,l=te(r,c),h=this.age,d=(o.down("run")||o.joyRun)&&l>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=re(this.boost,d?1:0,4.8,t);const u=i.yaw;zo.set(T(u)*r+z(u)*c,0,z(u)*r-T(u)*c);const f=Vu(a);if(f>.85){pn.set(a.x/143,0,(a.z+34)/136).normalize();const Q=j(.85,1.023,f),K=G(0,pn.dot(zo));zo.addScaledVector(pn,-K*Q-.47*j(.93,1.06,f))}const p=12.7+this.boost*16.31,g=l>.022?4.23:4.83,m=this.velocity;m.x=re(m.x,p*zo.x,g,t),m.z=re(m.z,p*zo.z,g,t);let b=te(m.x,m.z);const v=j(.1,6.3,b),x=b>.37?Ve(m.x,-m.z):this.heading,k=R(Qe(x-this.heading),-.849,.849);this.bank=re(this.bank,R(2.37*k,-1,1)*v,5.75,t),this.heading=s.yaw=gs(this.heading,x,7.97,t);const w=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=R(this.high+w*t*(14.3+this.boost*9.29),-6,C1),w&&(this.high=R(this.high,a.y-7.61,a.y+12));const M=b>.627?m.x/b:0,S=b>.627?m.z/b:0,q=Wu(a.x,a.z,M,S,b,2.36),F=qs(a.x+m.x*t,a.z+m.z*t,1.531)+1.32,C=G(q,F,this.high+.131*z(h*1.724)+.051*z(h*3.133))-a.y,A=R(C*(C>0?4.17:2.01),-17,25.5);m.y=re(m.y,A,C>0?9.4:5.53,t);const D=a.y+m.y*t,H=j(-.14,1.21,D-F),V=H<1?H:1;a.x+=m.x*t*V,a.z+=m.z*t*V,a.y=D,V<1&&b>2&&(m.x*=1-t*2.536*(1-V),m.z*=1-t*2.536*(1-V)),this.pitch=re(this.pitch,.031+.3*R(m.y/20,-1,1)-.067*v+.013*z(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,a=i.cam;this.age;const r=this.form,c=this.speed,l=R((1.3-a.aspect)/.71),h=s.yaw,d=z(s.pitch),u=T(s.pitch),f=s.range+r*(1.313+c*.715+this.boost*.948)+l*.67,p=P(s.shift*(1-l*.62),.18*l,r);L1.set(T(h),0,z(h)),V0.set(-z(h)*u,-d,T(h)*u),Fi.copy(o.pos).addScaledVector(fn,P(s.lift,1.063,r)).addScaledVector(L1,p-.173*r*this.bank),this.pivot.lerp(Fi,1-Math.exp(-t*17.3)),this.pivot.y=R(this.pivot.y,Fi.y-.36,Fi.y+.36);let g=e.world.c.cameraDistance(this.pivot,V0,f),m=0;if(r>.37){const v=j(.37,.95,r);for(let x=.23;x<g+.19;x+=.227){const k=this.pivot.x+V0.x*x,w=this.pivot.z+V0.z*x,M=(qs(k,w,.293)+.55-(this.pivot.y+V0.y*x))/x;if(M>.42){g=Z(g,G(.298,x-.34));break}m=G(m,M*v)}}this.chase=Z(g,re(this.chase,g,6.29,t)),this.ramp=G(m,re(this.ramp,m,3.28,t));const b=this.chase;a.position.copy(this.pivot).addScaledVector(V0,b),a.position.y+=this.ramp*b,a.lookAt(this.pivot),a.rotateZ(-.057*this.bank*r*e.prefs.shake),a.fov=R(s.fov+l*7+r*(.72*c+this.boost*9.231),27,84),a.updateProjectionMatrix(),a.updateMatrixWorld(),o.opacity=j(.39,1.07,b),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(fn,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:j(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=re(this.speed,R(this.velocity.length()/26),9,t),Bu(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}function Qu(n,e){let t=0;for(let s=0;s<n.length;s++){const o=n[s],i="，。‘’“”、？！…".includes(o),a=o.charCodeAt(0),r=i?.24:.153+.061*(a*7%23)/23;if(e>=t+r){t+=r;continue}if(i)return 0;const c=(e-t)/r;return(.29+a%17/25)*(.14+.86*z(E*j(0,1,c)))}return 0}const U0=y(),mn=y(),D1=y(),bn=y(),gn=y();function E1(n,e){return e.copy(n.pos).addScaledVector(Yu,n.model.scale.y*(n.role==="elder"?1.614:1.641))}const Yu=y(0,1,0);function H1(n){n.mat.uniforms.uSpeak.value=0,n.tilt=0,n.look=0}class Ku{direction=y();offset=y();timer=0;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){H1(e.actor),this.partner&&H1(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:a}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(z(t.yaw),0,-T(t.yaw)),i.normalize();const r=e.r.cam.aspect,c=ze(s.pos,t.pos),l=R(c*1.063,1.33,2.487)+(o?.206:0);E1(t,U0);const h=t===e.actor?-1:1;D1.set(-i.z*h,0,i.x*h);let d=-1e5,u=o?1:this.half;const f=R(Ve(.66,c),.32,.749);for(const p of[u,-u])for(const g of[f,f+.24,f+.53,.926,1.211]){mn.copy(i).multiplyScalar(T(g)).addScaledVector(D1,p*z(g)).normalize();const m=e.world.c.cameraDistance(U0,mn,l),b=2.1*Z(1,m/l)-W(g-f)*.68-(p===u?0:.47);b<=d||(d=b,this.half=p,this.span=m,a.copy(mn))}this.height=(o?1.287:t===e.actor?.91:1.012)*G(1,Z(1.58,1.15/r)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:a}=e,r=e.talking,c=o.get(r.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=c;const[l,h]=r.lines[e.line],d=l==="林洛"?s:c,u=d===s?c:s;this.prior!==e.line&&(this.timer=0,this.prior=e.line);const f=this.timer+=t,p=Ve(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=gs(s.yaw,p,13,t),s.look=.036*z(e.time*.93);const g=Qu(h,f-.066),m=j(0,.17,f)*j(h.length*.202+.28,h.length*.202-.136,f),b=re(d.mat.uniforms.uSpeak.value,g,24,t),v=.038*z(f*6.91)*m+.061*z(E*j(0,.37,f))+.017*g,x=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=R(Ve(x,G(1,ze(s.pos,c.pos))),-.254,.267)*.86-(d===s?v:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=d===c?v:-s.tilt*.56,c.b.head.rotation.z+=.044*z(f*1.67);for(const C of[s,c]){const A=C===d,{b:D,mat:H}=C;H.uniforms.uSpeak.value=A?b:0,D.neck.rotation.x-=A?.27*v:0,D.body.rotation.x-=A?.022*m:0;const V=A?j(.13,.73,f)*j(2.61,1.19,f)*(.73+.224*z(4*f)):0;D.upperL.rotation.x+=.365*V,D.upperL.rotation.z-=.113*V,D.foreL.rotation.x+=.979*V,D.foreL.rotation.y+=.218*V,D.handL.rotation.z-=.673*V,D.handL.rotation.y-=.571*V,H.uniforms.uFocus.value.y=C===s?R(s.tilt*.018,-.007,.007):R(-s.tilt*.024,-.007,.007)}this.focus!==d&&this.select(e,d,u),E1(d,U0);const k=this.span,w=k*(1-.055*j(0,6,e.sceneTime)),M=this.height,S=a.cam,q=S.aspect,F=R((q-.55)/1.16);bn.copy(U0).addScaledVector(this.offset,w),bn.y+=R(this.tilt,-.19,.22)+.014*z(e.time*.83),gn.copy(U0).addScaledVector(this.direction,.166*F+.012),gn.y-=M*(q<1?.194:.173),S.position.copy(bn),S.fov=R(360/E*Math.atan(M/(2*k)),23,72),S.updateProjectionMatrix(),S.lookAt(gn),S.updateMatrixWorld();const L=U0.applyMatrix4(S.matrixWorldInverse);a.displayPass.uniforms.lens.value.set(-L.z-.054,.97),a.uniforms.uPlayer.value.copy(s.pos),a.uniforms.uLantern.value.copy(s.pos),a.uniforms.uLantern.value.y+=.84}}const G1=n=>(n+24)%24,Iu=(n,e)=>W(Qe(n-e));class Xu{constructor(e){this.r=e;const t=this.world=new Y2(e),s=this.actor=new ba(e,e.root,"hero","林洛"),o=this.input=new ld(e.gl.domElement),i=this.camera=new ad(e,s,t.land),a=this.events;this.ride=new Nu(e),this.people=new gd(e,t,a),this.markers=new Md(e,t),this.battle=new Cd(e,e.root,s,t.land,o,i,this.s,this.prefs,a),this.hud=new Gd(e,o,this.battle,this.prefs,a),this.fx=new au(this),this.ui=new Eu(this),this.audio=new hu(this),a.onSignal=r=>{this.fx.signal(r),this.audio.signal(r)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=r=>this.key(r),a.onDeath=()=>this.lost(),a.onBoss=()=>{this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},a.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;dialogue=new Ku;ride;world;actor;camera;input;events=new jd;people;markers;s=Vi();saved=dd();prefs=ud();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=Be.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return bh(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*kn),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutPos=y();cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,rl(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=Be[e]||Be.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;nl(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="talk"&&e!=="talk"&&this.dialogue.end(this),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.support,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+jo.length)%jo.length,s=jo[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=Vi();o.seen=Ne.map(i=>i.id),o.cleared=cr.map(i=>i.id),o.opened=_t.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=54,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):Vi();this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&this.events.tip("重返 · "+(this.zone==="under"?"地下暗河":Ho(this.position.x,this.position.z).name))}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,a=this.battle;let r=e.x,c=e.z;(!o.limit(r,c)||o.blocked(r,c,o.support(r,c)+.16,.241,1.46))&&(r=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=a.c=o,a.zone=e.zone,i.floor=o.support,i.yaw=t,i.pos.set(r,o.support(r,c),c),i.stepLift=[0,0],this.s.loc={x:r,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&ze(i.pos,this.s.pin)<3.55&&(this.s.pin=null),a.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode!=="travel"){if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(){this.sceneTime>.388&&this.transitioning&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),this.sceneTime>=1.11&&(this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=Be[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=vt(e),e.mp=Nt(e),e.doses=To(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||fe(e,t)),this.battle.energy=Ps(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=G1(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=Uo(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=vt(e),e.mp=Nt(e),this.battle.energy=Ps(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=il(t,e);if(!(e==="river"&&!fe(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=Bo(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!fe(this.s,"riverSword")||(this.s.weapon=e,this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(Je(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=St.find(i=>i.token===e.id);e.id==="valleyBox"?(Je(t.flags,"cup"),t.doses=To(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;Je(t.flags,e.id);const s=oa(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&ze(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(Je(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=Od(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=oa(s)>=3?2:1,s.target="main",s.pin=null,Je(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=Z(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!fe(s,"salve")&&s.herbs>=3?(s.herbs-=3,Je(s.flags,"salve"),s.xp+=57,s.doses=To(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(Je(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&fe(s,"answer")&&!fe(s,"letterDone")?(Je(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(Je(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(Je(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(Je(s.flags,"record"),fe(s,"riverSword")||(s.target="spring")),t==="memory"&&!fe(s,"ember")&&(Je(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(Be.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&ze(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let a,r=1/0;for(const c of _t){if(c.zone!==this.zone||!Xo(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||i&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=ze(s,c);if(l>c.range||W(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=Iu(Ve(c.x-s.x,s.z-c.z),this.camera.yaw);let d=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(d-=.84),c.kind==="forge"&&e.chapter>=4&&(d-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(d-=.73),c.kind==="ember"&&fe(e,"ember")&&(d+=1.42),d>=r)continue;let u=c.name;c.kind==="person"&&(u="交谈 · "+c.name),c.kind==="circle"&&(u=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(u="修炼 · 灵泉之眼"),c.kind==="chest"&&(u="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(u="采集 · "+c.name),c.kind==="well"&&(u="沿古井下到暗河"),c.kind==="seal"&&(u="净化 · "+c.name),c.kind==="forge"&&(u="淬炼兵器"),c.kind==="ember"&&(u="拾起旧火钳"),c.kind==="blade"&&(u="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(u="查看 · "+c.name),a={id:c.id,label:u,at:y(c.x,s.y,c.z)},r=d}return a}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=Be[e.id];if(t)switch(t.kind){case"well":this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),Je(this.s.flags,"under"),fe(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null,this.events.tip("井底回声","水流最深处，有一线若隐若现的剑光。",!0)});break;case"rope":this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}Je(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=Ho(s.x,s.z);if((o.id==="square"||o.id==="well"||ze(s,o)<o.r||o.id==="bridge"&&at(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){Je(t.seen,o.id),t.xp+=12;const a=t.seen.length===Ne.length;a&&(t.xp+=128,t.copper+=100,Je(t.flags,"atlas")),this.events.tip(a?"山川志 · 十三景齐集":"初至 · "+o.name,a?"踏遍石井村　·　修为 +140　·　铜钱 +100":"山川志 "+t.seen.length+" / 13　·　修为 +12",a),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&ze(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.cutPos.set(1.23,37.31,-104),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.setMode("intro")}endScene(){const e=this.people.get("father");e.model.visible=!1,e.pos.set(Be.father.x,12,Be.father.z),e.action("idle",0),this.camera.reset(-.66,-.09),this.land({x:1.49,z:-103.6,zone:"surface"},-2.45,!0),this.speak("ashes")}renderScene(e){const{r:t,actor:s,camera:o,sceneTime:i}=this,a=this.people.get("father"),r=this.battle.all.find(d=>d.boss).a,c=j(0,1.47,i),l=j(1.38,3.26,i),h=1.22;a.model.visible=!0,a.pos.set(P(-2.57,h,c),37.32,-104.36),a.yaw=P(E/2,.18,c),a.speed=3.42*(1-c),a.action(i>1.36?"death":"idle",l),a.pose(e),s.action(i>1.27?"break":"idle",.39*j(1.27,2.81,i)),s.pose(e),r.model.visible=i<2.39,r.pos.set(.94,37.31,-106.12),r.yaw=E,r.opacity=1-j(1.41,2.28,i),r.action("lunge",j(.5,2.31,i)),r.pose(e),i>=1.37&&i-e<1.37&&(this.events.cue("impact",y(1.25,38.42,-104.57),2.6),this.sound("clash")),t.cam.position.set(4.08+.48*l,38.69-.41*l,-102.02-.7*l),t.cam.lookAt(1.12,38.37-.49*l,-104.411),t.cam.updateMatrixWorld(),i>4.29&&(r.model.visible=!1,this.endScene())}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*z(s*.071));const i=o.pos,a=.741+.037*z(s*.12),r=-1.47*Z(1,t.cam.aspect/1.53),c=z(a),l=T(a),h=3.48+.278*z(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const u=i.x+l*r,f=i.z+c*r;d.position.set(u-c*h,i.y+1.649+.053*z(s*.31),f+l*h),d.lookAt(u+c*14,i.y+2.22,f-l*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const p of this.markers.entries)p.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:a}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),ze(s.pos,jo[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const r of["realm","arts","gear","settings"])if(t.hit(r)){this.openTab(r);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const r=aa(i);r&&!o.threatened&&(a.yaw=Ve(r.x-s.pos.x,s.pos.z-r.z),a.pitch=-.057),r||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(a.look(t),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=G1(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?Z(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=R(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,(this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const a=s.shelter,r=s.cam.position;a.begin(),a.feet(this.actor,r);for(const c of this.battle.all)c.active&&a.feet(c.a,r);if(this.zone==="surface")for(const c of this.people.all)a.feet(c.a,r);s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),a=Ri[e]||Be[e]||ia[e],r=t??(i?0:a.x),c=s??(i?Number(e.slice(4)||5.6):a.z),l=i?"under":Ri[e]?"surface":Be[e]?.zone||ia[e]?.zone||"surface",h=o??(Ri[e]?.look??0)*E/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:r,z:c,zone:l},h)}}const O1=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],$u=n=>new Promise((e,t)=>{new U1().load(Ko("media/"+n+".webp"),s=>{s.colorSpace=n.endsWith(".nor")?yn:In,s.wrapS=s.wrapT=Yo,s.anisotropy=n.includes("leaf")||n==="flower"||n==="grove"?2:4,n==="sky"&&(s.wrapT=vn),n==="canopy"&&(s.wrapS=s.wrapT=vn,s.colorSpace=yn,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+n)))});async function _u(n){const e=[...O1,...O1.map(a=>a+".nor"),"leaf","grove","flower","sky","faces","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const a=o.shift();s[a]=await $u(a),n(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const Ai=n=>{const e=new Ao(n,n,Lo);return e.format=Vl,e.compareFunction=K1,e.magFilter=e.minFilter=no,new $s(n,n,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1})},B1=n=>new la(-n,n,n,-n,.1,670),ee=n=>({value:n});class Zu{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new Y1({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const r={type:this.gl.extensions.has("EXT_color_buffer_float")?Gl:Ol,generateMipmaps:!1};this.sceneTarget=new $s(4,4,{...r,depthTexture:new Ao(4,4,Lo)}),this.waterTarget=new $s(4,4,{...r,depthTexture:new Ao(4,4,Lo)}),this.resolvePass=new qe({uniforms:{src:ee(this.sceneTarget.texture),depth:ee(this.sceneTarget.depthTexture)},vertexShader:ti,depthTest:!0,depthWrite:!0,depthFunc:Bl,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new $s(4,4,{...r,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new Ph(this.root,i,r.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,uSkyField:ee(o),uProbeStrength:ee(o?1:0),uScene:ee(this.sceneTarget.texture),uSceneDepth:ee(this.sceneTarget.depthTexture),uVP:ee(new os),uClip:ee(new Lt(this.cam.near,this.cam.far)),uScreen:ee(new Lt(1,1)),uTime:ee(0),uDay:ee(1),uRain:ee(0),uSun:ee(1),uCave:ee(0),uQuality:ee(2),uLight:ee(y(-.63,.79,.35).normalize()),uSky:ee(y(.062,.28,.66)),uHorizon:ee(y(.73,.86,1)),uLampGrid:ee(null),uEvening:ee(0),uClouds:ee(t.sky),uDirect:ee(y(1.6,1.44,1.15)),uAmbient:ee(y(.45,.49,.55)),uPlayer:ee(y()),uFlame:ee(y(12.2,13.5,-10.8)),uAura:ee(y()),uLantern:ee(y()),uFlash:ee(0),uMagic:ee(y()),uFarMap:ee(this.far.depthTexture),uCloseMap:ee(this.close.depthTexture),uFarProj:ee(new os),uCloseProj:ee(new os),uTexel:ee(new Lt),tLeaf:ee(t.leaf),tGrove:ee(t.grove),tFlower:ee(t.flower)},this.plantDepth=fh(this),this.leafDepth=new qe({uniforms:this.uniforms,vertexColors:!0,side:st,colorWrite:!1,vertexShader:gr,fragmentShader:X1+"void main(){if(readLeaf().a<.43)discard;gl_FragColor=vec4(1.);}"}),this.bloomPass=new qe({uniforms:{inputTex:ee(null),axis:ee(new Lt),threshold:ee(.8)},depthTest:!1,depthWrite:!1,vertexShader:ti,fragmentShader:Zl}),this.airPass=new qe({uniforms:{...this.uniforms,eye:ee(y()),worldRay:ee(new os),depthTex:ee(this.sceneTarget.depthTexture)},vertexShader:ti,fragmentShader:eh,depthTest:!1,depthWrite:!1}),this.displayPass=new qe({uniforms:{lens:ee(new Lt),airTex:ee(this.airTarget.texture),airCell:ee(new Lt),airEnabled:ee(1),inputTex:ee(this.sceneTarget.texture),depthTex:ee(this.sceneTarget.depthTexture),bloomTex:ee(this.bloomB.texture),pixel:ee(new Lt),clipRange:ee(new Lt(this.cam.near,this.cam.far)),sunUV:ee(y()),intensity:ee(1),bloomAmount:ee(.11),vignette:ee(1),damage:ee(0),quality:ee(2),exposure:ee(.96),cave:ee(0)},vertexShader:ti,fragmentShader:Jl,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new Nl;root=new Li;water=new Li;effects=new Li;resolvePass;waterTarget;cam=new Q1(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new qe({colorWrite:!1,side:st,vertexShader:Po,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});plantDepth;leafDepth=new qe;closeCam=B1(29);farCam=B1(224);far=Ai(4096);close=Ai(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;sceneTarget;airTarget;airPass;bloomA;bloomB;blitCamera=new la(-1,1,1,-1,0,1);quad=new Pt(new Hs(2,2),new qe);bloomPass;displayPass;stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e];if(t!==this.far.width||s!==this.close.width){this.far.dispose(),this.close.dispose(),this.far=Ai(t),this.close=Ai(s),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const o=this.gl.getRenderTarget();for(const i of[this.far,this.close])this.gl.setRenderTarget(i),this.gl.clear();this.gl.setRenderTarget(o)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),a=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(a,r,!1),this.sceneTarget.setSize(a,r),this.waterTarget.setSize(a,r),this.uniforms.uScreen.value.set(a,r);const c=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(a/c)),Math.max(1,Math.floor(r/c)));const l=this.quality>2?3:c;this.airTarget.setSize(Math.max(1,Math.ceil(a/l)),Math.max(1,Math.ceil(r/l))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/a,1/r)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:a=1,normal:r=.72,scale:c=1,gray:l=0,tri:h=0,gloss:d=.1,emission:u=0}=t,f={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7},p=new qe({name:e,vertexColors:!0,side:st,vertexShader:Po,fragmentShader:Il,uniforms:{...this.uniforms,uAge:ee(f[e]||0),uBase:ee(o?this.maps[o]:null),uDetail:ee(o?this.maps[o+".nor"]:null),uTint:ee(new Yt(i).multiplyScalar(a)),uNormalAmp:ee(r),uTiling:ee(o?c:0),uGray:ee(l),uTri:ee(h),uGloss:ee(d),uEmission:ee(u)}});return this.mats.set(e,p),p}leaves(){return new qe({name:"Canopy",vertexShader:gr,fragmentShader:_l,side:st,vertexColors:!0,uniforms:this.uniforms})}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=ee(this.maps[s]),e["n"+t]=ee(this.maps[s+".nor"])}return new qe({name:"Mountain floor",vertexShader:Xl,fragmentShader:$l,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:a,key:r,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:j(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-j(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),o.shade).multiply(a),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),o.shade).multiply(a),s.uAmbient.value.set(.401,.458,.554).multiply(a),s.uDirect.value.set(2.85,2.339,1.84).multiply(r),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,a=this.uniforms.uLight.value;e.position.copy(a).multiplyScalar(310),e.lookAt(0,0,0);const r=2*e.right/t.width,c=s.clone().applyQuaternion(e.quaternion.clone().invert());c.x=Math.round(c.x/r)*r,c.y=Math.round(c.y/r)*r,c.applyQuaternion(e.quaternion),e.position.add(c),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setRenderTarget(t),i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(2),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,a=this.uniforms;this.frame++,a.uTime.value=e,this.air.sky.visible=a.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const r=i.getWorldDirection(y());if(!a.uCave.value&&(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,a.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),a.uFarProj.value),this.farDirty=!1,this.lastLight.copy(a.uLight.value)),this.quality>0)){const g=i.position.clone().addScaledVector(r,14);this.shadows(this.closeCam,this.close,g,a.uCloseProj.value)}const c=o.info.render.calls;o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),a.uCave.value||this.air.composite(o,i,this.sceneTarget);const l=this.displayPass.uniforms,h=this.bloomPass.uniforms,d=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;d===this.waterTarget&&(o.setRenderTarget(d),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),a.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),l.inputTex.value=d.texture;const u=this.quality>0;if(l.airEnabled.value=u&&a.uSun.value>.05?1:0,l.airEnabled.value){const g=this.airPass.uniforms;g.depthTex.value=d.depthTexture,g.eye.value.copy(i.position),g.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}u&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),h.inputTex.value=d.texture,h.axis.value.set(1.55/this.bloomA.width,0),h.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),h.inputTex.value=this.bloomA.texture,h.axis.value.set(0,1.55/this.bloomB.height),h.threshold.value=0,o.render(this.quad,this.blitCamera)),l.bloomAmount.value=u?.094*this.glow:0,l.vignette.value=this.vignette,l.quality.value=this.quality,l.damage.value=s,l.exposure.value=this.atmosphere*P(1.35,.91,a.uDay.value),l.depthTex.value=d.depthTexture;const f=a.uLight.value,p=f.clone().multiplyScalar(300).add(i.position).project(i);l.sunUV.value.set(p.x*.5+.5,p.y*.5+.5,r.dot(f)),l.intensity.value=u?a.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-c,this.stat.faces=o.info.render.triangles}}async function Ju(){const n=ie("#load");let e=0,t=0,s=0,o=0;function i(){const m=e*.47+t*.28+s*.12+o*.13;ie("#percent").textContent=Math.round(m*100)+"%",ie("#progress-fill").style.transform="scaleX("+m+")"}const[a,r,c,l]=await Promise.all([_u(m=>{e=m,i()}),hh(m=>{t=m,i()}),Yl().then(m=>(s=1,i(),m)),Promise.all([ih(),Wl()]).then(([m])=>(o=1,i(),m))]),h=ie("#world"),d=new Zu(h,a,r,c,l),u=new Xu(d);let f=performance.now(),p=f;const g=m=>{const b=u.prefs.fps;if(b&&m+.66<p){requestAnimationFrame(g);return}p=b?Math.max(m-1e3/b*.85,p)+1e3/b:m;const v=Math.max(1e-4,(m-f)/1e3);f=m,u.frame(v),requestAnimationFrame(g)};h.addEventListener("webglcontextlost",m=>{m.preventDefault(),u.mode==="play"&&u.pause(),n.hidden=!1,n.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),u.frame(.001),n.hidden=!0,requestAnimationFrame(g)}Ju().catch(n=>{const e=ie("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',ie("p",e).textContent="请使用支持 WebGL 2 的现代浏览器。"+String(n.message),console.error(n)});
