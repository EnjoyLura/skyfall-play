import{s as q,c as E,m as H,f as he,V as x,a as k,b as F,T as W,P as C,d as B,h as ce,e as $,n as Y1,g as tt,i as qe,j as At,k as ee,l as k2,o as vd,p as Re,t as Xs,q as Ne,r as pe,u as Oe,v as te,w as b0,x as Ao,y as z2}from"./anatomy-BfkSgpwJ.js";import{B as e0,a as Tt,F as c0,V as rt,M as vt,S as Pe,N as bd,b as nt,A as Ch,P as As,c as Dh,I as Ps,C as mt,Q as Fe,G as B0,E as eo,d as Ct,D as Aa,R as $l,H as Rh,e as Et,f as mn,L as Ro,g as yd,O as vr,W as rs,h as fa,i as Pa,U as da,j as Vt,k as Ql,l as Jc,m as Vh,n as xd,o as wd,p as br,q as La,r as Il,s as Eh,t as nn,u as hs,T as Bh,v as Yl,w as el,x as Ft,y as Gt,z as kd,J as Uh,K as pa,X as S2,Y as zd,Z as Sd,_ as Md,$ as jd,a0 as qd,a1 as Td,a2 as Fd,a3 as M2,a4 as Zn,a5 as Ad,a6 as j2,a7 as Pd,a8 as Ld,a9 as Cd,aa as Dd,ab as Rd,ac as Gh,ad as Oh,ae as q2,af as Vd,ag as Ed}from"./engine-CKZaKISu.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const Cr=globalThis.SKYFALL;function Wh(r){const e=Cr?.files?.[r];return e||"./"+r+(Cr?"?v="+Cr.revision:"")}async function Hh(r,e){const t=location.protocol==="https:"||location.protocol==="http:";for(let s=0;;s++)try{return await e()}catch(o){if(!t||s>=3)throw new Nh(r+"加载失败",{cause:o});await new Promise(i=>setTimeout(i,[390,1240,2970][s]))}}class Nh extends Error{}function yr(r,e,t,s){let o=0;return Hh(e,async()=>{const i=await fetch(Wh("objects/"+r+".bin"));if(!i.ok||!i.body)throw await i.body?.cancel(),Error("HTTP "+i.status);const n=Number(i.headers.get("content-length"));let a=0;const c=i.body.pipeThrough(new TransformStream({transform(h,d){if(a+=h.length,s&&n){const p=Math.min(.989,a/n);p-o>.007&&(s(p),o=p)}d.enqueue(h)}})),l=t==="raw"?c:c.pipeThrough(new DecompressionStream(t)),f=await new Response(l).arrayBuffer();if(!f.byteLength||n&&!i.headers.has("content-encoding")&&n!==a)throw Error("文件传输中断");return f})}const ps=()=>new rt,Jn={transparent:!0,depthTest:!0,depthWrite:!1,blending:Ch,side:nt,forceSinglePass:!0};function Bd(r,e){const t=new As(1,1,90,8),s=new Pe({...Jn,uniforms:e,vertexShader:`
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
    }`}),o=new Ps(t,s,5);return o.frustumCulled=!1,r.add(o),o}function Ud(r,e){const t=new As(1,1,72,4),s=new Pe({...Jn,uniforms:e,vertexShader:`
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
   }`}),o=new Ps(t,s,33);return o.visible=!1,o.frustumCulled=!1,r.add(o),o}function $h(r,e=!1){const s=e?12:14,o=121*s*2,i=new e0,n=new Tt(new Float32Array(3*o),3),a=[],c=[],l=new Float64Array(121*s),f=new Float64Array(121),h=new Float64Array(121),d=new Float64Array(s);for(let D=0;D<121;D++){const U=D/120;f[D]=.56+.74*q(.025,.4,U),h[D]=q(.02,.094,U)}for(let D=0;D<s;D++)for(let U=0;U<121;U++){const Q=Math.sin(U/120*6.1+D);l[D*121+U]=.24+.53*Q*Q;const I=(D*121+U)*2;a.push(-1,U/120,D,1,U/120,D),U>0&&c.push(I-2,I-1,I,I,I-1,I+1)}i.setAttribute("position",n),i.setAttribute("strip",new c0(a,3)),i.setIndex(c);const p={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new rt(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=Bd(r,p),m=Ud(r,p),g=new vt(i,new Pe({...Jn,uniforms:p,...e?{defines:{CELADON:1},blending:bd,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));g.frustumCulled=!1,r.add(g);const v=new vt(new As(1,1),new Pe({...Jn,uniforms:p,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));v.frustumCulled=!1,r.add(v);const b=new e0,y=e?23:64,w=new Tt(new Float32Array(y*3),3),z=new Tt(new Float32Array(y),1);b.setAttribute("position",w),b.setAttribute("size",z);const S=new Dh(b,new Pe({...Jn,uniforms:p,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));S.frustumCulled=!1,r.add(S);const M=[],j=ps(),T=ps(),A=ps(),P=ps(),L=ps(),R=ps(),V=ps(),O=ps(),N=ps(),G=Array.from({length:y},(D,U)=>[U*.61803%1,Math.sin(U*124.25),Math.sin(U*85.2+.7),Math.sin(U*87.48)]),Y=Array.from({length:121},ps);return function(D,U,Q,I=0,K=0,Z=0,X=0,se=!1,oe){const ie=X>.002,ae=(1-q(.022,.386,I))*X,ne=q(.023,.727,I);if(p.form.value=Z,m.visible=ie&&p.form.value>.007&&p.form.value<.993,m.visible&&(m.position.copy(U.position),m.quaternion.copy(U.quaternion)),u.visible=ie&&ae>.015,g.visible=ie&&I>.008,S.visible=ie&&I>.32,v.visible=!1,u.visible&&(u.position.copy(U.position),p.still.value=ae),p.clock.value=D,p.speed.value=.55*K+.45*I,!ie){M.length=0;return}if(e||p.tint.value.set(se?1.35:.036,se?.58:.759,se?.08:1.482),!g.visible){M.length=0;return}const re=U.quaternion;j.set(1,0,0).applyQuaternion(re),T.set(0,1,0).applyQuaternion(re),A.set(0,0,1).applyQuaternion(re),oe?P.copy(oe):P.copy(U.position).addScaledVector(A,.827-.097*ne).addScaledVector(T,-.017+.036*ne);const le=Q.position.distanceTo(U.position),me=oe?0:q(13,54,le),ye=(.53*I+.14*K+.191*ne+.247)*X;for(p.strength.value=ye,p.amp.value=e?.861:1,ne>.58&&me>.02&&ye>.005&&(v.visible=!0,v.position.copy(U.position).addScaledVector(T,.04).addScaledVector(A,.13),v.scale.setScalar((1.4+Math.min(8,le*.097))*me),v.quaternion.copy(Q.quaternion)),M.length&&M[0].p.distanceToSquared(P)>49&&(M.length=0),!M.length||M[0].t<D-1e-5?M.unshift({t:D,p:P.clone()}):M[0].p.copy(P);M.length>2&&M[M.length-2].t<D-.725;)M.pop();let be=0;for(let ge=2;ge<s;ge++)d[ge]=ge*2.39996-D*(1.9+ge*.088);for(let ge=0;ge<121;ge++){const ue=ge/120,De=ue*(.372+.628*ue),Le=D-De*(oe?.195:.215+.148*ne+.216*K);for(;be+2<M.length&&M[be+1].t>Le;)be++;const Se=M[be],ze=M[be+1]||Se,Me=oe?.23:1;Y[ge].lerpVectors(Se.p,ze.p,E((Se.t-Le)/Math.max(Se.t-ze.t,.001))).addScaledVector(A,oe?ue*.164:ue*(1.96+1.35*ne)),Y[ge].addScaledVector(j,Me*.088*ue*Math.sin(D*4.41-9*ue)),Y[ge].y+=Me*.124*ue*Math.sin(D*4.7-11*ue)}for(let ge=0;ge<121;ge++){const ue=ge/120;N.subVectors(Y[Math.min(120,ge+1)],Y[Math.max(0,ge-1)]).normalize(),R.subVectors(Q.position,Y[ge]),O.crossVectors(N,R).normalize(),ge===0&&O.lengthSq()<.3&&O.copy(j),ge!==0&&O.dot(V)<0&&O.negate(),V.copy(O);const De=p.speed.value*q(0,.051,ue),Le=(oe?.264:1)*(.065+.081*ne+.063*I+.035*K)*(1+ue*.96+me*1.43)*(1+.109*De*Math.sin(52*ue-10*D));for(let Se=0;Se<s;Se++){const ze=Se*121+ge,Me=ze*2;if(L.copy(Y[ge]),Se>=2){const ke=d[Se]+ue*(6.88+Se*.913)+Math.sin(ue*12-D*4+Se)*.34,je=.73*Math.sin(21*ue-D*6+Se*1.321)+.26*Math.sin(15*ue-D*3.1+Se*7),Xe=Le*(.64+.118*Se)*l[ze]*(f[ge]+De*h[ge]*(.71+.49*je)),Ot=ke+De*(1.54*je+.053*Se+3.76*ue);L.addScaledVector(j,Xe*Math.sin(Ot)).addScaledVector(T,Xe*Math.cos(Ot))}const Ve=Se===0?Le*2.29:Se===1?Le*(.508-.187*De):Se<4?Le*(.612-.19*De):(Se>9?Le*(.067+.114*De):(.008+.0135*I+.014*De)*(oe?.32:1))*(1-ue*.61);n.setXYZ(Me,L.x-Ve*O.x,L.y-Ve*O.y,L.z-Ve*O.z),n.setXYZ(Me+1,L.x+Ve*O.x,L.y+Ve*O.y,L.z+Ve*O.z)}}if(S.visible)for(let ge=0;ge<y;ge++){const[ue,De,Le,Se]=G[ge],ze=(ue+D*(.7+I*.39+Se*.21))%1,Me=ze*120,Ve=Me|0;L.lerpVectors(Y[Ve],Y[Ve+1],Me-Ve);const ke=(oe?.23:1)*(.44+.58*I+.46*K)*(.15+ze*1.85);L.addScaledVector(j,De*ke).addScaledVector(T,Le*ke+(oe?.096:.33)*ze),w.setXYZ(ge,L.x,L.y,L.z),z.setX(ge,(oe?.49:1)*(.108+.078*Se+.136*I)*Math.sin(ze*Math.PI)*(.76+.48*Math.sin(ge+D*11)))}n.needsUpdate=w.needsUpdate=z.needsUpdate=!0}}let tl;function Gd(r){if(r.length!==704**2)throw Error("山林轮廓数据不完整");tl=r}async function Od(r){const e=await yr("canopy","山林轮廓","gzip",r);Gd(new Uint16Array(e))}function Ns(r,e,t=1.7){if(!tl)return-24;const s=E(he((r+176-t)*2),0,703),o=E(he((r+176+t)*2),0,703),i=E(he((e+208-t)*2),0,703),n=E(he((e+208+t)*2),0,703);let a=0;for(let c=i;c<=n;c++)for(let l=s;l<=o;l++)a=H(a,tl[l+c*704]);return a*.1-24}const sl={plain:{gloss:.038},culm:{gloss:.274},karst:{map:"cliff",gray:.69,scale:.213,tri:1,brightness:.358,normal:.824},shoal:{map:"schist",gray:.587,scale:.407,tri:1,brightness:1.826,normal:1},flowstone:{map:"rock",gray:.33,scale:.55,tri:1,brightness:1.171,normal:.871},copper:{map:"schist",scale:5.68,brightness:1.671,normal:.97,tri:1,gray:.877,gloss:.32},cinder:{map:"schist",scale:4.83,brightness:1.168,normal:1.34,tri:1,gray:.79,gloss:.28},geode:{gloss:.713},patina:{map:"stone",gray:.86,scale:1.38,brightness:2.84,normal:.325,tri:1,gloss:.672},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},hemp:{map:"cloth",color:16772558,scale:7.1,gray:.96,brightness:1.62,normal:.84,gloss:.092},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{map:"cloth",scale:1.626,normal:.39,gloss:.083,gray:1,brightness:2.373,emission:.339},ceramic:{map:"rock",normal:.183,gray:.935,scale:.96,brightness:3.08,gloss:.69},produce:{map:"lime",scale:2.19,normal:.32,gray:.98,brightness:4.34,gloss:.154},vines:{map:"moss",scale:1.23,normal:.41,gloss:.114,gray:.972,brightness:5.64},awning:{map:"cloth",scale:1.78,normal:.59,gloss:.065,gray:1,brightness:2.32},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function xr(r,e){if(!sl[e])throw new Error("Unknown material "+e);return r.material(e,sl[e])}const _=(r=0,e=0,t=0)=>new Fe().setFromEuler(new eo(r,e,t,"YXZ")),gi=(r=0)=>typeof r=="number"?new Fe().setFromAxisAngle(x(0,1,0),r):r instanceof eo?new Fe().setFromEuler(r):r,Wd=new mt;function J(r=16777215,e=1){return new mt(r).multiplyScalar(e)}function Je(r,e){return new c0(r,e)}class Vo{p=[];c=[];uv=[];idx=[];pins;parts;fasten(e,t,s){const o=this.parts??=[],i=this.pins??=[];for(let n=o.length;n<this.start;n++)o.push(s),i.push(e.x,e.y,e.z,t)}drape(e,t){const s=this.parts??=[],o=this.pins??=[],i=s.length;for(let n=i;n<this.start;n++){const a=3*(i+(n-i)%e);s.push(5),o.push(this.p[a],this.p[a+1],this.p[a+2],t)}}vertex(e,t,s,o,i,n=16777215,a=1){const c=Wd.set(n);return this.c.push(c.r*a,c.g*a,c.b*a),this.uv.push(o,i),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,o){this.idx.push(e,t,o,t,s,o)}get start(){return this.p.length/3}geometry(){const e=new e0;if(this.parts&&this.pins){if(this.parts.length!==this.start)throw new Error("Unbound wind geometry");e.setAttribute("hinge",Je(this.pins,4)),e.setAttribute("part",Je(this.parts,1))}return e.setAttribute("position",Je(this.p,3)),e.setAttribute("uv",Je(this.uv,2)),e.setAttribute("color",Je(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function _l(r,e=1){return e&&r.layers.enable(e),r}function to(r,e,t,s=1){const o=new vt(r,e);return _l(o,s),t.add(o),o}const T2=x(1,0,0),Hd=x(0,1,0),F2=x(0,0,1),Ba=x(),Ua=x();class _e{constructor(e=1){this.shadow=e}shadow;at=x();q=_();buckets=new Map;frame(e,t,s,o=0,i=this.shadow){const n=new _e(i);return n.at=this.point(e,t,s),n.q=this.q.clone().multiply(gi(o)),n.buckets=this.buckets,n}point(e,t,s){return x(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return x(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new Vo,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,o,i,n,a,c=1){return Ba.set(t,s,o).applyQuaternion(this.q).add(this.at),e.vertex(Ba.x,Ba.y,Ba.z,i,n,a,c)}patch(e,t,s,o,i,n=1,a=1,c,l=!1){const f=this.shape(e),h=f.start;for(let d=0;d<=o;d++)for(let p=0;p<=s;p++){const u=p/s,m=d/o;if(i(u,m,Ua),this.push(f,Ua.x,Ua.y,Ua.z,u*n,m*a,t,c?c(u,m):1),p&&d){const g=h+d*(s+1)+p,v=g-s-2;l?f.quad(v,g-1,g,v+1):f.quad(v,v+1,g,g-1)}}}panel(e,t,s,o,i,n=16777215,a=e.distanceTo(t),c=e.distanceTo(o),l=1){const f=this.shape(i),h=f.start;this.push(f,e.x,e.y,e.z,0,0,n,l),this.push(f,t.x,t.y,t.z,a,0,n,l),this.push(f,s.x,s.y,s.z,a,c,n,l),this.push(f,o.x,o.y,o.z,0,c,n,l),f.quad(h,h+1,h+2,h+3)}box(e,t,s,o,i,n,a,c=16777215,l){const f=l===void 0?this:this.frame(e,t,s,l);f!==this&&(e=0,t=0,s=0);const h=this.shape(a),d=e-o/2,p=e+o/2,u=t-i/2,m=t+i/2,g=s-n/2,v=s+n/2;let b=h.start;const y=(w,z,S,M,j,T=1)=>f.push(h,w,z,S,M,j,c,T);y(d,u,v,0,0,.9),y(p,u,v,o,0,.9),y(p,m,v,o,i),y(d,m,v,0,i),y(p,u,g,0,0,.9),y(d,u,g,o,0,.9),y(d,m,g,o,i),y(p,m,g,0,i),y(p,u,v,0,0,.9),y(p,u,g,n,0,.9),y(p,m,g,n,i),y(p,m,v,0,i),y(d,u,g,0,0,.9),y(d,u,v,n,0,.9),y(d,m,v,n,i),y(d,m,g,0,i),y(d,m,v,0,0),y(p,m,v,o,0),y(p,m,g,o,n),y(d,m,g,0,n),y(d,u,g,0,0,.63),y(p,u,g,o,0,.63),y(p,u,v,o,n,.63),y(d,u,v,0,n,.63);for(let w=0;w<6;w++,b+=4)h.quad(b,b+1,b+2,b+3);return this}beam(e,t,s,o,i,n=16777215){const a=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new Fe().setFromUnitVectors(Hd,c.clone().normalize());this.box(a.x,a.y,a.z,s,c.length(),o,i,n,l)}rod(e,t,s,o,i,n=16777215,a=9,c=!0){const l=this.shape(i),f=t.clone().sub(e),h=f.length();if(h<1e-6)return;f.normalize();const d=f.clone().cross(Math.abs(f.z)>.92?T2:F2).normalize(),p=f.clone().cross(d),u=l.start;for(let m=0;m<=a;m++){const g=m/a*W,v=F(g),b=k(g),y=d.x*v+p.x*b,w=d.y*v+p.y*b,z=d.z*v+p.z*b;if(this.push(l,e.x+y*s,e.y+w*s,e.z+z*s,g*s,0,n,.88),this.push(l,t.x+y*o,t.y+w*o,t.z+z*o,g*s,h,n),m){const S=u+m*2;l.quad(S-2,S,S+1,S-1)}}if(c)for(let m=0;m<2;m++){const g=m?t:e,v=m?o:s;if(v<=0)continue;const b=l.start;for(let y=0;y<a;y++){const w=y/a*W,z=F(w)*v,S=k(w)*v;this.push(l,g.x+d.x*z+p.x*S,g.y+d.y*z+p.y*S,g.z+d.z*z+p.z*S,z,S,n),y>1&&(m?l.idx.push(b,b+y-1,b+y):l.idx.push(b,b+y,b+y-1))}}}cyl(e,t,s,o,i,n,a=16777215,c=12,l=o,f=!0){this.rod(x(e,t-i/2,s),x(e,t+i/2,s),o,l,n,a,c,f)}ball(e,t,s,o,i,n,a,c=16777215,l=12,f){const h=f!==void 0?this.frame(e,t,s,f):this;h!==this&&(e=0,t=0,s=0),h.patch(a,c,l,Math.max(4,Math.round(l*.63)),(d,p,u)=>{const m=(d-.5)*W,g=(p-.5)*C;u.set(e+o*k(m)*F(g),t+i*k(g),s+n*F(m)*F(g))},W*o,C*i,(d,p)=>.7+.3*p)}loft(e,t,s=16777215,o=20,i,n=[-C,C]){const a=this.shape(t),c=a.start,l=Math.max(...e.map(h=>h[1]));let f=0;for(let h=0;h<e.length;h++){const[d,p,u=p,m=0,g=0]=e[h];h&&(f+=Math.hypot(d-e[h-1][0],p-e[h-1][1]));for(let v=0;v<=o;v++){const b=B(n[0],n[1],v/o),y=x(m+p*k(b),d,g+u*F(b)),w=i?.(y,b,h);if(this.push(a,y.x,y.y,y.z,b*l,f,s,w===void 0?1:w),h&&v){const z=c+h*(o+1)+v,S=z-o-2;a.quad(S,S+1,z,z-1)}}}}ring(e,t,s,o,i,n,a,c=16777215,l=24,f=6){this.patch(a,c,l,f,(h,d,p)=>{const u=W*h,m=d*W;p.set(e+k(u)*(o+F(m)*n),t+k(m)*n,s+F(u)*(i+F(m)*n))},o*W,W*n)}tube(e,t,s,o=16777215,i=6){const n=this.shape(s),a=n.start,c=x();let l=x(),f=x(),h=0;for(let d=0;d<e.length;d++){const p=e[d],u=e[Math.min(e.length-1,d+1)].clone().sub(e[Math.max(0,d-1)]).normalize();d?h+=p.distanceTo(e[d-1]):l.copy(u).cross(Math.abs(u.z)>.95?T2:F2).normalize(),f.crossVectors(u,l).normalize(),l.crossVectors(f,u).normalize();const m=typeof t=="number"?t:t[d];for(let g=0;g<=i;g++){const v=g/i*W;if(c.copy(p).addScaledVector(l,F(v)*m).addScaledVector(f,k(v)*m),this.push(n,c.x,c.y,c.z,v*m,h,o),d&&g){const b=a+d*(i+1)+g,y=b-i-2;n.quad(y,y+1,b,b-1)}}}}finish(e,t,s=""){const o=new B0;o.name=s;for(const{s:i,key:n,shadow:a}of this.buckets.values()){if(i.idx.length===0)continue;const c=to(i.geometry(),xr(e,n),o,a);c.name=s+" · "+n,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(o),o}}class Qh{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let o=this.parts.get(s);return o||(o=new _e,this.parts.set(s,o)),o}finish(e,t,s){for(const[o,i]of this.parts)i.finish(e,t,s+" "+o);this.parts.clear()}}const Nd=`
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
}`,F0=(r,e,t,s,o,i,n)=>({id:r,name:e,x:t,z:s,r:o,look:i,desc:n}),Ze=[F0("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),F0("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),F0("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),F0("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),F0("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),F0("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),F0("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),F0("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),F0("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),F0("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),F0("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),F0("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),F0("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],L1=Object.fromEntries(Ze.map(r=>[r.id,r])),U0=-176,G0=-208,ol=352,vi=704,We=vi+1,ct=ol/vi,Qe=(r,e,t,s=!1)=>({name:r,pts:t,width:e,stone:s}),Lo=[Qe("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Qe("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Qe("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Qe("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Qe("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Qe("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Qe("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Qe("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Qe("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Qe("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Qe("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Qe("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Qe("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Qe("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Qe("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Qe("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Qe("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Qe("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Qe("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Qe("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Qe("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],Ih=[Qe("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Qe("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Qe("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Qe("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],wr=[Qe("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Qe("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Qe("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Qe("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],ea=[Qe("north spring",3.2,[[-61.7,-114.7,56.42,2.16],[-62,-111.6,56.09,3.57],[-61,-108.5,56,4.61]]),Qe("east spring",3.1,[[108.3,-157.31,44.71,2.71],[105.4,-151.73,43.78,3.18],[107.29,-146.6,43.08,4.17],[110.4,-142.2,42.07,2.913],[109.76,-135,41.38,3.22],[107.3,-131.61,41.126,3.841],[107,-128,41,3.872]])],Ks=[{x:-56,z:-52.5,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-108.5,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],Ga={x:3,z:-93},an={x:6.2,z:2.45},Oi={x:-86,z:43},Yt=(r,e,t,s,o,i=12,n=0)=>({x:r,z:e,w:t,d:s,rot:o*C/180,y:i,type:n}),Po=[Yt(9.6,-11.35,10.3,6,-9,12,3),Yt(-9.4,-12.2,9.7,6.2,13,12,2),Yt(-16.3,-1.52,6.4,5.3,77,12,2),Yt(-10,14.4,7.3,5.4,169),Yt(10.8,13.1,8.2,5.3,-149),Yt(17.8,7.2,5.5,4,-83,12,2),Yt(-7.9,-23.6,6.6,4.7,14,13.5),Yt(6.5,-23.2,7,6,-36,13.3,1),Yt(-20.1,-16.9,5,4.7,125,11.9,2),Yt(-24.7,-2,7,5,70,11.6,1),Yt(-17.7,19.8,6,4.5,140,11.3,2),Yt(-8.1,24.7,6.6,5,165,11.3),Yt(9.5,23.5,7.5,4.5,-151,11.5,2),Yt(22.8,-5.7,7.4,5,-45,11.9,1),Yt(21.9,14.1,6.6,5.6,-130,11.4),Yt(16.8,-20.3,6.3,5,-21,12.2,2)];function $d(r,e,t){const s=r-t.x,o=e-t.z,i=k(t.rot),n=F(t.rot);return{x:n*s-i*o,z:i*s+n*o}}function Ni(r,e){const t=s=>ce(r-s.x,e-s.z);return ce(r,e)<4.85?Ze[1]:t(Ze[2])<7.3?Ze[2]:$(r)<22&&$(e)<19?Ze[0]:$(r+34)<11&&$(e-18)<9||r<-26&&r>-46&&e>26&&e<34?Ze[5]:r>74&&e<-117||r>86&&e<-104?Ze[12]:r>33&&r<83&&e<-73||r>53&&r<84&&e<-54?Ze[11]:r<-36&&e<-62?Ze[3]:r<-32&&e<-6.2&&e>=-62&&r>-82?Ze[4]:r<-34&&e>-25?Ze[6]:r>24&&e>=-71&&e<25?Ze[9]:e>47&&r>=-36&&r<25?Ze[7]:r>=24&&e>=25?Ze[8]:e<-28?Ze[10]:Ze[0]}function O0(r,e=.6){const t=new Ct(r.pts.map(s=>x(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const Qd=We*We,t0=()=>new Float32Array(Qd),ut=t0(),Mo=t0(),$i=t0(),bi=t0(),Ie=t0(),Yh=t0(),k0=t0(),il=t0(),nl=t0(),C1=t0(),_h=t0(),A2=t0(),al=t0(),Xh=t0(),Kh=t0(),wo=t0(),Oa=r=>E(Math.floor(r/ct),0,vi);function rl(r,e,t,s,o){const i=Oa(r-U0),n=Oa(e-G0),a=Oa(t-U0),c=Oa(s-G0);for(let l=n;l<=c;l++)for(let f=i;f<=a;f++)o(l*We+f,U0+f*ct,G0+l*ct)}function Dr(r,e,t){const s=new Map,o=O0(r,1.3),i=r.pts.some(n=>n[3]!==void 0);for(let n=1;n<o.length;n++){const a=o[n-1],c=o[n];let l=r.width;if(i){let h=1/0;for(let d=1;d<r.pts.length;d++){const p=r.pts[d-1],u=r.pts[d],m=Y1(a.x,a.z,p[0],p[1],u[0],u[1]),g=ce(a.x-B(p[0],u[0],m),a.z-B(p[1],u[1],m));g<h&&(h=g,l=B(p[3]??r.width,u[3]??r.width,m))}}const f=l+(e?10:6);rl(a.x-f,a.z-f,a.x+f,a.z+f,(h,d,p)=>{const u=Y1(d,p,a.x,a.z,c.x,c.z),m=d-B(a.x,c.x,u),g=p-B(a.z,c.z,u),v=tt(m*m+g*g),b=B(a.y,c.y,u);if(e){if(r.name==="gorge"&&(p<46.35||d<-47)||r.name==="main"&&(p>46.35||p<-52.25)||r.name==="head"&&(p>=-52.25||p<-108.3)||r.name==="head"&&p>=-60&&$(d+56)>11||r.name==="east"&&p<=Ks[3].z||r===ea[0]&&p>Ks[2].z||r===ea[1]&&p>Ks[3].z)return;const y=v-l;if(y<wo[h]){const w=1/H(.01,ce(c.x-a.x,c.z-a.z));il[h]=(c.x-a.x)*w,nl[h]=(c.z-a.z)*w,wo[h]=y,Xh[h]=l,Ie[h]=b,Yh[h]=r.name==="east"?1:0,Kh[h]=ea.includes(r)?1.72:r.name==="gorge"?3:r.name==="east"?1.05:2.5,al[h]=r.name==="gorge"?1:0}}else{const y=r.name==="ford"||r.name==="bank"||r.name==="streamside"||r.name==="headland",w=1-q(l*.69,l+(y?2.78:5.4),v),z=w-E(v/l)*6e-4;if(z>A2[h]&&(C1[h]=b,_h[h]=w,A2[h]=z),w>.002){const M=s.get(h);(!M||v<M.d)&&s.set(h,{d:v,w:l,y:b,f:w})}const S=1-q(l-.3,l+.42,v+qe(d*.83,p*.83)*.32);Mo[h]=H(Mo[h],S),r.stone&&($i[h]=H($i[h],S))}})}if(t)for(const[n,{d:a,w:c,y:l,f}]of s){const h=a/c,d=f**1.52/(.28+h*h),p=t.get(n);p?(p.sum+=l*d,p.weight+=d,h<p.core&&(p.core=h,p.height=l)):t.set(n,{sum:l*d,weight:d,core:h,height:l})}}function ot(r,e,t,s,o,i){const n=(r-t)/o,a=(e-s)/i;return 1-q(.04,1,n*n+a*a)}function Id(r,e){const t=At(r*.069,e*.069),s=qe(r*.5,e*.5),o=q(108,165,H($(r),$(e+32)));let n=12+q(22,110,-e)*27+q(36,130,$(r))*9+o*(31+t*28)+(5*t+s*.27+qe(.022*r,.022*e)*8)*q(20,70,ce(r,e));if(n+=ot(r,e,-63,-82,39,38)*4+ot(r,e,-119,-65,37,39)*17,n+=ot(r,e,-78,-55,24,21)*20+ot(r,e,-36,-54,12,17)*12,r<-66&&r>-104&&e<-48&&e>-104){const l=ot(r,e,-87,-69,13.1,12.4),f=ot(r,e,-82,-80,14,17);n=B(n,50.6+t*7,f),n=B(n,57.85+t*2+s*.29,l)}if(n+=ot(r,e,86,46,42,50)*9+ot(r,e,37,-42,19,30)*9,n+=ot(r,e,52,56,37,35)*6.66,n+=ot(r,e,61,-102,28,25)*22,r<-41&&e>9){const l=ot(r,e,-93,51,55,49),f=25.76-.374*(r+95)-.144*(e-53)+t*1.69+s*.33,h=ee(26.13+.031*(r+99)+t*1.29,f);n=B(n,h,l),n+=ot(r,e,-82,41,9.75,6.9)*1.12}if(r>69&&e<-51){const l=q(103,128,r)*q(-51,-91,e)*q(-202,-166,e),f=40.3-.191*(e+124)+t*4.8+s*.48,h=ot(r,e,155,-146,21,18)*11+ot(r,e,148,-82,20,19)*5;n=B(n,f+h-q(142,170,r)*13,l);const d=q(69,79,r)*q(-99,-123,e)*q(-169,-143,e);n=B(n,40.7-.132*(e+124)+t*6.3,d);const p=1-q(4,13,$(e+123.5)+t*2);r>124?n=B(n,40.18+t*1.16,p*q(124,132,r)*q(151,139,r)):r<97&&(n=B(n,40.24+t*1.37,p*q(66,74,r)))}const a=103+.15*(e+120)+k(e*.12)*2,c=1-q(14,29,$(r-a)+t*4.8);if(n=B(n,12.7+t*3,c*q(56,106,-e)*q(135,128,-e)),n=B(n,7+t*3,ot(r,e,54,-74,36,17)),r>70&&e<-52&&e>-117){const l=q(70,82,r)*q(112,90,r)*q(-117,-105,e)*q(-52,-65,e);n=B(n,ee(n,15.4+t*8.7+s*1.12),l)}return n=B(n,13+t*2,ot(r,e,-1,70,55,28)),e<-52.25&&(n=B(n,e<-108.3?57:39.7,ot(r,e,-59,-75,31,51))),e>=-52.25&&(n=B(n,9+t*1.2,ot(r,e,-57,-42,24,20))),e>=46.35&&(n-=ot(r,e,-1,53,21,17)*17),n}function Yd(){wo.fill(100),Ie.fill(-200);for(const e of wr)Dr(e,!0);for(const e of ea)Dr(e,!0);const r=new Map;for(const e of Lo)Dr(e,!1,r);for(const[e,t]of r){const s=t.sum/t.weight;$(s-C1[e])>.001&&(C1[e]=B(t.height,s,q(.19,.789,t.core)))}rl(-176,-208,176,144,(e,t,s)=>{let o=Id(t,s);const i=ce(t,s),n=_h[e]*(Ie[e]>40.67?q(1.42,4.82,wo[e]):1);if(Ie[e]>-100){const a=wo[e]+At(t*.5,s*.5)*.85,c=Xh[e],l=Ie[e],f=E(-a/c),h=l-q(0,.8,f)*Kh[e]+qe(t*.55,s*.55)*.18,d=al[e]?4:.66;o=B(h+E(a,0,8)*d,o,q(0,al[e]?7:8.5,a)),bi[e]=1-q(.4,3.7,a)}if(s>25&&s<35&&t>-40&&t<-23&&(o=B(o,7.12+qe(t*.76,s*.83)*.16,ot(t,s,-31.56,29.61,6.3,4.72))),s>-15&&s<-2&&t>-47&&t<-30&&(o=B(o,7.48+qe(t*.57,s*.51)*.14,ot(t,s,-38.72,-9.04,5.14,4.61))),t>31&&t<44&&s>10&&s<21&&(o=B(o,8.26+qe(t*.63,s*.74)*.24,ot(t,s,36.38,15.41,4.9,5))),t>-34&&t<6&&s>68&&s<87){const c=ot(t,s,-14.66,75.44,17.31,7.29)*q(72.04,73.93,s);o=B(o,19.39+At(t*.24,s*.22)*1.21,c)}if(Ie[e]>40.67){const a=wo[e],c=Ie[e]+.408+At(t*.36,s*.43)*.42,l=q(-.16,1.269,a)*(1-q(1.39,5.61,a));o=B(o,H(o,c),l)}if(o=B(o,12,1-q(18,30,i)),o=B(o,C1[e]+.022*qe(t*1.65,s*1.65),n),i<11.6&&(o=12,Mo[e]=1,$i[e]=1),s<-46&&s>-137&&t>26&&t<141){if(s>-119&&t<93){const a=et(t,s,10);if(a?.name==="board"){const{pt:c,d:l,y:f}=a,h=a.side,d=q(39,46,c.x)*q(-115,-109,c.z)*(1-q(6.3,11.5,l)),p=At(t*.28,s*.28),u=ot(t,s,71.43,-67.25,8,14),m=B(f+13.36+10.13*p,f+2.91+3.63*p,u),g=(.69*qe(t*.48,s*.48)+.36*p)*q(1.87,3.53,l),v=B(m,f-21+p*3.48,q(-5.81,-1.42,h+g));o=B(o,v,d);const b=1-q(1.7,2.4,l);o=B(o,ee(o,f-.18),b)}}if(s<-113){const a=ee(t-78,132.5-t),c=12+1.5*qe(t/5,s/5),f=q(.59,6.95,a+qe(t*.18,s*.29)*.85)*q(14.3,3,$(s+123.5))*(s>Ks[3].z?1:q(1.91,6.53,wo[e]));o=B(o,ee(o,c),f),$(s+123.5)<2&&a>=0&&(o=ee(o,39.89-.32*a))}}if(t>-14&&t<15&&s<-93&&s>-118){const a=1-q(6.6,11.6,ce(t-1.2,s+104.8));o=B(o,37.3+qe(t*.71,s*.71)*.041,a),$i[e]=H($i[e],a*.83),Mo[e]=H(Mo[e],a*.92)}Ie[e]>40.67&&wo[e]>1.386&&(Ie[e]=-200,bi[e]=0),ut[e]=o});for(const e of Po)rl(e.x-11,e.z-11,e.x+11,e.z+11,(t,s,o)=>{const i=$d(s,o,e),n=H($(i.x)-e.w/2,$(i.z)-e.d/2),a=1-q(.45,2.6,n);a>0&&(ut[t]=B(ut[t],e.y,a*(1-Mo[t]*q(.4,2.6,n))),k0[t]=H(k0[t],a))})}function Bt(r,e,t){const s=E((e-U0)/ct,0,vi-.001),o=E((t-G0)/ct,0,vi-.001),i=he(s),n=he(o),a=n*We+i,c=s-i,l=o-n;return B(B(r[a],r[a+1],c),B(r[a+We],r[a+We+1],c),l)}const ve=(r,e)=>Bt(ut,r,e);function D0(r,e){const t=E((r-U0)/ct,0,vi-.001),s=E((e-G0)/ct,0,vi-.001),o=he(t),i=he(s),n=i*We+o,a=t-o,c=s-i;return a+c<=1?ut[n]*(1-a-c)+ut[n+1]*a+ut[n+We]*c:ut[n+We+1]*(a+c-1)+ut[n+1]*(1-c)+ut[n+We]*(1-a)}const Ye=(r,e)=>Bt(Ie,r,e),xe=(r,e)=>Bt(Mo,r,e),Ut=(r,e)=>ce(ve(r+.5,e)-ve(r-.5,e),ve(r,e+.5)-ve(r,e-.5)),Co=(r,e)=>x(ve(r-.5,e)-ve(r+.5,e),1,ve(r,e-.5)-ve(r,e+.5)).normalize(),Xl=Ih.map(r=>({name:r.name,w:r.width,path:O0(r,.55)}));function et(r,e,t=0){let s=1/0,o=null;for(const{path:i,w:n,name:a}of Xl)if(!(a==="stone"&&(r<-47||r>-21||e<9||e>28))&&!(a==="wood"&&(r<34||r>55||e<1||e>12))&&!(a==="board"&&(r<30-t||r>84+t||e>-54+t||e<-122-t))&&!(a==="rope"&&(r<73-t||r>138+t||e>-118+t||e<-130-t)))for(let c=1;c<i.length;c++){const l=i[c-1],f=i[c],h=Y1(r,e,l.x,l.z,f.x,f.z),d=r-B(l.x,f.x,h),p=e-B(l.z,f.z,h),u=d*d+p*p;u<s&&u<(n+t)**2&&(s=u,o={d:tt(u),side:(p*(f.x-l.x)-d*(f.z-l.z)<0?-1:1)*tt(u),pt:l.clone().lerp(f,h),dx:d,dz:p,w:n,name:a,y:B(l.y,f.y,h)})}return o}function Zh(r,e){const t=et(r,e);return t?H(t.y,ve(r,e)):ve(r,e)}const ks=192,Gs=8,Jh=ks/Gs,Go=Jh*.5-.25,P2=r=>r-ks*he(r/ks),Wa=yd.toHalfFloat,L2=()=>Array.from({length:24},()=>({id:null,x:0,z:0,s:0,c:0,r:0,force:0,drive:0}));class _d{k=0;x=0;z=0;u=0;v=0;h=0;tip=0;vx=0;vz=0;vh=0;tx=0;tz=0;load=0;drive=0}class Xd{data=new Uint16Array(4*ks*ks);texture=new Aa(this.data,ks,ks,$l,Rh);area=new Et(0,0,1/Jh,0);uniforms={uMeadowBend:{value:this.texture},uMeadowArea:{value:this.area}};cells=new Array(ks*ks).fill(null);live=[];pool=[];old=L2();now=L2();time=-1;used=0;constructor(){this.texture.name="石井村 · 草木回弹",this.texture.wrapS=this.texture.wrapT=mn,this.texture.minFilter=this.texture.magFilter=Ro,this.texture.needsUpdate=!0}clear(){for(const e of this.live)this.cells[e.k]=null,this.pool.push(e);this.live.length=0,this.data.fill(0),this.area.w=this.used=0;for(const e of this.old)e.force=0;this.time=-1}begin(e){($(e.x-this.area.x)>Go||$(e.z-this.area.y)>Go)&&this.clear(),this.area.x=e.x,this.area.y=e.z,this.used=0}gather(e,t,s,o){const i=this.used;if(i>=this.now.length||!e.model.visible||e.opacity<=.14)return;const{x:n,z:a,y:c}=e.pos;if($(n-this.area.x)>Go-1||$(a-this.area.y)>Go-1)return;const l=ve(n,a),f=(1-q(.11,.548,$(c-l)))*e.opacity;if(f<.02||e.airborne)return;const h=this.now[i];this.used+=3;const d=e.walk,p=q(2.6,6.47,e.speed);h.id=e,h.s=k(e.yaw),h.c=-F(e.yaw),h.drive=.35*d+.22*p,h.x=n+.297*h.drive*h.s,h.z=a+.297*h.drive*h.c,h.r=.598+.139*d+.151*p,h.force=f*(.483+.237*d+.196*p);for(let u=0;u<2;u++){const m=this.now[i+1+u],g=t[o+u],v=s[o+u],b=v.x-g.x,y=v.z-g.z,w=H(.027,ce(b,y));m.id=e,m.s=b/w,m.c=y/w,m.x=(v.x+g.x)*.5,m.z=(v.z+g.z)*.5;const z=ve(m.x,m.z),S=ee($(g.y-z),$(v.y-z));m.r=.328+.063*d,m.force=f*.81*(1-q(.023,.221,S)),m.drive=h.drive*.681}}press(e,t,s){if(!t.force)return;(!e.force||e.id!==t.id||$(e.x-t.x)+$(e.z-t.z)>1.36)&&(e=t);const o=e.force+(t.force-e.force)*s,i=e.x+(t.x-e.x)*s,n=e.z+(t.z-e.z)*s,a=t.r;for(let c=he((n-a)*Gs);c<=(n+a)*Gs;c++){const l=(c+.5)/Gs-n;for(let f=he((i-a)*Gs);f<=(i+a)*Gs;f++){const h=(f+.5)/Gs-i,d=h*h+l*l,p=d/(a*a);if(p>=1)continue;const u=P2(f)+P2(c)*ks;let m=this.cells[u];m||(m=this.pool.pop()??new _d,m.k=u,m.x=(f+.5)/Gs,m.z=(c+.5)/Gs,m.u=m.v=m.h=m.tip=m.vx=m.vz=m.vh=0,this.live.push(m),this.cells[u]=m);const g=o*(1-p)**2*(1+1.29*p),v=(t.s*h+t.c*l)*t.drive*1.56,b=.916/tt(.027+d);m.tx+=g*((h-t.s*v)*b+t.s*t.drive),m.tz+=g*((l-t.c*v)*b+t.c*t.drive),m.load+=g,m.drive=H(m.drive,t.drive)}}}relax(e,t){const s=1-k2(-e*11);let o=!1;for(let i=this.live.length-1;i>=0;i--){const n=this.live[i],a=n.k*4,c=ee(1,n.load),l=c>n.h?14.7+8.6*n.drive:4.358,f=k2(-e*l),h=H(1,n.load),d=n.tx/h,p=n.tz/h,u=n.u-d,m=n.v-p,g=n.h-c,v=n.vx+l*u,b=n.vz+l*m,y=n.vh+l*g;if(n.u=d+(u+e*v)*f,n.v=p+(m+e*b)*f,n.h=c+(g+e*y)*f,n.vx=(n.vx-l*e*v)*f,n.vz=(n.vz-l*e*b)*f,n.vh=(n.vh-l*e*y)*f,n.tip+=(n.h-n.tip)*s,n.tx=n.tz=n.load=n.drive=0,c===0&&n.tip<8e-4&&n.h<8e-4||$(n.x-this.area.x)>Go||$(n.z-this.area.y)>Go)this.cells[n.k]=null,this.pool.push(n),this.live[i]=this.live[this.live.length-1],this.live.pop(),this.data.fill(0,a,a+4),o=!0;else if(t){const w=Wa(n.u),z=Wa(n.v),S=Wa(E(n.h)),M=Wa(E(n.tip));(this.data[a]!==w||this.data[a+1]!==z||this.data[a+2]!==S||this.data[a+3]!==M)&&(this.data[a]=w,this.data[a+1]=z,this.data[a+2]=S,this.data[a+3]=M,o=!0)}}return o}update(e){const t=this.time<0?0:e-this.time;if(t<0||t>.51){this.clear(),this.time=e;return}if(this.time=e,t<=0||!this.live.length&&!this.used)return;let s=!1;const o=H(1,Math.ceil(t*90-1e-7));for(let n=1;n<=o;n++){for(let a=0;a<this.used;a++)this.press(this.old[a],this.now[a],(n-.5)/o);s=this.relax(t/o,n===o)||s}for(let n=this.used;n<this.now.length;n++)this.now[n].force=0;const i=this.old;this.old=this.now,this.now=i,this.area.w=this.live.length?Go:0,this.live.length&&s&&(this.texture.needsUpdate=!0)}}const e4=`
uniform vec4 uMeadowArea;
uniform highp sampler2D uMeadowBend;
vec4 meadowBend(vec2 xz){
  vec2 d=abs(xz-uMeadowArea.xy);
  if(max(d.x,d.y)>=uMeadowArea.w)return vec4(0.);
  return textureLod(uMeadowBend,fract(xz*uMeadowArea.z),0.);
}
`,Kl=`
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
`,Qi=20;class Kd{camera=new vr(-48,48,48,-48,.1,400.1);origin=x();target=new rs(1536,1536,{format:Pa,depthTexture:new fa(1536,1536,da)});track=0;prints=Array.from({length:Qi},()=>new Et);marks=Array.from({length:Qi},()=>new Vt(-1e5,0));heels=Array.from({length:16},()=>x());toes=Array.from({length:16},()=>x());soles=0;meadow=new Xd;gathering=!1;uniforms={...this.meadow.uniforms,uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{(t.layers.isEnabled(1)||t.layers.isEnabled(5))&&t.layers.enable(4)})}begin(e){this.gathering=!!e,e&&this.meadow.begin(e),this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const o=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(o.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(o.matrixWorld),this.soles++}this.gathering&&this.meadow.gather(e,this.heels,this.toes,this.soles-2),this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%Qi}clear(){this.meadow.clear();for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,o=e.air.active,{x:i,z:n}=e.cam.position,a=this.origin;let c=0;const l=e.uniforms.uTime.value;if((o.frost>.03||o.wet>.14)&&this.marks.forEach((d,p)=>{l-d.x<17&&(c=p+1)}),this.uniforms.uMarks.value=c,Math.max(o.frost,o.wet,o.rain,o.snow)<.001||a.z&&Math.abs(i-a.x)<22&&Math.abs(n-a.y)<22)return;const f=[1024,1536,2048,2048][E(e.quality,0,3)];this.target.setSize(f,f),this.uniforms.uRoofMap.value=this.target.depthTexture,a.set(Math.round(i/16)*16,Math.round(n/16)*16,1/96);const h=this.camera;h.position.set(a.x,320,a.y),h.lookAt(a.x,0,a.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,h),s.overrideMaterial=null}}const Zd=`
uniform vec4 uSteps[${Qi}];
uniform vec2 uHeel[${Qi}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${Qi};i++){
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
`,C2=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],Ha=240,D2=C2[0].layers+C2[1].layers;async function Jd(r){const e=new Uint8Array(await yr("skylight","天光数据","gzip",r));if(e.length!==Ha*Ha*D2*4)throw Error("天光数据不完整");const t=new Ql(e,Ha,Ha,D2);return t.name="石井村 · 天空遮蔽",t.format=$l,t.magFilter=t.minFilter=Ro,t.wrapS=t.wrapT=t.wrapR=Jc,t.generateMipmaps=!1,t.needsUpdate=!0,t}const ep=`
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
`,tp=`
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
`,sp=`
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
`,fs=ep+Kl+Zd+`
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
`,Ii=`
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
`,op=Dt+fs+`
varying vec2 vUv;
varying vec3 vTint,vPos,vNormal;
uniform sampler2D uBase,uDetail;
uniform vec3 uTint;
uniform float uGloss,uNormalAmp,uGray,uTiling,uEmission,uTri,uAge;
#if defined(GROTTO) || defined(OUTCROP)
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
   #ifdef OUTCROP
   {
     // Karst spires share the bedding of the river banks. Fine grain
     // stays the same world size on the summit and at the foot.
     vec3 dp=cross(dFdx(vPos),dFdy(vPos));
     vec3 face=dp*inversesqrt(max(dot(dp,dp),1.e-21));
     n=normalize(mix(n,face,.219));
     vec3 w=pow(abs(gn),vec3(3.812));
     w/=max(.00001,w.x+w.y+w.z);
     vec3 pt=vPos*.204;
     pt.y+=.151*pt.x-.076*pt.z;
     vec3 rock=texture2D(uFissure,pt.zy).rgb*w.x+texture2D(uFissure,pt.xz).rgb*w.y+texture2D(uFissure,pt.xy).rgb*w.z;
     vec2 sx=texture2D(uFissureN,pt.zy).xy*2.-1.;
     vec2 sy=texture2D(uFissureN,pt.xz).xy*2.-1.;
     vec2 sz=texture2D(uFissureN,pt.xy).xy*2.-1.;
     vec3 sn=w.x*vec3(.0,sx.y,sx.x)+w.y*vec3(sy.x,.0,sy.y)+w.z*vec3(sz,.0);
     n=normalize(n+.839*(sn-gn*dot(gn,sn)));
     vec2 uv=vPos.xz+vPos.y*vec2(-.173,.153);
     float fracture=fbm2(uv*vec2(.81,.65));
     float lode=fbm2(uv*.157);
     float y=vPos.y+dot(vPos.xz,vec2(.133,-.213))+.63*fracture;
     float p=sin(y*1.858)+.42*sin(y*5.47+fracture*.9)+.24*cos(y*15.41+grit);
     float band=smoothstep(.76,1.32,p-.86*fracture);
     float seam=smoothstep(.25,.81,fracture);
     float hue=dot(rock,vec3(.211,.684,.105));
     float stone=clamp(.564+3.06*hue,.49,1.472);
     float bright=smoothstep(.183,.376,hue+.046*fracture);
     vec3 q=mix(vec3(.048,.067,.088),vec3(.225,.182,.121),lode);
     vec2 fine=vec2(dot(vPos.xz,vec2(.83,-.631)),vPos.y+.24*vPos.z)*.96;
     float powder=texture2D(uFissure,fine).g;
     float porous=clamp(.61+3.511*powder,.36,1.622);
     float dark=1.-smoothstep(.018,.066,hue+.061*powder);
     float wetStone=.67+.63*lode+.22*fracture-.31*band;
     col=mix(col,q,.327)*wetStone*stone;
     col=mix(col,col*vec3(.881,.953,1.13),.627*bright);
     // Most algae are rooted on ledges. Feather the damp vertical
     // patches with mineral pores and capillary streaks.
     float soak=noise2(vPos.xz*1.785+vPos.y*.141);
     float rise=max(.0,.622*gn.y+.378*face.y);
     float cling=smoothstep(.642,.903,.263*lode+.332*fracture+.472*rise+.28*soak+.48*powder+.12*grit);
     float green=clamp(.242*moss+.796*cling,.0,.977)*(.697+.56*seam);
     vec3 lichen=mix(vec3(.013,.031,.008),vec3(.094,.135,.036),.67*seam+.33*bright);
     col=mix(col,lichen*stone*(.566+.59*grit+.275*soak),green);
     col*=mix(1.,porous,.637)*(1.-.394*dark);
     occ*=mix(.718,1.,seam)*(1.-.183*band);
   }
   #else
   col=mix(col,col*vec3(.64,1.14,.24)*(.7+.5*grit),moss*mix(.78,.18,uCave));
   #endif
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
`,ip=`
attribute vec4 mask,beds;
attribute vec4 furrow;
varying vec4 vWeights,vCover;
varying vec4 vRidge;
`+Ii.replace("vUv=uv;","vUv=uv; vWeights=mask; vCover=beds; vRidge=furrow;"),np=Dt+fs+`
varying vec4 vWeights,vCover;
varying vec4 vRidge;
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
 // Small steep cuts can occupy only one triangle. Recover their
 // facet before choosing the projection, leaving gentle banks smooth.
 vec3 dp=cross(dFdx(vPos),dFdy(vPos));
 vec3 face=dp*inversesqrt(max(dot(dp,dp),1.e-23));
 if(face.y<.0)face*=-1.;
 gn=normalize(mix(gn,face,.272*smoothstep(.19,.81,1.-face.y)));
 float slope=1.-gn.y;
 float outcrop=max(slope,.793*(1.-face.y));
 float rock=smoothstep(.149,.47,outcrop+edge*.529-.154*pave);
 float margin=1.-smoothstep(.018,1.87,vRidge.w);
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
 // Project the bedding vertically on both horizontal axes and blend
 // their tangent frames. Never stretch a ground UV up a vertical bank.
 vec2 weight=pow(abs(gn.xz),vec2(3.37));
 weight/=max(.000001,weight.x+weight.y);
 mat2 dip=mat2(.981,.19,-.19,.981);
 vec2 X=dip*vec2(vPos.z,vPos.y+.107*vPos.x);
 vec2 Z=dip*vec2(vPos.x,vPos.y+.107*vPos.z);
 // Complete derivatives before the per-pixel choice of materials.
 vec2 dXx=dFdx(X),dXy=dFdy(X),dZx=dFdx(Z),dZy=dFdy(Z);
 vec3 rn=vec3(0.);
 float waterline=.0,dampStone=.0;
 if(rock>.0||margin>.0){
   vec3 grainA=textureGrad(tRock,X*.173,dXx*.173,dXy*.173).rgb*weight.x+textureGrad(tRock,Z*.173,dZx*.173,dZy*.173).rgb*weight.y;
   vec3 grainB=textureGrad(tRock,X*.496+.173,dXx*.496,dXy*.496).rgb*weight.x+textureGrad(tRock,Z*.496+.173,dZx*.496,dZy*.496).rgb*weight.y;
   vec3 grainC=textureGrad(tGravel,X*1.019,dXx*1.019,dXy*1.019).rgb*weight.x+textureGrad(tGravel,Z*1.019,dZx*1.019,dZy*1.019).rgb*weight.y;
   vec3 axis=vec3(.227,.664,.109);
   float fracture=dot(grainA,axis);
   float rough=dot(grainB,axis);
   float grit=dot(grainC,axis);
   float runoff=noise2(xz*vec2(.863,1.323)+vec2(.071,-.033)*vPos.y);
   float bench=dot(vPos,vec3(.115,.824,.174))+.113*runoff+.211*rough;
   float bedding=fbm2(vec2(dot(xz,vec2(.248,.287)),bench*.797));
   float stripe=smoothstep(.439,.811,bedding+.131*grainB.r);
   float cut=1.-smoothstep(.021,.056,fracture+.039*rough);
   float gritWeight=1.-smoothstep(4.6,21.,ld);
   float spots=smoothstep(.106,.269,grit)*smoothstep(.41,.71,rough*1.58+runoff*.514);
   vec3 shale=mix(vec3(.666,.798,.887),vec3(1.161,1.061,.914),stripe);
   vec3 crag=mix(grainA,vec3(fracture),.736)*shale;
   float fleck=clamp(rough*3.284+.524,.38,1.64);
   crag*=fleck*(.912+.37*bedding)*mix(1.,clamp(.514+2.784*grit,.397,1.767),gritWeight*.731);
   crag=mix(crag,vec3(.237,.216,.168),.23*spots*gritWeight);
   crag*=1.-.413*cut;
   waterline=1.-smoothstep(.041,.717,vRidge.w-.44*runoff+.132*(.2-grit));
   float trickle=smoothstep(.59,.877,runoff+.17*bedding)*smoothstep(.32,.749,slope);
   dampStone=max(max(trickle*.64,margin*.452),waterline);
   float moss=smoothstep(.64,.954,.69*gn.y+.262*runoff+.324*bedding+.206*margin+.465*grit+.231*rough);
   vec3 lichen=mix(vec3(.013,.047,.012),vec3(.169,.214,.036),stripe)*(.44+3.718*rough);
   crag=mix(crag,lichen,.91*moss);
   c=mix(c,crag,rock);
   c*=1.-.376*sat(rock*dampStone+.87*waterline);
   vec2 nx=textureGrad(nRock,X*.173,dXx*.173,dXy*.173).xy*2.-1.;
   vec2 nz=textureGrad(nRock,Z*.173,dZx*.173,dZy*.173).xy*2.-1.;
   nx+=(textureGrad(nRock,X*.496+.173,dXx*.496,dXy*.496).xy*2.-1.)*.723;
   nz+=(textureGrad(nRock,Z*.496+.173,dZx*.496,dZy*.496).xy*2.-1.)*.723;
   nx=nx*dip;nz=nz*dip;
   rn=vec3(.0,nx.y,nx.x)*weight.x+vec3(nz.x,nz.y,.0)*weight.y;
   rn-=gn*dot(rn,gn);
 }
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
 vec3 trailN=det.xzy*vec3(.846,0.,.846);
 n=normalize(gn+mix(trailN-gn*dot(trailN,gn),rn*1.081,rock));
 c*=vTint;
 float rainFilm=puddles(xz)*paved;
 c*=1.-rainFilm*.24;
 float gloss=mix(.083+.19*shore+.148*paved,.116+.254*dampStone,rock)+rainFilm*.41+.163*waterline;
 weathering(vPos,gn,n,c,gloss,0.);
 float contact=footShade(vPos)*yard(vPos);
 contact*=1.-.746*vCover.w*(1.-path*.803);
 vec3 lit=shadeSurface(vPos,n,gn,c,gloss,.95*contact,.0);
 lit+=wetReflection(vPos,n,max(rainFilm,waterline*.293))*.73*(1.-uSurface.y);
 lit*=mix(1.,contact,.64);
 gl_FragColor=vec4(haze(lit,vPos),1.);
}
`,Vi=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,ap=`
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
`,rp=`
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
`+sp+`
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
`,cp=`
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
`,n0=x(-.038,-.086,.006),ua=x(.038,-.086,.006),l0=["L","R"],gt=r=>r==="L"?-1:1,lp={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27,ivory:28,blackSilk:29,mist:30,scarlet:31,jade:32,gilt:33,silk:34,ironwork:35,pelt:36,bronze:37,lid:38};class t4{constructor(e){this.role=e,this.hero=e==="hero",this.court=e==="guide"||e==="stranger",this.woman=["vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||this.court,this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,_(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0),this.hero&&this.joint("charm","body",-.097,.002,-.133,_(0,.558));for(const t of l0){const s=gt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),this.joint("cap"+t,"body",s*.188,.332,0),this.joint("sleeve"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*.188,.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new Vo;surfaces=[];indices=[];weights=[];hero;woman;court;masked;old;loose;joint(e,t,s,o,i,n=0){const a=t?this.joints.get(t):null,c=x(s,o,i),l=gi(n),f=a?c.clone().applyQuaternion(a.world).add(a.pos):c.clone(),h=a?a.world.clone().multiply(l):l.clone(),d={id:e,parent:t,at:c,rot:l,pos:f,world:h};this.ids.set(e,this.joints.size),this.joints.set(e,d)}piece(e,t,s){const o=this.joints.get(e),i=this.ids.get(e),n=new _e(0);t(n);const a=x();for(const{s:c,key:l}of n.buckets.values()){const f=this.geo.start,h=lp[l];if(h===void 0)throw Error("未知角色材质 "+l);for(let d=0;d<c.p.length;d+=3){a.fromArray(c.p,d);const p=s?.(a);let u=i,m=0;p&&(u=this.ids.get(p[0]),m=E(p[1])),this.indices.push(i,u,0,0),this.weights.push(1-m,m,0,0),a.applyQuaternion(o.world).add(o.pos),this.geo.p.push(a.x,a.y,a.z),this.geo.c.push(c.c[d],c.c[d+1],c.c[d+2]),this.surfaces.push(h)}for(const d of c.uv)this.geo.uv.push(d);for(const d of c.idx)this.geo.idx.push(f+d)}}finish(){const e=this.geo.geometry(),t=e.getAttribute("normal"),s=e.index.array,o=t.array;for(let n=0;n<s.length;n+=3){const a=s[n]*3,c=s[n+1]*3,l=s[n+2]*3;o[a]||o[a+1]||o[a+2]||i(a,c,l),o[c]||o[c+1]||o[c+2]||i(c,a,l),o[l]||o[l+1]||o[l+2]||i(l,c,a)}function i(n,a,c){const l=o[a]||o[a+1]||o[a+2]?a:c;o[n]=o[l],o[n+1]=o[l+1],o[n+2]=o[l+2]}if(this.morphs.size){const n=new Float32Array(this.geo.start*4);for(const[a,c]of this.morphs)n.set(c,a*4);e.setAttribute("gesture",Je(n,4))}return e.setAttribute("surface",Je(this.surfaces,1)),e.setAttribute("skinIndex",new Il(this.indices,4)),e.setAttribute("skinWeight",Je(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const Zl=`attribute float surface; varying float vSurface,vKnuckle,vPad; varying vec3 vBind;
`+Ii.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;vPad=0.;"),hp=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp,uPresent;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+Zl.replace("vec3 transformed=position;",`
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
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),s4=Dt+fs+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle,vPad;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire,tPalm;
uniform vec4 uGear,uFace;uniform vec3 uCornea;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
uniform vec4 uWeld,uLeaf;
${Nd}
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
`;function fp(r,e,t,s,o){const i=new Pe({uniforms:{...r.uniforms,tCloth:{value:r.maps.cloth},tGrain:{value:r.maps["cloth.nor"]},tHide:{value:r.maps.wood},tHideN:{value:r.maps["wood.nor"]},tFace:{value:(s>3?r.maps.wanderers:r.maps.faces)||r.maps.lime},tWeave:{value:s>=2?r.maps.brocade:r.maps.homespun},tAttire:{value:r.maps.clothkit},tPalm:{value:r.maps.dermis},uGear:{value:new Et(0,0,0,0)},uKnot:{value:x()},tDeform:{value:vd},uFace:{value:new Et(0,0,0,0)},uGrasp:{value:new Vt},uPresent:{value:new Vt},uFocus:{value:new Vt},uCornea:{value:x(-.271,.215,.92)},uMuscle:{value:x()},uWisps:{value:x()},uSeal:{value:0},uLeaf:{value:new Et},uWeld:{value:new Et(0,0,0,0)},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uRiver:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?hp:Zl,fragmentShader:s4,vertexColors:!0,side:nt,name:"人物 · "+o}),n=new Vh(t.g,i);n.name=o;const a={};for(const{id:c,parent:l,at:f,rot:h}of t.bones){const d=new xd;d.name=c,d.position.copy(f),d.quaternion.copy(h),d.rotation.order="YXZ",a[c]=d,l?a[l].add(d):n.add(d)}if(n.bind(new wd(Object.values(a))),n.boundingSphere=new br(x(0,.91,0),2.64),n.layers.enable(1),s===0){const c=x(),l=x(),f=x(),h=new Fe,d=i.uniforms.uCornea.value;n.onBeforeRender=(p,u,m)=>{if(u.overrideMaterial||!(m instanceof La)||(c.setFromMatrixPosition(a.head.matrixWorld),f.setFromMatrixPosition(m.matrixWorld).sub(c),f.lengthSq()>96))return;f.normalize();const g=i.uniforms,v=!!i.defines?.STAGE,b=v?1:Math.min(1,g.uSun.value);l.copy(v?g.keyDir.value:g.uLight.value);const y=l.dot(f);h.setFromRotationMatrix(a.head.matrixWorld).invert(),l.addScaledVector(f,.91).normalize().applyQuaternion(h),d.set(E(-.671*l.x,-.631,.631),E(.704*l.y,-.124,.553),(.56+.49*b)*(.416+.584*q(-.8,.49,y)))}}return e.add(n),{model:n,bones:a,mat:i}}function dp(r,e){const t=r.geometry,s=r.skeleton,o=t.getAttribute("skinIndex"),i=new B0;i.name="照水 · 剑柄";const n=t.getIndex(),a=e.uniforms,c=new Pe({uniforms:{...a,uRiver:{value:1},uSteel:{value:.37},uWeld:{value:new Et},uStrike:{value:0},uFade:{value:1},uKnot:{value:x()},uLeaf:{value:new Et}},vertexShader:Zl,fragmentShader:s4,vertexColors:!0,side:nt,name:"照水 · 铭文"}),l=s.bones.findIndex(f=>f.name==="weapon");for(const f of["weapon","tassel"]){const h=s.bones.findIndex(m=>m.name===f),d=[];for(let m=0;m<n.count;m+=3)o.getX(n.getX(m))===h&&d.push(n.getX(m),n.getX(m+1),n.getX(m+2));const p=new e0;for(const m of["position","normal","color","surface","uv"])p.setAttribute(m,t.getAttribute(m));p.setIndex(d);const u=new vt(p,c);u.name=f,u.matrixAutoUpdate=!1,u.matrix.copy(s.boneInverses[l]),u.layers.enable(1),i.add(u)}return i.position.set(0,1.468,0),{root:i,mat:c}}const Rr=x(),R2=x(),V2=x(),_1=x(),y0=x(),$s=x(),Yi=x(),X1=x(),cl=x(),cs=new Fe,E2=cs.clone(),ii=cs.clone(),ci=cs.clone(),_i=cs.clone(),B2=cs.clone(),U2=cs.clone(),o4=cs.clone(),Vr=cs.clone(),D1=x(0,-1,0),Na=x(),Er=x();function pp(r,e,t,s,o){const i=r.b;R2.set(.013*k(o*2.3)-.037*s,.904-.079*t+.008*F(o*3.1),-.025*t),i.hip.position.lerp(R2,e),i.hip.quaternion.slerp(_(-.018,.493,-.039*s),e);for(const n of l0){const a=gt(n),c=a>0,l=i[`thigh${n}`],f=i[`shin${n}`],h=i[`foot${n}`],d=c?-1.071:.099;V2.copy(l.position).applyQuaternion(i.hip.quaternion).add(i.hip.position),_1.set(c?-.021:.004,.11,c?.246:-.242),y0.subVectors(_1,V2);const p=E(y0.length(),.13,.854);y0.normalize(),$s.set(c?.849:-.337,-.05,c?-.563:-1),$s.addScaledVector(y0,-$s.dot(y0)).normalize();const u=f.position.length(),m=h.position.length(),g=(p*p+u*u-m*m)/(2*p);Yi.copy(y0).multiplyScalar(g).addScaledVector($s,tt(H(0,u*u-g*g))),X1.copy(y0).multiplyScalar(p).sub(Yi),ii.copy(i.hip.quaternion).invert(),ci.setFromUnitVectors(cl.copy(f.position).normalize(),Yi.normalize().applyQuaternion(ii)),ii.premultiply(o4.copy(ci).invert()),_i.setFromUnitVectors(cl.copy(h.position).normalize(),X1.normalize().applyQuaternion(ii)),B2.copy(_i).invert().multiply(ii).multiply(_(0,d,-.006*a)),l.quaternion.slerp(ci,e),f.quaternion.slerp(_i,e),h.quaternion.slerp(B2,e)}}function up(r,e){const t=r.b;Rr.set(0,.144,0),cs.identity();for(const o of[t.scabbard,t.body,t.hip])Rr.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position),cs.premultiply(o.quaternion);const s=k(C*e);E2.copy(_(C/2,0,0)),t.weapon.position.copy(Rr).lerp(_1.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*k(2*C*e),t.weapon.position.y+=.431*k(2*C*e),t.weapon.scale.copy(t.scabbard.scale).lerp(_1.set(2.626,1.836,1.74),e),U2.setFromAxisAngle(D1,s*2.21),t.weapon.quaternion.copy(cs).slerp(E2,e).multiply(U2),t.tassel.rotation.set(-.068-.12*k(9*r.animTime)*e,.197*e,.272*k(7*r.animTime)*e)}function mp(r){const e=r.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),r.armed=r.sword=r.airborne=!1,r.speed=r.air=0,r.carry.progress=0,r.movement.reset(),r.action("idle",0),r.pose(0)}function gp(r,e,t,s,o,i,n){const a=r.b;r.armed=!1,r.speed=0,r.airborne=!1,r.guard=0,r.hit=0,r.action("idle",0),r.pose(e,!0);const c=q(.071,.93,s),l=q(.14,.94,s),f=.041*k(t*5.71)+.026*F(t*8.3),h=F(t*2.7);a.root.rotation.set(i*l,0,-n*.413*l),pp(r,l,o,n,t),a.body.quaternion.slerp(_(-.118-.428*o+.018*h,-.429+.253*n,-.142*n),l),a.neck.quaternion.slerp(_(.078+.17*o,-.057*n,.084*n),l),a.head.quaternion.slerp(_(.021+.213*o-.57*i,-.056-.559*n,.183*n+.041*h),l),a.knot.rotation.set(-.264-.791*o+f,.17*n,.053*h),a.knotEnd.rotation.set(-.201-.171*o+3.2*f,.291*n,.158*h),a.strap.rotation.set(.41+.21*o+.27*f,n*.44,.201-.29*n);for(const p of l0){const u=gt(p),m=a[`upper${p}`],g=a[`fore${p}`],v=a[`hand${p}`],b=k(s*C),y=o*o;u<0?(Na.set(-.057-.043*o-.115*b,.237-.041*o+.021*h+.047*b,-.289-.121*o-.042*b),Na.x-=.061*n,$s.set(-.91,-1,.13),Er.set(.194-.128*o+n*.181,.948-.114*y,-.224-.439*y)):(Na.set(.104+.237*o+.267*b,.051+.101*o+.077*n+.023*h+.189*b,.229+.207*o-.17*b),$s.set(.786,-.846-.266*o,.391),Er.set(-.787+.911*o,-.362-.131*o,.16+.946*o));const w=H(c,.859*b),z=E(y0.subVectors(Na,m.position).length(),.136,.567);y0.normalize(),$s.addScaledVector(y0,-y0.dot($s)).normalize();const S=(z*z+.303**2-.266**2)/(2*z);Yi.copy(y0).multiplyScalar(S).addScaledVector($s,tt(H(0,.303**2-S*S))),X1.copy(y0).multiplyScalar(z).sub(Yi),ci.setFromUnitVectors(cl.copy(g.position).normalize(),Yi.normalize()),_i.setFromUnitVectors(D1,X1.normalize().applyQuaternion(ii.copy(ci).invert()));const M=y0.copy(Er).normalize().applyQuaternion(ii.copy(ci).multiply(_i).invert());Vr.setFromUnitVectors(D1,M),Vr.multiply(o4.setFromAxisAngle(D1,u<0?-.432-.41*o:.216)),m.quaternion.slerp(ci,w),g.quaternion.slerp(_i,w),v.quaternion.slerp(Vr,w)}r.fitSleeves();const d=r.mat.uniforms;d.uGrasp.value.set(.17+.164*o,.162+.74*c),d.uSeal.value=c,d.uSteel.value=c*.68,d.uWisps.value.set(n*.011,.001+.004*o,.004+.019*o),d.uMuscle.value.x=.29*o,d.uFocus.value.set(n*.012,-.0026-.0014*o),a.weapon.parent!==a.root&&a.root.add(a.weapon),r.drape?.solve(r,e,c*o),up(r,c)}const G2=x(),$a=x(),Br=x(0,1,0),Mi=x(),xn=x(),Ur=x(),vp=r=>Math.hypot(r.x/143,(r.z+34)/136),O2=124;function Gr(r,e,t){const s=r.support(e,t);if(!r.limit(e,t)||s<r.water(e,t)-.017||r.blocked(e,t,s+.04,.449,2.07)||Ns(e,t,.962)>s+.882)return null;for(let o=0;o<6;o++){const i=W*o/6;if($(r.support(e+F(i)*.482,t+k(i)*.482)-s)>.226)return null}return x(e,s,t)}function W2(r,e,t){const s=Re(e,t),o=Math.ceil(s/.182),i=e.clone();for(let n=0;n<o;n++){i.lerpVectors(e,t,(n+1)/o);const a=r.support(i.x,i.z);if($(i.y-a)>.29||r.blocked(i.x,i.z,a+.065,.36,1.7))return!1}return!0}function H2(r,e=!1){const t=r.position,s=r.world.land,o=t.clone().addScaledVector(r.ride.velocity,e?0:.197),i=d=>!r.people.all.some(({a:p})=>p.model.visible&&Re(p.pos,d)<.87),n=Gr(s,o.x,o.z);if(n&&i(n))return n;const a=Math.round(o.x*2),c=Math.round(o.z*2);let l=null,f=e?6.11:23.87;const h=(d,p)=>{const u=(a+d)*.5,m=(c+p)*.5,g=ce(u-o.x,m-o.z);if(g>=f)return;const v=Gr(s,u,m);!v||!i(v)||e&&!W2(s,t,v)||(l=v,f=g)};h(0,0);for(let d=1;(d-.5)*.5<f;d++)for(let p=-d;p<d;p++)h(p,-d),h(d,p),h(-p,d),h(-d,-p);for(let d=.61;d<f;d+=.67){const p=Math.ceil(W*d/.8);for(let u=0;u<p;u++){const m=r.camera.yaw+C*Math.ceil(u*.5)*(u%2?-2:2)/p,g=o.x+k(m)*d,v=o.z-F(m)*d,b=Gr(s,g,v);if(!(!b||e&&!W2(s,t,b))&&i(b))return b}}return l}function bp(r,e,t,s,o,i=2.25){const n=ee(42,8+o*1.307);let a=Ns(r,e,1.72)+i;for(let c=1.27;c<=n;c+=1.32){const l=Ns(r+t*c,e+s*c,1.576+c*.044)+i,f=q(n,n*.06,c);a=H(a,B(Ns(r,e,.114),l,f))}return a}class yp{phase="ground";from=x();target=x();pivot=x();chase=3.4;ramp=0;queued=!1;sky=new Eh;trail;velocity=x();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=$h(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,mp(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const o=H2(e);if(!o){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(o),this.steps=.52+Re(t.pos,o)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=H(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const o=H2(e,!0);if(!o){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(o),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=Re(t.pos,o)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(Br,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=ee(O2,H(o.y+12.3,Ns(o.x,o.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:o}=e,i=this.elapsed-this.steps;if(i<0)return s.yaw=Xs(s.yaw,Ne(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),o.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const n=k(C*E(i/.354));this.form=q(.037,.766,i),s.yaw=this.heading=Xs(s.yaw,o.yaw,6.3,t);const a=B(this.target.y,this.high,q(.266,1.626,i));return s.pos.copy(this.target),s.pos.y=a+1.238*k(C*E((i-.138)/.763))-.057*n,s.b.hip.position.y-=.086*n,this.pitch=pe(this.pitch,.173*k(C*E(i/1.709)),7.6,t),e.input.lookY||(o.pitch=pe(o.pitch,ee(this.startPitch,-.231),2.91,t)),i>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const o=E(this.elapsed/this.steps),i=q(0,1,o);this.shadow=H(this.shadow,Ns(B(this.from.x,this.target.x,i),B(this.from.z,this.target.z,i),1.54)+2.34);for(let n=1;n<7;n++){const a=B(i,1,n/7);this.shadow=H(this.shadow,Ns(B(this.from.x,this.target.x,a),B(this.from.z,this.target.z,a),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=ee(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,i),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),o===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const o=E(this.elapsed/this.steps);this.form=q(1.01,.637,o);const i=q(0,.91,o);s.pos.lerpVectors(this.from,this.target,i),s.pos.y+=.737*k(q(.48,.98,o)*C),e.camera.pitch=pe(e.camera.pitch,this.restAngle,4*i,t),o>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=pe(this.bank,0,5,t),this.boost=pe(this.boost,0,9,t),this.pitch=pe(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:o,camera:i}=e,n=s.pos,a=o.moveX,c=o.moveZ,l=ce(a,c),f=this.age,h=(o.down("run")||o.joyRun)&&l>.055;h&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=pe(this.boost,h?1:0,4.8,t);const d=i.yaw;xn.set(F(d)*a+k(d)*c,0,k(d)*a-F(d)*c);const p=vp(n);if(p>.85){Ur.set(n.x/143,0,(n.z+34)/136).normalize();const N=q(.85,1.023,p),G=H(0,Ur.dot(xn));xn.addScaledVector(Ur,-G*N-.47*q(.93,1.06,p))}const u=12.7+this.boost*16.31,m=l>.022?4.23:4.83,g=this.velocity;g.x=pe(g.x,u*xn.x,m,t),g.z=pe(g.z,u*xn.z,m,t);let v=ce(g.x,g.z);const b=q(.1,6.3,v),y=v>.37?Ne(g.x,-g.z):this.heading,w=E(Oe(y-this.heading),-.849,.849);this.bank=pe(this.bank,E(2.37*w,-1,1)*b,5.75,t),this.heading=s.yaw=Xs(this.heading,y,7.97,t);const z=Number(o.down("jump"))-Number(o.down("guard")||o.down("roll"));this.high=E(this.high+z*t*(14.3+this.boost*9.29),-6,O2),z&&(this.high=E(this.high,n.y-7.61,n.y+12));const S=v>.627?g.x/v:0,M=v>.627?g.z/v:0,j=bp(n.x,n.z,S,M,v,2.36),T=Ns(n.x+g.x*t,n.z+g.z*t,1.531)+1.32,P=H(j,T,this.high+.131*k(f*1.724)+.051*k(f*3.133))-n.y,L=E(P*(P>0?4.17:2.01),-17,25.5);g.y=pe(g.y,L,P>0?9.4:5.53,t);const R=n.y+g.y*t,V=q(-.14,1.21,R-T),O=V<1?V:1;n.x+=g.x*t*O,n.z+=g.z*t*O,n.y=R,O<1&&v>2&&(g.x*=1-t*2.536*(1-O),g.z*=1-t*2.536*(1-O)),this.pitch=pe(this.pitch,.031+.3*E(g.y/20,-1,1)-.067*b+.013*k(f*2.9),4.7,t)}follow(e,t){const{camera:s,actor:o,r:i}=e,n=i.cam;this.age;const a=this.form,c=this.speed,l=E((1.3-n.aspect)/.71),f=s.yaw,h=k(s.pitch),d=F(s.pitch),p=s.range+a*(1.313+c*.715+this.boost*.948)+l*.67,u=B(s.shift*(1-l*.62),.18*l,a);G2.set(F(f),0,k(f)),Mi.set(-k(f)*d,-h,F(f)*d),$a.copy(o.pos).addScaledVector(Br,B(s.lift,1.063,a)).addScaledVector(G2,u-.173*a*this.bank),this.pivot.lerp($a,1-Math.exp(-t*17.3)),this.pivot.y=E(this.pivot.y,$a.y-.36,$a.y+.36);let m=e.world.c.cameraDistance(this.pivot,Mi,p),g=0;if(a>.37){const b=q(.37,.95,a);for(let y=.23;y<m+.19;y+=.227){const w=this.pivot.x+Mi.x*y,z=this.pivot.z+Mi.z*y,S=(Ns(w,z,.293)+.55-(this.pivot.y+Mi.y*y))/y;if(S>.42){m=ee(m,H(.298,y-.34));break}g=H(g,S*b)}}this.chase=ee(m,pe(this.chase,m,6.29,t)),this.ramp=H(g,pe(this.ramp,g,3.28,t));const v=this.chase;n.position.copy(this.pivot).addScaledVector(Mi,v),n.position.y+=this.ramp*v,n.lookAt(this.pivot),n.rotateZ(-.057*this.bank*a*e.prefs.shake),n.fov=E(s.fov+l*7+a*(.72*c+this.boost*9.231),27,84),n.updateProjectionMatrix(),n.updateMatrixWorld(),o.opacity=q(.39,1.07,v),o.mat.uniforms.uFade.value=o.opacity,i.uniforms.uPlayer.value.copy(o.pos),i.uniforms.uLantern.value.copy(o.pos).addScaledVector(Br,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:q(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=pe(this.speed,E(this.velocity.length()/26),9,t),gp(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const i4=`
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
`,xp=Dt+`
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
`,wp=Dt+i4+`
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
`;function kp(r,e,t){const s={value:518},o=new Pe({name:"松岭 · 远林",vertexShader:xp,fragmentShader:wp,uniforms:{...r.uniforms,reach:s,uAtlas:{value:r.maps.canopy},skyFill:r.air.light.uniforms.skyFill,keyLight:r.air.light.uniforms.keyLight}}),i=new As,n=te(82457),a=102.4,c=4/7.5,l=[];for(let h=0;h<12;h++)for(let d=0;d<12;d++){const p=(d-5.5)*a,u=(h-5.5)*a;if(Math.max(Math.abs(p),Math.abs(u))<107||Math.hypot(p,u)>695)continue;const m=[],g=[];let v=360,b=-20;for(let z=0;z<2800;z++){const S=d*192+3+Math.floor(n()*186),M=h*192+3+Math.floor(n()*186),j=(S-1152)*c,T=(M-1152)*c;if(Math.max(Math.abs(j),Math.abs(T))<176.9)continue;const A=S+M*2304,P=t[A]/7.5;if(P>151||P<4)continue;const L=(t[A-2]-t[A+2])/16,R=(t[A-4608]-t[A+4608])/16,V=Math.sqrt(L*L+R*R);if(V>1.94)continue;const O=At(.046*j,.041*T),N=At(.015*j,.013*T),G=E(.79+N*.46+.72*O)*q(1.9,.53,V)*q(149,97,P);if(n()>G)continue;const Y=.52*qe(j*.023,T*.037)+.35*n()+.006*P,D=Y>.64?1:Y>.25?3:Y<-.28&&P<60?2:Y<.01?4:0,U=(D===1?7.6:D===3?6.6:D===2?4.5:6.1)*(.57+.22*O+.69*n())*q(1.92,.12,V)+1.51,Q=E(.31+.28*n()+.31*N+.23*qe(j*.16,T*.13));m.push(j,P-.35-.59*V,T-32,U),g.push(n(),E(.71+.38*L+.12*R,.5,1),3*D+Math.floor(n()*3),Q),v=Math.min(v,P),b=Math.max(b,P+U)}if(!g.length)continue;const y=new nn;for(const z of["position","uv"])y.setAttribute(z,i.getAttribute(z));y.setIndex(i.index),y.setAttribute("root",new hs(new Float32Array(m),4)),y.setAttribute("variant",new hs(new Float32Array(g),4)),y.instanceCount=m.length/4,y.boundingSphere=new br(x(p,(b+v)*.5,u-32),Math.hypot(a*.73+9,(b-v)*.5+3));const w=new vt(y,o);w.name="石井村 · 远林",w.renderOrder=9,e.add(w),l.push(y)}let f=-1;return()=>{if(f!==r.quality){f=r.quality,s.value=f===0?343:f===1?441:572;for(const h of l)h.instanceCount=Math.floor(h.getAttribute("root").count*(f===0?.4:f===1?.73:1))}}}async function zp(r){const e=new Uint8Array(await yr("highlands","群山数据","deflate",r)),t=2304,s=t*t;if(e.length!==s*2)throw Error("群山数据不完整");const o=new Float32Array(s);for(let i=0;i<s;){let n=0;for(let a=0;a<t;a++,i++){const c=e[i]+(e[i+s]<<8);n=n+(c>>1^-(c&1))&65535,o[i]=n*.05}}return o}const Sp=`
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
`,Mp=Dt+i4+`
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
`;function jp(r,e){const t=new Pe({name:"雪岭 · 远山",vertexShader:Sp,fragmentShader:Mp,uniforms:{...r.uniforms,skyFill:r.air.light.uniforms.skyFill,keyLight:r.air.light.uniforms.keyLight,schist:{value:r.maps.schist},schistN:{value:r.maps["schist.nor"]},scree:{value:r.maps.feldspar},screeN:{value:r.maps["feldspar.nor"]}}}),s=12,o=9216/7.5/s,i=[32,48,64,96].map(h=>{const d=new As(o,o,h,h);return d.rotateX(-Math.PI/2),d}),n=[],a=r.air.source.image.data,c=2304/s;for(let h=0;h<s;h++)for(let d=0;d<s;d++){const p=(d+.5-s*.5)*o,u=(h+.5-s*.5)*o;if(Math.max(Math.abs(p),Math.abs(u))+o*.5<168)continue;let m=360,g=-2;for(let y=0;y<c;y+=2)for(let w=0;w<c;w+=2){const z=a[(h*c+y)*2304+d*c+w]/7.5;m=Math.min(m,z),g=Math.max(g,z)}const v=i.map(y=>{const w=new e0;return w.setAttribute("position",y.getAttribute("position")),w.setIndex(y.index),w.boundingSphere=new br(new rt(0,(g+m)*.5,0),Math.hypot(o*.71,12+(g-m)*.5)),w}),b=new vt(v[3],t);b.position.set(p,0,u-32),b.renderOrder=8,b.name="石井村 · 雪岭",b.userData.charts=v,e.add(b),n.push(b)}const l=kp(r,e,a);let f=-1;return()=>{l();const h=r.quality;if(h!==f){f=h;for(const d of n)d.geometry=d.userData.charts[f]}}}function qp(r,e,t){const s=r.getAttribute("position"),o=r.getAttribute("normal"),i=r.getAttribute("uv"),n=r.getAttribute("age"),a=r.index,c=s.count;r.userData.surface=a.count;const l=new Map,f=new Uint16Array(c);for(let j=0;j<c;j++){const T=Math.round((s.getX(j)/e[0]+.5)*65535),A=Math.round(s.getY(j)/e[1]*65535),P=Math.round((s.getZ(j)/e[2]+.5)*65535),L=T*4294967296+A*65536+P;l.has(L)||l.set(L,j),f[j]=l.get(L)}const h=new Set;function d(j,T){!h.delete(T*c+j)&&!h.delete(j*c+T)&&h.add(j*c+T)}for(let j=0;j<a.count;j+=3){const T=f[a.getX(j)],A=f[a.getX(j+1)],P=f[a.getX(j+2)];T===A||A===P||P===T||(d(T,A),d(A,P),d(P,T))}if(!h.size)return;const p=new Map;for(const j of h)p.set(Math.floor(j/c),j%c);const u=[],m=[],g=[],v=[],b=x(...e),y=x(0,.5,0),w=j=>x().fromBufferAttribute(s,j).divide(b).sub(y),z=(j,T,A)=>{const P=c+u.length/3;return u.push(j.x,j.y,j.z),m.push(i.getX(T),i.getY(T)),g.push(j.y/e[1],-A),P};for(;p.size;){let j=p.keys().next().value;const T=[];for(;p.has(j);){T.push(j);const D=p.get(j);p.delete(j),j=D}if(j!==T[0]||T.length<3)throw Error("Invalid rock outline");const A=T.map(w),P=A.length,L=x(),R=x();for(let D=0;D<P;D++)L.add(x().crossVectors(A[D],A[(D+1)%P])),R.addScaledVector(A[D],1/P);L.normalize();const V=P<12,O=V?0:t?1:3,N=V?R:L.clone().multiplyScalar(-.493),G=z(N.clone().add(y).multiply(b),T[0],1);let Y=T.map(D=>z(x().fromBufferAttribute(s,D),D,0));for(let D=0;D<O;D++){const U=t?.72:[.24,.568,.846][D],Q=A.map((I,K)=>{const Z=7.14*I.x-4.89*I.y+5.91*I.z,X=.65*k(Z)+.25*F(2.34*Z+.675)+.1*F(38*I.y+24*I.x),se=I.dot(L),oe=1-U*U*(.568+.144*X),ie=B(se,-.497+.051*X,U*(1.414-.414*U)),ae=I.clone().multiplyScalar(oe).addScaledVector(L,ie-oe*se);for(let ne=0;ne<3;ne++){const re=ae.getComponent(ne),le=.507-.042*U;ae.setComponent(ne,E(re,-le,le))}return z(ae.add(y).multiply(b),T[K],D===0?.641:1)});for(let I=0;I<P;I++){const K=(I+1)%P;v.push(Y[I],Q[I],Q[K],Y[I],Q[K],Y[K])}Y=Q}for(let D=0;D<P;D++)v.push(Y[D],G,Y[(D+1)%P])}const S=(j,T)=>{const A=new Float32Array(j.length+T.length);return A.set(j),A.set(T,j.length),A},M=new Uint16Array(a.count+v.length);M.set(a.array),M.set(v,a.count),r.setIndex(new Tt(M,1)),r.setAttribute("position",new Tt(S(s.array,u),3)),r.setAttribute("age",new Tt(S(n.array,g),2)),r.setAttribute("uv",new Tt(S(i.array,m),2)),r.deleteAttribute("normal"),r.computeVertexNormals(),r.getAttribute("normal").array.set(o.array)}var Or=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var o=WebAssembly.validate(t)?a(e):a(r),i,n=WebAssembly.instantiate(o,{}).then(function(v){i=v.instance,i.exports.__wasm_call_ctors()});function a(v){for(var b=new Uint8Array(v.length),y=0;y<v.length;++y){var w=v.charCodeAt(y);b[y]=w>96?w-97:w>64?w-39:w+4}for(var z=0,y=0;y<v.length;++y)b[z++]=b[y]<60?s[b[y]]:(b[y]-60)*64+b[++y];return b.buffer.slice(0,z)}function c(v,b,y,w,z,S,M){var j=v.exports.sbrk,T=w+3&-4,A=j(T*z),P=j(S.length),L=new Uint8Array(v.exports.memory.buffer);L.set(S,P);var R=b(A,w,z,P,S.length);if(R==0&&M&&M(A,T,z),y.set(L.subarray(A,A+w*z)),j(A-j(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(v){var b={object:new Worker(v),pending:0,requests:{}};return b.object.onmessage=function(y){var w=y.data;b.pending-=w.count,b.requests[w.id][w.action](w.value),delete b.requests[w.id]},b}function u(v){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([b],{type:"text/javascript"}),w=URL.createObjectURL(y),z=h.length;z<v;++z)h[z]=p(w);for(var z=v;z<h.length;++z)h[z].object.postMessage({});h.length=v,URL.revokeObjectURL(w)}function m(v,b,y,w,z){for(var S=h[0],M=1;M<h.length;++M)h[M].pending<S.pending&&(S=h[M]);return new Promise(function(j,T){var A=new Uint8Array(y),P=++d;S.pending+=v,S.requests[P]={resolve:j,reject:T},S.object.postMessage({id:P,count:v,size:b,source:A,mode:w,filter:z},[A.buffer])})}function g(v){var b=v.data;if(!b.id)return self.close();self.ready.then(function(y){try{var w=new Uint8Array(b.count*b.size);c(y,y.exports[b.mode],w,b.count,b.size,b.source,y.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:w},[w.buffer])}catch(z){self.postMessage({id:b.id,count:b.count,action:"reject",value:z})}})}return{ready:n,supported:!0,useWorkers:function(v){u(v)},decodeVertexBuffer:function(v,b,y,w,z){c(i,i.exports.meshopt_decodeVertexBuffer,v,b,y,w,i.exports[l[z]])},decodeIndexBuffer:function(v,b,y,w){c(i,i.exports.meshopt_decodeIndexBuffer,v,b,y,w)},decodeIndexSequence:function(v,b,y,w){c(i,i.exports.meshopt_decodeIndexSequence,v,b,y,w)},decodeGltfBuffer:function(v,b,y,w,z,S){c(i,i.exports[f[z]],v,b,y,w,i.exports[l[S]])},decodeGltfBufferAsync:function(v,b,y,w,z){return h.length>0?m(v,b,y,f[w],l[z]):n.then(function(){var S=new Uint8Array(v*b);return c(i,i.exports[f[w]],S,v,b,y,i.exports[l[z]]),S})}}})();const N2=async(r,e)=>{const t=URL.createObjectURL(new Blob([r],{type:"image/webp"}));try{const s=await new Bh().loadAsync(t);return s.flipY=!1,s.colorSpace=e?Yl:el,s.anisotropy=e?4:2,s.wrapS=s.wrapT=mn,s}finally{URL.revokeObjectURL(t)}};async function Tp(r){const e=await yr("valley","山石与器物","raw",h=>r(.87*h)),t=new DataView(e);if(t.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const s=t.getUint32(4,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,s))),i=([h,d])=>new Uint8Array(e,8+s+h,d),n=[];let a=0;const c=Promise.all(o.materials.map(async({d:h,n:d,mask:p},u)=>{const[m,g]=await Promise.all([N2(i(h),!0),N2(i(d),!1)]);n[u]={d:m,n:g,mask:p},r(.87+.12*++a/o.materials.length)}));await Or.ready;const l=({v:h,i:d,nv:p,ni:u},m,g,v,b)=>{const y=new Uint8Array(p*16),w=new Uint16Array(u);Or.decodeVertexBuffer(y,p,16,i(h)),Or.decodeIndexBuffer(new Uint8Array(w.buffer),u,2,i(d));const z=new DataView(y.buffer),S=new Float32Array(p*3),M=new Float32Array(p*3),j=new Float32Array(p*2),T=new Float32Array(p*2);for(let P=0;P<p;P++){const L=P*16;for(let R=0;R<3;R++)S[P*3+R]=(z.getUint16(L+R*2,!0)/65535-(R===1?0:.5))*m[R],M[P*3+R]=z.getInt8(L+10+R)/127;T[2*P]=z.getUint16(L+2,!0)/65535,T[2*P+1]=g,j[P*2]=z.getInt16(L+6,!0)/8192,j[P*2+1]=z.getInt16(L+8,!0)/8192}const A=new e0;return A.setAttribute("position",new Tt(S,3)),A.setAttribute("normal",new Tt(M,3)),A.setAttribute("uv",new Tt(j,2)),A.setAttribute("age",new Tt(T,2)),A.setIndex(new Tt(w,1)),v&&qp(A,m,b),A.computeBoundingSphere(),A},f={};await c;for(const[h,d]of Object.entries(o.models)){const p=["granite","gneiss","ledge","strata"].includes(h);f[h]=d.map(({dims:u,parts:m})=>({dims:x(...u),parts:m.map(({material:g,lods:v})=>({material:n[g],lods:v.map((b,y)=>l(b,u,n[g].mask?1:0,p,y>0))}))}))}return r(1),f}const n4=`
attribute vec2 age;
varying vec2 profile;
`+Ii.replace("vPos=w.xyz;","profile=age;vPos=w.xyz;"),Fp=Dt+fs+`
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
    // The return shares material grain in world space. A narrow
    // transition follows the scanned texture at the edge.
    float back=smoothstep(.0,.29,-profile.y);
    vec3 core=mix(extra,vec3(dot(extra,vec3(.238,.571,.191))),.724);
    float seams=noise2(vPos.xz*.79+vPos.y*.49);
    core*=mix(vec3(.294,.346,.392),vec3(.82,.747,.631),seams);
    float strata=noise2(vPos.xz*.813+vPos.y*vec2(-1.52,2.288));
    core*=.548+.528*strata+.234*noise2(vPos.xz*6.21+vPos.y*4.93);
    color=mix(color,core*vTint,back);
    n=normalize(mix(n,g,back));
    power=mix(power,.133,back);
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
`;function Ap(r,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:0;return new Pe({name:e,side:nt,vertexShader:n4,fragmentShader:Fp,uniforms:{...r.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:r.maps.rock},tRockN:{value:r.maps["rock.nor"]},tMoss:{value:r.maps.moss},uFamily:{value:s}}})}function Pp(r){const e=r.scans.broom[0].parts.find(t=>t.material.mask).material.d;return new Pe({name:"Cutout depth",side:nt,colorWrite:!1,vertexShader:n4,uniforms:{broom:{value:e}},fragmentShader:`uniform sampler2D broom;varying vec2 vUv;
    void main(){
     if(texture2D(broom,vUv).a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}const Lp={fern:[[.99,.4277],[.874,.349],[.613,.287],[.593,.213]],flower:[[.184,.265],[.103,.16],[.167,.3],[.231,.411],[.141,.206],[.321,.397]]};class Cp{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;seedlings=[];last=x(1e4);direction=x();lastQ=-1;look=x();add(e,t,s=0,o=1,i=new mt(1,1,1),n=0,a=!1){if(e==="fern"||e==="flower"){const M=e==="fern",j=Lp[e],[T,A]=j[n%j.length],P=x(0,0,1).applyQuaternion(gi(s)),L=(typeof o=="number"?T*o:H(o[0],o[2]))*(M?.767:1.184),R=(typeof o=="number"?A*o:o[1])*(M?1.292:1.049);this.seedlings.push([t.x,t.y,t.z,M?6:12,L,R,Math.atan2(P.x,P.z),i.g*(M?.85:1.144)]);return}const c=this.r.scans[e],l=c[n%c.length];let f=this.groups.get(l);f||(f={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,f));const h=typeof o=="number"?l.dims.clone().multiplyScalar(o):x(...o),d=h.clone().divide(l.dims),p=gi(s),u=x(0,h.y*.5,0).applyQuaternion(p),m=a?t.clone().sub(u):t.clone(),g=m.clone().add(u),v=.5*h.length(),b=["bank","moss","granite","gneiss","ledge","strata"].includes(e),y=e==="splinter",w=b?6+ee(30,v*5.8):y?6:12+v*4,z=b?ee(370,26+v*21):y?13:30+v*18,S=new Ft().compose(m,p,d);if(b&&h.y>.67)for(const M of l.parts)this.sight?.add(M.lods[M.lods.length-1],S);return f.slots.push({m:S,t:i,r:v,x:g.x,y:g.y,z:g.z,near:w,far:z}),{m:S,model:l}}finish(){for(const{key:e,model:t,slots:s,views:o}of this.groups.values())for(const i of t.parts){const n=Ap(this.r,e,i.material);i.lods.forEach((a,c)=>{const l=new Ps(a,n,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(Gt),l.setColorAt(0,new mt),l.instanceColor.setUsage(Gt),l.frustumCulled=!1,l.layers.enable(i.material.mask?3:1),this.parent.add(l),o[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,o=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(o)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(o),this.lastQ=t;const i=[.61,.81,1,1.24][t],n=F(.31+Math.atan(Math.tan(e.fov*C/360)*ce(1,e.aspect)/e.zoom));for(const{slots:a,views:c}of this.groups.values()){const l=[0,0];for(const f of a){const h=f.x-s.x,d=f.y-s.y,p=f.z-s.z,u=h*h+d*d+p*p,m=f.far*(f.r>6?1:i)+f.r;if(u>m*m||u>625&&h*o.x+d*o.y+p*o.z<Math.sqrt(u)*n-f.r*1.41-16)continue;const g=f.near*i+f.r,v=u<g*g?0:1,b=l[v]++;for(const y of c[v])y.setMatrixAt(b,f.m),y.setColorAt(b,f.t)}for(let f=0;f<2;f++)for(const h of c[f])h.visible=!!(h.count=l[f]),h.visible&&(h.instanceMatrix.clearUpdateRanges(),h.instanceMatrix.addUpdateRange(0,h.count*16),h.instanceMatrix.needsUpdate=!0,h.instanceColor.clearUpdateRanges(),h.instanceColor.addUpdateRange(0,h.count*3),h.instanceColor.needsUpdate=!0)}}}const ni=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),Qa=5.6,Dp=["clear","cloud","rain","snow","auto"];function Rp(r,e){const t=Dp.indexOf(r);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const Vp=r=>r*r*r*(10+r*(6*r-15)),Wr=(r,e,t,s)=>Math.abs(r-e)<1e-4?e:r+(e-r)*-Math.expm1(-s/t);function $2(){const r=new Float64Array(ni.length),e=[];let t=0,s=0,o=0;const i={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:r,restore:a,choose:c,advance:l};function n(f){return Number.isInteger(f)&&f>=0&&f<ni.length}function a(f=0){e.length=0,s=i.time=o=0,t=i.index=n(f)?f:0,i.progress=1,r.fill(0),r[t]=1,l(0,0),i.frost=i.snow,o=i.wet=i.rain}function c(f=(i.index+1)%ni.length){if(!n(f)||f===i.index)return!1;const h=e.at(-1);return h&&h.start===s?(h.to=f,h.from===f&&e.pop()):e.push({from:i.index,to:f,start:s}),i.index=f,i.progress=e.length?(s-e.at(-1).start)/Qa:1,!0}function l(f,h,d=!0){if(d?i.time+=f:e.length||(f=0),e.length){for(s+=Math.max(0,f);e.length&&s-e[0].start>=Qa-1e-9;)t=e.shift().to;r.fill(0),r[t]=1;for(const g of e){const v=Vp((s-g.start)/Qa);r[g.from]-=v,r[g.to]+=v}i.progress=e.length?(s-e.at(-1).start)/Qa:1}const p=1-q(1320,1720,h);i.cover=r[1]*ni[1].cover+r[2]+r[3]*ni[3].cover,i.shade=i.cover*(1-q(1330,1940,h));const u=q(.12,.96,r[2]),m=q(.09,.95,r[3]);if(i.rain=p*u,i.snow=(1-q(1500,1810,h))*m,f>0){i.frost=Wr(i.frost,m,m>i.frost?2.45:2.57-1.7*u,f);const g=.46*Math.max(0,i.frost-m);i.wet=Wr(i.wet,Math.max(g,u),u>i.wet?.76:2.08,f),o=Wr(o,u,u>o?.93:10.5-9.1*m,f)}i.bow=q(.12,.81,o)*(1-q(.12,.73,i.cover))*(1-q(576,1220,h)),i.wind=(.32*r[1]+u+.47*m)*(.79+.14*Math.sin(.83*i.time)+.07*Math.sin(1.62*i.time))}return a(),i}const a4=14+10/60,Q2=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[a4,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],Jl=r=>(r%24+24)%24;function Ia(r){const e=Math.round(Jl(r)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const wn=r=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(Jl(r+1)/2)]+"时";function r4(r,e=new rt){const t=(Jl(r)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Ep(){const r=new rt,e=new rt,t=new rt,s=new rt,o=new rt,i=new rt,n=new Et,a=new Et,c=new Et,l=new rt,f=Object.fromEntries(Object.entries({sunward:r,moonward:e,keyLight:s,skyFill:o,surfaceLight:i,uSun:t,climate:c,meridian:l,weatherFront:a,weatherSurface:n}).map(([m,g])=>[m,{value:g}])),h=new rt,d=new rt;let p=NaN;function u(m,g){const v=g?.cover||0,b=g?.shade||0,y=g?.rain||0,w=g?.snow||0;if(n.set(g?.wet||0,g?.frost||0,g?.wind||0,g?.time||0),m===p&&v===a.x&&b===a.y&&y===a.z&&w===a.w)return;a.set(v,b,y,w),p=m,r4(m,r);const z=r.y;e.copy(r).negate();const S=1-q(-.129,-.053,z),M=S*Math.PI,j=r.x,T=r.z,A=Math.cos(M),P=Math.sin(M);t.set(A*j-P*T,0,P*j+A*T),t.y=Math.sqrt(z*z+.0159),t.normalize();const L=q(-.23,.346,z),R=q(.021,.457,z),V=q(-.267,-.012,z)*(1-q(.001,.39,z)),O=1-q(-.31,-.054,z);c.set(z,L,V,O);const N=m*Math.PI/12;l.set(Math.sin(N),Math.cos(N),q(-.044,.003,z));const G=q(-.54,.54,-r.x);s.set(1.18,.473,.235).lerp(h.set(1.077,.833,.581),q(-.043,.177,z)).lerp(d.set(1,1,1),R),s.addScaledVector(h.set(.159,.043,-.037),V*G),s.multiplyScalar(q(-.109,.097,z)*(.91+.09*R)),s.addScaledVector(h.set(.095,.186,.341),O),s.multiplyScalar(.062+.938*Math.abs(2*S-1)),o.set(.095,.158,.282).lerp(h.set(.415,.41,.527),q(-.255,-.045,z)),o.lerp(d.set(.863,.744,.736),q(-.091,.13,z)).lerp(h.set(1,1,1),R),o.addScaledVector(h.set(.058,.033,-.023),V*G),o.addScaledVector(h.set(-.036,.032,.079),V*(1-G)),b&&(s.multiplyScalar((1-.93*b)*(1-.46*y)),o.multiply(h.set(1-.175*b-.135*y,1-.105*b-.09*y,1-.044*b-.046*y)),o.addScaledVector(d.set(.105,.133,.161),w*L)),i.copy(o).multiplyScalar(.57).addScaledVector(s,.43)}return u(a4),{uniforms:f,update:u,sunward:r,moonward:e,direct:t,key:s,fill:o,climate:c,weatherFront:a,weatherSurface:n,get hour(){return p}}}const Bp=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,Up=`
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
`,Gp=`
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
`,R1=6.35,Xi=22,Hr=.052,Ya=()=>({p:new rt,t:0,power:0,vapor:0});function kn(r,e,t,s,o){return r.p.copy(e),r.t=t,r.power=s,r.vapor=o,r}function Op(){const r=Array.from({length:Math.ceil(R1/Hr)+3},Ya),e=Ya(),t=Ya(),s=Ya(),o=new rt,i=new rt,n=Array.from({length:Xi*4},()=>new Et),a=new rt,c=new rt,l=Array.from({length:Xi*2},()=>new rt),f={vortexTail:{value:l},vortexData:{value:n},vortexTotal:{value:0},vortexMin:{value:a},vortexMax:{value:c}};let h=0,d=0,p=0;const u=M=>r[(h+M)%r.length],m=(M,j,T,A)=>{h=(h+r.length-1)%r.length,d=Math.min(d+1,r.length),kn(u(0),M,j,T,A)},g=M=>M<0?t:M===0?e:u(M-1);function v(M,j,T){if(Math.max(M.power,j.power)<.007||T-j.t>R1+.23)return;const A=f.vortexTotal.value*4;o.subVectors(j.p,M.p);const P=o.lengthSq();P<5e-4||(n[A].set(M.p.x,M.p.y,M.p.z,T-M.t),n[A+1].set(o.x,o.y,o.z,M.t-j.t),n[A+2].set(1/P,M.power,j.power,Math.sqrt(P)),n[A+3].set(M.vapor,j.vapor,0,0),a.min(M.p).min(j.p),c.max(M.p).max(j.p),f.vortexTotal.value++)}const b=new Uint16Array(r.length+1),y=new Uint16Array(b.length),w=new Float64Array(b.length);function z(M,j,T){if(b[M]=j,w[M]=0,j<=M+1)return;const A=g(M),P=g(j);o.subVectors(P.p,A.p);const L=Math.max(1e-5,A.t-P.t);let R=L/1.9,V=M+j>>1;for(let O=M+1;O<j;O++){const N=g(O),G=(A.t-N.t)/L;i.subVectors(N.p,A.p).addScaledVector(o,-G);const Y=.27+(T-N.t)*.53,D=N.power-A.power-(P.power-A.power)*G,U=N.vapor-A.vapor-(P.vapor-A.vapor)*G,Q=Math.max(N.power,A.power,P.power),I=Math.max(i.lengthSq()*Math.min(1,Q*10)/(Y*Y),D*D*219,U*U*43*Q);I>R&&(R=I,V=O)}y[M]=V,w[M]=R}function S(M,j,T,A,P,L,R=1){const V=M-s.t,O=T.length(),G=q(445,600,j.y)*(1-q(2970,3120,j.y))*q(13,81,O)*(.62+.38*A)*(P?1.093:1)*q(0,.16,R);if((L||V<0||V>.2)&&(d=0,h=0,p=M,kn(s,j,M,G,R),m(j,M,G,R)),V>0&&!L)for(;p+Hr<=M;){p+=Hr;const D=E((p-s.t)/V);i.lerpVectors(s.p,j,D),m(i,p,s.power+(G-s.power)*D,s.vapor+(R-s.vapor)*D)}for(kn(e,j,M,G,R),kn(s,j,M,G,R);d>0&&M-u(d-1).t>R1+.17;)d--;if(f.vortexTotal.value=0,a.setScalar(1e8),c.setScalar(-1e8),!G&&!u(0).power){let D=!1;for(let U=1;U<d;U++)if(u(U).power>.007){D=!0;break}if(!D)return}if(G>.01){const D=19+G*(57+O*.202);kn(t,j,M+D/Math.max(52,O),.001,R),t.p.addScaledVector(T,D/O),v(t,e,M)}if(d){z(0,d,M);for(let D=1+f.vortexTotal.value;D<Xi;D++){let U=1,Q=-1;for(let Z=0;Z<d;Z=b[Z])w[Z]>U&&(U=w[Z],Q=Z);if(Q<0)break;const I=y[Q],K=b[Q];z(Q,I,M),z(I,K,M)}for(let D=0;D<d;D=b[D])v(g(D),g(b[D]),M)}const Y=.25+Math.max(a.length(),c.length())*2e-6;for(let D=f.vortexTotal.value-1;D>=0;D--){const U=n[D*4],Q=n[D*4+1],I=l[2*D],K=l[2*D+1];I.set(U.x+Q.x,U.y+Q.y,U.z+Q.z),K.copy(I),I.min(U).addScalar(-Y),K.max(U).addScalar(Y),D+1<f.vortexTotal.value&&(I.min(l[2*D+2]),K.max(l[2*D+3]))}a.addScalar(-92),c.addScalar(92)}return{advance:S,uniforms:f}}function Wp(r){const e=Op(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new rt,o=new rt;let i=-1,n=-1,a=0,c=!1,l=0,f=0,h=0;function d(p){const{p:u,v:m,clock:g}=p,v=g-i,b=p.transit!==n||v<0||v>.218||o.distanceToSquared(u)>(4+v*383)**2;if(!b&&v<=0)return;o.copy(u),n=p.transit,i=g,b?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,a=0,c=!1,f=0,l=u.y):t.age+=v;const{x:y,y:w,z}=u,S=w>540&&w<3050,M=(L,R,V)=>r(y+L,w+R,z+V,g,1,p.weather?.cover||0);let j=0,T=0;if(S){j=M(0,0,0)*.38+(M(6,3,-3)+M(-6,-3,3))*.21+(M(-2,7,-4)+M(2,-7,4))*.1;const L=.5*(M(-7,-32,4)+M(7,-32,-4)),R=.49*M(0,-58,0)+.27*(M(9,-52,-7)+M(-9,-51,7));T=q(.01,.68,Math.max(j,M(0,16,0)*.73,L,M(0,-17,0),.61*R))}t.near+=(T-t.near)*(b?1:1-Math.exp(-v*(T>t.near?21:9.4))),e.advance(g,u,m,p.boost,p.paired||p.film!==null,b,t.near),t.density=j,t.inside+=(q(.016,.69,j)-t.inside)*(b?1:1-Math.exp(-v*(j>t.inside?7.7:13.4)));const A=m.y>7&&u.y>=h-.001;if(h=w,t.wind=Math.max(t.inside,.61*t.near)*q(10,150,p.speed),b)return;if(A&&j>.18?(a<.01&&(l=w),a+=v*(.17+.83*j)*Math.min(292,m.y),f=Math.max(f,m.y),a>23&&w-l>31&&(c=!0)):!A||!S?(a=f=0,c=!1):c||(a=Math.max(0,a-v*31)),c&&j<.28&&.25*M(0,13,0)+.26*M(2,29,1)+.24*M(-2,55,0)+.16*M(3,90,0)+.09*M(0,135,0)<.091&&j<.173){const R=q(-.007,.118,r4(p.hour,s).y);R>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=R*(.39+.61*q(8,131,f))*(.72+.28*q(23,121,a)),t.crossings++),a=f=0,c=!1}const P=t.age;t.light=t.strength*q(0,.079,P)*(1-q(.096,1.52,P))*Math.exp(-1.17*Math.max(0,P-.112)),t.edge=t.strength*q(0,.065,P)*(1-q(.074,.453,P))}return{state:t,advance:d,uniforms:e.uniforms,sample:r}}const Hp=`
uniform vec4 vortexData[${4*Xi}];
uniform int vortexTotal;
uniform vec3 vortexTail[${Xi*2}];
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
  for(int i=0;i<${Xi};i++){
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
  float heal=1.-smoothstep(1.22,${R1},t);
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
`;function Np(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,o=new Uint8Array(884736*4);function i(d){const p=new Float32Array(884736),u=Float32Array.from({length:d*d*d},s),m=new Int32Array(96),g=new Int32Array(96),v=new Float32Array(96);for(let y=0;y<96;y++){const w=y*d/96;m[y]=Math.floor(w),g[y]=(m[y]+1)%d;const z=w-m[y];v[y]=z*z*(3-2*z)}let b=0;for(let y=0;y<96;y++)for(let w=0;w<96;w++){const z=(m[y]*d+m[w])*d,S=(m[y]*d+g[w])*d,M=(g[y]*d+m[w])*d,j=(g[y]*d+g[w])*d,T=v[y],A=v[w];for(let P=0;P<96;P++){const L=m[P],R=g[P],V=v[P];p[b++]=((u[z+L]*(1-V)+u[z+R]*V)*(1-A)+(u[S+L]*(1-V)+u[S+R]*V)*A)*(1-T)+((u[M+L]*(1-V)+u[M+R]*V)*(1-A)+(u[j+L]*(1-V)+u[j+R]*V)*A)*T}}return p}const n=i(6),a=i(12),c=i(24),l=i(48),f=new Float32Array(884736);for(let d=0;d<950;d++){const p=s()*96,u=s()*96,m=s()*96,g=6+s()*6,v=1/(g*g);for(let b=Math.ceil(m-g);b<=m+g;b++){const y=(b-m)**2;for(let w=Math.ceil(u-g);w<=u+g;w++){const z=y+(w-u)**2;if(z>g*g)continue;const S=((b+96)%96*96+(w+96)%96)*96;for(let M=Math.ceil(p-g);M<=p+g;M++){const j=1-(z+(M-p)**2)*v,T=S+(M+96)%96;j>f[T]&&(f[T]=j)}}}}for(let d=0;d<884736;d++)o[d*4]=255*(.58*n[d]+.25*a[d]+.12*c[d]+.05*l[d]),o[d*4+1]=255*(.64*f[d]+.22*c[d]+.14*l[d]),o[d*4+2]=255*n[d],o[d*4+3]=255*(.55*a[d]+.3*c[d]+.15*l[d]);const h=new Ql(o,96,96,96);return h.minFilter=h.magFilter=Ro,h.wrapS=h.wrapT=h.wrapR=mn,h.needsUpdate=!0,h}function $p(r){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(r)for(let i=0;i<768;i++)for(let n=0;n<768;n++){const a=i*768+n,c=r[i*3*(768*3)+n*3],l=n&&i?t[a-768-1]-12*.63/.52:0;t[a]=Math.max(c,l),s[a]=Math.max(0,Math.min(255,Math.round(t[a]/8)))}const o=new Aa(s,768,768,Pa);return o.minFilter=o.magFilter=Ro,o.needsUpdate=!0,o}function Qp(){const t=new Uint8Array(1024),s=new Float32Array(1024),o=[];for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++)o.push([a,c,Math.exp(-(a*a+c*c)/3.5)]);let i=427;for(let a=0;a<1024;a++)s[a]=.007*((i=Math.imul(196314165,i)+907633515>>>0)/4294967296);for(let a=0;a<1024;a++){let c=0;for(let h=1;h<1024;h++)s[h]<s[c]&&(c=h);const l=c%32,f=c>>5;t[c]=a>>2,s[c]=1e3;for(const[h,d,p]of o)s[(f+d&31)*32+(l+h&31)]+=p}const n=new Aa(t,32,32,Pa);return n.wrapS=n.wrapT=mn,n.needsUpdate=!0,n}const c4=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Bp}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,Ip=`
${c4}
${Up}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,l4=`
${c4}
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
`,Yp=`
${l4}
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
`,_p=`
${l4}
${Hp}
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
${Gp}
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
`,Xp=`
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
`;function Kp(r){const{data:e,width:t}=r.image,s=new Float64Array(4);function o(a,c,l){a=a*t-.5,c=c*t-.5,l=l*t-.5;let f=Math.floor(a),h=Math.floor(c),d=Math.floor(l);a-=f,c-=h,l-=d,f=(f%t+t)%t,h=(h%t+t)%t,d=(d%t+t)%t;const p=f===t-1?4-4*t:4,u=h===t-1?(1-t)*4*t:4*t,m=d===t-1?(1-t)*4*t*t:4*t*t,g=4*(f+t*(h+t*d));for(let v=0;v<4;v++){const b=g+v,y=(e[b]*(1-a)+e[b+p]*a)*(1-c)+(e[b+u]*(1-a)+e[b+p+u]*a)*c,w=(e[b+m]*(1-a)+e[b+p+m]*a)*(1-c)+(e[b+u+m]*(1-a)+e[b+p+u+m]*a)*c;s[v]=(y*(1-l)+w*l)/255}return s}function i(a,c,l,f,h,d){const p=(c-674)/889;if(p<-.11||p>1)return 0;const u=a-1500,m=l+2550,g=a-1.65*f,v=l+.482*f,[b,y,w,z]=o((g-1060)*138e-6,c*206e-6,(v-500)*138e-6),S=l+1147*(w-.493)-436*q(-70,1441,a),M=(1-q(1480**2,3890**2,u*u+m*m))*(1-q(-2940,-1009,S)),j=(1-q(-4420,-2910,l))*(1-q(.2,.71,p)),T=p+(z-.47)*.27+(.5-b)*.115;if(T<=0)return 0;const A=1-q(840,2200,Math.hypot(a-380,l+420)),P=q(-.03,.308,T+.191*w+.151*z-.182),L=M*(1-q(.213,.68,p))*(.25+.75*P),R=A*.157+.361*(1-q(0,.222,T))+.359*p*p+.152*q(-3390,-1480,l)*(1-P)+.064*q(-3130,-1420,l)*(1-q(-710,406,l));let V=b+.131*(w-.5)+.331*M+.411*j+.316*L-R-.657-.043*q(-1570,821,l);const O=((a-112)/571)**2+((l-2617)/467)**2,N=(p-.49+.171*(z-.5))/.195;V=Math.max(V,.459+.411*(w-.5)+.255*(y-.54)-.536*O-.51*N*N);const G=-.707107*(a-2450+l+3250),Y=.707107*(a-2450-l-3250),D=q(32,234,G)*(1-q(1310,2080,G))*(1-q(109,564,Math.abs(Y)+148*(w-.48))),U=.17+.21*(y-.48)+.11*(z-.47)+.0049*(1208-c);V+=(Math.max(U-.045,Math.min(U+.147,V))-V)*D*q(824,1039,c);const Q=((G+84)/242)**2+(Y/320)**2;if(V=Math.min(V,.0062*(1066-c)+.584*Q+.513*(y-.47)),d>0){const Z=.384+.83*(b-.5)+.27*(y-.43)-2.54*(T-.411)**2;V+=Math.max(0,Z-V)*d}if(V<-.27)return 0;const[I,K]=o(g*69e-5+z*.057,c*69e-5+z*.057,v*69e-5+z*.057);if(V+=.338*(K-.486)+.182*(I-.5),V<.22){const[Z,X]=o(g*.00236+.1+I*.11,c*.00236+f*72e-5+I*.11,v*.00236+.4+I*.11);if(V+=.124*(X-.527)+.072*(Z-.5),h){const[,se,,oe]=o(g*.00671+Z*.09,c*.00671+Z*.09+f*.001,v*.00671+Z*.09+.1);V+=.044*(se-.528)+.031*(oe-.5)}}return q(.008,.149,V)*q(0,.13,T)*(1-q(.83,1,p))}function n(a,c,l,f,h){const d=(c-1530)/1450;if(d<=0||d>=1)return 0;const p=a-2.13*f,u=l+.659*f,m=q(1630,2870,Math.hypot(a-1500,l+2550)),[g,,v,b]=o(93e-6*p+.017,146e-6*c+.17,101e-6*u+.51);let y=g+.22*b+.085*v-.824+.128*(m-1)+.022-.144*q(-2850,-860,l);if(y-=.36*(1-q(0,.231,d))+.257*d*d,y<-.231)return 0;const[w,z]=o(p*49e-5+g*.079,c*49e-5+g*.079,u*49e-5+g*.079);y+=.346*(z-.417)+.163*(w-.5);const S=.17*w+f*4e-4,[M,j,,T]=o(p*.00152+S,c*.00152+S,u*.00152+S);return y+=.114*(j-.52)+.071*(T-.5),h&&Math.abs(y)<.177&&(y+=.048*(o(p*.004731+M*.117,c*.004731+M*.117,u*.004731+M*.117)[1]-.57)),q(.024,.159,y)*q(0,.19,d)*(1-q(.666,1,d))}return(a,c,l,f=0,h=1,d=0)=>Math.max(i(a,c,l,f,h,d),n(a,c,l,f,h))}const ll=7.5,_t=r=>({value:r});function _a(r,e,t){const s=new e0;s.setAttribute("position",new c0([-1,-1,0,3,-1,0,-1,3,0],3));const o=t==="composite",i=new Pe({uniforms:r,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||o,transparent:o,premultipliedAlpha:o,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${o?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),n=new vt(s,i);return n.frustumCulled=!1,n.renderOrder=9998,n}class Zp{light=Ep();weather=$2();preview=$2();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const o of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[o]=s[o]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new rs(512,512,{depthBuffer:!1,format:kd});prior=x();centre=x(1e6,1e6,0);origin=x();eye=x();drawn=-1e6;cover=-1e6;shot=0;last=x();speed=x();rider=x();before=-1;constructor(e,t,s){this.layer=new rs(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new Aa(t,2304,2304,Pa,Uh),this.source.magFilter=this.source.minFilter=pa,this.source.needsUpdate=!0;const o=Np();this.flow=Wp(Kp(o));const i=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:_t(1080),skyEye:_t(this.eye),uJitter:_t(Qp()),uShift:_t(0),uCeiling:_t($p(t)),uNoise:_t(o),uTime:_t(0),uBow:_t(0),uQuality:_t(1),uClip:_t(new Vt),uDepth:_t(null),uTexel:_t(new Vt),uLayer:_t(this.layer.texture),cloudShade:_t(this.projected.texture),cloudOrigin:_t(this.origin),groundHeight:_t(this.source)};this.uniforms={uCloudShade:i.cloudShade,uCloudOrigin:i.cloudOrigin,uWeather:i.weatherFront,uSurface:i.weatherSurface,uSkyOrb:i.sunward,uMoonOrb:i.moonward,uClimate:i.climate,uGroundField:i.groundHeight},this.sky=_a(i,Ip,"sky"),e.add(this.sky),this.shadow=_a(i,Yp,"shadow"),this.march=_a(i,_p,"cloud"),this.resolve=_a(i,Xp,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,o,i){const{u:n,eye:a,origin:c,centre:l,light:f}=this;a.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(ll),n.uTime.value=s,n.uQuality.value=o;const h=s-this.before;if(h!==0){const u=this.rider.set(i.x,i.y,i.z+32).multiplyScalar(ll);this.speed.copy(u).sub(this.last),h<0||h>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/h),this.last.copy(u),this.before=s,this.flow.advance({p:u,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:E(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:f.hour})}if(o<1){c.z=0,this.drawn=-1e6;return}const{x:d,z:p}=a;(Math.hypot(d-l.x,p-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(f.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(f.direct)>62e-6)&&(l.set(24*Math.round(d/24),24*Math.round(p/24),1/12288),this.prior.copy(f.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=f.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:o,layer:i}=this;if(!s.depthTexture)return;const n=E(Math.round(o.uQuality.value),0,2),a=Math.min([.32,.528,.715][n],Math.sqrt([145e3,536e3,128e4][n]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*a)),l=Math.max(1,Math.ceil(s.height*a));i.setSize(c,l),o.uDepth.value=s.depthTexture,o.uClip.value.set(t.near,t.far),o.uTexel.value.set(1/c,1/l),e.setRenderTarget(i),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const hl=["雷","水","木","火","土"],V1=["头饰","胸甲","护腕","护腿","鞋子","饰品"],Y0=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],e2=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],h4={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},ma=(r,e)=>h4[r]+" +"+e+(["crit","break","heal","haste","damage"].includes(r)?"%":""),A0=(r,e,t,s,o,i,n,a)=>({slot:r,name:e,icon:t,stat:s,n:o,token:i,source:n,desc:a}),qt=[A0(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),A0(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),A0(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),A0(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),A0(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),A0(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),A0(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),A0(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),A0(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),A0(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),A0(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),A0(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),A0(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],kr=(r,e)=>!e.token||r.opened.includes(e.token)||r.flags.includes(e.token),t2=(r,e)=>qt.find(t=>t.name===r.gear[e]&&t.slot===e&&kr(r,t))||qt[e],f4=(r,e)=>e===6?r.weapon==="old"?13:14:qt.indexOf(t2(r,e)),d4=r=>r===6?[13,14]:qt.flatMap((e,t)=>e.slot===r?[t]:[]),p4=["root","force","step","soul","mind"],ft=(r,e,t,s,o,i,n,a=!1)=>({x:r,y:e,name:t,icon:s,bonus:o,n:i,parent:n,short:a}),Do=[ft(50,93,"起手式","sword","attack",1,[]),ft(26,81,"卸势 · 弹挡","guard","poise",6,[0]),ft(74,81,"巧方 · 偏锋","sword","crit",2,[0]),ft(11,61,"弹招 · 震击","heavy","break",4,[1]),ft(89,61,"借劲身法","roll","step",2,[2]),ft(11,40,"蓄势 · 重劈","attack","force",2,[3]),ft(50,61,"完美弹反","sword","poise",9,[3,4]),ft(89,40,"反震 · 卸劲","guard","defense",6,[4]),ft(11,23,"崩决 · 裂地","burst","break",7,[5]),ft(89,23,"身形 · 乘风","roll","step",3,[7]),ft(50,40,"大结点","spell","attack",3,[6]),ft(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),ft(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),ft(50,2,"终极绝技","burst","crit",4,[11,12]),ft(16,74,"小树杈","sword","attack",1,[1],!0),ft(31,57,"小树杈","burst","damage",6,[3],!0),ft(30,38,"小结点","sword","force",3,[5],!0),ft(69,38,"小结点","roll","step",3,[7],!0),ft(69,57,"小结点","guard","root",2,[4],!0),ft(84,74,"小树杈","pack","energy",6,[2],!0),ft(50,77,"小树杈","flame","break",3,[0],!0),ft(50,20,"极意 · 破阵","art","soul",4,[10],!0)],Jp=["step","force","break","haste","soul","root","heal"],I2=[3,3,8,9,4,3,14],Y2=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function K1(r,e){const t=Do[e],s=Jp[r];return e===10?{...t,name:"大结点 · "+e2[r],bonus:s,n:I2[r]}:e===0?{...t,name:"起手式 · "+Y2[r][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][r]}:r===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:Y2[r][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:H(1,Math.round(I2[r]/2))}:t}const s2=(r,e)=>r+"-"+e,ga=(r,e,t)=>t===0||r.skills.includes(s2(e,t)),o2=(r,e,t)=>Do[t].parent.every(s=>ga(r,e,s)),rn=(r,e)=>e<4||e===4&&(r.flags.includes("under")||r.chapter>=1)||e===5&&r.seen.includes("falls")||e===6&&r.cleared.includes("watcher"),fl=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function u4(r){return H(0,4+(r.level-1)*2+he(r.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>r.flags.includes(e)).length+ +(r.chapter>=3)*2+ +(r.chapter>=4)*3-r.skills.length)}const bt=(r,e)=>{let t=0;for(const s of r.gear){const o=eu.get(s);o&&o.stat===e&&(t+=o.n)}for(const s of r.skills){const o=m4.get(s);o&&o.bonus===e&&(t+=o.n)}return t},eu=new Map(qt.map(r=>[r.name,r])),m4=new Map(Y0.flatMap((r,e)=>Do.map((t,s)=>[s2(e,s),K1(e,s)]))),g4=r=>ee(.7,.082+(bt(r,"crit")+bt(r,"mind")*.56)*.01),v4=r=>1.5+bt(r,"damage")*.01+bt(r,"mind")*.011,dl=r=>1+bt(r,"break")*.01+(r.school===2?.12:0)+bt(r,"force")*.017,b4=r=>r.level*4+bt(r,"root")*2+bt(r,"defense")+(r.school===5?14:0)+(r.element===4?16:0),Z1=r=>1-E(bt(r,"haste")/100,0,.39),tu=r=>[8,7,8,6,6].map((e,t)=>e+r.level*2+bt(r,p4[t]));function su(r){r.element=E(he(r.element),0,4),r.school=E(he(r.school),0,6),r.gear=V1.map((e,t)=>t2(r,t).name),r.skills=r.skills.filter(e=>m4.has(e)&&!e.endsWith("-0")),rn(r,r.school)||(r.school=2)}const y4=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],jo=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],i2=["doses","tea","balm","elixir"],pl=r=>r[i2[r.quick]],ul=r=>(1+bt(r,"heal")*.01)*(r.element===2?1.2:1);function ou(r,e){return e==="burst"?r.element===0?1.15:1:e==="spell"?(1+bt(r,"soul")*.034)*(r.school===4?1.16:1)*(r.element===1?1.16:1):e==="heavy"?(r.school===1?1.18:1)*(r.element===3?1.12:1):e==="wheel"||e==="lunge"?r.school===3?1.15:1:r.school===0&&e!=="riposte"?1.12:1}const x4=r=>r.school===4?15:18,ml=r=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][r.quick],s0=2106161,Nr=4805223,Oo=16776689,Xa=12963802;function iu(){const r=[],e=[],t=[],s=[];function o(c,l,f,h=!1){const d=r.length/3,p=h?c:c+1;for(let u=0;u<=l;u++)for(let m=0;m<p;m++){const[g,v,b,y,w=0]=f(m/c,u/l,m,u),z=new mt(y);if(r.push(g,v,b),e.push(z.r,z.g,z.b),s.push(w),u<l&&m<c){const S=d+u*p+m,M=d+u*p+(m+1)%p;t.push(S,M,S+p,M,M+p,S+p)}}}function i(c,l=0,f=9){o(f,c.length-1,(h,d,p,u)=>{const[m,g,v,b,y,w=0]=c[u];return[l+w+v*k(W*h),g+b*F(W*h),m,y]},!0)}function n(c,l,f,h,d,p,u,m=8){o(m,5,(g,v)=>{const b=C*(v-.5);return[c+h*k(g*W)*F(b),l+d*F(g*W)*F(b),f+p*k(b),u]},!0)}i([[-.344,.01,.015,.021,s0],[-.246,.008,.075,.086,Xa],[-.12,0,.108,.124,Oo],[.01,0,.127,.124,Oo],[.191,.009,.088,.075,Oo],[.322,.016,.042,.034,Xa],[.43,.014,.014,.013,s0]],0,12),i([[-.913,.096,.004,.004,s0],[-.835,.102,.043,.049,s0],[-.742,.088,.028,.031,s0],[-.621,.089,.029,.03,s0],[-.491,.059,.031,.034,s0],[-.344,.014,.036,.044,s0],[-.243,.012,.047,.049,Oo]]),i([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),n(0,.115,-.836,.044,.043,.073,Oo),n(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){n(c*.041,.117,-.859,.009,.012,.013,s0,6),i([[.156,-.02,.024,.025,Nr],[.323,-.038,.014,.013,s0],[.551,-.047,.009,.009,s0],[.597,-.044,.014,.014,Nr],[.648,-.051,.009,.009,s0],[.941,-.063,.007,.008,s0],[1.031,-.068,.001,.001,Nr,.022*c]],c*.034,5),o(7,12,(l,f)=>{const h=k(f*C),d=.065+.979*f,p=-.18-.072*k(f*C)+.149*f*f+l*(.312+.178*h-.148*f),u=.058+.041*h+.062*k(C*l)-.036*l-.089*f*f;return[c*d,u,p,l>.91?Xa:Oo,.93]});for(let l=0;l<19;l++){const f=l/18,h=H(0,(f-.56)/.44),d=.111+.88*f,p=.006+.33*h,u=.046+.022*f+.015*h,m=.272+.14*k(C*f)-.151*h*h,g=-.025+.038*F(C*f);o(3,6,(v,b)=>{const y=d+p*b+(v-.5)*u*1.58*(1-b**4),w=g+b*m-(v-.5)*p*.23,z=.059+.075*k(C*f)-.084*f*f-.049*b+.028*k(C*b)-.015*v+.009*k(4*l)*b;return[y*c,z,w,b<.25?Xa:l%3?s0:3158852,1+.34*b]})}for(let l=0;l<4;l++)o(2,4,(f,h)=>[(.016+l*.024+.051*h+(f-.5)*.054*(1-h**4))*c,.075-.042*h+.024*k(C*h),.15+h*(.335-.033*l),h<.34?Oo:s0])}const a=new e0;return a.setAttribute("position",new c0(r,3)),a.setAttribute("color",new c0(e,3)),a.setAttribute("plume",new c0(s,1)),a.setIndex(t),a.computeVertexNormals(),a}const nu=`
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
`,au=Dt+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function zn(r,e,t,s){const o=new Ct(s.map(([n,a,c])=>x(n,a,c)),!0,"centripetal");o.arcLengthDivisions=480;const i=o.getLength();return{count:r,start:t,road:o,range:i,speed:e}}const _2=[zn(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),zn(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),zn(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),zn(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),zn(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function ru(r,e){const t=_2.reduce((g,v)=>g+v.count,0),s=iu(),o={value:0},i=new hs(new Float32Array(t*3),3).setUsage(Gt);s.setAttribute("stroke",i);const n=new Pe({name:"丹顶鹤",uniforms:{...r.uniforms,stamp:o},vertexColors:!0,vertexShader:nu,fragmentShader:au,side:nt}),a=new Ps(s,n,t);a.name="群鹤 · 沿溪",a.instanceMatrix.setUsage(Gt),a.frustumCulled=!1,a.count=0,e.add(a);const c=new Eh,l=x(),f=x(),h=x(),d=x(),p=x(),u=g=>Math.atan2(-g.x,-g.z);function m(g,v){let b=0,y=1/0;o.value=g;for(const[w,{count:z,start:S,road:M,range:j,speed:T}]of _2.entries()){const A=S+g*T;for(let P=0;P<z;P++){const L=P+w*11,R=Math.ceil(P/2),V=(P%2?1:-1)*R*(2.91+.52*F(L*13))+.44*k(g*.56+L),O=R*(3.18+.96*k(1.25*L))+.43*k(g*.53+L),N=b0((A-O)/j);if(M.getPointAt(N,d),d.distanceToSquared(r.cam.position)>(r.quality===0?135:256)**2)continue;M.getTangentAt(N,l),M.getTangentAt(b0(N-.008),f),M.getTangentAt(b0(N+.008),h);const G=u(l),Y=E(Oe(u(h)-u(f))*T*T/(j*.016*10),-.58,.58),D=g*(8.88+.62*F(L*3.1))+L*2.16,U=.054+.936*q(-.64,.19,k(g*.87+L*.94)+.95*l.y);d.x+=F(G)*V,d.z-=k(G)*V,d.y+=.73*k(g*.53+L*.93)+.053*U*F(D)+.12*V*Y;const Q=d.distanceTo(v);Q<y&&(y=Q,p.copy(d));const I=q(8.6,1.46,Q);d.y+=3.6*I,d.x+=I*2.6*(P%2?1:-1),c.position.copy(d),c.rotation.set(Math.asin(l.y)+.034*F(g*.5+L*.93)+I*.26,G+.035*k(g*.94+L*.91),Y+.038*k(g*.71+L),"YXZ"),c.scale.setScalar(.858+.068*F(L*5.7)),c.updateMatrix(),a.setMatrixAt(b,c.matrix),i.setXYZ(b,D,H(U,I),L),b++}}return a.count=b,b&&(a.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0),y}return{update:m,closest:p}}function cu(r,e){const t=x(0,1,0);let s=te(72729);function o(n,a,c){return!(et(n,a,c*.39)||xe(n,a)>.16||Bt(k0,n,a)>.24||xe(n+c,a)+xe(n-c,a)+xe(n,a+c)+xe(n,a-c)>.43)}function i(n,a,c,l,f){const h=ve(n,a),d=c*.5;if(h<Ye(n,a)-.61||!o(n,a,d)||Ut(n,a)>2.3||e.blocked(n,a,h+.14,d*.41))return;const p=c*f,u=c*(.54+.37*s()),m=p*(.27+s()*.23),g=Co(n,a).lerp(t,.83).normalize(),b=new Fe().setFromUnitVectors(t,g).multiply(_(.18*s()-.09,l,.22*s()-.11)),y=s()<.62,w=c<1.72?y?"moss":"bank":s()<.43?"gneiss":"ledge",z=y?14739887:15591135;if(r.add(w,x(n,h+m-p*.5,a),b,[c,p,u],J(z,1.23+s()*.57),he(20*s()),!0),m>.43&&e.disk(n,a,ee(c,u)*.364,h-p*.74,p*1.19,m>1),!(c<1.02))for(let S=0;S<7;S++){const M=W*s(),j=d*(.54+.56*s()),T=n+F(M)*j,A=a+k(M)*j,P=ve(T,A);if(P<Ye(T,A)||!o(T,A,.13)||Ut(T,A)>1.69)continue;const L=s()<.67;r.add(L?"fern":"flower",x(T,P-.078,A),_(.14*k(M),s()*W,.13*F(M)),.69+s()*.9,J(L?14216615:16378348,.81+.42*s()),S)}}for(const[n,a,c,l,f]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=te(he(n*7941+a*1757));for(let h=0;h<l;h++){const d=h?c*(.32+1.06*s()):0,p=s()*W,u=c*(h?.14+.6*s():1);i(n+d*F(p),a+d*k(p),u,f+s()*.47-.17,.41+.41*s())}}for(const n of Lo){const a=O0(n,.883);for(let c=1;c<a.length;c++){const l=a[c],f=a[c-1];if(ce(l.x,l.z)<16||(s=te(he(17913+l.x*157.26+l.z*614.51)),s()>.482||et(l.x,l.z,.31)))continue;const h=Math.atan2(l.z-f.z,l.x-f.x)+C*.5,d=(s()>.51?-1:1)*n.width*B(.68,1.23,s()),p=1+he(5*s()),u=h+s()*1.24;for(let m=0;m<p;m++){const g=l.x+d*F(h)+(s()-.5)*.71,v=l.z+d*k(h)+(s()-.5)*.71,b=ve(g,v),y=xe(g,v);if(b<Ye(g,v)||Bt(k0,g,v)>.2||Ut(g,v)>1.12)continue;const w=.054+s()**1.7*(y>.55?.142:.48),z=w*(.37+s()*.32),S=Co(g,v),M=new Fe().setFromUnitVectors(t,S);M.multiply(_(s()*.22,u+s()*.62,s()*.13));const j=s()>.43?15721679:13618613;r.add(m%4?"bank":"moss",x(g,b-.153*z,v),M,[w,z,w*(.42+.64*s())],J(j,.88+.57*s()),c+m,!0)}}}}function us(r,e,t,s,o,i,n=0){const a=n===0?1.383:.813;return{x:r,z:e,w:t,d:s,c:F(o),s:k(o),bow:i,kind:n,spacing:a,rows:Math.floor(2*s/a)}}const w4=[us(-96.39,-4.2,7.19,5.311,-.556,1.377),us(-77.33,-4.01,5.47,3.195,.146,-.881,1),us(-58.08,-2.91,7.263,3.337,1.24,-1.392),us(-67.13,21.34,4.81,3.14,1.04,-.749,1),us(-45.84,38.19,4.29,2.13,.182,.499),us(-60.93,52.54,7.483,3.03,1.27,-1.029),us(-65.51,65.43,6.671,3.64,-.431,-1.66),us(-113.26,66.89,7.84,2.911,-.187,1.513,1),us(-29.22,-27.067,4.12,2.23,.263,.478,1),us(-16.784,-34.55,5.48,2.861,.321,.739)],k4=(r,e)=>r.bow*((e/r.w)**2-.384)+.197*k(.51*e+.84*r.z);function z4(r,e,t){const s=Math.min(1,r.w*.24),o=$(e)-r.w+s,i=$(t)-r.d+s;return s-Math.hypot(H(0,o),H(0,i))-ee(0,H(o,i))}function gn(r,e,t){if(t&&t.push(0,0,0),r<-125||r>-8||e<-42||e>78)return 0;for(const s of w4){const o=r-s.x,i=e-s.z;if($(o)>15||$(i)>15)continue;const n=o*s.c+i*s.s;if($(n)>s.w+.59)continue;const a=i*s.c-o*s.s-k4(s,n),c=z4(s,n,a);if(c<-.58)continue;const l=q(-.471,.264,c)*S4(r,e);if(t){const f=t.length-3;t[f]=l,t[f+1]=a/s.spacing+(s.rows-1)*.5,t[f+2]=s.kind}return l}return 0}function S4(r,e){return E(1-xe(r,e)*3.83)*(1-q(.449,.751,Ut(r,e)))*q(.21,.65,ve(r,e)-Ye(r,e))}function lu(r,e){const t=te(5681);function s(l,f,h,d){const p=gi(d);return(u,m,g,v,b=1,y=0,w=16777215,z=1,S=0)=>{const M=x(m,g,v).applyQuaternion(p).add(x(l,f,h)),j=p.clone().multiply(gi(y));if(r.add(u,M,j,b,J(w,z),S),["barrel","ladder","stump"].includes(u)&&g<.42){const T=Array.isArray(b)?b[1]:b*(u==="barrel"?.89:u==="ladder"?1.27:.55);e.disk(M.x,M.z,u==="stump"?.32:.285,M.y-.14,T+.12,!1)}}}const o=s(0,12,0,0);o("bucket",1.64,.028,.79,1.21,2.59,12105644),o("basket",-.89,.028,-1.64,1.23,.23),o("basket",7.48,.617,4.03,1.24,.56),o("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),o("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),o("broom",6.82,.022,3.4,1.15,_(-.59,.42,.03));const i=s(-4.23,12,9.19,-.29);i("basket",.04,.613,.294,1.89,0,15650448,1.27),i("basket",-.07,.873,.291,1.57,.34,15458221,1.28),i("pot",-.67,.03,-.74,1.15,.39,8411208);const n=Po[0],a=s(n.x,n.y,n.z,n.rot);a("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),a("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),a("axe",-4.67,.779,4.08,1.26,_(.09,1.27,-1.99),11843006),a("stool",-1.3,.14,2.42,1.14,-.61,16767656),a("hammer",-1.42,1.184,1.14,1.63,_(-.22,.25,C*.5),14209215,1.27),a("hammer",1.94,.135,4.21,1.43,_(0,.25,-.31)),a("basket",-4.18,1.141,1.23,1.41,.21),a("bucket",1.21,.14,2.41,1.26,.52,12565169),a("barrel",4.71,.14,2.08,.95,1.65,12034443),a("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),a("ladder",-2.69,.14,-1.69,1.35,1.42),a("broom",-1.94,.14,2.88,1.12,_(-.08,.24,-.18));for(let l=0;l<34;l++){const f=-4.14+t()*1.75-.566,h=3.61+t()*1.15;a("splinter",f,.018,h,.37+t()*.57,t()*W,14729367,1.32,l)}for(let l=1;l<Po.length;l++){const f=Po[l],h=s(f.x,f.y,f.z,f.rot),d=f.d*.5,p=f.w*.5,u=l%2===0?1:-1;l%3!==1&&h("barrel",(p-.71)*u,.052,d+.96,.77+t()*.32,t()*W,11707016,1.09,l),l>1&&(l%4===1||l===3)&&h("ladder",(p-.5)*u,.032,d+1.29,.99+t()*.21,-.23,11970186,1.38),h(l%3===2?"stool":"basket",(p-.72)*-u,.074,d+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&h("bucket",(p-1.29)*u,.091,d+1.26,1.14,W*t(),13812654),h("broom",1.03*u,.065,d+1,.87+t()*.14,_(-.42,.27,-.26*u),13548196),l%3===0&&h("pot",1.74*-u,.092,d+1.34,1.02,3.8*t(),12238761)}const c=s(an.x,12,an.z,0);for(let l=0;l<12;l++){const f=l*.541+t()*.14;c("root",F(f)*1.17,-.047,k(f)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],_(.09,-f,.115*(t()-.51)),14206902,1.28,l)}for(const[l,f]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const h=l>3;for(let d=0;d<(h?6:3);d++)o(d===1?"flower":"fern",l+t()*.42-.22,.018,f+t()*.39-.21,(h?.96:.36)+t()*.51,t()*W,14218145,1.18,d)}}function hu(r){let e=te(7441);const t=[[-52.7673,81.565,.923,2],[-52.2994,81.503,1.049,8],[-53.8743,81.3725,1.187,5],[-54.165,81.1961,.979,21]],s=x(0,1,0);function o(i,n,a,c,l,f=!1){const h=e()*W,d=.81+e()*.73;if(!f&&i<-51&&i>-55&&n>80&&n<83&&t.some(([b,y])=>ce(i-b,n-y)<.432))return;const p=ve(i,n),u=Ut(i,n);if(gn(i,n)>.187||p<Ye(i,n)-.042||u>.9||Bt(k0,i,n)>.23||xe(i,n)>.41||et(i,n,.47))return;const m=Co(i,n).lerp(s,c==="root"?.11:.75).normalize(),g=new Fe().setFromUnitVectors(s,m).multiply(gi(h)),v=c==="fern"?14808493:c==="flower"?16378865:15458001;r.add(c,x(i,p-(c==="root"?.032:.026)*a,n),g,a,J(v,d),l)}for(const[i,n,a,c]of t)o(i,n,a,"flower",c,!0);for(const i of Lo){const n=O0(i,1.56);for(let a=1;a<n.length;a++){const c=n[a],l=n[a-1];if(ce(c.x,c.z)<19)continue;const h=Math.atan2(c.z-l.z,c.x-l.x);for(const d of[-1,1]){if(e=te(he(c.x*29781+c.z*71137)+d*813),e()<.32)continue;const p=h+C*.5*d,u=Bt(bi,c.x,c.z)>.27||i.name==="bamboo"||i.name==="brook",m=u||e()>.51?"fern":"flower";for(let g=0;g<(m==="fern"?2:3);g++){const v=i.width*(.96+e()*.41),b=c.x+F(p)*v+e()-.5,y=c.z+k(p)*v+e()-.5;o(b,y,(m==="fern"?.71:.85)+e()*(u?1.05:.79),m,he(30*e()))}e()<.19&&o(c.x+F(p)*(i.width+.29),c.z+k(p)*(i.width+.29),.56+e()*.69,"root",a)}}}for(let i=0;i<9300;i++){e=te(7441+i*113);const n=e()*260-130,a=e()*229-134;if(ce(n,a)<23||qe(.11*n,.13*a)<-.14)continue;const c=Bt(bi,n,a)>.16,l=c||e()>.43?"fern":e()>.28?"flower":"splinter";o(n,a,.78+e()*(c?1.27:.81),l,i)}for(const[i,n,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]]){e=te(he(i*6433+n*2419));for(let c=0;c<22;c++){const l=e()*W,f=e()*2.25;o(i+F(l)*f,n+k(l)*f,a*(.84+e()*.61),c%5?"fern":"flower",c)}}}const ro=r=>he(r/8);class fu{bins=new Map;ray=new S2;local=new S2;target=x();a=x();b=x();c=x();hit=x();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),o=t.clone().invert(),i={mesh:e,local:o,world:t,bounds:s,stamp:0};for(let n=ro(s.min.x);n<=ro(s.max.x);n++)for(let a=ro(s.min.z);a<=ro(s.max.z);a++){const c=n*1024+a;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(i)}}distance(e,t,s){if(!this.bins.size)return s;const o=this.ray.set(e,t),{a:i,b:n,c:a,local:c,hit:l}=this,f=o.at(s+.21,this.target),h=ro(ee(e.x,f.x)),d=ro(H(e.x,f.x)),p=ro(ee(e.z,f.z)),u=ro(H(e.z,f.z)),m=++this.tick;for(let g=h;g<=d;g++)for(let v=p;v<=u;v++){const b=this.bins.get(g*1024+v);if(b)for(const y of b){if(y.stamp===m)continue;y.stamp=m;const{mesh:w,bounds:z}=y;if(ee(e.y,f.y)>z.max.y||H(e.y,f.y)<z.min.y||!o.intersectsBox(z))continue;c.copy(o).applyMatrix4(y.local);const S=w.index,M=w.attributes.position,j=S?.count??M.count;for(let T=0;T<j;T+=3){if(i.fromBufferAttribute(M,S?S.getX(T):T),n.fromBufferAttribute(M,S?S.getX(T+1):T+1),a.fromBufferAttribute(M,S?S.getX(T+2):T+2),!c.intersectTriangle(i,n,a,!1,l))continue;const A=l.applyMatrix4(y.world).distanceTo(e);if(!(A<.025||A>s+.18)&&(s=H(.17,A-.172),s<=.17))return .17}}}return s}}const ws=9,$r=(r,e)=>Math.floor(r/ws)*1024+Math.floor(e/ws);class n2{sight=new fu;floor=Zh;terrain=ve;water=Ye;limit=(e,t)=>$(e)<=152&&t<=110&&t>=-179;support=(e,t)=>H(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,o,i,n){const a={x:e,z:t,y:s,hw:o*.5,hd:i*.5,c:F(n),s:k(n)},c=ce(o,i)*.5;for(let l=Math.floor((e-c)/ws);l<=Math.floor((e+c)/ws);l++)for(let f=Math.floor((t-c)/ws);f<=Math.floor((t+c)/ws);f++){const h=l*1024+f;this.treads.has(h)||this.treads.set(h,[]),this.treads.get(h).push(a)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let o=s;const i=this.treads.get($r(e,t));if(i)for(const n of i){if(n.y<=o||n.y>s+.32)continue;const a=e-n.x,c=t-n.z;$(a*n.c-c*n.s)<=n.hw&&$(a*n.s+c*n.c)<=n.hd&&(o=n.y)}return o};cells=new Map;add(e){const t=ce(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/ws);s<=Math.floor((e.x+t)/ws);s++)for(let o=Math.floor((e.z-t)/ws);o<=Math.floor((e.z+t)/ws);o++){const i=s*1024+o;this.cells.has(i)||this.cells.set(i,[]),this.cells.get(i).push(e)}}box(e,t,s,o,i,n,a=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+n,hw:o*.5,hd:i*.5,c:F(a),s:k(a),round:!1,camera:c})}disk(e,t,s,o,i,n=!0){this.add({x:e,z:t,y0:o,y1:o+i,hw:s,hd:s,c:1,s:0,round:!0,camera:n})}wall(e,t,s,o,i=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,ee(e.y,t.y)-.15,e.distanceTo(t)+.04,s,o+$(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),i)}hit(e,t,s,o){const i=e-o.x,n=t-o.z;if(o.round){const p=i*i+n*n,u=o.hw+s;if(p>=u*u)return null;const m=tt(p);return{x:m>0?i/m:1,z:m>0?n/m:0,len:u-m}}const a=i*o.c-n*o.s,c=i*o.s+n*o.c;if($(a)>o.hw+s||$(c)>o.hd+s)return null;const l=a-E(a,-o.hw,o.hw),f=c-E(c,-o.hd,o.hd),h=tt(l*l+f*f);if(h>s)return null;if(h>1e-5)return{x:(l*o.c+f*o.s)/h,z:(f*o.c-l*o.s)/h,len:s-h};if(o.hw-$(a)<o.hd-$(c)){const p=a<0?-1:1;return{x:o.c*p,z:-o.s*p,len:s+o.hw-$(a)}}const d=c<0?-1:1;return{x:o.s*d,z:o.c*d,len:s+o.hd-$(c)}}blocked(e,t,s,o=.37,i=1.6,n=!1){const a=this.cells.get($r(e,t));if(a){for(const c of a)if(!(n&&!c.camera||s>=c.y1||s+i<=c.y0)&&this.hit(e,t,o,c))return!0}return!1}push(e,t=.37,s=1.65){for(let o=0;o<3;o++){const i=this.cells.get($r(e.x,e.z));if(!i)break;let n=0;for(const a of i){if(e.y+.16>=a.y1||e.y+s<=a.y0)continue;const c=this.hit(e.x,e.z,t,a);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),n++)}if(!n)break}}move(e,t,s,o=.355,i=!1){const n=H(1,Math.ceil(ce(t,s)/.134)),a=t/n,c=s/n,l=x();for(let f=0;f<n;f++){l.copy(e);let h=!1;for(let d=0;d<3;d++){if(d===1&&$(a)<1e-6||d===2&&$(c)<1e-6)continue;e.copy(l),d!==2&&(e.x+=a),d!==1&&(e.z+=c),this.push(e,o);const p=this.support(e.x,e.z),u=p-l.y;if(!this.limit(e.x,e.z)||u>.33||!i&&u<-.73)continue;const m=e.x-l.x,g=e.z-l.z,v=ce(m,g);if(!(v<1e-6||v>H(.34,.27+$(a)+$(c)))){if(u>v*.68&&!et(e.x,e.z,.36)){const b=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),y=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),w=(b*m+y*g)/(.58*v);if(w>1.11&&xe(e.x,e.z)<.71||w>1.67||u>v*2.36+.037)continue}if(!(!i&&u<-.025&&u<-.89*v&&this.support(e.x+.36*m/v,e.z+.36*g/v)<p-.724)){(!i||u>0)&&(e.y=p),h=!0;break}}}h||e.copy(l)}}cameraDistance(e,t,s){for(let o=.12;o<s;o+=.118){const i=e.x+t.x*o,n=e.z+t.z*o,a=e.y+t.y*o;if(H(this.terrain(i,n)+.18,this.water(i,n)+.117)>a||this.blocked(i,n,a-.12,.15,.27,!0)){s=H(.17,o-.16);break}}return this.sight.distance(e,t,s)}}const M4=[[-60.64,-53.26,1.365,.78],[-57.9,-52.93,.726,.269],[-53.59,-53.26,.886,.276],[-5.17,45.41,1.31,.794],[-2.44,45.62,.863,.621],[-1.43,45.478,.431,.14],[3.434,45.64,.548,.293],[5.037,45.19,1.516,1.041],[-57.42,-108.83,.827,.654],[-60.83,-109.54,.71,.31],[104.086,-128.63,.943,.41],[108.27,-128.355,.608,.387],[109.782,-128.57,.947,.759],[109.012,-134.53,.71,.321],[108.156,-145.628,.914,.487]],du=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26],...M4];function j4(r){const e=te(19392);for(const[t,s,o,i]of du){const n=5+Math.floor(e()*6);for(let a=0;a<n;a++){const c=a===0?o:o*(.13+e()**1.6*.48),l=W*e(),f=a===0?0:o*(.81+e()*1.5),h=t+F(l)*f,d=s+k(l)*f,p=Ye(h,d),u=a===0?i:c*B(-.36,.47,e());Math.abs(p-Ye(t,s))>.837||p<ve(h,d)+.13||xe(h,d)>.04||et(h,d,.51)||r(h,d,p,c,u)}}}function pu(){const r=il.slice(),e=nl.slice(),t=new Float32Array(Ie.length);function s(o,i,n,a,c){const l=Math.round((o-U0)/ct),f=Math.round((i-G0)/ct),h=Math.ceil((1.35+3.81*a)/ct),d=f*We+l,p=il[d],u=nl[d];for(let m=f-h;m<=f+h;m++)for(let g=l-h;g<=l+h;g++){const v=m*We+g;if(Math.abs(Ie[v]-n)>.956)continue;const b=U0+g*ct-o,y=G0+m*ct-i,w=p*b+u*y,M=(b*u-y*p+qe(o*.86+w*.47,i)*.17)/(.24+a*.85+H(0,w)*.22),j=w/(w<0?.32+a*1.31:.82+3.71*a),A=(1-q(.06,1.47,ce(j,M)))*E(.74+c*.87)*q(.08,.52,a);t[v]=H(t[v],A);const P=M*A*(1.91-2.78*q(-.11,.35,j));r[v]+=u*P+p*A*.28,e[v]+=p*-P+u*A*.28}}return j4(s),o=>{const i=r[o],n=e[o],a=E(ce(i,n),.31,1.59);return[i/a,n/a,t[o],a]}}const q4=1,T4="skyfall.shijing.slot.1",F4="skyfall.shijing.options.1",va=r=>r==="old"?"父亲旧剑":"照水",gl=r=>r==="blade"?"裂石":"回风",a2=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!0,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),Ki=()=>({schema:q4,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:qt.slice(0,6).map(r=>r.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),Te=(r,e)=>r.flags.includes(e),St=(r,e)=>{r.includes(e)||r.push(e)},J1=r=>["petal","bamboo","spring"].filter(e=>Te(r,e)).length,Jt=r=>110+(r.level-1)*14+bt(r,"root")*10+bt(r,"hp"),Zs=r=>92+(r.level-1)*5+bt(r,"step")*4+bt(r,"energy"),V0=r=>68+(r.level-1)*6+bt(r,"soul")*5+bt(r,"mp"),ba=r=>60+(r.level-1)*6+bt(r,"root")*4+bt(r,"poise"),ta=r=>3+Number(Te(r,"salve"))+Number(Te(r,"cup")),ya=r=>r.level>=10?1/0:58+25*r.level+3*(r.level-1)**2,r2=r=>14+(r.level-1)*2+bt(r,"force")+bt(r,"attack")+(r.weapon==="old"?r.oldRank*4:6+r.waterRank*4),A4=(r,e)=>{const t=e==="old"?r.oldRank:r.waterRank;return{copper:22+t*18,ore:1+t}},uu=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],E1=r=>he(r/3600)+" 时 "+String(he(r/60)%60).padStart(2,"0")+" 分";function Qr(r){if(!r||typeof r!="object")return!1;const e=r;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function mu(){try{return P4(localStorage.getItem(T4))}catch{return null}}function P4(r){try{if(!r)return null;const e=JSON.parse(r);if(!e||e.schema!==q4||!Qr(e.loc)||!e.updated)return null;const t=Ki();for(const o of Object.keys(t)){const i=e[o];typeof t[o]=="number"&&typeof i=="number"&&Number.isFinite(i)?Object.assign(t,{[o]:H(0,i)}):Array.isArray(t[o])&&Array.isArray(i)&&Object.assign(t,{[o]:[...new Set(i.filter(n=>typeof n=="string"&&n.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(o=>["home","floral","forest","pass","summit","cavern"].includes(o)),t.seen=t.seen.filter(o=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(o)),t.level=E(he(t.level),1,10),t.chapter=E(he(t.chapter),0,5),su(t),t.quick=E(he(t.quick),0,3),t.hp=E(t.hp,1,Jt(t)),t.mp=E(t.mp,0,V0(t)),t.doses=E(he(t.doses),0,ta(t)),t.charge=E(t.charge,0,100),t.oldRank=E(he(t.oldRank),0,3),t.waterRank=E(he(t.waterRank),0,3);const s=o=>({x:o.x,z:o.z,zone:o.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&Te(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),Qr(e.pin)&&(t.pin=s(e.pin)),Qr(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),St(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function L4(r){try{return r.updated=Date.now(),localStorage.setItem(T4,JSON.stringify(r)),!0}catch{return!1}}function gu(){const r=a2();try{const e=JSON.parse(localStorage.getItem(F4)||"{}");for(const t of Object.keys(r))typeof e[t]==typeof r[t]&&Object.assign(r,{[t]:e[t]});r.gamma=E(r.gamma,.65,1.5),r.zoom=E(r.zoom,2,6),r.view=E(r.view,40,74),r.scale=E(r.scale,.6,1.5),[0,30,45,60,90,120].includes(r.fps)||(r.fps=0),r.bloom=E(r.bloom,0,2),r.vignette=E(r.vignette),r.foliage=E(r.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(r.weather)||(r.weather="auto"),r.quality=E(Math.round(r.quality),0,3),r.deadzone=E(r.deadzone,.04,.34),["hybrid","hold","toggle"].includes(r.sprint)||(r.sprint="hybrid"),r.sensitivity=E(r.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])r[t]=E(r[t])}catch{}return r}function C4(r){try{localStorage.setItem(F4,JSON.stringify(r))}catch{}}const $e=(r,e,t,s,o,i=2.31,n=0,a="surface")=>({id:r,name:e,kind:t,x:s,z:o,range:i,yaw:n,zone:a}),f0=[$e("father","林铁匠","person",10.98,-6,2.94,.18),$e("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),$e("seller","阿芷","person",-7.3,-4.57,2.59,2.37),$e("hunter","顾山","person",-93.9,-87.2,2.88,4.57),$e("guide","白衣客","person",-1.7,-99.3,3.12,2.53),$e("well","古井","well",0,0,3.72),$e("home","枫下","circle",3.26,5.36,2.31,.08),$e("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),$e("forest","听竹亭","circle",53.43,34.42,2.4,.12),$e("pass","山门","circle",6.11,-86.12,2.4,.14),$e("summit","望云台","circle",-90.2,-105.96,2.4,.39),$e("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),$e("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),$e("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),$e("bamboo","竹节里的浊痕","seal",45.98,60.21,2.42,.16),$e("spring","潭边的浊痕","seal",-46.45,-26.01,2.61,-.32),$e("bridgeBox","桥下旧匣","chest",-43.5,22.23,2.38,.271),$e("walkBox","栈道木箱","chest",54.12,-82.29,2.26,-.528),$e("peakBox","石台上的旧匣","chest",-27.25,-122.7,2.33,3.02),$e("cliffBox","峡谷木箱","chest",138.14,-126.49,2.45,-1.52),$e("valleyBox","临崖药箱","chest",6.56,79.67,2.59,.11),$e("brookBox","樵夫的木箱","chest",69.16,-6.81,2.44,-1.89),$e("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),$e("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),$e("anvil","铁砧","forge",11.41,-6.99,2.27,.17),$e("gate","界碑","monument",118.14,-168.32,2.62,2.31),$e("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),$e("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),$e("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[r,[e,t]]of[[-7.7,9.22],[-24.62,11],[-58.77,35.22],[-77.97,53.46],[-101.4,61.5],[30.92,8.49],[54.04,23.5],[44.36,51.31],[53.88,72.76],[29.59,90.5],[-46.54,-37.99],[-26.02,-19.35],[6.89,-41.99],[-6.51,-57.5],[-97.99,-63.26]].entries())f0.push($e("herb"+r,"青心草","herb",e,t,2.01,r*1.5));for(const[r,[e,t]]of[[-19.4,7.45],[-46.1,-27.4],[-70.54,38.39],[32.89,3.98],[57.61,13.15],[-3.02,-29.02],[-7.57,-64.5],[-70.07,-123.16],[26.5,-84.33],[72.92,-127.75],[134.04,-138.48],[-47.72,78.97],[-3.38,-6.35],[2.24,-42.29]].entries())f0.push($e("ore"+r,"赤铜矿","ore",e,t,2.18,.12*r,r>=12?"under":"surface"));const vu=f0.filter(r=>r.zone==="surface"&&["herb","ore","seal","chest"].includes(r.kind));function D4(r,e){let t=4;for(const s of vu){const o=s.x-r,i=s.z-e;t=ee(t,o*o+i*i)}return Math.sqrt(t)}const at=Object.fromEntries(f0.map(r=>[r.id,r])),Ir=f0.filter(r=>r.kind==="circle"),bu=f0.filter(r=>r.kind==="seal"),u0=(r,e,t,s,o,i=9,n="surface")=>({id:r,name:e,kind:t,x:s,z:o,range:i,zone:n}),zr=[u0("petal","失心樵夫","shade",-78.25,50.67,7),u0("spring","失心渔夫","shade",-48,-29.32,7.3),u0("bamboo","失心猎户","shade",47.44,56.18,7.1),u0("hill","山匪","duelist",-5.44,-61.15,8),u0("brook","山匪","duelist",66,-6.21,7.8),u0("wild","失心猎户","shade",-98.91,-68.22,7.3),u0("upper","浊影剑客","duelist",76.39,-134.58,7.3),u0("step","山匪","duelist",-27.87,-124.41,7.6),u0("cliff","浊影剑客","duelist",136.5,-130,7.5),u0("valley","失心樵夫","shade",-19.13,86.9,8.4),u0("lake","失心渔夫","shade",-46.27,70.39,7.9),u0("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),u0("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),u0("boss","黑衣人","boss",1.44,-104.9,12.5)],er=Object.fromEntries(zr.map(r=>[r.id,r])),yu=f0.filter(r=>r.kind==="herb"),X2=f0.filter(r=>r.kind==="chest");function Ca(r,e){return e.id==="father"?r.chapter<4:e.id==="guide"||e.id==="memory"?r.chapter>=4:e.kind==="seal"?!Te(r,e.id):e.kind==="blade"?!Te(r,"riverSword"):e.kind==="herb"||e.kind==="ore"?!r.opened.includes(e.id):!0}const R4={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function Yr(r,e){let t=1/0,s;for(const o of e){const i=Re(r.loc,o)+(r.loc.zone===o.zone?0:1e3);i<t&&(t=i,s=o)}return s}function Ys(r,e=r.target){let t=e==="main"?uu[r.chapter]:R4[e],s="",o="",i=null,n=!1;if(e==="main")switch(r.chapter){case 0:o="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",i=at.father;break;case 1:{const a=bu.filter(l=>!Te(r,l.id)),c=Yr(r,a);o="平息浊痕  "+J1(r)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",i=c||at.father,c||(o="将残卷交还养父");break}case 2:o="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",i=at.father;break;case 3:o="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",i=er.boss;break;case 4:o="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",i=at.guide;break;default:o="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",i=Te(r,"ember")?null:at.memory,n=!0}else if(e==="herbs"){n=Te(r,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const a=Te(r,"needHerbs")&&r.herbs<3;o=n?"药葫芦已扩充":a?"采青心草  "+r.herbs+" / 3":"拜访姜婆婆",i=n?null:a&&Yr(r,yu.filter(c=>Ca(r,c)))||at.aunt}else if(e==="letter")n=Te(r,"letterDone"),o=n?"家书已送达":Te(r,"answer")?"将回信带给阿芷":Te(r,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",i=n?null:Te(r,"letter")&&!Te(r,"answer")?at.hunter:at.seller;else if(e==="spring")n=Te(r,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",o=n?"已取得照水":r.loc.zone==="surface"?"沿古井下到暗河":r.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",i=n?null:r.loc.zone==="surface"?at.well:r.cleared.includes("watcher")?at.blade:er.watcher;else if(e==="vista"){const a=Ze.filter(c=>!r.seen.includes(c.id));n=!a.length,o="踏访石井村  "+(13-a.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",i=Yr(r,a.map(c=>({...c,zone:"surface"})))||null}return{goal:o,label:t,text:s,dest:i,done:n}}function tr(r){const e=r.pin||Ys(r).dest;return!e||e.zone===r.loc.zone?e:r.loc.zone==="under"?at.rope:at.well}function xu(r,e,t){const s=O0(wr.find(M=>M.name==="gorge"),.596),o=[],i=te(480177),n=(M,j)=>B(M,j,i()),a=te(2308710),c=[],l=x(),f=x(),h=x(),d=x(),p=x(),u=x(),m=x(),g=x();function v(M,j,T){if(et(M,j,T*.54+.27)||Bt(k0,M,j)>.036)return!1;for(let A=0;A<8;A++){const P=A*C*.25;if(xe(M+T*.58*k(P),j+T*.58*F(P))>.207)return!1}return xe(M,j)<.087}function b(M,j,T,A,P,L,R,V,O,N){const{x:G,y:Y,z:D}=j,U=Math.atan2(-T,-A)+n(-.297,.297),Q=M==="moss"||M==="bank",I=J(Q?14869693:14279150,n(1.016,1.458));if(!Q){const ne=te(he(G*3848+D*71+Y*973)),re=x(G+T*R*.114,Y+L*.017,D+A*R*.114);r.add(ne()>.63?"moss":"bank",re,_(V,U+C*(ne()<.5?1:0),O*.644),[P*1.083,L*1.093,R*1.087],J(13095878,1.051+ne()*.341),he(ne()*27),!0)}const K=r.add(M,j,_(V,U,O),[P,L,R],I,he(i()*61),!0);if(!K||(L>1.17&&R>.69&&v(G,D,P)&&e.box(G,D,Y-L*.44,P*.61,R*.691,L*.866,U,!1),!N))return;const Z=K.model.parts[0].lods[0],X=Z.getAttribute("position"),se=Z.index,oe=Z.userData.surface??se.count;let ie=0,ae=0;for(let ne=0;ne<72&&ae<6;ne++){const re=he(i()*oe/3)*3;if(l.fromBufferAttribute(X,se.getX(re)).applyMatrix4(K.m),f.fromBufferAttribute(X,se.getX(re+1)).applyMatrix4(K.m),h.fromBufferAttribute(X,se.getX(re+2)).applyMatrix4(K.m),d.subVectors(f,l).cross(p.subVectors(h,l)).normalize(),!(d.y<.451)&&(u.copy(l).add(f).add(h).multiplyScalar(1/3),!(u.y<D0(u.x,u.z)+.077||u.y<Ye(u.x,u.z)+.61)&&!(u.y<Y-.19*L||(u.x-G)*T+(u.z-D)*A>R*.12))){if(L>2.16&&ae<4&&u.y>Ye(u.x,u.z)+1.47&&(u.x-G)*T+(u.z-D)*A<-.071*R&&c.every(le=>le.distanceToSquared(u)>1.34)&&a()>.44){const le=1.13+a()*1.897,me=u.clone().addScaledVector(d,-.048);c.push(me),r.seedlings.push([me.x,me.y,me.z,13,le*(.578+.538*a()),le,Math.atan2(-T,-A)+.38*(a()-.5),.734+.461*a()])}!ie&&!Q&&L>4.8&&d.y>.696&&u.y<11&&i()<.094&&o.every(le=>u.distanceToSquared(le)>26)?(o.push(u.clone()),t.ledges.push([u.x,u.y-.174,u.z,n(2.14,4.41)]),ie++):(r.add("fern",u.clone().addScaledVector(d,-.076),i()*W,n(.88,2.67),J(13035412,n(.867,1.571)),ne),ae++)}}}const y=(M,j,T,A,P)=>{let L=0;for(;L<P;L+=.437){const R=M.x+j*L,V=M.z+T*L;if(V<46.5||R<-46.99)return!1;if(D0(R,V)<A)continue;let O=L-.437,N=L;for(let G=0;G<6;G++){const Y=.5*(O+N);D0(M.x+j*Y,M.z+T*Y)<A?O=Y:N=Y}return m.set(M.x+j*N,A,M.z+T*N),N>3.9}return!1};for(let M=0;M<4;M++)for(let j=2+M;j<s.length-1;){const T=s[j],A=s[j-1],P=s[j+1];if(T.x<-44.61)break;const L=Math.atan2(P.z-A.z,P.x-A.x),R=k(L),V=-F(L),O=T.y;j+=M===0?6+he(5*i()):M===1?4+he(5*i()):2+he(i()*4);const N=O+[n(8.2,14.1),n(2.4,6.98),n(16.5,22.83),n(.13,1.92)][M];if(!y(T,R,V,N,21))continue;const G=M===0?n(5.24,12.76):M===3?n(1.35,5.15):n(3.51,8.2),Y=M===3?n(1.48,3.34):G*n(.412,.683),D=M===0?ee(G*1.619,n(11.4,16.4)):M===1?ee(G*1.55,n(6.46,11.64)):M===2?ee(G*1.69,n(4.93,8.67)):n(1.03,4.56),U=M===3?n(-.49,.283):n(-.267,.073),Q=Y*(M===0?n(.024,.135):M===3?n(-.453,-.116):n(-.16,.108));if(g.copy(m).addScaledVector(p.set(R,0,V),Q),g.z<47.02||!v(g.x,g.z,G))continue;const I=M===3?i()<.477?"bank":"moss":M===0&&i()<.214||i()<.36?"granite":i()<.592?"gneiss":"ledge";b(I,g,R,V,G,D,Y,U,n(-.318,.318),M!==0||i()<.71)}for(const M of[1,-1])for(let j=0;j<21;j++){const T=M<0,A=j%3,P=T?-34:1,L=T?48.34+he(j/3)*1.972:47.61+he(j/3)*2.219,R=-10.846+A*7.854+n(-1.3,1.63);if(!y(x(P,0,L),M,0,R,22.51))continue;const V=n(3.53,7.131),O=n(5.21,9.16);!T&&!v(m.x,m.z,V)||b(i()>.51?"gneiss":"granite",m,M,0,V,O,V*.597,-.14,n(-.479,.431),!0)}for(let M=0;M<169;M++){const j=n(-44,18.2),T=n(49.1,75.6),A=D0(j,T);if(A<2.41||j<4.2&&T<61||!v(j,T,4.131)||Ut(j,T)<.969||ce(j+15.3,T-73.69)<4.93)continue;const P=Co(j,T),L=n(1.641,5.326),R=n(.82,3.95),V=Math.atan2(-P.x,-P.z);b(i()<.47?"moss":"bank",m.set(j,A-.207*R,T),k(V),F(V),L,R,L*.668,-.366,n(-.48,.48),!0)}const w=f0.filter(M=>M.zone==="surface");function z(M,j,T,A,P){if(xe(M.x,M.z)>.101||et(M.x,M.z,.69*A+.46)||Bt(k0,M.x,M.z)>.051)return!1;for(const L of w){const R=L.x-M.x,V=L.z-M.z;if($(j*R+T*V)<P*.697+.926&&$(T*R-j*V)<A*.647+1.02)return!1}for(let L=-1;L<=1;L++){const R=M.x+T*.49*A*L,V=M.z-j*.49*A*L;if(xe(R-j*P*.586,V-T*P*.586)>.294||xe(R+j*P*.596,V+T*P*.596)>.296)return!1}return!0}for(const[M,j]of Lo.entries()){const T=O0(j,.808);for(const A of[-1,1])for(let P=0;P<3;P++){const L=te(781076+733*M+A*193+P*5419),R=P===0?1.48:P===1?2.68:3.29;for(let V=1;V<T.length-1;){const O=T[V],N=T[V-1],G=T[V+1],Y=Math.atan2(G.z-N.z,G.x-N.x),D=A*k(Y),U=-A*F(Y),Q=be=>D0(O.x+D*be,O.z+U*be),I=R*(.786+L()*.78);V+=Math.max(1,Math.round(I/.808));const K=I*(1.136+L()*.53),Z=j.width+.724+P*1.22,X=Q(Z+1.37)-O.y;if(X<1.786+P*3.17||Q(Z+1.76)<Q(Z)+1.364)continue;const se=ee(1.48+P*.531,K*(.498+.243*L())),oe=j.width+.392+se*.569,ie=H(oe,Z+L()*.671),ae=O.x+D*ie,ne=O.z+U*ie,re=ee(K*(1.024+.552*L()),X*(.526+.422*L())),le=H(O.y+re*.139,Q(ie)-.294*re);if(re<.83||le<Ye(ae,ne)-.34||!z(m.set(ae,le,ne),D,U,K,se))continue;const me=P&&L()>.368?L()>.48?"gneiss":"granite":L()>.47?"moss":"bank",ye=-.283+L()*.243;b(me,m,D,U,K,re,se,ye,(L()-.5)*.464,!0)}}}for(const[M,j]of Lo.entries()){const T=te(84301+97*M),A=O0(j,.671);for(const P of[-1,1])for(let L=1;L<A.length-1;){const R=A[L],V=A[L-1],O=A[L+1],N=Math.atan2(O.z-V.z,O.x-V.x),G=P*k(N),Y=-P*F(N);L+=1+he(3.26*T());const D=j.width+.908+T()*.363,U=R.x+G*D,Q=R.z+Y*D,I=D0(U,Q)-R.y,K=D0(U+G*1.15,Q+Y*1.15)-R.y;if(I<.742||K<3.34)continue;const Z=1.543+T()*1.146,X=1.246+T()*.396,se=ee(4.18,H(1.561,I*1.642+.59*T())),oe=-.22-T()*.136;if(z(m.set(U,R.y+.296*se,Q),G,Y,Z,X*.711)&&!(xe(U-G*.73*X,Q-Y*.73*X)>.885)){b(T()<.673?"bank":"moss",m,G,Y,Z,se,X,oe,(T()-.5)*.593,!0);for(let ie=0;ie<6;ie++){const ae=T()-.5,ne=(T()-.5)*.493,re=R.x+G*(j.width+.524+ne)+Y*ae*Z,le=R.z+Y*(j.width+.524+ne)-G*ae*Z,me=D0(re,le);if(!(xe(re,le)>.43||w.some(ye=>ce(ye.x-re,ye.z-le)<.936)))if(ie<2)r.add("fern",m.set(re,me-.076,le),T()*W,.437+T()*.867,J(13493382,.81+T()*.74),ie);else{const ye=.333+T()*.591;r.add("bank",m.set(re,me-.113*ye,le),_(-.518,N+T()*.66,T()-.5),[ye,ye*.721,ye*.767],J(13423562,1.28+T()*.37),ie,!0)}}}}}const S=te(178169);for(const M of[-1,1]){for(let j=0;j<7;j++){const T=-128.69-1.146*j,P=107-1.038*k((T+128)*.342)+M*(6.134+S()*.839),L=M<0?1.46:-1.46;for(let R=0;R<3;R++){const V=2.61+S()*2.434,O=4.83+S()*4.628,N=42.2-6.14*R+(S()-.52)*2.373,G=V*(.58+.29*S()),Y=m.set(P+M*R*1.248,N-.51*O,T);if(D0(Y.x+M*G*.31,T)>N-1.04)continue;const D=R===0&&j%2===1?"moss":S()<.44?"ledge":"granite";b(D,Y,-k(L),-F(L),V,O,G,-.188,(S()-.5)*.61,!0)}}for(let j=0;j<6;j++){const T=-128.21-S()*.382,A=107+M*(4.96+.991*(j%3)),P=2.278+S()*1.281,L=4.548+S()*3.11,R=j<3?41.44+S()*2.47:37.36+S()*2.87;b(j<3?j===1?"moss":"bank":"gneiss",m.set(A,R-.484*L,T),M*.279,-.961,P,L,P*.779,-.136,(S()-.5)*.34,!0)}}for(const M of[-1,1]){const j=te(53671+M);for(let T=0;T<8;T++){const A=M*(7.211+T*.926+j()*.367),P=46.54+j()*.84,L=D0(A,46)+j()*.681-.335,R=2.826+j()*1.487,V=R*(1.837+.44*j()),O=R*(.696+j()*.217);b(T%3===0?"bank":T%3===1?"moss":"gneiss",m.set(A,L-V*.487,P),M*.237,-.972,R,V,O,-.269+j()*.337,(j()-.5)*.424,!0)}}}function wu(r,e,t){const s=r.terrain(),o=64,i=[];function n(l){const f=[],h=(d,p)=>p*(o+1)+d;for(let d=0;d<o;d+=l)for(let p=0;p<o;p+=l){const u=p===0||d===0||p+l===o||d+l===o,m=h(p,d),g=h(p,d+l),v=h(p+l,d+l),b=h(p+l,d);if(!u){f.push(m,g,b,g,v,b);continue}const y=h(p+l/2,d+l/2),w=(z,S,M)=>{const j=M?l:1;for(let T=0;T<j;T++)f.push(z+(S-z)*T/j,z+(S-z)*(T+1)/j,y)};w(m,g,p===0),w(g,v,d+l===o),w(v,b,p+l===o),w(b,m,d===0)}return new Il(f,1)}const a=n(2),c=n(4);for(let l=0;l<We-1;l+=o)for(let f=0;f<We-1;f+=o){const h=new e0,d=[],p=[],u=[],m=[],g=[],v=[],b=[];for(let y=0;y<=o;y++)for(let w=0;w<=o;w++){const z=(y+l)*We+w+f,S=U0+(w+f)*ct,M=G0+(y+l)*ct,j=ut[z];u.push(S,j,M);const T=Co(S,M);g.push(T.x,T.y,T.z);let A=0;for(const V of[2,6,14,30])z<We*V||z>=ut.length-We*V||(A+=E(((ut[z-V]+ut[z+V]+ut[z-We*V]+ut[z+We*V])*.25-j)/(V*.55)));let P=H(.31,1-A*.32);const L=1+At(.08*S,.08*M)*.27;P*=L,m.push(P,P,P);const R=q(16,48,S)*q(58,2,M)*q(-80,-12,M);if(v.push(Mo[z],$i[z],bi[z],E(k0[z]+R*.92)),t.vertex(z,d),gn(S,M,p),p.push(E(j-Ie[z],-9,9)),w&&y&&ce(S-.25,M-.25)>1.22){const V=w+(o+1)*y,O=V-o-2;b.push(O,V-1,O+1,O+1,V-1,V)}}h.setAttribute("position",Je(u,3)),h.setAttribute("normal",Je(g,3)),h.setAttribute("color",Je(m,3)),h.setAttribute("mask",Je(v,4)),h.setIndex(b),h.setAttribute("beds",Je(d,4)),h.setAttribute("furrow",Je(p,4)),to(h,s,e).name="Land · "+l+","+f,h.computeBoundingSphere(),b.length===o*o*6&&i.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(l,f=!1)=>{const h=f?1/0:[37,54,72,103][r.quality];for(const d of i){const p=d.at.distanceTo(l),u=p<h?d.full:p<h*1.87?a:c;d.geo.index!==u&&d.geo.setIndex(u)}}}const ku=r=>Array.from({length:r},(e,t)=>t);function zu(r,e){const t=te(r),o=new zd(1,e).getAttribute("position"),i=new Vo,n=1.3+t()*.82,a=t()*100,c=t()*.35-.18;for(let d=0;d<o.count;d++){const p=o.getX(d),u=o.getY(d),m=o.getZ(d),g=At((p*2.2+u)*n+a,m*3.31-.61*u),v=1/tt(H(.11,1-(.35+.12*Su(r))*(1-H($(p),$(u),$(m))))),b=(.97+g*.21)*v,y=p*b+c*u,w=u*b+.055*qe(p*6,m*6),z=m*b,S=.63+.41*q(-.64,.05,w)+g*.19;i.vertex(y,w,z,p,u,16777215,S),i.idx.push(d)}const l=i.geometry(),f=l.getAttribute("normal"),h=l.getAttribute("position");for(let d=0;d<h.count;d++){const p=x(h.getX(d),h.getY(d),h.getZ(d)).normalize(),u=x(f.getX(d),f.getY(d),f.getZ(d)).lerp(p,.57).normalize();f.setXYZ(d,u.x,u.y,u.z)}return l}const Su=r=>qe(r*1.734,r*.735)*.5+.5;function Mu(r,e,t,s){let o=te(1542424557),i=te(72635);const n=(v,b)=>B(v,b,o()),a={tips:[],ledges:[],outcrops:[]},c=te(810),l=new Qh(92),f=v=>new mt(1.01,1.055,1.185).multiplyScalar(v),h=(v,b,y,w,z,S,M,j,T,A=0)=>{s.add(v,x(b,y,w),_((i()-.5)*.17,z,A),[S,M,j],f(T))},d=(v,b,y,w,z,S,M,j=!1)=>{const P=n(-.4,.4)*z,L=n(-.36,.36)*S,R=o()*W,V=J(o()>.4?16774631:14739962,n(.74,1.18)),O=o(),N=ku(25).map(()=>n(.82,1.2)),G=l.get(v,b).shape(o()>.42?"cliff":"crag"),Y=G.start,D=n(.43,.79),U=n(2,15),Q=O*.5-.25,I=U*3.92,K=E(.48+.58*qe(I,.18),.12,.94),Z=q(.12,.41,O)*q(.14,.54,K),X=ve(v,b),se=w+ee(1.91,z*.22);for(let ne=0;ne<35;ne++){const re=ne/35,le=k(re*17+R)*.037+qe(U,re*6.6)*.071,me=q(.69,.83,F((re+R)*31.5))*.056,ye=B(1.16,D,q(.03,.96,re))+le+.013*k(re*47)+me;for(let be=0;be<=25;be++){const ge=R+be*W/25,ue=k(ge),De=F(ge),Le=At(ue*3.7+U+re*.86,De*3.7-re*1.35),Se=k(5*ge+2.4*Q*re)-.51*F(ge*3+3.1*Le),ze=E(.89+.111*qe(ue*1.7+U,De*1.4-O)+Q*ue*.25,.66,.97),Me=q(ze,1.024,re),Ve=B(.984,K,Me),ke=1/tt(1-.58*(1-H(ue*ue,De*De))),je=ye*N[be%25]*ke+.21*Le+.091*Se,Xe=H(.037,je*Ve),Ot=(.025*Le+.008*qe(re*7.2,be%25))*(w-y),so=E(Le*.19+.46+ue*Q+.22*k(ge-O*6.18)),He=B(Ot,(so-.74)*ee(5,z*.61),q(.86,1,re)),Ls=B(y,se,re)+He,oo=q(.08,.82,re)*q(1.011,.8,re),M0=v+ue*Xe*z+P*re+oo*z*.122*k(re*6+R),j0=b+De*Xe*S+L*re+oo*S*.21*F(re*6+R),io=(.66+.37*q(.05,.57,re))*(.874+.32*Le+.12*Se);if(G.vertex(M0,Ls,j0,be/25,re,V,io),be>0&&ne>0){const de=Y+ne*26+be,ds=de-25-2;G.quad(ds,ds+1,de,de-1)}if(be<25&&Ls>X+7&&z>2.48&&Xe>.095&&ne>35*.41&&(ne===34&&Z>.3&&c()<.17||ne<34&&c()<.026)){const de=(.73+c()**1.8*2.2)*E(z*.24,.54,1.42);a.ledges.push([M0-ue*de*.031,Ls-de*.08,j0-De*de*.031,de])}}}const oe=G.start-25-1,ie=ee(13,4+Math.ceil(z*.94));for(let ne=1;ne<ie;ne++){const re=ne/ie;for(let le=0;le<=25;le++){const me=(oe+le)*3,ye=B(G.p[me],v+P,re),be=B(G.p[me+2],b+L,re),ge=qe(ye*1.78,be*2.53),ue=At(ye*.68,be*.68),De=q(.04,.54,re+.093*ue),Le=q(.12,.55,$(ue+.17*ge)),Se=ue*.796+ge*.19+.164*Le-.173,ze=B(G.p[me+1],se,De)+Se*k(C*re)*ee(1,z*.41),Me=G.vertex(ye,ze,be,le/25,1,V,.751+.212*Le+.276*ue);if(le){const Ve=Me-25-2;G.quad(Ve,Ve+1,Me,Me-1)}}}const ae=G.vertex(v+P,se,b+L,.5,1,V,.768);for(let ne=ae-25-1;ne<ae-1;ne++)G.idx.push(ne,ne+1,ae);if(o()>.16||j){const ne=E(z*n(.4,.78),2.6,8);Z>.12&&a.tips.push([v+P,se-.21,b+L,ne*(.44+.71*Z)])}if(z>2.4&&w>y+17){const ne=ve(v,b),re=w-ne,le=Math.atan2(-v,-b-14)+(i()-.5)*.55,me=z>5.7?4:2;if(re>8)for(let ye=0;ye<me;ye++){const be=.09+.76*(ye+i()*.72)/me,ge=(re*be+ne-y)/(w-y),ue=le+(ye%2?.49:-.53)+(i()-.5)*.47,De=B(1.09,D*.88,ge),Le=De*(.36+i()*.26),Se=v+P*ge+z*Le*k(ue),ze=b+L*ge+S*Le*F(ue),Me=z*De*(1.27+i()*.49),Ve=ee(Me*1.81,re*(.26+.28*i())),ke=ne+be*re-.29*Ve;if((Se+56)**2+(ze+53)**2<70||xe(Se,ze)>.028||et(Se,ze,H(1,Me*.35)))continue;const je=i()>.54?"ledge":i()>.46?"granite":"gneiss";h(je,Se,ke,ze,ue,Me,Ve,S*De,1.18+i()*.44,(i()-.5)*.23)}}j&&t.disk(v,b,ee(z,S)*.79,y,w-y,!0)},p=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[v,b,y,w,z]of p){const S=5+he(o()*4);for(let M=0;M<S;M++){const j=o()*W,T=M===0?0:n(.45,1.18),A=v+w*k(j)*T,P=b+z*F(j)*T,L=M===0?.76:n(.21,.59);xe(A,P)>.1||et(A,P,w*L+2)||[0,1,2,3,4,5,6,7].some(R=>xe(A+F(R*C/4)*w*L,P+k(R*C/4)*z*L)>.17)||d(A,P,ve(A,P)-21,M?B(y,ve(A,P),n(.16,.47)):y,w*L,z*L,!0,!0)}}l.finish(r,e,"Granite needles");function u(v,b,y,w,z,S,M=0,j=!0){const T=he(o()*4),A=J([13949150,15658468,14475750,13684943,15921895][he(o()*5)],n(.89,1.33)),P=_(n(-.22,.22),o()*W,n(-.19,.19));if(M===2){const L=i()>.44?"ledge":i()>.47?"granite":"gneiss",R=y<-103&&v>64?v>100?-C*.5:C*.5:0,V=_((i()-.5)*.094,R+(i()-.5)*1.1,(i()-.5)*.143),O=H(1,ee(4,Math.ceil(z/w*.566))),N=2.24*w,G=S*1.96;for(let Y=0;Y<O;Y++){const D=z*2/O,U=b-z+(Y+.5)*D;s.add(Y%2?"ledge":L,x(v,U,y),V,[N*(.86+i()*.25),D*1.15,G],f(1.25),0,!0)}}else{const L=M?"moss":"bank",R=T+he(i()*5);s.add(L,x(v,b,y),P,[2.07*w,2.09*z,S*2.13],A.multiplyScalar(1.33),R,!0)}if(j&&z>.46&&w>.32&&b+z>ve(v,y)+.31&&t.disk(v,y,ee(w,S)*.84,b-z,z*1.9,z>1.1),z>1.9){const L=x(0,z*.61,0).applyQuaternion(P).add(x(v,b,y));et(L.x,L.z,1.3)||a.outcrops.push([L.x,L.y,L.z])}}const m=v=>{o=te(179233+Math.imul(31991,v)),i=te(617+Math.imul(38567,v))};for(let v=0;v<6400;v++){m(v);const b=n(-147,149),y=n(-172,106),w=ve(b,y),z=Ut(b,y),S=Bt(bi,b,y);if(ce(b,y)<31||xe(b,y)>.05||et(b,y,2)||z>1.95||S<.32&&z<.5&&At(b*.071,y*.071)<.19&&o()>.059)continue;const M=(z>.8?.58:.18)+o()**2*(z>.75?2.15:.85);xe(b+M,y)+xe(b-M,y)+xe(b,y+M)+xe(b,y-M)>.14||$(w-Ye(b,y))<1.9&&S>.88&&o()>.52||u(b,w-.21*M,y,M,M*n(.49,1.37),M*n(.77,1.22),o()>.24?0:1)}for(let v=0;v<12800;v++){m(8e3+v);const b=n(-80,103),y=n(-86,77),w=ve(b,y),z=w-Ye(b,y);if(z<-1.4||z>1.3||xe(b,y)>.01||et(b,y,1))continue;const S=.1+o()**2*1.17;xe(b+S,y)+xe(b-S,y)+xe(b,y+S)+xe(b,y-S)>.22||u(b,w-.09*S,y,S,S*n(.39,.96),S*n(.68,1.35),o()<.28?1:0)}m(22e3);for(const[v,b]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const y=v===-56?7:v===0?-13:v===-61?40:13,w=v===-56?32:v===0?20:v===-61?16:29;for(const z of[-1,1])for(let S=0;S<29;S++){const M=w*(.2+o()*.91),j=n(.87,3.86),T=v+z*((v===-56?6.37:v===0?7.1:4.7)+o()*6.7+j),A=b+o()*3;et(T,A,j+1.8)||u(T,y+M*.41,A,j,M*.66,j*n(.73,1.3),2)}}u(-86,ve(-86,43)-.274,43,3.8,2.4,3.1,1),u(-88,ve(-88,46)-.081,46,1.4,1.15,1.45,0),u(-83,ve(-83,44)-.157,44,1.6,1.16,1.34,0);for(const v of[-1,1])for(let b=0;b<34;b++){const y=n(-137,-103),w=n(1.15,3.96),z=(v===1?132:78)-v*(w*.62+n(.44,5.1));let S=ve(v===1?133.5:77,y)-n(.52,5.67);$(y+123.5)<w+2.3?S=ee(S,33-w*.74):S+=n(-1.47,3.33),v===-1&&y>-124&&(S=ee(S,35.9-w*.55)),!(S<16.3||xe(z,y)>.025)&&u(z,9+(S-9)*.37,y,w,(S-9)*.63,w*n(.82,1.51),2,!1)}for(const[v,b,y,w,z]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const S=y-w;h("strata",v,y-S*.41-1,b-3.21,0,1.58*z,.36*S,4.4,1.19,.016);for(const M of[-1,1])for(let j=0;j<4;j++){const T=S*(.26+i()*.215),A=v+M*z*(.816+i()*.24),P=b-.73+i()*.73;h(j===0?"gneiss":j%2?"ledge":"granite",A,w+S*j*.202-T*.143,P,-M*.46,z*(.64+i()*.36),T,.58*z,1.25+i()*.18,.12*M)}}m(23102);const g=Xl.find(v=>v.name==="board").path;for(let v=21;v<g.length-10;v+=4){const b=g[v],y=g[v+1],w=Math.atan2(b.z-y.z,y.x-b.x),z=k(w),S=F(w),M=4.42+o()*1.33,j=b.x-z*M,T=b.z-S*M,A=b.y+4.75+o()*6.33,P=13.13+o()*8.16,L=3.22+o()*3.22;h(v%3?"ledge":"granite",j,A-P,T,w,L,P,3.27+o()*1.13,1.34+o()*.54,(o()-.5)*.19),o()<.51&&a.ledges.push([j+z,A-.48,T+S,3.54+o()*2.17]);const R=M-1.13,V=b.y+2.91+o()*4.1,O=o()-.5;if(v%3){h("moss",b.x-R*z,V-2.7,b.z-R*S,w+.21*O,3.63,2.75,2.35,1.52,.19*O);for(let N=0;N<4;N++){const G=R-1+.4*o();s.add("fern",x(b.x-G*z+S*(o()-.5)*1.74,V-.36+o()*.41,b.z-G*S-z*(o()-.5)*1.76),o()*W,.71+o(),f(1.26),N)}}}m(24125),h("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let v=0;v<=8;v++){const b=-63.3+v*1.87,y=-51.12+o()*.78,w=29.67+o()*.98,z=2.41+o()*1.42,S=4.23+o()*5.21;h(v%2?"granite":"ledge",b,w-S,y,(o()-.5)*.28,z,S,3.94,1.33+o()*.46,.11*(o()-.5))}for(const[v,b,y,w,z,S]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])h("gneiss",v,y-S,b,.14,w,S,z,1.61,.046),w>4.46&&a.ledges.push([v,y-.65,b+.22,2.3+o()*2.16]);return m(26600),j4((v,b,y,w,z)=>{const S=.71*w;u(v,y+z-S*.84,b,w,S,w*(.68+.66*o()),o()<.56?1:0,z>.32);const M=ve(v,b),j=y+z-S;if(j>M+.234){const T=j-M+.62*w,A=H(w*1.33,ee(1.69,T*.69)),P=te(he(3137*v+7891*b));s.add("bank",x(v,M-.226*w,b),_(.067*(P()-.5),P()*C,.134*(P()-.5)),[A,T,A*.888],J(11780799,1.163),he(P()*22))}}),xu(s,t,a),a}const z0=13013584,Z0=4276286,V4=10266286,E4=[];function ju(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const o of E4.splice(0)){if(o.y<6)continue;const i=Math.floor(o.x+160),n=Math.floor(o.z+188);for(let a=Math.max(0,n-8);a<=Math.min(319,n+8);a++)for(let c=Math.max(0,i-8);c<=Math.min(319,i+8);c++){const l=(a*320+c)*2,f=(c-159.5-o.x)**2+(a-187.5-o.z)**2;f>=t[l+1]||(f<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=f,o.toArray(e,l*4)):(t[l+1]=f,o.toArray(e,(l+1)*4)))}}const s=new Aa(e,320*2,320,$l,Uh);return s.needsUpdate=!0,s}function yi(r,e,t,s,o=1,i=!1){const n=r.frame(e,t,s,0,5),a=o,c=n.point(0,0,0),l=n.point(0,.731*a,0);E4.push(new Et(c.x,c.y,c.z,o));const f=n.shape("lamp");n.patch("lamp",i?16040311:12264728,28,12,(d,p,u)=>{const m=W*(d-.5),g=(.144+.124*Math.pow(H(0,k(p*C)),.73))*(1-.016*F(14*m))*a;u.set(k(m)*g,(p-.5)*.681*a,F(m)*g)},1,1,(d,p)=>(.53+.52*k(p*C))*(.973-.053*F(14*d*W))),f.fasten(l,a,0);for(const d of[-1,1])n.cyl(0,d*.355*a,0,.154*a,.086*a,"lamp",5251864,16),n.cyl(0,d*.403*a,0,.135*a,.024*a,"lamp",2955542,16);f.fasten(l,a,1);for(const d of[-1,1])for(const p of[.316,.38])n.cyl(0,d*p*a,0,.158*a,.012*a,"lamp",z0,16,.158*a,!1);n.ball(0,-.501*a,0,.041*a,.043*a,.041*a,"lamp",z0,8),n.cyl(0,-.558*a,0,.035*a,.032*a,"lamp",z0,9),f.fasten(l,a,2),n.cyl(0,.565*a,0,.009*a,.332*a,"lamp",10576692,6);const h=i?11887910:10297105;for(const d of[-1,1]){const p=d*a;n.tube([x(0,-.4*a,0),x(.046*p,-.447*a,0),x(-.032*p,-.502*a,0),x(0,-.555*a,0)],.009*a,"lamp",h,5)}n.cyl(0,-.686*a,0,.041*a,.23*a,"lamp",h,9,.025*a);for(let d=0;d<13;d++){const p=d*W/13,u=F(p)*a,m=k(p)*a,g=.8+.034*k(d*12.66+c.x);n.tube([x(.023*u,-.56*a,.023*m),x(.033*u,-.641*a,.033*m),x(.054*u,-g*a,.054*m)],[.008*a,.009*a,.004*a],"lamp",J(h,.62+.61*$(k(d*4.29))),3)}f.fasten(l,a,3)}function xi(r,e,t,s,o=.35,i=.74,n=!1){const a=r.frame(e,t,s),c=13938566;a.loft([[0,0],[.01,o*.86],[i*.42,o],[i*.68,o*.98],[i,o*.9],[i,o*.83],[n?.083:i-.014,o*.8],[n?.083:i-.014,.001]],"wood",c,16,(l,f,h)=>h>=6?.44:1);for(const l of[.12,.78,.9])a.cyl(0,l*i,0,o*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",Z0,16);if(a.ring(0,i,0,o*.87,o*.87,.018,"timber",c,16,4),i>.45)for(let l=0;l<14;l++){const f=W*l/14,h=(d,p)=>x(F(f)*o*d,p*i,k(f)*o*d);a.tube([h(.88,.02),h(1.012,.5),h(.91,.987)],.004,"dark",8680293,3)}}function pi(r,e,t,s,o=1,i=!1){const n=r.frame(e,t,s),a=[[0,.17],[.021,.184],[.038,.176],[.07,.211],[.175,.262],[.27,.286],[.338,.295],[.393,.289],[.438,.268],[.474,.23],[.497,.193],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]],c=i?7749673:5519658;n.loft(a.map(([l,f])=>[l*o,f*o]),"ceramic",c,18,(l,f,h)=>h>15?.16:(.847+.095*k(3*f))*(h>3?1:.63));for(const[l,f]of[[.031,.186],[.318,.296],[.353,.296],[.43,.277],[.448,.264],[.58,.156]])n.ring(0,o*l,0,f*o,f*o,.006*o,"ceramic",l<.35?3153175:9528138,18,4);if(i){n.loft([[.479*o,.221*o],[.569*o,.166*o],[.617*o,.163*o],[.634*o,.103*o],[.638*o,.001]],"linen",9643290,22,(l,f,h)=>{const d=1+(.051-.01*h)*F(f*9);return l.x*=d,l.z*=d,h===0&&(l.y+=.038*o*F(f*3)),.92+.079*F(f*9)});for(const l of[0,1])n.ring(0,(.547+l*.016)*o,0,.19*o,.19*o,.012*o,"fiber",12949860,16,4);n.tube([x(0,.56*o,.18*o),x(.035*o,.51*o,.212*o),x(-.011*o,.4*o,.304*o)],.013*o,"fiber",12161886,4)}}function vn(r,e,t,s,o=.78,i=.65,n=.67){r.box(e,t+i/2,s,o,i,n,"wood",13153686);for(const a of[-1,1]){for(const c of[-1,1])r.box(e+a*(o*.5-.048),t+i/2,s+c*n*.5,.1,i+.04,.054,"timber");r.box(e,t+.08,s+a*n*.5,o,.103,.046,"timber",14273976),r.box(e,t+i-.08,s+a*n*.5,o,.11,.048,"timber",15326142),r.box(e+a*o/2,t+i*.54,s,.046,i*.97,n*.17,"timber")}}function _r(r,e,t,s,o,i,n,a=!0){const c=r.frame(e,s,t,n);for(const l of[-1,1]){for(const f of[-1,1])c.rod(x(l*o/2,-.13,f*.44),x(l*o/2,i+.17,-f*.055),.049,.039,"wood");c.cyl(l*o/2,i-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(x(-o/2-.22,i,0),x(o/2+.22,i,0),.043,.045,"wood"),a)for(let l=0;l<3;l++){const f=o*.246,h=(l-1)*o*.3,d=[1.03,.836,1.21][l],p=c.frame(h,i,0,0,5),u=[12367006,5729656,9389872][l];for(const m of[-1,1]){const g=d*(m<0?.712:1);p.patch("awning",u,22,18,(v,b,y)=>{const w=ee(1,b*12)*C*.5,z=v*9.55+l*1.53,S=k(2*z);y.set((v-.5)*f+.035*b*b*k(z*.24),.057*F(w)-g*H(0,b-.063)+.019*b*k(v*8),m*(.057*k(w)+.024*b*b+.024*S*k(w))+.071*b*k(z*.59))},f,d,(v,b)=>{const y=$(v-.5)>.453||b>.97?.717:b>.86&&b<.945?1.597:1;return(.759+.112*F(v*19)+.124*(1-b))*y}),p.shape("awning").drape(23,g)}for(const m of[-1,1])c.box(h+m*f*.34,i+.058,.012,.029,.127,.047,"aged",13806973,_(-.32,0,.119*m))}}function B1(r,e,t,s,o,i,n){const a=te(Math.round(e*1e3+t*100));r.cyl(e,t+.026,s,o,.053,"wood",11897692,22);const c=r.frame(e,t,s);for(let h=0;h<5;h++){const d=o+h*.005;c.ring(0,.049+.016*h,0,d,d,.011,"fiber",J(12818795,.923+.246*a()),26,4)}for(let h=0;h<26;h++){const d=h*W/26;c.rod(x(o*F(d),.029,o*k(d)),x((o+.03)*F(d),.119,(o+.03)*k(d)),.005,.007,"wood",13937778,4,!1)}const l=n===7310134?1:n===15649925?2:0,f=l===1?4:3;for(let h=0;h<f;h++){const d=o*(.868-.203*h),p=2*C*d,u=Math.max(5,Math.round(p/(l===1?.119:.106))),m=a()*W,g=(v,b,y=!1)=>{const w=F(v)*b,z=k(v)*b,S=.099+i*.918*h/(f-1)+a()*.012,M=.907+.22*a(),j=l===1,T=c.frame(w,S,z,_(a()*.49-.23,j?1.5-v+a()*.73:a()*W,a()*.47-.233));T.ball(0,0,0,.051*M,.047*M,(j?.068:.052)*M,"produce",J(n,.725+a()*.514),y?6:10),!l&&!y?(T.cyl(0,.052*M,0,.0034,.024,"wood",9792060,4),a()>.63&&T.ball(.018,.051*M,0,.032,.003,.013,"plain",6517048,5,_(0,.11,-.39))):l===2&&!y&&T.cyl(0,.047*M,0,.008,.024,"fiber",8812391,6,.004)};for(let v=0;v<u;v++)g(v*W/u+m,d);for(let v=d-.096;v>.045;v-=.099){const b=Math.ceil(v*W/.109);for(let y=0;y<b;y++)g(y*W/b,v,h<f-1)}g(0,0,h<f-1)}}function qu(r,e,t,s=.026,o=7,i=12820592){const n=t.clone().sub(e),a=n.length(),c=r.frame(e.x,e.y,e.z,new Fe().setFromUnitVectors(x(0,1,0),n.normalize()));c.cyl(0,a*.5,0,s*.85,a,"fiber",i,6);const l=H(4,Math.ceil(o*a*7));for(let f=0;f<2;f++){const h=[];for(let d=0;d<=l;d++){const p=d/l*o*a*W+f*C;h.push(x(k(p)*s*.67,d/l*a,F(p)*s*.67))}c.tube(h,s*.49,"fiber",J(i,1.03+.13*f),4)}}function sr(r,e,t,s,o=5){const i=te(Math.floor(382*e+12*t));for(let n=0;n<o;n++)for(let a=0;a<o-n;a++){const c=e+(a+n*.5-o*.5)*.196,l=t+.12+n*.171,f=s+.31+i()*.14;r.rod(x(c,l,s-.52),x(c,l,f),.095,.096,"bark",12556921,8),r.rod(x(c,l,f),x(c,l,f+.005),.079,.077,"wood",16768941,8)}}function Tu(r,e,t,s,o){const i=r.frame(e,t,s,_(.09,0,o));i.cyl(0,1.012,0,.022,.245,"dark",15520942,8),i.cyl(0,1.14,0,.027,.03,"bronze",z0,8),i.box(0,.887,0,.164,.043,.044,"bronze",z0),i.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const vl=13939318,It=11766105,Fs=5655353,xt=9598288,bl=9540501,h0=5862257,B4=3818569,or=9103586,Ce="patina";function K0(r,e,t,s,o=It,i=48){r.ring(0,e,0,t,t,s,Ce,o,i,5)}function wi(r,e,t,s,o,i=vl){r.ball(e,t,s,o,o*.871,o,Ce,i,6)}function E0(r,e,t,s,o,i,n=36){r.cyl(0,s,0,e,t,o,i,n)}function xa(r,e,t,s,o,i=Ce){r.patch(i,o,4,6,(n,a,c)=>{const l=n-.5,f=k(C*a);c.set(e*l*(.038+f)**.598*(1.137-.42*a),s*(f*(1-.57*$(l))+.25*a),t*a)},e,t,(n,a)=>.364+.65*a+.23*k(n*C))}function ir(r,e,t,s,o=1){const i=r.frame(0,e,0,_(o<0?C:0,0,0));for(let n=0;n<s;n++){const a=i.frame(0,0,0,n*W/s);xa(a.frame(0,0,t*.849,_(-.623,0,0)),t*5.937/s,t*.43,.116*t,n%2?h0:xt);const c=a.frame(0,0,0,C/s);xa(c.frame(0,.026*t,t*.857,_(-.818,0,0)),t*5.341/s,t*.58,.088*t,Fs),wi(a,0,.14*t,t*1.097,t*.046)}K0(i,.052*t,t*.944,.042*t)}function U4(r,e,t,s=It){const o=(i,n)=>x(i*e,n*e,0);r.tube([o(-.52,-.49),o(-.52,.443),o(.368,.443),o(.368,-.258),o(-.23,-.258),o(-.23,.194),o(.123,.194),o(.123,-.047)],t,Ce,s,4)}function nr(r,e,t=!1){const s=r.frame(0,0,0,_(C/2,0,0));E0(s,.523*e,.179*e,0,Ce,h0,12),E0(s,.451*e,.2*e,.006,Ce,Fs,24),K0(s,.116*e,.457*e,.034*e),K0(s,.115*e,.289*e,.018*e);for(let o=0;o<8;o++){const i=s.frame(0,.116*e,0,C*.25*o);xa(i.frame(0,0,.123*e),e*.144,.29*e,.058*e,o%2?xt:vl),wi(i,0,0,.479*e,e*.041)}E0(s,.108*e,.057*e,.137*e,t?"light":Ce,t?or:vl,8),K0(s,.144*e,.116*e,.022*e)}function yl(r,e,t){const s=r.frame(0,-e,0);s.cyl(0,e*.52,0,.011,e,Ce,Fs,5);const o=te(Math.floor(e*141));for(let i=0;i<4;i++){const n=.226*t+.097*i;if(n>e-.03)break;s.cyl(0,n,0,.021,.03,Ce,i%2?It:h0,5)}s.loft([[-t*.34,t*.141],[-.091*t,.164*t],[-.117*t,.185*t],[-.013*t,.143*t],[.063*t,.125*t],[.135*t,.091*t],[.155*t,.001]],Ce,xt,9,(i,n,a)=>(a===2&&(i.y+=.048*t*k(n*3)),a<2?.25:.656+.427*o())),K0(s,-.017*t,.143*t,.014*t,It,12),s.cyl(0,-.162*t,0,.017*t,.178*t,Ce,xt,5),wi(s,0,-.259*t,0,.042*t),s.box(0,-.391*t,.011*t,.097*t,.201*t,.016*t,Ce,h0,_(.134,0,.041))}function Fu(r,e,t,s,o){const i=o?9671567:11314580;r.loft([[-.473,.717],[.427,.66],[.509,.62],[.525,.562],[.651,.564],[.771,.484],[.789,.41],[.79,0]],"slab",i,8,(c,l,f)=>.32+.093*f+.083*F(5*l));for(const[c,l]of[[.545,.562],[.72,.512],[.83,.444]])K0(r,c,l,.019,xt,14);const n=Math.ceil((e-.681)/.831),a=(e-1.178)/n;for(let c=0;c<n;c++){const l=.406-c*.012,f=.798+c*a;r.frame(0,f,0,c*.177).loft([[0,l*.936],[.039,l],[a*.51,l*.973],[a-.041,l*.984],[a,l*.923]],"granite",J(bl,.964+.151*k(c*1.85)),12,(d,p,u)=>(d.x*=1+.012*k(5*p-.386*u),.63+.24*k(u*.786)+.11*k(4*p+.581*c)))}ir(r,.821,.409,13);for(const c of[1.021,e-.987]){E0(r,.425,.211,c,Ce,h0,16);for(const l of[-1,1])K0(r,c+l*.109,.431,.025,It,18);for(let l=0;l<15;l++){const f=r.frame(0,c,0,l*W/15);f.box(0,0,.419,.097,.097,.019,Ce,l%2?It:xt,_(0,0,.785)),f.box(0,0,.429,.047,.047,.011,Ce,B4,_(0,0,.785))}}ir(r,e-.398,.43,13,-1),r.loft([[e-.508,.394],[e-.415,.479],[e-.321,.52],[e-.196,.586],[e-.168,.527],[e-.09,.611],[e+.039,.617]],"slab",i,8);for(const c of[0,C]){const l=r.frame(0,0,0,c);l.box(0,e*.51,.372,.161,e-2.211,.041,Ce,Fs);for(const f of[-.076,.076])l.box(f,e*.51,.407,.012,e-2.249,.021,Ce,xt);for(let f=0;f<5;f++){const h=1.412+f*(e-2.75)/4;l.box(0,h,.408,.031,.149,.016,Ce,It),l.box(0,h,.427,.062,.062,.023,Ce,h0,_(0,0,.785))}nr(l.frame(0,.94,.424),.297,o)}if(s){const c=-t*.49,l=e-1;yi(r,c,l,.422,.704,!0),r.beam(x(0,e-.48,.14),x(c*1.32,e-.48,.516),.113,.104,"aged",13214846),r.beam(x(0,e-.784,.24),x(c,e-.524,.414),.062,.054,Ce,xt),wi(r,c*1.32,e-.485,.527,.081)}}function Au(r,e,t,s,o){const i=o<-36,n=o===-38.56,a=t*.5;for(const c of[-1,1]){const l=c*a,f=r.point(l,0,0);e.disk(f.x,o,.525,f.y-.4,s+.47,!0);const h=r.frame(l,0,0);Fu(h,s,c,!n,i);for(const d of[-1,1]){const p=r.frame(c*(a-.14),s-.25,.179*d);p.beam(x(0,-.507,0),x(-c*.631,.05,0),.206,.132,"slab",bl),p.tube([x(0,-.446,0),x(-c*.163,-.33,0),x(-c*.428,-.16,0),x(-c*.866,-.127,0),x(-c*1.062,.032,0)],.039,Ce,It,6),p.box(-c*.813,.024,0,.62,.172,.217,"slab",11250843)}r.box(l,s+.293,0,1.919,.289,1.061,"slab",bl),r.box(l,s+.472,0,1.856,.072,1.082,Ce,xt),n||nr(r.frame(l,s+.181,.501),.544,i)}r.box(0,s+.021,0,t+1.796,.431,.812,"slab",10395018),r.box(0,s+.302,0,t+2.021,.187,.89,"granite",12040106),r.box(0,s+.49,0,t+2.321,.174,.996,"slab",9673881),r.box(0,s+.588,0,t+2.429,.034,1.042,Ce,xt);for(const c of[-1,1]){const l=r.frame(0,s,0,c<0?C:0);l.box(0,.048,.411,t-.617,.32,.042,Ce,h0);for(const d of[-.123,.203])l.box(0,d,.439,t-.618,.023,.021,Ce,xt);for(let d=-15;d<=15;d++){const p=(t-.879)/30,u=p*d;$(u)<.476||U4(l.frame(u,.058,.439,_(0,0,d%2===0?C:0)),p*.811,.0129,d%3?xt:It)}for(const d of[-1,1])l.box(d*.461,.062,.469,.164,.596,.127,Ce,xt),l.box(d*.461,.062,.542,.11,.348,.028,Ce,Fs),wi(l,d*.461,.059,.55,.038);l.box(0,.043,.482,.993,.744,.169,"granite",7498066,_(0,0,C*.014)),nr(l.frame(0,.047,.603),1.019,i);const f=d=>s-.271-.289*(1-(d/(a-.623))**2),h=Array.from({length:27},(d,p)=>{const u=(a-.623)*(p/13-1);return x(u,f(u)-s,.196)});l.tube(h,.017,Ce,Fs,5);for(let d=-4;d<=4;d++){const p=(a-.682)*d/4;if(n&&(d===2||d===-3))continue;const u=f(p)-s,m=.099+.14*F(d*.81)**2+.078*(d%2);yl(l.frame(p,u,.191),m,.453+(d%3===0?.17:0))}}}function Ei(r,e,t,s,o,i,n,a=Ce){const c=t*.5,l=s*.5,f=Math.ceil((i-o)*10),h=[[-c+.029,-l],[c-.031,-l],[c,-l*.685],[c,l*.692],[c-.028,l],[.079*c,l*1.06],[-c+.028,l],[-c,l*.761],[-c,-l*.66],[-c+.029,-l]],d=r.shape(a),p=(u,m)=>{const[g,v]=h[m],b=e+g;return x(k(u)*b,v,F(u)*b)};for(let u=0;u<=f;u++){const m=B(o,i,u/f);for(let g=0;g<h.length;g++){const v=p(m,g),b=(.742+.175*k(g*.94)+.114*F(5*m))*(u===0||u===f?.672:1),y=r.push(d,v.x,v.y,v.z,m*e,g*.103,n,b);if(u&&g){const w=y-h.length;d.quad(w-1,y-1,y,w)}}}for(const u of[o,i])for(let m=1;m<h.length;m++){const g=x(e*k(u),0,e*F(u)),v=p(u,m-1),b=p(u,m);r.panel(v,b,g,g.clone().lerp(v,1e-4),a,n,t,s,.477)}}function Pu(r){const e=te(420),t=r.frame(0,1.501,-2.387,_(C/2-.06,.048,.014));for(let i=0;i<24;i++){const n=(i+.029)*W/24,a=n+W/24-.007;if(i<4||i>19||i===5||i===14)continue;const c=i===6||i===15?.068:0,l=2.748+c,f=t.frame(0,-.047+e()*.088,0,_(0,c*.15,c));Ei(f,l,.536,.459,n,a,J(8550754,1.14+e()*.384),"slab"),Ei(f.frame(0,.236,0),l,.331,.034,n+.008,a-.008,i%3?h0:xt);const h=f.frame(0,.248,0,(n+a)*.5);for(const p of[-1,1]){const u=f.frame(0,.212,0);Ei(u,l+p*.217,.063,.079,n,a,p===1?xt:It),wi(h,p*.252,.016,l,.043)}const d=h.frame(0,.033,l);d.box(0,0,0,.223,.044,.223,Ce,xt,.785),d.box(0,.032,0,.176,.032,.176,Ce,Fs,.785),d.box(0,.054,0,.13,.028,.121,Ce,i%3?It:or,.785),d.box(0,.081,0,.052,.029,.052,i%3?Ce:"bright",i%3?Fs:or,.785);for(const p of[-1,1]){const u=d.frame(.192*p,.028,0,_(C/2,0,p<0?C:0));U4(u,.146,.013)}}for(let i=0;i<14;i++){const n=(i+3)*C/10+.093;if(i===11)continue;const a=2.281+.044*F(i*7.34);Ei(t.frame(0,-.146,0),a,.163,.15,n,n+.307,h0),Ei(t.frame(0,-.057,0),a-.052,.052,.048,n+.003,n+.304,i%4?5947839:13626593,"light")}for(const i of[-1,1])for(let n=0;n<5;n++){const a=i*(1.61+.23*n),c=1.37+Math.sqrt(2.8**2-a*a);yl(r.frame(a,c,-2.166+.014*n),.39+.34*n,1-.15*(n%2))}const s=r.frame(0,3.262,-2.17);s.cyl(0,.246,0,.019,1.33,Ce,Fs,6);const o=s.frame(0,-.171,0,_(C/2,0,0));for(const i of[.375,.633,.721])K0(o,0,i,.019,i>.65?It:h0,43);nr(s.frame(0,-.176,0),.653,!0);for(let i=0;i<8;i++){const n=o.frame(0,0,0,i*W/8);n.box(0,0,.581,.083,.037,.082,Ce,xt,.785),wi(n,0,0,.731,.037),xa(n.frame(0,0,.384),.072,.218,.033,It)}yl(s.frame(0,-.888,0),.278,.863)}function Lu(r){E0(r,2.42,.301,-.119,"granite",6844273,32),E0(r,2.311,.064,.039,"slab",8752520,32);for(let e=0;e<24;e++){const t=W*(e+.02)/24,s=r.frame(0,.046,0,0);Ei(s,1.771,1.083,.088,t,t+.254,J(e%3?8095359:7436930,.813+.18*k(7*t)),"slab");const o=r.frame(0,.089,0,t+.123);xa(o.frame(0,0,1.402),.222,.542,.013,xt),o.box(0,.012,2.026,.072,.017,.072,Ce,h0,.785);for(const i of[-1,1])o.box(.128*i,.012,2.148,.183,.014,.033,Ce,xt,.021*i),o.box(.128*i,.012,2.097,.168,.014,.021,Ce,It,.021*i)}for(const e of[.923,1.17,1.248,1.314,2.209,2.276,2.427])K0(r,.083,e,e<2?.021:.014,e<2?h0:It,72);r.ring(0,.092,0,1.205,1.205,.01,"light",or,76,5),E0(r,1.195,.094,.037,"slab",6648953)}function Cu(r,e){const t=r.frame(0,.064,-50.96);Lu(t),Pu(t);for(const o of[-1,1])for(let i=0;i<5;i++){const n=o*(2.218+i*.853),a=-52.879+.183*i**1.51,c=r.frame(n,e.floor(n,a)-.14,a,_(.091+.077*i,.72*i,.048*o*i)),l=1.032+1.872*k(i*.74+.169)**2;if(c.loft([[-.631,.713],[.317,.548],[l*.65,.487],[l,.498],[l+.153,.449],[l+.197,.07]],"karst",8948105,7,(f,h,d)=>(f.y+=.121*k(h*3.141),.53+.106*d)),c.cyl(0,l-.172,0,.489,.098,Ce,h0,7),K0(c,l-.184,.484,.018,It,8),i===2||i===0){const f=c.frame(0,l+.116,0);E0(f,.312,.198,.131,Ce,xt,8),ir(f,.017,.294,10),f.ball(0,.262,0,.162,.147,.162,"fire",5751514,12),K0(f,.318,.263,.019)}e.disk(n,a,.51,c.at.y-.35,l+.661,!0)}const s=r.frame(-.12,e.floor(-.12,-51.12),-51.12,.32);E0(s,.779,.223,.18,"slab",10790807,10),E0(s,.731,.053,.301,Ce,h0,10),E0(s,.576,.174,.386,"granite",6383457,12),E0(s,.425,.112,.485,Ce,Fs,12),ir(s,.319,.49,14),K0(s,.544,.41,.027,It),E0(s,.377,.025,.544,Ce,B4,16),s.box(0,.568,0,.144,.011,.053,"plain",1054486),e.disk(-.12,-51.12,.651,.051,.537,!1);for(let o=0;o<16;o++){const i=s.frame(0,.554,0,W*o/16);i.box(0,0,.328,.042,.027,.041,Ce,xt,.785),i.box(0,0,.253,.014,.023,.093,Ce,h0)}}const Sr=9;class Du{camera=new La;target;level=new Vt;projection=new Ft;uniforms;samples=new Float32Array;normal=x(0,1,0);look=x();plane=new Sd;clip=new Et;corner=new Et;constructor(e){this.target=new rs(4,4,{type:e,depthBuffer:!0,generateMipmaps:!0,minFilter:Md,magFilter:Ro}),this.uniforms={uMirrorMap:{value:this.target.texture},uMirrorLevel:{value:this.level},uMirrorVP:{value:this.projection}}}survey(){const e=[];for(let t=1;t<We;t+=4)for(let s=1;s<We;s+=4){const o=t*We+s;Ie[o]>ut[o]+.018&&e.push(U0+s*ct,Ie[o],G0+t*ct)}this.samples=new Float32Array(e)}resize(e,t,s){const o=s<2?0:ee(s===3?.641:.472,(s===3?1360:864)/H(e,t));this.target.setSize(H(4,Math.round(e*o)),H(4,Math.round(t*o)))}reach(e){const{x:t,y:s,z:o}=e.position,i=this.samples,n=e.matrixWorldInverse.elements,a=e.projectionMatrix.elements;let c=2704,l=0;for(let u=0;u<i.length;u+=3){const m=i[u]-t,g=i[u+1]-s,v=i[u+2]-o,b=m*m+g*g+v*v;if(b>c||g>=.09)continue;const y=-(n[2]*m+n[6]*g+n[10]*v);if(!(y<-.8)&&!($(n[0]*m+n[4]*g+n[8]*v)>(y+1.4)/a[0]+1.13)&&!($(n[1]*m+n[5]*g+n[9]*v)>(y+1.4)/a[5]+.68)){if(b>121){let w=!1;for(let z=1;z<8;z++){const S=z*.125;if(ve(t+S*m,o+S*v)>s+S*g+1.18){w=!0;break}}if(w)continue}c=b,l=i[u+1]}}const f=(1-q(31,52,tt(c)))*q(.02,.24,s-l);if(!f)return!1;let h=0,d=0;const p=c+28;for(let u=0;u<i.length;u+=3){const m=i[u]-t,g=i[u+1]-s,v=i[u+2]-o;if($(i[u+1]-l)>1.9)continue;const b=H(0,p-m*m-g*g-v*v);h+=i[u+1]*b*b,d+=b*b}return this.level.set(ee(s-.027,h/d),f),!0}draw(e){const{gl:t,cam:s}=e,o=this.camera;if(this.level.y=0,e.quality<2||e.uniforms.uCave.value||!e.water.visible||!this.reach(s))return;const i=this.level.x;o.position.copy(s.position),o.position.y=2*i-s.position.y,o.up.setFromMatrixColumn(s.matrixWorld,1).reflect(this.normal).negate(),o.lookAt(s.getWorldDirection(this.look).reflect(this.normal).add(o.position)),o.aspect=s.aspect,o.near=s.near,o.far=s.far,o.fov=s.fov,o.zoom=s.zoom/1.19,o.updateMatrixWorld(),o.updateProjectionMatrix();const n=this.plane.set(this.normal,-i+.032).applyMatrix4(o.matrixWorldInverse),a=n.normal,c=this.clip.set(a.x,a.y,a.z,n.constant),l=o.projectionMatrix.elements,f=this.corner.set(Math.sign(c.x)/l[0],Math.sign(c.y)/l[5],-1,(1+l[10])/l[14]),h=c.dot(f);if(h<.001){this.level.y=0;return}c.multiplyScalar(2/h),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),this.projection.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),t.setRenderTarget(this.target),t.clear(),o.layers.set(0),t.render(e.root,o),o.layers.set(Sr),t.render(e.water,o),t.render(e.effects,o)}}const es=(r,e,t=0,s=1)=>({...Ks[r],reach:e,drift:t,spray:s}),c2=[{...es(0,3.48,-.42,.73),bottom:30.47,w:12.62,z:-52.69},{...es(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...es(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...es(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...es(1,4.12,-.33),w:14.73,z:45.81},{...es(1,2.97,1.28,.21),w:1.86,z:45.91,x:6.26},{...es(1,3.11,-.76,.28),w:2.31,z:45.87,x:-6.05},{...es(2,3.81,.95),z:-108.67,w:11.3},{...es(2,2.84,-1.26,.27),z:-108.72,w:2.43,x:-66},{...es(3,4.76,-.47),z:-128.17,w:8.37},{...es(3,3.68,1.02,.62),x:110.08,w:2.87}],l2=[1,4,7,9].map(r=>{const e=c2[r];return new rt(e.x+e.drift,e.z+e.reach,e.bottom)}),Ru=`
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
}`,Vu=Dt+fs+`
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
 float gather=(1.-smoothstep(.07,.232,y))*(1.-smoothstep(.38,.478,band));
 alpha=mix(alpha,max(alpha,.768*edge*supply),gather*(1.-uLayer*.5));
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
`;function Eu(r){for(let e=0;e<3;e++){const t=new Vo,s=[];for(const[a,c]of c2.entries()){const{x:l,z:f,top:h,bottom:d,w:p,drift:u,reach:m,spray:g}=c;if(e>1&&g<.5)continue;const v=Math.max(17,Math.ceil(p*5.6)),b=Math.ceil(18+(h-d)*1.03),y=Math.sqrt((h-d)*2/9.81),w=(1.02+e*.048)/y;for(let z=0;z<=b;z++)for(let S=0;S<=v;S++){const M=S/v,j=z/b,T=j*j,A=a+e*11.13,P=(M-.5)*p,L=qe(P*.65,a*.83),R=qe(P*.91+1.8*e,a+.72),V=B(h+.034,d-.88,T)+qe(P*.73,5)*.086-.064*e,O=P*(1-.084*k(j*3.14)+T*.241+e*.043),N=l+O+j*u+(.71*L+.103*k(j*13+M*6))*j,G=(L*.51+.183*R)*(.41+.59*E(j*4.12)),Y=f+G+j*m*(.921+e*.112+.312*L+.215*R)+.133*k(P*5.4+j*5)*j,D=t.vertex(N,V,Y,M,j);let U=1;for(const[Q,I,K,Z]of M4){if(Math.abs(I-f)>1.48)continue;const X=Math.abs(l+P-Q),se=E(Z/K*1.46),oe=1-q(.31*K,.876*K,X);U*=1-oe*se*(.954-.814*q(.07,.91,j))}s.push(A,p,w,(.58+.42*g)*U),S&&z&&t.quad(D-v-2,D-v-1,D,D-1)}}const o=t.geometry();o.setAttribute("channel",Je(s,4));const i=new Pe({uniforms:{...r.uniforms,uLayer:{value:e}},vertexShader:Ru,fragmentShader:Vu,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0}),n=to(o,i,r.water,0);n.layers.enable(Sr),n.name="飞瀑 · "+e,n.renderOrder=1+e}Bu(r)}function Bu(r){const e=new Vo,t=[],s=[],o=te(7046);for(const c of c2){const l=Math.ceil(c.w*c.spray*49),f=c.top-c.bottom;for(let h=0;h<l;h++){const d=h%4===0,p=o(),u=W*o(),m=o(),g=(.37+o()*.97)*(.61+E(f/21)*.58),v=F(u)*g*2.78,b=k(u)*g*2+2.03,y=1.74+g*(d?3.76:5.53),w=c.x+c.drift+(o()-.5)*c.w*.913,z=c.z+c.reach*(.87+.38*o())+o()*1.51,S=e.start,M=(d?.093+.103*o():.39+.42*o())*(f<10?.24:.81);for(const[j,T]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(w,c.bottom-.091,z,j,T),t.push(d?1.12+m*1.67:.026+.069*m,p,M,d?1:0),s.push(v,y,b);e.quad(S,S+1,S+2,S+3)}}const i=e.geometry();i.setAttribute("params",Je(t,4)),i.setAttribute("velocity",Je(s,3));const n=new Pe({uniforms:r.uniforms,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0,vertexShader:`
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
   }`}),a=to(i,n,r.effects,0);a.layers.enable(Sr),a.name="水雾 · 回落",a.renderOrder=3,a.frustumCulled=!1}const G4=`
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
`,Uu=`
${Kl}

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
`,Gu=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,Ou=Kl+G4+`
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
`,Wu=`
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
}`,Hu=`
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
}`;function Nu(r){const e=r.r,t=te(320781),s=31552,o=new Float32Array(s*4);for(let v=0;v<o.length;v++)o[v]=t();const i=new As(2,2),n=x(),a=x(),c=x(),l=new hs(o,4);function f(v){const b=v===1,y=v===2,w=new nn;w.setAttribute("position",i.attributes.position),w.setAttribute("scatter",l),w.setIndex(i.index);const z={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(b)},tick:{value:0},velocity:{value:n},leader:{value:a},viewportHeight:{value:1},tint:{value:x()}},S=new Pe({vertexShader:y?Ou:Uu,fragmentShader:Gu,uniforms:z,depthWrite:!1,transparent:!0}),M=new vt(w,S);return M.name=b?"飞雪":y?"雨珠":"山雨",M.visible=!1,M.frustumCulled=!1,M.renderOrder=233+v,e.effects.add(M),(j,T,A)=>{if(M.visible=j>1e-4,!M.visible)return;w.instanceCount=y?[1172,2856,4932][T]:b?[8768,14532,18192][T]:[15016,24904,s][T],z.intensity.value=j,z.tick.value=A,z.viewportHeight.value=e.sceneTarget.height;const P=z.tint.value;b?P.set(1.18,1.34,1.51):P.set(.73,.929,1.155),P.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const h=f(0),d=f(1),p=f(2),u={hand:{value:new Ft},time:{value:0},flakes:{value:0},viewportHeight:{value:1},tint:{value:x()}},m=new nn;m.setAttribute("position",i.attributes.position),m.setIndex(i.index),m.instanceCount=100;const g=new vt(m,new Pe({uniforms:u,vertexShader:Wu,fragmentShader:Hu,transparent:!0,depthWrite:!1}));return g.visible=!1,g.name="掌心 · 雨雪",g.frustumCulled=!1,g.renderOrder=237,e.effects.add(g),v=>{const b=e.air.active,y=r.zone==="surface",w=Math.min(e.quality,2);a.copy(r.position),a.y+=.98,v>1e-4&&v<.15&&c.distanceToSquared(a)<4?n.subVectors(a,c).multiplyScalar(1/v).clampLength(0,29):n.setScalar(0),c.copy(a),h(y?b.rain:0,w,b.time),d(y?b.snow:0,w,b.time),p(y?b.rain:0,w,b.time);const z=r.actor,S=z.movement.repose.palm;g.visible=y&&z.model.visible&&S.active&&S.time>1.04&&S.time<3.14&&(S.kind==="rain"||S.kind==="snow"),g.visible&&(z.b.handL.updateWorldMatrix(!0,!1),u.hand.value.copy(z.b.handL.matrixWorld),u.time.value=S.time,u.flakes.value=S.kind==="snow"?1:0,u.viewportHeight.value=e.sceneTarget.height,u.tint.value.set(1.54,1.74,2.09).multiply(e.air.light.fill).addScaledVector(e.air.light.key,.43))}}const xl=12.521,O4=`
uniform float uTime;
varying vec3 vPos;
varying vec2 vUv;
#ifdef CURRENT
 attribute vec4 streams;
 attribute float crest;
 varying float vSpill;
#endif
varying vec4 vFlow;
void main(){
 vec3 p=position;
 #ifdef CURRENT
   vFlow=streams;
   vSpill=crest;
   // The lip creases just before free fall. Break the silhouette of
   // the last row without opening a gap above the lower curtain.
   float fold=crest*crest*crest;
   float tongues=.068*sin(p.x*2.27+1.13*tanh(crest))+.044*sin(p.x*7.63+.72*uTime);
   p.z+=fold*(.312+1.91*tongues);
   p.y-=fold*fold*(.131+.323*tongues);
   vFlow.z=max(vFlow.z,crest*.497);
 #else
   vFlow=vec4(.13,-1.,0.,.87);
 #endif
 float t=uTime;
 float swell=sin(p.z*1.61+p.x*.717-t*2.7+sin(p.x*.841+t*.49));
 float chop=sin(p.z*2.87-p.x*2.24-t*3.53+swell*1.83);
 p.y+=(.0097*swell+.0071*chop+vFlow.z*(.035+.048*chop))*(uv.y<-.5?.14:1.);
 vUv=uv;vPos=p;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,W4=`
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
`,H4=Dt+fs+G4+W4+`
#ifdef CURRENT
varying float vSpill;
uniform sampler2D uMirrorMap;
uniform vec2 uMirrorLevel;
uniform mat4 uMirrorVP;
// The reflected sun and foam live on the surface. The diffuse colour
// comes from below it. Integrate inscattering along the refracted ray
// using the sun's entry points in the local cascade. Samples are denser
// near the surface where extinction has removed the least energy.
float volumeLight(vec3 p,vec3 view,vec3 n,float layer,float visible,float surface){
 if(uQuality<1.5||visible<.001||layer<.036)return surface;
 vec3 origin=(uCloseProj*vec4(p+vec3(.0,.062,.0),1.)).xyz*.5+.5;
 vec2 room=min(origin.xy,1.-origin.xy);
 float cover=smoothstep(.061,.145,min(room.x,room.y));
 if(cover<.001)return surface;
 vec3 eye=refract(-view,n,.75);
 vec3 sun=refract(-uLight,vec3(.0,1.,.0),.75);
 vec2 slope=eye.xz/max(.41,-eye.y)-sun.xz/max(.41,-sun.y);
 float depth=min(layer,4.46);
 vec3 reach=(uCloseProj*vec4(vec3(slope.x,.0,slope.y)*depth,0.)).xyz*.5;
 vec2 endPoint=origin.xy+reach.xy;
 vec2 margin=min(endPoint,1.-endPoint);
 cover*=smoothstep(.007,.021,min(margin.x,margin.y));
 if(cover<.001)return surface;
 reach.x*=uAtlas.x;
 origin.x*=uAtlas.x;
 float sum=0.;
 for(int i=0;i<10;i++){
    float t=(float(i)+.5)*.1;
    float normalDepth=t/(1.+.66*depth*(1.-t));
    vec3 point=origin+reach*normalDepth;
    sum+=textureLod(uCloseMap,point,0.);
 }
 return mix(surface,sum*.1*visible,cover*smoothstep(.036,.895,layer));
}
vec3 riverLight(vec3 p,vec3 dir,vec3 fallback,float rough,float reach){
   float activeMirror=uMirrorLevel.y*(1.-smoothstep(.24,1.28,abs(p.y-uMirrorLevel.x)));
   float weight=0.;
   vec3 image=fallback;
   if(activeMirror>.001){
      // Anchor the image at the intersection with the reflecting plane.
      // Projecting a direction alone assumes an infinitely distant bank:
      // a small downward ripple can then sample empty sky beneath a cliff.
      // Reuse the opaque depth behind this pixel as a proxy for available
      // travel. A nearby bank leaves little room to distort the reflection.
      vec3 delta=p-cameraPosition;
      float distanceToEye=max(.001,length(delta));
      vec3 normalRay=vec3(delta.x,-delta.y,delta.z)/distanceToEye;
      vec3 bend=dir-normalRay;
      float travel=reach/(distanceToEye+reach);
      float base=(cameraPosition.y-uMirrorLevel.x)/distanceToEye;
      vec3 anchor=vec3(delta.x,max(.02,cameraPosition.y-uMirrorLevel.x)+max(.0,p.y-uMirrorLevel.x),delta.z);
      vec3 ray=anchor/distanceToEye+bend*travel;
      ray.y=max(ray.y,base*mix(1.,.36,travel));
      vec4 clip=uMirrorVP*vec4(ray,0.);
      vec2 q=.5+.5*clip.xy/max(.0001,clip.w);
      vec2 edge=min(q,1.-q);
      weight=activeMirror*smoothstep(.003,.064,min(edge.x,edge.y));
      image=textureLod(uMirrorMap,q,rough).rgb;
   }
   if(weight<.995)image=mix(reflection(p,dir,fallback),image,weight);
   return image;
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
   float focus=1.-smoothstep(.56,3.89,fwidth(wave));
   vec2 rill=vec2(.46,.88)*sin(wave)*(.28+wind)*.011*focus;
   swell*=.3+.7*(1.-smoothstep(.036,.237,length(fwidth(xz))));
   vec2 ripple=vec2(0.,.341*vSpill*vSpill*vSpill)+ (a*.128+skew*b*.094+swell*.016+rill)*(.428+riffle*1.413+.34*wind);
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
 float sunlight=sunVisibility(p)*uSun;
 float sh=shadows(p,vec3(0.,1.,0.))*sunlight;
 float F=.035+.926*pow(sat(1.-dot(view,n)),4.65);
 float rough=.144+riffle*1.172+smoothstep(7.,36.,d)*1.84;
 vec3 sky=min(vec3(1.33),baseSky)*(.071+.648*open*open)*(.24+.76*smoothstep(.0,.41,R.y));
 float reach=below*length(cameraPosition-p)/max(d,.07);
 vec3 reflectionColor=riverLight(p,R,sky,rough,reach);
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
 float flood=volumeLight(p,view,n,min(thickness,h+.317),sunlight,sh);
 vec3 incident=uAmbient*(.073+.578*open)+uDirect*flood*(.18+.12*sat(uLight.y));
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
 float sheet=smoothstep(.0,.99,vSpill);
 float streaks=noise2(xz*vec2(4.43,1.22)+a*.28+vec2(.0,-1.66*t));
 foam=max(foam,sheet*sat(.197+.529*streaks+.211*web+.331*lace));
 vec3 whitewater=(uAmbient*(.281+.71*open)+uDirect*sh*.376)*vec3(.823,.927,.959);
 c=mix(c,whitewater*(.584+.77*crest),foam);
 #else
 c=mix(c,vec3(.753,.896,.91)*(.13+.46*uDay+.58*sh),foam);
 #endif
 gl_FragColor=vec4(haze(c,p),1.);
}
`,$u=`
 varying vec3 vPos,vNormal;
 void main(){
   vNormal=normal;
   vPos=position;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }
`,Qu=Dt+fs+W4+`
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
`;function Iu(r,e){const t=new B0,s=new Pe({uniforms:{...r.uniforms,tGrain:{value:r.maps["rock.nor"]}},vertexShader:$u,fragmentShader:Qu,side:nt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1});for(const o of e.children){if(!(o instanceof vt)||!["wellstone","flagstone"].includes(o.material.name))continue;const i=new vt(o.geometry,s);i.name="汲水 · 湿痕",t.add(i)}r.water.add(t),r.figures.push((o,i)=>{i||(t.visible=!r.uniforms.uCave.value&&r.quality>0&&r.cam.position.distanceToSquared(Yu)<380)})}const Yu=x(0,12,0);function _u(r){r.mirror.survey();const e=new Vo,t=new Map,s=[],o=[],i=pu(),n=h=>{if(t.has(h))return t.get(h);const d=U0+h%We*ct,p=G0+Math.floor(h/We)*ct,u=e.vertex(d,Ie[h],p,Ie[h]-ut[h],Yh[h]);s.push(...i(h));let m=0;for(const g of Ks){const v=g.z-p;if(!(v<0||v>3.4||Math.abs(Ie[h]-g.top)>.51)){m=(1-q(0,3.4,v))*(1-q(g.w*.42,g.w*.586,Math.abs(d-g.x)));break}}return o.push(m),t.set(h,u),u};for(let h=We+1;h<Ie.length;h++){if(Ie[h]<-100||h%We===0)continue;const d=h-1-We,p=h-1,u=h-We;Math.max(Math.abs(Ie[h]-Ie[d]),Math.abs(Ie[h]-Ie[p]),Math.abs(Ie[h]-Ie[u]))>4||Math.max(Ie[h]-ut[h],Ie[d]-ut[d],Ie[p]-ut[p],Ie[u]-ut[u])<-.42||e.quad(n(d),n(p),n(h),n(u))}const a=e.vertex(0,xl,0,1.82,-1);s.push(0,0,0,0),o.push(0);for(let h=0;h<=48;h++){const d=h/48*W,p=e.vertex(1.145*k(d),xl,1.145*F(d),1.82,-1);s.push(0,0,0,0),o.push(0),h>0&&e.idx.push(a,p-1,p)}const c={...r.uniforms,uPools:{value:l2},tNormal:{value:r.maps["gravel.nor"]}},l=new Pe({uniforms:c,defines:{CURRENT:1},vertexShader:O4,fragmentShader:H4,side:nt}),f=e.geometry();f.setAttribute("streams",Je(s,4)),f.setAttribute("crest",Je(o,1)),to(f,l,r.water,0).name="Jade river",Eu(r),Xu(r)}function Xu(r){const e=new Vo,t=[],s=te(8676);function o(c,l,f,h,d,p){const u=e.start,m=s();for(const[g,v]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,f,g,v),t.push(h,m,d,p);e.quad(u,u+1,u+2,u+3)}for(const[c,l]of Ks.entries())for(let f=0;f<79;f++)o(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,l2[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)o(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*W,f=115+s()*158;o(F(l)*f,12+s()*38,k(l)*f-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const i=e.geometry();i.setAttribute("params",Je(t,4));const n=new Pe({uniforms:r.uniforms,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0,vertexShader:`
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
 }`}),a=to(i,n,r.effects,0);a.layers.enable(Sr),a.frustumCulled=!1,a.renderOrder=2}function X0(r,e,t,s,o,i=1){const n=r.frame(0,0,0,0,i),a=n.shape("hemp"),c=15,l=c+1,f=a.start,h=x(),d=x(),p=x(),u=x(),m=x();let g=0;for(let v=0;v<=s;v++){const b=v/s,y=e(b),w=e(ee(1,b+.06/s));h.subVectors(w,e(H(0,b-.06/s))).normalize(),v?g+=u.distanceTo(y):d.set(.736,-.19,.647),p.crossVectors(h,d).normalize(),d.crossVectors(p,h),u.copy(y);const z=W*g/(t*7.12);for(let S=0;S<=c;S++){const M=S/c,j=M*W,T=(j-z)*3,A=.5+.5*F(T),P=t*(.788+.305*Math.sqrt(A))*(1+.018*F(5.17*z));m.copy(y).addScaledVector(d,F(j)*P).addScaledVector(p,k(j)*P);const L=(.429+.592*A**.36)*(.927+.121*k(j-z+.43));if(n.push(a,m.x,m.y,m.z,M*W*t,g,o,L),v&&S){const R=f+(v-1)*l+S-1;a.quad(R,R+1,R+l+1,R+l)}}}}const Zi=11183514,U1=15259577,wa=12821877,Wi=2.452,Ku=.084,N4=.198,Nn=1.086,wl=x(Ku,12+Wi,N4);function Zu(r,e,t){const s=te(e<0?8154:1854),o=e*1.245,i=r.frame(o,1.017,0,_(-.019*e,.028*e,-.018*e)),n=e<0?14399634:12429200,a=(f,h,d)=>{const p=.007*k(h*6)+.011*F(h*3)+.006*k(2*h+d*.33);return f.x+=p*k(h),f.z+=p*F(h),f.y+=(.003+.019*(d===6?1:0))*k(17*h),(.68+.32*ee(1,f.y*3))*(.82+.22*F(h*4)+.18*k(h*13+.23))};i.loft([[-.338,.156],[.008,.159],[.208,.14],[.87,.135],[1.353,.132],[1.622,.146],[1.673,.128],[1.676,0]],"aged",n,t?22:10,a);for(const f of[-1,1]){const h=x(o+e*.013,1.009,.687*f),d=x(o+e*.018,2.232,.08*f);r.rod(h,d,.088,.077,"aged",J(U1,.63+.16*s()),t?11:6);const p=x(o+e*.021,2.135,.138*f);if(r.rod(p,p.clone().add(x(.004,.015,f*.061)),.033,.032,"steel",Zi,8),!t)continue;const u=h.clone().lerp(d,.072),m=h.clone().lerp(d,.126);r.rod(u,m,.095,.094,"steel",10064519,11);for(let g=0;g<4;g++){const v=s()*.65+.054,b=s()*W,y=x(F(b),.42*f*k(b),.9*k(b)),w=[v,v+.056,v+.157].map((z,S)=>h.clone().lerp(d,z).addScaledVector(y,.086-.009*z+S*.0014));r.tube(w,[7e-4,.004,1e-4],"aged",s()<.5?5850937:15850927,4)}}i.loft([[.012,.159],[.029,.171],[.117,.166],[.124,.158]],"steel",8487805,15);const c=r.frame(o+e*.022,Wi,0,_(0,0,-C/2*e));for(const f of[-1,1])if(c.loft([[f*.113,.131],[f*.15,.155],[f*.169,.123],[f*.173,.09]],"steel",11314583,17),t)for(let h=0;h<4;h++){const d=W*(h+.5)/4;c.ball(.12*F(d),f*.167,.119*k(d),.013,.011,.013,"steel",12826017,6)}if(!t)return;for(let f=0;f<3;f++){const h=s()*.49;X0(i,d=>{const p=W*d;return x(.155*k(p),1.047+f*.026+.019*k(p+h),.179*F(p))},.014,96,11243111,0)}for(let f=0;f<31;f++){const h=W*s(),d=s()*1.63,p=.03+s()*.52,u=.139+.007*k(h*6)+.011*F(h*3)+.005*k(2*h+d),m=Array.from({length:6},(g,v)=>{const b=h+v*.018+.007*k(v*1.3),y=u+.005*k(v+1);return x(y*k(b),d-v*p/5,y*F(b))});i.tube(m,[4e-4,.003,.005,.004,.002,3e-4],"aged",f%3?7430739:16114360,4)}const l=i.frame(0,1.681,0);for(const f of[.034,.06,.091])l.ring(0,.001,0,f,f*.87,.0018,"aged",9862234,19,4)}function Ju(r,e){const t=r.frame(0,Wi,0,_(0,0,-C/2));for(const i of[-1,1]){Zu(r,i,e);const n=t.frame(0,i*.441,0,i>0?0:_(C,0,0));if(n.loft([[-.009,.135],[-.004,.219],[.009,.226],[.062,.226],[.078,.208],[.081,.067]],"aged",U1,e?28:12),n.loft([[.012,.225],[.017,.234],[.045,.234],[.052,.225]],"steel",8485748,e?28:12),n.loft([[.082,.09],[.095,.143],[.152,.133],[.164,.086]],"aged",13151116,15),e)for(let a=0;a<6;a++){const c=W*a/6;n.ball(.152*F(c),.085,.152*k(c),.019,.009,.019,"steel",11840932,7),n.ball(.231*F(c),.031,.231*k(c),.009,.011,.009,"steel",11840932,6)}}if(t.loft([[-1.709,0],[-1.709,.074],[-1.69,.087],[-1.559,.089],[-1.106,.082],[-.507,.089],[.573,.091],[1.46,.097],[1.754,.091],[1.764,.084],[1.764,0]],"aged",13219222,e?17:9,(i,n,a)=>(a>0&&a<9&&(i.x+=.005*k(7*n+.3)),.911+.124*F(7*n))),t.cyl(0,0,0,.132,.896,"aged",10122066,21),e)X0(r,n=>{const a=n*21,c=a-15,l=W*(a-21),f=(c>0?.413-c*.329/6:-.412+.055*a)-.006*Math.sin(C*a),h=B(.158,N4,q(-.44,.43,c))+.003*k(2*l)+.001*k(9*l);return x(f,Wi-k(l)*h,F(l)*h)},.0274,1512,wa);else{for(let i=0;i<15;i++){const n=i>=9?.196:.158;t.ring(0,-.384+i*.055,0,n,n,.031,"hemp",J(wa,.76+.162*F(i*5)),14,5)}t.cyl(0,0,0,.157,.887,"hemp",8545346,18)}const s=r.frame(1.643,Wi,0,_(-.419,0,0));s.beam(x(0,-.171,0),x(0,.41,0),.098,.103,"aged",U1),s.rod(x(-.063,.371,0),x(.337,.371,0),.044,.053,"aged",U1,13),s.rod(x(.046,.371,0),x(.078,.371,0),.057,.057,"steel",Zi,13),s.rod(x(.283,.371,0),x(.301,.371,0),.056,.057,"steel",Zi,13),s.rod(x(-.059,0,0),x(.071,0,0),.117,.116,"steel",7565155,12),s.rod(x(.1,.08,0),x(.1,-.138,0),.017,.014,"steel",Zi);const o=r.frame(-1.005,Wi,0,_(1.124,0,0));o.rod(x(0,-.169,0),x(0,.345,0),.049,.066,"aged",14663053,10),o.cyl(0,.235,0,.065,.055,"steel",7697778)}const Os=.568;function e5(r,e){const t=r.frame(0,-Nn,0),s=e?15:9,o=te(551),i=.197,n=.166,a=l=>x(-.21*F(C*l),-.216+.216*k(C*l),0),c=e?36:12;t.tube(Array.from({length:c+1},(l,f)=>a(f/c)),.0113,"steel",Zi,e?9:5);for(const l of[-1,1])t.rod(x(.169*l,-.216,0),x(.225*l,-.216,0),.022,.018,"steel",Zi,9),t.ball(.225*l,-.216,0,.008,.022,.022,"steel",6446414,8),t.box(.2*l,-.241,0,.009,.128,.042,"steel",9736587,_(0,0,-l*.102));if(e){const l=r.frame(0,0,0);X0(l,h=>x(3e-4*k(h*13),h*(-Nn+.064),.0013*k(h*8)),.0204,123,11703921);const f=t.frame(0,0,0,_(0,.413,0));f.tube([x(0,.098,0),x(0,.053,.018),x(0,.008,.024),x(0,-.02,.015),x(0,-.021,-.014),x(0,.002,-.027),x(0,.108,-.017),x(.019,.169,-.024)],.012,"hemp",wa,9),X0(f,h=>x(.023*F(h*W*3.4),.036+.059*h,.024*k(h*W*3.4)),.0083,79,9926997,0)}else r.cyl(0,-Nn/2,0,.021,Nn,"hemp",wa,6);t.cyl(0,-Os+.016,0,.16,.021,"aged",7692363,s);for(let l=0;l<s;l++){const f=(l+.5)*W/s,h=C/s-.006,d=-.168-o()*.012,p=(T,A,P)=>x(k(f+T)*P,A,F(f+T)*P),u=p(-h,-Os,n),m=p(h,-Os,n),g=p(-h,d,i),v=p(h,d,i),b=J(14792066,.742+o()*.531);if(t.panel(u,m,v,g,"aged",b),!e)continue;const y=p(-h,d+.003,i-.016),w=p(h,d+.003,i-.016),z=p(-h,-Os,n-.016),S=p(h,-Os,n-.016);t.panel(g,v,w,y,"aged",b,void 0,.016,1.43),t.panel(y,w,S,z,"aged",b,void 0,void 0,.61),t.panel(m,S,w,v,"aged",b,void 0,void 0,.57),t.panel(z,u,g,y,"aged",b,void 0,void 0,.58),t.panel(u,z,S,m,"aged",b,void 0,void 0,.66);const M=p(-h,d,i-.004),j=p(-h,-Os,n-.0037);t.rod(M,j,.0035,.0035,"aged",8676169,5)}for(const l of[-.504,-.278,-.199]){const f=B(n,i,(l+Os)/(Os-.167)),h=l>-.2?.009:.018;if(t.loft([[l-h,f-.005],[l-h,f+.005],[l-h+.003,f+.01],[l+h,f+.012],[l+h+.002,f]],"steel",10986392,e?30:14),!(!e||l>-.2))for(let d=0;d<10;d++){const p=(d+.67)*W/10;t.ball(k(p)*(f+.011),l,F(p)*(f+.011),.009,.009,.009,"steel",14862498,6)}}e&&t.cyl(0,-.441,0,.159,.012,"steel",5402731,24)}const Ka=1.877,Xr=9.81,t5=new eo(0,0,0,"YXZ");function $4(r,e){return e.setFromEuler(t5.set(.014*k(2.697*r+.417)+.007*k(1.31*r),.171+.077*k(r*1.273),.021*k(2.56*r)+.014*F(.913*r)))}const Sn=x(),Za=x(),Ja=x(),s5=x(),o5=new Fe;function i5(r,e,t){const s=Math.floor(r/Ka),o=s*Ka,i=(f,h,d)=>{const p=2.387*f+.68;return d.set(.16*k(p),-Nn-Os,.16*F(p)).applyQuaternion($4(f*Ka+h,o5)).add(wl)};function n(f){i(f,0,Za),Sn.subVectors(i(f,.002,s5),i(f,-.002,Ja)).multiplyScalar(250);const h=Za.y-xl,d=(Sn.y+Math.sqrt(Sn.y**2+2*Xr*h))/Xr;return Ja.copy(Za).addScaledVector(Sn,d),d}const a=r-o,c=n(s);t.visible=a<c,t.visible&&(t.position.copy(Za).addScaledVector(Sn,a),t.position.y-=.5*Xr*a*a,t.scale.set(.008,.012+.017*a/c,.008),t.updateMatrixWorld(!0));const l=a>=c?a-c:Ka+a-n(s-1);e.set(Ja.x,Ja.z,l)}function n5(r,e){const t=new B0;t.name="麻绳 · 木桶",t.position.copy(wl),e.add(t);function s(f){const h=new _e,d=new _e;Ju(h.frame(0,12,0),f),e5(d,f),f?a5(h.frame(0,12,0)):h.ring(0,12.532,0,1.498,1.498,.04,"hemp",10323815,41,5);const p=h.finish(r,e,"辘轳"+(f?" · 近":" · 远")),u=d.finish(r,t,"提梁桶"+(f?" · 近":" · 远"));return p.visible=u.visible=!f,m=>{p.visible=u.visible=m}}const o=s(!1),i=s(!0),n=new vt(new jd(1,7,5),new qd({color:12642547}));n.name="井水 · 落滴",n.visible=!1,e.add(n);const a=r.uniforms.uDrip.value;let c=-1,l=!1;r.figures.push((f,h)=>{const d=r.cam.position.distanceToSquared(wl)*f**2;h||(l=d<(r.quality<2?122:435)*(l?1.16:.873));const p=h?d<106:l;o(!p),i(p);const u=r.uniforms.uTime.value;u===c||d>1519||(c=u,$4(u,t.quaternion),t.updateMatrixWorld(!0),i5(u,a,n))})}function Q4(r){const e=te(1663),t=r.shape("wellstone"),s=[12959660,12631477,13682349,12236717,11250085,13026487];function o(i,n,a,c,l,f,h=!1){const d=W/l,p=Array.from({length:l},(u,m)=>f+d*(m+.235*(e()-.5)));for(let u=0;u<l;u++){const m=p[u]+.0031,g=(u===l-1?p[0]+W:p[u+1])-.0031-m,v=a+.027*(e()-.5),b=c+(h?.045:.027)*(e()-.5),y=g*.5*(v+b),w=n+(e()-.5)*(h?.016:.029),z=J(s[Math.floor(e()*s.length)],(h?.99:.89)*(.838+e()*.38)),S=.018+e()*.015,M=.035+e()*.027,j=[[i,S+.022,.54],[i+.011,S*.45,.72],[i+.041,0,.9],[(n+i)/2,-.003,.959],[w-M,.002,1],[w-.017,S*.46,1.02],[w,S+.018,1.13],[w+.002,S+.043,1.087]],T=[],A=[[0,0],[0,1],[1,1],[1,0]],P=Array.from({length:4},()=>.023+.071*e());for(let N=0;N<4;N++){const[G,Y]=A[N],[D,U]=A[(N+1)%4],Q=N%2?6:4;for(let I=0;I<=Q;I++){const K=I/Q,Z=B(P[N],1-P[(N+1)%4],K),X=e()<.17;T.push({u:B(G,D,Z),v:B(Y,U,Z),scrape:X?.012+.041*e():e()*.008,sag:e()*.026-.013})}}const L=T.length,R=t.start;for(let N=0;N<j.length;N++){const[G,Y,D]=j[N];for(let U=0;U<L;U++){const{u:Q,v:I,scrape:K,sag:Z}=T[U],X=Y+K*(N>=4?1:.26)+.008*(e()-.5),se=m+g*(Q+(1-2*Q)*X/y),oe=B(v,b,I)+(1-2*I)*X,ie=G+Z*(N<6?.72:.19)+(N===5?-K*.54:N===6?-K*.113:0);if(r.push(t,oe*k(se),ie,oe*F(se),Q,I,z,D*(.9+.186*e())*(1-ee(.439,K*(N===4?11:3)))),!N)continue;const ae=R+(N-1)*L+U,ne=U<L-1?ae+1:ae-L+1;t.quad(ae,ne,ne+L,ae+L)}}const V=R+(j.length-1)*L,O=r.push(t,.5*(v+b)*k(m+.5*g),w+.004,.5*(v+b)*F(m+.5*g),.5,.5,z,1.02);for(let N=0;N<L;N++)t.idx.push(O,V+N,V+(N+1)%L)}}o(-.017,.372,1.045,1.533,16,.014),o(.365,.692,1.044,1.481,17,.122),o(.682,1.048,1.035,1.536,19,.078,!0),r.cyl(0,.293,0,1.36,.835,"brick",5066820,32,1.334,!1),r.cyl(0,-1.02,0,1.158,2.54,"brick",4607043,32,1.103,!1),r.cyl(0,-2.28,0,1.14,.03,"metal",869969,32)}function a5(r){for(const s of[-1,1])X0(r,o=>{const i=W*o,n=.536+s*.023+.012*F(5*i)+.019*k(3*i),a=1.498+.007*F(13*i);return x(a*k(i),n,a*F(i))},.024,713,s===1?11442290:9864294,0);const e=r.frame(-.744,.532,1.308,-.516,0);X0(e,s=>x(s*.127-.064,.058*F(6*C*s),.032*k(6*C*s)),.019,93,12032631,0),X0(e,s=>x(-.058-.224*s+.004*k(6*s),.021-.226*s,.015+.041*s),.019,34,9862750,0),X0(e,s=>x(-.019+.19*s,-.029-.204*s,.019+.034*s),.018,29,10782311,0);const t=te(1249);for(let s=0;s<13;s++){const o=.171+.013*(t()-.5);e.tube([x(o,-.221,.05),x(o+.024*t(),-.244,.042+.02*t()),x(o+.06*t(),-.262-t()*.031,.032+.031*t())],[.003,.002,7e-4],"hemp",J(wa,.63+.73*t()),4)}}const Kr=6452585,ji=11570003,Hi=5855319,G1=12296066,r5=9537657,c5=.498;function Zr(r){const e=new Ct(r);return t=>e.getPoint(t)}function l5(r){const e=te(73465),t=Zr([x(0,6.102,0),x(0,1.23,0),x(0,.38,0),x(-.014,.134,.011),x(-.09,.044,.033),x(-.192,.032,.021),x(-.262,.033,-.047),x(-.33,.029,-.031)]);X0(r,c=>c<.781?x(0,B(6.102,.38,c/.781),0):t((2+5*(c-.781)/.219)/7),.0259,628,9728593,0);const s=c=>{const l=-1.98-c*W*3.84,f=.117+.275*c;return x(-.251+k(l)*f*1.08+.022*k(l*3),.027+.018*q(.023,.81,c)+.013*F(1.93*l)+.049*q(.27,.09,$(l%W+1.41)),.042+f*F(l)*.797+.015*k(l*5))},o=Zr([x(-.262,.033,-.047),x(-.33,.029,-.031),s(0),s(.009)]);X0(r,c=>o((1+c)/3),.0261,14,8675913,0),X0(r,s,.0261,537,8676937,0);const i=Zr([s(.992),s(1),x(-.764,.046,.115),x(-.826,.039,.316),x(-1.127,.053,.409),x(-1.199,.047,.359)]);X0(r,c=>i((1+4*c)/5),.0258,81,8610888,0);const n=i(1);for(let c=0;c<19;c++){const l=n.clone().add(x(.018*e(),(e()-.5)*.038,.046*e()-.023)),f=.121*e()-.066;r.tube([l,l.clone().add(x(-.043,.013*e(),f*.6)),x(l.x-.044-.109*e(),.026*e()+.004,l.z+f-.056)],[.0057,.0027,6e-4],"hemp",J(11834986,e()*.55+.49),4)}const a=r.frame(-1.028,.05,.381,_(0,.348,-C*.49));for(let c=-2;c<=2;c++)a.ring(0,.009*c,0,.027,.027,.0058,"hemp",6761495,14,4);r.box(0,6.225,.016,3.13,.218,.191,"aged",G1);for(let c=-3;c<=3;c++)r.frame(.043*c,6.234,0,_(0,0,C*.5)).ring(0,0,0,.157,.135,.024,"hemp",9007190,23,6)}function I4(r,e,t,s,o){const n=13*e(),a=[],c=[],l=e()>.73,f=.46*(e()-.5),h=.63*(e()-.5),d=J(r5,.62+.38*e());for(let p=0;p<=10;p++){const u=p/10,m=n+11*u,g=1-u,v=x(u*f+s*(1.4*k(m)+.81*k(3*m))*(.37+g),-u*t,u*h+s*(2.36*F(m)+.54*F(m*4))*g);if(a.push(v),c.push(s*(.035+g**1.28*(.68+.64*e()))),p>1&&p<9&&e()>.53){const b=e()<.5?-1:1,y=t*(.091+e()*.19);r.tube([v,v.clone().add(x(.073*b,-.15*y,.049)),v.clone().add(x(.143*b,-y*.61,-.005)),v.clone().add(x(.14*b,-y,-.085))],[s*.44,s*.26,s*.131,.0017],"bark",d,4)}}if(r.tube(a,c,"bark",d,5),!!o){for(let p=1;p<=9;p++)if(!(p>4&&e()<.36))for(const u of[-1,1]){const m=a[p].clone().lerp(a[p-1],e()*.64),g=r.frame(m.x,m.y,m.z,_(e()-.88,C*e(),u*(e()+.61))),v=.034+e()*.074,b=l?9524266:e()<.3?8489796:5793839;g.patch("plain",J(b,.486+e()*.38),3,6,(y,w,z)=>{z.set((y-.5)*v*Math.pow(k(C*w),.58)*(.78+.28*k(w*W*2)),-v*w,(k(C*w)*(.26-.14*$(y-.5))-.259*w*w)*v)},v,v,(y,w)=>.49+.496*w)}}}function h5(r){const e=te(9229);l5(r),Q4(r.frame(0,5.997,0,_(C,0,0))),r.cyl(0,6.704,0,1.122,.05,"fire",8572401,27);for(let t=0;t<18;t++){const s=t*W/18,o=r.frame(1.346*k(s),5.047,1.346*F(s),s);if(e()<.21)continue;const i=o.frame(.021,-.067,-.103),n=k(s)<.03||F(s)>.333;i.ball(0,0,0,.225,.093,.217,"moss",10005879,8);for(let a=0;a<3;a++)I4(i.frame((e()-.5)*.354,0,(e()-.5)*.19),e,(n?.224:.079)+(n?1.249:.061)*e()**2,.011+.019*e(),n&&a<2)}}function f5(r){const e=r.frame(0,0,0,C/6);e.loft([[-.199,.114],[-.114,.135],[.146,.14],[.209,.138]],"fire",16684612,6,(s,o,i)=>.49+.57*k(i*1.046));for(const s of[-1,1])e.cyl(0,.194*s,0,.175,.067,"steel",5720117,6,.183),e.cyl(0,.219*s,0,.187,.015,"bronze",ji,6),e.cyl(0,.231*s,0,.125,.076,"bronze",Kr,6,.163);e.loft([[.199,.319],[.274,.173],[.364,.127],[.411,.045],[.432,0]],"steel",Kr,6,(s,o,i)=>(i||(s.y+=.023),.61+.423*k(i*.85))),e.cyl(0,.282,0,.167,.027,"bronze",ji,6),e.cyl(0,-.267,0,.087,.129,"bronze",7689529,8,.139),e.ball(0,-.331,0,.061,.064,.061,"bronze",ji,8);for(let s=0;s<6;s++){const o=e.frame(0,0,0,s*C/3);o.cyl(0,0,.142,.017,.398,"bronze",Hi,5),o.cyl(0,-.274,.144,.018,.135,"bronze",Kr,4,.031),o.rod(x(0,.246,.322),x(0,.354,.113),.011,.024,"bronze",ji,4),o.ball(0,.24,.308,.024,.024,.024,"bronze",ji,6);const i=o.frame(0,0,0,C/6);for(const n of[-1,1])i.box(0,.111*n,.124,.14,.012,.011,"bronze",7358499);i.box(0,-.004,.124,.062,.062,.008,"bronze",5918531,_(0,0,C/4)),i.box(0,-.004,.131,.04,.04,.007,"bright",15377473,_(0,0,C/4))}r.frame(0,.466,0,_(C/2,0,0)).ring(0,0,0,.071,.071,.015,"bronze",ji,13,5);for(let s=0;s<6;s++)r.frame(0,.562+s*.068,0,_(C/2,0,s*C/2)).ring(0,0,0,.025,.044,.0087,"steel",Hi,10,4)}function d5(r,e){const t=e;f5(r);const s=t<0?2.24:2.75;r.box(0,.966,.52,.174,.146,1.237,"aged",G1),r.cyl(0,.96,-.014,.087,.251,"steel",Hi,9),r.beam(x(0,.78,.26),x(0,.182,.843),.111,.133,"aged",G1);const o=r.frame(0,.032,.874);o.loft([[-s,.137],[-.246,.128],[.989,.152],[1.332,.167],[1.411,.132],[1.422,.001]],"aged",G1,11,(i,n,a)=>.49+.36*k(2*n+3)**2+.07*a);for(let i=0;i<4;i++)o.cyl(0,.907+i*.041,0,.182,.036,"hemp",9334857,11);o.cyl(0,1.31,0,.176,.118,"steel",Hi,12);for(let i=0;i<7;i++)o.cyl(0,-.238-.046*i,0,.139,.042,"hemp",8611654,12);r.box(0,.964,.108,.188,.163,.056,"steel",Hi),r.box(0,.964,.66,.197,.167,.067,"steel",Hi),t<0&&r.beam(x(.813,-1.411,.861),x(0,.705,.82),.146,.136,"aged",9009506)}function K2(r,e,t){const s=e;for(let o=0;o<8;o++){const i=r.frame(0,0,0,2.47*o),n=(.427+.336*t())*s,a=.698+t()*.588,c=l=>x(.026*k(l*4),l*n*(a-.855*l),l**1.32*n);i.tube([c(0),c(.25),c(.5),c(.76),c(1)],[.006,.005,.0037,.0029,.001],"plain",6911556,3);for(const l of[-1,1])for(let f=1;f<9;f++){const h=(f+.54+.14*l)*.105,d=(.431-.324*h)*n,p=c(h),m=c(h+.141).clone().add(x(d*l,.032,.044)),g=J(f<4?5992760:6782534,.43+.41*h),v=c(h+.069);i.panel(p,m,m.clone().add(x(-.029*l,.005,.021)),v,"plain",g)}}}function p5(r,e){const t=te(104568);h5(r.frame(0,c5,8.07));for(const[i,n,a]of[[-2.36,1.677,9.478],[2.577,2.796,8.916]])d5(r.frame(i,n,a,i>0?.123:-.306),i<0?-1:1),e.disk(i,a+.85,.248,n-2.16,3.49);for(let i=0;i<51;i++){const n=t()*10-5,a=.497+t()*1.17,c=10.974+t()*.73,l=.395+t()**1.19*(1.15+1.85*$(n))+.168*k(1.75*n),f=t()*.746,h=r.frame(n,l,c,_(t()*.16,.783+t()*.47,t()*.24-.15));if(h.loft([[-a*.93,a*.18],[-a*.486,a*.803,a*.66],[0,a*.82,a*.866],[a*.433,a*.561,a*.781,f*.47],[a*.62,a*.265,a*.574,f*.63],[a*.651,0,0,f*.67]],"karst",J(10003123,.56+t()*.5),7,(d,p,u)=>(d.y+=.056*k(3*p+u),.21+.185*u)),l<2.55&&e.disk(n,c,.756*a,-.5,l+.48*a+.5),t()<.33){const d=h.point(0,.552*a,-.38*a);K2(r.frame(d.x,d.y,d.z),.73,t)}}for(let i=0;i<45;i++){const n=t()*9.46-4.73,a=5.97+t()*.533,c=r.frame(n,a,10.904-.58*t());I4(c,t,.84+t()**1.41*4.45,.066+t()*.123,i%3!==1)}const s=r.frame(2.364,e.floor(2.364,7.85)-.022,7.85,.173);xi(s,0,0,0,.352,.624,!0),e.disk(2.364,7.85,.356,s.at.y,.625);const o=r.frame(2.64,e.floor(2.64,6.76)-.055,6.76,-.443);vn(o,0,0,0,.82,.739,.64),e.box(2.64,6.76,o.at.y,.846,.683,.752,-.443);for(const i of[-1,1])for(let n=0;n<17;n++){const a=i*(2.74+t()**.866*1.55),c=.11+t()*10.45;a<0&&$(c-5.4)<1.36&&a>-3.68||K2(r.frame(a,e.floor(a,c)-.08,c),.41+t()*.68,t)}}function Z2(r,e,t,s,o,i,n,a=!1){const c=o>1.5?5:2,l=r.frame(e,t,s,_(a?C:0,n()*W,0)),f=i*.711,h=J(n()>.57?11313545:10921629,.652+.51*n());for(let d=0;d<c;d++){const p=d?k(d*2.367):0,u=l.frame(p*f,0,d?F(d*2.367)*.39*f:0),m=d?(n()*.693+.238)*o:o,g=f*(d?.27+.31*n():1),v=n()*.406-.221,b=n()*W;u.loft([[-m,.004],[-m*.918,g*.119,g*.128],[-m*.57,g*.437,g*.511,g*v],[-.241*m,g*.571,g*.842,g*v],[0,g*.811],[.88,g*1.619,g*1.188]],"flowstone",h,d?5:11,(y,w,z)=>{const S=1+.154*k(4*w+b+z*.059)+.095*k(3*w+z*.77+b);return y.x*=S,y.z*=S,y.y+=.087*ee(m,1)*k(b+z*2+w)*(z*.28),(.739+.338*S*S)*(1-z*.137)})}}function u5(r,e,t,s,o,i){const n=r.frame(e,t-.078,s,W*i()),a=i()<.63;for(let c=0;c<13;c++){const l=i()*.487,f=i()**1.63*o*(1.27-l)+.078,h=c*2.398,d=n.frame(F(h)*l,.009,k(h)*l,_(k(h)*l*1.89,.12*i(),-F(h)*l*1.83)),p=J(a?5353402:3573181,i()*.77+.302),u=.023+f*(.073+.137*i()),m=.122+.141*i(),g=.46*i(),v=x(g*u,f,-.27*u),b=(y,w)=>x(u*k(y)*(1.133-.231*w),w*f*(1-m+.077*k(y*2+.31)),u*F(y)*(.914-.116*w));for(let y=0;y<6;y++){const w=y*C/3,z=w+C/3,S=b(w,1),M=b(z,1);d.panel(b(w,-.109),b(z,-.109),M,S,"geode",p,u,f,.421+.357*i()),d.panel(S,M,v,v.clone().lerp(S,.001),"geode",p,u,u,.74+.856*i())}}}function m5(r,e,t){const s=te(9083),o=[],i=[];for(let l=0;l<436;l++){const f=l<143,h=l<40,d=s()*W,p=h?1.05+s()*.42:2.45*Math.sqrt(s()),u=f?k(d)*p:12*(s()-.5),m=f?8.07+F(d)*p:s()*48-53.3,g=t.floor(u,m),v=s(),b=s();o.push(u,h?g+.016:g+.293+s()*4.73,m),i.push(v,b,h?1:0,f?1:0),h&&(o.push(u,g+.017,m),i.push(v,b,2,1))}const n=new e0;n.setAttribute("position",new c0(o,3)),n.setAttribute("seed",new c0(i,4));const a=new Pe({name:"石隙 · 凝露",uniforms:r.uniforms,transparent:!0,blending:Ch,depthWrite:!1,vertexShader:`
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
    }`}),c=new Dh(n,a);c.name="井下 · 浮尘与檐滴",c.renderOrder=8,e.add(c)}const J2=(r,e)=>-.33+q(-37,7,e)*.18,Ws=r=>2.7*k((r-4)*.215)*q(2,-8,r)*q(-45,-24,r),e3=r=>Math.exp(-r*r),ei=r=>5.76+e3((r+44)/10)*8+e3((r+19)/8)*5+1.2*k(.38*r),kl=(r,e)=>$(r-Ws(e));function ts(r,e){const t=kl(r,e),s=ei(e),o=At(r*.26,e*.27)*.57+qe(r*.94,e*.97)*.057,i=1-q(1.9,4.91,t);let n=o+.52-q(-.35,-14.4,e)*.43-.12*q(-26,-40,e);const a=$(r-(k(e*.189)*2.4+2.81)),c=q(-56,-43,e)*q(4,-4,e),l=1-q(5.5,9.6,ce(r,e+45.88)),f=1-q(2.76,6.36,ce(r,e-6.31)),h=1-q(2.13,4.1,ce(r-9,e+20.41));n-=c*(1-q(.3,3.17,a))*1.2,n-=q(-24,-39,e)*(1-l)*1.34,n=B(n,.044+qe(.4*r,.44*e)*.058,i*.58),n=B(n,.064+.11*At(.28*r,.28*e),l),n=B(n,.086,h),n=B(n,.498,f);const d=B(n,H(n,.016),1-q(1.87,3.3,t)),p=q(.76,1.16,t/s);return d+(1.22+qe(r,e))*p+q(10,15,e)*3.25+q(-54,-60,e)*3.31}function g5(r,e,t){const s=new n2;s.floor=ts,s.water=J2,s.limit=(u,m)=>m>-55.68&&m<10.87&&kl(u,m)<ei(m)-.95,s.terrain=(u,m)=>s.limit(u,m)?ts(u,m):19;const o=te(790772),i=new _e(0),n=new _e(0),a=new _e(0),c=new Vo,l=120,f=264;i.patch("shoal",12436670,l,f,(u,m,g)=>{const v=B(-19,19,u),b=B(-61,14,m);g.set(v,ts(v,b),b)},38,75,(u,m)=>.72+.28*qe(u*24,m*50),!0);for(let u=0;u<=f;u++)for(let m=0;m<=l;m++){const g=B(-19,19,m/l),v=B(-61,14,u/f),b=J2(g,v),y=c.vertex(g,b,v,H(0,b-ts(g,v)),1);u&&m&&c.quad(y-l-2,y-1,y,y-l-1)}to(c.geometry(),new Pe({vertexShader:O4,fragmentShader:H4,uniforms:{...r.uniforms,uPools:{value:l2},tNormal:{value:r.maps["gravel.nor"]}},side:nt}),t,0),i.patch("karst",10988996,74,177,(u,m,g)=>{const v=.02+u*C,b=B(-62,14,m),y=At(k(v)*6+F(v)*3,b*.23)*1.2+qe(v*8,b*1.6)*.49,w=ei(b)+.64+y;g.set(Ws(b)+w*F(v),-3+(w*.71+4.7+y)*k(v),b)},37,76,(u,m)=>.53+.35*qe(u*28,m*31));for(const u of[-59,13])i.box(0,3.35,u,39,16,4,"karst",7567752);const h=Array.from({length:4},(u,m)=>zu(m+384,2)),d=Array.from({length:4},()=>[]),p=(u,m,g,v,b,y)=>d[he(o()*4)].push(new Ft().compose(x(u,m,g),_(.21*o(),o()*W,.316*(o()-.5)),x(v,b,y)));for(let u=0;u<485;u++){const m=o()*69-56.91,g=o()>.5?1:-1,v=ei(m),b=Ws(m)+g*(v+.35+o()),y=.41+o()**2*5.1,w=.44+o()*1.77;p(b,ts(b,m)-.5+y*.54,m,w,y,w*(1+o()))}for(let u=0;u<634;u++){const m=o()*69-57.3,g=Ws(m)+(o()-.5)*2*ei(m),v=o()*.57+.051,b=ts(g,m);kl(g,m)<2.9||ce(g-8.9,m+20.3)<1.89||ce(g,m+45)<6||p(g,b-.03,m,v,v*(.29+o()*.55),v*.9)}for(const[u,m]of d.entries()){const g=new Ps(h[u],xr(r,"karst"),m.length);m.forEach((v,b)=>{g.setMatrixAt(b,v),s.sight.add(h[u],v)}),e.add(g)}for(let u=0;u<450;u++){const m=B(-54,10,o()),g=ei(m),v=o()-.5,b=Ws(m)+v*g*1.48,y=-2+(g*.71+4.9)*tt(1-v*v*1.83);if(ce(b,m-8)<1.41)continue;const w=.21+o()**2*3.72,S=$(v)>.234?w:ee(w,y-ts(b,m)-3.23);S>.237&&Z2(i,b,y,m,S,.238+o()*.598,o),o()<.095&&$(v)>.37&&Z2(i,b,ts(b,m)-.051,m,w*.649,.243+o()*.37,o,!0)}for(let u=0;u<41;u++){const m=o()*61-54,g=u%2?1:-1,v=Ws(m)+g*ei(m)*(.688+o()*.139),b=ts(v,m);u5(n,v,b,m,u%4===1?1.542:.836,o)}for(const[u,m,g]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const v=a.frame(Ws(u),ts(Ws(u),u)-.32,u);Au(v,s,m,g,u)}for(let u=0;u<35;u++){const m=-5-u*.779,g=Ws(m),v=ts(g,m),b=.21*k(m*.25),y=a.frame(g,v-.121,m,b);for(const w of[-1,1]){if(o()<.18)continue;const z=.063*o(),S=y.point(w*.62,.158,0);y.box(w*.62,-.012,0,1.196,.349,.72,"slab",J(9869448,.74+o()*.65),_(.025*o(),z,w*o()*.039)),s.tread(S.x,S.z,S.y,1.196,.72,b+z)}}return s.finish=(u,m)=>{const g=s.support(u,m);return ce(u,m+50.96)<2.406?H(g,.142):ce(u+2.3,m-5.4)<1.106?H(g,.551):g},p5(a,s),m5(r,e,s),Cu(a,s),i.finish(r,e,"暗河 · 钟乳石"),n.finish(r,e,"水晶"),a.finish(r,e,"井下遗迹"),s}const v5=[[1,.107,.319],[.416,.103,.761],[.973,.884,.756],[1,.472,.051]];class b5{cells=new Float32Array(We*We*4);mark(e,t,s,o,i=-1){const n=(e-U0)/ct,a=(t-G0)/ct,c=s/ct,l=this.cells,f=1/(c*c),h=v5[i],d=H(0,Math.ceil(n-c)),p=ee(We-1,he(n+c)),u=H(0,Math.ceil(a-c)),m=ee(We-1,he(a+c));for(let g=u;g<=m;g++)for(let v=d;v<=p;v++){const b=1-((n-v)**2+(a-g)**2)*f;if(b<=0)continue;const y=b*b*o,w=(v+g*We)*4;h?(l[w]+=y*h[0],l[w+1]+=y*h[1],l[w+2]+=y*h[2]):l[w+3]=1-(1-l[w+3])*(1-y)}}vertex(e,t){const s=this.cells,o=e*4,i=1/(.882+s[o]*.695+s[o+1]*.428+s[o+2]*.584);t.push(s[o]*i,s[o+1]*i,s[o+2]*i,s[o+3])}}function Y4(r,e,t,s,o){const i=e.frame(0,0,0,0,0),n=s/2,a=o/2;e.box(0,0,0,s,o,.103,"aged",12493947);for(const h of[-1,1]){e.box(0,h*a,.046,s+.078,.048,.097,"dark",13940888),e.box(h*n,0,.046,.048,o+.047,.097,"dark",13940888),i.box(0,h*(a-.033),.072,s-.075,.012,.018,"glint",12231018),i.box(h*(n-.034),0,.072,.012,o-.053,.019,"glint",11373649);for(const d of[-1,1]){const p=i.frame(h*(n-.027),d*(a-.026),.091);p.box(0,0,0,.104,.106,.022,"steel",7889473),p.box(-h*.064,0,-.004,.176,.055,.021,"steel",9795400),p.box(0,-d*.044,-.004,.064,.127,.021,"steel",10323539);for(const u of[0,.112])p.ball(-h*u,0,.012,.014,.014,.011,"glint",z0,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!r.maps[c]){const h=document.createElement("canvas");h.width=1440,h.height=Math.round(1440*o/s);const d=h.getContext("2d"),p=h.width,u=h.height,m=new Td(h);m.colorSpace=Yl,m.anisotropy=8;const g=()=>{d.globalCompositeOperation="source-over",d.fillStyle="#2b2116",d.fillRect(0,0,p,u),d.save(),d.globalAlpha=.49,d.translate(0,u),d.rotate(-C/2),d.drawImage(r.maps.wood.image,0,0,u,p),d.restore();const v=te(772319),b=d.createLinearGradient(0,0,0,u);b.addColorStop(0,"#ffd985"),b.addColorStop(.33,"#c39a62"),b.addColorStop(.55,"#ffdd99"),b.addColorStop(1,"#a77942"),d.textBaseline="middle",d.textAlign="center";const y=p*.82/t.length;d.font=Math.min(y*.98,u*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[w,z]of[...t].entries()){const S=.09*p+(w+.5)*y,M=u*(.52+.024*v());d.lineWidth=10,d.strokeStyle="#241507",d.strokeText(z,S+2,M+3),d.fillStyle=b,d.fillText(z,S,M)}d.lineWidth=3.1,d.strokeStyle="#c59c5a";for(const w of[-1,1])d.save(),d.translate(w>0?p*.937:p*.063,u*.5),d.rotate(C/4),d.strokeRect(-u*.044,-u*.044,u*.088,u*.088),d.fillRect(-u*.018,-u*.018,u*.036,u*.036),d.restore();for(let w=0;w<25639;w++)d.fillStyle=v()<.56?"#170c0644":"#c7974d1d",d.fillRect(v()*p,v()*u,v()**4*14+.5,v()*2);m.needsUpdate=!0};g(),document.fonts.load("176px Shan",t).then(g).catch(()=>{}),r.maps[c]=m,r.maps[c+".nor"]=r.maps["wood.nor"],sl[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=n-.022,f=a-.021;i.panel(x(-l,-f,.06),x(l,-f,.06),x(l,f,.06),x(-l,f,.06),c,16777215,1,1)}const e1=Po.find(r=>r.type===3),Mr=new _e().frame(e1.x,e1.y,e1.z,e1.rot).frame(2.47,0,4.02,.24),_4=_(.081),R0=Mr.point(.016,1.1295,0),t3=Mr.point(-.232,1.114,0),li=Mr.point(-.671,1.131,.367),y5=x(0,-.151,-.362).applyQuaternion(_4).add(n0),ar=Mr.point(1.016,1.1295,0).sub(R0).normalize();function x5(r,e){const t=new _e;t.box(0,-.0145,0,.546,.029,.085,"light",16682293);const s=t.finish(r,e,"炉边 · 红铁");return s.position.copy(R0),s.rotation.y=Math.atan2(-ar.z,ar.x),s}function w5(r){const e=new _e,t=e.frame(n0.x,n0.y,n0.z,_4),s=5392705,o=8419702;t.rod(x(0,0,.156),x(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(x(0,0,-.232),x(0,0,-.333),.024,.032,"metal",s,10);for(let n=0;n<11;n++){const a=-.139+n*.026;t.rod(x(0,0,a),x(0,0,a+.025),.0215,.0201,"dark",J(14067325,1+.13*F(n*4)),9)}t.rod(x(0,0,.125),x(0,0,.142),.023,.024,"metal",o,10);const i=t.frame(0,0,-.362);return i.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),i.cyl(0,-.145,0,.075,.012,"metal",o,8),i.cyl(0,.121,0,.046,.012,"metal",o,8),i.rod(x(0,0,-.081),x(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(r.r,r.b.handR,"林家锻锤")}function k5(r){const e=x(-.232,1.114,0),t=x(-.439,.017,.367),s=x(t.z,0,-t.x).normalize();for(const i of[1,-1]){const n=(a,c,l)=>e.clone().addScaledVector(t,a).addScaledVector(s,i*c).add(x(0,i*l,0));r.tube([n(0,0,.017),n(.095,.009,.027),n(.17,0,.015),n(.225,0,.005),n(.41,-.026,0),n(.83,-.017,0),n(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const o=e.clone().addScaledVector(t,.225);r.cyl(o.x,o.y,o.z,.013,.059,"metal",8680290,7)}const Eo=()=>x(),bn=()=>new Fe,Wo=Eo(),Jr=Eo(),rr=Eo(),ec=Eo(),cr=Eo(),Mn=Eo(),s3=Eo(),tc=Eo(),t1=bn(),sc=bn(),o3=bn(),i3=bn(),oc=bn(),n3=bn();function ka(r,e,t,s,o,i){const n=r.b,a=e?n.upperR:n.upperL,c=e?n.foreR:n.foreL,l=e?n.handR:n.handL,f=e?1:-1;i3.copy(n.hip.quaternion).multiply(n.body.quaternion),n3.copy(i3).invert(),Jr.copy(t).sub(n.hip.position).applyQuaternion(oc.copy(n.hip.quaternion).invert()).sub(n.body.position).applyQuaternion(oc.copy(n.body.quaternion).invert()).sub(a.position);const h=c.position.length(),d=l.position.length(),p=E(Jr.length(),.071,h+d-1e-5);Mn.copy(Jr).normalize(),ec.set(f*(.84-i*.43),-.81+i*.31,.99-i*.6),s3.copy(ec).addScaledVector(Mn,-Mn.dot(ec)).normalize();const u=(p*p+h*h-d*d)/(2*p);tc.copy(Mn).multiplyScalar(u).addScaledVector(s3,tt(H(0,h*h-u*u))),rr.copy(Mn).multiplyScalar(p).sub(tc),t1.setFromUnitVectors(cr.copy(c.position).normalize(),tc.normalize()),sc.setFromUnitVectors(cr.copy(l.position).normalize(),rr.normalize().applyQuaternion(oc.copy(t1).invert())),o3.copy(t1).multiply(sc).invert().multiply(n3).multiply(s),a.quaternion.slerp(t1,o),c.quaternion.slerp(sc,o),l.quaternion.slerp(o3,o)}const Ji=.48;function X4(r){const e=E((r-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-q(0,.214,r))+t*(1-.62*q(.523,1,r))}function K4(r){const e=r.phase,t=r.workWeight,s=X4(e),o=E((e-.283)/(Ji-.283)),i=.091*k(C*E((e-.48)/.117)),n=.49*(1-q(0,.247,e)),a=1-o*o+i+q(.563,1,e)*.51-n,c=.101*k(C*a),l=r.b;r.model.updateWorldMatrix(!0,!1);const f=_(a*1.343-.081,.032*s-.135*a,c),h=r.model.worldToLocal(R0.clone());Wo.copy(h).sub(cr.copy(y5).applyQuaternion(_(-.081,.032*s)));const d=rr.set(.283,1.685,-.327);Wo.lerp(d,a),Wo.z-=.162*k(C*a),Wo.x+=.041*k(C*a),ka(r,!0,Wo,f,t,a);const p=Math.atan2(li.x-t3.x,li.z-t3.z)+r.yaw,u=_(-.031,p,.13);Wo.copy(r.model.worldToLocal(rr.copy(li))).sub(cr.copy(ua).applyQuaternion(u)),ka(r,!1,Wo,u,t,0);const m=r.mat.uniforms;m.uGrasp.value.set(.994,B(.18,.917,t)),m.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),m.uFocus.value.set(.0044*t,-.008*t)}const z5=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,S5=`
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
}`;function M5(r,e){if(!r.effects)return;const t=te(216),s=new Ql(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=mn,s.format=Pa,s.minFilter=s.magFilter=Ro,s.needsUpdate=!0;const o=new vt(new Fd(1.62,.752,.7),new Pe({vertexShader:z5,fragmentShader:S5,uniforms:{plume:{value:s},uTime:r.uniforms.uTime,uQuality:r.uniforms.uQuality,uCave:r.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));o.name="铁匠炉 · 火舌",o.position.copy(e.point(0,1.356,1.231)),o.quaternion.copy(e.q),o.renderOrder=-1,r.effects.add(o)}const j5=3880497,as=13019778,za=15983805;function Qs(r,e,t,s,o=.019,i=7762024){r.rod(x(e,t,s-.017),x(e,t,s+.009),o*1.26,o,"steel",i,7)}function a3(r,e,t=.8){for(const s of[-1,1]){const o=[x(s*.08*t,e*.793,0),x(s*.063*t,e*.344,0),x(-s*.008,0,s*.009),x(-s*.042*t,-e*.128,s*.009),x(-s*.035*t,-e*.187,0),x(-s*.018*t,-e*.246,0)];r.tube(o,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}Qs(r,0,0,.018,.017,z0)}function r3(r,e){r.rod(x(0,e*.83,0),x(0,-.073,0),.022,.019,"aged",11895367),r.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])r.box(t*.097,0,0,.022,.079,.073,"glint",7829624);Qs(r,0,0,.036,.012,8415299)}function q5(r){const e=r.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",as);e.box(0,.74,0,1.31,.072,.711,"wood",za),e.box(0,.647,.26,1.106,.111,.048,"aged",as);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const o of[.072,.083])s.ring(0,o,0,.116,.116,.0027,"plain",2705258,20,4);for(const o of[-1,1])s.rod(x(-.162,.099,.02+o*.008),x(.151,.099,.034+o*.008),.005,.003,"wood",za,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}pi(e,0,.78,-.146,.319)}function c3(r,e,t,s,o){const i=r.frame(e,t,s,o);i.cyl(0,.469,0,.242,.073,"aged",za,16),i.cyl(0,.419,0,.201,.043,"timber",as,14);for(let n=0;n<3;n++){const a=n*W/3,c=(l,f)=>x(l*F(a),f,l*k(a));i.rod(c(.214,0),c(.14,.461),.028,.032,"aged",za,7),i.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",as,6)}}function ic(r,e,t,s,o,i){const n=te(4321+Math.round(10381*e)),a=r.frame(e,t,s);a.loft([[0,o*.79],[i*.11,o*.83],[i*.79,o*.99],[i,o],[i,o-.033],[i*.81,o-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*k(l*6),.74+.23*F(l*19)));for(let c=0;c<17;c++){const l=c*W/17;a.rod(x(F(l)*o*.797,0,k(l)*o*.797),x(F(l)*o,i,k(l)*o),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=o*(.821+.185*c);a.ring(0,i*c,0,l,l,.014,"fiber",10384964,20,4)}a.cyl(0,i*.85,0,o*.934,i*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=n()*W,f=Math.sqrt(n())*o*.829,h=o*(.194+n()*.132);a.box(f*k(l),i+.09-.19*f/o+.092*n(),f*F(l),h,h*.72,h*.93,"coal",J(6773850,.46+.85*n()),_(n(),n()*3.14,n()))}}function T5(r){const e=r.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const o of[-1,1])Qs(t,s*.562,.25+.153*o,.303,.013)}t.rod(x(-.72,.26,.016),x(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(x(-1.2,.107,.016),x(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(x(.72,.178,.04),x(1.74,.131,.381),.097,.078,"steel",j5),t.rod(x(.83,.178,.076),x(.96,.171,.117),.104,.098,"glint",Z0),t.rod(x(-.471,.49,.243),x(.571,.505,-.241),.033,.019,"steel",6905942)}function F5(r,e){const t=r.frame(3.14,.16,.46),s=te(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const o=15;for(let i=0;i<o;i++){const n=i*C/o+.003,a=(i+1)*C/o-.003,c=1.537+.044*s(),l=(m,g,v)=>x(g*F(m),1.019+k(m)*g*.847,v),f=.797,h=1.19+.071*s(),d=J(13149059,.62+s()*.51),p=[l(n,f,c),l(n,h,c),l(a,h,c),l(a,f,c)],u=p.map(m=>x(m.x,m.y,.75));t.panel(p[0],p[1],p[2],p[3],"soot",d);for(let m=0;m<4;m++){const g=(m+1)%4;t.panel(p[g],p[m],u[m],u[g],"soot",J(d,m===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let i=0;i<4;i++)for(let n=0;n<18;n++){const a=(n-8.5)*.092+(s()-.5)*.044,c=1.06+.139*i+(s()-.5)*.092,l=.08+.09*s(),f=s()*(1-.513*$(a)),h=f>.61?16745735:f>.443?15813131:6819840;i<3&&t.ball(a,1.045+s()*.069,c,l,.066+s()*.088,l*.72,f>.41?"fire":"light",h,5),(i>1||s()>.49)&&t.box(a,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",J(8877162,.27+.85*s()),_(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let i=0;i<=11;i++)Qs(t,-.97+.175*i,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let i=-3;i<=3;i++)t.box(i*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const i of[-1,1]){t.box(0,.36+.191*i,1.702,.836,.046,.067,"steel",Z0),t.box(i*.404,.36,1.7,.051,.402,.068,"steel",Z0);for(let n=0;n<3;n++)t.box(i*(1.036+.021*s()),.154+.294*n,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let i=0;i<13;i++){const n=1.49-.018*i,a=2.38+i*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let f=0;f<3;f++){const h=n/3-.011,d=(f-1)*n/3,p=i<4?"soot":"slab",u=J(13088670,.71+s()*.46);t.box(d,a,-.413+(n*.45+s()*.04)*l,h,.297,.219,p,u,_((s()-.5)*.043,0,(s()-.5)*.047)),t.box((n*.43+s()*.033)*l,a,-.413+d*.76,.179,.293,h*.76,p,J(u,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const i of[-1,1])t.box(0,6.519,-.413+.54*i,1.29,.129,.204,"soot",11903373),t.box(.546*i,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),M5(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function A5(r,e){const t=r.frame(0,0,-2.51),s=te(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",as),t.box(l,.296,0,.211,.31,.254,"soot",V4),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",as);for(const l of[-4.43,-2.97,.43]){const f=t.frame(l,0,.134),h=l===-4.43?.81:l<0?1.32:1.637;f.box(0,1.83,0,h,1.484,.149,"dark",7552555);for(const d of[-1,1])f.box(0,1.83+d*.764,.091,h+.16,.079,.114,"aged",za),f.box(d*h*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let d=-4;d<=4;d++){const p=f.frame(d*h*.094,0,.138,_(0,0,(s()-.5)*.097));s()>.42?a3(p.frame(0,1.89,0,_(0,0,C+(s()-.5)*.06)),.69+.42*s()):r3(p.frame(0,2.194,.037,_(0,0,C)),.59+s()*.463)}f.box(0,2.187,.104,h+.01,.053,.131,"timber")}}const o=r.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){o.box(l,3.146,.05,.169,.19,6.827,"aged",as),o.beam(x(l,2.457,2.995),x(l,3.121,2.27),.141,.157,"aged",as);for(const f of[2.38,2.57,2.92])Qs(o,l,f,3.142,.023)}for(let l=-1;l<=1;l++)o.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const i=r.frame(-3.03,0,.217);i.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),i.box(0,.633,.062,4.074,1.04,.141,"board",as);for(const l of[.187,1.113,2.797,2.98])i.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])i.box(l,1.62,.086,.137,3.028,.173,"aged",as);i.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const f=-.945+l*.137;i.box(f,1.83,.203,.089,1.263,.076,"aged",J(as,.74+s()*.273)),Qs(i,f,2.31,.25,.007)}const n=i.frame(.071,2.489,.215,_(-.157,0,.012));n.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),n.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)n.box(l*.966,-.107,.121,.077,.333,.031,"steel",Z0),Qs(n,l*.966,-.048,.143,.014);for(const l of[-1,1])r.frame(-3.031+l*1.89,.148,1.18).beam(x(0,.226,.012),x(-l*.43,.843,.037),.096,.087,"aged");const a=r.frame(-2.86,1.15,1.18);a3(a.frame(-1.379,.041,.14,_(C*.48,.537,-.17)),.732),r3(a.frame(1.143,.046,.223,_(C*.5,1.976,0)),.501);for(let l=0;l<4;l++)a.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",J(6648450,.74+.113*l),_(0,-.16+.052*l,0));for(const l of[-1,1])a.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),Qs(a,l*.722,.711,-.29,.013);ic(r,-4.82,.156,1.73,.316,.551),ic(r,-3.272,.139,2.912,.294,.594),ic(r,-4.038,.139,2.858,.24,.487),vn(r,-.39,.147,-1.117,.812,.718,.671),T5(r),q5(r),c3(r,-1.435,.147,2.48,.48),c3(r,1.307,.143,-.334,-.32);const c=r.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const f=.159*(l-2),h=1.51+.51*s();c.rod(x(f,.014,.612),x(f*.51,.14+h,-.673),.018,.022,"steel",6707020,7),c.rod(x(f*.51,.14+h,-.673),x(f*.5,h+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])r.frame(-2.748+l*1.94,2.049,.352).beam(x(0,.813,0),x(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])r.box(.765*l,2.926,3.216,.064,.579,.055,"steel",Z0),Qs(r,.765*l,3.06,3.25,.024);Y4(e,r.frame(0,2.815,3.337,_(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function lr(r,e,t,s,o,i=1,n=.22){const a=te(Math.round(e*3881+t*73)),c=Math.round(e/(i?.218:.289)),l=Math.ceil(t*1.7),f=e/2,h=(u,m,g)=>{const v=Math.pow($(u),4.3),b=(f-n*f*m*m)*u,y=g*t*.5*(1-m),w=o*(.47*m+.53*m*m)+v*(.22+.44*(1-m)**3)*Math.min(e*.153,1.19);return x(b,s+w,y)},d=(u,m,g)=>h(u,m,g);for(const u of[1,-1]){r.frame(0,0,0,0).patch("roof",14409439,c,l,(w,z,S)=>S.copy(d(w*2-1,z,u)),e,t*.63,(w,z)=>.69+z*.14,u<0);const g=(w,z)=>d(w*2-1,z,u);r.patch("dark",16765872,20,6,(w,z,S)=>{S.copy(g(w,z)),S.y-=.115},e,t*.63,void 0,u>0);const v=[],b=[];for(let w=0;w<=c;w++){const z=w/c*2-1;v.push(d(z,0,u).add(x(0,-.125,0))),b.push(d(z,0,u).add(x(0,-.045,u*.027)))}r.tube(v,.099,"timber",14860695,6),r.tube(b,.073,"slab",5660778,6);const y=r.frame(0,0,0,0,0);for(let w=0;w<=c;w++){const z=w/c*2-1,S=w===0||w===c,M=S?.115:.061,j=J(S?7040623:6316645,.71+.55*a()),T=[],A=i?12:6,P=a()-.5;for(let R=0;R<=A;R++)T.push(d(z,R/A,u).add(x(.008*k(P*5+R*2),M*(.34+.199*P),.014*P)));const L=T[0].clone().add(x(.012*P,.007,u*(.141+.057*P)));if(T.unshift(L),y.tube(T,T.map((R,V)=>M*(V===0?1.12:V%2?.937:1.045)),S?"slab":"cap",j,i?7:5),i){const R=L.clone().add(x(0,0,u*.035));y.rod(L,R,M*1.14,M*1.17,"cap",j,9),y.rod(R,R.clone().add(x(0,0,u*.008)),M*.86,M*.86,"plain",J(4144957,.67+.46*a()),8);const V=R.clone().add(x(0,0,u*.016));if(y.rod(R,V,M*.374,M*.339,"cap",9602677,6),w>0){const O=d(z-1/c,0,u),N=[];for(let G=0;G<=4;G++){const Y=C*G/4;N.push(O.clone().add(x(-.087*F(Y),.008-.044*k(Y),u*(.125+.03*P))))}y.tube(N,.014,"cap",J(7565676,.91+a()*.27),4)}}if(w%2===0){const R=d(z,0,u).add(x(0,-.191,-u*.038)),V=d(z,.46,u).add(x(0,-.192,0));y.rod(R,V,.057,.066,"wood",16041620,6)}}for(const w of[-1,1]){const z=[d(w,.28,u),d(w,.11,u),d(w,0,u),d(w,0,u).add(x(.096*w,.16,u*.14))];r.tube(z,[.117,.135,.15,.028],"slab",5858160,8),r.tube(z.map(S=>S.add(x(0,-.146,0))),.081,"dark",15720645,5)}}if(i&&e>5){const u=r.frame(0,0,0,0,0);for(const m of[-1,1]){const g=[];for(let v=0;v<=c;v+=2){const b=d(v/c*2-1,.028,m);g.push(b.clone().add(x(0,-.233,0)));const y=b.clone().add(x(0,-.21,-m*.26)),w=b.clone().add(x(0,-.217,m*.108));u.rod(y,w,.058,.063,"aged",16637370,6),u.rod(w,w.clone().add(x(0,0,.019*m)),.05,.05,"timber",12031593,6)}u.tube(g,.045,"aged",16237464,5)}}const p=[];for(let u=0;u<=22;u++)p.push(d(u/11-1,1,1).add(x(0,.092,0)));r.tube(p,.143,"slab",4805726,8),r.tube(p.map(u=>u.clone().add(x(0,.116,0))),.06,"slab",9147546,7);for(const u of[-1,1]){const m=d(u,1,1);r.tube([m.clone().add(x(-.33*u,.099,0)),m.clone().add(x(0,.14,0)),m.clone().add(x(.25*u,.38,0)),m.clone().add(x(.3*u,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function s1(r,e,t,s,o,i,n,a){const c=r.frame(e,t,s);c.box(0,0,0,o+.18,i+.13,.154,"dark",15389622),c.box(0,0,.085,o,i,.033,n?"paper":"plain",n?14258253:4536878);const l=a===0?16768951:14394226;for(const d of[-1,1])c.box(0,d*i*.5,.13,o+.27,.084,.15,"wood",l),c.box(d*o*.5,0,.12,.092,i,.126,"timber",l);const f=c.frame(0,0,0,0,0),h=Math.max(4,2*Math.round(o/.38));for(let d=1;d<h;d++){const p=o*(d/h-.5);f.box(p,0,.133,d===h/2?.068:.032,i,.051,"wood",l)}for(const d of[-.35,-.22,.22,.35])f.box(0,i*d,.128,o,.029,.05,"wood",l);if(a===1&&o>1.2)for(const d of[-1,1])f.box(d*o*.24,0,.146,.33,.33,.018,"timber",16242859,_(0,0,C*.25))}function P5(r,e,t,s){r.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const o=14926756;for(const i of[-1,1]){const n=r.frame(i*.81,e,t+.09,0);n.box(-i*.398,1.2,0,.8,2.45,.082,"board",o),n.box(-i*.398,1.74,.052,.61,.84,.03,"dark",o);for(let a=1;a<=4;a++)n.box(-i*(.13+.107*a),1.74,.1,.045,.84,.065,"wood",o);for(const a of[.2,1.21,2.28])n.box(-i*.398,a,.077,.812,.1,.079,"wood",o);n.box(-i*.76,1.22,.071,.082,2.33,.09,"wood",o),n.cyl(-i*.62,1.13,.16,.058,.08,"bronze",z0),n.frame(-i*.62,1.078,.185,_(C/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",z0,10,4),r.box(i*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}r.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),r.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function h2(r,e,t,s,o){const i=r.frame(e,t,s);i.box(0,-.12,0,.34,.21,.41,"dark"),i.box(0,.013,o*.12,.6,.126,.71,"wood",14528643),i.box(0,.119,o*.25,.22,.132,.96,"timber"),i.rod(x(0,-.68,.015),x(0,.018,o*.68),.065,.082,"wood",15583903,7);for(const n of[-1,1])i.rod(x(0,-.43,.03),x(n*.43,.065,.06),.044,.074,"wood",15056273,6)}function l3(r,e,t,s,o,i,n){const a=t/2,c=a+.8,l=o===2?.82:1,f=e>8.4?4:3;r.box(0,s+1.39,0,e,2.76,t,"plaster",J(16774620,l)),r.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),r.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let p=0;p<f+1;p++){const u=(p/f-.5)*e;for(const m of[-1,1])r.box(u,s+1.43,m*a,.16,2.86,.17,"timber")}const h=e*.295;i?s1(r,0,s+1.46,a+.065,e*.25,1.6,!1,1):P5(r,s,a+.027);for(const p of[-1,1]){s1(r,h*p,s+1.56,a+.006,e*.22,1.24,p>0||o===1,o);const u=r.frame(p*(e*.5+.01),s,0,p*C/2);u.box(0,1.38,0,.176,2.76,.15,"dark"),u.box(0,2.63,.035,t,.14,.13,"timber"),s1(u,-t*.23,1.56,.01,t*.26,1.02,!1,0),r.box(e*.34*p,s+1.38,-a,.12,2.76,.17,"dark")}s1(r.frame(0,0,0,C),0,s+1.57,a+.02,e*.29,1.15,!1,0),r.box(0,s+2.56,a+.06,e+.29,.18,.214,"dark"),r.box(0,s+2.68,-a,e+.35,.23,.28,"timber"),r.box(0,s+2.69,c,e+.34,.23,.235,"timber"),r.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const d=[-e*.49,-e*.157,e*.157,e*.49];for(const p of d)r.cyl(p,s+1.35,c,.113,2.76,"timber",16113605,10,.105),r.cyl(p,s+.14,c,.178,.31,"slab",13025453,8,.165),r.cyl(p,s+.36,c,.132,.114,"metal",Z0,8),n&&h2(r,p,s+2.62,c,1);if(i===1){r.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const p of[.21,.87])r.box(0,s+p,c-.04,e+.12,.082,.118,"wood");for(let p=0;p<e/.36;p++)r.box(-e/2+.18+p*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(n||i===0)for(const p of[-1,1])yi(r,p*(e*.15+.33),s+2.14,c+.043,.6,o===1)}function Z4(r,e,t,s,o,i){const n=e*.5,a=t*.5;for(const c of[-1,1]){const l=(f,h)=>{const d=(1-Math.abs(f))*h;return x(c*n*(1-i*d*d),s+o*(.36*d+.61*d*d)+.01,f*a)};r.patch("dark",16311238,12,3,(f,h,d)=>d.copy(l(f*1.999-.999,h)),t,o,void 0,c===1);for(const f of[-1,1]){const h=Array.from({length:8},(d,p)=>l(f*(1-p/7),1));r.tube(h,.111,"wood",15584679,6)}r.box(n*c,s+.1,0,.21,.24,t+.24,"timber")}}function L5(r,e,t){const{x:s,z:o,w:i,d:n,y:a,rot:c,type:l}=e,f=r.frame(s,a,o,c),h=Math.hypot(s,o)<21,d=l===1,p=n*.5+.77;f.box(0,-.81,.31,i+.52,2.14,n+1.63,"wall",14341578),f.box(0,.31,.31,i+.62,.16,n+1.74,"slab");for(let b=0;b<2;b++)f.box(0,.07+b*.133,p+1.13-b*.34,2.51,.18,.66,"granite",12631745);if(l3(f,i,n,.39,l,0,h),d){const b=f.frame(0,0,.18);lr(b,i+1.61,n+2.75,3.13,.91,0,.13),f.box(0,3.64,0,i-.04,1.1,n-.04,"board"),l3(f.frame(0,0,.09),i-.37,n-.25,4.1,l,1,!1)}const u=d?6.8:3.13,m=1.7+.25*l+n*.044,g=f.frame(0,0,.29);Z4(g,i-.068,n+.43,u-.012,m+.15,.18),lr(g,i+1.75,n+2.89,u+.01,m,h?1:0,d?.23:.115);const v=t%2===0?1:-1;t%3===1?sr(f,v*i*.32,.39,p-.27,6):(xi(f,v*i*.31,.39,p-.16,.31,.63),pi(f,v*i*.39,.39,p-.27,.94,!0)),pi(f,-v*i*.33,.39,p-.18,.88,t%3===0),t%2===0&&vn(f,-v*i*.24,.39,p-.32,.5,.45,.47),l===1&&(f.box(-i*.24,u+1.47,-.6,.72,3,.72,"brick"),f.box(-i*.24,u+2.94,-.6,.86,.18,.86,"slab"))}function C5(r,e,t){const s=r.frame(e.x,e.y,e.z,e.rot),{w:o,d:i}=e,n=i*.5;s.box(0,-.4,0,o+.64,1.08,i+.94,"slab"),s.box(0,1.65,-n+.12,o,3.07,.27,"plaster");for(const f of[-1,1]){s.box(f*o*.5,1.73,-.72,.22,3.14,i-1.44,"plaster"),s.box(f*o*.5,.44,-.72,.37,.75,i-1.37,"brick"),s.box(f*o*.5,3.1,0,.25,.32,i+.77,"timber"),s.box(0,3.18,f*n,o+.74,.28,.32,"timber");for(const h of[-o/2,-1.68,1.68,o/2])s.cyl(h,1.7,n*f,.138,3.18,"timber",15913143),s.cyl(h,.26,n*f,.226,.39,"slab",V4,8,.199),h2(s,h,3.1,n*f,f)}for(let f=0;f<14;f++)s.box(-o/2+.17+f*.754,3.21,0,.17,.136,i+.8,"dark");Z4(s,o,i,3.16,2.4,.18),lr(s,o+2.12,i+2.26,3.23,2.32,1,.14),F5(s,t),A5(s,t);const a=te(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(x(-.307,.997,0),x(-.71,1.058,0),.095,.021,"steel",6841960,16),c.box(.06,1.1017,0,.742,.0195,.311,"glint",8223352);for(const f of[-1,1]){c.box(.06,1.097,f*.154,.74,.013,.013,"metal",6841957,_(C/4));for(const h of[-.26,.374])c.cyl(h,1.111,f*.118,.013,.001,"metal",4538169,12),c.cyl(h,1.111,f*.118,.008,.0016,"steel",6578007,6)}k5(c),xi(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const f of[-1,1])for(const h of[-1,1])l.box(f*1.66,.48,h*.38,.141,.93,.141,"dark");for(let f=0;f<5;f++)l.box(-1+.145*f,1.041,-.02,.126,.084,.73,"metal",5527652);for(let f=0;f<5;f++)Tu(l,f*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),vn(l,.86,.119,0),sr(s,-3.65,.13,2.35,6),sr(s,-4.64,.13,2.43,4),xi(s,-2.55,.05,3.7,.44,.73,!0);for(let f=0;f<7;f++){const h=W*f/7;s.rod(x(-2.55+.1*k(h),.3,3.7+.1*F(h)),x(-2.55+.48*k(h),1.29+a()*.52,3.7+.48*F(h)),.023,.016,"metal",Z0,6)}for(let f=0;f<7;f++)s.box(-.23,.19+.08*f,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),yi(s,-1.31,2.61,3.28,.72),yi(s,1.28,2.61,3.28,.72)}function J4(r,e,t,s=!1){const o=s?.76:1.93;for(const i of[-1,1]){const n=i*e*.5;r.box(n,.13,0,.623,.43,.788,"granite"),r.box(n,.48,0,.56,.344,.646,"wall"),r.box(n,.721,0,.62,.14,.72,"granite"),r.cyl(n,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const a of[.87,1.13,t-.56])r.cyl(n,a,0,.186,.085,"metal",Z0);h2(r,n,t,0,i),r.rod(x(n,t-1,0),x(n-i*.69,t-.28,0),.08,.079,"wood"),s||yi(r,n-i*.43,t-.99,.3,.91,!0)}if(r.box(0,t-.29,0,e+1.05,.23,.355,"wood"),r.box(0,t+.036,0,e+1.37,.22,.37,"timber"),r.box(0,t+.081,0,e+1.26,.04,.39,"bronze",z0),!s){r.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const i of[-1,1])r.box(0,t-.362+i*.366,.29,e*.51,.036,.026,"bronze",z0);for(const i of[-1,1])r.box(i*e*.277,t-.355,.247,.254,.254,.06,"bronze",z0,_(0,0,.785))}lr(r,e+(s?1.01:2.05),o+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function D5(r,e,t){const s=new _e;for(const[o,i]of Po.entries())if(i.type===3){C5(s,i,r);const n=s.frame(i.x,i.y,i.z,i.rot),a=(c,l,f,h,d)=>{const p=n.point(c,0,l);t.box(p.x,p.z,i.y-.15,f,h,d+.15,i.rot)};a(0,-1.84,i.w,2.4,3.23),a(3.34,.44,3.06,4.22,3),a(-3.23,1.22,4.04,4.82,1.87),a(-.38,2.17,1.04,1.68,.75),a(.373,.94,1.814,.852,1.68),a(2.47,4,.78,.72,1.12),a(4.18,4.03,1,.95,.73),a(-2.55,3.7,.91,.91,1.5);for(const c of[-i.w/2,-1.68,1.68,i.w/2])a(c,i.d*.5,.3,.3,3);t.box(i.x,i.z,i.y+2.86,i.w+1.55,i.d+1,1.42,i.rot)}else{L5(s,i,o);const n=s.frame(i.x,i.y,i.z,i.rot).point(0,0,.425);t.box(n.x,n.z,i.y-1.14,i.w+.33,i.d+1.38,i.type===1?8.3:4.9,i.rot),t.box(i.x,i.z,i.y+2.83,i.w+1.45,i.d+2.19,i.type===1?4.31:1.28,i.rot)}s.finish(r,e,"石井村")}const ui=12499372,O1=10198164;function R5(r){r.box(0,.013,0,.48,.249,.48,"slab",ui),r.box(0,.195,0,.413,.13,.413,"granite",10394767),r.box(0,.66,0,.328,.86,.329,"granite",13092026),r.box(0,1.053,0,.383,.112,.388,"slab",O1),r.box(0,1.148,0,.454,.1,.46,"granite",ui),r.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),r.ball(0,1.293,0,.138,.113,.138,"granite",ui,9)}function V5(r,e,t,s){const o=te(703),i=e[0].clone().lerp(e[e.length-1],.5),n=e[0].distanceTo(i),a=Ne(e[0].z-i.z,i.x-e[0].x),c=r.frame(i.x,0,i.z,a),l=p=>{const u=c.point(E(p,-n,n),0,0);return et(u.x,u.z).y},f=(p,u,m)=>x((6.53+.63*u)*F(p),6.472+(3.88+.689*u)*k(p),m),h=23;for(let p=0;p<h;p++){const u=C*p/h+.0013,m=C*(p+1)/h-.0013,g=J(12435122,.68+o()*.37),v=t-.047+o()*.03;c.panel(f(u,0,-v),f(u,0,v),f(m,0,v),f(m,0,-v),"granite",J(g,.42));for(const b of[-1,1]){const y=v*b,w=f(u,1,y),z=f(m,1,y);c.panel(f(u,0,y),w,z,f(m,0,y),"granite",g);const S=l(w.x),M=l(z.x),j=b*(t-.19);c.panel(x(w.x,w.y-.07,j),x(z.x,z.y-.07,j),x(z.x,M-.22,j),x(w.x,S-.22,j),"brick",J(12236460,.7+o()*.2)),c.panel(w,z,x(z.x,z.y,j),x(w.x,w.y,j),"moss",10724476),o()<.58&&c.ball(w.x,w.y,y,.35,.11+.12*o(),.14,"moss",9020002,7,_(.02,.11,(u-C/2)*.52))}}for(const p of[-1,1]){c.box(p*(n+7.02)/2,7.41,0,n-7.02,3.99,2*t-.27,"wall",10264214),c.box(p*(n+.82),7.69,0,1.77,3.31,t*2-.23,"brick",O1);for(const u of[-1,1])c.box(p*7.56,7.14,u*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(p*7.5,7.89,u*(t-.184),1.56,.21,.61,"slab",ui)}const d=34;for(let p=0;p<d;p++){const u=((p+.5)/d-.5)*2*n,m=l(u),g=2*n/d,v=c.point(u,m,0);s.tread(v.x,v.z,m+.009,g,t*2-.07,a);const b=.39+o()*.24,y=t*2-.069;c.box(u,m-.249,0,g+.004,.21,y-.14,"brick",O1);for(const w of[-1,1]){const z=y*(w<0?b:1-b)-.012;c.box(u,m-.112,w*(y-z)*.5,g-.008,.242,z,"slab",J(13289398,.82+o()*.26)),c.box(u,m+.04,w*(t-.155),g-.014,.378,.35,"granite",J(13157302,.8+o()*.28))}}for(const p of[-1,1]){const u=p*(t-.159);for(let m=0;m<=8;m++){const g=(m/4-1)*n,v=l(g);if(R5(c.frame(g,v,u)),m>0){const b=g-n/4,y=l(b),w=(b+g)*.5,z=c.frame(w,(y+v)/2,u,_(0,0,Ne(v-y,g-b))),S=ce(g-b,v-y);z.box(0,.819,0,S,.192,.182,"granite",ui),z.box(0,.906,0,S,.069,.207,"slab",14209989),z.box(0,.287,0,S,.148,.183,"granite",ui);for(let M=-1;M<=1;M++)z.box(M*.49,.53,0,.117,.43,.123,"granite",O1)}}}}function ns(r,e){const t=r[H(0,e-1)],s=r[ee(r.length-1,e+1)],o=Ne(t.z-s.z,s.x-t.x),i=r[e];return{p:i,rot:o,d:x(k(o),0,F(o)),at:(n,a=0)=>x(i.x+n*k(o),i.y+a,i.z+n*F(o))}}function qi(r,e,t,s,o=.13,i=4){for(let n=0;n<i;n++)r.ring(e,t+n*.032,s,o,o,.021,"fiber",J(12952689,.75+.22*F(n*3)),9,4)}function E5(r,e,t,s,o){const i=s==="rope",n=s==="board",a=!i&&!n,c=te(i?655:352),l=e.length-1,f=e.slice(1).reduce((m,g,v)=>m+g.distanceTo(e[v]),0),h=Math.round(f/(a?.329:i?.298:.314)),d=(m,g)=>{const v=E(m/h)*l,b=ee(l-1,Math.floor(v));return ns(e,b).at(g).lerp(ns(e,b+1).at(g),v-b)};for(let m=0;m<h;m++){const g=i?.112:.145,v=t+c()*.119,b=t+c()*.112,y=i?.058:.009,w=[d(m+y,-v),d(m+1-y,-v),d(m+1-y,b),d(m+y,b)],z=c()*.015;w.forEach(j=>j.y+=z);const S=w.map(j=>j.clone().add(x(0,-g,0))),M=J(i?14337181:14927512,.66+.48*c());r.panel(w[3],w[0],w[1],w[2],"wood",M),r.panel(S[0],S[3],S[2],S[1],"timber",M);for(let j=0;j<4;j++){const T=(j+1)%4;r.panel(S[j],S[T],w[T],w[j],"wood",J(M,.75))}if(!i)for(const j of[-1,1]){const T=d(m+.48,j*(t-.34));r.cyl(T.x,T.y+z+.005,T.z,.024,.012,"metal",Z0,6)}}const p=i?2:a?4:5,u=Array.from(new Set([...Array.from({length:Math.floor(l/p)+1},(m,g)=>g*p),l]));for(const m of[-1,1]){const g=(t-.131)*m;if(i){for(const v of[g,g*.44])r.tube(e.map((b,y)=>ns(e,y).at(v,-.179)),.092,"fiber",9532242,8);for(const v of[1.09,.52])for(let b=0;b<(v>1?3:1);b++)r.tube(e.map((y,w)=>{const z=v+1.17*($(w/l-.5)*2)**5;return ns(e,w).at(g*1.07+.032*F(b*W/3+w*1.6),z+.032*k(b*W/3+w*1.6))}),v>1?.036:.021,"fiber",b===1?9990473:13281658,6)}else for(const v of[g,g*.49])r.tube(e.map((b,y)=>ns(e,y).at(v,-.27)),.157,"timber",12952958,8);for(let v=0;v<u.length;v++){const b=u[v],y=ns(e,b),w=r.frame(y.p.x,y.p.y,y.p.z,y.rot);if(i){const z=1.09+1.17*($(b/l-.5)*2)**5;w.rod(x(0,-.242,g),x(0,z+.043,g*1.07),.028,.026,"fiber",12096874,7),qi(w,0,z-.04,g*1.07,.069,3),qi(w,0,-.224,g,.104,3),v%7===0&&b>3&&b<l-4&&w.frame(0,z-.116,g*1.07).patch("linen",10893344,3,8,(M,j,T)=>T.set((M-.5)*.15+.21*j,-j*.42,j*.14+.024*k(j*7)),.15,.41)}else{if(m===1&&(w.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),n&&(w.rod(x(0,-.486,t*.95),x(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),w.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),w.rod(x(0,-.44,-t*1.07),x(0,-2.47,-t*2.1),.117,.14,"timber"))),a&&b>0&&b<l&&(w.cyl(0,-2.21,g,.167,4.25,"wood",13020290,9),w.cyl(0,-2.255,g,.182,.53,"timber",6051912,9),w.rod(x(0,-.34,g),x(0,-2.29,-g),.077,.084,"timber",15843971,7)),w.box(0,.323,g,.177,1.798,.177,"wood",J(15980473,.86+.14*c())),w.box(0,1.211,g,.214,.085,.203,"timber",14268296),qi(w,0,.872,g,.124,5),qi(w,0,.056,g,.117,3),v){const z=ns(e,u[v-1]);for(const S of[.489,.989])r.rod(z.at(g,S),y.at(g,S),S<.5?.057:.084,S<.5?.058:.081,"wood",14859667,8)}n&&m===1&&v%10===3&&(w.cyl(0,1.73,g,.072,1.89,"wood",13151873,9),w.rod(x(0,2.56,g+.33),x(0,2.56,g-.63),.049,.054,"wood"),yi(w,0,2.026,g-.397,.74,!0))}}}if(i)for(const m of[0,l]){const g=ns(e,m),v=r.frame(g.p.x,g.p.y,g.p.z,g.rot);J4(v.frame(0,-.088,0,C/2),t*2+.07,3.86,!0);for(const b of[-1,1]){const y=b*(t+.036);qi(v,0,1.932,y,.179,9);const w=g.at(y);o.disk(w.x,w.z,.25,w.y-.35,4);const z=m?1:-1;v.cyl(z*1.9,.52,y*1.72,.157,1.48,"wood",14730904,8),qi(v,z*1.9,1,y*1.72,.164),v.rod(x(0,2.14,y),x(z*1.9,1.06,y*1.72),.049,.055,"fiber",12098415)}}}function B5(r,e){const t=te(990);for(const s of Lo){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const o=O0(s,s.name==="north"?.54:.486);for(let i=1;i<o.length-1;i++){const n=o[i],{x:a,z:c}=n;if(ce(a,c)<17.6||et(a,c,.55))continue;const l=(o[i+1].y-o[i-1].y)*.5;if($(l)<.065&&qe(a*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&a<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const f=ve(a,c),h=ns(o,i).rot,d=r.get(a,c).frame(a,f,c,h),p=s.width*(.83+t()*.085),u=(n.distanceTo(o[i-1])+n.distanceTo(o[i+1]))*.5,m=t()>.58?1:t()*.97-.49;for(const[g,v]of[[-1,m],[m,1]]){if(g===v)continue;const b=J(13618878,.72+.35*t()),y=p*(v-g),w=p*(v+g)*.5,z=.297+t()*.06,S=d.point(0,-.115+z*.5,w);d.box(0,-.115,w,u+.056,z,y-.013,"slab",b,_(t()*.01,0,l*.052)),e.tread(S.x,S.z,S.y,u+.056,y,h)}if(i%3===0&&s.name==="north")for(const g of[-1,1])d.box(0,.027,g*(p+.12),u*2.68,.31,.292,"granite",J(11316898,.69+t()*.34),_(.04,0,Ne(l,u)))}}}function U5(r,e,t){const s=new _e;for(const{name:n,path:a,w:c}of Xl){n==="stone"?V5(s,a,c,t):E5(s,a,c,n,t);for(const l of[-1,1]){const f=l*(c-.138);for(let h=0;h<a.length-1;h++)t.wall(ns(a,h).at(f),ns(a,h+1).at(f),.202,1.14)}s.finish(r,e,"山径 · "+n)}const o=s.frame(Ga.x,ve(Ga.x,Ga.z)-.118,Ga.z,.281);J4(o,6.19,4.86),Y4(r,o.frame(0,4.49,.336),"石井村",2.98,.79);for(const n of[-1,1]){const a=o.point(n*3.095,0,0);t.disk(a.x,a.z,.429,a.y-.48,5.45);const c=o.frame(n*3.1,0,0);c.rod(x(0,.77,1.056),x(0,3.303,0),.162,.149,"timber"),c.rod(x(0,.77,-1.056),x(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",ui)}s.finish(r,e,"山门");const i=new Qh(42);B5(i,t),i.finish(r,e,"青石阶")}function h3(r,e,t,s,o,i,n,a,c,l){const f=r.frame(e.x,e.y,e.z,_(s,t,o),5),h=.22+.11*F(c);f.patch("vines",J(a,.88+.19*k(c)),l?8:4,l?7:5,(d,p,u)=>{const m=d*2-1,g=$(m),v=Math.pow(H(.002,k(p*C)),l?.45:.65),b=l?.87+.13*F((p-.3)*C*5.92):.95+.05*F(13*p),y=m*n*v*b*(l?1.29-.66*p:.9+.27*p),w=i*(h*k(C*p)-.11*p*p+.12*g*v+.058*k(c+6.12*p)*m),z=i*(p+(l?.133:.053)*g*v*(1.41*p-.91)+.05*m*v);u.set(y,w,z)},1,1,(d,p)=>(.61+.47*p)*(.83+.27*$(2*d-1)+.34*+(d===.5)),!0),f.shape("vines").fasten(f.at,i,4)}function G5(r,e,t,s){const o=r.frame(e.x,e.y,e.z,_(.19*F(t),t,.12*k(t))),i=.63+s*.55;o.tube([x(),x(.013*i,-.06*i,0),x(0,-.102*i,.01*i)],[.009,.01,.016],"wood",8623171,6),o.loft([[-.374,.006],[-.364,.048],[-.334,.073],[-.3,.08],[-.26,.066],[-.211,.037],[-.18,.046],[-.15,.051],[-.126,.046],[-.105,.021],[-.101,.007]].map(([n,a])=>[n*i,a*i,a*i,n*n*.17*i,.011*i]),"produce",s<.68?9938249:14520633,12,(n,a,c)=>(n.x+=.003*k(a*7),(.788+.258*F(a*5)*F(a*3))*(c<2?.84:1))),o.ball(.023*i,-.374*i,.01*i,.013,.006,.012,"dark",9269821,5)}function O5(r,e,t,s){const o=r.frame(e.x,e.y,e.z,_(-.44,t,.3));for(let i=0;i<5;i++){const n=i*W/5;o.ball(s*.031*F(n),s*.031*k(n),.015,s*.031,s*.021,.018,"plain",i%2?16438650:15840047,5,_(0,0,n))}o.ball(0,0,.017,.018,.016,.022,"plain",13397011,6)}function W5(r,e,t,s){const o=te(s),i=Math.floor(e/.56),n=[7244602,8425556,5668929,2639910,6717499];for(let l=0;l<i;l++){const f=-e*.5+.44+l*.55;r.box(f,.131,0,.35,.1,t-.23,"bark",8611922);for(let h=0;h<Math.floor(t/.62);h++){const d=-t/2+.43+h*.58,p=.176+o()*.141;for(let u=0;u<8;u++){const m=2.397*u+o()*.4;h3(r,x(f,.18,d),m,-.17-u*.179,o()*.34-.17,p*(1.06-.045*u),p*(.226+o()*.16),u>5?10137427:n[Math.floor(o()*5)],m+l,!1)}}}const a=r.frame(0,0,-t*.28);for(const l of[-.48,-.19,.19,.48]){a.cyl(l*e,1,0,.04,2.36,"wood",15849620,8,.031);for(let f=0;f<7;f++)a.cyl(l*e,.29*f+.224,0,.042,.015,"dark",14794113,8)}for(const l of[.83,1.43,2.03]){a.rod(x(-e*.54,l,0),x(e*.54,l,0),.034,.035,"wood");for(const f of[-.48,-.19,.19,.48]){a.ring(f*e,l+.04,0,.044,.044,.01,"fiber",13611125,8,4),a.ring(f*e,l-.04,0,.044,.044,.01,"fiber",12031852,8,4);for(const h of[-1,1])a.rod(x(f*e-.05,l+.054*h,.034),x(f*e+.05,l-.055*h,.034),.01,.011,"fiber",12098152,5)}}const c=Math.max(6,Math.round(e/.417));for(let l=0;l<c;l++){const f=e*((l+.5+o()*.28)/c-.5),h=[],d=o()>.5?1:-1,p=W*o();for(let g=0;g<20;g++){const v=ee(1,g/15),b=B(.184,2.092,v)+.052*k(g*1.13+p),y=f+.121*k(p+g*.46)+.036*F(g*1.496)+d*.079*H(g-15,0),w=.049*k(p+g*.83)+.035,z=x(y,b,w);if(h.push(z),g<3||g>5&&g<13&&o()<.36)continue;const S=o()>.38?1:-1,M=g*2.395+p,j=z.clone().add(x(.128*F(M),.03+o()*.074,S*(.07+.074*o())));a.tube([z,j],[.007,.0039],"plain",7504949,4);const T=.145+o()*.183;if(h3(a,j,(S>0?0:C)+.83*F(M),o()*.76+.34,.56*k(M),T,T*(.43+o()*.24),n[Math.floor(o()*n.length)],M,!0),o()<.142&&O5(a,j,M,.54+o()*.46),g===6||g===15){const A=[];for(let P=0;P<17;P++){const L=W*P/7,R=.024-P*83e-5;A.push(z.clone().add(x(d*P*.011,.11*P/16+R*k(L),R*F(L))))}a.tube(A,.0021,"plain",9935672,3)}}if(a.tube(h,h.map((g,v)=>.014-53e-5*v),"plain",6910005,5),l%3===1)continue;const u=h[9+Math.round(o()*8)],m=u.clone().add(x(.072,-.043,.136));a.tube([u,m],[.008,.011],"plain",7901489,5),G5(a,m,l*.63,o())}}function f3(r,e,t,s,o,i,n,a,c,l,f=.013){const h=te(l);r.shape(a);for(let d=0;d<i;d++){const p=W*(d+n)/i+.004/e,u=W*(d+n+1)/i-.004/e,m=J(c,.67+h()*.562),g=(h()-.5)*.014,v=e+g,b=s+o+g,y=(j,T,A)=>x(k(j)*T,A+k(j*42.7+n)*.004,F(j)*T),w=j=>[[p+j/e,t+j],[p+j/e,v-j],[u-j/e,v-j],[u-j/e,t+j]],z=[w(.003),w(.003),w(f)],S=[s,b-f,b];for(let j=0;j<4;j++){const T=(j+1)%4;for(let A=0;A<2;A++){const P=(L,R)=>y(z[R][L][0],z[R][L][1],S[R]);r.panel(P(j,A),P(T,A),P(T,A+1),P(j,A+1),a,m,void 0,void 0,A===0?.82:.96)}}const M=z[2].map(([j,T])=>y(j,T,b));r.panel(M[0],M[1],M[2],M[3],a,m)}}function H5(r){const e=r.frame(0,12,0);Q4(e);const t=te(63);for(let s=0;s<53;s++){const o=W*t(),i=F(o)*1.491,n=k(o)*1.491;(t()<.51||n<.1)&&e.ball(i,.09+t()*.11,n,.05+t()*.094,.02+t()*.1,.081,"moss",11385969,7)}for(let s=0;s<7;s++)f3(e,2.14+s*.58,1.56+s*.58,-.036,.088-s*.0047,22+5*s,s%2*.5,"flagstone",s===5?12039852:13288885,s*47,.012);f3(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let s=0;s<144;s++){const o=W*t(),i=1.51+t()**1.71*.33,n=F(o)*i,a=k(o)*i,c=.023+t()**2*.105;e.ball(n,.039+t()*.046,a,c,c*(.28+t()*.34),c*.78,"moss",J(12632965,.52+t()*.7),5)}}function d3(r,e,t,s,o,i,n,a){const c=r.frame(e,i,t,n),l=te(p3(e,t));a.box(e,t,i-.18,s,o,.93,n,!1),c.box(0,.04,0,s,.22,o,"bark",7690814);for(let f=0;f<4;f++){const h=c.frame(0,0,0,f*C/2),d=f%2===0?s:o,p=f%2===0?o:s;h.box(0,.13,p/2,d+.12,.23,.131,"wood",14003840);for(const m of[.41,.66])h.rod(x(-d*.53,m,p*.5),x(d*.53,m+.022,p*.5),.027,.031,"wood");const u=Math.ceil(d/.6);for(let m=0;m<=u;m++){const g=(m/u-.5)*d;h.cyl(g,.42,p*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const v of[.42,.67])h.cyl(g,v,p*.5,.059,.06,"fiber",14463355,6)}}W5(c,s,o,p3(e,t))}function p3(r,e){return Math.floor(r*1241+e*291)}function N5(r,e,t,s,o){const i=r.frame(e,12,t,s);o.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const f of[-1,1])for(const h of[-1,1])i.box(f*1.24,.49,h*.419,.12,.96,.12,"timber"),h<0&&i.cyl(f*1.31,1.15,h*.5,.064,2.49,"wood",13871222,7);i.box(0,.905,0,2.94,.115,1.18,"board"),i.box(0,2.29,-.49,2.98,.081,.087,"timber");const n=(f,h,d)=>{const p=.049*(1-(f*2-1)**2);return d.set((f-.5)*3.13,2.344-h*.302+.014*F(f*26)-p-.069*k(h*C),-.71+h*1.51)},a=i.frame(0,0,0,0,5);for(const f of[-1,1]){const h=x(1.411*f,2.047,.8),d=x(f*1.31,2.28,-.5);i.rod(d,h,.039,.034,"wood",14663818,8),i.rod(x(f*1.31,1.482,-.5),x(f*1.372,2.11,.294),.024,.03,"wood",14333569,7),i.cyl(f*1.31,2.264,-.5,.073,.11,"fiber",13144665),i.rod(h,x(f*1.527,2.013,.8),.041,.044,"dark",15515266,8),qu(i,x(f*1.35,1.966,.78),x(f*1.313,1.251,-.492),.007,5)}i.rod(x(-1.53,1.992,.779),x(1.53,1.992,.779),.03,.03,"wood",11903082,9);const c=10644290;i.patch("linen",c,27,11,n,3.13,1.58,(f,h)=>.721+.092*F(f*23)+.193*h);for(let f=0;f<11;f++){const h=a.frame(0,0,0),d=f/11,p=f===0||f===10;h.patch("awning",p?5456685:J(c,.75+.165*F(f)),10,8,(u,m,g)=>{n(d+u/11,1,g),g.y-=m*(.121+.05*k(C*u)+.012*F(f*7.35)),g.z+=m*(.036*k(2.71*u+f*2.47)+.033)},.282,.184,(u,m)=>m===.75?1.91:m===.875?.53:.83+.18*m),h.shape("awning").drape(11,.176)}const l=te(14523);for(const f of[-1.33,1.28]){const h=x(f,1.987,.292),d=.45+.08*l();i.rod(h,h.clone().add(x(0,-d,0)),.005,.006,"fiber");for(let p=0;p<18;p++){const u=p*2.39,m=d*p/18,g=.84+l()*.43,v=h.clone().add(x(.04*F(u),-m,.04*k(u)));i.rod(h.clone().add(x(0,-m+.037,0)),v,.006,.005,"wood",9996354,4,!1);const b=J(l()<.77?11874844:8270357,.713+.43*l()),y=[v,v.clone().add(x(.03*F(u),-.037*g,.03*k(u))),v.clone().add(x(.051*F(u),-.084*g,.054*k(u))),v.clone().add(x(.047*F(u),-.14*g,.049*k(u)))];i.tube(y,[.009,.02,.014,.0022],"produce",b,6)}}B1(i,-.9,.98,.11,.36,.16,10364434),B1(i,.01,.98,.08,.36,.14,15840574),B1(i,.913,.98,.1,.36,.24,7310134),vn(i,-.73,0,.1),pi(i,.47,0,.091,1.24,!0),xi(i,1.76,0,.14,.36,.86)}function $5(r,e,t){const s=new _e;H5(s),n5(r,e),t.finish=(p,u)=>{const m=ce(p,u);return m>=1.56&&m<6.2?12.052-Math.floor((m-1.56)/.58)*.0047:m>6.42&&m<6.79?12.036:t.support(p,u)},t.disk(0,0,1.56,11.68,1.41,!1);for(const p of[-1,1])t.disk(p*1.25,0,.144,12,2.66,!1);d3(s,-9.5,2.36,4.11,2.82,12,-.34,t),d3(s,12.67,5.55,3.45,2.48,12,.31,t),N5(s,-7.66,-6.41,.17,t),_r(s,-11.17,-3.25,12,2.91,1.93,1.27),_r(s,20.26,-.12,11.92,2.88,1.95,-.32),_r(s,6.4,18.14,11.91,3.37,1.94,-1.28);const o=s.frame(14.06,12,-5.94,-.16);sr(o,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),vn(s,14.04,12,-4.71,.87,.55,.72),pi(s,13.25,12,-4.61,1.1,!0);const i=s.frame(-5.35,12,-6.97,.13);xi(i,0,0,0,.47,.83),xi(i,.22,0,.77,.35,.64),B1(i,0,.846,0,.39,.159,15649925);const n=s.frame(-4.23,12,9.19,-.29);n.box(0,.537,0,1.09,.15,1.49,"board");for(const p of[-1,1]){const u=n.frame(p*.666,.5,0,_(0,0,C*.5));u.cyl(0,0,0,.112,.281,"wood",14925966),u.ring(0,0,0,.484,.484,.049,"wood",13150337),u.ring(0,0,0,.524,.524,.021,"metal",Z0);for(let m=0;m<6;m++){const g=m*C/6,v=k(g)*.47,b=F(g)*.47;u.rod(x(-v,0,-b),x(v,0,b),.017,.016,"wood")}n.rod(x(.379*p,.5,-.667),x(.44*p,.22,2.23),.046,.04,"wood"),n.box(p*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),n.box(0,.757,-.692,1.08,.39,.072,"wood"),n.box(0,.737,.692,1.08,.32,.072,"wood"),pi(n,-.21,.61,-.284,.9,!0),pi(n,.23,.61,-.231,.798,!0);const a=s.frame(7.21,12,4.64,1.11);for(const p of[-1,1])a.box(.92*p,.27,0,.22,.56,.56,"slab");a.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[p,u,m]of c){const g=ve(p,u);if(t.blocked(p,u,g+.2,.33,2.8)||ce(p,u)>12&&xe(p,u)>.27)continue;const v=s.frame(p,g,u,m);v.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),v.box(0,1.42,0,.146,2.81,.156,"timber",14269843),v.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),v.rod(x(.025,2.19,0),x(.36,2.66,0),.039,.039,"dark",16110233,6),v.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let b=0;b<4;b++)v.ring(0,2.47+b*.031,0,.102,.099,.016,"fiber",13478512,7,4);yi(v,.565,2.096,0,.806,ce(p,u)>27),t.disk(p,u,.168,g-.12,2.96)}const l=te(364),f=s.frame(0,0,0,0,0),h=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function d(p,u){const m=J(h[Math.floor(l()*h.length)],.67+l()*.59),g=p.shape("plain"),v=p.push(g,0,.004,0,.5,.5,m,.75);for(let b=0;b<=20;b++){const y=b===20?0:b,w=y<19?(y-9)*.243:C,z=u*(y===19?.17:y%4===1?1-$(y-9)*.04:y%2===0?.64-$(y-9)*.032:.256),S=k(w)*z,M=F(w)*z,j=p.push(g,S,.003+$(S)*.13+M*.051,M,S/u,M/u,m,b%2===0?.72:1.16);b&&g.idx.push(v,j-1,j)}}for(let p=0;p<101;p++){const u=W*l(),m=1.074+.429*l();k(u)<-.53&&l()>.32||d(f.frame(F(u)*m,13.064+l()*.008,k(u)*m,l()*W),.038+.054*l())}Iu(r,s.finish(r,e,"古井 · 村心广场"))}const zl=48,u3=["twig","stem","blade","pinna","leaf","petal","pollen","spike","lobe","needle","cane","floret","spray","crown"];function jr(r,e=!1,t=!1,s=!1){const o=new e0;let i=0,n=0;for(const{s:p,key:u}of r.buckets.values()){if(u3.indexOf(u)<0)throw Error("Unknown organ "+u);i+=p.start,n+=p.idx.length}const a=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i*3),f=i>65535?new Uint32Array(n):new Uint16Array(n);let h=0,d=0;for(const{s:p,key:u}of r.buckets.values()){const m=u3.indexOf(u);a.set(p.p,h*3),c.set(p.c,h*3);for(let g=0;g<p.idx.length;g++)f[d++]=h+p.idx[g];for(let g=0;g<p.start;g++){const v=(h+g)*3;l[v]=p.uv[2*g],l[v+1]=p.uv[2*g+1],l[v+2]=t?-1-m:m+(s?zl:e?16:0)}h+=p.start}return o.setAttribute("position",new Tt(a,3)),o.setAttribute("color",new Tt(c,3)),o.setAttribute("veins",new Tt(l,3)),o.setIndex(new Tt(f,1)),o.computeVertexNormals(),o.computeBoundingSphere(),o}const Q5=e4+`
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
 bool hanging=veins.z>=${zl}.;
 bool crown=veins.z>15.&&!hanging;
 float k=shrub?-1.-veins.z:veins.z-(hanging?${zl}.:crown?16.:0.);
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
    if(hanging){
       // Suspended foliage pivots from the attachment above it.
       rise=ramp(-position.y);
       tip=rise*rise;
       touch=0.;
       lean=vec2(.187,.077)*wind+.013*flutter;
    }else if(!shrub){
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
`,I5=Dt+fs+`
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
 if(d<7.5&&(abs(vSector)>.5||d<4.21)){
    vec3 line=uPlayer+vec3(.0,1.274,.0)-cameraPosition;
    float t=clamp(-dot(toEye,line)/max(.01,dot(line,line)),0.,1.);
    float hide=distance(vPos,cameraPosition+t*line);
    float valid=1.-smoothstep(10.,15.,length(line));
    float visible=mix(1.,smoothstep(.51,.854,hide),valid)*smoothstep(.085,.284,d);
    if(shrub){
       float clearance=mix(.893,.458,t);
       visible=mix(1.,smoothstep(clearance-.093,clearance+.144,hide),valid)*smoothstep(.211,.523,d);
    }
    if(abs(vSector)<.5){
       // Broad fern fronds and hanging runners sometimes reach the
       // lens from a higher shelf. Keep low flowers at the feet, and
       // leave free-camera closeups beyond the character untouched.
       float along=length(line)*t;
       float nearActor=1.-smoothstep(.68,.982,t);
       float radius=mix(.823,.392,smoothstep(.016,2.81,along));
       float clear=smoothstep(radius-.073,radius+.187,hide);
       visible=mix(1.,clear,nearActor*valid)*smoothstep(.093,.217,d);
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
`,ef=`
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
`,Y5=ef+"void main(){float k,coarse;branchMask(k,coarse);gl_FragColor=vec4(1.);}",_5=Dt+fs+ef+`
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
`;function ki(r,e=!1,t=!1){return new Pe({name:e?"草木 · 近影":t?"树梢 · 远叶":"草木 · 透射",uniforms:r.uniforms,vertexShader:Q5,fragmentShader:t?e?Y5:_5:e?"void main(){gl_FragColor=vec4(1.);}":I5,vertexColors:!0,side:nt,colorWrite:!e})}const X5=15046945,m3=16760108,hi=5994794,fi=7245868,f2=5206301,tf=7902501,K5=[0,0,0,0,0,0,0,0,16075653,8276914,16775390,16756239],Sl=C*.5;function Sa(r){return x(k(r),0,F(r))}function d2(r,e,t,s,o,i,n){r.rod(e,t,s,o,"stem",i,n===0?5:3,!1)}function Ms(r,e,t,s,o,i,n,a,c="blade"){const l=a===0?6:a===1?4:2;r.patch(c,n,a===0?2:1,l,(f,h,d)=>{const p=f-.5,u=k(C*h),m=c==="blade"?.036+1.128*(1-h)**.678:.019+u**.667,g=p*t*m,v=i*h;d.set(g*F(v)+h*h*t*i*.492,s*h-o*h*h+g*k(v)+t*u*(.161-.253*$(p)),e*h*(.863+.137*h))},1,1,(f,h)=>(.41+.628*h)*(.928+.137*f))}function Z5(r,e,t,s,o,i){const n=te(i),a=e===10,c=e===8,l=e===5,f=e===11,h=l?5:a?17:f?10:8,d=l?.168:a?.289:c?.198:.243,p=a?.154:c?.354:l?.428:.278;if(o===3){const m=r.shape("petal"),g=r.push(m,0,-.07*t,0,.5,0,s,.61);for(let v=0;v<7;v++){const b=v*W/6,y=r.push(m,1.109*t*k(b),t*(p+.251*F(3*b)),1.109*t*F(b),.5+.5*k(b),1,s,1.03);v&&m.idx.push(g,y-1,y)}return}if(o===2){const m=l?5:a?9:8,g=r.shape("petal");for(let v=0;v<=m*2;v++){const b=v*C/m,y=(v%2?.877:1.046)*t,w=t*(p+.183*k(b*3+1.9)+.136*F(b*2));r.push(g,0,0,0,.5,0,s,.662);const z=r.push(g,k(b)*y,w,F(b)*y,v%2,1,s,v%2?.918:1.17);v&&g.idx.push(z-3,z-2,z)}r.cyl(0,t*.106,0,t*d,t*.193,"pollen",m3,5,d*.872*t,!1);return}const u=o&&a?13:h;for(let m=0;m<u;m++){const g=W*(m+.083*(n()-.5))/u,v=n()-.441,b=t*d*.47,y=(n()-.487)*(.481+(a?.26:0)),w=r.frame(k(g)*b,(n()-.5)*.064*t,F(g)*b,_(-y,g,.307*v)),z=t*(.868+n()*.249-.52*d),S=t*(l?1.024:c?.629:a?.188:.497)*(.818+.347*n()),M=t*(.624+.371*n()),j=l?3:a?2:4,T=J(s,.742+.419*n()),A=n()*.47+.541;w.patch("petal",T,o===0?j:1,o===0?5:2,(P,L,R)=>{const V=P*2-1,O=k(L*C),N=l?.104:c?.078:f?.081:.042,G=(1-$(V))*N-V*V*N*.514,Y=.046+Math.pow(O*.783+k(L*Sl)*.64,.757);R.set(V*.5*S*Y*(1-.434*L**5)+S*v*L*L*.323,p*M*L+.083*t*k(L*C*1.42+A*.25)*L+S*V*V*L*.198+.052*t*O*(1-A+V*v)+.032*t*L*F(V*C*2+v*3.5),L*z-t*(G+.11*V*V)*L**3)},1,1,(P,L)=>.471+.617*k(L*Sl)+.091*F(P*C*4)*L)}if(r.loft([[-.072*t,.064*t],[-.037*t,.219*t],[.021*t,.292*t]],"stem",hi,o?5:9),r.loft([[0,d*t],[.129*t,d*t*1.04],[.213*t,d*t*.531],[.23*t,.001*t]],"pollen",c||a?m3:l?16761962:X5,o?6:12,(m,g,v)=>.59+.234*v),!(o||t<.068)){for(let m=0;m<47;m++){const g=Math.sqrt((m+.46)/47),v=d*t*g,b=m*2.39996+.137*n(),y=t*(.223-.112*g*g),w=x(v*k(b),y,v*F(b)),z=J(n()<.232?16499004:m%7?14251543:11093770,.69+.736*n()),S=w.clone().add(x(.023*t*k(b),t*(.012+n()*.062),.026*t*F(b)));r.rod(w,S,t*.027,t*.016,"pollen",z,3,!1),m>=32&&r.rod(S,S.clone().add(x(.013*t*k(b),.017*t,.023*t*F(b))),t*.01,t*.016,"pollen",16106805,3,!1)}for(let m=0;m<7;m++){const g=r.frame(0,-.087*t,0,m*2.4);Ms(g,.409*t,.108*t,.192*t,.17*t,.314,f2,2,"leaf")}}}function J5(r,e,t,s){const o=te(1932+e*311+s*773),i=K5[e],n=e===10?7:6,a=e===8?[16341658,14038374,16423073,16085862]:e===11?[16759820,16748032,16764437]:[16447972,16776954,15725565];for(let c=0;c<n;c++){const l=c*2.4+o()*.62,f=c?.089+.083*c+.123*o():.054,h=a[he(o()*a.length)]||i,d=(e===10?.091:.133)*(.713+.493*o()),p=c===0?.951+.098*o():.574+.316*o()+.116*(1-f),u=Sa(l).multiplyScalar(f),m=Sa(l+Sl).multiplyScalar(o()-.5),g=x(u.x,p,u.z),v=x(u.x*.55+m.x*.149,.578*p,u.z*.49+m.z*.132),b=x(u.x*.092,-.082,u.z*.092),y=x(u.x+.616*(o()-.5),.404+o()*.866,u.z+.626*(o()-.5)).normalize(),w=new Fe().setFromUnitVectors(x(0,1,0),y),z=o()*49271,S=te(463+c*23+e*173+s*33);if(!(t===3&&c>3)&&!(t===2&&c>4)){if(t>=2){const M=r.shape("stem"),j=x(-F(l)*.012,0,k(l)*.012),T=r.push(M,b.x+j.x,b.y,b.z+j.z,0,0,hi,.49);r.push(M,b.x-j.x,b.y,b.z-j.z,1,0,fi,.87),r.push(M,g.x,g.y,g.z,.5,1,fi),M.idx.push(T,T+1,T+2)}else{const M=.0058+S()*.0038+t*.0027;r.tube([b,v,g],[M,M*.856,M*.733],"stem",S()<.5?tf:hi,t?3:5);for(let T=1;T<=5;T++){const A=.16+T*.112,P=T*2.419+l,L=.092+(.889-A)*.243,R=A<=.578?b.clone().lerp(v,A/.578):v.clone().lerp(g,(A-.578)/.422),V=r.frame(R.x,R.y,R.z,P),O=L*(e===8?.16:.258),N=1.109*S()-.571,G=L*(S()*.61+.188);if(Ms(V,L*.877,O,L*.814,G,N,J(S()>.5?hi:fi,.78+.464*S()),t+1,"leaf"),t===0&&T<4){const D=V.frame(.11155600000000002*O*N*.492,L*.814*.334-G*.334*.334+O*k(C*.334)*.161,L*.877*.334*.908758,(T%2?1:-1)*.767);Ms(D,L*.513,L*.183,L*.187,L*.081,.572,f2,2,"leaf")}}const j=r.frame(b.x,.032,b.z,l);for(let T=0;T<(t?2:5);T++){const A=j.frame(0,.015*T,0,T*2.399+.27*S()),P=.166+.293*S(),L=.141+.197*S(),R=.095+S()*.186,V=.043+.039*S(),O=S()*2-1;if(Ms(A,L,V,P,R,O,J(T%2?6194735:7704874,.71+S()*.613),t?2:1,"leaf"),T%2===1&&!t)for(const N of[-1,1]){const Y=A.frame(.25*V*O*.492,P*.5-R*.5*.5+V*.161,L*.5*.9315,N*.711);Ms(Y,.151,.021,P*.48,.107,.483*N,6456879,2,"leaf")}}if(c<3){const T=v.clone().add(x(.091*k(l+1.661),p*.34,.151*F(l+.33)));d2(r,v,T,.006,.004,fi,t);const A=r.frame(T.x,T.y,T.z,w);A.loft([[-.027,.003],[-.016,.013],[.003,.019],[.019,.013]],"leaf",hi,7,(P,L,R)=>(P.y+=.011*k(3*L)*R/3,.53+.181*R)),A.ball(0,.016,0,.015,.017,.014,"petal",h,6)}}Z5(r.frame(g.x,g.y,g.z,w),e,d*(t===3?1.19:1),h,t,z)}}}function e6(r,e,t){const s=te(13461+193*t);for(let o=0;o<[11,9,7,5][e];o++){const i=o*2.3999+s()*.279,n=.961-o*.073,a=.327+.191*s()+.18*(1-n),c=.247+n*(.829-.158*s()),l=J(s()>.3?5734192:6850100,.627+.567*s()),f=r.frame(0,0,0,i),h=.113+s()*.089,d=s()*.75-.37,p=m=>x(a*d*m*m,c*(1.873*m-(1.169-.28*n)*m*m),m*a*(.24+m*.809)),u=e===0?13:7;if(e<2){const m=Array.from({length:u+1},(g,v)=>p(v/u));f.tube(m,m.map((g,v)=>.008-.0063*v/u),"stem",tf,e?3:4)}t6(f,e,p,u,h,l)}}function t6(r,e,t,s,o,i){if(e<2){const n=1/s;for(let a=2;a<=s;a++)for(const c of[-1,1]){const l=(a-.673+.141*c)*n,f=o*(.286+.71*k((1.11-l)*C))*(.79+.144*k(a*11.68+c)),h=t(l),d=t(l+.722*n),p=d.clone().sub(h),u=h.clone().lerp(d,.33),m=f*(1+.08*k(a*12.71+3*c)),g=x(c*m,.047*m,.33*m).addScaledVector(p,.728),v=p.clone().normalize().multiplyScalar(ee(.042+m*.112,p.length()*1.02)),b=.166+.273*k(1.793*a+c*3.414),y=J(i,.817+.154*l+.132*k(a*9.126+c*4.82));r.patch("pinna",y,e?1:2,e?3:11,(w,z,S)=>{const M=w*2-1,j=k(C*z)**.642,T=e?1:.904+.096*F(C*(z*11-.133*M)),A=M*(.032+(.59-.153*z)*j*T);S.copy(u).addScaledVector(g,z).addScaledVector(v,A),S.x+=c*m*.04*j,S.y+=m*(.141*j-(.121+.138*b)*z*z+.072*j*(1-M*M)+b*A*z),S.z+=m*(z*z*.084-.038*j*$(M))},1,1,(w,z)=>.529+z*.46+.102*(1-$(2*w-1))+.076*l)}}else r.patch("pinna",i,e===2?2:1,e===2?6:3,(n,a,c)=>{c.copy(t(a));const l=k(C*a)**.665+.081;c.x+=(n-.5)*o*1.27*l,c.y-=(n-.5)**2*.21*l},1,1,(n,a)=>.442+.625*a)}function s6(r,e,t){const s=te(2113+54*t);for(let o=0;o<[41,27,15,6][e];o++){const i=o*2.399+.479*s(),n=s()**1.45*.252,a=Sa(i).multiplyScalar(n),c=(.704+s()*.54)*(1-n*1.87),l=.046+.366*s()+.09*n,f=l*(.21+1.12*s()),h=.014+.029*s(),d=i+.79*s()-.46,p=s()>.882,u=J(p?12034894:s()>.39?7574314:6786585,.73+.414*s()),m=s()*2.4-1.21,g=r.frame(a.x,-n*.067,a.z,d);if(e===3){const v=r.shape("blade"),b=g.push(v,-.034,0,0,0,0,u,.43);g.push(v,.034,0,0,1,0,u,.61),g.push(v,.021*m,c-.476*f,l,.5,1,u,1.09),v.idx.push(b,b+1,b+2)}else Ms(g,l,h*(e===2?1.433:1),c,f,m,u,e);if(!e&&o<2){const v=x(0,c*.811,0),b=x(0,c+.11,.08);g.tube([x(),v,b],[.003,.002,.001],"stem",11050056,3);for(let y=0;y<8;y++){const w=v.clone().lerp(b,.43+.07*y),z=g.frame(w.x,w.y,w.z,y*2.41);Ms(z,.023,.013,.059,.016,.21,14073192,2,"leaf")}}}}function o6(r,e,t){const s=te(862+71*t);for(let o=0;o<(e===3?2:3);o++){const i=Sa(2.468*o+t*.59),n=(.866+.187*s())*(1-o*.154),a=.123+o*.041,c=i.clone().multiplyScalar(o===0?.045:a),l=x(c.x*.66,n*.589,c.z*.629),f=x(c.x,n,c.z),h=new mt(t%2?5387148:4535945),d=new mt(t%2?15976920:11257341),p=e===0?36:e===1?19:6;if(e===3){r.rod(x(),l,.029,.013,"stem",fi,3,!1),r.rod(l,f,.081,.023,"spike",J(9658315,.9),5,!1);continue}if(r.tube([x(),l,f],[.011,.008,.004],"stem",fi,e===0?5:3),e===2){r.loft([[.58*n,.034,.043,l.x,l.z],[.644*n,.077,.073,l.x,l.z],[.81*n,.065,.068,l.x*.449+c.x*.551,l.z*.449+c.z*.551],[n,.008,.012,c.x,c.z]],"spike",10579175,6,(u,m,g)=>(.35+.256*g)*(.911+.114*F(m*2)));continue}for(let u=0;u<p;u++){const m=u/p,g=u*2.3999,v=l.clone().lerp(f,m),b=r.frame(v.x,v.y,v.z,g),y=(.079-.05*m*m)*(e?.983:1),w=h.clone().lerp(d,m**2);b.loft([[-.29*y,.119*y,.391*y,0,.409*y],[-.058*y,.41*y,.447*y,0,.536*y],[.294*y,.473*y,.368*y,0,.628*y],[.541*y,.017*y,.017*y,0,.616*y]],"spike",w,e?4:6,(z,S,M)=>.619+.158*M),(e===0||u%2===0)&&b.patch("petal",J(w,1.181),2,2,(z,S,M)=>{M.set((z-.5)*y*k(C*S)**.41,y*(S*.618+.16),y*(.628+.465*S-.291*$(z-.5)))}),e||b.ball(0,y*.241,y*.975,.138*y,.089*y,.109*y,"pollen",15190426,4)}}if(!(e>1))for(let o=0;o<10;o++){const i=r.frame(0,.111+o*.024,0,o*2.4),n=x(0,.164-.01*o,.157+o*.023);d2(i,x(),n,.004,.003,fi,e);for(let a=0;a<7;a++){const c=i.frame(n.x,n.y,n.z,(a-3)*.656);Ms(c,.152,.04,.068,.053,.124,a%3?f2:hi,2,"leaf")}}}function i6(r,e,t){const s=te(6033+t*124);for(let o=0;o<5;o++){const i=2.39996*o+.42*s(),n=o?.178+.233*s():.064,a=o?.567+.369*s():.981,c=Sa(i),l=c.clone().multiplyScalar(n).setY(a),f=c.clone().multiplyScalar(.132*n).setY(-.107),h=c.clone().multiplyScalar(.79*n).setY(.465*a),d=(.092+.053*s())*(o?.874:1.054),p=s(),u=p<.17?12726147:p<.38?16625863:p<.7?14381743:16152489,m=s()*W;if(o>=5-e*.43)continue;const g=te(2264+o*938+t*317),v=o%2?5602600:7433257,b=.0092+.0053*g()+.0037*e;e===3?d2(r,f,l,b,b*.73,v,e):r.tube([f,h,l],[1.21*b,b,b*.684],"stem",v,e?3:5);for(let S=1;S<=[5,4,3,1][e];S++){const M=.118+.139*S,j=e===3?f.clone().lerp(l,.588):M<.465?f.clone().lerp(h,M/.465):h.clone().lerp(l,(M-.465)/.535);for(let T=0;T<2;T++){const A=m+S*1.547+T*C+g()*.18,P=r.frame(j.x,j.y,j.z,A),L=(.118+g()*.105)*(1.218-.436*M),R=L*(.433+g()*.283),V=L*(.236+g()*.819),O=L*(.318+g()*.497),N=g()-.432,G=J(g()>.47?3826718:4355365,.762+g()*.584);if(Ms(P,L,R,V,O,N,G,e,"leaf"),!e){const Y=U=>x(U*U*R*N*.492,V*U-O*U*U+R*k(U*C)*.161+.002,L*U*(.863+.137*U)),D=[Y(0),Y(.17),Y(.33),Y(.5),Y(.667),Y(.833)];P.tube(D,[.0043,.0036,.0031,.0026,.0021,.0011],"stem",10531909,3)}}}const y=x(.438*c.x+.321*k(m),.626+.37*g(),.441*c.z+.243*F(m)).normalize(),w=new Fe().setFromUnitVectors(x(0,1,0),y),z=r.frame(l.x,l.y,l.z,w).frame(0,0,0,m);if(e<2){z.loft([[-.056*d,.028*d],[.073*d,.098*d],[.28*d,.164*d],[.353*d,.218*d]],"stem",9280569,e?4:7),z.loft([[.35*d,.236*d],[.412*d,.171*d],[.323*d,.096*d]],"petal",10229578,e?6:11),z.ball(0,.36*d,0,.09*d,.062*d,.09*d,"pollen",16768123,e?4:7);for(let M=0;M<5;M++){const j=z.frame(0,.352*d,0,W*M/5),T=(.928+.141*g())*d,A=J(u,.836+.24*g());j.patch("petal",A,e?2:5,e?2:5,(P,L,R)=>{const V=P*2-1,O=Math.pow(k(C*L),.59),N=.59*V*(.104+O)+.19*L;R.set(T*N,d*(.134*L+.122*L*L+.104*N+.061*V*V*L+.079*O),T*(.1+L-.102*V*V*L))},1,1,(P,L)=>.217+1.032*q(.01,.527,L)),e||Ms(z.frame(0,0,0,M*W/5),.33*d,.112*d,.338*d,.107*d,.367,hi,1,"leaf")}}else{const S=z.shape("petal"),M=z.push(S,0,0,0,.5,0,11019368,.741),j=e===3?5:10;for(let T=0;T<=j;T++){const A=W*T/j,P=d*(e===2&&T%2?.78:1.091),L=z.push(S,P*k(A),(.388+.109*F(3*A))*d,P*F(A),.5+.5*k(A),1,u,1.391);T&&S.idx.push(M,L-1,L)}}}}function n6(r,e,t){const s=te(1791+t*15547),o=[5600542,8097842,6586418,4220193,8554794,10127656,6125079,4878627];for(let i=0;i<7;i++){const n=i?s()*.714+.238:1,a=(s()-.5)*1.053,c=s()*W,l=s()*11.29+5.488,f=.136+s()*.191;if(i>6-e)continue;const h=m=>x(a*(1-Math.exp(-6*m))+.026*k(c+l*m),-.059*m-.958*m*n+.041*k(13.1*m+c)*m,-.023+f*(1-Math.exp(-12.8*m))+.051*k(m*10+c)*m),d=e<2?13:7,p=Array.from({length:d},(m,g)=>h(g/(d-1)));r.tube(p,p.map((m,g)=>(.0092-.0058*g/d)*(1+e*.416)),"twig",5390629,e?3:4);const u=te(81356+213*i+831*t);for(let m=0;m<27;m++){const g=(m+.11+.616*u())/27,v=(m%2?1:-1)*(.42+u()*1.039),b=(.051+.063*u())*(1-.361*g),y=b*(.57+.349*u()),w=.317+u()*.83,z=J(o[he(u()*o.length)],.528+.799*u());if(e===2&&m%3===2||e===3&&m%2===1||n<.56&&m%3===0)continue;const S=g*(d-1),M=he(S),j=p[M].clone().lerp(p[M+1],S-M),T=r.frame(j.x,j.y,j.z,_(w,v,.524*k(c+m))),A=b*(e<2?1:e===2?1.152:1.429);if(e>1){const P=T.shape("leaf"),L=T.push(P,0,0,0,.5,0,z,.362);T.push(P,-y,.014,A*.45,0,.345,z,.94),T.push(P,.009,-A*.25,A,.5,1,z,1.146),T.push(P,y,.017,A*.39,1,.378,z,.826),P.quad(L,L+1,L+2,L+3)}else T.patch("leaf",z,e?2:4,e?3:6,(P,L,R)=>{const V=P*2-1,O=y*V,N=k(L*C)**.628,G=.081+.641*N+.433*k(L*W)*k(C*L),Y=($(V)-.56)*.352*k(L*W);R.set(O*G,-A*(L*L*.251+.051*V)+.012*N*(1-$(V)),A*(L+Y))},1,1,(P,L)=>.421+.73*L+.083*P)}}}function a6(r,e,t){const s=new _e(0);return r===6?e6(s,e,t):r===7?s6(s,e,t):r===9?o6(s,e,t):r===12?i6(s,e,t):r===13?n6(s,e,t):J5(s,r,e,t),jr(s,!1,!1,r===13)}const nc=9,g3=["凤尾蕨","芒草","波斯菊","羽扇豆","白菊","金鸡菊","长春花","爬山虎"];function r6(r,e,t){const s=ki(r),o=new Int32Array(g3.length*2),i=[],n=(S,M)=>(M-6)*2+(S&1);for(const S of t.values())for(let M=0;M<S.length;M++)o[n(M,S[M][3])]++;const a=Array.from(o,(S,M)=>{const j=6+he(M/2),T=M%2,A=[0,1,2,3].map(P=>{const L=a6(j,P,T),R=new Ps(L,s,S);return R.name="草木 · "+g3[j-6]+" "+T+"."+P,R.instanceMatrix.setUsage(Gt),R.instanceColor=new hs(new Float32Array(S*3),3),R.instanceColor.setUsage(Gt),R.frustumCulled=!1,R.visible=!1,R.count=0,P<2&&R.layers.enable(6),e.add(R),R});return{raw:new Float32Array(S*19),levels:A,count:0,pick:[[],[],[],[]]}}),c=new Ft,l=new mt,f=x(),h=new Fe,d=x(0,1,0),p=x(),u=te(440159);for(const[S,M]of t){const[j,T]=S.split(":").map(Number),A=new Float32Array(M.length*nc);let P=1/0,L=-1/0;for(let R=0;R<M.length;R++){const[V,O,N,G,Y,D,U,Q]=M[R],I=n(R,G),K=a[I],Z=K.count++,X=E(.765+.597*D,.72,1.583),se=u()*.34+.84,oe=u();P=ee(P,G===13?O-D:O),L=H(L,G===13?O:O+D);const ie=G===6?43:G===7?31:G===9?94:G===12?39:G===13?81:134;A.set([V,O+D*(G===13?-.51:.51),N,I,Z,1/(X*se),ie*(.731+.432*u()),oe,G],R*nc);const ae=G===8||G===12?16773353:G===9?15854335:G===10?16777207:G===11?16774106:16646103;c.compose(f.set(V,O,N),h.setFromAxisAngle(d,U),p.set(Y,D,Y)),l.set(ae).multiplyScalar(Q*(G===6?1.341:G===7?.871:1.074)),l.g*=.938+.105*u(),(G===8||G===12)&&(l.b*=.691+.538*u(),l.g*=.798+.373*oe),G===9&&(l.r*=.813+.441*u(),l.g*=.84+.384*u()),c.toArray(K.raw,19*Z),l.toArray(K.raw,19*Z+16)}i.push({x:(j+.5)*22,z:(T+.5)*22,minY:P,maxY:L,values:A})}const m=x(0,1e6),g=x(1,0,0),v=x();let b=-1,y=0,w=0;const z=(S,M)=>{const j=S.levels[M],T=S.pick[M],A=S.raw;if(j.visible=!!(j.count=T.length),!j.visible)return;const P=j.instanceMatrix.array,L=j.instanceColor.array;for(let R=0;R<T.length;R++){const V=T[R]*19;for(let O=0;O<16;O++)P[16*R+O]=A[V+O];L[R*3]=A[V+16],L[R*3+1]=A[V+17],L[R*3+2]=A[V+18]}j.instanceMatrix.clearUpdateRanges(),j.instanceMatrix.addUpdateRange(0,16*j.count),j.instanceColor.clearUpdateRanges(),j.instanceColor.addUpdateRange(0,3*j.count),j.instanceMatrix.needsUpdate=j.instanceColor.needsUpdate=!0};return S=>{const M=r.cam;M.getWorldDirection(v);const j=Math.tan(M.fov*C/360)/M.zoom,T=j*ce(1,M.aspect);if(b===r.quality&&y===r.density&&$(T-w)<.033&&m.distanceToSquared(S)<.087&&v.dot(g)>.9973)return;m.copy(S),g.copy(v),b=r.quality,y=r.density,w=T;for(const Y of a)for(const D of Y.pick)D.length=0;const A=E(.519/H(.1,j),.817,1.76),P=(.812+.188*y)*A,L=[1.362,2.419,3.032,3.726][b]*P,R=[3.653,5.264,7.533,9.128][b]*P,V=[8.223,12.877,16.49,20.19][b]*P,O=[.437,.653,.819,1][b],N=F(.174+Math.atan(T)),G=[.638,.812,.951,1][b]*ee(1.07,y);for(const Y of i){const D=Y.x-S.x,U=Y.z-S.z,Q=.5*(Y.minY+Y.maxY)-S.y,I=16+.5*(Y.maxY-Y.minY),K=Math.sqrt(D*D+Q*Q+U*U);if(K>160*O+I||D*v.x+Q*v.y+U*v.z<K*N-I-3.12)continue;const Z=Y.values;for(let X=0;X<Z.length;X+=nc){const se=Z[X]-S.x,oe=Z[X+1]-S.y,ie=Z[X+2]-S.z,ae=Math.sqrt(se*se+oe*oe+ie*ie);if(ae>O*Z[X+6]||se*v.x+oe*v.y+ie*v.z<ae*N-1.939)continue;const ne=Z[X+3],re=Z[X+7],le=ae*Z[X+5];if(le>R&&re>G*(1-.718*q(17,84,le)))continue;const me=le<L?0:le<R?1:le<V?2:3;a[ne].pick[me].push(Z[X+4])}}for(const Y of a)for(let D=0;D<4;D++)z(Y,D)}}function sf(r,e,t,s,o){const i=o>0?56:0,n=2*i+1,a=o>0?i/o:1,c=new Float32Array(n*n).fill(-1/0),l=x(),f=x(),h=x();for(const{key:d,model:p,slots:u}of r.groups.values())if(["bank","moss","ledge","granite","gneiss","strata"].includes(d))for(const m of u){const g=m.r;if(!(g<.24||$(e-m.x)>g+o||$(s-m.z)>g+o||m.y-g>t+1.4||m.y+g<t-3.5))for(const v of p.parts){const b=v.lods[0],y=b.getAttribute("position"),w=b.index,z=w?w.count:y.count;for(let S=0;S<z;S+=3){l.fromBufferAttribute(y,w?w.getX(S):S).applyMatrix4(m.m),f.fromBufferAttribute(y,w?w.getX(S+1):S+1).applyMatrix4(m.m),h.fromBufferAttribute(y,w?w.getX(S+2):S+2).applyMatrix4(m.m);const M=H(0,i+Math.ceil((ee(l.x,f.x,h.x)-e)*a)),j=ee(n-1,i+he((H(l.x,f.x,h.x)-e)*a));if(j<M)continue;const T=H(0,i+Math.ceil((ee(l.z,f.z,h.z)-s)*a)),A=ee(n-1,i+he((H(l.z,f.z,h.z)-s)*a));if(A<T)continue;const P=f.x-l.x,L=f.z-l.z,R=h.x-l.x,V=h.z-l.z,O=P*V-L*R;if(!($(O)<1e-9))for(let N=T;N<=A;N++)for(let G=M;G<=j;G++){const Y=e+(G-i)/a-l.x,D=s+(N-i)/a-l.z,U=(Y*V-D*R)/O,Q=(P*D-L*Y)/O;if(U<0||Q<0||U+Q>1)continue;const I=l.y+U*(f.y-l.y)+Q*(h.y-l.y);I<=t+1.4&&(c[N*n+G]=H(I,c[N*n+G]))}}}}return(d,p)=>{const u=E(i+Math.round((d-e)*a),0,n-1),m=E(i+Math.round((p-s)*a),0,n-1);return H(ve(d,p),c[m*n+u])}}function c6(r,e,t,s,o,i){const{x:n,y:a,z:c,scale:l,angle:f}=s,h=sf(t,n,a,c,l*3.44),d=h(n,c);s.y=ee(a,d-.026*l);const p=l*(o==="pine*"?.62:o==="oak*"?.81:1.08),u=te(Math.round(n*41+c*19+f*3456)),m=new _e,g=J(o==="pine*"||o==="oak*"?15391683:13022887,.867).multiply(s.tint),v=6+he(4*u());for(let y=0;y<v;y++){let w=function(G){const Y=G?[V[G]]:V,D=G?[O[G]*.684]:O,U=u()>.5?1:-1,Q=G?11:22;for(let ie=1;ie<=Q;ie++){const ae=ie/Q,ne=G?G/22+ae*(.333+.224*N):ae,re=p*(T*ne*ne+.119*ne*k(ne*9+A)+(G?U*ae*(.527+.14*k(ae*4)):0)),le=p*(.13+(j-.13)*ne),me=n+S*le-M*re,ye=c+M*le+S*re,be=h(me,ye),ge=Y[Y.length-1],ue=P*(G?.59:1)*(.04+.96*(1-ae)**.86)*(.98+.09*k(A+ae*13)),De=ue*(.044+.193*k(A+5*ne)),Le=be+De-.17*p*q(.678,1,ae),Se=G?B(Y[0].y,Le,q(0,.34,ae)):B(s.y+L,Le,q(-.035,.457,ae));if((be<ge.y-.375*p&&ne>.451||xe(me,ye)>.41)&&ie>1){const Me=ge.clone();Me.y=ee(Me.y,h(Me.x,Me.z))-.21*p,Y.push(Me),D.push(.013*p);break}Y.push(x(me,Se,ye)),D.push(ue)}G||(N=(Y.length-1)/22);const I=Y[Y.length-1];if(I.y=ee(I.y,h(I.x,I.z)-.105*p),Y.length<=2)return;const K=new Ct(Y),Z=Y.length-1,X=Z*2,se=[],oe=[];for(let ie=0;ie<=X;ie++){const ae=ie/X,ne=K.getPoint(ae),re=ee(Z-1,he(ae*Z)),le=B(D[re],D[re+1],ae*Z-re);if(ie>1&&ie<X-1){const me=K.getPoint((ie-1.6)/X),ye=K.getPoint((ie+1.6)/X);ne.y=B(ne.y,(me.y+ye.y)*.5,.639)}se.push(ne),oe.push(le)}m.tube(se,oe,i,g,G?5:9)};const z=f+(y+.49*u())*W/v,S=F(z),M=k(z),j=1.44+u()*1.41,T=(u()-.5)*.76,A=u()*W,P=p*(.167+u()*.129),L=p*(1.047+u()*.853),V=[x(n+S*p*.13,s.y+L,c+M*p*.13)],O=[P*.694];let N=1;w(0),V.length>12&&w(7+he(4*u())),V.length>18&&u()>.49&&w(13+he(3*u()))}const b=new vt(m.shape(i).geometry(),xr(r,i));return b.name="盘根 · "+o,_l(b),e.add(b),b}const P0=(r,e,t,s,o,i,n,a=54)=>({place:L1[r],x:e,z:t,yaw:s*Math.PI/180,pitch:o,range:i,hour:n,fov:a}),js=[P0("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),P0("well",-1.396,1.583,-8.89,-.125,2.59,13.98,61),P0("smith",6.54,-1.4,2,.048,2.97,11.59,56),P0("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),P0("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),P0("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),P0("bamboo",44.03,52.55,160,.059,2.96,12.64,57),P0("walk",75.13,-104.4,164,-.079,3.02,9.27,56),P0("rope",75.89,-117.76,69,.027,3.04,11.32,59),P0("brook",37.31,15.49,36,.004,2.94,10.37,56),P0("valley",-15.3,73.69,16,-.188,2.9,14.23,59),P0("road",1.74,-75.25,-5,.192,3.02,11.63,58),P0("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)],l6=[[.52,.687,.802],[.621,.836,.968],[.742,.769,.591],[.829,.99,.721],[1.69,1.004,.503],[2.956,.828,.439]];function h6(r,e,t,s){const o=s.clone();if(r.startsWith("cane")){const h=.914+.123*qe(e*.36,t*.36);return o.multiply(new mt(.942*h,h,h*1.04))}if(r.endsWith("*")||r.startsWith("cherry"))return o;const i=te(177+he((e+189)*263+t*3961)),n=.477+.31*qe(.061*e+3.9,t*.072)+.272*qe(.126*e,t*.217)+.42*(i()-.5),a=e>28&&t<20&&t>-95||e<-72&&t<16,c=r.startsWith("maple"),l=r.startsWith("pine");if(c)return o.multiply(new mt(.818+.28*i(),n>.681?5.82:n>.407?2.38:.721,.553+.48*i()));if(l)return o.multiply(new mt(.577+.44*i(),.687+.284*i(),.763+.29*i()));const f=a&&n>.657?n>.768?5:4:ee(3,H(0,he(n*4)));return o.multiply(new mt(...l6[f]))}function f6(r,e){const t=te(818527),s=[...f0,...zr].filter(n=>n.zone==="surface"),o=js.map(n=>({...n,dx:k(n.yaw),dz:-F(n.yaw),y:ve(n.x,n.z)+1.58}));function i(n,a,c,l){if(ce(n,a)<25.5||Bt(k0,n,a)>.071||xe(n,a)>.033||gn(n,a)>.04)return;const f=ve(n,a);if(f<Ye(n,a)+.24||Ut(n,a)>1.39||et(n,a,.89))return;const h=.46+c*.89;if(!(xe(n+h,a)+xe(n-h,a)+xe(n,a+h)+xe(n,a-h)>.071||r.blocked(n,a,f,1.31*c+.41))){for(const d of s)if((n-d.x)**2+(a-d.z)**2<(d.range*.81+c*2.94)**2)return;for(const d of o){const p=n-d.x,u=a-d.z,m=p*d.dx+u*d.dz;if(!(m<-7||m>46)&&(p*p+u*u<(2.67+3.89*c)**2||m>0&&$(p*d.dz-u*d.dx)<2.89*c+m*.253&&f+c*8>d.y+d.pitch*m-.6))return}$(n+55)<11&&a>-52&&a<-23||$(n+85)<8&&a>39&&a<58||$(n+32)<9&&a>20&&a<33||$(n)<11&&a>35&&a<106||e(l,n,f-c*(.091+.084*Ut(n,a)),a,c)}}for(const[n,a,c,l,f,h,d,p]of[[-113,4,5,15,.16,23,.872,.46],[-100,-14,12,5,-.13,19,.83,.631],[-97,6,8,3,-.34,14,.651,.58],[-113,24,7,2,-.26,11,.59,.279],[-123,52,5,16,.024,21,.923,.41],[-120,73,3,11,-.36,13,.804,.481],[-89,74,9,6,.267,16,.66,.494],[-78,60,3,9,.19,13,.655,.26],[-90,19,9,3,-.286,14,.721,.684],[-74,3,6,3,-.41,12,.71,.52],[-64,-16,5,9,-.418,18,.722,.31],[-73,-24,7,4,-.06,18,.87,.36],[-60,9,7,3,.38,13,.653,.581],[-48,2,4,11,-.169,14,.547,.24],[-47,16,3,5,.111,9,.56,.093],[-56,35,5,3,-.32,9,.506,.191],[-44,43,7,3,.64,12,.553,.29],[-67,44,4,4,.22,8,.512,.521],[-57,70,7,3,.08,12,.598,.239],[-83,31,4,8,-.2,9,.452,.22],[-120,-52,11,36,.061,47,.966,.284],[-97,-46,17,15,.265,51,.827,.487],[-39,-47,9,8,-.418,23,.713,.46],[-17,-53,5,17,.26,28,.674,.331],[15,-47,6,14,-.27,25,.778,.37],[20,29,8,6,.322,17,.627,.368],[-13,33,11,3,-.07,15,.547,.074],[-35,69,16,6,.29,27,.753,.493],[31,2,4,14,.13,18,.669,.32],[43,-16,7,18,.097,46,.777,.653],[57,-13,11,18,.497,49,.746,.572],[71,-23,12,19,.871,46,.833,.749],[91,-39,28,11,-.712,65,.921,.522],[84,-65,28,13,-.15,53,.781,.537],[50,-44,12,21,.381,50,.941,.34],[122,-85,12,26,.213,63,.991,.472],[-27,-116,17,8,-.038,41,.86,.377],[-75,-92,6,19,.081,22,.652,.147],[-108,-99,9,32,.136,34,.816,.433],[27,-104,15,12,.01,33,.734,.381]])for(let u=0;u<h;u++){const m=W*t(),g=Math.sqrt(t()),v=c*F(m)*g,b=l*k(m)*g,y=t()<.32*p?"maple":t()<.119&&p<.3?"cherry":t()<.183+.57*p?"oak":"pine",w=d*(.522+.787*t())*(y==="cherry"?.814:1);i(n+v*F(f)-b*k(f),a+v*k(f)+b*F(f),w,y)}}const of=r=>new Ct(r,!1,"catmullrom",.416),d6=x(0,1,0),p6=x(0,0,1);function u6(r,e,t,s,o,i,n){const a=e.length>6,c=of(e),l=e.length-1,f=t[0]>.13,h=a?s>=10?32:14:s>=8?11:s>=6?8:5,d=a?s>=10?9:4:s>5?5:2,p=l*d,u=r.shape(o),m=u.start,g=x(),v=x(),b=x(),y=x(),w=x(),z=x(),S=x();let M=0;const j=o==="pine"?.47:.62,T=H(1,Math.round((a?t[1]:t[0])*W*j*.834));for(let A=0;A<=p;A++){const P=A/p,L=P*l,R=ee(l-1,he(L)),V=L-R,O=B(t[R],t[R+1],V);c.getPoint(P,y),c.getTangent(P,w),A===0&&g.crossVectors(w,$(w.z)>.917?d6:p6).normalize(),v.crossVectors(w,g).normalize(),g.crossVectors(v,w).normalize(),A>0&&(M+=S.distanceTo(y)),S.copy(y);const N=a?1-q(.025,1.559,y.y):0,G=a?.121:.144,Y=n+.44*k(P*3.921)+.37*P,D=a?0:Math.exp(-(((M-t[0]*2.32)/(.039+1.41*t[0]))**2)),U=1+.28*D,Q=Math.sin(V*C);z.copy(g).multiplyScalar(k(L*8.332+n)).addScaledVector(v,F(L*7.824+n*.41)),y.addScaledVector(z,(a?.084:.14)*O*Q);for(let I=0;I<=h;I++){const K=I*W/h,Z=K+Y,X=.37*F(5*Z+.31*P)+.451*F(3*Z+1.712)+.21*k(2*K-.71+n),se=k(11*K+1.66*Y),oe=X*G+.017*se+.031*k(7.46*L+K*5+n),ie=.164*N*H(0,F(8*K+n+.157*M)),ae=O*U*(1+oe+ie),ne=O*(.021*k(3*Z+5*P)+.046*k(8*K-3.71*L));b.copy(y).addScaledVector(g,ae*F(K)).addScaledVector(v,ae*k(K)).addScaledVector(w,ne);const re=(.91+.181*X+.021*se-.196*N)*(1-.166*D),le=f&&a?I/h*T/j:K*H(.029,t[0]*.64);if(r.push(u,b.x,b.y,b.z,le+.077*n+.031*k(L*.81+K*2),M+.373*n+ne,i,re),I&&A){const me=m+A*(h+1)+I,ye=me-h-2;u.quad(ye,ye+1,me,me-1)}}}}const nf=6373940,af=8741188,sa=6977587,m6=6658104,g6=3502920,v3=["青冈","槭树","松针","翠竹","朱枫","桃枝"],Zt=(r,e=0)=>x(k(r),e,F(r)),Ml=x(0,1,0),rf=(r,e,t,s=0,o=0)=>r.frame(e.x,e.y,e.z,_(-s,t,o));function cn(r,e){const t=E(e)*(r.length-1),s=Math.min(r.length-2,he(t));return r[s].clone().lerp(r[s+1],t-s)}function ln(r,e,t,s,o){if(o===4)return;if(o>=2){if(o===3&&t<.0031)return;const n=r.shape("twig");for(let a=1;a<e.length;a++){const c=e[a-1],l=e[a],f=t*(1-.47*(a-1)/e.length),h=x().subVectors(l,c).normalize().cross(x(.47,1,.29)).normalize().multiplyScalar(f*(o===3?1.66:1.31)),d=r.push(n,c.x-h.x,c.y-h.y,c.z-h.z,0,0,s,.684);r.push(n,c.x+h.x,c.y+h.y,c.z+h.z,1,0,s,.935),r.push(n,l.x-h.x*.617,l.y-h.y*.617,l.z-h.z*.617,0,1,s,.741),r.push(n,l.x+h.x*.617,l.y+h.y*.617,l.z+h.z*.617,1,1,s,.978),n.quad(d,d+1,d+3,d+2)}return}const i=e.map((n,a)=>t*(1-.836*a/(e.length-1)));r.tube(e,i,"twig",s,o?3:t>.01?6:4)}function cf(r,e,t,s,o,i,n,a){const c=n===3,l=e*s,f=e*o*.083,h=c?"cane":"leaf";if(c&&a===2){const p=r.shape(h),u=r.push(p,0,0,0,.5,0,i,.539),m=t*.539;r.push(p,-.74*m,.103*l-.344*m*o,e*.287,0,.287,i,.846),r.push(p,.96*m,.111*l+.17*m*o,e*.314,1,.314,i,.956),r.push(p,-.58*m+.54*f,.411*l-.411*m*o,e*.657,0,.657,i,.972),r.push(p,.473*m+.57*f,.48*l+.517*m*o,e*.693,1,.693,i,1.082),r.push(p,f,l,e,.5,1,i,1.177),p.idx.push(u,u+2,u+1,u+1,u+2,u+3,u+2,u+4,u+3,u+3,u+4,u+5);return}if(a>=2){const p=r.shape(h),u=r.push(p,0,0,0,.5,0,i,.53),m=t*.62;r.push(p,-m,.23*l-m*o*.24,e*.465,0,.465,i,.854),r.push(p,f,l,e,.5,1,i,1.21),r.push(p,m,.23*l+m*o*.24,e*.46,1,.46,i,1),p.quad(u,u+1,u+2,u+3);return}const d=a?3:c?7:6;r.patch(h,i,a?1:2,d,(p,u,m)=>{const g=p*2-1,v=o*(u-.24),b=k(C*u)**(c?.88:.711),y=c?.033+b*(1.136-.287*u):.041+b*(.756+.417*u),w=g*t*.5*y,z=u*(u-.138)*1.16;m.set(w*F(v)+f*u*u,l*z+w*k(v)+t*b*(.172-.187*$(g)-.073*g*g),e*u-t*.063*b*$(g))},1,1,(p,u)=>.597+.451*u+.129*k(C*u)+.094*(p-.64))}function v6(r,e,t,s,o,i){const n=r.shape("lobe"),a=r.push(n,0,0,0,.5,.094,o,.589),c=i===2?5:7,l=(c-1)*.5;let f=-1;for(let h=0;h<c;h++){const d=(h-l)/l,p=d*1.793,u=e*(1-.493*d*d)*(.939+.096*F(9.4*d+s*5.83)),m=i===0?8:i===1?4:2;for(let g=0;g<=m;g++){if(h>0&&g===0)continue;const v=g/m*2-1,b=$(v),y=1-b,w=p+v*(.897/l),z=i===0?g%2?.062:-.022:0,S=y===1?1:.293+.632*y**.632+z,M=u*S,j=M*k(w),T=M*F(w),A=t*(.618*T*T-.484*j*j)/e+.129*M*(1-1.413*b)+s*j*T/e*.372+M*k(w*6.2+s)*.069,P=r.push(n,j,A,T,.5+.495*j/e,.094+.89*T/e,o,.718+.345*M/e+.126*k(w*3.16)+.061*y);f>=0&&n.idx.push(a,f,P),f=P}}n.idx.push(a,f,a+1)}function b3(r,e,t,s,o){const i=te(o);if(s){const c=r.shape("floret"),l=s>=2?5:15,f=r.push(c,0,0,0,.5,0,14645636,.917);for(let h=0;h<=l;h++){const d=h*W/l,p=h%3||l===5?e*1.029:e*.663,u=r.push(c,p*k(d),p*(.331+.195*k(2*d)),p*F(d),h%2,1,t,1.17+.136*F(d));h&&c.idx.push(f,u-1,u)}return}for(let c=0;c<5;c++){const l=-.27+.461*i(),f=r.frame(0,0,0,_(l,c*W/5,.217*(i()-.43))),h=e*(1.097+i()*.183),d=(.874+.178*i())*e;f.patch("floret",t,4,4,(p,u,m)=>{const g=p*2-1,v=.065+.676*k(C*u*.921)**.861+.392*u,b=u*d*(1-.26*g*g*u-.112*(1-$(g))**4*u**4);m.set(.5*g*v*h,e*(.126*u+.209*u*u+.124*g*g*u+.027*k(u*18+g)),b)},1,1,(p,u)=>.525+.63*k(C*u*.548)+.082*p)}const n=r.shape("pollen"),a=r.push(n,0,e*.286,0,.5,.5,16760640,1.32);for(let c=0;c<=7;c++){const l=c*W/7,f=r.push(n,e*.267*k(l),e*.172,e*.267*F(l),c%2,0,16225579);c&&n.idx.push(a,f-1,f)}if(i()<.648)for(let c=0;c<7;c++){const l=c*W/7,f=x(e*.291*k(l),e*(.412+.158*i()),e*.291*F(l));r.rod(x(),f,e*.017,e*.031,"pollen",16765780,3,!1)}}function hr(r,e,t,s,o,i,n){const a=r.shape("crown"),c=t.clone().sub(e);if(c.lengthSq()<1e-7)return;const l=c.clone().normalize(),f=x().crossVectors(l,$(l.y)>.947?x(0,0,1):Ml).normalize().applyAxisAngle(l,n),h=f.clone().cross(l).normalize();h.y<0&&h.negate();const d=(b,y,w,z)=>{const S=e.clone().addScaledVector(c,b).addScaledVector(f,y*s).addScaledVector(h,w*o);return r.push(a,S.x,S.y,S.z,.5+.5*y,b,i,z)},p=d(.543,.118,.801,.958),u=d(0,0,-.601,.411),m=d(.48,-1,.061,.756),g=d(1,.13,-.108,1.177),v=d(.693,.92,-.48,1.027);a.idx.push(u,m,p,m,g,p,g,v,p,v,u,p)}function b6(r,e,t){const s=.724+.17*t(),o=.377+.181*t(),i=[x(),x(.017,.07,s*.249),x(-.027,.114-.21*o,s*.581),x(.044,.129-.539*o,s*.809),x(.056,.159-o,s)];if(e===4){hr(r,i[0],i[4].clone().add(x(.123,-.211,.271)),.383,.294,J(m6,.775),.07),hr(r,i[1],i[3].clone().add(x(-.194,-.094,.238)),.346,.242,J(g6,.89),-.592);return}ln(r,i,.0051,J(sa,.722),e);for(let n=0;n<9;n++){const a=(n+.914)/10,c=cn(i,a),l=(n%2?1:-1)*(.489+t()*.723),f=.122+t()*.184+.088*k(C*a),h=Zt(l,.351-a*.76).multiplyScalar(f).add(c),d=c.clone().lerp(h,.584).add(x(.021,.058,.016)),p=[c,d,h];ln(r,p,.00298,J(sa,.794),e);for(let u=0;u<7;u++){const m=cn(p,.173+u*.136),g=l+(u===6?0:(u%2?1:-1)*(.371+t()*.931)),v=t()*.72-.614-.21*a,b=.117+.133*t(),y=b*(.129+t()*.114),w=J(t()>.141?t()>.5?5608775:3962941:10136899,(.58+.572*t())*(.736+.286*a)),z=-.119-.414*t(),S=t()*1.87-.938,M=t()*1.673-.841;if(e===3&&u%3!==0||e===2&&u%3===1)continue;const j=rf(r,m,g,v+.358,M);cf(j,b*(e===3?1.242:1),y*(e===3?2.342:e===2?1.542:1),z,S,w,3,e)}}}function y6(r,e,t){for(let s=0;s<10;s++){const o=s*2.3999+.389*t(),i=.648+.378*t(),n=.093+.289*t(),a=Zt(o+.271,-.051).multiplyScalar(i*.429),c=Zt(o,n).multiplyScalar(i),l=[x(),a,a.clone().lerp(c,.527).add(x(0,-.069,0)),c];ln(r,l,.011,nf,e),e===4&&hr(r,l[1].clone().multiplyScalar(.41),c.clone().addScaledVector(Zt(o,.614),.323),.364,.246,J(s%2?5402165:6521654,.939+.168*k(s*7.72)),.416*F(s*1.31));for(let f=0;f<9;f++){const h=.248+f*.089,d=cn(l,h),p=o+(f%2?1:-1)*(.524+.934*t()),u=Zt(p,.49+.713*t()).multiplyScalar(.121+.16*t()).add(d),m=d.clone().lerp(u,.598);m.y-=.037;const g=[d,m,u];ln(r,g,.0054,af,e);const v=te(t()*572811),b=J(t()>.432?6454830:4350762,.673+.478*t());if(e===4)continue;const y=[43,26,14,8][e];for(let w=0;w<y;w++){const z=.32+.68*(w/y),S=cn(g,z),M=p+w*2.4+.26*v(),j=(.074+.117*v())*(1-.169*z),T=Zt(M).multiplyScalar(j);T.y=j*(.197+v()*.92),T.addScaledVector(Zt(p),j*.31);const A=S.clone().add(T),P=[.0048,.0081,.0143,.0242][e]*(.761+.447*v()),L=F(M)*P,R=-k(M)*P,V=r.shape("needle"),O=w%5===0?J(9545278,v()*.49+.58):b,N=r.push(V,S.x-L,S.y,S.z-R,0,0,O,.427);r.push(V,S.x+L,S.y,S.z+R,1,0,O,.718),r.push(V,A.x,A.y,A.z,.5,1,O,1.37),V.idx.push(N,N+1,N+2)}}}}const x6=[[4622394,5735491,2911282,7706162,3507017],[8560440,7577662,3765045,6460727,3177531],[],[],[13119256,14171412,13379866,12003356,14963734,11674150,10823449],[8890185,10726743,7437874]],y3=[16771819,16762331,16771055,16752319,16768753,16764119];function w6(r,e,t,s){const o=e===5,i=e===4,n=i||e===1,a=x6[e],c=10;for(let l=0;l<c;l++){const f=l*2.39996+s()*.418,h=.634+.378*s(),d=s()*.633+.182,p=s()*.41-.207,u=Zt(f,d-.159).multiplyScalar(h),m=Zt(f+p,(d+.067)*.819).multiplyScalar(h*.339),g=Zt(f-.172,d+.018).multiplyScalar(h*.724),v=[x(),m,g,u];ln(r,v,.0122,nf,t);const b=te(49452*s());if(t===4){const y=o?16762070:a[l%a.length];hr(r,m.clone().multiplyScalar(.38),u.clone().addScaledVector(Zt(f,.442),.289),.474,.374,J(y,.872+.114*F(l*7.22)),.52*F(l*1.47))}for(let y=0;y<8;y++){const w=.251+.104*y,z=cn(v,w),S=f+(y%2?1:-1)*(.429+s()*.919),M=.117+.162*s()+.069*k(w*C),j=s()*1.68-.527,T=Zt(S,j).multiplyScalar(M).add(z),A=z.clone().lerp(T,.548);A.y+=.047;const P=[z,A,T],L=J(a[he(s()*a.length)],.73+s()*.438);ln(r,P,.00438,af,t);for(let R=0;R<7;R++){const V=.117+.146*R,O=cn(P,V),N=S+(R===6?0:(R%2?-1:1)*(.43+1.147*s())),G=s()>.904,Y=(.098+.074*s())*(G?.771:1),D=.763+.297*w+.164*V,U=s()*1.848-.937+.057*j,Q=s()*2.34-1.17,I=.818*s()-.431,K=1.628*s()-.814,Z=J(G?i?15619613:10661433:L,D*(.727+.506*s())),X=Y*(.391+.289*s());if(t===4)continue;if(o&&R%3!==1){const oe=Zt(N,U).multiplyScalar(.043+.039*b()),ie=O.clone().add(oe),ae=.036+.024*b(),ne=b()*83291,re=J(y3[he(b()*y3.length)],D*(.856+.297*b()));if(t<2&&r.rod(O,ie,.00156,.00219,"twig",sa,3,!1),t===3&&R!==2&&R!==5||t===2&&R===0)continue;const le=Zt(N,U*1.74+.27).normalize(),me=r.frame(ie.x,ie.y,ie.z,new Fe().setFromUnitVectors(Ml,le));if(b3(me,ae*(t===3?1.53:t===2?1.31:1),re,t,ne),t<=1){const ye=Zt(N+1.283,-U*.62),be=O.clone().addScaledVector(ye,.079);r.rod(O,be,.00172,.00241,"twig",sa,3,!1);const ge=Zt(N+1.71,-U*1.47+.34).normalize(),ue=r.frame(be.x,be.y,be.z,new Fe().setFromUnitVectors(Ml,ge));ne%1<=.186?ue.loft([[-.007,.003],[.004,.013],[.021,.017],[.036,.003]],"floret",J(re,.687),5,(De,Le,Se)=>.542+.175*Se):b3(ue,ae*.828,J(re,1.189),1,ne+729)}continue}if(t===3&&R!==1&&R!==3&&R!==6||t===2&&R%2)continue;const se=rf(r,O,N,U+.144,Q);if(n&&t<3){const oe=.145*Y;t<=1&&se.rod(x(),x(0,0,oe),Y*.014,Y*.009,"twig",i?10899241:sa,3,!1),v6(se.frame(0,0,oe),Y*(t===2?.781:.557),I,K,Z,t)}else cf(se,Y*(t===3?1.143:1),X*(t===3?2.342:t===2?1.719:1),I,K,Z,e,t)}}}}function k6(r,e,t){const s=new _e(0),o=te(263653+r*4151+t*33943);r===2?y6(s,e,o):r===3?b6(s,e,o):w6(s,r,e,o);const i=jr(s,!0);if(e>=3){const n=i.getAttribute("veins");for(let a=0;a<n.count;a++)n.setZ(a,28+r+6*(e-3))}return i}function z6(r,e){const t=te(3277+337*e),s=[];for(const o of r){const{o:i,az:n,tilt:a,length:c,k:l,light:f}=o,h=l===3;let d=0;for(const g of r){if(g.o.y<=i.y+.079)continue;const v=g.o.x-i.x,b=g.o.z-i.z,y=(g.o.y-i.y)*.462,w=(v*v+b*b+y*y)/(g.length*g.length);w<1.43&&(d+=1.43-w)}const p=.543+.457*Math.exp(-(h?.15:.262)*d),u=new Ft().compose(i,_(-a,n,(t()-.5)*(h?.731:.261)),x(c,c,c)),m=h?x(0,-.064,.561):x(0,.26,0);m.applyMatrix4(u),s.push({matrix:u,center:m,size:c,base:(2*l+he(t()*2))*ti,light:f*p*(.891+.272*t()),rank:.83+.293*t()})}return s}const ti=5,x3=24;function S6(r,e){const t=ki(r),s=ki(r,!1,!0),o=new Ft,i=new mt,n=x(),a=x(),c=(S,M,j)=>{const T=he(S/(2*ti)),A=he(S/ti)%2,P=S%ti,L=j||k6(T,P,A),R=new Ps(L,P<3?t:s,M);return R.name="树梢 · "+v3[T]+" "+A+"."+P,R.instanceMatrix.setUsage(Gt),R.instanceColor=new hs(new Float32Array(M*3),3),R.instanceColor.setUsage(Gt),R.frustumCulled=!1,R.visible=!1,R.count=0,R.layers.enable(P<3?6:2),e.add(R),R},l=Array.from({length:12*ti},(S,M)=>({mesh:c(M,32),pick:[]}));let f=[],h;const d=(S,M)=>{const j=f.length;for(const T of M){n.copy(T.center).applyMatrix4(S.transform);const A=S.scale*T.size,P=1/(T.rank*(.222+.518*Math.sqrt(A)));f.push(n.x,n.y,n.z,P,T.base),o.multiplyMatrices(S.transform,T.matrix).toArray(f,f.length),i.copy(S.tint).multiplyScalar(T.light).toArray(f,f.length)}return{start:j,end:f.length}},p=(S,M)=>{const j=S.count=M.length;if(S.visible=!!j,!j)return;const T=S.instanceMatrix.array,A=S.instanceColor.array;for(let P=0;P<j;P++){const L=M[P]+5;for(let R=0;R<16;R++)T[P*16+R]=h[L+R];A[P*3]=h[L+16],A[P*3+1]=h[L+17],A[P*3+2]=h[L+18]}S.instanceMatrix.clearUpdateRanges(),S.instanceMatrix.addUpdateRange(0,j*16),S.instanceMatrix.needsUpdate=!0,S.instanceColor.clearUpdateRanges(),S.instanceColor.addUpdateRange(0,j*3),S.instanceColor.needsUpdate=!0},u=()=>{h=new Float32Array(f),f=[];const S=Array.from({length:12},()=>[]);for(let M=0;M<h.length;M+=x3)S[h[M+4]/ti].push(M);for(let M=0;M<S.length;M++){const j=S[M];if(!j.length)continue;const T=(M+1)*ti-1,A=c(T,j.length,l[T].mesh.geometry);A.name="远影 · "+v3[he(M/2)],A.layers.set(7),A.instanceMatrix.setUsage(M2),A.instanceColor.setUsage(M2),p(A,j)}};let m=0,g=0,v=0,b=0;return{register:d,seal:u,begin:S=>{for(const M of l)M.pick.length=0;r.cam.getWorldDirection(a),m=[1.77,2.56,3.78,4.78][r.quality]*S,g=[4.27,6.33,8.37,10.03][r.quality]*S,v=[8.47,13.91,20.19,25.11][r.quality]*S,b=[23.91,39.54,58.27,73.09][r.quality]*S},add:(S,M,j)=>{const T=a.x,A=a.y,P=a.z;for(let L=S.start;L<S.end;L+=x3){const R=h[L]-M.x,V=h[L+1]-M.y,O=h[L+2]-M.z,N=Math.sqrt(R*R+V*V+O*O),G=h[L+3],Y=(N*j-R*T-V*A-O*P)*G>3.52;if(Y&&N>48)continue;const D=N*G,U=Y?N<18?3:4:D<m?0:D<g?1:D<v?2:D<b?3:4;l[h[L+4]+U].pick.push(L)}},finish:()=>{for(let S=0;S<l.length;S++){const M=l[S],j=M.pick.length;if(j>M.mesh.instanceMatrix.count){const T=M.mesh;e.remove(T),T.dispose(),M.mesh=c(S,2**Math.ceil(Math.log2(j)),T.geometry)}p(M.mesh,M.pick)}}}}const lf=(r,e)=>r<-35&&e>-14&&r>-123&&e<79,jl=(r,e)=>r>28&&e<23&&r<132&&e>-70,hf=(r,e)=>r>23&&r<88&&e>19&&e<86;function M6(r,e,t=0){const s=te(e),o=(j,T)=>B(j,T,s()),i=new _e,n=new _e,a=[],c=r==="pine",l=r==="cherry",f=l||r==="maple",h=c?2:l?5:f?4:s()>.5?0:1,d=c?"pine":"bark",p=l?1.366:f?1.06:c?1.133:.991+.234*s(),u=f?13022887:15391683,m=te(e+228661),g=(j,T,A)=>u6(i,j,T,A,d,u,m()*W),v=o(.45,1.75)*(f?1.32:1),b=o(-.85,.85),y=[x(0,t?-2.01:-.85,0),x(),x(-.1,.75,.05),x(.19,1.9,.12),x(.07+v*.4,2.9,.02),x(v*.15,4.36,b*.4),x(v*.93,5.34,b*.75),x(v,6.4,b),x(v*.74,7.3,b*1.3)],w=[t?.279:.7,.59,.39,.34,.305,.249,.168,.094,.022].map(j=>j*(f?1.45:c?.77:1)),z=of(y);g(y,w,t?13:7),n.tube([y[0],y[2],y[4],y[6],y[8]],w.filter((j,T)=>!(T%2)),d,u,5);const S=t?12:c?7:6;function M(j,T,A,P){a.push({o:j,az:C*.5-T,tilt:c?.038:.106,length:A,k:h,light:p});const L=(P?12:c?5:6)*8;for(let R=0;R<L;R++)s()}for(let j=0;j<S;j++){const T=j/(S-1),A=2.77+T*4.37+o(-.18,.18),P=y.findIndex(Z=>Z.y>A),L=P<0?y.length-1:H(1,P),R=z.getPoint((L-1+E((A-y[L-1].y)/(y[L].y-y[L-1].y)))/(y.length-1)),V=j*2.41+o(-.45,.45),O=F(V),N=k(V),G=o(.5,1.3)*(c?.67:1.44),Y=o(2.6,3.99)*(1-T*.55)*(f?1.38:1),D=R.clone().add(x(O*Y*.37,.23*G+o(-.21,.13),N*Y*.37)),U=R.clone().add(x(O*Y*.74-N*.27,G*.42,N*Y*.74+O*.27)),Q=R.clone().add(x(O*Y,G,N*Y)),I=w[L-1]*(t?.47:.54);n.tube([R,U,Q],[I,I*.51,.018],d,u,3),g([R,D,U,Q],[I,I*.67,I*.42,.013],t?8:4);const K=(t?o(1.21,1.91):o(1.48,2.12))*(c?1.06:1.21);M(Q,V,K,!!t);for(const Z of[-1,1]){const X=Z===-1?D:U,se=V+Z*o(.72,1.3),oe=X.clone().add(x(F(se)*Y*.43,o(.35,1.02),k(se)*Y*.43));if((t||Z===-1)&&(g([X,X.clone().lerp(oe,.57).add(x(.02,-.12,0)),oe],[I*.59,I*.31,.011],t?6:4),M(oe,se,K*.82,!!t)),t){const ie=U.clone().lerp(Q,.69).add(x(F(se)*1.17,.42,k(se)*1.17));g([U,U.clone().lerp(ie,.51),ie],[.048,.028,.005],4),M(ie,se,K*.61,!1)}}}return M(y[8],0,1.87,!!t),{low:n.shape(d).geometry(),stem:i.shape(d).geometry(),bark:d,sprays:a}}function j6(r){const e=te(r),t=new _e,s=new _e,o=[];for(let i=0;i<8;i++){const n=W*i/8,a=i?F(n)*(.22+e()):0,c=i?k(n)*(.22+e()):0,l=10.7+e()*5.6,f=.047+e()*.042,h=t.frame(a,-.75,c,_(k(n)*e()*.19,0,-F(n)*e()*.16)),d=J(e()>.39?5342281:3565122,.742+e()*.528),p=[],u=Math.ceil(l/.81);for(let m=0;m<=u;m++){const g=f*(1-.58*m/u),v=(m+.064*k(m*2.13+n))*l/u;p.push([v-.019,g*.974],[v-.006,g*1.123],[v+.008,g*1.126],[v+.017,g*1.042],[v+.034,g])}s.frame(a,-.75,c,h.q).loft([[0,f],[l,f*.46]],"culm",d,5),h.loft(p,"culm",d,9,(m,g,v)=>{const b=[.516,1.071,1.588,.844,1.074][v%5],y=Math.floor(v/5),w=1+.029*k(3*g+n+.74*y)+.014*F(5*g-.457*y);return m.x*=w,m.z*=w,m.y+=.006*F(n+y+2*g),b*(.593+.391*m.y/l+.07*F(g*2+n)+.11*k(y*7.3))});for(let m=0;m<9;m++){const g=Math.round((.364+.59*m/9)*u),v=p[5*g+2][0],b=h.point(0,v,0),y=m*2.4+n,w=x(F(y),.37+e()*.72,k(y)).normalize(),z=e()*2-1,S=1.62+e()*.6,M=1.72+e()*.98,j=.34+e()*.25,T=x(F(y),0,k(y)),A=b.clone().addScaledVector(T,f*.831*(1-.58*g/u));o.push({o:A,az:C*.5-y,tilt:Math.asin(w.y)+.057+.04*z,length:M,k:3,light:j*(2.138+.158*S)});const P=b.clone().addScaledVector(w,f*2.62);if(t.rod(b,P,f*.248,.008,"culm",7831605,5,!1),m<3){const R=h.point(0,v-.273,0).clone().addScaledVector(T,f*1.432);R.y+=.134,t.rod(b,R,f*.489,.003,"culm",11575633,4,!1)}}}return{low:s.shape("culm").geometry(),stem:t.shape("culm").geometry(),bark:"culm",sprays:o}}function q6(r,e,t,s,o){let i=te(6445);const n=new Map,a=new Map;function c(y,w,z,S,M,j=0,T=!0,A=!1){const P=y+(j?"*":String(he(i()*3)));n.has(P)||n.set(P,y==="cane"?j6(158+n.size):M6(y,he(i()*45353),j));const L=P;a.has(L)||a.set(L,[]);const R={x:w,y:z,z:S,scale:M,angle:i()*W,tint:J(16777215,.78+i()*.41)};if(A){for(const[V,O]of a)if(V.endsWith("*")&&O.some(N=>ce(w-N.x,S-N.z)<1.87*N.scale+.63*M))return;R.y=ee(z,sf(o,w,z,S,0)(w,S)-.072*M)}if(j&&(R.roots=c6(r,e,o,R,L,n.get(L).bark)),a.get(L).push(R),T){const V=M*(y==="cane"?.6:y==="pine"?.35:y==="maple"||y==="cherry"?.68:.47);t.disk(w,S,V,R.y-.75,M*4.65,!0)}}c("maple",an.x,12,an.z,1.12,1),c("cherry",Oi.x,ve(Oi.x,Oi.z)+1.66,Oi.z,1.16,1);for(const[y,w,z]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])c("cherry",y,ve(y,w),w,z,1);for(const[y,w,z]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])xe(y,w)<.3&&c("pine",y,ve(y,w),w,z,1);for(const[y,w,z]of s.outcrops)i()<.27&&c("pine",y,w-.23,z,.41+i()*.51,0,!1,!0);const l=(y,w,z)=>xe(y,w)>.03||xe(y+z,w)+xe(y-z,w)+xe(y,w-z)+xe(y,w+z)>.16||!!et(y,w,1.85);for(let y=0;y<2700;y++){i=te(32644+y*29587);const w=i()*315-157,z=i()*290-178,S=ve(w,z),M=hf(w,z),j=jl(w,z);if(ce(w,z)<32||$(w)<13&&z>-94||lf(w,z)||S<Ye(w,z)+.17||Ut(w,z)>1.65||M||l(w,z,1.3)||!j&&(i()>.67||At(w*.06,z*.06)<-.21)||$(w)<10&&z>=37&&z<100||$(w+56)<15&&z>-62&&z<-23||w>-92&&w<-73&&z>-85&&z<-62||w<-27&&w>-40&&z>23&&z<34||w>75&&w<137&&z<-112&&z>-133||t.blocked(w,z,S,1.12)||ce(w-35,z-10)<5.3||ce(w+95,z+89)<6||ce(w+48,z+25)<5.5)continue;const T=i()<.028?"maple":i()<(j?.83:.27)?"oak":"pine";c(T,w,S-.16,z,(j?.85:.46)+i()*.82,0)}for(let y=0;y<710;y++){i=te(23531+y*29401);const w=24+i()*63,z=17+i()*68;At(w*.041,z*.041)<-.34||l(w,z,1.6)||ve(w,z)<Ye(w,z)+.2||Ut(w,z)>1.3||(w-51)**2+(z-60)**2<19||ce(w-43.25,z-50.25)<6.46||t.blocked(w,z,ve(w,z),.55)||c("cane",w,ve(w,z),z,.68+.51*i())}i=te(85743);for(const[y,w,z]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const S=ve(y,w);xe(y,w)>.13||et(y,w,.5)||t.blocked(y,w,S,.55)||S<Ye(y,w)||c(w<-31||w>8&&y<-30||y<-17&&w>71?"cherry":"oak",y,S-.13,w,z,1)}c("maple",74.18,ve(74.18,-71.32)-.34,-71.32,.89,1,!1),c("pine",129.7,ve(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[y,w,z,S]of s.tips)c("pine",y,w-.21,z,S/7,0,!1);for(const[y,w,z,S]of s.ledges)c(i()<.74?"pine":"oak",y,w,z,S/7.6,0,!1);f6(t,c),i=te(5803827);for(const[y,w,z]of[[101.64,-132.41,.517],[114.31,-132.9,.43],[116.17,-138.71,.743],[113.31,-143.93,.749],[99.4,-142.11,.842]])c("pine",y,ve(y,w)-.29,w,z,0,!1);const f=S6(r,e),h=Array.from(a,([y,w])=>{const{stem:z,low:S,bark:M,sprays:j}=n.get(y),T=z6(j,y.charCodeAt(0)*19+y.charCodeAt(y.length-1));function A(V){const O=new Ps(V,xr(r,M),w.length);return O.instanceMatrix.setUsage(Gt),O.setColorAt(0,new mt),O.instanceColor.setUsage(Gt),O.frustumCulled=!1,O.name=y,_l(O),e.add(O),O}const P=A(z),L=A(S),R=w.map(({x:V,y:O,z:N,scale:G,angle:Y,tint:D,roots:U})=>{const Q=new Ft().compose(x(V,O,N),_(0,Y,0),x(G,G,G));return{x:V,y:O+G*(y.startsWith("cane")?7:4.3),z:N,scale:G,tint:D,transform:Q,roots:U,crown:f.register({transform:Q,tint:h6(y,V,N,D),scale:G},T)}});if(!y.startsWith("cane"))for(const V of R)V.scale>.47&&t.sight.add(S,V.transform);return{trees:R,near:P,far:L,bamboo:M==="culm"}});f.seal();const d=x(0,1e6),p=x(),u=x();let m=-1,g=-1,v=-1;const b=(y,w)=>{y.count=w,y.visible=w>0,w&&(y.instanceMatrix.clearUpdateRanges(),y.instanceMatrix.addUpdateRange(0,w*16),y.instanceMatrix.needsUpdate=!0,y.instanceColor.clearUpdateRanges(),y.instanceColor.addUpdateRange(0,w*3),y.instanceColor.needsUpdate=!0)};return(y,w=!1)=>{r.cam.getWorldDirection(u);const z=r.quality,S=Math.tan(r.cam.fov*C/360)/r.cam.zoom;if(!w&&z===m&&v===r.density&&$(g-S)<.027&&d.distanceToSquared(y)<.133&&u.dot(p)>.996)return;v=r.density,g=S,m=w?-1:z,d.copy(y),p.copy(u);const M=[21,31,48,79][z],j=F(.29+Math.atan(Math.tan(r.cam.fov*C/360)*ce(1,r.cam.aspect)/r.cam.zoom)),T=E(.519/H(.1,S),.783,1.461)*(.881+.119*v);f.begin(T);for(const{trees:A,near:P,far:L,bamboo:R}of h){let V=0,O=0;for(const N of A){const G=N.x-y.x,Y=N.y-y.y,D=N.z-y.z,U=G*G+Y*Y+D*D;if(N.roots&&(N.roots.visible=w||U<(.64*M+18)**2),!w&&U>2601&&G*u.x+Y*u.y+D*u.z<Math.sqrt(U)*j-17-N.scale*9)continue;const Q=w||U<((R?ee(M,21.6):M)*(.46+.61*N.scale))**2,I=Q?P:L,K=Q?V++:O++;I.setMatrixAt(K,N.transform),I.setColorAt(K,N.tint),w||f.add(N.crown,y,j)}b(P,V),b(L,O)}f.finish()}}function T6(r,e,t,s){const o=te(403),i=new Map;function n(c,l,f,h,d,p,u){const m=F(.34),g=k(.34),v=c+9.5,b=f-2.36,y=c-12.67,w=f-5.55,z=o()*W;if(gn(c,f)>.143)return;const S=D4(c,f);if(S<.31)return;if(S<1.19){const j=.273+.727*q(.31,1.19,S);p*=j,d*=j}if($(v*m+b*g)<2.087&&$(b*m-v*g)<1.46||$(y*.95233-w*.30506)<1.78&&$(w*.95233+y*.30506)<1.27)return;h>=8?t.mark(c,f,.521+.46*d,.239*u*p,h-8):h===6&&t.mark(c,f,.316+.587*d,.254),l<ve(c,f)&&(l+=D0(c,f)-ve(c,f));const M=he(c/22)+":"+he(f/22);i.has(M)||i.set(M,[]),i.get(M).push([c,l,f,h,d,p,z,u])}for(let c=0;c<135e3;c++){const l=-146+o()*292,f=-160+o()*258,h=ve(l,f);if(ce(l,f)<11.5||xe(l,f)>.46||Bt(k0,l,f)>.6||Ye(l,f)>h+.035||Ut(l,f)>1.25)continue;const d=At(l*.24,f*.24);if(d<-.23&&o()<.69)continue;const p=.21+o()*.29+d*.16,m=(h<Ye(l,f)+2||jl(l,f))&&o()<.41,g=m?6:o()<.09?8+he(o()*4):7;n(l,h-.048,f,g,p*(1.27+o()*.67),p*(m?1.21:1),m?.46:.49+o()*.39)}for(let c=0;c<46200;c++){const l=-126+o()*91,f=-15+o()*96,h=ve(l,f);if(((l+80)/47)**2+((f-36)/47)**2>1+.51*qe(l*.1,f*.1)||xe(l,f)>.47||h<Ye(l,f)+.3||Ut(l,f)>1.05)continue;const p=k(l*.136+f*.33+At(l*.06,f*.066)*2.9)+qe(l*.36,f*.3)*.38+o()*.23;let u=p<-.63?9:p<-.12?8:p<.19?10:p<.6?11:8;const m=At(l*.19,f*.19);o()<.24+.37*m||m<-.28?u=7:o()<.18&&(u=8+he(o()*4));const g=.19+o()*.38+.12*m;n(l,h-.042,f,u,g*1.32,g*(u===9?1.31:1),.64+.49*o())}for(let c=0;c<8100;c++){const l=-31+o()*62,f=-28+o()*58,h=ve(l,f);if(ce(l,f)<11.4||xe(l,f)>.35||Bt(k0,l,f)>.7||h<Ye(l,f)+.22)continue;const d=.24+.45*o(),p=o()>.43?7:o()>.48?6:8+he(o()*3);n(l,h-.03,f,p,d*(p===6?1.43:1.23),d,.75+o()*.41)}function a(c,l,f,h,d,p,u=!1){const m=Math.max(4,Math.round(h));for(let g=0;g<m;g++){const v=o()*W,b=f*Math.sqrt(o()),y=c+F(v)*b,w=l+k(v)*b,z=ve(y,w),S=Ut(y,w);if(S>1.32||z<Ye(y,w)+.052||et(y,w,.39)||!u&&(xe(y,w)>.19||Bt(k0,y,w)>.81))continue;const M=o(),j=M<.24?7:M<.43?6:M<.51&&d>=8?10:d,A=p*(.68+o()*.75)*(1-.6*(b/f)**2)*(j===6?.89:j===9?1.07:1);n(y,z-.04-S*.056,w,j,A*(j===6?1.73:1.32),A,(j<8?.43:.73)+o()*.38)}}for(const[c,l,f,h,d]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])a(c,l,f,22+12*f*f,h,d,ce(c,l)<17);for(let c=0;c<112;c++){const l=c*.27,f=(c%2?1:-1)*(9+o()*26),h=37+o()*10+k(l);ve(f,h)>Ye(f,h)&&a(f,h,1.34+o()*1.82,36,c%3?8:9,.57+o()*.28)}for(const c of Po.slice(2))for(const l of[-1,1]){const f=(c.w*.5+.18)*l,h=c.d*.5+1.56,d=c.x+F(c.rot)*f+k(c.rot)*h,p=c.z-k(c.rot)*f+F(c.rot)*h;xe(d,p)<.25&&ce(d,p)>11.5&&a(d,p,.95,19,l<0?8:6,.693,!0)}for(const c of Lo){const l=O0(c,1.42);for(let f=0;f<l.length-1;f++){const h=l[f],d=l[f+1],p=Math.atan2(d.x-h.x,h.z-d.z);if(ce(h.x,h.z)<15.3||lf(h.x,h.z))continue;const u=hf(h.x,h.z)||jl(h.x,h.z),m=c.name==="north"||c.name==="pond"||c.name==="cliff";if(o()>(u?.79:m?.72:.43))continue;const g=(c.width+1.03+o()**2*4.14)*(o()<.5?-1:1),v=h.x+F(p)*g,b=h.z+k(p)*g,y=.63+o()*1.76,w=u||o()<.33?6:o()<.67?8:o()<.66?9:10;a(v,b,y,12+10*y,w,(u?.68:.49)+o()*.45)}}for(let c=0;c<159;c++){const l=W*o(),f=1.55+o()**2*.37,h=F(l)*f,d=k(l)*f,p=.07+o()**1.6*.23;n(h,12.04,d,c%9?7:10,p*1.32,p,.66+o()*.22)}for(const c of s){const[l,f,h,d,p,u]=c;if(d!==13){const g=ve(l,h);f<g&&f>g-.29&&(c[1]+=D0(l,h)-g),$(f-g)<.32&&t.mark(l,h,.191+.512*p,.281*u,d===12?0:-1)}const m=he(l/22)+":"+he(h/22)+":bank";i.has(m)||i.set(m,[]),i.get(m).push(c)}return r6(r,e,i)}const oa=0,ac=1,w3=2,Ss=3,ia=4,qr=5,rc=["箬竹","山桂","杜鹃","溪菖蒲","茶垄","菘菜"],F6=[[4685119,4555875,2843966,5471809,6324535],[5144881,5147453,6323501,3238711,6984746],[7955241,10507799,10040864,11425054,12874276],[5342514,4089911,7312699,6716715,9279550],[3040296,6326061,4291628,5606708,5017142],[6261319,5407043,5539123,6197048,7315012]];function cc(r,e,t,s,o,i,n,a){const c=e===Ss,l=e===oa,f=e===qr,h=l?"cane":c?"blade":"leaf";if(t>=2){const p=r.shape(h),u=r.push(p,0,0,0,.5,0,s,.48),m=n*o*.94,g=i*(t>2?1.03:.674);r.push(p,-g,.079*o+m-a*i*.14,o*.49,0,.49,s,.742),r.push(p,g,.079*o+m+a*i*.14,o*.49,1,.49,s,1),r.push(p,a*o*.05,-.071*o,o,.5,1,s,1.09),p.idx.push(u,u+2,u+1,u+1,u+2,u+3);return}const d=f?4:2;r.patch(h,s,t?1:d,t?3:f?10:7,(p,u,m)=>{const g=2*p-1,v=k(C*u),b=c?.084+(1-u)**.71:f?.09+v**.57*(.316+.973*u):.021+v**(l?.786:.638)*(.961+(l?-.457:.33)*(u-.5)),y=f?.19*k(33*u+9*g):.046*k(36*u),w=.107*$(g)*v*i,z=.5*g*i*b*(1+y),S=a*u;m.set(z*F(S)+.079*o*a*u*u,z*k(S)+o*(v*n-.071*u*u)-w+i*y*$(g)*v,o*u),f&&(m.y+=i*(g*g*.213*u+.087*F(g*8)*v))},1,1,(p,u)=>(.57+.348*u+.18*k(C*u))*(.924+.121*p))}function A6(r,e){const t=new _e,s=te(52537+r*8731),o=r===oa,i=r===ia,n=r===Ss,a=F6[r],c=()=>J(a[he(s()*5)],.78+.471*s());if(n||r===qr){const l=n?31:24;for(let f=0;f<l;f++){const h=f*2.39996+s()*.424,d=f/l,p=.19*d,u=1.373-d*(n?.98:1.319)+.24*s(),m=n?.057+.035*s():.343+.26*s(),g=(n?1.019:.851)*(.593+.47*s()),v=c(),b=n?.107+.223*s():-.17*s(),y=1.374*s()-.687;if(e===2&&f%2||e===3&&f%3)continue;const w=t.frame(p*k(h),-.022,p*F(h),_(-u,h,.277*y));cc(w,r,e,v,g,m*(e>=2?1.24:1),b,y)}}else{const l=o?7:i?8:9;for(let f=0;f<l;f++){const h=W*f/l+s()*.761,d=.113+.53*s(),p=k(h),u=F(h),m=(o?.67+s()*.432:i?.67+.16*s():.632+.421*s())*(1-.24*d),g=s()*.27-.11,v=w=>x(p*(d*w+.09)+u*g*w*w,m*w-.055,u*(d*w+.09)-p*g*w*w),b=o?7902022:7556140;e<2?t.tube([v(-.107),v(.311),v(.704),v(1)],[.022,.017,.011,.006],"twig",b,e?3:5):e===2&&t.rod(v(-.103),v(.982),.024,.009,"twig",b,3,!1);const y=5;for(let w=0;w<y;w++){const z=w&1?-1:1,S=.369+w*(.612/(y-1))+.032*s(),M=v(S),j=h+z*(.196+s()*1.374),T=.19+.169*s(),A=M.clone().add(x(k(j)*T,.069+.119*s(),F(j)*T)),P=c();e<2&&t.rod(M,A,.0093,.0038,"twig",b,e?3:4,!1);const L=7;for(let R=0;R<L;R++){const V=s(),O=j+(R===L-1?0:(R%2?-1:1)*(.335+1.127*s())),N=(o?1.084:1.047)*s()-(o?.431:.203)-.21*(1-S),G=(o?.214:i?.131:.142)+s()*(o?.166:.119),Y=G*(o?.144+.096*s():.34+.186*s()),D=o?.033+.151*s():.093*s(),U=s()*2.14-1.07,Q=J(P,(.616+.53*V)*(.593+.48*S));if(e>=2){if(R!=L-1||e===3&&w%2)continue;const Z=t.frame(M.x,M.y,M.z,_(-.28-N*.43,j,U));cc(Z,r,e,Q,T+G*.856,o?.119:i?.187:.225,D,U);continue}if(e===1&&R%3===1)continue;const I=M.clone().lerp(A,.115+.885*R/(L-1)),K=t.frame(I.x,I.y,I.z,_(-N,O,U*.517));cc(K,r,e,Q,G,Y*(e?1.673:1),D,U)}}}}return jr(t,!1,!0)}function P6(r,e){const t=te(411931),s=x(),o=x(0,-1);for(const i of w4){const n=i.kind===0,a=i.spacing,c=i.rows,l=n?.717:.632;for(let f=0;f<c;f++){const h=(f-(c-1)*.5)*a,d=t();for(let p=-i.w+.38+t()*.39;p<i.w;p+=l){const u=h+k4(i,p)+.057*(t()-.5),m=i.x+i.c*p-i.s*u,g=i.z+i.s*p+i.c*u;if(S4(m,g)<.593||z4(i,p,h)<.24||t()<.034)continue;const b=ve(m,g);if(e.blocked(m,g,b,.267,.891)||e.sight.distance(s.set(m,b+2.71,g),o,2.49)<2.48)continue;const y=.869+.213*t(),w=y*(n?.659:.39),z=y*(n?.939:.479)*(.867+.134*d);r(n?ia:qr,m,g,w,z,.931+.223*t()+.183*d,t()*W)}}}}function L6(r){const e=te(805771);function t(o,i,n,a){const c=ve(i,n),l=Ye(i,n),f=Ut(i,n);if(c<l-(o===Ss?.176:.021)||f>1.42||xe(i,n)>.137||Bt(k0,i,n)>.28||et(i,n,.319)||gn(i,n)>.04||ce(i,n)<18||o!==Ss&&a>1&&xe(i+.56,n)+xe(i-.56,n)+xe(i,n+.56)+xe(i,n-.56)>.314)return;const h=(1-.21*E(f))*(o===oa?.898:o===Ss?.913:.783),d=1-.34*q(.024,.21,xe(i,n)+.274*H(xe(i-.79,n),xe(i+.79,n),xe(i,n-.79),xe(i,n+.79))),p=a*(.846+.309*e())*h*d,u=a*(o===Ss?.614:o===oa?.784:1.164)*(.819+.328*e())*h*d;r(o,i,n,u,p,.76+e()*.489,e()*W)}function s(o,i,n,a,c,l){for(let f=0;f<a;f++){const h=e()*W,d=c*Math.sqrt(e());t(o,i+d*F(h),n+d*k(h),l*(1-.49*d/c)*(.819+.441*e()))}}for(let o=0;o<2970;o++){const i=e()*275-138,n=e()*231-136,a=i>25&&i<131&&n>-72&&n<20,c=i<-35&&i>-123&&n>-14&&n<75,l=i>24&&i<88&&n>19&&n<86,f=qe(i*.137,n*.137);if(l||i>77&&i<132&&n<-93&&n>-141)continue;const h=Bt(bi,i,n),d=Ut(i,n);if(!a&&e()<.371-.241*f-.271*d-.4*h||c&&d<.45&&h<.1&&e()<.864||i>-11&&i<11&&n>35&&n<60)continue;const p=e()<(a?.203:.091)+.139*f,u=h>.52&&e()<.54?Ss:p?w3:ac,m=c?.797:a?1.41:1.19;s(u,i,n,3+he(e()*4),1.62+e()*1.94,m*(.773+e()*.571))}for(const o of wr){const i=O0(o,.82);for(let n=1;n<i.length;n++){const a=i[n],c=i[n-1],l=Math.atan2(a.x-c.x,a.z-c.z);for(const f of[1,-1]){const h=qe(.25*a.x+.234*f,.266*a.z);if(!(e()<.35-.42*h))for(let d=o.width*.69;d<o.width+9;d+=.33){const p=a.x+F(l)*d*f,u=a.z+k(l)*d*f;if(ve(p,u)<a.y-.048)continue;const m=.684+.608*e();s(Ss,p,u,3+he(3*e()),.927,.471+e()*.461);const g=1.08+e()*2.43;e()<.736&&s(e()<.119?w3:ac,p+g*F(l)*f,u+g*k(l)*f,3,1.318,m);break}}}}for(let o=0;o<1430;o++){const i=e()*66+22,n=e()*64+19,a=qe(i*.23,n*.23);if(a<-.23||qe(i*.043,n*.043)<-.49)continue;const c=e()<.944?oa:ac;s(c,i,n,2+he(e()*3),1.61+1.31*e(),(.719+.887*e())*(1+a*.394))}for(const[o,i,n,a,c,l]of[[45.89,52.31,31,2.43,1.38,0],[47.55,53.8,23,2.61,1.8,0],[44.3,54.58,28,2.03,1.44,0],[49.12,57.02,40,3.671,2.04,0],[46.38,62,37,3.1,1.79,0],[47.22,49.44,37,3.91,1.61,0],[51.63,47.03,56,4.62,2.14,0],[40.04,52.82,36,3.16,1.62,0],[41.2,56.72,28,2.13,1.51,0],[42.57,48.11,36,3.54,1.59,0],[49.87,36.46,29,2.99,1.43,0],[-46.69,-1.24,17,3.46,1.57,1],[-44.17,6.18,28,4.19,1.37,1],[-43.52,14.24,14,3.38,1.07,2],[-38.17,10.06,15,2.88,1.24,1],[-27.92,16.79,16,3,1.21,1],[-27.12,22.31,14,3.647,.809,1],[-51.96,-17.12,34,6.21,1.728,1],[-58.16,-26.13,19,4.868,1.16,1],[31.09,14.61,21,3.72,1.19,1],[36.42,6.92,15,2.84,1.048,1],[51.64,-22.62,44,5.54,1.49,1],[63.43,-24.72,47,5.143,1.477,1]])s(l,o,i,n,a,c)}const k3=25;function C6(r,e,t,s){const o=ki(r),i=new Map,n=new Uint32Array(rc.length),a=te(5331),c=new Ft,l=new mt,f=x(),h=x(0,1),d=new Fe,p=(M,j,T,A,P,L,R)=>{const V=he(j/19),O=he(T/19),N=V*1024+O;let G=i.get(N);G||(G=[],i.set(N,G));const Y=Co(j,T);d.setFromUnitVectors(h,Y.lerp(h,M===Ss?.847:M>=ia?.587:.673).normalize()).multiply(_(0,R));const D=D4(j,T);if(D<1.61&&M<ia){const I=.079+.921*q(.28,1.61,D);A*=I,P*=I}const U=ve(j,T)-.039*P;t.mark(j,T,.314+A*1.014,M===Ss?.394:M===qr?.67:.757),c.compose(f.set(j,U,T),d,x(A,P,A)),l.setRGB(.807+.256*a(),.873+.197*a(),.767+.391*a()).multiplyScalar(L);const Q=(.819+.36*a())*E(.472+(P+A)*.314,.614,1.33);G.push(j,U+P*.45,T,M,1/Q,a()),c.toArray(G,G.length),l.toArray(G,G.length),n[M]++};L6(p),P6(p,s);const u=Array.from(i.values(),M=>{const j=x(1e5,1e5,1e5),T=x(-1e5,-1e5,-1e5);for(let P=0;P<M.length;P+=k3)f.set(M[P],M[P+1],M[P+2]),j.min(f),T.max(f);const A=3+j.distanceTo(T)*.5;return{at:j.lerp(T,.5),radius:A,data:new Float32Array(M)}});i.clear();const m=(M,j,T)=>{const A=he(M/4),P=M%4,L=new Ps(T||A6(A,P),o,j);return L.name="林下 · "+rc[A]+" "+P,L.frustumCulled=!1,L.count=0,L.visible=!1,L.instanceColor=new hs(new Float32Array(j*3),3),L.instanceMatrix.setUsage(Gt),L.instanceColor.setUsage(Gt),P<3&&L.layers.enable(6),e.add(L),L},g=Array.from({length:rc.length*4},(M,j)=>({mesh:m(j,j%4===3?n[he(j/4)]:128),pick:[]})),v=x(0,1e5),b=x(),y=x();let w=-1,z=0,S=0;return M=>{const j=r.cam,T=r.quality;j.getWorldDirection(y);const A=Math.tan(j.fov*C/360)/j.zoom,P=A*ce(1,j.aspect);if(T===w&&S===r.density&&$(P-z)<.025&&M.distanceToSquared(v)<.138&&y.dot(b)>.998)return;w=T,S=r.density,z=P,v.copy(M),b.copy(y);for(const D of g)D.pick.length=0;const L=E(.53/A,.78,1.78)*(.923+.077*r.density),R=F(.232+Math.atan(P)),V=[1.981,3.44,5.129,6.846][T]*L,O=[5.226,8.43,12.53,16.81][T]*L,N=[11.828,18.564,28.571,37.895][T]*L,G=[52,91,132,161][T]*E(L,.91,1.219),Y=[.607,.794,.957,1][T]*E(S,.456,1);for(let D=0;D<u.length;D++){const{at:U,radius:Q,data:I}=u[D],K=f.subVectors(U,M),Z=K.length();if(!(Z>219+Q||Z>Q+21&&K.dot(y)<Z*R-Q))for(let X=0;X<I.length;X+=k3){const se=I[X]-M.x,oe=I[X+1]-M.y,ie=I[X+2]-M.z,ae=Math.sqrt(se*se+oe*oe+ie*ie),ne=I[X+3];if(ne>=ia?ae>218:ae>G||ae>13&&I[X+5]>Y)continue;const le=ae*R>y.x*se+y.y*oe+y.z*ie+2.318;if(le&&ae>19)continue;const me=ae*I[X+4],ye=le?2:me<V?0:me<O?1:me<N?2:3;g[4*ne+ye].pick.push(D,X+6)}}for(let D=0;D<g.length;D++){const U=g[D],Q=U.pick,I=Q.length/2;let K=U.mesh;if(I>K.instanceMatrix.count&&(e.remove(K),K.dispose(),U.mesh=K=m(D,2**Math.ceil(Math.log2(I)),K.geometry)),K.visible=!!(K.count=I),!I)continue;const Z=K.instanceMatrix.array,X=K.instanceColor.array;for(let se=0;se<I;se++){const oe=u[Q[se*2]].data,ie=Q[se*2+1];for(let ae=0;ae<16;ae++)Z[16*se+ae]=oe[ie+ae];X[3*se]=oe[ie+16],X[3*se+1]=oe[ie+17],X[3*se+2]=oe[ie+18]}K.instanceMatrix.clearUpdateRanges(),K.instanceColor.clearUpdateRanges(),K.instanceMatrix.addUpdateRange(0,I*16),K.instanceColor.addUpdateRange(0,I*3),K.instanceMatrix.needsUpdate=K.instanceColor.needsUpdate=!0}}}const dt=8,z3=e4+`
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
}`,D6=Dt+fs+`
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
}`;function R6(){const r=te(35873),e=[],t=[],s=[],o=[[],[],[]];for(let n=0;n<19;n++){const a=n*2.399+r()*.76,c=.012+r()*.108,l=.048+.114*r(),f=F(a)*c,h=k(a)*c,d=a+.516*(r()-.5),p=F(d),u=k(d),m=(.0049+.0044*r())*(n<6?1.152:.863),g=(.577+.599*r())*(n<6?1.086:.793),v=.642+.621*r(),b=(r()-.5)*1.86,y=n<7?0:n<13?1:2,w=(S,M,j,T)=>{const A=d+j,P=M*m*T;e.push(k(A)*P,g*S,-F(A)*P),s.push(f,h,p*l,u*l),t.push(S,M,v,y)},z=e.length/3;for(const S of[0,.282,.627]){const M=(1-S)**.681;for(const j of[-1,1])w(S,j,S*b,M)}w(1,0,b,0),o[0].push(z,z+1,z+2,z+2,z+1,z+3,z+2,z+3,z+4,z+3,z+5,z+4,z+4,z+5,z+6),y<2&&o[1].push(z,z+1,z+4,z+4,z+1,z+5,z+4,z+5,z+6),y||o[2].push(z,z+1,z+6)}const i=(n,a,c,l,f)=>{const h=e.length/3;return e.push(c,n,a),s.push(-.036,.019,.087,-.047),t.push(n/1.548,a/.021,l,f?4:3),h};for(let n=0;n<=3;n++){const a=.516*n,c=i(a,-.0024,0,.893,!1);i(a,.0024,0,1.043,!1),n&&o[0].push(c-2,c-1,c,c,c-1,c+1)}for(let n=0;n<6;n++){const a=2.4*n,c=1.13+n*.069,l=F(a)*.018,f=k(a)*.018,h=i(c,0,0,.824,!0);i(c+.094,f-.0036,l-.002,.951,!0),i(c+.142,f*1.44,l*1.36,1.151,!0),i(c+.094,f+.0036,l+.002,1.037,!0),o[0].push(h,h+1,h+3,h+1,h+2,h+3)}return{pos:Je(e,3),profile:Je(t,4),stem:Je(s,4),index:o.map(n=>new Il(n,1))}}function V6(r,e){const t=R6(),s={value:25},o={...r.uniforms,uReach:s},i=new Pe({name:"稻芒 · 草叶",uniforms:o,vertexShader:z3,fragmentShader:D6,side:nt});r.meadowDepth=new Pe({name:"稻芒 · 投影",uniforms:o,vertexShader:z3,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:nt,colorWrite:!1});const n=new B0;e.add(n);function a(g,v){const b=te(4577+g*8192+v),y=[],w=[],z=g*dt,S=v*dt;let M=1/0,j=-1/0;for(let L=0;L<1852;L++){const R=z+b()*dt,V=S+b()*dt;if(ce(R,V)<11.29||Bt(k0,R,V)>.343)continue;const O=xe(R,V);if(O>.479||gn(R,V)>.124)continue;const N=D0(R,V),G=Ye(R,V);if(N<G-.031||et(R,V,.18))continue;const Y=2*(ve(R+.25,V)-ve(R-.25,V)),D=2*(ve(R,V+.25)-ve(R,V-.25)),U=ce(Y,D);if(U>1.07||U>.65&&b()>.54)continue;const Q=E(.526+.31*qe(R*.417,V*.417)+.37*qe(R*.139,V*.139)+.114*qe(R*1.48,V*1.48)),I=1-q(.063,.468,O);if(b()>.734+.52*Q||Q<.034||I<.039)continue;const Z=(b()<.087+.379*(1-I)+.279*(1-Q)?.077+.073*b():(.142+.293*Q)*(.473+b()*.711))*(.474+.526*I)*(1-.318*U),X=E(.342+qe(R*.139,V*.139)*.295+.241*qe(R*.59,V*.59)+b()*.262-.251*(1-q(0,3,N-G)));y.push(R,N-.016-.019*U,V,Z),w.push(b()*W,Y,D,X),M=Math.min(M,N),j=Math.max(j,N)}if(!y.length)return null;const T=new nn;T.setAttribute("position",t.pos.clone());const A=t.index[0].clone();A.setUsage(Gt),T.setIndex(A),T.setAttribute("blade",t.profile.clone()),T.setAttribute("stalk",t.stem.clone()),T.setAttribute("tuft",new hs(new Float32Array(y),4)),T.setAttribute("detail",new hs(new Float32Array(w),4)),T.instanceCount=y.length/4,T.boundingSphere=new br(x(z+dt*.5,(M+j)*.5,S+dt*.5),ce(dt*.74,(j-M)*.5)+.72);const P=new vt(T,i);return P.layers.enable(8),P.name="Meadow · "+g+","+v,n.add(P),{m:P,current:0,minY:M,maxY:j}}const c=new Map;function l(g,v,b){let y=1/0,w=-1/0;for(let S=0;S<=dt;S+=ct)for(let M=0;M<=dt;M+=ct){const j=ve(v*dt+S,b*dt+M);y=Math.min(y,j),w=H(w,j)}const z=[y,w];return c.set(g,z),z}const f=new Map;let h=500,d=500,p=900,u=-1,m=-1;return g=>{const v=r.quality;if(n.visible=v>0,!v||ce(h-g.x,d-g.z,p-g.y)<1.13&&u===v&&r.density===m)return;h=g.x,d=g.z,p=g.y,u=v,m=r.density;const b=s.value=[0,14,24,31][v],y=he(g.x/dt),w=he(g.z/dt),z=Math.ceil(b/dt)+1,S=new Set;for(let M=y-z;M<=y+z;M++)for(let j=w-z;j<=w+z;j++){const T=H(0,$(g.x-(M+.5)*dt)-dt*.5),A=H(0,$(g.z-(j+.5)*dt)-dt*.5);if(ce(T,A)>b+1.21||M*dt<U0||j*dt<G0||M*dt>=U0+ol||j*dt>=G0+ol)continue;const P=M*1024+j;if(!f.has(P)){const[G,Y]=c.get(P)??l(P,M,j);if(ce(T,A,H(0,g.y-Y,G-g.y))>b+1.21)continue}S.add(P),f.has(P)||f.set(P,a(M,j));const L=f.get(P);if(!L)continue;const R=H(0,g.y-L.maxY,L.minY-g.y),V=H(0,ce(T,A,R)-1.18);if(L.m.visible=V<b,!L.m.visible)continue;const O=L.m.geometry,N=V<b*.425?0:V<b*.682?1:2;if(L.current!==N){const G=t.index[N].array,Y=O.index;Y.array.set(G),Y.clearUpdateRanges(),Y.addUpdateRange(0,G.length),Y.needsUpdate=!0,O.setDrawRange(0,G.length),L.current=N}O.instanceCount=Math.ceil(O.getAttribute("tuft").count*Math.min(1,(v===1?.43:v===2?.841:1)*m))}for(const[M,j]of f)S.has(M)||(j&&(j.m.visible=!1),f.size>149&&(j&&(n.remove(j.m),j.m.geometry.dispose()),f.delete(M)))}}class E6{constructor(e){this.r=e,Yd(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,o=this.scenery=new Cp(e,t,s.sight),i=new b5,n=jp(e,t),a=Mu(e,t,s,o);_u(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),U5(e,t,s),$5(e,t,s),D5(e,t,s),this.forest=q6(e,t,s,a,o);const c=V6(e,t),l=C6(e,t,i,s);lu(o,s),hu(o),cu(o,s);const f=T6(e,t,i,o.seedlings);this.floor=wu(e,t,i),o.finish(),e.shelter.attach(t),this.cranes=ru(e,t),this.grass=h=>{this.floor(h),this.forest(h),n(),f(h),c(h),l(h),o.update()},this.cave=g5(e,this.under,this.river),e.uniforms.uLampGrid.value=ju(),this.switch("surface")}r;surface=new B0;under=new B0;land=new n2;cave;zone="surface";stream=new B0;river=new B0;clouds=new B0;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const pt=8,Bi=(r,e)=>"ribbon"+((r>0?pt+1:0)+e),ff=r=>r<0?.223:.172,df=r=>.014*r-.003,fr=.136,ql=.115;function B6(r){const e=te(1664);r.piece("head",t=>{const s=t.frame(-.005,fr+.009,ql-.008,_(-.41,-.116,-.127));for(const i of[-1,1]){const n=s.frame(.011*i,.001*i,.001,_(.041*i,.43*i,.136*i));n.ball(0,0,0,.019,.012,.011,"knotband",3420470,18);for(let a=0;a<4;a++)n.frame(0,0,0,_(.053*a,.416*i-.041*a,.24*i+.31*a)).ring(0,.0023*(a-1.5),0,.018,.012,.0027,"knotband",3881278,24,7)}const o=s.frame(-.002,.001,.003,_(-.074,-.032,.152));o.loft([[-.014,.009,.008],[-.011,.013,.012],[0,.01,.015],[.011,.013,.01],[.015,.008,.008]],"knotband",4604747,21);for(const i of[-1,1])o.tube(Array.from({length:31},(n,a)=>{const c=a/30*W;return x(.0122*F(c),.009*i+.0013*k(c),.0134*k(c))}),.00141,"knotband",5394005,6)});for(const t of[-1,1]){const s=ff(t);for(let n=0;n<=pt;n++)r.joint(Bi(t,n),"head",df(t),fr-s*n/pt,ql);const o=r.geo.start,i=r.joints.get(Bi(t,0)).pos.y;r.piece(Bi(t,0),n=>{const a=(c,l,f)=>{const h=k(3*C*c+.94*l*t+.76),d=.26+.74*q(0,.36,l),p=(c-.5)*(.02+.014*d)-.002*t*F(l*5)+.001*k(l*8),u=l**12*(.0058*k(4*c+t)+9e-4*F(21*c)),m=.0041*h*(1.39-.67*l)+d*.00157*k(15*c-2.9*l)+.0015*k(12*l+3*c);return f.set(p,-l*s+u,m)};n.patch("knotband",t>0?4604746:4933457,16,33,a,.125,.733,(c,l)=>.74+.223*k(C*c)+.089*F(3*C*c+l*t)-.077*l);for(const c of[.017,.983]){const l=f=>a(c,f,x());n.tube(Array.from({length:32},(f,h)=>l(h/31)),934e-6,"knotband",5721940,5);for(let f=0;f<26;f++){const h=x(c<.5?.00123:-.00123,0,44e-5);n.rod(l((f+.08)/26).add(h),l((f+.68)/26).add(h),29e-5,32e-5,"binding",8745841,3)}}for(let c=0;c<22;c++){const l=a(e(),1,x()),f=e()**1.74*.012,h=l.clone().add(x(.002*(e()-.5),-.001-f,.002*e()));n.rod(l,h,42e-5,1e-4,"knotband",J(5722201,e()*.52+.71),4)}});for(let n=o;n<r.geo.start;n++){const a=E((i-r.geo.p[n*3+1])/s)*pt,c=ee(pt-1,Math.floor(a)),l=a-c;r.indices[4*n]=r.ids.get(Bi(t,c)),r.indices[4*n+1]=r.ids.get(Bi(t,c+1)),r.weights[4*n]=1-l,r.weights[4*n+1]=l}}}const Ti=x(),o1=x(),jn=x(),st=x(),pf=x(),Tl=x(),dr=x(),lc=x(),S3=x(0,-1,0),uf=x(),mf=new Fe,qn=new Fe,hc=new Fe,ms=new Fe,M3=x(),i1=x();class j3{constructor(e){this.d=e,this.span=ff(e)/pt}d;p=Array.from({length:pt+1},()=>x());v=this.p.map(()=>x());prev=this.p.map(()=>x());span;reset(){this.p[0].set(df(this.d),fr,ql);for(let e=1;e<=pt;e++){const t=e/pt;st.set(this.d*(.086+.047*k(6*t)),-1,.043+.112*F(4.5*t)),this.p[e].copy(this.p[e-1]).addScaledVector(st.normalize(),this.span),this.v[e].setScalar(0)}}force(e,t,s,o,i){const n=E(s*.144+.43*i),a=B(5.83,7.7,n),{p:c,d:l}=this,f=ee(17.7,s*s*(l<0?.236:.193))+i*(36-5*l);for(let h=1;h<=pt;h++){const d=h/pt,p=k(t*(6.37+.86*l)+1.42*l-6.89*d),u=F(t*(13.1+1.43*l)-d*9.47+l*2.671),m=.95+1.79*o+n*6.3+i*6.47,g=this.v[h];jn.copy(uf).addScaledVector(pf,.69+.51*d),jn.x+=l*(.619+.17*d)+m*(.724*p+.42*u)*d,jn.z+=f*(.54+.69*d)+.28+m*(.28*p+.275*u)*d,jn.y+=i*(8+m*.27*u)+n*$(s)*1.186*u*d,g.multiplyScalar(Math.exp(-e*a)).addScaledVector(jn,e),this.prev[h].copy(c[h]),c[h].addScaledVector(g,e)}}solve(e,t,s){const{p:o,d:i}=this,n=o[e],a=o[e-1],c=e/pt;e>1?(i1.subVectors(a,o[e-2]),st.subVectors(n,a).sub(i1).multiplyScalar(t),n.sub(st),a.addScaledVector(st,2),e>2&&o[e-2].sub(st)):(st.set(i*.102,-1,.127).normalize(),n.lerp(st.multiplyScalar(this.span).add(a),.031)),st.subVectors(n,a);const l=st.length();l<1e-5?st.set(0,-1,0):st.multiplyScalar(1/l);const f=l-this.span;e>1&&a.addScaledVector(st,f*.37),n.addScaledVector(st,-f*(e===1?1:.63));const h=.072+.045*q(.004,.11,n.y)-ee(.038,n.x*n.x*3.63);if(n.z=H(n.z,h,.041-.062*c),n.y=ee(n.y,fr+.095*c),s>0){lc.copy(dr).addScaledVector(Tl,E(st.subVectors(n,dr).dot(Tl)/s)),st.subVectors(n,lc);const d=st.lengthSq();d<.044**2&&(d<1e-8&&st.set(-1,0,0),n.copy(lc).addScaledVector(st.normalize(),.044))}}finish(e){const{p:t}=this;for(let s=1;s<=pt;s++){const o=this.v[s].subVectors(t[s],this.prev[s]).multiplyScalar(1/e);o.lerp(this.v[s-1],ee(.29,e*14)),o.clampLength(0,3.11),st.subVectors(t[s],t[s-1]).normalize(),o.addScaledVector(st,-.14*o.dot(st))}}bind(e,t,s){const{p:o,d:i}=this;for(let n=0;n<=pt;n++){const a=e.b[Bi(i,n)];a.position.copy(o[n]),i1.subVectors(o[ee(n+1,pt)],o[H(0,n-1)]).normalize(),a.quaternion.setFromUnitVectors(S3,i1);const c=n/pt,l=-.172*i+.273*k(4.17*c+.39*i)+c*(.378*k(t*2.932-4.1*c+i)+.133*F(t*5.21+1.44*i-6*c)),f=E(-this.v[n].x*.24,-.62,.62)+.249*k(9*t-6.18*c+i)*s;a.quaternion.multiply(mf.setFromAxisAngle(S3,l+c*f))}}}class U6{tails=[new j3(-1),new j3(1)];pivot=x();rot=new Fe;age=-1;solve(e,t,s=0){const{head:o}=e.b,i=e.animTime;o.getWorldPosition(Ti),o.getWorldQuaternion(hc),qn.copy(hc).invert(),o1.subVectors(this.pivot,Ti).applyQuaternion(qn);const n=o1.lengthSq(),a=t<=0||t>.11||this.age<0||$(i-this.age)>.2||n>4;this.age=i;const c=E(e.speed,0,8),l=ee(1,c*.151+s),f=e.mat.defines?.STAGE?0:e.mat.uniforms.uSurface?.value.z||0,d=(.715*k(1.4*i+.5*Ti.x+.27*Ti.z)+.26*F(2.31*i+.86*Ti.z))*(1+.86*f)+f*3.69;pf.set(d,0,d*.54).applyQuaternion(qn),uf.set(0,-11.2,0).applyQuaternion(qn),ms.copy(qn).multiply(this.rot),ms.w<0&&ms.set(-ms.x,-ms.y,-ms.z,-ms.w);let p=0;e.b.weapon.parent===e.b.scabbard&&e.mood!=="rest"&&s<.14&&(o.worldToLocal(e.tip(.171,dr)),o.worldToLocal(e.tip(-.294,M3)),p=Tl.subVectors(M3,dr).lengthSq());const[u,m]=this.tails;if(a)for(const w of this.tails)w.reset();const g=a?1:H(1,Math.ceil(t*120)),v=a?1/144:t/g,b=1/g;o1.multiplyScalar(b).clampLength(0,v*(.68+.51*l));const y=.29+.122*l;ms.slerp(mf.identity(),1-b*y);for(let w=0;w<g;w++){if(!a)for(const z of this.tails){for(let S=1;S<=pt;S++){const M=z.v[S],j=z.p[S],T=S/pt;M.applyQuaternion(ms),j.applyQuaternion(ms).addScaledVector(o1,T*.28)}z.force(v,i+t*(w+1-g)*b,c,f,s)}for(let z=0;z<7;z++)for(let S=1;S<=pt;S++){const M=(.022-.018*S/pt)*ee(1,v*128);u.solve(S,M,p),m.solve(S,M,p);const j=u.p[S],T=m.p[S],A=.026+.009*S/pt,P=T.x-j.x;if(P<A&&$(j.z-T.z)<.027&&$(j.y-T.y)<.026){const L=.45*(A-P);j.x-=L,T.x+=L}}for(const z of this.tails){for(let S=1;S<=pt;S++){const M=z.p[S],j=z.p[S-1];st.subVectors(M,j).normalize(),M.copy(j).addScaledVector(st,z.span)}a||z.finish(v)}}for(const w of this.tails)w.bind(e,i,l);this.pivot.copy(Ti),this.rot.copy(hc)}}const n1=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,55,-9],[67,57,9],[63,27,19],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,66,-9],[73,64,14],[72,46,29],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,85,9],[79,83,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(r=>new Ct(r.map(([e,t,s])=>x(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function p2(r,e,t=0){const s=W*(r-Math.floor(r)-.5),o=s<0?-1:1,i=$(s)/C,n=E(e)*(n1.length-1),a=Math.min(n1.length-2,Math.floor(n)),c=n-a,l=m=>{const g=n1[E(m,0,n1.length-1)].getPoint(i);return g.x*=o,g},f=l(a),h=l(a+1),d=f.clone().lerp(h,c*c*(3-2*c));d.addScaledVector(h.clone().sub(l(a-1)),.5*c*(1-c)*(1-c)),d.addScaledVector(f.sub(l(a+2)),.5*c*c*(1-c));const p=d.clone().sub(x(0,.074,.025)).normalize(),u=t+(.0024*k(s*14+e*2)+.0015*F(s*28+e*3.36))*(1-.76*e);return d.addScaledVector(p,u),d.y+=.0011*k(s*29+e*4)+.0018*k(s*9-e*1.7)+.0023*F(34*s)*q(.23,0,e),d.x+=.0034*k(e*C*2.7),d}function G6(r){const e=te(6354),t=(o,i,n=0)=>{const a=p2(o,i,n),c=q(-.025,-.078,a.z),l=Math.exp(-((a.x-.004)**2/12e-5));a.y+=c*(.0056*q(.4,0,i)-.0031*l+8e-4*F(a.x*72)),a.z+=.0061*c*q(.05,.19,i)+.0019*l*c;const f=q(.047,.072,$(a.x))*q(.143,.064,a.y)*q(-.043,.016,a.y);return a.x*=1.006+.013*k(42*a.y+31*a.z)-.036*f,a.z+=f*q(-.063,-.023,a.z)*q(.048,.008,a.z)*.004,a.z+=.0099*c*q(.111,.143,a.y)*q(.182,.152,a.y),a.y-=.005*q(.138,.21,a.y),a.z+=.0053*q(.12,.185,a.y),a},s=2236192;r.piece("head",o=>{const i=()=>J(s,.59+1.07*e());o.patch("combed",s,96,28,(p,u,m)=>m.copy(t(p,u)),38,1,(p,u)=>.54+.51*k(C*u)+.087*k(p*73));for(let p=0;p<153;p++){const u=p/153,m=.007+e()*.012,g=.0014+.0056*e(),v=.037*(e()-.51),b=e()*W;o.patch("combed",i(),3,16,(y,w,z)=>{const S=u+(y-.5)*m+w*v+k(C*w)*.007*F(u*24+b),M=g*(.28+k(C*y)*.61)*(.32+.71*k(C*w));z.copy(t(S,w,M))},1,1,(y,w)=>.739+.381*k(y*C)-.113*w)}const n=(p,u,m,g=!1,v=1)=>{const b=new Ct(p),y=e()*6.28,w=(e()-.5)*1.26,z=e()*.00108+26e-5;o.patch(g?"fringe":"combed",i().multiplyScalar(v),u>.0026?2:1,12,(S,M,j)=>{j.copy(b.getPoint(M));const T=q(.052,.086,$(j.x))*q(.175,.072,j.y);j.x*=1-.079*T;const A=q(.042,.012,$(j.x))*q(-.077,-.102,j.z);j.y+=A*(.0053+.0012*k(j.x*173)),j.z+=.0039*A,j.z+=q(-.137,-.103,j.z)*q(-.039,-.091,j.z)*q(.127,.161,j.y)*.0052;const P=m+w*M+.16*k(y+M*4.2),L=u*(S-.5)*(.64+k(C*M)*.54)*(1-.972*M**3);j.x+=L*F(P)+z*k(y+9*M),j.z+=L*k(P)+z*F(y+11*M),j.y+=L*.28*k(y+3*M)},1,1,(S,M)=>.89+.24*M)};for(let p=0;p<157;p++){const u=e(),m=(e()-.5)*.068,g=.003+e()*.012,v=Array.from({length:7},(b,y)=>{const w=y/6;return t(u+w*m,.017+w*.93,g*k(C*w)*(.86+.3*F(w*7.1)))});n(v,21e-5+e()*68e-5,u*W,!1,1.08)}{const p=te(9397);for(let u=0;u<142;u++){const m=p(),g=p(),v=p(),b=(m-.5)*.104,y=q(.033,.052,$(b)),w=.1288-.023*y-.0028*F(b*121)+.0035*k(262*b)-.006*v,z=-.093+(w-.122)*.48+.021*(b/.054)**2,S=(b+.013*k(b*248))*.276,M=[x(b*1.15,.163-.011*y,-.064+.025*y),x(b+S,.152-.011*y,-.089+.021*y),x(b+.67*S,.136-.015*y,z-.001-.008*g),x(b+.29*S,w+.007,z-.005),x(b,w,z+.005)];n(M,16e-5+56e-5*g,.52*(m-.5),!1,1.44)}}for(let p=0;p<129;p++){const u=p%2===0?1:-1,m=u*e()*.117,g=e()-.5,v=.5+m,b=u*.009+g*.017,y=t(v,.079,8e-4);y.y-=.004+e()*.009,y.z-=.0016;const w=y.clone().add(x(-u*.003,-.004,.006)),z=y.clone().lerp(t(v+b,.132,.006),.53);z.x+=.0014*k(m*88+g*.32),z.z-=.003;const S=[w,y,z,t(v+b,.213,.009+.005*e()),t(v+b*.66,.33,.004),t(v,.57,.001)];n(S.reverse(),19e-5+58e-5*e(),.55*u,!1,2.21)}for(const p of[-1,1]){for(let g=0;g<50;g++){const v=e(),b=e()-.5,y=e(),w=e(),z=p*.5,S=[x(p*(.051+b*.026),.157+y*.021,-.046+.044*v),x(p*(.068+y*.009),.138+b*.028,-.072+.052*v),x(p*(.071+v*.008+y*.004),.099+b*.033,-.069+.054*v),x(p*(.071+v*.006+y*.005),.074+b*.028,-.059+.046*v),x(p*(.069+v*.004+.007*b),.037-w*.016,-.052+.038*v),x(p*(.061+v*.012+.009*b),.032-w*.046,-.039+.031*v+.012*b)];n(S,(g<9?.0028:79e-5)*(.49+.88*y),z*C,!0,.78)}for(let g=0;g<42;g++){const v=e(),b=e(),y=e()-.5,w=e(),z=p<0?.007:0,S=[x(p*(.012+.029*v),.15+y*.011,-.084+.01*v),x(p*(.036+.019*v),.148+y*.018,-.109+.005*v),x(p*(.062+.013*v),.122+.028*y,-.095+.016*v),x(p*(.063+.018*v),.095+.014*y,-.078+.017*v),x(p*(.058+v*.022+.012*y),.073-.041*b-z,-.077+.016*v+y*.008)];g<12&&(S[1].x*=.76,S[2].x*=.78,S[3].x*=.81,S[4].x*=.82,S[2].z-=.015,S[3].z-=.017,S[4].z-=.021,S[4].y+=.034),n(S,(g<18?64e-5:.00128)*(.3+w),.56*p,!0,1.24)}for(let g=0;g<22;g++){const v=e(),b=e(),y=e()-.5,w=e(),z=g<9,S=z?.019+.024*v:.044+.031*v,M=z?.068+.049*b:.011+.072*b,j=z?-.089+.009*w:-.049+.031*w,T=[x(p*S,.164+b*.019,j+.054),x(p*(S+.017),.164+.014*y,j+.006*y),x(p*(.071+v*.014),.127+w*.027,j-.016*b),x(p*(.075+v*.021),.102+.029*y,j+.012),x(p*(.081+v*.016),.073+.03*y,j+.011),x(p*(.068+v*.021),M,j-.019*y+.008)];z&&(T[1].x*=.75,T[2].x*=.78,T[3].x*=.78,T[4].x*=.82,T[5].x*=.796,T[1].z-=.014,T[2].z-=.015,T[3].z-=.009,T[4].z-=.014,T[3].y+=.016,T[4].y=.091+M*.124),n(T,(g%4?84e-5:.00173)*(.54+b),.6*p,!0,1.17)}const u=te(447+p*971),m=u()*.007;for(let g=0;g<5;g++){const v=g<2,b=g===0?-.005:g===1?.001:.011,y=.006+.0078*g+m,w=.056+b+(p>0?.002:-.004),z=v?.089-g*.034+u()*.012:.038-.014*(g-2)-.016*u(),S=v?0:.005+.0055*(g-2),M=[x(y*p,.171,-.053),x((y+.011)*p,.159,-.084+.004*g),x((w-.012)*p,.143,-.105+S),x(w*p,.116,-.104+S),x((w+.003)*p,.095,-.098+S),x((w+.012*u())*p,B(.091,z,.49),-.094+1.88*S),x((w-.01+u()*.021)*p,z,-.087+2.4*S)];for(let j=0;j<16;j++){const T=u()-.5,A=(u()-.5)*.003,P=u()-.5,L=M.map((R,V)=>{const O=V/6;return R.clone().add(x(p*T*(.003+.012*k(O*C))+.004*P*O,O*O*.026*P+.001*k(O*7+j),A-.002*T*O+O*O*(j%5===0?-.011*u():.003*T)))});n(L,(j<4?.00179:51e-5)*(.51+.76*u()),.36*p+.27*P,!0,.75+.52*u())}}for(let g=0;g<39;g++){const v=u(),b=u()-.5,y=u(),w=u(),z=-.061+.093*v,S=[x(p*.037,.168,.017),x(p*(.075+.009*y),.151+.018*b,z-.019),x(p*(.088+.008*y),.124+.022*b,z-.016),x(p*(.086+.009*y),.091+.031*b,z-.019),x(p*(.078+.018*y),.091-.064*w,z-.007+.017*b),x(p*(.068+.016*y+.012*b),.078-.113*w,z+.004*w+.024*b)];n(S,(g%9===0?91e-5:43e-5)*(.64+u()*.61),p*.93+.7*b,!0,.97)}for(let g=0;g<60;g++){const v=e(),b=e(),y=(e()-.5)*.022,w=.5+p*(.3+.2*v),z=t(w,.05,.003),S=z.clone();S.y-=.017+.025*b,S.x-=p*.012*e(),S.z+=y;const M=S.clone().add(x(y,-.013*e(),.008*e())),j=[t(w,.58,.003),t(w+.013*p,.35,.011*e()),t(w,.18,.009),z,S,M];n(j,69e-5+e()*.0026,v*p*2,!0,.94)}}const a=te(67904);for(const p of[-1,1]){const u=(g,v,b)=>{const y=.065+.0091*k(C*v)+.0031*k(g*C+v)-.0039*q(.71,1,v),w=.137-v*(.078+.015*q(.46,.92,g))-.014*k(C*v),z=-.03+v*(.083-.104*g)+.004*g+.007*F(g*6+v*3.2);b.set(y*p,w,z)};o.patch("combed",J(s,.86),18,14,u,4,1,(g,v)=>.61+.249*F(g*13.39+v*6));for(let g=0;g<64;g++){const v=g/63,b=a()-.5,y=a(),w=a(),z=Array.from({length:7},(S,M)=>{const j=M/6,T=x();return u(v,j,T),T.x+=p*(.004+.004*k(j*C)*y+.003*b+.0053*j),T.y+=.019*b*j+.003*w*j*j,T.z+=.007*b-.005*j*y,T});n(z,51e-5+.00156*w,.92*p,!1,.72+.61*y)}for(let g=0;g<33;g++){const v=a(),b=a(),y=-.046+.023*b,w=[x(.053*p,.119,-.069),x(.079*p,.096,y-.016),x((.074+.009*b)*p,.064,y-.009),x((.072+.004*v)*p,.035,y),x((.069+.009*v)*p,.02-.016*v,y+.002*b),x((.065+.009*v)*p,.001-.027*b,y+.0014*v)];n(w,23e-5+47e-5*a(),.78*p,!0,.91+a()*.66)}const m=te(4999+73*p);for(let g=0;g<42;g++){const v=m(),b=m(),y=m(),w=m(),z=[x(.065*p,.136,.027),x(.082*p,.114,.034-.048*y),x((.082+.005*b)*p,.079,.026-.043*y),x((.074+.004*b)*p,.061-.013*v,.023-.021*y),x((.07+.004*b)*p,.04-.026*v,.026-.018*y+.007*w),x((.064+.006*b)*p,.021-.03*v,.013-.014*y+.012*w)];n(z,g%5===1?51e-5:.0011+.0029*w,-1.16*p,!1,.784+.62*b)}for(let g=0;g<68;g++){const v=.5+p*(.09+.291*m()),b=m(),y=m()-.5,w=.016*m(),z=.006+.166*m(),S=.45+.41*m(),M=Array.from({length:8},(j,T)=>{const A=T/7,P=v+.013*k(A*5+6*b)*A+.056*y*A;return t(P,z+S*A,(.0041+w*(.41+.61*b))*k(C*A))});n(M,29e-5+51e-5*b,p*(.89+y),!1,1.53+.72*b)}for(let g=0;g<31;g++){const v=a(),b=a(),y=a(),w=[x(.058*p,.124,.061),x((.076+.005*v)*p,.101,.046-.039*b),x((.077+.004*y)*p,.076,.037-.021*b),x((.069+.003*y)*p,.044,.032-.012*b),x((.052+.018*y)*p,.012-.019*v,.026+.024*b)];n(w,.00122+.0027*v,-.87*p,!1,.893)}for(let g=0;g<39;g++){const v=a(),b=.51+.045*p+.047*p*v,y=a(),w=b+p*.056,z=[t(b,.52),t(b,.38,.006),t(w,.227,.007),t(w+.024*p,.146,.003),t(w+.042*p,.093,.002)],S=z[z.length-1].clone();S.y-=.012+.008*v,S.x+=p*y*.008,S.z-=.009*a(),z.push(S),n(z,18e-5+y*58e-5,.48*p,g%5===1,1.14)}}for(const{s:p}of o.buckets.values()){const u=p.p;for(let m=0;m<u.length;m+=3){const g=u[m],v=u[m+1],b=u[m+2],y=$(g),w=g<0?-1:1,z=q(.014,.094,b)*q(.188,.112,v),S=q(.04,.068,y)*q(.11,.038,v)*q(-.032,-.008,b)*q(.067,.008,b),M=q(.045,.07,y)*q(.107,.036,v)*q(-.068,-.041,b)*q(.003,-.036,b),j=q(.083,.011,v);u[m]-=w*(.0062*z*q(.035,.083,y)+.0032*S+.0034*M),u[m+1]+=S*(.007+.006*k(154*g+94*b))+.005*M,u[m+2]-=b*z*(.141+.156*j),u[m+2]+=S*(.0026+.006*j),u[m+2]-=.003*M}}const c=o.frame(.002,.174,.065,_(.896,.06,-.104));c.ball(0,.005,0,.04,.047,.042,"hair",s,21);const l=(p,u,m)=>{const g=p*W,v=-.017+u*.031+.0043*k(g-.24+u)+.0021*F(3*g+u*.23);return x(k(g)*m,v,F(g)*m*1.03)};for(let p=0;p<3;p++){const u=(g,v,b)=>{const y=v*.531+p*.274+.072*F(W*g+p),w=.0457-.0029*y+.0019*k(v*C)+.0012*F(12*g+2*v)+.0015*p;b.copy(l(g,y,w))},m=J(4342090,.88+e()*.31);c.patch("knotband",m,41,6,u,1.136,.11,(g,v)=>.79+.21*k(v*C));for(const g of[.012,.972])c.tube(Array.from({length:46},(v,b)=>{const y=x();return u(b/45,g,y),y}),.00101,"knotband",m,5)}const f=(p,u,m)=>{const g=C*(u-.5),v=.021+k(g)*.041,b=(.039+.004*F(3*p+u*3)+m)*F(g);return x(k(p)*b,v,.004+F(p)*b*1.023)};c.patch("combed",s,44,21,(p,u,m)=>m.copy(f(W*p+.61*u,u,0)),17,1);for(let p=0;p<36;p++){const u=W*p/36,m=.238+.18*e(),g=.002+e()*.004;c.patch("combed",i(),4,12,(v,b,y)=>{y.copy(f(u+m*(v-.5)+.44*b+.095*F(u+b*4),b,g*k(C*v)))},1,1)}for(let p=0;p<2;p++){const u=(m,g,v)=>{const b=W*m,y=(p+g)*.0072+.034+.002*k(b*3+.5*p),w=.0405+92e-5*k(g*C)-.0029*p+.0021*F(3*b+1.4);v.set(k(b)*w,y,.004+F(b)*w)};c.patch("linen",4530209,51,5,u,1,.06);for(const m of[.09,.93])c.tube(Array.from({length:52},(g,v)=>{const b=x();return u(v/51,m,b),b}),69e-5,"binding",6964791,5)}const h=c.frame(-.003,.042,.003,_(-.13,.24,.21)),d=(p,u,m)=>{const g=B(-C*.5,C*.5,u),v=.036+k(g)*(.034+m)+.0025*k(7*p+5*g)*F(g),b=k(p)*(.036+m)*F(g)-.004*F(g*2),y=F(p)*(.042+m)*F(g)+.004;return x(b,v,y)};h.patch("combed",s,41,14,(p,u,m)=>m.copy(d(W*p+.5*u,u,0)),15,1);for(let p=0;p<54;p++){const u=W*p/54,m=.0015+.0059*e(),g=.16+.237*e();h.patch("combed",i(),3,11,(v,b,y)=>{y.copy(d(u+g*(v-.5)+.27*b+.18*k(3*u)*k(3*b),b,m*(.12+.88*k(C*v))))},1,1)}for(let p=0;p<39;p++){const u=p%2?-1:1,m=e()-.5,g=e()-.5,v=e(),b=u*1.71+v*.59,w=new Ct([d(b,.24,0),d(b,.45,.005),d(b+.064*u,.64,.005),x(u*(.037+.009*v),.059+.012*m,.019+.034*g),x(u*(.04+.009*v),.048+.012*m,.013+.039*g),x(u*(.051+.007*v+.009*g),.018+.03*m,.023+.048*g)]).getPoints(9);h.tube(w,w.map((z,S)=>(16e-5+25e-5*v)*(1-.89*(S/9)**2)),"hair",i(),3)}for(let p=0;p<111;p++){const u=W*e(),m=e(),g=p%4===0,v=.76*e(),b=Array.from({length:10},(y,w)=>{const z=w/9;return d(u+v*z,.026+(g?.58:.95)*z,.004+m*(g?.032:.013)*k(C*z*(g?.58:1)))});h.tube(b,b.map((y,w)=>(13e-5+28e-5*m)*(1-.91*(w/9)**4)),"hair",J(s,1.6+e()*.83),3)}}),B6(r)}const yo=10717027,a1=6525834,Fl=3485232,gf=(r,e)=>Math.exp(-(r*r)/(e*e));function O6(r){const e=r.frame(0,0,0,_(.068,-.036,.043)),t=e.frame(0,-.002,0);for(let n=0;n<5;n++)t.frame(0,-.006+n*.006,0).ring(0,0,0,.043+.002*k(n),.042,.0032,"metal",n%2?a1:yo,37,5);const s=te(82133);for(let n=0;n<9;n++){const a=e.frame(0,.008,0,W*n/9),c=n===0?.095:.053+.032*s(),l=(h,d,p,u=0)=>{const m=(h-.5)*2;return p.set(.023*m*(.771+.29*k(C*d))*(1-d**2)+d*d*.016,c*d,.042+.011*k(C*d)+.007*m*d+.005*(1-m*m)+u),p};a.patch("metal",n%2?4481117:5523517,6,9,(h,d,p)=>l(h,d,p),.037,.087);for(const h of[0,.483,1])a.tube(Array.from({length:10},(d,p)=>l(h,p/9,x(),61e-5)),.00143,"metal",yo,5);const f=l(.49,.29,x(),.002);a.ball(f.x,f.y,f.z,.0047,.009,.00171,"metal",a1,8,_(0,0,-.23))}const o=e.frame(.006,.022,.004,_(.127,.057,.136));o.rod(x(-.108,0,0),x(.096,0,0),.001,.0037,"metal",yo,7);for(const n of[.057,.062,.067,.083])o.rod(x(n,0,0),x(n+.003,0,0),.005,.005,"metal",yo,8);o.ball(.078,0,0,.009,.006,.006,"metal",a1,10),o.ball(.098,0,0,.007,.005,.005,"metal",yo,9);const i=e.frame(0,.019,-.05,_(C/2));i.ring(0,0,0,.022,.022,.0029,"metal",yo,23,5),i.ball(0,-.001,0,.009,.005,.016,"metal",a1,13);for(const n of[-1,1])i.tube([x(.006*n,0,.011),x(.026*n,0,.023),x(.035*n,0,.046),x(.032*n,0,.053),x(.024*n,0,.038)],[.0014,.0021,.0029,.0017,48e-5],"metal",yo,5)}function vf(r,e){const t=(i,n,a,c=0)=>{const l=(2*i-1)*2.11,f=k(l),h=F(l),d=gf(l,.297),p=q(.952,1.99,$(l)),u=k(l*2.1-2.6*n+.63*F(5*n))+.72*F(6.91*l+n*4.1),m=(.0028*k(19*n+2.44*l)+.00171*k(33*n+4*l))*q(0,.141,n),g=B(.087,.091,n)+.003*F(24*n+6*l)+.004*k(C*n)+c,v=.039+.011*d-.0155*k(1.85*l)**2+.018*p,b=-.123+.064*f*f+.076*p+.014*k(l*3),y=B(.095,.092,n)+.0064*k(C*n)+.009*d+.0034*u+m+c,w=-.027-.005*d+.041*n**3;return a.set(f*g,B(v,b,n)+.0038*u*k(C*n),w-h*y),a},s=e?77:37,o=e?27:16;r.patch("blackSilk",14077899,s,o,t,.931,.439,(i,n)=>.78+.182*F(n*5.1+i)+.088*k(n*21-i*6));for(const[i,n]of[0,.039,.067,.883,.994].entries()){const a=Array.from({length:s+1},(c,l)=>t(l/s,n,x(),.0011));r.tube(a,i===0?.0018:.00114,i===0?"leather":"binding",i===1?6895666:i===3?4207672:Fl,4)}if(e)for(const i of[-1,1]){for(let c=0;c<23;c++){const l=.5+i*c*.0148,f=t(l,.059,x(),.0028),h=t(l+.00931*i,.066,x(),.0028);r.rod(f,h,61e-5,54e-5,"binding",8679517,4)}for(let c=0;c<3;c++){const l=.5+(.183+c*.033)*i,f=Array.from({length:19},(h,d)=>{const p=d/18;return t(l-i*.126*p,.082+p*(.41+c*.08),x(),.0023)});r.tube(f,.00126,"binding",c===0?7881527:5325113,5)}const n=t(.5+.213*i,.174,x(),.0043),a=r.frame(n.x,n.y,n.z,_(0,-.964*i,.41));a.box(0,0,0,.018,.014,.002,"metal",7230017,_(0,0,C*.25)),a.ball(0,0,-.0019,.0047,.0047,.0026,"metal",Fl,10)}}function W6(r,e){const t=te(7581);r.piece("knot",s=>{if(e)for(let o=0;o<37;o++){const i=(o/36-.5)*2,n=t(),a=t(),c=.026*n,l=.028*t()-.014,f=.467+.23*a-.117*$(i),h=p=>{const u=p/15,m=i*(.037+.024*q(0,.53,u))+.012*k(u*7+i*.76)+l*u;return x(m,-f*u+.004*F(7*u),.013+c+.08*q(.02,.432,u)+.019*u+.007*k(8*u+n))},d=Array.from({length:16},(p,u)=>h(u));s.tube(d,d.map((p,u)=>(.0041+.006*n)*(.94+.175*k(C*u/15))*(1-q(.673,1.04,u/15))+19e-5),"hair",J(2433574,.54+.79*t()),5);for(let p=0;p<2;p++){const u=t()>.825,m=d.map((g,v)=>g.clone().add(x((t()-.5)*.0027,.004*p,.0038+.0034*F(v*1.22))));s.tube(m,64e-5,"hair",J(u?8877930:4471608,.44+.37*t()),3)}}for(const o of[-1,1]){const i=(e?.391:.226)+(o>0?.048:0),n=(a,c,l)=>{const f=.021+.019*k(C*c),h=e?.151:.096;l.set(o*(.021+.068*c+.024*k(6*c))+(a-.5)*f,-c*i+.011*F(a*C)+.012*k(4*c),.028+h*q(0,1,c)+.02*c+.007*k(C*a+13*c))};s.patch(e?"mist":"scarlet",e?11917011:12222313,7,23,n,.109,1.11),s.tube(Array.from({length:24},(a,c)=>{const l=x();return n(.941,c/23,l),l}),.0012,"metal",yo,4)}},s=>["knotEnd",q(.08,.35,-s.y)])}function H6(r){const e=r.role==="guide",t=te(e?783:4482),s=e?2367522:1907228,o=()=>J(s,.53+.77*t()),i=(n,a,c=0)=>{const l=p2(n,a,c),f=q(0,.28,a)*q(.8,.12,a),h=q(-.016,-.096,l.z),d=gf(l.x-.002,.008);return l.y+=h*(.006*f+.003-.003*d),l.z-=h*.0032*f,l.y-=(e?.002:.007)*q(.6,.95,a),l.x*=1.043,l};r.piece("head",n=>{n.patch("combed",s,97,29,(c,l,f)=>f.copy(i(c,l)),52,1,(c,l)=>.68+.33*k(C*l));for(let c=0;c<83;c++){const l=c/83,f=.012+.008*t(),h=.021*t(),d=.002+.006*t();n.patch("combed",o(),4,13,(p,u,m)=>{m.copy(i(l+f*(p-.5)+h*u,u,(.0018+d*k(C*p))*(.21+.73*k(C*u))))},1.096,1,(p,u)=>.67+.38*k(C*p))}for(let c=0;c<176;c++){const l=t(),f=.014*(t()-.5),h=.0036+.006*t(),d=t(),p=Array.from({length:10},(u,m)=>i(l+f*m/9,.036+.096*m,h*k(C*(m+.09)/10)));n.tube(p,p.map((u,m)=>23e-5+53e-5*k(C*m/9)),"hair",e&&d>.84?J(10984330,.27+.56*t()):o(),3)}for(const c of[-1,1]){const l=new Ct([x(.039*c,.162,-.086),x(.064*c,.131,-.078),x(.073*c,.093,-.059),x(.074*c,.057,-.046),x(.072*c,.022,-.047),x(.073*c,-.009,-.048),x(.069*c,-.04,-.051)]);for(let f=0;f<62;f++){const h=t(),d=.013*(h-.47),p=.012*(t()-.5),u=e?.72+.439*t():.47+.268*t(),m=Array.from({length:12},(v,b)=>{const y=b*u/11,w=l.getPoint(E(y));return w.y-=.23*Math.max(y-1,0),w.x+=c*(p+.0042*k(y*3.16)),w.z+=d+.006*k(4*y+7*h)+.007*y*(t()-.5),w}),g=53e-5+81e-5*t();n.tube(m,m.map((v,b)=>g*(1-q(.422,1,b/11))+84e-6),"hair",e&&t()>.846?J(8483937,.21+.37*t()):o(),3)}}const a=n.frame(0,e?.176:.178,.074,_(e?.261:.488,-.045,.018));a.ball(0,.039,0,.045,.049,.043,"hair",s,23);for(let c=0;c<39;c++){const l=a.frame(0,0,0,W*c/39),f=.041+.01*t();l.tube([x(.004,.002,f*.78),x(-.001,.032,f),x(-.005,.059,f*.977),x(.005,.078,f*.7),x(.009,.086,.006)],[.0028,.005,.0064,.005,.0021],"hair",o(),4)}if(e)O6(a);else{for(let l=0;l<7;l++)a.frame(0,-.005+.0043*l,0,_(.076*k(l*3),0,-.083)).ring(0,0,0,.044,.046,.0042,"binding",J(5710622,.59+.73*t()),29,4);const c=a.frame(0,.009,-.045);c.box(0,0,0,.024,.025,.007,"metal",N6,_(0,0,C*.25)),c.box(0,0,-.004,.014,.016,.005,"metal",Fl,_(0,0,C*.25)),vf(n,!0)}}),W6(r,e)}const N6=9200465,Tn=[[62.03,62.03,62.03,87.84,87.61,89.32],[63.47,61.58,61.72,88.34,87.66,90.82],[64.55,61.09,61.26,89.21,87.86,91.38],[65.23,60.59,60.78,90.04,87.95,91.74],[65.72,60.09,60.31,90.43,87.97,91.58],[66.04,59.61,59.96,90.42,87.86,91.1],[66.16,59.24,59.78,89.99,87.63,90.24],[66.19,59.04,59.76,89.11,87.04,89.11],[66.12,59.02,59.87,87.57,85.92,87.62],[65.92,59.26,60.17,85.52,84.27,85.78],[65.62,59.78,60.67,83.04,81.81,83.47],[65.3,60.77,61.54,80.18,78.34,80.97],[64.96,62.32,62.88,77.31,74.75,78.42],[64.65,64.65,64.65,74.39,71.64,75.31],[65.34,65.34,65.34,70.21,69.03,70.74]];function co(r,e){const t=Tn.length-1,s=E(r)*t,o=Math.min(t-1,Math.floor(s)),i=s-o,n=Tn[Math.max(0,o-1)][e],a=Tn[o][e],c=Tn[o+1][e],l=Tn[Math.min(t,o+2)][e];return a+.5*i*(c-n+i*(2*n-5*a+4*c-l+i*(3*(a-c)+l-n)))}function $6(r){for(const e of[-1,1]){const t=te(78317+e*1411);for(const o of[!0,!1]){const i=r.geo.start,n=o?1:-1;r.piece("head",a=>{const c=a.shape("lid"),l=72,f=7;for(let h=0;h<=l;h++){const d=h/l,p=e*(18.5+28*d),u=co(d,o?0:1)+(o?.113:-.371)*k(d*C),m=co(d,2),g=co(d,o?3:4),v=co(d,5),b=q(0,.19,d)*q(.985,.78,d);for(let y=0;y<=f;y++){const w=y/f,z=q(.37,1,w),S=(o?1.93:1.39)*w,M=.091*k(w*C)-1.49*z,j=u+n*S,T=g+.28*b+M-.285+(o?.37:.57)*w,A=c.vertex(p*.001,j*.001,-T*.001,d,w+(o?0:2),o?5583145:12745830,.73+.27*b),P=m-n*.13+n*S,L=v+.11*n+.127*b+M-.297+.19*w;r.morphs.set(i+A,[0,(P-j)*.001,(T-L)*.001,0]),h&&y&&c.quad(A-f-2,A-1,A,A-f-1)}}})}const s=r.geo.start;r.piece("head",o=>{const i=o.shape("lashes");for(let n=0;n<75;n++){const a=.087+.843*(n+.34*t())/75,c=18.5+28*a,l=co(a,0),f=co(a,3),h=co(a,2),d=co(a,5),p=(1.84+2.41*t())*(.38+.74*q(.035,.58,a)),u=1.32*t()-.68+(a-.35)*3.46,m=.41+.64*t(),g=.029+.052*t();for(let v=0;v<=6;v++){const b=v/6,y=g*(1-.889*b**1.65);for(let w=0;w<2;w++){const z=w===0?1:-1,S=c+u*b+z*y,M=l+.149-.14*b+b*b*m+z*y*.56,j=f-.38+p*b,T=i.vertex(.001*e*S,.001*M,-.001*j,a,b,3154209);r.morphs.set(s+T,[0,.001*(h+.02-.756*b+b*b*m*.65-M),.001*(j-d+.24-p*.91*b),0]),w&&v&&i.quad(T-3,T-1,T,T-2)}}}})}}function Q6(r){return r==="guide"?4:r==="stranger"||r==="bandit"?5:r==="hunter"?6:r==="villager"?7:r==="vendor"?3:r==="elder"?2:r==="smith"?1:0}function I6(r,e){const t=te(3933),s=r.role==="smith",o=()=>J(s?4800055:3614754,.35+t()*.978);for(let i=0;i<(s?206:94);i++){const n=t()-.5,a=n*.084,c=$(n)*2,l=t(),f=-.114+.022*c**1.84,h=-.027-.011*l+c*c*.008,d=(.52+t()*.98)*(s?.0013:.00176),p=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([x(a,h,f+.011),x(a*.99,h-.006,f),x(a*.94,h-p*.64,f-.003+l*.006),x(a*.82,h-p,f+.009)],[28e-5,d,67e-5,45e-6],"hair",o(),3)}for(const i of[-1,1])for(let n=0;n<(s?87:44);n++){const a=t(),c=.01+t()*.012,l=.003+.029*a,f=.009-.005*a+t()*.004,h=-.116+.015*a*a;e.tube([x(i*l,f,h+.009),x(i*(l+.002),f-.005,h),x(i*(l+.005),f-c*.68,h-.001),x(i*(l+.006),f-c*(.51+.66*a),h+.002)],[65e-5,.0011,73e-5,8e-5],"hair",o(),3)}}function Y6(r,e){const t=te(432+r.role.charCodeAt(0)*37),s=r.role==="smith",o=r.role==="elder",i=s,n=o?6510929:s?3354155:r.masked?1644829:2169886,a=r.masked?7610907:o?5002839:s?5521457:5849916,c=()=>J(n,.41+1.33*t()),l=(p,u,m=0)=>{const g=p2(p,u,m);return g.y-=q(.2,.95,u)*(o?.041:s?.015:0),g.z+=q(.2,.95,u)*(o?.023:s?.012:.004),g};e.patch("combed",n,i?61:36,i?19:13,(p,u,m)=>m.copy(l(p,u)),37,1,(p,u)=>.51+.54*k(C*u));const f=i?76:41;for(let p=0;p<f;p++){const u=p/f,m=.014+.021*t(),g=.007*t(),v=.021*(t()-.5);e.patch("combed",c(),2,i?11:7,(b,y,w)=>{w.copy(l(u+v*y+(b-.5)*m,y,.0011+g*(.147+.86*k(C*b))*k(C*y)))},1,1,(b,y)=>.61+.35*k(C*b)+.2*y)}for(let p=0;p<(i?107:50);p++){const u=t(),m=.05*(t()-.5),g=.004+.013*t(),v=Array.from({length:8},(w,z)=>l(u+z*m/7,z*.134+.029,g*k(z*.42))),b=32e-5+58e-5*t(),y=r.old&&t()<(s?.46:.64);e.tube(v,v.map((w,z)=>b*k(.04+z*.437)),"hair",y?J(11446172,.54+t()*.34):c(),3)}for(const p of[-1,1])for(let u=0;u<(i?34:21);u++){const m=t(),g=t()-.5,v=.037-t()*(r.woman?.084:.035),b=-.069+m*.051,y=r.old&&t()<.32;e.tube([x(p*(.048+g*.012),.167,b+.036),x(p*(.066+g*.018),.131,b-.003),x(p*(.071+.012*m),.098+g*.029,b),x(p*(.07+.01*m),.055+g*.019,b+.007),x(p*(.063+.01*m),v,b+.012+g*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",y?J(9406076,.3+.62*t()):c(),3)}const h=e.frame(0,o?.139:s?.166:.181,o?.103:s?.072:.061,_(o?.88:.52,.041,-.068));h.ball(0,-.012,0,.048,.048,.042,"hair",n,15);const d=s?.046:.05;h.ball(0,.044,0,d,.044,d,"hair",n,16);for(let p=0;p<31;p++){const u=h.frame(0,.045,0,p*W/31),m=d*(.93+.13*t());u.tube([x(.006,.046,0),x(.004,.037,.63*m),x(0,.013,m),x(-.004,-.011,m),x(-.006,-.033,m*.74),x(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let p=0;p<4;p++)h.ring(0,-.013+p*.006,0,.048,.048,.006,"binding",J(a,.6+.25*t()),19,4);if(r.woman||s){const p=o?7562067:11174227;if(h.rod(x(-.083,-.01,0),x(.098,.028,0),.002,.004,s?"binding":"metal",p,7),r.woman&&h.ball(.093,.027,0,.014,.011,.011,"metal",o?6850936:14455403,9),r.role==="vendor"){const u=h.frame(.03,-.016,-.024,_(-.171,.28,-.352));u.tube([x(0,0,0),x(.024,.032,-.016),x(.041,.049,-.021)],.0022,"binding",7364660,5);for(let m=0;m<7;m++){const g=2.391*m,v=.019*Math.sqrt(m/6),b=u.frame(.034+v*F(g),.044+v*k(g),-.024-t()*.012,_(.18+t()*.33,-.48-.09*m,g));b.ball(0,0,-.001,.0031,.0032,.0027,"metal",10708009,6);for(let y=0;y<4;y++)b.frame(0,0,0,_(-.15,.26,y*C/2)).ball(0,.005,0,.0037,.0052,.0021,"linen",J(16768401,.79+t()*.36),6)}for(const m of[-1,1])e.rod(x(m*.083,.035,-.007),x(m*.084,.013,-.006),.0011,.0014,"metal",p,5),e.ball(m*.084,.011,-.006,.0037,.0068,.0037,"metal",9349525,7)}}r.masked&&vf(e,!1),(s||r.role==="villager")&&I6(r,e),(r.woman||r.masked)&&r.piece("knot",p=>{for(const u of[-1,1])p.patch("linen",a,5,14,(m,g,v)=>{v.set((m-.5)*.034+u*(.011+g*.024)+.012*k(g*5+u),-g*(u>0?.225:.173)-.014*m*m,.008+g*.077+.019*k(C*g)+.014*m+.013*k(m*4))},.04,.22,(m,g)=>.87+.29*k(2.1*m));p.ball(0,.001,.011,.023,.021,.017,"linen",J(a,.83),8)},p=>["knotEnd",q(.064,.18,-p.y)])}function _6(r){if(Ao(r,0),Ao(r,1),r.hero?$6(r):Ao(r,6),(r.hero||r.role==="smith"||r.role==="guide"||r.woman)&&r.piece("head",e=>{for(const t of[-1,1])for(const s of r.hero||r.role==="smith"?[.00369,.01046,.0167,.0223]:[.00369,.01046]){const o=s<.008?.00389:.00324,i=r.hero?-.1021+25*s*s:-.1047+14*s*s+(r.woman?.0056:r.role==="guide"?.0018:0),n=(r.hero?63e-5:-.00498)+.0016*(s/.0223)**2;e.frame(t*s,n,i,_(-.08,-t*s*(r.hero?38:26),-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*o,.00185],[-.00429,o,.00227],[.002,o,.00238],[.006,.83*o,.00165]],"enamel",13547414,11,(a,c,l)=>.54+.32*k(l*.92))}}),r.hero){G6(r);return}if(r.court){H6(r);return}r.piece("head",e=>Y6(r,e))}const bf=16053489,Al=5723218,di=(r,e)=>Math.exp(-(r*r)/(e*e)),r1=.188,X6=.332,Pl=.179,$n=(r,e,t,s,o)=>r*(1-o)**3+3*o*(1-o)*((1-o)*e+o*t)+s*o**3,yf=r=>.151+.038*q(0,1,r),Ll=r=>Pl+.181*(.5-.5*F(r*C)),xf=r=>.097*k(C*r)*(.92+.14*r),wf=r=>(e,t,s)=>{const o=(e-.5)*2*r,i=$(o),n=o*1.571,a=E((t-.5)*2),c=E(t*2),l=.0028*k(24*o-5*t+F(t*4.5))+.0021*k(13*o+t*9),f=.006*F(t*76+5*o+k(8*o+t*5))+.003*F(t*119-5*o),h=(l+f*di(t-.218,.147)+.0016*qe(e*42,t*33))*q(1,.77,i)*q(1,.87,t);if(t<=.5){const T=.151+.011*di(c-.48,.27)+.007*di(c-.78,.138);s.set((T+h)*k(n),B(-.014,Pl,c),r*(.118+.009*k(C*c)+h)*F(n));return}const d=yf(a),p=B(.151*k(n),o*d,q(0,.8,a)),u=q(.67,1,i),m=.189*i,g=r>0?.398:.278,v=E(m/.087),b=.404-.046*q(.034,.203,m),y=B(g,b,r>0?q(.035,.088,m):v),w=r>0?.068*(1-q(.019,.091,m)):.139*(1-v**1.99),z=B(B(Pl,y,a),Ll(a),u),S=$n(.118*F(n),.143-.043*i,.121-.016*i,w,a),M=B(S,xf(a),i**3.15),j=.0052*F(34*i+a*11)*di(a-.729,.272)*q(.28,.68,i)*q(1,.86,i);s.set(p+h*o,z,r*(M+h+j))};function u2(r,e){const t=!e||e.fine;r.piece("body",s=>{for(const o of[-1,1]){const i=e?.shell||(o>0?"shirtBack":"shirt"),n=wf(o);s.patch(i,e?.body??(r.hero?bf:15851464),t?60:24,t?42:14,n,1,1,(l,f)=>{const h=di(f-.47,.14)*(1-q(.01,.21,Math.min(l,1-l)));return(.73+.31*q(.111,.35,f))*(1-.38*h)*(.96+.057*k(l*22+3*f))});const a=(l,f)=>(n(.5+.5*l,1,f),f.y+=9e-4,f),c=Array.from({length:23},(l,f)=>a(.391+f*.605/22,x()));if(s.tube(c,.00214,"binding",e?.seam??4473415,5),!!t)for(let l=0;l<16;l++){const f=a(.412+.034*l,x()),h=a(.43+.034*l,x());f.y+=.0021,h.y+=.0021,s.rod(f,h,48e-5,6e-4,"binding",7695973,4)}}},s=>{if(s.y<.107)return["hip",.73*q(.107,0,s.y)];const o=q(.081,.149,$(s.x))*q(.106,.177,s.y);return[s.x<0?"capL":"capR",o]})}function q3(r,e,t){const s=!t||t.fine,o=e>0?0:.006,i=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(i.length=8);const n=u=>{const m=i.map((g,v)=>x(g[u]*e,g[u+1],g[u+2]-o*q(4,7,v)));return new Ct(m,!1,"catmullrom",.47)},a=n(0),c=n(3),l=(u,m,g,v=0)=>{const b=a.getPoint(m),y=c.getPoint(m),w=a.getTangent(m),z=x().crossVectors(y.clone().sub(b),w).normalize().multiplyScalar(e);g.copy(b).lerp(y,u);const S=.0029*k(u*C)+7e-4*F(m*44+u)+v;return g.addScaledVector(z,S),g},f=s?6:3,h=i.length*f,d=(u,m,g=0)=>l(u,m/h,x(),g);r.patch("binding",t?.lining??9863531,s?6:3,h,(u,m,g)=>{l(u*.355-.015,m*6.6/(i.length-1),g)},.041,.33,(u,m)=>.51+.25*k(u*C)),r.patch("binding",t?.lining??7693135,s?6:3,h,(u,m,g)=>{l(-.228*u,m*5.75/(i.length-1),g),g.y-=.024*u},.046,.35,()=>.57),r.patch(t?.shell||"shirtBack",t?.body??12960186,s?11:4,h,(u,m,g)=>{l(.03+u*(1.01+.3*q(0,.4,m)),m,g,-.007),g.y-=.004},.31,.746,()=>.72),r.patch(t?.trim||"sleeve",t?.edge??16777215,s?10:5,h,(u,m,g)=>{const v=.23-.21*q(5.2,6.16,m*(i.length-1));l(B(v,1,u),m,g,.0014)},t?.181:.263,t?1.543:.711,(u,m)=>1.02+.09*k(4.3*u)+.052*k(19*m));for(const[u,m]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const g=Array.from({length:h+1},(v,b)=>d(u>.5?u:u-.19*q(5.2,6.16,b/f),b,.0024));r.tube(g,m,t&&u<.99?"metal":"binding",t?.seam??(u<.24?8089697:Al),4)}if(!s)return;const p=Math.ceil(a.getLength()/.0076);for(let u=0;u<p;u++){const m=d(.874,h*(u+.07)/p,.0028),g=d(.873,h*(u+.69)/p,.0028);r.rod(m,g,49e-5,46e-5,"binding",8813421,3)}}function m2(r,e){q3(r,1,e),q3(r,-1,e)}function g2(r,e,t){const s=!t||t.fine,o=gt(e),i=te(o>0?782:971),n=r1*o;r.piece("sleeve"+e,a=>{const c=(f,h,d)=>{const p=W*f+C*o*.5,u=k(p)*o,m=F(p),g=m<0?-1:1,v=.5+Math.asin(E(u,-1,1))/C,b=q(-.77,.87,u),y=q(.977,.406,h),w=.008*k(3*p+h*2.1)+.005*k(5*p-2*h)+.0041*F(2*p-7*h),S=(.0059*k(5*p-1.9*h+.56*F(11*h))+.0032*k(9*p-h*3.3)+.0018*F(p*14+h*4)+.0028*F(21*h+4*p)*di(h-.29,.21)+.0022*F(36*h-3*p)*di(h-.54,.29))*y,M=$n(r1+.084*u,r1+.073*u,.164+.071*u+.024*b,yf(v),h),j=r.hero||t?$n(.011+.021*b+.006*m,.093+.037*b,.136+.197*b,Ll(v),h):$n(.111+.018*b+.006*m,.163+.018*b,.17+.197*b,Ll(v),h),T=$n(.092*m,.085*m,.101*m,g*xf(v),h);d.set(o*(M+S*u)-n,j-X6+w*y,T+S*m)};a.patch(t?.shell||"sleeve",t?.body??(r.hero?bf:15326143),s?84:26,s?33:13,c,1,1,(f,h)=>{const d=W*f+C*o*.5;return(1-.28*q(.09,-1,k(d)*o)*q(.086,.655,h))*(.93+.071*k(h*7+f*9))});const l=(f,h)=>{const d=x();return c(f,h,d),d};t&&a.patch(t.trim,t.edge,s?72:24,5,(f,h,d)=>{c(f,.004+.086*h,d),d.x*=s?1.044:1.075,d.z*=s?1.052:1.074},1.5,.124);for(const f of t?[.004,.093,.973]:[.007,.051,.067,.95,.987])a.tube(Array.from({length:s?85:29},(h,d)=>l(d/(s?84:28),f)),f<.01?.00222:.00106,"binding",t?.seam??(f<.01?4670794:Al),4);if(a.patch(t?.shell||"sleeve",t?.lining??7367009,s?48:24,6,(f,h,d)=>{c(f,0,d),d.x*=1-.46*h,d.z*=1-.35*h,d.y+=.028*h},.93,.15,()=>.65,!0),!t)for(let f=0;f<46;f++){const h=i(),d=l(h,0);a.rod(d,d.clone().add(x(.003,-.008*i(),.001)),69e-5,9e-5,"binding",J(Al,.72+i()),3)}},a=>{const c=a.x*o+r1,l=q(.276,.191,c)*(r.hero||t?q(-.177,-.153,a.y):q(-.17,-.144,a.y));return l>0?["cap"+e,l]:null})}const So=12552782,K6=9927008,Z6=12425335,pr=6176043;function J6(r,e){const t=new Ct([x(.086,.246,-.16),x(.102,.305,-.131),x(.111,.364,-.077),x(.11,.389,.006),x(.104,.348,.087),x(.064,.287,.122),x(.004,.21,.144),x(-.075,.134,.138),x(-.145,.064,.082),x(-.172,.034,.023)]),s=(o,i,n)=>{n.copy(t.getPoint(i));const a=t.getTangent(i),c=(o-.5)*.031,l=Math.atan2(a.x,Math.hypot(a.y,a.z));return n.x=e*(n.x+c*F(l)),n.y+=c*k(l),n.z+=e*.0024+.0014*k(C*o),n};r.patch("hide",Z6,6,28,s,1,.98,(o,i)=>.74+.21*i);for(const o of[.02,.98])r.tube(Array.from({length:34},(i,n)=>s(o,n/33,x())),.00198,"binding",pr,5);for(const o of[0,1])r.ball(e*(.086+o*.003),.257+.019*o,-.163+.006*o,.0049,.005,.0025,"metal",So,7);r.frame(.099*e,.31,-.13,_(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",So,14,4)}function e7(r){const e=te(8168);r.piece("hip",t=>{const s=t.frame(0,.147,0);for(const a of[-1,1])J6(s,a);const o=(a,c,l)=>{const f=2*a-1,h=.101+.097*q(0,.333,c)+.027*c,d=.091-.041*q(.127,.53,c),p=(.01*k(13*f+c*4.6)+.006*F(24*f-c*4))*(.26+.64*c),u=q(.316,.964,c);return l.set(f*h,.268-.717*c+.008*F(4*a+.6)*c+.028*q(.93,1,c)*f*f,-.188+.013*c-.092*u+f*f*d*q(0,.276,c)+p+.004*k(45*c+4*a)),l};s.patch("hide",J(13674117,1.38),42,48,o,1,1,(a,c)=>.95-.43*c+.097*k(6*a+5*c)-.26*q(.828,.97,c));for(const a of[0,1,2,3]){const c=h=>a<2?o(a,h,x()):o(h,a-2,x());s.tube(Array.from({length:41},(h,d)=>c(d/40)),.0046,"binding",5716778,6);const l=a<2?74:40,f=h=>{const d=a<2?o(a===0?.027:.973,h,x()):o(h,a===2?.017:.98,x());return d.z-=.0015,d};for(let h=0;h<l;h++)s.rod(f((h+.04)/l),f((h+.749)/l),96e-5,71e-5,"binding",J(K6,.72+.51*e()),3)}for(const a of[-1,1])s.ball(a*.081,.251,-.19,.006,.006,.0026,"metal",So,8);for(const a of[-1,1])s.ball(a*.169,.085,-.128,.006,.006,.0038,"metal",So,8);s.patch("hide",13216394,52,7,(a,c,l)=>{const f=a*W;l.set(.208*k(f),-.041+.061*c-.015*F(2*f),.175*F(f)-.024)},2,.37,(a,c)=>.54+.26*k(c*C));for(const a of[-.055,.007])s.ring(0,a,-.024,.208,.175,.004,"leather",3746337,46,5);const i=s.frame(.077,-.022,-.195,_(.056,-.38,-.124));for(const a of[-1,1])i.box(.041*a,0,0,.006,.078,.008,"metal",So),i.box(0,.036*a,0,.081,.005,.008,"metal",So);i.rod(x(.041,0,-.004),x(-.016,0,-.004),.0026,.003,"metal",So,5);for(let a=0;a<3;a++)s.ball(.017-a*.021,-.022,-.202+.002*a,.0026,.0026,.002,"metal",2434088,6);const n=s.frame(-.198,-.055,-.011,_(-.071,.366,.173));n.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",pr,17),n.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let a=0;a<2;a++){const c=a===0?.042:-.014;n.rod(x(0,-.039,c),x(-.026,.114-.049*a,c),.012,.015,"metal",a===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*q(.084,-.29,t.y)*q(0,.17,$(t.x))]:["body",q(.084,.279,t.y)]),r.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,o,i)=>{const n=(s-.5)*W,a=.008*F(n*9-3.17*o)+.004*F(19*n+5*o);i.set((.189+.041*o+a)*k(n),.151-o*.29+.012*F(5*n)*o,(.135+.044*o+a)*F(n)+.024*o)},1,1,(s,o)=>.54+.21*o)},t=>[t.x>0?"thighR":"thighL",q(.087,-.18,t.y)])}function t7(r){u2(r),r.piece("body",m2),e7(r);for(const e of l0){const t=gt(e);g2(r,e),r.piece("upper"+e,s=>{const o=(i,n,a)=>{const c=i*W,l=.075+.006*k(C*n)+.0023*k(6*c+8*n);return a.set(l*k(c),-.224+n*.067+.008*F(c),l*1.044*F(c)),a};s.patch("sleeve",13944753,36,7,o,1,.35,(i,n)=>.83-.12*k(9*n));for(const i of[.014,.18,.91])s.tube(Array.from({length:37},(n,a)=>o(a/36,i,x())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(i,n,a)=>.894+.08*F(4*n)-.17*q(2,5,a))},s=>["fore"+e,.44*q(-.224,-.323,s.y)]);for(const s of[2,4])Ao(r,s+(e==="R"?0:1));r.piece("fore"+e,s=>{const o=(i,n,a)=>{const c=W*i,l=.039+.028*n+.0028*F(39*n-1.78*k(c))+.004*k(n*C);return a.set(l*k(c),-.279+.193*n+.012*F(2*c+n),l*1.052*F(c)),a};s.patch("hide",13412487,32,31,o,1,.99,(i,n)=>.67+.17*F(4*i+n)+.06*k(n*25));for(const i of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(n,a)=>o(a/28,i,x())),i<.8?.0044:.0033,"leather",pr,6);for(let i=0;i<2;i++){const n=Array.from({length:31},(a,c)=>o(c/30,.16+i*.52+(i>0?-.49:.49)*c/30,x()).multiply(x(1.049,1,1.044)));s.tube(n,.006,"binding",J(pr,.89+i*.36),6)}for(let i=0;i<4;i++){const n=.19+.19*i,a=o(.5-.25*t,n,x());s.ball(a.x*1.053,a.y,a.z,.0033,.0047,.0043,"metal",So,7)}})}}const Ho=(r,e,t,s,o,i,n,a,c,l=!1)=>({shell:r,trim:e,body:t,edge:s,seam:o,lining:i,sash:n,hide:a,length:c,fine:l}),kf={guide:Ho("ivory","mist",15334143,11917286,11636051,13034459,3890272,5260602,.978,!0),stranger:Ho("blackSilk","scarlet",15853284,13019539,9990746,3551282,6561833,3614249,.809,!0),bandit:Ho("blackSilk","scarlet",14276566,12754831,7951939,3681062,7350052,4600113,.622),vendor:Ho("ivory","scarlet",15243377,16238224,11370837,15125908,6895657,6636084,.947),elder:Ho("ivory","mist",7307139,10271402,8482906,12762016,4344134,5259576,.895),hunter:Ho("ivory","mist",7500870,13151625,8876098,12097906,4407340,6503721,.613),villager:Ho("ivory","ivory",5533815,9941679,7825497,14006681,5260341,6833971,.551)},Js=(r,e)=>Math.exp(-(r*r)/(e*e)),hn=6791058,fn=4143424,mi=9398856,T3=10717027;function lt(r,e,t,s,o,i,n,a,c,l="binding"){const f=Array.from({length:n+1},(h,d)=>{const p=x();return e(B(t,o,d/n),B(s,i,d/n),p),p});r.tube(f,a,l,c,4)}function zf(r,e,t,s,o=11){const i=r.frame(e.x,e.y,e.z),n=te(141);i.cyl(0,-.009,0,.008,.015,"metal",mi,10);for(const a of[-.005,-.012])i.ring(0,a,0,.0083,.0083,.0016,"binding",8737836,9,4);for(let a=0;a<o;a++){const c=a/o*W,l=.007*k(c),f=.007*F(c),h=t*(.91+.14*n());i.tube([x(l*.76,-.013,f*.76),x(l,-.028,f),x(l*1.4,-.57*h,f*1.5+.008),x(l*1.69+n()*.003,-h,f*1.74+.009)],[.0019,.0027,.0026,28e-5],"binding",J(s,.56+.87*n()),3)}}function dn(r,e,t,s,o,i,n){const a=r.frame(e,t,s,_(C/2));a.ring(0,0,0,o,o,.0026,"metal",i,22,4),a.ring(0,-7e-4,0,o*.82,o*.82,o*.116,"metal",n?hn:fn,28,6),a.ball(0,.001,0,o*.27,.004,o*.27,"metal",n?hn:6300196,12);for(let c=0;c<4;c++){const l=a.frame(0,0,0,c*C*.5),f=[x(.03*o,0,.21*o),x(.34*o,0,.27*o),x(.49*o,0,.51*o),x(.33*o,0,.68*o),x(.22*o,0,.51*o)];l.tube(f,.0016,"metal",i,4)}}function s7(r,e){const t=r.masked,s=e.fine,o=r.role==="guide",i=s?64:28;r.piece("hip",n=>{const a=(h,d,p)=>{const u=W*h,g=k(d*27+u+1.2*F(3*u+5*d))*.0027+k(d*13+2*u)*.0024+.011*k(C*d);p.set((.165+g)*k(u),.119+.116*d+.009*k(u+.5),(.137+g)*F(u))};n.patch("linen",e.sash,i,s?24:13,a,1.03,.19,(h,d)=>.78+.16*F(7*d));for(const h of[-1,1]){const d=(p,u,m)=>{const g=W*p,v=.006*k(C*u)+h*.002,b=(u-.5)*.037+.184;m.set((.177+v)*k(g),b+h*.024*k(2*g-.713)+.003*F(5*g),(.147+v)*F(g))};n.patch(e.trim,t?13534822:e.edge,i,6,d,3.34,.138,(p,u)=>.89+.12*k(u*C)),lt(n,d,0,.056,1,.056,i,.00171,e.seam),lt(n,d,0,.971,1,.971,i,.0015,e.seam)}const c=(h,d,p)=>{const u=W*h,m=.003*F((d-.5)*C);p.set((.183+m)*k(u),.141+.052*d+.0051*F(2*u),(.155+m)*F(u))};n.patch("hide",J(e.hide,3.54),i,6,c,2.46,.223);for(const h of[.03,.941])lt(n,c,0,h,1,h,i,.0022,e.hide);const l=o?11374693:t?mi:7758148;if(s||t)for(let h=0;h<10;h++){if(h===5)continue;const d=W*h/10,p=.167+.0051*F(2*d),u=n.frame(.184*k(d),p,.157*F(d),d);u.box(0,0,0,.026,.055,.008,"metal",l),u.box(0,0,.004,.021,.047,.005,"metal",o?3692887:fn);for(const m of[-.016,.016])u.ball(0,m,.008,.0038,.0038,.0026,"metal",l,6)}const f=n.frame(.013,.177,-.161,_(0,-.081,-.05));f.box(0,0,0,.122,.057,.017,"metal",l),f.box(0,0,-.011,.114,.052,.011,"metal",o?3299674:fn);for(const h of[-1,1])f.box(.044*h,0,-.019,.021,.019,.003,"metal",l,_(0,0,C/4)),f.ball(.044*h,0,-.019-.003,.008,.007,.003,"metal",o?hn:4927013,8);if(s&&dn(f,0,0,-.021,.031,e.seam,o),r.role==="hunter"||r.role==="villager"){const h=n.frame(.151,.161,.048,_(-.13,.613,-.14));h.tube([x(0,0,0),x(.044,-.062,-.019),x(.064,-.122,-.022)],.012,"leather",e.hide,6);const d=h.frame(.065,-.18,-.02);d.loft([[-.083,.018,.028],[-.066,.056,.067],[-.031,.058,.072],[.014,.051,.064],[.032,.044,.057],[.043,.028,.041],[.059,.005,.011]],"leather",7294262,21,(p,u,m)=>(p.x+=.004*F(u*5),m===4?.6:1)),d.ring(0,.04,0,.047,.059,.007,"binding",10122833,13,4)}}),r.piece("strap",n=>{const a=n.frame(-.032,.023,-.247,_(.12,.05,-.123));for(const c of[-1,1]){const l=(f,h,d)=>{const p=(f-.5)*.043;d.set(c*(.023+.013*h+k(6*h+c)*.012)+p,.004-h*(c===1?.233:.321),-.015-.048*h+.018*k(h*4+c)+.007*F(9*f+h))};a.patch(e.trim,e.edge,7,13,l,.15,1.1);for(const f of[.04,.96])lt(a,l,f,0,f,1,12,.00132,e.seam)}if(s){const c=a.frame(.082,-.016,.015,_(.19,-.021,-.46));c.tube([x(0,0,0),x(.008,-.027,-.013),x(.016,-.089,-.025),x(.016,-.138,-.035)],.0034,"binding",e.sash,6);const l=c.frame(.016,-.162,-.036);dn(l,0,0,0,.038,e.seam,o),zf(l,x(0,-.036,0),.114,o?3965302:9384488)}},n=>["hip",q(-.11,-.009,n.y)])}function o7(r,e){const t=e.fine,s=r.role==="guide",o=t?38:19,i=t?42:19,n=e.length>.75;r.piece("hip",a=>{const c=(l,f,h)=>{const d=W*l,p=.161+(n?.096:.061)*f-.006*k(C*f)+f*.006*k(12*d+2*f);h.set(p*k(d),.184-(n?e.length-.091:.423)*f,(.125+(n?.067:.036)*f)*F(d))};a.patch(e.shell,J(e.body,.61),o,15,c,2.3,.88)},a=>[a.x<0?"thighL":"thighR",(n?.63:.77)*q(.12,-.221,a.y)*q(.015,.115,$(a.x))]);for(const a of l0){const c=gt(a);r.piece("robe"+a,l=>{const f=(p,u,m,g=0)=>{const v=u*((n?.112:.087)+.029*k(C*u)),b=q(.14,.937,u),y=B(-.128+.232*b,C+(a==="L"?.287:.042)-b*.397,p),w=.011*k(15*y-2*u+.91*k(4*y))+.0034*k(27*y-4*u)+.003*F(7*y+.75*u),z=.172+v+.014*k(C*u)+g+(.24+.76*q(0,.78,u))*w,S=.122*(1-k(C*p))+.024*F(7*p+c)+.019*k(21*p),M=c*z*k(y),j=.076-u*(e.length-.02)+u**3*S+.009*k(7*p+4*u),T=(z-.027-.024*b)*F(y)+.031*b;m.set(M-c*.122,j,T)};l.patch(e.shell,e.body,o,i,f,1.48,2.24,(p,u)=>(.95-.19*u+.061*k(47*p-3*u))*(.68+.32*q(0,.138,u)));const h=(p,u,m)=>f(p,.946+.054*u,m,.0067);l.patch(e.trim,e.edge,o,4,h,2.27,.173);for(const p of[.056,.969])lt(l,h,0,p,1,p,o,.00167,e.seam);const d=(p,u,m)=>f(.934+.066*p,u,m,.0079);if(l.patch(e.trim,e.edge,5,i,d,.193,t?3.67:1.4,(p,u)=>1-.23*u),lt(l,d,.024,0,.024,1,i,.00139,e.seam),t)for(const p of[.84,.872,.931])lt(l,(m,g,v)=>f(m,p,v,.0012),0,0,1,0,o,94e-5,e.seam)},l=>l.y>-.143?["hip",q(-.143,.061,l.y)]:l.y<-.303?["robeEnd"+a,q(-.303,-.686,l.y)]:null)}r.piece("back",a=>{const c=(h,d,p)=>{const u=(h-.5)*2,m=(s?.185:.126)+d*.062,g=e.length-.015-.088*u*u+.018*F(17*h);p.set(u*m,-d*g+.013*k(8*h),.038+.156*d-.091*u*u+.036*k(C*d)+.017*d*k(32*h+d))},l=t?37:16;a.patch(e.shell,J(e.body,.95),l,i,c,.93,n?1.97:1.21,(h,d)=>.97-.27*d+.058*k(28*h));for(const h of[.026,.976])lt(a,c,h,0,h,1,i,.0022,e.seam);const f=(h,d,p)=>{c(h,.939+.061*d,p),p.z+=.003};if(a.patch(e.trim,e.edge,l,3,f,1.86,.246),t)for(const h of[.031,.042,.964,.976])lt(a,c,h,0,h,1,i,.00135,e.seam,"metal")},a=>["backEnd",q(-.21,-.493,a.y)])}function i7(r,e,t){const s=gt(e),o=t.fine,i=r.role==="guide",n=r.court,a=o?44:21;g2(r,e,t),r.piece("fore"+e,c=>{const l=u=>.044+.037*(1-u)+.017*k(C*u),f=(u,m,g)=>{const v=u*W,b=(i?.026:r.woman?.02:.004)*k(C*m)*q(.18,.495,m),y=l(m)*(.793+.207*q(.14,.51,m))+(.0051*k(5*v+2*m)+.0037*F(9*v+11*m)+.0044*F(23*m+3*v));g.set(y*k(v)+b*s*.38,.071-.337*m+.006*F(3*v+5*m),y*1.072*F(v)+b)},h=r.masked?.468:r.woman||i?1:.687,d=(u,m,g)=>f(u,m*h,g);c.patch(t.shell,t.body,a,o?27:14,d,.989,.683,(u,m)=>.77+.13*k(14*m+7*u)+.073*k(19*m+9*u));const p=(u,m,g)=>{d(u,.847+.153*m,g),g.x*=1.047,g.z*=1.05};c.patch(t.trim,t.edge,a,5,p,1.41,.197);for(const u of[.048,.93])lt(c,p,0,u,1,u,a,.00161,t.seam);if(c.patch("linen",t.lining,a,3,(u,m,g)=>{p(u,.998,g),g.x*=1-.637*m,g.z*=1-.633*m,g.y+=.027*m},.44,.09,()=>.39),h<1){const u=r.masked?.059:.073,m=(g,v,b)=>{const y=g*W,w=.04+.019*v+.0023*k(31*v+5*y);b.set(w*k(y),-.272+(.276-u)*v,w*1.111*F(y))};c.patch("hide",J(t.hide,3.9),a,15,m,1,.69);for(const g of[.04,.184,.751,.963])lt(c,m,0,g,1,g,a,.0031,t.hide);for(let g=0;g<4;g++){const v=-.257+g*.044,b=.043+g*.005,y=c.frame(0,v,0,_(.105*F(3*g),1.1*g,.138*s*k(g*3)));y.loft([[-.016,b,b*1.096],[-.012,b+.006,b*1.096+.007],[.011,b+.008,b*1.09+.008],[.014,b,b*1.09]],"leather",J(t.hide,1.24),a),g%3===0&&y.ring(0,-.011,0,b+.004,b*1.091+.007,.00183,"metal",t.seam,a,4)}if(r.masked){const g=(v,b,y)=>{const w=(v-.5)*2.09+C*.5*s,z=.053+.021*b+.006*Js(v-.5,.089);y.set(k(w)*z,-.241+.112*b+.048*b*Js(v-.5,.271),F(w)*z*1.113)};c.patch("metal",fn,15,7,g);for(const v of[.03,.947])lt(c,g,0,v,1,v,16,.0029,mi,"metal");for(const v of[.067,.433,.57,.94])lt(c,g,v,.01,v,.983,7,.00178,6444105,"metal")}}},c=>c.y>-.058?["upper"+e,q(-.061,.062,c.y)]:null),Ao(r,e==="R"?2:3),n&&r.masked&&Ao(r,e==="R"?4:5)}function n7(r){const e=kf[r.role];u2(r,e),r.piece("body",t=>{if(m2(t,e),r.masked){c7(r,t,e);return}if(r.role!=="guide")for(const s of[-1,1]){const o=x(.065*s,.273,-.107),i=new Ct([o,x(.104*s,.227,-.116),x(.14*s,.171,-.082),x(.158*s,.157,-.031)]);t.tube(i.getPoints(14),.0018,"binding",e.seam,4)}}),s7(r,e),o7(r,e),r.role==="guide"&&l7(r,e),(r.role==="elder"||r.role==="hunter")&&h7(r,e),r.role==="villager"&&f7(r,e);for(const t of l0)i7(r,t,e),r.masked&&r7(r,t,e)}function a7(r,e){const t=kf[r.role],s=gt(e),o=t.fine?37:17,i=r.role==="guide",n=r.masked,a=t.seam,c=n||i,l=n?2696749:i?8028798:r.woman?4208178:4603188,f=n?2366753:i?4209460:5062194;r.piece("thigh"+e,h=>{const d=(p,u,m)=>{const g=W*p,v=Js(u-.18,.155),b=.066+.029*u+.008*k(C*u)+(.004+.002*v)*k(g*11+.41*k(11*u))+v*(.0064*F(51*u-4*g)+.004*k(g*3+u*76));m.set(k(g)*b,-.486+.557*u,F(g)*b*1.093-.02*v)};h.patch("linen",l,o,t.fine?28:17,d,.74,.82,(p,u)=>.86-.17*u+.135*k(23*p+4*u))},h=>h.y>-.074?["hip",q(-.072,.061,h.y)]:h.y<-.361?["shin"+e,.886*q(-.36,-.473,h.y)]:null),r.piece("shin"+e,h=>{h.loft([[-.346,.039,.049],[-.227,.051,.056],[-.156,.056,.06],[-.099,.064,.069],[-.083,.075,.081],[-.041,.071,.077],[.004,.073,.077],[.063,.066,.074]],"linen",l,o,(p,u,m)=>{const g=.0043*k(8*u+m)+.0021*k(15*u-m*.416);return p.x+=k(u)*g,p.z+=F(u)*g,.86+.1*k(C*m)});const d=(p,u,m)=>{const g=W*p,v=.053+.018*u+.0057*k(C*u)-.007*Js(u-.19,.143),b=.0021*k(42*u+4*g)+.0039*k(32*u-g*3)*Js(u-.256,.154);m.set((v+b)*k(g),-.442+.348*u+.027*u*u*F(g+C),.021*(1-u)+(v+b)*1.117*F(g))};h.patch("hide",J(f,4.47),o,26,d,.994,1,(p,u)=>.71+.27*u+.056*F(35*p));for(const[p,u]of[.161,.715,.924].entries()){const m=(g,v,b)=>{d(g,u+.072*v,b);const y=g*W;b.x+=.0048*k(y),b.z+=.0055*F(y)};h.patch("leather",J(t.hide,1.21),o,5,m,.6,.042);for(const g of[.02,.983])lt(h,m,0,g,1,g,o,.00153,c&&p===2?a:f,c?"metal":"binding");if(c||p===0){const g=x();m(.5+.167*s,.5,g);const v=h.frame(g.x,g.y,g.z,.97*s);v.box(0,0,-.002,.023,.018,.006,"metal",a,_(0,0,C/4)),v.ball(0,0,-.005,.006,.006,.003,"metal",i?hn:fn,6)}}if(c)for(const p of[-1,1]){const u=(g,v,b)=>{d(g,v,b),b.z-=.002,b.x+=.0026*p},m=.5-p*.108;lt(h,u,m,.029,m,.99,24,.00154,a)}},h=>h.y>-.067?["thigh"+e,.93*q(-.067,.065,h.y)]:null)}function r7(r,e,t){const s=gt(e),o=r.court;r.piece("upper"+e,i=>{const n=o?4:2,a=o?32:16,c=e==="R"?.91:1.052;for(let l=n-1;l>=0;l--){const f=.043-l*.039,h=(p,u,m,g=0)=>{const v=(p-.5)*3.747,b=F(v*1.68),y=q(1.312,1.895,$(v)),z=.009+.006*Js(v,.135)+g+.004*F(v*6.3)+.009*u-.00272*l,S=(l===0&&o?.018:.004)*(1-u)**2,M=(.094+z-S)*F(v)*c+.009;return m.set(M*s,f-.063*u+.014*b-.027*y-.015*Js(p-.5,.151)*u**3,(.117+z-S*.27)*k(v)),m},d=o?4275780:4404534;i.patch("metal",J(d,1.13-l*.117),a,9,h,.348,.068,(p,u)=>.723+.241*k(u*C)+.1*F(p*C*4)+.097*k(p*51));for(const[p,u]of[[.014,.0026],[.899,.00102],[.98,.0028]]){const m=Array.from({length:a+1},(g,v)=>h(v/a,p,x(),91e-5));i.tube(m,u,"metal",p>.914?t.seam:p<.1?3156266:8414026,4)}for(const p of[.106,.308,.5,.692,.894]){const u=h(p,.64,x(),.0032);i.ball(u.x,u.y,u.z,.0036,.0034,.0035,"metal",mi,6)}if(o)for(const p of[.286,.699]){const u=Array.from({length:9},(m,g)=>h(p-.008*F(g*1.47),g/8,x(),.005));i.tube(u,.0038,"binding",5251099,5)}}{const l=(d,p,u)=>{const m=(d-.5)*3.93,g=(o?.13:.119)*F(m)*p+.003,v=.105-.062*p*p-.033*p*$(k(m));u.set(g*s,v,.147*p*k(m))},f=o?36:18;i.patch("metal",4143416,f,o?11:6,l,.352,.086,(d,p)=>.72+.37*p);for(const d of[.913,.989])lt(i,l,0,d,1,d,f,.00254,t.seam,"metal");for(let d=0;d<7;d+=o?1:2){const p=(d+1)/8;lt(i,l,p,.09,p,.917,11,.00161,d%2?t.seam:6049351,"metal")}if(!o)return;const h=i.frame(s*.138,.028,0,_(0,-s*1.571,-.12*s));dn(h,0,0,0,.0316,t.seam,!1)}},i=>["cap"+e,.51*q(-.113,.042,i.y)])}function c7(r,e,t){const s=t.fine,o=(i,n,a,c=0)=>{const l=(i-.5)*2.274;return a.set((.175+c)*k(l),.092+n*.185-.014*F(l*3),-(.158+c-.011*n)*F(l)-.012*Js(l,.234)),a};e.patch("leather",3746598,25,8,o,.37,.17);for(let i=0;i<(s?5:4);i++){const n=s?12:8;for(let a=0;a<n;a++){const c=(f,h,d)=>{const p=(a+f*.941+.018)/n,u=1-.168*Js(h,.16),m=(a+.49+u*(f-.5)*.964)/n,g=.027*F(2*C*p)+.03*(a%2),v=(i+h*(1.19+.039*F(a)))/(s?5.1:4.1)+g;return o(m,v,d,.002+.0071*(1-h)+.0034*k(C*f)+.002*i)};e.patch("metal",J(fn,.78+.157*F(a*9.107+i*3)),5,4,c,.031,.042,(f,h)=>.64+.228*k(C*f)+.216*F(h*2.73)),lt(e,c,0,.053,1,.053,5,.00117,7494213,"metal");const l=c(.512,.381,x());e.ball(l.x,l.y,l.z,.0026,.0026,.0023,"metal",mi,5)}}for(const i of[-1,1]){const n=new Ct([x(.135*i,.137,-.101),x(.147*i,.27,-.095),x(.145*i,.341,-.062),x(.149*i,.376,-.007),x(.137*i,.364,.055),x(.148*i,.291,.094),x(.124*i,.183,.112),x(.088*i,.071,.124)]),a=(l,f,h)=>{h.copy(n.getPoint(f));const d=(l-.5)*.047;h.x+=i*d,h.y+=.0074*k(C*l),h.z+=.0168*(l-.5)*F(f*C)};e.patch("hide",10982262,6,33,a,.731,1.16,(l,f)=>.64+.299*k(f*4.11));for(const l of[.03,.962])lt(e,a,l,0,l,1,33,.00243,mi);const c=e.frame(.151*i,.284,-.097,_(.173,-.548*i));c.box(0,0,0,.052,.032,.012,"metal",t.seam),c.box(0,0,-.006,.04,.024,.011,"leather",t.hide),c.ball(0,0,-.013,.005,.005,.003,"metal",mi,7)}if(s){const i=(n,a,c)=>{const l=n*W,f=.111+.057*a+.008*F(a*27+2*l)+.004*F(l*7-a*9);c.set(f*k(l),.412-.131*a+.033*F(l-.492)*a+.014*k(3*l+a*4),(.047+f)*F(l))};e.patch("blackSilk",8549239,58,21,i,1.66,.377,(n,a)=>.742+.179*k(23*a+6*n)),lt(e,i,0,.976,1,.976,63,.0027,5519155),dn(e,-.091,.243,-.173,.036,t.seam,!1)}}function l7(r,e){for(const t of l0){const s=gt(t);r.piece("body",o=>{const i=new Ct([x(.053,.11,.138),x(.071,.236,.131),x(.055,.334,.104),x(.071,.398,.058),x(.084,.406,0),x(.089,.378,-.064),x(.09,.334,-.102),x(.093,.257,-.148),x(.105,.172,-.129),x(.115,.082,-.118),x(.126,.013,-.101)]),n=new Ct([x(.155,.069,.091),x(.173,.161,.088),x(.211,.251,.123),x(.236,.353,.098),x(.239,.389,.003),x(.237,.353,-.096),x(.221,.281,-.137),x(.16,.201,-.118),x(.161,.133,-.069),x(.167,.082,-.061),x(.163,.021,-.054)]),a=(h,d,p,u=0)=>{const m=.007*k(C*h*3.4+d*1.56)+.009*k(C*h)+u;return p.copy(i.getPoint(d)).lerp(n.getPoint(d),h),p.x*=s,p.y+=m*k(C*d)+.009*k(C*h),p.z+=m*F(C*d),p.z+=.005*F(29*h+4*d)*q(0,.34,h),p.multiplyScalar(1-.136*q(.881,.99,d)),p},c=(h,d,p)=>a(.16+.67*h,d,p);o.patch("ivory",15596026,15,46,c,.471,2.47,(h,d)=>.938+.077*k(h*C)+.083*F(d*19));for(const h of[-1,1]){const d=(p,u,m)=>a(h>0?.83+.17*p:.16*p,u,m);o.patch("mist",11913694,6,46,d,.148,2.18);for(const p of[.046,.939])lt(o,d,p,0,p,1,46,.00161,e.seam,"metal")}const l=a(.457,.656,x(),.0071),f=o.frame(l.x,l.y,l.z,_(.242,-.391*s,.179*s));dn(f,0,0,0,.024,e.seam,!0);for(let h=0;h<2;h++){const d=Array.from({length:19},(p,u)=>{const m=u/18,g=l.clone().lerp(x(0,.198-h*.015,-.156),m);return g.y-=.033*k(C*m),g.z-=(.0101+h*.003)*k(C*m),g});if(o.tube(d,.00149,"metal",e.seam,4),!h)for(let p=1;p<7;p++){const u=d[p*2];o.ball(u.x,u.y,u.z,.0029,.0031,.0028,"metal",p%2===0?T3:hn,6)}}},o=>o.y<.106?["hip",q(.106,.039,o.y)]:["cap"+t,.781*q(.129,.226,$(o.x))*q(.151,.288,o.y)])}r.piece("body",t=>{const s=t.frame(0,.191,-.158,_(.152,0,0));dn(s,0,0,0,.0241,e.seam,!0),s.rod(x(0,-.023,0),x(0,-.041,0),.0027,.0021,"metal",T3,6),s.ball(0,-.051,0,.0079,.013,.007,"metal",hn,11)})}function h7(r,e){const t=r.role==="hunter",s=te(t?184:1496),o=t?4139553:9466445,i=t?5455150:7957856;r.piece("body",n=>{const a=(d,p)=>q(.237,.861,$(d))*k(p*C),c=(d,p,u,m=0)=>{const g=W*d-C+.114,v=k(g),b=F(g),y=b*.5+.5,w=.0031*k(7*g+p*27)+.0041*F(13*g-7*p)+.0084*F(31*p+g)+.0033*k(41*p+3*g),z=q(.031,.972,p),S=v*(t?.68:.16),M=.094+w+.009*k(3*g)+.003*y,j=.293-.036*S+.013*k(4*g)+.008*k(g*14),T=.208+.013*y+.041*b*b-.081*S+.017*k(4*g-.78),A=.174+.006*y+.008*k(3*g+1.86),P=w*.693+m+.017*k(p*C)+.008*a(v,p),L=(t?.007:.003)*k(33*g+p*2.1),R=k(C*p*.5);return u.set((B(M,j,R)+P)*v,.416+.021*b+.009*k(4*g)-z*(.427+.024*b-T+L)+w*.633-.019*S+.021*a(v,p),(B(.118,A,R)+P)*b),u};n.patch("linen",i,64,21,c,1.81,.44,(d,p)=>.84+.13*F(27*p)+.15*k(18*d-7*p));const l=(d,p,u)=>c(d,.824+.176*p,u,.00271);n.patch(t?"leather":"ivory",t?5584672:9273446,64,5,l,2.3,.29);for(const d of[.019,.249,.899,.993])lt(n,l,0,d,1,d,64,.0021,o);for(let d=0;d<(t?774:67);d++){const p=t?s():d/67,u=t?.468+.52*s():.967,m=c(p,u,x(),.0026),g=x(m.x,0,m.z).normalize(),v=t?.022+.035*s():.019+.013*s(),b=m.clone().addScaledVector(g,.006+s()*.014);b.x+=s()*.014-.007,b.y-=v;const y=m.clone().lerp(b,.58).addScaledVector(g,.006);n.tube([m,y,b],t?[.0038,.0023,9e-5]:[.0023,.0037,.0013],t?"hair":"binding",J(t?s()<.19?9008210:5256745:9596752,.59+.76*s()),3)}const f=c(.011,.604,x(),.0084),h=n.frame(f.x,f.y,f.z,-.19);if(h.ball(0,0,0,.024,.024,.007,"metal",e.seam,12),h.ball(0,0,-.004,.015,.015,.009,"metal",t?5653040:6455669,10),!t){zf(h,x(0,-.012,-.011),.094,7947060,8);for(let d=0;d<17;d++){const p=.164+d*.0043;n.rod(c(p,.795,x(),.004),c(p+.002,.847,x(),.004),.00112,.00129,"binding",13021319,4)}}},n=>[n.x<0?"capL":"capR",.73*q(.111,.29,$(n.x))])}function f7(r,e){r.piece("body",t=>{const s=t.frame(0,.202,.201,_(.137,0,.061)),o=te(1967);s.loft([[-.183,.103,.064],[-.164,.157,.079],[-.097,.173,.093],[.078,.162,.094],[.164,.112,.081],[.17,.002,.003]],"linen",7824453,23,(i,n,a)=>(i.z+=k(11*n+a)*.012,.66+o()*.39));for(const i of[-1,1]){const n=new Ct([x(i*.111,.015,.276),x(i*.111,.224,.298),x(i*.112,.358,.223),x(i*.136,.326,.132),x(i*.137,.37,.069),x(i*.135,.385,-.028),x(i*.122,.329,-.096),x(i*.113,.235,-.121),x(i*.135,.132,-.086),x(i*.164,.073,-.026),x(i*.168,.066,.065),x(i*.117,.04,.189),x(i*.111,.015,.276)]),a=(c,l,f)=>{f.copy(n.getPoint(l)),f.x+=i*(c-.5)*.034,f.z+=.005*(c-.5)*F(l*W)};t.patch("hide",12625285,4,39,a,.38,1.2);for(const c of[.038,.967])lt(t,a,c,0,c,1,39,.0026,e.hide)}for(const i of[-.119,-.091,.039,.069])s.frame(0,i,0,_(.061,0,i*.48)).ring(0,0,0,.177,.103,.007,"binding",9991504,21,5)})}const Ma=16,ja=7,w0=Ma+1,zi=w0*(ja+1),en=.089,v2=-.333,Sf=1.713,d7=x(),c1=x(),l1=x(),Fn=x(),p7=new Ft,u7=x(),fc=x(),F3=x(),x0=x(),gs=x(),ai=new Fe,Mf=r=>"fold"+r,jf=r=>r<zi?-1:1;function qf(r){const e=E((.151-r)/.411);return[.154+.069*e,.129+.045*e]}function Tf(r){const e=jf(r),t=r%zi,s=t%w0/Ma,o=Math.floor(t/w0)/ja,i=B(en,v2,o),n=(2*s-1)*Sf,[a,c]=qf(i);return x(e*a*k(n),i,e*c*F(n))}function m7(r,e,t){const s=t<0?0:zi,o=r.ids.size;for(let n=s;n<s+zi;n++){const a=Tf(n);r.joint(Mf(n),"hip",a.x,a.y,a.z)}const i=r.joints.get("hip").pos.y;for(let n=e;n<r.geo.start;n++){const[a,c,l]=d7.fromArray(r.geo.p,n*3).toArray(),[f,h]=qf(c-i),d=Ne(t*a/f,t*(l-.004)/h),p=E(.5+.5*d/Sf)*Ma,u=E((en-c+i)/(en-v2))*ja,m=ee(Ma-1,Math.floor(p)),g=ee(ja-1,Math.floor(u)),v=o+g*w0+m,b=n*4,y=p-m,w=u-g;r.indices[b]=v,r.indices[b+1]=v+1,r.indices[b+2]=v+w0,r.indices[b+3]=v+w0+1,r.weights[b]=(1-y)*(1-w),r.weights[b+1]=y*(1-w),r.weights[b+2]=(1-y)*w,r.weights[b+3]=y*w}}class A3{hip=x();axis=x();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const o=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=o.length(),o.normalize(),this.bend=E(Ne(-o.z,-o.y),-1.68,1.927),this.flex=Ne(o.x,ce(o.y,o.z))}drape(e,t,s,o){const i=this.bend*s<0?B(.934,.978,t):B(.164,.331,t),n=.5*this.bend*i,a=.5*this.flex*(.81+t*.113);return ai.set(k(n)*F(a),-k(n)*k(a),k(a)*F(n),F(a)*F(n)),o.copy(e).sub(this.hip).applyQuaternion(ai).add(this.hip)}collide(e,t,s){const o=E(x0.copy(e).sub(this.hip).dot(this.axis),0,this.length);x0.addScaledVector(this.axis,-o);const i=x0.lengthSq(),n=.097+.016*q(.011,.109,o)+.003*q(.24,.41,o);if(i>.18*.18)return;const a=u7.copy(t).sub(this.hip);a.addScaledVector(this.axis,-E(a.dot(this.axis),0,this.length));const c=a.lengthSq();if(c<.177*.177&&c>1e-5){a.normalize();const f=a.dot(x0),h=B(.887,.31,q(.131,.177,tt(c)))*n;if(f<h){const d=(h-f)*s;e.addScaledVector(a,d),x0.addScaledVector(a,d)}}const l=x0.lengthSq();l>=n*n||l<1e-7||e.addScaledVector(x0,(n/tt(l)-1)*s)}}function P3(r,e,t){const s=e%w0,o=Math.floor(e%zi/w0);return c1.subVectors(r[s===Ma?e:e+1].p,r[s===0?e:e-1].p).normalize(),l1.subVectors(r[o===0?e:e-w0].p,r[o===ja?e:e+w0].p),Fn.crossVectors(c1,l1),Fn.lengthSq()<1e-10?t.identity():(Fn.normalize(),l1.crossVectors(Fn,c1),t.setFromRotationMatrix(p7.makeBasis(c1,l1,Fn)),t)}const g7=[[-27,-10,-19,0,0,0,0,0,0],[-27,-12,21,0,0,0,0,0,0],[-44,-177,-2,-26,88,2,-77,-8,-3],[-32,-174,-21,-36,89,-4,-82,-18,-5],[-59,-161,22,-15,74,4,-55,0,-2],[-52,-107,-57,-28,27,42,-13,-17,5],[-47,-173,-1,-17,84,2,-72,2,-2],[-14,-123,22,-14,6,-1,-2,-3,0],[-30,-116,40,-4,4,-2,0,-3,0],[-35,-78,-39,-14,-4,18,0,0,0]];class v7{tie=new U6;previousLift=[0,0];clearance(e,t,s){const{body:o}=e.b,i=e.b[`upper${t}`],n=e.b[`fore${t}`],a=e.b[`hand${t}`],c=s>0?e.mat.uniforms.uGrasp.value.x:e.mat.uniforms.uGrasp.value.y,l=c*(1-c),f=fc.copy(a.position).applyQuaternion(n.quaternion).add(n.position).applyQuaternion(i.quaternion).add(i.position).applyQuaternion(o.quaternion).add(o.position);if(f.y>.29||f.z<-.56||f.z>.48)return 0;ai.copy(o.quaternion).multiply(i.quaternion).multiply(n.quaternion).multiply(a.quaternion);const h=s>0?this.r.axis.x:-this.l.axis.x;let p=.203*q(.17,.51,h)*q(.303,.028,f.y)*q(.558,.341,$(f.z))*q(.512,.328,s*f.x);for(const[u,m,g,v,b,y,w,z,S]of g7){gs.set((u+v*c+w*l)*s,m+b*c+z*l,g+y*c+S*l).multiplyScalar(.001).applyQuaternion(ai).add(f);const M=s*gs.x;if(M<.048||gs.y>.186)continue;const j=E(.478-gs.y,.314,.742);for(const{p:T}of this.nodes){const A=s*T.x-M+.018;if(A<=p*j)continue;const P=gs.z-T.z,L=gs.y-T.y,R=P*P+L*L;if(R>=.015625)continue;const V=A-12.6*R;V<=0||(p=H(p,V/j*q(.015625,.004,R)))}}return ee(.348,p*1.059)}clearHands(e,t){if(e.mood!=="idle"||e.guard||e.walk<.04||t<=0){this.previousLift.fill(0);return}const s=e.b.body;for(let o=0;o<2;o++){const i=o===0?"L":"R",n=o===0?-1:1;if(n>0&&e.carry.progress>0&&e.carry.progress<1){this.previousLift[o]=0;continue}const a=this.clearance(e,i,n),c=this.previousLift[o]=H(a,this.previousLift[o]*Math.exp(-t*15));c<1e-4||(gs.set(0,0,1).applyQuaternion(ai.copy(s.quaternion).invert()),ai.setFromAxisAngle(gs,n*c),e.b[`upper${i}`].quaternion.premultiply(ai))}}nodes=[];edges=[];l=new A3;r=new A3;last=-1;constructor(){for(let e=0;e<2*zi;e++){const t=Tf(e),s=e%w0,o=Math.floor(e%zi/w0),i={p:t,v:x(),rest:t.clone(),goal:t.clone(),inv:new Fe,edge:q(.128,.209,$(t.x)),weight:q(en,-.106,t.y),blend:q(-.201,.201,t.x)};this.nodes.push(i);const n=(a,c)=>{const l=this.nodes[a];this.edges.push({a:i,b:l,len:i.p.distanceTo(l.p),stiffness:c})};s&&n(e-1,.338),o&&n(e-w0,.369),s>1&&n(e-2,.143),o>1&&n(e-2*w0,.169)}for(let e=0;e<this.nodes.length;e++)P3(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){this.tie.solve(e,t,s);const{b:o,animTime:i}=e,n=this.nodes,a=t<=0||this.last<0||Math.abs(i-this.last)>.162;this.last=i,this.l.update(o,"L"),this.r.update(o,"R");const c=E(e.walk+.58*e.air+s),l=q(1,6.7,e.speed),f=E(e.turnSpeed,-4,4),h=(.014+.061*l)*c+.097*s,d=k(i*3.71)+.44*F(i*5.13),p=ee(.054,H(0,t)),u=a?1:H(1,Math.ceil(p*90)),m=p/u;for(let g=0;g<n.length;g++){const v=n[g],b=v.rest,y=v.goal,w=jf(g),z=v.weight,S=E((en-b.y)/(en-v2));this.l.drape(b,v.edge,w,fc),this.r.drape(b,v.edge,w,F3),y.lerpVectors(fc,F3,v.blend).lerp(b,1-z);const M=S*S,j=k(5*i+17*b.x-4*S+w*.63)+.54*k(7.16*i+56*b.x-1.35*S);y.z+=M*((w<0?.27:1)*h+.0052*d+(.0026+.009*c)*j),y.x+=M*((.0062+.0049*c)*d+f*(w<0?.008:-.016)),y.y+=M*(.0026*j+H(0,w*h*.48)),a&&(v.p.copy(y),v.v.setScalar(0))}for(let g=0;g<u;g++){if(!a)for(const{p:v,v:b,weight:y,goal:w}of n){const z=43-21*y;b.addScaledVector(x0.subVectors(w,v),m*z*z).multiplyScalar(1/(1+1.04*m*z)),v.addScaledVector(b,m)}for(let v=0;v<3;v++){for(const{a:b,b:y,len:w,stiffness:z}of this.edges){const S=x0.subVectors(y.p,b.p).length();if(S<1e-6)continue;const M=E(S,w*.836,w*1.145);if(M===S)continue;const j=.5*(S-M)*B(z,.899,q(1.12,1.89,S/w))/S;b.p.addScaledVector(x0,j*b.weight),y.p.addScaledVector(x0,-j*y.weight)}for(const{p:b,v:y,weight:w,goal:z,rest:S}of n){if(w<.01)continue;const M=.014+.066*q(.06,-.29,S.y);x0.subVectors(b,z),x0.lengthSq()>M*M&&b.copy(z).add(x0.setLength(M)),gs.copy(b),this.l.collide(b,z,w),this.r.collide(b,z,w),!a&&gs.distanceToSquared(b)>1e-6&&y.multiplyScalar(.73)}}}for(let g=0;g<n.length;g++){const v=n[g],b=o[Mf(g)];b.position.copy(v.p),P3(n,g,b.quaternion).multiply(v.inv)}}}const b7=5987430,Ff=8878186,L3=5063225,h1=8155744,C3=15921129,tn=(r,e)=>Math.exp(-(r*r)/(e*e));function qo(r,e){const t=E(e)*(r.length-1),s=Math.min(r.length-2,Math.floor(t)),o=t-s,i=r[Math.max(0,s-1)],n=r[s],a=r[s+1],c=r[Math.min(r.length-1,s+2)];return n+.5*o*(a-i+o*(2*i-5*n+4*a-c+o*(3*(n-a)+c-i)))}function y7(r){const e=new Ct([x(-.036,.014,.119),x(-.022,.05,.135),x(-.013,.079,.144),x(.011,.124,.139),x(.041,.174,.131),x(.074,.22,.123),x(.104,.258,.12),x(.126,.297,.108),x(.141,.334,.079),x(.15,.361,.042),x(.15,.369,.009),x(.146,.364,-.031),x(.14,.35,-.065),x(.126,.334,-.095),x(.091,.311,-.131),x(.057,.272,-.154),x(.011,.216,-.153),x(-.056,.133,-.128),x(-.121,.074,-.105),x(-.151,.031,-.074),x(-.164,-.008,-.009)]),t=e.getLength(),s=(i,n,a,c=0)=>{const l=e.getPointAt(n),f=e.getTangentAt(n),h=x(.6*E(l.x/.17,-1,1),q(.214,.353,l.y)*q(.139,.036,$(l.z)),E(l.z/.068,-1,1)),d=x().crossVectors(f,h).normalize(),p=x().crossVectors(d,f).normalize(),u=c+.003*k(i*C)+67e-5*k(n*C*15+i*2);return a.copy(l).addScaledVector(d,.035*(i-.5)).addScaledVector(p,u)},o=Math.ceil(t/.007);r.patch("hide",J(16777215,1.26),8,o,s,.17,.97,(i,n)=>.81+.153*k(C*i)+.074*F(n*31));for(const i of[.03,.97]){r.tube(Array.from({length:o+1},(c,l)=>s(i,l/o,x())),.0018,"binding",6309428,5);const n=Math.round(t/.008),a=i<.5?.112:.888;for(let c=0;c<n;c++)r.rod(s(a,(c+.03)/n,x(),.001),s(a,(c+.64)/n,x(),.001),71e-5,57e-5,"binding",9926487,3)}}function x7(r){u2(r),r.piece("body",e=>{m2(e),y7(e);for(const[s,o,i,n]of[[.103,.258,.121,.32],[-.012,.075,.143,-.046]]){const a=e.frame(s,o,i,_(-.094,n,-.49));for(const c of[-1,1])a.rod(x(.021*c,-.016,.006),x(.021*c,.017,.006),.0025,.00265,"metal",h1,7),a.rod(x(-.021,.014*c,.006),x(.021,.014*c,.006),.0021,.0021,"metal",h1,7),a.ball(0,.025*c,.0036,.0036,.0036,.0017,"metal",9925197,8);a.box(0,.002,.007,.043,.011,.005,"leather",5389359),a.ball(0,.002,.01,.0034,.0034,.0019,"metal",8810578,7)}const t=e.frame(.074,.292,-.15,_(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",h1),t.box(0,s*.021,0,.039,.004,.005,"metal",h1),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(x(0,.02,-.003),x(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*q(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",q(.082,.143,e.x)*q(.257,.355,e.y)]:null)}function w7(r){r.piece("body",e=>{const t=te(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let i=0;i<6;i++){const n=i*1.53,a=(l,f,h)=>{const d=W*l,p=-.038+.015*i+.012*k(d+n)+.007*k(d*3+n)+.036*(f-.5),u=.0042*k(C*f)+.0024*k(d*3+f*8+n)+.0011*F(d*23+6*f+n);h.set((.172+.0012*i+u)*k(d),p,(.141+.0011*i+u)*F(d))};e.patch("trouser",J(13684686,.89+.21*t()),49,6,a,.92,.34,(l,f)=>.57+.46*k(f*C));const c=Array.from({length:51},(l,f)=>{const h=x();return a(f/50,.05,h),h});e.tube(c,.0016,"binding",J(L3,.62+t()*.46),4)}const s=e.frame(.058,.002,-.148,_(-.097,-.114,.062)),o=te(16511);for(const i of[-1,1]){const n=new Ct(i>0?[x(.094,.017,.079),x(.041,.011,.021),x(.003,.024,-.003),x(-.024,.013,-.009),x(-.018,-.008,-.026),x(.005,-.012,-.025),x(.019,-.004,-.003),x(.014,-.026,.026)]:[x(-.079,-.014,.043),x(-.039,-.007,.009),x(-.015,.003,.009),x(.011,.008,-.004),x(.023,.017,-.017),x(.007,.017,-.031),x(-.005,.002,-.033),x(-.009,-.02,-.011),x(-.015,-.037,.031)]),a=(c,l,f,h=0)=>{const d=n.getPoint(l),p=n.getTangent(l),u=x(.23*F(l*6),i*.37*F(7*l),-1).normalize(),m=x().crossVectors(p,u).normalize();u.crossVectors(m,p).normalize();const g=.035*(1-.32*k(C*l))+.0041*k(13*l),v=.006*k(C*c)+.00176*k(17*c+1.82*l)+83e-5*k(43*c-8*l),b=i*(.44*k(l*6)+.171*k(l*11));return m.applyAxisAngle(p,b),u.applyAxisAngle(p,b),f.copy(d).addScaledVector(m,(c-.5)*g).addScaledVector(u,v+h)};s.patch("wrap",i>0?12170675:11184293,13,31,a,.103,.637,(c,l)=>.64+.264*k(l*C)+.082*k(c*28+l*2.1));for(const c of[.019,.97]){s.tube(Array.from({length:32},(l,f)=>a(c,f/31,x(),1e-4)),.00121,"binding",4471861,4);for(let l=0;l<13;l++){const f=o()*.8+.07,h=a(c,f,x());s.rod(h,h.clone().add(x(.002*i,-.007*o(),-.002)),4e-4,1e-4,"binding",5851200,3)}}}},e=>["hip",.82*q(.057,-.065,e.y)]),r.piece("strap",e=>{const t=te(484);for(const s of[-1,1]){const o=(i,n,a)=>{const c=s>0?.187:.221;a.set((i-.5)*(.044+.002*k(37*n))+s*n*.023+.005*k(6*n+5*i),-n*c+.007*k(7*i)*n**6,-.018-.006*n+.009*k(12*i+n*3.2)+.003*s+.0019*n*k(28*n+6*i))};e.patch("wrap",10196625,12,21,o,.167,.838,(i,n)=>.83+.171*k(14*i+n)-.193*n);for(const i of[.026,.969])e.tube(Array.from({length:22},(n,a)=>{const c=x();return o(i,a/21,c),c}),.0013,"binding",5327165,3);for(let i=0;i<27;i++){const n=x();o(t(),1,n),e.rod(n,n.clone().add(x(.003,-.019*t(),.006*t())),.001,17e-5,"binding",J(L3,.72+t()),4)}}})}function k7(r){const e=te(7522);for(const t of[-1,1]){const s=r.geo.start;r.piece("hip",o=>{const i=(a,c,l)=>{const f=(a-.5)*C*(.755+.292*(2*a-1)**4),h=$(k(f)),d=1-c,p=.0051*k(32*a+1.63*c)+.0028*F(67*a-2.3*c)+.0031*F(52*a*c*.49),u=d**8*(.0013*F(99*a)+9e-4*k(127*a)+.0017*F(27*a)),m=.151-d*(t<0?.412-.036*a:.425-.014*h)+u,g=.153+d*.068,v=.129+d*.046;l.set(t*k(f)*(g+p*d),m,t*(v*Math.sign(F(f))*$(F(f))**.76+p*.61)+d*.007)};o.patch(t<0?"hemFront":"hemBack",C3,55,27,i,1,1,(a,c)=>.82+.14*k(a*20+c*3)+.133*(1-c));const n=(a,c)=>{const l=x();return i(a,c,l),l.z+=.0019*t,l};o.tube(Array.from({length:68},(a,c)=>n(c/67,.01)),.0021,"binding",5591114,4);for(let a=0;a<147;a++){const c=e(),l=n(c,0);o.rod(l,l.clone().add(x(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",J(b7,.58+e()*.96),3)}for(const a of[.012,.988]){const c=Array.from({length:24},(l,f)=>n(a,f/23));o.tube(c,.002,"binding",4539201,4)}if(t===-1){o.patch("hemBack",J(C3,.76),15,24,(c,l,f)=>{i(c*.304,l,f),f.y-=.069*(1-l),f.x-=.0036,f.z+=.0067},.56,.79);for(const c of[.238,.251]){const l=Array.from({length:36},(f,h)=>{const d=n(c,h/35);return d.z-=9e-4,d});o.tube(l,.0015,"binding",c<.25?4736586:5722711,4)}const a=(c,l,f=0)=>{const h=n(.67+.189*c+.008*l,.092+.214*l+.008*c);return h.z-=f+.0017,h.x-=f*.51,h};o.patch("hemBack",14144465,12,9,(c,l,f)=>{f.copy(a(c,l))},.46,.38);for(const c of[0,1])for(const l of[!0,!1])for(let f=0;f<8;f++){const h=(f+.14)/8,d=(f+.62)/8,p=c?.969:.035,u=c?1.02:-.009,m=l?a(h,p,.0015):a(p,h,.0015),g=l?a(d,u,3e-4):a(u,d,3e-4);o.rod(m,g,.00106,78e-5,"binding",J(Ff,.82+.75*e()),3)}}}),m7(r,s,t)}}function z7(r,e){const t=gt(e),s=te(t>0?782:971);g2(r,e),r.piece("fore"+e,o=>{const i=(a,c,l)=>{const f=W*a+t*C*.5,h=.0019*k(31*c+1.78*k(f+3*c))+.0015*F(59*c+F(f)),d=.0336+.01067*c-.0014*k(c*C)+h*.66;l.set(d*k(f),-.265+.14*c+.0024*F(f*2+c),d*1.12*F(f))};o.patch("wrap",8744287,31,23,i,1,1,(a,c)=>1-.36*tn(c,.024));for(let a=0;a<6;a++){const c=(f,h,d)=>{const p=W*f+C/2*t,u=E((a+.17+.461*k(p+a*2)+h*.882)/6,0,1);i(f,u,d);const m=.00191+28e-5*a+.00118*k(C*h)+.001*F(11*p+a);d.x+=k(p)*m,d.z+=F(p)*m};o.patch("hide",J(14997964,.885+.233*s()),28,4,c,1,.39,(f,h)=>.72+.27*k(C*h));const l=Array.from({length:29},(f,h)=>{const d=x();return c(h/28,.081,d),d});o.tube(l,.00121,"binding",5259570,4)}for(const a of[0,1]){const c=(l,f,h)=>{i(l,a,h);const d=1+.073*k(f*C)-.477*q(.4,1,f);h.x*=d,h.z*=d,h.y+=(a?1:-1)*(.0017*f+.0033*k(C*f))};o.patch("hide",11904669,33,6,c,1,.12,(l,f)=>.43+.166*k(C*f),a===0)}const n=(a,c,l)=>{const f=.768+.16*a+.059*k(c*C),h=.327+.163*c-.025*a;i(h,f,l);const d=W*h+t*C*.5,p=.0039+.0013*k(C*a)+.0024*k(C*c);l.x+=p*k(d),l.z+=p*F(d)};o.patch("hide",14735824,7,11,n,.163,.406,(a,c)=>.64+.26*k(a*C));for(const a of[.019,.991]){const c=Array.from({length:12},(l,f)=>{const h=x();return n(a,f/11,h),h});o.tube(c,.00124,"binding",5784372,4)}},o=>{if(o.y<-.219){const i=q(.034,.019,ce(o.x,o.z));return["hand"+e,q(-.221,-.276,o.y)*(.407+.201*i)]}return o.y>-.048?["upper"+e,q(-.045,.063,o.y)]:null}),Ao(r,e==="R"?2:3),Ao(r,e==="R"?4:5)}function S7(r,e){const t=gt(e),s=te(t>0?181:295);r.piece("thigh"+e,o=>{o.patch("trouser",15196638,41,44,(i,n,a)=>{const c=W*i+C/2*t,l=.88+.086*q(.016,.28,n)-.053*q(.55,.92,n),f=qo([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],n),h=q(.72,.17,n),d=.002*k(c*8-4*n)+.003*k(c*6+n*1.27)+.0039*h*k(58*n+3.3*c+k(c*3))+h*.0023*k(79*n-2*c-n*7),p=-.581+n*.671+.0045*h*F(c*3+4*n);a.set((f+d)*k(c)*l,p,(f*1.068+d)*F(c)-.018*tn(p+.43,.13))},1,1,(i,n)=>.95+.032*k(n*64+3*i)-.24*q(.4,.74,n))},o=>o.y>-.058?["hip",q(-.058,.079,o.y)]:o.y<-.317?["shin"+e,q(-.33,-.518,o.y)]:null),r.piece("shin"+e,o=>{const i=(n,a,c)=>{const l=W*n,f=.043+.021*q(0,1,a)+.0031*k(a*50+1.6*F(l)+1.05*k(l+4*a))+.001*k(l*7+a);c.set(f*k(l),-.448+.316*a+.007*F(l*2+4.7*a),(f+.002)*F(l)+.008*(1-a))};o.patch("wrap",16775154,36,36,i,1,1,(n,a)=>.89+.096*k(24*a+n*4)-.13*tn(a,.13)-.14*tn(a-1,.038));for(let n=0;n<6;n++){const a=n%2===0,c=.078+n*.162,l=(f,h,d)=>{const p=E(c+.089*(h-.5)+.052*k(W*f+(a?.36:3.1)+t*.3));i(f,p,d);const u=W*f,m=.002+.001*k(h*C);d.x+=k(u)*m,d.z+=F(u)*m};o.patch("wrap",J(16774899,.93+.28*s()),34,4,l,.81,.14,(f,h)=>.76+.23*k(C*h)),o.tube(Array.from({length:33},(f,h)=>{const d=x();return l(h/32,.015,d),d}),.0012,"binding",Ff,3)}for(const n of[.01,.99]){const a=Array.from({length:41},(c,l)=>{const f=x();return i(l/40,n,f),f});o.tube(a,.003,"binding",n>.5?7431507:5523258,5)}},o=>o.y<-.33?["foot"+e,.248*q(-.331,-.449,o.y)]:null),M7(r,e)}function Af(r){const e=(c,l)=>Math.sign(c)*Math.pow($(c),l),t=(c,l=0,f=0)=>{const h=W*c,d=F(h),p=e(k(h),.767),u=-.059+(.1335+f)*e(d,.82),m=tn(u+.015,.061),g=r*(.0042*m-.0037*tn(u+.148,.048)),v=.055+.0041*q(.016,-.133,u)-.007*m+f,b=.0118*q(-.144,-.196,u)+.0029*q(.05,.081,u),y=.0037*m*(1-p*r);return x(g+p*v,-.103+b+y+l,u)},s=[.931,.957,.941,.927,.924,.953,.973,1],o=[.979,.993,.98,.931,.824,.672,.538,.459],i=[-.059,-.059,-.059,-.055,-.046,-.031,-.021,-.012],n=[.015,.018,.032,.045,.053,.067,.079,.106];return{vamp:(c,l,f,h=0)=>{const d=c*W,p=q(.04,-.88,F(d)),u=t(c),m=E(l),g=qo(o,m),v=qo(n,m),b=(.0022*k(36*m+1.9*F(d*3+2*l)+.97*k(5*d))+.00136*k(7*d+l*15)+83e-5*F(14*d-l*30))*k(m*C),y=8e-4*k(8*d)+94e-5*F(4*d),w=k(d),z=F(d),S=q(.63,1,m),M=B(u.x*qo(s,m),w*.0507,S),j=B((u.z+.059)*g+qo(i,m),-.011+z*.0551,S),T=B(u.y,-.103,q(.26,.84,m))+v+S*(.0083*p+.0053*z*z-.0035)+.0024*k(4*d+l*2.51)*k(C*m),A=h+b+y*q(.16,.89,m)-.008*q(1,1.079,l);f.set(M+A*w,T+h*.4+b*.59-.028*q(1,1.12,l),j+A*z)},outsole:t}}function M7(r,e){const t=gt(e),s=te(t>0?8176:7649);r.piece("foot"+e,o=>{const i=o.frame(0,0,0,-t*.031),{outsole:n,vamp:a}=Af(t),c=[9e-4,2e-4,.0016,.004,.0067,.009,.0119,.014,.0157,.0166,.0178,.0183],l=[-.005,-.0029,-4e-4,2e-4,7e-4,2e-4,.001,7e-4,.0012,7e-4,-3e-4,-.0038],f=[.46,.41,.55,.68,.61,.74,.81,.72,.95,.79,.58,.38],h=(b,y,w)=>{const z=51e-5*k(W*23*b+y*2.3)+82e-5*F(W*7*b);w.copy(n(b,qo(c,y),qo(l,y)+z)),w.y+=36e-5*k(W*12*b+y*4)};i.patch("binding",13219223,54,15,h,.69,.036,(b,y)=>qo(f,y)*(.93+.086*k(W*23*b+y)));for(const b of[.0051,.0119,.016]){const y=Array.from({length:55},(w,z)=>n(z/54,b+67e-5*F(z*W*9/54+b*214),b<.006?0:73e-5));i.tube(y,94e-5,"binding",b<.007?8615266:11707011,3)}const d=x(0,-.1033,-.069);i.patch("binding",10126958,64,7,(b,y,w)=>{w.copy(n(b,.0021,-.002)).lerp(d,y),w.y+=6e-4*k(37*w.z)+48e-5*F(w.x*323)},.69,.18,(b,y)=>.63+.17*k(15*y+10*F(W*b))+.083*y,!0);const p=(b,y)=>Array.from({length:73},(w,z)=>n(z/72,b,y));i.tube(p(.0179,-.0018),.0021,"binding",5391673,5);const u=(b,y)=>n(b,.019-y*.009,36e-5+9e-4*k(C*y)),m=71;for(let b=0;b<m;b++){const y=(b+.05*s())/m,w=J(11968120,.8+.33*s()),z=[u(y,.03),u(y+.084/m,.46),u(y+.15/m,.82)];i.tube(z,[68e-5,.00129,.001],"binding",w,3);const S=n(y,.0045,76e-5),M=n(y+.586/m,.0049,76e-5);i.rod(S,M,91e-5,81e-5,"binding",10851705,4)}i.patch("shoe",15261914,56,23,(b,y,w)=>a(b,y*1.123,w),1,1,(b,y)=>.73+.184*k(C*y)+.069*F(b*W*6+y*8)-.31*q(.895,.98,y));const g=(b,y)=>Array.from({length:57},(w,z)=>{const S=x();return a(z/56,b,S,y),S});i.tube(g(.972,.0014),.0036,"binding",5263442,6),i.tube(g(1,1e-4),.0026,"binding",6183766,5),i.tube(g(.931,.0016),.0012,"binding",9671047,4);for(const b of[-1,1]){const y=(w,z,S,M=0)=>{const j=.25+.224*w-.028*k(C*w),T=.822-.46*(1-(1-w)**1.71)+.021*k(C*w);a(.5+b*(.474-j),T+z,S,.0013+M)};i.patch("shoe",14012101,27,3,(w,z,S)=>y(w,(z-.5)*.077,S,7e-4*k(C*z)),.53,.12,(w,z)=>.79+.16*k(z*C));for(const w of[-.04,.04])i.tube(Array.from({length:30},(z,S)=>{const M=x();return y(S/29,w,M),M}),.0015,"binding",5789267,4);for(let w=0;w<21;w++){const z=x(),S=x();y((w+.11)/21,0,z,.00136),y((w+.72)/21,0,S,.00136),i.rod(z,S,77e-5,67e-5,"binding",11773064,3)}}const v=(b,y,w)=>a((b-.5)*.053,.06+.883*y,w,.0014+.0013*k(C*b));i.patch("shoe",13417902,6,19,v,.095,.53,(b,y)=>.806+.144*k(b*C));for(const b of[.121,.889])i.tube(Array.from({length:26},(y,w)=>{const z=x();return v(b,w/25,z),z}),.00123,"binding",8550504,4)},o=>o.y>-.039?["shin"+e,.974*q(-.036,.011,o.y)]:null)}function j7(r){x7(r),k7(r),w7(r);for(const e of l0)S7(r,e),z7(r,e)}const q7=3682358,T7=6768176;function dc(r,e,t,s,o=.046,i=7,n=0,a=[-C,C]){r.loft(e,"linen",t,s,(c,l,f)=>{const h=i*l+c.y*8+n,d=F(h)*.62+F(h*2+k(l*3))*.35+.4*k(3*h+l*2),p=1+o*d,u=e[f][3]||0,m=e[f][4]||0;return c.x=u+(c.x-u)*p,c.z=m+(c.z-m)*p,c.y+=o*.14*F(l*3+c.y*5.1),.91+.12*d-.17*+(f===0)},a)}function F7(r,e){const t=gt(e),o=r.court?27:14;r.role!=="smith"?a7(r,e):(r.piece("thigh"+e,i=>{dc(i,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],5130307,o,.093,6,t)},i=>i.y>-.066?["hip",q(-.066,.07,i.y)]:i.y<-.366?["shin"+e,.74*q(-.37,-.514,i.y)]:null),r.piece("shin"+e,i=>{dc(i,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],5130307,o,.092,6,.5);const n=6177072,a=l=>.054+.019*q(0,.84,l),c=[];for(let l=0;l<=10;l++){const f=l/10,h=a(f)+.006*$(k(f*17.1));c.push([-.431+.326*f,h,h*1.04,0,.014*(1-f)])}dc(i,c,n,o,.048,6,.13);for(let l=0;l<5;l++){const f=l/4,h=a(f)+.003,d=i.frame(0,-.405+.285*f,.014*(1-f),_(F(l*2.43)*.137,l*.19,(l%2?-.179:.282)*t));d.loft([[-.021,h,h*1.06],[-.015,h+.005,h*1.06+.005],[.013,h+.005,h*1.07+.005],[.022,h,h*1.06]],"binding",J(n,.78+.21*k(l*2)+.18),10,(p,u,m)=>m===0?.53:1),l%3===0&&d.ring(0,-.016,0,h+.004,h*1.1,.006,"leather",J(T7,.7),14,4)}},i=>i.y>-.067?["thigh"+e,.92*q(-.067,.065,i.y)]:null)),r.piece("foot"+e,i=>{const n=r.masked?2696497:q7,a=i.frame(0,0,0,-t*.058);a.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,o,(c,l,f)=>(c.y+=.017*q(-.14,-.19,c.z),f===0?.48:.83)),a.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",n,o,(c,l,f)=>(c.y+=.013*q(-.132,-.178,c.z),f===1?.56:1)),a.ring(0,.017,0,.055,.069,.009,"linen",J(n,1.35),o,5);for(let c=0;c<4;c++){const l=-.05-c*.012;a.tube([x(-.046,-.034,l),x(0,.002-.007*c,l-.016),x(.049,-.031,l)],[.004,.005,.004],"linen",6378313,4)}a.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},i=>i.y>-.011?["shin"+e,q(-.014,.054,i.y)]:null)}function A7(r){const e=new t4(r);if(_6(e),e.hero)return j7(e),e;e.role==="smith"?t7(e):n7(e);for(const t of l0)F7(e,t);return e}const D3=8482390,An=6446682,P7=4339509;function L7(r){if(!r.hero&&!r.masked&&r.role!=="hunter")return;const e=r.hero||r.role==="stranger",t=r.masked?12427164:15527144,s=r.masked?4727856:5061424,o=r.masked?10047556:D3;r.piece("scabbard",i=>{i.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(n,a,c)=>.86+.13*k(3*a));for(const n of r.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])i.loft([[n-.017,.032,.023],[n-.014,.035,.025],[n+.014,.035,.025],[n+.016,.032,.023]],"metal",n<-.8?An:o,14),e&&(i.ring(0,n-.01,0,.035,.026,.0016,"metal",9797217,12,4),i.ring(0,n+.009,0,.035,.026,.0019,"metal",9929065,12,4),i.cyl(0,n,0,.018,.012,"leather",P7),i.ball(0,n,.026,.007,.007,.003,"metal",D3,6));if(r.hero)for(const n of[-.181,-.545]){i.box(-.003,n,-.029,.041,.04,.029,"leather",4600358),i.loft([[n-.021,.034,.024],[n-.017,.039,.029],[n+.017,.039,.029],[n+.022,.034,.024]],"leather",6308915,18);for(const a of[-1,1])i.ring(0,n+a*.018,0,.038,.028,.0025,"metal",8417633,18,5);i.ball(0,n,.029,.005,.005,.0027,"metal",10060134,7);for(const a of[-1,1])i.ball(.021*a,n,.024,.0028,.0028,.003,"metal",8417631,6)}i.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const n of[-1,1])i.rod(x(.029*n,-.937,.005),x(.032*n,0,.006),.0021,.0023,"leather",7755849,5)}),r.piece("weapon",i=>{const n=r.hero?7824976:o;i.cyl(0,.001,0,.018,.287,"leather",3156265,21);const a=e?16:10,c=(h,d,p)=>{const u=h*W*a,m=-.119+.226*h+(d-.5)*.0165+.0019*k(u*2+.4),g=.0194+.00168*k(C*d)+.0016*k(C*h)+3e-4*F(5*u+d);p.set(g*k(u),m,g*F(u)*.89)};if(i.patch("hide",r.hero?10131093:11832952,a*(e?19:9),5,c,5,.23,(h,d)=>.64+.38*k(d*C)+.04*k(h*56)),e)for(const h of[.11,.93]){const d=Array.from({length:a*18+1},(p,u)=>{const m=x();return c(u/(a*18),h,m),m});i.tube(d,h<.5?87e-5:62e-5,"binding",h<.5?2104345:6312521,4)}for(const h of[-1,1])i.cyl(0,h*.122,0,.022,.018,"metal",An,19),i.ring(0,h*.115,0,.021,.022,.0019,"metal",n,17,4);i.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",An,e?20:10),i.ring(0,.14,0,.031,.024,.0019,"metal",n,18,5),i.ring(0,.161,0,.029,.022,.0014,"metal",n,18,5),i.ball(0,.173,0,.016,.007,.013,"metal",n,12),i.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",An,24,(h,d)=>(h.y+=.008*(h.x/.088)**2,.82+.13*F(4*d))),i.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",n,16);for(const h of[-1,1])if(i.box(0,-.147,.027*h,.022,.022,.004,"metal",n,_(0,0,C/4)),i.box(0,-.147,.029*h,.015,.015,.0025,"metal",An,_(0,0,C/4)),i.ball(0,-.147,.031*h,.004,.004,.0026,"metal",9467995,9),e)for(const d of[-1,1]){const p=i.frame(0,-.144,0),u=[x(d*.014,-.003,.027*h),x(d*.024,.002,.026*h),x(d*.047,.002,.0235*h),x(d*.062,.003,.0196*h),x(d*.079,.005,.012*h)];p.tube(u,.0013,"metal",n,5),p.ball(.032*d,-.004,.025*h,.0024,.0024,.0021,"metal",n,6)}const l=(h,d,p)=>{const u=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][h];return x(u[1]*d,u[0],u[2]*p)};for(let h=1;h<4;h++)for(const d of[-1,1])for(const p of[-1,1])i.panel(l(h-1,0,p),l(h-1,d*.75,p*.46),l(h,d*.75,p*.46),l(h,0,p),"shine",d>0?11253438:7503756),i.panel(l(h-1,d*.75,p*.46),l(h-1,d,0),l(h,d,0),l(h,d*.75,p*.46),"shine",t);const f=i.shape("shine");for(let h=0;h<f.start;h++){const d=-f.p[h*3+1],p=d<.3?.027:d<1?.022:d<1.09?.019:1e-4;f.uv[h*2]=f.p[h*3]/p,f.uv[h*2+1]=d-.191}}),e&&r.piece("tassel",i=>{const n=r.masked?11279647:7810597;i.tube([x(0,0,0),x(.005,.007,0),x(.015,.011,.002),x(.025,.009,.004),x(.032,.004,.007),x(.037,-.013,.011),x(.043,-.09,.021)],.0033,"binding",n,5);const a=i.frame(.043,-.09,.021,_(-.09,0,0));a.cyl(0,-.008,0,.006,.027,"binding",n,10);for(let c=0;c<8;c++)a.ring(0,-c*.0023,0,.0067,.0067,.0014,"cord",n,10,4);a.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),a.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let c=0;c<18;c++){const l=W*c/18;a.tube([x(.01*F(l),-.052,.01*k(l)),x(.012*F(l),-.09,.013*k(l)),x(.019*F(l),-.132+.017*F(3*l),.017*k(l))],[.0036,.003,.0018],"cord",J(n,.65+.52*k(l)*k(l)),4)}})}function R3(r,e){return r*e>0?2*r*e/(r+e):0}function it(r,e,t){if(e<=r[0][0])return r[0][t];let s=1;for(;s<r.length&&r[s][0]<e;)s++;if(s>=r.length)return r[s-1][t];const o=r[s-2],i=r[s-1],n=r[s],a=r[s+1],c=n[0]-i[0],l=(e-i[0])/c,f=l*l,h=(n[t]-i[t])/c,d=o?R3((i[t]-o[t])/(i[0]-o[0]),h):0,p=a?R3(h,(a[t]-n[t])/(a[0]-n[0])):0;return B(i[t],n[t],f*(3-2*l))+c*l*(1-l)*((1-l)*d-l*p)}const Tr=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],Fr=[1,...Tr.slice(1)],C7=[Tr,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],Fr],D7=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],Fr],R7=[Tr,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],Fr],V7=[Tr,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-W+1.36,...Fr.slice(2)]],b2=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Pf=[[0,1.828,.419],[.147,.943,1.67],...b2.slice(2)];function E7(r){switch(r){case"light":return C7;case"reverse":return D7;case"lunge":case"riposte":return R7;case"wheel":case"burst":return V7;case"heavy":return b2;case"finish":return Pf}}const V3=x(0,-.303,.001).normalize(),pc=x(0,-1,0),Is=new Fe,E3=Is.clone(),uc=Is.clone(),mc=Is.clone(),B3=Is.clone(),f1=x(),gc=x(),d1=x(),Fi=x(),vc=x(),U3=x();function B7(r,e,t){if(e===b2||e===Pf||t<.001)return;const s=r.b,o=r.phase,i=r.mood==="reverse";for(const n of["L","R"]){const a=n==="R",c=a?1:-1,l=a?3:6,f=s[`upper${n}`],h=s[`fore${n}`],d=s[`hand${n}`];f1.set(it(e,o,l),it(e,o,l+1),it(e,o,l+2));const p=E(Fi.subVectors(f1,f.position).length(),.113,.5686);Fi.normalize();const u=q(-.106,.166,f1.z);d1.set(c*(.719+.176*u),-.89,.36-u*.552),d1.addScaledVector(Fi,-d1.dot(Fi)).normalize();const m=(p*p+.303**2-.266**2)/(2*p);gc.copy(Fi).multiplyScalar(m).addScaledVector(d1,tt(H(1e-5,.303**2-m*m))),vc.copy(Fi).multiplyScalar(p).sub(gc).normalize(),Is.setFromUnitVectors(V3,gc.normalize());const g=f1.copy(vc).applyQuaternion(B3.copy(Is).invert()),v=Math.atan2(-g.x,-g.z);uc.setFromAxisAngle(V3,-v),Is.multiply(uc),E3.setFromUnitVectors(pc,vc.applyQuaternion(B3.copy(Is).invert()));const b=q(.23,.495,o)*q(.843,.621,o);U3.set(-.061*c,-.988,a?-.049:.138*b).normalize(),mc.setFromUnitVectors(pc,U3),a||mc.multiply(uc.setFromAxisAngle(pc,b*(i?.76:-.58))),f.quaternion.slerp(Is,t),h.quaternion.slerp(E3,t),d.quaternion.slerp(mc,t)}}const Kt=()=>new Fe,bc=x(1,0,0),p1=x(0,1,0),vs=x(0,-1,0),Wt=Kt(),ss=Kt(),lo=Kt(),W1=Kt(),H0=Kt(),yc=Kt(),bs=x(),xc=x(),Rs=x(),Ai=x(),Pi=x(),Pn=x(),U7=x(),wc=x(),u1=x(),m1=x(),Ln=x(),G3=x(),G7=x(),Cn=x(),O7=x(),g1=new Ft,N0=.332,No=Math.hypot(.303,.001),kc=x(0,-.303,.001).normalize(),$o=r=>W1.copy(r.upperR.quaternion).multiply(r.foreR.quaternion).multiply(r.handR.quaternion),v1=r=>{const{upperR:e,foreR:t,handR:s}=r;return U7.copy(n0).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class W7{progress=0;previousAim=x();currentAim=x();axis=x();palmSpace=Kt();wrist=0;tail=x();previous=x();end=x();swing=x();holder=Kt();target=Kt();bend=Kt();started=!1;advance(e,t,s,o,i){if(i||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||o)){const a=s?.198:.181,l=(this.progress<N0?this.progress*.095/N0:.095+(this.progress-N0)*(a-.095)/(1-N0))+e;this.progress=E(l<.095?N0*l/.095:N0+(1-N0)*(l-.095)/(a-.095))}else this.progress=E(this.progress+e*(t?1/.586:-1/.753));return this.progress>=N0}wristTurn(e,t){const{b:s}=e,{foreR:o,handR:i,weapon:n}=s;if(!e.sword){this.wrist=0;return}H0.copy($o(s)).multiply(n.quaternion);const a=wc.copy(vs).applyQuaternion(n.quaternion),c=Math.atan2(-a.x,-a.z),l=E(c,-1.49,1.51);this.wrist=t===0?l:pe(this.wrist,l,28,t);const f=E(Math.asin(E(a.y,-1,1)),-.36,.4);o.quaternion.multiply(Wt.setFromAxisAngle(p1,this.wrist*.43)),i.quaternion.multiply(Wt.setFromAxisAngle(p1,this.wrist*.57)),i.quaternion.multiply(Wt.setFromAxisAngle(bc,f)),n.quaternion.copy($o(s).invert()).multiply(H0)}drawPoint=x();drawLine=x();drawPole=x();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const o=e.b,{scabbard:i,weapon:n}=o,a=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:pe(this.fast,a?1:0,43,t);const c=q(N0,.56,s),l=q(.469,.933,s),f=q(.592,.951,s);this.drawWeight=q(0,.174,s)*(1-q(.734,1,s));const h=this.drawPoint.set(0,(.144+c*B(.234,.144,this.fast))*i.scale.y,0).applyQuaternion(i.quaternion).add(i.position),d=Pn.copy(v1(o)),p=this.drawPole;p.set(.607,.527,-.35),p.lerp(Ln.set(.551,.317,-.427),l);const u=this.drawLine.copy(vs).applyQuaternion(i.quaternion);if(s>=N0&&(h.lerp(d,l),h.addScaledVector(Ln.set(.204,.129,-.048),k(C*l)),e.sword)){const g=$o(o);H0.copy(g).multiply(n.quaternion);const v=u1.copy(vs).applyQuaternion(H0);u.lerp(bs.set(.788,-.119,.573),q(.458,.684,s)).normalize(),u.lerp(v,f).normalize(),yc.setFromUnitVectors(vs,u),yc.slerp(H0,q(.812,.997,s)),n.quaternion.copy(g.invert()).multiply(yc),n.position.copy(n0).add(Ai.subVectors(h,d).applyQuaternion(g)),n.scale.y=B(i.scale.y,1,l)}const m=this.drawWeight;o.upperL.rotateZ(-m*.13).rotateX(-.284*m),o.foreL.rotateX(.431*m),o.body.rotation.y+=.134*k(C*s),o.neck.rotation.y-=.082*k(C*s)}follow(e,t){const{b:s}=e,o=this.previousAim;if(!e.sword){o.setScalar(0);return}const i=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply($o(s)),n=this.currentAim.copy(vs).applyQuaternion(s.weapon.quaternion).applyQuaternion(i).normalize();if(t>0&&o.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.guard>0?28:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(E(o.dot(n),-1,1));if(l>c){const f=this.axis.crossVectors(n,o);f.lengthSq()<1e-7&&f.set(0,1,0),f.normalize();const h=Wt.setFromAxisAngle(f,l-c);n.applyQuaternion(h),s.weapon.quaternion.premultiply(W1.copy(i).invert().multiply(h).multiply(i))}}if(n.y<-.28&&this.progress>.72&&e.mood!=="death"){const a=e.socket("weapon",m1.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,f=k(l),h=F(l),d=(n.x*h-n.z*f)*c,p=(n.x*f+n.z*h)*c,u=e.floor?E(e.floor(a.x+d,a.z+p),e.pos.y-.18,e.pos.y+.38):e.pos.y,m=E((u+.072-a.y)/c,-.974,-.12);if(n.y<m){const v=Math.hypot(n.x,n.z)>.004?Math.atan2(n.x,-n.z):Math.atan2(o.x,-o.z),b=tt(1-m*m);u1.set(k(v)*b,m,-F(v)*b);const y=Wt.setFromUnitVectors(n,u1);s.weapon.quaternion.premultiply(W1.copy(i).invert().multiply(y).multiply(i)),n.copy(u1)}}o.copy(n)}overhead(e,t,s,o){const i=s*q(.641,.965,this.progress);if(i<=0||!e.sword)return;const n=e.b,a=n.weapon;if(H0.copy($o(n)).multiply(a.quaternion),o){const v=Cn.copy(o.dir).normalize().negate(),b=Ai.crossVectors(v,o.face).normalize(),y=Pn.crossVectors(b,v);H0.slerp(Wt.setFromRotationMatrix(g1.makeBasis(b,v,y)),i)}const c=wc.copy(vs).applyQuaternion(H0),l=1-q(.087,.723,t),f=q(.595,1,t),h=o?.at.x??B(.029,-.064,t)+.056*l,d=o?.at.y??.319+l*.354-.221*f,p=o?.at.z??-.478+.214*l+.076*f,u=v=>{const b=v?1:-1,y=v?n.upperR:n.upperL,w=v?n.foreR:n.foreL,z=v?n.handR:n.handL,S=Pn.set(h,d,p).addScaledVector(c,v?.061:-.061),M=y.position,j=m1.copy(S),T=G7.copy(v?n0:ua),A=Ln.copy(c).negate(),P=G3,L=Cn,R=this.bend,V=xc;for(let G=0;G<12;G++){const Y=Ai.subVectors(j,M),D=E(Y.length(),.098,.5686);Y.normalize();const U=Rs.set(.753*b,-.62+.2*l,.11);U.addScaledVector(Y,-U.dot(Y)).normalize();const Q=(D*D+No**2-.266**2)/(2*D);if(Pi.copy(M).addScaledVector(Y,Q).addScaledVector(U,tt(H(5e-5,No**2-Q*Q))),V.subVectors(j,Pi).normalize(),P.crossVectors(A,V),P.lengthSq()<.008&&P.copy(O7.set(0,1,0).cross(A)),P.normalize(),L.crossVectors(A,P).normalize(),R.setFromRotationMatrix(g1.makeBasis(P,L,A)),G<11){if(bs.copy(T).applyQuaternion(R).negate().add(S),j.distanceToSquared(bs)<1e-10)break;j.lerp(bs,G<2?1:.735)}}ss.setFromUnitVectors(kc,bs.subVectors(Pi,M).normalize()),lo.setFromUnitVectors(vs,V);const O=Wt.copy(lo).invert().multiply(R);O.set(0,O.y,0,O.w).normalize();const N=this.target.copy(lo).multiply(O);y.quaternion.slerp(ss,i),w.quaternion.slerp(Wt.copy(ss).invert().multiply(N),i),z.quaternion.slerp(Wt.copy(N).invert().multiply(R),i)};u(!0),u(!1),a.quaternion.copy($o(n).invert()).multiply(H0);const g=Pn.set(h,d,p).addScaledVector(c,.061).sub(v1(n)).applyQuaternion(W1);a.position.addScaledVector(g.clampLength(0,.0015),q(.978,1,i))}beforeArm=Kt();beforeFore=Kt();beforeHand=Kt();carried=Kt();tracking=!1;armDir=x();foreDir=x();along=x();normal=x();roll=Kt();flex=Kt();align(e,t){const s=e.b,{handR:o,foreR:i,upperR:n,weapon:a}=s,c=e.sword;if(!c&&!this.drawWeight){this.beforeArm.copy(n.quaternion),this.beforeFore.copy(i.quaternion),this.beforeHand.copy(o.quaternion),this.tracking=!1,this.along.setScalar(0);return}const l=$o(s);H0.copy(l).multiply(a.quaternion);const f=wc.copy(vs).applyQuaternion(H0).negate().normalize(),h=Pn.copy(v1(s));c?h.add(Ai.subVectors(a.position,n0).applyQuaternion(l)):(h.copy(this.drawPoint),f.copy(this.drawLine).negate());const d=n.position,p=Ln.copy(i.position).applyQuaternion(n.quaternion).add(d);this.drawWeight>0&&p.lerp(this.drawPole,c?this.drawWeight:1);const u=Rs.subVectors(p,h);c||u.copy(this.drawPole).sub(h),u.addScaledVector(f,-u.dot(f));const m=u.length();m<.025&&u.set(0,1,0).applyQuaternion(l),u.addScaledVector(f,-u.dot(f)),u.lengthSq()<1e-5&&u.crossVectors(f,Math.abs(f.x)>.91?p1:bc),u.normalize();const g=this.normal,v=this.along;if(!c||t<=0||v.lengthSq()<.5)g.copy(u);else{g.applyQuaternion(Wt.setFromUnitVectors(v,f));const Q=Math.atan2(bs.crossVectors(g,u).dot(f),g.dot(u)),I=B(8.6,19,q(.04,.25,m));g.applyAxisAngle(f,E(Q,-I*t,I*t)*q(.008,.112,m))}v.copy(f);const b=G3.crossVectors(g,f).normalize();g.crossVectors(f,b).normalize();const y=this.roll.setFromRotationMatrix(g1.makeBasis(b,g,f)),w=Math.acos(E(Cn.set(0,0,1).applyQuaternion(l).dot(f),-1,1));if(c&&(e.mood==="heavy"||e.mood==="finish")){const Q=Cn.set(0,0,1).applyQuaternion(l),I=this.flex.copy(l).premultiply(Wt.setFromUnitVectors(Q,f));y.slerp(I,(1-q(.01,.57,w))*q(.741,.939,this.progress)),g.set(0,1,0).applyQuaternion(y)}if(c&&w<5e-4&&this.drawWeight===0){this.tracking=!1;return}const z=Ai.copy(n0).applyQuaternion(y).negate().add(h).sub(d),S=E(z.length(),.088,No+.2654);z.normalize();const M=m1.copy(d).addScaledVector(z,S),j=(S*S+No*No-.266*.266)/(2*S),T=tt(H(1e-5,No*No-j*j)),A=Pi.copy(d).addScaledVector(z,j),P=xc.subVectors(p,A),L=bs.copy(M).addScaledVector(g,.266).sub(A);P.addScaledVector(L,.23),P.addScaledVector(z,-P.dot(z)),P.lengthSq()<1e-4&&P.crossVectors(z,Math.abs(z.x)<.93?bc:p1),A.addScaledVector(P.normalize(),T);const R=bs.subVectors(Pi,d).normalize(),V=xc.subVectors(M,Pi).normalize(),O=E(-V.dot(g),-1,1),N=Math.acos(O),G=.895+.161*Math.abs(V.dot(b));if(N>G-.095){const Q=N-G,I=N-.5*(Q+tt(Q*Q+.009025)),K=Rs.copy(V).addScaledVector(g,O);K.lengthSq()<1e-6&&K.copy(f),V.copy(K.normalize()).multiplyScalar(k(I)).addScaledVector(g,-F(I)),R.copy(z).multiplyScalar(S).addScaledVector(V,-.266).normalize()}const D=e.mood==="finish"||e.mood==="heavy"?q(.668,.975,this.progress):0;if(t>0&&this.tracking&&D<.999&&this.progress>.681){const Q=(Z,X,se)=>{const oe=E(Z.dot(X),-1,1);if(oe<Math.cos(ee(C,se*t))){const ie=(1-D)*(1-se*t/Math.acos(oe));X.applyQuaternion(Wt.identity().slerp(this.flex.setFromUnitVectors(X,Z),ie))}},I=q(0,.181,this.progress)*q(.63,.283,this.progress);Q(this.armDir,R,18.5+I*6),Q(this.foreDir,V,29+I*7);const K=E(-V.dot(g),-1,1);if(K<.46){const Z=Rs.copy(V).addScaledVector(g,K);Z.lengthSq()<1e-4&&Z.copy(f),V.copy(Z.normalize()).multiplyScalar(.8879).addScaledVector(g,-.46).normalize()}}this.armDir.copy(R),this.foreDir.copy(V);const U=Rs.copy(kc).applyQuaternion(n.quaternion);if(ss.setFromUnitVectors(U,R).multiply(n.quaternion),this.tracking&&t>0){const Q=this.carried,I=Rs.copy(kc).applyQuaternion(Q);Q.premultiply(Wt.setFromUnitVectors(I,R)),Q.rotateTowards(ss,t*13.4),ss.copy(Q)}if(lo.setFromUnitVectors(Rs.copy(g).negate(),V).multiply(y),!c){const Q=q(0,N0,this.progress),I=E(this.progress/N0),K=.624*I+.376*Q-.033*k(C*I),Z=k(C*K),X=Cn.crossVectors(R,V).normalize();ss.setFromRotationMatrix(g1.makeBasis(X,Rs.copy(R).negate(),Ai.crossVectors(X,Rs)));const se=q(0,.146,this.progress);n.quaternion.slerp(this.beforeArm,se),i.quaternion.slerp(this.beforeFore,se),o.quaternion.slerp(this.beforeHand,se),n.quaternion.slerp(ss,K-.128*Z),i.quaternion.slerp(Wt.copy(ss).invert().multiply(lo),K+.205*Z),o.quaternion.slerp(Wt.copy(lo).invert().multiply(y),K),n.rotation.z+=.117*Z,this.tracking=!0,this.carried.copy(n.quaternion);return}if(n.quaternion.copy(ss),i.quaternion.copy(ss).invert().multiply(lo),o.quaternion.copy(lo).invert().multiply(y),this.tracking=!0,this.carried.copy(n.quaternion),a.position.copy(n0),a.quaternion.copy(Wt.copy(y).invert()).multiply(H0),this.progress<.67){const Q=h.sub(v1(s)).applyQuaternion(Wt.copy(y).invert());a.position.addScaledVector(Q.clampLength(0,.0038),1-q(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:o}=e.b;if(e.mood==="rest"){this.started=!1;return}const i=.209,n=e.socket("weapon",m1.set(.006,.162,0));o.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(n)>.81)&&(this.started=!0,this.end.copy(n).addScaledVector(vs,i),this.swing.setScalar(0),this.tail.copy(n));const a=H(1,Math.ceil(t/.009)),c=t/a;for(let f=0;f<a;f++){const h=Ln.copy(this.tail).lerp(n,(f+1)/a);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const d=bs.subVectors(this.end,h).normalize();this.end.copy(h).addScaledVector(d,i),this.swing.addScaledVector(d,-d.dot(this.swing))}this.previous.copy(n),this.tail.copy(n);const l=bs.subVectors(this.end,n).normalize();if(!e.sword){l.y=ee(l.y,-.29);const f=k(e.yaw)*l.z+F(e.yaw)*l.x;f<-.24&&(l.x+=F(e.yaw)*(-.24-f),l.z+=k(e.yaw)*(-.24-f))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(vs,l)}}const na=Uint8Array.from(atob(z2.slice(z2.indexOf(",")+1)),r=>r.charCodeAt(0)),Lf=new Map,O3=new WeakMap,H7=new DataView(na.buffer),Qn=r=>H7.getUint32(r,!0);for(let r=0;r<na.length;r+=32+Qn(r+28)){let e="";for(let t=0;t<12&&na[r+t];t++)e+=String.fromCharCode(na[r+t]);Lf.set(e,r)}function Cf(r,e){const t=O3.get(e);if(t)return t;const s=Lf.get(r),o=e.attributes.position.count;if(s===void 0||Qn(s+12)!==o||Qn(s+16)!==e.index.count)return[e,e,e];let i=s+32;function n(c){const l=o>65535?new Uint32Array(c):new Uint16Array(c);for(let h=0,d=0;h<c;h++){let p=0,u=0,m;do m=na[i++],p|=(m&127)<<u,u+=7;while(m&128);d+=p>>>1^-(p&1),l[h]=d}const f=new e0;for(const[h,d]of Object.entries(e.attributes))f.setAttribute(h,d);return f.setIndex(new Tt(l,1)),f.boundingSphere=e.boundingSphere,f}const a=[e,n(Qn(s+20)),n(Qn(s+24))];return O3.set(e,a),a}function N7(r,e,t,s){const o=Cf(t,e.geometry),i=t==="hero";let n=0;const a=new rt;r.figures.push((c,l)=>{if(!e.visible)return;a.setFromMatrixPosition(e.matrixWorld),a.y+=e.scale.y*.98;const f=a.distanceTo(r.cam.position)*c/e.scale.y;if(!l){const d=(i?6.2:4.32)*(n===0?1.074:.926),p=(i?18:13.49)*(n===2?.927:1.073);n=f<d?0:f<p?1:2}const h=l?f<12?1:2:n;e.geometry=o[h],s?.(h)})}const $7=9081970,aa=6508862,Df=11374177,Q7=12697248,qa=11635797;function qs(r,e,t,s,o,i,n=6){const a=Array.from({length:e+1},(l,f)=>f/e),c=a.map(l=>{const[f,h,d]=t(l);return x(f,h,d)});r.tube(c,typeof s=="number"?s:a.map(s),o,i,n)}function ur(r,e,t,s,o,i){r.ball(e,t,s,o,o*.94,o,"jade",i,14);for(const n of[-1,1])r.ring(e,t+n*.84*o,s,.566*o,.566*o,74e-5,"gilt",qa,11,4)}function I7(r){for(let s=-1;s<=1;s++){const o=s*.014;r.tube([x(-.055,o,.021),x(-.021,o,.003),x(.014,o,.006),x(.053,o,.02)],.0032,"binding",s?aa:Df,6)}const e=r.frame(0,-.001,-.003,_(C*.5)),t=(s,o,i,n,a,c)=>{e.ring(s,0,o,i,n,a,"jade",c,24,7)};t(0,0,.033,.017,.0038,$7),t(0,0,.031,.015,.0031,7832934);for(const s of[-1,1]){t(.033*s,0,.009,.012,.00358,10329724),r.ball(.026*s,.01*s,-.004,.01,.011,.0052,"jade",10329714,11),qs(r,32,i=>{const n=-1.49+i*7.91,a=.014*(1-.91*i);return[s*(.013+a*F(n)),-s*(.001+a*k(n)),-.0035-.003*k(C*i)]},i=>.0046-.0012*i,"jade",11513998,7);for(let i=0;i<3;i++){const n=.286*i-.19;r.ball(.019*s*F(n),.0097*s-.0031*i,-.009,.006,.0021,.00198,"jade",9015920,10,_(.02,0,s*.41))}r.ball(.012*s,-.007*s,-.011,.0023,.0023,.0012,"jade",Q7,9);for(let i=-1;i<=1;i++){const n=a=>[s*(.034+.014*a),i*.003+.0018*k(C*2*a),.006-.017*k(C*a)];qs(r,12,n,.00177,"binding",5126180,5),qs(r,12,a=>{const c=n(a);return c[1]+=.00151,c[2]-=77e-5,c},36e-5,"gilt",9071947,3)}for(let i=0;i<4;i++)r.ball(s*(.047+i*.003),0,.003,.0025,.0076,.0046,"binding",i%2?aa:5457203,9)}r.ball(0,0,-.006,.0063,.0063,.0052,"jade",11908246,12),r.ball(0,0,-.011,.0022,.0022,.0014,"gilt",qa,9)}function Y7(r){for(const n of[-1,1]){const a=h=>[n*(.008+.016*h*h),-.034+.052*h,.026*h*h-.0051*k(C*h)],[c,l,f]=a(.774);r.ball(c,l,f,.0063,.0057,.0044,"binding",aa,12),r.ball(c,l,f-.0034,.0041,.0041,.0026,"gilt",qa,10);for(let h=-1;h<=1;h++){const[d,p,u]=a(.438+.057*h);r.ring(d,p,u,.0022,.0022,.00157,"silk",h?aa:Df,8,5)}qs(r,18,a,.00174,"binding",5452581),qs(r,12,h=>[.011*k(h*C)*n,-.042-.035*h,.0045*F(h*W)],.0018,"binding",aa)}for(let n=0;n<3;n++)ur(r,0,-.019-n*.008,0,.0051,n===1?11631948:6371884);const e=7837321,t=10399897,s=r.frame(0,-.085,-.001,_(.11,-.1,-.075)),o=n=>.0232*Math.pow(H(0,k(C*n)),.467)*(.91+.17*n+.136*F(n*12.6));s.patch("jade",e,32,33,(n,a,c)=>{const l=W*n,f=.0019*k(a*10.54);c.set(f+o(a)*k(l),-.037+.071*a,.0069*F(l)*Math.pow(H(0,k(C*a)),.268))},1,1,(n,a)=>.78+.22*k(C*a)),s.frame(0,.033,0,_(C/2)).ring(0,0,0,.0087,.009,.0036,"jade",e,18,6);for(const n of[-1,1]){const a=s.frame(0,0,0,_(0,n===1?0:C));for(const c of[-1,1])qs(a,28,l=>{const f=W*l*1.4+c*.54,h=.013*(1-l)+.003;return[h*k(f)+c*.004,h*F(f)+.012*c,-.0061-.0011*k(l*C)]},l=>.00253-82e-5*l,"jade",t),qs(a,32,l=>{const f=.035+.89*l;return[c*o(f)*.946+.0019*k(f*10.54),-.037+.071*f,-.002]},.00144,"jade",6718325);ur(a,0,.003,-.008,.0031,12831151)}}function _7(r){const e=r.frame(.002,.176,.065,_(.645,.08,-.124));e.patch("silk",3296101,42,6,(t,s,o)=>{const i=t*W,n=.051+.00166*k(C*s);o.set(n*k(i),-.013+.028*s+.0021*k(i*3+1.32),n*F(i))},1,.21);for(const t of[-1,1])qs(e,49,s=>[.0519*k(s*W),.0129*t+.0021*k(s*W*3+1.32),.0519*F(s*W)],.00124,"gilt",11901028,4);for(let t=0;t<10;t++){const s=e.frame(0,0,0,W*t/10).frame(0,1e-4,-.053);qs(s,14,o=>[.027*(o-.5),.0057*k(o*W),.0019*F(o*W)],79e-5,"gilt",11373147,4),s.ball(0,0,0,.0018,.0018,.0011,"gilt",13018732,6)}e.rod(x(-.078,0,0),x(.076,0,0),.0019,.0039,"gilt",qa,10);for(const t of[-1,1])ur(e,t*.069,0,0,.0068,t>0?10660513:9598294),e.frame(t*.06,0,0,_(0,0,C*.5)).ring(0,0,0,.0051,.0051,.00165,"gilt",qa,12,5)}function X7(r){const e=r.frame(.043,-.09,.021,_(-.09));ur(e,0,-.029,0,.0151,10006162);for(const t of[-1,1])e.ring(0,-.029+.0117*t,0,.009,.009,.0011,"gilt",11897169,17,6);for(let t=0;t<16;t++){const s=W*t/16;qs(e,8,o=>{const i=.0122+.0046*k(C*o)+.003*o;return[i*k(s+.12*o),-.047-.074*o-.011*k(3*s)*o,i*F(s+.12*o)]},o=>B(.0029,43e-5,o),"silk",J(12620603,.78+.31*$(k(123*t))),4)}}function K7(r,e){switch(e){case 5:r.piece("charm",I7);break;case 6:r.piece("head",_7);break;case 11:r.piece("tassel",X7);break;case 12:r.piece("charm",Y7);break;default:return!1}return!0}const ri=9925971,Z7=3680551;function Ee(r,e,t,s,o,i,n=5){r.tube(Array.from({length:e+1},(a,c)=>t(c/e)),s,o,i,n)}function a0(r,e,t=.0029,s=11834475){r.ball(e.x,e.y,e.z,t,t,t,"gilt",s,6)}function J7(r,e){const t=gt(e);r.piece("fore"+e,s=>{const o=(a,c,l=0)=>{const f=Math.pow(.5+.5*F(a),6),h=.0016*F(2*a+.9*c)+42e-5*k(16*a+3*c),d=.0426+.0123*c+h+l,p=.0166*q(.469,.961,F(a-1.95))*(1-c)**2;return x(t*d*F(a),-.249+.115*c+(.014*c-.012*(1-c))*f*.836+p,d*1.11*k(a))};for(const a of[.136,.838]){s.patch("leather",Z7,36,4,(f,h,d)=>{const p=W*f;return d.copy(o(p,a+.172*(h-.5),-.0036+.0014*k(C*h)))});for(const f of[-2.89,2.94]){const h=o(f,a,-.0021);a0(s,h,.00351)}const c=o(C,a,-.0029),l=s.frame(c.x,c.y,c.z,_(.03,0,t*.093));for(const f of[-1,1])l.box(0,f*.011,0,.003,.003,.023,"gilt",ri),l.box(0,0,f*.011,.003,.024,.003,"gilt",ri);l.rod(x(0,-.001,0),x(-t*.001,.013,0),94e-5,.00116,"gilt",ri,5)}const i=(a,c)=>B(-2.33,2.33,a)*(.912+.088*k(C*c)),n=(a,c,l=0)=>o(i(a,c),c,l);s.patch("ironwork",6709083,34,15,(a,c,l)=>l.copy(n(a,c)),1,1,(a,c)=>.63+.23*q(0,.06,c)+.12*F(5.7*a+c));for(const a of[0,1]){const c=.053+.894*a;Ee(s,31,f=>n(f,a),.0032,"ironwork",7694171),Ee(s,31,f=>n(f,c,.001),.00106,"gilt",ri),Ee(s,10,f=>n(a,f),.0026,"ironwork",5851970),Ee(s,10,f=>n(.029+.942*a,f,54e-5),.00102,"gilt",ri);const l=a?.842:.144;for(let f=0;f<7;f++)a0(s,n(.067+.144*f,l),.00276,f%2?11440755:9864820);if(a)for(let f=0;f<3;f++){const h=.692-f*.021;Ee(s,36,d=>n(d,h+.038*F(12.57*d),77e-5),.0011,"ironwork",f===1?3288107:9998732)}}for(const a of[-1,1]){const c=(l,f)=>{const h=9.6*l,d=.116*(1-l)+.019;return n(.5+a*(.104+d*F(h+.83)),.412+.039*a+d*1.12*k(h+.83),f)};Ee(s,30,l=>c(l,32e-5),.00229,"ironwork",3156776),Ee(s,30,l=>c(l,.00176),.00121,"gilt",10123861),Ee(s,17,l=>n(.497+a*(.31-.16*l),.23+.32*l+.044*k(l*C*2),75e-5),.00141,"ironwork",10193526);for(const l of[.314,.543])a0(s,n(.091+(a+1)*.409,l),.0022)}a0(s,n(.5,.403),.0053,10384705)},s=>s.y<-.236?["hand"+e,.147*q(-.236,-.271,s.y)]:null)}function em(r,e){const t=gt(e),s=te(t>0?529:160);r.piece("shin"+e,o=>{const i=(c,l,f=0)=>{const h=-.341+.191*l+(.012*l-.007)*F(c*3),d=E((h+.448)/.316),p=.0521+.021*q(0,1,d)+.004*q(.91,.99,d)+f;return x(-p*k(c),h,-(p+.002)*F(c)+.008*(1-d))};for(const c of[.14,.518,.902]){o.patch("pelt",5585965,44,4,(h,d,p)=>{const u=W*h;return p.copy(i(u,c+.132*(d-.5),-.0024+.0012*k(C*d)))},1,.19,(h,d)=>.744+.217*k(C*d));for(const h of[-1,1])Ee(o,23,d=>i(1.48+d*3.324,c+h*.052,-.001),.00119,"binding",8480596);for(const h of[2.01,2.31,2.7,3.15,3.51,3.93,4.31])a0(o,i(h,c,-.002),.00342);const l=i(C-t*.261,c),f=o.frame(l.x,l.y,l.z,-t*.261);for(const h of[-1,1])f.box(h*.012,0,0,.004,.032,.004,"gilt",ri),f.box(0,h*.015,0,.026,.0034,.004,"gilt",ri)}const n=(c,l)=>(c-.5)*3.665*(.958+.042*k(C*l)),a=(c,l,f=0)=>i(n(c,l),l,f);o.patch("pelt",4798764,32,9,(c,l,f)=>f.copy(a(c,l)));for(const c of[0,1])Ee(o,28,l=>a(l,c),.0038,"pelt",4666928),Ee(o,20,l=>a(c,l),.0042,"pelt",4404273),Ee(o,20,l=>a(c===0?.014:.986,l,.00231),.00117,"binding",10585180);for(let c=0;c<4;c++){const l=c%2?8:7;for(let f=0;f<l;f++){const h=s(),d=s(),p=J(h>.47?8809036:h>.12?8414799:6713696,.73+.381*d),u=(m,g,v=0)=>{const b=2*m-1,y=.5-.144*Math.pow(1-g,2)*b*b,w=.032+.936*(f+.5+y*b)/l,z=.048+.221*c+.25*g-.051*(1-b*b)*(1-g),S=.0031+.0058*(1-g)+.0025*F(C*(m-.5));return a(w,z,S+v)};o.patch("bronze",p,6,4,(m,g,v)=>v.copy(u(m,g)),.261,.31,(m,g)=>(.757+.239*k(C*m))*(1-.45*q(.64,.95,g)*(c===3?.18:1))),Ee(o,6,m=>u(m,0),.00193,"ironwork",5785909,4),Ee(o,6,m=>u(m,.064,4e-4),.00114,"gilt",10323815,4);for(const m of[.264,.741])a0(o,u(m,.558),.00243,11572069)}}for(const c of[0,1]){const l=(f,h)=>a(f,.9+.102*h,.0064+.0013*k(C*h));c||o.patch("bronze",7955281,32,5,(f,h,d)=>d.copy(l(f,h)),1,.317,(f,h)=>.74+.32*k(C*h)),Ee(o,32,f=>l(f,c),.00223,"gilt",9664855)}for(let c=0;c<13;c++)a0(o,a(.039+.077*c,.951,.0078),.00248)},o=>o.y<-.33?["foot"+e,.248*q(-.331,-.449,o.y)]:null)}function tm(r,e){const t=gt(e),{outsole:s,vamp:o}=Af(t),i=3425097,n=3484713,a=9005378;r.piece("foot"+e,c=>{const l=c.frame(0,0,0,-t*.031),f=(h,d,p=.0033)=>{const u=x();return o(h,d,u,p),u};l.patch("pelt",n,60,8,(h,d,p)=>{p.copy(s(h,.0019+.022*d,.00191+.0018*k(C*d)))},1,.135,(h,d)=>.416+.461*d+.073*k(18*d)),Ee(l,60,h=>s(h,.019,.0035),.00261,"pelt",7691333),Ee(l,60,h=>s(h,.012,.0036),.00196,"pelt",5653559);for(let h=0;h<57;h++){const d=s(h/57,.015,.0041),p=s((h+.59)/57,.0149,.0041);l.rod(d,p,91e-5,79e-5,"binding",10914920,4)}for(const h of[!0,!1]){const d=h?0:.5,p=h?.224:.191,u=(m,g,v=0)=>{const b=.381+.173*F(C*(m-.5)*2),y=h?.914-.324*q(.276,.51,$(m-.5)):b;return f(d+(m-.5)*p*2,.145+(y-.145)*g,.00447+v)};l.patch("pelt",i,31,13,(m,g,v)=>v.copy(u(m,g)),1,.51,(m,g)=>.586+.231*k(C*m)+.222*g),Ee(l,34,m=>u(m,1),.00266,"leather",6640189),Ee(l,34,m=>u(m,.88,4e-4),.00109,"gilt",a);for(const m of[0,1])Ee(l,17,g=>u(m,g),.00234,"pelt",5653814)}for(let h=0;h<4;h++){const d=.254+h*.017,p=.923-.071*h,u=(m,g,v=0)=>{const b=.5+(m-.5)*(1-2*d),y=p-.23*(.5+.5*F(2*C*m))+(g-.5)*.051,w=.0046+.0019*k(C*g);return f(b,y,w+v)};l.patch("pelt",h%2?6047285:6835773,33,3,(m,g,v)=>v.copy(u(m,g)),1,.065),Ee(l,32,m=>u(m,0),.00116,"binding",9861462),Ee(l,32,m=>u(m,1),.00126,"pelt",3682087);for(const m of[.036,.964])a0(l,u(m,.5),.00325)}},c=>c.y>-.039?["shin"+e,.974*q(-.036,.011,c.y)]:null),r.piece("shin"+e,c=>{const l=(f,h,d=0)=>{const p=F(f),u=.0589-.0024*k(C*h)+.0013*F(3*f+8.4*h)+d;return x(u*k(f),-.44+.083*h+.0023*F(f+3*h),.007+.0016*h+(u+.0017)*p)};c.patch("pelt",i,42,13,(f,h,d)=>d.copy(l(W*f,h)),1,.37,(f,h)=>.698+.07*k(C*6*h+2*f)+.259*h);for(const f of[.147,.886]){c.patch("pelt",5323049,36,3,(p,u,m)=>m.copy(l(W*p,f+.174*(u-.5),.0026+.001*k(C*u))),1,.107);for(const p of[-1,1])Ee(c,44,u=>l(W*u,f+p*.078,.0032),.00173,p===1?"gilt":"binding",p===1?9402195:3418145);for(let p=0;p<12;p++)a0(c,l(W*p/12,f,.00341),.00194);const h=l(1.37*t,f,.0038),d=c.frame(h.x,h.y,h.z,t*1.37);for(const p of[-1,1])d.box(p*.0092,0,0,.0027,.018,.0027,"gilt",a),d.box(0,p*.0092,0,.0211,.0027,.0027,"gilt",a)}for(const f of[-1,1]){const h=(d,p)=>{const u=1.86*C*d,m=1-d*.863;return l(t*1.596+f*(.213+.312*m*F(u+.836)),.479+.188*m*k(u+.836),p)};Ee(c,24,d=>h(d,41e-5),.00274,"pelt",1778981),Ee(c,24,d=>h(d,.00158),.00144,"gilt",10650967)}a0(c,l(t*1.602,.546,.0018),.0043)},c=>c.y<-.33?["foot"+e,.248*q(-.331,-.449,c.y)]:null)}function sm(r){r.piece("body",i=>{const n=te(4381),a=[];for(const f of[-1,1]){const h=f<0,d=wf(f),p=(m,g,v=0)=>{const b=2*m-1,y=$(b),w=q(.684,1,y),z=q(.518,.013,y),S=(h?.979:.982)-(h?.44:.18)*z-.472*w,M=.167+.019*F(C*b),j=B(M,S,g),T=x();d(.5+.466*b*(1-.103*q(.469,.82,j)),j,T);const A=.917+.07*F(C*b*3.124+.26),L=.012+.012*(q(.97,.42,y)*q(.126,.434,j))*A+(h?.015*q(.82,.29,y)*q(.9,.549,j):0)+.002*k(g*21+m*13)+v;return T.x+=L*k(b*1.31)*f*(1-.32*j),T.z+=L*F(b*1.27)*f*(1-.21*w),T.y+=L*q(.678,.97,j)*.7,T};a.push(p);const u=(m,g,v=.002)=>p(m,g,v);i.patch("pelt",h?5849395:5258031,62,39,(m,g,v)=>v.copy(p(m,g)),1,1,(m,g)=>.624+.274*k(C*m)+.102*g+.044*F(16*m+3*g));for(const m of[0,1]){const g=(b,y)=>u(b,m,y),v=(b,y)=>u(m,b,y);for(const[b,y]of[[g,52],[v,24]])Ee(i,y,w=>b(w,-.0014),.0051,"pelt",3746078),Ee(i,y,w=>b(w,.0024),.0031,"pelt",8939339);Ee(i,60,b=>u(b,m===1?.963:.042),.00123,"pelt",3023129);for(let b=0;b<76;b++){const y=m===1?.958:.047,w=u((b+.044)/76,y,.0031),z=u((b+.68)/76,y,.0031);i.rod(w,z,94e-5,81e-5,"binding",J(9993310,.879+.263*n()),4)}}for(const m of[-1,1]){for(let g=0;g<3;g++){const v=.025+.149*g,b=(y,w,z=0)=>{const S=v+y*.146+.011*k(3.4*w+g),M=.086+.751*w,j=.0047*k(C*y)*k(C*w);return p(.5+m*S,M,.0022+z+j)};i.patch("pelt",J(h?7098688:6046773,.889+.158*n()),11,21,(y,w,z)=>z.copy(b(y,w)),.36,.86,(y,w)=>(.637+.283*k(C*y)+.146*w)*(.778+.231*q(0,.165,w))),Ee(i,24,y=>b(0,y),.0021,"pelt",4141094),Ee(i,24,y=>b(1,y,66e-5),.00156,"pelt",8545098);for(const y of[.089,.913]){for(const w of[.079,.933])a0(i,b(y,w),.00326,10057034);for(let w=0;w<18;w++){const z=b(y,(w+.09)/18,91e-5),S=b(y,(w+.63)/18,91e-5);i.rod(z,S,69e-5,76e-5,"binding",J(9993310,.69+.24*n()),3)}}}if(Ee(i,16,g=>p(.5+m*.013,g),.00271,"pelt",3746078),!!h)for(let g=0;g<3;g++){const v=.207+.271*g,b=(y,w)=>p(.5+m*(.008+.073*y),v+(w-.5)*(.094-.029*y),.0116);if(i.patch("pelt",4009507,13,3,(y,w,z)=>z.copy(b(y,w))),a0(i,b(.826,.5),.00339),Ee(i,8,y=>b(y,.098),.00102,"binding",9004616),Ee(i,8,y=>b(y,.936),.00102,"binding",9004616),m===1){const y=p(.5,v,.017);i.rod(x(-.012,y.y,y.z),x(.012,y.y,y.z),.0034,.0027,"gilt",10651484,8),i.frame(0,y.y,y.z,_(0,.2,1.57)).ring(0,0,0,.0046,.0063,.00136,"ironwork",7429455,10,4)}}}}for(const f of[-1,1]){const h=(d,p,u=0)=>{const m=f*(.492+.182*d),g=a[0](.5-.5*m,.844,.0068),v=a[1](.5+.5*m,.843,.0068),b=g.lerp(v,p),y=k(C*p);return b.z+=(p-.5)*(.002+y*.021+u),b.y+=(.065-.009*d)*y+u,b.x+=f*.002*y,b};i.patch("pelt",5783858,9,24,(d,p,u)=>u.copy(h(d,p)),.12,.346,(d,p)=>.691+.243*k(C*d));for(const d of[0,1]){Ee(i,22,p=>h(d,p),.00328,"pelt",4665635),Ee(i,22,p=>h(.088+.824*d,p,.0013),.00103,"binding",9925714),Ee(i,8,p=>h(p,d),.00247,"pelt",7491641);for(const p of[.236,.764])a0(i,h(p,.083+d*.834,.0032),.00348,8938565)}for(const d of[.249,.722]){const p=(u,m,g=0)=>{const v=.485*f,b=d+.143*(m-.5),y=a[0](.5-v,b,.006),w=a[1](.5+v,b,.006),z=y.lerp(w,u);return z.x+=f*(.011*k(C*u)+g),z};i.patch("pelt",3746078,14,4,(u,m,g)=>g.copy(p(u,m)),.142,.081);for(const u of[0,1])Ee(i,14,m=>p(m,u,.0011),.00148,"pelt",8939339),a0(i,p(.103+u*.793,.5,.0027))}}const c=new Ct([x(.087,.306,-.138),x(.069,.285,-.161),x(.038,.244,-.176),x(.007,.204,-.186),x(-.031,.16,-.176),x(-.076,.118,-.157),x(-.121,.077,-.133),x(-.152,.034,-.087),x(-.169,-.002,-.014)]),l=(f,h,d=0)=>{const p=c.getPointAt(h),u=c.getTangentAt(h),m=x(-q(-.034,-.161,p.x),0,-1+q(-.123,-.012,p.z)),g=x().crossVectors(u,m).normalize(),v=x().crossVectors(g,u).normalize();return p.addScaledVector(g,.039*(f-.5)).addScaledVector(v,d+.0024*k(C*f))};i.patch("hide",16051950,9,53,(f,h,d)=>d.copy(l(f,h)),.16,.62,(f,h)=>.67+.261*k(C*f));for(const f of[.017,.983]){Ee(i,52,d=>l(f,d),.00218,"pelt",5849138);const h=f<.5?.097:.903;for(let d=0;d<46;d++)i.rod(l(h,(d+.088)/46,.0011),l(h,(d+.736)/46,.0011),87e-5,81e-5,"binding",11239773,3)}for(const f of[.206,.798])for(const h of[.157,.768])a0(i,l(f,h),.00324,11374956)},i=>i.y<.107?["hip",.73*q(.107,0,i.y)]:[i.x<0?"capL":"capR",q(.081,.149,$(i.x))*q(.106,.177,i.y)])}function om(r,e){if(e===7)sm(r);else if(e===8)for(const t of l0)J7(r,t);else if(e===9)for(const t of l0)em(r,t);else if(e===10)for(const t of l0)tm(r,t);else return!1;return!0}const W3=new Map;function im(r){if(r<5)return;const e=new t4("hero");if(!K7(e,r)&&!om(e,r))return;const{g:t}=e.finish();return t.setAttribute("gesture",new Tt(new Float32Array(t.attributes.position.count*4),4)),t}function nm(r){const e=W3.get(r);if(e)return e;const t=im(qt.findIndex(s=>s.name===r));if(t)return W3.set(r,t),t}class am{selected=[];parts=[];detail=[];level(e){for(let t=0;t<this.parts.length;t++){const s=this.parts[t];s?.visible&&(s.geometry=this.detail[t][e])}}swing=0;speed=0;lift=0;rise=0;pendant=!1;set(e,t){const{model:s}=e;for(let o=0;o<6;o++){if(this.selected[o]===t[o])continue;const i=this.selected[o]=t[o],n=nm(i);let a=this.parts[o];if(!n){a&&(a.visible=!1);continue}a||(a=this.parts[o]=new Vh(n,e.mat),a.bind(s.skeleton,s.bindMatrix),a.boundingSphere=s.boundingSphere,a.layers.enable(1),s.add(a));const c=qt.findIndex(l=>l.name===i);this.detail[o]=Cf(`kit${c}`,n),a.geometry=n,a.name=i,a.visible=!0}this.pendant=t[5]==="青崖佩"}move(e,t){const{charm:s}=e.b;if(s){if(!this.pendant||t<=0||t>.13)this.swing=this.speed=this.rise=this.lift=0;else{const o=e.walk,i=E(e.turnSpeed,-5,5),n=k(e.step*6.283),a=E(.047*i+o*(.206*n+.089*F(e.animTime*4.13)),-.491,.491),c=q(.18,.91,o)*(.106+.084*F(e.step*12.566)),l=e.mood==="dodge"?.469*k(e.phase*3.142):0,f=.051+c+l+.057*H(0,-e.fallSpeed),h=Math.ceil(t*112),d=t/h;for(let p=0;p<h;p++)this.speed=pe(this.speed,(a-this.swing)*28,7.3,d),this.rise=pe(this.rise,(f-this.lift)*18,9.7,d),this.swing=E(this.swing+this.speed*d,-.56,.56),this.lift=E(this.lift+this.rise*d,.019,.758)}s.rotation.set(this.lift,.558,this.swing,"YXZ")}}}const Ui=1.47,Rf=2.946,H3=x(),Qo=x(),N3=x(),rm=x(0,1,0),Vf=r=>r?.0326:.0288;function cm(r,e=!1){return r.socket("handL",x(Vf(e),-.082,.003))}class lm{kind;time=0;cooldown=0;fading=0;interrupted=!1;extent=0;from=[_(0),_(0),_(0)];drawn=0;read=0;toss=0;get active(){return this.kind!==void 0&&!this.interrupted}get holding(){return this.active&&this.time>=Ui&&this.time<Rf}reset(){this.kind=void 0,this.cooldown=this.fading=this.time=this.extent=this.read=this.toss=0,this.interrupted=!1,this.drawn=0}observe(e,t,s){if(this.cooldown-=t,this.kind&&(s<=0&&(this.interrupted=!0),this.interrupted?this.fading+=t:this.time+=t,(this.fading>.206||this.time>4.31)&&(this.kind=void 0,this.extent=this.read=this.toss=0)),this.kind||this.cooldown>0||s<3.31||e.zone!=="surface")return;this.cooldown=1.33;const o=e.actor;Qo.copy(o.pos),Qo.y+=1.63;const i=e.world.c,a=e.weather>.32||e.snow>.33?5.7:1.63;if(i.cameraDistance(Qo,rm,a)<a-.15)return;Qo.y-=.261;const c=N3.set(-.478,0,-.879).applyQuaternion(o.model.quaternion);i.cameraDistance(Qo,c,.865)<.78||(this.kind=e.weather>.32?"rain":e.snow>.33?"snow":e.fx.leaves.invite(),this.kind&&(this.time=this.fading=0,this.interrupted=!1,this.drawn=0,this.cooldown=26.7+3.7*F(o.animTime)))}begin(e){if(!this.kind)return;e||(this.interrupted=!0);const t=this.time,s=q(.204,0,this.fading);this.extent=q(.252,1.24,t)*q(3.997,3.173,t)*s,this.read=q(1.671,2.535,t)*q(3.382,2.622,t),this.toss=q(2.734,3.02,t)*q(3.602,3.06,t)}aim(e,t){if(!this.active)return;const s=this.time,o=q(.67,1.426,s),i=q(2.865,3.522,s),n=q(0,.272,s)*q(4.294,3.608,s),a=this.kind==="rain"?.041:.124,c=.312+.113*k(4.54*s)*(1-o)-.109*q(1.818,2.51,s)-a*i,l=B(.37,-.449,o)+.047*this.read+.229*i;return[B(e,c,n),B(t,l,n)]}torso(e){if(!this.extent)return;const{body:t,head:s}=e.b;t.rotation.y-=.159*this.extent,t.rotation.z+=.036*this.extent,t.rotation.x-=(.036+.075*this.read)*this.extent,s.rotation.y+=.122*this.extent,s.rotation.z-=.093*this.read*this.extent,s.rotation.x-=.067*this.extent}arm(e){if(!this.extent)return;const{upperL:t,foreL:s,handL:o}=e.b;if(this.interrupted){if(this.drawn&&!e.airborne&&e.mood==="idle"){const w=q(.193,0,this.fading);t.quaternion.slerp(this.from[0],w),t.quaternion.premultiply(_(0,0,-.279*k(C*w)*this.drawn)),s.quaternion.slerp(this.from[1],w),o.quaternion.slerp(this.from[2],w)}return}const i=this.time,n=this.read,a=this.toss,c=q(.31,1.223,i),l=q(3.04,3.959,i),f=this.extent,h=.026*q(1.413,1.692,i)*q(2.02,1.699,i);Qo.set(-.221+.078*n-.098*(1-c+l)-.117*a,1.325+.088*n-.26*(1-c+l)+.052*a-h+.008*k(4.31*i),-.516+.122*n+.197*(1-c+l)-.054*a);const d=-.169-.31*n+.197*a,p=1.57+.157*n-.081*(1-c)+.164*a-.323*l,u=1.516-.113*n-.591*(1-c)-.223*a-.895*l,m=_(p,d).multiply(_(0,u));H3.copy(Qo).sub(N3.set(Vf(this.kind==="peach"),-.082,.003).applyQuaternion(m)),ka(e,!1,H3,m,f,.195);const g=e.b.handL.quaternion,v=e.b.foreL.quaternion,b=Oe(2*Math.atan2(g.y,g.w)),y=_(0,E(b,-2.165,2.165)*.88*f);v.multiply(y),g.premultiply(y.invert()),this.from[0].copy(t.quaternion),this.from[1].copy(s.quaternion),this.from[2].copy(o.quaternion),this.drawn=f,e.b.upperR.rotation.x-=f*(.128+.052*n),e.b.foreR.rotation.x+=.101*f}expression(e){if(!this.extent)return;const t=e.mat.uniforms,s=this.time,o=this.extent;t.uGrasp.value.y=B(t.uGrasp.value.y,.247+.088*this.read,o),t.uPresent.value.y=o*(.634-.203*this.read+.036*k(3.82*s)),t.uFace.value.x+=o*(.043+.063*this.read),t.uFace.value.z+=o*(.157-.256*this.read),t.uBlink.value=H(t.uBlink.value,o*.91*q(1.64,1.705,s)*q(1.827,1.725,s))}}const b1=x(),ho=x();class hm{palm=new lm;watching;seen=0;wait=0;check=0;observed=!1;active=!1;attention=0;neck=0;gaze=0;elevation=0;eyes=0;glanceY=0;eyesY=0;loose=0;support=0;elapsed=0;side=1;age=0;reset(){this.palm.reset(),this.observed=this.active=!1,this.watching=void 0,this.seen=this.wait=this.check=this.attention=this.eyes=this.eyesY=0,this.neck=this.gaze=this.glanceY=this.elevation=this.loose=this.support=0,this.elapsed=this.age=0,this.side=1}person(e){if(e.zone!=="surface")return;const t=e.actor;let s=4.42,o;b1.copy(t.pos),b1.y+=1.64;for(const{a:i}of e.people.all){if(!i.model.visible||i.opacity<.6)continue;ho.copy(i.pos).sub(b1),ho.y+=1.62*i.model.scale.y;const n=ho.length();if(n<.39||n>3.72||$(ho.y)>1.28)continue;const a=$(Oe(Ne(ho.x,-ho.z)-t.yaw)),c=n+.83*a-(i===this.watching?.71:0);c>=s||a>1.33||(ho.multiplyScalar(1/n),!(e.world.c.cameraDistance(b1,ho,n)<n-.27)&&(o=i,s=c))}return o}exhibit(e,t){this.observed=!0,this.age+=e;const s=this.age,o=-.29*E(t,-1,1)*q(1.67,.88,$(t))+.096*k(s*.695+.1)*k(s*.45);this.attention=1,this.eyes=pe(this.eyes,o,13,e),this.neck=pe(this.neck,this.eyes*.64,6,e),this.glanceY=.019*k(s*.563+.23),this.eyesY=this.glanceY+.021*F(s*1.14),this.elevation=.83*this.glanceY}observe(e,t){const{actor:s,battle:o,camera:i}=e;this.observed=!0;const n=!o.threatened&&!o.lock&&!o.current&&!s.sword&&!s.armed&&!s.airborne,a=n&&s.speed<2.34;if(this.check-=t,this.wait-=t,this.age+=t,!a||this.check<=0){this.check=a?.16:0;const g=a&&this.wait<=0?this.person(e):void 0;g!==this.watching&&(this.watching=g,this.seen=0)}const c=this.watching,l=Oe(i.heading-s.yaw);let f=-E(.62*l,-.787,.787)*q(2.67,1.56,$(l)),h=E(i.pitch*.48,-.31,.258)*q(2.48,1.44,$(l));const d=this.age,p=q(.042,.22,$(k(.97*d)))*q(.15,.51,k(d*.67-.8));if(f+=.157*p*k(.97*d)*q(.92,.215,$(l)),h+=.041*F(1.45*d+.1)*p,c){this.seen+=t;const g=c.pos,v=g.x-s.pos.x,b=g.z-s.pos.z,y=Oe(Ne(v,-b)-s.yaw),w=Ne(g.y-s.pos.y+1.63*(c.model.scale.y-1)-.025,ce(v,b)),z=q(1.64,1.12,$(y))*q(2.23,1.64,this.seen);f=B(f,-E(y,-1.08,1.08),z),h=B(h,E(w,-.37,.29),z),this.seen>2.24&&(this.wait=4.85+k(d*.37),this.watching=void 0)}this.palm.observe(e,t,n?this.elapsed:0);const u=this.palm.aim(f,h);u&&(f=u[0],h=u[1]);const m=n?q(3.21,.115,s.speed):0;this.attention=pe(this.attention,m,n?8:22,t),this.eyes=pe(this.eyes,f,25,t),this.eyesY=pe(this.eyesY,h,26,t),this.gaze=pe(this.gaze,this.eyes,8.35,t),this.neck=pe(this.neck,.81*this.gaze,12.56,t),this.glanceY=pe(this.glanceY,this.eyesY,9,t),this.elevation=pe(this.elevation,.88*this.glanceY,11,t)}begin(e,t){if(this.active=this.observed&&t>0,this.observed=!1,!this.active){this.age&&this.reset();return}const s=e.mood==="idle"&&!e.airborne&&!e.armed&&!e.sword&&!e.guard;s||(this.attention=0);const o=s&&!e.intent&&e.speed<.095;this.palm.begin(o),o?this.elapsed+=t:(this.elapsed=0,e.speed>.91&&(this.side=e.movement.progress<.5?1:-1));const i=this.elapsed,n=this.side*Math.tanh(3.7*F(.618*i-.53+.46*k(.534*i)));this.support=pe(this.support,n,3.36,t),this.loose=pe(this.loose,q(.134,.705,i),o?5.51:14.2,t),s||(this.loose=0)}posture(e){if(!this.active)return;const{b:t,animTime:s}=e,o=this.loose,i=o*this.support,n=this.neck*this.attention,a=this.elevation*this.attention,c=k(s*2.14+.205*k(s*.76));t.hip.position.x+=.042*i,t.hip.position.y-=o*(.0105+.0016*c),t.hip.position.z+=.006*i,t.hip.rotation.y-=.066*i-.046*n,t.hip.rotation.z+=.061*i,t.body.rotation.x+=.13*a+o*(.019+.014*c),t.body.rotation.y+=.119*n+.105*i,t.body.rotation.z-=.091*i+.019*n,t.neck.rotation.x+=.31*a-.009*o*c,t.neck.rotation.y+=.323*n,t.neck.rotation.z+=.008*n+.021*i,t.head.rotation.x+=.56*a+o*(-.034+.009*k(s*1.59)),t.head.rotation.y+=.512*n-.039*i,t.head.rotation.z+=.019*n-.017*i,this.palm.torso(e)}arms(e){if(!this.active)return;if(this.loose<.001){this.palm.arm(e);return}const{b:t,animTime:s}=e,o=this.loose,i=this.support;for(const n of[-1,1]){const a=n===1?"R":"L",c=.5+.5*n*i,l=.031*k(s*1.59+n*.71)+.014*F(s*2.371-.56*n),f=t[`upper${a}`],h=t[`fore${a}`],d=t[`hand${a}`];f.rotation.x+=o*(.002-.077*c+.067*i*n+l),f.rotation.y+=o*n*(.093+c*.109),f.rotation.z-=o*n*(.019-.043*c)-o*.011*i,h.rotation.x+=o*(.031+.169*c-.019*F(s*1.62+n)),h.rotation.z-=o*n*(.012-.033*c),d.rotation.x+=o*(.022-.094*c),d.rotation.y+=o*n*(.071-.232*c),d.rotation.z+=o*n*(.043+.093*c)}this.palm.arm(e)}expression(e){if(!this.active)return;const t=e.mat.uniforms,s=t.uFocus.value,o=this.age,i=this.attention,n=E((this.eyes-this.neck)*.042,-.012,.012),a=E((this.eyesY-this.elevation)*.038,-.008,.008);s.x=B(s.x,n+.081*s.x,i*.865),s.y=B(s.y,a+.086*s.y,i*.865),t.uGrasp.value.x+=this.loose*(.084+.064*this.support+.023*k(1.314*o)),t.uGrasp.value.y+=this.loose*(.112-.073*this.support+.027*F(1.11*o)),this.palm.expression(e)}}const H1={walk:1.46,jog:3.64,sprint:6.75},fm=.896,Ef=3.84,In=6.99,ra=18.41,y1=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],dm=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],pm=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],um=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],Bf=x(1,0,0),_0=()=>new Fe,Uf=(r,e)=>_0().setFromAxisAngle(r,e),mm=new eo,I0=(r,e,t)=>_0().setFromEuler(mm.set(r,e,t,"YXZ")),$3=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),Gf=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],Cl=r=>Ef*it(Gf,r,6),gm=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],vm=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],bm=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],Dl=ce(.43,.019),Of=ce(.424,.019),Wf=Dl+Of-47e-5,ym=Uf(Bf,-Math.atan2(.019,.43)),xm=Uf(Bf,Math.atan2(.019,.424)),wm=new Ft,Rl=x(),zc=x(),Vl=x(),zs=x(),Sc=x(),To=x(),Mc=x(),N1=_0(),jc=_0(),qc=_0();function Q3(r,e,t){return zc.subVectors(e,t).normalize(),Vl.crossVectors(Rl,zc).normalize(),r.setFromRotationMatrix(wm.makeBasis(Rl,zc,Vl))}function I3(r){const e=1-2*(r.x*r.x+r.z*r.z),t=2*(r.y*r.z-r.w*r.x);return H(.102*e-.066*t,.103*e+.079*t,.101*e+.151*t,.094*e+.181*t,.091*e+.192*t)}class pn{constructor(e,t=gt(e)){this.s=e,this.d=t}s;d;goal=x();orient=_0();pole=x();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,o=e[`thigh${s}`],i=e[`shin${s}`],n=e[`foot${s}`];To.copy(o.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),zs.subVectors(this.goal,To);const a=E(zs.length(),.156,Wf);zs.normalize(),Sc.copy(this.pole).addScaledVector(zs,-this.pole.dot(zs)).normalize(),Rl.crossVectors(zs,Sc).normalize();const c=(a*a+Dl**2-Of**2)/(2*a),l=tt(H(0,Dl**2-c*c));Mc.copy(To).addScaledVector(zs,c).addScaledVector(Sc,l),Q3(N1,To,Mc).multiply(ym),Q3(jc,Mc,this.goal).multiply(xm),o.quaternion.slerp(qc.copy(e.hip.quaternion).invert().multiply(N1),t),i.quaternion.slerp(qc.copy(N1).invert().multiply(jc),t),n.quaternion.slerp(qc.copy(jc).invert().multiply(this.orient),t)}}const km=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],zm=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],Sm=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function Mm(r,e,t,s,o,i,n,a){const{d:c}=i,l=b0(1+e+(c>0?0:.5)),f=B(B(.614,.309,t),.206,s),h=E((l-f)/(1-f)),d=h>0,p=l/f,u=a*f,m=B(.432,.342,t)-.026*s,g=re=>B(B(it(km,h,re),it(zm,h,re),t),it(Sm,h,re),s),v=g(1);let b=d?m-1+v:m-p,y=d?g(3):B(B(.225,.076,t),-.052,s)*q(.29,0,p)-B(B(.85,.959,t),1.1,s)*q(B(.65,.43,t),1,p);const w=ee(1,$(r.dirX)),z=r.dirX,S=r.dirZ;i.stepWeight=pe(i.stepWeight,q(.038,.324,r.speed),7.2,o);const M=H(r.walk,i.stepWeight),j=.135+n*.101,T=.083-.032*t-.007*s+.038*w+.096*n,A=k(h*C)*(.027+w*.052),P=u*M,L=b*P;let R=c*B(j,T+A,M)+z*L,V=c*(.061+.134*n)*(1-M)-S*L;const O=g(2)*M,N=k(r.yaw),G=F(r.yaw),Y=!d&&M>.24&&!r.airborne;let D=-c*(.104+.14*n)-.47*z*(.72+.28*S)*M;const U=i.on&&Y,Q=r.pos.x+G*R-N*V,I=r.pos.z+N*R+G*V;if(U){const re=i.wx-Q,le=i.wz-I,me=ce(re,le),be=(1-q(.282,.512,me))*q(.122,.276,M)*q(1.07,.895,p);R+=(re*G+le*N)*be,V+=(le*G-re*N)*be,D+=E(Oe(i.lockAngle+r.yaw-i.lockYaw-D),-.893,.893)*be}const K=Y&&!i.on&&(r.drive<-.2?l>f*.36:l<f*.64);Y&&!U&&(i.wx=Q,i.wz=I,i.lockYaw=r.yaw,i.lockAngle=D),i.planted=K,i.on=Y,i.phase=l,y*=M*(1-w*.61);const Z=y>0?.064:-.182,X=.102*k(y)+Z*(1-F(y));R+=X*k(D),V+=X*F(D);const se=r.floor;let oe=0,ie=0;if(se){const re=r.pos.x+G*R-N*V,le=r.pos.z+N*R+G*V,me=r.yaw-D,ye=k(me),be=F(me),ge=se(re,le)-r.pos.y,ue=E(se(re+ye*.181,le-be*.181)-r.pos.y,-.24,.32),De=E(se(re-ye*.071,le+be*.071)-r.pos.y,-.24,.32),Le=E(H(ge,ue*.28+De*.72),-.235,.27);i.level=o===0?Le:pe(i.level,Le,d?20:48,o),oe=E(Math.atan2(ue-De,.252),-.41,.43),ie=E((se(re+be*.056,le+ye*.056)-se(re-be*.056,le-ye*.056))*7,-.29,.29)}const ae=1-.76*k(h*C),ne=.105*F(y)+Z*k(y)+O+i.level+.012*M*k(h*C);i.toe=y,i.goal.set(R,ne,V),i.orient.copy(I0(y+oe*ae,D,ie*ae)),i.pole.set(c*(.154+.25*n)+z*.65,-.02,-1).normalize()}const Y3=(r,e,t)=>B(B(1.548*E(.19+.81*r/H1.walk,.24,1),2.38,e),3.68,t),jm=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],qm=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],Tm=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],_3=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class Fm{repose=new hm;feet=[new pn("L"),new pn("R")];last=x(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[x(),x()];plantedRot=[_0(),_0()];brakingPos=x();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.repose.reset(),this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.pivotShift=this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,o){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=o,this.feet.forEach(i=>i.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Oe(this.endYaw-this.startYaw)*q(0,.192,e)}brace(e,t){const s=e.b.hip;let o=s.position.y;for(const i of this.feet){const n=To.set(i.d*.104,-.013,0).applyQuaternion(s.quaternion),a=i.goal.x-s.position.x-n.x,c=i.goal.z-s.position.z-n.z,l=i.goal.y+tt(H(.045,Wf**2-a*a-c*c))-n.y;(i.on||i.toe>-.57)&&(o=ee(o,l))}s.position.y=B(s.position.y,H(o,s.position.y-.162),t);for(const i of this.feet)i.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const o=k(e.yaw),i=F(e.yaw),n=e.pos.x-this.brakingPos.x,a=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],f=l.d,h=c===this.stopFirst,d=h?E(this.coasting/.161):E((this.coasting-.142)/.166),p=q(0,1,d),u=this.plantedPos[c],m=f*(.135+s*.101),g=f*(.061+.134*s),v=e.pos.x+i*m-o*g,b=e.pos.z+o*m+i*g,y=e.floor?E(e.floor(v,b)-e.pos.y,-.24,.246):0,w=ce(m-u.x,g-u.z),z=k(d*C)*E(w*.36,.026,.104);l.goal.set(B(u.x-n*i-a*o,m,p),B(u.y-e.pos.y+this.brakingPos.y,.105+y,p)+z,B(u.z+n*o-a*i,g,p)),l.orient.copy(this.plantedRot[c]).slerp(I0(0,-f*(.104+.14*s),0),p),l.on=d<.01,l.planted=!1,l.toe=0,d===1&&this.coasting-t<(h?.161:.308)&&w>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;shoulderPhase=0;incoming=0;pivotShift=0;beforeYaw=0;stepOrigin=[x(),x()];stepRot=[_0(),_0()];pivotGap=0;heelPivot=!1;hipStart=.945;pivotTime=0;pivotPoint=x();steer(e,t,s,o){let i=Oe(t-e.yaw);if($(i)>3.07){if($(this.yawRate)>.62)i*this.yawRate<0&&(i-=W*Math.sign(i));else if($(i)>3.122&&!s&&e.speed>.34&&!e.airborne&&e.mood==="idle"){e.b.footL.getWorldPosition(To),e.b.footR.getWorldPosition(zs);const p=zs.sub(To),u=p.z*F(e.yaw)-p.x*k(e.yaw);$(u)>.069&&u*i<0&&(i-=W*Math.sign(i))}}const n=$(i),a=s?17.7:e.airborne?10.6:14.8,c=s?24:e.airborne?12:17.9,l=s?72:53,f=E(i*c,-a,a),h=i*this.yawRate<=0?0:this.yawRate,d=f*o+(h-f)*(1-Math.exp(-l*o))/l;if(this.yawRate=$(d)>=n?0:pe(h,f,l,o),!e.airborne&&e.mood==="idle"&&n>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&i*this.windup<0)){const p=q(2.56,6.7,e.speed),u=q(.917,3.14,n);this.duration=B(.156+.071*u,.099+.08*u*u,p),this.hipStart=e.b.hip.position.y,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=i;for(let T=0;T<2;T++){const A=e.b["foot"+this.feet[T].s];A.getWorldPosition(this.stepOrigin[T]),A.getWorldQuaternion(this.stepRot[T])}const[m,g]=this.feet,v=m.phase>.64&&m.phase>=g.phase,b=!m.on&&!g.on;this.pivot=m.on!==g.on?m.on?0:1:b&&e.speed>1.64?v?0:1:$(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:i>0?0:1;const y=this.stepOrigin[this.pivot],w=this.stepRot[this.pivot],z=e.floor?.(y.x,y.z)??e.pos.y;this.pivotGap=E(y.y-I3(w)-z,0,.29);const S=k(e.yaw)*(y.x-e.pos.x)-F(e.yaw)*(y.z-e.pos.z);if(this.heelPivot=this.pivotGap<.067&&S>.13&&this.feet[this.pivot].toe>-.017,this.pivotTime=E(.011+this.pivotGap*.309,.012,.067),this.pivotPoint.copy(y),this.pivotGap>.012){const T=q(.012,.128,this.pivotGap),A=this.feet[this.pivot].d,P=q(0,1,A*i),L=E(.059*e.speed,.104,.292)*(1-.55*P),R=A*(.099+.054*P);this.pivotPoint.x=B(y.x,e.pos.x+L*k(e.yaw)+R*F(e.yaw),T),this.pivotPoint.z=B(y.z,e.pos.z-L*F(e.yaw)+R*k(e.yaw),T)}const M=this.pivot===0?.5:0;this.contactPhase=M+.5;const j=b0(this.cycle-M+1);this.startPhase=M+E(j>.5?j-1:j,-.04,.257),this.incoming=this.cycle,this.shoulderPhase=M+(j>.861?j-1:j)}return e.yaw+Math.sign(i)*ee(n,$(d))}pivotStep(e,t){const{yaw:s}=e,o=t.s==="L"?0:1,i=this.pivot===o,n=this.stepOrigin[o],a=Oe(s-this.beforeYaw),c=i?q(0,this.pivotTime,this.turnClock):0,l=B(n.x,this.pivotPoint.x,c)-e.pos.x,f=B(n.z,this.pivotPoint.z,c)-e.pos.z,h=l*F(s)+f*k(s),d=f*F(s)-l*k(s),p=this.turnClock/this.duration,u=E((this.pivotTime+.0334)/this.duration,.449,.711),m=i?H(q(u,1.22,p),q(.382,.659,ce(l,f))*q(u,.961,p)):q(0,1,p);if(m>=1)return;const g=k(C*m),v=N1.copy(I0(0,s,0)).multiply(this.stepRot[o]),b=E($(a)*.46,0,.54),y=i&&this.heelPivot,w=i?q(.16,.87,$(a))*b*(1-m)*(y?-.29:1):0,z=a-E(a,-.641,.641),S=y?.065:-.154,M=To.set(0,-.101,S).applyQuaternion(v);v.premultiply(I0(0,-z,0)).multiply(I0(-w,0,0)),M.sub(Vl.set(0,-.101,S).applyQuaternion(v)),M.add(zs.set(h,n.y-e.pos.y,d));const j=t.d*M.x;if(j<.039&&(M.x+=t.d*(.039-j)*q(.22,.91,$(a))*q(.01,.42,m)),!i){const T=E(this.windup-a,-C,C),A=1-q(.48,.982,p),P=E(.297+(this.duration-this.turnClock)*H(1.6,e.speed),.2,1.04),L=t.d*(.064+.041*(1-this.gait)),R=k(T)*P+L*F(T),V=L*k(T)-P*F(T);t.goal.x=B(t.goal.x,R,A),t.goal.z=B(t.goal.z,V,A),t.goal.y=B(t.goal.y,.126+.045*k(C*p),A),t.orient.slerp(I0(-.137,-.39*T-.105*t.d,0),A)}if(t.goal.lerp(M,1-m),i){const T=e.floor?E(e.floor(e.pos.x+l,e.pos.z+f)-e.pos.y,-.216,.224):0,A=I3(v)+T+.002+this.pivotGap*(1-c);t.goal.y=B(A,t.goal.y,m)}t.goal.y+=g*(i?.036:.084),t.goal.x+=g*.048*t.d,t.orient.slerp(v,1-m),t.toe=-w,t.planted=!1,t.on=i&&m===0&&c>=.999}separateSteps(e,t){const s=this.feet[this.pivot],o=this.feet[1-this.pivot],i=s.goal.x*s.d,n=o.d,a=.148+.026*k(C*e),c=E(a-i,.056,.345),l=n*o.goal.x,f=q(0,.238,e)*q(1,.834,e),h=H(0,c-l),d=s.d*E(i-.069,-.116,0)*f*.67;this.pivotShift+=E(d-this.pivotShift,-1.02*t,1.02*t),h>0&&(o.goal.x+=n*h*f,o.goal.y+=ee(.034,h*.14)*f);for(const p of this.feet){const u=H(0,.076-p.goal.x*p.d);p.pole.x=B(p.pole.x,p.d*(.216+ee(.625,2.06*u)),f),p.pole.normalize()}}sway(e,t,s,o){const{b:i,speed:n,animTime:a,turnSpeed:c}=e,l=e.walk,f=this.turnClock/H(.001,this.duration),h=f<1?b0(B(this.shoulderPhase,this.contactPhase,f)):this.cycle,d=this.gait,p=this.run,u=Y3(n,d,p),m=b0(h*2)*.5,g=F(h*W),v=k(h*W+.289),b=k(a*2.38),y=l*(1-o*.72),w=f,z=w<1.23,S=z?k(C*E(w/1.23)):0,M=E(this.windup/C,-1,1)*S,j=z?1:e.dirZ*(e.drive<-.2?-1:1),T=e.dirX,A=.962+.003*b-.069*s-.045*o,P=B(B(it(jm,m,1),it(qm,m,1),d),it(Tm,m,1),p),L=l*(.154-.043*d)*F(h*W+.211)*j-s*.123-.16*T*l,R=l*v*(.042-.026*d),V=l*k(h*W+.517)*(.043+.003*d),O=.22*this.kick+.019*s*l+.031*o*l;let N=B(A,P-.034*s-.021*o,l)-O;if(N-=this.flight*.141+.081*S,z){const K=B(this.hipStart,.898-.037*d-.025*p,q(0,.093,this.turnClock));N=B(K,N,q(.352,1.16,w))}i.hip.position.set(R+.007*k(a*1.2)*(1-l),N,-.039*this.lean),i.hip.rotation.set(-.019*l-.046*l*d,L,V);const G=j*(.028+.175*d+.13*p)*l,Y=F(W*2*h-.65),D=-.18*this.lateral*l,U=q(.031,.233,this.turnClock),Q=B(F(this.incoming*W-.336),F(h*W-.336),U),I=-j*(.215+.076*d+.038*p)*Q*y;i.body.rotation.set(-.031-.008*b-G-.117*this.lean-.16*this.flight+.018*Y*l,I+.129*s-.24*o+.081*T*l-.193*M,D-.8*V-.038*s-.026*g*l),i.neck.rotation.set(.19*G,.35*e.look-.29*(L+I)-.079*M,-.11*D),i.head.rotation.set(.59*G+.051*this.lean+e.tilt+.013*k(a*1.8)+.071*p*l,.65*e.look-.556*(L+I)+.025*F(a*.813)-.046*c-.115*M,-.407*D+.014*g*l),this.repose.posture(e);for(const K of this.feet)Mm(e,this.cycle,d,p,t,K,s,u),z&&!this.braking&&this.pivotStep(e,K),e.floor&&!this.braking&&K.planted&&l>.227&&n>.185&&this.footTick<=0&&(this.contacts.push(K.s),this.footTick=.14);z&&!this.braking?this.separateSteps(E(w),t):this.pivotShift=pe(this.pivotShift,0,31,t),i.hip.position.x+=this.pivotShift,this.stop(e,t,s),this.brace(e,1);for(const K of this.feet){const Z=K.s,X=K.d,se=b0(1+h+(X>0?0:.5)),oe=X>0,ie=b0(1+this.incoming+(X>0?0:.5)),ae=B(it(_3,ie,1),it(_3,se,1),U)*j,ne=B(k((ie-.056)*W),k((se-.056)*W),U),re=k(1.113*a+X*.67),le=-.186+.018*F(2.41*a+.61*X)+.017*re,me=.304+.027*k(a*2.32-.26*X)+.039*X+.021*re,ye=oe?s:o*.64,be=l*(1-.83*ye)*(1-o*.79),ge=.293+.072*ae+.062*ne+d*(.957+.144*ae+.069*ne)+.131*p,ue=-.13+.171*d+ae*(.3+.404*d+.161*p)+.093*p,De=B(me,ge,be),Le=.077*X+.016*l*ne+X*d*(-.106+.082*H(0,ae)-.086*p)*l,Se=X*(.239+.013*b+.039*l+.048*l*d-.044*l*ae),ze=i[`upper${Z}`],Me=i[`fore${Z}`],Ve=i[`hand${Z}`],ke=1-H(o,ye);ze.quaternion.slerp(I0(B(le,ue,be),Le,Se),ke),Me.quaternion.slerp(I0(De,X*B(-.095,.062,be),X*((.055+.034*p)*d*be-.039)),ke),Ve.quaternion.slerp(I0(-.044+.121*ne*l+.045*re*(1-l),X*B(-.197,.17,l),-X*B(.144,.06,l)),ke)}this.repose.arms(e)}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:o,fallSpeed:i}=e;if(this.previous!=="jump"){const[S,M]=this.feet;this.leadLeg=S.on!==M.on?S.on?1:-1:$(S.goal.y-M.goal.y)>.061?S.goal.y>M.goal.y?-1:1:e.walk>.31?S.goal.z>M.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const n=this.leadLeg,a=q(.08,4.6,e.speed),c=.129+.213*a,l=e.pos.x+k(e.yaw)*c,f=e.pos.z-F(e.yaw)*c,h=e.floor?.(l,f)??e.pos.y,d=H(0,e.pos.y-h),p=(i+tt(i*i+2*ra*d))/ra,u=E(1-p*ra/In);i<0&&(this.descent=E(H(this.descent,u),0,this.descent+t*6));const m=i>0?.5*(1-E(i/In)):.5+.5*this.descent,g=S=>it(y1,m,S),v=n*(.048+g(3)*.31),b=g(2)*(.67+.4*a),y=n*g(3)*(.83+.26*a),w=-.08*n*k(C*m)-.057*this.lateral,z=F(e.animTime*8);o.hip.position.set(.017*n*k(W*m),g(1),-.028*a),o.hip.rotation.set(-.066*k(C*m),v,w*.58),o.body.rotation.set(b,-y,w*.42),o.neck.rotation.set(-.21*b,.28*(y-v),-.24*w),o.head.rotation.set(-.49*b-.083*q(.42,.763,m)+.042*z,.61*(y-v),-.56*w);for(const S of this.feet){const{s:M,d:j}=S,T=n===j,A=T?dm:pm,P=oe=>it(A,m,oe),L=P(2)*(.56+.57*a),R=q(.793,1,m)*(1-a),V=B(L,T?.113:-.131,R),O=B(P(3),T?.066:-.247,R),N=B(P(1),T?.109:.159,R),G=k(C*m);S.goal.set(j*(P(4)+.043*(1-a)+.037*s)+.072*e.side*G,N,-V),S.orient.copy(I0(O,-j*(.192+.197*G),.109*j*G)),S.pole.set(j*(.213+.133*G),0,-1).normalize(),S.on=S.planted=!1,S.toe=O,S.solve(o,1);const Y=j===1?s:0,D=E(m-(T?.032:.014)),U=it(y1,D,4),Q=(T?-U*.857:U)-.131,I=T?.324+.226*G:it(y1,D,5),K=it(y1,D,6)+.089*n*j,Z=o[`upper${M}`],X=o[`fore${M}`],se=o[`hand${M}`];Z.rotation.set(B(Q,Q*.39-.059,Y),j*(.144+.179*G),j*B(K,.5+.33*G,Y),"YXZ"),X.rotation.set(B(I,.46+G*.29,Y),.11*j,-j*(.079+.16*G)),se.rotation.set(-.152+Q*.201,j*(.049+.247*G),-.198*j)}this.landingForce=E((1.7-i)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:o,sword:i}=e,n=this.evadeLead,a=y=>it(Gf,o,y),c=q(0,.206,o)*q(.951,.461,o),l=Oe(this.evadeYaw-this.evadeFacing),f=k(l),h=F(l),d=E(.81*f+n*.47,-1,1),p=a(2)+.04,u=$(h),m=q(-.12,-.71,h),g=y=>B(it(gm,o,y),it(vm,o,y),m),v=a(1);s.hip.position.set(a(5)*n,v-.029*Number(i),0),s.hip.rotation.set(-.072*c,.134*n*c-.43*f*c,d*.09*c),s.body.rotation.set(-.046+p*(.61+.39*h)+.083*c*m,a(3)*n-.26*f*c,a(4)*n-f*.68*c),s.neck.rotation.set(-p*.25*h,.04*n+.094*f*c,f*c*.24),s.head.rotation.set(-p*(.37+.15*h)-.086*c,-.48*n*a(3)-.209*f*c,-.42*a(4)*n+f*c*.21);const b=g(7);for(const y of this.feet){const{s:w,d:z}=y,S=z===n,M=S?1:4,j=g(M+2),T=g(M),A=-z*.16-f*.45*c;let P=z*b*(1-.6*$(f)*c)+f*T,L=-B(h,1,m)*T+.107*f*z*c;const R=S?q(.395,.476,o)*q(.783,.629,o):0;if(R>0){const K=B(.29,-.21,m),Z=z*B(.237,.209,m)*(1-.6*$(f)),X=Ef-Cl(o);P=B(P,Z+f*(K+X),R),L=B(L,-B(h,1,m)*K-h*X+.107*f*z,R)}const V=j*u,O=R*(.102*k(V)+(j<0?-.183:.064)*(1-F(V)));P+=O*k(A),L+=O*F(A);const N=F(e.yaw)*P-k(e.yaw)*L,G=k(e.yaw)*P+F(e.yaw)*L;let Y=0;e.floor&&(Y=E(e.floor(e.pos.x+N,e.pos.z+G)-e.pos.y,-.22,.241)),y.level=pe(y.level,Y,26,t),y.toe=j;const D=.105*F(V)+(j<0?-.181:.064)*k(V)+g(M+1);y.goal.set(P,D+y.level,L),y.orient.copy(I0(j*u,A,.02*z)),y.pole.set(z*.214+f*.57,0,-1),y.on=S&&o>=.476&&o<=.629;const U=S?4:1,Q=K=>it(bm,o,U+K),I=z>0&&i;s[`upper${w}`].rotation.set(I?-.285-.32*c:B(Q(0),.369+.437*Number(S),m*c),z*(S?-.245:.276)*c,z*(I?.42+.1*c:Q(1))),s[`fore${w}`].rotation.set(I?.594-.22*c:B(Q(2),.68+.5*+!S,m*c),z*.21*c,-z*.138*c),s[`hand${w}`].rotation.set(-.15*c,z*.22*c,.083*z)}this.brace(e,1)}cutOrigin=x();cutRange=0;cutIn=[x(),x()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const o=F(s),i=k(s);for(let n=0;n<2;n++){const a=this.feet[n];a.on=!1;const c=a.s==="L"?"footL":"footR",l=e.socket(c,x(0,0,-1)),f=e.socket(c);l.sub(f),this.cutAngle[n]=E(Oe(s-Math.atan2(l.x,-l.z)),-.84,.84),f.sub(e.pos),this.cutIn[n].set(E(o*f.x+i*f.z,-.33,.33),E(f.y,.08,.29),E(-i*f.x+o*f.z,-.41,.41)),this.cutIn[n].x*a.d<.04&&(this.cutIn[n].x=a.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*k(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*F(this.cutBearing);s+.01<ee(this.cutRange,t)&&(this.cutRange=H(0,s))}footwork(e,t,s){const{b:o,yaw:i,mood:n,phase:a}=e,c=k(i),l=F(i),f=n==="wheel"||n==="burst",h=n==="lunge"||n==="riposte",d=n==="heavy"||n==="finish",p=this.cutBearing,u=H(0,(e.pos.x-this.cutOrigin.x)*k(p)-(e.pos.z-this.cutOrigin.z)*F(p)),m=e.charge>0,g=m?0:this.cutRange,v=g,b=m?0:ee(g,u),y=q(.17,1.34,v),w=h?q(.8,1.89,v):0,z=d?.478:f?.51:h?.454:.359,S=q(.078,z,a)*q(.93,z+.071,a),M=q(.626,.976,a),j=q(.013,.244,a),T=f?W*q(.17,.79,a):0,A=.052*k(C*j)+.03*S+.063*y*S;o.hip.position.y-=A,o.hip.position.x+=(-.063*S+.026*j)*(1-M),o.hip.position.z+=.076*k(C*j)-.069*S,o.hip.rotation.z+=.059*S;for(let P=0;P<2;P++){const L=this.feet[P],R=L.d,V=R<0,O=V?d?.232:.022:B(z-.018-.048*y,.164,w),N=V?z:B(d?.802:.734,.682,y),G=m?0:E((a-O)/(N-O)),Y=k(C*G),D=q(0,1,G),U=this.cutIn[P],Q=R*B(.135,.236,s),I=R*B(.061,.195,s),K=R*(.224+.098*y),Z=R*(.248+.041*y),X=V?q(d?.805:f?.802:.734,.985,a):0,se=k(C*X);let oe=B(U.x,(V?Z:Q)+Y*R*.042,D),ie=B(U.z,(V?K:I)-v,D)+b,ae=(V?.067+.063*y:.041+.033*y)*Y,ne=(V?-.158:-.565)*Y;const re=this.cutAngle[P];let le=re+Oe((V?.126:-.244)-re)*D;if(!V&&!m){const Me=d?.268:.079;ne-=q(Me,Me+.127,a)*q(Me+.413,Me+.15,a)*(.26+.311*y)}if(w>0){const Me=q(.147,.277,a)*q(V?z:.562,V?.321:.409,a);ie=B(ie,V?-.495:.514,Me*w),ae+=(V?.035:.136)*Me*w,ne-=Me*w*(V?.061:.394)}if(f){const Me=q(.12,.298,a)*q(.803,.632,a),Ve=T+R*.29;oe=B(oe,R*.248*F(Ve),Me),ie=B(ie,-R*.26*k(Ve),Me),le+=T,ae=V?.109*Y:.095*k(C*q(.429,.798,a))}oe=B(oe,Q,X),ie=B(E(ie,-.605,.609),I,X),le=B(le,-R*.244+(f?W:0),X),ae+=(.035+.022*y)*se,ne-=.236*se;const me=m?0:Oe(i-p),ye=oe,be=ie;oe=ye*F(me)+be*k(me),ie=be*F(me)-ye*k(me),le+=me;const ge=!f&&(m||a<=O||a>=N&&(X<=0||X>=1));if(ge&&L.on){const Me=L.wx-e.pos.x,Ve=L.wz-e.pos.z,ke=l*Me+c*Ve,je=l*Ve-c*Me;ce(ke-oe,je-ie)<.265&&(oe=ke,ie=je,le=i-L.lockYaw)}else ge&&(L.wx=e.pos.x+l*oe-c*ie,L.wz=e.pos.z+c*oe+l*ie,L.lockYaw=i-le,L.lockAngle=0);const ue=.102*k(ne)-.18*(1-F(ne));oe+=ue*k(le),ie+=ue*F(le);const De=e.floor,Le=c,Se=l,ze=De?E(De(e.pos.x+Se*oe-Le*ie,e.pos.z+Le*oe+Se*ie)-e.pos.y,-.235,.241):0;L.level=pe(L.level,ze,48,t),L.goal.set(oe,.105*F(ne)-.18*k(ne)+ae+L.level+(1-j)*H(0,U.y-.105),ie),L.orient.copy(I0(ne,le,0)),L.pole.set(-k(le)+.059*R,0,-F(le)).normalize(),L.on=ge,L.planted=!1,L.toe=ne,V&&this.previousTime<N&&a>=N&&this.footTick<=0&&v>.158&&(this.contacts.push(L.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:o,pos:i,floor:n}=t,a=e.s,c=s[`thigh${a}`],l=s[`shin${a}`],f=s[`foot${a}`],h=s.hip.quaternion.clone(),d=c.position.clone().applyQuaternion(h).add(s.hip.position);h.multiply(c.quaternion);const p=l.position.clone().applyQuaternion(h).add(d);h.multiply(l.quaternion);const u=f.position.clone().applyQuaternion(h).add(p);h.multiply(f.quaternion);const m=k(o),g=F(o);let v=-1;const b=(w,z)=>{const S=x(0,z,w).applyQuaternion(h).add(u),M=n?E(n(i.x+g*S.x-m*S.z,i.z+m*S.x+g*S.z)-i.y,-.26,.26):0;v=H(v,M-S.y)};if(b(.064,-.102),b(-.071,-.103),b(-.181,-.094),v<=3e-4)return;e.goal.copy(u),e.goal.y+=v+.001,e.orient.copy(h),e.pole.subVectors(p,d).normalize();const y=u.clone().sub(d).normalize();$(e.pole.dot(y))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:o}=e,i=e.walk,n=e.mood==="dodge",a=n?q(0,.24,e.phase)*q(.9,.455,e.phase):i*(.23+.64*this.gait+.23*this.run),c=F(s*3.93)+.47*k(s*5.19),l=E(o,-4,4);t.strap.rotation.set(.019+.483*H(0,F(W*this.cycle+.29)*i)+.021*k(s*4.12)+.58*Number(n)*a,.056*l+.061*c,-.039+.115*i*k(this.cycle*W)),t.knot.rotation.set(-.082-.73*a+.061*c+.137*i*k(this.cycle*W*2),.139*k(2.91*s)-.071*l,.077*k(s*2.07)+.13*i*k(this.cycle*W)),t.knotEnd.rotation.set(.27*F(s*4.01+.91)*(.47+.82*a)+.13*i*F(this.cycle*W*2),l*.137,.116*k(2.19*s+.63))}apply(e,t,s,o){this.repose.begin(e,t);const{b:i,speed:n,airborne:a,mood:c,phase:l}=e,f=ce(e.pos.x-this.last.x,e.pos.z-this.last.z),h=f>1.12?0:f;if((f>1.12||t===0)&&this.feet.forEach(z=>z.reset()),e.floor&&n>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>n&&f<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let z=0;z<2;z++)this.plantedPos[z].copy(this.feet[z].goal),this.plantedRot[z].copy(this.feet[z].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||a||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=H(0,this.footTick-t);const d=c==="idle",p=c==="dodge",u=d&&!a;this.turnClock=u&&!this.braking?this.turnClock+t:1,!u&&!a&&(this.yawRate=0);const m=q(1.57,3.25,n),g=q(3.72,6.64,n);this.gait=pe(this.gait,m,24,t),this.run=pe(this.run,g,15,t),this.lateral=pe(this.lateral,E(e.turnSpeed*n*.054,-1,1),11,t),this.lean=pe(this.lean,E((n-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-n>.8&&u&&(this.kick=ee(.23,this.kick+.043)),this.lastSpeed=n,this.kick*=Math.exp(-t*15);const v=this.previous==="jump"&&!a;if(a||(v?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*it(um,this.landingTime,1)),a)this.jump(e,t,s),this.ribbons(e),i.knot.rotation.x+=.27*E(e.fallSpeed/In,-1,1),i.knotEnd.rotation.x+=.31*E(e.fallSpeed/In,-1,1);else if(u){this.previous!=="idle"&&this.feet.forEach(j=>j.on=!1);const z=Y3(n,this.gait,this.run),S=e.drive<-.2?-1:1,M=h>0||e.floor?h:t*n;if(this.turnClock<.24&&(this.incoming=b0(this.incoming+M/z)),v)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const j=this.turnClock/this.duration;this.cycle=b0(1+B(this.startPhase,this.contactPhase,j)),e.dirX*=Math.exp(-t*16),e.dirZ=pe(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=b0(this.contactPhase):this.cycle=b0(this.cycle+S*M/z+1);n<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,o),this.ribbons(e)}else if(p)this.evade(e,t),this.ribbons(e);else if($3.has(c)&&!a){if(e.charge>0&&e.speed>.04){const z=[i.upperL,i.upperR,i.foreL,i.foreR,i.handL,i.handR,i.body,i.head,i.neck],S=z.map(M=>M.quaternion.clone());this.cycle=b0(this.cycle+(e.drive<-.2?-1:1)*h/1.548+1),this.sway(e,t,s,o),z.forEach((M,j)=>M.quaternion.copy(S[j]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const z of this.feet)z.on=!1;const b=a?"jump":c;if(this.previous!==b||p&&this.previousTime>l){for(const z of this.store)z.start.copy(z.pos),z.rotation.copy(z.q);this.blend=p?.079:this.previous==="dodge"?u?.202:.143:b==="jump"?.112:v?.106:u?.147:.089,this.transition=this.blend}if(this.previous=b,this.previousTime=l,this.store.length===0){const z=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=z.map(S=>({bone:i[S],pos:x(),q:_0(),start:x(),rotation:_0()})),this.blend=0}this.blend=H(0,this.blend-t);const y=this.blend>0&&t>0?q(0,this.transition,this.blend):0;for(const{bone:z,start:S,rotation:M}of this.store)y>0&&(z.position.lerp(S,y),z.quaternion.slerp(M,y));const w=!a&&b!=="rest"&&b!=="death";if(w&&y>0&&($3.has(b)||u))for(const z of this.feet)z.on&&z.solve(i,1);if(w&&(y>0||!u||this.braking||this.turnClock<1.24*this.duration))for(const z of this.feet)this.clearGround(z,e);for(const{bone:z,q:S,pos:M}of this.store)M.copy(z.position),S.copy(z.quaternion)}}const Tc=new Map;function Am(r){if(!Tc.has(r)){const e=A7(r);L7(e),Tc.set(r,e.finish())}return Tc.get(r)}const Fc=new Fe,Dn=new Fe,Yn=x(0,-1,0),x1=(r,e)=>{const t=new Fe().setFromUnitVectors(Yn,e.normalize());return r.quaternion.copy(t),t},Io=x(),Pm=r=>Math.acos(E(r,-1,1));class Da{constructor(e,t,s,o){this.r=e,this.role=s,this.name=o;const{model:i,bones:n,mat:a}=fp(e,t,Am(s),Q6(s),o);this.model=i,this.b=n,this.mat=a,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?1.03:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;i.scale.set(c*(s==="smith"?1.12:s==="vendor"||s==="elder"?.92:s==="stranger"?1.063:1),c,c),s==="hero"&&(this.drape=new v7),(t===e.root||!(t instanceof Zn))&&N7(e,i,s,s==="hero"?l=>this.kit?.level(l):void 0),this.animTime=s==="hero"?0:o.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new Fm;carry=new W7;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;kit;drape;parentRot=new Fe;previewPose(e){this.pos.setScalar(0),this.yaw=this.oldYaw=C,this.drive=this.dirZ=1,this.dirX=this.side=0,this.animTime=this.turnSpeed=this.step=this.look=this.tilt=this.combat=0,this.stance=e?1:0,this.armed=e,this.pose(0)}equipment(e,t="old"){const s=this.mat.uniforms;this.role==="hero"&&(this.kit??=new am).set(this,e),s.uRiver.value=t==="river"?1:0,s.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),s.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=E(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:o}=this.b;this.sword=e,e?(o.add(t),t.position.copy(n0)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=x()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=x()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:o}=this;if(this.sword){const i=this.parentRot.identity();for(const a of[o.root,o.hip,o.body,o.upperR,o.foreR,o.handR])i.multiply(a.quaternion);const n=Io.set(k(e)*F(t),k(t),-F(e)*F(t));Fc.setFromUnitVectors(Yn,n),Dn.setFromAxisAngle(Yn,s),o.weapon.quaternion.copy(i.invert()).multiply(Fc).multiply(Dn)}o.tassel.rotation.set(.056*F(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*k(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=k(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-C*.5),e.tassel.rotation.set(0,.04*k(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const i of l0){const n=gt(i),a=x1(e[`thigh${i}`],x(.348*n,-.041,-.247)),c=x1(e[`shin${i}`],x(-.405*n,-.019,n>0?-.151:-.018).applyQuaternion(a.clone().invert()));e[`foot${i}`].quaternion.copy(a.multiply(c).invert()).multiply(new Fe().setFromEuler(new eo(-.069,1.415*n,.938*n,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const f=x1(e[`upper${i}`],x(n*.056,-.277,-.105)),h=x1(e[`fore${i}`],x(-.166*n,.004+n*.015,-.198+n*.004).applyQuaternion(f.clone().invert()));e[`hand${i}`].quaternion.copy(f.multiply(h).invert()).multiply(new Fe().setFromEuler(new eo(.06,-n*.219,-n*(n>0?1.468:1.51),"YXZ")))}const o=this.mat.uniforms;o.uBlink.value=.995,o.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:o,mood:i}=this,n=this.phase,a=this.role==="hero",c=this.role==="bandit"||this.role==="stranger",l=i==="light"||i==="reverse"||i==="finish"||i==="heavy"||i==="lunge"||i==="wheel"||i==="burst"||i==="riposte",f=i!=="rest"&&(this.armed||l||c);this.grip(a?this.carry.advance(e,f,l,this.guard>0||i==="dodge",i==="rest"||i==="death"):f),a&&(o.weapon.scale.y=1,this.sword&&o.weapon.position.copy(n0));const h=this.speed,d=H(a?.431*q(.014,.452,h):0,q(.08,1.66,h));this.walk=pe(this.walk,d,13,e);const p=q(2,6.2,h),u=this.walk;this.air=pe(this.air,this.airborne?1:0,15,e),this.turnSpeed=pe(this.turnSpeed,E(Oe(this.yaw-this.oldYaw)/H(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const m=this.drive<-.2?-1:1;h>.04&&(this.dirZ=pe(this.dirZ,this.drive*m,12,e),this.dirX=pe(this.dirX,this.side*m,12,e));const g=B(.61,1.28,p),v=E(h/(2*g),.19,2.66);this.step+=v*e*m;const b=W*this.step,y=F(b),w=k(b),z=k(s*2.31);this.stance=pe(this.stance,this.sword?1:0,12,e),this.combat=pe(this.combat,this.guard,a&&this.guard>this.combat?26:18,e);const S=this.stance,M=this.combat,j=i==="impact"?k(n*C):0,T=i==="break"?q(0,.19,n)*q(1,.72,n):0,A=i==="death"?q(0,.77,n):0,P=i==="rest"?q(0,.43,n):0,L=i==="bow"?k(C*n)**1.8:0,R=(1-this.air)*(1-P),V=u*R*(1-A),O=k(C*n),N=a?.01:k(s*.414)*.025,G=u*(.58+.45*p),Y=.048*S+.071*M+.02*j+.19*T;let D=-.038-p*V*.235-.031*V-.011*z+j*.6-.48*T-.56*L,U=-.17*V*y+.15*S-.28*M,Q=.025*y*V-.043*S,I=.969+.004*z-.042*V+.021*p*V+(.019+.017*p)*k(b*2-.63)*V-Y,K=.103*y*V-.115*S,Z=0,X=0,se=1.03,oe=-1.14,ie=.31,ae=1.21,ne=-.37,re=0;const le=i==="work"?X4(n)*this.workWeight:0,me=i==="heal"?q(0,.33,n)*q(1,.68,n):0;if(l){const ke=i==="wheel"||i==="burst",je=i==="lunge"||i==="riposte",Xe=i==="heavy"||i==="finish",Ot=i==="reverse"?-1:1,so=ke?.79:je?.53:Xe?.69:.61,He=Z=q(ke?.17:je?.29:Xe?.358:i==="reverse"?.166:.135,so,n),Ls=q(0,je?.212:.17,n),oo=q(1,so+.034,n);X=Ls*oo;const M0=k(C*He);D-=X*(.11+.21*M0),U+=X*(je?-.46+.83*He:Xe?-.262+.491*He:Ot*(-.73+1.39*He)),K+=X*(je?-.27+.58*He:Xe?-.155+.316*He:Ot*(-.38+.64*He)),I-=X*(.043+M0*.079),Q+=X*(je?.104:Xe?.14:Ot*(-.16+.29*He)),ke&&(K+=He*W),Xe?(se=B(.54,-.23,He),oe=B(1.12,-.97,He),ae=B(.18,-.164,He),ne=B(2.017,-.617,He),ie=B(1.3,.13,He),re=.39):je?(se=B(.89,-.116,He),oe=B(-.399,-.11,He),ae=B(.029,-.088,He),ne=B(.05,0,He),ie=B(1.68,.093,He)):(se=Ot*B(1.04,-.71,He)+.03,oe=(Ot===1?.32:-.31)*(1-He*1.97)-.22,ae=Ot*B(2.11,-1.82,He)+(ke?-He*W:0),ne=Ot*(.64-1.12*He)-.1,re=Ot*C*.43,ie=.32+.56*(1-M0)),ke&&He>.5&&(ae+=W)}i==="spell"&&(D+=.19*k(n*W),U-=.39*O,I-=.11*O),i==="work"&&(D-=.123*this.workWeight+le*.311,U+=.281*le-.112*this.workWeight,I-=.029*le,K+=.06*le,Q-=.088*le),this.role==="elder"&&(D-=.162),o.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,o.hip.position.set(.028*V*w+.006*k(1.2*s),B(B(I,.292,P),.175,A),0),o.hip.rotation.set(A*1.44,K,.039*V*w-A*.13),o.body.rotation.set(D+A*.196-.132*P,U,.005*z+Q+.006*this.turnSpeed*u),o.neck.rotation.set(-.19*D-.039*T,.33*this.look-.27*U,0),o.head.rotation.set(-.66*D+(a?-.025:.015)+.027*k(s*1.9)-.24*T-.269*P+this.tilt,.67*this.look-.5*U+.052*F(s*.93)+N,-Q*.46),i==="work"&&(o.head.rotation.x-=.263*this.workWeight-.03*le),o.knot.rotation.set(-.088-.5*G+.052*k(s*3)+.091*y*V,.22*k(s*2.1)-this.turnSpeed*.07,.091*k(s*2.43)+.09*w*V),o.knotEnd.rotation.set(.21*F(s*3.8+.34)*(.41+G),this.turnSpeed*.13,.14*k(s*2));const ye=q(-5,3,this.fallSpeed),be=E(.67*u+.19*p+.39*this.air);for(const ke of l0){const je=gt(ke),Xe=je>0,Ot=o["thigh"+ke],so=o["shin"+ke],He=o["foot"+ke],Ls=o["upper"+ke],oo=o["fore"+ke],M0=o["hand"+ke],j0=o["robe"+ke],io=o["robeEnd"+ke],de=(this.step+(Xe?0:.5)+1e3)%1,ds=Xe?0:1,no=.501-.103*p,Si=E((de-no)/(1-no)),J0=((de<no?de/no:1-q(0,1,Si))-.5)*g*(1-p*.21),Bo=k(Si*C),wt=Bo*(.127+p*.234)*V;let Pt=B(je*(.076+.145*S+.04*M),J0*this.dirZ,V),Lt=je*(.046+S*.096)*(1-.62*V)+J0*this.dirX*V*.75;if(X>0&&(Pt+=je*X*.093,Lt+=je*X*.038),this.floor&&R>.9&&!A){const p0=k(this.yaw),Ea=F(this.yaw),Uo=Lt+je*.103,gd=this.floor(this.pos.x+Ea*Uo-p0*Pt,this.pos.z+p0*Uo+Ea*Pt);this.stepLift[ds]=pe(this.stepLift[ds],E(gd-this.pos.y,-.168,.211),17,e)}const Cs=H(.185,I-.118-wt-this.stepLift[ds]),Ds=ee(.8538,ce(Cs,Lt,Pt)),Ra=Pm((Ds*Ds-.43**2-.424**2)/(2*.43*.424));let q0=Ne(-Pt,Cs)+Ra*.496,ao=-Ra,yn=Ne(Lt,Cs);q0=B(q0,Xe?-.13+.57*ye:.97+.18*ye,this.air),ao=B(ao,Xe?-.42-.98*ye:-1.12,this.air),q0=B(q0,1.32,P),ao=B(ao,-2.22,P),yn=B(yn,je*.84,P),q0=B(q0,.052,A),ao=B(ao,-.23,A),Ot.rotation.set(q0,-.36*K*(i==="wheel"||i==="burst"?0:1)-.058*je,yn,"ZXY"),so.rotation.set(ao,0,-je*P*.26),He.rotation.set(-(q0+ao)*(.987-.22*Bo)-Bo*.53+this.air*.362,0,-yn*.89),a||(j0.rotation.set(.42*q0-be*.33-.07+.053*z,-.093*je-.09*y*je*u,je*(.048+u*.093)+.26*yn),io.rotation.set(-.57*be+.115*k(s*3.8+je)+.14*w*je*u-.075,.069*je+this.turnSpeed*.05,-.041*je+.059*k(s*2.6+je)));const Va=-y*je;let ht=-.155+.043*F(s*2.34)+Va*V*(.41+p*.39)-.27*p*V,T0=.052*je+.162*Va*V,d0=je*(.222+.087*u+.084*S+.016*z),kt=.26+.047*z+.91*p*V+.24*V;if(Xe&&this.sword){ht=B(ht,-.284+.24*Va*V,.81),kt=B(kt,.61+.137*Va*V,.86),d0=.433+.103*V;const p0=M*(1-X);ht=B(ht,.814,p0),T0=B(T0,.13,p0),d0=B(d0,.116,p0),kt=B(kt,1.18,p0),X>0&&(ht=B(ht,oe+C/2-ie*.513-D,X),T0=B(T0,-se-U-K*(i==="wheel"||i==="burst"?0:.814),X),d0=B(d0,.019,X),kt=B(kt,ie,X))}if(!Xe){if(a&&l){const p0=i==="lunge"||i==="riposte",Ea=i==="reverse"?1-Z:Z,Uo=q(0,.524,Ea);ht=B(ht,B(.693,p0?-1.03:-.734,Uo),X),T0=B(T0,B(-.49,.028,Uo),X),d0=B(d0,B(-.144,-.615,Uo),X),kt=B(kt,B(1.047,.337,Uo),X)}else ht-=X*.96,kt+=X*.59,d0-=X*.33;if(ht=B(ht,.75,M),T0=B(T0,-.36,M),kt=B(kt,1.25,M),i==="spell"||i==="point"){const p0=i==="point"?n:O;ht=B(ht,1.31,p0),kt=B(kt,.28,p0),d0=B(d0,-.058,p0),T0=B(T0,-.15,p0)}ht=B(ht,.53,me),kt=B(kt,1.967,me),T0=B(T0,-.556,me)}i==="work"&&Xe&&(ht=-.21,kt=.354,d0=.37),i==="reach"&&(ht=B(ht,.882,O),kt=B(kt,.68,O)),ht=B(ht,-.73+je*.39,this.air),d0+=je*.66*this.air,ht+=.38*P,kt+=.97*P,d0+=je*.67*A+je*.35*j,Ls.rotation.set(ht,T0,d0,"YXZ"),oo.rotation.set(kt,0,-je*.051),M0.rotation.set(.056*z-.16*M,0,-.073*je)}o.back.rotation.set(-.09-.53*be-.057*F(s*2.4)+.069*y*V,.12*k(s*1.4)+this.turnSpeed*.066,-.14+.076*k(s*1.76)),o.backEnd.rotation.set(.13*k(s*3.7+1.7)+.14*u*w-.19*be,this.turnSpeed*.053,.13*F(s*1.88+1.1)),o.strap.rotation.set(-.069+u*.171*y,.09*z,-.044+.036*w*u),a&&(o.strap.rotation.set(.13+.59*H(0,y*u)+.069*k(s*4.2),.07*z,-.082+.091*w*u),o.body.position.y=.147,o.scabbard.position.set(.166,.385,.144),o.scabbard.scale.set(.837,.767,.86),o.scabbard.rotation.set(-.031-.017*w*V,0,-.477+.012*k(s*1.95),"YXZ"));const ge=a&&l?E7(i):void 0;ge&&(ae=it(ge,n,1),ne=it(ge,n,2),B7(this,ge,q(0,.107,n)*q(1,.897,n))),a&&this.movement.apply(this,e,S,M);const ue=i==="dodge"?q(0,.17,n)*q(.923,.476,n):0,De=B(1.36+.13*y*V+ue*1.18,-.83,M),Le=B(-.49+.12*k(s*1.53)*V+ue*.62,.69,M),Se=ge?1:X;this.poseWeapon(B(De,ae,Se),B(Le,ne,Se),B(.35,re,X)),a&&(this.carry.apply(this,e),this.carry.follow(this,e),(i==="heavy"||i==="finish")&&this.carry.overhead(this,Z,X),this.carry.align(this,e),this.carry.tassel(this,e));const ze=this.mat.uniforms,Me=(s+1.3)%18.956,Ve=ke=>q(ke,ke+.062,Me)*q(ke+.183,ke+.087,Me);if(ze.uSpeak.value=0,ze.uFace.value.set(.16*L,0,-.24*le-.26*j,.28*le),ze.uBlink.value=H(A,Ve(.007),Ve(4.731),Ve(7.527),Ve(7.801)*.87,Ve(13.041),Ve(16.5)),a){const ke=E(.44*X+.37*X*k(C*Z)+.55*M+.19*p*V+.49*ue+j);ze.uMuscle.value.set(ke,1-o.foreR.quaternion.w**6,1-o.foreL.quaternion.w**6);const je=k(4.3*s)*.0019+.0013*k(7*s);ze.uWisps.value.set(je-.0018*this.turnSpeed,7e-4*z+.003*V*(1-.7*w),.0013+.0035*V+.0084*V*p+.012*ue+.0011*k(3*s));const Xe=(.0034+.0034*k(s*.91))*Math.tanh(9*k(s*1.04)+1.53*k(s*3.2));ze.uFocus.value.set(E(.012*this.look+.002*this.turnSpeed+Xe*(1-S),-.013,.013),E(.0011*k(s*3.07)+.0028*k(s*.61)+.011*this.tilt,-.009,.009)),ze.uBlink.value=H(ze.uBlink.value,.177*ke+.67*j),ze.uFace.value.set(-.31*ke,.133*p*V,-.44*ke-.134*M+.044*z,.22*M-.256*X-.319*j),ze.uSpeak.value=.26*X*k(C*Z)+.201*j+.099*V*p*z*z}if(ze.uGrasp.value.set(this.sword?1:.085+u*.51+ue*.52,i==="heal"?me*.8:i==="heavy"||i==="finish"?.12+.88*X:.04+u*.56+M*.28+ue*.57),ze.uSeal.value=0,ze.uPresent.value.set(0,0),ze.uSteel.value=this.steel,ze.uStrike.value=E(this.hit),ze.uFade.value=E(this.opacity),a){const ke=(1-u)*(1-M)*(1-X)*(1-ue);ze.uGrasp.value.x=B(ze.uGrasp.value.x,1,q(.22,.332,this.carry.progress)),this.sword||(ze.uGrasp.value.x+=(.126+.021*k(2.39*s-.29))*ke),ze.uGrasp.value.y+=(.124+.017*k(2.27*s+.66))*ke,this.movement.repose.expression(this)}i==="work"&&K4(this),a&&P>.96&&this.seated(),this.finishPose(e,t,!0)}finishPose(e,t=!1,s=!1){!t&&this.drape&&(this.drape.solve(this,e),s&&this.drape.clearHands(this,e));const o=this.b;if(this.role==="guide"){const i=this.animTime,n=Fc.copy(o.neck.quaternion).multiply(o.head.quaternion),a=E(this.turnSpeed,-3,3);o.knot.rotation.set(-.032-.025*k(2.01*i)-.193*this.walk,.034*k(1.77*i)-a*.031,.022*k(i*2.29)+a*.019),o.knot.quaternion.premultiply(n.invert().slerp(Dn.identity(),.16)),o.knotEnd.rotation.set(.077+.043*k(i*2.31-.78),.068*k(1.81*i)-.034*a,.044*k(2.1*i-.671)+.023*a)}this.kit?.move(this,e),this.fitSleeves()}fitSleeves(){const e=this.b;for(const t of l0){const s=e[`upper${t}`],o=e[`cap${t}`];Io.copy(e[`fore${t}`].position).normalize().applyQuaternion(s.quaternion),Io.x+=gt(t)*.122*q(.73,.967,Io.y),e[`sleeve${t}`].quaternion.setFromUnitVectors(Yn,Io.normalize()),Io.y-=.35,Dn.setFromUnitVectors(Yn,Io.normalize()),o.quaternion.identity().slerp(Dn,.45)}}}class Hf{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=x();focus=x();away=x();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;orbit=0;get heading(){return this.yaw+this.orbit}right=x();lastOrigin=x();lastAxis=x();originSpeed=x();turnSpeed=x();scratch=x();probe=x();bearing=x();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0,this.orbit=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,o=t?0:e.lookY*this.sensitivity;this.yaw=Oe(this.yaw+s*.00257),this.pitch=E(this.pitch-o*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=E(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=ee(1,this.shake+e)}clearance(e,t){const{collision:s,focus:o,away:i,dist:n,probe:a,bearing:c,originSpeed:l,turnSpeed:f,scratch:h}=this,d=s.cameraDistance(o,i,n),p=e||this.photo||t>.18||t<=0||this.lastOrigin.distanceToSquared(o)>3.24;if(p)l.set(0,0,0),f.set(0,0,0);else{const v=1-Math.exp(-t*31);l.lerp(h.subVectors(o,this.lastOrigin).multiplyScalar(1/t),v).clampLength(0,9.5),f.lerp(h.subVectors(i,this.lastAxis).multiplyScalar(1/t),v).clampLength(0,4)}if(this.lastOrigin.copy(o),this.lastAxis.copy(i),p)return e?d:ee(d,pe(this.actual,d,10,t));let u=d;const m=h.copy(l).addScaledVector(f,n).length();if(m>.059){const v=ee(.286,1.46/m);for(let b=1;b<=3;b++){const y=v*b/3;a.copy(o).addScaledVector(l,y),c.copy(i).addScaledVector(f,y).normalize();const w=s.cameraDistance(a,c,n);if(w<u){const z=(b===1?.993:b===2?.793:.317)*q(.041,.43,m);u=ee(u,B(n,w,z))}}}const g=E(this.r.cam.aspect*.132,.154,.326);for(const v of[-1,1]){c.copy(i).addScaledVector(this.right,v*g/H(.6,n)).normalize();const b=s.cameraDistance(o,c,n);b<u&&(u=ee(u,B(n,b,.821)))}return ee(d,pe(this.actual,u,u<this.actual?17.6:9.42,t))}frame(e,t){const s=this.player.pos,o=this.player,i=this.r.cam,n=this.pending;this.pending=!1;const a=o.armed||!!t,c=o.speed,l=E((1.3-i.aspect)/.71),f=this.time+=e,h=q(3.1,6.2,c);let d=this.range+(this.photo?0:(a?.89:0)+h*.53+l*.74),p=this.shift*(this.photo?1:a?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const T=t.x-s.x,A=t.z-s.z,P=ce(T,A),L=1-q(2.15,7.3,P);this.yaw=Xs(this.yaw,Ne(T,-A),10,e),this.orbit=pe(this.orbit,-(.17+.462*L)*(1-.73*l),7.65,e),this.pitch=pe(this.pitch,E(Ne(t.y-s.y-1.7,P+d),-.53,.212),7.4,e),d+=.18-.394*L,p=(.606+.095*L)*(1-.61*l)}else this.orbit&&(this.yaw=Oe(this.heading),this.orbit=0);this.offset=n?p:pe(this.offset,p,5.7,e),this.dist=n?d:pe(this.dist,d,7.4,e);const u=k(this.heading),m=F(this.heading),g=k(this.pitch),v=F(this.pitch);this.right.set(m,0,u),this.away.set(-u*v,-g,m*v);const b=(o.mood==="rest"?.82:o.mood==="death"?.63:1.327)+this.lift-1.327,y=s.y+b+(o.airborne?-.09:0)+.009*o.walk*k(o.step*W*2);(n||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,y,s.z),this.pivot.x=pe(this.pivot.x,s.x,19,e),this.pivot.z=pe(this.pivot.z,s.z,19,e),this.pivot.y=pe(this.pivot.y,y,o.airborne?13:11,e);const w=this.offset<0?this.right.clone().negate():this.right,z=this.collision.cameraDistance(this.pivot,w,$(this.offset));this.focus.copy(this.pivot).addScaledVector(w,z),this.actual=this.clearance(n,e);const S=q(.39,1.81,this.actual);S<1&&(this.focus.lerp(this.pivot,1-S),this.actual=ee(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),i.position.copy(this.focus).addScaledVector(this.away,this.actual);const M=this.shake*this.shakeScale;i.position.x+=.037*M*F(f*117.6),i.position.y+=.046*M*k(f*138.25),this.shake*=Math.exp(-e*9.3),i.lookAt(this.focus),i.rotateZ(.014*M*k(f*73)),this.speedFov=pe(this.speedFov,this.photo?0:h*4.3+Number(a)*2,4,e);const j=E(this.fov+this.speedFov+l*7,22,87);$(i.fov-j)>.02&&(i.fov=j,i.updateProjectionMatrix()),i.updateMatrixWorld(),o.opacity=this.photo&&this.actual<1.44?1:q(.35,1.12,this.actual),o.mat.uniforms.uFade.value=o.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(Lm.set(-.22,.93,.31))}}const Lm=x(),Cm={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},X3={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class Dm{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const o=Cm[s.code];if((s.code==="F10"||o&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),o&&this.onMenuKey(o);return}this.keys.add(s.code),o&&this.put("key"+s.code,o)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=E(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const o=s.pointerType==="touch";if(this.gamepad=!1,!o&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(o&&!this.touch&&(this.touch=!0,this.onTouch()),!(!o&&document.pointerLockElement===e)&&(!o&&this.allowLock&&!this.lockQueued&&this.lock(),!(o&&this.aimTouch>=0))){o&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:o});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const o=this.pointers.get(s.pointerId);if(!o)return;const i=s.clientX-o.x,n=s.clientY-o.y;$(i)+$(n)>1&&(o.time=0),this.lookX+=i*(o.touch?1.57:1),this.lookY+=n*(o.touch?1.39:1),o.x=s.clientX,o.y=s.clientY});const t=s=>{const o=this.pointers.get(s.pointerId);o&&(this.pointers.delete(s.pointerId),o.touch&&(this.aimTouch=-1),this.live&&o.button===0&&!o.touch&&s.type==="pointerup"&&o.time>0&&performance.now()-o.time<360&&document.pointerLockElement!==e&&this.tap("attack"),o.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||($(s.movementX)+$(s.movementY)>1&&(this.gamepad=!1),$(s.movementX)<360&&(this.lookX+=s.movementX),$(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=o=>this.lift("touch"+o.pointerId);e.addEventListener("pointerdown",o=>{this.onGesture(),o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),this.live?this.put("touch"+o.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",o=>o.preventDefault())}joystick(e,t){let s=-1;const o=n=>{if(s!==n.pointerId)return;const a=e.getBoundingClientRect(),c=a.width*.39,l=(n.clientX-a.x-a.width*.5)/c,f=(n.clientY-a.y-a.height*.5)/c,h=ce(l,f);this.gamepad=!1,this.joyRun=h>(this.joyRun?1.01:1.145),this.joyX=l/H(1,h),this.joyY=-f/H(1,h),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",n=>{!this.live||s!==-1||(n.preventDefault(),s=n.pointerId,e.setPointerCapture(s),o(n))}),e.addEventListener("pointermove",o);const i=n=>{s===n.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.orbitX=this.orbitY=0,this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;orbitX=0;orbitY=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=X3[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const o=H($(e),$(t));if(o<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||o<.55)return;const i=$(e)>$(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(i!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===i?.121:.39,this.axisKey=i,this.gamepad=!0,this.onMenuKey(i))}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,o=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const i=navigator.getGamepads?.(),n=i?.[this.padIndex]??i?.find(c=>c?.connected);if(this.padLook=this.orbitX=this.orbitY=0,n){this.padIndex>=0&&n.index!==this.padIndex&&this.detach(),this.padIndex=n.index;const[c=0,l=0,f=0,h=0]=n.axes,d=ce(c,l),p=ce(f,h),u=E((d-this.deadzone)/(.982-this.deadzone)),m=E((p-this.deadzone)/(.978-this.deadzone)),g=u/H(d,.001),v=m*(.39+.61*m)/H(p,.001);this.live?((u>.033||m>.018)&&(this.gamepad=!0),this.waitNeutral=d>.47,this.axisKey=void 0,s+=c*g,o-=l*g,this.padLook=f*v,this.lookX+=this.padLook*e*1068,this.lookY+=h*v*e*851):(this.menuStick(c,l,e),this.orbitX=f*v,this.orbitY=h*v);for(const[b,y]of Object.entries(X3)){const w=+b,z=n.buttons[w],S=z?.pressed||(w===6||w===7)&&z?.value>(this.padPressed.has(w)?.21:.47);S&&!this.padPressed.has(w)?(this.gamepad=!0,this.padPressed.add(w),this.live?this.put("pad"+b,y):this.onMenuKey(w===0?"confirm":w===1?"cancel":w===4?"prev":w===5?"next":w===12?"up":w===13?"down":w===14?"left":w===15?"right":y)):!S&&this.padPressed.has(w)&&(this.padPressed.delete(w),this.lift("pad"+b))}}else this.padIndex>=0&&this.detach();const a=H(1,ce(s,o));this.moveX=s/a,this.moveZ=o/a}}const Rm={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},Vm=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class Em{constructor(e,t,s){this.r=e,this.w=t,this.e=s,this.billet=x5(e,t.surface);function o(i,n,a=[],c=0){const l=new Da(e,t.surface,n,i.name);l.model.visible=!1,l.pos.set(i.x,t.land.support(i.x,i.z),i.z),l.yaw=i.yaw,l.floor=t.land.sole;const f={a:l,q:i,route:a,next:1,wait:c*.81,phase:0,working:!1};return n==="smith"&&(f.hammer=w5(l),l.workWeight=1),n==="vendor"&&a.length&&(l.mat.uniforms.uIndex.value=2),f}for(const i of f0){if(i.kind!=="person")continue;const n=o(i,Rm[i.id]);this.cast.set(i.id,n),this.all.push(n)}for(const[i,[n,a,c]]of Vm.entries()){const[l,f]=c[0];this.all.push(o({id:"passer"+i,kind:"person",name:a,x:l,z:f,zone:"surface",range:1.82,yaw:1.72},n,c,i))}}r;w;e;billet;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,o){if(this.w.zone!=="under"){this.time+=e;for(const i of this.all){const{a:n,q:a,route:c}=i,l=Re(n.pos,t.pos),f=Re(n.pos,this.r.cam.position),h=Ca(s,a)&&f<57&&(!c.length||s.hour>5&&s.hour<20.51);if(n.model.visible=h,!h)continue;n.opacity=1-q(47,57,f);const d=o===a.id;if(d&&a.id==="guide"&&s.chapter===4)continue;const p=Ne(t.pos.x-n.pos.x,n.pos.z-t.pos.z),u=a.id==="father",m=l<(u?i.working?3.11:3.56:2.87)||d;let g=0,v=m?p:a.yaw;if(u){if(d&&s.chapter===2)continue;const b=this.time/1.616%1;i.working=!m,n.workWeight=pe(n.workWeight,!m&&$(Oe(n.yaw-.205))<.21?1:0,14,e),m?n.action("work",i.phase):(n.action("work",b),i.phase<Ji&&b>=Ji&&n.workWeight>.99&&(n.action("work",Ji),this.e.cue("forge",R0.clone(),.87,n)),v=.205),m||(i.phase=b)}else if(c.length){const b=c[i.next];i.wait-=e;const y=b[0]-n.pos.x,w=b[1]-n.pos.z,z=Ne(y,-w);if(m||(v=z),!m&&i.wait<0&&$(Oe(z-n.yaw))<.68){const S=n.pos.clone();this.w.land.move(n.pos,k(z)*e*1.23,-F(z)*e*1.23,.269),ce(y,w)<.32||Re(S,n.pos)<.001&&e>.002?(i.next=(i.next+1)%c.length,i.wait=i.next===1?3.87:.56):g=1.23}}else!d&&a.id==="aunt"?n.action("bow",.27+.114*k(this.time*1.45)):n.action("idle",0);n.yaw=Xs(n.yaw,v,d?6.72:3.81,e),n.look=m?E(-Oe(p-n.yaw),-.71,.71):.32*k(this.time*.83+a.x),n.tilt=m?E((t.pos.y-n.pos.y)*.23,-.16,.17):0,n.speed=pe(n.speed,g,11,e),n.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,o=Re(t.pos,s);if(o<.61&&$(s.y-t.pos.y)<1.2){const i=Ne(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,k(i)*(.613-o),F(i)*(.613-o),.349,e.airborne)}}}}function Mt(r,e,t,s,o,i,n,a,c,l=.009,f=0){const h=o*.5,d=i*.5,p=n*.5,u=r.frame(e,t,s,f),m=ee(l,ee(h,d,p)*.694);function g(M,j,T,A){return[x(M,j-A,T),x(M,-j+A,T),x(M,-j,T-A),x(M,-j,-T+A),x(M,-j+A,-T),x(M,j-A,-T),x(M,j,-T+A),x(M,j,T-A)]}const v=g(-h+m,d,p,m),b=g(h-m,d,p,m),y=u.shape(a),w=(M,j)=>{const T=g(M,d-m,p-m,m*.46),A=u.push(y,M,0,0,.129,.332,c,.713);for(let P=0;P<8;P++){const L=T[P];u.push(y,M,L.y,L.z,.129+L.y,.332+L.z,c,.79)}for(let P=0;P<8;P++){const L=(P+1)%8,R=A+1+P,V=A+1+L;j<0?y.idx.push(A,V,R):y.idx.push(A,R,V)}return T},z=[w(-h,-1),v,b,w(h,1)];let S=.13;for(let M=0;M<8;M++){const j=(M+1)%8,T=S+v[M].distanceTo(v[j]);for(let A=0;A<3;A++){const P=z[A],L=z[A+1],R=(M%2?1.157:1)*(M===2?.694:1)*(A===1?1:.931),V=y.start;for(const O of[P[M],P[j],L[j],L[M]])u.push(y,O.x,O.y,O.z,O===P[M]||O===L[M]?S:T,O.x+h,c,R);y.quad(V,V+1,V+2,V+3)}S=T}}const Bm=11906708,Fo=11306831,xo=15256451,Um=5530202;function Gm(r){r.loft([[-.52,.342],[.043,.323],[.093,.307],[.102,.27],[.144,.27],[.181,.193],[.258,.177],[.623,.146],[.691,.199],[.747,.248],[.781,.253]],"wellstone",Bm,8,(t,s,o)=>o===6?.71:o===7?.696:.897);for(const[t,s]of[[.149,.259],[.237,.188],[.687,.198],[.788,.262],[.853,.313]])r.ring(0,t,0,s,s,.016,"patina",Fo,8,6);r.loft([[.759,.228],[.836,.306],[.869,.303],[.882,.263],[.843,.157],[.832,.043]],"patina",Fo,16),r.cyl(0,.859,0,.197,.038,"slab",Um,18);const e=te(8827);r.loft([[.867,.089],[.95,.128],[1.126,.101],[1.248,.026],[1.297,.001]],"geode",6528920,9);for(let t=0;t<8;t++){const s=r.frame(0,.871,0,t*C/4);s.patch("patina",J(Fo,1+e()*.47),4,9,(a,c,l)=>{const f=a-.5,h=k(c*C);l.set(f*(.069+.138*h),.284*c-.033*h+.071*f*f*h,.127+.163*h-.013*c+.013*k(2*C*a))}),s.tube([x(0,.01,.139),x(0,.061,.238),x(0,.112,.292),x(0,.18,.239),x(0,.281,.114)],[.012,.011,.009,.009,.002],"glint",xo,4);const o=s.frame(0,.012,.066,_(.2+.383*e(),0,.159*e())),i=.168+.13*e();o.loft([[0,.048],[.72*i,.043],[i,.002]],"geode",6719348,5);const n=s.frame(0,-.413,.148,_(-.083,C/8,0));n.box(0,0,.014,.051,.286,.016,"patina",9075018);for(const a of[-1,1])n.box(0,.117*a,.021,.048,.048,.011,"glint",Fo,_(0,0,.785))}}function Om(r,e){const t=te(33),s=e?1.623:1.139;r.loft([[-.638,s*.997],[.021,s*.993],[.046,s*.972],[.053,s*.941]],"wellstone",9869193,72),r.cyl(0,.029,0,s*.956,.044,"granite",7041129,72);for(const o of[.371,.63,.898,.953]){const i=s*o;r.ring(0,.059,0,i,i,.016,"patina",Fo,80,5),r.ring(0,.061,0,i-.019,i-.019,.004,"glint",xo,80,4)}for(let o=0;o<16;o++){const i=o*C/8,n=r.frame(0,.061,0,i),a=J(8425093,.628+.589*t()),c=n.frame(0,0,0,C/16);for(const[l,f]of[[.39,.604],[.646,.879]])c.patch("flagstone",a,6,2,(h,d,p)=>{const u=(h-.5)*(C/8-.013),m=(l+(f-l)*d)*s;p.set(m*k(u),-.008+.004*k(C*d),m*F(u))},.241,.229);if(o%2)n.box(0,.002,s*.634,.011,.013,.504*s,"patina",9930851),n.box(0,.006,s*.791,.045,.016,.045,"glint",Fo,.785);else{for(let l=0;l<3;l++){const f=(.697+l*.073)*s;if(o/2&1<<l)Mt(n,0,.003,f,s*.251,.017,.032,"patina",xo,.005);else for(const h of[-.078,.078])Mt(n,h*s,.003,f,s*.106,.017,.032,"patina",xo,.004)}n.box(0,.006,s*.497,.125,.016,.125,"glint",Fo,.785),n.box(0,.016,s*.497,.106,.011,.106,"patina",6849137,.785),n.box(0,.023,s*.497,.059,.009,.059,"glint",xo,.785),n.ball(0,.026,s*.497,.021,.011,.021,"ceramic",6797210,7);for(const l of[-1,1]){const h=Array.from({length:20},(d,p)=>{const u=p/19,m=u*C*1.79,g=(1-.757*u)*.083;return x(l*(.172+s*g*-F(m)),.008,s*(.475+g*k(m)))});n.tube(h,.007,"patina",xo,4)}}for(let l=0;l<5;l++){const f=n.frame(0,.001,0,l*C/40),h=l?.026:.049;f.box(0,0,.922*s,.012,.009,h,"glint",l?Fo:xo)}}r.cyl(0,.059,0,s*.355,.044,"slab",6057065,53),r.ring(0,.081,0,s*.317,s*.317,.012,"glint",z0,63,5);for(let o=0;o<16;o++)r.frame(0,.082,0,o*C/8).patch(o%2?"patina":"glint",o%2?11502153:14069095,4,9,(n,a,c)=>{const l=n-.5,f=k(a*C);c.set(l*s*.12*f,.011+.017*f*(1+.53*F(2*C*l))-o%2*.012,s*(.028+(o%2?.225:.286)*a))},.175,.32);if(r.ring(0,.107,0,.098,.098,.009,"patina",xo,32,7),r.ball(0,.107,0,.091,.035,.091,"light",9224866,17),e)for(const o of[-1,1])Gm(r.frame(o*1.254,0,-1.11,0,1))}function Wm(r,e){const t=e?1.62:1.14,s=6998717;for(let o=0;o<8;o++){const i=r.frame(0,0,0,o*C/4);for(const n of[0,1]){const a=t*(n?.611:.369);i.patch("light",s,1,28,(c,l,f)=>{const h=l*C*.223+n*.31,d=a+.006*2*(c-.5)*k(l*C);f.set(d*k(h),.005*k(l*C)+.013*n,d*F(h))},1,1,(c,l)=>.463+.632*k(C*l))}i.ball(0,.004,t*.368,.012,.009,.012,"bright",11007704,6),i.box(0,.009,t*.611,.027,.006,.027,"light",9828049,.785)}}const i0=13145433,mr=15120773,Hs=5592407,Nf=4205601,Rn=(r,e,t,s,o=.009)=>{r.ball(e,t,s,o,o,o*.617,"glint",i0,6)};function _n(r,e,t,s,o){const i=r.frame(e,t,s,_(C/2,0,0));i.cyl(0,0,0,o,o*.175,"patina",i0,16),i.ring(0,.104*o,0,o*.923,o*.923,o*.064,"glint",mr,24,5),i.cyl(0,.128*o,0,.712*o,.124*o,"dark",Nf,16);for(let n=0;n<8;n++)i.frame(0,o*.19,0,n*W/8).patch("glint",mr,4,6,(a,c,l)=>{l.set(o*(a-.5)*.388*k(c*C),o*(.171*k(c*C)*k(a*C)),o*(.166+.527*c))});i.ball(0,o*.179,0,o*.237,o*.153,o*.237,"patina",13935460,7)}function Hm(r){for(const t of[-1,1])_n(r,.119*t,.321,.025,.047),r.rod(x(.119*t,.321,.026),x(.119*t,.321,.087),.014,.011,"steel",Hs,8),r.ball(.119*t,.321,.085,.02,.019,.014,"glint",i0,7);const e=Array.from({length:21},(t,s)=>{const o=s*C/20;return x(.119*F(o),.321-.117*k(o),.066+.026*k(o))});r.tube(e,.012,"steel",Hs,8),r.tube(e.slice(6,15),.016,"patina",i0,9)}function Nm(r,e,t){const i=k(r.yaw),n=F(r.yaw),a=(g,v)=>e.sole(r.x+n*g+i*v,r.z-i*g+n*v),c=a(0,0),l=.5*(a(.42,0)-a(-.42,0)),f=.5*(a(0,.39)-a(0,-.39)),h=x(-l/.42,1,-f/.39).normalize(),d=ee(1,.164/H(.001,tt(h.x**2+h.z**2)));h.x*=d,h.z*=d,h.normalize();const p=_(0,r.yaw).multiply(_(Math.atan2(h.z,h.y),0,-Math.asin(h.x))),u=[];let m=c;for(const g of[-.427,.427])for(const v of[-.234,.234]){const b=x(g,0,v).applyQuaternion(p),y=e.sole(r.x+b.x,r.z+b.z)-b.y;m=H(m,ee(c+.217,y)),u.push({i:g,j:v,ground:y})}for(const{i:g,j:v,ground:b}of u){const y=H(.044,m-b+.053);Mt(t,g,.034-y*.5,v,.107,.093+y,.096,"aged",6898996,.011),Mt(t,g,.026,v,.119,.036,.11,"steel",Hs,.006)}return e.box(r.x,r.z,m-.173,.984,.576,.909,r.yaw),{tilt:p,y:m+.015}}function $m(r,e,t){const s=t==="riverBox",o=t==="valleyBox",i=te(848*t.charCodeAt(0)+t.length),n=s?6455676:o?12283977:12486756,a=s?"patina":"aged",c=s?8163708:mr;Mt(r,0,.073,0,.954,.082,.553,"dark",Nf,.009),r.box(0,.132,0,.916,.056,.499,"linen",o?8401440:5578785);for(let u=0;u<5;u++)r.frame(0,.167+u*.018,0).patch("linen",u%2?7545373:8792089,8,8,(g,v,b)=>{b.set((g-.5)*.904,.023*k(12*g+7*v+u)+.012*F(23*v+g),.492*(v-.5))});for(const u of[-1,1]){const m=r.frame(0,0,.27*u,u>0?0:C);for(let v=0;v<4;v++)Mt(m,0,.126+v*.094,0,.962,.098,.048,a,J(n,.761+.327*i()),.005);Mt(m,0,.069,.017,1.018,.059,.048,"steel",Hs,.007),Mt(m,0,.107,.031,.943,.015,.026,"patina",i0,.003),Mt(m,0,.458,.02,1.013,.067,.048,"patina",i0,.007);for(const v of[-1,1]){for(const b of[.429,.479])m.box(.226*v,b,.048,.452,.005,.006,"glint",c);for(const b of[.162,.327])Rn(m,b*v,.456,.044);Mt(m,.409*v,.274,.037,.063,.419,.028,"steel",Hs,.004);for(const b of[.094,.274,.46])_n(m,.409*v,b,.055,b===.274?.022:.029);for(const b of[.11,.213,.334,.421])Rn(m,.469*v,b,.039,.008);for(const b of[.119,.39])Mt(m,.354*v,b,.039,.088,.032,.013,"patina",i0,.006),Rn(m,.318*v,b,.048)}const g=r.frame(.482*u,0,0,u*C/2);for(let v=0;v<4;v++)Mt(g,0,.122+.094*v,-.018,.521,.1,.056,a,J(n,.86+.358*i()),.006);for(const v of[-.241,.241])Mt(g,v,.279,.008,.056,.406,.019,"steel",Hs,.004);for(const v of[.08,.458])Mt(g,0,v,.009,.61,.056,.033,"patina",i0,.005);Hm(g),r.rod(x(u*.219,.505,-.302),x(u*.372,.505,-.302),.02,.02,"steel",Hs,11),Mt(r,u*.296,.41,-.31,.105,.169,.018,"patina",i0,.004),Rn(r,u*.296,.385,-.326),e.rod(x(u*.241,0,0),x(u*.35,0,0),.026,.026,"patina",c,13)}const l=r.frame(0,.358,.313);Mt(l,0,0,0,.143,.159,.015,"patina",i0,.006),_n(l,0,0,.013,.083),l.rod(x(0,0,.024),x(0,0,.066),.027,.022,"steel",Hs,8),l.ring(0,-.037,.063,.034,.037,.006,"patina",mr,19,5);for(const u of[-.16,.16]){_n(r,u,.264,.302,.058);for(let m=-2;m<=2;m++)r.frame(u+Math.sign(u)*(.136-.006*m*m),.266+.043*m,.298).box(0,0,0,.019,.019,.008,"glint",i0,_(0,0,.785))}const f=e.frame(0,0,.302),h=.873,d=.399,p=.072-d*F(h);for(let u=-4;u<=4;u++){const m=h*2*u/9,g=f.frame(0,p+d*F(m),d*k(m),_(m,0,0));Mt(g,0,0,0,.989,.053,.0791,a,J(n,.879+.31*i()),.003);for(const v of[-1,1])g.box(.409*v,.032,0,.065,.019,.082,"steel",Hs),g.box(.484*v,.031,0,.032,.016,.081,"patina",i0),g.box(.381*v,.042,0,.005,.006,.081,"glint",c),u%2===0&&g.ball(.41*v,.043,0,.011,.007,.011,"glint",c,6)}for(const u of[-1,1]){const m=f.frame(.488*u,0,0,u*C/2);m.patch(a,n,14,1,(v,b,y)=>{const w=(2*v-1)*h;y.set(d*k(w),b*(p+d*F(w)),0)},.631,.135),Mt(m,0,.048,0,.628,.067,.039,"patina",i0,.006);for(const v of[-.274,-.106,.106,.274])Rn(m,v,.046,.022);const g=f.frame(0,.041,.297*u,u>0?0:C);Mt(g,0,0,0,1.014,.073,.043,"patina",i0,.005);for(const v of[-1,1]){g.box(0,.026*v,.023,.993,.006,.007,"glint",c);for(let b=1;b<=9;b++)g.box(v*b*.052,0,.022,.021,.021,.005,"glint",c,_(0,0,.785))}}Mt(f,0,.021,.332,.074,.148,.013,"patina",i0,.004),f.rod(x(-.062,.055,.339),x(.062,.055,.339),.014,.014,"glint",c,9),_n(f,0,.006,.344,.036)}function El(r,e,t,s,o,i){const n=i?"cinder":"copper",a=r.shape(n),c=6+he(e()*6),l=e()*W,f=e()*.39-.21,h=e()*.61-.239,d=J(i?9667207:e()<.365?14866905:13748134,.694+.412*e()),p=[[],[],[],[],[]];for(let g=0;g<c;g++){const v=W*(g+e()*.571)/c+l,b=.768+e()*.397,y=k(v)*t*b,w=F(v)*s*b,z=.887+f*F(v)+.096*e(),S=e()*.163-.082,M=h*t,j=.598+e()*.219,T=(A,P,L,R)=>p[A].push(x(y*P+M*L,o*L,w*(P+R)-.107*o*L));T(0,.661,-.679,S),T(1,.987,-.021+S,S),T(2,.938+S,z*(.664+S),-.014),T(3,j,z*.946,S),T(4,j-.14+S,z+.014,.016)}const u=x(t*h,o,-.098*o),m=(g,v)=>r.push(a,g.x,g.y,g.z,g.x,g.y,d,v);for(let g=0;g<c;g++){const v=(g+1)%c;for(let b=0;b<4;b++){const y=[.396,.592,.871,1.019,1.139],w=.773+.31*e(),z=m(p[b][g],y[b]*w);m(p[b][v],y[b]*w),m(p[b+1][v],y[b+1]*w),m(p[b+1][g],y[b+1]*w),a.quad(z,z+1,z+2,z+3)}a.idx.push(m(p[4][g],.978),m(p[4][v],1.087),m(u,1.08))}}function $f(r,e,t){const s=t?.871:1,o=W*e(),i=t?.197:.289+.056*e();El(r.frame(0,-.027,0,_(.079,o,.071)),e,.281*s,.207,i,t);for(let n=0;n<29;n++){const a=n/29,c=n*2.39996+e()*.291,l=(.119+.242*a+.042*e())*s,f=e()*W,h=(n<6?.106+.083*e():n<13?.054+.043*e():.014+.047*e())*s,d=r.frame(l*k(c),-.162*h,l*F(c),_(.034+.173*e(),f,.49*e()-.24));El(d,e,h,(.464+.481*e())*h,(n<5?.844+e():.311+.664*e())*h,t)}}function Qm(r,e){$f(r,te(e*434+1431),!1)}function K3(r,e){for(let t=0;t<8;t++){const s=r.frame(0,0,0,t*W/8+.391*e()),o=[];for(let i=0;i<=7;i++){const n=i/7;o.push(x(.121*k(6*n+t)*n+.327*(e()-.5)*n,.219*(1-n)-.081*n+.056*k(11*n+t),.481*n))}s.tube(o,[.092,.068,.059,.039,.029,.021,.011,.002],"cinder",9930630,6)}}function Im(r,e){for(let t=0;t<4;t++){const s=2.39*t,o=k(s)*.133,i=F(s)*.118,n=r.frame(o,.011,i,_(.25*e(),s,.381*(e()-.5))),a=.054+.023*e(),c=t===0?.726:.281+.268*e(),l=[0,.07,.32,.35,.385,.441,.88,1,1,.901,.68],f=[1.12,1,.938,1.036,1.057,.994,.91,.926,.786,.778,.731],h=Array.from({length:23},()=>.211*e()-.091);n.patch("cinder",12171417,h.length,l.length-1,(d,p,u)=>{const m=Math.round(p*(l.length-1)),g=d*W,v=a*f[m],b=h[Math.round(d*h.length)%h.length]+.113*k(g+.47);u.set(v*k(g),c*l[m]+(m===7||m===8?b:m===6||m===9?b*.814:0),v*F(g))},1,1,(d,p)=>p>.805?.461:.956),n.cyl(0,c*.686,0,a*.8,.021,"coal",1645849,17),n.ring(0,c*.351,0,a*1.052,a*1.052,.004,"bark",6840895,21,4),t!==1&&n.frame(0,c*.35,a*.956).tube([x(),x(.038,.056,.04),x(.028,.127,.128),x(.037,.186,.167)],[.014,.011,.007,.001],"cinder",11110270,5)}}function Ym(r,e){const t=x(-.073,.319,.056),s=x(.071,.501,-.067);r.tube([x(0,-.047,0),x(.051,.172,.014),t,x(.008,.437,.022),s,x(.231,.549,-.134),x(.276,.609,-.165)],[.133,.112,.091,.073,.064,.048,.031],"cinder",14727323,11);for(const[o,i]of[[t,-1],[s,1]]){const n=x(o.x+.164*i,o.y+.161,o.z+.113),a=x(n.x+.229*i,n.y+.095,n.z+.029);r.tube([o,n,x(n.x+.15*i,n.y+.031,n.z),a],[.04,.031,.018,.006],"cinder",12034187,6);for(let c=0;c<4;c++){const l=n.clone().lerp(a,e()),f=x(l.x+.128*i*e(),l.y+.06+e()*.189,l.z+.186*e()-.11);r.rod(l,f,.009,.003,"cinder",12097668,5,!1);const h=r.frame(f.x,f.y,f.z,_(-.71,6.1*e(),e()*.83));for(let d=0;d<5;d++)h.frame(0,0,0,W*d/5).patch("linen",J(d%3?14697797:15041144,.754+.54*e()),4,6,(p,u,m)=>{m.set((p-.5)*.025*k(u*2.69),.016*u*u+.006*k(C*p),.026*u)})}}}function _m(r,e){const t=te(e.charCodeAt(0)*781+97);if($f(r,t,!0),e==="bamboo")Im(r,t);else if(e==="petal")Ym(r,t),K3(r,t);else{for(let s=0;s<8;s++){const o=2.4*s,i=r.frame(.124*k(o),.019,.119*F(o),_(.131+.311*t(),o,.28*(t()-.5))),n=.061+.054*t();El(i,t,n,.067,s===0?.653:.53*t()+.092,!0)}K3(r,t)}}function Xm(r,e,t,s){for(let i=0;i<6;i++){const n=i<3,a=i*W/3+(n?0:C/3),c=r.frame(0,n?-.048*t:0,0,_((s-1)*1.48,a,(e()-.5)*.307)),l=.128+e()*.348,f=(n?.308:.397)*(.847+.313*e()),h=J(n?15597553:16449516,.763+.29*e());c.patch("petal",h,8,11,(u,m,g)=>{const v=2*u-1,b=(.072+k(C*m)**.811)*f,y=.142*v*v*k(m*C)+.017*m*F(7*v+.91),w=l*m+.197*k(C*m)-.047*m**5;g.set(t*(v*b+.056*m*m),t*(w+y),t*m*(n?1.053:.897))},1,1,(u,m)=>(.419+.641*m**.59)*(.934+.078*F(u*C*8))),r.frame(0,-.139*t,0,_(0,a,0)).patch("leaf",9351748,3,5,(u,m,g)=>{g.set((u-.5)*.271*t*k(C*m),t*(.171*k(C*m)+m*.199),t*.442*m)});const p=x(k(a)*t*.213,t*(.268+.16*e()),F(a)*t*.213);r.rod(x(0,0,0),p,t*.021,t*.008,"stem",16772767,4,!1),r.ball(p.x,p.y,p.z,t*.051,t*.088,t*.052,"pollen",16755212,6,_(.997,a,0))}r.loft([[-.092*t,.072*t],[.01*t,.124*t],[.163*t,.112*t],[.291*t,.064*t],[.416*t,.028*t]],"stem",11717192,8),r.ball(0,.417*t,0,t*.048,t*.067,t*.048,"pollen",16768076,6)}function Km(r){const e=new _e(6),t=te(r);for(let o=0;o<29;o++){const i=e.frame(0,-.024,0,2.39996*o+t()*.594),n=o/28,a=.093+.128*t(),c=.073+(.213+.135*t())*n,l=.141+(.163+.151*t())*(1-n),f=.052+.046*t(),h=1.73*t()-.773,d=t()-.5,p=o%5?4621132:n>.51?7906882:4551475;i.patch("leaf",J(p,.78+.537*t()),6,12,(u,m,g)=>{const v=2*u-1,b=(.043+k(m*C)**.574)*f,y=h*m+.18*k(5.7*m+d),w=b*(.249*$(v)+.059*k(4.6*v+6*m)),z=a*(.84+.48*n);g.set(v*b*.5*F(y)+d*l*m*m*.65,m*c+z*k(m*2.828)-.069*m**6+v*b*k(y)*.5+w,l*m*(.189+.811*m)+.044*m*(1-m))},1,1,(u,m)=>(.291+.839*m**.61)*(1.017+.093*F(14*u)+.17*$(2*u-1)))}for(let o=0;o<5;o++){const i=o*2.39+.47*t(),n=o===0?.601:.392+t()*.136,a=o===0?.032:.099+.071*t(),c=x(a*k(i),n,a*F(i)),l=c.clone().multiplyScalar(.747);l.x+=.034*F(i),l.z-=.014*k(i);const f=c.clone().lerp(l,.355);f.y+=.028,e.tube([x(0,-.067,0),l.clone().multiplyScalar(.43),l,f,c],[.009,.007,.0058,.005,.004],"stem",10336341,7);const h=e.frame(c.x,c.y,c.z,_(.089+.413*t(),i,.289*t()-.13));if(o<=2)Xm(h,t,o===0?.104:.059+.016*t(),o===0?1:.862);else{h.loft([[-.018,.004],[-.003,.017],[.015,.019],[.053,.011],[.064,.001]],"petal",15004867,9,(d,p,u)=>.491+.472*E(.373*u)+.091*F(3*p));for(let d=0;d<4;d++)h.frame(0,-.012,0,d*C*.5).patch("leaf",8758840,4,7,(p,u,m)=>{m.set((p-.5)*.018*k(u*C),.041*u,.008+.014*k(u*1.869))})}}const s=jr(e);return s.boundingSphere.radius+=.209,s}function Zm(r){const e=ki(r),t=[8693,31186,9073,606].map(Km),s=x(0,1),o=new mt(.999,1.018,.933);return(i,n)=>{const{x:a,z:c}=i.position,l=new Fe().setFromUnitVectors(s,Co(a,c).lerp(s,.649).normalize());i.quaternion.premultiply(l);const f=new Ps(t[n%t.length],e,1);f.name="青心草 · 花葶与根叶",f.setColorAt(0,o),f.layers.enable(6),i.add(f)}}const Jm=7528399;function Z3(r,e){if(e==="circle"||e==="eye")return Wm(r,e==="eye");const t=e==="soul",s=t?16759872:Jm,o=t?.31:.73;r.ring(0,0,0,o,o,.009,"bright",s,58,4),r.ring(0,.021,0,o*.962,o*.962,.004,"bright",s,58,4);for(let i=0;i<8;i++){const n=r.frame(0,0,0,i*C/4);n.box(0,0,o,.068,.012,.068,"bright",s,.785),n.box(0,-.013,o*.881,.012,.014,o*.14,"bright",s);for(let a=0;a<3;a++)n.box(.071+a*.04,0,o-.014,.01,.012,.045,"bright",s)}for(const i of[-1,1])r.frame(0,0,0,i*C/2).patch("bright",s,1,27,(a,c,l)=>{const f=o*(.87-.69*c),h=W*c;l.set(f*F(h),.034+c*.603+a*.009*k(c*C),f*k(h))},1,.7,(a,c)=>.4+.65*k(c*C))}function e8(r,e,t){switch(e.kind){case"eye":case"circle":Om(r,e.kind==="eye");break;case"ore":Qm(r,t);break;case"seal":_m(r,e.id);break;case"monument":case"tablet":{r.box(0,.122,0,1.78,.358,.92,"granite",11842982),r.box(0,.439,0,1.047,.321,.693,"slab",13026488),r.box(0,1.43,0,.981,1.762,.438,"slab",9013382),r.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),r.box(0,2.4,0,1.37,.26,.645,"granite",11512219),r.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)r.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",z0,_(0,0,.785));break}case"ember":{r.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),r.box(.092,.216,0,.159,.151,.241,"metal",Z0,.25),r.rod(x(.108,.216,.01),x(-.29,.158,.16),.031,.029,"wood");break}}}class t8{constructor(e,t,s){this.r=e,this.world=t;const o=Zm(e);this.river=dp(s.model,s.mat);for(const[n,a]of f0.entries()){if(["person","well","rope","forge"].includes(a.kind))continue;const c=a.zone==="under"?t.cave:t.land,l=a.zone==="under"?t.under:t.surface,f=c.floor(a.x,a.z),h=x(a.x,f,a.z),d=new _e(["chest","seal","ore","monument","tablet","ember"].includes(a.kind)?1:0),p=new _e,u=a.kind==="chest"?Nm(a,c,d):void 0;u?($m(d,p,a.id),h.y=u.y):e8(d,a,n);const m=d.finish(e,l,a.name);a.kind==="blade"&&m.add(this.river.root),m.position.copy(h),a.zone==="surface"&&["circle","eye","ore","seal"].includes(a.kind)&&m.quaternion.setFromUnitVectors(x(0,1,0),Co(a.x,a.z)),u?m.quaternion.copy(u.tilt):m.rotateY(a.yaw),a.kind==="herb"&&o(m,n);const g={q:a,body:m,pos:h};if(a.kind==="chest"&&(g.lid=p.finish(e,m,"匣盖"),g.lid.position.set(0,.505,-.302)),["circle","eye","blade"].includes(a.kind)){const v=new _e(0);Z3(v,a.kind),g.fx=v.finish(e,m,"灵纹")}this.entries.push(g)}const i=new _e(0);Z3(i,"soul"),i.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=i.finish(e,e.root,"残魂")}r;world;entries=[];souls;river;update(e,t,s){const o=this.r.cam.position;for(const i of this.entries){const n=i.q,a=n.zone===this.world.zone&&Ca(s,n)&&i.pos.distanceToSquared(o)<(n.kind==="herb"||n.kind==="ore"?1024:5776);i.body.visible=a,a&&(i.lid&&(i.lid.rotation.x=pe(i.lid.rotation.x,s.opened.includes(n.id)?-1.834:0,7,t)),n.kind==="blade"&&(this.river.mat.uniforms.uSteel.value=.361+.115*k(e*1.673)),i.fx&&(i.fx.visible=n.kind!=="circle"||s.circles.includes(n.id),n.kind==="blade"&&i.fx.scale.setScalar(.52),i.fx.position.y=(n.kind==="blade"?.596:.113)+.019*(.5+.5*k(e*1.76+n.x)),i.fx.rotation.y=e*.158))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:i,z:n}=s.souls;this.souls.position.set(i,this.world.c.support(i,n)+.11+.063*k(e*2.66),n),this.souls.rotation.y=e*.88}}}class Qf{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,o){this.onSignal({name:e,at:t,power:s,actor:o})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const J3=x(),Ht=x(),Vs=x(),ys=x(),Nt=x(),fo=x(),po=x(),L0=new Fe,Vn=["hip","body","neck","head","upperL","foreL","handL","upperR","foreR","handR","weapon","thighL","thighR","shinL","shinR","footL","footR"],En=new Fe,eh=x(0,1,0);class s8{strike="";elapsed=1;release=.31;origin=x();resting=Vn.map(()=>new Fe);locked=!1;point=x();clear(){this.elapsed=1,this.pending=0,this.strike="",this.locked=!1}meet(e){this.strike=e,this.pending=0}crossing(e,t,s=0){if(t.tip(0,Vs),t.tip(-1,Nt).sub(Vs).normalize(),s>0){const d=Math.min(.076,s);ys.set(.285,1.163,-.506).applyAxisAngle(eh,-t.yaw).add(t.pos),Vs.lerp(ys,1-Math.exp(-23*d)),ys.set(-.572,.636,-.52).normalize().applyAxisAngle(eh,-t.yaw);const p=Nt.angleTo(ys);L0.setFromUnitVectors(Nt,ys).slerp(En,1-Math.min(1,d*24/Math.max(.001,p))),Nt.applyQuaternion(L0)}e.tip(0,Ht);const o=J3.copy(Ht).sub(Vs),i=o.dot(Nt),n=E(i,.244,1.053),a=E(.419+.58*(o.length()-.821),.308,.885),c=Math.max(0,o.lengthSq()-i*i),l=Math.sqrt(Math.max(0,1.087*1.087-c)),f=l>0?E(a,Math.min(n,i-l),Math.max(n,i+l)):n;let h=f;if(this.locked){let d=-100;for(let p=0;p<=18;p++){const u=.209+.827*p/18,m=ys.copy(Nt).multiplyScalar(u).sub(o),g=m.length(),v=m.dot(this.previous)/Math.max(.001,g),b=.47*(u-f)**2+19*Math.max(0,g-1.082)+2*Math.max(0,.26-g);v-b>d&&(d=v-b,h=u)}h=h*.916+f*.084}return po.copy(Vs).addScaledVector(Nt,h),fo.subVectors(po,Ht),fo.length()}previous=x();sample=x();pending=0;held=x();orient(e,t,s=1){const{weapon:o}=e.b,i=ys.copy(t);o.parent.worldToLocal(i).sub(o.position),!(i.lengthSq()<1e-8)&&(Nt.set(0,-1,0).applyQuaternion(o.quaternion),L0.setFromUnitVectors(Nt,i.normalize()),s<1&&L0.slerp(En,1-s),o.quaternion.premultiply(L0))}limit(e,t,s){e.tip(0,Ht);const o=e.tip(-1,this.sample).sub(Ht).normalize();if(this.locked&&s>0){const i=this.previous.angleTo(o);i>t*s&&(L0.setFromUnitVectors(this.previous,o),L0.slerp(En,1-t*s/i),o.copy(this.previous).applyQuaternion(L0),this.orient(e,ys.copy(Ht).add(o)))}}remember(e){Vn.forEach((t,s)=>this.resting[s].copy(e.b[t].quaternion)),this.origin.copy(e.b.hip.position)}update(e,t,s,o,i=s){const n=e.a;if(!e.active||!n.model.visible||!n.sword){this.clear();return}const a=this.strike==="parry",c=!!this.strike||t.guard>.1&&e.aggro&&e.timeToHit<.183&&e.distance<3.811,l=t.sword&&c;if(this.pending>0&&(Vn.forEach((h,d)=>n.b[h].quaternion.copy(this.resting[d])),n.b.hip.position.copy(this.origin),s=i),l){const h=this.strike?0:e.timeToHit;this.crossing(n,t,h);const d=this.strike?1:Math.min(1,s*1.528/(h+s));this.locked?(L0.setFromUnitVectors(this.previous,fo.normalize()),L0.slerp(En,1-d),this.orient(n,ys.copy(this.previous).applyQuaternion(L0).add(Ht))):this.orient(n,po,d)}if(this.limit(n,l?32:28,s),n.carry.progress=1,n.carry.align(n,this.locked?s:0),!this.strike&&this.elapsed<this.release){this.elapsed+=s;const h=1-q(.009,this.release,this.elapsed);n.tip(-1,fo).sub(n.tip(0,Ht)).normalize(),L0.setFromUnitVectors(fo,this.held).slerp(En,1-h),fo.applyQuaternion(L0);for(let d=0;d<Vn.length;d++)n.b[Vn[d]].quaternion.slerp(this.resting[d],h);n.b.hip.position.lerp(this.origin,h),this.orient(n,n.tip(0,Ht).add(fo))}if(n.fitSleeves(),this.strike){if(l){this.crossing(n,t),this.orient(n,po);const h=n.tip(-1,Nt).sub(Ht).angleTo(this.previous);if(this.locked&&i>0&&h>i*35&&this.pending+i<.034){this.limit(n,34,i),this.pending+=i,this.remember(n),this.previous.copy(n.tip(-1,Nt)).sub(n.tip(0,Ht)).normalize();return}this.point.copy(po);const d=n.tip(-1.11,ys);if(fo.lengthSq()>Ht.distanceToSquared(d)){const p=t.tip(-1.11,this.sample),u=Vs.distanceTo(p)-.004;if(this.point.lerpVectors(Ht,d,.994),Vs.distanceToSquared(this.point)>u*u){const m=J3.subVectors(Ht,Vs),g=m.length(),v=Ht.distanceTo(d)-.017,b=(g*g+u*u-v*v)/(2*g);m.multiplyScalar(1/g),po.copy(Vs).addScaledVector(m,b),Nt.subVectors(this.point,po),Nt.addScaledVector(m,-Nt.dot(m)).normalize(),this.point.copy(po).addScaledVector(Nt,Math.sqrt(Math.max(0,u*u-b*b))),this.orient(n,this.point)}this.orient(t,this.point)}}else this.point.copy(t.pos),this.point.y+=1.213;o.cue(this.strike,this.point.clone()),l&&(this.elapsed=0,this.release=a?.312:.227,this.remember(n),this.held.copy(n.tip(-1,Nt)).sub(n.tip(0,Ht)).normalize()),this.strike="",this.pending=0}this.previous.copy(n.tip(-1,Nt)).sub(n.tip(0,Ht)).normalize(),this.locked=!0}}const Ac=x(),w1=x(),Pc=(r,e)=>Ne(e.pos.x-r.p.x,r.p.z-e.pos.z);function ca(r,e){Ac.copy(r.p),Ac.y+=1.247,w1.subVectors(e.pos,r.p),w1.y+=e.elite?.118:0;const t=w1.length();return t<.47||r.c.cameraDistance(Ac,w1.normalize(),t-.22)>=t-.225}class o8{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Ne(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),o=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:o,yaw:o?Pc(e,o):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,o=C,i=0){let n=null,a=1/0;for(const c of e.all){if(c===e.lock||!c.active||c.hp<=0||c.spec.zone!==e.zone||$(c.pos.y-e.p.y)>3.4)continue;const l=Re(e.p,c.pos);if(l>t)continue;const f=Oe(Pc(e,c)-s);if($(f)>o||i&&i*f<.021)continue;const h=i?$(f)*5.2+l*.174:l+$(f)*3.23-(c.aggro?1.56:0);h>=a||!ca(e,c)||(a=h,n=c)}return n}frame(e,t){const{input:s,cam:o}=e;if(s.hit("target")){const h=e.lock;e.lock=h?null:this.pick(e,15.5,o.yaw),e.lock?e.e.cue("lock",e.lock.pos):h||o.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const i=e.lock;if(!i)return;if(i.hp<=0||i.distance>19||!i.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=ca(e,i)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}$(s.padLook)<.29&&(this.latch=!1),this.cool=H(0,this.cool-t);const n=$(s.padLook)>.712&&!this.latch;n&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:E(s.lookX,-112,112));const a=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!a){this.flick=0;return}const c=a||(n?Math.sign(s.padLook):$(this.flick)>73?Math.sign(this.flick):0);if(!c)return;this.flick=0,this.cool=.273;const l=Pc(e,i),f=this.pick(e,15.5,l,C,c);f&&(e.lock=f,this.hidden=0,e.e.cue("lock",f.pos))}}const Es=(r,e,t,s,o,i,n,a)=>({duration:r,hit:e,damage:t,poise:s,reach:o,arc:i,cost:n,drift:a}),ko={light:Es(.529,.376,1,11,2.35,1.235,10,.475),reverse:Es(.512,.394,1.04,14,2.47,1.4,11,.47),finish:Es(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:Es(.874,.564,1.97,35,2.77,.96,22,.932),lunge:Es(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:Es(.876,.413,2.24,31,3.59,C,19,.68),spell:Es(.808,.476,2.09,22,13,.677,8,0),burst:Es(1.41,.461,4.88,69,5.71,C,0,1.17),riposte:Es(.952,.414,4.1,0,2.78,.81,0,.68)},Lc=r=>Object.hasOwn(ko,r),uo=(r,e)=>Ne(e.x-r.x,r.z-e.z),m0=(r,e)=>r.clone().add(x(0,e,0)),Cc=(r,e,t)=>1-(1-q(r,e,t))**2,i8={shade:64,duelist:93,watcher:235,boss:354},n8={shade:46,duelist:64,watcher:86,boss:105},a8={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},r8={shade:14,duelist:18,watcher:24,boss:25};class If{constructor(e,t,s,o){this.spec=s,this.index=o,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new Da(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=o*.419,this.a.armed=!0,this.spawn=x(s.x,0,s.z),this.a.model.visible=!1}spec;index;contact=new s8;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}get preparation(){return this.attack==="heavy"?.268:.187}get swingTime(){return(this.attack==="heavy"?.924:this.attack==="lunge"?.724:.663)*(this.second?.81:1)}get timeToHit(){if(this.state!=="wind"&&(this.state!=="attack"||this.hit))return 1/0;const e=(ko[this.attack].hit-this.preparation)/(1-this.preparation);return(this.state==="wind"?this.duration+this.swingTime*e:this.duration*e)-this.clock}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){this.contact.clear();const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round(i8[this.kind]*s),this.guard=0,this.maxGuard=n8[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%W,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class Yf{constructor(e,t,s,o,i,n,a,c,l){this.r=e,this.hero=s,this.input=i,this.cam=n,this.prefs=c,this.e=l,this.s=a,this.c=o,this.all=t?zr.map((f,h)=>new If(e,t,f,h)):[]}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=x();fall=0;distance=0;aim=new o8;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;deflect=0;give=x();jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=x();idleJump=0;journey=x();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!Te(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=Zs(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.lead=-1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.deflect=0,this.give.setScalar(0),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&ca(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=H(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=E(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=H(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,o=0,i=0,n=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:o,startYaw:this.hero.yaw,charge:i,lock:n},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const o=ce(e,t)<.1,i=o?this.cam.yaw+C:Ne(e,-t),n=this.lock?uo(this.p,this.lock.pos):o?this.cam.yaw:i,a=k(i-s.yaw);this.lead=$(a)>.27?Math.sign(a):-this.lead,s.movement.beginEvade(s.yaw,i,n,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",fm,k(i),-F(i)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,o=this.staggered;o&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const i=e==="wheel"||e==="lunge",n=e==="spell"?x4(s):i?10:0;if(i&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<n){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const a=ko[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(a.cost))return;s.mp-=n,i&&(this.artCD=4.6*Z1(s)),e==="spell"&&(this.spellCD=5.9*Z1(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=this.aim.attack(this,e==="spell"?13.6:a.reach+a.drift+1),l=e==="riposte"?o:c.target,f=l?uo(this.p,l.pos):c.yaw,h=l?ee(a.drift,H(0,Re(this.p,l.pos)-.938)):a.drift,d=x().copy(this.p);h>0&&this.c.move(d,k(f)*h,-F(f)*h);const p=E((d.x-this.p.x)*k(f)-(d.z-this.p.z)*F(f),0,h);this.hero.movement.beginCut(this.hero,p,f),this.set(e,a.duration,k(f),-F(f),t,l||null),this.current.advance=p,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(i||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":i?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=ml(this.s);if(!pl(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":jo[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=Jt(this.s))&&(!e.mp||this.s.mp>=V0(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,o=ko[e];let i=0;for(const n of this.all){if(!n.active||n.hp<=0||$(n.pos.y-this.p.y)>2.62||e==="riposte"&&n!==t.lock)continue;const a=Re(n.pos,this.p);if(a>o.reach+.14||!ca(this,n))continue;const c=uo(this.p,n.pos);if($(Oe(c-this.hero.yaw))>o.arc&&a>1||e==="spell"&&t.lock&&n!==t.lock&&Re(t.lock.pos,n.pos)>2.36)continue;const l=e==="riposte"||Math.random()<g4(s),f=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,h=Math.round(r2(s)*o.damage*f*ou(s,e)*(l?v4(s):1)*(n.boss?.94:1));this.hurtFoe(n,h,o.poise*(1+t.charge*.71)*dl(s)*(e==="burst"&&s.element===0?1.15:1),l,e),i++,e==="spell"&&this.e.cue("crystal",m0(n.pos,1.17),1.5)}i>0&&(this.freeze=H(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=ee(Jt(s),s.hp+18+(s.school===6?Math.round(Jt(s)*.1):0)),s.mp=ee(V0(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=ee(V0(s),s.mp+(s.element===1?6.5:4.8)*ee(i,2)),s.school===6&&(s.hp=ee(Jt(s),s.hp+2*ee(i,2)))),e!=="burst"&&this.spark(7.6*ee(2,i))))}hurtFoe(e,t,s,o,i){e.hp=H(0,e.hp-t),e.guard=ee(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(m0(e.pos,1.45),String(t),o?"crit":"hit"),this.e.cue("impact",m0(e.pos,1.26),o?1.54:1,e.a);const n=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(i==="riposte"?(e.guard=0,e.start("reel",.92)):n?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||i==="heavy")||i==="burst")&&(e.start("reel",o?.423:.282),e.wait=.17),!e.elite&&i!=="riposte"){const a=i==="heavy"||i==="lunge"?.41:.138;this.c.move(e.pos,k(this.hero.yaw)*a,-F(this.hero.yaw)*a,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",m0(e.pos,1.25)),this.e.damage(m0(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),St(this.s.cleared,e.id),this.e.damage(m0(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,o=ko[s],i=o.reach+(e.elite?.22:0),n=Re(this.p,e.pos),a=$(this.p.y-e.pos.y);if(this.isDead||a>2.5||n>i||$(Oe(uo(e.pos,this.p)-e.a.yaw))>o.arc+.13||!ca(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(m0(this.p,1.86),"无隙","parry"));return}const c=this.guard&&$(Oe(uo(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,f=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let h=H(2,Math.round(r8[e.kind]*f*l*98/(98+b4(this.s))));if(c&&this.parry>0){e.guard=ee(e.maxGuard,e.guard+H(25,o.poise*2.21)*dl(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=ee(V0(this.s),this.s.mp+8),this.armor=H(0,this.armor-22),this.energy=ee(Zs(this.s),this.energy+18),this.e.damage(m0(this.p,1.84),"卸势","parry"),e.contact.meet("parry"),this.deflect=.127,this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=o.poise*(c?.68:1),this.latest=2.86,c?(this.energy=H(0,this.energy-12*l),this.fatigue=.71,h=Math.round(h*.234),e.contact.meet("clash")):this.e.cue("hurt",m0(this.p,1.11)),this.s.hp=H(0,this.s.hp-h),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(m0(this.p,1.42),String(h),"hurt"),this.s.hp<=0){this.die();return}this.armor>=ba(this.s)||c&&this.energy<.5?(this.armor=ba(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43),c?this.give.set(k(e.a.yaw)*.135,0,-F(e.a.yaw)*.135):this.c.move(this.p,k(e.a.yaw)*.341,-F(e.a.yaw)*.341,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const o=e.a,i=e.distance=Re(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){o.model.visible=!1;return}if(i>64&&e.state!=="lost"&&!e.aggro){o.model.visible=!1;return}o.model.visible=!0,e.clock+=t,e.alert=H(0,e.alert-t),e.cooldown-=t,o.hit=H(0,o.hit-t*6.4);const n=E(e.clock/H(.001,e.duration)),a=Re(e.pos,e.spawn),c=uo(e.pos,this.p),l=$(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=H(0,e.guard-t*(e.elite?6.4:10)));let f=0,h=o.yaw,d="idle",p=0;if(o.steel=pe(o.steel,0,5,t),o.guard=0,e.state==="lost"){o.action("death",n),o.opacity=1-q(.67,1,n),o.speed=0,o.pose(t),n>=1&&(e.active=!1,o.model.visible=!1);return}switch((!s||i>28||a>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&i<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),!e.boss&&!Te(this.s,"combat")&&this.prefs.help&&(St(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(m0(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":h=o.yaw,o.yaw=e.index*1.23%W+k(this.time*.41+e.index)*.39;break;case"return":{h=uo(e.pos,e.spawn),o.yaw=Xs(o.yaw,h,8.5,t),f=3.1,(a<.46||e.clock>7)&&(e.reset(this.c,this.prefs),f=0);break}case"hunt":{const m=e.seq%3===2,g=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);h=c,o.yaw=Xs(o.yaw,c,8.65,t),e.wait=H(0,e.wait-t),i>(g?4.16:m?2.38:1.926)||l>1.66?f=a8[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&$(Oe(o.yaw-c))<.495?(e.attack=g?"lunge":m?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(m?1.47:g?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",m0(e.pos,1.6),m?1.3:.75)):e.wait>.04&&(h=c+(i<1.57?C:C*.51)*(e.index%2?1:-1),f=.86,o.guard=e.elite?.41:0);break}case"wind":o.yaw=Xs(o.yaw,c,4.61,t),d=e.attack,p=e.preparation*n,o.steel=k(C*n*.61)*.89,n>=1&&e.start("attack",e.swingTime);break;case"attack":{const m=ko[e.attack];d=e.attack,p=B(e.preparation,1,n),h=o.yaw,n<.43&&i>1.04&&(f=e.attack==="lunge"?5.13:1.06),p>m.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,o),this.receive(e)),n>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*F(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":d="impact",p=n,n>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":d="break",p=n,n>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const u=e.state==="attack"?23:13;e.vx=pe(e.vx,f*k(h),u,t),e.vz=pe(e.vz,-f*F(h),u,t),ce(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),i<.88&&l<1.58&&this.c.move(e.pos,-k(c)*(.879-i),F(c)*(.879-i),.325),o.speed=ce(e.vx,e.vz),o.drive=F(h-o.yaw),o.side=k(h-o.yaw),o.action(d,p),o.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const o=E(t.time/t.duration);if(this.hero.action(t.kind,o),Lc(t.kind)){const n=t.kind,a=ko[n],c=t.lock?Re(t.lock.pos,this.p):99,l=Ne(t.x,-t.z);this.hero.yaw=t.startYaw+Oe(l-t.startYaw)*q(0,.147,o);const f=n==="heavy"||n==="finish"?.282:.086,h=f>.2?.66:.604,d=ee(H(0,c-.938),t.advance*(Cc(f,h,o)-Cc(f,h,s))),p=H(1,Math.ceil(d/.155));for(let u=0;u<p;u++)this.c.move(this.p,t.x*d/p,t.z*d/p);this.hero.movement.shortenCut(this.hero,t.advance*Cc(f,h,o)),o>=a.hit&&!t.hit&&(t.hit=!0,this.hitTest(n,t)),n==="burst"&&o>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(o>.47&&!t.hit){t.hit=!0;const n=this.s,a=n.hp,c=ml(n),l=i2[n.quick];if(!n[l])return;n[l]--,n.hp=ee(Jt(n),n.hp+Math.round(Jt(n)*c.hp*ul(n))),n.mp=ee(V0(n),n.mp+c.mp),this.spark(c.qi),this.e.damage(m0(this.p,1.69),n.hp>a?"+"+Math.round(n.hp-a):jo[n.quick],"heal"),this.e.cue("drink",m0(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const n=Cl(o)-Cl(s),a=H(1,Math.ceil(n/.168));this.hero.yaw=this.hero.movement.facing(o);for(let c=0;c<a;c++)this.c.move(this.p,t.x*n/a,t.z*n/a);o>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){o>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const i=o>.811&&Lc(t.kind)&&this.queue>0&&this.buffer==="attack";(o>=1||i)&&(this.current=null,t.kind==="break"&&(this.armor=0),i&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,o=this.cam,i=this.hero,n=!i.airborne,a=k(o.yaw),c=F(o.yaw),l=s.moveX*c+s.moveZ*a,f=s.moveX*a-s.moveZ*c,h=ce(l,f);(h<.038&&i.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),i.intent=h>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const d=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||d&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||d&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=l,this.evadeZ=f),this.dodgeBuffer>0){const p=h>.1;this.roll(p?l:this.evadeX,p?f:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,i.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&Lc(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,i.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(h>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,i.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const p of["attack","art","burst","spell","heal","heavy"])s.hit(p)&&(this.buffer=p,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const p=this.buffer;this.buffer="",this.queue=0,p==="attack"&&this.swing("light"),p==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),p==="spell"&&this.swing("spell"),p==="burst"&&this.swing("burst"),p==="heal"&&this.heal(),p==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(i,0,i.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),i.action("heavy",q(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const p=E(this.heavyTime/.9),u=i.phase;this.heavyTime=0,i.action("idle",0),this.swing("heavy",p),this.current&&this.current.kind==="heavy"&&(this.current.time=u*ko.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=In,i.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),i.speed=pe(i.speed,0,21,e),this.motion(e);else{const p=this.c.water(this.p.x,this.p.z)>this.p.y+.136,m=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,g=h>.167&&(m||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,v=H1.walk*ee(1,h*2.11),b=this.strolling?v:B(v,H1.jog,q(.409,.944,h)),y=ee(1,h*1.39),w=(this.heavyTime>0?1.2*y:this.guard?1.92*y:g?H(b,H1.sprint*y):b)*(p?.66:1),z=h>.025?1/h:0;g&&n&&(this.energy=H(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const S=i.airborne?3.55:h>.03?14.7:20;this.velocity.x=pe(this.velocity.x,l*z*w,S,e),this.velocity.z=pe(this.velocity.z,f*z*w,S,e);const M=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,j=M?uo(this.p,M.pos):this.guard||this.heavyTime>0?this.cam.yaw:h>.01?Ne(l,-f):i.yaw;i.yaw=i.movement.steer(i,j,!!M||this.guard,e);const T=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,i.airborne);const A=Re(T,this.p);this.distance+=A,i.speed=pe(i.speed,ee(7.2,A/H(1e-4,e)),18,e);const P=Ne(this.velocity.x,-this.velocity.z)-i.yaw;i.drive=F(P),i.side=k(P)}if(i.airborne){this.p.y+=e*(this.fall-.5*ra*e),this.fall-=ra*e;const p=this.c.support(this.p.x,this.p.z);if(this.p.y<=p){this.p.y=p,i.airborne=!1;const u=this.lastGround.y-p;if(u>5.7)if(u>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const m=ee(this.s.hp-1,Math.round((u-5.2)*8));this.s.hp-=H(0,m),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}i.fallSpeed=this.fall,i.guard=this.guard?1:0,i.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=H(0,this.freeze-e),this.slow=H(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=H(0,this.queue-s),this.guardBuffer=H(0,this.guardBuffer-s),this.jumpBuffer=H(0,this.jumpBuffer-s),this.dodgeBuffer=H(0,this.dodgeBuffer-s),this.tired=H(0,this.tired-s),this.grace=H(0,this.grace-s),this.comboGap=H(0,this.comboGap-s),this.fatigue=H(0,this.fatigue-s),this.parry=H(0,this.parry-s),this.artCD=H(0,this.artCD-s),this.spellCD=H(0,this.spellCD-s),this.drinkCD=H(0,this.drinkCD-s),this.latest=H(0,this.latest-s),this.autoStow=H(0,this.autoStow-s),this.tipTimeout=H(0,this.tipTimeout-e),this.damage=H(0,this.damage-e*1.18),this.idleJump=H(0,this.idleJump-s),t.hit=H(0,t.hit-s*5),t.steel=pe(t.steel,(this.s.weapon==="river"?.21:0)+E(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const i of this.all)i.active&&i.spec.zone===this.zone&&(i.distance=Re(this.p,i.pos),i.aggro&&i.hp>0&&(this.threatened=!0));if(this.give.lengthSq()>1e-9){const i=1-Math.exp(-24*s);!this.current&&!t.airborne&&this.c.move(this.p,this.give.x*i,this.give.z*i,.359),this.give.multiplyScalar(this.current||t.airborne?0:1-i)}this.isDead?this.motion(s):this.move(s,e);for(const i of this.all)this.think(i,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=ee(Zs(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=H(0,this.armor-s*18)),this.s.mp=ee(V0(this.s),this.s.mp+s*(this.threatened?.63:1.97)),this.deflect>0&&!this.current?(t.guard=Math.max(t.guard,q(0,.1,this.deflect)),this.deflect=H(0,this.deflect-s)):this.deflect=0,t.pose(s);for(const i of this.all)i.active&&i.contact.update(i,t,s,this.e,e);const o=t.movement.contact();if(o&&!t.airborne){const i=t.socket(o==="R"?"footR":"footL",x(0,-.096,-.047)),n=this.c.water(i.x,i.z)>i.y+.043;this.e.cue(n?"splash":"step",i,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const th={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},sh={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function r0(r){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(sh[r]||th[r]||th.ring)+'" '+(sh[r]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const sn={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},jt=(r,e)=>e?(r%e+e)%e:0,W0=r=>r?" paper":"",Ae=(r,e,t="",s=!0,o="")=>'<button data-act="panel" data-id="'+r+'" class="'+t+'" '+(s?"":"disabled ")+(o?'aria-label="'+o+'" title="'+o+'"':"")+">"+e+"</button>",S0=r=>'<div class="gold-line">'+r+"</div>",Ta=(r,e="")=>'<section class="lacquer '+e+'">'+r+"</section>",on=(r,e)=>r.toFixed(e).replace(/\.0+$/,""),_f=(r,e)=>"<kbd>"+r+"</kbd>"+e;function Ts(r,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+r%4*100/3+"% "+Math.floor(r/4)*100/3+'%"></i>'}const oh={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},ls=r=>oh[r]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+oh[r]+'"/></svg>':r0(r),ih={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},Xf=r=>r in ih?Ts(ih[r],"bronzes"):ls(r),Ar=r=>Ts(r,"marks"),Kf=r=>Ae("goArts",'<span class="coin">'+u4(r)+"</span><small>可用技能点</small>","talents-left");function c8(r,e,t,s){const o=Object.keys(sn).map((n,a)=>Ae("tab-"+n,sn[n],"folio-tab"+W0(n===e),!t||n===e)).join(""),i=(n,a,c)=>'<span title="'+a+'" aria-label="'+a+" "+c+'">'+Xf(n)+c+"</span>";return'<header class="folio-nav"><div>'+Ae("prev",s?"LB":"[","turn",!t,"上一页")+o+Ae("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+i("spirit","修为",r.xp)+i("ingot","铜钱",r.copper)+i("stone","灵晶",r.crystals)+i("circle","精魄",r.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+sn[e]+"</div>"}function Bl(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(r,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function Zf(r,e,t){let s="";for(let o=0;o<8;o++){const i=(o+.1)*Math.PI/4;let n="M"+r+" "+e;for(let a=1;a<=13;a++){const c=Math.sin(a*221+o*379)*9;n+="L"+(r+Math.cos(i)*t*a/13+c)+" "+(e+Math.sin(i)*t*a/13+Math.sin(c)*6)}s+='<path d="'+n+'" style="animation-delay:-'+o/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const l8={square:"一树红枫，半村炊烟。",well:"井底有风，水向北流。",smith:"炉火未熄，砧上犹有余温。",peaks:"云压松腰，石隙飞出三重白练。",falls:"潭烟生处，水声里藏着人声。",bridge:"桥上青苔，年年漫过旧凿痕。",flowers:"花潮从山脊一路漫到桥头。",valley:"两溪在此相逢，一同跌入深谷。",bamboo:"竹影过阶，隔断了村里的锤声。",brook:"过木桥，溯溪可入深山。",road:"松枝探出山门，像在等人归来。",walk:"碎石落了半晌，才传来回声。",rope:"一桥系两山，白鸟掠过深峡。",under:"逆流而上，石中有剑，名曰照水。"},h8=`
 <section id="arrival" class="badge-zone" aria-live="polite" aria-atomic="true" hidden>
  <span id="area-name"></span>
  <span id="seal-name" aria-hidden="true">石井村</span>
  <span id="area-verse"></span>
 </section>
 <aside id="chart-note" hidden></aside>`,f8={id:"under",name:"地下暗河"},Dc=5.77;class d8{node;note;key="";focus="";age=0;exit=0;clock=0;dwell=0;patience=0;state="waiting";shown=new Map;reward=0;name="村心广场";constructor(e){this.node=e.querySelector("#arrival"),this.note=e.querySelector("#chart-note")}reset(){this.key=this.focus="",this.state="waiting",this.age=this.clock=this.dwell=this.patience=this.reward=0,this.shown.clear(),this.node.hidden=this.note.hidden=!0}discover(e){this.reward=3.92,this.note.textContent="山川志　"+e+" / "+Ze.length+"　　修为 +12"}begin(e){const t=this.node;this.age=this.exit=0,this.focus=e,this.state="showing",this.shown.delete(e),t.querySelector("#area-name").textContent=this.name,t.style.setProperty("--chars",String(this.name.length)),t.querySelector("#seal-name").textContent=e==="under"?"井下":"石井村",t.querySelector("#area-verse").textContent=l8[e],t.hidden=!1}update(e,t,s,o){const i=e.zone==="under"?f8:(s?Ze.find(a=>a.name===s):void 0)??Ni(e.p.x,e.p.z);this.name=i.name,this.clock+=t,this.key!==i.id&&(this.key=i.id,this.dwell=0,this.patience=0,this.state!=="showing"&&(this.state="waiting")),this.dwell+=t;const n=e.threatened||o;if(this.state==="waiting"&&this.dwell>=(s?.111:.408)&&(this.clock-(this.shown.get(i.id)??-30)<16.5?this.state="done":n?(this.patience+=t)>9.1&&(this.state="done"):this.begin(i.id)),this.state==="showing"){const a=this.key!==this.focus&&this.dwell>.314;this.age+=t,(this.exit>0||a||n)&&(this.exit+=t*(n?3.64:1.18));const c=this.node,l=ee(this.age,Dc),f=q(0,1.35,l)*(1-q(3.942,Dc,l))*(1-q(0,1,this.exit)),h=q(.409,1.834,l);c.style.opacity=f.toFixed(4),c.style.setProperty("--words",h.toFixed(4)),l>=1.06&&this.exit===0&&!this.shown.has(this.focus)&&this.shown.set(this.focus,this.clock),(l>=Dc||this.exit>=1)&&(c.hidden=!0,this.state=this.key===this.focus?"done":"waiting")}this.reward>0&&(this.reward-=t,this.note.hidden=this.reward<=0,this.note.style.opacity=String(q(0,.976,this.reward)*q(3.92,3.256,this.reward)))}}const we=(r,e=document)=>e.querySelector(r),g0=(r,e)=>{r.hidden===e&&(r.hidden=!e)},os=(r,e)=>{r.textContent!==e&&(r.textContent=e)};function Yo(r,e){const t=we("#"+r),s=E(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const nh={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},y2=r=>r in nh?Ar(nh[r]):r0(r),_o=(r,e,t,s="")=>'<button data-key="'+r+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+y2(e)+"</span></button>",mo=(r,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+r+'"><span>'+y2(e)+"</span></button>",p8=()=>`
 <div id="hud" class="hud">
  ${h8}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${mo("heal","heal","饮药 · T","top")}
    ${mo("pack","pack","行囊 · B","west")}
    ${mo("map","map","舆图 · M","east")}
    ${mo("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${mo("spell","spell","流泉诀 · Z","top")}
    ${mo("heavy","heavy","重击 · K","west")}
    ${mo("guard","guard","卸势或防御 · Q","east")}
    ${mo("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${r0("flame")+r0("spring")+r0("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${_o("art","art","剑技 · F","round skill")}
    ${_o("draw","sword","收剑或拔剑 · V","round")}
    ${_o("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${_o("jump","jump","跳跃 · 空格","round aux-jump")}
     ${_o("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${y2("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${r0("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${_o("pause","menu","暂歇 · Esc")} ${_o("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${r0("circle")}<span>已存档</span></div>
 </div>`,u8=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class m8{constructor(e,t,s,o,i){this.r=e,this.i=t,this.battle=s,this.prefs=o,this.e=i,we("#app").insertAdjacentHTML("beforeend",p8()),this.root=we("#hud"),this.arrival=new d8(this.root);const n=s.all.length;we("#enemy-ui").innerHTML=u8().repeat(n),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const a of this.keyStates)t.bindButton(a,a.dataset.key);t.joystick(we("#walkpad"),we("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),i.onTip=a=>this.tip(a),i.onImpact=a=>this.impact(a)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;arrival;lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;get siteName(){return this.arrival.name}touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.arrival.reset(),this.lastGoal="",we("#impact-ui").replaceChildren(),we("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,we("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle;if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const o=Ys(e),i=e.pin?"前往标记处":o.goal,n=we(".quest-tag");g0(n,(this.prefs.tracking||this.guideTime>0)&&!!i&&!s.pending?.elite),i!==this.lastGoal&&(this.lastGoal=i,we("#quest-goal").textContent=i);const a=tr(e);os(we("small",n),a&&this.guideTime>0?Math.round(Re(s.p,a))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=H(t.hp,pe(this.lastHP,t.hp,3.2,e)),Yo("life",t.hp/Jt(t)),Yo("old-life",this.lastHP/Jt(t)),Yo("mana",t.mp/V0(t)),Yo("energy",s.energy/Zs(t)),Yo("armor",s.armor/ba(t));const o=s.threatened||s.hero.armed;this.root.classList.toggle("combat",o),this.root.classList.toggle("low-life",t.hp/Jt(t)<.29),this.root.classList.toggle("empty",!pl(t)),g0(we("#player-poise"),s.armor>0),g0(we("#breath"),s.energy<Zs(t)-.1||o);const i=t.charge>=99.9,n=we("#ultimate");n.classList.toggle("full",i),g0(n,o||i),n.style.setProperty("--stock",t.charge*3.6+"deg");const a=we("#stats");os(a,o?Math.ceil(t.hp)+" / "+Jt(t):""),os(we("#doses"),""+pl(t));const c=(d,p)=>{const u=we(d);u.classList.toggle("cooling",p>.08),u.setAttribute("data-time",p>0?p.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,f=s.hero.phase,h={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>f){const d=this.keyStates.find(p=>p.dataset.key===h[l]);d&&(d.getAnimations().filter(p=>p.id==="ink-impact").forEach(p=>p.cancel()),d.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=f,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",E(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),we("[data-key=guard]").classList.toggle("blocking",s.guard),we("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),we(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const o=t.project(this.r.cam);return $(o.x)>1+s||$(o.y)>1+s||o.z>1||o.z<-1?!1:(e.style.left=50+o.x*50+"%",e.style.top=50-o.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,o]of e.all.entries()){const i=this.enemy[s];if(!o.active||o.hp<=0||o.distance>15||!o.aggro&&o.distance>8&&e.lock!==o){g0(i,!1);continue}o.elite&&o.aggro&&(t=o);const n=o.pos.clone();n.y+=o.elite?2.37:2.16,g0(i,this.anchor(i,n)),i.classList.toggle("locked",e.lock===o);const a=o.timeToHit,c=Number.isFinite(a);if(i.classList.toggle("red",c),c){const l=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);i.classList.toggle("imminent",a<l),i.style.setProperty("--tell",String(E(a/.64).toFixed(3)))}i.classList.toggle("exposed",o.state==="exposed"),os(we("div",i),o.state==="exposed"?"破势":o.elite&&o.aggro?"":o.spec.name),we("b",i).style.setProperty("--ratio",o.hp/o.maxHp*100+"%"),we("em",i).style.setProperty("--ratio",o.guard/o.maxGuard*100+"%"),g0(we("b",i),!o.elite||!o.aggro),g0(we("em",i),!o.elite||!o.aggro)}g0(we("#boss-hp"),!!t),t&&(os(we("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),Yo("boss-v",t.hp/t.maxHp),Yo("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,g0(we("#saving"),this.saveTime>0);const t=we("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",os(we("b",t),s.text),os(we("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(E(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const o=this.impacts[s];if(o.t+=e,o.t>=1.03){o.el.remove(),this.impacts.splice(s,1);continue}const i=o.at.clone();i.y+=o.t*.846,g0(o.el,this.anchor(o.el,i)),o.el.style.opacity=String(E((1-o.t)*2.73)),o.el.style.transform="translate(-50%,-50%) scale("+(1+.39*k(ee(1,o.t*5.1)*C))+")"}}prompt(e){const t=we("#interact"),s=e?.label||"";g0(t,!!s),s&&os(we("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(os(we("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=we("#route-arrow"),o=tr(e),i=!!o&&Re(t.p,o)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(g0(s,i),!i||!o)return;const n=o.x,a=o.z,c=t.c.support(n,a)+2.23,l=Oe(Ne(n-t.p.x,t.p.z-a)-t.cam.heading),f=x(n,c,a).project(this.r.cam),h=f.z>1||$(f.x)>.85||$(f.y)>.77;s.classList.toggle("clipped",h);const d=f.z>1?Math.sign(l)*.84:E(f.x,-.84,.84),p=f.z>1?.16:E(f.y,-.55,.74);s.style.left=50+d*50+"%",s.style.top=50-p*50+"%",we("b",s).style.transform=h?"rotate("+l+"rad)":"",os(we("span",s),Math.round(Re(t.p,o))+" m")}update(e,t,s){const o=this.battle.s,i=e==="play"&&!this.hidden;if(g0(this.root,i),e==="play"&&this.arrival.update(this.battle,t,this.vista,this.toastTime>0||this.hints.length>0),!i)return;this.uxTime+=t,this.names(o,t),this.gauges(t,o),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(o);let n="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const a=this.prefs.sprint==="hybrid",c=a?"轻按 Shift":"L",l=a?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",f=this.i.gamepad;this.battle.lock&&this.uxTime<119?n=f?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?n=f?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+c+"  闪避":this.uxTime<11?n=f?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+l+"　·　E  互动":this.uxTime<18&&(n=f?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}n!==this.lastHelp&&(os(we("#hint"),n),this.lastHelp=n)}}const zt=(r,...e)=>({who:r,lines:e,options:[]}),$0="林铁匠",Q0="林洛",k1="姜婆婆",Li="阿芷",Rc="顾山",z1="白衣客";function g8(r,e){if(r==="father"){if(e.chapter===0){const s=zt(r,[$0,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[Q0,"这是……我爹的字？","surprise"],[$0,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[$0,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[Q0,"我去找他们。","resolve"],[$0,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[$0,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=zt(r,[$0,"已经平息了"+["零","一","两","三"][J1(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=zt(r,[Q0,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[$0,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[$0,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[Q0,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[$0,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=zt(r,[$0,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(r==="aunt"){if(Te(e,"salve"))return zt(r,[k1,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=zt(r,[k1,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=zt(r,[k1,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[k1,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(r==="seller"){if(Te(e,"letterDone"))return zt(r,[Li,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(Te(e,"answer")){const s=zt(r,[Li,"他回信了？这人，连字也不肯多写两个。","surprise"],[Li,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=Te(e,"letter")?zt(r,[Li,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):zt(r,[Li,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[Li,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[Te(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(r==="hunter"){if(Te(e,"letter")&&!Te(e,"answer")){const t=zt(r,[Rc,"花都压扁了，倒还很香。她是不是又催我回去？"],[Q0,"只说这几天村里不太平，叫你当心。"],[Rc,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return zt(r,[Rc,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(r==="guide"){if(e.chapter===4){const t=zt(r,[z1,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[Q0,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[z1,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[z1,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[Q0,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return zt(r,[z1,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return r==="memory"?zt(r,[Q0,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[Q0,"您说炉子响一声，就离天亮近一点。","grief"],[Q0,"爹，我回来了。","grief"]):r==="record"?zt(r,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):r==="gate"?zt(r,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):r==="ashes"?zt("ashes",[Q0,"爹！","urgent"],[$0,"别回头。剑……握稳了。","urgent"],[$0,"炉边的饭，记得趁热吃。","grief"]):zt(r,[Q0,"山外起风了。"])}const v8=`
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
}`,b8=`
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
}`,y8=Dt+`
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
}`;function Jf(r,e,t){const s=new As(1,1,168,10),o={value:0},i={value:0},n={value:x()},a=d=>{const p=new B0;for(let u=0;u<3;u++){const m=new vt(s,new Pe({side:nt,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:o,uSkill:i,uEnd:n,uBand:{value:u}},vertexShader:d?b8:v8,fragmentShader:y8}));m.frustumCulled=!1,m.renderOrder=14,p.add(m)}return p.visible=!1,r.add(p),p},c=a(!1),l=a(!0);let f=!1;const h=x();return()=>{const d=e.phase,p=e.mood,u=p==="burst"||p==="wheel";if(c.visible=u&&d>.238&&d<.948,l.visible=p==="spell"&&d>.167&&d<.608,c.visible&&(c.position.copy(e.pos),c.position.y+=1.037,c.rotation.y=-e.yaw,o.value=E((d-.238)/.71),i.value=p==="burst"?1:0),!l.visible){f=!1;return}const m=t.current?.lock;f||(h.copy(e.socket("handL")),f=!0,n.value.set(12.81*k(e.yaw),.231,-12.81*F(e.yaw))),l.position.copy(h),m&&(n.value.subVectors(m.pos,h),n.value.y+=1.173),o.value=E((d-.167)/.441),i.value=2}}function x8(){const r=[],e=[];for(let s=0;s<=9;s++){const o=s/9;for(let i=-3;i<=3;i++){const n=i/3,a=n*(.019+.301*Math.sin(Math.PI*o*.838)**.73),c=-.5+o-.124*o**8*n**4-.128*o**12*(1-Math.abs(n))**3-.035*n*o**6;r.push(c,.179*n*n*(.38+.62*o)+.059*Math.sin(o*5.92+n)-.092*Math.sin(o*3.14),a);const l=r.length/3-1;s&&i>-3&&e.push(l-8,l-1,l,l-8,l,l-7)}}const t=new e0;return t.setAttribute("position",new c0(r,3)),t.setAttribute("rib",new c0(new Float32Array(r.length),3)),t.setIndex(e),t.computeVertexNormals(),t}function w8(){const r=[],e=[],t=[];function s(c,l,f,h,d,p=1){r.push(c,l,f),t.push(h,d,p)}const o=-.051;function i(c){const l=(c+.5)*.735,f=[.127,.122,.098,.074][he($(c+.5))];return[F(l)*f,k(l)*f]}for(let c=-3;c<=3;c++){const l=c*.735,f=$(c),h=[.594,.51,.371,.216][f]*(1-.007*c),d=[.102,.095,.074,.043][f],p=F(l),u=k(l),m=.016+.035*F(4.312*c),g=r.length/3;s(o,.013,0,0,0);for(let b=0;b<4;b++){const y=[0,.409,.602,.824][b]+(f===3?.142:f===2?.061:0)*(4-b)/3;for(let z=-1;z<=1;z++){let S,M,j;if(b===0&&z){const A=i(c+(z===-1?-1:0));S=A[0],M=A[1],j=(S*p+M*u)/h}else{j=b===0?[.203,.216,.242,.323][f]:y;const A=[0,1,.714,.393][b],P=d*A*z*(1+.081*k(2*b-4*c))+.028*j*j*k(c-1.89);S=p*h*j-u*P,M=u*h*j+p*P}const T=.014+.063*M*M+m*j*j+.013*k(7.41*j-c*.98)*j+.024*z*z*k(C*j);s(S+o,b===0&&z?.025:T,M,j,z)}const w=g+1+b*3;for(let z=w;z<w+2;z++)b?e.push(z-3,z,z+1,z-3,z+1,z-2):e.push(g,z,z+1)}const v=.028*k(c-1.89);s(p*h+o-u*v,.038+m,u*h+p*v,1,0),e.push(g+10,g+13,g+11,g+11,g+13,g+12)}const n=r.length/3;for(let c=0;c<=6;c++){const l=c/6,f=o+.022-.462*l,h=.056*l*l-.021*k(l*C);for(let d=-1;d<=1;d++)s(f,.013+.027*k(l*C)+.014*l+.007*(1-d*d),h+d*(.012-.005*l),l,d,-1);if(c)for(let d=n+3*c;d<n+3*c+2;d++)e.push(d-3,d+1,d,d-3,d-2,d+1)}const a=new e0;return a.setAttribute("position",new c0(r,3)),a.setAttribute("rib",new c0(t,3)),a.setIndex(e),a.computeVertexNormals(),a}function ah(r){const e=r?w8():x8(),t=Array.from(e.index.array),s=t.length;let o=s;for(const i of[!1,!0]){if(r){for(let n=0;n<98;n+=14){const a=i?[1,4,13,6,3]:[1,4,7,13,9,6,3];for(let c=1;c<a.length;c++)t.push(n,n+a[c-1],n+a[c])}i||t.push(98,100,107,100,109,107,107,109,116,109,118,116)}else{const n=i?[0,3,6,9]:[0,2,4,6,8,9],a=i?[0,3,6]:[0,2,3,4,6];for(let c=1;c<n.length;c++)for(let l=1;l<a.length;l++){const f=n[c-1]*7,h=n[c]*7,d=a[l-1],p=a[l];t.push(f+d,h+d,h+p,f+d,h+p,f+p)}}i||(o=t.length)}return e.setIndex(t),{shape:e,ranges:[[0,s],[s,o-s],[o,t.length-o]]}}const k8=`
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
`,z8=Dt+fs+`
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
`;function Xo(r,e){const t=r*r+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-H(0,he((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:Zh(r,e)+.009}const S8=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],M8=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function j8(r){const e=te(6732),t=[],s=[],{r:o}=r,i=new Set,n=new Pe({name:"落英 · 枫叶",uniforms:o.uniforms,vertexShader:k8,fragmentShader:z8,side:nt,vertexColors:!1}),a=[ah(!1),ah(!0)],c=D=>{const{x:U,z:Q}=D,I=Xo(U,Q),K=Ye(U,Q);D.liquid=K>I,D.fall=D.liquid?K:I+.003+.008*D.seed,D.liquid?D.pitch=D.roll=0:(D.pitch=Math.atan2(Xo(U+.047,Q)-Xo(U-.047,Q),.094),D.roll=Math.atan2(Xo(U,Q-.047)-Xo(U,Q+.047),.094)),D.y=D.fall,D.dy=D.dx=D.dz=0,D.air=!1,D.vortex=0,D.spin=0,D.rest=0,D.age=0},l=(D,U)=>{D.x=D.homeX,D.z=D.homeZ,D.air=!0,D.age=D.rest=0,D.y=U+.9+3.1*e(),D.dx=.13+e()*.5,D.dz=e()*.46-.31,D.dy=-.43-e()*.613,D.pitch=e()*C,D.roll=e()*C,D.spin=e()*4+2.8,D.vortex=0};function f(D,U,Q,I,K,Z=!1,X=!1){const se=[],oe=ve(D,U),{shape:ie,ranges:ae}=a[Z?1:0],ne=new nn;ne.setIndex(ie.index);for(const ue of["position","normal","rib"])ne.setAttribute(ue,ie.getAttribute(ue));const re=new Ad(new Float32Array(Q*8),8);re.setUsage(Gt),ne.setAttribute("atSize",new j2(re,4,0)),ne.setAttribute("spin",new j2(re,4,4));const le=new hs(new Float32Array(Q*4),4);ne.setAttribute("ink",le);const me=new vt(ne,n);me.name=Z?"红枫 · 落叶":"桃花 · 落英",me.renderOrder=3,me.frustumCulled=!1,me.visible=!1,o.effects.add(me);const ye=Z?S8:M8,be=new mt,ge=oe+K;for(let ue=0;ue<Q;ue++){const De=e()*W,Le=!X&&ue%12===1,Se=(Le?.31+e()*.37:.073+e()**.83)*I,ze=D+Se*F(De)+(Z?-.81:0),Me=U+Se*k(De);if(ze**2+Me**2<1.55**2||Z&&(ze>10||Me<-6.3)||!Le&&Ut(ze,Me)>1.37)continue;const Ve=e(),ke={x:ze,z:Me,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*W,roll:0,pitch:0,size:(Z?.076:.041)*(1+Ve),seed:Ve,homeX:ze,homeZ:Me,age:0,rest:0,sky:Le,air:!1};c(ke),Le&&(l(ke,ge),ke.y=B(ke.fall,ke.y,e())),be.set(ye[he(e()*ye.length)]).multiplyScalar((.74+e()*.54)*(Z?.871:1.19)),le.setXYZW(se.length,be.r,be.g,be.b,e()),se.push(ke)}if(!X){const ue=se[0];ue.sky=!0,ue.air=!1,ue.rest=20,ue.size=Z?.103:.057,i.add(ue),Z&&le.setXYZ(0,1.11,.115,.021)}ne.instanceCount=se.length,t.push({x:D,y:ge,z:U,reach:I,ranges:ae,leaves:se,mesh:me,data:re,catchment:X?0:I*.832})}f(an.x,an.z,1640,7.93,3.38,!0),f(Oi.x,Oi.z,2140,10.72,3.21);for(const[D,U,Q]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])f(D,U,Math.round(52*Q),Q,Q*.4);for(const[D,U]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])f(D,U,324,7.4,0,!1,!0);const h=x(),d=x(),p=x(),u=x(),m=x(),g=new Fe;let v,b=0,y=0,w=0,z=0;function S(){const D=r.actor,U=D.pos;let Q=-1,I=1;for(let ie=0;ie<t.length;ie++){const{x:ae,z:ne,catchment:re}=t[ie];if(!re)continue;const le=ce(ae-U.x,ne-U.z)/re;le<I&&(I=le,Q=ie)}if(Q<0)return;const{leaves:K,y:Z}=t[Q];d.set(-.221,1.325,-.516).applyQuaternion(D.model.quaternion).add(U);const X=p.set(-.664,2.892,-.768).applyQuaternion(D.model.quaternion).add(U);let se=1.15,oe;for(let ie=1;ie<K.length*.48;ie++){const ae=K[ie];if(!ae.sky||!ae.air||ae.vortex>.1||ae.y-U.y<2.27||ae.size>(Q===0?.111:.064))continue;const ne=ce(X.x-ae.x,(X.y-ae.y)*.86,X.z-ae.z);ne<se&&(se=ne,oe=ae)}return oe||(oe=K[0],l(oe,Z),oe.x=X.x,oe.y=X.y,oe.z=X.z),v=oe,h.set(v.x,v.y,v.z),u.set(v.dx,v.dy,v.dz).clampLength(0,1.53),b=v.theta,y=Oe(v.pitch),w=Oe(v.roll),z=v.age,Q===0?"maple":"peach"}function M(D){const U=v;if(!U)return;const Q=r.actor,I=Q.movement.repose.palm,K=I.time;if(I.active&&["photo","menu","options","album","help","confirm"].includes(r.mode))return;if(!I.active||K>=Rf||r.zone!=="surface"||r.mode!=="play"){if(z>=Ui){const re=U.sign;U.dx+=.427+.18*re,U.dy=H(.29,U.dy*.42+.71),U.dz-=.22,U.vortex=.185,U.spin=3.94}v=void 0;return}const Z=E(K/Ui),X=k(C*Z)**2,se=Z*Z*(3-2*Z),oe=Ui*Z*(1-Z)**2,ie=q(.72,1,Z),ae=cm(Q,I.kind==="peach");p.copy(d).lerp(ae,ie),p.lerp(h,1-se).addScaledVector(u,oe),p.x+=X*(.127+.203*k(8.63*Z+U.seed)),p.z+=X*(.12*F(10.22*Z+U.seed)-.068),p.y+=.923*Z*Z*(1-Z)+X*.082*k(12*Z),K>Ui&&(p.y+=.008*k(C*E((K-Ui)/.135))),m.set(1,0,0).applyQuaternion(Q.b.handL.getWorldQuaternion(g));const ne=q(.32,1,Z);U.pitch=B(y+.573*X*k(9.43*Z),-Math.asin(E(m.x,-1,1)),ne),U.roll=B(w-.49*X*F(12.51*Z),Math.atan2(m.z,m.y),ne),U.theta=b+U.sign*(Z*(2-Z)*2.63+X*.238),D>0&&(U.dx=E((p.x-U.x)/D,-1.7,1.7),U.dy=E((p.y-U.y)/D,-2.2,1.4),U.dz=E((p.z-U.z)/D,-1.7,1.7)),U.x=p.x,U.y=p.y,U.z=p.z,U.age+=D,z=K}const j=x(),T=x(),A=x(),P=x();let L=-1,R=0,V=0;function O({name:D,at:U,power:Q,actor:I}){if(r.zone!=="surface")return;const K=I||r.actor,Z=D==="step"||D==="jump"||D==="land"||D==="splash",X=D==="dodge",se=D==="swing"||D==="strong"||D==="skill"||D==="burst"||D==="spell"||D==="parry";if(!Z&&!X&&!se)return;const oe=Z?D==="step"?.49:.96:X?1.67:D==="swing"?1.92:D==="strong"?2.48:3.98,ie=Z?D==="step"?.81*Q:1.14:X?2.1:D==="swing"?1.55:D==="strong"?2.23:2.91,ae=K.mood==="reverse"||K.mood==="finish"?-1:1;s.push({x:U.x,y:U.y,z:U.z,vx:k(K.yaw),vz:-F(K.yaw),radius:oe,power:ie,side:ae*(se?1.72:X?1.37:.24)})}function N(D,U,Q,I,K){I<=.058||(D.air=!0,D.vortex=H(D.vortex,.84*I),D.dx+=U*I,D.dz+=Q*I,D.dy=ee(4.82,H(D.dy,.35)+I*(1.32+D.seed*.94)),D.spin=ee(21,D.spin+I*(6.75+D.seed*5.9)),D.sign=K<0?-1:1,D.age=0)}function G(D,U,Q,I,K){const Z=D.seed;D.age+=Q;const X=D.theta;if(D.vortex>.006){const me=D.vortex*Q*(4.33+Z*7.91),ye=k(D.age*12+Z*W);D.dx+=me*(F(X)*.37-D.sign*k(X)*ye),D.dz+=me*(k(X)*.37+D.sign*F(X)*ye),D.dy+=me*(.46+ye*.53),D.vortex*=Math.exp(-5.67*Q)}const se=k(U*1.46+D.z*.25+D.x*.57)+.37*F(U*3.1+D.z*.73-.23*D.x),oe=F(U*5.21+Z*W+D.pitch*.32),ie=Q*(1.91+1.33*Z),ae=.33+1.12*K+.34*se;D.dx+=ie*(ae+.45*oe-D.dx),D.dz+=ie*(.24*se-.17+.73*k(U*3.9+D.x*1.5)-D.dz);const ne=D.dy>0?4.36+.97*Z:3.47+2.41*Z;if(D.dy-=Q*(ne+D.dy*(D.dy>0?.76:4.81+1.79*oe)),D.theta+=Q*D.spin*D.sign,D.spin+=Q*(2.07+2.17*Z-D.spin)*1.78,D.pitch+=Q*(1.99+oe*1.166+Z*1.06+D.vortex)*D.sign,D.roll+=Q*(1.24+se+k(D.age*6.19)),D.x+=D.dx*Q,D.y+=D.dy*Q,D.z+=D.dz*Q,D.y>D.fall+.28&&D.age<.54)return;const re=Xo(D.x,D.z),le=Ye(D.x,D.z);D.fall=H(re,le),D.y<=D.fall+.009&&D.dy<=0?((D.y<D.fall-.28||ce(D.x-D.homeX,D.z-D.homeZ)>13)&&(D.x=D.homeX,D.z=D.homeZ),c(D)):D.age>14&&(D.x=D.homeX,D.z=D.homeZ,c(D))}function Y(D){const U=r.actor,Q=U.pos,I=r.r.cam.position,K=r.time,Z=o.air.active,X=r.zone==="surface",se=D<=1e-4||L<0,oe=se?0:D;L=K;const ie=U.tip(-1.18,T),ae=U.mood,ne=U.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(ae),re=!se&&ne?ee(22,j.distanceTo(ie)/D):0;!se&&A.distanceToSquared(Q)<1.21?P.subVectors(Q,A).multiplyScalar(1/D):P.setScalar(0);const le=ee(16,P.length()),me=P.x/(le||1),ye=P.z/(le||1),be=ae==="dodge"||ae==="lunge"?1.53:.74,ge=E(1-Z.wet*.46-Z.frost*.81);oe&&v&&M(oe);const ue=U.mat.uniforms.uLeaf.value;v?ue.set(v.x,v.y,v.z,v.size):ue.w=0,R=V=0;const De=.5*o.sceneTarget.height*o.cam.projectionMatrix.elements[5];for(const Le of t){const{mesh:Se,leaves:ze,x:Me,z:Ve,y:ke,data:je}=Le,Xe=ce(Me-I.x,Ve-I.z);if(Se.visible=X&&Xe<44&&$(ke-I.y)<32,!Se.visible)continue;const Ot=o.quality===0?.51:o.quality===1?.81:1,so=H(.1,Xe-Le.reach*.92),He=De*.094/so,[Ls,oo]=Le.ranges[He>13?0:He>5?1:2];Se.geometry.setDrawRange(Ls,oo);const M0=Se.geometry.instanceCount=he(ze.length*Ot*q(44,23,Xe)),j0=je.array;for(let io=0;io<M0;io++){const de=ze[io],ds=de.x-Q.x,no=de.z-Q.z,Si=ds*ds+no*no,Lr=de.y-Q.y;if(oe&&de!==v&&(de.air||de.rest<12||!i.has(de))){for(const wt of s){const Pt=de.x-wt.x,Lt=de.z-wt.z,Cs=Pt*Pt+Lt*Lt;if(Cs>=wt.radius**2||$(de.y-wt.y)>(wt.radius<1?.46:1.74))continue;const Ds=Math.sqrt(Cs)+.043,Ra=wt.power*q(1,.04,Ds/wt.radius)*(.48+de.seed*.72),q0=wt.side*E(1-Ds/wt.radius,.42,1);N(de,(Pt-Lt*q0)/Ds+wt.vx*.69,(Lt+Pt*q0)/Ds+wt.vz*.69,Ra*ge,q0)}if(Si<9&&$(Lr)<2.31){if(re>3.42){const wt=Y1(de.x,de.z,j.x,j.z,ie.x,ie.z),Pt=de.x-B(j.x,ie.x,wt),Lt=de.z-B(j.z,ie.z,wt),Cs=ce(Pt,Lt,(de.y-B(j.y,ie.y,wt))*.623);if(Cs<1.63){const Ds=q(1.63,.03,Cs)*re*oe*2.21*ge;N(de,Pt*.41+(ie.x-j.x)*3.4,Lt*.41+(ie.z-j.z)*3.4,Ds,ae==="reverse"?-1:1)}}if(le>.91&&$(Lr)<be&&Si<be*be){const Pt=ye*ds-me*no<0?-1:1,Lt=oe*q(be,0,Math.sqrt(Si))*le*(1.28+be*.63)*ge;N(de,me+Pt*ye*2.1,ye-Pt*me*2.1,Lt,Pt)}}if(de.air)G(de,K,oe,ke,Z.wind);else if(de.liquid){de.rest+=oe;const wt=de.x,Pt=de.z;de.x+=oe*(.083+.143*k(K+de.seed*4)),de.z+=oe*(.214+.49*de.seed);const Lt=Ye(de.x,de.z);Lt<Xo(de.x,de.z)||$(Lt-de.fall)>.6?(de.x=wt,de.z=Pt,c(de),de.liquid=!1):(de.fall=Lt,de.y=Lt+.032+.02*k(de.z*2.61+de.x*1.77-K*2.37),de.theta+=oe*.43),de.rest>19&&(de.x=de.homeX,de.z=de.homeZ,c(de))}else de.sky&&(de.rest+=oe,de.rest>2.1+7.3*de.seed&&!i.has(de)&&l(de,ke))}de.air&&V++;const J0=io*8;let Bo=de===v&&!U.model.visible?0:de.size;de.sky&&(Bo*=de.air?q(0,.21,de.age):1-q(1.17+7.3*de.seed,2.1+7.3*de.seed,de.rest)),!de.air&&Z.frost>.35&&(Bo*=1-q(.31,.94,Z.frost-.39*de.seed)),j0[J0]=de.x,j0[J0+1]=de.y,j0[J0+2]=de.z,j0[J0+3]=Bo,j0[J0+4]=de.theta,j0[J0+5]=de.pitch,j0[J0+6]=de.roll,j0[J0+7]=de.air?1:0}je.clearUpdateRanges(),M0>0&&je.addUpdateRange(0,M0*8),je.needsUpdate=!0,R+=M0}A.copy(Q),j.copy(T),s.length=0}return{update:Y,signal:O,invite:S,get carried(){return v},get active(){return R},get aloft(){return V}}}const q8=`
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
}`,T8=Dt+`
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
}`,ed={blending:Cd,blendSrc:Ld,blendDst:Pd,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0},S1=16748068,M1=8316159,go=16767626,rh=16184807,Qt=te(29087),Ge=r=>r*(2*Qt()-1),ch=()=>x(Ge(1),Qt(),Ge(1)),Be=(r,e)=>B(r,e,Qt()),j1=new mt,Ul=2048;function Bn(r){return new hs(new Float32Array(Ul*r),r).setUsage(Gt)}class F8{constructor(e){this.g=e;const t=new nn;t.setAttribute("position",Je([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",Je([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[o,i]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(o,i);t.instanceCount=Ul,this.seeds.array.fill(-50);const s=new Pe({...ed,uniforms:e.r.uniforms,vertexShader:q8,fragmentShader:T8});this.obj=to(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=Bn(4);flags=Bn(4);origins=Bn(3);velocity=Bn(3);color=Bn(3);obj;ix=0;dirty=!1;point(e,t,s,o,i,n=x(),a=0,c=1,l=1,f=0){const h=this.ix;this.ix=(h+1)%Ul,j1.set(s).multiplyScalar(l),this.seeds.setXYZW(h,this.g.time+f,i,o,c),this.flags.setXYZW(h,t,a,Qt()*W,Qt()),this.origins.setXYZ(h,e.x,e.y,e.z),this.velocity.setXYZ(h,n.x,n.y,n.z),this.color.setXYZ(h,j1.r,j1.g,j1.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const q1=73,A8=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,P8=`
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
}`;class Gl{constructor(e,t,s,o){this.a=t,this.hero=s,this.cold=o;const i=[];for(let a=1;a<q1;a++){const c=a*2;i.push(c-2,c-1,c,c-1,c+1,c)}this.geo.setIndex(i),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const n=new Pe({...ed,uniforms:{uColor:{value:this.color}},vertexShader:A8,fragmentShader:P8});this.m=to(this.geo,n,e,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}a;hero;cold;poses=[];p=new Tt(new Float32Array(q1*6),3).setUsage(Gt);uv=new Tt(new Float32Array(q1*4),2).setUsage(Gt);geo=new e0;color=new mt;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1,this.lastTime=0}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const o=["burst","wheel","lunge","riposte"].includes(t),i=t==="heavy"||t==="finish",n=t==="lunge"||t==="riposte",a=t==="burst"||t==="wheel",c=i?.381:n?.227:a?.231:.247,l=i?.695:n?.643:a?.84:.624,f=this.a.sword&&(i||n||a||t==="light"||t==="reverse")&&s>c&&s<l,h=o?.203:.135;if(f&&e-this.lastTime>.0061){const d=this.a.tip(-.181),p=this.a.tip(n?-1.247:o?-1.56:-1.144),u=this.poses[0];if(u&&e-u.time<.097&&u.a.distanceToSquared(d)<1.63){const m=u.b.clone().sub(u.a),g=p.clone().sub(d),v=Math.min(13,Math.ceil(m.angleTo(g)/.127)),b=g.length();for(let y=1;y<v;y++){const w=y/v,z=u.a.clone().lerp(d,w),S=m.clone().lerp(g,w).setLength(b).add(z);this.poses.unshift({a:z,b:S,time:B(u.time,e,w)})}}else u&&(this.poses.length=0);this.poses.unshift({time:e,a:d,b:p}),this.lastTime=e,this.color.set(this.hero?o||this.cold()?9368575:16773062:16735032).multiplyScalar(o?1.96:1.54)}for(;this.poses.length>q1||this.poses.length&&this.poses[this.poses.length-1].time<e-h;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:d,a:p,b:u},m)=>{const g=(e-d)/h;this.p.setXYZ(2*m,p.x,p.y,p.z),this.p.setXYZ(2*m+1,u.x,u.y,u.z),this.uv.setXY(2*m,0,g),this.uv.setXY(2*m+1,1,g)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class L8{constructor(e){this.g=e,this.waves=Jf(e.r.effects,e.actor,e.battle),this.wake=$h(e.r.effects,!0),this.leaves=j8(e),this.showers=Nu(e),this.air=new F8(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new Gl(e.r.effects,t,t===e.actor,()=>e.s.weapon==="river"))}g;air;ribbons;wake;edge=x();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const o=this.g.r.uniforms;o.uAura.value.copy(e);const i=new mt(t);o.uMagic.value.set(i.r,i.g,i.b),this.flash=H(this.flash,s)}sparks(e,t,s,o){for(let i=0;i<o;i++){const n=x(Ge(1),Ge(.924)+.423,Ge(1)).normalize().multiplyScalar(s*Be(.28,1.16));this.air.point(e,1,Qt()>.56?t:go,Be(.017,.047),Be(.18,.49),n,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,x(),0,.82,1.88)}scaleSparks(e,t){const s=t>=.96,o=s?74:31,i=e.clone();for(let n=0;n<o;n++){const a=Qt()*W,c=Be(.45,s?3.93:2.35)*t,l=Be(.096,s?2.19:1.21)*t,f=Be(.027,.053);i.copy(e),i.x+=f*k(a),i.z+=f*F(a),i.y+=.006;const h=Be(.0029,.0091),d=x(k(a)*c,l,F(a)*c),p=Qt()>.31?16756024:16739097,u=Be(.11,.461),m=(l+Math.sqrt(l*l+.11772))/9.81,g=m<u&&(!s||Math.abs((f+m*c)*F(a))<.127&&Math.abs((f+m*c)*k(a))<.31);this.air.point(i,1,p,h,g?m:u,d,-9.81,1,3.72),g&&(i.addScaledVector(d,m),i.y=e.y+.002,d.multiplyScalar(.336),d.y+=.078,this.air.point(i,1,S1,h*.78,ee(u-m,.137),d,-9.81,.92,2.8,m))}this.air.point(e,0,S1,s?.271:.16,.133,x(),0,.928,2.08),s&&this.glow(e,S1,.657)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:o,actor:i}=e,n=this.air,a=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?go:t==="parry"||t==="perfect"||t==="clash"?M1:S1;t==="execute"&&(a.y+=1.14),this.sparks(a,l,o*4.21,t==="parry"||t==="execute"?91:31),this.glow(a,l,2.21*o),(t==="parry"||t==="perfect"||t==="break")&&n.point(a,4,rh,1.6,.236,x(),0,.99,2.6)}if(t==="forge"&&o>.32&&Re(a,this.g.r.cam.position)<19&&this.scaleSparks(a,o),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,f=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(a,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const u of["footL","footR"]){const m=l.actor.socket(u,x(0,-.096,-.047));m.y=a.y,l.r.shelter.mark(m,l.actor.yaw,l.time)}}const h=l.zone==="surface"&&f.frost>.31,d=l.zone==="surface"&&f.wet>.4,p=t==="step"?h?5:2:t==="dodge"?15:7;for(let u=0;u<p;u++){const m=ch().multiplyScalar(.62);d&&!h?n.point(a,1,11982577,Be(.008,.019),Be(.1,.27),m,-4.6,.47):n.point(a,2,h?16120575:15257514,Be(.1,.414),Be(.19,.57),m,-.4,t==="step"?h?.31:.14:.32)}}if(t==="splash"){const l=this.g.zone==="surface"&&a.x*a.x+a.z*a.z<1.1;l||(a.y=this.g.world.c.water(a.x,a.z)+.072);const f=c.uWakes.value,h=E(o*.82+this.g.actor.speed*.063,.46,1.63);l?c.uPlunge.value.set(a.x,a.z,this.g.time,h):f[this.waterIndex++%f.length].set(a.x,a.z,c.uTime.value,h),n.point(a,5,11334655,1.14*h,.51,x(),0,.48);for(let d=0;d<Math.ceil(22*h);d++){const p=ch().multiplyScalar(Be(.65,2.35)*h);p.y=Math.abs(p.y)*.68+Be(.28,1.3)*h,n.point(a,d%4?1:2,d%3?14086655:14811135,Be(.013,.047)*h*(d%4?1:2.6),Be(.192,.43),p,-9.8,d%4?.84:.41)}}if(t==="warning"&&(n.point(a,0,16723993,1.23,.53,x(),0,.57,1.65),n.point(a,4,16736055,.81,.43,x(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=x(a.x,a.y+.92,a.z),f=t==="burst",h=f?68:t==="spell"?16:22;for(let d=0;d<h;d++){const p=d*2.399963,u=f?Be(2.8,7.39):Be(.74,3.64),m=x(F(p)*u,Ge(1.7),k(p)*u),g=l.clone().addScaledVector(m,.096);n.point(g,1,Qt()>.67?16771257:9436654,Be(.008,.021),Be(.213,.59),m,-2.65,.84,2.25,(f?.481:.158)+Qt()*.17)}this.glow(l,6543827,f?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",f=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?go:M1,h=t==="take"?13:l?48:86;for(let d=0;d<h;d++){const p=x(Ge(.67),Be(.36,2.14),Ge(.67)),u=x(Ge(.37),Qt()*(l?1.35:.48),Ge(.37));n.point(a.clone().add(u),l?1:4,f,l?Be(.007,.025):Be(.032,.24),Be(.49,1.51),p,l?-1.74:-.392,.78,1.72,Be(0,.46))}!l&&t!=="take"&&this.glow(a,f,1.96)}}update(){const e=this.g,t=e.time,s=this.air,o=e.r,i=e.position,n=o.cam.position,a=e.zone,c=E(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),a==="surface"&&e.world.cranes.update(t,i);const l=o.quality,f=o.uniforms.uDay.value,h=l>1?1:l===1?.71:.43;if(a!==this.lastZone){this.lastZone=a,s.clear();for(const d of this.ribbons)d.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),o.uniforms.uFlash.value=this.flash;for(const v of this.ribbons)v.update(t);const d=e.actor,p=d.phase,m=d.sword&&(d.mood==="lunge"||d.mood==="riposte")?q(.177,.313,p)*q(.722,.456,p):0;this.waves(),this.wake(t,d.model,o.cam,.92,.59,1,m*.751,!1,m>0?d.tip(-1.084,this.edge):void 0);const g=a==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const b of e.markers.entries){if(!b.body.visible||Re(b.pos,n)>24||b.q.zone!==a)continue;const y=b.q.kind,w=b.pos;if(y==="herb"||y==="ore"||y==="chest"&&!e.s.opened.includes(b.q.id)){if(Qt()>(y==="chest"?.881:.823)){const z=w.clone().add(x(0,y==="ore"?.42:y==="herb"?.63:.907,0)),S=y==="herb"?15204279:go;s.point(z,4,S,.167,.691,x(0,.094,0),0,.84,1.76),s.point(z,0,S,.387,.882,x(0,.072,0),0,.219,1.38)}}else if(y==="seal"||y==="blade"||y==="circle"||y==="eye"){const z=y==="seal",S=y!=="circle"||e.s.circles.includes(b.q.id),M=w.clone().add(x(Ge(.39),.19,Ge(.39))),j=z?16733484:S?M1:go;Qt()>.31&&s.point(M,4,j,z?.062:.084,1.36,x(Ge(.16),.96,Ge(.16)),-.29,1,2.16),z&&(s.point(M,2,2365472,.612,1.57,x(Ge(.137),.767,Ge(.14)),0,.518),s.point(M,0,16739361,.052,.811,x(Ge(.317),.936,Ge(.317)),-.52,1.02,1.93),Qt()>.51&&s.point(M,0,15877156,1.06,.773,x(0,.31,0),0,.19,1.38))}}const v=x(i.x+Ge(9.41),i.y+Qt()*6,i.z+Ge(9.31));if(g)s.point(v,4,M1,.096,3.3,x(.16,.296,0),0,.71,1.6);else{const b=f<.72;s.point(v,b?4:0,b?13168497:go,b?.115:.054,Be(2.7,5.36),x(.36,Ge(.25),.092),0,b?.81:.51,2.3),b&&s.point(v,0,13956200,.29,4,x(.36,0,.092),0,.76)}}if(!g){if(this.oven+=c,this.oven>=.023/h&&Re(n,o.uniforms.uFlame.value)<46){this.oven=0;const b=o.uniforms.uFlame.value.clone().add(x(Ge(.599),-.228,Ge(.122)-.417));s.point(b,1,16759380,Be(.004,.012),Be(.55,.94),x(Ge(.24),Be(.79,1.65),.124),-.71,1.17,2.03),Qt()>.69&&s.point(x(13.1+Ge(.25),12.51,-6.71+Ge(.25)),2,12964822,Be(.061,.213),Be(.7,1.39),x(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/h){this.chimney=0;for(const v of[x(12.69,18.52,-10.91),x(-12.14,21.74,-12.78),x(6.76,20.7,24.1)])Re(v,n)<122&&s.point(v,2,12829110,1.83+Qt()*1.08,Be(4.69,6.88),x(-.63+Ge(.27),1.14+Ge(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/h){this.mist=0;for(const v of Ks){if(Re(n,v)>85)continue;const b=x(v.x+Ge(v.w*.47),v.bottom+.02,v.z+4.1+Ge(1.82));s.point(b,6,15398911,Be(1.13,3.83),1.67,x(Ge(1.1),2.76+Ge(1.21),1.37),-1.38,.22),s.point(b,5,13823487,Be(2.23,4.71),1.91,x(0,.038,.73),0,.22);for(let y=0;y<4;y++)s.point(b,1,rh,.043,.76,x(Ge(2.19),Be(2.2,3.91),Be(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const v=tr(e.s);if(v&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const b=v.x-i.x,y=v.z-i.z,w=ce(b,y),z=(3.6-this.travel)%1.21,S=E(z/1.21)*ee(w,8.31),M=k(z*W)*.34;if(w>.1){const j=i.x+(b*S-y*M)/w,T=i.z+(y*S+b*M)/w,A=x(j,E(e.world.c.support(j,T)+1.07,i.y-.69,i.y+3.11)+.42*k(z*3.13),T);s.point(A,4,go,.118,.73,x(Ge(.21),.31,Ge(.21)),0,1,3.9),s.point(A,0,go,.34,.52,x(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const C8=[0,2,4,7,9],Ko=r=>146.83238*2**(Math.floor(r/5)+C8[(r%5+5)%5]/12),D8=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],R8=[0,-2,-1,-3,0,-2,-4,0],V8=wr.concat(ea).flatMap(r=>O0(r,2)),Zo=(r,e,t,s=.08)=>r.setTargetAtTime(e,t,s);class E8{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=te(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),o=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let a=0;a<2;a++){const c=o.getChannelData(a);let l=0;for(let f=Math.floor(.022*e.sampleRate);f<c.length;f++)l=l*.57+.43*(this.rnd()*2-1),c[f]=l*(1-f/c.length)**3.2}s.buffer=o,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const i=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),n=i.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=this.rnd()*2-1;for(const[a,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=a,f.Q.value=c;const h=e.createStereoPanner();h.connect(this.ambient);const d=this.bus(h,0);l.connect(f).connect(d),l.start(0,this.rnd()*3),this.bands.push({vol:d,pan:h})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,o,i,n,a,c,l=!1){const f=this.ctx,h=f.createGain(),d=f.createStereoPanner();d.pan.value=E(a,-1,1),t.connect(h).connect(d).connect(c);const p=h.gain;p.setValueAtTime(0,s),p.linearRampToValueAtTime(n,s+i),l?(p.linearRampToValueAtTime(.81*n,s+o*.69),p.linearRampToValueAtTime(0,s+o)):p.exponentialRampToValueAtTime(1e-5,s+o),e.start(s),e.stop(s+o+.025)}tone(e,t,s,o,i,n,a="sine",c=this.effects,l=.004,f=!1){const h=this.ctx.createOscillator();return h.type=a,h.frequency.setValueAtTime(t,e),h.frequency.exponentialRampToValueAtTime(s,e+ee(.18,o*.8)),this.envelope(h,h,e,o,ee(o*.3,l),i,n,c,f),h}air(e,t,s,o,i,n,a=.8,c=this.effects,l=.014){const f=this.ctx,h=f.createBufferSource();h.buffer=this.white,h.playbackRate.value=.82+this.rnd()*.38;const d=f.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+o*.72),d.Q.value=a,h.connect(d),this.envelope(h,d,e,o,ee(o*.5,l),i,n,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,o=32e3,i=Ko(e),n=o/i-.5,a=Math.floor(n),c=n-a;t=s.createBuffer(1,Math.floor(o*(2.8+ee(1,220/i))),o);const l=t.getChannelData(0);let f=0;for(let p=0;p<a;p++)f+=l[p]=.37*(this.rnd()*2-1)+.4*k(W*p/n)+.18*k(2*W*p/n)+.12*k(3*W*p/n);f/=a;for(let p=0;p<a;p++)l[p]-=f;let h=0;const d=Math.exp(-1.94/i);for(let p=a;p<l.length;p++){const u=l[p-a]*(1-c)+(l[p-a-1]||0)*c;l[p]=(u+h)*.5*d,h=u}return this.samples.set(e,t),t}pluck(e,t,s,o=0,i=this.music){const n=this.ctx,a=n.createBufferSource();a.buffer=this.string(t),a.detune.value=(this.rnd()-.5)*4,this.envelope(a,a,e,a.buffer.duration,.002,s,o,i,!0)}reed(e,t,s){const o=Ko(t),i=this.ctx.createOscillator();i.frequency.value=5.11;const n=this.ctx.createGain();n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(12,e+s*.64),i.connect(n);for(const[a,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*o*a,o*a,s,c,.31,"sine",this.music,.085,!0);n.connect(l.detune)}i.start(e),i.stop(e+s),this.air(e,2*o,o*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,o,i,n=this.effects){for(const[a,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const f=t*a;this.tone(e,f*1.007,f,s*l,c*o,i,"sine",n)}}score(e,t,s){const o=this.beat%16,i=(this.beat>>4)%8,n=R8[i],a=D8[i],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(o%4===0||o===7||o===13)&&(this.tone(e,121,42,.57,o%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][o%8];(o%2===0||o===3||o===11||o===15)&&this.pluck(e,n+l-3,.19,o%2?.42:-.36),(o===0||o===10)&&this.strike(e,Ko(n),2.4,.04,.1,this.music)}else{if(o===0||o===8){const l=n+(o===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,Ko(l),Ko(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(o===4||o===10&&i%2===1)&&this.strike(e,Ko(5+i%4),3.3,.029,-.32,this.music);else{const l=a[o];if(l>=0){const f=this.beat%256<128?i===2||i===3||i===6:i!==0&&i!==5;let h=1;for(;o+h<16&&a[o+h]<0;)h++;f&&o+h<18&&this.reed(e,l,ee(h+.05,4)*c),(!f||h>=2)&&this.pluck(e+.02,l-(f?5:0),f?.091:.147,-.21)}if(o===14&&i%2===1)for(let f=0;f<4;f++)this.pluck(e+.097*f,n+2*f,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,o=this.g.position,i=e-o.x,n=t-o.z;return E((i*F(s)+n*k(s))/H(2,ce(i,n)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,o=s.position,i=s.zone==="under",n=s.prefs,a=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-q(-.1,.31,k((s.s.hour-6)*W/24)),l=i?0:s.weather,f=s.battle.threatened&&s.mode==="play";for(this.fight!==f&&(this.fight=f,this.beat=this.beat+15&-16),Zo(this.master.gain,n.volume,t,.04),Zo(this.effects.gain,n.sound*.91,t,.04),Zo(this.music.gain,n.music*(a?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),Zo(this.ambient.gain,n.ambience*(a?1:.48),t,.19),Zo(this.send.gain,i?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,i,c);let h=0,d=0,p=0,u=0;if(i)h=.67;else{let y=1/0;for(const w of V8){const z=o.distanceToSquared(w);z<y&&(y=z,d=this.pan(w.x,w.z))}h=1-q(3.3,19,Math.sqrt(y));for(const w of Ks){const z=ce(Re(o,w),o.y-E(o.y,w.bottom,w.top)),S=1-q(2,59,z);S>p&&(p=S,u=this.pan(w.x,w.z))}}const m=i?0:1-q(2,12,ce(Re(o,{x:13.2,z:-10.1}),o.y-13)),g=s.ride.active&&s.mode==="play"?s.ride.speed:0,v=(i?.65:1+ee(1.53,H(0,o.y-13)*.022)+g*1.87)*(.91+.12*k(t*.59)+.15*k(t*.934)+.14*k(t*.21)),b=(y,w,z)=>{const S=this.bands[y];Zo(S.vol.gain,w,t,.18),Zo(S.pan.pan,z,t,.1)};if(b(0,.143*v+p*.36,.21*k(t*.43)),b(1,.055*v+p*.16,-.51),b(2,.012*v+h*.081+g*.169,g>.1?s.ride.bank:d),b(3,p*.39+m*.126,p>m?u:this.pan(13,-10)),b(4,.067*p+.041*h,u*.71),b(5,.152*l,-.47),b(6,.134*l,.46),b(7,.043*l,-.52),b(8,.027*l,.67),t>this.nextWild){const y=this.rnd()*1.48-.74;if(!i&&!f&&l<.59)if(c<.53){const w=1570+this.rnd()*1190,z=Math.floor(2+this.rnd()*4);for(let S=0;S<z;S++){const M=w*(.88+this.rnd()*.22),j=t+.164*S;this.tone(j,M*.9,M*1.21,.102,.012,y,"sine",this.ambient,.025,!0),this.tone(j+.071,M*1.21,M*.94,.081,.01,y,"sine",this.ambient,.006,!0)}}else for(let w=0;w<9;w++)this.tone(t+w*.094,4520,4820,.057,.008,y,"sine",this.ambient,.014,!0);else i&&(this.tone(t,458,1290,.162,.064,y,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,y,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(i||c>.5?2.6:7.25)}if(t>this.nextDrip){const y=this.rnd()*1.8-.9;h>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*h,d+y*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,y,.83,this.ambient,.001),m>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*m,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const o=this.ctx;if(!o||this.disabled||o.state!=="running")return;const i=t.distanceTo(this.g.position);if(i>46)return;const n=E(s,.22,1.84)/(1+i*.092+i*i*.0023),a=o.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,f=(u,m=.09,g=.8,v=0)=>this.strike(a+v,u*l,g,m*n,c),h=(u,m,g=.25,v=0)=>this.tone(a+v,u*l,u*.33,g,m*n,c),d=(u,m,g,v,b=.008,y=0,w=.74)=>this.air(a+y,u*l,m,g,v*n,c,w,this.effects,b),p=(u,m=.111,g=.1)=>u.forEach((v,b)=>this.pluck(a+b*m,v,g*n,c,this.effects));switch(e){case"step":case"land":case"jump":{const u=et(t.x,t.z),m=u&&u.name!=="stone",g=this.g.zone==="surface"&&!u&&xe(t.x,t.z)<.44&&ce(t.x,t.z)>10,v=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,h(m?178:137,.133*v,.14),m&&(f(344,.021,.124),h(243,.081,.1,.039)),d(g?2750:1651,510,.19,(g?.26:.186)*v,.005),this.air(a+.036,g?3900:2400,940,.17,.082*n*v,.14*this.alternate,.96,this.effects,.017);break}case"cord":d(238,127,.152,.33,.011,0,2.07),d(3480,649,.239,.236,.016,.023,1.14);for(let u=0;u<4;u++)d(836+184*u,319,.083,.138-.017*u,.008,.059+u*.027,2.7);this.tone(a+.026,251,189,.124,.048*n,c);break;case"splash":d(820,3215,.43,.44,.034);for(let u=0;u<5;u++)this.tone(a+.026*u,320+u*114,1121+u*113,.099,.044*n,c);break;case"swing":case"strong":case"dodge":case"wind":{const u=e==="strong",m=u?1.52:1;d(176/m,2320,.322*m,.85,.092*m,.016,1.57),d(1150,112,.38*m,.58,.051,.129*m),e!=="dodge"&&f(1524,.032,.5,.134*m),u&&h(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const u=e==="burst";d(270,4230,u?.93:.69,.57,.16,.011,1.78),d(2183,121,u?1.49:.87,.66,.135,.159),h(135,.29,u?1.6:.75,.28),p(u?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),u&&f(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":h(173,.48,.32),d(1780,189,.292,.78,.003),d(2730,810,.13,.37,.003,.028),e==="hurt"?h(226,.17,.4,.041):f(e==="execute"?534:946,.05,.464),e==="execute"&&(h(83,.48,.83,.057),f(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const u=e==="forge",m=e==="perfect"||e==="parry";d(4150,1390,.26,u?.34:.68,.003),f(u?854:m?1191:693,m?.166:u?.087:.132,m?1.91:.72),h(u?336:177,u?.081:.235),m&&(f(741,.09,1.7,.048),d(3110,175,.81,.427,.13));break}case"break":case"fall":h(155,.256,.65),d(2146,186,.71,.44,.01);for(let u=0;u<6;u++)f(385+718*this.rnd(),.037,.38,u*.038);break;case"return":case"draw":d(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),f(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":p(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(d(1460,110,.558,.36),f(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":p(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),d(620,3640,.86,.14,.27),f(Ko(5),.064,2.6,.18);break;case"alert":case"warning":h(214,.195,.487),d(390,1638,.511,.268,.154),f(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":f(1128,.051,1.66),f(1523,.034,1.3,.101);break;case"paper":case"open":case"close":d(1300,3870,.22,.169,.04),p([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":d(2470,980,.074,.106,.002),this.tone(a,e==="lock"?1050:720,680,.107,.056*n,c);break;default:d(915,390,.27,.17)}}}class B8{index=-1;time=0;start=0;lens=new La;player=x();lamp=x();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new Da(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new Hf(e.r,t,e.world.land)}this.double.equipment(e.s.gear,e.s.weapon)}draw(e,t){const s=this.double,o=this.follow,{r:i,world:n}=e,a=js[this.index],c=this.time+=t,l=c-this.start,f=i.cam,h=this.lens.copy(f),d=E((1.21-f.aspect)/.47),p=i.gl.domElement.width,u=i.gl.domElement.height,m=e.actor.model.visible;this.player.copy(i.uniforms.uPlayer.value),this.lamp.copy(i.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const g of i.effects.children)g.visible&&g!==n.clouds&&(g.visible=!1,this.hidden.push(g));try{i.cam=h,this.pending&&(this.pending=!1,s.pos.set(a.x,n.land.support(a.x,a.z),a.z),s.yaw=a.yaw,o.reset(a.yaw,a.pitch),s.pose(0));const g=k(l*.22);s.look=.12*k(1.07*c+.6),s.pose(t),o.yaw=a.yaw+.052*g,o.range=a.range+.46+.094*k(c*.53),o.shift=.89,o.pitch=a.pitch-.018+.011*k(.41*l),o.fov=a.fov+1.2,o.frame(t),h.setViewOffset(p,u,-p*.132*(1-d),u*(.037+.186*d),p,u),h.updateMatrixWorld(),n.update(a.hour),n.cranes.update(e.time+c,s.pos),i.shelter.begin(),i.shelter.feet(s,h.position);for(const v of e.people.all)i.shelter.feet(v.a,h.position);i.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=m,i.cam=f,i.uniforms.uPlayer.value.copy(this.player),i.uniforms.uLantern.value.copy(this.lamp);for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}const U8=`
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
}`,G8=`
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
}`;function O8(r){const e=new e0,t=[],s=[],o=[],i=[],n=te(805);for(let d=0;d<=108;d++){const p=d*4,u=W*n(),m=.7+Math.pow(n(),1.76)*8.41,g=k(u)*m*.61,v=F(u)*m+.94,b=(n()-.5)*m*1.71,y=.099+.317*n(),w=n(),z=d?n():-1;for(let S=0;S<4;S++)t.push(g,v,b),s.push(S%2,S>>1),o.push(y,w,z);i.push(p,p+1,p+2,p+1,p+3,p+2)}e.setAttribute("position",new c0(t,3)),e.setAttribute("uv",new c0(s,2)),e.setAttribute("shape",new c0(o,3)),e.setIndex(i);const a={value:1},c={value:1},l=new vt(e,new Pe({uniforms:{age:a,power:c},vertexShader:U8,fragmentShader:G8,transparent:!0,premultipliedAlpha:!0,side:nt,depthWrite:!1,depthTest:!0,forceSinglePass:!0}));return l.name="演武 · 交锋",l.visible=!1,l.frustumCulled=!1,l.renderOrder=19,r.add(l),{signal:d=>{d.name!=="parry"&&d.name!=="clash"&&d.name!=="impact"||(l.position.copy(d.at),c.value=d.name==="parry"?1:0,a.value=0,l.visible=!0)},step:d=>{a.value+=d,a.value>.469&&(l.visible=!1)}}}const Xt=(r,e,t,s,o,i,n,a)=>({title:r,key:e,seconds:t,angle:s,span:o,hint:i,form:n,detail:a}),Fa=[Xt("三式连斩","attack",2.73,.717,2.78,"J · J · J","连按轻击","顺斩后反手回切，第三剑借转身之势下劈。可在收势前提前输入下一剑。"),Xt("蓄力重斩","heavy",2.68,-.848,2.89,"长按 K，松开","蓄力后松开重击","重心先沉，剑过肩头。蓄力越久，斩落时的伤害和破势越高。"),Xt("裂石","art",1.92,1.12,2.36,"F","剑技 · 裂石","压低剑尖，前脚蹬出，一剑直取中线。按 C 在裂石与回风间切换。"),Xt("回风","art",2.19,.352,2.57,"F","剑技 · 回风","跨步转腰，剑随身走，横扫四周。身陷重围时可用此招打开退路。"),Xt("流泉诀","spell",2.01,1.18,2.31,"Z","施放法术","左手结诀，引水气向前疾射。锁定远处的对手，可以隔空出手。"),Xt("千川","burst",2.66,-.317,2.87,"X","剑意满时发动","剑意盈满，水势随剑铺开。两次回旋相接，留意转身后的第二道剑浪。"),Xt("闪避","roll",1.99,1.014,2.39,"方向 + L","方向与闪避","前脚蹬地，贴地掠出。敌招将至时闪开，可触发无隙。原地闪避会向后撤。"),Xt("慢走","stroll",3.92,1.14,2.229,"2 · W","切换步态后向前","脚跟先着地，脚尖最后离地。按 2 或 CapsLock 切换慢走与慢跑。"),Xt("慢跑","up",3.67,1.284,2.34,"W","向前移动","脚步轻快，肩与胯反向转动。松开方向键，观察接步与停稳。"),Xt("疾跑","run",3.41,1.102,2.49,"W + Shift","向前并长按疾跑","身体前倾，落脚后迅速蹬离。默认长按 Shift 疾跑，轻按闪避。"),Xt("腾跃","jump",2.287,1.176,3.247,"空格","跳跃","起跳时前腿抬膝，落地以屈膝缓冲。可以在助跑后起跳。"),Xt("格挡","guard",2.18,1.366,2.517,"按住 Q","长按防御","正面接招，削减所受伤害。留意体力和架势，避免连续硬接重击。"),Xt("出鞘","draw",3.34,-.672,2.567,"V · V","拔剑后再收剑","手先握紧剑柄，再顺着剑鞘拔出长剑。再按一次收剑归鞘。"),Xt("退步","roll",1.946,-1.137,2.587,"L","原地闪避","松开方向键后闪避。上身护住中线，向后撤出剑锋所及之处。"),Xt("卸势","guard",2.19,1.413,2.653,"轻点 Q","迎击瞬间防御","看准对手由蓄势转为出招的一刻，迎着剑锋按下防御。卸势可令对手失衡。"),Xt("破势追击","guard",2.684,1.33,2.749,"Q · J","卸势后接轻击","陪练的架势将满。卸势使其破势，靠近后轻击可接追击。")],W8=r=>r.art==="blade"?2:3,si=120;class H8{moveX=0;moveZ=0;lookX=0;padLook=0;gamepad=!1;joyRun=!1;tap;hold;release;hit=e=>e===this.tap;down=e=>e===this.hold;up=e=>e===this.release;sample(e,t,s){const o=Fa[e],i=t-43,n=e>=7&&e<=9;if(this.tap=this.hold=this.release=void 0,i===0&&e<14&&(this.tap=o.key),e===11&&i>=0&&i<153&&(this.hold="guard"),e===12&&i===166&&(this.tap="draw"),e>=14){const a=s.all[0];a.timeToHit<=.124&&s.parry<=0&&(this.tap="guard"),e===15&&a.state==="exposed"&&a.clock>.123&&!s.current&&(this.tap="attack")}e===0&&(i===42||i===96)&&(this.tap="attack"),e===1&&(i>=0&&i<111?this.hold="heavy":i===111&&(this.release="heavy")),this.moveZ=Number(n&&i>=0&&t<(o.seconds-.89)*si||e===6&&i>=0&&i<24),e===9&&this.moveZ&&(this.hold="run")}}const N8={yaw:C,heading:C,reset(){},frame(){},jolt(){}},x2=[1,.5,.25];class $8{constructor(e,t){this.actor=t;const s=new n2,o=new Qf;s.floor=s.terrain=()=>0,s.water=()=>-1;const i=a2();i.assist=!1,this.battle=new Yf(e,null,t,s,this.keys,N8,this.snapshot,i,o),o.onSignal=n=>{this.sparks.signal(n),!this.rewinding&&!this.paused&&this.sound?.(n)},this.stage.name="演武 · 剑迹",this.waves=Jf(this.stage,t,this.battle),this.ribbon=new Gl(this.stage,t,!0,()=>this.snapshot.weapon==="river")}actor;stage=new B0;sparks=O8(this.stage);battle;keys=new H8;ribbon;waves;ticks=0;overflow=0;rewinding=!1;controls;snapshot=Ki();id=-1;speed=0;paused=!1;sound;opponent;incoming;get partner(){return this.battle.all[0]?.a}prepareDuel(){const{battle:e}=this;if(this.id===11||this.id>=14){if(!this.opponent){const o=this.opponent=new If(e.r,this.actor.model.parent,{name:"演武陪练",id:"practice",kind:"duelist",range:5,x:0,z:1.732,zone:"surface"},0);o.a.floor=e.c.sole,this.incoming=new Gl(this.stage,o.a,!1,()=>!1);const{uniforms:i}=this.actor.mat;o.a.mat.defines={STAGE:1};for(const n of["studioMap","lightToNDC","keyDir"])o.a.mat.uniforms[n]=i[n]}e.all[0]=this.opponent}else e.all.length=0,this.opponent&&(this.opponent.a.model.visible=!1);if(e.sync(!0),this.incoming?.clear(),!e.all.length)return;const t=e.all[0],s=t.a;s.model.visible=!0,s.previewPose(!0),s.pos.copy(t.spawn),s.yaw=0,s.speed=s.walk=0,s.pose(0),t.aggro=!0,t.attack="light",t.start("wind",.731),t.hp=t.maxHp=512,this.id===15&&(t.guard=t.maxGuard-8,t.cooldown=2.17)}get active(){return this.id>=0}get current(){return this.id}get lesson(){return Fa[this.id]}get time(){return this.ticks/si}get total(){return Math.round(this.lesson.seconds*si)}get exact(){return this.ticks}select(e,t){if(e===this.id)return;this.id=e,this.pending=-1,this.paused=!1,this.snapshot=Ki();const s=this.snapshot;s.gear=[...t.gear],s.weapon=t.weapon,s.school=t.school,s.skills=[...t.skills],s.level=t.level,s.element=t.element,s.art=e===3?"flow":"blade",this.actor.equipment(s.gear,s.weapon),this.battle.s=s,this.actor.floor=this.battle.c.sole,this.stage.visible=!0,this.start()}stop(){this.opponent&&(this.opponent.a.model.visible=!1),this.battle.cancel(),this.actor.floor=void 0,this.actor.previewPose(!1),this.id=-1,this.controls=void 0,this.stage.visible=!1,this.ribbon.clear(),this.paused=!1,this.speed=0,this.overflow=0}start(){const e=this.battle;this.sparks.step(1),this.ticks=this.overflow=0,this.snapshot.charge=this.snapshot.mp=100,this.snapshot.hp=200,this.snapshot.parries=this.snapshot.finishers=0,this.prepareDuel(),e.strolling=!1;const t=this.id<7||this.id===11||this.id>=13;e.forceDraw=t,this.actor.previewPose(t),this.ribbon.clear(),this.waves()}advance(){this.sparks.step(1/si),this.keys.sample(this.id,this.ticks,this.battle),this.battle.tick(1/si),this.ticks++,this.ribbon.update(this.time),this.partner&&this.incoming?.update(this.time),this.waves()}pending=-1;seek(e){this.paused=!0,this.overflow=0,this.pending=-1;const t=Math.round(E(e,0,this.total));t<this.ticks&&this.start(),this.rewinding=!0;try{for(;this.ticks<t;)this.advance()}finally{this.rewinding=!1}this.report()}play(){this.ticks>=this.total&&this.paused&&this.start(),this.paused=!this.paused,this.report()}again(){this.pending=-1,this.paused=!1,this.start(),this.report()}mount(e){const t=o=>e.querySelector(o),s=t(".form-time");this.controls={seek:s,clock:t(".form-clock"),state:t(".form-state"),hold:t(".form-play")},s.max=String(this.total),s.onpointerup=s.onchange=()=>s.blur(),s.oninput=()=>{this.paused=!0,this.pending=s.valueAsNumber},this.report()}draw(e){if(this.pending>=0&&this.seek(this.pending),!this.paused){for(this.overflow+=e*si*x2[this.speed];this.overflow>=1;){if(this.overflow--,this.ticks>=this.total){const t=this.overflow;this.start(),this.overflow=t}this.advance()}this.report()}}report(){if(!this.controls)return;const{seek:e,clock:t,state:s,hold:o}=this.controls,{actor:i,battle:n}=this,a=n.current,c=h=>h.toFixed(2);e.value=String(this.ticks),e.style.setProperty("--progress",(100*this.ticks/this.total).toFixed(3)+"%");const l=this.paused?"继续":"暂停";o.textContent!==l&&(o.textContent=l),t.textContent=c(this.time)+" / "+c(this.total/si)+" 秒";let f="起势";if(this.id===10)f=i.airborne?i.fallSpeed>0?"腾起":"落下":this.time<.36?"起势":"落地";else if(this.id===12)f=i.armed?"拔剑":this.time>.49?"还剑":"起势";else if(this.id===11)f=n.damage>0?"接招":i.guard?"格挡":"起势";else if(this.id>=14&&i.mood!=="riposte")f=n.s.parries>0?this.id===15?"破势":"卸势":n.parry>0?"迎击":"观势";else if(i.mood==="riposte")f="追击";else if(i.charge>0)f="蓄力";else if(i.mood==="dodge")f=i.phase<.16?"蹬地":i.phase<.53?"闪身":"落步";else if(a){const h=a.kind==="light"?"一式":a.kind==="reverse"?"二式":a.kind==="finish"?"三式":"";f=h+(a.times>0?" · 再击":a.hit?i.phase<.69?" · 发力":" · 收剑":" · 起手"),h||(f=f.slice(3))}else this.id>=7&&i.speed>.031?f=i.speed.toFixed(1)+" 米 / 秒":this.time>.41&&(f="收势");s.textContent!==f&&(s.textContent=f)}}const Q8=["X · X · X","长按 RT，松开","RB","RB","LT","方向键左","方向 + B","按下 LS","左摇杆","左摇杆 + LS","A","按住 LB","收剑 / 拔剑","B","轻点 LB","LB · X"],lh=["剑法","剑法","剑技","剑技","法术","绝技","身法","步法","步法","步法","身法","防守","剑法","身法","防守","反击"],Xn=[[0,1,2,3,4,5,14,15],[7,8,9,10,6,13,11,12]],Vc=Xn.flat(),I8=(r,e)=>Vc[jt(Vc.indexOf(r)+e,Vc.length)],td=r=>'<i aria-hidden="true" class="form-glyph" style="mask-position:'+r%4*100/3+"% "+Math.floor(r/4)*100/3+'%"></i>';function Y8(r,e,t){const s=Fa[r],o=Xn[0].includes(r)?0:1,i=["剑术","身法"].map((f,h)=>Ae("lesson-"+Xn[h][0],f,"form-category"+W0(h===o))).join(""),n=Xn[o].map(f=>Ae("lesson-"+f,td(f)+"<b>"+Fa[f].title+"</b><small>"+lh[f]+"</small>","form-row"+W0(f===r))).join(""),a=Xn[o].indexOf(r),c=e?Q8[r]:t?s.form:s.hint,l=e||t?s.detail.replace("按 C 在裂石与回风间切换。","在装备页切换剑技。").replace("按 2 或 CapsLock 切换慢走与慢跑。","").replace("默认长按 Shift 疾跑，轻按闪避。",""):s.detail;return'<div class="form-stage stage"></div><div class="form-list">'+S0("演武 · 招式录")+'<div class="form-groups">'+i+"</div>"+n+'</div><section class="form-legend"><div><span>'+lh[r]+"</span><small>第"+"一二三四五六七八"[a]+"式</small></div><h2>"+s.title+'</h2><div class="form-input">'+c+"</div><p>"+l+'</p></section><section class="form-transport"><div><span class="form-state"></span><span class="form-clock"></span></div><input type="range" min="0" max="1000" value="0" step="1" aria-label="演武进度" class="form-time"></section>'}function _8(r,e,t){const s=(o,i,n)=>Ae(o,(e?"":"<kbd>"+i+"</kbd>")+n,"command");return'<footer class="folio-commands form-commands"><div>'+s("earlier","↑","上一式")+s("later","↓","下一式")+s("retreat","←","退一帧")+s("advance","→","进一帧")+"</div><div>"+s("hold",r?"A":"↵",'<span class="form-play">暂停</span>')+s("tempo","X",x2[t].toString()+" 倍速")+s("repeat","Y","重演")+s("back",r?"B":"Esc","返回")+"</div></footer>"}class X8{slot=6;item=13;close=!1;gear=[];showing=0;target=x();grip={at:x(),dir:x(),face:x()};centre=x(0,.958,0);span=2.074;pitch=.092;reset(e){this.showing=0,this.centre.set(0,e==="realm"?.462:e==="gear"?.958:1.2,0),this.span=e==="realm"?1.478:e==="gear"?2.074:1.35,this.pitch=e==="realm"?.157:e==="gear"?.092:.096}select(e,t,s){return this.item=t,this.slot=e,this.close=s,this.close?t===11?1.797:[.642,.108,-1.049,-.753,-.633,-.532,.165][e]:0}atSide(e,t){const{b:s}=e,o=_(.376+.035*k(t*.971),-.317+.038*F(t*.86),-.087),i=x(-.294+.018*k(.741*t),.871+.008*F(1.471*t),-.213+.012*k(1.318*t));ka(e,!1,i.sub(x().copy(ua).applyQuaternion(o)),o,1,.23);const n=_().copy(s.hip.quaternion).multiply(s.body.quaternion).invert(),a=s.scabbard;a.quaternion.copy(n).multiply(o).multiply(_(-C*.5,0,.095)),a.scale.set(.877,.825,.868);const c=e.socket("handL",x().copy(ua));a.position.copy(s.body.worldToLocal(c)).add(x(0,.112,0).applyQuaternion(a.quaternion)),n.copy(a.quaternion).invert().multiply(n);const l=x(.061*k(t*2.13),-1,.047*F(t*1.574)).normalize().applyQuaternion(n);s.tassel.quaternion.setFromUnitVectors(x(0,-1,0),l);const f=e.mat.uniforms;f.uGrasp.value.y=.985,f.uFace.value.z-=.067,f.uFace.value.x-=.109,s.upperR.rotation.z-=.068,s.foreR.rotation.x+=.084,s.handR.rotation.x-=.071,e.fitSleeves()}pose(e,t,s,o,i){const n=t==="realm",a=t==="gear",c=a&&this.close&&this.slot===6;c?e.carry.progress>.728&&(this.showing=E(this.showing+i*2.314)):this.showing=E(this.showing-i*3.89);const l=q(0,1,this.showing),f=.021*k(o*1.26)+.015*F(o*.67);e.tilt=n?0:B(-.034+f,-.203+.027*k(o*1.441),l),e.look=l*.163+(n?0:.036)*k(o*.61),t==="arts"&&(e.tilt-=.103,e.look+=.236);for(let d=0;d<6;d++)this.gear[d]=a&&d===this.slot?qt[this.item]?.name??s.gear[d]:s.gear[d];const h=a&&this.slot===6?this.item===14?"river":"old":s.weapon;if(e.equipment(this.gear,h),e.steel=h==="river"?.21:0,e.armed=c||this.showing>0,e.action(n?"rest":"idle",1),!n&&!e.armed&&!e.sword&&e.movement.repose.exhibit(i,Oe(C-e.yaw)),e.pose(i,!0),t==="arts"&&this.atSide(e,o),l>0&&e.sword){const{at:d,dir:p,face:u}=this.grip;d.set(.105+.024*k(o*.94),.079+.016*k(o*1.52),-.387+.017*F(o*1.12)),p.set(-.611+.052*k(o*1.197),.811+.053*F(o*1.153),-.118-.036*k(o*.623)),u.set(.375*k(o*1.89),.273*k(o*1.93),-1),e.carry.overhead(e,.48,l,this.grip),e.carry.tassel(e,i);const m=e.mat.uniforms;m.uGrasp.value.y=B(m.uGrasp.value.y,1,l),m.uFocus.value.x=B(m.uFocus.value.x,.003-.006*k(o*1.143),l),m.uFocus.value.y=B(m.uFocus.value.y,-.004+.004*k(o*.94),l)}e.finishPose(i)}frame(e,t,s){let o=2.074,i=.092;const n=this.target.set(0,.958,0);if(t==="realm")n.y=.462,o=1.478,i=.157;else if(t==="arts")n.y=1.183,o=1.371,i=.069;else if(this.showing>0||this.close&&this.slot===6){const c=q(.061,.979,this.showing);e.model.localToWorld(n.set(-.174*c,.958+.496*c,-.237*c)),o=B(2.074,1.809,c),i=.077}else if(this.close)switch(this.slot){case 0:e.socket("head",n.set(0,.078,.009)),o=.587,i=.063;break;case 1:e.socket("body",n.set(0,.191,0)),o=.866;break;case 2:e.socket("foreL",n.set(0,-.18,0)),o=.474,i=.058;break;case 3:n.set(0,.316,.013),o=.812,i=.146;break;case 4:n.set(0,.16,.068),o=.617,i=.253;break;case 5:this.item===11?e.socket("tassel",n.set(.031,-.11,.021)):e.socket("charm",n.set(0,this.item===12?-.058:0,0)),o=this.item===11?.431:.307,i=.037;break}const a=1-Math.exp(-9.27*s);this.centre.lerp(n,a),this.span=pe(this.span,o,9.27,s),this.pitch=pe(this.pitch,i,8.2,s)}}const K8=`
varying vec3 world;
void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Z8=`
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
}`;function hh(r,e,t,s){const o=[x(),x()],i=[x(),x()],n={center:{value:x()},studioMap:{value:e},lightToNDC:{value:t},keyDir:{value:s},tStone:{value:r.maps.crag},tGrain:{value:r.maps["crag.nor"]},toe:{value:o},heel:{value:i}},a=new vt(new As(2.26,2.2),new Pe({uniforms:n,vertexShader:K8,fragmentShader:Z8,transparent:!0,depthWrite:!1}));return a.name="石坪 · 鞋底接触",a.rotation.x=-Math.PI/2,a.position.y=.004,{mesh:a,fit:l=>{a.position.set(l.pos.x,.004,l.pos.z),n.center.value.copy(l.pos);for(let f=0;f<2;f++){const h=f===0?"footL":"footR";l.socket(h,o[f].set(0,-.094,-.146)),l.socket(h,i[f].set(0,-.099,.026))}}}}const fh=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,J8=`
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
 }`,e9=`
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
 }`;function t9(r,e,t){const s=te(2029),o={value:0},i=new Pe({uniforms:{...t,tStone:{value:r.maps.crag},tBump:{value:r.maps["crag.nor"]}},vertexShader:fh,fragmentShader:J8,side:nt}),n=(a,c,l)=>{for(let f=0;f<c;f++){const h=c===1?0:.004+s()*.004,d=W/c,p=a.map(([b,y])=>new Vt(b,y)),u=new Rd(p,c===1?120:16,f*d+l+h,d-2*h),m=u.getAttribute("position"),g=c>1?(s()-.5)*.005:0;for(let b=0;b<m.count;b++){const y=b<p.length||b+p.length>=m.count;m.setY(b,m.getY(b)+g-(y&&c>1?.007:0)+(s()-.5)*.0018)}u.computeVertexNormals();const v=new vt(u,i);v.name="静台 · 石座",e.add(v)}};n([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),n([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[a,c,l,f,h]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const d=new vt(new As(c,l),new Pe({uniforms:{seconds:o,kind:{value:a}},vertexShader:fh,fragmentShader:e9,transparent:!0,depthWrite:!1,side:Dd}));d.position.set(0,f,h),a===2&&(d.rotation.x=-C*.5),d.renderOrder=2+a,d.name="静台 · 流岚",e.add(d)}return o}function dh(r){const e=new Pe({vertexShader:r.vertexShader,uniforms:r.uniforms,side:nt,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});return e.allowOverride=!1,e}const Un=x(-.67,.85,1.07).normalize();class s9{canvas=document.createElement("canvas");gl;camera=new La(31,1,.12,16);light=new vr(-1.2,1.2,1.2,-1.2,.05,7);scene=new Zn;pedestal=new B0;actor;clock=0;angle=0;target=0;scale=1;active="";fitting=new X8;secondFloor;floor;zoom=1;shadow;depth;partnerDepth;lightToNDC=new Ft;mist;home=0;elevation=0;lift=0;practice;renderer;constructor(e){this.renderer=e,this.gl=new Gh({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new Da(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new fa(2048,2048,da);s.compareFunction=Oh,s.magFilter=s.minFilter=Ro,this.shadow=new rs(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Un}}),this.depth=dh(t),this.scene.add(this.pedestal),this.mist=t9(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:Un}}),this.floor=hh(e,s,this.lightToNDC,Un),this.scene.add(this.floor.mesh);const o=this.canvas,i=new Map,n=()=>{const[a,c]=i.values();return c?Math.max(8,Math.hypot(a.x-c.x,a.y-c.y)):0};o.onpointerdown=a=>{i.size>=2||(i.set(a.pointerId,{x:a.clientX,y:a.clientY}),o.setPointerCapture(a.pointerId),a.preventDefault())},o.onpointermove=a=>{const c=i.get(a.pointerId);if(!c)return;const l=n(),f=a.clientX-c.x,h=a.clientY-c.y;if(c.x=a.clientX,c.y=a.clientY,l)this.scale=E(this.scale*n()/l,.81,1.49);else{const d=5.57/Math.max(240,o.clientWidth);this.target+=f*d,this.elevation=E(this.elevation+.247*d*h,-.282,.451)}},o.onpointerup=o.onpointercancel=o.onlostpointercapture=a=>{i.delete(a.pointerId)},o.ondblclick=()=>{this.target+=Oe(this.home-this.target),this.scale=1,this.elevation=0},o.addEventListener("wheel",a=>{this.scale=E(this.scale-a.deltaY*74e-5,.81,1.49),a.preventDefault()},{passive:!1})}orbit(e,t,s){this.canvas.isConnected&&(this.target+=t*e*3.41,this.scale=E(this.scale-e*s*.81,.81,1.49))}dismiss(){this.practice?.active&&(this.practice.stop(),this.active="")}mount(e,t,s=6,o=13,i=!1,n=-1,a){if(n<0&&this.dismiss(),n>=0&&a){let p=this.practice;p||(p=this.practice=new $8(this.renderer,this.actor),this.scene.add(p.stage));const u=n!==p.current;p.select(n,a),u&&(this.fitting.select(6,13,!1),this.lift=this.elevation=0,this.scale=this.zoom=1,this.angle=this.target=this.home=p.lesson.angle),this.active=t,p.mount(e.closest(".folio")),e.append(this.canvas);return}const c=this.fitting,l=this.active!==t,f=c.close,h=c.slot!==s||c.close!==i||s===5&&c.item!==o,d=c.select(s,o,t==="gear"&&i);e.classList.toggle("is-close",t==="gear"&&i),this.home=d,l?(this.lift=this.elevation=0,this.actor.movement.reset(),this.actor.action(t==="realm"?"rest":"idle",1),this.actor.armed=!1,this.actor.guard=0,this.actor.pose(0),this.active=t,this.angle=this.target=d,this.scale=this.zoom=1,c.reset(t)):t==="gear"&&h&&((i||f)&&(this.target+=Oe(d-this.target)),this.scale=1,this.elevation=0),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:o,actor:i,camera:n,light:a,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),f=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),h=Math.round(l.width*f),d=Math.round(l.height*f);if(!h||!d)return;(s.width!==h||s.height!==d)&&o.setSize(h,d,!1);const p=this.active;if(!p)return;const u=p==="realm",m=p==="gear",g=this.practice?.active?this.practice:void 0;this.clock+=e,this.mist.value=this.clock,this.angle=pe(this.angle,this.target,13,e);const v=this.fitting;if(g){g.draw(e);const L=g.lesson,R=g.current>=7,V=g.current,O=g.time,N=V===0?q(.59,1.14,O)*(1-q(1.36,1.989,O)):V===1?q(.116,.536,O)*(1-q(1.57,2.23,O)):0;v.centre.copy(i.pos),v.centre.y=R?.927:[.947,.956,.913,.921,.863,.914,.855][V]+.447*N,v.centre.z+=R?.081:[.108,.294,.401,.108,.335,.036,-.138][V],v.span=L.span+(V===3?.261:V===4?.127:0)+(V===0?.556:.521)*N,v.pitch=R?.081:.094,g.partner?(v.centre.lerp(g.partner.pos,.5),v.centre.y=.981):V===10?(v.centre.y=1.531,v.span=3.61):V===12?(v.centre.y=1.039,v.centre.z+=.035):V===13&&(v.centre.z-=.128)}else i.yaw=C+(u?0:m?-.153:.39)+.013*k(this.clock*.77)-this.angle,v.pose(i,p,t,this.clock,e),v.frame(i,p,e);this.zoom=pe(this.zoom,this.scale,13,e);const{centre:b,span:y}=v;this.lift=pe(this.lift,this.elevation,11,e);const w=Math.max(g||v.close&&(v.slot===3||v.slot===4)?.047:-.27,this.lift+v.pitch);n.aspect=h/d,n.zoom=this.zoom;const z=y*.5/Math.tan(n.fov*C/360),S=g?this.angle:0,M=z*F(w);n.position.set(b.x-M*k(S),b.y+z*k(w),b.z+M*F(S)),n.lookAt(b),n.updateProjectionMatrix();const j=u?.462:.941,T=g?.partner,A=T?b:i.pos,P=T?2.236:1.2;a.right!==P&&(a.left=a.bottom=-P,a.right=a.top=P,a.updateProjectionMatrix()),a.position.copy(Un).multiplyScalar(3.54),a.position.x+=A.x,a.position.z+=A.z,a.position.y+=j,a.lookAt(A.x,j,A.z),a.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),o.setRenderTarget(this.shadow),g&&(g.stage.visible=!1),this.secondFloor&&(this.secondFloor.mesh.visible=!1),this.pedestal.visible=this.floor.mesh.visible=!1,c.overrideMaterial=this.depth,T&&(T.model.material=this.partnerDepth??=dh(T.mat)),o.render(c,a),T&&(T.model.material=T.mat),this.pedestal.visible=u,this.floor.mesh.visible=m||!!g,g&&(g.stage.visible=!0),(m||g)&&this.floor.fit(i),T&&!this.secondFloor&&(this.secondFloor=hh(this.renderer,this.shadow.depthTexture,this.lightToNDC,Un),this.scene.add(this.secondFloor.mesh)),this.secondFloor&&(this.secondFloor.mesh.visible=!!T,T&&this.secondFloor.fit(T)),c.overrideMaterial=null,o.setRenderTarget(null),o.render(c,n)}}const xs=(r,e,t,s="")=>'<div class="stat-line">'+Xf(r)+e+"<span>"+t+s+"</span></div>",o9=(r,e,t="",s="")=>Ae(r,e,"coin "+t,!0,s);function sd(r,e=!1){const t=tu(r),s=["root","force","step","spirit","eye"],o=p4.map((a,c)=>xs(s[c],h4[a],t[c])).join(""),i=xs("heart","气血",Jt(r))+xs("leaf","体力",Zs(r))+xs("spirit","法力",V0(r))+xs("shield","架势",ba(r)),n=xs("sword","攻击",r2(r))+xs("shield","防御",b4(r))+xs("burst","暴击率",on(g4(r)*100,1),"%")+xs("art","暴击伤害",on(v4(r)*100,1),"%")+xs("guard","削架",on(dl(r)*100,1),"%");return'<aside class="character-sheet">'+S0(e?"战斗属性":"基础属性")+(e?n:o)+S0("四条资源")+i+"</aside>"}function i9(r,e,t,s){const o=r.level<4?0:r.level<8?1:2,i=["初期","中期","后期"],n=["炼气","筑基","金丹","元婴","化神"],a=r.level<10?E(r.xp/ya(r)):1;let c="";for(let u=0;u<10;u++){const m=(161+u*24.22222222222222)*Math.PI/180,g="left:"+(217+Math.cos(m)*181)+"px;top:"+(217+Math.sin(m)*181)+"px";c+='<i class="bead'+(u<r.level?" lit":"")+(u===r.level-1?" current":"")+'" style="'+g+'" title="炼气 '+(u+1)+' 层"></i>'}const f='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(r.level-1+a)/9)+' 360"/></svg>',h=n.map((u,m)=>o9("tier-"+m,u,(m?"sealed":"enlightened")+(s===m?" pointed":""),u+(m?" · 后续境界":" · 当前境界"))).join(""),d=s>0?"<b>"+n[s]+" · 未开启</b>须先修至"+n[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":r.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",p=Ta("<b>灵根共鸣</b>"+hl.map((u,m)=>Ae("element-"+m,"<b>"+u+"</b>"+y4[m],"element"+W0(r.element===m))).join("")+Ae("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+f+c+Zf(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+h+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+i[o]+'</i></div><div class="tier-exact">'+i[o]+" · "+r.level+' 层</div><div class="phases">'+i.map((u,m)=>'<span class="'+(m===o?"now":m<o?"before":"")+'"><i></i>'+u+"</span>").join("")+'</div><div class="exp-head">修为<span>'+r.xp+" / "+(r.level>=10?"圆满":ya(r))+'</span></div><div class="exp-track"><i style="width:'+100*a+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+S0("灵根")+'<div class="root-pair">'+Ae("roots",'<span class="hex-bead">'+(r.element===0?Ar(7):ls(["surge","spring","leaf","flame","stone"][r.element]))+"</span>主灵根 · "+hl[r.element]+"<small>灵根共鸣</small>","root-icon")+Ae("closedRoot",'<span class="hex-bead">'+ls("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+Ta(d,"benefits")+"</section>"+Kf(r)+sd(r,e)+(t?p:"")}function n9(r,e,t,s){const o=V1.concat("武器").map((g,v)=>{const b=v===6,y=t2(r,Math.min(5,v)),w=b?r.weapon==="old"?13:14:y.icon,z=b?va(r.weapon):y.name;return Ae("slot-"+v,Ts(w,"gear")+"<span><small>"+g+"</small>"+z+"</span>","gear-slot"+W0(e===v))}).join(""),i=e===6,n=d4(e),a=f4(r,e);n.includes(t)||(t=a);const c=g=>g<13?qt[g].name:va(g===13?"old":"river"),l=g=>g===13||g===14&&Te(r,"riverSword")||g<13&&kr(r,qt[g]),f=qt[t],h=t===a?"已装备":l(t)?"换上":"尚未取得",d=i?"淬炼 +"+(t===13?r.oldRank:r.waterRank):V1[e],p=i?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":f.desc,u=g=>i?"攻击 "+r2({...r,weapon:g===13?"old":"river"}):ma(qt[g].stat,qt[g].n),m=n.map(g=>Ae("garment-"+g,Ts(i?g:qt[g].icon,"gear")+(l(g)?"":"<em>"+ls("lock")+"</em>")+(a===g?"<small>◆</small>":""),"item-cell"+W0(g===t),!0,c(g))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+S0("衣装与佩剑")+o+'</div><section class="gear-alts">'+S0(V1[e]||"佩剑")+'<div class="gear-cells">'+m+"</div>"+Ta((t===a?"":'<span class="try">'+(i||e===5?"试佩":"试穿")+"</span>")+"<small>"+d+"</small><b>"+c(t)+'</b><div class="gilt">'+u(t)+"</div>"+(a!==t?'<div class="faint">当前　'+u(a)+"</div>":"")+'<div class="item-desc">'+p+"</div>"+(l(t)?"":'<div class="known">出处　'+(i?"井底暗河":f.source)+"</div>")+Ae("wear",h,"gilt-btn",l(t)&&t!==a),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+r.level+" 层</div>"+sd(r,!s)+'<div class="weapon-foot">'+S0("剑技 · "+gl(r.art))+Ae("stance","切换为"+(r.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const a9={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},od=[3,1,7,14,4,15,12],r9=[0,1,2,3,4,5,6,7,8,9,10,13];function c9(r,e,t,s){const o=s?250:530,i=414;let n="",a="";const c=d=>{const p=Do[d];return[s?(.5+Math.sign(p.x-50)*.39)*o:p.x*o/100,p.y*i/100]},l=rn(r,e),f=d=>l&&ga(r,e,d),h=d=>l&&o2(r,e,d);for(const[d,p]of Do.entries()){if(s&&!r9.includes(d))continue;const u=K1(e,d),[m,g]=c(d);for(const j of d===13&&s?[10]:p.parent){const[T,A]=c(j),P=f(d)?"live":h(d)?"possible":"",L="M"+T+" "+A+"L"+m+" "+g;n+='<path class="'+P+'" d="'+L+'"/>',P&&(n+='<path class="live shimmer" style="animation-delay:-'+d*.891+'s" d="'+L+'"/>')}const v=d===10,b=f(d),y=h(d),w=d===t,z=v?od[e]:a9[u.icon]??2,S=u.short?u.name+"<br>"+ma(u.bonus,u.n):s&&d===13?"终极绝技":u.name,M=(u.short?"tiny ":"")+(v?"core ":"")+(b?"lit":y?"possible":"dim")+(w?" lit-focus":"");a+='<div class="vertex" style="left:'+m+"px;top:"+g+'px">'+Ae("talent-"+d,Ar(z)+(y?"":"<em>"+ls("lock")+"</em>")+"<small>"+S+"</small>",M,!0,u.name+" · "+ma(u.bonus,u.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+o+" "+i+'">'+n+"</svg>"+Zf(o*.5,i*.4,93)+a+"</div>"}function l9(r,e,t,s){const o=Y0.map(([v,b],y)=>(y===0?"<div>武学 · 流派</div>":y===3?"<div>法术 · 修派</div>":"")+Ae("branch-"+y,v+" · "+b+(r.school===y?"<small>主攻</small>":rn(r,y)?"":ls("lock")),"branch"+W0(e===y))).join(""),i=rn(r,e),n=K1(e,t),a=ga(r,e,t),c=i&&o2(r,e,t),l=r.skills.filter(v=>v.startsWith(e+"-")).length,f=i?a?r.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",h=t===0?Y0[e][2]:ma(n.bonus,n.n),d=a?"已习得":c?"消耗技能点 1":"需先习得 "+n.parent.filter(v=>!ga(r,e,v)).map(v=>K1(e,v).name.split(" · ").at(-1)).join("、"),p=i?d:fl[e],u=(i&&t>0?"习得后常驻生效。":"")+Y0[e][3],g=[gl(r.art),"流泉诀","千川",e2[r.school]].map((v,b)=>Ae("move-"+b,"<span>"+(b===3?Ar(od[r.school]):td(b?b+3:r.art==="blade"?2:3))+"</span><small>"+v+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+S0("流派与修派")+o+"</div>"+Ta("<b>"+Y0[e][0]+" · "+Y0[e][1]+"</b>已激活节点　"+(l+Number(i))+" / "+Do.length+"<br>"+Y0[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+S0("功法天赋树")+Ae("study","演武","gilt-btn study-link")+"</div>"+c9(r,e,t,s)+Kf(r)+Ta("<b>"+n.name+'</b><div class="gilt">'+h+'</div><div class="node-lock">'+p+'</div><div class="node-effect"><span>【功法效果】</span>'+u+"<span>【主攻加成】</span>"+Y0[e][2]+'</div><div class="choice-pair">'+Ae("learn",f,"gilt-btn",!!(c&&(!a||r.school!==e)))+Ae("school",r.school===e?"已主攻":"设为主攻","gilt-btn",i&&r.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+gl(r.art)+'</div><div class="arsenal">'+g+"</div>","node-info")}const h9=(r,e)=>[(r.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+on(4.6*Z1(r),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+x4(r)+"，调息 "+on(5.9*Z1(r),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",e2[r.school]+" · "+Y0[r.school][2]][e],yt=(r,e,t,s,o,i,n,a)=>({name:r,icon:e,quantity:t,kind:s,rarity:o,desc:i,verse:n,quick:a}),$1=["道具","材料","装备","卷册","信物"],id=["默认","数量","品阶"],f9=["凡品","良品","珍品","逸品","仙品"];function Gi(r,e,t){const s=[yt("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),yt(jo[0],1,r.doses,0,2,"服用后回复 "+Math.round(59*ul(r))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),yt(jo[1],2,r.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),yt(jo[2],3,r.balm,0,1,"服用后回复 "+Math.round(32*ul(r))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),yt(jo[3],4,r.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),yt("行路札记",5,r.seen.length,0,1,"石井村十三景，已记下 "+r.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),yt("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),yt("青心草",7,r.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),yt("赤铜矿",8,r.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),yt("铜钱",9,r.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),yt("灵晶",10,r.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),yt("精魄",11,r.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],o=n=>({...yt(va(n===13?"old":"river"),n,1,2,n===13?1:4,n===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:n});s.push(o(13)),Te(r,"riverSword")&&s.push(o(14));for(const n of qt.filter(a=>kr(r,a)))s.push({...yt(n.name,n.icon,1,2,n.token?3:1,ma(n.stat,n.n)+`
`+n.desc,n.source),gear:!0,wear:qt.indexOf(n)});s.push({...yt("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),Te(r,"page")&&s.push(yt("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),Te(r,"record")&&s.push(yt("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(yt("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),Te(r,"letter")&&!Te(r,"letterDone")&&s.push(yt(Te(r,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),Te(r,"letterDone")&&s.push(yt("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(Te(r,"ember")||r.chapter>=5)&&s.push(yt("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const i=s.filter(n=>n.kind===e);return t&&i.sort((n,a)=>t===1?a.quantity-n.quantity:a.rarity-n.rarity),i}function gr(r,e){return e.quick!==void 0?r.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&r.gear[5]===e.name:e.wear>=13?e.wear===(r.weapon==="old"?13:14):r.gear.includes(e.name)}const nd=r=>r.quick!==void 0?"使用":r.wear!==void 0||r.icon===0?"装备":r.kind===3?"参悟":r.kind===4||r.icon===5?"翻阅":"检视";function d9(r,e,t,s,o){const i=$1.map((u,m)=>Ae("group-"+m,ls(["pack","stone","coat","scroll","gem"][m]),"item-type"+W0(m===e),!0,u)).join(""),n=Gi(r,e,s),a=jt(t,n.length),c=n[a],l=Array.from({length:16},(u,m)=>{const g=n[m];if(!g)return'<div class="item-cell"></div>';const v=Ts(g.icon,g.gear?"gear":"relics"),b=g.quantity>0?g.quantity:"—";return Ae("item-"+m,v+"<span>"+b+"</span>"+(gr(r,g)?"<small>"+(g.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+g.rarity+W0(m===a),!0,g.name)}).join(""),f=i2.map((u,m)=>Ae("quick-"+m,Ts(m+1)+"<small>"+r[u]+"</small>","swift"+(r.quick===m?" active":""),!0,jo[m])).join(""),h=gr(r,c),d='<div class="item-quality rare'+c.rarity+'">'+f9[c.rarity]+"</div>"+S0(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+ta(r):"")+"<br>"+$1[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(h?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+Ae("use",nd(c),"gilt-btn")+(c.quick!==void 0?Ae(h&&c.quick?"craft":"prepare",h?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!h||!!c.quick):"")+"</div>",p=Ae("inspect",Ts(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+Ae("priorGroup","‹","turn")+i+Ae("nextGroup","›","turn")+'</div><div class="group-name">'+$1[e]+'</div><div class="item-grid">'+l+"</div>"+Ae("sort",ls("sort")+"排序　"+id[s],"sort-items")+'<div class="belt">'+Ae("group-0",Ts(r.quick+1),"quick-now",!0,"快捷道具")+f+'</div></div><div class="bag-copy">'+d+'</div><div class="exhibit-shadow"></div>'+p+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(o?'<div class="close-inspect">'+p+"<b>"+c.name+"</b>"+Ae("inspect","收起","gilt-btn")+"</div>":"")}const Ol=["游记","头目","异众","人物","山川志","纪行"],p9=["main","spring","herbs","letter","vista"],$t=(r,e,t,s,o,i="",n=!1)=>({name:r,picture:e,tag:t,verse:s,body:o,foot:i,hidden:n}),u9=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function Q1(r,e){switch(e){case 0:return p9.map((t,s)=>{const o=Ys(r,t),i=o.done?"已了结":t==="main"?"主线 · "+o.label:t==="vista"?"游历 · "+r.seen.length+" / 13":"支线 · 石井村";return{...$t(R4[t],[10,11,12,13,14][s],o.goal,u9[s],o.text,i),quest:t}});case 1:return[$t("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),$t("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",r.chapter<3)];case 2:return[$t("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),$t("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),$t("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),$t("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),$t("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[$t("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),$t("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),$t("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),$t("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),$t("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",r.chapter<4)];case 4:return Ze.map((t,s)=>({...$t(t.name,s,"人界 · 石井村",r.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",r.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",r.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[$t("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+r.seen.length+` / 13
归元阵　`+r.circles.length+` / 6
开启宝箱　`+X2.filter(t=>r.opened.includes(t.id)).length+" / "+X2.length+`
破敌　`+r.victories+`
卸势　`+r.parries+`
完美闪避　`+r.dodges+`
处决　`+r.finishers,"主灵根 · "+hl[r.element]),$t("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),$t("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function m9(r,e,t,s){const o=Q1(r,e),i=jt(t,o.length),n=o[i],a=n.quest,c=a&&r.target===a,l=o.map((v,b)=>Ae("entry-"+b,(v.hidden?"？？？":v.name)+(v.quest===r.target?"<i>◆</i>":v.site&&r.seen.includes(Ze[b].id)?"<i>·</i>":""),"record"+W0(b===i))).join(""),f=Ol.map((v,b)=>Ae("chapter-"+b,(e===b?"▾　":"　")+v,"chapter"+W0(e===b))+(e===b?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),h=n.hidden?"未录":n.name,d=n.hidden?"行至山门再记。":n.tag,p=n.hidden?"":Ts(n.picture,e===4?"landprints":"etching"),u=Ae("unroll",'<div class="parchment"><strong>'+h+"</strong><span>"+d+"</span><i>石井<br>村志</i>"+p+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),m=n.hidden?"此人尚未现身。":n.body,g=a&&Ys(r,a).dest?Ae("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?Ae("forget","停止追踪","gilt-btn"):""):n.site?Ae("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+S0("影神图 · "+Ol[e])+'<div class="chapters">'+f+'</div></section><div class="book-copy scrollable">'+S0(h)+'<div class="poem">'+(n.hidden?"":n.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+m.replace(/\n/g,"<br>")+"</div>"+(n.hidden?"":'<div class="book-foot">'+n.foot+"</div>")+(a?'<div class="entry-tag">'+d+"</div>":"")+'<div class="record-actions">'+g+"</div>"+Ae("unroll",_f("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+u+'<div class="inscription"><b>'+h+"</b>"+m+"</div>"+Ae("unroll","合拢长卷","gilt-btn")+"</section>":u)}const Ec=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],g9=["pad","monitor","settings","audio","text","compass","folder"],oi=(r,e,t,s,o)=>({key:r,name:e,desc:t,values:s,labels:o}),is=(r,e,t)=>oi(r,e,t,[!1,!0],["关闭","开启"]),o0=(r,e,t,s=0,o=1,i=.05,n=100)=>({key:r,name:e,desc:t,band:[s,o,i,n]}),C0=(r,e,t,s)=>({key:r,name:e,desc:s,read:t}),ph=["轻量","均衡","精细","极致"],uh=r=>r.r.gl.domElement.width+" × "+r.r.gl.domElement.height;function Bc(r,e,t){switch(r.prefs,e){case 0:return[C0("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),o0("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),is("inverted","纵向反转","反转环视时镜头的上下方向。"),is("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),o0("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),o0("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),oi("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),is("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),o0("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[C0("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),C0("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),C0("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),C0("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),C0("resolution","渲染分辨率",uh(r),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),oi("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),is("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...o0("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},o0("shake","镜头抖动","降低受击时的画面晃动。"),o0("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[oi("quality","画面品质","控制阴影、草木与体积光。精细、极致在设备支持时启用多重采样，改善发丝和远景边缘。手动更改会关闭自动调节。",[0,1,2,3],ph),is("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+ph[r.r.quality]+"。"),oi("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),o0("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),o0("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),o0("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),o0("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),C0("resolution","渲染分辨率",uh(r),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[o0("volume","主音量","调整游历、菜单与战斗的总音量。"),o0("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),o0("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),o0("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),C0("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[is("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),is("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),is("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),is("showFps","性能信息","显示帧率与当前渲染分辨率。"),is("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[oi("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),oi("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),is("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[C0("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[C0("slot","游历时长",r.saved?E1(r.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[C0("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...r.saved?[C0("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],C0("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class v9{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return Bc(this.g,this.group,this.inGame)}choose(e){this.group=jt(e,Ec.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return on(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?ls("monitor"):"﹀")+"</i>";const[s,o,i]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const o of s.battle.all)o.active&&!o.aggro&&o.hp>0&&o.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(i=>i.key===t)||Bc(this.g,2,this.inGame).find(i=>i.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const o=this.list.findIndex(i=>i.key===t);o>=0&&this.focus(o),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=jt(e,t.length);const s=t[this.row],o=document.querySelector(".preview-copy");o&&(o.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((i,n)=>i.classList.toggle("paper",n===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,o,i]=t.band;this.update(t.key,Math.min(o,Math.max(s,Number((Number(this.field(t))+i*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[jt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=jt(this.row,t.length);const s=t[this.row],o=Ec.map((a,c)=>Ae("prefs-"+c,ls(g9[c])+a,"prefs-group"+W0(c===this.group))).join(""),i=t.map((a,c)=>{const l=Ae("option-"+c,a.name,"pref-label")+'<div class="option-value">'+this.value(a)+"</div>";return(a.header?S0(a.header):"")+'<div data-row="'+c+'" class="option-row'+W0(c===this.row)+'">'+l+"</div>"}).join(""),n=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:Bc(e,2,this.inGame)[3])+"</div>"+Ae("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+o+Ae("exit",ls("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+S0(Ec[this.group])+i+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+n}}class b9{constructor(e){this.g=e,this.prefs=new v9(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;lesson=-1;leaveStudy(){this.lesson=-1,this.studio?.dismiss()}trial(e){if(this.lesson<0)return!1;const t=e==="up"?"earlier":e==="down"?"later":e==="left"?"retreat":e==="right"?"advance":e==="burst"||e==="attack"?"tempo":e==="capture"||e==="interact"&&this.g.input.gamepad?"repeat":e==="confirm"||e==="jump"||e==="interact"?"hold":"";return t?(this.act(t),!0):!1}closeUp=!1;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return Q1(this.g.s,this.chapter)[this.entry]}get activeItem(){return Gi(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(sn,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.leaveStudy(),this.closeUp=!1,this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=jt(e,7),this.garment=f4(this.g.s,this.slot)}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,Q1(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",nd(t)],t.quick!==void 0?[t.quick&&gr(e,t)?"craft":"prepare",t.quick&&gr(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(i,n,a)=>Ae(i,t?a:_f(n,a),"command");if(this.page==="arts"&&this.lesson>=0)return _8(e,t,this.studio?.practice?.speed||0);const o=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+(this.page==="gear"?s("closeup",e?"RS":"V",this.closeUp?"全身":"细看"):this.page==="arts"?s("study",e?"RS":"V","演武"):"")+o.map(([i,n],a)=>s(i,(e?["A","X","Y"]:["↵","X","Y"])[a],n)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let o="";switch(s){case"realm":o=i9(t,this.details,this.roots,this.tier);break;case"gear":o=n9(t,this.slot,this.garment,this.details);break;case"arts":o=this.lesson>=0?Y8(this.lesson,e.input.gamepad,e.input.touch):l9(t,this.branch,this.node,e.prefs.portrait);break;case"pack":o=d9(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":o=m9(t,this.chapter,this.entry,this.expanded);break;case"settings":o=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+c8(e.s,s,this.title,e.input.gamepad)+Bl()+'<article class="folio-content">'+o+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,o=t/s<.99,i=o?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(i)),e.classList.toggle("portrait-folio",o),e.classList.toggle("pocket",i<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new s9(this.g.r)),this.studio.mount(e,this.page,this.slot,this.garment,this.closeUp,this.lesson,this.g.s),this.studio.practice&&(this.studio.practice.sound=t=>this.g.audio.signal({...t,at:this.g.position,power:t.power*.49})),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const o=s.getBoundingClientRect(),i=t.getBoundingClientRect(),n=s.clientHeight/o.height;i.top<o.top?s.scrollTop+=(i.top-o.top-5)*n:i.bottom>o.bottom&&(s.scrollTop+=(i.bottom-o.bottom+5)*n)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,o=t.battle;s.hp=Math.min(s.hp,Jt(s)),s.mp=Math.min(s.mp,V0(s)),o.energy=Math.min(o.energy,Zs(s)),o.armor=Math.min(o.armor,ba(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(sn);this.g.openTab(t[jt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.lesson>=0?(this.leaveStudy(),this.redraw(),!0):this.closeUp?(this.closeUp=!1,this.redraw(),!0):this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=jt(e,$1.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=jt(e,Ol.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=jt(e,Y0.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!rn(s,e))return this.notice(fl[e]);if(ga(s,e,t))return this.act("school");if(!o2(s,e,t))return this.notice("需先参悟前置节点");if(!u4(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(s2(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,o=s.skills.filter(n=>!n.startsWith(e+"-")),i=s.skills.length-o.length;if(!i)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+Y0[e][0]+"」将返还 "+i+" 点技能点，其他分支保持不变。",()=>{s.skills=o,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!Te(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=qt[t];if(!kr(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!Te(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=Gi(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const o=t.quick;t.quick=s.quick;const i=ml(t);if((!i.hp||t.hp>=Jt(t))&&(!i.mp||t.mp>=V0(t))&&(!i.qi||t.charge>=100)){t.quick=o,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const o=s.wear??5;this.g.openTab("gear"),this.chooseSlot(o<13?qt[o].slot:6),this.garment=o,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&Ys(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const o=s.size<524288?P4(await s.text()):null;if(!o){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+o.level+" 层、已探访 "+o.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!L4(o)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=o,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const o=document.createElement("a");o.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),o.download="石井村-"+new Date().toISOString().slice(0,10)+".json",o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[o,i]=e.split("-"),n=Number(i);switch(o){case"tab":!this.title&&Object.hasOwn(sn,i)&&t.openTab(i);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(o);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=n;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=n,this.roots=!1,this.commit("crystal"),this.notice(y4[n]);return;case"closeup":this.closeUp=!this.closeUp;break;case"slot":this.chooseSlot(n);break;case"garment":this.garment=n;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(n);break;case"talent":if(this.node===n){this.learn();return}this.node=n;break;case"learn":this.learn();return;case"school":if(!rn(s,this.branch))return this.notice(fl[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+Y0[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"study":this.lesson>=0?this.leaveStudy():this.lesson=0;break;case"lesson":this.lesson=jt(n,Fa.length);break;case"earlier":case"later":this.lesson=I8(this.lesson,o==="later"?1:-1);break;case"hold":this.studio?.practice?.play();return;case"repeat":this.studio?.practice?.again();return;case"advance":case"retreat":{const a=this.studio?.practice;a&&a.seek(a.exact+(o==="advance"?2:-2));return}case"tempo":{const a=this.studio?.practice;a&&(a.speed=jt(a.speed+1,x2.length));break}case"dual":t.prefs.portrait=!t.prefs.portrait,C4(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":if(n===3){this.notice(h9(s,n));return}this.lesson=n===0?W8(s):n+3;break;case"group":this.setGroup(n);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=n;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=Gi(s,0,this.sort).findIndex(a=>a.quick===n);break;case"sort":{const a=this.activeItem;this.sort=jt(this.sort+1,id.length),this.item=Gi(s,this.group,this.sort).findIndex(c=>c.name===a.name);break}case"prepare":{const a=this.activeItem.quick;if(a===void 0)return;if(s.quick===a&&a!==0){this.craft();return}s.quick=a,this.commit("take"),this.notice("快捷使用 · "+jo[a]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(n);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=n;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(n);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=n,this.prefs.list[n]?.band){this.prefs.focus(n);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,a2()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(this.page==="arts"&&(e==="draw"||e==="target"))return this.act("study"),!0;if(this.trial(e))return!0;if(this.page==="gear"&&(e==="draw"||e==="target"))return this.act("closeup"),!0;if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,o=e==="up"?-1:e==="down"?1:0;if(!s&&!o&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const i=e==="guard"||e==="spell"?-1:1,n=s||o,a=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)n&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+n*.05)));else{if(s)return this.change(s),!0;if(o)return this.prefs.focus(this.prefs.row+o),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+i)}break;case"realm":if(this.roots&&n)return this.act("element-"+jt(a.element+n,5)),!0;s?this.tier=jt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=d4(this.slot);s?this.garment=c[jt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(o||i));break}case"arts":{if(e==="stance")return this.g.art(),!0;if(!n){this.setBranch(this.branch+i);break}const c=Do[this.node];let l=1/0,f=this.node;for(const[h,d]of Do.entries()){if(this.g.prefs.portrait&&h>10&&h!==13)continue;const p=d.x-c.x,u=d.y-c.y;if(p*s+u*o<=0)continue;const g=Math.hypot(p,u)+Math.abs(p*o-u*s)*1.3;g<l&&(l=g,f=h)}this.node=f;break}case"pack":n?this.item=jt(this.item+s+o*4,Gi(a,this.group,this.sort).length):this.setGroup(this.group+i);break;case"journal":o?this.entry=jt(this.entry+o,Q1(a,this.chapter).length):this.setChapter(this.chapter+(s||i));break}return this.redraw(),!0}}const Rt=1176,Kn=r=>r==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function y9(r,e){const t=document.createElement("canvas");t.width=t.height=Rt;const s=t.getContext("2d"),o=s.createImageData(Rt,Rt),i=o.data,n=Kn(e),a=Rt/n.s,c=w=>(w-n.x)*a,l=w=>(w-n.z)*a,f=te(9005),h=e==="surface",d=h?r.world.land:r.world.cave,p=h?ve:d.floor,u=h?.59:.14,m=h?Rt:Rt/2,g=new Float32Array((m+1)**2);for(let w=0;w<=m;w++)for(let z=0;z<=m;z++){const S=n.x+z/m*n.s,M=n.z+w/m*n.s;g[w*(m+1)+z]=!h&&!d.limit(S,M)?-6:p(S,M)}const v=(w,z)=>g[E(z,0,m)*(m+1)+E(w,0,m)],b=[89,129,125];for(let w=0;w<Rt;w++)for(let z=0;z<Rt;z++){const S=(w*Rt+z)*4,M=he(m*z/Rt),j=he(m*w/Rt),T=n.x+z/a,A=n.z+w/a,P=v(M,j),L=h?Ye(T,A):-.29,R=h?2:1,V=v(M+R,j)-v(M-R,j),O=v(M,j+R)-v(M,j-R),N=qe(z*.017,w*.017)*5+qe(z*.006,w*.006)*8+(f()-.5)*17,G=E(.1+.46*ce(V,O)/u),Y=E((V*.77+O)*.28,-.81,.96),D=$(P/5-Math.round(P/5)),U=q(14,63,P),Q=h&&D<.053&&G>.23,I=h?[222,208,172]:[186,177,151],K=h?[76,96,91]:[52,62,54],Z=h&&(T>27&&A>6&&A<82&&T<98||T>28&&A<-5&&A>-50||T<-36&&A>-26&&A<74),X=!h&&P<-5?.81:E(U*.27+G*.25+.086-.31*Y+(Q?.154:0)+(Z?.088:0));for(let se=0;se<3;se++){let oe=B(I[se],K[se],X);h&&Z&&T<0&&(oe+=[12,-4,-1][se]),(P<L+.009&&P>-5||h&&P<L)&&(oe=b[se]+.11*N+H(0,15+(P-L)*16),P>L-.16&&(oe+=20));const ie=1-q(.012,.089,ee(z,w,Rt-z,Rt-w)/Rt);i[S+se]=E(oe+N-ie*29,0,255)}i[S+3]=255}s.putImageData(o,0,0),s.lineJoin="round",s.lineCap="round";const y=(w,z,S)=>{s.beginPath();for(const M of w)s.lineTo(c(M.x),l(M.z));s.strokeStyle=z,s.lineWidth=S,s.stroke()};if(h){for(let z=0;z<8200;z++){const S=f()*297-149,M=f()*290-179;if(ve(S,M)<Ye(S,M)||ce(S,M)<30)continue;const j=S<-40&&S>-118&&M>-9&&M<75,T=S>26&&S<110&&M>-50&&M<87;if(!j&&!T&&(f()<.6||Ut(S,M)<.45))continue;const A=c(S),P=l(M);if(j)s.beginPath(),s.arc(A,P,1.61+f()*2.8,0,W),s.fillStyle=f()>.33?"#b0443e52":"#d883687e",s.fill();else{const L=6+f()*12;s.beginPath(),s.moveTo(A,P-L),s.lineTo(A+1.8,P-L*.74),s.lineTo(A+.16,P-L*.7),s.lineTo(A+L*.25,P),s.lineTo(A-L*.21,P-L*.06),s.closePath(),s.fillStyle=f()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const z of Lo){const S=O0(z,1.62);y(S,"rgba(85,65,43,.47)",6),y(S,"#f2ddaa",3.39)}for(const z of Ih){const S=O0(z,.71);y(S,"#503c2e",8.61),y(S,"#dbb87d",5),s.setLineDash([1.7,4.2]),y(S,"#614832",5),s.setLineDash([])}const w=(z,S,M,j,T,A)=>{s.beginPath(),s.arc(c(z),l(S),M*a,0,W),s.fillStyle=j,s.strokeStyle=T,s.lineWidth=A,s.fill(),s.stroke()};w(0,0,12.1,"#e5d2a4a6","#81573772",1.4),w(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[z,S]of[[-4,11],[9,7],[-9,-8],[8,-7]])y([{x:z,z:S},{x:0,z:0}],"#b68c60ab",4.5),y([{x:z,z:S},{x:0,z:0}],"#efdea8",3.3);w(0,0,1.67,"#595c52","#543b2c",1.5),w(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[z,S,M]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let j=0;j<61;j++){const T=3.8*tt(f()),A=j*2.4;w(z+T*k(A),S+T*F(A),.39+.86*f(),M+"82",M+"42",.56)}for(const z of Po){s.save(),s.translate(c(z.x),l(z.z)),s.rotate(-z.rot);const S=a*z.w,M=a*z.d;s.fillStyle="#57391e6b",s.fillRect(-S/2+2.2,-M/2+2.5,S+.8,M),s.fillStyle="#47392e",s.fillRect(-S/2,-M/2,S,M),s.beginPath(),s.moveTo(-S/2,-M/2),s.lineTo(S/2,-M/2),s.lineTo(S/2-3,0),s.lineTo(-S/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let j=-S/2+2.3;j<S/2;j+=2.7)s.fillRect(j,-M/2,.72,M);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-S/2,-M/2,S,M),s.fillStyle="#d2b584",s.fillRect(-S/2-2,-.81,S+4,1.62),s.fillStyle=z.type===3?"#ad4127":"#694c35",s.fillRect(-S*.19,M*.45,S*.38,M*.23),s.restore()}for(const[z,S,M]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(M,c(z),l(S))}else for(const[w,z,S]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(S,c(w),l(z));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,Rt-26,Rt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,Rt-38,Rt-38),t}class x9{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=we("#map-surface"),this.image=we("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",i=>{i.preventDefault(),this.scale(i.deltaY>0?-.4:.4,i.clientX,i.clientY)},{passive:!1});const e=new Map,t=()=>{const[i,n]=e.values();return n?{x:(i.x+n.x)/2,y:(i.y+n.y)/2,d:ce(i.x-n.x,i.y-n.y)}:{...i,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",i=>{i.button!==0||i.target.closest("button")||(e.set(i.pointerId,{x:i.clientX,y:i.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(i.pointerId))}),this.wrap.addEventListener("pointermove",i=>{if(!e.has(i.pointerId))return;e.set(i.pointerId,{x:i.clientX,y:i.clientY});const n=t(),a=n.x-s.x,c=n.y-s.y;!this.dragging&&ce(a,c)<4||(this.dragging=!0,s.d>6&&n.d>6&&this.scale(this.zoom*(n.d/s.d-1),s.x,s.y),this.sx+=a,this.sy+=c,this.transform(),s=n)});const o=i=>{if(!e.delete(i.pointerId))return;if(e.size){s=t();return}if(this.dragging||i.type!=="pointerup")return;const n=this.image.getBoundingClientRect(),a=Kn(this.zone),c=(i.clientX-n.left)/n.width*a.s+a.x,l=(i.clientY-n.top)/n.height*a.s+a.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const h=this.zone==="surface"?Ni(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:h,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",o),this.wrap.addEventListener("pointercancel",o),this.wrap.addEventListener("lostpointercapture",o)}add(e,t,s,o,i,n=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:o,desc:i,live:n})}at(e){const t=Kn(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,y9(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const n of Ze)this.add({...n,zone:"surface"},n.id,"spot",n.name,n.desc,t.seen.includes(n.id));for(const n of f0){if(!Ca(t,n))continue;const a=t.circles.includes(n.id);n.kind==="circle"?this.add(n,n.id,"circle",n.name+"归元阵",a?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",a):n.kind==="eye"?this.add(n,n.id,"spring",n.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):n.kind==="chest"&&!t.opened.includes(n.id)&&(Re(n,e.position)<15||t.chapter===5)?this.add(n,n.id,"chest",n.name,"尚未开启的箱子。"):n.kind==="seal"&&t.chapter===1?this.add(n,n.id,"gem",n.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(n.kind)&&this.add(n,n.id,n.kind==="blade"?"sword":"home",n.name,"井下暗河。")}const s=Ys(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",Ys(t).goal,Ys(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const o=n=>n.kind==="spot"?"<span>"+n.label+"</span>":"",i=this.points.map((n,a)=>'<button class="map-mark mk-'+n.kind+(n.live?" known":" unknown")+'" style="'+this.at(n.p)+'" data-point="'+n.id+'" data-map="'+a+'" aria-label="'+n.label+'" title="'+n.label+'">'+r0(n.kind==="spot"?"circle":n.kind)+o(n)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",i+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+r0("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(n=>n.addEventListener("click",a=>{a.stopPropagation(),this.choose(this.points[+n.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(n=>n.id==="pin"||n.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=we("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,o=e.kind==="circle"&&s.circles.includes(e.id),i=Re(e.p,s.loc),n=e.p.zone===s.loc.zone?i<1.5?"当前位置":"约 "+Math.round(i)+" 米":e.p.zone==="under"?"井下":"地表",a=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?o?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?Ze.findIndex(l=>l.id===(e.kind==="spot"?e.id:Ni(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+Ts(H(0,c),"landprints")+'</div><div class="small-title">'+[a,n].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(o?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",we("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=E(this.sx,-e,e),this.sy=E(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/Kn(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const o=this.zoom,i=this.wrap.getBoundingClientRect(),n=t===void 0?0:t-i.left-i.width*.5,a=s===void 0?0:s-i.top-i.height*.5;this.zoom=E(o+e,1,5.25),this.sx=n+(this.sx-n)*this.zoom/o,this.sy=a+(this.sy-a)*this.zoom/o,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=Kn(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?Ni(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||Ys(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),we("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const mh={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Ue=(r,e,t="",s="ink-action",o=!1)=>'<button type="button" class="'+s+'" data-act="'+r+'" data-id="'+t+'" '+(o?"disabled":"")+">"+e+"</button>",Gn=(r,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+r0(r)+"</button>",Ci=(r,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+r+"</h2>",Bs=(r,e)=>'<div class="ledger"><span>'+r+"</span><b>"+e+"</b></div>",gh=r=>r.loc.zone==="under"?"地下暗河":Ni(r.loc.x,r.loc.z).name,On=(r,e,t=0,s=1,o=.01)=>'<input aria-label="'+r+'" data-opt="'+r+'" type="range" step="'+o+'" min="'+t+'" max="'+s+'" value="'+e+'">',w9=r=>'<div class="small-title">'+r+"</div>",v0=(r,e,t="")=>Ue(r,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),vh=r=>String(r).padStart(2,"0"),k9=r=>r.chapter>=5?"序章已完结":"序章 · 灰烬",z9=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class S9{constructor(e){this.g=e,this.panels=new b9(e),this.atlas=new x9(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",we("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",we("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),o=t.target.closest(".option-row");if(!s&&o&&!t.target.closest("input")){this.panels.act("option-"+o.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const i=t.target.closest(".option-row");i&&!i.classList.contains("paper")&&this.panels.prefs.focus(Number(i.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const o=this.buttons().indexOf(s);o>=0&&(this.focus=o),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const o=s.dataset.opt;if(!o)return;const i=Number(s.value);switch(o){case"sun":e.photoHour=i,this.syncLook();break;case"light":e.r.atmosphere=i;break;case"lens":e.aperture=i;break;case"fov":e.camera.fov=i;break;case"zoom":e.camera.range=i;break;default:Object.assign(e.prefs,{[o]:i}),e.settings()}})}g;layer;atlas;panorama=new B8;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+js.length+(e==="prev"?-1:1))%js.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=we("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+gh(e)+"　·　炼气 "+e.level+" 层　·　"+E1(e.elapsed)+"</div>":"";return`<div class="home-brand">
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
   <div class="top-utility">${Gn("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,o=e.input.touch?"":e.input.gamepad?"Y　":"E　",i=s.descending?"继续飞行":s.active?"落剑":"御剑",n=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",a=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Ue("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Ue("ride","<small>"+o+"</small>"+i,"","tour-index tour-ride")+"</nav>"+(e.prefs.help?'<div class="tour-prompt">'+(s.active?n:a)+"</div>":"")}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+Bl()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+Gn("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+js.map((o,i)=>Ue("tour","<small>"+vh(i+1)+"</small><b>"+o.place.name+"</b><i></i>"+(e===i?"<em>当前</em>":""),String(i),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Ue("tour-open","前往此景　›","","ink-action")+Ue("tour-origin","回到取景点","","paper-link")+Ue("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,o=we(".scenic-verse",this.layer);if(!s&&o.firstChild)return;this.panorama.select(t);for(const n of this.layer.querySelectorAll(".tour-choice"))n.setAttribute("aria-pressed",String(n===e));const i=js[t];o.innerHTML='<div class="panorama-title"><strong>'+i.place.name+"</strong><em>"+wn(i.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+vh(t+1)+"　／　13</div><p>"+i.place.desc+"</p></div>",s&&we(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${Ci("暂歇",k9(t)+"　／　"+gh(t))}
    <div class="pause-list">
     ${v0("play","继续游历","Esc")}
     ${v0("map","舆　图","M")+v0("pack","行　囊","B")+v0("journal","见　闻","N")}
     ${v0("options","设　定")+v0("manual","操作指南")}
     ${v0("rescue","返回归元阵")}
     ${v0("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${E1(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Ue("minus","−")+Ue("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${wn(t.hour)}　${Ia(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${Te(t,"under")?Ue("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${Ir.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Ue("locate",r0("compass")+"林洛","","chart-link")}${Ue("focus-goal",r0("diamond")+"目标","","chart-link")}<span>${r0("circle")}归元阵</span><span>${r0("spring")}灵泉</span></div>
      <div class="map-links">${Ir.filter(s=>t.circles.includes(s.id)).map(s=>Ue("warp",r0("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${w9("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Ue("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${z9.map(([t,s,o])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+o+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(mh).map(s=>Ue("tab",mh[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+Bl()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+Gn("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let o="";if(s.kind==="forge"){const i=n=>{const a=A4(t,n),c=n==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+va(n)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+a.ore+"　铜钱 "+a.copper+"　·　攻击 +4</p>"+Ue("upgrade","淬炼",n))+"</div>"};o=Ci("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+i("old")+(Te(t,"riverSword")?i("river"):"")}else if(s.kind==="eye")o=Ci("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+Bs("修为",t.xp+" / "+(t.level>=10?"圆满":ya(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Ue("grow","打坐升层","","ink-action",t.level>=10||t.xp<ya(t));else{const i=wn(t.hour)+" "+Ia(t.hour)+"　"+ni[e.front].name;o=Ci(s.name,"归元阵　·　"+i)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Ue("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+Q2.map(([n,a])=>Ue("rest",a,String(n),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+Ir.filter(n=>n!==s&&t.circles.includes(n.id)).map(n=>Ue("warp",n.name,n.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Ue("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+o+'<p class="msg">'+e.menuText+"</p>"+Ue("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,o]=t.lines[e.line],i=e.line===t.lines.length-1,n=i&&t.options.length?t.options.map(([a,c])=>Ue("answer",a,c,"dialog-choice")).join(""):Ue("next",i?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+o+'</p><div class="answers">'+n+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=wn(e.photoHour)+"　"+Ia(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+Gn("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${wn(e.photoHour)}　${Ia(e.photoHour)}</span>${Gn("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${Q2.map(([s,o])=>Ue("hour",o,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${Bs("时辰",On("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${ni.map((s,o)=>Ue("front",s.name,String(o),"preset"+(o===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${Bs("明暗",On("light",e.r.atmosphere,.25,2))}
       ${Bs("视野",On("fov",e.camera.fov,25,82,1))}
       ${Bs("距离",On("zoom",e.camera.range,.68,12))}
       ${Bs("虚化",On("lens",e.aperture,0,2.4))}
       ${Ue("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Ue("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Ue("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,o=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,o.className="mode-"+s,o.hidden=s==="play"&&!e.touring;let i="";switch(s){case"title":i=this.titleScreen();break;case"play":e.touring&&(i=this.tourBar());break;case"album":i=this.album();break;case"help":i=this.pause();break;case"options":i=this.panels.draw();break;case"menu":i=this.menu();break;case"photo":i=this.photo();break;case"rest":i=this.rest();break;case"talk":i=this.dialogue();break;case"travel":e.passage.active?(o.classList.add("shaft"),i=Ue("skip","略过　›","","skip")):i='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":i='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Ue("reject","返回")+Ue("yes","确认")+"</div></section>";break;case"lost":i='<div class="lost-copy">'+Ci("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Ue("revive","回到"+at[t.last].name+"归元阵")+"</div>";break;case"intro":i='<div id="shadow-line"><b>黑衣人</b>你以为……只有一把剑？</div>'+Ue("skip","略过　›","","skip");break;case"ending":i='<div class="end-copy">'+Ci("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+Bs("山川志",t.seen.length+" / 13")+Bs("破敌",t.victories)+Bs("游历",E1(t.elapsed))+"</div>"+Ue("continue","继续游历")+"</div>";break}o.innerHTML=i+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}arrival(){const e=document.createElement("div");e.className="shaft-arrival",e.setAttribute("aria-hidden","true"),document.body.append(e);const t=e.animate([{opacity:1},{opacity:0}],{duration:229,easing:"ease-out"});t.onfinish=t.oncancel=()=>e.remove()}handle(e,t){const s=this.g,o=s.s;switch(we(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(o.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const n=this.atlas.chosen;n&&(s.pin(n.id==="pin"?null:n.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+n.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),we('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio&&(this.panels.studio.orbit(e,t.input.orbitX,t.input.orbitY),this.panels.studio.draw(e,t.s)),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,o=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==o&&(this.perf.textContent=o)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=we("#notice");s&&(s.hidden=!0)}}}const M9="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",j9="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",q9="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",T9="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",bh=/[，。、“”？！…：；]/;class Pr{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let o=0,i=.137;for(let n=0;n<e.length;n++){const a=e[n],c=e[n+1];if(bh.test(a)){i+=a==="…"?.29:a==="。"?.36:a==="，"?.214:.112,o=0;continue}const l=o===0,f=!c||bh.test(c),h=j9.includes(a),d=M9.includes(a),p=f?.94:l?.85:o%3===1?.47:.14,u=(q9.includes(a)?.727:h?.316:d?.526:.47)*(.86+.23*p),m=s*(.143+.061*p+(f?.042:0));this.beats.push({start:i,duration:m,jaw:u,round:d?.68:0,spread:h?.55:0,close:T9.includes(a)?.895:0,swing:p}),i+=m,o++}this.duration=i}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=q(.01,.31,e)*q(t+.33,t-.06,e),this.breath=q(0,.25,e)*q(.76,.27,e);for(const s of this.beats){const o=(e-s.start)/s.duration;if(o<-.56)break;if(o>2)continue;const i=q(-.17,.42,o)*q(1.33,.58,o),n=s.close*q(-.39,.04,o)*q(.39,.08,o);if(this.jaw=H(this.jaw,s.jaw*i),this.round=H(this.round,s.round*q(-.27,.33,o)*q(1.38,.59,o)),this.stretch=H(this.stretch,s.spread*i),n>.06&&(this.stretch=-n),this.beat=H(this.beat,s.swing*k(C*E((o+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const a=e-s.start-s.duration;this.gaze=H(this.gaze,q(-.093,.081,a)*q(.38,.16,a)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=H(this.blink,q(-.01,.049,a)*q(.198,.069,a)))}}this.jaw*=1+ee(0,this.stretch),this.stretch=-this.stretch}}function un(r,e,t,s,o,i){const{b:n,mat:a}=r,c=a.uniforms,{expression:l,phrase:f,beat:h,gaze:d}=t,p=l==="grief"?1:0,u=l==="surprise"?1:0,m=l==="warm"?1:0,g=l==="resolve"?1:0,v=l==="urgent"?1:0,b=l==="concern"?1:0,y=q(.01,u?.143:.36,s),w=y*(.57+.43*f)*(e?1:.56),z=p*q(.13,.61,s)*(1-.46*f),S=e?d:0,M=u*q(1.24,.35,s)*y,j=m*(.71+.29*k(1.5*s)),T=c.uFace.value,A=c.uFocus.value,P=e?o:0;c.uSpeak.value=P,T.x=w*(.58*j-.41*p-.21*b-.42*v-.16*g),T.y=e?t.round:0,T.z=w*(.37*v-.32*g-.19*j-.18*p+.26*b)+.91*M,T.w=e?t.stretch:.13*(b+p)*w;const L=t.breath*(.25+.54*u+.21*p),R=E(z+.31*S+.14*b*w),V=e?h*.027+t.breath*.023:0,O=.013*k(r.animTime*2.13)+.024*k(1.36*s+.4);n.body.rotation.x+=.061*M-.066*z-.064*v*w+.022*L,n.body.rotation.y+=O*w,n.neck.rotation.x+=.046*M-.056*R-V*.38,n.head.rotation.x+=.053*M-.082*R-.028*g*w-V*.64,n.head.rotation.z+=w*(.055*(j+b)-.042*p)+O*.54,n.head.rotation.y+=.044*S-.021*u*w,A.y=E(i*.019-.009*R+.0034*M,-.009,.009),A.x=E(.011*r.look-.005*S+.0028*Math.tanh(9*k(2.51*s+.3)),-.012,.012);const N=e?t.blink:q(.24,.301,s)*q(.43,.33,s)*(.89*p+.8*b);c.uBlink.value=H(c.uBlink.value,N);const G=e?q(.173,.768,s)*q(2.768,1.25,s)*(.821+.104*k(5*s)):0,Y=p+b*.36,D=G*(.64+.43*m+.68*u),U=G*(g+v),Q=G*Y;n.upperL.rotation.x+=.34*D+.398*U+.187*Q,n.upperL.rotation.z-=.107*D+.114*U,n.foreL.rotation.x+=.92*D+.63*U+1.27*Q,n.foreL.rotation.y+=.26*D+.223*U+.168*Q,n.handL.rotation.z-=.632*D,n.handL.rotation.y+=.544*U-.64*D,c.uGrasp.value.y=E(c.uGrasp.value.y+.32*Q-.161*D),r.fitSleeves()}const Di=x(),Uc=x(),yh=x(),Gc=x(),Oc=x();function xh(r,e){return e.copy(r.pos).addScaledVector(F9,r.model.scale.y*(r.role==="elder"?1.614:1.641))}const F9=x(0,1,0);function wh(r){r.mat.uniforms.uSpeak.value=0,r.mat.uniforms.uFace.value.set(0,0,0,0),r.tilt=0,r.look=0}class A9{direction=x();offset=x();timer=0;jaw=0;line=new Pr;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){wh(e.actor),this.partner&&wh(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const o=!this.focus,{direction:i,offset:n}=this;i.copy(s.pos).sub(t.pos),i.y=0,i.lengthSq()<.001&&i.set(k(t.yaw),0,-F(t.yaw)),i.normalize();const a=e.r.cam.aspect,c=Re(s.pos,t.pos),l=E(c*1.063,1.33,2.487)+(o?.206:0);xh(t,Di);const f=t===e.actor?-1:1;yh.set(-i.z*f,0,i.x*f);let h=-1e5,d=o?1:this.half;const p=E(Ne(.66,c),.32,.749);for(const u of[d,-d])for(const m of[p,p+.24,p+.53,.926,1.211]){Uc.copy(i).multiplyScalar(F(m)).addScaledVector(yh,u*k(m)).normalize();const g=e.world.c.cameraDistance(Di,Uc,l),v=2.1*ee(1,g/l)-$(m-p)*.68-(u===d?0:.47);v<=h||(h=v,this.half=u,this.span=g,n.copy(Uc))}this.height=(o?1.287:t===e.actor?.91:1.012)*H(1,ee(1.58,1.15/a)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:o,camera:i,r:n}=e,a=e.talking,c=o.get(a.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),i.frame(t);return}this.partner=c;const[l,f,h]=a.lines[e.line],d=l==="林洛"?s:c,p=d===s?c:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(f,h));const u=this.timer+=t,m=Ne(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=Xs(s.yaw,m,13,t),s.look=.036*k(e.time*.93),this.line.sample(u),this.jaw=pe(this.jaw,this.line.jaw,34,t);const g=.019*this.line.beat+.053*k(C*q(0,.37,u))+.017*this.jaw,v=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=E(Ne(v,H(1,Re(s.pos,c.pos))),-.254,.267)*.86-(d===s?g:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=d===c?g:-s.tilt*.56,c.b.head.rotation.z+=.014*k(u*1.67);for(const T of[s,c])un(T,T===d,this.line,u,this.jaw,T===s?s.tilt:-s.tilt);this.focus!==d&&this.select(e,d,p),xh(d,Di);const b=this.span,y=b*(1-.055*q(0,6,e.sceneTime)),w=this.height,z=n.cam,S=z.aspect,M=E((S-.55)/1.16);Gc.copy(Di).addScaledVector(this.offset,y),Gc.y+=E(this.tilt,-.19,.22)+.014*k(e.time*.83),Oc.copy(Di).addScaledVector(this.direction,.166*M+.012),Oc.y-=w*(S<1?.194:.173),z.position.copy(Gc),z.fov=E(360/C*Math.atan(w/(2*b)),23,72),z.updateProjectionMatrix(),z.lookAt(Oc),z.updateMatrixWorld();const j=Di.applyMatrix4(z.matrixWorldInverse);n.displayPass.uniforms.lens.value.set(-j.z-.054,.97),n.uniforms.uPlayer.value.copy(s.pos),n.uniforms.uLantern.value.copy(s.pos),n.uniforms.uLantern.value.y+=.84}}const Wc=x(),ad=x(),P9=x();function _s(r,e,t,s,o=1,i=0,n=e==="R"?n0:ua){o<=0||(r.model.worldToLocal(Wc.copy(t)),Wc.sub(ad.copy(n).applyQuaternion(s)),ka(r,e==="R",Wc,s,o,i))}const L9=[new pn("L"),new pn("R")];function kh(r,e,t){if(e<=0)return;const{b:s,model:o}=r,i=r.role==="smith",n=k(C*e),a=i?.479-.073*t:.564-.026*t;s.hip.position.y=B(s.hip.position.y,a,e),s.hip.position.z+=e*(i?.052:.027)+.032*n,s.hip.rotation.y=B(s.hip.rotation.y,i?-.047:.149,e),s.hip.rotation.z+=e*(i?-.038:.062);for(const c of L9){const{d:l}=c,f=!i&&l===-1,h=q(l===1?.05:0,l===1?.962:.889,e),d=B(l*.159,l*(f?.303:i?.202:.164),h),p=i?-.01:.084,u=B(.054*l+p,f?-.389:i?.405-.088*t:.47,h),m=f?.015:-1.299*q(.029,.947,h),g=f?.094:.076,v=.104/o.scale.y+.104*(o.scale.y-1),b=f?v:v*Math.cos(m)-(i?.181:.192)*k(m);c.goal.set(d,b+g*k(C*h),u),c.orient.setFromEuler(new eo(m,-l*(f?.574:.186),l*(f?.006:.113),"YXZ")),c.pole.set(l*(i?.211:f?.664:.208),0,-1).normalize(),c.solve(s,h)}}function Ke(r,e,t,s,o=t,i=.87,n=0){const{r:a,actor:c}=r,l=a.cam,f=s*H(1,1.46/l.aspect);l.position.copy(e),l.fov=E(360/C*Math.atan(.5*f/H(.08,e.distanceTo(t))),16,81),l.updateProjectionMatrix(),l.lookAt(t),n&&l.rotateZ(n),l.updateMatrixWorld();const h=-P9.copy(o).applyMatrix4(l.matrixWorldInverse).z;a.displayPass.uniforms.lens.value.set(h,i),a.uniforms.uPlayer.value.copy(c.pos),a.uniforms.uLantern.value.copy(c.pos),a.uniforms.uLantern.value.y+=.87}const zh=n0.clone().add(x(0,0,-.362).applyAxisAngle(x(1,0,0),.081)),C9=new Fe().setFromEuler(new eo(.106,-.71,C/2,"YXZ")).multiply(new Fe().setFromAxisAngle(x(1,0,0),-.081));class D9{at=x();rotation=new Fe;grounded=!1;detached=!1;head=x();restore(e){const t=e.people.cast.get("father"),s=t.hammer;this.detached&&t.a.b.handR.add(s),s.position.setScalar(0),s.scale.setScalar(1),s.quaternion.identity(),s.visible=!0,this.detached=this.grounded=!1}fall(e,t){const s=e.people.cast.get("father").hammer;this.detached||(s.updateWorldMatrix(!0,!1),this.at.copy(zh).applyMatrix4(s.matrixWorld),s.getWorldQuaternion(this.rotation).normalize(),e.world.surface.add(s),this.detached=!0);const o=E(t*.744,0,.927),i=this.head.copy(this.at);i.x-=.623*o-.285*o*o,i.z+=.268*o-.113*o*o;const n=e.world.c.sole(i.x,i.z)+.079,a=(Math.sqrt(.14**2+19.62*H(0,this.at.y-n))-.14)/9.81,c=E(o/H(.01,a)),l=H(0,o-a);i.y=this.at.y-.14*o-4.905*o*o,o>=a&&(i.y=n+.031*k(C*E(l/.15))+.005*k(C*E((l-.153)/.072)),!this.grounded&&t<1.38&&e.events.cue("forge",i,.88),this.grounded=!0),s.quaternion.copy(this.rotation).slerp(C9,c),s.rotateZ(.382*k(C*c)+.112*k(47*l)*Math.exp(-l*9)),s.scale.setScalar(B(1.066,1,c)),s.position.copy(i).sub(ad.copy(zh).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion))}}function R9(r){const e=new _e,t=4143413,s=11633742,o=14068848,i=[[-37,-11],[-33,-16],[-20,-18],[1,-19],[23,-17],[34,-12],[39,-3],[39,4],[33,13],[25,16],[14,17],[6,17],[3,14],[1,17],[-16,18],[-33,16],[-37,11],[-30,9],[-32,6],[-39,4],[-34,2],[-32,-1],[-37,-3],[-39,-8]],n=(c,l,f=1)=>x(i[c][0]*.001*f,l,i[c][1]*.001*f);for(let c=0;c<i.length;c++){const l=(c+1)%i.length,f=c>15?9470071:5984323;e.panel(n(c,-.0024),n(l,-.0024),n(l,.0024),n(c,.0024),"steel",f);for(const h of[-1,1]){const d=u=>n(u,h*.00358,.954);e.panel(n(c,h*.0024),n(l,h*.0024),d(l),d(c),"metal",f);const p=x(0,h*.00358,0);e.panel(d(c),d(l),p,p,"steel",t,.058,.036),c<15&&e.rod(n(c,h*.00365,.848),n(l,h*.00365,.848),52e-5,51e-5,"bronze",s,5)}}const a=te(9188);for(const c of[-1,1]){const l=e.frame(0,c*.00365,0,_(c>0?0:C));for(let f=0;f<48;f++){const h=a()*.059-.027,d=(a()-.5)*.026;l.rod(x(h,0,d),x(h-.0016-.006*a(),0,d-.0019*a()),11e-5,4e-5,"metal",J(8546393,.24+a()*.69),4)}l.ring(.011,0,0,.0118,.0118,79e-5,"bronze",s,35,6),l.ring(.011,0,0,.0099,.0099,42e-5,"bronze",o,31,5),l.ring(.03,0,0,.00361,.00361,.00113,"metal",9863529,17,5),l.ball(.03,0,0,.0027,41e-5,.0027,"metal",1382176,9);for(const f of[-1,1]){const h=(d,p)=>x(d*.001,44e-6,p*.001*f);l.tube([h(19,6),h(15,3.3),h(14.3,0),h(10,3.2),h(7,1.6),h(1,1),h(-7,4),h(-14,4),h(-18,11),h(-23,9),h(-29,11)],[37e-5,78e-5,.0012,.00114,91e-5,.001,86e-5,71e-5,8e-4,54e-5,37e-5],"bronze",o,6),l.tube([h(9,2.7),h(9,6),h(12.3,7),h(13,5.3)],65e-5,"bronze",s,5),l.tube([h(-11,4),h(-18,1),h(-21,4),h(-28,5)],49e-5,"bronze",s,5),l.tube([h(-4,4),h(-6,9.2),h(-12,12)],68e-5,"bronze",s,5)}}return e.finish(r.r,r.world.surface,"旧铁片 · 根纹")}const Wn=x(0,1,0),rd=x(.031,-.086,.005),cd=x(-.029,-.085,.005),vo=.572,V9=new Ft().makeBasis(x(0,0,-1),x(-1,0,0),x(0,1,0)),Sh=new Fe().setFromRotationMatrix(V9),Mh=r=>r.socket("head",x(0,.058,-.097)),Hc=(r,e,t)=>_(r,e).multiply(_(0,-C/2+t));function T1(r){r.action("idle",0),r.look=r.tilt=0,r.speed=0,r.walk=0,r.movement.reset(),r.pose(0)}function Nc(r,e,t,s,o){_s(r,e,t,s,o,.24,e==="L"?rd:cd);const i=r.b[`hand${e}`].quaternion,n=r.b[`fore${e}`].quaternion,a=Oe(2*Math.atan2(i.y,i.w)),c=_(0,E(a,-2.1,2.1)*.84*o);n.multiply(c),i.premultiply(c.invert())}class E9{origin=x();headYaw=0;guideYaw=0;stamp=-1;clock=0;mouth=0;voice=new Pr;piece;donor=x();receiver=x();spin=new Fe;turned=new Fe;active=!1;start(e){if(this.active=e.talking?.who==="guide"&&e.s.chapter===4,!this.active)return;const t=e.actor,s=e.people.get("guide");this.origin.copy(t.pos),this.headYaw=t.yaw,this.guideYaw=s.yaw,this.piece||(this.piece=R9(e)),this.stamp=-1,this.piece.visible=!1;const o=s.pos.x+k(vo)*1.046,i=s.pos.z-F(vo)*1.046;t.pos.set(o,e.world.c.support(o,i),i),t.yaw=vo-C,s.yaw=vo,T1(t),T1(s)}end(e){if(!this.active)return;this.active=!1;const t=e.actor,s=e.people.get("guide");this.piece.visible=!1,t.pos.copy(this.origin),t.yaw=this.headYaw,s.yaw=this.guideYaw,T1(t),T1(s),s.mat.uniforms.uSpeak.value=0,s.mat.uniforms.uFace.value.setScalar(0)}frame(e,t){const s=e.actor,o=e.people.get("guide"),i=e.line,[n,a,c]=e.talking.lines[i],l=n==="林洛";i!==this.stamp&&(this.stamp=i,this.clock=this.mouth=0,this.voice.begin(a,c));const f=this.clock+=t;this.voice.sample(f),this.mouth=pe(this.mouth,this.voice.jaw,34,t);const h=(Y,D,U)=>x(Y*F(vo)+U*k(vo),D,Y*k(vo)-U*F(vo)).add(o.pos),d=i===2?q(2.73,3.76,f):i>=3?1:0,p=i<3?0:i===3?f:4.7+f,u=q(0,.959,p),m=q(.308,1.16,p),g=q(1.38,1.657,p),v=q(1.634,2.338,p),b=q(1.831,2.644,p),y=q(2.033,3.154,p),w=i===4?q(.76,2.09,f):0,z=i===0?.082*(1-q(.46,1.27,f)):0,S=q(.217,.873,p);o.tilt=-.053-.236*d+.21*b,o.look=-.137*d+.143*b;const M=i===4?q(1.93,3.21,f):0;s.tilt=.019-z-.425*S+.041*y-.059*w+.286*M,s.look=.102*S-.131*y+.03*M,o.pose(t,!0),s.pose(t,!0),un(o,!l,this.voice,f,this.mouth,o.tilt),un(s,l,this.voice,f,this.mouth,s.tilt),o.b.body.rotation.y-=d*.103*(1-b),o.b.body.rotation.x-=.052*u*(1-b),s.b.body.rotation.y+=.131*S-.061*y,s.b.body.rotation.x-=.083*S+.061*w,s.b.neck.rotation.x-=.075*S,s.b.head.rotation.z+=.029*y,i===4&&(s.mat.uniforms.uFace.value.x-=.2+.16*w);const j=q(1.112,1.512,p),T=h(-.125+.006*j,1.258-.016*j+.0018*k(5.7*p),.517+.009*j),A=h(-.145-.061*v,1.154+.112*v,.226+.105*v).lerp(T,u*(1-v));A.y+=.067*k(u*C)+.071*k(C*v)+.019*(1-j)*u;const P=h(-.215,1.019,.764).lerp(T,m);P.y-=.057*k(C*m)+.019*(1-j)*m;const L=k(p*2.864);P.lerp(h(-.072+.095*w+.004*L,1.344+.019*w+.006*k(2.53*p+.6),.707+.113*w+.003*L),y);const R=(.351+.042*L+.019*k(4.13*p))*y+.753*w,V=Hc(1.161+.421*u-.496*v,-.247+.084*u,-.58*(1-u)-.413*v),O=Hc(1.349+.146*m+.353*y+.782*w,.173+.298*y+.217*w,R);Nc(o,"L",A,V,d*(1-b)),Nc(s,"R",P,O,m),o.mat.uniforms.uGrasp.value.y=B(o.mat.uniforms.uGrasp.value.y,.79-.668*q(.973,1.531,p),d),s.mat.uniforms.uGrasp.value.x=B(s.mat.uniforms.uGrasp.value.x,.034+(.129+.023*L)*y+.735*w,m);const N=q(.866,1.146,p)*q(2.316,1.77,p);if(s.mat.uniforms.uPresent.value.x=N*.589+.13*y*(1-w),o.mat.uniforms.uPresent.value.y=N*.789,i===4){const Y=q(.221,1.877,f),D=P.clone().add(h(-.013+.057*(1-w),-.05+.023*w,-.066-.137*(1-w)).sub(o.pos)),U=Hc(1.864+.388*w,-.855-.579*w,.385+.954*w);Nc(s,"L",D,U,Y),s.mat.uniforms.uGrasp.value.y=B(.21,.38,Y),s.mat.uniforms.uBlink.value=Math.max(s.mat.uniforms.uBlink.value,q(1.18,1.52,f)*q(2.137,1.765,f)*.881)}s.finishPose(t),o.finishPose(t);const G=this.piece;G.visible=d>.228,o.socket("handL",this.donor.copy(rd)),s.socket("handR",this.receiver.copy(cd)),G.position.copy(this.donor).lerp(this.receiver,g),o.b.handL.getWorldQuaternion(this.spin).multiply(Sh),s.b.handR.getWorldQuaternion(this.turned).multiply(Sh).multiply(_(0,C)),G.quaternion.copy(this.spin).slerp(this.turned,g),i===3&&f>=1.53&&f-t<1.53&&e.events.cue("take",G.position,.47),this.camera(e,h,f,Mh(o),Mh(s),G.position)}camera(e,t,s,o,i,n){const a=e.line,c=q(0,4.61,s);if(a===0){const l=t(-1.696+.41*c,1.614-.08*c,1.79-.13*c),f=o.clone().lerp(i,.218-.106*c).addScaledVector(Wn,-.142);Ke(e,l,f,1.157-.235*c,o,.89)}else if(a===1){const l=t(-.738+.124*c,1.72-.128*c,-.288+.141*c),f=i.clone().lerp(o,.137).addScaledVector(Wn,-.101);Ke(e,l,f,.747-.086*c,i,1.084)}else if(a===2||a===3&&s<.679||a===3&&s>4.773){const l=a===2?c:a===3&&s>4.773?1-q(4.78,9.4,s):1,f=t(-.712+.103*l,1.576+.012*l,1.372-.164*l),h=a===3&&s<.679?q(0,.723,s):0,d=o.clone().lerp(i,.066).addScaledVector(Wn,-.081-.157*h);Ke(e,f,d,.793-.078*l+.211*h,o,.972)}else if(a===3){const l=q(1.763,3.464,s),f=t(-.656+.341*l,1.548+.305*l,.719+.368*l),h=n.clone().addScaledVector(Wn,-.043+.033*l);Ke(e,f,h,.462-.198*l,n,1.071,.017*k(C*l))}else{const l=t(-.74+.182*c,1.425+.19*c,-.227+.118*c),f=i.clone().lerp(n,.291-.116*c);f.addScaledVector(Wn,-.047),Ke(e,l,f,.782-.132*c,i,.921)}}}const B9=x(),U9=x(0,1,0),G9=x(0,0,-1),bo=x(),F1=x(),jh=x(),$c=x(),Qc=new Fe,qh=new Fe,O9=new Ft,Ic=r=>r.socket("head",x(0,.055,-.099)),Us=(r,e,t)=>x(r,e,t).add(R0);class W9{origin=x();yaw=0;stamp=-1;mouth=0;clock=0;text=new Pr;memory=!1;loose=!1;beats=0;active=!1;start(e){const{actor:t,talking:s}=e;this.memory=s?.who==="memory",this.active=this.memory||s?.who==="father"&&e.s.chapter===2,this.active&&(this.origin.copy(t.pos),this.yaw=t.yaw,this.stamp=-1,this.loose=!1,this.beats=0,t.tilt=t.look=0,t.movement.reset(),t.action("idle",0),t.pose(0),this.memory&&(e.people.billet.visible=!1))}end(e){if(!this.active)return;const{actor:t,people:s}=e,o=s.get("father");if(this.active=!1,t.pos.copy(this.origin),t.yaw=this.yaw,t.look=t.tilt=0,this.loose){const i=t.b;i.scabbard.add(i.weapon),i.weapon.position.set(0,.144,0),i.weapon.scale.setScalar(1),i.weapon.quaternion.identity(),this.loose=!1}s.billet.visible=!0,t.mat.uniforms.uWeld.value.w=0,t.movement.reset(),t.pose(0),o.workWeight=0,o.tilt=o.look=0,o.action("idle",0),o.pose(0)}frame(e,t){const[s,o,i]=e.talking.lines[e.line];this.stamp!==e.line&&(this.stamp=e.line,this.clock=this.mouth=0,this.text.begin(o,i)),this.clock+=t,this.text.sample(this.clock),this.mouth=pe(this.mouth,this.text.jaw,34,t),this.memory?this.embers(e,t):this.repair(e,t,s==="林洛")}emote(e,t){un(e,t,this.text,this.clock,this.mouth,e.tilt)}embers(e,t){const{actor:s,line:o}=e,i=s.b,n=this.clock,a=q(0,4.5,n),c=o===0?q(.29,2.454,n):1,l=o===0?0:o===1?q(.04,1.96,n):1,f=o===2?q(.224,2.81,n):0,h=.014*k(n*2.75),d=q(1.3,2.17,n);s.pos.set(10.309,e.world.land.support(10.309,-6.121),-6.121),s.yaw=.653,s.look=-.027+.07*c,s.tilt=-.107-.241*c,s.action("idle",0),s.pose(t,!0),this.emote(s,!0),i.body.rotation.x-=.138*c+.066*l+.051*f,i.body.rotation.y+=.096*c,i.neck.rotation.x-=.051*f,i.head.rotation.z+=.048*f,i.head.rotation.x+=.04*l-.094*f+h,s.mat.uniforms.uFace.value.x-=.213*f,s.mat.uniforms.uBlink.value=H(s.mat.uniforms.uBlink.value,f*.686);const p=k(C*l),u=l*.029+.01*f,m=li.clone().add(x(-.031+u,.004+.104*p+.002*h,.026-u*.846));_s(s,"R",m,_(.507+.362*p,-.163-.054*l,-.127-.151*l),l,.17),s.mat.uniforms.uGrasp.value.x=.19+.576*q(.654,1,l)-.127*f,s.finishPose(t);const g=Ic(s);if(o===0){const v=Us(-2.971+.38*a,1.269-.145*a,2.937-.642*a),b=g.clone().lerp(R0,.386);Ke(e,v,b.clone().add(x(.065,-.117,0)),2.473-.345*a,b,.49),n>=.813&&n-t<.813&&e.events.cue("forge",R0,.298)}else if(o===1){const v=li.clone().add(x(.802-.122*a,.356+.051*a,.888-.267*a)),b=li.clone().add(x(-.062+.078*l,.033+.068*p,.016));Ke(e,v,b.clone().add(x(-.083*(1-l),-.018+.034*l,0)),.59-.146*d,b,1.05),n>=1.724&&n-t<1.724&&e.events.cue("take",li,.29)}else{const v=g.clone().add(x(.557+.194*a,.067-.301*a,-1.517+.246*a)),b=g.clone().add(x(.153,-.062+.012*f,-.029));Ke(e,v,b,.812-.171*a,g,1.02)}}placeBlade(e,t,s,o=0){const i=e.actor,n=i.b;this.loose||(i.model.add(n.weapon),e.people.billet.visible=!1,this.loose=!0),F1.copy(s).normalize().negate(),$c.crossVectors(F1,U9).normalize(),jh.crossVectors($c,F1),qh.setFromRotationMatrix(O9.makeBasis($c,F1,jh)),n.weapon.position.copy(i.model.worldToLocal(B9.copy(t))),n.weapon.quaternion.copy(i.model.quaternion).invert().multiply(qh),n.weapon.scale.setScalar(1),i.carry.tassel(i,0),i.mat.uniforms.uSteel.value=0,i.mat.uniforms.uWeld.value.set(R0.x,R0.y,R0.z,o)}repair(e,t,s){const{actor:o,line:i}=e,n=this.clock,a=e.people.get("father"),c=q(0,3.84,n),l=i===3?q(.136,.793,n):0,f=i===2||i===3,h=i===4,d=i===1?q(1.688,3.287,n):0,p=i===1?q(.44,1.638,n):i>=2?1:0;a.model.visible=!0;const u=h?10.131:9.977,m=h?-6.066:-6.415;o.pos.set(u,e.world.land.support(u,m),m),o.yaw=h?1.39:1.689,o.look=h?-.38:-.193+.962*l,o.tilt=.042-.305*p+.337*l,o.action("idle",0),o.pose(t,!0),this.emote(o,s),o.b.body.rotation.y+=.473*l,o.b.body.rotation.x-=.054*p-.12*l,o.b.foreL.rotation.x+=.519*l;const g=E((n-.194)/1.389,0,1.956);let v=i===2?B(g%1,.482,q(1.553,1.933,g)):i===3?.482:0;const b=i===2&&this.beats<2&&g>=this.beats+Ji;if(b&&(v=Ji),a.workWeight=f?1:d,a.yaw=f?.205:h?-.416:B(-1.199,.205,d),a.look=h?.638:f?.076+.294*l:.137-.143*d,a.tilt=f?.251*l:-.042,a.action("work",v),a.pose(t),this.emote(a,!s),a.b.neck.rotation.x+=.153*l,a.workWeight>0&&K4(a),b&&(this.beats++,e.events.cue("forge",R0.clone(),1,a)),f){bo.copy(R0).addScaledVector(ar,.558),bo.y-=.009;const z=i===2?1-.165*q(.861,1.47,n)-.835*q(2.248,3.953,n):0;this.placeBlade(e,bo,ar.clone().negate(),z)}else h&&this.receipt(e,a,n);a.finishPose(t),o.finishPose(t);const y=Ic(o),w=Ic(a);if(i===0){const z=Us(-.032+.134*c,.58+.107*c,-.915-.133*c);Ke(e,z,y.clone().add(x(.229,-.154,.023)),1.082-.11*c,y,.923)}else if(i===1){const z=Us(-1.713+.487*c,.65-.097*c,-.47+.018*c);Ke(e,z,w.clone().add(x(-.091,-.133,-.107)),.967+.109*c,w,.941)}else if(i===2&&n<3.283){const z=q(0,3.317,n),S=Us(-.037,.045-.038*z,.012),M=Us(.448+.131*z,.509+.212*z,-.951+.357*z);Ke(e,M,S,.638-.261*z,R0,.917)}else if(i===2){const z=Us(-1.398,.799-.117*c,-.587);Ke(e,z,w.clone().add(x(0,-.091,-.133)),.771,w,1.06)}else if(i===3){const z=Us(-.353,.74+.128*l,-.75+.11*l);Ke(e,z,y.clone().add(x(.135,-.088,.057-.212*l)),.777-.01*c,y,.92)}else if(n<1.946){const z=o.socket("weapon"),S=Us(-.502,.286+.352*c,-.454+.106*c);Ke(e,S,z.clone().add(x(.16,-.014,.026)),.682+.117*c,z,1.06)}else{const z=Us(-2.122+.396*c,.773-.148*c,-.217);Ke(e,z,w.clone().add(x(-.064,-.097,-.137)),.881,w,.873)}}receipt(e,t,s){const o=e.actor,i=q(.186,1.239,s),n=q(1.297,2.218,s),a=q(1.764,3.134,s),c=.041*k(C*i);bo.set(10.369-.097*a,13.189+.026*i+.037*a+c,-6.354-.068*a);const l=x(.948,.174+.206*a,-.227-.344*a).normalize();this.placeBlade(e,bo,l);const f=bo.clone().addScaledVector(l,.441);f.y-=.03+.176*n,_s(t,"L",f,_(.032,1.427,1.518),1-n,.374),t.mat.uniforms.uGrasp.value.y=.057+.11*n;const h=l.clone().applyQuaternion(Qc.copy(o.model.quaternion).invert());Qc.setFromUnitVectors(G9,h).multiply(_(0,0,-1.471-.126*a)),_s(o,"R",bo,Qc,i,1.997),o.mat.uniforms.uGrasp.value.x=.13+.87*q(.881,1.28,s),this.beats<3&&i>=1&&(this.beats=3,e.events.cue("draw",bo.clone(),.45,o))}}const ld=7.26,Hn=3.53,Th=4.229,H9=x(0,0,-1),N9=x(),Yc=x(),$9=x(),Q9=new Fe,I9=_(C/2),Ri=(r,e,t,s)=>q(e,t,r)*q(s,t,r);class Y9{center=x();text=new Pr;hammer=new D9;mouth=0;last=-1;clock=0;frameFocus=x();place=(e,t,s)=>x(e,t,s).add(this.center);start(e){const{actor:t}=e;this.center.set(1.24,e.world.c.support(1.24,-104.27),-104.27),this.last=-1,this.clock=this.mouth=0,this.hammer.restore(e),t.armed=!1,t.look=t.tilt=0,t.pose(0);const s=e.battle.all.find(i=>i.boss).a;s.armed=!0,s.hit=0,s.speed=s.guard=0,s.opacity=1,s.look=s.tilt=0,s.action("idle",0),s.pose(0);const o=e.people.get("father");o.workWeight=0,o.hit=0,o.tilt=o.look=0,o.speed=0,o.action("idle",0),o.pose(0)}finish(e){const t=e.people.get("father"),s=e.battle.all.find(n=>n.boss).a;this.hammer.restore(e),s.model.visible=!1,s.opacity=1,s.hit=0,s.steel=0;const o=at.father;t.pos.set(o.x,e.world.land.support(o.x,o.z),o.z),t.model.visible=!1,t.yaw=o.yaw,t.action("idle",0),t.hit=0,t.opacity=1,t.speed=0,t.pose(0);const i=e.actor;i.tilt=i.look=0,i.action("idle",0),i.movement.reset(),i.pose(0),e.r.displayPass.uniforms.lens.value.set(0,0),this.last=-1}shadow(e,t,s,o){const i=e.battle.all.find(v=>v.boss).a,n=i.b;if(i.model.visible=s<4.93,!i.model.visible)return;const a=q(.01,.71,s),c=q(2.29,Hn,s),l=q(1.39,2.77,s),f=q(2.931,Hn,s)*q(4.59,3.821,s),h=q(2.397,3.48,s),d=Ri(s,2.33,3.58,4.63);i.pos.copy(this.place(.344-.081*c,-.013,-2.65+h*.82)),i.yaw=C+.051,i.opacity=(.69+.31*a)*q(4.914,3.826,s),i.steel=.132,i.armed=!0,i.action("lunge",.093+.317*f),i.pose(t),n.body.rotation.set(-.137-.16*d,.153-.413*f,-.053-.056*d),n.hip.position.y=.847+.079*a-.061*c,n.neck.rotation.set(-.142+.198*a,.046,0),n.head.rotation.set(-.164+.256*a+.086*d,.034-.069*l,.117-.111*l),n.upperL.rotation.set(-.19-.465*f,-.344,-.365-.7*f),n.foreL.rotation.set(.32+.324*l,.061,-.209);const p=i.model.worldToLocal(N9.copy(o)),u=$9.set(.473-.084*l,1.148+.264*l,-.156+.038*l);Yc.subVectors(p,u).normalize();const m=f*(p.distanceTo(u)-1.11);u.addScaledVector(Yc,m);const g=Q9.setFromUnitVectors(H9,Yc);_s(i,"R",i.model.localToWorld(u),g,1,.92),n.weapon.quaternion.copy(I9),n.weapon.position.copy(n0),i.mat.uniforms.uGrasp.value.set(1,.531),i.mat.uniforms.uFace.value.set(-.398,0,-.476,.161),i.mat.uniforms.uFocus.value.set(-.001,-.001-.005*d),i.mat.uniforms.uBlink.value*=.23,s>=2.619&&s-t<2.619&&e.events.cue("strong",i.pos,.89,i),s>=Hn&&s-t<Hn&&(e.events.cue("impact",o,.976),e.events.cue("clash",o,.802)),s>=4.212&&s-t<4.212&&e.events.cue("fall",i.socket("body",x(0,.307,.04)),.83)}actors(e,t,s){const o=e.actor,i=e.people.get("father");e.people.get("guide").model.visible=!1;const n=q(1.571,3.416,s),a=q(2.49,3.482,s),c=Ri(s,Hn,3.799,4.86),l=q(3.527,4.416,s),f=q(1.441,1.994,s)*q(3.471,3.059,s),h=Ri(s,1.137,2.29,3.928),d=q(4.51,6.478,s),p=q(4.741,6.598,s),u=q(6.221,7.26,s),m=q(3.74,4.524,s),g=this.place;i.model.visible=!0,i.opacity=1,i.workWeight=0;const v=B(-4.965,0,n);i.pos.copy(g(v+.073*l,0,B(-.172,0,n)+.071*l-.012*u)),i.yaw=C/2+a*1.213+.122*l,i.speed=f*3.971,i.drive=1,i.side=0,i.tilt=0,i.look=0,i.action("idle",0),i.pose(t,!0);const b=i.b.body;kh(i,d,u),b.rotation.x-=.097*f+.104*a-.134*c+.053*d,b.rotation.y+=-.159*a+.157*d,b.rotation.z+=.106*c-.068*d,i.b.neck.rotation.x+=.067*a-.04*c,i.b.head.rotation.x+=.048*a-.044*d-.199*c+.183*u,i.b.head.rotation.z+=.068*c+.076*d,i.b.upperL.rotation.x+=.58*a,i.b.foreL.rotation.x+=.379*a,i.b.upperR.rotation.z+=.246*a,i.b.foreR.rotation.x+=.054*a,i.mat.uniforms.uGrasp.value.set(B(.971,.19,q(4.08,4.306,s)),.143),i.mat.uniforms.uFace.value.set(-.31*f-.6*c,.42*c,.283*a-.52*d,.12*u),i.mat.uniforms.uSpeak.value=.449*c+.124*l,i.mat.uniforms.uBlink.value=H(i.mat.uniforms.uBlink.value,.922*c),o.pos.copy(g(.368+.092*h-.047*m,0,1.12-.278*a-.271*m-.067*d)),o.yaw=-.159-.292*a-.073*d,o.tilt=0,o.look=0,o.action("idle",0),o.pose(t,!0),kh(o,p,u),o.b.body.rotation.x+=.065*h+.098*c-.136*m-.075*d,o.b.body.rotation.y-=.137*h,o.b.head.rotation.x+=.03*h-.067*l-.037*d,o.b.head.rotation.y+=.085*a-.075*d,o.b.foreL.rotation.x+=.263*h+.233*c,o.b.upperR.rotation.z+=.124*h,o.mat.uniforms.uFace.value.set(-.477*l,.131*c,.82*h+.624*l,-.14*m),o.mat.uniforms.uSpeak.value=.125*h+.323*l+.177*c,o.mat.uniforms.uBlink.value=H(o.mat.uniforms.uBlink.value,.53*c);const y=q(3.222,3.802,s);this.contact(o,i,y,m,q(3.826,4.703,s)),i.finishPose(t),o.finishPose(t),s>=Th&&this.hammer.fall(e,s-Th),this.shadow(e,t,s,i.socket("body",x(.005,.154,.116))),s>=5.88&&s-t<5.88&&e.events.cue("land",i.pos,.478);for(const w of[1.98,2.313,2.633,2.93,3.238])s>=w&&s-t<w&&e.events.cue("step",i.pos,.865)}contact(e,t,s,o,i,n=0){_s(t,"L",e.socket("body",x(.14-.061*n,.251-.257*n,-.116-.033*n)),_(1.58-.407*n,-.451,.289),s,.186),_s(e,"R",t.socket("upperL",x(.081,-.156,-.017)),_(1.79,.166,-.018),i,.214),_s(e,"L",t.socket("upperR",x(.068,-.112,-.104)),_(1.283,.418,.544),o,.139),e.mat.uniforms.uGrasp.value.set(.21+.131*i,.21+.091*o),t.mat.uniforms.uGrasp.value.y=.116+s*.193*(1-n)}frame(e,t){const{actor:s,sceneTime:o}=e,i=e.people.get("father"),n=e.battle.all.find(p=>p.boss).a;this.actors(e,t,o);const a=this.place,c=Ri(o,3.524,3.581,3.856)*e.prefs.shake,l=Ri(o,1.616,1.739,1.827),f=n.socket("head",x(0,.05,-.089)),h=s.socket("head",x(0,.043,-.094)),d=document.getElementById("shadow-line");if(d&&(d.style.opacity=String(q(.155,.487,o)*q(2.797,2.39,o))),o<1.724){const p=q(0,1.88,o),u=a(1.38-.271*p,1.69+.025*p,-1.03-.131*p),m=f.clone().add(x(.102,-.093,.02));Ke(e,u,m,.804-.262*p,f,1.1,-.016)}else if(o<2.57){s.mat.uniforms.uBlink.value=H(s.mat.uniforms.uBlink.value,l*.85);const p=a(1.31+.046*o,1.619,-.466);Ke(e,p,h.clone().add(x(-.015,-.047,-.118)),.564,h,1.06)}else if(o<3.138){const p=q(2.52,3.26,o);Ke(e,a(3.721-.401*p,1.241+.082*p,2.11-.51*p),a(-.537+.397*p,1.043,-.204),2.531-.308*p,i.socket("body"),.48,.013*p)}else if(o<4.412){const p=q(3.221,4.53,o),u=i.socket("body",x(0,.183,.087)),m=a(2.176-.241*p,1.287+.241*p,-.791+.358*p),g=u.clone().add(x(0,.076+.062*p+.021*c*F(87*o),.068*p-.154));Ke(e,m,g,1.229+.018*p,u,.917,.018+.015*c*k(o*92))}else if(o<5.339){const p=this.hammer.head,u=q(4.325,5.439,o);Ke(e,a(-1.756+.054*u,.326,.764-.097*u),p.clone().add(x(.077,.078-.031*u,-.067)),.74-.157*u,p,1.197)}else{const p=q(5.231,7.53,o),u=this.frameFocus.lerpVectors(i.socket("head"),h,.5),m=a(-2.09+.36*p,1.327-.353*p,1.353-.216*p);Ke(e,m,u.clone().add(x(.024,-.21+.068*p,0)),1.395-.366*p,u,.827)}}lines(e,t){const{actor:s,line:o}=e,[i,n,a]=e.talking.lines[o],c=e.people.get("father");o!==this.last&&(this.clock=0,this.mouth=0,this.last=o,this.text.begin(n,a));const l=this.clock+=t,f=i==="林洛";this.text.sample(l),this.mouth=pe(this.mouth,this.text.jaw,34,t);const h=o===2?q(this.text.duration-.32,this.text.duration+.74,l):0;this.actors(e,t,ld+1),un(c,!f,this.text,l,this.mouth,.083),un(s,f,this.text,l,this.mouth,-.083);const d=Ri(l,0,.308,.794),p=k(l*3.42)*.031;s.b.head.rotation.x-=.042+.167*h,s.b.neck.rotation.x-=.085*h,s.b.head.rotation.y+=.024*h,s.mat.uniforms.uFace.value.x-=.234,c.b.head.rotation.x+=.074+.086*d-.526*h+p,c.b.head.rotation.z+=.064+.112*h,c.mat.uniforms.uBlink.value=H(c.mat.uniforms.uBlink.value,.21+.79*h),this.contact(s,c,1,1,1,q(.12,1,h)),s.finishPose(t,!0),c.finishPose(t,!0);const u=q(0,3,l),m=this.place;if(f){const g=s.socket("head",x(0,.048,-.108)),v=g.clone().add(x(-.052,-.036,-.112));Ke(e,m(-1.266+.136*u,1.332,-.526),v,.753-.066*u,g,.937)}else{const g=c.socket("head",x(0,.044,-.108)),v=o===1?m(-.856+.097*u,1.243-.104*u,1.436):m(-.712+.15*u,1.161,1.218-.177*u),b=g.clone().add(x(.069,-.046-.047*h,.071-.023*u));Ke(e,v,b,o===1?.753:.614-.036*u,g,1.17,-.027*h)}}}function zo(r,e,t=1){const s=r.length-1;if(e<=r[0][0])return r[0][t];if(e>=r[s][0])return r[s][t];let o=0;for(;o<s-1&&e>r[o+1][0];)o++;const i=r[o],n=r[o+1],a=n[0]-i[0],c=(n[t]-i[t])/a,l=(e-i[0])/a,f=h=>{if(!h||h===s)return 0;const d=(r[h+1][t]-r[h-1][t])/(r[h+1][0]-r[h-1][0]),p=(r[h][t]-r[h-1][t])/(r[h][0]-r[h-1][0]),u=(r[h+1][t]-r[h][t])/(r[h+1][0]-r[h][0]);return p*u<=0?0:Math.sign(c)*ee($(d),2*$(p),2*$(u))};return B(i[t],n[t],l*l*(3-2*l))+l*(1-l)*a*((1-l)*f(o)-l*f(o+1))}const Jo=12,la=8.07,hd=[new pn("L"),new pn("R")],_9=x(),I1=1.923,w2=2.43,Wl=2.285,ha=(r,e,t,s,o)=>q(r,e,o)*(1-q(t,s,o));function Hl(r,e,t,s,o,i,n,a=.24){if(n<=0)return;_s(r,e,_9.set(t,s,o),i,n,a);const c=r.b[`hand${e}`].quaternion,l=r.b[`fore${e}`].quaternion,f=Oe(2*Math.atan2(c.y,c.w)),h=_(0,E(f,-2.18,2.18)*.779*n);l.multiply(h),c.premultiply(h.invert())}function Nl(r,e,t,s,o,i,n,a,c=1,l=0){r.goal.set(t,s,o),e.model.worldToLocal(r.goal),r.pole.set(r.d*a,-.038,-1).normalize(),r.orient.setFromEuler(new eo(i,n,l,"YXZ")),r.solve(e.b,c)}function fd(r,e,t,s,o,i){r.yaw=i,r.pos.set(t,s,o),r.pose(e,!0),r.model.updateWorldMatrix(!0,!1)}const X9=[[0,-.302,1.012,2.156,-.076,.037,.021,-.236],[.226,-.319,.903,2.087,-.45,-.11,.096,-.17],[.423,-.374,.769,2.011,-.646,-.24,.167,-.03],[.535,-.392,.985,1.922,-.529,-.248,.143,-.061],[.669,-.39,1.33,1.822,-.532,-.11,.105,-.14],[.857,-.342,1.631,1.528,-.547,.136,-.046,-.21],[.993,-.294,1.677,1.324,-.497,.263,-.15,-.119],[1.126,-.256,1.584,1.233,-.529,.176,-.148,-.056],[1.291,-.249,1.719,1.08,-.379,-.038,-.069,-.15],[1.471,-.313,1.664,.893,-.283,-.216,.062,-.254],[1.618,-.384,1.436,.682,-.107,-.22,.13,-.31],[1.794,-.389,.942,.578,.053,-.148,.1,-.376],[1.949,-.366,.146,.523,.066,-.068,.06,-.292],[2.1,-.358,-.704,.501,.012,0,.018,-.121]],K9=[[0,-.135,.156,2.028,0],[.325,-.135,.156,2.028,0],[.459,-.13,.227,2.099,-.611],[.598,-.123,.668,2.118,-.816],[.741,-.083,1.106,1.959,-.725],[.848,-.081,1.279,1.687,-.196],[.962,-.122,1.202,1.328,.074],[1.039,-.145,1.157,1.255,.019],[1.351,-.145,1.157,1.255,.019],[1.478,-.161,1.256,1.189,-.69],[1.607,-.227,1.279,.926,-.739],[1.715,-.254,.911,.734,-.466],[1.845,-.247,.273,.639,-.426],[1.96,-.221,-.445,.598,-.487],[2.09,-.206,-1.27,.521,-.52]],Z9=[[0,-.464,.156,2.253,0],[.456,-.464,.156,2.253,0],[.573,-.477,.246,2.282,-.822],[.681,-.506,.663,2.267,-1.01],[.825,-.53,1.166,2.086,-.971],[.979,-.55,1.39,1.603,-.581],[1.148,-.531,1.397,1.22,-.399],[1.314,-.494,1.199,.78,-.34],[1.468,-.481,1.056,.592,-.567],[1.661,-.511,.722,.452,-.653],[1.791,-.526,.196,.364,-.539],[1.959,-.491,-.635,.385,-.449],[2.092,-.46,-1.429,.377,-.443]];function J9(r,e,t,s){const o=r.actor,i=o.b,n=z=>zo(X9,e,z),a=n(1),c=n(2),l=n(3),f=q(.006,.229,e),h=ha(.506,.807,1.366,1.678,e);fd(o,t,a,Jo+c-.966,l,0),i.hip.position.set(0,.966,0),i.hip.rotation.set(-.068*h,-.128*k(e*5.43),n(6)*.48),i.body.rotation.set(n(4),n(5),n(6)),i.neck.rotation.set(.16*h,-n(5)*.29,-n(6)*.32),i.head.rotation.set(n(7)+.14*h,.094-.56*n(5),-.42*n(6));const d=ha(.015,.167,.581,.863,e),p=q(.656,1.206,e);for(const z of hd){const{s:S,d:M}=z,j=S==="R",T=j?K9:Z9,A=V=>zo(T,e,V),P=.104*F(A(4))-.189*k(A(4))+.056;Nl(z,o,A(1),Jo+(e<.677?H(P,A(2)):A(2)),A(3),A(4),-M*(.126+.197*h),.17+h*(j?.38:.619));const L=i[`upper${S}`].rotation,R=i[`fore${S}`].rotation;if(j){const V=ha(0,.356,.441,.81,e),O=q(.47,.919,e);L.set(.138-V*.957+.78*O,.12+.22*O,.261+.262*V+.262*O+.691*q(1.267,1.748,e)),R.set(.343+.577*V+.452*O-.415*q(.96,1.52,e),.139,.024),Hl(o,S,a+.464,Jo+c+.671,l+.247,_(-.35,-.28,1.862),q(1.464,1.824,e),.43)}else{L.set(.16+.82*p,-.18,-.24-.753*p+.263*q(1.542,1.919,e)),R.set(.306+.257*p,.17,.02);const V=q(.582,.844,e),O=1-q(.174,.309,e);Hl(o,S,-.621-.209*V,Jo+1.073+.278*V+.206*O,1.291+.117*V+.267*O,_(0,-.276,-C/2).multiply(_(C/2-.115-.54*V)),d)}}const u=o.mat.uniforms;u.uGrasp.value.set(.197+.229*h,.148*(1-d)),u.uPresent.value.y=d*.739,u.uFace.value.set(-.361*f,.051,-.216-.392*h,.02),u.uMuscle.value.x=.571*f,u.uSpeak.value=.12*h,o.finishPose(t);const m=q(0,.964,e),g=q(1.36,I1,e),v=s?-.1:.1,b=x(-.234,Jo+1.328+.398*m-.538*g,1.539-.705*q(.247,1.724,e)),y=x(-2.743-.49*v-.353*m+.426*g,Jo+1.614+1.01*m+1.466*g,2.669-.617*m+.191*g),w=x(a,Jo+c+.396,l);Ke(r,y,b,2.007+.55*m+.216*g,w,.374,v*.225*k(e*C))}const _c=[[-.1,4.819,.446,.046],[0,4.56,.422,.012],[.37,3.399,.392,-.122],[.736,2.253,.378,.072],[.966,1.723,.382,-.167],[1.087,1.634,.537,-.258],[1.23,1.711,.959,-.147],[1.408,1.493,1.61,-.181],[1.588,.925,2.268,-.297],[1.694,.59,2.399,-.718],[1.8,.613,2.453,-.665],[2.1,.922,2.469,-.192],[w2,.963,2.45,-.074]],Xc=[[-.14,.965,.731,-.137],[0,.955,.727,-.166],[.167,.703,.69,-.382],[.314,1.017,.568,-.264],[.446,1.46,.406,.003],[.612,1.593,.366,.046]],A1=.498;function Fh(r,e,t,s,o){const i=gt(e);Hl(r,e,-i*.121*s,t,la-.062*s,_(C/2,i*(.756+.147*s)),o,1.16);const n=r.mat.uniforms.uGrasp.value;n[e==="R"?"x":"y"]=B(n[e==="R"?"x":"y"],1-.842*s,o)}function eg(r,e,t,s){const o=r.actor,i=o.b,n=(e-.446)/.368,a=C*n,c=q(.195,.474,e),l=q(.102,.34,e),f=s?l:1-q(1.041,1.268,e),h=s?0:q(1.051,1.56,e),d=s?c:1-q(1.077,1.55,e),p=s?c*k(a):0,u=s?ha(0,.16,.181,.33,e):ha(1.48,1.689,1.8,2.212,e),m=s?-.035*p:.076*Math.sin(5.41*e)*d,v=(s?B(zo(Xc,e),1.46+.326*n-.044*p,q(.441,.603,e)):zo(_c,e))+A1,b=s?zo(Xc,e,2)+.047*p:zo(_c,e,2),y=la-b,w=s?zo(Xc,e,3)-.106*c*(1-F(a))*.5:zo(_c,e,3),z=C*(1+h);fd(o,t,m,v-.96,y,z),i.hip.position.set(0,.96,0);const S=k(C*h);i.hip.rotation.set(-.061*d,.11*d+.217*S,.06*p),i.body.rotation.set(w,-.229*S+(s?.165*p:-.201*d),-.078*p+.061*S),i.neck.rotation.set(-.265*w,.143*p,0),i.head.rotation.set(-.479*w+(s?.433:-.393)*f,-.387*S,.023);for(const j of hd){const{s:T,d:A}=j;let P=0;if(s){const N=(n+(A>0?0:1))*.5,G=Math.floor(N),Y=N-G,D=q(.597,1,Y),U=k(C*D),Q=.73+.652*(G+D)-(A>0?0:.326),I=B(v+.615,1.46+A1+Q,c);Fh(o,T,I,U,f),P=k(C*(n-.23))*A}else{const N=A>0?.771:.431,G=q(1.007,1.11,e);i[`upper${T}`].rotation.set(.67-.493*h,.093*A,A*(.361+.691*S+.17*u)),i[`fore${T}`].rotation.x=.394+.349*S+.269*u,Fh(o,T,v+N+.052*k(7.438*e+.683*A),G,f),P=A*(.811+.174*k(e*7.125))}const L=la-.036-.083*A*P,R=.28+.41*d+.133*u,V=v-.568+.127*P,O=-A*(.072+.039*$(P));if(s)Nl(j,o,B(-.175*A,O,d),B(A1+.108,V,d),B(la-.729+.115*A,L,d),-.55*d,A*.162,R,1,A*.166*d);else{const N=q(1.326,1.584,e),G=k(C*h),Y=.187*A+.113+.152*G,D=A*.196+.068*G*A,U=5.62+A*.221,Q=m+F(z)*A*.218-k(z)*Y,I=y+k(z)*A*.218+F(z)*Y,K=q(1.048,1.278,e),Z=B(B(O,Q,K),D,N),X=B(B(L,I,K),U,N),se=B(V+.159*G*A,A1+.104,N);Nl(j,o,Z,se,X,-.54*d,-.109*A,R,1-q(2.088,2.391,e),-.133*A*d)}}const M=o.mat.uniforms;if(M.uFace.value.set(-.432*d-.62*u,.221*d,-.278*d-.562*u,-.257*S),M.uMuscle.value.x=.776*f,M.uSpeak.value=.194*f+.246*u,o.finishPose(t),s){const j=q(0,Wl,e),T=x(2.759-.384*j,v+.28-1.181*j,8.151-.935*j),A=x(m,v+.145,7.735);Ke(r,T,A,2.441-.23*j,A,.358,-.019*j)}else{const j=q(.54,w2,e),T=1.904*j-.551,A=2.141+.869*q(.739,1.667,e),P=x(m+.38*j,v+.123+.279*j,y+.103*(1-j)),L=x(m+2.814*F(T),v+.132-.651*d+.327*j,y+2.884*k(T));Ke(r,L,P,A,P,.375,-.017*S)}}const tg=[[.281,"step",.34],[.532,"jump",.93],[1.041,"step",1.23],[1.549,"wind",.36],[1.703,"splash",1.3],[2.02,"cord",.71],[2.594,"cord",.655],[3.012,"jump",.69],[3.514,"land",1.33]],sg=[[.213,"jump",1.18],[.389,"cord",1],[.816,"cord",.74],[1.164,"cord",.93],[1.521,"cord",.864],[1.89,"cord",.779],[2.41,"splash",.92],[3.061,"step",1.12],[3.693,"land",.87]];class og{active=!1;down=!0;last=-1;get cut(){return this.down?I1:Wl}get length(){return this.down?I1+w2:Wl+I1}start(e,t){this.active=!0,this.down=t,this.last=-1,e.battle.cancel();const s=e.actor;s.look=s.tilt=0,s.carry.progress=s.combat=0,s.armed=!1,s.pose(0)}frame(e,t){const s=e.sceneTime;s>=this.cut===this.down?eg(e,this.down?s-this.cut:s,t,!this.down):J9(e,this.down?s:this.length-s,t,!this.down);for(const[n,a,c]of this.down?tg:sg){if(this.last>=n||s<n)continue;const l=e.actor.pos.clone();a==="splash"&&l.set(-.433,12.526,.583),a==="cord"&&l.set(0,l.y+1.45,la),a==="step"&&n>.41&&l.set(-.145,13.051,1.255),e.events.cue(a,l,c)}this.last=s;const i=H(1-q(0,.128,s),1-q(.017,.125,$(s-this.cut)),q(this.length-.139,this.length,s));e.ui.layer.style.setProperty("--shaft",String(i))}finish(e){if(!this.active)return;this.active=!1,e.ui.layer.style.removeProperty("--shaft"),e.r.displayPass.uniforms.lens.value.set(0,0);const t=e.actor,{loc:s,yaw:o}=e.s;t.pos.set(s.x,e.world.c.support(s.x,s.z),s.z),t.yaw=o,t.turnSpeed=t.look=t.tilt=0,t.movement.reset(),t.pose(0),e.camera.reset(o,.021),e.camera.frame(0)}}const Ah=r=>(r+24)%24,ig=(r,e)=>$(Oe(r-e));class ng{constructor(e){this.r=e;const t=this.world=new E6(e),s=this.actor=new Da(e,e.root,"hero","林洛"),o=this.input=new Dm(e.gl.domElement),i=this.camera=new Hf(e,s,t.land),n=this.events;this.ride=new yp(e),this.people=new Em(e,t,n),this.markers=new t8(e,t,s),this.battle=new Yf(e,e.root,s,t.land,o,i,this.s,this.prefs,n),this.hud=new m8(e,o,this.battle,this.prefs,n),this.fx=new L8(this),this.ui=new S9(this),this.audio=new E8(this),n.onSignal=a=>{this.fx.signal(a),this.audio.signal(a)},this.settings(),o.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},o.onMenuKey=a=>this.key(a),n.onDeath=()=>this.lost(),n.onBoss=()=>{St(this.s.flags,"atGate"),this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},n.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;passage=new og;dialogue=new A9;farewell=new Y9;hearth=new W9;witness=new E9;ride;world;actor;camera;input;events=new Qf;people;markers;s=Ki();saved=mu();prefs=gu();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=at.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return Rp(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*ll),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,C4(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=at[e]||at.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const i=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;L4(i)?(this.saved=structuredClone(i),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="travel"&&e!=="travel"&&this.passage.finish(this),t==="talk"&&e!=="talk"&&(this.hearth.end(this),this.witness.end(this),this.dialogue.end(this)),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){(this.mode==="intro"||this.talking?.who==="ashes")&&this.farewell.finish(this),this.hearth.end(this),this.witness.end(this),this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+js.length)%js.length,s=js[t];this.started=!1,this.pendingBoss=0,this.talking=null;const o=this.s=Ki();o.seen=Ze.map(i=>i.id),o.cleared=zr.map(i=>i.id),o.opened=f0.filter(i=>["chest","ore","herb"].includes(i.kind)).map(i=>i.id),o.flags=["spring","petal","bamboo"],o.target="none",o.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=o,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):Ki();if(this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear,t.weapon),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&t.chapter===4&&Te(t,"atGate")){this.bossScene();return}}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const o=this.world.c,i=this.actor,n=this.battle;let a=e.x,c=e.z;(!o.limit(a,c)||o.blocked(a,c,o.support(a,c)+.16,.241,1.46))&&(a=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=n.c=o,n.zone=e.zone,i.floor=o.sole,i.yaw=t,i.pos.set(a,o.support(a,c),c),i.stepLift=[0,0],this.s.loc={x:a,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&Re(i.pos,this.s.pin)<3.55&&(this.s.pin=null),n.sync(s),i.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear,this.s.weapon),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode==="travel"){this.passage.active&&["pause","cancel","confirm","jump","interact","skip"].includes(e)&&this.transition(!0);return}if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.passage.active||this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(e=!1){const t=this.passage;this.transitioning&&(e||this.sceneTime>=(t.active?t.cut:.388))&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),(e||this.sceneTime>=(t.active?t.length:1.11))&&(t.active&&!e&&this.ui.arrival(),t.finish(this),this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=at[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=Jt(e),e.mp=V0(e),e.doses=ta(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||Te(e,t)),this.battle.energy=Zs(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=Ah(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=ya(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=Jt(e),e.mp=V0(e),this.battle.energy=Zs(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=A4(t,e);if(!(e==="river"&&!Te(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=va(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!Te(this.s,"riverSword")||(this.s.weapon=e,this.actor.equipment(this.s.gear,e),this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(St(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const o=qt.find(i=>i.token===e.id);e.id==="valleyBox"?(St(t.flags,"cup"),t.doses=ta(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(o?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;St(t.flags,e.id);const s=J1(t);this.events.cue("crystal",x(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&Re(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(St(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",x(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=g8(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.hearth.start(this),this.witness.start(this),this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;this.hearth.end(this),this.witness.end(this);const t=this.talking.who,s=this.s;this.talking=null;const o=e!=="close";if(t==="father"&&o&&(s.chapter===0?(s.chapter=J1(s)>=3?2:1,s.target="main",s.pin=null,St(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=ee(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&o&&(e==="deliver"&&!Te(s,"salve")&&s.herbs>=3?(s.herbs-=3,St(s.flags,"salve"),s.xp+=57,s.doses=ta(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(St(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&o&&(e==="deliver"&&Te(s,"answer")&&!Te(s,"letterDone")?(St(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(St(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(St(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(St(s.flags,"record"),Te(s,"riverSword")||(s.target="spring")),t==="memory"&&!Te(s,"ember")&&(St(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&o){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&(this.farewell.finish(this),s.flags=s.flags.filter(i=>i!=="atGate"),this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0)),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(at.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const o=t.staggered;if(o)return{id:"finish",label:"处决 · "+o.spec.name,at:o.pos};const i=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&Re(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:x(e.souls.x,0,e.souls.z)};let n,a=1/0;for(const c of f0){if(c.zone!==this.zone||!Ca(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||i&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=Re(s,c);if(l>c.range||$(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const f=ig(Ne(c.x-s.x,s.z-c.z),this.camera.heading);let h=l+f*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(h-=.84),c.kind==="forge"&&e.chapter>=4&&(h-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(h-=.73),c.kind==="ember"&&Te(e,"ember")&&(h+=1.42),h>=a)continue;let d=c.name;c.kind==="person"&&(d="交谈 · "+c.name),c.kind==="circle"&&(d=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(d="修炼 · 灵泉之眼"),c.kind==="chest"&&(d="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(d="采集 · "+c.name),c.kind==="well"&&(d="沿古井下到暗河"),c.kind==="seal"&&(d="净化 · "+c.name),c.kind==="forge"&&(d="淬炼兵器"),c.kind==="ember"&&(d="拾起旧火钳"),c.kind==="blade"&&(d="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(d="查看 · "+c.name),n={id:c.id,label:d,at:x(c.x,s.y,c.z)},a=h}return n}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=at[e.id];if(t)switch(t.kind){case"well":this.passage.start(this,!0),this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),St(this.s.flags,"under"),Te(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null});break;case"rope":this.passage.start(this,!1),this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}St(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const o=Ni(s.x,s.z);if((o.id==="square"||o.id==="well"||Re(s,o)<o.r||o.id==="bridge"&&et(s.x,s.z)?.name==="stone")&&!t.seen.includes(o.id)){St(t.seen,o.id),t.xp+=12;const n=t.seen.length===Ze.length;n&&(t.xp+=128,t.copper+=100,St(t.flags,"atlas")),n?this.events.tip("山川志 · 十三景齐集","踏遍石井村　·　修为 +140　·　铜钱 +100",!0):this.hud.arrival.discover(t.seen.length),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&Re(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.farewell.start(this),this.setMode("intro"),this.save(!1)}endScene(){this.battle.all.find(e=>e.boss).a.model.visible=!1,this.camera.reset(-.66,-.09),this.speak("ashes")}renderScene(e){this.farewell.frame(this,e),this.sceneTime>=ld&&this.endScene()}titleFrame(e){const t=this.r,s=this.sceneTime,o=this.actor;o.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*k(s*.071));const i=o.pos,n=.741+.037*k(s*.12),a=-1.47*ee(1,t.cam.aspect/1.53),c=k(n),l=F(n),f=3.48+.278*k(s*.186),h=t.cam;h.fov=h.aspect<1?64:51,h.updateProjectionMatrix();const d=i.x+l*a,p=i.z+c*a;h.position.set(d-c*f,i.y+1.649+.053*k(s*.31),p+l*f),h.lookAt(d+c*14,i.y+2.22,p-l*14),h.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(i),t.uniforms.uLantern.value.copy(i);for(const u of this.markers.entries)u.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const o=this.r.cam,i=this.hideHero?0:-this.actor.socket("head").applyMatrix4(o.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(i,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:o,s:i,camera:n}=this;if(!o.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),Re(s.pos,js[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const a of["realm","arts","gear","settings"])if(t.hit(a)){this.openTab(a);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const a=tr(i);a&&!o.threatened&&(n.yaw=Ne(a.x-s.pos.x,s.pos.z-a.z),n.pitch=-.057),a||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(n.look(t,!!o.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(s.movement.repose.observe(this,e),o.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,i.elapsed+=e,this.prefs.clock&&(i.hour=Ah(i.hour+e/139)),(this.saving||this.autoSave<=0)&&!o.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?ee(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=E(e,1e-4,.054),s=this.r,o=this.input;if(o.poll(t),this.sceneTime+=t,this.mode==="album"){o.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){o.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),o.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const i=this.mode;if(i==="title")this.titleFrame(t);else if(i==="photo")this.photoTick(t);else{if(i==="play"?this.playFrame(t):i==="travel"?this.transition():i==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(i)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);this.mode==="travel"&&this.passage.active?this.passage.frame(this,t):i==="talk"&&this.talking?.who==="ashes"?this.farewell.lines(this,t):i==="talk"&&this.witness.active?this.witness.frame(this,t):i==="talk"&&this.hearth.active?this.hearth.frame(this,t):i==="talk"&&this.talking?this.dialogue.frame(this,t):i==="intro"&&this.renderScene(t)}o.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const n=s.shelter,a=s.cam.position;n.begin(this.zone==="surface"&&this.mode==="play"?this.position:void 0),n.feet(this.actor,a);for(const c of this.battle.all)(c.active||c.boss&&this.mode==="intro")&&n.feet(c.a,a);if(this.zone==="surface")for(const c of this.people.all)n.feet(c.a,a);this.zone==="surface"&&this.mode==="play"&&n.meadow.update(this.time),s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,o){const i=e.startsWith("cave"),n=L1[e]||at[e]||er[e],a=t??(i?0:n.x),c=s??(i?Number(e.slice(4)||5.6):n.z),l=i?"under":L1[e]?"surface":at[e]?.zone||er[e]?.zone||"surface",f=o??(L1[e]?.look??0)*C/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:a,z:c,zone:l},f)}}const ag=`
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
}`,rg=`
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
}`,Kc=(r=1,e=1)=>new rs(r,e,{depthBuffer:!1,minFilter:pa,magFilter:pa,generateMipmaps:!1}),Ph=(r,e)=>new Pe({uniforms:r,vertexShader:Vi,fragmentShader:e,depthTest:!1,depthWrite:!1});class cg{tiles=Kc(12,7);back=Kc();current=Kc();reduce=Ph({scene:{value:null}},ag);meter=Ph({cells:{value:this.tiles.texture},previous:{value:null},daylight:{value:1},rain:{value:0},delta:{value:.016},cut:{value:1},cave:{value:0}},rg);last=x(0,1e6);look=x();gaze=x();zone=-1;lastTime=-1e4;reset(){this.zone=-1}update(e,t,s,o,i,n,a,c,l,f){const h=this.meter.uniforms;o.getWorldDirection(this.gaze);const d=this.zone!==c||this.last.distanceToSquared(o.position)>19.36||this.look.dot(this.gaze)<.682||Math.abs(this.lastTime-l)>.416||Math.abs(h.daylight.value-n)>.39;this.last.copy(o.position),this.look.copy(this.gaze),this.zone=c,this.lastTime=l,t.material=this.reduce,this.reduce.uniforms.scene.value=i,e.setRenderTarget(this.tiles),e.render(t,s);const p=this.current;return this.current=this.back,this.back=p,t.material=this.meter,h.previous.value=p.texture,h.daylight.value=n,h.rain.value=a,h.cave.value=c,h.cut.value=Number(d),h.delta.value=E(f,0,.119),e.setRenderTarget(this.current),e.render(t,s),this.current.texture}}const dd=7.54,pd=29,ud=3.8,md=14;class lg{centre=x(0,1e5);direction=x();sun=x();aim=x();x=x();y=x();up=x(0,1,0);detail=x();local=x();bins=new WeakMap;live=[];epoch=0;collect=e=>{const t=e;if(!t.isInstancedMesh||t.frustumCulled||t.count<2||!t.instanceColor||t.instanceMatrix.usage!==Gt||!(t.layers.mask&78))return;let s=this.bins.get(t);s||(s={epoch:-1,m:t,version:-1,total:0,local:0,detail:0},this.bins.set(t,s)),(this.epoch!==s.epoch||s.total!==t.count||s.version!==t.instanceMatrix.version)&&this.split(s),this.live.push(s)};prepare(e,t,s){this.live.length=0,t.getWorldDirection(this.aim),(this.centre.distanceToSquared(t.position)>.21||this.direction.dot(this.aim)<.9983||this.sun.distanceToSquared(s)>9e-6)&&(this.epoch++,this.centre.copy(t.position),this.direction.copy(this.aim),this.sun.copy(s),this.x.crossVectors(this.up,s).normalize(),this.y.crossVectors(s,this.x).normalize(),this.detail.copy(this.centre).addScaledVector(this.direction,ud),this.local.copy(this.centre).addScaledVector(this.direction,md)),e.traverseVisible(this.collect)}split(e){const{m:t}=e,s=t.geometry;s.boundingSphere||s.computeBoundingSphere();const{center:o,radius:i}=s.boundingSphere,n=t.instanceMatrix.array,a=t.instanceColor.array,{x:c,y:l,detail:f,local:h}=this,d=(g,v)=>{if(g!==v){for(let b=0;b<16;b++){const y=16*g+b,w=16*v+b,z=n[y];n[y]=n[w],n[w]=z}for(let b=0;b<3;b++){const y=3*g+b,w=3*v+b,z=a[y];a[y]=a[w],a[w]=z}}};let p=0,u=0,m=t.count;for(;u<m;){const g=16*u,v=n[g]*o.x+n[g+4]*o.y+n[g+8]*o.z+n[g+12],b=n[g+1]*o.x+n[g+5]*o.y+n[g+9]*o.z+n[g+13],y=n[g+2]*o.x+n[g+6]*o.y+n[g+10]*o.z+n[g+14],w=n[g]*n[g]+n[g+1]*n[g+1]+n[g+2]*n[g+2],z=n[g+4]*n[g+4]+n[g+5]*n[g+5]+n[g+6]*n[g+6],S=n[g+8]*n[g+8]+n[g+9]*n[g+9]+n[g+10]*n[g+10],M=Math.sqrt(H(w,z,S))*i,j=v-h.x,T=b-h.y,A=y-h.z;if(H($(j*c.x+T*c.y+A*c.z),$(j*l.x+T*l.y+A*l.z))>M+pd+2.94){d(u,--m);continue}const P=v-f.x,L=b-f.y,R=y-f.z;H($(P*c.x+L*c.y+R*c.z),$(P*l.x+L*l.y+R*l.z))<=M+dd+2.28&&d(u,p++),u++}e.epoch=this.epoch,e.total=t.count,e.detail=p,e.local=m,t.instanceMatrix.updateRanges.length===0&&(t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceColor.addUpdateRange(0,t.count*3)),t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,e.version=t.instanceMatrix.version}select(e){for(const t of this.live)t.m.count=t[e]}}const Lh=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],hg=r=>new Promise((e,t)=>{new Bh().load(Wh("media/"+r+".webp"),s=>{s.colorSpace=r.endsWith(".nor")?el:Yl,s.wrapS=s.wrapT=mn,s.anisotropy=r==="leaf"||r==="grove"?2:4,r==="sky"&&(s.wrapT=Jc),r==="canopy"&&(s.wrapS=s.wrapT=Jc,s.colorSpace=el,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+r)))});async function fg(r){const e=[...Lh,...Lh.map(n=>n+".nor"),"leaf","grove","sky","faces","wanderers","brocade","dermis","homespun","clothkit","canopy"];let t=0;const s={},o=e.slice();async function i(){for(;o.length;){const n=o.shift();s[n]=await Hh("材质「"+n+"」",()=>hg(n)),r(++t/e.length)}}return await Promise.all(Array.from({length:6},i)),s}const P1=(r,e=0)=>{const t=new fa(r+e,r,da);return t.format=Ed,t.compareFunction=Oh,t.magFilter=t.minFilter=Ro,new rs(r+e,r,{depthTexture:t,depthBuffer:!0,generateMipmaps:!1})},Zc=r=>new vr(-r,r,r,-r,.1,670),fe=r=>({value:r});class dg{constructor(e,t,s,o,i){this.maps=t,this.scans=s,this.gl=new Gh({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const n=this.gl.extensions.has("EXT_color_buffer_float"),a=this.gl.getContext(),c=d=>a.getInternalformatParameter(a.RENDERBUFFER,d,a.SAMPLES),l=c(n?a.RGBA16F:a.RGBA8),f=c(a.DEPTH_COMPONENT24);this.coverage=[2,4].filter(d=>l?.includes(d)&&f?.includes(d));const h={type:n?Rh:q2,generateMipmaps:!1};this.sceneTarget=new rs(4,4,{...h,depthTexture:new fa(4,4,da)}),this.waterTarget=new rs(4,4,{...h,depthTexture:new fa(4,4,da)}),this.resolvePass=new Pe({uniforms:{src:fe(this.sceneTarget.texture),depth:fe(this.sceneTarget.depthTexture)},vertexShader:Vi,depthTest:!0,depthWrite:!0,depthFunc:Vd,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new rs(4,4,{...h,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new Zp(this.root,i,h.type),this.mirror=new Du(h.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,...this.mirror.uniforms,uSkyField:fe(o),uProbeStrength:fe(o?1:0),uScene:fe(this.sceneTarget.texture),uSceneDepth:fe(this.sceneTarget.depthTexture),uVP:fe(new Ft),uClip:fe(new Vt(this.cam.near,this.cam.far)),uScreen:fe(new Vt(1,1)),uDrip:fe(x(.084,.198,0)),uPlunge:fe(new Et(0,0,-5,0)),uWakes:fe(Array.from({length:7},()=>new Et(0,0,-30,0))),uTime:fe(0),uDay:fe(1),uRain:fe(0),uSun:fe(1),uCave:fe(0),uQuality:fe(2),uLight:fe(x(-.63,.79,.35).normalize()),uSky:fe(x(.062,.28,.66)),uHorizon:fe(x(.73,.86,1)),uLampGrid:fe(null),uEvening:fe(0),uClouds:fe(t.sky),uDirect:fe(x(1.6,1.44,1.15)),uAmbient:fe(x(.45,.49,.55)),uPlayer:fe(x()),uObserver:fe(this.cam.position),uFlame:fe(x(12.2,13.5,-10.8)),uAura:fe(x()),uLantern:fe(x()),uFlash:fe(0),uMagic:fe(x()),uFarMap:fe(this.far.depthTexture),uCloseMap:fe(this.close.depthTexture),uFarProj:fe(new Ft),uCloseProj:fe(new Ft),uDetailProj:fe(new Ft),uAtlas:fe(new Et),uTexel:fe(new Vt),tLeaf:fe(t.leaf),tGrove:fe(t.grove)},this.hungDepth=new Pe({defines:{HUNG:1},uniforms:this.uniforms,side:nt,colorWrite:!1,vertexShader:Ii,fragmentShader:this.solidDepth.fragmentShader}),this.plantDepth=Pp(this),this.botanicalDepth=ki(this,!0),this.leafDepth=ki(this,!0,!0),this.bloomPass=new Pe({uniforms:{inputTex:fe(null),axis:fe(new Vt),threshold:fe(.8)},depthTest:!1,depthWrite:!1,vertexShader:Vi,fragmentShader:ap}),this.airPass=new Pe({uniforms:{...this.uniforms,eye:fe(x()),worldRay:fe(new Ft),depthTex:fe(this.sceneTarget.depthTexture)},vertexShader:Vi,fragmentShader:cp,depthTest:!1,depthWrite:!1}),this.contactPass=new Pe({uniforms:{depthTex:fe(this.sceneTarget.depthTexture),radianceTex:fe(this.sceneTarget.texture),pixel:fe(new Vt),span:fe(new Vt),clipRange:this.uniforms.uClip,sun:this.uniforms.uSun,quality:fe(2),lightView:fe(x())},vertexShader:Vi,fragmentShader:tp,depthTest:!1,depthWrite:!1}),this.displayPass=new Pe({uniforms:{adapted:fe(this.meter.current.texture),contactTex:fe(this.contactMask.texture),bounceTex:fe(this.contactMask.textures[1]),daylight:this.uniforms.uDay,weatherFront:this.uniforms.uWeather,lens:fe(new Vt),airTex:fe(this.airTarget.texture),airCell:fe(new Vt),airEnabled:fe(1),inputTex:fe(this.sceneTarget.texture),depthTex:fe(this.sceneTarget.depthTexture),bloomTex:fe(this.bloomB.texture),pixel:fe(new Vt),clipRange:fe(new Vt(this.cam.near,this.cam.far)),sunUV:fe(x()),intensity:fe(1),bloomAmount:fe(.11),vignette:fe(1),damage:fe(0),quality:fe(2),exposure:fe(.96),cave:this.uniforms.uCave},vertexShader:Vi,fragmentShader:rp,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new Kd;root=new Zn;water=new Zn;effects=new Zn;resolvePass;waterTarget;cam=new La(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new Pe({colorWrite:!1,side:nt,vertexShader:Ii,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});hungDepth;plantDepth;botanicalDepth;meadowDepth;leafDepth;casters=new lg;closeCam=Zc(pd);detailCam=Zc(dd);farCam=Zc(224);far=P1(4096);close=P1(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=x();atmosphere=1;coverage;sceneTarget;airTarget;airPass;contactMask=new rs(4,4,{count:2,type:q2,depthBuffer:!1,minFilter:pa,magFilter:pa,generateMipmaps:!1});contactPass;bloomA;bloomB;blitCamera=new vr(-1,1,1,-1,0,1);quad=new vt(new As(2,2),new Pe);bloomPass;displayPass;mirror;meter=new cg;figures=[];stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e],o=Math.min([0,0,1536,2304][e],Math.max(0,this.gl.capabilities.maxTextureSize-s)),i=o>=1024?o:0;if(this.uniforms.uAtlas.value.set(s/(s+i),i/(s+i),i/s,1/Math.max(1,i)),t!==this.far.width||s+i!==this.close.width||s!==this.close.height){this.far.dispose(),this.close.dispose(),this.far=P1(t),this.close=P1(s,i),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const n=this.gl.getRenderTarget();for(const a of[this.far,this.close])this.gl.setRenderTarget(a),this.gl.clear();this.gl.setRenderTarget(n)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],o=this.quality===3?1.42:this.quality===2?1.16:1,i=this.res*Math.min(Math.max(o,devicePixelRatio),s/Math.max(e,t)),n=Math.max(2,Math.round(e*i)),a=Math.max(2,Math.round(t*i));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(n,a,!1);const c=[0,0,88,224][this.quality]*1048576,f=(this.quality===3?[4,2]:[2,4]).find(p=>this.coverage.includes(p)&&n*a*12*p<=c)??0;this.sceneTarget.samples!==f&&(this.sceneTarget.dispose(),this.sceneTarget.samples=f),this.mirror.resize(n,a,this.quality),this.sceneTarget.setSize(n,a),this.waterTarget.setSize(n,a),this.uniforms.uScreen.value.set(n,a);const h=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(n/h)),Math.max(1,Math.floor(a/h)));const d=this.quality>2?3:h;this.airTarget.setSize(Math.max(1,Math.ceil(n/d)),Math.max(1,Math.ceil(a/d))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/n,1/a),this.contactMask.setSize(Math.ceil(n/2),Math.ceil(a/2)),this.contactPass.uniforms.pixel.value.set(1/n,1/a)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:o,color:i=16777215,brightness:n=1,normal:a=.72,scale:c=1,gray:l=0,tri:f=0,gloss:h=.1,emission:d=0}=t,p={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7,ceramic:8,patina:9,culm:10,bark:11,pine:12},u=["lamp","vines","awning"].includes(e),m=["karst","shoal","flowstone","geode"].indexOf(e)+1,g=["copper","cinder"].indexOf(e)+1,v=e==="cliff"||e==="crag",b=m||v?{uFissure:fe(this.maps.schist),uFissureN:fe(this.maps["schist.nor"])}:{},y=new Pe({name:e,defines:u?{HUNG:1}:m?{GROTTO:m}:g?{LODE:g}:v?{OUTCROP:1}:{},vertexColors:!0,side:nt,vertexShader:Ii,fragmentShader:op,uniforms:{...this.uniforms,...b,uAge:fe(p[e]||0),uBase:fe(o?this.maps[o]:null),uDetail:fe(o?this.maps[o+".nor"]:null),uTint:fe(new mt(i).multiplyScalar(n)),uNormalAmp:fe(a),uTiling:fe(o?c:0),uGray:fe(l),uTri:fe(f),uGloss:fe(h),uEmission:fe(d)}});return this.mats.set(e,y),y}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"schist":t.toLowerCase();e["t"+t]=fe(this.maps[s]),e["n"+t]=fe(this.maps[s+".nor"])}return new Pe({name:"Mountain floor",vertexShader:ip,fragmentShader:np,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,o=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:i,fill:n,key:a,climate:c}=this.air.light,l=t?0:c.y,f=c.z;s.uDay.value=l,s.uSun.value=t?0:q(-.03,.13,c.x)*(1-.964*o.shade),s.uRain.value=t?0:o.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-q(-.015,.26,c.x-o.shade*.061),s.uLight.value.copy(i),s.uSky.value.set(.053,.275,.672).lerp(x(.21,.26,.329),o.shade).multiply(n),s.uHorizon.value.set(.72+f*.39,.86-f*.17,.99-f*.39).lerp(x(.388,.471,.565),o.shade).multiply(n),s.uAmbient.value.set(.347,.436,.541).multiply(n),s.uDirect.value.set(2.893,2.511,2.081).multiply(a),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(i)>.016&&(this.farDirty=!0)}shadows(e,t,s,o){const i=this.gl,n=this.uniforms.uLight.value;e.position.copy(n).multiplyScalar(310),e.lookAt(0,0,0);const a=e===this.detailCam,c=a?t.width-t.height:t.height,l=2*e.right/c,f=s.clone().applyQuaternion(e.quaternion.clone().invert());f.x=Math.round(f.x/l)*l,f.y=Math.round(f.y/l)*l,f.applyQuaternion(e.quaternion),e.position.add(f),e.updateMatrixWorld(),o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),t.viewport.set(a?t.height:0,0,c,c),i.setRenderTarget(t),a||i.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,i.render(this.root,e),e.layers.set(e!==this.farCam&&this.quality>1?2:7),this.root.overrideMaterial=this.leafDepth,i.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,i.render(this.root,e),e!==this.farCam&&this.quality>1&&(e.layers.set(6),this.root.overrideMaterial=this.botanicalDepth,i.render(this.root,e)),a&&this.meadowDepth&&(e.layers.set(8),this.root.overrideMaterial=this.meadowDepth,i.render(this.root,e)),e.layers.set(5),this.root.overrideMaterial=this.hungDepth,i.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const o=this.gl,i=this.cam,n=this.uniforms;this.frame++,n.uTime.value=e,this.air.sky.visible=n.uCave.value===0,o.info.reset(),this.root.updateMatrixWorld();const a=i.getWorldDirection(x()),c=1.881/i.projectionMatrix.elements[5];if(!n.uCave.value){if(this.farDirty||this.quality>0)for(const g of this.figures)g(c,!0);if(this.shelter.update(this),this.air.prepare(o,i,e,this.quality,n.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,x(0,26,-33),n.uFarProj.value),this.farDirty=!1,this.lastLight.copy(n.uLight.value)),this.quality>0){const g=i.position.clone().addScaledVector(a,md);this.casters.prepare(this.root,i,n.uLight.value);try{this.casters.select("local"),this.shadows(this.closeCam,this.close,g,n.uCloseProj.value),this.close.width>this.close.height&&(this.casters.select("detail"),g.copy(i.position).addScaledVector(a,ud),this.shadows(this.detailCam,this.close,g,n.uDetailProj.value))}finally{this.casters.select("total")}}}const l=o.info.render.calls;for(const g of this.figures)g(c,!1);this.mirror.draw(this),o.setRenderTarget(this.sceneTarget),o.clear(),o.render(this.root,i),n.uCave.value||this.air.composite(o,i,this.sceneTarget);const f=this.displayPass.uniforms,h=this.bloomPass.uniforms,d=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;d===this.waterTarget&&(o.setRenderTarget(d),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,o.render(this.quad,this.blitCamera),n.uVP.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),n.uSceneDepth.value=this.sceneTarget.depthTexture,o.render(this.water,i)),this.effects.children.length&&o.render(this.effects,i),f.inputTex.value=d.texture;const p=this.quality>0;if(p){const g=this.contactPass.uniforms,v=i.projectionMatrix.elements;g.span.value.set(2/v[0],2/v[5]),g.lightView.value.copy(n.uLight.value).transformDirection(i.matrixWorldInverse),g.quality.value=this.quality,g.depthTex.value=d.depthTexture,g.radianceTex.value=d.texture,this.quad.material=this.contactPass,o.setRenderTarget(this.contactMask),o.render(this.quad,this.blitCamera)}if(f.airEnabled.value=p&&n.uSun.value>.05?1:0,f.airEnabled.value){const g=this.airPass.uniforms;g.depthTex.value=d.depthTexture,g.eye.value.copy(i.position),g.worldRay.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),this.quad.material=this.airPass,o.setRenderTarget(this.airTarget),o.render(this.quad,this.blitCamera)}p&&(this.quad.material=this.bloomPass,o.setRenderTarget(this.bloomA),h.inputTex.value=d.texture,h.axis.value.set(1.55/this.bloomA.width,0),h.threshold.value=.72,o.render(this.quad,this.blitCamera),o.setRenderTarget(this.bloomB),h.inputTex.value=this.bloomA.texture,h.axis.value.set(0,1.55/this.bloomB.height),h.threshold.value=0,o.render(this.quad,this.blitCamera)),p?f.adapted.value=this.meter.update(o,this.quad,this.blitCamera,i,d.texture,n.uDay.value,n.uRain.value,n.uCave.value,e,t):this.meter.reset(),f.bloomAmount.value=p?.072*this.glow:0,f.vignette.value=this.vignette,f.quality.value=this.quality,f.damage.value=s,f.exposure.value=this.atmosphere*B(1.35,.876,n.uDay.value),f.depthTex.value=d.depthTexture;const u=n.uLight.value,m=u.clone().multiplyScalar(300).add(i.position).project(i);f.sunUV.value.set(m.x*.5+.5,m.y*.5+.5,a.dot(u)),f.intensity.value=p?n.uSun.value:0,this.quad.material=this.displayPass,o.setRenderTarget(null),o.render(this.quad,this.blitCamera),this.stat.calls=o.info.render.calls,this.stat.main=o.info.render.calls-l,this.stat.faces=o.info.render.triangles}}async function pg(){const r=we("#load");let e=0,t=0,s=0,o=0,i=0;function n(){const v=e*.547+t*.221+s*.11+o*.112+i*.01;we("#percent").textContent=Math.round(v*100)+"%",we("#progress-fill").style.transform="scaleX("+v+")"}const[a,c,l,f]=await Promise.all([fg(v=>{e=v,n()}),Tp(v=>{t=v,n()}),Jd(v=>{s=v,n()}).then(v=>(s=1,n(),v)),Promise.all([zp(v=>{o=v,n()}),Od(v=>{i=v,n()})]).then(([v])=>(o=i=1,n(),v))]),h=we("#world"),d=new dg(h,a,c,l,f),p=new ng(d);let u=performance.now(),m=u;const g=v=>{const b=p.prefs.fps;if(b&&v+.66<m){requestAnimationFrame(g);return}m=b?Math.max(v-1e3/b*.85,m)+1e3/b:v;const y=Math.max(1e-4,(v-u)/1e3);u=v,p.frame(y),requestAnimationFrame(g)};h.addEventListener("webglcontextlost",v=>{v.preventDefault(),p.mode==="play"&&p.pause(),r.hidden=!1,r.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),h.addEventListener("webglcontextrestored",()=>location.reload()),p.frame(.001),r.hidden=!0,requestAnimationFrame(g)}pg().catch(r=>{const e=we("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',we("p",e).textContent=r instanceof Nh?r.message+"。请检查网络和游戏文件后重试。":"请使用支持 WebGL 2 的现代浏览器。"+String(r.message),console.error(r)});
