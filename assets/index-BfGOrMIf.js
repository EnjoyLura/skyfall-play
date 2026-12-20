import{m as G,c as R,f as be,V as y,n as xe,s as j,r as ae,a as ht,b as z,d as T,T as B,P as E,e as P,h as J,g as _,i as Lo,j as Ke,k as W,l as ta,o as dt,p as Ue,q as io,t as he,u as ws,v as je}from"./anatomy-uRnmHZId.js";import{O as va,W as ao,D as G0,R as Z0,U as O0,a as no,b as Pt,c as er,d as Z1,L as f0,C as zn,S as qe,P as Ws,I as J0,e as Vs,f as ya,M as Dt,B as us,V as Ie,g as Kt,Q as at,G as Ps,E as B0,F as ro,T as J1,h as tr,N as Sn,i as ei,j as xs,k as ot,l as rs,m as Oo,n as Ms,o as xa,p as Pl,q as ec,r as Rl,s as fo,t as tc,u as Sr,v as sr,w as Dl,x as El,y as Hl,z as Gl,A as Ol,H as Bl,J as Vl,K as Ul,X as Wl,Y as Nl,Z as Mr,_ as Ql,$ as Yl,a0 as Il,a1 as or,a2 as Kl,a3 as Xl,a4 as Vi,a5 as sc,a6 as oc,a7 as $l,a8 as _l,a9 as Zl,aa as Jl}from"./engine-DM65bOWs.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();const Ta=globalThis.SKYFALL;function ti(n){const e=Ta?.files?.[n];return e||"./"+n+(Ta?"?v="+Ta.revision:"")}let Mn;function eh(n){if(n.length!==704**2)throw Error("山林轮廓数据不完整");Mn=n}async function th(){const n=await fetch(ti("objects/canopy.bin"));if(!n.ok)throw Error("山林轮廓加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip"));eh(new Uint16Array(await new Response(e).arrayBuffer()))}function Rs(n,e,t=1.7){if(!Mn)return-24;const s=R(be((n+176-t)*2),0,703),o=R(be((n+176+t)*2),0,703),a=R(be((e+208-t)*2),0,703),i=R(be((e+208+t)*2),0,703);let r=0;for(let c=a;c<=i;c++)for(let l=s;l<=o;l++)r=G(r,Mn[l+c*704]);return r*.1-24}const ic=`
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
`,ir=`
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
`,o0=20;class sh{camera=new va(-48,48,48,-48,.1,400.1);origin=y();target=new ao(1536,1536,{format:Z0,depthTexture:new G0(1536,1536,O0)});track=0;prints=Array.from({length:o0},()=>new no);marks=Array.from({length:o0},()=>new Pt(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;uniforms={uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{t.layers.isEnabled(1)&&t.layers.enable(4)})}begin(){this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%o0}clear(){for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:a,z:i}=e.cam.position,r=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((u,f)=>{l-u.x<17&&(c=f+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||r.z&&Math.abs(a-r.x)<22&&Math.abs(i-r.y)<22)return;const h=[1024,1536,2048,2048][R(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,r.set(Math.round(a/16)*16,Math.round(i/16)*16,1/96);const d=this.camera;d.position.set(r.x,320,r.y),d.lookAt(r.x,0,r.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const oh=`
uniform vec4 uSteps[${o0}];
uniform vec2 uHeel[${o0}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${o0};i++){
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
`,jr=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],li=240,qr=jr[0].layers+jr[1].layers;async function ih(){const n=await fetch(ti("objects/skylight.bin"));if(!n.ok)throw Error("天光数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==li*li*qr*4)throw Error("天光数据不完整");const s=new er(t,li,li,qr);return s.name="石井村 · 天空遮蔽",s.format=Z1,s.magFilter=s.minFilter=f0,s.wrapS=s.wrapT=s.wrapR=zn,s.generateMipmaps=!1,s.needsUpdate=!0,s}const ah=`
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
`,gt=`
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
`,Ns=ah+ir+oh+`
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
`,V0=`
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
`,nh=gt+Ns+`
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
`,rh=`
attribute vec4 mask;
varying vec4 vWeights;
`+V0.replace("vUv=uv;","vUv=uv; vWeights=mask;"),ch=gt+Ns+`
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
`,Tr=`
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
`,ac=`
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
`,lh=gt+Ns+ac+`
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
`,hi=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,hh=`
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
`,dh=`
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
`,uh=`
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
`,fh=gt+`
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
`,ph=gt+ic+`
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
`;function mh(n,e,t){const s={value:518},o=new qe({name:"松岭 · 远林",vertexShader:fh,fragmentShader:ph,uniforms:{...n.uniforms,reach:s,uAtlas:{value:n.maps.canopy},skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight}}),a=new Ws,i=ae(82457),r=102.4,c=4/7.5,l=[];for(let d=0;d<12;d++)for(let u=0;u<12;u++){const f=(u-5.5)*r,p=(d-5.5)*r;if(Math.max(Math.abs(f),Math.abs(p))<107||Math.hypot(f,p)>695)continue;const g=[],b=[];let m=360,v=-20;for(let x=0;x<2800;x++){const S=u*192+3+Math.floor(i()*186),M=d*192+3+Math.floor(i()*186),q=(S-1152)*c,F=(M-1152)*c;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const C=S+M*2304,L=t[C]/7.5;if(L>151||L<4)continue;const A=(t[C-2]-t[C+2])/16,D=(t[C-4608]-t[C+4608])/16,H=Math.sqrt(A*A+D*D);if(H>1.94)continue;const V=ht(.046*q,.041*F),Q=ht(.015*q,.013*F),I=R(.79+Q*.46+.72*V)*j(1.9,.53,H)*j(149,97,L);if(i()>I)continue;const N=.52*xe(q*.023,F*.037)+.35*i()+.006*L,O=N>.64?1:N>.25?3:N<-.28&&L<60?2:N<.01?4:0,Y=(O===1?7.6:O===3?6.6:O===2?4.5:6.1)*(.57+.22*V+.69*i())*j(1.92,.12,H)+1.51,se=R(.31+.28*i()+.31*Q+.23*xe(q*.16,F*.13));g.push(q,L-.35-.59*H,F-32,Y),b.push(i(),R(.71+.38*A+.12*D,.5,1),3*O+Math.floor(i()*3),se),m=Math.min(m,L),v=Math.max(v,L+Y)}if(!b.length)continue;const w=new J0;for(const x of["position","uv"])w.setAttribute(x,a.getAttribute(x));w.setIndex(a.index),w.setAttribute("root",new Vs(new Float32Array(g),4)),w.setAttribute("variant",new Vs(new Float32Array(b),4)),w.instanceCount=g.length/4,w.boundingSphere=new ya(y(f,(v+m)*.5,p-32),Math.hypot(r*.73+9,(v-m)*.5+3));const k=new Dt(w,o);k.name="石井村 · 远林",k.renderOrder=9,e.add(k),l.push(w)}let h=-1;return()=>{if(h!==n.quality){h=n.quality,s.value=h===0?343:h===1?441:572;for(const d of l)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function bh(){const n=await fetch(ti("objects/highlands.bin"));if(!n.ok)throw Error("群山数据加载失败");const e=n.body.pipeThrough(new DecompressionStream("deflate")),t=new Uint8Array(await new Response(e).arrayBuffer()),s=2304,o=s*s;if(t.length!==o*2)throw Error("群山数据不完整");const a=new Float32Array(o);for(let i=0;i<o;){let r=0;for(let c=0;c<s;c++,i++){const l=t[i]+(t[i+o]<<8);r=r+(l>>1^-(l&1))&65535,a[i]=r*.05}}return a}const gh=`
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
`,vh=gt+ic+`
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
`;function yh(n,e){const t=new qe({name:"雪岭 · 远山",vertexShader:gh,fragmentShader:vh,uniforms:{...n.uniforms,skyFill:n.air.light.uniforms.skyFill,keyLight:n.air.light.uniforms.keyLight,schist:{value:n.maps.schist},schistN:{value:n.maps["schist.nor"]},scree:{value:n.maps.feldspar},screeN:{value:n.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,a=[32,48,64,96].map(d=>{const u=new Ws(o,o,d,d);return u.rotateX(-Math.PI/2),u}),i=[],r=n.air.source.image.data,c=2304/s;for(let d=0;d<s;d++)for(let u=0;u<s;u++){const f=(u+.5-s*.5)*o,p=(d+.5-s*.5)*o;if(Math.max(Math.abs(f),Math.abs(p))+o*.5<168)continue;let g=360,b=-2;for(let w=0;w<c;w+=2)for(let k=0;k<c;k+=2){const x=r[(d*c+w)*2304+u*c+k]/7.5;g=Math.min(g,x),b=Math.max(b,x)}const m=a.map(w=>{const k=new us;return k.setAttribute("position",w.getAttribute("position")),k.setIndex(w.index),k.boundingSphere=new ya(new Ie(0,(b+g)*.5,0),Math.hypot(o*.71,12+(b-g)*.5)),k}),v=new Dt(m[3],t);v.position.set(f,0,p-32),v.renderOrder=8,v.name="石井村 · 雪岭",v.userData.charts=m,e.add(v),i.push(v)}const l=mh(n,e,r);let h=-1;return()=>{l();const d=n.quality;if(d!==h){h=d;for(const u of i)u.geometry=u.userData.charts[h]}}}var Fa=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?r(e):r(n),a,i=WebAssembly.instantiate(o,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function r(m){for(var v=new Uint8Array(m.length),w=0;w<m.length;++w){var k=m.charCodeAt(w);v[w]=k>96?k-97:k>64?k-39:k+4}for(var x=0,w=0;w<m.length;++w)v[x++]=v[w]<60?s[v[w]]:(v[w]-60)*64+v[++w];return v.buffer.slice(0,x)}function c(m,v,w,k,x,S,M){var q=m.exports.sbrk,F=k+3&-4,C=q(F*x),L=q(S.length),A=new Uint8Array(m.exports.memory.buffer);A.set(S,L);var D=v(C,k,x,L,S.length);if(D==0&&M&&M(C,F,x),w.set(A.subarray(C,C+k*x)),q(C-q(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(w){var k=w.data;v.pending-=k.count,v.requests[k.id][k.action](k.value),delete v.requests[k.id]},v}function p(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),w=new Blob([v],{type:"text/javascript"}),k=URL.createObjectURL(w),x=d.length;x<m;++x)d[x]=f(k);for(var x=m;x<d.length;++x)d[x].object.postMessage({});d.length=m,URL.revokeObjectURL(k)}function g(m,v,w,k,x){for(var S=d[0],M=1;M<d.length;++M)d[M].pending<S.pending&&(S=d[M]);return new Promise(function(q,F){var C=new Uint8Array(w),L=++u;S.pending+=m,S.requests[L]={resolve:q,reject:F},S.object.postMessage({id:L,count:m,size:v,source:C,mode:k,filter:x},[C.buffer])})}function b(m){var v=m.data;if(!v.id)return self.close();self.ready.then(function(w){try{var k=new Uint8Array(v.count*v.size);c(w,w.exports[v.mode],k,v.count,v.size,v.source,w.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:k},[k.buffer])}catch(x){self.postMessage({id:v.id,count:v.count,action:"reject",value:x})}})}return{ready:i,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,v,w,k,x){c(a,a.exports.meshopt_decodeVertexBuffer,m,v,w,k,a.exports[l[x]])},decodeIndexBuffer:function(m,v,w,k){c(a,a.exports.meshopt_decodeIndexBuffer,m,v,w,k)},decodeIndexSequence:function(m,v,w,k){c(a,a.exports.meshopt_decodeIndexSequence,m,v,w,k)},decodeGltfBuffer:function(m,v,w,k,x,S){c(a,a.exports[h[x]],m,v,w,k,a.exports[l[S]])},decodeGltfBufferAsync:function(m,v,w,k,x){return d.length>0?g(m,v,w,h[k],l[x]):i.then(function(){var S=new Uint8Array(m*v);return c(a,a.exports[h[k]],S,m,v,w,a.exports[l[x]]),S})}}})();const jn={plain:{gloss:.038},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{emission:.339},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function nc(n,e){if(!jn[e])throw new Error("Unknown material "+e);return n.material(e,jn[e])}const $=(n=0,e=0,t=0)=>new at().setFromEuler(new B0(n,e,t,"YXZ")),h0=(n=0)=>typeof n=="number"?new at().setFromAxisAngle(y(0,1,0),n):n instanceof B0?new at().setFromEuler(n):n,xh=new Kt;function K(n=16777215,e=1){return new Kt(n).multiplyScalar(e)}function Je(n,e){return new ro(n,e)}class js{p=[];c=[];uv=[];idx=[];vertex(e,t,s,o,a,i=16777215,r=1){const c=xh.set(i);return this.c.push(c.r*r,c.g*r,c.b*r),this.uv.push(o,a),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new us;return e.setAttribute("position",Je(this.p,3)),e.setAttribute("uv",Je(this.uv,2)),e.setAttribute("color",Je(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function rc(n,e=1){return e&&n.layers.enable(e),n}function Qs(n,e,t,s=1){const o=new Dt(n,e);return rc(o,s),t.add(o),o}const Fr=y(1,0,0),wh=y(0,1,0),Ar=y(0,0,1),di=y(),ui=y();class it{constructor(e=1){this.shadow=e}shadow;at=y();q=$();buckets=new Map;frame(e,t,s,o=0,a=this.shadow){const i=new it(a);return i.at=this.point(e,t,s),i.q=this.q.clone().multiply(h0(o)),i.buckets=this.buckets,i}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new js,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,a,i,r,c=1){return di.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(di.x,di.y,di.z,a,i,r,c)}patch(e,t,s,o,a,i=1,r=1,c,l=!1){const h=this.shape(e),d=h.start;for(let u=0;u<=o;u++)for(let f=0;f<=s;f++){const p=f/s,g=u/o;if(a(p,g,ui),this.push(h,ui.x,ui.y,ui.z,p*i,g*r,t,c?c(p,g):1),f&&u){const b=d+u*(s+1)+f,m=b-s-2;l?h.quad(m,b-1,b,m+1):h.quad(m,m+1,b,b-1)}}}panel(e,t,s,o,a,i=16777215,r=e.distanceTo(t),c=e.distanceTo(o),l=1){const h=this.shape(a),d=h.start;this.push(h,e.x,e.y,e.z,0,0,i,l),this.push(h,t.x,t.y,t.z,r,0,i,l),this.push(h,s.x,s.y,s.z,r,c,i,l),this.push(h,o.x,o.y,o.z,0,c,i,l),h.quad(d,d+1,d+2,d+3)}box(e,t,s,o,a,i,r,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const d=this.shape(r),u=e-o/2,f=e+o/2,p=t-a/2,g=t+a/2,b=s-i/2,m=s+i/2;let v=d.start;const w=(k,x,S,M,q,F=1)=>h.push(d,k,x,S,M,q,c,F);w(u,p,m,0,0,.9),w(f,p,m,o,0,.9),w(f,g,m,o,a),w(u,g,m,0,a),w(f,p,b,0,0,.9),w(u,p,b,o,0,.9),w(u,g,b,o,a),w(f,g,b,0,a),w(f,p,m,0,0,.9),w(f,p,b,i,0,.9),w(f,g,b,i,a),w(f,g,m,0,a),w(u,p,b,0,0,.9),w(u,p,m,i,0,.9),w(u,g,m,i,a),w(u,g,b,0,a),w(u,g,m,0,0),w(f,g,m,o,0),w(f,g,b,o,i),w(u,g,b,0,i),w(u,p,b,0,0,.63),w(f,p,b,o,0,.63),w(f,p,m,o,i,.63),w(u,p,m,0,i,.63);for(let k=0;k<6;k++,v+=4)d.quad(v,v+1,v+2,v+3);return this}beam(e,t,s,o,a,i=16777215){const r=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new at().setFromUnitVectors(wh,c.clone().normalize());this.box(r.x,r.y,r.z,s,c.length(),o,a,i,l)}rod(e,t,s,o,a,i=16777215,r=9,c=!0){const l=this.shape(a),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const u=h.clone().cross(Math.abs(h.z)>.92?Fr:Ar).normalize(),f=h.clone().cross(u),p=l.start;for(let g=0;g<=r;g++){const b=g/r*B,m=T(b),v=z(b),w=u.x*m+f.x*v,k=u.y*m+f.y*v,x=u.z*m+f.z*v;if(this.push(l,e.x+w*s,e.y+k*s,e.z+x*s,b*s,0,i,.88),this.push(l,t.x+w*o,t.y+k*o,t.z+x*o,b*s,d,i),g){const S=p+g*2;l.quad(S-2,S,S+1,S-1)}}if(c)for(let g=0;g<2;g++){const b=g?t:e,m=g?o:s;if(m<=0)continue;const v=l.start;for(let w=0;w<r;w++){const k=w/r*B,x=T(k)*m,S=z(k)*m;this.push(l,b.x+u.x*x+f.x*S,b.y+u.y*x+f.y*S,b.z+u.z*x+f.z*S,x,S,i),w>1&&(g?l.idx.push(v,v+w-1,v+w):l.idx.push(v,v+w,v+w-1))}}}cyl(e,t,s,o,a,i,r=16777215,c=12,l=o,h=!0){this.rod(y(e,t-a/2,s),y(e,t+a/2,s),o,l,i,r,c,h)}ball(e,t,s,o,a,i,r,c=16777215,l=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(r,c,l,Math.max(4,Math.round(l*.63)),(u,f,p)=>{const g=(u-.5)*B,b=(f-.5)*E;p.set(e+o*z(g)*T(b),t+a*z(b),s+i*T(g)*T(b))},B*o,E*a,(u,f)=>.7+.3*f)}loft(e,t,s=16777215,o=20,a,i=[-E,E]){const r=this.shape(t),c=r.start,l=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[u,f,p=f,g=0,b=0]=e[d];d&&(h+=Math.hypot(u-e[d-1][0],f-e[d-1][1]));for(let m=0;m<=o;m++){const v=P(i[0],i[1],m/o),w=y(g+f*z(v),u,b+p*T(v)),k=a?.(w,v,d);if(this.push(r,w.x,w.y,w.z,v*l,h,s,k===void 0?1:k),d&&m){const x=c+d*(o+1)+m,S=x-o-2;r.quad(S,S+1,x,x-1)}}}}ring(e,t,s,o,a,i,r,c=16777215,l=24,h=6){this.patch(r,c,l,h,(d,u,f)=>{const p=B*d,g=u*B;f.set(e+z(p)*(o+T(g)*i),t+z(g)*i,s+T(p)*(a+T(g)*i))},o*B,B*i)}tube(e,t,s,o=16777215,a=6){const i=this.shape(s),r=i.start,c=y();let l=y(),h=y(),d=0;for(let u=0;u<e.length;u++){const f=e[u],p=e[Math.min(e.length-1,u+1)].clone().sub(e[Math.max(0,u-1)]).normalize();u?d+=f.distanceTo(e[u-1]):l.copy(p).cross(Math.abs(p.z)>.95?Fr:Ar).normalize(),h.crossVectors(p,l).normalize(),l.crossVectors(h,p).normalize();const g=typeof t=="number"?t:t[u];for(let b=0;b<=a;b++){const m=b/a*B;if(c.copy(f).addScaledVector(l,T(m)*g).addScaledVector(h,z(m)*g),this.push(i,c.x,c.y,c.z,m*g,d,o),u&&b){const v=r+u*(a+1)+b,w=v-a-2;i.quad(w,w+1,v,v-1)}}}}finish(e,t,s=""){const o=new Ps;o.name=s;for(const{s:a,key:i,shadow:r}of this.buckets.values()){if(a.idx.length===0)continue;const c=Qs(a.geometry(),nc(e,i),o,r);c.name=s+" · "+i,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class cc{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new it,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,a]of this.parts)a.finish(e,t,s+" "+o);this.parts.clear()}}const Cr=async(n,e)=>{const t=URL.createObjectURL(new Blob([n],{type:"image/webp"}));try{const s=await new J1().loadAsync(t);return s.flipY=!1,s.colorSpace=e?tr:Sn,s.anisotropy=e?4:2,s.wrapS=s.wrapT=ei,s}finally{URL.revokeObjectURL(t)}};async function kh(n){const e=await fetch(ti("objects/valley.bin"));if(!e.ok)throw Error("山石与器物资源未能载入");const t=await e.arrayBuffer(),s=new DataView(t);if(s.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const o=s.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,o))),i=([u,f])=>new Uint8Array(t,8+o+u,f),r=[];let c=0;const l=Promise.all(a.materials.map(async({d:u,n:f,mask:p},g)=>{const[b,m]=await Promise.all([Cr(i(u),!0),Cr(i(f),!1)]);r[g]={d:b,n:m,mask:p},n(.1+.88*++c/a.materials.length)}));await Fa.ready;const h=({v:u,i:f,nv:p,ni:g},b,m)=>{const v=new Uint8Array(p*16),w=new Uint16Array(g);Fa.decodeVertexBuffer(v,p,16,i(u)),Fa.decodeIndexBuffer(new Uint8Array(w.buffer),g,2,i(f));const k=new DataView(v.buffer),x=new Float32Array(p*3),S=new Float32Array(p*3),M=new Float32Array(p*2),q=new Float32Array(p*2);for(let C=0;C<p;C++){const L=C*16;for(let A=0;A<3;A++)x[C*3+A]=(k.getUint16(L+A*2,!0)/65535-(A===1?0:.5))*b[A],S[C*3+A]=k.getInt8(L+10+A)/127;q[2*C]=k.getUint16(L+2,!0)/65535,q[2*C+1]=m,M[C*2]=k.getInt16(L+6,!0)/8192,M[C*2+1]=k.getInt16(L+8,!0)/8192}const F=new us;return F.setAttribute("position",new xs(x,3)),F.setAttribute("normal",new xs(S,3)),F.setAttribute("uv",new xs(M,2)),F.setAttribute("age",new xs(q,2)),F.setIndex(new xs(w,1)),F.computeBoundingSphere(),F},d={};await l;for(const[u,f]of Object.entries(a.models))d[u]=f.map(({dims:p,parts:g})=>({dims:y(...p),parts:g.map(({material:b,lods:m})=>({material:r[b],lods:m.map(v=>h(v,p,u==="fern"?1:u==="flower"?2:r[b].mask?3:0))}))}));return n(1),d}const lc=`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+V0.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    w.xz+=.021*breeze*age.x*age.x;
  }
  vPos=w.xyz;`),zh=gt+Ns+`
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
`;function Sh(n,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new qe({name:e,side:ot,vertexShader:lc,fragmentShader:zh,uniforms:{...n.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:n.maps.rock},tRockN:{value:n.maps["rock.nor"]},tMoss:{value:n.maps.moss},uFamily:{value:s}}})}function Mh(n){const e=t=>n.scans[t][0].parts[0].material.d;return new qe({name:"Cutout depth",side:ot,colorWrite:!1,vertexShader:lc,uniforms:{uTime:n.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class jh{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,o=1,a=new Kt(1,1,1),i=0,r=!1){const c=this.r.scans[e],l=c[i%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const d=typeof o=="number"?l.dims.clone().multiplyScalar(o):y(...o),u=d.clone().divide(l.dims),f=h0(s),p=y(0,d.y*.5,0).applyQuaternion(f),g=r?t.clone().sub(p):t.clone(),b=g.clone().add(p),m=.5*d.length(),v=["bank","moss","granite","gneiss","ledge","strata"].includes(e),w=["flower","fern"].includes(e),k=e==="splinter",x=w?6+_(2,m)*10:v?6+_(30,m*5.8):k?6:12+m*4,S=w?14+_(2,m)*19:v?_(370,26+m*21):k?13:30+m*18,M=new rs().compose(g,f,u);if(v&&d.y>.67)for(const q of l.parts)this.sight?.add(q.lods[q.lods.length-1],M);h.slots.push({m:M,t:a,r:m,x:b.x,y:b.y,z:b.z,near:x,far:S})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const a of t.parts){const i=Sh(this.r,e,a.material);a.lods.forEach((r,c)=>{const l=new Oo(r,i,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(Ms),l.setColorAt(0,new Kt),l.instanceColor.setUsage(Ms),l.frustumCulled=!1,l.layers.enable(a.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const a=[.61,.81,1,1.24][t],i=T(.31+Math.atan(Math.tan(e.fov*E/360)*J(1,e.aspect)/e.zoom));for(const{slots:r,views:c}of this.groups.values()){const l=[0,0];for(const h of r){const d=h.x-s.x,u=h.y-s.y,f=h.z-s.z,p=d*d+u*u+f*f,g=h.far*(h.r>6?1:a)+h.r;if(p>g*g||p>625&&d*o.x+u*o.y+f*o.z<Math.sqrt(p)*i-h.r*1.41-16)continue;const b=h.near*a+h.r,m=p<b*b?0:1,v=l[m]++;for(const w of c[m])w.setMatrixAt(v,h.m),w.setColorAt(v,h.t)}for(let h=0;h<2;h++)for(const d of c[h])d.visible=!!(d.count=l[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const To=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),fi=5.6,qh=["clear","cloud","rain","snow","auto"];function Th(n,e){const t=qh.indexOf(n);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const Fh=n=>n*n*n*(10+n*(6*n-15)),Aa=(n,e,t,s)=>Math.abs(n-e)<1e-4?e:n+(e-n)*-Math.expm1(-s/t);function Lr(){const n=new Float64Array(To.length),e=[];let t=0,s=0,o=0;const a={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:n,restore:r,choose:c,advance:l};function i(h){return Number.isInteger(h)&&h>=0&&h<To.length}function r(h=0){e.length=0,s=a.time=o=0,t=a.index=i(h)?h:0,a.progress=1,n.fill(0),n[t]=1,l(0,0),a.frost=a.snow,o=a.wet=a.rain}function c(h=(a.index+1)%To.length){if(!i(h)||h===a.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:a.index,to:h,start:s}),a.index=h,a.progress=e.length?(s-e.at(-1).start)/fi:1,!0}function l(h,d,u=!0){if(u?a.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=fi-1e-9;)t=e.shift().to;n.fill(0),n[t]=1;for(const b of e){const m=Fh((s-b.start)/fi);n[b.from]-=m,n[b.to]+=m}a.progress=e.length?(s-e.at(-1).start)/fi:1}const f=1-j(1320,1720,d);a.cover=n[1]*To[1].cover+n[2]+n[3]*To[3].cover,a.shade=a.cover*(1-j(1330,1940,d));const p=j(.12,.96,n[2]),g=j(.09,.95,n[3]);if(a.rain=f*p,a.snow=(1-j(1500,1810,d))*g,h>0){a.frost=Aa(a.frost,g,g>a.frost?2.45:2.57-1.7*p,h);const b=.46*Math.max(0,a.frost-g);a.wet=Aa(a.wet,Math.max(b,p),p>a.wet?.76:2.08,h),o=Aa(o,p,p>o?.93:10.5-9.1*g,h)}a.bow=j(.12,.81,o)*(1-j(.12,.73,a.cover))*(1-j(576,1220,d)),a.wind=(.32*n[1]+p+.47*g)*(.79+.14*Math.sin(.83*a.time)+.07*Math.sin(1.62*a.time))}return r(),a}const hc=14+10/60,Pr=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[hc,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],ar=n=>(n%24+24)%24;function pi(n){const e=Math.round(ar(n)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const y0=n=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(ar(n+1)/2)]+"时";function dc(n,e=new Ie){const t=(ar(n)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Ah(){const n=new Ie,e=new Ie,t=new Ie,s=new Ie,o=new Ie,a=new Ie,i=new no,r=new no,c=new no,l=new Ie,h=Object.fromEntries(Object.entries({sunward:n,moonward:e,keyLight:s,skyFill:o,surfaceLight:a,uSun:t,climate:c,meridian:l,weatherFront:r,weatherSurface:i}).map(([g,b])=>[g,{value:b}])),d=new Ie,u=new Ie;let f=NaN;function p(g,b){const m=b?.cover||0,v=b?.shade||0,w=b?.rain||0,k=b?.snow||0;if(i.set(b?.wet||0,b?.frost||0,b?.wind||0,b?.time||0),g===f&&m===r.x&&v===r.y&&w===r.z&&k===r.w)return;r.set(m,v,w,k),f=g,dc(g,n);const x=n.y;e.copy(n).negate();const S=1-j(-.129,-.053,x),M=S*Math.PI,q=n.x,F=n.z,C=Math.cos(M),L=Math.sin(M);t.set(C*q-L*F,0,L*q+C*F),t.y=Math.sqrt(x*x+.0159),t.normalize();const A=j(-.23,.346,x),D=j(.021,.457,x),H=j(-.267,-.012,x)*(1-j(.001,.39,x)),V=1-j(-.31,-.054,x);c.set(x,A,H,V);const Q=g*Math.PI/12;l.set(Math.sin(Q),Math.cos(Q),j(-.044,.003,x));const I=j(-.54,.54,-n.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),j(-.043,.177,x)).lerp(u.set(1,1,1),D),s.addScaledVector(d.set(.159,.043,-.037),H*I),s.multiplyScalar(j(-.109,.097,x)*(.91+.09*D)),s.addScaledVector(d.set(.095,.186,.341),V),s.multiplyScalar(.062+.938*Math.abs(2*S-1)),o.set(.095,.158,.282).lerp(d.set(.415,.41,.527),j(-.255,-.045,x)),o.lerp(u.set(.863,.744,.736),j(-.091,.13,x)).lerp(d.set(1,1,1),D),o.addScaledVector(d.set(.058,.033,-.023),H*I),o.addScaledVector(d.set(-.036,.032,.079),H*(1-I)),v&&(s.multiplyScalar((1-.93*v)*(1-.46*w)),o.multiply(d.set(1-.175*v-.135*w,1-.105*v-.09*w,1-.044*v-.046*w)),o.addScaledVector(u.set(.105,.133,.161),k*A)),a.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return p(hc),{uniforms:h,update:p,sunward:n,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:r,weatherSurface:i,get hour(){return f}}}const Ch=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,Lh=`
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
`,Ph=`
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
`,Ui=6.35,i0=22,Ca=.052,mi=()=>({p:new Ie,t:0,power:0,vapor:0});function x0(n,e,t,s,o){return n.p.copy(e),n.t=t,n.power=s,n.vapor=o,n}function Rh(){const n=Array.from({length:Math.ceil(Ui/Ca)+3},mi),e=mi(),t=mi(),s=mi(),o=new Ie,a=new Ie,i=Array.from({length:i0*4},()=>new no),r=new Ie,c=new Ie,l=Array.from({length:i0*2},()=>new Ie),h={vortexTail:{value:l},vortexData:{value:i},vortexTotal:{value:0},vortexMin:{value:r},vortexMax:{value:c}};let d=0,u=0,f=0;const p=M=>n[(d+M)%n.length],g=(M,q,F,C)=>{d=(d+n.length-1)%n.length,u=Math.min(u+1,n.length),x0(p(0),M,q,F,C)},b=M=>M<0?t:M===0?e:p(M-1);function m(M,q,F){if(Math.max(M.power,q.power)<.007||F-q.t>Ui+.23)return;const C=h.vortexTotal.value*4;o.subVectors(q.p,M.p);const L=o.lengthSq();L<5e-4||(i[C].set(M.p.x,M.p.y,M.p.z,F-M.t),i[C+1].set(o.x,o.y,o.z,M.t-q.t),i[C+2].set(1/L,M.power,q.power,Math.sqrt(L)),i[C+3].set(M.vapor,q.vapor,0,0),r.min(M.p).min(q.p),c.max(M.p).max(q.p),h.vortexTotal.value++)}const v=new Uint16Array(n.length+1),w=new Uint16Array(v.length),k=new Float64Array(v.length);function x(M,q,F){if(v[M]=q,k[M]=0,q<=M+1)return;const C=b(M),L=b(q);o.subVectors(L.p,C.p);const A=Math.max(1e-5,C.t-L.t);let D=A/1.9,H=M+q>>1;for(let V=M+1;V<q;V++){const Q=b(V),I=(C.t-Q.t)/A;a.subVectors(Q.p,C.p).addScaledVector(o,-I);const N=.27+(F-Q.t)*.53,O=Q.power-C.power-(L.power-C.power)*I,Y=Q.vapor-C.vapor-(L.vapor-C.vapor)*I,se=Math.max(Q.power,C.power,L.power),Z=Math.max(a.lengthSq()*Math.min(1,se*10)/(N*N),O*O*219,Y*Y*43*se);Z>D&&(D=Z,H=V)}w[M]=H,k[M]=D}function S(M,q,F,C,L,A,D=1){const H=M-s.t,V=F.length(),I=j(445,600,q.y)*(1-j(2970,3120,q.y))*j(13,81,V)*(.62+.38*C)*(L?1.093:1)*j(0,.16,D);if((A||H<0||H>.2)&&(u=0,d=0,f=M,x0(s,q,M,I,D),g(q,M,I,D)),H>0&&!A)for(;f+Ca<=M;){f+=Ca;const O=R((f-s.t)/H);a.lerpVectors(s.p,q,O),g(a,f,s.power+(I-s.power)*O,s.vapor+(D-s.vapor)*O)}for(x0(e,q,M,I,D),x0(s,q,M,I,D);u>0&&M-p(u-1).t>Ui+.17;)u--;if(h.vortexTotal.value=0,r.setScalar(1e8),c.setScalar(-1e8),!I&&!p(0).power){let O=!1;for(let Y=1;Y<u;Y++)if(p(Y).power>.007){O=!0;break}if(!O)return}if(I>.01){const O=19+I*(57+V*.202);x0(t,q,M+O/Math.max(52,V),.001,D),t.p.addScaledVector(F,O/V),m(t,e,M)}if(u){x(0,u,M);for(let O=1+h.vortexTotal.value;O<i0;O++){let Y=1,se=-1;for(let de=0;de<u;de=v[de])k[de]>Y&&(Y=k[de],se=de);if(se<0)break;const Z=w[se],ie=v[se];x(se,Z,M),x(Z,ie,M)}for(let O=0;O<u;O=v[O])m(b(O),b(v[O]),M)}const N=.25+Math.max(r.length(),c.length())*2e-6;for(let O=h.vortexTotal.value-1;O>=0;O--){const Y=i[O*4],se=i[O*4+1],Z=l[2*O],ie=l[2*O+1];Z.set(Y.x+se.x,Y.y+se.y,Y.z+se.z),ie.copy(Z),Z.min(Y).addScalar(-N),ie.max(Y).addScalar(N),O+1<h.vortexTotal.value&&(Z.min(l[2*O+2]),ie.max(l[2*O+3]))}r.addScalar(-92),c.addScalar(92)}return{advance:S,uniforms:h}}function Dh(n){const e=Rh(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new Ie,o=new Ie;let a=-1,i=-1,r=0,c=!1,l=0,h=0,d=0;function u(f){const{p,v:g,clock:b}=f,m=b-a,v=f.transit!==i||m<0||m>.218||o.distanceToSquared(p)>(4+m*383)**2;if(!v&&m<=0)return;o.copy(p),i=f.transit,a=b,v?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,r=0,c=!1,h=0,l=p.y):t.age+=m;const{x:w,y:k,z:x}=p,S=k>540&&k<3050,M=(A,D,H)=>n(w+A,k+D,x+H,b,1,f.weather?.cover||0);let q=0,F=0;if(S){q=M(0,0,0)*.38+(M(6,3,-3)+M(-6,-3,3))*.21+(M(-2,7,-4)+M(2,-7,4))*.1;const A=.5*(M(-7,-32,4)+M(7,-32,-4)),D=.49*M(0,-58,0)+.27*(M(9,-52,-7)+M(-9,-51,7));F=j(.01,.68,Math.max(q,M(0,16,0)*.73,A,M(0,-17,0),.61*D))}t.near+=(F-t.near)*(v?1:1-Math.exp(-m*(F>t.near?21:9.4))),e.advance(b,p,g,f.boost,f.paired||f.film!==null,v,t.near),t.density=q,t.inside+=(j(.016,.69,q)-t.inside)*(v?1:1-Math.exp(-m*(q>t.inside?7.7:13.4)));const C=g.y>7&&p.y>=d-.001;if(d=k,t.wind=Math.max(t.inside,.61*t.near)*j(10,150,f.speed),v)return;if(C&&q>.18?(r<.01&&(l=k),r+=m*(.17+.83*q)*Math.min(292,g.y),h=Math.max(h,g.y),r>23&&k-l>31&&(c=!0)):!C||!S?(r=h=0,c=!1):c||(r=Math.max(0,r-m*31)),c&&q<.28&&.25*M(0,13,0)+.26*M(2,29,1)+.24*M(-2,55,0)+.16*M(3,90,0)+.09*M(0,135,0)<.091&&q<.173){const D=j(-.007,.118,dc(f.hour,s).y);D>.005&&t.age>2.6&&f.film===null&&!f.photo&&(t.age=0,t.strength=D*(.39+.61*j(8,131,h))*(.72+.28*j(23,121,r)),t.crossings++),r=h=0,c=!1}const L=t.age;t.light=t.strength*j(0,.079,L)*(1-j(.096,1.52,L))*Math.exp(-1.17*Math.max(0,L-.112)),t.edge=t.strength*j(0,.065,L)*(1-j(.074,.453,L))}return{state:t,advance:u,uniforms:e.uniforms,sample:n}}const Eh=`
uniform vec4 vortexData[${4*i0}];
uniform int vortexTotal;
uniform vec3 vortexTail[${i0*2}];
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
  for(int i=0;i<${i0};i++){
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
  float heal=1.-smoothstep(1.22,${Ui},t);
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
`;function Hh(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function a(u){const f=new Float32Array(884736),p=Float32Array.from({length:u*u*u},s),g=new Int32Array(96),b=new Int32Array(96),m=new Float32Array(96);for(let w=0;w<96;w++){const k=w*u/96;g[w]=Math.floor(k),b[w]=(g[w]+1)%u;const x=k-g[w];m[w]=x*x*(3-2*x)}let v=0;for(let w=0;w<96;w++)for(let k=0;k<96;k++){const x=(g[w]*u+g[k])*u,S=(g[w]*u+b[k])*u,M=(b[w]*u+g[k])*u,q=(b[w]*u+b[k])*u,F=m[w],C=m[k];for(let L=0;L<96;L++){const A=g[L],D=b[L],H=m[L];f[v++]=((p[x+A]*(1-H)+p[x+D]*H)*(1-C)+(p[S+A]*(1-H)+p[S+D]*H)*C)*(1-F)+((p[M+A]*(1-H)+p[M+D]*H)*(1-C)+(p[q+A]*(1-H)+p[q+D]*H)*C)*F}}return f}const i=a(6),r=a(12),c=a(24),l=a(48),h=new Float32Array(884736);for(let u=0;u<950;u++){const f=s()*96,p=s()*96,g=s()*96,b=6+s()*6,m=1/(b*b);for(let v=Math.ceil(g-b);v<=g+b;v++){const w=(v-g)**2;for(let k=Math.ceil(p-b);k<=p+b;k++){const x=w+(k-p)**2;if(x>b*b)continue;const S=((v+96)%96*96+(k+96)%96)*96;for(let M=Math.ceil(f-b);M<=f+b;M++){const q=1-(x+(M-f)**2)*m,F=S+(M+96)%96;q>h[F]&&(h[F]=q)}}}}for(let u=0;u<884736;u++)o[u*4]=255*(.58*i[u]+.25*r[u]+.12*c[u]+.05*l[u]),o[u*4+1]=255*(.64*h[u]+.22*c[u]+.14*l[u]),o[u*4+2]=255*i[u],o[u*4+3]=255*(.55*r[u]+.3*c[u]+.15*l[u]);const d=new er(o,96,96,96);return d.minFilter=d.magFilter=f0,d.wrapS=d.wrapT=d.wrapR=ei,d.needsUpdate=!0,d}function Gh(n){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(n)for(let a=0;a<768;a++)for(let i=0;i<768;i++){const r=a*768+i,c=n[a*3*(768*3)+i*3],l=i&&a?t[r-768-1]-12*.63/.52:0;t[r]=Math.max(c,l),s[r]=Math.max(0,Math.min(255,Math.round(t[r]/8)))}const o=new xa(s,768,768,Z0);return o.minFilter=o.magFilter=f0,o.needsUpdate=!0,o}function Oh(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)o.push([r,c,Math.exp(-(r*r+c*c)/3.5)]);let a=427;for(let r=0;r<1024;r++)s[r]=.007*((a=Math.imul(196314165,a)+907633515>>>0)/4294967296);for(let r=0;r<1024;r++){let c=0;for(let d=1;d<1024;d++)s[d]<s[c]&&(c=d);const l=c%32,h=c>>5;t[c]=r>>2,s[c]=1e3;for(const[d,u,f]of o)s[(h+u&31)*32+(l+d&31)]+=f}const i=new xa(t,32,32,Z0);return i.wrapS=i.wrapT=ei,i.needsUpdate=!0,i}const uc=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Ch}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,Bh=`
${uc}
${Lh}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,fc=`
${uc}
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
`,Vh=`
${fc}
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
`,Uh=`
${fc}
${Eh}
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
${Ph}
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
`,Wh=`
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
`;function Nh(n){const{data:e,width:t}=n.image,s=new Float64Array(4);function o(r,c,l){r=r*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(r),d=Math.floor(c),u=Math.floor(l);r-=h,c-=d,l-=u,h=(h%t+t)%t,d=(d%t+t)%t,u=(u%t+t)%t;const f=h===t-1?4-4*t:4,p=d===t-1?(1-t)*4*t:4*t,g=u===t-1?(1-t)*4*t*t:4*t*t,b=4*(h+t*(d+t*u));for(let m=0;m<4;m++){const v=b+m,w=(e[v]*(1-r)+e[v+f]*r)*(1-c)+(e[v+p]*(1-r)+e[v+f+p]*r)*c,k=(e[v+g]*(1-r)+e[v+f+g]*r)*(1-c)+(e[v+p+g]*(1-r)+e[v+f+p+g]*r)*c;s[m]=(w*(1-l)+k*l)/255}return s}function a(r,c,l,h,d,u){const f=(c-674)/889;if(f<-.11||f>1)return 0;const p=r-1500,g=l+2550,b=r-1.65*h,m=l+.482*h,[v,w,k,x]=o((b-1060)*138e-6,c*206e-6,(m-500)*138e-6),S=l+1147*(k-.493)-436*j(-70,1441,r),M=(1-j(1480**2,3890**2,p*p+g*g))*(1-j(-2940,-1009,S)),q=(1-j(-4420,-2910,l))*(1-j(.2,.71,f)),F=f+(x-.47)*.27+(.5-v)*.115;if(F<=0)return 0;const C=1-j(840,2200,Math.hypot(r-380,l+420)),L=j(-.03,.308,F+.191*k+.151*x-.182),A=M*(1-j(.213,.68,f))*(.25+.75*L),D=C*.157+.361*(1-j(0,.222,F))+.359*f*f+.152*j(-3390,-1480,l)*(1-L)+.064*j(-3130,-1420,l)*(1-j(-710,406,l));let H=v+.131*(k-.5)+.331*M+.411*q+.316*A-D-.657-.043*j(-1570,821,l);const V=((r-112)/571)**2+((l-2617)/467)**2,Q=(f-.49+.171*(x-.5))/.195;H=Math.max(H,.459+.411*(k-.5)+.255*(w-.54)-.536*V-.51*Q*Q);const I=-.707107*(r-2450+l+3250),N=.707107*(r-2450-l-3250),O=j(32,234,I)*(1-j(1310,2080,I))*(1-j(109,564,Math.abs(N)+148*(k-.48))),Y=.17+.21*(w-.48)+.11*(x-.47)+.0049*(1208-c);H+=(Math.max(Y-.045,Math.min(Y+.147,H))-H)*O*j(824,1039,c);const se=((I+84)/242)**2+(N/320)**2;if(H=Math.min(H,.0062*(1066-c)+.584*se+.513*(w-.47)),u>0){const de=.384+.83*(v-.5)+.27*(w-.43)-2.54*(F-.411)**2;H+=Math.max(0,de-H)*u}if(H<-.27)return 0;const[Z,ie]=o(b*69e-5+x*.057,c*69e-5+x*.057,m*69e-5+x*.057);if(H+=.338*(ie-.486)+.182*(Z-.5),H<.22){const[de,we]=o(b*.00236+.1+Z*.11,c*.00236+h*72e-5+Z*.11,m*.00236+.4+Z*.11);if(H+=.124*(we-.527)+.072*(de-.5),d){const[,ue,,te]=o(b*.00671+de*.09,c*.00671+de*.09+h*.001,m*.00671+de*.09+.1);H+=.044*(ue-.528)+.031*(te-.5)}}return j(.008,.149,H)*j(0,.13,F)*(1-j(.83,1,f))}function i(r,c,l,h,d){const u=(c-1530)/1450;if(u<=0||u>=1)return 0;const f=r-2.13*h,p=l+.659*h,g=j(1630,2870,Math.hypot(r-1500,l+2550)),[b,,m,v]=o(93e-6*f+.017,146e-6*c+.17,101e-6*p+.51);let w=b+.22*v+.085*m-.824+.128*(g-1)+.022-.144*j(-2850,-860,l);if(w-=.36*(1-j(0,.231,u))+.257*u*u,w<-.231)return 0;const[k,x]=o(f*49e-5+b*.079,c*49e-5+b*.079,p*49e-5+b*.079);w+=.346*(x-.417)+.163*(k-.5);const S=.17*k+h*4e-4,[M,q,,F]=o(f*.00152+S,c*.00152+S,p*.00152+S);return w+=.114*(q-.52)+.071*(F-.5),d&&Math.abs(w)<.177&&(w+=.048*(o(f*.004731+M*.117,c*.004731+M*.117,p*.004731+M*.117)[1]-.57)),j(.024,.159,w)*j(0,.19,u)*(1-j(.666,1,u))}return(r,c,l,h=0,d=1,u=0)=>Math.max(a(r,c,l,h,d,u),i(r,c,l,h,d))}const qn=7.5,vt=n=>({value:n});function bi(n,e,t){const s=new us;s.setAttribute("position",new ro([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",a=new qe({uniforms:n,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),i=new Dt(s,a);return i.frustumCulled=!1,i.renderOrder=9998,i}class Qh{light=Ah();weather=Lr();preview=Lr();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new ao(512,512,{depthBuffer:!1,format:Pl});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new ao(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new xa(t,2304,2304,Z0,ec),this.source.magFilter=this.source.minFilter=Rl,this.source.needsUpdate=!0;const o=Hh();this.flow=Dh(Nh(o));const a=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:vt(1080),skyEye:vt(this.eye),uJitter:vt(Oh()),uShift:vt(0),uCeiling:vt(Gh(t)),uNoise:vt(o),uTime:vt(0),uBow:vt(0),uQuality:vt(1),uClip:vt(new Pt),uDepth:vt(null),uTexel:vt(new Pt),uLayer:vt(this.layer.texture),cloudShade:vt(this.projected.texture),cloudOrigin:vt(this.origin),groundHeight:vt(this.source)};this.uniforms={uCloudShade:a.cloudShade,uCloudOrigin:a.cloudOrigin,uWeather:a.weatherFront,uSurface:a.weatherSurface,uSkyOrb:a.sunward,uMoonOrb:a.moonward,uClimate:a.climate,uGroundField:a.groundHeight},this.sky=bi(a,Bh,"sky"),e.add(this.sky),this.shadow=bi(a,Vh,"shadow"),this.march=bi(a,Uh,"cloud"),this.resolve=bi(a,Wh,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,a){const{u:i,eye:r,origin:c,centre:l,light:h}=this;r.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(qn),i.uTime.value=s,i.uQuality.value=o;const d=s-this.before;if(d!==0){const p=this.rider.set(a.x,a.y,a.z+32).multiplyScalar(qn);this.speed.copy(p).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(p),this.before=s,this.flow.advance({p,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:R(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:u,z:f}=r;(Math.hypot(u-l.x,f-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(u/24),24*Math.round(f/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:a}=this;if(!s.depthTexture)return;const i=R(Math.round(o.uQuality.value),0,2),r=Math.min([.32,.528,.715][i],Math.sqrt([145e3,536e3,128e4][i]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*r)),l=Math.max(1,Math.ceil(s.height*r));a.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(a),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const Tn=["雷","水","木","火","土"],Wi=["头饰","胸甲","护腕","护腿","鞋子","饰品"],Nt=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],nr=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],pc={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},U0=(n,e)=>pc[n]+" +"+e+(["crit","break","heal","haste","damage"].includes(n)?"%":""),Gt=(n,e,t,s,o,a,i,r)=>({slot:n,name:e,icon:t,stat:s,n:o,token:a,source:i,desc:r}),Mt=[Gt(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),Gt(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),Gt(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),Gt(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),Gt(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),Gt(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),Gt(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),Gt(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),Gt(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),Gt(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),Gt(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),Gt(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),Gt(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],wa=(n,e)=>!e.token||n.opened.includes(e.token)||n.flags.includes(e.token),sa=(n,e)=>Mt.find(t=>t.name===n.gear[e]&&t.slot===e&&wa(n,t))||Mt[e],mc=["root","force","step","soul","mind"],Ye=(n,e,t,s,o,a,i,r=!1)=>({x:n,y:e,name:t,icon:s,bonus:o,n:a,parent:i,short:r}),uo=[Ye(50,93,"起手式","sword","attack",1,[]),Ye(26,81,"卸势 · 弹挡","guard","poise",6,[0]),Ye(74,81,"巧方 · 偏锋","sword","crit",2,[0]),Ye(11,61,"弹招 · 震击","heavy","break",4,[1]),Ye(89,61,"借劲身法","roll","step",2,[2]),Ye(11,40,"蓄势 · 重劈","attack","force",2,[3]),Ye(50,61,"完美弹反","sword","poise",9,[3,4]),Ye(89,40,"反震 · 卸劲","guard","defense",6,[4]),Ye(11,23,"崩决 · 裂地","burst","break",7,[5]),Ye(89,23,"身形 · 乘风","roll","step",3,[7]),Ye(50,40,"大结点","spell","attack",3,[6]),Ye(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),Ye(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),Ye(50,2,"终极绝技","burst","crit",4,[11,12]),Ye(16,74,"小树杈","sword","attack",1,[1],!0),Ye(31,57,"小树杈","burst","damage",6,[3],!0),Ye(30,38,"小结点","sword","force",3,[5],!0),Ye(69,38,"小结点","roll","step",3,[7],!0),Ye(69,57,"小结点","guard","root",2,[4],!0),Ye(84,74,"小树杈","pack","energy",6,[2],!0),Ye(50,77,"小树杈","flame","break",3,[0],!0),Ye(50,20,"极意 · 破阵","art","soul",4,[10],!0)],Yh=["step","force","break","haste","soul","root","heal"],Rr=[3,3,8,9,4,3,14],Dr=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function oa(n,e){const t=uo[e],s=Yh[n];return e===10?{...t,name:"大结点 · "+nr[n],bonus:s,n:Rr[n]}:e===0?{...t,name:"起手式 · "+Dr[n][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][n]}:n===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:Dr[n][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:G(1,Math.round(Rr[n]/2))}:t}const rr=(n,e)=>n+"-"+e,W0=(n,e,t)=>t===0||n.skills.includes(rr(e,t)),cr=(n,e,t)=>uo[t].parent.every(s=>W0(n,e,s)),d0=(n,e)=>e<4||e===4&&(n.flags.includes("under")||n.chapter>=1)||e===5&&n.seen.includes("falls")||e===6&&n.cleared.includes("watcher"),Fn=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function bc(n){return G(0,4+(n.level-1)*2+be(n.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>n.flags.includes(e)).length+ +(n.chapter>=3)*2+ +(n.chapter>=4)*3-n.skills.length)}const Xe=(n,e)=>{let t=0;for(const s of n.gear){const o=Ih.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of n.skills){const o=gc.get(s);o&&o.bonus===e&&(t+=o.n)}return t},Ih=new Map(Mt.map(n=>[n.name,n])),gc=new Map(Nt.flatMap((n,e)=>uo.map((t,s)=>[rr(e,s),oa(e,s)]))),vc=n=>_(.7,.082+(Xe(n,"crit")+Xe(n,"mind")*.56)*.01),yc=n=>1.5+Xe(n,"damage")*.01+Xe(n,"mind")*.011,An=n=>1+Xe(n,"break")*.01+(n.school===2?.12:0)+Xe(n,"force")*.017,xc=n=>n.level*4+Xe(n,"root")*2+Xe(n,"defense")+(n.school===5?14:0)+(n.element===4?16:0),ia=n=>1-R(Xe(n,"haste")/100,0,.39),Kh=n=>[8,7,8,6,6].map((e,t)=>e+n.level*2+Xe(n,mc[t]));function Xh(n){n.element=R(be(n.element),0,4),n.school=R(be(n.school),0,6),n.gear=Wi.map((e,t)=>sa(n,t).name),n.skills=n.skills.filter(e=>gc.has(e)&&!e.endsWith("-0")),d0(n,n.school)||(n.school=2)}const wc=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],so=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],lr=["doses","tea","balm","elixir"],Cn=n=>n[lr[n.quick]],Ln=n=>(1+Xe(n,"heal")*.01)*(n.element===2?1.2:1);function $h(n,e){return e==="burst"?n.element===0?1.15:1:e==="spell"?(1+Xe(n,"soul")*.034)*(n.school===4?1.16:1)*(n.element===1?1.16:1):e==="heavy"?(n.school===1?1.18:1)*(n.element===3?1.12:1):e==="wheel"||e==="lunge"?n.school===3?1.15:1:n.school===0&&e!=="riposte"?1.12:1}const kc=n=>n.school===4?15:18,Pn=n=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][n.quick],zt=2106161,La=4805223,go=16776689,gi=12963802;function _h(){const n=[],e=[],t=[],s=[];function o(c,l,h,d=!1){const u=n.length/3,f=d?c:c+1;for(let p=0;p<=l;p++)for(let g=0;g<f;g++){const[b,m,v,w,k=0]=h(g/c,p/l,g,p),x=new Kt(w);if(n.push(b,m,v),e.push(x.r,x.g,x.b),s.push(k),p<l&&g<c){const S=u+p*f+g,M=u+p*f+(g+1)%f;t.push(S,M,S+f,M,M+f,S+f)}}}function a(c,l=0,h=9){o(h,c.length-1,(d,u,f,p)=>{const[g,b,m,v,w,k=0]=c[p];return[l+k+m*z(B*d),b+v*T(B*d),g,w]},!0)}function i(c,l,h,d,u,f,p,g=8){o(g,5,(b,m)=>{const v=E*(m-.5);return[c+d*z(b*B)*T(v),l+u*T(b*B)*T(v),h+f*z(v),p]},!0)}a([[-.344,.01,.015,.021,zt],[-.246,.008,.075,.086,gi],[-.12,0,.108,.124,go],[.01,0,.127,.124,go],[.191,.009,.088,.075,go],[.322,.016,.042,.034,gi],[.43,.014,.014,.013,zt]],0,12),a([[-.913,.096,.004,.004,zt],[-.835,.102,.043,.049,zt],[-.742,.088,.028,.031,zt],[-.621,.089,.029,.03,zt],[-.491,.059,.031,.034,zt],[-.344,.014,.036,.044,zt],[-.243,.012,.047,.049,go]]),a([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),i(0,.115,-.836,.044,.043,.073,go),i(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){i(c*.041,.117,-.859,.009,.012,.013,zt,6),a([[.156,-.02,.024,.025,La],[.323,-.038,.014,.013,zt],[.551,-.047,.009,.009,zt],[.597,-.044,.014,.014,La],[.648,-.051,.009,.009,zt],[.941,-.063,.007,.008,zt],[1.031,-.068,.001,.001,La,.022*c]],c*.034,5),o(7,12,(l,h)=>{const d=z(h*E),u=.065+.979*h,f=-.18-.072*z(h*E)+.149*h*h+l*(.312+.178*d-.148*h),p=.058+.041*d+.062*z(E*l)-.036*l-.089*h*h;return[c*u,p,f,l>.91?gi:go,.93]});for(let l=0;l<19;l++){const h=l/18,d=G(0,(h-.56)/.44),u=.111+.88*h,f=.006+.33*d,p=.046+.022*h+.015*d,g=.272+.14*z(E*h)-.151*d*d,b=-.025+.038*T(E*h);o(3,6,(m,v)=>{const w=u+f*v+(m-.5)*p*1.58*(1-v**4),k=b+v*g-(m-.5)*f*.23,x=.059+.075*z(E*h)-.084*h*h-.049*v+.028*z(E*v)-.015*m+.009*z(4*l)*v;return[w*c,x,k,v<.25?gi:l%3?zt:3158852,1+.34*v]})}for(let l=0;l<4;l++)o(2,4,(h,d)=>[(.016+l*.024+.051*d+(h-.5)*.054*(1-d**4))*c,.075-.042*d+.024*z(E*d),.15+d*(.335-.033*l),d<.34?go:zt])}const r=new us;return r.setAttribute("position",new ro(n,3)),r.setAttribute("color",new ro(e,3)),r.setAttribute("plume",new ro(s,1)),r.setIndex(t),r.computeVertexNormals(),r}const Zh=`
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
`,Jh=gt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function w0(n,e,t,s){const o=new fo(s.map(([i,r,c])=>y(i,r,c)),!0,"centripetal");o.arcLengthDivisions=480;const a=o.getLength();return{count:n,start:t,road:o,range:a,speed:e}}const Er=[w0(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),w0(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),w0(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),w0(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),w0(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function e2(n,e){const t=Er.reduce((b,m)=>b+m.count,0),s=_h(),o={value:0},a=new Vs(new Float32Array(t*3),3).setUsage(Ms);s.setAttribute("stroke",a);const i=new qe({name:"丹顶鹤",uniforms:{...n.uniforms,stamp:o},vertexColors:!0,vertexShader:Zh,fragmentShader:Jh,side:ot}),r=new Oo(s,i,t);r.name="群鹤 · 沿溪",r.instanceMatrix.setUsage(Ms),r.frustumCulled=!1,r.count=0,e.add(r);const c=new tc,l=y(),h=y(),d=y(),u=y(),f=y(),p=b=>Math.atan2(-b.x,-b.z);function g(b,m){let v=0,w=1/0;o.value=b;for(const[k,{count:x,start:S,road:M,range:q,speed:F}]of Er.entries()){const C=S+b*F;for(let L=0;L<x;L++){const A=L+k*11,D=Math.ceil(L/2),H=(L%2?1:-1)*D*(2.91+.52*T(A*13))+.44*z(b*.56+A),V=D*(3.18+.96*z(1.25*A))+.43*z(b*.53+A),Q=Lo((C-V)/q);if(M.getPointAt(Q,u),u.distanceToSquared(n.cam.position)>(n.quality===0?135:256)**2)continue;M.getTangentAt(Q,l),M.getTangentAt(Lo(Q-.008),h),M.getTangentAt(Lo(Q+.008),d);const I=p(l),N=R(Ke(p(d)-p(h))*F*F/(q*.016*10),-.58,.58),O=b*(8.88+.62*T(A*3.1))+A*2.16,Y=.054+.936*j(-.64,.19,z(b*.87+A*.94)+.95*l.y);u.x+=T(I)*H,u.z-=z(I)*H,u.y+=.73*z(b*.53+A*.93)+.053*Y*T(O)+.12*H*N;const se=u.distanceTo(m);se<w&&(w=se,f.copy(u));const Z=j(8.6,1.46,se);u.y+=3.6*Z,u.x+=Z*2.6*(L%2?1:-1),c.position.copy(u),c.rotation.set(Math.asin(l.y)+.034*T(b*.5+A*.93)+Z*.26,I+.035*z(b*.94+A*.91),N+.038*z(b*.71+A),"YXZ"),c.scale.setScalar(.858+.068*T(A*5.7)),c.updateMatrix(),r.setMatrixAt(v,c.matrix),a.setXYZ(v,O,G(Y,Z),A),v++}}return r.count=v,v&&(r.instanceMatrix.needsUpdate=!0,a.needsUpdate=!0),w}return{update:g,closest:f}}const Ot=(n,e,t,s,o,a,i)=>({id:n,name:e,x:t,z:s,r:o,look:a,desc:i}),We=[Ot("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),Ot("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),Ot("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),Ot("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),Ot("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),Ot("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),Ot("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),Ot("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),Ot("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),Ot("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),Ot("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),Ot("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),Ot("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],Ni=Object.fromEntries(We.map(n=>[n.id,n])),co=-176,lo=-208,t2=352,N0=704,_e=N0+1,Rt=t2/N0,Ge=(n,e,t,s=!1)=>({name:n,pts:t,width:e,stone:s}),p0=[Ge("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Ge("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Ge("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Ge("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Ge("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Ge("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Ge("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Ge("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Ge("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Ge("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Ge("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Ge("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Ge("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Ge("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Ge("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Ge("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Ge("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Ge("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Ge("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Ge("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Ge("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],zc=[Ge("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Ge("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Ge("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Ge("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],Sc=[Ge("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Ge("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Ge("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Ge("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],ka=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],vi={x:3,z:-93},u0={x:6.2,z:2.45},t0={x:-86,z:43},yt=(n,e,t,s,o,a=12,i=0)=>({x:n,z:e,w:t,d:s,rot:o*E/180,y:a,type:i}),ho=[yt(9.6,-11.35,10.3,6,-9,12,3),yt(-9.4,-12.2,9.7,6.2,13,12,2),yt(-16.3,-1.52,6.4,5.3,77,12,2),yt(-10,14.4,7.3,5.4,169),yt(10.8,13.1,8.2,5.3,-149),yt(17.8,7.2,5.5,4,-83,12,2),yt(-7.9,-23.6,6.6,4.7,14,13.5),yt(6.5,-23.2,7,6,-36,13.3,1),yt(-20.1,-16.9,5,4.7,125,11.9,2),yt(-24.7,-2,7,5,70,11.6,1),yt(-17.7,19.8,6,4.5,140,11.3,2),yt(-8.1,24.7,6.6,5,165,11.3),yt(9.5,23.5,7.5,4.5,-151,11.5,2),yt(22.8,-5.7,7.4,5,-45,11.9,1),yt(21.9,14.1,6.6,5.6,-130,11.4),yt(16.8,-20.3,6.3,5,-21,12.2,2)];function s2(n,e,t){const s=n-t.x,o=e-t.z,a=z(t.rot),i=T(t.rot);return{x:i*s-a*o,z:a*s+i*o}}function Po(n,e){const t=s=>J(n-s.x,e-s.z);return J(n,e)<4.85?We[1]:t(We[2])<7.3?We[2]:W(n)<22&&W(e)<19?We[0]:W(n+34)<11&&W(e-18)<9||n<-26&&n>-46&&e>26&&e<34?We[5]:n>74&&e<-117||n>86&&e<-104?We[12]:n>33&&n<83&&e<-73||n>53&&n<84&&e<-54?We[11]:n<-36&&e<-62?We[3]:n<-32&&e<-6.2&&e>=-62&&n>-82?We[4]:n<-34&&e>-25?We[6]:n>24&&e>=-71&&e<25?We[9]:e>47&&n>=-36&&n<25?We[7]:n>=24&&e>=25?We[8]:e<-28?We[10]:We[0]}function Us(n,e=.6){const t=new fo(n.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const o2=_e*_e,kt=()=>new Float32Array(o2),jt=kt(),oo=kt(),a0=kt(),Q0=kt(),st=kt(),Mc=kt(),Ss=kt(),Rn=kt(),Dn=kt(),jc=kt(),qc=kt(),Hr=kt(),En=kt(),Tc=kt(),Fc=kt(),aa=kt(),yi=n=>R(Math.floor(n/Rt),0,N0);function Hn(n,e,t,s,o){const a=yi(n-co),i=yi(e-lo),r=yi(t-co),c=yi(s-lo);for(let l=i;l<=c;l++)for(let h=a;h<=r;h++)o(l*_e+h,co+h*Rt,lo+l*Rt)}function Gr(n,e){const t=Us(n,1.3),s=n.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const a=t[o-1],i=t[o];let r=n.width;if(s){let l=1/0;for(let h=1;h<n.pts.length;h++){const d=n.pts[h-1],u=n.pts[h],f=ta(a.x,a.z,d[0],d[1],u[0],u[1]),p=J(a.x-P(d[0],u[0],f),a.z-P(d[1],u[1],f));p<l&&(l=p,r=P(d[3]??n.width,u[3]??n.width,f))}}const c=r+(e?10:6);Hn(a.x-c,a.z-c,a.x+c,a.z+c,(l,h,d)=>{const u=ta(h,d,a.x,a.z,i.x,i.z),f=h-P(a.x,i.x,u),p=d-P(a.z,i.z,u),g=dt(f*f+p*p),b=P(a.y,i.y,u);if(e){if(n.name==="gorge"&&(d<46.35||h<-47)||n.name==="main"&&(d>46.35||d<-52.25)||n.name==="head"&&(d>=-52.25||d<-108.3)||n.name==="head"&&d>=-60&&W(h+56)>11||n.name==="east"&&d<-127.3)return;const m=g-r;if(m<aa[l]){const v=1/G(.01,J(i.x-a.x,i.z-a.z));Rn[l]=(i.x-a.x)*v,Dn[l]=(i.z-a.z)*v,aa[l]=m,Tc[l]=r,st[l]=b,Mc[l]=n.name==="east"?1:0,Fc[l]=n.name==="gorge"?3:n.name==="east"?1.05:2.5,En[l]=n.name==="gorge"?1:0}}else{const m=n.name==="ford"||n.name==="bank"||n.name==="streamside"||n.name==="headland",v=1-j(r*.69,r+(m?2.78:5.4),g),w=v-R(g/r)*6e-4;w>Hr[l]&&(jc[l]=b,qc[l]=v,Hr[l]=w);const k=1-j(r-.3,r+.42,g+xe(h*.83,d*.83)*.32);oo[l]=G(oo[l],k),n.stone&&(a0[l]=G(a0[l],k))}})}}function Be(n,e,t,s,o,a){const i=(n-t)/o,r=(e-s)/a;return 1-j(.04,1,i*i+r*r)}function i2(n,e){const t=ht(n*.069,e*.069),s=xe(n*.5,e*.5),o=j(108,165,G(W(n),W(e+32)));let i=12+j(22,110,-e)*27+j(36,130,W(n))*9+o*(31+t*28)+(5*t+s*.27+xe(.022*n,.022*e)*8)*j(20,70,J(n,e));if(i+=Be(n,e,-63,-82,39,38)*4+Be(n,e,-119,-65,37,39)*17,i+=Be(n,e,-78,-55,24,21)*20+Be(n,e,-36,-54,12,17)*12,n<-66&&n>-104&&e<-48&&e>-104){const l=Be(n,e,-87,-69,13.1,12.4),h=Be(n,e,-82,-80,14,17);i=P(i,50.6+t*7,h),i=P(i,57.85+t*2+s*.29,l)}if(i+=Be(n,e,86,46,42,50)*9+Be(n,e,37,-42,19,30)*9,i+=Be(n,e,52,56,37,35)*6.66,i+=Be(n,e,61,-102,28,25)*22,n<-41&&e>9){const l=Be(n,e,-93,51,55,49),h=25.76-.374*(n+95)-.144*(e-53)+t*1.69+s*.33,d=_(26.13+.031*(n+99)+t*1.29,h);i=P(i,d,l),i+=Be(n,e,-82,41,9.75,6.9)*1.12}if(n>69&&e<-51){const l=j(103,128,n)*j(-51,-91,e)*j(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=Be(n,e,155,-146,21,18)*11+Be(n,e,148,-82,20,19)*5;i=P(i,h+d-j(142,170,n)*13,l);const u=j(69,79,n)*j(-99,-123,e)*j(-169,-143,e);i=P(i,40.7-.132*(e+124)+t*6.3,u);const f=1-j(4,13,W(e+123.5)+t*2);n>124?i=P(i,40.18+t*1.16,f*j(124,132,n)*j(151,139,n)):n<97&&(i=P(i,40.24+t*1.37,f*j(66,74,n)))}const r=103+.15*(e+120)+z(e*.12)*2,c=1-j(14,29,W(n-r)+t*4.8);if(i=P(i,12.7+t*3,c*j(56,106,-e)*j(135,128,-e)),i=P(i,7+t*3,Be(n,e,54,-74,36,17)),n>70&&e<-52&&e>-117){const l=j(70,82,n)*j(112,90,n)*j(-117,-105,e)*j(-52,-65,e);i=P(i,_(i,15.4+t*8.7+s*1.12),l)}return i=P(i,13+t*2,Be(n,e,-1,70,55,28)),e<-52.25&&(i=P(i,e<-108.3?57:39.7,Be(n,e,-59,-75,31,51))),e>=-52.25&&(i=P(i,9+t*1.2,Be(n,e,-57,-42,24,20))),e>=46.35&&(i-=Be(n,e,-1,53,21,17)*17),i}function a2(){aa.fill(100),st.fill(-200);for(const n of Sc)Gr(n,!0);for(const n of p0)Gr(n,!1);Hn(-176,-208,176,144,(n,e,t)=>{let s=i2(e,t);const o=J(e,t),a=qc[n];if(st[n]>-100){const i=aa[n]+ht(e*.5,t*.5)*.85,r=Tc[n],c=st[n],l=R(-i/r),h=c-j(0,.8,l)*Fc[n]+xe(e*.55,t*.55)*.18,d=En[n]?4:.66;s=P(h+R(i,0,8)*d,s,j(0,En[n]?7:8.5,i)),Q0[n]=1-j(.4,3.7,i)}if(t>25&&t<35&&e>-40&&e<-23&&(s=P(s,7.12+xe(e*.76,t*.83)*.16,Be(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=P(s,7.48+xe(e*.57,t*.51)*.14,Be(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=P(s,8.26+xe(e*.63,t*.74)*.24,Be(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const r=Be(e,t,-14.66,75.44,17.31,7.29)*j(72.04,73.93,t);s=P(s,19.39+ht(e*.24,t*.22)*1.21,r)}if(s=P(s,12,1-j(18,30,o)),s=P(s,jc[n]+.022*xe(e*1.65,t*1.65),a),o<11.6&&(s=12,oo[n]=1,a0[n]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const i=Ze(e,t,10);if(i?.name==="board"){const{pt:r,d:c,y:l}=i,h=i.side,d=j(39,46,r.x)*j(-115,-109,r.z)*(1-j(6.3,11.5,c)),u=ht(e*.28,t*.28),f=Be(e,t,71.43,-67.25,8,14),p=P(l+13.36+10.13*u,l+2.91+3.63*u,f),g=(.69*xe(e*.48,t*.48)+.36*u)*j(1.87,3.53,c),b=P(p,l-21+u*3.48,j(-5.81,-1.42,h+g));s=P(s,b,d);const m=1-j(1.7,2.4,c);s=P(s,_(s,l-.18),m)}}if(t<-113){const i=_(e-78,132.5-e),r=12+1.5*xe(e/5,t/5),c=j(.59,6.95,i+xe(e*.18,t*.29)*.85)*j(14.3,3,W(t+123.5));s=P(s,_(s,r),c),W(t+123.5)<2&&i>=0&&(s=_(s,39.89-.32*i))}}if(e>-14&&e<15&&t<-93&&t>-118){const i=1-j(6.6,11.6,J(e-1.2,t+104.8));s=P(s,37.3+xe(e*.71,t*.71)*.041,i),a0[n]=G(a0[n],i*.83),oo[n]=G(oo[n],i*.92)}jt[n]=s});for(const n of ho)Hn(n.x-11,n.z-11,n.x+11,n.z+11,(e,t,s)=>{const o=s2(t,s,n),a=G(W(o.x)-n.w/2,W(o.z)-n.d/2),i=1-j(.45,2.6,a);i>0&&(jt[e]=P(jt[e],n.y,i*(1-oo[e]*j(.4,2.6,a))),Ss[e]=G(Ss[e],i))})}function Yt(n,e,t){const s=R((e-co)/Rt,0,N0-.001),o=R((t-lo)/Rt,0,N0-.001),a=be(s),i=be(o),r=i*_e+a,c=s-a,l=o-i;return P(P(n[r],n[r+1],c),P(n[r+_e],n[r+_e+1],c),l)}const re=(n,e)=>Yt(jt,n,e),Ne=(n,e)=>Yt(st,n,e),Me=(n,e)=>Yt(oo,n,e),ts=(n,e)=>J(re(n+.5,e)-re(n-.5,e),re(n,e+.5)-re(n,e-.5)),Y0=(n,e)=>y(re(n-.5,e)-re(n+.5,e),1,re(n,e-.5)-re(n,e+.5)).normalize(),hr=zc.map(n=>({name:n.name,w:n.width,path:Us(n,.55)}));function Ze(n,e,t=0){let s=1/0,o=null;for(const{path:a,w:i,name:r}of hr)if(!(r==="stone"&&(n<-47||n>-21||e<9||e>28))&&!(r==="wood"&&(n<34||n>55||e<1||e>12))&&!(r==="board"&&(n<30-t||n>84+t||e>-54+t||e<-122-t))&&!(r==="rope"&&(n<73-t||n>138+t||e>-118+t||e<-130-t)))for(let c=1;c<a.length;c++){const l=a[c-1],h=a[c],d=ta(n,e,l.x,l.z,h.x,h.z),u=n-P(l.x,h.x,d),f=e-P(l.z,h.z,d),p=u*u+f*f;p<s&&p<(i+t)**2&&(s=p,o={d:dt(p),side:(f*(h.x-l.x)-u*(h.z-l.z)<0?-1:1)*dt(p),pt:l.clone().lerp(h,d),dx:u,dz:f,w:i,name:r,y:P(l.y,h.y,d)})}return o}function Ac(n,e){const t=Ze(n,e);return t?G(t.y,re(n,e)):re(n,e)}function n2(n,e){const t=y(0,1,0);let s=ae(72729);function o(i,r,c){return!(Ze(i,r,c*.39)||Me(i,r)>.16||Yt(Ss,i,r)>.24||Me(i+c,r)+Me(i-c,r)+Me(i,r+c)+Me(i,r-c)>.43)}function a(i,r,c,l,h){const d=re(i,r),u=c*.5;if(d<Ne(i,r)-.61||!o(i,r,u)||ts(i,r)>2.3||e.blocked(i,r,d+.14,u*.41))return;const f=c*h,p=c*(.54+.37*s()),g=f*(.27+s()*.23),b=Y0(i,r).lerp(t,.83).normalize(),v=new at().setFromUnitVectors(t,b).multiply($(.18*s()-.09,l,.22*s()-.11)),w=s()<.62,k=c<1.72?w?"moss":"bank":s()<.43?"gneiss":"ledge",x=w?14739887:15591135;if(n.add(k,y(i,d+g-f*.5,r),v,[c,f,p],K(x,1.23+s()*.57),be(20*s()),!0),g>.43&&e.disk(i,r,_(c,p)*.364,d-f*.74,f*1.19,g>1),!(c<1.02))for(let S=0;S<7;S++){const M=B*s(),q=u*(.54+.56*s()),F=i+T(M)*q,C=r+z(M)*q,L=re(F,C);if(L<Ne(F,C)||!o(F,C,.13)||ts(F,C)>1.69)continue;const A=s()<.67;n.add(A?"fern":"flower",y(F,L-.078,C),$(.14*z(M),s()*B,.13*T(M)),.69+s()*.9,K(A?14216615:16378348,.81+.42*s()),S)}}for(const[i,r,c,l,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=ae(be(i*7941+r*1757));for(let d=0;d<l;d++){const u=d?c*(.32+1.06*s()):0,f=s()*B,p=c*(d?.14+.6*s():1);a(i+u*T(f),r+u*z(f),p,h+s()*.47-.17,.41+.41*s())}}for(let i=0;i<74;i++){s=ae(71649+i*117);const c=i%2===0?7.42+s()*24.7:-9.21-s()*22.81,l=44+.48*s()+(1-G(0,c)*.027)*s()*6.42,h=re(c,l);if(!o(c,l,2.42)||h<1.2)continue;const d=1.55+s()**1.4*6.87,u=.51+1.12*s(),f=_(19,h+13)*(.42+.57*s()),p=i%3?"granite":"gneiss",g=-.34+s()*.76;n.add(p,y(c,h-f+u,l),$((s()-.5)*.26,g,(s()-.5)*.41),[d,f,2.85+d*.55],K(15719618,1.18+s()*.66),i);for(let b=0;b<3;b++)n.add("fern",y(c+(s()-.5)*d*.31,h+.05,l+s()),s()*B,1.16+s()*.92,K(11849859,.86+s()*.56),b)}for(const i of p0){const r=Us(i,.883);for(let c=1;c<r.length;c++){const l=r[c],h=r[c-1];if(J(l.x,l.z)<16||(s=ae(be(17913+l.x*157.26+l.z*614.51)),s()>.482||Ze(l.x,l.z,.31)))continue;const d=Math.atan2(l.z-h.z,l.x-h.x)+E*.5,u=(s()>.51?-1:1)*i.width*P(.68,1.23,s()),f=1+be(5*s()),p=d+s()*1.24;for(let g=0;g<f;g++){const b=l.x+u*T(d)+(s()-.5)*.71,m=l.z+u*z(d)+(s()-.5)*.71,v=re(b,m),w=Me(b,m);if(v<Ne(b,m)||Yt(Ss,b,m)>.2||ts(b,m)>1.12)continue;const k=.054+s()**1.7*(w>.55?.142:.48),x=k*(.37+s()*.32),S=Y0(b,m),M=new at().setFromUnitVectors(t,S);M.multiply($(s()*.22,p+s()*.62,s()*.13));const q=s()>.43?15721679:13618613;n.add(g%4?"bank":"moss",y(b,v-.153*x,m),M,[k,x,k*(.42+.64*s())],K(q,.88+.57*s()),c+g,!0)}}}}function r2(n,e){const t=ae(5681);function s(l,h,d,u){const f=h0(u);return(p,g,b,m,v=1,w=0,k=16777215,x=1,S=0)=>{const M=y(g,b,m).applyQuaternion(f).add(y(l,h,d)),q=f.clone().multiply(h0(w));if(n.add(p,M,q,v,K(k,x),S),["barrel","ladder","stump"].includes(p)&&b<.42){const F=Array.isArray(v)?v[1]:v*(p==="barrel"?.89:p==="ladder"?1.27:.55);e.disk(M.x,M.z,p==="stump"?.32:.285,M.y-.14,F+.12,!1)}}}const o=s(0,12,0,0);o("bucket",.084,.762,.168,1.145,.17,14735816,1.14),o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,$(-.59,.42,.03));const a=s(-4.23,12,9.19,-.29);a("basket",.04,.613,.294,1.89,0,15650448,1.27),a("basket",-.07,.873,.291,1.57,.34,15458221,1.28),a("pot",-.67,.03,-.74,1.15,.39,8411208);const i=ho[0],r=s(i.x,i.y,i.z,i.rot);r("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),r("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),r("axe",-4.67,.779,4.08,1.26,$(.09,1.27,-1.99),11843006),r("stool",-1.3,.14,2.42,1.14,-.61,16767656),r("hammer",-1.42,1.184,1.14,1.63,$(-.22,.25,E*.5),14209215,1.27),r("hammer",1.94,.135,4.21,1.43,$(0,.25,-.31)),r("basket",-4.18,1.141,1.23,1.41,.21),r("bucket",1.21,.14,2.41,1.26,.52,12565169),r("barrel",4.71,.14,2.08,.95,1.65,12034443),r("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),r("ladder",-2.69,.14,-1.69,1.35,1.42),r("broom",-1.94,.14,2.88,1.12,$(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;r("splinter",h,.018,d,.37+t()*.57,t()*B,14729367,1.32,l)}for(let l=1;l<ho.length;l++){const h=ho[l],d=s(h.x,h.y,h.z,h.rot),u=h.d*.5,f=h.w*.5,p=l%2===0?1:-1;l%3!==1&&d("barrel",(f-.71)*p,.052,u+.96,.77+t()*.32,t()*B,11707016,1.09,l),l>1&&(l%4===1||l===3)&&d("ladder",(f-.5)*p,.032,u+1.29,.99+t()*.21,-.23,11970186,1.38),d(l%3===2?"stool":"basket",(f-.72)*-p,.074,u+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&d("bucket",(f-1.29)*p,.091,u+1.26,1.14,B*t(),13812654),d("broom",1.03*p,.065,u+1,.87+t()*.14,$(-.42,.27,-.26*p),13548196),l%3===0&&d("pot",1.74*-p,.092,u+1.34,1.02,3.8*t(),12238761)}const c=s(u0.x,12,u0.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",T(h)*1.17,-.047,z(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],$(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=l>3;for(let u=0;u<(d?6:3);u++)o(u===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*B,14218145,1.18,u)}}function c2(n){const e=ae(7441),t=y(0,1,0);function s(o,a,i,r,c){const l=re(o,a),h=ts(o,a);if(l<Ne(o,a)-.042||h>.9||Yt(Ss,o,a)>.23||Me(o,a)>.41||Ze(o,a,.47))return;const d=Y0(o,a).lerp(t,r==="root"?.11:.75).normalize(),u=new at().setFromUnitVectors(t,d).multiply(h0(e()*B)),f=.81+e()*.73,p=r==="fern"?14808493:r==="flower"?16378865:15458001;n.add(r,y(o,l-(r==="root"?.032:.026)*i,a),u,i,K(p,f),c)}for(const o of p0){const a=Us(o,1.56);for(let i=1;i<a.length;i++){const r=a[i],c=a[i-1];if(J(r.x,r.z)<19)continue;const h=Math.atan2(r.z-c.z,r.x-c.x);for(const d of[-1,1]){if(e()<.32)continue;const u=h+E*.5*d,f=Yt(Q0,r.x,r.z)>.27||o.name==="bamboo"||o.name==="brook",p=f||e()>.51?"fern":"flower";for(let g=0;g<(p==="fern"?2:3);g++){const b=o.width*(.96+e()*.41),m=r.x+T(u)*b+e()-.5,v=r.z+z(u)*b+e()-.5;s(m,v,(p==="fern"?.71:.85)+e()*(f?1.05:.79),p,be(30*e()))}e()<.19&&s(r.x+T(u)*(o.width+.29),r.z+z(u)*(o.width+.29),.56+e()*.69,"root",i)}}}for(let o=0;o<9300;o++){const a=e()*260-130,i=e()*229-134;if(J(a,i)<23||xe(.11*a,.13*i)<-.14)continue;const r=Yt(Q0,a,i)>.16,c=r||e()>.43?"fern":e()>.28?"flower":"splinter";s(a,i,.78+e()*(r?1.27:.81),c,o)}for(const[o,a,i]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let r=0;r<22;r++){const c=e()*B,l=e()*2.25;s(o+T(c)*l,a+z(c)*l,i*(.84+e()*.61),r%5?"fern":"flower",r)}}const Ks=n=>be(n/8);class l2{bins=new Map;ray=new Sr;local=new Sr;target=y();a=y();b=y();c=y();hit=y();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),a={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let i=Ks(s.min.x);i<=Ks(s.max.x);i++)for(let r=Ks(s.min.z);r<=Ks(s.max.z);r++){const c=i*1024+r;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(a)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a,b:i,c:r,local:c,hit:l}=this,h=o.at(s+.21,this.target),d=Ks(_(e.x,h.x)),u=Ks(G(e.x,h.x)),f=Ks(_(e.z,h.z)),p=Ks(G(e.z,h.z)),g=++this.tick;for(let b=d;b<=u;b++)for(let m=f;m<=p;m++){const v=this.bins.get(b*1024+m);if(v)for(const w of v){if(w.stamp===g)continue;w.stamp=g;const{mesh:k,bounds:x}=w;if(_(e.y,h.y)>x.max.y||G(e.y,h.y)<x.min.y||!o.intersectsBox(x))continue;c.copy(o).applyMatrix4(w.local);const S=k.index,M=k.attributes.position,q=S?.count??M.count;for(let F=0;F<q;F+=3){if(a.fromBufferAttribute(M,S?S.getX(F):F),i.fromBufferAttribute(M,S?S.getX(F+1):F+1),r.fromBufferAttribute(M,S?S.getX(F+2):F+2),!c.intersectTriangle(a,i,r,!1,l))continue;const C=l.applyMatrix4(w.world).distanceTo(e);if(!(C<.025||C>s+.18)&&(s=G(.17,C-.172),s<=.17))return .17}}}return s}}const ys=9,Pa=(n,e)=>Math.floor(n/ys)*1024+Math.floor(e/ys);class Cc{sight=new l2;floor=Ac;terrain=re;water=Ne;limit=(e,t)=>W(e)<=152&&t<=110&&t>=-179;support=(e,t)=>G(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,a,i){const r={x:e,z:t,y:s,hw:o*.5,hd:a*.5,c:T(i),s:z(i)},c=J(o,a)*.5;for(let l=Math.floor((e-c)/ys);l<=Math.floor((e+c)/ys);l++)for(let h=Math.floor((t-c)/ys);h<=Math.floor((t+c)/ys);h++){const d=l*1024+h;this.treads.has(d)||this.treads.set(d,[]),this.treads.get(d).push(r)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const a=this.treads.get(Pa(e,t));if(a)for(const i of a){if(i.y<=o||i.y>s+.32)continue;const r=e-i.x,c=t-i.z;W(r*i.c-c*i.s)<=i.hw&&W(r*i.s+c*i.c)<=i.hd&&(o=i.y)}return o};cells=new Map;add(e){const t=J(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/ys);s<=Math.floor((e.x+t)/ys);s++)for(let o=Math.floor((e.z-t)/ys);o<=Math.floor((e.z+t)/ys);o++){const a=s*1024+o;this.cells.has(a)||this.cells.set(a,[]),this.cells.get(a).push(e)}}box(e,t,s,o,a,i,r=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+i,hw:o*.5,hd:a*.5,c:T(r),s:z(r),round:!1,camera:c})}disk(e,t,s,o,a,i=!0){this.add({x:e,z:t,y0:o,y1:o+a,hw:s,hd:s,c:1,s:0,round:!0,camera:i})}wall(e,t,s,o,a=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,_(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+W(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),a)}hit(e,t,s,o){const a=e-o.x,i=t-o.z;if(o.round){const f=a*a+i*i,p=o.hw+s;if(f>=p*p)return null;const g=dt(f);return{x:g>0?a/g:1,z:g>0?i/g:0,len:p-g}}const r=a*o.c-i*o.s,c=a*o.s+i*o.c;if(W(r)>o.hw+s||W(c)>o.hd+s)return null;const l=r-R(r,-o.hw,o.hw),h=c-R(c,-o.hd,o.hd),d=dt(l*l+h*h);if(d>s)return null;if(d>1e-5)return{x:(l*o.c+h*o.s)/d,z:(h*o.c-l*o.s)/d,len:s-d};if(o.hw-W(r)<o.hd-W(c)){const f=r<0?-1:1;return{x:o.c*f,z:-o.s*f,len:s+o.hw-W(r)}}const u=c<0?-1:1;return{x:o.s*u,z:o.c*u,len:s+o.hd-W(c)}}blocked(e,t,s,o=.37,a=1.6,i=!1){const r=this.cells.get(Pa(e,t));if(r){for(const c of r)if(!(i&&!c.camera||s>=c.y1||s+a<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const a=this.cells.get(Pa(e.x,e.z));if(!a)break;let i=0;for(const r of a){if(e.y+.16>=r.y1||e.y+s<=r.y0)continue;const c=this.hit(e.x,e.z,t,r);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),i++)}if(!i)break}}move(e,t,s,o=.355,a=!1){const i=G(1,Math.ceil(J(t,s)/.134)),r=t/i,c=s/i,l=y();for(let h=0;h<i;h++){l.copy(e);let d=!1;for(let u=0;u<3;u++){if(u===1&&W(r)<1e-6||u===2&&W(c)<1e-6)continue;e.copy(l),u!==2&&(e.x+=r),u!==1&&(e.z+=c),this.push(e,o);const f=this.support(e.x,e.z),p=f-l.y;if(!this.limit(e.x,e.z)||p>.33||!a&&p<-.73)continue;const g=e.x-l.x,b=e.z-l.z,m=J(g,b);if(!(m<1e-6||m>G(.34,.27+W(r)+W(c)))){if(p>m*.68&&!Ze(e.x,e.z,.36)){const v=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),w=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),k=(v*g+w*b)/(.58*m);if(k>1.11&&Me(e.x,e.z)<.71||k>1.67||p>m*2.36+.037)continue}if(!(!a&&p<-.025&&p<-.89*m&&this.support(e.x+.36*g/m,e.z+.36*b/m)<f-.724)){(!a||p>0)&&(e.y=f),d=!0;break}}}d||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const a=e.x+t.x*o,i=e.z+t.z*o,r=e.y+t.y*o;if(G(this.terrain(a,i)+.18,this.water(a,i)+.117)>r||this.blocked(a,i,r-.12,.15,.27,!0)){s=G(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const h2=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function Lc(n){const e=ae(19392);for(const[t,s,o,a]of h2){const i=5+Math.floor(e()*6);for(let r=0;r<i;r++){const c=r===0?o:o*(.13+e()**1.6*.48),l=B*e(),h=r===0?0:o*(.81+e()*1.5),d=t+T(l)*h,u=s+z(l)*h,f=Ne(d,u),p=r===0?a:c*P(-.36,.47,e());f<re(d,u)+.13||Me(d,u)>.04||Ze(d,u,.51)||n(d,u,f,c,p)}}}function d2(){const n=Rn.slice(),e=Dn.slice(),t=new Float32Array(st.length);function s(o,a,i,r,c){const l=Math.round((o-co)/Rt),h=Math.round((a-lo)/Rt),d=Math.ceil((1.35+3.81*r)/Rt),u=h*_e+l,f=Rn[u],p=Dn[u];for(let g=h-d;g<=h+d;g++)for(let b=l-d;b<=l+d;b++){const m=g*_e+b,v=co+b*Rt-o,w=lo+g*Rt-a,k=f*v+p*w,M=(v*p-w*f+xe(o*.86+k*.47,a)*.17)/(.24+r*.85+G(0,k)*.22),q=k/(k<0?.32+r*1.31:.82+3.71*r),C=(1-j(.06,1.47,J(q,M)))*R(.74+c*.87)*j(.08,.52,r);t[m]=G(t[m],C);const L=M*C*(1.91-2.78*j(-.11,.35,q));n[m]+=p*L+f*C*.28,e[m]+=f*-L+p*C*.28}}return Lc(s),o=>{const a=n[o],i=e[o],r=R(J(a,i),.31,1.59);return[a/r,i/r,t[o],r]}}function u2(n,e){const t=n.terrain(),s=64,o=[];function a(c){const l=[],h=(d,u)=>u*(s+1)+d;for(let d=0;d<s;d+=c)for(let u=0;u<s;u+=c){const f=u===0||d===0||u+c===s||d+c===s,p=h(u,d),g=h(u,d+c),b=h(u+c,d+c),m=h(u+c,d);if(!f){l.push(p,g,m,g,b,m);continue}const v=h(u+c/2,d+c/2),w=(k,x,S)=>{const M=S?c:1;for(let q=0;q<M;q++)l.push(k+(x-k)*q/M,k+(x-k)*(q+1)/M,v)};w(p,g,u===0),w(g,b,d+c===s),w(b,m,u+c===s),w(m,p,d===0)}return new sr(l,1)}const i=a(2),r=a(4);for(let c=0;c<_e-1;c+=s)for(let l=0;l<_e-1;l+=s){const h=new us,d=[],u=[],f=[],p=[],g=[];for(let b=0;b<=s;b++)for(let m=0;m<=s;m++){const v=(b+c)*_e+m+l,w=co+(m+l)*Rt,k=lo+(b+c)*Rt,x=jt[v];d.push(w,x,k);const S=Y0(w,k);f.push(S.x,S.y,S.z);let M=0;for(const L of[2,6,14,30])v<_e*L||v>=jt.length-_e*L||(M+=R(((jt[v-L]+jt[v+L]+jt[v-_e*L]+jt[v+_e*L])*.25-x)/(L*.55)));let q=G(.31,1-M*.32);const F=1+ht(.08*w,.08*k)*.27;q*=F,u.push(q,q,q);const C=j(16,48,w)*j(58,2,k)*j(-80,-12,k);if(p.push(oo[v],a0[v],Q0[v],R(Ss[v]+C*.92)),m&&b&&J(w-.25,k-.25)>1.22){const L=m+(s+1)*b,A=L-s-2;g.push(A,L-1,A+1,A+1,L-1,L)}}h.setAttribute("position",Je(d,3)),h.setAttribute("normal",Je(f,3)),h.setAttribute("color",Je(u,3)),h.setAttribute("mask",Je(p,4)),h.setIndex(g),Qs(h,t,e).name="Land · "+c+","+l,h.computeBoundingSphere(),g.length===s*s*6&&o.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(c,l=!1)=>{const h=l?1/0:[37,54,72,103][n.quality];for(const d of o){const u=d.at.distanceTo(c),f=u<h?d.full:u<h*1.87?i:r;d.geo.index!==f&&d.geo.setIndex(f)}}}const f2=n=>Array.from({length:n},(e,t)=>t);function p2(n,e){const t=ae(n),o=new Dl(1,e).getAttribute("position"),a=new js,i=1.3+t()*.82,r=t()*100,c=t()*.35-.18;for(let u=0;u<o.count;u++){const f=o.getX(u),p=o.getY(u),g=o.getZ(u),b=ht((f*2.2+p)*i+r,g*3.31-.61*p),m=1/dt(G(.11,1-(.35+.12*m2(n))*(1-G(W(f),W(p),W(g))))),v=(.97+b*.21)*m,w=f*v+c*p,k=p*v+.055*xe(f*6,g*6),x=g*v,S=.63+.41*j(-.64,.05,k)+b*.19;a.vertex(w,k,x,f,p,16777215,S),a.idx.push(u)}const l=a.geometry(),h=l.getAttribute("normal"),d=l.getAttribute("position");for(let u=0;u<d.count;u++){const f=y(d.getX(u),d.getY(u),d.getZ(u)).normalize(),p=y(h.getX(u),h.getY(u),h.getZ(u)).lerp(f,.57).normalize();h.setXYZ(u,p.x,p.y,p.z)}return l}const m2=n=>xe(n*1.734,n*.735)*.5+.5;function b2(n,e,t,s){let o=ae(1542424557),a=ae(72635);const i=(m,v)=>P(m,v,o()),r={tips:[],ledges:[],outcrops:[]},c=ae(810),l=new cc(92),h=m=>new Kt(1.01,1.055,1.185).multiplyScalar(m),d=(m,v,w,k,x,S,M,q,F,C=0)=>{s.add(m,y(v,w,k),$((a()-.5)*.17,x,C),[S,M,q],h(F))},u=(m,v,w,k,x,S,M,q=!1)=>{const L=i(-.4,.4)*x,A=i(-.36,.36)*S,D=o()*B,H=K(o()>.4?16774631:14739962,i(.74,1.18)),V=o(),Q=f2(25).map(()=>i(.82,1.2)),I=l.get(m,v).shape(o()>.42?"cliff":"crag"),N=I.start,O=i(.43,.79),Y=i(2,15),se=V*.5-.25,Z=Y*3.92,ie=R(.48+.58*xe(Z,.18),.12,.94),de=j(.12,.41,V)*j(.14,.54,ie),we=re(m,v),ue=k+_(1.91,x*.22);for(let te=0;te<=35;te++){const oe=te/35,Re=z(oe*17+D)*.037+xe(Y,oe*6.6)*.071,Fe=j(.69,.83,T((oe+D)*31.5))*.056,Ae=P(1.16,O,j(.03,.96,oe))+Re+.013*z(oe*47)+Fe;for(let fe=0;fe<=25;fe++){const ge=D+fe*B/25,Te=z(ge),U=T(ge),ce=ht(Te*3.7+Y+oe*.86,U*3.7-oe*1.35),ke=z(5*ge+2.4*se*oe)-.51*T(ge*3+3.1*ce),De=R(.89+.111*xe(Te*1.7+Y,U*1.4-V)+se*Te*.25,.66,.97),ze=j(De,1.024,oe),me=P(.984,ie,ze),ve=1/dt(1-.58*(1-G(Te*Te,U*U))),X=Ae*Q[fe%25]*ve+.21*ce+.091*ke,le=te===35?0:G(.037,X*me),Ce=(.025*ce+.008*xe(oe*7.2,fe%25))*(k-w),ct=R(ce*.19+.46+Te*se+.22*z(ge-V*6.18)),Se=te===35?0:P(Ce,(ct-.74)*_(5,x*.61),j(.86,1,oe)),$t=P(w,ue,oe)+Se,ps=j(.08,.82,oe)*j(1.011,.8,oe),Ys=m+Te*le*x+L*oe+ps*x*.122*z(oe*6+D),g0=v+U*le*S+A*oe+ps*S*.21*T(oe*6+D),ii=(.66+.37*j(.05,.57,oe))*(.874+.32*ce+.12*ke);if(I.vertex(Ys,$t,g0,fe/25,oe,H,ii),fe>0&&te>0){const _t=N+te*26+fe,Bo=_t-25-2;I.quad(Bo,Bo+1,_t,_t-1)}if(fe<25&&$t>we+7&&x>2.48&&le>.095&&te>35*.41&&te<35&&(te===34&&de>.3&&c()<.17||te<34&&c()<.026)){const _t=(.73+c()**1.8*2.2)*R(x*.24,.54,1.42);r.ledges.push([Ys-Te*_t*.031,$t-_t*.08,g0-U*_t*.031,_t])}}}if(o()>.16||q){const te=R(x*i(.4,.78),2.6,8);de>.12&&r.tips.push([m+L,ue-.21,v+A,te*(.44+.71*de)])}if(x>2.4&&k>w+17){const te=re(m,v),oe=k-te,Re=Math.atan2(-m,-v-14)+(a()-.5)*.55,Fe=x>5.7?4:2;if(oe>8)for(let Ae=0;Ae<Fe;Ae++){const fe=.09+.76*(Ae+a()*.72)/Fe,ge=(oe*fe+te-w)/(k-w),Te=Re+(Ae%2?.49:-.53)+(a()-.5)*.47,U=P(1.09,O*.88,ge),ce=U*(.36+a()*.26),ke=m+L*ge+x*ce*z(Te),De=v+A*ge+S*ce*T(Te),ze=x*U*(1.27+a()*.49),me=_(ze*1.81,oe*(.26+.28*a())),ve=te+fe*oe-.29*me;if((ke+56)**2+(De+53)**2<70||Me(ke,De)>.028||Ze(ke,De,G(1,ze*.35)))continue;const X=a()>.54?"ledge":a()>.46?"granite":"gneiss";d(X,ke,ve,De,Te,ze,me,S*U,1.18+a()*.44,(a()-.5)*.23)}}q&&t.disk(m,v,_(x,S)*.79,w,k-w,!0)},f=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[m,v,w,k,x]of f){const S=5+be(o()*4);for(let M=0;M<S;M++){const q=o()*B,F=M===0?0:i(.45,1.18),C=m+k*z(q)*F,L=v+x*T(q)*F,A=M===0?.76:i(.21,.59);Me(C,L)>.1||Ze(C,L,k*A+2)||[0,1,2,3,4,5,6,7].some(D=>Me(C+T(D*E/4)*k*A,L+z(D*E/4)*x*A)>.17)||u(C,L,re(C,L)-21,M?P(w,re(C,L),i(.16,.47)):w,k*A,x*A,!0,!0)}}l.finish(n,e,"Granite needles");function p(m,v,w,k,x,S,M=0,q=!0){const F=be(o()*4),C=K([13949150,15658468,14475750,13684943,15921895][be(o()*5)],i(.89,1.33)),L=$(i(-.22,.22),o()*B,i(-.19,.19));if(M===2){const A=a()>.44?"ledge":a()>.47?"granite":"gneiss",D=w<-103&&m>64?m>100?-E*.5:E*.5:0,H=$((a()-.5)*.094,D+(a()-.5)*1.1,(a()-.5)*.143),V=G(1,_(4,Math.ceil(x/k*.566))),Q=2.24*k,I=S*1.96;for(let N=0;N<V;N++){const O=x*2/V,Y=v-x+(N+.5)*O;s.add(N%2?"ledge":A,y(m,Y,w),H,[Q*(.86+a()*.25),O*1.15,I],h(1.25),0,!0)}}else{const A=M?"moss":"bank",D=F+be(a()*5);s.add(A,y(m,v,w),L,[2.07*k,2.09*x,S*2.13],C.multiplyScalar(1.33),D,!0)}if(q&&x>.46&&k>.32&&v+x>re(m,w)+.31&&t.disk(m,w,_(k,S)*.84,v-x,x*1.9,x>1.1),x>1.9){const A=y(0,x*.61,0).applyQuaternion(L).add(y(m,v,w));Ze(A.x,A.z,1.3)||r.outcrops.push([A.x,A.y,A.z])}}const g=m=>{o=ae(179233+Math.imul(31991,m)),a=ae(617+Math.imul(38567,m))};for(let m=0;m<6400;m++){g(m);const v=i(-147,149),w=i(-172,106),k=re(v,w),x=ts(v,w),S=Yt(Q0,v,w);if(J(v,w)<31||Me(v,w)>.05||Ze(v,w,2)||x>1.95||S<.32&&x<.5&&ht(v*.071,w*.071)<.19&&o()>.059)continue;const M=(x>.8?.58:.18)+o()**2*(x>.75?2.15:.85);Me(v+M,w)+Me(v-M,w)+Me(v,w+M)+Me(v,w-M)>.14||W(k-Ne(v,w))<1.9&&S>.88&&o()>.52||p(v,k-.21*M,w,M,M*i(.49,1.37),M*i(.77,1.22),o()>.24?0:1)}for(let m=0;m<12800;m++){g(8e3+m);const v=i(-80,103),w=i(-86,77),k=re(v,w),x=k-Ne(v,w);if(x<-1.4||x>1.3||Me(v,w)>.01||Ze(v,w,1))continue;const S=.1+o()**2*1.17;Me(v+S,w)+Me(v-S,w)+Me(v,w+S)+Me(v,w-S)>.22||p(v,k-.09*S,w,S,S*i(.39,.96),S*i(.68,1.35),o()<.28?1:0)}g(22e3);for(const[m,v]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const w=m===-56?7:m===0?-13:m===-61?40:13,k=m===-56?32:m===0?20:m===-61?16:29;for(const x of[-1,1])for(let S=0;S<29;S++){const M=k*(.2+o()*.91),q=i(.87,3.86),F=m+x*((m===-56?6.37:m===0?7.1:4.7)+o()*6.7+q),C=v+o()*3;Ze(F,C,q+1.8)||p(F,w+M*.41,C,q,M*.66,q*i(.73,1.3),2)}}p(-86,re(-86,43)-.274,43,3.8,2.4,3.1,1),p(-88,re(-88,46)-.081,46,1.4,1.15,1.45,0),p(-83,re(-83,44)-.157,44,1.6,1.16,1.34,0);for(const m of[-1,1])for(let v=0;v<34;v++){const w=i(-137,-103),k=i(1.15,3.96),x=(m===1?132:78)-m*(k*.62+i(.44,5.1));let S=re(m===1?133.5:77,w)-i(.52,5.67);W(w+123.5)<k+2.3?S=_(S,33-k*.74):S+=i(-1.47,3.33),m===-1&&w>-124&&(S=_(S,35.9-k*.55)),!(S<16.3||Me(x,w)>.025)&&p(x,9+(S-9)*.37,w,k,(S-9)*.63,k*i(.82,1.51),2,!1)}for(const[m,v,w,k,x]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const S=w-k;d("strata",m,w-S*.41-1,v-3.21,0,1.58*x,.36*S,4.4,1.19,.016);for(const M of[-1,1])for(let q=0;q<4;q++){const F=S*(.26+a()*.215),C=m+M*x*(.816+a()*.24),L=v-.73+a()*.73;d(q===0?"gneiss":q%2?"ledge":"granite",C,k+S*q*.202-F*.143,L,-M*.46,x*(.64+a()*.36),F,.58*x,1.25+a()*.18,.12*M)}}g(23102);const b=hr.find(m=>m.name==="board").path;for(let m=21;m<b.length-10;m+=4){const v=b[m],w=b[m+1],k=Math.atan2(v.z-w.z,w.x-v.x),x=z(k),S=T(k),M=4.42+o()*1.33,q=v.x-x*M,F=v.z-S*M,C=v.y+4.75+o()*6.33,L=13.13+o()*8.16,A=3.22+o()*3.22;d(m%3?"ledge":"granite",q,C-L,F,k,A,L,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&r.ledges.push([q+x,C-.48,F+S,3.54+o()*2.17]);const D=M-1.13,H=v.y+2.91+o()*4.1,V=o()-.5;if(m%3){d("moss",v.x-D*x,H-2.7,v.z-D*S,k+.21*V,3.63,2.75,2.35,1.52,.19*V);for(let Q=0;Q<4;Q++){const I=D-1+.4*o();s.add("fern",y(v.x-I*x+S*(o()-.5)*1.74,H-.36+o()*.41,v.z-I*S-x*(o()-.5)*1.76),o()*B,.71+o(),h(1.26),Q)}}}g(24125),d("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let m=0;m<=8;m++){const v=-63.3+m*1.87,w=-51.12+o()*.78,k=29.67+o()*.98,x=2.41+o()*1.42,S=4.23+o()*5.21;d(m%2?"granite":"ledge",v,k-S,w,(o()-.5)*.28,x,S,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[m,v,w,k,x,S]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])d("gneiss",m,w-S,v,.14,k,S,x,1.61,.046),k>4.46&&r.ledges.push([m,w-.65,v+.22,2.3+o()*2.16]);return g(26600),Lc((m,v,w,k,x)=>{const S=.71*k;p(m,w+x-S*.84,v,k,S,k*(.68+.66*o()),o()<.56?1:0,x>.32)}),r}const Oe=13013584,rt=4276286,Pc=10266286,Rc=[];function g2(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of Rc.splice(0)){if(o.y<6)continue;const a=Math.floor(o.x+160),i=Math.floor(o.z+188);for(let r=Math.max(0,i-8);r<=Math.min(319,i+8);r++)for(let c=Math.max(0,a-8);c<=Math.min(319,a+8);c++){const l=(r*320+c)*2,h=(c-159.5-o.x)**2+(r-187.5-o.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,o.toArray(e,l*4)):(t[l+1]=h,o.toArray(e,(l+1)*4)))}}const s=new xa(e,320*2,320,Z1,ec);return s.needsUpdate=!0,s}function Ho(n,e,t,s,o=1,a=!1){const i=n.frame(e,t,s),r=o,c=i.point(0,0,0);Rc.push(new no(c.x,c.y,c.z,o));const l=[];for(let h=0;h<=9;h++){const d=h/9*E;l.push([(.5-h/9)*.68*r,(.145+.13*z(d))*r])}i.loft(l.reverse(),"lamp",a?16764802:14170389,14,(h,d,u)=>{const f=.94+.06*T(14*d);return h.x*=f,h.z*=f,.51+.65*z(E*u/9)});for(let h=1;h<9;h++){const[,d]=l[h];i.ring(0,l[h][0],0,d,d,.007*r,"dark",14650977,12,3)}for(const h of[-1,1])i.cyl(0,h*.355*r,0,.154*r,.087*r,"dark",14136724,12),i.cyl(0,h*.39*r,0,.147*r,.014*r,"bronze",Oe,12);i.cyl(0,.56*r,0,.012*r,.34*r,"fiber",10978119,6),i.cyl(0,-.45*r,0,.02*r,.18*r,"fiber",14987361,6),i.ball(0,-.52*r,0,.042*r,.042*r,.042*r,"bronze",Oe,7),i.cyl(0,-.652*r,0,.05*r,.227*r,"fiber",12464408,7,.018*r)}function Go(n,e,t,s,o=.35,a=.74,i=!1){const r=n.frame(e,t,s),c=13938566;r.loft([[0,0],[.01,o*.86],[a*.42,o],[a*.68,o*.98],[a,o*.9],[a,o*.83],[i?.083:a-.014,o*.8],[i?.083:a-.014,.001]],"wood",c,16,(l,h,d)=>d>=6?.44:1);for(const l of[.12,.78,.9])r.cyl(0,l*a,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",rt,16);if(r.ring(0,a,0,o*.87,o*.87,.018,"timber",c,16,4),a>.45)for(let l=0;l<14;l++){const h=B*l/14,d=(u,f)=>y(T(h)*o*u,f*a,z(h)*o*u);r.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function Ro(n,e,t,s,o=1,a=!1){const i=n.frame(e,t,s),r=[[0,.17],[.07,.21],[.27,.285],[.38,.295],[.46,.254],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]];i.loft(r.map(([c,l])=>[c*o,l*o]),"bronze",a?5648678:5717294,15,(c,l,h)=>h>9?.13:.92+.12*z(2*l)),a&&(i.cyl(0,.612*o,0,.212*o,.08*o,"linen",11285018,12,.128*o),i.ring(0,.575*o,0,.177*o,.177*o,.012*o,"fiber",13474659,14,3))}function m0(n,e,t,s,o=.78,a=.65,i=.67){n.box(e,t+a/2,s,o,a,i,"wood",13153686);for(const r of[-1,1]){for(const c of[-1,1])n.box(e+r*(o*.5-.048),t+a/2,s+c*i*.5,.1,a+.04,.054,"timber");n.box(e,t+.08,s+r*i*.5,o,.103,.046,"timber",14273976),n.box(e,t+a-.08,s+r*i*.5,o,.11,.048,"timber",15326142),n.box(e+r*o/2,t+a*.54,s,.046,a*.97,i*.17,"timber")}}function Ra(n,e,t,s,o,a,i,r=!0){const c=n.frame(e,s,t,i);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*o/2,-.13,h*.44),y(l*o/2,a+.17,-h*.055),.049,.039,"wood");c.cyl(l*o/2,a-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-o/2-.22,a,0),y(o/2+.22,a,0),.043,.045,"wood"),r)for(let l=0;l<3;l++){const h=o*.24,d=(l-1)*o*.3,u=[1.03,.83,1.21][l];c.patch("linen",[14602681,6651533,11032374][l],12,5,(f,p,g)=>g.set(d+(f-.5)*h,a+.05-(1-p)*u+.021*z(f*8),.07+.035*z(f*19+l)+.12*(1-p)*z(2+f*6)),h,u,(f,p)=>.87+.09*T(f*19)+.12*p)}}function Qi(n,e,t,s,o,a,i,r=34){n.cyl(e,t+.025,s,o,.06,"wood",12818787,20);for(let l=0;l<3;l++)n.ring(e,t+.054+l*.027,s,o+l*.012,o+l*.012,.022,"fiber",13740394,22,5);const c=ae(Math.round(e*1e3+t*100));for(let l=0;l<r;l++){const h=B*c(),d=o*Math.sqrt(c())*.92;n.ball(e+T(h)*d,t+.074+a*(1-d/o)+c()*.03,s+z(h)*d,.048,.038,.069,"plain",K(i,.72+c()*.41),5,$(.1,c()*B,0))}}function Dc(n,e,t,s=.026,o=7,a=12820592){const i=t.clone().sub(e),r=i.length(),c=n.frame(e.x,e.y,e.z,new at().setFromUnitVectors(y(0,1,0),i.normalize()));c.cyl(0,r*.5,0,s*.85,r,"fiber",a,6);const l=G(4,Math.ceil(o*r*7));for(let h=0;h<2;h++){const d=[];for(let u=0;u<=l;u++){const f=u/l*o*r*B+h*E;d.push(y(z(f)*s*.67,u/l*r,T(f)*s*.67))}c.tube(d,s*.49,"fiber",K(a,1.03+.13*h),4)}}function na(n,e,t,s,o=5){const a=ae(Math.floor(382*e+12*t));for(let i=0;i<o;i++)for(let r=0;r<o-i;r++){const c=e+(r+i*.5-o*.5)*.196,l=t+.12+i*.171,h=s+.31+a()*.14;n.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),n.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function Ec(n,e,t,s,o){const a=n.frame(e,t,s,$(.09,0,o));a.cyl(0,1.012,0,.022,.245,"dark",15520942,8),a.cyl(0,1.14,0,.027,.03,"bronze",Oe,8),a.box(0,.887,0,.164,.043,.044,"bronze",Oe),a.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const os=(n,e,t=0,s=1)=>({...ka[n],reach:e,drift:t,spray:s}),dr=[{...os(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...os(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...os(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...os(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...os(1,4.79,-.33),w:14.73,z:45.02},{...os(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...os(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...os(2,4.42,.95),z:-109.62,w:11.3},{...os(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...os(3,5.19,-.47),z:-128.61,w:8.37},{...os(3,3.68,1.02,.62),x:110.08,w:2.87}],ur=[1,4,7,9].map(n=>{const e=dr[n];return new Ie(e.x+e.drift,e.z+e.reach,e.bottom)}),v2=`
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
}`,y2=gt+Ns+`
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
`;function x2(n){for(let e=0;e<3;e++){const t=new js,s=[];for(const[r,c]of dr.entries()){const{x:l,z:h,top:d,bottom:u,w:f,drift:p,reach:g,spray:b}=c;if(e>1&&b<.5)continue;const m=Math.max(17,Math.ceil(f*5.6)),v=Math.ceil(18+(d-u)*1.03),w=Math.sqrt((d-u)*2/9.81),k=(1.02+e*.048)/w;for(let x=0;x<=v;x++)for(let S=0;S<=m;S++){const M=S/m,q=x/v,F=q*q,C=r+e*11.13,L=(M-.5)*f,A=xe(L*.65,r*.83),D=xe(L*.91+1.8*e,r+.72),H=P(d+.034,u-.88,F)+xe(L*.73,5)*.086-.064*e,V=P(M-.5,L/f,.5)*f*(1-.051*z(q*3.14)+F*.138+e*.042),Q=l+V+q*p+(.47*A+.076*z(q*13+M*6))*q,I=A*.51+.183*D,N=h+I+q*g*(.92+e*.109+.22*A+.143*D)+.133*z(L*5.4+q*5)*q,O=t.vertex(Q,H,N,M,q);s.push(C,f,k,.58+.42*b),S&&x&&t.quad(O-m-2,O-m-1,O,O-1)}}const o=t.geometry();o.setAttribute("channel",Je(s,4));const a=new qe({uniforms:{...n.uniforms,uLayer:{value:e}},vertexShader:v2,fragmentShader:y2,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0}),i=Qs(o,a,n.water,0);i.name="飞瀑 · "+e,i.renderOrder=1+e}w2(n)}function w2(n){const e=new js,t=[],s=[],o=ae(7046);for(const c of dr){const l=Math.ceil(c.w*c.spray*49),h=c.top-c.bottom;for(let d=0;d<l;d++){const u=d%4===0,f=o(),p=B*o(),g=o(),b=(.37+o()*.97)*(.61+R(h/21)*.58),m=T(p)*b*2.78,v=z(p)*b*2+2.03,w=1.74+b*(u?3.76:5.53),k=c.x+c.drift+(o()-.5)*c.w*.913,x=c.z+c.reach*(.87+.38*o())+o()*1.51,S=e.start,M=(u?.093+.103*o():.39+.42*o())*(h<10?.24:.81);for(const[q,F]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(k,c.bottom-.091,x,q,F),t.push(u?1.12+g*1.67:.026+.083*g,f,M,u?1:0),s.push(m,w,v);e.quad(S,S+1,S+2,S+3)}}const a=e.geometry();a.setAttribute("params",Je(t,4)),a.setAttribute("velocity",Je(s,3));const i=new qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0,vertexShader:`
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
   }`,fragmentShader:gt+`
   varying vec4 v;
   varying float phase;
   void main(){
     float d=length(v.xy-.5);
     float a=(1.-smoothstep(.03,.495,d))*v.z;
     if(a<.003)discard;
     if(v.w>.5)a*=smoothstep(.19,.74,fbm2(v.xy*5.4+phase*1.65));
     gl_FragColor=vec4(vec3(.77,.947,1.16)*(.064+.85*uDay)+.19*uDirect,a);
   }`}),r=Qs(a,i,n.effects,0);r.name="水雾 · 回落",r.renderOrder=3,r.frustumCulled=!1}const Hc=`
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
`,k2=`
${ir}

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
`,z2=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,S2=ir+Hc+`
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
`;function M2(n){const e=n.r,t=ae(320781),s=31552,o=new Float32Array(s*4);for(let p=0;p<o.length;p++)o[p]=t();const a=new Ws(2,2),i=y(),r=y(),c=y(),l=new Vs(o,4);function h(p){const g=p===1,b=p===2,m=new J0;m.setAttribute("position",a.attributes.position),m.setAttribute("scatter",l),m.setIndex(a.index);const v={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(g)},tick:{value:0},velocity:{value:i},leader:{value:r},viewportHeight:{value:1},tint:{value:y()}},w=new qe({vertexShader:b?S2:k2,fragmentShader:z2,uniforms:v,depthWrite:!1,transparent:!0}),k=new Dt(m,w);return k.name=g?"飞雪":b?"雨珠":"山雨",k.visible=!1,k.frustumCulled=!1,k.renderOrder=233+p,e.effects.add(k),(x,S,M)=>{if(k.visible=x>1e-4,!k.visible)return;m.instanceCount=b?[1172,2856,4932][S]:g?[8768,14532,18192][S]:[15016,24904,s][S],v.intensity.value=x,v.tick.value=M,v.viewportHeight.value=e.sceneTarget.height;const q=v.tint.value;g?q.set(1.18,1.34,1.51):q.set(.73,.929,1.155),q.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),u=h(1),f=h(2);return p=>{const g=e.air.active,b=n.zone==="surface",m=Math.min(e.quality,2);r.copy(n.position),r.y+=.98,p>1e-4&&p<.15&&c.distanceToSquared(r)<4?i.subVectors(r,c).multiplyScalar(1/p).clampLength(0,29):i.setScalar(0),c.copy(r),d(b?g.rain:0,m,g.time),u(b?g.snow:0,m,g.time),f(b?g.rain:0,m,g.time)}}const Gc=`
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
}`,Oc=gt+Ns+Hc+`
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
`;function j2(n){const e=new js,t=new Map,s=[],o=d2(),a=h=>{if(t.has(h))return t.get(h);const d=co+h%_e*Rt,u=lo+Math.floor(h/_e)*Rt,f=e.vertex(d,st[h],u,st[h]-jt[h],Mc[h]);return s.push(...o(h)),t.set(h,f),f};for(let h=_e+1;h<st.length;h++){if(st[h]<-100||h%_e===0)continue;const d=h-1-_e,u=h-1,f=h-_e;Math.max(Math.abs(st[h]-st[d]),Math.abs(st[h]-st[u]),Math.abs(st[h]-st[f]))>4||Math.max(st[h]-jt[h],st[d]-jt[d],st[u]-jt[u],st[f]-jt[f])<-.42||e.quad(a(d),a(u),a(h),a(f))}const i=e.vertex(0,12.521,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const d=h/48*B,u=e.vertex(1.145*z(d),12.521,1.145*T(d),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(i,u-1,u)}const r={...n.uniforms,uPools:{value:ur},tNormal:{value:n.maps["gravel.nor"]}},c=new qe({uniforms:r,defines:{CURRENT:1},vertexShader:Gc,fragmentShader:Oc,side:ot}),l=e.geometry();l.setAttribute("streams",Je(s,4)),Qs(l,c,n.water,0).name="Jade river",x2(n),q2(n)}function q2(n){const e=new js,t=[],s=ae(8676);function o(c,l,h,d,u,f){const p=e.start,g=s();for(const[b,m]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,b,m),t.push(d,g,u,f);e.quad(p,p+1,p+2,p+3)}for(const[c,l]of ka.entries())for(let h=0;h<79;h++)o(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,ur[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*B,h=115+s()*158;o(T(l)*h,12+s()*38,z(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const a=e.geometry();a.setAttribute("params",Je(t,4));const i=new qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:gt+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.78,.91,1.05)*(.13+.88*uDay),a);
 }`}),r=Qs(a,i,n.effects,0);r.frustumCulled=!1,r.renderOrder=2}const Or=(n,e)=>-.33+j(-37,7,e)*.18,Ls=n=>2.7*z((n-4)*.215)*j(2,-8,n)*j(-45,-24,n),Br=n=>Math.exp(-n*n),jo=n=>5.76+Br((n+44)/10)*8+Br((n+19)/8)*5+1.2*z(.38*n),Gn=(n,e)=>W(n-Ls(e));function qs(n,e){const t=Gn(n,e),s=jo(e),o=ht(n*.26,e*.27)*.57+xe(n*.94,e*.97)*.057,a=1-j(1.9,4.91,t);let i=o+.52-j(-.35,-14.4,e)*.43-.12*j(-26,-40,e);const r=W(n-(z(e*.189)*2.4+2.81)),c=j(-56,-43,e)*j(4,-4,e),l=1-j(5.5,9.6,J(n,e+45.88)),h=1-j(2.76,6.36,J(n,e-6.31)),d=1-j(2.13,4.1,J(n-9,e+20.41));i-=c*(1-j(.3,3.17,r))*1.2,i-=j(-24,-39,e)*(1-l)*1.34,i=P(i,.044+xe(.4*n,.44*e)*.058,a*.58),i=P(i,.064+.11*ht(.28*n,.28*e),l),i=P(i,.086,d),i=P(i,.498,h);const u=P(i,G(i,.016),1-j(1.87,3.3,t)),f=j(.76,1.16,t/s);return u+(1.22+xe(n,e))*f+j(10,15,e)*3.25+j(-54,-60,e)*3.31}function T2(n,e,t){const s=new Cc;s.floor=qs,s.water=Or,s.limit=(b,m)=>m>-55.68&&m<10.87&&Gn(b,m)<jo(m)-.95,s.terrain=(b,m)=>s.limit(b,m)?qs(b,m):19;const o=ae(790772),a=new it(0),i=new it(0),r=new it(0),c=new js,l=120,h=264;a.patch("rock",12436670,l,h,(b,m,v)=>{const w=P(-19,19,b),k=P(-61,14,m);v.set(w,qs(w,k),k)},38,75,(b,m)=>.72+.28*xe(b*24,m*50),!0);for(let b=0;b<=h;b++)for(let m=0;m<=l;m++){const v=P(-19,19,m/l),w=P(-61,14,b/h),k=Or(v,w),x=c.vertex(v,k,w,G(0,k-qs(v,w)),1);b&&m&&c.quad(x-l-2,x-1,x,x-l-1)}Qs(c.geometry(),new qe({vertexShader:Gc,fragmentShader:Oc,uniforms:{...n.uniforms,uPools:{value:ur},tNormal:{value:n.maps["gravel.nor"]}},side:ot}),t,0),a.patch("crag",10988996,74,177,(b,m,v)=>{const w=.02+b*E,k=P(-62,14,m),x=ht(z(w)*6+T(w)*3,k*.23)*1.2+xe(w*8,k*1.6)*.49,S=jo(k)+.64+x;v.set(Ls(k)+S*T(w),-3+(S*.71+4.7+x)*z(w),k)},37,76,(b,m)=>.53+.35*xe(b*28,m*31));for(const b of[-59,13])a.box(0,3.35,b,39,16,4,"cliff",7567752);const d=Array.from({length:4},(b,m)=>p2(m+384,2)),u=Array.from({length:4},()=>[]),f=(b,m,v,w,k,x)=>u[be(o()*4)].push(new rs().compose(y(b,m,v),$(.21*o(),o()*B,.316*(o()-.5)),y(w,k,x)));for(let b=0;b<485;b++){const m=o()*69-56.91,v=o()>.5?1:-1,w=jo(m),k=Ls(m)+v*(w+.35+o()),x=.41+o()**2*5.1,S=.44+o()*1.77;f(k,qs(k,m)-.5+x*.54,m,S,x,S*(1+o()))}for(let b=0;b<634;b++){const m=o()*69-57.3,v=Ls(m)+(o()-.5)*2*jo(m),w=o()*.57+.051,k=qs(v,m);Gn(v,m)<2.9||J(v-8.9,m+20.3)<1.89||J(v,m+45)<6||f(v,k-.03,m,w,w*(.29+o()*.55),w*.9)}for(const[b,m]of u.entries()){const v=new Oo(d[b],n.material("crag",{map:"crag",scale:.12,tri:2}),m.length);m.forEach((w,k)=>{v.setMatrixAt(k,w),s.sight.add(d[b],w)}),e.add(v)}for(let b=0;b<450;b++){const m=P(-54,10,o()),v=jo(m),w=o()-.5,k=Ls(m)+w*v*1.48,x=-2+(v*.71+4.9)*dt(1-w*w*1.83);if(J(k,m-8)<1.41)continue;const S=.21+o()**2*3.72;a.rod(y(k+.23*o(),x-S,m),y(k,x+1.24,m),.023,.266+o()*.56,"crag",11645604,6),o()<.084&&W(w)>.29&&a.rod(y(k,-.43,m),y(k+.04,S*.66,m),.32,.024,"crag",13352610,6)}for(let b=0;b<41;b++){const m=o()*61-54,v=b%2?1:-1,w=Ls(m)+v*jo(m)*(.688+o()*.139),k=qs(w,m),x=i.frame(w,k-.11,m,o()*B);for(let S=0;S<11;S++){const M=.074+o()**2*(b%4===1?1.56:.66),q=x.frame(o()-.5,0,o()-.5,$(o()-.5,.38*S,(o()-.5)*1.5)),F=o()<.3?3508909:3978948;q.loft([[0,M*.16],[M*.72,M*.121],[M,0]],"bright",K(F,.47+.41*o()),5,(C,L,A)=>.062+.55*A+.14*z(L*3))}}for(const[b,m,v]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const w=r.frame(Ls(b),qs(Ls(b),b)-.32,b);for(const k of[-1,1]){const x=k*m/2,S=w.point(x,0,0);s.disk(S.x,b,.461,S.y-.4,v+.47,!0);const M=w.frame(x,0,0);M.cyl(0,.21,0,.618,.629,"slab",11513250,8),M.cyl(0,.646,0,.533,.296,"granite",9541012,8,.433),M.cyl(0,v*.51,0,.34,v-.56,"brick",8951192,10,.309),M.cyl(0,v-.32,0,.37,.31,"granite",11513248,8,.49);for(const q of[1,v-1.1,v-.776])M.ring(0,q,0,.338,.341,.033,"bronze",Oe,12,5);M.cyl(0,v-.11,0,.55,.213,"granite",10922385,8),b!==-38.56&&(Ho(M,-k*.36,v-.99,.34,.853,!0),M.rod(y(0,v-.38,0),y(-k*.47,v-.38,.38),.069,.065,"wood",13811095,7))}w.box(0,v+.06,0,m+1.75,.416,.78,"slab",11645100),w.box(0,v+.286,0,m+2.02,.19,.902,"granite",13023396),w.box(0,v+.402,0,m+2.19,.056,.944,"bronze",Oe),b<-36&&w.box(0,v-.15,.426,.93,.93,.071,"bronze",10126435,$(0,0,E/4))}for(let b=0;b<35;b++){const m=-5-b*.779,v=Ls(m),w=qs(v,m),k=r.frame(v,w-.121,m,.21*z(m*.25));for(const x of[-1,1])o()>.18&&k.box(x*.62,-.012,0,1.196,.349,.72,"slab",K(9146508,.71+o()*.71),$(.066*o(),.068*o(),x*o()*.072))}const p=r.frame(0,.488,8.07);Dc(p,y(0,.28,0),y(0,7.41,0),.036,5);for(let b=0;b<8;b++)p.ring(0,.035+b*.017,0,.242+b*.023,.243+b*.034,.027,"fiber",13545604,27,4);p.cyl(0,6.313,0,1.49,2.28,"brick",10723992,23,1.31,!1),p.cyl(0,6.011,0,1.404,.039,"fire",9554914,24),p.ring(0,5.193,0,1.446,1.446,.148,"slab",11446946,24,7),Go(p,1.61,0,-.54,.347,.613,!0),m0(p,2.26,0,-1.23);const g=r.frame(0,.058,-50.96);g.cyl(0,.041,0,2.379,.111,"slab",14866621,16),g.ring(0,.116,0,2.171,2.171,.023,"bright",5812141,58,5);for(const b of[-1,1])for(let m=0;m<4;m++)g.box((m+2.45)*.81*b,.141-(m>1?.316:0),-1.26,.61,1.21+m*.47,.58,"slab",9077618,$(.03,0,.05*m));return a.finish(n,e,"暗河 · 钟乳石"),i.finish(n,e,"水晶"),r.finish(n,e,"井下遗迹"),s}function Bc(n,e,t,s,o){const a=e.frame(0,0,0,0,0),i=s/2,r=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*r,.046,s+.078,.048,.097,"dark",13940888),e.box(d*i,0,.046,.048,o+.047,.097,"dark",13940888),a.box(0,d*(r-.033),.072,s-.075,.012,.018,"glint",12231018),a.box(d*(i-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const u of[-1,1]){const f=a.frame(d*(i-.027),u*(r-.026),.091);f.box(0,0,0,.104,.106,.022,"steel",7889473),f.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),f.box(0,-u*.044,-.004,.064,.127,.021,"steel",10323539);for(const p of[0,.112])f.ball(-d*p,0,.012,.014,.014,.011,"glint",Oe,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!n.maps[c]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*o/s);const u=d.getContext("2d"),f=d.width,p=d.height,g=new El(d);g.colorSpace=tr,g.anisotropy=8;const b=()=>{u.globalCompositeOperation="source-over",u.fillStyle="#2b2116",u.fillRect(0,0,f,p),u.save(),u.globalAlpha=.49,u.translate(0,p),u.rotate(-E/2),u.drawImage(n.maps.wood.image,0,0,p,f),u.restore();const m=ae(772319),v=u.createLinearGradient(0,0,0,p);v.addColorStop(0,"#ffd985"),v.addColorStop(.33,"#c39a62"),v.addColorStop(.55,"#ffdd99"),v.addColorStop(1,"#a77942"),u.textBaseline="middle",u.textAlign="center";const w=f*.82/t.length;u.font=Math.min(w*.98,p*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[k,x]of[...t].entries()){const S=.09*f+(k+.5)*w,M=p*(.52+.024*m());u.lineWidth=10,u.strokeStyle="#241507",u.strokeText(x,S+2,M+3),u.fillStyle=v,u.fillText(x,S,M)}u.lineWidth=3.1,u.strokeStyle="#c59c5a";for(const k of[-1,1])u.save(),u.translate(k>0?f*.937:f*.063,p*.5),u.rotate(E/4),u.strokeRect(-p*.044,-p*.044,p*.088,p*.088),u.fillRect(-p*.018,-p*.018,p*.036,p*.036),u.restore();for(let k=0;k<25639;k++)u.fillStyle=m()<.56?"#170c0644":"#c7974d1d",u.fillRect(m()*f,m()*p,m()**4*14+.5,m()*2);g.needsUpdate=!0};b(),document.fonts.load("176px Shan",t).then(b).catch(()=>{}),n.maps[c]=g,n.maps[c+".nor"]=n.maps["wood.nor"],jn[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=i-.022,h=r-.021;a.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const xi=ho.find(n=>n.type===3),fr=new it().frame(xi.x,xi.y,xi.z,xi.rot).frame(2.47,0,4.02,.24),Yi=y(-.016,-.105,-.006),Vc=$(.081),Uc=fr.point(.016,1.1295,0),Vr=fr.point(-.232,1.114,0),Da=fr.point(-.671,1.131,.367),F2=y(0,-.151,-.362).applyQuaternion(Vc).add(Yi);function A2(n){const e=new it,t=e.frame(Yi.x,Yi.y,Yi.z,Vc),s=5392705,o=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let i=0;i<11;i++){const r=-.139+i*.026;t.rod(y(0,0,r),y(0,0,r+.025),.0215,.0201,"dark",K(14067325,1+.13*T(i*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",o,10);const a=t.frame(0,0,-.362);return a.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),a.cyl(0,-.145,0,.075,.012,"metal",o,8),a.cyl(0,.121,0,.046,.012,"metal",o,8),a.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(n.r,n.b.handR,"林家锻锤")}function C2(n){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const a of[1,-1]){const i=(r,c,l)=>e.clone().addScaledVector(t,r).addScaledVector(s,a*c).add(y(0,a*l,0));n.tube([i(0,0,.017),i(.095,.009,.027),i(.17,0,.015),i(.225,0,.005),i(.41,-.026,0),i(.83,-.017,0),i(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);n.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const po=()=>y(),b0=()=>new at,vo=po(),Ea=po(),ra=po(),Ha=po(),ca=po(),k0=po(),Ur=po(),Ga=po(),wi=b0(),Oa=b0(),Wr=b0(),Nr=b0(),Ba=b0(),Qr=b0();function Yr(n,e,t,s,o,a){const i=n.b,r=e?i.upperR:i.upperL,c=e?i.foreR:i.foreL,l=e?i.handR:i.handL,h=e?1:-1;Nr.copy(i.hip.quaternion).multiply(i.body.quaternion),Qr.copy(Nr).invert(),Ea.copy(t).sub(i.hip.position).applyQuaternion(Ba.copy(i.hip.quaternion).invert()).sub(i.body.position).applyQuaternion(Ba.copy(i.body.quaternion).invert()).sub(r.position);const d=c.position.length(),u=l.position.length(),f=R(Ea.length(),.071,d+u-1e-5);k0.copy(Ea).normalize(),Ha.set(h*(.84-a*.43),-.81+a*.31,.99-a*.6),Ur.copy(Ha).addScaledVector(k0,-k0.dot(Ha)).normalize();const p=(f*f+d*d-u*u)/(2*f);Ga.copy(k0).multiplyScalar(p).addScaledVector(Ur,dt(G(0,d*d-p*p))),ra.copy(k0).multiplyScalar(f).sub(Ga),wi.setFromUnitVectors(ca.copy(c.position).normalize(),Ga.normalize()),Oa.setFromUnitVectors(ca.copy(l.position).normalize(),ra.normalize().applyQuaternion(Ba.copy(wi).invert())),Wr.copy(wi).multiply(Oa).invert().multiply(Qr).multiply(s),r.quaternion.slerp(wi,o),c.quaternion.slerp(Oa,o),l.quaternion.slerp(Wr,o)}const Ii=.48;function Wc(n){const e=R((n-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-j(0,.214,n))+t*(1-.62*j(.523,1,n))}function L2(n){const e=n.phase,t=n.workWeight,s=Wc(e),o=R((e-.283)/(Ii-.283)),a=.091*z(E*R((e-.48)/.117)),i=.49*(1-j(0,.247,e)),r=1-o*o+a+j(.563,1,e)*.51-i,c=.101*z(E*r),l=n.b;n.model.updateWorldMatrix(!0,!1);const h=$(r*1.343-.081,.032*s-.135*r,c),d=n.model.worldToLocal(Uc.clone());vo.copy(d).sub(ca.copy(F2).applyQuaternion($(-.081,.032*s)));const u=ra.set(.283,1.685,-.327);vo.lerp(u,r),vo.z-=.162*z(E*r),vo.x+=.041*z(E*r),Yr(n,!0,vo,h,t,r);const f=Math.atan2(Da.x-Vr.x,Da.z-Vr.z)+n.yaw,p=$(-.031,f,.13);vo.copy(n.model.worldToLocal(ra.copy(Da))).sub(ca.set(.016,-.105,-.006).applyQuaternion(p)),Yr(n,!1,vo,p,t,0);const g=n.mat.uniforms;g.uGrasp.value.set(.994,P(.18,.917,t)),g.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),g.uFocus.value.set(.0044*t,-.008*t)}const P2=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,R2=`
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
}`;function D2(n,e){if(!n.effects)return;const t=ae(216),s=new er(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=ei,s.format=Z0,s.minFilter=s.magFilter=f0,s.needsUpdate=!0;const o=new Dt(new Hl(1.62,.752,.7),new qe({vertexShader:P2,fragmentShader:R2,uniforms:{plume:{value:s},uTime:n.uniforms.uTime,uQuality:n.uniforms.uQuality,uCave:n.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,n.effects.add(o)}const E2=3880497,ns=13019778,I0=15983805;function Ds(n,e,t,s,o=.019,a=7762024){n.rod(y(e,t,s-.017),y(e,t,s+.009),o*1.26,o,"steel",a,7)}function Ir(n,e,t=.8){for(const s of[-1,1]){const o=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];n.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}Ds(n,0,0,.018,.017,Oe)}function Kr(n,e){n.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),n.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])n.box(t*.097,0,0,.022,.079,.073,"glint",7829624);Ds(n,0,0,.036,.012,8415299)}function H2(n){const e=n.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",ns);e.box(0,.74,0,1.31,.072,.711,"wood",I0),e.box(0,.647,.26,1.106,.111,.048,"aged",ns);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(y(-.162,.099,.02+o*.008),y(.151,.099,.034+o*.008),.005,.003,"wood",I0,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}Ro(e,0,.78,-.146,.319)}function Xr(n,e,t,s,o){const a=n.frame(e,t,s,o);a.cyl(0,.469,0,.242,.073,"aged",I0,16),a.cyl(0,.419,0,.201,.043,"timber",ns,14);for(let i=0;i<3;i++){const r=i*B/3,c=(l,h)=>y(l*T(r),h,l*z(r));a.rod(c(.214,0),c(.14,.461),.028,.032,"aged",I0,7),a.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",ns,6)}}function Va(n,e,t,s,o,a){const i=ae(4321+Math.round(10381*e)),r=n.frame(e,t,s);r.loft([[0,o*.79],[a*.11,o*.83],[a*.79,o*.99],[a,o],[a,o-.033],[a*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*z(l*6),.74+.23*T(l*19)));for(let c=0;c<17;c++){const l=c*B/17;r.rod(y(T(l)*o*.797,0,z(l)*o*.797),y(T(l)*o,a,z(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);r.ring(0,a*c,0,l,l,.014,"fiber",10384964,20,4)}r.cyl(0,a*.85,0,o*.934,a*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=i()*B,h=Math.sqrt(i())*o*.829,d=o*(.194+i()*.132);r.box(h*z(l),a+.09-.19*h/o+.092*i(),h*T(l),d,d*.72,d*.93,"coal",K(6773850,.46+.85*i()),$(i(),i()*3.14,i()))}}function G2(n){const e=n.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])Ds(t,s*.562,.25+.153*o,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",E2),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",rt),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function O2(n,e){const t=n.frame(3.14,.16,.46),s=ae(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let a=0;a<o;a++){const i=a*E/o+.003,r=(a+1)*E/o-.003,c=1.537+.044*s(),l=(g,b,m)=>y(b*T(g),1.019+z(g)*b*.847,m),h=.797,d=1.19+.071*s(),u=K(13149059,.62+s()*.51),f=[l(i,h,c),l(i,d,c),l(r,d,c),l(r,h,c)],p=f.map(g=>y(g.x,g.y,.75));t.panel(f[0],f[1],f[2],f[3],"soot",u);for(let g=0;g<4;g++){const b=(g+1)%4;t.panel(f[b],f[g],p[g],p[b],"soot",K(u,g===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let a=0;a<4;a++)for(let i=0;i<18;i++){const r=(i-8.5)*.092+(s()-.5)*.044,c=1.06+.139*a+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*W(r)),d=h>.61?16745735:h>.443?15813131:6819840;a<3&&t.ball(r,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",d,5),(a>1||s()>.49)&&t.box(r,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",K(8877162,.27+.85*s()),$(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let a=0;a<=11;a++)Ds(t,-.97+.175*a,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let a=-3;a<=3;a++)t.box(a*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const a of[-1,1]){t.box(0,.36+.191*a,1.702,.836,.046,.067,"steel",rt),t.box(a*.404,.36,1.7,.051,.402,.068,"steel",rt);for(let i=0;i<3;i++)t.box(a*(1.036+.021*s()),.154+.294*i,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let a=0;a<13;a++){const i=1.49-.018*a,r=2.38+a*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const d=i/3-.011,u=(h-1)*i/3,f=a<4?"soot":"slab",p=K(13088670,.71+s()*.46);t.box(u,r,-.413+(i*.45+s()*.04)*l,d,.297,.219,f,p,$((s()-.5)*.043,0,(s()-.5)*.047)),t.box((i*.43+s()*.033)*l,r,-.413+u*.76,.179,.293,d*.76,f,K(p,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const a of[-1,1])t.box(0,6.519,-.413+.54*a,1.29,.129,.204,"soot",11903373),t.box(.546*a,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),D2(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function B2(n,e){const t=n.frame(0,0,-2.51),s=ae(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",ns),t.box(l,.296,0,.211,.31,.254,"soot",Pc),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",ns);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),d=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const u of[-1,1])h.box(0,1.83+u*.764,.091,d+.16,.079,.114,"aged",I0),h.box(u*d*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let u=-4;u<=4;u++){const f=h.frame(u*d*.094,0,.138,$(0,0,(s()-.5)*.097));s()>.42?Ir(f.frame(0,1.89,0,$(0,0,E+(s()-.5)*.06)),.69+.42*s()):Kr(f.frame(0,2.194,.037,$(0,0,E)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const o=n.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",ns),o.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",ns);for(const h of[2.38,2.57,2.92])Ds(o,l,h,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const a=n.frame(-3.03,0,.217);a.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),a.box(0,.633,.062,4.074,1.04,.141,"board",ns);for(const l of[.187,1.113,2.797,2.98])a.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])a.box(l,1.62,.086,.137,3.028,.173,"aged",ns);a.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;a.box(h,1.83,.203,.089,1.263,.076,"aged",K(ns,.74+s()*.273)),Ds(a,h,2.31,.25,.007)}const i=a.frame(.071,2.489,.215,$(-.157,0,.012));i.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),i.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)i.box(l*.966,-.107,.121,.077,.333,.031,"steel",rt),Ds(i,l*.966,-.048,.143,.014);for(const l of[-1,1])n.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const r=n.frame(-2.86,1.15,1.18);Ir(r.frame(-1.379,.041,.14,$(E*.48,.537,-.17)),.732),Kr(r.frame(1.143,.046,.223,$(E*.5,1.976,0)),.501);for(let l=0;l<4;l++)r.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",K(6648450,.74+.113*l),$(0,-.16+.052*l,0));for(const l of[-1,1])r.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),Ds(r,l*.722,.711,-.29,.013);Va(n,-4.82,.156,1.73,.316,.551),Va(n,-3.272,.139,2.912,.294,.594),Va(n,-4.038,.139,2.858,.24,.487),m0(n,-.39,.147,-1.117,.812,.718,.671),G2(n),H2(n),Xr(n,-1.435,.147,2.48,.48),Xr(n,1.307,.143,-.334,-.32);const c=n.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),d=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+d,-.673),y(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])n.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])n.box(.765*l,2.926,3.216,.064,.579,.055,"steel",rt),Ds(n,.765*l,3.06,3.25,.024);Bc(e,n.frame(0,2.815,3.337,$(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function la(n,e,t,s,o,a=1,i=.22){const r=ae(Math.round(e*3881+t*73)),c=Math.round(e/(a?.218:.289)),l=Math.ceil(t*1.7),h=e/2,d=(p,g,b)=>{const m=Math.pow(W(p),4.3),v=(h-i*h*g*g)*p,w=b*t*.5*(1-g),k=o*(.47*g+.53*g*g)+m*(.22+.44*(1-g)**3)*Math.min(e*.153,1.19);return y(v,s+k,w)},u=(p,g,b)=>d(p,g,b);for(const p of[1,-1]){n.frame(0,0,0,0).patch("roof",14409439,c,l,(k,x,S)=>S.copy(u(k*2-1,x,p)),e,t*.63,(k,x)=>.69+x*.14,p<0);const b=(k,x)=>u(k*2-1,x,p);n.patch("dark",16765872,20,6,(k,x,S)=>{S.copy(b(k,x)),S.y-=.115},e,t*.63,void 0,p>0);const m=[],v=[];for(let k=0;k<=c;k++){const x=k/c*2-1;m.push(u(x,0,p).add(y(0,-.125,0))),v.push(u(x,0,p).add(y(0,-.045,p*.027)))}n.tube(m,.099,"timber",14860695,6),n.tube(v,.073,"slab",5660778,6);const w=n.frame(0,0,0,0,0);for(let k=0;k<=c;k++){const x=k/c*2-1,S=k===0||k===c,M=S?.115:.061,q=K(S?7040623:6316645,.71+.55*r()),F=[],C=a?12:6,L=r()-.5;for(let D=0;D<=C;D++)F.push(u(x,D/C,p).add(y(.008*z(L*5+D*2),M*(.34+.199*L),.014*L)));const A=F[0].clone().add(y(.012*L,.007,p*(.141+.057*L)));if(F.unshift(A),w.tube(F,F.map((D,H)=>M*(H===0?1.12:H%2?.937:1.045)),S?"slab":"cap",q,a?7:5),a){const D=A.clone().add(y(0,0,p*.035));w.rod(A,D,M*1.14,M*1.17,"cap",q,9),w.rod(D,D.clone().add(y(0,0,p*.008)),M*.86,M*.86,"plain",K(4144957,.67+.46*r()),8);const H=D.clone().add(y(0,0,p*.016));if(w.rod(D,H,M*.374,M*.339,"cap",9602677,6),k>0){const V=u(x-1/c,0,p),Q=[];for(let I=0;I<=4;I++){const N=E*I/4;Q.push(V.clone().add(y(-.087*T(N),.008-.044*z(N),p*(.125+.03*L))))}w.tube(Q,.014,"cap",K(7565676,.91+r()*.27),4)}}if(k%2===0){const D=u(x,0,p).add(y(0,-.191,-p*.038)),H=u(x,.46,p).add(y(0,-.192,0));w.rod(D,H,.057,.066,"wood",16041620,6)}}for(const k of[-1,1]){const x=[u(k,.28,p),u(k,.11,p),u(k,0,p),u(k,0,p).add(y(.096*k,.16,p*.14))];n.tube(x,[.117,.135,.15,.028],"slab",5858160,8),n.tube(x.map(S=>S.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(a&&e>5){const p=n.frame(0,0,0,0,0);for(const g of[-1,1]){const b=[];for(let m=0;m<=c;m+=2){const v=u(m/c*2-1,.028,g);b.push(v.clone().add(y(0,-.233,0)));const w=v.clone().add(y(0,-.21,-g*.26)),k=v.clone().add(y(0,-.217,g*.108));p.rod(w,k,.058,.063,"aged",16637370,6),p.rod(k,k.clone().add(y(0,0,.019*g)),.05,.05,"timber",12031593,6)}p.tube(b,.045,"aged",16237464,5)}}const f=[];for(let p=0;p<=22;p++)f.push(u(p/11-1,1,1).add(y(0,.092,0)));n.tube(f,.143,"slab",4805726,8),n.tube(f.map(p=>p.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const p of[-1,1]){const g=u(p,1,1);n.tube([g.clone().add(y(-.33*p,.099,0)),g.clone().add(y(0,.14,0)),g.clone().add(y(.25*p,.38,0)),g.clone().add(y(.3*p,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function ki(n,e,t,s,o,a,i,r){const c=n.frame(e,t,s);c.box(0,0,0,o+.18,a+.13,.154,"dark",15389622),c.box(0,0,.085,o,a,.033,i?"paper":"plain",i?14258253:4536878);const l=r===0?16768951:14394226;for(const u of[-1,1])c.box(0,u*a*.5,.13,o+.27,.084,.15,"wood",l),c.box(u*o*.5,0,.12,.092,a,.126,"timber",l);const h=c.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(o/.38));for(let u=1;u<d;u++){const f=o*(u/d-.5);h.box(f,0,.133,u===d/2?.068:.032,a,.051,"wood",l)}for(const u of[-.35,-.22,.22,.35])h.box(0,a*u,.128,o,.029,.05,"wood",l);if(r===1&&o>1.2)for(const u of[-1,1])h.box(u*o*.24,0,.146,.33,.33,.018,"timber",16242859,$(0,0,E*.25))}function V2(n,e,t,s){n.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const a of[-1,1]){const i=n.frame(a*.81,e,t+.09,0);i.box(-a*.398,1.2,0,.8,2.45,.082,"board",o),i.box(-a*.398,1.74,.052,.61,.84,.03,"dark",o);for(let r=1;r<=4;r++)i.box(-a*(.13+.107*r),1.74,.1,.045,.84,.065,"wood",o);for(const r of[.2,1.21,2.28])i.box(-a*.398,r,.077,.812,.1,.079,"wood",o);i.box(-a*.76,1.22,.071,.082,2.33,.09,"wood",o),i.cyl(-a*.62,1.13,.16,.058,.08,"bronze",Oe),i.frame(-a*.62,1.078,.185,$(E/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Oe,10,4),n.box(a*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}n.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),n.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function pr(n,e,t,s,o){const a=n.frame(e,t,s);a.box(0,-.12,0,.34,.21,.41,"dark"),a.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),a.box(0,.119,o*.25,.22,.132,.96,"timber"),a.rod(y(0,-.68,.015),y(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const i of[-1,1])a.rod(y(0,-.43,.03),y(i*.43,.065,.06),.044,.074,"wood",15056273,6)}function $r(n,e,t,s,o,a,i){const r=t/2,c=r+.8,l=o===2?.82:1,h=e>8.4?4:3;n.box(0,s+1.39,0,e,2.76,t,"plaster",K(16774620,l)),n.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),n.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let f=0;f<h+1;f++){const p=(f/h-.5)*e;for(const g of[-1,1])n.box(p,s+1.43,g*r,.16,2.86,.17,"timber")}const d=e*.295;a?ki(n,0,s+1.46,r+.065,e*.25,1.6,!1,1):V2(n,s,r+.027);for(const f of[-1,1]){ki(n,d*f,s+1.56,r+.006,e*.22,1.24,f>0||o===1,o);const p=n.frame(f*(e*.5+.01),s,0,f*E/2);p.box(0,1.38,0,.176,2.76,.15,"dark"),p.box(0,2.63,.035,t,.14,.13,"timber"),ki(p,-t*.23,1.56,.01,t*.26,1.02,!1,0),n.box(e*.34*f,s+1.38,-r,.12,2.76,.17,"dark")}ki(n.frame(0,0,0,E),0,s+1.57,r+.02,e*.29,1.15,!1,0),n.box(0,s+2.56,r+.06,e+.29,.18,.214,"dark"),n.box(0,s+2.68,-r,e+.35,.23,.28,"timber"),n.box(0,s+2.69,c,e+.34,.23,.235,"timber"),n.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const u=[-e*.49,-e*.157,e*.157,e*.49];for(const f of u)n.cyl(f,s+1.35,c,.113,2.76,"timber",16113605,10,.105),n.cyl(f,s+.14,c,.178,.31,"slab",13025453,8,.165),n.cyl(f,s+.36,c,.132,.114,"metal",rt,8),i&&pr(n,f,s+2.62,c,1);if(a===1){n.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const f of[.21,.87])n.box(0,s+f,c-.04,e+.12,.082,.118,"wood");for(let f=0;f<e/.36;f++)n.box(-e/2+.18+f*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(i||a===0)for(const f of[-1,1])Ho(n,f*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function Nc(n,e,t,s,o,a){const i=e*.5,r=t*.5;for(const c of[-1,1]){const l=(h,d)=>{const u=(1-Math.abs(h))*d;return y(c*i*(1-a*u*u),s+o*(.36*u+.61*u*u)+.01,h*r)};n.patch("dark",16311238,12,3,(h,d,u)=>u.copy(l(h*1.999-.999,d)),t,o,void 0,c===1);for(const h of[-1,1]){const d=Array.from({length:8},(u,f)=>l(h*(1-f/7),1));n.tube(d,.111,"wood",15584679,6)}n.box(i*c,s+.1,0,.21,.24,t+.24,"timber")}}function U2(n,e,t){const{x:s,z:o,w:a,d:i,y:r,rot:c,type:l}=e,h=n.frame(s,r,o,c),d=Math.hypot(s,o)<21,u=l===1,f=i*.5+.77;h.box(0,-.81,.31,a+.52,2.14,i+1.63,"wall",14341578),h.box(0,.31,.31,a+.62,.16,i+1.74,"slab");for(let v=0;v<2;v++)h.box(0,.07+v*.133,f+1.13-v*.34,2.51,.18,.66,"granite",12631745);if($r(h,a,i,.39,l,0,d),u){const v=h.frame(0,0,.18);la(v,a+1.61,i+2.75,3.13,.91,0,.13),h.box(0,3.64,0,a-.04,1.1,i-.04,"board"),$r(h.frame(0,0,.09),a-.37,i-.25,4.1,l,1,!1)}const p=u?6.8:3.13,g=1.7+.25*l+i*.044,b=h.frame(0,0,.29);Nc(b,a-.068,i+.43,p-.012,g+.15,.18),la(b,a+1.75,i+2.89,p+.01,g,d?1:0,u?.23:.115);const m=t%2===0?1:-1;t%3===1?na(h,m*a*.32,.39,f-.27,6):(Go(h,m*a*.31,.39,f-.16,.31,.63),Ro(h,m*a*.39,.39,f-.27,.94,!0)),Ro(h,-m*a*.33,.39,f-.18,.88,t%3===0),t%2===0&&m0(h,-m*a*.24,.39,f-.32,.5,.45,.47),l===1&&(h.box(-a*.24,p+1.47,-.6,.72,3,.72,"brick"),h.box(-a*.24,p+2.94,-.6,.86,.18,.86,"slab"))}function W2(n,e,t){const s=n.frame(e.x,e.y,e.z,e.rot),{w:o,d:a}=e,i=a*.5;s.box(0,-.4,0,o+.64,1.08,a+.94,"slab"),s.box(0,1.65,-i+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,a-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,a-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,a+.77,"timber"),s.box(0,3.18,h*i,o+.74,.28,.32,"timber");for(const d of[-o/2,-1.68,1.68,o/2])s.cyl(d,1.7,i*h,.138,3.18,"timber",15913143),s.cyl(d,.26,i*h,.226,.39,"slab",Pc,8,.199),pr(s,d,3.1,i*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,a+.8,"dark");Nc(s,o,a,3.16,2.4,.18),la(s,o+2.12,a+2.26,3.23,2.32,1,.14),O2(s,t),B2(s,t);const r=ae(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.31,1.026,0),y(-.71,1.06,0),.136,.025,"steel",6841960,9),c.box(.016,1.115,0,.546,.029,.085,"light",16682293),C2(c),Go(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])l.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)Ec(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),m0(l,.86,.119,0),na(s,-3.65,.13,2.35,6),na(s,-4.64,.13,2.43,4),Go(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=B*h/7;s.rod(y(-2.55+.1*z(d),.3,3.7+.1*T(d)),y(-2.55+.48*z(d),1.29+r()*.52,3.7+.48*T(d)),.023,.016,"metal",rt,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),Ho(s,-1.31,2.61,3.28,.72),Ho(s,1.28,2.61,3.28,.72)}function Qc(n,e,t,s=!1){const o=s?.76:1.93;for(const a of[-1,1]){const i=a*e*.5;n.box(i,.13,0,.623,.43,.788,"granite"),n.box(i,.48,0,.56,.344,.646,"wall"),n.box(i,.721,0,.62,.14,.72,"granite"),n.cyl(i,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const r of[.87,1.13,t-.56])n.cyl(i,r,0,.186,.085,"metal",rt);pr(n,i,t,0,a),n.rod(y(i,t-1,0),y(i-a*.69,t-.28,0),.08,.079,"wood"),s||Ho(n,i-a*.43,t-.99,.3,.91,!0)}if(n.box(0,t-.29,0,e+1.05,.23,.355,"wood"),n.box(0,t+.036,0,e+1.37,.22,.37,"timber"),n.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Oe),!s){n.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const a of[-1,1])n.box(0,t-.362+a*.366,.29,e*.51,.036,.026,"bronze",Oe);for(const a of[-1,1])n.box(a*e*.277,t-.355,.247,.254,.254,.06,"bronze",Oe,$(0,0,.785))}la(n,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function N2(n,e,t){const s=new it;for(const[o,a]of ho.entries())if(a.type===3){W2(s,a,n);const i=s.frame(a.x,a.y,a.z,a.rot),r=(c,l,h,d,u)=>{const f=i.point(c,0,l);t.box(f.x,f.z,a.y-.15,h,d,u+.15,a.rot)};r(0,-1.84,a.w,2.4,3.23),r(3.34,.44,3.06,4.22,3),r(-3.23,1.22,4.04,4.82,1.87),r(-.38,2.17,1.04,1.68,.75),r(.373,.94,1.814,.852,1.68),r(2.47,4,.78,.72,1.12),r(4.18,4.03,1,.95,.73),r(-2.55,3.7,.91,.91,1.5);for(const c of[-a.w/2,-1.68,1.68,a.w/2])r(c,a.d*.5,.3,.3,3);t.box(a.x,a.z,a.y+2.86,a.w+1.55,a.d+1,1.42,a.rot)}else{U2(s,a,o);const i=s.frame(a.x,a.y,a.z,a.rot).point(0,0,.425);t.box(i.x,i.z,a.y-1.14,a.w+.33,a.d+1.38,a.type===1?8.3:4.9,a.rot),t.box(a.x,a.z,a.y+2.83,a.w+1.45,a.d+2.19,a.type===1?4.31:1.28,a.rot)}s.finish(n,e,"石井村")}const Do=12499372,Ki=10198164;function Q2(n){n.box(0,.013,0,.48,.249,.48,"slab",Do),n.box(0,.195,0,.413,.13,.413,"granite",10394767),n.box(0,.66,0,.328,.86,.329,"granite",13092026),n.box(0,1.053,0,.383,.112,.388,"slab",Ki),n.box(0,1.148,0,.454,.1,.46,"granite",Do),n.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),n.ball(0,1.293,0,.138,.113,.138,"granite",Do,9)}function Y2(n,e,t,s){const o=ae(703),a=e[0].clone().lerp(e[e.length-1],.5),i=e[0].distanceTo(a),r=Ue(e[0].z-a.z,a.x-e[0].x),c=n.frame(a.x,0,a.z,r),l=f=>{const p=c.point(R(f,-i,i),0,0);return Ze(p.x,p.z).y},h=(f,p,g)=>y((6.53+.63*p)*T(f),6.472+(3.88+.689*p)*z(f),g),d=23;for(let f=0;f<d;f++){const p=E*f/d+.0013,g=E*(f+1)/d-.0013,b=K(12435122,.68+o()*.37),m=t-.047+o()*.03;c.panel(h(p,0,-m),h(p,0,m),h(g,0,m),h(g,0,-m),"granite",K(b,.42));for(const v of[-1,1]){const w=m*v,k=h(p,1,w),x=h(g,1,w);c.panel(h(p,0,w),k,x,h(g,0,w),"granite",b);const S=l(k.x),M=l(x.x),q=v*(t-.19);c.panel(y(k.x,k.y-.07,q),y(x.x,x.y-.07,q),y(x.x,M-.22,q),y(k.x,S-.22,q),"brick",K(12236460,.7+o()*.2)),c.panel(k,x,y(x.x,x.y,q),y(k.x,k.y,q),"moss",10724476),o()<.58&&c.ball(k.x,k.y,w,.35,.11+.12*o(),.14,"moss",9020002,7,$(.02,.11,(p-E/2)*.52))}}for(const f of[-1,1]){c.box(f*(i+7.02)/2,7.41,0,i-7.02,3.99,2*t-.27,"wall",10264214),c.box(f*(i+.82),7.69,0,1.77,3.31,t*2-.23,"brick",Ki);for(const p of[-1,1])c.box(f*7.56,7.14,p*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(f*7.5,7.89,p*(t-.184),1.56,.21,.61,"slab",Do)}const u=34;for(let f=0;f<u;f++){const p=((f+.5)/u-.5)*2*i,g=l(p),b=2*i/u,m=c.point(p,g,0);s.tread(m.x,m.z,g+.009,b,t*2-.07,r);const v=.39+o()*.24,w=t*2-.069;c.box(p,g-.249,0,b+.004,.21,w-.14,"brick",Ki);for(const k of[-1,1]){const x=w*(k<0?v:1-v)-.012;c.box(p,g-.112,k*(w-x)*.5,b-.008,.242,x,"slab",K(13289398,.82+o()*.26)),c.box(p,g+.04,k*(t-.155),b-.014,.378,.35,"granite",K(13157302,.8+o()*.28))}}for(const f of[-1,1]){const p=f*(t-.159);for(let g=0;g<=8;g++){const b=(g/4-1)*i,m=l(b);if(Q2(c.frame(b,m,p)),g>0){const v=b-i/4,w=l(v),k=(v+b)*.5,x=c.frame(k,(w+m)/2,p,$(0,0,Ue(m-w,b-v))),S=J(b-v,m-w);x.box(0,.819,0,S,.192,.182,"granite",Do),x.box(0,.906,0,S,.069,.207,"slab",14209989),x.box(0,.287,0,S,.148,.183,"granite",Do);for(let M=-1;M<=1;M++)x.box(M*.49,.53,0,.117,.43,.123,"granite",Ki)}}}}function as(n,e){const t=n[G(0,e-1)],s=n[_(n.length-1,e+1)],o=Ue(t.z-s.z,s.x-t.x),a=n[e];return{p:a,rot:o,d:y(z(o),0,T(o)),at:(i,r=0)=>y(a.x+i*z(o),a.y+r,a.z+i*T(o))}}function Vo(n,e,t,s,o=.13,a=4){for(let i=0;i<a;i++)n.ring(e,t+i*.032,s,o,o,.021,"fiber",K(12952689,.75+.22*T(i*3)),9,4)}function I2(n,e,t,s,o){const a=s==="rope",i=s==="board",r=!a&&!i,c=ae(a?655:352),l=e.length-1,h=e.slice(1).reduce((g,b,m)=>g+b.distanceTo(e[m]),0),d=Math.round(h/(r?.329:a?.298:.314)),u=(g,b)=>{const m=R(g/d)*l,v=_(l-1,Math.floor(m));return as(e,v).at(b).lerp(as(e,v+1).at(b),m-v)};for(let g=0;g<d;g++){const b=a?.112:.145,m=t+c()*.119,v=t+c()*.112,w=a?.058:.009,k=[u(g+w,-m),u(g+1-w,-m),u(g+1-w,v),u(g+w,v)],x=c()*.015;k.forEach(q=>q.y+=x);const S=k.map(q=>q.clone().add(y(0,-b,0))),M=K(a?14337181:14927512,.66+.48*c());n.panel(k[3],k[0],k[1],k[2],"wood",M),n.panel(S[0],S[3],S[2],S[1],"timber",M);for(let q=0;q<4;q++){const F=(q+1)%4;n.panel(S[q],S[F],k[F],k[q],"wood",K(M,.75))}if(!a)for(const q of[-1,1]){const F=u(g+.48,q*(t-.34));n.cyl(F.x,F.y+x+.005,F.z,.024,.012,"metal",rt,6)}}const f=a?2:r?4:5,p=Array.from(new Set([...Array.from({length:Math.floor(l/f)+1},(g,b)=>b*f),l]));for(const g of[-1,1]){const b=(t-.131)*g;if(a){for(const m of[b,b*.44])n.tube(e.map((v,w)=>as(e,w).at(m,-.179)),.092,"fiber",9532242,8);for(const m of[1.09,.52])for(let v=0;v<(m>1?3:1);v++)n.tube(e.map((w,k)=>{const x=m+1.17*(W(k/l-.5)*2)**5;return as(e,k).at(b*1.07+.032*T(v*B/3+k*1.6),x+.032*z(v*B/3+k*1.6))}),m>1?.036:.021,"fiber",v===1?9990473:13281658,6)}else for(const m of[b,b*.49])n.tube(e.map((v,w)=>as(e,w).at(m,-.27)),.157,"timber",12952958,8);for(let m=0;m<p.length;m++){const v=p[m],w=as(e,v),k=n.frame(w.p.x,w.p.y,w.p.z,w.rot);if(a){const x=1.09+1.17*(W(v/l-.5)*2)**5;k.rod(y(0,-.242,b),y(0,x+.043,b*1.07),.028,.026,"fiber",12096874,7),Vo(k,0,x-.04,b*1.07,.069,3),Vo(k,0,-.224,b,.104,3),m%7===0&&v>3&&v<l-4&&k.frame(0,x-.116,b*1.07).patch("linen",10893344,3,8,(M,q,F)=>F.set((M-.5)*.15+.21*q,-q*.42,q*.14+.024*z(q*7)),.15,.41)}else{if(g===1&&(k.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),i&&(k.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),k.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),k.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),r&&v>0&&v<l&&(k.cyl(0,-2.21,b,.167,4.25,"wood",13020290,9),k.cyl(0,-2.255,b,.182,.53,"timber",6051912,9),k.rod(y(0,-.34,b),y(0,-2.29,-b),.077,.084,"timber",15843971,7)),k.box(0,.323,b,.177,1.798,.177,"wood",K(15980473,.86+.14*c())),k.box(0,1.211,b,.214,.085,.203,"timber",14268296),Vo(k,0,.872,b,.124,5),Vo(k,0,.056,b,.117,3),m){const x=as(e,p[m-1]);for(const S of[.489,.989])n.rod(x.at(b,S),w.at(b,S),S<.5?.057:.084,S<.5?.058:.081,"wood",14859667,8)}i&&g===1&&m%10===3&&(k.cyl(0,1.73,b,.072,1.89,"wood",13151873,9),k.rod(y(0,2.56,b+.33),y(0,2.56,b-.63),.049,.054,"wood"),Ho(k,0,2.026,b-.397,.74,!0))}}}if(a)for(const g of[0,l]){const b=as(e,g),m=n.frame(b.p.x,b.p.y,b.p.z,b.rot);Qc(m.frame(0,-.088,0,E/2),t*2+.07,3.86,!0);for(const v of[-1,1]){const w=v*(t+.036);Vo(m,0,1.932,w,.179,9);const k=b.at(w);o.disk(k.x,k.z,.25,k.y-.35,4);const x=g?1:-1;m.cyl(x*1.9,.52,w*1.72,.157,1.48,"wood",14730904,8),Vo(m,x*1.9,1,w*1.72,.164),m.rod(y(0,2.14,w),y(x*1.9,1.06,w*1.72),.049,.055,"fiber",12098415)}}}function K2(n,e){const t=ae(990);for(const s of p0){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=Us(s,s.name==="north"?.54:.486);for(let a=1;a<o.length-1;a++){const i=o[a],{x:r,z:c}=i;if(J(r,c)<17.6||Ze(r,c,.55))continue;const l=(o[a+1].y-o[a-1].y)*.5;if(W(l)<.065&&xe(r*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&r<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const h=re(r,c),d=as(o,a).rot,u=n.get(r,c).frame(r,h,c,d),f=s.width*(.83+t()*.085),p=(i.distanceTo(o[a-1])+i.distanceTo(o[a+1]))*.5,g=t()>.58?1:t()*.97-.49;for(const[b,m]of[[-1,g],[g,1]]){if(b===m)continue;const v=K(13618878,.72+.35*t()),w=f*(m-b),k=f*(m+b)*.5,x=.297+t()*.06,S=u.point(0,-.115+x*.5,k);u.box(0,-.115,k,p+.056,x,w-.013,"slab",v,$(t()*.01,0,l*.052)),e.tread(S.x,S.z,S.y,p+.056,w,d)}if(a%3===0&&s.name==="north")for(const b of[-1,1])u.box(0,.027,b*(f+.12),p*2.68,.31,.292,"granite",K(11316898,.69+t()*.34),$(.04,0,Ue(l,p)))}}}function X2(n,e,t){const s=new it;for(const{name:i,path:r,w:c}of hr){i==="stone"?Y2(s,r,c,t):I2(s,r,c,i,t);for(const l of[-1,1]){const h=l*(c-.138);for(let d=0;d<r.length-1;d++)t.wall(as(r,d).at(h),as(r,d+1).at(h),.202,1.14)}s.finish(n,e,"山径 · "+i)}const o=s.frame(vi.x,re(vi.x,vi.z)-.118,vi.z,.281);Qc(o,6.19,4.86),Bc(n,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const i of[-1,1]){const r=o.point(i*3.095,0,0);t.disk(r.x,r.z,.429,r.y-.48,5.45);const c=o.frame(i*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",Do)}s.finish(n,e,"山门");const a=new cc(42);K2(a,t),a.finish(n,e,"青石阶")}function z0(n,e,t,s,o,a,i,r,c,l,h=.013){const d=ae(l);n.shape(r);for(let u=0;u<a;u++){const f=B*(u+i)/a+.004/e,p=B*(u+i+1)/a-.004/e,g=K(c,.67+d()*.562),b=(d()-.5)*(r==="wellstone"?.041:.014),m=e+b*(r==="wellstone"?1.83:1),v=s+o+b,w=(q,F,C)=>y(z(q)*F,C+z(q*42.7+i)*.004,T(q)*F),k=q=>[[f+q/e,t+q],[f+q/e,m-q],[p-q/e,m-q],[p-q/e,t+q]],x=[k(.003),k(.003),k(h)],S=[s,v-h,v];for(let q=0;q<4;q++){const F=(q+1)%4;for(let C=0;C<2;C++){const L=(A,D)=>w(x[D][A][0],x[D][A][1],S[D]);n.panel(L(q,C),L(F,C),L(F,C+1),L(q,C+1),r,g,void 0,void 0,C===0?.82:.96)}}const M=x[2].map(([q,F])=>w(q,F,v));n.panel(M[0],M[1],M[2],M[3],r,g)}}function $2(n){const e=n.frame(0,12,0),t=[12039848,11249305,12106156,11250085];for(let o=0;o<6;o++)z0(e,1.5-(o-2)*.035,1.081,-.83+o*.28,.284,14+o%3,.61*(o%2),"wellstone",t[o%4],180+o,.026);z0(e,1.55,1.035,.839,.208,17,.25,"wellstone",13158330,91,.029),z0(e,1.596,1.48,-.018,.148,17,.25,"wellstone",11316377,32,.021),e.cyl(0,.075,0,1.338,1.7,"brick",6379853,28,1.31,!1),e.cyl(0,-2.15,0,1.163,2.66,"brick",4607043,32,1.111,!1),e.cyl(0,-2.78,0,1.14,.03,"metal",869969,32);for(const o of[-1,1]){const a=1.32*o;e.box(a,1.698,0,.154,2.07,.171,"wood",10056792),e.box(a,1.68,0,.177,2.022,.152,"wood",11834992),e.box(a,1.073,0,.215,.194,.211,"metal",rt),e.box(a,2.61,0,.202,.059,.21,"metal",rt);for(let i=0;i<6;i++)e.ring(a,2.185+i*.03,0,.137,.127,.016,"fiber",12822131,10,4);e.rod(y(a,2.068,0),y(a,.978,-.611),.062,.079,"wood",12690812,7),e.rod(y(a,2.068,0),y(a,.978,.611),.062,.079,"wood",13413758,7),e.rod(y(a*.95,2.46,0),y(a*1.1,2.46,0),.129,.127,"metal",rt,11)}e.rod(y(-1.65,2.46,0),y(1.74,2.46,0),.089,.089,"timber",14797219,14),e.rod(y(-.53,2.46,0),y(.53,2.46,0),.16,.16,"wood",10978921,16),e.box(1.69,2.666,0,.105,.63,.103,"timber",15255688,$(-.28,0,0)),e.rod(y(1.69,2.94,-.056),y(2.005,2.94,-.056),.052,.061,"wood");for(let o=0;o<=15;o++)e.frame(-.451+.059*o,2.46,0,$(0,0,E*.5)).ring(0,0,0,.166,.166,.035,"fiber",K(14464122,.83+.145*z(o*4)),18,6);Dc(e,y(.084,2.466,.168),y(.084,1.418,.168),.019,12),e.frame(.084,1.374,.168,$(E*.5,.17,0)).ring(0,0,0,.03,.061,.013,"fiber",11704418,16);const s=ae(63);for(let o=0;o<53;o++){const a=B*s(),i=T(a)*1.491,r=z(a)*1.491;(s()<.51||r<.1)&&e.ball(i,.09+s()*.11,r,.05+s()*.094,.02+s()*.1,.081,"moss",11385969,7)}for(let o=0;o<7;o++)z0(e,2.14+o*.58,1.56+o*.58,-.036,.088-o*.0047,22+5*o,o%2*.5,"flagstone",o===5?12039852:13288885,o*47,.012);z0(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let o=0;o<144;o++){const a=B*s(),i=1.51+s()**1.71*.33,r=T(a)*i,c=z(a)*i,l=.023+s()**2*.105;e.ball(r,.039+s()*.046,c,l,l*(.28+s()*.34),l*.78,"moss",K(12632965,.52+s()*.7),5)}}function _r(n,e,t,s,o,a,i,r){const c=n.frame(e,a,t,i),l=ae(_2(e,t));r.box(e,t,a-.18,s,o,.93,i,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let d=0;d<4;d++){const u=c.frame(0,0,0,d*E/2),f=d%2===0?s:o,p=d%2===0?o:s;u.box(0,.13,p/2,f+.12,.23,.131,"wood",14003840);for(const b of[.41,.66])u.rod(y(-f*.53,b,p*.5),y(f*.53,b+.022,p*.5),.027,.031,"wood");const g=Math.ceil(f/.6);for(let b=0;b<=g;b++){const m=(b/g-.5)*f;u.cyl(m,.42,p*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const v of[.42,.67])u.cyl(m,v,p*.5,.059,.06,"fiber",14463355,6)}}for(let d=0;d<Math.floor(s/.56);d++){const u=-s/2+.44+d*.55;c.box(u,.131,0,.35,.1,o-.23,"bark",8611922);for(let f=0;f<Math.floor(o/.62);f++){const p=-o/2+.43+f*.58,g=.15+l()*.23;for(let b=0;b<6;b++){const m=B*b/6;c.ball(u+.08*T(m),g+.032,p+.08*z(m),.077,.19,.055,"plain",K(d%2===0?9875011:6920259,.47+.64*l()),5,$(.4+.55*l(),E*.5-m,.01))}}}const h=c.frame(0,0,-o*.28);for(const d of[-.48,-.19,.19,.48])h.cyl(d*s,1,0,.04,2.36,"wood");for(const d of[1,1.45,2.03]){h.rod(y(-s*.54,d,0),y(s*.54,d,0),.034,.035,"wood");for(let u=0;u<s/.25;u++){const f=l()*s-s*.5,p=d+l()*.12;h.ball(f,p,.012,.116,.168,.062,"plain",K(6656572,.65+l()*.5),6,$(l()-.5,l(),l()*1.5-1)),l()<.24&&h.ball(f+.032,p-.141,.02,.066,.138,.066,"plain",13989676,7)}}}function _2(n,e){return Math.floor(n*1241+e*291)}function Z2(n,e,t,s,o){const a=n.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const i of[-1,1])for(const r of[-1,1])a.box(i*1.24,.49,r*.419,.12,.96,.12,"timber"),r<0&&a.cyl(i*1.31,1.15,r*.5,.064,2.49,"wood",13871222,7);a.box(0,.905,0,2.94,.115,1.18,"board"),a.box(0,2.29,-.49,2.98,.081,.087,"timber"),a.patch("linen",9986100,12,6,(i,r,c)=>c.set((i-.5)*3.13,2.32-r*.33+.04*T(i*17)-.099*z(r*E),-.71+r*1.51),3.1,1.66),Qi(a,-.9,.98,.11,.36,.16,10364434),Qi(a,.01,.98,.08,.36,.14,15840574),Qi(a,.913,.98,.1,.36,.24,7310134),m0(a,-.73,0,.1),Ro(a,.47,0,.091,1.24,!0),Go(a,1.76,0,.14,.36,.86)}function J2(n,e,t){const s=new it;$2(s),t.finish=(f,p)=>{const g=J(f,p);return g>=1.56&&g<6.2?12.052-Math.floor((g-1.56)/.58)*.0047:g>6.42&&g<6.79?12.036:t.support(f,p)},t.disk(0,0,1.56,11.68,1.41,!1);for(const f of[-1,1])t.disk(f*1.32,0,.122,12,2.6,!1);_r(s,-9.5,2.36,4.11,2.82,12,-.34,t),_r(s,12.67,5.55,3.45,2.48,12,.31,t),Z2(s,-7.66,-6.41,.17,t),Ra(s,-11.17,-3.25,12,2.91,1.93,1.27),Ra(s,20.26,-.12,11.92,2.88,1.95,-.32),Ra(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);na(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),m0(s,14.04,12,-4.71,.87,.55,.72),Ro(s,13.25,12,-4.61,1.1,!0);const a=s.frame(-5.35,12,-6.97,.13);Go(a,0,0,0,.47,.83),Go(a,.22,0,.77,.35,.64),Qi(a,0,.846,0,.39,.159,15649925);const i=s.frame(-4.23,12,9.19,-.29);i.box(0,.537,0,1.09,.15,1.49,"board");for(const f of[-1,1]){const p=i.frame(f*.666,.5,0,$(0,0,E*.5));p.cyl(0,0,0,.112,.281,"wood",14925966),p.ring(0,0,0,.484,.484,.049,"wood",13150337),p.ring(0,0,0,.524,.524,.021,"metal",rt);for(let g=0;g<6;g++){const b=g*E/6,m=z(b)*.47,v=T(b)*.47;p.rod(y(-m,0,-v),y(m,0,v),.017,.016,"wood")}i.rod(y(.379*f,.5,-.667),y(.44*f,.22,2.23),.046,.04,"wood"),i.box(f*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),i.box(0,.757,-.692,1.08,.39,.072,"wood"),i.box(0,.737,.692,1.08,.32,.072,"wood"),Ro(i,-.21,.61,-.284,.9,!0),Ro(i,.23,.61,-.231,.798,!0);const r=s.frame(7.21,12,4.64,1.11);for(const f of[-1,1])r.box(.92*f,.27,0,.22,.56,.56,"slab");r.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[f,p,g]of c){const b=re(f,p);if(t.blocked(f,p,b+.2,.33,2.8)||J(f,p)>12&&Me(f,p)>.27)continue;const m=s.frame(f,b,p,g);m.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),m.box(0,1.42,0,.146,2.81,.156,"timber",14269843),m.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),m.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),m.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let v=0;v<4;v++)m.ring(0,2.47+v*.031,0,.102,.099,.016,"fiber",13478512,7,4);Ho(m,.565,2.096,0,.806,J(f,p)>27),t.disk(f,p,.168,b-.12,2.96)}const l=ae(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function u(f,p){const g=K(d[Math.floor(l()*d.length)],.67+l()*.59),b=f.shape("plain"),m=f.push(b,0,.004,0,.5,.5,g,.75);for(let v=0;v<=20;v++){const w=v===20?0:v,k=w<19?(w-9)*.243:E,x=p*(w===19?.17:w%4===1?1-W(w-9)*.04:w%2===0?.64-W(w-9)*.032:.256),S=z(k)*x,M=T(k)*x,q=f.push(b,S,.003+W(S)*.13+M*.051,M,S/p,M/p,g,v%2===0?.72:1.16);v&&b.idx.push(m,q-1,q)}}for(let f=0;f<101;f++){const p=B*l(),g=1.074+.429*l();z(p)<-.53&&l()>.32||u(h.frame(T(p)*g,13.064+l()*.008,z(p)*g,l()*B),.038+.054*l())}s.finish(n,e,"古井 · 村心广场")}const Zr=[16449515,15988713,15268588,14938054,15924692],On=(n,e)=>n<-35&&e>-14&&n>-123&&e<79,Bn=(n,e)=>n>28&&e<23&&n<132&&e>-70,Yc=(n,e)=>n>23&&n<88&&e>19&&e<86;class Ic extends js{directions=[];kinds=[];branch(e,t,s,o,a,i,r,c=0,l=.72){const h=y().crossVectors(t,Math.abs(t.y)>.92?y(0,0,1):y(0,1,0)).normalize();h.applyAxisAngle(t,s);const d=h.clone().cross(t).normalize();d.y<0&&d.negate();const u=this.start,f=c?2:1;for(let p=0;p<=f;p++)for(let g=0;g<=f;g++){const b=g/f,m=p/f,v=b-.5,w=e.clone().addScaledVector(h,v*o).addScaledVector(t,m*a);w.y-=m*m*.23*a+v*v*.25*o;const k=P(l,1.16,m);this.vertex(w.x,w.y,w.z,b,m,r,k);const x=d.clone().addScaledVector(h,v*.69).addScaledVector(t,.18+m*.32);if(x.y+=.76,x.normalize(),this.directions.push(x.x,x.y,x.z),this.kinds.push(i,m*(.13+.045*a)),g&&p){const S=u+p*(f+1)+g;this.quad(S-f-2,S-f-1,S,S-1)}}}geometry(){const e=super.geometry();return e.setAttribute("normal",Je(this.directions,3)),e.setAttribute("kind",Je(this.kinds,2)),e}}function e3(n,e,t=0){const s=ae(e),o=(M,q)=>P(M,q,s()),a=new it,i=new Ic,r=new it,c=n==="pine",l=n==="cherry",h=l||n==="maple",d=c?2:l?5:h?4:s()>.5?0:1,u=c?"pine":"bark",f=c?15202014:h?16777215:Zr[be(s()*Zr.length)],p=K(f,c?.89:l?1.13:h?.91:.86),g=h?13022887:15391683,b=(M,q,F)=>a.tube(M,q,u,g,F),m=o(.45,1.75)*(h?1.32:1),v=o(-.85,.85),w=[y(0,-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+m*.4,2.9,.02),y(m*.15,4.36,v*.4),y(m*.93,5.34,v*.75),y(m,6.4,v),y(m*.74,7.3,v*1.3)],k=[.7,.59,.39,.34,.305,.249,.168,.094,.022].map(M=>M*(h?1.45:c?.77:1));if(b(w,k,t?13:7),r.tube([w[0],w[2],w[4],w[6],w[8]],k.filter((M,q)=>!(q%2)),u,g,5),t)for(let M=0;M<9;M++){const q=M*B/9,F=T(q),C=z(q);b([y(F*.18,1.3,C*.18),y(F*.35,.57,C*.35),y(F*.89,.18,C*.89),y(F*1.74,-.03,C*1.74),y(F*2.2,-.15,C*2.2)],[.18,.25,.23,.12,.009],8)}const x=t?12:c?7:6;function S(M,q,F,C){const L=C?12:c?5:6;for(let A=0;A<L;A++){const D=q+A*2.4+o(-.32,.32),H=c?o(.06,.74):o(.02,1.14),V=y(T(D),H,z(D)).normalize(),Q=M.clone().addScaledVector(V,-F*o(.04,.38));Q.y+=o(-.16,.21)*F,i.branch(Q,V,o(-1.38,1.38),F*o(1.02,1.56),F*o(.89,1.42),d,K(p,o(.69,1.13)),C?1:0)}}for(let M=0;M<x;M++){const q=M/(x-1),F=2.77+q*4.37+o(-.18,.18),C=w.findIndex(Z=>Z.y>F),L=w[C-1].clone().lerp(w[C],R((F-w[C-1].y)/(w[C].y-w[C-1].y))),A=M*2.41+o(-.45,.45),D=T(A),H=z(A),V=o(.5,1.3)*(c?.67:1.44),Q=o(2.6,3.99)*(1-q*.55)*(h?1.38:1),I=L.clone().add(y(D*Q*.37,.23*V+o(-.21,.13),H*Q*.37)),N=L.clone().add(y(D*Q*.74-H*.27,V*.42,H*Q*.74+D*.27)),O=L.clone().add(y(D*Q,V,H*Q)),Y=k[C-1]*(t?.47:.54);r.tube([L,N,O],[Y,Y*.51,.018],u,g,3),b([L,I,N,O],[Y,Y*.67,Y*.42,.013],t?8:4);const se=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);S(O,A,se,!!t);for(const Z of[-1,1]){const ie=Z===-1?I:N,de=A+Z*o(.72,1.3),we=ie.clone().add(y(T(de)*Q*.43,o(.35,1.02),z(de)*Q*.43));if((t||Z===-1)&&(b([ie,ie.clone().lerp(we,.57).add(y(.02,-.12,0)),we],[Y*.59,Y*.31,.011],t?6:4),S(we,de,se*.82,!!t)),t){const ue=N.clone().lerp(O,.69).add(y(T(de)*1.17,.42,z(de)*1.17));b([N,N.clone().lerp(ue,.51),ue],[.048,.028,.005],4),S(ue,de,se*.61,!1)}}}return S(w[8],0,1.87,!!t),{low:r.shape(u).geometry(),stem:a.shape(u).geometry(),leaf:i.geometry(),bark:u}}function t3(n){const e=ae(n),t=new it,s=new Ic,o=new it;for(let a=0;a<8;a++){const i=B*a/8,r=a?T(i)*(.22+e()):0,c=a?z(i)*(.22+e()):0,l=10.7+e()*5.6,h=.047+e()*.042,d=t.frame(r,-.75,c,$(z(i)*e()*.19,0,-T(i)*e()*.16)),u=K(e()>.39?8885073:5859128,.74+e()*.45),f=[],p=Math.ceil(l/.81);for(let g=0;g<=p;g++){const b=h*(1-.58*g/p),m=(g+.064*z(g*2.13+i))*l/p;f.push([m,b*1.13],[m+.026,b])}o.frame(r,-.75,c,d.q).loft([[0,h],[l,h*.46]],"plain",u,4),d.loft(f,"plain",u,6,(g,b,m)=>(m%2?.823:1.57)*(.77+.32*g.y/l+.18*T(b*2+i)));for(let g=0;g<9;g++){const b=d.point(0,l*(.364+.59*g/9),0),m=g*2.4+i,v=y(T(m),.37+e()*.72,z(m)).normalize();s.branch(b,v,e()*2-1,1.62+e()*.6,1.72+e()*.98,3,K(13828057,.34+e()*.25))}}return{low:o.shape("plain").geometry(),stem:t.shape("plain").geometry(),leaf:s.geometry(),bark:"plain"}}function s3(n,e,t,s){let o=ae(6445);const a=new Map,i=new Map;function r(b,m,v,w,k,x=0,S=!0){const M=b+(x?"*":String(be(o()*3)));a.has(M)||a.set(M,b==="cane"?t3(158+a.size):e3(b,be(o()*45353),x));const q=M;if(i.has(q)||i.set(q,[]),i.get(q).push({x:m,y:v,z:w,scale:k,angle:o()*B,tint:K(16777215,.78+o()*.41)}),S){const F=k*(b==="cane"?.6:b==="pine"?.35:b==="maple"||b==="cherry"?.68:.47);t.disk(m,w,F,v-.75,k*4.65,!0)}}r("maple",u0.x,12,u0.z,1.12,1),r("cherry",t0.x,re(t0.x,t0.z)+1.66,t0.z,1.16,1);for(const[b,m,v]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])r("cherry",b,re(b,m),m,v,1);for(const[b,m,v]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])Me(b,m)<.3&&r("pine",b,re(b,m),m,v,1);for(const[b,m,v]of s.outcrops)o()<.27&&r("pine",b,m-.23,v,.41+o()*.51,0,!1);const c=(b,m,v)=>Me(b,m)>.03||Me(b+v,m)+Me(b-v,m)+Me(b,m-v)+Me(b,m+v)>.16||!!Ze(b,m,1.85);for(let b=0;b<2700;b++){o=ae(32644+b*29587);const m=o()*315-157,v=o()*290-178,w=re(m,v),k=Yc(m,v),x=Bn(m,v);if(J(m,v)<32||W(m)<13&&v>-94||On(m,v)||w<Ne(m,v)+.17||ts(m,v)>1.65||k||c(m,v,1.3)||!x&&(o()>.67||ht(m*.06,v*.06)<-.21)||W(m)<10&&v>=37&&v<100||W(m+56)<15&&v>-62&&v<-23||m>-92&&m<-73&&v>-85&&v<-62||m<-27&&m>-40&&v>23&&v<34||m>75&&m<137&&v<-112&&v>-133||t.blocked(m,v,w,1.12)||J(m-35,v-10)<5.3||J(m+95,v+89)<6||J(m+48,v+25)<5.5)continue;const S=o()<.028?"maple":o()<(x?.83:.27)?"oak":"pine";r(S,m,w-.16,v,(x?.85:.46)+o()*.82,0)}for(let b=0;b<710;b++){o=ae(23531+b*29401);const m=24+o()*63,v=17+o()*68;ht(m*.041,v*.041)<-.34||c(m,v,1.6)||re(m,v)<Ne(m,v)+.2||ts(m,v)>1.3||(m-51)**2+(v-60)**2<19||J(m-43.25,v-50.25)<6.46||t.blocked(m,v,re(m,v),.55)||r("cane",m,re(m,v),v,.68+.51*o())}o=ae(85743);for(const[b,m,v]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const w=re(b,m);Me(b,m)>.13||Ze(b,m,.5)||t.blocked(b,m,w,.55)||w<Ne(b,m)||r(m<-31||m>8&&b<-30||b<-17&&m>71?"cherry":"oak",b,w-.13,m,v,1)}r("maple",74.18,re(74.18,-71.32)-.34,-71.32,.89,1,!1),r("pine",129.7,re(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[b,m,v,w]of s.tips)r("pine",b,m-.21,v,w/7,0,!1);for(const[b,m,v,w]of s.ledges)r(o()<.74?"pine":"oak",b,m,v,w/7.6,0,!1);const l=n.leaves(),h=Array.from(i,([b,m])=>{const{stem:v,leaf:w,low:k,bark:x}=a.get(b);function S(L,A=!1){const D=new Oo(L,A?l:nc(n,x),m.length);return D.instanceMatrix.setUsage(Ms),D.setColorAt(0,new Kt),D.instanceColor.setUsage(Ms),D.frustumCulled=!1,D.name=b,rc(D,A?2:1),e.add(D),D}const M=S(v),q=S(k),F=S(w,!0),C=m.map(({x:L,y:A,z:D,scale:H,angle:V,tint:Q})=>({x:L,y:A+H*(b.startsWith("cane")?7:4.3),z:D,scale:H,tint:Q,transform:new rs().compose(y(L,A,D),$(0,V,0),y(H,H,H))}));if(!b.startsWith("cane"))for(const L of C)L.scale>.47&&t.sight.add(k,L.transform);return{trees:C,near:M,far:q,crown:F}}),d=y(0,1e6),u=y(),f=y();let p=-1;const g=(b,m)=>{b.count=m,b.visible=m>0,m&&(b.instanceMatrix.clearUpdateRanges(),b.instanceMatrix.addUpdateRange(0,m*16),b.instanceMatrix.needsUpdate=!0,b.instanceColor.clearUpdateRanges(),b.instanceColor.addUpdateRange(0,m*3),b.instanceColor.needsUpdate=!0)};return(b,m=!1)=>{n.cam.getWorldDirection(f);const v=n.quality;if(!m&&v===p&&d.distanceToSquared(b)<.81&&f.dot(u)>.995)return;p=m?-1:v,d.copy(b),u.copy(f);const w=[21,31,48,79][v],k=T(.29+Math.atan(Math.tan(n.cam.fov*E/360)*J(1,n.cam.aspect)/n.cam.zoom));for(const{trees:x,near:S,far:M,crown:q}of h){let F=0,C=0,L=0;for(const A of x){const D=A.x-b.x,H=A.y-b.y,V=A.z-b.z,Q=D*D+H*H+V*V;if(!m&&Q>2601&&D*f.x+H*f.y+V*f.z<Math.sqrt(Q)*k-17-A.scale*9)continue;const I=m||Q<(w*(.46+.61*A.scale))**2,N=I?S:M,O=I?F++:C++;N.setMatrixAt(O,A.transform),N.setColorAt(O,A.tint),q.setMatrixAt(L,A.transform),q.setColorAt(L++,A.tint)}g(S,F),g(M,C),g(q,L)}}}const o3=()=>{const n=new js;for(let s=0;s<2;s++){const o=s*E*.5,a=T(o),i=z(o),r=n.start;for(const[c,l]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])n.vertex(a*c+i*.11*l,l,i*c-a*.11*l,c+.5,l,16777215,.4+.66*l);n.quad(r,r+1,r+2,r+3)}const e=n.geometry(),t=e.getAttribute("normal");for(let s=0;s<t.count;s++)t.setXYZ(s,t.getX(s)*.32,1,t.getZ(s)*.32);return e};function i3(n,e){const t=ae(403),s=new Map;function o(l,h,d,u,f,p,g){const b=be(l/22)+":"+be(d/22);s.has(b)||s.set(b,[]),s.get(b).push([l,h,d,u,f,p,t()*B,g])}for(let l=0;l<135e3;l++){const h=-146+t()*292,d=-160+t()*258,u=re(h,d);if(J(h,d)<11.5||Me(h,d)>.46||Yt(Ss,h,d)>.6||Ne(h,d)>u+.035||ts(h,d)>1.25)continue;const f=ht(h*.24,d*.24);if(f<-.23&&t()<.69)continue;const p=.21+t()*.29+f*.16,b=(u<Ne(h,d)+2||Bn(h,d))&&t()<.41,m=b?6:t()<.09?8+be(t()*4):7;o(h,u-.048,d,m,p*(1.27+t()*.67),p*(b?1.21:1),b?.46:.49+t()*.39)}for(let l=0;l<46200;l++){const h=-126+t()*91,d=-15+t()*96,u=re(h,d);if(((h+80)/47)**2+((d-36)/47)**2>1+.51*xe(h*.1,d*.1)||Me(h,d)>.47||u<Ne(h,d)+.3||ts(h,d)>1.05)continue;const p=z(h*.136+d*.33+ht(h*.06,d*.066)*2.9)+xe(h*.36,d*.3)*.38+t()*.23;let g=p<-.63?9:p<-.12?8:p<.19?10:p<.6?11:8;const b=ht(h*.19,d*.19);t()<.24+.37*b||b<-.28?g=7:t()<.18&&(g=8+be(t()*4));const m=.19+t()*.38+.12*b;o(h,u-.042,d,g,m*1.32,m*(g===9?1.31:1),.64+.49*t())}for(let l=0;l<8100;l++){const h=-31+t()*62,d=-28+t()*58,u=re(h,d);if(J(h,d)<11.4||Me(h,d)>.35||Yt(Ss,h,d)>.7||u<Ne(h,d)+.22)continue;const f=.24+.45*t(),p=t()>.43?7:t()>.48?6:8+be(t()*3);o(h,u-.03,d,p,f*(p===6?1.43:1.23),f,.75+t()*.41)}function a(l,h,d,u,f,p,g=!1){const b=Math.max(4,Math.round(u));for(let m=0;m<b;m++){const v=t()*B,w=d*Math.sqrt(t()),k=l+T(v)*w,x=h+z(v)*w,S=re(k,x),M=ts(k,x);if(M>1.32||S<Ne(k,x)+.052||Ze(k,x,.39)||!g&&(Me(k,x)>.19||Yt(Ss,k,x)>.81))continue;const q=t(),F=q<.24?7:q<.43?6:q<.51&&f>=8?10:f,L=p*(.68+t()*.75)*(1-.6*(w/d)**2)*(F===6?.89:F===9?1.07:1);o(k,S-.04-M*.056,x,F,L*(F===6?1.73:1.32),L,(F<8?.43:.73)+t()*.38)}}for(const[l,h,d,u,f]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])a(l,h,d,22+12*d*d,u,f,J(l,h)<17);for(let l=0;l<112;l++){const h=l*.27,d=(l%2?1:-1)*(9+t()*26),u=37+t()*10+z(h);re(d,u)>Ne(d,u)&&a(d,u,1.34+t()*1.82,36,l%3?8:9,.57+t()*.28)}for(const l of ho.slice(2))for(const h of[-1,1]){const d=(l.w*.5+.18)*h,u=l.d*.5+1.56,f=l.x+T(l.rot)*d+z(l.rot)*u,p=l.z-z(l.rot)*d+T(l.rot)*u;Me(f,p)<.25&&J(f,p)>11.5&&a(f,p,.95,19,h<0?8:6,.693,!0)}for(const l of p0){const h=Us(l,1.42);for(let d=0;d<h.length-1;d++){const u=h[d],f=h[d+1],p=Math.atan2(f.x-u.x,u.z-f.z);if(J(u.x,u.z)<15.3||On(u.x,u.z))continue;const g=Yc(u.x,u.z)||Bn(u.x,u.z),b=l.name==="north"||l.name==="pond"||l.name==="cliff";if(t()>(g?.79:b?.72:.43))continue;const m=(l.width+1.03+t()**2*4.14)*(t()<.5?-1:1),v=u.x+T(p)*m,w=u.z+z(p)*m,k=.63+t()*1.76,x=g||t()<.33?6:t()<.67?8:t()<.66?9:10;a(v,w,k,12+10*k,x,(g?.68:.49)+t()*.45)}}for(let l=0;l<159;l++){const h=B*t(),d=1.55+t()**2*.37,u=T(h)*d,f=z(h)*d,p=.07+t()**1.6*.23;o(u,12.04,f,l%9?7:10,p*1.32,p,.66+t()*.22)}const i=n.leaves(),r=[],c=new Kt;for(const[l,h]of s){const d=o3(),u=new Float32Array(h.length*2),f=new Oo(d,i,h.length),p=new rs,g=new at,b=y(0,1,0),m=y(),v=y();let w=80;for(let k=0;k<h.length;k++){const[x,S,M,q,F,C,L,A]=h[k];u[k*2]=q,u[k*2+1]=C*.29,p.compose(v.set(x,S,M),g.setFromAxisAngle(b,L),m.set(F,C,F)),f.setMatrixAt(k,p),c.setScalar(A),q===7&&(c.r*=.8,c.g*=.91,c.b*=.57),f.setColorAt(k,c),On(x,M)&&(w=168)}d.setAttribute("kind",new Vs(u,2)),f.computeBoundingSphere(),r.push({center:f.boundingSphere.center,m:f,far:w}),f.name="Wildflowers · "+l,e.add(f)}return l=>{const h=n.quality,d=h<1?.52:h<2?.77:1;for(const{center:u,m:f,far:p}of r){const g=u.distanceTo(l);f.visible=g<p*d,f.visible&&(f.count=Math.ceil(f.instanceMatrix.count*P(1,.16,j(30,p*d,g))*(h===0?.68:1)))}}}const Bt=12,a3=`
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
}`,n3=gt+Ns+`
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
}`;function r3(){const n=ae(2421),e=[],t=[],s=[];for(let o=0;o<11;o++){const a=o*2.399+n()*.61,i=.018+n()*.186,r=.063+n()*.083,c=T(a),l=z(a),h=.008+n()*.013,d=.53+.52*n(),u=.58+.56*n(),f=e.length/3;for(const[p,g]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const b=i+r*p*p;e.push(c*b+l*h*g,p*d,l*b-c*h*g),t.push(p,u*(g<0?.81:1.06))}s.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}return{pos:Je(e,3),data:Je(t,2),index:new sr(s,1)}}function c3(n,e){const t=r3(),s={value:25},o=new qe({uniforms:{...n.uniforms,uReach:s},vertexShader:a3,fragmentShader:n3,side:ot}),a=new Ps;e.add(a);function i(u,f){const p=ae(4577+u*8192+f),g=[],b=[],m=u*Bt,v=f*Bt;let w=1/0,k=-1/0;for(let M=0;M<1680;M++){const q=m+p()*Bt,F=v+p()*Bt;if(J(q,F)<11.29||Yt(Ss,q,F)>.43||Me(q,F)>.34)continue;const C=re(q,F);if(C<Ne(q,F)-.04||Ze(q,F,.18))continue;const L=re(q+.5,F)-re(q-.5,F),A=re(q,F+.5)-re(q,F-.5),D=J(L,A);if(D>1.01||D>.65&&p()>.52)continue;const H=.5+.26*xe(q*.416,F*.416)+.31*xe(q*.19,F*.19);if(p()>.33+H||H<.15)continue;const V=(.119+.32*H)*(.41+p()*.65)*(1-j(.13,.4,Me(q,F))),Q=R(.37+xe(q*.14,F*.14)*.34+.25*xe(q*.58,F*.58)+p()*.14);g.push(q,C-.024,F,V),b.push(p()*B,L,A,Q),w=Math.min(w,C),k=Math.max(k,C)}if(!g.length)return null;const x=new J0;x.setAttribute("position",t.pos.clone()),x.setIndex(t.index.clone()),x.setAttribute("blade",t.data.clone()),x.setAttribute("tuft",new Vs(new Float32Array(g),4)),x.setAttribute("detail",new Vs(new Float32Array(b),4)),x.instanceCount=g.length/4,x.boundingSphere=new ya(y(m+Bt*.5,(w+k)*.5,v+Bt*.5),J(Bt*.74,(k-w)*.5)+.72);const S=new Dt(x,o);return S.name="Meadow · "+u+","+f,a.add(S),S}const r=new Map;let c=500,l=500,h=-1,d=-1;return u=>{const f=n.quality;if(a.visible=f>0,!f||J(c-u.x,l-u.z)<2.2&&h===f&&n.density===d)return;c=u.x,l=u.z,h=f,d=n.density;const p=s.value=[0,13,23,30][f],g=be(u.x/Bt),b=be(u.z/Bt),m=Math.ceil(p/Bt)+1,v=new Set;for(let w=g-m;w<=g+m;w++)for(let k=b-m;k<=b+m;k++){if(J(u.x-(w+.5)*Bt,u.z-(k+.5)*Bt)>p+Bt*.76)continue;const S=w*1024+k;v.add(S),r.has(S)||r.set(S,i(w,k));const M=r.get(S);if(!M)continue;const q=M.geometry;q.instanceCount=Math.ceil(q.getAttribute("tuft").count*Math.min(1,(f===1?.47:f===2?.82:1)*d)),M.visible=!0}for(const[w,k]of r)v.has(w)||(k&&(k.visible=!1),r.size>72&&(k&&(a.remove(k),k.geometry.dispose()),r.delete(w)))}}class l3{constructor(e){this.r=e,a2(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new jh(e,t,s.sight);this.floor=u2(e,t);const a=yh(e,t),i=b2(e,t,s,o);j2(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),X2(e,t,s),J2(e,t,s),N2(e,t,s),this.forest=s3(e,t,s,i);const r=i3(e,t),c=c3(e,t);r2(o,s),c2(o),n2(o,s),o.finish(),e.shelter.attach(t),this.cranes=e2(e,t),this.grass=l=>{this.floor(l),this.forest(l),a(),r(l),c(l),o.update()},this.cave=T2(e,this.under,this.river),e.uniforms.uLampGrid.value=g2(),this.switch("surface")}r;surface=new Ps;under=new Ps;land=new Cc;cave;zone="surface";stream=new Ps;river=new Ps;clouds=new Ps;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const ls=["L","R"],Xt=n=>n==="L"?-1:1,h3={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26};class d3{constructor(e){this.role=e,this.hero=e==="hero",this.woman=["guide","vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||e==="stranger",this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,$(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0);for(const t of ls){const s=Xt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),(this.hero||e==="smith")&&this.joint("cap"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*(this.hero||e==="smith"?.188:this.woman?.182:.203),.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero?(this.joint("robe"+t,"hip",s*.081,.058,0),this.joint("robeEnd"+t,"hip",s*.081,.058,0)):(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new js;surfaces=[];indices=[];weights=[];hero;woman;masked;old;loose;joint(e,t,s,o,a,i=0){const r=t?this.joints.get(t):null,c=y(s,o,a),l=h0(i),h=r?c.clone().applyQuaternion(r.world).add(r.pos):c.clone(),d=r?r.world.clone().multiply(l):l.clone(),u={id:e,parent:t,at:c,rot:l,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,u)}piece(e,t,s){const o=this.joints.get(e),a=this.ids.get(e),i=new it(0);t(i);const r=y();for(const{s:c,key:l}of i.buckets.values()){const h=this.geo.start,d=h3[l];if(d===void 0)throw Error("未知角色材质 "+l);for(let u=0;u<c.p.length;u+=3){r.fromArray(c.p,u);const f=s?.(r);let p=a,g=0;f&&(p=this.ids.get(f[0]),g=R(f[1])),this.indices.push(a,p,0,0),this.weights.push(1-g,g,0,0),r.applyQuaternion(o.world).add(o.pos),this.geo.p.push(r.x,r.y,r.z),this.geo.c.push(c.c[u],c.c[u+1],c.c[u+2]),this.surfaces.push(d)}for(const u of c.uv)this.geo.uv.push(u);for(const u of c.idx)this.geo.idx.push(h+u)}}finish(){const e=this.geo.geometry();if(this.morphs.size){const t=new Float32Array(this.geo.start*4);for(const[s,o]of this.morphs)t.set(o,s*4);e.setAttribute("gesture",Je(t,4))}return e.setAttribute("surface",Je(this.surfaces,1)),e.setAttribute("skinIndex",new sr(this.indices,4)),e.setAttribute("skinWeight",Je(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const Kc=`attribute float surface; varying float vSurface; varying vec3 vBind;
`+V0.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;"),u3=`attribute vec4 gesture;uniform float uBlink,uSpeak,uSeal;uniform vec2 uGrasp;uniform vec3 uMuscle,uWisps;
`+Kc.replace("vec3 transformed=position;",`float response=gesture.w<.5?uBlink:gesture.w<1.5?uGrasp.x:gesture.w<2.5?uGrasp.y:gesture.w<3.5?uMuscle.x:gesture.w<4.5?uMuscle.y:uMuscle.z;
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
 if(surface>25.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),f3=gt+Ns+`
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
`;function p3(n,e,t,s,o){const a=new qe({uniforms:{...n.uniforms,tCloth:{value:n.maps.cloth},tGrain:{value:n.maps["cloth.nor"]},tHide:{value:n.maps.wood},tHideN:{value:n.maps["wood.nor"]},tFace:{value:n.maps.faces||n.maps.lime},tWeave:{value:n.maps.homespun},tAttire:{value:n.maps.clothkit},uGear:{value:new no},uKnot:{value:y()},uGrasp:{value:new Pt},uFocus:{value:new Pt},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?u3:Kc,fragmentShader:f3,vertexColors:!0,side:ot,name:"人物 · "+o}),i=new Gl(t.g,a);i.name=o;const r={};for(const{id:c,parent:l,at:h,rot:d}of t.bones){const u=new Ol;u.name=c,u.position.copy(h),u.quaternion.copy(d),u.rotation.order="YXZ",r[c]=u,l?r[l].add(u):i.add(u)}return i.bind(new Bl(Object.values(r))),i.boundingSphere=new ya(y(0,.91,0),2.64),i.layers.enable(1),e.add(i),{model:i,bones:r,mat:a}}const zi=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,57,-9],[66,65,10],[59,26,26],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,74,-8],[71,76,17],[71,48,36],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,95,9],[79,91,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(n=>new fo(n.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function Wt(n,e,t=0){const s=B*(n-Math.floor(n)-.5),o=s<0?-1:1,a=W(s)/E,i=R(e)*(zi.length-1),r=Math.min(zi.length-2,Math.floor(i)),c=i-r,l=g=>{const b=zi[R(g,0,zi.length-1)].getPoint(a);return b.x*=o,b},h=l(r),d=l(r+1),u=h.clone().lerp(d,c*c*(3-2*c));u.addScaledVector(d.clone().sub(l(r-1)),.5*c*(1-c)*(1-c)),u.addScaledVector(h.sub(l(r+2)),.5*c*c*(1-c));const f=u.clone().sub(y(0,.074,.025)).normalize(),p=t+(.0024*z(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return u.addScaledVector(f,p),u.y+=.0011*z(s*29+e*4)+.0018*z(s*9-e*1.7)+.0023*T(34*s)*j(.23,0,e),u.x+=.0034*z(e*E*2.7),u}function m3(n){const e=ae(6354),t=2367265;n.piece("head",s=>{const o=()=>K(t,.59+1.07*e());s.patch("combed",t,96,28,(c,l,h)=>h.copy(Wt(c,l)),38,1,(c,l)=>.54+.51*z(E*l)+.087*z(c*73));for(let c=0;c<153;c++){const l=c/153,h=.007+e()*.012,d=.0014+.0056*e(),u=.037*(e()-.51),f=e()*B;s.patch("combed",o(),3,16,(p,g,b)=>{const m=l+(p-.5)*h+g*u+z(E*g)*.007*T(l*24+f),v=d*(.16+z(E*p)*.94)*(.27+.87*z(E*g));b.copy(Wt(m,g,v))},1,1,(p,g)=>.6+.61*z(p*E)-.13*g)}const a=(c,l,h,d=!1,u=1)=>{const f=new fo(c),p=e()*6.28,g=(e()-.5)*1.26,b=e()*.0013+3e-4;s.patch(d?"fringe":"combed",o().multiplyScalar(u),l>.0026?2:1,12,(m,v,w)=>{w.copy(f.getPoint(v));const k=h+g*v+.16*z(p+v*4.2),x=l*(m-.5)*(.64+z(E*v)*.54)*(1-.972*v**3);w.x+=x*T(k)+b*z(p+9*v),w.z+=x*z(k)+b*T(p+11*v),w.y+=x*.28*z(p+3*v)},1,1,(m,v)=>.89+.24*v)};for(let c=0;c<135;c++){const l=e(),h=(e()-.5)*.068,d=.006+e()*.017,u=Array.from({length:7},(f,p)=>{const g=p/6;return Wt(l+g*h,.017+g*.93,d*z(E*g)*(.86+.3*T(g*7.1)))});a(u,21e-5+e()*68e-5,l*B,!1,1.08)}for(let c=0;c<129;c++){const l=c%2===0?1:-1,h=l*e()*.117,d=e()-.5,u=.5+h,f=l*.009+d*.017,p=Wt(u,.079,8e-4);p.y-=.004+e()*.009,p.z-=.0016;const g=p.clone().add(y(-l*.003,-.004,.006)),b=p.clone().lerp(Wt(u+f,.132,.006),.53);b.x+=.0014*z(h*88+d*.32),b.z-=.003;const m=[g,p,b,Wt(u+f,.213,.009+.005*e()),Wt(u+f*.66,.33,.004),Wt(u,.57,.001)];a(m.reverse(),19e-5+58e-5*e(),.55*l,!1,2.21)}for(const c of[-1,1]){for(let l=0;l<50;l++){const h=e(),d=e()-.5,u=e(),f=e(),p=c*.5,g=[y(c*(.051+d*.026),.157+u*.021,-.046+.044*h),y(c*(.068+u*.009),.138+d*.028,-.072+.052*h),y(c*(.071+h*.008+u*.004),.099+d*.033,-.069+.054*h),y(c*(.071+h*.006+u*.005),.074+d*.028,-.059+.046*h),y(c*(.069+h*.004+.007*d),.037-f*.016,-.052+.038*h),y(c*(.061+h*.012+.009*d),.032-f*.046,-.039+.031*h+.012*d)];a(g,(l<17?.0039:.00116)*(.49+.88*u),p*E,!0,.78)}for(let l=0;l<42;l++){const h=e(),d=e(),u=e()-.5,f=e(),p=c<0?.007:0,g=[y(c*(.012+.029*h),.15+u*.011,-.084+.01*h),y(c*(.036+.019*h),.148+u*.018,-.109+.005*h),y(c*(.062+.013*h),.122+.028*u,-.095+.016*h),y(c*(.063+.018*h),.095+.014*u,-.078+.017*h),y(c*(.058+h*.022+.012*u),.073-.041*d-p,-.077+.016*h+u*.008)];l<12&&(g[1].x*=.76,g[2].x*=.78,g[3].x*=.81,g[4].x*=.82,g[2].z-=.015,g[3].z-=.017,g[4].z-=.021,g[4].y+=.034),a(g,(l<18?64e-5:.00128)*(.3+f),.56*c,!0,1.24)}for(let l=0;l<22;l++){const h=e(),d=e(),u=e()-.5,f=e(),p=l<9,g=p?.019+.024*h:.044+.031*h,b=p?.068+.049*d:.011+.072*d,m=p?-.089+.009*f:-.049+.031*f,v=[y(c*g,.164+d*.019,m+.054),y(c*(g+.017),.164+.014*u,m+.006*u),y(c*(.071+h*.014),.127+f*.027,m-.016*d),y(c*(.075+h*.021),.102+.029*u,m+.012),y(c*(.081+h*.016),.073+.03*u,m+.011),y(c*(.068+h*.021),b,m-.019*u+.008)];p&&(v[1].x*=.75,v[2].x*=.78,v[3].x*=.78,v[4].x*=.82,v[5].x*=.796,v[1].z-=.014,v[2].z-=.015,v[3].z-=.009,v[4].z-=.014,v[3].y+=.016,v[4].y=.091+b*.124),a(v,(l%4?84e-5:.00173)*(.54+d),.6*c,!0,1.17)}for(let l=0;l<60;l++){const h=e(),d=e(),u=(e()-.5)*.022,f=.5+c*(.3+.2*h),p=Wt(f,.05,.003),g=p.clone();g.y-=.017+.025*d,g.x-=c*.012*e(),g.z+=u;const b=g.clone().add(y(u,-.013*e(),.008*e())),m=[Wt(f,.58,.003),Wt(f+.013*c,.35,.011*e()),Wt(f,.18,.009),p,g,b];a(m,69e-5+e()*.0026,h*c*2,!0,.94)}}const i=s.frame(0,.181,.059,$(.52,.04,-.094));i.ball(0,-.008,0,.043,.033,.048,"hair",t,18);for(let c=0;c<4;c++){const l=i.frame(0,-.008+c*.0057,0,$((c-1.5)*.048,c*.02,-.076+c%2*.147));l.cyl(0,0,0,.049-c*.001,.011,"knotband",K(4539984,.83+e()*.48),33),l.ring(0,.006,0,.049-c*.001,.049-c*.001,.0015,"knotband",K(5328720,.75+e()*.56),34,4)}const r=(c,l,h)=>{const d=P(-E*.5,E*.5,l),u=.042+z(d)*(.036+h)+.0025*z(7*c+5*d)*T(d),f=z(c)*(.047+h)*T(d)-.004*T(d*2),p=T(c)*(.051+h)*T(d)+.011;return y(f,u,p)};i.patch("combed",t,41,14,(c,l,h)=>h.copy(r(B*c+.5*l,l,0)),15,1);for(let c=0;c<64;c++){const l=B*c/64,h=.003+.007*e(),d=.108+.14*e();i.patch("combed",o(),3,11,(u,f,p)=>{p.copy(r(l+d*(u-.5)+.7*f+.19*z(l)*z(3*f),f,h*(.12+.88*z(E*u))))},1,1)}for(let c=0;c<83;c++){const l=B*e(),h=e(),d=c%3===0,u=.76*e(),f=Array.from({length:10},(p,g)=>{const b=g/9;return r(l+u*b,.026+(d?.58:.95)*b,.004+h*(d?.031:.016)*z(E*b*(d?.58:1)))});i.tube(f,f.map((p,g)=>(13e-5+28e-5*h)*(1-.91*(g/9)**4)),"hair",K(t,1.6+e()*.83),3)}}),n.piece("knot",s=>{for(const o of[-1,1]){const a=o>0?.178:.133,i=(r,c,l)=>{l.set((r-.5)*.029+o*(.011+.014*c)+.008*z(3.7*c+o),-.006-c*a+.004*z(5*r)+.004*o,.027+.036*z(c*2.1)+.006*z(r*E*2+c)+.0014*z(c*16+r))};s.patch("knotband",o>0?5855586:4737881,8,19,i,.042,.18,(r,c)=>.83+.22*z(E*r)-.19*c);for(const r of[.012,.982])s.tube(Array.from({length:21},(c,l)=>{const h=y();return i(r,l/20,h),h}),98e-5,"knotband",4802901,4);for(let r=0;r<14;r++){const c=y();i(e(),1,c),s.rod(c,c.clone().add(y(.002,-.008*e(),.001)),53e-5,13e-5,"knotband",6381155,3)}}s.ball(0,-.007,.034,.023,.018,.016,"knotband",4670283,14)},s=>["knotEnd",j(.035,.152,-s.y)])}const b3=[12947052,11499348,13079401,14394239];function Xc(n){return n==="guide"||n==="vendor"?3:n==="elder"?2:n==="smith"||n==="villager"||n==="bandit"?1:0}function g3(n,e){const t=ae(3933),s=n.role==="smith",o=()=>K(s?4800055:3614754,.35+t()*.978);for(let a=0;a<(s?206:94);a++){const i=t()-.5,r=i*.084,c=W(i)*2,l=t(),h=-.114+.022*c**1.84,d=-.027-.011*l+c*c*.008,u=(.52+t()*.98)*(s?.0013:.00176),f=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(r,d,h+.011),y(r*.99,d-.006,h),y(r*.94,d-f*.64,h-.003+l*.006),y(r*.82,d-f,h+.009)],[28e-5,u,67e-5,45e-6],"hair",o(),3)}for(const a of[-1,1])for(let i=0;i<(s?87:44);i++){const r=t(),c=.01+t()*.012,l=.003+.029*r,h=.009-.005*r+t()*.004,d=-.116+.015*r*r;e.tube([y(a*l,h,d+.009),y(a*(l+.002),h-.005,d),y(a*(l+.005),h-c*.68,d-.001),y(a*(l+.006),h-c*(.51+.66*r),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function v3(n){const e=n.frame(0,0,-.009);e.loft([[-.092,.078,.062],[-.061,.094,.076,0,-.019],[-.028,.101,.091,0,-.022],[.011,.097,.114,0,-.019],[.038,.094,.114,0,-.012]],"linen",2368044,32,(t,s,o)=>(t.y-=o*.004*W(z(s)),t.z*=1+.036*z(7*s+2*o),.61+.22*T(2*o+s))),e.tube([y(-.078,.018,-.07),y(-.042,.024,-.118),y(0,.036,-.134),y(.042,.024,-.118),y(.078,.018,-.07)],.0035,"binding",8399654,5)}function y3(n,e){const t=ae(432+n.role.charCodeAt(0)*37),s=n.role==="smith",o=n.role==="elder",a=n.role==="guide",i=s||a,r=o?6510929:s?3354155:n.masked?1644829:2169886,c=n.masked?7610907:a?9091753:o?5002839:s?5521457:5849916,l=()=>K(r,.41+1.33*t()),h=(p,g,b=0)=>{const m=Wt(p,g,b);return m.y-=j(.2,.95,g)*(o?.041:s?.015:a?.021:0),m.z+=j(.2,.95,g)*(o?.023:s?.012:a?.015:.004),m};e.patch("combed",r,i?61:36,i?19:13,(p,g,b)=>b.copy(h(p,g)),37,1,(p,g)=>.51+.54*z(E*g));const d=i?76:41;for(let p=0;p<d;p++){const g=p/d,b=.014+.021*t(),m=.007*t(),v=.021*(t()-.5);e.patch("combed",l(),2,i?11:7,(w,k,x)=>{x.copy(h(g+v*k+(w-.5)*b,k,.0011+m*(.147+.86*z(E*w))*z(E*k)))},1,1,(w,k)=>.61+.35*z(E*w)+.2*k)}for(let p=0;p<(i?107:50);p++){const g=t(),b=.05*(t()-.5),m=.004+.013*t(),v=Array.from({length:8},(x,S)=>h(g+S*b/7,S*.134+.029,m*z(S*.42))),w=32e-5+58e-5*t(),k=n.old&&t()<(s?.46:.64);e.tube(v,v.map((x,S)=>w*z(.04+S*.437)),"hair",k?K(11446172,.54+t()*.34):l(),3)}for(const p of[-1,1])for(let g=0;g<(i?34:21);g++){const b=t(),m=t()-.5,v=.037-t()*(n.woman?.084:.035),w=-.069+b*.051,k=n.old&&t()<.32;e.tube([y(p*(.048+m*.012),.167,w+.036),y(p*(.066+m*.018),.131,w-.003),y(p*(.071+.012*b),.098+m*.029,w),y(p*(.07+.01*b),.055+m*.019,w+.007),y(p*(.063+.01*b),v,w+.012+m*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",k?K(9406076,.3+.62*t()):l(),3)}const u=e.frame(0,o?.139:a?.157:s?.166:.181,o?.103:a?.085:s?.072:.061,$(o?.88:.52,.041,-.068));u.ball(0,-.012,0,.048,.048,.042,"hair",r,15);const f=a?.061:s?.046:.05;u.ball(0,.044,0,f,.044,f,"hair",r,16);for(let p=0;p<31;p++){const g=u.frame(0,.045,0,p*B/31),b=f*(.93+.13*t());g.tube([y(.006,.046,0),y(.004,.037,.63*b),y(0,.013,b),y(-.004,-.011,b),y(-.006,-.033,b*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",l(),4)}for(let p=0;p<4;p++)u.ring(0,-.013+p*.006,0,.048,.048,.006,"binding",K(c,.6+.25*t()),19,4);if(n.woman||s){const p=a?14792818:8873802;u.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",p,7),n.woman&&u.ball(.093,.027,0,.014,.011,.011,"metal",a?10142888:13408621,9)}n.masked&&v3(e),(s||n.role==="villager")&&g3(n,e),(n.woman||n.masked)&&n.piece("knot",p=>{for(const g of[-1,1])p.patch("linen",c,5,14,(b,m,v)=>{v.set((b-.5)*.034+g*(.011+m*.024)+.012*z(m*5+g),-m*(g>0?.225:.173)-.014*b*b,.008+m*.077+.019*z(E*m)+.014*b+.013*z(b*4))},.04,.22,(b,m)=>.87+.29*z(2.1*b));if(p.ball(0,.001,.011,.023,.021,.017,"linen",K(c,.83),8),a)for(let g=0;g<19;g++){const b=g/19*B,m=z(b)*.035,v=T(b)*.021,w=.415+.173*t();p.tube([y(m*.6,0,v),y(m*.97,-.106,.062+v),y(m,-.21,.07+v),y(m*1.12,-.37,.115+v),y(m*.82,-w,.111+v)],[.005,.013,.012,.008,5e-4],"hair",l(),4)}},p=>["knotEnd",j(.064,.18,-p.y)])}function x3(n){if(io(n,0),io(n,1),io(n,6),n.hero){m3(n);return}n.piece("head",e=>y3(n,e))}const $c=16053489,Vn=5723218,Fo=(n,e)=>Math.exp(-(n*n)/(e*e)),Si=.188,w3=.332,Un=.179,L0=(n,e,t,s,o)=>n*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,_c=n=>.151+.038*j(0,1,n),Wn=n=>Un+.178*(.5-.5*T(n*E)),Zc=n=>.097*z(E*n)*(.92+.14*n);function Jc(n){n.piece("body",e=>{for(const t of[-1,1]){const s=t>0?"shirtBack":"shirt",o=(r,c,l)=>{const h=(r-.5)*2*t,d=W(h),u=h*1.571,f=R((c-.5)*2),p=R(c*2),g=.0028*z(24*h-5*c+T(c*4.5))+.0021*z(13*h+c*9),b=.006*T(c*76+5*h+z(8*h+c*5))+.003*T(c*119-5*h),m=(g+b*Fo(c-.218,.147)+.0016*xe(r*42,c*33))*j(1,.77,d)*j(1,.87,c);if(c<=.5){const V=.151+.011*Fo(p-.48,.27)+.007*Fo(p-.78,.138);l.set((V+m)*z(u),P(-.014,Un,p),t*(.118+.009*z(E*p)+m)*T(u));return}const v=_c(f),w=P(.151*z(u),h*v,j(0,.8,f)),k=j(.67,1,d),x=.189*d,S=t>0?.398:.278,M=R(x/.087),q=.404-.053*j(.054,.213,x),F=P(S,q,t>0?j(.035,.088,x):M),C=t>0?.068*(1-j(.019,.091,x)):.139*(1-M**1.99),L=P(P(Un,F,f),Wn(f),k),A=L0(.118*T(u),.143-.043*d,.121-.016*d,C,f),D=P(A,Zc(f),d**3.15),H=.0052*T(34*d+f*11)*Fo(f-.729,.272)*j(.28,.68,d)*j(1,.86,d);l.set(w+m*h,L,t*(D+m+H))};e.patch(s,n.hero?$c:15851464,60,42,o,1,1,(r,c)=>{const l=Fo(c-.47,.14)*(1-j(.01,.21,Math.min(r,1-r)));return(.73+.31*j(.111,.35,c))*(1-.38*l)*(.96+.057*z(r*22+3*c))});const a=(r,c)=>(o(.5+.5*r,1,c),c.y+=9e-4,c),i=Array.from({length:23},(r,c)=>a(.391+c*.605/22,y()));e.tube(i,.00214,"binding",4473415,5);for(let r=0;r<16;r++){const c=a(.412+.034*r,y()),l=a(.43+.034*r,y());c.y+=.0021,l.y+=.0021,e.rod(c,l,48e-5,6e-4,"binding",7695973,4)}}},e=>{if(e.y<.107)return["hip",.73*j(.107,0,e.y)];const t=j(.081,.149,W(e.x))*j(.106,.177,e.y);return[e.x<0?"capL":"capR",t]})}function Jr(n,e){const t=e>0?0:.006,s=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(s.length=8);const o=d=>{const u=s.map((f,p)=>y(f[d]*e,f[d+1],f[d+2]-t*j(4,7,p)));return new fo(u,!1,"catmullrom",.47)},a=o(0),i=o(3),r=(d,u,f,p=0)=>{const g=a.getPoint(u),b=i.getPoint(u),m=a.getTangent(u),v=y().crossVectors(b.clone().sub(g),m).normalize().multiplyScalar(e);f.copy(g).lerp(b,d);const w=.0029*z(d*E)+7e-4*T(u*44+d)+p;return f.addScaledVector(v,w),f},c=s.length*6,l=(d,u,f=0)=>r(d,u/c,y(),f);n.patch("binding",9863531,6,c,(d,u,f)=>{r(d*.355-.015,u*6.6/(s.length-1),f)},.041,.33,(d,u)=>.51+.25*z(d*E)),n.patch("binding",7693135,6,c,(d,u,f)=>{r(-.228*d,u*5.75/(s.length-1),f),f.y-=.024*d},.046,.35,()=>.57),n.patch("shirtBack",12960186,11,c,(d,u,f)=>{r(.03+d*(1.01+.3*j(0,.4,u)),u,f,-.007),f.y-=.004},.31,.746,()=>.72),n.patch("sleeve",16777215,10,c,(d,u,f)=>{const p=.23-.21*j(5.2,6.16,u*(s.length-1));r(P(p,1,d),u,f,.0014)},.263,.711,(d,u)=>1.02+.09*z(4.3*d)+.052*z(19*u));for(const[d,u]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const f=Array.from({length:c+1},(p,g)=>l(d>.5?d:d-.19*j(5.2,6.16,g/6),g,.0024));n.tube(f,u,"binding",d<.24?8089697:Vn,4)}const h=Math.ceil(a.getLength()/.0076);for(let d=0;d<h;d++){const u=l(.874,c*(d+.07)/h,.0028),f=l(.873,c*(d+.69)/h,.0028);n.rod(u,f,49e-5,46e-5,"binding",8813421,3)}}function el(n){Jr(n,1),Jr(n,-1)}function tl(n,e){const t=Xt(e),s=ae(t>0?782:971),o=Si*t;n.piece("upper"+e,a=>{const i=(c,l,h)=>{const d=B*c+E*t*.5,u=z(d)*t,f=T(d),p=f<0?-1:1,g=.5+Math.asin(R(u,-1,1))/E,b=j(-.77,.87,u),m=j(.977,.406,l),v=.008*z(3*d+l*2.1)+.005*z(5*d-2*l)+.0041*T(2*d-7*l),k=(.0059*z(5*d-1.9*l+.56*T(11*l))+.0032*z(9*d-l*3.3)+.0018*T(d*14+l*4)+.0028*T(21*l+4*d)*Fo(l-.29,.21)+.0022*T(36*l-3*d)*Fo(l-.54,.29))*m,x=L0(Si+.084*u,Si+.073*u,.164+.071*u+.024*b,_c(g),l),S=n.hero?L0(.011+.021*b+.006*f,.093+.037*b,.136+.214*b,Wn(g),l):L0(.111+.018*b+.006*f,.163+.018*b,.17+.197*b,Wn(g),l),M=L0(.092*f,.085*f,.101*f,p*Zc(g),l);h.set(t*(x+k*u)-o,S-w3+v*m,M+k*f)};a.patch("sleeve",n.hero?$c:15326143,84,33,i,1,1,(c,l)=>{const h=B*c+E*t*.5;return(1-.28*j(.09,-1,z(h)*t)*j(.086,.655,l))*(.93+.071*z(l*7+c*9))});const r=(c,l)=>{const h=y();return i(c,l,h),h};for(const c of[.007,.051,.067,.95,.987])a.tube(Array.from({length:85},(l,h)=>r(h/84,c)),c<.01?.00222:.00106,"binding",c<.01?4670794:Vn,4);a.patch("sleeve",7367009,48,6,(c,l,h)=>{i(c,0,h),h.x*=1-.46*l,h.z*=1-.35*l,h.y+=.028*l},.93,.15,()=>.65,!0);for(let c=0;c<46;c++){const l=s(),h=r(l,0);a.rod(h,h.clone().add(y(.003,-.008*s(),.001)),69e-5,9e-5,"binding",K(Vn,.72+s()),3)}},a=>{const i=a.x*t+Si,r=j(.276,.191,i)*(n.hero?j(-.177,-.153,a.y):j(-.17,-.144,a.y));return r>0?["cap"+e,r]:["fore"+e,.206*j(-.271,-.339,a.y)]})}const to=12552782,k3=9927008,z3=12425335,ha=6176043;function S3(n,e){const t=new fo([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(o,a,i)=>{i.copy(t.getPoint(a));const r=t.getTangent(a),c=(o-.5)*.031,l=Math.atan2(r.x,Math.hypot(r.y,r.z));return i.x=e*(i.x+c*T(l)),i.y+=c*z(l),i.z+=e*.0024+.0014*z(E*o),i};n.patch("hide",z3,6,28,s,1,.98,(o,a)=>.74+.21*a);for(const o of[.02,.98])n.tube(Array.from({length:34},(a,i)=>s(o,i/33,y())),.00198,"binding",ha,5);for(const o of[0,1])n.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",to,7);n.frame(.099*e,.31,-.13,$(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",to,14,4)}function M3(n){const e=ae(8168);n.piece("hip",t=>{const s=t.frame(0,.147,0);for(const r of[-1,1])S3(s,r);const o=(r,c,l)=>{const h=2*r-1,d=.101+.097*j(0,.333,c)+.027*c,u=.091-.041*j(.127,.53,c),f=(.01*z(13*h+c*4.6)+.006*T(24*h-c*4))*(.26+.64*c),p=j(.316,.964,c);return l.set(h*d,.268-.717*c+.008*T(4*r+.6)*c+.028*j(.93,1,c)*h*h,-.188+.013*c-.092*p+h*h*u*j(0,.276,c)+f+.004*z(45*c+4*r)),l};s.patch("hide",K(13674117,1.38),42,48,o,1,1,(r,c)=>.95-.43*c+.097*z(6*r+5*c)-.26*j(.828,.97,c));for(const r of[0,1,2,3]){const c=d=>r<2?o(r,d,y()):o(d,r-2,y());s.tube(Array.from({length:41},(d,u)=>c(u/40)),.0046,"binding",5716778,6);const l=r<2?74:40,h=d=>{const u=r<2?o(r===0?.027:.973,d,y()):o(d,r===2?.017:.98,y());return u.z-=.0015,u};for(let d=0;d<l;d++)s.rod(h((d+.04)/l),h((d+.749)/l),96e-5,71e-5,"binding",K(k3,.72+.51*e()),3)}for(const r of[-1,1])s.ball(r*.081,.251,-.19,.006,.006,.0026,"metal",to,8);for(const r of[-1,1])s.ball(r*.169,.085,-.128,.006,.006,.0038,"metal",to,8);s.patch("hide",13216394,52,7,(r,c,l)=>{const h=r*B;l.set(.208*z(h),-.041+.061*c-.015*T(2*h),.175*T(h)-.024)},2,.37,(r,c)=>.54+.26*z(c*E));for(const r of[-.055,.007])s.ring(0,r,-.024,.208,.175,.004,"leather",3746337,46,5);const a=s.frame(.077,-.022,-.195,$(.056,-.38,-.124));for(const r of[-1,1])a.box(.041*r,0,0,.006,.078,.008,"metal",to),a.box(0,.036*r,0,.081,.005,.008,"metal",to);a.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",to,5);for(let r=0;r<3;r++)s.ball(.017-r*.021,-.022,-.202+.002*r,.0026,.0026,.002,"metal",2434088,6);const i=s.frame(-.198,-.055,-.011,$(-.071,.366,.173));i.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",ha,17),i.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let r=0;r<2;r++){const c=r===0?.042:-.014;i.rod(y(0,-.039,c),y(-.026,.114-.049*r,c),.012,.015,"metal",r===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*j(.084,-.29,t.y)*j(0,.17,W(t.x))]:["body",j(.084,.279,t.y)]),n.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,a)=>{const i=(s-.5)*B,r=.008*T(i*9-3.17*o)+.004*T(19*i+5*o);a.set((.189+.041*o+r)*z(i),.151-o*.29+.012*T(5*i)*o,(.135+.044*o+r)*T(i)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",j(.087,-.18,t.y)])}function j3(n){Jc(n),n.piece("body",el),M3(n);for(const e of ls){const t=Xt(e);tl(n,e),n.piece("upper"+e,s=>{const o=(a,i,r)=>{const c=a*B,l=.075+.006*z(E*i)+.0023*z(6*c+8*i);return r.set(l*z(c),-.224+i*.067+.008*T(c),l*1.044*T(c)),r};s.patch("sleeve",13944753,36,7,o,1,.35,(a,i)=>.83-.12*z(9*i));for(const a of[.014,.18,.91])s.tube(Array.from({length:37},(i,r)=>o(r/36,a,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(a,i,r)=>.894+.08*T(4*i)-.17*j(2,5,r))},s=>["fore"+e,.44*j(-.224,-.323,s.y)]);for(const s of[2,4])io(n,s+(e==="R"?0:1));n.piece("fore"+e,s=>{const o=(a,i,r)=>{const c=B*a,l=.039+.028*i+.0028*T(39*i-1.78*z(c))+.004*z(i*E);return r.set(l*z(c),-.279+.193*i+.012*T(2*c+i),l*1.052*T(c)),r};s.patch("hide",13412487,32,31,o,1,.99,(a,i)=>.67+.17*T(4*a+i)+.06*z(i*25));for(const a of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(i,r)=>o(r/28,a,y())),a<.8?.0044:.0033,"leather",ha,6);for(let a=0;a<2;a++){const i=Array.from({length:31},(r,c)=>o(c/30,.16+a*.52+(a>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(i,.006,"binding",K(ha,.89+a*.36),6)}for(let a=0;a<4;a++){const i=.19+.19*a,r=o(.5-.25*t,i,y());s.ball(r.x*1.053,r.y,r.z,.0033,.0047,.0043,"metal",to,7)}})}}const q3=5987430,sl=8878186,Mi=5063225,e1=8155744,t1=15921129,Xi=(n,e)=>Math.exp(-(n*n)/(e*e));function T3(n,e){const t=R(e)*(n.length-1),s=Math.min(n.length-2,Math.floor(t)),o=t-s,a=n[Math.max(0,s-1)],i=n[s],r=n[s+1],c=n[Math.min(n.length-1,s+2)];return i+.5*o*(r-a+o*(2*a-5*i+4*r-c+o*(3*(i-r)+c-a)))}function F3(n,e,t,s,o,a=20){const i=new fo(e);n.tube(i.getPoints(a),t,s,o,5)}function s1(n,e,t,s,o,a,i,r,c=1){const l=new fo(e),h=l.getLength(),d=(f,p,g,b=0)=>{const m=l.getPoint(p),v=l.getTangent(p),w=(f-.5)*t,k=Math.atan2(v.y,v.x);return g.set(m.x-z(k)*w,m.y+T(k)*w,m.z+(b+s*z(f*E)+.001*z(p*E*15+f*2))*c),g},u=Math.max(22,Math.ceil(h/.012));n.patch(o,a,8,u,d,.17,.97,(f,p)=>.73+.19*z(E*f)+.074*T(p*31),c>0);for(const f of[.03,.97]){n.tube(Array.from({length:u+1},(p,g)=>d(f,g/u,y())),.0019,"binding",i,5);{const p=Math.round(h/.009),g=f<.5?.122:.878;for(let b=0;b<p;b++)n.rod(d(g,(b+.03)/p,y(),.001),d(g,(b+.64)/p,y(),.001),74e-5,6e-4,"binding",K(i,1.66),3)}}}function A3(n){Jc(n),n.piece("body",e=>{el(e);const t=[y(.151,.343,.078),y(.154,.371,.011),y(.145,.354,-.048),y(.13,.339,-.094),y(.091,.311,-.129),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.106),y(-.151,.031,-.074),y(-.164,-.008,-.009)];s1(e,t,.033,.003,"hide",K(16777215,1.26),6309428,!0,-1);const s=e.frame(.074,.292,-.15,$(.31,-.01,-.73));for(const a of[-1,1])s.box(a*.019,0,0,.004,.043,.005,"metal",e1),s.box(0,a*.021,0,.039,.004,.005,"metal",e1),s.ball(0,.037*a,0,.0029,.003,.003,"metal",9335636,7);s.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5);const o=[y(.151,.345,.077),y(.14,.316,.108),y(.117,.278,.142),y(.091,.224,.151),y(.064,.179,.151),y(.017,.101,.145),y(-.015,.055,.142),y(-.064,.008,.135)];s1(e,o,.038,.002,"hide",14076602,5982011)},e=>e.y<.116?["hip",.71*j(.108,-.01,e.y)]:null)}function C3(n){n.piece("body",e=>{const t=ae(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let o=0;o<6;o++){const a=o*1.53,i=(c,l,h)=>{const d=B*c,u=-.038+.015*o+.012*z(d+a)+.007*z(d*3+a)+.036*(l-.5),f=.0042*z(E*l)+.0024*z(d*3+l*8+a)+.0011*T(d*23+6*l+a);h.set((.172+.0012*o+f)*z(d),u,(.141+.0011*o+f)*T(d))};e.patch("trouser",K(12763847,.85+.18*t()),49,6,i,.92,.34,(c,l)=>.57+.46*z(l*E));const r=Array.from({length:51},(c,l)=>{const h=y();return i(l/50,.05,h),h});e.tube(r,.0016,"binding",K(Mi,.62+t()*.46),4)}const s=e.frame(.045,.001,-.139,$(-.1,-.035,.12));s.ball(.016,0,0,.037,.029,.019,"linen",Mi,13);for(let o=0;o<4;o++)s.frame(0,0,-.008,$(.1,0,.58)).ring(.016,o*.007-.009,.0015*z(o*2),.032,.019,.005,"binding",K(Mi,.58+.19*o),19,6)},e=>["hip",.82*j(.057,-.065,e.y)]),n.piece("strap",e=>{const t=ae(484);for(const s of[-1,1]){const o=(a,i,r)=>{const c=s>0?.192:.227;r.set((a-.5)*.049+s*i*.027+.005*z(6*i+5*a),-i*c+.007*z(7*a)*i**6,-.014-.006*i+.005*z(9*a+i)+.006*s)};e.patch("trouser",12366759,12,21,o,.27,.53,(a,i)=>.78+.22*z(7*a)-.26*i);for(let a=0;a<27;a++){const i=y();o(t(),1,i),e.rod(i,i.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",K(Mi,.72+t()),4)}}})}function L3(n){const e=ae(7522);for(const t of[-1,1])n.piece("hip",s=>{const o=(i,r,c)=>{const l=(i-.5)*E*(.755+.292*(2*i-1)**4),h=W(z(l)),d=1-r,u=.0051*z(32*i+1.63*r)+.0028*T(67*i-2.3*r)+.0031*T(52*i*r*.49),f=d**8*(.0013*T(99*i)+9e-4*z(127*i)+.0017*T(27*i)),p=.151-d*(t<0?.412-.036*i:.425-.014*h)+f,g=.153+d*.068,b=.129+d*.046;c.set(t*z(l)*(g+u*d),p,t*(b*Math.sign(T(l))*W(T(l))**.76+u*.61)+d*.007)};s.patch(t<0?"hemFront":"hemBack",t1,55,27,o,1,1,(i,r)=>.82+.14*z(i*20+r*3)+.133*(1-r));const a=(i,r)=>{const c=y();return o(i,r,c),c.z+=.0019*t,c};s.tube(Array.from({length:68},(i,r)=>a(r/67,.01)),.0021,"binding",5591114,4);for(let i=0;i<147;i++){const r=e(),c=a(r,0);s.rod(c,c.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",K(q3,.58+e()*.96),3)}for(const i of[.012,.988]){const r=Array.from({length:24},(c,l)=>a(i,l/23));s.tube(r,.002,"binding",4539201,4)}if(t===-1){s.patch("hemBack",K(t1,.76),15,24,(r,c,l)=>{o(r*.304,c,l),l.y-=.069*(1-c),l.x-=.006,l.z+=.016},.56,.79);for(const r of[.238,.251]){const c=Array.from({length:36},(l,h)=>{const d=a(r,h/35);return d.z-=9e-4,d});s.tube(c,.0015,"binding",r<.25?4736586:5722711,4)}const i=(r,c,l=0)=>{const h=a(.67+.189*r+.008*c,.092+.214*c+.008*r);return h.z-=l+.0017,h.x-=l*.51,h};s.patch("hemBack",14144465,12,9,(r,c,l)=>{l.copy(i(r,c))},.46,.38);for(const r of[0,1])for(const c of[!0,!1])for(let l=0;l<8;l++){const h=(l+.14)/8,d=(l+.62)/8,u=r?.969:.035,f=r?1.02:-.009,p=c?i(h,u,.0015):i(u,h,.0015),g=c?i(d,f,3e-4):i(f,d,3e-4);s.rod(p,g,.00106,78e-5,"binding",K(sl,.82+.75*e()),3)}}},s=>{const o=s.x>0?"R":"L";return[(t<0?"robe":"robeEnd")+o,j(.127,-.218,s.y)*j(.003,.056,W(s.x))]})}function P3(n,e){const t=Xt(e),s=ae(t>0?782:971);tl(n,e),n.piece("fore"+e,o=>{const a=(i,r,c)=>{const l=B*i+t*E*.5,h=.0019*z(31*r+1.78*z(l+3*r))+.0015*T(59*r+T(l)),d=.033+.012*r-.001*z(r*E)+h;c.set(d*z(l),-.274+.149*r+.0043*T(l*2+r),d*1.12*T(l))};o.patch("wrap",9928048,31,23,a,1,1,(i,r)=>1-.36*Xi(r,.024));for(let i=0;i<6;i++){const r=(l,h,d)=>{const u=B*l+E/2*t,f=R((i+.17+.55*z(u+i*2)+h*.74)/6,0,1);a(l,f,d);const p=.0026+52e-5*i+.0013*z(E*h)+.001*T(11*u+i);d.x+=z(u)*p,d.z+=T(u)*p};o.patch("hide",K(15063250,.73+.33*s()),28,4,r,1,.39,(l,h)=>.72+.27*z(E*h));const c=Array.from({length:29},(l,h)=>{const d=y();return r(h/28,.081,d),d});o.tube(c,.0016,"binding",5717552,4)}},o=>o.y>-.048?["upper"+e,j(-.045,.063,o.y)]:null),io(n,e==="R"?2:3),io(n,e==="R"?4:5)}function R3(n,e){const t=Xt(e),s=ae(t>0?181:295);n.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(a,i,r)=>{const c=B*a+E/2*t,l=.88+.086*j(.016,.28,i)-.053*j(.55,.92,i),h=T3([.072,.088,.096,.092,.089,.095,.093,.094,.096,.091,.08,.051],i),d=j(.72,.17,i),u=.002*z(c*8-4*i)+.003*z(c*6+i*1.27)+.0039*d*z(58*i+3.3*c+z(c*3))+d*.0023*z(79*i-2*c-i*7),f=-.581+i*.671+.0045*d*T(c*3+4*i);r.set((h+u)*z(c)*l,f,(h*1.068+u)*T(c)-.018*Xi(f+.43,.13))},1,1,(a,i)=>.95+.032*z(i*64+3*a)-.24*j(.4,.74,i))},o=>o.y>-.058?["hip",j(-.058,.079,o.y)]:o.y<-.317?["shin"+e,j(-.33,-.518,o.y)]:null),n.piece("shin"+e,o=>{const a=(i,r,c)=>{const l=B*i+E*.5*t,h=.044+.022*j(0,1,r)+.0031*z(r*50+1.6*T(l)+1.05*z(l+4*r))+.001*z(l*7+r);c.set(h*z(l),-.435+.303*r+.007*T(l*2+4.7*r),(h+.002)*T(l)+.006*(1-r))};o.patch("wrap",16775154,36,36,a,1,1,(i,r)=>.89+.096*z(24*r+i*4)-.13*Xi(r,.13)-.14*Xi(r-1,.038));for(let i=0;i<6;i++){const r=i%2===0,c=.078+i*.162,l=(h,d,u)=>{const f=R(c+.089*(d-.5)+.052*z(B*h+(r?.36:3.1)+t*.3));a(h,f,u);const p=B*h+E*.5*t,g=.002+.001*z(d*E);u.x+=z(p)*g,u.z+=T(p)*g};o.patch("wrap",K(16774899,.93+.28*s()),34,4,l,.81,.14,(h,d)=>.76+.23*z(E*d)),o.tube(Array.from({length:33},(h,d)=>{const u=y();return l(d/32,.015,u),u}),.0012,"binding",sl,3)}for(const i of[.01,.99]){const r=Array.from({length:41},(c,l)=>{const h=y();return a(l/40,i,h),h});o.tube(r,.003,"binding",i>.5?7431507:5523258,5)}}),n.piece("foot"+e,o=>{const a=o.frame(0,0,0,-t*.042),i=r=>j(-.129,-.204,r);a.loft([[-.102,.052,.129,0,-.061],[-.098,.06,.138,0,-.061],[-.089,.06,.137,0,-.061],[-.081,.061,.137,0,-.06],[-.073,.059,.134,0,-.061]],"binding",7430738,32,(r,c,l)=>(r.y+=.013*i(r.z)+.002*T(c*6),.58+.29*z(1.2*l))),a.loft([[-.079,.059,.135,0,-.057],[-.068,.058,.137,0,-.059],[-.049,.055,.131,0,-.057],[-.038,.054,.126,0,-.052],[-.03,.057,.117,0,-.046],[-.019,.055,.09,0,-.022],[.006,.053,.074,0,-.009],[.014,.054,.058],[.029,.051,.057],[.035,.054,.059]],"shoe",4471348,38,(r,c,l)=>(r.y+=.012*i(r.z),r.x+=.003*T(5*c+l*.5),.75+.09*T(c*6+l)));for(const r of[-1,1]){const c=r*.051;F3(a,[y(.05*r,-.004,-.031),y(c,-.036,-.091),y(.044*r,-.044,-.14),y(0,-.036,-.177)],.002,"binding",7627857)}for(let r=0;r<4;r++){const c=-.061-r*.014;a.tube([y(-.043,-.026,c),y(0,.008-.009*r,c-.012),y(.043,-.029,c)],[.003,.005,.003],"binding",5456952,5)}for(const r of[0,1])a.ring(0,.025+r*.006,0,.054,.06,.0045,"binding",5588536,32,6);for(let r=0;r<41;r++){const c=r*B/41;a.ball(.061*z(c),-.08+.013*i(-.06+.137*T(c)),-.06+.137*T(c),.0016,.0018,.0021,"binding",12691331,5)}},o=>o.y>-.01?["shin"+e,.76*j(-.018,.054,o.y)]:null)}function D3(n){A3(n),L3(n),C3(n);for(const e of ls)R3(n,e),P3(n,e)}const Ts=(n,e,t,s,o,a)=>({coat:n,inner:e,sash:t,sleeve:s,legs:o,hem:a}),E3={hero:Ts(6710900,11182230,5261120,11050638,5721158,7368047),smith:Ts(5985617,9995636,6177072,10718323,5130307,7102803),vendor:Ts(9986121,15124368,6436405,13939340,6305839,13867103),elder:Ts(4544606,12367013,6374967,10787466,3291717,7568759),guide:Ts(15920602,10205627,4486532,12045516,10860732,13809793),hunter:Ts(5264953,11314561,4337443,9533020,4735536,9144934),bandit:Ts(3617857,5250596,6957346,4274500,2697011,8139824),stranger:Ts(2236715,10060648,7609378,4535616,2630442,12023112),villager:Ts(4546149,12296323,6706235,8943718,5131331,7960936)},D0=11637864,H3=3682358,da=6768176;function Eo(n,e,t,s,o=.046,a=7,i=0,r=[-E,E]){n.loft(e,"linen",t,s,(c,l,h)=>{const d=a*l+c.y*8+i,u=T(d)*.62+T(d*2+z(l*3))*.35+.4*z(3*d+l*2),f=1+o*u,p=e[h][3]||0,g=e[h][4]||0;return c.x=p+(c.x-p)*f,c.z=g+(c.z-g)*f,c.y+=o*.14*T(l*3+c.y*5.1),.91+.12*u-.17*+(h===0)},r)}function S0(n,e,t,s,o,a,i=1,r=!1){const c=(l,h,d)=>{for(let u=1;u<e.length;u++){const f=(p,g)=>{const b=e[p],m=e[_(e.length-1,p+1)].clone().sub(e[G(0,p-1)]),v=Math.atan2(m.y,m.x);return y(b.x-g*l*z(v),b.y+g*l*T(v),b.z+h*i)};n.panel(f(u-1,-1),f(u,-1),f(u,1),f(u-1,1),o,d,e[u-1].distanceTo(e[u]),l*2)}};c(t/2,0,a),r&&c(t*.395,s,K(a,.75))}function G3(n,e){const t=n.woman,s=n.role==="smith",o=n.hero||n.role==="stranger"||n.role==="guide",a=t?.911:s?1.06:1;n.piece("body",i=>{Eo(i,[[-.058,.148,.104],[-.022,.154,.107],[0,.154,.109],[.021,.14,.109],[.044,.15,.121],[.062,.19,.139],[.089,.17,.125],[.115,.183,.126],[.15,.181,.123],[.202,.188,.131],[.25,.199,t?.149:.136,0,t?-.012:0],[.309,.214,.125],[.335,.222,.115],[.354,.213,.113],[.371,.178,.099],[.383,.103,.087],[.385,.042,.042]].map(([d,u,f,p,g])=>[d,u*a,f,p,g]),e.coat,o?52:28,.046,9,.33);const c=i.frame(0,0,-.001);c.loft([[.337,.094,.079],[.386,.095,.078],[.407,.077,.068],[.408,.051,.052]],"linen",K(e.inner,.76),24);for(const d of[1,-1]){const u=d===1?0:.012,f=[y(d*.056,.408,-.046),y(d*.049,.36,-.109),y(d*.024,.323,-.14),y(0,.291,-.153),y(-d*.004,.278,-.158)];S0(c,f,.031,.002,"linen",e.inner,-1);const p=[y(d*.086,.397,-.036),y(d*.076,.355,-.106),y(d*.047,.312,-.146-u),y(0,.253,-.159-u),y(-d*.037,.207,-.143-u),y(-d*.101,.12,-.112),y(-d*.139,.066,-.077)];if(t)for(const g of p)g.y<.32&&g.y>.2&&(g.z-=.028);d===1&&p.splice(4),S0(c,p,.05,.003,"linen",e.hem,-1,!0),o&&c.tube(p,.002,"binding",K(e.hem,.75),5)}i.loft([[-.066,.178,.124],[-.046,.188,.129],[.054,.186,.132],[.068,.18,.123]],"linen",K(e.sash,.62),24);const l=ae(8241);for(let d=0;d<6;d++)i.frame(0,-.041+d*.018,0,$((l()-.55)*.24,.12,(l()-.47)*.19)).loft([[-.017,.185,.136],[-.012,.196,.142],[.002,.199,.144],[.017,.186,.138]],"binding",K(e.sash,.71+l()*.52),o?36:20,(f,p,g)=>(f.y+=.006*T(p*3+d),g===1?.61:1));if(i.loft([[-.015,.194,.144],[-.011,.201,.146],[.014,.201,.146],[.019,.195,.144]],"leather",e.sash,32),n.hero||n.masked||n.role==="hunter"){const d=[y(.185,.352,.041),y(.164,.375,.025),y(.147,.376,-.054),y(.122,.329,-.106),y(.088,.286,-.15),y(.039,.219,-.176),y(-.021,.152,-.163),y(-.084,.076,-.139),y(-.154,-.014,-.112),y(-.184,-.033,-.067)];S0(i,d,.044,.002,"leather",8738363,-1,!0);const u=i.frame(.076,.27,-.162,$(.05,-.24,-.66));for(const f of[-1,1])u.box(.026*f,0,0,.005,.068,.011,"metal",D0),u.box(0,.032*f,0,.056,.005,.011,"metal",D0),u.cyl(0,.066*f,0,.004,.009,"metal",D0,7);i.tube([y(.175,.356,.035),y(.164,.353,.077),y(.141,.285,.146),y(.023,.127,.154),y(-.159,-.016,.092)],.021,"leather",6110248,8)}const h=i.frame(.035,.001,-.151,.21);h.ball(.019,0,0,.038,.032,.022,"linen",e.sash,11);for(const d of[-1,1])h.patch("linen",e.sash,5,7,(u,f,p)=>{p.set((u-.5)*.056+d*f*.044+.008*z(12*f+u),-f*(.23+d*.032)+u*u*.018,-.019-f*.039+.006*z(u*9)*T(f*4))},.062,.25);if(s){const d=[y(-.071,.386,-.055),y(-.06,.338,-.115),y(-.064,.241,-.151),y(-.101,.183,-.14)];S0(i,d,.033,.004,"leather",da,-1),S0(i,d.map(u=>y(-u.x,u.y,u.z)),.033,.004,"leather",da,-1),i.patch("leather",7817005,12,12,(u,f,p)=>p.set((u-.5)*(.186+.236*f),.24-.61*f,-.154+.051*(2*u-1)**2-.083*f),.411,.63)}if(n.masked){for(let d=0;d<6;d++)i.frame(0,.212+d*.018,0,$(0,0,d%2?.16:-.11)).loft([[-.03,.198,.157],[-.026,.203,.168],[.001,.203,.162],[.012,.2,.153]],"metal",d%2?3419700:4341061,20);for(let d=0;d<4;d++)i.ring(0,.364+d*.014,0,.109,.096,.028,"linen",K(e.coat,.49+d*.17),19,6)}},i=>i.y<.02?["hip",.61*j(.019,-.069,i.y)]:null)}function o1(n,e,t){const s=Xt(t),o=n.hero||n.role==="stranger",a=o?27:14;n.piece("thigh"+t,i=>{Eo(i,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],e.legs,a,.093,6,s)},i=>i.y>-.066?["hip",j(-.066,.07,i.y)]:i.y<-.366?["shin"+t,.74*j(-.37,-.514,i.y)]:null),n.piece("shin"+t,i=>{Eo(i,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],e.legs,a,.092,6,.5);const r=n.hero?9667182:n.masked?4863798:e.sash,c=h=>.054+.019*j(0,.84,h),l=[];for(let h=0;h<=10;h++){const d=h/10,u=c(d)+.006*W(z(d*17.1));l.push([-.431+.326*d,u,u*1.04,0,.014*(1-d)])}Eo(i,l,r,a,.048,6,.13);for(let h=0;h<(o?10:5);h++){const d=h/(o?9:4),u=c(d)+.003,f=i.frame(0,-.405+.285*d,.014*(1-d),$(T(h*2.43)*.137,h*.19,(h%2?-.179:.282)*s));f.loft([[-.021,u,u*1.06],[-.015,u+.005,u*1.06+.005],[.013,u+.005,u*1.07+.005],[.022,u,u*1.06]],"binding",K(r,.78+.21*z(h*2)+.18),o?14:10,(p,g,b)=>b===0?.53:1),h%3===0&&f.ring(0,-.016,0,u+.004,u*1.1,.006,"leather",K(da,.7),14,4)}},i=>i.y>-.067?["thigh"+t,.92*j(-.067,.065,i.y)]:null),n.piece("foot"+t,i=>{const r=n.masked?2696497:H3,c=i.frame(0,0,0,-s*.058);c.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,a,(l,h,d)=>(l.y+=.017*j(-.14,-.19,l.z),d===0?.48:.83)),c.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",r,a,(l,h,d)=>(l.y+=.013*j(-.132,-.178,l.z),d===1?.56:1)),c.ring(0,.017,0,.055,.069,.009,"linen",K(r,1.35),a,5);for(let l=0;l<4;l++){const h=-.05-l*.012;c.tube([y(-.046,-.034,h),y(0,.002-.007*l,h-.016),y(.049,-.031,h)],[.004,.005,.004],"linen",6378313,4)}c.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},i=>i.y>-.011?["shin"+t,j(-.014,.054,i.y)]:null)}function O3(n,e,t){const s=Xt(t),o=n.hero||n.role==="stranger",a=o?28:16,i=b3[Xc(n.role)],r=n.masked?3617597:i,c=n.masked?4010291:6769210,l=n.woman?.117:.097;if(n.piece("upper"+t,h=>{const u=-(n.role==="smith"?.2:.32);if(Eo(h,[[u,.087,.086],[u+.021,l,l],[u+.045,.099,.097],[-.134,.086,.093],[-.085,.087,.104],[-.029,.084,.098],[.009,.08,.091],[.043,.062,.071],[.061,.031,.049],[.061,.001,.001]],e.coat,a,.065,7,s),h.ball(0,-.207,0,.053,.124,.056,"skin",r,a/2+1),h.loft([[u-.005,l,.103],[u-.001,l+.005,.105],[u+.021,l+.005,.103],[u+.025,l,.099]],"linen",e.hem,a,(f,p,g)=>(f.y+=.008*T(p*3+s),g===0?.5:1)),n.masked)for(let f=0;f<3;f++){const p=h.frame(0,.011-f*.044,0,$(0,0,-s*.21));p.loft([[-.05,.105,.119],[-.035,.105,.114],[.022,.099,.116],[.06,.074,.097]],"metal",4537152,13),p.ring(0,-.037,0,.105,.116,.006,"metal",D0,14,4)}},h=>h.y>-.061?["body",.77*j(-.076,.065,h.y)*j(.04,-.068,h.x*s)]:h.y<-.265?["fore"+t,.35*j(-.268,-.33,h.y)]:null),n.piece("fore"+t,h=>{n.role!=="smith"&&h.loft([[-.254,.032,.034],[-.166,.034,.037],[-.08,.051,.054],[.006,.055,.055],[.061,.046,.055]],"skin",r,a),n.role!=="smith"&&!n.hero&&Eo(h,[[-.146,.047,.051],[-.126,.06,.058],[-.104,.056,.063],[-.079,.067,.069],[-.057,.062,.065],[-.037,.073,.071],[-.006,.071,.07],[.071,.062,.065]],e.sleeve,a,.097,6,s);const u=n.masked||n.role==="smith"?.185:n.hero?.125:.152;h.loft([[-.276,.042,.046],[-.22,.045,.048],[-.26+u,.066,.067]],"leather",K(c,.8),a);for(let f=0;f<(o?7:4);f++){const p=f/(o?6:3),g=.04+p*.016,b=h.frame(0,-.255+u*p,0,$(.29*T(f*2),.04,s*(f%2?.205:-.22)));b.loft([[-.021,g,g+.003],[-.018,g+.006,g+.008],[.015,g+.005,g+.008],[.02,g,g+.004]],"binding",K(c,.9+.34*T(f*2)),15,(m,v,w)=>w===0?.46:1),(f===0||f===(o?6:3))&&b.ring(0,0,0,g+.007,g+.008,.004,"leather",4796458,14,4)}if(o)for(const f of[-1,1])h.frame(0,-.181,0,$(.25*f,0,-f*.51)).ring(0,0,0,.058,.058,.0045,"leather",K(9729117,.91),17,4)},h=>h.y>-.064?["upper"+t,j(-.057,.07,h.y)]:null),!n.masked){io(n,t==="R"?2:3),n.role==="smith"&&io(n,t==="R"?4:5);return}n.piece("hand"+t,h=>{const d=n.masked?"leather":"skin";h.loft([[-.106,.016,.037],[-.087,.026,.043],[-.056,.027,.045],[-.026,.027,.04],[.011,.032,.035]],d,r,14,(u,f,p)=>p===0?.59:.93);for(let u=0;u<4;u++){const f=-.03+.021*u,p=.066+(u===1?.012:u===3?-.013:0),g=K(r,.96-u*.042),b=y(.009*s,-.082,f),m=y(.012*s,-.093-p*.47,f-.002),v=y(-.005*s,-.09-p*.88,f+.003),w=y(-.023*s,-.091-p*.859,f+.007);h.tube([b,m,v,w],[.011,.011,.009,.007],d,g,o?7:5),h.ball(w.x,w.y,w.z,.007,.008,.008,d,g,6)}h.tube([y(-.012*s,-.031,-.023),y(-.024*s,-.062,-.046),y(-.028*s,-.089,-.041),y(-.032*s,-.1,-.03)],[.018,.016,.012,.009],d,r,7),h.ball(-.033*s,-.1,-.031,.01,.01,.011,d,r,7)})}function B3(n,e){const t=n.hero||n.role==="guide"||n.role==="stranger",s=ae(48),o=n.hero?.423:n.woman?.82:n.loose?.682:.391,a=(i,r)=>.94+.066*T(12*i+.65*r)+.09*z(18*i+1.95*r);n.piece("hip",i=>{Eo(i,[[-.233,.232,.16,0,.023],[-.195,.224,.163,0,.018],[-.108,.203,.151,0,.012],[.001,.194,.145],[.09,.175,.128],[.135,.172,.12]],K(e.coat,.78),34,.058,8)},i=>["thigh"+(i.x<0?"L":"R"),j(.04,-.244,i.y)*.86*j(0,.102,W(i.x))]);for(const i of ls){const r=Xt(i);n.piece("robe"+i,c=>{const l=o*(n.hero?i==="R"?.88:.935:i==="R"?.774:.889),h=(d,u,f)=>{const p=P(i==="L"?-1.748:-1.923,1.018,d),g=.193+.076*u+.018*z(p*7.2+u*2),b=.013*T(19.4*d+1.1*u)+.011*T(d*33-u*.7),m=.146+.057*u+.014*W(z(4*d+u));f.set(r*((g+b)*T(p)-.122-u*.017),-l*u+(n.hero?.018:.067)*u*u*z(d*3.4+r)-.016*d,(m+b)*z(p)+u*.024)};if(c.patch("linen",e.coat,t?28:15,t?11:6,h,.589,l,(d,u)=>a(d,u)*(.86+.13*u),i==="L"),c.patch("binding",K(e.hem,.88),19,1,(d,u,f)=>{h(d,.957+.045*u,f),f.x+=r*.003,f.z+=.003*(d-.6)},.58,.028),t){for(let d=0;d<42;d++){const u=s(),f=y();h(u,1,f),c.rod(f,f.clone().add(y(.003,-s()*.014,.001)),93e-5,14e-5,"linen",K(e.hem,1.15),3)}i==="L"&&n.hero&&c.patch("linen",5068903,6,4,(d,u,f)=>{h(.125+d*.168,.66+u*.183,f),f.x-=.003,f.z-=.004},.11,.095)}},c=>c.y>-.157?["hip",j(-.157,.018,c.y)*.95]:["robeEnd"+i,j(-.25,-.424,c.y)])}n.piece("back",i=>{const r=(c,l,h)=>{const d=(c-.5)*2,u=l*.015*z(25*c-l*3)+.01*T(39*c)*l,f=o*(1.074-.218*d*d+.069*z(5*c)+.023*z(14*c));h.set(d*(.168+l*.091)+.018*z(4*l),-l*f+.009*T(16*c)*l+.007*z(c*46),.018+.115*l-.076*d*d+u+.042*z(E*l))};if(i.patch("linen",e.coat,t?28:16,t?13:7,r,.489,o,a),i.patch("binding",e.hem,25,1,(c,l,h)=>{r(c,.979+.022*l,h),h.z+=.003},.48,.014),t){const c=y();for(let l=0;l<87;l++)r(s(),1,c),i.rod(c,c.clone().add(y(s()*.006,-.004-s()*.017,s()*.007)),.001,1e-4,"binding",K(e.hem,.5+s()),3)}},i=>["backEnd",j(-.172,-.472,i.y)]),n.role==="hunter"&&n.piece("strap",i=>{const r=i.frame(.069,-.187,-.025,$(-.13,-.28,-.12));i.tube([y(0,0,0),y(.052,-.054,-.02),y(.075,-.131,-.016)],.013,"leather",da,6),r.loft([[-.104,.017,.031],[-.092,.052,.067],[-.066,.064,.075],[.003,.062,.071],[.038,.044,.058],[.066,.034,.041],[.077,.004,.011]],"leather",7952194,19,(c,l,h)=>(c.x+=.004*T(l*5),h===4?.6:1)),r.ring(0,.039,0,.049,.056,.009,"binding",9926226,18,5),r.ball(.036,.018,.047,.011,.012,.009,"metal",D0,8);for(const c of[-1,1])i.patch("linen",c<0?10062200:4867408,4,9,(l,h,d)=>d.set(-.092+(l-.5)*.061+h*c*.047,-h*(.356+.071*c)-.016*l,.055+.095*h+.035*z(h*E)+.012*z(l*5.3+h)),.063,.341)})}function V3(n){const e=new d3(n),t=E3[n];if(x3(e),e.hero)return D3(e),e;if(e.role==="smith"){j3(e);for(const s of ls)o1(e,t,s);return e}G3(e,t);for(const s of ls)o1(e,t,s),O3(e,t,s);return B3(e,t),e}const i1=8482390,M0=6446682,U3=4339509;function W3(n){if(!n.hero&&!n.masked&&n.role!=="hunter"&&n.role!=="guide")return;const e=n.hero||n.role==="stranger",t=n.masked?12427164:15527144,s=n.masked?4727856:5061424,o=n.masked?10047556:i1;n.piece("scabbard",a=>{a.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(i,r,c)=>.86+.13*z(3*r));for(const i of n.hero?[-.942,-.815,-.173,-.018]:[-.942,-.834,-.536,-.153,-.041,-.01])a.loft([[i-.017,.032,.023],[i-.014,.035,.025],[i+.014,.035,.025],[i+.016,.032,.023]],"metal",i<-.8?M0:o,14),e&&(a.ring(0,i-.01,0,.035,.026,.0016,"metal",9797217,12,4),a.ring(0,i+.009,0,.035,.026,.0019,"metal",9929065,12,4),a.cyl(0,i,0,.018,.012,"leather",U3),a.ball(0,i,.026,.007,.007,.003,"metal",i1,6));if(n.hero)for(const i of[-.158,-.373]){a.box(-.012,i,-.033,.055,.043,.046,"leather",4600358),a.loft([[i-.021,.034,.024],[i-.017,.039,.029],[i+.017,.039,.029],[i+.022,.034,.024]],"leather",6308915,18);for(const r of[-1,1])a.ring(0,i+r*.018,0,.038,.028,.0025,"metal",8417633,18,5);a.ball(0,i,.029,.005,.005,.0027,"metal",10060134,7);for(const r of[-1,1])a.ball(.021*r,i,.024,.0028,.0028,.003,"metal",8417631,6)}a.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const i of[-1,1])a.rod(y(.029*i,-.937,.005),y(.032*i,0,.006),.0021,.0023,"leather",7755849,5)}),n.piece("weapon",a=>{const i=n.hero?7824976:o;a.cyl(0,.001,0,.018,.287,"leather",3156265,21);const r=e?16:10,c=(h,d,u)=>{const f=h*B*r,p=-.119+.226*h+(d-.5)*.0165+.0019*z(f*2+.4),g=.0194+.00168*z(E*d)+.0016*z(E*h)+3e-4*T(5*f+d);u.set(g*z(f),p,g*T(f)*.89)};if(a.patch("hide",n.hero?10131093:11832952,r*(e?19:9),5,c,5,.23,(h,d)=>.64+.38*z(d*E)+.04*z(h*56)),e)for(const h of[.11,.93]){const d=Array.from({length:r*18+1},(u,f)=>{const p=y();return c(f/(r*18),h,p),p});a.tube(d,h<.5?87e-5:62e-5,"binding",h<.5?2104345:6312521,4)}for(const h of[-1,1])a.cyl(0,h*.122,0,.022,.018,"metal",M0,19),a.ring(0,h*.115,0,.021,.022,.0019,"metal",i,17,4);a.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",M0,e?20:10),a.ring(0,.14,0,.031,.024,.0019,"metal",i,18,5),a.ring(0,.161,0,.029,.022,.0014,"metal",i,18,5),a.ball(0,.173,0,.016,.007,.013,"metal",i,12),a.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",M0,24,(h,d)=>(h.y+=.008*(h.x/.088)**2,.82+.13*T(4*d))),a.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",i,16);for(const h of[-1,1])if(a.box(0,-.147,.027*h,.022,.022,.004,"metal",i,$(0,0,E/4)),a.box(0,-.147,.029*h,.015,.015,.0025,"metal",M0,$(0,0,E/4)),a.ball(0,-.147,.031*h,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const u=a.frame(0,-.144,0),f=[y(d*.014,-.003,.027*h),y(d*.024,.002,.026*h),y(d*.047,.002,.0235*h),y(d*.062,.003,.0196*h),y(d*.079,.005,.012*h)];u.tube(f,.0013,"metal",i,5),u.ball(.032*d,-.004,.025*h,.0024,.0024,.0021,"metal",i,6)}const l=(h,d,u)=>{const f=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][h];return y(f[1]*d,f[0],f[2]*u)};for(let h=1;h<4;h++)for(const d of[-1,1])for(const u of[-1,1])a.panel(l(h-1,0,u),l(h-1,d*.75,u*.46),l(h,d*.75,u*.46),l(h,0,u),"shine",d>0?11253438:7503756),a.panel(l(h-1,d*.75,u*.46),l(h-1,d,0),l(h,d,0),l(h,d*.75,u*.46),"shine",t)}),e&&n.piece("tassel",a=>{const i=n.masked?11279647:9973541;a.tube([y(0,0,0),y(.014,.02,.006),y(.034,.007,.011),y(.041,-.035,.016),y(.043,-.09,.021)],.004,"binding",i,5);const r=a.frame(.043,-.09,.021,$(-.09,0,0));r.ball(0,0,0,.012,.017,.011,"metal",o,9),r.ball(0,-.029,0,.012,.012,.011,"metal",4093287,8),r.cyl(0,-.048,0,.015,.018,"metal",o,10);for(let c=0;c<18;c++){const l=B*c/18;r.tube([y(.01*T(l),-.052,.01*z(l)),y(.012*T(l),-.09,.013*z(l)),y(.019*T(l),-.132+.017*T(3*l),.017*z(l))],[.0036,.003,.0018],"cord",K(i,.65+.52*z(l)*z(l)),4)}})}function a1(n,e){return n*e>0?2*n*e/(n+e):0}function bt(n,e,t){if(e<=n[0][0])return n[0][t];let s=1;for(;s<n.length&&n[s][0]<e;)s++;if(s>=n.length)return n[s-1][t];const o=n[s-2],a=n[s-1],i=n[s],r=n[s+1],c=i[0]-a[0],l=(e-a[0])/c,h=l*l,d=(i[t]-a[t])/c,u=o?a1((a[t]-o[t])/(a[0]-o[0]),d):0,f=r?a1(d,(r[t]-i[t])/(r[0]-i[0])):0;return P(a[t],i[t],h*(3-2*l))+c*l*(1-l)*((1-l)*u-l*f)}const za=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],Sa=[1,...za.slice(1)],N3=[za,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],Sa],Q3=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],Sa],Y3=[za,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],Sa],I3=[za,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-B+1.36,...Sa.slice(2)]],mr=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],ol=[[0,1.828,.419],[.147,.943,1.67],...mr.slice(2)];function K3(n){switch(n){case"light":return N3;case"reverse":return Q3;case"lunge":case"riposte":return Y3;case"wheel":case"burst":return I3;case"heavy":return mr;case"finish":return ol}}const n1=y(0,-.303,.001).normalize(),Ua=y(0,-1,0),Es=new at,r1=Es.clone(),Wa=Es.clone(),Na=Es.clone(),c1=Es.clone(),ji=y(),Qa=y(),qi=y(),Uo=y(),Ya=y(),l1=y();function X3(n,e,t){if(e===mr||e===ol||t<.001)return;const s=n.b,o=n.phase,a=n.mood==="reverse";for(const i of["L","R"]){const r=i==="R",c=r?1:-1,l=r?3:6,h=s[`upper${i}`],d=s[`fore${i}`],u=s[`hand${i}`];ji.set(bt(e,o,l),bt(e,o,l+1),bt(e,o,l+2));const f=R(Uo.subVectors(ji,h.position).length(),.113,.5686);Uo.normalize();const p=j(-.106,.166,ji.z);qi.set(c*(.719+.176*p),-.89,.36-p*.552),qi.addScaledVector(Uo,-qi.dot(Uo)).normalize();const g=(f*f+.303**2-.266**2)/(2*f);Qa.copy(Uo).multiplyScalar(g).addScaledVector(qi,dt(G(1e-5,.303**2-g*g))),Ya.copy(Uo).multiplyScalar(f).sub(Qa).normalize(),Es.setFromUnitVectors(n1,Qa.normalize());const b=ji.copy(Ya).applyQuaternion(c1.copy(Es).invert()),m=Math.atan2(-b.x,-b.z);Wa.setFromAxisAngle(n1,-m),Es.multiply(Wa),r1.setFromUnitVectors(Ua,Ya.applyQuaternion(c1.copy(Es).invert()));const v=j(.23,.495,o)*j(.843,.621,o);l1.set(-.061*c,-.988,r?-.049:.138*v).normalize(),Na.setFromUnitVectors(Ua,l1),r||Na.multiply(Wa.setFromAxisAngle(Ua,v*(a?.76:-.58))),h.quaternion.slerp(Es,t),d.quaternion.slerp(r1,t),u.quaternion.slerp(Na,t)}}const cs=()=>new at,h1=y(1,0,0),d1=y(0,1,0),es=y(0,-1,0),ms=cs(),Wo=cs(),j0=cs(),$i=cs(),Xs=cs(),Ia=cs(),$s=y(),Ka=y(),u1=y(),_s=y(),No=y(),Qo=y(),$3=y(),Xa=y(),q0=y(),Yo=y(),Io=y(),Ti=y(),_3=y(),Z3=y(),J3=y(),f1=new rs,Fi=.332,br=y(-.016,-.105,-.006),$a=Math.hypot(.303,.001),p1=y(0,-.303,.001).normalize(),il=br.clone().add(y(0,-.266,0)),ed=il.length(),td=cs().setFromUnitVectors(il.normalize(),es),yo=n=>$i.copy(n.upperR.quaternion).multiply(n.foreR.quaternion).multiply(n.handR.quaternion),m1=n=>{const{upperR:e,foreR:t,handR:s}=n;return $3.copy(br).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class sd{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=cs();wrist=0;tail=y();previous=y();end=y();swing=y();holder=cs();target=cs();bend=cs();started=!1;advance(e,t,s,o,a){if(a||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else{const i=t?s?.142:o?.121:.586:.753;this.progress=R(this.progress+e/i*(t?1:-1))}return this.progress>=Fi}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:a,weapon:i}=s;if(!e.sword){this.wrist=0;return}Xs.copy(yo(s)).multiply(i.quaternion);const r=Xa.copy(es).applyQuaternion(i.quaternion),c=Math.atan2(-r.x,-r.z),l=R(c,-1.49,1.51);this.wrist=t===0?l:he(this.wrist,l,28,t);const h=R(Math.asin(R(r.y,-1,1)),-.36,.4);o.quaternion.multiply(ms.setFromAxisAngle(d1,this.wrist*.43)),a.quaternion.multiply(ms.setFromAxisAngle(d1,this.wrist*.57)),a.quaternion.multiply(ms.setFromAxisAngle(h1,h)),i.quaternion.copy(yo(s).invert()).multiply(Xs)}apply(e,t){const s=this.progress;if(this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{upperR:a,foreR:i,handR:r,scabbard:c,weapon:l}=o,h=e.sword,d=j(.015,.154,s),u=j(.743,1,s),f=d*(1-u),p=j(Fi,.544,s),g=j(.501,.724,s),b=j(.7,.963,s),m=Qo.set(0,(.144+p*.234)*c.scale.y,0).applyQuaternion(c.quaternion).add(c.position);if(s<Fi){Yo.set(.441,.226,-.28),Io.set(.39,.571,-.099);const N=j(.079,Fi,s);Yo.lerp(Io,j(.041,.234,s)),m.lerp(Yo,1-N)}else Ti.set(.608,.715,.111).lerp(Io.set(.717,.353,-.216),b),m.lerp(Ti,g);const v=Xa.copy(es).applyQuaternion(c.quaternion);v.lerp(Ka.set(.601,-.155,.894),j(.466,.684,s)).normalize(),h&&(Xs.copy(yo(o)).multiply(l.quaternion),q0.copy(es).applyQuaternion(Xs),v.lerp(q0,j(.659,.923,s)).normalize());const w=a.position;_s.subVectors(Qo,w);const k=R(_s.length(),.169,.672);_s.normalize();const x=u1.set(.84,.79+.33*p,-.814).normalize();x.addScaledVector(_s,-x.dot(_s)).normalize();const S=$a,M=ed,q=(k*k+S*S-M*M)/(2*k),F=dt(G(1e-4,S*S-q*q));No.copy(w).addScaledVector(_s,q).addScaledVector(x,F);const C=$s.subVectors(No,w).normalize(),L=Ka.subVectors(Qo,No).normalize();Wo.setFromUnitVectors(p1,C);const A=_s.copy(L).negate(),D=Io.copy(v).negate(),H=Ti.crossVectors(A,D);H.lengthSq()<.01&&H.crossVectors(A,h1),H.normalize(),D.crossVectors(H,A).normalize();const V=this.bend.setFromRotationMatrix(f1.makeBasis(H,A,D)).multiply(td);j0.setFromUnitVectors(es,$s.copy(es).applyQuaternion(V));const Q=this.target.copy(j0).slerp(V,.42);a.quaternion.slerp(Wo,f),i.quaternion.slerp(ms.copy(Wo).invert().multiply(Q),f),r.quaternion.slerp(ms.copy(Q).invert().multiply(V),f);const I=o.upperL;if(I.rotation.z-=f*.13,I.rotation.x-=.284*f,o.foreL.rotation.x+=.431*f,o.body.rotation.y+=.134*z(E*s),o.neck.rotation.y-=.082*z(E*s),h){Ia.setFromUnitVectors(es,v),Ia.slerp(Xs,j(.751,.983,s));const N=yo(o).invert();l.quaternion.copy(N).multiply(Ia);const O=Qo.sub(m1(o)).applyQuaternion(N);l.position.copy(br).addScaledVector(O,1-j(.456,.671,s)),l.scale.y=P(c.scale.y,1,g)}}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const a=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(yo(s)),i=this.currentAim.copy(es).applyQuaternion(s.weapon.quaternion).applyQuaternion(a).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(R(o.dot(i),-1,1));if(l>c){const h=this.axis.crossVectors(i,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=ms.setFromAxisAngle(h,l-c);i.applyQuaternion(d),s.weapon.quaternion.premultiply($i.copy(a).invert().multiply(d).multiply(a))}}if(i.y<-.28&&this.progress>.72&&e.mood!=="death"){const r=e.socket("weapon",Yo.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=z(l),d=T(l),u=(i.x*d-i.z*h)*c,f=(i.x*h+i.z*d)*c,p=e.floor?R(e.floor(r.x+u,r.z+f),e.pos.y-.18,e.pos.y+.38):e.pos.y,g=R((p+.072-r.y)/c,-.974,-.12);if(i.y<g){const m=Math.hypot(i.x,i.z)>.004?Math.atan2(i.x,-i.z):Math.atan2(o.x,-o.z),v=dt(1-g*g);q0.set(z(m)*v,g,-T(m)*v);const w=ms.setFromUnitVectors(i,q0);s.weapon.quaternion.premultiply($i.copy(a).invert().multiply(w).multiply(a)),i.copy(q0)}}o.copy(i)}overhead(e,t,s){const o=s*j(.641,.965,this.progress);if(o<=0||!e.sword)return;const a=e.b,i=a.weapon;Xs.copy(yo(a)).multiply(i.quaternion);const r=Xa.copy(es).applyQuaternion(Xs),c=1-j(.087,.723,t),l=j(.595,1,t),h=P(.029,-.064,t)+.056*c,d=.319+c*.354-.221*l,u=-.478+.214*c+.076*l,f=b=>{const m=b?1:-1,v=b?a.upperR:a.upperL,w=b?a.foreR:a.foreL,k=b?a.handR:a.handL,x=Qo.set(h,d,u).addScaledVector(r,b?.061:-.061),S=v.position,M=Yo.copy(x),q=_3.set(-.016*m,-.105,-.006),F=Io.copy(r).negate(),C=Ti,L=Z3,A=this.bend,D=Ka;for(let Q=0;Q<12;Q++){const I=_s.subVectors(M,S),N=R(I.length(),.098,.5686);I.normalize();const O=u1.set(.753*m,-.62+.2*c,.11);O.addScaledVector(I,-O.dot(I)).normalize();const Y=(N*N+$a**2-.266**2)/(2*N);if(No.copy(S).addScaledVector(I,Y).addScaledVector(O,dt(G(5e-5,$a**2-Y*Y))),D.subVectors(M,No).normalize(),C.crossVectors(F,D),C.lengthSq()<.008&&C.copy(J3.set(0,1,0).cross(F)),C.normalize(),L.crossVectors(F,C).normalize(),A.setFromRotationMatrix(f1.makeBasis(C,L,F)),Q<11){if($s.copy(q).applyQuaternion(A).negate().add(x),M.distanceToSquared($s)<1e-10)break;M.lerp($s,Q<2?1:.735)}}Wo.setFromUnitVectors(p1,$s.subVectors(No,S).normalize()),j0.setFromUnitVectors(es,D);const H=ms.copy(j0).invert().multiply(A);H.set(0,H.y,0,H.w).normalize();const V=this.target.copy(j0).multiply(H);v.quaternion.slerp(Wo,o),w.quaternion.slerp(ms.copy(Wo).invert().multiply(V),o),k.quaternion.slerp(ms.copy(V).invert().multiply(A),o)};f(!0),f(!1),i.quaternion.copy(yo(a).invert()).multiply(Xs);const g=Qo.set(h,d,u).addScaledVector(r,.061).sub(m1(a)).applyQuaternion($i);i.position.addScaledVector(g.clampLength(0,.0015),j(.978,1,o))}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const a=.209,i=e.socket("weapon",Yo.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(i)>.81)&&(this.started=!0,this.end.copy(i).addScaledVector(es,a),this.swing.setScalar(0),this.tail.copy(i));const r=G(1,Math.ceil(t/.009)),c=t/r;for(let h=0;h<r;h++){const d=Io.copy(this.tail).lerp(i,(h+1)/r);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const u=$s.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(u,a),this.swing.addScaledVector(u,-u.dot(this.swing))}this.previous.copy(i),this.tail.copy(i);const l=$s.subVectors(this.end,i).normalize();if(!e.sword){l.y=_(l.y,-.29);const h=z(e.yaw)*l.z+T(e.yaw)*l.x;h<-.24&&(l.x+=T(e.yaw)*(-.24-h),l.z+=z(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(es,l)}}const _a={walk:1.46,jog:3.64,sprint:6.75},od=.896,al=3.84,nl=y(1,0,0),ks=()=>new at,rl=(n,e)=>ks().setFromAxisAngle(n,e),id=new B0,qo=(n,e,t)=>ks().setFromEuler(id.set(n,e,t,"YXZ")),b1=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),cl=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],Nn=n=>al*bt(cl,n,6),ad=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],nd=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],rd=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],Qn=J(.43,.019),ll=J(.424,.019),hl=Qn+ll-47e-5,cd=rl(nl,-Math.atan2(.019,.43)),ld=rl(nl,Math.atan2(.019,.424)),hd=new rs,Yn=y(),Za=y(),g1=y(),xo=y(),Ja=y(),s0=y(),en=y(),tn=ks(),sn=ks(),on=ks();function v1(n,e,t){return Za.subVectors(e,t).normalize(),g1.crossVectors(Yn,Za).normalize(),n.setFromRotationMatrix(hd.makeBasis(Yn,Za,g1))}class y1{constructor(e,t=Xt(e)){this.s=e,this.d=t}s;d;goal=y();orient=ks();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;phase=0;toe=0;planted=!1;reset(){this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],a=e[`shin${s}`],i=e[`foot${s}`];s0.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),xo.subVectors(this.goal,s0);const r=R(xo.length(),.156,hl);xo.normalize(),Ja.copy(this.pole).addScaledVector(xo,-this.pole.dot(xo)).normalize(),Yn.crossVectors(xo,Ja).normalize();const c=(r*r+Qn**2-ll**2)/(2*r),l=dt(G(0,Qn**2-c*c));en.copy(s0).addScaledVector(xo,c).addScaledVector(Ja,l),v1(tn,s0,en).multiply(cd),v1(sn,en,this.goal).multiply(ld),o.quaternion.slerp(on.copy(e.hip.quaternion).invert().multiply(tn),t),a.quaternion.slerp(on.copy(tn).invert().multiply(sn),t),i.quaternion.slerp(on.copy(sn).invert().multiply(this.orient),t)}}const dd=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],ud=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],fd=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function pd(n,e,t,s,o,a,i,r){const{d:c}=a,l=Lo(1+e+(c>0?0:.5)),h=P(P(.614,.309,t),.206,s),d=R((l-h)/(1-h)),u=d>0,f=l/h,p=r*h,g=P(.432,.342,t)-.026*s,b=Ae=>P(P(bt(dd,d,Ae),bt(ud,d,Ae),t),bt(fd,d,Ae),s),m=b(1);let v=u?g-1+m:g-f,w=u?b(3):P(P(.225,.076,t),-.052,s)*j(.29,0,f)-P(P(.85,.959,t),1.1,s)*j(P(.65,.43,t),1,f);const k=_(1,W(n.dirX)),x=n.dirX,S=n.dirZ,M=n.walk,q=.135+i*.101,F=.083-.032*t-.007*s+.038*k+.096*i,C=z(d*E)*(.027+k*.052),L=p*M,A=v*L;let D=c*P(q,F+C,M)+x*A,H=c*(.061+.134*i)*(1-M)-S*A;const V=b(2)*M,Q=z(n.yaw),I=T(n.yaw),N=!u&&M>.24&&n.air<.24;let O=-c*(.104+.14*i)-.47*x*(.72+.28*S)*M;const Y=a.on&&N&&W(Ke(n.yaw-a.lockYaw))<.73,se=n.pos.x+I*D-Q*H,Z=n.pos.z+Q*D+I*H;if(Y){const Ae=a.wx-se,fe=a.wz-Z,ge=J(Ae,fe),U=(1-j(.241,.416,ge))*j(.122,.276,M)*j(1.07,.895,f);D+=(Ae*I+fe*Q)*U,H+=(fe*I-Ae*Q)*U,O+=Ke(a.lockAngle+n.yaw-a.lockYaw-O)*U}const ie=N&&!a.on&&l<h*.64;N&&!Y&&(a.wx=se,a.wz=Z,a.lockYaw=n.yaw,a.lockAngle=O),a.planted=ie,a.on=N,a.phase=l,w*=M*(1-k*.61);const de=w>0?.064:-.182,we=.102*z(w)+de*(1-T(w));D+=we*z(O),H+=we*T(O);const ue=n.floor;let te=0,oe=0;if(ue){const Ae=n.pos.x+I*D-Q*H,fe=n.pos.z+Q*D+I*H,ge=n.yaw-O,Te=z(ge),U=T(ge),ce=ue(Ae,fe)-n.pos.y,ke=R(ue(Ae+Te*.181,fe-U*.181)-n.pos.y,-.24,.32),De=R(ue(Ae-Te*.071,fe+U*.071)-n.pos.y,-.24,.32),ze=R(G(ce,ke*.28+De*.72),-.235,.27);a.level=o===0?ze:he(a.level,ze,u?20:48,o),te=R(Math.atan2(ke-De,.252),-.41,.43),oe=R((ue(Ae+U*.056,fe+Te*.056)-ue(Ae-U*.056,fe-Te*.056))*7,-.29,.29)}const Re=1-.76*z(d*E),Fe=.105*T(w)+de*z(w)+V+a.level+.012*M*z(d*E);a.toe=w,a.goal.set(D,Fe,H),a.orient.copy(qo(w+te*Re,O,oe*Re)),a.pole.set(c*(.154+.25*i)+x*.65,-.02,-1).normalize()}const md=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],bd=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],gd=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],vd=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class yd{feet=[new y1("L"),new y1("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[ks(),ks()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(a=>a.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Ke(this.endYaw-this.startYaw)*j(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const a of this.feet){const i=s0.set(a.d*.104,-.013,0).applyQuaternion(s.quaternion),r=a.goal.x-s.position.x-i.x,c=a.goal.z-s.position.z-i.z,l=a.goal.y+dt(G(.045,hl**2-r*r-c*c))-i.y;(a.on||a.toe>-.57)&&(o=_(o,l))}s.position.y=P(s.position.y,G(o,s.position.y-.162),t);for(const a of this.feet)a.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=z(e.yaw),a=T(e.yaw),i=e.pos.x-this.brakingPos.x,r=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,d=c===this.stopFirst,u=d?R(this.coasting/.161):R((this.coasting-.142)/.166),f=j(0,1,u),p=this.plantedPos[c],g=h*(.135+s*.101),b=h*(.061+.134*s),m=e.pos.x+a*g-o*b,v=e.pos.z+o*g+a*b,w=e.floor?R(e.floor(m,v)-e.pos.y,-.24,.246):0,k=J(g-p.x,b-p.z),x=z(u*E)*R(k*.36,.026,.104);l.goal.set(P(p.x-i*a-r*o,g,f),P(p.y-e.pos.y+this.brakingPos.y,.105+w,f)+x,P(p.z+i*o-r*a,b,f)),l.orient.copy(this.plantedRot[c]).slerp(qo(0,-h*(.104+.14*s),0),f),l.on=u<.01,l.planted=!1,l.toe=0,u===1&&this.coasting-t<(d?.161:.308)&&k>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}sway(e,t,s,o){const{b:a,speed:i,animTime:r,turnSpeed:c}=e,l=e.walk,h=this.cycle,d=this.gait,u=this.run,f=P(P(1.548,2.38,d),3.68,u),p=Lo(h*2)*.5,g=T(h*B),b=z(h*B+.289),m=z(r*2.38),v=l*(1-o*.72),w=e.dirZ*(e.drive<-.2?-1:1),k=e.dirX,x=.962+.003*m-.069*s-.045*o,S=P(P(bt(md,p,1),bt(bd,p,1),d),bt(gd,p,1),u),M=l*(.154-.043*d)*T(h*B+.211)*w-s*.123-.16*k*l,q=l*b*(.042-.026*d),F=l*z(h*B+.517)*(.043+.003*d),C=.22*this.kick+.019*s*l+.031*o*l;let L=P(x,S-.034*s-.021*o,l)-C;L-=this.flight*.141,a.hip.position.set(q+.007*z(r*1.2)*(1-l),L,-.039*this.lean),a.hip.rotation.set(-.019*l-.046*l*d,M,F);const A=w*(.028+.175*d+.13*u)*l,D=T(B*2*h-.65),H=-.18*this.lateral*l,V=-w*(.223+.132*d+.081*u)*T(h*B-.336)*v;a.body.rotation.set(-.031-.008*m-A-.117*this.lean-.16*this.flight+.018*D*l,V+.129*s-.24*o+.081*k*l,H-.8*F-.038*s-.026*g*l),a.neck.rotation.set(.19*A,.35*e.look-.29*(M+V),-.11*H),a.head.rotation.set(.59*A+.051*this.lean+e.tilt+.013*z(r*1.8)+.071*u*l,.65*e.look-.556*(M+V)+.025*T(r*.813)+.037*c,-.407*H+.014*g*l);for(const Q of this.feet)pd(e,h,d,u,t,Q,s,f),e.floor&&!this.braking&&Q.planted&&l>.49&&i>.28&&this.footTick<=0&&(this.contacts.push(Q.s),this.footTick=.14);this.stop(e,t,s),this.brace(e,1);for(const Q of this.feet){const I=Q.s,N=Q.d,O=Q.phase,Y=N>0,se=bt(vd,O,1)*w,Z=z((O-.056)*B),ie=-.142+.024*T(2.41*r+.23*N),de=.261+.034*z(r*2.32),we=Y?s:o*.64,ue=l*(1-.83*we)*(1-o*.79),te=.293+.072*se+.062*Z+d*(.957+.144*se+.069*Z)+.131*u,oe=-.13+.171*d+se*(.3+.404*d+.161*u)+.093*u,Re=P(de,te,ue),Fe=.077*N+.023*l*Z+N*.368*d*G(0,se)*l,Ae=N*(.224+.02*m+.044*l*d+.061*l*-se),fe=a[`upper${I}`],ge=a[`fore${I}`],Te=a[`hand${I}`],U=1-G(o,we);fe.quaternion.slerp(qo(P(ie,oe,ue),Fe,Ae),U),ge.quaternion.slerp(qo(Re,.146*N*ue,-N*(.039+.146*d*ue)),U),Te.quaternion.slerp(qo(-.071+.121*Z*l,.17*N*l,-.06*N),U)}}evade(e,t){const{b:s,phase:o,sword:a}=e,i=this.evadeLead,r=w=>bt(cl,o,w),c=j(0,.206,o)*j(.951,.461,o),l=Ke(this.evadeYaw-this.evadeFacing),h=z(l),d=T(l),u=R(.81*h+i*.47,-1,1),f=r(2)+.04,p=W(d),g=j(-.12,-.71,d),b=w=>P(bt(ad,o,w),bt(nd,o,w),g),m=r(1);s.hip.position.set(r(5)*i,m-.029*Number(a),0),s.hip.rotation.set(-.072*c,.134*i*c-.43*h*c,u*.09*c),s.body.rotation.set(-.046+f*(.61+.39*d)+.083*c*g,r(3)*i-.26*h*c,r(4)*i-h*.68*c),s.neck.rotation.set(-f*.25*d,.04*i+.094*h*c,h*c*.24),s.head.rotation.set(-f*(.37+.15*d)-.086*c,-.48*i*r(3)-.209*h*c,-.42*r(4)*i+h*c*.21);const v=b(7);for(const w of this.feet){const{s:k,d:x}=w,S=x===i,M=S?1:4,q=b(M+2),F=b(M),C=-x*.16-h*.45*c;let L=x*v*(1-.6*W(h)*c)+h*F,A=-P(d,1,g)*F+.107*h*x*c;const D=S?j(.395,.476,o)*j(.783,.629,o):0;if(D>0){const ie=P(.29,-.21,g),de=x*P(.237,.209,g)*(1-.6*W(h)),we=al-Nn(o);L=P(L,de+h*(ie+we),D),A=P(A,-P(d,1,g)*ie-d*we+.107*h*x,D)}const H=q*p,V=D*(.102*z(H)+(q<0?-.183:.064)*(1-T(H)));L+=V*z(C),A+=V*T(C);const Q=T(e.yaw)*L-z(e.yaw)*A,I=z(e.yaw)*L+T(e.yaw)*A;let N=0;e.floor&&(N=R(e.floor(e.pos.x+Q,e.pos.z+I)-e.pos.y,-.22,.241)),w.level=he(w.level,N,26,t),w.toe=q;const O=.105*T(H)+(q<0?-.181:.064)*z(H)+b(M+1);w.goal.set(L,O+w.level,A),w.orient.copy(qo(q*p,C,.02*x)),w.pole.set(x*.214+h*.57,0,-1),w.on=S&&o>=.476&&o<=.629;const Y=S?4:1,se=ie=>bt(rd,o,Y+ie),Z=x>0&&a;s[`upper${k}`].rotation.set(Z?-.285-.32*c:P(se(0),.369+.437*Number(S),g*c),x*(S?-.245:.276)*c,x*(Z?.42+.1*c:se(1))),s[`fore${k}`].rotation.set(Z?.594-.22*c:P(se(2),.68+.5*+!S,g*c),x*.21*c,-x*.138*c),s[`hand${k}`].rotation.set(-.15*c,x*.22*c,.083*x)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=T(s),a=z(s);for(let i=0;i<2;i++){const r=this.feet[i];r.on=!1;const c=r.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[i]=R(Ke(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[i].set(R(o*h.x+a*h.z,-.33,.33),R(h.y,.08,.29),R(-a*h.x+o*h.z,-.41,.41)),this.cutIn[i].x*r.d<.04&&(this.cutIn[i].x=r.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*z(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<_(this.cutRange,t)&&(this.cutRange=G(0,s))}footwork(e,t,s){const{b:o,yaw:a,mood:i,phase:r}=e,c=z(a),l=T(a),h=i==="wheel"||i==="burst",d=i==="lunge"||i==="riposte",u=i==="heavy"||i==="finish",f=this.cutBearing,p=G(0,(e.pos.x-this.cutOrigin.x)*z(f)-(e.pos.z-this.cutOrigin.z)*T(f)),g=e.charge>0,b=g?0:this.cutRange,m=b,v=g?0:_(b,p),w=j(.17,1.34,m),k=d?j(.8,1.89,m):0,x=u?.478:h?.51:d?.454:.359,S=j(.078,x,r)*j(.93,x+.071,r),M=j(.626,.976,r),q=j(.013,.244,r),F=h?B*j(.17,.79,r):0,C=.052*z(E*q)+.03*S+.063*w*S;o.hip.position.y-=C,o.hip.position.x+=(-.063*S+.026*q)*(1-M),o.hip.position.z+=.076*z(E*q)-.069*S,o.hip.rotation.z+=.059*S;for(let L=0;L<2;L++){const A=this.feet[L],D=A.d,H=D<0,V=H?u?.232:.022:P(x-.018-.048*w,.164,k),Q=H?x:P(u?.802:.734,.682,w),I=g?0:R((r-V)/(Q-V)),N=z(E*I),O=j(0,1,I),Y=this.cutIn[L],se=D*P(.135,.236,s),Z=D*P(.061,.195,s),ie=D*(.224+.098*w),de=D*(.248+.041*w),we=H?j(u?.805:h?.802:.734,.985,r):0,ue=z(E*we);let te=P(Y.x,(H?de:se)+N*D*.042,O),oe=P(Y.z,(H?ie:Z)-m,O)+v,Re=(H?.067+.063*w:.041+.033*w)*N,Fe=(H?-.158:-.565)*N;const Ae=this.cutAngle[L];let fe=Ae+Ke((H?.126:-.244)-Ae)*O;if(!H&&!g){const X=u?.268:.079;Fe-=j(X,X+.127,r)*j(X+.413,X+.15,r)*(.26+.311*w)}if(k>0){const X=j(.147,.277,r)*j(H?x:.562,H?.321:.409,r);oe=P(oe,H?-.495:.514,X*k),Re+=(H?.035:.136)*X*k,Fe-=X*k*(H?.061:.394)}if(h){const X=j(.12,.298,r)*j(.803,.632,r),le=F+D*.29;te=P(te,D*.248*T(le),X),oe=P(oe,-D*.26*z(le),X),fe+=F,Re=H?.109*N:.095*z(E*j(.429,.798,r))}te=P(te,se,we),oe=P(R(oe,-.605,.609),Z,we),fe=P(fe,-D*.244+(h?B:0),we),Re+=(.035+.022*w)*ue,Fe-=.236*ue;const ge=g?0:Ke(a-f),Te=te,U=oe;te=Te*T(ge)+U*z(ge),oe=U*T(ge)-Te*z(ge),fe+=ge;const ce=!h&&(g||r<=V||r>=Q&&(we<=0||we>=1));if(ce&&A.on){const X=A.wx-e.pos.x,le=A.wz-e.pos.z,Ce=l*X+c*le,ct=l*le-c*X;J(Ce-te,ct-oe)<.265&&(te=Ce,oe=ct,fe=a-A.lockYaw)}else ce&&(A.wx=e.pos.x+l*te-c*oe,A.wz=e.pos.z+c*te+l*oe,A.lockYaw=a-fe,A.lockAngle=0);const ke=.102*z(Fe)-.18*(1-T(Fe));te+=ke*z(fe),oe+=ke*T(fe);const De=e.floor,ze=c,me=l,ve=De?R(De(e.pos.x+me*te-ze*oe,e.pos.z+ze*te+me*oe)-e.pos.y,-.235,.241):0;A.level=he(A.level,ve,48,t),A.goal.set(te,.105*T(Fe)-.18*z(Fe)+Re+A.level+(1-q)*G(0,Y.y-.105),oe),A.orient.copy(qo(Fe,fe,0)),A.pole.set(-z(fe)+.059*D,0,-T(fe)).normalize(),A.on=ce,A.planted=!1,A.toe=Fe,H&&this.previousTime<Q&&r>=Q&&this.footTick<=0&&m>.158&&(this.contacts.push(A.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:a,floor:i}=t,r=e.s,c=s[`thigh${r}`],l=s[`shin${r}`],h=s[`foot${r}`],d=s.hip.quaternion.clone(),u=c.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(c.quaternion);const f=l.position.clone().applyQuaternion(d).add(u);d.multiply(l.quaternion);const p=h.position.clone().applyQuaternion(d).add(f);d.multiply(h.quaternion);const g=z(o),b=T(o);let m=-1;const v=(k,x)=>{const S=y(0,x,k).applyQuaternion(d).add(p),M=i?R(i(a.x+b*S.x-g*S.z,a.z+g*S.x+b*S.z)-a.y,-.26,.26):0;m=G(m,M-S.y)};if(v(.064,-.102),v(-.071,-.103),v(-.181,-.094),m<=3e-4)return;e.goal.copy(p),e.goal.y+=m+.001,e.orient.copy(d),e.pole.subVectors(f,u).normalize();const w=p.clone().sub(u).normalize();W(e.pole.dot(w))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}cloth(e,t){const{b:s,animTime:o,turnSpeed:a}=e,i=e.walk,r=e.mood==="dodge",c=r?j(0,.24,e.phase)*j(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),l=T(o*3.93)+.47*z(o*5.19),h=R(a,-4,4);for(const d of this.feet){const{s:u,d:f}=d,p=s[`thigh${u}`],g=s0.set(0,-1,0).applyQuaternion(p.quaternion),b=Math.atan2(-g.z,-g.y),m=Math.atan2(g.x,J(g.z,g.y)),v=-z(this.cycle*B+.46)*f;s[`robe${u}`].rotation.set(.92*G(0,b)+.375*_(0,b)-.015+.052*v*i+.022*l,.049*f+.021*h-.06*v*c,f*.029+.92*m,"ZXY"),s[`robeEnd${u}`].rotation.set(.91*_(0,b)+.18*G(0,b)-.016-.416*c+.051*l,.04*h-.08*v*i,f*.02+.74*m,"ZXY")}s.strap.rotation.set(.019+.483*G(0,T(B*this.cycle+.29)*i)+.021*z(o*4.12)+.58*Number(r)*c,.056*h+.061*l,-.039+.115*i*z(this.cycle*B)),s.knot.rotation.set(-.082-.73*c+.061*l+.137*i*z(this.cycle*B*2),.139*z(2.91*o)-.071*h,.077*z(o*2.07)+.13*i*z(this.cycle*B)),s.knotEnd.rotation.set(.27*T(o*4.01+.91)*(.47+.82*c)+.13*i*T(this.cycle*B*2),h*.137,.116*z(2.19*o+.63))}apply(e,t,s,o){const{b:a,speed:i,airborne:r,mood:c,phase:l}=e,h=J(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(k=>k.reset()),e.floor&&i>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>i&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let k=0;k<2;k++)this.plantedPos[k].copy(this.feet[k].goal),this.plantedRot[k].copy(this.feet[k].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||r||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=G(0,this.footTick-t);const u=c==="idle",f=c==="dodge",p=u&&e.air<.47&&!r,g=j(1.57,3.25,i),b=j(3.72,6.64,i);if(this.gait=he(this.gait,g,24,t),this.run=he(this.run,b,15,t),this.lateral=he(this.lateral,R(e.turnSpeed*i*.054,-1,1),11,t),this.lean=he(this.lean,R((i-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-i>.8&&p&&(this.kick=_(.23,this.kick+.043)),this.lastSpeed=i,this.kick*=Math.exp(-t*15),r?this.flight=1:this.flight*=Math.exp(-t*12),p){this.previous!=="idle"&&this.feet.forEach(M=>M.on=!1);const k=P(P(1.548,2.38,this.gait),3.68,this.run),x=e.drive<-.2?-1:1,S=d>0||e.floor?d:t*i;this.cycle=Lo(this.cycle+x*S/k+1),i<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.cloth(e,t)}else if(f)this.evade(e,t),this.cloth(e,t);else if(b1.has(c)&&!r){if(e.charge>0&&e.speed>.04){const k=[a.upperL,a.upperR,a.foreL,a.foreR,a.handL,a.handR,a.body,a.head,a.neck],x=k.map(S=>S.quaternion.clone());this.cycle=Lo(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,o),k.forEach((S,M)=>S.quaternion.copy(x[M]))}else this.footwork(e,t,s);this.cloth(e,t)}else for(const k of this.feet)k.on=!1;const m=r?"jump":c;if(this.previous!==m||f&&this.previousTime>l){for(const k of this.store)k.start.copy(k.pos),k.rotation.copy(k.q);this.blend=f?.079:this.previous==="dodge"?p?.202:.143:m==="jump"?.098:p?.147:.089,this.transition=this.blend}if(this.previous=m,this.previousTime=l,this.store.length===0){const k=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","robeL","robeR","robeEndL","robeEndR","knot","knotEnd"];this.store=k.map(x=>({bone:a[x],pos:y(),q:ks(),start:y(),rotation:ks()})),this.blend=0}this.blend=G(0,this.blend-t);const v=this.blend>0&&t>0?j(0,this.transition,this.blend):0;for(const{bone:k,start:x,rotation:S}of this.store)v>0&&(k.position.lerp(x,v),k.quaternion.slerp(S,v));const w=!r&&e.air<.26&&m!=="rest"&&m!=="death";if(w&&v>0&&(b1.has(m)||p))for(const k of this.feet)k.on&&k.solve(a,1);if(w&&(v>0||!p||this.braking))for(const k of this.feet)this.clearGround(k,e);for(const{bone:k,q:x,pos:S}of this.store)S.copy(k.position),x.copy(k.quaternion)}}const an=new Map;function xd(n){if(!an.has(n)){const e=V3(n);W3(e),an.set(n,e.finish())}return an.get(n)}const x1=new at,Ai=new at,P0=y(0,-1,0),Ci=(n,e)=>{const t=new at().setFromUnitVectors(P0,e.normalize());return n.quaternion.copy(t),t},Li=y(),wd=n=>Math.acos(R(n,-1,1));class si{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:a,bones:i,mat:r}=p3(e,t,xd(s),Xc(s),o);this.model=a,this.b=i,this.mat=r,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?.948:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;a.scale.set(c*(s==="smith"?1.12:1),c,c),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new yd;carry=new sd;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;parentRot=new at;equipment(e){const t=this.mat.uniforms;t.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),t.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=R(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.set(-.016,-.105,-.006)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const a=this.parentRot.identity();for(const r of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])a.multiply(r.quaternion);const i=Li.set(z(e)*T(t),z(t),-T(e)*T(t));x1.setFromUnitVectors(P0,i),Ai.setFromAxisAngle(P0,s),o.weapon.quaternion.copy(a.invert()).multiply(x1).multiply(Ai)}o.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*z(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=z(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-E*.5),e.tassel.rotation.set(0,.04*z(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const a of ls){const i=Xt(a),r=Ci(e[`thigh${a}`],y(.348*i,-.041,-.247)),c=Ci(e[`shin${a}`],y(-.405*i,-.019,i>0?-.151:-.018).applyQuaternion(r.clone().invert()));e[`foot${a}`].quaternion.copy(r.multiply(c).invert()).multiply(new at().setFromEuler(new B0(-.069,1.415*i,.938*i,"YXZ"))),e[`robe${a}`].rotation.set(1.19,0,i*.73,"ZXY"),e[`robeEnd${a}`].rotation.set(-.33,.17*i,.237*i),e.strap.rotation.set(.48,.036,.29);const h=Ci(e[`upper${a}`],y(i*.056,-.277,-.105)),d=Ci(e[`fore${a}`],y(-.166*i,.004+i*.015,-.198+i*.004).applyQuaternion(h.clone().invert()));e[`hand${a}`].quaternion.copy(h.multiply(d).invert()).multiply(new at().setFromEuler(new B0(.06,-i*.219,-i*(i>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e){const t=this.animTime+=e,{b:s,mood:o}=this,a=this.phase,i=this.role==="hero",r=this.role==="bandit"||this.role==="stranger",c=o==="light"||o==="reverse"||o==="finish"||o==="heavy"||o==="lunge"||o==="wheel"||o==="burst"||o==="riposte",l=o!=="rest"&&(this.armed||c||r);this.grip(i?this.carry.advance(e,l,c,this.guard>0||o==="dodge",o==="rest"||o==="death"):l),i&&(s.weapon.scale.y=1,this.sword&&s.weapon.position.set(-.016,-.105,-.006));const h=this.speed;this.walk=he(this.walk,j(.08,1.66,h),13,e);const d=j(2,6.2,h),u=this.walk;this.air=he(this.air,this.airborne?1:0,15,e),this.turnSpeed=he(this.turnSpeed,R(Ke(this.yaw-this.oldYaw)/G(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const f=this.drive<-.2?-1:1;h>.04&&(this.dirZ=he(this.dirZ,this.drive*f,12,e),this.dirX=he(this.dirX,this.side*f,12,e));const p=P(.61,1.28,d),g=R(h/(2*p),.19,2.66);this.step+=g*e*f;const b=B*this.step,m=T(b),v=z(b),w=z(t*2.31);this.stance=he(this.stance,this.sword?1:0,12,e),this.combat=he(this.combat,this.guard,18,e);const k=this.stance,x=this.combat,S=o==="impact"?z(a*E):0,M=o==="break"?j(0,.19,a)*j(1,.72,a):0,q=o==="death"?j(0,.77,a):0,F=o==="rest"?j(0,.43,a):0,C=o==="bow"?z(E*a)**1.8:0,L=(1-this.air)*(1-F),A=u*L*(1-q),D=z(E*a),H=i?.01:z(t*.414)*.025,V=u*(.58+.45*d),Q=.048*k+.071*x+.02*S+.19*M;let I=-.038-d*A*.235-.031*A-.011*w+S*.6-.48*M-.56*C,N=-.17*A*m+.15*k-.28*x,O=.025*m*A-.043*k,Y=.969+.004*w-.042*A+.021*d*A+(.019+.017*d)*z(b*2-.63)*A-Q,se=.103*m*A-.115*k,Z=0,ie=0,de=1.03,we=-1.14,ue=.31,te=1.21,oe=-.37,Re=0;const Fe=o==="work"?Wc(a)*this.workWeight:0,Ae=o==="heal"?j(0,.33,a)*j(1,.68,a):0;if(c){const ve=o==="wheel"||o==="burst",X=o==="lunge"||o==="riposte",le=o==="heavy"||o==="finish",Ce=o==="reverse"?-1:1,ct=ve?.79:X?.53:le?.69:.61,Se=Z=j(ve?.17:X?.29:le?.358:o==="reverse"?.166:.135,ct,a),$t=j(0,X?.212:.17,a),ps=j(1,ct+.034,a);ie=$t*ps;const Ys=z(E*Se);I-=ie*(.11+.21*Ys),N+=ie*(X?-.46+.83*Se:le?-.262+.491*Se:Ce*(-.73+1.39*Se)),se+=ie*(X?-.27+.58*Se:le?-.155+.316*Se:Ce*(-.38+.64*Se)),Y-=ie*(.043+Ys*.079),O+=ie*(X?.104:le?.14:Ce*(-.16+.29*Se)),ve&&(se+=Se*B),le?(de=P(.54,-.23,Se),we=P(1.12,-.97,Se),te=P(.18,-.164,Se),oe=P(2.017,-.617,Se),ue=P(1.3,.13,Se),Re=.39):X?(de=P(.89,-.116,Se),we=P(-.399,-.11,Se),te=P(.029,-.088,Se),oe=P(.05,0,Se),ue=P(1.68,.093,Se)):(de=Ce*P(1.04,-.71,Se)+.03,we=(Ce===1?.32:-.31)*(1-Se*1.97)-.22,te=Ce*P(2.11,-1.82,Se)+(ve?-Se*B:0),oe=Ce*(.64-1.12*Se)-.1,Re=Ce*E*.43,ue=.32+.56*(1-Ys)),ve&&Se>.5&&(te+=B)}o==="spell"&&(I+=.19*z(a*B),N-=.39*D,Y-=.11*D),o==="work"&&(I-=.123*this.workWeight+Fe*.311,N+=.281*Fe-.112*this.workWeight,Y-=.029*Fe,se+=.06*Fe,O-=.088*Fe),this.role==="elder"&&(I-=.162),s.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,s.hip.position.set(.028*A*v+.006*z(1.2*t),P(P(Y,.292,F),.175,q),0),s.hip.rotation.set(q*1.44,se,.039*A*v-q*.13),s.body.rotation.set(I+q*.196-.132*F,N,.005*w+O+.006*this.turnSpeed*u),s.neck.rotation.set(-.19*I-.039*M,.33*this.look-.27*N,0),s.head.rotation.set(-.66*I+(i?-.025:.015)+.027*z(t*1.9)-.24*M-.269*F+this.tilt,.67*this.look-.5*N+.052*T(t*.93)+H,-O*.46),o==="work"&&(s.head.rotation.x-=.263*this.workWeight-.03*Fe),s.knot.rotation.set(-.088-.5*V+.052*z(t*3)+.091*m*A,.22*z(t*2.1)-this.turnSpeed*.07,.091*z(t*2.43)+.09*v*A),s.knotEnd.rotation.set(.21*T(t*3.8+.34)*(.41+V),this.turnSpeed*.13,.14*z(t*2));const fe=j(-5,3,this.fallSpeed),ge=R(.67*u+.19*d+.39*this.air);for(const ve of ls){const X=Xt(ve),le=X>0,Ce=s["thigh"+ve],ct=s["shin"+ve],Se=s["foot"+ve],$t=s["upper"+ve],ps=s["fore"+ve],Ys=s["hand"+ve],g0=s["robe"+ve],ii=s["robeEnd"+ve],_t=(this.step+(le?0:.5)+1e3)%1,Bo=le?0:1,ai=.501-.103*d,xr=R((_t-ai)/(1-ai)),wr=((_t<ai?_t/ai:1-j(0,1,xr))-.5)*p*(1-d*.21),ja=z(xr*E),Cl=ja*(.127+d*.234)*A;let v0=P(X*(.076+.145*k+.04*x),wr*this.dirZ,A),ni=X*(.046+k*.096)*(1-.62*A)+wr*this.dirX*A*.75;if(ie>0&&(v0+=X*ie*.093,ni+=X*ie*.038),this.floor&&L>.9&&!q){const ut=z(this.yaw),ci=T(this.yaw),bo=ni+X*.103,Ll=this.floor(this.pos.x+ci*bo-ut*v0,this.pos.z+ut*bo+ci*v0);this.stepLift[Bo]=he(this.stepLift[Bo],R(Ll-this.pos.y,-.168,.211),17,e)}const qa=G(.185,Y-.118-Cl-this.stepLift[Bo]),kr=_(.8538,J(qa,ni,v0)),zr=wd((kr*kr-.43**2-.424**2)/(2*.43*.424));let Et=Ue(-v0,qa)+zr*.496,Is=-zr,mo=Ue(ni,qa);if(Et=P(Et,le?-.13+.57*fe:.97+.18*fe,this.air),Is=P(Is,le?-.42-.98*fe:-1.12,this.air),Et=P(Et,1.32,F),Is=P(Is,-2.22,F),mo=P(mo,X*.84,F),Et=P(Et,.052,q),Is=P(Is,-.23,q),Ce.rotation.set(Et,-.36*se*(o==="wheel"||o==="burst"?0:1)-.058*X,mo,"ZXY"),ct.rotation.set(Is,0,-X*F*.26),Se.rotation.set(-(Et+Is)*(.987-.22*ja)-ja*.53+this.air*.362,0,-mo*.89),g0.rotation.set(.42*Et-ge*.33-.07+.053*w,-.093*X-.09*m*X*u,X*(.048+u*.093)+.26*mo),ii.rotation.set(-.57*ge+.115*z(t*3.8+X)+.14*v*X*u-.075,.069*X+this.turnSpeed*.05,-.041*X+.059*z(t*2.6+X)),i){const ut=.022*z(t*3.17+X)+.041*v*X*u;g0.rotation.set(.88*G(0,Et)+.31*_(0,Et)-.095*ge+ut,.084*X*u,-.016*X+mo*.86,"ZXY"),ii.rotation.set(.78*_(0,Et)+.27*G(0,Et)-.19*ge+ut,-.119*X*u,.01*X+mo*.77,"ZXY")}const ri=-m*X;let Qe=-.155+.043*T(t*2.34)+ri*A*(.41+d*.39)-.27*d*A,Ht=.052*X+.162*ri*A,Tt=X*(.222+.087*u+.084*k+.016*w),et=.26+.047*w+.91*d*A+.24*A;if(le&&this.sword){Qe=P(Qe,-.284+.24*ri*A,.81),et=P(et,.61+.137*ri*A,.86),Tt=.433+.103*A;const ut=x*(1-ie);Qe=P(Qe,.814,ut),Ht=P(Ht,.13,ut),Tt=P(Tt,.116,ut),et=P(et,1.18,ut),ie>0&&(Qe=P(Qe,we+E/2-ue*.513-I,ie),Ht=P(Ht,-de-N-se*(o==="wheel"||o==="burst"?0:.814),ie),Tt=P(Tt,.019,ie),et=P(et,ue,ie))}if(!le){if(i&&c){const ut=o==="lunge"||o==="riposte",ci=o==="reverse"?1-Z:Z,bo=j(0,.524,ci);Qe=P(Qe,P(.693,ut?-1.03:-.734,bo),ie),Ht=P(Ht,P(-.49,.028,bo),ie),Tt=P(Tt,P(-.144,-.615,bo),ie),et=P(et,P(1.047,.337,bo),ie)}else Qe-=ie*.96,et+=ie*.59,Tt-=ie*.33;if(Qe=P(Qe,.75,x),Ht=P(Ht,-.36,x),et=P(et,1.25,x),o==="spell"||o==="point"){const ut=o==="point"?a:D;Qe=P(Qe,1.31,ut),et=P(et,.28,ut),Tt=P(Tt,-.058,ut),Ht=P(Ht,-.15,ut)}Qe=P(Qe,.53,Ae),et=P(et,1.967,Ae),Ht=P(Ht,-.556,Ae)}o==="work"&&le&&(Qe=-.21,et=.354,Tt=.37),o==="reach"&&(Qe=P(Qe,.882,D),et=P(et,.68,D)),Qe=P(Qe,-.73+X*.39,this.air),Tt+=X*.66*this.air,Qe+=.38*F,et+=.97*F,Tt+=X*.67*q+X*.35*S,$t.rotation.set(Qe,Ht,Tt,"YXZ"),ps.rotation.set(et,0,-X*.051),Ys.rotation.set(.056*w-.16*x,0,-.073*X)}s.back.rotation.set(-.09-.53*ge-.057*T(t*2.4)+.069*m*A,.12*z(t*1.4)+this.turnSpeed*.066,-.14+.076*z(t*1.76)),s.backEnd.rotation.set(.13*z(t*3.7+1.7)+.14*u*v-.19*ge,this.turnSpeed*.053,.13*T(t*1.88+1.1)),s.strap.rotation.set(-.069+u*.171*m,.09*w,-.044+.036*v*u),i&&(s.strap.rotation.set(.13+.59*G(0,m*u)+.069*z(t*4.2),.07*w,-.082+.091*v*u),s.body.position.y=.147,s.scabbard.position.set(.167,.392,.149),s.scabbard.scale.set(.854,.869,.901),s.scabbard.rotation.set(-.031-.017*v*A,0,-.433+.012*z(t*1.95),"YXZ"));const Te=i&&c?K3(o):void 0;Te&&(te=bt(Te,a,1),oe=bt(Te,a,2),X3(this,Te,j(0,.107,a)*j(1,.897,a))),i&&this.movement.apply(this,e,k,x);const U=o==="dodge"?j(0,.17,a)*j(.923,.476,a):0,ce=P(1.36+.13*m*A+U*1.18,-.83,x),ke=P(-.49+.12*z(t*1.53)*A+U*.62,.69,x),De=Te?1:ie;this.poseWeapon(P(ce,te,De),P(ke,oe,De),P(.35,Re,ie)),i&&(this.carry.apply(this,e),this.carry.follow(this,e),(o==="heavy"||o==="finish")&&this.carry.overhead(this,Z,ie),this.carry.tassel(this,e));const ze=this.mat.uniforms,me=(t+1.3)%4.671;if(ze.uBlink.value=G(q,j(.007,.074,me)*j(.194,.104,me)),i){const ve=R(.44*ie+.37*ie*z(E*Z)+.55*x+.19*d*A+.49*U+S);ze.uMuscle.value.set(ve,1-s.foreR.quaternion.w**6,1-s.foreL.quaternion.w**6);const X=z(4.3*t)*.0019+.0013*z(7*t);ze.uWisps.value.set(X-.0018*this.turnSpeed,7e-4*w+.003*A*(1-.7*v),.0013+.0035*A+.0084*A*d+.012*U+.0011*z(3*t));const le=(.0034+.0034*z(t*.91))*Math.tanh(9*z(t*1.04)+1.53*z(t*3.2));ze.uFocus.value.set(R(.012*this.look+.002*this.turnSpeed+le*(1-k),-.013,.013),R(.0011*z(t*3.07)+.0028*z(t*.61)+.011*this.tilt,-.009,.009)),ze.uBlink.value=G(ze.uBlink.value,.21*ve+.46*S)}if(ze.uGrasp.value.set(this.sword?1:.085+u*.51+U*.52,o==="heal"?Ae*.8:o==="heavy"||o==="finish"?.12+.88*ie:.04+u*.56+x*.28+U*.57),ze.uSeal.value=0,ze.uSteel.value=this.steel,ze.uStrike.value=R(this.hit),ze.uFade.value=R(this.opacity),i&&(ze.uGrasp.value.x=P(ze.uGrasp.value.x,1,j(.22,.332,this.carry.progress))),o==="work"&&L2(this),i&&F>.96&&this.seated(),i||this.role==="smith")for(const ve of ls){const X=s[`upper${ve}`],le=s[`cap${ve}`];Li.copy(P0).applyQuaternion(X.quaternion),Li.y-=.35,Ai.setFromUnitVectors(P0,Li.normalize()),le.quaternion.identity().slerp(Ai,.45)}}}class dl{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;right=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0}look(e){const t=e.lookX*this.sensitivity,s=e.lookY*this.sensitivity;this.yaw=Ke(this.yaw+t*.00257),this.pitch=R(this.pitch-s*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=R(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=_(1,this.shake+e)}frame(e,t){const s=this.player.pos,o=this.player,a=this.r.cam,i=this.pending;this.pending=!1;const r=o.armed||!!t,c=o.speed,l=R((1.3-a.aspect)/.71),h=this.time+=e,d=j(3.1,6.2,c);let u=this.range+(this.photo?0:(r?.89:0)+d*.53+l*.74),f=this.shift*(this.photo?1:r?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const C=t.x-s.x,L=t.z-s.z,A=J(C,L);this.yaw=ws(this.yaw,Ue(C,-L),9,e),this.pitch=he(this.pitch,R(Ue(t.y-s.y-.87,A+u),-.51,.241),7.4,e),u+=.32,f=.409}this.offset=i?f:he(this.offset,f,5.7,e),this.dist=i?u:he(this.dist,u,7.4,e);const p=z(this.yaw),g=T(this.yaw),b=z(this.pitch),m=T(this.pitch);this.right.set(g,0,p),this.away.set(-p*m,-b,g*m);const v=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,w=s.y+v+(o.airborne?-.09:0)+.009*o.walk*z(o.step*B*2);(i||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,w,s.z),this.pivot.x=he(this.pivot.x,s.x,19,e),this.pivot.z=he(this.pivot.z,s.z,19,e),this.pivot.y=he(this.pivot.y,w,o.airborne?13:11,e);const k=this.offset<0?this.right.clone().negate():this.right,x=this.collision.cameraDistance(this.pivot,k,W(this.offset));this.focus.copy(this.pivot).addScaledVector(k,x);const S=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=i?S:_(S,he(this.actual,S,10,e));const M=j(.39,1.81,this.actual);M<1&&(this.focus.lerp(this.pivot,1-M),this.actual=_(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),a.position.copy(this.focus).addScaledVector(this.away,this.actual);const q=this.shake*this.shakeScale;a.position.x+=.037*q*T(h*117.6),a.position.y+=.046*q*z(h*138.25),this.shake*=Math.exp(-e*9.3),a.lookAt(this.focus),a.rotateZ(.014*q*z(h*73)),this.speedFov=he(this.speedFov,this.photo?0:d*4.3+Number(r)*2,4,e);const F=R(this.fov+this.speedFov+l*7,22,87);W(a.fov-F)>.02&&(a.fov=F,a.updateProjectionMatrix()),a.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:j(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(kd.set(-.22,.93,.31))}}const kd=y(),zd={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},Sd={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class Md{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=zd[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=R(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const a=s.clientX-o.x,i=s.clientY-o.y;W(a)+W(i)>1&&(o.time=0),this.lookX+=a*(o.touch?1.57:1),this.lookY+=i*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(W(s.movementX)<360&&(this.lookX+=s.movementX),W(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex=s.gamepad.index}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&(this.padIndex=-1,this.gamepad=!1,this.reset())})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;oldLock=!1;aimTouch=-1;padTime=0;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=i=>{if(s!==i.pointerId)return;const r=e.getBoundingClientRect(),c=r.width*.39,l=(i.clientX-r.x-r.width*.5)/c,h=(i.clientY-r.y-r.height*.5)/c,d=J(l,h);this.joyRun=d>1.17,this.joyX=l/G(1,d),this.joyY=-h/G(1,d),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",i=>{!this.live||s!==-1||(i.preventDefault(),s=i.pointerId,e.setPointerCapture(s),o(i))}),e.addEventListener("pointermove",o);const a=i=>{s===i.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.()?.[G(0,this.padIndex)];if(i){this.padIndex=i.index;const c=l=>Math.sign(l)*R((W(l)-.115)/.885);s+=c(i.axes[0]||0),o-=c(i.axes[1]||0),this.lookX+=c(i.axes[2]||0)*e*952,this.lookY+=c(i.axes[3]||0)*e*756,W(i.axes[0])+W(i.axes[1])>.2&&(this.gamepad=!0);for(const[l,h]of Object.entries(Sd)){const d=+l,u=i.buttons[d]?.pressed;u&&!this.padPressed.has(d)?(this.gamepad=!0,this.padPressed.add(d),this.live?this.put("pad"+l,h):this.onMenuKey(d===0?"confirm":d===1?"cancel":d===4?"prev":d===5?"next":d===12?"up":d===13?"down":d===14?"left":d===15?"right":h)):!u&&this.padPressed.has(d)&&(this.padPressed.delete(d),this.lift("pad"+l))}}const r=G(1,J(s,o));this.moveX=s/r,this.moveZ=o/r}}const ul=1,fl="skyfall.shijing.slot.1",pl="skyfall.shijing.options.1",K0=n=>n==="old"?"父亲旧剑":"照水",In=n=>n==="blade"?"裂石":"回风",ml=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!1,auto:!0,sensitivity:1,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),_i=()=>({schema:ul,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:Mt.slice(0,6).map(n=>n.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),pe=(n,e)=>n.flags.includes(e),nt=(n,e)=>{n.includes(e)||n.push(e)},ua=n=>["petal","bamboo","spring"].filter(e=>pe(n,e)).length,wt=n=>110+(n.level-1)*14+Xe(n,"root")*10+Xe(n,"hp"),Bs=n=>92+(n.level-1)*5+Xe(n,"step")*4+Xe(n,"energy"),Qt=n=>68+(n.level-1)*6+Xe(n,"soul")*5+Xe(n,"mp"),X0=n=>60+(n.level-1)*6+Xe(n,"root")*4+Xe(n,"poise"),E0=n=>3+Number(pe(n,"salve"))+Number(pe(n,"cup")),$0=n=>n.level>=10?1/0:58+25*n.level+3*(n.level-1)**2,gr=n=>14+(n.level-1)*2+Xe(n,"force")+Xe(n,"attack")+(n.weapon==="old"?n.oldRank*4:6+n.waterRank*4),bl=(n,e)=>{const t=e==="old"?n.oldRank:n.waterRank;return{copper:22+t*18,ore:1+t}},jd=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],Zi=n=>be(n/3600)+" 时 "+String(be(n/60)%60).padStart(2,"0")+" 分";function nn(n){if(!n||typeof n!="object")return!1;const e=n;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function qd(){try{return gl(localStorage.getItem(fl))}catch{return null}}function gl(n){try{if(!n)return null;const e=JSON.parse(n);if(!e||e.schema!==ul||!nn(e.loc)||!e.updated)return null;const t=_i();for(const o of Object.keys(t)){const a=e[o];typeof t[o]=="number"&&typeof a=="number"&&Number.isFinite(a)?Object.assign(t,{[o]:G(0,a)}):Array.isArray(t[o])&&Array.isArray(a)&&Object.assign(t,{[o]:[...new Set(a.filter(i=>typeof i=="string"&&i.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=R(be(t.level),1,10),t.chapter=R(be(t.chapter),0,5),Xh(t),t.quick=R(be(t.quick),0,3),t.hp=R(t.hp,1,wt(t)),t.mp=R(t.mp,0,Qt(t)),t.doses=R(be(t.doses),0,E0(t)),t.charge=R(t.charge,0,100),t.oldRank=R(be(t.oldRank),0,3),t.waterRank=R(be(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&pe(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),nn(e.pin)&&(t.pin=s(e.pin)),nn(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),nt(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function vl(n){try{return n.updated=Date.now(),localStorage.setItem(fl,JSON.stringify(n)),!0}catch{return!1}}function Td(){const n=ml();try{const e=JSON.parse(localStorage.getItem(pl)||"{}");for(const t of Object.keys(n))typeof e[t]==typeof n[t]&&Object.assign(n,{[t]:e[t]});n.gamma=R(n.gamma,.65,1.5),n.zoom=R(n.zoom,2,6),n.view=R(n.view,40,74),n.scale=R(n.scale,.6,1.5),[0,30,45,60,90,120].includes(n.fps)||(n.fps=0),n.bloom=R(n.bloom,0,2),n.vignette=R(n.vignette),n.foliage=R(n.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(n.weather)||(n.weather="auto"),n.quality=R(Math.round(n.quality),0,3),n.sensitivity=R(n.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])n[t]=R(n[t])}catch{}return n}function yl(n){try{localStorage.setItem(pl,JSON.stringify(n))}catch{}}const He=(n,e,t,s,o,a=2.31,i=0,r="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:a,yaw:i,zone:r}),ss=[He("father","林铁匠","person",10.98,-6,2.94,.18),He("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),He("seller","阿芷","person",-7.3,-4.57,2.59,2.37),He("hunter","顾山","person",-93.9,-87.2,2.88,4.57),He("guide","白衣客","person",-1.7,-99.3,3.12,2.53),He("well","古井","well",0,0,3.72),He("home","枫下","circle",3.26,5.36,2.31,.08),He("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),He("forest","听竹亭","circle",53.43,34.42,2.4,.12),He("pass","山门","circle",6.11,-86.12,2.4,.14),He("summit","望云台","circle",-90.2,-105.96,2.4,.39),He("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),He("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),He("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),He("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),He("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),He("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),He("walkBox","栈道木箱","chest",54.12,-82.21,2.26,2.96),He("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),He("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),He("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),He("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),He("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),He("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),He("anvil","铁砧","forge",11.41,-6.99,2.27,.17),He("gate","界碑","monument",118.14,-168.32,2.62,2.31),He("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),He("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),He("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[n,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.01,53.3],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())ss.push(He("herb"+n,"青心草","herb",e,t,2.01,n*1.5));for(const[n,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())ss.push(He("ore"+n,"赤铜矿","ore",e,t,2.18,.12*n,n>=12?"under":"surface"));const Ve=Object.fromEntries(ss.map(n=>[n.id,n])),rn=ss.filter(n=>n.kind==="circle"),Fd=ss.filter(n=>n.kind==="seal"),Ft=(n,e,t,s,o,a=9,i="surface")=>({id:n,name:e,kind:t,x:s,z:o,range:a,zone:i}),vr=[Ft("petal","失心樵夫","shade",-78.25,50.67,7),Ft("spring","失心渔夫","shade",-48,-29.32,7.3),Ft("bamboo","失心猎户","shade",47.44,56.18,7.1),Ft("hill","山匪","duelist",-5.44,-61.15,8),Ft("brook","山匪","duelist",66,-6.21,7.8),Ft("wild","失心猎户","shade",-98.91,-68.22,7.3),Ft("upper","浊影剑客","duelist",76.39,-134.58,7.3),Ft("step","山匪","duelist",-27.87,-124.41,7.6),Ft("cliff","浊影剑客","duelist",136.5,-130,7.5),Ft("valley","失心樵夫","shade",-19.13,86.9,8.4),Ft("lake","失心渔夫","shade",-46.27,70.39,7.9),Ft("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),Ft("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),Ft("boss","黑衣人","boss",1.44,-104.9,12.5)],fa=Object.fromEntries(vr.map(n=>[n.id,n])),Ad=ss.filter(n=>n.kind==="herb"),w1=ss.filter(n=>n.kind==="chest");function oi(n,e){return e.id==="father"?n.chapter<4:e.id==="guide"||e.id==="memory"?n.chapter>=4:e.kind==="seal"?!pe(n,e.id):e.kind==="blade"?!pe(n,"riverSword"):e.kind==="herb"||e.kind==="ore"?!n.opened.includes(e.id):!0}const xl={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function cn(n,e){let t=1/0,s;for(const o of e){const a=je(n.loc,o)+(n.loc.zone===o.zone?0:1e3);a<t&&(t=a,s=o)}return s}function Gs(n,e=n.target){let t=e==="main"?jd[n.chapter]:xl[e],s="",o="",a=null,i=!1;if(e==="main")switch(n.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",a=Ve.father;break;case 1:{const r=Fd.filter(l=>!pe(n,l.id)),c=cn(n,r);o="平息浊痕  "+ua(n)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",a=c||Ve.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",a=Ve.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",a=fa.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",a=Ve.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",a=pe(n,"ember")?null:Ve.memory,i=!0}else if(e==="herbs"){i=pe(n,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const r=pe(n,"needHerbs")&&n.herbs<3;o=i?"药葫芦已扩充":r?"采青心草  "+n.herbs+" / 3":"拜访姜婆婆",a=i?null:r&&cn(n,Ad.filter(c=>oi(n,c)))||Ve.aunt}else if(e==="letter")i=pe(n,"letterDone"),o=i?"家书已送达":pe(n,"answer")?"将回信带给阿芷":pe(n,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",a=i?null:pe(n,"letter")&&!pe(n,"answer")?Ve.hunter:Ve.seller;else if(e==="spring")i=pe(n,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=i?"已取得照水":n.loc.zone==="surface"?"沿古井下到暗河":n.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",a=i?null:n.loc.zone==="surface"?Ve.well:n.cleared.includes("watcher")?Ve.blade:fa.watcher;else if(e==="vista"){const r=We.filter(c=>!n.seen.includes(c.id));i=!r.length,o="踏访石井村  "+(13-r.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",a=cn(n,r.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:a,done:i}}function pa(n){const e=n.pin||Gs(n).dest;return!e||e.zone===n.loc.zone?e:n.loc.zone==="under"?Ve.rope:Ve.well}const Cd={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},Ld=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class Pd{constructor(e,t,s){this.r=e,this.w=t,this.e=s;function o(a,i,r=[],c=0){const l=new si(e,t.surface,i,a.name);l.model.visible=!1,l.pos.set(a.x,t.land.support(a.x,a.z),a.z),l.yaw=a.yaw,l.floor=t.land.sole;const h={a:l,q:a,route:r,next:1,wait:c*.81,phase:0,working:!1};return i==="smith"&&(h.hammer=A2(l),l.workWeight=1),i==="vendor"&&r.length&&(l.mat.uniforms.uIndex.value=2),h}for(const a of ss){if(a.kind!=="person")continue;const i=o(a,Cd[a.id]);this.cast.set(a.id,i),this.all.push(i)}for(const[a,[i,r,c]]of Ld.entries()){const[l,h]=c[0];this.all.push(o({id:"passer"+a,kind:"person",name:r,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},i,c,a))}}r;w;e;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const a of this.all){const{a:i,q:r,route:c}=a,l=je(i.pos,t.pos),h=je(i.pos,this.r.cam.position),d=oi(s,r)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(i.model.visible=d,!d)continue;i.opacity=1-j(47,57,h);const u=o===r.id,f=Ue(t.pos.x-i.pos.x,i.pos.z-t.pos.z),p=r.id==="father",g=l<(p?a.working?3.11:3.56:2.87)||u;let b=0,m=g?f:r.yaw;if(p){const v=this.time/1.616%1;a.working=!g,i.workWeight=he(i.workWeight,!g&&W(Ke(i.yaw-.205))<.21?1:0,14,e),g?i.action("work",a.phase):(i.action("work",v),a.phase<Ii&&v>=Ii&&i.workWeight>.99&&(i.action("work",Ii),this.e.cue("forge",Uc.clone(),.87,i)),m=.205),g||(a.phase=v)}else if(c.length){const v=c[a.next];a.wait-=e;const w=v[0]-i.pos.x,k=v[1]-i.pos.z,x=Ue(w,-k);if(g||(m=x),!g&&a.wait<0&&W(Ke(x-i.yaw))<.68){const S=i.pos.clone();this.w.land.move(i.pos,z(x)*e*1.23,-T(x)*e*1.23,.269),J(w,k)<.32||je(S,i.pos)<.001&&e>.002?(a.next=(a.next+1)%c.length,a.wait=a.next===1?3.87:.56):b=1.23}}else u&&o==="guide"&&s.chapter===4?i.action("point",.98):!u&&r.id==="aunt"?i.action("bow",.27+.114*z(this.time*1.45)):i.action("idle",0);i.yaw=ws(i.yaw,m,u?6.72:3.81,e),i.look=g?R(-Ke(f-i.yaw),-.71,.71):.32*z(this.time*.83+r.x),i.tilt=g?R((t.pos.y-i.pos.y)*.23,-.16,.17):0,i.speed=he(i.speed,b,11,e),i.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=je(t.pos,s);if(o<.61&&W(s.y-t.pos.y)<1.2){const a=Ue(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,z(a)*(.613-o),T(a)*(.613-o),.349,e.airborne)}}}}const Kn=7528399,Rd=16373380;function Dd(n,e){const o=e?1.62:1.14;n.cyl(0,-.147,0,o,.351,"slab",8028797,24,o-.044),n.cyl(0,.036,0,o*.86,.041,"granite",7370873,32);for(const a of[.393,.64,.91,.978]){const i=o*a;n.ring(0,.058,0,i,i,.017,"bronze",a===.64?10194541:Oe,58,5)}for(let a=0;a<16;a++){const i=a/16*B,r=n.frame(0,.066,0,i);if(a%2)r.box(0,0,o*.551,.012,.022,.667*o,"bronze",10454370),r.box(0,0,o*.79,.074,.023,.075,"bronze",Oe,.785);else{for(let c=0;c<3;c++){const l=(.68+c*.08)*o;if(a/2&1<<c)r.box(0,0,l,.298,.012,.046,"bronze",Oe);else for(const h of[-.097,.097])r.box(h,0,l,.119,.012,.041,"bronze",Oe)}r.box(0,0,o*.496,.134,.025,.132,"bronze",12756861,.785),r.box(0,.018,o*.493,.091,.016,.091,"granite",5595995,.785)}}n.cyl(0,.06,0,o*.368,.043,"slab",4345938,32),n.ring(0,.082,0,o*.287,o*.287,.013,"metal",Oe,40,5);for(let a=0;a<8;a++)n.frame(0,.08,0,a*E/4).patch("bronze",Oe,5,4,(r,c,l)=>l.set((r-.5)*.137*z(c*E),.009+.017*z(c*E)*z(r*E),.367*c),.14,.35);if(n.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const a of[-1,1]){const i=n.frame(a*1.25,0,-1.1);i.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),i.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),i.cyl(0,.938,0,.295,.095,"bronze",Oe,8),i.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let r=0;r<6;r++)i.frame(0,.916,0,r*E/3).rod(y(0,0,.12),y(0,.293,.257),.045,.012,"bronze",Oe,6)}}function k1(n,e){const t=e==="seal",s=e==="soul",o=t?15876632:s?16759872:Kn,a=t?.56:s?.31:e==="eye"?1.054:.73;n.ring(0,0,0,a,a,.009,"bright",o,58,4),n.ring(0,.021,0,a*.962,a*.962,.004,"bright",o,58,4);for(let i=0;i<8;i++){const r=n.frame(0,0,0,i*E/4);r.box(0,0,a,.068,.012,.068,"bright",o,.785),r.box(0,-.013,a*.881,.012,.014,a*.14,"bright",o);for(let c=0;c<3;c++)r.box(.071+c*.04,0,a-.014,.01,.012,.045,"bright",o)}for(const i of[-1,1])n.frame(0,0,0,i*E/2).patch("bright",o,1,27,(c,l,h)=>{const d=a*(.87-.69*l),u=B*l;h.set(d*T(u),.034+l*.603+c*.009*z(l*E),d*z(u))},1,.7,(c,l)=>.4+.65*z(l*E))}function Ed(n,e){n.box(0,.238,0,.956,.46,.541,"timber",10249018),n.box(0,.046,0,1.05,.095,.617,"metal",rt),n.box(0,.456,0,1.041,.061,.629,"bronze",Oe),n.box(0,.484,0,.944,.05,.487,"dark"),n.box(0,.517,0,.833,.071,.419,"bright",Rd),n.box(0,.538,0,.585,.053,.371,"linen",8922916),n.box(0,.394,.331,.133,.181,.036,"bronze",Oe),n.ring(0,.414,.342,.048,.048,.015,"metal",rt,11,4);for(const o of[-1,1]){n.box(o*.417,.259,0,.069,.42,.604,"metal",rt);for(const a of[.106,.239,.379])n.ball(o*.415,a,.308,.016,.016,.012,"bronze",Oe,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let o=0;o<6;o++){const a=(o-2.5)*.303;s.box(0,-.119+.382*T(a),.382*z(a),1.034,.055,.118,"wood",13011798,$(a,0,0));for(const i of[-1,1])s.box(.417*i,-.118+.382*T(a),.382*z(a),.054,.079,.125,"metal",rt,$(a,0,0)),s.box(.506*i,.019+.169*T(a),.281*z(a),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Oe),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function Hd(n,e){const t=ae(e*391+78);for(let o=0;o<12;o++){const a=n.frame(0,.014,0,o*B/12),i=.23+.26*t(),r=.27*t();a.patch("plain",K(o%3===0?3245655:7250243,.73+t()*.4),4,6,(c,l,h)=>{h.set((c-.5)*.121*z(E*l),i*z(l*2.24),l*r+.017*z(c*E))},.091,.28,(c,l)=>.44+l*.81)}n.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=n.frame(0,.546,0,.54);for(let o=0;o<7;o++)s.frame(0,0,0,o*B/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,$(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function Gd(n,e){const t=ae(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const o=.34*t()-.17,a=.34*t()-.17,i=n.frame(o,-.039,a,$(.47*(t()-.5),s*2,.73*(t()-.5))),r=.18+t()*.37;i.loft([[-.043,.109],[.162,.142],[r,.074],[r+.074,.003]],"granite",K(3287346,.31+1.33*t()),6),i.ring(0,r-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function Od(n,e){const t=ae(e);for(let s=0;s<6;s++){const o=n.frame(t()*.41-.19,0,t()*.42-.2,$(t()-.44,0,t()-.63)),a=.119+t()*.249;o.loft([[-.079,.09],[a*.56,.13],[a,.098],[a+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),o.ring(0,a,0,.089,.093,.008,"bright",15767862,6,3)}}function Bd(n,e,t){switch(e.kind){case"eye":case"circle":Dd(n,e.kind==="eye");break;case"herb":Hd(n,t);break;case"ore":Od(n,t);break;case"seal":Gd(n,e.id);break;case"monument":case"tablet":{n.box(0,.122,0,1.78,.358,.92,"granite",11842982),n.box(0,.439,0,1.047,.321,.693,"slab",13026488),n.box(0,1.43,0,.981,1.762,.438,"slab",9013382),n.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),n.box(0,2.4,0,1.37,.26,.645,"granite",11512219),n.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)n.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Oe,$(0,0,.785));break}case"blade":{n.cyl(0,.226,0,.772,.41,"granite",12171953,8,.614),n.cyl(0,.421,0,.474,.26,"slab",7634291,8,.294),n.ring(0,.555,0,.288,.288,.021,"bright",Kn,21,4),Ec(n,0,.54,0,.08),n.box(-.037,.986,.014,.018,.91,.017,"bright",Kn,$(0,0,.08));break}case"ember":{n.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),n.box(.092,.216,0,.159,.151,.241,"metal",rt,.25),n.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class Vd{constructor(e,t){this.r=e,this.world=t;for(const[o,a]of ss.entries()){if(["person","well","rope","forge"].includes(a.kind))continue;const i=a.zone==="under"?t.cave:t.land,r=a.zone==="under"?t.under:t.surface,c=i.floor(a.x,a.z),l=y(a.x,c,a.z),h=new it(0),d=new it;a.kind==="chest"?Ed(h,d):Bd(h,a,o);const u=h.finish(e,r,a.name);u.position.copy(l),a.zone==="surface"&&["circle","eye"].includes(a.kind)&&u.quaternion.setFromUnitVectors(y(0,1,0),Y0(a.x,a.z)),u.rotateY(a.yaw);const f={q:a,body:u,pos:l};if(a.kind==="chest"&&(f.lid=d.finish(e,u,"匣盖"),f.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(a.kind)){const p=new it(0);k1(p,a.kind),f.fx=p.finish(e,u,"灵纹")}this.entries.push(f)}const s=new it(0);k1(s,"soul"),s.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=s.finish(e,e.root,"残魂")}r;world;entries=[];souls;update(e,t,s){const o=this.r.cam.position;for(const a of this.entries){const i=a.q,r=i.zone===this.world.zone&&oi(s,i)&&a.pos.distanceToSquared(o)<(i.kind==="herb"||i.kind==="ore"?1024:5776);a.body.visible=r,r&&(a.lid&&(a.lid.rotation.x=he(a.lid.rotation.x,s.opened.includes(i.id)?-1.834:0,7,t)),a.fx&&(a.fx.visible=i.kind!=="circle"||s.circles.includes(i.id),a.fx.position.y=(i.kind==="blade"?.573:.187)+(i.kind==="seal"?.553:.048)*(.5+.5*z(e*1.76+i.x)),a.fx.rotation.y=e*(i.kind==="seal"?-1.416:.338),i.kind==="seal"&&(a.fx.rotation.x=.34*T(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:a,z:i}=s.souls;this.souls.position.set(a,this.world.c.support(a,i)+.11+.063*z(e*2.66),i),this.souls.rotation.y=e*.88}}}class Ud{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const Fs=(n,e,t,s,o,a,i,r)=>({duration:n,hit:e,damage:t,poise:s,reach:o,arc:a,cost:i,drift:r}),eo={light:Fs(.529,.376,1,11,2.35,1.235,10,.475),reverse:Fs(.512,.394,1.04,14,2.47,1.4,11,.47),finish:Fs(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:Fs(.874,.564,1.97,35,2.77,.96,22,.932),lunge:Fs(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:Fs(.876,.413,2.24,31,3.59,E,19,.68),spell:Fs(.808,.476,2.09,22,13,.677,8,0),burst:Fs(1.41,.461,4.88,69,5.71,E,0,1.17),riposte:Fs(.952,.414,4.1,0,2.78,.81,0,.68)},ln=n=>Object.hasOwn(eo,n),As=(n,e)=>Ue(e.x-n.x,n.z-e.z),xt=(n,e)=>n.clone().add(y(0,e,0)),hn=(n,e,t)=>1-(1-j(n,e,t))**2,Wd={shade:64,duelist:93,watcher:235,boss:354},Nd={shade:46,duelist:64,watcher:86,boss:105},Qd={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},Yd={shade:14,duelist:18,watcher:24,boss:25};class Id{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new si(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(Wd[this.kind]*s),this.guard=0,this.maxGuard=Nd[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%B,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class Kd{constructor(e,t,s,o,a,i,r,c,l){this.r=e,this.hero=s,this.input=a,this.cam=i,this.prefs=c,this.e=l,this.s=r,this.c=o,this.all=vr.map((h,d)=>new Id(e,t,h,d))}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;buffer="";queue=0;runTime=0;strolling=!1;dodgeBuffer=0;guardBuffer=0;jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!pe(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=Bs(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.current=null,this.hero.movement.reset(),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68)}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=G(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=R(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=G(this.autoStow,e),this.hero.armed=!0}search(e,t=this.cam.yaw){let s=null,o=1/0;for(const a of this.all){if(!a.active||a.hp<=0||a.distance>e||W(a.pos.y-this.p.y)>3.4)continue;const i=W(Ke(As(this.p,a.pos)-t)),r=a.distance+_(5,i*2.7)-(a.aggro?1.8:0);r<o&&(o=r,s=a)}return s}set(e,t,s=0,o=0,a=0,i=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:a,lock:i},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=J(e,t)<.1,a=o?this.cam.yaw+E:Ue(e,-t),i=this.lock?As(this.p,this.lock.pos):o?this.cam.yaw:a,r=z(a-s.yaw);this.lead=W(r)>.27?Math.sign(r):-this.lead,s.movement.beginEvade(s.yaw,a,i,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",od,z(a),-T(a)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const a=e==="wheel"||e==="lunge",i=e==="spell"?kc(s):a?10:0;if(a&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<i){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const r=eo[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(r.cost))return;s.mp-=i,a&&(this.artCD=4.6*ia(s)),e==="spell"&&(this.spellCD=5.9*ia(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=e==="riposte"?o:this.lock||this.search(e==="spell"?13.6:r.reach+r.drift+1);let l=c?As(this.p,c.pos):this.cam.yaw;!c&&this.velocity.lengthSq()>.67&&e!=="spell"&&(l=this.hero.yaw);const h=c?_(r.drift,G(0,je(this.p,c.pos)-.938)):r.drift,d=y().copy(this.p);h>0&&this.c.move(d,z(l)*h,-T(l)*h);const u=R((d.x-this.p.x)*z(l)-(d.z-this.p.z)*T(l),0,h);this.hero.movement.beginCut(this.hero,u,l),this.set(e,r.duration,z(l),-T(l),t,c||null),this.current.advance=u,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(a||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":a?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=Pn(this.s);if(!Cn(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":so[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=wt(this.s))&&(!e.mp||this.s.mp>=Qt(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=eo[e];let a=0;for(const i of this.all){if(!i.active||i.hp<=0||W(i.pos.y-this.p.y)>2.62||e==="riposte"&&i!==t.lock)continue;const r=je(i.pos,this.p);if(r>o.reach+.14)continue;const c=As(this.p,i.pos);if(W(Ke(c-this.hero.yaw))>o.arc&&r>1||e==="spell"&&t.lock&&i!==t.lock&&je(t.lock.pos,i.pos)>2.36)continue;const l=e==="riposte"||Math.random()<vc(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(gr(s)*o.damage*h*$h(s,e)*(l?yc(s):1)*(i.boss?.94:1));this.hurtFoe(i,d,o.poise*(1+t.charge*.71)*An(s)*(e==="burst"&&s.element===0?1.15:1),l,e),a++,e==="spell"&&this.e.cue("crystal",xt(i.pos,1.17),1.5)}a>0&&(this.freeze=G(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=_(wt(s),s.hp+18+(s.school===6?Math.round(wt(s)*.1):0)),s.mp=_(Qt(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=_(Qt(s),s.mp+(s.element===1?6.5:4.8)*_(a,2)),s.school===6&&(s.hp=_(wt(s),s.hp+2*_(a,2)))),e!=="burst"&&this.spark(7.6*_(2,a))))}hurtFoe(e,t,s,o,a){e.hp=G(0,e.hp-t),e.guard=_(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(xt(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",xt(e.pos,1.26),o?1.54:1,e.a);const i=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(a==="riposte"?(e.guard=0,e.start("reel",.92)):i?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||a==="heavy")||a==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&a!=="riposte"){const r=a==="heavy"||a==="lunge"?.41:.138;this.c.move(e.pos,z(this.hero.yaw)*r,-T(this.hero.yaw)*r,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",xt(e.pos,1.25)),this.e.damage(xt(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),nt(this.s.cleared,e.id),this.e.damage(xt(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=eo[s],a=o.reach+(e.elite?.22:0),i=je(this.p,e.pos),r=W(this.p.y-e.pos.y);if(this.isDead||r>2.5||i>a||W(Ke(As(e.pos,this.p)-e.a.yaw))>o.arc+.13)return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(xt(this.p,1.86),"无隙","parry"));return}const c=this.guard&&W(Ke(As(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=G(2,Math.round(Yd[e.kind]*h*l*98/(98+xc(this.s))));if(c&&this.parry>0){e.guard=_(e.maxGuard,e.guard+G(25,o.poise*2.21)*An(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=_(Qt(this.s),this.s.mp+8),this.armor=G(0,this.armor-22),this.energy=_(Bs(this.s),this.energy+18),this.e.damage(xt(this.p,1.84),"卸势","parry"),this.e.cue("parry",xt(this.p,1.28)),this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=G(0,this.energy-12*l),this.fatigue=.71,d=Math.round(d*.234),this.e.cue("clash",xt(this.p,1.17))):this.e.cue("hurt",xt(this.p,1.11)),this.s.hp=G(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(xt(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=X0(this.s)||c&&this.energy<.5?(this.armor=X0(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43);const u=c?.135:.341;this.c.move(this.p,z(e.a.yaw)*u,-T(e.a.yaw)*u,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,a=e.distance=je(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(a>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=G(0,e.alert-t),e.cooldown-=t,o.hit=G(0,o.hit-t*6.4);const i=R(e.clock/G(.001,e.duration)),r=je(e.pos,e.spawn),c=As(e.pos,this.p),l=W(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=G(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=o.yaw,u="idle",f=0;if(o.steel=he(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",i),o.opacity=1-j(.67,1,i),o.speed=0,o.pose(t),i>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||a>28||r>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&a<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),e.boss?this.e.tip("山门 · 黑衣人","守住山门",!0):!pe(this.s,"combat")&&this.prefs.help&&(nt(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(xt(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=o.yaw,o.yaw=e.index*1.23%B+z(this.time*.41+e.index)*.39;break;case"return":{d=As(e.pos,e.spawn),o.yaw=ws(o.yaw,d,8.5,t),h=3.1,(r<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const g=e.seq%3===2,b=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=c,o.yaw=ws(o.yaw,c,8.65,t),e.wait=G(0,e.wait-t),a>(b?4.16:g?2.38:1.926)||l>1.66?h=Qd[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&W(Ke(o.yaw-c))<.495?(e.attack=b?"lunge":g?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(g?1.47:b?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",xt(e.pos,1.6),g?1.3:.75)):e.wait>.04&&(d=c+(a<1.57?E:E*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=ws(o.yaw,c,4.61,t),u=e.attack,f=(u==="heavy"?.268:.187)*i,o.steel=z(E*i*.61)*.89,i>=1&&e.start("attack",(e.attack==="heavy"?.924:e.attack==="lunge"?.724:.663)*(e.second?.81:1));break;case"attack":{const g=eo[e.attack];u=e.attack,f=P(u==="heavy"?.268:.187,1,i),d=o.yaw,i<.43&&a>1.04&&(h=e.attack==="lunge"?5.13:1.06),f>g.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),i>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":u="impact",f=i,i>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":u="break",f=i,i>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const p=e.state==="attack"?23:13;e.vx=he(e.vx,h*z(d),p,t),e.vz=he(e.vz,-h*T(d),p,t),J(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),a<.88&&l<1.58&&this.c.move(e.pos,-z(c)*(.879-a),T(c)*(.879-a),.325),o.speed=J(e.vx,e.vz),o.drive=T(d-o.yaw),o.side=z(d-o.yaw),o.action(u,f),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=R(t.time/t.duration);if(this.hero.action(t.kind,o),ln(t.kind)){const i=t.kind,r=eo[i],c=t.lock?je(t.lock.pos,this.p):99,l=Ue(t.x,-t.z);this.hero.yaw=t.startYaw+Ke(l-t.startYaw)*j(0,.147,o);const h=i==="heavy"||i==="finish"?.282:.086,d=h>.2?.66:.604,u=_(G(0,c-.938),t.advance*(hn(h,d,o)-hn(h,d,s))),f=G(1,Math.ceil(u/.155));for(let p=0;p<f;p++)this.c.move(this.p,t.x*u/f,t.z*u/f);this.hero.movement.shortenCut(this.hero,t.advance*hn(h,d,o)),o>=r.hit&&!t.hit&&(t.hit=!0,this.hitTest(i,t)),i==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const i=this.s,r=i.hp,c=Pn(i),l=lr[i.quick];if(!i[l])return;i[l]--,i.hp=_(wt(i),i.hp+Math.round(wt(i)*c.hp*Ln(i))),i.mp=_(Qt(i),i.mp+c.mp),this.spark(c.qi),this.e.damage(xt(this.p,1.69),i.hp>r?"+"+Math.round(i.hp-r):so[i.quick],"heal"),this.e.cue("drink",xt(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const i=Nn(o)-Nn(s),r=G(1,Math.ceil(i/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<r;c++)this.c.move(this.p,t.x*i/r,t.z*i/r);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const a=o>.811&&ln(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||a)&&(this.current=null,t.kind==="break"&&(this.armor=0),a&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e){const t=this.input,s=this.cam,o=this.hero,a=!o.airborne,i=z(s.yaw),r=T(s.yaw),c=t.moveX*r+t.moveZ*i,l=t.moveX*i-t.moveZ*r,h=J(c,l);o.intent=h>.07,this.runTime+=t.down("run")?e:0,t.hit("run")&&(this.runTime=0);const d=t.up("run")&&this.runTime<.19;if((t.hit("stroll")||d&&t.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),t.hit("guard")&&(this.guardBuffer=.132),t.hit("jump")&&(this.jumpBuffer=.135),(t.hit("roll")||d&&!t.gamepad)&&(this.dodgeBuffer=.162,this.evadeX=c,this.evadeZ=l),this.dodgeBuffer>0){const u=h>.1;this.roll(u?c:this.evadeX,u?l:this.evadeZ)}if(this.guardBuffer>0&&this.current&&ln(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,o.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(h>.12||this.queue>0||t.hit("attack")||this.guardBuffer>0||t.down("guard")||t.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,o.action("idle",0)),t.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),t.hit("target")){const u=this.lock;this.lock=this.lock?null:this.search(15.5),this.lock?this.e.cue("lock",this.lock.pos):u||s.reset(o.yaw,-.137)}this.lock&&(this.lock.hp<=0||this.lock.distance>19||!this.lock.active)&&(this.lock=null);for(const u of["attack","art","burst","spell","heal","heavy"])t.hit(u)&&(this.buffer=u,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(t.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const u=this.buffer;this.buffer="",this.queue=0,u==="attack"&&this.swing("light"),u==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),u==="spell"&&this.swing("spell"),u==="burst"&&this.swing("burst"),u==="heal"&&this.heal(),u==="heavy"&&(t.down("heavy")?(this.hero.movement.beginCut(o,0,o.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),o.action("heavy",j(0,.51,this.heavyTime)*.252),!t.down("heavy")||this.heavyTime>1.19)){const u=R(this.heavyTime/.9),f=o.phase;this.heavyTime=0,o.action("idle",0),this.swing("heavy",u),this.current&&this.current.kind==="heavy"&&(this.current.time=f*eo.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=6.99,o.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),o.speed=he(o.speed,0,21,e),this.motion(e);else{const u=this.c.water(this.p.x,this.p.z)>this.p.y+.136,f=h>.167&&(t.down("run")&&this.runTime>.179||t.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,p=(this.strolling||h<.53)&&!f,g=(this.heavyTime>0?1.2:this.guard?1.92:f?_a.sprint:p?_a.walk:_a.jog)*(u?.66:1),b=h>.015?_(1,h*(p?2.08:1.32))/h:0;f&&a&&(this.energy=G(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const m=o.airborne?3.55:h>.03?14.7:20;this.velocity.x=he(this.velocity.x,c*b*g,m,e),this.velocity.z=he(this.velocity.z,l*b*g,m,e);const v=this.lock||(this.guard||this.heavyTime>0?this.search(8.1):null),w=v?As(this.p,v.pos):this.guard||this.heavyTime>0?this.cam.yaw:h>.01?Ue(c,-l):o.yaw;o.yaw=ws(o.yaw,w,v?21:14,e);const k=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,o.airborne);const x=je(k,this.p);this.distance+=x,o.speed=he(o.speed,_(7.2,x/G(1e-4,e)),18,e);const S=Ue(this.velocity.x,-this.velocity.z)-o.yaw;o.drive=T(S),o.side=z(S)}if(o.airborne){this.fall-=18.41*e,this.p.y+=this.fall*e;const u=this.c.support(this.p.x,this.p.z);if(this.p.y<=u){this.p.y=u,o.airborne=!1;const f=this.lastGround.y-u;if(f>5.7)if(f>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const p=_(this.s.hp-1,Math.round((f-5.2)*8));this.s.hp-=G(0,p),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}o.fallSpeed=this.fall,o.guard=this.guard?1:0,o.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=G(0,this.freeze-e),this.slow=G(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=G(0,this.queue-s),this.guardBuffer=G(0,this.guardBuffer-s),this.jumpBuffer=G(0,this.jumpBuffer-s),this.dodgeBuffer=G(0,this.dodgeBuffer-s),this.tired=G(0,this.tired-s),this.grace=G(0,this.grace-s),this.comboGap=G(0,this.comboGap-s),this.fatigue=G(0,this.fatigue-s),this.parry=G(0,this.parry-s),this.artCD=G(0,this.artCD-s),this.spellCD=G(0,this.spellCD-s),this.drinkCD=G(0,this.drinkCD-s),this.latest=G(0,this.latest-s),this.autoStow=G(0,this.autoStow-s),this.tipTimeout=G(0,this.tipTimeout-e),this.damage=G(0,this.damage-e*1.18),this.idleJump=G(0,this.idleJump-s),t.hit=G(0,t.hit-s*5),t.steel=he(t.steel,(this.s.weapon==="river"?.21:0)+R(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const a of this.all)a.active&&a.spec.zone===this.zone&&(a.distance=je(this.p,a.pos),a.aggro&&a.hp>0&&(this.threatened=!0));this.isDead?this.motion(s):this.move(s);for(const a of this.all)this.think(a,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=_(Bs(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=G(0,this.armor-s*18)),this.s.mp=_(Qt(this.s),this.s.mp+s*(this.threatened?.63:1.97)),t.pose(s);const o=t.movement.contact();if(o&&!t.airborne){const a=t.socket(o==="R"?"footR":"footL",y(0,-.096,-.047)),i=this.c.water(a.x,a.z)>a.y+.043;this.e.cue(i?"splash":"step",a,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const z1={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},S1={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function qt(n){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(S1[n]||z1[n]||z1.ring)+'" '+(S1[n]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const n0={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},pt=(n,e)=>e?(n%e+e)%e:0,fs=n=>n?" paper":"",ye=(n,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+n+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",It=n=>'<div class="gold-line">'+n+"</div>",_0=(n,e="")=>'<section class="lacquer '+e+'">'+n+"</section>",r0=(n,e)=>n.toFixed(e).replace(/\.0+$/,""),wl=(n,e)=>"<kbd>"+n+"</kbd>"+e;function zs(n,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+n%4*100/3+"% "+Math.floor(n/4)*100/3+'%"></i>'}const M1={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},hs=n=>M1[n]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+M1[n]+'"/></svg>':qt(n),j1={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},kl=n=>n in j1?zs(j1[n],"bronzes"):hs(n),Ma=n=>zs(n,"marks"),zl=n=>ye("goArts",'<span class="coin">'+bc(n)+"</span><small>可用技能点</small>","talents-left");function Xd(n,e,t,s){const o=Object.keys(n0).map((i,r)=>ye("tab-"+i,n0[i],"folio-tab"+fs(i===e),!t||i===e)).join(""),a=(i,r,c)=>'<span title="'+r+'" aria-label="'+r+" "+c+'">'+kl(i)+c+"</span>";return'<header class="folio-nav"><div>'+ye("prev",s?"LB":"[","turn",!t,"上一页")+o+ye("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+a("spirit","修为",n.xp)+a("ingot","铜钱",n.copper)+a("stone","灵晶",n.crystals)+a("circle","精魄",n.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+n0[e]+"</div>"}function Xn(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(n,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function Sl(n,e,t){let s="";for(let o=0;o<8;o++){const a=(o+.1)*Math.PI/4;let i="M"+n+" "+e;for(let r=1;r<=13;r++){const c=Math.sin(r*221+o*379)*9;i+="L"+(n+Math.cos(a)*t*r/13+c)+" "+(e+Math.sin(a)*t*r/13+Math.sin(c)*6)}s+='<path d="'+i+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const ne=(n,e=document)=>e.querySelector(n),At=(n,e)=>{n.hidden===e&&(n.hidden=!e)},is=(n,e)=>{n.textContent!==e&&(n.textContent=e)};function wo(n,e){const t=ne("#"+n),s=R(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const q1={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},yr=n=>n in q1?Ma(q1[n]):qt(n),ko=(n,e,t,s="")=>'<button data-key="'+n+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+yr(e)+"</span></button>",Zs=(n,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+n+'"><span>'+yr(e)+"</span></button>",$d=()=>'<div class="badge-zone"><span id="area-name">村心广场</span><span id="seal-name">石井村</span></div>',_d=()=>`
 <div id="hud" class="hud">
  ${$d()}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${Zs("heal","heal","饮药 · T","top")}
    ${Zs("pack","pack","行囊 · B","west")}
    ${Zs("map","map","舆图 · M","east")}
    ${Zs("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${Zs("spell","spell","流泉诀 · Z","top")}
    ${Zs("heavy","heavy","重击 · K","west")}
    ${Zs("guard","guard","卸势或防御 · Q","east")}
    ${Zs("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${qt("flame")+qt("spring")+qt("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${ko("art","art","剑技 · F","round skill")}
    ${ko("draw","sword","收剑或拔剑 · V","round")}
    ${ko("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${ko("jump","jump","跳跃 · 空格","round aux-jump")}
     ${ko("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${yr("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${qt("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${ko("pause","menu","暂歇 · Esc")} ${ko("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${qt("circle")}<span>已存档</span></div>
 </div>`,Zd=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class Jd{constructor(e,t,s,o,a){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=a,ne("#app").insertAdjacentHTML("beforeend",_d()),this.root=ne("#hud");const i=s.all.length;ne("#enemy-ui").innerHTML=Zd().repeat(i),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const r of this.keyStates)t.bindButton(r,r.dataset.key);t.joystick(ne("#walkpad"),ne("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),a.onTip=r=>this.tip(r),a.onImpact=r=>this.impact(r)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;lastPlace="";lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;siteName="村心广场";touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.lastPlace=this.lastGoal="",ne("#impact-ui").replaceChildren(),ne("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,ne("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle,o=this.vista||(s.zone==="under"?"地下暗河":Po(s.p.x,s.p.z).name);if(this.lastPlace!==o){this.lastPlace=this.siteName=o;const a=ne("#area-name");a.textContent=o;const i=ne(".badge-zone");i.style.setProperty("--chars",String(o.length)),i.classList.remove("move-in"),i.offsetWidth,i.classList.add("move-in"),ne("#seal-name").textContent=s.zone==="under"?"井下":"石井村"}if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const a=Gs(e),i=e.pin?"前往标记处":a.goal,r=ne(".quest-tag");At(r,(this.prefs.tracking||this.guideTime>0)&&!!i&&!s.pending?.elite),i!==this.lastGoal&&(this.lastGoal=i,ne("#quest-goal").textContent=i);const c=pa(e);is(ne("small",r),c&&this.guideTime>0?Math.round(je(s.p,c))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=G(t.hp,he(this.lastHP,t.hp,3.2,e)),wo("life",t.hp/wt(t)),wo("old-life",this.lastHP/wt(t)),wo("mana",t.mp/Qt(t)),wo("energy",s.energy/Bs(t)),wo("armor",s.armor/X0(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/wt(t)<.29),this.root.classList.toggle("empty",!Cn(t)),At(ne("#player-poise"),s.armor>0),At(ne("#breath"),s.energy<Bs(t)-.1||o);const a=t.charge>=99.9,i=ne("#ultimate");i.classList.toggle("full",a),At(i,o||a),i.style.setProperty("--stock",t.charge*3.6+"deg");const r=ne("#stats");is(r,o?Math.ceil(t.hp)+" / "+wt(t):""),is(ne("#doses"),""+Cn(t));const c=(u,f)=>{const p=ne(u);p.classList.toggle("cooling",f>.08),p.setAttribute("data-time",f>0?f.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const u=this.keyStates.find(f=>f.dataset.key===d[l]);u&&(u.getAnimations().filter(f=>f.id==="ink-impact").forEach(f=>f.cancel()),u.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",R(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),ne("[data-key=guard]").classList.toggle("blocking",s.guard),ne("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),ne(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return W(o.x)>1+s||W(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const a=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){At(a,!1);continue}o.elite&&o.aggro&&(t=o);const i=o.pos.clone();i.y+=o.elite?2.37:2.16,At(a,this.anchor(a,i)),a.classList.toggle("locked",e.lock===o);const r=o.state==="wind"||o.state==="attack"&&!o.hit;if(a.classList.toggle("red",r),r){const c=o.attack==="heavy"?.268:.187,l=(eo[o.attack].hit-c)/(1-c),h=o.state==="wind"?o.duration-o.clock+l*(o.attack==="heavy"?.924:o.attack==="lunge"?.724:.663)*(o.second?.81:1):o.duration*l-o.clock,d=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);a.classList.toggle("imminent",h<d),a.style.setProperty("--tell",String(R(h/.64).toFixed(3)))}a.classList.toggle("exposed",o.state==="exposed"),is(ne("div",a),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),ne("b",a).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),ne("em",a).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),At(ne("b",a),!o.elite||!o.aggro),At(ne("em",a),!o.elite||!o.aggro)}At(ne("#boss-hp"),!!t),t&&(is(ne("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),wo("boss-v",t.hp/t.maxHp),wo("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,At(ne("#saving"),this.saveTime>0);const t=ne("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",is(ne("b",t),s.text),is(ne("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(R(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const a=o.at.clone();a.y+=o.t*.846,At(o.el,this.anchor(o.el,a)),o.el.style.opacity=String(R((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*z(_(1,o.t*5.1)*E))+")"}}prompt(e){const t=ne("#interact"),s=e?.label||"";At(t,!!s),this.lastLabel!==s&&(is(ne("span",t),s),is(ne("b",t),this.i.touch?"触":this.i.gamepad?"Y":"E"),this.lastLabel=s)}guidance(e){const t=this.battle,s=ne("#route-arrow"),o=pa(e),a=!!o&&je(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(At(s,a),!a||!o)return;const i=o.x,r=o.z,c=t.c.support(i,r)+2.23,l=Ke(Ue(i-t.p.x,t.p.z-r)-t.cam.yaw),h=y(i,c,r).project(this.r.cam),d=h.z>1||W(h.x)>.85||W(h.y)>.77;s.classList.toggle("clipped",d);const u=h.z>1?Math.sign(l)*.84:R(h.x,-.84,.84),f=h.z>1?.16:R(h.y,-.55,.74);s.style.left=50+u*50+"%",s.style.top=50-f*50+"%",ne("b",s).style.transform=d?"rotate("+l+"rad)":"",is(ne("span",s),Math.round(je(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,a=e==="play"&&!this.hidden;if(At(this.root,a),!a)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let i="";this.prefs.help&&!this.i.touch&&!this.i.gamepad&&!s&&(this.battle.threatened&&this.uxTime<119?i="左键  出剑　·　右键  卸势　·　F  剑技　·　轻按 Shift  闪避":this.uxTime<11?i="WASD  移动　·　2  慢走　·　Shift  疾跑 / 闪避　·　E  互动":this.uxTime<18&&(i="M  舆图　·　G  灵光指引　·　Esc  暂歇")),i!==this.lastHelp&&(is(ne("#hint"),i),this.lastHelp=i)}}const tt=(n,...e)=>({who:n,lines:e,options:[]}),Zt="林铁匠",Jt="林洛",Pi="姜婆婆",Ko="阿芷",dn="顾山",Ri="白衣客";function eu(n,e){if(n==="father"){if(e.chapter===0){const s=tt(n,[Zt,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。"],[Jt,"这是……我爹的字？"],[Zt,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。"],[Zt,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。"],[Jt,"我去找他们。"],[Zt,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。"],[Zt,"炉子我替你看着。天黑之前，回来吃饭。"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=tt(n,[Zt,"已经平息了"+["零","一","两","三"][ua(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=tt(n,[Jt,"都醒了。可每净一处，剑上便多一道裂纹。"],[Zt,"把剑给我。你小时候总问，这炉子为什么从不熄火。"],[Zt,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。"],[Jt,"爹，您听见了吗？山门那边有人在叫我的名字。"],[Zt,"……拿好剑。那人穿的黑袍，和十年前一模一样。"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=tt(n,[Zt,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(n==="aunt"){if(pe(e,"salve"))return tt(n,[Pi,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。"]);if(e.herbs>=3){const s=tt(n,[Pi,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=tt(n,[Pi,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。"],[Pi,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(n==="seller"){if(pe(e,"letterDone"))return tt(n,[Ko,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。"]);if(pe(e,"answer")){const s=tt(n,[Ko,"他回信了？这人，连字也不肯多写两个。"],[Ko,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=pe(e,"letter")?tt(n,[Ko,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):tt(n,[Ko,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。"],[Ko,"信里夹了一朵桂花。他说山上再好，也没有桂花香。"]);return t.options=[[pe(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(n==="hunter"){if(pe(e,"letter")&&!pe(e,"answer")){const t=tt(n,[dn,"花都压扁了，倒还很香。她是不是又催我回去？"],[Jt,"只说这几天村里不太平，叫你当心。"],[dn,"我得守着这条路。替我回一句，等雾一散就到家。"]);return t.options=[["收好回信","deliver"]],t}return tt(n,[dn,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。"])}if(n==="guide"){if(e.chapter===4){const t=tt(n,[Ri,"他挡下了那一剑。剑尖离你心口，只剩半寸。"],[Jt,"我明明已经打倒那个人了……为什么还有第二把剑？"],[Ri,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。"],[Ri,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。"],[Jt,"我想先回家一趟。炉子还没熄。"]);return t.options=[["收下铁片","accept"]],t}return tt(n,[Ri,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return n==="memory"?tt(n,[Jt,"小时候我怕黑，您就让我听着打铁声睡。"],[Jt,"您说炉子响一声，就离天亮近一点。"],[Jt,"爹，我回来了。"]):n==="record"?tt(n,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):n==="gate"?tt(n,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):n==="ashes"?tt("ashes",["黑衣人","你以为……只有一把剑？"],[Jt,"爹！"],[Zt,"别回头。剑……握稳了。"],[Zt,"炉边的饭，记得趁热吃。"]):tt(n,[Jt,"山外起风了。"])}const tu=`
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
}`,su=`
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
}`,ou=gt+`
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
}`;function iu(n){const e=new Ws(1,1,168,10),t={value:0},s={value:0},o={value:y()},a=h=>{const d=new Ps;for(let u=0;u<3;u++){const f=new Dt(e,new qe({side:ot,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:t,uSkill:s,uEnd:o,uBand:{value:u}},vertexShader:h?su:tu,fragmentShader:ou}));f.frustumCulled=!1,f.renderOrder=14,d.add(f)}return d.visible=!1,n.r.effects.add(d),d},i=a(!1),r=a(!0);let c=!1;const l=y();return()=>{const h=n.actor,d=h.phase,u=h.mood,f=u==="burst"||u==="wheel";if(i.visible=f&&d>.238&&d<.948,r.visible=u==="spell"&&d>.167&&d<.608,i.visible&&(i.position.copy(h.pos),i.position.y+=1.037,i.rotation.y=-h.yaw,t.value=R((d-.238)/.71),s.value=u==="burst"?1:0),!r.visible){c=!1;return}const p=n.battle.current?.lock;c||(l.copy(h.socket("handL")),c=!0,o.value.set(12.81*z(h.yaw),.231,-12.81*T(h.yaw))),r.position.copy(l),p&&(o.value.subVectors(p.pos,l),o.value.y+=1.173),t.value=R((d-.167)/.441),s.value=2}}const bs=()=>new Ie,H0={transparent:!0,depthTest:!0,depthWrite:!1,blending:Ul,side:ot,forceSinglePass:!0};function au(n,e){const t=new Ws(1,1,90,8),s=new qe({...H0,uniforms:e,vertexShader:`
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
    }`}),o=new Oo(t,s,5);return o.frustumCulled=!1,n.add(o),o}function nu(n,e){const t=new Ws(1,1,72,4),s=new qe({...H0,uniforms:e,vertexShader:`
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
   }`}),o=new Oo(t,s,33);return o.visible=!1,o.frustumCulled=!1,n.add(o),o}function Ml(n,e=!1){const s=e?12:14,o=121*s*2,a=new us,i=new xs(new Float32Array(3*o),3),r=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),u=new Float64Array(s);for(let O=0;O<121;O++){const Y=O/120;h[O]=.56+.74*j(.025,.4,Y),d[O]=j(.02,.094,Y)}for(let O=0;O<s;O++)for(let Y=0;Y<121;Y++){const se=Math.sin(Y/120*6.1+O);l[O*121+Y]=.24+.53*se*se;const Z=(O*121+Y)*2;r.push(-1,Y/120,O,1,Y/120,O),Y>0&&c.push(Z-2,Z-1,Z,Z,Z-1,Z+1)}a.setAttribute("position",i),a.setAttribute("strip",new ro(r,3)),a.setIndex(c);const f={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new Ie(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},p=au(n,f),g=nu(n,f),b=new Dt(a,new qe({...H0,uniforms:f,...e?{defines:{CELADON:1},blending:Vl,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));b.frustumCulled=!1,n.add(b);const m=new Dt(new Ws(1,1),new qe({...H0,uniforms:f,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));m.frustumCulled=!1,n.add(m);const v=new us,w=e?23:64,k=new xs(new Float32Array(w*3),3),x=new xs(new Float32Array(w),1);v.setAttribute("position",k),v.setAttribute("size",x);const S=new Wl(v,new qe({...H0,uniforms:f,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));S.frustumCulled=!1,n.add(S);const M=[],q=bs(),F=bs(),C=bs(),L=bs(),A=bs(),D=bs(),H=bs(),V=bs(),Q=bs(),I=Array.from({length:w},(O,Y)=>[Y*.61803%1,Math.sin(Y*124.25),Math.sin(Y*85.2+.7),Math.sin(Y*87.48)]),N=Array.from({length:121},bs);return function(O,Y,se,Z=0,ie=0,de=0,we=0,ue=!1,te){const oe=we>.002,Re=(1-j(.022,.386,Z))*we,Fe=j(.023,.727,Z);if(f.form.value=de,g.visible=oe&&f.form.value>.007&&f.form.value<.993,g.visible&&(g.position.copy(Y.position),g.quaternion.copy(Y.quaternion)),p.visible=oe&&Re>.015,b.visible=oe&&Z>.008,S.visible=oe&&Z>.32,m.visible=!1,p.visible&&(p.position.copy(Y.position),f.still.value=Re),f.clock.value=O,f.speed.value=.55*ie+.45*Z,!oe){M.length=0;return}if(e||f.tint.value.set(ue?1.35:.036,ue?.58:.759,ue?.08:1.482),!b.visible){M.length=0;return}const Ae=Y.quaternion;q.set(1,0,0).applyQuaternion(Ae),F.set(0,1,0).applyQuaternion(Ae),C.set(0,0,1).applyQuaternion(Ae),te?L.copy(te):L.copy(Y.position).addScaledVector(C,.827-.097*Fe).addScaledVector(F,-.017+.036*Fe);const fe=se.position.distanceTo(Y.position),ge=te?0:j(13,54,fe),Te=(.53*Z+.14*ie+.191*Fe+.247)*we;for(f.strength.value=Te,f.amp.value=e?.861:1,Fe>.58&&ge>.02&&Te>.005&&(m.visible=!0,m.position.copy(Y.position).addScaledVector(F,.04).addScaledVector(C,.13),m.scale.setScalar((1.4+Math.min(8,fe*.097))*ge),m.quaternion.copy(se.quaternion)),M.length&&M[0].p.distanceToSquared(L)>49&&(M.length=0),!M.length||M[0].t<O-1e-5?M.unshift({t:O,p:L.clone()}):M[0].p.copy(L);M.length>2&&M[M.length-2].t<O-.725;)M.pop();let U=0;for(let ce=2;ce<s;ce++)u[ce]=ce*2.39996-O*(1.9+ce*.088);for(let ce=0;ce<121;ce++){const ke=ce/120,De=ke*(.372+.628*ke),ze=O-De*(te?.195:.215+.148*Fe+.216*ie);for(;U+2<M.length&&M[U+1].t>ze;)U++;const me=M[U],ve=M[U+1]||me,X=te?.23:1;N[ce].lerpVectors(me.p,ve.p,R((me.t-ze)/Math.max(me.t-ve.t,.001))).addScaledVector(C,te?ke*.164:ke*(1.96+1.35*Fe)),N[ce].addScaledVector(q,X*.088*ke*Math.sin(O*4.41-9*ke)),N[ce].y+=X*.124*ke*Math.sin(O*4.7-11*ke)}for(let ce=0;ce<121;ce++){const ke=ce/120;Q.subVectors(N[Math.min(120,ce+1)],N[Math.max(0,ce-1)]).normalize(),D.subVectors(se.position,N[ce]),V.crossVectors(Q,D).normalize(),ce===0&&V.lengthSq()<.3&&V.copy(q),ce!==0&&V.dot(H)<0&&V.negate(),H.copy(V);const De=f.speed.value*j(0,.051,ke),ze=(te?.264:1)*(.065+.081*Fe+.063*Z+.035*ie)*(1+ke*.96+ge*1.43)*(1+.109*De*Math.sin(52*ke-10*O));for(let me=0;me<s;me++){const ve=me*121+ce,X=ve*2;if(A.copy(N[ce]),me>=2){const Ce=u[me]+ke*(6.88+me*.913)+Math.sin(ke*12-O*4+me)*.34,ct=.73*Math.sin(21*ke-O*6+me*1.321)+.26*Math.sin(15*ke-O*3.1+me*7),Se=ze*(.64+.118*me)*l[ve]*(h[ce]+De*d[ce]*(.71+.49*ct)),$t=Ce+De*(1.54*ct+.053*me+3.76*ke);A.addScaledVector(q,Se*Math.sin($t)).addScaledVector(F,Se*Math.cos($t))}const le=me===0?ze*2.29:me===1?ze*(.508-.187*De):me<4?ze*(.612-.19*De):(me>9?ze*(.067+.114*De):(.008+.0135*Z+.014*De)*(te?.32:1))*(1-ke*.61);i.setXYZ(X,A.x-le*V.x,A.y-le*V.y,A.z-le*V.z),i.setXYZ(X+1,A.x+le*V.x,A.y+le*V.y,A.z+le*V.z)}}if(S.visible)for(let ce=0;ce<w;ce++){const[ke,De,ze,me]=I[ce],ve=(ke+O*(.7+Z*.39+me*.21))%1,X=ve*120,le=X|0;A.lerpVectors(N[le],N[le+1],X-le);const Ce=(te?.23:1)*(.44+.58*Z+.46*ie)*(.15+ve*1.85);A.addScaledVector(q,De*Ce).addScaledVector(F,ze*Ce+(te?.096:.33)*ve),k.setXYZ(ce,A.x,A.y,A.z),x.setX(ce,(te?.49:1)*(.108+.078*me+.136*Z)*Math.sin(ve*Math.PI)*(.76+.48*Math.sin(ce+O*11)))}i.needsUpdate=k.needsUpdate=x.needsUpdate=!0}}function ru(){const n=[],e=[];for(let s=0;s<=6;s++){const o=s/6;for(let a=-2;a<=2;a++){const i=a*.5,r=i*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*i**4-.067*o**12*(1-Math.abs(i))**4;n.push(c,.179*i*i*(.38+.62*o)+.059*Math.sin(o*5.92+i)-.092*Math.sin(o*3.14),r);const l=n.length/3-1;s&&a>-2&&e.push(l-6,l-1,l,l-6,l,l-5)}}const t=new us;return t.setAttribute("position",new ro(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function cu(){const n=[0,.015,0],e=[];for(let o=0;o<=20;o++){const a=o===20?0:o,i=a<19?(a-9)*.243:E,r=.53*(a===19?.17:a%4===1?1-W(a-9)*.04:a%2===0?.64-W(a-9)*.032:.256),c=T(i)*r,l=z(i)*r;n.push(c,W(l)*.126+c*.033,l),o&&e.push(0,o,o+1)}const t=n.length/3;n.push(.1,.011,0,-.496,.043,-.014,-.45,.046,.013),e.push(t,t+1,t+2);const s=new us;return s.setAttribute("position",new ro(n,3)),s.setIndex(e),s.computeVertexNormals(),s}const lu=`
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
`,hu=gt+Ns+`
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
`;function zo(n,e){const t=n*n+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-G(0,be((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:Ac(n,e)+.009}const du=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],uu=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function fu(n){const e=ae(6732),t=[],s=[],{r:o}=n,a=new qe({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:lu,fragmentShader:hu,side:ot,vertexColors:!1}),i=[ru(),cu()],r=x=>{const{x:S,z:M}=x,q=zo(S,M),F=Ne(S,M);x.liquid=F>q,x.fall=x.liquid?F:q+.003+.008*x.seed,x.liquid?x.pitch=x.roll=0:(x.pitch=Math.atan2(zo(S+.047,M)-zo(S-.047,M),.094),x.roll=Math.atan2(zo(S,M-.047)-zo(S,M+.047),.094)),x.y=x.fall,x.dy=x.dx=x.dz=0,x.air=!1,x.vortex=0,x.spin=0,x.rest=0,x.age=0},c=(x,S)=>{x.x=x.homeX,x.z=x.homeZ,x.air=!0,x.age=x.rest=0,x.y=S+.9+3.1*e(),x.dx=.13+e()*.5,x.dz=e()*.46-.31,x.dy=-.43-e()*.613,x.pitch=e()*E,x.roll=e()*E,x.spin=e()*4+2.8,x.vortex=0};function l(x,S,M,q,F,C=!1,L=!1){const A=[],D=re(x,S),H=i[C?1:0],V=new J0;V.setIndex(H.index);for(const Z of["position","normal"])V.setAttribute(Z,H.getAttribute(Z));const Q=new Nl(new Float32Array(M*8),8);Q.setUsage(Ms),V.setAttribute("atSize",new Mr(Q,4,0)),V.setAttribute("spin",new Mr(Q,4,4));const I=new Vs(new Float32Array(M*4),4);V.setAttribute("ink",I);const N=new Dt(V,a);N.name=C?"红枫 · 落叶":"桃花 · 落英",N.renderOrder=3,N.frustumCulled=!1,N.visible=!1,o.effects.add(N);const O=C?du:uu,Y=new Kt,se=D+F;for(let Z=0;Z<M;Z++){const ie=e()*B,de=!L&&Z%12===1,we=(de?.31+e()*.37:.073+e()**.83)*q,ue=x+we*T(ie)+(C?-.81:0),te=S+we*z(ie);if(ue**2+te**2<1.55**2||C&&(ue>10||te<-6.3)||!de&&ts(ue,te)>1.37)continue;const oe=e(),Re={x:ue,z:te,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*B,roll:0,pitch:0,size:(C?.076:.041)*(1+oe),seed:oe,homeX:ue,homeZ:te,age:0,rest:0,sky:de,air:!1};r(Re),de&&(c(Re,se),Re.y=P(Re.fall,Re.y,e())),Y.set(O[be(e()*O.length)]).multiplyScalar((.74+e()*.54)*(C?.871:1.19)),I.setXYZW(A.length,Y.r,Y.g,Y.b,e()),A.push(Re)}V.instanceCount=A.length,t.push({x,y:se,z:S,leaves:A,mesh:N,data:Q})}l(u0.x,u0.z,1640,7.93,3.38,!0),l(t0.x,t0.z,2140,10.72,3.21);for(const[x,S,M]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])l(x,S,Math.round(52*M),M,M*.4);for(const[x,S]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])l(x,S,324,7.4,0,!1,!0);const h=y(),d=y(),u=y(),f=y();let p=-1,g=0,b=0;function m({name:x,at:S,power:M,actor:q}){if(n.zone!=="surface")return;const F=q||n.actor,C=x==="step"||x==="jump"||x==="land"||x==="splash",L=x==="dodge",A=x==="swing"||x==="strong"||x==="skill"||x==="burst"||x==="spell"||x==="parry";if(!C&&!L&&!A)return;const D=C?x==="step"?.49:.96:L?1.67:x==="swing"?1.92:x==="strong"?2.48:3.98,H=C?x==="step"?.81*M:1.14:L?2.1:x==="swing"?1.55:x==="strong"?2.23:2.91,V=F.mood==="reverse"||F.mood==="finish"?-1:1;s.push({x:S.x,y:S.y,z:S.z,vx:z(F.yaw),vz:-T(F.yaw),radius:D,power:H,side:V*(A?1.72:L?1.37:.24)})}function v(x,S,M,q,F){q<=.058||(x.air=!0,x.vortex=G(x.vortex,.84*q),x.dx+=S*q,x.dz+=M*q,x.dy=_(4.82,G(x.dy,.35)+q*(1.32+x.seed*.94)),x.spin=_(21,x.spin+q*(6.75+x.seed*5.9)),x.sign=F<0?-1:1,x.age=0)}function w(x,S,M,q,F){const C=x.seed;x.age+=M;const L=x.theta;if(x.vortex>.006){const O=x.vortex*M*(4.33+C*7.91),Y=z(x.age*12+C*B);x.dx+=O*(T(L)*.37-x.sign*z(L)*Y),x.dz+=O*(z(L)*.37+x.sign*T(L)*Y),x.dy+=O*(.46+Y*.53),x.vortex*=Math.exp(-5.67*M)}const A=z(S*1.46+x.z*.25+x.x*.57)+.37*T(S*3.1+x.z*.73-.23*x.x),D=T(S*5.21+C*B+x.pitch*.32),H=M*(1.91+1.33*C),V=.33+1.12*F+.34*A;x.dx+=H*(V+.45*D-x.dx),x.dz+=H*(.24*A-.17+.73*z(S*3.9+x.x*1.5)-x.dz);const Q=x.dy>0?4.36+.97*C:3.47+2.41*C;if(x.dy-=M*(Q+x.dy*(x.dy>0?.76:4.81+1.79*D)),x.theta+=M*x.spin*x.sign,x.spin+=M*(2.07+2.17*C-x.spin)*1.78,x.pitch+=M*(1.99+D*1.166+C*1.06+x.vortex)*x.sign,x.roll+=M*(1.24+A+z(x.age*6.19)),x.x+=x.dx*M,x.y+=x.dy*M,x.z+=x.dz*M,x.y>x.fall+.28&&x.age<.54)return;const I=zo(x.x,x.z),N=Ne(x.x,x.z);x.fall=G(I,N),x.y<=x.fall+.009&&x.dy<=0?((x.y<x.fall-.28||J(x.x-x.homeX,x.z-x.homeZ)>13)&&(x.x=x.homeX,x.z=x.homeZ),r(x)):x.age>14&&(x.x=x.homeX,x.z=x.homeZ,r(x))}function k(x){const S=n.actor,M=S.pos,q=n.r.cam.position,F=n.time,C=o.air.active,L=n.zone==="surface",A=x<=1e-4||p<0,D=A?0:x;p=F;const H=S.tip(-1.18,d),V=S.mood,Q=S.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(V),I=!A&&Q?_(22,h.distanceTo(H)/x):0;!A&&u.distanceToSquared(M)<1.21?f.subVectors(M,u).multiplyScalar(1/x):f.setScalar(0);const N=_(16,f.length()),O=f.x/(N||1),Y=f.z/(N||1),se=V==="dodge"||V==="lunge"?1.53:.74,Z=R(1-C.wet*.46-C.frost*.81);g=b=0;for(const ie of t){const{mesh:de,leaves:we,x:ue,z:te,y:oe,data:Re}=ie,Fe=J(ue-q.x,te-q.z);if(de.visible=L&&Fe<44&&W(oe-q.y)<32,!de.visible)continue;const Ae=o.quality===0?.51:o.quality===1?.81:1,fe=de.geometry.instanceCount=be(we.length*Ae*j(44,23,Fe)),ge=Re.array;for(let Te=0;Te<fe;Te++){const U=we[Te],ce=U.x-M.x,ke=U.z-M.z,De=ce*ce+ke*ke,ze=U.y-M.y;if(D){for(const X of s){const le=U.x-X.x,Ce=U.z-X.z,ct=le*le+Ce*Ce;if(ct>=X.radius**2||W(U.y-X.y)>(X.radius<1?.46:1.74))continue;const Se=Math.sqrt(ct)+.043,$t=X.power*j(1,.04,Se/X.radius)*(.48+U.seed*.72),ps=X.side*R(1-Se/X.radius,.42,1);v(U,(le-Ce*ps)/Se+X.vx*.69,(Ce+le*ps)/Se+X.vz*.69,$t*Z,ps)}if(De<9&&W(ze)<2.31){if(I>3.42){const X=ta(U.x,U.z,h.x,h.z,H.x,H.z),le=U.x-P(h.x,H.x,X),Ce=U.z-P(h.z,H.z,X),ct=J(le,Ce,(U.y-P(h.y,H.y,X))*.623);if(ct<1.63){const Se=j(1.63,.03,ct)*I*D*2.21*Z;v(U,le*.41+(H.x-h.x)*3.4,Ce*.41+(H.z-h.z)*3.4,Se,V==="reverse"?-1:1)}}if(N>.91&&W(ze)<se&&De<se*se){const le=Y*ce-O*ke<0?-1:1,Ce=D*j(se,0,Math.sqrt(De))*N*(1.28+se*.63)*Z;v(U,O+le*Y*2.1,Y-le*O*2.1,Ce,le)}}if(U.air)w(U,F,D,oe,C.wind);else if(U.liquid){U.rest+=D;const X=U.x,le=U.z;U.x+=D*(.083+.143*z(F+U.seed*4)),U.z+=D*(.214+.49*U.seed);const Ce=Ne(U.x,U.z);Ce<zo(U.x,U.z)||W(Ce-U.fall)>.6?(U.x=X,U.z=le,r(U),U.liquid=!1):(U.fall=Ce,U.y=Ce+.032+.02*z(U.z*2.61+U.x*1.77-F*2.37),U.theta+=D*.43),U.rest>19&&(U.x=U.homeX,U.z=U.homeZ,r(U))}else U.sky&&(U.rest+=D,U.rest>2.1+7.3*U.seed&&c(U,oe))}U.air&&b++;const me=Te*8;let ve=U.size;U.sky&&(ve*=U.air?j(0,.21,U.age):1-j(1.17+7.3*U.seed,2.1+7.3*U.seed,U.rest)),!U.air&&C.frost>.35&&(ve*=1-j(.31,.94,C.frost-.39*U.seed)),ge[me]=U.x,ge[me+1]=U.y,ge[me+2]=U.z,ge[me+3]=ve,ge[me+4]=U.theta,ge[me+5]=U.pitch,ge[me+6]=U.roll,ge[me+7]=U.air?1:0}Re.clearUpdateRanges(),fe>0&&Re.addUpdateRange(0,fe*8),Re.needsUpdate=!0,g+=fe}u.copy(M),h.copy(d),s.length=0}return{update:k,signal:m,get active(){return g},get aloft(){return b}}}const pu=`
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
}`,mu=gt+`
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
}`,jl={blending:Il,blendSrc:Yl,blendDst:Ql,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0},T1=16748068,Di=8316159,Js=16767626,F1=16184807,St=ae(29087),Pe=n=>n*(2*St()-1),A1=()=>y(Pe(1),St(),Pe(1)),Ee=(n,e)=>P(n,e,St()),Ei=new Kt,$n=2048;function T0(n){return new Vs(new Float32Array($n*n),n).setUsage(Ms)}class bu{constructor(e){this.g=e;const t=new J0;t.setAttribute("position",Je([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",Je([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,a]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,a);t.instanceCount=$n,this.seeds.array.fill(-50);const s=new qe({...jl,uniforms:e.r.uniforms,vertexShader:pu,fragmentShader:mu});this.obj=Qs(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=T0(4);flags=T0(4);origins=T0(3);velocity=T0(3);color=T0(3);obj;ix=0;dirty=!1;point(e,t,s,o,a,i=y(),r=0,c=1,l=1,h=0){const d=this.ix;this.ix=(d+1)%$n,Ei.set(s).multiplyScalar(l),this.seeds.setXYZW(d,this.g.time+h,a,o,c),this.flags.setXYZW(d,t,r,St()*B,St()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,i.x,i.y,i.z),this.color.setXYZ(d,Ei.r,Ei.g,Ei.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const Hi=73,gu=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,vu=`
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
}`;class yu{constructor(e,t){this.g=e,this.a=t;const s=[];for(let a=1;a<Hi;a++){const i=a*2;s.push(i-2,i-1,i,i-1,i+1,i)}this.geo.setIndex(s),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const o=new qe({...jl,uniforms:{uColor:{value:this.color}},vertexShader:gu,fragmentShader:vu});this.m=Qs(this.geo,o,e.r.effects,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}g;a;poses=[];p=new xs(new Float32Array(Hi*6),3).setUsage(Ms);uv=new xs(new Float32Array(Hi*4),2).setUsage(Ms);geo=new us;color=new Kt;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),a=t==="heavy"||t==="finish",i=t==="lunge"||t==="riposte",r=t==="burst"||t==="wheel",c=a?.381:i?.227:r?.231:.247,l=a?.695:i?.643:r?.84:.624,h=this.a.sword&&(a||i||r||t==="light"||t==="reverse")&&s>c&&s<l,d=o?.203:.135;if(h&&e-this.lastTime>.0061){const u=this.a.tip(-.181),f=this.a.tip(i?-1.247:o?-1.56:-1.144),p=this.poses[0];if(p&&e-p.time<.097&&p.a.distanceToSquared(u)<1.63){const g=p.b.clone().sub(p.a),b=f.clone().sub(u),m=Math.min(13,Math.ceil(g.angleTo(b)/.127)),v=b.length();for(let w=1;w<m;w++){const k=w/m,x=p.a.clone().lerp(u,k),S=g.clone().lerp(b,k).setLength(v).add(x);this.poses.unshift({a:x,b:S,time:P(p.time,e,k)})}}else p&&(this.poses.length=0);this.poses.unshift({time:e,a:u,b:f}),this.lastTime=e,this.color.set(this.a===this.g.actor?o||this.g.s.weapon==="river"?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>Hi||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:u,a:f,b:p},g)=>{const b=(e-u)/d;this.p.setXYZ(2*g,f.x,f.y,f.z),this.p.setXYZ(2*g+1,p.x,p.y,p.z),this.uv.setXY(2*g,0,b),this.uv.setXY(2*g+1,1,b)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class xu{constructor(e){this.g=e,this.waves=iu(e),this.wake=Ml(e.r.effects,!0),this.leaves=fu(e),this.showers=M2(e),this.air=new bu(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new yu(e,t))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const a=new Kt(t);o.uMagic.value.set(a.r,a.g,a.b),this.flash=G(this.flash,s)}sparks(e,t,s,o){for(let a=0;a<o;a++){const i=y(Pe(1),Pe(.924)+.423,Pe(1)).normalize().multiplyScalar(s*Ee(.28,1.16));this.air.point(e,1,St()>.56?t:Js,Ee(.017,.047),Ee(.18,.49),i,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:a}=e,i=this.air,r=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?Js:t==="parry"||t==="perfect"||t==="clash"?Di:T1;t==="execute"&&(r.y+=1.14),this.sparks(r,l,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(r,l,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&i.point(r,4,F1,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&je(r,this.g.r.cam.position)<19&&this.sparks(r,T1,1.65,14),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,h=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(r,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const p of["footL","footR"]){const g=l.actor.socket(p,y(0,-.096,-.047));g.y=r.y,l.r.shelter.mark(g,l.actor.yaw,l.time)}}const d=l.zone==="surface"&&h.frost>.31,u=l.zone==="surface"&&h.wet>.4,f=t==="step"?d?5:2:t==="dodge"?15:7;for(let p=0;p<f;p++){const g=A1().multiplyScalar(.62);u&&!d?i.point(r,1,11982577,Ee(.008,.019),Ee(.1,.27),g,-4.6,.47):i.point(r,2,d?16120575:15257514,Ee(.1,.414),Ee(.19,.57),g,-.4,t==="step"?d?.31:.14:.32)}}if(t==="splash"){r.y=this.g.world.c.water(r.x,r.z)+.072;const l=c.uWakes.value,h=R(o*.82+this.g.actor.speed*.063,.46,1.63);l[this.waterIndex++%l.length].set(r.x,r.z,c.uTime.value,h),i.point(r,5,11334655,1.14*h,.51,y(),0,.48);for(let d=0;d<Math.ceil(22*h);d++){const u=A1().multiplyScalar(Ee(.65,2.35)*h);u.y=Math.abs(u.y)*.68+Ee(.28,1.3)*h,i.point(r,d%4?1:2,d%3?14086655:14811135,Ee(.013,.047)*h*(d%4?1:2.6),Ee(.192,.43),u,-9.8,d%4?.84:.41)}}if(t==="warning"&&(i.point(r,0,16723993,1.23,.53,y(),0,.57,1.65),i.point(r,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=y(r.x,r.y+.92,r.z),h=t==="burst",d=h?68:t==="spell"?16:22;for(let u=0;u<d;u++){const f=u*2.399963,p=h?Ee(2.8,7.39):Ee(.74,3.64),g=y(T(f)*p,Pe(1.7),z(f)*p),b=l.clone().addScaledVector(g,.096);i.point(b,1,St()>.67?16771257:9436654,Ee(.008,.021),Ee(.213,.59),g,-2.65,.84,2.25,(h?.481:.158)+St()*.17)}this.glow(l,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",h=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?Js:Di,d=t==="take"?13:l?48:86;for(let u=0;u<d;u++){const f=y(Pe(.67),Ee(.36,2.14),Pe(.67)),p=y(Pe(.37),St()*(l?1.35:.48),Pe(.37));i.point(r.clone().add(p),l?1:4,h,l?Ee(.007,.025):Ee(.032,.24),Ee(.49,1.51),f,l?-1.74:-.392,.78,1.72,Ee(0,.46))}!l&&t!=="take"&&this.glow(r,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,a=e.position,i=o.cam.position,r=e.zone,c=R(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),r==="surface"&&e.world.cranes.update(t,a);const l=o.quality,h=o.uniforms.uDay.value,d=l>1?1:l===1?.71:.43;if(r!==this.lastZone){this.lastZone=r,s.clear();for(const u of this.ribbons)u.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const m of this.ribbons)m.update(t);const u=e.actor,f=u.phase,g=u.sword&&(u.mood==="lunge"||u.mood==="riposte")?j(.177,.313,f)*j(.722,.456,f):0;this.waves(),this.wake(t,u.model,o.cam,.92,.59,1,g*.751,!1,g>0?u.tip(-1.084,this.edge):void 0);const b=r==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const v of e.markers.entries){if(!v.body.visible||je(v.pos,i)>24||v.q.zone!==r)continue;const w=v.q.kind,k=v.pos;if(w==="herb"||w==="ore"||w==="chest"&&!e.s.opened.includes(v.q.id)){if(St()>.881){const x=k.clone().add(y(0,w==="ore"?.42:w==="herb"?.63:.907,0));s.point(x,4,Js,.226,.614,y(0,.09,0),0,.93,2.1)}}else if(w==="seal"||w==="blade"||w==="circle"||w==="eye"){const x=w==="seal",S=w!=="circle"||e.s.circles.includes(v.q.id),M=k.clone().add(y(Pe(.39),.19,Pe(.39))),q=x?16733484:S?Di:Js;St()>.31&&s.point(M,4,q,.094,1.36,y(Pe(.16),.96,Pe(.16)),-.29,1,2.16),x&&(s.point(M,2,2364716,.71,1.32,y(Pe(.14),1.113,Pe(.14)),0,.72),St()>.51&&s.point(M,0,15877156,1.27,.79,y(0,.31,0),0,.12,1.08))}}const m=y(a.x+Pe(9.41),a.y+St()*6,a.z+Pe(9.31));if(b)s.point(m,4,Di,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const v=h<.72;s.point(m,v?4:0,v?13168497:Js,v?.115:.054,Ee(2.7,5.36),y(.36,Pe(.25),.092),0,v?.81:.51,2.3),v&&s.point(m,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!b){if(this.oven+=c,this.oven>=.023/d&&je(i,o.uniforms.uFlame.value)<46){this.oven=0;const v=o.uniforms.uFlame.value.clone().add(y(Pe(.599),-.228,Pe(.122)-.417));s.point(v,1,16759380,Ee(.004,.012),Ee(.55,.94),y(Pe(.24),Ee(.79,1.65),.124),-.71,1.17,2.03),St()>.69&&s.point(y(13.1+Pe(.25),12.51,-6.71+Pe(.25)),2,12964822,Ee(.061,.213),Ee(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/d){this.chimney=0;for(const m of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])je(m,i)<122&&s.point(m,2,12829110,1.83+St()*1.08,Ee(4.69,6.88),y(-.63+Pe(.27),1.14+Pe(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/d){this.mist=0;for(const m of ka){if(je(i,m)>85)continue;const v=y(m.x+Pe(m.w*.47),m.bottom+.02,m.z+4.1+Pe(1.82));s.point(v,6,15398911,Ee(1.13,3.83),1.67,y(Pe(1.1),2.76+Pe(1.21),1.37),-1.38,.22),s.point(v,5,13823487,Ee(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let w=0;w<4;w++)s.point(v,1,F1,.043,.76,y(Pe(2.19),Ee(2.2,3.91),Ee(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const m=pa(e.s);if(m&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const v=m.x-a.x,w=m.z-a.z,k=J(v,w),x=(3.6-this.travel)%1.21,S=R(x/1.21)*_(k,8.31),M=z(x*B)*.34;if(k>.1){const q=a.x+(v*S-w*M)/k,F=a.z+(w*S+v*M)/k,C=y(q,R(e.world.c.support(q,F)+1.07,a.y-.69,a.y+3.11)+.42*z(x*3.13),F);s.point(C,4,Js,.118,.73,y(Pe(.21),.31,Pe(.21)),0,1,3.9),s.point(C,0,Js,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const wu=[0,2,4,7,9],So=n=>146.83238*2**(Math.floor(n/5)+wu[(n%5+5)%5]/12),ku=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],zu=[0,-2,-1,-3,0,-2,-4,0],Su=Sc.flatMap(n=>Us(n,2)),Mo=(n,e,t,s=.08)=>n.setTargetAtTime(e,t,s);class Mu{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=ae(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let r=0;r<2;r++){const c=o.getChannelData(r);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const a=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),i=a.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=this.rnd()*2-1;for(const[r,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=a,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=r,h.Q.value=c;const d=e.createStereoPanner();d.connect(this.ambient);const u=this.bus(d,0);l.connect(h).connect(u),l.start(0,this.rnd()*3),this.bands.push({vol:u,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,a,i,r,c,l=!1){const h=this.ctx,d=h.createGain(),u=h.createStereoPanner();u.pan.value=R(r,-1,1),t.connect(d).connect(u).connect(c);const f=d.gain;f.setValueAtTime(0,s),f.linearRampToValueAtTime(i,s+a),l?(f.linearRampToValueAtTime(.81*i,s+o*.69),f.linearRampToValueAtTime(0,s+o)):f.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,a,i,r="sine",c=this.effects,l=.004,h=!1){const d=this.ctx.createOscillator();return d.type=r,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+_(.18,o*.8)),this.envelope(d,d,e,o,_(o*.3,l),a,i,c,h),d}air(e,t,s,o,a,i,r=.8,c=this.effects,l=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const u=h.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(s,e+o*.72),u.Q.value=r,d.connect(u),this.envelope(d,u,e,o,_(o*.5,l),a,i,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,a=So(e),i=o/a-.5,r=Math.floor(i),c=i-r;t=s.createBuffer(1,Math.floor(o*(2.8+_(1,220/a))),o);const l=t.getChannelData(0);let h=0;for(let f=0;f<r;f++)h+=l[f]=.37*(this.rnd()*2-1)+.4*z(B*f/i)+.18*z(2*B*f/i)+.12*z(3*B*f/i);h/=r;for(let f=0;f<r;f++)l[f]-=h;let d=0;const u=Math.exp(-1.94/a);for(let f=r;f<l.length;f++){const p=l[f-r]*(1-c)+(l[f-r-1]||0)*c;l[f]=(p+d)*.5*u,d=p}return this.samples.set(e,t),t}pluck(e,t,s,o=0,a=this.music){const i=this.ctx,r=i.createBufferSource();r.buffer=this.string(t),r.detune.value=(this.rnd()-.5)*4,this.envelope(r,r,e,r.buffer.duration,.002,s,o,a,!0)}reed(e,t,s){const o=So(t),a=this.ctx.createOscillator();a.frequency.value=5.11;const i=this.ctx.createGain();i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(12,e+s*.64),a.connect(i);for(const[r,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*r,o*r,s,c,.31,"sine",this.music,.085,!0);i.connect(l.detune)}a.start(e),a.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,a,i=this.effects){for(const[r,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*r;this.tone(e,h*1.007,h,s*l,c*o,a,"sine",i)}}score(e,t,s){const o=this.beat%16,a=(this.beat>>4)%8,i=zu[a],r=ku[a],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,i+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,So(i),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=i+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,So(l),So(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&a%2===1)&&this.strike(e,So(5+a%4),3.3,.029,-.32,this.music);else{const l=r[o];if(l>=0){const h=this.beat%256<128?a===2||a===3||a===6:a!==0&&a!==5;let d=1;for(;o+d<16&&r[o+d]<0;)d++;h&&o+d<18&&this.reed(e,l,_(d+.05,4)*c),(!h||d>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(o===14&&a%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,i+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,a=e-o.x,i=t-o.z;return R((a*T(s)+i*z(s))/G(2,J(a,i)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,a=s.zone==="under",i=s.prefs,r=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-j(-.1,.31,z((s.s.hour-6)*B/24)),l=a?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),Mo(this.master.gain,i.volume,t,.04),Mo(this.effects.gain,i.sound*.91,t,.04),Mo(this.music.gain,i.music*(r?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),Mo(this.ambient.gain,i.ambience*(r?1:.48),t,.19),Mo(this.send.gain,a?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,a,c);let d=0,u=0,f=0,p=0;if(a)d=.67;else{let w=1/0;for(const k of Su){const x=o.distanceToSquared(k);x<w&&(w=x,u=this.pan(k.x,k.z))}d=1-j(3.3,19,Math.sqrt(w));for(const k of ka){const x=J(je(o,k),o.y-R(o.y,k.bottom,k.top)),S=1-j(2,59,x);S>f&&(f=S,p=this.pan(k.x,k.z))}}const g=a?0:1-j(2,12,J(je(o,{x:13.2,z:-10.1}),o.y-13)),b=s.ride.active&&s.mode==="play"?s.ride.speed:0,m=(a?.65:1+_(1.53,G(0,o.y-13)*.022)+b*1.87)*(.91+.12*z(t*.59)+.15*z(t*.934)+.14*z(t*.21)),v=(w,k,x)=>{const S=this.bands[w];Mo(S.vol.gain,k,t,.18),Mo(S.pan.pan,x,t,.1)};if(v(0,.143*m+f*.36,.21*z(t*.43)),v(1,.055*m+f*.16,-.51),v(2,.012*m+d*.081+b*.169,b>.1?s.ride.bank:u),v(3,f*.39+g*.126,f>g?p:this.pan(13,-10)),v(4,.067*f+.041*d,p*.71),v(5,.152*l,-.47),v(6,.134*l,.46),v(7,.043*l,-.52),v(8,.027*l,.67),t>this.nextWild){const w=this.rnd()*1.48-.74;if(!a&&!h&&l<.59)if(c<.53){const k=1570+this.rnd()*1190,x=Math.floor(2+this.rnd()*4);for(let S=0;S<x;S++){const M=k*(.88+this.rnd()*.22),q=t+.164*S;this.tone(q,M*.9,M*1.21,.102,.012,w,"sine",this.ambient,.025,!0),this.tone(q+.071,M*1.21,M*.94,.081,.01,w,"sine",this.ambient,.006,!0)}}else for(let k=0;k<9;k++)this.tone(t+k*.094,4520,4820,.057,.008,w,"sine",this.ambient,.014,!0);else a&&(this.tone(t,458,1290,.162,.064,w,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,w,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(a||c>.5?2.6:7.25)}if(t>this.nextDrip){const w=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,u+w*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,w,.83,this.ambient,.001),g>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*g,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const a=t.distanceTo(this.g.position);if(a>46)return;const i=R(s,.22,1.84)/(1+a*.092+a*a*.0023),r=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(p,g=.09,b=.8,m=0)=>this.strike(r+m,p*l,b,g*i,c),d=(p,g,b=.25,m=0)=>this.tone(r+m,p*l,p*.33,b,g*i,c),u=(p,g,b,m,v=.008,w=0,k=.74)=>this.air(r+w,p*l,g,b,m*i,c,k,this.effects,v),f=(p,g=.111,b=.1)=>p.forEach((m,v)=>this.pluck(r+v*g,m,b*i,c,this.effects));switch(e){case"step":case"land":case"jump":{const p=Ze(t.x,t.z),g=p&&p.name!=="stone",b=this.g.zone==="surface"&&!p&&Me(t.x,t.z)<.44&&J(t.x,t.z)>10,m=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(g?178:137,.133*m,.14),g&&(h(344,.021,.124),d(243,.081,.1,.039)),u(b?2750:1651,510,.19,(b?.26:.186)*m,.005),this.air(r+.036,b?3900:2400,940,.17,.082*i*m,.14*this.alternate,.96,this.effects,.017);break}case"splash":u(820,3215,.43,.44,.034);for(let p=0;p<5;p++)this.tone(r+.026*p,320+p*114,1121+p*113,.099,.044*i,c);break;case"swing":case"strong":case"dodge":case"wind":{const p=e==="strong",g=p?1.52:1;u(176/g,2320,.322*g,.85,.092*g,.016,1.57),u(1150,112,.38*g,.58,.051,.129*g),e!=="dodge"&&h(1524,.032,.5,.134*g),p&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const p=e==="burst";u(270,4230,p?.93:.69,.57,.16,.011,1.78),u(2183,121,p?1.49:.87,.66,.135,.159),d(135,.29,p?1.6:.75,.28),f(p?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),p&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),u(1780,189,.292,.78,.003),u(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const p=e==="forge",g=e==="perfect"||e==="parry";u(4150,1390,.26,p?.34:.68,.003),h(p?854:g?1191:693,g?.166:p?.087:.132,g?1.91:.72),d(p?336:177,p?.081:.235),g&&(h(741,.09,1.7,.048),u(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),u(2146,186,.71,.44,.01);for(let p=0;p<6;p++)h(385+718*this.rnd(),.037,.38,p*.038);break;case"return":case"draw":u(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":f(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(u(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":f(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),u(620,3640,.86,.14,.27),h(So(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),u(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":u(1300,3870,.22,.169,.04),f([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":u(2470,980,.074,.106,.002),this.tone(r,e==="lock"?1050:720,680,.107,.056*i,c);break;default:u(915,390,.27,.17)}}}const Vt=(n,e,t,s,o,a,i,r=54)=>({place:Ni[n],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:a,hour:i,fov:r}),Os=[Vt("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),Vt("well",-1.8,1.69,18,-.316,2.76,13.92,57),Vt("smith",6.54,-1.4,2,.048,2.97,11.59,56),Vt("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),Vt("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),Vt("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),Vt("bamboo",44.03,52.55,160,.059,2.96,12.64,57),Vt("walk",75.13,-104.4,164,-.079,3.02,9.27,56),Vt("rope",75.89,-117.76,69,.027,3.04,11.32,59),Vt("brook",37.31,15.49,36,.004,2.94,10.37,56),Vt("valley",-15.3,73.69,16,-.188,2.9,14.23,59),Vt("road",1.74,-75.25,-5,.192,3.02,11.63,58),Vt("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)];class ju{index=-1;time=0;start=0;lens=new or;player=y();lamp=y();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new si(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new dl(e.r,t,e.world.land)}this.double.equipment(e.s.gear)}draw(e,t){const s=this.double,o=this.follow,{r:a,world:i}=e,r=Os[this.index],c=this.time+=t,l=c-this.start,h=a.cam,d=this.lens.copy(h),u=R((1.21-h.aspect)/.47),f=a.gl.domElement.width,p=a.gl.domElement.height,g=e.actor.model.visible;this.player.copy(a.uniforms.uPlayer.value),this.lamp.copy(a.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const b of a.effects.children)b.visible&&b!==i.clouds&&(b.visible=!1,this.hidden.push(b));try{a.cam=d,this.pending&&(this.pending=!1,s.pos.set(r.x,i.land.support(r.x,r.z),r.z),s.yaw=r.yaw,o.reset(r.yaw,r.pitch),s.pose(0));const b=z(l*.22);s.look=.12*z(1.07*c+.6),s.pose(t),o.yaw=r.yaw+.052*b,o.range=r.range+.46+.094*z(c*.53),o.shift=.89,o.pitch=r.pitch-.018+.011*z(.41*l),o.fov=r.fov+1.2,o.frame(t),d.setViewOffset(f,p,-f*.132*(1-u),p*(.037+.186*u),f,p),d.updateMatrixWorld(),i.update(r.hour),i.cranes.update(e.time+c,s.pos),a.shelter.begin(),a.shelter.feet(s,d.position);for(const m of e.people.all)a.shelter.feet(m.a,d.position);a.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=g,a.cam=h,a.uniforms.uPlayer.value.copy(this.player),a.uniforms.uLantern.value.copy(this.lamp);for(const b of this.hidden)b.visible=!0;this.hidden.length=0}}}const C1=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,qu=`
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
 }`,Tu=`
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
 }`;function Fu(n,e,t){const s=ae(2029),o={value:0},a=new qe({uniforms:{...t,tStone:{value:n.maps.crag},tBump:{value:n.maps["crag.nor"]}},vertexShader:C1,fragmentShader:qu,side:ot}),i=(r,c,l)=>{for(let h=0;h<c;h++){const d=c===1?0:.004+s()*.004,u=B/c,f=r.map(([v,w])=>new Pt(v,w)),p=new Xl(f,c===1?120:16,h*u+l+d,u-2*d),g=p.getAttribute("position"),b=c>1?(s()-.5)*.005:0;for(let v=0;v<g.count;v++){const w=v<f.length||v+f.length>=g.count;g.setY(v,g.getY(v)+b-(w&&c>1?.007:0)+(s()-.5)*.0018)}p.computeVertexNormals();const m=new Dt(p,a);m.name="静台 · 石座",e.add(m)}};i([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),i([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[r,c,l,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const u=new Dt(new Ws(c,l),new qe({uniforms:{seconds:o,kind:{value:r}},vertexShader:C1,fragmentShader:Tu,transparent:!0,depthWrite:!1,side:Kl}));u.position.set(0,h,d),r===2&&(u.rotation.x=-E*.5),u.renderOrder=2+r,u.name="静台 · 流岚",e.add(u)}return o}const un=y(-.67,.85,1.07).normalize();class Au{canvas=document.createElement("canvas");gl;camera=new or(31,1,.12,16);light=new va(-1.2,1.2,1.2,-1.2,.05,7);scene=new Vi;pedestal=new Ps;actor;clock=0;angle=0;target=0;scale=1;active="";shadow;depth;lightToNDC=new rs;mist;pointer=-1;x=0;constructor(e){this.gl=new sc({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new si(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new G0(2048,2048,O0);s.compareFunction=oc,s.magFilter=s.minFilter=f0,this.shadow=new ao(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:un}}),this.depth=new qe({vertexShader:t.vertexShader,uniforms:{uBlink:t.uniforms.uBlink,uSpeak:t.uniforms.uSpeak,uSeal:t.uniforms.uSeal,uGrasp:t.uniforms.uGrasp,uMuscle:t.uniforms.uMuscle,uWisps:t.uniforms.uWisps},side:ot,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),this.scene.add(this.pedestal),this.mist=Fu(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:un}});const o=this.canvas;o.onpointerdown=a=>{this.pointer=a.pointerId,this.x=a.clientX,o.setPointerCapture(this.pointer),a.preventDefault()},o.onpointermove=a=>{a.pointerId===this.pointer&&(this.target+=(a.clientX-this.x)*.014,this.x=a.clientX)},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>{this.pointer=-1},o.ondblclick=()=>{this.target=0,this.scale=1},o.addEventListener("wheel",a=>{this.scale=R(this.scale-a.deltaY*74e-5,.81,1.49),a.preventDefault()},{passive:!1})}mount(e,t){this.active!==t&&(this.angle=this.target=0,this.scale=1,this.active=t),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:a,camera:i,light:r,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),d=Math.round(l.width*h),u=Math.round(l.height*h);if(!d||!u)return;(s.width!==d||s.height!==u)&&o.setSize(d,u,!1);const f=this.active==="realm",p=this.active==="gear";this.clock+=e,this.mist.value=this.clock,this.angle=he(this.angle,this.target,16,e);const g=z(this.clock*.77);a.yaw=E+(f?0:p?-.153:.216)+.019*g-this.angle,a.tilt=f?0:-.066,a.look=(f?0:.046)*z(this.clock*.61),a.equipment(t.gear),a.armed=!1,a.steel=t.weapon==="river"?.86:0,a.action(f?"rest":"idle",1),a.pose(e),this.pedestal.visible=f;const b=f?1.478:p?2.05:1.35,m=f?.462:p?.964:1.2;i.aspect=d/u,i.zoom=this.scale;const v=b*.5/Math.tan(i.fov*E/360);i.position.set(0,m+(f?.214:p?.13:.123),v),i.lookAt(0,m,0),i.updateProjectionMatrix(),r.position.copy(un).multiplyScalar(3.36),r.position.y+=m,r.lookAt(0,m,0),r.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.setRenderTarget(this.shadow),this.pedestal.visible=!1,c.overrideMaterial=this.depth,o.render(c,r),this.pedestal.visible=f,c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,i)}}const gs=(n,e,t,s="")=>'<div class="stat-line">'+kl(n)+e+"<span>"+t+s+"</span></div>",Cu=(n,e,t="",s="")=>ye(n,e,"coin "+t,!0,s);function ql(n,e=!1){const t=Kh(n),s=["root","force","step","spirit","eye"],o=mc.map((r,c)=>gs(s[c],pc[r],t[c])).join(""),a=gs("heart","气血",wt(n))+gs("leaf","体力",Bs(n))+gs("spirit","法力",Qt(n))+gs("shield","架势",X0(n)),i=gs("sword","攻击",gr(n))+gs("shield","防御",xc(n))+gs("burst","暴击率",r0(vc(n)*100,1),"%")+gs("art","暴击伤害",r0(yc(n)*100,1),"%")+gs("guard","削架",r0(An(n)*100,1),"%");return'<aside class="character-sheet">'+It(e?"战斗属性":"基础属性")+(e?i:o)+It("四条资源")+a+"</aside>"}function Lu(n,e,t,s){const o=n.level<4?0:n.level<8?1:2,a=["初期","中期","后期"],i=["炼气","筑基","金丹","元婴","化神"],r=n.level<10?R(n.xp/$0(n)):1;let c="";for(let p=0;p<10;p++){const g=(161+p*24.22222222222222)*Math.PI/180,b="left:"+(217+Math.cos(g)*181)+"px;top:"+(217+Math.sin(g)*181)+"px";c+='<i class="bead'+(p<n.level?" lit":"")+(p===n.level-1?" current":"")+'" style="'+b+'" title="炼气 '+(p+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(n.level-1+r)/9)+' 360"/></svg>',d=i.map((p,g)=>Cu("tier-"+g,p,(g?"sealed":"enlightened")+(s===g?" pointed":""),p+(g?" · 后续境界":" · 当前境界"))).join(""),u=s>0?"<b>"+i[s]+" · 未开启</b>须先修至"+i[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":n.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",f=_0("<b>灵根共鸣</b>"+Tn.map((p,g)=>ye("element-"+g,"<b>"+p+"</b>"+wc[g],"element"+fs(n.element===g))).join("")+ye("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+Sl(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+a[o]+'</i></div><div class="tier-exact">'+a[o]+" · "+n.level+' 层</div><div class="phases">'+a.map((p,g)=>'<span class="'+(g===o?"now":g<o?"before":"")+'"><i></i>'+p+"</span>").join("")+'</div><div class="exp-head">修为<span>'+n.xp+" / "+(n.level>=10?"圆满":$0(n))+'</span></div><div class="exp-track"><i style="width:'+100*r+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+It("灵根")+'<div class="root-pair">'+ye("roots",'<span class="hex-bead">'+(n.element===0?Ma(7):hs(["surge","spring","leaf","flame","stone"][n.element]))+"</span>主灵根 · "+Tn[n.element]+"<small>灵根共鸣</small>","root-icon")+ye("closedRoot",'<span class="hex-bead">'+hs("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+_0(u,"benefits")+"</section>"+zl(n)+ql(n,e)+(t?f:"")}function Pu(n,e,t,s){const o=Wi.concat("武器").map((b,m)=>{const v=m===6,w=sa(n,Math.min(5,m)),k=v?n.weapon==="old"?13:14:w.icon,x=v?K0(n.weapon):w.name;return ye("slot-"+m,zs(k,"gear")+"<span><small>"+b+"</small>"+x+"</span>","gear-slot"+fs(e===m))}).join(""),a=e===6,i=a?[13,14]:Mt.filter(b=>b.slot===e).map(b=>b.icon),r=a?n.weapon==="old"?13:14:sa(n,e).icon;i.includes(t)||(t=r);const c=b=>b<13?Mt[b].name:K0(b===13?"old":"river"),l=b=>b===13||b===14&&pe(n,"riverSword")||b<13&&wa(n,Mt[b]),h=Mt[t],d=t===r?"已装备":l(t)?"换上":"尚未取得",u=a?"淬炼 +"+(t===13?n.oldRank:n.waterRank):Wi[e],f=a?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,p=b=>a?"攻击 "+gr({...n,weapon:b===13?"old":"river"}):U0(Mt[b].stat,Mt[b].n),g=i.map(b=>ye("garment-"+b,zs(b,"gear")+(l(b)?"":"<em>"+hs("lock")+"</em>")+(r===b?"<small>◆</small>":""),"item-cell"+fs(b===t),!0,c(b))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+It("衣装与佩剑")+o+'</div><section class="gear-alts">'+It(Wi[e]||"佩剑")+'<div class="gear-cells">'+g+"</div>"+_0("<small>"+u+"</small><b>"+c(t)+'</b><div class="gilt">'+p(t)+"</div>"+(r!==t?'<div class="faint">当前　'+p(r)+"</div>":"")+'<div class="item-desc">'+f+"</div>"+(l(t)?"":'<div class="known">出处　'+(a?"井底暗河":h.source)+"</div>")+ye("wear",d,"gilt-btn",l(t)&&t!==r),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+n.level+" 层</div>"+ql(n,!s)+'<div class="weapon-foot">'+It("剑技 · "+In(n.art))+ye("stance","切换为"+(n.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const Ru={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},Tl=[3,1,7,14,4,15,12],Du=[0,1,2,3,4,5,6,7,8,9,10,13];function Eu(n,e,t,s){const o=s?250:530,a=414;let i="",r="";const c=u=>{const f=uo[u];return[s?(.5+Math.sign(f.x-50)*.39)*o:f.x*o/100,f.y*a/100]},l=d0(n,e),h=u=>l&&W0(n,e,u),d=u=>l&&cr(n,e,u);for(const[u,f]of uo.entries()){if(s&&!Du.includes(u))continue;const p=oa(e,u),[g,b]=c(u);for(const q of u===13&&s?[10]:f.parent){const[F,C]=c(q),L=h(u)?"live":d(u)?"possible":"",A="M"+F+" "+C+"L"+g+" "+b;i+='<path class="'+L+'" d="'+A+'"/>',L&&(i+='<path class="live shimmer" style="animation-delay:-'+u*.891+'s" d="'+A+'"/>')}const m=u===10,v=h(u),w=d(u),k=u===t,x=m?Tl[e]:Ru[p.icon]??2,S=p.short?p.name+"<br>"+U0(p.bonus,p.n):s&&u===13?"终极绝技":p.name,M=(p.short?"tiny ":"")+(m?"core ":"")+(v?"lit":w?"possible":"dim")+(k?" lit-focus":"");r+='<div class="vertex" style="left:'+g+"px;top:"+b+'px">'+ye("talent-"+u,Ma(x)+(w?"":"<em>"+hs("lock")+"</em>")+"<small>"+S+"</small>",M,!0,p.name+" · "+U0(p.bonus,p.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+a+'">'+i+"</svg>"+Sl(o*.5,a*.4,93)+r+"</div>"}function Hu(n,e,t,s){const o=Nt.map(([m,v],w)=>(w===0?"<div>武学 · 流派</div>":w===3?"<div>法术 · 修派</div>":"")+ye("branch-"+w,m+" · "+v+(n.school===w?"<small>主攻</small>":d0(n,w)?"":hs("lock")),"branch"+fs(e===w))).join(""),a=d0(n,e),i=oa(e,t),r=W0(n,e,t),c=a&&cr(n,e,t),l=n.skills.filter(m=>m.startsWith(e+"-")).length,h=a?r?n.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",d=t===0?Nt[e][2]:U0(i.bonus,i.n),u=r?"已习得":c?"消耗技能点 1":"需先习得 "+i.parent.filter(m=>!W0(n,e,m)).map(m=>oa(e,m).name.split(" · ").at(-1)).join("、"),f=a?u:Fn[e],p=(a&&t>0?"习得后常驻生效。":"")+Nt[e][3],b=[In(n.art),"流泉诀","千川",nr[n.school]].map((m,v)=>ye("move-"+v,"<span>"+Ma([n.art==="blade"?14:1,4,13,Tl[n.school]][v])+"</span><small>"+m+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+It("流派与修派")+o+"</div>"+_0("<b>"+Nt[e][0]+" · "+Nt[e][1]+"</b>已激活节点　"+(l+Number(a))+" / "+uo.length+"<br>"+Nt[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+It("功法天赋树"+(s?"":" · "+Nt[e][0]))+"</div>"+Eu(n,e,t,s)+zl(n)+_0("<b>"+i.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+f+'</div><div class="node-effect"><span>【功法效果】</span>'+p+"<span>【主攻加成】</span>"+Nt[e][2]+'</div><div class="choice-pair">'+ye("learn",h,"gilt-btn",!!(c&&(!r||n.school!==e)))+ye("school",n.school===e?"已主攻":"设为主攻","gilt-btn",a&&n.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+In(n.art)+'</div><div class="arsenal">'+b+"</div>","node-info")}const Gu=(n,e)=>[(n.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+r0(4.6*ia(n),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+kc(n)+"，调息 "+r0(5.9*ia(n),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",nr[n.school]+" · "+Nt[n.school][2]][e],$e=(n,e,t,s,o,a,i,r)=>({name:n,icon:e,quantity:t,kind:s,rarity:o,desc:a,verse:i,quick:r}),Ji=["道具","材料","装备","卷册","信物"],Fl=["默认","数量","品阶"],Ou=["凡品","良品","珍品","逸品","仙品"];function Zo(n,e,t){const s=[$e("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),$e(so[0],1,n.doses,0,2,"服用后回复 "+Math.round(59*Ln(n))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),$e(so[1],2,n.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),$e(so[2],3,n.balm,0,1,"服用后回复 "+Math.round(32*Ln(n))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),$e(so[3],4,n.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),$e("行路札记",5,n.seen.length,0,1,"石井村十三景，已记下 "+n.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),$e("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),$e("青心草",7,n.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),$e("赤铜矿",8,n.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),$e("铜钱",9,n.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),$e("灵晶",10,n.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),$e("精魄",11,n.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=i=>({...$e(K0(i===13?"old":"river"),i,1,2,i===13?1:4,i===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:i});s.push(o(13)),pe(n,"riverSword")&&s.push(o(14));for(const i of Mt.filter(r=>wa(n,r)))s.push({...$e(i.name,i.icon,1,2,i.token?3:1,U0(i.stat,i.n)+`
`+i.desc,i.source),gear:!0,wear:i.icon});s.push({...$e("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),pe(n,"page")&&s.push($e("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),pe(n,"record")&&s.push($e("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push($e("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),pe(n,"letter")&&!pe(n,"letterDone")&&s.push($e(pe(n,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),pe(n,"letterDone")&&s.push($e("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(pe(n,"ember")||n.chapter>=5)&&s.push($e("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const a=s.filter(i=>i.kind===e);return t&&a.sort((i,r)=>t===1?r.quantity-i.quantity:r.rarity-i.rarity),a}function ma(n,e){return e.quick!==void 0?n.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&n.gear[5]===e.name:e.wear>=13?e.wear===(n.weapon==="old"?13:14):n.gear.includes(e.name)}const Al=n=>n.quick!==void 0?"使用":n.wear!==void 0||n.icon===0?"装备":n.kind===3?"参悟":n.kind===4||n.icon===5?"翻阅":"检视";function Bu(n,e,t,s,o){const a=Ji.map((p,g)=>ye("group-"+g,hs(["pack","stone","coat","scroll","gem"][g]),"item-type"+fs(g===e),!0,p)).join(""),i=Zo(n,e,s),r=pt(t,i.length),c=i[r],l=Array.from({length:16},(p,g)=>{const b=i[g];if(!b)return'<div class="item-cell"></div>';const m=zs(b.icon,b.gear?"gear":"relics"),v=b.quantity>0?b.quantity:"—";return ye("item-"+g,m+"<span>"+v+"</span>"+(ma(n,b)?"<small>"+(b.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+b.rarity+fs(g===r),!0,b.name)}).join(""),h=lr.map((p,g)=>ye("quick-"+g,zs(g+1)+"<small>"+n[p]+"</small>","swift"+(n.quick===g?" active":""),!0,so[g])).join(""),d=ma(n,c),u='<div class="item-quality rare'+c.rarity+'">'+Ou[c.rarity]+"</div>"+It(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+E0(n):"")+"<br>"+Ji[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+ye("use",Al(c),"gilt-btn")+(c.quick!==void 0?ye(d&&c.quick?"craft":"prepare",d?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!c.quick):"")+"</div>",f=ye("inspect",zs(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+ye("priorGroup","‹","turn")+a+ye("nextGroup","›","turn")+'</div><div class="group-name">'+Ji[e]+'</div><div class="item-grid">'+l+"</div>"+ye("sort",hs("sort")+"排序　"+Fl[s],"sort-items")+'<div class="belt">'+ye("group-0",zs(n.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+u+'</div><div class="exhibit-shadow"></div>'+f+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+f+"<b>"+c.name+"</b>"+ye("inspect","收起","gilt-btn")+"</div>":"")}const _n=["游记","头目","异众","人物","山川志","纪行"],Vu=["main","spring","herbs","letter","vista"],ft=(n,e,t,s,o,a="",i=!1)=>({name:n,picture:e,tag:t,verse:s,body:o,foot:a,hidden:i}),Uu=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function ea(n,e){switch(e){case 0:return Vu.map((t,s)=>{const o=Gs(n,t),a=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+n.seen.length+" / 13":"支线 · 石井村";return{...ft(xl[t],[10,11,12,13,14][s],o.goal,Uu[s],o.text,a),quest:t}});case 1:return[ft("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),ft("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",n.chapter<3)];case 2:return[ft("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),ft("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),ft("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),ft("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),ft("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[ft("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),ft("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),ft("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),ft("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),ft("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",n.chapter<4)];case 4:return We.map((t,s)=>({...ft(t.name,s,"人界 · 石井村",n.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",n.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",n.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[ft("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+n.seen.length+` / 13
归元阵　`+n.circles.length+` / 6
开启宝箱　`+w1.filter(t=>n.opened.includes(t.id)).length+" / "+w1.length+`
破敌　`+n.victories+`
卸势　`+n.parries+`
完美闪避　`+n.dodges+`
处决　`+n.finishers,"主灵根 · "+Tn[n.element]),ft("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),ft("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function Wu(n,e,t,s){const o=ea(n,e),a=pt(t,o.length),i=o[a],r=i.quest,c=r&&n.target===r,l=o.map((m,v)=>ye("entry-"+v,(m.hidden?"？？？":m.name)+(m.quest===n.target?"<i>◆</i>":m.site&&n.seen.includes(We[v].id)?"<i>·</i>":""),"record"+fs(v===a))).join(""),h=_n.map((m,v)=>ye("chapter-"+v,(e===v?"▾　":"　")+m,"chapter"+fs(e===v))+(e===v?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),d=i.hidden?"未录":i.name,u=i.hidden?"行至山门再记。":i.tag,f=i.hidden?"":zs(i.picture,e===4?"landprints":"etching"),p=ye("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+u+"</span><i>石井<br>村志</i>"+f+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),g=i.hidden?"此人尚未现身。":i.body,b=r&&Gs(n,r).dest?ye("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?ye("forget","停止追踪","gilt-btn"):""):i.site?ye("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+It("影神图 · "+_n[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+It(d)+'<div class="poem">'+(i.hidden?"":i.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+g.replace(/\n/g,"<br>")+"</div>"+(i.hidden?"":'<div class="book-foot">'+i.foot+"</div>")+(r?'<div class="entry-tag">'+u+"</div>":"")+'<div class="record-actions">'+b+"</div>"+ye("unroll",wl("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+p+'<div class="inscription"><b>'+d+"</b>"+g+"</div>"+ye("unroll","合拢长卷","gilt-btn")+"</section>":p)}const fn=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],Nu=["pad","monitor","settings","audio","text","compass","folder"],Jo=(n,e,t,s,o)=>({key:n,name:e,desc:t,values:s,labels:o}),vs=(n,e,t)=>Jo(n,e,t,[!1,!0],["关闭","开启"]),Ct=(n,e,t,s=0,o=1,a=.05,i=100)=>({key:n,name:e,desc:t,band:[s,o,a,i]}),Ut=(n,e,t,s)=>({key:n,name:e,desc:s,read:t}),L1=["轻量","均衡","精细","极致"],P1=n=>n.r.gl.domElement.width+" × "+n.r.gl.domElement.height;function pn(n,e,t){switch(n.prefs,e){case 0:return[Ut("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),Ct("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),vs("inverted","纵向反转","反转环视时镜头的上下方向。"),vs("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),Ct("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),Ct("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1)];case 1:return[Ut("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),Ut("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),Ut("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),Ut("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),Ut("resolution","渲染分辨率",P1(n),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),Jo("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),vs("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...Ct("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},Ct("shake","镜头抖动","降低受击时的画面晃动。"),Ct("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[Jo("quality","画面品质","控制阴影精度、近景草木与山间体积光的采样。极致适合独立显卡。更改预设会关闭自动调节。",[0,1,2,3],L1),vs("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+L1[n.r.quality]+"。"),Jo("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),Ct("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),Ct("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),Ct("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),Ct("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),Ut("resolution","渲染分辨率",P1(n),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[Ct("volume","主音量","调整游历、菜单与战斗的总音量。"),Ct("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),Ct("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),Ct("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),Ut("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[vs("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),vs("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),vs("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),vs("showFps","性能信息","显示帧率与当前渲染分辨率。"),vs("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[Jo("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),Jo("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),vs("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[Ut("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[Ut("slot","游历时长",n.saved?Zi(n.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[Ut("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...n.saved?[Ut("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],Ut("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class Qu{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return pn(this.g,this.group,this.inGame)}choose(e){this.group=pt(e,fn.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return r0(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?hs("monitor"):"﹀")+"</i>";const[s,o,a]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+a+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(a=>a.key===t)||pn(this.g,2,this.inGame).find(a=>a.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(a=>a.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=pt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((a,i)=>a.classList.toggle("paper",i===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,a]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+a*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[pt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=pt(this.row,t.length);const s=t[this.row],o=fn.map((r,c)=>ye("prefs-"+c,hs(Nu[c])+r,"prefs-group"+fs(c===this.group))).join(""),a=t.map((r,c)=>{const l=ye("option-"+c,r.name,"pref-label")+'<div class="option-value">'+this.value(r)+"</div>";return(r.header?It(r.header):"")+'<div data-row="'+c+'" class="option-row'+fs(c===this.row)+'">'+l+"</div>"}).join(""),i=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:pn(e,2,this.inGame)[3])+"</div>"+ye("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+ye("exit",hs("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+It(fn[this.group])+a+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+i}}class Yu{constructor(e){this.g=e,this.prefs=new Qu(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return ea(this.g.s,this.chapter)[this.entry]}get activeItem(){return Zo(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(n0,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=pt(e,7),this.garment=this.slot===6?this.g.s.weapon==="old"?13:14:sa(this.g.s,this.slot).icon}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,ea(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",Al(t)],t.quick!==void 0?[t.quick&&ma(e,t)?"craft":"prepare",t.quick&&ma(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(a,i,r)=>ye(a,t?r:wl(i,r),"command"),o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+o.map(([a,i],r)=>s(a,(e?["A","X","Y"]:["↵","X","Y"])[r],i)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=Lu(t,this.details,this.roots,this.tier);break;case"gear":o=Pu(t,this.slot,this.garment,this.details);break;case"arts":o=Hu(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=Bu(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=Wu(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+Xd(e.s,s,this.title,e.input.gamepad)+Xn()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,a=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(a)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",a<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new Au(this.g.r)),this.studio.mount(e,this.page),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),a=t.getBoundingClientRect(),i=s.clientHeight/o.height;a.top<o.top?s.scrollTop+=(a.top-o.top-5)*i:a.bottom>o.bottom&&(s.scrollTop+=(a.bottom-o.bottom+5)*i)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,wt(s)),s.mp=Math.min(s.mp,Qt(s)),o.energy=Math.min(o.energy,Bs(s)),o.armor=Math.min(o.armor,X0(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(n0);this.g.openTab(t[pt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=pt(e,Ji.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=pt(e,_n.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=pt(e,Nt.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!d0(s,e))return this.notice(Fn[e]);if(W0(s,e,t))return this.act("school");if(!cr(s,e,t))return this.notice("需先参悟前置节点");if(!bc(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(rr(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(i=>!i.startsWith(e+"-")),a=s.skills.length-o.length;if(!a)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+Nt[e][0]+"」将返还 "+a+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!pe(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=Mt[t];if(!wa(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!pe(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=Zo(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const a=Pn(t);if((!a.hp||t.hp>=wt(t))&&(!a.mp||t.mp>=Qt(t))&&(!a.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?Mt[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&Gs(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?gl(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!vl(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,a]=e.split("-"),i=Number(a);switch(o){case"tab":!this.title&&Object.hasOwn(n0,a)&&t.openTab(a);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=i;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=i,this.roots=!1,this.commit("crystal"),this.notice(wc[i]);return;case"slot":this.chooseSlot(i);break;case"garment":this.garment=i;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(i);break;case"talent":if(this.node===i){this.learn();return}this.node=i;break;case"learn":this.learn();return;case"school":if(!d0(s,this.branch))return this.notice(Fn[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+Nt[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"dual":t.prefs.portrait=!t.prefs.portrait,yl(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":i===0&&t.art(),this.notice(Gu(s,i));return;case"group":this.setGroup(i);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=i;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=Zo(s,0,this.sort).findIndex(r=>r.quick===i);break;case"sort":{const r=this.activeItem;this.sort=pt(this.sort+1,Fl.length),this.item=Zo(s,this.group,this.sort).findIndex(c=>c.name===r.name);break}case"prepare":{const r=this.activeItem.quick;if(r===void 0)return;if(s.quick===r&&r!==0){this.craft();return}s.quick=r,this.commit("take"),this.notice("快捷使用 · "+so[r]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(i);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=i;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(i);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=i,this.prefs.list[i]?.band){this.prefs.focus(i);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,ml()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const a=e==="guard"||e==="spell"?-1:1,i=s||o,r=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)i&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+i*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+a)}break;case"realm":if(this.roots&&i)return this.act("element-"+pt(r.element+i,5)),!0;s?this.tier=pt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=this.slot===6?[13,14]:Mt.filter(l=>l.slot===this.slot).map(l=>l.icon);s?this.garment=c[pt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||a));break}case"arts":{if(!i){this.setBranch(this.branch+a);break}const c=uo[this.node];let l=1/0,h=this.node;for(const[d,u]of uo.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const f=u.x-c.x,p=u.y-c.y;if(f*s+p*o<=0)continue;const b=Math.hypot(f,p)+Math.abs(f*o-p*s)*1.3;b<l&&(l=b,h=d)}this.node=h;break}case"pack":i?this.item=pt(this.item+s+o*4,Zo(r,this.group,this.sort).length):this.setGroup(this.group+a);break;case"journal":o?this.entry=pt(this.entry+o,ea(r,this.chapter).length):this.setChapter(this.chapter+(s||a));break}return this.redraw(),!0}}const lt=1176,R0=n=>n==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function Iu(n,e){const t=document.createElement("canvas");t.width=t.height=lt;const s=t.getContext("2d"),o=s.createImageData(lt,lt),a=o.data,i=R0(e),r=lt/i.s,c=k=>(k-i.x)*r,l=k=>(k-i.z)*r,h=ae(9005),d=e==="surface",u=d?n.world.land:n.world.cave,f=d?re:u.floor,p=d?.59:.14,g=d?lt:lt/2,b=new Float32Array((g+1)**2);for(let k=0;k<=g;k++)for(let x=0;x<=g;x++){const S=i.x+x/g*i.s,M=i.z+k/g*i.s;b[k*(g+1)+x]=!d&&!u.limit(S,M)?-6:f(S,M)}const m=(k,x)=>b[R(x,0,g)*(g+1)+R(k,0,g)],v=[89,129,125];for(let k=0;k<lt;k++)for(let x=0;x<lt;x++){const S=(k*lt+x)*4,M=be(g*x/lt),q=be(g*k/lt),F=i.x+x/r,C=i.z+k/r,L=m(M,q),A=d?Ne(F,C):-.29,D=d?2:1,H=m(M+D,q)-m(M-D,q),V=m(M,q+D)-m(M,q-D),Q=xe(x*.017,k*.017)*5+xe(x*.006,k*.006)*8+(h()-.5)*17,I=R(.1+.46*J(H,V)/p),N=R((H*.77+V)*.28,-.81,.96),O=W(L/5-Math.round(L/5)),Y=j(14,63,L),se=d&&O<.053&&I>.23,Z=d?[222,208,172]:[186,177,151],ie=d?[76,96,91]:[52,62,54],de=d&&(F>27&&C>6&&C<82&&F<98||F>28&&C<-5&&C>-50||F<-36&&C>-26&&C<74),we=!d&&L<-5?.81:R(Y*.27+I*.25+.086-.31*N+(se?.154:0)+(de?.088:0));for(let ue=0;ue<3;ue++){let te=P(Z[ue],ie[ue],we);d&&de&&F<0&&(te+=[12,-4,-1][ue]),(L<A+.009&&L>-5||d&&L<A)&&(te=v[ue]+.11*Q+G(0,15+(L-A)*16),L>A-.16&&(te+=20));const oe=1-j(.012,.089,_(x,k,lt-x,lt-k)/lt);a[S+ue]=R(te+Q-oe*29,0,255)}a[S+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const w=(k,x,S)=>{s.beginPath();for(const M of k)s.lineTo(c(M.x),l(M.z));s.strokeStyle=x,s.lineWidth=S,s.stroke()};if(d){for(let x=0;x<8200;x++){const S=h()*297-149,M=h()*290-179;if(re(S,M)<Ne(S,M)||J(S,M)<30)continue;const q=S<-40&&S>-118&&M>-9&&M<75,F=S>26&&S<110&&M>-50&&M<87;if(!q&&!F&&(h()<.6||ts(S,M)<.45))continue;const C=c(S),L=l(M);if(q)s.beginPath(),s.arc(C,L,1.61+h()*2.8,0,B),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const A=6+h()*12;s.beginPath(),s.moveTo(C,L-A),s.lineTo(C+1.8,L-A*.74),s.lineTo(C+.16,L-A*.7),s.lineTo(C+A*.25,L),s.lineTo(C-A*.21,L-A*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const x of p0){const S=Us(x,1.62);w(S,"rgba(85,65,43,.47)",6),w(S,"#f2ddaa",3.39)}for(const x of zc){const S=Us(x,.71);w(S,"#503c2e",8.61),w(S,"#dbb87d",5),s.setLineDash([1.7,4.2]),w(S,"#614832",5),s.setLineDash([])}const k=(x,S,M,q,F,C)=>{s.beginPath(),s.arc(c(x),l(S),M*r,0,B),s.fillStyle=q,s.strokeStyle=F,s.lineWidth=C,s.fill(),s.stroke()};k(0,0,12.1,"#e5d2a4a6","#81573772",1.4),k(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[x,S]of[[-4,11],[9,7],[-9,-8],[8,-7]])w([{x,z:S},{x:0,z:0}],"#b68c60ab",4.5),w([{x,z:S},{x:0,z:0}],"#efdea8",3.3);k(0,0,1.67,"#595c52","#543b2c",1.5),k(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[x,S,M]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let q=0;q<61;q++){const F=3.8*dt(h()),C=q*2.4;k(x+F*z(C),S+F*T(C),.39+.86*h(),M+"82",M+"42",.56)}for(const x of ho){s.save(),s.translate(c(x.x),l(x.z)),s.rotate(-x.rot);const S=r*x.w,M=r*x.d;s.fillStyle="#57391e6b",s.fillRect(-S/2+2.2,-M/2+2.5,S+.8,M),s.fillStyle="#47392e",s.fillRect(-S/2,-M/2,S,M),s.beginPath(),s.moveTo(-S/2,-M/2),s.lineTo(S/2,-M/2),s.lineTo(S/2-3,0),s.lineTo(-S/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let q=-S/2+2.3;q<S/2;q+=2.7)s.fillRect(q,-M/2,.72,M);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-S/2,-M/2,S,M),s.fillStyle="#d2b584",s.fillRect(-S/2-2,-.81,S+4,1.62),s.fillStyle=x.type===3?"#ad4127":"#694c35",s.fillRect(-S*.19,M*.45,S*.38,M*.23),s.restore()}for(const[x,S,M]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(M,c(x),l(S))}else for(const[k,x,S]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(S,c(k),l(x));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,lt-26,lt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,lt-38,lt-38),t}class Ku{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=ne("#map-surface"),this.image=ne("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",a=>{a.preventDefault(),this.scale(a.deltaY>0?-.4:.4,a.clientX,a.clientY)},{passive:!1});const e=new Map,t=()=>{const[a,i]=e.values();return i?{x:(a.x+i.x)/2,y:(a.y+i.y)/2,d:J(a.x-i.x,a.y-i.y)}:{...a,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",a=>{a.button!==0||a.target.closest("button")||(e.set(a.pointerId,{x:a.clientX,y:a.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(a.pointerId))}),this.wrap.addEventListener("pointermove",a=>{if(!e.has(a.pointerId))return;e.set(a.pointerId,{x:a.clientX,y:a.clientY});const i=t(),r=i.x-s.x,c=i.y-s.y;!this.dragging&&J(r,c)<4||(this.dragging=!0,s.d>6&&i.d>6&&this.scale(this.zoom*(i.d/s.d-1),s.x,s.y),this.sx+=r,this.sy+=c,this.transform(),s=i)});const o=a=>{if(!e.delete(a.pointerId))return;if(e.size){s=t();return}if(this.dragging||a.type!=="pointerup")return;const i=this.image.getBoundingClientRect(),r=R0(this.zone),c=(a.clientX-i.left)/i.width*r.s+r.x,l=(a.clientY-i.top)/i.height*r.s+r.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const d=this.zone==="surface"?Po(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,a,i=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:a,live:i})}at(e){const t=R0(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,Iu(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const i of We)this.add({...i,zone:"surface"},i.id,"spot",i.name,i.desc,t.seen.includes(i.id));for(const i of ss){if(!oi(t,i))continue;const r=t.circles.includes(i.id);i.kind==="circle"?this.add(i,i.id,"circle",i.name+"归元阵",r?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",r):i.kind==="eye"?this.add(i,i.id,"spring",i.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):i.kind==="chest"&&!t.opened.includes(i.id)&&(je(i,e.position)<15||t.chapter===5)?this.add(i,i.id,"chest",i.name,"尚未开启的箱子。"):i.kind==="seal"&&t.chapter===1?this.add(i,i.id,"gem",i.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(i.kind)&&this.add(i,i.id,i.kind==="blade"?"sword":"home",i.name,"井下暗河。")}const s=Gs(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",Gs(t).goal,Gs(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=i=>i.kind==="spot"?"<span>"+i.label+"</span>":"",a=this.points.map((i,r)=>'<button class="map-mark mk-'+i.kind+(i.live?" known":" unknown")+'" style="'+this.at(i.p)+'" data-point="'+i.id+'" data-map="'+r+'" aria-label="'+i.label+'" title="'+i.label+'">'+qt(i.kind==="spot"?"circle":i.kind)+o(i)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",a+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+qt("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(i=>i.addEventListener("click",r=>{r.stopPropagation(),this.choose(this.points[+i.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(i=>i.id==="pin"||i.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=ne("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),a=je(e.p,s.loc),i=e.p.zone===s.loc.zone?a<1.5?"当前位置":"约 "+Math.round(a)+" 米":e.p.zone==="under"?"井下":"地表",r=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?We.findIndex(l=>l.id===(e.kind==="spot"?e.id:Po(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+zs(G(0,c),"landprints")+'</div><div class="small-title">'+[r,i].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",ne("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=R(this.sx,-e,e),this.sy=R(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/R0(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,a=this.wrap.getBoundingClientRect(),i=t===void 0?0:t-a.left-a.width*.5,r=s===void 0?0:s-a.top-a.height*.5;this.zoom=R(o+e,1,5.25),this.sx=i+(this.sx-i)*this.zoom/o,this.sy=r+(this.sy-r)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=R0(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?Po(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||Gs(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),ne("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const R1={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Le=(n,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+n+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",F0=(n,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+qt(n)+"</button>",Xo=(n,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+n+"</h2>",Cs=(n,e)=>'<div class="ledger"><span>'+n+"</span><b>"+e+"</b></div>",D1=n=>n.loc.zone==="under"?"地下暗河":Po(n.loc.x,n.loc.z).name,A0=(n,e,t=0,s=1,o=.01)=>'<input aria-label="'+n+'" data-opt="'+n+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',Xu=n=>'<div class="small-title">'+n+"</div>",Lt=(n,e,t="")=>Le(n,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),E1=n=>String(n).padStart(2,"0"),$u=n=>n.chapter>=5?"序章已完结":"序章 · 灰烬",_u=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab","锁定或解除锁定","准星键"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class Zu{constructor(e){this.g=e,this.panels=new Yu(e),this.atlas=new Ku(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",ne("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",ne("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const a=t.target.closest(".option-row");a&&!a.classList.contains("paper")&&this.panels.prefs.focus(Number(a.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const a=Number(s.value);switch(o){case"sun":e.photoHour=a,this.syncLook();break;case"light":e.r.atmosphere=a;break;case"lens":e.aperture=a;break;case"fov":e.camera.fov=a;break;case"zoom":e.camera.range=a;break;default:Object.assign(e.prefs,{[o]:a}),e.settings()}})}g;layer;atlas;panorama=new ju;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+Os.length+(e==="prev"?-1:1))%Os.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=ne("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+D1(e)+"　·　炼气 "+e.level+" 层　·　"+Zi(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?Lt("resume","继续游历")+t+Lt("new","重新启程"):Lt("new","进入石井村")}
      ${Lt("tour","十三景巡游")}
      ${Lt("options","设　　定")}
      ${Lt("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${F0("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",a=s.descending?"继续飞行":s.active?"落剑":"御剑",i=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",r=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Le("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Le("ride","<small>"+o+"</small>"+a,"","tour-index tour-ride")+'</nav><div class="tour-prompt">'+(s.active?i:r)+"</div>"}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+Xn()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+F0("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+Os.map((o,a)=>Le("tour","<small>"+E1(a+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===a?"<em>当前</em>":""),String(a),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Le("tour-open","前往此景　›","","ink-action")+Le("tour-origin","回到取景点","","paper-link")+Le("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=ne(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const i of this.layer.querySelectorAll(".tour-choice"))i.setAttribute("aria-pressed",String(i===e));const a=Os[t];o.innerHTML='<div class="panorama-title"><strong>'+a.place.name+"</strong><em>"+y0(a.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+E1(t+1)+"　／　13</div><p>"+a.place.desc+"</p></div>",s&&ne(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${Xo("暂歇",$u(t)+"　／　"+D1(t))}
    <div class="pause-list">
     ${Lt("play","继续游历","Esc")}
     ${Lt("map","舆　图","M")+Lt("pack","行　囊","B")+Lt("journal","见　闻","N")}
     ${Lt("options","设　定")+Lt("manual","操作指南")}
     ${Lt("rescue","返回归元阵")}
     ${Lt("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${Zi(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Le("minus","−")+Le("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${y0(t.hour)}　${pi(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${pe(t,"under")?Le("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${rn.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Le("locate",qt("compass")+"林洛","","chart-link")}${Le("focus-goal",qt("diamond")+"目标","","chart-link")}<span>${qt("circle")}归元阵</span><span>${qt("spring")}灵泉</span></div>
      <div class="map-links">${rn.filter(s=>t.circles.includes(s.id)).map(s=>Le("warp",qt("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${Xu("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Le("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${_u.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(R1).map(s=>Le("tab",R1[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+Xn()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+F0("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const a=i=>{const r=bl(t,i),c=i==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+K0(i)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+r.ore+"　铜钱 "+r.copper+"　·　攻击 +4</p>"+Le("upgrade","淬炼",i))+"</div>"};o=Xo("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+a("old")+(pe(t,"riverSword")?a("river"):"")}else if(s.kind==="eye")o=Xo("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+Cs("修为",t.xp+" / "+(t.level>=10?"圆满":$0(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Le("grow","打坐升层","","ink-action",t.level>=10||t.xp<$0(t));else{const a=y0(t.hour)+" "+pi(t.hour)+"　"+To[e.front].name;o=Xo(s.name,"归元阵　·　"+a)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Le("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+Pr.map(([i,r])=>Le("rest",r,String(i),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+rn.filter(i=>i!==s&&t.circles.includes(i.id)).map(i=>Le("warp",i.name,i.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Le("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Le("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],a=e.line===t.lines.length-1,i=a&&t.options.length?t.options.map(([r,c])=>Le("answer",r,c,"dialog-choice")).join(""):Le("next",a?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+i+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=y0(e.photoHour)+"　"+pi(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+F0("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${y0(e.photoHour)}　${pi(e.photoHour)}</span>${F0("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${Pr.map(([s,o])=>Le("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${Cs("时辰",A0("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${To.map((s,o)=>Le("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${Cs("明暗",A0("light",e.r.atmosphere,.25,2))}
       ${Cs("视野",A0("fov",e.camera.fov,25,82,1))}
       ${Cs("距离",A0("zoom",e.camera.range,.68,12))}
       ${Cs("虚化",A0("lens",e.aperture,0,2.4))}
       ${Le("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Le("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Le("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let a="";switch(s){case"title":a=this.titleScreen();break;case"play":e.touring&&(a=this.tourBar());break;case"album":a=this.album();break;case"help":a=this.pause();break;case"options":a=this.panels.draw();break;case"menu":a=this.menu();break;case"photo":a=this.photo();break;case"rest":a=this.rest();break;case"talk":a=this.dialogue();break;case"travel":a='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":a='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Le("reject","返回")+Le("yes","确认")+"</div></section>";break;case"lost":a='<div class="lost-copy">'+Xo("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Le("revive","回到"+Ve[t.last].name+"归元阵")+"</div>";break;case"intro":a=Le("skip","略过　›","","skip");break;case"ending":a='<div class="end-copy">'+Xo("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+Cs("山川志",t.seen.length+" / 13")+Cs("破敌",t.victories)+Cs("游历",Zi(t.elapsed))+"</div>"+Le("continue","继续游历")+"</div>";break}o.innerHTML=a+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}handle(e,t){const s=this.g,o=s.s;switch(ne(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const i=this.atlas.chosen;i&&(s.pin(i.id==="pin"?null:i.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+i.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),ne('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio?.draw(e,t.s),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=ne("#notice");s&&(s.hidden=!0)}}}const mn=y(),H1=y(),G1=y(),ba=y(),mt=y(),Hs=y(),c0=y(),ga=y(),Zn=y(),ds=new at,O1=ds.clone(),Ao=ds.clone(),Co=ds.clone(),l0=ds.clone(),B1=ds.clone(),V1=ds.clone(),Jn=ds.clone(),bn=ds.clone(),e0=y(0,-1,0),Gi=y(),gn=y();function Ju(n,e,t,s,o){const a=n.b;H1.set(.013*z(o*2.3)-.037*s,.904-.079*t+.008*T(o*3.1),-.025*t),a.hip.position.lerp(H1,e),a.hip.quaternion.slerp($(-.018,.493,-.039*s),e);for(const i of ls){const r=Xt(i),c=r>0,l=a[`thigh${i}`],h=a[`shin${i}`],d=a[`foot${i}`],u=c?-1.071:.099;G1.copy(l.position).applyQuaternion(a.hip.quaternion).add(a.hip.position),ba.set(c?-.021:.004,.11,c?.246:-.242),mt.subVectors(ba,G1);const f=R(mt.length(),.13,.854);mt.normalize(),Hs.set(c?.849:-.337,-.05,c?-.563:-1),Hs.addScaledVector(mt,-Hs.dot(mt)).normalize();const p=h.position.length(),g=d.position.length(),b=(f*f+p*p-g*g)/(2*f);c0.copy(mt).multiplyScalar(b).addScaledVector(Hs,dt(G(0,p*p-b*b))),ga.copy(mt).multiplyScalar(f).sub(c0),Ao.copy(a.hip.quaternion).invert(),Co.setFromUnitVectors(Zn.copy(h.position).normalize(),c0.normalize().applyQuaternion(Ao)),Ao.premultiply(Jn.copy(Co).invert()),l0.setFromUnitVectors(Zn.copy(d.position).normalize(),ga.normalize().applyQuaternion(Ao)),B1.copy(l0).invert().multiply(Ao).multiply($(0,u,-.006*r)),l.quaternion.slerp(Co,e),h.quaternion.slerp(l0,e),d.quaternion.slerp(B1,e);const m=.1*z(5.8*o+r)+.053*z(o*9.4);a[`robe${i}`].quaternion.slerp($((c?.138:.702)+.04*t,.047*r+s*.12,r*(.122+.137*t+m*.41)),e),a[`robeEnd${i}`].quaternion.slerp($(-.23-.72*t+m,.19*r+s*.194,r*(.1+.22*t)),e)}}function ef(n,e){const t=n.b;mn.set(0,.144,0),ds.identity();for(const o of[t.scabbard,t.body,t.hip])mn.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),ds.premultiply(o.quaternion);const s=z(E*e);O1.copy($(E/2,0,0)),t.weapon.position.copy(mn).lerp(ba.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*z(2*E*e),t.weapon.position.y+=.431*z(2*E*e),t.weapon.scale.copy(t.scabbard.scale).lerp(ba.set(2.626,1.836,1.74),e),V1.setFromAxisAngle(e0,s*2.21),t.weapon.quaternion.copy(ds).slerp(O1,e).multiply(V1),t.tassel.rotation.set(-.068-.12*z(9*n.animTime)*e,.197*e,.272*z(7*n.animTime)*e)}function tf(n){const e=n.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),n.armed=n.sword=n.airborne=!1,n.speed=n.air=0,n.carry.progress=0,n.movement.reset(),n.action("idle",0),n.pose(0)}function sf(n,e,t,s,o,a,i){const r=n.b;n.armed=!1,n.speed=0,n.airborne=!1,n.guard=0,n.hit=0,n.action("idle",0),n.pose(e);const c=j(.071,.93,s),l=j(.14,.94,s),h=.041*z(t*5.71)+.026*T(t*8.3),d=T(t*2.7);r.root.rotation.set(a*l,0,-i*.413*l),Ju(n,l,o,i,t),r.body.quaternion.slerp($(-.118-.428*o+.018*d,-.429+.253*i,-.142*i),l),r.neck.quaternion.slerp($(.078+.17*o,-.057*i,.084*i),l),r.head.quaternion.slerp($(.021+.213*o-.57*a,-.056-.559*i,.183*i+.041*d),l),r.knot.rotation.set(-.264-.791*o+h,.17*i,.053*d),r.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*i,.158*d),r.strap.rotation.set(.41+.21*o+.27*h,i*.44,.201-.29*i);for(const f of ls){const p=Xt(f),g=r[`upper${f}`],b=r[`cap${f}`],m=r[`fore${f}`],v=r[`hand${f}`],w=z(s*E),k=o*o;p<0?(Gi.set(-.057-.043*o-.115*w,.237-.041*o+.021*d+.047*w,-.289-.121*o-.042*w),Gi.x-=.061*i,Hs.set(-.91,-1,.13),gn.set(.194-.128*o+i*.181,.948-.114*k,-.224-.439*k)):(Gi.set(.104+.237*o+.267*w,.051+.101*o+.077*i+.023*d+.189*w,.229+.207*o-.17*w),Hs.set(.786,-.846-.266*o,.391),gn.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const x=G(c,.859*w),S=R(mt.subVectors(Gi,g.position).length(),.136,.567);mt.normalize(),Hs.addScaledVector(mt,-mt.dot(Hs)).normalize();const M=(S*S+.303**2-.266**2)/(2*S);c0.copy(mt).multiplyScalar(M).addScaledVector(Hs,dt(G(0,.303**2-M*M))),ga.copy(mt).multiplyScalar(S).sub(c0),Co.setFromUnitVectors(Zn.copy(m.position).normalize(),c0.normalize()),l0.setFromUnitVectors(e0,ga.normalize().applyQuaternion(Ao.copy(Co).invert()));const q=mt.copy(gn).normalize().applyQuaternion(Ao.copy(Co).multiply(l0).invert());bn.setFromUnitVectors(e0,q),bn.multiply(Jn.setFromAxisAngle(e0,p<0?-.432-.41*o:.216)),g.quaternion.slerp(Co,x),m.quaternion.slerp(l0,x),v.quaternion.slerp(bn,x),mt.copy(e0).applyQuaternion(g.quaternion),mt.y-=.35,b.quaternion.identity().slerp(Jn.setFromUnitVectors(e0,mt.normalize()),.45)}const u=n.mat.uniforms;u.uGrasp.value.set(.17+.164*o,.162+.74*c),u.uSeal.value=c,u.uSteel.value=c*.68,u.uWisps.value.set(i*.011,.001+.004*o,.004+.019*o),u.uMuscle.value.x=.29*o,u.uFocus.value.set(i*.012,-.0026-.0014*o),r.weapon.parent!==r.root&&r.root.add(r.weapon),ef(n,c)}const U1=y(),Oi=y(),vn=y(0,1,0),$o=y(),C0=y(),yn=y(),of=n=>Math.hypot(n.x/143,(n.z+34)/136),W1=124;function N1(n,e,t){const s=n.support(e,t);if(!n.limit(e,t)||s<n.water(e,t)-.017||n.blocked(e,t,s+.04,.449,2.07)||Rs(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const a=B*o/6;if(W(n.support(e+T(a)*.482,t+z(a)*.482)-s)>.226)return null}return y(e,s,t)}function af(n,e,t){const s=je(e,t),o=Math.ceil(s/.182),a=e.clone();for(let i=0;i<o;i++){a.lerpVectors(e,t,(i+1)/o);const r=n.support(a.x,a.z);if(W(a.y-r)>.29||n.blocked(a.x,a.z,r+.065,.36,1.7))return!1}return!0}function Q1(n,e=!1){const t=n.position,s=n.world.land,o=t.clone().addScaledVector(n.ride.velocity,e?0:.197),a=N1(s,o.x,o.z);if(a)return a;for(let i=.61;i<(e?6.11:23.87);i+=.67){const r=Math.ceil(B*i/.8);for(let c=0;c<r;c++){const l=n.camera.yaw+E*Math.ceil(c*.5)*(c%2?-2:2)/r,h=o.x+z(l)*i,d=o.z-T(l)*i,u=N1(s,h,d);if(!(!u||e&&!af(s,t,u))&&!n.people.all.some(({a:f})=>f.model.visible&&je(f.pos,u)<.87))return u}}return null}function nf(n,e,t,s,o,a=2.25){const i=_(42,8+o*1.307);let r=Rs(n,e,1.72)+a;for(let c=1.27;c<=i;c+=1.32){const l=Rs(n+t*c,e+s*c,1.576+c*.044)+a,h=j(i,i*.06,c);r=G(r,P(Rs(n,e,.114),l,h))}return r}class rf{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new tc;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=Ml(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,tf(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=Q1(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+je(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=G(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=Q1(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=je(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(vn,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=_(W1,G(o.y+12.3,Rs(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,a=this.elapsed-this.steps;if(a<0)return s.yaw=ws(s.yaw,Ue(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const i=z(E*R(a/.354));this.form=j(.037,.766,a),s.yaw=this.heading=ws(s.yaw,o.yaw,6.3,t);const r=P(this.target.y,this.high,j(.266,1.626,a));return s.pos.copy(this.target),s.pos.y=r+1.238*z(E*R((a-.138)/.763))-.057*i,s.b.hip.position.y-=.086*i,this.pitch=he(this.pitch,.173*z(E*R(a/1.709)),7.6,t),e.input.lookY||(o.pitch=he(o.pitch,_(this.startPitch,-.231),2.91,t)),a>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=R(this.elapsed/this.steps),a=j(0,1,o);this.shadow=G(this.shadow,Rs(P(this.from.x,this.target.x,a),P(this.from.z,this.target.z,a),1.54)+2.34);for(let i=1;i<7;i++){const r=P(a,1,i/7);this.shadow=G(this.shadow,Rs(P(this.from.x,this.target.x,r),P(this.from.z,this.target.z,r),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=_(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,a),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=R(this.elapsed/this.steps);this.form=j(1.01,.637,o);const a=j(0,.91,o);s.pos.lerpVectors(this.from,this.target,a),s.pos.y+=.737*z(j(.48,.98,o)*E),e.camera.pitch=he(e.camera.pitch,this.restAngle,4*a,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=he(this.bank,0,5,t),this.boost=he(this.boost,0,9,t),this.pitch=he(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:a}=e,i=s.pos,r=o.moveX,c=o.moveZ,l=J(r,c),h=this.age,d=(o.down("run")||o.joyRun)&&l>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=he(this.boost,d?1:0,4.8,t);const u=a.yaw;C0.set(T(u)*r+z(u)*c,0,z(u)*r-T(u)*c);const f=of(i);if(f>.85){yn.set(i.x/143,0,(i.z+34)/136).normalize();const Q=j(.85,1.023,f),I=G(0,yn.dot(C0));C0.addScaledVector(yn,-I*Q-.47*j(.93,1.06,f))}const p=12.7+this.boost*16.31,g=l>.022?4.23:4.83,b=this.velocity;b.x=he(b.x,p*C0.x,g,t),b.z=he(b.z,p*C0.z,g,t);let m=J(b.x,b.z);const v=j(.1,6.3,m),w=m>.37?Ue(b.x,-b.z):this.heading,k=R(Ke(w-this.heading),-.849,.849);this.bank=he(this.bank,R(2.37*k,-1,1)*v,5.75,t),this.heading=s.yaw=ws(this.heading,w,7.97,t);const x=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=R(this.high+x*t*(14.3+this.boost*9.29),-6,W1),x&&(this.high=R(this.high,i.y-7.61,i.y+12));const S=m>.627?b.x/m:0,M=m>.627?b.z/m:0,q=nf(i.x,i.z,S,M,m,2.36),F=Rs(i.x+b.x*t,i.z+b.z*t,1.531)+1.32,L=G(q,F,this.high+.131*z(h*1.724)+.051*z(h*3.133))-i.y,A=R(L*(L>0?4.17:2.01),-17,25.5);b.y=he(b.y,A,L>0?9.4:5.53,t);const D=i.y+b.y*t,H=j(-.14,1.21,D-F),V=H<1?H:1;i.x+=b.x*t*V,i.z+=b.z*t*V,i.y=D,V<1&&m>2&&(b.x*=1-t*2.536*(1-V),b.z*=1-t*2.536*(1-V)),this.pitch=he(this.pitch,.031+.3*R(b.y/20,-1,1)-.067*v+.013*z(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:a}=e,i=a.cam;this.age;const r=this.form,c=this.speed,l=R((1.3-i.aspect)/.71),h=s.yaw,d=z(s.pitch),u=T(s.pitch),f=s.range+r*(1.313+c*.715+this.boost*.948)+l*.67,p=P(s.shift*(1-l*.62),.18*l,r);U1.set(T(h),0,z(h)),$o.set(-z(h)*u,-d,T(h)*u),Oi.copy(o.pos).addScaledVector(vn,P(s.lift,1.063,r)).addScaledVector(U1,p-.173*r*this.bank),this.pivot.lerp(Oi,1-Math.exp(-t*17.3)),this.pivot.y=R(this.pivot.y,Oi.y-.36,Oi.y+.36);let g=e.world.c.cameraDistance(this.pivot,$o,f),b=0;if(r>.37){const v=j(.37,.95,r);for(let w=.23;w<g+.19;w+=.227){const k=this.pivot.x+$o.x*w,x=this.pivot.z+$o.z*w,S=(Rs(k,x,.293)+.55-(this.pivot.y+$o.y*w))/w;if(S>.42){g=_(g,G(.298,w-.34));break}b=G(b,S*v)}}this.chase=_(g,he(this.chase,g,6.29,t)),this.ramp=G(b,he(this.ramp,b,3.28,t));const m=this.chase;i.position.copy(this.pivot).addScaledVector($o,m),i.position.y+=this.ramp*m,i.lookAt(this.pivot),i.rotateZ(-.057*this.bank*r*e.prefs.shake),i.fov=R(s.fov+l*7+r*(.72*c+this.boost*9.231),27,84),i.updateProjectionMatrix(),i.updateMatrixWorld(),o.opacity=j(.39,1.07,m),o.mat.uniforms.uFade.value=o.opacity,a.uniforms.uPlayer.value.copy(o.pos),a.uniforms.uLantern.value.copy(o.pos).addScaledVector(vn,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:j(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=he(this.speed,R(this.velocity.length()/26),9,t),sf(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}function cf(n,e){let t=0;for(let s=0;s<n.length;s++){const o=n[s],a="，。‘’“”、？！…".includes(o),i=o.charCodeAt(0),r=a?.24:.153+.061*(i*7%23)/23;if(e>=t+r){t+=r;continue}if(a)return 0;const c=(e-t)/r;return(.29+i%17/25)*(.14+.86*z(E*j(0,1,c)))}return 0}const _o=y(),xn=y(),Y1=y(),wn=y(),kn=y();function I1(n,e){return e.copy(n.pos).addScaledVector(lf,n.model.scale.y*(n.role==="elder"?1.614:1.641))}const lf=y(0,1,0);function K1(n){n.mat.uniforms.uSpeak.value=0,n.tilt=0,n.look=0}class hf{direction=y();offset=y();timer=0;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){K1(e.actor),this.partner&&K1(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:a,offset:i}=this;a.copy(s.pos).sub(t.pos),a.y=0,a.lengthSq()<.001&&a.set(z(t.yaw),0,-T(t.yaw)),a.normalize();const r=e.r.cam.aspect,c=je(s.pos,t.pos),l=R(c*1.063,1.33,2.487)+(o?.206:0);I1(t,_o);const h=t===e.actor?-1:1;Y1.set(-a.z*h,0,a.x*h);let d=-1e5,u=o?1:this.half;const f=R(Ue(.66,c),.32,.749);for(const p of[u,-u])for(const g of[f,f+.24,f+.53,.926,1.211]){xn.copy(a).multiplyScalar(T(g)).addScaledVector(Y1,p*z(g)).normalize();const b=e.world.c.cameraDistance(_o,xn,l),m=2.1*_(1,b/l)-W(g-f)*.68-(p===u?0:.47);m<=d||(d=m,this.half=p,this.span=b,i.copy(xn))}this.height=(o?1.287:t===e.actor?.91:1.012)*G(1,_(1.58,1.15/r)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:a,r:i}=e,r=e.talking,c=o.get(r.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),a.frame(t);return}this.partner=c;const[l,h]=r.lines[e.line],d=l==="林洛"?s:c,u=d===s?c:s;this.prior!==e.line&&(this.timer=0,this.prior=e.line);const f=this.timer+=t,p=Ue(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=ws(s.yaw,p,13,t),s.look=.036*z(e.time*.93);const g=cf(h,f-.066),b=j(0,.17,f)*j(h.length*.202+.28,h.length*.202-.136,f),m=he(d.mat.uniforms.uSpeak.value,g,24,t),v=.038*z(f*6.91)*b+.061*z(E*j(0,.37,f))+.017*g,w=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=R(Ue(w,G(1,je(s.pos,c.pos))),-.254,.267)*.86-(d===s?v:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=d===c?v:-s.tilt*.56,c.b.head.rotation.z+=.044*z(f*1.67);for(const L of[s,c]){const A=L===d,{b:D,mat:H}=L;H.uniforms.uSpeak.value=A?m:0,D.neck.rotation.x-=A?.27*v:0,D.body.rotation.x-=A?.022*b:0;const V=A?j(.13,.73,f)*j(2.61,1.19,f)*(.73+.224*z(4*f)):0;D.upperL.rotation.x+=.365*V,D.upperL.rotation.z-=.113*V,D.foreL.rotation.x+=.979*V,D.foreL.rotation.y+=.218*V,D.handL.rotation.z-=.673*V,D.handL.rotation.y-=.571*V,H.uniforms.uFocus.value.y=L===s?R(s.tilt*.018,-.007,.007):R(-s.tilt*.024,-.007,.007)}this.focus!==d&&this.select(e,d,u),I1(d,_o);const k=this.span,x=k*(1-.055*j(0,6,e.sceneTime)),S=this.height,M=i.cam,q=M.aspect,F=R((q-.55)/1.16);wn.copy(_o).addScaledVector(this.offset,x),wn.y+=R(this.tilt,-.19,.22)+.014*z(e.time*.83),kn.copy(_o).addScaledVector(this.direction,.166*F+.012),kn.y-=S*(q<1?.194:.173),M.position.copy(wn),M.fov=R(360/E*Math.atan(S/(2*k)),23,72),M.updateProjectionMatrix(),M.lookAt(kn),M.updateMatrixWorld();const C=_o.applyMatrix4(M.matrixWorldInverse);i.displayPass.uniforms.lens.value.set(-C.z-.054,.97),i.uniforms.uPlayer.value.copy(s.pos),i.uniforms.uLantern.value.copy(s.pos),i.uniforms.uLantern.value.y+=.84}}const X1=n=>(n+24)%24,df=(n,e)=>W(Ke(n-e));class uf{constructor(e){this.r=e;const t=this.world=new l3(e),s=this.actor=new si(e,e.root,"hero","林洛"),o=this.input=new Md(e.gl.domElement),a=this.camera=new dl(e,s,t.land),i=this.events;this.ride=new rf(e),this.people=new Pd(e,t,i),this.markers=new Vd(e,t),this.battle=new Kd(e,e.root,s,t.land,o,a,this.s,this.prefs,i),this.hud=new Jd(e,o,this.battle,this.prefs,i),this.fx=new xu(this),this.ui=new Zu(this),this.audio=new Mu(this),i.onSignal=r=>{this.fx.signal(r),this.audio.signal(r)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=r=>this.key(r),i.onDeath=()=>this.lost(),i.onBoss=()=>{this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},i.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;dialogue=new hf;ride;world;actor;camera;input;events=new Ud;people;markers;s=_i();saved=qd();prefs=Td();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=Ve.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return Th(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*qn),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutPos=y();cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,yl(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=Ve[e]||Ve.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const a=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;vl(a)?(this.saved=structuredClone(a),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="talk"&&e!=="talk"&&this.dialogue.end(this),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+Os.length)%Os.length,s=Os[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=_i();o.seen=We.map(a=>a.id),o.cleared=vr.map(a=>a.id),o.opened=ss.filter(a=>["chest","ore","herb"].includes(a.kind)).map(a=>a.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):_i();this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&this.events.tip("重返 · "+(this.zone==="under"?"地下暗河":Po(this.position.x,this.position.z).name))}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,a=this.actor,i=this.battle;let r=e.x,c=e.z;(!o.limit(r,c)||o.blocked(r,c,o.support(r,c)+.16,.241,1.46))&&(r=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=i.c=o,i.zone=e.zone,a.floor=o.sole,a.yaw=t,a.pos.set(r,o.support(r,c),c),a.stepLift=[0,0],this.s.loc={x:r,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&je(a.pos,this.s.pin)<3.55&&(this.s.pin=null),i.sync(s),a.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode!=="travel"){if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(){this.sceneTime>.388&&this.transitioning&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),this.sceneTime>=1.11&&(this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=Ve[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=wt(e),e.mp=Qt(e),e.doses=E0(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||pe(e,t)),this.battle.energy=Bs(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=X1(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=$0(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=wt(e),e.mp=Qt(e),this.battle.energy=Bs(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=bl(t,e);if(!(e==="river"&&!pe(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=K0(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!pe(this.s,"riverSword")||(this.s.weapon=e,this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(nt(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=Mt.find(a=>a.token===e.id);e.id==="valleyBox"?(nt(t.flags,"cup"),t.doses=E0(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;nt(t.flags,e.id);const s=ua(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&je(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(nt(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=eu(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=ua(s)>=3?2:1,s.target="main",s.pin=null,nt(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=_(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!pe(s,"salve")&&s.herbs>=3?(s.herbs-=3,nt(s.flags,"salve"),s.xp+=57,s.doses=E0(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(nt(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&pe(s,"answer")&&!pe(s,"letterDone")?(nt(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(nt(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(nt(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(nt(s.flags,"record"),pe(s,"riverSword")||(s.target="spring")),t==="memory"&&!pe(s,"ember")&&(nt(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(Ve.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const a=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&je(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let i,r=1/0;for(const c of ss){if(c.zone!==this.zone||!oi(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||a&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=je(s,c);if(l>c.range||W(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=df(Ue(c.x-s.x,s.z-c.z),this.camera.yaw);let d=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(d-=.84),c.kind==="forge"&&e.chapter>=4&&(d-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(d-=.73),c.kind==="ember"&&pe(e,"ember")&&(d+=1.42),d>=r)continue;let u=c.name;c.kind==="person"&&(u="交谈 · "+c.name),c.kind==="circle"&&(u=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(u="修炼 · 灵泉之眼"),c.kind==="chest"&&(u="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(u="采集 · "+c.name),c.kind==="well"&&(u="沿古井下到暗河"),c.kind==="seal"&&(u="净化 · "+c.name),c.kind==="forge"&&(u="淬炼兵器"),c.kind==="ember"&&(u="拾起旧火钳"),c.kind==="blade"&&(u="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(u="查看 · "+c.name),i={id:c.id,label:u,at:y(c.x,s.y,c.z)},r=d}return i}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=Ve[e.id];if(t)switch(t.kind){case"well":this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),nt(this.s.flags,"under"),pe(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null,this.events.tip("井底回声","水流最深处，有一线若隐若现的剑光。",!0)});break;case"rope":this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}nt(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=Po(s.x,s.z);if((o.id==="square"||o.id==="well"||je(s,o)<o.r||o.id==="bridge"&&Ze(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){nt(t.seen,o.id),t.xp+=12;const i=t.seen.length===We.length;i&&(t.xp+=128,t.copper+=100,nt(t.flags,"atlas")),this.events.tip(i?"山川志 · 十三景齐集":"初至 · "+o.name,i?"踏遍石井村　·　修为 +140　·　铜钱 +100":"山川志 "+t.seen.length+" / 13　·　修为 +12",i),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&je(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.cutPos.set(1.23,37.31,-104),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.setMode("intro")}endScene(){const e=this.people.get("father");e.model.visible=!1,e.pos.set(Ve.father.x,12,Ve.father.z),e.action("idle",0),this.camera.reset(-.66,-.09),this.land({x:1.49,z:-103.6,zone:"surface"},-2.45,!0),this.speak("ashes")}renderScene(e){const{r:t,actor:s,camera:o,sceneTime:a}=this,i=this.people.get("father"),r=this.battle.all.find(d=>d.boss).a,c=j(0,1.47,a),l=j(1.38,3.26,a),h=1.22;i.model.visible=!0,i.pos.set(P(-2.57,h,c),37.32,-104.36),i.yaw=P(E/2,.18,c),i.speed=3.42*(1-c),i.action(a>1.36?"death":"idle",l),i.pose(e),s.action(a>1.27?"break":"idle",.39*j(1.27,2.81,a)),s.pose(e),r.model.visible=a<2.39,r.pos.set(.94,37.31,-106.12),r.yaw=E,r.opacity=1-j(1.41,2.28,a),r.action("lunge",j(.5,2.31,a)),r.pose(e),a>=1.37&&a-e<1.37&&(this.events.cue("impact",y(1.25,38.42,-104.57),2.6),this.sound("clash")),t.cam.position.set(4.08+.48*l,38.69-.41*l,-102.02-.7*l),t.cam.lookAt(1.12,38.37-.49*l,-104.411),t.cam.updateMatrixWorld(),a>4.29&&(r.model.visible=!1,this.endScene())}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*z(s*.071));const a=o.pos,i=.741+.037*z(s*.12),r=-1.47*_(1,t.cam.aspect/1.53),c=z(i),l=T(i),h=3.48+.278*z(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const u=a.x+l*r,f=a.z+c*r;d.position.set(u-c*h,a.y+1.649+.053*z(s*.31),f+l*h),d.lookAt(u+c*14,a.y+2.22,f-l*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(a),t.uniforms.uLantern.value.copy(a);for(const p of this.markers.entries)p.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,a=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(a,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:a,camera:i}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),je(s.pos,Os[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const r of["realm","arts","gear","settings"])if(t.hit(r)){this.openTab(r);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const r=pa(a);r&&!o.threatened&&(i.yaw=Ue(r.x-s.pos.x,s.pos.z-r.z),i.pitch=-.057),r||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(i.look(t),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,a.elapsed+=e,this.prefs.clock&&(a.hour=X1(a.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?_(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=R(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const a=this.mode;if(a==="title")this.titleFrame(t);else if(a==="photo")this.photoTick(t);else{if(a==="play"?this.playFrame(t):a==="travel"?this.transition():a==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(a)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);a==="talk"&&this.talking?this.dialogue.frame(this,t):a==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const i=s.shelter,r=s.cam.position;i.begin(),i.feet(this.actor,r);for(const c of this.battle.all)c.active&&i.feet(c.a,r);if(this.zone==="surface")for(const c of this.people.all)i.feet(c.a,r);s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const a=e.startsWith("cave"),i=Ni[e]||Ve[e]||fa[e],r=t??(a?0:i.x),c=s??(a?Number(e.slice(4)||5.6):i.z),l=a?"under":Ni[e]?"surface":Ve[e]?.zone||fa[e]?.zone||"surface",h=o??(Ni[e]?.look??0)*E/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:r,z:c,zone:l},h)}}const $1=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],ff=n=>new Promise((e,t)=>{new J1().load(ti("media/"+n+".webp"),s=>{s.colorSpace=n.endsWith(".nor")?Sn:tr,s.wrapS=s.wrapT=ei,s.anisotropy=n.includes("leaf")||n==="flower"||n==="grove"?2:4,n==="sky"&&(s.wrapT=zn),n==="canopy"&&(s.wrapS=s.wrapT=zn,s.colorSpace=Sn,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+n)))});async function pf(n){const e=[...$1,...$1.map(i=>i+".nor"),"leaf","grove","flower","sky","faces","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function a(){for(;o.length;){const i=o.shift();s[i]=await ff(i),n(++t/e.length)}}return await Promise.all(Array.from({length:6},a)),s}const Bi=n=>{const e=new G0(n,n,O0);return e.format=Jl,e.compareFunction=oc,e.magFilter=e.minFilter=f0,new ao(n,n,{depthTexture:e,depthBuffer:!0,generateMipmaps:!1})},_1=n=>new va(-n,n,n,-n,.1,670),ee=n=>({value:n});class mf{constructor(e,t,s,o,a){this.maps=t,this.scans=s,this.gl=new sc({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const r={type:this.gl.extensions.has("EXT_color_buffer_float")?$l:_l,generateMipmaps:!1};this.sceneTarget=new ao(4,4,{...r,depthTexture:new G0(4,4,O0)}),this.waterTarget=new ao(4,4,{...r,depthTexture:new G0(4,4,O0)}),this.resolvePass=new qe({uniforms:{src:ee(this.sceneTarget.texture),depth:ee(this.sceneTarget.depthTexture)},vertexShader:hi,depthTest:!0,depthWrite:!0,depthFunc:Zl,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new ao(4,4,{...r,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new Qh(this.root,a,r.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,uSkyField:ee(o),uProbeStrength:ee(o?1:0),uScene:ee(this.sceneTarget.texture),uSceneDepth:ee(this.sceneTarget.depthTexture),uVP:ee(new rs),uClip:ee(new Pt(this.cam.near,this.cam.far)),uScreen:ee(new Pt(1,1)),uWakes:ee(Array.from({length:7},()=>new no(0,0,-30,0))),uTime:ee(0),uDay:ee(1),uRain:ee(0),uSun:ee(1),uCave:ee(0),uQuality:ee(2),uLight:ee(y(-.63,.79,.35).normalize()),uSky:ee(y(.062,.28,.66)),uHorizon:ee(y(.73,.86,1)),uLampGrid:ee(null),uEvening:ee(0),uClouds:ee(t.sky),uDirect:ee(y(1.6,1.44,1.15)),uAmbient:ee(y(.45,.49,.55)),uPlayer:ee(y()),uFlame:ee(y(12.2,13.5,-10.8)),uAura:ee(y()),uLantern:ee(y()),uFlash:ee(0),uMagic:ee(y()),uFarMap:ee(this.far.depthTexture),uCloseMap:ee(this.close.depthTexture),uFarProj:ee(new rs),uCloseProj:ee(new rs),uTexel:ee(new Pt),tLeaf:ee(t.leaf),tGrove:ee(t.grove),tFlower:ee(t.flower)},this.plantDepth=Mh(this),this.leafDepth=new qe({uniforms:this.uniforms,vertexColors:!0,side:ot,colorWrite:!1,vertexShader:Tr,fragmentShader:ac+"void main(){if(readLeaf().a<.43)discard;gl_FragColor=vec4(1.);}"}),this.bloomPass=new qe({uniforms:{inputTex:ee(null),axis:ee(new Pt),threshold:ee(.8)},depthTest:!1,depthWrite:!1,vertexShader:hi,fragmentShader:hh}),this.airPass=new qe({uniforms:{...this.uniforms,eye:ee(y()),worldRay:ee(new rs),depthTex:ee(this.sceneTarget.depthTexture)},vertexShader:hi,fragmentShader:uh,depthTest:!1,depthWrite:!1}),this.displayPass=new qe({uniforms:{lens:ee(new Pt),airTex:ee(this.airTarget.texture),airCell:ee(new Pt),airEnabled:ee(1),inputTex:ee(this.sceneTarget.texture),depthTex:ee(this.sceneTarget.depthTexture),bloomTex:ee(this.bloomB.texture),pixel:ee(new Pt),clipRange:ee(new Pt(this.cam.near,this.cam.far)),sunUV:ee(y()),intensity:ee(1),bloomAmount:ee(.11),vignette:ee(1),damage:ee(0),quality:ee(2),exposure:ee(.96),cave:ee(0)},vertexShader:hi,fragmentShader:dh,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new sh;root=new Vi;water=new Vi;effects=new Vi;resolvePass;waterTarget;cam=new or(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new qe({colorWrite:!1,side:ot,vertexShader:V0,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});plantDepth;leafDepth=new qe;closeCam=_1(29);farCam=_1(224);far=Bi(4096);close=Bi(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;sceneTarget;airTarget;airPass;bloomA;bloomB;blitCamera=new va(-1,1,1,-1,0,1);quad=new Dt(new Ws(2,2),new qe);bloomPass;displayPass;stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e];if(t!==this.far.width||s!==this.close.width){this.far.dispose(),this.close.dispose(),this.far=Bi(t),this.close=Bi(s),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const o=this.gl.getRenderTarget();for(const a of[this.far,this.close])this.gl.setRenderTarget(a),this.gl.clear();this.gl.setRenderTarget(o)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,a=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),i=Math.max(2,Math.round(e*a)),r=Math.max(2,Math.round(t*a));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(i,r,!1),this.sceneTarget.setSize(i,r),this.waterTarget.setSize(i,r),this.uniforms.uScreen.value.set(i,r);const c=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(i/c)),Math.max(1,Math.floor(r/c)));const l=this.quality>2?3:c;this.airTarget.setSize(Math.max(1,Math.ceil(i/l)),Math.max(1,Math.ceil(r/l))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/i,1/r)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:a=16777215,brightness:i=1,normal:r=.72,scale:c=1,gray:l=0,tri:h=0,gloss:d=.1,emission:u=0}=t,f={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7},p=new qe({name:e,vertexColors:!0,side:ot,vertexShader:V0,fragmentShader:nh,uniforms:{...this.uniforms,uAge:ee(f[e]||0),uBase:ee(o?this.maps[o]:null),uDetail:ee(o?this.maps[o+".nor"]:null),uTint:ee(new Kt(a).multiplyScalar(i)),uNormalAmp:ee(r),uTiling:ee(o?c:0),uGray:ee(l),uTri:ee(h),uGloss:ee(d),uEmission:ee(u)}});return this.mats.set(e,p),p}leaves(){return new qe({name:"Canopy",vertexShader:Tr,fragmentShader:lh,side:ot,vertexColors:!0,uniforms:this.uniforms})}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=ee(this.maps[s]),e["n"+t]=ee(this.maps[s+".nor"])}return new qe({name:"Mountain floor",vertexShader:rh,fragmentShader:ch,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:a,fill:i,key:r,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:j(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-j(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(a),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),o.shade).multiply(i),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),o.shade).multiply(i),s.uAmbient.value.set(.401,.458,.554).multiply(i),s.uDirect.value.set(2.85,2.339,1.84).multiply(r),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(a)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const a=this.gl,i=this.uniforms.uLight.value;e.position.copy(i).multiplyScalar(310),e.lookAt(0,0,0);const r=2*e.right/t.width,c=s.clone().applyQuaternion(e.quaternion.clone().invert());c.x=Math.round(c.x/r)*r,c.y=Math.round(c.y/r)*r,c.applyQuaternion(e.quaternion),e.position.add(c),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a.setRenderTarget(t),a.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,a.render(this.root,e),e.layers.set(2),this.root.overrideMaterial=this.leafDepth,a.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,a.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,a=this.cam,i=this.uniforms;this.frame++,i.uTime.value=e,this.air.sky.visible=i.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const r=a.getWorldDirection(y());if(!i.uCave.value&&(this.shelter.update(this),this.air.prepare(o,a,e,this.quality,i.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),i.uFarProj.value),this.farDirty=!1,this.lastLight.copy(i.uLight.value)),this.quality>0)){const g=a.position.clone().addScaledVector(r,14);this.shadows(this.closeCam,this.close,g,i.uCloseProj.value)}const c=o.info.render.calls;o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,a),i.uCave.value||this.air.composite(o,a,this.sceneTarget);const l=this.displayPass.uniforms,h=this.bloomPass.uniforms,d=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;d===this.waterTarget&&(o.setRenderTarget(d),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),i.uVP.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,a)),this.effects.children.length&&o.render(this.effects,a),l.inputTex.value=d.texture;const u=this.quality>0;if(l.airEnabled.value=u&&i.uSun.value>.05?1:0,l.airEnabled.value){const g=this.airPass.uniforms;g.depthTex.value=d.depthTexture,g.eye.value.copy(a.position),g.worldRay.value.copy(a.matrixWorld).setPosition(0,0,0).multiply(a.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}u&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),h.inputTex.value=d.texture,h.axis.value.set(1.55/this.bloomA.width,0),h.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),h.inputTex.value=this.bloomA.texture,h.axis.value.set(0,1.55/this.bloomB.height),h.threshold.value=0,o.render(this.quad,this.blitCamera)),l.bloomAmount.value=u?.094*this.glow:0,l.vignette.value=this.vignette,l.quality.value=this.quality,l.damage.value=s,l.exposure.value=this.atmosphere*P(1.35,.91,i.uDay.value),l.depthTex.value=d.depthTexture;const f=i.uLight.value,p=f.clone().multiplyScalar(300).add(a.position).project(a);l.sunUV.value.set(p.x*.5+.5,p.y*.5+.5,r.dot(f)),l.intensity.value=u?i.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-c,this.stat.faces=o.info.render.triangles}}async function bf(){const n=ne("#load");let e=0,t=0,s=0,o=0;function a(){const b=e*.47+t*.28+s*.12+o*.13;ne("#percent").textContent=Math.round(b*100)+"%",ne("#progress-fill").style.transform="scaleX("+b+")"}const[i,r,c,l]=await Promise.all([pf(b=>{e=b,a()}),kh(b=>{t=b,a()}),ih().then(b=>(s=1,a(),b)),Promise.all([bh(),th()]).then(([b])=>(o=1,a(),b))]),h=ne("#world"),d=new mf(h,i,r,c,l),u=new uf(d);let f=performance.now(),p=f;const g=b=>{const m=u.prefs.fps;if(m&&b+.66<p){requestAnimationFrame(g);return}p=m?Math.max(b-1e3/m*.85,p)+1e3/m:b;const v=Math.max(1e-4,(b-f)/1e3);f=b,u.frame(v),requestAnimationFrame(g)};h.addEventListener("webglcontextlost",b=>{b.preventDefault(),u.mode==="play"&&u.pause(),n.hidden=!1,n.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),u.frame(.001),n.hidden=!0,requestAnimationFrame(g)}bf().catch(n=>{const e=ne("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',ne("p",e).textContent="请使用支持 WebGL 2 的现代浏览器。"+String(n.message),console.error(n)});
