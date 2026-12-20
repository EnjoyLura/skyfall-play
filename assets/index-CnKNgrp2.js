import{m as H,c as C,f as ye,V as x,n as ke,s as j,r as ae,a as ft,b as z,d as T,T as G,P as E,e as P,h as J,g as _,i as Gs,j as Qe,k as O,l as xa,o as Ze,p as ph,q as Oe,t as mo,u as he,v as Is,w as Me}from"./anatomy-nJwGDEmo.js";import{O as Va,W as go,a as K0,R as ci,U as Y0,b as Xs,c as Ht,d as Sr,e as Sc,L as g0,C as Kn,S as Te,P as eo,I as li,f as _s,g as Ha,M as Ut,B as ws,V as _e,h as Jt,Q as Je,G as Os,E as I0,F as bo,T as Mc,i as Mr,N as Yn,j as hi,k as Ts,l as ct,m as rs,n as Ko,o as Ls,D as Ba,p as uh,q as jc,r as fh,s as Zs,t as qc,u as Ir,v as jr,w as mh,x as gh,y as bh,z as vh,A as yh,H as xh,J as wh,K as kh,X as zh,Y as Sh,Z as Xr,_ as Mh,$ as jh,a0 as qh,a1 as qr,a2 as Th,a3 as Fh,a4 as aa,a5 as Tc,a6 as Fc,a7 as Ah,a8 as Lh,a9 as Ch,aa as Ph}from"./engine-IsZ4NU-Q.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const Xa=globalThis.SKYFALL;function di(n){const e=Xa?.files?.[n];return e||"./"+n+(Xa?"?v="+Xa.revision:"")}let In;function Rh(n){if(n.length!==704**2)throw Error("山林轮廓数据不完整");In=n}async function Dh(){const n=await fetch(di("objects/canopy.bin"));if(!n.ok)throw Error("山林轮廓加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip"));Rh(new Uint16Array(await new Response(e).arrayBuffer()))}function Us(n,e,t=1.7){if(!In)return-24;const s=C(ye((n+176-t)*2),0,703),o=C(ye((n+176+t)*2),0,703),i=C(ye((e+208-t)*2),0,703),a=C(ye((e+208+t)*2),0,703);let r=0;for(let l=i;l<=a;l++)for(let c=s;c<=o;c++)r=H(r,In[c+l*704]);return r*.1-24}const Ac=`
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
`,Tr=`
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
`,a0=20;class Eh{camera=new Va(-48,48,48,-48,.1,400.1);origin=x();target=new go(1536,1536,{format:ci,depthTexture:new K0(1536,1536,Y0)});track=0;prints=Array.from({length:a0},()=>new Xs);marks=Array.from({length:a0},()=>new Ht(-1e5,0));heels=Array.from({length:16},()=>x());toes=Array.from({length:16},()=>x());soles=0;uniforms={uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{t.layers.isEnabled(1)&&t.layers.enable(4)})}begin(){this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%a0}clear(){for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:a}=e.cam.position,r=this.origin;let l=0;const c=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((p,u)=>{c-p.x<17&&(l=u+1)}),this.uniforms.uMarks.value=l,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||r.z&&Math.abs(i-r.x)<22&&Math.abs(a-r.y)<22)return;const h=[1024,1536,2048,2048][C(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,r.set(Math.round(i/16)*16,Math.round(a/16)*16,1/96);const d=this.camera;d.position.set(r.x,320,r.y),d.lookAt(r.x,0,r.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const Vh=`
uniform vec4 uSteps[${a0}];
uniform vec2 uHeel[${a0}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${a0};i++){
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
`,$r=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],yi=240,_r=$r[0].layers+$r[1].layers;async function Hh(){const n=await fetch(di("objects/skylight.bin"));if(!n.ok)throw Error("天光数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==yi*yi*_r*4)throw Error("天光数据不完整");const s=new Sr(t,yi,yi,_r);return s.name="石井村 · 天空遮蔽",s.format=Sc,s.magFilter=s.minFilter=g0,s.wrapS=s.wrapT=s.wrapR=Kn,s.generateMipmaps=!1,s.needsUpdate=!0,s}const Bh=`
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
`,vt=`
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
`,to=Bh+Tr+Vh+`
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
`,X0=`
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
`,Gh=vt+to+`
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
`,Oh=`
attribute vec4 mask;
varying vec4 vWeights;
`+X0.replace("vUv=uv;","vUv=uv; vWeights=mask;"),Uh=vt+to+`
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
`,Zr=`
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
`,Lc=`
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
`,Wh=vt+to+Lc+`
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
`,xi=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Nh=`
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
`,Qh=`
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
`,Kh=`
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
`,Yh=vt+`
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
`,Ih=vt+Ac+`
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
`;function Xh(n,e,t){const s={value:518},o=new Te({name:"松岭 · 远林",vertexShader:Yh,fragmentShader:Ih,uniforms:{...n.uniforms,reach:s,uAtlas:{value:n.maps.canopy},skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight}}),i=new eo,a=ae(82457),r=102.4,l=4/7.5,c=[];for(let d=0;d<12;d++)for(let p=0;p<12;p++){const u=(p-5.5)*r,f=(d-5.5)*r;if(Math.max(Math.abs(u),Math.abs(f))<107||Math.hypot(u,f)>695)continue;const b=[],g=[];let m=360,v=-20;for(let y=0;y<2800;y++){const S=p*192+3+Math.floor(a()*186),M=d*192+3+Math.floor(a()*186),q=(S-1152)*l,F=(M-1152)*l;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const L=S+M*2304,A=t[L]/7.5;if(A>151||A<4)continue;const R=(t[L-2]-t[L+2])/16,V=(t[L-4608]-t[L+4608])/16,D=Math.sqrt(R*R+V*V);if(D>1.94)continue;const U=ft(.046*q,.041*F),Q=ft(.015*q,.013*F),K=C(.79+Q*.46+.72*U)*j(1.9,.53,D)*j(149,97,A);if(a()>K)continue;const I=.52*ke(q*.023,F*.037)+.35*a()+.006*A,B=I>.64?1:I>.25?3:I<-.28&&A<60?2:I<.01?4:0,W=(B===1?7.6:B===3?6.6:B===2?4.5:6.1)*(.57+.22*U+.69*a())*j(1.92,.12,D)+1.51,X=C(.31+.28*a()+.31*Q+.23*ke(q*.16,F*.13));b.push(q,A-.35-.59*D,F-32,W),g.push(a(),C(.71+.38*R+.12*V,.5,1),3*B+Math.floor(a()*3),X),m=Math.min(m,A),v=Math.max(v,A+W)}if(!g.length)continue;const w=new li;for(const y of["position","uv"])w.setAttribute(y,i.getAttribute(y));w.setIndex(i.index),w.setAttribute("root",new _s(new Float32Array(b),4)),w.setAttribute("variant",new _s(new Float32Array(g),4)),w.instanceCount=b.length/4,w.boundingSphere=new Ha(x(u,(v+m)*.5,f-32),Math.hypot(r*.73+9,(v-m)*.5+3));const k=new Ut(w,o);k.name="石井村 · 远林",k.renderOrder=9,e.add(k),c.push(w)}let h=-1;return()=>{if(h!==n.quality){h=n.quality,s.value=h===0?343:h===1?441:572;for(const d of c)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function $h(){const n=await fetch(di("objects/highlands.bin"));if(!n.ok)throw Error("群山数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer()),s=2304,o=s*s;if(t.length!==o*2)throw Error("群山数据不完整");const i=new Float32Array(o);for(let a=0;a<o;){let r=0;for(let l=0;l<s;l++,a++){const c=t[a]+(t[a+o]<<8);r=r+(c>>1^-(c&1))&65535,i[a]=r*.05}}return i}const _h=`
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
`,Zh=vt+Ac+`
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
`;function Jh(n,e){const t=new Te({name:"雪岭 · 远山",vertexShader:_h,fragmentShader:Zh,uniforms:{...n.uniforms,skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight,schist:{value:n.maps.schist},schistN:{value:n.maps["schist.nor"]},scree:{value:n.maps.feldspar},screeN:{value:n.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(d=>{const p=new eo(o,o,d,d);return p.rotateX(-Math.PI/2),p}),a=[],r=n.air.source.image.data,l=2304/s;for(let d=0;d<s;d++)for(let p=0;p<s;p++){const u=(p+.5-s*.5)*o,f=(d+.5-s*.5)*o;if(Math.max(Math.abs(u),Math.abs(f))+o*.5<168)continue;let b=360,g=-2;for(let w=0;w<l;w+=2)for(let k=0;k<l;k+=2){const y=r[(d*l+w)*2304+p*l+k]/7.5;b=Math.min(b,y),g=Math.max(g,y)}const m=i.map(w=>{const k=new ws;return k.setAttribute("position",w.getAttribute("position")),k.setIndex(w.index),k.boundingSphere=new Ha(new _e(0,(g+b)*.5,0),Math.hypot(o*.71,12+(g-b)*.5)),k}),v=new Ut(m[3],t);v.position.set(u,0,f-32),v.renderOrder=8,v.name="石井村 · 雪岭",v.userData.charts=m,e.add(v),a.push(v)}const c=Xh(n,e,r);let h=-1;return()=>{c();const d=n.quality;if(d!==h){h=d;for(const p of a)p.geometry=p.userData.charts[h]}}}var $a=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?r(e):r(n),i,a=WebAssembly.instantiate(o,{}).then(function(m){i=m.instance,i.exports.__wasm_call_ctors()});function r(m){for(var v=new Uint8Array(m.length),w=0;w<m.length;++w){var k=m.charCodeAt(w);v[w]=k>96?k-97:k>64?k-39:k+4}for(var y=0,w=0;w<m.length;++w)v[y++]=v[w]<60?s[v[w]]:(v[w]-60)*64+v[++w];return v.buffer.slice(0,y)}function l(m,v,w,k,y,S,M){var q=m.exports.sbrk,F=k+3&-4,L=q(F*y),A=q(S.length),R=new Uint8Array(m.exports.memory.buffer);R.set(S,A);var V=v(L,k,y,A,S.length);if(V==0&&M&&M(L,F,y),w.set(R.subarray(L,L+k*y)),q(L-q(0)),V!=0)throw new Error("Malformed buffer data: "+V)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],p=0;function u(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(w){var k=w.data;v.pending-=k.count,v.requests[k.id][k.action](k.value),delete v.requests[k.id]},v}function f(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),w=new Blob([v],{type:"text/javascript"}),k=URL.createObjectURL(w),y=d.length;y<m;++y)d[y]=u(k);for(var y=m;y<d.length;++y)d[y].object.postMessage({});d.length=m,URL.revokeObjectURL(k)}function b(m,v,w,k,y){for(var S=d[0],M=1;M<d.length;++M)d[M].pending<S.pending&&(S=d[M]);return new Promise(function(q,F){var L=new Uint8Array(w),A=++p;S.pending+=m,S.requests[A]={resolve:q,reject:F},S.object.postMessage({id:A,count:m,size:v,source:L,mode:k,filter:y},[L.buffer])})}function g(m){var v=m.data;if(!v.id)return self.close();self.ready.then(function(w){try{var k=new Uint8Array(v.count*v.size);l(w,w.exports[v.mode],k,v.count,v.size,v.source,w.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:k},[k.buffer])}catch(y){self.postMessage({id:v.id,count:v.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(m){f(m)},decodeVertexBuffer:function(m,v,w,k,y){l(i,i.exports.meshopt_decodeVertexBuffer,m,v,w,k,i.exports[c[y]])},decodeIndexBuffer:function(m,v,w,k){l(i,i.exports.meshopt_decodeIndexBuffer,m,v,w,k)},decodeIndexSequence:function(m,v,w,k){l(i,i.exports.meshopt_decodeIndexSequence,m,v,w,k)},decodeGltfBuffer:function(m,v,w,k,y,S){l(i,i.exports[h[y]],m,v,w,k,i.exports[c[S]])},decodeGltfBufferAsync:function(m,v,w,k,y){return d.length>0?b(m,v,w,h[k],c[y]):a.then(function(){var S=new Uint8Array(m*v);return l(i,i.exports[h[k]],S,m,v,w,i.exports[c[y]]),S})}}})();const Xn={plain:{gloss:.038},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{emission:.339},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function Cc(n,e){if(!Xn[e])throw new Error("Unknown material "+e);return n.material(e,Xn[e])}const Z=(n=0,e=0,t=0)=>new Je().setFromEuler(new I0(n,e,t,"YXZ")),u0=(n=0)=>typeof n=="number"?new Je().setFromAxisAngle(x(0,1,0),n):n instanceof I0?new Je().setFromEuler(n):n,e2=new Jt;function $(n=16777215,e=1){return new Jt(n).multiplyScalar(e)}function it(n,e){return new bo(n,e)}class Cs{p=[];c=[];uv=[];idx=[];vertex(e,t,s,o,i,a=16777215,r=1){const l=e2.set(a);return this.c.push(l.r*r,l.g*r,l.b*r),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new ws;return e.setAttribute("position",it(this.p,3)),e.setAttribute("uv",it(this.uv,2)),e.setAttribute("color",it(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function Pc(n,e=1){return e&&n.layers.enable(e),n}function so(n,e,t,s=1){const o=new Ut(n,e);return Pc(o,s),t.add(o),o}const Jr=x(1,0,0),t2=x(0,1,0),e1=x(0,0,1),wi=x(),ki=x();class lt{constructor(e=1){this.shadow=e}shadow;at=x();q=Z();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const a=new lt(i);return a.at=this.point(e,t,s),a.q=this.q.clone().multiply(u0(o)),a.buckets=this.buckets,a}point(e,t,s){return x(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return x(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new Cs,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,a,r,l=1){return wi.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(wi.x,wi.y,wi.z,i,a,r,l)}patch(e,t,s,o,i,a=1,r=1,l,c=!1){const h=this.shape(e),d=h.start;for(let p=0;p<=o;p++)for(let u=0;u<=s;u++){const f=u/s,b=p/o;if(i(f,b,ki),this.push(h,ki.x,ki.y,ki.z,f*a,b*r,t,l?l(f,b):1),u&&p){const g=d+p*(s+1)+u,m=g-s-2;c?h.quad(m,g-1,g,m+1):h.quad(m,m+1,g,g-1)}}}panel(e,t,s,o,i,a=16777215,r=e.distanceTo(t),l=e.distanceTo(o),c=1){const h=this.shape(i),d=h.start;this.push(h,e.x,e.y,e.z,0,0,a,c),this.push(h,t.x,t.y,t.z,r,0,a,c),this.push(h,s.x,s.y,s.z,r,l,a,c),this.push(h,o.x,o.y,o.z,0,l,a,c),h.quad(d,d+1,d+2,d+3)}box(e,t,s,o,i,a,r,l=16777215,c){const h=c===void 0?this:this.frame(e,t,s,c);h!==this&&(e=0,t=0,s=0);const d=this.shape(r),p=e-o/2,u=e+o/2,f=t-i/2,b=t+i/2,g=s-a/2,m=s+a/2;let v=d.start;const w=(k,y,S,M,q,F=1)=>h.push(d,k,y,S,M,q,l,F);w(p,f,m,0,0,.9),w(u,f,m,o,0,.9),w(u,b,m,o,i),w(p,b,m,0,i),w(u,f,g,0,0,.9),w(p,f,g,o,0,.9),w(p,b,g,o,i),w(u,b,g,0,i),w(u,f,m,0,0,.9),w(u,f,g,a,0,.9),w(u,b,g,a,i),w(u,b,m,0,i),w(p,f,g,0,0,.9),w(p,f,m,a,0,.9),w(p,b,m,a,i),w(p,b,g,0,i),w(p,b,m,0,0),w(u,b,m,o,0),w(u,b,g,o,a),w(p,b,g,0,a),w(p,f,g,0,0,.63),w(u,f,g,o,0,.63),w(u,f,m,o,a,.63),w(p,f,m,0,a,.63);for(let k=0;k<6;k++,v+=4)d.quad(v,v+1,v+2,v+3);return this}beam(e,t,s,o,i,a=16777215){const r=e.clone().lerp(t,.5),l=t.clone().sub(e),c=new Je().setFromUnitVectors(t2,l.clone().normalize());this.box(r.x,r.y,r.z,s,l.length(),o,i,a,c)}rod(e,t,s,o,i,a=16777215,r=9,l=!0){const c=this.shape(i),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const p=h.clone().cross(Math.abs(h.z)>.92?Jr:e1).normalize(),u=h.clone().cross(p),f=c.start;for(let b=0;b<=r;b++){const g=b/r*G,m=T(g),v=z(g),w=p.x*m+u.x*v,k=p.y*m+u.y*v,y=p.z*m+u.z*v;if(this.push(c,e.x+w*s,e.y+k*s,e.z+y*s,g*s,0,a,.88),this.push(c,t.x+w*o,t.y+k*o,t.z+y*o,g*s,d,a),b){const S=f+b*2;c.quad(S-2,S,S+1,S-1)}}if(l)for(let b=0;b<2;b++){const g=b?t:e,m=b?o:s;if(m<=0)continue;const v=c.start;for(let w=0;w<r;w++){const k=w/r*G,y=T(k)*m,S=z(k)*m;this.push(c,g.x+p.x*y+u.x*S,g.y+p.y*y+u.y*S,g.z+p.z*y+u.z*S,y,S,a),w>1&&(b?c.idx.push(v,v+w-1,v+w):c.idx.push(v,v+w,v+w-1))}}}cyl(e,t,s,o,i,a,r=16777215,l=12,c=o,h=!0){this.rod(x(e,t-i/2,s),x(e,t+i/2,s),o,c,a,r,l,h)}ball(e,t,s,o,i,a,r,l=16777215,c=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(r,l,c,Math.max(4,Math.round(c*.63)),(p,u,f)=>{const b=(p-.5)*G,g=(u-.5)*E;f.set(e+o*z(b)*T(g),t+i*z(g),s+a*T(b)*T(g))},G*o,E*i,(p,u)=>.7+.3*u)}loft(e,t,s=16777215,o=20,i,a=[-E,E]){const r=this.shape(t),l=r.start,c=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[p,u,f=u,b=0,g=0]=e[d];d&&(h+=Math.hypot(p-e[d-1][0],u-e[d-1][1]));for(let m=0;m<=o;m++){const v=P(a[0],a[1],m/o),w=x(b+u*z(v),p,g+f*T(v)),k=i?.(w,v,d);if(this.push(r,w.x,w.y,w.z,v*c,h,s,k===void 0?1:k),d&&m){const y=l+d*(o+1)+m,S=y-o-2;r.quad(S,S+1,y,y-1)}}}}ring(e,t,s,o,i,a,r,l=16777215,c=24,h=6){this.patch(r,l,c,h,(d,p,u)=>{const f=G*d,b=p*G;u.set(e+z(f)*(o+T(b)*a),t+z(b)*a,s+T(f)*(i+T(b)*a))},o*G,G*a)}tube(e,t,s,o=16777215,i=6){const a=this.shape(s),r=a.start,l=x();let c=x(),h=x(),d=0;for(let p=0;p<e.length;p++){const u=e[p],f=e[Math.min(e.length-1,p+1)].clone().sub(e[Math.max(0,p-1)]).normalize();p?d+=u.distanceTo(e[p-1]):c.copy(f).cross(Math.abs(f.z)>.95?Jr:e1).normalize(),h.crossVectors(f,c).normalize(),c.crossVectors(h,f).normalize();const b=typeof t=="number"?t:t[p];for(let g=0;g<=i;g++){const m=g/i*G;if(l.copy(u).addScaledVector(c,T(m)*b).addScaledVector(h,z(m)*b),this.push(a,l.x,l.y,l.z,m*b,d,o),p&&g){const v=r+p*(i+1)+g,w=v-i-2;a.quad(w,w+1,v,v-1)}}}}finish(e,t,s=""){const o=new Os;o.name=s;for(const{s:i,key:a,shadow:r}of this.buckets.values()){if(i.idx.length===0)continue;const l=so(i.geometry(),Cc(e,a),o,r);l.name=s+" · "+a,l.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Rc{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new lt,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const t1=async(n,e)=>{const t=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{const s=await new Mc().loadAsync(t);return s.flipY=!1,s.colorSpace=e?Mr:Yn,s.anisotropy=e?4:2,s.wrapS=s.wrapT=hi,s}finally{URL.revokeObjectURL(t)}};async function s2(n){const e=await fetch(di("objects/valley.bin"));if(!e.ok)throw Error("山石与器物资源未能载入");const t=await e.arrayBuffer(),s=new DataView(t);if(s.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const o=s.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,o))),a=([p,u])=>new Uint8Array(t,8+o+p,u),r=[];let l=0;const c=Promise.all(i.materials.map(async({d:p,n:u,mask:f},b)=>{const[g,m]=await Promise.all([t1(a(p),!0),t1(a(u),!1)]);r[b]={d:g,n:m,mask:f},n(.1+.88*++l/i.materials.length)}));await $a.ready;const h=({v:p,i:u,nv:f,ni:b},g,m)=>{const v=new Uint8Array(f*16),w=new Uint16Array(b);$a.decodeVertexBuffer(v,f,16,a(p)),$a.decodeIndexBuffer(new Uint8Array(w.buffer),b,2,a(u));const k=new DataView(v.buffer),y=new Float32Array(f*3),S=new Float32Array(f*3),M=new Float32Array(f*2),q=new Float32Array(f*2);for(let L=0;L<f;L++){const A=L*16;for(let R=0;R<3;R++)y[L*3+R]=(k.getUint16(A+R*2,!0)/65535-(R===1?0:.5))*g[R],S[L*3+R]=k.getInt8(A+10+R)/127;q[2*L]=k.getUint16(A+2,!0)/65535,q[2*L+1]=m,M[L*2]=k.getInt16(A+6,!0)/8192,M[L*2+1]=k.getInt16(A+8,!0)/8192}const F=new ws;return F.setAttribute("position",new Ts(y,3)),F.setAttribute("normal",new Ts(S,3)),F.setAttribute("uv",new Ts(M,2)),F.setAttribute("age",new Ts(q,2)),F.setIndex(new Ts(w,1)),F.computeBoundingSphere(),F},d={};await c;for(const[p,u]of Object.entries(i.models))d[p]=u.map(({dims:f,parts:b})=>({dims:x(...f),parts:b.map(({material:g,lods:m})=>({material:r[g],lods:m.map(v=>h(v,f,p==="fern"?1:p==="flower"?2:r[g].mask?3:0))}))}));return n(1),d}const Dc=`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+X0.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    w.xz+=.021*breeze*age.x*age.x;
  }
  vPos=w.xyz;`),o2=vt+to+`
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
`;function i2(n,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new Te({name:e,side:ct,vertexShader:Dc,fragmentShader:o2,uniforms:{...n.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:n.maps.rock},tRockN:{value:n.maps["rock.nor"]},tMoss:{value:n.maps.moss},uFamily:{value:s}}})}function a2(n){const e=t=>n.scans[t][0].parts[0].material.d;return new Te({name:"Cutout depth",side:ct,colorWrite:!1,vertexShader:Dc,uniforms:{uTime:n.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class n2{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;last=x(1e4);direction=x();lastQ=-1;look=x();add(e,t,s=0,o=1,i=new Jt(1,1,1),a=0,r=!1){const l=this.r.scans[e],c=l[a%l.length];let h=this.groups.get(c);h||(h={key:e,model:c,slots:[],views:[[],[]]},this.groups.set(c,h));const d=typeof o=="number"?c.dims.clone().multiplyScalar(o):x(...o),p=d.clone().divide(c.dims),u=u0(s),f=x(0,d.y*.5,0).applyQuaternion(u),b=r?t.clone().sub(f):t.clone(),g=b.clone().add(f),m=.5*d.length(),v=["bank","moss","granite","gneiss","ledge","strata"].includes(e),w=["flower","fern"].includes(e),k=e==="splinter",y=w?6+_(2,m)*10:v?6+_(30,m*5.8):k?6:12+m*4,S=w?14+_(2,m)*19:v?_(370,26+m*21):k?13:30+m*18,M=new rs().compose(b,u,p);if(v&&d.y>.67)for(const q of c.parts)this.sight?.add(q.lods[q.lods.length-1],M);h.slots.push({m:M,t:i,r:m,x:g.x,y:g.y,z:g.z,near:y,far:S})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const a=i2(this.r,e,i.material);i.lods.forEach((r,l)=>{const c=new Ko(r,a,s.length);c.name=e+(l?" · far":" · near"),c.instanceMatrix.setUsage(Ls),c.setColorAt(0,new Jt),c.instanceColor.setUsage(Ls),c.frustumCulled=!1,c.layers.enable(i.material.mask?3:1),this.parent.add(c),o[l].push(c)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],a=T(.31+Math.atan(Math.tan(e.fov*E/360)*J(1,e.aspect)/e.zoom));for(const{slots:r,views:l}of this.groups.values()){const c=[0,0];for(const h of r){const d=h.x-s.x,p=h.y-s.y,u=h.z-s.z,f=d*d+p*p+u*u,b=h.far*(h.r>6?1:i)+h.r;if(f>b*b||f>625&&d*o.x+p*o.y+u*o.z<Math.sqrt(f)*a-h.r*1.41-16)continue;const g=h.near*i+h.r,m=f<g*g?0:1,v=c[m]++;for(const w of l[m])w.setMatrixAt(v,h.m),w.setColorAt(v,h.t)}for(let h=0;h<2;h++)for(const d of l[h])d.visible=!!(d.count=c[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const Do=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),zi=5.6,r2=["clear","cloud","rain","snow","auto"];function c2(n,e){const t=r2.indexOf(n);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const l2=n=>n*n*n*(10+n*(6*n-15)),_a=(n,e,t,s)=>Math.abs(n-e)<1e-4?e:n+(e-n)*-Math.expm1(-s/t);function s1(){const n=new Float64Array(Do.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:n,restore:r,choose:l,advance:c};function a(h){return Number.isInteger(h)&&h>=0&&h<Do.length}function r(h=0){e.length=0,s=i.time=o=0,t=i.index=a(h)?h:0,i.progress=1,n.fill(0),n[t]=1,c(0,0),i.frost=i.snow,o=i.wet=i.rain}function l(h=(i.index+1)%Do.length){if(!a(h)||h===i.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:i.index,to:h,start:s}),i.index=h,i.progress=e.length?(s-e.at(-1).start)/zi:1,!0}function c(h,d,p=!0){if(p?i.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=zi-1e-9;)t=e.shift().to;n.fill(0),n[t]=1;for(const g of e){const m=l2((s-g.start)/zi);n[g.from]-=m,n[g.to]+=m}i.progress=e.length?(s-e.at(-1).start)/zi:1}const u=1-j(1320,1720,d);i.cover=n[1]*Do[1].cover+n[2]+n[3]*Do[3].cover,i.shade=i.cover*(1-j(1330,1940,d));const f=j(.12,.96,n[2]),b=j(.09,.95,n[3]);if(i.rain=u*f,i.snow=(1-j(1500,1810,d))*b,h>0){i.frost=_a(i.frost,b,b>i.frost?2.45:2.57-1.7*f,h);const g=.46*Math.max(0,i.frost-b);i.wet=_a(i.wet,Math.max(g,f),f>i.wet?.76:2.08,h),o=_a(o,f,f>o?.93:10.5-9.1*b,h)}i.bow=j(.12,.81,o)*(1-j(.12,.73,i.cover))*(1-j(576,1220,d)),i.wind=(.32*n[1]+f+.47*b)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return r(),i}const Ec=14+10/60,o1=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[Ec,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],Fr=n=>(n%24+24)%24;function Si(n){const e=Math.round(Fr(n)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const z0=n=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(Fr(n+1)/2)]+"时";function Vc(n,e=new _e){const t=(Fr(n)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function h2(){const n=new _e,e=new _e,t=new _e,s=new _e,o=new _e,i=new _e,a=new Xs,r=new Xs,l=new Xs,c=new _e,h=Object.fromEntries(Object.entries({sunward:n,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:l,meridian:c,weatherFront:r,weatherSurface:a}).map(([b,g])=>[b,{value:g}])),d=new _e,p=new _e;let u=NaN;function f(b,g){const m=g?.cover||0,v=g?.shade||0,w=g?.rain||0,k=g?.snow||0;if(a.set(g?.wet||0,g?.frost||0,g?.wind||0,g?.time||0),b===u&&m===r.x&&v===r.y&&w===r.z&&k===r.w)return;r.set(m,v,w,k),u=b,Vc(b,n);const y=n.y;e.copy(n).negate();const S=1-j(-.129,-.053,y),M=S*Math.PI,q=n.x,F=n.z,L=Math.cos(M),A=Math.sin(M);t.set(L*q-A*F,0,A*q+L*F),t.y=Math.sqrt(y*y+.0159),t.normalize();const R=j(-.23,.346,y),V=j(.021,.457,y),D=j(-.267,-.012,y)*(1-j(.001,.39,y)),U=1-j(-.31,-.054,y);l.set(y,R,D,U);const Q=b*Math.PI/12;c.set(Math.sin(Q),Math.cos(Q),j(-.044,.003,y));const K=j(-.54,.54,-n.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),j(-.043,.177,y)).lerp(p.set(1,1,1),V),s.addScaledVector(d.set(.159,.043,-.037),D*K),s.multiplyScalar(j(-.109,.097,y)*(.91+.09*V)),s.addScaledVector(d.set(.095,.186,.341),U),s.multiplyScalar(.062+.938*Math.abs(2*S-1)),o.set(.095,.158,.282).lerp(d.set(.415,.41,.527),j(-.255,-.045,y)),o.lerp(p.set(.863,.744,.736),j(-.091,.13,y)).lerp(d.set(1,1,1),V),o.addScaledVector(d.set(.058,.033,-.023),D*K),o.addScaledVector(d.set(-.036,.032,.079),D*(1-K)),v&&(s.multiplyScalar((1-.93*v)*(1-.46*w)),o.multiply(d.set(1-.175*v-.135*w,1-.105*v-.09*w,1-.044*v-.046*w)),o.addScaledVector(p.set(.105,.133,.161),k*R)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return f(Ec),{uniforms:h,update:f,sunward:n,moonward:e,direct:t,key:s,fill:o,climate:l,weatherFront:r,weatherSurface:a,get hour(){return u}}}const d2=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,p2=`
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
`,u2=`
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
`,na=6.35,n0=22,Za=.052,Mi=()=>({p:new _e,t:0,power:0,vapor:0});function S0(n,e,t,s,o){return n.p.copy(e),n.t=t,n.power=s,n.vapor=o,n}function f2(){const n=Array.from({length:Math.ceil(na/Za)+3},Mi),e=Mi(),t=Mi(),s=Mi(),o=new _e,i=new _e,a=Array.from({length:n0*4},()=>new Xs),r=new _e,l=new _e,c=Array.from({length:n0*2},()=>new _e),h={vortexTail:{value:c},vortexData:{value:a},vortexTotal:{value:0},vortexMin:{value:r},vortexMax:{value:l}};let d=0,p=0,u=0;const f=M=>n[(d+M)%n.length],b=(M,q,F,L)=>{d=(d+n.length-1)%n.length,p=Math.min(p+1,n.length),S0(f(0),M,q,F,L)},g=M=>M<0?t:M===0?e:f(M-1);function m(M,q,F){if(Math.max(M.power,q.power)<.007||F-q.t>na+.23)return;const L=h.vortexTotal.value*4;o.subVectors(q.p,M.p);const A=o.lengthSq();A<5e-4||(a[L].set(M.p.x,M.p.y,M.p.z,F-M.t),a[L+1].set(o.x,o.y,o.z,M.t-q.t),a[L+2].set(1/A,M.power,q.power,Math.sqrt(A)),a[L+3].set(M.vapor,q.vapor,0,0),r.min(M.p).min(q.p),l.max(M.p).max(q.p),h.vortexTotal.value++)}const v=new Uint16Array(n.length+1),w=new Uint16Array(v.length),k=new Float64Array(v.length);function y(M,q,F){if(v[M]=q,k[M]=0,q<=M+1)return;const L=g(M),A=g(q);o.subVectors(A.p,L.p);const R=Math.max(1e-5,L.t-A.t);let V=R/1.9,D=M+q>>1;for(let U=M+1;U<q;U++){const Q=g(U),K=(L.t-Q.t)/R;i.subVectors(Q.p,L.p).addScaledVector(o,-K);const I=.27+(F-Q.t)*.53,B=Q.power-L.power-(A.power-L.power)*K,W=Q.vapor-L.vapor-(A.vapor-L.vapor)*K,X=Math.max(Q.power,L.power,A.power),N=Math.max(i.lengthSq()*Math.min(1,X*10)/(I*I),B*B*219,W*W*43*X);N>V&&(V=N,D=U)}w[M]=D,k[M]=V}function S(M,q,F,L,A,R,V=1){const D=M-s.t,U=F.length(),K=j(445,600,q.y)*(1-j(2970,3120,q.y))*j(13,81,U)*(.62+.38*L)*(A?1.093:1)*j(0,.16,V);if((R||D<0||D>.2)&&(p=0,d=0,u=M,S0(s,q,M,K,V),b(q,M,K,V)),D>0&&!R)for(;u+Za<=M;){u+=Za;const B=C((u-s.t)/D);i.lerpVectors(s.p,q,B),b(i,u,s.power+(K-s.power)*B,s.vapor+(V-s.vapor)*B)}for(S0(e,q,M,K,V),S0(s,q,M,K,V);p>0&&M-f(p-1).t>na+.17;)p--;if(h.vortexTotal.value=0,r.setScalar(1e8),l.setScalar(-1e8),!K&&!f(0).power){let B=!1;for(let W=1;W<p;W++)if(f(W).power>.007){B=!0;break}if(!B)return}if(K>.01){const B=19+K*(57+U*.202);S0(t,q,M+B/Math.max(52,U),.001,V),t.p.addScaledVector(F,B/U),m(t,e,M)}if(p){y(0,p,M);for(let B=1+h.vortexTotal.value;B<n0;B++){let W=1,X=-1;for(let ie=0;ie<p;ie=v[ie])k[ie]>W&&(W=k[ie],X=ie);if(X<0)break;const N=w[X],re=v[X];y(X,N,M),y(N,re,M)}for(let B=0;B<p;B=v[B])m(g(B),g(v[B]),M)}const I=.25+Math.max(r.length(),l.length())*2e-6;for(let B=h.vortexTotal.value-1;B>=0;B--){const W=a[B*4],X=a[B*4+1],N=c[2*B],re=c[2*B+1];N.set(W.x+X.x,W.y+X.y,W.z+X.z),re.copy(N),N.min(W).addScalar(-I),re.max(W).addScalar(I),B+1<h.vortexTotal.value&&(N.min(c[2*B+2]),re.max(c[2*B+3]))}r.addScalar(-92),l.addScalar(92)}return{advance:S,uniforms:h}}function m2(n){const e=f2(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new _e,o=new _e;let i=-1,a=-1,r=0,l=!1,c=0,h=0,d=0;function p(u){const{p:f,v:b,clock:g}=u,m=g-i,v=u.transit!==a||m<0||m>.218||o.distanceToSquared(f)>(4+m*383)**2;if(!v&&m<=0)return;o.copy(f),a=u.transit,i=g,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,r=0,l=!1,h=0,c=f.y):t.age+=m;const{x:w,y:k,z:y}=f,S=k>540&&k<3050,M=(R,V,D)=>n(w+R,k+V,y+D,g,1,u.weather?.cover||0);let q=0,F=0;if(S){q=M(0,0,0)*.38+(M(6,3,-3)+M(-6,-3,3))*.21+(M(-2,7,-4)+M(2,-7,4))*.1;const R=.5*(M(-7,-32,4)+M(7,-32,-4)),V=.49*M(0,-58,0)+.27*(M(9,-52,-7)+M(-9,-51,7));F=j(.01,.68,Math.max(q,M(0,16,0)*.73,R,M(0,-17,0),.61*V))}t.near+=(F-t.near)*(v?1:1-Math.exp(-m*(F>t.near?21:9.4))),e.advance(g,f,b,u.boost,u.paired||u.film!==null,v,t.near),t.density=q,t.inside+=(j(.016,.69,q)-t.inside)*(v?1:1-Math.exp(-m*(q>t.inside?7.7:13.4)));const L=b.y>7&&f.y>=d-.001;if(d=k,t.wind=Math.max(t.inside,.61*t.near)*j(10,150,u.speed),v)return;if(L&&q>.18?(r<.01&&(c=k),r+=m*(.17+.83*q)*Math.min(292,b.y),h=Math.max(h,b.y),r>23&&k-c>31&&(l=!0)):!L||!S?(r=h=0,l=!1):l||(r=Math.max(0,r-m*31)),l&&q<.28&&.25*M(0,13,0)+.26*M(2,29,1)+.24*M(-2,55,0)+.16*M(3,90,0)+.09*M(0,135,0)<.091&&q<.173){const V=j(-.007,.118,Vc(u.hour,s).y);V>.005&&t.age>2.6&&u.film===null&&!u.photo&&(t.age=0,t.strength=V*(.39+.61*j(8,131,h))*(.72+.28*j(23,121,r)),t.crossings++),r=h=0,l=!1}const A=t.age;t.light=t.strength*j(0,.079,A)*(1-j(.096,1.52,A))*Math.exp(-1.17*Math.max(0,A-.112)),t.edge=t.strength*j(0,.065,A)*(1-j(.074,.453,A))}return{state:t,advance:p,uniforms:e.uniforms,sample:n}}const g2=`
uniform vec4 vortexData[${4*n0}];
uniform int vortexTotal;
uniform vec3 vortexTail[${n0*2}];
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
  for(int i=0;i<${n0};i++){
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
  float heal=1.-smoothstep(1.22,${na},t);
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
`;function b2(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(p){const u=new Float32Array(884736),f=Float32Array.from({length:p*p*p},s),b=new Int32Array(96),g=new Int32Array(96),m=new Float32Array(96);for(let w=0;w<96;w++){const k=w*p/96;b[w]=Math.floor(k),g[w]=(b[w]+1)%p;const y=k-b[w];m[w]=y*y*(3-2*y)}let v=0;for(let w=0;w<96;w++)for(let k=0;k<96;k++){const y=(b[w]*p+b[k])*p,S=(b[w]*p+g[k])*p,M=(g[w]*p+b[k])*p,q=(g[w]*p+g[k])*p,F=m[w],L=m[k];for(let A=0;A<96;A++){const R=b[A],V=g[A],D=m[A];u[v++]=((f[y+R]*(1-D)+f[y+V]*D)*(1-L)+(f[S+R]*(1-D)+f[S+V]*D)*L)*(1-F)+((f[M+R]*(1-D)+f[M+V]*D)*(1-L)+(f[q+R]*(1-D)+f[q+V]*D)*L)*F}}return u}const a=i(6),r=i(12),l=i(24),c=i(48),h=new Float32Array(884736);for(let p=0;p<950;p++){const u=s()*96,f=s()*96,b=s()*96,g=6+s()*6,m=1/(g*g);for(let v=Math.ceil(b-g);v<=b+g;v++){const w=(v-b)**2;for(let k=Math.ceil(f-g);k<=f+g;k++){const y=w+(k-f)**2;if(y>g*g)continue;const S=((v+96)%96*96+(k+96)%96)*96;for(let M=Math.ceil(u-g);M<=u+g;M++){const q=1-(y+(M-u)**2)*m,F=S+(M+96)%96;q>h[F]&&(h[F]=q)}}}}for(let p=0;p<884736;p++)o[p*4]=255*(.58*a[p]+.25*r[p]+.12*l[p]+.05*c[p]),o[p*4+1]=255*(.64*h[p]+.22*l[p]+.14*c[p]),o[p*4+2]=255*a[p],o[p*4+3]=255*(.55*r[p]+.3*l[p]+.15*c[p]);const d=new Sr(o,96,96,96);return d.minFilter=d.magFilter=g0,d.wrapS=d.wrapT=d.wrapR=hi,d.needsUpdate=!0,d}function v2(n){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(n)for(let i=0;i<768;i++)for(let a=0;a<768;a++){const r=i*768+a,l=n[i*3*(768*3)+a*3],c=a&&i?t[r-768-1]-12*.63/.52:0;t[r]=Math.max(l,c),s[r]=Math.max(0,Math.min(255,Math.round(t[r]/8)))}const o=new Ba(s,768,768,ci);return o.minFilter=o.magFilter=g0,o.needsUpdate=!0,o}function y2(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let r=-5;r<=5;r++)for(let l=-5;l<=5;l++)o.push([r,l,Math.exp(-(r*r+l*l)/3.5)]);let i=427;for(let r=0;r<1024;r++)s[r]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let r=0;r<1024;r++){let l=0;for(let d=1;d<1024;d++)s[d]<s[l]&&(l=d);const c=l%32,h=l>>5;t[l]=r>>2,s[l]=1e3;for(const[d,p,u]of o)s[(h+p&31)*32+(c+d&31)]+=u}const a=new Ba(t,32,32,ci);return a.wrapS=a.wrapT=hi,a.needsUpdate=!0,a}const Hc=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${d2}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,x2=`
${Hc}
${p2}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,Bc=`
${Hc}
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
`,w2=`
${Bc}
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
`,k2=`
${Bc}
${g2}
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
${u2}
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
`,z2=`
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
`;function S2(n){const{data:e,width:t}=n.image,s=new Float64Array(4);function o(r,l,c){r=r*t-.5,l=l*t-.5,c=c*t-.5;let h=Math.floor(r),d=Math.floor(l),p=Math.floor(c);r-=h,l-=d,c-=p,h=(h%t+t)%t,d=(d%t+t)%t,p=(p%t+t)%t;const u=h===t-1?4-4*t:4,f=d===t-1?(1-t)*4*t:4*t,b=p===t-1?(1-t)*4*t*t:4*t*t,g=4*(h+t*(d+t*p));for(let m=0;m<4;m++){const v=g+m,w=(e[v]*(1-r)+e[v+u]*r)*(1-l)+(e[v+f]*(1-r)+e[v+u+f]*r)*l,k=(e[v+b]*(1-r)+e[v+u+b]*r)*(1-l)+(e[v+f+b]*(1-r)+e[v+u+f+b]*r)*l;s[m]=(w*(1-c)+k*c)/255}return s}function i(r,l,c,h,d,p){const u=(l-674)/889;if(u<-.11||u>1)return 0;const f=r-1500,b=c+2550,g=r-1.65*h,m=c+.482*h,[v,w,k,y]=o((g-1060)*138e-6,l*206e-6,(m-500)*138e-6),S=c+1147*(k-.493)-436*j(-70,1441,r),M=(1-j(1480**2,3890**2,f*f+b*b))*(1-j(-2940,-1009,S)),q=(1-j(-4420,-2910,c))*(1-j(.2,.71,u)),F=u+(y-.47)*.27+(.5-v)*.115;if(F<=0)return 0;const L=1-j(840,2200,Math.hypot(r-380,c+420)),A=j(-.03,.308,F+.191*k+.151*y-.182),R=M*(1-j(.213,.68,u))*(.25+.75*A),V=L*.157+.361*(1-j(0,.222,F))+.359*u*u+.152*j(-3390,-1480,c)*(1-A)+.064*j(-3130,-1420,c)*(1-j(-710,406,c));let D=v+.131*(k-.5)+.331*M+.411*q+.316*R-V-.657-.043*j(-1570,821,c);const U=((r-112)/571)**2+((c-2617)/467)**2,Q=(u-.49+.171*(y-.5))/.195;D=Math.max(D,.459+.411*(k-.5)+.255*(w-.54)-.536*U-.51*Q*Q);const K=-.707107*(r-2450+c+3250),I=.707107*(r-2450-c-3250),B=j(32,234,K)*(1-j(1310,2080,K))*(1-j(109,564,Math.abs(I)+148*(k-.48))),W=.17+.21*(w-.48)+.11*(y-.47)+.0049*(1208-l);D+=(Math.max(W-.045,Math.min(W+.147,D))-D)*B*j(824,1039,l);const X=((K+84)/242)**2+(I/320)**2;if(D=Math.min(D,.0062*(1066-l)+.584*X+.513*(w-.47)),p>0){const ie=.384+.83*(v-.5)+.27*(w-.43)-2.54*(F-.411)**2;D+=Math.max(0,ie-D)*p}if(D<-.27)return 0;const[N,re]=o(g*69e-5+y*.057,l*69e-5+y*.057,m*69e-5+y*.057);if(D+=.338*(re-.486)+.182*(N-.5),D<.22){const[ie,ee]=o(g*.00236+.1+N*.11,l*.00236+h*72e-5+N*.11,m*.00236+.4+N*.11);if(D+=.124*(ee-.527)+.072*(ie-.5),d){const[,le,,te]=o(g*.00671+ie*.09,l*.00671+ie*.09+h*.001,m*.00671+ie*.09+.1);D+=.044*(le-.528)+.031*(te-.5)}}return j(.008,.149,D)*j(0,.13,F)*(1-j(.83,1,u))}function a(r,l,c,h,d){const p=(l-1530)/1450;if(p<=0||p>=1)return 0;const u=r-2.13*h,f=c+.659*h,b=j(1630,2870,Math.hypot(r-1500,c+2550)),[g,,m,v]=o(93e-6*u+.017,146e-6*l+.17,101e-6*f+.51);let w=g+.22*v+.085*m-.824+.128*(b-1)+.022-.144*j(-2850,-860,c);if(w-=.36*(1-j(0,.231,p))+.257*p*p,w<-.231)return 0;const[k,y]=o(u*49e-5+g*.079,l*49e-5+g*.079,f*49e-5+g*.079);w+=.346*(y-.417)+.163*(k-.5);const S=.17*k+h*4e-4,[M,q,,F]=o(u*.00152+S,l*.00152+S,f*.00152+S);return w+=.114*(q-.52)+.071*(F-.5),d&&Math.abs(w)<.177&&(w+=.048*(o(u*.004731+M*.117,l*.004731+M*.117,f*.004731+M*.117)[1]-.57)),j(.024,.159,w)*j(0,.19,p)*(1-j(.666,1,p))}return(r,l,c,h=0,d=1,p=0)=>Math.max(i(r,l,c,h,d,p),a(r,l,c,h,d))}const $n=7.5,yt=n=>({value:n});function ji(n,e,t){const s=new ws;s.setAttribute("position",new bo([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new Te({uniforms:n,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),a=new Ut(s,i);return a.frustumCulled=!1,a.renderOrder=9998,a}class M2{light=h2();weather=s1();preview=s1();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new go(512,512,{depthBuffer:!1,format:uh});prior=x();centre=x(1e6,1e6,0);origin=x();eye=x();drawn=-1e6;cover=-1e6;shot=0;last=x();speed=x();rider=x();before=-1;constructor(e,t,s){this.layer=new go(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new Ba(t,2304,2304,ci,jc),this.source.magFilter=this.source.minFilter=fh,this.source.needsUpdate=!0;const o=b2();this.flow=m2(S2(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:yt(1080),skyEye:yt(this.eye),uJitter:yt(y2()),uShift:yt(0),uCeiling:yt(v2(t)),uNoise:yt(o),uTime:yt(0),uBow:yt(0),uQuality:yt(1),uClip:yt(new Ht),uDepth:yt(null),uTexel:yt(new Ht),uLayer:yt(this.layer.texture),cloudShade:yt(this.projected.texture),cloudOrigin:yt(this.origin),groundHeight:yt(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=ji(i,x2,"sky"),e.add(this.sky),this.shadow=ji(i,w2,"shadow"),this.march=ji(i,k2,"cloud"),this.resolve=ji(i,z2,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:a,eye:r,origin:l,centre:c,light:h}=this;r.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar($n),a.uTime.value=s,a.uQuality.value=o;const d=s-this.before;if(d!==0){const f=this.rider.set(i.x,i.y,i.z+32).multiplyScalar($n);this.speed.copy(f).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(f),this.before=s,this.flow.advance({p:f,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:C(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){l.z=0,this.drawn=-1e6;return}const{x:p,z:u}=r;(Math.hypot(p-c.x,u-c.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(c.set(24*Math.round(p/24),24*Math.round(u/24),1/12288),this.prior.copy(h.direct),l.copy(c),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),l.set(c.x+1.65*(s-this.drawn),c.y-.482*(s-this.drawn),c.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const a=C(Math.round(o.uQuality.value),0,2),r=Math.min([.32,.528,.715][a],Math.sqrt([145e3,536e3,128e4][a]/(s.width*s.height))),l=Math.max(1,Math.ceil(s.width*r)),c=Math.max(1,Math.ceil(s.height*r));i.setSize(l,c),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/l,1/c),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const _n=["雷","水","木","火","土"],ra=["头饰","胸甲","护腕","护腿","鞋子","饰品"],Xt=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],Ar=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],Gc={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},$0=(n,e)=>Gc[n]+" +"+e+(["crit","break","heal","haste","damage"].includes(n)?"%":""),Nt=(n,e,t,s,o,i,a,r)=>({slot:n,name:e,icon:t,stat:s,n:o,token:i,source:a,desc:r}),Ft=[Nt(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),Nt(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),Nt(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),Nt(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),Nt(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),Nt(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),Nt(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),Nt(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),Nt(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),Nt(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),Nt(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),Nt(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),Nt(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],Ga=(n,e)=>!e.token||n.opened.includes(e.token)||n.flags.includes(e.token),wa=(n,e)=>Ft.find(t=>t.name===n.gear[e]&&t.slot===e&&Ga(n,t))||Ft[e],Oc=["root","force","step","soul","mind"],$e=(n,e,t,s,o,i,a,r=!1)=>({x:n,y:e,name:t,icon:s,bonus:o,n:i,parent:a,short:r}),wo=[$e(50,93,"起手式","sword","attack",1,[]),$e(26,81,"卸势 · 弹挡","guard","poise",6,[0]),$e(74,81,"巧方 · 偏锋","sword","crit",2,[0]),$e(11,61,"弹招 · 震击","heavy","break",4,[1]),$e(89,61,"借劲身法","roll","step",2,[2]),$e(11,40,"蓄势 · 重劈","attack","force",2,[3]),$e(50,61,"完美弹反","sword","poise",9,[3,4]),$e(89,40,"反震 · 卸劲","guard","defense",6,[4]),$e(11,23,"崩决 · 裂地","burst","break",7,[5]),$e(89,23,"身形 · 乘风","roll","step",3,[7]),$e(50,40,"大结点","spell","attack",3,[6]),$e(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),$e(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),$e(50,2,"终极绝技","burst","crit",4,[11,12]),$e(16,74,"小树杈","sword","attack",1,[1],!0),$e(31,57,"小树杈","burst","damage",6,[3],!0),$e(30,38,"小结点","sword","force",3,[5],!0),$e(69,38,"小结点","roll","step",3,[7],!0),$e(69,57,"小结点","guard","root",2,[4],!0),$e(84,74,"小树杈","pack","energy",6,[2],!0),$e(50,77,"小树杈","flame","break",3,[0],!0),$e(50,20,"极意 · 破阵","art","soul",4,[10],!0)],j2=["step","force","break","haste","soul","root","heal"],i1=[3,3,8,9,4,3,14],a1=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function ka(n,e){const t=wo[e],s=j2[n];return e===10?{...t,name:"大结点 · "+Ar[n],bonus:s,n:i1[n]}:e===0?{...t,name:"起手式 · "+a1[n][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][n]}:n===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:a1[n][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:H(1,Math.round(i1[n]/2))}:t}const Lr=(n,e)=>n+"-"+e,_0=(n,e,t)=>t===0||n.skills.includes(Lr(e,t)),Cr=(n,e,t)=>wo[t].parent.every(s=>_0(n,e,s)),f0=(n,e)=>e<4||e===4&&(n.flags.includes("under")||n.chapter>=1)||e===5&&n.seen.includes("falls")||e===6&&n.cleared.includes("watcher"),Zn=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function Uc(n){return H(0,4+(n.level-1)*2+ye(n.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>n.flags.includes(e)).length+ +(n.chapter>=3)*2+ +(n.chapter>=4)*3-n.skills.length)}const et=(n,e)=>{let t=0;for(const s of n.gear){const o=q2.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of n.skills){const o=Wc.get(s);o&&o.bonus===e&&(t+=o.n)}return t},q2=new Map(Ft.map(n=>[n.name,n])),Wc=new Map(Xt.flatMap((n,e)=>wo.map((t,s)=>[Lr(e,s),ka(e,s)]))),Nc=n=>_(.7,.082+(et(n,"crit")+et(n,"mind")*.56)*.01),Qc=n=>1.5+et(n,"damage")*.01+et(n,"mind")*.011,Jn=n=>1+et(n,"break")*.01+(n.school===2?.12:0)+et(n,"force")*.017,Kc=n=>n.level*4+et(n,"root")*2+et(n,"defense")+(n.school===5?14:0)+(n.element===4?16:0),za=n=>1-C(et(n,"haste")/100,0,.39),T2=n=>[8,7,8,6,6].map((e,t)=>e+n.level*2+et(n,Oc[t]));function F2(n){n.element=C(ye(n.element),0,4),n.school=C(ye(n.school),0,6),n.gear=ra.map((e,t)=>wa(n,t).name),n.skills=n.skills.filter(e=>Wc.has(e)&&!e.endsWith("-0")),f0(n,n.school)||(n.school=2)}const Yc=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],uo=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],Pr=["doses","tea","balm","elixir"],er=n=>n[Pr[n.quick]],tr=n=>(1+et(n,"heal")*.01)*(n.element===2?1.2:1);function A2(n,e){return e==="burst"?n.element===0?1.15:1:e==="spell"?(1+et(n,"soul")*.034)*(n.school===4?1.16:1)*(n.element===1?1.16:1):e==="heavy"?(n.school===1?1.18:1)*(n.element===3?1.12:1):e==="wheel"||e==="lunge"?n.school===3?1.15:1:n.school===0&&e!=="riposte"?1.12:1}const Ic=n=>n.school===4?15:18,sr=n=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][n.quick],jt=2106161,Ja=4805223,So=16776689,qi=12963802;function L2(){const n=[],e=[],t=[],s=[];function o(l,c,h,d=!1){const p=n.length/3,u=d?l:l+1;for(let f=0;f<=c;f++)for(let b=0;b<u;b++){const[g,m,v,w,k=0]=h(b/l,f/c,b,f),y=new Jt(w);if(n.push(g,m,v),e.push(y.r,y.g,y.b),s.push(k),f<c&&b<l){const S=p+f*u+b,M=p+f*u+(b+1)%u;t.push(S,M,S+u,M,M+u,S+u)}}}function i(l,c=0,h=9){o(h,l.length-1,(d,p,u,f)=>{const[b,g,m,v,w,k=0]=l[f];return[c+k+m*z(G*d),g+v*T(G*d),b,w]},!0)}function a(l,c,h,d,p,u,f,b=8){o(b,5,(g,m)=>{const v=E*(m-.5);return[l+d*z(g*G)*T(v),c+p*T(g*G)*T(v),h+u*z(v),f]},!0)}i([[-.344,.01,.015,.021,jt],[-.246,.008,.075,.086,qi],[-.12,0,.108,.124,So],[.01,0,.127,.124,So],[.191,.009,.088,.075,So],[.322,.016,.042,.034,qi],[.43,.014,.014,.013,jt]],0,12),i([[-.913,.096,.004,.004,jt],[-.835,.102,.043,.049,jt],[-.742,.088,.028,.031,jt],[-.621,.089,.029,.03,jt],[-.491,.059,.031,.034,jt],[-.344,.014,.036,.044,jt],[-.243,.012,.047,.049,So]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),a(0,.115,-.836,.044,.043,.073,So),a(0,.148,-.845,.032,.015,.044,12657686);for(const l of[-1,1]){a(l*.041,.117,-.859,.009,.012,.013,jt,6),i([[.156,-.02,.024,.025,Ja],[.323,-.038,.014,.013,jt],[.551,-.047,.009,.009,jt],[.597,-.044,.014,.014,Ja],[.648,-.051,.009,.009,jt],[.941,-.063,.007,.008,jt],[1.031,-.068,.001,.001,Ja,.022*l]],l*.034,5),o(7,12,(c,h)=>{const d=z(h*E),p=.065+.979*h,u=-.18-.072*z(h*E)+.149*h*h+c*(.312+.178*d-.148*h),f=.058+.041*d+.062*z(E*c)-.036*c-.089*h*h;return[l*p,f,u,c>.91?qi:So,.93]});for(let c=0;c<19;c++){const h=c/18,d=H(0,(h-.56)/.44),p=.111+.88*h,u=.006+.33*d,f=.046+.022*h+.015*d,b=.272+.14*z(E*h)-.151*d*d,g=-.025+.038*T(E*h);o(3,6,(m,v)=>{const w=p+u*v+(m-.5)*f*1.58*(1-v**4),k=g+v*b-(m-.5)*u*.23,y=.059+.075*z(E*h)-.084*h*h-.049*v+.028*z(E*v)-.015*m+.009*z(4*c)*v;return[w*l,y,k,v<.25?qi:c%3?jt:3158852,1+.34*v]})}for(let c=0;c<4;c++)o(2,4,(h,d)=>[(.016+c*.024+.051*d+(h-.5)*.054*(1-d**4))*l,.075-.042*d+.024*z(E*d),.15+d*(.335-.033*c),d<.34?So:jt])}const r=new ws;return r.setAttribute("position",new bo(n,3)),r.setAttribute("color",new bo(e,3)),r.setAttribute("plume",new bo(s,1)),r.setIndex(t),r.computeVertexNormals(),r}const C2=`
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
`,P2=vt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function M0(n,e,t,s){const o=new Zs(s.map(([a,r,l])=>x(a,r,l)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:n,start:t,road:o,range:i,speed:e}}const n1=[M0(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),M0(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),M0(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),M0(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),M0(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function R2(n,e){const t=n1.reduce((g,m)=>g+m.count,0),s=L2(),o={value:0},i=new _s(new Float32Array(t*3),3).setUsage(Ls);s.setAttribute("stroke",i);const a=new Te({name:"丹顶鹤",uniforms:{...n.uniforms,stamp:o},vertexColors:!0,vertexShader:C2,fragmentShader:P2,side:ct}),r=new Ko(s,a,t);r.name="群鹤 · 沿溪",r.instanceMatrix.setUsage(Ls),r.frustumCulled=!1,r.count=0,e.add(r);const l=new qc,c=x(),h=x(),d=x(),p=x(),u=x(),f=g=>Math.atan2(-g.x,-g.z);function b(g,m){let v=0,w=1/0;o.value=g;for(const[k,{count:y,start:S,road:M,range:q,speed:F}]of n1.entries()){const L=S+g*F;for(let A=0;A<y;A++){const R=A+k*11,V=Math.ceil(A/2),D=(A%2?1:-1)*V*(2.91+.52*T(R*13))+.44*z(g*.56+R),U=V*(3.18+.96*z(1.25*R))+.43*z(g*.53+R),Q=Gs((L-U)/q);if(M.getPointAt(Q,p),p.distanceToSquared(n.cam.position)>(n.quality===0?135:256)**2)continue;M.getTangentAt(Q,c),M.getTangentAt(Gs(Q-.008),h),M.getTangentAt(Gs(Q+.008),d);const K=f(c),I=C(Qe(f(d)-f(h))*F*F/(q*.016*10),-.58,.58),B=g*(8.88+.62*T(R*3.1))+R*2.16,W=.054+.936*j(-.64,.19,z(g*.87+R*.94)+.95*c.y);p.x+=T(K)*D,p.z-=z(K)*D,p.y+=.73*z(g*.53+R*.93)+.053*W*T(B)+.12*D*I;const X=p.distanceTo(m);X<w&&(w=X,u.copy(p));const N=j(8.6,1.46,X);p.y+=3.6*N,p.x+=N*2.6*(A%2?1:-1),l.position.copy(p),l.rotation.set(Math.asin(c.y)+.034*T(g*.5+R*.93)+N*.26,K+.035*z(g*.94+R*.91),I+.038*z(g*.71+R),"YXZ"),l.scale.setScalar(.858+.068*T(R*5.7)),l.updateMatrix(),r.setMatrixAt(v,l.matrix),i.setXYZ(v,B,H(W,N),R),v++}}return r.count=v,v&&(r.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),w}return{update:b,closest:u}}const Qt=(n,e,t,s,o,i,a)=>({id:n,name:e,x:t,z:s,r:o,look:i,desc:a}),Ke=[Qt("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),Qt("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),Qt("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),Qt("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),Qt("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),Qt("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),Qt("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),Qt("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),Qt("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),Qt("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),Qt("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),Qt("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),Qt("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],ca=Object.fromEntries(Ke.map(n=>[n.id,n])),vo=-176,yo=-208,D2=352,Z0=704,st=Z0+1,Gt=D2/Z0,Ge=(n,e,t,s=!1)=>({name:n,pts:t,width:e,stone:s}),b0=[Ge("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Ge("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Ge("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Ge("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Ge("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Ge("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Ge("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Ge("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Ge("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Ge("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Ge("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Ge("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Ge("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Ge("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Ge("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Ge("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Ge("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Ge("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Ge("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Ge("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Ge("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],Xc=[Ge("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Ge("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Ge("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Ge("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],$c=[Ge("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Ge("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Ge("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Ge("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],Oa=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],Ti={x:3,z:-93},m0={x:6.2,z:2.45},o0={x:-86,z:43},xt=(n,e,t,s,o,i=12,a=0)=>({x:n,z:e,w:t,d:s,rot:o*E/180,y:i,type:a}),xo=[xt(9.6,-11.35,10.3,6,-9,12,3),xt(-9.4,-12.2,9.7,6.2,13,12,2),xt(-16.3,-1.52,6.4,5.3,77,12,2),xt(-10,14.4,7.3,5.4,169),xt(10.8,13.1,8.2,5.3,-149),xt(17.8,7.2,5.5,4,-83,12,2),xt(-7.9,-23.6,6.6,4.7,14,13.5),xt(6.5,-23.2,7,6,-36,13.3,1),xt(-20.1,-16.9,5,4.7,125,11.9,2),xt(-24.7,-2,7,5,70,11.6,1),xt(-17.7,19.8,6,4.5,140,11.3,2),xt(-8.1,24.7,6.6,5,165,11.3),xt(9.5,23.5,7.5,4.5,-151,11.5,2),xt(22.8,-5.7,7.4,5,-45,11.9,1),xt(21.9,14.1,6.6,5.6,-130,11.4),xt(16.8,-20.3,6.3,5,-21,12.2,2)];function E2(n,e,t){const s=n-t.x,o=e-t.z,i=z(t.rot),a=T(t.rot);return{x:a*s-i*o,z:i*s+a*o}}function Bo(n,e){const t=s=>J(n-s.x,e-s.z);return J(n,e)<4.85?Ke[1]:t(Ke[2])<7.3?Ke[2]:O(n)<22&&O(e)<19?Ke[0]:O(n+34)<11&&O(e-18)<9||n<-26&&n>-46&&e>26&&e<34?Ke[5]:n>74&&e<-117||n>86&&e<-104?Ke[12]:n>33&&n<83&&e<-73||n>53&&n<84&&e<-54?Ke[11]:n<-36&&e<-62?Ke[3]:n<-32&&e<-6.2&&e>=-62&&n>-82?Ke[4]:n<-34&&e>-25?Ke[6]:n>24&&e>=-71&&e<25?Ke[9]:e>47&&n>=-36&&n<25?Ke[7]:n>=24&&e>=25?Ke[8]:e<-28?Ke[10]:Ke[0]}function Js(n,e=.6){const t=new Zs(n.pts.map(s=>x(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const V2=st*st,Mt=()=>new Float32Array(V2),At=Mt(),fo=Mt(),r0=Mt(),J0=Mt(),rt=Mt(),_c=Mt(),As=Mt(),or=Mt(),ir=Mt(),Zc=Mt(),Jc=Mt(),r1=Mt(),ar=Mt(),el=Mt(),tl=Mt(),Sa=Mt(),Fi=n=>C(Math.floor(n/Gt),0,Z0);function nr(n,e,t,s,o){const i=Fi(n-vo),a=Fi(e-yo),r=Fi(t-vo),l=Fi(s-yo);for(let c=a;c<=l;c++)for(let h=i;h<=r;h++)o(c*st+h,vo+h*Gt,yo+c*Gt)}function c1(n,e){const t=Js(n,1.3),s=n.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const i=t[o-1],a=t[o];let r=n.width;if(s){let c=1/0;for(let h=1;h<n.pts.length;h++){const d=n.pts[h-1],p=n.pts[h],u=xa(i.x,i.z,d[0],d[1],p[0],p[1]),f=J(i.x-P(d[0],p[0],u),i.z-P(d[1],p[1],u));f<c&&(c=f,r=P(d[3]??n.width,p[3]??n.width,u))}}const l=r+(e?10:6);nr(i.x-l,i.z-l,i.x+l,i.z+l,(c,h,d)=>{const p=xa(h,d,i.x,i.z,a.x,a.z),u=h-P(i.x,a.x,p),f=d-P(i.z,a.z,p),b=Ze(u*u+f*f),g=P(i.y,a.y,p);if(e){if(n.name==="gorge"&&(d<46.35||h<-47)||n.name==="main"&&(d>46.35||d<-52.25)||n.name==="head"&&(d>=-52.25||d<-108.3)||n.name==="head"&&d>=-60&&O(h+56)>11||n.name==="east"&&d<-127.3)return;const m=b-r;if(m<Sa[c]){const v=1/H(.01,J(a.x-i.x,a.z-i.z));or[c]=(a.x-i.x)*v,ir[c]=(a.z-i.z)*v,Sa[c]=m,el[c]=r,rt[c]=g,_c[c]=n.name==="east"?1:0,tl[c]=n.name==="gorge"?3:n.name==="east"?1.05:2.5,ar[c]=n.name==="gorge"?1:0}}else{const m=n.name==="ford"||n.name==="bank"||n.name==="streamside"||n.name==="headland",v=1-j(r*.69,r+(m?2.78:5.4),b),w=v-C(b/r)*6e-4;w>r1[c]&&(Zc[c]=g,Jc[c]=v,r1[c]=w);const k=1-j(r-.3,r+.42,b+ke(h*.83,d*.83)*.32);fo[c]=H(fo[c],k),n.stone&&(r0[c]=H(r0[c],k))}})}}function We(n,e,t,s,o,i){const a=(n-t)/o,r=(e-s)/i;return 1-j(.04,1,a*a+r*r)}function H2(n,e){const t=ft(n*.069,e*.069),s=ke(n*.5,e*.5),o=j(108,165,H(O(n),O(e+32)));let a=12+j(22,110,-e)*27+j(36,130,O(n))*9+o*(31+t*28)+(5*t+s*.27+ke(.022*n,.022*e)*8)*j(20,70,J(n,e));if(a+=We(n,e,-63,-82,39,38)*4+We(n,e,-119,-65,37,39)*17,a+=We(n,e,-78,-55,24,21)*20+We(n,e,-36,-54,12,17)*12,n<-66&&n>-104&&e<-48&&e>-104){const c=We(n,e,-87,-69,13.1,12.4),h=We(n,e,-82,-80,14,17);a=P(a,50.6+t*7,h),a=P(a,57.85+t*2+s*.29,c)}if(a+=We(n,e,86,46,42,50)*9+We(n,e,37,-42,19,30)*9,a+=We(n,e,52,56,37,35)*6.66,a+=We(n,e,61,-102,28,25)*22,n<-41&&e>9){const c=We(n,e,-93,51,55,49),h=25.76-.374*(n+95)-.144*(e-53)+t*1.69+s*.33,d=_(26.13+.031*(n+99)+t*1.29,h);a=P(a,d,c),a+=We(n,e,-82,41,9.75,6.9)*1.12}if(n>69&&e<-51){const c=j(103,128,n)*j(-51,-91,e)*j(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=We(n,e,155,-146,21,18)*11+We(n,e,148,-82,20,19)*5;a=P(a,h+d-j(142,170,n)*13,c);const p=j(69,79,n)*j(-99,-123,e)*j(-169,-143,e);a=P(a,40.7-.132*(e+124)+t*6.3,p);const u=1-j(4,13,O(e+123.5)+t*2);n>124?a=P(a,40.18+t*1.16,u*j(124,132,n)*j(151,139,n)):n<97&&(a=P(a,40.24+t*1.37,u*j(66,74,n)))}const r=103+.15*(e+120)+z(e*.12)*2,l=1-j(14,29,O(n-r)+t*4.8);if(a=P(a,12.7+t*3,l*j(56,106,-e)*j(135,128,-e)),a=P(a,7+t*3,We(n,e,54,-74,36,17)),n>70&&e<-52&&e>-117){const c=j(70,82,n)*j(112,90,n)*j(-117,-105,e)*j(-52,-65,e);a=P(a,_(a,15.4+t*8.7+s*1.12),c)}return a=P(a,13+t*2,We(n,e,-1,70,55,28)),e<-52.25&&(a=P(a,e<-108.3?57:39.7,We(n,e,-59,-75,31,51))),e>=-52.25&&(a=P(a,9+t*1.2,We(n,e,-57,-42,24,20))),e>=46.35&&(a-=We(n,e,-1,53,21,17)*17),a}function B2(){Sa.fill(100),rt.fill(-200);for(const n of $c)c1(n,!0);for(const n of b0)c1(n,!1);nr(-176,-208,176,144,(n,e,t)=>{let s=H2(e,t);const o=J(e,t),i=Jc[n];if(rt[n]>-100){const a=Sa[n]+ft(e*.5,t*.5)*.85,r=el[n],l=rt[n],c=C(-a/r),h=l-j(0,.8,c)*tl[n]+ke(e*.55,t*.55)*.18,d=ar[n]?4:.66;s=P(h+C(a,0,8)*d,s,j(0,ar[n]?7:8.5,a)),J0[n]=1-j(.4,3.7,a)}if(t>25&&t<35&&e>-40&&e<-23&&(s=P(s,7.12+ke(e*.76,t*.83)*.16,We(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=P(s,7.48+ke(e*.57,t*.51)*.14,We(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=P(s,8.26+ke(e*.63,t*.74)*.24,We(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const r=We(e,t,-14.66,75.44,17.31,7.29)*j(72.04,73.93,t);s=P(s,19.39+ft(e*.24,t*.22)*1.21,r)}if(s=P(s,12,1-j(18,30,o)),s=P(s,Zc[n]+.022*ke(e*1.65,t*1.65),i),o<11.6&&(s=12,fo[n]=1,r0[n]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const a=ot(e,t,10);if(a?.name==="board"){const{pt:r,d:l,y:c}=a,h=a.side,d=j(39,46,r.x)*j(-115,-109,r.z)*(1-j(6.3,11.5,l)),p=ft(e*.28,t*.28),u=We(e,t,71.43,-67.25,8,14),f=P(c+13.36+10.13*p,c+2.91+3.63*p,u),b=(.69*ke(e*.48,t*.48)+.36*p)*j(1.87,3.53,l),g=P(f,c-21+p*3.48,j(-5.81,-1.42,h+b));s=P(s,g,d);const m=1-j(1.7,2.4,l);s=P(s,_(s,c-.18),m)}}if(t<-113){const a=_(e-78,132.5-e),r=12+1.5*ke(e/5,t/5),l=j(.59,6.95,a+ke(e*.18,t*.29)*.85)*j(14.3,3,O(t+123.5));s=P(s,_(s,r),l),O(t+123.5)<2&&a>=0&&(s=_(s,39.89-.32*a))}}if(e>-14&&e<15&&t<-93&&t>-118){const a=1-j(6.6,11.6,J(e-1.2,t+104.8));s=P(s,37.3+ke(e*.71,t*.71)*.041,a),r0[n]=H(r0[n],a*.83),fo[n]=H(fo[n],a*.92)}At[n]=s});for(const n of xo)nr(n.x-11,n.z-11,n.x+11,n.z+11,(e,t,s)=>{const o=E2(t,s,n),i=H(O(o.x)-n.w/2,O(o.z)-n.d/2),a=1-j(.45,2.6,i);a>0&&(At[e]=P(At[e],n.y,a*(1-fo[e]*j(.4,2.6,i))),As[e]=H(As[e],a))})}function _t(n,e,t){const s=C((e-vo)/Gt,0,Z0-.001),o=C((t-yo)/Gt,0,Z0-.001),i=ye(s),a=ye(o),r=a*st+i,l=s-i,c=o-a;return P(P(n[r],n[r+1],l),P(n[r+st],n[r+st+1],l),c)}const pe=(n,e)=>_t(At,n,e),Ie=(n,e)=>_t(rt,n,e),je=(n,e)=>_t(fo,n,e),cs=(n,e)=>J(pe(n+.5,e)-pe(n-.5,e),pe(n,e+.5)-pe(n,e-.5)),ei=(n,e)=>x(pe(n-.5,e)-pe(n+.5,e),1,pe(n,e-.5)-pe(n,e+.5)).normalize(),Rr=Xc.map(n=>({name:n.name,w:n.width,path:Js(n,.55)}));function ot(n,e,t=0){let s=1/0,o=null;for(const{path:i,w:a,name:r}of Rr)if(!(r==="stone"&&(n<-47||n>-21||e<9||e>28))&&!(r==="wood"&&(n<34||n>55||e<1||e>12))&&!(r==="board"&&(n<30-t||n>84+t||e>-54+t||e<-122-t))&&!(r==="rope"&&(n<73-t||n>138+t||e>-118+t||e<-130-t)))for(let l=1;l<i.length;l++){const c=i[l-1],h=i[l],d=xa(n,e,c.x,c.z,h.x,h.z),p=n-P(c.x,h.x,d),u=e-P(c.z,h.z,d),f=p*p+u*u;f<s&&f<(a+t)**2&&(s=f,o={d:Ze(f),side:(u*(h.x-c.x)-p*(h.z-c.z)<0?-1:1)*Ze(f),pt:c.clone().lerp(h,d),dx:p,dz:u,w:a,name:r,y:P(c.y,h.y,d)})}return o}function sl(n,e){const t=ot(n,e);return t?H(t.y,pe(n,e)):pe(n,e)}function G2(n,e){const t=x(0,1,0);let s=ae(72729);function o(a,r,l){return!(ot(a,r,l*.39)||je(a,r)>.16||_t(As,a,r)>.24||je(a+l,r)+je(a-l,r)+je(a,r+l)+je(a,r-l)>.43)}function i(a,r,l,c,h){const d=pe(a,r),p=l*.5;if(d<Ie(a,r)-.61||!o(a,r,p)||cs(a,r)>2.3||e.blocked(a,r,d+.14,p*.41))return;const u=l*h,f=l*(.54+.37*s()),b=u*(.27+s()*.23),g=ei(a,r).lerp(t,.83).normalize(),v=new Je().setFromUnitVectors(t,g).multiply(Z(.18*s()-.09,c,.22*s()-.11)),w=s()<.62,k=l<1.72?w?"moss":"bank":s()<.43?"gneiss":"ledge",y=w?14739887:15591135;if(n.add(k,x(a,d+b-u*.5,r),v,[l,u,f],$(y,1.23+s()*.57),ye(20*s()),!0),b>.43&&e.disk(a,r,_(l,f)*.364,d-u*.74,u*1.19,b>1),!(l<1.02))for(let S=0;S<7;S++){const M=G*s(),q=p*(.54+.56*s()),F=a+T(M)*q,L=r+z(M)*q,A=pe(F,L);if(A<Ie(F,L)||!o(F,L,.13)||cs(F,L)>1.69)continue;const R=s()<.67;n.add(R?"fern":"flower",x(F,A-.078,L),Z(.14*z(M),s()*G,.13*T(M)),.69+s()*.9,$(R?14216615:16378348,.81+.42*s()),S)}}for(const[a,r,l,c,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=ae(ye(a*7941+r*1757));for(let d=0;d<c;d++){const p=d?l*(.32+1.06*s()):0,u=s()*G,f=l*(d?.14+.6*s():1);i(a+p*T(u),r+p*z(u),f,h+s()*.47-.17,.41+.41*s())}}for(let a=0;a<74;a++){s=ae(71649+a*117);const l=a%2===0?7.42+s()*24.7:-9.21-s()*22.81,c=44+.48*s()+(1-H(0,l)*.027)*s()*6.42,h=pe(l,c);if(!o(l,c,2.42)||h<1.2)continue;const d=1.55+s()**1.4*6.87,p=.51+1.12*s(),u=_(19,h+13)*(.42+.57*s()),f=a%3?"granite":"gneiss",b=-.34+s()*.76;n.add(f,x(l,h-u+p,c),Z((s()-.5)*.26,b,(s()-.5)*.41),[d,u,2.85+d*.55],$(15719618,1.18+s()*.66),a);for(let g=0;g<3;g++)n.add("fern",x(l+(s()-.5)*d*.31,h+.05,c+s()),s()*G,1.16+s()*.92,$(11849859,.86+s()*.56),g)}for(const a of b0){const r=Js(a,.883);for(let l=1;l<r.length;l++){const c=r[l],h=r[l-1];if(J(c.x,c.z)<16||(s=ae(ye(17913+c.x*157.26+c.z*614.51)),s()>.482||ot(c.x,c.z,.31)))continue;const d=Math.atan2(c.z-h.z,c.x-h.x)+E*.5,p=(s()>.51?-1:1)*a.width*P(.68,1.23,s()),u=1+ye(5*s()),f=d+s()*1.24;for(let b=0;b<u;b++){const g=c.x+p*T(d)+(s()-.5)*.71,m=c.z+p*z(d)+(s()-.5)*.71,v=pe(g,m),w=je(g,m);if(v<Ie(g,m)||_t(As,g,m)>.2||cs(g,m)>1.12)continue;const k=.054+s()**1.7*(w>.55?.142:.48),y=k*(.37+s()*.32),S=ei(g,m),M=new Je().setFromUnitVectors(t,S);M.multiply(Z(s()*.22,f+s()*.62,s()*.13));const q=s()>.43?15721679:13618613;n.add(b%4?"bank":"moss",x(g,v-.153*y,m),M,[k,y,k*(.42+.64*s())],$(q,.88+.57*s()),l+b,!0)}}}}function O2(n,e){const t=ae(5681);function s(c,h,d,p){const u=u0(p);return(f,b,g,m,v=1,w=0,k=16777215,y=1,S=0)=>{const M=x(b,g,m).applyQuaternion(u).add(x(c,h,d)),q=u.clone().multiply(u0(w));if(n.add(f,M,q,v,$(k,y),S),["barrel","ladder","stump"].includes(f)&&g<.42){const F=Array.isArray(v)?v[1]:v*(f==="barrel"?.89:f==="ladder"?1.27:.55);e.disk(M.x,M.z,f==="stump"?.32:.285,M.y-.14,F+.12,!1)}}}const o=s(0,12,0,0);o("bucket",.084,.762,.168,1.145,.17,14735816,1.14),o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,Z(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const a=xo[0],r=s(a.x,a.y,a.z,a.rot);r("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),r("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),r("axe",-4.67,.779,4.08,1.26,Z(.09,1.27,-1.99),11843006),r("stool",-1.3,.14,2.42,1.14,-.61,16767656),r("hammer",-1.42,1.184,1.14,1.63,Z(-.22,.25,E*.5),14209215,1.27),r("hammer",1.94,.135,4.21,1.43,Z(0,.25,-.31)),r("basket",-4.18,1.141,1.23,1.41,.21),r("bucket",1.21,.14,2.41,1.26,.52,12565169),r("barrel",4.71,.14,2.08,.95,1.65,12034443),r("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),r("ladder",-2.69,.14,-1.69,1.35,1.42),r("broom",-1.94,.14,2.88,1.12,Z(-.08,.24,-.18));for(let c=0;c<34;c++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;r("splinter",h,.018,d,.37+t()*.57,t()*G,14729367,1.32,c)}for(let c=1;c<xo.length;c++){const h=xo[c],d=s(h.x,h.y,h.z,h.rot),p=h.d*.5,u=h.w*.5,f=c%2===0?1:-1;c%3!==1&&d("barrel",(u-.71)*f,.052,p+.96,.77+t()*.32,t()*G,11707016,1.09,c),c>1&&(c%4===1||c===3)&&d("ladder",(u-.5)*f,.032,p+1.29,.99+t()*.21,-.23,11970186,1.38),d(c%3===2?"stool":"basket",(u-.72)*-f,.074,p+1.19,1.13+t()*.24,1.07*t(),15258811),c%2===0&&d("bucket",(u-1.29)*f,.091,p+1.26,1.14,G*t(),13812654),d("broom",1.03*f,.065,p+1,.87+t()*.14,Z(-.42,.27,-.26*f),13548196),c%3===0&&d("pot",1.74*-f,.092,p+1.34,1.02,3.8*t(),12238761)}const l=s(m0.x,12,m0.z,0);for(let c=0;c<12;c++){const h=c*.541+t()*.14;l("root",T(h)*1.17,-.047,z(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],Z(.09,-h,.115*(t()-.51)),14206902,1.28,c)}for(const[c,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=c>3;for(let p=0;p<(d?6:3);p++)o(p===1?"flower":"fern",c+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*G,14218145,1.18,p)}}function U2(n){const e=ae(7441),t=x(0,1,0);function s(o,i,a,r,l){const c=pe(o,i),h=cs(o,i);if(c<Ie(o,i)-.042||h>.9||_t(As,o,i)>.23||je(o,i)>.41||ot(o,i,.47))return;const d=ei(o,i).lerp(t,r==="root"?.11:.75).normalize(),p=new Je().setFromUnitVectors(t,d).multiply(u0(e()*G)),u=.81+e()*.73,f=r==="fern"?14808493:r==="flower"?16378865:15458001;n.add(r,x(o,c-(r==="root"?.032:.026)*a,i),p,a,$(f,u),l)}for(const o of b0){const i=Js(o,1.56);for(let a=1;a<i.length;a++){const r=i[a],l=i[a-1];if(J(r.x,r.z)<19)continue;const h=Math.atan2(r.z-l.z,r.x-l.x);for(const d of[-1,1]){if(e()<.32)continue;const p=h+E*.5*d,u=_t(J0,r.x,r.z)>.27||o.name==="bamboo"||o.name==="brook",f=u||e()>.51?"fern":"flower";for(let b=0;b<(f==="fern"?2:3);b++){const g=o.width*(.96+e()*.41),m=r.x+T(p)*g+e()-.5,v=r.z+z(p)*g+e()-.5;s(m,v,(f==="fern"?.71:.85)+e()*(u?1.05:.79),f,ye(30*e()))}e()<.19&&s(r.x+T(p)*(o.width+.29),r.z+z(p)*(o.width+.29),.56+e()*.69,"root",a)}}}for(let o=0;o<9300;o++){const i=e()*260-130,a=e()*229-134;if(J(i,a)<23||ke(.11*i,.13*a)<-.14)continue;const r=_t(J0,i,a)>.16,l=r||e()>.43?"fern":e()>.28?"flower":"splinter";s(i,a,.78+e()*(r?1.27:.81),l,o)}for(const[o,i,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let r=0;r<22;r++){const l=e()*G,c=e()*2.25;s(o+T(l)*c,i+z(l)*c,a*(.84+e()*.61),r%5?"fern":"flower",r)}}const io=n=>ye(n/8);class W2{bins=new Map;ray=new Ir;local=new Ir;target=x();a=x();b=x();c=x();hit=x();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),i={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let a=io(s.min.x);a<=io(s.max.x);a++)for(let r=io(s.min.z);r<=io(s.max.z);r++){const l=a*1024+r;this.bins.has(l)||this.bins.set(l,[]),this.bins.get(l).push(i)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a:i,b:a,c:r,local:l,hit:c}=this,h=o.at(s+.21,this.target),d=io(_(e.x,h.x)),p=io(H(e.x,h.x)),u=io(_(e.z,h.z)),f=io(H(e.z,h.z)),b=++this.tick;for(let g=d;g<=p;g++)for(let m=u;m<=f;m++){const v=this.bins.get(g*1024+m);if(v)for(const w of v){if(w.stamp===b)continue;w.stamp=b;const{mesh:k,bounds:y}=w;if(_(e.y,h.y)>y.max.y||H(e.y,h.y)<y.min.y||!o.intersectsBox(y))continue;l.copy(o).applyMatrix4(w.local);const S=k.index,M=k.attributes.position,q=S?.count??M.count;for(let F=0;F<q;F+=3){if(i.fromBufferAttribute(M,S?S.getX(F):F),a.fromBufferAttribute(M,S?S.getX(F+1):F+1),r.fromBufferAttribute(M,S?S.getX(F+2):F+2),!l.intersectTriangle(i,a,r,!1,c))continue;const L=c.applyMatrix4(w.world).distanceTo(e);if(!(L<.025||L>s+.18)&&(s=H(.17,L-.172),s<=.17))return .17}}}return s}}const qs=9,en=(n,e)=>Math.floor(n/qs)*1024+Math.floor(e/qs);class ol{sight=new W2;floor=sl;terrain=pe;water=Ie;limit=(e,t)=>O(e)<=152&&t<=110&&t>=-179;support=(e,t)=>H(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,i,a){const r={x:e,z:t,y:s,hw:o*.5,hd:i*.5,c:T(a),s:z(a)},l=J(o,i)*.5;for(let c=Math.floor((e-l)/qs);c<=Math.floor((e+l)/qs);c++)for(let h=Math.floor((t-l)/qs);h<=Math.floor((t+l)/qs);h++){const d=c*1024+h;this.treads.has(d)||this.treads.set(d,[]),this.treads.get(d).push(r)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const i=this.treads.get(en(e,t));if(i)for(const a of i){if(a.y<=o||a.y>s+.32)continue;const r=e-a.x,l=t-a.z;O(r*a.c-l*a.s)<=a.hw&&O(r*a.s+l*a.c)<=a.hd&&(o=a.y)}return o};cells=new Map;add(e){const t=J(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/qs);s<=Math.floor((e.x+t)/qs);s++)for(let o=Math.floor((e.z-t)/qs);o<=Math.floor((e.z+t)/qs);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,a,r=0,l=!0){this.add({x:e,z:t,y0:s,y1:s+a,hw:o*.5,hd:i*.5,c:T(r),s:z(r),round:!1,camera:l})}disk(e,t,s,o,i,a=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:a})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,_(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+O(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,a=t-o.z;if(o.round){const u=i*i+a*a,f=o.hw+s;if(u>=f*f)return null;const b=Ze(u);return{x:b>0?i/b:1,z:b>0?a/b:0,len:f-b}}const r=i*o.c-a*o.s,l=i*o.s+a*o.c;if(O(r)>o.hw+s||O(l)>o.hd+s)return null;const c=r-C(r,-o.hw,o.hw),h=l-C(l,-o.hd,o.hd),d=Ze(c*c+h*h);if(d>s)return null;if(d>1e-5)return{x:(c*o.c+h*o.s)/d,z:(h*o.c-c*o.s)/d,len:s-d};if(o.hw-O(r)<o.hd-O(l)){const u=r<0?-1:1;return{x:o.c*u,z:-o.s*u,len:s+o.hw-O(r)}}const p=l<0?-1:1;return{x:o.s*p,z:o.c*p,len:s+o.hd-O(l)}}blocked(e,t,s,o=.37,i=1.6,a=!1){const r=this.cells.get(en(e,t));if(r){for(const l of r)if(!(a&&!l.camera||s>=l.y1||s+i<=l.y0)&&this.hit(e,t,o,l))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get(en(e.x,e.z));if(!i)break;let a=0;for(const r of i){if(e.y+.16>=r.y1||e.y+s<=r.y0)continue;const l=this.hit(e.x,e.z,t,r);l&&(e.x+=l.x*(l.len+.001),e.z+=l.z*(l.len+.001),a++)}if(!a)break}}move(e,t,s,o=.355,i=!1){const a=H(1,Math.ceil(J(t,s)/.134)),r=t/a,l=s/a,c=x();for(let h=0;h<a;h++){c.copy(e);let d=!1;for(let p=0;p<3;p++){if(p===1&&O(r)<1e-6||p===2&&O(l)<1e-6)continue;e.copy(c),p!==2&&(e.x+=r),p!==1&&(e.z+=l),this.push(e,o);const u=this.support(e.x,e.z),f=u-c.y;if(!this.limit(e.x,e.z)||f>.33||!i&&f<-.73)continue;const b=e.x-c.x,g=e.z-c.z,m=J(b,g);if(!(m<1e-6||m>H(.34,.27+O(r)+O(l)))){if(f>m*.68&&!ot(e.x,e.z,.36)){const v=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),w=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),k=(v*b+w*g)/(.58*m);if(k>1.11&&je(e.x,e.z)<.71||k>1.67||f>m*2.36+.037)continue}if(!(!i&&f<-.025&&f<-.89*m&&this.support(e.x+.36*b/m,e.z+.36*g/m)<u-.724)){(!i||f>0)&&(e.y=u),d=!0;break}}}d||e.copy(c)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,a=e.z+t.z*o,r=e.y+t.y*o;if(H(this.terrain(i,a)+.18,this.water(i,a)+.117)>r||this.blocked(i,a,r-.12,.15,.27,!0)){s=H(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const N2=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function il(n){const e=ae(19392);for(const[t,s,o,i]of N2){const a=5+Math.floor(e()*6);for(let r=0;r<a;r++){const l=r===0?o:o*(.13+e()**1.6*.48),c=G*e(),h=r===0?0:o*(.81+e()*1.5),d=t+T(c)*h,p=s+z(c)*h,u=Ie(d,p),f=r===0?i:l*P(-.36,.47,e());u<pe(d,p)+.13||je(d,p)>.04||ot(d,p,.51)||n(d,p,u,l,f)}}}function Q2(){const n=or.slice(),e=ir.slice(),t=new Float32Array(rt.length);function s(o,i,a,r,l){const c=Math.round((o-vo)/Gt),h=Math.round((i-yo)/Gt),d=Math.ceil((1.35+3.81*r)/Gt),p=h*st+c,u=or[p],f=ir[p];for(let b=h-d;b<=h+d;b++)for(let g=c-d;g<=c+d;g++){const m=b*st+g,v=vo+g*Gt-o,w=yo+b*Gt-i,k=u*v+f*w,M=(v*f-w*u+ke(o*.86+k*.47,i)*.17)/(.24+r*.85+H(0,k)*.22),q=k/(k<0?.32+r*1.31:.82+3.71*r),L=(1-j(.06,1.47,J(q,M)))*C(.74+l*.87)*j(.08,.52,r);t[m]=H(t[m],L);const A=M*L*(1.91-2.78*j(-.11,.35,q));n[m]+=f*A+u*L*.28,e[m]+=u*-A+f*L*.28}}return il(s),o=>{const i=n[o],a=e[o],r=C(J(i,a),.31,1.59);return[i/r,a/r,t[o],r]}}function K2(n,e){const t=n.terrain(),s=64,o=[];function i(l){const c=[],h=(d,p)=>p*(s+1)+d;for(let d=0;d<s;d+=l)for(let p=0;p<s;p+=l){const u=p===0||d===0||p+l===s||d+l===s,f=h(p,d),b=h(p,d+l),g=h(p+l,d+l),m=h(p+l,d);if(!u){c.push(f,b,m,b,g,m);continue}const v=h(p+l/2,d+l/2),w=(k,y,S)=>{const M=S?l:1;for(let q=0;q<M;q++)c.push(k+(y-k)*q/M,k+(y-k)*(q+1)/M,v)};w(f,b,p===0),w(b,g,d+l===s),w(g,m,p+l===s),w(m,f,d===0)}return new jr(c,1)}const a=i(2),r=i(4);for(let l=0;l<st-1;l+=s)for(let c=0;c<st-1;c+=s){const h=new ws,d=[],p=[],u=[],f=[],b=[];for(let g=0;g<=s;g++)for(let m=0;m<=s;m++){const v=(g+l)*st+m+c,w=vo+(m+c)*Gt,k=yo+(g+l)*Gt,y=At[v];d.push(w,y,k);const S=ei(w,k);u.push(S.x,S.y,S.z);let M=0;for(const A of[2,6,14,30])v<st*A||v>=At.length-st*A||(M+=C(((At[v-A]+At[v+A]+At[v-st*A]+At[v+st*A])*.25-y)/(A*.55)));let q=H(.31,1-M*.32);const F=1+ft(.08*w,.08*k)*.27;q*=F,p.push(q,q,q);const L=j(16,48,w)*j(58,2,k)*j(-80,-12,k);if(f.push(fo[v],r0[v],J0[v],C(As[v]+L*.92)),m&&g&&J(w-.25,k-.25)>1.22){const A=m+(s+1)*g,R=A-s-2;b.push(R,A-1,R+1,R+1,A-1,A)}}h.setAttribute("position",it(d,3)),h.setAttribute("normal",it(u,3)),h.setAttribute("color",it(p,3)),h.setAttribute("mask",it(f,4)),h.setIndex(b),so(h,t,e).name="Land · "+l+","+c,h.computeBoundingSphere(),b.length===s*s*6&&o.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(l,c=!1)=>{const h=c?1/0:[37,54,72,103][n.quality];for(const d of o){const p=d.at.distanceTo(l),u=p<h?d.full:p<h*1.87?a:r;d.geo.index!==u&&d.geo.setIndex(u)}}}const Y2=n=>Array.from({length:n},(e,t)=>t);function I2(n,e){const t=ae(n),o=new mh(1,e).getAttribute("position"),i=new Cs,a=1.3+t()*.82,r=t()*100,l=t()*.35-.18;for(let p=0;p<o.count;p++){const u=o.getX(p),f=o.getY(p),b=o.getZ(p),g=ft((u*2.2+f)*a+r,b*3.31-.61*f),m=1/Ze(H(.11,1-(.35+.12*X2(n))*(1-H(O(u),O(f),O(b))))),v=(.97+g*.21)*m,w=u*v+l*f,k=f*v+.055*ke(u*6,b*6),y=b*v,S=.63+.41*j(-.64,.05,k)+g*.19;i.vertex(w,k,y,u,f,16777215,S),i.idx.push(p)}const c=i.geometry(),h=c.getAttribute("normal"),d=c.getAttribute("position");for(let p=0;p<d.count;p++){const u=x(d.getX(p),d.getY(p),d.getZ(p)).normalize(),f=x(h.getX(p),h.getY(p),h.getZ(p)).lerp(u,.57).normalize();h.setXYZ(p,f.x,f.y,f.z)}return c}const X2=n=>ke(n*1.734,n*.735)*.5+.5;function $2(n,e,t,s){let o=ae(1542424557),i=ae(72635);const a=(m,v)=>P(m,v,o()),r={tips:[],ledges:[],outcrops:[]},l=ae(810),c=new Rc(92),h=m=>new Jt(1.01,1.055,1.185).multiplyScalar(m),d=(m,v,w,k,y,S,M,q,F,L=0)=>{s.add(m,x(v,w,k),Z((i()-.5)*.17,y,L),[S,M,q],h(F))},p=(m,v,w,k,y,S,M,q=!1)=>{const A=a(-.4,.4)*y,R=a(-.36,.36)*S,V=o()*G,D=$(o()>.4?16774631:14739962,a(.74,1.18)),U=o(),Q=Y2(25).map(()=>a(.82,1.2)),K=c.get(m,v).shape(o()>.42?"cliff":"crag"),I=K.start,B=a(.43,.79),W=a(2,15),X=U*.5-.25,N=W*3.92,re=C(.48+.58*ke(N,.18),.12,.94),ie=j(.12,.41,U)*j(.14,.54,re),ee=pe(m,v),le=k+_(1.91,y*.22);for(let te=0;te<=35;te++){const oe=te/35,Ae=z(oe*17+V)*.037+ke(W,oe*6.6)*.071,Fe=j(.69,.83,T((oe+V)*31.5))*.056,qe=P(1.16,B,j(.03,.96,oe))+Ae+.013*z(oe*47)+Fe;for(let ue=0;ue<=25;ue++){const ze=V+ue*G/25,Le=z(ze),Y=T(ze),ce=ft(Le*3.7+W+oe*.86,Y*3.7-oe*1.35),ge=z(5*ze+2.4*X*oe)-.51*T(ze*3+3.1*ce),Re=C(.89+.111*ke(Le*1.7+W,Y*1.4-U)+X*Le*.25,.66,.97),Be=j(Re,1.024,oe),ve=P(.984,re,Be),Se=1/Ze(1-.58*(1-H(Le*Le,Y*Y))),me=qe*Q[ue%25]*Se+.21*ce+.091*ge,we=te===35?0:H(.037,me*ve),de=(.025*ce+.008*ke(oe*7.2,ue%25))*(k-w),fe=C(ce*.19+.46+Le*X+.22*z(ze-U*6.18)),Ve=te===35?0:P(de,(fe-.74)*_(5,y*.61),j(.86,1,oe)),ht=P(w,le,oe)+Ve,hs=j(.08,.82,oe)*j(1.011,.8,oe),He=m+Le*we*y+A*oe+hs*y*.122*z(oe*6+V),Yo=v+Y*we*S+R*oe+hs*S*.21*T(oe*6+V),x0=(.66+.37*j(.05,.57,oe))*(.874+.32*ce+.12*ge);if(K.vertex(He,ht,Yo,ue/25,oe,D,x0),ue>0&&te>0){const Ct=I+te*26+ue,fi=Ct-25-2;K.quad(fi,fi+1,Ct,Ct-1)}if(ue<25&&ht>ee+7&&y>2.48&&we>.095&&te>35*.41&&te<35&&(te===34&&ie>.3&&l()<.17||te<34&&l()<.026)){const Ct=(.73+l()**1.8*2.2)*C(y*.24,.54,1.42);r.ledges.push([He-Le*Ct*.031,ht-Ct*.08,Yo-Y*Ct*.031,Ct])}}}if(o()>.16||q){const te=C(y*a(.4,.78),2.6,8);ie>.12&&r.tips.push([m+A,le-.21,v+R,te*(.44+.71*ie)])}if(y>2.4&&k>w+17){const te=pe(m,v),oe=k-te,Ae=Math.atan2(-m,-v-14)+(i()-.5)*.55,Fe=y>5.7?4:2;if(oe>8)for(let qe=0;qe<Fe;qe++){const ue=.09+.76*(qe+i()*.72)/Fe,ze=(oe*ue+te-w)/(k-w),Le=Ae+(qe%2?.49:-.53)+(i()-.5)*.47,Y=P(1.09,B*.88,ze),ce=Y*(.36+i()*.26),ge=m+A*ze+y*ce*z(Le),Re=v+R*ze+S*ce*T(Le),Be=y*Y*(1.27+i()*.49),ve=_(Be*1.81,oe*(.26+.28*i())),Se=te+ue*oe-.29*ve;if((ge+56)**2+(Re+53)**2<70||je(ge,Re)>.028||ot(ge,Re,H(1,Be*.35)))continue;const me=i()>.54?"ledge":i()>.46?"granite":"gneiss";d(me,ge,Se,Re,Le,Be,ve,S*Y,1.18+i()*.44,(i()-.5)*.23)}}q&&t.disk(m,v,_(y,S)*.79,w,k-w,!0)},u=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[m,v,w,k,y]of u){const S=5+ye(o()*4);for(let M=0;M<S;M++){const q=o()*G,F=M===0?0:a(.45,1.18),L=m+k*z(q)*F,A=v+y*T(q)*F,R=M===0?.76:a(.21,.59);je(L,A)>.1||ot(L,A,k*R+2)||[0,1,2,3,4,5,6,7].some(V=>je(L+T(V*E/4)*k*R,A+z(V*E/4)*y*R)>.17)||p(L,A,pe(L,A)-21,M?P(w,pe(L,A),a(.16,.47)):w,k*R,y*R,!0,!0)}}c.finish(n,e,"Granite needles");function f(m,v,w,k,y,S,M=0,q=!0){const F=ye(o()*4),L=$([13949150,15658468,14475750,13684943,15921895][ye(o()*5)],a(.89,1.33)),A=Z(a(-.22,.22),o()*G,a(-.19,.19));if(M===2){const R=i()>.44?"ledge":i()>.47?"granite":"gneiss",V=w<-103&&m>64?m>100?-E*.5:E*.5:0,D=Z((i()-.5)*.094,V+(i()-.5)*1.1,(i()-.5)*.143),U=H(1,_(4,Math.ceil(y/k*.566))),Q=2.24*k,K=S*1.96;for(let I=0;I<U;I++){const B=y*2/U,W=v-y+(I+.5)*B;s.add(I%2?"ledge":R,x(m,W,w),D,[Q*(.86+i()*.25),B*1.15,K],h(1.25),0,!0)}}else{const R=M?"moss":"bank",V=F+ye(i()*5);s.add(R,x(m,v,w),A,[2.07*k,2.09*y,S*2.13],L.multiplyScalar(1.33),V,!0)}if(q&&y>.46&&k>.32&&v+y>pe(m,w)+.31&&t.disk(m,w,_(k,S)*.84,v-y,y*1.9,y>1.1),y>1.9){const R=x(0,y*.61,0).applyQuaternion(A).add(x(m,v,w));ot(R.x,R.z,1.3)||r.outcrops.push([R.x,R.y,R.z])}}const b=m=>{o=ae(179233+Math.imul(31991,m)),i=ae(617+Math.imul(38567,m))};for(let m=0;m<6400;m++){b(m);const v=a(-147,149),w=a(-172,106),k=pe(v,w),y=cs(v,w),S=_t(J0,v,w);if(J(v,w)<31||je(v,w)>.05||ot(v,w,2)||y>1.95||S<.32&&y<.5&&ft(v*.071,w*.071)<.19&&o()>.059)continue;const M=(y>.8?.58:.18)+o()**2*(y>.75?2.15:.85);je(v+M,w)+je(v-M,w)+je(v,w+M)+je(v,w-M)>.14||O(k-Ie(v,w))<1.9&&S>.88&&o()>.52||f(v,k-.21*M,w,M,M*a(.49,1.37),M*a(.77,1.22),o()>.24?0:1)}for(let m=0;m<12800;m++){b(8e3+m);const v=a(-80,103),w=a(-86,77),k=pe(v,w),y=k-Ie(v,w);if(y<-1.4||y>1.3||je(v,w)>.01||ot(v,w,1))continue;const S=.1+o()**2*1.17;je(v+S,w)+je(v-S,w)+je(v,w+S)+je(v,w-S)>.22||f(v,k-.09*S,w,S,S*a(.39,.96),S*a(.68,1.35),o()<.28?1:0)}b(22e3);for(const[m,v]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const w=m===-56?7:m===0?-13:m===-61?40:13,k=m===-56?32:m===0?20:m===-61?16:29;for(const y of[-1,1])for(let S=0;S<29;S++){const M=k*(.2+o()*.91),q=a(.87,3.86),F=m+y*((m===-56?6.37:m===0?7.1:4.7)+o()*6.7+q),L=v+o()*3;ot(F,L,q+1.8)||f(F,w+M*.41,L,q,M*.66,q*a(.73,1.3),2)}}f(-86,pe(-86,43)-.274,43,3.8,2.4,3.1,1),f(-88,pe(-88,46)-.081,46,1.4,1.15,1.45,0),f(-83,pe(-83,44)-.157,44,1.6,1.16,1.34,0);for(const m of[-1,1])for(let v=0;v<34;v++){const w=a(-137,-103),k=a(1.15,3.96),y=(m===1?132:78)-m*(k*.62+a(.44,5.1));let S=pe(m===1?133.5:77,w)-a(.52,5.67);O(w+123.5)<k+2.3?S=_(S,33-k*.74):S+=a(-1.47,3.33),m===-1&&w>-124&&(S=_(S,35.9-k*.55)),!(S<16.3||je(y,w)>.025)&&f(y,9+(S-9)*.37,w,k,(S-9)*.63,k*a(.82,1.51),2,!1)}for(const[m,v,w,k,y]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const S=w-k;d("strata",m,w-S*.41-1,v-3.21,0,1.58*y,.36*S,4.4,1.19,.016);for(const M of[-1,1])for(let q=0;q<4;q++){const F=S*(.26+i()*.215),L=m+M*y*(.816+i()*.24),A=v-.73+i()*.73;d(q===0?"gneiss":q%2?"ledge":"granite",L,k+S*q*.202-F*.143,A,-M*.46,y*(.64+i()*.36),F,.58*y,1.25+i()*.18,.12*M)}}b(23102);const g=Rr.find(m=>m.name==="board").path;for(let m=21;m<g.length-10;m+=4){const v=g[m],w=g[m+1],k=Math.atan2(v.z-w.z,w.x-v.x),y=z(k),S=T(k),M=4.42+o()*1.33,q=v.x-y*M,F=v.z-S*M,L=v.y+4.75+o()*6.33,A=13.13+o()*8.16,R=3.22+o()*3.22;d(m%3?"ledge":"granite",q,L-A,F,k,R,A,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&r.ledges.push([q+y,L-.48,F+S,3.54+o()*2.17]);const V=M-1.13,D=v.y+2.91+o()*4.1,U=o()-.5;if(m%3){d("moss",v.x-V*y,D-2.7,v.z-V*S,k+.21*U,3.63,2.75,2.35,1.52,.19*U);for(let Q=0;Q<4;Q++){const K=V-1+.4*o();s.add("fern",x(v.x-K*y+S*(o()-.5)*1.74,D-.36+o()*.41,v.z-K*S-y*(o()-.5)*1.76),o()*G,.71+o(),h(1.26),Q)}}}b(24125),d("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let m=0;m<=8;m++){const v=-63.3+m*1.87,w=-51.12+o()*.78,k=29.67+o()*.98,y=2.41+o()*1.42,S=4.23+o()*5.21;d(m%2?"granite":"ledge",v,k-S,w,(o()-.5)*.28,y,S,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[m,v,w,k,y,S]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])d("gneiss",m,w-S,v,.14,k,S,y,1.61,.046),k>4.46&&r.ledges.push([m,w-.65,v+.22,2.3+o()*2.16]);return b(26600),il((m,v,w,k,y)=>{const S=.71*k;f(m,w+y-S*.84,v,k,S,k*(.68+.66*o()),o()<.56?1:0,y>.32)}),r}const Ue=13013584,pt=4276286,al=10266286,nl=[];function _2(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of nl.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),a=Math.floor(o.z+188);for(let r=Math.max(0,a-8);r<=Math.min(319,a+8);r++)for(let l=Math.max(0,i-8);l<=Math.min(319,i+8);l++){const c=(r*320+l)*2,h=(l-159.5-o.x)**2+(r-187.5-o.z)**2;h>=t[c+1]||(h<t[c]?(e.copyWithin((c+1)*4,c*4,c*4+4),t[c+1]=t[c],t[c]=h,o.toArray(e,c*4)):(t[c+1]=h,o.toArray(e,(c+1)*4)))}}const s=new Ba(e,320*2,320,Sc,jc);return s.needsUpdate=!0,s}function Wo(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s),r=o,l=a.point(0,0,0);nl.push(new Xs(l.x,l.y,l.z,o));const c=[];for(let h=0;h<=9;h++){const d=h/9*E;c.push([(.5-h/9)*.68*r,(.145+.13*z(d))*r])}a.loft(c.reverse(),"lamp",i?16764802:14170389,14,(h,d,p)=>{const u=.94+.06*T(14*d);return h.x*=u,h.z*=u,.51+.65*z(E*p/9)});for(let h=1;h<9;h++){const[,d]=c[h];a.ring(0,c[h][0],0,d,d,.007*r,"dark",14650977,12,3)}for(const h of[-1,1])a.cyl(0,h*.355*r,0,.154*r,.087*r,"dark",14136724,12),a.cyl(0,h*.39*r,0,.147*r,.014*r,"bronze",Ue,12);a.cyl(0,.56*r,0,.012*r,.34*r,"fiber",10978119,6),a.cyl(0,-.45*r,0,.02*r,.18*r,"fiber",14987361,6),a.ball(0,-.52*r,0,.042*r,.042*r,.042*r,"bronze",Ue,7),a.cyl(0,-.652*r,0,.05*r,.227*r,"fiber",12464408,7,.018*r)}function No(n,e,t,s,o=.35,i=.74,a=!1){const r=n.frame(e,t,s),l=13938566;r.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[a?.083:i-.014,o*.8],[a?.083:i-.014,.001]],"wood",l,16,(c,h,d)=>d>=6?.44:1);for(const c of[.12,.78,.9])r.cyl(0,c*i,0,o*(c<.2?.93:1-.2*(c-.68))+.01,.041,"metal",pt,16);if(r.ring(0,i,0,o*.87,o*.87,.018,"timber",l,16,4),i>.45)for(let c=0;c<14;c++){const h=G*c/14,d=(p,u)=>x(T(h)*o*p,u*i,z(h)*o*p);r.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function Go(n,e,t,s,o=1,i=!1){const a=n.frame(e,t,s),r=[[0,.17],[.07,.21],[.27,.285],[.38,.295],[.46,.254],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]];a.loft(r.map(([l,c])=>[l*o,c*o]),"bronze",i?5648678:5717294,15,(l,c,h)=>h>9?.13:.92+.12*z(2*c)),i&&(a.cyl(0,.612*o,0,.212*o,.08*o,"linen",11285018,12,.128*o),a.ring(0,.575*o,0,.177*o,.177*o,.012*o,"fiber",13474659,14,3))}function v0(n,e,t,s,o=.78,i=.65,a=.67){n.box(e,t+i/2,s,o,i,a,"wood",13153686);for(const r of[-1,1]){for(const l of[-1,1])n.box(e+r*(o*.5-.048),t+i/2,s+l*a*.5,.1,i+.04,.054,"timber");n.box(e,t+.08,s+r*a*.5,o,.103,.046,"timber",14273976),n.box(e,t+i-.08,s+r*a*.5,o,.11,.048,"timber",15326142),n.box(e+r*o/2,t+i*.54,s,.046,i*.97,a*.17,"timber")}}function tn(n,e,t,s,o,i,a,r=!0){const l=n.frame(e,s,t,a);for(const c of[-1,1]){for(const h of[-1,1])l.rod(x(c*o/2,-.13,h*.44),x(c*o/2,i+.17,-h*.055),.049,.039,"wood");l.cyl(c*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(l.rod(x(-o/2-.22,i,0),x(o/2+.22,i,0),.043,.045,"wood"),r)for(let c=0;c<3;c++){const h=o*.24,d=(c-1)*o*.3,p=[1.03,.83,1.21][c];l.patch("linen",[14602681,6651533,11032374][c],12,5,(u,f,b)=>b.set(d+(u-.5)*h,i+.05-(1-f)*p+.021*z(u*8),.07+.035*z(u*19+c)+.12*(1-f)*z(2+u*6)),h,p,(u,f)=>.87+.09*T(u*19)+.12*f)}}function la(n,e,t,s,o,i,a,r=34){n.cyl(e,t+.025,s,o,.06,"wood",12818787,20);for(let c=0;c<3;c++)n.ring(e,t+.054+c*.027,s,o+c*.012,o+c*.012,.022,"fiber",13740394,22,5);const l=ae(Math.round(e*1e3+t*100));for(let c=0;c<r;c++){const h=G*l(),d=o*Math.sqrt(l())*.92;n.ball(e+T(h)*d,t+.074+i*(1-d/o)+l()*.03,s+z(h)*d,.048,.038,.069,"plain",$(a,.72+l()*.41),5,Z(.1,l()*G,0))}}function rl(n,e,t,s=.026,o=7,i=12820592){const a=t.clone().sub(e),r=a.length(),l=n.frame(e.x,e.y,e.z,new Je().setFromUnitVectors(x(0,1,0),a.normalize()));l.cyl(0,r*.5,0,s*.85,r,"fiber",i,6);const c=H(4,Math.ceil(o*r*7));for(let h=0;h<2;h++){const d=[];for(let p=0;p<=c;p++){const u=p/c*o*r*G+h*E;d.push(x(z(u)*s*.67,p/c*r,T(u)*s*.67))}l.tube(d,s*.49,"fiber",$(i,1.03+.13*h),4)}}function Ma(n,e,t,s,o=5){const i=ae(Math.floor(382*e+12*t));for(let a=0;a<o;a++)for(let r=0;r<o-a;r++){const l=e+(r+a*.5-o*.5)*.196,c=t+.12+a*.171,h=s+.31+i()*.14;n.rod(x(l,c,s-.52),x(l,c,h),.095,.096,"bark",12556921,8),n.rod(x(l,c,h),x(l,c,h+.005),.079,.077,"wood",16768941,8)}}function cl(n,e,t,s,o){const i=n.frame(e,t,s,Z(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",Ue,8),i.box(0,.887,0,.164,.043,.044,"bronze",Ue),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const ds=(n,e,t=0,s=1)=>({...Oa[n],reach:e,drift:t,spray:s}),Dr=[{...ds(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...ds(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...ds(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...ds(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...ds(1,4.79,-.33),w:14.73,z:45.02},{...ds(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...ds(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...ds(2,4.42,.95),z:-109.62,w:11.3},{...ds(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...ds(3,5.19,-.47),z:-128.61,w:8.37},{...ds(3,3.68,1.02,.62),x:110.08,w:2.87}],Er=[1,4,7,9].map(n=>{const e=Dr[n];return new _e(e.x+e.drift,e.z+e.reach,e.bottom)}),Z2=`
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
}`,J2=vt+to+`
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
`;function e3(n){for(let e=0;e<3;e++){const t=new Cs,s=[];for(const[r,l]of Dr.entries()){const{x:c,z:h,top:d,bottom:p,w:u,drift:f,reach:b,spray:g}=l;if(e>1&&g<.5)continue;const m=Math.max(17,Math.ceil(u*5.6)),v=Math.ceil(18+(d-p)*1.03),w=Math.sqrt((d-p)*2/9.81),k=(1.02+e*.048)/w;for(let y=0;y<=v;y++)for(let S=0;S<=m;S++){const M=S/m,q=y/v,F=q*q,L=r+e*11.13,A=(M-.5)*u,R=ke(A*.65,r*.83),V=ke(A*.91+1.8*e,r+.72),D=P(d+.034,p-.88,F)+ke(A*.73,5)*.086-.064*e,U=P(M-.5,A/u,.5)*u*(1-.051*z(q*3.14)+F*.138+e*.042),Q=c+U+q*f+(.47*R+.076*z(q*13+M*6))*q,K=R*.51+.183*V,I=h+K+q*b*(.92+e*.109+.22*R+.143*V)+.133*z(A*5.4+q*5)*q,B=t.vertex(Q,D,I,M,q);s.push(L,u,k,.58+.42*g),S&&y&&t.quad(B-m-2,B-m-1,B,B-1)}}const o=t.geometry();o.setAttribute("channel",it(s,4));const i=new Te({uniforms:{...n.uniforms,uLayer:{value:e}},vertexShader:Z2,fragmentShader:J2,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0}),a=so(o,i,n.water,0);a.name="飞瀑 · "+e,a.renderOrder=1+e}t3(n)}function t3(n){const e=new Cs,t=[],s=[],o=ae(7046);for(const l of Dr){const c=Math.ceil(l.w*l.spray*49),h=l.top-l.bottom;for(let d=0;d<c;d++){const p=d%4===0,u=o(),f=G*o(),b=o(),g=(.37+o()*.97)*(.61+C(h/21)*.58),m=T(f)*g*2.78,v=z(f)*g*2+2.03,w=1.74+g*(p?3.76:5.53),k=l.x+l.drift+(o()-.5)*l.w*.913,y=l.z+l.reach*(.87+.38*o())+o()*1.51,S=e.start,M=(p?.093+.103*o():.39+.42*o())*(h<10?.24:.81);for(const[q,F]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(k,l.bottom-.091,y,q,F),t.push(p?1.12+b*1.67:.026+.083*b,u,M,p?1:0),s.push(m,w,v);e.quad(S,S+1,S+2,S+3)}}const i=e.geometry();i.setAttribute("params",it(t,4)),i.setAttribute("velocity",it(s,3));const a=new Te({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0,vertexShader:`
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
   }`,fragmentShader:vt+`
   varying vec4 v;
   varying float phase;
   void main(){
     float d=length(v.xy-.5);
     float a=(1.-smoothstep(.03,.495,d))*v.z;
     if(a<.003)discard;
     if(v.w>.5)a*=smoothstep(.19,.74,fbm2(v.xy*5.4+phase*1.65));
     gl_FragColor=vec4(vec3(.77,.947,1.16)*(.064+.85*uDay)+.19*uDirect,a);
   }`}),r=so(i,a,n.effects,0);r.name="水雾 · 回落",r.renderOrder=3,r.frustumCulled=!1}const ll=`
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
`,s3=`
${Tr}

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
`,o3=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,i3=Tr+ll+`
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
`;function a3(n){const e=n.r,t=ae(320781),s=31552,o=new Float32Array(s*4);for(let f=0;f<o.length;f++)o[f]=t();const i=new eo(2,2),a=x(),r=x(),l=x(),c=new _s(o,4);function h(f){const b=f===1,g=f===2,m=new li;m.setAttribute("position",i.attributes.position),m.setAttribute("scatter",c),m.setIndex(i.index);const v={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(b)},tick:{value:0},velocity:{value:a},leader:{value:r},viewportHeight:{value:1},tint:{value:x()}},w=new Te({vertexShader:g?i3:s3,fragmentShader:o3,uniforms:v,depthWrite:!1,transparent:!0}),k=new Ut(m,w);return k.name=b?"飞雪":g?"雨珠":"山雨",k.visible=!1,k.frustumCulled=!1,k.renderOrder=233+f,e.effects.add(k),(y,S,M)=>{if(k.visible=y>1e-4,!k.visible)return;m.instanceCount=g?[1172,2856,4932][S]:b?[8768,14532,18192][S]:[15016,24904,s][S],v.intensity.value=y,v.tick.value=M,v.viewportHeight.value=e.sceneTarget.height;const q=v.tint.value;b?q.set(1.18,1.34,1.51):q.set(.73,.929,1.155),q.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),p=h(1),u=h(2);return f=>{const b=e.air.active,g=n.zone==="surface",m=Math.min(e.quality,2);r.copy(n.position),r.y+=.98,f>1e-4&&f<.15&&l.distanceToSquared(r)<4?a.subVectors(r,l).multiplyScalar(1/f).clampLength(0,29):a.setScalar(0),l.copy(r),d(g?b.rain:0,m,b.time),p(g?b.snow:0,m,b.time),u(g?b.rain:0,m,b.time)}}const hl=`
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
}`,dl=vt+to+ll+`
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
`;function n3(n){const e=new Cs,t=new Map,s=[],o=Q2(),i=h=>{if(t.has(h))return t.get(h);const d=vo+h%st*Gt,p=yo+Math.floor(h/st)*Gt,u=e.vertex(d,rt[h],p,rt[h]-At[h],_c[h]);return s.push(...o(h)),t.set(h,u),u};for(let h=st+1;h<rt.length;h++){if(rt[h]<-100||h%st===0)continue;const d=h-1-st,p=h-1,u=h-st;Math.max(Math.abs(rt[h]-rt[d]),Math.abs(rt[h]-rt[p]),Math.abs(rt[h]-rt[u]))>4||Math.max(rt[h]-At[h],rt[d]-At[d],rt[p]-At[p],rt[u]-At[u])<-.42||e.quad(i(d),i(p),i(h),i(u))}const a=e.vertex(0,12.521,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const d=h/48*G,p=e.vertex(1.145*z(d),12.521,1.145*T(d),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(a,p-1,p)}const r={...n.uniforms,uPools:{value:Er},tNormal:{value:n.maps["gravel.nor"]}},l=new Te({uniforms:r,defines:{CURRENT:1},vertexShader:hl,fragmentShader:dl,side:ct}),c=e.geometry();c.setAttribute("streams",it(s,4)),so(c,l,n.water,0).name="Jade river",e3(n),r3(n)}function r3(n){const e=new Cs,t=[],s=ae(8676);function o(l,c,h,d,p,u){const f=e.start,b=s();for(const[g,m]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(l,c,h,g,m),t.push(d,b,p,u);e.quad(f,f+1,f+2,f+3)}for(const[l,c]of Oa.entries())for(let h=0;h<79;h++)o(c.x+(s()-.5)*c.w*1.25,c.bottom+.19,Er[l].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let l=0;l<27;l++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let l=0;l<190;l++){const c=s()*G,h=115+s()*158;o(T(c)*h,12+s()*38,z(c)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",it(t,4));const a=new Te({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:vt+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.78,.91,1.05)*(.13+.88*uDay),a);
 }`}),r=so(i,a,n.effects,0);r.frustumCulled=!1,r.renderOrder=2}const l1=(n,e)=>-.33+j(-37,7,e)*.18,Bs=n=>2.7*z((n-4)*.215)*j(2,-8,n)*j(-45,-24,n),h1=n=>Math.exp(-n*n),Po=n=>5.76+h1((n+44)/10)*8+h1((n+19)/8)*5+1.2*z(.38*n),rr=(n,e)=>O(n-Bs(e));function Rs(n,e){const t=rr(n,e),s=Po(e),o=ft(n*.26,e*.27)*.57+ke(n*.94,e*.97)*.057,i=1-j(1.9,4.91,t);let a=o+.52-j(-.35,-14.4,e)*.43-.12*j(-26,-40,e);const r=O(n-(z(e*.189)*2.4+2.81)),l=j(-56,-43,e)*j(4,-4,e),c=1-j(5.5,9.6,J(n,e+45.88)),h=1-j(2.76,6.36,J(n,e-6.31)),d=1-j(2.13,4.1,J(n-9,e+20.41));a-=l*(1-j(.3,3.17,r))*1.2,a-=j(-24,-39,e)*(1-c)*1.34,a=P(a,.044+ke(.4*n,.44*e)*.058,i*.58),a=P(a,.064+.11*ft(.28*n,.28*e),c),a=P(a,.086,d),a=P(a,.498,h);const p=P(a,H(a,.016),1-j(1.87,3.3,t)),u=j(.76,1.16,t/s);return p+(1.22+ke(n,e))*u+j(10,15,e)*3.25+j(-54,-60,e)*3.31}function c3(n,e,t){const s=new ol;s.floor=Rs,s.water=l1,s.limit=(g,m)=>m>-55.68&&m<10.87&&rr(g,m)<Po(m)-.95,s.terrain=(g,m)=>s.limit(g,m)?Rs(g,m):19;const o=ae(790772),i=new lt(0),a=new lt(0),r=new lt(0),l=new Cs,c=120,h=264;i.patch("rock",12436670,c,h,(g,m,v)=>{const w=P(-19,19,g),k=P(-61,14,m);v.set(w,Rs(w,k),k)},38,75,(g,m)=>.72+.28*ke(g*24,m*50),!0);for(let g=0;g<=h;g++)for(let m=0;m<=c;m++){const v=P(-19,19,m/c),w=P(-61,14,g/h),k=l1(v,w),y=l.vertex(v,k,w,H(0,k-Rs(v,w)),1);g&&m&&l.quad(y-c-2,y-1,y,y-c-1)}so(l.geometry(),new Te({vertexShader:hl,fragmentShader:dl,uniforms:{...n.uniforms,uPools:{value:Er},tNormal:{value:n.maps["gravel.nor"]}},side:ct}),t,0),i.patch("crag",10988996,74,177,(g,m,v)=>{const w=.02+g*E,k=P(-62,14,m),y=ft(z(w)*6+T(w)*3,k*.23)*1.2+ke(w*8,k*1.6)*.49,S=Po(k)+.64+y;v.set(Bs(k)+S*T(w),-3+(S*.71+4.7+y)*z(w),k)},37,76,(g,m)=>.53+.35*ke(g*28,m*31));for(const g of[-59,13])i.box(0,3.35,g,39,16,4,"cliff",7567752);const d=Array.from({length:4},(g,m)=>I2(m+384,2)),p=Array.from({length:4},()=>[]),u=(g,m,v,w,k,y)=>p[ye(o()*4)].push(new rs().compose(x(g,m,v),Z(.21*o(),o()*G,.316*(o()-.5)),x(w,k,y)));for(let g=0;g<485;g++){const m=o()*69-56.91,v=o()>.5?1:-1,w=Po(m),k=Bs(m)+v*(w+.35+o()),y=.41+o()**2*5.1,S=.44+o()*1.77;u(k,Rs(k,m)-.5+y*.54,m,S,y,S*(1+o()))}for(let g=0;g<634;g++){const m=o()*69-57.3,v=Bs(m)+(o()-.5)*2*Po(m),w=o()*.57+.051,k=Rs(v,m);rr(v,m)<2.9||J(v-8.9,m+20.3)<1.89||J(v,m+45)<6||u(v,k-.03,m,w,w*(.29+o()*.55),w*.9)}for(const[g,m]of p.entries()){const v=new Ko(d[g],n.material("crag",{map:"crag",scale:.12,tri:2}),m.length);m.forEach((w,k)=>{v.setMatrixAt(k,w),s.sight.add(d[g],w)}),e.add(v)}for(let g=0;g<450;g++){const m=P(-54,10,o()),v=Po(m),w=o()-.5,k=Bs(m)+w*v*1.48,y=-2+(v*.71+4.9)*Ze(1-w*w*1.83);if(J(k,m-8)<1.41)continue;const S=.21+o()**2*3.72;i.rod(x(k+.23*o(),y-S,m),x(k,y+1.24,m),.023,.266+o()*.56,"crag",11645604,6),o()<.084&&O(w)>.29&&i.rod(x(k,-.43,m),x(k+.04,S*.66,m),.32,.024,"crag",13352610,6)}for(let g=0;g<41;g++){const m=o()*61-54,v=g%2?1:-1,w=Bs(m)+v*Po(m)*(.688+o()*.139),k=Rs(w,m),y=a.frame(w,k-.11,m,o()*G);for(let S=0;S<11;S++){const M=.074+o()**2*(g%4===1?1.56:.66),q=y.frame(o()-.5,0,o()-.5,Z(o()-.5,.38*S,(o()-.5)*1.5)),F=o()<.3?3508909:3978948;q.loft([[0,M*.16],[M*.72,M*.121],[M,0]],"bright",$(F,.47+.41*o()),5,(L,A,R)=>.062+.55*R+.14*z(A*3))}}for(const[g,m,v]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const w=r.frame(Bs(g),Rs(Bs(g),g)-.32,g);for(const k of[-1,1]){const y=k*m/2,S=w.point(y,0,0);s.disk(S.x,g,.461,S.y-.4,v+.47,!0);const M=w.frame(y,0,0);M.cyl(0,.21,0,.618,.629,"slab",11513250,8),M.cyl(0,.646,0,.533,.296,"granite",9541012,8,.433),M.cyl(0,v*.51,0,.34,v-.56,"brick",8951192,10,.309),M.cyl(0,v-.32,0,.37,.31,"granite",11513248,8,.49);for(const q of[1,v-1.1,v-.776])M.ring(0,q,0,.338,.341,.033,"bronze",Ue,12,5);M.cyl(0,v-.11,0,.55,.213,"granite",10922385,8),g!==-38.56&&(Wo(M,-k*.36,v-.99,.34,.853,!0),M.rod(x(0,v-.38,0),x(-k*.47,v-.38,.38),.069,.065,"wood",13811095,7))}w.box(0,v+.06,0,m+1.75,.416,.78,"slab",11645100),w.box(0,v+.286,0,m+2.02,.19,.902,"granite",13023396),w.box(0,v+.402,0,m+2.19,.056,.944,"bronze",Ue),g<-36&&w.box(0,v-.15,.426,.93,.93,.071,"bronze",10126435,Z(0,0,E/4))}for(let g=0;g<35;g++){const m=-5-g*.779,v=Bs(m),w=Rs(v,m),k=r.frame(v,w-.121,m,.21*z(m*.25));for(const y of[-1,1])o()>.18&&k.box(y*.62,-.012,0,1.196,.349,.72,"slab",$(9146508,.71+o()*.71),Z(.066*o(),.068*o(),y*o()*.072))}const f=r.frame(0,.488,8.07);rl(f,x(0,.28,0),x(0,7.41,0),.036,5);for(let g=0;g<8;g++)f.ring(0,.035+g*.017,0,.242+g*.023,.243+g*.034,.027,"fiber",13545604,27,4);f.cyl(0,6.313,0,1.49,2.28,"brick",10723992,23,1.31,!1),f.cyl(0,6.011,0,1.404,.039,"fire",9554914,24),f.ring(0,5.193,0,1.446,1.446,.148,"slab",11446946,24,7),No(f,1.61,0,-.54,.347,.613,!0),v0(f,2.26,0,-1.23);const b=r.frame(0,.058,-50.96);b.cyl(0,.041,0,2.379,.111,"slab",14866621,16),b.ring(0,.116,0,2.171,2.171,.023,"bright",5812141,58,5);for(const g of[-1,1])for(let m=0;m<4;m++)b.box((m+2.45)*.81*g,.141-(m>1?.316:0),-1.26,.61,1.21+m*.47,.58,"slab",9077618,Z(.03,0,.05*m));return i.finish(n,e,"暗河 · 钟乳石"),a.finish(n,e,"水晶"),r.finish(n,e,"井下遗迹"),s}function pl(n,e,t,s,o){const i=e.frame(0,0,0,0,0),a=s/2,r=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*r,.046,s+.078,.048,.097,"dark",13940888),e.box(d*a,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,d*(r-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(d*(a-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const p of[-1,1]){const u=i.frame(d*(a-.027),p*(r-.026),.091);u.box(0,0,0,.104,.106,.022,"steel",7889473),u.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),u.box(0,-p*.044,-.004,.064,.127,.021,"steel",10323539);for(const f of[0,.112])u.ball(-d*f,0,.012,.014,.014,.011,"glint",Ue,6)}}if(typeof document>"u")return;const l="匾 · "+t;if(!n.maps[l]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*o/s);const p=d.getContext("2d"),u=d.width,f=d.height,b=new gh(d);b.colorSpace=Mr,b.anisotropy=8;const g=()=>{p.globalCompositeOperation="source-over",p.fillStyle="#2b2116",p.fillRect(0,0,u,f),p.save(),p.globalAlpha=.49,p.translate(0,f),p.rotate(-E/2),p.drawImage(n.maps.wood.image,0,0,f,u),p.restore();const m=ae(772319),v=p.createLinearGradient(0,0,0,f);v.addColorStop(0,"#ffd985"),v.addColorStop(.33,"#c39a62"),v.addColorStop(.55,"#ffdd99"),v.addColorStop(1,"#a77942"),p.textBaseline="middle",p.textAlign="center";const w=u*.82/t.length;p.font=Math.min(w*.98,f*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[k,y]of[...t].entries()){const S=.09*u+(k+.5)*w,M=f*(.52+.024*m());p.lineWidth=10,p.strokeStyle="#241507",p.strokeText(y,S+2,M+3),p.fillStyle=v,p.fillText(y,S,M)}p.lineWidth=3.1,p.strokeStyle="#c59c5a";for(const k of[-1,1])p.save(),p.translate(k>0?u*.937:u*.063,f*.5),p.rotate(E/4),p.strokeRect(-f*.044,-f*.044,f*.088,f*.088),p.fillRect(-f*.018,-f*.018,f*.036,f*.036),p.restore();for(let k=0;k<25639;k++)p.fillStyle=m()<.56?"#170c0644":"#c7974d1d",p.fillRect(m()*u,m()*f,m()**4*14+.5,m()*2);b.needsUpdate=!0};g(),document.fonts.load("176px Shan",t).then(g).catch(()=>{}),n.maps[l]=b,n.maps[l+".nor"]=n.maps["wood.nor"],Xn[l]={map:l,normal:.28,gloss:.22,brightness:1.72}}const c=a-.022,h=r-.021;i.panel(x(-c,-h,.06),x(c,-h,.06),x(c,h,.06),x(-c,h,.06),l,16777215,1,1)}const ns=x(-.038,-.086,.006),ul=x(.038,-.086,.006),vs=["L","R"],es=n=>n==="L"?-1:1,l3={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27};class h3{constructor(e){this.role=e,this.hero=e==="hero",this.woman=["guide","vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||e==="stranger",this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,Z(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0);for(const t of vs){const s=es(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),(this.hero||e==="smith")&&this.joint("cap"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*(this.hero||e==="smith"?.188:this.woman?.182:.203),.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new Cs;surfaces=[];indices=[];weights=[];hero;woman;masked;old;loose;joint(e,t,s,o,i,a=0){const r=t?this.joints.get(t):null,l=x(s,o,i),c=u0(a),h=r?l.clone().applyQuaternion(r.world).add(r.pos):l.clone(),d=r?r.world.clone().multiply(c):c.clone(),p={id:e,parent:t,at:l,rot:c,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,p)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),a=new lt(0);t(a);const r=x();for(const{s:l,key:c}of a.buckets.values()){const h=this.geo.start,d=l3[c];if(d===void 0)throw Error("未知角色材质 "+c);for(let p=0;p<l.p.length;p+=3){r.fromArray(l.p,p);const u=s?.(r);let f=i,b=0;u&&(f=this.ids.get(u[0]),b=C(u[1])),this.indices.push(i,f,0,0),this.weights.push(1-b,b,0,0),r.applyQuaternion(o.world).add(o.pos),this.geo.p.push(r.x,r.y,r.z),this.geo.c.push(l.c[p],l.c[p+1],l.c[p+2]),this.surfaces.push(d)}for(const p of l.uv)this.geo.uv.push(p);for(const p of l.idx)this.geo.idx.push(h+p)}}finish(){const e=this.geo.geometry();if(this.morphs.size){const t=new Float32Array(this.geo.start*4);for(const[s,o]of this.morphs)t.set(o,s*4);e.setAttribute("gesture",it(t,4))}return e.setAttribute("surface",it(this.surfaces,1)),e.setAttribute("skinIndex",new jr(this.indices,4)),e.setAttribute("skinWeight",it(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const fl=`attribute float surface; varying float vSurface,vKnuckle; varying vec3 vBind;
`+X0.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;"),d3=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+fl.replace("vec3 transformed=position;",`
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
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),p3=vt+to+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire;
uniform vec4 uGear,uFace;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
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
 if(vSurface>26.5){
   float open=smoothstep(.03,.62,uSpeak+.32*uMuscle.x);
   c*=mix(.12,.76,open)*(.34+.66*(1.-smoothstep(.005,.029,abs(vBind.x))));
   gloss=.027;
 }else if(vSurface>24.5&&vSurface<25.5){
   c*=.69;gloss=.033;
 }else if(vSurface>23.5){
   float wave=uv.x*94.+.88*sin(uv.y*12.+uv.x*3.);
   float strand=.86+.198*sin(wave)+.144*cos(wave*1.29);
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
   float edge=pow(sat(1.-(F-.24)*(F-.24)),37.);
   float filament=mix(.765,strand,aa)*sat(dot(gn,L)+.39);
   c+=vec3(.015,.014,.014)*streak*filament;
   c+=vec3(.014,.012,.011)*edge*filament*(.58+.36*noise2(uv*vec2(43.,8.)));
   gloss=.023;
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
   float brow=1.-smoothstep(.017,.061,abs(loc.y-.684));
   float inner=1.-smoothstep(.05,.186,dx);
   if(uIndex==0.)expr.y+=brow*(.0036-.0113*inner+.007*strain);
   expr.y+=brow*(.014*min(.0,uFace.x)*-.78*inner-.014*max(.0,uFace.z));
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
   c=mix(c,sampleColor*vec3(.823,.825,.837),mask);
   if(uIndex==1.)c*=vec3(.88,.864,.819);
   if(vSurface<10.5){
      if(uIndex==0.&&loc.y>.722){
         // Furrows fan outward from the part. Their roots follow the head
         // in bind space, with finer strokes fading at gameplay distance.
         float x=vBind.x,y=(loc.y-.624)/3.91+.064;
         float fall=smoothstep(.026,.061,abs(x));
         float slope=x-(y-.122)*x*7.2+.0011*sin(y*219.+x*99.);
         float bands=noise2(vec2(slope*187.,y*23.));
         float fiber=noise2(vec2(slope*1880.,y*93.));
         float roots=y-.004+.016*fall+.0031*cos(x*122.)+.00241*sin(x*282.);
         roots+=.007*(bands-.5)+.009*(fiber-.5);
         float fuzz=smoothstep(.108,.131,roots)*smoothstep(.056,.082,-vBind.z);
         float wisp=pow(smoothstep(.101,.132,roots),4.)*fiber*smoothstep(.049,.078,-vBind.z);
         c=mix(c,vec3(.014,.011,.011)*(.64+.64*fiber),min(1.,fuzz*.954+wisp*.45));
      }
      float mouth=1.-smoothstep(.015,.023,abs(vBind.x));
      mouth*=1.-smoothstep(.013,.045,abs(loc.y-.34));
      float inside=mouth*smoothstep(-.109,-.104,vBind.z-23.7*vBind.x*vBind.x);
      c=mix(c,vec3(.019,.002,.003),inside);
   }
   n=normalize(mix(gn,woven,.066));gloss=.102;
   if(vSurface>10.5){
      // Cornea, limbal ring, iris fibres and a catchlight move as one.
      vec2 q=(vec2((loc.x-.512)-sign(loc.x-.512)*.129,loc.y-.623)-uFocus)/.02534;
      float pupil=length(q);
      float a=atan(q.y,q.x);
      float fibres=.78+.15*sin(a*53.+pupil*5.)+.12*cos(a*24.-pupil*8.);
      vec3 iris=mix(vec3(.008,.003,.002),vec3(.070,.029,.013)*fibres,smoothstep(.32,.52,pupil));
      iris*=1.-.77*smoothstep(.66,.96,pupil);
      vec3 white=vec3(.369,.309,.269)*(.19+.591*(1.-smoothstep(.024,.078,abs(rel.x))));
      vec3 eye=mix(iris,white,smoothstep(.94,1.06,pupil));
      eye*=.88-.69*smoothstep(-.006,.014,rel.y);
      eye+=vec3(1.36,1.19,1.)*(1.-smoothstep(.036,.202,length(q-vec2(-.27,.29))));
      eye+=vec3(.21,.19,.17)*(1.-smoothstep(.0,.145,length(q-vec2(.35,.27))));
      c=mix(c,eye,isEye*(1.-smoothstep(.39,.96,uBlink))*.892);
      gloss=.018+.029*(1.-uBlink);
   }
 }else{
   vec2 whorl=vBind.xy*394.+vBind.z*vec2(173.,292.);
   c*=.87+.12*noise2(whorl)+.046*noise2(whorl*2.63);
   n=normalize(mix(gn,woven,.106));gloss=.111;
   if(uv.x>4.){
      float joint=smoothstep(.09,1.47,vKnuckle);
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
`;function u3(n,e,t,s,o){const i=new Te({uniforms:{...n.uniforms,tCloth:{value:n.maps.cloth},tGrain:{value:n.maps["cloth.nor"]},tHide:{value:n.maps.wood},tHideN:{value:n.maps["wood.nor"]},tFace:{value:n.maps.faces||n.maps.lime},tWeave:{value:n.maps.homespun},tAttire:{value:n.maps.clothkit},uGear:{value:new Xs(0,0,0,0)},uKnot:{value:x()},tDeform:{value:ph},uFace:{value:new Xs(0,0,0,0)},uGrasp:{value:new Ht},uFocus:{value:new Ht},uMuscle:{value:x()},uWisps:{value:x()},uSeal:{value:0},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?d3:fl,fragmentShader:p3,vertexColors:!0,side:ct,name:"人物 · "+o}),a=new bh(t.g,i);a.name=o;const r={};for(const{id:l,parent:c,at:h,rot:d}of t.bones){const p=new vh;p.name=l,p.position.copy(h),p.quaternion.copy(d),p.rotation.order="YXZ",r[l]=p,c?r[c].add(p):a.add(p)}return a.bind(new yh(Object.values(r))),a.boundingSphere=new Ha(x(0,.91,0),2.64),a.layers.enable(1),e.add(a),{model:a,bones:r,mat:i}}const Ai=xo.find(n=>n.type===3),Vr=new lt().frame(Ai.x,Ai.y,Ai.z,Ai.rot).frame(2.47,0,4.02,.24),ml=Z(.081),gl=Vr.point(.016,1.1295,0),d1=Vr.point(-.232,1.114,0),sn=Vr.point(-.671,1.131,.367),f3=x(0,-.151,-.362).applyQuaternion(ml).add(ns);function m3(n){const e=new lt,t=e.frame(ns.x,ns.y,ns.z,ml),s=5392705,o=8419702;t.rod(x(0,0,.156),x(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(x(0,0,-.232),x(0,0,-.333),.024,.032,"metal",s,10);for(let a=0;a<11;a++){const r=-.139+a*.026;t.rod(x(0,0,r),x(0,0,r+.025),.0215,.0201,"dark",$(14067325,1+.13*T(a*4)),9)}t.rod(x(0,0,.125),x(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(x(0,0,-.081),x(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(n.r,n.b.handR,"林家锻锤")}function g3(n){const e=x(-.232,1.114,0),t=x(-.439,.017,.367),s=x(t.z,0,-t.x).normalize();for(const i of[1,-1]){const a=(r,l,c)=>e.clone().addScaledVector(t,r).addScaledVector(s,i*l).add(x(0,i*c,0));n.tube([a(0,0,.017),a(.095,.009,.027),a(.17,0,.015),a(.225,0,.005),a(.41,-.026,0),a(.83,-.017,0),a(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);n.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const ko=()=>x(),y0=()=>new Je,Mo=ko(),on=ko(),ja=ko(),an=ko(),qa=ko(),j0=ko(),p1=ko(),nn=ko(),Li=y0(),rn=y0(),u1=y0(),f1=y0(),cn=y0(),m1=y0();function g1(n,e,t,s,o,i){const a=n.b,r=e?a.upperR:a.upperL,l=e?a.foreR:a.foreL,c=e?a.handR:a.handL,h=e?1:-1;f1.copy(a.hip.quaternion).multiply(a.body.quaternion),m1.copy(f1).invert(),on.copy(t).sub(a.hip.position).applyQuaternion(cn.copy(a.hip.quaternion).invert()).sub(a.body.position).applyQuaternion(cn.copy(a.body.quaternion).invert()).sub(r.position);const d=l.position.length(),p=c.position.length(),u=C(on.length(),.071,d+p-1e-5);j0.copy(on).normalize(),an.set(h*(.84-i*.43),-.81+i*.31,.99-i*.6),p1.copy(an).addScaledVector(j0,-j0.dot(an)).normalize();const f=(u*u+d*d-p*p)/(2*u);nn.copy(j0).multiplyScalar(f).addScaledVector(p1,Ze(H(0,d*d-f*f))),ja.copy(j0).multiplyScalar(u).sub(nn),Li.setFromUnitVectors(qa.copy(l.position).normalize(),nn.normalize()),rn.setFromUnitVectors(qa.copy(c.position).normalize(),ja.normalize().applyQuaternion(cn.copy(Li).invert())),u1.copy(Li).multiply(rn).invert().multiply(m1).multiply(s),r.quaternion.slerp(Li,o),l.quaternion.slerp(rn,o),c.quaternion.slerp(u1,o)}const ha=.48;function bl(n){const e=C((n-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-j(0,.214,n))+t*(1-.62*j(.523,1,n))}function b3(n){const e=n.phase,t=n.workWeight,s=bl(e),o=C((e-.283)/(ha-.283)),i=.091*z(E*C((e-.48)/.117)),a=.49*(1-j(0,.247,e)),r=1-o*o+i+j(.563,1,e)*.51-a,l=.101*z(E*r),c=n.b;n.model.updateWorldMatrix(!0,!1);const h=Z(r*1.343-.081,.032*s-.135*r,l),d=n.model.worldToLocal(gl.clone());Mo.copy(d).sub(qa.copy(f3).applyQuaternion(Z(-.081,.032*s)));const p=ja.set(.283,1.685,-.327);Mo.lerp(p,r),Mo.z-=.162*z(E*r),Mo.x+=.041*z(E*r),g1(n,!0,Mo,h,t,r);const u=Math.atan2(sn.x-d1.x,sn.z-d1.z)+n.yaw,f=Z(-.031,u,.13);Mo.copy(n.model.worldToLocal(ja.copy(sn))).sub(qa.copy(ul).applyQuaternion(f)),g1(n,!1,Mo,f,t,0);const b=n.mat.uniforms;b.uGrasp.value.set(.994,P(.18,.917,t)),b.uMuscle.value.set(t*(.18+.48*s),1-c.foreR.quaternion.w**6,1-c.foreL.quaternion.w**6),b.uFocus.value.set(.0044*t,-.008*t)}const v3=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,y3=`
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
}`;function x3(n,e){if(!n.effects)return;const t=ae(216),s=new Sr(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=hi,s.format=ci,s.minFilter=s.magFilter=g0,s.needsUpdate=!0;const o=new Ut(new xh(1.62,.752,.7),new Te({vertexShader:v3,fragmentShader:y3,uniforms:{plume:{value:s},uTime:n.uniforms.uTime,uQuality:n.uniforms.uQuality,uCave:n.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,n.effects.add(o)}const w3=3880497,bs=13019778,ti=15983805;function Ws(n,e,t,s,o=.019,i=7762024){n.rod(x(e,t,s-.017),x(e,t,s+.009),o*1.26,o,"steel",i,7)}function b1(n,e,t=.8){for(const s of[-1,1]){const o=[x(s*.08*t,e*.793,0),x(s*.063*t,e*.344,0),x(-s*.008,0,s*.009),x(-s*.042*t,-e*.128,s*.009),x(-s*.035*t,-e*.187,0),x(-s*.018*t,-e*.246,0)];n.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}Ws(n,0,0,.018,.017,Ue)}function v1(n,e){n.rod(x(0,e*.83,0),x(0,-.073,0),.022,.019,"aged",11895367),n.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])n.box(t*.097,0,0,.022,.079,.073,"glint",7829624);Ws(n,0,0,.036,.012,8415299)}function k3(n){const e=n.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",bs);e.box(0,.74,0,1.31,.072,.711,"wood",ti),e.box(0,.647,.26,1.106,.111,.048,"aged",bs);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(x(-.162,.099,.02+o*.008),x(.151,.099,.034+o*.008),.005,.003,"wood",ti,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}Go(e,0,.78,-.146,.319)}function y1(n,e,t,s,o){const i=n.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",ti,16),i.cyl(0,.419,0,.201,.043,"timber",bs,14);for(let a=0;a<3;a++){const r=a*G/3,l=(c,h)=>x(c*T(r),h,c*z(r));i.rod(l(.214,0),l(.14,.461),.028,.032,"aged",ti,7),i.rod(l(.186,.19),l(-.052,.19),.014,.016,"timber",bs,6)}}function ln(n,e,t,s,o,i){const a=ae(4321+Math.round(10381*e)),r=n.frame(e,t,s);r.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(l,c)=>(l.y+=.009*z(c*6),.74+.23*T(c*19)));for(let l=0;l<17;l++){const c=l*G/17;r.rod(x(T(c)*o*.797,0,z(c)*o*.797),x(T(c)*o,i,z(c)*o),.012,.009,"wood",16767621,4)}for(const l of[.08,.33,.747,.95,1]){const c=o*(.821+.185*l);r.ring(0,i*l,0,c,c,.014,"fiber",10384964,20,4)}r.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let l=0;l<41;l++){const c=a()*G,h=Math.sqrt(a())*o*.829,d=o*(.194+a()*.132);r.box(h*z(c),i+.09-.19*h/o+.092*a(),h*T(c),d,d*.72,d*.93,"coal",$(6773850,.46+.85*a()),Z(a(),a()*3.14,a()))}}function z3(n){const e=n.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])Ws(t,s*.562,.25+.153*o,.303,.013)}t.rod(x(-.72,.26,.016),x(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(x(-1.2,.107,.016),x(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(x(.72,.178,.04),x(1.74,.131,.381),.097,.078,"steel",w3),t.rod(x(.83,.178,.076),x(.96,.171,.117),.104,.098,"glint",pt),t.rod(x(-.471,.49,.243),x(.571,.505,-.241),.033,.019,"steel",6905942)}function S3(n,e){const t=n.frame(3.14,.16,.46),s=ae(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const a=i*E/o+.003,r=(i+1)*E/o-.003,l=1.537+.044*s(),c=(b,g,m)=>x(g*T(b),1.019+z(b)*g*.847,m),h=.797,d=1.19+.071*s(),p=$(13149059,.62+s()*.51),u=[c(a,h,l),c(a,d,l),c(r,d,l),c(r,h,l)],f=u.map(b=>x(b.x,b.y,.75));t.panel(u[0],u[1],u[2],u[3],"soot",p);for(let b=0;b<4;b++){const g=(b+1)%4;t.panel(u[g],u[b],f[b],f[g],"soot",$(p,b===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let a=0;a<18;a++){const r=(a-8.5)*.092+(s()-.5)*.044,l=1.06+.139*i+(s()-.5)*.092,c=.08+.09*s(),h=s()*(1-.513*O(r)),d=h>.61?16745735:h>.443?15813131:6819840;i<3&&t.ball(r,1.045+s()*.069,l,c,.066+s()*.088,c*.72,h>.41?"fire":"light",d,5),(i>1||s()>.49)&&t.box(r,1.035+s()*.117,l+.087,c,c*.86,c*.917,"coal",$(8877162,.27+.85*s()),Z(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)Ws(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",pt),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",pt);for(let a=0;a<3;a++)t.box(i*(1.036+.021*s()),.154+.294*a,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const a=1.49-.018*i,r=2.38+i*.31;for(let l=0;l<2;l++){const c=l===0?1:-1;for(let h=0;h<3;h++){const d=a/3-.011,p=(h-1)*a/3,u=i<4?"soot":"slab",f=$(13088670,.71+s()*.46);t.box(p,r,-.413+(a*.45+s()*.04)*c,d,.297,.219,u,f,Z((s()-.5)*.043,0,(s()-.5)*.047)),t.box((a*.43+s()*.033)*c,r,-.413+p*.76,.179,.293,d*.76,u,$(f,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),x3(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function M3(n,e){const t=n.frame(0,0,-2.51),s=ae(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const c of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(c,1.641,0,.148,3,.186,"aged",bs),t.box(c,.296,0,.211,.31,.254,"soot",al),t.box(c,2.88,0,.34,.11,.377,"timber");for(const c of[.74,1.05,2.73,2.984])t.box(0,c,.012,10.28,.101,.137,"aged",bs);for(const c of[-4.43,-2.97,.43]){const h=t.frame(c,0,.134),d=c===-4.43?.81:c<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const p of[-1,1])h.box(0,1.83+p*.764,.091,d+.16,.079,.114,"aged",ti),h.box(p*d*.5,1.83,.081,.061,1.513,.091,"aged");if(c!==-4.43){for(let p=-4;p<=4;p++){const u=h.frame(p*d*.094,0,.138,Z(0,0,(s()-.5)*.097));s()>.42?b1(u.frame(0,1.89,0,Z(0,0,E+(s()-.5)*.06)),.69+.42*s()):v1(u.frame(0,2.194,.037,Z(0,0,E)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const o=n.frame(0,0,0,0,0);for(const c of[-4.95,-1.67,1.72,4.97]){o.box(c,3.146,.05,.169,.19,6.827,"aged",bs),o.beam(x(c,2.457,2.995),x(c,3.121,2.27),.141,.157,"aged",bs);for(const h of[2.38,2.57,2.92])Ws(o,c,h,3.142,.023)}for(let c=-1;c<=1;c++)o.box(0,3.22,c*1.671,10.36,.206,.173,"timber",12820342);const i=n.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",bs);for(const c of[.187,1.113,2.797,2.98])i.box(0,c,.127,4.11,.119,.128,"aged");for(const c of[-1.978,1.983,-1.065,1.231])i.box(c,1.62,.086,.137,3.028,.173,"aged",bs);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let c=0;c<16;c++){const h=-.945+c*.137;i.box(h,1.83,.203,.089,1.263,.076,"aged",$(bs,.74+s()*.273)),Ws(i,h,2.31,.25,.007)}const a=i.frame(.071,2.489,.215,Z(-.157,0,.012));a.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),a.box(0,-.264,.097,2.421,.042,.091,"timber");for(let c=-1;c<=1;c++)a.box(c*.966,-.107,.121,.077,.333,.031,"steel",pt),Ws(a,c*.966,-.048,.143,.014);for(const c of[-1,1])n.frame(-3.031+c*1.89,.148,1.18).beam(x(0,.226,.012),x(-c*.43,.843,.037),.096,.087,"aged");const r=n.frame(-2.86,1.15,1.18);b1(r.frame(-1.379,.041,.14,Z(E*.48,.537,-.17)),.732),v1(r.frame(1.143,.046,.223,Z(E*.5,1.976,0)),.501);for(let c=0;c<4;c++)r.box(1.442,.047+c*.081,-.205,.531,.08,.104,"steel",$(6648450,.74+.113*c),Z(0,-.16+.052*c,0));for(const c of[-1,1])r.box(c*.722,.369,-.365,.073,.84,.091,"aged",13741186),Ws(r,c*.722,.711,-.29,.013);ln(n,-4.82,.156,1.73,.316,.551),ln(n,-3.272,.139,2.912,.294,.594),ln(n,-4.038,.139,2.858,.24,.487),v0(n,-.39,.147,-1.117,.812,.718,.671),z3(n),k3(n),y1(n,-1.435,.147,2.48,.48),y1(n,1.307,.143,-.334,-.32);const l=n.frame(4.732,.18,1.191,.13);for(let c=0;c<5;c++){const h=.159*(c-2),d=1.51+.51*s();l.rod(x(h,.014,.612),x(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),l.rod(x(h*.51,.14+d,-.673),x(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const c of[-1,1])n.frame(-2.748+c*1.94,2.049,.352).beam(x(0,.813,0),x(-c*.46,1.057,.56),.091,.101,"aged");for(const c of[-1,1])n.box(.765*c,2.926,3.216,.064,.579,.055,"steel",pt),Ws(n,.765*c,3.06,3.25,.024);pl(e,n.frame(0,2.815,3.337,Z(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function Ta(n,e,t,s,o,i=1,a=.22){const r=ae(Math.round(e*3881+t*73)),l=Math.round(e/(i?.218:.289)),c=Math.ceil(t*1.7),h=e/2,d=(f,b,g)=>{const m=Math.pow(O(f),4.3),v=(h-a*h*b*b)*f,w=g*t*.5*(1-b),k=o*(.47*b+.53*b*b)+m*(.22+.44*(1-b)**3)*Math.min(e*.153,1.19);return x(v,s+k,w)},p=(f,b,g)=>d(f,b,g);for(const f of[1,-1]){n.frame(0,0,0,0).patch("roof",14409439,l,c,(k,y,S)=>S.copy(p(k*2-1,y,f)),e,t*.63,(k,y)=>.69+y*.14,f<0);const g=(k,y)=>p(k*2-1,y,f);n.patch("dark",16765872,20,6,(k,y,S)=>{S.copy(g(k,y)),S.y-=.115},e,t*.63,void 0,f>0);const m=[],v=[];for(let k=0;k<=l;k++){const y=k/l*2-1;m.push(p(y,0,f).add(x(0,-.125,0))),v.push(p(y,0,f).add(x(0,-.045,f*.027)))}n.tube(m,.099,"timber",14860695,6),n.tube(v,.073,"slab",5660778,6);const w=n.frame(0,0,0,0,0);for(let k=0;k<=l;k++){const y=k/l*2-1,S=k===0||k===l,M=S?.115:.061,q=$(S?7040623:6316645,.71+.55*r()),F=[],L=i?12:6,A=r()-.5;for(let V=0;V<=L;V++)F.push(p(y,V/L,f).add(x(.008*z(A*5+V*2),M*(.34+.199*A),.014*A)));const R=F[0].clone().add(x(.012*A,.007,f*(.141+.057*A)));if(F.unshift(R),w.tube(F,F.map((V,D)=>M*(D===0?1.12:D%2?.937:1.045)),S?"slab":"cap",q,i?7:5),i){const V=R.clone().add(x(0,0,f*.035));w.rod(R,V,M*1.14,M*1.17,"cap",q,9),w.rod(V,V.clone().add(x(0,0,f*.008)),M*.86,M*.86,"plain",$(4144957,.67+.46*r()),8);const D=V.clone().add(x(0,0,f*.016));if(w.rod(V,D,M*.374,M*.339,"cap",9602677,6),k>0){const U=p(y-1/l,0,f),Q=[];for(let K=0;K<=4;K++){const I=E*K/4;Q.push(U.clone().add(x(-.087*T(I),.008-.044*z(I),f*(.125+.03*A))))}w.tube(Q,.014,"cap",$(7565676,.91+r()*.27),4)}}if(k%2===0){const V=p(y,0,f).add(x(0,-.191,-f*.038)),D=p(y,.46,f).add(x(0,-.192,0));w.rod(V,D,.057,.066,"wood",16041620,6)}}for(const k of[-1,1]){const y=[p(k,.28,f),p(k,.11,f),p(k,0,f),p(k,0,f).add(x(.096*k,.16,f*.14))];n.tube(y,[.117,.135,.15,.028],"slab",5858160,8),n.tube(y.map(S=>S.add(x(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const f=n.frame(0,0,0,0,0);for(const b of[-1,1]){const g=[];for(let m=0;m<=l;m+=2){const v=p(m/l*2-1,.028,b);g.push(v.clone().add(x(0,-.233,0)));const w=v.clone().add(x(0,-.21,-b*.26)),k=v.clone().add(x(0,-.217,b*.108));f.rod(w,k,.058,.063,"aged",16637370,6),f.rod(k,k.clone().add(x(0,0,.019*b)),.05,.05,"timber",12031593,6)}f.tube(g,.045,"aged",16237464,5)}}const u=[];for(let f=0;f<=22;f++)u.push(p(f/11-1,1,1).add(x(0,.092,0)));n.tube(u,.143,"slab",4805726,8),n.tube(u.map(f=>f.clone().add(x(0,.116,0))),.06,"slab",9147546,7);for(const f of[-1,1]){const b=p(f,1,1);n.tube([b.clone().add(x(-.33*f,.099,0)),b.clone().add(x(0,.14,0)),b.clone().add(x(.25*f,.38,0)),b.clone().add(x(.3*f,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function Ci(n,e,t,s,o,i,a,r){const l=n.frame(e,t,s);l.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),l.box(0,0,.085,o,i,.033,a?"paper":"plain",a?14258253:4536878);const c=r===0?16768951:14394226;for(const p of[-1,1])l.box(0,p*i*.5,.13,o+.27,.084,.15,"wood",c),l.box(p*o*.5,0,.12,.092,i,.126,"timber",c);const h=l.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(o/.38));for(let p=1;p<d;p++){const u=o*(p/d-.5);h.box(u,0,.133,p===d/2?.068:.032,i,.051,"wood",c)}for(const p of[-.35,-.22,.22,.35])h.box(0,i*p,.128,o,.029,.05,"wood",c);if(r===1&&o>1.2)for(const p of[-1,1])h.box(p*o*.24,0,.146,.33,.33,.018,"timber",16242859,Z(0,0,E*.25))}function j3(n,e,t,s){n.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const a=n.frame(i*.81,e,t+.09,0);a.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),a.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let r=1;r<=4;r++)a.box(-i*(.13+.107*r),1.74,.1,.045,.84,.065,"wood",o);for(const r of[.2,1.21,2.28])a.box(-i*.398,r,.077,.812,.1,.079,"wood",o);a.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),a.cyl(-i*.62,1.13,.16,.058,.08,"bronze",Ue),a.frame(-i*.62,1.078,.185,Z(E/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Ue,10,4),n.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}n.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),n.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function Hr(n,e,t,s,o){const i=n.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(x(0,-.68,.015),x(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const a of[-1,1])i.rod(x(0,-.43,.03),x(a*.43,.065,.06),.044,.074,"wood",15056273,6)}function x1(n,e,t,s,o,i,a){const r=t/2,l=r+.8,c=o===2?.82:1,h=e>8.4?4:3;n.box(0,s+1.39,0,e,2.76,t,"plaster",$(16774620,c)),n.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),n.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let u=0;u<h+1;u++){const f=(u/h-.5)*e;for(const b of[-1,1])n.box(f,s+1.43,b*r,.16,2.86,.17,"timber")}const d=e*.295;i?Ci(n,0,s+1.46,r+.065,e*.25,1.6,!1,1):j3(n,s,r+.027);for(const u of[-1,1]){Ci(n,d*u,s+1.56,r+.006,e*.22,1.24,u>0||o===1,o);const f=n.frame(u*(e*.5+.01),s,0,u*E/2);f.box(0,1.38,0,.176,2.76,.15,"dark"),f.box(0,2.63,.035,t,.14,.13,"timber"),Ci(f,-t*.23,1.56,.01,t*.26,1.02,!1,0),n.box(e*.34*u,s+1.38,-r,.12,2.76,.17,"dark")}Ci(n.frame(0,0,0,E),0,s+1.57,r+.02,e*.29,1.15,!1,0),n.box(0,s+2.56,r+.06,e+.29,.18,.214,"dark"),n.box(0,s+2.68,-r,e+.35,.23,.28,"timber"),n.box(0,s+2.69,l,e+.34,.23,.235,"timber"),n.box(0,s+2.83,l,e+.49,.073,.294,"wood",14793095);const p=[-e*.49,-e*.157,e*.157,e*.49];for(const u of p)n.cyl(u,s+1.35,l,.113,2.76,"timber",16113605,10,.105),n.cyl(u,s+.14,l,.178,.31,"slab",13025453,8,.165),n.cyl(u,s+.36,l,.132,.114,"metal",pt,8),a&&Hr(n,u,s+2.62,l,1);if(i===1){n.box(0,s-.1,l-.38,e+.34,.212,1.33,"board");for(const u of[.21,.87])n.box(0,s+u,l-.04,e+.12,.082,.118,"wood");for(let u=0;u<e/.36;u++)n.box(-e/2+.18+u*.36,s+.551,l-.04,.039,.63,.054,"timber")}if(a||i===0)for(const u of[-1,1])Wo(n,u*(e*.15+.33),s+2.14,l+.043,.6,o===1)}function vl(n,e,t,s,o,i){const a=e*.5,r=t*.5;for(const l of[-1,1]){const c=(h,d)=>{const p=(1-Math.abs(h))*d;return x(l*a*(1-i*p*p),s+o*(.36*p+.61*p*p)+.01,h*r)};n.patch("dark",16311238,12,3,(h,d,p)=>p.copy(c(h*1.999-.999,d)),t,o,void 0,l===1);for(const h of[-1,1]){const d=Array.from({length:8},(p,u)=>c(h*(1-u/7),1));n.tube(d,.111,"wood",15584679,6)}n.box(a*l,s+.1,0,.21,.24,t+.24,"timber")}}function q3(n,e,t){const{x:s,z:o,w:i,d:a,y:r,rot:l,type:c}=e,h=n.frame(s,r,o,l),d=Math.hypot(s,o)<21,p=c===1,u=a*.5+.77;h.box(0,-.81,.31,i+.52,2.14,a+1.63,"wall",14341578),h.box(0,.31,.31,i+.62,.16,a+1.74,"slab");for(let v=0;v<2;v++)h.box(0,.07+v*.133,u+1.13-v*.34,2.51,.18,.66,"granite",12631745);if(x1(h,i,a,.39,c,0,d),p){const v=h.frame(0,0,.18);Ta(v,i+1.61,a+2.75,3.13,.91,0,.13),h.box(0,3.64,0,i-.04,1.1,a-.04,"board"),x1(h.frame(0,0,.09),i-.37,a-.25,4.1,c,1,!1)}const f=p?6.8:3.13,b=1.7+.25*c+a*.044,g=h.frame(0,0,.29);vl(g,i-.068,a+.43,f-.012,b+.15,.18),Ta(g,i+1.75,a+2.89,f+.01,b,d?1:0,p?.23:.115);const m=t%2===0?1:-1;t%3===1?Ma(h,m*i*.32,.39,u-.27,6):(No(h,m*i*.31,.39,u-.16,.31,.63),Go(h,m*i*.39,.39,u-.27,.94,!0)),Go(h,-m*i*.33,.39,u-.18,.88,t%3===0),t%2===0&&v0(h,-m*i*.24,.39,u-.32,.5,.45,.47),c===1&&(h.box(-i*.24,f+1.47,-.6,.72,3,.72,"brick"),h.box(-i*.24,f+2.94,-.6,.86,.18,.86,"slab"))}function T3(n,e,t){const s=n.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,a=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-a+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,h*a,o+.74,.28,.32,"timber");for(const d of[-o/2,-1.68,1.68,o/2])s.cyl(d,1.7,a*h,.138,3.18,"timber",15913143),s.cyl(d,.26,a*h,.226,.39,"slab",al,8,.199),Hr(s,d,3.1,a*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,i+.8,"dark");vl(s,o,i,3.16,2.4,.18),Ta(s,o+2.12,i+2.26,3.23,2.32,1,.14),S3(s,t),M3(s,t);const r=ae(718),l=s.frame(2.47,0,4.02,.24);l.cyl(0,.68,0,.32,.036,"wood",14401951),l.box(0,.758,0,.63,.109,.43,"steel",6315095),l.box(0,.889,0,.326,.23,.266,"steel",6774099),l.box(.06,1.03,0,.74,.124,.31,"steel",7960433),l.rod(x(-.31,1.026,0),x(-.71,1.06,0),.136,.025,"steel",6841960,9),l.box(.016,1.115,0,.546,.029,.085,"light",16682293),g3(l),No(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const c=s.frame(-2.86,.14,1.18);c.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])c.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)c.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)cl(c,h*.254-.24,1.01,-.26,-.08);c.box(.31,1.72,-.37,1.62,.113,.1,"wood"),c.box(0,.06,0,3.24,.08,.85,"timber"),v0(c,.86,.119,0),Ma(s,-3.65,.13,2.35,6),Ma(s,-4.64,.13,2.43,4),No(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=G*h/7;s.rod(x(-2.55+.1*z(d),.3,3.7+.1*T(d)),x(-2.55+.48*z(d),1.29+r()*.52,3.7+.48*T(d)),.023,.016,"metal",pt,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),Wo(s,-1.31,2.61,3.28,.72),Wo(s,1.28,2.61,3.28,.72)}function yl(n,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const a=i*e*.5;n.box(a,.13,0,.623,.43,.788,"granite"),n.box(a,.48,0,.56,.344,.646,"wall"),n.box(a,.721,0,.62,.14,.72,"granite"),n.cyl(a,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const r of[.87,1.13,t-.56])n.cyl(a,r,0,.186,.085,"metal",pt);Hr(n,a,t,0,i),n.rod(x(a,t-1,0),x(a-i*.69,t-.28,0),.08,.079,"wood"),s||Wo(n,a-i*.43,t-.99,.3,.91,!0)}if(n.box(0,t-.29,0,e+1.05,.23,.355,"wood"),n.box(0,t+.036,0,e+1.37,.22,.37,"timber"),n.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Ue),!s){n.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])n.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",Ue);for(const i of[-1,1])n.box(i*e*.277,t-.355,.247,.254,.254,.06,"bronze",Ue,Z(0,0,.785))}Ta(n,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function F3(n,e,t){const s=new lt;for(const[o,i]of xo.entries())if(i.type===3){T3(s,i,n);const a=s.frame(i.x,i.y,i.z,i.rot),r=(l,c,h,d,p)=>{const u=a.point(l,0,c);t.box(u.x,u.z,i.y-.15,h,d,p+.15,i.rot)};r(0,-1.84,i.w,2.4,3.23),r(3.34,.44,3.06,4.22,3),r(-3.23,1.22,4.04,4.82,1.87),r(-.38,2.17,1.04,1.68,.75),r(.373,.94,1.814,.852,1.68),r(2.47,4,.78,.72,1.12),r(4.18,4.03,1,.95,.73),r(-2.55,3.7,.91,.91,1.5);for(const l of[-i.w/2,-1.68,1.68,i.w/2])r(l,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{q3(s,i,o);const a=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(a.x,a.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(n,e,"石井村")}const Oo=12499372,da=10198164;function A3(n){n.box(0,.013,0,.48,.249,.48,"slab",Oo),n.box(0,.195,0,.413,.13,.413,"granite",10394767),n.box(0,.66,0,.328,.86,.329,"granite",13092026),n.box(0,1.053,0,.383,.112,.388,"slab",da),n.box(0,1.148,0,.454,.1,.46,"granite",Oo),n.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),n.ball(0,1.293,0,.138,.113,.138,"granite",Oo,9)}function L3(n,e,t,s){const o=ae(703),i=e[0].clone().lerp(e[e.length-1],.5),a=e[0].distanceTo(i),r=Oe(e[0].z-i.z,i.x-e[0].x),l=n.frame(i.x,0,i.z,r),c=u=>{const f=l.point(C(u,-a,a),0,0);return ot(f.x,f.z).y},h=(u,f,b)=>x((6.53+.63*f)*T(u),6.472+(3.88+.689*f)*z(u),b),d=23;for(let u=0;u<d;u++){const f=E*u/d+.0013,b=E*(u+1)/d-.0013,g=$(12435122,.68+o()*.37),m=t-.047+o()*.03;l.panel(h(f,0,-m),h(f,0,m),h(b,0,m),h(b,0,-m),"granite",$(g,.42));for(const v of[-1,1]){const w=m*v,k=h(f,1,w),y=h(b,1,w);l.panel(h(f,0,w),k,y,h(b,0,w),"granite",g);const S=c(k.x),M=c(y.x),q=v*(t-.19);l.panel(x(k.x,k.y-.07,q),x(y.x,y.y-.07,q),x(y.x,M-.22,q),x(k.x,S-.22,q),"brick",$(12236460,.7+o()*.2)),l.panel(k,y,x(y.x,y.y,q),x(k.x,k.y,q),"moss",10724476),o()<.58&&l.ball(k.x,k.y,w,.35,.11+.12*o(),.14,"moss",9020002,7,Z(.02,.11,(f-E/2)*.52))}}for(const u of[-1,1]){l.box(u*(a+7.02)/2,7.41,0,a-7.02,3.99,2*t-.27,"wall",10264214),l.box(u*(a+.82),7.69,0,1.77,3.31,t*2-.23,"brick",da);for(const f of[-1,1])l.box(u*7.56,7.14,f*(t-.175),1.48,1.55,.43,"slab",9013630),l.box(u*7.5,7.89,f*(t-.184),1.56,.21,.61,"slab",Oo)}const p=34;for(let u=0;u<p;u++){const f=((u+.5)/p-.5)*2*a,b=c(f),g=2*a/p,m=l.point(f,b,0);s.tread(m.x,m.z,b+.009,g,t*2-.07,r);const v=.39+o()*.24,w=t*2-.069;l.box(f,b-.249,0,g+.004,.21,w-.14,"brick",da);for(const k of[-1,1]){const y=w*(k<0?v:1-v)-.012;l.box(f,b-.112,k*(w-y)*.5,g-.008,.242,y,"slab",$(13289398,.82+o()*.26)),l.box(f,b+.04,k*(t-.155),g-.014,.378,.35,"granite",$(13157302,.8+o()*.28))}}for(const u of[-1,1]){const f=u*(t-.159);for(let b=0;b<=8;b++){const g=(b/4-1)*a,m=c(g);if(A3(l.frame(g,m,f)),b>0){const v=g-a/4,w=c(v),k=(v+g)*.5,y=l.frame(k,(w+m)/2,f,Z(0,0,Oe(m-w,g-v))),S=J(g-v,m-w);y.box(0,.819,0,S,.192,.182,"granite",Oo),y.box(0,.906,0,S,.069,.207,"slab",14209989),y.box(0,.287,0,S,.148,.183,"granite",Oo);for(let M=-1;M<=1;M++)y.box(M*.49,.53,0,.117,.43,.123,"granite",da)}}}}function gs(n,e){const t=n[H(0,e-1)],s=n[_(n.length-1,e+1)],o=Oe(t.z-s.z,s.x-t.x),i=n[e];return{p:i,rot:o,d:x(z(o),0,T(o)),at:(a,r=0)=>x(i.x+a*z(o),i.y+r,i.z+a*T(o))}}function Io(n,e,t,s,o=.13,i=4){for(let a=0;a<i;a++)n.ring(e,t+a*.032,s,o,o,.021,"fiber",$(12952689,.75+.22*T(a*3)),9,4)}function C3(n,e,t,s,o){const i=s==="rope",a=s==="board",r=!i&&!a,l=ae(i?655:352),c=e.length-1,h=e.slice(1).reduce((b,g,m)=>b+g.distanceTo(e[m]),0),d=Math.round(h/(r?.329:i?.298:.314)),p=(b,g)=>{const m=C(b/d)*c,v=_(c-1,Math.floor(m));return gs(e,v).at(g).lerp(gs(e,v+1).at(g),m-v)};for(let b=0;b<d;b++){const g=i?.112:.145,m=t+l()*.119,v=t+l()*.112,w=i?.058:.009,k=[p(b+w,-m),p(b+1-w,-m),p(b+1-w,v),p(b+w,v)],y=l()*.015;k.forEach(q=>q.y+=y);const S=k.map(q=>q.clone().add(x(0,-g,0))),M=$(i?14337181:14927512,.66+.48*l());n.panel(k[3],k[0],k[1],k[2],"wood",M),n.panel(S[0],S[3],S[2],S[1],"timber",M);for(let q=0;q<4;q++){const F=(q+1)%4;n.panel(S[q],S[F],k[F],k[q],"wood",$(M,.75))}if(!i)for(const q of[-1,1]){const F=p(b+.48,q*(t-.34));n.cyl(F.x,F.y+y+.005,F.z,.024,.012,"metal",pt,6)}}const u=i?2:r?4:5,f=Array.from(new Set([...Array.from({length:Math.floor(c/u)+1},(b,g)=>g*u),c]));for(const b of[-1,1]){const g=(t-.131)*b;if(i){for(const m of[g,g*.44])n.tube(e.map((v,w)=>gs(e,w).at(m,-.179)),.092,"fiber",9532242,8);for(const m of[1.09,.52])for(let v=0;v<(m>1?3:1);v++)n.tube(e.map((w,k)=>{const y=m+1.17*(O(k/c-.5)*2)**5;return gs(e,k).at(g*1.07+.032*T(v*G/3+k*1.6),y+.032*z(v*G/3+k*1.6))}),m>1?.036:.021,"fiber",v===1?9990473:13281658,6)}else for(const m of[g,g*.49])n.tube(e.map((v,w)=>gs(e,w).at(m,-.27)),.157,"timber",12952958,8);for(let m=0;m<f.length;m++){const v=f[m],w=gs(e,v),k=n.frame(w.p.x,w.p.y,w.p.z,w.rot);if(i){const y=1.09+1.17*(O(v/c-.5)*2)**5;k.rod(x(0,-.242,g),x(0,y+.043,g*1.07),.028,.026,"fiber",12096874,7),Io(k,0,y-.04,g*1.07,.069,3),Io(k,0,-.224,g,.104,3),m%7===0&&v>3&&v<c-4&&k.frame(0,y-.116,g*1.07).patch("linen",10893344,3,8,(M,q,F)=>F.set((M-.5)*.15+.21*q,-q*.42,q*.14+.024*z(q*7)),.15,.41)}else{if(b===1&&(k.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),a&&(k.rod(x(0,-.486,t*.95),x(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),k.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),k.rod(x(0,-.44,-t*1.07),x(0,-2.47,-t*2.1),.117,.14,"timber"))),r&&v>0&&v<c&&(k.cyl(0,-2.21,g,.167,4.25,"wood",13020290,9),k.cyl(0,-2.255,g,.182,.53,"timber",6051912,9),k.rod(x(0,-.34,g),x(0,-2.29,-g),.077,.084,"timber",15843971,7)),k.box(0,.323,g,.177,1.798,.177,"wood",$(15980473,.86+.14*l())),k.box(0,1.211,g,.214,.085,.203,"timber",14268296),Io(k,0,.872,g,.124,5),Io(k,0,.056,g,.117,3),m){const y=gs(e,f[m-1]);for(const S of[.489,.989])n.rod(y.at(g,S),w.at(g,S),S<.5?.057:.084,S<.5?.058:.081,"wood",14859667,8)}a&&b===1&&m%10===3&&(k.cyl(0,1.73,g,.072,1.89,"wood",13151873,9),k.rod(x(0,2.56,g+.33),x(0,2.56,g-.63),.049,.054,"wood"),Wo(k,0,2.026,g-.397,.74,!0))}}}if(i)for(const b of[0,c]){const g=gs(e,b),m=n.frame(g.p.x,g.p.y,g.p.z,g.rot);yl(m.frame(0,-.088,0,E/2),t*2+.07,3.86,!0);for(const v of[-1,1]){const w=v*(t+.036);Io(m,0,1.932,w,.179,9);const k=g.at(w);o.disk(k.x,k.z,.25,k.y-.35,4);const y=b?1:-1;m.cyl(y*1.9,.52,w*1.72,.157,1.48,"wood",14730904,8),Io(m,y*1.9,1,w*1.72,.164),m.rod(x(0,2.14,w),x(y*1.9,1.06,w*1.72),.049,.055,"fiber",12098415)}}}function P3(n,e){const t=ae(990);for(const s of b0){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=Js(s,s.name==="north"?.54:.486);for(let i=1;i<o.length-1;i++){const a=o[i],{x:r,z:l}=a;if(J(r,l)<17.6||ot(r,l,.55))continue;const c=(o[i+1].y-o[i-1].y)*.5;if(O(c)<.065&&ke(r*.25,l*.25)<.18||s.name==="flowers"&&l>-8||s.name==="brook"&&r<80||s.name==="pond"&&l>-38||s.name==="bamboo"&&l>74)continue;const h=pe(r,l),d=gs(o,i).rot,p=n.get(r,l).frame(r,h,l,d),u=s.width*(.83+t()*.085),f=(a.distanceTo(o[i-1])+a.distanceTo(o[i+1]))*.5,b=t()>.58?1:t()*.97-.49;for(const[g,m]of[[-1,b],[b,1]]){if(g===m)continue;const v=$(13618878,.72+.35*t()),w=u*(m-g),k=u*(m+g)*.5,y=.297+t()*.06,S=p.point(0,-.115+y*.5,k);p.box(0,-.115,k,f+.056,y,w-.013,"slab",v,Z(t()*.01,0,c*.052)),e.tread(S.x,S.z,S.y,f+.056,w,d)}if(i%3===0&&s.name==="north")for(const g of[-1,1])p.box(0,.027,g*(u+.12),f*2.68,.31,.292,"granite",$(11316898,.69+t()*.34),Z(.04,0,Oe(c,f)))}}}function R3(n,e,t){const s=new lt;for(const{name:a,path:r,w:l}of Rr){a==="stone"?L3(s,r,l,t):C3(s,r,l,a,t);for(const c of[-1,1]){const h=c*(l-.138);for(let d=0;d<r.length-1;d++)t.wall(gs(r,d).at(h),gs(r,d+1).at(h),.202,1.14)}s.finish(n,e,"山径 · "+a)}const o=s.frame(Ti.x,pe(Ti.x,Ti.z)-.118,Ti.z,.281);yl(o,6.19,4.86),pl(n,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const a of[-1,1]){const r=o.point(a*3.095,0,0);t.disk(r.x,r.z,.429,r.y-.48,5.45);const l=o.frame(a*3.1,0,0);l.rod(x(0,.77,1.056),x(0,3.303,0),.162,.149,"timber"),l.rod(x(0,.77,-1.056),x(0,3.303,0),.162,.149,"timber");for(const c of[-1,1])l.box(0,.258,c*1.131,.65,1.04,.637,"slab",Oo)}s.finish(n,e,"山门");const i=new Rc(42);P3(i,t),i.finish(n,e,"青石阶")}function q0(n,e,t,s,o,i,a,r,l,c,h=.013){const d=ae(c);n.shape(r);for(let p=0;p<i;p++){const u=G*(p+a)/i+.004/e,f=G*(p+a+1)/i-.004/e,b=$(l,.67+d()*.562),g=(d()-.5)*(r==="wellstone"?.041:.014),m=e+g*(r==="wellstone"?1.83:1),v=s+o+g,w=(q,F,L)=>x(z(q)*F,L+z(q*42.7+a)*.004,T(q)*F),k=q=>[[u+q/e,t+q],[u+q/e,m-q],[f-q/e,m-q],[f-q/e,t+q]],y=[k(.003),k(.003),k(h)],S=[s,v-h,v];for(let q=0;q<4;q++){const F=(q+1)%4;for(let L=0;L<2;L++){const A=(R,V)=>w(y[V][R][0],y[V][R][1],S[V]);n.panel(A(q,L),A(F,L),A(F,L+1),A(q,L+1),r,b,void 0,void 0,L===0?.82:.96)}}const M=y[2].map(([q,F])=>w(q,F,v));n.panel(M[0],M[1],M[2],M[3],r,b)}}function D3(n){const e=n.frame(0,12,0),t=[12039848,11249305,12106156,11250085];for(let o=0;o<6;o++)q0(e,1.5-(o-2)*.035,1.081,-.83+o*.28,.284,14+o%3,.61*(o%2),"wellstone",t[o%4],180+o,.026);q0(e,1.55,1.035,.839,.208,17,.25,"wellstone",13158330,91,.029),q0(e,1.596,1.48,-.018,.148,17,.25,"wellstone",11316377,32,.021),e.cyl(0,.075,0,1.338,1.7,"brick",6379853,28,1.31,!1),e.cyl(0,-2.15,0,1.163,2.66,"brick",4607043,32,1.111,!1),e.cyl(0,-2.78,0,1.14,.03,"metal",869969,32);for(const o of[-1,1]){const i=1.32*o;e.box(i,1.698,0,.154,2.07,.171,"wood",10056792),e.box(i,1.68,0,.177,2.022,.152,"wood",11834992),e.box(i,1.073,0,.215,.194,.211,"metal",pt),e.box(i,2.61,0,.202,.059,.21,"metal",pt);for(let a=0;a<6;a++)e.ring(i,2.185+a*.03,0,.137,.127,.016,"fiber",12822131,10,4);e.rod(x(i,2.068,0),x(i,.978,-.611),.062,.079,"wood",12690812,7),e.rod(x(i,2.068,0),x(i,.978,.611),.062,.079,"wood",13413758,7),e.rod(x(i*.95,2.46,0),x(i*1.1,2.46,0),.129,.127,"metal",pt,11)}e.rod(x(-1.65,2.46,0),x(1.74,2.46,0),.089,.089,"timber",14797219,14),e.rod(x(-.53,2.46,0),x(.53,2.46,0),.16,.16,"wood",10978921,16),e.box(1.69,2.666,0,.105,.63,.103,"timber",15255688,Z(-.28,0,0)),e.rod(x(1.69,2.94,-.056),x(2.005,2.94,-.056),.052,.061,"wood");for(let o=0;o<=15;o++)e.frame(-.451+.059*o,2.46,0,Z(0,0,E*.5)).ring(0,0,0,.166,.166,.035,"fiber",$(14464122,.83+.145*z(o*4)),18,6);rl(e,x(.084,2.466,.168),x(.084,1.418,.168),.019,12),e.frame(.084,1.374,.168,Z(E*.5,.17,0)).ring(0,0,0,.03,.061,.013,"fiber",11704418,16);const s=ae(63);for(let o=0;o<53;o++){const i=G*s(),a=T(i)*1.491,r=z(i)*1.491;(s()<.51||r<.1)&&e.ball(a,.09+s()*.11,r,.05+s()*.094,.02+s()*.1,.081,"moss",11385969,7)}for(let o=0;o<7;o++)q0(e,2.14+o*.58,1.56+o*.58,-.036,.088-o*.0047,22+5*o,o%2*.5,"flagstone",o===5?12039852:13288885,o*47,.012);q0(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let o=0;o<144;o++){const i=G*s(),a=1.51+s()**1.71*.33,r=T(i)*a,l=z(i)*a,c=.023+s()**2*.105;e.ball(r,.039+s()*.046,l,c,c*(.28+s()*.34),c*.78,"moss",$(12632965,.52+s()*.7),5)}}function w1(n,e,t,s,o,i,a,r){const l=n.frame(e,i,t,a),c=ae(E3(e,t));r.box(e,t,i-.18,s,o,.93,a,!1),l.box(0,.04,0,s,.22,o,"bark",7690814);for(let d=0;d<4;d++){const p=l.frame(0,0,0,d*E/2),u=d%2===0?s:o,f=d%2===0?o:s;p.box(0,.13,f/2,u+.12,.23,.131,"wood",14003840);for(const g of[.41,.66])p.rod(x(-u*.53,g,f*.5),x(u*.53,g+.022,f*.5),.027,.031,"wood");const b=Math.ceil(u/.6);for(let g=0;g<=b;g++){const m=(g/b-.5)*u;p.cyl(m,.42,f*.5,.036,.83+c()*.147,"wood",15784100,6,.031);for(const v of[.42,.67])p.cyl(m,v,f*.5,.059,.06,"fiber",14463355,6)}}for(let d=0;d<Math.floor(s/.56);d++){const p=-s/2+.44+d*.55;l.box(p,.131,0,.35,.1,o-.23,"bark",8611922);for(let u=0;u<Math.floor(o/.62);u++){const f=-o/2+.43+u*.58,b=.15+c()*.23;for(let g=0;g<6;g++){const m=G*g/6;l.ball(p+.08*T(m),b+.032,f+.08*z(m),.077,.19,.055,"plain",$(d%2===0?9875011:6920259,.47+.64*c()),5,Z(.4+.55*c(),E*.5-m,.01))}}}const h=l.frame(0,0,-o*.28);for(const d of[-.48,-.19,.19,.48])h.cyl(d*s,1,0,.04,2.36,"wood");for(const d of[1,1.45,2.03]){h.rod(x(-s*.54,d,0),x(s*.54,d,0),.034,.035,"wood");for(let p=0;p<s/.25;p++){const u=c()*s-s*.5,f=d+c()*.12;h.ball(u,f,.012,.116,.168,.062,"plain",$(6656572,.65+c()*.5),6,Z(c()-.5,c(),c()*1.5-1)),c()<.24&&h.ball(u+.032,f-.141,.02,.066,.138,.066,"plain",13989676,7)}}}function E3(n,e){return Math.floor(n*1241+e*291)}function V3(n,e,t,s,o){const i=n.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const a of[-1,1])for(const r of[-1,1])i.box(a*1.24,.49,r*.419,.12,.96,.12,"timber"),r<0&&i.cyl(a*1.31,1.15,r*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber"),i.patch("linen",9986100,12,6,(a,r,l)=>l.set((a-.5)*3.13,2.32-r*.33+.04*T(a*17)-.099*z(r*E),-.71+r*1.51),3.1,1.66),la(i,-.9,.98,.11,.36,.16,10364434),la(i,.01,.98,.08,.36,.14,15840574),la(i,.913,.98,.1,.36,.24,7310134),v0(i,-.73,0,.1),Go(i,.47,0,.091,1.24,!0),No(i,1.76,0,.14,.36,.86)}function H3(n,e,t){const s=new lt;D3(s),t.finish=(u,f)=>{const b=J(u,f);return b>=1.56&&b<6.2?12.052-Math.floor((b-1.56)/.58)*.0047:b>6.42&&b<6.79?12.036:t.support(u,f)},t.disk(0,0,1.56,11.68,1.41,!1);for(const u of[-1,1])t.disk(u*1.32,0,.122,12,2.6,!1);w1(s,-9.5,2.36,4.11,2.82,12,-.34,t),w1(s,12.67,5.55,3.45,2.48,12,.31,t),V3(s,-7.66,-6.41,.17,t),tn(s,-11.17,-3.25,12,2.91,1.93,1.27),tn(s,20.26,-.12,11.92,2.88,1.95,-.32),tn(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);Ma(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),v0(s,14.04,12,-4.71,.87,.55,.72),Go(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);No(i,0,0,0,.47,.83),No(i,.22,0,.77,.35,.64),la(i,0,.846,0,.39,.159,15649925);const a=s.frame(-4.23,12,9.19,-.29);a.box(0,.537,0,1.09,.15,1.49,"board");for(const u of[-1,1]){const f=a.frame(u*.666,.5,0,Z(0,0,E*.5));f.cyl(0,0,0,.112,.281,"wood",14925966),f.ring(0,0,0,.484,.484,.049,"wood",13150337),f.ring(0,0,0,.524,.524,.021,"metal",pt);for(let b=0;b<6;b++){const g=b*E/6,m=z(g)*.47,v=T(g)*.47;f.rod(x(-m,0,-v),x(m,0,v),.017,.016,"wood")}a.rod(x(.379*u,.5,-.667),x(.44*u,.22,2.23),.046,.04,"wood"),a.box(u*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),a.box(0,.757,-.692,1.08,.39,.072,"wood"),a.box(0,.737,.692,1.08,.32,.072,"wood"),Go(a,-.21,.61,-.284,.9,!0),Go(a,.23,.61,-.231,.798,!0);const r=s.frame(7.21,12,4.64,1.11);for(const u of[-1,1])r.box(.92*u,.27,0,.22,.56,.56,"slab");r.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const l=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[u,f,b]of l){const g=pe(u,f);if(t.blocked(u,f,g+.2,.33,2.8)||J(u,f)>12&&je(u,f)>.27)continue;const m=s.frame(u,g,f,b);m.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),m.box(0,1.42,0,.146,2.81,.156,"timber",14269843),m.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),m.rod(x(.025,2.19,0),x(.36,2.66,0),.039,.039,"dark",16110233,6),m.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let v=0;v<4;v++)m.ring(0,2.47+v*.031,0,.102,.099,.016,"fiber",13478512,7,4);Wo(m,.565,2.096,0,.806,J(u,f)>27),t.disk(u,f,.168,g-.12,2.96)}const c=ae(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function p(u,f){const b=$(d[Math.floor(c()*d.length)],.67+c()*.59),g=u.shape("plain"),m=u.push(g,0,.004,0,.5,.5,b,.75);for(let v=0;v<=20;v++){const w=v===20?0:v,k=w<19?(w-9)*.243:E,y=f*(w===19?.17:w%4===1?1-O(w-9)*.04:w%2===0?.64-O(w-9)*.032:.256),S=z(k)*y,M=T(k)*y,q=u.push(g,S,.003+O(S)*.13+M*.051,M,S/f,M/f,b,v%2===0?.72:1.16);v&&g.idx.push(m,q-1,q)}}for(let u=0;u<101;u++){const f=G*c(),b=1.074+.429*c();z(f)<-.53&&c()>.32||p(h.frame(T(f)*b,13.064+c()*.008,z(f)*b,c()*G),.038+.054*c())}s.finish(n,e,"古井 · 村心广场")}const k1=[16449515,15988713,15268588,14938054,15924692],cr=(n,e)=>n<-35&&e>-14&&n>-123&&e<79,lr=(n,e)=>n>28&&e<23&&n<132&&e>-70,xl=(n,e)=>n>23&&n<88&&e>19&&e<86;class wl extends Cs{directions=[];kinds=[];branch(e,t,s,o,i,a,r,l=0,c=.72){const h=x().crossVectors(t,Math.abs(t.y)>.92?x(0,0,1):x(0,1,0)).normalize();h.applyAxisAngle(t,s);const d=h.clone().cross(t).normalize();d.y<0&&d.negate();const p=this.start,u=l?2:1;for(let f=0;f<=u;f++)for(let b=0;b<=u;b++){const g=b/u,m=f/u,v=g-.5,w=e.clone().addScaledVector(h,v*o).addScaledVector(t,m*i);w.y-=m*m*.23*i+v*v*.25*o;const k=P(c,1.16,m);this.vertex(w.x,w.y,w.z,g,m,r,k);const y=d.clone().addScaledVector(h,v*.69).addScaledVector(t,.18+m*.32);if(y.y+=.76,y.normalize(),this.directions.push(y.x,y.y,y.z),this.kinds.push(a,m*(.13+.045*i)),b&&f){const S=p+f*(u+1)+b;this.quad(S-u-2,S-u-1,S,S-1)}}}geometry(){const e=super.geometry();return e.setAttribute("normal",it(this.directions,3)),e.setAttribute("kind",it(this.kinds,2)),e}}function B3(n,e,t=0){const s=ae(e),o=(M,q)=>P(M,q,s()),i=new lt,a=new wl,r=new lt,l=n==="pine",c=n==="cherry",h=c||n==="maple",d=l?2:c?5:h?4:s()>.5?0:1,p=l?"pine":"bark",u=l?15202014:h?16777215:k1[ye(s()*k1.length)],f=$(u,l?.89:c?1.13:h?.91:.86),b=h?13022887:15391683,g=(M,q,F)=>i.tube(M,q,p,b,F),m=o(.45,1.75)*(h?1.32:1),v=o(-.85,.85),w=[x(0,-.85,0),x(),x(-.1,.75,.05),x(.19,1.9,.12),x(.07+m*.4,2.9,.02),x(m*.15,4.36,v*.4),x(m*.93,5.34,v*.75),x(m,6.4,v),x(m*.74,7.3,v*1.3)],k=[.7,.59,.39,.34,.305,.249,.168,.094,.022].map(M=>M*(h?1.45:l?.77:1));if(g(w,k,t?13:7),r.tube([w[0],w[2],w[4],w[6],w[8]],k.filter((M,q)=>!(q%2)),p,b,5),t)for(let M=0;M<9;M++){const q=M*G/9,F=T(q),L=z(q);g([x(F*.18,1.3,L*.18),x(F*.35,.57,L*.35),x(F*.89,.18,L*.89),x(F*1.74,-.03,L*1.74),x(F*2.2,-.15,L*2.2)],[.18,.25,.23,.12,.009],8)}const y=t?12:l?7:6;function S(M,q,F,L){const A=L?12:l?5:6;for(let R=0;R<A;R++){const V=q+R*2.4+o(-.32,.32),D=l?o(.06,.74):o(.02,1.14),U=x(T(V),D,z(V)).normalize(),Q=M.clone().addScaledVector(U,-F*o(.04,.38));Q.y+=o(-.16,.21)*F,a.branch(Q,U,o(-1.38,1.38),F*o(1.02,1.56),F*o(.89,1.42),d,$(f,o(.69,1.13)),L?1:0)}}for(let M=0;M<y;M++){const q=M/(y-1),F=2.77+q*4.37+o(-.18,.18),L=w.findIndex(N=>N.y>F),A=w[L-1].clone().lerp(w[L],C((F-w[L-1].y)/(w[L].y-w[L-1].y))),R=M*2.41+o(-.45,.45),V=T(R),D=z(R),U=o(.5,1.3)*(l?.67:1.44),Q=o(2.6,3.99)*(1-q*.55)*(h?1.38:1),K=A.clone().add(x(V*Q*.37,.23*U+o(-.21,.13),D*Q*.37)),I=A.clone().add(x(V*Q*.74-D*.27,U*.42,D*Q*.74+V*.27)),B=A.clone().add(x(V*Q,U,D*Q)),W=k[L-1]*(t?.47:.54);r.tube([A,I,B],[W,W*.51,.018],p,b,3),g([A,K,I,B],[W,W*.67,W*.42,.013],t?8:4);const X=(t?o(1.21,1.91):o(1.48,2.12))*(l?1.06:1.21);S(B,R,X,!!t);for(const N of[-1,1]){const re=N===-1?K:I,ie=R+N*o(.72,1.3),ee=re.clone().add(x(T(ie)*Q*.43,o(.35,1.02),z(ie)*Q*.43));if((t||N===-1)&&(g([re,re.clone().lerp(ee,.57).add(x(.02,-.12,0)),ee],[W*.59,W*.31,.011],t?6:4),S(ee,ie,X*.82,!!t)),t){const le=I.clone().lerp(B,.69).add(x(T(ie)*1.17,.42,z(ie)*1.17));g([I,I.clone().lerp(le,.51),le],[.048,.028,.005],4),S(le,ie,X*.61,!1)}}}return S(w[8],0,1.87,!!t),{low:r.shape(p).geometry(),stem:i.shape(p).geometry(),leaf:a.geometry(),bark:p}}function G3(n){const e=ae(n),t=new lt,s=new wl,o=new lt;for(let i=0;i<8;i++){const a=G*i/8,r=i?T(a)*(.22+e()):0,l=i?z(a)*(.22+e()):0,c=10.7+e()*5.6,h=.047+e()*.042,d=t.frame(r,-.75,l,Z(z(a)*e()*.19,0,-T(a)*e()*.16)),p=$(e()>.39?8885073:5859128,.74+e()*.45),u=[],f=Math.ceil(c/.81);for(let b=0;b<=f;b++){const g=h*(1-.58*b/f),m=(b+.064*z(b*2.13+a))*c/f;u.push([m,g*1.13],[m+.026,g])}o.frame(r,-.75,l,d.q).loft([[0,h],[c,h*.46]],"plain",p,4),d.loft(u,"plain",p,6,(b,g,m)=>(m%2?.823:1.57)*(.77+.32*b.y/c+.18*T(g*2+a)));for(let b=0;b<9;b++){const g=d.point(0,c*(.364+.59*b/9),0),m=b*2.4+a,v=x(T(m),.37+e()*.72,z(m)).normalize();s.branch(g,v,e()*2-1,1.62+e()*.6,1.72+e()*.98,3,$(13828057,.34+e()*.25))}}return{low:o.shape("plain").geometry(),stem:t.shape("plain").geometry(),leaf:s.geometry(),bark:"plain"}}function O3(n,e,t,s){let o=ae(6445);const i=new Map,a=new Map;function r(g,m,v,w,k,y=0,S=!0){const M=g+(y?"*":String(ye(o()*3)));i.has(M)||i.set(M,g==="cane"?G3(158+i.size):B3(g,ye(o()*45353),y));const q=M;if(a.has(q)||a.set(q,[]),a.get(q).push({x:m,y:v,z:w,scale:k,angle:o()*G,tint:$(16777215,.78+o()*.41)}),S){const F=k*(g==="cane"?.6:g==="pine"?.35:g==="maple"||g==="cherry"?.68:.47);t.disk(m,w,F,v-.75,k*4.65,!0)}}r("maple",m0.x,12,m0.z,1.12,1),r("cherry",o0.x,pe(o0.x,o0.z)+1.66,o0.z,1.16,1);for(const[g,m,v]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])r("cherry",g,pe(g,m),m,v,1);for(const[g,m,v]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])je(g,m)<.3&&r("pine",g,pe(g,m),m,v,1);for(const[g,m,v]of s.outcrops)o()<.27&&r("pine",g,m-.23,v,.41+o()*.51,0,!1);const l=(g,m,v)=>je(g,m)>.03||je(g+v,m)+je(g-v,m)+je(g,m-v)+je(g,m+v)>.16||!!ot(g,m,1.85);for(let g=0;g<2700;g++){o=ae(32644+g*29587);const m=o()*315-157,v=o()*290-178,w=pe(m,v),k=xl(m,v),y=lr(m,v);if(J(m,v)<32||O(m)<13&&v>-94||cr(m,v)||w<Ie(m,v)+.17||cs(m,v)>1.65||k||l(m,v,1.3)||!y&&(o()>.67||ft(m*.06,v*.06)<-.21)||O(m)<10&&v>=37&&v<100||O(m+56)<15&&v>-62&&v<-23||m>-92&&m<-73&&v>-85&&v<-62||m<-27&&m>-40&&v>23&&v<34||m>75&&m<137&&v<-112&&v>-133||t.blocked(m,v,w,1.12)||J(m-35,v-10)<5.3||J(m+95,v+89)<6||J(m+48,v+25)<5.5)continue;const S=o()<.028?"maple":o()<(y?.83:.27)?"oak":"pine";r(S,m,w-.16,v,(y?.85:.46)+o()*.82,0)}for(let g=0;g<710;g++){o=ae(23531+g*29401);const m=24+o()*63,v=17+o()*68;ft(m*.041,v*.041)<-.34||l(m,v,1.6)||pe(m,v)<Ie(m,v)+.2||cs(m,v)>1.3||(m-51)**2+(v-60)**2<19||J(m-43.25,v-50.25)<6.46||t.blocked(m,v,pe(m,v),.55)||r("cane",m,pe(m,v),v,.68+.51*o())}o=ae(85743);for(const[g,m,v]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const w=pe(g,m);je(g,m)>.13||ot(g,m,.5)||t.blocked(g,m,w,.55)||w<Ie(g,m)||r(m<-31||m>8&&g<-30||g<-17&&m>71?"cherry":"oak",g,w-.13,m,v,1)}r("maple",74.18,pe(74.18,-71.32)-.34,-71.32,.89,1,!1),r("pine",129.7,pe(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[g,m,v,w]of s.tips)r("pine",g,m-.21,v,w/7,0,!1);for(const[g,m,v,w]of s.ledges)r(o()<.74?"pine":"oak",g,m,v,w/7.6,0,!1);const c=n.leaves(),h=Array.from(a,([g,m])=>{const{stem:v,leaf:w,low:k,bark:y}=i.get(g);function S(A,R=!1){const V=new Ko(A,R?c:Cc(n,y),m.length);return V.instanceMatrix.setUsage(Ls),V.setColorAt(0,new Jt),V.instanceColor.setUsage(Ls),V.frustumCulled=!1,V.name=g,Pc(V,R?2:1),e.add(V),V}const M=S(v),q=S(k),F=S(w,!0),L=m.map(({x:A,y:R,z:V,scale:D,angle:U,tint:Q})=>({x:A,y:R+D*(g.startsWith("cane")?7:4.3),z:V,scale:D,tint:Q,transform:new rs().compose(x(A,R,V),Z(0,U,0),x(D,D,D))}));if(!g.startsWith("cane"))for(const A of L)A.scale>.47&&t.sight.add(k,A.transform);return{trees:L,near:M,far:q,crown:F}}),d=x(0,1e6),p=x(),u=x();let f=-1;const b=(g,m)=>{g.count=m,g.visible=m>0,m&&(g.instanceMatrix.clearUpdateRanges(),g.instanceMatrix.addUpdateRange(0,m*16),g.instanceMatrix.needsUpdate=!0,g.instanceColor.clearUpdateRanges(),g.instanceColor.addUpdateRange(0,m*3),g.instanceColor.needsUpdate=!0)};return(g,m=!1)=>{n.cam.getWorldDirection(u);const v=n.quality;if(!m&&v===f&&d.distanceToSquared(g)<.81&&u.dot(p)>.995)return;f=m?-1:v,d.copy(g),p.copy(u);const w=[21,31,48,79][v],k=T(.29+Math.atan(Math.tan(n.cam.fov*E/360)*J(1,n.cam.aspect)/n.cam.zoom));for(const{trees:y,near:S,far:M,crown:q}of h){let F=0,L=0,A=0;for(const R of y){const V=R.x-g.x,D=R.y-g.y,U=R.z-g.z,Q=V*V+D*D+U*U;if(!m&&Q>2601&&V*u.x+D*u.y+U*u.z<Math.sqrt(Q)*k-17-R.scale*9)continue;const K=m||Q<(w*(.46+.61*R.scale))**2,I=K?S:M,B=K?F++:L++;I.setMatrixAt(B,R.transform),I.setColorAt(B,R.tint),q.setMatrixAt(A,R.transform),q.setColorAt(A++,R.tint)}b(S,F),b(M,L),b(q,A)}}}const U3=()=>{const n=new Cs;for(let s=0;s<2;s++){const o=s*E*.5,i=T(o),a=z(o),r=n.start;for(const[l,c]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])n.vertex(i*l+a*.11*c,c,a*l-i*.11*c,l+.5,c,16777215,.4+.66*c);n.quad(r,r+1,r+2,r+3)}const e=n.geometry(),t=e.getAttribute("normal");for(let s=0;s<t.count;s++)t.setXYZ(s,t.getX(s)*.32,1,t.getZ(s)*.32);return e};function W3(n,e){const t=ae(403),s=new Map;function o(c,h,d,p,u,f,b){const g=ye(c/22)+":"+ye(d/22);s.has(g)||s.set(g,[]),s.get(g).push([c,h,d,p,u,f,t()*G,b])}for(let c=0;c<135e3;c++){const h=-146+t()*292,d=-160+t()*258,p=pe(h,d);if(J(h,d)<11.5||je(h,d)>.46||_t(As,h,d)>.6||Ie(h,d)>p+.035||cs(h,d)>1.25)continue;const u=ft(h*.24,d*.24);if(u<-.23&&t()<.69)continue;const f=.21+t()*.29+u*.16,g=(p<Ie(h,d)+2||lr(h,d))&&t()<.41,m=g?6:t()<.09?8+ye(t()*4):7;o(h,p-.048,d,m,f*(1.27+t()*.67),f*(g?1.21:1),g?.46:.49+t()*.39)}for(let c=0;c<46200;c++){const h=-126+t()*91,d=-15+t()*96,p=pe(h,d);if(((h+80)/47)**2+((d-36)/47)**2>1+.51*ke(h*.1,d*.1)||je(h,d)>.47||p<Ie(h,d)+.3||cs(h,d)>1.05)continue;const f=z(h*.136+d*.33+ft(h*.06,d*.066)*2.9)+ke(h*.36,d*.3)*.38+t()*.23;let b=f<-.63?9:f<-.12?8:f<.19?10:f<.6?11:8;const g=ft(h*.19,d*.19);t()<.24+.37*g||g<-.28?b=7:t()<.18&&(b=8+ye(t()*4));const m=.19+t()*.38+.12*g;o(h,p-.042,d,b,m*1.32,m*(b===9?1.31:1),.64+.49*t())}for(let c=0;c<8100;c++){const h=-31+t()*62,d=-28+t()*58,p=pe(h,d);if(J(h,d)<11.4||je(h,d)>.35||_t(As,h,d)>.7||p<Ie(h,d)+.22)continue;const u=.24+.45*t(),f=t()>.43?7:t()>.48?6:8+ye(t()*3);o(h,p-.03,d,f,u*(f===6?1.43:1.23),u,.75+t()*.41)}function i(c,h,d,p,u,f,b=!1){const g=Math.max(4,Math.round(p));for(let m=0;m<g;m++){const v=t()*G,w=d*Math.sqrt(t()),k=c+T(v)*w,y=h+z(v)*w,S=pe(k,y),M=cs(k,y);if(M>1.32||S<Ie(k,y)+.052||ot(k,y,.39)||!b&&(je(k,y)>.19||_t(As,k,y)>.81))continue;const q=t(),F=q<.24?7:q<.43?6:q<.51&&u>=8?10:u,A=f*(.68+t()*.75)*(1-.6*(w/d)**2)*(F===6?.89:F===9?1.07:1);o(k,S-.04-M*.056,y,F,A*(F===6?1.73:1.32),A,(F<8?.43:.73)+t()*.38)}}for(const[c,h,d,p,u]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])i(c,h,d,22+12*d*d,p,u,J(c,h)<17);for(let c=0;c<112;c++){const h=c*.27,d=(c%2?1:-1)*(9+t()*26),p=37+t()*10+z(h);pe(d,p)>Ie(d,p)&&i(d,p,1.34+t()*1.82,36,c%3?8:9,.57+t()*.28)}for(const c of xo.slice(2))for(const h of[-1,1]){const d=(c.w*.5+.18)*h,p=c.d*.5+1.56,u=c.x+T(c.rot)*d+z(c.rot)*p,f=c.z-z(c.rot)*d+T(c.rot)*p;je(u,f)<.25&&J(u,f)>11.5&&i(u,f,.95,19,h<0?8:6,.693,!0)}for(const c of b0){const h=Js(c,1.42);for(let d=0;d<h.length-1;d++){const p=h[d],u=h[d+1],f=Math.atan2(u.x-p.x,p.z-u.z);if(J(p.x,p.z)<15.3||cr(p.x,p.z))continue;const b=xl(p.x,p.z)||lr(p.x,p.z),g=c.name==="north"||c.name==="pond"||c.name==="cliff";if(t()>(b?.79:g?.72:.43))continue;const m=(c.width+1.03+t()**2*4.14)*(t()<.5?-1:1),v=p.x+T(f)*m,w=p.z+z(f)*m,k=.63+t()*1.76,y=b||t()<.33?6:t()<.67?8:t()<.66?9:10;i(v,w,k,12+10*k,y,(b?.68:.49)+t()*.45)}}for(let c=0;c<159;c++){const h=G*t(),d=1.55+t()**2*.37,p=T(h)*d,u=z(h)*d,f=.07+t()**1.6*.23;o(p,12.04,u,c%9?7:10,f*1.32,f,.66+t()*.22)}const a=n.leaves(),r=[],l=new Jt;for(const[c,h]of s){const d=U3(),p=new Float32Array(h.length*2),u=new Ko(d,a,h.length),f=new rs,b=new Je,g=x(0,1,0),m=x(),v=x();let w=80;for(let k=0;k<h.length;k++){const[y,S,M,q,F,L,A,R]=h[k];p[k*2]=q,p[k*2+1]=L*.29,f.compose(v.set(y,S,M),b.setFromAxisAngle(g,A),m.set(F,L,F)),u.setMatrixAt(k,f),l.setScalar(R),q===7&&(l.r*=.8,l.g*=.91,l.b*=.57),u.setColorAt(k,l),cr(y,M)&&(w=168)}d.setAttribute("kind",new _s(p,2)),u.computeBoundingSphere(),r.push({center:u.boundingSphere.center,m:u,far:w}),u.name="Wildflowers · "+c,e.add(u)}return c=>{const h=n.quality,d=h<1?.52:h<2?.77:1;for(const{center:p,m:u,far:f}of r){const b=p.distanceTo(c);u.visible=b<f*d,u.visible&&(u.count=Math.ceil(u.instanceMatrix.count*P(1,.16,j(30,f*d,b))*(h===0?.68:1)))}}}const Kt=12,N3=`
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
}`,Q3=vt+to+`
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
}`;function K3(){const n=ae(2421),e=[],t=[],s=[];for(let o=0;o<11;o++){const i=o*2.399+n()*.61,a=.018+n()*.186,r=.063+n()*.083,l=T(i),c=z(i),h=.008+n()*.013,d=.53+.52*n(),p=.58+.56*n(),u=e.length/3;for(const[f,b]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const g=a+r*f*f;e.push(l*g+c*h*b,f*d,c*g-l*h*b),t.push(f,p*(b<0?.81:1.06))}s.push(u,u+1,u+2,u+2,u+1,u+3,u+2,u+3,u+4)}return{pos:it(e,3),data:it(t,2),index:new jr(s,1)}}function Y3(n,e){const t=K3(),s={value:25},o=new Te({uniforms:{...n.uniforms,uReach:s},vertexShader:N3,fragmentShader:Q3,side:ct}),i=new Os;e.add(i);function a(p,u){const f=ae(4577+p*8192+u),b=[],g=[],m=p*Kt,v=u*Kt;let w=1/0,k=-1/0;for(let M=0;M<1680;M++){const q=m+f()*Kt,F=v+f()*Kt;if(J(q,F)<11.29||_t(As,q,F)>.43||je(q,F)>.34)continue;const L=pe(q,F);if(L<Ie(q,F)-.04||ot(q,F,.18))continue;const A=pe(q+.5,F)-pe(q-.5,F),R=pe(q,F+.5)-pe(q,F-.5),V=J(A,R);if(V>1.01||V>.65&&f()>.52)continue;const D=.5+.26*ke(q*.416,F*.416)+.31*ke(q*.19,F*.19);if(f()>.33+D||D<.15)continue;const U=(.119+.32*D)*(.41+f()*.65)*(1-j(.13,.4,je(q,F))),Q=C(.37+ke(q*.14,F*.14)*.34+.25*ke(q*.58,F*.58)+f()*.14);b.push(q,L-.024,F,U),g.push(f()*G,A,R,Q),w=Math.min(w,L),k=Math.max(k,L)}if(!b.length)return null;const y=new li;y.setAttribute("position",t.pos.clone()),y.setIndex(t.index.clone()),y.setAttribute("blade",t.data.clone()),y.setAttribute("tuft",new _s(new Float32Array(b),4)),y.setAttribute("detail",new _s(new Float32Array(g),4)),y.instanceCount=b.length/4,y.boundingSphere=new Ha(x(m+Kt*.5,(w+k)*.5,v+Kt*.5),J(Kt*.74,(k-w)*.5)+.72);const S=new Ut(y,o);return S.name="Meadow · "+p+","+u,i.add(S),S}const r=new Map;let l=500,c=500,h=-1,d=-1;return p=>{const u=n.quality;if(i.visible=u>0,!u||J(l-p.x,c-p.z)<2.2&&h===u&&n.density===d)return;l=p.x,c=p.z,h=u,d=n.density;const f=s.value=[0,13,23,30][u],b=ye(p.x/Kt),g=ye(p.z/Kt),m=Math.ceil(f/Kt)+1,v=new Set;for(let w=b-m;w<=b+m;w++)for(let k=g-m;k<=g+m;k++){if(J(p.x-(w+.5)*Kt,p.z-(k+.5)*Kt)>f+Kt*.76)continue;const S=w*1024+k;v.add(S),r.has(S)||r.set(S,a(w,k));const M=r.get(S);if(!M)continue;const q=M.geometry;q.instanceCount=Math.ceil(q.getAttribute("tuft").count*Math.min(1,(u===1?.47:u===2?.82:1)*d)),M.visible=!0}for(const[w,k]of r)v.has(w)||(k&&(k.visible=!1),r.size>72&&(k&&(i.remove(k),k.geometry.dispose()),r.delete(w)))}}class I3{constructor(e){this.r=e,B2(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new n2(e,t,s.sight);this.floor=K2(e,t);const i=Jh(e,t),a=$2(e,t,s,o);n3(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),R3(e,t,s),H3(e,t,s),F3(e,t,s),this.forest=O3(e,t,s,a);const r=W3(e,t),l=Y3(e,t);O2(o,s),U2(o),G2(o,s),o.finish(),e.shelter.attach(t),this.cranes=R2(e,t),this.grass=c=>{this.floor(c),this.forest(c),i(),r(c),l(c),o.update()},this.cave=c3(e,this.under,this.river),e.uniforms.uLampGrid.value=_2(),this.switch("surface")}r;surface=new Os;under=new Os;land=new ol;cave;zone="surface";stream=new Os;river=new Os;clouds=new Os;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const Pi=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,57,-9],[66,65,10],[59,26,26],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,74,-8],[71,76,17],[71,48,36],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,95,9],[79,91,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(n=>new Zs(n.map(([e,t,s])=>x(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function kl(n,e,t=0){const s=G*(n-Math.floor(n)-.5),o=s<0?-1:1,i=O(s)/E,a=C(e)*(Pi.length-1),r=Math.min(Pi.length-2,Math.floor(a)),l=a-r,c=b=>{const g=Pi[C(b,0,Pi.length-1)].getPoint(i);return g.x*=o,g},h=c(r),d=c(r+1),p=h.clone().lerp(d,l*l*(3-2*l));p.addScaledVector(d.clone().sub(c(r-1)),.5*l*(1-l)*(1-l)),p.addScaledVector(h.sub(c(r+2)),.5*l*l*(1-l));const u=p.clone().sub(x(0,.074,.025)).normalize(),f=t+(.0024*z(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return p.addScaledVector(u,f),p.y+=.0011*z(s*29+e*4)+.0018*z(s*9-e*1.7)+.0023*T(34*s)*j(.23,0,e),p.x+=.0034*z(e*E*2.7),p}function X3(n){const e=ae(6354),t=(o,i,a=0)=>{const r=kl(o,i,a),l=j(-.025,-.078,r.z),c=Math.exp(-((r.x-.004)**2/12e-5));return r.y+=l*(.0043*j(.4,0,i)-.0048*c+.0015*T(r.x*72)),r.z+=.0061*l*j(.05,.19,i)+.0019*c*l,r.x*=1.029+.016*z(42*r.y+31*r.z),r.y-=.005*j(.138,.21,r.y),r.z+=.0053*j(.12,.185,r.y),r},s=2236192;n.piece("head",o=>{const i=()=>$(s,.59+1.07*e());o.patch("combed",s,96,28,(c,h,d)=>d.copy(t(c,h)),38,1,(c,h)=>.54+.51*z(E*h)+.087*z(c*73));for(let c=0;c<153;c++){const h=c/153,d=.007+e()*.012,p=.0014+.0056*e(),u=.037*(e()-.51),f=e()*G;o.patch("combed",i(),3,16,(b,g,m)=>{const v=h+(b-.5)*d+g*u+z(E*g)*.007*T(h*24+f),w=p*(.16+z(E*b)*.94)*(.27+.87*z(E*g));m.copy(t(v,g,w))},1,1,(b,g)=>.6+.61*z(b*E)-.13*g)}const a=(c,h,d,p=!1,u=1)=>{const f=new Zs(c),b=e()*6.28,g=(e()-.5)*1.26,m=e()*.0013+3e-4;o.patch(p?"fringe":"combed",i().multiplyScalar(u),h>.0026?2:1,12,(v,w,k)=>{k.copy(f.getPoint(w));const y=d+g*w+.16*z(b+w*4.2),S=h*(v-.5)*(.64+z(E*w)*.54)*(1-.972*w**3);k.x+=S*T(y)+m*z(b+9*w),k.z+=S*z(y)+m*T(b+11*w),k.y+=S*.28*z(b+3*w)},1,1,(v,w)=>.89+.24*w)};for(let c=0;c<157;c++){const h=e(),d=(e()-.5)*.068,p=.006+e()*.017,u=Array.from({length:7},(f,b)=>{const g=b/6;return t(h+g*d,.017+g*.93,p*z(E*g)*(.86+.3*T(g*7.1)))});a(u,21e-5+e()*68e-5,h*G,!1,1.08)}{const c=ae(9397);for(let h=0;h<142;h++){const d=c(),p=c(),u=c(),f=(d-.5)*.104,b=j(.033,.052,O(f)),g=.1255-.018*b-.0038*T(f*121)+.0027*z(262*f)-.006*u,m=-.097+(g-.122)*.47+.021*(f/.054)**2,v=(f+.026*z(f*262))*.183,w=[x(f*1.15,.163-.011*b,-.064+.025*b),x(f+v,.152-.011*b,-.099+.021*b),x(f+.67*v,.136-.015*b,m-.002-.011*p),x(f+.29*v,g+.007,m-.005),x(f,g,m+.005)];a(w,16e-5+56e-5*p,.52*(d-.5),!1,1.44)}}for(let c=0;c<129;c++){const h=c%2===0?1:-1,d=h*e()*.117,p=e()-.5,u=.5+d,f=h*.009+p*.017,b=t(u,.079,8e-4);b.y-=.004+e()*.009,b.z-=.0016;const g=b.clone().add(x(-h*.003,-.004,.006)),m=b.clone().lerp(t(u+f,.132,.006),.53);m.x+=.0014*z(d*88+p*.32),m.z-=.003;const v=[g,b,m,t(u+f,.213,.009+.005*e()),t(u+f*.66,.33,.004),t(u,.57,.001)];a(v.reverse(),19e-5+58e-5*e(),.55*h,!1,2.21)}for(const c of[-1,1]){for(let p=0;p<50;p++){const u=e(),f=e()-.5,b=e(),g=e(),m=c*.5,v=[x(c*(.051+f*.026),.157+b*.021,-.046+.044*u),x(c*(.068+b*.009),.138+f*.028,-.072+.052*u),x(c*(.071+u*.008+b*.004),.099+f*.033,-.069+.054*u),x(c*(.071+u*.006+b*.005),.074+f*.028,-.059+.046*u),x(c*(.069+u*.004+.007*f),.037-g*.016,-.052+.038*u),x(c*(.061+u*.012+.009*f),.032-g*.046,-.039+.031*u+.012*f)];a(v,(p<17?.0039:.00116)*(.49+.88*b),m*E,!0,.78)}for(let p=0;p<42;p++){const u=e(),f=e(),b=e()-.5,g=e(),m=c<0?.007:0,v=[x(c*(.012+.029*u),.15+b*.011,-.084+.01*u),x(c*(.036+.019*u),.148+b*.018,-.109+.005*u),x(c*(.062+.013*u),.122+.028*b,-.095+.016*u),x(c*(.063+.018*u),.095+.014*b,-.078+.017*u),x(c*(.058+u*.022+.012*b),.073-.041*f-m,-.077+.016*u+b*.008)];p<12&&(v[1].x*=.76,v[2].x*=.78,v[3].x*=.81,v[4].x*=.82,v[2].z-=.015,v[3].z-=.017,v[4].z-=.021,v[4].y+=.034),a(v,(p<18?64e-5:.00128)*(.3+g),.56*c,!0,1.24)}for(let p=0;p<22;p++){const u=e(),f=e(),b=e()-.5,g=e(),m=p<9,v=m?.019+.024*u:.044+.031*u,w=m?.068+.049*f:.011+.072*f,k=m?-.089+.009*g:-.049+.031*g,y=[x(c*v,.164+f*.019,k+.054),x(c*(v+.017),.164+.014*b,k+.006*b),x(c*(.071+u*.014),.127+g*.027,k-.016*f),x(c*(.075+u*.021),.102+.029*b,k+.012),x(c*(.081+u*.016),.073+.03*b,k+.011),x(c*(.068+u*.021),w,k-.019*b+.008)];m&&(y[1].x*=.75,y[2].x*=.78,y[3].x*=.78,y[4].x*=.82,y[5].x*=.796,y[1].z-=.014,y[2].z-=.015,y[3].z-=.009,y[4].z-=.014,y[3].y+=.016,y[4].y=.091+w*.124),a(y,(p%4?84e-5:.00173)*(.54+f),.6*c,!0,1.17)}const h=ae(447+c*971),d=h()*.007;for(let p=0;p<5;p++){const u=p<2,f=p===0?-.005:p===1?.001:.011,b=.006+.0078*p+d,g=.056+f+(c>0?.002:-.004),m=u?.089-p*.034+h()*.012:.038-.014*(p-2)-.016*h(),v=u?0:.005+.0055*(p-2),w=[x(b*c,.171,-.053),x((b+.011)*c,.159,-.084+.004*p),x((g-.012)*c,.143,-.105+v),x(g*c,.116,-.104+v),x((g+.003)*c,.095,-.098+v),x((g+.012*h())*c,P(.091,m,.49),-.094+1.88*v),x((g-.01+h()*.021)*c,m,-.087+2.4*v)];for(let k=0;k<16;k++){const y=h()-.5,S=(h()-.5)*.003,M=h()-.5,q=w.map((F,L)=>{const A=L/6;return F.clone().add(x(c*y*(.003+.012*z(A*E))+.004*M*A,A*A*.026*M+.001*z(A*7+k),S-.002*y*A+A*A*(k%5===0?-.011*h():.003*y)))});a(q,(k<4?.00179:51e-5)*(.51+.76*h()),.36*c+.27*M,!0,.75+.52*h())}}for(let p=0;p<39;p++){const u=h(),f=h()-.5,b=h(),g=h(),m=-.061+.093*u,v=[x(c*.037,.168,.017),x(c*(.075+.009*b),.151+.018*f,m-.019),x(c*(.096+.009*b),.124+.022*f,m-.016),x(c*(.095+.012*b),.091+.031*f,m-.019),x(c*(.085+.023*b),.091-.064*g,m-.007+.017*f),x(c*(.071+.023*b+.016*f),.078-.113*g,m+.004*g+.024*f)];a(v,(p%9===0?.00112:57e-5)*(.64+h()*.61),c*.93+.7*f,!0,.97)}for(let p=0;p<60;p++){const u=e(),f=e(),b=(e()-.5)*.022,g=.5+c*(.3+.2*u),m=t(g,.05,.003),v=m.clone();v.y-=.017+.025*f,v.x-=c*.012*e(),v.z+=b;const w=v.clone().add(x(b,-.013*e(),.008*e())),k=[t(g,.58,.003),t(g+.013*c,.35,.011*e()),t(g,.18,.009),m,v,w];a(k,69e-5+e()*.0026,u*c*2,!0,.94)}}const r=o.frame(.002,.176,.065,Z(.645,.08,-.124));r.ball(0,-.008,0,.043,.033,.048,"hair",s,18);for(let c=0;c<4;c++){const h=r.frame(0,-.008+c*.0057,0,Z((c-1.5)*.048,c*.02,-.076+c%2*.147));h.cyl(0,0,0,.049-c*.001,.011,"knotband",$(4539984,.83+e()*.48),33),h.ring(0,.006,0,.049-c*.001,.049-c*.001,.0015,"knotband",$(5328720,.75+e()*.56),34,4)}const l=(c,h,d)=>{const p=P(-E*.5,E*.5,h),u=.035+z(p)*(.033+d)+.0025*z(7*c+5*p)*T(p),f=z(c)*(.043+d)*T(p)-.004*T(p*2),b=T(c)*(.048+d)*T(p)+.011;return x(f,u,b)};r.patch("combed",s,41,14,(c,h,d)=>d.copy(l(G*c+.5*h,h,0)),15,1);for(let c=0;c<64;c++){const h=G*c/64,d=.003+.007*e(),p=.108+.14*e();r.patch("combed",i(),3,11,(u,f,b)=>{b.copy(l(h+p*(u-.5)+.7*f+.19*z(h)*z(3*f),f,d*(.12+.88*z(E*u))))},1,1)}for(let c=0;c<39;c++){const h=c%2?-1:1,d=e()-.5,p=e()-.5,u=e(),f=h*1.71+u*.59,g=new Zs([l(f,.24,0),l(f,.45,.005),l(f+.064*h,.64,.005),x(h*(.036+.012*u),.059+.012*d,.019+.034*p),x(h*(.048+.009*u),.048+.012*d,.013+.039*p),x(h*(.055+.012*u+.009*p),.018+.03*d,.023+.048*p)]).getPoints(9);r.tube(g,g.map((m,v)=>(16e-5+25e-5*u)*(1-.89*(v/9)**2)),"hair",i(),3)}for(let c=0;c<111;c++){const h=G*e(),d=e(),p=c%3===0,u=.76*e(),f=Array.from({length:10},(b,g)=>{const m=g/9;return l(h+u*m,.026+(p?.58:.95)*m,.004+d*(p?.043:.016)*z(E*m*(p?.58:1)))});r.tube(f,f.map((b,g)=>(13e-5+28e-5*d)*(1-.91*(g/9)**4)),"hair",$(s,1.6+e()*.83),3)}}),n.piece("knot",o=>{for(const i of[-1,1]){const a=i>0?.205:.148,r=(l,c,h)=>{h.set((l-.5)*.033+i*(.009+.013*c)+.009*z(4.38*c+i),-.006-c*a+.004*z(5*l)+.004*i,.027+.036*z(c*2.1)+.006*z(l*E*2+c+i)+.0014*z(c*16+l)+.005*z(l*9-c*5))};o.patch("knotband",i>0?4671827:4277324,11,27,r,.089,.29,(l,c)=>.83+.22*z(E*l)-.19*c);for(const l of[.012,.982])o.tube(Array.from({length:21},(c,h)=>{const d=x();return r(l,h/20,d),d}),98e-5,"knotband",4802901,4);for(let l=0;l<14;l++){const c=x();r(e(),1,c),o.rod(c,c.clone().add(x(.002,-.008*e(),.001)),53e-5,13e-5,"knotband",6381155,3)}}o.ball(0,-.007,.034,.023,.018,.016,"knotband",4670283,14)},o=>["knotEnd",j(.035,.152,-o.y)])}const $3=[12947052,11499348,13079401,14394239];function zl(n){return n==="guide"||n==="vendor"?3:n==="elder"?2:n==="smith"||n==="villager"||n==="bandit"?1:0}function _3(n,e){const t=ae(3933),s=n.role==="smith",o=()=>$(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const a=t()-.5,r=a*.084,l=O(a)*2,c=t(),h=-.114+.022*l**1.84,d=-.027-.011*c+l*l*.008,p=(.52+t()*.98)*(s?.0013:.00176),u=(.015+t()*(s?.022:.046))*(1-.47*l*l);e.tube([x(r,d,h+.011),x(r*.99,d-.006,h),x(r*.94,d-u*.64,h-.003+c*.006),x(r*.82,d-u,h+.009)],[28e-5,p,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let a=0;a<(s?87:44);a++){const r=t(),l=.01+t()*.012,c=.003+.029*r,h=.009-.005*r+t()*.004,d=-.116+.015*r*r;e.tube([x(i*c,h,d+.009),x(i*(c+.002),h-.005,d),x(i*(c+.005),h-l*.68,d-.001),x(i*(c+.006),h-l*(.51+.66*r),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function Z3(n){const e=n.frame(0,0,-.009);e.loft([[-.092,.078,.062],[-.061,.094,.076,0,-.019],[-.028,.101,.091,0,-.022],[.011,.097,.114,0,-.019],[.038,.094,.114,0,-.012]],"linen",2368044,32,(t,s,o)=>(t.y-=o*.004*O(z(s)),t.z*=1+.036*z(7*s+2*o),.61+.22*T(2*o+s))),e.tube([x(-.078,.018,-.07),x(-.042,.024,-.118),x(0,.036,-.134),x(.042,.024,-.118),x(.078,.018,-.07)],.0035,"binding",8399654,5)}function J3(n,e){const t=ae(432+n.role.charCodeAt(0)*37),s=n.role==="smith",o=n.role==="elder",i=n.role==="guide",a=s||i,r=o?6510929:s?3354155:n.masked?1644829:2169886,l=n.masked?7610907:i?9091753:o?5002839:s?5521457:5849916,c=()=>$(r,.41+1.33*t()),h=(f,b,g=0)=>{const m=kl(f,b,g);return m.y-=j(.2,.95,b)*(o?.041:s?.015:i?.021:0),m.z+=j(.2,.95,b)*(o?.023:s?.012:i?.015:.004),m};e.patch("combed",r,a?61:36,a?19:13,(f,b,g)=>g.copy(h(f,b)),37,1,(f,b)=>.51+.54*z(E*b));const d=a?76:41;for(let f=0;f<d;f++){const b=f/d,g=.014+.021*t(),m=.007*t(),v=.021*(t()-.5);e.patch("combed",c(),2,a?11:7,(w,k,y)=>{y.copy(h(b+v*k+(w-.5)*g,k,.0011+m*(.147+.86*z(E*w))*z(E*k)))},1,1,(w,k)=>.61+.35*z(E*w)+.2*k)}for(let f=0;f<(a?107:50);f++){const b=t(),g=.05*(t()-.5),m=.004+.013*t(),v=Array.from({length:8},(y,S)=>h(b+S*g/7,S*.134+.029,m*z(S*.42))),w=32e-5+58e-5*t(),k=n.old&&t()<(s?.46:.64);e.tube(v,v.map((y,S)=>w*z(.04+S*.437)),"hair",k?$(11446172,.54+t()*.34):c(),3)}for(const f of[-1,1])for(let b=0;b<(a?34:21);b++){const g=t(),m=t()-.5,v=.037-t()*(n.woman?.084:.035),w=-.069+g*.051,k=n.old&&t()<.32;e.tube([x(f*(.048+m*.012),.167,w+.036),x(f*(.066+m*.018),.131,w-.003),x(f*(.071+.012*g),.098+m*.029,w),x(f*(.07+.01*g),.055+m*.019,w+.007),x(f*(.063+.01*g),v,w+.012+m*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",k?$(9406076,.3+.62*t()):c(),3)}const p=e.frame(0,o?.139:i?.157:s?.166:.181,o?.103:i?.085:s?.072:.061,Z(o?.88:.52,.041,-.068));p.ball(0,-.012,0,.048,.048,.042,"hair",r,15);const u=i?.061:s?.046:.05;p.ball(0,.044,0,u,.044,u,"hair",r,16);for(let f=0;f<31;f++){const b=p.frame(0,.045,0,f*G/31),g=u*(.93+.13*t());b.tube([x(.006,.046,0),x(.004,.037,.63*g),x(0,.013,g),x(-.004,-.011,g),x(-.006,-.033,g*.74),x(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let f=0;f<4;f++)p.ring(0,-.013+f*.006,0,.048,.048,.006,"binding",$(l,.6+.25*t()),19,4);if(n.woman||s){const f=i?14792818:8873802;p.rod(x(-.083,-.01,0),x(.098,.028,0),.002,.004,s?"binding":"metal",f,7),n.woman&&p.ball(.093,.027,0,.014,.011,.011,"metal",i?10142888:13408621,9)}n.masked&&Z3(e),(s||n.role==="villager")&&_3(n,e),(n.woman||n.masked)&&n.piece("knot",f=>{for(const b of[-1,1])f.patch("linen",l,5,14,(g,m,v)=>{v.set((g-.5)*.034+b*(.011+m*.024)+.012*z(m*5+b),-m*(b>0?.225:.173)-.014*g*g,.008+m*.077+.019*z(E*m)+.014*g+.013*z(g*4))},.04,.22,(g,m)=>.87+.29*z(2.1*g));if(f.ball(0,.001,.011,.023,.021,.017,"linen",$(l,.83),8),i)for(let b=0;b<19;b++){const g=b/19*G,m=z(g)*.035,v=T(g)*.021,w=.415+.173*t();f.tube([x(m*.6,0,v),x(m*.97,-.106,.062+v),x(m,-.21,.07+v),x(m*1.12,-.37,.115+v),x(m*.82,-w,.111+v)],[.005,.013,.012,.008,5e-4],"hair",c(),4)}},f=>["knotEnd",j(.064,.18,-f.y)])}function ed(n){if(mo(n,0),mo(n,1),mo(n,6),(n.hero||n.role==="smith"||n.woman)&&n.piece("head",e=>{for(const t of[-1,1])for(const s of[.00369,.01046,.0167,.0223]){const o=s<.008?.00389:.00324,i=-.1047+14*s*s,a=-.00498+.0016*(s/.0223)**2;e.frame(t*s,a,i,Z(-.08,-t*s*26,-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*o,.00185],[-.00429,o,.00227],[.002,o,.00238],[.006,.83*o,.00165]],"enamel",13547414,11,(r,l,c)=>.54+.32*z(c*.92))}}),n.hero){X3(n);return}n.piece("head",e=>J3(n,e))}const Sl=16053489,hr=5723218,Eo=(n,e)=>Math.exp(-(n*n)/(e*e)),Ri=.188,td=.332,dr=.179,V0=(n,e,t,s,o)=>n*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,Ml=n=>.151+.038*j(0,1,n),pr=n=>dr+.181*(.5-.5*T(n*E)),jl=n=>.097*z(E*n)*(.92+.14*n);function ql(n){n.piece("body",e=>{for(const t of[-1,1]){const s=t>0?"shirtBack":"shirt",o=(r,l,c)=>{const h=(r-.5)*2*t,d=O(h),p=h*1.571,u=C((l-.5)*2),f=C(l*2),b=.0028*z(24*h-5*l+T(l*4.5))+.0021*z(13*h+l*9),g=.006*T(l*76+5*h+z(8*h+l*5))+.003*T(l*119-5*h),m=(b+g*Eo(l-.218,.147)+.0016*ke(r*42,l*33))*j(1,.77,d)*j(1,.87,l);if(l<=.5){const U=.151+.011*Eo(f-.48,.27)+.007*Eo(f-.78,.138);c.set((U+m)*z(p),P(-.014,dr,f),t*(.118+.009*z(E*f)+m)*T(p));return}const v=Ml(u),w=P(.151*z(p),h*v,j(0,.8,u)),k=j(.67,1,d),y=.189*d,S=t>0?.398:.278,M=C(y/.087),q=.404-.046*j(.034,.203,y),F=P(S,q,t>0?j(.035,.088,y):M),L=t>0?.068*(1-j(.019,.091,y)):.139*(1-M**1.99),A=P(P(dr,F,u),pr(u),k),R=V0(.118*T(p),.143-.043*d,.121-.016*d,L,u),V=P(R,jl(u),d**3.15),D=.0052*T(34*d+u*11)*Eo(u-.729,.272)*j(.28,.68,d)*j(1,.86,d);c.set(w+m*h,A,t*(V+m+D))};e.patch(s,n.hero?Sl:15851464,60,42,o,1,1,(r,l)=>{const c=Eo(l-.47,.14)*(1-j(.01,.21,Math.min(r,1-r)));return(.73+.31*j(.111,.35,l))*(1-.38*c)*(.96+.057*z(r*22+3*l))});const i=(r,l)=>(o(.5+.5*r,1,l),l.y+=9e-4,l),a=Array.from({length:23},(r,l)=>i(.391+l*.605/22,x()));e.tube(a,.00214,"binding",4473415,5);for(let r=0;r<16;r++){const l=i(.412+.034*r,x()),c=i(.43+.034*r,x());l.y+=.0021,c.y+=.0021,e.rod(l,c,48e-5,6e-4,"binding",7695973,4)}}},e=>{if(e.y<.107)return["hip",.73*j(.107,0,e.y)];const t=j(.081,.149,O(e.x))*j(.106,.177,e.y);return[e.x<0?"capL":"capR",t]})}function z1(n,e){const t=e>0?0:.006,s=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(s.length=8);const o=d=>{const p=s.map((u,f)=>x(u[d]*e,u[d+1],u[d+2]-t*j(4,7,f)));return new Zs(p,!1,"catmullrom",.47)},i=o(0),a=o(3),r=(d,p,u,f=0)=>{const b=i.getPoint(p),g=a.getPoint(p),m=i.getTangent(p),v=x().crossVectors(g.clone().sub(b),m).normalize().multiplyScalar(e);u.copy(b).lerp(g,d);const w=.0029*z(d*E)+7e-4*T(p*44+d)+f;return u.addScaledVector(v,w),u},l=s.length*6,c=(d,p,u=0)=>r(d,p/l,x(),u);n.patch("binding",9863531,6,l,(d,p,u)=>{r(d*.355-.015,p*6.6/(s.length-1),u)},.041,.33,(d,p)=>.51+.25*z(d*E)),n.patch("binding",7693135,6,l,(d,p,u)=>{r(-.228*d,p*5.75/(s.length-1),u),u.y-=.024*d},.046,.35,()=>.57),n.patch("shirtBack",12960186,11,l,(d,p,u)=>{r(.03+d*(1.01+.3*j(0,.4,p)),p,u,-.007),u.y-=.004},.31,.746,()=>.72),n.patch("sleeve",16777215,10,l,(d,p,u)=>{const f=.23-.21*j(5.2,6.16,p*(s.length-1));r(P(f,1,d),p,u,.0014)},.263,.711,(d,p)=>1.02+.09*z(4.3*d)+.052*z(19*p));for(const[d,p]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const u=Array.from({length:l+1},(f,b)=>c(d>.5?d:d-.19*j(5.2,6.16,b/6),b,.0024));n.tube(u,p,"binding",d<.24?8089697:hr,4)}const h=Math.ceil(i.getLength()/.0076);for(let d=0;d<h;d++){const p=c(.874,l*(d+.07)/h,.0028),u=c(.873,l*(d+.69)/h,.0028);n.rod(p,u,49e-5,46e-5,"binding",8813421,3)}}function Tl(n){z1(n,1),z1(n,-1)}function Fl(n,e){const t=es(e),s=ae(t>0?782:971),o=Ri*t;n.piece("upper"+e,i=>{const a=(l,c,h)=>{const d=G*l+E*t*.5,p=z(d)*t,u=T(d),f=u<0?-1:1,b=.5+Math.asin(C(p,-1,1))/E,g=j(-.77,.87,p),m=j(.977,.406,c),v=.008*z(3*d+c*2.1)+.005*z(5*d-2*c)+.0041*T(2*d-7*c),k=(.0059*z(5*d-1.9*c+.56*T(11*c))+.0032*z(9*d-c*3.3)+.0018*T(d*14+c*4)+.0028*T(21*c+4*d)*Eo(c-.29,.21)+.0022*T(36*c-3*d)*Eo(c-.54,.29))*m,y=V0(Ri+.084*p,Ri+.073*p,.164+.071*p+.024*g,Ml(b),c),S=n.hero?V0(.011+.021*g+.006*u,.093+.037*g,.136+.197*g,pr(b),c):V0(.111+.018*g+.006*u,.163+.018*g,.17+.197*g,pr(b),c),M=V0(.092*u,.085*u,.101*u,f*jl(b),c);h.set(t*(y+k*p)-o,S-td+v*m,M+k*u)};i.patch("sleeve",n.hero?Sl:15326143,84,33,a,1,1,(l,c)=>{const h=G*l+E*t*.5;return(1-.28*j(.09,-1,z(h)*t)*j(.086,.655,c))*(.93+.071*z(c*7+l*9))});const r=(l,c)=>{const h=x();return a(l,c,h),h};for(const l of[.007,.051,.067,.95,.987])i.tube(Array.from({length:85},(c,h)=>r(h/84,l)),l<.01?.00222:.00106,"binding",l<.01?4670794:hr,4);i.patch("sleeve",7367009,48,6,(l,c,h)=>{a(l,0,h),h.x*=1-.46*c,h.z*=1-.35*c,h.y+=.028*c},.93,.15,()=>.65,!0);for(let l=0;l<46;l++){const c=s(),h=r(c,0);i.rod(h,h.clone().add(x(.003,-.008*s(),.001)),69e-5,9e-5,"binding",$(hr,.72+s()),3)}},i=>{const a=i.x*t+Ri,r=j(.276,.191,a)*(n.hero?j(-.177,-.153,i.y):j(-.17,-.144,i.y));return r>0?["cap"+e,r]:["fore"+e,.206*j(-.271,-.339,i.y)]})}const po=12552782,sd=9927008,od=12425335,Fa=6176043;function id(n,e){const t=new Zs([x(.086,.246,-.16),x(.102,.305,-.131),x(.111,.364,-.077),x(.11,.389,.006),x(.104,.348,.087),x(.064,.287,.122),x(.004,.21,.144),x(-.075,.134,.138),x(-.145,.064,.082),x(-.172,.034,.023)]),s=(o,i,a)=>{a.copy(t.getPoint(i));const r=t.getTangent(i),l=(o-.5)*.031,c=Math.atan2(r.x,Math.hypot(r.y,r.z));return a.x=e*(a.x+l*T(c)),a.y+=l*z(c),a.z+=e*.0024+.0014*z(E*o),a};n.patch("hide",od,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])n.tube(Array.from({length:34},(i,a)=>s(o,a/33,x())),.00198,"binding",Fa,5);for(const o of[0,1])n.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",po,7);n.frame(.099*e,.31,-.13,Z(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",po,14,4)}function ad(n){const e=ae(8168);n.piece("hip",t=>{const s=t.frame(0,.147,0);for(const r of[-1,1])id(s,r);const o=(r,l,c)=>{const h=2*r-1,d=.101+.097*j(0,.333,l)+.027*l,p=.091-.041*j(.127,.53,l),u=(.01*z(13*h+l*4.6)+.006*T(24*h-l*4))*(.26+.64*l),f=j(.316,.964,l);return c.set(h*d,.268-.717*l+.008*T(4*r+.6)*l+.028*j(.93,1,l)*h*h,-.188+.013*l-.092*f+h*h*p*j(0,.276,l)+u+.004*z(45*l+4*r)),c};s.patch("hide",$(13674117,1.38),42,48,o,1,1,(r,l)=>.95-.43*l+.097*z(6*r+5*l)-.26*j(.828,.97,l));for(const r of[0,1,2,3]){const l=d=>r<2?o(r,d,x()):o(d,r-2,x());s.tube(Array.from({length:41},(d,p)=>l(p/40)),.0046,"binding",5716778,6);const c=r<2?74:40,h=d=>{const p=r<2?o(r===0?.027:.973,d,x()):o(d,r===2?.017:.98,x());return p.z-=.0015,p};for(let d=0;d<c;d++)s.rod(h((d+.04)/c),h((d+.749)/c),96e-5,71e-5,"binding",$(sd,.72+.51*e()),3)}for(const r of[-1,1])s.ball(r*.081,.251,-.19,.006,.006,.0026,"metal",po,8);for(const r of[-1,1])s.ball(r*.169,.085,-.128,.006,.006,.0038,"metal",po,8);s.patch("hide",13216394,52,7,(r,l,c)=>{const h=r*G;c.set(.208*z(h),-.041+.061*l-.015*T(2*h),.175*T(h)-.024)},2,.37,(r,l)=>.54+.26*z(l*E));for(const r of[-.055,.007])s.ring(0,r,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,Z(.056,-.38,-.124));for(const r of[-1,1])i.box(.041*r,0,0,.006,.078,.008,"metal",po),i.box(0,.036*r,0,.081,.005,.008,"metal",po);i.rod(x(.041,0,-.004),x(-.016,0,-.004),.0026,.003,"metal",po,5);for(let r=0;r<3;r++)s.ball(.017-r*.021,-.022,-.202+.002*r,.0026,.0026,.002,"metal",2434088,6);const a=s.frame(-.198,-.055,-.011,Z(-.071,.366,.173));a.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",Fa,17),a.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let r=0;r<2;r++){const l=r===0?.042:-.014;a.rod(x(0,-.039,l),x(-.026,.114-.049*r,l),.012,.015,"metal",r===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*j(.084,-.29,t.y)*j(0,.17,O(t.x))]:["body",j(.084,.279,t.y)]),n.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const a=(s-.5)*G,r=.008*T(a*9-3.17*o)+.004*T(19*a+5*o);i.set((.189+.041*o+r)*z(a),.151-o*.29+.012*T(5*a)*o,(.135+.044*o+r)*T(a)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",j(.087,-.18,t.y)])}function nd(n){ql(n),n.piece("body",Tl),ad(n);for(const e of vs){const t=es(e);Fl(n,e),n.piece("upper"+e,s=>{const o=(i,a,r)=>{const l=i*G,c=.075+.006*z(E*a)+.0023*z(6*l+8*a);return r.set(c*z(l),-.224+a*.067+.008*T(l),c*1.044*T(l)),r};s.patch("sleeve",13944753,36,7,o,1,.35,(i,a)=>.83-.12*z(9*a));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(a,r)=>o(r/36,i,x())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,a,r)=>.894+.08*T(4*a)-.17*j(2,5,r))},s=>["fore"+e,.44*j(-.224,-.323,s.y)]);for(const s of[2,4])mo(n,s+(e==="R"?0:1));n.piece("fore"+e,s=>{const o=(i,a,r)=>{const l=G*i,c=.039+.028*a+.0028*T(39*a-1.78*z(l))+.004*z(a*E);return r.set(c*z(l),-.279+.193*a+.012*T(2*l+a),c*1.052*T(l)),r};s.patch("hide",13412487,32,31,o,1,.99,(i,a)=>.67+.17*T(4*i+a)+.06*z(a*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(a,r)=>o(r/28,i,x())),i<.8?.0044:.0033,"leather",Fa,6);for(let i=0;i<2;i++){const a=Array.from({length:31},(r,l)=>o(l/30,.16+i*.52+(i>0?-.49:.49)*l/30,x()).multiply(x(1.049,1,1.044)));s.tube(a,.006,"binding",$(Fa,.89+i*.36),6)}for(let i=0;i<4;i++){const a=.19+.19*i,r=o(.5-.25*t,a,x());s.ball(r.x*1.053,r.y,r.z,.0033,.0047,.0043,"metal",po,7)}})}}const si=16,oi=7,Ot=si+1,Qo=Ot*(oi+1),c0=.089,Br=-.333,Al=1.713,rd=x(),Di=x(),Ei=x(),T0=x(),cd=new rs,ld=x(),S1=x(),M1=x(),Bt=x(),j1=x(),q1=new Je,Ll=n=>"fold"+n,Cl=n=>n<Qo?-1:1;function Pl(n){const e=C((.151-n)/.411);return[.154+.069*e,.129+.045*e]}function Rl(n){const e=Cl(n),t=n%Qo,s=t%Ot/si,o=Math.floor(t/Ot)/oi,i=P(c0,Br,o),a=(2*s-1)*Al,[r,l]=Pl(i);return x(e*r*z(a),i,e*l*T(a))}function hd(n,e,t){const s=t<0?0:Qo,o=n.ids.size;for(let a=s;a<s+Qo;a++){const r=Rl(a);n.joint(Ll(a),"hip",r.x,r.y,r.z)}const i=n.joints.get("hip").pos.y;for(let a=e;a<n.geo.start;a++){const[r,l,c]=rd.fromArray(n.geo.p,a*3).toArray(),[h,d]=Pl(l-i),p=Oe(t*r/h,t*(c-.004)/d),u=C(.5+.5*p/Al)*si,f=C((c0-l+i)/(c0-Br))*oi,b=_(si-1,Math.floor(u)),g=_(oi-1,Math.floor(f)),m=o+g*Ot+b,v=a*4,w=u-b,k=f-g;n.indices[v]=m,n.indices[v+1]=m+1,n.indices[v+2]=m+Ot,n.indices[v+3]=m+Ot+1,n.weights[v]=(1-w)*(1-k),n.weights[v+1]=w*(1-k),n.weights[v+2]=(1-w)*k,n.weights[v+3]=w*k}}class T1{hip=x();axis=x();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const o=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=o.length(),o.normalize(),this.bend=C(Oe(-o.z,-o.y),-1.68,1.927),this.flex=Oe(o.x,J(o.y,o.z))}drape(e,t,s,o){const i=this.bend*s<0?P(.934,.978,t):P(.164,.331,t),a=.5*this.bend*i,r=.5*this.flex*(.81+t*.113);return q1.set(z(a)*T(r),-z(a)*z(r),z(r)*T(a),T(r)*T(a)),o.copy(e).sub(this.hip).applyQuaternion(q1).add(this.hip)}collide(e,t,s){const o=C(Bt.copy(e).sub(this.hip).dot(this.axis),0,this.length);Bt.addScaledVector(this.axis,-o);const i=Bt.lengthSq(),a=.097+.016*j(.011,.109,o)+.003*j(.24,.41,o);if(i>.18*.18)return;const r=ld.copy(t).sub(this.hip);r.addScaledVector(this.axis,-C(r.dot(this.axis),0,this.length));const l=r.lengthSq();if(l<.177*.177&&l>1e-5){r.normalize();const h=r.dot(Bt),d=P(.887,.31,j(.131,.177,Ze(l)))*a;if(h<d){const p=(d-h)*s;e.addScaledVector(r,p),Bt.addScaledVector(r,p)}}const c=Bt.lengthSq();c>=a*a||c<1e-7||e.addScaledVector(Bt,(a/Ze(c)-1)*s)}}function F1(n,e,t){const s=e%Ot,o=Math.floor(e%Qo/Ot);return Di.subVectors(n[s===si?e:e+1].p,n[s===0?e:e-1].p).normalize(),Ei.subVectors(n[o===0?e:e-Ot].p,n[o===oi?e:e+Ot].p),T0.crossVectors(Di,Ei),T0.lengthSq()<1e-10?t.identity():(T0.normalize(),Ei.crossVectors(T0,Di),t.setFromRotationMatrix(cd.makeBasis(Di,Ei,T0)),t)}class dd{nodes=[];edges=[];l=new T1;r=new T1;last=-1;constructor(){for(let e=0;e<2*Qo;e++){const t=Rl(e),s=e%Ot,o=Math.floor(e%Qo/Ot),i={p:t,v:x(),rest:t.clone(),goal:t.clone(),inv:new Je,edge:j(.128,.209,O(t.x)),weight:j(c0,-.106,t.y),blend:j(-.201,.201,t.x)};this.nodes.push(i);const a=(r,l)=>{const c=this.nodes[r];this.edges.push({a:i,b:c,len:i.p.distanceTo(c.p),stiffness:l})};s&&a(e-1,.338),o&&a(e-Ot,.369),s>1&&a(e-2,.143),o>1&&a(e-2*Ot,.169)}for(let e=0;e<this.nodes.length;e++)F1(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){const{b:o,animTime:i}=e,a=this.nodes,r=t<=0||this.last<0||Math.abs(i-this.last)>.162;this.last=i,this.l.update(o,"L"),this.r.update(o,"R");const l=C(e.walk+.58*e.air+s),c=j(1,6.7,e.speed),h=C(e.turnSpeed,-4,4),d=(.014+.061*c)*l+.097*s,p=z(i*3.71)+.44*T(i*5.13),u=_(.054,H(0,t)),f=r?1:H(1,Math.ceil(u*90)),b=u/f;for(let g=0;g<a.length;g++){const m=a[g],v=m.rest,w=m.goal,k=Cl(g),y=m.weight,S=C((c0-v.y)/(c0-Br));this.l.drape(v,m.edge,k,S1),this.r.drape(v,m.edge,k,M1),w.lerpVectors(S1,M1,m.blend).lerp(v,1-y);const M=S*S,q=z(5*i+17*v.x-4*S+k*.63)+.54*z(7.16*i+56*v.x-1.35*S);w.z+=M*((k<0?.27:1)*d+.0052*p+(.0026+.009*l)*q),w.x+=M*((.0062+.0049*l)*p+h*(k<0?.008:-.016)),w.y+=M*(.0026*q+H(0,k*d*.48)),r&&(m.p.copy(w),m.v.setScalar(0))}for(let g=0;g<f;g++){if(!r)for(const{p:m,v,weight:w,goal:k}of a){const y=43-21*w;v.addScaledVector(Bt.subVectors(k,m),b*y*y).multiplyScalar(1/(1+1.04*b*y)),m.addScaledVector(v,b)}for(let m=0;m<3;m++){for(const{a:v,b:w,len:k,stiffness:y}of this.edges){const S=Bt.subVectors(w.p,v.p).length();if(S<1e-6)continue;const M=C(S,k*.836,k*1.145);if(M===S)continue;const q=.5*(S-M)*P(y,.899,j(1.12,1.89,S/k))/S;v.p.addScaledVector(Bt,q*v.weight),w.p.addScaledVector(Bt,-q*w.weight)}for(const{p:v,v:w,weight:k,goal:y,rest:S}of a){if(k<.01)continue;const M=.014+.066*j(.06,-.29,S.y);Bt.subVectors(v,y),Bt.lengthSq()>M*M&&v.copy(y).add(Bt.setLength(M)),j1.copy(v),this.l.collide(v,y,k),this.r.collide(v,y,k),!r&&j1.distanceToSquared(v)>1e-6&&w.multiplyScalar(.73)}}}for(let g=0;g<a.length;g++){const m=a[g],v=o[Ll(g)];v.position.copy(m.p),F1(a,g,v.quaternion).multiply(m.inv)}}}const pd=5987430,Dl=8878186,Vi=5063225,A1=8155744,L1=15921129,pa=(n,e)=>Math.exp(-(n*n)/(e*e));function ud(n,e){const t=C(e)*(n.length-1),s=Math.min(n.length-2,Math.floor(t)),o=t-s,i=n[Math.max(0,s-1)],a=n[s],r=n[s+1],l=n[Math.min(n.length-1,s+2)];return a+.5*o*(r-i+o*(2*i-5*a+4*r-l+o*(3*(a-r)+l-i)))}function fd(n,e,t,s,o,i=20){const a=new Zs(e);n.tube(a.getPoints(i),t,s,o,5)}function md(n){const e=new Zs([x(.104,.258,.14),x(.126,.297,.108),x(.141,.334,.079),x(.15,.361,.042),x(.15,.369,.009),x(.146,.364,-.031),x(.14,.35,-.065),x(.126,.334,-.095),x(.091,.311,-.131),x(.057,.272,-.154),x(.011,.216,-.153),x(-.056,.133,-.128),x(-.121,.074,-.105),x(-.151,.031,-.074),x(-.164,-.008,-.009)]),t=e.getLength(),s=(i,a,r,l=0)=>{const c=e.getPointAt(a),h=e.getTangentAt(a),d=x(.6*C(c.x/.17,-1,1),j(.214,.353,c.y)*j(.139,.036,O(c.z)),C(c.z/.068,-1,1)),p=x().crossVectors(h,d).normalize(),u=x().crossVectors(p,h).normalize(),f=l+.003*z(i*E)+67e-5*z(a*E*15+i*2);return r.copy(c).addScaledVector(p,.035*(i-.5)).addScaledVector(u,f)},o=Math.ceil(t/.007);n.patch("hide",$(16777215,1.26),8,o,s,.17,.97,(i,a)=>.81+.153*z(E*i)+.074*T(a*31));for(const i of[.03,.97]){n.tube(Array.from({length:o+1},(l,c)=>s(i,c/o,x())),.0018,"binding",6309428,5);const a=Math.round(t/.008),r=i<.5?.112:.888;for(let l=0;l<a;l++)n.rod(s(r,(l+.03)/a,x(),.001),s(r,(l+.64)/a,x(),.001),71e-5,57e-5,"binding",9926487,3)}}function gd(n){ql(n),n.piece("body",e=>{Tl(e),md(e);const t=e.frame(.074,.292,-.15,Z(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",A1),t.box(0,s*.021,0,.039,.004,.005,"metal",A1),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(x(0,.02,-.003),x(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*j(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",j(.082,.143,e.x)*j(.257,.355,e.y)]:null)}function bd(n){n.piece("body",e=>{const t=ae(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let o=0;o<6;o++){const i=o*1.53,a=(l,c,h)=>{const d=G*l,p=-.038+.015*o+.012*z(d+i)+.007*z(d*3+i)+.036*(c-.5),u=.0042*z(E*c)+.0024*z(d*3+c*8+i)+.0011*T(d*23+6*c+i);h.set((.172+.0012*o+u)*z(d),p,(.141+.0011*o+u)*T(d))};e.patch("trouser",$(12763847,.85+.18*t()),49,6,a,.92,.34,(l,c)=>.57+.46*z(c*E));const r=Array.from({length:51},(l,c)=>{const h=x();return a(c/50,.05,h),h});e.tube(r,.0016,"binding",$(Vi,.62+t()*.46),4)}const s=e.frame(.045,.001,-.139,Z(-.1,-.035,.12));s.ball(.016,0,0,.037,.029,.019,"linen",Vi,13);for(let o=0;o<4;o++)s.frame(0,0,-.008,Z(.1,0,.58)).ring(.016,o*.007-.009,.0015*z(o*2),.032,.019,.005,"binding",$(Vi,.58+.19*o),19,6)},e=>["hip",.82*j(.057,-.065,e.y)]),n.piece("strap",e=>{const t=ae(484);for(const s of[-1,1]){const o=(i,a,r)=>{const l=s>0?.192:.227;r.set((i-.5)*.049+s*a*.027+.005*z(6*a+5*i),-a*l+.007*z(7*i)*a**6,-.014-.006*a+.005*z(9*i+a)+.006*s)};e.patch("trouser",12366759,12,21,o,.27,.53,(i,a)=>.78+.22*z(7*i)-.26*a);for(let i=0;i<27;i++){const a=x();o(t(),1,a),e.rod(a,a.clone().add(x(.003,-.019*t(),.006*t())),.001,17e-5,"binding",$(Vi,.72+t()),4)}}})}function vd(n){const e=ae(7522);for(const t of[-1,1]){const s=n.geo.start;n.piece("hip",o=>{const i=(r,l,c)=>{const h=(r-.5)*E*(.755+.292*(2*r-1)**4),d=O(z(h)),p=1-l,u=.0051*z(32*r+1.63*l)+.0028*T(67*r-2.3*l)+.0031*T(52*r*l*.49),f=p**8*(.0013*T(99*r)+9e-4*z(127*r)+.0017*T(27*r)),b=.151-p*(t<0?.412-.036*r:.425-.014*d)+f,g=.153+p*.068,m=.129+p*.046;c.set(t*z(h)*(g+u*p),b,t*(m*Math.sign(T(h))*O(T(h))**.76+u*.61)+p*.007)};o.patch(t<0?"hemFront":"hemBack",L1,55,27,i,1,1,(r,l)=>.82+.14*z(r*20+l*3)+.133*(1-l));const a=(r,l)=>{const c=x();return i(r,l,c),c.z+=.0019*t,c};o.tube(Array.from({length:68},(r,l)=>a(l/67,.01)),.0021,"binding",5591114,4);for(let r=0;r<147;r++){const l=e(),c=a(l,0);o.rod(c,c.clone().add(x(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",$(pd,.58+e()*.96),3)}for(const r of[.012,.988]){const l=Array.from({length:24},(c,h)=>a(r,h/23));o.tube(l,.002,"binding",4539201,4)}if(t===-1){o.patch("hemBack",$(L1,.76),15,24,(l,c,h)=>{i(l*.304,c,h),h.y-=.069*(1-c),h.x-=.0036,h.z+=.0067},.56,.79);for(const l of[.238,.251]){const c=Array.from({length:36},(h,d)=>{const p=a(l,d/35);return p.z-=9e-4,p});o.tube(c,.0015,"binding",l<.25?4736586:5722711,4)}const r=(l,c,h=0)=>{const d=a(.67+.189*l+.008*c,.092+.214*c+.008*l);return d.z-=h+.0017,d.x-=h*.51,d};o.patch("hemBack",14144465,12,9,(l,c,h)=>{h.copy(r(l,c))},.46,.38);for(const l of[0,1])for(const c of[!0,!1])for(let h=0;h<8;h++){const d=(h+.14)/8,p=(h+.62)/8,u=l?.969:.035,f=l?1.02:-.009,b=c?r(d,u,.0015):r(u,d,.0015),g=c?r(p,f,3e-4):r(f,p,3e-4);o.rod(b,g,.00106,78e-5,"binding",$(Dl,.82+.75*e()),3)}}}),hd(n,s,t)}}function yd(n,e){const t=es(e),s=ae(t>0?782:971);Fl(n,e),n.piece("fore"+e,o=>{const i=(a,r,l)=>{const c=G*a+t*E*.5,h=.0019*z(31*r+1.78*z(c+3*r))+.0015*T(59*r+T(c)),d=.033+.012*r-.001*z(r*E)+h;l.set(d*z(c),-.274+.149*r+.0043*T(c*2+r),d*1.12*T(c))};o.patch("wrap",9928048,31,23,i,1,1,(a,r)=>1-.36*pa(r,.024));for(let a=0;a<6;a++){const r=(c,h,d)=>{const p=G*c+E/2*t,u=C((a+.17+.55*z(p+a*2)+h*.74)/6,0,1);i(c,u,d);const f=.0026+52e-5*a+.0013*z(E*h)+.001*T(11*p+a);d.x+=z(p)*f,d.z+=T(p)*f};o.patch("hide",$(15063250,.73+.33*s()),28,4,r,1,.39,(c,h)=>.72+.27*z(E*h));const l=Array.from({length:29},(c,h)=>{const d=x();return r(h/28,.081,d),d});o.tube(l,.0016,"binding",5717552,4)}},o=>o.y>-.048?["upper"+e,j(-.045,.063,o.y)]:null),mo(n,e==="R"?2:3),mo(n,e==="R"?4:5)}function xd(n,e){const t=es(e),s=ae(t>0?181:295);n.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,a,r)=>{const l=G*i+E/2*t,c=.88+.086*j(.016,.28,a)-.053*j(.55,.92,a),h=ud([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],a),d=j(.72,.17,a),p=.002*z(l*8-4*a)+.003*z(l*6+a*1.27)+.0039*d*z(58*a+3.3*l+z(l*3))+d*.0023*z(79*a-2*l-a*7),u=-.581+a*.671+.0045*d*T(l*3+4*a);r.set((h+p)*z(l)*c,u,(h*1.068+p)*T(l)-.018*pa(u+.43,.13))},1,1,(i,a)=>.95+.032*z(a*64+3*i)-.24*j(.4,.74,a))},o=>o.y>-.058?["hip",j(-.058,.079,o.y)]:o.y<-.317?["shin"+e,j(-.33,-.518,o.y)]:null),n.piece("shin"+e,o=>{const i=(a,r,l)=>{const c=G*a+E*.5*t,h=.044+.022*j(0,1,r)+.0031*z(r*50+1.6*T(c)+1.05*z(c+4*r))+.001*z(c*7+r);l.set(h*z(c),-.435+.303*r+.007*T(c*2+4.7*r),(h+.002)*T(c)+.006*(1-r))};o.patch("wrap",16775154,36,36,i,1,1,(a,r)=>.89+.096*z(24*r+a*4)-.13*pa(r,.13)-.14*pa(r-1,.038));for(let a=0;a<6;a++){const r=a%2===0,l=.078+a*.162,c=(h,d,p)=>{const u=C(l+.089*(d-.5)+.052*z(G*h+(r?.36:3.1)+t*.3));i(h,u,p);const f=G*h+E*.5*t,b=.002+.001*z(d*E);p.x+=z(f)*b,p.z+=T(f)*b};o.patch("wrap",$(16774899,.93+.28*s()),34,4,c,.81,.14,(h,d)=>.76+.23*z(E*d)),o.tube(Array.from({length:33},(h,d)=>{const p=x();return c(d/32,.015,p),p}),.0012,"binding",Dl,3)}for(const a of[.01,.99]){const r=Array.from({length:41},(l,c)=>{const h=x();return i(c/40,a,h),h});o.tube(r,.003,"binding",a>.5?7431507:5523258,5)}}),n.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.042),a=r=>j(-.129,-.204,r);i.loft([[-.102,.052,.129,0,-.061],[-.098,.06,.138,0,-.061],[-.089,.06,.137,0,-.061],[-.081,.061,.137,0,-.06],[-.073,.059,.134,0,-.061]],"binding",7430738,32,(r,l,c)=>(r.y+=.013*a(r.z)+.002*T(l*6),.58+.29*z(1.2*c))),i.loft([[-.079,.059,.135,0,-.057],[-.068,.058,.137,0,-.059],[-.049,.055,.131,0,-.057],[-.038,.054,.126,0,-.052],[-.03,.057,.117,0,-.046],[-.019,.055,.09,0,-.022],[.006,.053,.074,0,-.009],[.014,.054,.058],[.029,.051,.057],[.035,.054,.059]],"shoe",4471348,38,(r,l,c)=>(r.y+=.012*a(r.z),r.x+=.003*T(5*l+c*.5),.75+.09*T(l*6+c)));for(const r of[-1,1]){const l=r*.051;fd(i,[x(.05*r,-.004,-.031),x(l,-.036,-.091),x(.044*r,-.044,-.14),x(0,-.036,-.177)],.002,"binding",7627857)}for(let r=0;r<4;r++){const l=-.061-r*.014;i.tube([x(-.043,-.026,l),x(0,.008-.009*r,l-.012),x(.043,-.029,l)],[.003,.005,.003],"binding",5456952,5)}for(const r of[0,1])i.ring(0,.025+r*.006,0,.054,.06,.0045,"binding",5588536,32,6);for(let r=0;r<41;r++){const l=r*G/41;i.ball(.061*z(l),-.08+.013*a(-.06+.137*T(l)),-.06+.137*T(l),.0016,.0018,.0021,"binding",12691331,5)}},o=>o.y>-.01?["shin"+e,.76*j(-.018,.054,o.y)]:null)}function wd(n){gd(n),vd(n),bd(n);for(const e of vs)xd(n,e),yd(n,e)}const Ds=(n,e,t,s,o,i)=>({coat:n,inner:e,sash:t,sleeve:s,legs:o,hem:i}),kd={hero:Ds(6710900,11182230,5261120,11050638,5721158,7368047),smith:Ds(5985617,9995636,6177072,10718323,5130307,7102803),vendor:Ds(9986121,15124368,6436405,13939340,6305839,13867103),elder:Ds(4544606,12367013,6374967,10787466,3291717,7568759),guide:Ds(15920602,10205627,4486532,12045516,10860732,13809793),hunter:Ds(5264953,11314561,4337443,9533020,4735536,9144934),bandit:Ds(3617857,5250596,6957346,4274500,2697011,8139824),stranger:Ds(2236715,10060648,7609378,4535616,2630442,12023112),villager:Ds(4546149,12296323,6706235,8943718,5131331,7960936)},O0=11637864,zd=3682358,Aa=6768176;function Uo(n,e,t,s,o=.046,i=7,a=0,r=[-E,E]){n.loft(e,"linen",t,s,(l,c,h)=>{const d=i*c+l.y*8+a,p=T(d)*.62+T(d*2+z(c*3))*.35+.4*z(3*d+c*2),u=1+o*p,f=e[h][3]||0,b=e[h][4]||0;return l.x=f+(l.x-f)*u,l.z=b+(l.z-b)*u,l.y+=o*.14*T(c*3+l.y*5.1),.91+.12*p-.17*+(h===0)},r)}function F0(n,e,t,s,o,i,a=1,r=!1){const l=(c,h,d)=>{for(let p=1;p<e.length;p++){const u=(f,b)=>{const g=e[f],m=e[_(e.length-1,f+1)].clone().sub(e[H(0,f-1)]),v=Math.atan2(m.y,m.x);return x(g.x-b*c*z(v),g.y+b*c*T(v),g.z+h*a)};n.panel(u(p-1,-1),u(p,-1),u(p,1),u(p-1,1),o,d,e[p-1].distanceTo(e[p]),c*2)}};l(t/2,0,i),r&&l(t*.395,s,$(i,.75))}function Sd(n,e){const t=n.woman,s=n.role==="smith",o=n.hero||n.role==="stranger"||n.role==="guide",i=t?.911:s?1.06:1;n.piece("body",a=>{Uo(a,[[-.058,.148,.104],[-.022,.154,.107],[0,.154,.109],[.021,.14,.109],[.044,.15,.121],[.062,.19,.139],[.089,.17,.125],[.115,.183,.126],[.15,.181,.123],[.202,.188,.131],[.25,.199,t?.149:.136,0,t?-.012:0],[.309,.214,.125],[.335,.222,.115],[.354,.213,.113],[.371,.178,.099],[.383,.103,.087],[.385,.042,.042]].map(([d,p,u,f,b])=>[d,p*i,u,f,b]),e.coat,o?52:28,.046,9,.33);const l=a.frame(0,0,-.001);l.loft([[.337,.094,.079],[.386,.095,.078],[.407,.077,.068],[.408,.051,.052]],"linen",$(e.inner,.76),24);for(const d of[1,-1]){const p=d===1?0:.012,u=[x(d*.056,.408,-.046),x(d*.049,.36,-.109),x(d*.024,.323,-.14),x(0,.291,-.153),x(-d*.004,.278,-.158)];F0(l,u,.031,.002,"linen",e.inner,-1);const f=[x(d*.086,.397,-.036),x(d*.076,.355,-.106),x(d*.047,.312,-.146-p),x(0,.253,-.159-p),x(-d*.037,.207,-.143-p),x(-d*.101,.12,-.112),x(-d*.139,.066,-.077)];if(t)for(const b of f)b.y<.32&&b.y>.2&&(b.z-=.028);d===1&&f.splice(4),F0(l,f,.05,.003,"linen",e.hem,-1,!0),o&&l.tube(f,.002,"binding",$(e.hem,.75),5)}a.loft([[-.066,.178,.124],[-.046,.188,.129],[.054,.186,.132],[.068,.18,.123]],"linen",$(e.sash,.62),24);const c=ae(8241);for(let d=0;d<6;d++)a.frame(0,-.041+d*.018,0,Z((c()-.55)*.24,.12,(c()-.47)*.19)).loft([[-.017,.185,.136],[-.012,.196,.142],[.002,.199,.144],[.017,.186,.138]],"binding",$(e.sash,.71+c()*.52),o?36:20,(u,f,b)=>(u.y+=.006*T(f*3+d),b===1?.61:1));if(a.loft([[-.015,.194,.144],[-.011,.201,.146],[.014,.201,.146],[.019,.195,.144]],"leather",e.sash,32),n.hero||n.masked||n.role==="hunter"){const d=[x(.185,.352,.041),x(.164,.375,.025),x(.147,.376,-.054),x(.122,.329,-.106),x(.088,.286,-.15),x(.039,.219,-.176),x(-.021,.152,-.163),x(-.084,.076,-.139),x(-.154,-.014,-.112),x(-.184,-.033,-.067)];F0(a,d,.044,.002,"leather",8738363,-1,!0);const p=a.frame(.076,.27,-.162,Z(.05,-.24,-.66));for(const u of[-1,1])p.box(.026*u,0,0,.005,.068,.011,"metal",O0),p.box(0,.032*u,0,.056,.005,.011,"metal",O0),p.cyl(0,.066*u,0,.004,.009,"metal",O0,7);a.tube([x(.175,.356,.035),x(.164,.353,.077),x(.141,.285,.146),x(.023,.127,.154),x(-.159,-.016,.092)],.021,"leather",6110248,8)}const h=a.frame(.035,.001,-.151,.21);h.ball(.019,0,0,.038,.032,.022,"linen",e.sash,11);for(const d of[-1,1])h.patch("linen",e.sash,5,7,(p,u,f)=>{f.set((p-.5)*.056+d*u*.044+.008*z(12*u+p),-u*(.23+d*.032)+p*p*.018,-.019-u*.039+.006*z(p*9)*T(u*4))},.062,.25);if(s){const d=[x(-.071,.386,-.055),x(-.06,.338,-.115),x(-.064,.241,-.151),x(-.101,.183,-.14)];F0(a,d,.033,.004,"leather",Aa,-1),F0(a,d.map(p=>x(-p.x,p.y,p.z)),.033,.004,"leather",Aa,-1),a.patch("leather",7817005,12,12,(p,u,f)=>f.set((p-.5)*(.186+.236*u),.24-.61*u,-.154+.051*(2*p-1)**2-.083*u),.411,.63)}if(n.masked){for(let d=0;d<6;d++)a.frame(0,.212+d*.018,0,Z(0,0,d%2?.16:-.11)).loft([[-.03,.198,.157],[-.026,.203,.168],[.001,.203,.162],[.012,.2,.153]],"metal",d%2?3419700:4341061,20);for(let d=0;d<4;d++)a.ring(0,.364+d*.014,0,.109,.096,.028,"linen",$(e.coat,.49+d*.17),19,6)}},a=>a.y<.02?["hip",.61*j(.019,-.069,a.y)]:null)}function C1(n,e,t){const s=es(t),o=n.hero||n.role==="stranger",i=o?27:14;n.piece("thigh"+t,a=>{Uo(a,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],e.legs,i,.093,6,s)},a=>a.y>-.066?["hip",j(-.066,.07,a.y)]:a.y<-.366?["shin"+t,.74*j(-.37,-.514,a.y)]:null),n.piece("shin"+t,a=>{Uo(a,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],e.legs,i,.092,6,.5);const r=n.hero?9667182:n.masked?4863798:e.sash,l=h=>.054+.019*j(0,.84,h),c=[];for(let h=0;h<=10;h++){const d=h/10,p=l(d)+.006*O(z(d*17.1));c.push([-.431+.326*d,p,p*1.04,0,.014*(1-d)])}Uo(a,c,r,i,.048,6,.13);for(let h=0;h<(o?10:5);h++){const d=h/(o?9:4),p=l(d)+.003,u=a.frame(0,-.405+.285*d,.014*(1-d),Z(T(h*2.43)*.137,h*.19,(h%2?-.179:.282)*s));u.loft([[-.021,p,p*1.06],[-.015,p+.005,p*1.06+.005],[.013,p+.005,p*1.07+.005],[.022,p,p*1.06]],"binding",$(r,.78+.21*z(h*2)+.18),o?14:10,(f,b,g)=>g===0?.53:1),h%3===0&&u.ring(0,-.016,0,p+.004,p*1.1,.006,"leather",$(Aa,.7),14,4)}},a=>a.y>-.067?["thigh"+t,.92*j(-.067,.065,a.y)]:null),n.piece("foot"+t,a=>{const r=n.masked?2696497:zd,l=a.frame(0,0,0,-s*.058);l.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,i,(c,h,d)=>(c.y+=.017*j(-.14,-.19,c.z),d===0?.48:.83)),l.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",r,i,(c,h,d)=>(c.y+=.013*j(-.132,-.178,c.z),d===1?.56:1)),l.ring(0,.017,0,.055,.069,.009,"linen",$(r,1.35),i,5);for(let c=0;c<4;c++){const h=-.05-c*.012;l.tube([x(-.046,-.034,h),x(0,.002-.007*c,h-.016),x(.049,-.031,h)],[.004,.005,.004],"linen",6378313,4)}l.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},a=>a.y>-.011?["shin"+t,j(-.014,.054,a.y)]:null)}function Md(n,e,t){const s=es(t),o=n.hero||n.role==="stranger",i=o?28:16,a=$3[zl(n.role)],r=n.masked?3617597:a,l=n.masked?4010291:6769210,c=n.woman?.117:.097;if(n.piece("upper"+t,h=>{const p=-(n.role==="smith"?.2:.32);if(Uo(h,[[p,.087,.086],[p+.021,c,c],[p+.045,.099,.097],[-.134,.086,.093],[-.085,.087,.104],[-.029,.084,.098],[.009,.08,.091],[.043,.062,.071],[.061,.031,.049],[.061,.001,.001]],e.coat,i,.065,7,s),h.ball(0,-.207,0,.053,.124,.056,"skin",r,i/2+1),h.loft([[p-.005,c,.103],[p-.001,c+.005,.105],[p+.021,c+.005,.103],[p+.025,c,.099]],"linen",e.hem,i,(u,f,b)=>(u.y+=.008*T(f*3+s),b===0?.5:1)),n.masked)for(let u=0;u<3;u++){const f=h.frame(0,.011-u*.044,0,Z(0,0,-s*.21));f.loft([[-.05,.105,.119],[-.035,.105,.114],[.022,.099,.116],[.06,.074,.097]],"metal",4537152,13),f.ring(0,-.037,0,.105,.116,.006,"metal",O0,14,4)}},h=>h.y>-.061?["body",.77*j(-.076,.065,h.y)*j(.04,-.068,h.x*s)]:h.y<-.265?["fore"+t,.35*j(-.268,-.33,h.y)]:null),n.piece("fore"+t,h=>{n.role!=="smith"&&h.loft([[-.254,.032,.034],[-.166,.034,.037],[-.08,.051,.054],[.006,.055,.055],[.061,.046,.055]],"skin",r,i),n.role!=="smith"&&!n.hero&&Uo(h,[[-.146,.047,.051],[-.126,.06,.058],[-.104,.056,.063],[-.079,.067,.069],[-.057,.062,.065],[-.037,.073,.071],[-.006,.071,.07],[.071,.062,.065]],e.sleeve,i,.097,6,s);const p=n.masked||n.role==="smith"?.185:n.hero?.125:.152;h.loft([[-.276,.042,.046],[-.22,.045,.048],[-.26+p,.066,.067]],"leather",$(l,.8),i);for(let u=0;u<(o?7:4);u++){const f=u/(o?6:3),b=.04+f*.016,g=h.frame(0,-.255+p*f,0,Z(.29*T(u*2),.04,s*(u%2?.205:-.22)));g.loft([[-.021,b,b+.003],[-.018,b+.006,b+.008],[.015,b+.005,b+.008],[.02,b,b+.004]],"binding",$(l,.9+.34*T(u*2)),15,(m,v,w)=>w===0?.46:1),(u===0||u===(o?6:3))&&g.ring(0,0,0,b+.007,b+.008,.004,"leather",4796458,14,4)}if(o)for(const u of[-1,1])h.frame(0,-.181,0,Z(.25*u,0,-u*.51)).ring(0,0,0,.058,.058,.0045,"leather",$(9729117,.91),17,4)},h=>h.y>-.064?["upper"+t,j(-.057,.07,h.y)]:null),!n.masked){mo(n,t==="R"?2:3),n.role==="smith"&&mo(n,t==="R"?4:5);return}n.piece("hand"+t,h=>{const d=n.masked?"leather":"skin";h.loft([[-.106,.016,.037],[-.087,.026,.043],[-.056,.027,.045],[-.026,.027,.04],[.011,.032,.035]],d,r,14,(p,u,f)=>f===0?.59:.93);for(let p=0;p<4;p++){const u=-.03+.021*p,f=.066+(p===1?.012:p===3?-.013:0),b=$(r,.96-p*.042),g=x(.009*s,-.082,u),m=x(.012*s,-.093-f*.47,u-.002),v=x(-.005*s,-.09-f*.88,u+.003),w=x(-.023*s,-.091-f*.859,u+.007);h.tube([g,m,v,w],[.011,.011,.009,.007],d,b,o?7:5),h.ball(w.x,w.y,w.z,.007,.008,.008,d,b,6)}h.tube([x(-.012*s,-.031,-.023),x(-.024*s,-.062,-.046),x(-.028*s,-.089,-.041),x(-.032*s,-.1,-.03)],[.018,.016,.012,.009],d,r,7),h.ball(-.033*s,-.1,-.031,.01,.01,.011,d,r,7)})}function jd(n,e){const t=n.hero||n.role==="guide"||n.role==="stranger",s=ae(48),o=n.hero?.423:n.woman?.82:n.loose?.682:.391,i=(a,r)=>.94+.066*T(12*a+.65*r)+.09*z(18*a+1.95*r);n.piece("hip",a=>{Uo(a,[[-.233,.232,.16,0,.023],[-.195,.224,.163,0,.018],[-.108,.203,.151,0,.012],[.001,.194,.145],[.09,.175,.128],[.135,.172,.12]],$(e.coat,.78),34,.058,8)},a=>["thigh"+(a.x<0?"L":"R"),j(.04,-.244,a.y)*.86*j(0,.102,O(a.x))]);for(const a of vs){const r=es(a);n.piece("robe"+a,l=>{const c=o*(n.hero?a==="R"?.88:.935:a==="R"?.774:.889),h=(d,p,u)=>{const f=P(a==="L"?-1.748:-1.923,1.018,d),b=.193+.076*p+.018*z(f*7.2+p*2),g=.013*T(19.4*d+1.1*p)+.011*T(d*33-p*.7),m=.146+.057*p+.014*O(z(4*d+p));u.set(r*((b+g)*T(f)-.122-p*.017),-c*p+(n.hero?.018:.067)*p*p*z(d*3.4+r)-.016*d,(m+g)*z(f)+p*.024)};if(l.patch("linen",e.coat,t?28:15,t?11:6,h,.589,c,(d,p)=>i(d,p)*(.86+.13*p),a==="L"),l.patch("binding",$(e.hem,.88),19,1,(d,p,u)=>{h(d,.957+.045*p,u),u.x+=r*.003,u.z+=.003*(d-.6)},.58,.028),t){for(let d=0;d<42;d++){const p=s(),u=x();h(p,1,u),l.rod(u,u.clone().add(x(.003,-s()*.014,.001)),93e-5,14e-5,"linen",$(e.hem,1.15),3)}a==="L"&&n.hero&&l.patch("linen",5068903,6,4,(d,p,u)=>{h(.125+d*.168,.66+p*.183,u),u.x-=.003,u.z-=.004},.11,.095)}},l=>l.y>-.157?["hip",j(-.157,.018,l.y)*.95]:["robeEnd"+a,j(-.25,-.424,l.y)])}n.piece("back",a=>{const r=(l,c,h)=>{const d=(l-.5)*2,p=c*.015*z(25*l-c*3)+.01*T(39*l)*c,u=o*(1.074-.218*d*d+.069*z(5*l)+.023*z(14*l));h.set(d*(.168+c*.091)+.018*z(4*c),-c*u+.009*T(16*l)*c+.007*z(l*46),.018+.115*c-.076*d*d+p+.042*z(E*c))};if(a.patch("linen",e.coat,t?28:16,t?13:7,r,.489,o,i),a.patch("binding",e.hem,25,1,(l,c,h)=>{r(l,.979+.022*c,h),h.z+=.003},.48,.014),t){const l=x();for(let c=0;c<87;c++)r(s(),1,l),a.rod(l,l.clone().add(x(s()*.006,-.004-s()*.017,s()*.007)),.001,1e-4,"binding",$(e.hem,.5+s()),3)}},a=>["backEnd",j(-.172,-.472,a.y)]),n.role==="hunter"&&n.piece("strap",a=>{const r=a.frame(.069,-.187,-.025,Z(-.13,-.28,-.12));a.tube([x(0,0,0),x(.052,-.054,-.02),x(.075,-.131,-.016)],.013,"leather",Aa,6),r.loft([[-.104,.017,.031],[-.092,.052,.067],[-.066,.064,.075],[.003,.062,.071],[.038,.044,.058],[.066,.034,.041],[.077,.004,.011]],"leather",7952194,19,(l,c,h)=>(l.x+=.004*T(c*5),h===4?.6:1)),r.ring(0,.039,0,.049,.056,.009,"binding",9926226,18,5),r.ball(.036,.018,.047,.011,.012,.009,"metal",O0,8);for(const l of[-1,1])a.patch("linen",l<0?10062200:4867408,4,9,(c,h,d)=>d.set(-.092+(c-.5)*.061+h*l*.047,-h*(.356+.071*l)-.016*c,.055+.095*h+.035*z(h*E)+.012*z(c*5.3+h)),.063,.341)})}function qd(n){const e=new h3(n),t=kd[n];if(ed(e),e.hero)return wd(e),e;if(e.role==="smith"){nd(e);for(const s of vs)C1(e,t,s);return e}Sd(e,t);for(const s of vs)C1(e,t,s),Md(e,t,s);return jd(e,t),e}const P1=8482390,A0=6446682,Td=4339509;function Fd(n){if(!n.hero&&!n.masked&&n.role!=="hunter"&&n.role!=="guide")return;const e=n.hero||n.role==="stranger",t=n.masked?12427164:15527144,s=n.masked?4727856:5061424,o=n.masked?10047556:P1;n.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(a,r,l)=>.86+.13*z(3*r));for(const a of n.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[a-.017,.032,.023],[a-.014,.035,.025],[a+.014,.035,.025],[a+.016,.032,.023]],"metal",a<-.8?A0:o,14),e&&(i.ring(0,a-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,a+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,a,0,.018,.012,"leather",Td),i.ball(0,a,.026,.007,.007,.003,"metal",P1,6));if(n.hero)for(const a of[-.181,-.545]){i.box(-.003,a,-.029,.041,.04,.029,"leather",4600358),i.loft([[a-.021,.034,.024],[a-.017,.039,.029],[a+.017,.039,.029],[a+.022,.034,.024]],"leather",6308915,18);for(const r of[-1,1])i.ring(0,a+r*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,a,.029,.005,.005,.0027,"metal",10060134,7);for(const r of[-1,1])i.ball(.021*r,a,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const a of[-1,1])i.rod(x(.029*a,-.937,.005),x(.032*a,0,.006),.0021,.0023,"leather",7755849,5)}),n.piece("weapon",i=>{const a=n.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const r=e?16:10,l=(h,d,p)=>{const u=h*G*r,f=-.119+.226*h+(d-.5)*.0165+.0019*z(u*2+.4),b=.0194+.00168*z(E*d)+.0016*z(E*h)+3e-4*T(5*u+d);p.set(b*z(u),f,b*T(u)*.89)};if(i.patch("hide",n.hero?10131093:11832952,r*(e?19:9),5,l,5,.23,(h,d)=>.64+.38*z(d*E)+.04*z(h*56)),e)for(const h of[.11,.93]){const d=Array.from({length:r*18+1},(p,u)=>{const f=x();return l(u/(r*18),h,f),f});i.tube(d,h<.5?87e-5:62e-5,"binding",h<.5?2104345:6312521,4)}for(const h of[-1,1])i.cyl(0,h*.122,0,.022,.018,"metal",A0,19),i.ring(0,h*.115,0,.021,.022,.0019,"metal",a,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",A0,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",a,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",a,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",a,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",A0,24,(h,d)=>(h.y+=.008*(h.x/.088)**2,.82+.13*T(4*d))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",a,16);for(const h of[-1,1])if(i.box(0,-.147,.027*h,.022,.022,.004,"metal",a,Z(0,0,E/4)),i.box(0,-.147,.029*h,.015,.015,.0025,"metal",A0,Z(0,0,E/4)),i.ball(0,-.147,.031*h,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const p=i.frame(0,-.144,0),u=[x(d*.014,-.003,.027*h),x(d*.024,.002,.026*h),x(d*.047,.002,.0235*h),x(d*.062,.003,.0196*h),x(d*.079,.005,.012*h)];p.tube(u,.0013,"metal",a,5),p.ball(.032*d,-.004,.025*h,.0024,.0024,.0021,"metal",a,6)}const c=(h,d,p)=>{const u=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][h];return x(u[1]*d,u[0],u[2]*p)};for(let h=1;h<4;h++)for(const d of[-1,1])for(const p of[-1,1])i.panel(c(h-1,0,p),c(h-1,d*.75,p*.46),c(h,d*.75,p*.46),c(h,0,p),"shine",d>0?11253438:7503756),i.panel(c(h-1,d*.75,p*.46),c(h-1,d,0),c(h,d,0),c(h,d*.75,p*.46),"shine",t)}),e&&n.piece("tassel",i=>{const a=n.masked?11279647:7810597;i.tube([x(0,0,0),x(.005,.007,0),x(.015,.011,.002),x(.025,.009,.004),x(.032,.004,.007),x(.037,-.013,.011),x(.043,-.09,.021)],.0033,"binding",a,5);const r=i.frame(.043,-.09,.021,Z(-.09,0,0));r.cyl(0,-.008,0,.006,.027,"binding",a,10);for(let l=0;l<8;l++)r.ring(0,-l*.0023,0,.0067,.0067,.0014,"cord",a,10,4);r.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),r.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let l=0;l<18;l++){const c=G*l/18;r.tube([x(.01*T(c),-.052,.01*z(c)),x(.012*T(c),-.09,.013*z(c)),x(.019*T(c),-.132+.017*T(3*c),.017*z(c))],[.0036,.003,.0018],"cord",$(a,.65+.52*z(c)*z(c)),4)}})}function R1(n,e){return n*e>0?2*n*e/(n+e):0}function Ye(n,e,t){if(e<=n[0][0])return n[0][t];let s=1;for(;s<n.length&&n[s][0]<e;)s++;if(s>=n.length)return n[s-1][t];const o=n[s-2],i=n[s-1],a=n[s],r=n[s+1],l=a[0]-i[0],c=(e-i[0])/l,h=c*c,d=(a[t]-i[t])/l,p=o?R1((i[t]-o[t])/(i[0]-o[0]),d):0,u=r?R1(d,(r[t]-a[t])/(r[0]-a[0])):0;return P(i[t],a[t],h*(3-2*c))+l*c*(1-c)*((1-c)*p-c*u)}const Ua=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],Wa=[1,...Ua.slice(1)],Ad=[Ua,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],Wa],Ld=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],Wa],Cd=[Ua,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],Wa],Pd=[Ua,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-G+1.36,...Wa.slice(2)]],Gr=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],El=[[0,1.828,.419],[.147,.943,1.67],...Gr.slice(2)];function Rd(n){switch(n){case"light":return Ad;case"reverse":return Ld;case"lunge":case"riposte":return Cd;case"wheel":case"burst":return Pd;case"heavy":return Gr;case"finish":return El}}const D1=x(0,-.303,.001).normalize(),hn=x(0,-1,0),Ns=new Je,E1=Ns.clone(),dn=Ns.clone(),pn=Ns.clone(),V1=Ns.clone(),Hi=x(),un=x(),Bi=x(),Xo=x(),fn=x(),H1=x();function Dd(n,e,t){if(e===Gr||e===El||t<.001)return;const s=n.b,o=n.phase,i=n.mood==="reverse";for(const a of["L","R"]){const r=a==="R",l=r?1:-1,c=r?3:6,h=s[`upper${a}`],d=s[`fore${a}`],p=s[`hand${a}`];Hi.set(Ye(e,o,c),Ye(e,o,c+1),Ye(e,o,c+2));const u=C(Xo.subVectors(Hi,h.position).length(),.113,.5686);Xo.normalize();const f=j(-.106,.166,Hi.z);Bi.set(l*(.719+.176*f),-.89,.36-f*.552),Bi.addScaledVector(Xo,-Bi.dot(Xo)).normalize();const b=(u*u+.303**2-.266**2)/(2*u);un.copy(Xo).multiplyScalar(b).addScaledVector(Bi,Ze(H(1e-5,.303**2-b*b))),fn.copy(Xo).multiplyScalar(u).sub(un).normalize(),Ns.setFromUnitVectors(D1,un.normalize());const g=Hi.copy(fn).applyQuaternion(V1.copy(Ns).invert()),m=Math.atan2(-g.x,-g.z);dn.setFromAxisAngle(D1,-m),Ns.multiply(dn),E1.setFromUnitVectors(hn,fn.applyQuaternion(V1.copy(Ns).invert()));const v=j(.23,.495,o)*j(.843,.621,o);H1.set(-.061*l,-.988,r?-.049:.138*v).normalize(),pn.setFromUnitVectors(hn,H1),r||pn.multiply(dn.setFromAxisAngle(hn,v*(i?.76:-.58))),h.quaternion.slerp(Ns,t),d.quaternion.slerp(E1,t),p.quaternion.slerp(pn,t)}}const zt=()=>new Je,mn=x(1,0,0),Gi=x(0,1,0),zs=x(0,-1,0),wt=zt(),ps=zt(),ao=zt(),ua=zt(),us=zt(),gn=zt(),Ss=x(),bn=x(),Es=x(),L0=x(),$o=x(),Oi=x(),Ed=x(),vn=x(),Ui=x(),Wi=x(),C0=x(),B1=x(),Vd=x(),Ni=x(),Hd=x(),yn=new rs,ts=.332,jo=Math.hypot(.303,.001),xn=x(0,-.303,.001).normalize(),qo=n=>ua.copy(n.upperR.quaternion).multiply(n.foreR.quaternion).multiply(n.handR.quaternion),Qi=n=>{const{upperR:e,foreR:t,handR:s}=n;return Ed.copy(ns).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class Bd{progress=0;previousAim=x();currentAim=x();axis=x();palmSpace=zt();wrist=0;tail=x();previous=x();end=x();swing=x();holder=zt();target=zt();bend=zt();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||o)){const r=s?.198:.181,c=(this.progress<ts?this.progress*.095/ts:.095+(this.progress-ts)*(r-.095)/(1-ts))+e;this.progress=C(c<.095?ts*c/.095:ts+(1-ts)*(c-.095)/(r-.095))}else this.progress=C(this.progress+e*(t?1/.586:-1/.753));return this.progress>=ts}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:a}=s;if(!e.sword){this.wrist=0;return}us.copy(qo(s)).multiply(a.quaternion);const r=vn.copy(zs).applyQuaternion(a.quaternion),l=Math.atan2(-r.x,-r.z),c=C(l,-1.49,1.51);this.wrist=t===0?c:he(this.wrist,c,28,t);const h=C(Math.asin(C(r.y,-1,1)),-.36,.4);o.quaternion.multiply(wt.setFromAxisAngle(Gi,this.wrist*.43)),i.quaternion.multiply(wt.setFromAxisAngle(Gi,this.wrist*.57)),i.quaternion.multiply(wt.setFromAxisAngle(mn,h)),a.quaternion.copy(qo(s).invert()).multiply(us)}drawPoint=x();drawLine=x();drawPole=x();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{scabbard:i,weapon:a}=o,r=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:he(this.fast,r?1:0,43,t);const l=j(ts,.56,s),c=j(.469,.933,s),h=j(.592,.951,s);this.drawWeight=j(0,.174,s)*(1-j(.734,1,s));const d=this.drawPoint.set(0,(.144+l*P(.234,.144,this.fast))*i.scale.y,0).applyQuaternion(i.quaternion).add(i.position),p=Oi.copy(Qi(o)),u=this.drawPole;u.set(.607,.527,-.35),u.lerp(C0.set(.551,.317,-.427),c);const f=this.drawLine.copy(zs).applyQuaternion(i.quaternion);if(s>=ts&&(d.lerp(p,c),d.addScaledVector(C0.set(.204,.129,-.048),z(E*c)),e.sword)){const g=qo(o);us.copy(g).multiply(a.quaternion);const m=Ui.copy(zs).applyQuaternion(us);f.lerp(Ss.set(.788,-.119,.573),j(.458,.684,s)).normalize(),f.lerp(m,h).normalize(),gn.setFromUnitVectors(zs,f),gn.slerp(us,j(.812,.997,s)),a.quaternion.copy(g.invert()).multiply(gn),a.position.copy(ns).add(L0.subVectors(d,p).applyQuaternion(g)),a.scale.y=P(i.scale.y,1,c)}const b=this.drawWeight;o.upperL.rotation.z-=b*.13,o.upperL.rotation.x-=.284*b,o.foreL.rotation.x+=.431*b,o.body.rotation.y+=.134*z(E*s),o.neck.rotation.y-=.082*z(E*s)}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(qo(s)),a=this.currentAim.copy(zs).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const l=(this.progress<1?41:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,c=Math.acos(C(o.dot(a),-1,1));if(c>l){const h=this.axis.crossVectors(a,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=wt.setFromAxisAngle(h,c-l);a.applyQuaternion(d),s.weapon.quaternion.premultiply(ua.copy(i).invert().multiply(d).multiply(i))}}if(a.y<-.28&&this.progress>.72&&e.mood!=="death"){const r=e.socket("weapon",Wi.setScalar(0)),l=1.124*s.weapon.scale.y,c=e.yaw,h=z(c),d=T(c),p=(a.x*d-a.z*h)*l,u=(a.x*h+a.z*d)*l,f=e.floor?C(e.floor(r.x+p,r.z+u),e.pos.y-.18,e.pos.y+.38):e.pos.y,b=C((f+.072-r.y)/l,-.974,-.12);if(a.y<b){const m=Math.hypot(a.x,a.z)>.004?Math.atan2(a.x,-a.z):Math.atan2(o.x,-o.z),v=Ze(1-b*b);Ui.set(z(m)*v,b,-T(m)*v);const w=wt.setFromUnitVectors(a,Ui);s.weapon.quaternion.premultiply(ua.copy(i).invert().multiply(w).multiply(i)),a.copy(Ui)}}o.copy(a)}overhead(e,t,s){const o=s*j(.641,.965,this.progress);if(o<=0||!e.sword)return;const i=e.b,a=i.weapon;us.copy(qo(i)).multiply(a.quaternion);const r=vn.copy(zs).applyQuaternion(us),l=1-j(.087,.723,t),c=j(.595,1,t),h=P(.029,-.064,t)+.056*l,d=.319+l*.354-.221*c,p=-.478+.214*l+.076*c,u=g=>{const m=g?1:-1,v=g?i.upperR:i.upperL,w=g?i.foreR:i.foreL,k=g?i.handR:i.handL,y=Oi.set(h,d,p).addScaledVector(r,g?.061:-.061),S=v.position,M=Wi.copy(y),q=Vd.copy(g?ns:ul),F=C0.copy(r).negate(),L=B1,A=Ni,R=this.bend,V=bn;for(let Q=0;Q<12;Q++){const K=L0.subVectors(M,S),I=C(K.length(),.098,.5686);K.normalize();const B=Es.set(.753*m,-.62+.2*l,.11);B.addScaledVector(K,-B.dot(K)).normalize();const W=(I*I+jo**2-.266**2)/(2*I);if($o.copy(S).addScaledVector(K,W).addScaledVector(B,Ze(H(5e-5,jo**2-W*W))),V.subVectors(M,$o).normalize(),L.crossVectors(F,V),L.lengthSq()<.008&&L.copy(Hd.set(0,1,0).cross(F)),L.normalize(),A.crossVectors(F,L).normalize(),R.setFromRotationMatrix(yn.makeBasis(L,A,F)),Q<11){if(Ss.copy(q).applyQuaternion(R).negate().add(y),M.distanceToSquared(Ss)<1e-10)break;M.lerp(Ss,Q<2?1:.735)}}ps.setFromUnitVectors(xn,Ss.subVectors($o,S).normalize()),ao.setFromUnitVectors(zs,V);const D=wt.copy(ao).invert().multiply(R);D.set(0,D.y,0,D.w).normalize();const U=this.target.copy(ao).multiply(D);v.quaternion.slerp(ps,o),w.quaternion.slerp(wt.copy(ps).invert().multiply(U),o),k.quaternion.slerp(wt.copy(U).invert().multiply(R),o)};u(!0),u(!1),a.quaternion.copy(qo(i).invert()).multiply(us);const b=Oi.set(h,d,p).addScaledVector(r,.061).sub(Qi(i)).applyQuaternion(ua);a.position.addScaledVector(b.clampLength(0,.0015),j(.978,1,o))}beforeArm=zt();beforeFore=zt();beforeHand=zt();carried=zt();tracking=!1;armDir=x();foreDir=x();along=x();normal=x();roll=zt();flex=zt();align(e,t){const s=e.b,{handR:o,foreR:i,upperR:a,weapon:r}=s,l=e.sword;if(!l&&!this.drawWeight){this.beforeArm.copy(a.quaternion),this.beforeFore.copy(i.quaternion),this.beforeHand.copy(o.quaternion),this.tracking=!1,this.along.setScalar(0);return}const c=qo(s);us.copy(c).multiply(r.quaternion);const h=vn.copy(zs).applyQuaternion(us).negate().normalize(),d=Oi.copy(Qi(s));l?d.add(L0.subVectors(r.position,ns).applyQuaternion(c)):(d.copy(this.drawPoint),h.copy(this.drawLine).negate());const p=a.position,u=C0.copy(i.position).applyQuaternion(a.quaternion).add(p);this.drawWeight>0&&u.lerp(this.drawPole,l?this.drawWeight:1);const f=Es.subVectors(u,d);l||f.copy(this.drawPole).sub(d),f.addScaledVector(h,-f.dot(h));const b=f.length();b<.025&&f.set(0,1,0).applyQuaternion(c),f.addScaledVector(h,-f.dot(h)),f.lengthSq()<1e-5&&f.crossVectors(h,Math.abs(h.x)>.91?Gi:mn),f.normalize();const g=this.normal,m=this.along;if(!l||t<=0||m.lengthSq()<.5)g.copy(f);else{g.applyQuaternion(wt.setFromUnitVectors(m,h));const X=Math.atan2(Ss.crossVectors(g,f).dot(h),g.dot(f)),N=P(8.6,19,j(.04,.25,b));g.applyAxisAngle(h,C(X,-N*t,N*t)*j(.008,.112,b))}m.copy(h);const v=B1.crossVectors(g,h).normalize();g.crossVectors(h,v).normalize();const w=this.roll.setFromRotationMatrix(yn.makeBasis(v,g,h)),k=Math.acos(C(Ni.set(0,0,1).applyQuaternion(c).dot(h),-1,1));if(l&&(e.mood==="heavy"||e.mood==="finish")){const X=Ni.set(0,0,1).applyQuaternion(c),N=this.flex.copy(c).premultiply(wt.setFromUnitVectors(X,h));w.slerp(N,(1-j(.01,.57,k))*j(.741,.939,this.progress)),g.set(0,1,0).applyQuaternion(w)}if(l&&k<5e-4&&this.drawWeight===0){this.tracking=!1;return}const y=L0.copy(ns).applyQuaternion(w).negate().add(d).sub(p),S=C(y.length(),.088,jo+.2654);y.normalize();const M=Wi.copy(p).addScaledVector(y,S),q=(S*S+jo*jo-.266*.266)/(2*S),F=Ze(H(1e-5,jo*jo-q*q)),L=$o.copy(p).addScaledVector(y,q),A=bn.subVectors(u,L),R=Ss.copy(M).addScaledVector(g,.266).sub(L);A.addScaledVector(R,.23),A.addScaledVector(y,-A.dot(y)),A.lengthSq()<1e-4&&A.crossVectors(y,Math.abs(y.x)<.93?mn:Gi),L.addScaledVector(A.normalize(),F);const V=Ss.subVectors($o,p).normalize(),D=bn.subVectors(M,$o).normalize(),U=C(-D.dot(g),-1,1),Q=Math.acos(U),K=.895+.161*Math.abs(D.dot(v));if(Q>K-.095){const X=Q-K,N=Q-.5*(X+Ze(X*X+.009025)),re=Es.copy(D).addScaledVector(g,U);re.lengthSq()<1e-6&&re.copy(h),D.copy(re.normalize()).multiplyScalar(z(N)).addScaledVector(g,-T(N)),V.copy(y).multiplyScalar(S).addScaledVector(D,-.266).normalize()}const B=e.mood==="finish"||e.mood==="heavy"?j(.668,.975,this.progress):0;if(t>0&&this.tracking&&B<.999&&this.progress>.681){const X=(ie,ee,le)=>{const te=C(ie.dot(ee),-1,1);if(te<Math.cos(_(E,le*t))){const oe=(1-B)*(1-le*t/Math.acos(te));ee.applyQuaternion(wt.identity().slerp(this.flex.setFromUnitVectors(ee,ie),oe))}},N=j(0,.181,this.progress)*j(.63,.283,this.progress);X(this.armDir,V,18.5+N*6),X(this.foreDir,D,29+N*7);const re=C(-D.dot(g),-1,1);if(re<.46){const ie=Es.copy(D).addScaledVector(g,re);ie.lengthSq()<1e-4&&ie.copy(h),D.copy(ie.normalize()).multiplyScalar(.8879).addScaledVector(g,-.46).normalize()}}this.armDir.copy(V),this.foreDir.copy(D);const W=Es.copy(xn).applyQuaternion(a.quaternion);if(ps.setFromUnitVectors(W,V).multiply(a.quaternion),this.tracking&&t>0){const X=this.carried,N=Es.copy(xn).applyQuaternion(X);X.premultiply(wt.setFromUnitVectors(N,V)),X.rotateTowards(ps,t*13.4),ps.copy(X)}if(ao.setFromUnitVectors(Es.copy(g).negate(),D).multiply(w),!l){const X=j(0,ts,this.progress),N=C(this.progress/ts),re=.624*N+.376*X-.033*z(E*N),ie=z(E*re),ee=Ni.crossVectors(V,D).normalize();ps.setFromRotationMatrix(yn.makeBasis(ee,Es.copy(V).negate(),L0.crossVectors(ee,Es)));const le=j(0,.146,this.progress);a.quaternion.slerp(this.beforeArm,le),i.quaternion.slerp(this.beforeFore,le),o.quaternion.slerp(this.beforeHand,le),a.quaternion.slerp(ps,re-.128*ie),i.quaternion.slerp(wt.copy(ps).invert().multiply(ao),re+.205*ie),o.quaternion.slerp(wt.copy(ao).invert().multiply(w),re),a.rotation.z+=.117*ie,this.tracking=!0,this.carried.copy(a.quaternion);return}if(a.quaternion.copy(ps),i.quaternion.copy(ps).invert().multiply(ao),o.quaternion.copy(ao).invert().multiply(w),this.tracking=!0,this.carried.copy(a.quaternion),r.position.copy(ns),r.quaternion.copy(wt.copy(w).invert()).multiply(us),this.progress<.67){const X=d.sub(Qi(s)).applyQuaternion(wt.copy(w).invert());r.position.addScaledVector(X.clampLength(0,.0038),1-j(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,a=e.socket("weapon",Wi.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(a)>.81)&&(this.started=!0,this.end.copy(a).addScaledVector(zs,i),this.swing.setScalar(0),this.tail.copy(a));const r=H(1,Math.ceil(t/.009)),l=t/r;for(let h=0;h<r;h++){const d=C0.copy(this.tail).lerp(a,(h+1)/r);this.swing.y-=l*14.7,this.swing.multiplyScalar(Math.exp(-l*6.9)),this.end.addScaledVector(this.swing,l);const p=Ss.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(p,i),this.swing.addScaledVector(p,-p.dot(this.swing))}this.previous.copy(a),this.tail.copy(a);const c=Ss.subVectors(this.end,a).normalize();if(!e.sword){c.y=_(c.y,-.29);const h=z(e.yaw)*c.z+T(e.yaw)*c.x;h<-.24&&(c.x+=T(e.yaw)*(-.24-h),c.z+=z(e.yaw)*(-.24-h))}c.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(zs,c)}}const fa={walk:1.46,jog:3.64,sprint:6.75},Gd=.896,Vl=3.84,H0=6.99,U0=18.41,Ki=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],Od=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],Ud=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],Wd=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],Hl=x(1,0,0),as=()=>new Je,Bl=(n,e)=>as().setFromAxisAngle(n,e),Nd=new I0,is=(n,e,t)=>as().setFromEuler(Nd.set(n,e,t,"YXZ")),G1=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),Gl=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],ur=n=>Vl*Ye(Gl,n,6),Qd=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],Kd=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],Yd=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],fr=J(.43,.019),Ol=J(.424,.019),Ul=fr+Ol-47e-5,Id=Bl(Hl,-Math.atan2(.019,.43)),Xd=Bl(Hl,Math.atan2(.019,.424)),$d=new rs,mr=x(),wn=x(),gr=x(),lo=x(),kn=x(),i0=x(),zn=x(),ma=as(),Sn=as(),Mn=as();function O1(n,e,t){return wn.subVectors(e,t).normalize(),gr.crossVectors(mr,wn).normalize(),n.setFromRotationMatrix($d.makeBasis(mr,wn,gr))}class U1{constructor(e,t=es(e)){this.s=e,this.d=t}s;d;goal=x();orient=as();pole=x();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],a=e[`foot${s}`];i0.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),lo.subVectors(this.goal,i0);const r=C(lo.length(),.156,Ul);lo.normalize(),kn.copy(this.pole).addScaledVector(lo,-this.pole.dot(lo)).normalize(),mr.crossVectors(lo,kn).normalize();const l=(r*r+fr**2-Ol**2)/(2*r),c=Ze(H(0,fr**2-l*l));zn.copy(i0).addScaledVector(lo,l).addScaledVector(kn,c),O1(ma,i0,zn).multiply(Id),O1(Sn,zn,this.goal).multiply(Xd),o.quaternion.slerp(Mn.copy(e.hip.quaternion).invert().multiply(ma),t),i.quaternion.slerp(Mn.copy(ma).invert().multiply(Sn),t),a.quaternion.slerp(Mn.copy(Sn).invert().multiply(this.orient),t)}}const _d=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],Zd=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],Jd=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function ep(n,e,t,s,o,i,a,r){const{d:l}=i,c=Gs(1+e+(l>0?0:.5)),h=P(P(.614,.309,t),.206,s),d=C((c-h)/(1-h)),p=d>0,u=c/h,f=r*h,b=P(.432,.342,t)-.026*s,g=qe=>P(P(Ye(_d,d,qe),Ye(Zd,d,qe),t),Ye(Jd,d,qe),s),m=g(1);let v=p?b-1+m:b-u,w=p?g(3):P(P(.225,.076,t),-.052,s)*j(.29,0,u)-P(P(.85,.959,t),1.1,s)*j(P(.65,.43,t),1,u);const k=_(1,O(n.dirX)),y=n.dirX,S=n.dirZ;i.stepWeight=he(i.stepWeight,j(.038,.324,n.speed),7.2,o);const M=H(n.walk,i.stepWeight),q=.135+a*.101,F=.083-.032*t-.007*s+.038*k+.096*a,L=z(d*E)*(.027+k*.052),A=f*M,R=v*A;let V=l*P(q,F+L,M)+y*R,D=l*(.061+.134*a)*(1-M)-S*R;const U=g(2)*M,Q=z(n.yaw),K=T(n.yaw),I=!p&&M>.24&&!n.airborne;let B=-l*(.104+.14*a)-.47*y*(.72+.28*S)*M;const W=i.on&&I,X=n.pos.x+K*V-Q*D,N=n.pos.z+Q*V+K*D;if(W){const qe=i.wx-X,ue=i.wz-N,ze=J(qe,ue),Y=(1-j(.282,.512,ze))*j(.122,.276,M)*j(1.07,.895,u);V+=(qe*K+ue*Q)*Y,D+=(ue*K-qe*Q)*Y,B+=C(Qe(i.lockAngle+n.yaw-i.lockYaw-B),-.893,.893)*Y}const re=I&&!i.on&&(n.drive<-.2?c>h*.36:c<h*.64);I&&!W&&(i.wx=X,i.wz=N,i.lockYaw=n.yaw,i.lockAngle=B),i.planted=re,i.on=I,i.phase=c,w*=M*(1-k*.61);const ie=w>0?.064:-.182,ee=.102*z(w)+ie*(1-T(w));V+=ee*z(B),D+=ee*T(B);const le=n.floor;let te=0,oe=0;if(le){const qe=n.pos.x+K*V-Q*D,ue=n.pos.z+Q*V+K*D,ze=n.yaw-B,Le=z(ze),Y=T(ze),ce=le(qe,ue)-n.pos.y,ge=C(le(qe+Le*.181,ue-Y*.181)-n.pos.y,-.24,.32),Re=C(le(qe-Le*.071,ue+Y*.071)-n.pos.y,-.24,.32),Be=C(H(ce,ge*.28+Re*.72),-.235,.27);i.level=o===0?Be:he(i.level,Be,p?20:48,o),te=C(Math.atan2(ge-Re,.252),-.41,.43),oe=C((le(qe+Y*.056,ue+Le*.056)-le(qe-Y*.056,ue-Le*.056))*7,-.29,.29)}const Ae=1-.76*z(d*E),Fe=.105*T(w)+ie*z(w)+U+i.level+.012*M*z(d*E);i.toe=w,i.goal.set(V,Fe,D),i.orient.copy(is(w+te*Ae,B,oe*Ae)),i.pole.set(l*(.154+.25*a)+y*.65,-.02,-1).normalize()}const W1=(n,e,t)=>P(P(1.548*C(.19+.81*n/fa.walk,.24,1),2.38,e),3.68,t),tp=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],sp=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],op=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],ip=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class ap{feet=[new U1("L"),new U1("R")];last=x(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[x(),x()];plantedRot=[as(),as()];brakingPos=x();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Qe(this.endYaw-this.startYaw)*j(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const a=i0.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),r=i.goal.x-s.position.x-a.x,l=i.goal.z-s.position.z-a.z,c=i.goal.y+Ze(H(.045,Ul**2-r*r-l*l))-a.y;(i.on||i.toe>-.57)&&(o=_(o,c))}s.position.y=P(s.position.y,H(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=z(e.yaw),i=T(e.yaw),a=e.pos.x-this.brakingPos.x,r=e.pos.z-this.brakingPos.z;for(let l=0;l<2;l++){const c=this.feet[l],h=c.d,d=l===this.stopFirst,p=d?C(this.coasting/.161):C((this.coasting-.142)/.166),u=j(0,1,p),f=this.plantedPos[l],b=h*(.135+s*.101),g=h*(.061+.134*s),m=e.pos.x+i*b-o*g,v=e.pos.z+o*b+i*g,w=e.floor?C(e.floor(m,v)-e.pos.y,-.24,.246):0,k=J(b-f.x,g-f.z),y=z(p*E)*C(k*.36,.026,.104);c.goal.set(P(f.x-a*i-r*o,b,u),P(f.y-e.pos.y+this.brakingPos.y,.105+w,u)+y,P(f.z+a*o-r*i,g,u)),c.orient.copy(this.plantedRot[l]).slerp(is(0,-h*(.104+.14*s),0),u),c.on=p<.01,c.planted=!1,c.toe=0,p===1&&this.coasting-t<(d?.161:.308)&&k>.131&&this.footTick<=0&&(this.contacts.push(c.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;beforeYaw=0;stepOrigin=[x(),x()];stepRot=[as(),as()];steer(e,t,s,o){let i=Qe(t-e.yaw);O(i)>3.07&&O(this.yawRate)>.62&&i*this.yawRate<0&&(i-=G*Math.sign(i));const a=O(i),r=s?17.7:e.airborne?10.6:14.8,l=s?24:e.airborne?12:17.9,c=s?72:53,h=C(i*l,-r,r),d=i*this.yawRate<=0?0:this.yawRate,p=h*o+(d-h)*(1-Math.exp(-c*o))/c;if(this.yawRate=O(p)>=a?0:he(d,h,c,o),!e.airborne&&e.mood==="idle"&&a>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&i*this.windup<0)){const u=j(2.56,6.7,e.speed);this.duration=.142+.085*j(.917,3.14,a)-.06*u,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=i;for(let m=0;m<2;m++){const v=e.b["foot"+this.feet[m].s];v.getWorldPosition(this.stepOrigin[m]),v.getWorldQuaternion(this.stepRot[m])}const[f,b]=this.feet;this.pivot=f.on!==b.on?f.on?0:1:O(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:i>0?0:1;const g=this.pivot===0?.5:0;this.contactPhase=g+.5,this.startPhase=g+C(Qe((this.cycle-g)*G)/G,-.04,.257)}return e.yaw+Math.sign(i)*_(a,O(p))}pivotStep(e,t){const{yaw:s}=e,o=t.s==="L"?0:1,i=this.pivot===o,a=this.stepOrigin[o],r=Qe(s-this.beforeYaw),l=a.x-e.pos.x,c=a.z-e.pos.z,h=l*T(s)+c*z(s),d=c*T(s)-l*z(s),p=this.turnClock/this.duration,u=i?H(j(.311,1.23,p),j(.35,.74,J(l,c))):j(0,1,p);if(u>=1)return;const f=z(E*u),b=ma.copy(is(0,s,0)).multiply(this.stepRot[o]),g=C(O(r)*.46,0,.54),m=i?j(.16,.87,O(r))*g*(1-u):0,v=r-C(r,-.641,.641),w=i0.set(0,-.101,-.154).applyQuaternion(b);b.premultiply(is(0,-v,0)).multiply(is(-m,0,0)),w.sub(gr.set(0,-.101,-.154).applyQuaternion(b)),w.add(lo.set(h,a.y-e.pos.y,d));const k=t.d*w.x;if(k<.039&&(w.x+=t.d*(.039-k)*j(.22,.91,O(r))),!i){const y=C(this.windup-r,-E,E),S=1-j(.48,.982,p),M=C(.297+(this.duration-this.turnClock)*H(1.6,e.speed),.2,1.04),q=t.d*(.064+.041*(1-this.gait)),F=z(y)*M+q*T(y),L=q*z(y)-M*T(y);t.goal.x=P(t.goal.x,F,S),t.goal.z=P(t.goal.z,L,S),t.goal.y=P(t.goal.y,.126+.045*z(E*p),S),t.orient.slerp(is(-.137,-.39*y-.105*t.d,0),S)}t.goal.lerp(w,1-u),t.goal.y+=f*(i?.066:.084),t.goal.x+=f*.048*t.d,t.orient.slerp(b,1-u),t.toe=-m,t.planted=!1,t.on=i&&u===0}sway(e,t,s,o){const{b:i,speed:a,animTime:r,turnSpeed:l}=e,c=e.walk,h=this.cycle,d=this.gait,p=this.run,u=W1(a,d,p),f=Gs(h*2)*.5,b=T(h*G),g=z(h*G+.289),m=z(r*2.38),v=c*(1-o*.72),w=this.turnClock/H(.001,this.duration),k=w<1.23,y=k?z(E*C(w/1.23)):0,S=C(this.windup/E,-1,1)*y,M=P(e.dirZ*(e.drive<-.2?-1:1),1,y),q=e.dirX,F=.962+.003*m-.069*s-.045*o,L=P(P(Ye(tp,f,1),Ye(sp,f,1),d),Ye(op,f,1),p),A=c*(.154-.043*d)*T(h*G+.211)*M-s*.123-.16*q*c,R=c*g*(.042-.026*d),V=c*z(h*G+.517)*(.043+.003*d),D=.22*this.kick+.019*s*c+.031*o*c;let U=P(F,L-.034*s-.021*o,c)-D;U-=this.flight*.141+.086*y,i.hip.position.set(R+.007*z(r*1.2)*(1-c),U,-.039*this.lean),i.hip.rotation.set(-.019*c-.046*c*d,A,V);const Q=M*(.028+.175*d+.13*p)*c,K=T(G*2*h-.65),I=-.18*this.lateral*c,B=-M*(.223+.132*d+.081*p)*T(h*G-.336)*v;i.body.rotation.set(-.031-.008*m-Q-.117*this.lean-.16*this.flight+.018*K*c,B+.129*s-.24*o+.081*q*c-.193*S,I-.8*V-.038*s-.026*b*c),i.neck.rotation.set(.19*Q,.35*e.look-.29*(A+B)-.079*S,-.11*I),i.head.rotation.set(.59*Q+.051*this.lean+e.tilt+.013*z(r*1.8)+.071*p*c,.65*e.look-.556*(A+B)+.025*T(r*.813)-.046*l-.115*S,-.407*I+.014*b*c);for(const W of this.feet)ep(e,h,d,p,t,W,s,u),k&&!this.braking&&this.pivotStep(e,W),e.floor&&!this.braking&&W.planted&&c>.227&&a>.185&&this.footTick<=0&&(this.contacts.push(W.s),this.footTick=.14);this.stop(e,t,s),this.brace(e,1);for(const W of this.feet){const X=W.s,N=W.d,re=W.phase,ie=N>0,ee=Ye(ip,re,1)*M,le=z((re-.056)*G),te=z(1.113*r+N*.67),oe=-.186+.018*T(2.41*r+.61*N)+.017*te,Ae=.304+.027*z(r*2.32-.26*N)+.039*N+.021*te,Fe=ie?s:o*.64,qe=c*(1-.83*Fe)*(1-o*.79),ue=.293+.072*ee+.062*le+d*(.957+.144*ee+.069*le)+.131*p,ze=-.13+.171*d+ee*(.3+.404*d+.161*p)+.093*p,Le=P(Ae,ue,qe),Y=.077*N+.023*c*le+N*.368*d*H(0,ee)*c,ce=N*(.239+.013*m+.044*c*d+.061*c*-ee),ge=i[`upper${X}`],Re=i[`fore${X}`],Be=i[`hand${X}`],ve=1-H(o,Fe);ge.quaternion.slerp(is(P(oe,ze,qe),Y,ce),ve),Re.quaternion.slerp(is(Le,N*P(-.095,.146,qe),-N*(.039+.146*d*qe)),ve),Be.quaternion.slerp(is(-.044+.121*le*c+.045*te*(1-c),N*P(-.197,.17,c),-N*P(.144,.06,c)),ve)}}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:o,fallSpeed:i}=e;if(this.previous!=="jump"){const[S,M]=this.feet;this.leadLeg=S.on!==M.on?S.on?1:-1:O(S.goal.y-M.goal.y)>.061?S.goal.y>M.goal.y?-1:1:e.walk>.31?S.goal.z>M.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const a=this.leadLeg,r=j(.08,4.6,e.speed),l=.129+.213*r,c=e.pos.x+z(e.yaw)*l,h=e.pos.z-T(e.yaw)*l,d=e.floor?.(c,h)??e.pos.y,p=H(0,e.pos.y-d),u=(i+Ze(i*i+2*U0*p))/U0,f=C(1-u*U0/H0);i<0&&(this.descent=C(H(this.descent,f),0,this.descent+t*6));const b=i>0?.5*(1-C(i/H0)):.5+.5*this.descent,g=S=>Ye(Ki,b,S),m=a*(.048+g(3)*.31),v=g(2)*(.67+.4*r),w=a*g(3)*(.83+.26*r),k=-.08*a*z(E*b)-.057*this.lateral,y=T(e.animTime*8);o.hip.position.set(.017*a*z(G*b),g(1),-.028*r),o.hip.rotation.set(-.066*z(E*b),m,k*.58),o.body.rotation.set(v,-w,k*.42),o.neck.rotation.set(-.21*v,.28*(w-m),-.24*k),o.head.rotation.set(-.49*v-.083*j(.42,.763,b)+.042*y,.61*(w-m),-.56*k);for(const S of this.feet){const{s:M,d:q}=S,F=a===q,L=F?Od:Ud,A=te=>Ye(L,b,te),R=A(2)*(.56+.57*r),V=j(.793,1,b)*(1-r),D=P(R,F?.113:-.131,V),U=P(A(3),F?.066:-.247,V),Q=P(A(1),F?.109:.159,V),K=z(E*b);S.goal.set(q*(A(4)+.043*(1-r)+.037*s)+.072*e.side*K,Q,-D),S.orient.copy(is(U,-q*(.192+.197*K),.109*q*K)),S.pole.set(q*(.213+.133*K),0,-1).normalize(),S.on=S.planted=!1,S.toe=U,S.solve(o,1);const I=q===1?s:0,B=C(b-(F?.032:.014)),W=Ye(Ki,B,4),X=(F?-W*.857:W)-.131,N=F?.324+.226*K:Ye(Ki,B,5),re=Ye(Ki,B,6)+.089*a*q,ie=o[`upper${M}`],ee=o[`fore${M}`],le=o[`hand${M}`];ie.rotation.set(P(X,X*.39-.059,I),q*(.144+.179*K),q*P(re,.5+.33*K,I),"YXZ"),ee.rotation.set(P(N,.46+K*.29,I),.11*q,-q*(.079+.16*K)),le.rotation.set(-.152+X*.201,q*(.049+.247*K),-.198*q)}this.landingForce=C((1.7-i)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:o,sword:i}=e,a=this.evadeLead,r=w=>Ye(Gl,o,w),l=j(0,.206,o)*j(.951,.461,o),c=Qe(this.evadeYaw-this.evadeFacing),h=z(c),d=T(c),p=C(.81*h+a*.47,-1,1),u=r(2)+.04,f=O(d),b=j(-.12,-.71,d),g=w=>P(Ye(Qd,o,w),Ye(Kd,o,w),b),m=r(1);s.hip.position.set(r(5)*a,m-.029*Number(i),0),s.hip.rotation.set(-.072*l,.134*a*l-.43*h*l,p*.09*l),s.body.rotation.set(-.046+u*(.61+.39*d)+.083*l*b,r(3)*a-.26*h*l,r(4)*a-h*.68*l),s.neck.rotation.set(-u*.25*d,.04*a+.094*h*l,h*l*.24),s.head.rotation.set(-u*(.37+.15*d)-.086*l,-.48*a*r(3)-.209*h*l,-.42*r(4)*a+h*l*.21);const v=g(7);for(const w of this.feet){const{s:k,d:y}=w,S=y===a,M=S?1:4,q=g(M+2),F=g(M),L=-y*.16-h*.45*l;let A=y*v*(1-.6*O(h)*l)+h*F,R=-P(d,1,b)*F+.107*h*y*l;const V=S?j(.395,.476,o)*j(.783,.629,o):0;if(V>0){const re=P(.29,-.21,b),ie=y*P(.237,.209,b)*(1-.6*O(h)),ee=Vl-ur(o);A=P(A,ie+h*(re+ee),V),R=P(R,-P(d,1,b)*re-d*ee+.107*h*y,V)}const D=q*f,U=V*(.102*z(D)+(q<0?-.183:.064)*(1-T(D)));A+=U*z(L),R+=U*T(L);const Q=T(e.yaw)*A-z(e.yaw)*R,K=z(e.yaw)*A+T(e.yaw)*R;let I=0;e.floor&&(I=C(e.floor(e.pos.x+Q,e.pos.z+K)-e.pos.y,-.22,.241)),w.level=he(w.level,I,26,t),w.toe=q;const B=.105*T(D)+(q<0?-.181:.064)*z(D)+g(M+1);w.goal.set(A,B+w.level,R),w.orient.copy(is(q*f,L,.02*y)),w.pole.set(y*.214+h*.57,0,-1),w.on=S&&o>=.476&&o<=.629;const W=S?4:1,X=re=>Ye(Yd,o,W+re),N=y>0&&i;s[`upper${k}`].rotation.set(N?-.285-.32*l:P(X(0),.369+.437*Number(S),b*l),y*(S?-.245:.276)*l,y*(N?.42+.1*l:X(1))),s[`fore${k}`].rotation.set(N?.594-.22*l:P(X(2),.68+.5*+!S,b*l),y*.21*l,-y*.138*l),s[`hand${k}`].rotation.set(-.15*l,y*.22*l,.083*y)}this.brace(e,1)}cutOrigin=x();cutRange=0;cutIn=[x(),x()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=T(s),i=z(s);for(let a=0;a<2;a++){const r=this.feet[a];r.on=!1;const l=r.s==="L"?"footL":"footR",c=e.socket(l,x(0,0,-1)),h=e.socket(l);c.sub(h),this.cutAngle[a]=C(Qe(s-Math.atan2(c.x,-c.z)),-.84,.84),h.sub(e.pos),this.cutIn[a].set(C(o*h.x+i*h.z,-.33,.33),C(h.y,.08,.29),C(-i*h.x+o*h.z,-.41,.41)),this.cutIn[a].x*r.d<.04&&(this.cutIn[a].x=r.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*z(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<_(this.cutRange,t)&&(this.cutRange=H(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:a,phase:r}=e,l=z(i),c=T(i),h=a==="wheel"||a==="burst",d=a==="lunge"||a==="riposte",p=a==="heavy"||a==="finish",u=this.cutBearing,f=H(0,(e.pos.x-this.cutOrigin.x)*z(u)-(e.pos.z-this.cutOrigin.z)*T(u)),b=e.charge>0,g=b?0:this.cutRange,m=g,v=b?0:_(g,f),w=j(.17,1.34,m),k=d?j(.8,1.89,m):0,y=p?.478:h?.51:d?.454:.359,S=j(.078,y,r)*j(.93,y+.071,r),M=j(.626,.976,r),q=j(.013,.244,r),F=h?G*j(.17,.79,r):0,L=.052*z(E*q)+.03*S+.063*w*S;o.hip.position.y-=L,o.hip.position.x+=(-.063*S+.026*q)*(1-M),o.hip.position.z+=.076*z(E*q)-.069*S,o.hip.rotation.z+=.059*S;for(let A=0;A<2;A++){const R=this.feet[A],V=R.d,D=V<0,U=D?p?.232:.022:P(y-.018-.048*w,.164,k),Q=D?y:P(p?.802:.734,.682,w),K=b?0:C((r-U)/(Q-U)),I=z(E*K),B=j(0,1,K),W=this.cutIn[A],X=V*P(.135,.236,s),N=V*P(.061,.195,s),re=V*(.224+.098*w),ie=V*(.248+.041*w),ee=D?j(p?.805:h?.802:.734,.985,r):0,le=z(E*ee);let te=P(W.x,(D?ie:X)+I*V*.042,B),oe=P(W.z,(D?re:N)-m,B)+v,Ae=(D?.067+.063*w:.041+.033*w)*I,Fe=(D?-.158:-.565)*I;const qe=this.cutAngle[A];let ue=qe+Qe((D?.126:-.244)-qe)*B;if(!D&&!b){const me=p?.268:.079;Fe-=j(me,me+.127,r)*j(me+.413,me+.15,r)*(.26+.311*w)}if(k>0){const me=j(.147,.277,r)*j(D?y:.562,D?.321:.409,r);oe=P(oe,D?-.495:.514,me*k),Ae+=(D?.035:.136)*me*k,Fe-=me*k*(D?.061:.394)}if(h){const me=j(.12,.298,r)*j(.803,.632,r),we=F+V*.29;te=P(te,V*.248*T(we),me),oe=P(oe,-V*.26*z(we),me),ue+=F,Ae=D?.109*I:.095*z(E*j(.429,.798,r))}te=P(te,X,ee),oe=P(C(oe,-.605,.609),N,ee),ue=P(ue,-V*.244+(h?G:0),ee),Ae+=(.035+.022*w)*le,Fe-=.236*le;const ze=b?0:Qe(i-u),Le=te,Y=oe;te=Le*T(ze)+Y*z(ze),oe=Y*T(ze)-Le*z(ze),ue+=ze;const ce=!h&&(b||r<=U||r>=Q&&(ee<=0||ee>=1));if(ce&&R.on){const me=R.wx-e.pos.x,we=R.wz-e.pos.z,de=c*me+l*we,fe=c*we-l*me;J(de-te,fe-oe)<.265&&(te=de,oe=fe,ue=i-R.lockYaw)}else ce&&(R.wx=e.pos.x+c*te-l*oe,R.wz=e.pos.z+l*te+c*oe,R.lockYaw=i-ue,R.lockAngle=0);const ge=.102*z(Fe)-.18*(1-T(Fe));te+=ge*z(ue),oe+=ge*T(ue);const Re=e.floor,Be=l,ve=c,Se=Re?C(Re(e.pos.x+ve*te-Be*oe,e.pos.z+Be*te+ve*oe)-e.pos.y,-.235,.241):0;R.level=he(R.level,Se,48,t),R.goal.set(te,.105*T(Fe)-.18*z(Fe)+Ae+R.level+(1-q)*H(0,W.y-.105),oe),R.orient.copy(is(Fe,ue,0)),R.pole.set(-z(ue)+.059*V,0,-T(ue)).normalize(),R.on=ce,R.planted=!1,R.toe=Fe,D&&this.previousTime<Q&&r>=Q&&this.footTick<=0&&m>.158&&(this.contacts.push(R.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:a}=t,r=e.s,l=s[`thigh${r}`],c=s[`shin${r}`],h=s[`foot${r}`],d=s.hip.quaternion.clone(),p=l.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(l.quaternion);const u=c.position.clone().applyQuaternion(d).add(p);d.multiply(c.quaternion);const f=h.position.clone().applyQuaternion(d).add(u);d.multiply(h.quaternion);const b=z(o),g=T(o);let m=-1;const v=(k,y)=>{const S=x(0,y,k).applyQuaternion(d).add(f),M=a?C(a(i.x+g*S.x-b*S.z,i.z+b*S.x+g*S.z)-i.y,-.26,.26):0;m=H(m,M-S.y)};if(v(.064,-.102),v(-.071,-.103),v(-.181,-.094),m<=3e-4)return;e.goal.copy(f),e.goal.y+=m+.001,e.orient.copy(d),e.pole.subVectors(u,p).normalize();const w=f.clone().sub(p).normalize();O(e.pole.dot(w))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:o}=e,i=e.walk,a=e.mood==="dodge",r=a?j(0,.24,e.phase)*j(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),l=T(s*3.93)+.47*z(s*5.19),c=C(o,-4,4);t.strap.rotation.set(.019+.483*H(0,T(G*this.cycle+.29)*i)+.021*z(s*4.12)+.58*Number(a)*r,.056*c+.061*l,-.039+.115*i*z(this.cycle*G)),t.knot.rotation.set(-.082-.73*r+.061*l+.137*i*z(this.cycle*G*2),.139*z(2.91*s)-.071*c,.077*z(s*2.07)+.13*i*z(this.cycle*G)),t.knotEnd.rotation.set(.27*T(s*4.01+.91)*(.47+.82*r)+.13*i*T(this.cycle*G*2),c*.137,.116*z(2.19*s+.63))}apply(e,t,s,o){const{b:i,speed:a,airborne:r,mood:l,phase:c}=e,h=J(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(y=>y.reset()),e.floor&&a>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>a&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let y=0;y<2;y++)this.plantedPos[y].copy(this.feet[y].goal),this.plantedRot[y].copy(this.feet[y].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||l!=="idle"||r||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=H(0,this.footTick-t);const p=l==="idle",u=l==="dodge",f=p&&!r;this.turnClock=f&&!this.braking?this.turnClock+t:1,!f&&!r&&(this.yawRate=0);const b=j(1.57,3.25,a),g=j(3.72,6.64,a);this.gait=he(this.gait,b,24,t),this.run=he(this.run,g,15,t),this.lateral=he(this.lateral,C(e.turnSpeed*a*.054,-1,1),11,t),this.lean=he(this.lean,C((a-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-a>.8&&f&&(this.kick=_(.23,this.kick+.043)),this.lastSpeed=a,this.kick*=Math.exp(-t*15);const m=this.previous==="jump"&&!r;if(r||(m?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*Ye(Wd,this.landingTime,1)),r)this.jump(e,t,s),this.ribbons(e),i.knot.rotation.x+=.27*C(e.fallSpeed/H0,-1,1),i.knotEnd.rotation.x+=.31*C(e.fallSpeed/H0,-1,1);else if(f){this.previous!=="idle"&&this.feet.forEach(q=>q.on=!1);const y=W1(a,this.gait,this.run),S=e.drive<-.2?-1:1,M=d>0||e.floor?d:t*a;if(m)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const q=this.turnClock/this.duration;this.cycle=Gs(1+P(this.startPhase,this.contactPhase,q)),e.dirX*=Math.exp(-t*16),e.dirZ=he(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=Gs(this.contactPhase):this.cycle=Gs(this.cycle+S*M/y+1);a<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.ribbons(e)}else if(u)this.evade(e,t),this.ribbons(e);else if(G1.has(l)&&!r){if(e.charge>0&&e.speed>.04){const y=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],S=y.map(M=>M.quaternion.clone());this.cycle=Gs(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,o),y.forEach((M,q)=>M.quaternion.copy(S[q]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const y of this.feet)y.on=!1;const v=r?"jump":l;if(this.previous!==v||u&&this.previousTime>c){for(const y of this.store)y.start.copy(y.pos),y.rotation.copy(y.q);this.blend=u?.079:this.previous==="dodge"?f?.202:.143:v==="jump"?.112:m?.106:f?.147:.089,this.transition=this.blend}if(this.previous=v,this.previousTime=c,this.store.length===0){const y=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=y.map(S=>({bone:i[S],pos:x(),q:as(),start:x(),rotation:as()})),this.blend=0}this.blend=H(0,this.blend-t);const w=this.blend>0&&t>0?j(0,this.transition,this.blend):0;for(const{bone:y,start:S,rotation:M}of this.store)w>0&&(y.position.lerp(S,w),y.quaternion.slerp(M,w));const k=!r&&v!=="rest"&&v!=="death";if(k&&w>0&&(G1.has(v)||f))for(const y of this.feet)y.on&&y.solve(i,1);if(k&&(w>0||!f||this.braking||this.turnClock<1.24*this.duration))for(const y of this.feet)this.clearGround(y,e);for(const{bone:y,q:S,pos:M}of this.store)M.copy(y.position),S.copy(y.quaternion)}}const jn=new Map;function np(n){if(!jn.has(n)){const e=qd(n);Fd(e),jn.set(n,e.finish())}return jn.get(n)}const N1=new Je,Yi=new Je,B0=x(0,-1,0),Ii=(n,e)=>{const t=new Je().setFromUnitVectors(B0,e.normalize());return n.quaternion.copy(t),t},Xi=x(),rp=n=>Math.acos(C(n,-1,1));class pi{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:a,mat:r}=u3(e,t,np(s),zl(s),o);this.model=i,this.b=a,this.mat=r,this.pos=this.model.position;const l=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?.948:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(l*(s==="smith"?1.12:1),l,l),s==="hero"&&(this.drape=new dd),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new ap;carry=new Bd;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;drape;parentRot=new Je;equipment(e){const t=this.mat.uniforms;t.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),t.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=C(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.copy(ns)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=x()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=x()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const r of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(r.quaternion);const a=Xi.set(z(e)*T(t),z(t),-T(e)*T(t));N1.setFromUnitVectors(B0,a),Yi.setFromAxisAngle(B0,s),o.weapon.quaternion.copy(i.invert()).multiply(N1).multiply(Yi)}o.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*z(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=z(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-E*.5),e.tassel.rotation.set(0,.04*z(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of vs){const a=es(i),r=Ii(e[`thigh${i}`],x(.348*a,-.041,-.247)),l=Ii(e[`shin${i}`],x(-.405*a,-.019,a>0?-.151:-.018).applyQuaternion(r.clone().invert()));e[`foot${i}`].quaternion.copy(r.multiply(l).invert()).multiply(new Je().setFromEuler(new I0(-.069,1.415*a,.938*a,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const h=Ii(e[`upper${i}`],x(a*.056,-.277,-.105)),d=Ii(e[`fore${i}`],x(-.166*a,.004+a*.015,-.198+a*.004).applyQuaternion(h.clone().invert()));e[`hand${i}`].quaternion.copy(h.multiply(d).invert()).multiply(new Je().setFromEuler(new I0(.06,-a*.219,-a*(a>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:o,mood:i}=this,a=this.phase,r=this.role==="hero",l=this.role==="bandit"||this.role==="stranger",c=i==="light"||i==="reverse"||i==="finish"||i==="heavy"||i==="lunge"||i==="wheel"||i==="burst"||i==="riposte",h=i!=="rest"&&(this.armed||c||l);this.grip(r?this.carry.advance(e,h,c,this.guard>0||i==="dodge",i==="rest"||i==="death"):h),r&&(o.weapon.scale.y=1,this.sword&&o.weapon.position.copy(ns));const d=this.speed,p=H(r?.431*j(.014,.452,d):0,j(.08,1.66,d));this.walk=he(this.walk,p,13,e);const u=j(2,6.2,d),f=this.walk;this.air=he(this.air,this.airborne?1:0,15,e),this.turnSpeed=he(this.turnSpeed,C(Qe(this.yaw-this.oldYaw)/H(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const b=this.drive<-.2?-1:1;d>.04&&(this.dirZ=he(this.dirZ,this.drive*b,12,e),this.dirX=he(this.dirX,this.side*b,12,e));const g=P(.61,1.28,u),m=C(d/(2*g),.19,2.66);this.step+=m*e*b;const v=G*this.step,w=T(v),k=z(v),y=z(s*2.31);this.stance=he(this.stance,this.sword?1:0,12,e),this.combat=he(this.combat,this.guard,18,e);const S=this.stance,M=this.combat,q=i==="impact"?z(a*E):0,F=i==="break"?j(0,.19,a)*j(1,.72,a):0,L=i==="death"?j(0,.77,a):0,A=i==="rest"?j(0,.43,a):0,R=i==="bow"?z(E*a)**1.8:0,V=(1-this.air)*(1-A),D=f*V*(1-L),U=z(E*a),Q=r?.01:z(s*.414)*.025,K=f*(.58+.45*u),I=.048*S+.071*M+.02*q+.19*F;let B=-.038-u*D*.235-.031*D-.011*y+q*.6-.48*F-.56*R,W=-.17*D*w+.15*S-.28*M,X=.025*w*D-.043*S,N=.969+.004*y-.042*D+.021*u*D+(.019+.017*u)*z(v*2-.63)*D-I,re=.103*w*D-.115*S,ie=0,ee=0,le=1.03,te=-1.14,oe=.31,Ae=1.21,Fe=-.37,qe=0;const ue=i==="work"?bl(a)*this.workWeight:0,ze=i==="heal"?j(0,.33,a)*j(1,.68,a):0;if(c){const de=i==="wheel"||i==="burst",fe=i==="lunge"||i==="riposte",Ve=i==="heavy"||i==="finish",ht=i==="reverse"?-1:1,hs=de?.79:fe?.53:Ve?.69:.61,He=ie=j(de?.17:fe?.29:Ve?.358:i==="reverse"?.166:.135,hs,a),Yo=j(0,fe?.212:.17,a),x0=j(1,hs+.034,a);ee=Yo*x0;const Ct=z(E*He);B-=ee*(.11+.21*Ct),W+=ee*(fe?-.46+.83*He:Ve?-.262+.491*He:ht*(-.73+1.39*He)),re+=ee*(fe?-.27+.58*He:Ve?-.155+.316*He:ht*(-.38+.64*He)),N-=ee*(.043+Ct*.079),X+=ee*(fe?.104:Ve?.14:ht*(-.16+.29*He)),de&&(re+=He*G),Ve?(le=P(.54,-.23,He),te=P(1.12,-.97,He),Ae=P(.18,-.164,He),Fe=P(2.017,-.617,He),oe=P(1.3,.13,He),qe=.39):fe?(le=P(.89,-.116,He),te=P(-.399,-.11,He),Ae=P(.029,-.088,He),Fe=P(.05,0,He),oe=P(1.68,.093,He)):(le=ht*P(1.04,-.71,He)+.03,te=(ht===1?.32:-.31)*(1-He*1.97)-.22,Ae=ht*P(2.11,-1.82,He)+(de?-He*G:0),Fe=ht*(.64-1.12*He)-.1,qe=ht*E*.43,oe=.32+.56*(1-Ct)),de&&He>.5&&(Ae+=G)}i==="spell"&&(B+=.19*z(a*G),W-=.39*U,N-=.11*U),i==="work"&&(B-=.123*this.workWeight+ue*.311,W+=.281*ue-.112*this.workWeight,N-=.029*ue,re+=.06*ue,X-=.088*ue),this.role==="elder"&&(B-=.162),o.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,o.hip.position.set(.028*D*k+.006*z(1.2*s),P(P(N,.292,A),.175,L),0),o.hip.rotation.set(L*1.44,re,.039*D*k-L*.13),o.body.rotation.set(B+L*.196-.132*A,W,.005*y+X+.006*this.turnSpeed*f),o.neck.rotation.set(-.19*B-.039*F,.33*this.look-.27*W,0),o.head.rotation.set(-.66*B+(r?-.025:.015)+.027*z(s*1.9)-.24*F-.269*A+this.tilt,.67*this.look-.5*W+.052*T(s*.93)+Q,-X*.46),i==="work"&&(o.head.rotation.x-=.263*this.workWeight-.03*ue),o.knot.rotation.set(-.088-.5*K+.052*z(s*3)+.091*w*D,.22*z(s*2.1)-this.turnSpeed*.07,.091*z(s*2.43)+.09*k*D),o.knotEnd.rotation.set(.21*T(s*3.8+.34)*(.41+K),this.turnSpeed*.13,.14*z(s*2));const Le=j(-5,3,this.fallSpeed),Y=C(.67*f+.19*u+.39*this.air);for(const de of vs){const fe=es(de),Ve=fe>0,ht=o["thigh"+de],hs=o["shin"+de],He=o["foot"+de],Yo=o["upper"+de],x0=o["fore"+de],Ct=o["hand"+de],fi=o["robe"+de],lh=o["robeEnd"+de],Qa=(this.step+(Ve?0:.5)+1e3)%1,Ka=Ve?0:1,mi=.501-.103*u,Nr=C((Qa-mi)/(1-mi)),Qr=((Qa<mi?Qa/mi:1-j(0,1,Nr))-.5)*g*(1-u*.21),Ya=z(Nr*E),hh=Ya*(.127+u*.234)*D;let w0=P(fe*(.076+.145*S+.04*M),Qr*this.dirZ,D),gi=fe*(.046+S*.096)*(1-.62*D)+Qr*this.dirX*D*.75;if(ee>0&&(w0+=fe*ee*.093,gi+=fe*ee*.038),this.floor&&V>.9&&!L){const Rt=z(this.yaw),vi=T(this.yaw),zo=gi+fe*.103,dh=this.floor(this.pos.x+vi*zo-Rt*w0,this.pos.z+Rt*zo+vi*w0);this.stepLift[Ka]=he(this.stepLift[Ka],C(dh-this.pos.y,-.168,.211),17,e)}const Ia=H(.185,N-.118-hh-this.stepLift[Ka]),Kr=_(.8538,J(Ia,gi,w0)),Yr=rp((Kr*Kr-.43**2-.424**2)/(2*.43*.424));let Ps=Oe(-w0,Ia)+Yr*.496,oo=-Yr,k0=Oe(gi,Ia);Ps=P(Ps,Ve?-.13+.57*Le:.97+.18*Le,this.air),oo=P(oo,Ve?-.42-.98*Le:-1.12,this.air),Ps=P(Ps,1.32,A),oo=P(oo,-2.22,A),k0=P(k0,fe*.84,A),Ps=P(Ps,.052,L),oo=P(oo,-.23,L),ht.rotation.set(Ps,-.36*re*(i==="wheel"||i==="burst"?0:1)-.058*fe,k0,"ZXY"),hs.rotation.set(oo,0,-fe*A*.26),He.rotation.set(-(Ps+oo)*(.987-.22*Ya)-Ya*.53+this.air*.362,0,-k0*.89),r||(fi.rotation.set(.42*Ps-Y*.33-.07+.053*y,-.093*fe-.09*w*fe*f,fe*(.048+f*.093)+.26*k0),lh.rotation.set(-.57*Y+.115*z(s*3.8+fe)+.14*k*fe*f-.075,.069*fe+this.turnSpeed*.05,-.041*fe+.059*z(s*2.6+fe)));const bi=-w*fe;let Xe=-.155+.043*T(s*2.34)+bi*D*(.41+u*.39)-.27*u*D,Wt=.052*fe+.162*bi*D,Pt=fe*(.222+.087*f+.084*S+.016*y),at=.26+.047*y+.91*u*D+.24*D;if(Ve&&this.sword){Xe=P(Xe,-.284+.24*bi*D,.81),at=P(at,.61+.137*bi*D,.86),Pt=.433+.103*D;const Rt=M*(1-ee);Xe=P(Xe,.814,Rt),Wt=P(Wt,.13,Rt),Pt=P(Pt,.116,Rt),at=P(at,1.18,Rt),ee>0&&(Xe=P(Xe,te+E/2-oe*.513-B,ee),Wt=P(Wt,-le-W-re*(i==="wheel"||i==="burst"?0:.814),ee),Pt=P(Pt,.019,ee),at=P(at,oe,ee))}if(!Ve){if(r&&c){const Rt=i==="lunge"||i==="riposte",vi=i==="reverse"?1-ie:ie,zo=j(0,.524,vi);Xe=P(Xe,P(.693,Rt?-1.03:-.734,zo),ee),Wt=P(Wt,P(-.49,.028,zo),ee),Pt=P(Pt,P(-.144,-.615,zo),ee),at=P(at,P(1.047,.337,zo),ee)}else Xe-=ee*.96,at+=ee*.59,Pt-=ee*.33;if(Xe=P(Xe,.75,M),Wt=P(Wt,-.36,M),at=P(at,1.25,M),i==="spell"||i==="point"){const Rt=i==="point"?a:U;Xe=P(Xe,1.31,Rt),at=P(at,.28,Rt),Pt=P(Pt,-.058,Rt),Wt=P(Wt,-.15,Rt)}Xe=P(Xe,.53,ze),at=P(at,1.967,ze),Wt=P(Wt,-.556,ze)}i==="work"&&Ve&&(Xe=-.21,at=.354,Pt=.37),i==="reach"&&(Xe=P(Xe,.882,U),at=P(at,.68,U)),Xe=P(Xe,-.73+fe*.39,this.air),Pt+=fe*.66*this.air,Xe+=.38*A,at+=.97*A,Pt+=fe*.67*L+fe*.35*q,Yo.rotation.set(Xe,Wt,Pt,"YXZ"),x0.rotation.set(at,0,-fe*.051),Ct.rotation.set(.056*y-.16*M,0,-.073*fe)}o.back.rotation.set(-.09-.53*Y-.057*T(s*2.4)+.069*w*D,.12*z(s*1.4)+this.turnSpeed*.066,-.14+.076*z(s*1.76)),o.backEnd.rotation.set(.13*z(s*3.7+1.7)+.14*f*k-.19*Y,this.turnSpeed*.053,.13*T(s*1.88+1.1)),o.strap.rotation.set(-.069+f*.171*w,.09*y,-.044+.036*k*f),r&&(o.strap.rotation.set(.13+.59*H(0,w*f)+.069*z(s*4.2),.07*y,-.082+.091*k*f),o.body.position.y=.147,o.scabbard.position.set(.166,.385,.144),o.scabbard.scale.set(.837,.767,.86),o.scabbard.rotation.set(-.031-.017*k*D,0,-.477+.012*z(s*1.95),"YXZ"));const ce=r&&c?Rd(i):void 0;ce&&(Ae=Ye(ce,a,1),Fe=Ye(ce,a,2),Dd(this,ce,j(0,.107,a)*j(1,.897,a))),r&&this.movement.apply(this,e,S,M);const ge=i==="dodge"?j(0,.17,a)*j(.923,.476,a):0,Re=P(1.36+.13*w*D+ge*1.18,-.83,M),Be=P(-.49+.12*z(s*1.53)*D+ge*.62,.69,M),ve=ce?1:ee;this.poseWeapon(P(Re,Ae,ve),P(Be,Fe,ve),P(.35,qe,ee)),r&&(this.carry.apply(this,e),this.carry.follow(this,e),(i==="heavy"||i==="finish")&&this.carry.overhead(this,ie,ee),this.carry.align(this,e),this.carry.tassel(this,e));const Se=this.mat.uniforms,me=(s+1.3)%18.956,we=de=>j(de,de+.062,me)*j(de+.183,de+.087,me);if(Se.uSpeak.value=0,Se.uFace.value.set(.16*R,0,-.24*ue-.26*q,.28*ue),Se.uBlink.value=H(L,we(.007),we(4.731),we(7.527),we(7.801)*.87,we(13.041),we(16.5)),r){const de=C(.44*ee+.37*ee*z(E*ie)+.55*M+.19*u*D+.49*ge+q);Se.uMuscle.value.set(de,1-o.foreR.quaternion.w**6,1-o.foreL.quaternion.w**6);const fe=z(4.3*s)*.0019+.0013*z(7*s);Se.uWisps.value.set(fe-.0018*this.turnSpeed,7e-4*y+.003*D*(1-.7*k),.0013+.0035*D+.0084*D*u+.012*ge+.0011*z(3*s));const Ve=(.0034+.0034*z(s*.91))*Math.tanh(9*z(s*1.04)+1.53*z(s*3.2));Se.uFocus.value.set(C(.012*this.look+.002*this.turnSpeed+Ve*(1-S),-.013,.013),C(.0011*z(s*3.07)+.0028*z(s*.61)+.011*this.tilt,-.009,.009)),Se.uBlink.value=H(Se.uBlink.value,.177*de+.67*q),Se.uFace.value.set(-.31*de,.133*u*D,-.44*de-.134*M+.044*y,.22*M-.256*ee-.319*q),Se.uSpeak.value=.26*ee*z(E*ie)+.201*q+.099*D*u*y*y}if(Se.uGrasp.value.set(this.sword?1:.085+f*.51+ge*.52,i==="heal"?ze*.8:i==="heavy"||i==="finish"?.12+.88*ee:.04+f*.56+M*.28+ge*.57),Se.uSeal.value=0,Se.uSteel.value=this.steel,Se.uStrike.value=C(this.hit),Se.uFade.value=C(this.opacity),r){const de=(1-f)*(1-M)*(1-ee)*(1-ge);Se.uGrasp.value.x=P(Se.uGrasp.value.x,1,j(.22,.332,this.carry.progress)),this.sword||(Se.uGrasp.value.x+=(.126+.021*z(2.39*s-.29))*de),Se.uGrasp.value.y+=(.124+.017*z(2.27*s+.66))*de}if(i==="work"&&b3(this),r&&A>.96&&this.seated(),r&&!t&&this.drape?.solve(this,e),r||this.role==="smith")for(const de of vs){const fe=o[`upper${de}`],Ve=o[`cap${de}`];Xi.copy(B0).applyQuaternion(fe.quaternion),Xi.y-=.35,Yi.setFromUnitVectors(B0,Xi.normalize()),Ve.quaternion.identity().slerp(Yi,.45)}}}class Wl{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=x();focus=x();away=x();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;right=x();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,o=t?0:e.lookY*this.sensitivity;this.yaw=Qe(this.yaw+s*.00257),this.pitch=C(this.pitch-o*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=C(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=_(1,this.shake+e)}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,a=this.pending;this.pending=!1;const r=o.armed||!!t,l=o.speed,c=C((1.3-i.aspect)/.71),h=this.time+=e,d=j(3.1,6.2,l);let p=this.range+(this.photo?0:(r?.89:0)+d*.53+c*.74),u=this.shift*(this.photo?1:r?.61:1)*(1-c*.64)*(this.range/3)**.44;if(t){const L=t.x-s.x,A=t.z-s.z,R=J(L,A);this.yaw=Is(this.yaw,Oe(L,-A),9,e),this.pitch=he(this.pitch,C(Oe(t.y-s.y-.87,R+p),-.51,.241),7.4,e),p+=.32,u=.409}this.offset=a?u:he(this.offset,u,5.7,e),this.dist=a?p:he(this.dist,p,7.4,e);const f=z(this.yaw),b=T(this.yaw),g=z(this.pitch),m=T(this.pitch);this.right.set(b,0,f),this.away.set(-f*m,-g,b*m);const v=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,w=s.y+v+(o.airborne?-.09:0)+.009*o.walk*z(o.step*G*2);(a||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,w,s.z),this.pivot.x=he(this.pivot.x,s.x,19,e),this.pivot.z=he(this.pivot.z,s.z,19,e),this.pivot.y=he(this.pivot.y,w,o.airborne?13:11,e);const k=this.offset<0?this.right.clone().negate():this.right,y=this.collision.cameraDistance(this.pivot,k,O(this.offset));this.focus.copy(this.pivot).addScaledVector(k,y);const S=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=a?S:_(S,he(this.actual,S,10,e));const M=j(.39,1.81,this.actual);M<1&&(this.focus.lerp(this.pivot,1-M),this.actual=_(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const q=this.shake*this.shakeScale;i.position.x+=.037*q*T(h*117.6),i.position.y+=.046*q*z(h*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*q*z(h*73)),this.speedFov=he(this.speedFov,this.photo?0:d*4.3+Number(r)*2,4,e);const F=C(this.fov+this.speedFov+c*7,22,87);O(i.fov-F)>.02&&(i.fov=F,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:j(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(cp.set(-.22,.93,.31))}}const cp=x(),lp={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},Q1={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class hp{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=lp[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=C(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(this.gamepad=!1,!o&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,a=s.clientY-o.y;O(i)+O(a)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=a*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(O(s.movementX)+O(s.movementY)>1&&(this.gamepad=!1),O(s.movementX)<360&&(this.lookX+=s.movementX),O(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=a=>{if(s!==a.pointerId)return;const r=e.getBoundingClientRect(),l=r.width*.39,c=(a.clientX-r.x-r.width*.5)/l,h=(a.clientY-r.y-r.height*.5)/l,d=J(c,h);this.gamepad=!1,this.joyRun=d>(this.joyRun?1.01:1.145),this.joyX=c/H(1,d),this.joyY=-h/H(1,d),t.style.transform="translate("+this.joyX*l+"px,"+-this.joyY*l+"px)"};e.addEventListener("pointerdown",a=>{!this.live||s!==-1||(a.preventDefault(),s=a.pointerId,e.setPointerCapture(s),o(a))}),e.addEventListener("pointermove",o);const i=a=>{s===a.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=Q1[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const o=H(O(e),O(t));if(o<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||o<.55)return;const i=O(e)>O(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(i!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===i?.121:.39,this.axisKey=i,this.gamepad=!0,this.onMenuKey(i))}poll(e){const t=l=>Number(this.keys.has(l));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.(),a=i?.[this.padIndex]??i?.find(l=>l?.connected);if(this.padLook=0,a){this.padIndex>=0&&a.index!==this.padIndex&&this.detach(),this.padIndex=a.index;const[l=0,c=0,h=0,d=0]=a.axes,p=J(l,c),u=J(h,d),f=C((p-this.deadzone)/(.982-this.deadzone)),b=C((u-this.deadzone)/(.978-this.deadzone)),g=f/H(p,.001),m=b*(.39+.61*b)/H(u,.001);this.live?((f>.033||b>.018)&&(this.gamepad=!0),this.waitNeutral=p>.47,this.axisKey=void 0,s+=l*g,o-=c*g,this.padLook=h*m,this.lookX+=this.padLook*e*1068,this.lookY+=d*m*e*851):this.menuStick(l,c,e);for(const[v,w]of Object.entries(Q1)){const k=+v,y=a.buttons[k],S=y?.pressed||(k===6||k===7)&&y?.value>(this.padPressed.has(k)?.21:.47);S&&!this.padPressed.has(k)?(this.gamepad=!0,this.padPressed.add(k),this.live?this.put("pad"+v,w):this.onMenuKey(k===0?"confirm":k===1?"cancel":k===4?"prev":k===5?"next":k===12?"up":k===13?"down":k===14?"left":k===15?"right":w)):!S&&this.padPressed.has(k)&&(this.padPressed.delete(k),this.lift("pad"+v))}}else this.padIndex>=0&&this.detach();const r=H(1,J(s,o));this.moveX=s/r,this.moveZ=o/r}}const Nl=1,Ql="skyfall.shijing.slot.1",Kl="skyfall.shijing.options.1",ii=n=>n==="old"?"父亲旧剑":"照水",br=n=>n==="blade"?"裂石":"回风",Yl=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!1,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),ga=()=>({schema:Nl,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:Ft.slice(0,6).map(n=>n.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),be=(n,e)=>n.flags.includes(e),dt=(n,e)=>{n.includes(e)||n.push(e)},La=n=>["petal","bamboo","spring"].filter(e=>be(n,e)).length,St=n=>110+(n.level-1)*14+et(n,"root")*10+et(n,"hp"),$s=n=>92+(n.level-1)*5+et(n,"step")*4+et(n,"energy"),$t=n=>68+(n.level-1)*6+et(n,"soul")*5+et(n,"mp"),ai=n=>60+(n.level-1)*6+et(n,"root")*4+et(n,"poise"),W0=n=>3+Number(be(n,"salve"))+Number(be(n,"cup")),ni=n=>n.level>=10?1/0:58+25*n.level+3*(n.level-1)**2,Or=n=>14+(n.level-1)*2+et(n,"force")+et(n,"attack")+(n.weapon==="old"?n.oldRank*4:6+n.waterRank*4),Il=(n,e)=>{const t=e==="old"?n.oldRank:n.waterRank;return{copper:22+t*18,ore:1+t}},dp=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],ba=n=>ye(n/3600)+" 时 "+String(ye(n/60)%60).padStart(2,"0")+" 分";function qn(n){if(!n||typeof n!="object")return!1;const e=n;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function pp(){try{return Xl(localStorage.getItem(Ql))}catch{return null}}function Xl(n){try{if(!n)return null;const e=JSON.parse(n);if(!e||e.schema!==Nl||!qn(e.loc)||!e.updated)return null;const t=ga();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:H(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(a=>typeof a=="string"&&a.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=C(ye(t.level),1,10),t.chapter=C(ye(t.chapter),0,5),F2(t),t.quick=C(ye(t.quick),0,3),t.hp=C(t.hp,1,St(t)),t.mp=C(t.mp,0,$t(t)),t.doses=C(ye(t.doses),0,W0(t)),t.charge=C(t.charge,0,100),t.oldRank=C(ye(t.oldRank),0,3),t.waterRank=C(ye(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&be(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),qn(e.pin)&&(t.pin=s(e.pin)),qn(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),dt(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function $l(n){try{return n.updated=Date.now(),localStorage.setItem(Ql,JSON.stringify(n)),!0}catch{return!1}}function up(){const n=Yl();try{const e=JSON.parse(localStorage.getItem(Kl)||"{}");for(const t of Object.keys(n))typeof e[t]==typeof n[t]&&Object.assign(n,{[t]:e[t]});n.gamma=C(n.gamma,.65,1.5),n.zoom=C(n.zoom,2,6),n.view=C(n.view,40,74),n.scale=C(n.scale,.6,1.5),[0,30,45,60,90,120].includes(n.fps)||(n.fps=0),n.bloom=C(n.bloom,0,2),n.vignette=C(n.vignette),n.foliage=C(n.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(n.weather)||(n.weather="auto"),n.quality=C(Math.round(n.quality),0,3),n.deadzone=C(n.deadzone,.04,.34),["hybrid","hold","toggle"].includes(n.sprint)||(n.sprint="hybrid"),n.sensitivity=C(n.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])n[t]=C(n[t])}catch{}return n}function _l(n){try{localStorage.setItem(Kl,JSON.stringify(n))}catch{}}const Ee=(n,e,t,s,o,i=2.31,a=0,r="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,yaw:a,zone:r}),ls=[Ee("father","林铁匠","person",10.98,-6,2.94,.18),Ee("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),Ee("seller","阿芷","person",-7.3,-4.57,2.59,2.37),Ee("hunter","顾山","person",-93.9,-87.2,2.88,4.57),Ee("guide","白衣客","person",-1.7,-99.3,3.12,2.53),Ee("well","古井","well",0,0,3.72),Ee("home","枫下","circle",3.26,5.36,2.31,.08),Ee("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),Ee("forest","听竹亭","circle",53.43,34.42,2.4,.12),Ee("pass","山门","circle",6.11,-86.12,2.4,.14),Ee("summit","望云台","circle",-90.2,-105.96,2.4,.39),Ee("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),Ee("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),Ee("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),Ee("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),Ee("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),Ee("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),Ee("walkBox","栈道木箱","chest",54.12,-82.21,2.26,2.96),Ee("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),Ee("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),Ee("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),Ee("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),Ee("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),Ee("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),Ee("anvil","铁砧","forge",11.41,-6.99,2.27,.17),Ee("gate","界碑","monument",118.14,-168.32,2.62,2.31),Ee("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),Ee("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),Ee("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[n,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.01,53.3],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())ls.push(Ee("herb"+n,"青心草","herb",e,t,2.01,n*1.5));for(const[n,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())ls.push(Ee("ore"+n,"赤铜矿","ore",e,t,2.18,.12*n,n>=12?"under":"surface"));const Ne=Object.fromEntries(ls.map(n=>[n.id,n])),Tn=ls.filter(n=>n.kind==="circle"),fp=ls.filter(n=>n.kind==="seal"),Dt=(n,e,t,s,o,i=9,a="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:i,zone:a}),Ur=[Dt("petal","失心樵夫","shade",-78.25,50.67,7),Dt("spring","失心渔夫","shade",-48,-29.32,7.3),Dt("bamboo","失心猎户","shade",47.44,56.18,7.1),Dt("hill","山匪","duelist",-5.44,-61.15,8),Dt("brook","山匪","duelist",66,-6.21,7.8),Dt("wild","失心猎户","shade",-98.91,-68.22,7.3),Dt("upper","浊影剑客","duelist",76.39,-134.58,7.3),Dt("step","山匪","duelist",-27.87,-124.41,7.6),Dt("cliff","浊影剑客","duelist",136.5,-130,7.5),Dt("valley","失心樵夫","shade",-19.13,86.9,8.4),Dt("lake","失心渔夫","shade",-46.27,70.39,7.9),Dt("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),Dt("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),Dt("boss","黑衣人","boss",1.44,-104.9,12.5)],Ca=Object.fromEntries(Ur.map(n=>[n.id,n])),mp=ls.filter(n=>n.kind==="herb"),K1=ls.filter(n=>n.kind==="chest");function ui(n,e){return e.id==="father"?n.chapter<4:e.id==="guide"||e.id==="memory"?n.chapter>=4:e.kind==="seal"?!be(n,e.id):e.kind==="blade"?!be(n,"riverSword"):e.kind==="herb"||e.kind==="ore"?!n.opened.includes(e.id):!0}const Zl={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function Fn(n,e){let t=1/0,s;for(const o of e){const i=Me(n.loc,o)+(n.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function Ks(n,e=n.target){let t=e==="main"?dp[n.chapter]:Zl[e],s="",o="",i=null,a=!1;if(e==="main")switch(n.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=Ne.father;break;case 1:{const r=fp.filter(c=>!be(n,c.id)),l=Fn(n,r);o="平息浊痕  "+La(n)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=l||Ne.father,l||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=Ne.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=Ca.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=Ne.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=be(n,"ember")?null:Ne.memory,a=!0}else if(e==="herbs"){a=be(n,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const r=be(n,"needHerbs")&&n.herbs<3;o=a?"药葫芦已扩充":r?"采青心草  "+n.herbs+" / 3":"拜访姜婆婆",i=a?null:r&&Fn(n,mp.filter(l=>ui(n,l)))||Ne.aunt}else if(e==="letter")a=be(n,"letterDone"),o=a?"家书已送达":be(n,"answer")?"将回信带给阿芷":be(n,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=a?null:be(n,"letter")&&!be(n,"answer")?Ne.hunter:Ne.seller;else if(e==="spring")a=be(n,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=a?"已取得照水":n.loc.zone==="surface"?"沿古井下到暗河":n.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=a?null:n.loc.zone==="surface"?Ne.well:n.cleared.includes("watcher")?Ne.blade:Ca.watcher;else if(e==="vista"){const r=Ke.filter(l=>!n.seen.includes(l.id));a=!r.length,o="踏访石井村  "+(13-r.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=Fn(n,r.map(l=>({...l,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:a}}function Pa(n){const e=n.pin||Ks(n).dest;return!e||e.zone===n.loc.zone?e:n.loc.zone==="under"?Ne.rope:Ne.well}const gp={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},bp=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class vp{constructor(e,t,s){this.r=e,this.w=t,this.e=s;function o(i,a,r=[],l=0){const c=new pi(e,t.surface,a,i.name);c.model.visible=!1,c.pos.set(i.x,t.land.support(i.x,i.z),i.z),c.yaw=i.yaw,c.floor=t.land.sole;const h={a:c,q:i,route:r,next:1,wait:l*.81,phase:0,working:!1};return a==="smith"&&(h.hammer=m3(c),c.workWeight=1),a==="vendor"&&r.length&&(c.mat.uniforms.uIndex.value=2),h}for(const i of ls){if(i.kind!=="person")continue;const a=o(i,gp[i.id]);this.cast.set(i.id,a),this.all.push(a)}for(const[i,[a,r,l]]of bp.entries()){const[c,h]=l[0];this.all.push(o({id:"passer"+i,kind:"person",name:r,x:c,z:h,zone:"surface",range:1.82,yaw:1.72},a,l,i))}}r;w;e;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a,q:r,route:l}=i,c=Me(a.pos,t.pos),h=Me(a.pos,this.r.cam.position),d=ui(s,r)&&h<57&&(!l.length||s.hour>5&&s.hour<20.51);if(a.model.visible=d,!d)continue;a.opacity=1-j(47,57,h);const p=o===r.id,u=Oe(t.pos.x-a.pos.x,a.pos.z-t.pos.z),f=r.id==="father",b=c<(f?i.working?3.11:3.56:2.87)||p;let g=0,m=b?u:r.yaw;if(f){const v=this.time/1.616%1;i.working=!b,a.workWeight=he(a.workWeight,!b&&O(Qe(a.yaw-.205))<.21?1:0,14,e),b?a.action("work",i.phase):(a.action("work",v),i.phase<ha&&v>=ha&&a.workWeight>.99&&(a.action("work",ha),this.e.cue("forge",gl.clone(),.87,a)),m=.205),b||(i.phase=v)}else if(l.length){const v=l[i.next];i.wait-=e;const w=v[0]-a.pos.x,k=v[1]-a.pos.z,y=Oe(w,-k);if(b||(m=y),!b&&i.wait<0&&O(Qe(y-a.yaw))<.68){const S=a.pos.clone();this.w.land.move(a.pos,z(y)*e*1.23,-T(y)*e*1.23,.269),J(w,k)<.32||Me(S,a.pos)<.001&&e>.002?(i.next=(i.next+1)%l.length,i.wait=i.next===1?3.87:.56):g=1.23}}else p&&o==="guide"&&s.chapter===4?a.action("point",.98):!p&&r.id==="aunt"?a.action("bow",.27+.114*z(this.time*1.45)):a.action("idle",0);a.yaw=Is(a.yaw,m,p?6.72:3.81,e),a.look=b?C(-Qe(u-a.yaw),-.71,.71):.32*z(this.time*.83+r.x),a.tilt=b?C((t.pos.y-a.pos.y)*.23,-.16,.17):0,a.speed=he(a.speed,g,11,e),a.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=Me(t.pos,s);if(o<.61&&O(s.y-t.pos.y)<1.2){const i=Oe(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,z(i)*(.613-o),T(i)*(.613-o),.349,e.airborne)}}}}const vr=7528399,yp=16373380;function xp(n,e){const o=e?1.62:1.14;n.cyl(0,-.147,0,o,.351,"slab",8028797,24,o-.044),n.cyl(0,.036,0,o*.86,.041,"granite",7370873,32);for(const i of[.393,.64,.91,.978]){const a=o*i;n.ring(0,.058,0,a,a,.017,"bronze",i===.64?10194541:Ue,58,5)}for(let i=0;i<16;i++){const a=i/16*G,r=n.frame(0,.066,0,a);if(i%2)r.box(0,0,o*.551,.012,.022,.667*o,"bronze",10454370),r.box(0,0,o*.79,.074,.023,.075,"bronze",Ue,.785);else{for(let l=0;l<3;l++){const c=(.68+l*.08)*o;if(i/2&1<<l)r.box(0,0,c,.298,.012,.046,"bronze",Ue);else for(const h of[-.097,.097])r.box(h,0,c,.119,.012,.041,"bronze",Ue)}r.box(0,0,o*.496,.134,.025,.132,"bronze",12756861,.785),r.box(0,.018,o*.493,.091,.016,.091,"granite",5595995,.785)}}n.cyl(0,.06,0,o*.368,.043,"slab",4345938,32),n.ring(0,.082,0,o*.287,o*.287,.013,"metal",Ue,40,5);for(let i=0;i<8;i++)n.frame(0,.08,0,i*E/4).patch("bronze",Ue,5,4,(r,l,c)=>c.set((r-.5)*.137*z(l*E),.009+.017*z(l*E)*z(r*E),.367*l),.14,.35);if(n.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const i of[-1,1]){const a=n.frame(i*1.25,0,-1.1);a.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),a.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),a.cyl(0,.938,0,.295,.095,"bronze",Ue,8),a.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let r=0;r<6;r++)a.frame(0,.916,0,r*E/3).rod(x(0,0,.12),x(0,.293,.257),.045,.012,"bronze",Ue,6)}}function Y1(n,e){const t=e==="seal",s=e==="soul",o=t?15876632:s?16759872:vr,i=t?.56:s?.31:e==="eye"?1.054:.73;n.ring(0,0,0,i,i,.009,"bright",o,58,4),n.ring(0,.021,0,i*.962,i*.962,.004,"bright",o,58,4);for(let a=0;a<8;a++){const r=n.frame(0,0,0,a*E/4);r.box(0,0,i,.068,.012,.068,"bright",o,.785),r.box(0,-.013,i*.881,.012,.014,i*.14,"bright",o);for(let l=0;l<3;l++)r.box(.071+l*.04,0,i-.014,.01,.012,.045,"bright",o)}for(const a of[-1,1])n.frame(0,0,0,a*E/2).patch("bright",o,1,27,(l,c,h)=>{const d=i*(.87-.69*c),p=G*c;h.set(d*T(p),.034+c*.603+l*.009*z(c*E),d*z(p))},1,.7,(l,c)=>.4+.65*z(c*E))}function wp(n,e){n.box(0,.238,0,.956,.46,.541,"timber",10249018),n.box(0,.046,0,1.05,.095,.617,"metal",pt),n.box(0,.456,0,1.041,.061,.629,"bronze",Ue),n.box(0,.484,0,.944,.05,.487,"dark"),n.box(0,.517,0,.833,.071,.419,"bright",yp),n.box(0,.538,0,.585,.053,.371,"linen",8922916),n.box(0,.394,.331,.133,.181,.036,"bronze",Ue),n.ring(0,.414,.342,.048,.048,.015,"metal",pt,11,4);for(const o of[-1,1]){n.box(o*.417,.259,0,.069,.42,.604,"metal",pt);for(const i of[.106,.239,.379])n.ball(o*.415,i,.308,.016,.016,.012,"bronze",Ue,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let o=0;o<6;o++){const i=(o-2.5)*.303;s.box(0,-.119+.382*T(i),.382*z(i),1.034,.055,.118,"wood",13011798,Z(i,0,0));for(const a of[-1,1])s.box(.417*a,-.118+.382*T(i),.382*z(i),.054,.079,.125,"metal",pt,Z(i,0,0)),s.box(.506*a,.019+.169*T(i),.281*z(i),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Ue),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function kp(n,e){const t=ae(e*391+78);for(let o=0;o<12;o++){const i=n.frame(0,.014,0,o*G/12),a=.23+.26*t(),r=.27*t();i.patch("plain",$(o%3===0?3245655:7250243,.73+t()*.4),4,6,(l,c,h)=>{h.set((l-.5)*.121*z(E*c),a*z(c*2.24),c*r+.017*z(l*E))},.091,.28,(l,c)=>.44+c*.81)}n.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=n.frame(0,.546,0,.54);for(let o=0;o<7;o++)s.frame(0,0,0,o*G/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,Z(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function zp(n,e){const t=ae(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const o=.34*t()-.17,i=.34*t()-.17,a=n.frame(o,-.039,i,Z(.47*(t()-.5),s*2,.73*(t()-.5))),r=.18+t()*.37;a.loft([[-.043,.109],[.162,.142],[r,.074],[r+.074,.003]],"granite",$(3287346,.31+1.33*t()),6),a.ring(0,r-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function Sp(n,e){const t=ae(e);for(let s=0;s<6;s++){const o=n.frame(t()*.41-.19,0,t()*.42-.2,Z(t()-.44,0,t()-.63)),i=.119+t()*.249;o.loft([[-.079,.09],[i*.56,.13],[i,.098],[i+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),o.ring(0,i,0,.089,.093,.008,"bright",15767862,6,3)}}function Mp(n,e,t){switch(e.kind){case"eye":case"circle":xp(n,e.kind==="eye");break;case"herb":kp(n,t);break;case"ore":Sp(n,t);break;case"seal":zp(n,e.id);break;case"monument":case"tablet":{n.box(0,.122,0,1.78,.358,.92,"granite",11842982),n.box(0,.439,0,1.047,.321,.693,"slab",13026488),n.box(0,1.43,0,.981,1.762,.438,"slab",9013382),n.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),n.box(0,2.4,0,1.37,.26,.645,"granite",11512219),n.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)n.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Ue,Z(0,0,.785));break}case"blade":{n.cyl(0,.226,0,.772,.41,"granite",12171953,8,.614),n.cyl(0,.421,0,.474,.26,"slab",7634291,8,.294),n.ring(0,.555,0,.288,.288,.021,"bright",vr,21,4),cl(n,0,.54,0,.08),n.box(-.037,.986,.014,.018,.91,.017,"bright",vr,Z(0,0,.08));break}case"ember":{n.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),n.box(.092,.216,0,.159,.151,.241,"metal",pt,.25),n.rod(x(.108,.216,.01),x(-.29,.158,.16),.031,.029,"wood");break}}}class jp{constructor(e,t){this.r=e,this.world=t;for(const[o,i]of ls.entries()){if(["person","well","rope","forge"].includes(i.kind))continue;const a=i.zone==="under"?t.cave:t.land,r=i.zone==="under"?t.under:t.surface,l=a.floor(i.x,i.z),c=x(i.x,l,i.z),h=new lt(0),d=new lt;i.kind==="chest"?wp(h,d):Mp(h,i,o);const p=h.finish(e,r,i.name);p.position.copy(c),i.zone==="surface"&&["circle","eye"].includes(i.kind)&&p.quaternion.setFromUnitVectors(x(0,1,0),ei(i.x,i.z)),p.rotateY(i.yaw);const u={q:i,body:p,pos:c};if(i.kind==="chest"&&(u.lid=d.finish(e,p,"匣盖"),u.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(i.kind)){const f=new lt(0);Y1(f,i.kind),u.fx=f.finish(e,p,"灵纹")}this.entries.push(u)}const s=new lt(0);Y1(s,"soul"),s.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=s.finish(e,e.root,"残魂")}r;world;entries=[];souls;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const a=i.q,r=a.zone===this.world.zone&&ui(s,a)&&i.pos.distanceToSquared(o)<(a.kind==="herb"||a.kind==="ore"?1024:5776);i.body.visible=r,r&&(i.lid&&(i.lid.rotation.x=he(i.lid.rotation.x,s.opened.includes(a.id)?-1.834:0,7,t)),i.fx&&(i.fx.visible=a.kind!=="circle"||s.circles.includes(a.id),i.fx.position.y=(a.kind==="blade"?.573:.187)+(a.kind==="seal"?.553:.048)*(.5+.5*z(e*1.76+a.x)),i.fx.rotation.y=e*(a.kind==="seal"?-1.416:.338),a.kind==="seal"&&(i.fx.rotation.x=.34*T(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:a}=s.souls;this.souls.position.set(i,this.world.c.support(i,a)+.11+.063*z(e*2.66),a),this.souls.rotation.y=e*.88}}}class qp{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const An=x(),$i=x(),Ln=(n,e)=>Oe(e.pos.x-n.p.x,n.p.z-e.pos.z);function N0(n,e){An.copy(n.p),An.y+=1.247,$i.subVectors(e.pos,n.p),$i.y+=e.elite?.118:0;const t=$i.length();return t<.47||n.c.cameraDistance(An,$i.normalize(),t-.22)>=t-.225}class Tp{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Oe(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),o=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:o,yaw:o?Ln(e,o):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,o=E,i=0){let a=null,r=1/0;for(const l of e.all){if(l===e.lock||!l.active||l.hp<=0||l.spec.zone!==e.zone||O(l.pos.y-e.p.y)>3.4)continue;const c=Me(e.p,l.pos);if(c>t)continue;const h=Qe(Ln(e,l)-s);if(O(h)>o||i&&i*h<.021)continue;const d=i?O(h)*5.2+c*.174:c+O(h)*3.23-(l.aggro?1.56:0);d>=r||!N0(e,l)||(r=d,a=l)}return a}frame(e,t){const{input:s,cam:o}=e;if(s.hit("target")){const d=e.lock;e.lock=d?null:this.pick(e,15.5,o.yaw),e.lock?e.e.cue("lock",e.lock.pos):d||o.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const i=e.lock;if(!i)return;if(i.hp<=0||i.distance>19||!i.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=N0(e,i)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}O(s.padLook)<.29&&(this.latch=!1),this.cool=H(0,this.cool-t);const a=O(s.padLook)>.712&&!this.latch;a&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:C(s.lookX,-112,112));const r=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!r){this.flick=0;return}const l=r||(a?Math.sign(s.padLook):O(this.flick)>73?Math.sign(this.flick):0);if(!l)return;this.flick=0,this.cool=.273;const c=Ln(e,i),h=this.pick(e,15.5,c,E,l);h&&(e.lock=h,this.hidden=0,e.e.cue("lock",h.pos))}}const Vs=(n,e,t,s,o,i,a,r)=>({duration:n,hit:e,damage:t,poise:s,reach:o,arc:i,cost:a,drift:r}),ho={light:Vs(.529,.376,1,11,2.35,1.235,10,.475),reverse:Vs(.512,.394,1.04,14,2.47,1.4,11,.47),finish:Vs(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:Vs(.874,.564,1.97,35,2.77,.96,22,.932),lunge:Vs(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:Vs(.876,.413,2.24,31,3.59,E,19,.68),spell:Vs(.808,.476,2.09,22,13,.677,8,0),burst:Vs(1.41,.461,4.88,69,5.71,E,0,1.17),riposte:Vs(.952,.414,4.1,0,2.78,.81,0,.68)},Cn=n=>Object.hasOwn(ho,n),no=(n,e)=>Oe(e.x-n.x,n.z-e.z),kt=(n,e)=>n.clone().add(x(0,e,0)),Pn=(n,e,t)=>1-(1-j(n,e,t))**2,Fp={shade:64,duelist:93,watcher:235,boss:354},Ap={shade:46,duelist:64,watcher:86,boss:105},Lp={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},Cp={shade:14,duelist:18,watcher:24,boss:25};class Pp{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new pi(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=x(s.x,0,s.z),this.a.model.visible=!1}spec;index;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(Fp[this.kind]*s),this.guard=0,this.maxGuard=Ap[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%G,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class Rp{constructor(e,t,s,o,i,a,r,l,c){this.r=e,this.hero=s,this.input=i,this.cam=a,this.prefs=l,this.e=c,this.s=r,this.c=o,this.all=Ur.map((h,d)=>new Pp(e,t,h,d))}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=x();fall=0;distance=0;aim=new Tp;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=x();idleJump=0;journey=x();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!be(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=$s(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&N0(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=H(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=C(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=H(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,o=0,i=0,a=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:a},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const l=this.current;if(l.kind==="dodge"&&l.time<.386||l.kind!=="dodge"&&l.time/l.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=J(e,t)<.1,i=o?this.cam.yaw+E:Oe(e,-t),a=this.lock?no(this.p,this.lock.pos):o?this.cam.yaw:i,r=z(i-s.yaw);this.lead=O(r)>.27?Math.sign(r):-this.lead,s.movement.beginEvade(s.yaw,i,a,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",Gd,z(i),-T(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",a=e==="spell"?Ic(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<a){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const r=ho[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(r.cost))return;s.mp-=a,i&&(this.artCD=4.6*za(s)),e==="spell"&&(this.spellCD=5.9*za(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const l=this.aim.attack(this,e==="spell"?13.6:r.reach+r.drift+1),c=e==="riposte"?o:l.target,h=c?no(this.p,c.pos):l.yaw,d=c?_(r.drift,H(0,Me(this.p,c.pos)-.938)):r.drift,p=x().copy(this.p);d>0&&this.c.move(p,z(h)*d,-T(h)*d);const u=C((p.x-this.p.x)*z(h)-(p.z-this.p.z)*T(h),0,d);this.hero.movement.beginCut(this.hero,u,h),this.set(e,r.duration,z(h),-T(h),t,c||null),this.current.advance=u,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=sr(this.s);if(!er(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":uo[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=St(this.s))&&(!e.mp||this.s.mp>=$t(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=ho[e];let i=0;for(const a of this.all){if(!a.active||a.hp<=0||O(a.pos.y-this.p.y)>2.62||e==="riposte"&&a!==t.lock)continue;const r=Me(a.pos,this.p);if(r>o.reach+.14||!N0(this,a))continue;const l=no(this.p,a.pos);if(O(Qe(l-this.hero.yaw))>o.arc&&r>1||e==="spell"&&t.lock&&a!==t.lock&&Me(t.lock.pos,a.pos)>2.36)continue;const c=e==="riposte"||Math.random()<Nc(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(Or(s)*o.damage*h*A2(s,e)*(c?Qc(s):1)*(a.boss?.94:1));this.hurtFoe(a,d,o.poise*(1+t.charge*.71)*Jn(s)*(e==="burst"&&s.element===0?1.15:1),c,e),i++,e==="spell"&&this.e.cue("crystal",kt(a.pos,1.17),1.5)}i>0&&(this.freeze=H(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=_(St(s),s.hp+18+(s.school===6?Math.round(St(s)*.1):0)),s.mp=_($t(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=_($t(s),s.mp+(s.element===1?6.5:4.8)*_(i,2)),s.school===6&&(s.hp=_(St(s),s.hp+2*_(i,2)))),e!=="burst"&&this.spark(7.6*_(2,i))))}hurtFoe(e,t,s,o,i){e.hp=H(0,e.hp-t),e.guard=_(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(kt(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",kt(e.pos,1.26),o?1.54:1,e.a);const a=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):a?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const r=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,z(this.hero.yaw)*r,-T(this.hero.yaw)*r,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",kt(e.pos,1.25)),this.e.damage(kt(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),dt(this.s.cleared,e.id),this.e.damage(kt(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=ho[s],i=o.reach+(e.elite?.22:0),a=Me(this.p,e.pos),r=O(this.p.y-e.pos.y);if(this.isDead||r>2.5||a>i||O(Qe(no(e.pos,this.p)-e.a.yaw))>o.arc+.13||!N0(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(kt(this.p,1.86),"无隙","parry"));return}const l=this.guard&&O(Qe(no(this.p,e.pos)-this.hero.yaw))<1.8,c=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=H(2,Math.round(Cp[e.kind]*h*c*98/(98+Kc(this.s))));if(l&&this.parry>0){e.guard=_(e.maxGuard,e.guard+H(25,o.poise*2.21)*Jn(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=_($t(this.s),this.s.mp+8),this.armor=H(0,this.armor-22),this.energy=_($s(this.s),this.energy+18),this.e.damage(kt(this.p,1.84),"卸势","parry"),this.e.cue("parry",kt(this.p,1.28)),this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(l?.68:1),this.latest=2.86,l?(this.energy=H(0,this.energy-12*c),this.fatigue=.71,d=Math.round(d*.234),this.e.cue("clash",kt(this.p,1.17))):this.e.cue("hurt",kt(this.p,1.11)),this.s.hp=H(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=l?.17:.535,this.hero.hit=l?.32:.84,this.cam.jolt(l?.3:.82),this.e.damage(kt(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=ai(this.s)||l&&this.energy<.5?(this.armor=ai(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):l||this.set("impact",.43);const p=l?.135:.341;this.c.move(this.p,z(e.a.yaw)*p,-T(e.a.yaw)*p,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=Me(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=H(0,e.alert-t),e.cooldown-=t,o.hit=H(0,o.hit-t*6.4);const a=C(e.clock/H(.001,e.duration)),r=Me(e.pos,e.spawn),l=no(e.pos,this.p),c=O(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=H(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=o.yaw,p="idle",u=0;if(o.steel=he(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",a),o.opacity=1-j(.67,1,a),o.speed=0,o.pose(t),a>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||r>(e.elite?14:18)||c>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&c<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),e.boss?this.e.tip("山门 · 黑衣人","守住山门",!0):!be(this.s,"combat")&&this.prefs.help&&(dt(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(kt(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=o.yaw,o.yaw=e.index*1.23%G+z(this.time*.41+e.index)*.39;break;case"return":{d=no(e.pos,e.spawn),o.yaw=Is(o.yaw,d,8.5,t),h=3.1,(r<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const b=e.seq%3===2,g=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=l,o.yaw=Is(o.yaw,l,8.65,t),e.wait=H(0,e.wait-t),i>(g?4.16:b?2.38:1.926)||c>1.66?h=Lp[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&O(Qe(o.yaw-l))<.495?(e.attack=g?"lunge":b?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(b?1.47:g?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",kt(e.pos,1.6),b?1.3:.75)):e.wait>.04&&(d=l+(i<1.57?E:E*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=Is(o.yaw,l,4.61,t),p=e.attack,u=(p==="heavy"?.268:.187)*a,o.steel=z(E*a*.61)*.89,a>=1&&e.start("attack",(e.attack==="heavy"?.924:e.attack==="lunge"?.724:.663)*(e.second?.81:1));break;case"attack":{const b=ho[e.attack];p=e.attack,u=P(p==="heavy"?.268:.187,1,a),d=o.yaw,a<.43&&i>1.04&&(h=e.attack==="lunge"?5.13:1.06),u>b.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),a>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":p="impact",u=a,a>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":p="break",u=a,a>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const f=e.state==="attack"?23:13;e.vx=he(e.vx,h*z(d),f,t),e.vz=he(e.vz,-h*T(d),f,t),J(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&c<1.58&&this.c.move(e.pos,-z(l)*(.879-i),T(l)*(.879-i),.325),o.speed=J(e.vx,e.vz),o.drive=T(d-o.yaw),o.side=z(d-o.yaw),o.action(p,u),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=C(t.time/t.duration);if(this.hero.action(t.kind,o),Cn(t.kind)){const a=t.kind,r=ho[a],l=t.lock?Me(t.lock.pos,this.p):99,c=Oe(t.x,-t.z);this.hero.yaw=t.startYaw+Qe(c-t.startYaw)*j(0,.147,o);const h=a==="heavy"||a==="finish"?.282:.086,d=h>.2?.66:.604,p=_(H(0,l-.938),t.advance*(Pn(h,d,o)-Pn(h,d,s))),u=H(1,Math.ceil(p/.155));for(let f=0;f<u;f++)this.c.move(this.p,t.x*p/u,t.z*p/u);this.hero.movement.shortenCut(this.hero,t.advance*Pn(h,d,o)),o>=r.hit&&!t.hit&&(t.hit=!0,this.hitTest(a,t)),a==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const a=this.s,r=a.hp,l=sr(a),c=Pr[a.quick];if(!a[c])return;a[c]--,a.hp=_(St(a),a.hp+Math.round(St(a)*l.hp*tr(a))),a.mp=_($t(a),a.mp+l.mp),this.spark(l.qi),this.e.damage(kt(this.p,1.69),a.hp>r?"+"+Math.round(a.hp-r):uo[a.quick],"heal"),this.e.cue("drink",kt(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const a=ur(o)-ur(s),r=H(1,Math.ceil(a/.168));this.hero.yaw=this.hero.movement.facing(o);for(let l=0;l<r;l++)this.c.move(this.p,t.x*a/r,t.z*a/r);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&Cn(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,o=this.cam,i=this.hero,a=!i.airborne,r=z(o.yaw),l=T(o.yaw),c=s.moveX*l+s.moveZ*r,h=s.moveX*r-s.moveZ*l,d=J(c,h);(d<.038&&i.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),i.intent=d>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const p=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||p&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||p&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=c,this.evadeZ=h),this.dodgeBuffer>0){const u=d>.1;this.roll(u?c:this.evadeX,u?h:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,i.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&Cn(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,i.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(d>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,i.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const u of["attack","art","burst","spell","heal","heavy"])s.hit(u)&&(this.buffer=u,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const u=this.buffer;this.buffer="",this.queue=0,u==="attack"&&this.swing("light"),u==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),u==="spell"&&this.swing("spell"),u==="burst"&&this.swing("burst"),u==="heal"&&this.heal(),u==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(i,0,i.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),i.action("heavy",j(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const u=C(this.heavyTime/.9),f=i.phase;this.heavyTime=0,i.action("idle",0),this.swing("heavy",u),this.current&&this.current.kind==="heavy"&&(this.current.time=f*ho.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=H0,i.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),i.speed=he(i.speed,0,21,e),this.motion(e);else{const u=this.c.water(this.p.x,this.p.z)>this.p.y+.136,b=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,g=d>.167&&(b||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,m=fa.walk*_(1,d*2.11),v=this.strolling?m:P(m,fa.jog,j(.409,.944,d)),w=_(1,d*1.39),k=(this.heavyTime>0?1.2*w:this.guard?1.92*w:g?H(v,fa.sprint*w):v)*(u?.66:1),y=d>.025?1/d:0;g&&a&&(this.energy=H(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const S=i.airborne?3.55:d>.03?14.7:20;this.velocity.x=he(this.velocity.x,c*y*k,S,e),this.velocity.z=he(this.velocity.z,h*y*k,S,e);const M=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,q=M?no(this.p,M.pos):this.guard||this.heavyTime>0?this.cam.yaw:d>.01?Oe(c,-h):i.yaw;i.yaw=i.movement.steer(i,q,!!M||this.guard,e);const F=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,i.airborne);const L=Me(F,this.p);this.distance+=L,i.speed=he(i.speed,_(7.2,L/H(1e-4,e)),18,e);const A=Oe(this.velocity.x,-this.velocity.z)-i.yaw;i.drive=T(A),i.side=z(A)}if(i.airborne){this.p.y+=e*(this.fall-.5*U0*e),this.fall-=U0*e;const u=this.c.support(this.p.x,this.p.z);if(this.p.y<=u){this.p.y=u,i.airborne=!1;const f=this.lastGround.y-u;if(f>5.7)if(f>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const b=_(this.s.hp-1,Math.round((f-5.2)*8));this.s.hp-=H(0,b),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}i.fallSpeed=this.fall,i.guard=this.guard?1:0,i.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=H(0,this.freeze-e),this.slow=H(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=H(0,this.queue-s),this.guardBuffer=H(0,this.guardBuffer-s),this.jumpBuffer=H(0,this.jumpBuffer-s),this.dodgeBuffer=H(0,this.dodgeBuffer-s),this.tired=H(0,this.tired-s),this.grace=H(0,this.grace-s),this.comboGap=H(0,this.comboGap-s),this.fatigue=H(0,this.fatigue-s),this.parry=H(0,this.parry-s),this.artCD=H(0,this.artCD-s),this.spellCD=H(0,this.spellCD-s),this.drinkCD=H(0,this.drinkCD-s),this.latest=H(0,this.latest-s),this.autoStow=H(0,this.autoStow-s),this.tipTimeout=H(0,this.tipTimeout-e),this.damage=H(0,this.damage-e*1.18),this.idleJump=H(0,this.idleJump-s),t.hit=H(0,t.hit-s*5),t.steel=he(t.steel,(this.s.weapon==="river"?.21:0)+C(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=Me(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));this.isDead?this.motion(s):this.move(s,e);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=_($s(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=H(0,this.armor-s*18)),this.s.mp=_($t(this.s),this.s.mp+s*(this.threatened?.63:1.97)),t.pose(s);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",x(0,-.096,-.047)),a=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(a?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const I1={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},X1={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function Lt(n){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(X1[n]||I1[n]||I1.ring)+'" '+(X1[n]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const l0={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},gt=(n,e)=>e?(n%e+e)%e:0,ks=n=>n?" paper":"",xe=(n,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+n+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",Zt=n=>'<div class="gold-line">'+n+"</div>",ri=(n,e="")=>'<section class="lacquer '+e+'">'+n+"</section>",h0=(n,e)=>n.toFixed(e).replace(/\.0+$/,""),Jl=(n,e)=>"<kbd>"+n+"</kbd>"+e;function Fs(n,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>'}const $1={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},ys=n=>$1[n]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+$1[n]+'"/></svg>':Lt(n),_1={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},eh=n=>n in _1?Fs(_1[n],"bronzes"):ys(n),Na=n=>Fs(n,"marks"),th=n=>xe("goArts",'<span class="coin">'+Uc(n)+"</span><small>可用技能点</small>","talents-left");function Dp(n,e,t,s){const o=Object.keys(l0).map((a,r)=>xe("tab-"+a,l0[a],"folio-tab"+ks(a===e),!t||a===e)).join(""),i=(a,r,l)=>'<span title="'+r+'" aria-label="'+r+" "+l+'">'+eh(a)+l+"</span>";return'<header class="folio-nav"><div>'+xe("prev",s?"LB":"[","turn",!t,"上一页")+o+xe("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",n.xp)+i("ingot","铜钱",n.copper)+i("stone","灵晶",n.crystals)+i("circle","精魄",n.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+l0[e]+"</div>"}function yr(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(n,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function sh(n,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let a="M"+n+" "+e;for(let r=1;r<=13;r++){const l=Math.sin(r*221+o*379)*9;a+="L"+(n+Math.cos(i)*t*r/13+l)+" "+(e+Math.sin(i)*t*r/13+Math.sin(l)*6)}s+='<path d="'+a+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const ne=(n,e=document)=>e.querySelector(n),Et=(n,e)=>{n.hidden===e&&(n.hidden=!e)},fs=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function To(n,e){const t=ne("#"+n),s=C(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const Z1={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},Wr=n=>n in Z1?Na(Z1[n]):Lt(n),Fo=(n,e,t,s="")=>'<button data-key="'+n+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+Wr(e)+"</span></button>",ro=(n,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+n+'"><span>'+Wr(e)+"</span></button>",Ep=()=>'<div class="badge-zone"><span id="area-name">村心广场</span><span id="seal-name">石井村</span></div>',Vp=()=>`
 <div id="hud" class="hud">
  ${Ep()}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${ro("heal","heal","饮药 · T","top")}
    ${ro("pack","pack","行囊 · B","west")}
    ${ro("map","map","舆图 · M","east")}
    ${ro("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${ro("spell","spell","流泉诀 · Z","top")}
    ${ro("heavy","heavy","重击 · K","west")}
    ${ro("guard","guard","卸势或防御 · Q","east")}
    ${ro("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${Lt("flame")+Lt("spring")+Lt("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${Fo("art","art","剑技 · F","round skill")}
    ${Fo("draw","sword","收剑或拔剑 · V","round")}
    ${Fo("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${Fo("jump","jump","跳跃 · 空格","round aux-jump")}
     ${Fo("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${Wr("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${Lt("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${Fo("pause","menu","暂歇 · Esc")} ${Fo("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${Lt("circle")}<span>已存档</span></div>
 </div>`,Hp=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class Bp{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,ne("#app").insertAdjacentHTML("beforeend",Vp()),this.root=ne("#hud");const a=s.all.length;ne("#enemy-ui").innerHTML=Hp().repeat(a),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const r of this.keyStates)t.bindButton(r,r.dataset.key);t.joystick(ne("#walkpad"),ne("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=r=>this.tip(r),i.onImpact=r=>this.impact(r)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;lastPlace="";lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;siteName="村心广场";touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.lastPlace=this.lastGoal="",ne("#impact-ui").replaceChildren(),ne("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,ne("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle,o=this.vista||(s.zone==="under"?"地下暗河":Bo(s.p.x,s.p.z).name);if(this.lastPlace!==o){this.lastPlace=this.siteName=o;const i=ne("#area-name");i.textContent=o;const a=ne(".badge-zone");a.style.setProperty("--chars",String(o.length)),a.classList.remove("move-in"),a.offsetWidth,a.classList.add("move-in"),ne("#seal-name").textContent=s.zone==="under"?"井下":"石井村"}if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const i=Ks(e),a=e.pin?"前往标记处":i.goal,r=ne(".quest-tag");Et(r,(this.prefs.tracking||this.guideTime>0)&&!!a&&!s.pending?.elite),a!==this.lastGoal&&(this.lastGoal=a,ne("#quest-goal").textContent=a);const l=Pa(e);fs(ne("small",r),l&&this.guideTime>0?Math.round(Me(s.p,l))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=H(t.hp,he(this.lastHP,t.hp,3.2,e)),To("life",t.hp/St(t)),To("old-life",this.lastHP/St(t)),To("mana",t.mp/$t(t)),To("energy",s.energy/$s(t)),To("armor",s.armor/ai(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/St(t)<.29),this.root.classList.toggle("empty",!er(t)),Et(ne("#player-poise"),s.armor>0),Et(ne("#breath"),s.energy<$s(t)-.1||o);const i=t.charge>=99.9,a=ne("#ultimate");a.classList.toggle("full",i),Et(a,o||i),a.style.setProperty("--stock",t.charge*3.6+"deg");const r=ne("#stats");fs(r,o?Math.ceil(t.hp)+" / "+St(t):""),fs(ne("#doses"),""+er(t));const l=(p,u)=>{const f=ne(p);f.classList.toggle("cooling",u>.08),f.setAttribute("data-time",u>0?u.toFixed(1):"")};l("[data-key=art]",s.artCD),l("[data-key=spell]",s.spellCD),l("[data-key=heal]",s.drinkCD);const c=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==c||this.lastPhase>h){const p=this.keyStates.find(u=>u.dataset.key===d[c]);p&&(p.getAnimations().filter(u=>u.id==="ink-impact").forEach(u=>u.cancel()),p.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=c,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",C(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),ne("[data-key=guard]").classList.toggle("blocking",s.guard),ne("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),ne(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return O(o.x)>1+s||O(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){Et(i,!1);continue}o.elite&&o.aggro&&(t=o);const a=o.pos.clone();a.y+=o.elite?2.37:2.16,Et(i,this.anchor(i,a)),i.classList.toggle("locked",e.lock===o);const r=o.state==="wind"||o.state==="attack"&&!o.hit;if(i.classList.toggle("red",r),r){const l=o.attack==="heavy"?.268:.187,c=(ho[o.attack].hit-l)/(1-l),h=o.state==="wind"?o.duration-o.clock+c*(o.attack==="heavy"?.924:o.attack==="lunge"?.724:.663)*(o.second?.81:1):o.duration*c-o.clock,d=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",h<d),i.style.setProperty("--tell",String(C(h/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),fs(ne("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),ne("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),ne("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),Et(ne("b",i),!o.elite||!o.aggro),Et(ne("em",i),!o.elite||!o.aggro)}Et(ne("#boss-hp"),!!t),t&&(fs(ne("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),To("boss-v",t.hp/t.maxHp),To("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,Et(ne("#saving"),this.saveTime>0);const t=ne("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",fs(ne("b",t),s.text),fs(ne("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(C(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,Et(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(C((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*z(_(1,o.t*5.1)*E))+")"}}prompt(e){const t=ne("#interact"),s=e?.label||"";Et(t,!!s),s&&fs(ne("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(fs(ne("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=ne("#route-arrow"),o=Pa(e),i=!!o&&Me(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(Et(s,i),!i||!o)return;const a=o.x,r=o.z,l=t.c.support(a,r)+2.23,c=Qe(Oe(a-t.p.x,t.p.z-r)-t.cam.yaw),h=x(a,l,r).project(this.r.cam),d=h.z>1||O(h.x)>.85||O(h.y)>.77;s.classList.toggle("clipped",d);const p=h.z>1?Math.sign(c)*.84:C(h.x,-.84,.84),u=h.z>1?.16:C(h.y,-.55,.74);s.style.left=50+p*50+"%",s.style.top=50-u*50+"%",ne("b",s).style.transform=d?"rotate("+c+"rad)":"",fs(ne("span",s),Math.round(Me(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(Et(this.root,i),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let a="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const r=this.prefs.sprint==="hybrid",l=r?"轻按 Shift":"L",c=r?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",h=this.i.gamepad;this.battle.lock&&this.uxTime<119?a=h?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?a=h?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+l+"  闪避":this.uxTime<11?a=h?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+c+"　·　E  互动":this.uxTime<18&&(a=h?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}a!==this.lastHelp&&(fs(ne("#hint"),a),this.lastHelp=a)}}const nt=(n,...e)=>({who:n,lines:e,options:[]}),ss="林铁匠",os="林洛",_i="姜婆婆",_o="阿芷",Rn="顾山",Zi="白衣客";function Gp(n,e){if(n==="father"){if(e.chapter===0){const s=nt(n,[ss,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[os,"这是……我爹的字？","surprise"],[ss,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[ss,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[os,"我去找他们。","resolve"],[ss,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[ss,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=nt(n,[ss,"已经平息了"+["零","一","两","三"][La(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=nt(n,[os,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[ss,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[ss,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[os,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[ss,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=nt(n,[ss,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(n==="aunt"){if(be(e,"salve"))return nt(n,[_i,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=nt(n,[_i,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=nt(n,[_i,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[_i,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(n==="seller"){if(be(e,"letterDone"))return nt(n,[_o,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(be(e,"answer")){const s=nt(n,[_o,"他回信了？这人，连字也不肯多写两个。","surprise"],[_o,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=be(e,"letter")?nt(n,[_o,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):nt(n,[_o,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[_o,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[be(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(n==="hunter"){if(be(e,"letter")&&!be(e,"answer")){const t=nt(n,[Rn,"花都压扁了，倒还很香。她是不是又催我回去？"],[os,"只说这几天村里不太平，叫你当心。"],[Rn,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return nt(n,[Rn,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(n==="guide"){if(e.chapter===4){const t=nt(n,[Zi,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[os,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[Zi,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[Zi,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[os,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return nt(n,[Zi,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return n==="memory"?nt(n,[os,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[os,"您说炉子响一声，就离天亮近一点。","grief"],[os,"爹，我回来了。","grief"]):n==="record"?nt(n,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):n==="gate"?nt(n,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):n==="ashes"?nt("ashes",["黑衣人","你以为……只有一把剑？","warm"],[os,"爹！","urgent"],[ss,"别回头。剑……握稳了。","urgent"],[ss,"炉边的饭，记得趁热吃。","grief"]):nt(n,[os,"山外起风了。"])}const Op=`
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
}`,Up=`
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
}`,Wp=vt+`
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
}`;function Np(n){const e=new eo(1,1,168,10),t={value:0},s={value:0},o={value:x()},i=h=>{const d=new Os;for(let p=0;p<3;p++){const u=new Ut(e,new Te({side:ct,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:t,uSkill:s,uEnd:o,uBand:{value:p}},vertexShader:h?Up:Op,fragmentShader:Wp}));u.frustumCulled=!1,u.renderOrder=14,d.add(u)}return d.visible=!1,n.r.effects.add(d),d},a=i(!1),r=i(!0);let l=!1;const c=x();return()=>{const h=n.actor,d=h.phase,p=h.mood,u=p==="burst"||p==="wheel";if(a.visible=u&&d>.238&&d<.948,r.visible=p==="spell"&&d>.167&&d<.608,a.visible&&(a.position.copy(h.pos),a.position.y+=1.037,a.rotation.y=-h.yaw,t.value=C((d-.238)/.71),s.value=p==="burst"?1:0),!r.visible){l=!1;return}const f=n.battle.current?.lock;l||(c.copy(h.socket("handL")),l=!0,o.value.set(12.81*z(h.yaw),.231,-12.81*T(h.yaw))),r.position.copy(c),f&&(o.value.subVectors(f.pos,c),o.value.y+=1.173),t.value=C((d-.167)/.441),s.value=2}}const Ms=()=>new _e,Q0={transparent:!0,depthTest:!0,depthWrite:!1,blending:kh,side:ct,forceSinglePass:!0};function Qp(n,e){const t=new eo(1,1,90,8),s=new Te({...Q0,uniforms:e,vertexShader:`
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
    }`}),o=new Ko(t,s,5);return o.frustumCulled=!1,n.add(o),o}function Kp(n,e){const t=new eo(1,1,72,4),s=new Te({...Q0,uniforms:e,vertexShader:`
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
   }`}),o=new Ko(t,s,33);return o.visible=!1,o.frustumCulled=!1,n.add(o),o}function oh(n,e=!1){const s=e?12:14,o=121*s*2,i=new ws,a=new Ts(new Float32Array(3*o),3),r=[],l=[],c=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),p=new Float64Array(s);for(let B=0;B<121;B++){const W=B/120;h[B]=.56+.74*j(.025,.4,W),d[B]=j(.02,.094,W)}for(let B=0;B<s;B++)for(let W=0;W<121;W++){const X=Math.sin(W/120*6.1+B);c[B*121+W]=.24+.53*X*X;const N=(B*121+W)*2;r.push(-1,W/120,B,1,W/120,B),W>0&&l.push(N-2,N-1,N,N,N-1,N+1)}i.setAttribute("position",a),i.setAttribute("strip",new bo(r,3)),i.setIndex(l);const u={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new _e(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},f=Qp(n,u),b=Kp(n,u),g=new Ut(i,new Te({...Q0,uniforms:u,...e?{defines:{CELADON:1},blending:wh,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));g.frustumCulled=!1,n.add(g);const m=new Ut(new eo(1,1),new Te({...Q0,uniforms:u,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));m.frustumCulled=!1,n.add(m);const v=new ws,w=e?23:64,k=new Ts(new Float32Array(w*3),3),y=new Ts(new Float32Array(w),1);v.setAttribute("position",k),v.setAttribute("size",y);const S=new zh(v,new Te({...Q0,uniforms:u,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));S.frustumCulled=!1,n.add(S);const M=[],q=Ms(),F=Ms(),L=Ms(),A=Ms(),R=Ms(),V=Ms(),D=Ms(),U=Ms(),Q=Ms(),K=Array.from({length:w},(B,W)=>[W*.61803%1,Math.sin(W*124.25),Math.sin(W*85.2+.7),Math.sin(W*87.48)]),I=Array.from({length:121},Ms);return function(B,W,X,N=0,re=0,ie=0,ee=0,le=!1,te){const oe=ee>.002,Ae=(1-j(.022,.386,N))*ee,Fe=j(.023,.727,N);if(u.form.value=ie,b.visible=oe&&u.form.value>.007&&u.form.value<.993,b.visible&&(b.position.copy(W.position),b.quaternion.copy(W.quaternion)),f.visible=oe&&Ae>.015,g.visible=oe&&N>.008,S.visible=oe&&N>.32,m.visible=!1,f.visible&&(f.position.copy(W.position),u.still.value=Ae),u.clock.value=B,u.speed.value=.55*re+.45*N,!oe){M.length=0;return}if(e||u.tint.value.set(le?1.35:.036,le?.58:.759,le?.08:1.482),!g.visible){M.length=0;return}const qe=W.quaternion;q.set(1,0,0).applyQuaternion(qe),F.set(0,1,0).applyQuaternion(qe),L.set(0,0,1).applyQuaternion(qe),te?A.copy(te):A.copy(W.position).addScaledVector(L,.827-.097*Fe).addScaledVector(F,-.017+.036*Fe);const ue=X.position.distanceTo(W.position),ze=te?0:j(13,54,ue),Le=(.53*N+.14*re+.191*Fe+.247)*ee;for(u.strength.value=Le,u.amp.value=e?.861:1,Fe>.58&&ze>.02&&Le>.005&&(m.visible=!0,m.position.copy(W.position).addScaledVector(F,.04).addScaledVector(L,.13),m.scale.setScalar((1.4+Math.min(8,ue*.097))*ze),m.quaternion.copy(X.quaternion)),M.length&&M[0].p.distanceToSquared(A)>49&&(M.length=0),!M.length||M[0].t<B-1e-5?M.unshift({t:B,p:A.clone()}):M[0].p.copy(A);M.length>2&&M[M.length-2].t<B-.725;)M.pop();let Y=0;for(let ce=2;ce<s;ce++)p[ce]=ce*2.39996-B*(1.9+ce*.088);for(let ce=0;ce<121;ce++){const ge=ce/120,Re=ge*(.372+.628*ge),Be=B-Re*(te?.195:.215+.148*Fe+.216*re);for(;Y+2<M.length&&M[Y+1].t>Be;)Y++;const ve=M[Y],Se=M[Y+1]||ve,me=te?.23:1;I[ce].lerpVectors(ve.p,Se.p,C((ve.t-Be)/Math.max(ve.t-Se.t,.001))).addScaledVector(L,te?ge*.164:ge*(1.96+1.35*Fe)),I[ce].addScaledVector(q,me*.088*ge*Math.sin(B*4.41-9*ge)),I[ce].y+=me*.124*ge*Math.sin(B*4.7-11*ge)}for(let ce=0;ce<121;ce++){const ge=ce/120;Q.subVectors(I[Math.min(120,ce+1)],I[Math.max(0,ce-1)]).normalize(),V.subVectors(X.position,I[ce]),U.crossVectors(Q,V).normalize(),ce===0&&U.lengthSq()<.3&&U.copy(q),ce!==0&&U.dot(D)<0&&U.negate(),D.copy(U);const Re=u.speed.value*j(0,.051,ge),Be=(te?.264:1)*(.065+.081*Fe+.063*N+.035*re)*(1+ge*.96+ze*1.43)*(1+.109*Re*Math.sin(52*ge-10*B));for(let ve=0;ve<s;ve++){const Se=ve*121+ce,me=Se*2;if(R.copy(I[ce]),ve>=2){const de=p[ve]+ge*(6.88+ve*.913)+Math.sin(ge*12-B*4+ve)*.34,fe=.73*Math.sin(21*ge-B*6+ve*1.321)+.26*Math.sin(15*ge-B*3.1+ve*7),Ve=Be*(.64+.118*ve)*c[Se]*(h[ce]+Re*d[ce]*(.71+.49*fe)),ht=de+Re*(1.54*fe+.053*ve+3.76*ge);R.addScaledVector(q,Ve*Math.sin(ht)).addScaledVector(F,Ve*Math.cos(ht))}const we=ve===0?Be*2.29:ve===1?Be*(.508-.187*Re):ve<4?Be*(.612-.19*Re):(ve>9?Be*(.067+.114*Re):(.008+.0135*N+.014*Re)*(te?.32:1))*(1-ge*.61);a.setXYZ(me,R.x-we*U.x,R.y-we*U.y,R.z-we*U.z),a.setXYZ(me+1,R.x+we*U.x,R.y+we*U.y,R.z+we*U.z)}}if(S.visible)for(let ce=0;ce<w;ce++){const[ge,Re,Be,ve]=K[ce],Se=(ge+B*(.7+N*.39+ve*.21))%1,me=Se*120,we=me|0;R.lerpVectors(I[we],I[we+1],me-we);const de=(te?.23:1)*(.44+.58*N+.46*re)*(.15+Se*1.85);R.addScaledVector(q,Re*de).addScaledVector(F,Be*de+(te?.096:.33)*Se),k.setXYZ(ce,R.x,R.y,R.z),y.setX(ce,(te?.49:1)*(.108+.078*ve+.136*N)*Math.sin(Se*Math.PI)*(.76+.48*Math.sin(ce+B*11)))}a.needsUpdate=k.needsUpdate=y.needsUpdate=!0}}function Yp(){const n=[],e=[];for(let s=0;s<=6;s++){const o=s/6;for(let i=-2;i<=2;i++){const a=i*.5,r=a*(.019+.301*Math.sin(Math.PI*o*.838)**.73),l=-.5+o-.124*o**8*a**4-.067*o**12*(1-Math.abs(a))**4;n.push(l,.179*a*a*(.38+.62*o)+.059*Math.sin(o*5.92+a)-.092*Math.sin(o*3.14),r);const c=n.length/3-1;s&&i>-2&&e.push(c-6,c-1,c,c-6,c,c-5)}}const t=new ws;return t.setAttribute("position",new bo(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function Ip(){const n=[0,.015,0],e=[];for(let o=0;o<=20;o++){const i=o===20?0:o,a=i<19?(i-9)*.243:E,r=.53*(i===19?.17:i%4===1?1-O(i-9)*.04:i%2===0?.64-O(i-9)*.032:.256),l=T(a)*r,c=z(a)*r;n.push(l,O(c)*.126+l*.033,c),o&&e.push(0,o,o+1)}const t=n.length/3;n.push(.1,.011,0,-.496,.043,-.014,-.45,.046,.013),e.push(t,t+1,t+2);const s=new ws;return s.setAttribute("position",new bo(n,3)),s.setIndex(e),s.computeVertexNormals(),s}const Xp=`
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
`,$p=vt+to+`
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
`;function Ao(n,e){const t=n*n+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-H(0,ye((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:sl(n,e)+.009}const _p=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],Zp=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function Jp(n){const e=ae(6732),t=[],s=[],{r:o}=n,i=new Te({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:Xp,fragmentShader:$p,side:ct,vertexColors:!1}),a=[Yp(),Ip()],r=y=>{const{x:S,z:M}=y,q=Ao(S,M),F=Ie(S,M);y.liquid=F>q,y.fall=y.liquid?F:q+.003+.008*y.seed,y.liquid?y.pitch=y.roll=0:(y.pitch=Math.atan2(Ao(S+.047,M)-Ao(S-.047,M),.094),y.roll=Math.atan2(Ao(S,M-.047)-Ao(S,M+.047),.094)),y.y=y.fall,y.dy=y.dx=y.dz=0,y.air=!1,y.vortex=0,y.spin=0,y.rest=0,y.age=0},l=(y,S)=>{y.x=y.homeX,y.z=y.homeZ,y.air=!0,y.age=y.rest=0,y.y=S+.9+3.1*e(),y.dx=.13+e()*.5,y.dz=e()*.46-.31,y.dy=-.43-e()*.613,y.pitch=e()*E,y.roll=e()*E,y.spin=e()*4+2.8,y.vortex=0};function c(y,S,M,q,F,L=!1,A=!1){const R=[],V=pe(y,S),D=a[L?1:0],U=new li;U.setIndex(D.index);for(const N of["position","normal"])U.setAttribute(N,D.getAttribute(N));const Q=new Sh(new Float32Array(M*8),8);Q.setUsage(Ls),U.setAttribute("atSize",new Xr(Q,4,0)),U.setAttribute("spin",new Xr(Q,4,4));const K=new _s(new Float32Array(M*4),4);U.setAttribute("ink",K);const I=new Ut(U,i);I.name=L?"红枫 · 落叶":"桃花 · 落英",I.renderOrder=3,I.frustumCulled=!1,I.visible=!1,o.effects.add(I);const B=L?_p:Zp,W=new Jt,X=V+F;for(let N=0;N<M;N++){const re=e()*G,ie=!A&&N%12===1,ee=(ie?.31+e()*.37:.073+e()**.83)*q,le=y+ee*T(re)+(L?-.81:0),te=S+ee*z(re);if(le**2+te**2<1.55**2||L&&(le>10||te<-6.3)||!ie&&cs(le,te)>1.37)continue;const oe=e(),Ae={x:le,z:te,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*G,roll:0,pitch:0,size:(L?.076:.041)*(1+oe),seed:oe,homeX:le,homeZ:te,age:0,rest:0,sky:ie,air:!1};r(Ae),ie&&(l(Ae,X),Ae.y=P(Ae.fall,Ae.y,e())),W.set(B[ye(e()*B.length)]).multiplyScalar((.74+e()*.54)*(L?.871:1.19)),K.setXYZW(R.length,W.r,W.g,W.b,e()),R.push(Ae)}U.instanceCount=R.length,t.push({x:y,y:X,z:S,leaves:R,mesh:I,data:Q})}c(m0.x,m0.z,1640,7.93,3.38,!0),c(o0.x,o0.z,2140,10.72,3.21);for(const[y,S,M]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])c(y,S,Math.round(52*M),M,M*.4);for(const[y,S]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])c(y,S,324,7.4,0,!1,!0);const h=x(),d=x(),p=x(),u=x();let f=-1,b=0,g=0;function m({name:y,at:S,power:M,actor:q}){if(n.zone!=="surface")return;const F=q||n.actor,L=y==="step"||y==="jump"||y==="land"||y==="splash",A=y==="dodge",R=y==="swing"||y==="strong"||y==="skill"||y==="burst"||y==="spell"||y==="parry";if(!L&&!A&&!R)return;const V=L?y==="step"?.49:.96:A?1.67:y==="swing"?1.92:y==="strong"?2.48:3.98,D=L?y==="step"?.81*M:1.14:A?2.1:y==="swing"?1.55:y==="strong"?2.23:2.91,U=F.mood==="reverse"||F.mood==="finish"?-1:1;s.push({x:S.x,y:S.y,z:S.z,vx:z(F.yaw),vz:-T(F.yaw),radius:V,power:D,side:U*(R?1.72:A?1.37:.24)})}function v(y,S,M,q,F){q<=.058||(y.air=!0,y.vortex=H(y.vortex,.84*q),y.dx+=S*q,y.dz+=M*q,y.dy=_(4.82,H(y.dy,.35)+q*(1.32+y.seed*.94)),y.spin=_(21,y.spin+q*(6.75+y.seed*5.9)),y.sign=F<0?-1:1,y.age=0)}function w(y,S,M,q,F){const L=y.seed;y.age+=M;const A=y.theta;if(y.vortex>.006){const B=y.vortex*M*(4.33+L*7.91),W=z(y.age*12+L*G);y.dx+=B*(T(A)*.37-y.sign*z(A)*W),y.dz+=B*(z(A)*.37+y.sign*T(A)*W),y.dy+=B*(.46+W*.53),y.vortex*=Math.exp(-5.67*M)}const R=z(S*1.46+y.z*.25+y.x*.57)+.37*T(S*3.1+y.z*.73-.23*y.x),V=T(S*5.21+L*G+y.pitch*.32),D=M*(1.91+1.33*L),U=.33+1.12*F+.34*R;y.dx+=D*(U+.45*V-y.dx),y.dz+=D*(.24*R-.17+.73*z(S*3.9+y.x*1.5)-y.dz);const Q=y.dy>0?4.36+.97*L:3.47+2.41*L;if(y.dy-=M*(Q+y.dy*(y.dy>0?.76:4.81+1.79*V)),y.theta+=M*y.spin*y.sign,y.spin+=M*(2.07+2.17*L-y.spin)*1.78,y.pitch+=M*(1.99+V*1.166+L*1.06+y.vortex)*y.sign,y.roll+=M*(1.24+R+z(y.age*6.19)),y.x+=y.dx*M,y.y+=y.dy*M,y.z+=y.dz*M,y.y>y.fall+.28&&y.age<.54)return;const K=Ao(y.x,y.z),I=Ie(y.x,y.z);y.fall=H(K,I),y.y<=y.fall+.009&&y.dy<=0?((y.y<y.fall-.28||J(y.x-y.homeX,y.z-y.homeZ)>13)&&(y.x=y.homeX,y.z=y.homeZ),r(y)):y.age>14&&(y.x=y.homeX,y.z=y.homeZ,r(y))}function k(y){const S=n.actor,M=S.pos,q=n.r.cam.position,F=n.time,L=o.air.active,A=n.zone==="surface",R=y<=1e-4||f<0,V=R?0:y;f=F;const D=S.tip(-1.18,d),U=S.mood,Q=S.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(U),K=!R&&Q?_(22,h.distanceTo(D)/y):0;!R&&p.distanceToSquared(M)<1.21?u.subVectors(M,p).multiplyScalar(1/y):u.setScalar(0);const I=_(16,u.length()),B=u.x/(I||1),W=u.z/(I||1),X=U==="dodge"||U==="lunge"?1.53:.74,N=C(1-L.wet*.46-L.frost*.81);b=g=0;for(const re of t){const{mesh:ie,leaves:ee,x:le,z:te,y:oe,data:Ae}=re,Fe=J(le-q.x,te-q.z);if(ie.visible=A&&Fe<44&&O(oe-q.y)<32,!ie.visible)continue;const qe=o.quality===0?.51:o.quality===1?.81:1,ue=ie.geometry.instanceCount=ye(ee.length*qe*j(44,23,Fe)),ze=Ae.array;for(let Le=0;Le<ue;Le++){const Y=ee[Le],ce=Y.x-M.x,ge=Y.z-M.z,Re=ce*ce+ge*ge,Be=Y.y-M.y;if(V){for(const me of s){const we=Y.x-me.x,de=Y.z-me.z,fe=we*we+de*de;if(fe>=me.radius**2||O(Y.y-me.y)>(me.radius<1?.46:1.74))continue;const Ve=Math.sqrt(fe)+.043,ht=me.power*j(1,.04,Ve/me.radius)*(.48+Y.seed*.72),hs=me.side*C(1-Ve/me.radius,.42,1);v(Y,(we-de*hs)/Ve+me.vx*.69,(de+we*hs)/Ve+me.vz*.69,ht*N,hs)}if(Re<9&&O(Be)<2.31){if(K>3.42){const me=xa(Y.x,Y.z,h.x,h.z,D.x,D.z),we=Y.x-P(h.x,D.x,me),de=Y.z-P(h.z,D.z,me),fe=J(we,de,(Y.y-P(h.y,D.y,me))*.623);if(fe<1.63){const Ve=j(1.63,.03,fe)*K*V*2.21*N;v(Y,we*.41+(D.x-h.x)*3.4,de*.41+(D.z-h.z)*3.4,Ve,U==="reverse"?-1:1)}}if(I>.91&&O(Be)<X&&Re<X*X){const we=W*ce-B*ge<0?-1:1,de=V*j(X,0,Math.sqrt(Re))*I*(1.28+X*.63)*N;v(Y,B+we*W*2.1,W-we*B*2.1,de,we)}}if(Y.air)w(Y,F,V,oe,L.wind);else if(Y.liquid){Y.rest+=V;const me=Y.x,we=Y.z;Y.x+=V*(.083+.143*z(F+Y.seed*4)),Y.z+=V*(.214+.49*Y.seed);const de=Ie(Y.x,Y.z);de<Ao(Y.x,Y.z)||O(de-Y.fall)>.6?(Y.x=me,Y.z=we,r(Y),Y.liquid=!1):(Y.fall=de,Y.y=de+.032+.02*z(Y.z*2.61+Y.x*1.77-F*2.37),Y.theta+=V*.43),Y.rest>19&&(Y.x=Y.homeX,Y.z=Y.homeZ,r(Y))}else Y.sky&&(Y.rest+=V,Y.rest>2.1+7.3*Y.seed&&l(Y,oe))}Y.air&&g++;const ve=Le*8;let Se=Y.size;Y.sky&&(Se*=Y.air?j(0,.21,Y.age):1-j(1.17+7.3*Y.seed,2.1+7.3*Y.seed,Y.rest)),!Y.air&&L.frost>.35&&(Se*=1-j(.31,.94,L.frost-.39*Y.seed)),ze[ve]=Y.x,ze[ve+1]=Y.y,ze[ve+2]=Y.z,ze[ve+3]=Se,ze[ve+4]=Y.theta,ze[ve+5]=Y.pitch,ze[ve+6]=Y.roll,ze[ve+7]=Y.air?1:0}Ae.clearUpdateRanges(),ue>0&&Ae.addUpdateRange(0,ue*8),Ae.needsUpdate=!0,b+=ue}p.copy(M),h.copy(d),s.length=0}return{update:k,signal:m,get active(){return b},get aloft(){return g}}}const eu=`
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
}`,tu=vt+`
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
}`,ih={blending:qh,blendSrc:jh,blendDst:Mh,transparent:!0,depthWrite:!1,side:ct,forceSinglePass:!0},J1=16748068,Ji=8316159,co=16767626,ec=16184807,Tt=ae(29087),Pe=n=>n*(2*Tt()-1),tc=()=>x(Pe(1),Tt(),Pe(1)),De=(n,e)=>P(n,e,Tt()),ea=new Jt,xr=2048;function P0(n){return new _s(new Float32Array(xr*n),n).setUsage(Ls)}class su{constructor(e){this.g=e;const t=new li;t.setAttribute("position",it([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",it([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=xr,this.seeds.array.fill(-50);const s=new Te({...ih,uniforms:e.r.uniforms,vertexShader:eu,fragmentShader:tu});this.obj=so(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=P0(4);flags=P0(4);origins=P0(3);velocity=P0(3);color=P0(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,a=x(),r=0,l=1,c=1,h=0){const d=this.ix;this.ix=(d+1)%xr,ea.set(s).multiplyScalar(c),this.seeds.setXYZW(d,this.g.time+h,i,o,l),this.flags.setXYZW(d,t,r,Tt()*G,Tt()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,a.x,a.y,a.z),this.color.setXYZ(d,ea.r,ea.g,ea.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const ta=73,ou=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,iu=`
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
}`;class au{constructor(e,t){this.g=e,this.a=t;const s=[];for(let i=1;i<ta;i++){const a=i*2;s.push(a-2,a-1,a,a-1,a+1,a)}this.geo.setIndex(s),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const o=new Te({...ih,uniforms:{uColor:{value:this.color}},vertexShader:ou,fragmentShader:iu});this.m=so(this.geo,o,e.r.effects,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}g;a;poses=[];p=new Ts(new Float32Array(ta*6),3).setUsage(Ls);uv=new Ts(new Float32Array(ta*4),2).setUsage(Ls);geo=new ws;color=new Jt;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",a=t==="lunge"||t==="riposte",r=t==="burst"||t==="wheel",l=i?.381:a?.227:r?.231:.247,c=i?.695:a?.643:r?.84:.624,h=this.a.sword&&(i||a||r||t==="light"||t==="reverse")&&s>l&&s<c,d=o?.203:.135;if(h&&e-this.lastTime>.0061){const p=this.a.tip(-.181),u=this.a.tip(a?-1.247:o?-1.56:-1.144),f=this.poses[0];if(f&&e-f.time<.097&&f.a.distanceToSquared(p)<1.63){const b=f.b.clone().sub(f.a),g=u.clone().sub(p),m=Math.min(13,Math.ceil(b.angleTo(g)/.127)),v=g.length();for(let w=1;w<m;w++){const k=w/m,y=f.a.clone().lerp(p,k),S=b.clone().lerp(g,k).setLength(v).add(y);this.poses.unshift({a:y,b:S,time:P(f.time,e,k)})}}else f&&(this.poses.length=0);this.poses.unshift({time:e,a:p,b:u}),this.lastTime=e,this.color.set(this.a===this.g.actor?o||this.g.s.weapon==="river"?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>ta||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:p,a:u,b:f},b)=>{const g=(e-p)/d;this.p.setXYZ(2*b,u.x,u.y,u.z),this.p.setXYZ(2*b+1,f.x,f.y,f.z),this.uv.setXY(2*b,0,g),this.uv.setXY(2*b+1,1,g)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class nu{constructor(e){this.g=e,this.waves=Np(e),this.wake=oh(e.r.effects,!0),this.leaves=Jp(e),this.showers=a3(e),this.air=new su(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new au(e,t))}g;air;ribbons;wake;edge=x();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new Jt(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=H(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const a=x(Pe(1),Pe(.924)+.423,Pe(1)).normalize().multiplyScalar(s*De(.28,1.16));this.air.point(e,1,Tt()>.56?t:co,De(.017,.047),De(.18,.49),a,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,x(),0,.82,1.88)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,a=this.air,r=s.clone(),l=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const c=t==="impact"?co:t==="parry"||t==="perfect"||t==="clash"?Ji:J1;t==="execute"&&(r.y+=1.14),this.sparks(r,c,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(r,c,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&a.point(r,4,ec,1.6,.236,x(),0,.99,2.6)}if(t==="forge"&&Me(r,this.g.r.cam.position)<19&&this.sparks(r,J1,1.65,14),t==="step"||t==="dodge"||t==="land"||t==="jump"){const c=this.g,h=c.r.air.active;if(c.zone==="surface"){if(t==="step")c.r.shelter.mark(r,c.actor.yaw,c.time);else if(t==="land"||t==="jump")for(const f of["footL","footR"]){const b=c.actor.socket(f,x(0,-.096,-.047));b.y=r.y,c.r.shelter.mark(b,c.actor.yaw,c.time)}}const d=c.zone==="surface"&&h.frost>.31,p=c.zone==="surface"&&h.wet>.4,u=t==="step"?d?5:2:t==="dodge"?15:7;for(let f=0;f<u;f++){const b=tc().multiplyScalar(.62);p&&!d?a.point(r,1,11982577,De(.008,.019),De(.1,.27),b,-4.6,.47):a.point(r,2,d?16120575:15257514,De(.1,.414),De(.19,.57),b,-.4,t==="step"?d?.31:.14:.32)}}if(t==="splash"){r.y=this.g.world.c.water(r.x,r.z)+.072;const c=l.uWakes.value,h=C(o*.82+this.g.actor.speed*.063,.46,1.63);c[this.waterIndex++%c.length].set(r.x,r.z,l.uTime.value,h),a.point(r,5,11334655,1.14*h,.51,x(),0,.48);for(let d=0;d<Math.ceil(22*h);d++){const p=tc().multiplyScalar(De(.65,2.35)*h);p.y=Math.abs(p.y)*.68+De(.28,1.3)*h,a.point(r,d%4?1:2,d%3?14086655:14811135,De(.013,.047)*h*(d%4?1:2.6),De(.192,.43),p,-9.8,d%4?.84:.41)}}if(t==="warning"&&(a.point(r,0,16723993,1.23,.53,x(),0,.57,1.65),a.point(r,4,16736055,.81,.43,x(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const c=x(r.x,r.y+.92,r.z),h=t==="burst",d=h?68:t==="spell"?16:22;for(let p=0;p<d;p++){const u=p*2.399963,f=h?De(2.8,7.39):De(.74,3.64),b=x(T(u)*f,Pe(1.7),z(u)*f),g=c.clone().addScaledVector(b,.096);a.point(g,1,Tt()>.67?16771257:9436654,De(.008,.021),De(.213,.59),b,-2.65,.84,2.25,(h?.481:.158)+Tt()*.17)}this.glow(c,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const c=t==="fall",h=c?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?co:Ji,d=t==="take"?13:c?48:86;for(let p=0;p<d;p++){const u=x(Pe(.67),De(.36,2.14),Pe(.67)),f=x(Pe(.37),Tt()*(c?1.35:.48),Pe(.37));a.point(r.clone().add(f),c?1:4,h,c?De(.007,.025):De(.032,.24),De(.49,1.51),u,c?-1.74:-.392,.78,1.72,De(0,.46))}!c&&t!=="take"&&this.glow(r,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,a=o.cam.position,r=e.zone,l=C(t-this.lastTime,0,.081);this.lastTime=t,this.showers(l),this.leaves.update(l),r==="surface"&&e.world.cranes.update(t,i);const c=o.quality,h=o.uniforms.uDay.value,d=c>1?1:c===1?.71:.43;if(r!==this.lastZone){this.lastZone=r,s.clear();for(const p of this.ribbons)p.clear()}if(l>0){this.flash*=Math.exp(-5.36*l),o.uniforms.uFlash.value=this.flash;for(const m of this.ribbons)m.update(t);const p=e.actor,u=p.phase,b=p.sword&&(p.mood==="lunge"||p.mood==="riposte")?j(.177,.313,u)*j(.722,.456,u):0;this.waves(),this.wake(t,p.model,o.cam,.92,.59,1,b*.751,!1,b>0?p.tip(-1.084,this.edge):void 0);const g=r==="under";if(this.glimmer+=l,this.glimmer>.073){this.glimmer=0;for(const v of e.markers.entries){if(!v.body.visible||Me(v.pos,a)>24||v.q.zone!==r)continue;const w=v.q.kind,k=v.pos;if(w==="herb"||w==="ore"||w==="chest"&&!e.s.opened.includes(v.q.id)){if(Tt()>.881){const y=k.clone().add(x(0,w==="ore"?.42:w==="herb"?.63:.907,0));s.point(y,4,co,.226,.614,x(0,.09,0),0,.93,2.1)}}else if(w==="seal"||w==="blade"||w==="circle"||w==="eye"){const y=w==="seal",S=w!=="circle"||e.s.circles.includes(v.q.id),M=k.clone().add(x(Pe(.39),.19,Pe(.39))),q=y?16733484:S?Ji:co;Tt()>.31&&s.point(M,4,q,.094,1.36,x(Pe(.16),.96,Pe(.16)),-.29,1,2.16),y&&(s.point(M,2,2364716,.71,1.32,x(Pe(.14),1.113,Pe(.14)),0,.72),Tt()>.51&&s.point(M,0,15877156,1.27,.79,x(0,.31,0),0,.12,1.08))}}const m=x(i.x+Pe(9.41),i.y+Tt()*6,i.z+Pe(9.31));if(g)s.point(m,4,Ji,.096,3.3,x(.16,.296,0),0,.71,1.6);else{const v=h<.72;s.point(m,v?4:0,v?13168497:co,v?.115:.054,De(2.7,5.36),x(.36,Pe(.25),.092),0,v?.81:.51,2.3),v&&s.point(m,0,13956200,.29,4,x(.36,0,.092),0,.76)}}if(!g){if(this.oven+=l,this.oven>=.023/d&&Me(a,o.uniforms.uFlame.value)<46){this.oven=0;const v=o.uniforms.uFlame.value.clone().add(x(Pe(.599),-.228,Pe(.122)-.417));s.point(v,1,16759380,De(.004,.012),De(.55,.94),x(Pe(.24),De(.79,1.65),.124),-.71,1.17,2.03),Tt()>.69&&s.point(x(13.1+Pe(.25),12.51,-6.71+Pe(.25)),2,12964822,De(.061,.213),De(.7,1.39),x(-.188,.374,-.114),-.022,.128)}if(this.chimney+=l,this.chimney>.21/d){this.chimney=0;for(const m of[x(12.69,18.52,-10.91),x(-12.14,21.74,-12.78),x(6.76,20.7,24.1)])Me(m,a)<122&&s.point(m,2,12829110,1.83+Tt()*1.08,De(4.69,6.88),x(-.63+Pe(.27),1.14+Pe(.29),-.083),.022,.26)}if(this.mist+=l,this.mist>.044/d){this.mist=0;for(const m of Oa){if(Me(a,m)>85)continue;const v=x(m.x+Pe(m.w*.47),m.bottom+.02,m.z+4.1+Pe(1.82));s.point(v,6,15398911,De(1.13,3.83),1.67,x(Pe(1.1),2.76+Pe(1.21),1.37),-1.38,.22),s.point(v,5,13823487,De(2.23,4.71),1.91,x(0,.038,.73),0,.22);for(let w=0;w<4;w++)s.point(v,1,ec,.043,.76,x(Pe(2.19),De(2.2,3.91),De(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const m=Pa(e.s);if(m&&this.travel>0&&(this.travel-=l,this.trace+=l,this.trace>.023)){this.trace=0;const v=m.x-i.x,w=m.z-i.z,k=J(v,w),y=(3.6-this.travel)%1.21,S=C(y/1.21)*_(k,8.31),M=z(y*G)*.34;if(k>.1){const q=i.x+(v*S-w*M)/k,F=i.z+(w*S+v*M)/k,L=x(q,C(e.world.c.support(q,F)+1.07,i.y-.69,i.y+3.11)+.42*z(y*3.13),F);s.point(L,4,co,.118,.73,x(Pe(.21),.31,Pe(.21)),0,1,3.9),s.point(L,0,co,.34,.52,x(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const ru=[0,2,4,7,9],Lo=n=>146.83238*2**(Math.floor(n/5)+ru[(n%5+5)%5]/12),cu=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],lu=[0,-2,-1,-3,0,-2,-4,0],hu=$c.flatMap(n=>Js(n,2)),Co=(n,e,t,s=.08)=>n.setTargetAtTime(e,t,s);class du{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=ae(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let r=0;r<2;r++){const l=o.getChannelData(r);let c=0;for(let h=Math.floor(.022*e.sampleRate);h<l.length;h++)c=c*.57+.43*(this.rnd()*2-1),l[h]=c*(1-h/l.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),a=i.getChannelData(0);for(let r=0;r<a.length;r++)a[r]=this.rnd()*2-1;for(const[r,l]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const c=e.createBufferSource();c.buffer=i,c.loop=!0,c.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=r,h.Q.value=l;const d=e.createStereoPanner();d.connect(this.ambient);const p=this.bus(d,0);c.connect(h).connect(p),c.start(0,this.rnd()*3),this.bands.push({vol:p,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,a,r,l,c=!1){const h=this.ctx,d=h.createGain(),p=h.createStereoPanner();p.pan.value=C(r,-1,1),t.connect(d).connect(p).connect(l);const u=d.gain;u.setValueAtTime(0,s),u.linearRampToValueAtTime(a,s+i),c?(u.linearRampToValueAtTime(.81*a,s+o*.69),u.linearRampToValueAtTime(0,s+o)):u.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,a,r="sine",l=this.effects,c=.004,h=!1){const d=this.ctx.createOscillator();return d.type=r,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+_(.18,o*.8)),this.envelope(d,d,e,o,_(o*.3,c),i,a,l,h),d}air(e,t,s,o,i,a,r=.8,l=this.effects,c=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const p=h.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(t,e),p.frequency.exponentialRampToValueAtTime(s,e+o*.72),p.Q.value=r,d.connect(p),this.envelope(d,p,e,o,_(o*.5,c),i,a,l)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=Lo(e),a=o/i-.5,r=Math.floor(a),l=a-r;t=s.createBuffer(1,Math.floor(o*(2.8+_(1,220/i))),o);const c=t.getChannelData(0);let h=0;for(let u=0;u<r;u++)h+=c[u]=.37*(this.rnd()*2-1)+.4*z(G*u/a)+.18*z(2*G*u/a)+.12*z(3*G*u/a);h/=r;for(let u=0;u<r;u++)c[u]-=h;let d=0;const p=Math.exp(-1.94/i);for(let u=r;u<c.length;u++){const f=c[u-r]*(1-l)+(c[u-r-1]||0)*l;c[u]=(f+d)*.5*p,d=f}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const a=this.ctx,r=a.createBufferSource();r.buffer=this.string(t),r.detune.value=(this.rnd()-.5)*4,this.envelope(r,r,e,r.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=Lo(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const a=this.ctx.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(a);for(const[r,l]of[[1,.045],[2,.009],[3,.006]]){const c=this.tone(e,.988*o*r,o*r,s,l,.31,"sine",this.music,.085,!0);a.connect(c.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,a=this.effects){for(const[r,l,c]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*r;this.tone(e,h*1.007,h,s*c,l*o,i,"sine",a)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,a=lu[i],r=cu[i],l=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const c=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,a+c-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,Lo(a),2.4,.04,.1,this.music)}else{if(o===0||o===8){const c=a+(o===0?-5:-2);this.pluck(e,c,.157,-.18),t||this.pluck(e+.055,c+5,.085,-.24),this.tone(e,Lo(c),Lo(c)*.997,l*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,Lo(5+i%4),3.3,.029,-.32,this.music);else{const c=r[o];if(c>=0){const h=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let d=1;for(;o+d<16&&r[o+d]<0;)d++;h&&o+d<18&&this.reed(e,c,_(d+.05,4)*l),(!h||d>=2)&&this.pluck(e+.02,c-(h?5:0),h?.091:.147,-.21)}if(o===14&&i%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,a+2*h,.065,.42)}}this.beat++,this.next=e+l}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,a=t-o.z;return C((i*T(s)+a*z(s))/H(2,J(i,a)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",a=s.prefs,r=["play","intro","ending","talk","travel","title"].includes(s.mode),l=1-j(-.1,.31,z((s.s.hour-6)*G/24)),c=i?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),Co(this.master.gain,a.volume,t,.04),Co(this.effects.gain,a.sound*.91,t,.04),Co(this.music.gain,a.music*(r?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),Co(this.ambient.gain,a.ambience*(r?1:.48),t,.19),Co(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,l);let d=0,p=0,u=0,f=0;if(i)d=.67;else{let w=1/0;for(const k of hu){const y=o.distanceToSquared(k);y<w&&(w=y,p=this.pan(k.x,k.z))}d=1-j(3.3,19,Math.sqrt(w));for(const k of Oa){const y=J(Me(o,k),o.y-C(o.y,k.bottom,k.top)),S=1-j(2,59,y);S>u&&(u=S,f=this.pan(k.x,k.z))}}const b=i?0:1-j(2,12,J(Me(o,{x:13.2,z:-10.1}),o.y-13)),g=s.ride.active&&s.mode==="play"?s.ride.speed:0,m=(i?.65:1+_(1.53,H(0,o.y-13)*.022)+g*1.87)*(.91+.12*z(t*.59)+.15*z(t*.934)+.14*z(t*.21)),v=(w,k,y)=>{const S=this.bands[w];Co(S.vol.gain,k,t,.18),Co(S.pan.pan,y,t,.1)};if(v(0,.143*m+u*.36,.21*z(t*.43)),v(1,.055*m+u*.16,-.51),v(2,.012*m+d*.081+g*.169,g>.1?s.ride.bank:p),v(3,u*.39+b*.126,u>b?f:this.pan(13,-10)),v(4,.067*u+.041*d,f*.71),v(5,.152*c,-.47),v(6,.134*c,.46),v(7,.043*c,-.52),v(8,.027*c,.67),t>this.nextWild){const w=this.rnd()*1.48-.74;if(!i&&!h&&c<.59)if(l<.53){const k=1570+this.rnd()*1190,y=Math.floor(2+this.rnd()*4);for(let S=0;S<y;S++){const M=k*(.88+this.rnd()*.22),q=t+.164*S;this.tone(q,M*.9,M*1.21,.102,.012,w,"sine",this.ambient,.025,!0),this.tone(q+.071,M*1.21,M*.94,.081,.01,w,"sine",this.ambient,.006,!0)}}else for(let k=0;k<9;k++)this.tone(t+k*.094,4520,4820,.057,.008,w,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,w,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,w,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||l>.5?2.6:7.25)}if(t>this.nextDrip){const w=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,p+w*.32,"sine",this.ambient),c>.2&&this.air(t,4800,1420,.051,.105*c,w,.83,this.ambient,.001),b>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*b,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const a=C(s,.22,1.84)/(1+i*.092+i*i*.0023),r=o.currentTime+.005,l=this.pan(t.x,t.z)*.74,c=.94+this.rnd()*.12,h=(f,b=.09,g=.8,m=0)=>this.strike(r+m,f*c,g,b*a,l),d=(f,b,g=.25,m=0)=>this.tone(r+m,f*c,f*.33,g,b*a,l),p=(f,b,g,m,v=.008,w=0,k=.74)=>this.air(r+w,f*c,b,g,m*a,l,k,this.effects,v),u=(f,b=.111,g=.1)=>f.forEach((m,v)=>this.pluck(r+v*b,m,g*a,l,this.effects));switch(e){case"step":case"land":case"jump":{const f=ot(t.x,t.z),b=f&&f.name!=="stone",g=this.g.zone==="surface"&&!f&&je(t.x,t.z)<.44&&J(t.x,t.z)>10,m=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(b?178:137,.133*m,.14),b&&(h(344,.021,.124),d(243,.081,.1,.039)),p(g?2750:1651,510,.19,(g?.26:.186)*m,.005),this.air(r+.036,g?3900:2400,940,.17,.082*a*m,.14*this.alternate,.96,this.effects,.017);break}case"splash":p(820,3215,.43,.44,.034);for(let f=0;f<5;f++)this.tone(r+.026*f,320+f*114,1121+f*113,.099,.044*a,l);break;case"swing":case"strong":case"dodge":case"wind":{const f=e==="strong",b=f?1.52:1;p(176/b,2320,.322*b,.85,.092*b,.016,1.57),p(1150,112,.38*b,.58,.051,.129*b),e!=="dodge"&&h(1524,.032,.5,.134*b),f&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const f=e==="burst";p(270,4230,f?.93:.69,.57,.16,.011,1.78),p(2183,121,f?1.49:.87,.66,.135,.159),d(135,.29,f?1.6:.75,.28),u(f?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),f&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),p(1780,189,.292,.78,.003),p(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const f=e==="forge",b=e==="perfect"||e==="parry";p(4150,1390,.26,f?.34:.68,.003),h(f?854:b?1191:693,b?.166:f?.087:.132,b?1.91:.72),d(f?336:177,f?.081:.235),b&&(h(741,.09,1.7,.048),p(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),p(2146,186,.71,.44,.01);for(let f=0;f<6;f++)h(385+718*this.rnd(),.037,.38,f*.038);break;case"return":case"draw":p(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":u(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(p(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":u(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),p(620,3640,.86,.14,.27),h(Lo(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),p(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":p(1300,3870,.22,.169,.04),u([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":p(2470,980,.074,.106,.002),this.tone(r,e==="lock"?1050:720,680,.107,.056*a,l);break;default:p(915,390,.27,.17)}}}const Yt=(n,e,t,s,o,i,a,r=54)=>({place:ca[n],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:a,fov:r}),Ys=[Yt("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),Yt("well",-1.8,1.69,18,-.316,2.76,13.92,57),Yt("smith",6.54,-1.4,2,.048,2.97,11.59,56),Yt("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),Yt("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),Yt("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),Yt("bamboo",44.03,52.55,160,.059,2.96,12.64,57),Yt("walk",75.13,-104.4,164,-.079,3.02,9.27,56),Yt("rope",75.89,-117.76,69,.027,3.04,11.32,59),Yt("brook",37.31,15.49,36,.004,2.94,10.37,56),Yt("valley",-15.3,73.69,16,-.188,2.9,14.23,59),Yt("road",1.74,-75.25,-5,.192,3.02,11.63,58),Yt("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)];class pu{index=-1;time=0;start=0;lens=new qr;player=x();lamp=x();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new pi(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new Wl(e.r,t,e.world.land)}this.double.equipment(e.s.gear)}draw(e,t){const s=this.double,o=this.follow,{r:i,world:a}=e,r=Ys[this.index],l=this.time+=t,c=l-this.start,h=i.cam,d=this.lens.copy(h),p=C((1.21-h.aspect)/.47),u=i.gl.domElement.width,f=i.gl.domElement.height,b=e.actor.model.visible;this.player.copy(i.uniforms.uPlayer.value),this.lamp.copy(i.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const g of i.effects.children)g.visible&&g!==a.clouds&&(g.visible=!1,this.hidden.push(g));try{i.cam=d,this.pending&&(this.pending=!1,s.pos.set(r.x,a.land.support(r.x,r.z),r.z),s.yaw=r.yaw,o.reset(r.yaw,r.pitch),s.pose(0));const g=z(c*.22);s.look=.12*z(1.07*l+.6),s.pose(t),o.yaw=r.yaw+.052*g,o.range=r.range+.46+.094*z(l*.53),o.shift=.89,o.pitch=r.pitch-.018+.011*z(.41*c),o.fov=r.fov+1.2,o.frame(t),d.setViewOffset(u,f,-u*.132*(1-p),f*(.037+.186*p),u,f),d.updateMatrixWorld(),a.update(r.hour),a.cranes.update(e.time+l,s.pos),i.shelter.begin(),i.shelter.feet(s,d.position);for(const m of e.people.all)i.shelter.feet(m.a,d.position);i.draw(e.time+l,t)}finally{s.model.visible=!1,e.actor.model.visible=b,i.cam=h,i.uniforms.uPlayer.value.copy(this.player),i.uniforms.uLantern.value.copy(this.lamp);for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}const sc=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,uu=`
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
 }`,fu=`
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
 }`;function mu(n,e,t){const s=ae(2029),o={value:0},i=new Te({uniforms:{...t,tStone:{value:n.maps.crag},tBump:{value:n.maps["crag.nor"]}},vertexShader:sc,fragmentShader:uu,side:ct}),a=(r,l,c)=>{for(let h=0;h<l;h++){const d=l===1?0:.004+s()*.004,p=G/l,u=r.map(([v,w])=>new Ht(v,w)),f=new Fh(u,l===1?120:16,h*p+c+d,p-2*d),b=f.getAttribute("position"),g=l>1?(s()-.5)*.005:0;for(let v=0;v<b.count;v++){const w=v<u.length||v+u.length>=b.count;b.setY(v,b.getY(v)+g-(w&&l>1?.007:0)+(s()-.5)*.0018)}f.computeVertexNormals();const m=new Ut(f,i);m.name="静台 · 石座",e.add(m)}};a([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),a([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[r,l,c,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const p=new Ut(new eo(l,c),new Te({uniforms:{seconds:o,kind:{value:r}},vertexShader:sc,fragmentShader:fu,transparent:!0,depthWrite:!1,side:Th}));p.position.set(0,h,d),r===2&&(p.rotation.x=-E*.5),p.renderOrder=2+r,p.name="静台 · 流岚",e.add(p)}return o}const Dn=x(-.67,.85,1.07).normalize();class gu{canvas=document.createElement("canvas");gl;camera=new qr(31,1,.12,16);light=new Va(-1.2,1.2,1.2,-1.2,.05,7);scene=new aa;pedestal=new Os;actor;clock=0;angle=0;target=0;scale=1;active="";shadow;depth;lightToNDC=new rs;mist;pointer=-1;x=0;constructor(e){this.gl=new Tc({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new pi(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new K0(2048,2048,Y0);s.compareFunction=Fc,s.magFilter=s.minFilter=g0,this.shadow=new go(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Dn}}),this.depth=new Te({vertexShader:t.vertexShader,uniforms:{tDeform:t.uniforms.tDeform,uFace:t.uniforms.uFace,uBlink:t.uniforms.uBlink,uSpeak:t.uniforms.uSpeak,uSeal:t.uniforms.uSeal,uGrasp:t.uniforms.uGrasp,uMuscle:t.uniforms.uMuscle,uWisps:t.uniforms.uWisps},side:ct,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.scene.add(this.pedestal),this.mist=mu(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Dn}});const o=this.canvas;o.onpointerdown=i=>{this.pointer=i.pointerId,this.x=i.clientX,o.setPointerCapture(this.pointer),i.preventDefault()},o.onpointermove=i=>{i.pointerId===this.pointer&&(this.target+=(i.clientX-this.x)*.014,this.x=i.clientX)},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>{this.pointer=-1},o.ondblclick=()=>{this.target=0,this.scale=1},o.addEventListener("wheel",i=>{this.scale=C(this.scale-i.deltaY*74e-5,.81,1.49),i.preventDefault()},{passive:!1})}mount(e,t){this.active!==t&&(this.angle=this.target=0,this.scale=1,this.active=t),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:a,light:r,scene:l}=this;if(!s.isConnected)return;const c=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,c.height))),d=Math.round(c.width*h),p=Math.round(c.height*h);if(!d||!p)return;(s.width!==d||s.height!==p)&&o.setSize(d,p,!1);const u=this.active==="realm",f=this.active==="gear";this.clock+=e,this.mist.value=this.clock,this.angle=he(this.angle,this.target,16,e);const b=z(this.clock*.77);i.yaw=E+(u?0:f?-.153:.216)+.019*b-this.angle,i.tilt=u?0:-.066,i.look=(u?0:.046)*z(this.clock*.61),i.equipment(t.gear),i.armed=!1,i.steel=t.weapon==="river"?.86:0,i.action(u?"rest":"idle",1),i.pose(e),this.pedestal.visible=u;const g=u?1.478:f?2.05:1.35,m=u?.462:f?.964:1.2;a.aspect=d/p,a.zoom=this.scale;const v=g*.5/Math.tan(a.fov*E/360);a.position.set(0,m+(u?.214:f?.13:.123),v),a.lookAt(0,m,0),a.updateProjectionMatrix(),r.position.copy(Dn).multiplyScalar(3.36),r.position.y+=m,r.lookAt(0,m,0),r.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.setRenderTarget(this.shadow),this.pedestal.visible=!1,l.overrideMaterial=this.depth,o.render(l,r),this.pedestal.visible=u,l.overrideMaterial=null,o.setRenderTarget(null),o.render(l,a)}}const js=(n,e,t,s="")=>'<div class="stat-line">'+eh(n)+e+"<span>"+t+s+"</span></div>",bu=(n,e,t="",s="")=>xe(n,e,"coin "+t,!0,s);function ah(n,e=!1){const t=T2(n),s=["root","force","step","spirit","eye"],o=Oc.map((r,l)=>js(s[l],Gc[r],t[l])).join(""),i=js("heart","气血",St(n))+js("leaf","体力",$s(n))+js("spirit","法力",$t(n))+js("shield","架势",ai(n)),a=js("sword","攻击",Or(n))+js("shield","防御",Kc(n))+js("burst","暴击率",h0(Nc(n)*100,1),"%")+js("art","暴击伤害",h0(Qc(n)*100,1),"%")+js("guard","削架",h0(Jn(n)*100,1),"%");return'<aside class="character-sheet">'+Zt(e?"战斗属性":"基础属性")+(e?a:o)+Zt("四条资源")+i+"</aside>"}function vu(n,e,t,s){const o=n.level<4?0:n.level<8?1:2,i=["初期","中期","后期"],a=["炼气","筑基","金丹","元婴","化神"],r=n.level<10?C(n.xp/ni(n)):1;let l="";for(let f=0;f<10;f++){const b=(161+f*24.22222222222222)*Math.PI/180,g="left:"+(217+Math.cos(b)*181)+"px;top:"+(217+Math.sin(b)*181)+"px";l+='<i class="bead'+(f<n.level?" lit":"")+(f===n.level-1?" current":"")+'" style="'+g+'" title="炼气 '+(f+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(n.level-1+r)/9)+' 360"/></svg>',d=a.map((f,b)=>bu("tier-"+b,f,(b?"sealed":"enlightened")+(s===b?" pointed":""),f+(b?" · 后续境界":" · 当前境界"))).join(""),p=s>0?"<b>"+a[s]+" · 未开启</b>须先修至"+a[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":n.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",u=ri("<b>灵根共鸣</b>"+_n.map((f,b)=>xe("element-"+b,"<b>"+f+"</b>"+Yc[b],"element"+ks(n.element===b))).join("")+xe("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+l+sh(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+n.level+' 层</div><div class="phases">'+i.map((f,b)=>'<span class="'+(b===o?"now":b<o?"before":"")+'"><i></i>'+f+"</span>").join("")+'</div><div class="exp-head">修为<span>'+n.xp+" / "+(n.level>=10?"圆满":ni(n))+'</span></div><div class="exp-track"><i style="width:'+100*r+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+Zt("灵根")+'<div class="root-pair">'+xe("roots",'<span class="hex-bead">'+(n.element===0?Na(7):ys(["surge","spring","leaf","flame","stone"][n.element]))+"</span>主灵根 · "+_n[n.element]+"<small>灵根共鸣</small>","root-icon")+xe("closedRoot",'<span class="hex-bead">'+ys("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+ri(p,"benefits")+"</section>"+th(n)+ah(n,e)+(t?u:"")}function yu(n,e,t,s){const o=ra.concat("武器").map((g,m)=>{const v=m===6,w=wa(n,Math.min(5,m)),k=v?n.weapon==="old"?13:14:w.icon,y=v?ii(n.weapon):w.name;return xe("slot-"+m,Fs(k,"gear")+"<span><small>"+g+"</small>"+y+"</span>","gear-slot"+ks(e===m))}).join(""),i=e===6,a=i?[13,14]:Ft.filter(g=>g.slot===e).map(g=>g.icon),r=i?n.weapon==="old"?13:14:wa(n,e).icon;a.includes(t)||(t=r);const l=g=>g<13?Ft[g].name:ii(g===13?"old":"river"),c=g=>g===13||g===14&&be(n,"riverSword")||g<13&&Ga(n,Ft[g]),h=Ft[t],d=t===r?"已装备":c(t)?"换上":"尚未取得",p=i?"淬炼 +"+(t===13?n.oldRank:n.waterRank):ra[e],u=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,f=g=>i?"攻击 "+Or({...n,weapon:g===13?"old":"river"}):$0(Ft[g].stat,Ft[g].n),b=a.map(g=>xe("garment-"+g,Fs(g,"gear")+(c(g)?"":"<em>"+ys("lock")+"</em>")+(r===g?"<small>◆</small>":""),"item-cell"+ks(g===t),!0,l(g))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+Zt("衣装与佩剑")+o+'</div><section class="gear-alts">'+Zt(ra[e]||"佩剑")+'<div class="gear-cells">'+b+"</div>"+ri("<small>"+p+"</small><b>"+l(t)+'</b><div class="gilt">'+f(t)+"</div>"+(r!==t?'<div class="faint">当前　'+f(r)+"</div>":"")+'<div class="item-desc">'+u+"</div>"+(c(t)?"":'<div class="known">出处　'+(i?"井底暗河":h.source)+"</div>")+xe("wear",d,"gilt-btn",c(t)&&t!==r),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+n.level+" 层</div>"+ah(n,!s)+'<div class="weapon-foot">'+Zt("剑技 · "+br(n.art))+xe("stance","切换为"+(n.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const xu={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},nh=[3,1,7,14,4,15,12],wu=[0,1,2,3,4,5,6,7,8,9,10,13];function ku(n,e,t,s){const o=s?250:530,i=414;let a="",r="";const l=p=>{const u=wo[p];return[s?(.5+Math.sign(u.x-50)*.39)*o:u.x*o/100,u.y*i/100]},c=f0(n,e),h=p=>c&&_0(n,e,p),d=p=>c&&Cr(n,e,p);for(const[p,u]of wo.entries()){if(s&&!wu.includes(p))continue;const f=ka(e,p),[b,g]=l(p);for(const q of p===13&&s?[10]:u.parent){const[F,L]=l(q),A=h(p)?"live":d(p)?"possible":"",R="M"+F+" "+L+"L"+b+" "+g;a+='<path class="'+A+'" d="'+R+'"/>',A&&(a+='<path class="live shimmer" style="animation-delay:-'+p*.891+'s" d="'+R+'"/>')}const m=p===10,v=h(p),w=d(p),k=p===t,y=m?nh[e]:xu[f.icon]??2,S=f.short?f.name+"<br>"+$0(f.bonus,f.n):s&&p===13?"终极绝技":f.name,M=(f.short?"tiny ":"")+(m?"core ":"")+(v?"lit":w?"possible":"dim")+(k?" lit-focus":"");r+='<div class="vertex" style="left:'+b+"px;top:"+g+'px">'+xe("talent-"+p,Na(y)+(w?"":"<em>"+ys("lock")+"</em>")+"<small>"+S+"</small>",M,!0,f.name+" · "+$0(f.bonus,f.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+a+"</svg>"+sh(o*.5,i*.4,93)+r+"</div>"}function zu(n,e,t,s){const o=Xt.map(([m,v],w)=>(w===0?"<div>武学 · 流派</div>":w===3?"<div>法术 · 修派</div>":"")+xe("branch-"+w,m+" · "+v+(n.school===w?"<small>主攻</small>":f0(n,w)?"":ys("lock")),"branch"+ks(e===w))).join(""),i=f0(n,e),a=ka(e,t),r=_0(n,e,t),l=i&&Cr(n,e,t),c=n.skills.filter(m=>m.startsWith(e+"-")).length,h=i?r?n.school===e?"已习得":"设为主攻":l?"参悟 · 1":"未解锁":"未开启",d=t===0?Xt[e][2]:$0(a.bonus,a.n),p=r?"已习得":l?"消耗技能点 1":"需先习得 "+a.parent.filter(m=>!_0(n,e,m)).map(m=>ka(e,m).name.split(" · ").at(-1)).join("、"),u=i?p:Zn[e],f=(i&&t>0?"习得后常驻生效。":"")+Xt[e][3],g=[br(n.art),"流泉诀","千川",Ar[n.school]].map((m,v)=>xe("move-"+v,"<span>"+Na([n.art==="blade"?14:1,4,13,nh[n.school]][v])+"</span><small>"+m+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+Zt("流派与修派")+o+"</div>"+ri("<b>"+Xt[e][0]+" · "+Xt[e][1]+"</b>已激活节点　"+(c+Number(i))+" / "+wo.length+"<br>"+Xt[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+Zt("功法天赋树"+(s?"":" · "+Xt[e][0]))+"</div>"+ku(n,e,t,s)+th(n)+ri("<b>"+a.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+u+'</div><div class="node-effect"><span>【功法效果】</span>'+f+"<span>【主攻加成】</span>"+Xt[e][2]+'</div><div class="choice-pair">'+xe("learn",h,"gilt-btn",!!(l&&(!r||n.school!==e)))+xe("school",n.school===e?"已主攻":"设为主攻","gilt-btn",i&&n.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+br(n.art)+'</div><div class="arsenal">'+g+"</div>","node-info")}const Su=(n,e)=>[(n.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+h0(4.6*za(n),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+Ic(n)+"，调息 "+h0(5.9*za(n),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",Ar[n.school]+" · "+Xt[n.school][2]][e],tt=(n,e,t,s,o,i,a,r)=>({name:n,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:a,quick:r}),va=["道具","材料","装备","卷册","信物"],rh=["默认","数量","品阶"],Mu=["凡品","良品","珍品","逸品","仙品"];function t0(n,e,t){const s=[tt("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),tt(uo[0],1,n.doses,0,2,"服用后回复 "+Math.round(59*tr(n))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),tt(uo[1],2,n.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),tt(uo[2],3,n.balm,0,1,"服用后回复 "+Math.round(32*tr(n))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),tt(uo[3],4,n.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),tt("行路札记",5,n.seen.length,0,1,"石井村十三景，已记下 "+n.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),tt("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),tt("青心草",7,n.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),tt("赤铜矿",8,n.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),tt("铜钱",9,n.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),tt("灵晶",10,n.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),tt("精魄",11,n.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=a=>({...tt(ii(a===13?"old":"river"),a,1,2,a===13?1:4,a===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:a});s.push(o(13)),be(n,"riverSword")&&s.push(o(14));for(const a of Ft.filter(r=>Ga(n,r)))s.push({...tt(a.name,a.icon,1,2,a.token?3:1,$0(a.stat,a.n)+`
`+a.desc,a.source),gear:!0,wear:a.icon});s.push({...tt("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),be(n,"page")&&s.push(tt("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),be(n,"record")&&s.push(tt("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(tt("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),be(n,"letter")&&!be(n,"letterDone")&&s.push(tt(be(n,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),be(n,"letterDone")&&s.push(tt("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(be(n,"ember")||n.chapter>=5)&&s.push(tt("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(a=>a.kind===e);return t&&i.sort((a,r)=>t===1?r.quantity-a.quantity:r.rarity-a.rarity),i}function Ra(n,e){return e.quick!==void 0?n.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&n.gear[5]===e.name:e.wear>=13?e.wear===(n.weapon==="old"?13:14):n.gear.includes(e.name)}const ch=n=>n.quick!==void 0?"使用":n.wear!==void 0||n.icon===0?"装备":n.kind===3?"参悟":n.kind===4||n.icon===5?"翻阅":"检视";function ju(n,e,t,s,o){const i=va.map((f,b)=>xe("group-"+b,ys(["pack","stone","coat","scroll","gem"][b]),"item-type"+ks(b===e),!0,f)).join(""),a=t0(n,e,s),r=gt(t,a.length),l=a[r],c=Array.from({length:16},(f,b)=>{const g=a[b];if(!g)return'<div class="item-cell"></div>';const m=Fs(g.icon,g.gear?"gear":"relics"),v=g.quantity>0?g.quantity:"—";return xe("item-"+b,m+"<span>"+v+"</span>"+(Ra(n,g)?"<small>"+(g.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+g.rarity+ks(b===r),!0,g.name)}).join(""),h=Pr.map((f,b)=>xe("quick-"+b,Fs(b+1)+"<small>"+n[f]+"</small>","swift"+(n.quick===b?" active":""),!0,uo[b])).join(""),d=Ra(n,l),p='<div class="item-quality rare'+l.rarity+'">'+Mu[l.rarity]+"</div>"+Zt(l.name)+'<div class="item-count">持有　'+l.quantity+(l.quick===0?" / "+W0(n):"")+"<br>"+va[e]+"　·　"+(l.quick==null?l.kind===2?"衣装":l.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+l.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+xe("use",ch(l),"gilt-btn")+(l.quick!==void 0?xe(d&&l.quick?"craft":"prepare",d?l.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!l.quick):"")+"</div>",u=xe("inspect",Fs(l.icon,l.gear?"gear":"relics"),"exhibit",!0,"检视 · "+l.name);return'<div class="stash"><div class="item-types">'+xe("priorGroup","‹","turn")+i+xe("nextGroup","›","turn")+'</div><div class="group-name">'+va[e]+'</div><div class="item-grid">'+c+"</div>"+xe("sort",ys("sort")+"排序　"+rh[s],"sort-items")+'<div class="belt">'+xe("group-0",Fs(n.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+p+'</div><div class="exhibit-shadow"></div>'+u+'<div class="item-couplet">「 '+l.verse+" 」</div>"+(o?'<div class="close-inspect">'+u+"<b>"+l.name+"</b>"+xe("inspect","收起","gilt-btn")+"</div>":"")}const wr=["游记","头目","异众","人物","山川志","纪行"],qu=["main","spring","herbs","letter","vista"],mt=(n,e,t,s,o,i="",a=!1)=>({name:n,picture:e,tag:t,verse:s,body:o,foot:i,hidden:a}),Tu=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function ya(n,e){switch(e){case 0:return qu.map((t,s)=>{const o=Ks(n,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+n.seen.length+" / 13":"支线 · 石井村";return{...mt(Zl[t],[10,11,12,13,14][s],o.goal,Tu[s],o.text,i),quest:t}});case 1:return[mt("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),mt("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",n.chapter<3)];case 2:return[mt("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),mt("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),mt("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),mt("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),mt("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[mt("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),mt("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),mt("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),mt("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),mt("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",n.chapter<4)];case 4:return Ke.map((t,s)=>({...mt(t.name,s,"人界 · 石井村",n.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",n.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",n.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[mt("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+n.seen.length+` / 13
归元阵　`+n.circles.length+` / 6
开启宝箱　`+K1.filter(t=>n.opened.includes(t.id)).length+" / "+K1.length+`
破敌　`+n.victories+`
卸势　`+n.parries+`
完美闪避　`+n.dodges+`
处决　`+n.finishers,"主灵根 · "+_n[n.element]),mt("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),mt("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function Fu(n,e,t,s){const o=ya(n,e),i=gt(t,o.length),a=o[i],r=a.quest,l=r&&n.target===r,c=o.map((m,v)=>xe("entry-"+v,(m.hidden?"？？？":m.name)+(m.quest===n.target?"<i>◆</i>":m.site&&n.seen.includes(Ke[v].id)?"<i>·</i>":""),"record"+ks(v===i))).join(""),h=wr.map((m,v)=>xe("chapter-"+v,(e===v?"▾　":"　")+m,"chapter"+ks(e===v))+(e===v?'<div class="chapter-entries scrollable">'+c+"</div>":"")).join(""),d=a.hidden?"未录":a.name,p=a.hidden?"行至山门再记。":a.tag,u=a.hidden?"":Fs(a.picture,e===4?"landprints":"etching"),f=xe("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+p+"</span><i>石井<br>村志</i>"+u+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),b=a.hidden?"此人尚未现身。":a.body,g=r&&Ks(n,r).dest?xe("track",l?"循迹前往":"追踪目标","gilt-btn")+(l?xe("forget","停止追踪","gilt-btn"):""):a.site?xe("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+Zt("影神图 · "+wr[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+Zt(d)+'<div class="poem">'+(a.hidden?"":a.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+b.replace(/\n/g,"<br>")+"</div>"+(a.hidden?"":'<div class="book-foot">'+a.foot+"</div>")+(r?'<div class="entry-tag">'+p+"</div>":"")+'<div class="record-actions">'+g+"</div>"+xe("unroll",Jl("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+f+'<div class="inscription"><b>'+d+"</b>"+b+"</div>"+xe("unroll","合拢长卷","gilt-btn")+"</section>":f)}const En=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],Au=["pad","monitor","settings","audio","text","compass","folder"],Ro=(n,e,t,s,o)=>({key:n,name:e,desc:t,values:s,labels:o}),ms=(n,e,t)=>Ro(n,e,t,[!1,!0],["关闭","开启"]),qt=(n,e,t,s=0,o=1,i=.05,a=100)=>({key:n,name:e,desc:t,band:[s,o,i,a]}),It=(n,e,t,s)=>({key:n,name:e,desc:s,read:t}),oc=["轻量","均衡","精细","极致"],ic=n=>n.r.gl.domElement.width+" × "+n.r.gl.domElement.height;function Vn(n,e,t){switch(n.prefs,e){case 0:return[It("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),qt("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),ms("inverted","纵向反转","反转环视时镜头的上下方向。"),ms("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),qt("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),qt("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),Ro("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),ms("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),qt("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[It("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),It("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),It("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),It("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),It("resolution","渲染分辨率",ic(n),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),Ro("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),ms("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...qt("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},qt("shake","镜头抖动","降低受击时的画面晃动。"),qt("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[Ro("quality","画面品质","控制阴影精度、近景草木与山间体积光的采样。极致适合独立显卡。更改预设会关闭自动调节。",[0,1,2,3],oc),ms("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+oc[n.r.quality]+"。"),Ro("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),qt("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),qt("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),qt("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),qt("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),It("resolution","渲染分辨率",ic(n),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[qt("volume","主音量","调整游历、菜单与战斗的总音量。"),qt("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),qt("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),qt("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),It("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[ms("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),ms("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),ms("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),ms("showFps","性能信息","显示帧率与当前渲染分辨率。"),ms("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[Ro("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),Ro("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),ms("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[It("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[It("slot","游历时长",n.saved?ba(n.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[It("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...n.saved?[It("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],It("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class Lu{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return Vn(this.g,this.group,this.inGame)}choose(e){this.group=gt(e,En.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return h0(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?ys("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||Vn(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=gt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,a)=>i.classList.toggle("paper",a===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[gt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=gt(this.row,t.length);const s=t[this.row],o=En.map((r,l)=>xe("prefs-"+l,ys(Au[l])+r,"prefs-group"+ks(l===this.group))).join(""),i=t.map((r,l)=>{const c=xe("option-"+l,r.name,"pref-label")+'<div class="option-value">'+this.value(r)+"</div>";return(r.header?Zt(r.header):"")+'<div data-row="'+l+'" class="option-row'+ks(l===this.row)+'">'+c+"</div>"}).join(""),a=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:Vn(e,2,this.inGame)[3])+"</div>"+xe("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+xe("exit",ys("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+Zt(En[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+a}}class Cu{constructor(e){this.g=e,this.prefs=new Lu(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return ya(this.g.s,this.chapter)[this.entry]}get activeItem(){return t0(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(l0,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=gt(e,7),this.garment=this.slot===6?this.g.s.weapon==="old"?13:14:wa(this.g.s,this.slot).icon}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,ya(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",ch(t)],t.quick!==void 0?[t.quick&&Ra(e,t)?"craft":"prepare",t.quick&&Ra(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,a,r)=>xe(i,t?r:Jl(a,r),"command"),o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+o.map(([i,a],r)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[r],a)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=vu(t,this.details,this.roots,this.tier);break;case"gear":o=yu(t,this.slot,this.garment,this.details);break;case"arts":o=zu(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=ju(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=Fu(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+Dp(e.s,s,this.title,e.input.gamepad)+yr()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new gu(this.g.r)),this.studio.mount(e,this.page),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),a=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*a:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*a)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,St(s)),s.mp=Math.min(s.mp,$t(s)),o.energy=Math.min(o.energy,$s(s)),o.armor=Math.min(o.armor,ai(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(l0);this.g.openTab(t[gt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=gt(e,va.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=gt(e,wr.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=gt(e,Xt.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!f0(s,e))return this.notice(Zn[e]);if(_0(s,e,t))return this.act("school");if(!Cr(s,e,t))return this.notice("需先参悟前置节点");if(!Uc(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(Lr(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(a=>!a.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+Xt[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!be(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=Ft[t];if(!Ga(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!be(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=t0(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=sr(t);if((!i.hp||t.hp>=St(t))&&(!i.mp||t.mp>=$t(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?Ft[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&Ks(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?Xl(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!$l(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),a=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(l0,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=a;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=a,this.roots=!1,this.commit("crystal"),this.notice(Yc[a]);return;case"slot":this.chooseSlot(a);break;case"garment":this.garment=a;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(a);break;case"talent":if(this.node===a){this.learn();return}this.node=a;break;case"learn":this.learn();return;case"school":if(!f0(s,this.branch))return this.notice(Zn[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+Xt[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"dual":t.prefs.portrait=!t.prefs.portrait,_l(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":a===0&&t.art(),this.notice(Su(s,a));return;case"group":this.setGroup(a);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=a;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=t0(s,0,this.sort).findIndex(r=>r.quick===a);break;case"sort":{const r=this.activeItem;this.sort=gt(this.sort+1,rh.length),this.item=t0(s,this.group,this.sort).findIndex(l=>l.name===r.name);break}case"prepare":{const r=this.activeItem.quick;if(r===void 0)return;if(s.quick===r&&r!==0){this.craft();return}s.quick=r,this.commit("take"),this.notice("快捷使用 · "+uo[r]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(a);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=a;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(a);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=a,this.prefs.list[a]?.band){this.prefs.focus(a);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,Yl()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const l=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[l][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,a=s||o,r=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)a&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+a*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&a)return this.act("element-"+gt(r.element+a,5)),!0;s?this.tier=gt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const l=this.slot===6?[13,14]:Ft.filter(c=>c.slot===this.slot).map(c=>c.icon);s?this.garment=l[gt(l.indexOf(this.garment)+s,l.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(!a){this.setBranch(this.branch+i);break}const l=wo[this.node];let c=1/0,h=this.node;for(const[d,p]of wo.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const u=p.x-l.x,f=p.y-l.y;if(u*s+f*o<=0)continue;const g=Math.hypot(u,f)+Math.abs(u*o-f*s)*1.3;g<c&&(c=g,h=d)}this.node=h;break}case"pack":a?this.item=gt(this.item+s+o*4,t0(r,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=gt(this.entry+o,ya(r,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const ut=1176,G0=n=>n==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function Pu(n,e){const t=document.createElement("canvas");t.width=t.height=ut;const s=t.getContext("2d"),o=s.createImageData(ut,ut),i=o.data,a=G0(e),r=ut/a.s,l=k=>(k-a.x)*r,c=k=>(k-a.z)*r,h=ae(9005),d=e==="surface",p=d?n.world.land:n.world.cave,u=d?pe:p.floor,f=d?.59:.14,b=d?ut:ut/2,g=new Float32Array((b+1)**2);for(let k=0;k<=b;k++)for(let y=0;y<=b;y++){const S=a.x+y/b*a.s,M=a.z+k/b*a.s;g[k*(b+1)+y]=!d&&!p.limit(S,M)?-6:u(S,M)}const m=(k,y)=>g[C(y,0,b)*(b+1)+C(k,0,b)],v=[89,129,125];for(let k=0;k<ut;k++)for(let y=0;y<ut;y++){const S=(k*ut+y)*4,M=ye(b*y/ut),q=ye(b*k/ut),F=a.x+y/r,L=a.z+k/r,A=m(M,q),R=d?Ie(F,L):-.29,V=d?2:1,D=m(M+V,q)-m(M-V,q),U=m(M,q+V)-m(M,q-V),Q=ke(y*.017,k*.017)*5+ke(y*.006,k*.006)*8+(h()-.5)*17,K=C(.1+.46*J(D,U)/f),I=C((D*.77+U)*.28,-.81,.96),B=O(A/5-Math.round(A/5)),W=j(14,63,A),X=d&&B<.053&&K>.23,N=d?[222,208,172]:[186,177,151],re=d?[76,96,91]:[52,62,54],ie=d&&(F>27&&L>6&&L<82&&F<98||F>28&&L<-5&&L>-50||F<-36&&L>-26&&L<74),ee=!d&&A<-5?.81:C(W*.27+K*.25+.086-.31*I+(X?.154:0)+(ie?.088:0));for(let le=0;le<3;le++){let te=P(N[le],re[le],ee);d&&ie&&F<0&&(te+=[12,-4,-1][le]),(A<R+.009&&A>-5||d&&A<R)&&(te=v[le]+.11*Q+H(0,15+(A-R)*16),A>R-.16&&(te+=20));const oe=1-j(.012,.089,_(y,k,ut-y,ut-k)/ut);i[S+le]=C(te+Q-oe*29,0,255)}i[S+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const w=(k,y,S)=>{s.beginPath();for(const M of k)s.lineTo(l(M.x),c(M.z));s.strokeStyle=y,s.lineWidth=S,s.stroke()};if(d){for(let y=0;y<8200;y++){const S=h()*297-149,M=h()*290-179;if(pe(S,M)<Ie(S,M)||J(S,M)<30)continue;const q=S<-40&&S>-118&&M>-9&&M<75,F=S>26&&S<110&&M>-50&&M<87;if(!q&&!F&&(h()<.6||cs(S,M)<.45))continue;const L=l(S),A=c(M);if(q)s.beginPath(),s.arc(L,A,1.61+h()*2.8,0,G),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const R=6+h()*12;s.beginPath(),s.moveTo(L,A-R),s.lineTo(L+1.8,A-R*.74),s.lineTo(L+.16,A-R*.7),s.lineTo(L+R*.25,A),s.lineTo(L-R*.21,A-R*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const y of b0){const S=Js(y,1.62);w(S,"rgba(85,65,43,.47)",6),w(S,"#f2ddaa",3.39)}for(const y of Xc){const S=Js(y,.71);w(S,"#503c2e",8.61),w(S,"#dbb87d",5),s.setLineDash([1.7,4.2]),w(S,"#614832",5),s.setLineDash([])}const k=(y,S,M,q,F,L)=>{s.beginPath(),s.arc(l(y),c(S),M*r,0,G),s.fillStyle=q,s.strokeStyle=F,s.lineWidth=L,s.fill(),s.stroke()};k(0,0,12.1,"#e5d2a4a6","#81573772",1.4),k(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[y,S]of[[-4,11],[9,7],[-9,-8],[8,-7]])w([{x:y,z:S},{x:0,z:0}],"#b68c60ab",4.5),w([{x:y,z:S},{x:0,z:0}],"#efdea8",3.3);k(0,0,1.67,"#595c52","#543b2c",1.5),k(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[y,S,M]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let q=0;q<61;q++){const F=3.8*Ze(h()),L=q*2.4;k(y+F*z(L),S+F*T(L),.39+.86*h(),M+"82",M+"42",.56)}for(const y of xo){s.save(),s.translate(l(y.x),c(y.z)),s.rotate(-y.rot);const S=r*y.w,M=r*y.d;s.fillStyle="#57391e6b",s.fillRect(-S/2+2.2,-M/2+2.5,S+.8,M),s.fillStyle="#47392e",s.fillRect(-S/2,-M/2,S,M),s.beginPath(),s.moveTo(-S/2,-M/2),s.lineTo(S/2,-M/2),s.lineTo(S/2-3,0),s.lineTo(-S/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let q=-S/2+2.3;q<S/2;q+=2.7)s.fillRect(q,-M/2,.72,M);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-S/2,-M/2,S,M),s.fillStyle="#d2b584",s.fillRect(-S/2-2,-.81,S+4,1.62),s.fillStyle=y.type===3?"#ad4127":"#694c35",s.fillRect(-S*.19,M*.45,S*.38,M*.23),s.restore()}for(const[y,S,M]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(M,l(y),c(S))}else for(const[k,y,S]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(S,l(k),c(y));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,ut-26,ut-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,ut-38,ut-38),t}class Ru{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=ne("#map-surface"),this.image=ne("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.4:.4,i.clientX,i.clientY)},{passive:!1});const e=new Map,t=()=>{const[i,a]=e.values();return a?{x:(i.x+a.x)/2,y:(i.y+a.y)/2,d:J(i.x-a.x,i.y-a.y)}:{...i,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",i=>{i.button!==0||i.target.closest("button")||(e.set(i.pointerId,{x:i.clientX,y:i.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(i.pointerId))}),this.wrap.addEventListener("pointermove",i=>{if(!e.has(i.pointerId))return;e.set(i.pointerId,{x:i.clientX,y:i.clientY});const a=t(),r=a.x-s.x,l=a.y-s.y;!this.dragging&&J(r,l)<4||(this.dragging=!0,s.d>6&&a.d>6&&this.scale(this.zoom*(a.d/s.d-1),s.x,s.y),this.sx+=r,this.sy+=l,this.transform(),s=a)});const o=i=>{if(!e.delete(i.pointerId))return;if(e.size){s=t();return}if(this.dragging||i.type!=="pointerup")return;const a=this.image.getBoundingClientRect(),r=G0(this.zone),l=(i.clientX-a.left)/a.width*r.s+r.x,c=(i.clientY-a.top)/a.height*r.s+r.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(l,c)){const d=this.zone==="surface"?Bo(l,c).name:"地下暗河";this.choose({p:{x:l,z:c,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,i,a=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:a})}at(e){const t=G0(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,Pu(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const a of Ke)this.add({...a,zone:"surface"},a.id,"spot",a.name,a.desc,t.seen.includes(a.id));for(const a of ls){if(!ui(t,a))continue;const r=t.circles.includes(a.id);a.kind==="circle"?this.add(a,a.id,"circle",a.name+"归元阵",r?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",r):a.kind==="eye"?this.add(a,a.id,"spring",a.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):a.kind==="chest"&&!t.opened.includes(a.id)&&(Me(a,e.position)<15||t.chapter===5)?this.add(a,a.id,"chest",a.name,"尚未开启的箱子。"):a.kind==="seal"&&t.chapter===1?this.add(a,a.id,"gem",a.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(a.kind)&&this.add(a,a.id,a.kind==="blade"?"sword":"home",a.name,"井下暗河。")}const s=Ks(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",Ks(t).goal,Ks(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=a=>a.kind==="spot"?"<span>"+a.label+"</span>":"",i=this.points.map((a,r)=>'<button class="map-mark mk-'+a.kind+(a.live?" known":" unknown")+'" style="'+this.at(a.p)+'" data-point="'+a.id+'" data-map="'+r+'" aria-label="'+a.label+'" title="'+a.label+'">'+Lt(a.kind==="spot"?"circle":a.kind)+o(a)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+Lt("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(a=>a.addEventListener("click",r=>{r.stopPropagation(),this.choose(this.points[+a.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(a=>a.id==="pin"||a.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=ne("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=Me(e.p,s.loc),a=e.p.zone===s.loc.zone?i<1.5?"当前位置":"约 "+Math.round(i)+" 米":e.p.zone==="under"?"井下":"地表",r=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",l=e.p.zone==="surface"?Ke.findIndex(c=>c.id===(e.kind==="spot"?e.id:Bo(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+Fs(H(0,l),"landprints")+'</div><div class="small-title">'+[r,a].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",ne("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(c=>c.classList.toggle("picked",this.points[+c.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=C(this.sx,-e,e),this.sy=C(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/G0(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,i=this.wrap.getBoundingClientRect(),a=t===void 0?0:t-i.left-i.width*.5,r=s===void 0?0:s-i.top-i.height*.5;this.zoom=C(o+e,1,5.25),this.sx=a+(this.sx-a)*this.zoom/o,this.sy=r+(this.sy-r)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=G0(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?Bo(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||Ks(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),ne("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const ac={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Ce=(n,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+n+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",R0=(n,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+Lt(n)+"</button>",Zo=(n,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+n+"</h2>",Hs=(n,e)=>'<div class="ledger"><span>'+n+"</span><b>"+e+"</b></div>",nc=n=>n.loc.zone==="under"?"地下暗河":Bo(n.loc.x,n.loc.z).name,D0=(n,e,t=0,s=1,o=.01)=>'<input aria-label="'+n+'" data-opt="'+n+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',Du=n=>'<div class="small-title">'+n+"</div>",Vt=(n,e,t="")=>Ce(n,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),rc=n=>String(n).padStart(2,"0"),Eu=n=>n.chapter>=5?"序章已完结":"序章 · 灰烬",Vu=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class Hu{constructor(e){this.g=e,this.panels=new Cu(e),this.atlas=new Ru(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",ne("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",ne("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;panorama=new pu;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+Ys.length+(e==="prev"?-1:1))%Ys.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=ne("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+nc(e)+"　·　炼气 "+e.level+" 层　·　"+ba(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?Vt("resume","继续游历")+t+Vt("new","重新启程"):Vt("new","进入石井村")}
      ${Vt("tour","十三景巡游")}
      ${Vt("options","设　　定")}
      ${Vt("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${R0("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",a=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",r=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Ce("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Ce("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+'</nav><div class="tour-prompt">'+(s.active?a:r)+"</div>"}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+yr()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+R0("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+Ys.map((o,i)=>Ce("tour","<small>"+rc(i+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===i?"<em>当前</em>":""),String(i),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Ce("tour-open","前往此景　›","","ink-action")+Ce("tour-origin","回到取景点","","paper-link")+Ce("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=ne(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const a of this.layer.querySelectorAll(".tour-choice"))a.setAttribute("aria-pressed",String(a===e));const i=Ys[t];o.innerHTML='<div class="panorama-title"><strong>'+i.place.name+"</strong><em>"+z0(i.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+rc(t+1)+"　／　13</div><p>"+i.place.desc+"</p></div>",s&&ne(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${Zo("暂歇",Eu(t)+"　／　"+nc(t))}
    <div class="pause-list">
     ${Vt("play","继续游历","Esc")}
     ${Vt("map","舆　图","M")+Vt("pack","行　囊","B")+Vt("journal","见　闻","N")}
     ${Vt("options","设　定")+Vt("manual","操作指南")}
     ${Vt("rescue","返回归元阵")}
     ${Vt("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${ba(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Ce("minus","−")+Ce("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${z0(t.hour)}　${Si(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${be(t,"under")?Ce("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${Tn.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Ce("locate",Lt("compass")+"林洛","","chart-link")}${Ce("focus-goal",Lt("diamond")+"目标","","chart-link")}<span>${Lt("circle")}归元阵</span><span>${Lt("spring")}灵泉</span></div>
      <div class="map-links">${Tn.filter(s=>t.circles.includes(s.id)).map(s=>Ce("warp",Lt("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${Du("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Ce("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${Vu.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(ac).map(s=>Ce("tab",ac[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+yr()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+R0("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=a=>{const r=Il(t,a),l=a==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+ii(a)+"　+"+l+"</h3>"+(l===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+r.ore+"　铜钱 "+r.copper+"　·　攻击 +4</p>"+Ce("upgrade","淬炼",a))+"</div>"};o=Zo("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(be(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=Zo("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+Hs("修为",t.xp+" / "+(t.level>=10?"圆满":ni(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Ce("grow","打坐升层","","ink-action",t.level>=10||t.xp<ni(t));else{const i=z0(t.hour)+" "+Si(t.hour)+"　"+Do[e.front].name;o=Zo(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Ce("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+o1.map(([a,r])=>Ce("rest",r,String(a),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+Tn.filter(a=>a!==s&&t.circles.includes(a.id)).map(a=>Ce("warp",a.name,a.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Ce("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Ce("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,a=i&&t.options.length?t.options.map(([r,l])=>Ce("answer",r,l,"dialog-choice")).join(""):Ce("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+a+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=z0(e.photoHour)+"　"+Si(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+R0("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${z0(e.photoHour)}　${Si(e.photoHour)}</span>${R0("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${o1.map(([s,o])=>Ce("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${Hs("时辰",D0("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${Do.map((s,o)=>Ce("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${Hs("明暗",D0("light",e.r.atmosphere,.25,2))}
       ${Hs("视野",D0("fov",e.camera.fov,25,82,1))}
       ${Hs("距离",D0("zoom",e.camera.range,.68,12))}
       ${Hs("虚化",D0("lens",e.aperture,0,2.4))}
       ${Ce("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Ce("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Ce("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Ce("reject","返回")+Ce("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+Zo("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Ce("revive","回到"+Ne[t.last].name+"归元阵")+"</div>";break;case"intro":i=Ce("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+Zo("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+Hs("山川志",t.seen.length+" / 13")+Hs("破敌",t.victories)+Hs("游历",ba(t.elapsed))+"</div>"+Ce("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}handle(e,t){const s=this.g,o=s.s;switch(ne(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const a=this.atlas.chosen;a&&(s.pin(a.id==="pin"?null:a.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+a.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),ne('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio?.draw(e,t.s),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=ne("#notice");s&&(s.hidden=!0)}}}const Hn=x(),cc=x(),lc=x(),Da=x(),bt=x(),Qs=x(),d0=x(),Ea=x(),kr=x(),xs=new Je,hc=xs.clone(),Vo=xs.clone(),Ho=xs.clone(),p0=xs.clone(),dc=xs.clone(),pc=xs.clone(),zr=xs.clone(),Bn=xs.clone(),s0=x(0,-1,0),sa=x(),Gn=x();function Bu(n,e,t,s,o){const i=n.b;cc.set(.013*z(o*2.3)-.037*s,.904-.079*t+.008*T(o*3.1),-.025*t),i.hip.position.lerp(cc,e),i.hip.quaternion.slerp(Z(-.018,.493,-.039*s),e);for(const a of vs){const r=es(a),l=r>0,c=i[`thigh${a}`],h=i[`shin${a}`],d=i[`foot${a}`],p=l?-1.071:.099;lc.copy(c.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),Da.set(l?-.021:.004,.11,l?.246:-.242),bt.subVectors(Da,lc);const u=C(bt.length(),.13,.854);bt.normalize(),Qs.set(l?.849:-.337,-.05,l?-.563:-1),Qs.addScaledVector(bt,-Qs.dot(bt)).normalize();const f=h.position.length(),b=d.position.length(),g=(u*u+f*f-b*b)/(2*u);d0.copy(bt).multiplyScalar(g).addScaledVector(Qs,Ze(H(0,f*f-g*g))),Ea.copy(bt).multiplyScalar(u).sub(d0),Vo.copy(i.hip.quaternion).invert(),Ho.setFromUnitVectors(kr.copy(h.position).normalize(),d0.normalize().applyQuaternion(Vo)),Vo.premultiply(zr.copy(Ho).invert()),p0.setFromUnitVectors(kr.copy(d.position).normalize(),Ea.normalize().applyQuaternion(Vo)),dc.copy(p0).invert().multiply(Vo).multiply(Z(0,p,-.006*r)),c.quaternion.slerp(Ho,e),h.quaternion.slerp(p0,e),d.quaternion.slerp(dc,e)}}function Gu(n,e){const t=n.b;Hn.set(0,.144,0),xs.identity();for(const o of[t.scabbard,t.body,t.hip])Hn.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),xs.premultiply(o.quaternion);const s=z(E*e);hc.copy(Z(E/2,0,0)),t.weapon.position.copy(Hn).lerp(Da.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*z(2*E*e),t.weapon.position.y+=.431*z(2*E*e),t.weapon.scale.copy(t.scabbard.scale).lerp(Da.set(2.626,1.836,1.74),e),pc.setFromAxisAngle(s0,s*2.21),t.weapon.quaternion.copy(xs).slerp(hc,e).multiply(pc),t.tassel.rotation.set(-.068-.12*z(9*n.animTime)*e,.197*e,.272*z(7*n.animTime)*e)}function Ou(n){const e=n.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),n.armed=n.sword=n.airborne=!1,n.speed=n.air=0,n.carry.progress=0,n.movement.reset(),n.action("idle",0),n.pose(0)}function Uu(n,e,t,s,o,i,a){const r=n.b;n.armed=!1,n.speed=0,n.airborne=!1,n.guard=0,n.hit=0,n.action("idle",0),n.pose(e,!0);const l=j(.071,.93,s),c=j(.14,.94,s),h=.041*z(t*5.71)+.026*T(t*8.3),d=T(t*2.7);r.root.rotation.set(i*c,0,-a*.413*c),Bu(n,c,o,a,t),r.body.quaternion.slerp(Z(-.118-.428*o+.018*d,-.429+.253*a,-.142*a),c),r.neck.quaternion.slerp(Z(.078+.17*o,-.057*a,.084*a),c),r.head.quaternion.slerp(Z(.021+.213*o-.57*i,-.056-.559*a,.183*a+.041*d),c),r.knot.rotation.set(-.264-.791*o+h,.17*a,.053*d),r.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*a,.158*d),r.strap.rotation.set(.41+.21*o+.27*h,a*.44,.201-.29*a);for(const u of vs){const f=es(u),b=r[`upper${u}`],g=r[`cap${u}`],m=r[`fore${u}`],v=r[`hand${u}`],w=z(s*E),k=o*o;f<0?(sa.set(-.057-.043*o-.115*w,.237-.041*o+.021*d+.047*w,-.289-.121*o-.042*w),sa.x-=.061*a,Qs.set(-.91,-1,.13),Gn.set(.194-.128*o+a*.181,.948-.114*k,-.224-.439*k)):(sa.set(.104+.237*o+.267*w,.051+.101*o+.077*a+.023*d+.189*w,.229+.207*o-.17*w),Qs.set(.786,-.846-.266*o,.391),Gn.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const y=H(l,.859*w),S=C(bt.subVectors(sa,b.position).length(),.136,.567);bt.normalize(),Qs.addScaledVector(bt,-bt.dot(Qs)).normalize();const M=(S*S+.303**2-.266**2)/(2*S);d0.copy(bt).multiplyScalar(M).addScaledVector(Qs,Ze(H(0,.303**2-M*M))),Ea.copy(bt).multiplyScalar(S).sub(d0),Ho.setFromUnitVectors(kr.copy(m.position).normalize(),d0.normalize()),p0.setFromUnitVectors(s0,Ea.normalize().applyQuaternion(Vo.copy(Ho).invert()));const q=bt.copy(Gn).normalize().applyQuaternion(Vo.copy(Ho).multiply(p0).invert());Bn.setFromUnitVectors(s0,q),Bn.multiply(zr.setFromAxisAngle(s0,f<0?-.432-.41*o:.216)),b.quaternion.slerp(Ho,y),m.quaternion.slerp(p0,y),v.quaternion.slerp(Bn,y),bt.copy(s0).applyQuaternion(b.quaternion),bt.y-=.35,g.quaternion.identity().slerp(zr.setFromUnitVectors(s0,bt.normalize()),.45)}const p=n.mat.uniforms;p.uGrasp.value.set(.17+.164*o,.162+.74*l),p.uSeal.value=l,p.uSteel.value=l*.68,p.uWisps.value.set(a*.011,.001+.004*o,.004+.019*o),p.uMuscle.value.x=.29*o,p.uFocus.value.set(a*.012,-.0026-.0014*o),r.weapon.parent!==r.root&&r.root.add(r.weapon),n.drape?.solve(n,e,l*o),Gu(n,l)}const uc=x(),oa=x(),On=x(0,1,0),Jo=x(),E0=x(),Un=x(),Wu=n=>Math.hypot(n.x/143,(n.z+34)/136),fc=124;function mc(n,e,t){const s=n.support(e,t);if(!n.limit(e,t)||s<n.water(e,t)-.017||n.blocked(e,t,s+.04,.449,2.07)||Us(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=G*o/6;if(O(n.support(e+T(i)*.482,t+z(i)*.482)-s)>.226)return null}return x(e,s,t)}function Nu(n,e,t){const s=Me(e,t),o=Math.ceil(s/.182),i=e.clone();for(let a=0;a<o;a++){i.lerpVectors(e,t,(a+1)/o);const r=n.support(i.x,i.z);if(O(i.y-r)>.29||n.blocked(i.x,i.z,r+.065,.36,1.7))return!1}return!0}function gc(n,e=!1){const t=n.position,s=n.world.land,o=t.clone().addScaledVector(n.ride.velocity,e?0:.197),i=mc(s,o.x,o.z);if(i)return i;for(let a=.61;a<(e?6.11:23.87);a+=.67){const r=Math.ceil(G*a/.8);for(let l=0;l<r;l++){const c=n.camera.yaw+E*Math.ceil(l*.5)*(l%2?-2:2)/r,h=o.x+z(c)*a,d=o.z-T(c)*a,p=mc(s,h,d);if(!(!p||e&&!Nu(s,t,p))&&!n.people.all.some(({a:u})=>u.model.visible&&Me(u.pos,p)<.87))return p}}return null}function Qu(n,e,t,s,o,i=2.25){const a=_(42,8+o*1.307);let r=Us(n,e,1.72)+i;for(let l=1.27;l<=a;l+=1.32){const c=Us(n+t*l,e+s*l,1.576+l*.044)+i,h=j(a,a*.06,l);r=H(r,P(Us(n,e,.114),c,h))}return r}class Ku{phase="ground";from=x();target=x();pivot=x();chase=3.4;ramp=0;queued=!1;sky=new qc;trail;velocity=x();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=oh(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,Ou(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=gc(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+Me(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=H(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=gc(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=Me(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(On,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=_(fc,H(o.y+12.3,Us(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=Is(s.yaw,Oe(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const a=z(E*C(i/.354));this.form=j(.037,.766,i),s.yaw=this.heading=Is(s.yaw,o.yaw,6.3,t);const r=P(this.target.y,this.high,j(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=r+1.238*z(E*C((i-.138)/.763))-.057*a,s.b.hip.position.y-=.086*a,this.pitch=he(this.pitch,.173*z(E*C(i/1.709)),7.6,t),e.input.lookY||(o.pitch=he(o.pitch,_(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=C(this.elapsed/this.steps),i=j(0,1,o);this.shadow=H(this.shadow,Us(P(this.from.x,this.target.x,i),P(this.from.z,this.target.z,i),1.54)+2.34);for(let a=1;a<7;a++){const r=P(i,1,a/7);this.shadow=H(this.shadow,Us(P(this.from.x,this.target.x,r),P(this.from.z,this.target.z,r),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=_(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=C(this.elapsed/this.steps);this.form=j(1.01,.637,o);const i=j(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*z(j(.48,.98,o)*E),e.camera.pitch=he(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=he(this.bank,0,5,t),this.boost=he(this.boost,0,9,t),this.pitch=he(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,a=s.pos,r=o.moveX,l=o.moveZ,c=J(r,l),h=this.age,d=(o.down("run")||o.joyRun)&&c>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=he(this.boost,d?1:0,4.8,t);const p=i.yaw;E0.set(T(p)*r+z(p)*l,0,z(p)*r-T(p)*l);const u=Wu(a);if(u>.85){Un.set(a.x/143,0,(a.z+34)/136).normalize();const Q=j(.85,1.023,u),K=H(0,Un.dot(E0));E0.addScaledVector(Un,-K*Q-.47*j(.93,1.06,u))}const f=12.7+this.boost*16.31,b=c>.022?4.23:4.83,g=this.velocity;g.x=he(g.x,f*E0.x,b,t),g.z=he(g.z,f*E0.z,b,t);let m=J(g.x,g.z);const v=j(.1,6.3,m),w=m>.37?Oe(g.x,-g.z):this.heading,k=C(Qe(w-this.heading),-.849,.849);this.bank=he(this.bank,C(2.37*k,-1,1)*v,5.75,t),this.heading=s.yaw=Is(this.heading,w,7.97,t);const y=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=C(this.high+y*t*(14.3+this.boost*9.29),-6,fc),y&&(this.high=C(this.high,a.y-7.61,a.y+12));const S=m>.627?g.x/m:0,M=m>.627?g.z/m:0,q=Qu(a.x,a.z,S,M,m,2.36),F=Us(a.x+g.x*t,a.z+g.z*t,1.531)+1.32,A=H(q,F,this.high+.131*z(h*1.724)+.051*z(h*3.133))-a.y,R=C(A*(A>0?4.17:2.01),-17,25.5);g.y=he(g.y,R,A>0?9.4:5.53,t);const V=a.y+g.y*t,D=j(-.14,1.21,V-F),U=D<1?D:1;a.x+=g.x*t*U,a.z+=g.z*t*U,a.y=V,U<1&&m>2&&(g.x*=1-t*2.536*(1-U),g.z*=1-t*2.536*(1-U)),this.pitch=he(this.pitch,.031+.3*C(g.y/20,-1,1)-.067*v+.013*z(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,a=i.cam;this.age;const r=this.form,l=this.speed,c=C((1.3-a.aspect)/.71),h=s.yaw,d=z(s.pitch),p=T(s.pitch),u=s.range+r*(1.313+l*.715+this.boost*.948)+c*.67,f=P(s.shift*(1-c*.62),.18*c,r);uc.set(T(h),0,z(h)),Jo.set(-z(h)*p,-d,T(h)*p),oa.copy(o.pos).addScaledVector(On,P(s.lift,1.063,r)).addScaledVector(uc,f-.173*r*this.bank),this.pivot.lerp(oa,1-Math.exp(-t*17.3)),this.pivot.y=C(this.pivot.y,oa.y-.36,oa.y+.36);let b=e.world.c.cameraDistance(this.pivot,Jo,u),g=0;if(r>.37){const v=j(.37,.95,r);for(let w=.23;w<b+.19;w+=.227){const k=this.pivot.x+Jo.x*w,y=this.pivot.z+Jo.z*w,S=(Us(k,y,.293)+.55-(this.pivot.y+Jo.y*w))/w;if(S>.42){b=_(b,H(.298,w-.34));break}g=H(g,S*v)}}this.chase=_(b,he(this.chase,b,6.29,t)),this.ramp=H(g,he(this.ramp,g,3.28,t));const m=this.chase;a.position.copy(this.pivot).addScaledVector(Jo,m),a.position.y+=this.ramp*m,a.lookAt(this.pivot),a.rotateZ(-.057*this.bank*r*e.prefs.shake),a.fov=C(s.fov+c*7+r*(.72*l+this.boost*9.231),27,84),a.updateProjectionMatrix(),a.updateMatrixWorld(),o.opacity=j(.39,1.07,m),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(On,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:j(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=he(this.speed,C(this.velocity.length()/26),9,t),Uu(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const Yu="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",Iu="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",Xu="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",$u="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",bc=/[，。、“”？！…：；]/;class _u{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let o=0,i=.137;for(let a=0;a<e.length;a++){const r=e[a],l=e[a+1];if(bc.test(r)){i+=r==="…"?.29:r==="。"?.36:r==="，"?.214:.112,o=0;continue}const c=o===0,h=!l||bc.test(l),d=Iu.includes(r),p=Yu.includes(r),u=h?.94:c?.85:o%3===1?.47:.14,f=(Xu.includes(r)?.727:d?.316:p?.526:.47)*(.86+.23*u),b=s*(.143+.061*u+(h?.042:0));this.beats.push({start:i,duration:b,jaw:f,round:p?.68:0,spread:d?.55:0,close:$u.includes(r)?.895:0,swing:u}),i+=b,o++}this.duration=i}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=j(.01,.31,e)*j(t+.33,t-.06,e),this.breath=j(0,.25,e)*j(.76,.27,e);for(const s of this.beats){const o=(e-s.start)/s.duration;if(o<-.56)break;if(o>2)continue;const i=j(-.17,.42,o)*j(1.33,.58,o),a=s.close*j(-.39,.04,o)*j(.39,.08,o);if(this.jaw=H(this.jaw,s.jaw*i),this.round=H(this.round,s.round*j(-.27,.33,o)*j(1.38,.59,o)),this.stretch=H(this.stretch,s.spread*i),a>.06&&(this.stretch=-a),this.beat=H(this.beat,s.swing*z(E*C((o+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const r=e-s.start-s.duration;this.gaze=H(this.gaze,j(-.093,.081,r)*j(.38,.16,r)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=H(this.blink,j(-.01,.049,r)*j(.198,.069,r)))}}this.jaw*=1+_(0,this.stretch),this.stretch=-this.stretch}}function Zu(n,e,t,s,o,i){const{b:a,mat:r}=n,l=r.uniforms,{expression:c,phrase:h,beat:d,gaze:p}=t,u=c==="grief"?1:0,f=c==="surprise"?1:0,b=c==="warm"?1:0,g=c==="resolve"?1:0,m=c==="urgent"?1:0,v=c==="concern"?1:0,w=j(.01,f?.143:.36,s),k=w*(.57+.43*h)*(e?1:.56),y=u*j(.13,.61,s)*(1-.46*h),S=e?p:0,M=f*j(1.24,.35,s)*w,q=b*(.71+.29*z(1.5*s)),F=l.uFace.value,L=l.uFocus.value,A=e?o:0;l.uSpeak.value=A,F.x=k*(.58*q-.41*u-.21*v-.42*m-.16*g),F.y=e?t.round:0,F.z=k*(.37*m-.32*g-.19*q-.18*u+.26*v)+.91*M,F.w=e?t.stretch:.13*(v+u)*k;const R=t.breath*(.25+.54*f+.21*u),V=C(y+.31*S+.14*v*k),D=e?d*.027+t.breath*.023:0,U=.013*z(n.animTime*2.13)+.024*z(1.36*s+.4);a.body.rotation.x+=.061*M-.066*y-.064*m*k+.022*R,a.body.rotation.y+=U*k,a.neck.rotation.x+=.046*M-.056*V-D*.38,a.head.rotation.x+=.053*M-.082*V-.028*g*k-D*.64,a.head.rotation.z+=k*(.055*(q+v)-.042*u)+U*.54,a.head.rotation.y+=.044*S-.021*f*k,L.y=C(i*.019-.009*V+.0034*M,-.009,.009),L.x=C(.011*n.look-.005*S+.0028*Math.tanh(9*z(2.51*s+.3)),-.012,.012);const Q=e?t.blink:j(.24,.301,s)*j(.43,.33,s)*(.89*u+.8*v);l.uBlink.value=H(l.uBlink.value,Q);const K=e?j(.173,.768,s)*j(2.768,1.25,s)*(.821+.104*z(5*s)):0,I=u+v*.36,B=K*(.64+.43*b+.68*f),W=K*(g+m),X=K*I;a.upperL.rotation.x+=.34*B+.398*W+.187*X,a.upperL.rotation.z-=.107*B+.114*W,a.foreL.rotation.x+=.92*B+.63*W+1.27*X,a.foreL.rotation.y+=.26*B+.223*W+.168*X,a.handL.rotation.z-=.632*B,a.handL.rotation.y+=.544*W-.64*B,l.uGrasp.value.y=C(l.uGrasp.value.y+.32*X-.161*B)}const e0=x(),Wn=x(),vc=x(),Nn=x(),Qn=x();function yc(n,e){return e.copy(n.pos).addScaledVector(Ju,n.model.scale.y*(n.role==="elder"?1.614:1.641))}const Ju=x(0,1,0);function xc(n){n.mat.uniforms.uSpeak.value=0,n.mat.uniforms.uFace.value.set(0,0,0,0),n.tilt=0,n.look=0}class ef{direction=x();offset=x();timer=0;jaw=0;line=new _u;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){xc(e.actor),this.partner&&xc(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:a}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(z(t.yaw),0,-T(t.yaw)),i.normalize();const r=e.r.cam.aspect,l=Me(s.pos,t.pos),c=C(l*1.063,1.33,2.487)+(o?.206:0);yc(t,e0);const h=t===e.actor?-1:1;vc.set(-i.z*h,0,i.x*h);let d=-1e5,p=o?1:this.half;const u=C(Oe(.66,l),.32,.749);for(const f of[p,-p])for(const b of[u,u+.24,u+.53,.926,1.211]){Wn.copy(i).multiplyScalar(T(b)).addScaledVector(vc,f*z(b)).normalize();const g=e.world.c.cameraDistance(e0,Wn,c),m=2.1*_(1,g/c)-O(b-u)*.68-(f===p?0:.47);m<=d||(d=m,this.half=f,this.span=g,a.copy(Wn))}this.height=(o?1.287:t===e.actor?.91:1.012)*H(1,_(1.58,1.15/r)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:a}=e,r=e.talking,l=o.get(r.who);if(!l?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=l;const[c,h,d]=r.lines[e.line],p=c==="林洛"?s:l,u=p===s?l:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(h,d));const f=this.timer+=t,b=Oe(l.pos.x-s.pos.x,s.pos.z-l.pos.z);s.yaw=Is(s.yaw,b,13,t),s.look=.036*z(e.time*.93),this.line.sample(f),this.jaw=he(this.jaw,this.line.jaw,34,t);const g=.019*this.line.beat+.053*z(E*j(0,.37,f))+.017*this.jaw,m=l.pos.y-s.pos.y+(l.model.scale.y-1)*1.61;s.tilt=C(Oe(m,H(1,Me(s.pos,l.pos))),-.254,.267)*.86-(p===s?g:0),s.action("idle",0),s.pose(t),l.b.head.rotation.x-=p===l?g:-s.tilt*.56,l.b.head.rotation.z+=.014*z(f*1.67);for(const F of[s,l])Zu(F,F===p,this.line,f,this.jaw,F===s?s.tilt:-s.tilt);this.focus!==p&&this.select(e,p,u),yc(p,e0);const v=this.span,w=v*(1-.055*j(0,6,e.sceneTime)),k=this.height,y=a.cam,S=y.aspect,M=C((S-.55)/1.16);Nn.copy(e0).addScaledVector(this.offset,w),Nn.y+=C(this.tilt,-.19,.22)+.014*z(e.time*.83),Qn.copy(e0).addScaledVector(this.direction,.166*M+.012),Qn.y-=k*(S<1?.194:.173),y.position.copy(Nn),y.fov=C(360/E*Math.atan(k/(2*v)),23,72),y.updateProjectionMatrix(),y.lookAt(Qn),y.updateMatrixWorld();const q=e0.applyMatrix4(y.matrixWorldInverse);a.displayPass.uniforms.lens.value.set(-q.z-.054,.97),a.uniforms.uPlayer.value.copy(s.pos),a.uniforms.uLantern.value.copy(s.pos),a.uniforms.uLantern.value.y+=.84}}const wc=n=>(n+24)%24,tf=(n,e)=>O(Qe(n-e));class sf{constructor(e){this.r=e;const t=this.world=new I3(e),s=this.actor=new pi(e,e.root,"hero","林洛"),o=this.input=new hp(e.gl.domElement),i=this.camera=new Wl(e,s,t.land),a=this.events;this.ride=new Ku(e),this.people=new vp(e,t,a),this.markers=new jp(e,t),this.battle=new Rp(e,e.root,s,t.land,o,i,this.s,this.prefs,a),this.hud=new Bp(e,o,this.battle,this.prefs,a),this.fx=new nu(this),this.ui=new Hu(this),this.audio=new du(this),a.onSignal=r=>{this.fx.signal(r),this.audio.signal(r)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=r=>this.key(r),a.onDeath=()=>this.lost(),a.onBoss=()=>{this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},a.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;dialogue=new ef;ride;world;actor;camera;input;events=new qp;people;markers;s=ga();saved=pp();prefs=up();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=Ne.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return c2(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*$n),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutPos=x();cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,_l(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=Ne[e]||Ne.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;$l(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="talk"&&e!=="talk"&&this.dialogue.end(this),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+Ys.length)%Ys.length,s=Ys[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=ga();o.seen=Ke.map(i=>i.id),o.cleared=Ur.map(i=>i.id),o.opened=ls.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):ga();this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&this.events.tip("重返 · "+(this.zone==="under"?"地下暗河":Bo(this.position.x,this.position.z).name))}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,a=this.battle;let r=e.x,l=e.z;(!o.limit(r,l)||o.blocked(r,l,o.support(r,l)+.16,.241,1.46))&&(r=e.zone==="surface"?-1.5:0,l=e.zone==="surface"?9:5.72),this.camera.collision=a.c=o,a.zone=e.zone,i.floor=o.sole,i.yaw=t,i.pos.set(r,o.support(r,l),l),i.stepLift=[0,0],this.s.loc={x:r,z:l,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&Me(i.pos,this.s.pin)<3.55&&(this.s.pin=null),a.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode!=="travel"){if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(){this.sceneTime>.388&&this.transitioning&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),this.sceneTime>=1.11&&(this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=Ne[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=St(e),e.mp=$t(e),e.doses=W0(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||be(e,t)),this.battle.energy=$s(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=wc(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=ni(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=St(e),e.mp=$t(e),this.battle.energy=$s(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=Il(t,e);if(!(e==="river"&&!be(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=ii(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!be(this.s,"riverSword")||(this.s.weapon=e,this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(dt(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=Ft.find(i=>i.token===e.id);e.id==="valleyBox"?(dt(t.flags,"cup"),t.doses=W0(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;dt(t.flags,e.id);const s=La(t);this.events.cue("crystal",x(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&Me(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(dt(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",x(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=Gp(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=La(s)>=3?2:1,s.target="main",s.pin=null,dt(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=_(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!be(s,"salve")&&s.herbs>=3?(s.herbs-=3,dt(s.flags,"salve"),s.xp+=57,s.doses=W0(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(dt(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&be(s,"answer")&&!be(s,"letterDone")?(dt(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(dt(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(dt(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(dt(s.flags,"record"),be(s,"riverSword")||(s.target="spring")),t==="memory"&&!be(s,"ember")&&(dt(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(Ne.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&Me(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:x(e.souls.x,0,e.souls.z)};let a,r=1/0;for(const l of ls){if(l.zone!==this.zone||!ui(e,l)||l.kind==="chest"&&e.opened.includes(l.id)||i&&l.kind!=="herb"&&l.kind!=="ore")continue;const c=Me(s,l);if(c>l.range||O(this.world.c.support(l.x,l.z)-s.y)>1.86)continue;const h=tf(Oe(l.x-s.x,s.z-l.z),this.camera.yaw);let d=c+h*.41;if(l.kind==="person"&&l.id==="father"&&e.chapter<=2&&(d-=.84),l.kind==="forge"&&e.chapter>=4&&(d-=.39),l.kind==="seal"&&e.cleared.includes(l.id)&&(d-=.73),l.kind==="ember"&&be(e,"ember")&&(d+=1.42),d>=r)continue;let p=l.name;l.kind==="person"&&(p="交谈 · "+l.name),l.kind==="circle"&&(p=(e.circles.includes(l.id)?"打坐":"点亮")+" · "+l.name+"归元阵"),l.kind==="eye"&&(p="修炼 · 灵泉之眼"),l.kind==="chest"&&(p="打开 · "+l.name),(l.kind==="herb"||l.kind==="ore")&&(p="采集 · "+l.name),l.kind==="well"&&(p="沿古井下到暗河"),l.kind==="seal"&&(p="净化 · "+l.name),l.kind==="forge"&&(p="淬炼兵器"),l.kind==="ember"&&(p="拾起旧火钳"),l.kind==="blade"&&(p="取剑 · 照水"),(l.kind==="monument"||l.kind==="tablet")&&(p="查看 · "+l.name),a={id:l.id,label:p,at:x(l.x,s.y,l.z)},r=d}return a}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=Ne[e.id];if(t)switch(t.kind){case"well":this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),dt(this.s.flags,"under"),be(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null,this.events.tip("井底回声","水流最深处，有一线若隐若现的剑光。",!0)});break;case"rope":this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}dt(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=Bo(s.x,s.z);if((o.id==="square"||o.id==="well"||Me(s,o)<o.r||o.id==="bridge"&&ot(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){dt(t.seen,o.id),t.xp+=12;const a=t.seen.length===Ke.length;a&&(t.xp+=128,t.copper+=100,dt(t.flags,"atlas")),this.events.tip(a?"山川志 · 十三景齐集":"初至 · "+o.name,a?"踏遍石井村　·　修为 +140　·　铜钱 +100":"山川志 "+t.seen.length+" / 13　·　修为 +12",a),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&Me(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.cutPos.set(1.23,37.31,-104),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.setMode("intro")}endScene(){const e=this.people.get("father");e.model.visible=!1,e.pos.set(Ne.father.x,12,Ne.father.z),e.action("idle",0),this.camera.reset(-.66,-.09),this.land({x:1.49,z:-103.6,zone:"surface"},-2.45,!0),this.speak("ashes")}renderScene(e){const{r:t,actor:s,camera:o,sceneTime:i}=this,a=this.people.get("father"),r=this.battle.all.find(d=>d.boss).a,l=j(0,1.47,i),c=j(1.38,3.26,i),h=1.22;a.model.visible=!0,a.pos.set(P(-2.57,h,l),37.32,-104.36),a.yaw=P(E/2,.18,l),a.speed=3.42*(1-l),a.action(i>1.36?"death":"idle",c),a.pose(e),s.action(i>1.27?"break":"idle",.39*j(1.27,2.81,i)),s.pose(e),r.model.visible=i<2.39,r.pos.set(.94,37.31,-106.12),r.yaw=E,r.opacity=1-j(1.41,2.28,i),r.action("lunge",j(.5,2.31,i)),r.pose(e),i>=1.37&&i-e<1.37&&(this.events.cue("impact",x(1.25,38.42,-104.57),2.6),this.sound("clash")),t.cam.position.set(4.08+.48*c,38.69-.41*c,-102.02-.7*c),t.cam.lookAt(1.12,38.37-.49*c,-104.411),t.cam.updateMatrixWorld(),i>4.29&&(r.model.visible=!1,this.endScene())}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*z(s*.071));const i=o.pos,a=.741+.037*z(s*.12),r=-1.47*_(1,t.cam.aspect/1.53),l=z(a),c=T(a),h=3.48+.278*z(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const p=i.x+c*r,u=i.z+l*r;d.position.set(p-l*h,i.y+1.649+.053*z(s*.31),u+c*h),d.lookAt(p+l*14,i.y+2.22,u-c*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const f of this.markers.entries)f.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:a}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),Me(s.pos,Ys[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const r of["realm","arts","gear","settings"])if(t.hit(r)){this.openTab(r);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const r=Pa(i);r&&!o.threatened&&(a.yaw=Oe(r.x-s.pos.x,s.pos.z-r.z),a.pitch=-.057),r||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(a.look(t,!!o.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=wc(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?_(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=C(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const l of this.markers.entries)l.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const a=s.shelter,r=s.cam.position;a.begin(),a.feet(this.actor,r);for(const l of this.battle.all)l.active&&a.feet(l.a,r);if(this.zone==="surface")for(const l of this.people.all)a.feet(l.a,r);s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),a=ca[e]||Ne[e]||Ca[e],r=t??(i?0:a.x),l=s??(i?Number(e.slice(4)||5.6):a.z),c=i?"under":ca[e]?"surface":Ne[e]?.zone||Ca[e]?.zone||"surface",h=o??(ca[e]?.look??0)*E/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:r,z:l,zone:c},h)}}const kc=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],of=n=>new Promise((e,t)=>{new Mc().load(di("media/"+n+".webp"),s=>{s.colorSpace=n.endsWith(".nor")?Yn:Mr,s.wrapS=s.wrapT=hi,s.anisotropy=n.includes("leaf")||n==="flower"||n==="grove"?2:4,n==="sky"&&(s.wrapT=Kn),n==="canopy"&&(s.wrapS=s.wrapT=Kn,s.colorSpace=Yn,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+n)))});async function af(n){const e=[...kc,...kc.map(a=>a+".nor"),"leaf","grove","flower","sky","faces","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const a=o.shift();s[a]=await of(a),n(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const ia=n=>{const e=new K0(n,n,Y0);return e.format=Ph,e.compareFunction=Fc,e.magFilter=e.minFilter=g0,new go(n,n,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1})},zc=n=>new Va(-n,n,n,-n,.1,670),se=n=>({value:n});class nf{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new Tc({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const r={type:this.gl.extensions.has("EXT_color_buffer_float")?Ah:Lh,generateMipmaps:!1};this.sceneTarget=new go(4,4,{...r,depthTexture:new K0(4,4,Y0)}),this.waterTarget=new go(4,4,{...r,depthTexture:new K0(4,4,Y0)}),this.resolvePass=new Te({uniforms:{src:se(this.sceneTarget.texture),depth:se(this.sceneTarget.depthTexture)},vertexShader:xi,depthTest:!0,depthWrite:!0,depthFunc:Ch,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new go(4,4,{...r,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new M2(this.root,i,r.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,uSkyField:se(o),uProbeStrength:se(o?1:0),uScene:se(this.sceneTarget.texture),uSceneDepth:se(this.sceneTarget.depthTexture),uVP:se(new rs),uClip:se(new Ht(this.cam.near,this.cam.far)),uScreen:se(new Ht(1,1)),uWakes:se(Array.from({length:7},()=>new Xs(0,0,-30,0))),uTime:se(0),uDay:se(1),uRain:se(0),uSun:se(1),uCave:se(0),uQuality:se(2),uLight:se(x(-.63,.79,.35).normalize()),uSky:se(x(.062,.28,.66)),uHorizon:se(x(.73,.86,1)),uLampGrid:se(null),uEvening:se(0),uClouds:se(t.sky),uDirect:se(x(1.6,1.44,1.15)),uAmbient:se(x(.45,.49,.55)),uPlayer:se(x()),uFlame:se(x(12.2,13.5,-10.8)),uAura:se(x()),uLantern:se(x()),uFlash:se(0),uMagic:se(x()),uFarMap:se(this.far.depthTexture),uCloseMap:se(this.close.depthTexture),uFarProj:se(new rs),uCloseProj:se(new rs),uTexel:se(new Ht),tLeaf:se(t.leaf),tGrove:se(t.grove),tFlower:se(t.flower)},this.plantDepth=a2(this),this.leafDepth=new Te({uniforms:this.uniforms,vertexColors:!0,side:ct,colorWrite:!1,vertexShader:Zr,fragmentShader:Lc+"void main(){if(readLeaf().a<.43)discard;gl_FragColor=vec4(1.);}"}),this.bloomPass=new Te({uniforms:{inputTex:se(null),axis:se(new Ht),threshold:se(.8)},depthTest:!1,depthWrite:!1,vertexShader:xi,fragmentShader:Nh}),this.airPass=new Te({uniforms:{...this.uniforms,eye:se(x()),worldRay:se(new rs),depthTex:se(this.sceneTarget.depthTexture)},vertexShader:xi,fragmentShader:Kh,depthTest:!1,depthWrite:!1}),this.displayPass=new Te({uniforms:{lens:se(new Ht),airTex:se(this.airTarget.texture),airCell:se(new Ht),airEnabled:se(1),inputTex:se(this.sceneTarget.texture),depthTex:se(this.sceneTarget.depthTexture),bloomTex:se(this.bloomB.texture),pixel:se(new Ht),clipRange:se(new Ht(this.cam.near,this.cam.far)),sunUV:se(x()),intensity:se(1),bloomAmount:se(.11),vignette:se(1),damage:se(0),quality:se(2),exposure:se(.96),cave:se(0)},vertexShader:xi,fragmentShader:Qh,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new Eh;root=new aa;water=new aa;effects=new aa;resolvePass;waterTarget;cam=new qr(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new Te({colorWrite:!1,side:ct,vertexShader:X0,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});plantDepth;leafDepth=new Te;closeCam=zc(29);farCam=zc(224);far=ia(4096);close=ia(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=x();atmosphere=1;sceneTarget;airTarget;airPass;bloomA;bloomB;blitCamera=new Va(-1,1,1,-1,0,1);quad=new Ut(new eo(2,2),new Te);bloomPass;displayPass;stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e];if(t!==this.far.width||s!==this.close.width){this.far.dispose(),this.close.dispose(),this.far=ia(t),this.close=ia(s),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const o=this.gl.getRenderTarget();for(const i of[this.far,this.close])this.gl.setRenderTarget(i),this.gl.clear();this.gl.setRenderTarget(o)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),a=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(a,r,!1),this.sceneTarget.setSize(a,r),this.waterTarget.setSize(a,r),this.uniforms.uScreen.value.set(a,r);const l=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(a/l)),Math.max(1,Math.floor(r/l)));const c=this.quality>2?3:l;this.airTarget.setSize(Math.max(1,Math.ceil(a/c)),Math.max(1,Math.ceil(r/c))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/a,1/r)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:a=1,normal:r=.72,scale:l=1,gray:c=0,tri:h=0,gloss:d=.1,emission:p=0}=t,u={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7},f=new Te({name:e,vertexColors:!0,side:ct,vertexShader:X0,fragmentShader:Gh,uniforms:{...this.uniforms,uAge:se(u[e]||0),uBase:se(o?this.maps[o]:null),uDetail:se(o?this.maps[o+".nor"]:null),uTint:se(new Jt(i).multiplyScalar(a)),uNormalAmp:se(r),uTiling:se(o?l:0),uGray:se(c),uTri:se(h),uGloss:se(d),uEmission:se(p)}});return this.mats.set(e,f),f}leaves(){return new Te({name:"Canopy",vertexShader:Zr,fragmentShader:Wh,side:ct,vertexColors:!0,uniforms:this.uniforms})}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=se(this.maps[s]),e["n"+t]=se(this.maps[s+".nor"])}return new Te({name:"Mountain floor",vertexShader:Oh,fragmentShader:Uh,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:a,key:r,climate:l}=this.air.light,c=t?0:l.y,h=l.z;s.uDay.value=c,s.uSun.value=t?0:j(-.03,.13,l.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-j(-.015,.26,l.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(x(.21,.26,.329),o.shade).multiply(a),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(x(.388,.471,.565),o.shade).multiply(a),s.uAmbient.value.set(.401,.458,.554).multiply(a),s.uDirect.value.set(2.85,2.339,1.84).multiply(r),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,a=this.uniforms.uLight.value;e.position.copy(a).multiplyScalar(310),e.lookAt(0,0,0);const r=2*e.right/t.width,l=s.clone().applyQuaternion(e.quaternion.clone().invert());l.x=Math.round(l.x/r)*r,l.y=Math.round(l.y/r)*r,l.applyQuaternion(e.quaternion),e.position.add(l),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setRenderTarget(t),i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(2),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,a=this.uniforms;this.frame++,a.uTime.value=e,this.air.sky.visible=a.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const r=i.getWorldDirection(x());if(!a.uCave.value&&(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,a.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,x(0,26,-33),a.uFarProj.value),this.farDirty=!1,this.lastLight.copy(a.uLight.value)),this.quality>0)){const b=i.position.clone().addScaledVector(r,14);this.shadows(this.closeCam,this.close,b,a.uCloseProj.value)}const l=o.info.render.calls;o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),a.uCave.value||this.air.composite(o,i,this.sceneTarget);const c=this.displayPass.uniforms,h=this.bloomPass.uniforms,d=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;d===this.waterTarget&&(o.setRenderTarget(d),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),a.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),c.inputTex.value=d.texture;const p=this.quality>0;if(c.airEnabled.value=p&&a.uSun.value>.05?1:0,c.airEnabled.value){const b=this.airPass.uniforms;b.depthTex.value=d.depthTexture,b.eye.value.copy(i.position),b.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}p&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),h.inputTex.value=d.texture,h.axis.value.set(1.55/this.bloomA.width,0),h.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),h.inputTex.value=this.bloomA.texture,h.axis.value.set(0,1.55/this.bloomB.height),h.threshold.value=0,o.render(this.quad,this.blitCamera)),c.bloomAmount.value=p?.094*this.glow:0,c.vignette.value=this.vignette,c.quality.value=this.quality,c.damage.value=s,c.exposure.value=this.atmosphere*P(1.35,.91,a.uDay.value),c.depthTex.value=d.depthTexture;const u=a.uLight.value,f=u.clone().multiplyScalar(300).add(i.position).project(i);c.sunUV.value.set(f.x*.5+.5,f.y*.5+.5,r.dot(u)),c.intensity.value=p?a.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-l,this.stat.faces=o.info.render.triangles}}async function rf(){const n=ne("#load");let e=0,t=0,s=0,o=0;function i(){const g=e*.47+t*.28+s*.12+o*.13;ne("#percent").textContent=Math.round(g*100)+"%",ne("#progress-fill").style.transform="scaleX("+g+")"}const[a,r,l,c]=await Promise.all([af(g=>{e=g,i()}),s2(g=>{t=g,i()}),Hh().then(g=>(s=1,i(),g)),Promise.all([$h(),Dh()]).then(([g])=>(o=1,i(),g))]),h=ne("#world"),d=new nf(h,a,r,l,c),p=new sf(d);let u=performance.now(),f=u;const b=g=>{const m=p.prefs.fps;if(m&&g+.66<f){requestAnimationFrame(b);return}f=m?Math.max(g-1e3/m*.85,f)+1e3/m:g;const v=Math.max(1e-4,(g-u)/1e3);u=g,p.frame(v),requestAnimationFrame(b)};h.addEventListener("webglcontextlost",g=>{g.preventDefault(),p.mode==="play"&&p.pause(),n.hidden=!1,n.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),p.frame(.001),n.hidden=!0,requestAnimationFrame(b)}rf().catch(n=>{const e=ne("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',ne("p",e).textContent="请使用支持 WebGL 2 的现代浏览器。"+String(n.message),console.error(n)});
