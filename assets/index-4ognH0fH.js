import{s as j,c as E,m as O,f as fe,V as y,a as k,b as T,T as B,P as A,d as U,h as ae,e as W,n as H1,g as Ze,i as je,j as Ut,k as ee,l as b2,o as ud,p as Ce,t as Ys,q as Ne,r as he,u as Ge,v as oe,w as b0,x as So,y as y2}from"./anatomy-BfkSgpwJ.js";import{B as t0,a as Jt,F as l0,V as nt,M as vt,S as Pe,N as md,b as ot,A as Ah,P as Ts,c as Ph,I as Fs,C as mt,Q as Te,G as V0,E as Ks,d as Ct,D as ja,R as Gl,H as Lh,e as Et,f as fn,L as qo,g as gd,O as pr,W as ns,h as ra,i as qa,U as ca,j as Vt,k as Ol,l as Yc,m as Ch,n as vd,o as bd,p as ur,q as Ta,r as Wl,s as Dh,t as Ji,u as cs,T as Rh,v as Hl,w as _c,x as Tt,y as Bt,z as yd,J as Vh,K as la,X as x2,Y as xd,Z as wd,_ as kd,$ as zd,a0 as Sd,a1 as Md,a2 as jd,a3 as w2,a4 as _n,a5 as qd,a6 as k2,a7 as Td,a8 as Fd,a9 as Ad,aa as Pd,ab as Ld,ac as Eh,ad as Uh,ae as z2,af as Cd,ag as Dd}from"./engine-CKZaKISu.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const Fr=globalThis.SKYFALL;function Bh(a){const e=Fr?.files?.[a];return e||"./"+a+(Fr?"?v="+Fr.revision:"")}async function Gh(a,e){const t=location.protocol==="https:"||location.protocol==="http:";for(let s=0;;s++)try{return await e()}catch(o){if(!t||s>=3)throw new Oh(a+"加载失败",{cause:o});await new Promise(i=>setTimeout(i,[390,1240,2970][s]))}}class Oh extends Error{}function mr(a,e,t,s){let o=0;return Gh(e,async()=>{const i=await fetch(Bh("objects/"+a+".bin"));if(!i.ok||!i.body)throw await i.body?.cancel(),Error("HTTP "+i.status);const n=Number(i.headers.get("content-length"));let r=0;const c=i.body.pipeThrough(new TransformStream({transform(f,d){if(r+=f.length,s&&n){const p=Math.min(.989,r/n);p-o>.007&&(s(p),o=p)}d.enqueue(f)}})),l=t==="raw"?c:c.pipeThrough(new DecompressionStream(t)),h=await new Response(l).arrayBuffer();if(!h.byteLength||n&&!i.headers.has("content-encoding")&&n!==r)throw Error("文件传输中断");return h})}const hs=()=>new nt,Xn={transparent:!0,depthTest:!0,depthWrite:!1,blending:Ah,side:ot,forceSinglePass:!0};function Rd(a,e){const t=new Ts(1,1,90,8),s=new Pe({...Xn,uniforms:e,vertexShader:`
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
    }`}),o=new Fs(t,s,5);return o.frustumCulled=!1,a.add(o),o}function Vd(a,e){const t=new Ts(1,1,72,4),s=new Pe({...Xn,uniforms:e,vertexShader:`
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
   }`}),o=new Fs(t,s,33);return o.visible=!1,o.frustumCulled=!1,a.add(o),o}function Wh(a,e=!1){const s=e?12:14,o=121*s*2,i=new t0,n=new Jt(new Float32Array(3*o),3),r=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),f=new Float64Array(121),d=new Float64Array(s);for(let D=0;D<121;D++){const G=D/120;h[D]=.56+.74*j(.025,.4,G),f[D]=j(.02,.094,G)}for(let D=0;D<s;D++)for(let G=0;G<121;G++){const I=Math.sin(G/120*6.1+D);l[D*121+G]=.24+.53*I*I;const Y=(D*121+G)*2;r.push(-1,G/120,D,1,G/120,D),G>0&&c.push(Y-2,Y-1,Y,Y,Y-1,Y+1)}i.setAttribute("position",n),i.setAttribute("strip",new l0(r,3)),i.setIndex(c);const p={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new nt(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=Rd(a,p),m=Vd(a,p),g=new vt(i,new Pe({...Xn,uniforms:p,...e?{defines:{CELADON:1},blending:md,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));g.frustumCulled=!1,a.add(g);const v=new vt(new Ts(1,1),new Pe({...Xn,uniforms:p,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));v.frustumCulled=!1,a.add(v);const b=new t0,x=e?23:64,w=new Jt(new Float32Array(x*3),3),z=new Jt(new Float32Array(x),1);b.setAttribute("position",w),b.setAttribute("size",z);const S=new Ph(b,new Pe({...Xn,uniforms:p,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));S.frustumCulled=!1,a.add(S);const M=[],q=hs(),F=hs(),P=hs(),L=hs(),C=hs(),R=hs(),V=hs(),H=hs(),N=hs(),$=Array.from({length:x},(D,G)=>[G*.61803%1,Math.sin(G*124.25),Math.sin(G*85.2+.7),Math.sin(G*87.48)]),_=Array.from({length:121},hs);return function(D,G,I,Y=0,Z=0,K=0,X=0,ie=!1,se){const te=X>.002,ne=(1-j(.022,.386,Y))*X,ce=j(.023,.727,Y);if(p.form.value=K,m.visible=te&&p.form.value>.007&&p.form.value<.993,m.visible&&(m.position.copy(G.position),m.quaternion.copy(G.quaternion)),u.visible=te&&ne>.015,g.visible=te&&Y>.008,S.visible=te&&Y>.32,v.visible=!1,u.visible&&(u.position.copy(G.position),p.still.value=ne),p.clock.value=D,p.speed.value=.55*Z+.45*Y,!te){M.length=0;return}if(e||p.tint.value.set(ie?1.35:.036,ie?.58:.759,ie?.08:1.482),!g.visible){M.length=0;return}const me=G.quaternion;q.set(1,0,0).applyQuaternion(me),F.set(0,1,0).applyQuaternion(me),P.set(0,0,1).applyQuaternion(me),se?L.copy(se):L.copy(G.position).addScaledVector(P,.827-.097*ce).addScaledVector(F,-.017+.036*ce);const le=I.position.distanceTo(G.position),ve=se?0:j(13,54,le),xe=(.53*Y+.14*Z+.191*ce+.247)*X;for(p.strength.value=xe,p.amp.value=e?.861:1,ce>.58&&ve>.02&&xe>.005&&(v.visible=!0,v.position.copy(G.position).addScaledVector(F,.04).addScaledVector(P,.13),v.scale.setScalar((1.4+Math.min(8,le*.097))*ve),v.quaternion.copy(I.quaternion)),M.length&&M[0].p.distanceToSquared(L)>49&&(M.length=0),!M.length||M[0].t<D-1e-5?M.unshift({t:D,p:L.clone()}):M[0].p.copy(L);M.length>2&&M[M.length-2].t<D-.725;)M.pop();let ye=0;for(let ue=2;ue<s;ue++)d[ue]=ue*2.39996-D*(1.9+ue*.088);for(let ue=0;ue<121;ue++){const ge=ue/120,Ve=ge*(.372+.628*ge),De=D-Ve*(se?.195:.215+.148*ce+.216*Z);for(;ye+2<M.length&&M[ye+1].t>De;)ye++;const qe=M[ye],ze=M[ye+1]||qe,Fe=se?.23:1;_[ue].lerpVectors(qe.p,ze.p,E((qe.t-De)/Math.max(qe.t-ze.t,.001))).addScaledVector(P,se?ge*.164:ge*(1.96+1.35*ce)),_[ue].addScaledVector(q,Fe*.088*ge*Math.sin(D*4.41-9*ge)),_[ue].y+=Fe*.124*ge*Math.sin(D*4.7-11*ge)}for(let ue=0;ue<121;ue++){const ge=ue/120;N.subVectors(_[Math.min(120,ue+1)],_[Math.max(0,ue-1)]).normalize(),R.subVectors(I.position,_[ue]),H.crossVectors(N,R).normalize(),ue===0&&H.lengthSq()<.3&&H.copy(q),ue!==0&&H.dot(V)<0&&H.negate(),V.copy(H);const Ve=p.speed.value*j(0,.051,ge),De=(se?.264:1)*(.065+.081*ce+.063*Y+.035*Z)*(1+ge*.96+ve*1.43)*(1+.109*Ve*Math.sin(52*ge-10*D));for(let qe=0;qe<s;qe++){const ze=qe*121+ue,Fe=ze*2;if(C.copy(_[ue]),qe>=2){const ke=d[qe]+ge*(6.88+qe*.913)+Math.sin(ge*12-D*4+qe)*.34,Se=.73*Math.sin(21*ge-D*6+qe*1.321)+.26*Math.sin(15*ge-D*3.1+qe*7),Xe=De*(.64+.118*qe)*l[ze]*(h[ue]+Ve*f[ue]*(.71+.49*Se)),Ft=ke+Ve*(1.54*Se+.053*qe+3.76*ge);C.addScaledVector(q,Xe*Math.sin(Ft)).addScaledVector(F,Xe*Math.cos(Ft))}const Oe=qe===0?De*2.29:qe===1?De*(.508-.187*Ve):qe<4?De*(.612-.19*Ve):(qe>9?De*(.067+.114*Ve):(.008+.0135*Y+.014*Ve)*(se?.32:1))*(1-ge*.61);n.setXYZ(Fe,C.x-Oe*H.x,C.y-Oe*H.y,C.z-Oe*H.z),n.setXYZ(Fe+1,C.x+Oe*H.x,C.y+Oe*H.y,C.z+Oe*H.z)}}if(S.visible)for(let ue=0;ue<x;ue++){const[ge,Ve,De,qe]=$[ue],ze=(ge+D*(.7+Y*.39+qe*.21))%1,Fe=ze*120,Oe=Fe|0;C.lerpVectors(_[Oe],_[Oe+1],Fe-Oe);const ke=(se?.23:1)*(.44+.58*Y+.46*Z)*(.15+ze*1.85);C.addScaledVector(q,Ve*ke).addScaledVector(F,De*ke+(se?.096:.33)*ze),w.setXYZ(ue,C.x,C.y,C.z),z.setX(ue,(se?.49:1)*(.108+.078*qe+.136*Y)*Math.sin(ze*Math.PI)*(.76+.48*Math.sin(ue+D*11)))}n.needsUpdate=w.needsUpdate=z.needsUpdate=!0}}let Xc;function Ed(a){if(a.length!==704**2)throw Error("山林轮廓数据不完整");Xc=a}async function Ud(a){const e=await mr("canopy","山林轮廓","gzip",a);Ed(new Uint16Array(e))}function Ws(a,e,t=1.7){if(!Xc)return-24;const s=E(fe((a+176-t)*2),0,703),o=E(fe((a+176+t)*2),0,703),i=E(fe((e+208-t)*2),0,703),n=E(fe((e+208+t)*2),0,703);let r=0;for(let c=i;c<=n;c++)for(let l=s;l<=o;l++)r=O(r,Xc[l+c*704]);return r*.1-24}const Kc={plain:{gloss:.038},culm:{gloss:.274},karst:{map:"cliff",gray:.69,scale:.213,tri:1,brightness:.358,normal:.824},shoal:{map:"schist",gray:.587,scale:.407,tri:1,brightness:1.826,normal:1},flowstone:{map:"rock",gray:.33,scale:.55,tri:1,brightness:1.171,normal:.871},copper:{map:"schist",scale:5.68,brightness:1.671,normal:.97,tri:1,gray:.877,gloss:.32},cinder:{map:"schist",scale:4.83,brightness:1.168,normal:1.34,tri:1,gray:.79,gloss:.28},geode:{gloss:.713},patina:{map:"stone",gray:.86,scale:1.38,brightness:2.84,normal:.325,tri:1,gloss:.672},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},hemp:{map:"cloth",color:16772558,scale:7.1,gray:.96,brightness:1.62,normal:.84,gloss:.092},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{map:"cloth",scale:1.626,normal:.39,gloss:.083,gray:1,brightness:2.373,emission:.339},ceramic:{map:"rock",normal:.183,gray:.935,scale:.96,brightness:3.08,gloss:.69},produce:{map:"lime",scale:2.19,normal:.32,gray:.98,brightness:4.34,gloss:.154},vines:{map:"moss",scale:1.23,normal:.41,gloss:.114,gray:.972,brightness:5.64},awning:{map:"cloth",scale:1.78,normal:.59,gloss:.065,gray:1,brightness:2.32},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function gr(a,e){if(!Kc[e])throw new Error("Unknown material "+e);return a.material(e,Kc[e])}const Q=(a=0,e=0,t=0)=>new Te().setFromEuler(new Ks(a,e,t,"YXZ")),hi=(a=0)=>typeof a=="number"?new Te().setFromAxisAngle(y(0,1,0),a):a instanceof Ks?new Te().setFromEuler(a):a,Bd=new mt;function J(a=16777215,e=1){return new mt(a).multiplyScalar(e)}function st(a,e){return new l0(a,e)}class To{p=[];c=[];uv=[];idx=[];pins;parts;fasten(e,t,s){const o=this.parts??=[],i=this.pins??=[];for(let n=o.length;n<this.start;n++)o.push(s),i.push(e.x,e.y,e.z,t)}drape(e,t){const s=this.parts??=[],o=this.pins??=[],i=s.length;for(let n=i;n<this.start;n++){const r=3*(i+(n-i)%e);s.push(5),o.push(this.p[r],this.p[r+1],this.p[r+2],t)}}vertex(e,t,s,o,i,n=16777215,r=1){const c=Bd.set(n);return this.c.push(c.r*r,c.g*r,c.b*r),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new t0;if(this.parts&&this.pins){if(this.parts.length!==this.start)throw new Error("Unbound wind geometry");e.setAttribute("hinge",st(this.pins,4)),e.setAttribute("part",st(this.parts,1))}return e.setAttribute("position",st(this.p,3)),e.setAttribute("uv",st(this.uv,2)),e.setAttribute("color",st(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function Nl(a,e=1){return e&&a.layers.enable(e),a}function Zs(a,e,t,s=1){const o=new vt(a,e);return Nl(o,s),t.add(o),o}const S2=y(1,0,0),Gd=y(0,1,0),M2=y(0,0,1),Da=y(),Ra=y();class Ie{constructor(e=1){this.shadow=e}shadow;at=y();q=Q();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const n=new Ie(i);return n.at=this.point(e,t,s),n.q=this.q.clone().multiply(hi(o)),n.buckets=this.buckets,n}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new To,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,n,r,c=1){return Da.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(Da.x,Da.y,Da.z,i,n,r,c)}patch(e,t,s,o,i,n=1,r=1,c,l=!1){const h=this.shape(e),f=h.start;for(let d=0;d<=o;d++)for(let p=0;p<=s;p++){const u=p/s,m=d/o;if(i(u,m,Ra),this.push(h,Ra.x,Ra.y,Ra.z,u*n,m*r,t,c?c(u,m):1),p&&d){const g=f+d*(s+1)+p,v=g-s-2;l?h.quad(v,g-1,g,v+1):h.quad(v,v+1,g,g-1)}}}panel(e,t,s,o,i,n=16777215,r=e.distanceTo(t),c=e.distanceTo(o),l=1){const h=this.shape(i),f=h.start;this.push(h,e.x,e.y,e.z,0,0,n,l),this.push(h,t.x,t.y,t.z,r,0,n,l),this.push(h,s.x,s.y,s.z,r,c,n,l),this.push(h,o.x,o.y,o.z,0,c,n,l),h.quad(f,f+1,f+2,f+3)}box(e,t,s,o,i,n,r,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const f=this.shape(r),d=e-o/2,p=e+o/2,u=t-i/2,m=t+i/2,g=s-n/2,v=s+n/2;let b=f.start;const x=(w,z,S,M,q,F=1)=>h.push(f,w,z,S,M,q,c,F);x(d,u,v,0,0,.9),x(p,u,v,o,0,.9),x(p,m,v,o,i),x(d,m,v,0,i),x(p,u,g,0,0,.9),x(d,u,g,o,0,.9),x(d,m,g,o,i),x(p,m,g,0,i),x(p,u,v,0,0,.9),x(p,u,g,n,0,.9),x(p,m,g,n,i),x(p,m,v,0,i),x(d,u,g,0,0,.9),x(d,u,v,n,0,.9),x(d,m,v,n,i),x(d,m,g,0,i),x(d,m,v,0,0),x(p,m,v,o,0),x(p,m,g,o,n),x(d,m,g,0,n),x(d,u,g,0,0,.63),x(p,u,g,o,0,.63),x(p,u,v,o,n,.63),x(d,u,v,0,n,.63);for(let w=0;w<6;w++,b+=4)f.quad(b,b+1,b+2,b+3);return this}beam(e,t,s,o,i,n=16777215){const r=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new Te().setFromUnitVectors(Gd,c.clone().normalize());this.box(r.x,r.y,r.z,s,c.length(),o,i,n,l)}rod(e,t,s,o,i,n=16777215,r=9,c=!0){const l=this.shape(i),h=t.clone().sub(e),f=h.length();if(f<1e-6)return;h.normalize();const d=h.clone().cross(Math.abs(h.z)>.92?S2:M2).normalize(),p=h.clone().cross(d),u=l.start;for(let m=0;m<=r;m++){const g=m/r*B,v=T(g),b=k(g),x=d.x*v+p.x*b,w=d.y*v+p.y*b,z=d.z*v+p.z*b;if(this.push(l,e.x+x*s,e.y+w*s,e.z+z*s,g*s,0,n,.88),this.push(l,t.x+x*o,t.y+w*o,t.z+z*o,g*s,f,n),m){const S=u+m*2;l.quad(S-2,S,S+1,S-1)}}if(c)for(let m=0;m<2;m++){const g=m?t:e,v=m?o:s;if(v<=0)continue;const b=l.start;for(let x=0;x<r;x++){const w=x/r*B,z=T(w)*v,S=k(w)*v;this.push(l,g.x+d.x*z+p.x*S,g.y+d.y*z+p.y*S,g.z+d.z*z+p.z*S,z,S,n),x>1&&(m?l.idx.push(b,b+x-1,b+x):l.idx.push(b,b+x,b+x-1))}}}cyl(e,t,s,o,i,n,r=16777215,c=12,l=o,h=!0){this.rod(y(e,t-i/2,s),y(e,t+i/2,s),o,l,n,r,c,h)}ball(e,t,s,o,i,n,r,c=16777215,l=12,h){const f=h!==void 0?this.frame(e,t,s,h):this;f!==this&&(e=0,t=0,s=0),f.patch(r,c,l,Math.max(4,Math.round(l*.63)),(d,p,u)=>{const m=(d-.5)*B,g=(p-.5)*A;u.set(e+o*k(m)*T(g),t+i*k(g),s+n*T(m)*T(g))},B*o,A*i,(d,p)=>.7+.3*p)}loft(e,t,s=16777215,o=20,i,n=[-A,A]){const r=this.shape(t),c=r.start,l=Math.max(...e.map(f=>f[1]));let h=0;for(let f=0;f<e.length;f++){const[d,p,u=p,m=0,g=0]=e[f];f&&(h+=Math.hypot(d-e[f-1][0],p-e[f-1][1]));for(let v=0;v<=o;v++){const b=U(n[0],n[1],v/o),x=y(m+p*k(b),d,g+u*T(b)),w=i?.(x,b,f);if(this.push(r,x.x,x.y,x.z,b*l,h,s,w===void 0?1:w),f&&v){const z=c+f*(o+1)+v,S=z-o-2;r.quad(S,S+1,z,z-1)}}}}ring(e,t,s,o,i,n,r,c=16777215,l=24,h=6){this.patch(r,c,l,h,(f,d,p)=>{const u=B*f,m=d*B;p.set(e+k(u)*(o+T(m)*n),t+k(m)*n,s+T(u)*(i+T(m)*n))},o*B,B*n)}tube(e,t,s,o=16777215,i=6){const n=this.shape(s),r=n.start,c=y();let l=y(),h=y(),f=0;for(let d=0;d<e.length;d++){const p=e[d],u=e[Math.min(e.length-1,d+1)].clone().sub(e[Math.max(0,d-1)]).normalize();d?f+=p.distanceTo(e[d-1]):l.copy(u).cross(Math.abs(u.z)>.95?S2:M2).normalize(),h.crossVectors(u,l).normalize(),l.crossVectors(h,u).normalize();const m=typeof t=="number"?t:t[d];for(let g=0;g<=i;g++){const v=g/i*B;if(c.copy(p).addScaledVector(l,T(v)*m).addScaledVector(h,k(v)*m),this.push(n,c.x,c.y,c.z,v*m,f,o),d&&g){const b=r+d*(i+1)+g,x=b-i-2;n.quad(x,x+1,b,b-1)}}}}finish(e,t,s=""){const o=new V0;o.name=s;for(const{s:i,key:n,shadow:r}of this.buckets.values()){if(i.idx.length===0)continue;const c=Zs(i.geometry(),gr(e,n),o,r);c.name=s+" · "+n,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Hh{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new Ie,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const Od=`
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
}`,T0=(a,e,t,s,o,i,n)=>({id:a,name:e,x:t,z:s,r:o,look:i,desc:n}),Ke=[T0("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),T0("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),T0("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),T0("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),T0("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),T0("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),T0("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),T0("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),T0("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),T0("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),T0("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),T0("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),T0("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],T1=Object.fromEntries(Ke.map(a=>[a.id,a])),E0=-176,U0=-208,Zc=352,fi=704,He=fi+1,rt=Zc/fi,Qe=(a,e,t,s=!1)=>({name:a,pts:t,width:e,stone:s}),dn=[Qe("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Qe("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Qe("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Qe("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Qe("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Qe("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Qe("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Qe("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Qe("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Qe("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Qe("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Qe("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Qe("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Qe("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Qe("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Qe("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Qe("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Qe("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Qe("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Qe("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Qe("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],Nh=[Qe("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Qe("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Qe("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Qe("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],$l=[Qe("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Qe("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Qe("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Qe("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],vr=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],Va={x:3,z:-93},en={x:6.2,z:2.45},Vi={x:-86,z:43},It=(a,e,t,s,o,i=12,n=0)=>({x:a,z:e,w:t,d:s,rot:o*A/180,y:i,type:n}),Mo=[It(9.6,-11.35,10.3,6,-9,12,3),It(-9.4,-12.2,9.7,6.2,13,12,2),It(-16.3,-1.52,6.4,5.3,77,12,2),It(-10,14.4,7.3,5.4,169),It(10.8,13.1,8.2,5.3,-149),It(17.8,7.2,5.5,4,-83,12,2),It(-7.9,-23.6,6.6,4.7,14,13.5),It(6.5,-23.2,7,6,-36,13.3,1),It(-20.1,-16.9,5,4.7,125,11.9,2),It(-24.7,-2,7,5,70,11.6,1),It(-17.7,19.8,6,4.5,140,11.3,2),It(-8.1,24.7,6.6,5,165,11.3),It(9.5,23.5,7.5,4.5,-151,11.5,2),It(22.8,-5.7,7.4,5,-45,11.9,1),It(21.9,14.1,6.6,5.6,-130,11.4),It(16.8,-20.3,6.3,5,-21,12.2,2)];function Wd(a,e,t){const s=a-t.x,o=e-t.z,i=k(t.rot),n=T(t.rot);return{x:n*s-i*o,z:i*s+n*o}}function Bi(a,e){const t=s=>ae(a-s.x,e-s.z);return ae(a,e)<4.85?Ke[1]:t(Ke[2])<7.3?Ke[2]:W(a)<22&&W(e)<19?Ke[0]:W(a+34)<11&&W(e-18)<9||a<-26&&a>-46&&e>26&&e<34?Ke[5]:a>74&&e<-117||a>86&&e<-104?Ke[12]:a>33&&a<83&&e<-73||a>53&&a<84&&e<-54?Ke[11]:a<-36&&e<-62?Ke[3]:a<-32&&e<-6.2&&e>=-62&&a>-82?Ke[4]:a<-34&&e>-25?Ke[6]:a>24&&e>=-71&&e<25?Ke[9]:e>47&&a>=-36&&a<25?Ke[7]:a>=24&&e>=25?Ke[8]:e<-28?Ke[10]:Ke[0]}function qs(a,e=.6){const t=new Ct(a.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const Hd=He*He,s0=()=>new Float32Array(Hd),ut=s0(),yo=s0(),Gi=s0(),tn=s0(),dt=s0(),$h=s0(),Y0=s0(),Jc=s0(),el=s0(),Qh=s0(),Ih=s0(),j2=s0(),tl=s0(),Yh=s0(),_h=s0(),N1=s0(),Ea=a=>E(Math.floor(a/rt),0,fi);function sl(a,e,t,s,o){const i=Ea(a-E0),n=Ea(e-U0),r=Ea(t-E0),c=Ea(s-U0);for(let l=n;l<=c;l++)for(let h=i;h<=r;h++)o(l*He+h,E0+h*rt,U0+l*rt)}function q2(a,e){const t=qs(a,1.3),s=a.pts.some(o=>o[3]!==void 0);for(let o=1;o<t.length;o++){const i=t[o-1],n=t[o];let r=a.width;if(s){let l=1/0;for(let h=1;h<a.pts.length;h++){const f=a.pts[h-1],d=a.pts[h],p=H1(i.x,i.z,f[0],f[1],d[0],d[1]),u=ae(i.x-U(f[0],d[0],p),i.z-U(f[1],d[1],p));u<l&&(l=u,r=U(f[3]??a.width,d[3]??a.width,p))}}const c=r+(e?10:6);sl(i.x-c,i.z-c,i.x+c,i.z+c,(l,h,f)=>{const d=H1(h,f,i.x,i.z,n.x,n.z),p=h-U(i.x,n.x,d),u=f-U(i.z,n.z,d),m=Ze(p*p+u*u),g=U(i.y,n.y,d);if(e){if(a.name==="gorge"&&(f<46.35||h<-47)||a.name==="main"&&(f>46.35||f<-52.25)||a.name==="head"&&(f>=-52.25||f<-108.3)||a.name==="head"&&f>=-60&&W(h+56)>11||a.name==="east"&&f<-127.3)return;const v=m-r;if(v<N1[l]){const b=1/O(.01,ae(n.x-i.x,n.z-i.z));Jc[l]=(n.x-i.x)*b,el[l]=(n.z-i.z)*b,N1[l]=v,Yh[l]=r,dt[l]=g,$h[l]=a.name==="east"?1:0,_h[l]=a.name==="gorge"?3:a.name==="east"?1.05:2.5,tl[l]=a.name==="gorge"?1:0}}else{const v=a.name==="ford"||a.name==="bank"||a.name==="streamside"||a.name==="headland",b=1-j(r*.69,r+(v?2.78:5.4),m),x=b-E(m/r)*6e-4;x>j2[l]&&(Qh[l]=g,Ih[l]=b,j2[l]=x);const w=1-j(r-.3,r+.42,m+je(h*.83,f*.83)*.32);yo[l]=O(yo[l],w),a.stone&&(Gi[l]=O(Gi[l],w))}})}}function et(a,e,t,s,o,i){const n=(a-t)/o,r=(e-s)/i;return 1-j(.04,1,n*n+r*r)}function Nd(a,e){const t=Ut(a*.069,e*.069),s=je(a*.5,e*.5),o=j(108,165,O(W(a),W(e+32)));let n=12+j(22,110,-e)*27+j(36,130,W(a))*9+o*(31+t*28)+(5*t+s*.27+je(.022*a,.022*e)*8)*j(20,70,ae(a,e));if(n+=et(a,e,-63,-82,39,38)*4+et(a,e,-119,-65,37,39)*17,n+=et(a,e,-78,-55,24,21)*20+et(a,e,-36,-54,12,17)*12,a<-66&&a>-104&&e<-48&&e>-104){const l=et(a,e,-87,-69,13.1,12.4),h=et(a,e,-82,-80,14,17);n=U(n,50.6+t*7,h),n=U(n,57.85+t*2+s*.29,l)}if(n+=et(a,e,86,46,42,50)*9+et(a,e,37,-42,19,30)*9,n+=et(a,e,52,56,37,35)*6.66,n+=et(a,e,61,-102,28,25)*22,a<-41&&e>9){const l=et(a,e,-93,51,55,49),h=25.76-.374*(a+95)-.144*(e-53)+t*1.69+s*.33,f=ee(26.13+.031*(a+99)+t*1.29,h);n=U(n,f,l),n+=et(a,e,-82,41,9.75,6.9)*1.12}if(a>69&&e<-51){const l=j(103,128,a)*j(-51,-91,e)*j(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,f=et(a,e,155,-146,21,18)*11+et(a,e,148,-82,20,19)*5;n=U(n,h+f-j(142,170,a)*13,l);const d=j(69,79,a)*j(-99,-123,e)*j(-169,-143,e);n=U(n,40.7-.132*(e+124)+t*6.3,d);const p=1-j(4,13,W(e+123.5)+t*2);a>124?n=U(n,40.18+t*1.16,p*j(124,132,a)*j(151,139,a)):a<97&&(n=U(n,40.24+t*1.37,p*j(66,74,a)))}const r=103+.15*(e+120)+k(e*.12)*2,c=1-j(14,29,W(a-r)+t*4.8);if(n=U(n,12.7+t*3,c*j(56,106,-e)*j(135,128,-e)),n=U(n,7+t*3,et(a,e,54,-74,36,17)),a>70&&e<-52&&e>-117){const l=j(70,82,a)*j(112,90,a)*j(-117,-105,e)*j(-52,-65,e);n=U(n,ee(n,15.4+t*8.7+s*1.12),l)}return n=U(n,13+t*2,et(a,e,-1,70,55,28)),e<-52.25&&(n=U(n,e<-108.3?57:39.7,et(a,e,-59,-75,31,51))),e>=-52.25&&(n=U(n,9+t*1.2,et(a,e,-57,-42,24,20))),e>=46.35&&(n-=et(a,e,-1,53,21,17)*17),n}function $d(){N1.fill(100),dt.fill(-200);for(const a of $l)q2(a,!0);for(const a of dn)q2(a,!1);sl(-176,-208,176,144,(a,e,t)=>{let s=Nd(e,t);const o=ae(e,t),i=Ih[a];if(dt[a]>-100){const n=N1[a]+Ut(e*.5,t*.5)*.85,r=Yh[a],c=dt[a],l=E(-n/r),h=c-j(0,.8,l)*_h[a]+je(e*.55,t*.55)*.18,f=tl[a]?4:.66;s=U(h+E(n,0,8)*f,s,j(0,tl[a]?7:8.5,n)),tn[a]=1-j(.4,3.7,n)}if(t>25&&t<35&&e>-40&&e<-23&&(s=U(s,7.12+je(e*.76,t*.83)*.16,et(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=U(s,7.48+je(e*.57,t*.51)*.14,et(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=U(s,8.26+je(e*.63,t*.74)*.24,et(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const r=et(e,t,-14.66,75.44,17.31,7.29)*j(72.04,73.93,t);s=U(s,19.39+Ut(e*.24,t*.22)*1.21,r)}if(s=U(s,12,1-j(18,30,o)),s=U(s,Qh[a]+.022*je(e*1.65,t*1.65),i),o<11.6&&(s=12,yo[a]=1,Gi[a]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const n=at(e,t,10);if(n?.name==="board"){const{pt:r,d:c,y:l}=n,h=n.side,f=j(39,46,r.x)*j(-115,-109,r.z)*(1-j(6.3,11.5,c)),d=Ut(e*.28,t*.28),p=et(e,t,71.43,-67.25,8,14),u=U(l+13.36+10.13*d,l+2.91+3.63*d,p),m=(.69*je(e*.48,t*.48)+.36*d)*j(1.87,3.53,c),g=U(u,l-21+d*3.48,j(-5.81,-1.42,h+m));s=U(s,g,f);const v=1-j(1.7,2.4,c);s=U(s,ee(s,l-.18),v)}}if(t<-113){const n=ee(e-78,132.5-e),r=12+1.5*je(e/5,t/5),c=j(.59,6.95,n+je(e*.18,t*.29)*.85)*j(14.3,3,W(t+123.5));s=U(s,ee(s,r),c),W(t+123.5)<2&&n>=0&&(s=ee(s,39.89-.32*n))}}if(e>-14&&e<15&&t<-93&&t>-118){const n=1-j(6.6,11.6,ae(e-1.2,t+104.8));s=U(s,37.3+je(e*.71,t*.71)*.041,n),Gi[a]=O(Gi[a],n*.83),yo[a]=O(yo[a],n*.92)}ut[a]=s});for(const a of Mo)sl(a.x-11,a.z-11,a.x+11,a.z+11,(e,t,s)=>{const o=Wd(t,s,a),i=O(W(o.x)-a.w/2,W(o.z)-a.d/2),n=1-j(.45,2.6,i);n>0&&(ut[e]=U(ut[e],a.y,n*(1-yo[e]*j(.4,2.6,i))),Y0[e]=O(Y0[e],n))})}function e0(a,e,t){const s=E((e-E0)/rt,0,fi-.001),o=E((t-U0)/rt,0,fi-.001),i=fe(s),n=fe(o),r=n*He+i,c=s-i,l=o-n;return U(U(a[r],a[r+1],c),U(a[r+He],a[r+He+1],c),l)}const pe=(a,e)=>e0(ut,a,e);function ol(a,e){const t=E((a-E0)/rt,0,fi-.001),s=E((e-U0)/rt,0,fi-.001),o=fe(t),i=fe(s),n=i*He+o,r=t-o,c=s-i;return r+c<=1?ut[n]*(1-r-c)+ut[n+1]*r+ut[n+He]*c:ut[n+He+1]*(r+c-1)+ut[n+1]*(1-c)+ut[n+He]*(1-r)}const _e=(a,e)=>e0(dt,a,e),we=(a,e)=>e0(yo,a,e),Qt=(a,e)=>ae(pe(a+.5,e)-pe(a-.5,e),pe(a,e+.5)-pe(a,e-.5)),di=(a,e)=>y(pe(a-.5,e)-pe(a+.5,e),1,pe(a,e-.5)-pe(a,e+.5)).normalize(),Ql=Nh.map(a=>({name:a.name,w:a.width,path:qs(a,.55)}));function at(a,e,t=0){let s=1/0,o=null;for(const{path:i,w:n,name:r}of Ql)if(!(r==="stone"&&(a<-47||a>-21||e<9||e>28))&&!(r==="wood"&&(a<34||a>55||e<1||e>12))&&!(r==="board"&&(a<30-t||a>84+t||e>-54+t||e<-122-t))&&!(r==="rope"&&(a<73-t||a>138+t||e>-118+t||e<-130-t)))for(let c=1;c<i.length;c++){const l=i[c-1],h=i[c],f=H1(a,e,l.x,l.z,h.x,h.z),d=a-U(l.x,h.x,f),p=e-U(l.z,h.z,f),u=d*d+p*p;u<s&&u<(n+t)**2&&(s=u,o={d:Ze(u),side:(p*(h.x-l.x)-d*(h.z-l.z)<0?-1:1)*Ze(u),pt:l.clone().lerp(h,f),dx:d,dz:p,w:n,name:r,y:U(l.y,h.y,f)})}return o}function Xh(a,e){const t=at(a,e);return t?O(t.y,pe(a,e)):pe(a,e)}const ys=192,Us=8,Kh=ys/Us,Do=Kh*.5-.25,T2=a=>a-ys*fe(a/ys),Ua=gd.toHalfFloat,F2=()=>Array.from({length:24},()=>({id:null,x:0,z:0,s:0,c:0,r:0,force:0,drive:0}));class Qd{k=0;x=0;z=0;u=0;v=0;h=0;tip=0;vx=0;vz=0;vh=0;tx=0;tz=0;load=0;drive=0}class Id{data=new Uint16Array(4*ys*ys);texture=new ja(this.data,ys,ys,Gl,Lh);area=new Et(0,0,1/Kh,0);uniforms={uMeadowBend:{value:this.texture},uMeadowArea:{value:this.area}};cells=new Array(ys*ys).fill(null);live=[];pool=[];old=F2();now=F2();time=-1;used=0;constructor(){this.texture.name="石井村 · 草木回弹",this.texture.wrapS=this.texture.wrapT=fn,this.texture.minFilter=this.texture.magFilter=qo,this.texture.needsUpdate=!0}clear(){for(const e of this.live)this.cells[e.k]=null,this.pool.push(e);this.live.length=0,this.data.fill(0),this.area.w=this.used=0;for(const e of this.old)e.force=0;this.time=-1}begin(e){(W(e.x-this.area.x)>Do||W(e.z-this.area.y)>Do)&&this.clear(),this.area.x=e.x,this.area.y=e.z,this.used=0}gather(e,t,s,o){const i=this.used;if(i>=this.now.length||!e.model.visible||e.opacity<=.14)return;const{x:n,z:r,y:c}=e.pos;if(W(n-this.area.x)>Do-1||W(r-this.area.y)>Do-1)return;const l=pe(n,r),h=(1-j(.11,.548,W(c-l)))*e.opacity;if(h<.02||e.airborne)return;const f=this.now[i];this.used+=3;const d=e.walk,p=j(2.6,6.47,e.speed);f.id=e,f.s=k(e.yaw),f.c=-T(e.yaw),f.drive=.35*d+.22*p,f.x=n+.297*f.drive*f.s,f.z=r+.297*f.drive*f.c,f.r=.598+.139*d+.151*p,f.force=h*(.483+.237*d+.196*p);for(let u=0;u<2;u++){const m=this.now[i+1+u],g=t[o+u],v=s[o+u],b=v.x-g.x,x=v.z-g.z,w=O(.027,ae(b,x));m.id=e,m.s=b/w,m.c=x/w,m.x=(v.x+g.x)*.5,m.z=(v.z+g.z)*.5;const z=pe(m.x,m.z),S=ee(W(g.y-z),W(v.y-z));m.r=.328+.063*d,m.force=h*.81*(1-j(.023,.221,S)),m.drive=f.drive*.681}}press(e,t,s){if(!t.force)return;(!e.force||e.id!==t.id||W(e.x-t.x)+W(e.z-t.z)>1.36)&&(e=t);const o=e.force+(t.force-e.force)*s,i=e.x+(t.x-e.x)*s,n=e.z+(t.z-e.z)*s,r=t.r;for(let c=fe((n-r)*Us);c<=(n+r)*Us;c++){const l=(c+.5)/Us-n;for(let h=fe((i-r)*Us);h<=(i+r)*Us;h++){const f=(h+.5)/Us-i,d=f*f+l*l,p=d/(r*r);if(p>=1)continue;const u=T2(h)+T2(c)*ys;let m=this.cells[u];m||(m=this.pool.pop()??new Qd,m.k=u,m.x=(h+.5)/Us,m.z=(c+.5)/Us,m.u=m.v=m.h=m.tip=m.vx=m.vz=m.vh=0,this.live.push(m),this.cells[u]=m);const g=o*(1-p)**2*(1+1.29*p),v=(t.s*f+t.c*l)*t.drive*1.56,b=.916/Ze(.027+d);m.tx+=g*((f-t.s*v)*b+t.s*t.drive),m.tz+=g*((l-t.c*v)*b+t.c*t.drive),m.load+=g,m.drive=O(m.drive,t.drive)}}}relax(e,t){const s=1-b2(-e*11);let o=!1;for(let i=this.live.length-1;i>=0;i--){const n=this.live[i],r=n.k*4,c=ee(1,n.load),l=c>n.h?14.7+8.6*n.drive:4.358,h=b2(-e*l),f=O(1,n.load),d=n.tx/f,p=n.tz/f,u=n.u-d,m=n.v-p,g=n.h-c,v=n.vx+l*u,b=n.vz+l*m,x=n.vh+l*g;if(n.u=d+(u+e*v)*h,n.v=p+(m+e*b)*h,n.h=c+(g+e*x)*h,n.vx=(n.vx-l*e*v)*h,n.vz=(n.vz-l*e*b)*h,n.vh=(n.vh-l*e*x)*h,n.tip+=(n.h-n.tip)*s,n.tx=n.tz=n.load=n.drive=0,c===0&&n.tip<8e-4&&n.h<8e-4||W(n.x-this.area.x)>Do||W(n.z-this.area.y)>Do)this.cells[n.k]=null,this.pool.push(n),this.live[i]=this.live[this.live.length-1],this.live.pop(),this.data.fill(0,r,r+4),o=!0;else if(t){const w=Ua(n.u),z=Ua(n.v),S=Ua(E(n.h)),M=Ua(E(n.tip));(this.data[r]!==w||this.data[r+1]!==z||this.data[r+2]!==S||this.data[r+3]!==M)&&(this.data[r]=w,this.data[r+1]=z,this.data[r+2]=S,this.data[r+3]=M,o=!0)}}return o}update(e){const t=this.time<0?0:e-this.time;if(t<0||t>.51){this.clear(),this.time=e;return}if(this.time=e,t<=0||!this.live.length&&!this.used)return;let s=!1;const o=O(1,Math.ceil(t*90-1e-7));for(let n=1;n<=o;n++){for(let r=0;r<this.used;r++)this.press(this.old[r],this.now[r],(n-.5)/o);s=this.relax(t/o,n===o)||s}for(let n=this.used;n<this.now.length;n++)this.now[n].force=0;const i=this.old;this.old=this.now,this.now=i,this.area.w=this.live.length?Do:0,this.live.length&&s&&(this.texture.needsUpdate=!0)}}const Zh=`
uniform vec4 uMeadowArea;
uniform highp sampler2D uMeadowBend;
vec4 meadowBend(vec2 xz){
  vec2 d=abs(xz-uMeadowArea.xy);
  if(max(d.x,d.y)>=uMeadowArea.w)return vec4(0.);
  return textureLod(uMeadowBend,fract(xz*uMeadowArea.z),0.);
}
`,Il=`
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
`,Oi=20;class Yd{camera=new pr(-48,48,48,-48,.1,400.1);origin=y();target=new ns(1536,1536,{format:qa,depthTexture:new ra(1536,1536,ca)});track=0;prints=Array.from({length:Oi},()=>new Et);marks=Array.from({length:Oi},()=>new Vt(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;meadow=new Id;gathering=!1;uniforms={...this.meadow.uniforms,uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{(t.layers.isEnabled(1)||t.layers.isEnabled(5))&&t.layers.enable(4)})}begin(e){this.gathering=!!e,e&&this.meadow.begin(e),this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.gathering&&this.meadow.gather(e,this.heels,this.toes,this.soles-2),this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%Oi}clear(){this.meadow.clear();for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:n}=e.cam.position,r=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((d,p)=>{l-d.x<17&&(c=p+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||r.z&&Math.abs(i-r.x)<22&&Math.abs(n-r.y)<22)return;const h=[1024,1536,2048,2048][E(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,r.set(Math.round(i/16)*16,Math.round(n/16)*16,1/96);const f=this.camera;f.position.set(r.x,320,r.y),f.lookAt(r.x,0,r.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,f),s.overrideMaterial=null}}const _d=`
uniform vec4 uSteps[${Oi}];
uniform vec2 uHeel[${Oi}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${Oi};i++){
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
`,A2=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],Ba=240,P2=A2[0].layers+A2[1].layers;async function Xd(a){const e=new Uint8Array(await mr("skylight","天光数据","gzip",a));if(e.length!==Ba*Ba*P2*4)throw Error("天光数据不完整");const t=new Ol(e,Ba,Ba,P2);return t.name="石井村 · 天空遮蔽",t.format=Gl,t.magFilter=t.minFilter=qo,t.wrapS=t.wrapT=t.wrapR=Yc,t.generateMipmaps=!1,t.needsUpdate=!0,t}const Kd=`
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
`,Zd=`
uniform sampler2D depthTex,radianceTex;
layout(location=1) out highp vec4 transport;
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
float horizon(vec2 uv,vec3 p,vec3 n,vec2 dir,float steps,float px,float rad,float seed,inout vec3 incident){
 float high=0.;
 float received=0.;
 vec2 hit=uv;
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
    // Estimate the nearest visible diffuse emitter in this azimuth.
    // Reject long depth discontinuities and nearly tangent contacts.
    float facing=max(.0,slope-.097);
    float cone=facing*weight*smoothstep(.017,.09,l2/(rad*rad));
    if(cone>received){received=cone;hit=q;}
 }
 if(quality>1.5&&received>.002){
   vec2 extent=min(hit,1.-hit);
   float valid=smoothstep(.0,.041,min(extent.x,extent.y));
   vec3 flux=max(vec3(.0),textureLod(radianceTex,hit,.0).rgb);
   // Limit the influence of subpixel hot sources without clipping their hue.
   flux*=1./(1.+.67*max(flux.r,max(flux.g,flux.b)));
   incident+=flux*(valid*received);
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
 transport=vec4(0.);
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
 vec3 incident=vec3(0.);
 for(int i=0;i<8;i++){
    if(float(i)>=count)break;
    occ+=horizon(uv,p,n,d,steps,px,rad,fract(noise+.38197*float(i)),incident);
    d=spin*d;
 }
 float shadow=traceSun(p,n,texel,noise);
 gl_FragColor=vec4(occ/count,shadow,guide);
 // Square-root packing retains low-level colour in an RGBA8 attachment.
 if(quality>1.5)transport=vec4(sqrt(incident*(2.83/count)),1.);
}
`,Jd=`
uniform sampler2D contactTex,bounceTex;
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
vec2 visibility(float z,out vec3 bounce){
 bounce=vec3(0.);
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
    if(quality>1.5){
       vec3 q=texelFetch(bounceTex,clamp(ivec2(at),ivec2(0),hi),0).rgb;
       bounce+=q*q*weight;
    }
    total+=weight;
 }
 bounce*=(1.-smoothstep(11.,52.,z))/(2.83*max(total,.255));
 vec2 obscured=sum/max(total,.255);
 return factors(obscured,z);
}
`,Dt=`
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
// Integrate the light from the circular opening along the visible part
// of the view ray. End the integral at the surface being shaded, including
// a moving sleeve, so objects occult the shaft at their actual depth.
vec3 wellLight(vec3 p,vec3 ray,float distanceToEye){
 if(max(p.z,cameraPosition.z)<3.1)return vec3(0.);
 vec3 dir=ray/max(.001,distanceToEye);
 vec2 slope=vec2(.128,.061);
 vec2 origin=cameraPosition.xz-vec2(.0,8.07)+slope*(cameraPosition.y-6.);
 vec2 stepXZ=dir.xz+slope*dir.y;
 float vv=dot(stepXZ,stepXZ)+.0002;
 float t=clamp(-dot(stepXZ,origin)/vv,.0,distanceToEye);
 vec3 point=cameraPosition+dir*t;
 vec2 near=origin+stepXZ*t;
 float a=sat(1.-point.y*.151);
 float width=1.008+.58*a;
 float len=min(4.5,width*inversesqrt(vv));
 float limb=exp(-1.466*dot(near,near)/(width*width));
 float span=.812*len*(atan((distanceToEye-t)/len)+atan(t/len));
 float edge=smoothstep(.05,2.51,point.y)*(1.-smoothstep(5.57,6.43,point.y));
 vec2 uv=near/width;
 float raylet=noise2(uv*9.17+vec2(0.,uTime*.128));
 float w=.025+.0038*raylet+.018*raylet*raylet;
 return vec3(.376,.827,1.021)*(span*limb*edge*w);
}
vec3 haze(vec3 c,vec3 p){
 vec3 ray=p-cameraPosition; float d=length(ray);
 vec3 dir=ray/max(.001,d);
 // Integrate an exponential layer between the two endpoints. At height
 // the camera sees through less low mist, even when it looks down at a
 // shadowed valley floor. The broad horizon veil starts beyond the village.
 float mu=sat(dot(dir,uLight));
 float a=max(-.46,.026*(cameraPosition.y-13.));
 float b=max(-.46,.026*(p.y-13.));
 float column=abs(a-b)<.016?exp(-.5*(a+b)):(exp(-a)-exp(-b))/(b-a);
 float humidity=uRain*.0071+uWeather.w*.0046+uWeather.y*.00041;
 float mass=d*(.000236+.000582*column+.00000146*d+humidity);
 mass+=.00000227*pow(max(.0,d-153.),2.);
 mass*=mix(.67,1.,smoothstep(32.,109.,d));
 vec3 blue=vec3(.131,.301,.49);
 vec3 fog=uHorizon*mix(blue,vec3(.514,.742,.952),smoothstep(124.,592.,d));
 fog=mix(fog,uHorizon*vec3(.537,.706,.895),uWeather.y*.876);
 // The sun's forward lobe is much narrower than the skylight component.
 fog+=uDirect*(.036*pow(mu,5.)+.152*pow(mu,21.));
 if(uCave>.5){mass=d*.057;fog=vec3(.007,.026,.037);c+=wellLight(p,ray,d);}
 return mix(c,fog,min(.996,1.-exp(-mass*max(.0,smoothstep(0.,58.,d)*.84+.16))));
}
`,ls=Kd+Il+_d+`
uniform highp sampler2DShadow uCloseMap, uFarMap;
uniform mat4 uCloseProj,uFarProj,uDetailProj;
uniform vec4 uAtlas;
uniform vec2 uTexel;
uniform float uQuality;
float shadTap(highp sampler2DShadow atlas,vec3 sc,vec2 radius){
 vec2 e=vec2(.84,.32)*radius,d=vec2(-.32,.84)*radius;
 return .25*(texture(atlas,sc+vec3(e,0.))+texture(atlas,sc-vec3(e,0.))
           +texture(atlas,sc+vec3(d,0.))+texture(atlas,sc-vec3(d,0.)));
}
float contactShadow(vec3 q,vec2 stepUV){
 // Probe different depths in the same compare atlas. Foot contacts stay
 // sharp. A high branch casts a softer penumbra than the tree's base.
 vec3 test=q;
 test.z-=.00137;
 float apart=1.-texture(uCloseMap,test);
 test.z-=.0058;
 float high=1.-texture(uCloseMap,test);
 vec2 width=stepUV*(.872+.841*apart+1.24*high);
 float c=shadTap(uCloseMap,q,width);
 if(high>.02||uQuality>2.5){
    vec2 a=width*vec2(.457,-.203),b=width*vec2(.203,.457);
    float centre=texture(uCloseMap,q);
    float inner=texture(uCloseMap,q+vec3(a,0.))+texture(uCloseMap,q-vec3(a,0.))
               +texture(uCloseMap,q+vec3(b,0.))+texture(uCloseMap,q-vec3(b,0.));
    c=mix(c,(centre+inner)*.2,.511);
 }
 return c;
}
float shadows(vec3 p,vec3 n){
 if(uCave>.5)return 0.;
 float slope=1.-sat(abs(dot(n,uLight)));
 vec3 normal=n*(dot(n,uLight)<0.?-1.:1.);
 vec2 size=vec2(uAtlas.x,1.)*uTexel.x;
 float fine=0.,a=1.,b=1.,crisp=1.,nearW=0.;
 if(uAtlas.y>.0){
   float scale=15.08*uAtlas.w;
   vec3 shift=normal*(.686+.767*slope)+uLight*.514;
   vec3 q=(uDetailProj*vec4(p+shift*scale,1.)).xyz*.5+.5;
   fine=1.-smoothstep(.391,.485,max(abs(q.x-.5),abs(q.y-.5)));
   if(fine>.0){
     q.xy=q.xy*uAtlas.yz+vec2(uAtlas.x,0.);
     crisp=contactShadow(q,size);
     if(fine>=1.)return crisp;
   }
 }
 if(uQuality>.1){
   vec3 q=(uCloseProj*vec4(p+(normal*(.637+.752*slope)+uLight*.491)*(58.*uTexel.x),1.)).xyz*.5+.5;
   nearW=1.-smoothstep(.422,.493,max(abs(q.x-.5),abs(q.y-.5)));
   if(nearW>.0){
     q.x*=uAtlas.x;
     a=shadTap(uCloseMap,q,size*1.095);
   }
 }
 if(nearW<1.){
   vec3 q=(uFarProj*vec4(p+(normal*(.591+.767*slope)+uLight*.491)*(448.*uTexel.y),1.)).xyz*.5+.5;
   if(min(q.x,q.y)>.0&&max(q.x,q.y)<1.)b=shadTap(uFarMap,q,vec2(uTexel.y*.869));
 }
 return mix(mix(b,a,nearW),crisp,fine);
}
vec3 localLight(vec3 pos,vec3 p,vec3 n,vec3 rgb,float radius){
 vec3 v=pos-p;
 float d2=dot(v,v);
 return rgb*(.22+.78*max(0.,dot(n,normalize(v))))*max(0.,1.-d2/(radius*radius))/(1.+d2*.63);
}
vec3 shadeSurface(vec3 p,vec3 n,vec3 geo,vec3 color,float gloss,float occ,float leaf){
 vec3 view=normalize(cameraPosition-p);
 float ndl=dot(n,uLight);
 float f=shadows(p,geo)*sunVisibility(p);
 float hemi=.5+.5*n.y;
 vec3 amb=uAmbient*mix(vec3(.513,.477,.39),vec3(.964,1.082,1.258),hemi);
 float wrap=max(.0,ndl*.91+.09);
 float transmit=max(.0,-ndl)*leaf;
 float skyLit=smoothstep(-.6,1.,n.y);
 float rim=sat(1.-abs(dot(n,view)));
 float ao=occ*mix(.8,1.,skyLit);
 float open=skyVisibility(p,geo,n);
 float ambientLift=mix(.218,1.075,open*(1.372-.372*open));
 vec3 bounce=mix(vec3(.104,.093,.055),vec3(.066,.055,.033),open);
 vec3 light=(amb*ambientLift+bounce*uDay*(.21+.79*(1.-hemi)))*ao;
 ao*=mix(.34,1.,open);
 vec3 direct=uDirect*(wrap+transmit*.722)*f;
 float forward=pow(sat(dot(uLight,-view)),4.);
 direct+=uDirect*f*(forward*leaf*.553);
 // A rough dielectric catches the upper sky even when the sun itself
 // is occluded. Filter the specular lobe using the normal footprint to
 // keep ridges on wet stone and fine stitchwork stable at a distance.
 vec3 h=normalize(view+uLight+vec3(.0,.000001,.0));
 float NoV=max(.021,abs(dot(n,view))),NoL=sat(ndl);
 float NoH=sat(dot(n,h)),VoH=sat(dot(view,h));
 float polished=sat(gloss);
 float roughness=mix(.886,.161,sqrt(polished));
 vec3 dx=dFdx(n),dy=dFdy(n);
 float variance=min(.153,.124*(dot(dx,dx)+dot(dy,dy)));
 float alpha2=clamp(pow(roughness,4.)+variance,.0039,.998);
 float d=1.-(1.-alpha2)*NoH*NoH;
 float distribution=alpha2/max(.00001,d*d);
 float ggxV=NoL*sqrt(NoV*NoV*(1.-alpha2)+alpha2);
 float ggxL=NoV*sqrt(NoL*NoL*(1.-alpha2)+alpha2);
 float visibility=.5/max(.00001,ggxV+ggxL);
 float conductor=smoothstep(.636,.946,polished)*(1.-leaf);
 vec3 f0=mix(vec3(.021+.029*polished),clamp(color*1.46,.074,.693),conductor);
 vec3 fresnel=mix(f0,vec3(1.),pow(1.-VoH,5.));
 float strength=.361+.764*polished;
 vec3 sheen=uDirect*f*NoL*fresnel*min(7.41,distribution*visibility)*strength;
 vec3 reflected=reflect(-view,n);
 float dome=sat(.5+.5*reflected.y);
 vec3 ambientSpec=mix(amb*.51,uHorizon*.546,dome)*mix(.33,1.,open);
 vec3 fs=mix(f0,vec3(max(.091,1.-roughness)),pow(rim,5.));
 sheen+=fs*ambientSpec*ao*strength*(.531+.651*polished);
 direct*=1.-.612*conductor;
 float flicker=.92+.06*sin(uTime*18.)+.04*sin(uTime*39.);
 if(uCave>.5){
   vec3 wick=vec3(.544,.842,1.078);
   vec2 off=p.xz-vec2(.0,8.07)+vec2(.128,.061)*(p.y-6.);
   float range=length(off);
   float spill=1.-smoothstep(.87,3.6,range);
   float ray=1.-smoothstep(.64,1.97-.087*p.y,range);
   vec3 upWell=normalize(vec3(-.36-.25*off.x,1.,-.24-.25*off.y));
   float edge=pow(sat(1.-abs(dot(view,n))),2.5);
   float sky=sat(.269+.725*dot(n,upWell));
   float glaze=.89+.18*noise2(off*3.11+uTime*.068);
   float lobe=pow(sat(dot(n,normalize(upWell+view))),mix(18.,116.,gloss));
   light+=wick*(sky*(1.14*ray+spill*.431)+.144*spill)*glaze;
   light+=localLight(vec3(-.71,5.94,7.72),p,n,wick*4.67,10.);
   sheen+=wick*ray*gloss*(lobe*.99+.197*edge);
   vec3 amber=vec3(3.15,1.17,.283)*flicker;
   light+=localLight(vec3(-2.36,1.677,9.478),p,n,amber,5.77);
   light+=localLight(vec3(2.577,2.796,8.916),p,n,amber*.796,5.01);
   float arch=abs(p.z+.04)<abs(p.z+25.1)?-.04:-25.1;
   if(abs(p.z+50.3)<abs(p.z-arch))arch=-50.3;
   vec2 corner=arch< -44.?vec2(3.64,4.174):arch< -15.?vec2(2.70,3.72):vec2(2.37,3.504);
   light+=localLight(vec3(sign(p.x)*corner.x,corner.y,arch),p,n,amber*1.341,5.1);
   light+=localLight(vec3(-4.7,1.8,-9.2),p,n,vec3(.22,2.91,4.3),9.);
   light+=localLight(vec3(6.6,1.,-20.7),p,n,vec3(.19,3.4,4.28),10.);
   light+=localLight(vec3(-1.,2.,-26.1),p,n,vec3(9.,3.3,.36)*flicker,14.);
   light+=localLight(vec3(-6.,3.,-39.7),p,n,vec3(.19,3.9,6.7),10.);
   light+=localLight(vec3(.0,3.2,-50.),p,n,vec3(1.539,8.72,12.985),14.);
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
 light+=localLight(uLantern,p,n,vec3(.54,.87,1.0)*mix(.48,.721,uCave)*(1.-uDay*.94),6.);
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
`,Wi=`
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
`,ep=Dt+ls+`
varying vec2 vUv;
varying vec3 vTint,vPos,vNormal;
uniform sampler2D uBase,uDetail;
uniform vec3 uTint;
uniform float uGloss,uNormalAmp,uGray,uTiling,uEmission,uTri,uAge;
#ifdef GROTTO
uniform sampler2D uFissure,uFissureN;
#endif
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
 #ifdef LODE
   // World coordinates hold the same seam through adjacent blocks.
   vec2 strike=vPos.xz+vPos.y*vec2(1.081,-.549);
   float vein=fbm2(strike*10.4);
   float rock=fbm2((vPos.xy+.417*vPos.zy)*17.63);
   float dust=noise2(strike*183.61);
   float scratch=noise2((strike-vec2(.12,.24)*vPos.y)*82.19);
   float mid=dot(vPos,vec3(2.46,4.76,-1.77))+.208*vein+.556*rock+.074*scratch;
   float cleft=abs(fract(mid+.5)-.5);
   float crossSeam=abs(fract(dot(vPos,vec3(-4.72,3.08,1.71))+vein*.729+scratch*.13+.03*dust)-.5);
   float aa=min(.21,max(.008,fwidth(mid))*.54);
   float crystals=smoothstep(.744,.854,.54*dust+.63*scratch+.09*rock);
   vec3 ember=vec3(0.);
   #if LODE==1
     float seam=1.-smoothstep(.015-aa,.024+aa,cleft);
     float oxide=smoothstep(.493,.715,.697*vein+.118*scratch+.273*rock);
     float band=smoothstep(.34,.62,.497*vein+.473*rock+.172*scratch-.331*crossSeam);
     float speck=crystals*band;
     float metal=max(seam*.714*(.091+.909*band),max(speck,.61*(1.-smoothstep(.019-aa,.043+aa,crossSeam))*band));
     float ore=smoothstep(.624,.826,.354*rock+.376*vein+.282*scratch+.14*dust);
     metal=max(metal,ore*band*.936);
     vec3 base=mix(col*vec3(.793,.807,.861),vec3(.073,.066,.061),.276)*(.669+.574*dust);
     vec3 rind=mix(vec3(.071,.045,.021),vec3(.354,.121,.063),sat(1.51*rock-.14));
     vec3 crust=mix(vec3(.016,.082,.067),vec3(.061,.262,.192),scratch*.71+dust*.29);
     vec3 chalco=mix(vec3(.321,.075,.025),vec3(.957,.339,.129),.671*dust+.29*rock);
     col=mix(base,rind,band*.73);
     col=mix(col,crust,oxide*.923);
     col=mix(col,chalco,sat(metal*(1.341-.889*oxide)));
     occ*=.882+.218*rock-.084*(1.-band);
     gloss=.128+.17*scratch+.531*metal;
     ember=chalco*.064*metal*(1.-uSurface.y);
   #else
     float seam=1.-smoothstep(.006-aa,.034+aa,min(cleft,.167+crossSeam-.313*rock));
     float ash=.31*rock+.316*scratch+.45*vein;
     float fissure=seam*smoothstep(.412,.709,ash+.133*dust);
     float hot=max(fissure,smoothstep(.774,.851,ash+.118*dust));
     float pulse=.816+.211*sin(uTime*2.91-vPos.y*6.27+vein*3.18);
     col=col*vec3(.36,.282,.352)*(.436+.741*rock);
     col+=vec3(.016,.008,.01)*dust;
     col=mix(col,vec3(.175,.038,.01),.79*hot);
     ember=vec3(1.78,.125,.012)*hot*(.339+1.35*dust)*pulse;
     ember+=vec3(.267,.015,.003)*seam*pulse*ash;
     gloss=.184+.241*rock+.151*scratch;
   #endif
 #endif
 #ifdef GROTTO
   // Strike lines run through adjacent rock meshes. A second triplanar
   // layer breaks up the large forms at arm's length.
   vec3 powder=pow(abs(gn),vec3(5.));
   powder/=max(.0001,powder.x+powder.y+powder.z);
   vec3 pt=vPos*.667;
   vec3 schist=texture2D(uFissure,pt.zy).rgb*powder.x+texture2D(uFissure,pt.xz).rgb*powder.y+texture2D(uFissure,pt.xy).rgb*powder.z;
   vec3 snx=texture2D(uFissureN,pt.zy).xyz-.5,sny=texture2D(uFissureN,pt.xz).xyz-.5,snz=texture2D(uFissureN,pt.xy).xyz-.5;
   vec3 bumps=vec3(.0,snx.y,snx.x)*powder.x+vec3(sny.x,0.,sny.y)*powder.y+vec3(snz.xy,.0)*powder.z;
   vec2 wall=vPos.xz+vPos.y*vec2(.21,-.54);
   float hw=dot(schist,vec3(1.44,2.7,1.17));
   float grain=noise2(wall*51.89);
   float block=fbm2(wall*vec2(.448,1.241));
   float breakUp=fbm2(wall*5.36);
   float run=vPos.y+.38*block+.086*breakUp+.14*vPos.x-.116*vPos.z;
   float furrow=.53*sin(15.*run)+.38*sin(8.7*run+block*3.32)+.14*sin(41.*run);
   float salt=smoothstep(.69,.804,block+.188*breakUp+.129*grain);
   float seam=smoothstep(.38,.77,block+.38*breakUp+.062*hw);
   float chips=smoothstep(.484,.794,grain*.24+hw*1.39);
   float quartz=smoothstep(.789,.831,abs(furrow)+.151*grain);
   float detail=1.-smoothstep(15.,32.,length(cameraPosition-vPos));
   float low=1.-smoothstep(.064,.913,vPos.y+.095*grain);
   vec3 tint=mix(vec3(.584,.646,.73),vec3(1.056,.931,.764),salt);
   n=normalize(n+.971*detail*bumps);
   #if GROTTO==1
      // Limestone wall with a calcite rim and fine wet clefts.
      float ledge=clamp(.48+.64*gn.y,0.,1.);
      float life=smoothstep(.52,.893,.6*block+.29*breakUp+.24*ledge+.18*grain);
      col*=tint*(.43+.56*seam+.31*chips+.16*furrow);
      col=mix(col,col*vec3(.473,.67,.203)*(.41+1.36*hw),life*.94);
      col+=vec3(.045,.039,.027)*quartz*seam*(.37+grain);
      gloss=clamp(.129+.399*block+.347*chips-life*.29,.038,.76);
      occ*=.712+.288*seam;
   #elif GROTTO==2
      // Worn riverbed. Reduce the value and flatten the normal where
      // a film of water fills the hollows between the flaky stones.
      float damp=smoothstep(.535,.73,block+.36*breakUp+.053*grain);
      col*=tint*(.979+.328*chips+.25*salt)*(1.-.422*damp);
      gloss=.159+.446*damp+.143*chips;
      n=normalize(mix(n,gn,.513*damp));
      float coil=length(vPos.xz-vec2(0.,8.07));
      float ring=length(vPos.xz-vec2(-2.3,5.4));
      vec2 hemp=(vPos.xz-vec2(-.257,8.11))*vec2(.932,1.251);
      float loose=1.-smoothstep(.281,.456,length(hemp));
      float keg=smoothstep(.269,.625,length(vPos.xz-vec2(2.364,7.85)));
      float crate=smoothstep(.31,.745,length(vPos.xz-vec2(2.64,6.76)));
      occ*=(1.-loose*.605)*(.327+.673*keg)*(.292+.708*crate);
      occ*=(.348+.652*smoothstep(.217,.523,coil))*(.49+.51*smoothstep(.88,1.282,ring));
   #elif GROTTO==3
      // Warm flowstone formed in layers around cold, damp cores.
      float line=sin(vPos.y*26.+breakUp*2.15);
      col*=tint*(.694+.385*seam+.117*line+.15*chips);
      gloss=.357+.237*seam;
   #elif GROTTO==4
      float face=abs(dot(gn,normalize(cameraPosition-vPos)));
      float rim=pow(max(0.,1.-face),2.);
      vec3 jade=col;
      col*=.17+.42*breakUp+.35*grain;
      col+=jade*(.71+.39*grain)*quartz;
      gloss=.719;
      n=normalize(mix(gn,n,.213));
   #endif
   col*=1.-.169*low;
 #endif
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
   }else if(uAge<8.5){
     float throwLine=sin((vPos.y+.0017*wash)*617.)*fine;
     float slip=smoothstep(.32,.65,noise2(vPos.xz*31.)+.16*grit);
     gloss*=.66+.27*slip+.084*throwLine;
     col*=.712+.356*wash+.076*throwLine+.26*grit;
     n=normalize(n+vec3(.0,.033*throwLine,.0));
   }else if(uAge<9.5){
     // Water deposits in pits, polished shoulders on the bronze relief.
     float salt=smoothstep(.5,.76,.36*patchTone+.42*wash+.27*grit);
     float crust=smoothstep(.41,.87,.42*wash+.38*grit+.23*noise2(q*136.));
     vec3 copper=mix(col*vec3(1.22,.917,.69),vec3(.027,.121,.105),salt*.837);
     col=copper*(.644+.47*crust+.213*grit);
     float rim=1.-sat(abs(dot(gn,normalize(cameraPosition-vPos))));
     col+=vec3(.175,.107,.061)*(1.-salt)*pow(rim,2.63);
     gloss=.721-.409*salt+.105*grit;
     occ*=.643+.386*crust;
   }else if(uAge<10.5){
     // Waxy bloom, fibrous vertical ridges and small patches of lichen
     // follow the tapered pole's circumference and the slanted culm.
     vec2 a=vUv+vec2(.00073*sin(vUv.y*3.+patchTone),0.);
     float fiber=noise2(a*vec2(419.,3.73));
     float split=noise2(a*vec2(117.,1.34));
     float powder=fbm2(a*vec2(51.,17.1));
     float pattern=fbm2(a*vec2(21.,4.1));
     float grain=noise2(a*vec2(377.,193.));
     float phloem=smoothstep(.712,.923,.47*grain+.41*pattern+.24*fiber);
     float stain=smoothstep(.598,.834,.37*powder+.47*pattern+.139*grain+.153*patchTone);
     float scar=smoothstep(.639,.831,.712*split+.31*fiber+.13*grit);
     float age=1.-smoothstep(.613,3.11,vUv.y+.81*wash);
     col*=mix(vec3(.639,.888,1.104),vec3(1.25,1.107,.792),pattern);
     col*=.613+.263*patchTone+.273*powder+.147*grit;
     col=mix(col,col*vec3(.5,.349,.287),.633*stain+.282*age);
     col*=1.+fine*(.26*(fiber-.5)+.21*(grain-.5)-.268*scar);
     col+=vec3(.113,.135,.099)*fine*phloem;
     vec3 lateral=vec3(gn.z,0.,-gn.x);
     n=normalize(n+lateral*(fiber-.5)*fine*.186+vec3(0.,.085*grain-.041,0.));
     gloss=.277+.108*powder-.148*stain+.082*split;
     occ*=.911+.114*patchTone-.196*age;
   }else{
     // Sun-bleached scales at a bark ridge, dark damp creases in the
     // furrows and moss where the upper surface of a limb traps water.
     float conifer=step(11.5,uAge);
     vec2 stream=vUv*vec2(23.,4.7+conifer*6.2);
     float ridge=fbm2(stream+vec2(.59*wash,.0));
     float scale=fbm2(q*13.7);
     float dapple=fbm2(q*1.471);
     float pit=smoothstep(.66,.937,.827*ridge+.252*scale+.053*grit);
     float moss=smoothstep(.691,.891,.361*dapple+.43*patchTone+.315*scale+.089*grit+.213*gn.y);
     float sage=smoothstep(.743,.856,.237*grit+.267*wash+.506*ridge+.196*dapple);
     vec3 lichen=mix(vec3(.027,.042,.008),vec3(.149,.212,.041),scale)*(.69+.912*grit);
     col*=mix(vec3(.843,.8,.814),vec3(1.286,1.213,1.16),patchTone)*(.721+.36*scale+.386*ridge);
     col*=1.-pit*.384*fine;
     col=mix(col,vec3(.353,.381,.235)*(.46+.81*scale),.504*sage*fine);
     col=mix(col,lichen,.821*moss);
     n=normalize(n+vec3(.401,-.102,.252)*(ridge-.497)*fine);
     gloss=.078+.104*ridge+.089*wash-.114*moss;
     occ*=.792+.278*grit+.169*dapple-.242*pit;
   }
 }
 if(uTri>2.5){
    vec2 pt=vPos.xz+vec2(.56,1.31)*vPos.y;
    float lichen=fbm2(pt*7.85)*.7+noise2(pt*2.72)*.27+.14*noise2(pt*49.);
    float moss;
    if(uTri<3.5){
      float high=uCave>.5?5.677-vPos.y:vPos.y-12.;
      float seam=min(abs(high-.369),abs(high-.689));
      float joint=1.-smoothstep(.004,.046,seam+.013*noise2(pt*31.));
      float fleck=noise2(pt*99.);
      float quartz=smoothstep(.722,.963,fleck+.151*noise2(pt*23.));
      float chip=smoothstep(.391,.817,.73*noise2(pt*18.2)+.36*noise2(pt*51.));
      col=mix(col,col*vec3(1.83,1.61,1.43),quartz*.618);
      col*=(.661+.51*chip+.211*fleck)*(1.-joint*.484);
      n=normalize(mix(n,normalize(cross(dFdx(vPos),dFdy(vPos))),.236));
      gloss+=.148*quartz;
      moss=smoothstep(.617,.778,lichen+.162*joint+.117*(1.-sat(high*1.6)));
      moss*=1.-.32*smoothstep(.49,.961,gn.y);
      occ*=.46+.54*smoothstep(.0,.54,high);
      col*=.959+noise2(pt*92.)*.22;
      if(uCave<.5)col*=mix(.39,1.,smoothstep(1.07,1.22,length(vPos.xz)));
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
 if(uAge>9.5&&uAge<10.5){
    vec3 eye=normalize(cameraPosition-vPos);
    float rim=pow(sat(1.-abs(dot(eye,n))),2.74);
    float open=skyVisibility(vPos,gn,n);
    float diff=sat(dot(n,uLight));
    // The waxy cuticle forms a vertical reflection, broken up by nodes.
    float cylinder=pow(sat(dot(normalize(n.xz+vec2(.00001)),normalize((uLight+eye).xz+vec2(.00001)))),19.);
    float sun=shadows(vPos,gn)*sunVisibility(vPos);
    c+=vec3(.066,.11,.128)*(.142+.762*rim)*(.229+.771*open)*uDay;
    c+=vec3(.691,.805,.687)*cylinder*diff*sun*gloss*.245*uSun;
 }
 #if defined(GROTTO) && GROTTO==4
   c+=jade*vec3(.691,.946,1.061)*(.211+.785*rim+.318*salt+.469*quartz);
   c+=pow(sat(dot(normalize(cameraPosition-vPos),reflect(vec3(.795,-.466,-.375),n))),65.)*vec3(.22,.799,.965);
 #endif
 if(uTri>3.5)c+=wetReflection(vPos,n,wet*(1.-uSurface.y));
 c*=mix(1.,occ,.51);
 #ifdef HUNG
    if(vPart<.5)c+=mulberryPaper(col,gn);
    if(vPart>3.5&&vPart<4.5)c+=col*uDirect*.204*sat(dot(-gn,uLight))*occ;
 #else
    c+=uEmission*col;
    #ifdef LODE
      c+=ember;
    #endif
 #endif
 if(abs(uEmission-.113)<.002)c+=uEvening*col*vec3(2.1,1.86,.98);
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`,tp=`
attribute vec4 mask,beds;
attribute vec3 furrow;
varying vec4 vWeights,vCover;
varying vec3 vRidge;
`+Wi.replace("vUv=uv;","vUv=uv; vWeights=mask; vCover=beds; vRidge=furrow;"),sp=Dt+ls+`
varying vec4 vWeights,vCover;
varying vec3 vRidge;
varying vec3 vPos,vNormal,vTint;
uniform sampler2D tGrass,tTrail,tEarth,tRock,tCobble,tGravel,nCobble,nRock,nTrail;
void main(){
 vec3 gn=normalize(vNormal);
 vec3 n=gn;
 vec2 xz=vPos.xz;
 float dirt=vWeights.x,pave=vWeights.y,shore=vWeights.z,grime=vWeights.w;
 float ld=distance(vPos,cameraPosition);
 float macro=noise2(xz*.25)*.47+noise2(xz*.067)*.35+noise2(xz*.897)*.18;
 float wild=fbm2(xz*vec2(.091,.157)+.71*macro);
 float growth=smoothstep(.262,.674,wild+.155*macro-.114*shore);
 float mica=noise2(xz*2.31);
 float edge=noise2(xz*3.1)*.34-.17;
 float slope=1.-gn.y;
 float rock=smoothstep(.20,.58,slope+edge*.6);
 vec2 uv=xz*.273;
 vec3 meadow=texture2D(tGrass,uv).rgb;
 float lum=dot(meadow,vec3(.28,.63,.09));
 vec3 cool=vec3(.157,.298,.111),mature=vec3(.656,.567,.191);
 vec3 grass=vec3(lum)*mix(cool,mature,growth)*(.482+.696*macro);
 float flush=smoothstep(.48,.79,macro-.122*growth+.249*mica);
 grass=mix(grass,lum*vec3(.328,.556,.123),flush*.764);
 float leafLitter=smoothstep(.4,.805,grime+.251*growth+.396*(wild-.5)+.219*mica);
 vec3 soil=texture2D(tEarth,xz*.25).rgb;
 grass=mix(grass,soil*vec3(.946,.92,.741)*(.619+.535*wild),leafLitter);
 float tilled=smoothstep(.052,.928,vRidge.x+.159*(mica-.432));
 float relief=vRidge.y+.013*(mica-.5);
 float resolve=1.-smoothstep(.187,.67,fwidth(relief));
 float trough=cos(relief*6.2831853)*resolve;
 float plough=.5+.5*trough;
 vec3 earth=soil*vec3(.927,.697,.462)*(.481+.429*wild-.113*trough);
 float distant=smoothstep(16.,59.,ld);
 float crop=tilled*smoothstep(.0,.868,plough)*mix(1.,.724,vRidge.z);
 grass=mix(grass,earth,tilled);
 grass=mix(grass,mix(vec3(.026,.079,.011),vec3(.068,.165,.021),vRidge.z)*(.593+.708*mica),crop*distant);
 // The hue of each bed comes from its nearby plant instances. Keep
 // fine, broken colour under the flowers as geometry thins out.
 float petal=smoothstep(.136,.754,.41*macro+.51*mica+.207*noise2(xz*5.7));
 float dots=noise2(xz*8.91);
 float dapple=smoothstep(17.,69.,ld)*(.154+.592*petal);
 float band=smoothstep(.321,.652,dots+.113*(wild-.47));
 vec3 blossoms=vCover.rgb*dapple*(.141+1.16*band);
 grass=grass*(1.-sat(dot(blossoms,vec3(.81,.38,.39))))+blossoms*vec3(.89,.88,.936);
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
 vec2 tangents=vec2(dFdx(relief),dFdy(relief));
 vec2 ax=dFdx(xz),az=dFdy(xz);
 float detUV=ax.x*az.y-ax.y*az.x;
 vec2 across=vec2(az.y*tangents.x-ax.y*tangents.y,ax.x*tangents.y-az.x*tangents.x);
 across*=sign(detUV)*inversesqrt(max(1.e-18,dot(across,across)));
 vec3 high=texture2D(nTrail,xz*.893+vec2(.248,.649)).xyz*2.-1.;
 det.xy+=high.xy*.566*(1.-paved);
 det.xy+=across*.287*tilled*sin(relief*6.2831853)*resolve;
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
 contact*=1.-.746*vCover.w*(1.-path*.803);
 vec3 lit=shadeSurface(vPos,n,gn,c,gloss,.95*contact,.0);
 lit+=wetReflection(vPos,n,rainFilm)*.73*(1.-uSurface.y);
 lit*=mix(1.,contact,.64);
 gl_FragColor=vec4(haze(lit,vPos),1.);
}
`,Pi=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,op=`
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
`,ip=`
uniform sampler2D inputTex,depthTex,bloomTex,airTex,adapted;
uniform vec2 airCell;
uniform float airEnabled,daylight;
uniform vec4 weatherFront;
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
 vec3 enhance=clamp(c-soft,-.36*c,.38*c)*sharp*(quality>1.5?.513:.324);
 if(hi-lo<max(.018,hi*.19))return c+enhance;
 vec2 dir=vec2(id+ie-ia-ib,ia+id-ib-ie);
 dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+max(.006,(ia+ib+id+ie)*.03125)),vec2(-6.),vec2(6.))*pixel;
 vec3 c0=.5*(texture2D(inputTex,uv+dir*.167).rgb+texture2D(inputTex,uv-dir*.167).rgb);
 vec3 c1=c0*.5+.25*(texture2D(inputTex,uv+dir*.5).rgb+texture2D(inputTex,uv-dir*.5).rgb);
 return mix(c, (luma(c1)<lo||luma(c1)>hi)?c0:c1,.31+.48*smoothstep(.23,.96,ratio))+enhance;
}
`+Jd+`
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
 vec3 bounce;
 vec2 visibilityMask=visibility(z,bounce);
 c*=visibilityMask.x*visibilityMask.y;
 if(quality>1.5){
    // Albedo proxy from the shaded receiver. Cap the total deposit so
    // bright pools and lamps stay local and a black silhouette stays black.
    vec3 response=clamp(sqrt(max(c,vec3(.0)))*1.419,vec3(.084),vec3(.647));
    vec3 light=bounce*response*1.712;
    c+=min(.59*c+.0018,light);
 }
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
   c+=vec3(1.,.82,.54)*intensity*(.0068*beam+.0048)*exp(-ds*2.773);
 }
 vec2 v=(uv-.5)*vec2(1.2,1.);
 float border=dot(v,v);
 c*=1.-.29*vignette*border;
 float gain=1.;
 if(quality>.5){
    vec2 meter=texelFetch(adapted,ivec2(0),0).rg;
    gain=exp2(meter.x+meter.y/255.-.325);
 }
 c=film(c*exposure*gain);
 // Keep the toe open at night. In clear daylight preserve dark timber
 // against the sky and avoid tinting the grey axis with a uniform wash.
 float light=luma(c);
 float day=smoothstep(.06,.61,light);
 float sunlit=(1.-cave)*daylight*(1.-.724*weatherFront.y);
 vec3 grade=mix(vec3(.909,1.027,1.126),vec3(1.013,1.013,.981),day);
 vec3 chroma=c-light;
 float span=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
 float pigment=1.08+sunlit*(.211-.156*smoothstep(.187,.769,span));
 float minC=min(chroma.r,min(chroma.g,chroma.b));
 // Gamut-limit saturated reds instead of clipping the green channel.
 pigment=min(pigment,1.+max(0.,light+minC)*.847/max(.000001,-minC));
 c=(light+chroma*pigment)*mix(grade,vec3(1.),cave*.77);
 c*=1.-sunlit*(.096+.208*(1.-smoothstep(.0,.211,light)))*(1.-smoothstep(.17,.676,light));
 c+=vec3(.44,-.05,-.06)*damage*smoothstep(.05,.51,border);
 c=pow(max(vec3(0.),c),vec3(1./2.2));
 c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.003;
 gl_FragColor=vec4(c,1.);
}
`,np=`
uniform highp sampler2DShadow uCloseMap, uFarMap;
uniform mat4 uCloseProj,uFarProj,worldRay;
uniform vec4 uAtlas;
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
    if(max(abs(a.x-.5),abs(a.y-.5))<.494)vis=texture(uCloseMap,vec3(a.x*uAtlas.x,a.yz));
    else if(max(abs(b.x-.5),abs(b.y-.5))<.494)vis=texture(uFarMap,b);
    float weight=1./(1.+.044*t+.00083*t*t);
    sum+=vis*weight*ds;
 }
 float forward=max(0.,dot(dir,uLight));
 float phase=.256+.938*pow(forward,3.1)+3.56*pow(forward,14.);
 vec3 c=uDirect*sum*phase*.000626*uSun*(.45+.55*smoothstep(4.,23.,endDist));
 gl_FragColor=vec4(c,log2(z+1.)/11.);
}
`,a0=y(-.038,-.086,.006),ha=y(.038,-.086,.006),h0=["L","R"],gt=a=>a==="L"?-1:1,ap={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27,ivory:28,blackSilk:29,mist:30,scarlet:31,jade:32,gilt:33,silk:34,ironwork:35,pelt:36,bronze:37,lid:38};class Jh{constructor(e){this.role=e,this.hero=e==="hero",this.court=e==="guide"||e==="stranger",this.woman=["vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||this.court,this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,Q(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0),this.hero&&this.joint("charm","body",-.097,.002,-.133,Q(0,.558));for(const t of h0){const s=gt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),this.joint("cap"+t,"body",s*.188,.332,0),this.joint("sleeve"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*.188,.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new To;surfaces=[];indices=[];weights=[];hero;woman;court;masked;old;loose;joint(e,t,s,o,i,n=0){const r=t?this.joints.get(t):null,c=y(s,o,i),l=hi(n),h=r?c.clone().applyQuaternion(r.world).add(r.pos):c.clone(),f=r?r.world.clone().multiply(l):l.clone(),d={id:e,parent:t,at:c,rot:l,pos:h,world:f};this.ids.set(e,this.joints.size),this.joints.set(e,d)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),n=new Ie(0);t(n);const r=y();for(const{s:c,key:l}of n.buckets.values()){const h=this.geo.start,f=ap[l];if(f===void 0)throw Error("未知角色材质 "+l);for(let d=0;d<c.p.length;d+=3){r.fromArray(c.p,d);const p=s?.(r);let u=i,m=0;p&&(u=this.ids.get(p[0]),m=E(p[1])),this.indices.push(i,u,0,0),this.weights.push(1-m,m,0,0),r.applyQuaternion(o.world).add(o.pos),this.geo.p.push(r.x,r.y,r.z),this.geo.c.push(c.c[d],c.c[d+1],c.c[d+2]),this.surfaces.push(f)}for(const d of c.uv)this.geo.uv.push(d);for(const d of c.idx)this.geo.idx.push(h+d)}}finish(){const e=this.geo.geometry(),t=e.getAttribute("normal"),s=e.index.array,o=t.array;for(let n=0;n<s.length;n+=3){const r=s[n]*3,c=s[n+1]*3,l=s[n+2]*3;o[r]||o[r+1]||o[r+2]||i(r,c,l),o[c]||o[c+1]||o[c+2]||i(c,r,l),o[l]||o[l+1]||o[l+2]||i(l,c,r)}function i(n,r,c){const l=o[r]||o[r+1]||o[r+2]?r:c;o[n]=o[l],o[n+1]=o[l+1],o[n+2]=o[l+2]}if(this.morphs.size){const n=new Float32Array(this.geo.start*4);for(const[r,c]of this.morphs)n.set(c,r*4);e.setAttribute("gesture",st(n,4))}return e.setAttribute("surface",st(this.surfaces,1)),e.setAttribute("skinIndex",new Wl(this.indices,4)),e.setAttribute("skinWeight",st(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const Yl=`attribute float surface; varying float vSurface,vKnuckle,vPad; varying vec3 vBind;
`+Wi.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;vPad=0.;"),rp=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp,uPresent;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+Yl.replace("vec3 transformed=position;",`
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
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),e4=Dt+ls+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle,vPad;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire,tPalm;
uniform vec4 uGear,uFace;uniform vec3 uCornea;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
uniform vec4 uWeld,uLeaf;
${Od}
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
   velvet*=1.-.69*skin;
   float key=clamp((dot(K,n)+.09+skin*.18)/1.17,0.,1.);
   float shadow=falloff(p,gn);
   float kick=pow(sat(.1+dot(gn,rim)),2.1);
   vec3 base=vec3(.078,.065,.06)+vec3(.104,.126,.154)*(.12+.88*sat(.3+.62*n.y))+
     vec3(.139,.164,.191)*sat(dot(n,fill));
   vec3 col=c*base;
   if(vSurface>9.5&&vSurface<10.5)col+=vec3(.022,.028,.032)*c;
   col+=(c*key*(1.12+skin*.131)+spec*.407)*vec3(1.11,.916,.785)*mix(.095+.905*shadow,.219+.781*shadow,skin);
   if(vSurface>23.5&&vSurface<26.5){kick*=.48;velvet*=.65;}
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
 if(vSurface>37.5){
    float lower=step(1.5,uv.y);
    float t=uv.y-2.*lower;
    float start=1.-smoothstep(.0,.21,uv.x);
    float gutter=smoothstep(.07,.51,t);
    float band=exp(-(t-.105)*(t-.105)*172.);
    float y=vBind.y-1.585;
    float x=abs(vBind.x);
    float lift=.00378*smoothstep(.012,.019,x)*(1.-smoothstep(.041,.061,x));
    float ux=.512-sign(vBind.x)*(x+lift)/.255;
    float uy=.624+(y-.064)*3.91;
    float st=lower>.5?min(uy,.600-.003*t):max(uy,.651+.006*t);
    vec3 skin=texture2D(tFace,.5*vec2(ux,1.+st)).rgb*vec3(.823,.825,.837);
    float scatter=noise2(vec2(uv.x,t*.096)*169.);
    float soft=.77+.23*noise2(vec2(ux,uy)*276.);
    vec3 shade=mix(skin*.103,skin*.87,lower);
    c=mix(shade,skin*mix(.261,1.01,lower),gutter)*(.86+.21*scatter+.026*soft);
    c*=vec3(1.+.05*start,1.-.22*start,1.-.21*start);
    c+=vec3(.032,.023,.018)*band*lower*(.15+.54*sin(uv.x*3.14159));
    gloss=.036+.072*band*lower;
 }else if(vSurface>31.5){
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
   float filament=mix(.697,strand,aa)*sat(dot(gn,L)+.399);
   c+=vec3(.017,.016,.015)*streak*filament;
   c+=vec3(.011,.011,.012)*edge*filament*(.58+.36*noise2(uv*vec2(43.,8.)));
   gloss=.027;
   n=normalize(mix(gn,woven,.034));
   #ifndef STAGE
      vec3 viewDirection=normalize(cameraPosition-vPos);
      vec3 H2=normalize(viewDirection+vec3(.19,.88,.42));
      float F2=dot(fiber,H2);
      float core=pow(sat(1.-F2*F2),19.)*sat(.46+.54*gn.y);
      c+=vec3(.016,.017,.019)*core*uDay*mix(.89,strand,aa);
   #endif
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
      expr.y+=brow*(-.0053-.0014*inner+.009*strain+.044*(dx-.117));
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
      if(uIndex==0.)q*=vec2(1.049,1.068);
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
      eye*=.921-.626*smoothstep(-.005,.017,rel.y+.026*uBlink);
      vec2 lamp=uIndex==0.?uCornea.xy-.56*uFocus/.02534:vec2(-.271,.215);
      float radiance=uIndex==0.?uCornea.z:1.;
      float aa=clamp(fwidth(q.y)*.32,0.,.118);
      float specular=length(q-lamp);
      eye+=vec3(.845,.772,.633)*radiance*(1.-smoothstep(.007,.141+aa,specular));
      eye+=vec3(.059,.062,.065)*radiance*(1.-smoothstep(.072,.392,specular));
      eye+=vec3(.094,.091,.106)*(1.-smoothstep(.007,.113,length(q-lamp-vec2(.39,-.088))));
      eye+=vec3(.065,.051,.042)*(1.-smoothstep(.0,.093,abs(rel.y+.015)*11.))*(1.-sat(pupil));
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
 if(vSurface>9.5&&vSurface<12.5){
    // Skin scatters a small fraction of the backlight through the rim.
    // A full-strength cloth rim would draw a bright line under the chin.
    rim*=.193+.317*smoothstep(.01,.52,gn.y);
 }
 if(uIndex==0.&&uCave<.5){
    // Woven fabric scatters at grazing angles. Evaluate it on the smooth
    // drape normal so folds, rather than each noisy yarn, catch skylight.
    float cloth=float(vSurface<.75||(vSurface>12.5&&vSurface<20.5)||abs(vSurface-21.)<.45);
    float sky=skyVisibility(vPos,gn,n);
    float daylight=uDay*(.39+.61*sky);
    float slope=sat(.31+.69*gn.y);
    float velvet=pow(sat(1.-abs(dot(gn,view))),1.75);
    vec3 tone=mix(vec3(.448,.564,.636),vec3(.661,.792,.934),slope);
    rgb+=daylight*tone*c*(.079+cloth*.162);
    rgb+=cloth*daylight*velvet*vec3(.013,.018,.029)*(.477+slope);
 }
 rgb+=rim*(uHorizon*.021+(edge+.39*max(dot(-view,uLight),0.))*vec3(.39,.29,.196)*uSun);
 if(vSurface>9.5&&vSurface<12.5){
    float wrap=sat(.43+.57*dot(n,view));
    float face=step(vSurface,11.5);
    vec3 fill=vec3(.103,.129,.162)*(.4+.6*wrap)+vec3(.136,.084,.059)*(.57+.43*n.y);
    float key=pow(sat(dot(n,normalize(vec3(-.48,.59,.37)+view))),2.);
    float scatter=pow(sat(1.-dot(n,view)),1.59)*(.32+.68*sat(dot(n,-uLight)));
    vec3 skinLight=fill*.68+c*.035+vec3(.064,.054,.041)*key+vec3(.28,.085,.043)*scatter;
    rgb+=c*skinLight*mix(.146,1.,uDay)*(.56+.44*face);
    if(uIndex==0.&&vSurface<10.5){
       float bounce=sat(.5+.5*gn.y)*(.38+.62*wrap);
       float room=1.-smoothstep(.017,.167,dot(rgb,vec3(.257,.528,.215)));
       rgb+=c*vec3(.033,.039,.051)*room*(.48+.52*bounce)*uDay;
    }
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
`;function cp(a,e,t,s,o){const i=new Pe({uniforms:{...a.uniforms,tCloth:{value:a.maps.cloth},tGrain:{value:a.maps["cloth.nor"]},tHide:{value:a.maps.wood},tHideN:{value:a.maps["wood.nor"]},tFace:{value:(s>3?a.maps.wanderers:a.maps.faces)||a.maps.lime},tWeave:{value:s>=2?a.maps.brocade:a.maps.homespun},tAttire:{value:a.maps.clothkit},tPalm:{value:a.maps.dermis},uGear:{value:new Et(0,0,0,0)},uKnot:{value:y()},tDeform:{value:ud},uFace:{value:new Et(0,0,0,0)},uGrasp:{value:new Vt},uPresent:{value:new Vt},uFocus:{value:new Vt},uCornea:{value:y(-.271,.215,.92)},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uLeaf:{value:new Et},uWeld:{value:new Et(0,0,0,0)},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uRiver:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?rp:Yl,fragmentShader:e4,vertexColors:!0,side:ot,name:"人物 · "+o}),n=new Ch(t.g,i);n.name=o;const r={};for(const{id:c,parent:l,at:h,rot:f}of t.bones){const d=new vd;d.name=c,d.position.copy(h),d.quaternion.copy(f),d.rotation.order="YXZ",r[c]=d,l?r[l].add(d):n.add(d)}if(n.bind(new bd(Object.values(r))),n.boundingSphere=new ur(y(0,.91,0),2.64),n.layers.enable(1),s===0){const c=y(),l=y(),h=y(),f=new Te,d=i.uniforms.uCornea.value;n.onBeforeRender=(p,u,m)=>{if(u.overrideMaterial||!(m instanceof Ta)||(c.setFromMatrixPosition(r.head.matrixWorld),h.setFromMatrixPosition(m.matrixWorld).sub(c),h.lengthSq()>96))return;h.normalize();const g=i.uniforms,v=!!i.defines?.STAGE,b=v?1:Math.min(1,g.uSun.value);l.copy(v?g.keyDir.value:g.uLight.value);const x=l.dot(h);f.setFromRotationMatrix(r.head.matrixWorld).invert(),l.addScaledVector(h,.91).normalize().applyQuaternion(f),d.set(E(-.671*l.x,-.631,.631),E(.704*l.y,-.124,.553),(.56+.49*b)*(.416+.584*j(-.8,.49,x)))}}return e.add(n),{model:n,bones:r,mat:i}}function lp(a,e){const t=a.geometry,s=a.skeleton,o=t.getAttribute("skinIndex"),i=new V0;i.name="照水 · 剑柄";const n=t.getIndex(),r=e.uniforms,c=new Pe({uniforms:{...r,uRiver:{value:1},uSteel:{value:.37},uWeld:{value:new Et},uStrike:{value:0},uFade:{value:1},uKnot:{value:y()},uLeaf:{value:new Et}},vertexShader:Yl,fragmentShader:e4,vertexColors:!0,side:ot,name:"照水 · 铭文"}),l=s.bones.findIndex(h=>h.name==="weapon");for(const h of["weapon","tassel"]){const f=s.bones.findIndex(m=>m.name===h),d=[];for(let m=0;m<n.count;m+=3)o.getX(n.getX(m))===f&&d.push(n.getX(m),n.getX(m+1),n.getX(m+2));const p=new t0;for(const m of["position","normal","color","surface","uv"])p.setAttribute(m,t.getAttribute(m));p.setIndex(d);const u=new vt(p,c);u.name=h,u.matrixAutoUpdate=!1,u.matrix.copy(s.boneInverses[l]),u.layers.enable(1),i.add(u)}return i.position.set(0,1.468,0),{root:i,mat:c}}const Ar=y(),L2=y(),C2=y(),$1=y(),y0=y(),Hs=y(),Hi=y(),Q1=y(),il=y(),as=new Te,D2=as.clone(),Zo=as.clone(),si=as.clone(),Ni=as.clone(),R2=as.clone(),V2=as.clone(),t4=as.clone(),Pr=as.clone(),F1=y(0,-1,0),Ga=y(),Lr=y();function hp(a,e,t,s,o){const i=a.b;L2.set(.013*k(o*2.3)-.037*s,.904-.079*t+.008*T(o*3.1),-.025*t),i.hip.position.lerp(L2,e),i.hip.quaternion.slerp(Q(-.018,.493,-.039*s),e);for(const n of h0){const r=gt(n),c=r>0,l=i[`thigh${n}`],h=i[`shin${n}`],f=i[`foot${n}`],d=c?-1.071:.099;C2.copy(l.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),$1.set(c?-.021:.004,.11,c?.246:-.242),y0.subVectors($1,C2);const p=E(y0.length(),.13,.854);y0.normalize(),Hs.set(c?.849:-.337,-.05,c?-.563:-1),Hs.addScaledVector(y0,-Hs.dot(y0)).normalize();const u=h.position.length(),m=f.position.length(),g=(p*p+u*u-m*m)/(2*p);Hi.copy(y0).multiplyScalar(g).addScaledVector(Hs,Ze(O(0,u*u-g*g))),Q1.copy(y0).multiplyScalar(p).sub(Hi),Zo.copy(i.hip.quaternion).invert(),si.setFromUnitVectors(il.copy(h.position).normalize(),Hi.normalize().applyQuaternion(Zo)),Zo.premultiply(t4.copy(si).invert()),Ni.setFromUnitVectors(il.copy(f.position).normalize(),Q1.normalize().applyQuaternion(Zo)),R2.copy(Ni).invert().multiply(Zo).multiply(Q(0,d,-.006*r)),l.quaternion.slerp(si,e),h.quaternion.slerp(Ni,e),f.quaternion.slerp(R2,e)}}function fp(a,e){const t=a.b;Ar.set(0,.144,0),as.identity();for(const o of[t.scabbard,t.body,t.hip])Ar.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),as.premultiply(o.quaternion);const s=k(A*e);D2.copy(Q(A/2,0,0)),t.weapon.position.copy(Ar).lerp($1.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*k(2*A*e),t.weapon.position.y+=.431*k(2*A*e),t.weapon.scale.copy(t.scabbard.scale).lerp($1.set(2.626,1.836,1.74),e),V2.setFromAxisAngle(F1,s*2.21),t.weapon.quaternion.copy(as).slerp(D2,e).multiply(V2),t.tassel.rotation.set(-.068-.12*k(9*a.animTime)*e,.197*e,.272*k(7*a.animTime)*e)}function dp(a){const e=a.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),a.armed=a.sword=a.airborne=!1,a.speed=a.air=0,a.carry.progress=0,a.movement.reset(),a.action("idle",0),a.pose(0)}function pp(a,e,t,s,o,i,n){const r=a.b;a.armed=!1,a.speed=0,a.airborne=!1,a.guard=0,a.hit=0,a.action("idle",0),a.pose(e,!0);const c=j(.071,.93,s),l=j(.14,.94,s),h=.041*k(t*5.71)+.026*T(t*8.3),f=T(t*2.7);r.root.rotation.set(i*l,0,-n*.413*l),hp(a,l,o,n,t),r.body.quaternion.slerp(Q(-.118-.428*o+.018*f,-.429+.253*n,-.142*n),l),r.neck.quaternion.slerp(Q(.078+.17*o,-.057*n,.084*n),l),r.head.quaternion.slerp(Q(.021+.213*o-.57*i,-.056-.559*n,.183*n+.041*f),l),r.knot.rotation.set(-.264-.791*o+h,.17*n,.053*f),r.knotEnd.rotation.set(-.201-.171*o+3.2*h,.291*n,.158*f),r.strap.rotation.set(.41+.21*o+.27*h,n*.44,.201-.29*n);for(const p of h0){const u=gt(p),m=r[`upper${p}`],g=r[`fore${p}`],v=r[`hand${p}`],b=k(s*A),x=o*o;u<0?(Ga.set(-.057-.043*o-.115*b,.237-.041*o+.021*f+.047*b,-.289-.121*o-.042*b),Ga.x-=.061*n,Hs.set(-.91,-1,.13),Lr.set(.194-.128*o+n*.181,.948-.114*x,-.224-.439*x)):(Ga.set(.104+.237*o+.267*b,.051+.101*o+.077*n+.023*f+.189*b,.229+.207*o-.17*b),Hs.set(.786,-.846-.266*o,.391),Lr.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const w=O(c,.859*b),z=E(y0.subVectors(Ga,m.position).length(),.136,.567);y0.normalize(),Hs.addScaledVector(y0,-y0.dot(Hs)).normalize();const S=(z*z+.303**2-.266**2)/(2*z);Hi.copy(y0).multiplyScalar(S).addScaledVector(Hs,Ze(O(0,.303**2-S*S))),Q1.copy(y0).multiplyScalar(z).sub(Hi),si.setFromUnitVectors(il.copy(g.position).normalize(),Hi.normalize()),Ni.setFromUnitVectors(F1,Q1.normalize().applyQuaternion(Zo.copy(si).invert()));const M=y0.copy(Lr).normalize().applyQuaternion(Zo.copy(si).multiply(Ni).invert());Pr.setFromUnitVectors(F1,M),Pr.multiply(t4.setFromAxisAngle(F1,u<0?-.432-.41*o:.216)),m.quaternion.slerp(si,w),g.quaternion.slerp(Ni,w),v.quaternion.slerp(Pr,w)}a.fitSleeves();const d=a.mat.uniforms;d.uGrasp.value.set(.17+.164*o,.162+.74*c),d.uSeal.value=c,d.uSteel.value=c*.68,d.uWisps.value.set(n*.011,.001+.004*o,.004+.019*o),d.uMuscle.value.x=.29*o,d.uFocus.value.set(n*.012,-.0026-.0014*o),r.weapon.parent!==r.root&&r.root.add(r.weapon),a.drape?.solve(a,e,c*o),fp(a,c)}const E2=y(),Oa=y(),Cr=y(0,1,0),xi=y(),vn=y(),Dr=y(),up=a=>Math.hypot(a.x/143,(a.z+34)/136),U2=124;function Rr(a,e,t){const s=a.support(e,t);if(!a.limit(e,t)||s<a.water(e,t)-.017||a.blocked(e,t,s+.04,.449,2.07)||Ws(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=B*o/6;if(W(a.support(e+T(i)*.482,t+k(i)*.482)-s)>.226)return null}return y(e,s,t)}function B2(a,e,t){const s=Ce(e,t),o=Math.ceil(s/.182),i=e.clone();for(let n=0;n<o;n++){i.lerpVectors(e,t,(n+1)/o);const r=a.support(i.x,i.z);if(W(i.y-r)>.29||a.blocked(i.x,i.z,r+.065,.36,1.7))return!1}return!0}function G2(a,e=!1){const t=a.position,s=a.world.land,o=t.clone().addScaledVector(a.ride.velocity,e?0:.197),i=d=>!a.people.all.some(({a:p})=>p.model.visible&&Ce(p.pos,d)<.87),n=Rr(s,o.x,o.z);if(n&&i(n))return n;const r=Math.round(o.x*2),c=Math.round(o.z*2);let l=null,h=e?6.11:23.87;const f=(d,p)=>{const u=(r+d)*.5,m=(c+p)*.5,g=ae(u-o.x,m-o.z);if(g>=h)return;const v=Rr(s,u,m);!v||!i(v)||e&&!B2(s,t,v)||(l=v,h=g)};f(0,0);for(let d=1;(d-.5)*.5<h;d++)for(let p=-d;p<d;p++)f(p,-d),f(d,p),f(-p,d),f(-d,-p);for(let d=.61;d<h;d+=.67){const p=Math.ceil(B*d/.8);for(let u=0;u<p;u++){const m=a.camera.yaw+A*Math.ceil(u*.5)*(u%2?-2:2)/p,g=o.x+k(m)*d,v=o.z-T(m)*d,b=Rr(s,g,v);if(!(!b||e&&!B2(s,t,b))&&i(b))return b}}return l}function mp(a,e,t,s,o,i=2.25){const n=ee(42,8+o*1.307);let r=Ws(a,e,1.72)+i;for(let c=1.27;c<=n;c+=1.32){const l=Ws(a+t*c,e+s*c,1.576+c*.044)+i,h=j(n,n*.06,c);r=O(r,U(Ws(a,e,.114),l,h))}return r}class gp{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new Dh;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=Wh(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,dp(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=G2(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+Ce(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=O(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=G2(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=Ce(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(Cr,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=ee(U2,O(o.y+12.3,Ws(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=Ys(s.yaw,Ne(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const n=k(A*E(i/.354));this.form=j(.037,.766,i),s.yaw=this.heading=Ys(s.yaw,o.yaw,6.3,t);const r=U(this.target.y,this.high,j(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=r+1.238*k(A*E((i-.138)/.763))-.057*n,s.b.hip.position.y-=.086*n,this.pitch=he(this.pitch,.173*k(A*E(i/1.709)),7.6,t),e.input.lookY||(o.pitch=he(o.pitch,ee(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=E(this.elapsed/this.steps),i=j(0,1,o);this.shadow=O(this.shadow,Ws(U(this.from.x,this.target.x,i),U(this.from.z,this.target.z,i),1.54)+2.34);for(let n=1;n<7;n++){const r=U(i,1,n/7);this.shadow=O(this.shadow,Ws(U(this.from.x,this.target.x,r),U(this.from.z,this.target.z,r),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=ee(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=E(this.elapsed/this.steps);this.form=j(1.01,.637,o);const i=j(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*k(j(.48,.98,o)*A),e.camera.pitch=he(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=he(this.bank,0,5,t),this.boost=he(this.boost,0,9,t),this.pitch=he(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,n=s.pos,r=o.moveX,c=o.moveZ,l=ae(r,c),h=this.age,f=(o.down("run")||o.joyRun)&&l>.055;f&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=he(this.boost,f?1:0,4.8,t);const d=i.yaw;vn.set(T(d)*r+k(d)*c,0,k(d)*r-T(d)*c);const p=up(n);if(p>.85){Dr.set(n.x/143,0,(n.z+34)/136).normalize();const N=j(.85,1.023,p),$=O(0,Dr.dot(vn));vn.addScaledVector(Dr,-$*N-.47*j(.93,1.06,p))}const u=12.7+this.boost*16.31,m=l>.022?4.23:4.83,g=this.velocity;g.x=he(g.x,u*vn.x,m,t),g.z=he(g.z,u*vn.z,m,t);let v=ae(g.x,g.z);const b=j(.1,6.3,v),x=v>.37?Ne(g.x,-g.z):this.heading,w=E(Ge(x-this.heading),-.849,.849);this.bank=he(this.bank,E(2.37*w,-1,1)*b,5.75,t),this.heading=s.yaw=Ys(this.heading,x,7.97,t);const z=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=E(this.high+z*t*(14.3+this.boost*9.29),-6,U2),z&&(this.high=E(this.high,n.y-7.61,n.y+12));const S=v>.627?g.x/v:0,M=v>.627?g.z/v:0,q=mp(n.x,n.z,S,M,v,2.36),F=Ws(n.x+g.x*t,n.z+g.z*t,1.531)+1.32,L=O(q,F,this.high+.131*k(h*1.724)+.051*k(h*3.133))-n.y,C=E(L*(L>0?4.17:2.01),-17,25.5);g.y=he(g.y,C,L>0?9.4:5.53,t);const R=n.y+g.y*t,V=j(-.14,1.21,R-F),H=V<1?V:1;n.x+=g.x*t*H,n.z+=g.z*t*H,n.y=R,H<1&&v>2&&(g.x*=1-t*2.536*(1-H),g.z*=1-t*2.536*(1-H)),this.pitch=he(this.pitch,.031+.3*E(g.y/20,-1,1)-.067*b+.013*k(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,n=i.cam;this.age;const r=this.form,c=this.speed,l=E((1.3-n.aspect)/.71),h=s.yaw,f=k(s.pitch),d=T(s.pitch),p=s.range+r*(1.313+c*.715+this.boost*.948)+l*.67,u=U(s.shift*(1-l*.62),.18*l,r);E2.set(T(h),0,k(h)),xi.set(-k(h)*d,-f,T(h)*d),Oa.copy(o.pos).addScaledVector(Cr,U(s.lift,1.063,r)).addScaledVector(E2,u-.173*r*this.bank),this.pivot.lerp(Oa,1-Math.exp(-t*17.3)),this.pivot.y=E(this.pivot.y,Oa.y-.36,Oa.y+.36);let m=e.world.c.cameraDistance(this.pivot,xi,p),g=0;if(r>.37){const b=j(.37,.95,r);for(let x=.23;x<m+.19;x+=.227){const w=this.pivot.x+xi.x*x,z=this.pivot.z+xi.z*x,S=(Ws(w,z,.293)+.55-(this.pivot.y+xi.y*x))/x;if(S>.42){m=ee(m,O(.298,x-.34));break}g=O(g,S*b)}}this.chase=ee(m,he(this.chase,m,6.29,t)),this.ramp=O(g,he(this.ramp,g,3.28,t));const v=this.chase;n.position.copy(this.pivot).addScaledVector(xi,v),n.position.y+=this.ramp*v,n.lookAt(this.pivot),n.rotateZ(-.057*this.bank*r*e.prefs.shake),n.fov=E(s.fov+l*7+r*(.72*c+this.boost*9.231),27,84),n.updateProjectionMatrix(),n.updateMatrixWorld(),o.opacity=j(.39,1.07,v),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(Cr,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:j(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=he(this.speed,E(this.velocity.length()/26),9,t),pp(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const s4=`
uniform vec3 skyFill,keyLight;
vec3 airPath(vec3 col,vec3 location){
  vec3 ray=location-cameraPosition;
  vec3 dir=normalize(ray);
  float range=length(ray)*7.5;
  float alt=location.y*7.5;
  float glare=pow(max(.0,dot(dir,uLight)),4.);
  float density=exp(-max(abs(cameraPosition.y)*7.5+alt-240.,0.)*.00051);
  float travel=max(.0,range-93.);
  float fog=1.-exp(-pow(travel*.000196,1.537)*(.245+.755*density));
  vec3 hazeColor=mix(vec3(.069,.178,.284),vec3(.422,.558,.742),smoothstep(743.,5620.,range))*skyFill;
  float dawn=pow(max(.0,dot(dir,uSkyOrb)),4.);
  hazeColor=mix(hazeColor,mix(vec3(.242,.162,.265),vec3(.891,.501,.293),dawn),.72*uClimate.z);
  hazeColor+=glare*vec3(.159,.138,.102)*keyLight;
  hazeColor=mix(hazeColor,vec3(.443,.556,.667)*skyFill,uWeather.y*.81);
  float veil=(.000071*uWeather.y+.00039*uWeather.z+.000258*uWeather.w)*max(0.,range-36.);
  fog=1.-pow(1.-fog,1.+uClimate.z*.501+uClimate.w*.17)*exp(-veil);
  fog=max(fog,smoothstep(3870.,5620.,range));
  return mix(col,hazeColor,fog);
}
`,vp=Dt+`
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
`,bp=Dt+s4+`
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
`;function yp(a,e,t){const s={value:518},o=new Pe({name:"松岭 · 远林",vertexShader:vp,fragmentShader:bp,uniforms:{...a.uniforms,reach:s,uAtlas:{value:a.maps.canopy},skyFill:a.air.light.uniforms.skyFill,keyLight:a.air.light.uniforms.keyLight}}),i=new Ts,n=oe(82457),r=102.4,c=4/7.5,l=[];for(let f=0;f<12;f++)for(let d=0;d<12;d++){const p=(d-5.5)*r,u=(f-5.5)*r;if(Math.max(Math.abs(p),Math.abs(u))<107||Math.hypot(p,u)>695)continue;const m=[],g=[];let v=360,b=-20;for(let z=0;z<2800;z++){const S=d*192+3+Math.floor(n()*186),M=f*192+3+Math.floor(n()*186),q=(S-1152)*c,F=(M-1152)*c;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const P=S+M*2304,L=t[P]/7.5;if(L>151||L<4)continue;const C=(t[P-2]-t[P+2])/16,R=(t[P-4608]-t[P+4608])/16,V=Math.sqrt(C*C+R*R);if(V>1.94)continue;const H=Ut(.046*q,.041*F),N=Ut(.015*q,.013*F),$=E(.79+N*.46+.72*H)*j(1.9,.53,V)*j(149,97,L);if(n()>$)continue;const _=.52*je(q*.023,F*.037)+.35*n()+.006*L,D=_>.64?1:_>.25?3:_<-.28&&L<60?2:_<.01?4:0,G=(D===1?7.6:D===3?6.6:D===2?4.5:6.1)*(.57+.22*H+.69*n())*j(1.92,.12,V)+1.51,I=E(.31+.28*n()+.31*N+.23*je(q*.16,F*.13));m.push(q,L-.35-.59*V,F-32,G),g.push(n(),E(.71+.38*C+.12*R,.5,1),3*D+Math.floor(n()*3),I),v=Math.min(v,L),b=Math.max(b,L+G)}if(!g.length)continue;const x=new Ji;for(const z of["position","uv"])x.setAttribute(z,i.getAttribute(z));x.setIndex(i.index),x.setAttribute("root",new cs(new Float32Array(m),4)),x.setAttribute("variant",new cs(new Float32Array(g),4)),x.instanceCount=m.length/4,x.boundingSphere=new ur(y(p,(b+v)*.5,u-32),Math.hypot(r*.73+9,(b-v)*.5+3));const w=new vt(x,o);w.name="石井村 · 远林",w.renderOrder=9,e.add(w),l.push(x)}let h=-1;return()=>{if(h!==a.quality){h=a.quality,s.value=h===0?343:h===1?441:572;for(const f of l)f.instanceCount=Math.floor(f.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function xp(a){const e=new Uint8Array(await mr("highlands","群山数据","deflate",a)),t=2304,s=t*t;if(e.length!==s*2)throw Error("群山数据不完整");const o=new Float32Array(s);for(let i=0;i<s;){let n=0;for(let r=0;r<t;r++,i++){const c=e[i]+(e[i+s]<<8);n=n+(c>>1^-(c&1))&65535,o[i]=n*.05}}return o}const wp=`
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
`,kp=Dt+s4+`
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
`;function zp(a,e){const t=new Pe({name:"雪岭 · 远山",vertexShader:wp,fragmentShader:kp,uniforms:{...a.uniforms,skyFill:a.air.light.uniforms.skyFill,keyLight:a.air.light.uniforms.keyLight,schist:{value:a.maps.schist},schistN:{value:a.maps["schist.nor"]},scree:{value:a.maps.feldspar},screeN:{value:a.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(f=>{const d=new Ts(o,o,f,f);return d.rotateX(-Math.PI/2),d}),n=[],r=a.air.source.image.data,c=2304/s;for(let f=0;f<s;f++)for(let d=0;d<s;d++){const p=(d+.5-s*.5)*o,u=(f+.5-s*.5)*o;if(Math.max(Math.abs(p),Math.abs(u))+o*.5<168)continue;let m=360,g=-2;for(let x=0;x<c;x+=2)for(let w=0;w<c;w+=2){const z=r[(f*c+x)*2304+d*c+w]/7.5;m=Math.min(m,z),g=Math.max(g,z)}const v=i.map(x=>{const w=new t0;return w.setAttribute("position",x.getAttribute("position")),w.setIndex(x.index),w.boundingSphere=new ur(new nt(0,(g+m)*.5,0),Math.hypot(o*.71,12+(g-m)*.5)),w}),b=new vt(v[3],t);b.position.set(p,0,u-32),b.renderOrder=8,b.name="石井村 · 雪岭",b.userData.charts=v,e.add(b),n.push(b)}const l=yp(a,e,r);let h=-1;return()=>{l();const f=a.quality;if(f!==h){h=f;for(const d of n)d.geometry=d.userData.charts[h]}}}var Vr=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?r(e):r(a),i,n=WebAssembly.instantiate(o,{}).then(function(v){i=v.instance,i.exports.__wasm_call_ctors()});function r(v){for(var b=new Uint8Array(v.length),x=0;x<v.length;++x){var w=v.charCodeAt(x);b[x]=w>96?w-97:w>64?w-39:w+4}for(var z=0,x=0;x<v.length;++x)b[z++]=b[x]<60?s[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,z)}function c(v,b,x,w,z,S,M){var q=v.exports.sbrk,F=w+3&-4,P=q(F*z),L=q(S.length),C=new Uint8Array(v.exports.memory.buffer);C.set(S,L);var R=b(P,w,z,L,S.length);if(R==0&&M&&M(P,F,z),x.set(C.subarray(P,P+w*z)),q(P-q(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],d=0;function p(v){var b={object:new Worker(v),pending:0,requests:{}};return b.object.onmessage=function(x){var w=x.data;b.pending-=w.count,b.requests[w.id][w.action](w.value),delete b.requests[w.id]},b}function u(v){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),x=new Blob([b],{type:"text/javascript"}),w=URL.createObjectURL(x),z=f.length;z<v;++z)f[z]=p(w);for(var z=v;z<f.length;++z)f[z].object.postMessage({});f.length=v,URL.revokeObjectURL(w)}function m(v,b,x,w,z){for(var S=f[0],M=1;M<f.length;++M)f[M].pending<S.pending&&(S=f[M]);return new Promise(function(q,F){var P=new Uint8Array(x),L=++d;S.pending+=v,S.requests[L]={resolve:q,reject:F},S.object.postMessage({id:L,count:v,size:b,source:P,mode:w,filter:z},[P.buffer])})}function g(v){var b=v.data;if(!b.id)return self.close();self.ready.then(function(x){try{var w=new Uint8Array(b.count*b.size);c(x,x.exports[b.mode],w,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:w},[w.buffer])}catch(z){self.postMessage({id:b.id,count:b.count,action:"reject",value:z})}})}return{ready:n,supported:!0,useWorkers:function(v){u(v)},decodeVertexBuffer:function(v,b,x,w,z){c(i,i.exports.meshopt_decodeVertexBuffer,v,b,x,w,i.exports[l[z]])},decodeIndexBuffer:function(v,b,x,w){c(i,i.exports.meshopt_decodeIndexBuffer,v,b,x,w)},decodeIndexSequence:function(v,b,x,w){c(i,i.exports.meshopt_decodeIndexSequence,v,b,x,w)},decodeGltfBuffer:function(v,b,x,w,z,S){c(i,i.exports[h[z]],v,b,x,w,i.exports[l[S]])},decodeGltfBufferAsync:function(v,b,x,w,z){return f.length>0?m(v,b,x,h[w],l[z]):n.then(function(){var S=new Uint8Array(v*b);return c(i,i.exports[h[w]],S,v,b,x,i.exports[l[z]]),S})}}})();const O2=async(a,e)=>{const t=URL.createObjectURL(new Blob([a],{type:"image/webp"}));try{const s=await new Rh().loadAsync(t);return s.flipY=!1,s.colorSpace=e?Hl:_c,s.anisotropy=e?4:2,s.wrapS=s.wrapT=fn,s}finally{URL.revokeObjectURL(t)}};async function Sp(a){const e=await mr("valley","山石与器物","raw",f=>a(.87*f)),t=new DataView(e);if(t.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const s=t.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,s))),i=([f,d])=>new Uint8Array(e,8+s+f,d),n=[];let r=0;const c=Promise.all(o.materials.map(async({d:f,n:d,mask:p},u)=>{const[m,g]=await Promise.all([O2(i(f),!0),O2(i(d),!1)]);n[u]={d:m,n:g,mask:p},a(.87+.12*++r/o.materials.length)}));await Vr.ready;const l=({v:f,i:d,nv:p,ni:u},m,g)=>{const v=new Uint8Array(p*16),b=new Uint16Array(u);Vr.decodeVertexBuffer(v,p,16,i(f)),Vr.decodeIndexBuffer(new Uint8Array(b.buffer),u,2,i(d));const x=new DataView(v.buffer),w=new Float32Array(p*3),z=new Float32Array(p*3),S=new Float32Array(p*2),M=new Float32Array(p*2);for(let F=0;F<p;F++){const P=F*16;for(let L=0;L<3;L++)w[F*3+L]=(x.getUint16(P+L*2,!0)/65535-(L===1?0:.5))*m[L],z[F*3+L]=x.getInt8(P+10+L)/127;M[2*F]=x.getUint16(P+2,!0)/65535,M[2*F+1]=g,S[F*2]=x.getInt16(P+6,!0)/8192,S[F*2+1]=x.getInt16(P+8,!0)/8192}const q=new t0;return q.setAttribute("position",new Jt(w,3)),q.setAttribute("normal",new Jt(z,3)),q.setAttribute("uv",new Jt(S,2)),q.setAttribute("age",new Jt(M,2)),q.setIndex(new Jt(b,1)),q.computeBoundingSphere(),q},h={};await c;for(const[f,d]of Object.entries(o.models))h[f]=d.map(({dims:p,parts:u})=>({dims:y(...p),parts:u.map(({material:m,lods:g})=>({material:n[m],lods:g.map(v=>l(v,p,n[m].mask?1:0))}))}));return a(1),h}const o4=`
attribute vec2 age;
varying vec2 profile;
`+Wi.replace("vPos=w.xyz;","profile=age;vPos=w.xyz;"),Mp=Dt+ls+`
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
    n=normalize(n+(grit-g*dot(g,grit))*(uFamily>1.5?.818:.739));
    color*=mix(1.,mineral,uFamily>1.5?.604:.513);
    float damp=noise2(vPos.xz*.47+vPos.y*.28);
    float moss=smoothstep(.78,1.36,g.y*.74+noise2(vPos.xz*2.37)*.38+.55*damp);
    vec3 green=texture2D(tMoss,.322*vPos.xz).rgb;
    // A separate surface grain is measured in metres. A tall bank
    // and a small river stone should resolve the same size crystals.
    vec2 uv=abs(g.y)>.61?vPos.xz:vec2(abs(g.x)>abs(g.z)?vPos.z:vPos.x,vPos.y);
    uv=mat2(.88,-.48,.48,.88)*uv+.071*vPos.zx;
    float microWeight=1.-smoothstep(5.,24.,distance(cameraPosition,vPos));
    vec3 chips=texture2D(tMoss,uv*.734).rgb;
    float sediment=dot(chips,vec3(.213,.719,.068));
    float detailRock=texture2D(tRock,uv*2.73).g;
    float pore=clamp(.27+2.47*sediment+2.34*detailRock,.337,1.772);
    float lichen=smoothstep(.043,.166,chips.g-chips.b*.92)*smoothstep(.32,.868,damp+g.y*.31);
    float flecks=smoothstep(.168,.331,sediment)*smoothstep(.493,.891,damp+g.y*.06);
    float fracture=1.-smoothstep(.013,.072,sediment);
    float lum=dot(color,vec3(.237,.704,.059));
    color=mix(color,vec3(lum)*vec3(.888,.962,1.03),.29+.196*(1.-damp));
    color=mix(color,green*vec3(.53,.822,.313),moss*(uFamily>1.5?.72:.54));
    color=mix(color,chips*vec3(.66,.81,.41),.73*lichen);
    color=mix(color,chips*vec3(.93,.883,.714),.31*flecks*microWeight);
    color*=mix(1.,pore,.226+.431*microWeight)*(1.-.38*microWeight*fracture);
    vec2 grain=texture2D(tRockN,uv*2.73).xy*2.-1.;
    vec3 micro=abs(g.y)>.61?vec3(grain.x,.0,grain.y):abs(g.x)>abs(g.z)?vec3(0.,grain.y,grain.x):vec3(grain,0.);
    n=normalize(n+microWeight*(micro-dot(g,micro)*g)*.572);
    wetness=max(wetness,.44*(1.-smoothstep(.0,.24,profile.x)));
    ao*=mix(.73,1.,smoothstep(.0,.62,profile.x));
    power=min(power,.13+.123*flecks)*(1.-.44*moss);
 }
 color*=1.-.26*wetness;
 weathering(vPos,g,n,color,power,leaf);
 vec3 lit=shadeSurface(vPos,n,g,color,power+.19*wetness,ao,leaf);
 gl_FragColor=vec4(haze(lit*footShade(vPos),vPos),1.);
}
`;function jp(a,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:0;return new Pe({name:e,side:ot,vertexShader:o4,fragmentShader:Mp,uniforms:{...a.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:a.maps.rock},tRockN:{value:a.maps["rock.nor"]},tMoss:{value:a.maps.moss},uFamily:{value:s}}})}function qp(a){const e=a.scans.broom[0].parts.find(t=>t.material.mask).material.d;return new Pe({name:"Cutout depth",side:ot,colorWrite:!1,vertexShader:o4,uniforms:{broom:{value:e}},fragmentShader:`uniform sampler2D broom;varying vec2 vUv;
    void main(){
     if(texture2D(broom,vUv).a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}const Tp={fern:[[.99,.4277],[.874,.349],[.613,.287],[.593,.213]],flower:[[.184,.265],[.103,.16],[.167,.3],[.231,.411],[.141,.206],[.321,.397]]};class Fp{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;seedlings=[];last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,o=1,i=new mt(1,1,1),n=0,r=!1){if(e==="fern"||e==="flower"){const M=e==="fern",q=Tp[e],[F,P]=q[n%q.length],L=y(0,0,1).applyQuaternion(hi(s)),C=(typeof o=="number"?F*o:O(o[0],o[2]))*(M?.767:1.184),R=(typeof o=="number"?P*o:o[1])*(M?1.292:1.049);this.seedlings.push([t.x,t.y,t.z,M?6:12,C,R,Math.atan2(L.x,L.z),i.g*(M?.85:1.144)]);return}const c=this.r.scans[e],l=c[n%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const f=typeof o=="number"?l.dims.clone().multiplyScalar(o):y(...o),d=f.clone().divide(l.dims),p=hi(s),u=y(0,f.y*.5,0).applyQuaternion(p),m=r?t.clone().sub(u):t.clone(),g=m.clone().add(u),v=.5*f.length(),b=["bank","moss","granite","gneiss","ledge","strata"].includes(e),x=e==="splinter",w=b?6+ee(30,v*5.8):x?6:12+v*4,z=b?ee(370,26+v*21):x?13:30+v*18,S=new Tt().compose(m,p,d);if(b&&f.y>.67)for(const M of l.parts)this.sight?.add(M.lods[M.lods.length-1],S);h.slots.push({m:S,t:i,r:v,x:g.x,y:g.y,z:g.z,near:w,far:z})}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const n=jp(this.r,e,i.material);i.lods.forEach((r,c)=>{const l=new Fs(r,n,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(Bt),l.setColorAt(0,new mt),l.instanceColor.setUsage(Bt),l.frustumCulled=!1,l.layers.enable(i.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],n=T(.31+Math.atan(Math.tan(e.fov*A/360)*ae(1,e.aspect)/e.zoom));for(const{slots:r,views:c}of this.groups.values()){const l=[0,0];for(const h of r){const f=h.x-s.x,d=h.y-s.y,p=h.z-s.z,u=f*f+d*d+p*p,m=h.far*(h.r>6?1:i)+h.r;if(u>m*m||u>625&&f*o.x+d*o.y+p*o.z<Math.sqrt(u)*n-h.r*1.41-16)continue;const g=h.near*i+h.r,v=u<g*g?0:1,b=l[v]++;for(const x of c[v])x.setMatrixAt(b,h.m),x.setColorAt(b,h.t)}for(let h=0;h<2;h++)for(const f of c[h])f.visible=!!(f.count=l[h]),f.visible&&(f.instanceMatrix.clearUpdateRanges(),f.instanceMatrix.addUpdateRange(0,f.count*16),f.instanceMatrix.needsUpdate=!0,f.instanceColor.clearUpdateRanges(),f.instanceColor.addUpdateRange(0,f.count*3),f.instanceColor.needsUpdate=!0)}}}const Jo=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),Wa=5.6,Ap=["clear","cloud","rain","snow","auto"];function Pp(a,e){const t=Ap.indexOf(a);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const Lp=a=>a*a*a*(10+a*(6*a-15)),Er=(a,e,t,s)=>Math.abs(a-e)<1e-4?e:a+(e-a)*-Math.expm1(-s/t);function W2(){const a=new Float64Array(Jo.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:a,restore:r,choose:c,advance:l};function n(h){return Number.isInteger(h)&&h>=0&&h<Jo.length}function r(h=0){e.length=0,s=i.time=o=0,t=i.index=n(h)?h:0,i.progress=1,a.fill(0),a[t]=1,l(0,0),i.frost=i.snow,o=i.wet=i.rain}function c(h=(i.index+1)%Jo.length){if(!n(h)||h===i.index)return!1;const f=e.at(-1);return f&&f.start===s?(f.to=h,f.from===h&&e.pop()):e.push({from:i.index,to:h,start:s}),i.index=h,i.progress=e.length?(s-e.at(-1).start)/Wa:1,!0}function l(h,f,d=!0){if(d?i.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=Wa-1e-9;)t=e.shift().to;a.fill(0),a[t]=1;for(const g of e){const v=Lp((s-g.start)/Wa);a[g.from]-=v,a[g.to]+=v}i.progress=e.length?(s-e.at(-1).start)/Wa:1}const p=1-j(1320,1720,f);i.cover=a[1]*Jo[1].cover+a[2]+a[3]*Jo[3].cover,i.shade=i.cover*(1-j(1330,1940,f));const u=j(.12,.96,a[2]),m=j(.09,.95,a[3]);if(i.rain=p*u,i.snow=(1-j(1500,1810,f))*m,h>0){i.frost=Er(i.frost,m,m>i.frost?2.45:2.57-1.7*u,h);const g=.46*Math.max(0,i.frost-m);i.wet=Er(i.wet,Math.max(g,u),u>i.wet?.76:2.08,h),o=Er(o,u,u>o?.93:10.5-9.1*m,h)}i.bow=j(.12,.81,o)*(1-j(.12,.73,i.cover))*(1-j(576,1220,f)),i.wind=(.32*a[1]+u+.47*m)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return r(),i}const i4=14+10/60,H2=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[i4,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],_l=a=>(a%24+24)%24;function Ha(a){const e=Math.round(_l(a)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const bn=a=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(_l(a+1)/2)]+"时";function n4(a,e=new nt){const t=(_l(a)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Cp(){const a=new nt,e=new nt,t=new nt,s=new nt,o=new nt,i=new nt,n=new Et,r=new Et,c=new Et,l=new nt,h=Object.fromEntries(Object.entries({sunward:a,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:c,meridian:l,weatherFront:r,weatherSurface:n}).map(([m,g])=>[m,{value:g}])),f=new nt,d=new nt;let p=NaN;function u(m,g){const v=g?.cover||0,b=g?.shade||0,x=g?.rain||0,w=g?.snow||0;if(n.set(g?.wet||0,g?.frost||0,g?.wind||0,g?.time||0),m===p&&v===r.x&&b===r.y&&x===r.z&&w===r.w)return;r.set(v,b,x,w),p=m,n4(m,a);const z=a.y;e.copy(a).negate();const S=1-j(-.129,-.053,z),M=S*Math.PI,q=a.x,F=a.z,P=Math.cos(M),L=Math.sin(M);t.set(P*q-L*F,0,L*q+P*F),t.y=Math.sqrt(z*z+.0159),t.normalize();const C=j(-.23,.346,z),R=j(.021,.457,z),V=j(-.267,-.012,z)*(1-j(.001,.39,z)),H=1-j(-.31,-.054,z);c.set(z,C,V,H);const N=m*Math.PI/12;l.set(Math.sin(N),Math.cos(N),j(-.044,.003,z));const $=j(-.54,.54,-a.x);s.set(1.18,.473,.235).lerp(f.set(1.077,.833,.581),j(-.043,.177,z)).lerp(d.set(1,1,1),R),s.addScaledVector(f.set(.159,.043,-.037),V*$),s.multiplyScalar(j(-.109,.097,z)*(.91+.09*R)),s.addScaledVector(f.set(.095,.186,.341),H),s.multiplyScalar(.062+.938*Math.abs(2*S-1)),o.set(.095,.158,.282).lerp(f.set(.415,.41,.527),j(-.255,-.045,z)),o.lerp(d.set(.863,.744,.736),j(-.091,.13,z)).lerp(f.set(1,1,1),R),o.addScaledVector(f.set(.058,.033,-.023),V*$),o.addScaledVector(f.set(-.036,.032,.079),V*(1-$)),b&&(s.multiplyScalar((1-.93*b)*(1-.46*x)),o.multiply(f.set(1-.175*b-.135*x,1-.105*b-.09*x,1-.044*b-.046*x)),o.addScaledVector(d.set(.105,.133,.161),w*C)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return u(i4),{uniforms:h,update:u,sunward:a,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:r,weatherSurface:n,get hour(){return p}}}const Dp=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,Rp=`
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
  vec3 bottom=mix(vec3(.121,.152,.407),vec3(.463,.734,1.027),day);
  bottom=mix(bottom,mix(vec3(.538,.326,.477),vec3(.719,.281,.199),evening),sunset);
  bottom=mix(bottom,vec3(.038,.089,.19),dark);
  vec3 crown=mix(vec3(.008,.018,.126),vec3(.017,.198,.537),day);
  crown=mix(crown,mix(vec3(.116,.223,.54),vec3(.209,.146,.379),evening),sunset*.89);
  crown=mix(crown,vec3(.001,.006,.032),dark);
  crown*=1.-height*vec3(.75,.622,.463);
  vec3 sky=mix(crown,bottom,exp(-h*(vec3(11.,6.1,3.45)+height*2.55)));
  float belt=exp(-abs(h-.128)*8.1);
  sky+=vec3(.143,.021,.076)*belt*sunset*(1.-nearSun);
  vec3 twilight=mix(vec3(.44,.193,.306),vec3(1.,.598,.307),smoothstep(-.12,.116,climate.x));
  twilight=mix(twilight*vec3(.83,1.02,1.16),twilight*vec3(1.32,.978,.634),evening);
  sky+=sunset*twilight*((.34+.86*nearSun)*exp(-h*3.95)+.25*nearSun);
  sky+=vec3(.027,.054,.073)*mu*mu*day*smoothstep(0.,.29,h);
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
`,Vp=`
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
`,A1=6.35,$i=22,Ur=.052,Na=()=>({p:new nt,t:0,power:0,vapor:0});function yn(a,e,t,s,o){return a.p.copy(e),a.t=t,a.power=s,a.vapor=o,a}function Ep(){const a=Array.from({length:Math.ceil(A1/Ur)+3},Na),e=Na(),t=Na(),s=Na(),o=new nt,i=new nt,n=Array.from({length:$i*4},()=>new Et),r=new nt,c=new nt,l=Array.from({length:$i*2},()=>new nt),h={vortexTail:{value:l},vortexData:{value:n},vortexTotal:{value:0},vortexMin:{value:r},vortexMax:{value:c}};let f=0,d=0,p=0;const u=M=>a[(f+M)%a.length],m=(M,q,F,P)=>{f=(f+a.length-1)%a.length,d=Math.min(d+1,a.length),yn(u(0),M,q,F,P)},g=M=>M<0?t:M===0?e:u(M-1);function v(M,q,F){if(Math.max(M.power,q.power)<.007||F-q.t>A1+.23)return;const P=h.vortexTotal.value*4;o.subVectors(q.p,M.p);const L=o.lengthSq();L<5e-4||(n[P].set(M.p.x,M.p.y,M.p.z,F-M.t),n[P+1].set(o.x,o.y,o.z,M.t-q.t),n[P+2].set(1/L,M.power,q.power,Math.sqrt(L)),n[P+3].set(M.vapor,q.vapor,0,0),r.min(M.p).min(q.p),c.max(M.p).max(q.p),h.vortexTotal.value++)}const b=new Uint16Array(a.length+1),x=new Uint16Array(b.length),w=new Float64Array(b.length);function z(M,q,F){if(b[M]=q,w[M]=0,q<=M+1)return;const P=g(M),L=g(q);o.subVectors(L.p,P.p);const C=Math.max(1e-5,P.t-L.t);let R=C/1.9,V=M+q>>1;for(let H=M+1;H<q;H++){const N=g(H),$=(P.t-N.t)/C;i.subVectors(N.p,P.p).addScaledVector(o,-$);const _=.27+(F-N.t)*.53,D=N.power-P.power-(L.power-P.power)*$,G=N.vapor-P.vapor-(L.vapor-P.vapor)*$,I=Math.max(N.power,P.power,L.power),Y=Math.max(i.lengthSq()*Math.min(1,I*10)/(_*_),D*D*219,G*G*43*I);Y>R&&(R=Y,V=H)}x[M]=V,w[M]=R}function S(M,q,F,P,L,C,R=1){const V=M-s.t,H=F.length(),$=j(445,600,q.y)*(1-j(2970,3120,q.y))*j(13,81,H)*(.62+.38*P)*(L?1.093:1)*j(0,.16,R);if((C||V<0||V>.2)&&(d=0,f=0,p=M,yn(s,q,M,$,R),m(q,M,$,R)),V>0&&!C)for(;p+Ur<=M;){p+=Ur;const D=E((p-s.t)/V);i.lerpVectors(s.p,q,D),m(i,p,s.power+($-s.power)*D,s.vapor+(R-s.vapor)*D)}for(yn(e,q,M,$,R),yn(s,q,M,$,R);d>0&&M-u(d-1).t>A1+.17;)d--;if(h.vortexTotal.value=0,r.setScalar(1e8),c.setScalar(-1e8),!$&&!u(0).power){let D=!1;for(let G=1;G<d;G++)if(u(G).power>.007){D=!0;break}if(!D)return}if($>.01){const D=19+$*(57+H*.202);yn(t,q,M+D/Math.max(52,H),.001,R),t.p.addScaledVector(F,D/H),v(t,e,M)}if(d){z(0,d,M);for(let D=1+h.vortexTotal.value;D<$i;D++){let G=1,I=-1;for(let K=0;K<d;K=b[K])w[K]>G&&(G=w[K],I=K);if(I<0)break;const Y=x[I],Z=b[I];z(I,Y,M),z(Y,Z,M)}for(let D=0;D<d;D=b[D])v(g(D),g(b[D]),M)}const _=.25+Math.max(r.length(),c.length())*2e-6;for(let D=h.vortexTotal.value-1;D>=0;D--){const G=n[D*4],I=n[D*4+1],Y=l[2*D],Z=l[2*D+1];Y.set(G.x+I.x,G.y+I.y,G.z+I.z),Z.copy(Y),Y.min(G).addScalar(-_),Z.max(G).addScalar(_),D+1<h.vortexTotal.value&&(Y.min(l[2*D+2]),Z.max(l[2*D+3]))}r.addScalar(-92),c.addScalar(92)}return{advance:S,uniforms:h}}function Up(a){const e=Ep(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new nt,o=new nt;let i=-1,n=-1,r=0,c=!1,l=0,h=0,f=0;function d(p){const{p:u,v:m,clock:g}=p,v=g-i,b=p.transit!==n||v<0||v>.218||o.distanceToSquared(u)>(4+v*383)**2;if(!b&&v<=0)return;o.copy(u),n=p.transit,i=g,b?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,r=0,c=!1,h=0,l=u.y):t.age+=v;const{x,y:w,z}=u,S=w>540&&w<3050,M=(C,R,V)=>a(x+C,w+R,z+V,g,1,p.weather?.cover||0);let q=0,F=0;if(S){q=M(0,0,0)*.38+(M(6,3,-3)+M(-6,-3,3))*.21+(M(-2,7,-4)+M(2,-7,4))*.1;const C=.5*(M(-7,-32,4)+M(7,-32,-4)),R=.49*M(0,-58,0)+.27*(M(9,-52,-7)+M(-9,-51,7));F=j(.01,.68,Math.max(q,M(0,16,0)*.73,C,M(0,-17,0),.61*R))}t.near+=(F-t.near)*(b?1:1-Math.exp(-v*(F>t.near?21:9.4))),e.advance(g,u,m,p.boost,p.paired||p.film!==null,b,t.near),t.density=q,t.inside+=(j(.016,.69,q)-t.inside)*(b?1:1-Math.exp(-v*(q>t.inside?7.7:13.4)));const P=m.y>7&&u.y>=f-.001;if(f=w,t.wind=Math.max(t.inside,.61*t.near)*j(10,150,p.speed),b)return;if(P&&q>.18?(r<.01&&(l=w),r+=v*(.17+.83*q)*Math.min(292,m.y),h=Math.max(h,m.y),r>23&&w-l>31&&(c=!0)):!P||!S?(r=h=0,c=!1):c||(r=Math.max(0,r-v*31)),c&&q<.28&&.25*M(0,13,0)+.26*M(2,29,1)+.24*M(-2,55,0)+.16*M(3,90,0)+.09*M(0,135,0)<.091&&q<.173){const R=j(-.007,.118,n4(p.hour,s).y);R>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=R*(.39+.61*j(8,131,h))*(.72+.28*j(23,121,r)),t.crossings++),r=h=0,c=!1}const L=t.age;t.light=t.strength*j(0,.079,L)*(1-j(.096,1.52,L))*Math.exp(-1.17*Math.max(0,L-.112)),t.edge=t.strength*j(0,.065,L)*(1-j(.074,.453,L))}return{state:t,advance:d,uniforms:e.uniforms,sample:a}}const Bp=`
uniform vec4 vortexData[${4*$i}];
uniform int vortexTotal;
uniform vec3 vortexTail[${$i*2}];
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
  for(int i=0;i<${$i};i++){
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
  float heal=1.-smoothstep(1.22,${A1},t);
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
`;function Gp(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(d){const p=new Float32Array(884736),u=Float32Array.from({length:d*d*d},s),m=new Int32Array(96),g=new Int32Array(96),v=new Float32Array(96);for(let x=0;x<96;x++){const w=x*d/96;m[x]=Math.floor(w),g[x]=(m[x]+1)%d;const z=w-m[x];v[x]=z*z*(3-2*z)}let b=0;for(let x=0;x<96;x++)for(let w=0;w<96;w++){const z=(m[x]*d+m[w])*d,S=(m[x]*d+g[w])*d,M=(g[x]*d+m[w])*d,q=(g[x]*d+g[w])*d,F=v[x],P=v[w];for(let L=0;L<96;L++){const C=m[L],R=g[L],V=v[L];p[b++]=((u[z+C]*(1-V)+u[z+R]*V)*(1-P)+(u[S+C]*(1-V)+u[S+R]*V)*P)*(1-F)+((u[M+C]*(1-V)+u[M+R]*V)*(1-P)+(u[q+C]*(1-V)+u[q+R]*V)*P)*F}}return p}const n=i(6),r=i(12),c=i(24),l=i(48),h=new Float32Array(884736);for(let d=0;d<950;d++){const p=s()*96,u=s()*96,m=s()*96,g=6+s()*6,v=1/(g*g);for(let b=Math.ceil(m-g);b<=m+g;b++){const x=(b-m)**2;for(let w=Math.ceil(u-g);w<=u+g;w++){const z=x+(w-u)**2;if(z>g*g)continue;const S=((b+96)%96*96+(w+96)%96)*96;for(let M=Math.ceil(p-g);M<=p+g;M++){const q=1-(z+(M-p)**2)*v,F=S+(M+96)%96;q>h[F]&&(h[F]=q)}}}}for(let d=0;d<884736;d++)o[d*4]=255*(.58*n[d]+.25*r[d]+.12*c[d]+.05*l[d]),o[d*4+1]=255*(.64*h[d]+.22*c[d]+.14*l[d]),o[d*4+2]=255*n[d],o[d*4+3]=255*(.55*r[d]+.3*c[d]+.15*l[d]);const f=new Ol(o,96,96,96);return f.minFilter=f.magFilter=qo,f.wrapS=f.wrapT=f.wrapR=fn,f.needsUpdate=!0,f}function Op(a){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(a)for(let i=0;i<768;i++)for(let n=0;n<768;n++){const r=i*768+n,c=a[i*3*(768*3)+n*3],l=n&&i?t[r-768-1]-12*.63/.52:0;t[r]=Math.max(c,l),s[r]=Math.max(0,Math.min(255,Math.round(t[r]/8)))}const o=new ja(s,768,768,qa);return o.minFilter=o.magFilter=qo,o.needsUpdate=!0,o}function Wp(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)o.push([r,c,Math.exp(-(r*r+c*c)/3.5)]);let i=427;for(let r=0;r<1024;r++)s[r]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let r=0;r<1024;r++){let c=0;for(let f=1;f<1024;f++)s[f]<s[c]&&(c=f);const l=c%32,h=c>>5;t[c]=r>>2,s[c]=1e3;for(const[f,d,p]of o)s[(h+d&31)*32+(l+f&31)]+=p}const n=new ja(t,32,32,qa);return n.wrapS=n.wrapT=fn,n.needsUpdate=!0,n}const a4=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Dp}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,Hp=`
${a4}
${Rp}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,r4=`
${a4}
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
`,Np=`
${r4}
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
`,$p=`
${r4}
${Bp}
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
${Vp}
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
    float extinction=den*(.00102+.00053*weatherFront.y)*edge*smoothstep(297.,841.,k)*(1.-smoothstep(2240.,3720.,k));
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
`,Qp=`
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
`;function Ip(a){const{data:e,width:t}=a.image,s=new Float64Array(4);function o(r,c,l){r=r*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(r),f=Math.floor(c),d=Math.floor(l);r-=h,c-=f,l-=d,h=(h%t+t)%t,f=(f%t+t)%t,d=(d%t+t)%t;const p=h===t-1?4-4*t:4,u=f===t-1?(1-t)*4*t:4*t,m=d===t-1?(1-t)*4*t*t:4*t*t,g=4*(h+t*(f+t*d));for(let v=0;v<4;v++){const b=g+v,x=(e[b]*(1-r)+e[b+p]*r)*(1-c)+(e[b+u]*(1-r)+e[b+p+u]*r)*c,w=(e[b+m]*(1-r)+e[b+p+m]*r)*(1-c)+(e[b+u+m]*(1-r)+e[b+p+u+m]*r)*c;s[v]=(x*(1-l)+w*l)/255}return s}function i(r,c,l,h,f,d){const p=(c-674)/889;if(p<-.11||p>1)return 0;const u=r-1500,m=l+2550,g=r-1.65*h,v=l+.482*h,[b,x,w,z]=o((g-1060)*138e-6,c*206e-6,(v-500)*138e-6),S=l+1147*(w-.493)-436*j(-70,1441,r),M=(1-j(1480**2,3890**2,u*u+m*m))*(1-j(-2940,-1009,S)),q=(1-j(-4420,-2910,l))*(1-j(.2,.71,p)),F=p+(z-.47)*.27+(.5-b)*.115;if(F<=0)return 0;const P=1-j(840,2200,Math.hypot(r-380,l+420)),L=j(-.03,.308,F+.191*w+.151*z-.182),C=M*(1-j(.213,.68,p))*(.25+.75*L),R=P*.157+.361*(1-j(0,.222,F))+.359*p*p+.152*j(-3390,-1480,l)*(1-L)+.064*j(-3130,-1420,l)*(1-j(-710,406,l));let V=b+.131*(w-.5)+.331*M+.411*q+.316*C-R-.657-.043*j(-1570,821,l);const H=((r-112)/571)**2+((l-2617)/467)**2,N=(p-.49+.171*(z-.5))/.195;V=Math.max(V,.459+.411*(w-.5)+.255*(x-.54)-.536*H-.51*N*N);const $=-.707107*(r-2450+l+3250),_=.707107*(r-2450-l-3250),D=j(32,234,$)*(1-j(1310,2080,$))*(1-j(109,564,Math.abs(_)+148*(w-.48))),G=.17+.21*(x-.48)+.11*(z-.47)+.0049*(1208-c);V+=(Math.max(G-.045,Math.min(G+.147,V))-V)*D*j(824,1039,c);const I=(($+84)/242)**2+(_/320)**2;if(V=Math.min(V,.0062*(1066-c)+.584*I+.513*(x-.47)),d>0){const K=.384+.83*(b-.5)+.27*(x-.43)-2.54*(F-.411)**2;V+=Math.max(0,K-V)*d}if(V<-.27)return 0;const[Y,Z]=o(g*69e-5+z*.057,c*69e-5+z*.057,v*69e-5+z*.057);if(V+=.338*(Z-.486)+.182*(Y-.5),V<.22){const[K,X]=o(g*.00236+.1+Y*.11,c*.00236+h*72e-5+Y*.11,v*.00236+.4+Y*.11);if(V+=.124*(X-.527)+.072*(K-.5),f){const[,ie,,se]=o(g*.00671+K*.09,c*.00671+K*.09+h*.001,v*.00671+K*.09+.1);V+=.044*(ie-.528)+.031*(se-.5)}}return j(.008,.149,V)*j(0,.13,F)*(1-j(.83,1,p))}function n(r,c,l,h,f){const d=(c-1530)/1450;if(d<=0||d>=1)return 0;const p=r-2.13*h,u=l+.659*h,m=j(1630,2870,Math.hypot(r-1500,l+2550)),[g,,v,b]=o(93e-6*p+.017,146e-6*c+.17,101e-6*u+.51);let x=g+.22*b+.085*v-.824+.128*(m-1)+.022-.144*j(-2850,-860,l);if(x-=.36*(1-j(0,.231,d))+.257*d*d,x<-.231)return 0;const[w,z]=o(p*49e-5+g*.079,c*49e-5+g*.079,u*49e-5+g*.079);x+=.346*(z-.417)+.163*(w-.5);const S=.17*w+h*4e-4,[M,q,,F]=o(p*.00152+S,c*.00152+S,u*.00152+S);return x+=.114*(q-.52)+.071*(F-.5),f&&Math.abs(x)<.177&&(x+=.048*(o(p*.004731+M*.117,c*.004731+M*.117,u*.004731+M*.117)[1]-.57)),j(.024,.159,x)*j(0,.19,d)*(1-j(.666,1,d))}return(r,c,l,h=0,f=1,d=0)=>Math.max(i(r,c,l,h,f,d),n(r,c,l,h,f))}const nl=7.5,Yt=a=>({value:a});function $a(a,e,t){const s=new t0;s.setAttribute("position",new l0([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new Pe({uniforms:a,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),n=new vt(s,i);return n.frustumCulled=!1,n.renderOrder=9998,n}class Yp{light=Cp();weather=W2();preview=W2();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new ns(512,512,{depthBuffer:!1,format:yd});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new ns(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new ja(t,2304,2304,qa,Vh),this.source.magFilter=this.source.minFilter=la,this.source.needsUpdate=!0;const o=Gp();this.flow=Up(Ip(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:Yt(1080),skyEye:Yt(this.eye),uJitter:Yt(Wp()),uShift:Yt(0),uCeiling:Yt(Op(t)),uNoise:Yt(o),uTime:Yt(0),uBow:Yt(0),uQuality:Yt(1),uClip:Yt(new Vt),uDepth:Yt(null),uTexel:Yt(new Vt),uLayer:Yt(this.layer.texture),cloudShade:Yt(this.projected.texture),cloudOrigin:Yt(this.origin),groundHeight:Yt(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=$a(i,Hp,"sky"),e.add(this.sky),this.shadow=$a(i,Np,"shadow"),this.march=$a(i,$p,"cloud"),this.resolve=$a(i,Qp,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:n,eye:r,origin:c,centre:l,light:h}=this;r.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(nl),n.uTime.value=s,n.uQuality.value=o;const f=s-this.before;if(f!==0){const u=this.rider.set(i.x,i.y,i.z+32).multiplyScalar(nl);this.speed.copy(u).sub(this.last),f<0||f>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/f),this.last.copy(u),this.before=s,this.flow.advance({p:u,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:E(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:d,z:p}=r;(Math.hypot(d-l.x,p-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(d/24),24*Math.round(p/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const n=E(Math.round(o.uQuality.value),0,2),r=Math.min([.32,.528,.715][n],Math.sqrt([145e3,536e3,128e4][n]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*r)),l=Math.max(1,Math.ceil(s.height*r));i.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const al=["雷","水","木","火","土"],P1=["头饰","胸甲","护腕","护腿","鞋子","饰品"],$0=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],Xl=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],c4={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},fa=(a,e)=>c4[a]+" +"+e+(["crit","break","heal","haste","damage"].includes(a)?"%":""),F0=(a,e,t,s,o,i,n,r)=>({slot:a,name:e,icon:t,stat:s,n:o,token:i,source:n,desc:r}),qt=[F0(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),F0(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),F0(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),F0(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),F0(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),F0(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),F0(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),F0(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),F0(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),F0(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),F0(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),F0(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),F0(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],br=(a,e)=>!e.token||a.opened.includes(e.token)||a.flags.includes(e.token),Kl=(a,e)=>qt.find(t=>t.name===a.gear[e]&&t.slot===e&&br(a,t))||qt[e],l4=(a,e)=>e===6?a.weapon==="old"?13:14:qt.indexOf(Kl(a,e)),h4=a=>a===6?[13,14]:qt.flatMap((e,t)=>e.slot===a?[t]:[]),f4=["root","force","step","soul","mind"],ht=(a,e,t,s,o,i,n,r=!1)=>({x:a,y:e,name:t,icon:s,bonus:o,n:i,parent:n,short:r}),jo=[ht(50,93,"起手式","sword","attack",1,[]),ht(26,81,"卸势 · 弹挡","guard","poise",6,[0]),ht(74,81,"巧方 · 偏锋","sword","crit",2,[0]),ht(11,61,"弹招 · 震击","heavy","break",4,[1]),ht(89,61,"借劲身法","roll","step",2,[2]),ht(11,40,"蓄势 · 重劈","attack","force",2,[3]),ht(50,61,"完美弹反","sword","poise",9,[3,4]),ht(89,40,"反震 · 卸劲","guard","defense",6,[4]),ht(11,23,"崩决 · 裂地","burst","break",7,[5]),ht(89,23,"身形 · 乘风","roll","step",3,[7]),ht(50,40,"大结点","spell","attack",3,[6]),ht(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),ht(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),ht(50,2,"终极绝技","burst","crit",4,[11,12]),ht(16,74,"小树杈","sword","attack",1,[1],!0),ht(31,57,"小树杈","burst","damage",6,[3],!0),ht(30,38,"小结点","sword","force",3,[5],!0),ht(69,38,"小结点","roll","step",3,[7],!0),ht(69,57,"小结点","guard","root",2,[4],!0),ht(84,74,"小树杈","pack","energy",6,[2],!0),ht(50,77,"小树杈","flame","break",3,[0],!0),ht(50,20,"极意 · 破阵","art","soul",4,[10],!0)],_p=["step","force","break","haste","soul","root","heal"],N2=[3,3,8,9,4,3,14],$2=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function I1(a,e){const t=jo[e],s=_p[a];return e===10?{...t,name:"大结点 · "+Xl[a],bonus:s,n:N2[a]}:e===0?{...t,name:"起手式 · "+$2[a][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][a]}:a===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:$2[a][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:O(1,Math.round(N2[a]/2))}:t}const Zl=(a,e)=>a+"-"+e,da=(a,e,t)=>t===0||a.skills.includes(Zl(e,t)),Jl=(a,e,t)=>jo[t].parent.every(s=>da(a,e,s)),sn=(a,e)=>e<4||e===4&&(a.flags.includes("under")||a.chapter>=1)||e===5&&a.seen.includes("falls")||e===6&&a.cleared.includes("watcher"),rl=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function d4(a){return O(0,4+(a.level-1)*2+fe(a.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>a.flags.includes(e)).length+ +(a.chapter>=3)*2+ +(a.chapter>=4)*3-a.skills.length)}const bt=(a,e)=>{let t=0;for(const s of a.gear){const o=Xp.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of a.skills){const o=p4.get(s);o&&o.bonus===e&&(t+=o.n)}return t},Xp=new Map(qt.map(a=>[a.name,a])),p4=new Map($0.flatMap((a,e)=>jo.map((t,s)=>[Zl(e,s),I1(e,s)]))),u4=a=>ee(.7,.082+(bt(a,"crit")+bt(a,"mind")*.56)*.01),m4=a=>1.5+bt(a,"damage")*.01+bt(a,"mind")*.011,cl=a=>1+bt(a,"break")*.01+(a.school===2?.12:0)+bt(a,"force")*.017,g4=a=>a.level*4+bt(a,"root")*2+bt(a,"defense")+(a.school===5?14:0)+(a.element===4?16:0),Y1=a=>1-E(bt(a,"haste")/100,0,.39),Kp=a=>[8,7,8,6,6].map((e,t)=>e+a.level*2+bt(a,f4[t]));function Zp(a){a.element=E(fe(a.element),0,4),a.school=E(fe(a.school),0,6),a.gear=P1.map((e,t)=>Kl(a,t).name),a.skills=a.skills.filter(e=>p4.has(e)&&!e.endsWith("-0")),sn(a,a.school)||(a.school=2)}const v4=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],xo=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],e2=["doses","tea","balm","elixir"],ll=a=>a[e2[a.quick]],hl=a=>(1+bt(a,"heal")*.01)*(a.element===2?1.2:1);function Jp(a,e){return e==="burst"?a.element===0?1.15:1:e==="spell"?(1+bt(a,"soul")*.034)*(a.school===4?1.16:1)*(a.element===1?1.16:1):e==="heavy"?(a.school===1?1.18:1)*(a.element===3?1.12:1):e==="wheel"||e==="lunge"?a.school===3?1.15:1:a.school===0&&e!=="riposte"?1.12:1}const b4=a=>a.school===4?15:18,fl=a=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][a.quick],o0=2106161,Br=4805223,Ro=16776689,Qa=12963802;function eu(){const a=[],e=[],t=[],s=[];function o(c,l,h,f=!1){const d=a.length/3,p=f?c:c+1;for(let u=0;u<=l;u++)for(let m=0;m<p;m++){const[g,v,b,x,w=0]=h(m/c,u/l,m,u),z=new mt(x);if(a.push(g,v,b),e.push(z.r,z.g,z.b),s.push(w),u<l&&m<c){const S=d+u*p+m,M=d+u*p+(m+1)%p;t.push(S,M,S+p,M,M+p,S+p)}}}function i(c,l=0,h=9){o(h,c.length-1,(f,d,p,u)=>{const[m,g,v,b,x,w=0]=c[u];return[l+w+v*k(B*f),g+b*T(B*f),m,x]},!0)}function n(c,l,h,f,d,p,u,m=8){o(m,5,(g,v)=>{const b=A*(v-.5);return[c+f*k(g*B)*T(b),l+d*T(g*B)*T(b),h+p*k(b),u]},!0)}i([[-.344,.01,.015,.021,o0],[-.246,.008,.075,.086,Qa],[-.12,0,.108,.124,Ro],[.01,0,.127,.124,Ro],[.191,.009,.088,.075,Ro],[.322,.016,.042,.034,Qa],[.43,.014,.014,.013,o0]],0,12),i([[-.913,.096,.004,.004,o0],[-.835,.102,.043,.049,o0],[-.742,.088,.028,.031,o0],[-.621,.089,.029,.03,o0],[-.491,.059,.031,.034,o0],[-.344,.014,.036,.044,o0],[-.243,.012,.047,.049,Ro]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),n(0,.115,-.836,.044,.043,.073,Ro),n(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){n(c*.041,.117,-.859,.009,.012,.013,o0,6),i([[.156,-.02,.024,.025,Br],[.323,-.038,.014,.013,o0],[.551,-.047,.009,.009,o0],[.597,-.044,.014,.014,Br],[.648,-.051,.009,.009,o0],[.941,-.063,.007,.008,o0],[1.031,-.068,.001,.001,Br,.022*c]],c*.034,5),o(7,12,(l,h)=>{const f=k(h*A),d=.065+.979*h,p=-.18-.072*k(h*A)+.149*h*h+l*(.312+.178*f-.148*h),u=.058+.041*f+.062*k(A*l)-.036*l-.089*h*h;return[c*d,u,p,l>.91?Qa:Ro,.93]});for(let l=0;l<19;l++){const h=l/18,f=O(0,(h-.56)/.44),d=.111+.88*h,p=.006+.33*f,u=.046+.022*h+.015*f,m=.272+.14*k(A*h)-.151*f*f,g=-.025+.038*T(A*h);o(3,6,(v,b)=>{const x=d+p*b+(v-.5)*u*1.58*(1-b**4),w=g+b*m-(v-.5)*p*.23,z=.059+.075*k(A*h)-.084*h*h-.049*b+.028*k(A*b)-.015*v+.009*k(4*l)*b;return[x*c,z,w,b<.25?Qa:l%3?o0:3158852,1+.34*b]})}for(let l=0;l<4;l++)o(2,4,(h,f)=>[(.016+l*.024+.051*f+(h-.5)*.054*(1-f**4))*c,.075-.042*f+.024*k(A*f),.15+f*(.335-.033*l),f<.34?Ro:o0])}const r=new t0;return r.setAttribute("position",new l0(a,3)),r.setAttribute("color",new l0(e,3)),r.setAttribute("plume",new l0(s,1)),r.setIndex(t),r.computeVertexNormals(),r}const tu=`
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
`,su=Dt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function xn(a,e,t,s){const o=new Ct(s.map(([n,r,c])=>y(n,r,c)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:a,start:t,road:o,range:i,speed:e}}const Q2=[xn(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),xn(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),xn(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),xn(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),xn(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function ou(a,e){const t=Q2.reduce((g,v)=>g+v.count,0),s=eu(),o={value:0},i=new cs(new Float32Array(t*3),3).setUsage(Bt);s.setAttribute("stroke",i);const n=new Pe({name:"丹顶鹤",uniforms:{...a.uniforms,stamp:o},vertexColors:!0,vertexShader:tu,fragmentShader:su,side:ot}),r=new Fs(s,n,t);r.name="群鹤 · 沿溪",r.instanceMatrix.setUsage(Bt),r.frustumCulled=!1,r.count=0,e.add(r);const c=new Dh,l=y(),h=y(),f=y(),d=y(),p=y(),u=g=>Math.atan2(-g.x,-g.z);function m(g,v){let b=0,x=1/0;o.value=g;for(const[w,{count:z,start:S,road:M,range:q,speed:F}]of Q2.entries()){const P=S+g*F;for(let L=0;L<z;L++){const C=L+w*11,R=Math.ceil(L/2),V=(L%2?1:-1)*R*(2.91+.52*T(C*13))+.44*k(g*.56+C),H=R*(3.18+.96*k(1.25*C))+.43*k(g*.53+C),N=b0((P-H)/q);if(M.getPointAt(N,d),d.distanceToSquared(a.cam.position)>(a.quality===0?135:256)**2)continue;M.getTangentAt(N,l),M.getTangentAt(b0(N-.008),h),M.getTangentAt(b0(N+.008),f);const $=u(l),_=E(Ge(u(f)-u(h))*F*F/(q*.016*10),-.58,.58),D=g*(8.88+.62*T(C*3.1))+C*2.16,G=.054+.936*j(-.64,.19,k(g*.87+C*.94)+.95*l.y);d.x+=T($)*V,d.z-=k($)*V,d.y+=.73*k(g*.53+C*.93)+.053*G*T(D)+.12*V*_;const I=d.distanceTo(v);I<x&&(x=I,p.copy(d));const Y=j(8.6,1.46,I);d.y+=3.6*Y,d.x+=Y*2.6*(L%2?1:-1),c.position.copy(d),c.rotation.set(Math.asin(l.y)+.034*T(g*.5+C*.93)+Y*.26,$+.035*k(g*.94+C*.91),_+.038*k(g*.71+C),"YXZ"),c.scale.setScalar(.858+.068*T(C*5.7)),c.updateMatrix(),r.setMatrixAt(b,c.matrix),i.setXYZ(b,D,O(G,Y),C),b++}}return r.count=b,b&&(r.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),x}return{update:m,closest:p}}function iu(a,e){const t=y(0,1,0);let s=oe(72729);function o(n,r,c){return!(at(n,r,c*.39)||we(n,r)>.16||e0(Y0,n,r)>.24||we(n+c,r)+we(n-c,r)+we(n,r+c)+we(n,r-c)>.43)}function i(n,r,c,l,h){const f=pe(n,r),d=c*.5;if(f<_e(n,r)-.61||!o(n,r,d)||Qt(n,r)>2.3||e.blocked(n,r,f+.14,d*.41))return;const p=c*h,u=c*(.54+.37*s()),m=p*(.27+s()*.23),g=di(n,r).lerp(t,.83).normalize(),b=new Te().setFromUnitVectors(t,g).multiply(Q(.18*s()-.09,l,.22*s()-.11)),x=s()<.62,w=c<1.72?x?"moss":"bank":s()<.43?"gneiss":"ledge",z=x?14739887:15591135;if(a.add(w,y(n,f+m-p*.5,r),b,[c,p,u],J(z,1.23+s()*.57),fe(20*s()),!0),m>.43&&e.disk(n,r,ee(c,u)*.364,f-p*.74,p*1.19,m>1),!(c<1.02))for(let S=0;S<7;S++){const M=B*s(),q=d*(.54+.56*s()),F=n+T(M)*q,P=r+k(M)*q,L=pe(F,P);if(L<_e(F,P)||!o(F,P,.13)||Qt(F,P)>1.69)continue;const C=s()<.67;a.add(C?"fern":"flower",y(F,L-.078,P),Q(.14*k(M),s()*B,.13*T(M)),.69+s()*.9,J(C?14216615:16378348,.81+.42*s()),S)}}for(const[n,r,c,l,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=oe(fe(n*7941+r*1757));for(let f=0;f<l;f++){const d=f?c*(.32+1.06*s()):0,p=s()*B,u=c*(f?.14+.6*s():1);i(n+d*T(p),r+d*k(p),u,h+s()*.47-.17,.41+.41*s())}}for(let n=0;n<74;n++){s=oe(71649+n*117);const c=n%2===0?7.42+s()*24.7:-9.21-s()*22.81,l=44+.48*s()+(1-O(0,c)*.027)*s()*6.42,h=pe(c,l);if(!o(c,l,2.42)||h<1.2)continue;const f=1.55+s()**1.4*6.87,d=.51+1.12*s(),p=ee(19,h+13)*(.42+.57*s()),u=n%3?"granite":"gneiss",m=-.34+s()*.76;a.add(u,y(c,h-p+d,l),Q((s()-.5)*.26,m,(s()-.5)*.41),[f,p,2.85+f*.55],J(15719618,1.18+s()*.66),n);for(let g=0;g<3;g++)a.add("fern",y(c+(s()-.5)*f*.31,h+.05,l+s()),s()*B,1.16+s()*.92,J(11849859,.86+s()*.56),g)}for(const n of dn){const r=qs(n,.883);for(let c=1;c<r.length;c++){const l=r[c],h=r[c-1];if(ae(l.x,l.z)<16||(s=oe(fe(17913+l.x*157.26+l.z*614.51)),s()>.482||at(l.x,l.z,.31)))continue;const f=Math.atan2(l.z-h.z,l.x-h.x)+A*.5,d=(s()>.51?-1:1)*n.width*U(.68,1.23,s()),p=1+fe(5*s()),u=f+s()*1.24;for(let m=0;m<p;m++){const g=l.x+d*T(f)+(s()-.5)*.71,v=l.z+d*k(f)+(s()-.5)*.71,b=pe(g,v),x=we(g,v);if(b<_e(g,v)||e0(Y0,g,v)>.2||Qt(g,v)>1.12)continue;const w=.054+s()**1.7*(x>.55?.142:.48),z=w*(.37+s()*.32),S=di(g,v),M=new Te().setFromUnitVectors(t,S);M.multiply(Q(s()*.22,u+s()*.62,s()*.13));const q=s()>.43?15721679:13618613;a.add(m%4?"bank":"moss",y(g,b-.153*z,v),M,[w,z,w*(.42+.64*s())],J(q,.88+.57*s()),c+m,!0)}}}}function fs(a,e,t,s,o,i,n=0){const r=n===0?1.383:.813;return{x:a,z:e,w:t,d:s,c:T(o),s:k(o),bow:i,kind:n,spacing:r,rows:Math.floor(2*s/r)}}const y4=[fs(-96.39,-4.2,7.19,5.311,-.556,1.377),fs(-77.33,-4.01,5.47,3.195,.146,-.881,1),fs(-58.08,-2.91,7.263,3.337,1.24,-1.392),fs(-67.13,21.34,4.81,3.14,1.04,-.749,1),fs(-45.84,38.19,4.29,2.13,.182,.499),fs(-60.93,52.54,7.483,3.03,1.27,-1.029),fs(-65.51,65.43,6.671,3.64,-.431,-1.66),fs(-113.26,66.89,7.84,2.911,-.187,1.513,1),fs(-29.22,-27.067,4.12,2.23,.263,.478,1),fs(-16.784,-34.55,5.48,2.861,.321,.739)],x4=(a,e)=>a.bow*((e/a.w)**2-.384)+.197*k(.51*e+.84*a.z);function w4(a,e,t){const s=Math.min(1,a.w*.24),o=W(e)-a.w+s,i=W(t)-a.d+s;return s-Math.hypot(O(0,o),O(0,i))-ee(0,O(o,i))}function pn(a,e,t){if(t&&t.push(0,0,0),a<-125||a>-8||e<-42||e>78)return 0;for(const s of y4){const o=a-s.x,i=e-s.z;if(W(o)>15||W(i)>15)continue;const n=o*s.c+i*s.s;if(W(n)>s.w+.59)continue;const r=i*s.c-o*s.s-x4(s,n),c=w4(s,n,r);if(c<-.58)continue;const l=j(-.471,.264,c)*k4(a,e);if(t){const h=t.length-3;t[h]=l,t[h+1]=r/s.spacing+(s.rows-1)*.5,t[h+2]=s.kind}return l}return 0}function k4(a,e){return E(1-we(a,e)*3.83)*(1-j(.449,.751,Qt(a,e)))*j(.21,.65,pe(a,e)-_e(a,e))}function nu(a,e){const t=oe(5681);function s(l,h,f,d){const p=hi(d);return(u,m,g,v,b=1,x=0,w=16777215,z=1,S=0)=>{const M=y(m,g,v).applyQuaternion(p).add(y(l,h,f)),q=p.clone().multiply(hi(x));if(a.add(u,M,q,b,J(w,z),S),["barrel","ladder","stump"].includes(u)&&g<.42){const F=Array.isArray(b)?b[1]:b*(u==="barrel"?.89:u==="ladder"?1.27:.55);e.disk(M.x,M.z,u==="stump"?.32:.285,M.y-.14,F+.12,!1)}}}const o=s(0,12,0,0);o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,Q(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const n=Mo[0],r=s(n.x,n.y,n.z,n.rot);r("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),r("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),r("axe",-4.67,.779,4.08,1.26,Q(.09,1.27,-1.99),11843006),r("stool",-1.3,.14,2.42,1.14,-.61,16767656),r("hammer",-1.42,1.184,1.14,1.63,Q(-.22,.25,A*.5),14209215,1.27),r("hammer",1.94,.135,4.21,1.43,Q(0,.25,-.31)),r("basket",-4.18,1.141,1.23,1.41,.21),r("bucket",1.21,.14,2.41,1.26,.52,12565169),r("barrel",4.71,.14,2.08,.95,1.65,12034443),r("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),r("ladder",-2.69,.14,-1.69,1.35,1.42),r("broom",-1.94,.14,2.88,1.12,Q(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,f=3.61+t()*1.15;r("splinter",h,.018,f,.37+t()*.57,t()*B,14729367,1.32,l)}for(let l=1;l<Mo.length;l++){const h=Mo[l],f=s(h.x,h.y,h.z,h.rot),d=h.d*.5,p=h.w*.5,u=l%2===0?1:-1;l%3!==1&&f("barrel",(p-.71)*u,.052,d+.96,.77+t()*.32,t()*B,11707016,1.09,l),l>1&&(l%4===1||l===3)&&f("ladder",(p-.5)*u,.032,d+1.29,.99+t()*.21,-.23,11970186,1.38),f(l%3===2?"stool":"basket",(p-.72)*-u,.074,d+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&f("bucket",(p-1.29)*u,.091,d+1.26,1.14,B*t(),13812654),f("broom",1.03*u,.065,d+1,.87+t()*.14,Q(-.42,.27,-.26*u),13548196),l%3===0&&f("pot",1.74*-u,.092,d+1.34,1.02,3.8*t(),12238761)}const c=s(en.x,12,en.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",T(h)*1.17,-.047,k(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],Q(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const f=l>3;for(let d=0;d<(f?6:3);d++)o(d===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(f?.96:.36)+t()*.51,t()*B,14218145,1.18,d)}}function au(a){const e=oe(7441),t=y(0,1,0);function s(o,i,n,r,c){const l=pe(o,i),h=Qt(o,i);if(pn(o,i)>.187||l<_e(o,i)-.042||h>.9||e0(Y0,o,i)>.23||we(o,i)>.41||at(o,i,.47))return;const f=di(o,i).lerp(t,r==="root"?.11:.75).normalize(),d=new Te().setFromUnitVectors(t,f).multiply(hi(e()*B)),p=.81+e()*.73,u=r==="fern"?14808493:r==="flower"?16378865:15458001;a.add(r,y(o,l-(r==="root"?.032:.026)*n,i),d,n,J(u,p),c)}for(const o of dn){const i=qs(o,1.56);for(let n=1;n<i.length;n++){const r=i[n],c=i[n-1];if(ae(r.x,r.z)<19)continue;const h=Math.atan2(r.z-c.z,r.x-c.x);for(const f of[-1,1]){if(e()<.32)continue;const d=h+A*.5*f,p=e0(tn,r.x,r.z)>.27||o.name==="bamboo"||o.name==="brook",u=p||e()>.51?"fern":"flower";for(let m=0;m<(u==="fern"?2:3);m++){const g=o.width*(.96+e()*.41),v=r.x+T(d)*g+e()-.5,b=r.z+k(d)*g+e()-.5;s(v,b,(u==="fern"?.71:.85)+e()*(p?1.05:.79),u,fe(30*e()))}e()<.19&&s(r.x+T(d)*(o.width+.29),r.z+k(d)*(o.width+.29),.56+e()*.69,"root",n)}}}for(let o=0;o<9300;o++){const i=e()*260-130,n=e()*229-134;if(ae(i,n)<23||je(.11*i,.13*n)<-.14)continue;const r=e0(tn,i,n)>.16,c=r||e()>.43?"fern":e()>.28?"flower":"splinter";s(i,n,.78+e()*(r?1.27:.81),c,o)}for(const[o,i,n]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let r=0;r<22;r++){const c=e()*B,l=e()*2.25;s(o+T(c)*l,i+k(c)*l,n*(.84+e()*.61),r%5?"fern":"flower",r)}}const so=a=>fe(a/8);class ru{bins=new Map;ray=new x2;local=new x2;target=y();a=y();b=y();c=y();hit=y();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),i={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let n=so(s.min.x);n<=so(s.max.x);n++)for(let r=so(s.min.z);r<=so(s.max.z);r++){const c=n*1024+r;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(i)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a:i,b:n,c:r,local:c,hit:l}=this,h=o.at(s+.21,this.target),f=so(ee(e.x,h.x)),d=so(O(e.x,h.x)),p=so(ee(e.z,h.z)),u=so(O(e.z,h.z)),m=++this.tick;for(let g=f;g<=d;g++)for(let v=p;v<=u;v++){const b=this.bins.get(g*1024+v);if(b)for(const x of b){if(x.stamp===m)continue;x.stamp=m;const{mesh:w,bounds:z}=x;if(ee(e.y,h.y)>z.max.y||O(e.y,h.y)<z.min.y||!o.intersectsBox(z))continue;c.copy(o).applyMatrix4(x.local);const S=w.index,M=w.attributes.position,q=S?.count??M.count;for(let F=0;F<q;F+=3){if(i.fromBufferAttribute(M,S?S.getX(F):F),n.fromBufferAttribute(M,S?S.getX(F+1):F+1),r.fromBufferAttribute(M,S?S.getX(F+2):F+2),!c.intersectTriangle(i,n,r,!1,l))continue;const P=l.applyMatrix4(x.world).distanceTo(e);if(!(P<.025||P>s+.18)&&(s=O(.17,P-.172),s<=.17))return .17}}}return s}}const bs=9,Gr=(a,e)=>Math.floor(a/bs)*1024+Math.floor(e/bs);class t2{sight=new ru;floor=Xh;terrain=pe;water=_e;limit=(e,t)=>W(e)<=152&&t<=110&&t>=-179;support=(e,t)=>O(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,i,n){const r={x:e,z:t,y:s,hw:o*.5,hd:i*.5,c:T(n),s:k(n)},c=ae(o,i)*.5;for(let l=Math.floor((e-c)/bs);l<=Math.floor((e+c)/bs);l++)for(let h=Math.floor((t-c)/bs);h<=Math.floor((t+c)/bs);h++){const f=l*1024+h;this.treads.has(f)||this.treads.set(f,[]),this.treads.get(f).push(r)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const i=this.treads.get(Gr(e,t));if(i)for(const n of i){if(n.y<=o||n.y>s+.32)continue;const r=e-n.x,c=t-n.z;W(r*n.c-c*n.s)<=n.hw&&W(r*n.s+c*n.c)<=n.hd&&(o=n.y)}return o};cells=new Map;add(e){const t=ae(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/bs);s<=Math.floor((e.x+t)/bs);s++)for(let o=Math.floor((e.z-t)/bs);o<=Math.floor((e.z+t)/bs);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,n,r=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+n,hw:o*.5,hd:i*.5,c:T(r),s:k(r),round:!1,camera:c})}disk(e,t,s,o,i,n=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:n})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,ee(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+W(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,n=t-o.z;if(o.round){const p=i*i+n*n,u=o.hw+s;if(p>=u*u)return null;const m=Ze(p);return{x:m>0?i/m:1,z:m>0?n/m:0,len:u-m}}const r=i*o.c-n*o.s,c=i*o.s+n*o.c;if(W(r)>o.hw+s||W(c)>o.hd+s)return null;const l=r-E(r,-o.hw,o.hw),h=c-E(c,-o.hd,o.hd),f=Ze(l*l+h*h);if(f>s)return null;if(f>1e-5)return{x:(l*o.c+h*o.s)/f,z:(h*o.c-l*o.s)/f,len:s-f};if(o.hw-W(r)<o.hd-W(c)){const p=r<0?-1:1;return{x:o.c*p,z:-o.s*p,len:s+o.hw-W(r)}}const d=c<0?-1:1;return{x:o.s*d,z:o.c*d,len:s+o.hd-W(c)}}blocked(e,t,s,o=.37,i=1.6,n=!1){const r=this.cells.get(Gr(e,t));if(r){for(const c of r)if(!(n&&!c.camera||s>=c.y1||s+i<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get(Gr(e.x,e.z));if(!i)break;let n=0;for(const r of i){if(e.y+.16>=r.y1||e.y+s<=r.y0)continue;const c=this.hit(e.x,e.z,t,r);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),n++)}if(!n)break}}move(e,t,s,o=.355,i=!1){const n=O(1,Math.ceil(ae(t,s)/.134)),r=t/n,c=s/n,l=y();for(let h=0;h<n;h++){l.copy(e);let f=!1;for(let d=0;d<3;d++){if(d===1&&W(r)<1e-6||d===2&&W(c)<1e-6)continue;e.copy(l),d!==2&&(e.x+=r),d!==1&&(e.z+=c),this.push(e,o);const p=this.support(e.x,e.z),u=p-l.y;if(!this.limit(e.x,e.z)||u>.33||!i&&u<-.73)continue;const m=e.x-l.x,g=e.z-l.z,v=ae(m,g);if(!(v<1e-6||v>O(.34,.27+W(r)+W(c)))){if(u>v*.68&&!at(e.x,e.z,.36)){const b=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),x=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),w=(b*m+x*g)/(.58*v);if(w>1.11&&we(e.x,e.z)<.71||w>1.67||u>v*2.36+.037)continue}if(!(!i&&u<-.025&&u<-.89*v&&this.support(e.x+.36*m/v,e.z+.36*g/v)<p-.724)){(!i||u>0)&&(e.y=p),f=!0;break}}}f||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,n=e.z+t.z*o,r=e.y+t.y*o;if(O(this.terrain(i,n)+.18,this.water(i,n)+.117)>r||this.blocked(i,n,r-.12,.15,.27,!0)){s=O(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const cu=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function z4(a){const e=oe(19392);for(const[t,s,o,i]of cu){const n=5+Math.floor(e()*6);for(let r=0;r<n;r++){const c=r===0?o:o*(.13+e()**1.6*.48),l=B*e(),h=r===0?0:o*(.81+e()*1.5),f=t+T(l)*h,d=s+k(l)*h,p=_e(f,d),u=r===0?i:c*U(-.36,.47,e());p<pe(f,d)+.13||we(f,d)>.04||at(f,d,.51)||a(f,d,p,c,u)}}}function lu(){const a=Jc.slice(),e=el.slice(),t=new Float32Array(dt.length);function s(o,i,n,r,c){const l=Math.round((o-E0)/rt),h=Math.round((i-U0)/rt),f=Math.ceil((1.35+3.81*r)/rt),d=h*He+l,p=Jc[d],u=el[d];for(let m=h-f;m<=h+f;m++)for(let g=l-f;g<=l+f;g++){const v=m*He+g,b=E0+g*rt-o,x=U0+m*rt-i,w=p*b+u*x,M=(b*u-x*p+je(o*.86+w*.47,i)*.17)/(.24+r*.85+O(0,w)*.22),q=w/(w<0?.32+r*1.31:.82+3.71*r),P=(1-j(.06,1.47,ae(q,M)))*E(.74+c*.87)*j(.08,.52,r);t[v]=O(t[v],P);const L=M*P*(1.91-2.78*j(-.11,.35,q));a[v]+=u*L+p*P*.28,e[v]+=p*-L+u*P*.28}}return z4(s),o=>{const i=a[o],n=e[o],r=E(ae(i,n),.31,1.59);return[i/r,n/r,t[o],r]}}function hu(a,e,t){const s=a.terrain(),o=64,i=[];function n(l){const h=[],f=(d,p)=>p*(o+1)+d;for(let d=0;d<o;d+=l)for(let p=0;p<o;p+=l){const u=p===0||d===0||p+l===o||d+l===o,m=f(p,d),g=f(p,d+l),v=f(p+l,d+l),b=f(p+l,d);if(!u){h.push(m,g,b,g,v,b);continue}const x=f(p+l/2,d+l/2),w=(z,S,M)=>{const q=M?l:1;for(let F=0;F<q;F++)h.push(z+(S-z)*F/q,z+(S-z)*(F+1)/q,x)};w(m,g,p===0),w(g,v,d+l===o),w(v,b,p+l===o),w(b,m,d===0)}return new Wl(h,1)}const r=n(2),c=n(4);for(let l=0;l<He-1;l+=o)for(let h=0;h<He-1;h+=o){const f=new t0,d=[],p=[],u=[],m=[],g=[],v=[],b=[];for(let x=0;x<=o;x++)for(let w=0;w<=o;w++){const z=(x+l)*He+w+h,S=E0+(w+h)*rt,M=U0+(x+l)*rt,q=ut[z];u.push(S,q,M);const F=di(S,M);g.push(F.x,F.y,F.z);let P=0;for(const V of[2,6,14,30])z<He*V||z>=ut.length-He*V||(P+=E(((ut[z-V]+ut[z+V]+ut[z-He*V]+ut[z+He*V])*.25-q)/(V*.55)));let L=O(.31,1-P*.32);const C=1+Ut(.08*S,.08*M)*.27;L*=C,m.push(L,L,L);const R=j(16,48,S)*j(58,2,M)*j(-80,-12,M);if(v.push(yo[z],Gi[z],tn[z],E(Y0[z]+R*.92)),t.vertex(z,d),pn(S,M,p),w&&x&&ae(S-.25,M-.25)>1.22){const V=w+(o+1)*x,H=V-o-2;b.push(H,V-1,H+1,H+1,V-1,V)}}f.setAttribute("position",st(u,3)),f.setAttribute("normal",st(g,3)),f.setAttribute("color",st(m,3)),f.setAttribute("mask",st(v,4)),f.setIndex(b),f.setAttribute("beds",st(d,4)),f.setAttribute("furrow",st(p,3)),Zs(f,s,e).name="Land · "+l+","+h,f.computeBoundingSphere(),b.length===o*o*6&&i.push({at:f.boundingSphere.center,geo:f,full:f.index})}return(l,h=!1)=>{const f=h?1/0:[37,54,72,103][a.quality];for(const d of i){const p=d.at.distanceTo(l),u=p<f?d.full:p<f*1.87?r:c;d.geo.index!==u&&d.geo.setIndex(u)}}}const fu=a=>Array.from({length:a},(e,t)=>t);function du(a,e){const t=oe(a),o=new xd(1,e).getAttribute("position"),i=new To,n=1.3+t()*.82,r=t()*100,c=t()*.35-.18;for(let d=0;d<o.count;d++){const p=o.getX(d),u=o.getY(d),m=o.getZ(d),g=Ut((p*2.2+u)*n+r,m*3.31-.61*u),v=1/Ze(O(.11,1-(.35+.12*pu(a))*(1-O(W(p),W(u),W(m))))),b=(.97+g*.21)*v,x=p*b+c*u,w=u*b+.055*je(p*6,m*6),z=m*b,S=.63+.41*j(-.64,.05,w)+g*.19;i.vertex(x,w,z,p,u,16777215,S),i.idx.push(d)}const l=i.geometry(),h=l.getAttribute("normal"),f=l.getAttribute("position");for(let d=0;d<f.count;d++){const p=y(f.getX(d),f.getY(d),f.getZ(d)).normalize(),u=y(h.getX(d),h.getY(d),h.getZ(d)).lerp(p,.57).normalize();h.setXYZ(d,u.x,u.y,u.z)}return l}const pu=a=>je(a*1.734,a*.735)*.5+.5;function uu(a,e,t,s){let o=oe(1542424557),i=oe(72635);const n=(v,b)=>U(v,b,o()),r={tips:[],ledges:[],outcrops:[]},c=oe(810),l=new Hh(92),h=v=>new mt(1.01,1.055,1.185).multiplyScalar(v),f=(v,b,x,w,z,S,M,q,F,P=0)=>{s.add(v,y(b,x,w),Q((i()-.5)*.17,z,P),[S,M,q],h(F))},d=(v,b,x,w,z,S,M,q=!1)=>{const L=n(-.4,.4)*z,C=n(-.36,.36)*S,R=o()*B,V=J(o()>.4?16774631:14739962,n(.74,1.18)),H=o(),N=fu(25).map(()=>n(.82,1.2)),$=l.get(v,b).shape(o()>.42?"cliff":"crag"),_=$.start,D=n(.43,.79),G=n(2,15),I=H*.5-.25,Y=G*3.92,Z=E(.48+.58*je(Y,.18),.12,.94),K=j(.12,.41,H)*j(.14,.54,Z),X=pe(v,b),ie=w+ee(1.91,z*.22);for(let se=0;se<=35;se++){const te=se/35,ne=k(te*17+R)*.037+je(G,te*6.6)*.071,ce=j(.69,.83,T((te+R)*31.5))*.056,me=U(1.16,D,j(.03,.96,te))+ne+.013*k(te*47)+ce;for(let le=0;le<=25;le++){const ve=R+le*B/25,xe=k(ve),ye=T(ve),ue=Ut(xe*3.7+G+te*.86,ye*3.7-te*1.35),ge=k(5*ve+2.4*I*te)-.51*T(ve*3+3.1*ue),Ve=E(.89+.111*je(xe*1.7+G,ye*1.4-H)+I*xe*.25,.66,.97),De=j(Ve,1.024,te),qe=U(.984,Z,De),ze=1/Ze(1-.58*(1-O(xe*xe,ye*ye))),Fe=me*N[le%25]*ze+.21*ue+.091*ge,Oe=se===35?0:O(.037,Fe*qe),ke=(.025*ue+.008*je(te*7.2,le%25))*(w-x),Se=E(ue*.19+.46+xe*I+.22*k(ve-H*6.18)),Xe=se===35?0:U(ke,(Se-.74)*ee(5,z*.61),j(.86,1,te)),Ft=U(x,ie,te)+Xe,As=j(.08,.82,te)*j(1.011,.8,te),We=v+xe*Oe*z+L*te+As*z*.122*k(te*6+R),Js=b+ye*Oe*S+C*te+As*S*.21*T(te*6+R),Ao=(.66+.37*j(.05,.57,te))*(.874+.32*ue+.12*ge);if($.vertex(We,Ft,Js,le/25,te,V,Ao),le>0&&se>0){const At=_+se*26+le,M0=At-25-2;$.quad(M0,M0+1,At,At-1)}if(le<25&&Ft>X+7&&z>2.48&&Oe>.095&&se>35*.41&&se<35&&(se===34&&K>.3&&c()<.17||se<34&&c()<.026)){const At=(.73+c()**1.8*2.2)*E(z*.24,.54,1.42);r.ledges.push([We-xe*At*.031,Ft-At*.08,Js-ye*At*.031,At])}}}if(o()>.16||q){const se=E(z*n(.4,.78),2.6,8);K>.12&&r.tips.push([v+L,ie-.21,b+C,se*(.44+.71*K)])}if(z>2.4&&w>x+17){const se=pe(v,b),te=w-se,ne=Math.atan2(-v,-b-14)+(i()-.5)*.55,ce=z>5.7?4:2;if(te>8)for(let me=0;me<ce;me++){const le=.09+.76*(me+i()*.72)/ce,ve=(te*le+se-x)/(w-x),xe=ne+(me%2?.49:-.53)+(i()-.5)*.47,ye=U(1.09,D*.88,ve),ue=ye*(.36+i()*.26),ge=v+L*ve+z*ue*k(xe),Ve=b+C*ve+S*ue*T(xe),De=z*ye*(1.27+i()*.49),qe=ee(De*1.81,te*(.26+.28*i())),ze=se+le*te-.29*qe;if((ge+56)**2+(Ve+53)**2<70||we(ge,Ve)>.028||at(ge,Ve,O(1,De*.35)))continue;const Fe=i()>.54?"ledge":i()>.46?"granite":"gneiss";f(Fe,ge,ze,Ve,xe,De,qe,S*ye,1.18+i()*.44,(i()-.5)*.23)}}q&&t.disk(v,b,ee(z,S)*.79,x,w-x,!0)},p=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[v,b,x,w,z]of p){const S=5+fe(o()*4);for(let M=0;M<S;M++){const q=o()*B,F=M===0?0:n(.45,1.18),P=v+w*k(q)*F,L=b+z*T(q)*F,C=M===0?.76:n(.21,.59);we(P,L)>.1||at(P,L,w*C+2)||[0,1,2,3,4,5,6,7].some(R=>we(P+T(R*A/4)*w*C,L+k(R*A/4)*z*C)>.17)||d(P,L,pe(P,L)-21,M?U(x,pe(P,L),n(.16,.47)):x,w*C,z*C,!0,!0)}}l.finish(a,e,"Granite needles");function u(v,b,x,w,z,S,M=0,q=!0){const F=fe(o()*4),P=J([13949150,15658468,14475750,13684943,15921895][fe(o()*5)],n(.89,1.33)),L=Q(n(-.22,.22),o()*B,n(-.19,.19));if(M===2){const C=i()>.44?"ledge":i()>.47?"granite":"gneiss",R=x<-103&&v>64?v>100?-A*.5:A*.5:0,V=Q((i()-.5)*.094,R+(i()-.5)*1.1,(i()-.5)*.143),H=O(1,ee(4,Math.ceil(z/w*.566))),N=2.24*w,$=S*1.96;for(let _=0;_<H;_++){const D=z*2/H,G=b-z+(_+.5)*D;s.add(_%2?"ledge":C,y(v,G,x),V,[N*(.86+i()*.25),D*1.15,$],h(1.25),0,!0)}}else{const C=M?"moss":"bank",R=F+fe(i()*5);s.add(C,y(v,b,x),L,[2.07*w,2.09*z,S*2.13],P.multiplyScalar(1.33),R,!0)}if(q&&z>.46&&w>.32&&b+z>pe(v,x)+.31&&t.disk(v,x,ee(w,S)*.84,b-z,z*1.9,z>1.1),z>1.9){const C=y(0,z*.61,0).applyQuaternion(L).add(y(v,b,x));at(C.x,C.z,1.3)||r.outcrops.push([C.x,C.y,C.z])}}const m=v=>{o=oe(179233+Math.imul(31991,v)),i=oe(617+Math.imul(38567,v))};for(let v=0;v<6400;v++){m(v);const b=n(-147,149),x=n(-172,106),w=pe(b,x),z=Qt(b,x),S=e0(tn,b,x);if(ae(b,x)<31||we(b,x)>.05||at(b,x,2)||z>1.95||S<.32&&z<.5&&Ut(b*.071,x*.071)<.19&&o()>.059)continue;const M=(z>.8?.58:.18)+o()**2*(z>.75?2.15:.85);we(b+M,x)+we(b-M,x)+we(b,x+M)+we(b,x-M)>.14||W(w-_e(b,x))<1.9&&S>.88&&o()>.52||u(b,w-.21*M,x,M,M*n(.49,1.37),M*n(.77,1.22),o()>.24?0:1)}for(let v=0;v<12800;v++){m(8e3+v);const b=n(-80,103),x=n(-86,77),w=pe(b,x),z=w-_e(b,x);if(z<-1.4||z>1.3||we(b,x)>.01||at(b,x,1))continue;const S=.1+o()**2*1.17;we(b+S,x)+we(b-S,x)+we(b,x+S)+we(b,x-S)>.22||u(b,w-.09*S,x,S,S*n(.39,.96),S*n(.68,1.35),o()<.28?1:0)}m(22e3);for(const[v,b]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const x=v===-56?7:v===0?-13:v===-61?40:13,w=v===-56?32:v===0?20:v===-61?16:29;for(const z of[-1,1])for(let S=0;S<29;S++){const M=w*(.2+o()*.91),q=n(.87,3.86),F=v+z*((v===-56?6.37:v===0?7.1:4.7)+o()*6.7+q),P=b+o()*3;at(F,P,q+1.8)||u(F,x+M*.41,P,q,M*.66,q*n(.73,1.3),2)}}u(-86,pe(-86,43)-.274,43,3.8,2.4,3.1,1),u(-88,pe(-88,46)-.081,46,1.4,1.15,1.45,0),u(-83,pe(-83,44)-.157,44,1.6,1.16,1.34,0);for(const v of[-1,1])for(let b=0;b<34;b++){const x=n(-137,-103),w=n(1.15,3.96),z=(v===1?132:78)-v*(w*.62+n(.44,5.1));let S=pe(v===1?133.5:77,x)-n(.52,5.67);W(x+123.5)<w+2.3?S=ee(S,33-w*.74):S+=n(-1.47,3.33),v===-1&&x>-124&&(S=ee(S,35.9-w*.55)),!(S<16.3||we(z,x)>.025)&&u(z,9+(S-9)*.37,x,w,(S-9)*.63,w*n(.82,1.51),2,!1)}for(const[v,b,x,w,z]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const S=x-w;f("strata",v,x-S*.41-1,b-3.21,0,1.58*z,.36*S,4.4,1.19,.016);for(const M of[-1,1])for(let q=0;q<4;q++){const F=S*(.26+i()*.215),P=v+M*z*(.816+i()*.24),L=b-.73+i()*.73;f(q===0?"gneiss":q%2?"ledge":"granite",P,w+S*q*.202-F*.143,L,-M*.46,z*(.64+i()*.36),F,.58*z,1.25+i()*.18,.12*M)}}m(23102);const g=Ql.find(v=>v.name==="board").path;for(let v=21;v<g.length-10;v+=4){const b=g[v],x=g[v+1],w=Math.atan2(b.z-x.z,x.x-b.x),z=k(w),S=T(w),M=4.42+o()*1.33,q=b.x-z*M,F=b.z-S*M,P=b.y+4.75+o()*6.33,L=13.13+o()*8.16,C=3.22+o()*3.22;f(v%3?"ledge":"granite",q,P-L,F,w,C,L,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&r.ledges.push([q+z,P-.48,F+S,3.54+o()*2.17]);const R=M-1.13,V=b.y+2.91+o()*4.1,H=o()-.5;if(v%3){f("moss",b.x-R*z,V-2.7,b.z-R*S,w+.21*H,3.63,2.75,2.35,1.52,.19*H);for(let N=0;N<4;N++){const $=R-1+.4*o();s.add("fern",y(b.x-$*z+S*(o()-.5)*1.74,V-.36+o()*.41,b.z-$*S-z*(o()-.5)*1.76),o()*B,.71+o(),h(1.26),N)}}}m(24125),f("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let v=0;v<=8;v++){const b=-63.3+v*1.87,x=-51.12+o()*.78,w=29.67+o()*.98,z=2.41+o()*1.42,S=4.23+o()*5.21;f(v%2?"granite":"ledge",b,w-S,x,(o()-.5)*.28,z,S,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[v,b,x,w,z,S]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])f("gneiss",v,x-S,b,.14,w,S,z,1.61,.046),w>4.46&&r.ledges.push([v,x-.65,b+.22,2.3+o()*2.16]);return m(26600),z4((v,b,x,w,z)=>{const S=.71*w;u(v,x+z-S*.84,b,w,S,w*(.68+.66*o()),o()<.56?1:0,z>.32)}),r}const k0=13013584,X0=4276286,S4=10266286,M4=[];function mu(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of M4.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),n=Math.floor(o.z+188);for(let r=Math.max(0,n-8);r<=Math.min(319,n+8);r++)for(let c=Math.max(0,i-8);c<=Math.min(319,i+8);c++){const l=(r*320+c)*2,h=(c-159.5-o.x)**2+(r-187.5-o.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,o.toArray(e,l*4)):(t[l+1]=h,o.toArray(e,(l+1)*4)))}}const s=new ja(e,320*2,320,Gl,Vh);return s.needsUpdate=!0,s}function pi(a,e,t,s,o=1,i=!1){const n=a.frame(e,t,s,0,5),r=o,c=n.point(0,0,0),l=n.point(0,.731*r,0);M4.push(new Et(c.x,c.y,c.z,o));const h=n.shape("lamp");n.patch("lamp",i?16040311:12264728,28,12,(d,p,u)=>{const m=B*(d-.5),g=(.144+.124*Math.pow(O(0,k(p*A)),.73))*(1-.016*T(14*m))*r;u.set(k(m)*g,(p-.5)*.681*r,T(m)*g)},1,1,(d,p)=>(.53+.52*k(p*A))*(.973-.053*T(14*d*B))),h.fasten(l,r,0);for(const d of[-1,1])n.cyl(0,d*.355*r,0,.154*r,.086*r,"lamp",5251864,16),n.cyl(0,d*.403*r,0,.135*r,.024*r,"lamp",2955542,16);h.fasten(l,r,1);for(const d of[-1,1])for(const p of[.316,.38])n.cyl(0,d*p*r,0,.158*r,.012*r,"lamp",k0,16,.158*r,!1);n.ball(0,-.501*r,0,.041*r,.043*r,.041*r,"lamp",k0,8),n.cyl(0,-.558*r,0,.035*r,.032*r,"lamp",k0,9),h.fasten(l,r,2),n.cyl(0,.565*r,0,.009*r,.332*r,"lamp",10576692,6);const f=i?11887910:10297105;for(const d of[-1,1]){const p=d*r;n.tube([y(0,-.4*r,0),y(.046*p,-.447*r,0),y(-.032*p,-.502*r,0),y(0,-.555*r,0)],.009*r,"lamp",f,5)}n.cyl(0,-.686*r,0,.041*r,.23*r,"lamp",f,9,.025*r);for(let d=0;d<13;d++){const p=d*B/13,u=T(p)*r,m=k(p)*r,g=.8+.034*k(d*12.66+c.x);n.tube([y(.023*u,-.56*r,.023*m),y(.033*u,-.641*r,.033*m),y(.054*u,-g*r,.054*m)],[.008*r,.009*r,.004*r],"lamp",J(f,.62+.61*W(k(d*4.29))),3)}h.fasten(l,r,3)}function ui(a,e,t,s,o=.35,i=.74,n=!1){const r=a.frame(e,t,s),c=13938566;r.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[n?.083:i-.014,o*.8],[n?.083:i-.014,.001]],"wood",c,16,(l,h,f)=>f>=6?.44:1);for(const l of[.12,.78,.9])r.cyl(0,l*i,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",X0,16);if(r.ring(0,i,0,o*.87,o*.87,.018,"timber",c,16,4),i>.45)for(let l=0;l<14;l++){const h=B*l/14,f=(d,p)=>y(T(h)*o*d,p*i,k(h)*o*d);r.tube([f(.88,.02),f(1.012,.5),f(.91,.987)],.004,"dark",8680293,3)}}function ri(a,e,t,s,o=1,i=!1){const n=a.frame(e,t,s),r=[[0,.17],[.021,.184],[.038,.176],[.07,.211],[.175,.262],[.27,.286],[.338,.295],[.393,.289],[.438,.268],[.474,.23],[.497,.193],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]],c=i?7749673:5519658;n.loft(r.map(([l,h])=>[l*o,h*o]),"ceramic",c,18,(l,h,f)=>f>15?.16:(.847+.095*k(3*h))*(f>3?1:.63));for(const[l,h]of[[.031,.186],[.318,.296],[.353,.296],[.43,.277],[.448,.264],[.58,.156]])n.ring(0,o*l,0,h*o,h*o,.006*o,"ceramic",l<.35?3153175:9528138,18,4);if(i){n.loft([[.479*o,.221*o],[.569*o,.166*o],[.617*o,.163*o],[.634*o,.103*o],[.638*o,.001]],"linen",9643290,22,(l,h,f)=>{const d=1+(.051-.01*f)*T(h*9);return l.x*=d,l.z*=d,f===0&&(l.y+=.038*o*T(h*3)),.92+.079*T(h*9)});for(const l of[0,1])n.ring(0,(.547+l*.016)*o,0,.19*o,.19*o,.012*o,"fiber",12949860,16,4);n.tube([y(0,.56*o,.18*o),y(.035*o,.51*o,.212*o),y(-.011*o,.4*o,.304*o)],.013*o,"fiber",12161886,4)}}function un(a,e,t,s,o=.78,i=.65,n=.67){a.box(e,t+i/2,s,o,i,n,"wood",13153686);for(const r of[-1,1]){for(const c of[-1,1])a.box(e+r*(o*.5-.048),t+i/2,s+c*n*.5,.1,i+.04,.054,"timber");a.box(e,t+.08,s+r*n*.5,o,.103,.046,"timber",14273976),a.box(e,t+i-.08,s+r*n*.5,o,.11,.048,"timber",15326142),a.box(e+r*o/2,t+i*.54,s,.046,i*.97,n*.17,"timber")}}function Or(a,e,t,s,o,i,n,r=!0){const c=a.frame(e,s,t,n);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*o/2,-.13,h*.44),y(l*o/2,i+.17,-h*.055),.049,.039,"wood");c.cyl(l*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-o/2-.22,i,0),y(o/2+.22,i,0),.043,.045,"wood"),r)for(let l=0;l<3;l++){const h=o*.246,f=(l-1)*o*.3,d=[1.03,.836,1.21][l],p=c.frame(f,i,0,0,5),u=[12367006,5729656,9389872][l];for(const m of[-1,1]){const g=d*(m<0?.712:1);p.patch("awning",u,22,18,(v,b,x)=>{const w=ee(1,b*12)*A*.5,z=v*9.55+l*1.53,S=k(2*z);x.set((v-.5)*h+.035*b*b*k(z*.24),.057*T(w)-g*O(0,b-.063)+.019*b*k(v*8),m*(.057*k(w)+.024*b*b+.024*S*k(w))+.071*b*k(z*.59))},h,d,(v,b)=>{const x=W(v-.5)>.453||b>.97?.717:b>.86&&b<.945?1.597:1;return(.759+.112*T(v*19)+.124*(1-b))*x}),p.shape("awning").drape(23,g)}for(const m of[-1,1])c.box(f+m*h*.34,i+.058,.012,.029,.127,.047,"aged",13806973,Q(-.32,0,.119*m))}}function L1(a,e,t,s,o,i,n){const r=oe(Math.round(e*1e3+t*100));a.cyl(e,t+.026,s,o,.053,"wood",11897692,22);const c=a.frame(e,t,s);for(let f=0;f<5;f++){const d=o+f*.005;c.ring(0,.049+.016*f,0,d,d,.011,"fiber",J(12818795,.923+.246*r()),26,4)}for(let f=0;f<26;f++){const d=f*B/26;c.rod(y(o*T(d),.029,o*k(d)),y((o+.03)*T(d),.119,(o+.03)*k(d)),.005,.007,"wood",13937778,4,!1)}const l=n===7310134?1:n===15649925?2:0,h=l===1?4:3;for(let f=0;f<h;f++){const d=o*(.868-.203*f),p=2*A*d,u=Math.max(5,Math.round(p/(l===1?.119:.106))),m=r()*B,g=(v,b,x=!1)=>{const w=T(v)*b,z=k(v)*b,S=.099+i*.918*f/(h-1)+r()*.012,M=.907+.22*r(),q=l===1,F=c.frame(w,S,z,Q(r()*.49-.23,q?1.5-v+r()*.73:r()*B,r()*.47-.233));F.ball(0,0,0,.051*M,.047*M,(q?.068:.052)*M,"produce",J(n,.725+r()*.514),x?6:10),!l&&!x?(F.cyl(0,.052*M,0,.0034,.024,"wood",9792060,4),r()>.63&&F.ball(.018,.051*M,0,.032,.003,.013,"plain",6517048,5,Q(0,.11,-.39))):l===2&&!x&&F.cyl(0,.047*M,0,.008,.024,"fiber",8812391,6,.004)};for(let v=0;v<u;v++)g(v*B/u+m,d);for(let v=d-.096;v>.045;v-=.099){const b=Math.ceil(v*B/.109);for(let x=0;x<b;x++)g(x*B/b,v,f<h-1)}g(0,0,f<h-1)}}function gu(a,e,t,s=.026,o=7,i=12820592){const n=t.clone().sub(e),r=n.length(),c=a.frame(e.x,e.y,e.z,new Te().setFromUnitVectors(y(0,1,0),n.normalize()));c.cyl(0,r*.5,0,s*.85,r,"fiber",i,6);const l=O(4,Math.ceil(o*r*7));for(let h=0;h<2;h++){const f=[];for(let d=0;d<=l;d++){const p=d/l*o*r*B+h*A;f.push(y(k(p)*s*.67,d/l*r,T(p)*s*.67))}c.tube(f,s*.49,"fiber",J(i,1.03+.13*h),4)}}function _1(a,e,t,s,o=5){const i=oe(Math.floor(382*e+12*t));for(let n=0;n<o;n++)for(let r=0;r<o-n;r++){const c=e+(r+n*.5-o*.5)*.196,l=t+.12+n*.171,h=s+.31+i()*.14;a.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),a.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function vu(a,e,t,s,o){const i=a.frame(e,t,s,Q(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",k0,8),i.box(0,.887,0,.164,.043,.044,"bronze",k0),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const dl=13939318,$t=11766105,js=5655353,xt=9598288,pl=9540501,f0=5862257,j4=3818569,X1=9103586,Le="patina";function _0(a,e,t,s,o=$t,i=48){a.ring(0,e,0,t,t,s,Le,o,i,5)}function mi(a,e,t,s,o,i=dl){a.ball(e,t,s,o,o*.871,o,Le,i,6)}function D0(a,e,t,s,o,i,n=36){a.cyl(0,s,0,e,t,o,i,n)}function pa(a,e,t,s,o,i=Le){a.patch(i,o,4,6,(n,r,c)=>{const l=n-.5,h=k(A*r);c.set(e*l*(.038+h)**.598*(1.137-.42*r),s*(h*(1-.57*W(l))+.25*r),t*r)},e,t,(n,r)=>.364+.65*r+.23*k(n*A))}function K1(a,e,t,s,o=1){const i=a.frame(0,e,0,Q(o<0?A:0,0,0));for(let n=0;n<s;n++){const r=i.frame(0,0,0,n*B/s);pa(r.frame(0,0,t*.849,Q(-.623,0,0)),t*5.937/s,t*.43,.116*t,n%2?f0:xt);const c=r.frame(0,0,0,A/s);pa(c.frame(0,.026*t,t*.857,Q(-.818,0,0)),t*5.341/s,t*.58,.088*t,js),mi(r,0,.14*t,t*1.097,t*.046)}_0(i,.052*t,t*.944,.042*t)}function q4(a,e,t,s=$t){const o=(i,n)=>y(i*e,n*e,0);a.tube([o(-.52,-.49),o(-.52,.443),o(.368,.443),o(.368,-.258),o(-.23,-.258),o(-.23,.194),o(.123,.194),o(.123,-.047)],t,Le,s,4)}function Z1(a,e,t=!1){const s=a.frame(0,0,0,Q(A/2,0,0));D0(s,.523*e,.179*e,0,Le,f0,12),D0(s,.451*e,.2*e,.006,Le,js,24),_0(s,.116*e,.457*e,.034*e),_0(s,.115*e,.289*e,.018*e);for(let o=0;o<8;o++){const i=s.frame(0,.116*e,0,A*.25*o);pa(i.frame(0,0,.123*e),e*.144,.29*e,.058*e,o%2?xt:dl),mi(i,0,0,.479*e,e*.041)}D0(s,.108*e,.057*e,.137*e,t?"light":Le,t?X1:dl,8),_0(s,.144*e,.116*e,.022*e)}function ul(a,e,t){const s=a.frame(0,-e,0);s.cyl(0,e*.52,0,.011,e,Le,js,5);const o=oe(Math.floor(e*141));for(let i=0;i<4;i++){const n=.226*t+.097*i;if(n>e-.03)break;s.cyl(0,n,0,.021,.03,Le,i%2?$t:f0,5)}s.loft([[-t*.34,t*.141],[-.091*t,.164*t],[-.117*t,.185*t],[-.013*t,.143*t],[.063*t,.125*t],[.135*t,.091*t],[.155*t,.001]],Le,xt,9,(i,n,r)=>(r===2&&(i.y+=.048*t*k(n*3)),r<2?.25:.656+.427*o())),_0(s,-.017*t,.143*t,.014*t,$t,12),s.cyl(0,-.162*t,0,.017*t,.178*t,Le,xt,5),mi(s,0,-.259*t,0,.042*t),s.box(0,-.391*t,.011*t,.097*t,.201*t,.016*t,Le,f0,Q(.134,0,.041))}function bu(a,e,t,s,o){const i=o?9671567:11314580;a.loft([[-.473,.717],[.427,.66],[.509,.62],[.525,.562],[.651,.564],[.771,.484],[.789,.41],[.79,0]],"slab",i,8,(c,l,h)=>.32+.093*h+.083*T(5*l));for(const[c,l]of[[.545,.562],[.72,.512],[.83,.444]])_0(a,c,l,.019,xt,14);const n=Math.ceil((e-.681)/.831),r=(e-1.178)/n;for(let c=0;c<n;c++){const l=.406-c*.012,h=.798+c*r;a.frame(0,h,0,c*.177).loft([[0,l*.936],[.039,l],[r*.51,l*.973],[r-.041,l*.984],[r,l*.923]],"granite",J(pl,.964+.151*k(c*1.85)),12,(d,p,u)=>(d.x*=1+.012*k(5*p-.386*u),.63+.24*k(u*.786)+.11*k(4*p+.581*c)))}K1(a,.821,.409,13);for(const c of[1.021,e-.987]){D0(a,.425,.211,c,Le,f0,16);for(const l of[-1,1])_0(a,c+l*.109,.431,.025,$t,18);for(let l=0;l<15;l++){const h=a.frame(0,c,0,l*B/15);h.box(0,0,.419,.097,.097,.019,Le,l%2?$t:xt,Q(0,0,.785)),h.box(0,0,.429,.047,.047,.011,Le,j4,Q(0,0,.785))}}K1(a,e-.398,.43,13,-1),a.loft([[e-.508,.394],[e-.415,.479],[e-.321,.52],[e-.196,.586],[e-.168,.527],[e-.09,.611],[e+.039,.617]],"slab",i,8);for(const c of[0,A]){const l=a.frame(0,0,0,c);l.box(0,e*.51,.372,.161,e-2.211,.041,Le,js);for(const h of[-.076,.076])l.box(h,e*.51,.407,.012,e-2.249,.021,Le,xt);for(let h=0;h<5;h++){const f=1.412+h*(e-2.75)/4;l.box(0,f,.408,.031,.149,.016,Le,$t),l.box(0,f,.427,.062,.062,.023,Le,f0,Q(0,0,.785))}Z1(l.frame(0,.94,.424),.297,o)}if(s){const c=-t*.49,l=e-1;pi(a,c,l,.422,.704,!0),a.beam(y(0,e-.48,.14),y(c*1.32,e-.48,.516),.113,.104,"aged",13214846),a.beam(y(0,e-.784,.24),y(c,e-.524,.414),.062,.054,Le,xt),mi(a,c*1.32,e-.485,.527,.081)}}function yu(a,e,t,s,o){const i=o<-36,n=o===-38.56,r=t*.5;for(const c of[-1,1]){const l=c*r,h=a.point(l,0,0);e.disk(h.x,o,.525,h.y-.4,s+.47,!0);const f=a.frame(l,0,0);bu(f,s,c,!n,i);for(const d of[-1,1]){const p=a.frame(c*(r-.14),s-.25,.179*d);p.beam(y(0,-.507,0),y(-c*.631,.05,0),.206,.132,"slab",pl),p.tube([y(0,-.446,0),y(-c*.163,-.33,0),y(-c*.428,-.16,0),y(-c*.866,-.127,0),y(-c*1.062,.032,0)],.039,Le,$t,6),p.box(-c*.813,.024,0,.62,.172,.217,"slab",11250843)}a.box(l,s+.293,0,1.919,.289,1.061,"slab",pl),a.box(l,s+.472,0,1.856,.072,1.082,Le,xt),n||Z1(a.frame(l,s+.181,.501),.544,i)}a.box(0,s+.021,0,t+1.796,.431,.812,"slab",10395018),a.box(0,s+.302,0,t+2.021,.187,.89,"granite",12040106),a.box(0,s+.49,0,t+2.321,.174,.996,"slab",9673881),a.box(0,s+.588,0,t+2.429,.034,1.042,Le,xt);for(const c of[-1,1]){const l=a.frame(0,s,0,c<0?A:0);l.box(0,.048,.411,t-.617,.32,.042,Le,f0);for(const d of[-.123,.203])l.box(0,d,.439,t-.618,.023,.021,Le,xt);for(let d=-15;d<=15;d++){const p=(t-.879)/30,u=p*d;W(u)<.476||q4(l.frame(u,.058,.439,Q(0,0,d%2===0?A:0)),p*.811,.0129,d%3?xt:$t)}for(const d of[-1,1])l.box(d*.461,.062,.469,.164,.596,.127,Le,xt),l.box(d*.461,.062,.542,.11,.348,.028,Le,js),mi(l,d*.461,.059,.55,.038);l.box(0,.043,.482,.993,.744,.169,"granite",7498066,Q(0,0,A*.014)),Z1(l.frame(0,.047,.603),1.019,i);const h=d=>s-.271-.289*(1-(d/(r-.623))**2),f=Array.from({length:27},(d,p)=>{const u=(r-.623)*(p/13-1);return y(u,h(u)-s,.196)});l.tube(f,.017,Le,js,5);for(let d=-4;d<=4;d++){const p=(r-.682)*d/4;if(n&&(d===2||d===-3))continue;const u=h(p)-s,m=.099+.14*T(d*.81)**2+.078*(d%2);ul(l.frame(p,u,.191),m,.453+(d%3===0?.17:0))}}}function Li(a,e,t,s,o,i,n,r=Le){const c=t*.5,l=s*.5,h=Math.ceil((i-o)*10),f=[[-c+.029,-l],[c-.031,-l],[c,-l*.685],[c,l*.692],[c-.028,l],[.079*c,l*1.06],[-c+.028,l],[-c,l*.761],[-c,-l*.66],[-c+.029,-l]],d=a.shape(r),p=(u,m)=>{const[g,v]=f[m],b=e+g;return y(k(u)*b,v,T(u)*b)};for(let u=0;u<=h;u++){const m=U(o,i,u/h);for(let g=0;g<f.length;g++){const v=p(m,g),b=(.742+.175*k(g*.94)+.114*T(5*m))*(u===0||u===h?.672:1),x=a.push(d,v.x,v.y,v.z,m*e,g*.103,n,b);if(u&&g){const w=x-f.length;d.quad(w-1,x-1,x,w)}}}for(const u of[o,i])for(let m=1;m<f.length;m++){const g=y(e*k(u),0,e*T(u)),v=p(u,m-1),b=p(u,m);a.panel(v,b,g,g.clone().lerp(v,1e-4),r,n,t,s,.477)}}function xu(a){const e=oe(420),t=a.frame(0,1.501,-2.387,Q(A/2-.06,.048,.014));for(let i=0;i<24;i++){const n=(i+.029)*B/24,r=n+B/24-.007;if(i<4||i>19||i===5||i===14)continue;const c=i===6||i===15?.068:0,l=2.748+c,h=t.frame(0,-.047+e()*.088,0,Q(0,c*.15,c));Li(h,l,.536,.459,n,r,J(8550754,1.14+e()*.384),"slab"),Li(h.frame(0,.236,0),l,.331,.034,n+.008,r-.008,i%3?f0:xt);const f=h.frame(0,.248,0,(n+r)*.5);for(const p of[-1,1]){const u=h.frame(0,.212,0);Li(u,l+p*.217,.063,.079,n,r,p===1?xt:$t),mi(f,p*.252,.016,l,.043)}const d=f.frame(0,.033,l);d.box(0,0,0,.223,.044,.223,Le,xt,.785),d.box(0,.032,0,.176,.032,.176,Le,js,.785),d.box(0,.054,0,.13,.028,.121,Le,i%3?$t:X1,.785),d.box(0,.081,0,.052,.029,.052,i%3?Le:"bright",i%3?js:X1,.785);for(const p of[-1,1]){const u=d.frame(.192*p,.028,0,Q(A/2,0,p<0?A:0));q4(u,.146,.013)}}for(let i=0;i<14;i++){const n=(i+3)*A/10+.093;if(i===11)continue;const r=2.281+.044*T(i*7.34);Li(t.frame(0,-.146,0),r,.163,.15,n,n+.307,f0),Li(t.frame(0,-.057,0),r-.052,.052,.048,n+.003,n+.304,i%4?5947839:13626593,"light")}for(const i of[-1,1])for(let n=0;n<5;n++){const r=i*(1.61+.23*n),c=1.37+Math.sqrt(2.8**2-r*r);ul(a.frame(r,c,-2.166+.014*n),.39+.34*n,1-.15*(n%2))}const s=a.frame(0,3.262,-2.17);s.cyl(0,.246,0,.019,1.33,Le,js,6);const o=s.frame(0,-.171,0,Q(A/2,0,0));for(const i of[.375,.633,.721])_0(o,0,i,.019,i>.65?$t:f0,43);Z1(s.frame(0,-.176,0),.653,!0);for(let i=0;i<8;i++){const n=o.frame(0,0,0,i*B/8);n.box(0,0,.581,.083,.037,.082,Le,xt,.785),mi(n,0,0,.731,.037),pa(n.frame(0,0,.384),.072,.218,.033,$t)}ul(s.frame(0,-.888,0),.278,.863)}function wu(a){D0(a,2.42,.301,-.119,"granite",6844273,32),D0(a,2.311,.064,.039,"slab",8752520,32);for(let e=0;e<24;e++){const t=B*(e+.02)/24,s=a.frame(0,.046,0,0);Li(s,1.771,1.083,.088,t,t+.254,J(e%3?8095359:7436930,.813+.18*k(7*t)),"slab");const o=a.frame(0,.089,0,t+.123);pa(o.frame(0,0,1.402),.222,.542,.013,xt),o.box(0,.012,2.026,.072,.017,.072,Le,f0,.785);for(const i of[-1,1])o.box(.128*i,.012,2.148,.183,.014,.033,Le,xt,.021*i),o.box(.128*i,.012,2.097,.168,.014,.021,Le,$t,.021*i)}for(const e of[.923,1.17,1.248,1.314,2.209,2.276,2.427])_0(a,.083,e,e<2?.021:.014,e<2?f0:$t,72);a.ring(0,.092,0,1.205,1.205,.01,"light",X1,76,5),D0(a,1.195,.094,.037,"slab",6648953)}function ku(a,e){const t=a.frame(0,.064,-50.96);wu(t),xu(t);for(const o of[-1,1])for(let i=0;i<5;i++){const n=o*(2.218+i*.853),r=-52.879+.183*i**1.51,c=a.frame(n,e.floor(n,r)-.14,r,Q(.091+.077*i,.72*i,.048*o*i)),l=1.032+1.872*k(i*.74+.169)**2;if(c.loft([[-.631,.713],[.317,.548],[l*.65,.487],[l,.498],[l+.153,.449],[l+.197,.07]],"karst",8948105,7,(h,f,d)=>(h.y+=.121*k(f*3.141),.53+.106*d)),c.cyl(0,l-.172,0,.489,.098,Le,f0,7),_0(c,l-.184,.484,.018,$t,8),i===2||i===0){const h=c.frame(0,l+.116,0);D0(h,.312,.198,.131,Le,xt,8),K1(h,.017,.294,10),h.ball(0,.262,0,.162,.147,.162,"fire",5751514,12),_0(h,.318,.263,.019)}e.disk(n,r,.51,c.at.y-.35,l+.661,!0)}const s=a.frame(-.12,e.floor(-.12,-51.12),-51.12,.32);D0(s,.779,.223,.18,"slab",10790807,10),D0(s,.731,.053,.301,Le,f0,10),D0(s,.576,.174,.386,"granite",6383457,12),D0(s,.425,.112,.485,Le,js,12),K1(s,.319,.49,14),_0(s,.544,.41,.027,$t),D0(s,.377,.025,.544,Le,j4,16),s.box(0,.568,0,.144,.011,.053,"plain",1054486),e.disk(-.12,-51.12,.651,.051,.537,!1);for(let o=0;o<16;o++){const i=s.frame(0,.554,0,B*o/16);i.box(0,0,.328,.042,.027,.041,Le,xt,.785),i.box(0,0,.253,.014,.023,.093,Le,f0)}}const yr=9;class zu{camera=new Ta;target;level=new Vt;projection=new Tt;uniforms;samples=new Float32Array;normal=y(0,1,0);look=y();plane=new wd;clip=new Et;corner=new Et;constructor(e){this.target=new ns(4,4,{type:e,depthBuffer:!0,generateMipmaps:!0,minFilter:kd,magFilter:qo}),this.uniforms={uMirrorMap:{value:this.target.texture},uMirrorLevel:{value:this.level},uMirrorVP:{value:this.projection}}}survey(){const e=[];for(let t=1;t<He;t+=4)for(let s=1;s<He;s+=4){const o=t*He+s;dt[o]>ut[o]+.018&&e.push(E0+s*rt,dt[o],U0+t*rt)}this.samples=new Float32Array(e)}resize(e,t,s){const o=s<2?0:ee(s===3?.641:.472,(s===3?1360:864)/O(e,t));this.target.setSize(O(4,Math.round(e*o)),O(4,Math.round(t*o)))}reach(e){const{x:t,y:s,z:o}=e.position,i=this.samples,n=e.matrixWorldInverse.elements,r=e.projectionMatrix.elements;let c=2704,l=0;for(let u=0;u<i.length;u+=3){const m=i[u]-t,g=i[u+1]-s,v=i[u+2]-o,b=m*m+g*g+v*v;if(b>c||g>=.09)continue;const x=-(n[2]*m+n[6]*g+n[10]*v);if(!(x<-.8)&&!(W(n[0]*m+n[4]*g+n[8]*v)>(x+1.4)/r[0]+1.13)&&!(W(n[1]*m+n[5]*g+n[9]*v)>(x+1.4)/r[5]+.68)){if(b>121){let w=!1;for(let z=1;z<8;z++){const S=z*.125;if(pe(t+S*m,o+S*v)>s+S*g+1.18){w=!0;break}}if(w)continue}c=b,l=i[u+1]}}const h=(1-j(31,52,Ze(c)))*j(.02,.24,s-l);if(!h)return!1;let f=0,d=0;const p=c+28;for(let u=0;u<i.length;u+=3){const m=i[u]-t,g=i[u+1]-s,v=i[u+2]-o;if(W(i[u+1]-l)>1.9)continue;const b=O(0,p-m*m-g*g-v*v);f+=i[u+1]*b*b,d+=b*b}return this.level.set(ee(s-.027,f/d),h),!0}draw(e){const{gl:t,cam:s}=e,o=this.camera;if(this.level.y=0,e.quality<2||e.uniforms.uCave.value||!e.water.visible||!this.reach(s))return;const i=this.level.x;o.position.copy(s.position),o.position.y=2*i-s.position.y,o.up.setFromMatrixColumn(s.matrixWorld,1).reflect(this.normal).negate(),o.lookAt(s.getWorldDirection(this.look).reflect(this.normal).add(o.position)),o.aspect=s.aspect,o.near=s.near,o.far=s.far,o.fov=s.fov,o.zoom=s.zoom/1.19,o.updateMatrixWorld(),o.updateProjectionMatrix();const n=this.plane.set(this.normal,-i+.032).applyMatrix4(o.matrixWorldInverse),r=n.normal,c=this.clip.set(r.x,r.y,r.z,n.constant),l=o.projectionMatrix.elements,h=this.corner.set(Math.sign(c.x)/l[0],Math.sign(c.y)/l[5],-1,(1+l[10])/l[14]),f=c.dot(h);if(f<.001){this.level.y=0;return}c.multiplyScalar(2/f),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),this.projection.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),t.setRenderTarget(this.target),t.clear(),o.layers.set(0),t.render(e.root,o),o.layers.set(yr),t.render(e.water,o),t.render(e.effects,o)}}const Z0=(a,e,t=0,s=1)=>({...vr[a],reach:e,drift:t,spray:s}),s2=[{...Z0(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...Z0(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...Z0(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...Z0(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...Z0(1,4.79,-.33),w:14.73,z:45.02},{...Z0(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...Z0(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...Z0(2,4.42,.95),z:-109.62,w:11.3},{...Z0(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...Z0(3,5.19,-.47),z:-128.61,w:8.37},{...Z0(3,3.68,1.02,.62),x:110.08,w:2.87}],o2=[1,4,7,9].map(a=>{const e=s2[a];return new nt(e.x+e.drift,e.z+e.reach,e.bottom)}),Su=`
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
}`,Mu=Dt+ls+`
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
 // A fixed lip feeds all three ribbons, so gaps between jets persist
 // down the fall while individual knots of froth accelerate through them.
 float run=seed-11.13*uLayer;
 float crossflow=meter+.079*sin(1.7*y+run)+.098*bend;
 float groove=noise2(vec2(crossflow*1.348+run*4.81,run*1.98+.13*y));
 float feed=noise2(vec2(.525*crossflow+run*3.74,7.62+run));
 float thread=smoothstep(.239,.676,.568*feed+.432*groove+.13*(narrow-.49));
 float curtain=smoothstep(.128,.577,supplyNoise+.33*broad-.026);
 float band=abs(x/w-.5)+.16*(.46-supplyNoise)+.07*(.45-froth);
 float edge=1.-smoothstep(.298,.484,band+.027*(1.-thread));
 float atom=smoothstep(.31,.92,y);
 float gaps=smoothstep(.07,.66,supplyNoise+.24*broad);
 float body=mix(.22,.84,curtain)*mix(.57,1.12,narrow)*(.83+.17*atom)*(.36+.64*gaps);
 float flow=mix(.286+.899*thread,.829+.317*thread,.53*atom);
 float alpha=body*edge*supply*mix(1.,.39,uLayer*.5)*flow;
 alpha*=smoothstep(.0,.047,y+.041)*(1.-smoothstep(.934,1.,y));
 if(alpha<.017)discard;
 vec3 geo=normalize(vec3(.376*(narrow-broad),.24+.72*(1.-smoothstep(.05,.47,y)),.97));
 float sh=shadows(vPos,geo)*sunVisibility(vPos);
 float k=smoothstep(.312,.639,.34*narrow+.32*broad+.14*froth+.2*supplyNoise+.037*atom);
 float flex=smoothstep(.35,.72,.57*atom+.52*froth+.22*bend);
 float glint=smoothstep(.513,.83,.64*froth+.36*narrow)*smoothstep(.19,.64,supplyNoise);
 float sparkle=pow(max(0.,dot(uLight,reflect(normalize(vPos-cameraPosition),geo))),16.);
 vec3 diffuse=uAmbient*vec3(1.05,1.,.938)*(.706+.387*atom)+uDirect*sh*(.111+.225*sat(dot(geo,uLight)));
 vec3 deep=mix(vec3(.034,.114,.107),vec3(.223,.39,.391),broad);
 vec3 white=vec3(.941,1.029,1.07)*(.576+.83*froth);
 vec3 col=mix(deep,white,sat(.096+k*.827+.142*flex+.198*(thread-.5)));
 col*=diffuse*(.674+.456*thread+.25*atom+.194*uLayer);
 col+=uDirect*sh*(.423*glint*k+.046*flex+.76*sparkle*k);
 gl_FragColor=vec4(haze(col,vPos),alpha);
}
`;function ju(a){for(let e=0;e<3;e++){const t=new To,s=[];for(const[r,c]of s2.entries()){const{x:l,z:h,top:f,bottom:d,w:p,drift:u,reach:m,spray:g}=c;if(e>1&&g<.5)continue;const v=Math.max(17,Math.ceil(p*5.6)),b=Math.ceil(18+(f-d)*1.03),x=Math.sqrt((f-d)*2/9.81),w=(1.02+e*.048)/x;for(let z=0;z<=b;z++)for(let S=0;S<=v;S++){const M=S/v,q=z/b,F=q*q,P=r+e*11.13,L=(M-.5)*p,C=je(L*.65,r*.83),R=je(L*.91+1.8*e,r+.72),V=U(f+.034,d-.88,F)+je(L*.73,5)*.086-.064*e,H=L*(1-.084*k(q*3.14)+F*.241+e*.043),N=l+H+q*u+(.71*C+.103*k(q*13+M*6))*q,$=C*.51+.183*R,_=h+$+q*m*(.921+e*.112+.312*C+.215*R)+.133*k(L*5.4+q*5)*q,D=t.vertex(N,V,_,M,q);s.push(P,p,w,.58+.42*g),S&&z&&t.quad(D-v-2,D-v-1,D,D-1)}}const o=t.geometry();o.setAttribute("channel",st(s,4));const i=new Pe({uniforms:{...a.uniforms,uLayer:{value:e}},vertexShader:Su,fragmentShader:Mu,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0}),n=Zs(o,i,a.water,0);n.layers.enable(yr),n.name="飞瀑 · "+e,n.renderOrder=1+e}qu(a)}function qu(a){const e=new To,t=[],s=[],o=oe(7046);for(const c of s2){const l=Math.ceil(c.w*c.spray*49),h=c.top-c.bottom;for(let f=0;f<l;f++){const d=f%4===0,p=o(),u=B*o(),m=o(),g=(.37+o()*.97)*(.61+E(h/21)*.58),v=T(u)*g*2.78,b=k(u)*g*2+2.03,x=1.74+g*(d?3.76:5.53),w=c.x+c.drift+(o()-.5)*c.w*.913,z=c.z+c.reach*(.87+.38*o())+o()*1.51,S=e.start,M=(d?.093+.103*o():.39+.42*o())*(h<10?.24:.81);for(const[q,F]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(w,c.bottom-.091,z,q,F),t.push(d?1.12+m*1.67:.026+.069*m,p,M,d?1:0),s.push(v,x,b);e.quad(S,S+1,S+2,S+3)}}const i=e.geometry();i.setAttribute("params",st(t,4)),i.setAttribute("velocity",st(s,3));const n=new Pe({uniforms:a.uniforms,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0,vertexShader:`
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
   }`,fragmentShader:Dt+`
   varying vec4 v;
   varying float phase;
   void main(){
     float d=length(v.xy-.5);
     float a=(1.-smoothstep(.03,.495,d))*v.z;
     if(a<.003)discard;
     if(v.w>.5)a*=smoothstep(.19,.74,fbm2(v.xy*5.4+phase*1.65));
     gl_FragColor=vec4(vec3(.88,.969,1.043)*(1.37*uAmbient+.133*uDirect),a);
   }`}),r=Zs(i,n,a.effects,0);r.layers.enable(yr),r.name="水雾 · 回落",r.renderOrder=3,r.frustumCulled=!1}const T4=`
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
`,Tu=`
${Il}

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
`,Fu=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,Au=Il+T4+`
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
`,Pu=`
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
}`,Lu=`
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
}`;function Cu(a){const e=a.r,t=oe(320781),s=31552,o=new Float32Array(s*4);for(let v=0;v<o.length;v++)o[v]=t();const i=new Ts(2,2),n=y(),r=y(),c=y(),l=new cs(o,4);function h(v){const b=v===1,x=v===2,w=new Ji;w.setAttribute("position",i.attributes.position),w.setAttribute("scatter",l),w.setIndex(i.index);const z={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(b)},tick:{value:0},velocity:{value:n},leader:{value:r},viewportHeight:{value:1},tint:{value:y()}},S=new Pe({vertexShader:x?Au:Tu,fragmentShader:Fu,uniforms:z,depthWrite:!1,transparent:!0}),M=new vt(w,S);return M.name=b?"飞雪":x?"雨珠":"山雨",M.visible=!1,M.frustumCulled=!1,M.renderOrder=233+v,e.effects.add(M),(q,F,P)=>{if(M.visible=q>1e-4,!M.visible)return;w.instanceCount=x?[1172,2856,4932][F]:b?[8768,14532,18192][F]:[15016,24904,s][F],z.intensity.value=q,z.tick.value=P,z.viewportHeight.value=e.sceneTarget.height;const L=z.tint.value;b?L.set(1.18,1.34,1.51):L.set(.73,.929,1.155),L.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const f=h(0),d=h(1),p=h(2),u={hand:{value:new Tt},time:{value:0},flakes:{value:0},viewportHeight:{value:1},tint:{value:y()}},m=new Ji;m.setAttribute("position",i.attributes.position),m.setIndex(i.index),m.instanceCount=100;const g=new vt(m,new Pe({uniforms:u,vertexShader:Pu,fragmentShader:Lu,transparent:!0,depthWrite:!1}));return g.visible=!1,g.name="掌心 · 雨雪",g.frustumCulled=!1,g.renderOrder=237,e.effects.add(g),v=>{const b=e.air.active,x=a.zone==="surface",w=Math.min(e.quality,2);r.copy(a.position),r.y+=.98,v>1e-4&&v<.15&&c.distanceToSquared(r)<4?n.subVectors(r,c).multiplyScalar(1/v).clampLength(0,29):n.setScalar(0),c.copy(r),f(x?b.rain:0,w,b.time),d(x?b.snow:0,w,b.time),p(x?b.rain:0,w,b.time);const z=a.actor,S=z.movement.repose.palm;g.visible=x&&z.model.visible&&S.active&&S.time>1.04&&S.time<3.14&&(S.kind==="rain"||S.kind==="snow"),g.visible&&(z.b.handL.updateWorldMatrix(!0,!1),u.hand.value.copy(z.b.handL.matrixWorld),u.time.value=S.time,u.flakes.value=S.kind==="snow"?1:0,u.viewportHeight.value=e.sceneTarget.height,u.tint.value.set(1.54,1.74,2.09).multiply(e.air.light.fill).addScaledVector(e.air.light.key,.43))}}const ml=12.521,F4=`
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
}`,A4=`
uniform sampler2D uScene,uSceneDepth;
uniform vec2 uScreen,uClip;
uniform mat4 uVP;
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
`,P4=Dt+ls+T4+A4+`
#ifdef CURRENT
uniform sampler2D uMirrorMap;
uniform vec2 uMirrorLevel;
uniform mat4 uMirrorVP;
vec3 riverLight(vec3 p,vec3 dir,vec3 fallback,float rough){
   float activeMirror=uMirrorLevel.y*(1.-smoothstep(.24,1.28,abs(p.y-uMirrorLevel.x)));
   if(activeMirror>.001){
      // Project the perturbed reflection ray from the mirrored eye. In
      // calm water this coincides with the point on the undisturbed plane.
      // Downward microfacet rays at the horizon would sample below
      // the oblique clip plane. Mask those slopes at grazing angles.
      vec3 delta=p-cameraPosition;
      float base=(cameraPosition.y-uMirrorLevel.x)/max(.02,length(delta));
      float bend=dir.y+delta.y/max(.02,length(delta));
      float limit=max(.0003,.698*base);
      dir.y=base+max(bend,-limit)*(1.-.616*exp(-54.*base));
      vec4 clip=uMirrorVP*vec4(dir,0.);
      vec2 q=.5+.5*clip.xy/max(.0001,clip.w);
      vec2 edge=min(q,1.-q);
      float weight=activeMirror*smoothstep(.003,.064,min(edge.x,edge.y));
      vec3 image=textureLod(uMirrorMap,q,rough).rgb;
      if(weight>.995)return image;
      return mix(reflection(p,dir,fallback),image,weight);
   }
   return reflection(p,dir,fallback);
}
#endif
uniform vec4 uWakes[7],uPlunge;
uniform vec3 uPools[4],uDrip;
uniform sampler2D tNormal;
varying vec4 vFlow;
varying vec3 vPos;
varying vec2 vUv;
void main(){
 vec3 p=vPos;
 vec3 view=normalize(cameraPosition-p);
 vec2 q=gl_FragCoord.xy/uScreen;
 float d=linearZ(gl_FragCoord.z);
 float below=max(.0,depth(q)-d);
 // The well is fed from below. Tiny concentric ripples originate
 // beneath the hanging pail and die against the inside of the coping.
 if(vUv.y<-.5){
    vec2 rel=p.xz-uDrip.xy;
    float r=length(rel);
    float wall=length(p.xz);
    float ring=sat(uDrip.z*.548);
    float t=abs(r-ring*1.46);
    float wave=cos(91.*t)*exp(-20.*t)*(1.-ring);
    float tail=r-ring*1.24+.026;
    wave+=.36*cos(93.*tail)*exp(-24.*abs(tail))*(1.-ring);
    float glint=noise2(p.xz*21.+sin(.96*uTime));
    vec2 dark=texture2D(tNormal,p.xz*.65+vec2(.011,-.02)*uTime).rg-.5;
    vec2 slope=dark*.13+rel/max(.02,r)*wave*.113;
    float age=uTime-uPlunge.z;
    if(age>=0.&&age<1.4){
       vec2 d=p.xz-uPlunge.xy;
       float radius=length(d);
       float y=radius-1.08*age;
       float front=exp(-6.8*abs(y))*(1.-smoothstep(.29,1.4,age))*uPlunge.w;
       slope+=d/max(.018,radius)*front*(.273*cos(y*49.)+.349*glint);
       wave+=.418*front*abs(cos(y*27.3));
    }
    vec3 direction=reflect(-view,normalize(vec3(slope.x,1.,slope.y)));
    vec3 lit=reflection(p,direction,skyAt(direction)*.41);
    float bright=.23+.46*pow(sat(1.-view.y),2.1);
    float rim=1.-smoothstep(.73,1.096,wall);
    vec3 body=vec3(.007,.091,.094)*(.47+.42*uDay)+vec3(.011,.044,.063)*noise2(p.xz*6.);
    vec3 water=mix(body,lit,bright)*(.22+.61*rim);
    float gleam=1.-smoothstep(.13,.44,abs(wall-.77)+sin(11.*p.x+.776*uTime)*.076);
    water+=vec3(.008,.033,.047)*rim*glint*gleam*(.21+.79*uDay);
    water*=vec3(.545,.83,.946);
    water+=vec3(.018,.163,.201)*rim*exp(-r*r*21.)*(.54+.46*glint)*(.22+.78*uDay);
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
 #ifdef CURRENT
   // Wind ripples cross the current. Short waves build over gravel
   // shelves, then settle in the long pools between the rapids.
   float riffle=sat(.12+vUv.y*.316+.42*shallow+.78*turbulence+.34*uRain);
   float wind=noise2(xz*.348+vec2(-.13,-.054)*t);
   float wave=dot(xz,vec2(9.7,18.6))-5.32*t+2.47*wind+1.53*swell.x;
   vec2 rill=vec2(.46,.88)*sin(wave)*(.28+wind)*.011;
   vec2 ripple=(a*.128+skew*b*.094+swell*.016+rill)*(.428+riffle*1.413+.34*wind);
 #else
   vec2 ripple=(a*.235+skew*b*.19+swell*.023)*(.9+.48*shallow+turbulence*.73);
 #endif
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
 #ifdef CURRENT
 float open=skyVisibility(p,vec3(0.,1.,0.),n);
 float sh=shadows(p,vec3(0.,1.,0.))*sunVisibility(p)*uSun;
 float F=.035+.926*pow(sat(1.-dot(view,n)),4.65);
 float rough=.144+riffle*1.172+smoothstep(7.,36.,d)*1.84;
 vec3 sky=min(vec3(1.33),baseSky)*(.071+.648*open*open)*(.24+.76*smoothstep(.0,.41,R.y));
 vec3 reflectionColor=riverLight(p,R,sky,rough);
 // Beer-Lambert attenuation uses the travel distance to the opaque
 // bed. In shadow the water scatters skylight, not direct sunlight.
 vec2 qr=q+ripple*vec2(.046,.081)*min(1.,below);
 float refracted=depth(qr)-d;
 if(refracted<.0){qr=q;refracted=below;}
 float thickness=min(refracted*length(cameraPosition-p)/max(d,.07),8.);
 vec3 bed=textureLod(uScene,qr,0.).rgb;
 vec2 refractUV=xz*2.17+ripple*1.16;
 float lightWave=abs(noise2(refractUV+vec2(.22,-.46)*t)+noise2(skew*refractUV+vec2(8.61,t*.321))-1.);
 float caustic=pow(1.-sat(lightWave*6.91),2.)*sh*(1.-smoothstep(8.,34.,d));
 bed*=vec3(.906,1.,.963)*(1.+.971*caustic*smoothstep(.06,.38,h));
 vec3 transmittance=exp(-vec3(.719,.331,.468)*(thickness+.53*h));
 float mineral=smoothstep(.3,2.4,h)*(1.-.48*vUv.y);
 vec3 scatter=mix(vec3(.034,.113,.066),vec3(.009,.107,.084),mineral);
 vec3 incident=uAmbient*(.073+.578*open)+uDirect*sh*(.18+.12*sat(uLight.y));
 vec3 c=mix(scatter*incident,bed,transmittance);
 c=mix(c,reflectionColor,F);
 float light=sat(dot(uLight,R));
 c+=uDirect*sh*(pow(light,973.)*4.73+pow(light,149.)*.108);
 #else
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
 #endif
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
 #ifdef CURRENT
 float streak=smoothstep(.13,.82,web+.17*crest);
 float foam=sat(spray*.39+footprints+rim*(.036+lace*.63)*streak+rapids*(.048+.731*lace)*streak
     +churn*(.172+.946*lace+.283*web)*smoothstep(.0,.43,turbulence+.24*crest));
 #else
 float foam=sat(spray*.43+footprints+rim*(.19+lace*.84)+rapids*(.19+.97*lace)+churn*(.44+1.11*lace+.29*web));
 #endif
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
 #ifdef CURRENT
 vec3 whitewater=(uAmbient*(.281+.71*open)+uDirect*sh*.376)*vec3(.823,.927,.959);
 c=mix(c,whitewater*(.584+.77*crest),foam);
 #else
 c=mix(c,vec3(.753,.896,.91)*(.13+.46*uDay+.58*sh),foam);
 #endif
 gl_FragColor=vec4(haze(c,p),1.);
}
`,Du=`
 varying vec3 vPos,vNormal;
 void main(){
   vNormal=normal;
   vPos=position;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }
`,Ru=Dt+ls+A4+`
 varying vec3 vPos,vNormal;
 uniform sampler2D tGrain;
 void main(){
    vec3 p=vPos;
    float elevation=p.y-12.;
    if(vNormal.y<.61||elevation<.001)discard;
    float rim=step(.88,elevation),d=length(p.xz);
    float lip=1.-smoothstep(.268,.348,abs(d-1.291));
    float fade=(1.-smoothstep(1.99,5.48,d))*(1.-smoothstep(10.,19.,distance(cameraPosition,p)));
    float stain=fbm2(p.xz*2.719);
    float grain=noise2(p.xz*98.);
    float load=clamp(fade*(1.-1.75*uSurface.y),0.,1.);
    float soil=.58*stain+.225*noise2(p.zx*6.3)+.12*noise2(p.xz*28.)+.092*grain;
    float damp=.192*uSurface.x-.154*uSurface.y+.084*rim*lip;
    float water=load*smoothstep(.512,.591,soil+damp);
    if(water<.012)discard;
    vec3 view=normalize(cameraPosition-p);
    vec2 g=(texture2D(tGrain,p.xz*.73).rg-.5)*.234;
    vec3 n=normalize(vec3(g.x,1.,g.y)+.126*(normalize(vNormal)-vec3(0.,1.,0.)));
    vec3 ray=reflect(-view,n);
    float fres=pow(1.-sat(dot(view,n)),2.64);
    vec3 envColor=skyAt(ray)*(.375+fres*.361);
    vec3 reflected=reflection(p+n*.007,ray,envColor);
    float direct=pow(sat(dot(ray,uLight)),179.)*shadows(p,vec3(0.,1.,0.))*sunVisibility(p);
    vec3 spec=reflected*(.193+.69*fres)+direct*uDirect*.72;
    vec3 color=textureLod(uScene,gl_FragCoord.xy/uScreen,0.).rgb;
    vec3 film=color*vec3(.44,.48,.55)+spec*(.84+.42*grain);
    gl_FragColor=vec4(mix(color,film,.81*water),1.);
 }
`;function Vu(a,e){const t=new V0,s=new Pe({uniforms:{...a.uniforms,tGrain:{value:a.maps["rock.nor"]}},vertexShader:Du,fragmentShader:Ru,side:ot,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1});for(const o of e.children){if(!(o instanceof vt)||!["wellstone","flagstone"].includes(o.material.name))continue;const i=new vt(o.geometry,s);i.name="汲水 · 湿痕",t.add(i)}a.water.add(t),a.figures.push((o,i)=>{i||(t.visible=!a.uniforms.uCave.value&&a.quality>0&&a.cam.position.distanceToSquared(Eu)<380)})}const Eu=y(0,12,0);function Uu(a){a.mirror.survey();const e=new To,t=new Map,s=[],o=lu(),i=h=>{if(t.has(h))return t.get(h);const f=E0+h%He*rt,d=U0+Math.floor(h/He)*rt,p=e.vertex(f,dt[h],d,dt[h]-ut[h],$h[h]);return s.push(...o(h)),t.set(h,p),p};for(let h=He+1;h<dt.length;h++){if(dt[h]<-100||h%He===0)continue;const f=h-1-He,d=h-1,p=h-He;Math.max(Math.abs(dt[h]-dt[f]),Math.abs(dt[h]-dt[d]),Math.abs(dt[h]-dt[p]))>4||Math.max(dt[h]-ut[h],dt[f]-ut[f],dt[d]-ut[d],dt[p]-ut[p])<-.42||e.quad(i(f),i(d),i(h),i(p))}const n=e.vertex(0,ml,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const f=h/48*B,d=e.vertex(1.145*k(f),ml,1.145*T(f),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(n,d-1,d)}const r={...a.uniforms,uPools:{value:o2},tNormal:{value:a.maps["gravel.nor"]}},c=new Pe({uniforms:r,defines:{CURRENT:1},vertexShader:F4,fragmentShader:P4,side:ot}),l=e.geometry();l.setAttribute("streams",st(s,4)),Zs(l,c,a.water,0).name="Jade river",ju(a),Bu(a)}function Bu(a){const e=new To,t=[],s=oe(8676);function o(c,l,h,f,d,p){const u=e.start,m=s();for(const[g,v]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,g,v),t.push(f,m,d,p);e.quad(u,u+1,u+2,u+3)}for(const[c,l]of vr.entries())for(let h=0;h<79;h++)o(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,o2[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*B,h=115+s()*158;o(T(l)*h,12+s()*38,k(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",st(t,4));const n=new Pe({uniforms:a.uniforms,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0,vertexShader:`
 uniform float uTime;
 attribute vec4 params;varying vec3 vUv;varying float strength;
 void main(){
  float a=fract(params.y+uTime*params.w);
  vec4 p=viewMatrix*vec4(position,1.);
  p.xy+=vec2((uv.x-.5)*1.45,(uv.y-.5)*(params.w<.1?.34:1.))*(a+.56)*params.x;
  p.xyz+=vec3((params.y-.35)*a,.59*a,-.05*a)*params.x;
  vUv=vec3(uv,params.y);strength=params.z*sin(3.14159*a)*smoothstep(1.,5.,-p.z);
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:Dt+`
 varying vec3 vUv;varying float strength;
 void main(){
   vec2 uv=vUv.xy;
   float f=1.-smoothstep(.09,.5,length(uv-.5));
   float a=f*strength*smoothstep(.135,.783,fbm2(uv*6.2+vUv.z*38.+uTime*.33));
   gl_FragColor=vec4(vec3(.846,.927,1.04)*(1.469*uAmbient+.108*uDirect),a);
 }`}),r=Zs(i,n,a.effects,0);r.layers.enable(yr),r.frustumCulled=!1,r.renderOrder=2}function I0(a,e,t,s,o,i=1){const n=a.frame(0,0,0,0,i),r=n.shape("hemp"),c=15,l=c+1,h=r.start,f=y(),d=y(),p=y(),u=y(),m=y();let g=0;for(let v=0;v<=s;v++){const b=v/s,x=e(b),w=e(ee(1,b+.06/s));f.subVectors(w,e(O(0,b-.06/s))).normalize(),v?g+=u.distanceTo(x):d.set(.736,-.19,.647),p.crossVectors(f,d).normalize(),d.crossVectors(p,f),u.copy(x);const z=B*g/(t*7.12);for(let S=0;S<=c;S++){const M=S/c,q=M*B,F=(q-z)*3,P=.5+.5*T(F),L=t*(.788+.305*Math.sqrt(P))*(1+.018*T(5.17*z));m.copy(x).addScaledVector(d,T(q)*L).addScaledVector(p,k(q)*L);const C=(.429+.592*P**.36)*(.927+.121*k(q-z+.43));if(n.push(r,m.x,m.y,m.z,M*B*t,g,o,C),v&&S){const R=h+(v-1)*l+S-1;r.quad(R,R+1,R+l+1,R+l)}}}}const Qi=11183514,C1=15259577,ua=12821877,Ei=2.452,Gu=.084,L4=.198,On=1.086,gl=y(Gu,12+Ei,L4);function Ou(a,e,t){const s=oe(e<0?8154:1854),o=e*1.245,i=a.frame(o,1.017,0,Q(-.019*e,.028*e,-.018*e)),n=e<0?14399634:12429200,r=(h,f,d)=>{const p=.007*k(f*6)+.011*T(f*3)+.006*k(2*f+d*.33);return h.x+=p*k(f),h.z+=p*T(f),h.y+=(.003+.019*(d===6?1:0))*k(17*f),(.68+.32*ee(1,h.y*3))*(.82+.22*T(f*4)+.18*k(f*13+.23))};i.loft([[-.338,.156],[.008,.159],[.208,.14],[.87,.135],[1.353,.132],[1.622,.146],[1.673,.128],[1.676,0]],"aged",n,t?22:10,r);for(const h of[-1,1]){const f=y(o+e*.013,1.009,.687*h),d=y(o+e*.018,2.232,.08*h);a.rod(f,d,.088,.077,"aged",J(C1,.63+.16*s()),t?11:6);const p=y(o+e*.021,2.135,.138*h);if(a.rod(p,p.clone().add(y(.004,.015,h*.061)),.033,.032,"steel",Qi,8),!t)continue;const u=f.clone().lerp(d,.072),m=f.clone().lerp(d,.126);a.rod(u,m,.095,.094,"steel",10064519,11);for(let g=0;g<4;g++){const v=s()*.65+.054,b=s()*B,x=y(T(b),.42*h*k(b),.9*k(b)),w=[v,v+.056,v+.157].map((z,S)=>f.clone().lerp(d,z).addScaledVector(x,.086-.009*z+S*.0014));a.tube(w,[7e-4,.004,1e-4],"aged",s()<.5?5850937:15850927,4)}}i.loft([[.012,.159],[.029,.171],[.117,.166],[.124,.158]],"steel",8487805,15);const c=a.frame(o+e*.022,Ei,0,Q(0,0,-A/2*e));for(const h of[-1,1])if(c.loft([[h*.113,.131],[h*.15,.155],[h*.169,.123],[h*.173,.09]],"steel",11314583,17),t)for(let f=0;f<4;f++){const d=B*(f+.5)/4;c.ball(.12*T(d),h*.167,.119*k(d),.013,.011,.013,"steel",12826017,6)}if(!t)return;for(let h=0;h<3;h++){const f=s()*.49;I0(i,d=>{const p=B*d;return y(.155*k(p),1.047+h*.026+.019*k(p+f),.179*T(p))},.014,96,11243111,0)}for(let h=0;h<31;h++){const f=B*s(),d=s()*1.63,p=.03+s()*.52,u=.139+.007*k(f*6)+.011*T(f*3)+.005*k(2*f+d),m=Array.from({length:6},(g,v)=>{const b=f+v*.018+.007*k(v*1.3),x=u+.005*k(v+1);return y(x*k(b),d-v*p/5,x*T(b))});i.tube(m,[4e-4,.003,.005,.004,.002,3e-4],"aged",h%3?7430739:16114360,4)}const l=i.frame(0,1.681,0);for(const h of[.034,.06,.091])l.ring(0,.001,0,h,h*.87,.0018,"aged",9862234,19,4)}function Wu(a,e){const t=a.frame(0,Ei,0,Q(0,0,-A/2));for(const i of[-1,1]){Ou(a,i,e);const n=t.frame(0,i*.441,0,i>0?0:Q(A,0,0));if(n.loft([[-.009,.135],[-.004,.219],[.009,.226],[.062,.226],[.078,.208],[.081,.067]],"aged",C1,e?28:12),n.loft([[.012,.225],[.017,.234],[.045,.234],[.052,.225]],"steel",8485748,e?28:12),n.loft([[.082,.09],[.095,.143],[.152,.133],[.164,.086]],"aged",13151116,15),e)for(let r=0;r<6;r++){const c=B*r/6;n.ball(.152*T(c),.085,.152*k(c),.019,.009,.019,"steel",11840932,7),n.ball(.231*T(c),.031,.231*k(c),.009,.011,.009,"steel",11840932,6)}}if(t.loft([[-1.709,0],[-1.709,.074],[-1.69,.087],[-1.559,.089],[-1.106,.082],[-.507,.089],[.573,.091],[1.46,.097],[1.754,.091],[1.764,.084],[1.764,0]],"aged",13219222,e?17:9,(i,n,r)=>(r>0&&r<9&&(i.x+=.005*k(7*n+.3)),.911+.124*T(7*n))),t.cyl(0,0,0,.132,.896,"aged",10122066,21),e)I0(a,n=>{const r=n*21,c=r-15,l=B*(r-21),h=(c>0?.413-c*.329/6:-.412+.055*r)-.006*Math.sin(A*r),f=U(.158,L4,j(-.44,.43,c))+.003*k(2*l)+.001*k(9*l);return y(h,Ei-k(l)*f,T(l)*f)},.0274,1512,ua);else{for(let i=0;i<15;i++){const n=i>=9?.196:.158;t.ring(0,-.384+i*.055,0,n,n,.031,"hemp",J(ua,.76+.162*T(i*5)),14,5)}t.cyl(0,0,0,.157,.887,"hemp",8545346,18)}const s=a.frame(1.643,Ei,0,Q(-.419,0,0));s.beam(y(0,-.171,0),y(0,.41,0),.098,.103,"aged",C1),s.rod(y(-.063,.371,0),y(.337,.371,0),.044,.053,"aged",C1,13),s.rod(y(.046,.371,0),y(.078,.371,0),.057,.057,"steel",Qi,13),s.rod(y(.283,.371,0),y(.301,.371,0),.056,.057,"steel",Qi,13),s.rod(y(-.059,0,0),y(.071,0,0),.117,.116,"steel",7565155,12),s.rod(y(.1,.08,0),y(.1,-.138,0),.017,.014,"steel",Qi);const o=a.frame(-1.005,Ei,0,Q(1.124,0,0));o.rod(y(0,-.169,0),y(0,.345,0),.049,.066,"aged",14663053,10),o.cyl(0,.235,0,.065,.055,"steel",7697778)}const Bs=.568;function Hu(a,e){const t=a.frame(0,-On,0),s=e?15:9,o=oe(551),i=.197,n=.166,r=l=>y(-.21*T(A*l),-.216+.216*k(A*l),0),c=e?36:12;t.tube(Array.from({length:c+1},(l,h)=>r(h/c)),.0113,"steel",Qi,e?9:5);for(const l of[-1,1])t.rod(y(.169*l,-.216,0),y(.225*l,-.216,0),.022,.018,"steel",Qi,9),t.ball(.225*l,-.216,0,.008,.022,.022,"steel",6446414,8),t.box(.2*l,-.241,0,.009,.128,.042,"steel",9736587,Q(0,0,-l*.102));if(e){const l=a.frame(0,0,0);I0(l,f=>y(3e-4*k(f*13),f*(-On+.064),.0013*k(f*8)),.0204,123,11703921);const h=t.frame(0,0,0,Q(0,.413,0));h.tube([y(0,.098,0),y(0,.053,.018),y(0,.008,.024),y(0,-.02,.015),y(0,-.021,-.014),y(0,.002,-.027),y(0,.108,-.017),y(.019,.169,-.024)],.012,"hemp",ua,9),I0(h,f=>y(.023*T(f*B*3.4),.036+.059*f,.024*k(f*B*3.4)),.0083,79,9926997,0)}else a.cyl(0,-On/2,0,.021,On,"hemp",ua,6);t.cyl(0,-Bs+.016,0,.16,.021,"aged",7692363,s);for(let l=0;l<s;l++){const h=(l+.5)*B/s,f=A/s-.006,d=-.168-o()*.012,p=(F,P,L)=>y(k(h+F)*L,P,T(h+F)*L),u=p(-f,-Bs,n),m=p(f,-Bs,n),g=p(-f,d,i),v=p(f,d,i),b=J(14792066,.742+o()*.531);if(t.panel(u,m,v,g,"aged",b),!e)continue;const x=p(-f,d+.003,i-.016),w=p(f,d+.003,i-.016),z=p(-f,-Bs,n-.016),S=p(f,-Bs,n-.016);t.panel(g,v,w,x,"aged",b,void 0,.016,1.43),t.panel(x,w,S,z,"aged",b,void 0,void 0,.61),t.panel(m,S,w,v,"aged",b,void 0,void 0,.57),t.panel(z,u,g,x,"aged",b,void 0,void 0,.58),t.panel(u,z,S,m,"aged",b,void 0,void 0,.66);const M=p(-f,d,i-.004),q=p(-f,-Bs,n-.0037);t.rod(M,q,.0035,.0035,"aged",8676169,5)}for(const l of[-.504,-.278,-.199]){const h=U(n,i,(l+Bs)/(Bs-.167)),f=l>-.2?.009:.018;if(t.loft([[l-f,h-.005],[l-f,h+.005],[l-f+.003,h+.01],[l+f,h+.012],[l+f+.002,h]],"steel",10986392,e?30:14),!(!e||l>-.2))for(let d=0;d<10;d++){const p=(d+.67)*B/10;t.ball(k(p)*(h+.011),l,T(p)*(h+.011),.009,.009,.009,"steel",14862498,6)}}e&&t.cyl(0,-.441,0,.159,.012,"steel",5402731,24)}const Ia=1.877,Wr=9.81,Nu=new Ks(0,0,0,"YXZ");function C4(a,e){return e.setFromEuler(Nu.set(.014*k(2.697*a+.417)+.007*k(1.31*a),.171+.077*k(a*1.273),.021*k(2.56*a)+.014*T(.913*a)))}const wn=y(),Ya=y(),_a=y(),$u=y(),Qu=new Te;function Iu(a,e,t){const s=Math.floor(a/Ia),o=s*Ia,i=(h,f,d)=>{const p=2.387*h+.68;return d.set(.16*k(p),-On-Bs,.16*T(p)).applyQuaternion(C4(h*Ia+f,Qu)).add(gl)};function n(h){i(h,0,Ya),wn.subVectors(i(h,.002,$u),i(h,-.002,_a)).multiplyScalar(250);const f=Ya.y-ml,d=(wn.y+Math.sqrt(wn.y**2+2*Wr*f))/Wr;return _a.copy(Ya).addScaledVector(wn,d),d}const r=a-o,c=n(s);t.visible=r<c,t.visible&&(t.position.copy(Ya).addScaledVector(wn,r),t.position.y-=.5*Wr*r*r,t.scale.set(.008,.012+.017*r/c,.008),t.updateMatrixWorld(!0));const l=r>=c?r-c:Ia+r-n(s-1);e.set(_a.x,_a.z,l)}function Yu(a,e){const t=new V0;t.name="麻绳 · 木桶",t.position.copy(gl),e.add(t);function s(h){const f=new Ie,d=new Ie;Wu(f.frame(0,12,0),h),Hu(d,h),h?_u(f.frame(0,12,0)):f.ring(0,12.532,0,1.498,1.498,.04,"hemp",10323815,41,5);const p=f.finish(a,e,"辘轳"+(h?" · 近":" · 远")),u=d.finish(a,t,"提梁桶"+(h?" · 近":" · 远"));return p.visible=u.visible=!h,m=>{p.visible=u.visible=m}}const o=s(!1),i=s(!0),n=new vt(new zd(1,7,5),new Sd({color:12642547}));n.name="井水 · 落滴",n.visible=!1,e.add(n);const r=a.uniforms.uDrip.value;let c=-1,l=!1;a.figures.push((h,f)=>{const d=a.cam.position.distanceToSquared(gl)*h**2;f||(l=d<(a.quality<2?122:435)*(l?1.16:.873));const p=f?d<106:l;o(!p),i(p);const u=a.uniforms.uTime.value;u===c||d>1519||(c=u,C4(u,t.quaternion),t.updateMatrixWorld(!0),Iu(u,r,n))})}function D4(a){const e=oe(1663),t=a.shape("wellstone"),s=[12959660,12631477,13682349,12236717,11250085,13026487];function o(i,n,r,c,l,h,f=!1){const d=B/l,p=Array.from({length:l},(u,m)=>h+d*(m+.235*(e()-.5)));for(let u=0;u<l;u++){const m=p[u]+.0031,g=(u===l-1?p[0]+B:p[u+1])-.0031-m,v=r+.027*(e()-.5),b=c+(f?.045:.027)*(e()-.5),x=g*.5*(v+b),w=n+(e()-.5)*(f?.016:.029),z=J(s[Math.floor(e()*s.length)],(f?.99:.89)*(.838+e()*.38)),S=.018+e()*.015,M=.035+e()*.027,q=[[i,S+.022,.54],[i+.011,S*.45,.72],[i+.041,0,.9],[(n+i)/2,-.003,.959],[w-M,.002,1],[w-.017,S*.46,1.02],[w,S+.018,1.13],[w+.002,S+.043,1.087]],F=[],P=[[0,0],[0,1],[1,1],[1,0]],L=Array.from({length:4},()=>.023+.071*e());for(let N=0;N<4;N++){const[$,_]=P[N],[D,G]=P[(N+1)%4],I=N%2?6:4;for(let Y=0;Y<=I;Y++){const Z=Y/I,K=U(L[N],1-L[(N+1)%4],Z),X=e()<.17;F.push({u:U($,D,K),v:U(_,G,K),scrape:X?.012+.041*e():e()*.008,sag:e()*.026-.013})}}const C=F.length,R=t.start;for(let N=0;N<q.length;N++){const[$,_,D]=q[N];for(let G=0;G<C;G++){const{u:I,v:Y,scrape:Z,sag:K}=F[G],X=_+Z*(N>=4?1:.26)+.008*(e()-.5),ie=m+g*(I+(1-2*I)*X/x),se=U(v,b,Y)+(1-2*Y)*X,te=$+K*(N<6?.72:.19)+(N===5?-Z*.54:N===6?-Z*.113:0);if(a.push(t,se*k(ie),te,se*T(ie),I,Y,z,D*(.9+.186*e())*(1-ee(.439,Z*(N===4?11:3)))),!N)continue;const ne=R+(N-1)*C+G,ce=G<C-1?ne+1:ne-C+1;t.quad(ne,ce,ce+C,ne+C)}}const V=R+(q.length-1)*C,H=a.push(t,.5*(v+b)*k(m+.5*g),w+.004,.5*(v+b)*T(m+.5*g),.5,.5,z,1.02);for(let N=0;N<C;N++)t.idx.push(H,V+N,V+(N+1)%C)}}o(-.017,.372,1.045,1.533,16,.014),o(.365,.692,1.044,1.481,17,.122),o(.682,1.048,1.035,1.536,19,.078,!0),a.cyl(0,.293,0,1.36,.835,"brick",5066820,32,1.334,!1),a.cyl(0,-1.02,0,1.158,2.54,"brick",4607043,32,1.103,!1),a.cyl(0,-2.28,0,1.14,.03,"metal",869969,32)}function _u(a){for(const s of[-1,1])I0(a,o=>{const i=B*o,n=.536+s*.023+.012*T(5*i)+.019*k(3*i),r=1.498+.007*T(13*i);return y(r*k(i),n,r*T(i))},.024,713,s===1?11442290:9864294,0);const e=a.frame(-.744,.532,1.308,-.516,0);I0(e,s=>y(s*.127-.064,.058*T(6*A*s),.032*k(6*A*s)),.019,93,12032631,0),I0(e,s=>y(-.058-.224*s+.004*k(6*s),.021-.226*s,.015+.041*s),.019,34,9862750,0),I0(e,s=>y(-.019+.19*s,-.029-.204*s,.019+.034*s),.018,29,10782311,0);const t=oe(1249);for(let s=0;s<13;s++){const o=.171+.013*(t()-.5);e.tube([y(o,-.221,.05),y(o+.024*t(),-.244,.042+.02*t()),y(o+.06*t(),-.262-t()*.031,.032+.031*t())],[.003,.002,7e-4],"hemp",J(ua,.63+.73*t()),4)}}const Hr=6452585,wi=11570003,Ui=5855319,D1=12296066,Xu=9537657,Ku=.498;function Nr(a){const e=new Ct(a);return t=>e.getPoint(t)}function Zu(a){const e=oe(73465),t=Nr([y(0,6.102,0),y(0,1.23,0),y(0,.38,0),y(-.014,.134,.011),y(-.09,.044,.033),y(-.192,.032,.021),y(-.262,.033,-.047),y(-.33,.029,-.031)]);I0(a,c=>c<.781?y(0,U(6.102,.38,c/.781),0):t((2+5*(c-.781)/.219)/7),.0259,628,9728593,0);const s=c=>{const l=-1.98-c*B*3.84,h=.117+.275*c;return y(-.251+k(l)*h*1.08+.022*k(l*3),.027+.018*j(.023,.81,c)+.013*T(1.93*l)+.049*j(.27,.09,W(l%B+1.41)),.042+h*T(l)*.797+.015*k(l*5))},o=Nr([y(-.262,.033,-.047),y(-.33,.029,-.031),s(0),s(.009)]);I0(a,c=>o((1+c)/3),.0261,14,8675913,0),I0(a,s,.0261,537,8676937,0);const i=Nr([s(.992),s(1),y(-.764,.046,.115),y(-.826,.039,.316),y(-1.127,.053,.409),y(-1.199,.047,.359)]);I0(a,c=>i((1+4*c)/5),.0258,81,8610888,0);const n=i(1);for(let c=0;c<19;c++){const l=n.clone().add(y(.018*e(),(e()-.5)*.038,.046*e()-.023)),h=.121*e()-.066;a.tube([l,l.clone().add(y(-.043,.013*e(),h*.6)),y(l.x-.044-.109*e(),.026*e()+.004,l.z+h-.056)],[.0057,.0027,6e-4],"hemp",J(11834986,e()*.55+.49),4)}const r=a.frame(-1.028,.05,.381,Q(0,.348,-A*.49));for(let c=-2;c<=2;c++)r.ring(0,.009*c,0,.027,.027,.0058,"hemp",6761495,14,4);a.box(0,6.225,.016,3.13,.218,.191,"aged",D1);for(let c=-3;c<=3;c++)a.frame(.043*c,6.234,0,Q(0,0,A*.5)).ring(0,0,0,.157,.135,.024,"hemp",9007190,23,6)}function R4(a,e,t,s,o){const n=13*e(),r=[],c=[],l=e()>.73,h=.46*(e()-.5),f=.63*(e()-.5),d=J(Xu,.62+.38*e());for(let p=0;p<=10;p++){const u=p/10,m=n+11*u,g=1-u,v=y(u*h+s*(1.4*k(m)+.81*k(3*m))*(.37+g),-u*t,u*f+s*(2.36*T(m)+.54*T(m*4))*g);if(r.push(v),c.push(s*(.035+g**1.28*(.68+.64*e()))),p>1&&p<9&&e()>.53){const b=e()<.5?-1:1,x=t*(.091+e()*.19);a.tube([v,v.clone().add(y(.073*b,-.15*x,.049)),v.clone().add(y(.143*b,-x*.61,-.005)),v.clone().add(y(.14*b,-x,-.085))],[s*.44,s*.26,s*.131,.0017],"bark",d,4)}}if(a.tube(r,c,"bark",d,5),!!o){for(let p=1;p<=9;p++)if(!(p>4&&e()<.36))for(const u of[-1,1]){const m=r[p].clone().lerp(r[p-1],e()*.64),g=a.frame(m.x,m.y,m.z,Q(e()-.88,A*e(),u*(e()+.61))),v=.034+e()*.074,b=l?9524266:e()<.3?8489796:5793839;g.patch("plain",J(b,.486+e()*.38),3,6,(x,w,z)=>{z.set((x-.5)*v*Math.pow(k(A*w),.58)*(.78+.28*k(w*B*2)),-v*w,(k(A*w)*(.26-.14*W(x-.5))-.259*w*w)*v)},v,v,(x,w)=>.49+.496*w)}}}function Ju(a){const e=oe(9229);Zu(a),D4(a.frame(0,5.997,0,Q(A,0,0))),a.cyl(0,6.704,0,1.122,.05,"fire",8572401,27);for(let t=0;t<18;t++){const s=t*B/18,o=a.frame(1.346*k(s),5.047,1.346*T(s),s);if(e()<.21)continue;const i=o.frame(.021,-.067,-.103),n=k(s)<.03||T(s)>.333;i.ball(0,0,0,.225,.093,.217,"moss",10005879,8);for(let r=0;r<3;r++)R4(i.frame((e()-.5)*.354,0,(e()-.5)*.19),e,(n?.224:.079)+(n?1.249:.061)*e()**2,.011+.019*e(),n&&r<2)}}function e5(a){const e=a.frame(0,0,0,A/6);e.loft([[-.199,.114],[-.114,.135],[.146,.14],[.209,.138]],"fire",16684612,6,(s,o,i)=>.49+.57*k(i*1.046));for(const s of[-1,1])e.cyl(0,.194*s,0,.175,.067,"steel",5720117,6,.183),e.cyl(0,.219*s,0,.187,.015,"bronze",wi,6),e.cyl(0,.231*s,0,.125,.076,"bronze",Hr,6,.163);e.loft([[.199,.319],[.274,.173],[.364,.127],[.411,.045],[.432,0]],"steel",Hr,6,(s,o,i)=>(i||(s.y+=.023),.61+.423*k(i*.85))),e.cyl(0,.282,0,.167,.027,"bronze",wi,6),e.cyl(0,-.267,0,.087,.129,"bronze",7689529,8,.139),e.ball(0,-.331,0,.061,.064,.061,"bronze",wi,8);for(let s=0;s<6;s++){const o=e.frame(0,0,0,s*A/3);o.cyl(0,0,.142,.017,.398,"bronze",Ui,5),o.cyl(0,-.274,.144,.018,.135,"bronze",Hr,4,.031),o.rod(y(0,.246,.322),y(0,.354,.113),.011,.024,"bronze",wi,4),o.ball(0,.24,.308,.024,.024,.024,"bronze",wi,6);const i=o.frame(0,0,0,A/6);for(const n of[-1,1])i.box(0,.111*n,.124,.14,.012,.011,"bronze",7358499);i.box(0,-.004,.124,.062,.062,.008,"bronze",5918531,Q(0,0,A/4)),i.box(0,-.004,.131,.04,.04,.007,"bright",15377473,Q(0,0,A/4))}a.frame(0,.466,0,Q(A/2,0,0)).ring(0,0,0,.071,.071,.015,"bronze",wi,13,5);for(let s=0;s<6;s++)a.frame(0,.562+s*.068,0,Q(A/2,0,s*A/2)).ring(0,0,0,.025,.044,.0087,"steel",Ui,10,4)}function t5(a,e){const t=e;e5(a);const s=t<0?2.24:2.75;a.box(0,.966,.52,.174,.146,1.237,"aged",D1),a.cyl(0,.96,-.014,.087,.251,"steel",Ui,9),a.beam(y(0,.78,.26),y(0,.182,.843),.111,.133,"aged",D1);const o=a.frame(0,.032,.874);o.loft([[-s,.137],[-.246,.128],[.989,.152],[1.332,.167],[1.411,.132],[1.422,.001]],"aged",D1,11,(i,n,r)=>.49+.36*k(2*n+3)**2+.07*r);for(let i=0;i<4;i++)o.cyl(0,.907+i*.041,0,.182,.036,"hemp",9334857,11);o.cyl(0,1.31,0,.176,.118,"steel",Ui,12);for(let i=0;i<7;i++)o.cyl(0,-.238-.046*i,0,.139,.042,"hemp",8611654,12);a.box(0,.964,.108,.188,.163,.056,"steel",Ui),a.box(0,.964,.66,.197,.167,.067,"steel",Ui),t<0&&a.beam(y(.813,-1.411,.861),y(0,.705,.82),.146,.136,"aged",9009506)}function I2(a,e,t){const s=e;for(let o=0;o<8;o++){const i=a.frame(0,0,0,2.47*o),n=(.427+.336*t())*s,r=.698+t()*.588,c=l=>y(.026*k(l*4),l*n*(r-.855*l),l**1.32*n);i.tube([c(0),c(.25),c(.5),c(.76),c(1)],[.006,.005,.0037,.0029,.001],"plain",6911556,3);for(const l of[-1,1])for(let h=1;h<9;h++){const f=(h+.54+.14*l)*.105,d=(.431-.324*f)*n,p=c(f),m=c(f+.141).clone().add(y(d*l,.032,.044)),g=J(h<4?5992760:6782534,.43+.41*f),v=c(f+.069);i.panel(p,m,m.clone().add(y(-.029*l,.005,.021)),v,"plain",g)}}}function s5(a,e){const t=oe(104568);Ju(a.frame(0,Ku,8.07));for(const[i,n,r]of[[-2.36,1.677,9.478],[2.577,2.796,8.916]])t5(a.frame(i,n,r,i>0?.123:-.306),i<0?-1:1),e.disk(i,r+.85,.248,n-2.16,3.49);for(let i=0;i<51;i++){const n=t()*10-5,r=.497+t()*1.17,c=10.974+t()*.73,l=.395+t()**1.19*(1.15+1.85*W(n))+.168*k(1.75*n),h=t()*.746,f=a.frame(n,l,c,Q(t()*.16,.783+t()*.47,t()*.24-.15));if(f.loft([[-r*.93,r*.18],[-r*.486,r*.803,r*.66],[0,r*.82,r*.866],[r*.433,r*.561,r*.781,h*.47],[r*.62,r*.265,r*.574,h*.63],[r*.651,0,0,h*.67]],"karst",J(10003123,.56+t()*.5),7,(d,p,u)=>(d.y+=.056*k(3*p+u),.21+.185*u)),l<2.55&&e.disk(n,c,.756*r,-.5,l+.48*r+.5),t()<.33){const d=f.point(0,.552*r,-.38*r);I2(a.frame(d.x,d.y,d.z),.73,t)}}for(let i=0;i<45;i++){const n=t()*9.46-4.73,r=5.97+t()*.533,c=a.frame(n,r,10.904-.58*t());R4(c,t,.84+t()**1.41*4.45,.066+t()*.123,i%3!==1)}const s=a.frame(2.364,e.floor(2.364,7.85)-.022,7.85,.173);ui(s,0,0,0,.352,.624,!0),e.disk(2.364,7.85,.356,s.at.y,.625);const o=a.frame(2.64,e.floor(2.64,6.76)-.055,6.76,-.443);un(o,0,0,0,.82,.739,.64),e.box(2.64,6.76,o.at.y,.846,.683,.752,-.443);for(const i of[-1,1])for(let n=0;n<17;n++){const r=i*(2.74+t()**.866*1.55),c=.11+t()*10.45;r<0&&W(c-5.4)<1.36&&r>-3.68||I2(a.frame(r,e.floor(r,c)-.08,c),.41+t()*.68,t)}}function Y2(a,e,t,s,o,i,n,r=!1){const c=o>1.5?5:2,l=a.frame(e,t,s,Q(r?A:0,n()*B,0)),h=i*.711,f=J(n()>.57?11313545:10921629,.652+.51*n());for(let d=0;d<c;d++){const p=d?k(d*2.367):0,u=l.frame(p*h,0,d?T(d*2.367)*.39*h:0),m=d?(n()*.693+.238)*o:o,g=h*(d?.27+.31*n():1),v=n()*.406-.221,b=n()*B;u.loft([[-m,.004],[-m*.918,g*.119,g*.128],[-m*.57,g*.437,g*.511,g*v],[-.241*m,g*.571,g*.842,g*v],[0,g*.811],[.88,g*1.619,g*1.188]],"flowstone",f,d?5:11,(x,w,z)=>{const S=1+.154*k(4*w+b+z*.059)+.095*k(3*w+z*.77+b);return x.x*=S,x.z*=S,x.y+=.087*ee(m,1)*k(b+z*2+w)*(z*.28),(.739+.338*S*S)*(1-z*.137)})}}function o5(a,e,t,s,o,i){const n=a.frame(e,t-.078,s,B*i()),r=i()<.63;for(let c=0;c<13;c++){const l=i()*.487,h=i()**1.63*o*(1.27-l)+.078,f=c*2.398,d=n.frame(T(f)*l,.009,k(f)*l,Q(k(f)*l*1.89,.12*i(),-T(f)*l*1.83)),p=J(r?5353402:3573181,i()*.77+.302),u=.023+h*(.073+.137*i()),m=.122+.141*i(),g=.46*i(),v=y(g*u,h,-.27*u),b=(x,w)=>y(u*k(x)*(1.133-.231*w),w*h*(1-m+.077*k(x*2+.31)),u*T(x)*(.914-.116*w));for(let x=0;x<6;x++){const w=x*A/3,z=w+A/3,S=b(w,1),M=b(z,1);d.panel(b(w,-.109),b(z,-.109),M,S,"geode",p,u,h,.421+.357*i()),d.panel(S,M,v,v.clone().lerp(S,.001),"geode",p,u,u,.74+.856*i())}}}function i5(a,e,t){const s=oe(9083),o=[],i=[];for(let l=0;l<436;l++){const h=l<143,f=l<40,d=s()*B,p=f?1.05+s()*.42:2.45*Math.sqrt(s()),u=h?k(d)*p:12*(s()-.5),m=h?8.07+T(d)*p:s()*48-53.3,g=t.floor(u,m),v=s(),b=s();o.push(u,f?g+.016:g+.293+s()*4.73,m),i.push(v,b,f?1:0,h?1:0),f&&(o.push(u,g+.017,m),i.push(v,b,2,1))}const n=new t0;n.setAttribute("position",new l0(o,3)),n.setAttribute("seed",new l0(i,4));const r=new Pe({name:"石隙 · 凝露",uniforms:a.uniforms,transparent:!0,blending:Ah,depthWrite:!1,vertexShader:`
    uniform vec2 uScreen;
    uniform float uTime;
    attribute vec4 seed;
    varying vec4 info;
    void main(){
       vec3 p=position;
       float age=mod(uTime+9.34*seed.x,2.689+seed.y*3.715);
       float h=4.732+.438*seed.y;
       float time=sqrt(h*.204);
       float size=.033;
       float energy=0.;
       if(seed.z>1.5){
          float t=(age-time)*3.96;
          energy=step(.0,t)*(1.-smoothstep(.0,1.,t));
          size=.043+.174*clamp(t,0.,1.);
       }else if(seed.z>.5){
          p.y+=h-4.904*age*age;
          energy=smoothstep(.0,.16,age)*(1.-step(time,age));
          size=.046+.016*seed.y;
       }else{
          float t=uTime*.341+seed.y*77.;
          p+=vec3(.361*sin(t),.419*sin(t*.679+seed.x*4.),.271*cos(t));
          float lamp=.274+.27*sin(2.5*t+7.1*seed.x);
          energy=lamp*lamp+.062;
          size=.016+.015*seed.y;
       }
       vec4 view=modelViewMatrix*vec4(p,1.);
       float dist=max(.3,-view.z);
       float energyAtEye=energy*smoothstep(.53,1.1,dist)*(1.-smoothstep(6.,18.,dist));
       gl_PointSize=clamp(.5*size*uScreen.y*projectionMatrix[1][1]/dist,1.,59.);
       gl_Position=energyAtEye<.001?vec4(-2.,-2.,-2.,1.):projectionMatrix*view;
       info=vec4(energyAtEye,seed.z,seed.w,seed.y);
    }`,fragmentShader:`
    varying vec4 info;
    void main(){
       vec2 p=2.*gl_PointCoord-1.;
       vec3 color=mix(vec3(.157,.896,.885),vec3(.623,.862,1.),info.z);
       float k;
       if(info.y>1.5){
          float d=abs(length(p*vec2(1.,3.18))-.82);
          k=.215*(1.-smoothstep(.01,.144,d));
       }else if(info.y>.5){
          float r=length(p*vec2(6.83,1.));
          k=.704*(1.-smoothstep(.015,.963,r));
       }else{
          float d=dot(p,p);
          k=(.52*exp(-d*5.)+.99*exp(-d*26.))*(1.-smoothstep(.71,.98,d));
       }
       gl_FragColor=vec4(color,info.x*k);
    }`}),c=new Ph(n,r);c.name="井下 · 浮尘与檐滴",c.renderOrder=8,e.add(c)}const _2=(a,e)=>-.33+j(-37,7,e)*.18,Gs=a=>2.7*k((a-4)*.215)*j(2,-8,a)*j(-45,-24,a),X2=a=>Math.exp(-a*a),Yo=a=>5.76+X2((a+44)/10)*8+X2((a+19)/8)*5+1.2*k(.38*a),vl=(a,e)=>W(a-Gs(e));function J0(a,e){const t=vl(a,e),s=Yo(e),o=Ut(a*.26,e*.27)*.57+je(a*.94,e*.97)*.057,i=1-j(1.9,4.91,t);let n=o+.52-j(-.35,-14.4,e)*.43-.12*j(-26,-40,e);const r=W(a-(k(e*.189)*2.4+2.81)),c=j(-56,-43,e)*j(4,-4,e),l=1-j(5.5,9.6,ae(a,e+45.88)),h=1-j(2.76,6.36,ae(a,e-6.31)),f=1-j(2.13,4.1,ae(a-9,e+20.41));n-=c*(1-j(.3,3.17,r))*1.2,n-=j(-24,-39,e)*(1-l)*1.34,n=U(n,.044+je(.4*a,.44*e)*.058,i*.58),n=U(n,.064+.11*Ut(.28*a,.28*e),l),n=U(n,.086,f),n=U(n,.498,h);const d=U(n,O(n,.016),1-j(1.87,3.3,t)),p=j(.76,1.16,t/s);return d+(1.22+je(a,e))*p+j(10,15,e)*3.25+j(-54,-60,e)*3.31}function n5(a,e,t){const s=new t2;s.floor=J0,s.water=_2,s.limit=(u,m)=>m>-55.68&&m<10.87&&vl(u,m)<Yo(m)-.95,s.terrain=(u,m)=>s.limit(u,m)?J0(u,m):19;const o=oe(790772),i=new Ie(0),n=new Ie(0),r=new Ie(0),c=new To,l=120,h=264;i.patch("shoal",12436670,l,h,(u,m,g)=>{const v=U(-19,19,u),b=U(-61,14,m);g.set(v,J0(v,b),b)},38,75,(u,m)=>.72+.28*je(u*24,m*50),!0);for(let u=0;u<=h;u++)for(let m=0;m<=l;m++){const g=U(-19,19,m/l),v=U(-61,14,u/h),b=_2(g,v),x=c.vertex(g,b,v,O(0,b-J0(g,v)),1);u&&m&&c.quad(x-l-2,x-1,x,x-l-1)}Zs(c.geometry(),new Pe({vertexShader:F4,fragmentShader:P4,uniforms:{...a.uniforms,uPools:{value:o2},tNormal:{value:a.maps["gravel.nor"]}},side:ot}),t,0),i.patch("karst",10988996,74,177,(u,m,g)=>{const v=.02+u*A,b=U(-62,14,m),x=Ut(k(v)*6+T(v)*3,b*.23)*1.2+je(v*8,b*1.6)*.49,w=Yo(b)+.64+x;g.set(Gs(b)+w*T(v),-3+(w*.71+4.7+x)*k(v),b)},37,76,(u,m)=>.53+.35*je(u*28,m*31));for(const u of[-59,13])i.box(0,3.35,u,39,16,4,"karst",7567752);const f=Array.from({length:4},(u,m)=>du(m+384,2)),d=Array.from({length:4},()=>[]),p=(u,m,g,v,b,x)=>d[fe(o()*4)].push(new Tt().compose(y(u,m,g),Q(.21*o(),o()*B,.316*(o()-.5)),y(v,b,x)));for(let u=0;u<485;u++){const m=o()*69-56.91,g=o()>.5?1:-1,v=Yo(m),b=Gs(m)+g*(v+.35+o()),x=.41+o()**2*5.1,w=.44+o()*1.77;p(b,J0(b,m)-.5+x*.54,m,w,x,w*(1+o()))}for(let u=0;u<634;u++){const m=o()*69-57.3,g=Gs(m)+(o()-.5)*2*Yo(m),v=o()*.57+.051,b=J0(g,m);vl(g,m)<2.9||ae(g-8.9,m+20.3)<1.89||ae(g,m+45)<6||p(g,b-.03,m,v,v*(.29+o()*.55),v*.9)}for(const[u,m]of d.entries()){const g=new Fs(f[u],gr(a,"karst"),m.length);m.forEach((v,b)=>{g.setMatrixAt(b,v),s.sight.add(f[u],v)}),e.add(g)}for(let u=0;u<450;u++){const m=U(-54,10,o()),g=Yo(m),v=o()-.5,b=Gs(m)+v*g*1.48,x=-2+(g*.71+4.9)*Ze(1-v*v*1.83);if(ae(b,m-8)<1.41)continue;const w=.21+o()**2*3.72,S=W(v)>.234?w:ee(w,x-J0(b,m)-3.23);S>.237&&Y2(i,b,x,m,S,.238+o()*.598,o),o()<.095&&W(v)>.37&&Y2(i,b,J0(b,m)-.051,m,w*.649,.243+o()*.37,o,!0)}for(let u=0;u<41;u++){const m=o()*61-54,g=u%2?1:-1,v=Gs(m)+g*Yo(m)*(.688+o()*.139),b=J0(v,m);o5(n,v,b,m,u%4===1?1.542:.836,o)}for(const[u,m,g]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const v=r.frame(Gs(u),J0(Gs(u),u)-.32,u);yu(v,s,m,g,u)}for(let u=0;u<35;u++){const m=-5-u*.779,g=Gs(m),v=J0(g,m),b=.21*k(m*.25),x=r.frame(g,v-.121,m,b);for(const w of[-1,1]){if(o()<.18)continue;const z=.063*o(),S=x.point(w*.62,.158,0);x.box(w*.62,-.012,0,1.196,.349,.72,"slab",J(9869448,.74+o()*.65),Q(.025*o(),z,w*o()*.039)),s.tread(S.x,S.z,S.y,1.196,.72,b+z)}}return s.finish=(u,m)=>{const g=s.support(u,m);return ae(u,m+50.96)<2.406?O(g,.142):ae(u+2.3,m-5.4)<1.106?O(g,.551):g},s5(r,s),i5(a,e,s),ku(r,s),i.finish(a,e,"暗河 · 钟乳石"),n.finish(a,e,"水晶"),r.finish(a,e,"井下遗迹"),s}const a5=[[1,.107,.319],[.416,.103,.761],[.973,.884,.756],[1,.472,.051]];class r5{cells=new Float32Array(He*He*4);mark(e,t,s,o,i=-1){const n=(e-E0)/rt,r=(t-U0)/rt,c=s/rt,l=this.cells,h=1/(c*c),f=a5[i],d=O(0,Math.ceil(n-c)),p=ee(He-1,fe(n+c)),u=O(0,Math.ceil(r-c)),m=ee(He-1,fe(r+c));for(let g=u;g<=m;g++)for(let v=d;v<=p;v++){const b=1-((n-v)**2+(r-g)**2)*h;if(b<=0)continue;const x=b*b*o,w=(v+g*He)*4;f?(l[w]+=x*f[0],l[w+1]+=x*f[1],l[w+2]+=x*f[2]):l[w+3]=1-(1-l[w+3])*(1-x)}}vertex(e,t){const s=this.cells,o=e*4,i=1/(.882+s[o]*.695+s[o+1]*.428+s[o+2]*.584);t.push(s[o]*i,s[o+1]*i,s[o+2]*i,s[o+3])}}function V4(a,e,t,s,o){const i=e.frame(0,0,0,0,0),n=s/2,r=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const f of[-1,1]){e.box(0,f*r,.046,s+.078,.048,.097,"dark",13940888),e.box(f*n,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,f*(r-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(f*(n-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const d of[-1,1]){const p=i.frame(f*(n-.027),d*(r-.026),.091);p.box(0,0,0,.104,.106,.022,"steel",7889473),p.box(-f*.064,0,-.004,.176,.055,.021,"steel",9795400),p.box(0,-d*.044,-.004,.064,.127,.021,"steel",10323539);for(const u of[0,.112])p.ball(-f*u,0,.012,.014,.014,.011,"glint",k0,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!a.maps[c]){const f=document.createElement("canvas");f.width=1440,f.height=Math.round(1440*o/s);const d=f.getContext("2d"),p=f.width,u=f.height,m=new Md(f);m.colorSpace=Hl,m.anisotropy=8;const g=()=>{d.globalCompositeOperation="source-over",d.fillStyle="#2b2116",d.fillRect(0,0,p,u),d.save(),d.globalAlpha=.49,d.translate(0,u),d.rotate(-A/2),d.drawImage(a.maps.wood.image,0,0,u,p),d.restore();const v=oe(772319),b=d.createLinearGradient(0,0,0,u);b.addColorStop(0,"#ffd985"),b.addColorStop(.33,"#c39a62"),b.addColorStop(.55,"#ffdd99"),b.addColorStop(1,"#a77942"),d.textBaseline="middle",d.textAlign="center";const x=p*.82/t.length;d.font=Math.min(x*.98,u*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[w,z]of[...t].entries()){const S=.09*p+(w+.5)*x,M=u*(.52+.024*v());d.lineWidth=10,d.strokeStyle="#241507",d.strokeText(z,S+2,M+3),d.fillStyle=b,d.fillText(z,S,M)}d.lineWidth=3.1,d.strokeStyle="#c59c5a";for(const w of[-1,1])d.save(),d.translate(w>0?p*.937:p*.063,u*.5),d.rotate(A/4),d.strokeRect(-u*.044,-u*.044,u*.088,u*.088),d.fillRect(-u*.018,-u*.018,u*.036,u*.036),d.restore();for(let w=0;w<25639;w++)d.fillStyle=v()<.56?"#170c0644":"#c7974d1d",d.fillRect(v()*p,v()*u,v()**4*14+.5,v()*2);m.needsUpdate=!0};g(),document.fonts.load("176px Shan",t).then(g).catch(()=>{}),a.maps[c]=m,a.maps[c+".nor"]=a.maps["wood.nor"],Kc[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=n-.022,h=r-.021;i.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const Xa=Mo.find(a=>a.type===3),xr=new Ie().frame(Xa.x,Xa.y,Xa.z,Xa.rot).frame(2.47,0,4.02,.24),E4=Q(.081),C0=xr.point(.016,1.1295,0),K2=xr.point(-.232,1.114,0),oi=xr.point(-.671,1.131,.367),c5=y(0,-.151,-.362).applyQuaternion(E4).add(a0),J1=xr.point(1.016,1.1295,0).sub(C0).normalize();function l5(a,e){const t=new Ie;t.box(0,-.0145,0,.546,.029,.085,"light",16682293);const s=t.finish(a,e,"炉边 · 红铁");return s.position.copy(C0),s.rotation.y=Math.atan2(-J1.z,J1.x),s}function h5(a){const e=new Ie,t=e.frame(a0.x,a0.y,a0.z,E4),s=5392705,o=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let n=0;n<11;n++){const r=-.139+n*.026;t.rod(y(0,0,r),y(0,0,r+.025),.0215,.0201,"dark",J(14067325,1+.13*T(n*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(a.r,a.b.handR,"林家锻锤")}function f5(a){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const i of[1,-1]){const n=(r,c,l)=>e.clone().addScaledVector(t,r).addScaledVector(s,i*c).add(y(0,i*l,0));a.tube([n(0,0,.017),n(.095,.009,.027),n(.17,0,.015),n(.225,0,.005),n(.41,-.026,0),n(.83,-.017,0),n(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);a.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const Fo=()=>y(),mn=()=>new Te,Vo=Fo(),$r=Fo(),er=Fo(),Qr=Fo(),tr=Fo(),kn=Fo(),Z2=Fo(),Ir=Fo(),Ka=mn(),Yr=mn(),J2=mn(),e3=mn(),_r=mn(),t3=mn();function ma(a,e,t,s,o,i){const n=a.b,r=e?n.upperR:n.upperL,c=e?n.foreR:n.foreL,l=e?n.handR:n.handL,h=e?1:-1;e3.copy(n.hip.quaternion).multiply(n.body.quaternion),t3.copy(e3).invert(),$r.copy(t).sub(n.hip.position).applyQuaternion(_r.copy(n.hip.quaternion).invert()).sub(n.body.position).applyQuaternion(_r.copy(n.body.quaternion).invert()).sub(r.position);const f=c.position.length(),d=l.position.length(),p=E($r.length(),.071,f+d-1e-5);kn.copy($r).normalize(),Qr.set(h*(.84-i*.43),-.81+i*.31,.99-i*.6),Z2.copy(Qr).addScaledVector(kn,-kn.dot(Qr)).normalize();const u=(p*p+f*f-d*d)/(2*p);Ir.copy(kn).multiplyScalar(u).addScaledVector(Z2,Ze(O(0,f*f-u*u))),er.copy(kn).multiplyScalar(p).sub(Ir),Ka.setFromUnitVectors(tr.copy(c.position).normalize(),Ir.normalize()),Yr.setFromUnitVectors(tr.copy(l.position).normalize(),er.normalize().applyQuaternion(_r.copy(Ka).invert())),J2.copy(Ka).multiply(Yr).invert().multiply(t3).multiply(s),r.quaternion.slerp(Ka,o),c.quaternion.slerp(Yr,o),l.quaternion.slerp(J2,o)}const Ii=.48;function U4(a){const e=E((a-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-j(0,.214,a))+t*(1-.62*j(.523,1,a))}function B4(a){const e=a.phase,t=a.workWeight,s=U4(e),o=E((e-.283)/(Ii-.283)),i=.091*k(A*E((e-.48)/.117)),n=.49*(1-j(0,.247,e)),r=1-o*o+i+j(.563,1,e)*.51-n,c=.101*k(A*r),l=a.b;a.model.updateWorldMatrix(!0,!1);const h=Q(r*1.343-.081,.032*s-.135*r,c),f=a.model.worldToLocal(C0.clone());Vo.copy(f).sub(tr.copy(c5).applyQuaternion(Q(-.081,.032*s)));const d=er.set(.283,1.685,-.327);Vo.lerp(d,r),Vo.z-=.162*k(A*r),Vo.x+=.041*k(A*r),ma(a,!0,Vo,h,t,r);const p=Math.atan2(oi.x-K2.x,oi.z-K2.z)+a.yaw,u=Q(-.031,p,.13);Vo.copy(a.model.worldToLocal(er.copy(oi))).sub(tr.copy(ha).applyQuaternion(u)),ma(a,!1,Vo,u,t,0);const m=a.mat.uniforms;m.uGrasp.value.set(.994,U(.18,.917,t)),m.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),m.uFocus.value.set(.0044*t,-.008*t)}const d5=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,p5=`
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
}`;function u5(a,e){if(!a.effects)return;const t=oe(216),s=new Ol(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=fn,s.format=qa,s.minFilter=s.magFilter=qo,s.needsUpdate=!0;const o=new vt(new jd(1.62,.752,.7),new Pe({vertexShader:d5,fragmentShader:p5,uniforms:{plume:{value:s},uTime:a.uniforms.uTime,uQuality:a.uniforms.uQuality,uCave:a.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,a.effects.add(o)}const m5=3880497,is=13019778,ga=15983805;function Ns(a,e,t,s,o=.019,i=7762024){a.rod(y(e,t,s-.017),y(e,t,s+.009),o*1.26,o,"steel",i,7)}function s3(a,e,t=.8){for(const s of[-1,1]){const o=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];a.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}Ns(a,0,0,.018,.017,k0)}function o3(a,e){a.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),a.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])a.box(t*.097,0,0,.022,.079,.073,"glint",7829624);Ns(a,0,0,.036,.012,8415299)}function g5(a){const e=a.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",is);e.box(0,.74,0,1.31,.072,.711,"wood",ga),e.box(0,.647,.26,1.106,.111,.048,"aged",is);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(y(-.162,.099,.02+o*.008),y(.151,.099,.034+o*.008),.005,.003,"wood",ga,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}ri(e,0,.78,-.146,.319)}function i3(a,e,t,s,o){const i=a.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",ga,16),i.cyl(0,.419,0,.201,.043,"timber",is,14);for(let n=0;n<3;n++){const r=n*B/3,c=(l,h)=>y(l*T(r),h,l*k(r));i.rod(c(.214,0),c(.14,.461),.028,.032,"aged",ga,7),i.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",is,6)}}function Xr(a,e,t,s,o,i){const n=oe(4321+Math.round(10381*e)),r=a.frame(e,t,s);r.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*k(l*6),.74+.23*T(l*19)));for(let c=0;c<17;c++){const l=c*B/17;r.rod(y(T(l)*o*.797,0,k(l)*o*.797),y(T(l)*o,i,k(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);r.ring(0,i*c,0,l,l,.014,"fiber",10384964,20,4)}r.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=n()*B,h=Math.sqrt(n())*o*.829,f=o*(.194+n()*.132);r.box(h*k(l),i+.09-.19*h/o+.092*n(),h*T(l),f,f*.72,f*.93,"coal",J(6773850,.46+.85*n()),Q(n(),n()*3.14,n()))}}function v5(a){const e=a.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])Ns(t,s*.562,.25+.153*o,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",m5),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",X0),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function b5(a,e){const t=a.frame(3.14,.16,.46),s=oe(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const n=i*A/o+.003,r=(i+1)*A/o-.003,c=1.537+.044*s(),l=(m,g,v)=>y(g*T(m),1.019+k(m)*g*.847,v),h=.797,f=1.19+.071*s(),d=J(13149059,.62+s()*.51),p=[l(n,h,c),l(n,f,c),l(r,f,c),l(r,h,c)],u=p.map(m=>y(m.x,m.y,.75));t.panel(p[0],p[1],p[2],p[3],"soot",d);for(let m=0;m<4;m++){const g=(m+1)%4;t.panel(p[g],p[m],u[m],u[g],"soot",J(d,m===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let n=0;n<18;n++){const r=(n-8.5)*.092+(s()-.5)*.044,c=1.06+.139*i+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*W(r)),f=h>.61?16745735:h>.443?15813131:6819840;i<3&&t.ball(r,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",f,5),(i>1||s()>.49)&&t.box(r,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",J(8877162,.27+.85*s()),Q(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)Ns(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",X0),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",X0);for(let n=0;n<3;n++)t.box(i*(1.036+.021*s()),.154+.294*n,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const n=1.49-.018*i,r=2.38+i*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const f=n/3-.011,d=(h-1)*n/3,p=i<4?"soot":"slab",u=J(13088670,.71+s()*.46);t.box(d,r,-.413+(n*.45+s()*.04)*l,f,.297,.219,p,u,Q((s()-.5)*.043,0,(s()-.5)*.047)),t.box((n*.43+s()*.033)*l,r,-.413+d*.76,.179,.293,f*.76,p,J(u,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),u5(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function y5(a,e){const t=a.frame(0,0,-2.51),s=oe(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",is),t.box(l,.296,0,.211,.31,.254,"soot",S4),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",is);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),f=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,f,1.484,.149,"dark",7552555);for(const d of[-1,1])h.box(0,1.83+d*.764,.091,f+.16,.079,.114,"aged",ga),h.box(d*f*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let d=-4;d<=4;d++){const p=h.frame(d*f*.094,0,.138,Q(0,0,(s()-.5)*.097));s()>.42?s3(p.frame(0,1.89,0,Q(0,0,A+(s()-.5)*.06)),.69+.42*s()):o3(p.frame(0,2.194,.037,Q(0,0,A)),.59+s()*.463)}h.box(0,2.187,.104,f+.01,.053,.131,"timber")}}const o=a.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",is),o.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",is);for(const h of[2.38,2.57,2.92])Ns(o,l,h,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const i=a.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",is);for(const l of[.187,1.113,2.797,2.98])i.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])i.box(l,1.62,.086,.137,3.028,.173,"aged",is);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;i.box(h,1.83,.203,.089,1.263,.076,"aged",J(is,.74+s()*.273)),Ns(i,h,2.31,.25,.007)}const n=i.frame(.071,2.489,.215,Q(-.157,0,.012));n.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),n.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)n.box(l*.966,-.107,.121,.077,.333,.031,"steel",X0),Ns(n,l*.966,-.048,.143,.014);for(const l of[-1,1])a.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const r=a.frame(-2.86,1.15,1.18);s3(r.frame(-1.379,.041,.14,Q(A*.48,.537,-.17)),.732),o3(r.frame(1.143,.046,.223,Q(A*.5,1.976,0)),.501);for(let l=0;l<4;l++)r.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",J(6648450,.74+.113*l),Q(0,-.16+.052*l,0));for(const l of[-1,1])r.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),Ns(r,l*.722,.711,-.29,.013);Xr(a,-4.82,.156,1.73,.316,.551),Xr(a,-3.272,.139,2.912,.294,.594),Xr(a,-4.038,.139,2.858,.24,.487),un(a,-.39,.147,-1.117,.812,.718,.671),v5(a),g5(a),i3(a,-1.435,.147,2.48,.48),i3(a,1.307,.143,-.334,-.32);const c=a.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),f=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+f,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+f,-.673),y(h*.5,f+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])a.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])a.box(.765*l,2.926,3.216,.064,.579,.055,"steel",X0),Ns(a,.765*l,3.06,3.25,.024);V4(e,a.frame(0,2.815,3.337,Q(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function sr(a,e,t,s,o,i=1,n=.22){const r=oe(Math.round(e*3881+t*73)),c=Math.round(e/(i?.218:.289)),l=Math.ceil(t*1.7),h=e/2,f=(u,m,g)=>{const v=Math.pow(W(u),4.3),b=(h-n*h*m*m)*u,x=g*t*.5*(1-m),w=o*(.47*m+.53*m*m)+v*(.22+.44*(1-m)**3)*Math.min(e*.153,1.19);return y(b,s+w,x)},d=(u,m,g)=>f(u,m,g);for(const u of[1,-1]){a.frame(0,0,0,0).patch("roof",14409439,c,l,(w,z,S)=>S.copy(d(w*2-1,z,u)),e,t*.63,(w,z)=>.69+z*.14,u<0);const g=(w,z)=>d(w*2-1,z,u);a.patch("dark",16765872,20,6,(w,z,S)=>{S.copy(g(w,z)),S.y-=.115},e,t*.63,void 0,u>0);const v=[],b=[];for(let w=0;w<=c;w++){const z=w/c*2-1;v.push(d(z,0,u).add(y(0,-.125,0))),b.push(d(z,0,u).add(y(0,-.045,u*.027)))}a.tube(v,.099,"timber",14860695,6),a.tube(b,.073,"slab",5660778,6);const x=a.frame(0,0,0,0,0);for(let w=0;w<=c;w++){const z=w/c*2-1,S=w===0||w===c,M=S?.115:.061,q=J(S?7040623:6316645,.71+.55*r()),F=[],P=i?12:6,L=r()-.5;for(let R=0;R<=P;R++)F.push(d(z,R/P,u).add(y(.008*k(L*5+R*2),M*(.34+.199*L),.014*L)));const C=F[0].clone().add(y(.012*L,.007,u*(.141+.057*L)));if(F.unshift(C),x.tube(F,F.map((R,V)=>M*(V===0?1.12:V%2?.937:1.045)),S?"slab":"cap",q,i?7:5),i){const R=C.clone().add(y(0,0,u*.035));x.rod(C,R,M*1.14,M*1.17,"cap",q,9),x.rod(R,R.clone().add(y(0,0,u*.008)),M*.86,M*.86,"plain",J(4144957,.67+.46*r()),8);const V=R.clone().add(y(0,0,u*.016));if(x.rod(R,V,M*.374,M*.339,"cap",9602677,6),w>0){const H=d(z-1/c,0,u),N=[];for(let $=0;$<=4;$++){const _=A*$/4;N.push(H.clone().add(y(-.087*T(_),.008-.044*k(_),u*(.125+.03*L))))}x.tube(N,.014,"cap",J(7565676,.91+r()*.27),4)}}if(w%2===0){const R=d(z,0,u).add(y(0,-.191,-u*.038)),V=d(z,.46,u).add(y(0,-.192,0));x.rod(R,V,.057,.066,"wood",16041620,6)}}for(const w of[-1,1]){const z=[d(w,.28,u),d(w,.11,u),d(w,0,u),d(w,0,u).add(y(.096*w,.16,u*.14))];a.tube(z,[.117,.135,.15,.028],"slab",5858160,8),a.tube(z.map(S=>S.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const u=a.frame(0,0,0,0,0);for(const m of[-1,1]){const g=[];for(let v=0;v<=c;v+=2){const b=d(v/c*2-1,.028,m);g.push(b.clone().add(y(0,-.233,0)));const x=b.clone().add(y(0,-.21,-m*.26)),w=b.clone().add(y(0,-.217,m*.108));u.rod(x,w,.058,.063,"aged",16637370,6),u.rod(w,w.clone().add(y(0,0,.019*m)),.05,.05,"timber",12031593,6)}u.tube(g,.045,"aged",16237464,5)}}const p=[];for(let u=0;u<=22;u++)p.push(d(u/11-1,1,1).add(y(0,.092,0)));a.tube(p,.143,"slab",4805726,8),a.tube(p.map(u=>u.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const u of[-1,1]){const m=d(u,1,1);a.tube([m.clone().add(y(-.33*u,.099,0)),m.clone().add(y(0,.14,0)),m.clone().add(y(.25*u,.38,0)),m.clone().add(y(.3*u,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function Za(a,e,t,s,o,i,n,r){const c=a.frame(e,t,s);c.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),c.box(0,0,.085,o,i,.033,n?"paper":"plain",n?14258253:4536878);const l=r===0?16768951:14394226;for(const d of[-1,1])c.box(0,d*i*.5,.13,o+.27,.084,.15,"wood",l),c.box(d*o*.5,0,.12,.092,i,.126,"timber",l);const h=c.frame(0,0,0,0,0),f=Math.max(4,2*Math.round(o/.38));for(let d=1;d<f;d++){const p=o*(d/f-.5);h.box(p,0,.133,d===f/2?.068:.032,i,.051,"wood",l)}for(const d of[-.35,-.22,.22,.35])h.box(0,i*d,.128,o,.029,.05,"wood",l);if(r===1&&o>1.2)for(const d of[-1,1])h.box(d*o*.24,0,.146,.33,.33,.018,"timber",16242859,Q(0,0,A*.25))}function x5(a,e,t,s){a.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const n=a.frame(i*.81,e,t+.09,0);n.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),n.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let r=1;r<=4;r++)n.box(-i*(.13+.107*r),1.74,.1,.045,.84,.065,"wood",o);for(const r of[.2,1.21,2.28])n.box(-i*.398,r,.077,.812,.1,.079,"wood",o);n.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),n.cyl(-i*.62,1.13,.16,.058,.08,"bronze",k0),n.frame(-i*.62,1.078,.185,Q(A/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",k0,10,4),a.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}a.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),a.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function i2(a,e,t,s,o){const i=a.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(y(0,-.68,.015),y(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const n of[-1,1])i.rod(y(0,-.43,.03),y(n*.43,.065,.06),.044,.074,"wood",15056273,6)}function n3(a,e,t,s,o,i,n){const r=t/2,c=r+.8,l=o===2?.82:1,h=e>8.4?4:3;a.box(0,s+1.39,0,e,2.76,t,"plaster",J(16774620,l)),a.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),a.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let p=0;p<h+1;p++){const u=(p/h-.5)*e;for(const m of[-1,1])a.box(u,s+1.43,m*r,.16,2.86,.17,"timber")}const f=e*.295;i?Za(a,0,s+1.46,r+.065,e*.25,1.6,!1,1):x5(a,s,r+.027);for(const p of[-1,1]){Za(a,f*p,s+1.56,r+.006,e*.22,1.24,p>0||o===1,o);const u=a.frame(p*(e*.5+.01),s,0,p*A/2);u.box(0,1.38,0,.176,2.76,.15,"dark"),u.box(0,2.63,.035,t,.14,.13,"timber"),Za(u,-t*.23,1.56,.01,t*.26,1.02,!1,0),a.box(e*.34*p,s+1.38,-r,.12,2.76,.17,"dark")}Za(a.frame(0,0,0,A),0,s+1.57,r+.02,e*.29,1.15,!1,0),a.box(0,s+2.56,r+.06,e+.29,.18,.214,"dark"),a.box(0,s+2.68,-r,e+.35,.23,.28,"timber"),a.box(0,s+2.69,c,e+.34,.23,.235,"timber"),a.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const d=[-e*.49,-e*.157,e*.157,e*.49];for(const p of d)a.cyl(p,s+1.35,c,.113,2.76,"timber",16113605,10,.105),a.cyl(p,s+.14,c,.178,.31,"slab",13025453,8,.165),a.cyl(p,s+.36,c,.132,.114,"metal",X0,8),n&&i2(a,p,s+2.62,c,1);if(i===1){a.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const p of[.21,.87])a.box(0,s+p,c-.04,e+.12,.082,.118,"wood");for(let p=0;p<e/.36;p++)a.box(-e/2+.18+p*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(n||i===0)for(const p of[-1,1])pi(a,p*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function G4(a,e,t,s,o,i){const n=e*.5,r=t*.5;for(const c of[-1,1]){const l=(h,f)=>{const d=(1-Math.abs(h))*f;return y(c*n*(1-i*d*d),s+o*(.36*d+.61*d*d)+.01,h*r)};a.patch("dark",16311238,12,3,(h,f,d)=>d.copy(l(h*1.999-.999,f)),t,o,void 0,c===1);for(const h of[-1,1]){const f=Array.from({length:8},(d,p)=>l(h*(1-p/7),1));a.tube(f,.111,"wood",15584679,6)}a.box(n*c,s+.1,0,.21,.24,t+.24,"timber")}}function w5(a,e,t){const{x:s,z:o,w:i,d:n,y:r,rot:c,type:l}=e,h=a.frame(s,r,o,c),f=Math.hypot(s,o)<21,d=l===1,p=n*.5+.77;h.box(0,-.81,.31,i+.52,2.14,n+1.63,"wall",14341578),h.box(0,.31,.31,i+.62,.16,n+1.74,"slab");for(let b=0;b<2;b++)h.box(0,.07+b*.133,p+1.13-b*.34,2.51,.18,.66,"granite",12631745);if(n3(h,i,n,.39,l,0,f),d){const b=h.frame(0,0,.18);sr(b,i+1.61,n+2.75,3.13,.91,0,.13),h.box(0,3.64,0,i-.04,1.1,n-.04,"board"),n3(h.frame(0,0,.09),i-.37,n-.25,4.1,l,1,!1)}const u=d?6.8:3.13,m=1.7+.25*l+n*.044,g=h.frame(0,0,.29);G4(g,i-.068,n+.43,u-.012,m+.15,.18),sr(g,i+1.75,n+2.89,u+.01,m,f?1:0,d?.23:.115);const v=t%2===0?1:-1;t%3===1?_1(h,v*i*.32,.39,p-.27,6):(ui(h,v*i*.31,.39,p-.16,.31,.63),ri(h,v*i*.39,.39,p-.27,.94,!0)),ri(h,-v*i*.33,.39,p-.18,.88,t%3===0),t%2===0&&un(h,-v*i*.24,.39,p-.32,.5,.45,.47),l===1&&(h.box(-i*.24,u+1.47,-.6,.72,3,.72,"brick"),h.box(-i*.24,u+2.94,-.6,.86,.18,.86,"slab"))}function k5(a,e,t){const s=a.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,n=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-n+.12,o,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(h*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(h*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,h*n,o+.74,.28,.32,"timber");for(const f of[-o/2,-1.68,1.68,o/2])s.cyl(f,1.7,n*h,.138,3.18,"timber",15913143),s.cyl(f,.26,n*h,.226,.39,"slab",S4,8,.199),i2(s,f,3.1,n*h,h)}for(let h=0;h<14;h++)s.box(-o/2+.17+h*.754,3.21,0,.17,.136,i+.8,"dark");G4(s,o,i,3.16,2.4,.18),sr(s,o+2.12,i+2.26,3.23,2.32,1,.14),b5(s,t),y5(s,t);const r=oe(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.307,.997,0),y(-.71,1.058,0),.095,.021,"steel",6841960,16),c.box(.06,1.1017,0,.742,.0195,.311,"glint",8223352);for(const h of[-1,1]){c.box(.06,1.097,h*.154,.74,.013,.013,"metal",6841957,Q(A/4));for(const f of[-.26,.374])c.cyl(f,1.111,h*.118,.013,.001,"metal",4538169,12),c.cyl(f,1.111,h*.118,.008,.0016,"steel",6578007,6)}f5(c),ui(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const f of[-1,1])l.box(h*1.66,.48,f*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)vu(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),un(l,.86,.119,0),_1(s,-3.65,.13,2.35,6),_1(s,-4.64,.13,2.43,4),ui(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const f=B*h/7;s.rod(y(-2.55+.1*k(f),.3,3.7+.1*T(f)),y(-2.55+.48*k(f),1.29+r()*.52,3.7+.48*T(f)),.023,.016,"metal",X0,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),pi(s,-1.31,2.61,3.28,.72),pi(s,1.28,2.61,3.28,.72)}function O4(a,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const n=i*e*.5;a.box(n,.13,0,.623,.43,.788,"granite"),a.box(n,.48,0,.56,.344,.646,"wall"),a.box(n,.721,0,.62,.14,.72,"granite"),a.cyl(n,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const r of[.87,1.13,t-.56])a.cyl(n,r,0,.186,.085,"metal",X0);i2(a,n,t,0,i),a.rod(y(n,t-1,0),y(n-i*.69,t-.28,0),.08,.079,"wood"),s||pi(a,n-i*.43,t-.99,.3,.91,!0)}if(a.box(0,t-.29,0,e+1.05,.23,.355,"wood"),a.box(0,t+.036,0,e+1.37,.22,.37,"timber"),a.box(0,t+.081,0,e+1.26,.04,.39,"bronze",k0),!s){a.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])a.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",k0);for(const i of[-1,1])a.box(i*e*.277,t-.355,.247,.254,.254,.06,"bronze",k0,Q(0,0,.785))}sr(a,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function z5(a,e,t){const s=new Ie;for(const[o,i]of Mo.entries())if(i.type===3){k5(s,i,a);const n=s.frame(i.x,i.y,i.z,i.rot),r=(c,l,h,f,d)=>{const p=n.point(c,0,l);t.box(p.x,p.z,i.y-.15,h,f,d+.15,i.rot)};r(0,-1.84,i.w,2.4,3.23),r(3.34,.44,3.06,4.22,3),r(-3.23,1.22,4.04,4.82,1.87),r(-.38,2.17,1.04,1.68,.75),r(.373,.94,1.814,.852,1.68),r(2.47,4,.78,.72,1.12),r(4.18,4.03,1,.95,.73),r(-2.55,3.7,.91,.91,1.5);for(const c of[-i.w/2,-1.68,1.68,i.w/2])r(c,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{w5(s,i,o);const n=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(n.x,n.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(a,e,"石井村")}const ci=12499372,R1=10198164;function S5(a){a.box(0,.013,0,.48,.249,.48,"slab",ci),a.box(0,.195,0,.413,.13,.413,"granite",10394767),a.box(0,.66,0,.328,.86,.329,"granite",13092026),a.box(0,1.053,0,.383,.112,.388,"slab",R1),a.box(0,1.148,0,.454,.1,.46,"granite",ci),a.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),a.ball(0,1.293,0,.138,.113,.138,"granite",ci,9)}function M5(a,e,t,s){const o=oe(703),i=e[0].clone().lerp(e[e.length-1],.5),n=e[0].distanceTo(i),r=Ne(e[0].z-i.z,i.x-e[0].x),c=a.frame(i.x,0,i.z,r),l=p=>{const u=c.point(E(p,-n,n),0,0);return at(u.x,u.z).y},h=(p,u,m)=>y((6.53+.63*u)*T(p),6.472+(3.88+.689*u)*k(p),m),f=23;for(let p=0;p<f;p++){const u=A*p/f+.0013,m=A*(p+1)/f-.0013,g=J(12435122,.68+o()*.37),v=t-.047+o()*.03;c.panel(h(u,0,-v),h(u,0,v),h(m,0,v),h(m,0,-v),"granite",J(g,.42));for(const b of[-1,1]){const x=v*b,w=h(u,1,x),z=h(m,1,x);c.panel(h(u,0,x),w,z,h(m,0,x),"granite",g);const S=l(w.x),M=l(z.x),q=b*(t-.19);c.panel(y(w.x,w.y-.07,q),y(z.x,z.y-.07,q),y(z.x,M-.22,q),y(w.x,S-.22,q),"brick",J(12236460,.7+o()*.2)),c.panel(w,z,y(z.x,z.y,q),y(w.x,w.y,q),"moss",10724476),o()<.58&&c.ball(w.x,w.y,x,.35,.11+.12*o(),.14,"moss",9020002,7,Q(.02,.11,(u-A/2)*.52))}}for(const p of[-1,1]){c.box(p*(n+7.02)/2,7.41,0,n-7.02,3.99,2*t-.27,"wall",10264214),c.box(p*(n+.82),7.69,0,1.77,3.31,t*2-.23,"brick",R1);for(const u of[-1,1])c.box(p*7.56,7.14,u*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(p*7.5,7.89,u*(t-.184),1.56,.21,.61,"slab",ci)}const d=34;for(let p=0;p<d;p++){const u=((p+.5)/d-.5)*2*n,m=l(u),g=2*n/d,v=c.point(u,m,0);s.tread(v.x,v.z,m+.009,g,t*2-.07,r);const b=.39+o()*.24,x=t*2-.069;c.box(u,m-.249,0,g+.004,.21,x-.14,"brick",R1);for(const w of[-1,1]){const z=x*(w<0?b:1-b)-.012;c.box(u,m-.112,w*(x-z)*.5,g-.008,.242,z,"slab",J(13289398,.82+o()*.26)),c.box(u,m+.04,w*(t-.155),g-.014,.378,.35,"granite",J(13157302,.8+o()*.28))}}for(const p of[-1,1]){const u=p*(t-.159);for(let m=0;m<=8;m++){const g=(m/4-1)*n,v=l(g);if(S5(c.frame(g,v,u)),m>0){const b=g-n/4,x=l(b),w=(b+g)*.5,z=c.frame(w,(x+v)/2,u,Q(0,0,Ne(v-x,g-b))),S=ae(g-b,v-x);z.box(0,.819,0,S,.192,.182,"granite",ci),z.box(0,.906,0,S,.069,.207,"slab",14209989),z.box(0,.287,0,S,.148,.183,"granite",ci);for(let M=-1;M<=1;M++)z.box(M*.49,.53,0,.117,.43,.123,"granite",R1)}}}}function os(a,e){const t=a[O(0,e-1)],s=a[ee(a.length-1,e+1)],o=Ne(t.z-s.z,s.x-t.x),i=a[e];return{p:i,rot:o,d:y(k(o),0,T(o)),at:(n,r=0)=>y(i.x+n*k(o),i.y+r,i.z+n*T(o))}}function ki(a,e,t,s,o=.13,i=4){for(let n=0;n<i;n++)a.ring(e,t+n*.032,s,o,o,.021,"fiber",J(12952689,.75+.22*T(n*3)),9,4)}function j5(a,e,t,s,o){const i=s==="rope",n=s==="board",r=!i&&!n,c=oe(i?655:352),l=e.length-1,h=e.slice(1).reduce((m,g,v)=>m+g.distanceTo(e[v]),0),f=Math.round(h/(r?.329:i?.298:.314)),d=(m,g)=>{const v=E(m/f)*l,b=ee(l-1,Math.floor(v));return os(e,b).at(g).lerp(os(e,b+1).at(g),v-b)};for(let m=0;m<f;m++){const g=i?.112:.145,v=t+c()*.119,b=t+c()*.112,x=i?.058:.009,w=[d(m+x,-v),d(m+1-x,-v),d(m+1-x,b),d(m+x,b)],z=c()*.015;w.forEach(q=>q.y+=z);const S=w.map(q=>q.clone().add(y(0,-g,0))),M=J(i?14337181:14927512,.66+.48*c());a.panel(w[3],w[0],w[1],w[2],"wood",M),a.panel(S[0],S[3],S[2],S[1],"timber",M);for(let q=0;q<4;q++){const F=(q+1)%4;a.panel(S[q],S[F],w[F],w[q],"wood",J(M,.75))}if(!i)for(const q of[-1,1]){const F=d(m+.48,q*(t-.34));a.cyl(F.x,F.y+z+.005,F.z,.024,.012,"metal",X0,6)}}const p=i?2:r?4:5,u=Array.from(new Set([...Array.from({length:Math.floor(l/p)+1},(m,g)=>g*p),l]));for(const m of[-1,1]){const g=(t-.131)*m;if(i){for(const v of[g,g*.44])a.tube(e.map((b,x)=>os(e,x).at(v,-.179)),.092,"fiber",9532242,8);for(const v of[1.09,.52])for(let b=0;b<(v>1?3:1);b++)a.tube(e.map((x,w)=>{const z=v+1.17*(W(w/l-.5)*2)**5;return os(e,w).at(g*1.07+.032*T(b*B/3+w*1.6),z+.032*k(b*B/3+w*1.6))}),v>1?.036:.021,"fiber",b===1?9990473:13281658,6)}else for(const v of[g,g*.49])a.tube(e.map((b,x)=>os(e,x).at(v,-.27)),.157,"timber",12952958,8);for(let v=0;v<u.length;v++){const b=u[v],x=os(e,b),w=a.frame(x.p.x,x.p.y,x.p.z,x.rot);if(i){const z=1.09+1.17*(W(b/l-.5)*2)**5;w.rod(y(0,-.242,g),y(0,z+.043,g*1.07),.028,.026,"fiber",12096874,7),ki(w,0,z-.04,g*1.07,.069,3),ki(w,0,-.224,g,.104,3),v%7===0&&b>3&&b<l-4&&w.frame(0,z-.116,g*1.07).patch("linen",10893344,3,8,(M,q,F)=>F.set((M-.5)*.15+.21*q,-q*.42,q*.14+.024*k(q*7)),.15,.41)}else{if(m===1&&(w.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),n&&(w.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),w.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),w.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),r&&b>0&&b<l&&(w.cyl(0,-2.21,g,.167,4.25,"wood",13020290,9),w.cyl(0,-2.255,g,.182,.53,"timber",6051912,9),w.rod(y(0,-.34,g),y(0,-2.29,-g),.077,.084,"timber",15843971,7)),w.box(0,.323,g,.177,1.798,.177,"wood",J(15980473,.86+.14*c())),w.box(0,1.211,g,.214,.085,.203,"timber",14268296),ki(w,0,.872,g,.124,5),ki(w,0,.056,g,.117,3),v){const z=os(e,u[v-1]);for(const S of[.489,.989])a.rod(z.at(g,S),x.at(g,S),S<.5?.057:.084,S<.5?.058:.081,"wood",14859667,8)}n&&m===1&&v%10===3&&(w.cyl(0,1.73,g,.072,1.89,"wood",13151873,9),w.rod(y(0,2.56,g+.33),y(0,2.56,g-.63),.049,.054,"wood"),pi(w,0,2.026,g-.397,.74,!0))}}}if(i)for(const m of[0,l]){const g=os(e,m),v=a.frame(g.p.x,g.p.y,g.p.z,g.rot);O4(v.frame(0,-.088,0,A/2),t*2+.07,3.86,!0);for(const b of[-1,1]){const x=b*(t+.036);ki(v,0,1.932,x,.179,9);const w=g.at(x);o.disk(w.x,w.z,.25,w.y-.35,4);const z=m?1:-1;v.cyl(z*1.9,.52,x*1.72,.157,1.48,"wood",14730904,8),ki(v,z*1.9,1,x*1.72,.164),v.rod(y(0,2.14,x),y(z*1.9,1.06,x*1.72),.049,.055,"fiber",12098415)}}}function q5(a,e){const t=oe(990);for(const s of dn){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=qs(s,s.name==="north"?.54:.486);for(let i=1;i<o.length-1;i++){const n=o[i],{x:r,z:c}=n;if(ae(r,c)<17.6||at(r,c,.55))continue;const l=(o[i+1].y-o[i-1].y)*.5;if(W(l)<.065&&je(r*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&r<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const h=pe(r,c),f=os(o,i).rot,d=a.get(r,c).frame(r,h,c,f),p=s.width*(.83+t()*.085),u=(n.distanceTo(o[i-1])+n.distanceTo(o[i+1]))*.5,m=t()>.58?1:t()*.97-.49;for(const[g,v]of[[-1,m],[m,1]]){if(g===v)continue;const b=J(13618878,.72+.35*t()),x=p*(v-g),w=p*(v+g)*.5,z=.297+t()*.06,S=d.point(0,-.115+z*.5,w);d.box(0,-.115,w,u+.056,z,x-.013,"slab",b,Q(t()*.01,0,l*.052)),e.tread(S.x,S.z,S.y,u+.056,x,f)}if(i%3===0&&s.name==="north")for(const g of[-1,1])d.box(0,.027,g*(p+.12),u*2.68,.31,.292,"granite",J(11316898,.69+t()*.34),Q(.04,0,Ne(l,u)))}}}function T5(a,e,t){const s=new Ie;for(const{name:n,path:r,w:c}of Ql){n==="stone"?M5(s,r,c,t):j5(s,r,c,n,t);for(const l of[-1,1]){const h=l*(c-.138);for(let f=0;f<r.length-1;f++)t.wall(os(r,f).at(h),os(r,f+1).at(h),.202,1.14)}s.finish(a,e,"山径 · "+n)}const o=s.frame(Va.x,pe(Va.x,Va.z)-.118,Va.z,.281);O4(o,6.19,4.86),V4(a,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const n of[-1,1]){const r=o.point(n*3.095,0,0);t.disk(r.x,r.z,.429,r.y-.48,5.45);const c=o.frame(n*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",ci)}s.finish(a,e,"山门");const i=new Hh(42);q5(i,t),i.finish(a,e,"青石阶")}function a3(a,e,t,s,o,i,n,r,c,l){const h=a.frame(e.x,e.y,e.z,Q(s,t,o),5),f=.22+.11*T(c);h.patch("vines",J(r,.88+.19*k(c)),l?8:4,l?7:5,(d,p,u)=>{const m=d*2-1,g=W(m),v=Math.pow(O(.002,k(p*A)),l?.45:.65),b=l?.87+.13*T((p-.3)*A*5.92):.95+.05*T(13*p),x=m*n*v*b*(l?1.29-.66*p:.9+.27*p),w=i*(f*k(A*p)-.11*p*p+.12*g*v+.058*k(c+6.12*p)*m),z=i*(p+(l?.133:.053)*g*v*(1.41*p-.91)+.05*m*v);u.set(x,w,z)},1,1,(d,p)=>(.61+.47*p)*(.83+.27*W(2*d-1)+.34*+(d===.5)),!0),h.shape("vines").fasten(h.at,i,4)}function F5(a,e,t,s){const o=a.frame(e.x,e.y,e.z,Q(.19*T(t),t,.12*k(t))),i=.63+s*.55;o.tube([y(),y(.013*i,-.06*i,0),y(0,-.102*i,.01*i)],[.009,.01,.016],"wood",8623171,6),o.loft([[-.374,.006],[-.364,.048],[-.334,.073],[-.3,.08],[-.26,.066],[-.211,.037],[-.18,.046],[-.15,.051],[-.126,.046],[-.105,.021],[-.101,.007]].map(([n,r])=>[n*i,r*i,r*i,n*n*.17*i,.011*i]),"produce",s<.68?9938249:14520633,12,(n,r,c)=>(n.x+=.003*k(r*7),(.788+.258*T(r*5)*T(r*3))*(c<2?.84:1))),o.ball(.023*i,-.374*i,.01*i,.013,.006,.012,"dark",9269821,5)}function A5(a,e,t,s){const o=a.frame(e.x,e.y,e.z,Q(-.44,t,.3));for(let i=0;i<5;i++){const n=i*B/5;o.ball(s*.031*T(n),s*.031*k(n),.015,s*.031,s*.021,.018,"plain",i%2?16438650:15840047,5,Q(0,0,n))}o.ball(0,0,.017,.018,.016,.022,"plain",13397011,6)}function P5(a,e,t,s){const o=oe(s),i=Math.floor(e/.56),n=[7244602,8425556,5668929,2639910,6717499];for(let l=0;l<i;l++){const h=-e*.5+.44+l*.55;a.box(h,.131,0,.35,.1,t-.23,"bark",8611922);for(let f=0;f<Math.floor(t/.62);f++){const d=-t/2+.43+f*.58,p=.176+o()*.141;for(let u=0;u<8;u++){const m=2.397*u+o()*.4;a3(a,y(h,.18,d),m,-.17-u*.179,o()*.34-.17,p*(1.06-.045*u),p*(.226+o()*.16),u>5?10137427:n[Math.floor(o()*5)],m+l,!1)}}}const r=a.frame(0,0,-t*.28);for(const l of[-.48,-.19,.19,.48]){r.cyl(l*e,1,0,.04,2.36,"wood",15849620,8,.031);for(let h=0;h<7;h++)r.cyl(l*e,.29*h+.224,0,.042,.015,"dark",14794113,8)}for(const l of[.83,1.43,2.03]){r.rod(y(-e*.54,l,0),y(e*.54,l,0),.034,.035,"wood");for(const h of[-.48,-.19,.19,.48]){r.ring(h*e,l+.04,0,.044,.044,.01,"fiber",13611125,8,4),r.ring(h*e,l-.04,0,.044,.044,.01,"fiber",12031852,8,4);for(const f of[-1,1])r.rod(y(h*e-.05,l+.054*f,.034),y(h*e+.05,l-.055*f,.034),.01,.011,"fiber",12098152,5)}}const c=Math.max(6,Math.round(e/.417));for(let l=0;l<c;l++){const h=e*((l+.5+o()*.28)/c-.5),f=[],d=o()>.5?1:-1,p=B*o();for(let g=0;g<20;g++){const v=ee(1,g/15),b=U(.184,2.092,v)+.052*k(g*1.13+p),x=h+.121*k(p+g*.46)+.036*T(g*1.496)+d*.079*O(g-15,0),w=.049*k(p+g*.83)+.035,z=y(x,b,w);if(f.push(z),g<3||g>5&&g<13&&o()<.36)continue;const S=o()>.38?1:-1,M=g*2.395+p,q=z.clone().add(y(.128*T(M),.03+o()*.074,S*(.07+.074*o())));r.tube([z,q],[.007,.0039],"plain",7504949,4);const F=.145+o()*.183;if(a3(r,q,(S>0?0:A)+.83*T(M),o()*.76+.34,.56*k(M),F,F*(.43+o()*.24),n[Math.floor(o()*n.length)],M,!0),o()<.142&&A5(r,q,M,.54+o()*.46),g===6||g===15){const P=[];for(let L=0;L<17;L++){const C=B*L/7,R=.024-L*83e-5;P.push(z.clone().add(y(d*L*.011,.11*L/16+R*k(C),R*T(C))))}r.tube(P,.0021,"plain",9935672,3)}}if(r.tube(f,f.map((g,v)=>.014-53e-5*v),"plain",6910005,5),l%3===1)continue;const u=f[9+Math.round(o()*8)],m=u.clone().add(y(.072,-.043,.136));r.tube([u,m],[.008,.011],"plain",7901489,5),F5(r,m,l*.63,o())}}function r3(a,e,t,s,o,i,n,r,c,l,h=.013){const f=oe(l);a.shape(r);for(let d=0;d<i;d++){const p=B*(d+n)/i+.004/e,u=B*(d+n+1)/i-.004/e,m=J(c,.67+f()*.562),g=(f()-.5)*.014,v=e+g,b=s+o+g,x=(q,F,P)=>y(k(q)*F,P+k(q*42.7+n)*.004,T(q)*F),w=q=>[[p+q/e,t+q],[p+q/e,v-q],[u-q/e,v-q],[u-q/e,t+q]],z=[w(.003),w(.003),w(h)],S=[s,b-h,b];for(let q=0;q<4;q++){const F=(q+1)%4;for(let P=0;P<2;P++){const L=(C,R)=>x(z[R][C][0],z[R][C][1],S[R]);a.panel(L(q,P),L(F,P),L(F,P+1),L(q,P+1),r,m,void 0,void 0,P===0?.82:.96)}}const M=z[2].map(([q,F])=>x(q,F,b));a.panel(M[0],M[1],M[2],M[3],r,m)}}function L5(a){const e=a.frame(0,12,0);D4(e);const t=oe(63);for(let s=0;s<53;s++){const o=B*t(),i=T(o)*1.491,n=k(o)*1.491;(t()<.51||n<.1)&&e.ball(i,.09+t()*.11,n,.05+t()*.094,.02+t()*.1,.081,"moss",11385969,7)}for(let s=0;s<7;s++)r3(e,2.14+s*.58,1.56+s*.58,-.036,.088-s*.0047,22+5*s,s%2*.5,"flagstone",s===5?12039852:13288885,s*47,.012);r3(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let s=0;s<144;s++){const o=B*t(),i=1.51+t()**1.71*.33,n=T(o)*i,r=k(o)*i,c=.023+t()**2*.105;e.ball(n,.039+t()*.046,r,c,c*(.28+t()*.34),c*.78,"moss",J(12632965,.52+t()*.7),5)}}function c3(a,e,t,s,o,i,n,r){const c=a.frame(e,i,t,n),l=oe(l3(e,t));r.box(e,t,i-.18,s,o,.93,n,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let h=0;h<4;h++){const f=c.frame(0,0,0,h*A/2),d=h%2===0?s:o,p=h%2===0?o:s;f.box(0,.13,p/2,d+.12,.23,.131,"wood",14003840);for(const m of[.41,.66])f.rod(y(-d*.53,m,p*.5),y(d*.53,m+.022,p*.5),.027,.031,"wood");const u=Math.ceil(d/.6);for(let m=0;m<=u;m++){const g=(m/u-.5)*d;f.cyl(g,.42,p*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const v of[.42,.67])f.cyl(g,v,p*.5,.059,.06,"fiber",14463355,6)}}P5(c,s,o,l3(e,t))}function l3(a,e){return Math.floor(a*1241+e*291)}function C5(a,e,t,s,o){const i=a.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const h of[-1,1])for(const f of[-1,1])i.box(h*1.24,.49,f*.419,.12,.96,.12,"timber"),f<0&&i.cyl(h*1.31,1.15,f*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber");const n=(h,f,d)=>{const p=.049*(1-(h*2-1)**2);return d.set((h-.5)*3.13,2.344-f*.302+.014*T(h*26)-p-.069*k(f*A),-.71+f*1.51)},r=i.frame(0,0,0,0,5);for(const h of[-1,1]){const f=y(1.411*h,2.047,.8),d=y(h*1.31,2.28,-.5);i.rod(d,f,.039,.034,"wood",14663818,8),i.rod(y(h*1.31,1.482,-.5),y(h*1.372,2.11,.294),.024,.03,"wood",14333569,7),i.cyl(h*1.31,2.264,-.5,.073,.11,"fiber",13144665),i.rod(f,y(h*1.527,2.013,.8),.041,.044,"dark",15515266,8),gu(i,y(h*1.35,1.966,.78),y(h*1.313,1.251,-.492),.007,5)}i.rod(y(-1.53,1.992,.779),y(1.53,1.992,.779),.03,.03,"wood",11903082,9);const c=10644290;i.patch("linen",c,27,11,n,3.13,1.58,(h,f)=>.721+.092*T(h*23)+.193*f);for(let h=0;h<11;h++){const f=r.frame(0,0,0),d=h/11,p=h===0||h===10;f.patch("awning",p?5456685:J(c,.75+.165*T(h)),10,8,(u,m,g)=>{n(d+u/11,1,g),g.y-=m*(.121+.05*k(A*u)+.012*T(h*7.35)),g.z+=m*(.036*k(2.71*u+h*2.47)+.033)},.282,.184,(u,m)=>m===.75?1.91:m===.875?.53:.83+.18*m),f.shape("awning").drape(11,.176)}const l=oe(14523);for(const h of[-1.33,1.28]){const f=y(h,1.987,.292),d=.45+.08*l();i.rod(f,f.clone().add(y(0,-d,0)),.005,.006,"fiber");for(let p=0;p<18;p++){const u=p*2.39,m=d*p/18,g=.84+l()*.43,v=f.clone().add(y(.04*T(u),-m,.04*k(u)));i.rod(f.clone().add(y(0,-m+.037,0)),v,.006,.005,"wood",9996354,4,!1);const b=J(l()<.77?11874844:8270357,.713+.43*l()),x=[v,v.clone().add(y(.03*T(u),-.037*g,.03*k(u))),v.clone().add(y(.051*T(u),-.084*g,.054*k(u))),v.clone().add(y(.047*T(u),-.14*g,.049*k(u)))];i.tube(x,[.009,.02,.014,.0022],"produce",b,6)}}L1(i,-.9,.98,.11,.36,.16,10364434),L1(i,.01,.98,.08,.36,.14,15840574),L1(i,.913,.98,.1,.36,.24,7310134),un(i,-.73,0,.1),ri(i,.47,0,.091,1.24,!0),ui(i,1.76,0,.14,.36,.86)}function D5(a,e,t){const s=new Ie;L5(s),Yu(a,e),t.finish=(p,u)=>{const m=ae(p,u);return m>=1.56&&m<6.2?12.052-Math.floor((m-1.56)/.58)*.0047:m>6.42&&m<6.79?12.036:t.support(p,u)},t.disk(0,0,1.56,11.68,1.41,!1);for(const p of[-1,1])t.disk(p*1.25,0,.144,12,2.66,!1);c3(s,-9.5,2.36,4.11,2.82,12,-.34,t),c3(s,12.67,5.55,3.45,2.48,12,.31,t),C5(s,-7.66,-6.41,.17,t),Or(s,-11.17,-3.25,12,2.91,1.93,1.27),Or(s,20.26,-.12,11.92,2.88,1.95,-.32),Or(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);_1(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),un(s,14.04,12,-4.71,.87,.55,.72),ri(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);ui(i,0,0,0,.47,.83),ui(i,.22,0,.77,.35,.64),L1(i,0,.846,0,.39,.159,15649925);const n=s.frame(-4.23,12,9.19,-.29);n.box(0,.537,0,1.09,.15,1.49,"board");for(const p of[-1,1]){const u=n.frame(p*.666,.5,0,Q(0,0,A*.5));u.cyl(0,0,0,.112,.281,"wood",14925966),u.ring(0,0,0,.484,.484,.049,"wood",13150337),u.ring(0,0,0,.524,.524,.021,"metal",X0);for(let m=0;m<6;m++){const g=m*A/6,v=k(g)*.47,b=T(g)*.47;u.rod(y(-v,0,-b),y(v,0,b),.017,.016,"wood")}n.rod(y(.379*p,.5,-.667),y(.44*p,.22,2.23),.046,.04,"wood"),n.box(p*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),n.box(0,.757,-.692,1.08,.39,.072,"wood"),n.box(0,.737,.692,1.08,.32,.072,"wood"),ri(n,-.21,.61,-.284,.9,!0),ri(n,.23,.61,-.231,.798,!0);const r=s.frame(7.21,12,4.64,1.11);for(const p of[-1,1])r.box(.92*p,.27,0,.22,.56,.56,"slab");r.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[p,u,m]of c){const g=pe(p,u);if(t.blocked(p,u,g+.2,.33,2.8)||ae(p,u)>12&&we(p,u)>.27)continue;const v=s.frame(p,g,u,m);v.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),v.box(0,1.42,0,.146,2.81,.156,"timber",14269843),v.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),v.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),v.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let b=0;b<4;b++)v.ring(0,2.47+b*.031,0,.102,.099,.016,"fiber",13478512,7,4);pi(v,.565,2.096,0,.806,ae(p,u)>27),t.disk(p,u,.168,g-.12,2.96)}const l=oe(364),h=s.frame(0,0,0,0,0),f=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function d(p,u){const m=J(f[Math.floor(l()*f.length)],.67+l()*.59),g=p.shape("plain"),v=p.push(g,0,.004,0,.5,.5,m,.75);for(let b=0;b<=20;b++){const x=b===20?0:b,w=x<19?(x-9)*.243:A,z=u*(x===19?.17:x%4===1?1-W(x-9)*.04:x%2===0?.64-W(x-9)*.032:.256),S=k(w)*z,M=T(w)*z,q=p.push(g,S,.003+W(S)*.13+M*.051,M,S/u,M/u,m,b%2===0?.72:1.16);b&&g.idx.push(v,q-1,q)}}for(let p=0;p<101;p++){const u=B*l(),m=1.074+.429*l();k(u)<-.53&&l()>.32||d(h.frame(T(u)*m,13.064+l()*.008,k(u)*m,l()*B),.038+.054*l())}Vu(a,s.finish(a,e,"古井 · 村心广场"))}const h3=["twig","stem","blade","pinna","leaf","petal","pollen","spike","lobe","needle","cane","floret","spray","crown"];function wr(a,e=!1,t=!1){const s=new t0;let o=0,i=0;for(const{s:d,key:p}of a.buckets.values()){if(h3.indexOf(p)<0)throw Error("Unknown organ "+p);o+=d.start,i+=d.idx.length}const n=new Float32Array(o*3),r=new Float32Array(o*3),c=new Float32Array(o*3),l=o>65535?new Uint32Array(i):new Uint16Array(i);let h=0,f=0;for(const{s:d,key:p}of a.buckets.values()){const u=h3.indexOf(p);n.set(d.p,h*3),r.set(d.c,h*3);for(let m=0;m<d.idx.length;m++)l[f++]=h+d.idx[m];for(let m=0;m<d.start;m++){const g=(h+m)*3;c[g]=d.uv[2*m],c[g+1]=d.uv[2*m+1],c[g+2]=t?-1-u:u+(e?16:0)}h+=d.start}return s.setAttribute("position",new Jt(n,3)),s.setAttribute("color",new Jt(r,3)),s.setAttribute("veins",new Jt(c,3)),s.setIndex(new Jt(l,1)),s.computeVertexNormals(),s.computeBoundingSphere(),s}const R5=Zh+`
attribute vec3 veins;
uniform vec4 uSurface;
uniform vec3 uPlayer,uObserver;
uniform float uTime;
varying vec3 vPos,vNormal,vPigment,vOrgan;
varying float vGrowth,vSector;
float ramp(float v){return clamp(v,0.,1.);}
void main(){
 mat4 plant=modelMatrix*instanceMatrix;
 vec3 p=(plant*vec4(position,1.)).xyz;
 vec3 root=plant[3].xyz;
 mat3 m=mat3(plant);
 vec3 n=m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
 float rise=ramp(position.y);
 bool shrub=veins.z<0.;
 bool crown=veins.z>15.;
 float k=shrub?-1.-veins.z:veins.z-(crown?16.:0.);
 float g=uSurface.z;
 float time=uTime*(1.+g*.33);
 float broad=.39*sin(time*1.43+.52*p.x+.27*p.z)+.18*sin(3.11*time+.207*p.x+1.02*p.z);
 float flutter=sin(6.86*time-4.71*p.x+2.19*p.y+3.63*p.z);
 float wind=broad*(1.+.72*g)+g*.5;
 if(crown){
    float weight=smoothstep(.0,1.14,length(position));
    float sway=weight*(wind*.173+.013*flutter)*min(1.53,length(m[1])*.483);
    p+=vec3(sway,-abs(sway)*.18,sway*.52);
    n.xz+=n.y*sway*.57;
 }else{
    float size=length(m[1]);
    float tip=rise*rise;
    vec4 pressure=meadowBend(root.xz+mix(.22,.076,rise)*(p.xz-root.xz));
    float touch=mix(pressure.z,pressure.w,.349*rise);
    float breeze=wind*(.88+.12*rise)+.059*flutter;
    vec2 lean=vec2(.421,.196)*breeze+pressure.xy*.874;
    // Ease a close passing lens through low plants at ground level.
    // Use the same anchored bend for the leaves, stalk and shadow.
    if(!shrub){
       vec3 offset=root-uObserver;
       float brush=(1.-smoothstep(.146,.483,length(offset.xz)))
                  *(1.-smoothstep(.0,.23,-offset.y-1.03*size));
       touch=mix(touch,1.,brush*.743);
       lean+=offset.xz*brush*1.48;
    }
    if(shrub){
       bool wood=k<1.5||k==4.;
       float gain=wood?.312:.67;
       lean*=gain;
       touch*=gain;
       // Leaves at the tip feel the brush of a sleeve before the stem.
       float brush=1.-smoothstep(.17,.57,distance(p.xz,uPlayer.xz));
       vec2 side=p.xz-uPlayer.xz;
       lean+=side*brush*smoothstep(.0,.42,p.y-uPlayer.y)*(.961+.731*veins.y);
    }
    p.xz+=size*tip*lean;
    p.y-=size*rise*(.682*touch+.057*wind*wind);
    n.xz+=n.y*lean*rise;
 }
 vPos=p;
 vNormal=n*inversesqrt(max(.000001,dot(n,n)));
 vOrgan=vec3(veins.xy,k);
 vSector=crown?1.:shrub?-1.:0.;
 vGrowth=rise;
 vPigment=color*instanceColor;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,V5=Dt+ls+`
varying vec3 vPos,vNormal,vPigment,vOrgan;
varying float vGrowth,vSector;
float veinMark(float v,float r){
   float w=clamp(fwidth(v)*.59,.007,.272);
   return (1.-smoothstep(max(.0,r-w),r+w,abs(v)))*clamp(1.11-2.79*w,.0,1.);
}
void main(){
 vec3 toEye=cameraPosition-vPos;
 float d=length(toEye);
 vec3 eye=toEye/max(.001,d);
 float close=1.-smoothstep(5.,19.,d);
 float type=floor(vOrgan.z+.5);
 float crown=max(0.,vSector);
 bool shrub=vSector<-.5;
 if(abs(vSector)<.5&&gl_FragCoord.w>6.41&&
     hash(gl_FragCoord.xy)>smoothstep(.088,.156,1./gl_FragCoord.w))discard;
 // Tendrils can cross the third person sightline. Dither only the part
 // obstructing the figure, leaving the unoccluded outline intact.
 if(d<7.5&&abs(vSector)>.5){
    vec3 line=uPlayer+vec3(.0,1.274,.0)-cameraPosition;
    float t=clamp(-dot(toEye,line)/max(.01,dot(line,line)),0.,1.);
    float hide=distance(vPos,cameraPosition+t*line);
    float valid=1.-smoothstep(10.,15.,length(line));
    float visible=mix(1.,smoothstep(.51,.854,hide),valid)*smoothstep(.085,.284,d);
    if(shrub){
       float clearance=mix(.893,.458,t);
       visible=mix(1.,smoothstep(clearance-.093,clearance+.144,hide),valid)*smoothstep(.211,.523,d);
    }
    if(hash(gl_FragCoord.xy)>visible)discard;
 }
 vec3 n=vNormal;
 if(dot(n,n)<.0001)n=cross(dFdx(vPos),dFdy(vPos));
 n*=inversesqrt(max(dot(n,n),1.e-11));
 if(dot(n,eye)<0.)n=-n;
 vec3 raw=n;
 vec3 col=vPigment;
 float up=sat(.42+n.y*.58);
 float uvx=vOrgan.x,pro=vOrgan.y;
 float x=2.*uvx-1.;
 float opacity=type<1.5?.15:.86;
 float ambient=mix(.37+.663*smoothstep(.038,.888,vGrowth),.868,crown);
 float scale=mix(.627,.529,crown);
 float speck=noise2(vOrgan.xy*vec2(34.,87.)+vPos.y*2.1);
 float gleam=.065;
 vec3 glossColor=vec3(1.);
 if(type<1.5){
    // Slender cylindrical twigs darken near each fork.
    float stria=noise2(vec2(97.*uvx,9.3*pro));
    col*=.736+.279*stria+.172*speck;
    scale=.17;
 }else if(type==5.||type==11.||type==7.){
    // Translucent ridges widen and fork towards the outer petal.
    float base=mix(.569,.99,smoothstep(.0,.58,pro));
    float blush=1.-smoothstep(.04,.59,pro+.077*speck);
    col*=mix(vec3(1.),vec3(1.08,.71,.427),blush*.574);
    float cord=sin((x+.039*sin(pro*8.+x))*27.+pro*1.1);
    float fold=veinMark(cord,.252);
    float channel=veinMark(x+.029*sin(pro*11.),.036);
    float line=smoothstep(.68,.993,abs(x))+.61*smoothstep(.78,.993,pro);
    col*=base*(.964+.09*speck+close*(.102*fold+.079*channel-.055*cord));
    col+=vec3(.057,.038,.037)*line*close;
    n=normalize(n+vec3(.031,.044,.021)*close*cord);
    opacity=.964;
    scale=.251;
    gleam=.109;
    ambient=.921;
    glossColor=mix(vec3(1.),col,.555);
 }else if(type==6.){
    float fine=noise2(vPos.xz*329.+vPos.y*131.);
    col*=.616+.571*fine;
    col.g*=.719+.32*speck;
    scale=.312;opacity=.263;ambient=.952;
 }else{
    float axis=veinMark(x,.048);
    float groove=abs(fract(7.17*pro-1.525*abs(x)-.523*x*x)-.5);
    float side=veinMark(groove,.041)*(1.-abs(x));
    float stria=sin(51.*x+1.483*pro);
    float edge=smoothstep(.723,1.,abs(x));
    float vein=axis*.258+(type==2.?.072*stria:.176*side)+.142*edge;
    if(type==10.){
       float smoothLine=veinMark(x,.039);
       float fibre=.048*sin(31.*x+.53*pro)+.028*cos(x*127.+2.1*pro);
       vein=.448*smoothLine+.19*edge+fibre;
       col*=mix(vec3(.777,1.039,1.29),vec3(1.25,1.086,.831),pro*.813+edge*.187);
       // Dry tips and a fine split follow the midrib, independent of wind.
       float weathered=noise2(vOrgan.xy*vec2(18.1,6.4));
       float split=smoothstep(.796,.988,weathered+.177*edge)*smoothstep(.49,.982,pro);
       col=mix(col,vec3(.252,.177,.047),split*.736);
       if(shrub){
          float brush=noise2(vec2(21.63*uvx,2.91*pro));
          float pale=smoothstep(.674,.921,.534*weathered+.466*brush+.307*edge);
          float lesion=smoothstep(.814,.992,.571*speck+.429*weathered+.14*edge);
          col=mix(col,vec3(.264,.307,.084),.39*pale);
          col=mix(col,vec3(.147,.081,.021),lesion*.774);
          col*=vec3(.803,.832,1.139)*(.732+.311*brush+.124*weathered);
          n=normalize(n+close*vec3(.121,.096,.162)*sin(1.86*pro+6.92*x+.53*brush));
       }
       n=normalize(n+close*(.014*sin(51.*x)+.099*x)*vec3(.67,.221,.687));
       opacity=.853;
    }
    if(type==8.){
       vec2 blade=vec2(x,vOrgan.y-.094);
       float a=atan(blade.x,blade.y+.000001);
       float rib=abs(sin(5.286*a))*length(blade);
       vein=.28*veinMark(rib,.026)+.124*side+.09*speck;
       col*=mix(vec3(.783,.758,.677),vec3(1.183,1.091,.953),length(blade));
       opacity=.927;
    }
    if(type==3.){
       float angle=9.31*pro-1.239*abs(x)-.331*x*x;
       float veinlet=veinMark(abs(fract(angle)-.5),.056)*(1.-.76*abs(x));
       float cell=noise2(vec2(39.*x,angle*4.));
       float line=veinMark(x+.007*cos(pro*27.),.058-.037*pro);
       vein=.331*line+.214*veinlet+.146*edge+.144*(cell-.5);
       col*=mix(vec3(1.),vec3(1.32,1.05,.848),close*line);
       n=normalize(n+close*vec3(.051,-.026,.071)*(sin(angle*6.283)*(1.-abs(x))+.48*cell));
       opacity=.721;
    }
    float patchy=noise2(vPos.xz*2.23+vec2(vPos.y,-vPos.y)*1.77);
    col*=.807+.234*patchy+.086*speck+close*vein;
    float dry=smoothstep(.739,.97,speck*.241+.44*patchy+.37*edge);
    col=mix(col,col*vec3(1.71,.79,.377),dry*close*.751);
    scale=type==2.?.634:.391;
    gleam=.051+.056*patchy+.017*pro;
    if(type==4.&&shrub){
       // Interrupted veins, fine saw teeth and flecks of lichen.
       float blister=noise2(vOrgan.xy*vec2(16.,29.));
       float blotch=smoothstep(.73,.94,.51*blister+.33*speck+.231*edge);
       float cord=sin(53.*pro-11.*abs(x)-4.*x*x);
       col*=.778+.184*blister+.044*cord+.112*edge;
       col=mix(col,vec3(.184,.087,.022),.771*blotch);
       gleam=.133+.117*patchy;
       n=normalize(n+close*vec3(.076,.053,.036)*(cord+.287*stria));
    }
    glossColor=vec3(.742,.86,.697);
    if(type==10.){
       gleam=.213+.109*patchy;
       glossColor=vec3(.648,.827,.821);
       ambient=shrub?.691+.246*vGrowth:1.04;
    }
    if(type==8.&&col.r>col.g)ambient=1.054;
 }
 // Retain local creases at arm's length, and filter the normal towards
 // the upper hemisphere as the plant becomes smaller than a pixel.
 vec3 diffuse=normalize(n+vec3(.0,scale*(1.13-.358*close),.0));
 vec3 geo=vec3(n.x,abs(n.y),n.z);
 float wet=weathering(vPos,geo,diffuse,col,gleam,opacity);
 float occlusion=ambient*(.843+.151*up);
 if(crown<.5&&distance(vPos,uPlayer)<1.46)occlusion*=footShade(vPos);
 vec3 c=shadeSurface(vPos,diffuse,geo,col,gleam,occlusion,opacity);
 vec3 halfDir=normalize(uLight+eye);
 float edge=pow(sat(1.-abs(dot(raw,eye))),3.);
 float gloss=pow(sat(dot(raw,halfDir)),mix(17.,118.,wet));
 float sun=uSun*shadows(vPos,geo)*sunVisibility(vPos);
 float scatter=pow(sat(dot(-eye,uLight)),4.)*(.161+.289*edge);
 c+=sun*uDirect*(gleam*gloss*glossColor*(.427+.773*wet)+col*opacity*scatter);
 // A tilted leaf reflects a strip of sky. The underside receives a
 // softer green fill. Neither term passes through the roof of a cave.
 if(type==10.||type==4.||type==3.){
    vec3 glint=reflect(-eye,raw);
    float sky=smoothstep(.051,.881,glint.y);
    float surf=type==10.?1.:.61;
    float open=skyVisibility(vPos,geo,raw);
    float veil=mix(.21,.92,open);
    float fresnel=pow(sat(1.-abs(dot(raw,eye))),3.34);
    c+=surf*uDay*veil*sky*vec3(.083,.13,.186)*(.037+.14*fresnel+.258*wet);
    c+=sun*col*pow(sat(dot(-eye,uLight)),2.74)*(.11+.44*sky);
 }
 c*=mix(.585,1.,sat(occlusion));
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`,W4=`
uniform sampler2D tLeaf,tGrove;
varying vec3 vPos,vNormal,vPigment,vOrgan;
vec4 branchMask(out float k,out float coarse){
   coarse=step(17.5,vOrgan.z);
   k=floor(vOrgan.z-11.5)-6.*coarse;
   if(coarse==0.)return vec4(vPigment,1.);
   float sub=mod(k,4.);
   vec2 quadrant=vec2(mod(sub,2.),1.-floor(sub*.5));
   vec2 p=vOrgan.xy;
   vec2 st=vec2(.5,.497)+(p-.5)*vec2(1.24,1.043);
   vec2 uv=.5*(quadrant+clamp(st,vec2(.014),vec2(.986)));
   vec4 tex=k<3.5?texture2D(tLeaf,uv,-.648):texture2D(tGrove,uv,-.648);
   float rim=max(abs(p.x*2.-1.),abs(vOrgan.y*2.-1.));
   float threshold=.317+.203*smoothstep(.41,.841,rim);
   if(tex.a<threshold)discard;
   return tex;
}
`,E5=W4+"void main(){float k,coarse;branchMask(k,coarse);gl_FragColor=vec4(1.);}",U5=Dt+ls+W4+`
void main(){
 float k,coarse;
 vec4 t=branchMask(k,coarse);
 vec3 n=vNormal;
 if(dot(n,n)<.001)n=vec3(0.,1.,0.);
 n=normalize(n);
 if(n.y<0.)n=-n;
 vec3 sunNormal=normalize(vec3(n.x,.694+n.y*.368,n.z));
 vec3 dir=normalize(cameraPosition-vPos);
 float wash=noise2(vPos.xz*4.28+vPos.y*vec2(3.19,4.92));
 float tip=sat(vOrgan.y);
 vec3 trueColor=t.rgb/max(t.a,.647);
 float value=dot(trueColor,vec3(.254,.661,.085));
 float desat=k==2.?.096:.053;
 trueColor=mix(trueColor,vec3(value),desat);
 vec3 col=mix(vPigment,trueColor,k==5.?.419:.362)*(.487+.338*wash+.3*tip);
 if(k<1.5||k==4.){
    float flecks=clamp(.724+.871*value,.61,1.463);
    col=mix(col,vPigment*flecks,.376*coarse)*mix(vec3(.876,.886,.933),vec3(.746,.734,.841),coarse);
 }
 if(k==3.)col*=vec3(.817,.811,.887);
 if(k==2.)col*=vec3(.723,.836,.937);
 if(k==3.)col*=mix(vec3(.836,1.,1.271),vec3(.578,.896,1.427),coarse);
 float frost=uSurface.y;
 col=mix(col,vec3(.71,.77,.836),frost*(.11+.741*wash)*sunNormal.y);
 vec3 c=shadeSurface(vPos,sunNormal,sunNormal,col,.061,.688+.193*tip,.694);
 c+=col*pow(sat(dot(-dir,uLight)),3.)*.213*uSun;
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`;function gi(a,e=!1,t=!1){return new Pe({name:e?"草木 · 近影":t?"树梢 · 远叶":"草木 · 透射",uniforms:a.uniforms,vertexShader:R5,fragmentShader:t?e?E5:U5:e?"void main(){gl_FragColor=vec4(1.);}":V5,vertexColors:!0,side:ot,colorWrite:!e})}const B5=15046945,f3=16760108,ii=5994794,ni=7245868,n2=5206301,H4=7902501,G5=[0,0,0,0,0,0,0,0,16075653,8276914,16775390,16756239],bl=A*.5;function va(a){return y(k(a),0,T(a))}function a2(a,e,t,s,o,i,n){a.rod(e,t,s,o,"stem",i,n===0?5:3,!1)}function ks(a,e,t,s,o,i,n,r,c="blade"){const l=r===0?6:r===1?4:2;a.patch(c,n,r===0?2:1,l,(h,f,d)=>{const p=h-.5,u=k(A*f),m=c==="blade"?.036+1.128*(1-f)**.678:.019+u**.667,g=p*t*m,v=i*f;d.set(g*T(v)+f*f*t*i*.492,s*f-o*f*f+g*k(v)+t*u*(.161-.253*W(p)),e*f*(.863+.137*f))},1,1,(h,f)=>(.41+.628*f)*(.928+.137*h))}function O5(a,e,t,s,o,i){const n=oe(i),r=e===10,c=e===8,l=e===5,h=e===11,f=l?5:r?17:h?10:8,d=l?.168:r?.289:c?.198:.243,p=r?.154:c?.354:l?.428:.278;if(o===3){const m=a.shape("petal"),g=a.push(m,0,-.07*t,0,.5,0,s,.61);for(let v=0;v<7;v++){const b=v*B/6,x=a.push(m,1.109*t*k(b),t*(p+.251*T(3*b)),1.109*t*T(b),.5+.5*k(b),1,s,1.03);v&&m.idx.push(g,x-1,x)}return}if(o===2){const m=l?5:r?9:8,g=a.shape("petal");for(let v=0;v<=m*2;v++){const b=v*A/m,x=(v%2?.877:1.046)*t,w=t*(p+.183*k(b*3+1.9)+.136*T(b*2));a.push(g,0,0,0,.5,0,s,.662);const z=a.push(g,k(b)*x,w,T(b)*x,v%2,1,s,v%2?.918:1.17);v&&g.idx.push(z-3,z-2,z)}a.cyl(0,t*.106,0,t*d,t*.193,"pollen",f3,5,d*.872*t,!1);return}const u=o&&r?13:f;for(let m=0;m<u;m++){const g=B*(m+.083*(n()-.5))/u,v=n()-.441,b=t*d*.47,x=(n()-.487)*(.481+(r?.26:0)),w=a.frame(k(g)*b,(n()-.5)*.064*t,T(g)*b,Q(-x,g,.307*v)),z=t*(.868+n()*.249-.52*d),S=t*(l?1.024:c?.629:r?.188:.497)*(.818+.347*n()),M=t*(.624+.371*n()),q=l?3:r?2:4,F=J(s,.742+.419*n()),P=n()*.47+.541;w.patch("petal",F,o===0?q:1,o===0?5:2,(L,C,R)=>{const V=L*2-1,H=k(C*A),N=l?.104:c?.078:h?.081:.042,$=(1-W(V))*N-V*V*N*.514,_=.046+Math.pow(H*.783+k(C*bl)*.64,.757);R.set(V*.5*S*_*(1-.434*C**5)+S*v*C*C*.323,p*M*C+.083*t*k(C*A*1.42+P*.25)*C+S*V*V*C*.198+.052*t*H*(1-P+V*v)+.032*t*C*T(V*A*2+v*3.5),C*z-t*($+.11*V*V)*C**3)},1,1,(L,C)=>.471+.617*k(C*bl)+.091*T(L*A*4)*C)}if(a.loft([[-.072*t,.064*t],[-.037*t,.219*t],[.021*t,.292*t]],"stem",ii,o?5:9),a.loft([[0,d*t],[.129*t,d*t*1.04],[.213*t,d*t*.531],[.23*t,.001*t]],"pollen",c||r?f3:l?16761962:B5,o?6:12,(m,g,v)=>.59+.234*v),!(o||t<.068)){for(let m=0;m<47;m++){const g=Math.sqrt((m+.46)/47),v=d*t*g,b=m*2.39996+.137*n(),x=t*(.223-.112*g*g),w=y(v*k(b),x,v*T(b)),z=J(n()<.232?16499004:m%7?14251543:11093770,.69+.736*n()),S=w.clone().add(y(.023*t*k(b),t*(.012+n()*.062),.026*t*T(b)));a.rod(w,S,t*.027,t*.016,"pollen",z,3,!1),m>=32&&a.rod(S,S.clone().add(y(.013*t*k(b),.017*t,.023*t*T(b))),t*.01,t*.016,"pollen",16106805,3,!1)}for(let m=0;m<7;m++){const g=a.frame(0,-.087*t,0,m*2.4);ks(g,.409*t,.108*t,.192*t,.17*t,.314,n2,2,"leaf")}}}function W5(a,e,t,s){const o=oe(1932+e*311+s*773),i=G5[e],n=e===10?7:6,r=e===8?[16341658,14038374,16423073,16085862]:e===11?[16759820,16748032,16764437]:[16447972,16776954,15725565];for(let c=0;c<n;c++){const l=c*2.4+o()*.62,h=c?.089+.083*c+.123*o():.054,f=r[fe(o()*r.length)]||i,d=(e===10?.091:.133)*(.713+.493*o()),p=c===0?.951+.098*o():.574+.316*o()+.116*(1-h),u=va(l).multiplyScalar(h),m=va(l+bl).multiplyScalar(o()-.5),g=y(u.x,p,u.z),v=y(u.x*.55+m.x*.149,.578*p,u.z*.49+m.z*.132),b=y(u.x*.092,-.082,u.z*.092),x=y(u.x+.616*(o()-.5),.404+o()*.866,u.z+.626*(o()-.5)).normalize(),w=new Te().setFromUnitVectors(y(0,1,0),x),z=o()*49271,S=oe(463+c*23+e*173+s*33);if(!(t===3&&c>3)&&!(t===2&&c>4)){if(t>=2){const M=a.shape("stem"),q=y(-T(l)*.012,0,k(l)*.012),F=a.push(M,b.x+q.x,b.y,b.z+q.z,0,0,ii,.49);a.push(M,b.x-q.x,b.y,b.z-q.z,1,0,ni,.87),a.push(M,g.x,g.y,g.z,.5,1,ni),M.idx.push(F,F+1,F+2)}else{const M=.0058+S()*.0038+t*.0027;a.tube([b,v,g],[M,M*.856,M*.733],"stem",S()<.5?H4:ii,t?3:5);for(let F=1;F<=5;F++){const P=.16+F*.112,L=F*2.419+l,C=.092+(.889-P)*.243,R=P<=.578?b.clone().lerp(v,P/.578):v.clone().lerp(g,(P-.578)/.422),V=a.frame(R.x,R.y,R.z,L),H=C*(e===8?.16:.258),N=1.109*S()-.571,$=C*(S()*.61+.188);if(ks(V,C*.877,H,C*.814,$,N,J(S()>.5?ii:ni,.78+.464*S()),t+1,"leaf"),t===0&&F<4){const D=V.frame(.11155600000000002*H*N*.492,C*.814*.334-$*.334*.334+H*k(A*.334)*.161,C*.877*.334*.908758,(F%2?1:-1)*.767);ks(D,C*.513,C*.183,C*.187,C*.081,.572,n2,2,"leaf")}}const q=a.frame(b.x,.032,b.z,l);for(let F=0;F<(t?2:5);F++){const P=q.frame(0,.015*F,0,F*2.399+.27*S()),L=.166+.293*S(),C=.141+.197*S(),R=.095+S()*.186,V=.043+.039*S(),H=S()*2-1;if(ks(P,C,V,L,R,H,J(F%2?6194735:7704874,.71+S()*.613),t?2:1,"leaf"),F%2===1&&!t)for(const N of[-1,1]){const _=P.frame(.25*V*H*.492,L*.5-R*.5*.5+V*.161,C*.5*.9315,N*.711);ks(_,.151,.021,L*.48,.107,.483*N,6456879,2,"leaf")}}if(c<3){const F=v.clone().add(y(.091*k(l+1.661),p*.34,.151*T(l+.33)));a2(a,v,F,.006,.004,ni,t);const P=a.frame(F.x,F.y,F.z,w);P.loft([[-.027,.003],[-.016,.013],[.003,.019],[.019,.013]],"leaf",ii,7,(L,C,R)=>(L.y+=.011*k(3*C)*R/3,.53+.181*R)),P.ball(0,.016,0,.015,.017,.014,"petal",f,6)}}O5(a.frame(g.x,g.y,g.z,w),e,d*(t===3?1.19:1),f,t,z)}}}function H5(a,e,t){const s=oe(13461+193*t);for(let o=0;o<[11,9,7,5][e];o++){const i=o*2.3999+s()*.279,n=.961-o*.073,r=.327+.191*s()+.18*(1-n),c=.247+n*(.829-.158*s()),l=J(s()>.3?5734192:6850100,.627+.567*s()),h=a.frame(0,0,0,i),f=.113+s()*.089,d=s()*.75-.37,p=m=>y(r*d*m*m,c*(1.873*m-(1.169-.28*n)*m*m),m*r*(.24+m*.809)),u=e===0?13:7;if(e<2){const m=Array.from({length:u+1},(g,v)=>p(v/u));h.tube(m,m.map((g,v)=>.008-.0063*v/u),"stem",H4,e?3:4)}N5(h,e,p,u,f,l)}}function N5(a,e,t,s,o,i){if(e<2){const n=1/s;for(let r=2;r<=s;r++)for(const c of[-1,1]){const l=(r-.673+.141*c)*n,h=o*(.286+.71*k((1.11-l)*A))*(.79+.144*k(r*11.68+c)),f=t(l),d=t(l+.722*n),p=d.clone().sub(f),u=f.clone().lerp(d,.33),m=h*(1+.08*k(r*12.71+3*c)),g=y(c*m,.047*m,.33*m).addScaledVector(p,.728),v=p.clone().normalize().multiplyScalar(ee(.042+m*.112,p.length()*1.02)),b=.166+.273*k(1.793*r+c*3.414),x=J(i,.817+.154*l+.132*k(r*9.126+c*4.82));a.patch("pinna",x,e?1:2,e?3:11,(w,z,S)=>{const M=w*2-1,q=k(A*z)**.642,F=e?1:.904+.096*T(A*(z*11-.133*M)),P=M*(.032+(.59-.153*z)*q*F);S.copy(u).addScaledVector(g,z).addScaledVector(v,P),S.x+=c*m*.04*q,S.y+=m*(.141*q-(.121+.138*b)*z*z+.072*q*(1-M*M)+b*P*z),S.z+=m*(z*z*.084-.038*q*W(M))},1,1,(w,z)=>.529+z*.46+.102*(1-W(2*w-1))+.076*l)}}else a.patch("pinna",i,e===2?2:1,e===2?6:3,(n,r,c)=>{c.copy(t(r));const l=k(A*r)**.665+.081;c.x+=(n-.5)*o*1.27*l,c.y-=(n-.5)**2*.21*l},1,1,(n,r)=>.442+.625*r)}function $5(a,e,t){const s=oe(2113+54*t);for(let o=0;o<[41,27,15,6][e];o++){const i=o*2.399+.479*s(),n=s()**1.45*.252,r=va(i).multiplyScalar(n),c=(.704+s()*.54)*(1-n*1.87),l=.046+.366*s()+.09*n,h=l*(.21+1.12*s()),f=.014+.029*s(),d=i+.79*s()-.46,p=s()>.882,u=J(p?12034894:s()>.39?7574314:6786585,.73+.414*s()),m=s()*2.4-1.21,g=a.frame(r.x,-n*.067,r.z,d);if(e===3){const v=a.shape("blade"),b=g.push(v,-.034,0,0,0,0,u,.43);g.push(v,.034,0,0,1,0,u,.61),g.push(v,.021*m,c-.476*h,l,.5,1,u,1.09),v.idx.push(b,b+1,b+2)}else ks(g,l,f*(e===2?1.433:1),c,h,m,u,e);if(!e&&o<2){const v=y(0,c*.811,0),b=y(0,c+.11,.08);g.tube([y(),v,b],[.003,.002,.001],"stem",11050056,3);for(let x=0;x<8;x++){const w=v.clone().lerp(b,.43+.07*x),z=g.frame(w.x,w.y,w.z,x*2.41);ks(z,.023,.013,.059,.016,.21,14073192,2,"leaf")}}}}function Q5(a,e,t){const s=oe(862+71*t);for(let o=0;o<(e===3?2:3);o++){const i=va(2.468*o+t*.59),n=(.866+.187*s())*(1-o*.154),r=.123+o*.041,c=i.clone().multiplyScalar(o===0?.045:r),l=y(c.x*.66,n*.589,c.z*.629),h=y(c.x,n,c.z),f=new mt(t%2?5387148:4535945),d=new mt(t%2?15976920:11257341),p=e===0?36:e===1?19:6;if(e===3){a.rod(y(),l,.029,.013,"stem",ni,3,!1),a.rod(l,h,.081,.023,"spike",J(9658315,.9),5,!1);continue}if(a.tube([y(),l,h],[.011,.008,.004],"stem",ni,e===0?5:3),e===2){a.loft([[.58*n,.034,.043,l.x,l.z],[.644*n,.077,.073,l.x,l.z],[.81*n,.065,.068,l.x*.449+c.x*.551,l.z*.449+c.z*.551],[n,.008,.012,c.x,c.z]],"spike",10579175,6,(u,m,g)=>(.35+.256*g)*(.911+.114*T(m*2)));continue}for(let u=0;u<p;u++){const m=u/p,g=u*2.3999,v=l.clone().lerp(h,m),b=a.frame(v.x,v.y,v.z,g),x=(.079-.05*m*m)*(e?.983:1),w=f.clone().lerp(d,m**2);b.loft([[-.29*x,.119*x,.391*x,0,.409*x],[-.058*x,.41*x,.447*x,0,.536*x],[.294*x,.473*x,.368*x,0,.628*x],[.541*x,.017*x,.017*x,0,.616*x]],"spike",w,e?4:6,(z,S,M)=>.619+.158*M),(e===0||u%2===0)&&b.patch("petal",J(w,1.181),2,2,(z,S,M)=>{M.set((z-.5)*x*k(A*S)**.41,x*(S*.618+.16),x*(.628+.465*S-.291*W(z-.5)))}),e||b.ball(0,x*.241,x*.975,.138*x,.089*x,.109*x,"pollen",15190426,4)}}if(!(e>1))for(let o=0;o<10;o++){const i=a.frame(0,.111+o*.024,0,o*2.4),n=y(0,.164-.01*o,.157+o*.023);a2(i,y(),n,.004,.003,ni,e);for(let r=0;r<7;r++){const c=i.frame(n.x,n.y,n.z,(r-3)*.656);ks(c,.152,.04,.068,.053,.124,r%3?n2:ii,2,"leaf")}}}function I5(a,e,t){const s=oe(6033+t*124);for(let o=0;o<5;o++){const i=2.39996*o+.42*s(),n=o?.178+.233*s():.064,r=o?.567+.369*s():.981,c=va(i),l=c.clone().multiplyScalar(n).setY(r),h=c.clone().multiplyScalar(.132*n).setY(-.107),f=c.clone().multiplyScalar(.79*n).setY(.465*r),d=(.092+.053*s())*(o?.874:1.054),p=s(),u=p<.17?12726147:p<.38?16625863:p<.7?14381743:16152489,m=s()*B;if(o>=5-e*.43)continue;const g=oe(2264+o*938+t*317),v=o%2?5602600:7433257,b=.0092+.0053*g()+.0037*e;e===3?a2(a,h,l,b,b*.73,v,e):a.tube([h,f,l],[1.21*b,b,b*.684],"stem",v,e?3:5);for(let S=1;S<=[5,4,3,1][e];S++){const M=.118+.139*S,q=e===3?h.clone().lerp(l,.588):M<.465?h.clone().lerp(f,M/.465):f.clone().lerp(l,(M-.465)/.535);for(let F=0;F<2;F++){const P=m+S*1.547+F*A+g()*.18,L=a.frame(q.x,q.y,q.z,P),C=(.118+g()*.105)*(1.218-.436*M),R=C*(.433+g()*.283),V=C*(.236+g()*.819),H=C*(.318+g()*.497),N=g()-.432,$=J(g()>.47?3826718:4355365,.762+g()*.584);if(ks(L,C,R,V,H,N,$,e,"leaf"),!e){const _=G=>y(G*G*R*N*.492,V*G-H*G*G+R*k(G*A)*.161+.002,C*G*(.863+.137*G)),D=[_(0),_(.17),_(.33),_(.5),_(.667),_(.833)];L.tube(D,[.0043,.0036,.0031,.0026,.0021,.0011],"stem",10531909,3)}}}const x=y(.438*c.x+.321*k(m),.626+.37*g(),.441*c.z+.243*T(m)).normalize(),w=new Te().setFromUnitVectors(y(0,1,0),x),z=a.frame(l.x,l.y,l.z,w).frame(0,0,0,m);if(e<2){z.loft([[-.056*d,.028*d],[.073*d,.098*d],[.28*d,.164*d],[.353*d,.218*d]],"stem",9280569,e?4:7),z.loft([[.35*d,.236*d],[.412*d,.171*d],[.323*d,.096*d]],"petal",10229578,e?6:11),z.ball(0,.36*d,0,.09*d,.062*d,.09*d,"pollen",16768123,e?4:7);for(let M=0;M<5;M++){const q=z.frame(0,.352*d,0,B*M/5),F=(.928+.141*g())*d,P=J(u,.836+.24*g());q.patch("petal",P,e?2:5,e?2:5,(L,C,R)=>{const V=L*2-1,H=Math.pow(k(A*C),.59),N=.59*V*(.104+H)+.19*C;R.set(F*N,d*(.134*C+.122*C*C+.104*N+.061*V*V*C+.079*H),F*(.1+C-.102*V*V*C))},1,1,(L,C)=>.217+1.032*j(.01,.527,C)),e||ks(z.frame(0,0,0,M*B/5),.33*d,.112*d,.338*d,.107*d,.367,ii,1,"leaf")}}else{const S=z.shape("petal"),M=z.push(S,0,0,0,.5,0,11019368,.741),q=e===3?5:10;for(let F=0;F<=q;F++){const P=B*F/q,L=d*(e===2&&F%2?.78:1.091),C=z.push(S,L*k(P),(.388+.109*T(3*P))*d,L*T(P),.5+.5*k(P),1,u,1.391);F&&S.idx.push(M,C-1,C)}}}}function Y5(a,e,t){const s=new Ie(0);return a===6?H5(s,e,t):a===7?$5(s,e,t):a===9?Q5(s,e,t):a===12?I5(s,e,t):W5(s,a,e,t),wr(s)}const Kr=9,d3=["凤尾蕨","芒草","波斯菊","羽扇豆","白菊","金鸡菊","长春花"];function _5(a,e,t){const s=gi(a),o=new Int32Array(d3.length*2),i=[],n=(S,M)=>(M-6)*2+(S&1);for(const S of t.values())for(let M=0;M<S.length;M++)o[n(M,S[M][3])]++;const r=Array.from(o,(S,M)=>{const q=6+fe(M/2),F=M%2,P=[0,1,2,3].map(L=>{const C=Y5(q,L,F),R=new Fs(C,s,S);return R.name="草木 · "+d3[q-6]+" "+F+"."+L,R.instanceMatrix.setUsage(Bt),R.instanceColor=new cs(new Float32Array(S*3),3),R.instanceColor.setUsage(Bt),R.frustumCulled=!1,R.visible=!1,R.count=0,L<2&&R.layers.enable(6),e.add(R),R});return{raw:new Float32Array(S*19),levels:P,count:0,pick:[[],[],[],[]]}}),c=new Tt,l=new mt,h=y(),f=new Te,d=y(0,1,0),p=y(),u=oe(440159);for(const[S,M]of t){const[q,F]=S.split(":").map(Number),P=new Float32Array(M.length*Kr);let L=1/0,C=-1/0;for(let R=0;R<M.length;R++){const[V,H,N,$,_,D,G,I]=M[R],Y=n(R,$),Z=r[Y],K=Z.count++,X=E(.765+.597*D,.72,1.583),ie=u()*.34+.84,se=u();L=ee(L,H),C=O(C,H+D);const te=$===6?43:$===7?31:$===9?94:$===12?39:134;P.set([V,H+D*.51,N,Y,K,1/(X*ie),te*(.731+.432*u()),se,$],R*Kr);const ne=$===8||$===12?16773353:$===9?15854335:$===10?16777207:$===11?16774106:16646103;c.compose(h.set(V,H,N),f.setFromAxisAngle(d,G),p.set(_,D,_)),l.set(ne).multiplyScalar(I*($===6?1.341:$===7?.871:1.074)),l.g*=.938+.105*u(),($===8||$===12)&&(l.b*=.691+.538*u(),l.g*=.798+.373*se),$===9&&(l.r*=.813+.441*u(),l.g*=.84+.384*u()),c.toArray(Z.raw,19*K),l.toArray(Z.raw,19*K+16)}i.push({x:(q+.5)*22,z:(F+.5)*22,minY:L,maxY:C,values:P})}const m=y(0,1e6),g=y(1,0,0),v=y();let b=-1,x=0,w=0;const z=(S,M)=>{const q=S.levels[M],F=S.pick[M],P=S.raw;if(q.visible=!!(q.count=F.length),!q.visible)return;const L=q.instanceMatrix.array,C=q.instanceColor.array;for(let R=0;R<F.length;R++){const V=F[R]*19;for(let H=0;H<16;H++)L[16*R+H]=P[V+H];C[R*3]=P[V+16],C[R*3+1]=P[V+17],C[R*3+2]=P[V+18]}q.instanceMatrix.clearUpdateRanges(),q.instanceMatrix.addUpdateRange(0,16*q.count),q.instanceColor.clearUpdateRanges(),q.instanceColor.addUpdateRange(0,3*q.count),q.instanceMatrix.needsUpdate=q.instanceColor.needsUpdate=!0};return S=>{const M=a.cam;M.getWorldDirection(v);const q=Math.tan(M.fov*A/360)/M.zoom,F=q*ae(1,M.aspect);if(b===a.quality&&x===a.density&&W(F-w)<.033&&m.distanceToSquared(S)<.087&&v.dot(g)>.9973)return;m.copy(S),g.copy(v),b=a.quality,x=a.density,w=F;for(const _ of r)for(const D of _.pick)D.length=0;const P=E(.519/O(.1,q),.817,1.76),L=(.812+.188*x)*P,C=[1.362,2.419,3.032,3.726][b]*L,R=[3.653,5.264,7.533,9.128][b]*L,V=[8.223,12.877,16.49,20.19][b]*L,H=[.437,.653,.819,1][b],N=T(.174+Math.atan(F)),$=[.638,.812,.951,1][b]*ee(1.07,x);for(const _ of i){const D=_.x-S.x,G=_.z-S.z,I=.5*(_.minY+_.maxY)-S.y,Y=16+.5*(_.maxY-_.minY),Z=Math.sqrt(D*D+I*I+G*G);if(Z>160*H+Y||D*v.x+I*v.y+G*v.z<Z*N-Y-3.12)continue;const K=_.values;for(let X=0;X<K.length;X+=Kr){const ie=K[X]-S.x,se=K[X+1]-S.y,te=K[X+2]-S.z,ne=Math.sqrt(ie*ie+se*se+te*te);if(ne>H*K[X+6]||ie*v.x+se*v.y+te*v.z<ne*N-1.939)continue;const ce=K[X+3],me=K[X+7],le=ne*K[X+5];if(le>R&&me>$*(1-.718*j(17,84,le)))continue;const ve=le<C?0:le<R?1:le<V?2:3;r[ce].pick[ve].push(K[X+4])}}for(const _ of r)for(let D=0;D<4;D++)z(_,D)}}function N4(a,e,t,s,o){const i=o>0?56:0,n=2*i+1,r=o>0?i/o:1,c=new Float32Array(n*n).fill(-1/0),l=y(),h=y(),f=y();for(const{key:d,model:p,slots:u}of a.groups.values())if(["bank","moss","ledge","granite","gneiss","strata"].includes(d))for(const m of u){const g=m.r;if(!(g<.24||W(e-m.x)>g+o||W(s-m.z)>g+o||m.y-g>t+1.4||m.y+g<t-3.5))for(const v of p.parts){const b=v.lods[0],x=b.getAttribute("position"),w=b.index,z=w?w.count:x.count;for(let S=0;S<z;S+=3){l.fromBufferAttribute(x,w?w.getX(S):S).applyMatrix4(m.m),h.fromBufferAttribute(x,w?w.getX(S+1):S+1).applyMatrix4(m.m),f.fromBufferAttribute(x,w?w.getX(S+2):S+2).applyMatrix4(m.m);const M=O(0,i+Math.ceil((ee(l.x,h.x,f.x)-e)*r)),q=ee(n-1,i+fe((O(l.x,h.x,f.x)-e)*r));if(q<M)continue;const F=O(0,i+Math.ceil((ee(l.z,h.z,f.z)-s)*r)),P=ee(n-1,i+fe((O(l.z,h.z,f.z)-s)*r));if(P<F)continue;const L=h.x-l.x,C=h.z-l.z,R=f.x-l.x,V=f.z-l.z,H=L*V-C*R;if(!(W(H)<1e-9))for(let N=F;N<=P;N++)for(let $=M;$<=q;$++){const _=e+($-i)/r-l.x,D=s+(N-i)/r-l.z,G=(_*V-D*R)/H,I=(L*D-C*_)/H;if(G<0||I<0||G+I>1)continue;const Y=l.y+G*(h.y-l.y)+I*(f.y-l.y);Y<=t+1.4&&(c[N*n+$]=O(Y,c[N*n+$]))}}}}return(d,p)=>{const u=E(i+Math.round((d-e)*r),0,n-1),m=E(i+Math.round((p-s)*r),0,n-1);return O(pe(d,p),c[m*n+u])}}function X5(a,e,t,s,o,i){const{x:n,y:r,z:c,scale:l,angle:h}=s,f=N4(t,n,r,c,l*3.44),d=f(n,c);s.y=ee(r,d-.026*l);const p=l*(o==="pine*"?.62:o==="oak*"?.81:1.08),u=oe(Math.round(n*41+c*19+h*3456)),m=new Ie,g=J(o==="pine*"||o==="oak*"?15391683:13022887,.867).multiply(s.tint),v=6+fe(4*u());for(let x=0;x<v;x++){let w=function($){const _=$?[V[$]]:V,D=$?[H[$]*.684]:H,G=u()>.5?1:-1,I=$?11:22;for(let te=1;te<=I;te++){const ne=te/I,ce=$?$/22+ne*(.333+.224*N):ne,me=p*(F*ce*ce+.119*ce*k(ce*9+P)+($?G*ne*(.527+.14*k(ne*4)):0)),le=p*(.13+(q-.13)*ce),ve=n+S*le-M*me,xe=c+M*le+S*me,ye=f(ve,xe),ue=_[_.length-1],ge=L*($?.59:1)*(.04+.96*(1-ne)**.86)*(.98+.09*k(P+ne*13)),Ve=ge*(.044+.193*k(P+5*ce)),De=ye+Ve-.17*p*j(.678,1,ne),qe=$?U(_[0].y,De,j(0,.34,ne)):U(s.y+C,De,j(-.035,.457,ne));if((ye<ue.y-.375*p&&ce>.451||we(ve,xe)>.41)&&te>1){const Fe=ue.clone();Fe.y=ee(Fe.y,f(Fe.x,Fe.z))-.21*p,_.push(Fe),D.push(.013*p);break}_.push(y(ve,qe,xe)),D.push(ge)}$||(N=(_.length-1)/22);const Y=_[_.length-1];if(Y.y=ee(Y.y,f(Y.x,Y.z)-.105*p),_.length<=2)return;const Z=new Ct(_),K=_.length-1,X=K*2,ie=[],se=[];for(let te=0;te<=X;te++){const ne=te/X,ce=Z.getPoint(ne),me=ee(K-1,fe(ne*K)),le=U(D[me],D[me+1],ne*K-me);if(te>1&&te<X-1){const ve=Z.getPoint((te-1.6)/X),xe=Z.getPoint((te+1.6)/X);ce.y=U(ce.y,(ve.y+xe.y)*.5,.639)}ie.push(ce),se.push(le)}m.tube(ie,se,i,g,$?5:9)};const z=h+(x+.49*u())*B/v,S=T(z),M=k(z),q=1.44+u()*1.41,F=(u()-.5)*.76,P=u()*B,L=p*(.167+u()*.129),C=p*(1.047+u()*.853),V=[y(n+S*p*.13,s.y+C,c+M*p*.13)],H=[L*.694];let N=1;w(0),V.length>12&&w(7+fe(4*u())),V.length>18&&u()>.49&&w(13+fe(3*u()))}const b=new vt(m.shape(i).geometry(),gr(a,i));return b.name="盘根 · "+o,Nl(b),e.add(b),b}const $4=1,Q4="skyfall.shijing.slot.1",I4="skyfall.shijing.options.1",ba=a=>a==="old"?"父亲旧剑":"照水",yl=a=>a==="blade"?"裂石":"回风",r2=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!0,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),Yi=()=>({schema:$4,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:qt.slice(0,6).map(a=>a.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),Me=(a,e)=>a.flags.includes(e),St=(a,e)=>{a.includes(e)||a.push(e)},or=a=>["petal","bamboo","spring"].filter(e=>Me(a,e)).length,Zt=a=>110+(a.level-1)*14+bt(a,"root")*10+bt(a,"hp"),_s=a=>92+(a.level-1)*5+bt(a,"step")*4+bt(a,"energy"),R0=a=>68+(a.level-1)*6+bt(a,"soul")*5+bt(a,"mp"),ya=a=>60+(a.level-1)*6+bt(a,"root")*4+bt(a,"poise"),Kn=a=>3+Number(Me(a,"salve"))+Number(Me(a,"cup")),xa=a=>a.level>=10?1/0:58+25*a.level+3*(a.level-1)**2,c2=a=>14+(a.level-1)*2+bt(a,"force")+bt(a,"attack")+(a.weapon==="old"?a.oldRank*4:6+a.waterRank*4),Y4=(a,e)=>{const t=e==="old"?a.oldRank:a.waterRank;return{copper:22+t*18,ore:1+t}},K5=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],V1=a=>fe(a/3600)+" 时 "+String(fe(a/60)%60).padStart(2,"0")+" 分";function Zr(a){if(!a||typeof a!="object")return!1;const e=a;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function Z5(){try{return _4(localStorage.getItem(Q4))}catch{return null}}function _4(a){try{if(!a)return null;const e=JSON.parse(a);if(!e||e.schema!==$4||!Zr(e.loc)||!e.updated)return null;const t=Yi();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:O(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(n=>typeof n=="string"&&n.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=E(fe(t.level),1,10),t.chapter=E(fe(t.chapter),0,5),Zp(t),t.quick=E(fe(t.quick),0,3),t.hp=E(t.hp,1,Zt(t)),t.mp=E(t.mp,0,R0(t)),t.doses=E(fe(t.doses),0,Kn(t)),t.charge=E(t.charge,0,100),t.oldRank=E(fe(t.oldRank),0,3),t.waterRank=E(fe(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&Me(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),Zr(e.pin)&&(t.pin=s(e.pin)),Zr(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),St(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function X4(a){try{return a.updated=Date.now(),localStorage.setItem(Q4,JSON.stringify(a)),!0}catch{return!1}}function J5(){const a=r2();try{const e=JSON.parse(localStorage.getItem(I4)||"{}");for(const t of Object.keys(a))typeof e[t]==typeof a[t]&&Object.assign(a,{[t]:e[t]});a.gamma=E(a.gamma,.65,1.5),a.zoom=E(a.zoom,2,6),a.view=E(a.view,40,74),a.scale=E(a.scale,.6,1.5),[0,30,45,60,90,120].includes(a.fps)||(a.fps=0),a.bloom=E(a.bloom,0,2),a.vignette=E(a.vignette),a.foliage=E(a.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(a.weather)||(a.weather="auto"),a.quality=E(Math.round(a.quality),0,3),a.deadzone=E(a.deadzone,.04,.34),["hybrid","hold","toggle"].includes(a.sprint)||(a.sprint="hybrid"),a.sensitivity=E(a.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])a[t]=E(a[t])}catch{}return a}function K4(a){try{localStorage.setItem(I4,JSON.stringify(a))}catch{}}const $e=(a,e,t,s,o,i=2.31,n=0,r="surface")=>({id:a,name:e,kind:t,x:s,z:o,range:i,yaw:n,zone:r}),S0=[$e("father","林铁匠","person",10.98,-6,2.94,.18),$e("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),$e("seller","阿芷","person",-7.3,-4.57,2.59,2.37),$e("hunter","顾山","person",-93.9,-87.2,2.88,4.57),$e("guide","白衣客","person",-1.7,-99.3,3.12,2.53),$e("well","古井","well",0,0,3.72),$e("home","枫下","circle",3.26,5.36,2.31,.08),$e("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),$e("forest","听竹亭","circle",53.43,34.42,2.4,.12),$e("pass","山门","circle",6.11,-86.12,2.4,.14),$e("summit","望云台","circle",-90.2,-105.96,2.4,.39),$e("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),$e("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),$e("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),$e("bamboo","竹节里的浊痕","seal",45.98,60.21,2.42,.16),$e("spring","潭边的浊痕","seal",-46.45,-26.01,2.61,-.32),$e("bridgeBox","桥下旧匣","chest",-43.5,22.23,2.38,.271),$e("walkBox","栈道木箱","chest",54.12,-82.29,2.26,-.528),$e("peakBox","石台上的旧匣","chest",-27.25,-122.7,2.33,3.02),$e("cliffBox","峡谷木箱","chest",138.14,-126.49,2.45,-1.52),$e("valleyBox","临崖药箱","chest",6.56,79.67,2.59,.11),$e("brookBox","樵夫的木箱","chest",69.16,-6.81,2.44,-1.89),$e("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),$e("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),$e("anvil","铁砧","forge",11.41,-6.99,2.27,.17),$e("gate","界碑","monument",118.14,-168.32,2.62,2.31),$e("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),$e("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),$e("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[a,[e,t]]of[[-7.7,9.22],[-24.62,11],[-58.77,35.22],[-77.97,53.46],[-101.4,61.5],[30.92,8.49],[54.04,23.5],[44.36,51.31],[53.88,72.76],[29.59,90.5],[-46.54,-37.99],[-26.02,-19.35],[6.89,-41.99],[-6.51,-57.5],[-97.99,-63.26]].entries())S0.push($e("herb"+a,"青心草","herb",e,t,2.01,a*1.5));for(const[a,[e,t]]of[[-19.4,7.45],[-46.1,-27.4],[-70.54,38.39],[32.89,3.98],[57.61,13.15],[-3.02,-29.02],[-7.57,-64.5],[-70.07,-123.16],[26.5,-84.33],[72.92,-127.75],[134.04,-138.48],[-47.72,78.97],[-3.38,-6.35],[2.24,-42.29]].entries())S0.push($e("ore"+a,"赤铜矿","ore",e,t,2.18,.12*a,a>=12?"under":"surface"));const e6=S0.filter(a=>a.zone==="surface"&&["herb","ore","seal","chest"].includes(a.kind));function Z4(a,e){let t=4;for(const s of e6){const o=s.x-a,i=s.z-e;t=ee(t,o*o+i*i)}return Math.sqrt(t)}const it=Object.fromEntries(S0.map(a=>[a.id,a])),Jr=S0.filter(a=>a.kind==="circle"),t6=S0.filter(a=>a.kind==="seal"),u0=(a,e,t,s,o,i=9,n="surface")=>({id:a,name:e,kind:t,x:s,z:o,range:i,zone:n}),kr=[u0("petal","失心樵夫","shade",-78.25,50.67,7),u0("spring","失心渔夫","shade",-48,-29.32,7.3),u0("bamboo","失心猎户","shade",47.44,56.18,7.1),u0("hill","山匪","duelist",-5.44,-61.15,8),u0("brook","山匪","duelist",66,-6.21,7.8),u0("wild","失心猎户","shade",-98.91,-68.22,7.3),u0("upper","浊影剑客","duelist",76.39,-134.58,7.3),u0("step","山匪","duelist",-27.87,-124.41,7.6),u0("cliff","浊影剑客","duelist",136.5,-130,7.5),u0("valley","失心樵夫","shade",-19.13,86.9,8.4),u0("lake","失心渔夫","shade",-46.27,70.39,7.9),u0("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),u0("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),u0("boss","黑衣人","boss",1.44,-104.9,12.5)],ir=Object.fromEntries(kr.map(a=>[a.id,a])),s6=S0.filter(a=>a.kind==="herb"),p3=S0.filter(a=>a.kind==="chest");function Fa(a,e){return e.id==="father"?a.chapter<4:e.id==="guide"||e.id==="memory"?a.chapter>=4:e.kind==="seal"?!Me(a,e.id):e.kind==="blade"?!Me(a,"riverSword"):e.kind==="herb"||e.kind==="ore"?!a.opened.includes(e.id):!0}const J4={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function ec(a,e){let t=1/0,s;for(const o of e){const i=Ce(a.loc,o)+(a.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function Qs(a,e=a.target){let t=e==="main"?K5[a.chapter]:J4[e],s="",o="",i=null,n=!1;if(e==="main")switch(a.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=it.father;break;case 1:{const r=t6.filter(l=>!Me(a,l.id)),c=ec(a,r);o="平息浊痕  "+or(a)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=c||it.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=it.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=ir.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=it.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=Me(a,"ember")?null:it.memory,n=!0}else if(e==="herbs"){n=Me(a,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const r=Me(a,"needHerbs")&&a.herbs<3;o=n?"药葫芦已扩充":r?"采青心草  "+a.herbs+" / 3":"拜访姜婆婆",i=n?null:r&&ec(a,s6.filter(c=>Fa(a,c)))||it.aunt}else if(e==="letter")n=Me(a,"letterDone"),o=n?"家书已送达":Me(a,"answer")?"将回信带给阿芷":Me(a,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=n?null:Me(a,"letter")&&!Me(a,"answer")?it.hunter:it.seller;else if(e==="spring")n=Me(a,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=n?"已取得照水":a.loc.zone==="surface"?"沿古井下到暗河":a.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=n?null:a.loc.zone==="surface"?it.well:a.cleared.includes("watcher")?it.blade:ir.watcher;else if(e==="vista"){const r=Ke.filter(c=>!a.seen.includes(c.id));n=!r.length,o="踏访石井村  "+(13-r.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=ec(a,r.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:n}}function nr(a){const e=a.pin||Qs(a).dest;return!e||e.zone===a.loc.zone?e:a.loc.zone==="under"?it.rope:it.well}const A0=(a,e,t,s,o,i,n,r=54)=>({place:T1[a],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:n,fov:r}),zs=[A0("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),A0("well",-1.396,1.583,-8.89,-.125,2.59,13.98,61),A0("smith",6.54,-1.4,2,.048,2.97,11.59,56),A0("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),A0("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),A0("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),A0("bamboo",44.03,52.55,160,.059,2.96,12.64,57),A0("walk",75.13,-104.4,164,-.079,3.02,9.27,56),A0("rope",75.89,-117.76,69,.027,3.04,11.32,59),A0("brook",37.31,15.49,36,.004,2.94,10.37,56),A0("valley",-15.3,73.69,16,-.188,2.9,14.23,59),A0("road",1.74,-75.25,-5,.192,3.02,11.63,58),A0("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)],o6=[[.52,.687,.802],[.621,.836,.968],[.742,.769,.591],[.829,.99,.721],[1.69,1.004,.503],[2.956,.828,.439]];function i6(a,e,t,s){const o=s.clone();if(a.startsWith("cane")){const f=.914+.123*je(e*.36,t*.36);return o.multiply(new mt(.942*f,f,f*1.04))}if(a.endsWith("*")||a.startsWith("cherry"))return o;const i=oe(177+fe((e+189)*263+t*3961)),n=.477+.31*je(.061*e+3.9,t*.072)+.272*je(.126*e,t*.217)+.42*(i()-.5),r=e>28&&t<20&&t>-95||e<-72&&t<16,c=a.startsWith("maple"),l=a.startsWith("pine");if(c)return o.multiply(new mt(.818+.28*i(),n>.681?5.82:n>.407?2.38:.721,.553+.48*i()));if(l)return o.multiply(new mt(.577+.44*i(),.687+.284*i(),.763+.29*i()));const h=r&&n>.657?n>.768?5:4:ee(3,O(0,fe(n*4)));return o.multiply(new mt(...o6[h]))}function n6(a,e){const t=oe(818527),s=[...S0,...kr].filter(n=>n.zone==="surface"),o=zs.map(n=>({...n,dx:k(n.yaw),dz:-T(n.yaw),y:pe(n.x,n.z)+1.58}));function i(n,r,c,l){if(ae(n,r)<25.5||e0(Y0,n,r)>.071||we(n,r)>.033||pn(n,r)>.04)return;const h=pe(n,r);if(h<_e(n,r)+.24||Qt(n,r)>1.39||at(n,r,.89))return;const f=.46+c*.89;if(!(we(n+f,r)+we(n-f,r)+we(n,r+f)+we(n,r-f)>.071||a.blocked(n,r,h,1.31*c+.41))){for(const d of s)if((n-d.x)**2+(r-d.z)**2<(d.range*.81+c*2.94)**2)return;for(const d of o){const p=n-d.x,u=r-d.z,m=p*d.dx+u*d.dz;if(!(m<-7||m>46)&&(p*p+u*u<(2.67+3.89*c)**2||m>0&&W(p*d.dz-u*d.dx)<2.89*c+m*.253&&h+c*8>d.y+d.pitch*m-.6))return}W(n+55)<11&&r>-52&&r<-23||W(n+85)<8&&r>39&&r<58||W(n+32)<9&&r>20&&r<33||W(n)<11&&r>35&&r<106||e(l,n,h-c*(.091+.084*Qt(n,r)),r,c)}}for(const[n,r,c,l,h,f,d,p]of[[-113,4,5,15,.16,23,.872,.46],[-100,-14,12,5,-.13,19,.83,.631],[-97,6,8,3,-.34,14,.651,.58],[-113,24,7,2,-.26,11,.59,.279],[-123,52,5,16,.024,21,.923,.41],[-120,73,3,11,-.36,13,.804,.481],[-89,74,9,6,.267,16,.66,.494],[-78,60,3,9,.19,13,.655,.26],[-90,19,9,3,-.286,14,.721,.684],[-74,3,6,3,-.41,12,.71,.52],[-64,-16,5,9,-.418,18,.722,.31],[-73,-24,7,4,-.06,18,.87,.36],[-60,9,7,3,.38,13,.653,.581],[-48,2,4,11,-.169,14,.547,.24],[-47,16,3,5,.111,9,.56,.093],[-56,35,5,3,-.32,9,.506,.191],[-44,43,7,3,.64,12,.553,.29],[-67,44,4,4,.22,8,.512,.521],[-57,70,7,3,.08,12,.598,.239],[-83,31,4,8,-.2,9,.452,.22],[-120,-52,11,36,.061,47,.966,.284],[-97,-46,17,15,.265,51,.827,.487],[-39,-47,9,8,-.418,23,.713,.46],[-17,-53,5,17,.26,28,.674,.331],[15,-47,6,14,-.27,25,.778,.37],[20,29,8,6,.322,17,.627,.368],[-13,33,11,3,-.07,15,.547,.074],[-35,69,16,6,.29,27,.753,.493],[31,2,4,14,.13,18,.669,.32],[43,-16,7,18,.097,46,.777,.653],[57,-13,11,18,.497,49,.746,.572],[71,-23,12,19,.871,46,.833,.749],[91,-39,28,11,-.712,65,.921,.522],[84,-65,28,13,-.15,53,.781,.537],[50,-44,12,21,.381,50,.941,.34],[122,-85,12,26,.213,63,.991,.472],[-27,-116,17,8,-.038,41,.86,.377],[-75,-92,6,19,.081,22,.652,.147],[-108,-99,9,32,.136,34,.816,.433],[27,-104,15,12,.01,33,.734,.381]])for(let u=0;u<f;u++){const m=B*t(),g=Math.sqrt(t()),v=c*T(m)*g,b=l*k(m)*g,x=t()<.32*p?"maple":t()<.119&&p<.3?"cherry":t()<.183+.57*p?"oak":"pine",w=d*(.522+.787*t())*(x==="cherry"?.814:1);i(n+v*T(h)-b*k(h),r+v*k(h)+b*T(h),w,x)}}const ef=a=>new Ct(a,!1,"catmullrom",.416),a6=y(0,1,0),r6=y(0,0,1);function c6(a,e,t,s,o,i,n){const r=e.length>6,c=ef(e),l=e.length-1,h=t[0]>.13,f=r?s>=10?32:14:s>=8?11:s>=6?8:5,d=r?s>=10?9:4:s>5?5:2,p=l*d,u=a.shape(o),m=u.start,g=y(),v=y(),b=y(),x=y(),w=y(),z=y(),S=y();let M=0;const q=o==="pine"?.47:.62,F=O(1,Math.round((r?t[1]:t[0])*B*q*.834));for(let P=0;P<=p;P++){const L=P/p,C=L*l,R=ee(l-1,fe(C)),V=C-R,H=U(t[R],t[R+1],V);c.getPoint(L,x),c.getTangent(L,w),P===0&&g.crossVectors(w,W(w.z)>.917?a6:r6).normalize(),v.crossVectors(w,g).normalize(),g.crossVectors(v,w).normalize(),P>0&&(M+=S.distanceTo(x)),S.copy(x);const N=r?1-j(.025,1.559,x.y):0,$=r?.121:.144,_=n+.44*k(L*3.921)+.37*L,D=r?0:Math.exp(-(((M-t[0]*2.32)/(.039+1.41*t[0]))**2)),G=1+.28*D,I=Math.sin(V*A);z.copy(g).multiplyScalar(k(C*8.332+n)).addScaledVector(v,T(C*7.824+n*.41)),x.addScaledVector(z,(r?.084:.14)*H*I);for(let Y=0;Y<=f;Y++){const Z=Y*B/f,K=Z+_,X=.37*T(5*K+.31*L)+.451*T(3*K+1.712)+.21*k(2*Z-.71+n),ie=k(11*Z+1.66*_),se=X*$+.017*ie+.031*k(7.46*C+Z*5+n),te=.164*N*O(0,T(8*Z+n+.157*M)),ne=H*G*(1+se+te),ce=H*(.021*k(3*K+5*L)+.046*k(8*Z-3.71*C));b.copy(x).addScaledVector(g,ne*T(Z)).addScaledVector(v,ne*k(Z)).addScaledVector(w,ce);const me=(.91+.181*X+.021*ie-.196*N)*(1-.166*D),le=h&&r?Y/f*F/q:Z*O(.029,t[0]*.64);if(a.push(u,b.x,b.y,b.z,le+.077*n+.031*k(C*.81+Z*2),M+.373*n+ce,i,me),Y&&P){const ve=m+P*(f+1)+Y,xe=ve-f-2;u.quad(xe,xe+1,ve,ve-1)}}}}const tf=6373940,sf=8741188,Zn=6977587,l6=6658104,h6=3502920,u3=["青冈","槭树","松针","翠竹","朱枫","桃枝"],Kt=(a,e=0)=>y(k(a),e,T(a)),xl=y(0,1,0),of=(a,e,t,s=0,o=0)=>a.frame(e.x,e.y,e.z,Q(-s,t,o));function on(a,e){const t=E(e)*(a.length-1),s=Math.min(a.length-2,fe(t));return a[s].clone().lerp(a[s+1],t-s)}function nn(a,e,t,s,o){if(o===4)return;if(o>=2){if(o===3&&t<.0031)return;const n=a.shape("twig");for(let r=1;r<e.length;r++){const c=e[r-1],l=e[r],h=t*(1-.47*(r-1)/e.length),f=y().subVectors(l,c).normalize().cross(y(.47,1,.29)).normalize().multiplyScalar(h*(o===3?1.66:1.31)),d=a.push(n,c.x-f.x,c.y-f.y,c.z-f.z,0,0,s,.684);a.push(n,c.x+f.x,c.y+f.y,c.z+f.z,1,0,s,.935),a.push(n,l.x-f.x*.617,l.y-f.y*.617,l.z-f.z*.617,0,1,s,.741),a.push(n,l.x+f.x*.617,l.y+f.y*.617,l.z+f.z*.617,1,1,s,.978),n.quad(d,d+1,d+3,d+2)}return}const i=e.map((n,r)=>t*(1-.836*r/(e.length-1)));a.tube(e,i,"twig",s,o?3:t>.01?6:4)}function nf(a,e,t,s,o,i,n,r){const c=n===3,l=e*s,h=e*o*.083,f=c?"cane":"leaf";if(c&&r===2){const p=a.shape(f),u=a.push(p,0,0,0,.5,0,i,.539),m=t*.539;a.push(p,-.74*m,.103*l-.344*m*o,e*.287,0,.287,i,.846),a.push(p,.96*m,.111*l+.17*m*o,e*.314,1,.314,i,.956),a.push(p,-.58*m+.54*h,.411*l-.411*m*o,e*.657,0,.657,i,.972),a.push(p,.473*m+.57*h,.48*l+.517*m*o,e*.693,1,.693,i,1.082),a.push(p,h,l,e,.5,1,i,1.177),p.idx.push(u,u+2,u+1,u+1,u+2,u+3,u+2,u+4,u+3,u+3,u+4,u+5);return}if(r>=2){const p=a.shape(f),u=a.push(p,0,0,0,.5,0,i,.53),m=t*.62;a.push(p,-m,.23*l-m*o*.24,e*.465,0,.465,i,.854),a.push(p,h,l,e,.5,1,i,1.21),a.push(p,m,.23*l+m*o*.24,e*.46,1,.46,i,1),p.quad(u,u+1,u+2,u+3);return}const d=r?3:c?7:6;a.patch(f,i,r?1:2,d,(p,u,m)=>{const g=p*2-1,v=o*(u-.24),b=k(A*u)**(c?.88:.711),x=c?.033+b*(1.136-.287*u):.041+b*(.756+.417*u),w=g*t*.5*x,z=u*(u-.138)*1.16;m.set(w*T(v)+h*u*u,l*z+w*k(v)+t*b*(.172-.187*W(g)-.073*g*g),e*u-t*.063*b*W(g))},1,1,(p,u)=>.597+.451*u+.129*k(A*u)+.094*(p-.64))}function f6(a,e,t,s,o,i){const n=a.shape("lobe"),r=a.push(n,0,0,0,.5,.094,o,.589),c=i===2?5:7,l=(c-1)*.5;let h=-1;for(let f=0;f<c;f++){const d=(f-l)/l,p=d*1.793,u=e*(1-.493*d*d)*(.939+.096*T(9.4*d+s*5.83)),m=i===0?8:i===1?4:2;for(let g=0;g<=m;g++){if(f>0&&g===0)continue;const v=g/m*2-1,b=W(v),x=1-b,w=p+v*(.897/l),z=i===0?g%2?.062:-.022:0,S=x===1?1:.293+.632*x**.632+z,M=u*S,q=M*k(w),F=M*T(w),P=t*(.618*F*F-.484*q*q)/e+.129*M*(1-1.413*b)+s*q*F/e*.372+M*k(w*6.2+s)*.069,L=a.push(n,q,P,F,.5+.495*q/e,.094+.89*F/e,o,.718+.345*M/e+.126*k(w*3.16)+.061*x);h>=0&&n.idx.push(r,h,L),h=L}}n.idx.push(r,h,r+1)}function m3(a,e,t,s,o){const i=oe(o);if(s){const c=a.shape("floret"),l=s>=2?5:15,h=a.push(c,0,0,0,.5,0,14645636,.917);for(let f=0;f<=l;f++){const d=f*B/l,p=f%3||l===5?e*1.029:e*.663,u=a.push(c,p*k(d),p*(.331+.195*k(2*d)),p*T(d),f%2,1,t,1.17+.136*T(d));f&&c.idx.push(h,u-1,u)}return}for(let c=0;c<5;c++){const l=-.27+.461*i(),h=a.frame(0,0,0,Q(l,c*B/5,.217*(i()-.43))),f=e*(1.097+i()*.183),d=(.874+.178*i())*e;h.patch("floret",t,4,4,(p,u,m)=>{const g=p*2-1,v=.065+.676*k(A*u*.921)**.861+.392*u,b=u*d*(1-.26*g*g*u-.112*(1-W(g))**4*u**4);m.set(.5*g*v*f,e*(.126*u+.209*u*u+.124*g*g*u+.027*k(u*18+g)),b)},1,1,(p,u)=>.525+.63*k(A*u*.548)+.082*p)}const n=a.shape("pollen"),r=a.push(n,0,e*.286,0,.5,.5,16760640,1.32);for(let c=0;c<=7;c++){const l=c*B/7,h=a.push(n,e*.267*k(l),e*.172,e*.267*T(l),c%2,0,16225579);c&&n.idx.push(r,h-1,h)}if(i()<.648)for(let c=0;c<7;c++){const l=c*B/7,h=y(e*.291*k(l),e*(.412+.158*i()),e*.291*T(l));a.rod(y(),h,e*.017,e*.031,"pollen",16765780,3,!1)}}function ar(a,e,t,s,o,i,n){const r=a.shape("crown"),c=t.clone().sub(e);if(c.lengthSq()<1e-7)return;const l=c.clone().normalize(),h=y().crossVectors(l,W(l.y)>.947?y(0,0,1):xl).normalize().applyAxisAngle(l,n),f=h.clone().cross(l).normalize();f.y<0&&f.negate();const d=(b,x,w,z)=>{const S=e.clone().addScaledVector(c,b).addScaledVector(h,x*s).addScaledVector(f,w*o);return a.push(r,S.x,S.y,S.z,.5+.5*x,b,i,z)},p=d(.543,.118,.801,.958),u=d(0,0,-.601,.411),m=d(.48,-1,.061,.756),g=d(1,.13,-.108,1.177),v=d(.693,.92,-.48,1.027);r.idx.push(u,m,p,m,g,p,g,v,p,v,u,p)}function d6(a,e,t){const s=.724+.17*t(),o=.377+.181*t(),i=[y(),y(.017,.07,s*.249),y(-.027,.114-.21*o,s*.581),y(.044,.129-.539*o,s*.809),y(.056,.159-o,s)];if(e===4){ar(a,i[0],i[4].clone().add(y(.123,-.211,.271)),.383,.294,J(l6,.775),.07),ar(a,i[1],i[3].clone().add(y(-.194,-.094,.238)),.346,.242,J(h6,.89),-.592);return}nn(a,i,.0051,J(Zn,.722),e);for(let n=0;n<9;n++){const r=(n+.914)/10,c=on(i,r),l=(n%2?1:-1)*(.489+t()*.723),h=.122+t()*.184+.088*k(A*r),f=Kt(l,.351-r*.76).multiplyScalar(h).add(c),d=c.clone().lerp(f,.584).add(y(.021,.058,.016)),p=[c,d,f];nn(a,p,.00298,J(Zn,.794),e);for(let u=0;u<7;u++){const m=on(p,.173+u*.136),g=l+(u===6?0:(u%2?1:-1)*(.371+t()*.931)),v=t()*.72-.614-.21*r,b=.117+.133*t(),x=b*(.129+t()*.114),w=J(t()>.141?t()>.5?5608775:3962941:10136899,(.58+.572*t())*(.736+.286*r)),z=-.119-.414*t(),S=t()*1.87-.938,M=t()*1.673-.841;if(e===3&&u%3!==0||e===2&&u%3===1)continue;const q=of(a,m,g,v+.358,M);nf(q,b*(e===3?1.242:1),x*(e===3?2.342:e===2?1.542:1),z,S,w,3,e)}}}function p6(a,e,t){for(let s=0;s<10;s++){const o=s*2.3999+.389*t(),i=.648+.378*t(),n=.093+.289*t(),r=Kt(o+.271,-.051).multiplyScalar(i*.429),c=Kt(o,n).multiplyScalar(i),l=[y(),r,r.clone().lerp(c,.527).add(y(0,-.069,0)),c];nn(a,l,.011,tf,e),e===4&&ar(a,l[1].clone().multiplyScalar(.41),c.clone().addScaledVector(Kt(o,.614),.323),.364,.246,J(s%2?5402165:6521654,.939+.168*k(s*7.72)),.416*T(s*1.31));for(let h=0;h<9;h++){const f=.248+h*.089,d=on(l,f),p=o+(h%2?1:-1)*(.524+.934*t()),u=Kt(p,.49+.713*t()).multiplyScalar(.121+.16*t()).add(d),m=d.clone().lerp(u,.598);m.y-=.037;const g=[d,m,u];nn(a,g,.0054,sf,e);const v=oe(t()*572811),b=J(t()>.432?6454830:4350762,.673+.478*t());if(e===4)continue;const x=[43,26,14,8][e];for(let w=0;w<x;w++){const z=.32+.68*(w/x),S=on(g,z),M=p+w*2.4+.26*v(),q=(.074+.117*v())*(1-.169*z),F=Kt(M).multiplyScalar(q);F.y=q*(.197+v()*.92),F.addScaledVector(Kt(p),q*.31);const P=S.clone().add(F),L=[.0048,.0081,.0143,.0242][e]*(.761+.447*v()),C=T(M)*L,R=-k(M)*L,V=a.shape("needle"),H=w%5===0?J(9545278,v()*.49+.58):b,N=a.push(V,S.x-C,S.y,S.z-R,0,0,H,.427);a.push(V,S.x+C,S.y,S.z+R,1,0,H,.718),a.push(V,P.x,P.y,P.z,.5,1,H,1.37),V.idx.push(N,N+1,N+2)}}}}const u6=[[4622394,5735491,2911282,7706162,3507017],[8560440,7577662,3765045,6460727,3177531],[],[],[13119256,14171412,13379866,12003356,14963734,11674150,10823449],[8890185,10726743,7437874]],g3=[16771819,16762331,16771055,16752319,16768753,16764119];function m6(a,e,t,s){const o=e===5,i=e===4,n=i||e===1,r=u6[e],c=10;for(let l=0;l<c;l++){const h=l*2.39996+s()*.418,f=.634+.378*s(),d=s()*.633+.182,p=s()*.41-.207,u=Kt(h,d-.159).multiplyScalar(f),m=Kt(h+p,(d+.067)*.819).multiplyScalar(f*.339),g=Kt(h-.172,d+.018).multiplyScalar(f*.724),v=[y(),m,g,u];nn(a,v,.0122,tf,t);const b=oe(49452*s());if(t===4){const x=o?16762070:r[l%r.length];ar(a,m.clone().multiplyScalar(.38),u.clone().addScaledVector(Kt(h,.442),.289),.474,.374,J(x,.872+.114*T(l*7.22)),.52*T(l*1.47))}for(let x=0;x<8;x++){const w=.251+.104*x,z=on(v,w),S=h+(x%2?1:-1)*(.429+s()*.919),M=.117+.162*s()+.069*k(w*A),q=s()*1.68-.527,F=Kt(S,q).multiplyScalar(M).add(z),P=z.clone().lerp(F,.548);P.y+=.047;const L=[z,P,F],C=J(r[fe(s()*r.length)],.73+s()*.438);nn(a,L,.00438,sf,t);for(let R=0;R<7;R++){const V=.117+.146*R,H=on(L,V),N=S+(R===6?0:(R%2?-1:1)*(.43+1.147*s())),$=s()>.904,_=(.098+.074*s())*($?.771:1),D=.763+.297*w+.164*V,G=s()*1.848-.937+.057*q,I=s()*2.34-1.17,Y=.818*s()-.431,Z=1.628*s()-.814,K=J($?i?15619613:10661433:C,D*(.727+.506*s())),X=_*(.391+.289*s());if(t===4)continue;if(o&&R%3!==1){const se=Kt(N,G).multiplyScalar(.043+.039*b()),te=H.clone().add(se),ne=.036+.024*b(),ce=b()*83291,me=J(g3[fe(b()*g3.length)],D*(.856+.297*b()));if(t<2&&a.rod(H,te,.00156,.00219,"twig",Zn,3,!1),t===3&&R!==2&&R!==5||t===2&&R===0)continue;const le=Kt(N,G*1.74+.27).normalize(),ve=a.frame(te.x,te.y,te.z,new Te().setFromUnitVectors(xl,le));if(m3(ve,ne*(t===3?1.53:t===2?1.31:1),me,t,ce),t<=1){const xe=Kt(N+1.283,-G*.62),ye=H.clone().addScaledVector(xe,.079);a.rod(H,ye,.00172,.00241,"twig",Zn,3,!1);const ue=Kt(N+1.71,-G*1.47+.34).normalize(),ge=a.frame(ye.x,ye.y,ye.z,new Te().setFromUnitVectors(xl,ue));ce%1<=.186?ge.loft([[-.007,.003],[.004,.013],[.021,.017],[.036,.003]],"floret",J(me,.687),5,(Ve,De,qe)=>.542+.175*qe):m3(ge,ne*.828,J(me,1.189),1,ce+729)}continue}if(t===3&&R!==1&&R!==3&&R!==6||t===2&&R%2)continue;const ie=of(a,H,N,G+.144,I);if(n&&t<3){const se=.145*_;t<=1&&ie.rod(y(),y(0,0,se),_*.014,_*.009,"twig",i?10899241:Zn,3,!1),f6(ie.frame(0,0,se),_*(t===2?.781:.557),Y,Z,K,t)}else nf(ie,_*(t===3?1.143:1),X*(t===3?2.342:t===2?1.719:1),Y,Z,K,e,t)}}}}function g6(a,e,t){const s=new Ie(0),o=oe(263653+a*4151+t*33943);a===2?p6(s,e,o):a===3?d6(s,e,o):m6(s,a,e,o);const i=wr(s,!0);if(e>=3){const n=i.getAttribute("veins");for(let r=0;r<n.count;r++)n.setZ(r,28+a+6*(e-3))}return i}function v6(a,e){const t=oe(3277+337*e),s=[];for(const o of a){const{o:i,az:n,tilt:r,length:c,k:l,light:h}=o,f=l===3;let d=0;for(const g of a){if(g.o.y<=i.y+.079)continue;const v=g.o.x-i.x,b=g.o.z-i.z,x=(g.o.y-i.y)*.462,w=(v*v+b*b+x*x)/(g.length*g.length);w<1.43&&(d+=1.43-w)}const p=.543+.457*Math.exp(-(f?.15:.262)*d),u=new Tt().compose(i,Q(-r,n,(t()-.5)*(f?.731:.261)),y(c,c,c)),m=f?y(0,-.064,.561):y(0,.26,0);m.applyMatrix4(u),s.push({matrix:u,center:m,size:c,base:(2*l+fe(t()*2))*_o,light:h*p*(.891+.272*t()),rank:.83+.293*t()})}return s}const _o=5,v3=24;function b6(a,e){const t=gi(a),s=gi(a,!1,!0),o=new Tt,i=new mt,n=y(),r=y(),c=(S,M,q)=>{const F=fe(S/(2*_o)),P=fe(S/_o)%2,L=S%_o,C=q||g6(F,L,P),R=new Fs(C,L<3?t:s,M);return R.name="树梢 · "+u3[F]+" "+P+"."+L,R.instanceMatrix.setUsage(Bt),R.instanceColor=new cs(new Float32Array(M*3),3),R.instanceColor.setUsage(Bt),R.frustumCulled=!1,R.visible=!1,R.count=0,R.layers.enable(L<3?6:2),e.add(R),R},l=Array.from({length:12*_o},(S,M)=>({mesh:c(M,32),pick:[]}));let h=[],f;const d=(S,M)=>{const q=h.length;for(const F of M){n.copy(F.center).applyMatrix4(S.transform);const P=S.scale*F.size,L=1/(F.rank*(.222+.518*Math.sqrt(P)));h.push(n.x,n.y,n.z,L,F.base),o.multiplyMatrices(S.transform,F.matrix).toArray(h,h.length),i.copy(S.tint).multiplyScalar(F.light).toArray(h,h.length)}return{start:q,end:h.length}},p=(S,M)=>{const q=S.count=M.length;if(S.visible=!!q,!q)return;const F=S.instanceMatrix.array,P=S.instanceColor.array;for(let L=0;L<q;L++){const C=M[L]+5;for(let R=0;R<16;R++)F[L*16+R]=f[C+R];P[L*3]=f[C+16],P[L*3+1]=f[C+17],P[L*3+2]=f[C+18]}S.instanceMatrix.clearUpdateRanges(),S.instanceMatrix.addUpdateRange(0,q*16),S.instanceMatrix.needsUpdate=!0,S.instanceColor.clearUpdateRanges(),S.instanceColor.addUpdateRange(0,q*3),S.instanceColor.needsUpdate=!0},u=()=>{f=new Float32Array(h),h=[];const S=Array.from({length:12},()=>[]);for(let M=0;M<f.length;M+=v3)S[f[M+4]/_o].push(M);for(let M=0;M<S.length;M++){const q=S[M];if(!q.length)continue;const F=(M+1)*_o-1,P=c(F,q.length,l[F].mesh.geometry);P.name="远影 · "+u3[fe(M/2)],P.layers.set(7),P.instanceMatrix.setUsage(w2),P.instanceColor.setUsage(w2),p(P,q)}};let m=0,g=0,v=0,b=0;return{register:d,seal:u,begin:S=>{for(const M of l)M.pick.length=0;a.cam.getWorldDirection(r),m=[1.77,2.56,3.78,4.78][a.quality]*S,g=[4.27,6.33,8.37,10.03][a.quality]*S,v=[8.47,13.91,20.19,25.11][a.quality]*S,b=[23.91,39.54,58.27,73.09][a.quality]*S},add:(S,M,q)=>{const F=r.x,P=r.y,L=r.z;for(let C=S.start;C<S.end;C+=v3){const R=f[C]-M.x,V=f[C+1]-M.y,H=f[C+2]-M.z,N=Math.sqrt(R*R+V*V+H*H),$=f[C+3],_=(N*q-R*F-V*P-H*L)*$>3.52;if(_&&N>48)continue;const D=N*$,G=_?N<18?3:4:D<m?0:D<g?1:D<v?2:D<b?3:4;l[f[C+4]+G].pick.push(C)}},finish:()=>{for(let S=0;S<l.length;S++){const M=l[S],q=M.pick.length;if(q>M.mesh.instanceMatrix.count){const F=M.mesh;e.remove(F),F.dispose(),M.mesh=c(S,2**Math.ceil(Math.log2(q)),F.geometry)}p(M.mesh,M.pick)}}}}const af=(a,e)=>a<-35&&e>-14&&a>-123&&e<79,wl=(a,e)=>a>28&&e<23&&a<132&&e>-70,rf=(a,e)=>a>23&&a<88&&e>19&&e<86;function y6(a,e,t=0){const s=oe(e),o=(q,F)=>U(q,F,s()),i=new Ie,n=new Ie,r=[],c=a==="pine",l=a==="cherry",h=l||a==="maple",f=c?2:l?5:h?4:s()>.5?0:1,d=c?"pine":"bark",p=l?1.366:h?1.06:c?1.133:.991+.234*s(),u=h?13022887:15391683,m=oe(e+228661),g=(q,F,P)=>c6(i,q,F,P,d,u,m()*B),v=o(.45,1.75)*(h?1.32:1),b=o(-.85,.85),x=[y(0,t?-2.01:-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+v*.4,2.9,.02),y(v*.15,4.36,b*.4),y(v*.93,5.34,b*.75),y(v,6.4,b),y(v*.74,7.3,b*1.3)],w=[t?.279:.7,.59,.39,.34,.305,.249,.168,.094,.022].map(q=>q*(h?1.45:c?.77:1)),z=ef(x);g(x,w,t?13:7),n.tube([x[0],x[2],x[4],x[6],x[8]],w.filter((q,F)=>!(F%2)),d,u,5);const S=t?12:c?7:6;function M(q,F,P,L){r.push({o:q,az:A*.5-F,tilt:c?.038:.106,length:P,k:f,light:p});const C=(L?12:c?5:6)*8;for(let R=0;R<C;R++)s()}for(let q=0;q<S;q++){const F=q/(S-1),P=2.77+F*4.37+o(-.18,.18),L=x.findIndex(K=>K.y>P),C=L<0?x.length-1:O(1,L),R=z.getPoint((C-1+E((P-x[C-1].y)/(x[C].y-x[C-1].y)))/(x.length-1)),V=q*2.41+o(-.45,.45),H=T(V),N=k(V),$=o(.5,1.3)*(c?.67:1.44),_=o(2.6,3.99)*(1-F*.55)*(h?1.38:1),D=R.clone().add(y(H*_*.37,.23*$+o(-.21,.13),N*_*.37)),G=R.clone().add(y(H*_*.74-N*.27,$*.42,N*_*.74+H*.27)),I=R.clone().add(y(H*_,$,N*_)),Y=w[C-1]*(t?.47:.54);n.tube([R,G,I],[Y,Y*.51,.018],d,u,3),g([R,D,G,I],[Y,Y*.67,Y*.42,.013],t?8:4);const Z=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);M(I,V,Z,!!t);for(const K of[-1,1]){const X=K===-1?D:G,ie=V+K*o(.72,1.3),se=X.clone().add(y(T(ie)*_*.43,o(.35,1.02),k(ie)*_*.43));if((t||K===-1)&&(g([X,X.clone().lerp(se,.57).add(y(.02,-.12,0)),se],[Y*.59,Y*.31,.011],t?6:4),M(se,ie,Z*.82,!!t)),t){const te=G.clone().lerp(I,.69).add(y(T(ie)*1.17,.42,k(ie)*1.17));g([G,G.clone().lerp(te,.51),te],[.048,.028,.005],4),M(te,ie,Z*.61,!1)}}}return M(x[8],0,1.87,!!t),{low:n.shape(d).geometry(),stem:i.shape(d).geometry(),bark:d,sprays:r}}function x6(a){const e=oe(a),t=new Ie,s=new Ie,o=[];for(let i=0;i<8;i++){const n=B*i/8,r=i?T(n)*(.22+e()):0,c=i?k(n)*(.22+e()):0,l=10.7+e()*5.6,h=.047+e()*.042,f=t.frame(r,-.75,c,Q(k(n)*e()*.19,0,-T(n)*e()*.16)),d=J(e()>.39?5342281:3565122,.742+e()*.528),p=[],u=Math.ceil(l/.81);for(let m=0;m<=u;m++){const g=h*(1-.58*m/u),v=(m+.064*k(m*2.13+n))*l/u;p.push([v-.019,g*.974],[v-.006,g*1.123],[v+.008,g*1.126],[v+.017,g*1.042],[v+.034,g])}s.frame(r,-.75,c,f.q).loft([[0,h],[l,h*.46]],"culm",d,5),f.loft(p,"culm",d,9,(m,g,v)=>{const b=[.516,1.071,1.588,.844,1.074][v%5],x=Math.floor(v/5),w=1+.029*k(3*g+n+.74*x)+.014*T(5*g-.457*x);return m.x*=w,m.z*=w,m.y+=.006*T(n+x+2*g),b*(.593+.391*m.y/l+.07*T(g*2+n)+.11*k(x*7.3))});for(let m=0;m<9;m++){const g=Math.round((.364+.59*m/9)*u),v=p[5*g+2][0],b=f.point(0,v,0),x=m*2.4+n,w=y(T(x),.37+e()*.72,k(x)).normalize(),z=e()*2-1,S=1.62+e()*.6,M=1.72+e()*.98,q=.34+e()*.25,F=y(T(x),0,k(x)),P=b.clone().addScaledVector(F,h*.831*(1-.58*g/u));o.push({o:P,az:A*.5-x,tilt:Math.asin(w.y)+.057+.04*z,length:M,k:3,light:q*(2.138+.158*S)});const L=b.clone().addScaledVector(w,h*2.62);if(t.rod(b,L,h*.248,.008,"culm",7831605,5,!1),m<3){const R=f.point(0,v-.273,0).clone().addScaledVector(F,h*1.432);R.y+=.134,t.rod(b,R,h*.489,.003,"culm",11575633,4,!1)}}}return{low:s.shape("culm").geometry(),stem:t.shape("culm").geometry(),bark:"culm",sprays:o}}function w6(a,e,t,s,o){let i=oe(6445);const n=new Map,r=new Map;function c(x,w,z,S,M,q=0,F=!0,P=!1){const L=x+(q?"*":String(fe(i()*3)));n.has(L)||n.set(L,x==="cane"?x6(158+n.size):y6(x,fe(i()*45353),q));const C=L;r.has(C)||r.set(C,[]);const R={x:w,y:z,z:S,scale:M,angle:i()*B,tint:J(16777215,.78+i()*.41)};if(P){for(const[V,H]of r)if(V.endsWith("*")&&H.some(N=>ae(w-N.x,S-N.z)<1.87*N.scale+.63*M))return;R.y=ee(z,N4(o,w,z,S,0)(w,S)-.072*M)}if(q&&(R.roots=X5(a,e,o,R,C,n.get(C).bark)),r.get(C).push(R),F){const V=M*(x==="cane"?.6:x==="pine"?.35:x==="maple"||x==="cherry"?.68:.47);t.disk(w,S,V,R.y-.75,M*4.65,!0)}}c("maple",en.x,12,en.z,1.12,1),c("cherry",Vi.x,pe(Vi.x,Vi.z)+1.66,Vi.z,1.16,1);for(const[x,w,z]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])c("cherry",x,pe(x,w),w,z,1);for(const[x,w,z]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])we(x,w)<.3&&c("pine",x,pe(x,w),w,z,1);for(const[x,w,z]of s.outcrops)i()<.27&&c("pine",x,w-.23,z,.41+i()*.51,0,!1,!0);const l=(x,w,z)=>we(x,w)>.03||we(x+z,w)+we(x-z,w)+we(x,w-z)+we(x,w+z)>.16||!!at(x,w,1.85);for(let x=0;x<2700;x++){i=oe(32644+x*29587);const w=i()*315-157,z=i()*290-178,S=pe(w,z),M=rf(w,z),q=wl(w,z);if(ae(w,z)<32||W(w)<13&&z>-94||af(w,z)||S<_e(w,z)+.17||Qt(w,z)>1.65||M||l(w,z,1.3)||!q&&(i()>.67||Ut(w*.06,z*.06)<-.21)||W(w)<10&&z>=37&&z<100||W(w+56)<15&&z>-62&&z<-23||w>-92&&w<-73&&z>-85&&z<-62||w<-27&&w>-40&&z>23&&z<34||w>75&&w<137&&z<-112&&z>-133||t.blocked(w,z,S,1.12)||ae(w-35,z-10)<5.3||ae(w+95,z+89)<6||ae(w+48,z+25)<5.5)continue;const F=i()<.028?"maple":i()<(q?.83:.27)?"oak":"pine";c(F,w,S-.16,z,(q?.85:.46)+i()*.82,0)}for(let x=0;x<710;x++){i=oe(23531+x*29401);const w=24+i()*63,z=17+i()*68;Ut(w*.041,z*.041)<-.34||l(w,z,1.6)||pe(w,z)<_e(w,z)+.2||Qt(w,z)>1.3||(w-51)**2+(z-60)**2<19||ae(w-43.25,z-50.25)<6.46||t.blocked(w,z,pe(w,z),.55)||c("cane",w,pe(w,z),z,.68+.51*i())}i=oe(85743);for(const[x,w,z]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const S=pe(x,w);we(x,w)>.13||at(x,w,.5)||t.blocked(x,w,S,.55)||S<_e(x,w)||c(w<-31||w>8&&x<-30||x<-17&&w>71?"cherry":"oak",x,S-.13,w,z,1)}c("maple",74.18,pe(74.18,-71.32)-.34,-71.32,.89,1,!1),c("pine",129.7,pe(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[x,w,z,S]of s.tips)c("pine",x,w-.21,z,S/7,0,!1);for(const[x,w,z,S]of s.ledges)c(i()<.74?"pine":"oak",x,w,z,S/7.6,0,!1);n6(t,c);const h=b6(a,e),f=Array.from(r,([x,w])=>{const{stem:z,low:S,bark:M,sprays:q}=n.get(x),F=v6(q,x.charCodeAt(0)*19+x.charCodeAt(x.length-1));function P(V){const H=new Fs(V,gr(a,M),w.length);return H.instanceMatrix.setUsage(Bt),H.setColorAt(0,new mt),H.instanceColor.setUsage(Bt),H.frustumCulled=!1,H.name=x,Nl(H),e.add(H),H}const L=P(z),C=P(S),R=w.map(({x:V,y:H,z:N,scale:$,angle:_,tint:D,roots:G})=>{const I=new Tt().compose(y(V,H,N),Q(0,_,0),y($,$,$));return{x:V,y:H+$*(x.startsWith("cane")?7:4.3),z:N,scale:$,tint:D,transform:I,roots:G,crown:h.register({transform:I,tint:i6(x,V,N,D),scale:$},F)}});if(!x.startsWith("cane"))for(const V of R)V.scale>.47&&t.sight.add(S,V.transform);return{trees:R,near:L,far:C,bamboo:M==="culm"}});h.seal();const d=y(0,1e6),p=y(),u=y();let m=-1,g=-1,v=-1;const b=(x,w)=>{x.count=w,x.visible=w>0,w&&(x.instanceMatrix.clearUpdateRanges(),x.instanceMatrix.addUpdateRange(0,w*16),x.instanceMatrix.needsUpdate=!0,x.instanceColor.clearUpdateRanges(),x.instanceColor.addUpdateRange(0,w*3),x.instanceColor.needsUpdate=!0)};return(x,w=!1)=>{a.cam.getWorldDirection(u);const z=a.quality,S=Math.tan(a.cam.fov*A/360)/a.cam.zoom;if(!w&&z===m&&v===a.density&&W(g-S)<.027&&d.distanceToSquared(x)<.133&&u.dot(p)>.996)return;v=a.density,g=S,m=w?-1:z,d.copy(x),p.copy(u);const M=[21,31,48,79][z],q=T(.29+Math.atan(Math.tan(a.cam.fov*A/360)*ae(1,a.cam.aspect)/a.cam.zoom)),F=E(.519/O(.1,S),.783,1.461)*(.881+.119*v);h.begin(F);for(const{trees:P,near:L,far:C,bamboo:R}of f){let V=0,H=0;for(const N of P){const $=N.x-x.x,_=N.y-x.y,D=N.z-x.z,G=$*$+_*_+D*D;if(N.roots&&(N.roots.visible=w||G<(.64*M+18)**2),!w&&G>2601&&$*u.x+_*u.y+D*u.z<Math.sqrt(G)*q-17-N.scale*9)continue;const I=w||G<((R?ee(M,21.6):M)*(.46+.61*N.scale))**2,Y=I?L:C,Z=I?V++:H++;Y.setMatrixAt(Z,N.transform),Y.setColorAt(Z,N.tint),w||h.add(N.crown,x,q)}b(L,V),b(C,H)}h.finish()}}function k6(a,e,t,s){const o=oe(403),i=new Map;function n(c,l,h,f,d,p,u){const m=T(.34),g=k(.34),v=c+9.5,b=h-2.36,x=c-12.67,w=h-5.55,z=o()*B;if(pn(c,h)>.143)return;const S=Z4(c,h);if(S<.31)return;if(S<1.19){const q=.273+.727*j(.31,1.19,S);p*=q,d*=q}if(W(v*m+b*g)<2.087&&W(b*m-v*g)<1.46||W(x*.95233-w*.30506)<1.78&&W(w*.95233+x*.30506)<1.27)return;f>=8?t.mark(c,h,.521+.46*d,.239*u*p,f-8):f===6&&t.mark(c,h,.316+.587*d,.254),l<pe(c,h)&&(l+=ol(c,h)-pe(c,h));const M=fe(c/22)+":"+fe(h/22);i.has(M)||i.set(M,[]),i.get(M).push([c,l,h,f,d,p,z,u])}for(let c=0;c<135e3;c++){const l=-146+o()*292,h=-160+o()*258,f=pe(l,h);if(ae(l,h)<11.5||we(l,h)>.46||e0(Y0,l,h)>.6||_e(l,h)>f+.035||Qt(l,h)>1.25)continue;const d=Ut(l*.24,h*.24);if(d<-.23&&o()<.69)continue;const p=.21+o()*.29+d*.16,m=(f<_e(l,h)+2||wl(l,h))&&o()<.41,g=m?6:o()<.09?8+fe(o()*4):7;n(l,f-.048,h,g,p*(1.27+o()*.67),p*(m?1.21:1),m?.46:.49+o()*.39)}for(let c=0;c<46200;c++){const l=-126+o()*91,h=-15+o()*96,f=pe(l,h);if(((l+80)/47)**2+((h-36)/47)**2>1+.51*je(l*.1,h*.1)||we(l,h)>.47||f<_e(l,h)+.3||Qt(l,h)>1.05)continue;const p=k(l*.136+h*.33+Ut(l*.06,h*.066)*2.9)+je(l*.36,h*.3)*.38+o()*.23;let u=p<-.63?9:p<-.12?8:p<.19?10:p<.6?11:8;const m=Ut(l*.19,h*.19);o()<.24+.37*m||m<-.28?u=7:o()<.18&&(u=8+fe(o()*4));const g=.19+o()*.38+.12*m;n(l,f-.042,h,u,g*1.32,g*(u===9?1.31:1),.64+.49*o())}for(let c=0;c<8100;c++){const l=-31+o()*62,h=-28+o()*58,f=pe(l,h);if(ae(l,h)<11.4||we(l,h)>.35||e0(Y0,l,h)>.7||f<_e(l,h)+.22)continue;const d=.24+.45*o(),p=o()>.43?7:o()>.48?6:8+fe(o()*3);n(l,f-.03,h,p,d*(p===6?1.43:1.23),d,.75+o()*.41)}function r(c,l,h,f,d,p,u=!1){const m=Math.max(4,Math.round(f));for(let g=0;g<m;g++){const v=o()*B,b=h*Math.sqrt(o()),x=c+T(v)*b,w=l+k(v)*b,z=pe(x,w),S=Qt(x,w);if(S>1.32||z<_e(x,w)+.052||at(x,w,.39)||!u&&(we(x,w)>.19||e0(Y0,x,w)>.81))continue;const M=o(),q=M<.24?7:M<.43?6:M<.51&&d>=8?10:d,P=p*(.68+o()*.75)*(1-.6*(b/h)**2)*(q===6?.89:q===9?1.07:1);n(x,z-.04-S*.056,w,q,P*(q===6?1.73:1.32),P,(q<8?.43:.73)+o()*.38)}}for(const[c,l,h,f,d]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])r(c,l,h,22+12*h*h,f,d,ae(c,l)<17);for(let c=0;c<112;c++){const l=c*.27,h=(c%2?1:-1)*(9+o()*26),f=37+o()*10+k(l);pe(h,f)>_e(h,f)&&r(h,f,1.34+o()*1.82,36,c%3?8:9,.57+o()*.28)}for(const c of Mo.slice(2))for(const l of[-1,1]){const h=(c.w*.5+.18)*l,f=c.d*.5+1.56,d=c.x+T(c.rot)*h+k(c.rot)*f,p=c.z-k(c.rot)*h+T(c.rot)*f;we(d,p)<.25&&ae(d,p)>11.5&&r(d,p,.95,19,l<0?8:6,.693,!0)}for(const c of dn){const l=qs(c,1.42);for(let h=0;h<l.length-1;h++){const f=l[h],d=l[h+1],p=Math.atan2(d.x-f.x,f.z-d.z);if(ae(f.x,f.z)<15.3||af(f.x,f.z))continue;const u=rf(f.x,f.z)||wl(f.x,f.z),m=c.name==="north"||c.name==="pond"||c.name==="cliff";if(o()>(u?.79:m?.72:.43))continue;const g=(c.width+1.03+o()**2*4.14)*(o()<.5?-1:1),v=f.x+T(p)*g,b=f.z+k(p)*g,x=.63+o()*1.76,w=u||o()<.33?6:o()<.67?8:o()<.66?9:10;r(v,b,x,12+10*x,w,(u?.68:.49)+o()*.45)}}for(let c=0;c<159;c++){const l=B*o(),h=1.55+o()**2*.37,f=T(l)*h,d=k(l)*h,p=.07+o()**1.6*.23;n(f,12.04,d,c%9?7:10,p*1.32,p,.66+o()*.22)}for(const c of s){const[l,h,f,d,p,u]=c;h<pe(l,f)&&(c[1]+=ol(l,f)-pe(l,f)),t.mark(l,f,.191+.512*p,.281*u,d===12?0:-1);const m=fe(l/22)+":"+fe(f/22)+":bank";i.has(m)||i.set(m,[]),i.get(m).push(c)}return _5(a,e,i)}const Jn=0,tc=1,b3=2,ws=3,ea=4,zr=5,sc=["箬竹","山桂","杜鹃","溪菖蒲","茶垄","菘菜"],z6=[[4685119,4555875,2843966,5471809,6324535],[5144881,5147453,6323501,3238711,6984746],[7955241,10507799,10040864,11425054,12874276],[5342514,4089911,7312699,6716715,9279550],[3040296,6326061,4291628,5606708,5017142],[6261319,5407043,5539123,6197048,7315012]];function oc(a,e,t,s,o,i,n,r){const c=e===ws,l=e===Jn,h=e===zr,f=l?"cane":c?"blade":"leaf";if(t>=2){const p=a.shape(f),u=a.push(p,0,0,0,.5,0,s,.48),m=n*o*.94,g=i*(t>2?1.03:.674);a.push(p,-g,.079*o+m-r*i*.14,o*.49,0,.49,s,.742),a.push(p,g,.079*o+m+r*i*.14,o*.49,1,.49,s,1),a.push(p,r*o*.05,-.071*o,o,.5,1,s,1.09),p.idx.push(u,u+2,u+1,u+1,u+2,u+3);return}const d=h?4:2;a.patch(f,s,t?1:d,t?3:h?10:7,(p,u,m)=>{const g=2*p-1,v=k(A*u),b=c?.084+(1-u)**.71:h?.09+v**.57*(.316+.973*u):.021+v**(l?.786:.638)*(.961+(l?-.457:.33)*(u-.5)),x=h?.19*k(33*u+9*g):.046*k(36*u),w=.107*W(g)*v*i,z=.5*g*i*b*(1+x),S=r*u;m.set(z*T(S)+.079*o*r*u*u,z*k(S)+o*(v*n-.071*u*u)-w+i*x*W(g)*v,o*u),h&&(m.y+=i*(g*g*.213*u+.087*T(g*8)*v))},1,1,(p,u)=>(.57+.348*u+.18*k(A*u))*(.924+.121*p))}function S6(a,e){const t=new Ie,s=oe(52537+a*8731),o=a===Jn,i=a===ea,n=a===ws,r=z6[a],c=()=>J(r[fe(s()*5)],.78+.471*s());if(n||a===zr){const l=n?31:24;for(let h=0;h<l;h++){const f=h*2.39996+s()*.424,d=h/l,p=.19*d,u=1.373-d*(n?.98:1.319)+.24*s(),m=n?.057+.035*s():.343+.26*s(),g=(n?1.019:.851)*(.593+.47*s()),v=c(),b=n?.107+.223*s():-.17*s(),x=1.374*s()-.687;if(e===2&&h%2||e===3&&h%3)continue;const w=t.frame(p*k(f),-.022,p*T(f),Q(-u,f,.277*x));oc(w,a,e,v,g,m*(e>=2?1.24:1),b,x)}}else{const l=o?7:i?8:9;for(let h=0;h<l;h++){const f=B*h/l+s()*.761,d=.113+.53*s(),p=k(f),u=T(f),m=(o?.67+s()*.432:i?.67+.16*s():.632+.421*s())*(1-.24*d),g=s()*.27-.11,v=w=>y(p*(d*w+.09)+u*g*w*w,m*w-.055,u*(d*w+.09)-p*g*w*w),b=o?7902022:7556140;e<2?t.tube([v(-.107),v(.311),v(.704),v(1)],[.022,.017,.011,.006],"twig",b,e?3:5):e===2&&t.rod(v(-.103),v(.982),.024,.009,"twig",b,3,!1);const x=5;for(let w=0;w<x;w++){const z=w&1?-1:1,S=.369+w*(.612/(x-1))+.032*s(),M=v(S),q=f+z*(.196+s()*1.374),F=.19+.169*s(),P=M.clone().add(y(k(q)*F,.069+.119*s(),T(q)*F)),L=c();e<2&&t.rod(M,P,.0093,.0038,"twig",b,e?3:4,!1);const C=7;for(let R=0;R<C;R++){const V=s(),H=q+(R===C-1?0:(R%2?-1:1)*(.335+1.127*s())),N=(o?1.084:1.047)*s()-(o?.431:.203)-.21*(1-S),$=(o?.214:i?.131:.142)+s()*(o?.166:.119),_=$*(o?.144+.096*s():.34+.186*s()),D=o?.033+.151*s():.093*s(),G=s()*2.14-1.07,I=J(L,(.616+.53*V)*(.593+.48*S));if(e>=2){if(R!=C-1||e===3&&w%2)continue;const K=t.frame(M.x,M.y,M.z,Q(-.28-N*.43,q,G));oc(K,a,e,I,F+$*.856,o?.119:i?.187:.225,D,G);continue}if(e===1&&R%3===1)continue;const Y=M.clone().lerp(P,.115+.885*R/(C-1)),Z=t.frame(Y.x,Y.y,Y.z,Q(-N,H,G*.517));oc(Z,a,e,I,$,_*(e?1.673:1),D,G)}}}}return wr(t,!1,!0)}function M6(a,e){const t=oe(411931),s=y(),o=y(0,-1);for(const i of y4){const n=i.kind===0,r=i.spacing,c=i.rows,l=n?.717:.632;for(let h=0;h<c;h++){const f=(h-(c-1)*.5)*r,d=t();for(let p=-i.w+.38+t()*.39;p<i.w;p+=l){const u=f+x4(i,p)+.057*(t()-.5),m=i.x+i.c*p-i.s*u,g=i.z+i.s*p+i.c*u;if(k4(m,g)<.593||w4(i,p,f)<.24||t()<.034)continue;const b=pe(m,g);if(e.blocked(m,g,b,.267,.891)||e.sight.distance(s.set(m,b+2.71,g),o,2.49)<2.48)continue;const x=.869+.213*t(),w=x*(n?.659:.39),z=x*(n?.939:.479)*(.867+.134*d);a(n?ea:zr,m,g,w,z,.931+.223*t()+.183*d,t()*B)}}}}function j6(a){const e=oe(805771);function t(o,i,n,r){const c=pe(i,n),l=_e(i,n),h=Qt(i,n);if(c<l-(o===ws?.176:.021)||h>1.42||we(i,n)>.137||e0(Y0,i,n)>.28||at(i,n,.319)||pn(i,n)>.04||ae(i,n)<18||o!==ws&&r>1&&we(i+.56,n)+we(i-.56,n)+we(i,n+.56)+we(i,n-.56)>.314)return;const f=(1-.21*E(h))*(o===Jn?.898:o===ws?.913:.783),d=1-.34*j(.024,.21,we(i,n)+.274*O(we(i-.79,n),we(i+.79,n),we(i,n-.79),we(i,n+.79))),p=r*(.846+.309*e())*f*d,u=r*(o===ws?.614:o===Jn?.784:1.164)*(.819+.328*e())*f*d;a(o,i,n,u,p,.76+e()*.489,e()*B)}function s(o,i,n,r,c,l){for(let h=0;h<r;h++){const f=e()*B,d=c*Math.sqrt(e());t(o,i+d*T(f),n+d*k(f),l*(1-.49*d/c)*(.819+.441*e()))}}for(let o=0;o<2970;o++){const i=e()*275-138,n=e()*231-136,r=i>25&&i<131&&n>-72&&n<20,c=i<-35&&i>-123&&n>-14&&n<75,l=i>24&&i<88&&n>19&&n<86,h=je(i*.137,n*.137);if(l||i>77&&i<132&&n<-93&&n>-141)continue;const f=e0(tn,i,n),d=Qt(i,n);if(!r&&e()<.371-.241*h-.271*d-.4*f||c&&d<.45&&f<.1&&e()<.864||i>-11&&i<11&&n>35&&n<60)continue;const p=e()<(r?.203:.091)+.139*h,u=f>.52&&e()<.54?ws:p?b3:tc,m=c?.797:r?1.41:1.19;s(u,i,n,3+fe(e()*4),1.62+e()*1.94,m*(.773+e()*.571))}for(const o of $l){const i=qs(o,.82);for(let n=1;n<i.length;n++){const r=i[n],c=i[n-1],l=Math.atan2(r.x-c.x,r.z-c.z);for(const h of[1,-1]){const f=je(.25*r.x+.234*h,.266*r.z);if(!(e()<.35-.42*f))for(let d=o.width*.69;d<o.width+9;d+=.33){const p=r.x+T(l)*d*h,u=r.z+k(l)*d*h;if(pe(p,u)<r.y-.048)continue;const m=.684+.608*e();s(ws,p,u,3+fe(3*e()),.927,.471+e()*.461);const g=1.08+e()*2.43;e()<.736&&s(e()<.119?b3:tc,p+g*T(l)*h,u+g*k(l)*h,3,1.318,m);break}}}}for(let o=0;o<1430;o++){const i=e()*66+22,n=e()*64+19,r=je(i*.23,n*.23);if(r<-.23||je(i*.043,n*.043)<-.49)continue;const c=e()<.944?Jn:tc;s(c,i,n,2+fe(e()*3),1.61+1.31*e(),(.719+.887*e())*(1+r*.394))}for(const[o,i,n,r,c,l]of[[45.89,52.31,31,2.43,1.38,0],[47.55,53.8,23,2.61,1.8,0],[44.3,54.58,28,2.03,1.44,0],[49.12,57.02,40,3.671,2.04,0],[46.38,62,37,3.1,1.79,0],[47.22,49.44,37,3.91,1.61,0],[51.63,47.03,56,4.62,2.14,0],[40.04,52.82,36,3.16,1.62,0],[41.2,56.72,28,2.13,1.51,0],[42.57,48.11,36,3.54,1.59,0],[49.87,36.46,29,2.99,1.43,0],[-46.69,-1.24,17,3.46,1.57,1],[-44.17,6.18,28,4.19,1.37,1],[-43.52,14.24,14,3.38,1.07,2],[-38.17,10.06,15,2.88,1.24,1],[-27.92,16.79,16,3,1.21,1],[-27.12,22.31,14,3.647,.809,1],[-51.96,-17.12,34,6.21,1.728,1],[-58.16,-26.13,19,4.868,1.16,1],[31.09,14.61,21,3.72,1.19,1],[36.42,6.92,15,2.84,1.048,1],[51.64,-22.62,44,5.54,1.49,1],[63.43,-24.72,47,5.143,1.477,1]])s(l,o,i,n,r,c)}const y3=25;function q6(a,e,t,s){const o=gi(a),i=new Map,n=new Uint32Array(sc.length),r=oe(5331),c=new Tt,l=new mt,h=y(),f=y(0,1),d=new Te,p=(M,q,F,P,L,C,R)=>{const V=fe(q/19),H=fe(F/19),N=V*1024+H;let $=i.get(N);$||($=[],i.set(N,$));const _=di(q,F);d.setFromUnitVectors(f,_.lerp(f,M===ws?.847:M>=ea?.587:.673).normalize()).multiply(Q(0,R));const D=Z4(q,F);if(D<1.61&&M<ea){const Y=.079+.921*j(.28,1.61,D);P*=Y,L*=Y}const G=pe(q,F)-.039*L;t.mark(q,F,.314+P*1.014,M===ws?.394:M===zr?.67:.757),c.compose(h.set(q,G,F),d,y(P,L,P)),l.setRGB(.807+.256*r(),.873+.197*r(),.767+.391*r()).multiplyScalar(C);const I=(.819+.36*r())*E(.472+(L+P)*.314,.614,1.33);$.push(q,G+L*.45,F,M,1/I,r()),c.toArray($,$.length),l.toArray($,$.length),n[M]++};j6(p),M6(p,s);const u=Array.from(i.values(),M=>{const q=y(1e5,1e5,1e5),F=y(-1e5,-1e5,-1e5);for(let L=0;L<M.length;L+=y3)h.set(M[L],M[L+1],M[L+2]),q.min(h),F.max(h);const P=3+q.distanceTo(F)*.5;return{at:q.lerp(F,.5),radius:P,data:new Float32Array(M)}});i.clear();const m=(M,q,F)=>{const P=fe(M/4),L=M%4,C=new Fs(F||S6(P,L),o,q);return C.name="林下 · "+sc[P]+" "+L,C.frustumCulled=!1,C.count=0,C.visible=!1,C.instanceColor=new cs(new Float32Array(q*3),3),C.instanceMatrix.setUsage(Bt),C.instanceColor.setUsage(Bt),L<3&&C.layers.enable(6),e.add(C),C},g=Array.from({length:sc.length*4},(M,q)=>({mesh:m(q,q%4===3?n[fe(q/4)]:128),pick:[]})),v=y(0,1e5),b=y(),x=y();let w=-1,z=0,S=0;return M=>{const q=a.cam,F=a.quality;q.getWorldDirection(x);const P=Math.tan(q.fov*A/360)/q.zoom,L=P*ae(1,q.aspect);if(F===w&&S===a.density&&W(L-z)<.025&&M.distanceToSquared(v)<.138&&x.dot(b)>.998)return;w=F,S=a.density,z=L,v.copy(M),b.copy(x);for(const D of g)D.pick.length=0;const C=E(.53/P,.78,1.78)*(.923+.077*a.density),R=T(.232+Math.atan(L)),V=[1.981,3.44,5.129,6.846][F]*C,H=[5.226,8.43,12.53,16.81][F]*C,N=[11.828,18.564,28.571,37.895][F]*C,$=[52,91,132,161][F]*E(C,.91,1.219),_=[.607,.794,.957,1][F]*E(S,.456,1);for(let D=0;D<u.length;D++){const{at:G,radius:I,data:Y}=u[D],Z=h.subVectors(G,M),K=Z.length();if(!(K>219+I||K>I+21&&Z.dot(x)<K*R-I))for(let X=0;X<Y.length;X+=y3){const ie=Y[X]-M.x,se=Y[X+1]-M.y,te=Y[X+2]-M.z,ne=Math.sqrt(ie*ie+se*se+te*te),ce=Y[X+3];if(ce>=ea?ne>218:ne>$||ne>13&&Y[X+5]>_)continue;const le=ne*R>x.x*ie+x.y*se+x.z*te+2.318;if(le&&ne>19)continue;const ve=ne*Y[X+4],xe=le?2:ve<V?0:ve<H?1:ve<N?2:3;g[4*ce+xe].pick.push(D,X+6)}}for(let D=0;D<g.length;D++){const G=g[D],I=G.pick,Y=I.length/2;let Z=G.mesh;if(Y>Z.instanceMatrix.count&&(e.remove(Z),Z.dispose(),G.mesh=Z=m(D,2**Math.ceil(Math.log2(Y)),Z.geometry)),Z.visible=!!(Z.count=Y),!Y)continue;const K=Z.instanceMatrix.array,X=Z.instanceColor.array;for(let ie=0;ie<Y;ie++){const se=u[I[ie*2]].data,te=I[ie*2+1];for(let ne=0;ne<16;ne++)K[16*ie+ne]=se[te+ne];X[3*ie]=se[te+16],X[3*ie+1]=se[te+17],X[3*ie+2]=se[te+18]}Z.instanceMatrix.clearUpdateRanges(),Z.instanceColor.clearUpdateRanges(),Z.instanceMatrix.addUpdateRange(0,Y*16),Z.instanceColor.addUpdateRange(0,Y*3),Z.instanceMatrix.needsUpdate=Z.instanceColor.needsUpdate=!0}}}const ft=8,x3=Zh+`
attribute vec4 tuft,detail,blade,stalk;
uniform float uTime, uReach, uRain;
uniform vec3 uObserver;
varying vec3 vPos,vShade,vNormal;
varying vec3 vEdge;
void main(){
 float angle=detail.x;
 mat2 spin=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 vec3 foot=tuft.xyz;
 vec2 root=spin*stalk.xy;
 vec2 bend=spin*stalk.zw;
 float d=distance(foot,uObserver);
 float cover=smoothstep(.062,.207,tuft.w);
 float t=blade.x;
 float group=blade.w;
 float limit=group<.5?1.:group<1.5?.681:.423;
 float fade=1.-smoothstep(limit*.63,limit,d/uReach);
 if(group>2.5){
    fade*=smoothstep(.48,.773,detail.w)*cover;
 }
 float low=smoothstep(.231,.411,d/uReach);
 float high=smoothstep(.445,.661,d/uReach);
 float arc=mix(mix(t*t,max(t*t,.627*t),low),t,high);
 float lengthwise=tuft.w;
 float seed=step(3.5,group);
 vec2 edge=spin*position.xz;
 vec2 side=foot.xz+root;
 vec3 p=foot+vec3(root.x,dot(root,detail.yz),root.y);
 vec4 pressure=meadowBend(side);
 float press=mix(pressure.z,pressure.w,t*.696);
 float brush=(1.-smoothstep(.113,.418,distance(side,uObserver.xz)))*
             (1.-smoothstep(.0,.238,uObserver.y-foot.y-lengthwise*1.267));
 press=mix(press,1.,brush*.871);
 float sway=.436*sin(uTime*1.86+side.x*.69+side.y*.7)
           +.163*sin(uTime*4.23+side.y*2.52+.37*side.x)+.146*sin(2.2*uTime+side.x*3.68);
 vec2 wind=(vec2(.683,.342)*sway*(1.+.526*uRain)+pressure.xy*.914);
 float h=position.y*lengthwise;
 // A wet stem bows under its own weight. Root displacement stays zero.
 vec2 span=bend*arc*min(1.42,.31+3.27*lengthwise);
 span+=h*t*wind;
 vec2 along=normalize(bend+vec2(.00001,.0));
 vec2 tangent=vec2(along.y,-along.x);
 float height=h*(1.-press*.741)-arc*(.011+.029*uRain);
 height+=.071*cover*lengthwise*sin(t*3.14159);
 height+=.01*min(t*3.47,1.)*(1.-cover);
 float width=fade*(.827+.192*cover+.431*high+.217*low);
 p.xz+=span*fade+edge*width;
 p.y+=(height+dot(detail.yz,edge+span*.53))*fade;
 vPos=p;
 vec2 leaf=along*(.331+.294*t)+tangent*blade.y*.358+wind*.286;
 vNormal=normalize(vec3(leaf.x-.492*detail.y,.809-.27*t,leaf.y-.492*detail.z));
 vEdge=vec3(t,blade.y,seed);
 float old=clamp(detail.w+(blade.z-.913)*.262,0.,1.);
 vec3 rootTint=mix(vec3(.009,.028,.006),vec3(.064,.055,.013),old);
 vec3 grass=mix(vec3(.046,.158,.019),vec3(.281,.211,.041),old);
 grass*=mix(.826,1.,cover);
 vec3 dry=mix(vec3(.232,.256,.059),vec3(.539,.369,.113),old);
 vec3 tip=mix(grass,dry,.469*smoothstep(.695,1.,t));
 vShade=mix(mix(rootTint,tip,pow(t,.818)),dry*1.119,seed)*blade.z;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,T6=Dt+ls+`
varying vec3 vPos,vShade,vNormal,vEdge;
void main(){
 vec3 n=normalize(vNormal);
 float t=vEdge.x,x=vEdge.y;
 float aa=1.-smoothstep(.11,.87,fwidth(x));
 // Let individual stalks disappear at the near plane, before
 // a single blade or panicle can fill the lens during a turn.
 if(gl_FragCoord.w>6.41&&hash(gl_FragCoord.xy)>smoothstep(.087,.156,1./gl_FragCoord.w))discard;
 vec3 eye=normalize(cameraPosition-vPos);
 float wet=uSurface.x,white=uSurface.y;
 float edge=smoothstep(.673,.989,abs(x));
 float vein=1.-smoothstep(.011,.099+fwidth(x)*.73,abs(x));
 float fibre=sin(17.46*x+.359*t);
 vec3 col=vShade*(.96+aa*(.176*vein+.167*edge+.043*fibre-.158*x));
 col*=1.-.173*wet;
 col=mix(col,vec3(.661,.727,.807),white*(.473+.419*t));
 float sky=skyVisibility(vPos,vec3(.0,1.,.0),n);
 float direct=shadows(vPos,n)*sunVisibility(vPos);
 float wrap=.283+.648*sat(dot(n,uLight));
 float forward=pow(sat(dot(-eye,uLight)),3.);
 float sheen=sat(dot(n,normalize(eye+uLight+vec3(.0001))));
 float silk=mix(.012,.075,wet)*pow(sheen,18.+wet*21.)+.013*edge*forward;
 vec3 sun=uDirect*direct;
 vec3 lit=sun*(wrap+(.617+.419*vEdge.z)*forward*t);
 vec3 c=col*(uAmbient*(.267+.774*sky)*(.48+.516*t)+lit)*(.689+.341*t);
 c+=sun*silk*(.25+.75*t)*(.361+.639*aa);
 c+=uAmbient*sky*wet*vec3(.019,.032,.046)*t;
 gl_FragColor=vec4(haze(c,vPos),1.);
}`;function F6(){const a=oe(35873),e=[],t=[],s=[],o=[[],[],[]];for(let n=0;n<19;n++){const r=n*2.399+a()*.76,c=.012+a()*.108,l=.048+.114*a(),h=T(r)*c,f=k(r)*c,d=r+.516*(a()-.5),p=T(d),u=k(d),m=(.0049+.0044*a())*(n<6?1.152:.863),g=(.577+.599*a())*(n<6?1.086:.793),v=.642+.621*a(),b=(a()-.5)*1.86,x=n<7?0:n<13?1:2,w=(S,M,q,F)=>{const P=d+q,L=M*m*F;e.push(k(P)*L,g*S,-T(P)*L),s.push(h,f,p*l,u*l),t.push(S,M,v,x)},z=e.length/3;for(const S of[0,.282,.627]){const M=(1-S)**.681;for(const q of[-1,1])w(S,q,S*b,M)}w(1,0,b,0),o[0].push(z,z+1,z+2,z+2,z+1,z+3,z+2,z+3,z+4,z+3,z+5,z+4,z+4,z+5,z+6),x<2&&o[1].push(z,z+1,z+4,z+4,z+1,z+5,z+4,z+5,z+6),x||o[2].push(z,z+1,z+6)}const i=(n,r,c,l,h)=>{const f=e.length/3;return e.push(c,n,r),s.push(-.036,.019,.087,-.047),t.push(n/1.548,r/.021,l,h?4:3),f};for(let n=0;n<=3;n++){const r=.516*n,c=i(r,-.0024,0,.893,!1);i(r,.0024,0,1.043,!1),n&&o[0].push(c-2,c-1,c,c,c-1,c+1)}for(let n=0;n<6;n++){const r=2.4*n,c=1.13+n*.069,l=T(r)*.018,h=k(r)*.018,f=i(c,0,0,.824,!0);i(c+.094,h-.0036,l-.002,.951,!0),i(c+.142,h*1.44,l*1.36,1.151,!0),i(c+.094,h+.0036,l+.002,1.037,!0),o[0].push(f,f+1,f+3,f+1,f+2,f+3)}return{pos:st(e,3),profile:st(t,4),stem:st(s,4),index:o.map(n=>new Wl(n,1))}}function A6(a,e){const t=F6(),s={value:25},o={...a.uniforms,uReach:s},i=new Pe({name:"稻芒 · 草叶",uniforms:o,vertexShader:x3,fragmentShader:T6,side:ot});a.meadowDepth=new Pe({name:"稻芒 · 投影",uniforms:o,vertexShader:x3,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:ot,colorWrite:!1});const n=new V0;e.add(n);function r(g,v){const b=oe(4577+g*8192+v),x=[],w=[],z=g*ft,S=v*ft;let M=1/0,q=-1/0;for(let C=0;C<1852;C++){const R=z+b()*ft,V=S+b()*ft;if(ae(R,V)<11.29||e0(Y0,R,V)>.343)continue;const H=we(R,V);if(H>.479||pn(R,V)>.124)continue;const N=ol(R,V),$=_e(R,V);if(N<$-.031||at(R,V,.18))continue;const _=2*(pe(R+.25,V)-pe(R-.25,V)),D=2*(pe(R,V+.25)-pe(R,V-.25)),G=ae(_,D);if(G>1.07||G>.65&&b()>.54)continue;const I=E(.526+.31*je(R*.417,V*.417)+.37*je(R*.139,V*.139)+.114*je(R*1.48,V*1.48)),Y=1-j(.063,.468,H);if(b()>.734+.52*I||I<.034||Y<.039)continue;const K=(b()<.087+.379*(1-Y)+.279*(1-I)?.077+.073*b():(.142+.293*I)*(.473+b()*.711))*(.474+.526*Y)*(1-.318*G),X=E(.342+je(R*.139,V*.139)*.295+.241*je(R*.59,V*.59)+b()*.262-.251*(1-j(0,3,N-$)));x.push(R,N-.016-.019*G,V,K),w.push(b()*B,_,D,X),M=Math.min(M,N),q=Math.max(q,N)}if(!x.length)return null;const F=new Ji;F.setAttribute("position",t.pos.clone());const P=t.index[0].clone();P.setUsage(Bt),F.setIndex(P),F.setAttribute("blade",t.profile.clone()),F.setAttribute("stalk",t.stem.clone()),F.setAttribute("tuft",new cs(new Float32Array(x),4)),F.setAttribute("detail",new cs(new Float32Array(w),4)),F.instanceCount=x.length/4,F.boundingSphere=new ur(y(z+ft*.5,(M+q)*.5,S+ft*.5),ae(ft*.74,(q-M)*.5)+.72);const L=new vt(F,i);return L.layers.enable(8),L.name="Meadow · "+g+","+v,n.add(L),{m:L,current:0,minY:M,maxY:q}}const c=new Map;function l(g,v,b){let x=1/0,w=-1/0;for(let S=0;S<=ft;S+=rt)for(let M=0;M<=ft;M+=rt){const q=pe(v*ft+S,b*ft+M);x=Math.min(x,q),w=O(w,q)}const z=[x,w];return c.set(g,z),z}const h=new Map;let f=500,d=500,p=900,u=-1,m=-1;return g=>{const v=a.quality;if(n.visible=v>0,!v||ae(f-g.x,d-g.z,p-g.y)<1.13&&u===v&&a.density===m)return;f=g.x,d=g.z,p=g.y,u=v,m=a.density;const b=s.value=[0,14,24,31][v],x=fe(g.x/ft),w=fe(g.z/ft),z=Math.ceil(b/ft)+1,S=new Set;for(let M=x-z;M<=x+z;M++)for(let q=w-z;q<=w+z;q++){const F=O(0,W(g.x-(M+.5)*ft)-ft*.5),P=O(0,W(g.z-(q+.5)*ft)-ft*.5);if(ae(F,P)>b+1.21||M*ft<E0||q*ft<U0||M*ft>=E0+Zc||q*ft>=U0+Zc)continue;const L=M*1024+q;if(!h.has(L)){const[$,_]=c.get(L)??l(L,M,q);if(ae(F,P,O(0,g.y-_,$-g.y))>b+1.21)continue}S.add(L),h.has(L)||h.set(L,r(M,q));const C=h.get(L);if(!C)continue;const R=O(0,g.y-C.maxY,C.minY-g.y),V=O(0,ae(F,P,R)-1.18);if(C.m.visible=V<b,!C.m.visible)continue;const H=C.m.geometry,N=V<b*.425?0:V<b*.682?1:2;if(C.current!==N){const $=t.index[N].array,_=H.index;_.array.set($),_.clearUpdateRanges(),_.addUpdateRange(0,$.length),_.needsUpdate=!0,H.setDrawRange(0,$.length),C.current=N}H.instanceCount=Math.ceil(H.getAttribute("tuft").count*Math.min(1,(v===1?.43:v===2?.841:1)*m))}for(const[M,q]of h)S.has(M)||(q&&(q.m.visible=!1),h.size>149&&(q&&(n.remove(q.m),q.m.geometry.dispose()),h.delete(M)))}}class P6{constructor(e){this.r=e,$d(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new Fp(e,t,s.sight),i=new r5,n=zp(e,t),r=uu(e,t,s,o);Uu(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),T5(e,t,s),D5(e,t,s),z5(e,t,s),this.forest=w6(e,t,s,r,o);const c=A6(e,t),l=q6(e,t,i,s);nu(o,s),au(o),iu(o,s);const h=k6(e,t,i,o.seedlings);this.floor=hu(e,t,i),o.finish(),e.shelter.attach(t),this.cranes=ou(e,t),this.grass=f=>{this.floor(f),this.forest(f),n(),h(f),c(f),l(f),o.update()},this.cave=n5(e,this.under,this.river),e.uniforms.uLampGrid.value=mu(),this.switch("surface")}r;surface=new V0;under=new V0;land=new t2;cave;zone="surface";stream=new V0;river=new V0;clouds=new V0;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const pt=8,Ci=(a,e)=>"ribbon"+((a>0?pt+1:0)+e),cf=a=>a<0?.223:.172,lf=a=>.014*a-.003,rr=.136,kl=.115;function L6(a){const e=oe(1664);a.piece("head",t=>{const s=t.frame(-.005,rr+.009,kl-.008,Q(-.41,-.116,-.127));for(const i of[-1,1]){const n=s.frame(.011*i,.001*i,.001,Q(.041*i,.43*i,.136*i));n.ball(0,0,0,.019,.012,.011,"knotband",3420470,18);for(let r=0;r<4;r++)n.frame(0,0,0,Q(.053*r,.416*i-.041*r,.24*i+.31*r)).ring(0,.0023*(r-1.5),0,.018,.012,.0027,"knotband",3881278,24,7)}const o=s.frame(-.002,.001,.003,Q(-.074,-.032,.152));o.loft([[-.014,.009,.008],[-.011,.013,.012],[0,.01,.015],[.011,.013,.01],[.015,.008,.008]],"knotband",4604747,21);for(const i of[-1,1])o.tube(Array.from({length:31},(n,r)=>{const c=r/30*B;return y(.0122*T(c),.009*i+.0013*k(c),.0134*k(c))}),.00141,"knotband",5394005,6)});for(const t of[-1,1]){const s=cf(t);for(let n=0;n<=pt;n++)a.joint(Ci(t,n),"head",lf(t),rr-s*n/pt,kl);const o=a.geo.start,i=a.joints.get(Ci(t,0)).pos.y;a.piece(Ci(t,0),n=>{const r=(c,l,h)=>{const f=k(3*A*c+.94*l*t+.76),d=.26+.74*j(0,.36,l),p=(c-.5)*(.02+.014*d)-.002*t*T(l*5)+.001*k(l*8),u=l**12*(.0058*k(4*c+t)+9e-4*T(21*c)),m=.0041*f*(1.39-.67*l)+d*.00157*k(15*c-2.9*l)+.0015*k(12*l+3*c);return h.set(p,-l*s+u,m)};n.patch("knotband",t>0?4604746:4933457,16,33,r,.125,.733,(c,l)=>.74+.223*k(A*c)+.089*T(3*A*c+l*t)-.077*l);for(const c of[.017,.983]){const l=h=>r(c,h,y());n.tube(Array.from({length:32},(h,f)=>l(f/31)),934e-6,"knotband",5721940,5);for(let h=0;h<26;h++){const f=y(c<.5?.00123:-.00123,0,44e-5);n.rod(l((h+.08)/26).add(f),l((h+.68)/26).add(f),29e-5,32e-5,"binding",8745841,3)}}for(let c=0;c<22;c++){const l=r(e(),1,y()),h=e()**1.74*.012,f=l.clone().add(y(.002*(e()-.5),-.001-h,.002*e()));n.rod(l,f,42e-5,1e-4,"knotband",J(5722201,e()*.52+.71),4)}});for(let n=o;n<a.geo.start;n++){const r=E((i-a.geo.p[n*3+1])/s)*pt,c=ee(pt-1,Math.floor(r)),l=r-c;a.indices[4*n]=a.ids.get(Ci(t,c)),a.indices[4*n+1]=a.ids.get(Ci(t,c+1)),a.weights[4*n]=1-l,a.weights[4*n+1]=l}}}const zi=y(),Ja=y(),zn=y(),Je=y(),hf=y(),zl=y(),cr=y(),ic=y(),w3=y(0,-1,0),ff=y(),df=new Te,Sn=new Te,nc=new Te,ds=new Te,k3=y(),e1=y();class z3{constructor(e){this.d=e,this.span=cf(e)/pt}d;p=Array.from({length:pt+1},()=>y());v=this.p.map(()=>y());prev=this.p.map(()=>y());span;reset(){this.p[0].set(lf(this.d),rr,kl);for(let e=1;e<=pt;e++){const t=e/pt;Je.set(this.d*(.086+.047*k(6*t)),-1,.043+.112*T(4.5*t)),this.p[e].copy(this.p[e-1]).addScaledVector(Je.normalize(),this.span),this.v[e].setScalar(0)}}force(e,t,s,o,i){const n=E(s*.144+.43*i),r=U(5.83,7.7,n),{p:c,d:l}=this,h=ee(17.7,s*s*(l<0?.236:.193))+i*(36-5*l);for(let f=1;f<=pt;f++){const d=f/pt,p=k(t*(6.37+.86*l)+1.42*l-6.89*d),u=T(t*(13.1+1.43*l)-d*9.47+l*2.671),m=.95+1.79*o+n*6.3+i*6.47,g=this.v[f];zn.copy(ff).addScaledVector(hf,.69+.51*d),zn.x+=l*(.619+.17*d)+m*(.724*p+.42*u)*d,zn.z+=h*(.54+.69*d)+.28+m*(.28*p+.275*u)*d,zn.y+=i*(8+m*.27*u)+n*W(s)*1.186*u*d,g.multiplyScalar(Math.exp(-e*r)).addScaledVector(zn,e),this.prev[f].copy(c[f]),c[f].addScaledVector(g,e)}}solve(e,t,s){const{p:o,d:i}=this,n=o[e],r=o[e-1],c=e/pt;e>1?(e1.subVectors(r,o[e-2]),Je.subVectors(n,r).sub(e1).multiplyScalar(t),n.sub(Je),r.addScaledVector(Je,2),e>2&&o[e-2].sub(Je)):(Je.set(i*.102,-1,.127).normalize(),n.lerp(Je.multiplyScalar(this.span).add(r),.031)),Je.subVectors(n,r);const l=Je.length();l<1e-5?Je.set(0,-1,0):Je.multiplyScalar(1/l);const h=l-this.span;e>1&&r.addScaledVector(Je,h*.37),n.addScaledVector(Je,-h*(e===1?1:.63));const f=.072+.045*j(.004,.11,n.y)-ee(.038,n.x*n.x*3.63);if(n.z=O(n.z,f,.041-.062*c),n.y=ee(n.y,rr+.095*c),s>0){ic.copy(cr).addScaledVector(zl,E(Je.subVectors(n,cr).dot(zl)/s)),Je.subVectors(n,ic);const d=Je.lengthSq();d<.044**2&&(d<1e-8&&Je.set(-1,0,0),n.copy(ic).addScaledVector(Je.normalize(),.044))}}finish(e){const{p:t}=this;for(let s=1;s<=pt;s++){const o=this.v[s].subVectors(t[s],this.prev[s]).multiplyScalar(1/e);o.lerp(this.v[s-1],ee(.29,e*14)),o.clampLength(0,3.11),Je.subVectors(t[s],t[s-1]).normalize(),o.addScaledVector(Je,-.14*o.dot(Je))}}bind(e,t,s){const{p:o,d:i}=this;for(let n=0;n<=pt;n++){const r=e.b[Ci(i,n)];r.position.copy(o[n]),e1.subVectors(o[ee(n+1,pt)],o[O(0,n-1)]).normalize(),r.quaternion.setFromUnitVectors(w3,e1);const c=n/pt,l=-.172*i+.273*k(4.17*c+.39*i)+c*(.378*k(t*2.932-4.1*c+i)+.133*T(t*5.21+1.44*i-6*c)),h=E(-this.v[n].x*.24,-.62,.62)+.249*k(9*t-6.18*c+i)*s;r.quaternion.multiply(df.setFromAxisAngle(w3,l+c*h))}}}class C6{tails=[new z3(-1),new z3(1)];pivot=y();rot=new Te;age=-1;solve(e,t,s=0){const{head:o}=e.b,i=e.animTime;o.getWorldPosition(zi),o.getWorldQuaternion(nc),Sn.copy(nc).invert(),Ja.subVectors(this.pivot,zi).applyQuaternion(Sn);const n=Ja.lengthSq(),r=t<=0||t>.11||this.age<0||W(i-this.age)>.2||n>4;this.age=i;const c=E(e.speed,0,8),l=ee(1,c*.151+s),h=e.mat.defines?.STAGE?0:e.mat.uniforms.uSurface?.value.z||0,d=(.715*k(1.4*i+.5*zi.x+.27*zi.z)+.26*T(2.31*i+.86*zi.z))*(1+.86*h)+h*3.69;hf.set(d,0,d*.54).applyQuaternion(Sn),ff.set(0,-11.2,0).applyQuaternion(Sn),ds.copy(Sn).multiply(this.rot),ds.w<0&&ds.set(-ds.x,-ds.y,-ds.z,-ds.w);let p=0;e.b.weapon.parent===e.b.scabbard&&e.mood!=="rest"&&s<.14&&(o.worldToLocal(e.tip(.171,cr)),o.worldToLocal(e.tip(-.294,k3)),p=zl.subVectors(k3,cr).lengthSq());const[u,m]=this.tails;if(r)for(const w of this.tails)w.reset();const g=r?1:O(1,Math.ceil(t*120)),v=r?1/144:t/g,b=1/g;Ja.multiplyScalar(b).clampLength(0,v*(.68+.51*l));const x=.29+.122*l;ds.slerp(df.identity(),1-b*x);for(let w=0;w<g;w++){if(!r)for(const z of this.tails){for(let S=1;S<=pt;S++){const M=z.v[S],q=z.p[S],F=S/pt;M.applyQuaternion(ds),q.applyQuaternion(ds).addScaledVector(Ja,F*.28)}z.force(v,i+t*(w+1-g)*b,c,h,s)}for(let z=0;z<7;z++)for(let S=1;S<=pt;S++){const M=(.022-.018*S/pt)*ee(1,v*128);u.solve(S,M,p),m.solve(S,M,p);const q=u.p[S],F=m.p[S],P=.026+.009*S/pt,L=F.x-q.x;if(L<P&&W(q.z-F.z)<.027&&W(q.y-F.y)<.026){const C=.45*(P-L);q.x-=C,F.x+=C}}for(const z of this.tails){for(let S=1;S<=pt;S++){const M=z.p[S],q=z.p[S-1];Je.subVectors(M,q).normalize(),M.copy(q).addScaledVector(Je,z.span)}r||z.finish(v)}}for(const w of this.tails)w.bind(e,i,l);this.pivot.copy(zi),this.rot.copy(nc)}}const t1=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,55,-9],[67,57,9],[63,27,19],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,66,-9],[73,64,14],[72,46,29],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,85,9],[79,83,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(a=>new Ct(a.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function l2(a,e,t=0){const s=B*(a-Math.floor(a)-.5),o=s<0?-1:1,i=W(s)/A,n=E(e)*(t1.length-1),r=Math.min(t1.length-2,Math.floor(n)),c=n-r,l=m=>{const g=t1[E(m,0,t1.length-1)].getPoint(i);return g.x*=o,g},h=l(r),f=l(r+1),d=h.clone().lerp(f,c*c*(3-2*c));d.addScaledVector(f.clone().sub(l(r-1)),.5*c*(1-c)*(1-c)),d.addScaledVector(h.sub(l(r+2)),.5*c*c*(1-c));const p=d.clone().sub(y(0,.074,.025)).normalize(),u=t+(.0024*k(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return d.addScaledVector(p,u),d.y+=.0011*k(s*29+e*4)+.0018*k(s*9-e*1.7)+.0023*T(34*s)*j(.23,0,e),d.x+=.0034*k(e*A*2.7),d}function D6(a){const e=oe(6354),t=(o,i,n=0)=>{const r=l2(o,i,n),c=j(-.025,-.078,r.z),l=Math.exp(-((r.x-.004)**2/12e-5));r.y+=c*(.0056*j(.4,0,i)-.0031*l+8e-4*T(r.x*72)),r.z+=.0061*c*j(.05,.19,i)+.0019*l*c;const h=j(.047,.072,W(r.x))*j(.143,.064,r.y)*j(-.043,.016,r.y);return r.x*=1.006+.013*k(42*r.y+31*r.z)-.036*h,r.z+=h*j(-.063,-.023,r.z)*j(.048,.008,r.z)*.004,r.z+=.0099*c*j(.111,.143,r.y)*j(.182,.152,r.y),r.y-=.005*j(.138,.21,r.y),r.z+=.0053*j(.12,.185,r.y),r},s=2236192;a.piece("head",o=>{const i=()=>J(s,.59+1.07*e());o.patch("combed",s,96,28,(p,u,m)=>m.copy(t(p,u)),38,1,(p,u)=>.54+.51*k(A*u)+.087*k(p*73));for(let p=0;p<153;p++){const u=p/153,m=.007+e()*.012,g=.0014+.0056*e(),v=.037*(e()-.51),b=e()*B;o.patch("combed",i(),3,16,(x,w,z)=>{const S=u+(x-.5)*m+w*v+k(A*w)*.007*T(u*24+b),M=g*(.28+k(A*x)*.61)*(.32+.71*k(A*w));z.copy(t(S,w,M))},1,1,(x,w)=>.739+.381*k(x*A)-.113*w)}const n=(p,u,m,g=!1,v=1)=>{const b=new Ct(p),x=e()*6.28,w=(e()-.5)*1.26,z=e()*.00108+26e-5;o.patch(g?"fringe":"combed",i().multiplyScalar(v),u>.0026?2:1,12,(S,M,q)=>{q.copy(b.getPoint(M));const F=j(.052,.086,W(q.x))*j(.175,.072,q.y);q.x*=1-.079*F;const P=j(.042,.012,W(q.x))*j(-.077,-.102,q.z);q.y+=P*(.0053+.0012*k(q.x*173)),q.z+=.0039*P,q.z+=j(-.137,-.103,q.z)*j(-.039,-.091,q.z)*j(.127,.161,q.y)*.0052;const L=m+w*M+.16*k(x+M*4.2),C=u*(S-.5)*(.64+k(A*M)*.54)*(1-.972*M**3);q.x+=C*T(L)+z*k(x+9*M),q.z+=C*k(L)+z*T(x+11*M),q.y+=C*.28*k(x+3*M)},1,1,(S,M)=>.89+.24*M)};for(let p=0;p<157;p++){const u=e(),m=(e()-.5)*.068,g=.003+e()*.012,v=Array.from({length:7},(b,x)=>{const w=x/6;return t(u+w*m,.017+w*.93,g*k(A*w)*(.86+.3*T(w*7.1)))});n(v,21e-5+e()*68e-5,u*B,!1,1.08)}{const p=oe(9397);for(let u=0;u<142;u++){const m=p(),g=p(),v=p(),b=(m-.5)*.104,x=j(.033,.052,W(b)),w=.1288-.023*x-.0028*T(b*121)+.0035*k(262*b)-.006*v,z=-.093+(w-.122)*.48+.021*(b/.054)**2,S=(b+.013*k(b*248))*.276,M=[y(b*1.15,.163-.011*x,-.064+.025*x),y(b+S,.152-.011*x,-.089+.021*x),y(b+.67*S,.136-.015*x,z-.001-.008*g),y(b+.29*S,w+.007,z-.005),y(b,w,z+.005)];n(M,16e-5+56e-5*g,.52*(m-.5),!1,1.44)}}for(let p=0;p<129;p++){const u=p%2===0?1:-1,m=u*e()*.117,g=e()-.5,v=.5+m,b=u*.009+g*.017,x=t(v,.079,8e-4);x.y-=.004+e()*.009,x.z-=.0016;const w=x.clone().add(y(-u*.003,-.004,.006)),z=x.clone().lerp(t(v+b,.132,.006),.53);z.x+=.0014*k(m*88+g*.32),z.z-=.003;const S=[w,x,z,t(v+b,.213,.009+.005*e()),t(v+b*.66,.33,.004),t(v,.57,.001)];n(S.reverse(),19e-5+58e-5*e(),.55*u,!1,2.21)}for(const p of[-1,1]){for(let g=0;g<50;g++){const v=e(),b=e()-.5,x=e(),w=e(),z=p*.5,S=[y(p*(.051+b*.026),.157+x*.021,-.046+.044*v),y(p*(.068+x*.009),.138+b*.028,-.072+.052*v),y(p*(.071+v*.008+x*.004),.099+b*.033,-.069+.054*v),y(p*(.071+v*.006+x*.005),.074+b*.028,-.059+.046*v),y(p*(.069+v*.004+.007*b),.037-w*.016,-.052+.038*v),y(p*(.061+v*.012+.009*b),.032-w*.046,-.039+.031*v+.012*b)];n(S,(g<9?.0028:79e-5)*(.49+.88*x),z*A,!0,.78)}for(let g=0;g<42;g++){const v=e(),b=e(),x=e()-.5,w=e(),z=p<0?.007:0,S=[y(p*(.012+.029*v),.15+x*.011,-.084+.01*v),y(p*(.036+.019*v),.148+x*.018,-.109+.005*v),y(p*(.062+.013*v),.122+.028*x,-.095+.016*v),y(p*(.063+.018*v),.095+.014*x,-.078+.017*v),y(p*(.058+v*.022+.012*x),.073-.041*b-z,-.077+.016*v+x*.008)];g<12&&(S[1].x*=.76,S[2].x*=.78,S[3].x*=.81,S[4].x*=.82,S[2].z-=.015,S[3].z-=.017,S[4].z-=.021,S[4].y+=.034),n(S,(g<18?64e-5:.00128)*(.3+w),.56*p,!0,1.24)}for(let g=0;g<22;g++){const v=e(),b=e(),x=e()-.5,w=e(),z=g<9,S=z?.019+.024*v:.044+.031*v,M=z?.068+.049*b:.011+.072*b,q=z?-.089+.009*w:-.049+.031*w,F=[y(p*S,.164+b*.019,q+.054),y(p*(S+.017),.164+.014*x,q+.006*x),y(p*(.071+v*.014),.127+w*.027,q-.016*b),y(p*(.075+v*.021),.102+.029*x,q+.012),y(p*(.081+v*.016),.073+.03*x,q+.011),y(p*(.068+v*.021),M,q-.019*x+.008)];z&&(F[1].x*=.75,F[2].x*=.78,F[3].x*=.78,F[4].x*=.82,F[5].x*=.796,F[1].z-=.014,F[2].z-=.015,F[3].z-=.009,F[4].z-=.014,F[3].y+=.016,F[4].y=.091+M*.124),n(F,(g%4?84e-5:.00173)*(.54+b),.6*p,!0,1.17)}const u=oe(447+p*971),m=u()*.007;for(let g=0;g<5;g++){const v=g<2,b=g===0?-.005:g===1?.001:.011,x=.006+.0078*g+m,w=.056+b+(p>0?.002:-.004),z=v?.089-g*.034+u()*.012:.038-.014*(g-2)-.016*u(),S=v?0:.005+.0055*(g-2),M=[y(x*p,.171,-.053),y((x+.011)*p,.159,-.084+.004*g),y((w-.012)*p,.143,-.105+S),y(w*p,.116,-.104+S),y((w+.003)*p,.095,-.098+S),y((w+.012*u())*p,U(.091,z,.49),-.094+1.88*S),y((w-.01+u()*.021)*p,z,-.087+2.4*S)];for(let q=0;q<16;q++){const F=u()-.5,P=(u()-.5)*.003,L=u()-.5,C=M.map((R,V)=>{const H=V/6;return R.clone().add(y(p*F*(.003+.012*k(H*A))+.004*L*H,H*H*.026*L+.001*k(H*7+q),P-.002*F*H+H*H*(q%5===0?-.011*u():.003*F)))});n(C,(q<4?.00179:51e-5)*(.51+.76*u()),.36*p+.27*L,!0,.75+.52*u())}}for(let g=0;g<39;g++){const v=u(),b=u()-.5,x=u(),w=u(),z=-.061+.093*v,S=[y(p*.037,.168,.017),y(p*(.075+.009*x),.151+.018*b,z-.019),y(p*(.088+.008*x),.124+.022*b,z-.016),y(p*(.086+.009*x),.091+.031*b,z-.019),y(p*(.078+.018*x),.091-.064*w,z-.007+.017*b),y(p*(.068+.016*x+.012*b),.078-.113*w,z+.004*w+.024*b)];n(S,(g%9===0?91e-5:43e-5)*(.64+u()*.61),p*.93+.7*b,!0,.97)}for(let g=0;g<60;g++){const v=e(),b=e(),x=(e()-.5)*.022,w=.5+p*(.3+.2*v),z=t(w,.05,.003),S=z.clone();S.y-=.017+.025*b,S.x-=p*.012*e(),S.z+=x;const M=S.clone().add(y(x,-.013*e(),.008*e())),q=[t(w,.58,.003),t(w+.013*p,.35,.011*e()),t(w,.18,.009),z,S,M];n(q,69e-5+e()*.0026,v*p*2,!0,.94)}}const r=oe(67904);for(const p of[-1,1]){const u=(g,v,b)=>{const x=.065+.0091*k(A*v)+.0031*k(g*A+v)-.0039*j(.71,1,v),w=.137-v*(.078+.015*j(.46,.92,g))-.014*k(A*v),z=-.03+v*(.083-.104*g)+.004*g+.007*T(g*6+v*3.2);b.set(x*p,w,z)};o.patch("combed",J(s,.86),18,14,u,4,1,(g,v)=>.61+.249*T(g*13.39+v*6));for(let g=0;g<64;g++){const v=g/63,b=r()-.5,x=r(),w=r(),z=Array.from({length:7},(S,M)=>{const q=M/6,F=y();return u(v,q,F),F.x+=p*(.004+.004*k(q*A)*x+.003*b+.0053*q),F.y+=.019*b*q+.003*w*q*q,F.z+=.007*b-.005*q*x,F});n(z,51e-5+.00156*w,.92*p,!1,.72+.61*x)}for(let g=0;g<33;g++){const v=r(),b=r(),x=-.046+.023*b,w=[y(.053*p,.119,-.069),y(.079*p,.096,x-.016),y((.074+.009*b)*p,.064,x-.009),y((.072+.004*v)*p,.035,x),y((.069+.009*v)*p,.02-.016*v,x+.002*b),y((.065+.009*v)*p,.001-.027*b,x+.0014*v)];n(w,23e-5+47e-5*r(),.78*p,!0,.91+r()*.66)}const m=oe(4999+73*p);for(let g=0;g<42;g++){const v=m(),b=m(),x=m(),w=m(),z=[y(.065*p,.136,.027),y(.082*p,.114,.034-.048*x),y((.082+.005*b)*p,.079,.026-.043*x),y((.074+.004*b)*p,.061-.013*v,.023-.021*x),y((.07+.004*b)*p,.04-.026*v,.026-.018*x+.007*w),y((.064+.006*b)*p,.021-.03*v,.013-.014*x+.012*w)];n(z,g%5===1?51e-5:.0011+.0029*w,-1.16*p,!1,.784+.62*b)}for(let g=0;g<68;g++){const v=.5+p*(.09+.291*m()),b=m(),x=m()-.5,w=.016*m(),z=.006+.166*m(),S=.45+.41*m(),M=Array.from({length:8},(q,F)=>{const P=F/7,L=v+.013*k(P*5+6*b)*P+.056*x*P;return t(L,z+S*P,(.0041+w*(.41+.61*b))*k(A*P))});n(M,29e-5+51e-5*b,p*(.89+x),!1,1.53+.72*b)}for(let g=0;g<31;g++){const v=r(),b=r(),x=r(),w=[y(.058*p,.124,.061),y((.076+.005*v)*p,.101,.046-.039*b),y((.077+.004*x)*p,.076,.037-.021*b),y((.069+.003*x)*p,.044,.032-.012*b),y((.052+.018*x)*p,.012-.019*v,.026+.024*b)];n(w,.00122+.0027*v,-.87*p,!1,.893)}for(let g=0;g<39;g++){const v=r(),b=.51+.045*p+.047*p*v,x=r(),w=b+p*.056,z=[t(b,.52),t(b,.38,.006),t(w,.227,.007),t(w+.024*p,.146,.003),t(w+.042*p,.093,.002)],S=z[z.length-1].clone();S.y-=.012+.008*v,S.x+=p*x*.008,S.z-=.009*r(),z.push(S),n(z,18e-5+x*58e-5,.48*p,g%5===1,1.14)}}for(const{s:p}of o.buckets.values()){const u=p.p;for(let m=0;m<u.length;m+=3){const g=u[m],v=u[m+1],b=u[m+2],x=W(g),w=g<0?-1:1,z=j(.014,.094,b)*j(.188,.112,v),S=j(.04,.068,x)*j(.11,.038,v)*j(-.032,-.008,b)*j(.067,.008,b),M=j(.045,.07,x)*j(.107,.036,v)*j(-.068,-.041,b)*j(.003,-.036,b),q=j(.083,.011,v);u[m]-=w*(.0062*z*j(.035,.083,x)+.0032*S+.0034*M),u[m+1]+=S*(.007+.006*k(154*g+94*b))+.005*M,u[m+2]-=b*z*(.141+.156*q),u[m+2]+=S*(.0026+.006*q),u[m+2]-=.003*M}}const c=o.frame(.002,.174,.065,Q(.896,.06,-.104));c.ball(0,.005,0,.04,.047,.042,"hair",s,21);const l=(p,u,m)=>{const g=p*B,v=-.017+u*.031+.0043*k(g-.24+u)+.0021*T(3*g+u*.23);return y(k(g)*m,v,T(g)*m*1.03)};for(let p=0;p<3;p++){const u=(g,v,b)=>{const x=v*.531+p*.274+.072*T(B*g+p),w=.0457-.0029*x+.0019*k(v*A)+.0012*T(12*g+2*v)+.0015*p;b.copy(l(g,x,w))},m=J(4342090,.88+e()*.31);c.patch("knotband",m,41,6,u,1.136,.11,(g,v)=>.79+.21*k(v*A));for(const g of[.012,.972])c.tube(Array.from({length:46},(v,b)=>{const x=y();return u(b/45,g,x),x}),.00101,"knotband",m,5)}const h=(p,u,m)=>{const g=A*(u-.5),v=.021+k(g)*.041,b=(.039+.004*T(3*p+u*3)+m)*T(g);return y(k(p)*b,v,.004+T(p)*b*1.023)};c.patch("combed",s,44,21,(p,u,m)=>m.copy(h(B*p+.61*u,u,0)),17,1);for(let p=0;p<36;p++){const u=B*p/36,m=.238+.18*e(),g=.002+e()*.004;c.patch("combed",i(),4,12,(v,b,x)=>{x.copy(h(u+m*(v-.5)+.44*b+.095*T(u+b*4),b,g*k(A*v)))},1,1)}for(let p=0;p<2;p++){const u=(m,g,v)=>{const b=B*m,x=(p+g)*.0072+.034+.002*k(b*3+.5*p),w=.0405+92e-5*k(g*A)-.0029*p+.0021*T(3*b+1.4);v.set(k(b)*w,x,.004+T(b)*w)};c.patch("linen",4530209,51,5,u,1,.06);for(const m of[.09,.93])c.tube(Array.from({length:52},(g,v)=>{const b=y();return u(v/51,m,b),b}),69e-5,"binding",6964791,5)}const f=c.frame(-.003,.042,.003,Q(-.13,.24,.21)),d=(p,u,m)=>{const g=U(-A*.5,A*.5,u),v=.036+k(g)*(.034+m)+.0025*k(7*p+5*g)*T(g),b=k(p)*(.036+m)*T(g)-.004*T(g*2),x=T(p)*(.042+m)*T(g)+.004;return y(b,v,x)};f.patch("combed",s,41,14,(p,u,m)=>m.copy(d(B*p+.5*u,u,0)),15,1);for(let p=0;p<54;p++){const u=B*p/54,m=.0015+.0059*e(),g=.16+.237*e();f.patch("combed",i(),3,11,(v,b,x)=>{x.copy(d(u+g*(v-.5)+.27*b+.18*k(3*u)*k(3*b),b,m*(.12+.88*k(A*v))))},1,1)}for(let p=0;p<39;p++){const u=p%2?-1:1,m=e()-.5,g=e()-.5,v=e(),b=u*1.71+v*.59,w=new Ct([d(b,.24,0),d(b,.45,.005),d(b+.064*u,.64,.005),y(u*(.037+.009*v),.059+.012*m,.019+.034*g),y(u*(.04+.009*v),.048+.012*m,.013+.039*g),y(u*(.051+.007*v+.009*g),.018+.03*m,.023+.048*g)]).getPoints(9);f.tube(w,w.map((z,S)=>(16e-5+25e-5*v)*(1-.89*(S/9)**2)),"hair",i(),3)}for(let p=0;p<111;p++){const u=B*e(),m=e(),g=p%4===0,v=.76*e(),b=Array.from({length:10},(x,w)=>{const z=w/9;return d(u+v*z,.026+(g?.58:.95)*z,.004+m*(g?.032:.013)*k(A*z*(g?.58:1)))});f.tube(b,b.map((x,w)=>(13e-5+28e-5*m)*(1-.91*(w/9)**4)),"hair",J(s,1.6+e()*.83),3)}}),L6(a)}const uo=10717027,s1=6525834,Sl=3485232,pf=(a,e)=>Math.exp(-(a*a)/(e*e));function R6(a){const e=a.frame(0,0,0,Q(.068,-.036,.043)),t=e.frame(0,-.002,0);for(let n=0;n<5;n++)t.frame(0,-.006+n*.006,0).ring(0,0,0,.043+.002*k(n),.042,.0032,"metal",n%2?s1:uo,37,5);const s=oe(82133);for(let n=0;n<9;n++){const r=e.frame(0,.008,0,B*n/9),c=n===0?.095:.053+.032*s(),l=(f,d,p,u=0)=>{const m=(f-.5)*2;return p.set(.023*m*(.771+.29*k(A*d))*(1-d**2)+d*d*.016,c*d,.042+.011*k(A*d)+.007*m*d+.005*(1-m*m)+u),p};r.patch("metal",n%2?4481117:5523517,6,9,(f,d,p)=>l(f,d,p),.037,.087);for(const f of[0,.483,1])r.tube(Array.from({length:10},(d,p)=>l(f,p/9,y(),61e-5)),.00143,"metal",uo,5);const h=l(.49,.29,y(),.002);r.ball(h.x,h.y,h.z,.0047,.009,.00171,"metal",s1,8,Q(0,0,-.23))}const o=e.frame(.006,.022,.004,Q(.127,.057,.136));o.rod(y(-.108,0,0),y(.096,0,0),.001,.0037,"metal",uo,7);for(const n of[.057,.062,.067,.083])o.rod(y(n,0,0),y(n+.003,0,0),.005,.005,"metal",uo,8);o.ball(.078,0,0,.009,.006,.006,"metal",s1,10),o.ball(.098,0,0,.007,.005,.005,"metal",uo,9);const i=e.frame(0,.019,-.05,Q(A/2));i.ring(0,0,0,.022,.022,.0029,"metal",uo,23,5),i.ball(0,-.001,0,.009,.005,.016,"metal",s1,13);for(const n of[-1,1])i.tube([y(.006*n,0,.011),y(.026*n,0,.023),y(.035*n,0,.046),y(.032*n,0,.053),y(.024*n,0,.038)],[.0014,.0021,.0029,.0017,48e-5],"metal",uo,5)}function uf(a,e){const t=(i,n,r,c=0)=>{const l=(2*i-1)*2.11,h=k(l),f=T(l),d=pf(l,.297),p=j(.952,1.99,W(l)),u=k(l*2.1-2.6*n+.63*T(5*n))+.72*T(6.91*l+n*4.1),m=(.0028*k(19*n+2.44*l)+.00171*k(33*n+4*l))*j(0,.141,n),g=U(.087,.091,n)+.003*T(24*n+6*l)+.004*k(A*n)+c,v=.039+.011*d-.0155*k(1.85*l)**2+.018*p,b=-.123+.064*h*h+.076*p+.014*k(l*3),x=U(.095,.092,n)+.0064*k(A*n)+.009*d+.0034*u+m+c,w=-.027-.005*d+.041*n**3;return r.set(h*g,U(v,b,n)+.0038*u*k(A*n),w-f*x),r},s=e?77:37,o=e?27:16;a.patch("blackSilk",14077899,s,o,t,.931,.439,(i,n)=>.78+.182*T(n*5.1+i)+.088*k(n*21-i*6));for(const[i,n]of[0,.039,.067,.883,.994].entries()){const r=Array.from({length:s+1},(c,l)=>t(l/s,n,y(),.0011));a.tube(r,i===0?.0018:.00114,i===0?"leather":"binding",i===1?6895666:i===3?4207672:Sl,4)}if(e)for(const i of[-1,1]){for(let c=0;c<23;c++){const l=.5+i*c*.0148,h=t(l,.059,y(),.0028),f=t(l+.00931*i,.066,y(),.0028);a.rod(h,f,61e-5,54e-5,"binding",8679517,4)}for(let c=0;c<3;c++){const l=.5+(.183+c*.033)*i,h=Array.from({length:19},(f,d)=>{const p=d/18;return t(l-i*.126*p,.082+p*(.41+c*.08),y(),.0023)});a.tube(h,.00126,"binding",c===0?7881527:5325113,5)}const n=t(.5+.213*i,.174,y(),.0043),r=a.frame(n.x,n.y,n.z,Q(0,-.964*i,.41));r.box(0,0,0,.018,.014,.002,"metal",7230017,Q(0,0,A*.25)),r.ball(0,0,-.0019,.0047,.0047,.0026,"metal",Sl,10)}}function V6(a,e){const t=oe(7581);a.piece("knot",s=>{if(e)for(let o=0;o<37;o++){const i=(o/36-.5)*2,n=t(),r=t(),c=.026*n,l=.028*t()-.014,h=.467+.23*r-.117*W(i),f=p=>{const u=p/15,m=i*(.037+.024*j(0,.53,u))+.012*k(u*7+i*.76)+l*u;return y(m,-h*u+.004*T(7*u),.013+c+.08*j(.02,.432,u)+.019*u+.007*k(8*u+n))},d=Array.from({length:16},(p,u)=>f(u));s.tube(d,d.map((p,u)=>(.0041+.006*n)*(.94+.175*k(A*u/15))*(1-j(.673,1.04,u/15))+19e-5),"hair",J(2433574,.54+.79*t()),5);for(let p=0;p<2;p++){const u=t()>.825,m=d.map((g,v)=>g.clone().add(y((t()-.5)*.0027,.004*p,.0038+.0034*T(v*1.22))));s.tube(m,64e-5,"hair",J(u?8877930:4471608,.44+.37*t()),3)}}for(const o of[-1,1]){const i=(e?.391:.226)+(o>0?.048:0),n=(r,c,l)=>{const h=.021+.019*k(A*c),f=e?.151:.096;l.set(o*(.021+.068*c+.024*k(6*c))+(r-.5)*h,-c*i+.011*T(r*A)+.012*k(4*c),.028+f*j(0,1,c)+.02*c+.007*k(A*r+13*c))};s.patch(e?"mist":"scarlet",e?11917011:12222313,7,23,n,.109,1.11),s.tube(Array.from({length:24},(r,c)=>{const l=y();return n(.941,c/23,l),l}),.0012,"metal",uo,4)}},s=>["knotEnd",j(.08,.35,-s.y)])}function E6(a){const e=a.role==="guide",t=oe(e?783:4482),s=e?2367522:1907228,o=()=>J(s,.53+.77*t()),i=(n,r,c=0)=>{const l=l2(n,r,c),h=j(0,.28,r)*j(.8,.12,r),f=j(-.016,-.096,l.z),d=pf(l.x-.002,.008);return l.y+=f*(.006*h+.003-.003*d),l.z-=f*.0032*h,l.y-=(e?.002:.007)*j(.6,.95,r),l.x*=1.043,l};a.piece("head",n=>{n.patch("combed",s,97,29,(c,l,h)=>h.copy(i(c,l)),52,1,(c,l)=>.68+.33*k(A*l));for(let c=0;c<83;c++){const l=c/83,h=.012+.008*t(),f=.021*t(),d=.002+.006*t();n.patch("combed",o(),4,13,(p,u,m)=>{m.copy(i(l+h*(p-.5)+f*u,u,(.0018+d*k(A*p))*(.21+.73*k(A*u))))},1.096,1,(p,u)=>.67+.38*k(A*p))}for(let c=0;c<176;c++){const l=t(),h=.014*(t()-.5),f=.0036+.006*t(),d=t(),p=Array.from({length:10},(u,m)=>i(l+h*m/9,.036+.096*m,f*k(A*(m+.09)/10)));n.tube(p,p.map((u,m)=>23e-5+53e-5*k(A*m/9)),"hair",e&&d>.84?J(10984330,.27+.56*t()):o(),3)}for(const c of[-1,1]){const l=new Ct([y(.039*c,.162,-.086),y(.064*c,.131,-.078),y(.073*c,.093,-.059),y(.074*c,.057,-.046),y(.072*c,.022,-.047),y(.073*c,-.009,-.048),y(.069*c,-.04,-.051)]);for(let h=0;h<62;h++){const f=t(),d=.013*(f-.47),p=.012*(t()-.5),u=e?.72+.439*t():.47+.268*t(),m=Array.from({length:12},(v,b)=>{const x=b*u/11,w=l.getPoint(E(x));return w.y-=.23*Math.max(x-1,0),w.x+=c*(p+.0042*k(x*3.16)),w.z+=d+.006*k(4*x+7*f)+.007*x*(t()-.5),w}),g=53e-5+81e-5*t();n.tube(m,m.map((v,b)=>g*(1-j(.422,1,b/11))+84e-6),"hair",e&&t()>.846?J(8483937,.21+.37*t()):o(),3)}}const r=n.frame(0,e?.176:.178,.074,Q(e?.261:.488,-.045,.018));r.ball(0,.039,0,.045,.049,.043,"hair",s,23);for(let c=0;c<39;c++){const l=r.frame(0,0,0,B*c/39),h=.041+.01*t();l.tube([y(.004,.002,h*.78),y(-.001,.032,h),y(-.005,.059,h*.977),y(.005,.078,h*.7),y(.009,.086,.006)],[.0028,.005,.0064,.005,.0021],"hair",o(),4)}if(e)R6(r);else{for(let l=0;l<7;l++)r.frame(0,-.005+.0043*l,0,Q(.076*k(l*3),0,-.083)).ring(0,0,0,.044,.046,.0042,"binding",J(5710622,.59+.73*t()),29,4);const c=r.frame(0,.009,-.045);c.box(0,0,0,.024,.025,.007,"metal",U6,Q(0,0,A*.25)),c.box(0,0,-.004,.014,.016,.005,"metal",Sl,Q(0,0,A*.25)),uf(n,!0)}}),V6(a,e)}const U6=9200465,Mn=[[62.03,62.03,62.03,87.84,87.61,89.32],[63.47,61.58,61.72,88.34,87.66,90.82],[64.55,61.09,61.26,89.21,87.86,91.38],[65.23,60.59,60.78,90.04,87.95,91.74],[65.72,60.09,60.31,90.43,87.97,91.58],[66.04,59.61,59.96,90.42,87.86,91.1],[66.16,59.24,59.78,89.99,87.63,90.24],[66.19,59.04,59.76,89.11,87.04,89.11],[66.12,59.02,59.87,87.57,85.92,87.62],[65.92,59.26,60.17,85.52,84.27,85.78],[65.62,59.78,60.67,83.04,81.81,83.47],[65.3,60.77,61.54,80.18,78.34,80.97],[64.96,62.32,62.88,77.31,74.75,78.42],[64.65,64.65,64.65,74.39,71.64,75.31],[65.34,65.34,65.34,70.21,69.03,70.74]];function oo(a,e){const t=Mn.length-1,s=E(a)*t,o=Math.min(t-1,Math.floor(s)),i=s-o,n=Mn[Math.max(0,o-1)][e],r=Mn[o][e],c=Mn[o+1][e],l=Mn[Math.min(t,o+2)][e];return r+.5*i*(c-n+i*(2*n-5*r+4*c-l+i*(3*(r-c)+l-n)))}function B6(a){for(const e of[-1,1]){const t=oe(78317+e*1411);for(const o of[!0,!1]){const i=a.geo.start,n=o?1:-1;a.piece("head",r=>{const c=r.shape("lid"),l=72,h=7;for(let f=0;f<=l;f++){const d=f/l,p=e*(18.5+28*d),u=oo(d,o?0:1)+(o?.113:-.371)*k(d*A),m=oo(d,2),g=oo(d,o?3:4),v=oo(d,5),b=j(0,.19,d)*j(.985,.78,d);for(let x=0;x<=h;x++){const w=x/h,z=j(.37,1,w),S=(o?1.93:1.39)*w,M=.091*k(w*A)-1.49*z,q=u+n*S,F=g+.28*b+M-.285+(o?.37:.57)*w,P=c.vertex(p*.001,q*.001,-F*.001,d,w+(o?0:2),o?5583145:12745830,.73+.27*b),L=m-n*.13+n*S,C=v+.11*n+.127*b+M-.297+.19*w;a.morphs.set(i+P,[0,(L-q)*.001,(F-C)*.001,0]),f&&x&&c.quad(P-h-2,P-1,P,P-h-1)}}})}const s=a.geo.start;a.piece("head",o=>{const i=o.shape("lashes");for(let n=0;n<75;n++){const r=.087+.843*(n+.34*t())/75,c=18.5+28*r,l=oo(r,0),h=oo(r,3),f=oo(r,2),d=oo(r,5),p=(1.84+2.41*t())*(.38+.74*j(.035,.58,r)),u=1.32*t()-.68+(r-.35)*3.46,m=.41+.64*t(),g=.029+.052*t();for(let v=0;v<=6;v++){const b=v/6,x=g*(1-.889*b**1.65);for(let w=0;w<2;w++){const z=w===0?1:-1,S=c+u*b+z*x,M=l+.149-.14*b+b*b*m+z*x*.56,q=h-.38+p*b,F=i.vertex(.001*e*S,.001*M,-.001*q,r,b,3154209);a.morphs.set(s+F,[0,.001*(f+.02-.756*b+b*b*m*.65-M),.001*(q-d+.24-p*.91*b),0]),w&&v&&i.quad(F-3,F-1,F,F-2)}}}})}}function G6(a){return a==="guide"?4:a==="stranger"||a==="bandit"?5:a==="hunter"?6:a==="villager"?7:a==="vendor"?3:a==="elder"?2:a==="smith"?1:0}function O6(a,e){const t=oe(3933),s=a.role==="smith",o=()=>J(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const n=t()-.5,r=n*.084,c=W(n)*2,l=t(),h=-.114+.022*c**1.84,f=-.027-.011*l+c*c*.008,d=(.52+t()*.98)*(s?.0013:.00176),p=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(r,f,h+.011),y(r*.99,f-.006,h),y(r*.94,f-p*.64,h-.003+l*.006),y(r*.82,f-p,h+.009)],[28e-5,d,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let n=0;n<(s?87:44);n++){const r=t(),c=.01+t()*.012,l=.003+.029*r,h=.009-.005*r+t()*.004,f=-.116+.015*r*r;e.tube([y(i*l,h,f+.009),y(i*(l+.002),h-.005,f),y(i*(l+.005),h-c*.68,f-.001),y(i*(l+.006),h-c*(.51+.66*r),f+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function W6(a,e){const t=oe(432+a.role.charCodeAt(0)*37),s=a.role==="smith",o=a.role==="elder",i=s,n=o?6510929:s?3354155:a.masked?1644829:2169886,r=a.masked?7610907:o?5002839:s?5521457:5849916,c=()=>J(n,.41+1.33*t()),l=(p,u,m=0)=>{const g=l2(p,u,m);return g.y-=j(.2,.95,u)*(o?.041:s?.015:0),g.z+=j(.2,.95,u)*(o?.023:s?.012:.004),g};e.patch("combed",n,i?61:36,i?19:13,(p,u,m)=>m.copy(l(p,u)),37,1,(p,u)=>.51+.54*k(A*u));const h=i?76:41;for(let p=0;p<h;p++){const u=p/h,m=.014+.021*t(),g=.007*t(),v=.021*(t()-.5);e.patch("combed",c(),2,i?11:7,(b,x,w)=>{w.copy(l(u+v*x+(b-.5)*m,x,.0011+g*(.147+.86*k(A*b))*k(A*x)))},1,1,(b,x)=>.61+.35*k(A*b)+.2*x)}for(let p=0;p<(i?107:50);p++){const u=t(),m=.05*(t()-.5),g=.004+.013*t(),v=Array.from({length:8},(w,z)=>l(u+z*m/7,z*.134+.029,g*k(z*.42))),b=32e-5+58e-5*t(),x=a.old&&t()<(s?.46:.64);e.tube(v,v.map((w,z)=>b*k(.04+z*.437)),"hair",x?J(11446172,.54+t()*.34):c(),3)}for(const p of[-1,1])for(let u=0;u<(i?34:21);u++){const m=t(),g=t()-.5,v=.037-t()*(a.woman?.084:.035),b=-.069+m*.051,x=a.old&&t()<.32;e.tube([y(p*(.048+g*.012),.167,b+.036),y(p*(.066+g*.018),.131,b-.003),y(p*(.071+.012*m),.098+g*.029,b),y(p*(.07+.01*m),.055+g*.019,b+.007),y(p*(.063+.01*m),v,b+.012+g*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",x?J(9406076,.3+.62*t()):c(),3)}const f=e.frame(0,o?.139:s?.166:.181,o?.103:s?.072:.061,Q(o?.88:.52,.041,-.068));f.ball(0,-.012,0,.048,.048,.042,"hair",n,15);const d=s?.046:.05;f.ball(0,.044,0,d,.044,d,"hair",n,16);for(let p=0;p<31;p++){const u=f.frame(0,.045,0,p*B/31),m=d*(.93+.13*t());u.tube([y(.006,.046,0),y(.004,.037,.63*m),y(0,.013,m),y(-.004,-.011,m),y(-.006,-.033,m*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let p=0;p<4;p++)f.ring(0,-.013+p*.006,0,.048,.048,.006,"binding",J(r,.6+.25*t()),19,4);if(a.woman||s){const p=o?7562067:11174227;if(f.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",p,7),a.woman&&f.ball(.093,.027,0,.014,.011,.011,"metal",o?6850936:14455403,9),a.role==="vendor"){const u=f.frame(.03,-.016,-.024,Q(-.171,.28,-.352));u.tube([y(0,0,0),y(.024,.032,-.016),y(.041,.049,-.021)],.0022,"binding",7364660,5);for(let m=0;m<7;m++){const g=2.391*m,v=.019*Math.sqrt(m/6),b=u.frame(.034+v*T(g),.044+v*k(g),-.024-t()*.012,Q(.18+t()*.33,-.48-.09*m,g));b.ball(0,0,-.001,.0031,.0032,.0027,"metal",10708009,6);for(let x=0;x<4;x++)b.frame(0,0,0,Q(-.15,.26,x*A/2)).ball(0,.005,0,.0037,.0052,.0021,"linen",J(16768401,.79+t()*.36),6)}for(const m of[-1,1])e.rod(y(m*.083,.035,-.007),y(m*.084,.013,-.006),.0011,.0014,"metal",p,5),e.ball(m*.084,.011,-.006,.0037,.0068,.0037,"metal",9349525,7)}}a.masked&&uf(e,!1),(s||a.role==="villager")&&O6(a,e),(a.woman||a.masked)&&a.piece("knot",p=>{for(const u of[-1,1])p.patch("linen",r,5,14,(m,g,v)=>{v.set((m-.5)*.034+u*(.011+g*.024)+.012*k(g*5+u),-g*(u>0?.225:.173)-.014*m*m,.008+g*.077+.019*k(A*g)+.014*m+.013*k(m*4))},.04,.22,(m,g)=>.87+.29*k(2.1*m));p.ball(0,.001,.011,.023,.021,.017,"linen",J(r,.83),8)},p=>["knotEnd",j(.064,.18,-p.y)])}function H6(a){if(So(a,0),So(a,1),a.hero?B6(a):So(a,6),(a.hero||a.role==="smith"||a.role==="guide"||a.woman)&&a.piece("head",e=>{for(const t of[-1,1])for(const s of a.hero||a.role==="smith"?[.00369,.01046,.0167,.0223]:[.00369,.01046]){const o=s<.008?.00389:.00324,i=a.hero?-.1021+25*s*s:-.1047+14*s*s+(a.woman?.0056:a.role==="guide"?.0018:0),n=(a.hero?63e-5:-.00498)+.0016*(s/.0223)**2;e.frame(t*s,n,i,Q(-.08,-t*s*(a.hero?38:26),-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*o,.00185],[-.00429,o,.00227],[.002,o,.00238],[.006,.83*o,.00165]],"enamel",13547414,11,(r,c,l)=>.54+.32*k(l*.92))}}),a.hero){D6(a);return}if(a.court){E6(a);return}a.piece("head",e=>W6(a,e))}const mf=16053489,Ml=5723218,ai=(a,e)=>Math.exp(-(a*a)/(e*e)),o1=.188,N6=.332,jl=.179,Wn=(a,e,t,s,o)=>a*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,gf=a=>.151+.038*j(0,1,a),ql=a=>jl+.181*(.5-.5*T(a*A)),vf=a=>.097*k(A*a)*(.92+.14*a),bf=a=>(e,t,s)=>{const o=(e-.5)*2*a,i=W(o),n=o*1.571,r=E((t-.5)*2),c=E(t*2),l=.0028*k(24*o-5*t+T(t*4.5))+.0021*k(13*o+t*9),h=.006*T(t*76+5*o+k(8*o+t*5))+.003*T(t*119-5*o),f=(l+h*ai(t-.218,.147)+.0016*je(e*42,t*33))*j(1,.77,i)*j(1,.87,t);if(t<=.5){const F=.151+.011*ai(c-.48,.27)+.007*ai(c-.78,.138);s.set((F+f)*k(n),U(-.014,jl,c),a*(.118+.009*k(A*c)+f)*T(n));return}const d=gf(r),p=U(.151*k(n),o*d,j(0,.8,r)),u=j(.67,1,i),m=.189*i,g=a>0?.398:.278,v=E(m/.087),b=.404-.046*j(.034,.203,m),x=U(g,b,a>0?j(.035,.088,m):v),w=a>0?.068*(1-j(.019,.091,m)):.139*(1-v**1.99),z=U(U(jl,x,r),ql(r),u),S=Wn(.118*T(n),.143-.043*i,.121-.016*i,w,r),M=U(S,vf(r),i**3.15),q=.0052*T(34*i+r*11)*ai(r-.729,.272)*j(.28,.68,i)*j(1,.86,i);s.set(p+f*o,z,a*(M+f+q))};function h2(a,e){const t=!e||e.fine;a.piece("body",s=>{for(const o of[-1,1]){const i=e?.shell||(o>0?"shirtBack":"shirt"),n=bf(o);s.patch(i,e?.body??(a.hero?mf:15851464),t?60:24,t?42:14,n,1,1,(l,h)=>{const f=ai(h-.47,.14)*(1-j(.01,.21,Math.min(l,1-l)));return(.73+.31*j(.111,.35,h))*(1-.38*f)*(.96+.057*k(l*22+3*h))});const r=(l,h)=>(n(.5+.5*l,1,h),h.y+=9e-4,h),c=Array.from({length:23},(l,h)=>r(.391+h*.605/22,y()));if(s.tube(c,.00214,"binding",e?.seam??4473415,5),!!t)for(let l=0;l<16;l++){const h=r(.412+.034*l,y()),f=r(.43+.034*l,y());h.y+=.0021,f.y+=.0021,s.rod(h,f,48e-5,6e-4,"binding",7695973,4)}}},s=>{if(s.y<.107)return["hip",.73*j(.107,0,s.y)];const o=j(.081,.149,W(s.x))*j(.106,.177,s.y);return[s.x<0?"capL":"capR",o]})}function S3(a,e,t){const s=!t||t.fine,o=e>0?0:.006,i=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(i.length=8);const n=u=>{const m=i.map((g,v)=>y(g[u]*e,g[u+1],g[u+2]-o*j(4,7,v)));return new Ct(m,!1,"catmullrom",.47)},r=n(0),c=n(3),l=(u,m,g,v=0)=>{const b=r.getPoint(m),x=c.getPoint(m),w=r.getTangent(m),z=y().crossVectors(x.clone().sub(b),w).normalize().multiplyScalar(e);g.copy(b).lerp(x,u);const S=.0029*k(u*A)+7e-4*T(m*44+u)+v;return g.addScaledVector(z,S),g},h=s?6:3,f=i.length*h,d=(u,m,g=0)=>l(u,m/f,y(),g);a.patch("binding",t?.lining??9863531,s?6:3,f,(u,m,g)=>{l(u*.355-.015,m*6.6/(i.length-1),g)},.041,.33,(u,m)=>.51+.25*k(u*A)),a.patch("binding",t?.lining??7693135,s?6:3,f,(u,m,g)=>{l(-.228*u,m*5.75/(i.length-1),g),g.y-=.024*u},.046,.35,()=>.57),a.patch(t?.shell||"shirtBack",t?.body??12960186,s?11:4,f,(u,m,g)=>{l(.03+u*(1.01+.3*j(0,.4,m)),m,g,-.007),g.y-=.004},.31,.746,()=>.72),a.patch(t?.trim||"sleeve",t?.edge??16777215,s?10:5,f,(u,m,g)=>{const v=.23-.21*j(5.2,6.16,m*(i.length-1));l(U(v,1,u),m,g,.0014)},t?.181:.263,t?1.543:.711,(u,m)=>1.02+.09*k(4.3*u)+.052*k(19*m));for(const[u,m]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const g=Array.from({length:f+1},(v,b)=>d(u>.5?u:u-.19*j(5.2,6.16,b/h),b,.0024));a.tube(g,m,t&&u<.99?"metal":"binding",t?.seam??(u<.24?8089697:Ml),4)}if(!s)return;const p=Math.ceil(r.getLength()/.0076);for(let u=0;u<p;u++){const m=d(.874,f*(u+.07)/p,.0028),g=d(.873,f*(u+.69)/p,.0028);a.rod(m,g,49e-5,46e-5,"binding",8813421,3)}}function f2(a,e){S3(a,1,e),S3(a,-1,e)}function d2(a,e,t){const s=!t||t.fine,o=gt(e),i=oe(o>0?782:971),n=o1*o;a.piece("sleeve"+e,r=>{const c=(h,f,d)=>{const p=B*h+A*o*.5,u=k(p)*o,m=T(p),g=m<0?-1:1,v=.5+Math.asin(E(u,-1,1))/A,b=j(-.77,.87,u),x=j(.977,.406,f),w=.008*k(3*p+f*2.1)+.005*k(5*p-2*f)+.0041*T(2*p-7*f),S=(.0059*k(5*p-1.9*f+.56*T(11*f))+.0032*k(9*p-f*3.3)+.0018*T(p*14+f*4)+.0028*T(21*f+4*p)*ai(f-.29,.21)+.0022*T(36*f-3*p)*ai(f-.54,.29))*x,M=Wn(o1+.084*u,o1+.073*u,.164+.071*u+.024*b,gf(v),f),q=a.hero||t?Wn(.011+.021*b+.006*m,.093+.037*b,.136+.197*b,ql(v),f):Wn(.111+.018*b+.006*m,.163+.018*b,.17+.197*b,ql(v),f),F=Wn(.092*m,.085*m,.101*m,g*vf(v),f);d.set(o*(M+S*u)-n,q-N6+w*x,F+S*m)};r.patch(t?.shell||"sleeve",t?.body??(a.hero?mf:15326143),s?84:26,s?33:13,c,1,1,(h,f)=>{const d=B*h+A*o*.5;return(1-.28*j(.09,-1,k(d)*o)*j(.086,.655,f))*(.93+.071*k(f*7+h*9))});const l=(h,f)=>{const d=y();return c(h,f,d),d};t&&r.patch(t.trim,t.edge,s?72:24,5,(h,f,d)=>{c(h,.004+.086*f,d),d.x*=s?1.044:1.075,d.z*=s?1.052:1.074},1.5,.124);for(const h of t?[.004,.093,.973]:[.007,.051,.067,.95,.987])r.tube(Array.from({length:s?85:29},(f,d)=>l(d/(s?84:28),h)),h<.01?.00222:.00106,"binding",t?.seam??(h<.01?4670794:Ml),4);if(r.patch(t?.shell||"sleeve",t?.lining??7367009,s?48:24,6,(h,f,d)=>{c(h,0,d),d.x*=1-.46*f,d.z*=1-.35*f,d.y+=.028*f},.93,.15,()=>.65,!0),!t)for(let h=0;h<46;h++){const f=i(),d=l(f,0);r.rod(d,d.clone().add(y(.003,-.008*i(),.001)),69e-5,9e-5,"binding",J(Ml,.72+i()),3)}},r=>{const c=r.x*o+o1,l=j(.276,.191,c)*(a.hero||t?j(-.177,-.153,r.y):j(-.17,-.144,r.y));return l>0?["cap"+e,l]:null})}const bo=12552782,$6=9927008,Q6=12425335,lr=6176043;function I6(a,e){const t=new Ct([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(o,i,n)=>{n.copy(t.getPoint(i));const r=t.getTangent(i),c=(o-.5)*.031,l=Math.atan2(r.x,Math.hypot(r.y,r.z));return n.x=e*(n.x+c*T(l)),n.y+=c*k(l),n.z+=e*.0024+.0014*k(A*o),n};a.patch("hide",Q6,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])a.tube(Array.from({length:34},(i,n)=>s(o,n/33,y())),.00198,"binding",lr,5);for(const o of[0,1])a.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",bo,7);a.frame(.099*e,.31,-.13,Q(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",bo,14,4)}function Y6(a){const e=oe(8168);a.piece("hip",t=>{const s=t.frame(0,.147,0);for(const r of[-1,1])I6(s,r);const o=(r,c,l)=>{const h=2*r-1,f=.101+.097*j(0,.333,c)+.027*c,d=.091-.041*j(.127,.53,c),p=(.01*k(13*h+c*4.6)+.006*T(24*h-c*4))*(.26+.64*c),u=j(.316,.964,c);return l.set(h*f,.268-.717*c+.008*T(4*r+.6)*c+.028*j(.93,1,c)*h*h,-.188+.013*c-.092*u+h*h*d*j(0,.276,c)+p+.004*k(45*c+4*r)),l};s.patch("hide",J(13674117,1.38),42,48,o,1,1,(r,c)=>.95-.43*c+.097*k(6*r+5*c)-.26*j(.828,.97,c));for(const r of[0,1,2,3]){const c=f=>r<2?o(r,f,y()):o(f,r-2,y());s.tube(Array.from({length:41},(f,d)=>c(d/40)),.0046,"binding",5716778,6);const l=r<2?74:40,h=f=>{const d=r<2?o(r===0?.027:.973,f,y()):o(f,r===2?.017:.98,y());return d.z-=.0015,d};for(let f=0;f<l;f++)s.rod(h((f+.04)/l),h((f+.749)/l),96e-5,71e-5,"binding",J($6,.72+.51*e()),3)}for(const r of[-1,1])s.ball(r*.081,.251,-.19,.006,.006,.0026,"metal",bo,8);for(const r of[-1,1])s.ball(r*.169,.085,-.128,.006,.006,.0038,"metal",bo,8);s.patch("hide",13216394,52,7,(r,c,l)=>{const h=r*B;l.set(.208*k(h),-.041+.061*c-.015*T(2*h),.175*T(h)-.024)},2,.37,(r,c)=>.54+.26*k(c*A));for(const r of[-.055,.007])s.ring(0,r,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,Q(.056,-.38,-.124));for(const r of[-1,1])i.box(.041*r,0,0,.006,.078,.008,"metal",bo),i.box(0,.036*r,0,.081,.005,.008,"metal",bo);i.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",bo,5);for(let r=0;r<3;r++)s.ball(.017-r*.021,-.022,-.202+.002*r,.0026,.0026,.002,"metal",2434088,6);const n=s.frame(-.198,-.055,-.011,Q(-.071,.366,.173));n.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",lr,17),n.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let r=0;r<2;r++){const c=r===0?.042:-.014;n.rod(y(0,-.039,c),y(-.026,.114-.049*r,c),.012,.015,"metal",r===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*j(.084,-.29,t.y)*j(0,.17,W(t.x))]:["body",j(.084,.279,t.y)]),a.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const n=(s-.5)*B,r=.008*T(n*9-3.17*o)+.004*T(19*n+5*o);i.set((.189+.041*o+r)*k(n),.151-o*.29+.012*T(5*n)*o,(.135+.044*o+r)*T(n)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",j(.087,-.18,t.y)])}function _6(a){h2(a),a.piece("body",f2),Y6(a);for(const e of h0){const t=gt(e);d2(a,e),a.piece("upper"+e,s=>{const o=(i,n,r)=>{const c=i*B,l=.075+.006*k(A*n)+.0023*k(6*c+8*n);return r.set(l*k(c),-.224+n*.067+.008*T(c),l*1.044*T(c)),r};s.patch("sleeve",13944753,36,7,o,1,.35,(i,n)=>.83-.12*k(9*n));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(n,r)=>o(r/36,i,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,n,r)=>.894+.08*T(4*n)-.17*j(2,5,r))},s=>["fore"+e,.44*j(-.224,-.323,s.y)]);for(const s of[2,4])So(a,s+(e==="R"?0:1));a.piece("fore"+e,s=>{const o=(i,n,r)=>{const c=B*i,l=.039+.028*n+.0028*T(39*n-1.78*k(c))+.004*k(n*A);return r.set(l*k(c),-.279+.193*n+.012*T(2*c+n),l*1.052*T(c)),r};s.patch("hide",13412487,32,31,o,1,.99,(i,n)=>.67+.17*T(4*i+n)+.06*k(n*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(n,r)=>o(r/28,i,y())),i<.8?.0044:.0033,"leather",lr,6);for(let i=0;i<2;i++){const n=Array.from({length:31},(r,c)=>o(c/30,.16+i*.52+(i>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(n,.006,"binding",J(lr,.89+i*.36),6)}for(let i=0;i<4;i++){const n=.19+.19*i,r=o(.5-.25*t,n,y());s.ball(r.x*1.053,r.y,r.z,.0033,.0047,.0043,"metal",bo,7)}})}}const Eo=(a,e,t,s,o,i,n,r,c,l=!1)=>({shell:a,trim:e,body:t,edge:s,seam:o,lining:i,sash:n,hide:r,length:c,fine:l}),yf={guide:Eo("ivory","mist",15334143,11917286,11636051,13034459,3890272,5260602,.978,!0),stranger:Eo("blackSilk","scarlet",15853284,13019539,9990746,3551282,6561833,3614249,.809,!0),bandit:Eo("blackSilk","scarlet",14276566,12754831,7951939,3681062,7350052,4600113,.622),vendor:Eo("ivory","scarlet",15243377,16238224,11370837,15125908,6895657,6636084,.947),elder:Eo("ivory","mist",7307139,10271402,8482906,12762016,4344134,5259576,.895),hunter:Eo("ivory","mist",7500870,13151625,8876098,12097906,4407340,6503721,.613),villager:Eo("ivory","ivory",5533815,9941679,7825497,14006681,5260341,6833971,.551)},Xs=(a,e)=>Math.exp(-(a*a)/(e*e)),an=6791058,rn=4143424,li=9398856,M3=10717027;function ct(a,e,t,s,o,i,n,r,c,l="binding"){const h=Array.from({length:n+1},(f,d)=>{const p=y();return e(U(t,o,d/n),U(s,i,d/n),p),p});a.tube(h,r,l,c,4)}function xf(a,e,t,s,o=11){const i=a.frame(e.x,e.y,e.z),n=oe(141);i.cyl(0,-.009,0,.008,.015,"metal",li,10);for(const r of[-.005,-.012])i.ring(0,r,0,.0083,.0083,.0016,"binding",8737836,9,4);for(let r=0;r<o;r++){const c=r/o*B,l=.007*k(c),h=.007*T(c),f=t*(.91+.14*n());i.tube([y(l*.76,-.013,h*.76),y(l,-.028,h),y(l*1.4,-.57*f,h*1.5+.008),y(l*1.69+n()*.003,-f,h*1.74+.009)],[.0019,.0027,.0026,28e-5],"binding",J(s,.56+.87*n()),3)}}function cn(a,e,t,s,o,i,n){const r=a.frame(e,t,s,Q(A/2));r.ring(0,0,0,o,o,.0026,"metal",i,22,4),r.ring(0,-7e-4,0,o*.82,o*.82,o*.116,"metal",n?an:rn,28,6),r.ball(0,.001,0,o*.27,.004,o*.27,"metal",n?an:6300196,12);for(let c=0;c<4;c++){const l=r.frame(0,0,0,c*A*.5),h=[y(.03*o,0,.21*o),y(.34*o,0,.27*o),y(.49*o,0,.51*o),y(.33*o,0,.68*o),y(.22*o,0,.51*o)];l.tube(h,.0016,"metal",i,4)}}function X6(a,e){const t=a.masked,s=e.fine,o=a.role==="guide",i=s?64:28;a.piece("hip",n=>{const r=(f,d,p)=>{const u=B*f,g=k(d*27+u+1.2*T(3*u+5*d))*.0027+k(d*13+2*u)*.0024+.011*k(A*d);p.set((.165+g)*k(u),.119+.116*d+.009*k(u+.5),(.137+g)*T(u))};n.patch("linen",e.sash,i,s?24:13,r,1.03,.19,(f,d)=>.78+.16*T(7*d));for(const f of[-1,1]){const d=(p,u,m)=>{const g=B*p,v=.006*k(A*u)+f*.002,b=(u-.5)*.037+.184;m.set((.177+v)*k(g),b+f*.024*k(2*g-.713)+.003*T(5*g),(.147+v)*T(g))};n.patch(e.trim,t?13534822:e.edge,i,6,d,3.34,.138,(p,u)=>.89+.12*k(u*A)),ct(n,d,0,.056,1,.056,i,.00171,e.seam),ct(n,d,0,.971,1,.971,i,.0015,e.seam)}const c=(f,d,p)=>{const u=B*f,m=.003*T((d-.5)*A);p.set((.183+m)*k(u),.141+.052*d+.0051*T(2*u),(.155+m)*T(u))};n.patch("hide",J(e.hide,3.54),i,6,c,2.46,.223);for(const f of[.03,.941])ct(n,c,0,f,1,f,i,.0022,e.hide);const l=o?11374693:t?li:7758148;if(s||t)for(let f=0;f<10;f++){if(f===5)continue;const d=B*f/10,p=.167+.0051*T(2*d),u=n.frame(.184*k(d),p,.157*T(d),d);u.box(0,0,0,.026,.055,.008,"metal",l),u.box(0,0,.004,.021,.047,.005,"metal",o?3692887:rn);for(const m of[-.016,.016])u.ball(0,m,.008,.0038,.0038,.0026,"metal",l,6)}const h=n.frame(.013,.177,-.161,Q(0,-.081,-.05));h.box(0,0,0,.122,.057,.017,"metal",l),h.box(0,0,-.011,.114,.052,.011,"metal",o?3299674:rn);for(const f of[-1,1])h.box(.044*f,0,-.019,.021,.019,.003,"metal",l,Q(0,0,A/4)),h.ball(.044*f,0,-.019-.003,.008,.007,.003,"metal",o?an:4927013,8);if(s&&cn(h,0,0,-.021,.031,e.seam,o),a.role==="hunter"||a.role==="villager"){const f=n.frame(.151,.161,.048,Q(-.13,.613,-.14));f.tube([y(0,0,0),y(.044,-.062,-.019),y(.064,-.122,-.022)],.012,"leather",e.hide,6);const d=f.frame(.065,-.18,-.02);d.loft([[-.083,.018,.028],[-.066,.056,.067],[-.031,.058,.072],[.014,.051,.064],[.032,.044,.057],[.043,.028,.041],[.059,.005,.011]],"leather",7294262,21,(p,u,m)=>(p.x+=.004*T(u*5),m===4?.6:1)),d.ring(0,.04,0,.047,.059,.007,"binding",10122833,13,4)}}),a.piece("strap",n=>{const r=n.frame(-.032,.023,-.247,Q(.12,.05,-.123));for(const c of[-1,1]){const l=(h,f,d)=>{const p=(h-.5)*.043;d.set(c*(.023+.013*f+k(6*f+c)*.012)+p,.004-f*(c===1?.233:.321),-.015-.048*f+.018*k(f*4+c)+.007*T(9*h+f))};r.patch(e.trim,e.edge,7,13,l,.15,1.1);for(const h of[.04,.96])ct(r,l,h,0,h,1,12,.00132,e.seam)}if(s){const c=r.frame(.082,-.016,.015,Q(.19,-.021,-.46));c.tube([y(0,0,0),y(.008,-.027,-.013),y(.016,-.089,-.025),y(.016,-.138,-.035)],.0034,"binding",e.sash,6);const l=c.frame(.016,-.162,-.036);cn(l,0,0,0,.038,e.seam,o),xf(l,y(0,-.036,0),.114,o?3965302:9384488)}},n=>["hip",j(-.11,-.009,n.y)])}function K6(a,e){const t=e.fine,s=a.role==="guide",o=t?38:19,i=t?42:19,n=e.length>.75;a.piece("hip",r=>{const c=(l,h,f)=>{const d=B*l,p=.161+(n?.096:.061)*h-.006*k(A*h)+h*.006*k(12*d+2*h);f.set(p*k(d),.184-(n?e.length-.091:.423)*h,(.125+(n?.067:.036)*h)*T(d))};r.patch(e.shell,J(e.body,.61),o,15,c,2.3,.88)},r=>[r.x<0?"thighL":"thighR",(n?.63:.77)*j(.12,-.221,r.y)*j(.015,.115,W(r.x))]);for(const r of h0){const c=gt(r);a.piece("robe"+r,l=>{const h=(p,u,m,g=0)=>{const v=u*((n?.112:.087)+.029*k(A*u)),b=j(.14,.937,u),x=U(-.128+.232*b,A+(r==="L"?.287:.042)-b*.397,p),w=.011*k(15*x-2*u+.91*k(4*x))+.0034*k(27*x-4*u)+.003*T(7*x+.75*u),z=.172+v+.014*k(A*u)+g+(.24+.76*j(0,.78,u))*w,S=.122*(1-k(A*p))+.024*T(7*p+c)+.019*k(21*p),M=c*z*k(x),q=.076-u*(e.length-.02)+u**3*S+.009*k(7*p+4*u),F=(z-.027-.024*b)*T(x)+.031*b;m.set(M-c*.122,q,F)};l.patch(e.shell,e.body,o,i,h,1.48,2.24,(p,u)=>(.95-.19*u+.061*k(47*p-3*u))*(.68+.32*j(0,.138,u)));const f=(p,u,m)=>h(p,.946+.054*u,m,.0067);l.patch(e.trim,e.edge,o,4,f,2.27,.173);for(const p of[.056,.969])ct(l,f,0,p,1,p,o,.00167,e.seam);const d=(p,u,m)=>h(.934+.066*p,u,m,.0079);if(l.patch(e.trim,e.edge,5,i,d,.193,t?3.67:1.4,(p,u)=>1-.23*u),ct(l,d,.024,0,.024,1,i,.00139,e.seam),t)for(const p of[.84,.872,.931])ct(l,(m,g,v)=>h(m,p,v,.0012),0,0,1,0,o,94e-5,e.seam)},l=>l.y>-.143?["hip",j(-.143,.061,l.y)]:l.y<-.303?["robeEnd"+r,j(-.303,-.686,l.y)]:null)}a.piece("back",r=>{const c=(f,d,p)=>{const u=(f-.5)*2,m=(s?.185:.126)+d*.062,g=e.length-.015-.088*u*u+.018*T(17*f);p.set(u*m,-d*g+.013*k(8*f),.038+.156*d-.091*u*u+.036*k(A*d)+.017*d*k(32*f+d))},l=t?37:16;r.patch(e.shell,J(e.body,.95),l,i,c,.93,n?1.97:1.21,(f,d)=>.97-.27*d+.058*k(28*f));for(const f of[.026,.976])ct(r,c,f,0,f,1,i,.0022,e.seam);const h=(f,d,p)=>{c(f,.939+.061*d,p),p.z+=.003};if(r.patch(e.trim,e.edge,l,3,h,1.86,.246),t)for(const f of[.031,.042,.964,.976])ct(r,c,f,0,f,1,i,.00135,e.seam,"metal")},r=>["backEnd",j(-.21,-.493,r.y)])}function Z6(a,e,t){const s=gt(e),o=t.fine,i=a.role==="guide",n=a.court,r=o?44:21;d2(a,e,t),a.piece("fore"+e,c=>{const l=u=>.044+.037*(1-u)+.017*k(A*u),h=(u,m,g)=>{const v=u*B,b=(i?.026:a.woman?.02:.004)*k(A*m)*j(.18,.495,m),x=l(m)*(.793+.207*j(.14,.51,m))+(.0051*k(5*v+2*m)+.0037*T(9*v+11*m)+.0044*T(23*m+3*v));g.set(x*k(v)+b*s*.38,.071-.337*m+.006*T(3*v+5*m),x*1.072*T(v)+b)},f=a.masked?.468:a.woman||i?1:.687,d=(u,m,g)=>h(u,m*f,g);c.patch(t.shell,t.body,r,o?27:14,d,.989,.683,(u,m)=>.77+.13*k(14*m+7*u)+.073*k(19*m+9*u));const p=(u,m,g)=>{d(u,.847+.153*m,g),g.x*=1.047,g.z*=1.05};c.patch(t.trim,t.edge,r,5,p,1.41,.197);for(const u of[.048,.93])ct(c,p,0,u,1,u,r,.00161,t.seam);if(c.patch("linen",t.lining,r,3,(u,m,g)=>{p(u,.998,g),g.x*=1-.637*m,g.z*=1-.633*m,g.y+=.027*m},.44,.09,()=>.39),f<1){const u=a.masked?.059:.073,m=(g,v,b)=>{const x=g*B,w=.04+.019*v+.0023*k(31*v+5*x);b.set(w*k(x),-.272+(.276-u)*v,w*1.111*T(x))};c.patch("hide",J(t.hide,3.9),r,15,m,1,.69);for(const g of[.04,.184,.751,.963])ct(c,m,0,g,1,g,r,.0031,t.hide);for(let g=0;g<4;g++){const v=-.257+g*.044,b=.043+g*.005,x=c.frame(0,v,0,Q(.105*T(3*g),1.1*g,.138*s*k(g*3)));x.loft([[-.016,b,b*1.096],[-.012,b+.006,b*1.096+.007],[.011,b+.008,b*1.09+.008],[.014,b,b*1.09]],"leather",J(t.hide,1.24),r),g%3===0&&x.ring(0,-.011,0,b+.004,b*1.091+.007,.00183,"metal",t.seam,r,4)}if(a.masked){const g=(v,b,x)=>{const w=(v-.5)*2.09+A*.5*s,z=.053+.021*b+.006*Xs(v-.5,.089);x.set(k(w)*z,-.241+.112*b+.048*b*Xs(v-.5,.271),T(w)*z*1.113)};c.patch("metal",rn,15,7,g);for(const v of[.03,.947])ct(c,g,0,v,1,v,16,.0029,li,"metal");for(const v of[.067,.433,.57,.94])ct(c,g,v,.01,v,.983,7,.00178,6444105,"metal")}}},c=>c.y>-.058?["upper"+e,j(-.061,.062,c.y)]:null),So(a,e==="R"?2:3),n&&a.masked&&So(a,e==="R"?4:5)}function J6(a){const e=yf[a.role];h2(a,e),a.piece("body",t=>{if(f2(t,e),a.masked){sm(a,t,e);return}if(a.role!=="guide")for(const s of[-1,1]){const o=y(.065*s,.273,-.107),i=new Ct([o,y(.104*s,.227,-.116),y(.14*s,.171,-.082),y(.158*s,.157,-.031)]);t.tube(i.getPoints(14),.0018,"binding",e.seam,4)}}),X6(a,e),K6(a,e),a.role==="guide"&&om(a,e),(a.role==="elder"||a.role==="hunter")&&im(a,e),a.role==="villager"&&nm(a,e);for(const t of h0)Z6(a,t,e),a.masked&&tm(a,t,e)}function em(a,e){const t=yf[a.role],s=gt(e),o=t.fine?37:17,i=a.role==="guide",n=a.masked,r=t.seam,c=n||i,l=n?2696749:i?8028798:a.woman?4208178:4603188,h=n?2366753:i?4209460:5062194;a.piece("thigh"+e,f=>{const d=(p,u,m)=>{const g=B*p,v=Xs(u-.18,.155),b=.066+.029*u+.008*k(A*u)+(.004+.002*v)*k(g*11+.41*k(11*u))+v*(.0064*T(51*u-4*g)+.004*k(g*3+u*76));m.set(k(g)*b,-.486+.557*u,T(g)*b*1.093-.02*v)};f.patch("linen",l,o,t.fine?28:17,d,.74,.82,(p,u)=>.86-.17*u+.135*k(23*p+4*u))},f=>f.y>-.074?["hip",j(-.072,.061,f.y)]:f.y<-.361?["shin"+e,.886*j(-.36,-.473,f.y)]:null),a.piece("shin"+e,f=>{f.loft([[-.346,.039,.049],[-.227,.051,.056],[-.156,.056,.06],[-.099,.064,.069],[-.083,.075,.081],[-.041,.071,.077],[.004,.073,.077],[.063,.066,.074]],"linen",l,o,(p,u,m)=>{const g=.0043*k(8*u+m)+.0021*k(15*u-m*.416);return p.x+=k(u)*g,p.z+=T(u)*g,.86+.1*k(A*m)});const d=(p,u,m)=>{const g=B*p,v=.053+.018*u+.0057*k(A*u)-.007*Xs(u-.19,.143),b=.0021*k(42*u+4*g)+.0039*k(32*u-g*3)*Xs(u-.256,.154);m.set((v+b)*k(g),-.442+.348*u+.027*u*u*T(g+A),.021*(1-u)+(v+b)*1.117*T(g))};f.patch("hide",J(h,4.47),o,26,d,.994,1,(p,u)=>.71+.27*u+.056*T(35*p));for(const[p,u]of[.161,.715,.924].entries()){const m=(g,v,b)=>{d(g,u+.072*v,b);const x=g*B;b.x+=.0048*k(x),b.z+=.0055*T(x)};f.patch("leather",J(t.hide,1.21),o,5,m,.6,.042);for(const g of[.02,.983])ct(f,m,0,g,1,g,o,.00153,c&&p===2?r:h,c?"metal":"binding");if(c||p===0){const g=y();m(.5+.167*s,.5,g);const v=f.frame(g.x,g.y,g.z,.97*s);v.box(0,0,-.002,.023,.018,.006,"metal",r,Q(0,0,A/4)),v.ball(0,0,-.005,.006,.006,.003,"metal",i?an:rn,6)}}if(c)for(const p of[-1,1]){const u=(g,v,b)=>{d(g,v,b),b.z-=.002,b.x+=.0026*p},m=.5-p*.108;ct(f,u,m,.029,m,.99,24,.00154,r)}},f=>f.y>-.067?["thigh"+e,.93*j(-.067,.065,f.y)]:null)}function tm(a,e,t){const s=gt(e),o=a.court;a.piece("upper"+e,i=>{const n=o?4:2,r=o?32:16,c=e==="R"?.91:1.052;for(let l=n-1;l>=0;l--){const h=.043-l*.039,f=(p,u,m,g=0)=>{const v=(p-.5)*3.747,b=T(v*1.68),x=j(1.312,1.895,W(v)),z=.009+.006*Xs(v,.135)+g+.004*T(v*6.3)+.009*u-.00272*l,S=(l===0&&o?.018:.004)*(1-u)**2,M=(.094+z-S)*T(v)*c+.009;return m.set(M*s,h-.063*u+.014*b-.027*x-.015*Xs(p-.5,.151)*u**3,(.117+z-S*.27)*k(v)),m},d=o?4275780:4404534;i.patch("metal",J(d,1.13-l*.117),r,9,f,.348,.068,(p,u)=>.723+.241*k(u*A)+.1*T(p*A*4)+.097*k(p*51));for(const[p,u]of[[.014,.0026],[.899,.00102],[.98,.0028]]){const m=Array.from({length:r+1},(g,v)=>f(v/r,p,y(),91e-5));i.tube(m,u,"metal",p>.914?t.seam:p<.1?3156266:8414026,4)}for(const p of[.106,.308,.5,.692,.894]){const u=f(p,.64,y(),.0032);i.ball(u.x,u.y,u.z,.0036,.0034,.0035,"metal",li,6)}if(o)for(const p of[.286,.699]){const u=Array.from({length:9},(m,g)=>f(p-.008*T(g*1.47),g/8,y(),.005));i.tube(u,.0038,"binding",5251099,5)}}{const l=(d,p,u)=>{const m=(d-.5)*3.93,g=(o?.13:.119)*T(m)*p+.003,v=.105-.062*p*p-.033*p*W(k(m));u.set(g*s,v,.147*p*k(m))},h=o?36:18;i.patch("metal",4143416,h,o?11:6,l,.352,.086,(d,p)=>.72+.37*p);for(const d of[.913,.989])ct(i,l,0,d,1,d,h,.00254,t.seam,"metal");for(let d=0;d<7;d+=o?1:2){const p=(d+1)/8;ct(i,l,p,.09,p,.917,11,.00161,d%2?t.seam:6049351,"metal")}if(!o)return;const f=i.frame(s*.138,.028,0,Q(0,-s*1.571,-.12*s));cn(f,0,0,0,.0316,t.seam,!1)}},i=>["cap"+e,.51*j(-.113,.042,i.y)])}function sm(a,e,t){const s=t.fine,o=(i,n,r,c=0)=>{const l=(i-.5)*2.274;return r.set((.175+c)*k(l),.092+n*.185-.014*T(l*3),-(.158+c-.011*n)*T(l)-.012*Xs(l,.234)),r};e.patch("leather",3746598,25,8,o,.37,.17);for(let i=0;i<(s?5:4);i++){const n=s?12:8;for(let r=0;r<n;r++){const c=(h,f,d)=>{const p=(r+h*.941+.018)/n,u=1-.168*Xs(f,.16),m=(r+.49+u*(h-.5)*.964)/n,g=.027*T(2*A*p)+.03*(r%2),v=(i+f*(1.19+.039*T(r)))/(s?5.1:4.1)+g;return o(m,v,d,.002+.0071*(1-f)+.0034*k(A*h)+.002*i)};e.patch("metal",J(rn,.78+.157*T(r*9.107+i*3)),5,4,c,.031,.042,(h,f)=>.64+.228*k(A*h)+.216*T(f*2.73)),ct(e,c,0,.053,1,.053,5,.00117,7494213,"metal");const l=c(.512,.381,y());e.ball(l.x,l.y,l.z,.0026,.0026,.0023,"metal",li,5)}}for(const i of[-1,1]){const n=new Ct([y(.135*i,.137,-.101),y(.147*i,.27,-.095),y(.145*i,.341,-.062),y(.149*i,.376,-.007),y(.137*i,.364,.055),y(.148*i,.291,.094),y(.124*i,.183,.112),y(.088*i,.071,.124)]),r=(l,h,f)=>{f.copy(n.getPoint(h));const d=(l-.5)*.047;f.x+=i*d,f.y+=.0074*k(A*l),f.z+=.0168*(l-.5)*T(h*A)};e.patch("hide",10982262,6,33,r,.731,1.16,(l,h)=>.64+.299*k(h*4.11));for(const l of[.03,.962])ct(e,r,l,0,l,1,33,.00243,li);const c=e.frame(.151*i,.284,-.097,Q(.173,-.548*i));c.box(0,0,0,.052,.032,.012,"metal",t.seam),c.box(0,0,-.006,.04,.024,.011,"leather",t.hide),c.ball(0,0,-.013,.005,.005,.003,"metal",li,7)}if(s){const i=(n,r,c)=>{const l=n*B,h=.111+.057*r+.008*T(r*27+2*l)+.004*T(l*7-r*9);c.set(h*k(l),.412-.131*r+.033*T(l-.492)*r+.014*k(3*l+r*4),(.047+h)*T(l))};e.patch("blackSilk",8549239,58,21,i,1.66,.377,(n,r)=>.742+.179*k(23*r+6*n)),ct(e,i,0,.976,1,.976,63,.0027,5519155),cn(e,-.091,.243,-.173,.036,t.seam,!1)}}function om(a,e){for(const t of h0){const s=gt(t);a.piece("body",o=>{const i=new Ct([y(.053,.11,.138),y(.071,.236,.131),y(.055,.334,.104),y(.071,.398,.058),y(.084,.406,0),y(.089,.378,-.064),y(.09,.334,-.102),y(.093,.257,-.148),y(.105,.172,-.129),y(.115,.082,-.118),y(.126,.013,-.101)]),n=new Ct([y(.155,.069,.091),y(.173,.161,.088),y(.211,.251,.123),y(.236,.353,.098),y(.239,.389,.003),y(.237,.353,-.096),y(.221,.281,-.137),y(.16,.201,-.118),y(.161,.133,-.069),y(.167,.082,-.061),y(.163,.021,-.054)]),r=(f,d,p,u=0)=>{const m=.007*k(A*f*3.4+d*1.56)+.009*k(A*f)+u;return p.copy(i.getPoint(d)).lerp(n.getPoint(d),f),p.x*=s,p.y+=m*k(A*d)+.009*k(A*f),p.z+=m*T(A*d),p.z+=.005*T(29*f+4*d)*j(0,.34,f),p.multiplyScalar(1-.136*j(.881,.99,d)),p},c=(f,d,p)=>r(.16+.67*f,d,p);o.patch("ivory",15596026,15,46,c,.471,2.47,(f,d)=>.938+.077*k(f*A)+.083*T(d*19));for(const f of[-1,1]){const d=(p,u,m)=>r(f>0?.83+.17*p:.16*p,u,m);o.patch("mist",11913694,6,46,d,.148,2.18);for(const p of[.046,.939])ct(o,d,p,0,p,1,46,.00161,e.seam,"metal")}const l=r(.457,.656,y(),.0071),h=o.frame(l.x,l.y,l.z,Q(.242,-.391*s,.179*s));cn(h,0,0,0,.024,e.seam,!0);for(let f=0;f<2;f++){const d=Array.from({length:19},(p,u)=>{const m=u/18,g=l.clone().lerp(y(0,.198-f*.015,-.156),m);return g.y-=.033*k(A*m),g.z-=(.0101+f*.003)*k(A*m),g});if(o.tube(d,.00149,"metal",e.seam,4),!f)for(let p=1;p<7;p++){const u=d[p*2];o.ball(u.x,u.y,u.z,.0029,.0031,.0028,"metal",p%2===0?M3:an,6)}}},o=>o.y<.106?["hip",j(.106,.039,o.y)]:["cap"+t,.781*j(.129,.226,W(o.x))*j(.151,.288,o.y)])}a.piece("body",t=>{const s=t.frame(0,.191,-.158,Q(.152,0,0));cn(s,0,0,0,.0241,e.seam,!0),s.rod(y(0,-.023,0),y(0,-.041,0),.0027,.0021,"metal",M3,6),s.ball(0,-.051,0,.0079,.013,.007,"metal",an,11)})}function im(a,e){const t=a.role==="hunter",s=oe(t?184:1496),o=t?4139553:9466445,i=t?5455150:7957856;a.piece("body",n=>{const r=(d,p)=>j(.237,.861,W(d))*k(p*A),c=(d,p,u,m=0)=>{const g=B*d-A+.114,v=k(g),b=T(g),x=b*.5+.5,w=.0031*k(7*g+p*27)+.0041*T(13*g-7*p)+.0084*T(31*p+g)+.0033*k(41*p+3*g),z=j(.031,.972,p),S=v*(t?.68:.16),M=.094+w+.009*k(3*g)+.003*x,q=.293-.036*S+.013*k(4*g)+.008*k(g*14),F=.208+.013*x+.041*b*b-.081*S+.017*k(4*g-.78),P=.174+.006*x+.008*k(3*g+1.86),L=w*.693+m+.017*k(p*A)+.008*r(v,p),C=(t?.007:.003)*k(33*g+p*2.1),R=k(A*p*.5);return u.set((U(M,q,R)+L)*v,.416+.021*b+.009*k(4*g)-z*(.427+.024*b-F+C)+w*.633-.019*S+.021*r(v,p),(U(.118,P,R)+L)*b),u};n.patch("linen",i,64,21,c,1.81,.44,(d,p)=>.84+.13*T(27*p)+.15*k(18*d-7*p));const l=(d,p,u)=>c(d,.824+.176*p,u,.00271);n.patch(t?"leather":"ivory",t?5584672:9273446,64,5,l,2.3,.29);for(const d of[.019,.249,.899,.993])ct(n,l,0,d,1,d,64,.0021,o);for(let d=0;d<(t?774:67);d++){const p=t?s():d/67,u=t?.468+.52*s():.967,m=c(p,u,y(),.0026),g=y(m.x,0,m.z).normalize(),v=t?.022+.035*s():.019+.013*s(),b=m.clone().addScaledVector(g,.006+s()*.014);b.x+=s()*.014-.007,b.y-=v;const x=m.clone().lerp(b,.58).addScaledVector(g,.006);n.tube([m,x,b],t?[.0038,.0023,9e-5]:[.0023,.0037,.0013],t?"hair":"binding",J(t?s()<.19?9008210:5256745:9596752,.59+.76*s()),3)}const h=c(.011,.604,y(),.0084),f=n.frame(h.x,h.y,h.z,-.19);if(f.ball(0,0,0,.024,.024,.007,"metal",e.seam,12),f.ball(0,0,-.004,.015,.015,.009,"metal",t?5653040:6455669,10),!t){xf(f,y(0,-.012,-.011),.094,7947060,8);for(let d=0;d<17;d++){const p=.164+d*.0043;n.rod(c(p,.795,y(),.004),c(p+.002,.847,y(),.004),.00112,.00129,"binding",13021319,4)}}},n=>[n.x<0?"capL":"capR",.73*j(.111,.29,W(n.x))])}function nm(a,e){a.piece("body",t=>{const s=t.frame(0,.202,.201,Q(.137,0,.061)),o=oe(1967);s.loft([[-.183,.103,.064],[-.164,.157,.079],[-.097,.173,.093],[.078,.162,.094],[.164,.112,.081],[.17,.002,.003]],"linen",7824453,23,(i,n,r)=>(i.z+=k(11*n+r)*.012,.66+o()*.39));for(const i of[-1,1]){const n=new Ct([y(i*.111,.015,.276),y(i*.111,.224,.298),y(i*.112,.358,.223),y(i*.136,.326,.132),y(i*.137,.37,.069),y(i*.135,.385,-.028),y(i*.122,.329,-.096),y(i*.113,.235,-.121),y(i*.135,.132,-.086),y(i*.164,.073,-.026),y(i*.168,.066,.065),y(i*.117,.04,.189),y(i*.111,.015,.276)]),r=(c,l,h)=>{h.copy(n.getPoint(l)),h.x+=i*(c-.5)*.034,h.z+=.005*(c-.5)*T(l*B)};t.patch("hide",12625285,4,39,r,.38,1.2);for(const c of[.038,.967])ct(t,r,c,0,c,1,39,.0026,e.hide)}for(const i of[-.119,-.091,.039,.069])s.frame(0,i,0,Q(.061,0,i*.48)).ring(0,0,0,.177,.103,.007,"binding",9991504,21,5)})}const wa=16,ka=7,w0=wa+1,vi=w0*(ka+1),_i=.089,p2=-.333,wf=1.713,am=y(),i1=y(),n1=y(),jn=y(),rm=new Tt,cm=y(),ac=y(),j3=y(),x0=y(),ps=y(),ei=new Te,kf=a=>"fold"+a,zf=a=>a<vi?-1:1;function Sf(a){const e=E((.151-a)/.411);return[.154+.069*e,.129+.045*e]}function Mf(a){const e=zf(a),t=a%vi,s=t%w0/wa,o=Math.floor(t/w0)/ka,i=U(_i,p2,o),n=(2*s-1)*wf,[r,c]=Sf(i);return y(e*r*k(n),i,e*c*T(n))}function lm(a,e,t){const s=t<0?0:vi,o=a.ids.size;for(let n=s;n<s+vi;n++){const r=Mf(n);a.joint(kf(n),"hip",r.x,r.y,r.z)}const i=a.joints.get("hip").pos.y;for(let n=e;n<a.geo.start;n++){const[r,c,l]=am.fromArray(a.geo.p,n*3).toArray(),[h,f]=Sf(c-i),d=Ne(t*r/h,t*(l-.004)/f),p=E(.5+.5*d/wf)*wa,u=E((_i-c+i)/(_i-p2))*ka,m=ee(wa-1,Math.floor(p)),g=ee(ka-1,Math.floor(u)),v=o+g*w0+m,b=n*4,x=p-m,w=u-g;a.indices[b]=v,a.indices[b+1]=v+1,a.indices[b+2]=v+w0,a.indices[b+3]=v+w0+1,a.weights[b]=(1-x)*(1-w),a.weights[b+1]=x*(1-w),a.weights[b+2]=(1-x)*w,a.weights[b+3]=x*w}}class q3{hip=y();axis=y();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const o=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=o.length(),o.normalize(),this.bend=E(Ne(-o.z,-o.y),-1.68,1.927),this.flex=Ne(o.x,ae(o.y,o.z))}drape(e,t,s,o){const i=this.bend*s<0?U(.934,.978,t):U(.164,.331,t),n=.5*this.bend*i,r=.5*this.flex*(.81+t*.113);return ei.set(k(n)*T(r),-k(n)*k(r),k(r)*T(n),T(r)*T(n)),o.copy(e).sub(this.hip).applyQuaternion(ei).add(this.hip)}collide(e,t,s){const o=E(x0.copy(e).sub(this.hip).dot(this.axis),0,this.length);x0.addScaledVector(this.axis,-o);const i=x0.lengthSq(),n=.097+.016*j(.011,.109,o)+.003*j(.24,.41,o);if(i>.18*.18)return;const r=cm.copy(t).sub(this.hip);r.addScaledVector(this.axis,-E(r.dot(this.axis),0,this.length));const c=r.lengthSq();if(c<.177*.177&&c>1e-5){r.normalize();const h=r.dot(x0),f=U(.887,.31,j(.131,.177,Ze(c)))*n;if(h<f){const d=(f-h)*s;e.addScaledVector(r,d),x0.addScaledVector(r,d)}}const l=x0.lengthSq();l>=n*n||l<1e-7||e.addScaledVector(x0,(n/Ze(l)-1)*s)}}function T3(a,e,t){const s=e%w0,o=Math.floor(e%vi/w0);return i1.subVectors(a[s===wa?e:e+1].p,a[s===0?e:e-1].p).normalize(),n1.subVectors(a[o===0?e:e-w0].p,a[o===ka?e:e+w0].p),jn.crossVectors(i1,n1),jn.lengthSq()<1e-10?t.identity():(jn.normalize(),n1.crossVectors(jn,i1),t.setFromRotationMatrix(rm.makeBasis(i1,n1,jn)),t)}const hm=[[-27,-10,-19,0,0,0,0,0,0],[-27,-12,21,0,0,0,0,0,0],[-44,-177,-2,-26,88,2,-77,-8,-3],[-32,-174,-21,-36,89,-4,-82,-18,-5],[-59,-161,22,-15,74,4,-55,0,-2],[-52,-107,-57,-28,27,42,-13,-17,5],[-47,-173,-1,-17,84,2,-72,2,-2],[-14,-123,22,-14,6,-1,-2,-3,0],[-30,-116,40,-4,4,-2,0,-3,0],[-35,-78,-39,-14,-4,18,0,0,0]];class fm{tie=new C6;previousLift=[0,0];clearance(e,t,s){const{body:o}=e.b,i=e.b[`upper${t}`],n=e.b[`fore${t}`],r=e.b[`hand${t}`],c=s>0?e.mat.uniforms.uGrasp.value.x:e.mat.uniforms.uGrasp.value.y,l=c*(1-c),h=ac.copy(r.position).applyQuaternion(n.quaternion).add(n.position).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(o.quaternion).add(o.position);if(h.y>.29||h.z<-.56||h.z>.48)return 0;ei.copy(o.quaternion).multiply(i.quaternion).multiply(n.quaternion).multiply(r.quaternion);const f=s>0?this.r.axis.x:-this.l.axis.x;let p=.203*j(.17,.51,f)*j(.303,.028,h.y)*j(.558,.341,W(h.z))*j(.512,.328,s*h.x);for(const[u,m,g,v,b,x,w,z,S]of hm){ps.set((u+v*c+w*l)*s,m+b*c+z*l,g+x*c+S*l).multiplyScalar(.001).applyQuaternion(ei).add(h);const M=s*ps.x;if(M<.048||ps.y>.186)continue;const q=E(.478-ps.y,.314,.742);for(const{p:F}of this.nodes){const P=s*F.x-M+.018;if(P<=p*q)continue;const L=ps.z-F.z,C=ps.y-F.y,R=L*L+C*C;if(R>=.015625)continue;const V=P-12.6*R;V<=0||(p=O(p,V/q*j(.015625,.004,R)))}}return ee(.348,p*1.059)}clearHands(e,t){if(e.mood!=="idle"||e.guard||e.walk<.04||t<=0){this.previousLift.fill(0);return}const s=e.b.body;for(let o=0;o<2;o++){const i=o===0?"L":"R",n=o===0?-1:1;if(n>0&&e.carry.progress>0&&e.carry.progress<1){this.previousLift[o]=0;continue}const r=this.clearance(e,i,n),c=this.previousLift[o]=O(r,this.previousLift[o]*Math.exp(-t*15));c<1e-4||(ps.set(0,0,1).applyQuaternion(ei.copy(s.quaternion).invert()),ei.setFromAxisAngle(ps,n*c),e.b[`upper${i}`].quaternion.premultiply(ei))}}nodes=[];edges=[];l=new q3;r=new q3;last=-1;constructor(){for(let e=0;e<2*vi;e++){const t=Mf(e),s=e%w0,o=Math.floor(e%vi/w0),i={p:t,v:y(),rest:t.clone(),goal:t.clone(),inv:new Te,edge:j(.128,.209,W(t.x)),weight:j(_i,-.106,t.y),blend:j(-.201,.201,t.x)};this.nodes.push(i);const n=(r,c)=>{const l=this.nodes[r];this.edges.push({a:i,b:l,len:i.p.distanceTo(l.p),stiffness:c})};s&&n(e-1,.338),o&&n(e-w0,.369),s>1&&n(e-2,.143),o>1&&n(e-2*w0,.169)}for(let e=0;e<this.nodes.length;e++)T3(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){this.tie.solve(e,t,s);const{b:o,animTime:i}=e,n=this.nodes,r=t<=0||this.last<0||Math.abs(i-this.last)>.162;this.last=i,this.l.update(o,"L"),this.r.update(o,"R");const c=E(e.walk+.58*e.air+s),l=j(1,6.7,e.speed),h=E(e.turnSpeed,-4,4),f=(.014+.061*l)*c+.097*s,d=k(i*3.71)+.44*T(i*5.13),p=ee(.054,O(0,t)),u=r?1:O(1,Math.ceil(p*90)),m=p/u;for(let g=0;g<n.length;g++){const v=n[g],b=v.rest,x=v.goal,w=zf(g),z=v.weight,S=E((_i-b.y)/(_i-p2));this.l.drape(b,v.edge,w,ac),this.r.drape(b,v.edge,w,j3),x.lerpVectors(ac,j3,v.blend).lerp(b,1-z);const M=S*S,q=k(5*i+17*b.x-4*S+w*.63)+.54*k(7.16*i+56*b.x-1.35*S);x.z+=M*((w<0?.27:1)*f+.0052*d+(.0026+.009*c)*q),x.x+=M*((.0062+.0049*c)*d+h*(w<0?.008:-.016)),x.y+=M*(.0026*q+O(0,w*f*.48)),r&&(v.p.copy(x),v.v.setScalar(0))}for(let g=0;g<u;g++){if(!r)for(const{p:v,v:b,weight:x,goal:w}of n){const z=43-21*x;b.addScaledVector(x0.subVectors(w,v),m*z*z).multiplyScalar(1/(1+1.04*m*z)),v.addScaledVector(b,m)}for(let v=0;v<3;v++){for(const{a:b,b:x,len:w,stiffness:z}of this.edges){const S=x0.subVectors(x.p,b.p).length();if(S<1e-6)continue;const M=E(S,w*.836,w*1.145);if(M===S)continue;const q=.5*(S-M)*U(z,.899,j(1.12,1.89,S/w))/S;b.p.addScaledVector(x0,q*b.weight),x.p.addScaledVector(x0,-q*x.weight)}for(const{p:b,v:x,weight:w,goal:z,rest:S}of n){if(w<.01)continue;const M=.014+.066*j(.06,-.29,S.y);x0.subVectors(b,z),x0.lengthSq()>M*M&&b.copy(z).add(x0.setLength(M)),ps.copy(b),this.l.collide(b,z,w),this.r.collide(b,z,w),!r&&ps.distanceToSquared(b)>1e-6&&x.multiplyScalar(.73)}}}for(let g=0;g<n.length;g++){const v=n[g],b=o[kf(g)];b.position.copy(v.p),T3(n,g,b.quaternion).multiply(v.inv)}}}const dm=5987430,jf=8878186,F3=5063225,a1=8155744,A3=15921129,Xi=(a,e)=>Math.exp(-(a*a)/(e*e));function wo(a,e){const t=E(e)*(a.length-1),s=Math.min(a.length-2,Math.floor(t)),o=t-s,i=a[Math.max(0,s-1)],n=a[s],r=a[s+1],c=a[Math.min(a.length-1,s+2)];return n+.5*o*(r-i+o*(2*i-5*n+4*r-c+o*(3*(n-r)+c-i)))}function pm(a){const e=new Ct([y(-.036,.014,.119),y(-.022,.05,.135),y(-.013,.079,.144),y(.011,.124,.139),y(.041,.174,.131),y(.074,.22,.123),y(.104,.258,.12),y(.126,.297,.108),y(.141,.334,.079),y(.15,.361,.042),y(.15,.369,.009),y(.146,.364,-.031),y(.14,.35,-.065),y(.126,.334,-.095),y(.091,.311,-.131),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.105),y(-.151,.031,-.074),y(-.164,-.008,-.009)]),t=e.getLength(),s=(i,n,r,c=0)=>{const l=e.getPointAt(n),h=e.getTangentAt(n),f=y(.6*E(l.x/.17,-1,1),j(.214,.353,l.y)*j(.139,.036,W(l.z)),E(l.z/.068,-1,1)),d=y().crossVectors(h,f).normalize(),p=y().crossVectors(d,h).normalize(),u=c+.003*k(i*A)+67e-5*k(n*A*15+i*2);return r.copy(l).addScaledVector(d,.035*(i-.5)).addScaledVector(p,u)},o=Math.ceil(t/.007);a.patch("hide",J(16777215,1.26),8,o,s,.17,.97,(i,n)=>.81+.153*k(A*i)+.074*T(n*31));for(const i of[.03,.97]){a.tube(Array.from({length:o+1},(c,l)=>s(i,l/o,y())),.0018,"binding",6309428,5);const n=Math.round(t/.008),r=i<.5?.112:.888;for(let c=0;c<n;c++)a.rod(s(r,(c+.03)/n,y(),.001),s(r,(c+.64)/n,y(),.001),71e-5,57e-5,"binding",9926487,3)}}function um(a){h2(a),a.piece("body",e=>{f2(e),pm(e);for(const[s,o,i,n]of[[.103,.258,.121,.32],[-.012,.075,.143,-.046]]){const r=e.frame(s,o,i,Q(-.094,n,-.49));for(const c of[-1,1])r.rod(y(.021*c,-.016,.006),y(.021*c,.017,.006),.0025,.00265,"metal",a1,7),r.rod(y(-.021,.014*c,.006),y(.021,.014*c,.006),.0021,.0021,"metal",a1,7),r.ball(0,.025*c,.0036,.0036,.0036,.0017,"metal",9925197,8);r.box(0,.002,.007,.043,.011,.005,"leather",5389359),r.ball(0,.002,.01,.0034,.0034,.0019,"metal",8810578,7)}const t=e.frame(.074,.292,-.15,Q(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",a1),t.box(0,s*.021,0,.039,.004,.005,"metal",a1),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*j(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",j(.082,.143,e.x)*j(.257,.355,e.y)]:null)}function mm(a){a.piece("body",e=>{const t=oe(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let i=0;i<6;i++){const n=i*1.53,r=(l,h,f)=>{const d=B*l,p=-.038+.015*i+.012*k(d+n)+.007*k(d*3+n)+.036*(h-.5),u=.0042*k(A*h)+.0024*k(d*3+h*8+n)+.0011*T(d*23+6*h+n);f.set((.172+.0012*i+u)*k(d),p,(.141+.0011*i+u)*T(d))};e.patch("trouser",J(13684686,.89+.21*t()),49,6,r,.92,.34,(l,h)=>.57+.46*k(h*A));const c=Array.from({length:51},(l,h)=>{const f=y();return r(h/50,.05,f),f});e.tube(c,.0016,"binding",J(F3,.62+t()*.46),4)}const s=e.frame(.058,.002,-.148,Q(-.097,-.114,.062)),o=oe(16511);for(const i of[-1,1]){const n=new Ct(i>0?[y(.094,.017,.079),y(.041,.011,.021),y(.003,.024,-.003),y(-.024,.013,-.009),y(-.018,-.008,-.026),y(.005,-.012,-.025),y(.019,-.004,-.003),y(.014,-.026,.026)]:[y(-.079,-.014,.043),y(-.039,-.007,.009),y(-.015,.003,.009),y(.011,.008,-.004),y(.023,.017,-.017),y(.007,.017,-.031),y(-.005,.002,-.033),y(-.009,-.02,-.011),y(-.015,-.037,.031)]),r=(c,l,h,f=0)=>{const d=n.getPoint(l),p=n.getTangent(l),u=y(.23*T(l*6),i*.37*T(7*l),-1).normalize(),m=y().crossVectors(p,u).normalize();u.crossVectors(m,p).normalize();const g=.035*(1-.32*k(A*l))+.0041*k(13*l),v=.006*k(A*c)+.00176*k(17*c+1.82*l)+83e-5*k(43*c-8*l),b=i*(.44*k(l*6)+.171*k(l*11));return m.applyAxisAngle(p,b),u.applyAxisAngle(p,b),h.copy(d).addScaledVector(m,(c-.5)*g).addScaledVector(u,v+f)};s.patch("wrap",i>0?12170675:11184293,13,31,r,.103,.637,(c,l)=>.64+.264*k(l*A)+.082*k(c*28+l*2.1));for(const c of[.019,.97]){s.tube(Array.from({length:32},(l,h)=>r(c,h/31,y(),1e-4)),.00121,"binding",4471861,4);for(let l=0;l<13;l++){const h=o()*.8+.07,f=r(c,h,y());s.rod(f,f.clone().add(y(.002*i,-.007*o(),-.002)),4e-4,1e-4,"binding",5851200,3)}}}},e=>["hip",.82*j(.057,-.065,e.y)]),a.piece("strap",e=>{const t=oe(484);for(const s of[-1,1]){const o=(i,n,r)=>{const c=s>0?.187:.221;r.set((i-.5)*(.044+.002*k(37*n))+s*n*.023+.005*k(6*n+5*i),-n*c+.007*k(7*i)*n**6,-.018-.006*n+.009*k(12*i+n*3.2)+.003*s+.0019*n*k(28*n+6*i))};e.patch("wrap",10196625,12,21,o,.167,.838,(i,n)=>.83+.171*k(14*i+n)-.193*n);for(const i of[.026,.969])e.tube(Array.from({length:22},(n,r)=>{const c=y();return o(i,r/21,c),c}),.0013,"binding",5327165,3);for(let i=0;i<27;i++){const n=y();o(t(),1,n),e.rod(n,n.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",J(F3,.72+t()),4)}}})}function gm(a){const e=oe(7522);for(const t of[-1,1]){const s=a.geo.start;a.piece("hip",o=>{const i=(r,c,l)=>{const h=(r-.5)*A*(.755+.292*(2*r-1)**4),f=W(k(h)),d=1-c,p=.0051*k(32*r+1.63*c)+.0028*T(67*r-2.3*c)+.0031*T(52*r*c*.49),u=d**8*(.0013*T(99*r)+9e-4*k(127*r)+.0017*T(27*r)),m=.151-d*(t<0?.412-.036*r:.425-.014*f)+u,g=.153+d*.068,v=.129+d*.046;l.set(t*k(h)*(g+p*d),m,t*(v*Math.sign(T(h))*W(T(h))**.76+p*.61)+d*.007)};o.patch(t<0?"hemFront":"hemBack",A3,55,27,i,1,1,(r,c)=>.82+.14*k(r*20+c*3)+.133*(1-c));const n=(r,c)=>{const l=y();return i(r,c,l),l.z+=.0019*t,l};o.tube(Array.from({length:68},(r,c)=>n(c/67,.01)),.0021,"binding",5591114,4);for(let r=0;r<147;r++){const c=e(),l=n(c,0);o.rod(l,l.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",J(dm,.58+e()*.96),3)}for(const r of[.012,.988]){const c=Array.from({length:24},(l,h)=>n(r,h/23));o.tube(c,.002,"binding",4539201,4)}if(t===-1){o.patch("hemBack",J(A3,.76),15,24,(c,l,h)=>{i(c*.304,l,h),h.y-=.069*(1-l),h.x-=.0036,h.z+=.0067},.56,.79);for(const c of[.238,.251]){const l=Array.from({length:36},(h,f)=>{const d=n(c,f/35);return d.z-=9e-4,d});o.tube(l,.0015,"binding",c<.25?4736586:5722711,4)}const r=(c,l,h=0)=>{const f=n(.67+.189*c+.008*l,.092+.214*l+.008*c);return f.z-=h+.0017,f.x-=h*.51,f};o.patch("hemBack",14144465,12,9,(c,l,h)=>{h.copy(r(c,l))},.46,.38);for(const c of[0,1])for(const l of[!0,!1])for(let h=0;h<8;h++){const f=(h+.14)/8,d=(h+.62)/8,p=c?.969:.035,u=c?1.02:-.009,m=l?r(f,p,.0015):r(p,f,.0015),g=l?r(d,u,3e-4):r(u,d,3e-4);o.rod(m,g,.00106,78e-5,"binding",J(jf,.82+.75*e()),3)}}}),lm(a,s,t)}}function vm(a,e){const t=gt(e),s=oe(t>0?782:971);d2(a,e),a.piece("fore"+e,o=>{const i=(r,c,l)=>{const h=B*r+t*A*.5,f=.0019*k(31*c+1.78*k(h+3*c))+.0015*T(59*c+T(h)),d=.0336+.01067*c-.0014*k(c*A)+f*.66;l.set(d*k(h),-.265+.14*c+.0024*T(h*2+c),d*1.12*T(h))};o.patch("wrap",8744287,31,23,i,1,1,(r,c)=>1-.36*Xi(c,.024));for(let r=0;r<6;r++){const c=(h,f,d)=>{const p=B*h+A/2*t,u=E((r+.17+.461*k(p+r*2)+f*.882)/6,0,1);i(h,u,d);const m=.00191+28e-5*r+.00118*k(A*f)+.001*T(11*p+r);d.x+=k(p)*m,d.z+=T(p)*m};o.patch("hide",J(14997964,.885+.233*s()),28,4,c,1,.39,(h,f)=>.72+.27*k(A*f));const l=Array.from({length:29},(h,f)=>{const d=y();return c(f/28,.081,d),d});o.tube(l,.00121,"binding",5259570,4)}for(const r of[0,1]){const c=(l,h,f)=>{i(l,r,f);const d=1+.073*k(h*A)-.477*j(.4,1,h);f.x*=d,f.z*=d,f.y+=(r?1:-1)*(.0017*h+.0033*k(A*h))};o.patch("hide",11904669,33,6,c,1,.12,(l,h)=>.43+.166*k(A*h),r===0)}const n=(r,c,l)=>{const h=.768+.16*r+.059*k(c*A),f=.327+.163*c-.025*r;i(f,h,l);const d=B*f+t*A*.5,p=.0039+.0013*k(A*r)+.0024*k(A*c);l.x+=p*k(d),l.z+=p*T(d)};o.patch("hide",14735824,7,11,n,.163,.406,(r,c)=>.64+.26*k(r*A));for(const r of[.019,.991]){const c=Array.from({length:12},(l,h)=>{const f=y();return n(r,h/11,f),f});o.tube(c,.00124,"binding",5784372,4)}},o=>{if(o.y<-.219){const i=j(.034,.019,ae(o.x,o.z));return["hand"+e,j(-.221,-.276,o.y)*(.407+.201*i)]}return o.y>-.048?["upper"+e,j(-.045,.063,o.y)]:null}),So(a,e==="R"?2:3),So(a,e==="R"?4:5)}function bm(a,e){const t=gt(e),s=oe(t>0?181:295);a.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,n,r)=>{const c=B*i+A/2*t,l=.88+.086*j(.016,.28,n)-.053*j(.55,.92,n),h=wo([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],n),f=j(.72,.17,n),d=.002*k(c*8-4*n)+.003*k(c*6+n*1.27)+.0039*f*k(58*n+3.3*c+k(c*3))+f*.0023*k(79*n-2*c-n*7),p=-.581+n*.671+.0045*f*T(c*3+4*n);r.set((h+d)*k(c)*l,p,(h*1.068+d)*T(c)-.018*Xi(p+.43,.13))},1,1,(i,n)=>.95+.032*k(n*64+3*i)-.24*j(.4,.74,n))},o=>o.y>-.058?["hip",j(-.058,.079,o.y)]:o.y<-.317?["shin"+e,j(-.33,-.518,o.y)]:null),a.piece("shin"+e,o=>{const i=(n,r,c)=>{const l=B*n,h=.043+.021*j(0,1,r)+.0031*k(r*50+1.6*T(l)+1.05*k(l+4*r))+.001*k(l*7+r);c.set(h*k(l),-.448+.316*r+.007*T(l*2+4.7*r),(h+.002)*T(l)+.008*(1-r))};o.patch("wrap",16775154,36,36,i,1,1,(n,r)=>.89+.096*k(24*r+n*4)-.13*Xi(r,.13)-.14*Xi(r-1,.038));for(let n=0;n<6;n++){const r=n%2===0,c=.078+n*.162,l=(h,f,d)=>{const p=E(c+.089*(f-.5)+.052*k(B*h+(r?.36:3.1)+t*.3));i(h,p,d);const u=B*h,m=.002+.001*k(f*A);d.x+=k(u)*m,d.z+=T(u)*m};o.patch("wrap",J(16774899,.93+.28*s()),34,4,l,.81,.14,(h,f)=>.76+.23*k(A*f)),o.tube(Array.from({length:33},(h,f)=>{const d=y();return l(f/32,.015,d),d}),.0012,"binding",jf,3)}for(const n of[.01,.99]){const r=Array.from({length:41},(c,l)=>{const h=y();return i(l/40,n,h),h});o.tube(r,.003,"binding",n>.5?7431507:5523258,5)}},o=>o.y<-.33?["foot"+e,.248*j(-.331,-.449,o.y)]:null),ym(a,e)}function qf(a){const e=(c,l)=>Math.sign(c)*Math.pow(W(c),l),t=(c,l=0,h=0)=>{const f=B*c,d=T(f),p=e(k(f),.767),u=-.059+(.1335+h)*e(d,.82),m=Xi(u+.015,.061),g=a*(.0042*m-.0037*Xi(u+.148,.048)),v=.055+.0041*j(.016,-.133,u)-.007*m+h,b=.0118*j(-.144,-.196,u)+.0029*j(.05,.081,u),x=.0037*m*(1-p*a);return y(g+p*v,-.103+b+x+l,u)},s=[.931,.957,.941,.927,.924,.953,.973,1],o=[.979,.993,.98,.931,.824,.672,.538,.459],i=[-.059,-.059,-.059,-.055,-.046,-.031,-.021,-.012],n=[.015,.018,.032,.045,.053,.067,.079,.106];return{vamp:(c,l,h,f=0)=>{const d=c*B,p=j(.04,-.88,T(d)),u=t(c),m=E(l),g=wo(o,m),v=wo(n,m),b=(.0022*k(36*m+1.9*T(d*3+2*l)+.97*k(5*d))+.00136*k(7*d+l*15)+83e-5*T(14*d-l*30))*k(m*A),x=8e-4*k(8*d)+94e-5*T(4*d),w=k(d),z=T(d),S=j(.63,1,m),M=U(u.x*wo(s,m),w*.0507,S),q=U((u.z+.059)*g+wo(i,m),-.011+z*.0551,S),F=U(u.y,-.103,j(.26,.84,m))+v+S*(.0083*p+.0053*z*z-.0035)+.0024*k(4*d+l*2.51)*k(A*m),P=f+b+x*j(.16,.89,m)-.008*j(1,1.079,l);h.set(M+P*w,F+f*.4+b*.59-.028*j(1,1.12,l),q+P*z)},outsole:t}}function ym(a,e){const t=gt(e),s=oe(t>0?8176:7649);a.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.031),{outsole:n,vamp:r}=qf(t),c=[9e-4,2e-4,.0016,.004,.0067,.009,.0119,.014,.0157,.0166,.0178,.0183],l=[-.005,-.0029,-4e-4,2e-4,7e-4,2e-4,.001,7e-4,.0012,7e-4,-3e-4,-.0038],h=[.46,.41,.55,.68,.61,.74,.81,.72,.95,.79,.58,.38],f=(b,x,w)=>{const z=51e-5*k(B*23*b+x*2.3)+82e-5*T(B*7*b);w.copy(n(b,wo(c,x),wo(l,x)+z)),w.y+=36e-5*k(B*12*b+x*4)};i.patch("binding",13219223,54,15,f,.69,.036,(b,x)=>wo(h,x)*(.93+.086*k(B*23*b+x)));for(const b of[.0051,.0119,.016]){const x=Array.from({length:55},(w,z)=>n(z/54,b+67e-5*T(z*B*9/54+b*214),b<.006?0:73e-5));i.tube(x,94e-5,"binding",b<.007?8615266:11707011,3)}const d=y(0,-.1033,-.069);i.patch("binding",10126958,64,7,(b,x,w)=>{w.copy(n(b,.0021,-.002)).lerp(d,x),w.y+=6e-4*k(37*w.z)+48e-5*T(w.x*323)},.69,.18,(b,x)=>.63+.17*k(15*x+10*T(B*b))+.083*x,!0);const p=(b,x)=>Array.from({length:73},(w,z)=>n(z/72,b,x));i.tube(p(.0179,-.0018),.0021,"binding",5391673,5);const u=(b,x)=>n(b,.019-x*.009,36e-5+9e-4*k(A*x)),m=71;for(let b=0;b<m;b++){const x=(b+.05*s())/m,w=J(11968120,.8+.33*s()),z=[u(x,.03),u(x+.084/m,.46),u(x+.15/m,.82)];i.tube(z,[68e-5,.00129,.001],"binding",w,3);const S=n(x,.0045,76e-5),M=n(x+.586/m,.0049,76e-5);i.rod(S,M,91e-5,81e-5,"binding",10851705,4)}i.patch("shoe",15261914,56,23,(b,x,w)=>r(b,x*1.123,w),1,1,(b,x)=>.73+.184*k(A*x)+.069*T(b*B*6+x*8)-.31*j(.895,.98,x));const g=(b,x)=>Array.from({length:57},(w,z)=>{const S=y();return r(z/56,b,S,x),S});i.tube(g(.972,.0014),.0036,"binding",5263442,6),i.tube(g(1,1e-4),.0026,"binding",6183766,5),i.tube(g(.931,.0016),.0012,"binding",9671047,4);for(const b of[-1,1]){const x=(w,z,S,M=0)=>{const q=.25+.224*w-.028*k(A*w),F=.822-.46*(1-(1-w)**1.71)+.021*k(A*w);r(.5+b*(.474-q),F+z,S,.0013+M)};i.patch("shoe",14012101,27,3,(w,z,S)=>x(w,(z-.5)*.077,S,7e-4*k(A*z)),.53,.12,(w,z)=>.79+.16*k(z*A));for(const w of[-.04,.04])i.tube(Array.from({length:30},(z,S)=>{const M=y();return x(S/29,w,M),M}),.0015,"binding",5789267,4);for(let w=0;w<21;w++){const z=y(),S=y();x((w+.11)/21,0,z,.00136),x((w+.72)/21,0,S,.00136),i.rod(z,S,77e-5,67e-5,"binding",11773064,3)}}const v=(b,x,w)=>r((b-.5)*.053,.06+.883*x,w,.0014+.0013*k(A*b));i.patch("shoe",13417902,6,19,v,.095,.53,(b,x)=>.806+.144*k(b*A));for(const b of[.121,.889])i.tube(Array.from({length:26},(x,w)=>{const z=y();return v(b,w/25,z),z}),.00123,"binding",8550504,4)},o=>o.y>-.039?["shin"+e,.974*j(-.036,.011,o.y)]:null)}function xm(a){um(a),gm(a),mm(a);for(const e of h0)bm(a,e),vm(a,e)}const wm=3682358,km=6768176;function rc(a,e,t,s,o=.046,i=7,n=0,r=[-A,A]){a.loft(e,"linen",t,s,(c,l,h)=>{const f=i*l+c.y*8+n,d=T(f)*.62+T(f*2+k(l*3))*.35+.4*k(3*f+l*2),p=1+o*d,u=e[h][3]||0,m=e[h][4]||0;return c.x=u+(c.x-u)*p,c.z=m+(c.z-m)*p,c.y+=o*.14*T(l*3+c.y*5.1),.91+.12*d-.17*+(h===0)},r)}function zm(a,e){const t=gt(e),o=a.court?27:14;a.role!=="smith"?em(a,e):(a.piece("thigh"+e,i=>{rc(i,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],5130307,o,.093,6,t)},i=>i.y>-.066?["hip",j(-.066,.07,i.y)]:i.y<-.366?["shin"+e,.74*j(-.37,-.514,i.y)]:null),a.piece("shin"+e,i=>{rc(i,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],5130307,o,.092,6,.5);const n=6177072,r=l=>.054+.019*j(0,.84,l),c=[];for(let l=0;l<=10;l++){const h=l/10,f=r(h)+.006*W(k(h*17.1));c.push([-.431+.326*h,f,f*1.04,0,.014*(1-h)])}rc(i,c,n,o,.048,6,.13);for(let l=0;l<5;l++){const h=l/4,f=r(h)+.003,d=i.frame(0,-.405+.285*h,.014*(1-h),Q(T(l*2.43)*.137,l*.19,(l%2?-.179:.282)*t));d.loft([[-.021,f,f*1.06],[-.015,f+.005,f*1.06+.005],[.013,f+.005,f*1.07+.005],[.022,f,f*1.06]],"binding",J(n,.78+.21*k(l*2)+.18),10,(p,u,m)=>m===0?.53:1),l%3===0&&d.ring(0,-.016,0,f+.004,f*1.1,.006,"leather",J(km,.7),14,4)}},i=>i.y>-.067?["thigh"+e,.92*j(-.067,.065,i.y)]:null)),a.piece("foot"+e,i=>{const n=a.masked?2696497:wm,r=i.frame(0,0,0,-t*.058);r.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,o,(c,l,h)=>(c.y+=.017*j(-.14,-.19,c.z),h===0?.48:.83)),r.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",n,o,(c,l,h)=>(c.y+=.013*j(-.132,-.178,c.z),h===1?.56:1)),r.ring(0,.017,0,.055,.069,.009,"linen",J(n,1.35),o,5);for(let c=0;c<4;c++){const l=-.05-c*.012;r.tube([y(-.046,-.034,l),y(0,.002-.007*c,l-.016),y(.049,-.031,l)],[.004,.005,.004],"linen",6378313,4)}r.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},i=>i.y>-.011?["shin"+e,j(-.014,.054,i.y)]:null)}function Sm(a){const e=new Jh(a);if(H6(e),e.hero)return xm(e),e;e.role==="smith"?_6(e):J6(e);for(const t of h0)zm(e,t);return e}const P3=8482390,qn=6446682,Mm=4339509;function jm(a){if(!a.hero&&!a.masked&&a.role!=="hunter")return;const e=a.hero||a.role==="stranger",t=a.masked?12427164:15527144,s=a.masked?4727856:5061424,o=a.masked?10047556:P3;a.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(n,r,c)=>.86+.13*k(3*r));for(const n of a.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[n-.017,.032,.023],[n-.014,.035,.025],[n+.014,.035,.025],[n+.016,.032,.023]],"metal",n<-.8?qn:o,14),e&&(i.ring(0,n-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,n+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,n,0,.018,.012,"leather",Mm),i.ball(0,n,.026,.007,.007,.003,"metal",P3,6));if(a.hero)for(const n of[-.181,-.545]){i.box(-.003,n,-.029,.041,.04,.029,"leather",4600358),i.loft([[n-.021,.034,.024],[n-.017,.039,.029],[n+.017,.039,.029],[n+.022,.034,.024]],"leather",6308915,18);for(const r of[-1,1])i.ring(0,n+r*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,n,.029,.005,.005,.0027,"metal",10060134,7);for(const r of[-1,1])i.ball(.021*r,n,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const n of[-1,1])i.rod(y(.029*n,-.937,.005),y(.032*n,0,.006),.0021,.0023,"leather",7755849,5)}),a.piece("weapon",i=>{const n=a.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const r=e?16:10,c=(f,d,p)=>{const u=f*B*r,m=-.119+.226*f+(d-.5)*.0165+.0019*k(u*2+.4),g=.0194+.00168*k(A*d)+.0016*k(A*f)+3e-4*T(5*u+d);p.set(g*k(u),m,g*T(u)*.89)};if(i.patch("hide",a.hero?10131093:11832952,r*(e?19:9),5,c,5,.23,(f,d)=>.64+.38*k(d*A)+.04*k(f*56)),e)for(const f of[.11,.93]){const d=Array.from({length:r*18+1},(p,u)=>{const m=y();return c(u/(r*18),f,m),m});i.tube(d,f<.5?87e-5:62e-5,"binding",f<.5?2104345:6312521,4)}for(const f of[-1,1])i.cyl(0,f*.122,0,.022,.018,"metal",qn,19),i.ring(0,f*.115,0,.021,.022,.0019,"metal",n,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",qn,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",n,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",n,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",n,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",qn,24,(f,d)=>(f.y+=.008*(f.x/.088)**2,.82+.13*T(4*d))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",n,16);for(const f of[-1,1])if(i.box(0,-.147,.027*f,.022,.022,.004,"metal",n,Q(0,0,A/4)),i.box(0,-.147,.029*f,.015,.015,.0025,"metal",qn,Q(0,0,A/4)),i.ball(0,-.147,.031*f,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const p=i.frame(0,-.144,0),u=[y(d*.014,-.003,.027*f),y(d*.024,.002,.026*f),y(d*.047,.002,.0235*f),y(d*.062,.003,.0196*f),y(d*.079,.005,.012*f)];p.tube(u,.0013,"metal",n,5),p.ball(.032*d,-.004,.025*f,.0024,.0024,.0021,"metal",n,6)}const l=(f,d,p)=>{const u=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][f];return y(u[1]*d,u[0],u[2]*p)};for(let f=1;f<4;f++)for(const d of[-1,1])for(const p of[-1,1])i.panel(l(f-1,0,p),l(f-1,d*.75,p*.46),l(f,d*.75,p*.46),l(f,0,p),"shine",d>0?11253438:7503756),i.panel(l(f-1,d*.75,p*.46),l(f-1,d,0),l(f,d,0),l(f,d*.75,p*.46),"shine",t);const h=i.shape("shine");for(let f=0;f<h.start;f++){const d=-h.p[f*3+1],p=d<.3?.027:d<1?.022:d<1.09?.019:1e-4;h.uv[f*2]=h.p[f*3]/p,h.uv[f*2+1]=d-.191}}),e&&a.piece("tassel",i=>{const n=a.masked?11279647:7810597;i.tube([y(0,0,0),y(.005,.007,0),y(.015,.011,.002),y(.025,.009,.004),y(.032,.004,.007),y(.037,-.013,.011),y(.043,-.09,.021)],.0033,"binding",n,5);const r=i.frame(.043,-.09,.021,Q(-.09,0,0));r.cyl(0,-.008,0,.006,.027,"binding",n,10);for(let c=0;c<8;c++)r.ring(0,-c*.0023,0,.0067,.0067,.0014,"cord",n,10,4);r.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),r.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let c=0;c<18;c++){const l=B*c/18;r.tube([y(.01*T(l),-.052,.01*k(l)),y(.012*T(l),-.09,.013*k(l)),y(.019*T(l),-.132+.017*T(3*l),.017*k(l))],[.0036,.003,.0018],"cord",J(n,.65+.52*k(l)*k(l)),4)}})}function L3(a,e){return a*e>0?2*a*e/(a+e):0}function tt(a,e,t){if(e<=a[0][0])return a[0][t];let s=1;for(;s<a.length&&a[s][0]<e;)s++;if(s>=a.length)return a[s-1][t];const o=a[s-2],i=a[s-1],n=a[s],r=a[s+1],c=n[0]-i[0],l=(e-i[0])/c,h=l*l,f=(n[t]-i[t])/c,d=o?L3((i[t]-o[t])/(i[0]-o[0]),f):0,p=r?L3(f,(r[t]-n[t])/(r[0]-n[0])):0;return U(i[t],n[t],h*(3-2*l))+c*l*(1-l)*((1-l)*d-l*p)}const Sr=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],Mr=[1,...Sr.slice(1)],qm=[Sr,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],Mr],Tm=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],Mr],Fm=[Sr,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],Mr],Am=[Sr,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-B+1.36,...Mr.slice(2)]],u2=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Tf=[[0,1.828,.419],[.147,.943,1.67],...u2.slice(2)];function Pm(a){switch(a){case"light":return qm;case"reverse":return Tm;case"lunge":case"riposte":return Fm;case"wheel":case"burst":return Am;case"heavy":return u2;case"finish":return Tf}}const C3=y(0,-.303,.001).normalize(),cc=y(0,-1,0),$s=new Te,D3=$s.clone(),lc=$s.clone(),hc=$s.clone(),R3=$s.clone(),r1=y(),fc=y(),c1=y(),Si=y(),dc=y(),V3=y();function Lm(a,e,t){if(e===u2||e===Tf||t<.001)return;const s=a.b,o=a.phase,i=a.mood==="reverse";for(const n of["L","R"]){const r=n==="R",c=r?1:-1,l=r?3:6,h=s[`upper${n}`],f=s[`fore${n}`],d=s[`hand${n}`];r1.set(tt(e,o,l),tt(e,o,l+1),tt(e,o,l+2));const p=E(Si.subVectors(r1,h.position).length(),.113,.5686);Si.normalize();const u=j(-.106,.166,r1.z);c1.set(c*(.719+.176*u),-.89,.36-u*.552),c1.addScaledVector(Si,-c1.dot(Si)).normalize();const m=(p*p+.303**2-.266**2)/(2*p);fc.copy(Si).multiplyScalar(m).addScaledVector(c1,Ze(O(1e-5,.303**2-m*m))),dc.copy(Si).multiplyScalar(p).sub(fc).normalize(),$s.setFromUnitVectors(C3,fc.normalize());const g=r1.copy(dc).applyQuaternion(R3.copy($s).invert()),v=Math.atan2(-g.x,-g.z);lc.setFromAxisAngle(C3,-v),$s.multiply(lc),D3.setFromUnitVectors(cc,dc.applyQuaternion(R3.copy($s).invert()));const b=j(.23,.495,o)*j(.843,.621,o);V3.set(-.061*c,-.988,r?-.049:.138*b).normalize(),hc.setFromUnitVectors(cc,V3),r||hc.multiply(lc.setFromAxisAngle(cc,b*(i?.76:-.58))),h.quaternion.slerp($s,t),f.quaternion.slerp(D3,t),d.quaternion.slerp(hc,t)}}const Xt=()=>new Te,pc=y(1,0,0),l1=y(0,1,0),us=y(0,-1,0),Gt=Xt(),es=Xt(),io=Xt(),E1=Xt(),G0=Xt(),uc=Xt(),ms=y(),mc=y(),Cs=y(),Mi=y(),ji=y(),Tn=y(),Cm=y(),gc=y(),h1=y(),f1=y(),Fn=y(),E3=y(),Dm=y(),An=y(),Rm=y(),d1=new Tt,O0=.332,Uo=Math.hypot(.303,.001),vc=y(0,-.303,.001).normalize(),Bo=a=>E1.copy(a.upperR.quaternion).multiply(a.foreR.quaternion).multiply(a.handR.quaternion),p1=a=>{const{upperR:e,foreR:t,handR:s}=a;return Cm.copy(a0).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class Vm{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=Xt();wrist=0;tail=y();previous=y();end=y();swing=y();holder=Xt();target=Xt();bend=Xt();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||o)){const r=s?.198:.181,l=(this.progress<O0?this.progress*.095/O0:.095+(this.progress-O0)*(r-.095)/(1-O0))+e;this.progress=E(l<.095?O0*l/.095:O0+(1-O0)*(l-.095)/(r-.095))}else this.progress=E(this.progress+e*(t?1/.586:-1/.753));return this.progress>=O0}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:n}=s;if(!e.sword){this.wrist=0;return}G0.copy(Bo(s)).multiply(n.quaternion);const r=gc.copy(us).applyQuaternion(n.quaternion),c=Math.atan2(-r.x,-r.z),l=E(c,-1.49,1.51);this.wrist=t===0?l:he(this.wrist,l,28,t);const h=E(Math.asin(E(r.y,-1,1)),-.36,.4);o.quaternion.multiply(Gt.setFromAxisAngle(l1,this.wrist*.43)),i.quaternion.multiply(Gt.setFromAxisAngle(l1,this.wrist*.57)),i.quaternion.multiply(Gt.setFromAxisAngle(pc,h)),n.quaternion.copy(Bo(s).invert()).multiply(G0)}drawPoint=y();drawLine=y();drawPole=y();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{scabbard:i,weapon:n}=o,r=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:he(this.fast,r?1:0,43,t);const c=j(O0,.56,s),l=j(.469,.933,s),h=j(.592,.951,s);this.drawWeight=j(0,.174,s)*(1-j(.734,1,s));const f=this.drawPoint.set(0,(.144+c*U(.234,.144,this.fast))*i.scale.y,0).applyQuaternion(i.quaternion).add(i.position),d=Tn.copy(p1(o)),p=this.drawPole;p.set(.607,.527,-.35),p.lerp(Fn.set(.551,.317,-.427),l);const u=this.drawLine.copy(us).applyQuaternion(i.quaternion);if(s>=O0&&(f.lerp(d,l),f.addScaledVector(Fn.set(.204,.129,-.048),k(A*l)),e.sword)){const g=Bo(o);G0.copy(g).multiply(n.quaternion);const v=h1.copy(us).applyQuaternion(G0);u.lerp(ms.set(.788,-.119,.573),j(.458,.684,s)).normalize(),u.lerp(v,h).normalize(),uc.setFromUnitVectors(us,u),uc.slerp(G0,j(.812,.997,s)),n.quaternion.copy(g.invert()).multiply(uc),n.position.copy(a0).add(Mi.subVectors(f,d).applyQuaternion(g)),n.scale.y=U(i.scale.y,1,l)}const m=this.drawWeight;o.upperL.rotateZ(-m*.13).rotateX(-.284*m),o.foreL.rotateX(.431*m),o.body.rotation.y+=.134*k(A*s),o.neck.rotation.y-=.082*k(A*s)}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(Bo(s)),n=this.currentAim.copy(us).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.guard>0?28:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(E(o.dot(n),-1,1));if(l>c){const h=this.axis.crossVectors(n,o);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const f=Gt.setFromAxisAngle(h,l-c);n.applyQuaternion(f),s.weapon.quaternion.premultiply(E1.copy(i).invert().multiply(f).multiply(i))}}if(n.y<-.28&&this.progress>.72&&e.mood!=="death"){const r=e.socket("weapon",f1.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=k(l),f=T(l),d=(n.x*f-n.z*h)*c,p=(n.x*h+n.z*f)*c,u=e.floor?E(e.floor(r.x+d,r.z+p),e.pos.y-.18,e.pos.y+.38):e.pos.y,m=E((u+.072-r.y)/c,-.974,-.12);if(n.y<m){const v=Math.hypot(n.x,n.z)>.004?Math.atan2(n.x,-n.z):Math.atan2(o.x,-o.z),b=Ze(1-m*m);h1.set(k(v)*b,m,-T(v)*b);const x=Gt.setFromUnitVectors(n,h1);s.weapon.quaternion.premultiply(E1.copy(i).invert().multiply(x).multiply(i)),n.copy(h1)}}o.copy(n)}overhead(e,t,s,o){const i=s*j(.641,.965,this.progress);if(i<=0||!e.sword)return;const n=e.b,r=n.weapon;if(G0.copy(Bo(n)).multiply(r.quaternion),o){const v=An.copy(o.dir).normalize().negate(),b=Mi.crossVectors(v,o.face).normalize(),x=Tn.crossVectors(b,v);G0.slerp(Gt.setFromRotationMatrix(d1.makeBasis(b,v,x)),i)}const c=gc.copy(us).applyQuaternion(G0),l=1-j(.087,.723,t),h=j(.595,1,t),f=o?.at.x??U(.029,-.064,t)+.056*l,d=o?.at.y??.319+l*.354-.221*h,p=o?.at.z??-.478+.214*l+.076*h,u=v=>{const b=v?1:-1,x=v?n.upperR:n.upperL,w=v?n.foreR:n.foreL,z=v?n.handR:n.handL,S=Tn.set(f,d,p).addScaledVector(c,v?.061:-.061),M=x.position,q=f1.copy(S),F=Dm.copy(v?a0:ha),P=Fn.copy(c).negate(),L=E3,C=An,R=this.bend,V=mc;for(let $=0;$<12;$++){const _=Mi.subVectors(q,M),D=E(_.length(),.098,.5686);_.normalize();const G=Cs.set(.753*b,-.62+.2*l,.11);G.addScaledVector(_,-G.dot(_)).normalize();const I=(D*D+Uo**2-.266**2)/(2*D);if(ji.copy(M).addScaledVector(_,I).addScaledVector(G,Ze(O(5e-5,Uo**2-I*I))),V.subVectors(q,ji).normalize(),L.crossVectors(P,V),L.lengthSq()<.008&&L.copy(Rm.set(0,1,0).cross(P)),L.normalize(),C.crossVectors(P,L).normalize(),R.setFromRotationMatrix(d1.makeBasis(L,C,P)),$<11){if(ms.copy(F).applyQuaternion(R).negate().add(S),q.distanceToSquared(ms)<1e-10)break;q.lerp(ms,$<2?1:.735)}}es.setFromUnitVectors(vc,ms.subVectors(ji,M).normalize()),io.setFromUnitVectors(us,V);const H=Gt.copy(io).invert().multiply(R);H.set(0,H.y,0,H.w).normalize();const N=this.target.copy(io).multiply(H);x.quaternion.slerp(es,i),w.quaternion.slerp(Gt.copy(es).invert().multiply(N),i),z.quaternion.slerp(Gt.copy(N).invert().multiply(R),i)};u(!0),u(!1),r.quaternion.copy(Bo(n).invert()).multiply(G0);const g=Tn.set(f,d,p).addScaledVector(c,.061).sub(p1(n)).applyQuaternion(E1);r.position.addScaledVector(g.clampLength(0,.0015),j(.978,1,i))}beforeArm=Xt();beforeFore=Xt();beforeHand=Xt();carried=Xt();tracking=!1;armDir=y();foreDir=y();along=y();normal=y();roll=Xt();flex=Xt();align(e,t){const s=e.b,{handR:o,foreR:i,upperR:n,weapon:r}=s,c=e.sword;if(!c&&!this.drawWeight){this.beforeArm.copy(n.quaternion),this.beforeFore.copy(i.quaternion),this.beforeHand.copy(o.quaternion),this.tracking=!1,this.along.setScalar(0);return}const l=Bo(s);G0.copy(l).multiply(r.quaternion);const h=gc.copy(us).applyQuaternion(G0).negate().normalize(),f=Tn.copy(p1(s));c?f.add(Mi.subVectors(r.position,a0).applyQuaternion(l)):(f.copy(this.drawPoint),h.copy(this.drawLine).negate());const d=n.position,p=Fn.copy(i.position).applyQuaternion(n.quaternion).add(d);this.drawWeight>0&&p.lerp(this.drawPole,c?this.drawWeight:1);const u=Cs.subVectors(p,f);c||u.copy(this.drawPole).sub(f),u.addScaledVector(h,-u.dot(h));const m=u.length();m<.025&&u.set(0,1,0).applyQuaternion(l),u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-5&&u.crossVectors(h,Math.abs(h.x)>.91?l1:pc),u.normalize();const g=this.normal,v=this.along;if(!c||t<=0||v.lengthSq()<.5)g.copy(u);else{g.applyQuaternion(Gt.setFromUnitVectors(v,h));const I=Math.atan2(ms.crossVectors(g,u).dot(h),g.dot(u)),Y=U(8.6,19,j(.04,.25,m));g.applyAxisAngle(h,E(I,-Y*t,Y*t)*j(.008,.112,m))}v.copy(h);const b=E3.crossVectors(g,h).normalize();g.crossVectors(h,b).normalize();const x=this.roll.setFromRotationMatrix(d1.makeBasis(b,g,h)),w=Math.acos(E(An.set(0,0,1).applyQuaternion(l).dot(h),-1,1));if(c&&(e.mood==="heavy"||e.mood==="finish")){const I=An.set(0,0,1).applyQuaternion(l),Y=this.flex.copy(l).premultiply(Gt.setFromUnitVectors(I,h));x.slerp(Y,(1-j(.01,.57,w))*j(.741,.939,this.progress)),g.set(0,1,0).applyQuaternion(x)}if(c&&w<5e-4&&this.drawWeight===0){this.tracking=!1;return}const z=Mi.copy(a0).applyQuaternion(x).negate().add(f).sub(d),S=E(z.length(),.088,Uo+.2654);z.normalize();const M=f1.copy(d).addScaledVector(z,S),q=(S*S+Uo*Uo-.266*.266)/(2*S),F=Ze(O(1e-5,Uo*Uo-q*q)),P=ji.copy(d).addScaledVector(z,q),L=mc.subVectors(p,P),C=ms.copy(M).addScaledVector(g,.266).sub(P);L.addScaledVector(C,.23),L.addScaledVector(z,-L.dot(z)),L.lengthSq()<1e-4&&L.crossVectors(z,Math.abs(z.x)<.93?pc:l1),P.addScaledVector(L.normalize(),F);const R=ms.subVectors(ji,d).normalize(),V=mc.subVectors(M,ji).normalize(),H=E(-V.dot(g),-1,1),N=Math.acos(H),$=.895+.161*Math.abs(V.dot(b));if(N>$-.095){const I=N-$,Y=N-.5*(I+Ze(I*I+.009025)),Z=Cs.copy(V).addScaledVector(g,H);Z.lengthSq()<1e-6&&Z.copy(h),V.copy(Z.normalize()).multiplyScalar(k(Y)).addScaledVector(g,-T(Y)),R.copy(z).multiplyScalar(S).addScaledVector(V,-.266).normalize()}const D=e.mood==="finish"||e.mood==="heavy"?j(.668,.975,this.progress):0;if(t>0&&this.tracking&&D<.999&&this.progress>.681){const I=(K,X,ie)=>{const se=E(K.dot(X),-1,1);if(se<Math.cos(ee(A,ie*t))){const te=(1-D)*(1-ie*t/Math.acos(se));X.applyQuaternion(Gt.identity().slerp(this.flex.setFromUnitVectors(X,K),te))}},Y=j(0,.181,this.progress)*j(.63,.283,this.progress);I(this.armDir,R,18.5+Y*6),I(this.foreDir,V,29+Y*7);const Z=E(-V.dot(g),-1,1);if(Z<.46){const K=Cs.copy(V).addScaledVector(g,Z);K.lengthSq()<1e-4&&K.copy(h),V.copy(K.normalize()).multiplyScalar(.8879).addScaledVector(g,-.46).normalize()}}this.armDir.copy(R),this.foreDir.copy(V);const G=Cs.copy(vc).applyQuaternion(n.quaternion);if(es.setFromUnitVectors(G,R).multiply(n.quaternion),this.tracking&&t>0){const I=this.carried,Y=Cs.copy(vc).applyQuaternion(I);I.premultiply(Gt.setFromUnitVectors(Y,R)),I.rotateTowards(es,t*13.4),es.copy(I)}if(io.setFromUnitVectors(Cs.copy(g).negate(),V).multiply(x),!c){const I=j(0,O0,this.progress),Y=E(this.progress/O0),Z=.624*Y+.376*I-.033*k(A*Y),K=k(A*Z),X=An.crossVectors(R,V).normalize();es.setFromRotationMatrix(d1.makeBasis(X,Cs.copy(R).negate(),Mi.crossVectors(X,Cs)));const ie=j(0,.146,this.progress);n.quaternion.slerp(this.beforeArm,ie),i.quaternion.slerp(this.beforeFore,ie),o.quaternion.slerp(this.beforeHand,ie),n.quaternion.slerp(es,Z-.128*K),i.quaternion.slerp(Gt.copy(es).invert().multiply(io),Z+.205*K),o.quaternion.slerp(Gt.copy(io).invert().multiply(x),Z),n.rotation.z+=.117*K,this.tracking=!0,this.carried.copy(n.quaternion);return}if(n.quaternion.copy(es),i.quaternion.copy(es).invert().multiply(io),o.quaternion.copy(io).invert().multiply(x),this.tracking=!0,this.carried.copy(n.quaternion),r.position.copy(a0),r.quaternion.copy(Gt.copy(x).invert()).multiply(G0),this.progress<.67){const I=f.sub(p1(s)).applyQuaternion(Gt.copy(x).invert());r.position.addScaledVector(I.clampLength(0,.0038),1-j(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,n=e.socket("weapon",f1.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(n)>.81)&&(this.started=!0,this.end.copy(n).addScaledVector(us,i),this.swing.setScalar(0),this.tail.copy(n));const r=O(1,Math.ceil(t/.009)),c=t/r;for(let h=0;h<r;h++){const f=Fn.copy(this.tail).lerp(n,(h+1)/r);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const d=ms.subVectors(this.end,f).normalize();this.end.copy(f).addScaledVector(d,i),this.swing.addScaledVector(d,-d.dot(this.swing))}this.previous.copy(n),this.tail.copy(n);const l=ms.subVectors(this.end,n).normalize();if(!e.sword){l.y=ee(l.y,-.29);const h=k(e.yaw)*l.z+T(e.yaw)*l.x;h<-.24&&(l.x+=T(e.yaw)*(-.24-h),l.z+=k(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(us,l)}}const ta=Uint8Array.from(atob(y2.slice(y2.indexOf(",")+1)),a=>a.charCodeAt(0)),Ff=new Map,U3=new WeakMap,Em=new DataView(ta.buffer),Hn=a=>Em.getUint32(a,!0);for(let a=0;a<ta.length;a+=32+Hn(a+28)){let e="";for(let t=0;t<12&&ta[a+t];t++)e+=String.fromCharCode(ta[a+t]);Ff.set(e,a)}function Af(a,e){const t=U3.get(e);if(t)return t;const s=Ff.get(a),o=e.attributes.position.count;if(s===void 0||Hn(s+12)!==o||Hn(s+16)!==e.index.count)return[e,e,e];let i=s+32;function n(c){const l=o>65535?new Uint32Array(c):new Uint16Array(c);for(let f=0,d=0;f<c;f++){let p=0,u=0,m;do m=ta[i++],p|=(m&127)<<u,u+=7;while(m&128);d+=p>>>1^-(p&1),l[f]=d}const h=new t0;for(const[f,d]of Object.entries(e.attributes))h.setAttribute(f,d);return h.setIndex(new Jt(l,1)),h.boundingSphere=e.boundingSphere,h}const r=[e,n(Hn(s+20)),n(Hn(s+24))];return U3.set(e,r),r}function Um(a,e,t,s){const o=Af(t,e.geometry),i=t==="hero";let n=0;const r=new nt;a.figures.push((c,l)=>{if(!e.visible)return;r.setFromMatrixPosition(e.matrixWorld),r.y+=e.scale.y*.98;const h=r.distanceTo(a.cam.position)*c/e.scale.y;if(!l){const d=(i?6.2:4.32)*(n===0?1.074:.926),p=(i?18:13.49)*(n===2?.927:1.073);n=h<d?0:h<p?1:2}const f=l?h<12?1:2:n;e.geometry=o[f],s?.(f)})}const Bm=9081970,sa=6508862,Pf=11374177,Gm=12697248,za=11635797;function Ss(a,e,t,s,o,i,n=6){const r=Array.from({length:e+1},(l,h)=>h/e),c=r.map(l=>{const[h,f,d]=t(l);return y(h,f,d)});a.tube(c,typeof s=="number"?s:r.map(s),o,i,n)}function hr(a,e,t,s,o,i){a.ball(e,t,s,o,o*.94,o,"jade",i,14);for(const n of[-1,1])a.ring(e,t+n*.84*o,s,.566*o,.566*o,74e-5,"gilt",za,11,4)}function Om(a){for(let s=-1;s<=1;s++){const o=s*.014;a.tube([y(-.055,o,.021),y(-.021,o,.003),y(.014,o,.006),y(.053,o,.02)],.0032,"binding",s?sa:Pf,6)}const e=a.frame(0,-.001,-.003,Q(A*.5)),t=(s,o,i,n,r,c)=>{e.ring(s,0,o,i,n,r,"jade",c,24,7)};t(0,0,.033,.017,.0038,Bm),t(0,0,.031,.015,.0031,7832934);for(const s of[-1,1]){t(.033*s,0,.009,.012,.00358,10329724),a.ball(.026*s,.01*s,-.004,.01,.011,.0052,"jade",10329714,11),Ss(a,32,i=>{const n=-1.49+i*7.91,r=.014*(1-.91*i);return[s*(.013+r*T(n)),-s*(.001+r*k(n)),-.0035-.003*k(A*i)]},i=>.0046-.0012*i,"jade",11513998,7);for(let i=0;i<3;i++){const n=.286*i-.19;a.ball(.019*s*T(n),.0097*s-.0031*i,-.009,.006,.0021,.00198,"jade",9015920,10,Q(.02,0,s*.41))}a.ball(.012*s,-.007*s,-.011,.0023,.0023,.0012,"jade",Gm,9);for(let i=-1;i<=1;i++){const n=r=>[s*(.034+.014*r),i*.003+.0018*k(A*2*r),.006-.017*k(A*r)];Ss(a,12,n,.00177,"binding",5126180,5),Ss(a,12,r=>{const c=n(r);return c[1]+=.00151,c[2]-=77e-5,c},36e-5,"gilt",9071947,3)}for(let i=0;i<4;i++)a.ball(s*(.047+i*.003),0,.003,.0025,.0076,.0046,"binding",i%2?sa:5457203,9)}a.ball(0,0,-.006,.0063,.0063,.0052,"jade",11908246,12),a.ball(0,0,-.011,.0022,.0022,.0014,"gilt",za,9)}function Wm(a){for(const n of[-1,1]){const r=f=>[n*(.008+.016*f*f),-.034+.052*f,.026*f*f-.0051*k(A*f)],[c,l,h]=r(.774);a.ball(c,l,h,.0063,.0057,.0044,"binding",sa,12),a.ball(c,l,h-.0034,.0041,.0041,.0026,"gilt",za,10);for(let f=-1;f<=1;f++){const[d,p,u]=r(.438+.057*f);a.ring(d,p,u,.0022,.0022,.00157,"silk",f?sa:Pf,8,5)}Ss(a,18,r,.00174,"binding",5452581),Ss(a,12,f=>[.011*k(f*A)*n,-.042-.035*f,.0045*T(f*B)],.0018,"binding",sa)}for(let n=0;n<3;n++)hr(a,0,-.019-n*.008,0,.0051,n===1?11631948:6371884);const e=7837321,t=10399897,s=a.frame(0,-.085,-.001,Q(.11,-.1,-.075)),o=n=>.0232*Math.pow(O(0,k(A*n)),.467)*(.91+.17*n+.136*T(n*12.6));s.patch("jade",e,32,33,(n,r,c)=>{const l=B*n,h=.0019*k(r*10.54);c.set(h+o(r)*k(l),-.037+.071*r,.0069*T(l)*Math.pow(O(0,k(A*r)),.268))},1,1,(n,r)=>.78+.22*k(A*r)),s.frame(0,.033,0,Q(A/2)).ring(0,0,0,.0087,.009,.0036,"jade",e,18,6);for(const n of[-1,1]){const r=s.frame(0,0,0,Q(0,n===1?0:A));for(const c of[-1,1])Ss(r,28,l=>{const h=B*l*1.4+c*.54,f=.013*(1-l)+.003;return[f*k(h)+c*.004,f*T(h)+.012*c,-.0061-.0011*k(l*A)]},l=>.00253-82e-5*l,"jade",t),Ss(r,32,l=>{const h=.035+.89*l;return[c*o(h)*.946+.0019*k(h*10.54),-.037+.071*h,-.002]},.00144,"jade",6718325);hr(r,0,.003,-.008,.0031,12831151)}}function Hm(a){const e=a.frame(.002,.176,.065,Q(.645,.08,-.124));e.patch("silk",3296101,42,6,(t,s,o)=>{const i=t*B,n=.051+.00166*k(A*s);o.set(n*k(i),-.013+.028*s+.0021*k(i*3+1.32),n*T(i))},1,.21);for(const t of[-1,1])Ss(e,49,s=>[.0519*k(s*B),.0129*t+.0021*k(s*B*3+1.32),.0519*T(s*B)],.00124,"gilt",11901028,4);for(let t=0;t<10;t++){const s=e.frame(0,0,0,B*t/10).frame(0,1e-4,-.053);Ss(s,14,o=>[.027*(o-.5),.0057*k(o*B),.0019*T(o*B)],79e-5,"gilt",11373147,4),s.ball(0,0,0,.0018,.0018,.0011,"gilt",13018732,6)}e.rod(y(-.078,0,0),y(.076,0,0),.0019,.0039,"gilt",za,10);for(const t of[-1,1])hr(e,t*.069,0,0,.0068,t>0?10660513:9598294),e.frame(t*.06,0,0,Q(0,0,A*.5)).ring(0,0,0,.0051,.0051,.00165,"gilt",za,12,5)}function Nm(a){const e=a.frame(.043,-.09,.021,Q(-.09));hr(e,0,-.029,0,.0151,10006162);for(const t of[-1,1])e.ring(0,-.029+.0117*t,0,.009,.009,.0011,"gilt",11897169,17,6);for(let t=0;t<16;t++){const s=B*t/16;Ss(e,8,o=>{const i=.0122+.0046*k(A*o)+.003*o;return[i*k(s+.12*o),-.047-.074*o-.011*k(3*s)*o,i*T(s+.12*o)]},o=>U(.0029,43e-5,o),"silk",J(12620603,.78+.31*W(k(123*t))),4)}}function $m(a,e){switch(e){case 5:a.piece("charm",Om);break;case 6:a.piece("head",Hm);break;case 11:a.piece("tassel",Nm);break;case 12:a.piece("charm",Wm);break;default:return!1}return!0}const ti=9925971,Qm=3680551;function Re(a,e,t,s,o,i,n=5){a.tube(Array.from({length:e+1},(r,c)=>t(c/e)),s,o,i,n)}function r0(a,e,t=.0029,s=11834475){a.ball(e.x,e.y,e.z,t,t,t,"gilt",s,6)}function Im(a,e){const t=gt(e);a.piece("fore"+e,s=>{const o=(r,c,l=0)=>{const h=Math.pow(.5+.5*T(r),6),f=.0016*T(2*r+.9*c)+42e-5*k(16*r+3*c),d=.0426+.0123*c+f+l,p=.0166*j(.469,.961,T(r-1.95))*(1-c)**2;return y(t*d*T(r),-.249+.115*c+(.014*c-.012*(1-c))*h*.836+p,d*1.11*k(r))};for(const r of[.136,.838]){s.patch("leather",Qm,36,4,(h,f,d)=>{const p=B*h;return d.copy(o(p,r+.172*(f-.5),-.0036+.0014*k(A*f)))});for(const h of[-2.89,2.94]){const f=o(h,r,-.0021);r0(s,f,.00351)}const c=o(A,r,-.0029),l=s.frame(c.x,c.y,c.z,Q(.03,0,t*.093));for(const h of[-1,1])l.box(0,h*.011,0,.003,.003,.023,"gilt",ti),l.box(0,0,h*.011,.003,.024,.003,"gilt",ti);l.rod(y(0,-.001,0),y(-t*.001,.013,0),94e-5,.00116,"gilt",ti,5)}const i=(r,c)=>U(-2.33,2.33,r)*(.912+.088*k(A*c)),n=(r,c,l=0)=>o(i(r,c),c,l);s.patch("ironwork",6709083,34,15,(r,c,l)=>l.copy(n(r,c)),1,1,(r,c)=>.63+.23*j(0,.06,c)+.12*T(5.7*r+c));for(const r of[0,1]){const c=.053+.894*r;Re(s,31,h=>n(h,r),.0032,"ironwork",7694171),Re(s,31,h=>n(h,c,.001),.00106,"gilt",ti),Re(s,10,h=>n(r,h),.0026,"ironwork",5851970),Re(s,10,h=>n(.029+.942*r,h,54e-5),.00102,"gilt",ti);const l=r?.842:.144;for(let h=0;h<7;h++)r0(s,n(.067+.144*h,l),.00276,h%2?11440755:9864820);if(r)for(let h=0;h<3;h++){const f=.692-h*.021;Re(s,36,d=>n(d,f+.038*T(12.57*d),77e-5),.0011,"ironwork",h===1?3288107:9998732)}}for(const r of[-1,1]){const c=(l,h)=>{const f=9.6*l,d=.116*(1-l)+.019;return n(.5+r*(.104+d*T(f+.83)),.412+.039*r+d*1.12*k(f+.83),h)};Re(s,30,l=>c(l,32e-5),.00229,"ironwork",3156776),Re(s,30,l=>c(l,.00176),.00121,"gilt",10123861),Re(s,17,l=>n(.497+r*(.31-.16*l),.23+.32*l+.044*k(l*A*2),75e-5),.00141,"ironwork",10193526);for(const l of[.314,.543])r0(s,n(.091+(r+1)*.409,l),.0022)}r0(s,n(.5,.403),.0053,10384705)},s=>s.y<-.236?["hand"+e,.147*j(-.236,-.271,s.y)]:null)}function Ym(a,e){const t=gt(e),s=oe(t>0?529:160);a.piece("shin"+e,o=>{const i=(c,l,h=0)=>{const f=-.341+.191*l+(.012*l-.007)*T(c*3),d=E((f+.448)/.316),p=.0521+.021*j(0,1,d)+.004*j(.91,.99,d)+h;return y(-p*k(c),f,-(p+.002)*T(c)+.008*(1-d))};for(const c of[.14,.518,.902]){o.patch("pelt",5585965,44,4,(f,d,p)=>{const u=B*f;return p.copy(i(u,c+.132*(d-.5),-.0024+.0012*k(A*d)))},1,.19,(f,d)=>.744+.217*k(A*d));for(const f of[-1,1])Re(o,23,d=>i(1.48+d*3.324,c+f*.052,-.001),.00119,"binding",8480596);for(const f of[2.01,2.31,2.7,3.15,3.51,3.93,4.31])r0(o,i(f,c,-.002),.00342);const l=i(A-t*.261,c),h=o.frame(l.x,l.y,l.z,-t*.261);for(const f of[-1,1])h.box(f*.012,0,0,.004,.032,.004,"gilt",ti),h.box(0,f*.015,0,.026,.0034,.004,"gilt",ti)}const n=(c,l)=>(c-.5)*3.665*(.958+.042*k(A*l)),r=(c,l,h=0)=>i(n(c,l),l,h);o.patch("pelt",4798764,32,9,(c,l,h)=>h.copy(r(c,l)));for(const c of[0,1])Re(o,28,l=>r(l,c),.0038,"pelt",4666928),Re(o,20,l=>r(c,l),.0042,"pelt",4404273),Re(o,20,l=>r(c===0?.014:.986,l,.00231),.00117,"binding",10585180);for(let c=0;c<4;c++){const l=c%2?8:7;for(let h=0;h<l;h++){const f=s(),d=s(),p=J(f>.47?8809036:f>.12?8414799:6713696,.73+.381*d),u=(m,g,v=0)=>{const b=2*m-1,x=.5-.144*Math.pow(1-g,2)*b*b,w=.032+.936*(h+.5+x*b)/l,z=.048+.221*c+.25*g-.051*(1-b*b)*(1-g),S=.0031+.0058*(1-g)+.0025*T(A*(m-.5));return r(w,z,S+v)};o.patch("bronze",p,6,4,(m,g,v)=>v.copy(u(m,g)),.261,.31,(m,g)=>(.757+.239*k(A*m))*(1-.45*j(.64,.95,g)*(c===3?.18:1))),Re(o,6,m=>u(m,0),.00193,"ironwork",5785909,4),Re(o,6,m=>u(m,.064,4e-4),.00114,"gilt",10323815,4);for(const m of[.264,.741])r0(o,u(m,.558),.00243,11572069)}}for(const c of[0,1]){const l=(h,f)=>r(h,.9+.102*f,.0064+.0013*k(A*f));c||o.patch("bronze",7955281,32,5,(h,f,d)=>d.copy(l(h,f)),1,.317,(h,f)=>.74+.32*k(A*f)),Re(o,32,h=>l(h,c),.00223,"gilt",9664855)}for(let c=0;c<13;c++)r0(o,r(.039+.077*c,.951,.0078),.00248)},o=>o.y<-.33?["foot"+e,.248*j(-.331,-.449,o.y)]:null)}function _m(a,e){const t=gt(e),{outsole:s,vamp:o}=qf(t),i=3425097,n=3484713,r=9005378;a.piece("foot"+e,c=>{const l=c.frame(0,0,0,-t*.031),h=(f,d,p=.0033)=>{const u=y();return o(f,d,u,p),u};l.patch("pelt",n,60,8,(f,d,p)=>{p.copy(s(f,.0019+.022*d,.00191+.0018*k(A*d)))},1,.135,(f,d)=>.416+.461*d+.073*k(18*d)),Re(l,60,f=>s(f,.019,.0035),.00261,"pelt",7691333),Re(l,60,f=>s(f,.012,.0036),.00196,"pelt",5653559);for(let f=0;f<57;f++){const d=s(f/57,.015,.0041),p=s((f+.59)/57,.0149,.0041);l.rod(d,p,91e-5,79e-5,"binding",10914920,4)}for(const f of[!0,!1]){const d=f?0:.5,p=f?.224:.191,u=(m,g,v=0)=>{const b=.381+.173*T(A*(m-.5)*2),x=f?.914-.324*j(.276,.51,W(m-.5)):b;return h(d+(m-.5)*p*2,.145+(x-.145)*g,.00447+v)};l.patch("pelt",i,31,13,(m,g,v)=>v.copy(u(m,g)),1,.51,(m,g)=>.586+.231*k(A*m)+.222*g),Re(l,34,m=>u(m,1),.00266,"leather",6640189),Re(l,34,m=>u(m,.88,4e-4),.00109,"gilt",r);for(const m of[0,1])Re(l,17,g=>u(m,g),.00234,"pelt",5653814)}for(let f=0;f<4;f++){const d=.254+f*.017,p=.923-.071*f,u=(m,g,v=0)=>{const b=.5+(m-.5)*(1-2*d),x=p-.23*(.5+.5*T(2*A*m))+(g-.5)*.051,w=.0046+.0019*k(A*g);return h(b,x,w+v)};l.patch("pelt",f%2?6047285:6835773,33,3,(m,g,v)=>v.copy(u(m,g)),1,.065),Re(l,32,m=>u(m,0),.00116,"binding",9861462),Re(l,32,m=>u(m,1),.00126,"pelt",3682087);for(const m of[.036,.964])r0(l,u(m,.5),.00325)}},c=>c.y>-.039?["shin"+e,.974*j(-.036,.011,c.y)]:null),a.piece("shin"+e,c=>{const l=(h,f,d=0)=>{const p=T(h),u=.0589-.0024*k(A*f)+.0013*T(3*h+8.4*f)+d;return y(u*k(h),-.44+.083*f+.0023*T(h+3*f),.007+.0016*f+(u+.0017)*p)};c.patch("pelt",i,42,13,(h,f,d)=>d.copy(l(B*h,f)),1,.37,(h,f)=>.698+.07*k(A*6*f+2*h)+.259*f);for(const h of[.147,.886]){c.patch("pelt",5323049,36,3,(p,u,m)=>m.copy(l(B*p,h+.174*(u-.5),.0026+.001*k(A*u))),1,.107);for(const p of[-1,1])Re(c,44,u=>l(B*u,h+p*.078,.0032),.00173,p===1?"gilt":"binding",p===1?9402195:3418145);for(let p=0;p<12;p++)r0(c,l(B*p/12,h,.00341),.00194);const f=l(1.37*t,h,.0038),d=c.frame(f.x,f.y,f.z,t*1.37);for(const p of[-1,1])d.box(p*.0092,0,0,.0027,.018,.0027,"gilt",r),d.box(0,p*.0092,0,.0211,.0027,.0027,"gilt",r)}for(const h of[-1,1]){const f=(d,p)=>{const u=1.86*A*d,m=1-d*.863;return l(t*1.596+h*(.213+.312*m*T(u+.836)),.479+.188*m*k(u+.836),p)};Re(c,24,d=>f(d,41e-5),.00274,"pelt",1778981),Re(c,24,d=>f(d,.00158),.00144,"gilt",10650967)}r0(c,l(t*1.602,.546,.0018),.0043)},c=>c.y<-.33?["foot"+e,.248*j(-.331,-.449,c.y)]:null)}function Xm(a){a.piece("body",i=>{const n=oe(4381),r=[];for(const h of[-1,1]){const f=h<0,d=bf(h),p=(m,g,v=0)=>{const b=2*m-1,x=W(b),w=j(.684,1,x),z=j(.518,.013,x),S=(f?.979:.982)-(f?.44:.18)*z-.472*w,M=.167+.019*T(A*b),q=U(M,S,g),F=y();d(.5+.466*b*(1-.103*j(.469,.82,q)),q,F);const P=.917+.07*T(A*b*3.124+.26),C=.012+.012*(j(.97,.42,x)*j(.126,.434,q))*P+(f?.015*j(.82,.29,x)*j(.9,.549,q):0)+.002*k(g*21+m*13)+v;return F.x+=C*k(b*1.31)*h*(1-.32*q),F.z+=C*T(b*1.27)*h*(1-.21*w),F.y+=C*j(.678,.97,q)*.7,F};r.push(p);const u=(m,g,v=.002)=>p(m,g,v);i.patch("pelt",f?5849395:5258031,62,39,(m,g,v)=>v.copy(p(m,g)),1,1,(m,g)=>.624+.274*k(A*m)+.102*g+.044*T(16*m+3*g));for(const m of[0,1]){const g=(b,x)=>u(b,m,x),v=(b,x)=>u(m,b,x);for(const[b,x]of[[g,52],[v,24]])Re(i,x,w=>b(w,-.0014),.0051,"pelt",3746078),Re(i,x,w=>b(w,.0024),.0031,"pelt",8939339);Re(i,60,b=>u(b,m===1?.963:.042),.00123,"pelt",3023129);for(let b=0;b<76;b++){const x=m===1?.958:.047,w=u((b+.044)/76,x,.0031),z=u((b+.68)/76,x,.0031);i.rod(w,z,94e-5,81e-5,"binding",J(9993310,.879+.263*n()),4)}}for(const m of[-1,1]){for(let g=0;g<3;g++){const v=.025+.149*g,b=(x,w,z=0)=>{const S=v+x*.146+.011*k(3.4*w+g),M=.086+.751*w,q=.0047*k(A*x)*k(A*w);return p(.5+m*S,M,.0022+z+q)};i.patch("pelt",J(f?7098688:6046773,.889+.158*n()),11,21,(x,w,z)=>z.copy(b(x,w)),.36,.86,(x,w)=>(.637+.283*k(A*x)+.146*w)*(.778+.231*j(0,.165,w))),Re(i,24,x=>b(0,x),.0021,"pelt",4141094),Re(i,24,x=>b(1,x,66e-5),.00156,"pelt",8545098);for(const x of[.089,.913]){for(const w of[.079,.933])r0(i,b(x,w),.00326,10057034);for(let w=0;w<18;w++){const z=b(x,(w+.09)/18,91e-5),S=b(x,(w+.63)/18,91e-5);i.rod(z,S,69e-5,76e-5,"binding",J(9993310,.69+.24*n()),3)}}}if(Re(i,16,g=>p(.5+m*.013,g),.00271,"pelt",3746078),!!f)for(let g=0;g<3;g++){const v=.207+.271*g,b=(x,w)=>p(.5+m*(.008+.073*x),v+(w-.5)*(.094-.029*x),.0116);if(i.patch("pelt",4009507,13,3,(x,w,z)=>z.copy(b(x,w))),r0(i,b(.826,.5),.00339),Re(i,8,x=>b(x,.098),.00102,"binding",9004616),Re(i,8,x=>b(x,.936),.00102,"binding",9004616),m===1){const x=p(.5,v,.017);i.rod(y(-.012,x.y,x.z),y(.012,x.y,x.z),.0034,.0027,"gilt",10651484,8),i.frame(0,x.y,x.z,Q(0,.2,1.57)).ring(0,0,0,.0046,.0063,.00136,"ironwork",7429455,10,4)}}}}for(const h of[-1,1]){const f=(d,p,u=0)=>{const m=h*(.492+.182*d),g=r[0](.5-.5*m,.844,.0068),v=r[1](.5+.5*m,.843,.0068),b=g.lerp(v,p),x=k(A*p);return b.z+=(p-.5)*(.002+x*.021+u),b.y+=(.065-.009*d)*x+u,b.x+=h*.002*x,b};i.patch("pelt",5783858,9,24,(d,p,u)=>u.copy(f(d,p)),.12,.346,(d,p)=>.691+.243*k(A*d));for(const d of[0,1]){Re(i,22,p=>f(d,p),.00328,"pelt",4665635),Re(i,22,p=>f(.088+.824*d,p,.0013),.00103,"binding",9925714),Re(i,8,p=>f(p,d),.00247,"pelt",7491641);for(const p of[.236,.764])r0(i,f(p,.083+d*.834,.0032),.00348,8938565)}for(const d of[.249,.722]){const p=(u,m,g=0)=>{const v=.485*h,b=d+.143*(m-.5),x=r[0](.5-v,b,.006),w=r[1](.5+v,b,.006),z=x.lerp(w,u);return z.x+=h*(.011*k(A*u)+g),z};i.patch("pelt",3746078,14,4,(u,m,g)=>g.copy(p(u,m)),.142,.081);for(const u of[0,1])Re(i,14,m=>p(m,u,.0011),.00148,"pelt",8939339),r0(i,p(.103+u*.793,.5,.0027))}}const c=new Ct([y(.087,.306,-.138),y(.069,.285,-.161),y(.038,.244,-.176),y(.007,.204,-.186),y(-.031,.16,-.176),y(-.076,.118,-.157),y(-.121,.077,-.133),y(-.152,.034,-.087),y(-.169,-.002,-.014)]),l=(h,f,d=0)=>{const p=c.getPointAt(f),u=c.getTangentAt(f),m=y(-j(-.034,-.161,p.x),0,-1+j(-.123,-.012,p.z)),g=y().crossVectors(u,m).normalize(),v=y().crossVectors(g,u).normalize();return p.addScaledVector(g,.039*(h-.5)).addScaledVector(v,d+.0024*k(A*h))};i.patch("hide",16051950,9,53,(h,f,d)=>d.copy(l(h,f)),.16,.62,(h,f)=>.67+.261*k(A*h));for(const h of[.017,.983]){Re(i,52,d=>l(h,d),.00218,"pelt",5849138);const f=h<.5?.097:.903;for(let d=0;d<46;d++)i.rod(l(f,(d+.088)/46,.0011),l(f,(d+.736)/46,.0011),87e-5,81e-5,"binding",11239773,3)}for(const h of[.206,.798])for(const f of[.157,.768])r0(i,l(h,f),.00324,11374956)},i=>i.y<.107?["hip",.73*j(.107,0,i.y)]:[i.x<0?"capL":"capR",j(.081,.149,W(i.x))*j(.106,.177,i.y)])}function Km(a,e){if(e===7)Xm(a);else if(e===8)for(const t of h0)Im(a,t);else if(e===9)for(const t of h0)Ym(a,t);else if(e===10)for(const t of h0)_m(a,t);else return!1;return!0}const B3=new Map;function Zm(a){if(a<5)return;const e=new Jh("hero");if(!$m(e,a)&&!Km(e,a))return;const{g:t}=e.finish();return t.setAttribute("gesture",new Jt(new Float32Array(t.attributes.position.count*4),4)),t}function Jm(a){const e=B3.get(a);if(e)return e;const t=Zm(qt.findIndex(s=>s.name===a));if(t)return B3.set(a,t),t}class e7{selected=[];parts=[];detail=[];level(e){for(let t=0;t<this.parts.length;t++){const s=this.parts[t];s?.visible&&(s.geometry=this.detail[t][e])}}swing=0;speed=0;lift=0;rise=0;pendant=!1;set(e,t){const{model:s}=e;for(let o=0;o<6;o++){if(this.selected[o]===t[o])continue;const i=this.selected[o]=t[o],n=Jm(i);let r=this.parts[o];if(!n){r&&(r.visible=!1);continue}r||(r=this.parts[o]=new Ch(n,e.mat),r.bind(s.skeleton,s.bindMatrix),r.boundingSphere=s.boundingSphere,r.layers.enable(1),s.add(r));const c=qt.findIndex(l=>l.name===i);this.detail[o]=Af(`kit${c}`,n),r.geometry=n,r.name=i,r.visible=!0}this.pendant=t[5]==="青崖佩"}move(e,t){const{charm:s}=e.b;if(s){if(!this.pendant||t<=0||t>.13)this.swing=this.speed=this.rise=this.lift=0;else{const o=e.walk,i=E(e.turnSpeed,-5,5),n=k(e.step*6.283),r=E(.047*i+o*(.206*n+.089*T(e.animTime*4.13)),-.491,.491),c=j(.18,.91,o)*(.106+.084*T(e.step*12.566)),l=e.mood==="dodge"?.469*k(e.phase*3.142):0,h=.051+c+l+.057*O(0,-e.fallSpeed),f=Math.ceil(t*112),d=t/f;for(let p=0;p<f;p++)this.speed=he(this.speed,(r-this.swing)*28,7.3,d),this.rise=he(this.rise,(h-this.lift)*18,9.7,d),this.swing=E(this.swing+this.speed*d,-.56,.56),this.lift=E(this.lift+this.rise*d,.019,.758)}s.rotation.set(this.lift,.558,this.swing,"YXZ")}}}const Di=1.47,Lf=2.946,G3=y(),Go=y(),O3=y(),t7=y(0,1,0),Cf=a=>a?.0326:.0288;function s7(a,e=!1){return a.socket("handL",y(Cf(e),-.082,.003))}class o7{kind;time=0;cooldown=0;fading=0;interrupted=!1;extent=0;from=[Q(0),Q(0),Q(0)];drawn=0;read=0;toss=0;get active(){return this.kind!==void 0&&!this.interrupted}get holding(){return this.active&&this.time>=Di&&this.time<Lf}reset(){this.kind=void 0,this.cooldown=this.fading=this.time=this.extent=this.read=this.toss=0,this.interrupted=!1,this.drawn=0}observe(e,t,s){if(this.cooldown-=t,this.kind&&(s<=0&&(this.interrupted=!0),this.interrupted?this.fading+=t:this.time+=t,(this.fading>.206||this.time>4.31)&&(this.kind=void 0,this.extent=this.read=this.toss=0)),this.kind||this.cooldown>0||s<3.31||e.zone!=="surface")return;this.cooldown=1.33;const o=e.actor;Go.copy(o.pos),Go.y+=1.63;const i=e.world.c,r=e.weather>.32||e.snow>.33?5.7:1.63;if(i.cameraDistance(Go,t7,r)<r-.15)return;Go.y-=.261;const c=O3.set(-.478,0,-.879).applyQuaternion(o.model.quaternion);i.cameraDistance(Go,c,.865)<.78||(this.kind=e.weather>.32?"rain":e.snow>.33?"snow":e.fx.leaves.invite(),this.kind&&(this.time=this.fading=0,this.interrupted=!1,this.drawn=0,this.cooldown=26.7+3.7*T(o.animTime)))}begin(e){if(!this.kind)return;e||(this.interrupted=!0);const t=this.time,s=j(.204,0,this.fading);this.extent=j(.252,1.24,t)*j(3.997,3.173,t)*s,this.read=j(1.671,2.535,t)*j(3.382,2.622,t),this.toss=j(2.734,3.02,t)*j(3.602,3.06,t)}aim(e,t){if(!this.active)return;const s=this.time,o=j(.67,1.426,s),i=j(2.865,3.522,s),n=j(0,.272,s)*j(4.294,3.608,s),r=this.kind==="rain"?.041:.124,c=.312+.113*k(4.54*s)*(1-o)-.109*j(1.818,2.51,s)-r*i,l=U(.37,-.449,o)+.047*this.read+.229*i;return[U(e,c,n),U(t,l,n)]}torso(e){if(!this.extent)return;const{body:t,head:s}=e.b;t.rotation.y-=.159*this.extent,t.rotation.z+=.036*this.extent,t.rotation.x-=(.036+.075*this.read)*this.extent,s.rotation.y+=.122*this.extent,s.rotation.z-=.093*this.read*this.extent,s.rotation.x-=.067*this.extent}arm(e){if(!this.extent)return;const{upperL:t,foreL:s,handL:o}=e.b;if(this.interrupted){if(this.drawn&&!e.airborne&&e.mood==="idle"){const w=j(.193,0,this.fading);t.quaternion.slerp(this.from[0],w),t.quaternion.premultiply(Q(0,0,-.279*k(A*w)*this.drawn)),s.quaternion.slerp(this.from[1],w),o.quaternion.slerp(this.from[2],w)}return}const i=this.time,n=this.read,r=this.toss,c=j(.31,1.223,i),l=j(3.04,3.959,i),h=this.extent,f=.026*j(1.413,1.692,i)*j(2.02,1.699,i);Go.set(-.221+.078*n-.098*(1-c+l)-.117*r,1.325+.088*n-.26*(1-c+l)+.052*r-f+.008*k(4.31*i),-.516+.122*n+.197*(1-c+l)-.054*r);const d=-.169-.31*n+.197*r,p=1.57+.157*n-.081*(1-c)+.164*r-.323*l,u=1.516-.113*n-.591*(1-c)-.223*r-.895*l,m=Q(p,d).multiply(Q(0,u));G3.copy(Go).sub(O3.set(Cf(this.kind==="peach"),-.082,.003).applyQuaternion(m)),ma(e,!1,G3,m,h,.195);const g=e.b.handL.quaternion,v=e.b.foreL.quaternion,b=Ge(2*Math.atan2(g.y,g.w)),x=Q(0,E(b,-2.165,2.165)*.88*h);v.multiply(x),g.premultiply(x.invert()),this.from[0].copy(t.quaternion),this.from[1].copy(s.quaternion),this.from[2].copy(o.quaternion),this.drawn=h,e.b.upperR.rotation.x-=h*(.128+.052*n),e.b.foreR.rotation.x+=.101*h}expression(e){if(!this.extent)return;const t=e.mat.uniforms,s=this.time,o=this.extent;t.uGrasp.value.y=U(t.uGrasp.value.y,.247+.088*this.read,o),t.uPresent.value.y=o*(.634-.203*this.read+.036*k(3.82*s)),t.uFace.value.x+=o*(.043+.063*this.read),t.uFace.value.z+=o*(.157-.256*this.read),t.uBlink.value=O(t.uBlink.value,o*.91*j(1.64,1.705,s)*j(1.827,1.725,s))}}const u1=y(),no=y();class i7{palm=new o7;watching;seen=0;wait=0;check=0;observed=!1;active=!1;attention=0;neck=0;gaze=0;elevation=0;eyes=0;glanceY=0;eyesY=0;loose=0;support=0;elapsed=0;side=1;age=0;reset(){this.palm.reset(),this.observed=this.active=!1,this.watching=void 0,this.seen=this.wait=this.check=this.attention=this.eyes=this.eyesY=0,this.neck=this.gaze=this.glanceY=this.elevation=this.loose=this.support=0,this.elapsed=this.age=0,this.side=1}person(e){if(e.zone!=="surface")return;const t=e.actor;let s=4.42,o;u1.copy(t.pos),u1.y+=1.64;for(const{a:i}of e.people.all){if(!i.model.visible||i.opacity<.6)continue;no.copy(i.pos).sub(u1),no.y+=1.62*i.model.scale.y;const n=no.length();if(n<.39||n>3.72||W(no.y)>1.28)continue;const r=W(Ge(Ne(no.x,-no.z)-t.yaw)),c=n+.83*r-(i===this.watching?.71:0);c>=s||r>1.33||(no.multiplyScalar(1/n),!(e.world.c.cameraDistance(u1,no,n)<n-.27)&&(o=i,s=c))}return o}exhibit(e,t){this.observed=!0,this.age+=e;const s=this.age,o=-.29*E(t,-1,1)*j(1.67,.88,W(t))+.096*k(s*.695+.1)*k(s*.45);this.attention=1,this.eyes=he(this.eyes,o,13,e),this.neck=he(this.neck,this.eyes*.64,6,e),this.glanceY=.019*k(s*.563+.23),this.eyesY=this.glanceY+.021*T(s*1.14),this.elevation=.83*this.glanceY}observe(e,t){const{actor:s,battle:o,camera:i}=e;this.observed=!0;const n=!o.threatened&&!o.lock&&!o.current&&!s.sword&&!s.armed&&!s.airborne,r=n&&s.speed<2.34;if(this.check-=t,this.wait-=t,this.age+=t,!r||this.check<=0){this.check=r?.16:0;const g=r&&this.wait<=0?this.person(e):void 0;g!==this.watching&&(this.watching=g,this.seen=0)}const c=this.watching,l=Ge(i.heading-s.yaw);let h=-E(.62*l,-.787,.787)*j(2.67,1.56,W(l)),f=E(i.pitch*.48,-.31,.258)*j(2.48,1.44,W(l));const d=this.age,p=j(.042,.22,W(k(.97*d)))*j(.15,.51,k(d*.67-.8));if(h+=.157*p*k(.97*d)*j(.92,.215,W(l)),f+=.041*T(1.45*d+.1)*p,c){this.seen+=t;const g=c.pos,v=g.x-s.pos.x,b=g.z-s.pos.z,x=Ge(Ne(v,-b)-s.yaw),w=Ne(g.y-s.pos.y+1.63*(c.model.scale.y-1)-.025,ae(v,b)),z=j(1.64,1.12,W(x))*j(2.23,1.64,this.seen);h=U(h,-E(x,-1.08,1.08),z),f=U(f,E(w,-.37,.29),z),this.seen>2.24&&(this.wait=4.85+k(d*.37),this.watching=void 0)}this.palm.observe(e,t,n?this.elapsed:0);const u=this.palm.aim(h,f);u&&(h=u[0],f=u[1]);const m=n?j(3.21,.115,s.speed):0;this.attention=he(this.attention,m,n?8:22,t),this.eyes=he(this.eyes,h,25,t),this.eyesY=he(this.eyesY,f,26,t),this.gaze=he(this.gaze,this.eyes,8.35,t),this.neck=he(this.neck,.81*this.gaze,12.56,t),this.glanceY=he(this.glanceY,this.eyesY,9,t),this.elevation=he(this.elevation,.88*this.glanceY,11,t)}begin(e,t){if(this.active=this.observed&&t>0,this.observed=!1,!this.active){this.age&&this.reset();return}const s=e.mood==="idle"&&!e.airborne&&!e.armed&&!e.sword&&!e.guard;s||(this.attention=0);const o=s&&!e.intent&&e.speed<.095;this.palm.begin(o),o?this.elapsed+=t:(this.elapsed=0,e.speed>.91&&(this.side=e.movement.progress<.5?1:-1));const i=this.elapsed,n=this.side*Math.tanh(3.7*T(.618*i-.53+.46*k(.534*i)));this.support=he(this.support,n,3.36,t),this.loose=he(this.loose,j(.134,.705,i),o?5.51:14.2,t),s||(this.loose=0)}posture(e){if(!this.active)return;const{b:t,animTime:s}=e,o=this.loose,i=o*this.support,n=this.neck*this.attention,r=this.elevation*this.attention,c=k(s*2.14+.205*k(s*.76));t.hip.position.x+=.042*i,t.hip.position.y-=o*(.0105+.0016*c),t.hip.position.z+=.006*i,t.hip.rotation.y-=.066*i-.046*n,t.hip.rotation.z+=.061*i,t.body.rotation.x+=.13*r+o*(.019+.014*c),t.body.rotation.y+=.119*n+.105*i,t.body.rotation.z-=.091*i+.019*n,t.neck.rotation.x+=.31*r-.009*o*c,t.neck.rotation.y+=.323*n,t.neck.rotation.z+=.008*n+.021*i,t.head.rotation.x+=.56*r+o*(-.034+.009*k(s*1.59)),t.head.rotation.y+=.512*n-.039*i,t.head.rotation.z+=.019*n-.017*i,this.palm.torso(e)}arms(e){if(!this.active)return;if(this.loose<.001){this.palm.arm(e);return}const{b:t,animTime:s}=e,o=this.loose,i=this.support;for(const n of[-1,1]){const r=n===1?"R":"L",c=.5+.5*n*i,l=.031*k(s*1.59+n*.71)+.014*T(s*2.371-.56*n),h=t[`upper${r}`],f=t[`fore${r}`],d=t[`hand${r}`];h.rotation.x+=o*(.002-.077*c+.067*i*n+l),h.rotation.y+=o*n*(.093+c*.109),h.rotation.z-=o*n*(.019-.043*c)-o*.011*i,f.rotation.x+=o*(.031+.169*c-.019*T(s*1.62+n)),f.rotation.z-=o*n*(.012-.033*c),d.rotation.x+=o*(.022-.094*c),d.rotation.y+=o*n*(.071-.232*c),d.rotation.z+=o*n*(.043+.093*c)}this.palm.arm(e)}expression(e){if(!this.active)return;const t=e.mat.uniforms,s=t.uFocus.value,o=this.age,i=this.attention,n=E((this.eyes-this.neck)*.042,-.012,.012),r=E((this.eyesY-this.elevation)*.038,-.008,.008);s.x=U(s.x,n+.081*s.x,i*.865),s.y=U(s.y,r+.086*s.y,i*.865),t.uGrasp.value.x+=this.loose*(.084+.064*this.support+.023*k(1.314*o)),t.uGrasp.value.y+=this.loose*(.112-.073*this.support+.027*T(1.11*o)),this.palm.expression(e)}}const U1={walk:1.46,jog:3.64,sprint:6.75},n7=.896,Df=3.84,Nn=6.99,oa=18.41,m1=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],a7=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],r7=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],c7=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],Rf=y(1,0,0),Q0=()=>new Te,Vf=(a,e)=>Q0().setFromAxisAngle(a,e),l7=new Ks,N0=(a,e,t)=>Q0().setFromEuler(l7.set(a,e,t,"YXZ")),W3=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),Ef=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],Tl=a=>Df*tt(Ef,a,6),h7=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],f7=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],d7=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],Fl=ae(.43,.019),Uf=ae(.424,.019),Bf=Fl+Uf-47e-5,p7=Vf(Rf,-Math.atan2(.019,.43)),u7=Vf(Rf,Math.atan2(.019,.424)),m7=new Tt,Al=y(),bc=y(),Pl=y(),xs=y(),yc=y(),ko=y(),xc=y(),B1=Q0(),wc=Q0(),kc=Q0();function H3(a,e,t){return bc.subVectors(e,t).normalize(),Pl.crossVectors(Al,bc).normalize(),a.setFromRotationMatrix(m7.makeBasis(Al,bc,Pl))}function N3(a){const e=1-2*(a.x*a.x+a.z*a.z),t=2*(a.y*a.z-a.w*a.x);return O(.102*e-.066*t,.103*e+.079*t,.101*e+.151*t,.094*e+.181*t,.091*e+.192*t)}class ln{constructor(e,t=gt(e)){this.s=e,this.d=t}s;d;goal=y();orient=Q0();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],n=e[`foot${s}`];ko.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),xs.subVectors(this.goal,ko);const r=E(xs.length(),.156,Bf);xs.normalize(),yc.copy(this.pole).addScaledVector(xs,-this.pole.dot(xs)).normalize(),Al.crossVectors(xs,yc).normalize();const c=(r*r+Fl**2-Uf**2)/(2*r),l=Ze(O(0,Fl**2-c*c));xc.copy(ko).addScaledVector(xs,c).addScaledVector(yc,l),H3(B1,ko,xc).multiply(p7),H3(wc,xc,this.goal).multiply(u7),o.quaternion.slerp(kc.copy(e.hip.quaternion).invert().multiply(B1),t),i.quaternion.slerp(kc.copy(B1).invert().multiply(wc),t),n.quaternion.slerp(kc.copy(wc).invert().multiply(this.orient),t)}}const g7=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],v7=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],b7=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function y7(a,e,t,s,o,i,n,r){const{d:c}=i,l=b0(1+e+(c>0?0:.5)),h=U(U(.614,.309,t),.206,s),f=E((l-h)/(1-h)),d=f>0,p=l/h,u=r*h,m=U(.432,.342,t)-.026*s,g=me=>U(U(tt(g7,f,me),tt(v7,f,me),t),tt(b7,f,me),s),v=g(1);let b=d?m-1+v:m-p,x=d?g(3):U(U(.225,.076,t),-.052,s)*j(.29,0,p)-U(U(.85,.959,t),1.1,s)*j(U(.65,.43,t),1,p);const w=ee(1,W(a.dirX)),z=a.dirX,S=a.dirZ;i.stepWeight=he(i.stepWeight,j(.038,.324,a.speed),7.2,o);const M=O(a.walk,i.stepWeight),q=.135+n*.101,F=.083-.032*t-.007*s+.038*w+.096*n,P=k(f*A)*(.027+w*.052),L=u*M,C=b*L;let R=c*U(q,F+P,M)+z*C,V=c*(.061+.134*n)*(1-M)-S*C;const H=g(2)*M,N=k(a.yaw),$=T(a.yaw),_=!d&&M>.24&&!a.airborne;let D=-c*(.104+.14*n)-.47*z*(.72+.28*S)*M;const G=i.on&&_,I=a.pos.x+$*R-N*V,Y=a.pos.z+N*R+$*V;if(G){const me=i.wx-I,le=i.wz-Y,ve=ae(me,le),ye=(1-j(.282,.512,ve))*j(.122,.276,M)*j(1.07,.895,p);R+=(me*$+le*N)*ye,V+=(le*$-me*N)*ye,D+=E(Ge(i.lockAngle+a.yaw-i.lockYaw-D),-.893,.893)*ye}const Z=_&&!i.on&&(a.drive<-.2?l>h*.36:l<h*.64);_&&!G&&(i.wx=I,i.wz=Y,i.lockYaw=a.yaw,i.lockAngle=D),i.planted=Z,i.on=_,i.phase=l,x*=M*(1-w*.61);const K=x>0?.064:-.182,X=.102*k(x)+K*(1-T(x));R+=X*k(D),V+=X*T(D);const ie=a.floor;let se=0,te=0;if(ie){const me=a.pos.x+$*R-N*V,le=a.pos.z+N*R+$*V,ve=a.yaw-D,xe=k(ve),ye=T(ve),ue=ie(me,le)-a.pos.y,ge=E(ie(me+xe*.181,le-ye*.181)-a.pos.y,-.24,.32),Ve=E(ie(me-xe*.071,le+ye*.071)-a.pos.y,-.24,.32),De=E(O(ue,ge*.28+Ve*.72),-.235,.27);i.level=o===0?De:he(i.level,De,d?20:48,o),se=E(Math.atan2(ge-Ve,.252),-.41,.43),te=E((ie(me+ye*.056,le+xe*.056)-ie(me-ye*.056,le-xe*.056))*7,-.29,.29)}const ne=1-.76*k(f*A),ce=.105*T(x)+K*k(x)+H+i.level+.012*M*k(f*A);i.toe=x,i.goal.set(R,ce,V),i.orient.copy(N0(x+se*ne,D,te*ne)),i.pole.set(c*(.154+.25*n)+z*.65,-.02,-1).normalize()}const $3=(a,e,t)=>U(U(1.548*E(.19+.81*a/U1.walk,.24,1),2.38,e),3.68,t),x7=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],w7=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],k7=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],Q3=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class z7{repose=new i7;feet=[new ln("L"),new ln("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[Q0(),Q0()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.repose.reset(),this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.pivotShift=this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Ge(this.endYaw-this.startYaw)*j(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const n=ko.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),r=i.goal.x-s.position.x-n.x,c=i.goal.z-s.position.z-n.z,l=i.goal.y+Ze(O(.045,Bf**2-r*r-c*c))-n.y;(i.on||i.toe>-.57)&&(o=ee(o,l))}s.position.y=U(s.position.y,O(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=k(e.yaw),i=T(e.yaw),n=e.pos.x-this.brakingPos.x,r=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,f=c===this.stopFirst,d=f?E(this.coasting/.161):E((this.coasting-.142)/.166),p=j(0,1,d),u=this.plantedPos[c],m=h*(.135+s*.101),g=h*(.061+.134*s),v=e.pos.x+i*m-o*g,b=e.pos.z+o*m+i*g,x=e.floor?E(e.floor(v,b)-e.pos.y,-.24,.246):0,w=ae(m-u.x,g-u.z),z=k(d*A)*E(w*.36,.026,.104);l.goal.set(U(u.x-n*i-r*o,m,p),U(u.y-e.pos.y+this.brakingPos.y,.105+x,p)+z,U(u.z+n*o-r*i,g,p)),l.orient.copy(this.plantedRot[c]).slerp(N0(0,-h*(.104+.14*s),0),p),l.on=d<.01,l.planted=!1,l.toe=0,d===1&&this.coasting-t<(f?.161:.308)&&w>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;shoulderPhase=0;incoming=0;pivotShift=0;beforeYaw=0;stepOrigin=[y(),y()];stepRot=[Q0(),Q0()];pivotGap=0;heelPivot=!1;hipStart=.945;pivotTime=0;pivotPoint=y();steer(e,t,s,o){let i=Ge(t-e.yaw);if(W(i)>3.07){if(W(this.yawRate)>.62)i*this.yawRate<0&&(i-=B*Math.sign(i));else if(W(i)>3.122&&!s&&e.speed>.34&&!e.airborne&&e.mood==="idle"){e.b.footL.getWorldPosition(ko),e.b.footR.getWorldPosition(xs);const p=xs.sub(ko),u=p.z*T(e.yaw)-p.x*k(e.yaw);W(u)>.069&&u*i<0&&(i-=B*Math.sign(i))}}const n=W(i),r=s?17.7:e.airborne?10.6:14.8,c=s?24:e.airborne?12:17.9,l=s?72:53,h=E(i*c,-r,r),f=i*this.yawRate<=0?0:this.yawRate,d=h*o+(f-h)*(1-Math.exp(-l*o))/l;if(this.yawRate=W(d)>=n?0:he(f,h,l,o),!e.airborne&&e.mood==="idle"&&n>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&i*this.windup<0)){const p=j(2.56,6.7,e.speed),u=j(.917,3.14,n);this.duration=U(.156+.071*u,.099+.08*u*u,p),this.hipStart=e.b.hip.position.y,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=i;for(let F=0;F<2;F++){const P=e.b["foot"+this.feet[F].s];P.getWorldPosition(this.stepOrigin[F]),P.getWorldQuaternion(this.stepRot[F])}const[m,g]=this.feet,v=m.phase>.64&&m.phase>=g.phase,b=!m.on&&!g.on;this.pivot=m.on!==g.on?m.on?0:1:b&&e.speed>1.64?v?0:1:W(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:i>0?0:1;const x=this.stepOrigin[this.pivot],w=this.stepRot[this.pivot],z=e.floor?.(x.x,x.z)??e.pos.y;this.pivotGap=E(x.y-N3(w)-z,0,.29);const S=k(e.yaw)*(x.x-e.pos.x)-T(e.yaw)*(x.z-e.pos.z);if(this.heelPivot=this.pivotGap<.067&&S>.13&&this.feet[this.pivot].toe>-.017,this.pivotTime=E(.011+this.pivotGap*.309,.012,.067),this.pivotPoint.copy(x),this.pivotGap>.012){const F=j(.012,.128,this.pivotGap),P=this.feet[this.pivot].d,L=j(0,1,P*i),C=E(.059*e.speed,.104,.292)*(1-.55*L),R=P*(.099+.054*L);this.pivotPoint.x=U(x.x,e.pos.x+C*k(e.yaw)+R*T(e.yaw),F),this.pivotPoint.z=U(x.z,e.pos.z-C*T(e.yaw)+R*k(e.yaw),F)}const M=this.pivot===0?.5:0;this.contactPhase=M+.5;const q=b0(this.cycle-M+1);this.startPhase=M+E(q>.5?q-1:q,-.04,.257),this.incoming=this.cycle,this.shoulderPhase=M+(q>.861?q-1:q)}return e.yaw+Math.sign(i)*ee(n,W(d))}pivotStep(e,t){const{yaw:s}=e,o=t.s==="L"?0:1,i=this.pivot===o,n=this.stepOrigin[o],r=Ge(s-this.beforeYaw),c=i?j(0,this.pivotTime,this.turnClock):0,l=U(n.x,this.pivotPoint.x,c)-e.pos.x,h=U(n.z,this.pivotPoint.z,c)-e.pos.z,f=l*T(s)+h*k(s),d=h*T(s)-l*k(s),p=this.turnClock/this.duration,u=E((this.pivotTime+.0334)/this.duration,.449,.711),m=i?O(j(u,1.22,p),j(.382,.659,ae(l,h))*j(u,.961,p)):j(0,1,p);if(m>=1)return;const g=k(A*m),v=B1.copy(N0(0,s,0)).multiply(this.stepRot[o]),b=E(W(r)*.46,0,.54),x=i&&this.heelPivot,w=i?j(.16,.87,W(r))*b*(1-m)*(x?-.29:1):0,z=r-E(r,-.641,.641),S=x?.065:-.154,M=ko.set(0,-.101,S).applyQuaternion(v);v.premultiply(N0(0,-z,0)).multiply(N0(-w,0,0)),M.sub(Pl.set(0,-.101,S).applyQuaternion(v)),M.add(xs.set(f,n.y-e.pos.y,d));const q=t.d*M.x;if(q<.039&&(M.x+=t.d*(.039-q)*j(.22,.91,W(r))*j(.01,.42,m)),!i){const F=E(this.windup-r,-A,A),P=1-j(.48,.982,p),L=E(.297+(this.duration-this.turnClock)*O(1.6,e.speed),.2,1.04),C=t.d*(.064+.041*(1-this.gait)),R=k(F)*L+C*T(F),V=C*k(F)-L*T(F);t.goal.x=U(t.goal.x,R,P),t.goal.z=U(t.goal.z,V,P),t.goal.y=U(t.goal.y,.126+.045*k(A*p),P),t.orient.slerp(N0(-.137,-.39*F-.105*t.d,0),P)}if(t.goal.lerp(M,1-m),i){const F=e.floor?E(e.floor(e.pos.x+l,e.pos.z+h)-e.pos.y,-.216,.224):0,P=N3(v)+F+.002+this.pivotGap*(1-c);t.goal.y=U(P,t.goal.y,m)}t.goal.y+=g*(i?.036:.084),t.goal.x+=g*.048*t.d,t.orient.slerp(v,1-m),t.toe=-w,t.planted=!1,t.on=i&&m===0&&c>=.999}separateSteps(e,t){const s=this.feet[this.pivot],o=this.feet[1-this.pivot],i=s.goal.x*s.d,n=o.d,r=.148+.026*k(A*e),c=E(r-i,.056,.345),l=n*o.goal.x,h=j(0,.238,e)*j(1,.834,e),f=O(0,c-l),d=s.d*E(i-.069,-.116,0)*h*.67;this.pivotShift+=E(d-this.pivotShift,-1.02*t,1.02*t),f>0&&(o.goal.x+=n*f*h,o.goal.y+=ee(.034,f*.14)*h);for(const p of this.feet){const u=O(0,.076-p.goal.x*p.d);p.pole.x=U(p.pole.x,p.d*(.216+ee(.625,2.06*u)),h),p.pole.normalize()}}sway(e,t,s,o){const{b:i,speed:n,animTime:r,turnSpeed:c}=e,l=e.walk,h=this.turnClock/O(.001,this.duration),f=h<1?b0(U(this.shoulderPhase,this.contactPhase,h)):this.cycle,d=this.gait,p=this.run,u=$3(n,d,p),m=b0(f*2)*.5,g=T(f*B),v=k(f*B+.289),b=k(r*2.38),x=l*(1-o*.72),w=h,z=w<1.23,S=z?k(A*E(w/1.23)):0,M=E(this.windup/A,-1,1)*S,q=z?1:e.dirZ*(e.drive<-.2?-1:1),F=e.dirX,P=.962+.003*b-.069*s-.045*o,L=U(U(tt(x7,m,1),tt(w7,m,1),d),tt(k7,m,1),p),C=l*(.154-.043*d)*T(f*B+.211)*q-s*.123-.16*F*l,R=l*v*(.042-.026*d),V=l*k(f*B+.517)*(.043+.003*d),H=.22*this.kick+.019*s*l+.031*o*l;let N=U(P,L-.034*s-.021*o,l)-H;if(N-=this.flight*.141+.081*S,z){const Z=U(this.hipStart,.898-.037*d-.025*p,j(0,.093,this.turnClock));N=U(Z,N,j(.352,1.16,w))}i.hip.position.set(R+.007*k(r*1.2)*(1-l),N,-.039*this.lean),i.hip.rotation.set(-.019*l-.046*l*d,C,V);const $=q*(.028+.175*d+.13*p)*l,_=T(B*2*f-.65),D=-.18*this.lateral*l,G=j(.031,.233,this.turnClock),I=U(T(this.incoming*B-.336),T(f*B-.336),G),Y=-q*(.215+.076*d+.038*p)*I*x;i.body.rotation.set(-.031-.008*b-$-.117*this.lean-.16*this.flight+.018*_*l,Y+.129*s-.24*o+.081*F*l-.193*M,D-.8*V-.038*s-.026*g*l),i.neck.rotation.set(.19*$,.35*e.look-.29*(C+Y)-.079*M,-.11*D),i.head.rotation.set(.59*$+.051*this.lean+e.tilt+.013*k(r*1.8)+.071*p*l,.65*e.look-.556*(C+Y)+.025*T(r*.813)-.046*c-.115*M,-.407*D+.014*g*l),this.repose.posture(e);for(const Z of this.feet)y7(e,this.cycle,d,p,t,Z,s,u),z&&!this.braking&&this.pivotStep(e,Z),e.floor&&!this.braking&&Z.planted&&l>.227&&n>.185&&this.footTick<=0&&(this.contacts.push(Z.s),this.footTick=.14);z&&!this.braking?this.separateSteps(E(w),t):this.pivotShift=he(this.pivotShift,0,31,t),i.hip.position.x+=this.pivotShift,this.stop(e,t,s),this.brace(e,1);for(const Z of this.feet){const K=Z.s,X=Z.d,ie=b0(1+f+(X>0?0:.5)),se=X>0,te=b0(1+this.incoming+(X>0?0:.5)),ne=U(tt(Q3,te,1),tt(Q3,ie,1),G)*q,ce=U(k((te-.056)*B),k((ie-.056)*B),G),me=k(1.113*r+X*.67),le=-.186+.018*T(2.41*r+.61*X)+.017*me,ve=.304+.027*k(r*2.32-.26*X)+.039*X+.021*me,xe=se?s:o*.64,ye=l*(1-.83*xe)*(1-o*.79),ue=.293+.072*ne+.062*ce+d*(.957+.144*ne+.069*ce)+.131*p,ge=-.13+.171*d+ne*(.3+.404*d+.161*p)+.093*p,Ve=U(ve,ue,ye),De=.077*X+.016*l*ce+X*d*(-.106+.082*O(0,ne)-.086*p)*l,qe=X*(.239+.013*b+.039*l+.048*l*d-.044*l*ne),ze=i[`upper${K}`],Fe=i[`fore${K}`],Oe=i[`hand${K}`],ke=1-O(o,xe);ze.quaternion.slerp(N0(U(le,ge,ye),De,qe),ke),Fe.quaternion.slerp(N0(Ve,X*U(-.095,.062,ye),X*((.055+.034*p)*d*ye-.039)),ke),Oe.quaternion.slerp(N0(-.044+.121*ce*l+.045*me*(1-l),X*U(-.197,.17,l),-X*U(.144,.06,l)),ke)}this.repose.arms(e)}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:o,fallSpeed:i}=e;if(this.previous!=="jump"){const[S,M]=this.feet;this.leadLeg=S.on!==M.on?S.on?1:-1:W(S.goal.y-M.goal.y)>.061?S.goal.y>M.goal.y?-1:1:e.walk>.31?S.goal.z>M.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const n=this.leadLeg,r=j(.08,4.6,e.speed),c=.129+.213*r,l=e.pos.x+k(e.yaw)*c,h=e.pos.z-T(e.yaw)*c,f=e.floor?.(l,h)??e.pos.y,d=O(0,e.pos.y-f),p=(i+Ze(i*i+2*oa*d))/oa,u=E(1-p*oa/Nn);i<0&&(this.descent=E(O(this.descent,u),0,this.descent+t*6));const m=i>0?.5*(1-E(i/Nn)):.5+.5*this.descent,g=S=>tt(m1,m,S),v=n*(.048+g(3)*.31),b=g(2)*(.67+.4*r),x=n*g(3)*(.83+.26*r),w=-.08*n*k(A*m)-.057*this.lateral,z=T(e.animTime*8);o.hip.position.set(.017*n*k(B*m),g(1),-.028*r),o.hip.rotation.set(-.066*k(A*m),v,w*.58),o.body.rotation.set(b,-x,w*.42),o.neck.rotation.set(-.21*b,.28*(x-v),-.24*w),o.head.rotation.set(-.49*b-.083*j(.42,.763,m)+.042*z,.61*(x-v),-.56*w);for(const S of this.feet){const{s:M,d:q}=S,F=n===q,P=F?a7:r7,L=se=>tt(P,m,se),C=L(2)*(.56+.57*r),R=j(.793,1,m)*(1-r),V=U(C,F?.113:-.131,R),H=U(L(3),F?.066:-.247,R),N=U(L(1),F?.109:.159,R),$=k(A*m);S.goal.set(q*(L(4)+.043*(1-r)+.037*s)+.072*e.side*$,N,-V),S.orient.copy(N0(H,-q*(.192+.197*$),.109*q*$)),S.pole.set(q*(.213+.133*$),0,-1).normalize(),S.on=S.planted=!1,S.toe=H,S.solve(o,1);const _=q===1?s:0,D=E(m-(F?.032:.014)),G=tt(m1,D,4),I=(F?-G*.857:G)-.131,Y=F?.324+.226*$:tt(m1,D,5),Z=tt(m1,D,6)+.089*n*q,K=o[`upper${M}`],X=o[`fore${M}`],ie=o[`hand${M}`];K.rotation.set(U(I,I*.39-.059,_),q*(.144+.179*$),q*U(Z,.5+.33*$,_),"YXZ"),X.rotation.set(U(Y,.46+$*.29,_),.11*q,-q*(.079+.16*$)),ie.rotation.set(-.152+I*.201,q*(.049+.247*$),-.198*q)}this.landingForce=E((1.7-i)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:o,sword:i}=e,n=this.evadeLead,r=x=>tt(Ef,o,x),c=j(0,.206,o)*j(.951,.461,o),l=Ge(this.evadeYaw-this.evadeFacing),h=k(l),f=T(l),d=E(.81*h+n*.47,-1,1),p=r(2)+.04,u=W(f),m=j(-.12,-.71,f),g=x=>U(tt(h7,o,x),tt(f7,o,x),m),v=r(1);s.hip.position.set(r(5)*n,v-.029*Number(i),0),s.hip.rotation.set(-.072*c,.134*n*c-.43*h*c,d*.09*c),s.body.rotation.set(-.046+p*(.61+.39*f)+.083*c*m,r(3)*n-.26*h*c,r(4)*n-h*.68*c),s.neck.rotation.set(-p*.25*f,.04*n+.094*h*c,h*c*.24),s.head.rotation.set(-p*(.37+.15*f)-.086*c,-.48*n*r(3)-.209*h*c,-.42*r(4)*n+h*c*.21);const b=g(7);for(const x of this.feet){const{s:w,d:z}=x,S=z===n,M=S?1:4,q=g(M+2),F=g(M),P=-z*.16-h*.45*c;let L=z*b*(1-.6*W(h)*c)+h*F,C=-U(f,1,m)*F+.107*h*z*c;const R=S?j(.395,.476,o)*j(.783,.629,o):0;if(R>0){const Z=U(.29,-.21,m),K=z*U(.237,.209,m)*(1-.6*W(h)),X=Df-Tl(o);L=U(L,K+h*(Z+X),R),C=U(C,-U(f,1,m)*Z-f*X+.107*h*z,R)}const V=q*u,H=R*(.102*k(V)+(q<0?-.183:.064)*(1-T(V)));L+=H*k(P),C+=H*T(P);const N=T(e.yaw)*L-k(e.yaw)*C,$=k(e.yaw)*L+T(e.yaw)*C;let _=0;e.floor&&(_=E(e.floor(e.pos.x+N,e.pos.z+$)-e.pos.y,-.22,.241)),x.level=he(x.level,_,26,t),x.toe=q;const D=.105*T(V)+(q<0?-.181:.064)*k(V)+g(M+1);x.goal.set(L,D+x.level,C),x.orient.copy(N0(q*u,P,.02*z)),x.pole.set(z*.214+h*.57,0,-1),x.on=S&&o>=.476&&o<=.629;const G=S?4:1,I=Z=>tt(d7,o,G+Z),Y=z>0&&i;s[`upper${w}`].rotation.set(Y?-.285-.32*c:U(I(0),.369+.437*Number(S),m*c),z*(S?-.245:.276)*c,z*(Y?.42+.1*c:I(1))),s[`fore${w}`].rotation.set(Y?.594-.22*c:U(I(2),.68+.5*+!S,m*c),z*.21*c,-z*.138*c),s[`hand${w}`].rotation.set(-.15*c,z*.22*c,.083*z)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=T(s),i=k(s);for(let n=0;n<2;n++){const r=this.feet[n];r.on=!1;const c=r.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[n]=E(Ge(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[n].set(E(o*h.x+i*h.z,-.33,.33),E(h.y,.08,.29),E(-i*h.x+o*h.z,-.41,.41)),this.cutIn[n].x*r.d<.04&&(this.cutIn[n].x=r.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*k(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<ee(this.cutRange,t)&&(this.cutRange=O(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:n,phase:r}=e,c=k(i),l=T(i),h=n==="wheel"||n==="burst",f=n==="lunge"||n==="riposte",d=n==="heavy"||n==="finish",p=this.cutBearing,u=O(0,(e.pos.x-this.cutOrigin.x)*k(p)-(e.pos.z-this.cutOrigin.z)*T(p)),m=e.charge>0,g=m?0:this.cutRange,v=g,b=m?0:ee(g,u),x=j(.17,1.34,v),w=f?j(.8,1.89,v):0,z=d?.478:h?.51:f?.454:.359,S=j(.078,z,r)*j(.93,z+.071,r),M=j(.626,.976,r),q=j(.013,.244,r),F=h?B*j(.17,.79,r):0,P=.052*k(A*q)+.03*S+.063*x*S;o.hip.position.y-=P,o.hip.position.x+=(-.063*S+.026*q)*(1-M),o.hip.position.z+=.076*k(A*q)-.069*S,o.hip.rotation.z+=.059*S;for(let L=0;L<2;L++){const C=this.feet[L],R=C.d,V=R<0,H=V?d?.232:.022:U(z-.018-.048*x,.164,w),N=V?z:U(d?.802:.734,.682,x),$=m?0:E((r-H)/(N-H)),_=k(A*$),D=j(0,1,$),G=this.cutIn[L],I=R*U(.135,.236,s),Y=R*U(.061,.195,s),Z=R*(.224+.098*x),K=R*(.248+.041*x),X=V?j(d?.805:h?.802:.734,.985,r):0,ie=k(A*X);let se=U(G.x,(V?K:I)+_*R*.042,D),te=U(G.z,(V?Z:Y)-v,D)+b,ne=(V?.067+.063*x:.041+.033*x)*_,ce=(V?-.158:-.565)*_;const me=this.cutAngle[L];let le=me+Ge((V?.126:-.244)-me)*D;if(!V&&!m){const Fe=d?.268:.079;ce-=j(Fe,Fe+.127,r)*j(Fe+.413,Fe+.15,r)*(.26+.311*x)}if(w>0){const Fe=j(.147,.277,r)*j(V?z:.562,V?.321:.409,r);te=U(te,V?-.495:.514,Fe*w),ne+=(V?.035:.136)*Fe*w,ce-=Fe*w*(V?.061:.394)}if(h){const Fe=j(.12,.298,r)*j(.803,.632,r),Oe=F+R*.29;se=U(se,R*.248*T(Oe),Fe),te=U(te,-R*.26*k(Oe),Fe),le+=F,ne=V?.109*_:.095*k(A*j(.429,.798,r))}se=U(se,I,X),te=U(E(te,-.605,.609),Y,X),le=U(le,-R*.244+(h?B:0),X),ne+=(.035+.022*x)*ie,ce-=.236*ie;const ve=m?0:Ge(i-p),xe=se,ye=te;se=xe*T(ve)+ye*k(ve),te=ye*T(ve)-xe*k(ve),le+=ve;const ue=!h&&(m||r<=H||r>=N&&(X<=0||X>=1));if(ue&&C.on){const Fe=C.wx-e.pos.x,Oe=C.wz-e.pos.z,ke=l*Fe+c*Oe,Se=l*Oe-c*Fe;ae(ke-se,Se-te)<.265&&(se=ke,te=Se,le=i-C.lockYaw)}else ue&&(C.wx=e.pos.x+l*se-c*te,C.wz=e.pos.z+c*se+l*te,C.lockYaw=i-le,C.lockAngle=0);const ge=.102*k(ce)-.18*(1-T(ce));se+=ge*k(le),te+=ge*T(le);const Ve=e.floor,De=c,qe=l,ze=Ve?E(Ve(e.pos.x+qe*se-De*te,e.pos.z+De*se+qe*te)-e.pos.y,-.235,.241):0;C.level=he(C.level,ze,48,t),C.goal.set(se,.105*T(ce)-.18*k(ce)+ne+C.level+(1-q)*O(0,G.y-.105),te),C.orient.copy(N0(ce,le,0)),C.pole.set(-k(le)+.059*R,0,-T(le)).normalize(),C.on=ue,C.planted=!1,C.toe=ce,V&&this.previousTime<N&&r>=N&&this.footTick<=0&&v>.158&&(this.contacts.push(C.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:n}=t,r=e.s,c=s[`thigh${r}`],l=s[`shin${r}`],h=s[`foot${r}`],f=s.hip.quaternion.clone(),d=c.position.clone().applyQuaternion(f).add(s.hip.position);f.multiply(c.quaternion);const p=l.position.clone().applyQuaternion(f).add(d);f.multiply(l.quaternion);const u=h.position.clone().applyQuaternion(f).add(p);f.multiply(h.quaternion);const m=k(o),g=T(o);let v=-1;const b=(w,z)=>{const S=y(0,z,w).applyQuaternion(f).add(u),M=n?E(n(i.x+g*S.x-m*S.z,i.z+m*S.x+g*S.z)-i.y,-.26,.26):0;v=O(v,M-S.y)};if(b(.064,-.102),b(-.071,-.103),b(-.181,-.094),v<=3e-4)return;e.goal.copy(u),e.goal.y+=v+.001,e.orient.copy(f),e.pole.subVectors(p,d).normalize();const x=u.clone().sub(d).normalize();W(e.pole.dot(x))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:o}=e,i=e.walk,n=e.mood==="dodge",r=n?j(0,.24,e.phase)*j(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),c=T(s*3.93)+.47*k(s*5.19),l=E(o,-4,4);t.strap.rotation.set(.019+.483*O(0,T(B*this.cycle+.29)*i)+.021*k(s*4.12)+.58*Number(n)*r,.056*l+.061*c,-.039+.115*i*k(this.cycle*B)),t.knot.rotation.set(-.082-.73*r+.061*c+.137*i*k(this.cycle*B*2),.139*k(2.91*s)-.071*l,.077*k(s*2.07)+.13*i*k(this.cycle*B)),t.knotEnd.rotation.set(.27*T(s*4.01+.91)*(.47+.82*r)+.13*i*T(this.cycle*B*2),l*.137,.116*k(2.19*s+.63))}apply(e,t,s,o){this.repose.begin(e,t);const{b:i,speed:n,airborne:r,mood:c,phase:l}=e,h=ae(e.pos.x-this.last.x,e.pos.z-this.last.z),f=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(z=>z.reset()),e.floor&&n>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>n&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let z=0;z<2;z++)this.plantedPos[z].copy(this.feet[z].goal),this.plantedRot[z].copy(this.feet[z].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||r||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=O(0,this.footTick-t);const d=c==="idle",p=c==="dodge",u=d&&!r;this.turnClock=u&&!this.braking?this.turnClock+t:1,!u&&!r&&(this.yawRate=0);const m=j(1.57,3.25,n),g=j(3.72,6.64,n);this.gait=he(this.gait,m,24,t),this.run=he(this.run,g,15,t),this.lateral=he(this.lateral,E(e.turnSpeed*n*.054,-1,1),11,t),this.lean=he(this.lean,E((n-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-n>.8&&u&&(this.kick=ee(.23,this.kick+.043)),this.lastSpeed=n,this.kick*=Math.exp(-t*15);const v=this.previous==="jump"&&!r;if(r||(v?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*tt(c7,this.landingTime,1)),r)this.jump(e,t,s),this.ribbons(e),i.knot.rotation.x+=.27*E(e.fallSpeed/Nn,-1,1),i.knotEnd.rotation.x+=.31*E(e.fallSpeed/Nn,-1,1);else if(u){this.previous!=="idle"&&this.feet.forEach(q=>q.on=!1);const z=$3(n,this.gait,this.run),S=e.drive<-.2?-1:1,M=f>0||e.floor?f:t*n;if(this.turnClock<.24&&(this.incoming=b0(this.incoming+M/z)),v)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const q=this.turnClock/this.duration;this.cycle=b0(1+U(this.startPhase,this.contactPhase,q)),e.dirX*=Math.exp(-t*16),e.dirZ=he(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=b0(this.contactPhase):this.cycle=b0(this.cycle+S*M/z+1);n<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.ribbons(e)}else if(p)this.evade(e,t),this.ribbons(e);else if(W3.has(c)&&!r){if(e.charge>0&&e.speed>.04){const z=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],S=z.map(M=>M.quaternion.clone());this.cycle=b0(this.cycle+(e.drive<-.2?-1:1)*f/1.548+1),this.sway(e,t,s,o),z.forEach((M,q)=>M.quaternion.copy(S[q]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const z of this.feet)z.on=!1;const b=r?"jump":c;if(this.previous!==b||p&&this.previousTime>l){for(const z of this.store)z.start.copy(z.pos),z.rotation.copy(z.q);this.blend=p?.079:this.previous==="dodge"?u?.202:.143:b==="jump"?.112:v?.106:u?.147:.089,this.transition=this.blend}if(this.previous=b,this.previousTime=l,this.store.length===0){const z=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=z.map(S=>({bone:i[S],pos:y(),q:Q0(),start:y(),rotation:Q0()})),this.blend=0}this.blend=O(0,this.blend-t);const x=this.blend>0&&t>0?j(0,this.transition,this.blend):0;for(const{bone:z,start:S,rotation:M}of this.store)x>0&&(z.position.lerp(S,x),z.quaternion.slerp(M,x));const w=!r&&b!=="rest"&&b!=="death";if(w&&x>0&&(W3.has(b)||u))for(const z of this.feet)z.on&&z.solve(i,1);if(w&&(x>0||!u||this.braking||this.turnClock<1.24*this.duration))for(const z of this.feet)this.clearGround(z,e);for(const{bone:z,q:S,pos:M}of this.store)M.copy(z.position),S.copy(z.quaternion)}}const zc=new Map;function S7(a){if(!zc.has(a)){const e=Sm(a);jm(e),zc.set(a,e.finish())}return zc.get(a)}const Sc=new Te,Pn=new Te,$n=y(0,-1,0),g1=(a,e)=>{const t=new Te().setFromUnitVectors($n,e.normalize());return a.quaternion.copy(t),t},Oo=y(),M7=a=>Math.acos(E(a,-1,1));class Aa{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:n,mat:r}=cp(e,t,S7(s),G6(s),o);this.model=i,this.b=n,this.mat=r,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?1.03:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(c*(s==="smith"?1.12:s==="vendor"||s==="elder"?.92:s==="stranger"?1.063:1),c,c),s==="hero"&&(this.drape=new fm),(t===e.root||!(t instanceof _n))&&Um(e,i,s,s==="hero"?l=>this.kit?.level(l):void 0),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new z7;carry=new Vm;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;kit;drape;parentRot=new Te;previewPose(e){this.pos.setScalar(0),this.yaw=this.oldYaw=A,this.drive=this.dirZ=1,this.dirX=this.side=0,this.animTime=this.turnSpeed=this.step=this.look=this.tilt=this.combat=0,this.stance=e?1:0,this.armed=e,this.pose(0)}equipment(e,t="old"){const s=this.mat.uniforms;this.role==="hero"&&(this.kit??=new e7).set(this,e),s.uRiver.value=t==="river"?1:0,s.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),s.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=E(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.copy(a0)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const r of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(r.quaternion);const n=Oo.set(k(e)*T(t),k(t),-T(e)*T(t));Sc.setFromUnitVectors($n,n),Pn.setFromAxisAngle($n,s),o.weapon.quaternion.copy(i.invert()).multiply(Sc).multiply(Pn)}o.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*k(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=k(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-A*.5),e.tassel.rotation.set(0,.04*k(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of h0){const n=gt(i),r=g1(e[`thigh${i}`],y(.348*n,-.041,-.247)),c=g1(e[`shin${i}`],y(-.405*n,-.019,n>0?-.151:-.018).applyQuaternion(r.clone().invert()));e[`foot${i}`].quaternion.copy(r.multiply(c).invert()).multiply(new Te().setFromEuler(new Ks(-.069,1.415*n,.938*n,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const h=g1(e[`upper${i}`],y(n*.056,-.277,-.105)),f=g1(e[`fore${i}`],y(-.166*n,.004+n*.015,-.198+n*.004).applyQuaternion(h.clone().invert()));e[`hand${i}`].quaternion.copy(h.multiply(f).invert()).multiply(new Te().setFromEuler(new Ks(.06,-n*.219,-n*(n>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:o,mood:i}=this,n=this.phase,r=this.role==="hero",c=this.role==="bandit"||this.role==="stranger",l=i==="light"||i==="reverse"||i==="finish"||i==="heavy"||i==="lunge"||i==="wheel"||i==="burst"||i==="riposte",h=i!=="rest"&&(this.armed||l||c);this.grip(r?this.carry.advance(e,h,l,this.guard>0||i==="dodge",i==="rest"||i==="death"):h),r&&(o.weapon.scale.y=1,this.sword&&o.weapon.position.copy(a0));const f=this.speed,d=O(r?.431*j(.014,.452,f):0,j(.08,1.66,f));this.walk=he(this.walk,d,13,e);const p=j(2,6.2,f),u=this.walk;this.air=he(this.air,this.airborne?1:0,15,e),this.turnSpeed=he(this.turnSpeed,E(Ge(this.yaw-this.oldYaw)/O(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const m=this.drive<-.2?-1:1;f>.04&&(this.dirZ=he(this.dirZ,this.drive*m,12,e),this.dirX=he(this.dirX,this.side*m,12,e));const g=U(.61,1.28,p),v=E(f/(2*g),.19,2.66);this.step+=v*e*m;const b=B*this.step,x=T(b),w=k(b),z=k(s*2.31);this.stance=he(this.stance,this.sword?1:0,12,e),this.combat=he(this.combat,this.guard,r&&this.guard>this.combat?26:18,e);const S=this.stance,M=this.combat,q=i==="impact"?k(n*A):0,F=i==="break"?j(0,.19,n)*j(1,.72,n):0,P=i==="death"?j(0,.77,n):0,L=i==="rest"?j(0,.43,n):0,C=i==="bow"?k(A*n)**1.8:0,R=(1-this.air)*(1-L),V=u*R*(1-P),H=k(A*n),N=r?.01:k(s*.414)*.025,$=u*(.58+.45*p),_=.048*S+.071*M+.02*q+.19*F;let D=-.038-p*V*.235-.031*V-.011*z+q*.6-.48*F-.56*C,G=-.17*V*x+.15*S-.28*M,I=.025*x*V-.043*S,Y=.969+.004*z-.042*V+.021*p*V+(.019+.017*p)*k(b*2-.63)*V-_,Z=.103*x*V-.115*S,K=0,X=0,ie=1.03,se=-1.14,te=.31,ne=1.21,ce=-.37,me=0;const le=i==="work"?U4(n)*this.workWeight:0,ve=i==="heal"?j(0,.33,n)*j(1,.68,n):0;if(l){const ke=i==="wheel"||i==="burst",Se=i==="lunge"||i==="riposte",Xe=i==="heavy"||i==="finish",Ft=i==="reverse"?-1:1,As=ke?.79:Se?.53:Xe?.69:.61,We=K=j(ke?.17:Se?.29:Xe?.358:i==="reverse"?.166:.135,As,n),Js=j(0,Se?.212:.17,n),Ao=j(1,As+.034,n);X=Js*Ao;const At=k(A*We);D-=X*(.11+.21*At),G+=X*(Se?-.46+.83*We:Xe?-.262+.491*We:Ft*(-.73+1.39*We)),Z+=X*(Se?-.27+.58*We:Xe?-.155+.316*We:Ft*(-.38+.64*We)),Y-=X*(.043+At*.079),I+=X*(Se?.104:Xe?.14:Ft*(-.16+.29*We)),ke&&(Z+=We*B),Xe?(ie=U(.54,-.23,We),se=U(1.12,-.97,We),ne=U(.18,-.164,We),ce=U(2.017,-.617,We),te=U(1.3,.13,We),me=.39):Se?(ie=U(.89,-.116,We),se=U(-.399,-.11,We),ne=U(.029,-.088,We),ce=U(.05,0,We),te=U(1.68,.093,We)):(ie=Ft*U(1.04,-.71,We)+.03,se=(Ft===1?.32:-.31)*(1-We*1.97)-.22,ne=Ft*U(2.11,-1.82,We)+(ke?-We*B:0),ce=Ft*(.64-1.12*We)-.1,me=Ft*A*.43,te=.32+.56*(1-At)),ke&&We>.5&&(ne+=B)}i==="spell"&&(D+=.19*k(n*B),G-=.39*H,Y-=.11*H),i==="work"&&(D-=.123*this.workWeight+le*.311,G+=.281*le-.112*this.workWeight,Y-=.029*le,Z+=.06*le,I-=.088*le),this.role==="elder"&&(D-=.162),o.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,o.hip.position.set(.028*V*w+.006*k(1.2*s),U(U(Y,.292,L),.175,P),0),o.hip.rotation.set(P*1.44,Z,.039*V*w-P*.13),o.body.rotation.set(D+P*.196-.132*L,G,.005*z+I+.006*this.turnSpeed*u),o.neck.rotation.set(-.19*D-.039*F,.33*this.look-.27*G,0),o.head.rotation.set(-.66*D+(r?-.025:.015)+.027*k(s*1.9)-.24*F-.269*L+this.tilt,.67*this.look-.5*G+.052*T(s*.93)+N,-I*.46),i==="work"&&(o.head.rotation.x-=.263*this.workWeight-.03*le),o.knot.rotation.set(-.088-.5*$+.052*k(s*3)+.091*x*V,.22*k(s*2.1)-this.turnSpeed*.07,.091*k(s*2.43)+.09*w*V),o.knotEnd.rotation.set(.21*T(s*3.8+.34)*(.41+$),this.turnSpeed*.13,.14*k(s*2));const xe=j(-5,3,this.fallSpeed),ye=E(.67*u+.19*p+.39*this.air);for(const ke of h0){const Se=gt(ke),Xe=Se>0,Ft=o["thigh"+ke],As=o["shin"+ke],We=o["foot"+ke],Js=o["upper"+ke],Ao=o["fore"+ke],At=o["hand"+ke],M0=o["robe"+ke],bi=o["robeEnd"+ke],de=(this.step+(Xe?0:.5)+1e3)%1,Po=Xe?0:1,eo=.501-.103*p,yi=E((de-eo)/(1-eo)),K0=((de<eo?de/eo:1-j(0,1,yi))-.5)*g*(1-p*.21),Lo=k(yi*A),wt=Lo*(.127+p*.234)*V;let Pt=U(Se*(.076+.145*S+.04*M),K0*this.dirZ,V),Lt=Se*(.046+S*.096)*(1-.62*V)+K0*this.dirX*V*.75;if(X>0&&(Pt+=Se*X*.093,Lt+=Se*X*.038),this.floor&&R>.9&&!P){const p0=k(this.yaw),Ca=T(this.yaw),Co=Lt+Se*.103,pd=this.floor(this.pos.x+Ca*Co-p0*Pt,this.pos.z+p0*Co+Ca*Pt);this.stepLift[Po]=he(this.stepLift[Po],E(pd-this.pos.y,-.168,.211),17,e)}const Ps=O(.185,Y-.118-wt-this.stepLift[Po]),Ls=ee(.8538,ae(Ps,Lt,Pt)),Pa=M7((Ls*Ls-.43**2-.424**2)/(2*.43*.424));let j0=Ne(-Pt,Ps)+Pa*.496,to=-Pa,gn=Ne(Lt,Ps);j0=U(j0,Xe?-.13+.57*xe:.97+.18*xe,this.air),to=U(to,Xe?-.42-.98*xe:-1.12,this.air),j0=U(j0,1.32,L),to=U(to,-2.22,L),gn=U(gn,Se*.84,L),j0=U(j0,.052,P),to=U(to,-.23,P),Ft.rotation.set(j0,-.36*Z*(i==="wheel"||i==="burst"?0:1)-.058*Se,gn,"ZXY"),As.rotation.set(to,0,-Se*L*.26),We.rotation.set(-(j0+to)*(.987-.22*Lo)-Lo*.53+this.air*.362,0,-gn*.89),r||(M0.rotation.set(.42*j0-ye*.33-.07+.053*z,-.093*Se-.09*x*Se*u,Se*(.048+u*.093)+.26*gn),bi.rotation.set(-.57*ye+.115*k(s*3.8+Se)+.14*w*Se*u-.075,.069*Se+this.turnSpeed*.05,-.041*Se+.059*k(s*2.6+Se)));const La=-x*Se;let lt=-.155+.043*T(s*2.34)+La*V*(.41+p*.39)-.27*p*V,q0=.052*Se+.162*La*V,d0=Se*(.222+.087*u+.084*S+.016*z),kt=.26+.047*z+.91*p*V+.24*V;if(Xe&&this.sword){lt=U(lt,-.284+.24*La*V,.81),kt=U(kt,.61+.137*La*V,.86),d0=.433+.103*V;const p0=M*(1-X);lt=U(lt,.814,p0),q0=U(q0,.13,p0),d0=U(d0,.116,p0),kt=U(kt,1.18,p0),X>0&&(lt=U(lt,se+A/2-te*.513-D,X),q0=U(q0,-ie-G-Z*(i==="wheel"||i==="burst"?0:.814),X),d0=U(d0,.019,X),kt=U(kt,te,X))}if(!Xe){if(r&&l){const p0=i==="lunge"||i==="riposte",Ca=i==="reverse"?1-K:K,Co=j(0,.524,Ca);lt=U(lt,U(.693,p0?-1.03:-.734,Co),X),q0=U(q0,U(-.49,.028,Co),X),d0=U(d0,U(-.144,-.615,Co),X),kt=U(kt,U(1.047,.337,Co),X)}else lt-=X*.96,kt+=X*.59,d0-=X*.33;if(lt=U(lt,.75,M),q0=U(q0,-.36,M),kt=U(kt,1.25,M),i==="spell"||i==="point"){const p0=i==="point"?n:H;lt=U(lt,1.31,p0),kt=U(kt,.28,p0),d0=U(d0,-.058,p0),q0=U(q0,-.15,p0)}lt=U(lt,.53,ve),kt=U(kt,1.967,ve),q0=U(q0,-.556,ve)}i==="work"&&Xe&&(lt=-.21,kt=.354,d0=.37),i==="reach"&&(lt=U(lt,.882,H),kt=U(kt,.68,H)),lt=U(lt,-.73+Se*.39,this.air),d0+=Se*.66*this.air,lt+=.38*L,kt+=.97*L,d0+=Se*.67*P+Se*.35*q,Js.rotation.set(lt,q0,d0,"YXZ"),Ao.rotation.set(kt,0,-Se*.051),At.rotation.set(.056*z-.16*M,0,-.073*Se)}o.back.rotation.set(-.09-.53*ye-.057*T(s*2.4)+.069*x*V,.12*k(s*1.4)+this.turnSpeed*.066,-.14+.076*k(s*1.76)),o.backEnd.rotation.set(.13*k(s*3.7+1.7)+.14*u*w-.19*ye,this.turnSpeed*.053,.13*T(s*1.88+1.1)),o.strap.rotation.set(-.069+u*.171*x,.09*z,-.044+.036*w*u),r&&(o.strap.rotation.set(.13+.59*O(0,x*u)+.069*k(s*4.2),.07*z,-.082+.091*w*u),o.body.position.y=.147,o.scabbard.position.set(.166,.385,.144),o.scabbard.scale.set(.837,.767,.86),o.scabbard.rotation.set(-.031-.017*w*V,0,-.477+.012*k(s*1.95),"YXZ"));const ue=r&&l?Pm(i):void 0;ue&&(ne=tt(ue,n,1),ce=tt(ue,n,2),Lm(this,ue,j(0,.107,n)*j(1,.897,n))),r&&this.movement.apply(this,e,S,M);const ge=i==="dodge"?j(0,.17,n)*j(.923,.476,n):0,Ve=U(1.36+.13*x*V+ge*1.18,-.83,M),De=U(-.49+.12*k(s*1.53)*V+ge*.62,.69,M),qe=ue?1:X;this.poseWeapon(U(Ve,ne,qe),U(De,ce,qe),U(.35,me,X)),r&&(this.carry.apply(this,e),this.carry.follow(this,e),(i==="heavy"||i==="finish")&&this.carry.overhead(this,K,X),this.carry.align(this,e),this.carry.tassel(this,e));const ze=this.mat.uniforms,Fe=(s+1.3)%18.956,Oe=ke=>j(ke,ke+.062,Fe)*j(ke+.183,ke+.087,Fe);if(ze.uSpeak.value=0,ze.uFace.value.set(.16*C,0,-.24*le-.26*q,.28*le),ze.uBlink.value=O(P,Oe(.007),Oe(4.731),Oe(7.527),Oe(7.801)*.87,Oe(13.041),Oe(16.5)),r){const ke=E(.44*X+.37*X*k(A*K)+.55*M+.19*p*V+.49*ge+q);ze.uMuscle.value.set(ke,1-o.foreR.quaternion.w**6,1-o.foreL.quaternion.w**6);const Se=k(4.3*s)*.0019+.0013*k(7*s);ze.uWisps.value.set(Se-.0018*this.turnSpeed,7e-4*z+.003*V*(1-.7*w),.0013+.0035*V+.0084*V*p+.012*ge+.0011*k(3*s));const Xe=(.0034+.0034*k(s*.91))*Math.tanh(9*k(s*1.04)+1.53*k(s*3.2));ze.uFocus.value.set(E(.012*this.look+.002*this.turnSpeed+Xe*(1-S),-.013,.013),E(.0011*k(s*3.07)+.0028*k(s*.61)+.011*this.tilt,-.009,.009)),ze.uBlink.value=O(ze.uBlink.value,.177*ke+.67*q),ze.uFace.value.set(-.31*ke,.133*p*V,-.44*ke-.134*M+.044*z,.22*M-.256*X-.319*q),ze.uSpeak.value=.26*X*k(A*K)+.201*q+.099*V*p*z*z}if(ze.uGrasp.value.set(this.sword?1:.085+u*.51+ge*.52,i==="heal"?ve*.8:i==="heavy"||i==="finish"?.12+.88*X:.04+u*.56+M*.28+ge*.57),ze.uSeal.value=0,ze.uPresent.value.set(0,0),ze.uSteel.value=this.steel,ze.uStrike.value=E(this.hit),ze.uFade.value=E(this.opacity),r){const ke=(1-u)*(1-M)*(1-X)*(1-ge);ze.uGrasp.value.x=U(ze.uGrasp.value.x,1,j(.22,.332,this.carry.progress)),this.sword||(ze.uGrasp.value.x+=(.126+.021*k(2.39*s-.29))*ke),ze.uGrasp.value.y+=(.124+.017*k(2.27*s+.66))*ke,this.movement.repose.expression(this)}i==="work"&&B4(this),r&&L>.96&&this.seated(),this.finishPose(e,t,!0)}finishPose(e,t=!1,s=!1){!t&&this.drape&&(this.drape.solve(this,e),s&&this.drape.clearHands(this,e));const o=this.b;if(this.role==="guide"){const i=this.animTime,n=Sc.copy(o.neck.quaternion).multiply(o.head.quaternion),r=E(this.turnSpeed,-3,3);o.knot.rotation.set(-.032-.025*k(2.01*i)-.193*this.walk,.034*k(1.77*i)-r*.031,.022*k(i*2.29)+r*.019),o.knot.quaternion.premultiply(n.invert().slerp(Pn.identity(),.16)),o.knotEnd.rotation.set(.077+.043*k(i*2.31-.78),.068*k(1.81*i)-.034*r,.044*k(2.1*i-.671)+.023*r)}this.kit?.move(this,e),this.fitSleeves()}fitSleeves(){const e=this.b;for(const t of h0){const s=e[`upper${t}`],o=e[`cap${t}`];Oo.copy(e[`fore${t}`].position).normalize().applyQuaternion(s.quaternion),Oo.x+=gt(t)*.122*j(.73,.967,Oo.y),e[`sleeve${t}`].quaternion.setFromUnitVectors($n,Oo.normalize()),Oo.y-=.35,Pn.setFromUnitVectors($n,Oo.normalize()),o.quaternion.identity().slerp(Pn,.45)}}}class Gf{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;orbit=0;get heading(){return this.yaw+this.orbit}right=y();lastOrigin=y();lastAxis=y();originSpeed=y();turnSpeed=y();scratch=y();probe=y();bearing=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0,this.orbit=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,o=t?0:e.lookY*this.sensitivity;this.yaw=Ge(this.yaw+s*.00257),this.pitch=E(this.pitch-o*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=E(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=ee(1,this.shake+e)}clearance(e,t){const{collision:s,focus:o,away:i,dist:n,probe:r,bearing:c,originSpeed:l,turnSpeed:h,scratch:f}=this,d=s.cameraDistance(o,i,n),p=e||this.photo||t>.18||t<=0||this.lastOrigin.distanceToSquared(o)>3.24;if(p)l.set(0,0,0),h.set(0,0,0);else{const v=1-Math.exp(-t*31);l.lerp(f.subVectors(o,this.lastOrigin).multiplyScalar(1/t),v).clampLength(0,9.5),h.lerp(f.subVectors(i,this.lastAxis).multiplyScalar(1/t),v).clampLength(0,4)}if(this.lastOrigin.copy(o),this.lastAxis.copy(i),p)return e?d:ee(d,he(this.actual,d,10,t));let u=d;const m=f.copy(l).addScaledVector(h,n).length();if(m>.059){const v=ee(.286,1.46/m);for(let b=1;b<=3;b++){const x=v*b/3;r.copy(o).addScaledVector(l,x),c.copy(i).addScaledVector(h,x).normalize();const w=s.cameraDistance(r,c,n);if(w<u){const z=(b===1?.993:b===2?.793:.317)*j(.041,.43,m);u=ee(u,U(n,w,z))}}}const g=E(this.r.cam.aspect*.132,.154,.326);for(const v of[-1,1]){c.copy(i).addScaledVector(this.right,v*g/O(.6,n)).normalize();const b=s.cameraDistance(o,c,n);b<u&&(u=ee(u,U(n,b,.821)))}return ee(d,he(this.actual,u,u<this.actual?17.6:9.42,t))}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,n=this.pending;this.pending=!1;const r=o.armed||!!t,c=o.speed,l=E((1.3-i.aspect)/.71),h=this.time+=e,f=j(3.1,6.2,c);let d=this.range+(this.photo?0:(r?.89:0)+f*.53+l*.74),p=this.shift*(this.photo?1:r?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const F=t.x-s.x,P=t.z-s.z,L=ae(F,P),C=1-j(2.15,7.3,L);this.yaw=Ys(this.yaw,Ne(F,-P),10,e),this.orbit=he(this.orbit,-(.17+.462*C)*(1-.73*l),7.65,e),this.pitch=he(this.pitch,E(Ne(t.y-s.y-1.7,L+d),-.53,.212),7.4,e),d+=.18-.394*C,p=(.606+.095*C)*(1-.61*l)}else this.orbit&&(this.yaw=Ge(this.heading),this.orbit=0);this.offset=n?p:he(this.offset,p,5.7,e),this.dist=n?d:he(this.dist,d,7.4,e);const u=k(this.heading),m=T(this.heading),g=k(this.pitch),v=T(this.pitch);this.right.set(m,0,u),this.away.set(-u*v,-g,m*v);const b=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,x=s.y+b+(o.airborne?-.09:0)+.009*o.walk*k(o.step*B*2);(n||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,x,s.z),this.pivot.x=he(this.pivot.x,s.x,19,e),this.pivot.z=he(this.pivot.z,s.z,19,e),this.pivot.y=he(this.pivot.y,x,o.airborne?13:11,e);const w=this.offset<0?this.right.clone().negate():this.right,z=this.collision.cameraDistance(this.pivot,w,W(this.offset));this.focus.copy(this.pivot).addScaledVector(w,z),this.actual=this.clearance(n,e);const S=j(.39,1.81,this.actual);S<1&&(this.focus.lerp(this.pivot,1-S),this.actual=ee(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const M=this.shake*this.shakeScale;i.position.x+=.037*M*T(h*117.6),i.position.y+=.046*M*k(h*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*M*k(h*73)),this.speedFov=he(this.speedFov,this.photo?0:f*4.3+Number(r)*2,4,e);const q=E(this.fov+this.speedFov+l*7,22,87);W(i.fov-q)>.02&&(i.fov=q,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:j(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(j7.set(-.22,.93,.31))}}const j7=y(),q7={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},I3={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class T7{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=q7[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=E(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(this.gamepad=!1,!o&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,n=s.clientY-o.y;W(i)+W(n)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=n*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(W(s.movementX)+W(s.movementY)>1&&(this.gamepad=!1),W(s.movementX)<360&&(this.lookX+=s.movementX),W(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=n=>{if(s!==n.pointerId)return;const r=e.getBoundingClientRect(),c=r.width*.39,l=(n.clientX-r.x-r.width*.5)/c,h=(n.clientY-r.y-r.height*.5)/c,f=ae(l,h);this.gamepad=!1,this.joyRun=f>(this.joyRun?1.01:1.145),this.joyX=l/O(1,f),this.joyY=-h/O(1,f),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",n=>{!this.live||s!==-1||(n.preventDefault(),s=n.pointerId,e.setPointerCapture(s),o(n))}),e.addEventListener("pointermove",o);const i=n=>{s===n.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.orbitX=this.orbitY=0,this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;orbitX=0;orbitY=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=I3[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const o=O(W(e),W(t));if(o<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||o<.55)return;const i=W(e)>W(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(i!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===i?.121:.39,this.axisKey=i,this.gamepad=!0,this.onMenuKey(i))}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.(),n=i?.[this.padIndex]??i?.find(c=>c?.connected);if(this.padLook=this.orbitX=this.orbitY=0,n){this.padIndex>=0&&n.index!==this.padIndex&&this.detach(),this.padIndex=n.index;const[c=0,l=0,h=0,f=0]=n.axes,d=ae(c,l),p=ae(h,f),u=E((d-this.deadzone)/(.982-this.deadzone)),m=E((p-this.deadzone)/(.978-this.deadzone)),g=u/O(d,.001),v=m*(.39+.61*m)/O(p,.001);this.live?((u>.033||m>.018)&&(this.gamepad=!0),this.waitNeutral=d>.47,this.axisKey=void 0,s+=c*g,o-=l*g,this.padLook=h*v,this.lookX+=this.padLook*e*1068,this.lookY+=f*v*e*851):(this.menuStick(c,l,e),this.orbitX=h*v,this.orbitY=f*v);for(const[b,x]of Object.entries(I3)){const w=+b,z=n.buttons[w],S=z?.pressed||(w===6||w===7)&&z?.value>(this.padPressed.has(w)?.21:.47);S&&!this.padPressed.has(w)?(this.gamepad=!0,this.padPressed.add(w),this.live?this.put("pad"+b,x):this.onMenuKey(w===0?"confirm":w===1?"cancel":w===4?"prev":w===5?"next":w===12?"up":w===13?"down":w===14?"left":w===15?"right":x)):!S&&this.padPressed.has(w)&&(this.padPressed.delete(w),this.lift("pad"+b))}}else this.padIndex>=0&&this.detach();const r=O(1,ae(s,o));this.moveX=s/r,this.moveZ=o/r}}const F7={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},A7=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class P7{constructor(e,t,s){this.r=e,this.w=t,this.e=s,this.billet=l5(e,t.surface);function o(i,n,r=[],c=0){const l=new Aa(e,t.surface,n,i.name);l.model.visible=!1,l.pos.set(i.x,t.land.support(i.x,i.z),i.z),l.yaw=i.yaw,l.floor=t.land.sole;const h={a:l,q:i,route:r,next:1,wait:c*.81,phase:0,working:!1};return n==="smith"&&(h.hammer=h5(l),l.workWeight=1),n==="vendor"&&r.length&&(l.mat.uniforms.uIndex.value=2),h}for(const i of S0){if(i.kind!=="person")continue;const n=o(i,F7[i.id]);this.cast.set(i.id,n),this.all.push(n)}for(const[i,[n,r,c]]of A7.entries()){const[l,h]=c[0];this.all.push(o({id:"passer"+i,kind:"person",name:r,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},n,c,i))}}r;w;e;billet;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a:n,q:r,route:c}=i,l=Ce(n.pos,t.pos),h=Ce(n.pos,this.r.cam.position),f=Fa(s,r)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(n.model.visible=f,!f)continue;n.opacity=1-j(47,57,h);const d=o===r.id;if(d&&r.id==="guide"&&s.chapter===4)continue;const p=Ne(t.pos.x-n.pos.x,n.pos.z-t.pos.z),u=r.id==="father",m=l<(u?i.working?3.11:3.56:2.87)||d;let g=0,v=m?p:r.yaw;if(u){if(d&&s.chapter===2)continue;const b=this.time/1.616%1;i.working=!m,n.workWeight=he(n.workWeight,!m&&W(Ge(n.yaw-.205))<.21?1:0,14,e),m?n.action("work",i.phase):(n.action("work",b),i.phase<Ii&&b>=Ii&&n.workWeight>.99&&(n.action("work",Ii),this.e.cue("forge",C0.clone(),.87,n)),v=.205),m||(i.phase=b)}else if(c.length){const b=c[i.next];i.wait-=e;const x=b[0]-n.pos.x,w=b[1]-n.pos.z,z=Ne(x,-w);if(m||(v=z),!m&&i.wait<0&&W(Ge(z-n.yaw))<.68){const S=n.pos.clone();this.w.land.move(n.pos,k(z)*e*1.23,-T(z)*e*1.23,.269),ae(x,w)<.32||Ce(S,n.pos)<.001&&e>.002?(i.next=(i.next+1)%c.length,i.wait=i.next===1?3.87:.56):g=1.23}}else!d&&r.id==="aunt"?n.action("bow",.27+.114*k(this.time*1.45)):n.action("idle",0);n.yaw=Ys(n.yaw,v,d?6.72:3.81,e),n.look=m?E(-Ge(p-n.yaw),-.71,.71):.32*k(this.time*.83+r.x),n.tilt=m?E((t.pos.y-n.pos.y)*.23,-.16,.17):0,n.speed=he(n.speed,g,11,e),n.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=Ce(t.pos,s);if(o<.61&&W(s.y-t.pos.y)<1.2){const i=Ne(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,k(i)*(.613-o),T(i)*(.613-o),.349,e.airborne)}}}}function Mt(a,e,t,s,o,i,n,r,c,l=.009,h=0){const f=o*.5,d=i*.5,p=n*.5,u=a.frame(e,t,s,h),m=ee(l,ee(f,d,p)*.694);function g(M,q,F,P){return[y(M,q-P,F),y(M,-q+P,F),y(M,-q,F-P),y(M,-q,-F+P),y(M,-q+P,-F),y(M,q-P,-F),y(M,q,-F+P),y(M,q,F-P)]}const v=g(-f+m,d,p,m),b=g(f-m,d,p,m),x=u.shape(r),w=(M,q)=>{const F=g(M,d-m,p-m,m*.46),P=u.push(x,M,0,0,.129,.332,c,.713);for(let L=0;L<8;L++){const C=F[L];u.push(x,M,C.y,C.z,.129+C.y,.332+C.z,c,.79)}for(let L=0;L<8;L++){const C=(L+1)%8,R=P+1+L,V=P+1+C;q<0?x.idx.push(P,V,R):x.idx.push(P,R,V)}return F},z=[w(-f,-1),v,b,w(f,1)];let S=.13;for(let M=0;M<8;M++){const q=(M+1)%8,F=S+v[M].distanceTo(v[q]);for(let P=0;P<3;P++){const L=z[P],C=z[P+1],R=(M%2?1.157:1)*(M===2?.694:1)*(P===1?1:.931),V=x.start;for(const H of[L[M],L[q],C[q],C[M]])u.push(x,H.x,H.y,H.z,H===L[M]||H===C[M]?S:F,H.x+f,c,R);x.quad(V,V+1,V+2,V+3)}S=F}}const L7=11906708,zo=11306831,mo=15256451,C7=5530202;function D7(a){a.loft([[-.52,.342],[.043,.323],[.093,.307],[.102,.27],[.144,.27],[.181,.193],[.258,.177],[.623,.146],[.691,.199],[.747,.248],[.781,.253]],"wellstone",L7,8,(t,s,o)=>o===6?.71:o===7?.696:.897);for(const[t,s]of[[.149,.259],[.237,.188],[.687,.198],[.788,.262],[.853,.313]])a.ring(0,t,0,s,s,.016,"patina",zo,8,6);a.loft([[.759,.228],[.836,.306],[.869,.303],[.882,.263],[.843,.157],[.832,.043]],"patina",zo,16),a.cyl(0,.859,0,.197,.038,"slab",C7,18);const e=oe(8827);a.loft([[.867,.089],[.95,.128],[1.126,.101],[1.248,.026],[1.297,.001]],"geode",6528920,9);for(let t=0;t<8;t++){const s=a.frame(0,.871,0,t*A/4);s.patch("patina",J(zo,1+e()*.47),4,9,(r,c,l)=>{const h=r-.5,f=k(c*A);l.set(h*(.069+.138*f),.284*c-.033*f+.071*h*h*f,.127+.163*f-.013*c+.013*k(2*A*r))}),s.tube([y(0,.01,.139),y(0,.061,.238),y(0,.112,.292),y(0,.18,.239),y(0,.281,.114)],[.012,.011,.009,.009,.002],"glint",mo,4);const o=s.frame(0,.012,.066,Q(.2+.383*e(),0,.159*e())),i=.168+.13*e();o.loft([[0,.048],[.72*i,.043],[i,.002]],"geode",6719348,5);const n=s.frame(0,-.413,.148,Q(-.083,A/8,0));n.box(0,0,.014,.051,.286,.016,"patina",9075018);for(const r of[-1,1])n.box(0,.117*r,.021,.048,.048,.011,"glint",zo,Q(0,0,.785))}}function R7(a,e){const t=oe(33),s=e?1.623:1.139;a.loft([[-.638,s*.997],[.021,s*.993],[.046,s*.972],[.053,s*.941]],"wellstone",9869193,72),a.cyl(0,.029,0,s*.956,.044,"granite",7041129,72);for(const o of[.371,.63,.898,.953]){const i=s*o;a.ring(0,.059,0,i,i,.016,"patina",zo,80,5),a.ring(0,.061,0,i-.019,i-.019,.004,"glint",mo,80,4)}for(let o=0;o<16;o++){const i=o*A/8,n=a.frame(0,.061,0,i),r=J(8425093,.628+.589*t()),c=n.frame(0,0,0,A/16);for(const[l,h]of[[.39,.604],[.646,.879]])c.patch("flagstone",r,6,2,(f,d,p)=>{const u=(f-.5)*(A/8-.013),m=(l+(h-l)*d)*s;p.set(m*k(u),-.008+.004*k(A*d),m*T(u))},.241,.229);if(o%2)n.box(0,.002,s*.634,.011,.013,.504*s,"patina",9930851),n.box(0,.006,s*.791,.045,.016,.045,"glint",zo,.785);else{for(let l=0;l<3;l++){const h=(.697+l*.073)*s;if(o/2&1<<l)Mt(n,0,.003,h,s*.251,.017,.032,"patina",mo,.005);else for(const f of[-.078,.078])Mt(n,f*s,.003,h,s*.106,.017,.032,"patina",mo,.004)}n.box(0,.006,s*.497,.125,.016,.125,"glint",zo,.785),n.box(0,.016,s*.497,.106,.011,.106,"patina",6849137,.785),n.box(0,.023,s*.497,.059,.009,.059,"glint",mo,.785),n.ball(0,.026,s*.497,.021,.011,.021,"ceramic",6797210,7);for(const l of[-1,1]){const f=Array.from({length:20},(d,p)=>{const u=p/19,m=u*A*1.79,g=(1-.757*u)*.083;return y(l*(.172+s*g*-T(m)),.008,s*(.475+g*k(m)))});n.tube(f,.007,"patina",mo,4)}}for(let l=0;l<5;l++){const h=n.frame(0,.001,0,l*A/40),f=l?.026:.049;h.box(0,0,.922*s,.012,.009,f,"glint",l?zo:mo)}}a.cyl(0,.059,0,s*.355,.044,"slab",6057065,53),a.ring(0,.081,0,s*.317,s*.317,.012,"glint",k0,63,5);for(let o=0;o<16;o++)a.frame(0,.082,0,o*A/8).patch(o%2?"patina":"glint",o%2?11502153:14069095,4,9,(n,r,c)=>{const l=n-.5,h=k(r*A);c.set(l*s*.12*h,.011+.017*h*(1+.53*T(2*A*l))-o%2*.012,s*(.028+(o%2?.225:.286)*r))},.175,.32);if(a.ring(0,.107,0,.098,.098,.009,"patina",mo,32,7),a.ball(0,.107,0,.091,.035,.091,"light",9224866,17),e)for(const o of[-1,1])D7(a.frame(o*1.254,0,-1.11,0,1))}function V7(a,e){const t=e?1.62:1.14,s=6998717;for(let o=0;o<8;o++){const i=a.frame(0,0,0,o*A/4);for(const n of[0,1]){const r=t*(n?.611:.369);i.patch("light",s,1,28,(c,l,h)=>{const f=l*A*.223+n*.31,d=r+.006*2*(c-.5)*k(l*A);h.set(d*k(f),.005*k(l*A)+.013*n,d*T(f))},1,1,(c,l)=>.463+.632*k(A*l))}i.ball(0,.004,t*.368,.012,.009,.012,"bright",11007704,6),i.box(0,.009,t*.611,.027,.006,.027,"light",9828049,.785)}}const n0=13145433,fr=15120773,Os=5592407,Of=4205601,Ln=(a,e,t,s,o=.009)=>{a.ball(e,t,s,o,o,o*.617,"glint",n0,6)};function Qn(a,e,t,s,o){const i=a.frame(e,t,s,Q(A/2,0,0));i.cyl(0,0,0,o,o*.175,"patina",n0,16),i.ring(0,.104*o,0,o*.923,o*.923,o*.064,"glint",fr,24,5),i.cyl(0,.128*o,0,.712*o,.124*o,"dark",Of,16);for(let n=0;n<8;n++)i.frame(0,o*.19,0,n*B/8).patch("glint",fr,4,6,(r,c,l)=>{l.set(o*(r-.5)*.388*k(c*A),o*(.171*k(c*A)*k(r*A)),o*(.166+.527*c))});i.ball(0,o*.179,0,o*.237,o*.153,o*.237,"patina",13935460,7)}function E7(a){for(const t of[-1,1])Qn(a,.119*t,.321,.025,.047),a.rod(y(.119*t,.321,.026),y(.119*t,.321,.087),.014,.011,"steel",Os,8),a.ball(.119*t,.321,.085,.02,.019,.014,"glint",n0,7);const e=Array.from({length:21},(t,s)=>{const o=s*A/20;return y(.119*T(o),.321-.117*k(o),.066+.026*k(o))});a.tube(e,.012,"steel",Os,8),a.tube(e.slice(6,15),.016,"patina",n0,9)}function U7(a,e,t){const i=k(a.yaw),n=T(a.yaw),r=(g,v)=>e.sole(a.x+n*g+i*v,a.z-i*g+n*v),c=r(0,0),l=.5*(r(.42,0)-r(-.42,0)),h=.5*(r(0,.39)-r(0,-.39)),f=y(-l/.42,1,-h/.39).normalize(),d=ee(1,.164/O(.001,Ze(f.x**2+f.z**2)));f.x*=d,f.z*=d,f.normalize();const p=Q(0,a.yaw).multiply(Q(Math.atan2(f.z,f.y),0,-Math.asin(f.x))),u=[];let m=c;for(const g of[-.427,.427])for(const v of[-.234,.234]){const b=y(g,0,v).applyQuaternion(p),x=e.sole(a.x+b.x,a.z+b.z)-b.y;m=O(m,ee(c+.217,x)),u.push({i:g,j:v,ground:x})}for(const{i:g,j:v,ground:b}of u){const x=O(.044,m-b+.053);Mt(t,g,.034-x*.5,v,.107,.093+x,.096,"aged",6898996,.011),Mt(t,g,.026,v,.119,.036,.11,"steel",Os,.006)}return e.box(a.x,a.z,m-.173,.984,.576,.909,a.yaw),{tilt:p,y:m+.015}}function B7(a,e,t){const s=t==="riverBox",o=t==="valleyBox",i=oe(848*t.charCodeAt(0)+t.length),n=s?6455676:o?12283977:12486756,r=s?"patina":"aged",c=s?8163708:fr;Mt(a,0,.073,0,.954,.082,.553,"dark",Of,.009),a.box(0,.132,0,.916,.056,.499,"linen",o?8401440:5578785);for(let u=0;u<5;u++)a.frame(0,.167+u*.018,0).patch("linen",u%2?7545373:8792089,8,8,(g,v,b)=>{b.set((g-.5)*.904,.023*k(12*g+7*v+u)+.012*T(23*v+g),.492*(v-.5))});for(const u of[-1,1]){const m=a.frame(0,0,.27*u,u>0?0:A);for(let v=0;v<4;v++)Mt(m,0,.126+v*.094,0,.962,.098,.048,r,J(n,.761+.327*i()),.005);Mt(m,0,.069,.017,1.018,.059,.048,"steel",Os,.007),Mt(m,0,.107,.031,.943,.015,.026,"patina",n0,.003),Mt(m,0,.458,.02,1.013,.067,.048,"patina",n0,.007);for(const v of[-1,1]){for(const b of[.429,.479])m.box(.226*v,b,.048,.452,.005,.006,"glint",c);for(const b of[.162,.327])Ln(m,b*v,.456,.044);Mt(m,.409*v,.274,.037,.063,.419,.028,"steel",Os,.004);for(const b of[.094,.274,.46])Qn(m,.409*v,b,.055,b===.274?.022:.029);for(const b of[.11,.213,.334,.421])Ln(m,.469*v,b,.039,.008);for(const b of[.119,.39])Mt(m,.354*v,b,.039,.088,.032,.013,"patina",n0,.006),Ln(m,.318*v,b,.048)}const g=a.frame(.482*u,0,0,u*A/2);for(let v=0;v<4;v++)Mt(g,0,.122+.094*v,-.018,.521,.1,.056,r,J(n,.86+.358*i()),.006);for(const v of[-.241,.241])Mt(g,v,.279,.008,.056,.406,.019,"steel",Os,.004);for(const v of[.08,.458])Mt(g,0,v,.009,.61,.056,.033,"patina",n0,.005);E7(g),a.rod(y(u*.219,.505,-.302),y(u*.372,.505,-.302),.02,.02,"steel",Os,11),Mt(a,u*.296,.41,-.31,.105,.169,.018,"patina",n0,.004),Ln(a,u*.296,.385,-.326),e.rod(y(u*.241,0,0),y(u*.35,0,0),.026,.026,"patina",c,13)}const l=a.frame(0,.358,.313);Mt(l,0,0,0,.143,.159,.015,"patina",n0,.006),Qn(l,0,0,.013,.083),l.rod(y(0,0,.024),y(0,0,.066),.027,.022,"steel",Os,8),l.ring(0,-.037,.063,.034,.037,.006,"patina",fr,19,5);for(const u of[-.16,.16]){Qn(a,u,.264,.302,.058);for(let m=-2;m<=2;m++)a.frame(u+Math.sign(u)*(.136-.006*m*m),.266+.043*m,.298).box(0,0,0,.019,.019,.008,"glint",n0,Q(0,0,.785))}const h=e.frame(0,0,.302),f=.873,d=.399,p=.072-d*T(f);for(let u=-4;u<=4;u++){const m=f*2*u/9,g=h.frame(0,p+d*T(m),d*k(m),Q(m,0,0));Mt(g,0,0,0,.989,.053,.0791,r,J(n,.879+.31*i()),.003);for(const v of[-1,1])g.box(.409*v,.032,0,.065,.019,.082,"steel",Os),g.box(.484*v,.031,0,.032,.016,.081,"patina",n0),g.box(.381*v,.042,0,.005,.006,.081,"glint",c),u%2===0&&g.ball(.41*v,.043,0,.011,.007,.011,"glint",c,6)}for(const u of[-1,1]){const m=h.frame(.488*u,0,0,u*A/2);m.patch(r,n,14,1,(v,b,x)=>{const w=(2*v-1)*f;x.set(d*k(w),b*(p+d*T(w)),0)},.631,.135),Mt(m,0,.048,0,.628,.067,.039,"patina",n0,.006);for(const v of[-.274,-.106,.106,.274])Ln(m,v,.046,.022);const g=h.frame(0,.041,.297*u,u>0?0:A);Mt(g,0,0,0,1.014,.073,.043,"patina",n0,.005);for(const v of[-1,1]){g.box(0,.026*v,.023,.993,.006,.007,"glint",c);for(let b=1;b<=9;b++)g.box(v*b*.052,0,.022,.021,.021,.005,"glint",c,Q(0,0,.785))}}Mt(h,0,.021,.332,.074,.148,.013,"patina",n0,.004),h.rod(y(-.062,.055,.339),y(.062,.055,.339),.014,.014,"glint",c,9),Qn(h,0,.006,.344,.036)}function Ll(a,e,t,s,o,i){const n=i?"cinder":"copper",r=a.shape(n),c=6+fe(e()*6),l=e()*B,h=e()*.39-.21,f=e()*.61-.239,d=J(i?9667207:e()<.365?14866905:13748134,.694+.412*e()),p=[[],[],[],[],[]];for(let g=0;g<c;g++){const v=B*(g+e()*.571)/c+l,b=.768+e()*.397,x=k(v)*t*b,w=T(v)*s*b,z=.887+h*T(v)+.096*e(),S=e()*.163-.082,M=f*t,q=.598+e()*.219,F=(P,L,C,R)=>p[P].push(y(x*L+M*C,o*C,w*(L+R)-.107*o*C));F(0,.661,-.679,S),F(1,.987,-.021+S,S),F(2,.938+S,z*(.664+S),-.014),F(3,q,z*.946,S),F(4,q-.14+S,z+.014,.016)}const u=y(t*f,o,-.098*o),m=(g,v)=>a.push(r,g.x,g.y,g.z,g.x,g.y,d,v);for(let g=0;g<c;g++){const v=(g+1)%c;for(let b=0;b<4;b++){const x=[.396,.592,.871,1.019,1.139],w=.773+.31*e(),z=m(p[b][g],x[b]*w);m(p[b][v],x[b]*w),m(p[b+1][v],x[b+1]*w),m(p[b+1][g],x[b+1]*w),r.quad(z,z+1,z+2,z+3)}r.idx.push(m(p[4][g],.978),m(p[4][v],1.087),m(u,1.08))}}function Wf(a,e,t){const s=t?.871:1,o=B*e(),i=t?.197:.289+.056*e();Ll(a.frame(0,-.027,0,Q(.079,o,.071)),e,.281*s,.207,i,t);for(let n=0;n<29;n++){const r=n/29,c=n*2.39996+e()*.291,l=(.119+.242*r+.042*e())*s,h=e()*B,f=(n<6?.106+.083*e():n<13?.054+.043*e():.014+.047*e())*s,d=a.frame(l*k(c),-.162*f,l*T(c),Q(.034+.173*e(),h,.49*e()-.24));Ll(d,e,f,(.464+.481*e())*f,(n<5?.844+e():.311+.664*e())*f,t)}}function G7(a,e){Wf(a,oe(e*434+1431),!1)}function Y3(a,e){for(let t=0;t<8;t++){const s=a.frame(0,0,0,t*B/8+.391*e()),o=[];for(let i=0;i<=7;i++){const n=i/7;o.push(y(.121*k(6*n+t)*n+.327*(e()-.5)*n,.219*(1-n)-.081*n+.056*k(11*n+t),.481*n))}s.tube(o,[.092,.068,.059,.039,.029,.021,.011,.002],"cinder",9930630,6)}}function O7(a,e){for(let t=0;t<4;t++){const s=2.39*t,o=k(s)*.133,i=T(s)*.118,n=a.frame(o,.011,i,Q(.25*e(),s,.381*(e()-.5))),r=.054+.023*e(),c=t===0?.726:.281+.268*e(),l=[0,.07,.32,.35,.385,.441,.88,1,1,.901,.68],h=[1.12,1,.938,1.036,1.057,.994,.91,.926,.786,.778,.731],f=Array.from({length:23},()=>.211*e()-.091);n.patch("cinder",12171417,f.length,l.length-1,(d,p,u)=>{const m=Math.round(p*(l.length-1)),g=d*B,v=r*h[m],b=f[Math.round(d*f.length)%f.length]+.113*k(g+.47);u.set(v*k(g),c*l[m]+(m===7||m===8?b:m===6||m===9?b*.814:0),v*T(g))},1,1,(d,p)=>p>.805?.461:.956),n.cyl(0,c*.686,0,r*.8,.021,"coal",1645849,17),n.ring(0,c*.351,0,r*1.052,r*1.052,.004,"bark",6840895,21,4),t!==1&&n.frame(0,c*.35,r*.956).tube([y(),y(.038,.056,.04),y(.028,.127,.128),y(.037,.186,.167)],[.014,.011,.007,.001],"cinder",11110270,5)}}function W7(a,e){const t=y(-.073,.319,.056),s=y(.071,.501,-.067);a.tube([y(0,-.047,0),y(.051,.172,.014),t,y(.008,.437,.022),s,y(.231,.549,-.134),y(.276,.609,-.165)],[.133,.112,.091,.073,.064,.048,.031],"cinder",14727323,11);for(const[o,i]of[[t,-1],[s,1]]){const n=y(o.x+.164*i,o.y+.161,o.z+.113),r=y(n.x+.229*i,n.y+.095,n.z+.029);a.tube([o,n,y(n.x+.15*i,n.y+.031,n.z),r],[.04,.031,.018,.006],"cinder",12034187,6);for(let c=0;c<4;c++){const l=n.clone().lerp(r,e()),h=y(l.x+.128*i*e(),l.y+.06+e()*.189,l.z+.186*e()-.11);a.rod(l,h,.009,.003,"cinder",12097668,5,!1);const f=a.frame(h.x,h.y,h.z,Q(-.71,6.1*e(),e()*.83));for(let d=0;d<5;d++)f.frame(0,0,0,B*d/5).patch("linen",J(d%3?14697797:15041144,.754+.54*e()),4,6,(p,u,m)=>{m.set((p-.5)*.025*k(u*2.69),.016*u*u+.006*k(A*p),.026*u)})}}}function H7(a,e){const t=oe(e.charCodeAt(0)*781+97);if(Wf(a,t,!0),e==="bamboo")O7(a,t);else if(e==="petal")W7(a,t),Y3(a,t);else{for(let s=0;s<8;s++){const o=2.4*s,i=a.frame(.124*k(o),.019,.119*T(o),Q(.131+.311*t(),o,.28*(t()-.5))),n=.061+.054*t();Ll(i,t,n,.067,s===0?.653:.53*t()+.092,!0)}Y3(a,t)}}function N7(a,e,t,s){for(let i=0;i<6;i++){const n=i<3,r=i*B/3+(n?0:A/3),c=a.frame(0,n?-.048*t:0,0,Q((s-1)*1.48,r,(e()-.5)*.307)),l=.128+e()*.348,h=(n?.308:.397)*(.847+.313*e()),f=J(n?15597553:16449516,.763+.29*e());c.patch("petal",f,8,11,(u,m,g)=>{const v=2*u-1,b=(.072+k(A*m)**.811)*h,x=.142*v*v*k(m*A)+.017*m*T(7*v+.91),w=l*m+.197*k(A*m)-.047*m**5;g.set(t*(v*b+.056*m*m),t*(w+x),t*m*(n?1.053:.897))},1,1,(u,m)=>(.419+.641*m**.59)*(.934+.078*T(u*A*8))),a.frame(0,-.139*t,0,Q(0,r,0)).patch("leaf",9351748,3,5,(u,m,g)=>{g.set((u-.5)*.271*t*k(A*m),t*(.171*k(A*m)+m*.199),t*.442*m)});const p=y(k(r)*t*.213,t*(.268+.16*e()),T(r)*t*.213);a.rod(y(0,0,0),p,t*.021,t*.008,"stem",16772767,4,!1),a.ball(p.x,p.y,p.z,t*.051,t*.088,t*.052,"pollen",16755212,6,Q(.997,r,0))}a.loft([[-.092*t,.072*t],[.01*t,.124*t],[.163*t,.112*t],[.291*t,.064*t],[.416*t,.028*t]],"stem",11717192,8),a.ball(0,.417*t,0,t*.048,t*.067,t*.048,"pollen",16768076,6)}function $7(a){const e=new Ie(6),t=oe(a);for(let o=0;o<29;o++){const i=e.frame(0,-.024,0,2.39996*o+t()*.594),n=o/28,r=.093+.128*t(),c=.073+(.213+.135*t())*n,l=.141+(.163+.151*t())*(1-n),h=.052+.046*t(),f=1.73*t()-.773,d=t()-.5,p=o%5?4621132:n>.51?7906882:4551475;i.patch("leaf",J(p,.78+.537*t()),6,12,(u,m,g)=>{const v=2*u-1,b=(.043+k(m*A)**.574)*h,x=f*m+.18*k(5.7*m+d),w=b*(.249*W(v)+.059*k(4.6*v+6*m)),z=r*(.84+.48*n);g.set(v*b*.5*T(x)+d*l*m*m*.65,m*c+z*k(m*2.828)-.069*m**6+v*b*k(x)*.5+w,l*m*(.189+.811*m)+.044*m*(1-m))},1,1,(u,m)=>(.291+.839*m**.61)*(1.017+.093*T(14*u)+.17*W(2*u-1)))}for(let o=0;o<5;o++){const i=o*2.39+.47*t(),n=o===0?.601:.392+t()*.136,r=o===0?.032:.099+.071*t(),c=y(r*k(i),n,r*T(i)),l=c.clone().multiplyScalar(.747);l.x+=.034*T(i),l.z-=.014*k(i);const h=c.clone().lerp(l,.355);h.y+=.028,e.tube([y(0,-.067,0),l.clone().multiplyScalar(.43),l,h,c],[.009,.007,.0058,.005,.004],"stem",10336341,7);const f=e.frame(c.x,c.y,c.z,Q(.089+.413*t(),i,.289*t()-.13));if(o<=2)N7(f,t,o===0?.104:.059+.016*t(),o===0?1:.862);else{f.loft([[-.018,.004],[-.003,.017],[.015,.019],[.053,.011],[.064,.001]],"petal",15004867,9,(d,p,u)=>.491+.472*E(.373*u)+.091*T(3*p));for(let d=0;d<4;d++)f.frame(0,-.012,0,d*A*.5).patch("leaf",8758840,4,7,(p,u,m)=>{m.set((p-.5)*.018*k(u*A),.041*u,.008+.014*k(u*1.869))})}}const s=wr(e);return s.boundingSphere.radius+=.209,s}function Q7(a){const e=gi(a),t=[8693,31186,9073,606].map($7),s=y(0,1),o=new mt(.999,1.018,.933);return(i,n)=>{const{x:r,z:c}=i.position,l=new Te().setFromUnitVectors(s,di(r,c).lerp(s,.649).normalize());i.quaternion.premultiply(l);const h=new Fs(t[n%t.length],e,1);h.name="青心草 · 花葶与根叶",h.setColorAt(0,o),h.layers.enable(6),i.add(h)}}const I7=7528399;function _3(a,e){if(e==="circle"||e==="eye")return V7(a,e==="eye");const t=e==="soul",s=t?16759872:I7,o=t?.31:.73;a.ring(0,0,0,o,o,.009,"bright",s,58,4),a.ring(0,.021,0,o*.962,o*.962,.004,"bright",s,58,4);for(let i=0;i<8;i++){const n=a.frame(0,0,0,i*A/4);n.box(0,0,o,.068,.012,.068,"bright",s,.785),n.box(0,-.013,o*.881,.012,.014,o*.14,"bright",s);for(let r=0;r<3;r++)n.box(.071+r*.04,0,o-.014,.01,.012,.045,"bright",s)}for(const i of[-1,1])a.frame(0,0,0,i*A/2).patch("bright",s,1,27,(r,c,l)=>{const h=o*(.87-.69*c),f=B*c;l.set(h*T(f),.034+c*.603+r*.009*k(c*A),h*k(f))},1,.7,(r,c)=>.4+.65*k(c*A))}function Y7(a,e,t){switch(e.kind){case"eye":case"circle":R7(a,e.kind==="eye");break;case"ore":G7(a,t);break;case"seal":H7(a,e.id);break;case"monument":case"tablet":{a.box(0,.122,0,1.78,.358,.92,"granite",11842982),a.box(0,.439,0,1.047,.321,.693,"slab",13026488),a.box(0,1.43,0,.981,1.762,.438,"slab",9013382),a.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),a.box(0,2.4,0,1.37,.26,.645,"granite",11512219),a.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)a.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",k0,Q(0,0,.785));break}case"ember":{a.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),a.box(.092,.216,0,.159,.151,.241,"metal",X0,.25),a.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class _7{constructor(e,t,s){this.r=e,this.world=t;const o=Q7(e);this.river=lp(s.model,s.mat);for(const[n,r]of S0.entries()){if(["person","well","rope","forge"].includes(r.kind))continue;const c=r.zone==="under"?t.cave:t.land,l=r.zone==="under"?t.under:t.surface,h=c.floor(r.x,r.z),f=y(r.x,h,r.z),d=new Ie(["chest","seal","ore","monument","tablet","ember"].includes(r.kind)?1:0),p=new Ie,u=r.kind==="chest"?U7(r,c,d):void 0;u?(B7(d,p,r.id),f.y=u.y):Y7(d,r,n);const m=d.finish(e,l,r.name);r.kind==="blade"&&m.add(this.river.root),m.position.copy(f),r.zone==="surface"&&["circle","eye","ore","seal"].includes(r.kind)&&m.quaternion.setFromUnitVectors(y(0,1,0),di(r.x,r.z)),u?m.quaternion.copy(u.tilt):m.rotateY(r.yaw),r.kind==="herb"&&o(m,n);const g={q:r,body:m,pos:f};if(r.kind==="chest"&&(g.lid=p.finish(e,m,"匣盖"),g.lid.position.set(0,.505,-.302)),["circle","eye","blade"].includes(r.kind)){const v=new Ie(0);_3(v,r.kind),g.fx=v.finish(e,m,"灵纹")}this.entries.push(g)}const i=new Ie(0);_3(i,"soul"),i.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=i.finish(e,e.root,"残魂")}r;world;entries=[];souls;river;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const n=i.q,r=n.zone===this.world.zone&&Fa(s,n)&&i.pos.distanceToSquared(o)<(n.kind==="herb"||n.kind==="ore"?1024:5776);i.body.visible=r,r&&(i.lid&&(i.lid.rotation.x=he(i.lid.rotation.x,s.opened.includes(n.id)?-1.834:0,7,t)),n.kind==="blade"&&(this.river.mat.uniforms.uSteel.value=.361+.115*k(e*1.673)),i.fx&&(i.fx.visible=n.kind!=="circle"||s.circles.includes(n.id),n.kind==="blade"&&i.fx.scale.setScalar(.52),i.fx.position.y=(n.kind==="blade"?.596:.113)+.019*(.5+.5*k(e*1.76+n.x)),i.fx.rotation.y=e*.158))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:n}=s.souls;this.souls.position.set(i,this.world.c.support(i,n)+.11+.063*k(e*2.66),n),this.souls.rotation.y=e*.88}}}class Hf{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const X3=y(),Ot=y(),Ds=y(),gs=y(),Wt=y(),ao=y(),ro=y(),P0=new Te,Cn=["hip","body","neck","head","upperL","foreL","handL","upperR","foreR","handR","weapon","thighL","thighR","shinL","shinR","footL","footR"],Dn=new Te,K3=y(0,1,0);class X7{strike="";elapsed=1;release=.31;origin=y();resting=Cn.map(()=>new Te);locked=!1;point=y();clear(){this.elapsed=1,this.pending=0,this.strike="",this.locked=!1}meet(e){this.strike=e,this.pending=0}crossing(e,t,s=0){if(t.tip(0,Ds),t.tip(-1,Wt).sub(Ds).normalize(),s>0){const d=Math.min(.076,s);gs.set(.285,1.163,-.506).applyAxisAngle(K3,-t.yaw).add(t.pos),Ds.lerp(gs,1-Math.exp(-23*d)),gs.set(-.572,.636,-.52).normalize().applyAxisAngle(K3,-t.yaw);const p=Wt.angleTo(gs);P0.setFromUnitVectors(Wt,gs).slerp(Dn,1-Math.min(1,d*24/Math.max(.001,p))),Wt.applyQuaternion(P0)}e.tip(0,Ot);const o=X3.copy(Ot).sub(Ds),i=o.dot(Wt),n=E(i,.244,1.053),r=E(.419+.58*(o.length()-.821),.308,.885),c=Math.max(0,o.lengthSq()-i*i),l=Math.sqrt(Math.max(0,1.087*1.087-c)),h=l>0?E(r,Math.min(n,i-l),Math.max(n,i+l)):n;let f=h;if(this.locked){let d=-100;for(let p=0;p<=18;p++){const u=.209+.827*p/18,m=gs.copy(Wt).multiplyScalar(u).sub(o),g=m.length(),v=m.dot(this.previous)/Math.max(.001,g),b=.47*(u-h)**2+19*Math.max(0,g-1.082)+2*Math.max(0,.26-g);v-b>d&&(d=v-b,f=u)}f=f*.916+h*.084}return ro.copy(Ds).addScaledVector(Wt,f),ao.subVectors(ro,Ot),ao.length()}previous=y();sample=y();pending=0;held=y();orient(e,t,s=1){const{weapon:o}=e.b,i=gs.copy(t);o.parent.worldToLocal(i).sub(o.position),!(i.lengthSq()<1e-8)&&(Wt.set(0,-1,0).applyQuaternion(o.quaternion),P0.setFromUnitVectors(Wt,i.normalize()),s<1&&P0.slerp(Dn,1-s),o.quaternion.premultiply(P0))}limit(e,t,s){e.tip(0,Ot);const o=e.tip(-1,this.sample).sub(Ot).normalize();if(this.locked&&s>0){const i=this.previous.angleTo(o);i>t*s&&(P0.setFromUnitVectors(this.previous,o),P0.slerp(Dn,1-t*s/i),o.copy(this.previous).applyQuaternion(P0),this.orient(e,gs.copy(Ot).add(o)))}}remember(e){Cn.forEach((t,s)=>this.resting[s].copy(e.b[t].quaternion)),this.origin.copy(e.b.hip.position)}update(e,t,s,o,i=s){const n=e.a;if(!e.active||!n.model.visible||!n.sword){this.clear();return}const r=this.strike==="parry",c=!!this.strike||t.guard>.1&&e.aggro&&e.timeToHit<.183&&e.distance<3.811,l=t.sword&&c;if(this.pending>0&&(Cn.forEach((f,d)=>n.b[f].quaternion.copy(this.resting[d])),n.b.hip.position.copy(this.origin),s=i),l){const f=this.strike?0:e.timeToHit;this.crossing(n,t,f);const d=this.strike?1:Math.min(1,s*1.528/(f+s));this.locked?(P0.setFromUnitVectors(this.previous,ao.normalize()),P0.slerp(Dn,1-d),this.orient(n,gs.copy(this.previous).applyQuaternion(P0).add(Ot))):this.orient(n,ro,d)}if(this.limit(n,l?32:28,s),n.carry.progress=1,n.carry.align(n,this.locked?s:0),!this.strike&&this.elapsed<this.release){this.elapsed+=s;const f=1-j(.009,this.release,this.elapsed);n.tip(-1,ao).sub(n.tip(0,Ot)).normalize(),P0.setFromUnitVectors(ao,this.held).slerp(Dn,1-f),ao.applyQuaternion(P0);for(let d=0;d<Cn.length;d++)n.b[Cn[d]].quaternion.slerp(this.resting[d],f);n.b.hip.position.lerp(this.origin,f),this.orient(n,n.tip(0,Ot).add(ao))}if(n.fitSleeves(),this.strike){if(l){this.crossing(n,t),this.orient(n,ro);const f=n.tip(-1,Wt).sub(Ot).angleTo(this.previous);if(this.locked&&i>0&&f>i*35&&this.pending+i<.034){this.limit(n,34,i),this.pending+=i,this.remember(n),this.previous.copy(n.tip(-1,Wt)).sub(n.tip(0,Ot)).normalize();return}this.point.copy(ro);const d=n.tip(-1.11,gs);if(ao.lengthSq()>Ot.distanceToSquared(d)){const p=t.tip(-1.11,this.sample),u=Ds.distanceTo(p)-.004;if(this.point.lerpVectors(Ot,d,.994),Ds.distanceToSquared(this.point)>u*u){const m=X3.subVectors(Ot,Ds),g=m.length(),v=Ot.distanceTo(d)-.017,b=(g*g+u*u-v*v)/(2*g);m.multiplyScalar(1/g),ro.copy(Ds).addScaledVector(m,b),Wt.subVectors(this.point,ro),Wt.addScaledVector(m,-Wt.dot(m)).normalize(),this.point.copy(ro).addScaledVector(Wt,Math.sqrt(Math.max(0,u*u-b*b))),this.orient(n,this.point)}this.orient(t,this.point)}}else this.point.copy(t.pos),this.point.y+=1.213;o.cue(this.strike,this.point.clone()),l&&(this.elapsed=0,this.release=r?.312:.227,this.remember(n),this.held.copy(n.tip(-1,Wt)).sub(n.tip(0,Ot)).normalize()),this.strike="",this.pending=0}this.previous.copy(n.tip(-1,Wt)).sub(n.tip(0,Ot)).normalize(),this.locked=!0}}const Mc=y(),v1=y(),jc=(a,e)=>Ne(e.pos.x-a.p.x,a.p.z-e.pos.z);function ia(a,e){Mc.copy(a.p),Mc.y+=1.247,v1.subVectors(e.pos,a.p),v1.y+=e.elite?.118:0;const t=v1.length();return t<.47||a.c.cameraDistance(Mc,v1.normalize(),t-.22)>=t-.225}class K7{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Ne(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),o=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:o,yaw:o?jc(e,o):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,o=A,i=0){let n=null,r=1/0;for(const c of e.all){if(c===e.lock||!c.active||c.hp<=0||c.spec.zone!==e.zone||W(c.pos.y-e.p.y)>3.4)continue;const l=Ce(e.p,c.pos);if(l>t)continue;const h=Ge(jc(e,c)-s);if(W(h)>o||i&&i*h<.021)continue;const f=i?W(h)*5.2+l*.174:l+W(h)*3.23-(c.aggro?1.56:0);f>=r||!ia(e,c)||(r=f,n=c)}return n}frame(e,t){const{input:s,cam:o}=e;if(s.hit("target")){const f=e.lock;e.lock=f?null:this.pick(e,15.5,o.yaw),e.lock?e.e.cue("lock",e.lock.pos):f||o.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const i=e.lock;if(!i)return;if(i.hp<=0||i.distance>19||!i.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=ia(e,i)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}W(s.padLook)<.29&&(this.latch=!1),this.cool=O(0,this.cool-t);const n=W(s.padLook)>.712&&!this.latch;n&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:E(s.lookX,-112,112));const r=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!r){this.flick=0;return}const c=r||(n?Math.sign(s.padLook):W(this.flick)>73?Math.sign(this.flick):0);if(!c)return;this.flick=0,this.cool=.273;const l=jc(e,i),h=this.pick(e,15.5,l,A,c);h&&(e.lock=h,this.hidden=0,e.e.cue("lock",h.pos))}}const Rs=(a,e,t,s,o,i,n,r)=>({duration:a,hit:e,damage:t,poise:s,reach:o,arc:i,cost:n,drift:r}),go={light:Rs(.529,.376,1,11,2.35,1.235,10,.475),reverse:Rs(.512,.394,1.04,14,2.47,1.4,11,.47),finish:Rs(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:Rs(.874,.564,1.97,35,2.77,.96,22,.932),lunge:Rs(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:Rs(.876,.413,2.24,31,3.59,A,19,.68),spell:Rs(.808,.476,2.09,22,13,.677,8,0),burst:Rs(1.41,.461,4.88,69,5.71,A,0,1.17),riposte:Rs(.952,.414,4.1,0,2.78,.81,0,.68)},qc=a=>Object.hasOwn(go,a),co=(a,e)=>Ne(e.x-a.x,a.z-e.z),m0=(a,e)=>a.clone().add(y(0,e,0)),Tc=(a,e,t)=>1-(1-j(a,e,t))**2,Z7={shade:64,duelist:93,watcher:235,boss:354},J7={shade:46,duelist:64,watcher:86,boss:105},e8={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},t8={shade:14,duelist:18,watcher:24,boss:25};class Nf{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new Aa(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;contact=new X7;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}get preparation(){return this.attack==="heavy"?.268:.187}get swingTime(){return(this.attack==="heavy"?.924:this.attack==="lunge"?.724:.663)*(this.second?.81:1)}get timeToHit(){if(this.state!=="wind"&&(this.state!=="attack"||this.hit))return 1/0;const e=(go[this.attack].hit-this.preparation)/(1-this.preparation);return(this.state==="wind"?this.duration+this.swingTime*e:this.duration*e)-this.clock}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){this.contact.clear();const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(Z7[this.kind]*s),this.guard=0,this.maxGuard=J7[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%B,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class $f{constructor(e,t,s,o,i,n,r,c,l){this.r=e,this.hero=s,this.input=i,this.cam=n,this.prefs=c,this.e=l,this.s=r,this.c=o,this.all=t?kr.map((h,f)=>new Nf(e,t,h,f)):[]}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;aim=new K7;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;deflect=0;give=y();jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!Me(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=_s(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.lead=-1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.deflect=0,this.give.setScalar(0),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&ia(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=O(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=E(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=O(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,o=0,i=0,n=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:n},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=ae(e,t)<.1,i=o?this.cam.yaw+A:Ne(e,-t),n=this.lock?co(this.p,this.lock.pos):o?this.cam.yaw:i,r=k(i-s.yaw);this.lead=W(r)>.27?Math.sign(r):-this.lead,s.movement.beginEvade(s.yaw,i,n,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",n7,k(i),-T(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",n=e==="spell"?b4(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<n){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const r=go[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(r.cost))return;s.mp-=n,i&&(this.artCD=4.6*Y1(s)),e==="spell"&&(this.spellCD=5.9*Y1(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=this.aim.attack(this,e==="spell"?13.6:r.reach+r.drift+1),l=e==="riposte"?o:c.target,h=l?co(this.p,l.pos):c.yaw,f=l?ee(r.drift,O(0,Ce(this.p,l.pos)-.938)):r.drift,d=y().copy(this.p);f>0&&this.c.move(d,k(h)*f,-T(h)*f);const p=E((d.x-this.p.x)*k(h)-(d.z-this.p.z)*T(h),0,f);this.hero.movement.beginCut(this.hero,p,h),this.set(e,r.duration,k(h),-T(h),t,l||null),this.current.advance=p,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=fl(this.s);if(!ll(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":xo[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=Zt(this.s))&&(!e.mp||this.s.mp>=R0(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=go[e];let i=0;for(const n of this.all){if(!n.active||n.hp<=0||W(n.pos.y-this.p.y)>2.62||e==="riposte"&&n!==t.lock)continue;const r=Ce(n.pos,this.p);if(r>o.reach+.14||!ia(this,n))continue;const c=co(this.p,n.pos);if(W(Ge(c-this.hero.yaw))>o.arc&&r>1||e==="spell"&&t.lock&&n!==t.lock&&Ce(t.lock.pos,n.pos)>2.36)continue;const l=e==="riposte"||Math.random()<u4(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,f=Math.round(c2(s)*o.damage*h*Jp(s,e)*(l?m4(s):1)*(n.boss?.94:1));this.hurtFoe(n,f,o.poise*(1+t.charge*.71)*cl(s)*(e==="burst"&&s.element===0?1.15:1),l,e),i++,e==="spell"&&this.e.cue("crystal",m0(n.pos,1.17),1.5)}i>0&&(this.freeze=O(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=ee(Zt(s),s.hp+18+(s.school===6?Math.round(Zt(s)*.1):0)),s.mp=ee(R0(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=ee(R0(s),s.mp+(s.element===1?6.5:4.8)*ee(i,2)),s.school===6&&(s.hp=ee(Zt(s),s.hp+2*ee(i,2)))),e!=="burst"&&this.spark(7.6*ee(2,i))))}hurtFoe(e,t,s,o,i){e.hp=O(0,e.hp-t),e.guard=ee(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(m0(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",m0(e.pos,1.26),o?1.54:1,e.a);const n=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):n?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const r=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,k(this.hero.yaw)*r,-T(this.hero.yaw)*r,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",m0(e.pos,1.25)),this.e.damage(m0(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),St(this.s.cleared,e.id),this.e.damage(m0(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=go[s],i=o.reach+(e.elite?.22:0),n=Ce(this.p,e.pos),r=W(this.p.y-e.pos.y);if(this.isDead||r>2.5||n>i||W(Ge(co(e.pos,this.p)-e.a.yaw))>o.arc+.13||!ia(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(m0(this.p,1.86),"无隙","parry"));return}const c=this.guard&&W(Ge(co(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let f=O(2,Math.round(t8[e.kind]*h*l*98/(98+g4(this.s))));if(c&&this.parry>0){e.guard=ee(e.maxGuard,e.guard+O(25,o.poise*2.21)*cl(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=ee(R0(this.s),this.s.mp+8),this.armor=O(0,this.armor-22),this.energy=ee(_s(this.s),this.energy+18),this.e.damage(m0(this.p,1.84),"卸势","parry"),e.contact.meet("parry"),this.deflect=.127,this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=O(0,this.energy-12*l),this.fatigue=.71,f=Math.round(f*.234),e.contact.meet("clash")):this.e.cue("hurt",m0(this.p,1.11)),this.s.hp=O(0,this.s.hp-f),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(m0(this.p,1.42),String(f),"hurt"),this.s.hp<=0){this.die();return}this.armor>=ya(this.s)||c&&this.energy<.5?(this.armor=ya(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43),c?this.give.set(k(e.a.yaw)*.135,0,-T(e.a.yaw)*.135):this.c.move(this.p,k(e.a.yaw)*.341,-T(e.a.yaw)*.341,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=Ce(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=O(0,e.alert-t),e.cooldown-=t,o.hit=O(0,o.hit-t*6.4);const n=E(e.clock/O(.001,e.duration)),r=Ce(e.pos,e.spawn),c=co(e.pos,this.p),l=W(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=O(0,e.guard-t*(e.elite?6.4:10)));let h=0,f=o.yaw,d="idle",p=0;if(o.steel=he(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",n),o.opacity=1-j(.67,1,n),o.speed=0,o.pose(t),n>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||r>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),!e.boss&&!Me(this.s,"combat")&&this.prefs.help&&(St(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(m0(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":f=o.yaw,o.yaw=e.index*1.23%B+k(this.time*.41+e.index)*.39;break;case"return":{f=co(e.pos,e.spawn),o.yaw=Ys(o.yaw,f,8.5,t),h=3.1,(r<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const m=e.seq%3===2,g=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);f=c,o.yaw=Ys(o.yaw,c,8.65,t),e.wait=O(0,e.wait-t),i>(g?4.16:m?2.38:1.926)||l>1.66?h=e8[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&W(Ge(o.yaw-c))<.495?(e.attack=g?"lunge":m?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(m?1.47:g?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",m0(e.pos,1.6),m?1.3:.75)):e.wait>.04&&(f=c+(i<1.57?A:A*.51)*(e.index%2?1:-1),h=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=Ys(o.yaw,c,4.61,t),d=e.attack,p=e.preparation*n,o.steel=k(A*n*.61)*.89,n>=1&&e.start("attack",e.swingTime);break;case"attack":{const m=go[e.attack];d=e.attack,p=U(e.preparation,1,n),f=o.yaw,n<.43&&i>1.04&&(h=e.attack==="lunge"?5.13:1.06),p>m.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),n>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":d="impact",p=n,n>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":d="break",p=n,n>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const u=e.state==="attack"?23:13;e.vx=he(e.vx,h*k(f),u,t),e.vz=he(e.vz,-h*T(f),u,t),ae(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&l<1.58&&this.c.move(e.pos,-k(c)*(.879-i),T(c)*(.879-i),.325),o.speed=ae(e.vx,e.vz),o.drive=T(f-o.yaw),o.side=k(f-o.yaw),o.action(d,p),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=E(t.time/t.duration);if(this.hero.action(t.kind,o),qc(t.kind)){const n=t.kind,r=go[n],c=t.lock?Ce(t.lock.pos,this.p):99,l=Ne(t.x,-t.z);this.hero.yaw=t.startYaw+Ge(l-t.startYaw)*j(0,.147,o);const h=n==="heavy"||n==="finish"?.282:.086,f=h>.2?.66:.604,d=ee(O(0,c-.938),t.advance*(Tc(h,f,o)-Tc(h,f,s))),p=O(1,Math.ceil(d/.155));for(let u=0;u<p;u++)this.c.move(this.p,t.x*d/p,t.z*d/p);this.hero.movement.shortenCut(this.hero,t.advance*Tc(h,f,o)),o>=r.hit&&!t.hit&&(t.hit=!0,this.hitTest(n,t)),n==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const n=this.s,r=n.hp,c=fl(n),l=e2[n.quick];if(!n[l])return;n[l]--,n.hp=ee(Zt(n),n.hp+Math.round(Zt(n)*c.hp*hl(n))),n.mp=ee(R0(n),n.mp+c.mp),this.spark(c.qi),this.e.damage(m0(this.p,1.69),n.hp>r?"+"+Math.round(n.hp-r):xo[n.quick],"heal"),this.e.cue("drink",m0(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const n=Tl(o)-Tl(s),r=O(1,Math.ceil(n/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<r;c++)this.c.move(this.p,t.x*n/r,t.z*n/r);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&qc(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,o=this.cam,i=this.hero,n=!i.airborne,r=k(o.yaw),c=T(o.yaw),l=s.moveX*c+s.moveZ*r,h=s.moveX*r-s.moveZ*c,f=ae(l,h);(f<.038&&i.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),i.intent=f>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const d=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||d&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||d&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=l,this.evadeZ=h),this.dodgeBuffer>0){const p=f>.1;this.roll(p?l:this.evadeX,p?h:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,i.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&qc(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,i.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(f>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,i.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const p of["attack","art","burst","spell","heal","heavy"])s.hit(p)&&(this.buffer=p,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const p=this.buffer;this.buffer="",this.queue=0,p==="attack"&&this.swing("light"),p==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),p==="spell"&&this.swing("spell"),p==="burst"&&this.swing("burst"),p==="heal"&&this.heal(),p==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(i,0,i.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),i.action("heavy",j(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const p=E(this.heavyTime/.9),u=i.phase;this.heavyTime=0,i.action("idle",0),this.swing("heavy",p),this.current&&this.current.kind==="heavy"&&(this.current.time=u*go.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=Nn,i.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),i.speed=he(i.speed,0,21,e),this.motion(e);else{const p=this.c.water(this.p.x,this.p.z)>this.p.y+.136,m=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,g=f>.167&&(m||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,v=U1.walk*ee(1,f*2.11),b=this.strolling?v:U(v,U1.jog,j(.409,.944,f)),x=ee(1,f*1.39),w=(this.heavyTime>0?1.2*x:this.guard?1.92*x:g?O(b,U1.sprint*x):b)*(p?.66:1),z=f>.025?1/f:0;g&&n&&(this.energy=O(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const S=i.airborne?3.55:f>.03?14.7:20;this.velocity.x=he(this.velocity.x,l*z*w,S,e),this.velocity.z=he(this.velocity.z,h*z*w,S,e);const M=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,q=M?co(this.p,M.pos):this.guard||this.heavyTime>0?this.cam.yaw:f>.01?Ne(l,-h):i.yaw;i.yaw=i.movement.steer(i,q,!!M||this.guard,e);const F=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,i.airborne);const P=Ce(F,this.p);this.distance+=P,i.speed=he(i.speed,ee(7.2,P/O(1e-4,e)),18,e);const L=Ne(this.velocity.x,-this.velocity.z)-i.yaw;i.drive=T(L),i.side=k(L)}if(i.airborne){this.p.y+=e*(this.fall-.5*oa*e),this.fall-=oa*e;const p=this.c.support(this.p.x,this.p.z);if(this.p.y<=p){this.p.y=p,i.airborne=!1;const u=this.lastGround.y-p;if(u>5.7)if(u>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const m=ee(this.s.hp-1,Math.round((u-5.2)*8));this.s.hp-=O(0,m),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}i.fallSpeed=this.fall,i.guard=this.guard?1:0,i.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=O(0,this.freeze-e),this.slow=O(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=O(0,this.queue-s),this.guardBuffer=O(0,this.guardBuffer-s),this.jumpBuffer=O(0,this.jumpBuffer-s),this.dodgeBuffer=O(0,this.dodgeBuffer-s),this.tired=O(0,this.tired-s),this.grace=O(0,this.grace-s),this.comboGap=O(0,this.comboGap-s),this.fatigue=O(0,this.fatigue-s),this.parry=O(0,this.parry-s),this.artCD=O(0,this.artCD-s),this.spellCD=O(0,this.spellCD-s),this.drinkCD=O(0,this.drinkCD-s),this.latest=O(0,this.latest-s),this.autoStow=O(0,this.autoStow-s),this.tipTimeout=O(0,this.tipTimeout-e),this.damage=O(0,this.damage-e*1.18),this.idleJump=O(0,this.idleJump-s),t.hit=O(0,t.hit-s*5),t.steel=he(t.steel,(this.s.weapon==="river"?.21:0)+E(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=Ce(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));if(this.give.lengthSq()>1e-9){const i=1-Math.exp(-24*s);!this.current&&!t.airborne&&this.c.move(this.p,this.give.x*i,this.give.z*i,.359),this.give.multiplyScalar(this.current||t.airborne?0:1-i)}this.isDead?this.motion(s):this.move(s,e);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=ee(_s(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=O(0,this.armor-s*18)),this.s.mp=ee(R0(this.s),this.s.mp+s*(this.threatened?.63:1.97)),this.deflect>0&&!this.current?(t.guard=Math.max(t.guard,j(0,.1,this.deflect)),this.deflect=O(0,this.deflect-s)):this.deflect=0,t.pose(s);for(const i of this.all)i.active&&i.contact.update(i,t,s,this.e,e);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",y(0,-.096,-.047)),n=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(n?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const Z3={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},J3={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function c0(a){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(J3[a]||Z3[a]||Z3.ring)+'" '+(J3[a]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const Ki={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},jt=(a,e)=>e?(a%e+e)%e:0,B0=a=>a?" paper":"",Ae=(a,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+a+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",z0=a=>'<div class="gold-line">'+a+"</div>",Sa=(a,e="")=>'<section class="lacquer '+e+'">'+a+"</section>",Zi=(a,e)=>a.toFixed(e).replace(/\.0+$/,""),Qf=(a,e)=>"<kbd>"+a+"</kbd>"+e;function Ms(a,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+a%4*100/3+"% "+Math.floor(a/4)*100/3+'%"></i>'}const eh={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},rs=a=>eh[a]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+eh[a]+'"/></svg>':c0(a),th={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},If=a=>a in th?Ms(th[a],"bronzes"):rs(a),jr=a=>Ms(a,"marks"),Yf=a=>Ae("goArts",'<span class="coin">'+d4(a)+"</span><small>可用技能点</small>","talents-left");function s8(a,e,t,s){const o=Object.keys(Ki).map((n,r)=>Ae("tab-"+n,Ki[n],"folio-tab"+B0(n===e),!t||n===e)).join(""),i=(n,r,c)=>'<span title="'+r+'" aria-label="'+r+" "+c+'">'+If(n)+c+"</span>";return'<header class="folio-nav"><div>'+Ae("prev",s?"LB":"[","turn",!t,"上一页")+o+Ae("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",a.xp)+i("ingot","铜钱",a.copper)+i("stone","灵晶",a.crystals)+i("circle","精魄",a.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+Ki[e]+"</div>"}function Cl(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(a,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function _f(a,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let n="M"+a+" "+e;for(let r=1;r<=13;r++){const c=Math.sin(r*221+o*379)*9;n+="L"+(a+Math.cos(i)*t*r/13+c)+" "+(e+Math.sin(i)*t*r/13+Math.sin(c)*6)}s+='<path d="'+n+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const o8={square:"一树红枫，半村炊烟。",well:"井底有风，水向北流。",smith:"炉火未熄，砧上犹有余温。",peaks:"云压松腰，石隙飞出三重白练。",falls:"潭烟生处，水声里藏着人声。",bridge:"桥上青苔，年年漫过旧凿痕。",flowers:"花潮从山脊一路漫到桥头。",valley:"两溪在此相逢，一同跌入深谷。",bamboo:"竹影过阶，隔断了村里的锤声。",brook:"过木桥，溯溪可入深山。",road:"松枝探出山门，像在等人归来。",walk:"碎石落了半晌，才传来回声。",rope:"一桥系两山，白鸟掠过深峡。",under:"逆流而上，石中有剑，名曰照水。"},i8=`
 <section id="arrival" class="badge-zone" aria-live="polite" aria-atomic="true" hidden>
  <span id="area-name"></span>
  <span id="seal-name" aria-hidden="true">石井村</span>
  <span id="area-verse"></span>
 </section>
 <aside id="chart-note" hidden></aside>`,n8={id:"under",name:"地下暗河"},Fc=5.77;class a8{node;note;key="";focus="";age=0;exit=0;clock=0;dwell=0;patience=0;state="waiting";shown=new Map;reward=0;name="村心广场";constructor(e){this.node=e.querySelector("#arrival"),this.note=e.querySelector("#chart-note")}reset(){this.key=this.focus="",this.state="waiting",this.age=this.clock=this.dwell=this.patience=this.reward=0,this.shown.clear(),this.node.hidden=this.note.hidden=!0}discover(e){this.reward=3.92,this.note.textContent="山川志　"+e+" / "+Ke.length+"　　修为 +12"}begin(e){const t=this.node;this.age=this.exit=0,this.focus=e,this.state="showing",this.shown.delete(e),t.querySelector("#area-name").textContent=this.name,t.style.setProperty("--chars",String(this.name.length)),t.querySelector("#seal-name").textContent=e==="under"?"井下":"石井村",t.querySelector("#area-verse").textContent=o8[e],t.hidden=!1}update(e,t,s,o){const i=e.zone==="under"?n8:(s?Ke.find(r=>r.name===s):void 0)??Bi(e.p.x,e.p.z);this.name=i.name,this.clock+=t,this.key!==i.id&&(this.key=i.id,this.dwell=0,this.patience=0,this.state!=="showing"&&(this.state="waiting")),this.dwell+=t;const n=e.threatened||o;if(this.state==="waiting"&&this.dwell>=(s?.111:.408)&&(this.clock-(this.shown.get(i.id)??-30)<16.5?this.state="done":n?(this.patience+=t)>9.1&&(this.state="done"):this.begin(i.id)),this.state==="showing"){const r=this.key!==this.focus&&this.dwell>.314;this.age+=t,(this.exit>0||r||n)&&(this.exit+=t*(n?3.64:1.18));const c=this.node,l=ee(this.age,Fc),h=j(0,1.35,l)*(1-j(3.942,Fc,l))*(1-j(0,1,this.exit)),f=j(.409,1.834,l);c.style.opacity=h.toFixed(4),c.style.setProperty("--words",f.toFixed(4)),l>=1.06&&this.exit===0&&!this.shown.has(this.focus)&&this.shown.set(this.focus,this.clock),(l>=Fc||this.exit>=1)&&(c.hidden=!0,this.state=this.key===this.focus?"done":"waiting")}this.reward>0&&(this.reward-=t,this.note.hidden=this.reward<=0,this.note.style.opacity=String(j(0,.976,this.reward)*j(3.92,3.256,this.reward)))}}const be=(a,e=document)=>e.querySelector(a),g0=(a,e)=>{a.hidden===e&&(a.hidden=!e)},ts=(a,e)=>{a.textContent!==e&&(a.textContent=e)};function Wo(a,e){const t=be("#"+a),s=E(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const sh={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},m2=a=>a in sh?jr(sh[a]):c0(a),Ho=(a,e,t,s="")=>'<button data-key="'+a+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+m2(e)+"</span></button>",lo=(a,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+a+'"><span>'+m2(e)+"</span></button>",r8=()=>`
 <div id="hud" class="hud">
  ${i8}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${lo("heal","heal","饮药 · T","top")}
    ${lo("pack","pack","行囊 · B","west")}
    ${lo("map","map","舆图 · M","east")}
    ${lo("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${lo("spell","spell","流泉诀 · Z","top")}
    ${lo("heavy","heavy","重击 · K","west")}
    ${lo("guard","guard","卸势或防御 · Q","east")}
    ${lo("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${c0("flame")+c0("spring")+c0("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${Ho("art","art","剑技 · F","round skill")}
    ${Ho("draw","sword","收剑或拔剑 · V","round")}
    ${Ho("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${Ho("jump","jump","跳跃 · 空格","round aux-jump")}
     ${Ho("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${m2("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${c0("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${Ho("pause","menu","暂歇 · Esc")} ${Ho("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${c0("circle")}<span>已存档</span></div>
 </div>`,c8=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class l8{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,be("#app").insertAdjacentHTML("beforeend",r8()),this.root=be("#hud"),this.arrival=new a8(this.root);const n=s.all.length;be("#enemy-ui").innerHTML=c8().repeat(n),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const r of this.keyStates)t.bindButton(r,r.dataset.key);t.joystick(be("#walkpad"),be("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=r=>this.tip(r),i.onImpact=r=>this.impact(r)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;arrival;lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;get siteName(){return this.arrival.name}touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.arrival.reset(),this.lastGoal="",be("#impact-ui").replaceChildren(),be("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,be("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle;if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const o=Qs(e),i=e.pin?"前往标记处":o.goal,n=be(".quest-tag");g0(n,(this.prefs.tracking||this.guideTime>0)&&!!i&&!s.pending?.elite),i!==this.lastGoal&&(this.lastGoal=i,be("#quest-goal").textContent=i);const r=nr(e);ts(be("small",n),r&&this.guideTime>0?Math.round(Ce(s.p,r))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=O(t.hp,he(this.lastHP,t.hp,3.2,e)),Wo("life",t.hp/Zt(t)),Wo("old-life",this.lastHP/Zt(t)),Wo("mana",t.mp/R0(t)),Wo("energy",s.energy/_s(t)),Wo("armor",s.armor/ya(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/Zt(t)<.29),this.root.classList.toggle("empty",!ll(t)),g0(be("#player-poise"),s.armor>0),g0(be("#breath"),s.energy<_s(t)-.1||o);const i=t.charge>=99.9,n=be("#ultimate");n.classList.toggle("full",i),g0(n,o||i),n.style.setProperty("--stock",t.charge*3.6+"deg");const r=be("#stats");ts(r,o?Math.ceil(t.hp)+" / "+Zt(t):""),ts(be("#doses"),""+ll(t));const c=(d,p)=>{const u=be(d);u.classList.toggle("cooling",p>.08),u.setAttribute("data-time",p>0?p.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,f={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const d=this.keyStates.find(p=>p.dataset.key===f[l]);d&&(d.getAnimations().filter(p=>p.id==="ink-impact").forEach(p=>p.cancel()),d.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",E(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),be("[data-key=guard]").classList.toggle("blocking",s.guard),be("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),be(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return W(o.x)>1+s||W(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){g0(i,!1);continue}o.elite&&o.aggro&&(t=o);const n=o.pos.clone();n.y+=o.elite?2.37:2.16,g0(i,this.anchor(i,n)),i.classList.toggle("locked",e.lock===o);const r=o.timeToHit,c=Number.isFinite(r);if(i.classList.toggle("red",c),c){const l=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",r<l),i.style.setProperty("--tell",String(E(r/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),ts(be("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),be("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),be("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),g0(be("b",i),!o.elite||!o.aggro),g0(be("em",i),!o.elite||!o.aggro)}g0(be("#boss-hp"),!!t),t&&(ts(be("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),Wo("boss-v",t.hp/t.maxHp),Wo("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,g0(be("#saving"),this.saveTime>0);const t=be("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",ts(be("b",t),s.text),ts(be("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(E(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,g0(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(E((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*k(ee(1,o.t*5.1)*A))+")"}}prompt(e){const t=be("#interact"),s=e?.label||"";g0(t,!!s),s&&ts(be("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(ts(be("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=be("#route-arrow"),o=nr(e),i=!!o&&Ce(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(g0(s,i),!i||!o)return;const n=o.x,r=o.z,c=t.c.support(n,r)+2.23,l=Ge(Ne(n-t.p.x,t.p.z-r)-t.cam.heading),h=y(n,c,r).project(this.r.cam),f=h.z>1||W(h.x)>.85||W(h.y)>.77;s.classList.toggle("clipped",f);const d=h.z>1?Math.sign(l)*.84:E(h.x,-.84,.84),p=h.z>1?.16:E(h.y,-.55,.74);s.style.left=50+d*50+"%",s.style.top=50-p*50+"%",be("b",s).style.transform=f?"rotate("+l+"rad)":"",ts(be("span",s),Math.round(Ce(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(g0(this.root,i),e==="play"&&this.arrival.update(this.battle,t,this.vista,this.toastTime>0||this.hints.length>0),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let n="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const r=this.prefs.sprint==="hybrid",c=r?"轻按 Shift":"L",l=r?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",h=this.i.gamepad;this.battle.lock&&this.uxTime<119?n=h?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?n=h?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+c+"  闪避":this.uxTime<11?n=h?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+l+"　·　E  互动":this.uxTime<18&&(n=h?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}n!==this.lastHelp&&(ts(be("#hint"),n),this.lastHelp=n)}}const zt=(a,...e)=>({who:a,lines:e,options:[]}),W0="林铁匠",H0="林洛",b1="姜婆婆",qi="阿芷",Ac="顾山",y1="白衣客";function h8(a,e){if(a==="father"){if(e.chapter===0){const s=zt(a,[W0,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[H0,"这是……我爹的字？","surprise"],[W0,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[W0,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[H0,"我去找他们。","resolve"],[W0,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[W0,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=zt(a,[W0,"已经平息了"+["零","一","两","三"][or(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=zt(a,[H0,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[W0,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[W0,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[H0,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[W0,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=zt(a,[W0,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(a==="aunt"){if(Me(e,"salve"))return zt(a,[b1,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=zt(a,[b1,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=zt(a,[b1,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[b1,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(a==="seller"){if(Me(e,"letterDone"))return zt(a,[qi,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(Me(e,"answer")){const s=zt(a,[qi,"他回信了？这人，连字也不肯多写两个。","surprise"],[qi,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=Me(e,"letter")?zt(a,[qi,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):zt(a,[qi,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[qi,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[Me(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(a==="hunter"){if(Me(e,"letter")&&!Me(e,"answer")){const t=zt(a,[Ac,"花都压扁了，倒还很香。她是不是又催我回去？"],[H0,"只说这几天村里不太平，叫你当心。"],[Ac,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return zt(a,[Ac,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(a==="guide"){if(e.chapter===4){const t=zt(a,[y1,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[H0,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[y1,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[y1,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[H0,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return zt(a,[y1,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return a==="memory"?zt(a,[H0,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[H0,"您说炉子响一声，就离天亮近一点。","grief"],[H0,"爹，我回来了。","grief"]):a==="record"?zt(a,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):a==="gate"?zt(a,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):a==="ashes"?zt("ashes",[H0,"爹！","urgent"],[W0,"别回头。剑……握稳了。","urgent"],[W0,"炉边的饭，记得趁热吃。","grief"]):zt(a,[H0,"山外起风了。"])}const f8=`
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
}`,d8=`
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
}`,p8=Dt+`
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
}`;function Xf(a,e,t){const s=new Ts(1,1,168,10),o={value:0},i={value:0},n={value:y()},r=d=>{const p=new V0;for(let u=0;u<3;u++){const m=new vt(s,new Pe({side:ot,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:o,uSkill:i,uEnd:n,uBand:{value:u}},vertexShader:d?d8:f8,fragmentShader:p8}));m.frustumCulled=!1,m.renderOrder=14,p.add(m)}return p.visible=!1,a.add(p),p},c=r(!1),l=r(!0);let h=!1;const f=y();return()=>{const d=e.phase,p=e.mood,u=p==="burst"||p==="wheel";if(c.visible=u&&d>.238&&d<.948,l.visible=p==="spell"&&d>.167&&d<.608,c.visible&&(c.position.copy(e.pos),c.position.y+=1.037,c.rotation.y=-e.yaw,o.value=E((d-.238)/.71),i.value=p==="burst"?1:0),!l.visible){h=!1;return}const m=t.current?.lock;h||(f.copy(e.socket("handL")),h=!0,n.value.set(12.81*k(e.yaw),.231,-12.81*T(e.yaw))),l.position.copy(f),m&&(n.value.subVectors(m.pos,f),n.value.y+=1.173),o.value=E((d-.167)/.441),i.value=2}}function u8(){const a=[],e=[];for(let s=0;s<=9;s++){const o=s/9;for(let i=-3;i<=3;i++){const n=i/3,r=n*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*n**4-.128*o**12*(1-Math.abs(n))**3-.035*n*o**6;a.push(c,.179*n*n*(.38+.62*o)+.059*Math.sin(o*5.92+n)-.092*Math.sin(o*3.14),r);const l=a.length/3-1;s&&i>-3&&e.push(l-8,l-1,l,l-8,l,l-7)}}const t=new t0;return t.setAttribute("position",new l0(a,3)),t.setAttribute("rib",new l0(new Float32Array(a.length),3)),t.setIndex(e),t.computeVertexNormals(),t}function m8(){const a=[],e=[],t=[];function s(c,l,h,f,d,p=1){a.push(c,l,h),t.push(f,d,p)}const o=-.051;function i(c){const l=(c+.5)*.735,h=[.127,.122,.098,.074][fe(W(c+.5))];return[T(l)*h,k(l)*h]}for(let c=-3;c<=3;c++){const l=c*.735,h=W(c),f=[.594,.51,.371,.216][h]*(1-.007*c),d=[.102,.095,.074,.043][h],p=T(l),u=k(l),m=.016+.035*T(4.312*c),g=a.length/3;s(o,.013,0,0,0);for(let b=0;b<4;b++){const x=[0,.409,.602,.824][b]+(h===3?.142:h===2?.061:0)*(4-b)/3;for(let z=-1;z<=1;z++){let S,M,q;if(b===0&&z){const P=i(c+(z===-1?-1:0));S=P[0],M=P[1],q=(S*p+M*u)/f}else{q=b===0?[.203,.216,.242,.323][h]:x;const P=[0,1,.714,.393][b],L=d*P*z*(1+.081*k(2*b-4*c))+.028*q*q*k(c-1.89);S=p*f*q-u*L,M=u*f*q+p*L}const F=.014+.063*M*M+m*q*q+.013*k(7.41*q-c*.98)*q+.024*z*z*k(A*q);s(S+o,b===0&&z?.025:F,M,q,z)}const w=g+1+b*3;for(let z=w;z<w+2;z++)b?e.push(z-3,z,z+1,z-3,z+1,z-2):e.push(g,z,z+1)}const v=.028*k(c-1.89);s(p*f+o-u*v,.038+m,u*f+p*v,1,0),e.push(g+10,g+13,g+11,g+11,g+13,g+12)}const n=a.length/3;for(let c=0;c<=6;c++){const l=c/6,h=o+.022-.462*l,f=.056*l*l-.021*k(l*A);for(let d=-1;d<=1;d++)s(h,.013+.027*k(l*A)+.014*l+.007*(1-d*d),f+d*(.012-.005*l),l,d,-1);if(c)for(let d=n+3*c;d<n+3*c+2;d++)e.push(d-3,d+1,d,d-3,d-2,d+1)}const r=new t0;return r.setAttribute("position",new l0(a,3)),r.setAttribute("rib",new l0(t,3)),r.setIndex(e),r.computeVertexNormals(),r}function oh(a){const e=a?m8():u8(),t=Array.from(e.index.array),s=t.length;let o=s;for(const i of[!1,!0]){if(a){for(let n=0;n<98;n+=14){const r=i?[1,4,13,6,3]:[1,4,7,13,9,6,3];for(let c=1;c<r.length;c++)t.push(n,n+r[c-1],n+r[c])}i||t.push(98,100,107,100,109,107,107,109,116,109,118,116)}else{const n=i?[0,3,6,9]:[0,2,4,6,8,9],r=i?[0,3,6]:[0,2,3,4,6];for(let c=1;c<n.length;c++)for(let l=1;l<r.length;l++){const h=n[c-1]*7,f=n[c]*7,d=r[l-1],p=r[l];t.push(h+d,f+d,f+p,h+d,f+p,h+p)}}i||(o=t.length)}return e.setIndex(t),{shape:e,ranges:[[0,s],[s,o-s],[o,t.length-o]]}}const g8=`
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
`,v8=Dt+ls+`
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
`;function No(a,e){const t=a*a+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-O(0,fe((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:Xh(a,e)+.009}const b8=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],y8=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function x8(a){const e=oe(6732),t=[],s=[],{r:o}=a,i=new Set,n=new Pe({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:g8,fragmentShader:v8,side:ot,vertexColors:!1}),r=[oh(!1),oh(!0)],c=D=>{const{x:G,z:I}=D,Y=No(G,I),Z=_e(G,I);D.liquid=Z>Y,D.fall=D.liquid?Z:Y+.003+.008*D.seed,D.liquid?D.pitch=D.roll=0:(D.pitch=Math.atan2(No(G+.047,I)-No(G-.047,I),.094),D.roll=Math.atan2(No(G,I-.047)-No(G,I+.047),.094)),D.y=D.fall,D.dy=D.dx=D.dz=0,D.air=!1,D.vortex=0,D.spin=0,D.rest=0,D.age=0},l=(D,G)=>{D.x=D.homeX,D.z=D.homeZ,D.air=!0,D.age=D.rest=0,D.y=G+.9+3.1*e(),D.dx=.13+e()*.5,D.dz=e()*.46-.31,D.dy=-.43-e()*.613,D.pitch=e()*A,D.roll=e()*A,D.spin=e()*4+2.8,D.vortex=0};function h(D,G,I,Y,Z,K=!1,X=!1){const ie=[],se=pe(D,G),{shape:te,ranges:ne}=r[K?1:0],ce=new Ji;ce.setIndex(te.index);for(const ge of["position","normal","rib"])ce.setAttribute(ge,te.getAttribute(ge));const me=new qd(new Float32Array(I*8),8);me.setUsage(Bt),ce.setAttribute("atSize",new k2(me,4,0)),ce.setAttribute("spin",new k2(me,4,4));const le=new cs(new Float32Array(I*4),4);ce.setAttribute("ink",le);const ve=new vt(ce,n);ve.name=K?"红枫 · 落叶":"桃花 · 落英",ve.renderOrder=3,ve.frustumCulled=!1,ve.visible=!1,o.effects.add(ve);const xe=K?b8:y8,ye=new mt,ue=se+Z;for(let ge=0;ge<I;ge++){const Ve=e()*B,De=!X&&ge%12===1,qe=(De?.31+e()*.37:.073+e()**.83)*Y,ze=D+qe*T(Ve)+(K?-.81:0),Fe=G+qe*k(Ve);if(ze**2+Fe**2<1.55**2||K&&(ze>10||Fe<-6.3)||!De&&Qt(ze,Fe)>1.37)continue;const Oe=e(),ke={x:ze,z:Fe,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*B,roll:0,pitch:0,size:(K?.076:.041)*(1+Oe),seed:Oe,homeX:ze,homeZ:Fe,age:0,rest:0,sky:De,air:!1};c(ke),De&&(l(ke,ue),ke.y=U(ke.fall,ke.y,e())),ye.set(xe[fe(e()*xe.length)]).multiplyScalar((.74+e()*.54)*(K?.871:1.19)),le.setXYZW(ie.length,ye.r,ye.g,ye.b,e()),ie.push(ke)}if(!X){const ge=ie[0];ge.sky=!0,ge.air=!1,ge.rest=20,ge.size=K?.103:.057,i.add(ge),K&&le.setXYZ(0,1.11,.115,.021)}ce.instanceCount=ie.length,t.push({x:D,y:ue,z:G,reach:Y,ranges:ne,leaves:ie,mesh:ve,data:me,catchment:X?0:Y*.832})}h(en.x,en.z,1640,7.93,3.38,!0),h(Vi.x,Vi.z,2140,10.72,3.21);for(const[D,G,I]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])h(D,G,Math.round(52*I),I,I*.4);for(const[D,G]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])h(D,G,324,7.4,0,!1,!0);const f=y(),d=y(),p=y(),u=y(),m=y(),g=new Te;let v,b=0,x=0,w=0,z=0;function S(){const D=a.actor,G=D.pos;let I=-1,Y=1;for(let te=0;te<t.length;te++){const{x:ne,z:ce,catchment:me}=t[te];if(!me)continue;const le=ae(ne-G.x,ce-G.z)/me;le<Y&&(Y=le,I=te)}if(I<0)return;const{leaves:Z,y:K}=t[I];d.set(-.221,1.325,-.516).applyQuaternion(D.model.quaternion).add(G);const X=p.set(-.664,2.892,-.768).applyQuaternion(D.model.quaternion).add(G);let ie=1.15,se;for(let te=1;te<Z.length*.48;te++){const ne=Z[te];if(!ne.sky||!ne.air||ne.vortex>.1||ne.y-G.y<2.27||ne.size>(I===0?.111:.064))continue;const ce=ae(X.x-ne.x,(X.y-ne.y)*.86,X.z-ne.z);ce<ie&&(ie=ce,se=ne)}return se||(se=Z[0],l(se,K),se.x=X.x,se.y=X.y,se.z=X.z),v=se,f.set(v.x,v.y,v.z),u.set(v.dx,v.dy,v.dz).clampLength(0,1.53),b=v.theta,x=Ge(v.pitch),w=Ge(v.roll),z=v.age,I===0?"maple":"peach"}function M(D){const G=v;if(!G)return;const I=a.actor,Y=I.movement.repose.palm,Z=Y.time;if(Y.active&&["photo","menu","options","album","help","confirm"].includes(a.mode))return;if(!Y.active||Z>=Lf||a.zone!=="surface"||a.mode!=="play"){if(z>=Di){const me=G.sign;G.dx+=.427+.18*me,G.dy=O(.29,G.dy*.42+.71),G.dz-=.22,G.vortex=.185,G.spin=3.94}v=void 0;return}const K=E(Z/Di),X=k(A*K)**2,ie=K*K*(3-2*K),se=Di*K*(1-K)**2,te=j(.72,1,K),ne=s7(I,Y.kind==="peach");p.copy(d).lerp(ne,te),p.lerp(f,1-ie).addScaledVector(u,se),p.x+=X*(.127+.203*k(8.63*K+G.seed)),p.z+=X*(.12*T(10.22*K+G.seed)-.068),p.y+=.923*K*K*(1-K)+X*.082*k(12*K),Z>Di&&(p.y+=.008*k(A*E((Z-Di)/.135))),m.set(1,0,0).applyQuaternion(I.b.handL.getWorldQuaternion(g));const ce=j(.32,1,K);G.pitch=U(x+.573*X*k(9.43*K),-Math.asin(E(m.x,-1,1)),ce),G.roll=U(w-.49*X*T(12.51*K),Math.atan2(m.z,m.y),ce),G.theta=b+G.sign*(K*(2-K)*2.63+X*.238),D>0&&(G.dx=E((p.x-G.x)/D,-1.7,1.7),G.dy=E((p.y-G.y)/D,-2.2,1.4),G.dz=E((p.z-G.z)/D,-1.7,1.7)),G.x=p.x,G.y=p.y,G.z=p.z,G.age+=D,z=Z}const q=y(),F=y(),P=y(),L=y();let C=-1,R=0,V=0;function H({name:D,at:G,power:I,actor:Y}){if(a.zone!=="surface")return;const Z=Y||a.actor,K=D==="step"||D==="jump"||D==="land"||D==="splash",X=D==="dodge",ie=D==="swing"||D==="strong"||D==="skill"||D==="burst"||D==="spell"||D==="parry";if(!K&&!X&&!ie)return;const se=K?D==="step"?.49:.96:X?1.67:D==="swing"?1.92:D==="strong"?2.48:3.98,te=K?D==="step"?.81*I:1.14:X?2.1:D==="swing"?1.55:D==="strong"?2.23:2.91,ne=Z.mood==="reverse"||Z.mood==="finish"?-1:1;s.push({x:G.x,y:G.y,z:G.z,vx:k(Z.yaw),vz:-T(Z.yaw),radius:se,power:te,side:ne*(ie?1.72:X?1.37:.24)})}function N(D,G,I,Y,Z){Y<=.058||(D.air=!0,D.vortex=O(D.vortex,.84*Y),D.dx+=G*Y,D.dz+=I*Y,D.dy=ee(4.82,O(D.dy,.35)+Y*(1.32+D.seed*.94)),D.spin=ee(21,D.spin+Y*(6.75+D.seed*5.9)),D.sign=Z<0?-1:1,D.age=0)}function $(D,G,I,Y,Z){const K=D.seed;D.age+=I;const X=D.theta;if(D.vortex>.006){const ve=D.vortex*I*(4.33+K*7.91),xe=k(D.age*12+K*B);D.dx+=ve*(T(X)*.37-D.sign*k(X)*xe),D.dz+=ve*(k(X)*.37+D.sign*T(X)*xe),D.dy+=ve*(.46+xe*.53),D.vortex*=Math.exp(-5.67*I)}const ie=k(G*1.46+D.z*.25+D.x*.57)+.37*T(G*3.1+D.z*.73-.23*D.x),se=T(G*5.21+K*B+D.pitch*.32),te=I*(1.91+1.33*K),ne=.33+1.12*Z+.34*ie;D.dx+=te*(ne+.45*se-D.dx),D.dz+=te*(.24*ie-.17+.73*k(G*3.9+D.x*1.5)-D.dz);const ce=D.dy>0?4.36+.97*K:3.47+2.41*K;if(D.dy-=I*(ce+D.dy*(D.dy>0?.76:4.81+1.79*se)),D.theta+=I*D.spin*D.sign,D.spin+=I*(2.07+2.17*K-D.spin)*1.78,D.pitch+=I*(1.99+se*1.166+K*1.06+D.vortex)*D.sign,D.roll+=I*(1.24+ie+k(D.age*6.19)),D.x+=D.dx*I,D.y+=D.dy*I,D.z+=D.dz*I,D.y>D.fall+.28&&D.age<.54)return;const me=No(D.x,D.z),le=_e(D.x,D.z);D.fall=O(me,le),D.y<=D.fall+.009&&D.dy<=0?((D.y<D.fall-.28||ae(D.x-D.homeX,D.z-D.homeZ)>13)&&(D.x=D.homeX,D.z=D.homeZ),c(D)):D.age>14&&(D.x=D.homeX,D.z=D.homeZ,c(D))}function _(D){const G=a.actor,I=G.pos,Y=a.r.cam.position,Z=a.time,K=o.air.active,X=a.zone==="surface",ie=D<=1e-4||C<0,se=ie?0:D;C=Z;const te=G.tip(-1.18,F),ne=G.mood,ce=G.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(ne),me=!ie&&ce?ee(22,q.distanceTo(te)/D):0;!ie&&P.distanceToSquared(I)<1.21?L.subVectors(I,P).multiplyScalar(1/D):L.setScalar(0);const le=ee(16,L.length()),ve=L.x/(le||1),xe=L.z/(le||1),ye=ne==="dodge"||ne==="lunge"?1.53:.74,ue=E(1-K.wet*.46-K.frost*.81);se&&v&&M(se);const ge=G.mat.uniforms.uLeaf.value;v?ge.set(v.x,v.y,v.z,v.size):ge.w=0,R=V=0;const Ve=.5*o.sceneTarget.height*o.cam.projectionMatrix.elements[5];for(const De of t){const{mesh:qe,leaves:ze,x:Fe,z:Oe,y:ke,data:Se}=De,Xe=ae(Fe-Y.x,Oe-Y.z);if(qe.visible=X&&Xe<44&&W(ke-Y.y)<32,!qe.visible)continue;const Ft=o.quality===0?.51:o.quality===1?.81:1,As=O(.1,Xe-De.reach*.92),We=Ve*.094/As,[Js,Ao]=De.ranges[We>13?0:We>5?1:2];qe.geometry.setDrawRange(Js,Ao);const At=qe.geometry.instanceCount=fe(ze.length*Ft*j(44,23,Xe)),M0=Se.array;for(let bi=0;bi<At;bi++){const de=ze[bi],Po=de.x-I.x,eo=de.z-I.z,yi=Po*Po+eo*eo,Tr=de.y-I.y;if(se&&de!==v&&(de.air||de.rest<12||!i.has(de))){for(const wt of s){const Pt=de.x-wt.x,Lt=de.z-wt.z,Ps=Pt*Pt+Lt*Lt;if(Ps>=wt.radius**2||W(de.y-wt.y)>(wt.radius<1?.46:1.74))continue;const Ls=Math.sqrt(Ps)+.043,Pa=wt.power*j(1,.04,Ls/wt.radius)*(.48+de.seed*.72),j0=wt.side*E(1-Ls/wt.radius,.42,1);N(de,(Pt-Lt*j0)/Ls+wt.vx*.69,(Lt+Pt*j0)/Ls+wt.vz*.69,Pa*ue,j0)}if(yi<9&&W(Tr)<2.31){if(me>3.42){const wt=H1(de.x,de.z,q.x,q.z,te.x,te.z),Pt=de.x-U(q.x,te.x,wt),Lt=de.z-U(q.z,te.z,wt),Ps=ae(Pt,Lt,(de.y-U(q.y,te.y,wt))*.623);if(Ps<1.63){const Ls=j(1.63,.03,Ps)*me*se*2.21*ue;N(de,Pt*.41+(te.x-q.x)*3.4,Lt*.41+(te.z-q.z)*3.4,Ls,ne==="reverse"?-1:1)}}if(le>.91&&W(Tr)<ye&&yi<ye*ye){const Pt=xe*Po-ve*eo<0?-1:1,Lt=se*j(ye,0,Math.sqrt(yi))*le*(1.28+ye*.63)*ue;N(de,ve+Pt*xe*2.1,xe-Pt*ve*2.1,Lt,Pt)}}if(de.air)$(de,Z,se,ke,K.wind);else if(de.liquid){de.rest+=se;const wt=de.x,Pt=de.z;de.x+=se*(.083+.143*k(Z+de.seed*4)),de.z+=se*(.214+.49*de.seed);const Lt=_e(de.x,de.z);Lt<No(de.x,de.z)||W(Lt-de.fall)>.6?(de.x=wt,de.z=Pt,c(de),de.liquid=!1):(de.fall=Lt,de.y=Lt+.032+.02*k(de.z*2.61+de.x*1.77-Z*2.37),de.theta+=se*.43),de.rest>19&&(de.x=de.homeX,de.z=de.homeZ,c(de))}else de.sky&&(de.rest+=se,de.rest>2.1+7.3*de.seed&&!i.has(de)&&l(de,ke))}de.air&&V++;const K0=bi*8;let Lo=de===v&&!G.model.visible?0:de.size;de.sky&&(Lo*=de.air?j(0,.21,de.age):1-j(1.17+7.3*de.seed,2.1+7.3*de.seed,de.rest)),!de.air&&K.frost>.35&&(Lo*=1-j(.31,.94,K.frost-.39*de.seed)),M0[K0]=de.x,M0[K0+1]=de.y,M0[K0+2]=de.z,M0[K0+3]=Lo,M0[K0+4]=de.theta,M0[K0+5]=de.pitch,M0[K0+6]=de.roll,M0[K0+7]=de.air?1:0}Se.clearUpdateRanges(),At>0&&Se.addUpdateRange(0,At*8),Se.needsUpdate=!0,R+=At}P.copy(I),q.copy(F),s.length=0}return{update:_,signal:H,invite:S,get carried(){return v},get active(){return R},get aloft(){return V}}}const w8=`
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
}`,k8=Dt+`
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
}`,Kf={blending:Ad,blendSrc:Fd,blendDst:Td,transparent:!0,depthWrite:!1,side:ot,forceSinglePass:!0},x1=16748068,w1=8316159,ho=16767626,ih=16184807,Nt=oe(29087),Be=a=>a*(2*Nt()-1),nh=()=>y(Be(1),Nt(),Be(1)),Ee=(a,e)=>U(a,e,Nt()),k1=new mt,Dl=2048;function Rn(a){return new cs(new Float32Array(Dl*a),a).setUsage(Bt)}class z8{constructor(e){this.g=e;const t=new Ji;t.setAttribute("position",st([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",st([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=Dl,this.seeds.array.fill(-50);const s=new Pe({...Kf,uniforms:e.r.uniforms,vertexShader:w8,fragmentShader:k8});this.obj=Zs(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=Rn(4);flags=Rn(4);origins=Rn(3);velocity=Rn(3);color=Rn(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,n=y(),r=0,c=1,l=1,h=0){const f=this.ix;this.ix=(f+1)%Dl,k1.set(s).multiplyScalar(l),this.seeds.setXYZW(f,this.g.time+h,i,o,c),this.flags.setXYZW(f,t,r,Nt()*B,Nt()),this.origins.setXYZ(f,e.x,e.y,e.z),this.velocity.setXYZ(f,n.x,n.y,n.z),this.color.setXYZ(f,k1.r,k1.g,k1.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const z1=73,S8=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,M8=`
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
}`;class Rl{constructor(e,t,s,o){this.a=t,this.hero=s,this.cold=o;const i=[];for(let r=1;r<z1;r++){const c=r*2;i.push(c-2,c-1,c,c-1,c+1,c)}this.geo.setIndex(i),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const n=new Pe({...Kf,uniforms:{uColor:{value:this.color}},vertexShader:S8,fragmentShader:M8});this.m=Zs(this.geo,n,e,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}a;hero;cold;poses=[];p=new Jt(new Float32Array(z1*6),3).setUsage(Bt);uv=new Jt(new Float32Array(z1*4),2).setUsage(Bt);geo=new t0;color=new mt;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1,this.lastTime=0}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",n=t==="lunge"||t==="riposte",r=t==="burst"||t==="wheel",c=i?.381:n?.227:r?.231:.247,l=i?.695:n?.643:r?.84:.624,h=this.a.sword&&(i||n||r||t==="light"||t==="reverse")&&s>c&&s<l,f=o?.203:.135;if(h&&e-this.lastTime>.0061){const d=this.a.tip(-.181),p=this.a.tip(n?-1.247:o?-1.56:-1.144),u=this.poses[0];if(u&&e-u.time<.097&&u.a.distanceToSquared(d)<1.63){const m=u.b.clone().sub(u.a),g=p.clone().sub(d),v=Math.min(13,Math.ceil(m.angleTo(g)/.127)),b=g.length();for(let x=1;x<v;x++){const w=x/v,z=u.a.clone().lerp(d,w),S=m.clone().lerp(g,w).setLength(b).add(z);this.poses.unshift({a:z,b:S,time:U(u.time,e,w)})}}else u&&(this.poses.length=0);this.poses.unshift({time:e,a:d,b:p}),this.lastTime=e,this.color.set(this.hero?o||this.cold()?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>z1||this.poses.length&&this.poses[this.poses.length-1].time<e-f;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:d,a:p,b:u},m)=>{const g=(e-d)/f;this.p.setXYZ(2*m,p.x,p.y,p.z),this.p.setXYZ(2*m+1,u.x,u.y,u.z),this.uv.setXY(2*m,0,g),this.uv.setXY(2*m+1,1,g)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class j8{constructor(e){this.g=e,this.waves=Xf(e.r.effects,e.actor,e.battle),this.wake=Wh(e.r.effects,!0),this.leaves=x8(e),this.showers=Cu(e),this.air=new z8(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new Rl(e.r.effects,t,t===e.actor,()=>e.s.weapon==="river"))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new mt(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=O(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const n=y(Be(1),Be(.924)+.423,Be(1)).normalize().multiplyScalar(s*Ee(.28,1.16));this.air.point(e,1,Nt()>.56?t:ho,Ee(.017,.047),Ee(.18,.49),n,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}scaleSparks(e,t){const s=t>=.96,o=s?74:31,i=e.clone();for(let n=0;n<o;n++){const r=Nt()*B,c=Ee(.45,s?3.93:2.35)*t,l=Ee(.096,s?2.19:1.21)*t,h=Ee(.027,.053);i.copy(e),i.x+=h*k(r),i.z+=h*T(r),i.y+=.006;const f=Ee(.0029,.0091),d=y(k(r)*c,l,T(r)*c),p=Nt()>.31?16756024:16739097,u=Ee(.11,.461),m=(l+Math.sqrt(l*l+.11772))/9.81,g=m<u&&(!s||Math.abs((h+m*c)*T(r))<.127&&Math.abs((h+m*c)*k(r))<.31);this.air.point(i,1,p,f,g?m:u,d,-9.81,1,3.72),g&&(i.addScaledVector(d,m),i.y=e.y+.002,d.multiplyScalar(.336),d.y+=.078,this.air.point(i,1,x1,f*.78,ee(u-m,.137),d,-9.81,.92,2.8,m))}this.air.point(e,0,x1,s?.271:.16,.133,y(),0,.928,2.08),s&&this.glow(e,x1,.657)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,n=this.air,r=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?ho:t==="parry"||t==="perfect"||t==="clash"?w1:x1;t==="execute"&&(r.y+=1.14),this.sparks(r,l,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(r,l,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&n.point(r,4,ih,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&o>.32&&Ce(r,this.g.r.cam.position)<19&&this.scaleSparks(r,o),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,h=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(r,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const u of["footL","footR"]){const m=l.actor.socket(u,y(0,-.096,-.047));m.y=r.y,l.r.shelter.mark(m,l.actor.yaw,l.time)}}const f=l.zone==="surface"&&h.frost>.31,d=l.zone==="surface"&&h.wet>.4,p=t==="step"?f?5:2:t==="dodge"?15:7;for(let u=0;u<p;u++){const m=nh().multiplyScalar(.62);d&&!f?n.point(r,1,11982577,Ee(.008,.019),Ee(.1,.27),m,-4.6,.47):n.point(r,2,f?16120575:15257514,Ee(.1,.414),Ee(.19,.57),m,-.4,t==="step"?f?.31:.14:.32)}}if(t==="splash"){const l=this.g.zone==="surface"&&r.x*r.x+r.z*r.z<1.1;l||(r.y=this.g.world.c.water(r.x,r.z)+.072);const h=c.uWakes.value,f=E(o*.82+this.g.actor.speed*.063,.46,1.63);l?c.uPlunge.value.set(r.x,r.z,this.g.time,f):h[this.waterIndex++%h.length].set(r.x,r.z,c.uTime.value,f),n.point(r,5,11334655,1.14*f,.51,y(),0,.48);for(let d=0;d<Math.ceil(22*f);d++){const p=nh().multiplyScalar(Ee(.65,2.35)*f);p.y=Math.abs(p.y)*.68+Ee(.28,1.3)*f,n.point(r,d%4?1:2,d%3?14086655:14811135,Ee(.013,.047)*f*(d%4?1:2.6),Ee(.192,.43),p,-9.8,d%4?.84:.41)}}if(t==="warning"&&(n.point(r,0,16723993,1.23,.53,y(),0,.57,1.65),n.point(r,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=y(r.x,r.y+.92,r.z),h=t==="burst",f=h?68:t==="spell"?16:22;for(let d=0;d<f;d++){const p=d*2.399963,u=h?Ee(2.8,7.39):Ee(.74,3.64),m=y(T(p)*u,Be(1.7),k(p)*u),g=l.clone().addScaledVector(m,.096);n.point(g,1,Nt()>.67?16771257:9436654,Ee(.008,.021),Ee(.213,.59),m,-2.65,.84,2.25,(h?.481:.158)+Nt()*.17)}this.glow(l,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",h=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?ho:w1,f=t==="take"?13:l?48:86;for(let d=0;d<f;d++){const p=y(Be(.67),Ee(.36,2.14),Be(.67)),u=y(Be(.37),Nt()*(l?1.35:.48),Be(.37));n.point(r.clone().add(u),l?1:4,h,l?Ee(.007,.025):Ee(.032,.24),Ee(.49,1.51),p,l?-1.74:-.392,.78,1.72,Ee(0,.46))}!l&&t!=="take"&&this.glow(r,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,n=o.cam.position,r=e.zone,c=E(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),r==="surface"&&e.world.cranes.update(t,i);const l=o.quality,h=o.uniforms.uDay.value,f=l>1?1:l===1?.71:.43;if(r!==this.lastZone){this.lastZone=r,s.clear();for(const d of this.ribbons)d.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const v of this.ribbons)v.update(t);const d=e.actor,p=d.phase,m=d.sword&&(d.mood==="lunge"||d.mood==="riposte")?j(.177,.313,p)*j(.722,.456,p):0;this.waves(),this.wake(t,d.model,o.cam,.92,.59,1,m*.751,!1,m>0?d.tip(-1.084,this.edge):void 0);const g=r==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const b of e.markers.entries){if(!b.body.visible||Ce(b.pos,n)>24||b.q.zone!==r)continue;const x=b.q.kind,w=b.pos;if(x==="herb"||x==="ore"||x==="chest"&&!e.s.opened.includes(b.q.id)){if(Nt()>(x==="chest"?.881:.823)){const z=w.clone().add(y(0,x==="ore"?.42:x==="herb"?.63:.907,0)),S=x==="herb"?15204279:ho;s.point(z,4,S,.167,.691,y(0,.094,0),0,.84,1.76),s.point(z,0,S,.387,.882,y(0,.072,0),0,.219,1.38)}}else if(x==="seal"||x==="blade"||x==="circle"||x==="eye"){const z=x==="seal",S=x!=="circle"||e.s.circles.includes(b.q.id),M=w.clone().add(y(Be(.39),.19,Be(.39))),q=z?16733484:S?w1:ho;Nt()>.31&&s.point(M,4,q,z?.062:.084,1.36,y(Be(.16),.96,Be(.16)),-.29,1,2.16),z&&(s.point(M,2,2365472,.612,1.57,y(Be(.137),.767,Be(.14)),0,.518),s.point(M,0,16739361,.052,.811,y(Be(.317),.936,Be(.317)),-.52,1.02,1.93),Nt()>.51&&s.point(M,0,15877156,1.06,.773,y(0,.31,0),0,.19,1.38))}}const v=y(i.x+Be(9.41),i.y+Nt()*6,i.z+Be(9.31));if(g)s.point(v,4,w1,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const b=h<.72;s.point(v,b?4:0,b?13168497:ho,b?.115:.054,Ee(2.7,5.36),y(.36,Be(.25),.092),0,b?.81:.51,2.3),b&&s.point(v,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!g){if(this.oven+=c,this.oven>=.023/f&&Ce(n,o.uniforms.uFlame.value)<46){this.oven=0;const b=o.uniforms.uFlame.value.clone().add(y(Be(.599),-.228,Be(.122)-.417));s.point(b,1,16759380,Ee(.004,.012),Ee(.55,.94),y(Be(.24),Ee(.79,1.65),.124),-.71,1.17,2.03),Nt()>.69&&s.point(y(13.1+Be(.25),12.51,-6.71+Be(.25)),2,12964822,Ee(.061,.213),Ee(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/f){this.chimney=0;for(const v of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])Ce(v,n)<122&&s.point(v,2,12829110,1.83+Nt()*1.08,Ee(4.69,6.88),y(-.63+Be(.27),1.14+Be(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/f){this.mist=0;for(const v of vr){if(Ce(n,v)>85)continue;const b=y(v.x+Be(v.w*.47),v.bottom+.02,v.z+4.1+Be(1.82));s.point(b,6,15398911,Ee(1.13,3.83),1.67,y(Be(1.1),2.76+Be(1.21),1.37),-1.38,.22),s.point(b,5,13823487,Ee(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let x=0;x<4;x++)s.point(b,1,ih,.043,.76,y(Be(2.19),Ee(2.2,3.91),Ee(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const v=nr(e.s);if(v&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const b=v.x-i.x,x=v.z-i.z,w=ae(b,x),z=(3.6-this.travel)%1.21,S=E(z/1.21)*ee(w,8.31),M=k(z*B)*.34;if(w>.1){const q=i.x+(b*S-x*M)/w,F=i.z+(x*S+b*M)/w,P=y(q,E(e.world.c.support(q,F)+1.07,i.y-.69,i.y+3.11)+.42*k(z*3.13),F);s.point(P,4,ho,.118,.73,y(Be(.21),.31,Be(.21)),0,1,3.9),s.point(P,0,ho,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const q8=[0,2,4,7,9],$o=a=>146.83238*2**(Math.floor(a/5)+q8[(a%5+5)%5]/12),T8=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],F8=[0,-2,-1,-3,0,-2,-4,0],A8=$l.flatMap(a=>qs(a,2)),Qo=(a,e,t,s=.08)=>a.setTargetAtTime(e,t,s);class P8{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=oe(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let r=0;r<2;r++){const c=o.getChannelData(r);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),n=i.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=this.rnd()*2-1;for(const[r,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=r,h.Q.value=c;const f=e.createStereoPanner();f.connect(this.ambient);const d=this.bus(f,0);l.connect(h).connect(d),l.start(0,this.rnd()*3),this.bands.push({vol:d,pan:f})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,n,r,c,l=!1){const h=this.ctx,f=h.createGain(),d=h.createStereoPanner();d.pan.value=E(r,-1,1),t.connect(f).connect(d).connect(c);const p=f.gain;p.setValueAtTime(0,s),p.linearRampToValueAtTime(n,s+i),l?(p.linearRampToValueAtTime(.81*n,s+o*.69),p.linearRampToValueAtTime(0,s+o)):p.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,n,r="sine",c=this.effects,l=.004,h=!1){const f=this.ctx.createOscillator();return f.type=r,f.frequency.setValueAtTime(t,e),f.frequency.exponentialRampToValueAtTime(s,e+ee(.18,o*.8)),this.envelope(f,f,e,o,ee(o*.3,l),i,n,c,h),f}air(e,t,s,o,i,n,r=.8,c=this.effects,l=.014){const h=this.ctx,f=h.createBufferSource();f.buffer=this.white,f.playbackRate.value=.82+this.rnd()*.38;const d=h.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+o*.72),d.Q.value=r,f.connect(d),this.envelope(f,d,e,o,ee(o*.5,l),i,n,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=$o(e),n=o/i-.5,r=Math.floor(n),c=n-r;t=s.createBuffer(1,Math.floor(o*(2.8+ee(1,220/i))),o);const l=t.getChannelData(0);let h=0;for(let p=0;p<r;p++)h+=l[p]=.37*(this.rnd()*2-1)+.4*k(B*p/n)+.18*k(2*B*p/n)+.12*k(3*B*p/n);h/=r;for(let p=0;p<r;p++)l[p]-=h;let f=0;const d=Math.exp(-1.94/i);for(let p=r;p<l.length;p++){const u=l[p-r]*(1-c)+(l[p-r-1]||0)*c;l[p]=(u+f)*.5*d,f=u}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const n=this.ctx,r=n.createBufferSource();r.buffer=this.string(t),r.detune.value=(this.rnd()-.5)*4,this.envelope(r,r,e,r.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=$o(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const n=this.ctx.createGain();n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(n);for(const[r,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*r,o*r,s,c,.31,"sine",this.music,.085,!0);n.connect(l.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,n=this.effects){for(const[r,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*r;this.tone(e,h*1.007,h,s*l,c*o,i,"sine",n)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,n=F8[i],r=T8[i],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,n+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,$o(n),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=n+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,$o(l),$o(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,$o(5+i%4),3.3,.029,-.32,this.music);else{const l=r[o];if(l>=0){const h=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let f=1;for(;o+f<16&&r[o+f]<0;)f++;h&&o+f<18&&this.reed(e,l,ee(f+.05,4)*c),(!h||f>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(o===14&&i%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,n+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,n=t-o.z;return E((i*T(s)+n*k(s))/O(2,ae(i,n)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",n=s.prefs,r=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-j(-.1,.31,k((s.s.hour-6)*B/24)),l=i?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),Qo(this.master.gain,n.volume,t,.04),Qo(this.effects.gain,n.sound*.91,t,.04),Qo(this.music.gain,n.music*(r?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),Qo(this.ambient.gain,n.ambience*(r?1:.48),t,.19),Qo(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,c);let f=0,d=0,p=0,u=0;if(i)f=.67;else{let x=1/0;for(const w of A8){const z=o.distanceToSquared(w);z<x&&(x=z,d=this.pan(w.x,w.z))}f=1-j(3.3,19,Math.sqrt(x));for(const w of vr){const z=ae(Ce(o,w),o.y-E(o.y,w.bottom,w.top)),S=1-j(2,59,z);S>p&&(p=S,u=this.pan(w.x,w.z))}}const m=i?0:1-j(2,12,ae(Ce(o,{x:13.2,z:-10.1}),o.y-13)),g=s.ride.active&&s.mode==="play"?s.ride.speed:0,v=(i?.65:1+ee(1.53,O(0,o.y-13)*.022)+g*1.87)*(.91+.12*k(t*.59)+.15*k(t*.934)+.14*k(t*.21)),b=(x,w,z)=>{const S=this.bands[x];Qo(S.vol.gain,w,t,.18),Qo(S.pan.pan,z,t,.1)};if(b(0,.143*v+p*.36,.21*k(t*.43)),b(1,.055*v+p*.16,-.51),b(2,.012*v+f*.081+g*.169,g>.1?s.ride.bank:d),b(3,p*.39+m*.126,p>m?u:this.pan(13,-10)),b(4,.067*p+.041*f,u*.71),b(5,.152*l,-.47),b(6,.134*l,.46),b(7,.043*l,-.52),b(8,.027*l,.67),t>this.nextWild){const x=this.rnd()*1.48-.74;if(!i&&!h&&l<.59)if(c<.53){const w=1570+this.rnd()*1190,z=Math.floor(2+this.rnd()*4);for(let S=0;S<z;S++){const M=w*(.88+this.rnd()*.22),q=t+.164*S;this.tone(q,M*.9,M*1.21,.102,.012,x,"sine",this.ambient,.025,!0),this.tone(q+.071,M*1.21,M*.94,.081,.01,x,"sine",this.ambient,.006,!0)}}else for(let w=0;w<9;w++)this.tone(t+w*.094,4520,4820,.057,.008,x,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,x,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,x,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||c>.5?2.6:7.25)}if(t>this.nextDrip){const x=this.rnd()*1.8-.9;f>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*f,d+x*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,x,.83,this.ambient,.001),m>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*m,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const n=E(s,.22,1.84)/(1+i*.092+i*i*.0023),r=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(u,m=.09,g=.8,v=0)=>this.strike(r+v,u*l,g,m*n,c),f=(u,m,g=.25,v=0)=>this.tone(r+v,u*l,u*.33,g,m*n,c),d=(u,m,g,v,b=.008,x=0,w=.74)=>this.air(r+x,u*l,m,g,v*n,c,w,this.effects,b),p=(u,m=.111,g=.1)=>u.forEach((v,b)=>this.pluck(r+b*m,v,g*n,c,this.effects));switch(e){case"step":case"land":case"jump":{const u=at(t.x,t.z),m=u&&u.name!=="stone",g=this.g.zone==="surface"&&!u&&we(t.x,t.z)<.44&&ae(t.x,t.z)>10,v=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,f(m?178:137,.133*v,.14),m&&(h(344,.021,.124),f(243,.081,.1,.039)),d(g?2750:1651,510,.19,(g?.26:.186)*v,.005),this.air(r+.036,g?3900:2400,940,.17,.082*n*v,.14*this.alternate,.96,this.effects,.017);break}case"cord":d(238,127,.152,.33,.011,0,2.07),d(3480,649,.239,.236,.016,.023,1.14);for(let u=0;u<4;u++)d(836+184*u,319,.083,.138-.017*u,.008,.059+u*.027,2.7);this.tone(r+.026,251,189,.124,.048*n,c);break;case"splash":d(820,3215,.43,.44,.034);for(let u=0;u<5;u++)this.tone(r+.026*u,320+u*114,1121+u*113,.099,.044*n,c);break;case"swing":case"strong":case"dodge":case"wind":{const u=e==="strong",m=u?1.52:1;d(176/m,2320,.322*m,.85,.092*m,.016,1.57),d(1150,112,.38*m,.58,.051,.129*m),e!=="dodge"&&h(1524,.032,.5,.134*m),u&&f(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const u=e==="burst";d(270,4230,u?.93:.69,.57,.16,.011,1.78),d(2183,121,u?1.49:.87,.66,.135,.159),f(135,.29,u?1.6:.75,.28),p(u?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),u&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":f(173,.48,.32),d(1780,189,.292,.78,.003),d(2730,810,.13,.37,.003,.028),e==="hurt"?f(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(f(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const u=e==="forge",m=e==="perfect"||e==="parry";d(4150,1390,.26,u?.34:.68,.003),h(u?854:m?1191:693,m?.166:u?.087:.132,m?1.91:.72),f(u?336:177,u?.081:.235),m&&(h(741,.09,1.7,.048),d(3110,175,.81,.427,.13));break}case"break":case"fall":f(155,.256,.65),d(2146,186,.71,.44,.01);for(let u=0;u<6;u++)h(385+718*this.rnd(),.037,.38,u*.038);break;case"return":case"draw":d(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":p(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(d(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":p(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),d(620,3640,.86,.14,.27),h($o(5),.064,2.6,.18);break;case"alert":case"warning":f(214,.195,.487),d(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":d(1300,3870,.22,.169,.04),p([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":d(2470,980,.074,.106,.002),this.tone(r,e==="lock"?1050:720,680,.107,.056*n,c);break;default:d(915,390,.27,.17)}}}class L8{index=-1;time=0;start=0;lens=new Ta;player=y();lamp=y();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new Aa(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new Gf(e.r,t,e.world.land)}this.double.equipment(e.s.gear,e.s.weapon)}draw(e,t){const s=this.double,o=this.follow,{r:i,world:n}=e,r=zs[this.index],c=this.time+=t,l=c-this.start,h=i.cam,f=this.lens.copy(h),d=E((1.21-h.aspect)/.47),p=i.gl.domElement.width,u=i.gl.domElement.height,m=e.actor.model.visible;this.player.copy(i.uniforms.uPlayer.value),this.lamp.copy(i.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const g of i.effects.children)g.visible&&g!==n.clouds&&(g.visible=!1,this.hidden.push(g));try{i.cam=f,this.pending&&(this.pending=!1,s.pos.set(r.x,n.land.support(r.x,r.z),r.z),s.yaw=r.yaw,o.reset(r.yaw,r.pitch),s.pose(0));const g=k(l*.22);s.look=.12*k(1.07*c+.6),s.pose(t),o.yaw=r.yaw+.052*g,o.range=r.range+.46+.094*k(c*.53),o.shift=.89,o.pitch=r.pitch-.018+.011*k(.41*l),o.fov=r.fov+1.2,o.frame(t),f.setViewOffset(p,u,-p*.132*(1-d),u*(.037+.186*d),p,u),f.updateMatrixWorld(),n.update(r.hour),n.cranes.update(e.time+c,s.pos),i.shelter.begin(),i.shelter.feet(s,f.position);for(const v of e.people.all)i.shelter.feet(v.a,f.position);i.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=m,i.cam=h,i.uniforms.uPlayer.value.copy(this.player),i.uniforms.uLantern.value.copy(this.lamp);for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}const C8=`
attribute vec3 shape;
uniform float age,power;
varying vec4 line;
void main(){
   vec2 corner=uv*2.-1.;
   vec4 center=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);
   if(shape.z<0.){
      float radius=(.127+.193*power)*(.65+.35*smoothstep(.0,.063,age));
      center.xy+=corner*radius;
      line=vec4(corner,age/.149,-1.);
   }else{
      float t=max(0.,age-shape.y*.016);
      float d=t/shape.x;
      float tail=mix(.004,.023,shape.y)*(1.-smoothstep(.14,.91,d));
      float tick=max(0.,t-(1.-uv.y)*tail);
      vec3 offset=position*((1.-exp(-tick*3.83))*.261);
      offset.y-=5.8*tick*tick;
      vec3 v=mat3(viewMatrix)*(position*exp(-tick*3.83)-vec3(0.,11.6*tick,0.));
      vec2 side=normalize(vec2(-v.y,v.x)+.00001);
      center.xyz+=mat3(viewMatrix)*offset;
      float width=(.00176+shape.z*.00273)*(.38+.62*uv.y);
      center.xy+=side*width*corner.x;
      line=vec4(corner,d,shape.y);
   }
   gl_Position=projectionMatrix*center;
}`,D8=`
varying vec4 line;
uniform float power;
void main(){
   float t=line.z,amount=0.;
   float white=0.;
   if(line.w<0.){
      float radius=length(line.xy);
      float d=abs(line.y-.193*line.x);
      float ray=(.43+.038*power)*exp(-d*163.)*(1.-smoothstep(0.,1.,radius));
      amount=(exp(-radius*6.)*.491+ray+exp(-radius*34.)*1.86)*(1.-smoothstep(.05,1.,t));
      white=exp(-radius*12.);
   }else{
      float profile=(1.-abs(line.x))*smoothstep(-1.,.631,line.y);
      amount=profile*(1.-smoothstep(.256,1.,t))*(.64+.47*line.w);
      white=max(.0,.64-t);
   }
   vec3 flame=mix(vec3(1.15,.524,.13),vec3(.57,.86,1.),power);
   gl_FragColor=vec4((flame+white*.75)*amount,.231*amount);
}`;function R8(a){const e=new t0,t=[],s=[],o=[],i=[],n=oe(805);for(let d=0;d<=108;d++){const p=d*4,u=B*n(),m=.7+Math.pow(n(),1.76)*8.41,g=k(u)*m*.61,v=T(u)*m+.94,b=(n()-.5)*m*1.71,x=.099+.317*n(),w=n(),z=d?n():-1;for(let S=0;S<4;S++)t.push(g,v,b),s.push(S%2,S>>1),o.push(x,w,z);i.push(p,p+1,p+2,p+1,p+3,p+2)}e.setAttribute("position",new l0(t,3)),e.setAttribute("uv",new l0(s,2)),e.setAttribute("shape",new l0(o,3)),e.setIndex(i);const r={value:1},c={value:1},l=new vt(e,new Pe({uniforms:{age:r,power:c},vertexShader:C8,fragmentShader:D8,transparent:!0,premultipliedAlpha:!0,side:ot,depthWrite:!1,depthTest:!0,forceSinglePass:!0}));return l.name="演武 · 交锋",l.visible=!1,l.frustumCulled=!1,l.renderOrder=19,a.add(l),{signal:d=>{d.name!=="parry"&&d.name!=="clash"&&d.name!=="impact"||(l.position.copy(d.at),c.value=d.name==="parry"?1:0,r.value=0,l.visible=!0)},step:d=>{r.value+=d,r.value>.469&&(l.visible=!1)}}}const _t=(a,e,t,s,o,i,n,r)=>({title:a,key:e,seconds:t,angle:s,span:o,hint:i,form:n,detail:r}),Ma=[_t("三式连斩","attack",2.73,.717,2.78,"J · J · J","连按轻击","顺斩后反手回切，第三剑借转身之势下劈。可在收势前提前输入下一剑。"),_t("蓄力重斩","heavy",2.68,-.848,2.89,"长按 K，松开","蓄力后松开重击","重心先沉，剑过肩头。蓄力越久，斩落时的伤害和破势越高。"),_t("裂石","art",1.92,1.12,2.36,"F","剑技 · 裂石","压低剑尖，前脚蹬出，一剑直取中线。按 C 在裂石与回风间切换。"),_t("回风","art",2.19,.352,2.57,"F","剑技 · 回风","跨步转腰，剑随身走，横扫四周。身陷重围时可用此招打开退路。"),_t("流泉诀","spell",2.01,1.18,2.31,"Z","施放法术","左手结诀，引水气向前疾射。锁定远处的对手，可以隔空出手。"),_t("千川","burst",2.66,-.317,2.87,"X","剑意满时发动","剑意盈满，水势随剑铺开。两次回旋相接，留意转身后的第二道剑浪。"),_t("闪避","roll",1.99,1.014,2.39,"方向 + L","方向与闪避","前脚蹬地，贴地掠出。敌招将至时闪开，可触发无隙。原地闪避会向后撤。"),_t("慢走","stroll",3.92,1.14,2.229,"2 · W","切换步态后向前","脚跟先着地，脚尖最后离地。按 2 或 CapsLock 切换慢走与慢跑。"),_t("慢跑","up",3.67,1.284,2.34,"W","向前移动","脚步轻快，肩与胯反向转动。松开方向键，观察接步与停稳。"),_t("疾跑","run",3.41,1.102,2.49,"W + Shift","向前并长按疾跑","身体前倾，落脚后迅速蹬离。默认长按 Shift 疾跑，轻按闪避。"),_t("腾跃","jump",2.287,1.176,3.247,"空格","跳跃","起跳时前腿抬膝，落地以屈膝缓冲。可以在助跑后起跳。"),_t("格挡","guard",2.18,1.366,2.517,"按住 Q","长按防御","正面接招，削减所受伤害。留意体力和架势，避免连续硬接重击。"),_t("出鞘","draw",3.34,-.672,2.567,"V · V","拔剑后再收剑","手先握紧剑柄，再顺着剑鞘拔出长剑。再按一次收剑归鞘。"),_t("退步","roll",1.946,-1.137,2.587,"L","原地闪避","松开方向键后闪避。上身护住中线，向后撤出剑锋所及之处。"),_t("卸势","guard",2.19,1.413,2.653,"轻点 Q","迎击瞬间防御","看准对手由蓄势转为出招的一刻，迎着剑锋按下防御。卸势可令对手失衡。"),_t("破势追击","guard",2.684,1.33,2.749,"Q · J","卸势后接轻击","陪练的架势将满。卸势使其破势，靠近后轻击可接追击。")],V8=a=>a.art==="blade"?2:3,Xo=120;class E8{moveX=0;moveZ=0;lookX=0;padLook=0;gamepad=!1;joyRun=!1;tap;hold;release;hit=e=>e===this.tap;down=e=>e===this.hold;up=e=>e===this.release;sample(e,t,s){const o=Ma[e],i=t-43,n=e>=7&&e<=9;if(this.tap=this.hold=this.release=void 0,i===0&&e<14&&(this.tap=o.key),e===11&&i>=0&&i<153&&(this.hold="guard"),e===12&&i===166&&(this.tap="draw"),e>=14){const r=s.all[0];r.timeToHit<=.124&&s.parry<=0&&(this.tap="guard"),e===15&&r.state==="exposed"&&r.clock>.123&&!s.current&&(this.tap="attack")}e===0&&(i===42||i===96)&&(this.tap="attack"),e===1&&(i>=0&&i<111?this.hold="heavy":i===111&&(this.release="heavy")),this.moveZ=Number(n&&i>=0&&t<(o.seconds-.89)*Xo||e===6&&i>=0&&i<24),e===9&&this.moveZ&&(this.hold="run")}}const U8={yaw:A,heading:A,reset(){},frame(){},jolt(){}},g2=[1,.5,.25];class B8{constructor(e,t){this.actor=t;const s=new t2,o=new Hf;s.floor=s.terrain=()=>0,s.water=()=>-1;const i=r2();i.assist=!1,this.battle=new $f(e,null,t,s,this.keys,U8,this.snapshot,i,o),o.onSignal=n=>{this.sparks.signal(n),!this.rewinding&&!this.paused&&this.sound?.(n)},this.stage.name="演武 · 剑迹",this.waves=Xf(this.stage,t,this.battle),this.ribbon=new Rl(this.stage,t,!0,()=>this.snapshot.weapon==="river")}actor;stage=new V0;sparks=R8(this.stage);battle;keys=new E8;ribbon;waves;ticks=0;overflow=0;rewinding=!1;controls;snapshot=Yi();id=-1;speed=0;paused=!1;sound;opponent;incoming;get partner(){return this.battle.all[0]?.a}prepareDuel(){const{battle:e}=this;if(this.id===11||this.id>=14){if(!this.opponent){const o=this.opponent=new Nf(e.r,this.actor.model.parent,{name:"演武陪练",id:"practice",kind:"duelist",range:5,x:0,z:1.732,zone:"surface"},0);o.a.floor=e.c.sole,this.incoming=new Rl(this.stage,o.a,!1,()=>!1);const{uniforms:i}=this.actor.mat;o.a.mat.defines={STAGE:1};for(const n of["studioMap","lightToNDC","keyDir"])o.a.mat.uniforms[n]=i[n]}e.all[0]=this.opponent}else e.all.length=0,this.opponent&&(this.opponent.a.model.visible=!1);if(e.sync(!0),this.incoming?.clear(),!e.all.length)return;const t=e.all[0],s=t.a;s.model.visible=!0,s.previewPose(!0),s.pos.copy(t.spawn),s.yaw=0,s.speed=s.walk=0,s.pose(0),t.aggro=!0,t.attack="light",t.start("wind",.731),t.hp=t.maxHp=512,this.id===15&&(t.guard=t.maxGuard-8,t.cooldown=2.17)}get active(){return this.id>=0}get current(){return this.id}get lesson(){return Ma[this.id]}get time(){return this.ticks/Xo}get total(){return Math.round(this.lesson.seconds*Xo)}get exact(){return this.ticks}select(e,t){if(e===this.id)return;this.id=e,this.pending=-1,this.paused=!1,this.snapshot=Yi();const s=this.snapshot;s.gear=[...t.gear],s.weapon=t.weapon,s.school=t.school,s.skills=[...t.skills],s.level=t.level,s.element=t.element,s.art=e===3?"flow":"blade",this.actor.equipment(s.gear,s.weapon),this.battle.s=s,this.actor.floor=this.battle.c.sole,this.stage.visible=!0,this.start()}stop(){this.opponent&&(this.opponent.a.model.visible=!1),this.battle.cancel(),this.actor.floor=void 0,this.actor.previewPose(!1),this.id=-1,this.controls=void 0,this.stage.visible=!1,this.ribbon.clear(),this.paused=!1,this.speed=0,this.overflow=0}start(){const e=this.battle;this.sparks.step(1),this.ticks=this.overflow=0,this.snapshot.charge=this.snapshot.mp=100,this.snapshot.hp=200,this.snapshot.parries=this.snapshot.finishers=0,this.prepareDuel(),e.strolling=!1;const t=this.id<7||this.id===11||this.id>=13;e.forceDraw=t,this.actor.previewPose(t),this.ribbon.clear(),this.waves()}advance(){this.sparks.step(1/Xo),this.keys.sample(this.id,this.ticks,this.battle),this.battle.tick(1/Xo),this.ticks++,this.ribbon.update(this.time),this.partner&&this.incoming?.update(this.time),this.waves()}pending=-1;seek(e){this.paused=!0,this.overflow=0,this.pending=-1;const t=Math.round(E(e,0,this.total));t<this.ticks&&this.start(),this.rewinding=!0;try{for(;this.ticks<t;)this.advance()}finally{this.rewinding=!1}this.report()}play(){this.ticks>=this.total&&this.paused&&this.start(),this.paused=!this.paused,this.report()}again(){this.pending=-1,this.paused=!1,this.start(),this.report()}mount(e){const t=o=>e.querySelector(o),s=t(".form-time");this.controls={seek:s,clock:t(".form-clock"),state:t(".form-state"),hold:t(".form-play")},s.max=String(this.total),s.onpointerup=s.onchange=()=>s.blur(),s.oninput=()=>{this.paused=!0,this.pending=s.valueAsNumber},this.report()}draw(e){if(this.pending>=0&&this.seek(this.pending),!this.paused){for(this.overflow+=e*Xo*g2[this.speed];this.overflow>=1;){if(this.overflow--,this.ticks>=this.total){const t=this.overflow;this.start(),this.overflow=t}this.advance()}this.report()}}report(){if(!this.controls)return;const{seek:e,clock:t,state:s,hold:o}=this.controls,{actor:i,battle:n}=this,r=n.current,c=f=>f.toFixed(2);e.value=String(this.ticks),e.style.setProperty("--progress",(100*this.ticks/this.total).toFixed(3)+"%");const l=this.paused?"继续":"暂停";o.textContent!==l&&(o.textContent=l),t.textContent=c(this.time)+" / "+c(this.total/Xo)+" 秒";let h="起势";if(this.id===10)h=i.airborne?i.fallSpeed>0?"腾起":"落下":this.time<.36?"起势":"落地";else if(this.id===12)h=i.armed?"拔剑":this.time>.49?"还剑":"起势";else if(this.id===11)h=n.damage>0?"接招":i.guard?"格挡":"起势";else if(this.id>=14&&i.mood!=="riposte")h=n.s.parries>0?this.id===15?"破势":"卸势":n.parry>0?"迎击":"观势";else if(i.mood==="riposte")h="追击";else if(i.charge>0)h="蓄力";else if(i.mood==="dodge")h=i.phase<.16?"蹬地":i.phase<.53?"闪身":"落步";else if(r){const f=r.kind==="light"?"一式":r.kind==="reverse"?"二式":r.kind==="finish"?"三式":"";h=f+(r.times>0?" · 再击":r.hit?i.phase<.69?" · 发力":" · 收剑":" · 起手"),f||(h=h.slice(3))}else this.id>=7&&i.speed>.031?h=i.speed.toFixed(1)+" 米 / 秒":this.time>.41&&(h="收势");s.textContent!==h&&(s.textContent=h)}}const G8=["X · X · X","长按 RT，松开","RB","RB","LT","方向键左","方向 + B","按下 LS","左摇杆","左摇杆 + LS","A","按住 LB","收剑 / 拔剑","B","轻点 LB","LB · X"],ah=["剑法","剑法","剑技","剑技","法术","绝技","身法","步法","步法","步法","身法","防守","剑法","身法","防守","反击"],In=[[0,1,2,3,4,5,14,15],[7,8,9,10,6,13,11,12]],Pc=In.flat(),O8=(a,e)=>Pc[jt(Pc.indexOf(a)+e,Pc.length)],Zf=a=>'<i aria-hidden="true" class="form-glyph" style="mask-position:'+a%4*100/3+"% "+Math.floor(a/4)*100/3+'%"></i>';function W8(a,e,t){const s=Ma[a],o=In[0].includes(a)?0:1,i=["剑术","身法"].map((h,f)=>Ae("lesson-"+In[f][0],h,"form-category"+B0(f===o))).join(""),n=In[o].map(h=>Ae("lesson-"+h,Zf(h)+"<b>"+Ma[h].title+"</b><small>"+ah[h]+"</small>","form-row"+B0(h===a))).join(""),r=In[o].indexOf(a),c=e?G8[a]:t?s.form:s.hint,l=e||t?s.detail.replace("按 C 在裂石与回风间切换。","在装备页切换剑技。").replace("按 2 或 CapsLock 切换慢走与慢跑。","").replace("默认长按 Shift 疾跑，轻按闪避。",""):s.detail;return'<div class="form-stage stage"></div><div class="form-list">'+z0("演武 · 招式录")+'<div class="form-groups">'+i+"</div>"+n+'</div><section class="form-legend"><div><span>'+ah[a]+"</span><small>第"+"一二三四五六七八"[r]+"式</small></div><h2>"+s.title+'</h2><div class="form-input">'+c+"</div><p>"+l+'</p></section><section class="form-transport"><div><span class="form-state"></span><span class="form-clock"></span></div><input type="range" min="0" max="1000" value="0" step="1" aria-label="演武进度" class="form-time"></section>'}function H8(a,e,t){const s=(o,i,n)=>Ae(o,(e?"":"<kbd>"+i+"</kbd>")+n,"command");return'<footer class="folio-commands form-commands"><div>'+s("earlier","↑","上一式")+s("later","↓","下一式")+s("retreat","←","退一帧")+s("advance","→","进一帧")+"</div><div>"+s("hold",a?"A":"↵",'<span class="form-play">暂停</span>')+s("tempo","X",g2[t].toString()+" 倍速")+s("repeat","Y","重演")+s("back",a?"B":"Esc","返回")+"</div></footer>"}class N8{slot=6;item=13;close=!1;gear=[];showing=0;target=y();grip={at:y(),dir:y(),face:y()};centre=y(0,.958,0);span=2.074;pitch=.092;reset(e){this.showing=0,this.centre.set(0,e==="realm"?.462:e==="gear"?.958:1.2,0),this.span=e==="realm"?1.478:e==="gear"?2.074:1.35,this.pitch=e==="realm"?.157:e==="gear"?.092:.096}select(e,t,s){return this.item=t,this.slot=e,this.close=s,this.close?t===11?1.797:[.642,.108,-1.049,-.753,-.633,-.532,.165][e]:0}atSide(e,t){const{b:s}=e,o=Q(.376+.035*k(t*.971),-.317+.038*T(t*.86),-.087),i=y(-.294+.018*k(.741*t),.871+.008*T(1.471*t),-.213+.012*k(1.318*t));ma(e,!1,i.sub(y().copy(ha).applyQuaternion(o)),o,1,.23);const n=Q().copy(s.hip.quaternion).multiply(s.body.quaternion).invert(),r=s.scabbard;r.quaternion.copy(n).multiply(o).multiply(Q(-A*.5,0,.095)),r.scale.set(.877,.825,.868);const c=e.socket("handL",y().copy(ha));r.position.copy(s.body.worldToLocal(c)).add(y(0,.112,0).applyQuaternion(r.quaternion)),n.copy(r.quaternion).invert().multiply(n);const l=y(.061*k(t*2.13),-1,.047*T(t*1.574)).normalize().applyQuaternion(n);s.tassel.quaternion.setFromUnitVectors(y(0,-1,0),l);const h=e.mat.uniforms;h.uGrasp.value.y=.985,h.uFace.value.z-=.067,h.uFace.value.x-=.109,s.upperR.rotation.z-=.068,s.foreR.rotation.x+=.084,s.handR.rotation.x-=.071,e.fitSleeves()}pose(e,t,s,o,i){const n=t==="realm",r=t==="gear",c=r&&this.close&&this.slot===6;c?e.carry.progress>.728&&(this.showing=E(this.showing+i*2.314)):this.showing=E(this.showing-i*3.89);const l=j(0,1,this.showing),h=.021*k(o*1.26)+.015*T(o*.67);e.tilt=n?0:U(-.034+h,-.203+.027*k(o*1.441),l),e.look=l*.163+(n?0:.036)*k(o*.61),t==="arts"&&(e.tilt-=.103,e.look+=.236);for(let d=0;d<6;d++)this.gear[d]=r&&d===this.slot?qt[this.item]?.name??s.gear[d]:s.gear[d];const f=r&&this.slot===6?this.item===14?"river":"old":s.weapon;if(e.equipment(this.gear,f),e.steel=f==="river"?.21:0,e.armed=c||this.showing>0,e.action(n?"rest":"idle",1),!n&&!e.armed&&!e.sword&&e.movement.repose.exhibit(i,Ge(A-e.yaw)),e.pose(i,!0),t==="arts"&&this.atSide(e,o),l>0&&e.sword){const{at:d,dir:p,face:u}=this.grip;d.set(.105+.024*k(o*.94),.079+.016*k(o*1.52),-.387+.017*T(o*1.12)),p.set(-.611+.052*k(o*1.197),.811+.053*T(o*1.153),-.118-.036*k(o*.623)),u.set(.375*k(o*1.89),.273*k(o*1.93),-1),e.carry.overhead(e,.48,l,this.grip),e.carry.tassel(e,i);const m=e.mat.uniforms;m.uGrasp.value.y=U(m.uGrasp.value.y,1,l),m.uFocus.value.x=U(m.uFocus.value.x,.003-.006*k(o*1.143),l),m.uFocus.value.y=U(m.uFocus.value.y,-.004+.004*k(o*.94),l)}e.finishPose(i)}frame(e,t,s){let o=2.074,i=.092;const n=this.target.set(0,.958,0);if(t==="realm")n.y=.462,o=1.478,i=.157;else if(t==="arts")n.y=1.183,o=1.371,i=.069;else if(this.showing>0||this.close&&this.slot===6){const c=j(.061,.979,this.showing);e.model.localToWorld(n.set(-.174*c,.958+.496*c,-.237*c)),o=U(2.074,1.809,c),i=.077}else if(this.close)switch(this.slot){case 0:e.socket("head",n.set(0,.078,.009)),o=.587,i=.063;break;case 1:e.socket("body",n.set(0,.191,0)),o=.866;break;case 2:e.socket("foreL",n.set(0,-.18,0)),o=.474,i=.058;break;case 3:n.set(0,.316,.013),o=.812,i=.146;break;case 4:n.set(0,.16,.068),o=.617,i=.253;break;case 5:this.item===11?e.socket("tassel",n.set(.031,-.11,.021)):e.socket("charm",n.set(0,this.item===12?-.058:0,0)),o=this.item===11?.431:.307,i=.037;break}const r=1-Math.exp(-9.27*s);this.centre.lerp(n,r),this.span=he(this.span,o,9.27,s),this.pitch=he(this.pitch,i,8.2,s)}}const $8=`
varying vec3 world;
void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Q8=`
uniform highp sampler2DShadow studioMap;
uniform mat4 lightToNDC;
uniform sampler2D tStone,tGrain;
uniform vec3 toe[2],heel[2],keyDir,center;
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
    vec2 p=world.xz-center.xz;
    vec2 st=world.xz*1.251+vec2(.33,.59);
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
}`;function rh(a,e,t,s){const o=[y(),y()],i=[y(),y()],n={center:{value:y()},studioMap:{value:e},lightToNDC:{value:t},keyDir:{value:s},tStone:{value:a.maps.crag},tGrain:{value:a.maps["crag.nor"]},toe:{value:o},heel:{value:i}},r=new vt(new Ts(2.26,2.2),new Pe({uniforms:n,vertexShader:$8,fragmentShader:Q8,transparent:!0,depthWrite:!1}));return r.name="石坪 · 鞋底接触",r.rotation.x=-Math.PI/2,r.position.y=.004,{mesh:r,fit:l=>{r.position.set(l.pos.x,.004,l.pos.z),n.center.value.copy(l.pos);for(let h=0;h<2;h++){const f=h===0?"footL":"footR";l.socket(f,o[h].set(0,-.094,-.146)),l.socket(f,i[h].set(0,-.099,.026))}}}}const ch=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,I8=`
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
 }`,Y8=`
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
 }`;function _8(a,e,t){const s=oe(2029),o={value:0},i=new Pe({uniforms:{...t,tStone:{value:a.maps.crag},tBump:{value:a.maps["crag.nor"]}},vertexShader:ch,fragmentShader:I8,side:ot}),n=(r,c,l)=>{for(let h=0;h<c;h++){const f=c===1?0:.004+s()*.004,d=B/c,p=r.map(([b,x])=>new Vt(b,x)),u=new Ld(p,c===1?120:16,h*d+l+f,d-2*f),m=u.getAttribute("position"),g=c>1?(s()-.5)*.005:0;for(let b=0;b<m.count;b++){const x=b<p.length||b+p.length>=m.count;m.setY(b,m.getY(b)+g-(x&&c>1?.007:0)+(s()-.5)*.0018)}u.computeVertexNormals();const v=new vt(u,i);v.name="静台 · 石座",e.add(v)}};n([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),n([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[r,c,l,h,f]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const d=new vt(new Ts(c,l),new Pe({uniforms:{seconds:o,kind:{value:r}},vertexShader:ch,fragmentShader:Y8,transparent:!0,depthWrite:!1,side:Pd}));d.position.set(0,h,f),r===2&&(d.rotation.x=-A*.5),d.renderOrder=2+r,d.name="静台 · 流岚",e.add(d)}return o}function lh(a){const e=new Pe({vertexShader:a.vertexShader,uniforms:a.uniforms,side:ot,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});return e.allowOverride=!1,e}const Vn=y(-.67,.85,1.07).normalize();class X8{canvas=document.createElement("canvas");gl;camera=new Ta(31,1,.12,16);light=new pr(-1.2,1.2,1.2,-1.2,.05,7);scene=new _n;pedestal=new V0;actor;clock=0;angle=0;target=0;scale=1;active="";fitting=new N8;secondFloor;floor;zoom=1;shadow;depth;partnerDepth;lightToNDC=new Tt;mist;home=0;elevation=0;lift=0;practice;renderer;constructor(e){this.renderer=e,this.gl=new Eh({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new Aa(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new ra(2048,2048,ca);s.compareFunction=Uh,s.magFilter=s.minFilter=qo,this.shadow=new ns(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Vn}}),this.depth=lh(t),this.scene.add(this.pedestal),this.mist=_8(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Vn}}),this.floor=rh(e,s,this.lightToNDC,Vn),this.scene.add(this.floor.mesh);const o=this.canvas,i=new Map,n=()=>{const[r,c]=i.values();return c?Math.max(8,Math.hypot(r.x-c.x,r.y-c.y)):0};o.onpointerdown=r=>{i.size>=2||(i.set(r.pointerId,{x:r.clientX,y:r.clientY}),o.setPointerCapture(r.pointerId),r.preventDefault())},o.onpointermove=r=>{const c=i.get(r.pointerId);if(!c)return;const l=n(),h=r.clientX-c.x,f=r.clientY-c.y;if(c.x=r.clientX,c.y=r.clientY,l)this.scale=E(this.scale*n()/l,.81,1.49);else{const d=5.57/Math.max(240,o.clientWidth);this.target+=h*d,this.elevation=E(this.elevation+.247*d*f,-.282,.451)}},o.onpointerup=o.onpointercancel=o.onlostpointercapture=r=>{i.delete(r.pointerId)},o.ondblclick=()=>{this.target+=Ge(this.home-this.target),this.scale=1,this.elevation=0},o.addEventListener("wheel",r=>{this.scale=E(this.scale-r.deltaY*74e-5,.81,1.49),r.preventDefault()},{passive:!1})}orbit(e,t,s){this.canvas.isConnected&&(this.target+=t*e*3.41,this.scale=E(this.scale-e*s*.81,.81,1.49))}dismiss(){this.practice?.active&&(this.practice.stop(),this.active="")}mount(e,t,s=6,o=13,i=!1,n=-1,r){if(n<0&&this.dismiss(),n>=0&&r){let p=this.practice;p||(p=this.practice=new B8(this.renderer,this.actor),this.scene.add(p.stage));const u=n!==p.current;p.select(n,r),u&&(this.fitting.select(6,13,!1),this.lift=this.elevation=0,this.scale=this.zoom=1,this.angle=this.target=this.home=p.lesson.angle),this.active=t,p.mount(e.closest(".folio")),e.append(this.canvas);return}const c=this.fitting,l=this.active!==t,h=c.close,f=c.slot!==s||c.close!==i||s===5&&c.item!==o,d=c.select(s,o,t==="gear"&&i);e.classList.toggle("is-close",t==="gear"&&i),this.home=d,l?(this.lift=this.elevation=0,this.actor.movement.reset(),this.actor.action(t==="realm"?"rest":"idle",1),this.actor.armed=!1,this.actor.guard=0,this.actor.pose(0),this.active=t,this.angle=this.target=d,this.scale=this.zoom=1,c.reset(t)):t==="gear"&&f&&((i||h)&&(this.target+=Ge(d-this.target)),this.scale=1,this.elevation=0),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:n,light:r,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),f=Math.round(l.width*h),d=Math.round(l.height*h);if(!f||!d)return;(s.width!==f||s.height!==d)&&o.setSize(f,d,!1);const p=this.active;if(!p)return;const u=p==="realm",m=p==="gear",g=this.practice?.active?this.practice:void 0;this.clock+=e,this.mist.value=this.clock,this.angle=he(this.angle,this.target,13,e);const v=this.fitting;if(g){g.draw(e);const C=g.lesson,R=g.current>=7,V=g.current,H=g.time,N=V===0?j(.59,1.14,H)*(1-j(1.36,1.989,H)):V===1?j(.116,.536,H)*(1-j(1.57,2.23,H)):0;v.centre.copy(i.pos),v.centre.y=R?.927:[.947,.956,.913,.921,.863,.914,.855][V]+.447*N,v.centre.z+=R?.081:[.108,.294,.401,.108,.335,.036,-.138][V],v.span=C.span+(V===3?.261:V===4?.127:0)+(V===0?.556:.521)*N,v.pitch=R?.081:.094,g.partner?(v.centre.lerp(g.partner.pos,.5),v.centre.y=.981):V===10?(v.centre.y=1.531,v.span=3.61):V===12?(v.centre.y=1.039,v.centre.z+=.035):V===13&&(v.centre.z-=.128)}else i.yaw=A+(u?0:m?-.153:.39)+.013*k(this.clock*.77)-this.angle,v.pose(i,p,t,this.clock,e),v.frame(i,p,e);this.zoom=he(this.zoom,this.scale,13,e);const{centre:b,span:x}=v;this.lift=he(this.lift,this.elevation,11,e);const w=Math.max(g||v.close&&(v.slot===3||v.slot===4)?.047:-.27,this.lift+v.pitch);n.aspect=f/d,n.zoom=this.zoom;const z=x*.5/Math.tan(n.fov*A/360),S=g?this.angle:0,M=z*T(w);n.position.set(b.x-M*k(S),b.y+z*k(w),b.z+M*T(S)),n.lookAt(b),n.updateProjectionMatrix();const q=u?.462:.941,F=g?.partner,P=F?b:i.pos,L=F?2.236:1.2;r.right!==L&&(r.left=r.bottom=-L,r.right=r.top=L,r.updateProjectionMatrix()),r.position.copy(Vn).multiplyScalar(3.54),r.position.x+=P.x,r.position.z+=P.z,r.position.y+=q,r.lookAt(P.x,q,P.z),r.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),o.setRenderTarget(this.shadow),g&&(g.stage.visible=!1),this.secondFloor&&(this.secondFloor.mesh.visible=!1),this.pedestal.visible=this.floor.mesh.visible=!1,c.overrideMaterial=this.depth,F&&(F.model.material=this.partnerDepth??=lh(F.mat)),o.render(c,r),F&&(F.model.material=F.mat),this.pedestal.visible=u,this.floor.mesh.visible=m||!!g,g&&(g.stage.visible=!0),(m||g)&&this.floor.fit(i),F&&!this.secondFloor&&(this.secondFloor=rh(this.renderer,this.shadow.depthTexture,this.lightToNDC,Vn),this.scene.add(this.secondFloor.mesh)),this.secondFloor&&(this.secondFloor.mesh.visible=!!F,F&&this.secondFloor.fit(F)),c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,n)}}const vs=(a,e,t,s="")=>'<div class="stat-line">'+If(a)+e+"<span>"+t+s+"</span></div>",K8=(a,e,t="",s="")=>Ae(a,e,"coin "+t,!0,s);function Jf(a,e=!1){const t=Kp(a),s=["root","force","step","spirit","eye"],o=f4.map((r,c)=>vs(s[c],c4[r],t[c])).join(""),i=vs("heart","气血",Zt(a))+vs("leaf","体力",_s(a))+vs("spirit","法力",R0(a))+vs("shield","架势",ya(a)),n=vs("sword","攻击",c2(a))+vs("shield","防御",g4(a))+vs("burst","暴击率",Zi(u4(a)*100,1),"%")+vs("art","暴击伤害",Zi(m4(a)*100,1),"%")+vs("guard","削架",Zi(cl(a)*100,1),"%");return'<aside class="character-sheet">'+z0(e?"战斗属性":"基础属性")+(e?n:o)+z0("四条资源")+i+"</aside>"}function Z8(a,e,t,s){const o=a.level<4?0:a.level<8?1:2,i=["初期","中期","后期"],n=["炼气","筑基","金丹","元婴","化神"],r=a.level<10?E(a.xp/xa(a)):1;let c="";for(let u=0;u<10;u++){const m=(161+u*24.22222222222222)*Math.PI/180,g="left:"+(217+Math.cos(m)*181)+"px;top:"+(217+Math.sin(m)*181)+"px";c+='<i class="bead'+(u<a.level?" lit":"")+(u===a.level-1?" current":"")+'" style="'+g+'" title="炼气 '+(u+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(a.level-1+r)/9)+' 360"/></svg>',f=n.map((u,m)=>K8("tier-"+m,u,(m?"sealed":"enlightened")+(s===m?" pointed":""),u+(m?" · 后续境界":" · 当前境界"))).join(""),d=s>0?"<b>"+n[s]+" · 未开启</b>须先修至"+n[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":a.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",p=Sa("<b>灵根共鸣</b>"+al.map((u,m)=>Ae("element-"+m,"<b>"+u+"</b>"+v4[m],"element"+B0(a.element===m))).join("")+Ae("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+_f(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+f+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+a.level+' 层</div><div class="phases">'+i.map((u,m)=>'<span class="'+(m===o?"now":m<o?"before":"")+'"><i></i>'+u+"</span>").join("")+'</div><div class="exp-head">修为<span>'+a.xp+" / "+(a.level>=10?"圆满":xa(a))+'</span></div><div class="exp-track"><i style="width:'+100*r+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+z0("灵根")+'<div class="root-pair">'+Ae("roots",'<span class="hex-bead">'+(a.element===0?jr(7):rs(["surge","spring","leaf","flame","stone"][a.element]))+"</span>主灵根 · "+al[a.element]+"<small>灵根共鸣</small>","root-icon")+Ae("closedRoot",'<span class="hex-bead">'+rs("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+Sa(d,"benefits")+"</section>"+Yf(a)+Jf(a,e)+(t?p:"")}function J8(a,e,t,s){const o=P1.concat("武器").map((g,v)=>{const b=v===6,x=Kl(a,Math.min(5,v)),w=b?a.weapon==="old"?13:14:x.icon,z=b?ba(a.weapon):x.name;return Ae("slot-"+v,Ms(w,"gear")+"<span><small>"+g+"</small>"+z+"</span>","gear-slot"+B0(e===v))}).join(""),i=e===6,n=h4(e),r=l4(a,e);n.includes(t)||(t=r);const c=g=>g<13?qt[g].name:ba(g===13?"old":"river"),l=g=>g===13||g===14&&Me(a,"riverSword")||g<13&&br(a,qt[g]),h=qt[t],f=t===r?"已装备":l(t)?"换上":"尚未取得",d=i?"淬炼 +"+(t===13?a.oldRank:a.waterRank):P1[e],p=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,u=g=>i?"攻击 "+c2({...a,weapon:g===13?"old":"river"}):fa(qt[g].stat,qt[g].n),m=n.map(g=>Ae("garment-"+g,Ms(i?g:qt[g].icon,"gear")+(l(g)?"":"<em>"+rs("lock")+"</em>")+(r===g?"<small>◆</small>":""),"item-cell"+B0(g===t),!0,c(g))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+z0("衣装与佩剑")+o+'</div><section class="gear-alts">'+z0(P1[e]||"佩剑")+'<div class="gear-cells">'+m+"</div>"+Sa((t===r?"":'<span class="try">'+(i||e===5?"试佩":"试穿")+"</span>")+"<small>"+d+"</small><b>"+c(t)+'</b><div class="gilt">'+u(t)+"</div>"+(r!==t?'<div class="faint">当前　'+u(r)+"</div>":"")+'<div class="item-desc">'+p+"</div>"+(l(t)?"":'<div class="known">出处　'+(i?"井底暗河":h.source)+"</div>")+Ae("wear",f,"gilt-btn",l(t)&&t!==r),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+a.level+" 层</div>"+Jf(a,!s)+'<div class="weapon-foot">'+z0("剑技 · "+yl(a.art))+Ae("stance","切换为"+(a.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const e9={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},ed=[3,1,7,14,4,15,12],t9=[0,1,2,3,4,5,6,7,8,9,10,13];function s9(a,e,t,s){const o=s?250:530,i=414;let n="",r="";const c=d=>{const p=jo[d];return[s?(.5+Math.sign(p.x-50)*.39)*o:p.x*o/100,p.y*i/100]},l=sn(a,e),h=d=>l&&da(a,e,d),f=d=>l&&Jl(a,e,d);for(const[d,p]of jo.entries()){if(s&&!t9.includes(d))continue;const u=I1(e,d),[m,g]=c(d);for(const q of d===13&&s?[10]:p.parent){const[F,P]=c(q),L=h(d)?"live":f(d)?"possible":"",C="M"+F+" "+P+"L"+m+" "+g;n+='<path class="'+L+'" d="'+C+'"/>',L&&(n+='<path class="live shimmer" style="animation-delay:-'+d*.891+'s" d="'+C+'"/>')}const v=d===10,b=h(d),x=f(d),w=d===t,z=v?ed[e]:e9[u.icon]??2,S=u.short?u.name+"<br>"+fa(u.bonus,u.n):s&&d===13?"终极绝技":u.name,M=(u.short?"tiny ":"")+(v?"core ":"")+(b?"lit":x?"possible":"dim")+(w?" lit-focus":"");r+='<div class="vertex" style="left:'+m+"px;top:"+g+'px">'+Ae("talent-"+d,jr(z)+(x?"":"<em>"+rs("lock")+"</em>")+"<small>"+S+"</small>",M,!0,u.name+" · "+fa(u.bonus,u.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+n+"</svg>"+_f(o*.5,i*.4,93)+r+"</div>"}function o9(a,e,t,s){const o=$0.map(([v,b],x)=>(x===0?"<div>武学 · 流派</div>":x===3?"<div>法术 · 修派</div>":"")+Ae("branch-"+x,v+" · "+b+(a.school===x?"<small>主攻</small>":sn(a,x)?"":rs("lock")),"branch"+B0(e===x))).join(""),i=sn(a,e),n=I1(e,t),r=da(a,e,t),c=i&&Jl(a,e,t),l=a.skills.filter(v=>v.startsWith(e+"-")).length,h=i?r?a.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",f=t===0?$0[e][2]:fa(n.bonus,n.n),d=r?"已习得":c?"消耗技能点 1":"需先习得 "+n.parent.filter(v=>!da(a,e,v)).map(v=>I1(e,v).name.split(" · ").at(-1)).join("、"),p=i?d:rl[e],u=(i&&t>0?"习得后常驻生效。":"")+$0[e][3],g=[yl(a.art),"流泉诀","千川",Xl[a.school]].map((v,b)=>Ae("move-"+b,"<span>"+(b===3?jr(ed[a.school]):Zf(b?b+3:a.art==="blade"?2:3))+"</span><small>"+v+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+z0("流派与修派")+o+"</div>"+Sa("<b>"+$0[e][0]+" · "+$0[e][1]+"</b>已激活节点　"+(l+Number(i))+" / "+jo.length+"<br>"+$0[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+z0("功法天赋树")+Ae("study","演武","gilt-btn study-link")+"</div>"+s9(a,e,t,s)+Yf(a)+Sa("<b>"+n.name+'</b><div class="gilt">'+f+'</div><div class="node-lock">'+p+'</div><div class="node-effect"><span>【功法效果】</span>'+u+"<span>【主攻加成】</span>"+$0[e][2]+'</div><div class="choice-pair">'+Ae("learn",h,"gilt-btn",!!(c&&(!r||a.school!==e)))+Ae("school",a.school===e?"已主攻":"设为主攻","gilt-btn",i&&a.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+yl(a.art)+'</div><div class="arsenal">'+g+"</div>","node-info")}const i9=(a,e)=>[(a.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+Zi(4.6*Y1(a),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+b4(a)+"，调息 "+Zi(5.9*Y1(a),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",Xl[a.school]+" · "+$0[a.school][2]][e],yt=(a,e,t,s,o,i,n,r)=>({name:a,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:n,quick:r}),G1=["道具","材料","装备","卷册","信物"],td=["默认","数量","品阶"],n9=["凡品","良品","珍品","逸品","仙品"];function Ri(a,e,t){const s=[yt("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),yt(xo[0],1,a.doses,0,2,"服用后回复 "+Math.round(59*hl(a))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),yt(xo[1],2,a.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),yt(xo[2],3,a.balm,0,1,"服用后回复 "+Math.round(32*hl(a))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),yt(xo[3],4,a.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),yt("行路札记",5,a.seen.length,0,1,"石井村十三景，已记下 "+a.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),yt("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),yt("青心草",7,a.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),yt("赤铜矿",8,a.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),yt("铜钱",9,a.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),yt("灵晶",10,a.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),yt("精魄",11,a.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=n=>({...yt(ba(n===13?"old":"river"),n,1,2,n===13?1:4,n===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:n});s.push(o(13)),Me(a,"riverSword")&&s.push(o(14));for(const n of qt.filter(r=>br(a,r)))s.push({...yt(n.name,n.icon,1,2,n.token?3:1,fa(n.stat,n.n)+`
`+n.desc,n.source),gear:!0,wear:qt.indexOf(n)});s.push({...yt("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),Me(a,"page")&&s.push(yt("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),Me(a,"record")&&s.push(yt("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(yt("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),Me(a,"letter")&&!Me(a,"letterDone")&&s.push(yt(Me(a,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),Me(a,"letterDone")&&s.push(yt("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(Me(a,"ember")||a.chapter>=5)&&s.push(yt("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(n=>n.kind===e);return t&&i.sort((n,r)=>t===1?r.quantity-n.quantity:r.rarity-n.rarity),i}function dr(a,e){return e.quick!==void 0?a.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&a.gear[5]===e.name:e.wear>=13?e.wear===(a.weapon==="old"?13:14):a.gear.includes(e.name)}const sd=a=>a.quick!==void 0?"使用":a.wear!==void 0||a.icon===0?"装备":a.kind===3?"参悟":a.kind===4||a.icon===5?"翻阅":"检视";function a9(a,e,t,s,o){const i=G1.map((u,m)=>Ae("group-"+m,rs(["pack","stone","coat","scroll","gem"][m]),"item-type"+B0(m===e),!0,u)).join(""),n=Ri(a,e,s),r=jt(t,n.length),c=n[r],l=Array.from({length:16},(u,m)=>{const g=n[m];if(!g)return'<div class="item-cell"></div>';const v=Ms(g.icon,g.gear?"gear":"relics"),b=g.quantity>0?g.quantity:"—";return Ae("item-"+m,v+"<span>"+b+"</span>"+(dr(a,g)?"<small>"+(g.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+g.rarity+B0(m===r),!0,g.name)}).join(""),h=e2.map((u,m)=>Ae("quick-"+m,Ms(m+1)+"<small>"+a[u]+"</small>","swift"+(a.quick===m?" active":""),!0,xo[m])).join(""),f=dr(a,c),d='<div class="item-quality rare'+c.rarity+'">'+n9[c.rarity]+"</div>"+z0(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+Kn(a):"")+"<br>"+G1[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(f?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+Ae("use",sd(c),"gilt-btn")+(c.quick!==void 0?Ae(f&&c.quick?"craft":"prepare",f?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!f||!!c.quick):"")+"</div>",p=Ae("inspect",Ms(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+Ae("priorGroup","‹","turn")+i+Ae("nextGroup","›","turn")+'</div><div class="group-name">'+G1[e]+'</div><div class="item-grid">'+l+"</div>"+Ae("sort",rs("sort")+"排序　"+td[s],"sort-items")+'<div class="belt">'+Ae("group-0",Ms(a.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+d+'</div><div class="exhibit-shadow"></div>'+p+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+p+"<b>"+c.name+"</b>"+Ae("inspect","收起","gilt-btn")+"</div>":"")}const Vl=["游记","头目","异众","人物","山川志","纪行"],r9=["main","spring","herbs","letter","vista"],Ht=(a,e,t,s,o,i="",n=!1)=>({name:a,picture:e,tag:t,verse:s,body:o,foot:i,hidden:n}),c9=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function O1(a,e){switch(e){case 0:return r9.map((t,s)=>{const o=Qs(a,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+a.seen.length+" / 13":"支线 · 石井村";return{...Ht(J4[t],[10,11,12,13,14][s],o.goal,c9[s],o.text,i),quest:t}});case 1:return[Ht("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),Ht("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",a.chapter<3)];case 2:return[Ht("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),Ht("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),Ht("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),Ht("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),Ht("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[Ht("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),Ht("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),Ht("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),Ht("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),Ht("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",a.chapter<4)];case 4:return Ke.map((t,s)=>({...Ht(t.name,s,"人界 · 石井村",a.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",a.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",a.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[Ht("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+a.seen.length+` / 13
归元阵　`+a.circles.length+` / 6
开启宝箱　`+p3.filter(t=>a.opened.includes(t.id)).length+" / "+p3.length+`
破敌　`+a.victories+`
卸势　`+a.parries+`
完美闪避　`+a.dodges+`
处决　`+a.finishers,"主灵根 · "+al[a.element]),Ht("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),Ht("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function l9(a,e,t,s){const o=O1(a,e),i=jt(t,o.length),n=o[i],r=n.quest,c=r&&a.target===r,l=o.map((v,b)=>Ae("entry-"+b,(v.hidden?"？？？":v.name)+(v.quest===a.target?"<i>◆</i>":v.site&&a.seen.includes(Ke[b].id)?"<i>·</i>":""),"record"+B0(b===i))).join(""),h=Vl.map((v,b)=>Ae("chapter-"+b,(e===b?"▾　":"　")+v,"chapter"+B0(e===b))+(e===b?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),f=n.hidden?"未录":n.name,d=n.hidden?"行至山门再记。":n.tag,p=n.hidden?"":Ms(n.picture,e===4?"landprints":"etching"),u=Ae("unroll",'<div class="parchment"><strong>'+f+"</strong><span>"+d+"</span><i>石井<br>村志</i>"+p+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),m=n.hidden?"此人尚未现身。":n.body,g=r&&Qs(a,r).dest?Ae("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?Ae("forget","停止追踪","gilt-btn"):""):n.site?Ae("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+z0("影神图 · "+Vl[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+z0(f)+'<div class="poem">'+(n.hidden?"":n.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+m.replace(/\n/g,"<br>")+"</div>"+(n.hidden?"":'<div class="book-foot">'+n.foot+"</div>")+(r?'<div class="entry-tag">'+d+"</div>":"")+'<div class="record-actions">'+g+"</div>"+Ae("unroll",Qf("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+u+'<div class="inscription"><b>'+f+"</b>"+m+"</div>"+Ae("unroll","合拢长卷","gilt-btn")+"</section>":u)}const Lc=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],h9=["pad","monitor","settings","audio","text","compass","folder"],Ko=(a,e,t,s,o)=>({key:a,name:e,desc:t,values:s,labels:o}),ss=(a,e,t)=>Ko(a,e,t,[!1,!0],["关闭","开启"]),i0=(a,e,t,s=0,o=1,i=.05,n=100)=>({key:a,name:e,desc:t,band:[s,o,i,n]}),L0=(a,e,t,s)=>({key:a,name:e,desc:s,read:t}),hh=["轻量","均衡","精细","极致"],fh=a=>a.r.gl.domElement.width+" × "+a.r.gl.domElement.height;function Cc(a,e,t){switch(a.prefs,e){case 0:return[L0("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),i0("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),ss("inverted","纵向反转","反转环视时镜头的上下方向。"),ss("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),i0("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),i0("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),Ko("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),ss("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),i0("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[L0("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),L0("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),L0("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),L0("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),L0("resolution","渲染分辨率",fh(a),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),Ko("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),ss("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...i0("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},i0("shake","镜头抖动","降低受击时的画面晃动。"),i0("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[Ko("quality","画面品质","控制阴影、草木与体积光。精细、极致在设备支持时启用多重采样，改善发丝和远景边缘。手动更改会关闭自动调节。",[0,1,2,3],hh),ss("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+hh[a.r.quality]+"。"),Ko("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),i0("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),i0("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),i0("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),i0("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),L0("resolution","渲染分辨率",fh(a),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[i0("volume","主音量","调整游历、菜单与战斗的总音量。"),i0("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),i0("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),i0("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),L0("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[ss("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),ss("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),ss("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),ss("showFps","性能信息","显示帧率与当前渲染分辨率。"),ss("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[Ko("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),Ko("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),ss("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[L0("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[L0("slot","游历时长",a.saved?V1(a.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[L0("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...a.saved?[L0("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],L0("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class f9{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return Cc(this.g,this.group,this.inGame)}choose(e){this.group=jt(e,Lc.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return Zi(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?rs("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||Cc(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=jt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,n)=>i.classList.toggle("paper",n===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[jt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=jt(this.row,t.length);const s=t[this.row],o=Lc.map((r,c)=>Ae("prefs-"+c,rs(h9[c])+r,"prefs-group"+B0(c===this.group))).join(""),i=t.map((r,c)=>{const l=Ae("option-"+c,r.name,"pref-label")+'<div class="option-value">'+this.value(r)+"</div>";return(r.header?z0(r.header):"")+'<div data-row="'+c+'" class="option-row'+B0(c===this.row)+'">'+l+"</div>"}).join(""),n=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:Cc(e,2,this.inGame)[3])+"</div>"+Ae("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+Ae("exit",rs("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+z0(Lc[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+n}}class d9{constructor(e){this.g=e,this.prefs=new f9(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;lesson=-1;leaveStudy(){this.lesson=-1,this.studio?.dismiss()}trial(e){if(this.lesson<0)return!1;const t=e==="up"?"earlier":e==="down"?"later":e==="left"?"retreat":e==="right"?"advance":e==="burst"||e==="attack"?"tempo":e==="capture"||e==="interact"&&this.g.input.gamepad?"repeat":e==="confirm"||e==="jump"||e==="interact"?"hold":"";return t?(this.act(t),!0):!1}closeUp=!1;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return O1(this.g.s,this.chapter)[this.entry]}get activeItem(){return Ri(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(Ki,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.leaveStudy(),this.closeUp=!1,this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=jt(e,7),this.garment=l4(this.g.s,this.slot)}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,O1(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",sd(t)],t.quick!==void 0?[t.quick&&dr(e,t)?"craft":"prepare",t.quick&&dr(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,n,r)=>Ae(i,t?r:Qf(n,r),"command");if(this.page==="arts"&&this.lesson>=0)return H8(e,t,this.studio?.practice?.speed||0);const o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+(this.page==="gear"?s("closeup",e?"RS":"V",this.closeUp?"全身":"细看"):this.page==="arts"?s("study",e?"RS":"V","演武"):"")+o.map(([i,n],r)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[r],n)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=Z8(t,this.details,this.roots,this.tier);break;case"gear":o=J8(t,this.slot,this.garment,this.details);break;case"arts":o=this.lesson>=0?W8(this.lesson,e.input.gamepad,e.input.touch):o9(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=a9(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=l9(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+s8(e.s,s,this.title,e.input.gamepad)+Cl()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new X8(this.g.r)),this.studio.mount(e,this.page,this.slot,this.garment,this.closeUp,this.lesson,this.g.s),this.studio.practice&&(this.studio.practice.sound=t=>this.g.audio.signal({...t,at:this.g.position,power:t.power*.49})),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),n=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*n:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*n)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,Zt(s)),s.mp=Math.min(s.mp,R0(s)),o.energy=Math.min(o.energy,_s(s)),o.armor=Math.min(o.armor,ya(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(Ki);this.g.openTab(t[jt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.lesson>=0?(this.leaveStudy(),this.redraw(),!0):this.closeUp?(this.closeUp=!1,this.redraw(),!0):this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=jt(e,G1.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=jt(e,Vl.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=jt(e,$0.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!sn(s,e))return this.notice(rl[e]);if(da(s,e,t))return this.act("school");if(!Jl(s,e,t))return this.notice("需先参悟前置节点");if(!d4(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(Zl(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(n=>!n.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+$0[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!Me(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=qt[t];if(!br(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!Me(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=Ri(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=fl(t);if((!i.hp||t.hp>=Zt(t))&&(!i.mp||t.mp>=R0(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?qt[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&Qs(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?_4(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!X4(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),n=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(Ki,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=n;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=n,this.roots=!1,this.commit("crystal"),this.notice(v4[n]);return;case"closeup":this.closeUp=!this.closeUp;break;case"slot":this.chooseSlot(n);break;case"garment":this.garment=n;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(n);break;case"talent":if(this.node===n){this.learn();return}this.node=n;break;case"learn":this.learn();return;case"school":if(!sn(s,this.branch))return this.notice(rl[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+$0[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"study":this.lesson>=0?this.leaveStudy():this.lesson=0;break;case"lesson":this.lesson=jt(n,Ma.length);break;case"earlier":case"later":this.lesson=O8(this.lesson,o==="later"?1:-1);break;case"hold":this.studio?.practice?.play();return;case"repeat":this.studio?.practice?.again();return;case"advance":case"retreat":{const r=this.studio?.practice;r&&r.seek(r.exact+(o==="advance"?2:-2));return}case"tempo":{const r=this.studio?.practice;r&&(r.speed=jt(r.speed+1,g2.length));break}case"dual":t.prefs.portrait=!t.prefs.portrait,K4(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":if(n===3){this.notice(i9(s,n));return}this.lesson=n===0?V8(s):n+3;break;case"group":this.setGroup(n);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=n;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=Ri(s,0,this.sort).findIndex(r=>r.quick===n);break;case"sort":{const r=this.activeItem;this.sort=jt(this.sort+1,td.length),this.item=Ri(s,this.group,this.sort).findIndex(c=>c.name===r.name);break}case"prepare":{const r=this.activeItem.quick;if(r===void 0)return;if(s.quick===r&&r!==0){this.craft();return}s.quick=r,this.commit("take"),this.notice("快捷使用 · "+xo[r]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(n);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=n;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(n);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=n,this.prefs.list[n]?.band){this.prefs.focus(n);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,r2()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(this.page==="arts"&&(e==="draw"||e==="target"))return this.act("study"),!0;if(this.trial(e))return!0;if(this.page==="gear"&&(e==="draw"||e==="target"))return this.act("closeup"),!0;if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,n=s||o,r=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)n&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+n*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&n)return this.act("element-"+jt(r.element+n,5)),!0;s?this.tier=jt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=h4(this.slot);s?this.garment=c[jt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(e==="stance")return this.g.art(),!0;if(!n){this.setBranch(this.branch+i);break}const c=jo[this.node];let l=1/0,h=this.node;for(const[f,d]of jo.entries()){if(this.g.prefs.portrait&&f>10&&f!==13)continue;const p=d.x-c.x,u=d.y-c.y;if(p*s+u*o<=0)continue;const g=Math.hypot(p,u)+Math.abs(p*o-u*s)*1.3;g<l&&(l=g,h=f)}this.node=h;break}case"pack":n?this.item=jt(this.item+s+o*4,Ri(r,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=jt(this.entry+o,O1(r,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const Rt=1176,Yn=a=>a==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function p9(a,e){const t=document.createElement("canvas");t.width=t.height=Rt;const s=t.getContext("2d"),o=s.createImageData(Rt,Rt),i=o.data,n=Yn(e),r=Rt/n.s,c=w=>(w-n.x)*r,l=w=>(w-n.z)*r,h=oe(9005),f=e==="surface",d=f?a.world.land:a.world.cave,p=f?pe:d.floor,u=f?.59:.14,m=f?Rt:Rt/2,g=new Float32Array((m+1)**2);for(let w=0;w<=m;w++)for(let z=0;z<=m;z++){const S=n.x+z/m*n.s,M=n.z+w/m*n.s;g[w*(m+1)+z]=!f&&!d.limit(S,M)?-6:p(S,M)}const v=(w,z)=>g[E(z,0,m)*(m+1)+E(w,0,m)],b=[89,129,125];for(let w=0;w<Rt;w++)for(let z=0;z<Rt;z++){const S=(w*Rt+z)*4,M=fe(m*z/Rt),q=fe(m*w/Rt),F=n.x+z/r,P=n.z+w/r,L=v(M,q),C=f?_e(F,P):-.29,R=f?2:1,V=v(M+R,q)-v(M-R,q),H=v(M,q+R)-v(M,q-R),N=je(z*.017,w*.017)*5+je(z*.006,w*.006)*8+(h()-.5)*17,$=E(.1+.46*ae(V,H)/u),_=E((V*.77+H)*.28,-.81,.96),D=W(L/5-Math.round(L/5)),G=j(14,63,L),I=f&&D<.053&&$>.23,Y=f?[222,208,172]:[186,177,151],Z=f?[76,96,91]:[52,62,54],K=f&&(F>27&&P>6&&P<82&&F<98||F>28&&P<-5&&P>-50||F<-36&&P>-26&&P<74),X=!f&&L<-5?.81:E(G*.27+$*.25+.086-.31*_+(I?.154:0)+(K?.088:0));for(let ie=0;ie<3;ie++){let se=U(Y[ie],Z[ie],X);f&&K&&F<0&&(se+=[12,-4,-1][ie]),(L<C+.009&&L>-5||f&&L<C)&&(se=b[ie]+.11*N+O(0,15+(L-C)*16),L>C-.16&&(se+=20));const te=1-j(.012,.089,ee(z,w,Rt-z,Rt-w)/Rt);i[S+ie]=E(se+N-te*29,0,255)}i[S+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const x=(w,z,S)=>{s.beginPath();for(const M of w)s.lineTo(c(M.x),l(M.z));s.strokeStyle=z,s.lineWidth=S,s.stroke()};if(f){for(let z=0;z<8200;z++){const S=h()*297-149,M=h()*290-179;if(pe(S,M)<_e(S,M)||ae(S,M)<30)continue;const q=S<-40&&S>-118&&M>-9&&M<75,F=S>26&&S<110&&M>-50&&M<87;if(!q&&!F&&(h()<.6||Qt(S,M)<.45))continue;const P=c(S),L=l(M);if(q)s.beginPath(),s.arc(P,L,1.61+h()*2.8,0,B),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const C=6+h()*12;s.beginPath(),s.moveTo(P,L-C),s.lineTo(P+1.8,L-C*.74),s.lineTo(P+.16,L-C*.7),s.lineTo(P+C*.25,L),s.lineTo(P-C*.21,L-C*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const z of dn){const S=qs(z,1.62);x(S,"rgba(85,65,43,.47)",6),x(S,"#f2ddaa",3.39)}for(const z of Nh){const S=qs(z,.71);x(S,"#503c2e",8.61),x(S,"#dbb87d",5),s.setLineDash([1.7,4.2]),x(S,"#614832",5),s.setLineDash([])}const w=(z,S,M,q,F,P)=>{s.beginPath(),s.arc(c(z),l(S),M*r,0,B),s.fillStyle=q,s.strokeStyle=F,s.lineWidth=P,s.fill(),s.stroke()};w(0,0,12.1,"#e5d2a4a6","#81573772",1.4),w(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[z,S]of[[-4,11],[9,7],[-9,-8],[8,-7]])x([{x:z,z:S},{x:0,z:0}],"#b68c60ab",4.5),x([{x:z,z:S},{x:0,z:0}],"#efdea8",3.3);w(0,0,1.67,"#595c52","#543b2c",1.5),w(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[z,S,M]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let q=0;q<61;q++){const F=3.8*Ze(h()),P=q*2.4;w(z+F*k(P),S+F*T(P),.39+.86*h(),M+"82",M+"42",.56)}for(const z of Mo){s.save(),s.translate(c(z.x),l(z.z)),s.rotate(-z.rot);const S=r*z.w,M=r*z.d;s.fillStyle="#57391e6b",s.fillRect(-S/2+2.2,-M/2+2.5,S+.8,M),s.fillStyle="#47392e",s.fillRect(-S/2,-M/2,S,M),s.beginPath(),s.moveTo(-S/2,-M/2),s.lineTo(S/2,-M/2),s.lineTo(S/2-3,0),s.lineTo(-S/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let q=-S/2+2.3;q<S/2;q+=2.7)s.fillRect(q,-M/2,.72,M);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-S/2,-M/2,S,M),s.fillStyle="#d2b584",s.fillRect(-S/2-2,-.81,S+4,1.62),s.fillStyle=z.type===3?"#ad4127":"#694c35",s.fillRect(-S*.19,M*.45,S*.38,M*.23),s.restore()}for(const[z,S,M]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(M,c(z),l(S))}else for(const[w,z,S]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(S,c(w),l(z));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,Rt-26,Rt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,Rt-38,Rt-38),t}class u9{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=be("#map-surface"),this.image=be("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.4:.4,i.clientX,i.clientY)},{passive:!1});const e=new Map,t=()=>{const[i,n]=e.values();return n?{x:(i.x+n.x)/2,y:(i.y+n.y)/2,d:ae(i.x-n.x,i.y-n.y)}:{...i,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",i=>{i.button!==0||i.target.closest("button")||(e.set(i.pointerId,{x:i.clientX,y:i.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(i.pointerId))}),this.wrap.addEventListener("pointermove",i=>{if(!e.has(i.pointerId))return;e.set(i.pointerId,{x:i.clientX,y:i.clientY});const n=t(),r=n.x-s.x,c=n.y-s.y;!this.dragging&&ae(r,c)<4||(this.dragging=!0,s.d>6&&n.d>6&&this.scale(this.zoom*(n.d/s.d-1),s.x,s.y),this.sx+=r,this.sy+=c,this.transform(),s=n)});const o=i=>{if(!e.delete(i.pointerId))return;if(e.size){s=t();return}if(this.dragging||i.type!=="pointerup")return;const n=this.image.getBoundingClientRect(),r=Yn(this.zone),c=(i.clientX-n.left)/n.width*r.s+r.x,l=(i.clientY-n.top)/n.height*r.s+r.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const f=this.zone==="surface"?Bi(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:f,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,i,n=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:n})}at(e){const t=Yn(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,p9(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const n of Ke)this.add({...n,zone:"surface"},n.id,"spot",n.name,n.desc,t.seen.includes(n.id));for(const n of S0){if(!Fa(t,n))continue;const r=t.circles.includes(n.id);n.kind==="circle"?this.add(n,n.id,"circle",n.name+"归元阵",r?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",r):n.kind==="eye"?this.add(n,n.id,"spring",n.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):n.kind==="chest"&&!t.opened.includes(n.id)&&(Ce(n,e.position)<15||t.chapter===5)?this.add(n,n.id,"chest",n.name,"尚未开启的箱子。"):n.kind==="seal"&&t.chapter===1?this.add(n,n.id,"gem",n.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(n.kind)&&this.add(n,n.id,n.kind==="blade"?"sword":"home",n.name,"井下暗河。")}const s=Qs(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",Qs(t).goal,Qs(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=n=>n.kind==="spot"?"<span>"+n.label+"</span>":"",i=this.points.map((n,r)=>'<button class="map-mark mk-'+n.kind+(n.live?" known":" unknown")+'" style="'+this.at(n.p)+'" data-point="'+n.id+'" data-map="'+r+'" aria-label="'+n.label+'" title="'+n.label+'">'+c0(n.kind==="spot"?"circle":n.kind)+o(n)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+c0("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(n=>n.addEventListener("click",r=>{r.stopPropagation(),this.choose(this.points[+n.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(n=>n.id==="pin"||n.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=be("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=Ce(e.p,s.loc),n=e.p.zone===s.loc.zone?i<1.5?"当前位置":"约 "+Math.round(i)+" 米":e.p.zone==="under"?"井下":"地表",r=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?Ke.findIndex(l=>l.id===(e.kind==="spot"?e.id:Bi(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+Ms(O(0,c),"landprints")+'</div><div class="small-title">'+[r,n].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",be("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=E(this.sx,-e,e),this.sy=E(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/Yn(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,i=this.wrap.getBoundingClientRect(),n=t===void 0?0:t-i.left-i.width*.5,r=s===void 0?0:s-i.top-i.height*.5;this.zoom=E(o+e,1,5.25),this.sx=n+(this.sx-n)*this.zoom/o,this.sy=r+(this.sy-r)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=Yn(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?Bi(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||Qs(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),be("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const dh={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Ue=(a,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+a+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",En=(a,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+c0(a)+"</button>",Ti=(a,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+a+"</h2>",Vs=(a,e)=>'<div class="ledger"><span>'+a+"</span><b>"+e+"</b></div>",ph=a=>a.loc.zone==="under"?"地下暗河":Bi(a.loc.x,a.loc.z).name,Un=(a,e,t=0,s=1,o=.01)=>'<input aria-label="'+a+'" data-opt="'+a+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',m9=a=>'<div class="small-title">'+a+"</div>",v0=(a,e,t="")=>Ue(a,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),uh=a=>String(a).padStart(2,"0"),g9=a=>a.chapter>=5?"序章已完结":"序章 · 灰烬",v9=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class b9{constructor(e){this.g=e,this.panels=new d9(e),this.atlas=new u9(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",be("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",be("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;panorama=new L8;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+zs.length+(e==="prev"?-1:1))%zs.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=be("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+ph(e)+"　·　炼气 "+e.level+" 层　·　"+V1(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?v0("resume","继续游历")+t+v0("new","重新启程"):v0("new","进入石井村")}
      ${v0("tour","十三景巡游")}
      ${v0("options","设　　定")}
      ${v0("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${En("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",n=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",r=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Ue("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Ue("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+"</nav>"+(e.prefs.help?'<div class="tour-prompt">'+(s.active?n:r)+"</div>":"")}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+Cl()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+En("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+zs.map((o,i)=>Ue("tour","<small>"+uh(i+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===i?"<em>当前</em>":""),String(i),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Ue("tour-open","前往此景　›","","ink-action")+Ue("tour-origin","回到取景点","","paper-link")+Ue("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=be(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const n of this.layer.querySelectorAll(".tour-choice"))n.setAttribute("aria-pressed",String(n===e));const i=zs[t];o.innerHTML='<div class="panorama-title"><strong>'+i.place.name+"</strong><em>"+bn(i.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+uh(t+1)+"　／　13</div><p>"+i.place.desc+"</p></div>",s&&be(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${Ti("暂歇",g9(t)+"　／　"+ph(t))}
    <div class="pause-list">
     ${v0("play","继续游历","Esc")}
     ${v0("map","舆　图","M")+v0("pack","行　囊","B")+v0("journal","见　闻","N")}
     ${v0("options","设　定")+v0("manual","操作指南")}
     ${v0("rescue","返回归元阵")}
     ${v0("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${V1(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Ue("minus","−")+Ue("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${bn(t.hour)}　${Ha(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${Me(t,"under")?Ue("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${Jr.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Ue("locate",c0("compass")+"林洛","","chart-link")}${Ue("focus-goal",c0("diamond")+"目标","","chart-link")}<span>${c0("circle")}归元阵</span><span>${c0("spring")}灵泉</span></div>
      <div class="map-links">${Jr.filter(s=>t.circles.includes(s.id)).map(s=>Ue("warp",c0("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${m9("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Ue("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${v9.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(dh).map(s=>Ue("tab",dh[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+Cl()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+En("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=n=>{const r=Y4(t,n),c=n==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+ba(n)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+r.ore+"　铜钱 "+r.copper+"　·　攻击 +4</p>"+Ue("upgrade","淬炼",n))+"</div>"};o=Ti("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(Me(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=Ti("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+Vs("修为",t.xp+" / "+(t.level>=10?"圆满":xa(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Ue("grow","打坐升层","","ink-action",t.level>=10||t.xp<xa(t));else{const i=bn(t.hour)+" "+Ha(t.hour)+"　"+Jo[e.front].name;o=Ti(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Ue("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+H2.map(([n,r])=>Ue("rest",r,String(n),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+Jr.filter(n=>n!==s&&t.circles.includes(n.id)).map(n=>Ue("warp",n.name,n.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Ue("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Ue("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,n=i&&t.options.length?t.options.map(([r,c])=>Ue("answer",r,c,"dialog-choice")).join(""):Ue("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+n+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=bn(e.photoHour)+"　"+Ha(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+En("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${bn(e.photoHour)}　${Ha(e.photoHour)}</span>${En("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${H2.map(([s,o])=>Ue("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${Vs("时辰",Un("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${Jo.map((s,o)=>Ue("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${Vs("明暗",Un("light",e.r.atmosphere,.25,2))}
       ${Vs("视野",Un("fov",e.camera.fov,25,82,1))}
       ${Vs("距离",Un("zoom",e.camera.range,.68,12))}
       ${Vs("虚化",Un("lens",e.aperture,0,2.4))}
       ${Ue("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Ue("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Ue("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":e.passage.active?(o.classList.add("shaft"),i=Ue("skip","略过　›","","skip")):i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Ue("reject","返回")+Ue("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+Ti("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Ue("revive","回到"+it[t.last].name+"归元阵")+"</div>";break;case"intro":i='<div id="shadow-line"><b>黑衣人</b>你以为……只有一把剑？</div>'+Ue("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+Ti("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+Vs("山川志",t.seen.length+" / 13")+Vs("破敌",t.victories)+Vs("游历",V1(t.elapsed))+"</div>"+Ue("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}arrival(){const e=document.createElement("div");e.className="shaft-arrival",e.setAttribute("aria-hidden","true"),document.body.append(e);const t=e.animate([{opacity:1},{opacity:0}],{duration:229,easing:"ease-out"});t.onfinish=t.oncancel=()=>e.remove()}handle(e,t){const s=this.g,o=s.s;switch(be(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const n=this.atlas.chosen;n&&(s.pin(n.id==="pin"?null:n.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+n.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),be('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio&&(this.panels.studio.orbit(e,t.input.orbitX,t.input.orbitY),this.panels.studio.draw(e,t.s)),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=be("#notice");s&&(s.hidden=!0)}}}const y9="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",x9="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",w9="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",k9="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",mh=/[，。、“”？！…：；]/;class qr{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let o=0,i=.137;for(let n=0;n<e.length;n++){const r=e[n],c=e[n+1];if(mh.test(r)){i+=r==="…"?.29:r==="。"?.36:r==="，"?.214:.112,o=0;continue}const l=o===0,h=!c||mh.test(c),f=x9.includes(r),d=y9.includes(r),p=h?.94:l?.85:o%3===1?.47:.14,u=(w9.includes(r)?.727:f?.316:d?.526:.47)*(.86+.23*p),m=s*(.143+.061*p+(h?.042:0));this.beats.push({start:i,duration:m,jaw:u,round:d?.68:0,spread:f?.55:0,close:k9.includes(r)?.895:0,swing:p}),i+=m,o++}this.duration=i}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=j(.01,.31,e)*j(t+.33,t-.06,e),this.breath=j(0,.25,e)*j(.76,.27,e);for(const s of this.beats){const o=(e-s.start)/s.duration;if(o<-.56)break;if(o>2)continue;const i=j(-.17,.42,o)*j(1.33,.58,o),n=s.close*j(-.39,.04,o)*j(.39,.08,o);if(this.jaw=O(this.jaw,s.jaw*i),this.round=O(this.round,s.round*j(-.27,.33,o)*j(1.38,.59,o)),this.stretch=O(this.stretch,s.spread*i),n>.06&&(this.stretch=-n),this.beat=O(this.beat,s.swing*k(A*E((o+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const r=e-s.start-s.duration;this.gaze=O(this.gaze,j(-.093,.081,r)*j(.38,.16,r)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=O(this.blink,j(-.01,.049,r)*j(.198,.069,r)))}}this.jaw*=1+ee(0,this.stretch),this.stretch=-this.stretch}}function hn(a,e,t,s,o,i){const{b:n,mat:r}=a,c=r.uniforms,{expression:l,phrase:h,beat:f,gaze:d}=t,p=l==="grief"?1:0,u=l==="surprise"?1:0,m=l==="warm"?1:0,g=l==="resolve"?1:0,v=l==="urgent"?1:0,b=l==="concern"?1:0,x=j(.01,u?.143:.36,s),w=x*(.57+.43*h)*(e?1:.56),z=p*j(.13,.61,s)*(1-.46*h),S=e?d:0,M=u*j(1.24,.35,s)*x,q=m*(.71+.29*k(1.5*s)),F=c.uFace.value,P=c.uFocus.value,L=e?o:0;c.uSpeak.value=L,F.x=w*(.58*q-.41*p-.21*b-.42*v-.16*g),F.y=e?t.round:0,F.z=w*(.37*v-.32*g-.19*q-.18*p+.26*b)+.91*M,F.w=e?t.stretch:.13*(b+p)*w;const C=t.breath*(.25+.54*u+.21*p),R=E(z+.31*S+.14*b*w),V=e?f*.027+t.breath*.023:0,H=.013*k(a.animTime*2.13)+.024*k(1.36*s+.4);n.body.rotation.x+=.061*M-.066*z-.064*v*w+.022*C,n.body.rotation.y+=H*w,n.neck.rotation.x+=.046*M-.056*R-V*.38,n.head.rotation.x+=.053*M-.082*R-.028*g*w-V*.64,n.head.rotation.z+=w*(.055*(q+b)-.042*p)+H*.54,n.head.rotation.y+=.044*S-.021*u*w,P.y=E(i*.019-.009*R+.0034*M,-.009,.009),P.x=E(.011*a.look-.005*S+.0028*Math.tanh(9*k(2.51*s+.3)),-.012,.012);const N=e?t.blink:j(.24,.301,s)*j(.43,.33,s)*(.89*p+.8*b);c.uBlink.value=O(c.uBlink.value,N);const $=e?j(.173,.768,s)*j(2.768,1.25,s)*(.821+.104*k(5*s)):0,_=p+b*.36,D=$*(.64+.43*m+.68*u),G=$*(g+v),I=$*_;n.upperL.rotation.x+=.34*D+.398*G+.187*I,n.upperL.rotation.z-=.107*D+.114*G,n.foreL.rotation.x+=.92*D+.63*G+1.27*I,n.foreL.rotation.y+=.26*D+.223*G+.168*I,n.handL.rotation.z-=.632*D,n.handL.rotation.y+=.544*G-.64*D,c.uGrasp.value.y=E(c.uGrasp.value.y+.32*I-.161*D),a.fitSleeves()}const Fi=y(),Dc=y(),gh=y(),Rc=y(),Vc=y();function vh(a,e){return e.copy(a.pos).addScaledVector(z9,a.model.scale.y*(a.role==="elder"?1.614:1.641))}const z9=y(0,1,0);function bh(a){a.mat.uniforms.uSpeak.value=0,a.mat.uniforms.uFace.value.set(0,0,0,0),a.tilt=0,a.look=0}class S9{direction=y();offset=y();timer=0;jaw=0;line=new qr;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){bh(e.actor),this.partner&&bh(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:n}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(k(t.yaw),0,-T(t.yaw)),i.normalize();const r=e.r.cam.aspect,c=Ce(s.pos,t.pos),l=E(c*1.063,1.33,2.487)+(o?.206:0);vh(t,Fi);const h=t===e.actor?-1:1;gh.set(-i.z*h,0,i.x*h);let f=-1e5,d=o?1:this.half;const p=E(Ne(.66,c),.32,.749);for(const u of[d,-d])for(const m of[p,p+.24,p+.53,.926,1.211]){Dc.copy(i).multiplyScalar(T(m)).addScaledVector(gh,u*k(m)).normalize();const g=e.world.c.cameraDistance(Fi,Dc,l),v=2.1*ee(1,g/l)-W(m-p)*.68-(u===d?0:.47);v<=f||(f=v,this.half=u,this.span=g,n.copy(Dc))}this.height=(o?1.287:t===e.actor?.91:1.012)*O(1,ee(1.58,1.15/r)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:n}=e,r=e.talking,c=o.get(r.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=c;const[l,h,f]=r.lines[e.line],d=l==="林洛"?s:c,p=d===s?c:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(h,f));const u=this.timer+=t,m=Ne(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=Ys(s.yaw,m,13,t),s.look=.036*k(e.time*.93),this.line.sample(u),this.jaw=he(this.jaw,this.line.jaw,34,t);const g=.019*this.line.beat+.053*k(A*j(0,.37,u))+.017*this.jaw,v=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=E(Ne(v,O(1,Ce(s.pos,c.pos))),-.254,.267)*.86-(d===s?g:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=d===c?g:-s.tilt*.56,c.b.head.rotation.z+=.014*k(u*1.67);for(const F of[s,c])hn(F,F===d,this.line,u,this.jaw,F===s?s.tilt:-s.tilt);this.focus!==d&&this.select(e,d,p),vh(d,Fi);const b=this.span,x=b*(1-.055*j(0,6,e.sceneTime)),w=this.height,z=n.cam,S=z.aspect,M=E((S-.55)/1.16);Rc.copy(Fi).addScaledVector(this.offset,x),Rc.y+=E(this.tilt,-.19,.22)+.014*k(e.time*.83),Vc.copy(Fi).addScaledVector(this.direction,.166*M+.012),Vc.y-=w*(S<1?.194:.173),z.position.copy(Rc),z.fov=E(360/A*Math.atan(w/(2*b)),23,72),z.updateProjectionMatrix(),z.lookAt(Vc),z.updateMatrixWorld();const q=Fi.applyMatrix4(z.matrixWorldInverse);n.displayPass.uniforms.lens.value.set(-q.z-.054,.97),n.uniforms.uPlayer.value.copy(s.pos),n.uniforms.uLantern.value.copy(s.pos),n.uniforms.uLantern.value.y+=.84}}const Ec=y(),od=y(),M9=y();function Is(a,e,t,s,o=1,i=0,n=e==="R"?a0:ha){o<=0||(a.model.worldToLocal(Ec.copy(t)),Ec.sub(od.copy(n).applyQuaternion(s)),ma(a,e==="R",Ec,s,o,i))}const j9=[new ln("L"),new ln("R")];function yh(a,e,t){if(e<=0)return;const{b:s,model:o}=a,i=a.role==="smith",n=k(A*e),r=i?.479-.073*t:.564-.026*t;s.hip.position.y=U(s.hip.position.y,r,e),s.hip.position.z+=e*(i?.052:.027)+.032*n,s.hip.rotation.y=U(s.hip.rotation.y,i?-.047:.149,e),s.hip.rotation.z+=e*(i?-.038:.062);for(const c of j9){const{d:l}=c,h=!i&&l===-1,f=j(l===1?.05:0,l===1?.962:.889,e),d=U(l*.159,l*(h?.303:i?.202:.164),f),p=i?-.01:.084,u=U(.054*l+p,h?-.389:i?.405-.088*t:.47,f),m=h?.015:-1.299*j(.029,.947,f),g=h?.094:.076,v=.104/o.scale.y+.104*(o.scale.y-1),b=h?v:v*Math.cos(m)-(i?.181:.192)*k(m);c.goal.set(d,b+g*k(A*f),u),c.orient.setFromEuler(new Ks(m,-l*(h?.574:.186),l*(h?.006:.113),"YXZ")),c.pole.set(l*(i?.211:h?.664:.208),0,-1).normalize(),c.solve(s,f)}}function Ye(a,e,t,s,o=t,i=.87,n=0){const{r,actor:c}=a,l=r.cam,h=s*O(1,1.46/l.aspect);l.position.copy(e),l.fov=E(360/A*Math.atan(.5*h/O(.08,e.distanceTo(t))),16,81),l.updateProjectionMatrix(),l.lookAt(t),n&&l.rotateZ(n),l.updateMatrixWorld();const f=-M9.copy(o).applyMatrix4(l.matrixWorldInverse).z;r.displayPass.uniforms.lens.value.set(f,i),r.uniforms.uPlayer.value.copy(c.pos),r.uniforms.uLantern.value.copy(c.pos),r.uniforms.uLantern.value.y+=.87}const xh=a0.clone().add(y(0,0,-.362).applyAxisAngle(y(1,0,0),.081)),q9=new Te().setFromEuler(new Ks(.106,-.71,A/2,"YXZ")).multiply(new Te().setFromAxisAngle(y(1,0,0),-.081));class T9{at=y();rotation=new Te;grounded=!1;detached=!1;head=y();restore(e){const t=e.people.cast.get("father"),s=t.hammer;this.detached&&t.a.b.handR.add(s),s.position.setScalar(0),s.scale.setScalar(1),s.quaternion.identity(),s.visible=!0,this.detached=this.grounded=!1}fall(e,t){const s=e.people.cast.get("father").hammer;this.detached||(s.updateWorldMatrix(!0,!1),this.at.copy(xh).applyMatrix4(s.matrixWorld),s.getWorldQuaternion(this.rotation).normalize(),e.world.surface.add(s),this.detached=!0);const o=E(t*.744,0,.927),i=this.head.copy(this.at);i.x-=.623*o-.285*o*o,i.z+=.268*o-.113*o*o;const n=e.world.c.sole(i.x,i.z)+.079,r=(Math.sqrt(.14**2+19.62*O(0,this.at.y-n))-.14)/9.81,c=E(o/O(.01,r)),l=O(0,o-r);i.y=this.at.y-.14*o-4.905*o*o,o>=r&&(i.y=n+.031*k(A*E(l/.15))+.005*k(A*E((l-.153)/.072)),!this.grounded&&t<1.38&&e.events.cue("forge",i,.88),this.grounded=!0),s.quaternion.copy(this.rotation).slerp(q9,c),s.rotateZ(.382*k(A*c)+.112*k(47*l)*Math.exp(-l*9)),s.scale.setScalar(U(1.066,1,c)),s.position.copy(i).sub(od.copy(xh).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion))}}function F9(a){const e=new Ie,t=4143413,s=11633742,o=14068848,i=[[-37,-11],[-33,-16],[-20,-18],[1,-19],[23,-17],[34,-12],[39,-3],[39,4],[33,13],[25,16],[14,17],[6,17],[3,14],[1,17],[-16,18],[-33,16],[-37,11],[-30,9],[-32,6],[-39,4],[-34,2],[-32,-1],[-37,-3],[-39,-8]],n=(c,l,h=1)=>y(i[c][0]*.001*h,l,i[c][1]*.001*h);for(let c=0;c<i.length;c++){const l=(c+1)%i.length,h=c>15?9470071:5984323;e.panel(n(c,-.0024),n(l,-.0024),n(l,.0024),n(c,.0024),"steel",h);for(const f of[-1,1]){const d=u=>n(u,f*.00358,.954);e.panel(n(c,f*.0024),n(l,f*.0024),d(l),d(c),"metal",h);const p=y(0,f*.00358,0);e.panel(d(c),d(l),p,p,"steel",t,.058,.036),c<15&&e.rod(n(c,f*.00365,.848),n(l,f*.00365,.848),52e-5,51e-5,"bronze",s,5)}}const r=oe(9188);for(const c of[-1,1]){const l=e.frame(0,c*.00365,0,Q(c>0?0:A));for(let h=0;h<48;h++){const f=r()*.059-.027,d=(r()-.5)*.026;l.rod(y(f,0,d),y(f-.0016-.006*r(),0,d-.0019*r()),11e-5,4e-5,"metal",J(8546393,.24+r()*.69),4)}l.ring(.011,0,0,.0118,.0118,79e-5,"bronze",s,35,6),l.ring(.011,0,0,.0099,.0099,42e-5,"bronze",o,31,5),l.ring(.03,0,0,.00361,.00361,.00113,"metal",9863529,17,5),l.ball(.03,0,0,.0027,41e-5,.0027,"metal",1382176,9);for(const h of[-1,1]){const f=(d,p)=>y(d*.001,44e-6,p*.001*h);l.tube([f(19,6),f(15,3.3),f(14.3,0),f(10,3.2),f(7,1.6),f(1,1),f(-7,4),f(-14,4),f(-18,11),f(-23,9),f(-29,11)],[37e-5,78e-5,.0012,.00114,91e-5,.001,86e-5,71e-5,8e-4,54e-5,37e-5],"bronze",o,6),l.tube([f(9,2.7),f(9,6),f(12.3,7),f(13,5.3)],65e-5,"bronze",s,5),l.tube([f(-11,4),f(-18,1),f(-21,4),f(-28,5)],49e-5,"bronze",s,5),l.tube([f(-4,4),f(-6,9.2),f(-12,12)],68e-5,"bronze",s,5)}}return e.finish(a.r,a.world.surface,"旧铁片 · 根纹")}const Bn=y(0,1,0),id=y(.031,-.086,.005),nd=y(-.029,-.085,.005),fo=.572,A9=new Tt().makeBasis(y(0,0,-1),y(-1,0,0),y(0,1,0)),wh=new Te().setFromRotationMatrix(A9),kh=a=>a.socket("head",y(0,.058,-.097)),Uc=(a,e,t)=>Q(a,e).multiply(Q(0,-A/2+t));function S1(a){a.action("idle",0),a.look=a.tilt=0,a.speed=0,a.walk=0,a.movement.reset(),a.pose(0)}function Bc(a,e,t,s,o){Is(a,e,t,s,o,.24,e==="L"?id:nd);const i=a.b[`hand${e}`].quaternion,n=a.b[`fore${e}`].quaternion,r=Ge(2*Math.atan2(i.y,i.w)),c=Q(0,E(r,-2.1,2.1)*.84*o);n.multiply(c),i.premultiply(c.invert())}class P9{origin=y();headYaw=0;guideYaw=0;stamp=-1;clock=0;mouth=0;voice=new qr;piece;donor=y();receiver=y();spin=new Te;turned=new Te;active=!1;start(e){if(this.active=e.talking?.who==="guide"&&e.s.chapter===4,!this.active)return;const t=e.actor,s=e.people.get("guide");this.origin.copy(t.pos),this.headYaw=t.yaw,this.guideYaw=s.yaw,this.piece||(this.piece=F9(e)),this.stamp=-1,this.piece.visible=!1;const o=s.pos.x+k(fo)*1.046,i=s.pos.z-T(fo)*1.046;t.pos.set(o,e.world.c.support(o,i),i),t.yaw=fo-A,s.yaw=fo,S1(t),S1(s)}end(e){if(!this.active)return;this.active=!1;const t=e.actor,s=e.people.get("guide");this.piece.visible=!1,t.pos.copy(this.origin),t.yaw=this.headYaw,s.yaw=this.guideYaw,S1(t),S1(s),s.mat.uniforms.uSpeak.value=0,s.mat.uniforms.uFace.value.setScalar(0)}frame(e,t){const s=e.actor,o=e.people.get("guide"),i=e.line,[n,r,c]=e.talking.lines[i],l=n==="林洛";i!==this.stamp&&(this.stamp=i,this.clock=this.mouth=0,this.voice.begin(r,c));const h=this.clock+=t;this.voice.sample(h),this.mouth=he(this.mouth,this.voice.jaw,34,t);const f=(_,D,G)=>y(_*T(fo)+G*k(fo),D,_*k(fo)-G*T(fo)).add(o.pos),d=i===2?j(2.73,3.76,h):i>=3?1:0,p=i<3?0:i===3?h:4.7+h,u=j(0,.959,p),m=j(.308,1.16,p),g=j(1.38,1.657,p),v=j(1.634,2.338,p),b=j(1.831,2.644,p),x=j(2.033,3.154,p),w=i===4?j(.76,2.09,h):0,z=i===0?.082*(1-j(.46,1.27,h)):0,S=j(.217,.873,p);o.tilt=-.053-.236*d+.21*b,o.look=-.137*d+.143*b;const M=i===4?j(1.93,3.21,h):0;s.tilt=.019-z-.425*S+.041*x-.059*w+.286*M,s.look=.102*S-.131*x+.03*M,o.pose(t,!0),s.pose(t,!0),hn(o,!l,this.voice,h,this.mouth,o.tilt),hn(s,l,this.voice,h,this.mouth,s.tilt),o.b.body.rotation.y-=d*.103*(1-b),o.b.body.rotation.x-=.052*u*(1-b),s.b.body.rotation.y+=.131*S-.061*x,s.b.body.rotation.x-=.083*S+.061*w,s.b.neck.rotation.x-=.075*S,s.b.head.rotation.z+=.029*x,i===4&&(s.mat.uniforms.uFace.value.x-=.2+.16*w);const q=j(1.112,1.512,p),F=f(-.125+.006*q,1.258-.016*q+.0018*k(5.7*p),.517+.009*q),P=f(-.145-.061*v,1.154+.112*v,.226+.105*v).lerp(F,u*(1-v));P.y+=.067*k(u*A)+.071*k(A*v)+.019*(1-q)*u;const L=f(-.215,1.019,.764).lerp(F,m);L.y-=.057*k(A*m)+.019*(1-q)*m;const C=k(p*2.864);L.lerp(f(-.072+.095*w+.004*C,1.344+.019*w+.006*k(2.53*p+.6),.707+.113*w+.003*C),x);const R=(.351+.042*C+.019*k(4.13*p))*x+.753*w,V=Uc(1.161+.421*u-.496*v,-.247+.084*u,-.58*(1-u)-.413*v),H=Uc(1.349+.146*m+.353*x+.782*w,.173+.298*x+.217*w,R);Bc(o,"L",P,V,d*(1-b)),Bc(s,"R",L,H,m),o.mat.uniforms.uGrasp.value.y=U(o.mat.uniforms.uGrasp.value.y,.79-.668*j(.973,1.531,p),d),s.mat.uniforms.uGrasp.value.x=U(s.mat.uniforms.uGrasp.value.x,.034+(.129+.023*C)*x+.735*w,m);const N=j(.866,1.146,p)*j(2.316,1.77,p);if(s.mat.uniforms.uPresent.value.x=N*.589+.13*x*(1-w),o.mat.uniforms.uPresent.value.y=N*.789,i===4){const _=j(.221,1.877,h),D=L.clone().add(f(-.013+.057*(1-w),-.05+.023*w,-.066-.137*(1-w)).sub(o.pos)),G=Uc(1.864+.388*w,-.855-.579*w,.385+.954*w);Bc(s,"L",D,G,_),s.mat.uniforms.uGrasp.value.y=U(.21,.38,_),s.mat.uniforms.uBlink.value=Math.max(s.mat.uniforms.uBlink.value,j(1.18,1.52,h)*j(2.137,1.765,h)*.881)}s.finishPose(t),o.finishPose(t);const $=this.piece;$.visible=d>.228,o.socket("handL",this.donor.copy(id)),s.socket("handR",this.receiver.copy(nd)),$.position.copy(this.donor).lerp(this.receiver,g),o.b.handL.getWorldQuaternion(this.spin).multiply(wh),s.b.handR.getWorldQuaternion(this.turned).multiply(wh).multiply(Q(0,A)),$.quaternion.copy(this.spin).slerp(this.turned,g),i===3&&h>=1.53&&h-t<1.53&&e.events.cue("take",$.position,.47),this.camera(e,f,h,kh(o),kh(s),$.position)}camera(e,t,s,o,i,n){const r=e.line,c=j(0,4.61,s);if(r===0){const l=t(-1.696+.41*c,1.614-.08*c,1.79-.13*c),h=o.clone().lerp(i,.218-.106*c).addScaledVector(Bn,-.142);Ye(e,l,h,1.157-.235*c,o,.89)}else if(r===1){const l=t(-.738+.124*c,1.72-.128*c,-.288+.141*c),h=i.clone().lerp(o,.137).addScaledVector(Bn,-.101);Ye(e,l,h,.747-.086*c,i,1.084)}else if(r===2||r===3&&s<.679||r===3&&s>4.773){const l=r===2?c:r===3&&s>4.773?1-j(4.78,9.4,s):1,h=t(-.712+.103*l,1.576+.012*l,1.372-.164*l),f=r===3&&s<.679?j(0,.723,s):0,d=o.clone().lerp(i,.066).addScaledVector(Bn,-.081-.157*f);Ye(e,h,d,.793-.078*l+.211*f,o,.972)}else if(r===3){const l=j(1.763,3.464,s),h=t(-.656+.341*l,1.548+.305*l,.719+.368*l),f=n.clone().addScaledVector(Bn,-.043+.033*l);Ye(e,h,f,.462-.198*l,n,1.071,.017*k(A*l))}else{const l=t(-.74+.182*c,1.425+.19*c,-.227+.118*c),h=i.clone().lerp(n,.291-.116*c);h.addScaledVector(Bn,-.047),Ye(e,l,h,.782-.132*c,i,.921)}}}const L9=y(),C9=y(0,1,0),D9=y(0,0,-1),po=y(),M1=y(),zh=y(),Gc=y(),Oc=new Te,Sh=new Te,R9=new Tt,Wc=a=>a.socket("head",y(0,.055,-.099)),Es=(a,e,t)=>y(a,e,t).add(C0);class V9{origin=y();yaw=0;stamp=-1;mouth=0;clock=0;text=new qr;memory=!1;loose=!1;beats=0;active=!1;start(e){const{actor:t,talking:s}=e;this.memory=s?.who==="memory",this.active=this.memory||s?.who==="father"&&e.s.chapter===2,this.active&&(this.origin.copy(t.pos),this.yaw=t.yaw,this.stamp=-1,this.loose=!1,this.beats=0,t.tilt=t.look=0,t.movement.reset(),t.action("idle",0),t.pose(0),this.memory&&(e.people.billet.visible=!1))}end(e){if(!this.active)return;const{actor:t,people:s}=e,o=s.get("father");if(this.active=!1,t.pos.copy(this.origin),t.yaw=this.yaw,t.look=t.tilt=0,this.loose){const i=t.b;i.scabbard.add(i.weapon),i.weapon.position.set(0,.144,0),i.weapon.scale.setScalar(1),i.weapon.quaternion.identity(),this.loose=!1}s.billet.visible=!0,t.mat.uniforms.uWeld.value.w=0,t.movement.reset(),t.pose(0),o.workWeight=0,o.tilt=o.look=0,o.action("idle",0),o.pose(0)}frame(e,t){const[s,o,i]=e.talking.lines[e.line];this.stamp!==e.line&&(this.stamp=e.line,this.clock=this.mouth=0,this.text.begin(o,i)),this.clock+=t,this.text.sample(this.clock),this.mouth=he(this.mouth,this.text.jaw,34,t),this.memory?this.embers(e,t):this.repair(e,t,s==="林洛")}emote(e,t){hn(e,t,this.text,this.clock,this.mouth,e.tilt)}embers(e,t){const{actor:s,line:o}=e,i=s.b,n=this.clock,r=j(0,4.5,n),c=o===0?j(.29,2.454,n):1,l=o===0?0:o===1?j(.04,1.96,n):1,h=o===2?j(.224,2.81,n):0,f=.014*k(n*2.75),d=j(1.3,2.17,n);s.pos.set(10.309,e.world.land.support(10.309,-6.121),-6.121),s.yaw=.653,s.look=-.027+.07*c,s.tilt=-.107-.241*c,s.action("idle",0),s.pose(t,!0),this.emote(s,!0),i.body.rotation.x-=.138*c+.066*l+.051*h,i.body.rotation.y+=.096*c,i.neck.rotation.x-=.051*h,i.head.rotation.z+=.048*h,i.head.rotation.x+=.04*l-.094*h+f,s.mat.uniforms.uFace.value.x-=.213*h,s.mat.uniforms.uBlink.value=O(s.mat.uniforms.uBlink.value,h*.686);const p=k(A*l),u=l*.029+.01*h,m=oi.clone().add(y(-.031+u,.004+.104*p+.002*f,.026-u*.846));Is(s,"R",m,Q(.507+.362*p,-.163-.054*l,-.127-.151*l),l,.17),s.mat.uniforms.uGrasp.value.x=.19+.576*j(.654,1,l)-.127*h,s.finishPose(t);const g=Wc(s);if(o===0){const v=Es(-2.971+.38*r,1.269-.145*r,2.937-.642*r),b=g.clone().lerp(C0,.386);Ye(e,v,b.clone().add(y(.065,-.117,0)),2.473-.345*r,b,.49),n>=.813&&n-t<.813&&e.events.cue("forge",C0,.298)}else if(o===1){const v=oi.clone().add(y(.802-.122*r,.356+.051*r,.888-.267*r)),b=oi.clone().add(y(-.062+.078*l,.033+.068*p,.016));Ye(e,v,b.clone().add(y(-.083*(1-l),-.018+.034*l,0)),.59-.146*d,b,1.05),n>=1.724&&n-t<1.724&&e.events.cue("take",oi,.29)}else{const v=g.clone().add(y(.557+.194*r,.067-.301*r,-1.517+.246*r)),b=g.clone().add(y(.153,-.062+.012*h,-.029));Ye(e,v,b,.812-.171*r,g,1.02)}}placeBlade(e,t,s,o=0){const i=e.actor,n=i.b;this.loose||(i.model.add(n.weapon),e.people.billet.visible=!1,this.loose=!0),M1.copy(s).normalize().negate(),Gc.crossVectors(M1,C9).normalize(),zh.crossVectors(Gc,M1),Sh.setFromRotationMatrix(R9.makeBasis(Gc,M1,zh)),n.weapon.position.copy(i.model.worldToLocal(L9.copy(t))),n.weapon.quaternion.copy(i.model.quaternion).invert().multiply(Sh),n.weapon.scale.setScalar(1),i.carry.tassel(i,0),i.mat.uniforms.uSteel.value=0,i.mat.uniforms.uWeld.value.set(C0.x,C0.y,C0.z,o)}repair(e,t,s){const{actor:o,line:i}=e,n=this.clock,r=e.people.get("father"),c=j(0,3.84,n),l=i===3?j(.136,.793,n):0,h=i===2||i===3,f=i===4,d=i===1?j(1.688,3.287,n):0,p=i===1?j(.44,1.638,n):i>=2?1:0;r.model.visible=!0;const u=f?10.131:9.977,m=f?-6.066:-6.415;o.pos.set(u,e.world.land.support(u,m),m),o.yaw=f?1.39:1.689,o.look=f?-.38:-.193+.962*l,o.tilt=.042-.305*p+.337*l,o.action("idle",0),o.pose(t,!0),this.emote(o,s),o.b.body.rotation.y+=.473*l,o.b.body.rotation.x-=.054*p-.12*l,o.b.foreL.rotation.x+=.519*l;const g=E((n-.194)/1.389,0,1.956);let v=i===2?U(g%1,.482,j(1.553,1.933,g)):i===3?.482:0;const b=i===2&&this.beats<2&&g>=this.beats+Ii;if(b&&(v=Ii),r.workWeight=h?1:d,r.yaw=h?.205:f?-.416:U(-1.199,.205,d),r.look=f?.638:h?.076+.294*l:.137-.143*d,r.tilt=h?.251*l:-.042,r.action("work",v),r.pose(t),this.emote(r,!s),r.b.neck.rotation.x+=.153*l,r.workWeight>0&&B4(r),b&&(this.beats++,e.events.cue("forge",C0.clone(),1,r)),h){po.copy(C0).addScaledVector(J1,.558),po.y-=.009;const z=i===2?1-.165*j(.861,1.47,n)-.835*j(2.248,3.953,n):0;this.placeBlade(e,po,J1.clone().negate(),z)}else f&&this.receipt(e,r,n);r.finishPose(t),o.finishPose(t);const x=Wc(o),w=Wc(r);if(i===0){const z=Es(-.032+.134*c,.58+.107*c,-.915-.133*c);Ye(e,z,x.clone().add(y(.229,-.154,.023)),1.082-.11*c,x,.923)}else if(i===1){const z=Es(-1.713+.487*c,.65-.097*c,-.47+.018*c);Ye(e,z,w.clone().add(y(-.091,-.133,-.107)),.967+.109*c,w,.941)}else if(i===2&&n<3.283){const z=j(0,3.317,n),S=Es(-.037,.045-.038*z,.012),M=Es(.448+.131*z,.509+.212*z,-.951+.357*z);Ye(e,M,S,.638-.261*z,C0,.917)}else if(i===2){const z=Es(-1.398,.799-.117*c,-.587);Ye(e,z,w.clone().add(y(0,-.091,-.133)),.771,w,1.06)}else if(i===3){const z=Es(-.353,.74+.128*l,-.75+.11*l);Ye(e,z,x.clone().add(y(.135,-.088,.057-.212*l)),.777-.01*c,x,.92)}else if(n<1.946){const z=o.socket("weapon"),S=Es(-.502,.286+.352*c,-.454+.106*c);Ye(e,S,z.clone().add(y(.16,-.014,.026)),.682+.117*c,z,1.06)}else{const z=Es(-2.122+.396*c,.773-.148*c,-.217);Ye(e,z,w.clone().add(y(-.064,-.097,-.137)),.881,w,.873)}}receipt(e,t,s){const o=e.actor,i=j(.186,1.239,s),n=j(1.297,2.218,s),r=j(1.764,3.134,s),c=.041*k(A*i);po.set(10.369-.097*r,13.189+.026*i+.037*r+c,-6.354-.068*r);const l=y(.948,.174+.206*r,-.227-.344*r).normalize();this.placeBlade(e,po,l);const h=po.clone().addScaledVector(l,.441);h.y-=.03+.176*n,Is(t,"L",h,Q(.032,1.427,1.518),1-n,.374),t.mat.uniforms.uGrasp.value.y=.057+.11*n;const f=l.clone().applyQuaternion(Oc.copy(o.model.quaternion).invert());Oc.setFromUnitVectors(D9,f).multiply(Q(0,0,-1.471-.126*r)),Is(o,"R",po,Oc,i,1.997),o.mat.uniforms.uGrasp.value.x=.13+.87*j(.881,1.28,s),this.beats<3&&i>=1&&(this.beats=3,e.events.cue("draw",po.clone(),.45,o))}}const ad=7.26,Gn=3.53,Mh=4.229,E9=y(0,0,-1),U9=y(),Hc=y(),B9=y(),G9=new Te,O9=Q(A/2),Ai=(a,e,t,s)=>j(e,t,a)*j(s,t,a);class W9{center=y();text=new qr;hammer=new T9;mouth=0;last=-1;clock=0;frameFocus=y();place=(e,t,s)=>y(e,t,s).add(this.center);start(e){const{actor:t}=e;this.center.set(1.24,e.world.c.support(1.24,-104.27),-104.27),this.last=-1,this.clock=this.mouth=0,this.hammer.restore(e),t.armed=!1,t.look=t.tilt=0,t.pose(0);const s=e.battle.all.find(i=>i.boss).a;s.armed=!0,s.hit=0,s.speed=s.guard=0,s.opacity=1,s.look=s.tilt=0,s.action("idle",0),s.pose(0);const o=e.people.get("father");o.workWeight=0,o.hit=0,o.tilt=o.look=0,o.speed=0,o.action("idle",0),o.pose(0)}finish(e){const t=e.people.get("father"),s=e.battle.all.find(n=>n.boss).a;this.hammer.restore(e),s.model.visible=!1,s.opacity=1,s.hit=0,s.steel=0;const o=it.father;t.pos.set(o.x,e.world.land.support(o.x,o.z),o.z),t.model.visible=!1,t.yaw=o.yaw,t.action("idle",0),t.hit=0,t.opacity=1,t.speed=0,t.pose(0);const i=e.actor;i.tilt=i.look=0,i.action("idle",0),i.movement.reset(),i.pose(0),e.r.displayPass.uniforms.lens.value.set(0,0),this.last=-1}shadow(e,t,s,o){const i=e.battle.all.find(v=>v.boss).a,n=i.b;if(i.model.visible=s<4.93,!i.model.visible)return;const r=j(.01,.71,s),c=j(2.29,Gn,s),l=j(1.39,2.77,s),h=j(2.931,Gn,s)*j(4.59,3.821,s),f=j(2.397,3.48,s),d=Ai(s,2.33,3.58,4.63);i.pos.copy(this.place(.344-.081*c,-.013,-2.65+f*.82)),i.yaw=A+.051,i.opacity=(.69+.31*r)*j(4.914,3.826,s),i.steel=.132,i.armed=!0,i.action("lunge",.093+.317*h),i.pose(t),n.body.rotation.set(-.137-.16*d,.153-.413*h,-.053-.056*d),n.hip.position.y=.847+.079*r-.061*c,n.neck.rotation.set(-.142+.198*r,.046,0),n.head.rotation.set(-.164+.256*r+.086*d,.034-.069*l,.117-.111*l),n.upperL.rotation.set(-.19-.465*h,-.344,-.365-.7*h),n.foreL.rotation.set(.32+.324*l,.061,-.209);const p=i.model.worldToLocal(U9.copy(o)),u=B9.set(.473-.084*l,1.148+.264*l,-.156+.038*l);Hc.subVectors(p,u).normalize();const m=h*(p.distanceTo(u)-1.11);u.addScaledVector(Hc,m);const g=G9.setFromUnitVectors(E9,Hc);Is(i,"R",i.model.localToWorld(u),g,1,.92),n.weapon.quaternion.copy(O9),n.weapon.position.copy(a0),i.mat.uniforms.uGrasp.value.set(1,.531),i.mat.uniforms.uFace.value.set(-.398,0,-.476,.161),i.mat.uniforms.uFocus.value.set(-.001,-.001-.005*d),i.mat.uniforms.uBlink.value*=.23,s>=2.619&&s-t<2.619&&e.events.cue("strong",i.pos,.89,i),s>=Gn&&s-t<Gn&&(e.events.cue("impact",o,.976),e.events.cue("clash",o,.802)),s>=4.212&&s-t<4.212&&e.events.cue("fall",i.socket("body",y(0,.307,.04)),.83)}actors(e,t,s){const o=e.actor,i=e.people.get("father");e.people.get("guide").model.visible=!1;const n=j(1.571,3.416,s),r=j(2.49,3.482,s),c=Ai(s,Gn,3.799,4.86),l=j(3.527,4.416,s),h=j(1.441,1.994,s)*j(3.471,3.059,s),f=Ai(s,1.137,2.29,3.928),d=j(4.51,6.478,s),p=j(4.741,6.598,s),u=j(6.221,7.26,s),m=j(3.74,4.524,s),g=this.place;i.model.visible=!0,i.opacity=1,i.workWeight=0;const v=U(-4.965,0,n);i.pos.copy(g(v+.073*l,0,U(-.172,0,n)+.071*l-.012*u)),i.yaw=A/2+r*1.213+.122*l,i.speed=h*3.971,i.drive=1,i.side=0,i.tilt=0,i.look=0,i.action("idle",0),i.pose(t,!0);const b=i.b.body;yh(i,d,u),b.rotation.x-=.097*h+.104*r-.134*c+.053*d,b.rotation.y+=-.159*r+.157*d,b.rotation.z+=.106*c-.068*d,i.b.neck.rotation.x+=.067*r-.04*c,i.b.head.rotation.x+=.048*r-.044*d-.199*c+.183*u,i.b.head.rotation.z+=.068*c+.076*d,i.b.upperL.rotation.x+=.58*r,i.b.foreL.rotation.x+=.379*r,i.b.upperR.rotation.z+=.246*r,i.b.foreR.rotation.x+=.054*r,i.mat.uniforms.uGrasp.value.set(U(.971,.19,j(4.08,4.306,s)),.143),i.mat.uniforms.uFace.value.set(-.31*h-.6*c,.42*c,.283*r-.52*d,.12*u),i.mat.uniforms.uSpeak.value=.449*c+.124*l,i.mat.uniforms.uBlink.value=O(i.mat.uniforms.uBlink.value,.922*c),o.pos.copy(g(.368+.092*f-.047*m,0,1.12-.278*r-.271*m-.067*d)),o.yaw=-.159-.292*r-.073*d,o.tilt=0,o.look=0,o.action("idle",0),o.pose(t,!0),yh(o,p,u),o.b.body.rotation.x+=.065*f+.098*c-.136*m-.075*d,o.b.body.rotation.y-=.137*f,o.b.head.rotation.x+=.03*f-.067*l-.037*d,o.b.head.rotation.y+=.085*r-.075*d,o.b.foreL.rotation.x+=.263*f+.233*c,o.b.upperR.rotation.z+=.124*f,o.mat.uniforms.uFace.value.set(-.477*l,.131*c,.82*f+.624*l,-.14*m),o.mat.uniforms.uSpeak.value=.125*f+.323*l+.177*c,o.mat.uniforms.uBlink.value=O(o.mat.uniforms.uBlink.value,.53*c);const x=j(3.222,3.802,s);this.contact(o,i,x,m,j(3.826,4.703,s)),i.finishPose(t),o.finishPose(t),s>=Mh&&this.hammer.fall(e,s-Mh),this.shadow(e,t,s,i.socket("body",y(.005,.154,.116))),s>=5.88&&s-t<5.88&&e.events.cue("land",i.pos,.478);for(const w of[1.98,2.313,2.633,2.93,3.238])s>=w&&s-t<w&&e.events.cue("step",i.pos,.865)}contact(e,t,s,o,i,n=0){Is(t,"L",e.socket("body",y(.14-.061*n,.251-.257*n,-.116-.033*n)),Q(1.58-.407*n,-.451,.289),s,.186),Is(e,"R",t.socket("upperL",y(.081,-.156,-.017)),Q(1.79,.166,-.018),i,.214),Is(e,"L",t.socket("upperR",y(.068,-.112,-.104)),Q(1.283,.418,.544),o,.139),e.mat.uniforms.uGrasp.value.set(.21+.131*i,.21+.091*o),t.mat.uniforms.uGrasp.value.y=.116+s*.193*(1-n)}frame(e,t){const{actor:s,sceneTime:o}=e,i=e.people.get("father"),n=e.battle.all.find(p=>p.boss).a;this.actors(e,t,o);const r=this.place,c=Ai(o,3.524,3.581,3.856)*e.prefs.shake,l=Ai(o,1.616,1.739,1.827),h=n.socket("head",y(0,.05,-.089)),f=s.socket("head",y(0,.043,-.094)),d=document.getElementById("shadow-line");if(d&&(d.style.opacity=String(j(.155,.487,o)*j(2.797,2.39,o))),o<1.724){const p=j(0,1.88,o),u=r(1.38-.271*p,1.69+.025*p,-1.03-.131*p),m=h.clone().add(y(.102,-.093,.02));Ye(e,u,m,.804-.262*p,h,1.1,-.016)}else if(o<2.57){s.mat.uniforms.uBlink.value=O(s.mat.uniforms.uBlink.value,l*.85);const p=r(1.31+.046*o,1.619,-.466);Ye(e,p,f.clone().add(y(-.015,-.047,-.118)),.564,f,1.06)}else if(o<3.138){const p=j(2.52,3.26,o);Ye(e,r(3.721-.401*p,1.241+.082*p,2.11-.51*p),r(-.537+.397*p,1.043,-.204),2.531-.308*p,i.socket("body"),.48,.013*p)}else if(o<4.412){const p=j(3.221,4.53,o),u=i.socket("body",y(0,.183,.087)),m=r(2.176-.241*p,1.287+.241*p,-.791+.358*p),g=u.clone().add(y(0,.076+.062*p+.021*c*T(87*o),.068*p-.154));Ye(e,m,g,1.229+.018*p,u,.917,.018+.015*c*k(o*92))}else if(o<5.339){const p=this.hammer.head,u=j(4.325,5.439,o);Ye(e,r(-1.756+.054*u,.326,.764-.097*u),p.clone().add(y(.077,.078-.031*u,-.067)),.74-.157*u,p,1.197)}else{const p=j(5.231,7.53,o),u=this.frameFocus.lerpVectors(i.socket("head"),f,.5),m=r(-2.09+.36*p,1.327-.353*p,1.353-.216*p);Ye(e,m,u.clone().add(y(.024,-.21+.068*p,0)),1.395-.366*p,u,.827)}}lines(e,t){const{actor:s,line:o}=e,[i,n,r]=e.talking.lines[o],c=e.people.get("father");o!==this.last&&(this.clock=0,this.mouth=0,this.last=o,this.text.begin(n,r));const l=this.clock+=t,h=i==="林洛";this.text.sample(l),this.mouth=he(this.mouth,this.text.jaw,34,t);const f=o===2?j(this.text.duration-.32,this.text.duration+.74,l):0;this.actors(e,t,ad+1),hn(c,!h,this.text,l,this.mouth,.083),hn(s,h,this.text,l,this.mouth,-.083);const d=Ai(l,0,.308,.794),p=k(l*3.42)*.031;s.b.head.rotation.x-=.042+.167*f,s.b.neck.rotation.x-=.085*f,s.b.head.rotation.y+=.024*f,s.mat.uniforms.uFace.value.x-=.234,c.b.head.rotation.x+=.074+.086*d-.526*f+p,c.b.head.rotation.z+=.064+.112*f,c.mat.uniforms.uBlink.value=O(c.mat.uniforms.uBlink.value,.21+.79*f),this.contact(s,c,1,1,1,j(.12,1,f)),s.finishPose(t,!0),c.finishPose(t,!0);const u=j(0,3,l),m=this.place;if(h){const g=s.socket("head",y(0,.048,-.108)),v=g.clone().add(y(-.052,-.036,-.112));Ye(e,m(-1.266+.136*u,1.332,-.526),v,.753-.066*u,g,.937)}else{const g=c.socket("head",y(0,.044,-.108)),v=o===1?m(-.856+.097*u,1.243-.104*u,1.436):m(-.712+.15*u,1.161,1.218-.177*u),b=g.clone().add(y(.069,-.046-.047*f,.071-.023*u));Ye(e,v,b,o===1?.753:.614-.036*u,g,1.17,-.027*f)}}}function vo(a,e,t=1){const s=a.length-1;if(e<=a[0][0])return a[0][t];if(e>=a[s][0])return a[s][t];let o=0;for(;o<s-1&&e>a[o+1][0];)o++;const i=a[o],n=a[o+1],r=n[0]-i[0],c=(n[t]-i[t])/r,l=(e-i[0])/r,h=f=>{if(!f||f===s)return 0;const d=(a[f+1][t]-a[f-1][t])/(a[f+1][0]-a[f-1][0]),p=(a[f][t]-a[f-1][t])/(a[f][0]-a[f-1][0]),u=(a[f+1][t]-a[f][t])/(a[f+1][0]-a[f][0]);return p*u<=0?0:Math.sign(c)*ee(W(d),2*W(p),2*W(u))};return U(i[t],n[t],l*l*(3-2*l))+l*(1-l)*r*((1-l)*h(o)-l*h(o+1))}const Io=12,na=8.07,rd=[new ln("L"),new ln("R")],H9=y(),W1=1.923,v2=2.43,El=2.285,aa=(a,e,t,s,o)=>j(a,e,o)*(1-j(t,s,o));function Ul(a,e,t,s,o,i,n,r=.24){if(n<=0)return;Is(a,e,H9.set(t,s,o),i,n,r);const c=a.b[`hand${e}`].quaternion,l=a.b[`fore${e}`].quaternion,h=Ge(2*Math.atan2(c.y,c.w)),f=Q(0,E(h,-2.18,2.18)*.779*n);l.multiply(f),c.premultiply(f.invert())}function Bl(a,e,t,s,o,i,n,r,c=1,l=0){a.goal.set(t,s,o),e.model.worldToLocal(a.goal),a.pole.set(a.d*r,-.038,-1).normalize(),a.orient.setFromEuler(new Ks(i,n,l,"YXZ")),a.solve(e.b,c)}function cd(a,e,t,s,o,i){a.yaw=i,a.pos.set(t,s,o),a.pose(e,!0),a.model.updateWorldMatrix(!0,!1)}const N9=[[0,-.302,1.012,2.156,-.076,.037,.021,-.236],[.226,-.319,.903,2.087,-.45,-.11,.096,-.17],[.423,-.374,.769,2.011,-.646,-.24,.167,-.03],[.535,-.392,.985,1.922,-.529,-.248,.143,-.061],[.669,-.39,1.33,1.822,-.532,-.11,.105,-.14],[.857,-.342,1.631,1.528,-.547,.136,-.046,-.21],[.993,-.294,1.677,1.324,-.497,.263,-.15,-.119],[1.126,-.256,1.584,1.233,-.529,.176,-.148,-.056],[1.291,-.249,1.719,1.08,-.379,-.038,-.069,-.15],[1.471,-.313,1.664,.893,-.283,-.216,.062,-.254],[1.618,-.384,1.436,.682,-.107,-.22,.13,-.31],[1.794,-.389,.942,.578,.053,-.148,.1,-.376],[1.949,-.366,.146,.523,.066,-.068,.06,-.292],[2.1,-.358,-.704,.501,.012,0,.018,-.121]],$9=[[0,-.135,.156,2.028,0],[.325,-.135,.156,2.028,0],[.459,-.13,.227,2.099,-.611],[.598,-.123,.668,2.118,-.816],[.741,-.083,1.106,1.959,-.725],[.848,-.081,1.279,1.687,-.196],[.962,-.122,1.202,1.328,.074],[1.039,-.145,1.157,1.255,.019],[1.351,-.145,1.157,1.255,.019],[1.478,-.161,1.256,1.189,-.69],[1.607,-.227,1.279,.926,-.739],[1.715,-.254,.911,.734,-.466],[1.845,-.247,.273,.639,-.426],[1.96,-.221,-.445,.598,-.487],[2.09,-.206,-1.27,.521,-.52]],Q9=[[0,-.464,.156,2.253,0],[.456,-.464,.156,2.253,0],[.573,-.477,.246,2.282,-.822],[.681,-.506,.663,2.267,-1.01],[.825,-.53,1.166,2.086,-.971],[.979,-.55,1.39,1.603,-.581],[1.148,-.531,1.397,1.22,-.399],[1.314,-.494,1.199,.78,-.34],[1.468,-.481,1.056,.592,-.567],[1.661,-.511,.722,.452,-.653],[1.791,-.526,.196,.364,-.539],[1.959,-.491,-.635,.385,-.449],[2.092,-.46,-1.429,.377,-.443]];function I9(a,e,t,s){const o=a.actor,i=o.b,n=z=>vo(N9,e,z),r=n(1),c=n(2),l=n(3),h=j(.006,.229,e),f=aa(.506,.807,1.366,1.678,e);cd(o,t,r,Io+c-.966,l,0),i.hip.position.set(0,.966,0),i.hip.rotation.set(-.068*f,-.128*k(e*5.43),n(6)*.48),i.body.rotation.set(n(4),n(5),n(6)),i.neck.rotation.set(.16*f,-n(5)*.29,-n(6)*.32),i.head.rotation.set(n(7)+.14*f,.094-.56*n(5),-.42*n(6));const d=aa(.015,.167,.581,.863,e),p=j(.656,1.206,e);for(const z of rd){const{s:S,d:M}=z,q=S==="R",F=q?$9:Q9,P=V=>vo(F,e,V),L=.104*T(P(4))-.189*k(P(4))+.056;Bl(z,o,P(1),Io+(e<.677?O(L,P(2)):P(2)),P(3),P(4),-M*(.126+.197*f),.17+f*(q?.38:.619));const C=i[`upper${S}`].rotation,R=i[`fore${S}`].rotation;if(q){const V=aa(0,.356,.441,.81,e),H=j(.47,.919,e);C.set(.138-V*.957+.78*H,.12+.22*H,.261+.262*V+.262*H+.691*j(1.267,1.748,e)),R.set(.343+.577*V+.452*H-.415*j(.96,1.52,e),.139,.024),Ul(o,S,r+.464,Io+c+.671,l+.247,Q(-.35,-.28,1.862),j(1.464,1.824,e),.43)}else{C.set(.16+.82*p,-.18,-.24-.753*p+.263*j(1.542,1.919,e)),R.set(.306+.257*p,.17,.02);const V=j(.582,.844,e),H=1-j(.174,.309,e);Ul(o,S,-.621-.209*V,Io+1.073+.278*V+.206*H,1.291+.117*V+.267*H,Q(0,-.276,-A/2).multiply(Q(A/2-.115-.54*V)),d)}}const u=o.mat.uniforms;u.uGrasp.value.set(.197+.229*f,.148*(1-d)),u.uPresent.value.y=d*.739,u.uFace.value.set(-.361*h,.051,-.216-.392*f,.02),u.uMuscle.value.x=.571*h,u.uSpeak.value=.12*f,o.finishPose(t);const m=j(0,.964,e),g=j(1.36,W1,e),v=s?-.1:.1,b=y(-.234,Io+1.328+.398*m-.538*g,1.539-.705*j(.247,1.724,e)),x=y(-2.743-.49*v-.353*m+.426*g,Io+1.614+1.01*m+1.466*g,2.669-.617*m+.191*g),w=y(r,Io+c+.396,l);Ye(a,x,b,2.007+.55*m+.216*g,w,.374,v*.225*k(e*A))}const Nc=[[-.1,4.819,.446,.046],[0,4.56,.422,.012],[.37,3.399,.392,-.122],[.736,2.253,.378,.072],[.966,1.723,.382,-.167],[1.087,1.634,.537,-.258],[1.23,1.711,.959,-.147],[1.408,1.493,1.61,-.181],[1.588,.925,2.268,-.297],[1.694,.59,2.399,-.718],[1.8,.613,2.453,-.665],[2.1,.922,2.469,-.192],[v2,.963,2.45,-.074]],$c=[[-.14,.965,.731,-.137],[0,.955,.727,-.166],[.167,.703,.69,-.382],[.314,1.017,.568,-.264],[.446,1.46,.406,.003],[.612,1.593,.366,.046]],j1=.498;function jh(a,e,t,s,o){const i=gt(e);Ul(a,e,-i*.121*s,t,na-.062*s,Q(A/2,i*(.756+.147*s)),o,1.16);const n=a.mat.uniforms.uGrasp.value;n[e==="R"?"x":"y"]=U(n[e==="R"?"x":"y"],1-.842*s,o)}function Y9(a,e,t,s){const o=a.actor,i=o.b,n=(e-.446)/.368,r=A*n,c=j(.195,.474,e),l=j(.102,.34,e),h=s?l:1-j(1.041,1.268,e),f=s?0:j(1.051,1.56,e),d=s?c:1-j(1.077,1.55,e),p=s?c*k(r):0,u=s?aa(0,.16,.181,.33,e):aa(1.48,1.689,1.8,2.212,e),m=s?-.035*p:.076*Math.sin(5.41*e)*d,v=(s?U(vo($c,e),1.46+.326*n-.044*p,j(.441,.603,e)):vo(Nc,e))+j1,b=s?vo($c,e,2)+.047*p:vo(Nc,e,2),x=na-b,w=s?vo($c,e,3)-.106*c*(1-T(r))*.5:vo(Nc,e,3),z=A*(1+f);cd(o,t,m,v-.96,x,z),i.hip.position.set(0,.96,0);const S=k(A*f);i.hip.rotation.set(-.061*d,.11*d+.217*S,.06*p),i.body.rotation.set(w,-.229*S+(s?.165*p:-.201*d),-.078*p+.061*S),i.neck.rotation.set(-.265*w,.143*p,0),i.head.rotation.set(-.479*w+(s?.433:-.393)*h,-.387*S,.023);for(const q of rd){const{s:F,d:P}=q;let L=0;if(s){const N=(n+(P>0?0:1))*.5,$=Math.floor(N),_=N-$,D=j(.597,1,_),G=k(A*D),I=.73+.652*($+D)-(P>0?0:.326),Y=U(v+.615,1.46+j1+I,c);jh(o,F,Y,G,h),L=k(A*(n-.23))*P}else{const N=P>0?.771:.431,$=j(1.007,1.11,e);i[`upper${F}`].rotation.set(.67-.493*f,.093*P,P*(.361+.691*S+.17*u)),i[`fore${F}`].rotation.x=.394+.349*S+.269*u,jh(o,F,v+N+.052*k(7.438*e+.683*P),$,h),L=P*(.811+.174*k(e*7.125))}const C=na-.036-.083*P*L,R=.28+.41*d+.133*u,V=v-.568+.127*L,H=-P*(.072+.039*W(L));if(s)Bl(q,o,U(-.175*P,H,d),U(j1+.108,V,d),U(na-.729+.115*P,C,d),-.55*d,P*.162,R,1,P*.166*d);else{const N=j(1.326,1.584,e),$=k(A*f),_=.187*P+.113+.152*$,D=P*.196+.068*$*P,G=5.62+P*.221,I=m+T(z)*P*.218-k(z)*_,Y=x+k(z)*P*.218+T(z)*_,Z=j(1.048,1.278,e),K=U(U(H,I,Z),D,N),X=U(U(C,Y,Z),G,N),ie=U(V+.159*$*P,j1+.104,N);Bl(q,o,K,ie,X,-.54*d,-.109*P,R,1-j(2.088,2.391,e),-.133*P*d)}}const M=o.mat.uniforms;if(M.uFace.value.set(-.432*d-.62*u,.221*d,-.278*d-.562*u,-.257*S),M.uMuscle.value.x=.776*h,M.uSpeak.value=.194*h+.246*u,o.finishPose(t),s){const q=j(0,El,e),F=y(2.759-.384*q,v+.28-1.181*q,8.151-.935*q),P=y(m,v+.145,7.735);Ye(a,F,P,2.441-.23*q,P,.358,-.019*q)}else{const q=j(.54,v2,e),F=1.904*q-.551,P=2.141+.869*j(.739,1.667,e),L=y(m+.38*q,v+.123+.279*q,x+.103*(1-q)),C=y(m+2.814*T(F),v+.132-.651*d+.327*q,x+2.884*k(F));Ye(a,C,L,P,L,.375,-.017*S)}}const _9=[[.281,"step",.34],[.532,"jump",.93],[1.041,"step",1.23],[1.549,"wind",.36],[1.703,"splash",1.3],[2.02,"cord",.71],[2.594,"cord",.655],[3.012,"jump",.69],[3.514,"land",1.33]],X9=[[.213,"jump",1.18],[.389,"cord",1],[.816,"cord",.74],[1.164,"cord",.93],[1.521,"cord",.864],[1.89,"cord",.779],[2.41,"splash",.92],[3.061,"step",1.12],[3.693,"land",.87]];class K9{active=!1;down=!0;last=-1;get cut(){return this.down?W1:El}get length(){return this.down?W1+v2:El+W1}start(e,t){this.active=!0,this.down=t,this.last=-1,e.battle.cancel();const s=e.actor;s.look=s.tilt=0,s.carry.progress=s.combat=0,s.armed=!1,s.pose(0)}frame(e,t){const s=e.sceneTime;s>=this.cut===this.down?Y9(e,this.down?s-this.cut:s,t,!this.down):I9(e,this.down?s:this.length-s,t,!this.down);for(const[n,r,c]of this.down?_9:X9){if(this.last>=n||s<n)continue;const l=e.actor.pos.clone();r==="splash"&&l.set(-.433,12.526,.583),r==="cord"&&l.set(0,l.y+1.45,na),r==="step"&&n>.41&&l.set(-.145,13.051,1.255),e.events.cue(r,l,c)}this.last=s;const i=O(1-j(0,.128,s),1-j(.017,.125,W(s-this.cut)),j(this.length-.139,this.length,s));e.ui.layer.style.setProperty("--shaft",String(i))}finish(e){if(!this.active)return;this.active=!1,e.ui.layer.style.removeProperty("--shaft"),e.r.displayPass.uniforms.lens.value.set(0,0);const t=e.actor,{loc:s,yaw:o}=e.s;t.pos.set(s.x,e.world.c.support(s.x,s.z),s.z),t.yaw=o,t.turnSpeed=t.look=t.tilt=0,t.movement.reset(),t.pose(0),e.camera.reset(o,.021),e.camera.frame(0)}}const qh=a=>(a+24)%24,Z9=(a,e)=>W(Ge(a-e));class J9{constructor(e){this.r=e;const t=this.world=new P6(e),s=this.actor=new Aa(e,e.root,"hero","林洛"),o=this.input=new T7(e.gl.domElement),i=this.camera=new Gf(e,s,t.land),n=this.events;this.ride=new gp(e),this.people=new P7(e,t,n),this.markers=new _7(e,t,s),this.battle=new $f(e,e.root,s,t.land,o,i,this.s,this.prefs,n),this.hud=new l8(e,o,this.battle,this.prefs,n),this.fx=new j8(this),this.ui=new b9(this),this.audio=new P8(this),n.onSignal=r=>{this.fx.signal(r),this.audio.signal(r)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=r=>this.key(r),n.onDeath=()=>this.lost(),n.onBoss=()=>{St(this.s.flags,"atGate"),this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},n.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;passage=new K9;dialogue=new S9;farewell=new W9;hearth=new V9;witness=new P9;ride;world;actor;camera;input;events=new Hf;people;markers;s=Yi();saved=Z5();prefs=J5();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=it.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return Pp(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*nl),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,K4(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=it[e]||it.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;X4(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="travel"&&e!=="travel"&&this.passage.finish(this),t==="talk"&&e!=="talk"&&(this.hearth.end(this),this.witness.end(this),this.dialogue.end(this)),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){(this.mode==="intro"||this.talking?.who==="ashes")&&this.farewell.finish(this),this.hearth.end(this),this.witness.end(this),this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+zs.length)%zs.length,s=zs[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=Yi();o.seen=Ke.map(i=>i.id),o.cleared=kr.map(i=>i.id),o.opened=S0.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):Yi();if(this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear,t.weapon),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&t.chapter===4&&Me(t,"atGate")){this.bossScene();return}}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,n=this.battle;let r=e.x,c=e.z;(!o.limit(r,c)||o.blocked(r,c,o.support(r,c)+.16,.241,1.46))&&(r=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=n.c=o,n.zone=e.zone,i.floor=o.sole,i.yaw=t,i.pos.set(r,o.support(r,c),c),i.stepLift=[0,0],this.s.loc={x:r,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&Ce(i.pos,this.s.pin)<3.55&&(this.s.pin=null),n.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear,this.s.weapon),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode==="travel"){this.passage.active&&["pause","cancel","confirm","jump","interact","skip"].includes(e)&&this.transition(!0);return}if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.passage.active||this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(e=!1){const t=this.passage;this.transitioning&&(e||this.sceneTime>=(t.active?t.cut:.388))&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),(e||this.sceneTime>=(t.active?t.length:1.11))&&(t.active&&!e&&this.ui.arrival(),t.finish(this),this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=it[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=Zt(e),e.mp=R0(e),e.doses=Kn(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||Me(e,t)),this.battle.energy=_s(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=qh(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=xa(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=Zt(e),e.mp=R0(e),this.battle.energy=_s(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=Y4(t,e);if(!(e==="river"&&!Me(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=ba(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!Me(this.s,"riverSword")||(this.s.weapon=e,this.actor.equipment(this.s.gear,e),this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(St(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=qt.find(i=>i.token===e.id);e.id==="valleyBox"?(St(t.flags,"cup"),t.doses=Kn(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;St(t.flags,e.id);const s=or(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&Ce(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(St(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=h8(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.hearth.start(this),this.witness.start(this),this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;this.hearth.end(this),this.witness.end(this);const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=or(s)>=3?2:1,s.target="main",s.pin=null,St(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=ee(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!Me(s,"salve")&&s.herbs>=3?(s.herbs-=3,St(s.flags,"salve"),s.xp+=57,s.doses=Kn(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(St(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&Me(s,"answer")&&!Me(s,"letterDone")?(St(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(St(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(St(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(St(s.flags,"record"),Me(s,"riverSword")||(s.target="spring")),t==="memory"&&!Me(s,"ember")&&(St(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&(this.farewell.finish(this),s.flags=s.flags.filter(i=>i!=="atGate"),this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0)),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(it.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&Ce(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let n,r=1/0;for(const c of S0){if(c.zone!==this.zone||!Fa(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||i&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=Ce(s,c);if(l>c.range||W(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=Z9(Ne(c.x-s.x,s.z-c.z),this.camera.heading);let f=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(f-=.84),c.kind==="forge"&&e.chapter>=4&&(f-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(f-=.73),c.kind==="ember"&&Me(e,"ember")&&(f+=1.42),f>=r)continue;let d=c.name;c.kind==="person"&&(d="交谈 · "+c.name),c.kind==="circle"&&(d=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(d="修炼 · 灵泉之眼"),c.kind==="chest"&&(d="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(d="采集 · "+c.name),c.kind==="well"&&(d="沿古井下到暗河"),c.kind==="seal"&&(d="净化 · "+c.name),c.kind==="forge"&&(d="淬炼兵器"),c.kind==="ember"&&(d="拾起旧火钳"),c.kind==="blade"&&(d="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(d="查看 · "+c.name),n={id:c.id,label:d,at:y(c.x,s.y,c.z)},r=f}return n}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=it[e.id];if(t)switch(t.kind){case"well":this.passage.start(this,!0),this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),St(this.s.flags,"under"),Me(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null});break;case"rope":this.passage.start(this,!1),this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}St(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=Bi(s.x,s.z);if((o.id==="square"||o.id==="well"||Ce(s,o)<o.r||o.id==="bridge"&&at(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){St(t.seen,o.id),t.xp+=12;const n=t.seen.length===Ke.length;n&&(t.xp+=128,t.copper+=100,St(t.flags,"atlas")),n?this.events.tip("山川志 · 十三景齐集","踏遍石井村　·　修为 +140　·　铜钱 +100",!0):this.hud.arrival.discover(t.seen.length),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&Ce(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.farewell.start(this),this.setMode("intro"),this.save(!1)}endScene(){this.battle.all.find(e=>e.boss).a.model.visible=!1,this.camera.reset(-.66,-.09),this.speak("ashes")}renderScene(e){this.farewell.frame(this,e),this.sceneTime>=ad&&this.endScene()}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*k(s*.071));const i=o.pos,n=.741+.037*k(s*.12),r=-1.47*ee(1,t.cam.aspect/1.53),c=k(n),l=T(n),h=3.48+.278*k(s*.186),f=t.cam;f.fov=f.aspect<1?64:51,f.updateProjectionMatrix();const d=i.x+l*r,p=i.z+c*r;f.position.set(d-c*h,i.y+1.649+.053*k(s*.31),p+l*h),f.lookAt(d+c*14,i.y+2.22,p-l*14),f.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const u of this.markers.entries)u.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:n}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),Ce(s.pos,zs[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const r of["realm","arts","gear","settings"])if(t.hit(r)){this.openTab(r);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const r=nr(i);r&&!o.threatened&&(n.yaw=Ne(r.x-s.pos.x,s.pos.z-r.z),n.pitch=-.057),r||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(n.look(t,!!o.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(s.movement.repose.observe(this,e),o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=qh(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?ee(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=E(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);this.mode==="travel"&&this.passage.active?this.passage.frame(this,t):i==="talk"&&this.talking?.who==="ashes"?this.farewell.lines(this,t):i==="talk"&&this.witness.active?this.witness.frame(this,t):i==="talk"&&this.hearth.active?this.hearth.frame(this,t):i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const n=s.shelter,r=s.cam.position;n.begin(this.zone==="surface"&&this.mode==="play"?this.position:void 0),n.feet(this.actor,r);for(const c of this.battle.all)(c.active||c.boss&&this.mode==="intro")&&n.feet(c.a,r);if(this.zone==="surface")for(const c of this.people.all)n.feet(c.a,r);this.zone==="surface"&&this.mode==="play"&&n.meadow.update(this.time),s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),n=T1[e]||it[e]||ir[e],r=t??(i?0:n.x),c=s??(i?Number(e.slice(4)||5.6):n.z),l=i?"under":T1[e]?"surface":it[e]?.zone||ir[e]?.zone||"surface",h=o??(T1[e]?.look??0)*A/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:r,z:c,zone:l},h)}}const eg=`
uniform sampler2D scene;
void main(){
 vec2 result=vec2(0.);
 for(int y=0;y<4;y++)for(int x=0;x<4;x++){
   vec2 cell=(gl_FragCoord.xy-.5)*4.+vec2(x,y);
   vec2 jitter=fract((cell.x+cell.y*48.)*vec2(.618034,.414214))-.5;
   vec2 uv=(cell+.5+jitter*.871)/vec2(48.,28.);
   vec3 c=textureLod(scene,uv,0.).rgb;
   float l=dot(c,vec3(.213,.715,.072));
   // The clipped log mean is robust to blades, flames and the sun's disc.
   float logY=log2(clamp(l,.005524,1.4142));
   vec2 off=uv-vec2(.5,.431);
   float weight=(.156+.844*exp(-dot(off,off)*7.14))*(1.-.715*smoothstep(.31,1.4,l));
   result+=weight*vec2(.9375+.125*logY,1.);
 }
 gl_FragColor=vec4(result*.0625,0.,1.);
}`,tg=`
uniform sampler2D cells,previous;
uniform float daylight,rain,delta,cut,cave;
void main(){
 vec2 sum=vec2(0.);
 for(int j=0;j<7;j++)for(int i=0;i<12;i++)sum+=texelFetch(cells,ivec2(i,j),0).rg;
 float logY=8.*sum.x/max(.001,sum.y)-7.5;
 float key=mix(-5.37,-3.43,daylight)-.468*rain;
 float ev=clamp((key-logY)*.283,-.278,.618);
 // Preserve the authored dark adaptation of the shaft and the blade.
 ev=mix(ev*mix(.527,1.,daylight),.0,cave);
 vec2 saved=texelFetch(previous,ivec2(0),0).rg;
 float old=saved.x+saved.y/255.-.325;
 float speed=ev<old?4.38:1.94;
 float stop=mix(old,ev,max(cut,1.-exp(-delta*speed)));
 float q=(stop+.325)*255.;
 gl_FragColor=vec4(floor(q)/255.,fract(q),.325+ev,1.);
}`,Qc=(a=1,e=1)=>new ns(a,e,{depthBuffer:!1,minFilter:la,magFilter:la,generateMipmaps:!1}),Th=(a,e)=>new Pe({uniforms:a,vertexShader:Pi,fragmentShader:e,depthTest:!1,depthWrite:!1});class sg{tiles=Qc(12,7);back=Qc();current=Qc();reduce=Th({scene:{value:null}},eg);meter=Th({cells:{value:this.tiles.texture},previous:{value:null},daylight:{value:1},rain:{value:0},delta:{value:.016},cut:{value:1},cave:{value:0}},tg);last=y(0,1e6);look=y();gaze=y();zone=-1;lastTime=-1e4;reset(){this.zone=-1}update(e,t,s,o,i,n,r,c,l,h){const f=this.meter.uniforms;o.getWorldDirection(this.gaze);const d=this.zone!==c||this.last.distanceToSquared(o.position)>19.36||this.look.dot(this.gaze)<.682||Math.abs(this.lastTime-l)>.416||Math.abs(f.daylight.value-n)>.39;this.last.copy(o.position),this.look.copy(this.gaze),this.zone=c,this.lastTime=l,t.material=this.reduce,this.reduce.uniforms.scene.value=i,e.setRenderTarget(this.tiles),e.render(t,s);const p=this.current;return this.current=this.back,this.back=p,t.material=this.meter,f.previous.value=p.texture,f.daylight.value=n,f.rain.value=r,f.cave.value=c,f.cut.value=Number(d),f.delta.value=E(h,0,.119),e.setRenderTarget(this.current),e.render(t,s),this.current.texture}}const ld=7.54,hd=29,fd=3.8,dd=14;class og{centre=y(0,1e5);direction=y();sun=y();aim=y();x=y();y=y();up=y(0,1,0);detail=y();local=y();bins=new WeakMap;live=[];epoch=0;collect=e=>{const t=e;if(!t.isInstancedMesh||t.frustumCulled||t.count<2||!t.instanceColor||t.instanceMatrix.usage!==Bt||!(t.layers.mask&78))return;let s=this.bins.get(t);s||(s={epoch:-1,m:t,version:-1,total:0,local:0,detail:0},this.bins.set(t,s)),(this.epoch!==s.epoch||s.total!==t.count||s.version!==t.instanceMatrix.version)&&this.split(s),this.live.push(s)};prepare(e,t,s){this.live.length=0,t.getWorldDirection(this.aim),(this.centre.distanceToSquared(t.position)>.21||this.direction.dot(this.aim)<.9983||this.sun.distanceToSquared(s)>9e-6)&&(this.epoch++,this.centre.copy(t.position),this.direction.copy(this.aim),this.sun.copy(s),this.x.crossVectors(this.up,s).normalize(),this.y.crossVectors(s,this.x).normalize(),this.detail.copy(this.centre).addScaledVector(this.direction,fd),this.local.copy(this.centre).addScaledVector(this.direction,dd)),e.traverseVisible(this.collect)}split(e){const{m:t}=e,s=t.geometry;s.boundingSphere||s.computeBoundingSphere();const{center:o,radius:i}=s.boundingSphere,n=t.instanceMatrix.array,r=t.instanceColor.array,{x:c,y:l,detail:h,local:f}=this,d=(g,v)=>{if(g!==v){for(let b=0;b<16;b++){const x=16*g+b,w=16*v+b,z=n[x];n[x]=n[w],n[w]=z}for(let b=0;b<3;b++){const x=3*g+b,w=3*v+b,z=r[x];r[x]=r[w],r[w]=z}}};let p=0,u=0,m=t.count;for(;u<m;){const g=16*u,v=n[g]*o.x+n[g+4]*o.y+n[g+8]*o.z+n[g+12],b=n[g+1]*o.x+n[g+5]*o.y+n[g+9]*o.z+n[g+13],x=n[g+2]*o.x+n[g+6]*o.y+n[g+10]*o.z+n[g+14],w=n[g]*n[g]+n[g+1]*n[g+1]+n[g+2]*n[g+2],z=n[g+4]*n[g+4]+n[g+5]*n[g+5]+n[g+6]*n[g+6],S=n[g+8]*n[g+8]+n[g+9]*n[g+9]+n[g+10]*n[g+10],M=Math.sqrt(O(w,z,S))*i,q=v-f.x,F=b-f.y,P=x-f.z;if(O(W(q*c.x+F*c.y+P*c.z),W(q*l.x+F*l.y+P*l.z))>M+hd+2.94){d(u,--m);continue}const L=v-h.x,C=b-h.y,R=x-h.z;O(W(L*c.x+C*c.y+R*c.z),W(L*l.x+C*l.y+R*l.z))<=M+ld+2.28&&d(u,p++),u++}e.epoch=this.epoch,e.total=t.count,e.detail=p,e.local=m,t.instanceMatrix.updateRanges.length===0&&(t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceColor.addUpdateRange(0,t.count*3)),t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,e.version=t.instanceMatrix.version}select(e){for(const t of this.live)t.m.count=t[e]}}const Fh=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],ig=a=>new Promise((e,t)=>{new Rh().load(Bh("media/"+a+".webp"),s=>{s.colorSpace=a.endsWith(".nor")?_c:Hl,s.wrapS=s.wrapT=fn,s.anisotropy=a==="leaf"||a==="grove"?2:4,a==="sky"&&(s.wrapT=Yc),a==="canopy"&&(s.wrapS=s.wrapT=Yc,s.colorSpace=_c,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+a)))});async function ng(a){const e=[...Fh,...Fh.map(n=>n+".nor"),"leaf","grove","sky","faces","wanderers","brocade","dermis","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const n=o.shift();s[n]=await Gh("材质「"+n+"」",()=>ig(n)),a(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const q1=(a,e=0)=>{const t=new ra(a+e,a,ca);return t.format=Dd,t.compareFunction=Uh,t.magFilter=t.minFilter=qo,new ns(a+e,a,{depthTexture:t,depthBuffer:!0,generateMipmaps:!1})},Ic=a=>new pr(-a,a,a,-a,.1,670),re=a=>({value:a});class ag{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new Eh({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const n=this.gl.extensions.has("EXT_color_buffer_float"),r=this.gl.getContext(),c=d=>r.getInternalformatParameter(r.RENDERBUFFER,d,r.SAMPLES),l=c(n?r.RGBA16F:r.RGBA8),h=c(r.DEPTH_COMPONENT24);this.coverage=[2,4].filter(d=>l?.includes(d)&&h?.includes(d));const f={type:n?Lh:z2,generateMipmaps:!1};this.sceneTarget=new ns(4,4,{...f,depthTexture:new ra(4,4,ca)}),this.waterTarget=new ns(4,4,{...f,depthTexture:new ra(4,4,ca)}),this.resolvePass=new Pe({uniforms:{src:re(this.sceneTarget.texture),depth:re(this.sceneTarget.depthTexture)},vertexShader:Pi,depthTest:!0,depthWrite:!0,depthFunc:Cd,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new ns(4,4,{...f,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new Yp(this.root,i,f.type),this.mirror=new zu(f.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,...this.mirror.uniforms,uSkyField:re(o),uProbeStrength:re(o?1:0),uScene:re(this.sceneTarget.texture),uSceneDepth:re(this.sceneTarget.depthTexture),uVP:re(new Tt),uClip:re(new Vt(this.cam.near,this.cam.far)),uScreen:re(new Vt(1,1)),uDrip:re(y(.084,.198,0)),uPlunge:re(new Et(0,0,-5,0)),uWakes:re(Array.from({length:7},()=>new Et(0,0,-30,0))),uTime:re(0),uDay:re(1),uRain:re(0),uSun:re(1),uCave:re(0),uQuality:re(2),uLight:re(y(-.63,.79,.35).normalize()),uSky:re(y(.062,.28,.66)),uHorizon:re(y(.73,.86,1)),uLampGrid:re(null),uEvening:re(0),uClouds:re(t.sky),uDirect:re(y(1.6,1.44,1.15)),uAmbient:re(y(.45,.49,.55)),uPlayer:re(y()),uObserver:re(this.cam.position),uFlame:re(y(12.2,13.5,-10.8)),uAura:re(y()),uLantern:re(y()),uFlash:re(0),uMagic:re(y()),uFarMap:re(this.far.depthTexture),uCloseMap:re(this.close.depthTexture),uFarProj:re(new Tt),uCloseProj:re(new Tt),uDetailProj:re(new Tt),uAtlas:re(new Et),uTexel:re(new Vt),tLeaf:re(t.leaf),tGrove:re(t.grove)},this.hungDepth=new Pe({defines:{HUNG:1},uniforms:this.uniforms,side:ot,colorWrite:!1,vertexShader:Wi,fragmentShader:this.solidDepth.fragmentShader}),this.plantDepth=qp(this),this.botanicalDepth=gi(this,!0),this.leafDepth=gi(this,!0,!0),this.bloomPass=new Pe({uniforms:{inputTex:re(null),axis:re(new Vt),threshold:re(.8)},depthTest:!1,depthWrite:!1,vertexShader:Pi,fragmentShader:op}),this.airPass=new Pe({uniforms:{...this.uniforms,eye:re(y()),worldRay:re(new Tt),depthTex:re(this.sceneTarget.depthTexture)},vertexShader:Pi,fragmentShader:np,depthTest:!1,depthWrite:!1}),this.contactPass=new Pe({uniforms:{depthTex:re(this.sceneTarget.depthTexture),radianceTex:re(this.sceneTarget.texture),pixel:re(new Vt),span:re(new Vt),clipRange:this.uniforms.uClip,sun:this.uniforms.uSun,quality:re(2),lightView:re(y())},vertexShader:Pi,fragmentShader:Zd,depthTest:!1,depthWrite:!1}),this.displayPass=new Pe({uniforms:{adapted:re(this.meter.current.texture),contactTex:re(this.contactMask.texture),bounceTex:re(this.contactMask.textures[1]),daylight:this.uniforms.uDay,weatherFront:this.uniforms.uWeather,lens:re(new Vt),airTex:re(this.airTarget.texture),airCell:re(new Vt),airEnabled:re(1),inputTex:re(this.sceneTarget.texture),depthTex:re(this.sceneTarget.depthTexture),bloomTex:re(this.bloomB.texture),pixel:re(new Vt),clipRange:re(new Vt(this.cam.near,this.cam.far)),sunUV:re(y()),intensity:re(1),bloomAmount:re(.11),vignette:re(1),damage:re(0),quality:re(2),exposure:re(.96),cave:this.uniforms.uCave},vertexShader:Pi,fragmentShader:ip,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new Yd;root=new _n;water=new _n;effects=new _n;resolvePass;waterTarget;cam=new Ta(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new Pe({colorWrite:!1,side:ot,vertexShader:Wi,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});hungDepth;plantDepth;botanicalDepth;meadowDepth;leafDepth;casters=new og;closeCam=Ic(hd);detailCam=Ic(ld);farCam=Ic(224);far=q1(4096);close=q1(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;coverage;sceneTarget;airTarget;airPass;contactMask=new ns(4,4,{count:2,type:z2,depthBuffer:!1,minFilter:la,magFilter:la,generateMipmaps:!1});contactPass;bloomA;bloomB;blitCamera=new pr(-1,1,1,-1,0,1);quad=new vt(new Ts(2,2),new Pe);bloomPass;displayPass;mirror;meter=new sg;figures=[];stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e],o=Math.min([0,0,1536,2304][e],Math.max(0,this.gl.capabilities.maxTextureSize-s)),i=o>=1024?o:0;if(this.uniforms.uAtlas.value.set(s/(s+i),i/(s+i),i/s,1/Math.max(1,i)),t!==this.far.width||s+i!==this.close.width||s!==this.close.height){this.far.dispose(),this.close.dispose(),this.far=q1(t),this.close=q1(s,i),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const n=this.gl.getRenderTarget();for(const r of[this.far,this.close])this.gl.setRenderTarget(r),this.gl.clear();this.gl.setRenderTarget(n)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),n=Math.max(2,Math.round(e*i)),r=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(n,r,!1);const c=[0,0,88,224][this.quality]*1048576,h=(this.quality===3?[4,2]:[2,4]).find(p=>this.coverage.includes(p)&&n*r*12*p<=c)??0;this.sceneTarget.samples!==h&&(this.sceneTarget.dispose(),this.sceneTarget.samples=h),this.mirror.resize(n,r,this.quality),this.sceneTarget.setSize(n,r),this.waterTarget.setSize(n,r),this.uniforms.uScreen.value.set(n,r);const f=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(n/f)),Math.max(1,Math.floor(r/f)));const d=this.quality>2?3:f;this.airTarget.setSize(Math.max(1,Math.ceil(n/d)),Math.max(1,Math.ceil(r/d))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/n,1/r),this.contactMask.setSize(Math.ceil(n/2),Math.ceil(r/2)),this.contactPass.uniforms.pixel.value.set(1/n,1/r)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:n=1,normal:r=.72,scale:c=1,gray:l=0,tri:h=0,gloss:f=.1,emission:d=0}=t,p={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7,ceramic:8,patina:9,culm:10,bark:11,pine:12},u=["lamp","vines","awning"].includes(e),m=["karst","shoal","flowstone","geode"].indexOf(e)+1,g=["copper","cinder"].indexOf(e)+1,v=m?{uFissure:re(this.maps.schist),uFissureN:re(this.maps["schist.nor"])}:{},b=new Pe({name:e,defines:u?{HUNG:1}:m?{GROTTO:m}:g?{LODE:g}:{},vertexColors:!0,side:ot,vertexShader:Wi,fragmentShader:ep,uniforms:{...this.uniforms,...v,uAge:re(p[e]||0),uBase:re(o?this.maps[o]:null),uDetail:re(o?this.maps[o+".nor"]:null),uTint:re(new mt(i).multiplyScalar(n)),uNormalAmp:re(r),uTiling:re(o?c:0),uGray:re(l),uTri:re(h),uGloss:re(f),uEmission:re(d)}});return this.mats.set(e,b),b}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=re(this.maps[s]),e["n"+t]=re(this.maps[s+".nor"])}return new Pe({name:"Mountain floor",vertexShader:tp,fragmentShader:sp,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:n,key:r,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:j(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-j(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),o.shade).multiply(n),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),o.shade).multiply(n),s.uAmbient.value.set(.347,.436,.541).multiply(n),s.uDirect.value.set(2.893,2.511,2.081).multiply(r),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,n=this.uniforms.uLight.value;e.position.copy(n).multiplyScalar(310),e.lookAt(0,0,0);const r=e===this.detailCam,c=r?t.width-t.height:t.height,l=2*e.right/c,h=s.clone().applyQuaternion(e.quaternion.clone().invert());h.x=Math.round(h.x/l)*l,h.y=Math.round(h.y/l)*l,h.applyQuaternion(e.quaternion),e.position.add(h),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),t.viewport.set(r?t.height:0,0,c,c),i.setRenderTarget(t),r||i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(e!==this.farCam&&this.quality>1?2:7),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),e!==this.farCam&&this.quality>1&&(e.layers.set(6),this.root.overrideMaterial=this.botanicalDepth,i.render(this.root,e)),r&&this.meadowDepth&&(e.layers.set(8),this.root.overrideMaterial=this.meadowDepth,i.render(this.root,e)),e.layers.set(5),this.root.overrideMaterial=this.hungDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,n=this.uniforms;this.frame++,n.uTime.value=e,this.air.sky.visible=n.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const r=i.getWorldDirection(y()),c=1.881/i.projectionMatrix.elements[5];if(!n.uCave.value){if(this.farDirty||this.quality>0)for(const g of this.figures)g(c,!0);if(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,n.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),n.uFarProj.value),this.farDirty=!1,this.lastLight.copy(n.uLight.value)),this.quality>0){const g=i.position.clone().addScaledVector(r,dd);this.casters.prepare(this.root,i,n.uLight.value);try{this.casters.select("local"),this.shadows(this.closeCam,this.close,g,n.uCloseProj.value),this.close.width>this.close.height&&(this.casters.select("detail"),g.copy(i.position).addScaledVector(r,fd),this.shadows(this.detailCam,this.close,g,n.uDetailProj.value))}finally{this.casters.select("total")}}}const l=o.info.render.calls;for(const g of this.figures)g(c,!1);this.mirror.draw(this),o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),n.uCave.value||this.air.composite(o,i,this.sceneTarget);const h=this.displayPass.uniforms,f=this.bloomPass.uniforms,d=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;d===this.waterTarget&&(o.setRenderTarget(d),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),n.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),n.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),h.inputTex.value=d.texture;const p=this.quality>0;if(p){const g=this.contactPass.uniforms,v=i.projectionMatrix.elements;g.span.value.set(2/v[0],2/v[5]),g.lightView.value.copy(n.uLight.value).transformDirection(i.matrixWorldInverse),g.quality.value=this.quality,g.depthTex.value=d.depthTexture,g.radianceTex.value=d.texture,this.quad.material=this.contactPass,o.setRenderTarget(this.contactMask),o.render(this.quad,this.blitCamera)}if(h.airEnabled.value=p&&n.uSun.value>.05?1:0,h.airEnabled.value){const g=this.airPass.uniforms;g.depthTex.value=d.depthTexture,g.eye.value.copy(i.position),g.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}p&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),f.inputTex.value=d.texture,f.axis.value.set(1.55/this.bloomA.width,0),f.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),f.inputTex.value=this.bloomA.texture,f.axis.value.set(0,1.55/this.bloomB.height),f.threshold.value=0,o.render(this.quad,this.blitCamera)),p?h.adapted.value=this.meter.update(o,this.quad,this.blitCamera,i,d.texture,n.uDay.value,n.uRain.value,n.uCave.value,e,t):this.meter.reset(),h.bloomAmount.value=p?.072*this.glow:0,h.vignette.value=this.vignette,h.quality.value=this.quality,h.damage.value=s,h.exposure.value=this.atmosphere*U(1.35,.876,n.uDay.value),h.depthTex.value=d.depthTexture;const u=n.uLight.value,m=u.clone().multiplyScalar(300).add(i.position).project(i);h.sunUV.value.set(m.x*.5+.5,m.y*.5+.5,r.dot(u)),h.intensity.value=p?n.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-l,this.stat.faces=o.info.render.triangles}}async function rg(){const a=be("#load");let e=0,t=0,s=0,o=0,i=0;function n(){const v=e*.547+t*.221+s*.11+o*.112+i*.01;be("#percent").textContent=Math.round(v*100)+"%",be("#progress-fill").style.transform="scaleX("+v+")"}const[r,c,l,h]=await Promise.all([ng(v=>{e=v,n()}),Sp(v=>{t=v,n()}),Xd(v=>{s=v,n()}).then(v=>(s=1,n(),v)),Promise.all([xp(v=>{o=v,n()}),Ud(v=>{i=v,n()})]).then(([v])=>(o=i=1,n(),v))]),f=be("#world"),d=new ag(f,r,c,l,h),p=new J9(d);let u=performance.now(),m=u;const g=v=>{const b=p.prefs.fps;if(b&&v+.66<m){requestAnimationFrame(g);return}m=b?Math.max(v-1e3/b*.85,m)+1e3/b:v;const x=Math.max(1e-4,(v-u)/1e3);u=v,p.frame(x),requestAnimationFrame(g)};f.addEventListener("webglcontextlost",v=>{v.preventDefault(),p.mode==="play"&&p.pause(),a.hidden=!1,a.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),f.addEventListener("webglcontextrestored",()=>location.reload()),p.frame(.001),a.hidden=!0,requestAnimationFrame(g)}rg().catch(a=>{const e=be("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',be("p",e).textContent=a instanceof Oh?a.message+"。请检查网络和游戏文件后重试。":"请使用支持 WebGL 2 的现代浏览器。"+String(a.message),console.error(a)});
