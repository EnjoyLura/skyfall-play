import{m as W,c as E,f as me,V as y,P as A,h as ae,a as H,n as Ar,b as V,s as tt,d as M,e as Pe,g as Dt,i as ee,j as k,k as T,l as Xl,r as oe,T as U,o as m0,p as Ue,q as Vf,t as Oe,u as go,v as le,w as Kl,x as Bs,y as Ce}from"./anatomy-DStfB-EV.js";import{C as Ft,D as pn,R as bl,H as o3,a as Ct,b as Ji,L as yo,c as Ef,O as e1,W as es,d as Na,e as un,U as Qa,f as Lt,g as yl,h as Fc,S as Te,P as ys,I as Hi,i as bs,j as t1,M as ft,B as Kt,V as ot,k as Zt,Q as Ae,G as L0,E as Os,F as a0,T as i3,l as xl,N as Ac,m as Yt,n as nt,o as Tt,p as xo,q as c0,r as Bf,s as a3,t as $a,u as n3,v as Zl,w as wl,x as Uf,y as mn,z as Gf,A as Wf,J as Hf,K as Of,X as r3,Y as c3,Z as Nf,_ as l3,$ as Qf,a0 as $f,a1 as If,a2 as Jl,a3 as Da,a4 as Yf,a5 as _f,a6 as e2,a7 as Xf,a8 as Kf,a9 as Zf,aa as Jf,ab as ep,ac as h3,ad as d3,ae as t2,af as tp,ag as sp}from"./engine-CzwnG2rG.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();const p1=globalThis.SKYFALL;function f3(r){const e=p1?.files?.[r];return e||"./"+r+(p1?"?v="+p1.revision:"")}async function p3(r,e){const t=location.protocol==="https:"||location.protocol==="http:";for(let s=0;;s++)try{return await e()}catch(i){if(!t||s>=3)throw new u3(r+"加载失败",{cause:i});await new Promise(o=>setTimeout(o,[390,1240,2970][s]))}}class u3 extends Error{}function s1(r,e,t,s){let i=0;return p3(e,async()=>{const o=await fetch(f3("objects/"+r+".bin"));if(!o.ok||!o.body)throw await o.body?.cancel(),Error("HTTP "+o.status);const a=Number(o.headers.get("content-length"));let n=0;const c=o.body.pipeThrough(new TransformStream({transform(d,f){if(n+=d.length,s&&a){const p=Math.min(.989,n/a);p-i>.007&&(s(p),i=p)}f.enqueue(d)}})),l=t==="raw"?c:c.pipeThrough(new DecompressionStream(t)),h=await new Response(l).arrayBuffer();if(!h.byteLength||a&&!o.headers.has("content-encoding")&&a!==n)throw Error("文件传输中断");return h})}let Pc;function op(r){if(r.length!==704**2)throw Error("山林轮廓数据不完整");Pc=r}async function ip(r){const e=await s1("canopy","山林轮廓","gzip",r);op(new Uint16Array(e))}function Ps(r,e,t=1.7){if(!Pc)return-24;const s=E(me((r+176-t)*2),0,703),i=E(me((r+176+t)*2),0,703),o=E(me((e+208-t)*2),0,703),a=E(me((e+208+t)*2),0,703);let n=0;for(let c=o;c<=a;c++)for(let l=s;l<=i;l++)n=W(n,Pc[l+c*704]);return n*.1-24}const m3=`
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
`,z0=(r,e,t,s,i,o,a)=>({id:r,name:e,x:t,z:s,r:i,look:o,desc:a}),_e=[z0("square","村心广场",-1.5,9,19,1,"井绳磨出一道深槽。听老人说，系下去的竹篓曾带回来一尾没有眼睛的鱼。"),z0("well","古井",-1.6,3.5,4.7,12,"井底有风，水向北流。枫叶打着转，迟迟落不到水面。"),z0("smith","林家铁匠铺",8.4,-6,6.8,4,"炉膛旁留着两双筷子。老林说，剑打得再好，也要先吃饱饭。"),z0("peaks","群峰",-95,-89,39,9,"云压在松树的半腰。一道水脉从石缝里溢出，跌作三重白练。"),z0("falls","瀑布潭",-48,-25,20,-21,"潭边石缝吐出薄雾。水声最响的地方，竟听得见有人在低声念数。"),z0("bridge","石拱桥",-44,24,14,56,"青石上细密的凿痕里长满了苔藓。桥上有一块石头总比别处温热。"),z0("flowers","花海",-80,52,43,48,"风起的时候，花潮从山脊一路漫到桥头。远远看去，老桃树像一只粉帆。"),z0("valley","河谷",4,81,32,-4,"两道溪水在村南相拥，从陡崖上一跃而下。风把潮湿的水汽吹回了山上。"),z0("bamboo","竹林",48,60,34,-19,"竹节的影子一道道掠过石阶。走到这里，井边打铁的声响便听不见了。"),z0("brook","林间溪流",35,10,21,63,"过了木桥，溯溪而上，山涧深处藏着另一条入山的路。"),z0("road","盘山道",-3,-58,39,10,"这是离村的路。山门两边的松树生来就歪，像是探身在等什么人。"),z0("walk","悬崖栈道",71,-96.9,27,167,"木梁深深楔进岩层。偶有碎石坠落，半晌才听见回声。"),z0("rope","峡谷吊桥",77,-122,28,89,"两座山之间只靠几股麻绳相连。踏出第一步时，远处的白鸟惊飞了。")],mr=Object.fromEntries(_e.map(r=>[r.id,r])),Us=-176,Gs=-208,ap=352,Ia=704,et=Ia+1,_t=ap/Ia,Qe=(r,e,t,s=!1)=>({name:r,pts:t,width:e,stone:s}),ea=[Qe("north",2.05,[[0,-2.7,12],[0,-13,12],[-1,-21,13],[-6,-31,15],[3,-42,18],[8,-47,19.5],[-3,-58,23],[-11,-65,25.4],[1,-75,29.8],[8,-82,32],[3,-93,35],[1,-104,37],[-9,-117,40],[-27,-125,42],[-49,-128,43],[-71,-120,42],[-90,-106,40.5],[-95,-89,40]],!0),Qe("saddle",1.55,[[6,-86,33.1],[16,-89,34],[25,-87,34.4],[33,-85,34.9],[39,-85.5,35]],!0),Qe("west",1.95,[[-2.3,1.65,12],[-7.6,5.75,12],[-11.4,6.97,12],[-17,9,11.8],[-22,12,10.6],[-26,14,9.5]],!0),Qe("flowers",1.21,[[-42,23,9.5],[-52,29,10],[-64,32,12.81],[-72,44,17.63],[-80,52,21.62],[-93.29,57.67,25.18],[-99,60,26.37],[-111,58,25.57],[-119,47,24.47],[-124,29,22.71],[-117,18,23],[-121,1,24],[-110,-19,27],[-105,-41,30],[-96,-61,35],[-102,-74,38],[-95,-89,40]]),Qe("willow",1.1,[[-117,18,23],[-98,15,20],[-84,8,16],[-68,6,12],[-55,14,9.6],[-52,29,10]]),Qe("pond",1.42,[[-2.6,-1.2,12],[-8.6,-3,12],[-11.42,-5.84,12],[-15,-6.9,12],[-19.8,-9.4,11.9],[-24.8,-12.6,11.35],[-28,-18.9,10.3],[-32,-21,9.8],[-43,-22,8.8],[-48,-25,8.4],[-46,-35,8.5],[-41,-43,10.8],[-35,-48,12.7],[-33,-53,14],[-29,-60,18],[-17,-61,23],[-11,-65,25.4]]),Qe("east",1.8,[[2.7,0,12],[13,1,12],[23,3,11.5],[31,6,10.7],[39,7,10]],!0),Qe("brook",1.3,[[50,5,10],[60,2,11],[67,-7,12],[77,-13,14],[91,-21,15],[102,-33,17],[116,-43,19],[132,-51,23],[137,-68,27],[144,-85,31],[139,-101,34],[137,-115,38],[136.6,-120,39.6],[136.4,-124,40],[136.3,-129,40.45],[132,-138,41],[141,-146,42]],!0),Qe("bamboo",1.38,[[60,2,11],[60,14,12.5],[52,23,14.5],[54,34,16],[42,48,18],[48,60,19],[56,73,20],[47,86,20],[25,88,18],[12,81,16],[5,81,16]],!0),Qe("south",1.4,[[5,81,16],[-7,87,15.5],[-21,86,15],[-29,81,14],[-46,81,14],[-62,77,14],[-80,71,17.32],[-80,52,21.62]]),Qe("river",1.25,[[-46,81,14],[-42,65,12.5],[-49,48,11.5],[-52,29,10]]),Qe("outlook",1.7,[[0,2.7,12],[1,11,12],[0,21,11.6],[1,28,10.8],[0,32,9.5]],!0),Qe("cliff",1.65,[[78,-115,39.8],[75,-120,40],[74.87,-123,40],[75.2,-127,40.8],[77,-134,42],[69,-141,44],[49,-146,45],[34,-141,44],[16,-136,43],[-9,-117,40]]),Qe("rope-west",1.7,[[74.87,-123,40],[78,-123,40]]),Qe("rope-east",1.7,[[133,-124,40],[136.4,-124,40]]),Qe("bank",1.07,[[-52,29,10],[-47,30.8,10.2],[-41,30.6,9.48],[-37.35,30.14,8.7],[-34,30.68,7.79],[-31.03,30.44,7.36],[-29.2,29.2,7.19]]),Qe("ford",1.12,[[-32,-21,9.8],[-33.6,-16.52,8.72],[-35,-13,7.81],[-35.2,-9.6,7.61],[-37.9,-7.9,7.54],[-40.18,-8.78,7.47]]),Qe("ridge",1.41,[[-102,-74,38],[-97.54,-75.1,39.55],[-93.18,-78.6,41.68],[-90.67,-84.47,43.9],[-86.7,-88.6,46.41],[-81.1,-87.9,48.62],[-77.81,-83,50.74],[-79.75,-77.69,53.02],[-84.32,-74.31,55.37],[-88.08,-70.13,57.62],[-89.22,-66.8,58.06]],!0),Qe("streamside",1.16,[[31,6,10.7],[33.4,8.35,10.24],[35.4,10.57,9.42],[36.36,13.71,8.69],[37.34,15.93,8.24]]),Qe("headland",1.04,[[-21,86,15],[-19.87,82.6,16.21],[-17.19,80.64,17.61],[-15.81,78,18.83],[-15.51,74.66,19.61]]),Qe("highpass",1.35,[[141,-146,42],[136,-157,44],[125,-165,45],[118,-169,45]])],g3=[Qe("stone",2,[[-42,23,9.5],[-40,21.875,10.32],[-34,18.5,11.6],[-28,15.125,10.32],[-26,14,9.5]]),Qe("wood",1.48,[[39,7,10],[44.5,6,10.65],[50,5,10]]),Qe("board",1.68,[[36,-85,35],[44,-85.7,35.2],[53,-82,35.8],[60,-77.48,36.3],[63.55,-69.6,36.77],[67,-61.71,37.43],[73.75,-59.51,38.08],[79.6,-64.53,38.35],[79.72,-72.42,38.23],[74.71,-81.18,37.94],[71,-90.66,38.18],[71,-97,38.49],[74,-104,38.91],[78,-110,39.54],[78,-116,40]]),Qe("rope",1.39,[[78,-123,40],[89,-123.2,37.55],[106,-123.5,36],[122,-123.8,37.55],[133,-124,40]])],v3=[Qe("main",6,[[-56,-51.8,7.55,7],[-56,-42,7.55,12],[-54,-34,7.55,11],[-50,-22,7.48,5.8],[-43,-13,7.34,6.5],[-38,1,7.18,6],[-34,18.5,7,6.2],[-22,31,6.9,6.1],[-8,37,6.7,6.4],[0,40,6.5,6.8],[0,46,6.2,6.8]]),Qe("east",3.3,[[107,-127,13,5],[103,-99,12,5],[100,-78,11,4],[88,-65,10.5,3.6],[76,-46,10,4],[66,-31,9.6,3.3],[52,-21,9,3],[46,-11,8.5,4],[44.5,6,8.2,3.8],[35,19,7.8,3.8],[20,32,7.2,4.2],[7,38,6.68,4.3],[0,40,6.5,5]]),Qe("gorge",5.8,[[0,47,-13,6],[0,54,-13,10],[-9,60,-13,8],[-23,60,-13.1,6],[-40,54,-13.5,4.9],[-68,50,-14,4]]),Qe("head",6,[[-61,-106,40,7],[-64,-96,39.8,10],[-62,-81,39.6,7],[-58,-68,39.2,6],[-56,-53.5,38.8,6]])],o1=[{x:-56,z:-53,top:38.8,bottom:7.55,w:12.5},{x:0,z:46,top:6.2,bottom:-13,w:13.8},{x:-61,z:-109,top:56,bottom:40,w:10},{x:107,z:-128,top:41,bottom:13,w:7}],wn={x:3,z:-93},Oi={x:6.2,z:2.45},Si={x:-86,z:43},Wt=(r,e,t,s,i,o=12,a=0)=>({x:r,z:e,w:t,d:s,rot:i*A/180,y:o,type:a}),vo=[Wt(9.6,-11.35,10.3,6,-9,12,3),Wt(-9.4,-12.2,9.7,6.2,13,12,2),Wt(-16.3,-1.52,6.4,5.3,77,12,2),Wt(-10,14.4,7.3,5.4,169),Wt(10.8,13.1,8.2,5.3,-149),Wt(17.8,7.2,5.5,4,-83,12,2),Wt(-7.9,-23.6,6.6,4.7,14,13.5),Wt(6.5,-23.2,7,6,-36,13.3,1),Wt(-20.1,-16.9,5,4.7,125,11.9,2),Wt(-24.7,-2,7,5,70,11.6,1),Wt(-17.7,19.8,6,4.5,140,11.3,2),Wt(-8.1,24.7,6.6,5,165,11.3),Wt(9.5,23.5,7.5,4.5,-151,11.5,2),Wt(22.8,-5.7,7.4,5,-45,11.9,1),Wt(21.9,14.1,6.6,5.6,-130,11.4),Wt(16.8,-20.3,6.3,5,-21,12.2,2)];function np(r,e,t){const s=r-t.x,i=e-t.z,o=k(t.rot),a=T(t.rot);return{x:a*s-o*i,z:o*s+a*i}}function Ti(r,e){const t=s=>ae(r-s.x,e-s.z);return ae(r,e)<4.85?_e[1]:t(_e[2])<7.3?_e[2]:H(r)<22&&H(e)<19?_e[0]:H(r+34)<11&&H(e-18)<9||r<-26&&r>-46&&e>26&&e<34?_e[5]:r>74&&e<-117||r>86&&e<-104?_e[12]:r>33&&r<83&&e<-73||r>53&&r<84&&e<-54?_e[11]:r<-36&&e<-62?_e[3]:r<-32&&e<-6.2&&e>=-62&&r>-82?_e[4]:r<-34&&e>-25?_e[6]:r>24&&e>=-71&&e<25?_e[9]:e>47&&r>=-36&&r<25?_e[7]:r>=24&&e>=25?_e[8]:e<-28?_e[10]:_e[0]}function Ns(r,e=.6){const t=new Ft(r.pts.map(s=>y(s[0],s[2],s[1])));return t.getSpacedPoints(Math.ceil(t.getLength()/e))}const rp=et*et,Jt=()=>new Float32Array(rp),$t=Jt(),ho=Jt(),Fi=Jt(),Ya=Jt(),lt=Jt(),b3=Jt(),gs=Jt(),Lc=Jt(),Cc=Jt(),y3=Jt(),x3=Jt(),s2=Jt(),Dc=Jt(),w3=Jt(),k3=Jt(),Pr=Jt(),kn=r=>E(Math.floor(r/_t),0,Ia);function Rc(r,e,t,s,i){const o=kn(r-Us),a=kn(e-Gs),n=kn(t-Us),c=kn(s-Gs);for(let l=a;l<=c;l++)for(let h=o;h<=n;h++)i(l*et+h,Us+h*_t,Gs+l*_t)}function o2(r,e){const t=Ns(r,1.3),s=r.pts.some(i=>i[3]!==void 0);for(let i=1;i<t.length;i++){const o=t[i-1],a=t[i];let n=r.width;if(s){let l=1/0;for(let h=1;h<r.pts.length;h++){const d=r.pts[h-1],f=r.pts[h],p=Ar(o.x,o.z,d[0],d[1],f[0],f[1]),u=ae(o.x-V(d[0],f[0],p),o.z-V(d[1],f[1],p));u<l&&(l=u,n=V(d[3]??r.width,f[3]??r.width,p))}}const c=n+(e?10:6);Rc(o.x-c,o.z-c,o.x+c,o.z+c,(l,h,d)=>{const f=Ar(h,d,o.x,o.z,a.x,a.z),p=h-V(o.x,a.x,f),u=d-V(o.z,a.z,f),m=tt(p*p+u*u),g=V(o.y,a.y,f);if(e){if(r.name==="gorge"&&(d<46.35||h<-47)||r.name==="main"&&(d>46.35||d<-52.25)||r.name==="head"&&(d>=-52.25||d<-108.3)||r.name==="head"&&d>=-60&&H(h+56)>11||r.name==="east"&&d<-127.3)return;const v=m-n;if(v<Pr[l]){const b=1/W(.01,ae(a.x-o.x,a.z-o.z));Lc[l]=(a.x-o.x)*b,Cc[l]=(a.z-o.z)*b,Pr[l]=v,w3[l]=n,lt[l]=g,b3[l]=r.name==="east"?1:0,k3[l]=r.name==="gorge"?3:r.name==="east"?1.05:2.5,Dc[l]=r.name==="gorge"?1:0}}else{const v=r.name==="ford"||r.name==="bank"||r.name==="streamside"||r.name==="headland",b=1-M(n*.69,n+(v?2.78:5.4),m),x=b-E(m/n)*6e-4;x>s2[l]&&(y3[l]=g,x3[l]=b,s2[l]=x);const w=1-M(n-.3,n+.42,m+Pe(h*.83,d*.83)*.32);ho[l]=W(ho[l],w),r.stone&&(Fi[l]=W(Fi[l],w))}})}}function Ze(r,e,t,s,i,o){const a=(r-t)/i,n=(e-s)/o;return 1-M(.04,1,a*a+n*n)}function cp(r,e){const t=Dt(r*.069,e*.069),s=Pe(r*.5,e*.5),i=M(108,165,W(H(r),H(e+32)));let a=12+M(22,110,-e)*27+M(36,130,H(r))*9+i*(31+t*28)+(5*t+s*.27+Pe(.022*r,.022*e)*8)*M(20,70,ae(r,e));if(a+=Ze(r,e,-63,-82,39,38)*4+Ze(r,e,-119,-65,37,39)*17,a+=Ze(r,e,-78,-55,24,21)*20+Ze(r,e,-36,-54,12,17)*12,r<-66&&r>-104&&e<-48&&e>-104){const l=Ze(r,e,-87,-69,13.1,12.4),h=Ze(r,e,-82,-80,14,17);a=V(a,50.6+t*7,h),a=V(a,57.85+t*2+s*.29,l)}if(a+=Ze(r,e,86,46,42,50)*9+Ze(r,e,37,-42,19,30)*9,a+=Ze(r,e,52,56,37,35)*6.66,a+=Ze(r,e,61,-102,28,25)*22,r<-41&&e>9){const l=Ze(r,e,-93,51,55,49),h=25.76-.374*(r+95)-.144*(e-53)+t*1.69+s*.33,d=ee(26.13+.031*(r+99)+t*1.29,h);a=V(a,d,l),a+=Ze(r,e,-82,41,9.75,6.9)*1.12}if(r>69&&e<-51){const l=M(103,128,r)*M(-51,-91,e)*M(-202,-166,e),h=40.3-.191*(e+124)+t*4.8+s*.48,d=Ze(r,e,155,-146,21,18)*11+Ze(r,e,148,-82,20,19)*5;a=V(a,h+d-M(142,170,r)*13,l);const f=M(69,79,r)*M(-99,-123,e)*M(-169,-143,e);a=V(a,40.7-.132*(e+124)+t*6.3,f);const p=1-M(4,13,H(e+123.5)+t*2);r>124?a=V(a,40.18+t*1.16,p*M(124,132,r)*M(151,139,r)):r<97&&(a=V(a,40.24+t*1.37,p*M(66,74,r)))}const n=103+.15*(e+120)+k(e*.12)*2,c=1-M(14,29,H(r-n)+t*4.8);if(a=V(a,12.7+t*3,c*M(56,106,-e)*M(135,128,-e)),a=V(a,7+t*3,Ze(r,e,54,-74,36,17)),r>70&&e<-52&&e>-117){const l=M(70,82,r)*M(112,90,r)*M(-117,-105,e)*M(-52,-65,e);a=V(a,ee(a,15.4+t*8.7+s*1.12),l)}return a=V(a,13+t*2,Ze(r,e,-1,70,55,28)),e<-52.25&&(a=V(a,e<-108.3?57:39.7,Ze(r,e,-59,-75,31,51))),e>=-52.25&&(a=V(a,9+t*1.2,Ze(r,e,-57,-42,24,20))),e>=46.35&&(a-=Ze(r,e,-1,53,21,17)*17),a}function lp(){Pr.fill(100),lt.fill(-200);for(const r of v3)o2(r,!0);for(const r of ea)o2(r,!1);Rc(-176,-208,176,144,(r,e,t)=>{let s=cp(e,t);const i=ae(e,t),o=x3[r];if(lt[r]>-100){const a=Pr[r]+Dt(e*.5,t*.5)*.85,n=w3[r],c=lt[r],l=E(-a/n),h=c-M(0,.8,l)*k3[r]+Pe(e*.55,t*.55)*.18,d=Dc[r]?4:.66;s=V(h+E(a,0,8)*d,s,M(0,Dc[r]?7:8.5,a)),Ya[r]=1-M(.4,3.7,a)}if(t>25&&t<35&&e>-40&&e<-23&&(s=V(s,7.12+Pe(e*.76,t*.83)*.16,Ze(e,t,-31.56,29.61,6.3,4.72))),t>-15&&t<-2&&e>-47&&e<-30&&(s=V(s,7.48+Pe(e*.57,t*.51)*.14,Ze(e,t,-38.72,-9.04,5.14,4.61))),e>31&&e<44&&t>10&&t<21&&(s=V(s,8.26+Pe(e*.63,t*.74)*.24,Ze(e,t,36.38,15.41,4.9,5))),e>-34&&e<6&&t>68&&t<87){const n=Ze(e,t,-14.66,75.44,17.31,7.29)*M(72.04,73.93,t);s=V(s,19.39+Dt(e*.24,t*.22)*1.21,n)}if(s=V(s,12,1-M(18,30,i)),s=V(s,y3[r]+.022*Pe(e*1.65,t*1.65),o),i<11.6&&(s=12,ho[r]=1,Fi[r]=1),t<-46&&t>-137&&e>26&&e<141){if(t>-119&&e<93){const a=mt(e,t,10);if(a?.name==="board"){const{pt:n,d:c,y:l}=a,h=a.side,d=M(39,46,n.x)*M(-115,-109,n.z)*(1-M(6.3,11.5,c)),f=Dt(e*.28,t*.28),p=Ze(e,t,71.43,-67.25,8,14),u=V(l+13.36+10.13*f,l+2.91+3.63*f,p),m=(.69*Pe(e*.48,t*.48)+.36*f)*M(1.87,3.53,c),g=V(u,l-21+f*3.48,M(-5.81,-1.42,h+m));s=V(s,g,d);const v=1-M(1.7,2.4,c);s=V(s,ee(s,l-.18),v)}}if(t<-113){const a=ee(e-78,132.5-e),n=12+1.5*Pe(e/5,t/5),c=M(.59,6.95,a+Pe(e*.18,t*.29)*.85)*M(14.3,3,H(t+123.5));s=V(s,ee(s,n),c),H(t+123.5)<2&&a>=0&&(s=ee(s,39.89-.32*a))}}if(e>-14&&e<15&&t<-93&&t>-118){const a=1-M(6.6,11.6,ae(e-1.2,t+104.8));s=V(s,37.3+Pe(e*.71,t*.71)*.041,a),Fi[r]=W(Fi[r],a*.83),ho[r]=W(ho[r],a*.92)}$t[r]=s});for(const r of vo)Rc(r.x-11,r.z-11,r.x+11,r.z+11,(e,t,s)=>{const i=np(t,s,r),o=W(H(i.x)-r.w/2,H(i.z)-r.d/2),a=1-M(.45,2.6,o);a>0&&($t[e]=V($t[e],r.y,a*(1-ho[e]*M(.4,2.6,o))),gs[e]=W(gs[e],a))})}function C0(r,e,t){const s=E((e-Us)/_t,0,Ia-.001),i=E((t-Gs)/_t,0,Ia-.001),o=me(s),a=me(i),n=a*et+o,c=s-o,l=i-a;return V(V(r[n],r[n+1],c),V(r[n+et],r[n+et+1],c),l)}const be=(r,e)=>C0($t,r,e),it=(r,e)=>C0(lt,r,e),Le=(r,e)=>C0(ho,r,e),O0=(r,e)=>ae(be(r+.5,e)-be(r-.5,e),be(r,e+.5)-be(r,e-.5)),_a=(r,e)=>y(be(r-.5,e)-be(r+.5,e),1,be(r,e-.5)-be(r,e+.5)).normalize(),kl=g3.map(r=>({name:r.name,w:r.width,path:Ns(r,.55)}));function mt(r,e,t=0){let s=1/0,i=null;for(const{path:o,w:a,name:n}of kl)if(!(n==="stone"&&(r<-47||r>-21||e<9||e>28))&&!(n==="wood"&&(r<34||r>55||e<1||e>12))&&!(n==="board"&&(r<30-t||r>84+t||e>-54+t||e<-122-t))&&!(n==="rope"&&(r<73-t||r>138+t||e>-118+t||e<-130-t)))for(let c=1;c<o.length;c++){const l=o[c-1],h=o[c],d=Ar(r,e,l.x,l.z,h.x,h.z),f=r-V(l.x,h.x,d),p=e-V(l.z,h.z,d),u=f*f+p*p;u<s&&u<(a+t)**2&&(s=u,i={d:tt(u),side:(p*(h.x-l.x)-f*(h.z-l.z)<0?-1:1)*tt(u),pt:l.clone().lerp(h,d),dx:f,dz:p,w:a,name:n,y:V(l.y,h.y,d)})}return i}function z3(r,e){const t=mt(r,e);return t?W(t.y,be(r,e)):be(r,e)}const fs=192,Ts=8,S3=fs/Ts,qo=S3*.5-.25,i2=r=>r-fs*me(r/fs),zn=Ef.toHalfFloat,a2=()=>Array.from({length:24},()=>({id:null,x:0,z:0,s:0,c:0,r:0,force:0,drive:0}));class hp{k=0;x=0;z=0;u=0;v=0;h=0;tip=0;vx=0;vz=0;vh=0;tx=0;tz=0;load=0;drive=0}class dp{data=new Uint16Array(4*fs*fs);texture=new pn(this.data,fs,fs,bl,o3);area=new Ct(0,0,1/S3,0);uniforms={uMeadowBend:{value:this.texture},uMeadowArea:{value:this.area}};cells=new Array(fs*fs).fill(null);live=[];pool=[];old=a2();now=a2();time=-1;used=0;constructor(){this.texture.name="石井村 · 草木回弹",this.texture.wrapS=this.texture.wrapT=Ji,this.texture.minFilter=this.texture.magFilter=yo,this.texture.needsUpdate=!0}clear(){for(const e of this.live)this.cells[e.k]=null,this.pool.push(e);this.live.length=0,this.data.fill(0),this.area.w=this.used=0;for(const e of this.old)e.force=0;this.time=-1}begin(e){(H(e.x-this.area.x)>qo||H(e.z-this.area.y)>qo)&&this.clear(),this.area.x=e.x,this.area.y=e.z,this.used=0}gather(e,t,s,i){const o=this.used;if(o>=this.now.length||!e.model.visible||e.opacity<=.14)return;const{x:a,z:n,y:c}=e.pos;if(H(a-this.area.x)>qo-1||H(n-this.area.y)>qo-1)return;const l=be(a,n),h=(1-M(.11,.548,H(c-l)))*e.opacity;if(h<.02||e.airborne)return;const d=this.now[o];this.used+=3;const f=e.walk,p=M(2.6,6.47,e.speed);d.id=e,d.s=k(e.yaw),d.c=-T(e.yaw),d.drive=.35*f+.22*p,d.x=a+.297*d.drive*d.s,d.z=n+.297*d.drive*d.c,d.r=.598+.139*f+.151*p,d.force=h*(.483+.237*f+.196*p);for(let u=0;u<2;u++){const m=this.now[o+1+u],g=t[i+u],v=s[i+u],b=v.x-g.x,x=v.z-g.z,w=W(.027,ae(b,x));m.id=e,m.s=b/w,m.c=x/w,m.x=(v.x+g.x)*.5,m.z=(v.z+g.z)*.5;const z=be(m.x,m.z),S=ee(H(g.y-z),H(v.y-z));m.r=.328+.063*f,m.force=h*.81*(1-M(.023,.221,S)),m.drive=d.drive*.681}}press(e,t,s){if(!t.force)return;(!e.force||e.id!==t.id||H(e.x-t.x)+H(e.z-t.z)>1.36)&&(e=t);const i=e.force+(t.force-e.force)*s,o=e.x+(t.x-e.x)*s,a=e.z+(t.z-e.z)*s,n=t.r;for(let c=me((a-n)*Ts);c<=(a+n)*Ts;c++){const l=(c+.5)/Ts-a;for(let h=me((o-n)*Ts);h<=(o+n)*Ts;h++){const d=(h+.5)/Ts-o,f=d*d+l*l,p=f/(n*n);if(p>=1)continue;const u=i2(h)+i2(c)*fs;let m=this.cells[u];m||(m=this.pool.pop()??new hp,m.k=u,m.x=(h+.5)/Ts,m.z=(c+.5)/Ts,m.u=m.v=m.h=m.tip=m.vx=m.vz=m.vh=0,this.live.push(m),this.cells[u]=m);const g=i*(1-p)**2*(1+1.29*p),v=(t.s*d+t.c*l)*t.drive*1.56,b=.916/tt(.027+f);m.tx+=g*((d-t.s*v)*b+t.s*t.drive),m.tz+=g*((l-t.c*v)*b+t.c*t.drive),m.load+=g,m.drive=W(m.drive,t.drive)}}}relax(e,t){const s=1-Xl(-e*11);let i=!1;for(let o=this.live.length-1;o>=0;o--){const a=this.live[o],n=a.k*4,c=ee(1,a.load),l=c>a.h?14.7+8.6*a.drive:4.358,h=Xl(-e*l),d=W(1,a.load),f=a.tx/d,p=a.tz/d,u=a.u-f,m=a.v-p,g=a.h-c,v=a.vx+l*u,b=a.vz+l*m,x=a.vh+l*g;if(a.u=f+(u+e*v)*h,a.v=p+(m+e*b)*h,a.h=c+(g+e*x)*h,a.vx=(a.vx-l*e*v)*h,a.vz=(a.vz-l*e*b)*h,a.vh=(a.vh-l*e*x)*h,a.tip+=(a.h-a.tip)*s,a.tx=a.tz=a.load=a.drive=0,c===0&&a.tip<8e-4&&a.h<8e-4||H(a.x-this.area.x)>qo||H(a.z-this.area.y)>qo)this.cells[a.k]=null,this.pool.push(a),this.live[o]=this.live[this.live.length-1],this.live.pop(),this.data.fill(0,n,n+4),i=!0;else if(t){const w=zn(a.u),z=zn(a.v),S=zn(E(a.h)),j=zn(E(a.tip));(this.data[n]!==w||this.data[n+1]!==z||this.data[n+2]!==S||this.data[n+3]!==j)&&(this.data[n]=w,this.data[n+1]=z,this.data[n+2]=S,this.data[n+3]=j,i=!0)}}return i}update(e){const t=this.time<0?0:e-this.time;if(t<0||t>.51){this.clear(),this.time=e;return}if(this.time=e,t<=0||!this.live.length&&!this.used)return;let s=!1;const i=W(1,Math.ceil(t*90-1e-7));for(let a=1;a<=i;a++){for(let n=0;n<this.used;n++)this.press(this.old[n],this.now[n],(a-.5)/i);s=this.relax(t/i,a===i)||s}for(let a=this.used;a<this.now.length;a++)this.now[a].force=0;const o=this.old;this.old=this.now,this.now=o,this.area.w=this.live.length?qo:0,this.live.length&&s&&(this.texture.needsUpdate=!0)}}const zl=`
uniform vec4 uMeadowArea;
uniform highp sampler2D uMeadowBend;
vec4 meadowBend(vec2 xz){
  vec2 d=abs(xz-uMeadowArea.xy);
  if(max(d.x,d.y)>=uMeadowArea.w)return vec4(0.);
  return textureLod(uMeadowBend,fract(xz*uMeadowArea.z),0.);
}
`,Sl=`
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
`,Ai=20;class fp{camera=new e1(-48,48,48,-48,.1,400.1);origin=y();target=new es(1536,1536,{format:un,depthTexture:new Na(1536,1536,Qa)});track=0;prints=Array.from({length:Ai},()=>new Ct);marks=Array.from({length:Ai},()=>new Lt(-1e5,0));heels=Array.from({length:16},()=>y());toes=Array.from({length:16},()=>y());soles=0;meadow=new dp;gathering=!1;uniforms={...this.meadow.uniforms,uSoles:{value:0},uRootFeet:{value:this.heels},uToeFeet:{value:this.toes},uStormOrigin:{value:this.origin},uRoofMap:{value:null},uSteps:{value:this.prints},uHeel:{value:this.marks},uMarks:{value:0}};constructor(){this.camera.up.set(0,0,-1),this.camera.layers.set(4),this.target.depthTexture.name="石井村 · 屋檐"}attach(e){e.traverse(t=>{(t.layers.isEnabled(1)||t.layers.isEnabled(5))&&t.layers.enable(4)})}begin(e){this.gathering=!!e,e&&this.meadow.begin(e),this.soles=this.uniforms.uSoles.value=0}feet(e,t){if(!(!e.model.visible||e.opacity<=.14||e.pos.distanceToSquared(t)>169||this.soles>=16)){for(const s of["footR","footL"]){const i=e.b[s];this.heels[this.soles].set(0,-.082,.018).applyMatrix4(i.matrixWorld),this.toes[this.soles].set(0,-.092,-.142).applyMatrix4(i.matrixWorld),this.soles++}this.gathering&&this.meadow.gather(e,this.heels,this.toes,this.soles-2),this.uniforms.uSoles.value=this.soles}}mark(e,t,s){this.prints[this.track].set(e.x,e.z,Math.cos(t),Math.sin(t)),this.marks[this.track].set(s,e.y),this.track=(this.track+1)%Ai}clear(){this.meadow.clear();for(const e of this.marks)e.x=-1e5;this.track=0}update(e){const{gl:t,root:s}=e,i=e.air.active,{x:o,z:a}=e.cam.position,n=this.origin;let c=0;const l=e.uniforms.uTime.value;if((i.frost>.03||i.wet>.14)&&this.marks.forEach((f,p)=>{l-f.x<17&&(c=p+1)}),this.uniforms.uMarks.value=c,Math.max(i.frost,i.wet,i.rain,i.snow)<.001||n.z&&Math.abs(o-n.x)<22&&Math.abs(a-n.y)<22)return;const h=[1024,1536,2048,2048][E(e.quality,0,3)];this.target.setSize(h,h),this.uniforms.uRoofMap.value=this.target.depthTexture,n.set(Math.round(o/16)*16,Math.round(a/16)*16,1/96);const d=this.camera;d.position.set(n.x,320,n.y),d.lookAt(n.x,0,n.y),t.setRenderTarget(this.target),t.clear(),s.overrideMaterial=e.solidDepth,t.render(s,d),s.overrideMaterial=null}}const pp=`
uniform vec4 uSteps[${Ai}];
uniform vec2 uHeel[${Ai}];
uniform int uMarks;
float impression(vec3 p){
  float strength=0.;
  for(int i=0;i<${Ai};i++){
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
`,n2=[{x:-36,y:9,z:-39,size:72,height:15,layers:40},{x:-160,y:-1,z:-184,size:320,height:96,layers:80}],Sn=240,r2=n2[0].layers+n2[1].layers;async function up(r){const e=new Uint8Array(await s1("skylight","天光数据","gzip",r));if(e.length!==Sn*Sn*r2*4)throw Error("天光数据不完整");const t=new yl(e,Sn,Sn,r2);return t.name="石井村 · 天空遮蔽",t.format=bl,t.magFilter=t.minFilter=yo,t.wrapS=t.wrapT=t.wrapR=Fc,t.generateMipmaps=!1,t.needsUpdate=!0,t}const mp=`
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
`,gp=`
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
`,vp=`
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
`,os=mp+Sl+pp+`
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
`,Pi=`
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
`,bp=At+os+`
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
 #endif
 if(abs(uEmission-.113)<.002)c+=uEvening*col*vec3(2.1,1.86,.98);
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`,yp=`
attribute vec4 mask;
varying vec4 vWeights;
`+Pi.replace("vUv=uv;","vUv=uv; vWeights=mask;"),xp=At+os+`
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
`,yi=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,wp=`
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
`,kp=`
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
`+vp+`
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
`,zp=`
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
`,Sp=At+`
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
`,Mp=At+m3+`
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
`;function jp(r,e,t){const s={value:518},i=new Te({name:"松岭 · 远林",vertexShader:Sp,fragmentShader:Mp,uniforms:{...r.uniforms,reach:s,uAtlas:{value:r.maps.canopy},skyFill:r.air.light.uniforms.skyFill,keyLight:r.air.light.uniforms.keyLight}}),o=new ys,a=oe(82457),n=102.4,c=4/7.5,l=[];for(let d=0;d<12;d++)for(let f=0;f<12;f++){const p=(f-5.5)*n,u=(d-5.5)*n;if(Math.max(Math.abs(p),Math.abs(u))<107||Math.hypot(p,u)>695)continue;const m=[],g=[];let v=360,b=-20;for(let z=0;z<2800;z++){const S=f*192+3+Math.floor(a()*186),j=d*192+3+Math.floor(a()*186),q=(S-1152)*c,F=(j-1152)*c;if(Math.max(Math.abs(q),Math.abs(F))<176.9)continue;const P=S+j*2304,L=t[P]/7.5;if(L>151||L<4)continue;const D=(t[P-2]-t[P+2])/16,R=(t[P-4608]-t[P+4608])/16,B=Math.sqrt(D*D+R*R);if(B>1.94)continue;const O=Dt(.046*q,.041*F),Q=Dt(.015*q,.013*F),$=E(.79+Q*.46+.72*O)*M(1.9,.53,B)*M(149,97,L);if(a()>$)continue;const _=.52*Pe(q*.023,F*.037)+.35*a()+.006*L,C=_>.64?1:_>.25?3:_<-.28&&L<60?2:_<.01?4:0,G=(C===1?7.6:C===3?6.6:C===2?4.5:6.1)*(.57+.22*O+.69*a())*M(1.92,.12,B)+1.51,I=E(.31+.28*a()+.31*Q+.23*Pe(q*.16,F*.13));m.push(q,L-.35-.59*B,F-32,G),g.push(a(),E(.71+.38*D+.12*R,.5,1),3*C+Math.floor(a()*3),I),v=Math.min(v,L),b=Math.max(b,L+G)}if(!g.length)continue;const x=new Hi;for(const z of["position","uv"])x.setAttribute(z,o.getAttribute(z));x.setIndex(o.index),x.setAttribute("root",new bs(new Float32Array(m),4)),x.setAttribute("variant",new bs(new Float32Array(g),4)),x.instanceCount=m.length/4,x.boundingSphere=new t1(y(p,(b+v)*.5,u-32),Math.hypot(n*.73+9,(b-v)*.5+3));const w=new ft(x,i);w.name="石井村 · 远林",w.renderOrder=9,e.add(w),l.push(x)}let h=-1;return()=>{if(h!==r.quality){h=r.quality,s.value=h===0?343:h===1?441:572;for(const d of l)d.instanceCount=Math.floor(d.getAttribute("root").count*(h===0?.4:h===1?.73:1))}}}async function qp(r){const e=new Uint8Array(await s1("highlands","群山数据","deflate",r)),t=2304,s=t*t;if(e.length!==s*2)throw Error("群山数据不完整");const i=new Float32Array(s);for(let o=0;o<s;){let a=0;for(let n=0;n<t;n++,o++){const c=e[o]+(e[o+s]<<8);a=a+(c>>1^-(c&1))&65535,i[o]=a*.05}}return i}const Tp=`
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
`,Fp=At+m3+`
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
`;function Ap(r,e){const t=new Te({name:"雪岭 · 远山",vertexShader:Tp,fragmentShader:Fp,uniforms:{...r.uniforms,skyFill:r.air.light.uniforms.skyFill,keyLight:r.air.light.uniforms.keyLight,schist:{value:r.maps.schist},schistN:{value:r.maps["schist.nor"]},scree:{value:r.maps.feldspar},screeN:{value:r.maps["feldspar.nor"]}}}),s=12,i=9216/7.5/s,o=[32,48,64,96].map(d=>{const f=new ys(i,i,d,d);return f.rotateX(-Math.PI/2),f}),a=[],n=r.air.source.image.data,c=2304/s;for(let d=0;d<s;d++)for(let f=0;f<s;f++){const p=(f+.5-s*.5)*i,u=(d+.5-s*.5)*i;if(Math.max(Math.abs(p),Math.abs(u))+i*.5<168)continue;let m=360,g=-2;for(let x=0;x<c;x+=2)for(let w=0;w<c;w+=2){const z=n[(d*c+x)*2304+f*c+w]/7.5;m=Math.min(m,z),g=Math.max(g,z)}const v=o.map(x=>{const w=new Kt;return w.setAttribute("position",x.getAttribute("position")),w.setIndex(x.index),w.boundingSphere=new t1(new ot(0,(g+m)*.5,0),Math.hypot(i*.71,12+(g-m)*.5)),w}),b=new ft(v[3],t);b.position.set(p,0,u-32),b.renderOrder=8,b.name="石井村 · 雪岭",b.userData.charts=v,e.add(b),a.push(b)}const l=jp(r,e,n);let h=-1;return()=>{l();const d=r.quality;if(d!==h){h=d;for(const f of a)f.geometry=f.userData.charts[h]}}}var u1=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),s=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?n(e):n(r),o,a=WebAssembly.instantiate(i,{}).then(function(v){o=v.instance,o.exports.__wasm_call_ctors()});function n(v){for(var b=new Uint8Array(v.length),x=0;x<v.length;++x){var w=v.charCodeAt(x);b[x]=w>96?w-97:w>64?w-39:w+4}for(var z=0,x=0;x<v.length;++x)b[z++]=b[x]<60?s[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,z)}function c(v,b,x,w,z,S,j){var q=v.exports.sbrk,F=w+3&-4,P=q(F*z),L=q(S.length),D=new Uint8Array(v.exports.memory.buffer);D.set(S,L);var R=b(P,w,z,L,S.length);if(R==0&&j&&j(P,F,z),x.set(D.subarray(P,P+w*z)),q(P-q(0)),R!=0)throw new Error("Malformed buffer data: "+R)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(v){var b={object:new Worker(v),pending:0,requests:{}};return b.object.onmessage=function(x){var w=x.data;b.pending-=w.count,b.requests[w.id][w.action](w.value),delete b.requests[w.id]},b}function u(v){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),x=new Blob([b],{type:"text/javascript"}),w=URL.createObjectURL(x),z=d.length;z<v;++z)d[z]=p(w);for(var z=v;z<d.length;++z)d[z].object.postMessage({});d.length=v,URL.revokeObjectURL(w)}function m(v,b,x,w,z){for(var S=d[0],j=1;j<d.length;++j)d[j].pending<S.pending&&(S=d[j]);return new Promise(function(q,F){var P=new Uint8Array(x),L=++f;S.pending+=v,S.requests[L]={resolve:q,reject:F},S.object.postMessage({id:L,count:v,size:b,source:P,mode:w,filter:z},[P.buffer])})}function g(v){var b=v.data;if(!b.id)return self.close();self.ready.then(function(x){try{var w=new Uint8Array(b.count*b.size);c(x,x.exports[b.mode],w,b.count,b.size,b.source,x.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:w},[w.buffer])}catch(z){self.postMessage({id:b.id,count:b.count,action:"reject",value:z})}})}return{ready:a,supported:!0,useWorkers:function(v){u(v)},decodeVertexBuffer:function(v,b,x,w,z){c(o,o.exports.meshopt_decodeVertexBuffer,v,b,x,w,o.exports[l[z]])},decodeIndexBuffer:function(v,b,x,w){c(o,o.exports.meshopt_decodeIndexBuffer,v,b,x,w)},decodeIndexSequence:function(v,b,x,w){c(o,o.exports.meshopt_decodeIndexSequence,v,b,x,w)},decodeGltfBuffer:function(v,b,x,w,z,S){c(o,o.exports[h[z]],v,b,x,w,o.exports[l[S]])},decodeGltfBufferAsync:function(v,b,x,w,z){return d.length>0?m(v,b,x,h[w],l[z]):a.then(function(){var S=new Uint8Array(v*b);return c(o,o.exports[h[w]],S,v,b,x,o.exports[l[z]]),S})}}})();const Vc={plain:{gloss:.038},culm:{gloss:.274},karst:{map:"cliff",gray:.69,scale:.213,tri:1,brightness:.358,normal:.824},shoal:{map:"schist",gray:.587,scale:.407,tri:1,brightness:1.826,normal:1},flowstone:{map:"rock",gray:.33,scale:.55,tri:1,brightness:1.171,normal:.871},geode:{gloss:.713},patina:{map:"stone",gray:.86,scale:1.38,brightness:2.84,normal:.325,tri:1,gloss:.672},plaster:{map:"lime",scale:.38,gray:.64,brightness:2.87,normal:.91},timber:{map:"wood",scale:.69,color:16762007,brightness:1.63,normal:.84},wood:{map:"wood",scale:.51,color:16765869,brightness:2.4,normal:.68},board:{map:"boards",scale:.55,color:16768696,brightness:4.18,normal:.63},dark:{map:"wood",scale:.56,color:13013367,brightness:1.05,normal:.52},wall:{map:"wall",scale:.36,brightness:1.18,normal:.86},brick:{map:"wall",scale:.73,brightness:1.14,color:14933708,normal:.94},cobble:{map:"paving",scale:.29,brightness:1.12,normal:.84,gloss:.14},granite:{map:"stone",scale:.78,gray:.82,brightness:1.15,normal:1.1,tri:1,gloss:.15},wellstone:{map:"rock",scale:.79,gray:.72,brightness:1.87,normal:1.32,tri:3,gloss:.19},flagstone:{map:"rock",scale:.67,gray:.78,brightness:1.31,normal:1.02,tri:4,gloss:.215},slab:{map:"rock",scale:.44,gray:.8,brightness:1.36,normal:.72,tri:1,gloss:.14},roof:{map:"tiles",scale:1.03,color:10262677,brightness:1.13,normal:1.11,gloss:.119},cap:{map:"rock",scale:1.7,gray:.92,brightness:3.66,normal:.48,gloss:.07},coal:{map:"rock",scale:1.58,gray:.89,brightness:.51,normal:1.4,tri:1,gloss:.22},kiln:{map:"wall",scale:.77,color:16772315,brightness:1.38,normal:1.19,gloss:.057},soot:{map:"rock",scale:.92,color:11115659,gray:.76,brightness:.74,normal:1.16,tri:1,gloss:.11},aged:{map:"wood",scale:.76,color:16767679,brightness:1.66,normal:.94,gloss:.089},steel:{map:"stone",scale:.73,tri:1,gray:.95,normal:.3,brightness:3.23,gloss:.57},glint:{map:"rock",scale:1.53,brightness:2.78,gray:.91,normal:.26,gloss:.53},rock:{map:"rock",scale:.21,color:15265791,gray:.8,brightness:1.19,normal:.8,tri:2,gloss:.12},cliff:{map:"cliff",scale:.047,color:16644077,gray:.74,brightness:.49,normal:.98,tri:2.27,gloss:.078},crag:{map:"crag",scale:.105,color:16774376,gray:.83,brightness:1.22,normal:.88,tri:2.27,gloss:.084},moss:{map:"moss",scale:.4,brightness:1.4,normal:.89,tri:2,gloss:.09},bark:{map:"bark",scale:.62,gray:.47,brightness:1.15,normal:.77,gloss:.03},pine:{map:"pine",scale:.47,gray:.31,brightness:1.24,normal:.6,gloss:.038},hemp:{map:"cloth",color:16772558,scale:7.1,gray:.96,brightness:1.62,normal:.84,gloss:.092},fiber:{map:"cloth",color:16774875,scale:2.3,gray:.99,brightness:2.56,normal:.68,gloss:.068},linen:{map:"cloth",scale:1.62,gray:1,brightness:2.22,normal:.6,gloss:.05},metal:{gloss:.83},bronze:{gloss:.52},hair:{gloss:.31},lamp:{map:"cloth",scale:1.626,normal:.39,gloss:.083,gray:1,brightness:2.373,emission:.339},ceramic:{map:"rock",normal:.183,gray:.935,scale:.96,brightness:3.08,gloss:.69},produce:{map:"lime",scale:2.19,normal:.32,gray:.98,brightness:4.34,gloss:.154},vines:{map:"moss",scale:1.23,normal:.41,gloss:.114,gray:.972,brightness:5.64},awning:{map:"cloth",scale:1.78,normal:.59,gloss:.065,gray:1,brightness:2.32},paper:{emission:.113},fire:{emission:4.8},bright:{emission:1.5},light:{emission:.52}};function i1(r,e){if(!Vc[e])throw new Error("Unknown material "+e);return r.material(e,Vc[e])}const N=(r=0,e=0,t=0)=>new Ae().setFromEuler(new Os(r,e,t,"YXZ")),Ni=(r=0)=>typeof r=="number"?new Ae().setFromAxisAngle(y(0,1,0),r):r instanceof Os?new Ae().setFromEuler(r):r,Pp=new Zt;function Z(r=16777215,e=1){return new Zt(r).multiplyScalar(e)}function gt(r,e){return new a0(r,e)}class wo{p=[];c=[];uv=[];idx=[];pins;parts;fasten(e,t,s){const i=this.parts??=[],o=this.pins??=[];for(let a=i.length;a<this.start;a++)i.push(s),o.push(e.x,e.y,e.z,t)}drape(e,t){const s=this.parts??=[],i=this.pins??=[],o=s.length;for(let a=o;a<this.start;a++){const n=3*(o+(a-o)%e);s.push(5),i.push(this.p[n],this.p[n+1],this.p[n+2],t)}}vertex(e,t,s,i,o,a=16777215,n=1){const c=Pp.set(a);return this.c.push(c.r*n,c.g*n,c.b*n),this.uv.push(i,o),this.p.push(e,t,s),this.p.length/3-1}quad(e,t,s,i){this.idx.push(e,t,i,t,s,i)}get start(){return this.p.length/3}geometry(){const e=new Kt;if(this.parts&&this.pins){if(this.parts.length!==this.start)throw new Error("Unbound wind geometry");e.setAttribute("hinge",gt(this.pins,4)),e.setAttribute("part",gt(this.parts,1))}return e.setAttribute("position",gt(this.p,3)),e.setAttribute("uv",gt(this.uv,2)),e.setAttribute("color",gt(this.c,3)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function Ml(r,e=1){return e&&r.layers.enable(e),r}function Qs(r,e,t,s=1){const i=new ft(r,e);return Ml(i,s),t.add(i),i}const c2=y(1,0,0),Lp=y(0,1,0),l2=y(0,0,1),Mn=y(),jn=y();class $e{constructor(e=1){this.shadow=e}shadow;at=y();q=N();buckets=new Map;frame(e,t,s,i=0,o=this.shadow){const a=new $e(o);return a.at=this.point(e,t,s),a.q=this.q.clone().multiply(Ni(i)),a.buckets=this.buckets,a}point(e,t,s){return y(e,t,s).applyQuaternion(this.q).add(this.at)}dir(e,t,s){return y(e,t,s).applyQuaternion(this.q)}shape(e){const t=e+"_"+this.shadow;let s=this.buckets.get(t);return s||(s={s:new wo,key:e,shadow:this.shadow},this.buckets.set(t,s)),s.s}push(e,t,s,i,o,a,n,c=1){return Mn.set(t,s,i).applyQuaternion(this.q).add(this.at),e.vertex(Mn.x,Mn.y,Mn.z,o,a,n,c)}patch(e,t,s,i,o,a=1,n=1,c,l=!1){const h=this.shape(e),d=h.start;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){const u=p/s,m=f/i;if(o(u,m,jn),this.push(h,jn.x,jn.y,jn.z,u*a,m*n,t,c?c(u,m):1),p&&f){const g=d+f*(s+1)+p,v=g-s-2;l?h.quad(v,g-1,g,v+1):h.quad(v,v+1,g,g-1)}}}panel(e,t,s,i,o,a=16777215,n=e.distanceTo(t),c=e.distanceTo(i),l=1){const h=this.shape(o),d=h.start;this.push(h,e.x,e.y,e.z,0,0,a,l),this.push(h,t.x,t.y,t.z,n,0,a,l),this.push(h,s.x,s.y,s.z,n,c,a,l),this.push(h,i.x,i.y,i.z,0,c,a,l),h.quad(d,d+1,d+2,d+3)}box(e,t,s,i,o,a,n,c=16777215,l){const h=l===void 0?this:this.frame(e,t,s,l);h!==this&&(e=0,t=0,s=0);const d=this.shape(n),f=e-i/2,p=e+i/2,u=t-o/2,m=t+o/2,g=s-a/2,v=s+a/2;let b=d.start;const x=(w,z,S,j,q,F=1)=>h.push(d,w,z,S,j,q,c,F);x(f,u,v,0,0,.9),x(p,u,v,i,0,.9),x(p,m,v,i,o),x(f,m,v,0,o),x(p,u,g,0,0,.9),x(f,u,g,i,0,.9),x(f,m,g,i,o),x(p,m,g,0,o),x(p,u,v,0,0,.9),x(p,u,g,a,0,.9),x(p,m,g,a,o),x(p,m,v,0,o),x(f,u,g,0,0,.9),x(f,u,v,a,0,.9),x(f,m,v,a,o),x(f,m,g,0,o),x(f,m,v,0,0),x(p,m,v,i,0),x(p,m,g,i,a),x(f,m,g,0,a),x(f,u,g,0,0,.63),x(p,u,g,i,0,.63),x(p,u,v,i,a,.63),x(f,u,v,0,a,.63);for(let w=0;w<6;w++,b+=4)d.quad(b,b+1,b+2,b+3);return this}beam(e,t,s,i,o,a=16777215){const n=e.clone().lerp(t,.5),c=t.clone().sub(e),l=new Ae().setFromUnitVectors(Lp,c.clone().normalize());this.box(n.x,n.y,n.z,s,c.length(),i,o,a,l)}rod(e,t,s,i,o,a=16777215,n=9,c=!0){const l=this.shape(o),h=t.clone().sub(e),d=h.length();if(d<1e-6)return;h.normalize();const f=h.clone().cross(Math.abs(h.z)>.92?c2:l2).normalize(),p=h.clone().cross(f),u=l.start;for(let m=0;m<=n;m++){const g=m/n*U,v=T(g),b=k(g),x=f.x*v+p.x*b,w=f.y*v+p.y*b,z=f.z*v+p.z*b;if(this.push(l,e.x+x*s,e.y+w*s,e.z+z*s,g*s,0,a,.88),this.push(l,t.x+x*i,t.y+w*i,t.z+z*i,g*s,d,a),m){const S=u+m*2;l.quad(S-2,S,S+1,S-1)}}if(c)for(let m=0;m<2;m++){const g=m?t:e,v=m?i:s;if(v<=0)continue;const b=l.start;for(let x=0;x<n;x++){const w=x/n*U,z=T(w)*v,S=k(w)*v;this.push(l,g.x+f.x*z+p.x*S,g.y+f.y*z+p.y*S,g.z+f.z*z+p.z*S,z,S,a),x>1&&(m?l.idx.push(b,b+x-1,b+x):l.idx.push(b,b+x,b+x-1))}}}cyl(e,t,s,i,o,a,n=16777215,c=12,l=i,h=!0){this.rod(y(e,t-o/2,s),y(e,t+o/2,s),i,l,a,n,c,h)}ball(e,t,s,i,o,a,n,c=16777215,l=12,h){const d=h!==void 0?this.frame(e,t,s,h):this;d!==this&&(e=0,t=0,s=0),d.patch(n,c,l,Math.max(4,Math.round(l*.63)),(f,p,u)=>{const m=(f-.5)*U,g=(p-.5)*A;u.set(e+i*k(m)*T(g),t+o*k(g),s+a*T(m)*T(g))},U*i,A*o,(f,p)=>.7+.3*p)}loft(e,t,s=16777215,i=20,o,a=[-A,A]){const n=this.shape(t),c=n.start,l=Math.max(...e.map(d=>d[1]));let h=0;for(let d=0;d<e.length;d++){const[f,p,u=p,m=0,g=0]=e[d];d&&(h+=Math.hypot(f-e[d-1][0],p-e[d-1][1]));for(let v=0;v<=i;v++){const b=V(a[0],a[1],v/i),x=y(m+p*k(b),f,g+u*T(b)),w=o?.(x,b,d);if(this.push(n,x.x,x.y,x.z,b*l,h,s,w===void 0?1:w),d&&v){const z=c+d*(i+1)+v,S=z-i-2;n.quad(S,S+1,z,z-1)}}}}ring(e,t,s,i,o,a,n,c=16777215,l=24,h=6){this.patch(n,c,l,h,(d,f,p)=>{const u=U*d,m=f*U;p.set(e+k(u)*(i+T(m)*a),t+k(m)*a,s+T(u)*(o+T(m)*a))},i*U,U*a)}tube(e,t,s,i=16777215,o=6){const a=this.shape(s),n=a.start,c=y();let l=y(),h=y(),d=0;for(let f=0;f<e.length;f++){const p=e[f],u=e[Math.min(e.length-1,f+1)].clone().sub(e[Math.max(0,f-1)]).normalize();f?d+=p.distanceTo(e[f-1]):l.copy(u).cross(Math.abs(u.z)>.95?c2:l2).normalize(),h.crossVectors(u,l).normalize(),l.crossVectors(h,u).normalize();const m=typeof t=="number"?t:t[f];for(let g=0;g<=o;g++){const v=g/o*U;if(c.copy(p).addScaledVector(l,T(v)*m).addScaledVector(h,k(v)*m),this.push(a,c.x,c.y,c.z,v*m,d,i),f&&g){const b=n+f*(o+1)+g,x=b-o-2;a.quad(x,x+1,b,b-1)}}}}finish(e,t,s=""){const i=new L0;i.name=s;for(const{s:o,key:a,shadow:n}of this.buckets.values()){if(o.idx.length===0)continue;const c=Qs(o.geometry(),i1(e,a),i,n);c.name=s+" · "+a,c.matrixAutoUpdate=!1}return this.buckets.clear(),t.add(i),i}}class M3{constructor(e=40){this.cell=e}cell;parts=new Map;get(e,t){const s=Math.floor(e/this.cell)+","+Math.floor(t/this.cell);let i=this.parts.get(s);return i||(i=new $e,this.parts.set(s,i)),i}finish(e,t,s){for(const[i,o]of this.parts)o.finish(e,t,s+" "+i);this.parts.clear()}}const h2=async(r,e)=>{const t=URL.createObjectURL(new Blob([r],{type:"image/webp"}));try{const s=await new i3().loadAsync(t);return s.flipY=!1,s.colorSpace=e?xl:Ac,s.anisotropy=e?4:2,s.wrapS=s.wrapT=Ji,s}finally{URL.revokeObjectURL(t)}};async function Cp(r){const e=await s1("valley","山石与器物","raw",d=>r(.87*d)),t=new DataView(e);if(t.getUint32(0,!1)!==1398157362)throw Error("山石与器物资源版本不符");const s=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,s))),o=([d,f])=>new Uint8Array(e,8+s+d,f),a=[];let n=0;const c=Promise.all(i.materials.map(async({d,n:f,mask:p},u)=>{const[m,g]=await Promise.all([h2(o(d),!0),h2(o(f),!1)]);a[u]={d:m,n:g,mask:p},r(.87+.12*++n/i.materials.length)}));await u1.ready;const l=({v:d,i:f,nv:p,ni:u},m,g)=>{const v=new Uint8Array(p*16),b=new Uint16Array(u);u1.decodeVertexBuffer(v,p,16,o(d)),u1.decodeIndexBuffer(new Uint8Array(b.buffer),u,2,o(f));const x=new DataView(v.buffer),w=new Float32Array(p*3),z=new Float32Array(p*3),S=new Float32Array(p*2),j=new Float32Array(p*2);for(let F=0;F<p;F++){const P=F*16;for(let L=0;L<3;L++)w[F*3+L]=(x.getUint16(P+L*2,!0)/65535-(L===1?0:.5))*m[L],z[F*3+L]=x.getInt8(P+10+L)/127;j[2*F]=x.getUint16(P+2,!0)/65535,j[2*F+1]=g,S[F*2]=x.getInt16(P+6,!0)/8192,S[F*2+1]=x.getInt16(P+8,!0)/8192}const q=new Kt;return q.setAttribute("position",new Yt(w,3)),q.setAttribute("normal",new Yt(z,3)),q.setAttribute("uv",new Yt(S,2)),q.setAttribute("age",new Yt(j,2)),q.setIndex(new Yt(b,1)),q.computeBoundingSphere(),q},h={};await c;for(const[d,f]of Object.entries(i.models))h[d]=f.map(({dims:p,parts:u})=>({dims:y(...p),parts:u.map(({material:m,lods:g})=>({material:a[m],lods:g.map(v=>l(v,p,d==="fern"?1:d==="flower"?2:a[m].mask?3:0))}))}));return r(1),h}const j3=zl+`
attribute vec2 age;
varying vec2 profile;
uniform float uTime;
`+Pi.replace("vPos=w.xyz;",`
  profile=age;
  if(age.y>.5 && age.y<2.5){
    vec2 breeze=vec2(sin(w.x*1.7+w.z*.9+uTime*1.5),cos(w.x*.67-w.z*1.1+uTime*1.84));
    vec4 pressure=meadowBend(w.xz);
    float h=max(0.,w.y-instanceMatrix[3].y);
    w.xz+=(.021*breeze+pressure.xy*.71*h)*age.x*age.x;
    w.y-=h*age.x*pressure.z*.639;
  }
  vPos=w.xyz;`),Dp=At+os+`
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
`;function Rp(r,e,t){const s=["moss","bank"].includes(e)?1:["granite","gneiss","ledge","strata"].includes(e)?2:["fern","flower"].includes(e)?3:0;return new Te({name:e,side:nt,vertexShader:j3,fragmentShader:Dp,uniforms:{...r.uniforms,albedo:{value:t.d},detail:{value:t.n},tRock:{value:r.maps.rock},tRockN:{value:r.maps["rock.nor"]},tMoss:{value:r.maps.moss},uFamily:{value:s}}})}function Vp(r){const e=t=>r.scans[t][0].parts[0].material.d;return new Te({name:"Cutout depth",side:nt,colorWrite:!1,vertexShader:j3,uniforms:{...r.shelter.meadow.uniforms,uTime:r.uniforms.uTime,fern:{value:e("fern")},flower:{value:e("flower")},broom:{value:e("broom")}},fragmentShader:`uniform sampler2D fern,flower,broom;varying vec2 vUv,profile;
    void main(){
     float a=profile.y<1.5?texture2D(fern,vUv).a:profile.y<2.5?texture2D(flower,vUv).a:texture2D(broom,vUv).a;
     if(a<.43)discard;
     gl_FragColor=vec4(1.);
    }`})}class Ep{constructor(e,t,s){this.r=e,this.parent=t,this.sight=s}r;parent;sight;groups=new Map;last=y(1e4);direction=y();lastQ=-1;look=y();add(e,t,s=0,i=1,o=new Zt(1,1,1),a=0,n=!1){const c=this.r.scans[e],l=c[a%c.length];let h=this.groups.get(l);h||(h={key:e,model:l,slots:[],views:[[],[]]},this.groups.set(l,h));const d=typeof i=="number"?l.dims.clone().multiplyScalar(i):y(...i),f=d.clone().divide(l.dims),p=Ni(s),u=y(0,d.y*.5,0).applyQuaternion(p),m=n?t.clone().sub(u):t.clone(),g=m.clone().add(u),v=.5*d.length(),b=["bank","moss","granite","gneiss","ledge","strata"].includes(e),x=["flower","fern"].includes(e),w=e==="splinter",z=x?6+ee(2,v)*10:b?6+ee(30,v*5.8):w?6:12+v*4,S=x?14+ee(2,v)*19:b?ee(370,26+v*21):w?13:30+v*18,j=new Tt().compose(m,p,f);if(b&&d.y>.67)for(const q of l.parts)this.sight?.add(q.lods[q.lods.length-1],j);h.slots.push({m:j,t:o,r:v,x:g.x,y:g.y,z:g.z,near:z,far:S})}finish(){for(const{key:e,model:t,slots:s,views:i}of this.groups.values())for(const o of t.parts){const a=Rp(this.r,e,o.material);o.lods.forEach((n,c)=>{const l=new xo(n,a,s.length);l.name=e+(c?" · far":" · near"),l.instanceMatrix.setUsage(c0),l.setColorAt(0,new Zt),l.instanceColor.setUsage(c0),l.frustumCulled=!1,l.layers.enable(o.material.mask?3:1),this.parent.add(l),i[c].push(l)})}}update(){const{cam:e,quality:t}=this.r,s=e.position,i=e.getWorldDirection(this.look);if(this.last.distanceToSquared(s)<.68&&this.direction.dot(i)>.993&&this.lastQ===t)return;this.last.copy(s),this.direction.copy(i),this.lastQ=t;const o=[.61,.81,1,1.24][t],a=T(.31+Math.atan(Math.tan(e.fov*A/360)*ae(1,e.aspect)/e.zoom));for(const{slots:n,views:c}of this.groups.values()){const l=[0,0];for(const h of n){const d=h.x-s.x,f=h.y-s.y,p=h.z-s.z,u=d*d+f*f+p*p,m=h.far*(h.r>6?1:o)+h.r;if(u>m*m||u>625&&d*i.x+f*i.y+p*i.z<Math.sqrt(u)*a-h.r*1.41-16)continue;const g=h.near*o+h.r,v=u<g*g?0:1,b=l[v]++;for(const x of c[v])x.setMatrixAt(b,h.m),x.setColorAt(b,h.t)}for(let h=0;h<2;h++)for(const d of c[h])d.visible=!!(d.count=l[h]),d.visible&&(d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,d.count*16),d.instanceMatrix.needsUpdate=!0,d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,d.count*3),d.instanceColor.needsUpdate=!0)}}}const Qo=Object.freeze([{name:"晴天",icon:"sun",cover:0},{name:"多云",icon:"cloudy",cover:.264},{name:"山雨",icon:"rain",cover:1},{name:"飞雪",icon:"snow",cover:.91}]),qn=5.6,Bp=["clear","cloud","rain","snow","auto"];function Up(r,e){const t=Bp.indexOf(r);if(t!==4)return Math.max(0,t);const s=e%1520;return s<208?0:s<269?1:s<347?2:s<759?0:s<866?1:s<954?3:s<1141?0:s<1273?1:s<1333?2:0}const Gp=r=>r*r*r*(10+r*(6*r-15)),m1=(r,e,t,s)=>Math.abs(r-e)<1e-4?e:r+(e-r)*-Math.expm1(-s/t);function d2(){const r=new Float64Array(Qo.length),e=[];let t=0,s=0,i=0;const o={index:0,time:0,progress:1,cover:0,shade:0,rain:0,snow:0,wet:0,frost:0,bow:0,wind:0,weights:r,restore:n,choose:c,advance:l};function a(h){return Number.isInteger(h)&&h>=0&&h<Qo.length}function n(h=0){e.length=0,s=o.time=i=0,t=o.index=a(h)?h:0,o.progress=1,r.fill(0),r[t]=1,l(0,0),o.frost=o.snow,i=o.wet=o.rain}function c(h=(o.index+1)%Qo.length){if(!a(h)||h===o.index)return!1;const d=e.at(-1);return d&&d.start===s?(d.to=h,d.from===h&&e.pop()):e.push({from:o.index,to:h,start:s}),o.index=h,o.progress=e.length?(s-e.at(-1).start)/qn:1,!0}function l(h,d,f=!0){if(f?o.time+=h:e.length||(h=0),e.length){for(s+=Math.max(0,h);e.length&&s-e[0].start>=qn-1e-9;)t=e.shift().to;r.fill(0),r[t]=1;for(const g of e){const v=Gp((s-g.start)/qn);r[g.from]-=v,r[g.to]+=v}o.progress=e.length?(s-e.at(-1).start)/qn:1}const p=1-M(1320,1720,d);o.cover=r[1]*Qo[1].cover+r[2]+r[3]*Qo[3].cover,o.shade=o.cover*(1-M(1330,1940,d));const u=M(.12,.96,r[2]),m=M(.09,.95,r[3]);if(o.rain=p*u,o.snow=(1-M(1500,1810,d))*m,h>0){o.frost=m1(o.frost,m,m>o.frost?2.45:2.57-1.7*u,h);const g=.46*Math.max(0,o.frost-m);o.wet=m1(o.wet,Math.max(g,u),u>o.wet?.76:2.08,h),i=m1(i,u,u>i?.93:10.5-9.1*m,h)}o.bow=M(.12,.81,i)*(1-M(.12,.73,o.cover))*(1-M(576,1220,d)),o.wind=(.32*r[1]+u+.47*m)*(.79+.14*Math.sin(.83*o.time)+.07*Math.sin(1.62*o.time))}return n(),o}const q3=14+10/60,f2=[[5.57,"破晓"],[6.42,"朝霞"],[7.45,"清晨"],[12,"正午"],[q3,"晴昼"],[17.63,"落日"],[18.37,"暮色"],[22.5,"星夜"]],jl=r=>(r%24+24)%24;function Tn(r){const e=Math.round(jl(r)*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const ia=r=>["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"][Math.floor(jl(r+1)/2)]+"时";function T3(r,e=new ot){const t=(jl(r)-12)*Math.PI/12;return e.set(-Math.sin(t),.792*Math.cos(t),-.6105*Math.cos(t)).normalize()}function Wp(){const r=new ot,e=new ot,t=new ot,s=new ot,i=new ot,o=new ot,a=new Ct,n=new Ct,c=new Ct,l=new ot,h=Object.fromEntries(Object.entries({sunward:r,moonward:e,keyLight:s,skyFill:i,surfaceLight:o,uSun:t,climate:c,meridian:l,weatherFront:n,weatherSurface:a}).map(([m,g])=>[m,{value:g}])),d=new ot,f=new ot;let p=NaN;function u(m,g){const v=g?.cover||0,b=g?.shade||0,x=g?.rain||0,w=g?.snow||0;if(a.set(g?.wet||0,g?.frost||0,g?.wind||0,g?.time||0),m===p&&v===n.x&&b===n.y&&x===n.z&&w===n.w)return;n.set(v,b,x,w),p=m,T3(m,r);const z=r.y;e.copy(r).negate();const S=1-M(-.129,-.053,z),j=S*Math.PI,q=r.x,F=r.z,P=Math.cos(j),L=Math.sin(j);t.set(P*q-L*F,0,L*q+P*F),t.y=Math.sqrt(z*z+.0159),t.normalize();const D=M(-.23,.346,z),R=M(.021,.457,z),B=M(-.267,-.012,z)*(1-M(.001,.39,z)),O=1-M(-.31,-.054,z);c.set(z,D,B,O);const Q=m*Math.PI/12;l.set(Math.sin(Q),Math.cos(Q),M(-.044,.003,z));const $=M(-.54,.54,-r.x);s.set(1.18,.473,.235).lerp(d.set(1.077,.833,.581),M(-.043,.177,z)).lerp(f.set(1,1,1),R),s.addScaledVector(d.set(.159,.043,-.037),B*$),s.multiplyScalar(M(-.109,.097,z)*(.91+.09*R)),s.addScaledVector(d.set(.095,.186,.341),O),s.multiplyScalar(.062+.938*Math.abs(2*S-1)),i.set(.095,.158,.282).lerp(d.set(.415,.41,.527),M(-.255,-.045,z)),i.lerp(f.set(.863,.744,.736),M(-.091,.13,z)).lerp(d.set(1,1,1),R),i.addScaledVector(d.set(.058,.033,-.023),B*$),i.addScaledVector(d.set(-.036,.032,.079),B*(1-$)),b&&(s.multiplyScalar((1-.93*b)*(1-.46*x)),i.multiply(d.set(1-.175*b-.135*x,1-.105*b-.09*x,1-.044*b-.046*x)),i.addScaledVector(f.set(.105,.133,.161),w*D)),o.copy(i).multiplyScalar(.57).addScaledVector(s,.43)}return u(q3),{uniforms:h,update:u,sunward:r,moonward:e,direct:t,key:s,fill:i,climate:c,weatherFront:n,weatherSurface:a,get hour(){return p}}}const Hp=`
#ifndef JIANYOU_SUN
#define JIANYOU_SUN
uniform vec3 uSun,sunward,moonward;
uniform vec3 keyLight,skyFill,surfaceLight,meridian;
uniform vec4 climate,weatherFront,weatherSurface;
#endif
`,Op=`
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
`,Np=`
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
`,gr=6.35,Li=22,g1=.052,Fn=()=>({p:new ot,t:0,power:0,vapor:0});function aa(r,e,t,s,i){return r.p.copy(e),r.t=t,r.power=s,r.vapor=i,r}function Qp(){const r=Array.from({length:Math.ceil(gr/g1)+3},Fn),e=Fn(),t=Fn(),s=Fn(),i=new ot,o=new ot,a=Array.from({length:Li*4},()=>new Ct),n=new ot,c=new ot,l=Array.from({length:Li*2},()=>new ot),h={vortexTail:{value:l},vortexData:{value:a},vortexTotal:{value:0},vortexMin:{value:n},vortexMax:{value:c}};let d=0,f=0,p=0;const u=j=>r[(d+j)%r.length],m=(j,q,F,P)=>{d=(d+r.length-1)%r.length,f=Math.min(f+1,r.length),aa(u(0),j,q,F,P)},g=j=>j<0?t:j===0?e:u(j-1);function v(j,q,F){if(Math.max(j.power,q.power)<.007||F-q.t>gr+.23)return;const P=h.vortexTotal.value*4;i.subVectors(q.p,j.p);const L=i.lengthSq();L<5e-4||(a[P].set(j.p.x,j.p.y,j.p.z,F-j.t),a[P+1].set(i.x,i.y,i.z,j.t-q.t),a[P+2].set(1/L,j.power,q.power,Math.sqrt(L)),a[P+3].set(j.vapor,q.vapor,0,0),n.min(j.p).min(q.p),c.max(j.p).max(q.p),h.vortexTotal.value++)}const b=new Uint16Array(r.length+1),x=new Uint16Array(b.length),w=new Float64Array(b.length);function z(j,q,F){if(b[j]=q,w[j]=0,q<=j+1)return;const P=g(j),L=g(q);i.subVectors(L.p,P.p);const D=Math.max(1e-5,P.t-L.t);let R=D/1.9,B=j+q>>1;for(let O=j+1;O<q;O++){const Q=g(O),$=(P.t-Q.t)/D;o.subVectors(Q.p,P.p).addScaledVector(i,-$);const _=.27+(F-Q.t)*.53,C=Q.power-P.power-(L.power-P.power)*$,G=Q.vapor-P.vapor-(L.vapor-P.vapor)*$,I=Math.max(Q.power,P.power,L.power),Y=Math.max(o.lengthSq()*Math.min(1,I*10)/(_*_),C*C*219,G*G*43*I);Y>R&&(R=Y,B=O)}x[j]=B,w[j]=R}function S(j,q,F,P,L,D,R=1){const B=j-s.t,O=F.length(),$=M(445,600,q.y)*(1-M(2970,3120,q.y))*M(13,81,O)*(.62+.38*P)*(L?1.093:1)*M(0,.16,R);if((D||B<0||B>.2)&&(f=0,d=0,p=j,aa(s,q,j,$,R),m(q,j,$,R)),B>0&&!D)for(;p+g1<=j;){p+=g1;const C=E((p-s.t)/B);o.lerpVectors(s.p,q,C),m(o,p,s.power+($-s.power)*C,s.vapor+(R-s.vapor)*C)}for(aa(e,q,j,$,R),aa(s,q,j,$,R);f>0&&j-u(f-1).t>gr+.17;)f--;if(h.vortexTotal.value=0,n.setScalar(1e8),c.setScalar(-1e8),!$&&!u(0).power){let C=!1;for(let G=1;G<f;G++)if(u(G).power>.007){C=!0;break}if(!C)return}if($>.01){const C=19+$*(57+O*.202);aa(t,q,j+C/Math.max(52,O),.001,R),t.p.addScaledVector(F,C/O),v(t,e,j)}if(f){z(0,f,j);for(let C=1+h.vortexTotal.value;C<Li;C++){let G=1,I=-1;for(let K=0;K<f;K=b[K])w[K]>G&&(G=w[K],I=K);if(I<0)break;const Y=x[I],J=b[I];z(I,Y,j),z(Y,J,j)}for(let C=0;C<f;C=b[C])v(g(C),g(b[C]),j)}const _=.25+Math.max(n.length(),c.length())*2e-6;for(let C=h.vortexTotal.value-1;C>=0;C--){const G=a[C*4],I=a[C*4+1],Y=l[2*C],J=l[2*C+1];Y.set(G.x+I.x,G.y+I.y,G.z+I.z),J.copy(Y),Y.min(G).addScalar(-_),J.max(G).addScalar(_),C+1<h.vortexTotal.value&&(Y.min(l[2*C+2]),J.max(l[2*C+3]))}n.addScalar(-92),c.addScalar(92)}return{advance:S,uniforms:h}}function $p(r){const e=Qp(),t={inside:0,light:0,edge:0,age:12,strength:0,crossings:0,density:0,wind:0,near:0},s=new ot,i=new ot;let o=-1,a=-1,n=0,c=!1,l=0,h=0,d=0;function f(p){const{p:u,v:m,clock:g}=p,v=g-o,b=p.transit!==a||v<0||v>.218||i.distanceToSquared(u)>(4+v*383)**2;if(!b&&v<=0)return;i.copy(u),a=p.transit,o=g,b?(t.age=12,t.strength=t.light=t.edge=t.wind=t.inside=0,n=0,c=!1,h=0,l=u.y):t.age+=v;const{x,y:w,z}=u,S=w>540&&w<3050,j=(D,R,B)=>r(x+D,w+R,z+B,g,1,p.weather?.cover||0);let q=0,F=0;if(S){q=j(0,0,0)*.38+(j(6,3,-3)+j(-6,-3,3))*.21+(j(-2,7,-4)+j(2,-7,4))*.1;const D=.5*(j(-7,-32,4)+j(7,-32,-4)),R=.49*j(0,-58,0)+.27*(j(9,-52,-7)+j(-9,-51,7));F=M(.01,.68,Math.max(q,j(0,16,0)*.73,D,j(0,-17,0),.61*R))}t.near+=(F-t.near)*(b?1:1-Math.exp(-v*(F>t.near?21:9.4))),e.advance(g,u,m,p.boost,p.paired||p.film!==null,b,t.near),t.density=q,t.inside+=(M(.016,.69,q)-t.inside)*(b?1:1-Math.exp(-v*(q>t.inside?7.7:13.4)));const P=m.y>7&&u.y>=d-.001;if(d=w,t.wind=Math.max(t.inside,.61*t.near)*M(10,150,p.speed),b)return;if(P&&q>.18?(n<.01&&(l=w),n+=v*(.17+.83*q)*Math.min(292,m.y),h=Math.max(h,m.y),n>23&&w-l>31&&(c=!0)):!P||!S?(n=h=0,c=!1):c||(n=Math.max(0,n-v*31)),c&&q<.28&&.25*j(0,13,0)+.26*j(2,29,1)+.24*j(-2,55,0)+.16*j(3,90,0)+.09*j(0,135,0)<.091&&q<.173){const R=M(-.007,.118,T3(p.hour,s).y);R>.005&&t.age>2.6&&p.film===null&&!p.photo&&(t.age=0,t.strength=R*(.39+.61*M(8,131,h))*(.72+.28*M(23,121,n)),t.crossings++),n=h=0,c=!1}const L=t.age;t.light=t.strength*M(0,.079,L)*(1-M(.096,1.52,L))*Math.exp(-1.17*Math.max(0,L-.112)),t.edge=t.strength*M(0,.065,L)*(1-M(.074,.453,L))}return{state:t,advance:f,uniforms:e.uniforms,sample:r}}const Ip=`
uniform vec4 vortexData[${4*Li}];
uniform int vortexTotal;
uniform vec3 vortexTail[${Li*2}];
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
  for(int i=0;i<${Li};i++){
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
  float heal=1.-smoothstep(1.22,${gr},t);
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
`;function Yp(){let t=231;const s=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,i=new Uint8Array(884736*4);function o(f){const p=new Float32Array(884736),u=Float32Array.from({length:f*f*f},s),m=new Int32Array(96),g=new Int32Array(96),v=new Float32Array(96);for(let x=0;x<96;x++){const w=x*f/96;m[x]=Math.floor(w),g[x]=(m[x]+1)%f;const z=w-m[x];v[x]=z*z*(3-2*z)}let b=0;for(let x=0;x<96;x++)for(let w=0;w<96;w++){const z=(m[x]*f+m[w])*f,S=(m[x]*f+g[w])*f,j=(g[x]*f+m[w])*f,q=(g[x]*f+g[w])*f,F=v[x],P=v[w];for(let L=0;L<96;L++){const D=m[L],R=g[L],B=v[L];p[b++]=((u[z+D]*(1-B)+u[z+R]*B)*(1-P)+(u[S+D]*(1-B)+u[S+R]*B)*P)*(1-F)+((u[j+D]*(1-B)+u[j+R]*B)*(1-P)+(u[q+D]*(1-B)+u[q+R]*B)*P)*F}}return p}const a=o(6),n=o(12),c=o(24),l=o(48),h=new Float32Array(884736);for(let f=0;f<950;f++){const p=s()*96,u=s()*96,m=s()*96,g=6+s()*6,v=1/(g*g);for(let b=Math.ceil(m-g);b<=m+g;b++){const x=(b-m)**2;for(let w=Math.ceil(u-g);w<=u+g;w++){const z=x+(w-u)**2;if(z>g*g)continue;const S=((b+96)%96*96+(w+96)%96)*96;for(let j=Math.ceil(p-g);j<=p+g;j++){const q=1-(z+(j-p)**2)*v,F=S+(j+96)%96;q>h[F]&&(h[F]=q)}}}}for(let f=0;f<884736;f++)i[f*4]=255*(.58*a[f]+.25*n[f]+.12*c[f]+.05*l[f]),i[f*4+1]=255*(.64*h[f]+.22*c[f]+.14*l[f]),i[f*4+2]=255*a[f],i[f*4+3]=255*(.55*n[f]+.3*c[f]+.15*l[f]);const d=new yl(i,96,96,96);return d.minFilter=d.magFilter=yo,d.wrapS=d.wrapT=d.wrapR=Ji,d.needsUpdate=!0,d}function _p(r){const t=new Float32Array(589824),s=new Uint8Array(768*768);if(r)for(let o=0;o<768;o++)for(let a=0;a<768;a++){const n=o*768+a,c=r[o*3*(768*3)+a*3],l=a&&o?t[n-768-1]-12*.63/.52:0;t[n]=Math.max(c,l),s[n]=Math.max(0,Math.min(255,Math.round(t[n]/8)))}const i=new pn(s,768,768,un);return i.minFilter=i.magFilter=yo,i.needsUpdate=!0,i}function Xp(){const t=new Uint8Array(1024),s=new Float32Array(1024),i=[];for(let n=-5;n<=5;n++)for(let c=-5;c<=5;c++)i.push([n,c,Math.exp(-(n*n+c*c)/3.5)]);let o=427;for(let n=0;n<1024;n++)s[n]=.007*((o=Math.imul(196314165,o)+907633515>>>0)/4294967296);for(let n=0;n<1024;n++){let c=0;for(let d=1;d<1024;d++)s[d]<s[c]&&(c=d);const l=c%32,h=c>>5;t[c]=n>>2,s[c]=1e3;for(const[d,f,p]of i)s[(h+f&31)*32+(l+d&31)]+=p}const a=new pn(t,32,32,un);return a.wrapS=a.wrapT=Ji,a.needsUpdate=!0,a}const F3=`
precision highp sampler3D;
uniform sampler3D uNoise;
uniform float uTime;
${Hp}
uniform float uHeight;
uniform vec3 skyEye;
varying vec2 vUv;
varying vec3 vRay;
`,Kp=`
${F3}
${Op}
void main(){
  vec3 sky=upperAir(normalize(vRay));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
}
`,A3=`
${F3}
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
`,Zp=`
${A3}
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
`,Jp=`
${A3}
${Ip}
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
${Np}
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
`,e4=`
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
`;function t4(r){const{data:e,width:t}=r.image,s=new Float64Array(4);function i(n,c,l){n=n*t-.5,c=c*t-.5,l=l*t-.5;let h=Math.floor(n),d=Math.floor(c),f=Math.floor(l);n-=h,c-=d,l-=f,h=(h%t+t)%t,d=(d%t+t)%t,f=(f%t+t)%t;const p=h===t-1?4-4*t:4,u=d===t-1?(1-t)*4*t:4*t,m=f===t-1?(1-t)*4*t*t:4*t*t,g=4*(h+t*(d+t*f));for(let v=0;v<4;v++){const b=g+v,x=(e[b]*(1-n)+e[b+p]*n)*(1-c)+(e[b+u]*(1-n)+e[b+p+u]*n)*c,w=(e[b+m]*(1-n)+e[b+p+m]*n)*(1-c)+(e[b+u+m]*(1-n)+e[b+p+u+m]*n)*c;s[v]=(x*(1-l)+w*l)/255}return s}function o(n,c,l,h,d,f){const p=(c-674)/889;if(p<-.11||p>1)return 0;const u=n-1500,m=l+2550,g=n-1.65*h,v=l+.482*h,[b,x,w,z]=i((g-1060)*138e-6,c*206e-6,(v-500)*138e-6),S=l+1147*(w-.493)-436*M(-70,1441,n),j=(1-M(1480**2,3890**2,u*u+m*m))*(1-M(-2940,-1009,S)),q=(1-M(-4420,-2910,l))*(1-M(.2,.71,p)),F=p+(z-.47)*.27+(.5-b)*.115;if(F<=0)return 0;const P=1-M(840,2200,Math.hypot(n-380,l+420)),L=M(-.03,.308,F+.191*w+.151*z-.182),D=j*(1-M(.213,.68,p))*(.25+.75*L),R=P*.157+.361*(1-M(0,.222,F))+.359*p*p+.152*M(-3390,-1480,l)*(1-L)+.064*M(-3130,-1420,l)*(1-M(-710,406,l));let B=b+.131*(w-.5)+.331*j+.411*q+.316*D-R-.657-.043*M(-1570,821,l);const O=((n-112)/571)**2+((l-2617)/467)**2,Q=(p-.49+.171*(z-.5))/.195;B=Math.max(B,.459+.411*(w-.5)+.255*(x-.54)-.536*O-.51*Q*Q);const $=-.707107*(n-2450+l+3250),_=.707107*(n-2450-l-3250),C=M(32,234,$)*(1-M(1310,2080,$))*(1-M(109,564,Math.abs(_)+148*(w-.48))),G=.17+.21*(x-.48)+.11*(z-.47)+.0049*(1208-c);B+=(Math.max(G-.045,Math.min(G+.147,B))-B)*C*M(824,1039,c);const I=(($+84)/242)**2+(_/320)**2;if(B=Math.min(B,.0062*(1066-c)+.584*I+.513*(x-.47)),f>0){const K=.384+.83*(b-.5)+.27*(x-.43)-2.54*(F-.411)**2;B+=Math.max(0,K-B)*f}if(B<-.27)return 0;const[Y,J]=i(g*69e-5+z*.057,c*69e-5+z*.057,v*69e-5+z*.057);if(B+=.338*(J-.486)+.182*(Y-.5),B<.22){const[K,X]=i(g*.00236+.1+Y*.11,c*.00236+h*72e-5+Y*.11,v*.00236+.4+Y*.11);if(B+=.124*(X-.527)+.072*(K-.5),d){const[,ie,,se]=i(g*.00671+K*.09,c*.00671+K*.09+h*.001,v*.00671+K*.09+.1);B+=.044*(ie-.528)+.031*(se-.5)}}return M(.008,.149,B)*M(0,.13,F)*(1-M(.83,1,p))}function a(n,c,l,h,d){const f=(c-1530)/1450;if(f<=0||f>=1)return 0;const p=n-2.13*h,u=l+.659*h,m=M(1630,2870,Math.hypot(n-1500,l+2550)),[g,,v,b]=i(93e-6*p+.017,146e-6*c+.17,101e-6*u+.51);let x=g+.22*b+.085*v-.824+.128*(m-1)+.022-.144*M(-2850,-860,l);if(x-=.36*(1-M(0,.231,f))+.257*f*f,x<-.231)return 0;const[w,z]=i(p*49e-5+g*.079,c*49e-5+g*.079,u*49e-5+g*.079);x+=.346*(z-.417)+.163*(w-.5);const S=.17*w+h*4e-4,[j,q,,F]=i(p*.00152+S,c*.00152+S,u*.00152+S);return x+=.114*(q-.52)+.071*(F-.5),d&&Math.abs(x)<.177&&(x+=.048*(i(p*.004731+j*.117,c*.004731+j*.117,u*.004731+j*.117)[1]-.57)),M(.024,.159,x)*M(0,.19,f)*(1-M(.666,1,f))}return(n,c,l,h=0,d=1,f=0)=>Math.max(o(n,c,l,h,d,f),a(n,c,l,h,d))}const Ec=7.5,Ht=r=>({value:r});function An(r,e,t){const s=new Kt;s.setAttribute("position",new a0([-1,-1,0,3,-1,0,-1,3,0],3));const i=t==="composite",o=new Te({uniforms:r,name:"天光 · "+t,depthWrite:!1,depthTest:t==="sky"||i,transparent:i,premultipliedAlpha:i,vertexShader:`varying vec2 vUv;
    varying vec3 vRay;
    void main(){
      vUv=position.xy*.5+.5;
      vRay=vec3((position.x+projectionMatrix[2].x)/projectionMatrix[0][0],
        (position.y+projectionMatrix[2].y)/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,${i?"-projectionMatrix[2][2]+projectionMatrix[3][2]/4.5":"1."},1.);
    }`,fragmentShader:e}),a=new ft(s,o);return a.frustumCulled=!1,a.renderOrder=9998,a}class s4{light=Wp();weather=d2();preview=d2();active=this.weather;previewFront(e){const t=this.preview,s=this.weather;if(e===void 0){t.restore(s.index);for(const i of["time","progress","cover","shade","rain","snow","wet","frost","bow","wind"])t[i]=s[i]}else t.restore(e),t.time=s.time;this.active=t}flow;sky;source;uniforms;u;shadow;march;resolve;layer;projected=new es(512,512,{depthBuffer:!1,format:Bf});prior=y();centre=y(1e6,1e6,0);origin=y();eye=y();drawn=-1e6;cover=-1e6;shot=0;last=y();speed=y();rider=y();before=-1;constructor(e,t,s){this.layer=new es(1,1,{depthBuffer:!1,type:s,generateMipmaps:!1}),this.layer.texture.name="石井村 · 云层辐射",this.source=new pn(t,2304,2304,un,a3),this.source.magFilter=this.source.minFilter=$a,this.source.needsUpdate=!0;const i=Yp();this.flow=$p(t4(i));const o=this.u={...this.light.uniforms,...this.flow.uniforms,uHeight:Ht(1080),skyEye:Ht(this.eye),uJitter:Ht(Xp()),uShift:Ht(0),uCeiling:Ht(_p(t)),uNoise:Ht(i),uTime:Ht(0),uBow:Ht(0),uQuality:Ht(1),uClip:Ht(new Lt),uDepth:Ht(null),uTexel:Ht(new Lt),uLayer:Ht(this.layer.texture),cloudShade:Ht(this.projected.texture),cloudOrigin:Ht(this.origin),groundHeight:Ht(this.source)};this.uniforms={uCloudShade:o.cloudShade,uCloudOrigin:o.cloudOrigin,uWeather:o.weatherFront,uSurface:o.weatherSurface,uSkyOrb:o.sunward,uMoonOrb:o.moonward,uClimate:o.climate,uGroundField:o.groundHeight},this.sky=An(o,Kp,"sky"),e.add(this.sky),this.shadow=An(o,Zp,"shadow"),this.march=An(o,Jp,"cloud"),this.resolve=An(o,e4,"composite")}illuminate(e,t){this.light.update(e,this.active),this.u.uHeight.value=t,this.u.uBow.value=this.active.bow}prepare(e,t,s,i,o){const{u:a,eye:n,origin:c,centre:l,light:h}=this;n.set(t.position.x,t.position.y,t.position.z+32).multiplyScalar(Ec),a.uTime.value=s,a.uQuality.value=i;const d=s-this.before;if(d!==0){const u=this.rider.set(o.x,o.y,o.z+32).multiplyScalar(Ec);this.speed.copy(u).sub(this.last),d<0||d>.22||this.speed.length()>74?(this.shot++,this.speed.setScalar(0)):this.speed.multiplyScalar(1/d),this.last.copy(u),this.before=s,this.flow.advance({p:u,v:this.speed,clock:s,transit:this.shot,weather:this.active,boost:E(this.speed.length()/170),paired:!1,film:null,photo:!1,speed:this.speed.length(),hour:h.hour})}if(i<1){c.z=0,this.drawn=-1e6;return}const{x:f,z:p}=n;(Math.hypot(f-l.x,p-l.y)>1540||Math.abs(s-this.drawn)>4.6||Math.abs(h.weatherFront.x-this.cover)>.037||this.prior.distanceToSquared(h.direct)>62e-6)&&(l.set(24*Math.round(f/24),24*Math.round(p/24),1/12288),this.prior.copy(h.direct),c.copy(l),e.setRenderTarget(this.projected),e.render(this.shadow,t),this.drawn=s,this.cover=h.weatherFront.x),c.set(l.x+1.65*(s-this.drawn),l.y-.482*(s-this.drawn),l.z)}composite(e,t,s){const{u:i,layer:o}=this;if(!s.depthTexture)return;const a=E(Math.round(i.uQuality.value),0,2),n=Math.min([.32,.528,.715][a],Math.sqrt([145e3,536e3,128e4][a]/(s.width*s.height))),c=Math.max(1,Math.ceil(s.width*n)),l=Math.max(1,Math.ceil(s.height*n));o.setSize(c,l),i.uDepth.value=s.depthTexture,i.uClip.value.set(t.near,t.far),i.uTexel.value.set(1/c,1/l),e.setRenderTarget(o),e.render(this.march,t),e.setRenderTarget(s),e.render(this.resolve,t)}}const Bc=["雷","水","木","火","土"],vr=["头饰","胸甲","护腕","护腿","鞋子","饰品"],G0=[["速度流","疾风连段","轻击伤害 +12%　·　闪避消耗 -3","轻剑如燕，借步连斩。适合在贴身时追击或抽身。"],["伤害流","蓄力重创","重击伤害 +18%　·　蓄力加快","气沉剑脊，静待破绽。松开重击时一鼓作气。"],["失衡流","卸势削架","削架效率 +12%　·　卸势判定延长","在对方兵刃将至时卸力，打破架势后追击处决。"],["剑修","刃气联动","剑技伤害 +15%　·　回气加快","以刃行气。让剑技和普通斩击相互衔接。"],["法修","五行爆发","法术伤害 +16%　·　流泉诀消耗 -3","以气化剑。流泉诀可以越过浅水攻击远处的敌人。"],["体修","金刚御守","防御 +14　·　受创积攒剑意","引气护身。敌人破防前，仍可借力反击。"],["魔修","蚀骨夺魄","近战命中少量吸血　·　处决额外回血","剑过留痕。贴身斩击取回少许气血，处决可再恢复一成。"]],ql=["流云步","裂山斩","惊雷引","连锋式","泉涌诀","铁衣诀","噬影诀"],P3={root:"根骨",force:"武力",step:"身法",soul:"灵力",mind:"神识",hp:"气血上限",mp:"法力上限",energy:"体力上限",poise:"架势上限",crit:"暴击率",attack:"攻击",defense:"防御",break:"架势伤害",heal:"药效",haste:"调息缩减",damage:"暴击伤害"},Xa=(r,e)=>P3[r]+" +"+e+(["crit","break","heal","haste","damage"].includes(r)?"%":""),S0=(r,e,t,s,i,o,a,n)=>({slot:r,name:e,icon:t,stat:s,n:i,token:o,source:a,desc:n}),zt=[S0(0,"青布发带",6,"root",1,"","初始衣装","青灰布条绕髻两匝，打铁时，正好把散发束在脑后。"),S0(1,"粗布行衣",1,"defense",4,"","初始衣装","短褐染过两回靛青，肩头起了毛边，针脚依旧结实。"),S0(2,"缚腕布",2,"force",1,"","初始衣装","打铁时缠在腕上的布带。铁锤举得稳，手里的剑就不会抖。"),S0(3,"麻布绑腿",3,"step",1,"","初始衣装","缠裹小腿，翻山时能挡住荆棘。"),S0(4,"旧布靴",4,"energy",4,"","初始衣装","每次进山都走同一条路，鞋底记得每一块石头。"),S0(5,"养父的玉扣",5,"mind",1,"","初始衣装","圆中有缺。握在手里，能听到很远的水声。"),S0(0,"听风巾",6,"mind",4,"walkBox","栈道木箱","栈道尽头的守桥人留下的束巾，风穿过纤维，恰似有人低语。"),S0(1,"猎户皮甲",7,"root",3,"brookBox","樵夫的木箱","皮面以松油揉软。溪边留下的刀痕都避开了要害。"),S0(2,"乌铁护腕",8,"break",9,"bridgeBox","桥下旧匣","内衬磨得发白，铁面有一排密密的锤印。"),S0(3,"沉渊腿甲",9,"poise",14,"riverBox","苔封的铜箱","铜鳞相叠，沉在井底数十年，至今没有锈透。"),S0(4,"踏云靴",10,"step",4,"cliffBox","峡谷木箱","绳桥那头寻来的厚底快靴。石上有苔，一步一稳。"),S0(5,"桂花剑穗",11,"crit",3.4,"letterDone","山家书","阿芷穿了一颗木珠，磨掉棱角，装在剑柄上。凑近还有桂花香。"),S0(5,"青崖佩",12,"soul",5,"peakBox","石台上的旧匣","山脊上吹了一夜风，玉石里凝着一缕云气。")],a1=(r,e)=>!e.token||r.opened.includes(e.token)||r.flags.includes(e.token),Tl=(r,e)=>zt.find(t=>t.name===r.gear[e]&&t.slot===e&&a1(r,t))||zt[e],L3=(r,e)=>e===6?r.weapon==="old"?13:14:zt.indexOf(Tl(r,e)),C3=r=>r===6?[13,14]:zt.flatMap((e,t)=>e.slot===r?[t]:[]),D3=["root","force","step","soul","mind"],ct=(r,e,t,s,i,o,a,n=!1)=>({x:r,y:e,name:t,icon:s,bonus:i,n:o,parent:a,short:n}),bo=[ct(50,93,"起手式","sword","attack",1,[]),ct(26,81,"卸势 · 弹挡","guard","poise",6,[0]),ct(74,81,"巧方 · 偏锋","sword","crit",2,[0]),ct(11,61,"弹招 · 震击","heavy","break",4,[1]),ct(89,61,"借劲身法","roll","step",2,[2]),ct(11,40,"蓄势 · 重劈","attack","force",2,[3]),ct(50,61,"完美弹反","sword","poise",9,[3,4]),ct(89,40,"反震 · 卸劲","guard","defense",6,[4]),ct(11,23,"崩决 · 裂地","burst","break",7,[5]),ct(89,23,"身形 · 乘风","roll","step",3,[7]),ct(50,40,"大结点","spell","attack",3,[6]),ct(27,12,"绝技 · 破阵重斩","sword","damage",18,[8,10]),ct(73,12,"大结点 · 流云步","guide","haste",10,[9,10]),ct(50,2,"终极绝技","burst","crit",4,[11,12]),ct(16,74,"小树杈","sword","attack",1,[1],!0),ct(31,57,"小树杈","burst","damage",6,[3],!0),ct(30,38,"小结点","sword","force",3,[5],!0),ct(69,38,"小结点","roll","step",3,[7],!0),ct(69,57,"小结点","guard","root",2,[4],!0),ct(84,74,"小树杈","pack","energy",6,[2],!0),ct(50,77,"小树杈","flame","break",3,[0],!0),ct(50,20,"极意 · 破阵","art","soul",4,[10],!0)],o4=["step","force","break","haste","soul","root","heal"],p2=[3,3,8,9,4,3,14],u2=[["旋身","穿林","借风","拂尘"],["横断","开山","碎石","破竹"],["卸势","弹招","蓄势","崩决"],["行刃","飞锋","引剑","贯日"],["凝息","望潮","叠浪","踏水"],["不动","定气","金钟","般若"],["饮魂","噬血","缚心","焚身"]];function Lr(r,e){const t=bo[e],s=o4[r];return e===10?{...t,name:"大结点 · "+ql[r],bonus:s,n:p2[r]}:e===0?{...t,name:"起手式 · "+u2[r][0]}:e===13?{...t,name:"终极绝技 · "+["惊鸿","斩岳","九天雷动","剑鸣","沧浪","金身","幽冥"][r]}:r===2||t.short?t:[1,3,5,8].includes(e)?{...t,name:u2[r][[1,3,5,8].indexOf(e)]+" · "+t.name.split(" · ")[1],bonus:s,n:W(1,Math.round(p2[r]/2))}:t}const Fl=(r,e)=>r+"-"+e,Ka=(r,e,t)=>t===0||r.skills.includes(Fl(e,t)),Al=(r,e,t)=>bo[t].parent.every(s=>Ka(r,e,s)),Qi=(r,e)=>e<4||e===4&&(r.flags.includes("under")||r.chapter>=1)||e===5&&r.seen.includes("falls")||e===6&&r.cleared.includes("watcher"),Uc=["","","","","读残卷或进入暗河","寻访瀑布潭","击败沉渊守剑人"];function R3(r){return W(0,4+(r.level-1)*2+me(r.seen.length/4)+["petal","bamboo","spring","riverSword","letterDone","salve","atlas"].filter(e=>r.flags.includes(e)).length+ +(r.chapter>=3)*2+ +(r.chapter>=4)*3-r.skills.length)}const pt=(r,e)=>{let t=0;for(const s of r.gear){const i=i4.get(s);i&&i.stat===e&&(t+=i.n)}for(const s of r.skills){const i=V3.get(s);i&&i.bonus===e&&(t+=i.n)}return t},i4=new Map(zt.map(r=>[r.name,r])),V3=new Map(G0.flatMap((r,e)=>bo.map((t,s)=>[Fl(e,s),Lr(e,s)]))),E3=r=>ee(.7,.082+(pt(r,"crit")+pt(r,"mind")*.56)*.01),B3=r=>1.5+pt(r,"damage")*.01+pt(r,"mind")*.011,Gc=r=>1+pt(r,"break")*.01+(r.school===2?.12:0)+pt(r,"force")*.017,U3=r=>r.level*4+pt(r,"root")*2+pt(r,"defense")+(r.school===5?14:0)+(r.element===4?16:0),Cr=r=>1-E(pt(r,"haste")/100,0,.39),a4=r=>[8,7,8,6,6].map((e,t)=>e+r.level*2+pt(r,D3[t]));function n4(r){r.element=E(me(r.element),0,4),r.school=E(me(r.school),0,6),r.gear=vr.map((e,t)=>Tl(r,t).name),r.skills=r.skills.filter(e=>V3.has(e)&&!e.endsWith("-0")),Qi(r,r.school)||(r.school=2)}const G3=["千川的伤害和削架提高 15%","流泉诀伤害提高 16%，回气加快","饮药多恢复 20% 气血","蓄力重击伤害提高 12%","防御提高 16 点"],fo=["凝元绛露","青瓷灵茗","白玉养神散","回元丹"],Pl=["doses","tea","balm","elixir"],Wc=r=>r[Pl[r.quick]],Hc=r=>(1+pt(r,"heal")*.01)*(r.element===2?1.2:1);function r4(r,e){return e==="burst"?r.element===0?1.15:1:e==="spell"?(1+pt(r,"soul")*.034)*(r.school===4?1.16:1)*(r.element===1?1.16:1):e==="heavy"?(r.school===1?1.18:1)*(r.element===3?1.12:1):e==="wheel"||e==="lunge"?r.school===3?1.15:1:r.school===0&&e!=="riposte"?1.12:1}const W3=r=>r.school===4?15:18,Oc=r=>[{hp:.59,mp:24,qi:0},{hp:0,mp:58,qi:0},{hp:.32,mp:0,qi:40},{hp:1,mp:120,qi:0}][r.quick],e0=2106161,v1=4805223,To=16776689,Pn=12963802;function c4(){const r=[],e=[],t=[],s=[];function i(c,l,h,d=!1){const f=r.length/3,p=d?c:c+1;for(let u=0;u<=l;u++)for(let m=0;m<p;m++){const[g,v,b,x,w=0]=h(m/c,u/l,m,u),z=new Zt(x);if(r.push(g,v,b),e.push(z.r,z.g,z.b),s.push(w),u<l&&m<c){const S=f+u*p+m,j=f+u*p+(m+1)%p;t.push(S,j,S+p,j,j+p,S+p)}}}function o(c,l=0,h=9){i(h,c.length-1,(d,f,p,u)=>{const[m,g,v,b,x,w=0]=c[u];return[l+w+v*k(U*d),g+b*T(U*d),m,x]},!0)}function a(c,l,h,d,f,p,u,m=8){i(m,5,(g,v)=>{const b=A*(v-.5);return[c+d*k(g*U)*T(b),l+f*T(g*U)*T(b),h+p*k(b),u]},!0)}o([[-.344,.01,.015,.021,e0],[-.246,.008,.075,.086,Pn],[-.12,0,.108,.124,To],[.01,0,.127,.124,To],[.191,.009,.088,.075,To],[.322,.016,.042,.034,Pn],[.43,.014,.014,.013,e0]],0,12),o([[-.913,.096,.004,.004,e0],[-.835,.102,.043,.049,e0],[-.742,.088,.028,.031,e0],[-.621,.089,.029,.03,e0],[-.491,.059,.031,.034,e0],[-.344,.014,.036,.044,e0],[-.243,.012,.047,.049,To]]),o([[-1.038,.092,.001,.002,3881272],[-.922,.101,.012,.016,14266739],[-.861,.103,.021,.022,13409890]],0,6),a(0,.115,-.836,.044,.043,.073,To),a(0,.148,-.845,.032,.015,.044,12657686);for(const c of[-1,1]){a(c*.041,.117,-.859,.009,.012,.013,e0,6),o([[.156,-.02,.024,.025,v1],[.323,-.038,.014,.013,e0],[.551,-.047,.009,.009,e0],[.597,-.044,.014,.014,v1],[.648,-.051,.009,.009,e0],[.941,-.063,.007,.008,e0],[1.031,-.068,.001,.001,v1,.022*c]],c*.034,5),i(7,12,(l,h)=>{const d=k(h*A),f=.065+.979*h,p=-.18-.072*k(h*A)+.149*h*h+l*(.312+.178*d-.148*h),u=.058+.041*d+.062*k(A*l)-.036*l-.089*h*h;return[c*f,u,p,l>.91?Pn:To,.93]});for(let l=0;l<19;l++){const h=l/18,d=W(0,(h-.56)/.44),f=.111+.88*h,p=.006+.33*d,u=.046+.022*h+.015*d,m=.272+.14*k(A*h)-.151*d*d,g=-.025+.038*T(A*h);i(3,6,(v,b)=>{const x=f+p*b+(v-.5)*u*1.58*(1-b**4),w=g+b*m-(v-.5)*p*.23,z=.059+.075*k(A*h)-.084*h*h-.049*b+.028*k(A*b)-.015*v+.009*k(4*l)*b;return[x*c,z,w,b<.25?Pn:l%3?e0:3158852,1+.34*b]})}for(let l=0;l<4;l++)i(2,4,(h,d)=>[(.016+l*.024+.051*d+(h-.5)*.054*(1-d**4))*c,.075-.042*d+.024*k(A*d),.15+d*(.335-.033*l),d<.34?To:e0])}const n=new Kt;return n.setAttribute("position",new a0(r,3)),n.setAttribute("color",new a0(e,3)),n.setAttribute("plume",new a0(s,1)),n.setIndex(t),n.computeVertexNormals(),n}const l4=`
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
`,h4=At+`
varying vec3 at,tone,axis;
void main(){
  vec3 n=normalize(axis)*(gl_FrontFacing?1.:-1.);
  float t=dot(n,uLight);
  float key=.53*max(t,0.)+.128*max(-t,0.);
  float rim=pow(1.-sat(abs(dot(n,normalize(cameraPosition-at)))),3.);
  vec3 pigment=tone*(uAmbient*(.77+.27*n.y)+uDirect*(key+.07+.21*rim)*sunVisibility(at));
  gl_FragColor=vec4(haze(pigment,at),1.);
}
`;function na(r,e,t,s){const i=new Ft(s.map(([a,n,c])=>y(a,n,c)),!0,"centripetal");i.arcLengthDivisions=480;const o=i.getLength();return{count:r,start:t,road:i,range:o,speed:e}}const m2=[na(5,10.43,-13,[[-2,26,-23],[20,31,-11],[39,36,-2],[47,41,14],[38,44,38],[23,40,60],[-8,35,65],[-49,30,48],[-65,25,9],[-54,25,-15],[-32,28,-30]]),na(4,8.34,43,[[-64,29,58],[-85,30,52],[-93,29,26],[-71,25,8],[-39,23,21],[-21,30,55],[-38,39,77]]),na(7,13.38,19,[[-19,73,-28],[-4,64,-83],[59,84,-102],[112,96,-44],[86,82,26],[22,79,91],[-64,89,66],[-117,108,-9],[-83,113,-97],[-34,111,-79]]),na(3,10.1,87,[[67,78,-115],[100,55,-123],[126,50,-100],[132,64,-65],[92,61,-47],[57,51,-51],[49,56,-70],[56,76,-97]]),na(9,12.38,17,[[-58,136,-124],[69,158,-163],[192,151,-58],[105,126,89],[-52,132,122],[-156,144,26],[-133,159,-95]])];function d4(r,e){const t=m2.reduce((g,v)=>g+v.count,0),s=c4(),i={value:0},o=new bs(new Float32Array(t*3),3).setUsage(c0);s.setAttribute("stroke",o);const a=new Te({name:"丹顶鹤",uniforms:{...r.uniforms,stamp:i},vertexColors:!0,vertexShader:l4,fragmentShader:h4,side:nt}),n=new xo(s,a,t);n.name="群鹤 · 沿溪",n.instanceMatrix.setUsage(c0),n.frustumCulled=!1,n.count=0,e.add(n);const c=new n3,l=y(),h=y(),d=y(),f=y(),p=y(),u=g=>Math.atan2(-g.x,-g.z);function m(g,v){let b=0,x=1/0;i.value=g;for(const[w,{count:z,start:S,road:j,range:q,speed:F}]of m2.entries()){const P=S+g*F;for(let L=0;L<z;L++){const D=L+w*11,R=Math.ceil(L/2),B=(L%2?1:-1)*R*(2.91+.52*T(D*13))+.44*k(g*.56+D),O=R*(3.18+.96*k(1.25*D))+.43*k(g*.53+D),Q=m0((P-O)/q);if(j.getPointAt(Q,f),f.distanceToSquared(r.cam.position)>(r.quality===0?135:256)**2)continue;j.getTangentAt(Q,l),j.getTangentAt(m0(Q-.008),h),j.getTangentAt(m0(Q+.008),d);const $=u(l),_=E(Ue(u(d)-u(h))*F*F/(q*.016*10),-.58,.58),C=g*(8.88+.62*T(D*3.1))+D*2.16,G=.054+.936*M(-.64,.19,k(g*.87+D*.94)+.95*l.y);f.x+=T($)*B,f.z-=k($)*B,f.y+=.73*k(g*.53+D*.93)+.053*G*T(C)+.12*B*_;const I=f.distanceTo(v);I<x&&(x=I,p.copy(f));const Y=M(8.6,1.46,I);f.y+=3.6*Y,f.x+=Y*2.6*(L%2?1:-1),c.position.copy(f),c.rotation.set(Math.asin(l.y)+.034*T(g*.5+D*.93)+Y*.26,$+.035*k(g*.94+D*.91),_+.038*k(g*.71+D),"YXZ"),c.scale.setScalar(.858+.068*T(D*5.7)),c.updateMatrix(),n.setMatrixAt(b,c.matrix),o.setXYZ(b,C,W(G,Y),D),b++}}return n.count=b,b&&(n.instanceMatrix.needsUpdate=!0,o.needsUpdate=!0),x}return{update:m,closest:p}}function f4(r,e){const t=y(0,1,0);let s=oe(72729);function i(a,n,c){return!(mt(a,n,c*.39)||Le(a,n)>.16||C0(gs,a,n)>.24||Le(a+c,n)+Le(a-c,n)+Le(a,n+c)+Le(a,n-c)>.43)}function o(a,n,c,l,h){const d=be(a,n),f=c*.5;if(d<it(a,n)-.61||!i(a,n,f)||O0(a,n)>2.3||e.blocked(a,n,d+.14,f*.41))return;const p=c*h,u=c*(.54+.37*s()),m=p*(.27+s()*.23),g=_a(a,n).lerp(t,.83).normalize(),b=new Ae().setFromUnitVectors(t,g).multiply(N(.18*s()-.09,l,.22*s()-.11)),x=s()<.62,w=c<1.72?x?"moss":"bank":s()<.43?"gneiss":"ledge",z=x?14739887:15591135;if(r.add(w,y(a,d+m-p*.5,n),b,[c,p,u],Z(z,1.23+s()*.57),me(20*s()),!0),m>.43&&e.disk(a,n,ee(c,u)*.364,d-p*.74,p*1.19,m>1),!(c<1.02))for(let S=0;S<7;S++){const j=U*s(),q=f*(.54+.56*s()),F=a+T(j)*q,P=n+k(j)*q,L=be(F,P);if(L<it(F,P)||!i(F,P,.13)||O0(F,P)>1.69)continue;const D=s()<.67;r.add(D?"fern":"flower",y(F,L-.078,P),N(.14*k(j),s()*U,.13*T(j)),.69+s()*.9,Z(D?14216615:16378348,.81+.42*s()),S)}}for(const[a,n,c,l,h]of[[-43.23,27.48,2.24,7,.33],[-38.74,27.76,1.91,5,-.37],[-32.45,32.65,1.41,7,-.52],[-34.86,28.82,.96,3,-.19],[-36.74,28.44,1.52,4,-.29],[-29.32,28.16,.92,5,.21],[-43.17,-7.66,1.74,6,-.17],[-36.76,-12.52,1.34,9,-1.62],[-41.06,-10.46,1.03,4,.03],[-39.43,-5.46,1.88,6,.37],[-39.78,-18.81,2.02,10,.42],[-50.75,-12.87,2.47,11,-1.17],[-34.32,-15.7,1.29,9,1.47],[-53.43,-16.61,3.17,7,.29],[49.12,12.46,2.39,14,1.42],[47.34,15.85,2.07,11,-.76],[33.77,12.78,1.7,6,-.75],[35.64,15.31,1.45,5,2.3],[39.3,14.32,1.51,6,.64],[37.69,10.34,1.18,8,-.79],[45.7,49.66,1.56,9,-.45],[42.06,52.91,1.33,7,1.25],[46.98,53.13,1.13,6,1.89],[3.88,-80.45,1.37,5,.26],[9.43,-84.91,1.68,7,-1.21],[.11,-80.25,2.74,9,.31],[6.36,-74.45,1.74,10,.82],[-3.1,-74.1,1.7,4,.19],[-3.93,-78.83,3.7,11,.18],[-12.61,73.91,1.62,9,-.19],[-19.26,74.93,2.32,7,-.12],[-17.64,75.45,.86,4,.47],[74.43,-120.5,1.72,6,1.18],[78.94,-119.56,1.18,4,1.09],[80.11,-121.21,2.17,5,.28],[-91.02,-66.19,2.1,6,.32],[-88.12,-73.48,2.18,7,1.11],[-84.52,-69.74,1.71,5,.42],[-83.83,50.51,2.42,7,.29],[-88.39,45.91,2.74,6,.33],[-78.11,54.22,1.63,9,.35],[-80.62,43.14,1.32,4,.9],[-59.53,28.11,1.46,6,.12],[-70.62,47.3,1.66,7,-.29]]){s=oe(me(a*7941+n*1757));for(let d=0;d<l;d++){const f=d?c*(.32+1.06*s()):0,p=s()*U,u=c*(d?.14+.6*s():1);o(a+f*T(p),n+f*k(p),u,h+s()*.47-.17,.41+.41*s())}}for(let a=0;a<74;a++){s=oe(71649+a*117);const c=a%2===0?7.42+s()*24.7:-9.21-s()*22.81,l=44+.48*s()+(1-W(0,c)*.027)*s()*6.42,h=be(c,l);if(!i(c,l,2.42)||h<1.2)continue;const d=1.55+s()**1.4*6.87,f=.51+1.12*s(),p=ee(19,h+13)*(.42+.57*s()),u=a%3?"granite":"gneiss",m=-.34+s()*.76;r.add(u,y(c,h-p+f,l),N((s()-.5)*.26,m,(s()-.5)*.41),[d,p,2.85+d*.55],Z(15719618,1.18+s()*.66),a);for(let g=0;g<3;g++)r.add("fern",y(c+(s()-.5)*d*.31,h+.05,l+s()),s()*U,1.16+s()*.92,Z(11849859,.86+s()*.56),g)}for(const a of ea){const n=Ns(a,.883);for(let c=1;c<n.length;c++){const l=n[c],h=n[c-1];if(ae(l.x,l.z)<16||(s=oe(me(17913+l.x*157.26+l.z*614.51)),s()>.482||mt(l.x,l.z,.31)))continue;const d=Math.atan2(l.z-h.z,l.x-h.x)+A*.5,f=(s()>.51?-1:1)*a.width*V(.68,1.23,s()),p=1+me(5*s()),u=d+s()*1.24;for(let m=0;m<p;m++){const g=l.x+f*T(d)+(s()-.5)*.71,v=l.z+f*k(d)+(s()-.5)*.71,b=be(g,v),x=Le(g,v);if(b<it(g,v)||C0(gs,g,v)>.2||O0(g,v)>1.12)continue;const w=.054+s()**1.7*(x>.55?.142:.48),z=w*(.37+s()*.32),S=_a(g,v),j=new Ae().setFromUnitVectors(t,S);j.multiply(N(s()*.22,u+s()*.62,s()*.13));const q=s()>.43?15721679:13618613;r.add(m%4?"bank":"moss",y(g,b-.153*z,v),j,[w,z,w*(.42+.64*s())],Z(q,.88+.57*s()),c+m,!0)}}}}function p4(r,e){const t=oe(5681);function s(l,h,d,f){const p=Ni(f);return(u,m,g,v,b=1,x=0,w=16777215,z=1,S=0)=>{const j=y(m,g,v).applyQuaternion(p).add(y(l,h,d)),q=p.clone().multiply(Ni(x));if(r.add(u,j,q,b,Z(w,z),S),["barrel","ladder","stump"].includes(u)&&g<.42){const F=Array.isArray(b)?b[1]:b*(u==="barrel"?.89:u==="ladder"?1.27:.55);e.disk(j.x,j.z,u==="stump"?.32:.285,j.y-.14,F+.12,!1)}}}const i=s(0,12,0,0);i("bucket",1.64,.028,.79,1.21,2.59,12105644),i("basket",-.89,.028,-1.64,1.23,.23),i("basket",7.48,.617,4.03,1.24,.56),i("pot",6.84,.607,5.37,.54,1.32,12964576,1.22),i("stool",7.76,.004,5.25,.91,-1.16,13220243,1.13),i("broom",6.82,.022,3.4,1.15,N(-.59,.42,.03));const o=s(-4.23,12,9.19,-.29);o("basket",.04,.613,.294,1.89,0,15650448,1.27),o("basket",-.07,.873,.291,1.57,.34,15458221,1.28),o("pot",-.67,.03,-.74,1.15,.39,8411208);const a=vo[0],n=s(a.x,a.y,a.z,a.rot);n("stump",2.47,-.051,4.02,[1.04,.779,1.08],.88,14399644,1.35),n("stump",-4.28,-.029,4.04,[1.31,.624,1.16],.3,15259825),n("axe",-4.67,.779,4.08,1.26,N(.09,1.27,-1.99),11843006),n("stool",-1.3,.14,2.42,1.14,-.61,16767656),n("hammer",-1.42,1.184,1.14,1.63,N(-.22,.25,A*.5),14209215,1.27),n("hammer",1.94,.135,4.21,1.43,N(0,.25,-.31)),n("basket",-4.18,1.141,1.23,1.41,.21),n("bucket",1.21,.14,2.41,1.26,.52,12565169),n("barrel",4.71,.14,2.08,.95,1.65,12034443),n("barrel",-4.17,.14,-1.7,1.21,-1.1,11575954,1.11,1),n("ladder",-2.69,.14,-1.69,1.35,1.42),n("broom",-1.94,.14,2.88,1.12,N(-.08,.24,-.18));for(let l=0;l<34;l++){const h=-4.14+t()*1.75-.566,d=3.61+t()*1.15;n("splinter",h,.018,d,.37+t()*.57,t()*U,14729367,1.32,l)}for(let l=1;l<vo.length;l++){const h=vo[l],d=s(h.x,h.y,h.z,h.rot),f=h.d*.5,p=h.w*.5,u=l%2===0?1:-1;l%3!==1&&d("barrel",(p-.71)*u,.052,f+.96,.77+t()*.32,t()*U,11707016,1.09,l),l>1&&(l%4===1||l===3)&&d("ladder",(p-.5)*u,.032,f+1.29,.99+t()*.21,-.23,11970186,1.38),d(l%3===2?"stool":"basket",(p-.72)*-u,.074,f+1.19,1.13+t()*.24,1.07*t(),15258811),l%2===0&&d("bucket",(p-1.29)*u,.091,f+1.26,1.14,U*t(),13812654),d("broom",1.03*u,.065,f+1,.87+t()*.14,N(-.42,.27,-.26*u),13548196),l%3===0&&d("pot",1.74*-u,.092,f+1.34,1.02,3.8*t(),12238761)}const c=s(Oi.x,12,Oi.z,0);for(let l=0;l<12;l++){const h=l*.541+t()*.14;c("root",T(h)*1.17,-.047,k(h)*1.17,[1.62+t()*.88,.22+t()*.13,.69+t()*.42],N(.09,-h,.115*(t()-.51)),14206902,1.28,l)}for(const[l,h]of[[1.24,-1.21],[.76,1.43],[-1.57,.72],[-1.27,-1.04],[-1.69,.16],[.19,-1.59],[4.89,2.37],[5.28,3.3],[6.24,1.21],[7.12,2.61]]){const d=l>3;for(let f=0;f<(d?6:3);f++)i(f===1?"flower":"fern",l+t()*.42-.22,.018,h+t()*.39-.21,(d?.96:.36)+t()*.51,t()*U,14218145,1.18,f)}}function u4(r){const e=oe(7441),t=y(0,1,0);function s(i,o,a,n,c){const l=be(i,o),h=O0(i,o);if(l<it(i,o)-.042||h>.9||C0(gs,i,o)>.23||Le(i,o)>.41||mt(i,o,.47))return;const d=_a(i,o).lerp(t,n==="root"?.11:.75).normalize(),f=new Ae().setFromUnitVectors(t,d).multiply(Ni(e()*U)),p=.81+e()*.73,u=n==="fern"?14808493:n==="flower"?16378865:15458001;r.add(n,y(i,l-(n==="root"?.032:.026)*a,o),f,a,Z(u,p),c)}for(const i of ea){const o=Ns(i,1.56);for(let a=1;a<o.length;a++){const n=o[a],c=o[a-1];if(ae(n.x,n.z)<19)continue;const h=Math.atan2(n.z-c.z,n.x-c.x);for(const d of[-1,1]){if(e()<.32)continue;const f=h+A*.5*d,p=C0(Ya,n.x,n.z)>.27||i.name==="bamboo"||i.name==="brook",u=p||e()>.51?"fern":"flower";for(let m=0;m<(u==="fern"?2:3);m++){const g=i.width*(.96+e()*.41),v=n.x+T(f)*g+e()-.5,b=n.z+k(f)*g+e()-.5;s(v,b,(u==="fern"?.71:.85)+e()*(p?1.05:.79),u,me(30*e()))}e()<.19&&s(n.x+T(f)*(i.width+.29),n.z+k(f)*(i.width+.29),.56+e()*.69,"root",a)}}}for(let i=0;i<9300;i++){const o=e()*260-130,a=e()*229-134;if(ae(o,a)<23||Pe(.11*o,.13*a)<-.14)continue;const n=C0(Ya,o,a)>.16,c=n||e()>.43?"fern":e()>.28?"flower":"splinter";s(o,a,.78+e()*(n?1.27:.81),c,i)}for(const[i,o,a]of[[-51,-23,.93],[-47.8,-19.2,.94],[37,11.6,.93],[35,15,1.13],[39.38,13,1.03],[-76,-91,1.08],[74,-129,1.26],[74,-117,.86],[-3.3,73,1.1],[-38.9,28,1.3],[51.8,34,1.2]])for(let n=0;n<22;n++){const c=e()*U,l=e()*2.25;s(i+T(c)*l,o+k(c)*l,a*(.84+e()*.61),n%5?"fern":"flower",n)}}const _s=r=>me(r/8);class m4{bins=new Map;ray=new Zl;local=new Zl;target=y();a=y();b=y();c=y();hit=y();tick=0;add(e,t){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox.clone().applyMatrix4(t),i=t.clone().invert(),o={mesh:e,local:i,world:t,bounds:s,stamp:0};for(let a=_s(s.min.x);a<=_s(s.max.x);a++)for(let n=_s(s.min.z);n<=_s(s.max.z);n++){const c=a*1024+n;this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(o)}}distance(e,t,s){if(!this.bins.size)return s;const i=this.ray.set(e,t),{a:o,b:a,c:n,local:c,hit:l}=this,h=i.at(s+.21,this.target),d=_s(ee(e.x,h.x)),f=_s(W(e.x,h.x)),p=_s(ee(e.z,h.z)),u=_s(W(e.z,h.z)),m=++this.tick;for(let g=d;g<=f;g++)for(let v=p;v<=u;v++){const b=this.bins.get(g*1024+v);if(b)for(const x of b){if(x.stamp===m)continue;x.stamp=m;const{mesh:w,bounds:z}=x;if(ee(e.y,h.y)>z.max.y||W(e.y,h.y)<z.min.y||!i.intersectsBox(z))continue;c.copy(i).applyMatrix4(x.local);const S=w.index,j=w.attributes.position,q=S?.count??j.count;for(let F=0;F<q;F+=3){if(o.fromBufferAttribute(j,S?S.getX(F):F),a.fromBufferAttribute(j,S?S.getX(F+1):F+1),n.fromBufferAttribute(j,S?S.getX(F+2):F+2),!c.intersectTriangle(o,a,n,!1,l))continue;const P=l.applyMatrix4(x.world).distanceTo(e);if(!(P<.025||P>s+.18)&&(s=W(.17,P-.172),s<=.17))return .17}}}return s}}const ds=9,b1=(r,e)=>Math.floor(r/ds)*1024+Math.floor(e/ds);class Ll{sight=new m4;floor=z3;terrain=be;water=it;limit=(e,t)=>H(e)<=152&&t<=110&&t>=-179;support=(e,t)=>W(this.floor(e,t),this.water(e,t)-1.14);treads=new Map;tread(e,t,s,i,o,a){const n={x:e,z:t,y:s,hw:i*.5,hd:o*.5,c:T(a),s:k(a)},c=ae(i,o)*.5;for(let l=Math.floor((e-c)/ds);l<=Math.floor((e+c)/ds);l++)for(let h=Math.floor((t-c)/ds);h<=Math.floor((t+c)/ds);h++){const d=l*1024+h;this.treads.has(d)||this.treads.set(d,[]),this.treads.get(d).push(n)}}finish;sole=(e,t)=>{const s=this.finish?.(e,t)??this.support(e,t);let i=s;const o=this.treads.get(b1(e,t));if(o)for(const a of o){if(a.y<=i||a.y>s+.32)continue;const n=e-a.x,c=t-a.z;H(n*a.c-c*a.s)<=a.hw&&H(n*a.s+c*a.c)<=a.hd&&(i=a.y)}return i};cells=new Map;add(e){const t=ae(e.hw,e.hd)+1.2;for(let s=Math.floor((e.x-t)/ds);s<=Math.floor((e.x+t)/ds);s++)for(let i=Math.floor((e.z-t)/ds);i<=Math.floor((e.z+t)/ds);i++){const o=s*1024+i;this.cells.has(o)||this.cells.set(o,[]),this.cells.get(o).push(e)}}box(e,t,s,i,o,a,n=0,c=!0){this.add({x:e,z:t,y0:s,y1:s+a,hw:i*.5,hd:o*.5,c:T(n),s:k(n),round:!1,camera:c})}disk(e,t,s,i,o,a=!0){this.add({x:e,z:t,y0:i,y1:i+o,hw:s,hd:s,c:1,s:0,round:!0,camera:a})}wall(e,t,s,i,o=!1){this.box((e.x+t.x)*.5,(e.z+t.z)*.5,ee(e.y,t.y)-.15,e.distanceTo(t)+.04,s,i+H(e.y-t.y)+.15,Math.atan2(e.z-t.z,t.x-e.x),o)}hit(e,t,s,i){const o=e-i.x,a=t-i.z;if(i.round){const p=o*o+a*a,u=i.hw+s;if(p>=u*u)return null;const m=tt(p);return{x:m>0?o/m:1,z:m>0?a/m:0,len:u-m}}const n=o*i.c-a*i.s,c=o*i.s+a*i.c;if(H(n)>i.hw+s||H(c)>i.hd+s)return null;const l=n-E(n,-i.hw,i.hw),h=c-E(c,-i.hd,i.hd),d=tt(l*l+h*h);if(d>s)return null;if(d>1e-5)return{x:(l*i.c+h*i.s)/d,z:(h*i.c-l*i.s)/d,len:s-d};if(i.hw-H(n)<i.hd-H(c)){const p=n<0?-1:1;return{x:i.c*p,z:-i.s*p,len:s+i.hw-H(n)}}const f=c<0?-1:1;return{x:i.s*f,z:i.c*f,len:s+i.hd-H(c)}}blocked(e,t,s,i=.37,o=1.6,a=!1){const n=this.cells.get(b1(e,t));if(n){for(const c of n)if(!(a&&!c.camera||s>=c.y1||s+o<=c.y0)&&this.hit(e,t,i,c))return!0}return!1}push(e,t=.37,s=1.65){for(let i=0;i<3;i++){const o=this.cells.get(b1(e.x,e.z));if(!o)break;let a=0;for(const n of o){if(e.y+.16>=n.y1||e.y+s<=n.y0)continue;const c=this.hit(e.x,e.z,t,n);c&&(e.x+=c.x*(c.len+.001),e.z+=c.z*(c.len+.001),a++)}if(!a)break}}move(e,t,s,i=.355,o=!1){const a=W(1,Math.ceil(ae(t,s)/.134)),n=t/a,c=s/a,l=y();for(let h=0;h<a;h++){l.copy(e);let d=!1;for(let f=0;f<3;f++){if(f===1&&H(n)<1e-6||f===2&&H(c)<1e-6)continue;e.copy(l),f!==2&&(e.x+=n),f!==1&&(e.z+=c),this.push(e,i);const p=this.support(e.x,e.z),u=p-l.y;if(!this.limit(e.x,e.z)||u>.33||!o&&u<-.73)continue;const m=e.x-l.x,g=e.z-l.z,v=ae(m,g);if(!(v<1e-6||v>W(.34,.27+H(n)+H(c)))){if(u>v*.68&&!mt(e.x,e.z,.36)){const b=this.support(e.x+.29,e.z)-this.support(e.x-.29,e.z),x=this.support(e.x,e.z+.29)-this.support(e.x,e.z-.29),w=(b*m+x*g)/(.58*v);if(w>1.11&&Le(e.x,e.z)<.71||w>1.67||u>v*2.36+.037)continue}if(!(!o&&u<-.025&&u<-.89*v&&this.support(e.x+.36*m/v,e.z+.36*g/v)<p-.724)){(!o||u>0)&&(e.y=p),d=!0;break}}}d||e.copy(l)}}cameraDistance(e,t,s){for(let i=.12;i<s;i+=.118){const o=e.x+t.x*i,a=e.z+t.z*i,n=e.y+t.y*i;if(W(this.terrain(o,a)+.18,this.water(o,a)+.117)>n||this.blocked(o,a,n-.12,.15,.27,!0)){s=W(.17,i-.16);break}}return this.sight.distance(e,t,s)}}const g4=[[-35.23,25.91,1.08,.59],[-32.31,23.86,.64,.27],[-28.47,26.5,.75,.41],[-29.6,23.68,.36,.08],[-30.84,26.25,.4,.04],[-33.16,26.89,.34,.04],[-20.31,29.26,1.27,.86],[-16.54,32.84,.69,.19],[-10.47,35.61,.74,.36],[-42.58,-12.26,.74,.45],[-39.59,-15.81,.92,.38],[-41.12,-13.48,.42,.11],[-41.96,-17.84,.34,.09],[-44.64,-16.39,.63,.18],[-47.44,-21.29,.38,.11],[-49.39,-26.71,.83,.27],[-54.73,-34.44,.73,.24],[-62.32,-38.83,1.03,.67],[-38.18,-1.96,.52,.19],[-39.19,2.73,.62,.29],[-34.36,8.46,.84,.48],[-2.71,41.4,.95,.29],[3.89,40.85,.44,.18],[8.87,36.08,.65,.32],[18.46,32.28,.51,.14],[33.44,19.63,.81,.59],[37.58,19.09,.62,.23],[39.27,15.56,.42,.16],[42.46,14.07,.62,.41],[43.82,11.54,.45,.04],[42.87,.26,.41,.08],[46.26,-1.24,.48,.14],[46.35,-5.42,.46,.18],[44.89,-9.28,.81,.39],[48.85,-16.52,.65,.36],[59.56,-25.08,.64,.27],[76.13,-45.98,.84,.64],[100.13,-84.12,.61,.25],[-65.7,-91.34,1.56,.94],[-62.53,-76.63,1.42,.58],[-57.33,-69.94,.8,.48],[-54.63,-59.41,.76,.26]];function H3(r){const e=oe(19392);for(const[t,s,i,o]of g4){const a=5+Math.floor(e()*6);for(let n=0;n<a;n++){const c=n===0?i:i*(.13+e()**1.6*.48),l=U*e(),h=n===0?0:i*(.81+e()*1.5),d=t+T(l)*h,f=s+k(l)*h,p=it(d,f),u=n===0?o:c*V(-.36,.47,e());p<be(d,f)+.13||Le(d,f)>.04||mt(d,f,.51)||r(d,f,p,c,u)}}}function v4(){const r=Lc.slice(),e=Cc.slice(),t=new Float32Array(lt.length);function s(i,o,a,n,c){const l=Math.round((i-Us)/_t),h=Math.round((o-Gs)/_t),d=Math.ceil((1.35+3.81*n)/_t),f=h*et+l,p=Lc[f],u=Cc[f];for(let m=h-d;m<=h+d;m++)for(let g=l-d;g<=l+d;g++){const v=m*et+g,b=Us+g*_t-i,x=Gs+m*_t-o,w=p*b+u*x,j=(b*u-x*p+Pe(i*.86+w*.47,o)*.17)/(.24+n*.85+W(0,w)*.22),q=w/(w<0?.32+n*1.31:.82+3.71*n),P=(1-M(.06,1.47,ae(q,j)))*E(.74+c*.87)*M(.08,.52,n);t[v]=W(t[v],P);const L=j*P*(1.91-2.78*M(-.11,.35,q));r[v]+=u*L+p*P*.28,e[v]+=p*-L+u*P*.28}}return H3(s),i=>{const o=r[i],a=e[i],n=E(ae(o,a),.31,1.59);return[o/n,a/n,t[i],n]}}function b4(r,e){const t=r.terrain(),s=64,i=[];function o(c){const l=[],h=(d,f)=>f*(s+1)+d;for(let d=0;d<s;d+=c)for(let f=0;f<s;f+=c){const p=f===0||d===0||f+c===s||d+c===s,u=h(f,d),m=h(f,d+c),g=h(f+c,d+c),v=h(f+c,d);if(!p){l.push(u,m,v,m,g,v);continue}const b=h(f+c/2,d+c/2),x=(w,z,S)=>{const j=S?c:1;for(let q=0;q<j;q++)l.push(w+(z-w)*q/j,w+(z-w)*(q+1)/j,b)};x(u,m,f===0),x(m,g,d+c===s),x(g,v,f+c===s),x(v,u,d===0)}return new wl(l,1)}const a=o(2),n=o(4);for(let c=0;c<et-1;c+=s)for(let l=0;l<et-1;l+=s){const h=new Kt,d=[],f=[],p=[],u=[],m=[];for(let g=0;g<=s;g++)for(let v=0;v<=s;v++){const b=(g+c)*et+v+l,x=Us+(v+l)*_t,w=Gs+(g+c)*_t,z=$t[b];d.push(x,z,w);const S=_a(x,w);p.push(S.x,S.y,S.z);let j=0;for(const L of[2,6,14,30])b<et*L||b>=$t.length-et*L||(j+=E((($t[b-L]+$t[b+L]+$t[b-et*L]+$t[b+et*L])*.25-z)/(L*.55)));let q=W(.31,1-j*.32);const F=1+Dt(.08*x,.08*w)*.27;q*=F,f.push(q,q,q);const P=M(16,48,x)*M(58,2,w)*M(-80,-12,w);if(u.push(ho[b],Fi[b],Ya[b],E(gs[b]+P*.92)),v&&g&&ae(x-.25,w-.25)>1.22){const L=v+(s+1)*g,D=L-s-2;m.push(D,L-1,D+1,D+1,L-1,L)}}h.setAttribute("position",gt(d,3)),h.setAttribute("normal",gt(p,3)),h.setAttribute("color",gt(f,3)),h.setAttribute("mask",gt(u,4)),h.setIndex(m),Qs(h,t,e).name="Land · "+c+","+l,h.computeBoundingSphere(),m.length===s*s*6&&i.push({at:h.boundingSphere.center,geo:h,full:h.index})}return(c,l=!1)=>{const h=l?1/0:[37,54,72,103][r.quality];for(const d of i){const f=d.at.distanceTo(c),p=f<h?d.full:f<h*1.87?a:n;d.geo.index!==p&&d.geo.setIndex(p)}}}const y4=r=>Array.from({length:r},(e,t)=>t);function x4(r,e){const t=oe(r),i=new Uf(1,e).getAttribute("position"),o=new wo,a=1.3+t()*.82,n=t()*100,c=t()*.35-.18;for(let f=0;f<i.count;f++){const p=i.getX(f),u=i.getY(f),m=i.getZ(f),g=Dt((p*2.2+u)*a+n,m*3.31-.61*u),v=1/tt(W(.11,1-(.35+.12*w4(r))*(1-W(H(p),H(u),H(m))))),b=(.97+g*.21)*v,x=p*b+c*u,w=u*b+.055*Pe(p*6,m*6),z=m*b,S=.63+.41*M(-.64,.05,w)+g*.19;o.vertex(x,w,z,p,u,16777215,S),o.idx.push(f)}const l=o.geometry(),h=l.getAttribute("normal"),d=l.getAttribute("position");for(let f=0;f<d.count;f++){const p=y(d.getX(f),d.getY(f),d.getZ(f)).normalize(),u=y(h.getX(f),h.getY(f),h.getZ(f)).lerp(p,.57).normalize();h.setXYZ(f,u.x,u.y,u.z)}return l}const w4=r=>Pe(r*1.734,r*.735)*.5+.5;function k4(r,e,t,s){let i=oe(1542424557),o=oe(72635);const a=(v,b)=>V(v,b,i()),n={tips:[],ledges:[],outcrops:[]},c=oe(810),l=new M3(92),h=v=>new Zt(1.01,1.055,1.185).multiplyScalar(v),d=(v,b,x,w,z,S,j,q,F,P=0)=>{s.add(v,y(b,x,w),N((o()-.5)*.17,z,P),[S,j,q],h(F))},f=(v,b,x,w,z,S,j,q=!1)=>{const L=a(-.4,.4)*z,D=a(-.36,.36)*S,R=i()*U,B=Z(i()>.4?16774631:14739962,a(.74,1.18)),O=i(),Q=y4(25).map(()=>a(.82,1.2)),$=l.get(v,b).shape(i()>.42?"cliff":"crag"),_=$.start,C=a(.43,.79),G=a(2,15),I=O*.5-.25,Y=G*3.92,J=E(.48+.58*Pe(Y,.18),.12,.94),K=M(.12,.41,O)*M(.14,.54,J),X=be(v,b),ie=w+ee(1.91,z*.22);for(let se=0;se<=35;se++){const te=se/35,re=k(te*17+R)*.037+Pe(G,te*6.6)*.071,ce=M(.69,.83,T((te+R)*31.5))*.056,ue=V(1.16,C,M(.03,.96,te))+re+.013*k(te*47)+ce;for(let he=0;he<=25;he++){const ge=R+he*U/25,xe=k(ge),ye=T(ge),fe=Dt(xe*3.7+G+te*.86,ye*3.7-te*1.35),pe=k(5*ge+2.4*I*te)-.51*T(ge*3+3.1*fe),Ve=E(.89+.111*Pe(xe*1.7+G,ye*1.4-O)+I*xe*.25,.66,.97),De=M(Ve,1.024,te),Me=V(.984,J,De),ke=1/tt(1-.58*(1-W(xe*xe,ye*ye))),je=ue*Q[he%25]*ke+.21*fe+.091*pe,Ge=se===35?0:W(.037,je*Me),we=(.025*fe+.008*Pe(te*7.2,he%25))*(w-x),ze=E(fe*.19+.46+xe*I+.22*k(ge-O*6.18)),Ye=se===35?0:V(we,(ze-.74)*ee(5,z*.61),M(.86,1,te)),St=V(x,ie,te)+Ye,xs=M(.08,.82,te)*M(1.011,.8,te),We=v+xe*Ge*z+L*te+xs*z*.122*k(te*6+R),$s=b+ye*Ge*S+D*te+xs*S*.21*T(te*6+R),zo=(.66+.37*M(.05,.57,te))*(.874+.32*fe+.12*pe);if($.vertex(We,St,$s,he/25,te,B,zo),he>0&&se>0){const Mt=_+se*26+he,x0=Mt-25-2;$.quad(x0,x0+1,Mt,Mt-1)}if(he<25&&St>X+7&&z>2.48&&Ge>.095&&se>35*.41&&se<35&&(se===34&&K>.3&&c()<.17||se<34&&c()<.026)){const Mt=(.73+c()**1.8*2.2)*E(z*.24,.54,1.42);n.ledges.push([We-xe*Mt*.031,St-Mt*.08,$s-ye*Mt*.031,Mt])}}}if(i()>.16||q){const se=E(z*a(.4,.78),2.6,8);K>.12&&n.tips.push([v+L,ie-.21,b+D,se*(.44+.71*K)])}if(z>2.4&&w>x+17){const se=be(v,b),te=w-se,re=Math.atan2(-v,-b-14)+(o()-.5)*.55,ce=z>5.7?4:2;if(te>8)for(let ue=0;ue<ce;ue++){const he=.09+.76*(ue+o()*.72)/ce,ge=(te*he+se-x)/(w-x),xe=re+(ue%2?.49:-.53)+(o()-.5)*.47,ye=V(1.09,C*.88,ge),fe=ye*(.36+o()*.26),pe=v+L*ge+z*fe*k(xe),Ve=b+D*ge+S*fe*T(xe),De=z*ye*(1.27+o()*.49),Me=ee(De*1.81,te*(.26+.28*o())),ke=se+he*te-.29*Me;if((pe+56)**2+(Ve+53)**2<70||Le(pe,Ve)>.028||mt(pe,Ve,W(1,De*.35)))continue;const je=o()>.54?"ledge":o()>.46?"granite":"gneiss";d(je,pe,ke,Ve,xe,De,Me,S*ye,1.18+o()*.44,(o()-.5)*.23)}}q&&t.disk(v,b,ee(z,S)*.79,x,w-x,!0)},p=[[-75,-61,74,12,12],[-69,-54,53,6,6],[-40,-68,54,7,6],[-34,-77,69,9,8],[-62,-114,59,7,6],[-88,-123,67,8,9],[-63,-160,100,14,14],[-48,-150,98,14,13],[-27,-162,76,19,18],[-132,-109,97,19,17],[-146,-92,123,20,18],[-132,-48,86,14,16],[-147,12,88,14,18],[-146,54,79,11,10],[-114,92,70,13,16],[10,-167,89,15,13],[29,-113,64,9,9],[45,-109,70,7,9],[57,-101,67,8,8],[49,-161,116,14,11],[78,-168,97,13,16],[95,-150,78,9,12],[144,-193,113,23,17],[160,-82,92,13,15],[115,-91,58,7,9],[136,-19,76,13,15],[104,29,55,11,12],[112,67,75,11,11],[76,106,87,15,16],[12,125,72,12,13],[-56,122,81,14,13],[-147,78,78,10,9],[-86,-16,37,6,7],[28,-41,32,6,5]];for(const[v,b,x,w,z]of p){const S=5+me(i()*4);for(let j=0;j<S;j++){const q=i()*U,F=j===0?0:a(.45,1.18),P=v+w*k(q)*F,L=b+z*T(q)*F,D=j===0?.76:a(.21,.59);Le(P,L)>.1||mt(P,L,w*D+2)||[0,1,2,3,4,5,6,7].some(R=>Le(P+T(R*A/4)*w*D,L+k(R*A/4)*z*D)>.17)||f(P,L,be(P,L)-21,j?V(x,be(P,L),a(.16,.47)):x,w*D,z*D,!0,!0)}}l.finish(r,e,"Granite needles");function u(v,b,x,w,z,S,j=0,q=!0){const F=me(i()*4),P=Z([13949150,15658468,14475750,13684943,15921895][me(i()*5)],a(.89,1.33)),L=N(a(-.22,.22),i()*U,a(-.19,.19));if(j===2){const D=o()>.44?"ledge":o()>.47?"granite":"gneiss",R=x<-103&&v>64?v>100?-A*.5:A*.5:0,B=N((o()-.5)*.094,R+(o()-.5)*1.1,(o()-.5)*.143),O=W(1,ee(4,Math.ceil(z/w*.566))),Q=2.24*w,$=S*1.96;for(let _=0;_<O;_++){const C=z*2/O,G=b-z+(_+.5)*C;s.add(_%2?"ledge":D,y(v,G,x),B,[Q*(.86+o()*.25),C*1.15,$],h(1.25),0,!0)}}else{const D=j?"moss":"bank",R=F+me(o()*5);s.add(D,y(v,b,x),L,[2.07*w,2.09*z,S*2.13],P.multiplyScalar(1.33),R,!0)}if(q&&z>.46&&w>.32&&b+z>be(v,x)+.31&&t.disk(v,x,ee(w,S)*.84,b-z,z*1.9,z>1.1),z>1.9){const D=y(0,z*.61,0).applyQuaternion(L).add(y(v,b,x));mt(D.x,D.z,1.3)||n.outcrops.push([D.x,D.y,D.z])}}const m=v=>{i=oe(179233+Math.imul(31991,v)),o=oe(617+Math.imul(38567,v))};for(let v=0;v<6400;v++){m(v);const b=a(-147,149),x=a(-172,106),w=be(b,x),z=O0(b,x),S=C0(Ya,b,x);if(ae(b,x)<31||Le(b,x)>.05||mt(b,x,2)||z>1.95||S<.32&&z<.5&&Dt(b*.071,x*.071)<.19&&i()>.059)continue;const j=(z>.8?.58:.18)+i()**2*(z>.75?2.15:.85);Le(b+j,x)+Le(b-j,x)+Le(b,x+j)+Le(b,x-j)>.14||H(w-it(b,x))<1.9&&S>.88&&i()>.52||u(b,w-.21*j,x,j,j*a(.49,1.37),j*a(.77,1.22),i()>.24?0:1)}for(let v=0;v<12800;v++){m(8e3+v);const b=a(-80,103),x=a(-86,77),w=be(b,x),z=w-it(b,x);if(z<-1.4||z>1.3||Le(b,x)>.01||mt(b,x,1))continue;const S=.1+i()**2*1.17;Le(b+S,x)+Le(b-S,x)+Le(b,x+S)+Le(b,x-S)>.22||u(b,w-.09*S,x,S,S*a(.39,.96),S*a(.68,1.35),i()<.28?1:0)}m(22e3);for(const[v,b]of[[-56,-53],[0,46],[-61,-109],[107,-128]]){const x=v===-56?7:v===0?-13:v===-61?40:13,w=v===-56?32:v===0?20:v===-61?16:29;for(const z of[-1,1])for(let S=0;S<29;S++){const j=w*(.2+i()*.91),q=a(.87,3.86),F=v+z*((v===-56?6.37:v===0?7.1:4.7)+i()*6.7+q),P=b+i()*3;mt(F,P,q+1.8)||u(F,x+j*.41,P,q,j*.66,q*a(.73,1.3),2)}}u(-86,be(-86,43)-.274,43,3.8,2.4,3.1,1),u(-88,be(-88,46)-.081,46,1.4,1.15,1.45,0),u(-83,be(-83,44)-.157,44,1.6,1.16,1.34,0);for(const v of[-1,1])for(let b=0;b<34;b++){const x=a(-137,-103),w=a(1.15,3.96),z=(v===1?132:78)-v*(w*.62+a(.44,5.1));let S=be(v===1?133.5:77,x)-a(.52,5.67);H(x+123.5)<w+2.3?S=ee(S,33-w*.74):S+=a(-1.47,3.33),v===-1&&x>-124&&(S=ee(S,35.9-w*.55)),!(S<16.3||Le(z,x)>.025)&&u(z,9+(S-9)*.37,x,w,(S-9)*.63,w*a(.82,1.51),2,!1)}for(const[v,b,x,w,z]of[[-56,-53,38.8,7.55,12.5],[0,46,6.2,-13,13.8],[-61,-109,56,40,10],[107,-128,41,13,7]]){const S=x-w;d("strata",v,x-S*.41-1,b-3.21,0,1.58*z,.36*S,4.4,1.19,.016);for(const j of[-1,1])for(let q=0;q<4;q++){const F=S*(.26+o()*.215),P=v+j*z*(.816+o()*.24),L=b-.73+o()*.73;d(q===0?"gneiss":q%2?"ledge":"granite",P,w+S*q*.202-F*.143,L,-j*.46,z*(.64+o()*.36),F,.58*z,1.25+o()*.18,.12*j)}}m(23102);const g=kl.find(v=>v.name==="board").path;for(let v=21;v<g.length-10;v+=4){const b=g[v],x=g[v+1],w=Math.atan2(b.z-x.z,x.x-b.x),z=k(w),S=T(w),j=4.42+i()*1.33,q=b.x-z*j,F=b.z-S*j,P=b.y+4.75+i()*6.33,L=13.13+i()*8.16,D=3.22+i()*3.22;d(v%3?"ledge":"granite",q,P-L,F,w,D,L,3.27+i()*1.13,1.34+i()*.54,(i()-.5)*.19),i()<.51&&n.ledges.push([q+z,P-.48,F+S,3.54+i()*2.17]);const R=j-1.13,B=b.y+2.91+i()*4.1,O=i()-.5;if(v%3){d("moss",b.x-R*z,B-2.7,b.z-R*S,w+.21*O,3.63,2.75,2.35,1.52,.19*O);for(let Q=0;Q<4;Q++){const $=R-1+.4*i();s.add("fern",y(b.x-$*z+S*(i()-.5)*1.74,B-.36+i()*.41,b.z-$*S-z*(i()-.5)*1.76),i()*U,.71+i(),h(1.26),Q)}}}m(24125),d("strata",-56,16.45,-52.7,.07,17.28,13.93,7.14,1.31,-.02);for(let v=0;v<=8;v++){const b=-63.3+v*1.87,x=-51.12+i()*.78,w=29.67+i()*.98,z=2.41+i()*1.42,S=4.23+i()*5.21;d(v%2?"granite":"ledge",b,w-S,x,(i()-.5)*.28,z,S,3.94,1.33+i()*.46,.11*(i()-.5))}for(const[v,b,x,w,z,S]of[[-62.73,-51.01,32.6,4.81,5.55,12.48],[-50.1,-51.91,34.12,4.09,4.19,15.9],[-55.31,-49.95,30.94,1.92,4.31,7.16],[-50.7,-48.3,15.7,4.63,5.13,9.8],[-65.33,-50.8,25.1,7.34,8.1,12.52],[-66.2,-50.05,15.6,6.62,6.58,9.18],[-71.84,-51.96,42.9,8.21,8.74,13.35],[-61.68,-53.8,39.4,4.18,3.96,6.27],[-70.17,-49.1,30.41,6.73,6.2,12.49],[-45.3,-51.77,28,5.54,5.41,8.76]])d("gneiss",v,x-S,b,.14,w,S,z,1.61,.046),w>4.46&&n.ledges.push([v,x-.65,b+.22,2.3+i()*2.16]);return m(26600),H3((v,b,x,w,z)=>{const S=.71*w;u(v,x+z-S*.84,b,w,S,w*(.68+.66*i()),i()<.56?1:0,z>.32)}),n}const Xe=13013584,Xt=4276286,O3=10266286,N3=[];function z4(){const e=new Float32Array(819200),t=new Float32Array(320*320*2).fill(99);for(const i of N3.splice(0)){if(i.y<6)continue;const o=Math.floor(i.x+160),a=Math.floor(i.z+188);for(let n=Math.max(0,a-8);n<=Math.min(319,a+8);n++)for(let c=Math.max(0,o-8);c<=Math.min(319,o+8);c++){const l=(n*320+c)*2,h=(c-159.5-i.x)**2+(n-187.5-i.z)**2;h>=t[l+1]||(h<t[l]?(e.copyWithin((l+1)*4,l*4,l*4+4),t[l+1]=t[l],t[l]=h,i.toArray(e,l*4)):(t[l+1]=h,i.toArray(e,(l+1)*4)))}}const s=new pn(e,320*2,320,bl,a3);return s.needsUpdate=!0,s}function si(r,e,t,s,i=1,o=!1){const a=r.frame(e,t,s,0,5),n=i,c=a.point(0,0,0),l=a.point(0,.731*n,0);N3.push(new Ct(c.x,c.y,c.z,i));const h=a.shape("lamp");a.patch("lamp",o?16040311:12264728,28,12,(f,p,u)=>{const m=U*(f-.5),g=(.144+.124*Math.pow(W(0,k(p*A)),.73))*(1-.016*T(14*m))*n;u.set(k(m)*g,(p-.5)*.681*n,T(m)*g)},1,1,(f,p)=>(.53+.52*k(p*A))*(.973-.053*T(14*f*U))),h.fasten(l,n,0);for(const f of[-1,1])a.cyl(0,f*.355*n,0,.154*n,.086*n,"lamp",5251864,16),a.cyl(0,f*.403*n,0,.135*n,.024*n,"lamp",2955542,16);h.fasten(l,n,1);for(const f of[-1,1])for(const p of[.316,.38])a.cyl(0,f*p*n,0,.158*n,.012*n,"lamp",Xe,16,.158*n,!1);a.ball(0,-.501*n,0,.041*n,.043*n,.041*n,"lamp",Xe,8),a.cyl(0,-.558*n,0,.035*n,.032*n,"lamp",Xe,9),h.fasten(l,n,2),a.cyl(0,.565*n,0,.009*n,.332*n,"lamp",10576692,6);const d=o?11887910:10297105;for(const f of[-1,1]){const p=f*n;a.tube([y(0,-.4*n,0),y(.046*p,-.447*n,0),y(-.032*p,-.502*n,0),y(0,-.555*n,0)],.009*n,"lamp",d,5)}a.cyl(0,-.686*n,0,.041*n,.23*n,"lamp",d,9,.025*n);for(let f=0;f<13;f++){const p=f*U/13,u=T(p)*n,m=k(p)*n,g=.8+.034*k(f*12.66+c.x);a.tube([y(.023*u,-.56*n,.023*m),y(.033*u,-.641*n,.033*m),y(.054*u,-g*n,.054*m)],[.008*n,.009*n,.004*n],"lamp",Z(d,.62+.61*H(k(f*4.29))),3)}h.fasten(l,n,3)}function oi(r,e,t,s,i=.35,o=.74,a=!1){const n=r.frame(e,t,s),c=13938566;n.loft([[0,0],[.01,i*.86],[o*.42,i],[o*.68,i*.98],[o,i*.9],[o,i*.83],[a?.083:o-.014,i*.8],[a?.083:o-.014,.001]],"wood",c,16,(l,h,d)=>d>=6?.44:1);for(const l of[.12,.78,.9])n.cyl(0,l*o,0,i*(l<.2?.93:1-.2*(l-.68))+.01,.041,"metal",Xt,16);if(n.ring(0,o,0,i*.87,i*.87,.018,"timber",c,16,4),o>.45)for(let l=0;l<14;l++){const h=U*l/14,d=(f,p)=>y(T(h)*i*f,p*o,k(h)*i*f);n.tube([d(.88,.02),d(1.012,.5),d(.91,.987)],.004,"dark",8680293,3)}}function Jo(r,e,t,s,i=1,o=!1){const a=r.frame(e,t,s),n=[[0,.17],[.021,.184],[.038,.176],[.07,.211],[.175,.262],[.27,.286],[.338,.295],[.393,.289],[.438,.268],[.474,.23],[.497,.193],[.52,.137],[.569,.132],[.584,.16],[.61,.151],[.61,.124],[.56,.113],[.53,.002]],c=o?7749673:5519658;a.loft(n.map(([l,h])=>[l*i,h*i]),"ceramic",c,18,(l,h,d)=>d>15?.16:(.847+.095*k(3*h))*(d>3?1:.63));for(const[l,h]of[[.031,.186],[.318,.296],[.353,.296],[.43,.277],[.448,.264],[.58,.156]])a.ring(0,i*l,0,h*i,h*i,.006*i,"ceramic",l<.35?3153175:9528138,18,4);if(o){a.loft([[.479*i,.221*i],[.569*i,.166*i],[.617*i,.163*i],[.634*i,.103*i],[.638*i,.001]],"linen",9643290,22,(l,h,d)=>{const f=1+(.051-.01*d)*T(h*9);return l.x*=f,l.z*=f,d===0&&(l.y+=.038*i*T(h*3)),.92+.079*T(h*9)});for(const l of[0,1])a.ring(0,(.547+l*.016)*i,0,.19*i,.19*i,.012*i,"fiber",12949860,16,4);a.tube([y(0,.56*i,.18*i),y(.035*i,.51*i,.212*i),y(-.011*i,.4*i,.304*i)],.013*i,"fiber",12161886,4)}}function ta(r,e,t,s,i=.78,o=.65,a=.67){r.box(e,t+o/2,s,i,o,a,"wood",13153686);for(const n of[-1,1]){for(const c of[-1,1])r.box(e+n*(i*.5-.048),t+o/2,s+c*a*.5,.1,o+.04,.054,"timber");r.box(e,t+.08,s+n*a*.5,i,.103,.046,"timber",14273976),r.box(e,t+o-.08,s+n*a*.5,i,.11,.048,"timber",15326142),r.box(e+n*i/2,t+o*.54,s,.046,o*.97,a*.17,"timber")}}function y1(r,e,t,s,i,o,a,n=!0){const c=r.frame(e,s,t,a);for(const l of[-1,1]){for(const h of[-1,1])c.rod(y(l*i/2,-.13,h*.44),y(l*i/2,o+.17,-h*.055),.049,.039,"wood");c.cyl(l*i/2,o-.12,0,.068,.15,"fiber",14201718,7)}if(c.rod(y(-i/2-.22,o,0),y(i/2+.22,o,0),.043,.045,"wood"),n)for(let l=0;l<3;l++){const h=i*.246,d=(l-1)*i*.3,f=[1.03,.836,1.21][l],p=c.frame(d,o,0,0,5),u=[12367006,5729656,9389872][l];for(const m of[-1,1]){const g=f*(m<0?.712:1);p.patch("awning",u,22,18,(v,b,x)=>{const w=ee(1,b*12)*A*.5,z=v*9.55+l*1.53,S=k(2*z);x.set((v-.5)*h+.035*b*b*k(z*.24),.057*T(w)-g*W(0,b-.063)+.019*b*k(v*8),m*(.057*k(w)+.024*b*b+.024*S*k(w))+.071*b*k(z*.59))},h,f,(v,b)=>{const x=H(v-.5)>.453||b>.97?.717:b>.86&&b<.945?1.597:1;return(.759+.112*T(v*19)+.124*(1-b))*x}),p.shape("awning").drape(23,g)}for(const m of[-1,1])c.box(d+m*h*.34,o+.058,.012,.029,.127,.047,"aged",13806973,N(-.32,0,.119*m))}}function br(r,e,t,s,i,o,a){const n=oe(Math.round(e*1e3+t*100));r.cyl(e,t+.026,s,i,.053,"wood",11897692,22);const c=r.frame(e,t,s);for(let d=0;d<5;d++){const f=i+d*.005;c.ring(0,.049+.016*d,0,f,f,.011,"fiber",Z(12818795,.923+.246*n()),26,4)}for(let d=0;d<26;d++){const f=d*U/26;c.rod(y(i*T(f),.029,i*k(f)),y((i+.03)*T(f),.119,(i+.03)*k(f)),.005,.007,"wood",13937778,4,!1)}const l=a===7310134?1:a===15649925?2:0,h=l===1?4:3;for(let d=0;d<h;d++){const f=i*(.868-.203*d),p=2*A*f,u=Math.max(5,Math.round(p/(l===1?.119:.106))),m=n()*U,g=(v,b,x=!1)=>{const w=T(v)*b,z=k(v)*b,S=.099+o*.918*d/(h-1)+n()*.012,j=.907+.22*n(),q=l===1,F=c.frame(w,S,z,N(n()*.49-.23,q?1.5-v+n()*.73:n()*U,n()*.47-.233));F.ball(0,0,0,.051*j,.047*j,(q?.068:.052)*j,"produce",Z(a,.725+n()*.514),x?6:10),!l&&!x?(F.cyl(0,.052*j,0,.0034,.024,"wood",9792060,4),n()>.63&&F.ball(.018,.051*j,0,.032,.003,.013,"plain",6517048,5,N(0,.11,-.39))):l===2&&!x&&F.cyl(0,.047*j,0,.008,.024,"fiber",8812391,6,.004)};for(let v=0;v<u;v++)g(v*U/u+m,f);for(let v=f-.096;v>.045;v-=.099){const b=Math.ceil(v*U/.109);for(let x=0;x<b;x++)g(x*U/b,v,d<h-1)}g(0,0,d<h-1)}}function S4(r,e,t,s=.026,i=7,o=12820592){const a=t.clone().sub(e),n=a.length(),c=r.frame(e.x,e.y,e.z,new Ae().setFromUnitVectors(y(0,1,0),a.normalize()));c.cyl(0,n*.5,0,s*.85,n,"fiber",o,6);const l=W(4,Math.ceil(i*n*7));for(let h=0;h<2;h++){const d=[];for(let f=0;f<=l;f++){const p=f/l*i*n*U+h*A;d.push(y(k(p)*s*.67,f/l*n,T(p)*s*.67))}c.tube(d,s*.49,"fiber",Z(o,1.03+.13*h),4)}}function Dr(r,e,t,s,i=5){const o=oe(Math.floor(382*e+12*t));for(let a=0;a<i;a++)for(let n=0;n<i-a;n++){const c=e+(n+a*.5-i*.5)*.196,l=t+.12+a*.171,h=s+.31+o()*.14;r.rod(y(c,l,s-.52),y(c,l,h),.095,.096,"bark",12556921,8),r.rod(y(c,l,h),y(c,l,h+.005),.079,.077,"wood",16768941,8)}}function M4(r,e,t,s,i){const o=r.frame(e,t,s,N(.09,0,i));o.cyl(0,1.012,0,.022,.245,"dark",15520942,8),o.cyl(0,1.14,0,.027,.03,"bronze",Xe,8),o.box(0,.887,0,.164,.043,.044,"bronze",Xe),o.loft([[0,.001,.001],[.111,.027,.008],[.819,.032,.009],[.875,.033,.011]],"metal",12769505,4)}const Nc=13939318,Gt=11766105,vs=5655353,vt=9598288,Qc=9540501,n0=5862257,Q3=3818569,Rr=9103586,Fe="patina";function N0(r,e,t,s,i=Gt,o=48){r.ring(0,e,0,t,t,s,Fe,i,o,5)}function ii(r,e,t,s,i,o=Nc){r.ball(e,t,s,i,i*.871,i,Fe,o,6)}function A0(r,e,t,s,i,o,a=36){r.cyl(0,s,0,e,t,i,o,a)}function Za(r,e,t,s,i,o=Fe){r.patch(o,i,4,6,(a,n,c)=>{const l=a-.5,h=k(A*n);c.set(e*l*(.038+h)**.598*(1.137-.42*n),s*(h*(1-.57*H(l))+.25*n),t*n)},e,t,(a,n)=>.364+.65*n+.23*k(a*A))}function Vr(r,e,t,s,i=1){const o=r.frame(0,e,0,N(i<0?A:0,0,0));for(let a=0;a<s;a++){const n=o.frame(0,0,0,a*U/s);Za(n.frame(0,0,t*.849,N(-.623,0,0)),t*5.937/s,t*.43,.116*t,a%2?n0:vt);const c=n.frame(0,0,0,A/s);Za(c.frame(0,.026*t,t*.857,N(-.818,0,0)),t*5.341/s,t*.58,.088*t,vs),ii(n,0,.14*t,t*1.097,t*.046)}N0(o,.052*t,t*.944,.042*t)}function $3(r,e,t,s=Gt){const i=(o,a)=>y(o*e,a*e,0);r.tube([i(-.52,-.49),i(-.52,.443),i(.368,.443),i(.368,-.258),i(-.23,-.258),i(-.23,.194),i(.123,.194),i(.123,-.047)],t,Fe,s,4)}function Er(r,e,t=!1){const s=r.frame(0,0,0,N(A/2,0,0));A0(s,.523*e,.179*e,0,Fe,n0,12),A0(s,.451*e,.2*e,.006,Fe,vs,24),N0(s,.116*e,.457*e,.034*e),N0(s,.115*e,.289*e,.018*e);for(let i=0;i<8;i++){const o=s.frame(0,.116*e,0,A*.25*i);Za(o.frame(0,0,.123*e),e*.144,.29*e,.058*e,i%2?vt:Nc),ii(o,0,0,.479*e,e*.041)}A0(s,.108*e,.057*e,.137*e,t?"light":Fe,t?Rr:Nc,8),N0(s,.144*e,.116*e,.022*e)}function $c(r,e,t){const s=r.frame(0,-e,0);s.cyl(0,e*.52,0,.011,e,Fe,vs,5);const i=oe(Math.floor(e*141));for(let o=0;o<4;o++){const a=.226*t+.097*o;if(a>e-.03)break;s.cyl(0,a,0,.021,.03,Fe,o%2?Gt:n0,5)}s.loft([[-t*.34,t*.141],[-.091*t,.164*t],[-.117*t,.185*t],[-.013*t,.143*t],[.063*t,.125*t],[.135*t,.091*t],[.155*t,.001]],Fe,vt,9,(o,a,n)=>(n===2&&(o.y+=.048*t*k(a*3)),n<2?.25:.656+.427*i())),N0(s,-.017*t,.143*t,.014*t,Gt,12),s.cyl(0,-.162*t,0,.017*t,.178*t,Fe,vt,5),ii(s,0,-.259*t,0,.042*t),s.box(0,-.391*t,.011*t,.097*t,.201*t,.016*t,Fe,n0,N(.134,0,.041))}function j4(r,e,t,s,i){const o=i?9671567:11314580;r.loft([[-.473,.717],[.427,.66],[.509,.62],[.525,.562],[.651,.564],[.771,.484],[.789,.41],[.79,0]],"slab",o,8,(c,l,h)=>.32+.093*h+.083*T(5*l));for(const[c,l]of[[.545,.562],[.72,.512],[.83,.444]])N0(r,c,l,.019,vt,14);const a=Math.ceil((e-.681)/.831),n=(e-1.178)/a;for(let c=0;c<a;c++){const l=.406-c*.012,h=.798+c*n;r.frame(0,h,0,c*.177).loft([[0,l*.936],[.039,l],[n*.51,l*.973],[n-.041,l*.984],[n,l*.923]],"granite",Z(Qc,.964+.151*k(c*1.85)),12,(f,p,u)=>(f.x*=1+.012*k(5*p-.386*u),.63+.24*k(u*.786)+.11*k(4*p+.581*c)))}Vr(r,.821,.409,13);for(const c of[1.021,e-.987]){A0(r,.425,.211,c,Fe,n0,16);for(const l of[-1,1])N0(r,c+l*.109,.431,.025,Gt,18);for(let l=0;l<15;l++){const h=r.frame(0,c,0,l*U/15);h.box(0,0,.419,.097,.097,.019,Fe,l%2?Gt:vt,N(0,0,.785)),h.box(0,0,.429,.047,.047,.011,Fe,Q3,N(0,0,.785))}}Vr(r,e-.398,.43,13,-1),r.loft([[e-.508,.394],[e-.415,.479],[e-.321,.52],[e-.196,.586],[e-.168,.527],[e-.09,.611],[e+.039,.617]],"slab",o,8);for(const c of[0,A]){const l=r.frame(0,0,0,c);l.box(0,e*.51,.372,.161,e-2.211,.041,Fe,vs);for(const h of[-.076,.076])l.box(h,e*.51,.407,.012,e-2.249,.021,Fe,vt);for(let h=0;h<5;h++){const d=1.412+h*(e-2.75)/4;l.box(0,d,.408,.031,.149,.016,Fe,Gt),l.box(0,d,.427,.062,.062,.023,Fe,n0,N(0,0,.785))}Er(l.frame(0,.94,.424),.297,i)}if(s){const c=-t*.49,l=e-1;si(r,c,l,.422,.704,!0),r.beam(y(0,e-.48,.14),y(c*1.32,e-.48,.516),.113,.104,"aged",13214846),r.beam(y(0,e-.784,.24),y(c,e-.524,.414),.062,.054,Fe,vt),ii(r,c*1.32,e-.485,.527,.081)}}function q4(r,e,t,s,i){const o=i<-36,a=i===-38.56,n=t*.5;for(const c of[-1,1]){const l=c*n,h=r.point(l,0,0);e.disk(h.x,i,.525,h.y-.4,s+.47,!0);const d=r.frame(l,0,0);j4(d,s,c,!a,o);for(const f of[-1,1]){const p=r.frame(c*(n-.14),s-.25,.179*f);p.beam(y(0,-.507,0),y(-c*.631,.05,0),.206,.132,"slab",Qc),p.tube([y(0,-.446,0),y(-c*.163,-.33,0),y(-c*.428,-.16,0),y(-c*.866,-.127,0),y(-c*1.062,.032,0)],.039,Fe,Gt,6),p.box(-c*.813,.024,0,.62,.172,.217,"slab",11250843)}r.box(l,s+.293,0,1.919,.289,1.061,"slab",Qc),r.box(l,s+.472,0,1.856,.072,1.082,Fe,vt),a||Er(r.frame(l,s+.181,.501),.544,o)}r.box(0,s+.021,0,t+1.796,.431,.812,"slab",10395018),r.box(0,s+.302,0,t+2.021,.187,.89,"granite",12040106),r.box(0,s+.49,0,t+2.321,.174,.996,"slab",9673881),r.box(0,s+.588,0,t+2.429,.034,1.042,Fe,vt);for(const c of[-1,1]){const l=r.frame(0,s,0,c<0?A:0);l.box(0,.048,.411,t-.617,.32,.042,Fe,n0);for(const f of[-.123,.203])l.box(0,f,.439,t-.618,.023,.021,Fe,vt);for(let f=-15;f<=15;f++){const p=(t-.879)/30,u=p*f;H(u)<.476||$3(l.frame(u,.058,.439,N(0,0,f%2===0?A:0)),p*.811,.0129,f%3?vt:Gt)}for(const f of[-1,1])l.box(f*.461,.062,.469,.164,.596,.127,Fe,vt),l.box(f*.461,.062,.542,.11,.348,.028,Fe,vs),ii(l,f*.461,.059,.55,.038);l.box(0,.043,.482,.993,.744,.169,"granite",7498066,N(0,0,A*.014)),Er(l.frame(0,.047,.603),1.019,o);const h=f=>s-.271-.289*(1-(f/(n-.623))**2),d=Array.from({length:27},(f,p)=>{const u=(n-.623)*(p/13-1);return y(u,h(u)-s,.196)});l.tube(d,.017,Fe,vs,5);for(let f=-4;f<=4;f++){const p=(n-.682)*f/4;if(a&&(f===2||f===-3))continue;const u=h(p)-s,m=.099+.14*T(f*.81)**2+.078*(f%2);$c(l.frame(p,u,.191),m,.453+(f%3===0?.17:0))}}}function xi(r,e,t,s,i,o,a,n=Fe){const c=t*.5,l=s*.5,h=Math.ceil((o-i)*10),d=[[-c+.029,-l],[c-.031,-l],[c,-l*.685],[c,l*.692],[c-.028,l],[.079*c,l*1.06],[-c+.028,l],[-c,l*.761],[-c,-l*.66],[-c+.029,-l]],f=r.shape(n),p=(u,m)=>{const[g,v]=d[m],b=e+g;return y(k(u)*b,v,T(u)*b)};for(let u=0;u<=h;u++){const m=V(i,o,u/h);for(let g=0;g<d.length;g++){const v=p(m,g),b=(.742+.175*k(g*.94)+.114*T(5*m))*(u===0||u===h?.672:1),x=r.push(f,v.x,v.y,v.z,m*e,g*.103,a,b);if(u&&g){const w=x-d.length;f.quad(w-1,x-1,x,w)}}}for(const u of[i,o])for(let m=1;m<d.length;m++){const g=y(e*k(u),0,e*T(u)),v=p(u,m-1),b=p(u,m);r.panel(v,b,g,g.clone().lerp(v,1e-4),n,a,t,s,.477)}}function T4(r){const e=oe(420),t=r.frame(0,1.501,-2.387,N(A/2-.06,.048,.014));for(let o=0;o<24;o++){const a=(o+.029)*U/24,n=a+U/24-.007;if(o<4||o>19||o===5||o===14)continue;const c=o===6||o===15?.068:0,l=2.748+c,h=t.frame(0,-.047+e()*.088,0,N(0,c*.15,c));xi(h,l,.536,.459,a,n,Z(8550754,1.14+e()*.384),"slab"),xi(h.frame(0,.236,0),l,.331,.034,a+.008,n-.008,o%3?n0:vt);const d=h.frame(0,.248,0,(a+n)*.5);for(const p of[-1,1]){const u=h.frame(0,.212,0);xi(u,l+p*.217,.063,.079,a,n,p===1?vt:Gt),ii(d,p*.252,.016,l,.043)}const f=d.frame(0,.033,l);f.box(0,0,0,.223,.044,.223,Fe,vt,.785),f.box(0,.032,0,.176,.032,.176,Fe,vs,.785),f.box(0,.054,0,.13,.028,.121,Fe,o%3?Gt:Rr,.785),f.box(0,.081,0,.052,.029,.052,o%3?Fe:"bright",o%3?vs:Rr,.785);for(const p of[-1,1]){const u=f.frame(.192*p,.028,0,N(A/2,0,p<0?A:0));$3(u,.146,.013)}}for(let o=0;o<14;o++){const a=(o+3)*A/10+.093;if(o===11)continue;const n=2.281+.044*T(o*7.34);xi(t.frame(0,-.146,0),n,.163,.15,a,a+.307,n0),xi(t.frame(0,-.057,0),n-.052,.052,.048,a+.003,a+.304,o%4?5947839:13626593,"light")}for(const o of[-1,1])for(let a=0;a<5;a++){const n=o*(1.61+.23*a),c=1.37+Math.sqrt(2.8**2-n*n);$c(r.frame(n,c,-2.166+.014*a),.39+.34*a,1-.15*(a%2))}const s=r.frame(0,3.262,-2.17);s.cyl(0,.246,0,.019,1.33,Fe,vs,6);const i=s.frame(0,-.171,0,N(A/2,0,0));for(const o of[.375,.633,.721])N0(i,0,o,.019,o>.65?Gt:n0,43);Er(s.frame(0,-.176,0),.653,!0);for(let o=0;o<8;o++){const a=i.frame(0,0,0,o*U/8);a.box(0,0,.581,.083,.037,.082,Fe,vt,.785),ii(a,0,0,.731,.037),Za(a.frame(0,0,.384),.072,.218,.033,Gt)}$c(s.frame(0,-.888,0),.278,.863)}function F4(r){A0(r,2.42,.301,-.119,"granite",6844273,32),A0(r,2.311,.064,.039,"slab",8752520,32);for(let e=0;e<24;e++){const t=U*(e+.02)/24,s=r.frame(0,.046,0,0);xi(s,1.771,1.083,.088,t,t+.254,Z(e%3?8095359:7436930,.813+.18*k(7*t)),"slab");const i=r.frame(0,.089,0,t+.123);Za(i.frame(0,0,1.402),.222,.542,.013,vt),i.box(0,.012,2.026,.072,.017,.072,Fe,n0,.785);for(const o of[-1,1])i.box(.128*o,.012,2.148,.183,.014,.033,Fe,vt,.021*o),i.box(.128*o,.012,2.097,.168,.014,.021,Fe,Gt,.021*o)}for(const e of[.923,1.17,1.248,1.314,2.209,2.276,2.427])N0(r,.083,e,e<2?.021:.014,e<2?n0:Gt,72);r.ring(0,.092,0,1.205,1.205,.01,"light",Rr,76,5),A0(r,1.195,.094,.037,"slab",6648953)}function A4(r,e){const t=r.frame(0,.064,-50.96);F4(t),T4(t);for(const i of[-1,1])for(let o=0;o<5;o++){const a=i*(2.218+o*.853),n=-52.879+.183*o**1.51,c=r.frame(a,e.floor(a,n)-.14,n,N(.091+.077*o,.72*o,.048*i*o)),l=1.032+1.872*k(o*.74+.169)**2;if(c.loft([[-.631,.713],[.317,.548],[l*.65,.487],[l,.498],[l+.153,.449],[l+.197,.07]],"karst",8948105,7,(h,d,f)=>(h.y+=.121*k(d*3.141),.53+.106*f)),c.cyl(0,l-.172,0,.489,.098,Fe,n0,7),N0(c,l-.184,.484,.018,Gt,8),o===2||o===0){const h=c.frame(0,l+.116,0);A0(h,.312,.198,.131,Fe,vt,8),Vr(h,.017,.294,10),h.ball(0,.262,0,.162,.147,.162,"fire",5751514,12),N0(h,.318,.263,.019)}e.disk(a,n,.51,c.at.y-.35,l+.661,!0)}const s=r.frame(-.12,e.floor(-.12,-51.12),-51.12,.32);A0(s,.779,.223,.18,"slab",10790807,10),A0(s,.731,.053,.301,Fe,n0,10),A0(s,.576,.174,.386,"granite",6383457,12),A0(s,.425,.112,.485,Fe,vs,12),Vr(s,.319,.49,14),N0(s,.544,.41,.027,Gt),A0(s,.377,.025,.544,Fe,Q3,16),s.box(0,.568,0,.144,.011,.053,"plain",1054486),e.disk(-.12,-51.12,.651,.051,.537,!1);for(let i=0;i<16;i++){const o=s.frame(0,.554,0,U*i/16);o.box(0,0,.328,.042,.027,.041,Fe,vt,.785),o.box(0,0,.253,.014,.023,.093,Fe,n0)}}const n1=9;class P4{camera=new mn;target;level=new Lt;projection=new Tt;uniforms;samples=new Float32Array;normal=y(0,1,0);look=y();plane=new Gf;clip=new Ct;corner=new Ct;constructor(e){this.target=new es(4,4,{type:e,depthBuffer:!0,generateMipmaps:!0,minFilter:Wf,magFilter:yo}),this.uniforms={uMirrorMap:{value:this.target.texture},uMirrorLevel:{value:this.level},uMirrorVP:{value:this.projection}}}survey(){const e=[];for(let t=1;t<et;t+=4)for(let s=1;s<et;s+=4){const i=t*et+s;lt[i]>$t[i]+.018&&e.push(Us+s*_t,lt[i],Gs+t*_t)}this.samples=new Float32Array(e)}resize(e,t,s){const i=s<2?0:ee(s===3?.641:.472,(s===3?1360:864)/W(e,t));this.target.setSize(W(4,Math.round(e*i)),W(4,Math.round(t*i)))}reach(e){const{x:t,y:s,z:i}=e.position,o=this.samples,a=e.matrixWorldInverse.elements,n=e.projectionMatrix.elements;let c=2704,l=0;for(let u=0;u<o.length;u+=3){const m=o[u]-t,g=o[u+1]-s,v=o[u+2]-i,b=m*m+g*g+v*v;if(b>c||g>=.09)continue;const x=-(a[2]*m+a[6]*g+a[10]*v);if(!(x<-.8)&&!(H(a[0]*m+a[4]*g+a[8]*v)>(x+1.4)/n[0]+1.13)&&!(H(a[1]*m+a[5]*g+a[9]*v)>(x+1.4)/n[5]+.68)){if(b>121){let w=!1;for(let z=1;z<8;z++){const S=z*.125;if(be(t+S*m,i+S*v)>s+S*g+1.18){w=!0;break}}if(w)continue}c=b,l=o[u+1]}}const h=(1-M(31,52,tt(c)))*M(.02,.24,s-l);if(!h)return!1;let d=0,f=0;const p=c+28;for(let u=0;u<o.length;u+=3){const m=o[u]-t,g=o[u+1]-s,v=o[u+2]-i;if(H(o[u+1]-l)>1.9)continue;const b=W(0,p-m*m-g*g-v*v);d+=o[u+1]*b*b,f+=b*b}return this.level.set(ee(s-.027,d/f),h),!0}draw(e){const{gl:t,cam:s}=e,i=this.camera;if(this.level.y=0,e.quality<2||e.uniforms.uCave.value||!e.water.visible||!this.reach(s))return;const o=this.level.x;i.position.copy(s.position),i.position.y=2*o-s.position.y,i.up.setFromMatrixColumn(s.matrixWorld,1).reflect(this.normal).negate(),i.lookAt(s.getWorldDirection(this.look).reflect(this.normal).add(i.position)),i.aspect=s.aspect,i.near=s.near,i.far=s.far,i.fov=s.fov,i.zoom=s.zoom/1.19,i.updateMatrixWorld(),i.updateProjectionMatrix();const a=this.plane.set(this.normal,-o+.032).applyMatrix4(i.matrixWorldInverse),n=a.normal,c=this.clip.set(n.x,n.y,n.z,a.constant),l=i.projectionMatrix.elements,h=this.corner.set(Math.sign(c.x)/l[0],Math.sign(c.y)/l[5],-1,(1+l[10])/l[14]),d=c.dot(h);if(d<.001){this.level.y=0;return}c.multiplyScalar(2/d),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),this.projection.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),t.setRenderTarget(this.target),t.clear(),i.layers.set(0),t.render(e.root,i),i.layers.set(n1),t.render(e.water,i),t.render(e.effects,i)}}const I0=(r,e,t=0,s=1)=>({...o1[r],reach:e,drift:t,spray:s}),Cl=[{...I0(0,4.01,-.42,.73),bottom:30.47,w:12.62,z:-53.43},{...I0(0,6.13,1.8),x:-56.13,z:-49.63,top:30.61,w:14.33},{...I0(0,3.52,-1.99,.36),x:-61.87,z:-50.53,top:31.96,w:2.28},{...I0(0,3.5,1.74,.32),x:-50.92,z:-51.52,top:32.17,w:2.31},{...I0(1,4.79,-.33),w:14.73,z:45.02},{...I0(1,2.97,1.28,.21),w:1.86,z:45.27,x:6.26},{...I0(1,3.11,-.76,.28),w:2.31,z:45.63,x:-6.05},{...I0(2,4.42,.95),z:-109.62,w:11.3},{...I0(2,2.84,-1.26,.27),z:-109.3,w:2.43,x:-66},{...I0(3,5.19,-.47),z:-128.61,w:8.37},{...I0(3,3.68,1.02,.62),x:110.08,w:2.87}],Dl=[1,4,7,9].map(r=>{const e=Cl[r];return new ot(e.x+e.drift,e.z+e.reach,e.bottom)}),L4=`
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
}`,C4=At+os+`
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
`;function D4(r){for(let e=0;e<3;e++){const t=new wo,s=[];for(const[n,c]of Cl.entries()){const{x:l,z:h,top:d,bottom:f,w:p,drift:u,reach:m,spray:g}=c;if(e>1&&g<.5)continue;const v=Math.max(17,Math.ceil(p*5.6)),b=Math.ceil(18+(d-f)*1.03),x=Math.sqrt((d-f)*2/9.81),w=(1.02+e*.048)/x;for(let z=0;z<=b;z++)for(let S=0;S<=v;S++){const j=S/v,q=z/b,F=q*q,P=n+e*11.13,L=(j-.5)*p,D=Pe(L*.65,n*.83),R=Pe(L*.91+1.8*e,n+.72),B=V(d+.034,f-.88,F)+Pe(L*.73,5)*.086-.064*e,O=L*(1-.084*k(q*3.14)+F*.241+e*.043),Q=l+O+q*u+(.71*D+.103*k(q*13+j*6))*q,$=D*.51+.183*R,_=h+$+q*m*(.921+e*.112+.312*D+.215*R)+.133*k(L*5.4+q*5)*q,C=t.vertex(Q,B,_,j,q);s.push(P,p,w,.58+.42*g),S&&z&&t.quad(C-v-2,C-v-1,C,C-1)}}const i=t.geometry();i.setAttribute("channel",gt(s,4));const o=new Te({uniforms:{...r.uniforms,uLayer:{value:e}},vertexShader:L4,fragmentShader:C4,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0}),a=Qs(i,o,r.water,0);a.layers.enable(n1),a.name="飞瀑 · "+e,a.renderOrder=1+e}R4(r)}function R4(r){const e=new wo,t=[],s=[],i=oe(7046);for(const c of Cl){const l=Math.ceil(c.w*c.spray*49),h=c.top-c.bottom;for(let d=0;d<l;d++){const f=d%4===0,p=i(),u=U*i(),m=i(),g=(.37+i()*.97)*(.61+E(h/21)*.58),v=T(u)*g*2.78,b=k(u)*g*2+2.03,x=1.74+g*(f?3.76:5.53),w=c.x+c.drift+(i()-.5)*c.w*.913,z=c.z+c.reach*(.87+.38*i())+i()*1.51,S=e.start,j=(f?.093+.103*i():.39+.42*i())*(h<10?.24:.81);for(const[q,F]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(w,c.bottom-.091,z,q,F),t.push(f?1.12+m*1.67:.026+.069*m,p,j,f?1:0),s.push(v,x,b);e.quad(S,S+1,S+2,S+3)}}const o=e.geometry();o.setAttribute("params",gt(t,4)),o.setAttribute("velocity",gt(s,3));const a=new Te({uniforms:r.uniforms,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0,vertexShader:`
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
     gl_FragColor=vec4(vec3(.88,.969,1.043)*(1.37*uAmbient+.133*uDirect),a);
   }`}),n=Qs(o,a,r.effects,0);n.layers.enable(n1),n.name="水雾 · 回落",n.renderOrder=3,n.frustumCulled=!1}const I3=`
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
`,V4=`
${Sl}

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
`,E4=`
varying vec2 stroke;
varying float alpha,kind;
uniform vec3 tint;
void main(){
  float r=dot(stroke,stroke);
  float soft=1.-smoothstep(.047,1.,r);
  float gleam=mix(.72+.28*stroke.y,.94,kind);
  gl_FragColor=vec4(tint,clamp(alpha*soft*gleam,0.,1.));
}`,B4=Sl+I3+`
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
`,U4=`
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
}`,G4=`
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
}`;function W4(r){const e=r.r,t=oe(320781),s=31552,i=new Float32Array(s*4);for(let v=0;v<i.length;v++)i[v]=t();const o=new ys(2,2),a=y(),n=y(),c=y(),l=new bs(i,4);function h(v){const b=v===1,x=v===2,w=new Hi;w.setAttribute("position",o.attributes.position),w.setAttribute("scatter",l),w.setIndex(o.index);const z={...e.shelter.uniforms,intensity:{value:0},flakes:{value:Number(b)},tick:{value:0},velocity:{value:a},leader:{value:n},viewportHeight:{value:1},tint:{value:y()}},S=new Te({vertexShader:x?B4:V4,fragmentShader:E4,uniforms:z,depthWrite:!1,transparent:!0}),j=new ft(w,S);return j.name=b?"飞雪":x?"雨珠":"山雨",j.visible=!1,j.frustumCulled=!1,j.renderOrder=233+v,e.effects.add(j),(q,F,P)=>{if(j.visible=q>1e-4,!j.visible)return;w.instanceCount=x?[1172,2856,4932][F]:b?[8768,14532,18192][F]:[15016,24904,s][F],z.intensity.value=q,z.tick.value=P,z.viewportHeight.value=e.sceneTarget.height;const L=z.tint.value;b?L.set(1.18,1.34,1.51):L.set(.73,.929,1.155),L.multiply(e.air.light.fill).addScaledVector(e.air.light.key,.21)}}const d=h(0),f=h(1),p=h(2),u={hand:{value:new Tt},time:{value:0},flakes:{value:0},viewportHeight:{value:1},tint:{value:y()}},m=new Hi;m.setAttribute("position",o.attributes.position),m.setIndex(o.index),m.instanceCount=100;const g=new ft(m,new Te({uniforms:u,vertexShader:U4,fragmentShader:G4,transparent:!0,depthWrite:!1}));return g.visible=!1,g.name="掌心 · 雨雪",g.frustumCulled=!1,g.renderOrder=237,e.effects.add(g),v=>{const b=e.air.active,x=r.zone==="surface",w=Math.min(e.quality,2);n.copy(r.position),n.y+=.98,v>1e-4&&v<.15&&c.distanceToSquared(n)<4?a.subVectors(n,c).multiplyScalar(1/v).clampLength(0,29):a.setScalar(0),c.copy(n),d(x?b.rain:0,w,b.time),f(x?b.snow:0,w,b.time),p(x?b.rain:0,w,b.time);const z=r.actor,S=z.movement.repose.palm;g.visible=x&&z.model.visible&&S.active&&S.time>1.04&&S.time<3.14&&(S.kind==="rain"||S.kind==="snow"),g.visible&&(z.b.handL.updateWorldMatrix(!0,!1),u.hand.value.copy(z.b.handL.matrixWorld),u.time.value=S.time,u.flakes.value=S.kind==="snow"?1:0,u.viewportHeight.value=e.sceneTarget.height,u.tint.value.set(1.54,1.74,2.09).multiply(e.air.light.fill).addScaledVector(e.air.light.key,.43))}}const Ic=12.521,Y3=`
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
}`,_3=`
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
`,X3=At+os+I3+_3+`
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
`,H4=`
 varying vec3 vPos,vNormal;
 void main(){
   vNormal=normal;
   vPos=position;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }
`,O4=At+os+_3+`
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
`;function N4(r,e){const t=new L0,s=new Te({uniforms:{...r.uniforms,tGrain:{value:r.maps["rock.nor"]}},vertexShader:H4,fragmentShader:O4,side:nt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,depthWrite:!1});for(const i of e.children){if(!(i instanceof ft)||!["wellstone","flagstone"].includes(i.material.name))continue;const o=new ft(i.geometry,s);o.name="汲水 · 湿痕",t.add(o)}r.water.add(t),r.figures.push((i,o)=>{o||(t.visible=!r.uniforms.uCave.value&&r.quality>0&&r.cam.position.distanceToSquared(Q4)<380)})}const Q4=y(0,12,0);function $4(r){r.mirror.survey();const e=new wo,t=new Map,s=[],i=v4(),o=h=>{if(t.has(h))return t.get(h);const d=Us+h%et*_t,f=Gs+Math.floor(h/et)*_t,p=e.vertex(d,lt[h],f,lt[h]-$t[h],b3[h]);return s.push(...i(h)),t.set(h,p),p};for(let h=et+1;h<lt.length;h++){if(lt[h]<-100||h%et===0)continue;const d=h-1-et,f=h-1,p=h-et;Math.max(Math.abs(lt[h]-lt[d]),Math.abs(lt[h]-lt[f]),Math.abs(lt[h]-lt[p]))>4||Math.max(lt[h]-$t[h],lt[d]-$t[d],lt[f]-$t[f],lt[p]-$t[p])<-.42||e.quad(o(d),o(f),o(h),o(p))}const a=e.vertex(0,Ic,0,1.82,-1);s.push(0,0,0,0);for(let h=0;h<=48;h++){const d=h/48*U,f=e.vertex(1.145*k(d),Ic,1.145*T(d),1.82,-1);s.push(0,0,0,0),h>0&&e.idx.push(a,f-1,f)}const n={...r.uniforms,uPools:{value:Dl},tNormal:{value:r.maps["gravel.nor"]}},c=new Te({uniforms:n,defines:{CURRENT:1},vertexShader:Y3,fragmentShader:X3,side:nt}),l=e.geometry();l.setAttribute("streams",gt(s,4)),Qs(l,c,r.water,0).name="Jade river",D4(r),I4(r)}function I4(r){const e=new wo,t=[],s=oe(8676);function i(c,l,h,d,f,p){const u=e.start,m=s();for(const[g,v]of[[0,0],[1,0],[1,1],[0,1]])e.vertex(c,l,h,g,v),t.push(d,m,f,p);e.quad(u,u+1,u+2,u+3)}for(const[c,l]of o1.entries())for(let h=0;h<79;h++)i(l.x+(s()-.5)*l.w*1.25,l.bottom+.19,Dl[c].y-1.6+s()*5.5,1.65+s()*5.09,.143+s()*.147,.14+s()*.24);for(let c=0;c<27;c++)i(-56.6+(s()-.5)*12.9,30.8,-49.5+s()*2,.82+s()*2.25,.069+s()*.079,.25+s()*.28);for(let c=0;c<190;c++){const l=s()*U,h=115+s()*158;i(T(l)*h,12+s()*38,k(l)*h-34,38+s()*50,.06+s()*.21,.009+s()*.014)}const o=e.geometry();o.setAttribute("params",gt(t,4));const a=new Te({uniforms:r.uniforms,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0,vertexShader:`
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
   gl_FragColor=vec4(vec3(.846,.927,1.04)*(1.469*uAmbient+.108*uDirect),a);
 }`}),n=Qs(o,a,r.effects,0);n.layers.enable(n1),n.frustumCulled=!1,n.renderOrder=2}function H0(r,e,t,s,i,o=1){const a=r.frame(0,0,0,0,o),n=a.shape("hemp"),c=15,l=c+1,h=n.start,d=y(),f=y(),p=y(),u=y(),m=y();let g=0;for(let v=0;v<=s;v++){const b=v/s,x=e(b),w=e(ee(1,b+.06/s));d.subVectors(w,e(W(0,b-.06/s))).normalize(),v?g+=u.distanceTo(x):f.set(.736,-.19,.647),p.crossVectors(d,f).normalize(),f.crossVectors(p,d),u.copy(x);const z=U*g/(t*7.12);for(let S=0;S<=c;S++){const j=S/c,q=j*U,F=(q-z)*3,P=.5+.5*T(F),L=t*(.788+.305*Math.sqrt(P))*(1+.018*T(5.17*z));m.copy(x).addScaledVector(f,T(q)*L).addScaledVector(p,k(q)*L);const D=(.429+.592*P**.36)*(.927+.121*k(q-z+.43));if(a.push(n,m.x,m.y,m.z,j*U*t,g,i,D),v&&S){const R=h+(v-1)*l+S-1;n.quad(R,R+1,R+l+1,R+l)}}}}const Ci=11183514,yr=15259577,Ja=12821877,Mi=2.452,Y4=.084,K3=.198,qa=1.086,Yc=y(Y4,12+Mi,K3);function _4(r,e,t){const s=oe(e<0?8154:1854),i=e*1.245,o=r.frame(i,1.017,0,N(-.019*e,.028*e,-.018*e)),a=e<0?14399634:12429200,n=(h,d,f)=>{const p=.007*k(d*6)+.011*T(d*3)+.006*k(2*d+f*.33);return h.x+=p*k(d),h.z+=p*T(d),h.y+=(.003+.019*(f===6?1:0))*k(17*d),(.68+.32*ee(1,h.y*3))*(.82+.22*T(d*4)+.18*k(d*13+.23))};o.loft([[-.338,.156],[.008,.159],[.208,.14],[.87,.135],[1.353,.132],[1.622,.146],[1.673,.128],[1.676,0]],"aged",a,t?22:10,n);for(const h of[-1,1]){const d=y(i+e*.013,1.009,.687*h),f=y(i+e*.018,2.232,.08*h);r.rod(d,f,.088,.077,"aged",Z(yr,.63+.16*s()),t?11:6);const p=y(i+e*.021,2.135,.138*h);if(r.rod(p,p.clone().add(y(.004,.015,h*.061)),.033,.032,"steel",Ci,8),!t)continue;const u=d.clone().lerp(f,.072),m=d.clone().lerp(f,.126);r.rod(u,m,.095,.094,"steel",10064519,11);for(let g=0;g<4;g++){const v=s()*.65+.054,b=s()*U,x=y(T(b),.42*h*k(b),.9*k(b)),w=[v,v+.056,v+.157].map((z,S)=>d.clone().lerp(f,z).addScaledVector(x,.086-.009*z+S*.0014));r.tube(w,[7e-4,.004,1e-4],"aged",s()<.5?5850937:15850927,4)}}o.loft([[.012,.159],[.029,.171],[.117,.166],[.124,.158]],"steel",8487805,15);const c=r.frame(i+e*.022,Mi,0,N(0,0,-A/2*e));for(const h of[-1,1])if(c.loft([[h*.113,.131],[h*.15,.155],[h*.169,.123],[h*.173,.09]],"steel",11314583,17),t)for(let d=0;d<4;d++){const f=U*(d+.5)/4;c.ball(.12*T(f),h*.167,.119*k(f),.013,.011,.013,"steel",12826017,6)}if(!t)return;for(let h=0;h<3;h++){const d=s()*.49;H0(o,f=>{const p=U*f;return y(.155*k(p),1.047+h*.026+.019*k(p+d),.179*T(p))},.014,96,11243111,0)}for(let h=0;h<31;h++){const d=U*s(),f=s()*1.63,p=.03+s()*.52,u=.139+.007*k(d*6)+.011*T(d*3)+.005*k(2*d+f),m=Array.from({length:6},(g,v)=>{const b=d+v*.018+.007*k(v*1.3),x=u+.005*k(v+1);return y(x*k(b),f-v*p/5,x*T(b))});o.tube(m,[4e-4,.003,.005,.004,.002,3e-4],"aged",h%3?7430739:16114360,4)}const l=o.frame(0,1.681,0);for(const h of[.034,.06,.091])l.ring(0,.001,0,h,h*.87,.0018,"aged",9862234,19,4)}function X4(r,e){const t=r.frame(0,Mi,0,N(0,0,-A/2));for(const o of[-1,1]){_4(r,o,e);const a=t.frame(0,o*.441,0,o>0?0:N(A,0,0));if(a.loft([[-.009,.135],[-.004,.219],[.009,.226],[.062,.226],[.078,.208],[.081,.067]],"aged",yr,e?28:12),a.loft([[.012,.225],[.017,.234],[.045,.234],[.052,.225]],"steel",8485748,e?28:12),a.loft([[.082,.09],[.095,.143],[.152,.133],[.164,.086]],"aged",13151116,15),e)for(let n=0;n<6;n++){const c=U*n/6;a.ball(.152*T(c),.085,.152*k(c),.019,.009,.019,"steel",11840932,7),a.ball(.231*T(c),.031,.231*k(c),.009,.011,.009,"steel",11840932,6)}}if(t.loft([[-1.709,0],[-1.709,.074],[-1.69,.087],[-1.559,.089],[-1.106,.082],[-.507,.089],[.573,.091],[1.46,.097],[1.754,.091],[1.764,.084],[1.764,0]],"aged",13219222,e?17:9,(o,a,n)=>(n>0&&n<9&&(o.x+=.005*k(7*a+.3)),.911+.124*T(7*a))),t.cyl(0,0,0,.132,.896,"aged",10122066,21),e)H0(r,a=>{const n=a*21,c=n-15,l=U*(n-21),h=(c>0?.413-c*.329/6:-.412+.055*n)-.006*Math.sin(A*n),d=V(.158,K3,M(-.44,.43,c))+.003*k(2*l)+.001*k(9*l);return y(h,Mi-k(l)*d,T(l)*d)},.0274,1512,Ja);else{for(let o=0;o<15;o++){const a=o>=9?.196:.158;t.ring(0,-.384+o*.055,0,a,a,.031,"hemp",Z(Ja,.76+.162*T(o*5)),14,5)}t.cyl(0,0,0,.157,.887,"hemp",8545346,18)}const s=r.frame(1.643,Mi,0,N(-.419,0,0));s.beam(y(0,-.171,0),y(0,.41,0),.098,.103,"aged",yr),s.rod(y(-.063,.371,0),y(.337,.371,0),.044,.053,"aged",yr,13),s.rod(y(.046,.371,0),y(.078,.371,0),.057,.057,"steel",Ci,13),s.rod(y(.283,.371,0),y(.301,.371,0),.056,.057,"steel",Ci,13),s.rod(y(-.059,0,0),y(.071,0,0),.117,.116,"steel",7565155,12),s.rod(y(.1,.08,0),y(.1,-.138,0),.017,.014,"steel",Ci);const i=r.frame(-1.005,Mi,0,N(1.124,0,0));i.rod(y(0,-.169,0),y(0,.345,0),.049,.066,"aged",14663053,10),i.cyl(0,.235,0,.065,.055,"steel",7697778)}const Fs=.568;function K4(r,e){const t=r.frame(0,-qa,0),s=e?15:9,i=oe(551),o=.197,a=.166,n=l=>y(-.21*T(A*l),-.216+.216*k(A*l),0),c=e?36:12;t.tube(Array.from({length:c+1},(l,h)=>n(h/c)),.0113,"steel",Ci,e?9:5);for(const l of[-1,1])t.rod(y(.169*l,-.216,0),y(.225*l,-.216,0),.022,.018,"steel",Ci,9),t.ball(.225*l,-.216,0,.008,.022,.022,"steel",6446414,8),t.box(.2*l,-.241,0,.009,.128,.042,"steel",9736587,N(0,0,-l*.102));if(e){const l=r.frame(0,0,0);H0(l,d=>y(3e-4*k(d*13),d*(-qa+.064),.0013*k(d*8)),.0204,123,11703921);const h=t.frame(0,0,0,N(0,.413,0));h.tube([y(0,.098,0),y(0,.053,.018),y(0,.008,.024),y(0,-.02,.015),y(0,-.021,-.014),y(0,.002,-.027),y(0,.108,-.017),y(.019,.169,-.024)],.012,"hemp",Ja,9),H0(h,d=>y(.023*T(d*U*3.4),.036+.059*d,.024*k(d*U*3.4)),.0083,79,9926997,0)}else r.cyl(0,-qa/2,0,.021,qa,"hemp",Ja,6);t.cyl(0,-Fs+.016,0,.16,.021,"aged",7692363,s);for(let l=0;l<s;l++){const h=(l+.5)*U/s,d=A/s-.006,f=-.168-i()*.012,p=(F,P,L)=>y(k(h+F)*L,P,T(h+F)*L),u=p(-d,-Fs,a),m=p(d,-Fs,a),g=p(-d,f,o),v=p(d,f,o),b=Z(14792066,.742+i()*.531);if(t.panel(u,m,v,g,"aged",b),!e)continue;const x=p(-d,f+.003,o-.016),w=p(d,f+.003,o-.016),z=p(-d,-Fs,a-.016),S=p(d,-Fs,a-.016);t.panel(g,v,w,x,"aged",b,void 0,.016,1.43),t.panel(x,w,S,z,"aged",b,void 0,void 0,.61),t.panel(m,S,w,v,"aged",b,void 0,void 0,.57),t.panel(z,u,g,x,"aged",b,void 0,void 0,.58),t.panel(u,z,S,m,"aged",b,void 0,void 0,.66);const j=p(-d,f,o-.004),q=p(-d,-Fs,a-.0037);t.rod(j,q,.0035,.0035,"aged",8676169,5)}for(const l of[-.504,-.278,-.199]){const h=V(a,o,(l+Fs)/(Fs-.167)),d=l>-.2?.009:.018;if(t.loft([[l-d,h-.005],[l-d,h+.005],[l-d+.003,h+.01],[l+d,h+.012],[l+d+.002,h]],"steel",10986392,e?30:14),!(!e||l>-.2))for(let f=0;f<10;f++){const p=(f+.67)*U/10;t.ball(k(p)*(h+.011),l,T(p)*(h+.011),.009,.009,.009,"steel",14862498,6)}}e&&t.cyl(0,-.441,0,.159,.012,"steel",5402731,24)}const Ln=1.877,x1=9.81,Z4=new Os(0,0,0,"YXZ");function Z3(r,e){return e.setFromEuler(Z4.set(.014*k(2.697*r+.417)+.007*k(1.31*r),.171+.077*k(r*1.273),.021*k(2.56*r)+.014*T(.913*r)))}const ra=y(),Cn=y(),Dn=y(),J4=y(),eu=new Ae;function tu(r,e,t){const s=Math.floor(r/Ln),i=s*Ln,o=(h,d,f)=>{const p=2.387*h+.68;return f.set(.16*k(p),-qa-Fs,.16*T(p)).applyQuaternion(Z3(h*Ln+d,eu)).add(Yc)};function a(h){o(h,0,Cn),ra.subVectors(o(h,.002,J4),o(h,-.002,Dn)).multiplyScalar(250);const d=Cn.y-Ic,f=(ra.y+Math.sqrt(ra.y**2+2*x1*d))/x1;return Dn.copy(Cn).addScaledVector(ra,f),f}const n=r-i,c=a(s);t.visible=n<c,t.visible&&(t.position.copy(Cn).addScaledVector(ra,n),t.position.y-=.5*x1*n*n,t.scale.set(.008,.012+.017*n/c,.008),t.updateMatrixWorld(!0));const l=n>=c?n-c:Ln+n-a(s-1);e.set(Dn.x,Dn.z,l)}function su(r,e){const t=new L0;t.name="麻绳 · 木桶",t.position.copy(Yc),e.add(t);function s(h){const d=new $e,f=new $e;X4(d.frame(0,12,0),h),K4(f,h),h?ou(d.frame(0,12,0)):d.ring(0,12.532,0,1.498,1.498,.04,"hemp",10323815,41,5);const p=d.finish(r,e,"辘轳"+(h?" · 近":" · 远")),u=f.finish(r,t,"提梁桶"+(h?" · 近":" · 远"));return p.visible=u.visible=!h,m=>{p.visible=u.visible=m}}const i=s(!1),o=s(!0),a=new ft(new Hf(1,7,5),new Of({color:12642547}));a.name="井水 · 落滴",a.visible=!1,e.add(a);const n=r.uniforms.uDrip.value;let c=-1,l=!1;r.figures.push((h,d)=>{const f=r.cam.position.distanceToSquared(Yc)*h**2;d||(l=f<(r.quality<2?122:435)*(l?1.16:.873));const p=d?f<106:l;i(!p),o(p);const u=r.uniforms.uTime.value;u===c||f>1519||(c=u,Z3(u,t.quaternion),t.updateMatrixWorld(!0),tu(u,n,a))})}function J3(r){const e=oe(1663),t=r.shape("wellstone"),s=[12959660,12631477,13682349,12236717,11250085,13026487];function i(o,a,n,c,l,h,d=!1){const f=U/l,p=Array.from({length:l},(u,m)=>h+f*(m+.235*(e()-.5)));for(let u=0;u<l;u++){const m=p[u]+.0031,g=(u===l-1?p[0]+U:p[u+1])-.0031-m,v=n+.027*(e()-.5),b=c+(d?.045:.027)*(e()-.5),x=g*.5*(v+b),w=a+(e()-.5)*(d?.016:.029),z=Z(s[Math.floor(e()*s.length)],(d?.99:.89)*(.838+e()*.38)),S=.018+e()*.015,j=.035+e()*.027,q=[[o,S+.022,.54],[o+.011,S*.45,.72],[o+.041,0,.9],[(a+o)/2,-.003,.959],[w-j,.002,1],[w-.017,S*.46,1.02],[w,S+.018,1.13],[w+.002,S+.043,1.087]],F=[],P=[[0,0],[0,1],[1,1],[1,0]],L=Array.from({length:4},()=>.023+.071*e());for(let Q=0;Q<4;Q++){const[$,_]=P[Q],[C,G]=P[(Q+1)%4],I=Q%2?6:4;for(let Y=0;Y<=I;Y++){const J=Y/I,K=V(L[Q],1-L[(Q+1)%4],J),X=e()<.17;F.push({u:V($,C,K),v:V(_,G,K),scrape:X?.012+.041*e():e()*.008,sag:e()*.026-.013})}}const D=F.length,R=t.start;for(let Q=0;Q<q.length;Q++){const[$,_,C]=q[Q];for(let G=0;G<D;G++){const{u:I,v:Y,scrape:J,sag:K}=F[G],X=_+J*(Q>=4?1:.26)+.008*(e()-.5),ie=m+g*(I+(1-2*I)*X/x),se=V(v,b,Y)+(1-2*Y)*X,te=$+K*(Q<6?.72:.19)+(Q===5?-J*.54:Q===6?-J*.113:0);if(r.push(t,se*k(ie),te,se*T(ie),I,Y,z,C*(.9+.186*e())*(1-ee(.439,J*(Q===4?11:3)))),!Q)continue;const re=R+(Q-1)*D+G,ce=G<D-1?re+1:re-D+1;t.quad(re,ce,ce+D,re+D)}}const B=R+(q.length-1)*D,O=r.push(t,.5*(v+b)*k(m+.5*g),w+.004,.5*(v+b)*T(m+.5*g),.5,.5,z,1.02);for(let Q=0;Q<D;Q++)t.idx.push(O,B+Q,B+(Q+1)%D)}}i(-.017,.372,1.045,1.533,16,.014),i(.365,.692,1.044,1.481,17,.122),i(.682,1.048,1.035,1.536,19,.078,!0),r.cyl(0,.293,0,1.36,.835,"brick",5066820,32,1.334,!1),r.cyl(0,-1.02,0,1.158,2.54,"brick",4607043,32,1.103,!1),r.cyl(0,-2.28,0,1.14,.03,"metal",869969,32)}function ou(r){for(const s of[-1,1])H0(r,i=>{const o=U*i,a=.536+s*.023+.012*T(5*o)+.019*k(3*o),n=1.498+.007*T(13*o);return y(n*k(o),a,n*T(o))},.024,713,s===1?11442290:9864294,0);const e=r.frame(-.744,.532,1.308,-.516,0);H0(e,s=>y(s*.127-.064,.058*T(6*A*s),.032*k(6*A*s)),.019,93,12032631,0),H0(e,s=>y(-.058-.224*s+.004*k(6*s),.021-.226*s,.015+.041*s),.019,34,9862750,0),H0(e,s=>y(-.019+.19*s,-.029-.204*s,.019+.034*s),.018,29,10782311,0);const t=oe(1249);for(let s=0;s<13;s++){const i=.171+.013*(t()-.5);e.tube([y(i,-.221,.05),y(i+.024*t(),-.244,.042+.02*t()),y(i+.06*t(),-.262-t()*.031,.032+.031*t())],[.003,.002,7e-4],"hemp",Z(Ja,.63+.73*t()),4)}}const w1=6452585,ci=11570003,ji=5855319,xr=12296066,iu=9537657,au=.498;function k1(r){const e=new Ft(r);return t=>e.getPoint(t)}function nu(r){const e=oe(73465),t=k1([y(0,6.102,0),y(0,1.23,0),y(0,.38,0),y(-.014,.134,.011),y(-.09,.044,.033),y(-.192,.032,.021),y(-.262,.033,-.047),y(-.33,.029,-.031)]);H0(r,c=>c<.781?y(0,V(6.102,.38,c/.781),0):t((2+5*(c-.781)/.219)/7),.0259,628,9728593,0);const s=c=>{const l=-1.98-c*U*3.84,h=.117+.275*c;return y(-.251+k(l)*h*1.08+.022*k(l*3),.027+.018*M(.023,.81,c)+.013*T(1.93*l)+.049*M(.27,.09,H(l%U+1.41)),.042+h*T(l)*.797+.015*k(l*5))},i=k1([y(-.262,.033,-.047),y(-.33,.029,-.031),s(0),s(.009)]);H0(r,c=>i((1+c)/3),.0261,14,8675913,0),H0(r,s,.0261,537,8676937,0);const o=k1([s(.992),s(1),y(-.764,.046,.115),y(-.826,.039,.316),y(-1.127,.053,.409),y(-1.199,.047,.359)]);H0(r,c=>o((1+4*c)/5),.0258,81,8610888,0);const a=o(1);for(let c=0;c<19;c++){const l=a.clone().add(y(.018*e(),(e()-.5)*.038,.046*e()-.023)),h=.121*e()-.066;r.tube([l,l.clone().add(y(-.043,.013*e(),h*.6)),y(l.x-.044-.109*e(),.026*e()+.004,l.z+h-.056)],[.0057,.0027,6e-4],"hemp",Z(11834986,e()*.55+.49),4)}const n=r.frame(-1.028,.05,.381,N(0,.348,-A*.49));for(let c=-2;c<=2;c++)n.ring(0,.009*c,0,.027,.027,.0058,"hemp",6761495,14,4);r.box(0,6.225,.016,3.13,.218,.191,"aged",xr);for(let c=-3;c<=3;c++)r.frame(.043*c,6.234,0,N(0,0,A*.5)).ring(0,0,0,.157,.135,.024,"hemp",9007190,23,6)}function ed(r,e,t,s,i){const a=13*e(),n=[],c=[],l=e()>.73,h=.46*(e()-.5),d=.63*(e()-.5),f=Z(iu,.62+.38*e());for(let p=0;p<=10;p++){const u=p/10,m=a+11*u,g=1-u,v=y(u*h+s*(1.4*k(m)+.81*k(3*m))*(.37+g),-u*t,u*d+s*(2.36*T(m)+.54*T(m*4))*g);if(n.push(v),c.push(s*(.035+g**1.28*(.68+.64*e()))),p>1&&p<9&&e()>.53){const b=e()<.5?-1:1,x=t*(.091+e()*.19);r.tube([v,v.clone().add(y(.073*b,-.15*x,.049)),v.clone().add(y(.143*b,-x*.61,-.005)),v.clone().add(y(.14*b,-x,-.085))],[s*.44,s*.26,s*.131,.0017],"bark",f,4)}}if(r.tube(n,c,"bark",f,5),!!i){for(let p=1;p<=9;p++)if(!(p>4&&e()<.36))for(const u of[-1,1]){const m=n[p].clone().lerp(n[p-1],e()*.64),g=r.frame(m.x,m.y,m.z,N(e()-.88,A*e(),u*(e()+.61))),v=.034+e()*.074,b=l?9524266:e()<.3?8489796:5793839;g.patch("plain",Z(b,.486+e()*.38),3,6,(x,w,z)=>{z.set((x-.5)*v*Math.pow(k(A*w),.58)*(.78+.28*k(w*U*2)),-v*w,(k(A*w)*(.26-.14*H(x-.5))-.259*w*w)*v)},v,v,(x,w)=>.49+.496*w)}}}function ru(r){const e=oe(9229);nu(r),J3(r.frame(0,5.997,0,N(A,0,0))),r.cyl(0,6.704,0,1.122,.05,"fire",8572401,27);for(let t=0;t<18;t++){const s=t*U/18,i=r.frame(1.346*k(s),5.047,1.346*T(s),s);if(e()<.21)continue;const o=i.frame(.021,-.067,-.103),a=k(s)<.03||T(s)>.333;o.ball(0,0,0,.225,.093,.217,"moss",10005879,8);for(let n=0;n<3;n++)ed(o.frame((e()-.5)*.354,0,(e()-.5)*.19),e,(a?.224:.079)+(a?1.249:.061)*e()**2,.011+.019*e(),a&&n<2)}}function cu(r){const e=r.frame(0,0,0,A/6);e.loft([[-.199,.114],[-.114,.135],[.146,.14],[.209,.138]],"fire",16684612,6,(s,i,o)=>.49+.57*k(o*1.046));for(const s of[-1,1])e.cyl(0,.194*s,0,.175,.067,"steel",5720117,6,.183),e.cyl(0,.219*s,0,.187,.015,"bronze",ci,6),e.cyl(0,.231*s,0,.125,.076,"bronze",w1,6,.163);e.loft([[.199,.319],[.274,.173],[.364,.127],[.411,.045],[.432,0]],"steel",w1,6,(s,i,o)=>(o||(s.y+=.023),.61+.423*k(o*.85))),e.cyl(0,.282,0,.167,.027,"bronze",ci,6),e.cyl(0,-.267,0,.087,.129,"bronze",7689529,8,.139),e.ball(0,-.331,0,.061,.064,.061,"bronze",ci,8);for(let s=0;s<6;s++){const i=e.frame(0,0,0,s*A/3);i.cyl(0,0,.142,.017,.398,"bronze",ji,5),i.cyl(0,-.274,.144,.018,.135,"bronze",w1,4,.031),i.rod(y(0,.246,.322),y(0,.354,.113),.011,.024,"bronze",ci,4),i.ball(0,.24,.308,.024,.024,.024,"bronze",ci,6);const o=i.frame(0,0,0,A/6);for(const a of[-1,1])o.box(0,.111*a,.124,.14,.012,.011,"bronze",7358499);o.box(0,-.004,.124,.062,.062,.008,"bronze",5918531,N(0,0,A/4)),o.box(0,-.004,.131,.04,.04,.007,"bright",15377473,N(0,0,A/4))}r.frame(0,.466,0,N(A/2,0,0)).ring(0,0,0,.071,.071,.015,"bronze",ci,13,5);for(let s=0;s<6;s++)r.frame(0,.562+s*.068,0,N(A/2,0,s*A/2)).ring(0,0,0,.025,.044,.0087,"steel",ji,10,4)}function lu(r,e){const t=e;cu(r);const s=t<0?2.24:2.75;r.box(0,.966,.52,.174,.146,1.237,"aged",xr),r.cyl(0,.96,-.014,.087,.251,"steel",ji,9),r.beam(y(0,.78,.26),y(0,.182,.843),.111,.133,"aged",xr);const i=r.frame(0,.032,.874);i.loft([[-s,.137],[-.246,.128],[.989,.152],[1.332,.167],[1.411,.132],[1.422,.001]],"aged",xr,11,(o,a,n)=>.49+.36*k(2*a+3)**2+.07*n);for(let o=0;o<4;o++)i.cyl(0,.907+o*.041,0,.182,.036,"hemp",9334857,11);i.cyl(0,1.31,0,.176,.118,"steel",ji,12);for(let o=0;o<7;o++)i.cyl(0,-.238-.046*o,0,.139,.042,"hemp",8611654,12);r.box(0,.964,.108,.188,.163,.056,"steel",ji),r.box(0,.964,.66,.197,.167,.067,"steel",ji),t<0&&r.beam(y(.813,-1.411,.861),y(0,.705,.82),.146,.136,"aged",9009506)}function g2(r,e,t){const s=e;for(let i=0;i<8;i++){const o=r.frame(0,0,0,2.47*i),a=(.427+.336*t())*s,n=.698+t()*.588,c=l=>y(.026*k(l*4),l*a*(n-.855*l),l**1.32*a);o.tube([c(0),c(.25),c(.5),c(.76),c(1)],[.006,.005,.0037,.0029,.001],"plain",6911556,3);for(const l of[-1,1])for(let h=1;h<9;h++){const d=(h+.54+.14*l)*.105,f=(.431-.324*d)*a,p=c(d),m=c(d+.141).clone().add(y(f*l,.032,.044)),g=Z(h<4?5992760:6782534,.43+.41*d),v=c(d+.069);o.panel(p,m,m.clone().add(y(-.029*l,.005,.021)),v,"plain",g)}}}function hu(r,e){const t=oe(104568);ru(r.frame(0,au,8.07));for(const[o,a,n]of[[-2.36,1.677,9.478],[2.577,2.796,8.916]])lu(r.frame(o,a,n,o>0?.123:-.306),o<0?-1:1),e.disk(o,n+.85,.248,a-2.16,3.49);for(let o=0;o<51;o++){const a=t()*10-5,n=.497+t()*1.17,c=10.974+t()*.73,l=.395+t()**1.19*(1.15+1.85*H(a))+.168*k(1.75*a),h=t()*.746,d=r.frame(a,l,c,N(t()*.16,.783+t()*.47,t()*.24-.15));if(d.loft([[-n*.93,n*.18],[-n*.486,n*.803,n*.66],[0,n*.82,n*.866],[n*.433,n*.561,n*.781,h*.47],[n*.62,n*.265,n*.574,h*.63],[n*.651,0,0,h*.67]],"karst",Z(10003123,.56+t()*.5),7,(f,p,u)=>(f.y+=.056*k(3*p+u),.21+.185*u)),l<2.55&&e.disk(a,c,.756*n,-.5,l+.48*n+.5),t()<.33){const f=d.point(0,.552*n,-.38*n);g2(r.frame(f.x,f.y,f.z),.73,t)}}for(let o=0;o<45;o++){const a=t()*9.46-4.73,n=5.97+t()*.533,c=r.frame(a,n,10.904-.58*t());ed(c,t,.84+t()**1.41*4.45,.066+t()*.123,o%3!==1)}const s=r.frame(2.364,e.floor(2.364,7.85)-.022,7.85,.173);oi(s,0,0,0,.352,.624,!0),e.disk(2.364,7.85,.356,s.at.y,.625);const i=r.frame(2.64,e.floor(2.64,6.76)-.055,6.76,-.443);ta(i,0,0,0,.82,.739,.64),e.box(2.64,6.76,i.at.y,.846,.683,.752,-.443);for(const o of[-1,1])for(let a=0;a<17;a++){const n=o*(2.74+t()**.866*1.55),c=.11+t()*10.45;n<0&&H(c-5.4)<1.36&&n>-3.68||g2(r.frame(n,e.floor(n,c)-.08,c),.41+t()*.68,t)}}function v2(r,e,t,s,i,o,a,n=!1){const c=i>1.5?5:2,l=r.frame(e,t,s,N(n?A:0,a()*U,0)),h=o*.711,d=Z(a()>.57?11313545:10921629,.652+.51*a());for(let f=0;f<c;f++){const p=f?k(f*2.367):0,u=l.frame(p*h,0,f?T(f*2.367)*.39*h:0),m=f?(a()*.693+.238)*i:i,g=h*(f?.27+.31*a():1),v=a()*.406-.221,b=a()*U;u.loft([[-m,.004],[-m*.918,g*.119,g*.128],[-m*.57,g*.437,g*.511,g*v],[-.241*m,g*.571,g*.842,g*v],[0,g*.811],[.88,g*1.619,g*1.188]],"flowstone",d,f?5:11,(x,w,z)=>{const S=1+.154*k(4*w+b+z*.059)+.095*k(3*w+z*.77+b);return x.x*=S,x.z*=S,x.y+=.087*ee(m,1)*k(b+z*2+w)*(z*.28),(.739+.338*S*S)*(1-z*.137)})}}function du(r,e,t,s,i,o){const a=r.frame(e,t-.078,s,U*o()),n=o()<.63;for(let c=0;c<13;c++){const l=o()*.487,h=o()**1.63*i*(1.27-l)+.078,d=c*2.398,f=a.frame(T(d)*l,.009,k(d)*l,N(k(d)*l*1.89,.12*o(),-T(d)*l*1.83)),p=Z(n?5353402:3573181,o()*.77+.302),u=.023+h*(.073+.137*o()),m=.122+.141*o(),g=.46*o(),v=y(g*u,h,-.27*u),b=(x,w)=>y(u*k(x)*(1.133-.231*w),w*h*(1-m+.077*k(x*2+.31)),u*T(x)*(.914-.116*w));for(let x=0;x<6;x++){const w=x*A/3,z=w+A/3,S=b(w,1),j=b(z,1);f.panel(b(w,-.109),b(z,-.109),j,S,"geode",p,u,h,.421+.357*o()),f.panel(S,j,v,v.clone().lerp(S,.001),"geode",p,u,u,.74+.856*o())}}}function fu(r,e,t){const s=oe(9083),i=[],o=[];for(let l=0;l<436;l++){const h=l<143,d=l<40,f=s()*U,p=d?1.05+s()*.42:2.45*Math.sqrt(s()),u=h?k(f)*p:12*(s()-.5),m=h?8.07+T(f)*p:s()*48-53.3,g=t.floor(u,m),v=s(),b=s();i.push(u,d?g+.016:g+.293+s()*4.73,m),o.push(v,b,d?1:0,h?1:0),d&&(i.push(u,g+.017,m),o.push(v,b,2,1))}const a=new Kt;a.setAttribute("position",new a0(i,3)),a.setAttribute("seed",new a0(o,4));const n=new Te({name:"石隙 · 凝露",uniforms:r.uniforms,transparent:!0,blending:r3,depthWrite:!1,vertexShader:`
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
    }`}),c=new c3(a,n);c.name="井下 · 浮尘与檐滴",c.renderOrder=8,e.add(c)}const b2=(r,e)=>-.33+M(-37,7,e)*.18,As=r=>2.7*k((r-4)*.215)*M(2,-8,r)*M(-45,-24,r),y2=r=>Math.exp(-r*r),Wo=r=>5.76+y2((r+44)/10)*8+y2((r+19)/8)*5+1.2*k(.38*r),_c=(r,e)=>H(r-As(e));function Y0(r,e){const t=_c(r,e),s=Wo(e),i=Dt(r*.26,e*.27)*.57+Pe(r*.94,e*.97)*.057,o=1-M(1.9,4.91,t);let a=i+.52-M(-.35,-14.4,e)*.43-.12*M(-26,-40,e);const n=H(r-(k(e*.189)*2.4+2.81)),c=M(-56,-43,e)*M(4,-4,e),l=1-M(5.5,9.6,ae(r,e+45.88)),h=1-M(2.76,6.36,ae(r,e-6.31)),d=1-M(2.13,4.1,ae(r-9,e+20.41));a-=c*(1-M(.3,3.17,n))*1.2,a-=M(-24,-39,e)*(1-l)*1.34,a=V(a,.044+Pe(.4*r,.44*e)*.058,o*.58),a=V(a,.064+.11*Dt(.28*r,.28*e),l),a=V(a,.086,d),a=V(a,.498,h);const f=V(a,W(a,.016),1-M(1.87,3.3,t)),p=M(.76,1.16,t/s);return f+(1.22+Pe(r,e))*p+M(10,15,e)*3.25+M(-54,-60,e)*3.31}function pu(r,e,t){const s=new Ll;s.floor=Y0,s.water=b2,s.limit=(u,m)=>m>-55.68&&m<10.87&&_c(u,m)<Wo(m)-.95,s.terrain=(u,m)=>s.limit(u,m)?Y0(u,m):19;const i=oe(790772),o=new $e(0),a=new $e(0),n=new $e(0),c=new wo,l=120,h=264;o.patch("shoal",12436670,l,h,(u,m,g)=>{const v=V(-19,19,u),b=V(-61,14,m);g.set(v,Y0(v,b),b)},38,75,(u,m)=>.72+.28*Pe(u*24,m*50),!0);for(let u=0;u<=h;u++)for(let m=0;m<=l;m++){const g=V(-19,19,m/l),v=V(-61,14,u/h),b=b2(g,v),x=c.vertex(g,b,v,W(0,b-Y0(g,v)),1);u&&m&&c.quad(x-l-2,x-1,x,x-l-1)}Qs(c.geometry(),new Te({vertexShader:Y3,fragmentShader:X3,uniforms:{...r.uniforms,uPools:{value:Dl},tNormal:{value:r.maps["gravel.nor"]}},side:nt}),t,0),o.patch("karst",10988996,74,177,(u,m,g)=>{const v=.02+u*A,b=V(-62,14,m),x=Dt(k(v)*6+T(v)*3,b*.23)*1.2+Pe(v*8,b*1.6)*.49,w=Wo(b)+.64+x;g.set(As(b)+w*T(v),-3+(w*.71+4.7+x)*k(v),b)},37,76,(u,m)=>.53+.35*Pe(u*28,m*31));for(const u of[-59,13])o.box(0,3.35,u,39,16,4,"karst",7567752);const d=Array.from({length:4},(u,m)=>x4(m+384,2)),f=Array.from({length:4},()=>[]),p=(u,m,g,v,b,x)=>f[me(i()*4)].push(new Tt().compose(y(u,m,g),N(.21*i(),i()*U,.316*(i()-.5)),y(v,b,x)));for(let u=0;u<485;u++){const m=i()*69-56.91,g=i()>.5?1:-1,v=Wo(m),b=As(m)+g*(v+.35+i()),x=.41+i()**2*5.1,w=.44+i()*1.77;p(b,Y0(b,m)-.5+x*.54,m,w,x,w*(1+i()))}for(let u=0;u<634;u++){const m=i()*69-57.3,g=As(m)+(i()-.5)*2*Wo(m),v=i()*.57+.051,b=Y0(g,m);_c(g,m)<2.9||ae(g-8.9,m+20.3)<1.89||ae(g,m+45)<6||p(g,b-.03,m,v,v*(.29+i()*.55),v*.9)}for(const[u,m]of f.entries()){const g=new xo(d[u],i1(r,"karst"),m.length);m.forEach((v,b)=>{g.setMatrixAt(b,v),s.sight.add(d[u],v)}),e.add(g)}for(let u=0;u<450;u++){const m=V(-54,10,i()),g=Wo(m),v=i()-.5,b=As(m)+v*g*1.48,x=-2+(g*.71+4.9)*tt(1-v*v*1.83);if(ae(b,m-8)<1.41)continue;const w=.21+i()**2*3.72,S=H(v)>.234?w:ee(w,x-Y0(b,m)-3.23);S>.237&&v2(o,b,x,m,S,.238+i()*.598,i),i()<.095&&H(v)>.37&&v2(o,b,Y0(b,m)-.051,m,w*.649,.243+i()*.37,i,!0)}for(let u=0;u<41;u++){const m=i()*61-54,g=u%2?1:-1,v=As(m)+g*Wo(m)*(.688+i()*.139),b=Y0(v,m);du(a,v,b,m,u%4===1?1.542:.836,i)}for(const[u,m,g]of[[-.3,5.45,4.36],[-25.34,6.12,4.91],[-38.56,7.04,6.49],[-50.54,8,5.11]]){const v=n.frame(As(u),Y0(As(u),u)-.32,u);q4(v,s,m,g,u)}for(let u=0;u<35;u++){const m=-5-u*.779,g=As(m),v=Y0(g,m),b=.21*k(m*.25),x=n.frame(g,v-.121,m,b);for(const w of[-1,1]){if(i()<.18)continue;const z=.063*i(),S=x.point(w*.62,.158,0);x.box(w*.62,-.012,0,1.196,.349,.72,"slab",Z(9869448,.74+i()*.65),N(.025*i(),z,w*i()*.039)),s.tread(S.x,S.z,S.y,1.196,.72,b+z)}}return s.finish=(u,m)=>{const g=s.support(u,m);return ae(u,m+50.96)<2.406?W(g,.142):ae(u+2.3,m-5.4)<1.106?W(g,.551):g},hu(n,s),fu(r,e,s),A4(n,s),o.finish(r,e,"暗河 · 钟乳石"),a.finish(r,e,"水晶"),n.finish(r,e,"井下遗迹"),s}function td(r,e,t,s,i){const o=e.frame(0,0,0,0,0),a=s/2,n=i/2;e.box(0,0,0,s,i,.103,"aged",12493947);for(const d of[-1,1]){e.box(0,d*n,.046,s+.078,.048,.097,"dark",13940888),e.box(d*a,0,.046,.048,i+.047,.097,"dark",13940888),o.box(0,d*(n-.033),.072,s-.075,.012,.018,"glint",12231018),o.box(d*(a-.034),0,.072,.012,i-.053,.019,"glint",11373649);for(const f of[-1,1]){const p=o.frame(d*(a-.027),f*(n-.026),.091);p.box(0,0,0,.104,.106,.022,"steel",7889473),p.box(-d*.064,0,-.004,.176,.055,.021,"steel",9795400),p.box(0,-f*.044,-.004,.064,.127,.021,"steel",10323539);for(const u of[0,.112])p.ball(-d*u,0,.012,.014,.014,.011,"glint",Xe,6)}}if(typeof document>"u")return;const c="匾 · "+t;if(!r.maps[c]){const d=document.createElement("canvas");d.width=1440,d.height=Math.round(1440*i/s);const f=d.getContext("2d"),p=d.width,u=d.height,m=new Nf(d);m.colorSpace=xl,m.anisotropy=8;const g=()=>{f.globalCompositeOperation="source-over",f.fillStyle="#2b2116",f.fillRect(0,0,p,u),f.save(),f.globalAlpha=.49,f.translate(0,u),f.rotate(-A/2),f.drawImage(r.maps.wood.image,0,0,u,p),f.restore();const v=oe(772319),b=f.createLinearGradient(0,0,0,u);b.addColorStop(0,"#ffd985"),b.addColorStop(.33,"#c39a62"),b.addColorStop(.55,"#ffdd99"),b.addColorStop(1,"#a77942"),f.textBaseline="middle",f.textAlign="center";const x=p*.82/t.length;f.font=Math.min(x*.98,u*.783)+"px Shan, STKaiti, KaiTi, serif";for(const[w,z]of[...t].entries()){const S=.09*p+(w+.5)*x,j=u*(.52+.024*v());f.lineWidth=10,f.strokeStyle="#241507",f.strokeText(z,S+2,j+3),f.fillStyle=b,f.fillText(z,S,j)}f.lineWidth=3.1,f.strokeStyle="#c59c5a";for(const w of[-1,1])f.save(),f.translate(w>0?p*.937:p*.063,u*.5),f.rotate(A/4),f.strokeRect(-u*.044,-u*.044,u*.088,u*.088),f.fillRect(-u*.018,-u*.018,u*.036,u*.036),f.restore();for(let w=0;w<25639;w++)f.fillStyle=v()<.56?"#170c0644":"#c7974d1d",f.fillRect(v()*p,v()*u,v()**4*14+.5,v()*2);m.needsUpdate=!0};g(),document.fonts.load("176px Shan",t).then(g).catch(()=>{}),r.maps[c]=m,r.maps[c+".nor"]=r.maps["wood.nor"],Vc[c]={map:c,normal:.28,gloss:.22,brightness:1.72}}const l=a-.022,h=n-.021;o.panel(y(-l,-h,.06),y(l,-h,.06),y(l,h,.06),y(-l,h,.06),c,16777215,1,1)}const uu=`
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
}`,s0=y(-.038,-.086,.006),en=y(.038,-.086,.006),r0=["L","R"],dt=r=>r==="L"?-1:1,mu={linen:0,fiber:0,binding:.5,leather:1,skin:2,head:3,metal:4,hair:5,bamboo:6,shine:7,eye:8,coal:9,face16:10,iris:11,hand16:12,shirt:13,shirtBack:14,hemFront:15,hemBack:16,sleeve:17,trouser:18,wrap:19,hide:20,shoe:21,knotband:22,cord:23,combed:24,lashes:25,fringe:26,enamel:27,ivory:28,blackSilk:29,mist:30,scarlet:31,jade:32,gilt:33,silk:34,ironwork:35,pelt:36,bronze:37,lid:38};class sd{constructor(e){this.role=e,this.hero=e==="hero",this.court=e==="guide"||e==="stranger",this.woman=["vendor","elder"].includes(e),this.old=e==="elder"||e==="smith",this.masked=e==="bandit"||e==="stranger",this.loose=this.hero||this.woman||this.court,this.joint("root",null,0,0,0),this.joint("hip","root",0,.972,0),this.joint("body","hip",0,.147,0),this.joint("neck","body",0,.389,0),this.joint("head","neck",0,this.hero?.077:.076,0),this.joint("knot","head",0,this.hero?.181:.17,this.hero?.077:.087),this.joint("knotEnd","knot",0,-.117,.071),this.joint("back","hip",0,.132,.116),this.joint("backEnd","back",0,-.334,.048),this.hero?this.joint("strap","hip",.059,.147,-.148):this.joint("strap","hip",.133,.151,.087),this.joint("scabbard","body",.163,.395,.157,N(-.139,0,-.468)),this.joint("weapon","scabbard",0,.144,0),this.joint("tassel","weapon",.006,.162,0),this.hero&&this.joint("charm","body",-.097,.002,-.133,N(0,.558));for(const t of r0){const s=dt(t);this.joint("thigh"+t,"hip",s*.104,-.013,0),this.joint("shin"+t,"thigh"+t,0,-.43,-.019),this.joint("foot"+t,"shin"+t,0,-.424,.019),this.joint("cap"+t,"body",s*.188,.332,0),this.joint("sleeve"+t,"body",s*.188,.332,0),this.joint("upper"+t,"body",s*.188,.332,0),this.joint("fore"+t,"upper"+t,0,-.303,.001),this.joint("hand"+t,"fore"+t,0,-.266,0),this.hero||(this.joint("robe"+t,"hip",s*.122,.105,0),this.joint("robeEnd"+t,"robe"+t,s*.029,-.333,0))}}role;morphs=new Map;joints=new Map;ids=new Map;geo=new wo;surfaces=[];indices=[];weights=[];hero;woman;court;masked;old;loose;joint(e,t,s,i,o,a=0){const n=t?this.joints.get(t):null,c=y(s,i,o),l=Ni(a),h=n?c.clone().applyQuaternion(n.world).add(n.pos):c.clone(),d=n?n.world.clone().multiply(l):l.clone(),f={id:e,parent:t,at:c,rot:l,pos:h,world:d};this.ids.set(e,this.joints.size),this.joints.set(e,f)}piece(e,t,s){const i=this.joints.get(e),o=this.ids.get(e),a=new $e(0);t(a);const n=y();for(const{s:c,key:l}of a.buckets.values()){const h=this.geo.start,d=mu[l];if(d===void 0)throw Error("未知角色材质 "+l);for(let f=0;f<c.p.length;f+=3){n.fromArray(c.p,f);const p=s?.(n);let u=o,m=0;p&&(u=this.ids.get(p[0]),m=E(p[1])),this.indices.push(o,u,0,0),this.weights.push(1-m,m,0,0),n.applyQuaternion(i.world).add(i.pos),this.geo.p.push(n.x,n.y,n.z),this.geo.c.push(c.c[f],c.c[f+1],c.c[f+2]),this.surfaces.push(d)}for(const f of c.uv)this.geo.uv.push(f);for(const f of c.idx)this.geo.idx.push(h+f)}}finish(){const e=this.geo.geometry(),t=e.getAttribute("normal"),s=e.index.array,i=t.array;for(let a=0;a<s.length;a+=3){const n=s[a]*3,c=s[a+1]*3,l=s[a+2]*3;i[n]||i[n+1]||i[n+2]||o(n,c,l),i[c]||i[c+1]||i[c+2]||o(c,n,l),i[l]||i[l+1]||i[l+2]||o(l,c,n)}function o(a,n,c){const l=i[n]||i[n+1]||i[n+2]?n:c;i[a]=i[l],i[a+1]=i[l+1],i[a+2]=i[l+2]}if(this.morphs.size){const a=new Float32Array(this.geo.start*4);for(const[n,c]of this.morphs)a.set(c,n*4);e.setAttribute("gesture",gt(a,4))}return e.setAttribute("surface",gt(this.surfaces,1)),e.setAttribute("skinIndex",new wl(this.indices,4)),e.setAttribute("skinWeight",gt(this.weights,4)),{g:e,bones:Array.from(this.joints.values())}}}const Rl=`attribute float surface; varying float vSurface,vKnuckle,vPad; varying vec3 vBind;
`+Pi.replace("vUv=uv;","vUv=uv;vSurface=surface;vBind=position;vKnuckle=0.;vPad=0.;"),gu=`
attribute vec4 gesture;
uniform float uBlink,uSpeak,uSeal;
uniform vec2 uGrasp,uPresent;
uniform vec3 uMuscle,uWisps;
uniform vec4 uFace;
uniform highp sampler2D tDeform;
vec3 motion(int i){
  return texelFetch(tDeform,ivec2(i&511,i>>9),0).xyz*255.-128.;
}
`+Rl.replace("vec3 transformed=position;",`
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
 if(surface>25.5&&surface<26.5)transformed+=uWisps*uv.y*uv.y*(.73+.24*sin(position.x*337.+position.z*210.));`),od=At+os+`
varying vec3 vPos,vNormal,vTint,vBind;
varying vec2 vUv;
varying float vSurface,vKnuckle,vPad;
uniform sampler2D tCloth,tGrain,tFace,tHide,tHideN,tWeave,tAttire,tPalm;
uniform vec4 uGear,uFace;uniform vec3 uCornea;uniform vec3 uKnot;uniform vec2 uFocus;uniform vec3 uMuscle;
uniform float uStrike,uFade,uBlink,uSteel,uIndex,uSpeak;
uniform vec4 uWeld,uLeaf;
${uu}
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
`;function vu(r,e,t,s,i){const o=new Te({uniforms:{...r.uniforms,tCloth:{value:r.maps.cloth},tGrain:{value:r.maps["cloth.nor"]},tHide:{value:r.maps.wood},tHideN:{value:r.maps["wood.nor"]},tFace:{value:(s>3?r.maps.wanderers:r.maps.faces)||r.maps.lime},tWeave:{value:s>=2?r.maps.brocade:r.maps.homespun},tAttire:{value:r.maps.clothkit},tPalm:{value:r.maps.dermis},uGear:{value:new Ct(0,0,0,0)},uKnot:{value:y()},tDeform:{value:Vf},uFace:{value:new Ct(0,0,0,0)},uGrasp:{value:new Lt},uPresent:{value:new Lt},uFocus:{value:new Lt},uCornea:{value:y(-.271,.215,.92)},uMuscle:{value:y()},uWisps:{value:y()},uSeal:{value:0},uLeaf:{value:new Ct},uWeld:{value:new Ct(0,0,0,0)},uSpeak:{value:0},uStrike:{value:0},uFade:{value:1},uBlink:{value:0},uSteel:{value:0},uRiver:{value:0},uIndex:{value:s}},vertexShader:t.g.hasAttribute("gesture")?gu:Rl,fragmentShader:od,vertexColors:!0,side:nt,name:"人物 · "+i}),a=new l3(t.g,o);a.name=i;const n={};for(const{id:c,parent:l,at:h,rot:d}of t.bones){const f=new Qf;f.name=c,f.position.copy(h),f.quaternion.copy(d),f.rotation.order="YXZ",n[c]=f,l?n[l].add(f):a.add(f)}if(a.bind(new $f(Object.values(n))),a.boundingSphere=new t1(y(0,.91,0),2.64),a.layers.enable(1),s===0){const c=y(),l=y(),h=y(),d=new Ae,f=o.uniforms.uCornea.value;a.onBeforeRender=(p,u,m)=>{if(u.overrideMaterial||!(m instanceof mn)||(c.setFromMatrixPosition(n.head.matrixWorld),h.setFromMatrixPosition(m.matrixWorld).sub(c),h.lengthSq()>96))return;h.normalize();const g=o.uniforms,v=!!o.defines?.STAGE,b=v?1:Math.min(1,g.uSun.value);l.copy(v?g.keyDir.value:g.uLight.value);const x=l.dot(h);d.setFromRotationMatrix(n.head.matrixWorld).invert(),l.addScaledVector(h,.91).normalize().applyQuaternion(d),f.set(E(-.671*l.x,-.631,.631),E(.704*l.y,-.124,.553),(.56+.49*b)*(.416+.584*M(-.8,.49,x)))}}return e.add(a),{model:a,bones:n,mat:o}}function bu(r,e){const t=r.geometry,s=r.skeleton,i=t.getAttribute("skinIndex"),o=new L0;o.name="照水 · 剑柄";const a=t.getIndex(),n=e.uniforms,c=new Te({uniforms:{...n,uRiver:{value:1},uSteel:{value:.37},uWeld:{value:new Ct},uStrike:{value:0},uFade:{value:1},uKnot:{value:y()},uLeaf:{value:new Ct}},vertexShader:Rl,fragmentShader:od,vertexColors:!0,side:nt,name:"照水 · 铭文"}),l=s.bones.findIndex(h=>h.name==="weapon");for(const h of["weapon","tassel"]){const d=s.bones.findIndex(m=>m.name===h),f=[];for(let m=0;m<a.count;m+=3)i.getX(a.getX(m))===d&&f.push(a.getX(m),a.getX(m+1),a.getX(m+2));const p=new Kt;for(const m of["position","normal","color","surface","uv"])p.setAttribute(m,t.getAttribute(m));p.setIndex(f);const u=new ft(p,c);u.name=h,u.matrixAutoUpdate=!1,u.matrix.copy(s.boneInverses[l]),u.layers.enable(1),o.add(u)}return o.position.set(0,1.468,0),{root:o,mat:c}}const Rn=vo.find(r=>r.type===3),r1=new $e().frame(Rn.x,Rn.y,Rn.z,Rn.rot).frame(2.47,0,4.02,.24),id=N(.081),F0=r1.point(.016,1.1295,0),x2=r1.point(-.232,1.114,0),_o=r1.point(-.671,1.131,.367),yu=y(0,-.151,-.362).applyQuaternion(id).add(s0),Br=r1.point(1.016,1.1295,0).sub(F0).normalize();function xu(r,e){const t=new $e;t.box(0,-.0145,0,.546,.029,.085,"light",16682293);const s=t.finish(r,e,"炉边 · 红铁");return s.position.copy(F0),s.rotation.y=Math.atan2(-Br.z,Br.x),s}function wu(r){const e=new $e,t=e.frame(s0.x,s0.y,s0.z,id),s=5392705,i=8419702;t.rod(y(0,0,.156),y(0,0,-.443),.019,.024,"aged",13012820,12),t.rod(y(0,0,-.232),y(0,0,-.333),.024,.032,"metal",s,10);for(let a=0;a<11;a++){const n=-.139+a*.026;t.rod(y(0,0,n),y(0,0,n+.025),.0215,.0201,"dark",Z(14067325,1+.13*T(a*4)),9)}t.rod(y(0,0,.125),y(0,0,.142),.023,.024,"metal",i,10);const o=t.frame(0,0,-.362);return o.loft([[-.151,.071,.073],[-.146,.076,.079],[-.119,.076,.079],[-.083,.065,.071],[0,.061,.068],[.047,.069,.07],[.094,.058,.062],[.121,.041,.05],[.125,.039,.048]],"steel",s,8),o.cyl(0,-.145,0,.075,.012,"metal",i,8),o.cyl(0,.121,0,.046,.012,"metal",i,8),o.rod(y(0,0,-.081),y(0,0,-.088),.019,.017,"steel",11567445,8),e.finish(r.r,r.b.handR,"林家锻锤")}function ku(r){const e=y(-.232,1.114,0),t=y(-.439,.017,.367),s=y(t.z,0,-t.x).normalize();for(const o of[1,-1]){const a=(n,c,l)=>e.clone().addScaledVector(t,n).addScaledVector(s,o*c).add(y(0,o*l,0));r.tube([a(0,0,.017),a(.095,.009,.027),a(.17,0,.015),a(.225,0,.005),a(.41,-.026,0),a(.83,-.017,0),a(1.167,-.016,0)],[.014,.018,.014,.019,.012,.011,.009],"steel",5722706,7)}const i=e.clone().addScaledVector(t,.225);r.cyl(i.x,i.y,i.z,.013,.059,"metal",8680290,7)}const ko=()=>y(),sa=()=>new Ae,Fo=ko(),z1=ko(),Ur=ko(),S1=ko(),Gr=ko(),ca=ko(),w2=ko(),M1=ko(),Vn=sa(),j1=sa(),k2=sa(),z2=sa(),q1=sa(),S2=sa();function tn(r,e,t,s,i,o){const a=r.b,n=e?a.upperR:a.upperL,c=e?a.foreR:a.foreL,l=e?a.handR:a.handL,h=e?1:-1;z2.copy(a.hip.quaternion).multiply(a.body.quaternion),S2.copy(z2).invert(),z1.copy(t).sub(a.hip.position).applyQuaternion(q1.copy(a.hip.quaternion).invert()).sub(a.body.position).applyQuaternion(q1.copy(a.body.quaternion).invert()).sub(n.position);const d=c.position.length(),f=l.position.length(),p=E(z1.length(),.071,d+f-1e-5);ca.copy(z1).normalize(),S1.set(h*(.84-o*.43),-.81+o*.31,.99-o*.6),w2.copy(S1).addScaledVector(ca,-ca.dot(S1)).normalize();const u=(p*p+d*d-f*f)/(2*p);M1.copy(ca).multiplyScalar(u).addScaledVector(w2,tt(W(0,d*d-u*u))),Ur.copy(ca).multiplyScalar(p).sub(M1),Vn.setFromUnitVectors(Gr.copy(c.position).normalize(),M1.normalize()),j1.setFromUnitVectors(Gr.copy(l.position).normalize(),Ur.normalize().applyQuaternion(q1.copy(Vn).invert())),k2.copy(Vn).multiply(j1).invert().multiply(S2).multiply(s),n.quaternion.slerp(Vn,i),c.quaternion.slerp(j1,i),l.quaternion.slerp(k2,i)}const Di=.48;function ad(r){const e=E((r-.226)/.264),t=e*e*(1.32-.32*e);return .38*(1-M(0,.214,r))+t*(1-.62*M(.523,1,r))}function nd(r){const e=r.phase,t=r.workWeight,s=ad(e),i=E((e-.283)/(Di-.283)),o=.091*k(A*E((e-.48)/.117)),a=.49*(1-M(0,.247,e)),n=1-i*i+o+M(.563,1,e)*.51-a,c=.101*k(A*n),l=r.b;r.model.updateWorldMatrix(!0,!1);const h=N(n*1.343-.081,.032*s-.135*n,c),d=r.model.worldToLocal(F0.clone());Fo.copy(d).sub(Gr.copy(yu).applyQuaternion(N(-.081,.032*s)));const f=Ur.set(.283,1.685,-.327);Fo.lerp(f,n),Fo.z-=.162*k(A*n),Fo.x+=.041*k(A*n),tn(r,!0,Fo,h,t,n);const p=Math.atan2(_o.x-x2.x,_o.z-x2.z)+r.yaw,u=N(-.031,p,.13);Fo.copy(r.model.worldToLocal(Ur.copy(_o))).sub(Gr.copy(en).applyQuaternion(u)),tn(r,!1,Fo,u,t,0);const m=r.mat.uniforms;m.uGrasp.value.set(.994,V(.18,.917,t)),m.uMuscle.value.set(t*(.18+.48*s),1-l.foreR.quaternion.w**6,1-l.foreL.quaternion.w**6),m.uFocus.value.set(.0044*t,-.008*t)}const zu=`
varying vec3 worldEntry,localEye;
void main(){
   localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   worldEntry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Su=`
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
}`;function Mu(r,e){if(!r.effects)return;const t=oe(216),s=new yl(Uint8Array.from({length:32**3},()=>t()*256),32,32,32);s.wrapS=s.wrapT=s.wrapR=Ji,s.format=un,s.minFilter=s.magFilter=yo,s.needsUpdate=!0;const i=new ft(new If(1.62,.752,.7),new Te({vertexShader:zu,fragmentShader:Su,uniforms:{plume:{value:s},uTime:r.uniforms.uTime,uQuality:r.uniforms.uQuality,uCave:r.uniforms.uCave},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));i.name="铁匠炉 · 火舌",i.position.copy(e.point(0,1.356,1.231)),i.quaternion.copy(e.q),i.renderOrder=-1,r.effects.add(i)}const ju=3880497,J0=13019778,sn=15983805;function Ls(r,e,t,s,i=.019,o=7762024){r.rod(y(e,t,s-.017),y(e,t,s+.009),i*1.26,i,"steel",o,7)}function M2(r,e,t=.8){for(const s of[-1,1]){const i=[y(s*.08*t,e*.793,0),y(s*.063*t,e*.344,0),y(-s*.008,0,s*.009),y(-s*.042*t,-e*.128,s*.009),y(-s*.035*t,-e*.187,0),y(-s*.018*t,-e*.246,0)];r.tube(i,[.013,.011,.019,.014,.011,.012],"steel",7431770,7)}Ls(r,0,0,.018,.017,Xe)}function j2(r,e){r.rod(y(0,e*.83,0),y(0,-.073,0),.022,.019,"aged",11895367),r.box(0,0,0,.191,.071,.068,"steel",6838612);for(const t of[-1,1])r.box(t*.097,0,0,.022,.079,.073,"glint",7829624);Ls(r,0,0,.036,.012,8415299)}function qu(r){const e=r.frame(.88,.15,-1.14,.15);for(const t of[-1,1])for(const s of[-1,1])e.box(s*.49,.373,t*.241,.078,.721,.073,"aged",J0);e.box(0,.74,0,1.31,.072,.711,"wood",sn),e.box(0,.647,.26,1.106,.111,.048,"aged",J0);for(const t of[-1,1]){const s=e.frame(t*.3,.78,.079,t*.19);s.loft([[0,.031],[.013,.051],[.032,.083],[.078,.116],[.096,.118],[.093,.107],[.059,.089],[.027,.048],[.019,0]],"bronze",14933960,20);for(const i of[.072,.083])s.ring(0,i,0,.116,.116,.0027,"plain",2705258,20,4);for(const i of[-1,1])s.rod(y(-.162,.099,.02+i*.008),y(.151,.099,.034+i*.008),.005,.003,"wood",sn,5);s.cyl(-.041,.034,-.194,.029,.069,"bronze",15263182,10,.034),s.cyl(-.041,.069,-.194,.031,.002,"plain",3020809)}Jo(e,0,.78,-.146,.319)}function q2(r,e,t,s,i){const o=r.frame(e,t,s,i);o.cyl(0,.469,0,.242,.073,"aged",sn,16),o.cyl(0,.419,0,.201,.043,"timber",J0,14);for(let a=0;a<3;a++){const n=a*U/3,c=(l,h)=>y(l*T(n),h,l*k(n));o.rod(c(.214,0),c(.14,.461),.028,.032,"aged",sn,7),o.rod(c(.186,.19),c(-.052,.19),.014,.016,"timber",J0,6)}}function T1(r,e,t,s,i,o){const a=oe(4321+Math.round(10381*e)),n=r.frame(e,t,s);n.loft([[0,i*.79],[o*.11,i*.83],[o*.79,i*.99],[o,i],[o,i-.033],[o*.81,i-.043]],"fiber",12756081,16,(c,l)=>(c.y+=.009*k(l*6),.74+.23*T(l*19)));for(let c=0;c<17;c++){const l=c*U/17;n.rod(y(T(l)*i*.797,0,k(l)*i*.797),y(T(l)*i,o,k(l)*i),.012,.009,"wood",16767621,4)}for(const c of[.08,.33,.747,.95,1]){const l=i*(.821+.185*c);n.ring(0,o*c,0,l,l,.014,"fiber",10384964,20,4)}n.cyl(0,o*.85,0,i*.934,o*.102,"coal",5264995,13);for(let c=0;c<41;c++){const l=a()*U,h=Math.sqrt(a())*i*.829,d=i*(.194+a()*.132);n.box(h*k(l),o+.09-.19*h/i+.092*a(),h*T(l),d,d*.72,d*.93,"coal",Z(6773850,.46+.85*a()),N(a(),a()*3.14,a()))}}function Tu(r){const e=r.frame(.33,.15,.94);e.box(0,.396,0,1.64,.78,.772,"kiln",8552308),e.box(0,.79,0,1.77,.11,.846,"slab",10061688);const t=e.frame(0,.876,0);t.box(0,.25,0,1.42,.46,.53,"aged",12018488);for(const s of[-1,1]){t.box(0,.25+.206*s,0,1.643,.056,.63,"aged",15118453),t.box(0,.25+.121*s,.272,1.417,.143,.012,"aged",11028005),t.box(s*.725,.24,0,.084,.54,.562,"aged",15707514),t.box(.562*s,.25,0,.05,.517,.589,"steel",6051150),t.box(.67*s,.537,0,.084,.046,.63,"glint",6117976);for(const i of[-1,1])Ls(t,s*.562,.25+.153*i,.303,.013)}t.rod(y(-.72,.26,.016),y(-1.202,.26,.017),.027,.023,"aged",12950643),t.rod(y(-1.2,.107,.016),y(-1.2,.412,.016),.025,.019,"aged",12950643),t.rod(y(.72,.178,.04),y(1.74,.131,.381),.097,.078,"steel",ju),t.rod(y(.83,.178,.076),y(.96,.171,.117),.104,.098,"glint",Xt),t.rod(y(-.471,.49,.243),y(.571,.505,-.241),.033,.019,"steel",6905942)}function Fu(r,e){const t=r.frame(3.14,.16,.46),s=oe(4186);t.box(0,1.24,-.27,2.6,2.46,2.06,"kiln",10719347),t.box(0,.44,1.05,2.27,.82,1.22,"kiln",9861471),t.box(0,.875,1.05,2.394,.16,1.34,"soot",11507328),t.box(0,1.431,.811,1.938,1.31,.123,"plain",1444102);const i=15;for(let o=0;o<i;o++){const a=o*A/i+.003,n=(o+1)*A/i-.003,c=1.537+.044*s(),l=(m,g,v)=>y(g*T(m),1.019+k(m)*g*.847,v),h=.797,d=1.19+.071*s(),f=Z(13149059,.62+s()*.51),p=[l(a,h,c),l(a,d,c),l(n,d,c),l(n,h,c)],u=p.map(m=>y(m.x,m.y,.75));t.panel(p[0],p[1],p[2],p[3],"soot",f);for(let m=0;m<4;m++){const g=(m+1)%4;t.panel(p[g],p[m],u[m],u[g],"soot",Z(f,m===3?.46:.75))}}t.box(0,.999,1.11,1.63,.079,.554,"light",10886666);for(let o=0;o<4;o++)for(let a=0;a<18;a++){const n=(a-8.5)*.092+(s()-.5)*.044,c=1.06+.139*o+(s()-.5)*.092,l=.08+.09*s(),h=s()*(1-.513*H(n)),d=h>.61?16745735:h>.443?15813131:6819840;o<3&&t.ball(n,1.045+s()*.069,c,l,.066+s()*.088,l*.72,h>.41?"fire":"light",d,5),(o>1||s()>.49)&&t.box(n,1.035+s()*.117,c+.087,l,l*.86,l*.917,"coal",Z(8877162,.27+.85*s()),N(s(),s()*3,s()))}t.box(0,.997,1.7,2.22,.067,.071,"steel",4998464);for(let o=0;o<=11;o++)Ls(t,-.97+.175*o,1.001,1.748,.014);t.box(0,.36,1.673,.756,.368,.047,"plain",1838602);for(let o=-3;o<=3;o++)t.box(o*.088,.36,1.722,.019,.379,.034,"steel",5523779);for(const o of[-1,1]){t.box(0,.36+.191*o,1.702,.836,.046,.067,"steel",Xt),t.box(o*.404,.36,1.7,.051,.402,.068,"steel",Xt);for(let a=0;a<3;a++)t.box(o*(1.036+.021*s()),.154+.294*a,1.47,.247,.276,.485,"soot",11768952)}t.box(0,3.907,-.413,1.05,4.23,1.028,"kiln",12168605);for(let o=0;o<13;o++){const a=1.49-.018*o,n=2.38+o*.31;for(let c=0;c<2;c++){const l=c===0?1:-1;for(let h=0;h<3;h++){const d=a/3-.011,f=(h-1)*a/3,p=o<4?"soot":"slab",u=Z(13088670,.71+s()*.46);t.box(f,n,-.413+(a*.45+s()*.04)*l,d,.297,.219,p,u,N((s()-.5)*.043,0,(s()-.5)*.047)),t.box((a*.43+s()*.033)*l,n,-.413+f*.76,.179,.293,d*.76,p,Z(u,.86))}}}t.box(0,6.399,-.413,1.54,.134,1.475,"slab",9997438);for(const o of[-1,1])t.box(0,6.519,-.413+.54*o,1.29,.129,.204,"soot",11903373),t.box(.546*o,6.52,-.416,.205,.125,.896,"soot",11772561);t.cyl(0,6.478,-.415,.574,.03,"plain",2170653,8),Mu(e,t),e.uniforms.uFlame.value.copy(t.point(0,1.395,1.791))}function Au(r,e){const t=r.frame(0,0,-2.51),s=oe(42861);t.box(0,.568,-.116,10.1,.85,.141,"kiln",9011574);for(const l of[-4.97,-3.91,-2.21,-.73,1.37,2.96,4.77])t.box(l,1.641,0,.148,3,.186,"aged",J0),t.box(l,.296,0,.211,.31,.254,"soot",O3),t.box(l,2.88,0,.34,.11,.377,"timber");for(const l of[.74,1.05,2.73,2.984])t.box(0,l,.012,10.28,.101,.137,"aged",J0);for(const l of[-4.43,-2.97,.43]){const h=t.frame(l,0,.134),d=l===-4.43?.81:l<0?1.32:1.637;h.box(0,1.83,0,d,1.484,.149,"dark",7552555);for(const f of[-1,1])h.box(0,1.83+f*.764,.091,d+.16,.079,.114,"aged",sn),h.box(f*d*.5,1.83,.081,.061,1.513,.091,"aged");if(l!==-4.43){for(let f=-4;f<=4;f++){const p=h.frame(f*d*.094,0,.138,N(0,0,(s()-.5)*.097));s()>.42?M2(p.frame(0,1.89,0,N(0,0,A+(s()-.5)*.06)),.69+.42*s()):j2(p.frame(0,2.194,.037,N(0,0,A)),.59+s()*.463)}h.box(0,2.187,.104,d+.01,.053,.131,"timber")}}const i=r.frame(0,0,0,0,0);for(const l of[-4.95,-1.67,1.72,4.97]){i.box(l,3.146,.05,.169,.19,6.827,"aged",J0),i.beam(y(l,2.457,2.995),y(l,3.121,2.27),.141,.157,"aged",J0);for(const h of[2.38,2.57,2.92])Ls(i,l,h,3.142,.023)}for(let l=-1;l<=1;l++)i.box(0,3.22,l*1.671,10.36,.206,.173,"timber",12820342);const o=r.frame(-3.03,0,.217);o.box(0,1.68,0,4.03,3.011,.151,"plaster",13416855),o.box(0,.633,.062,4.074,1.04,.141,"board",J0);for(const l of[.187,1.113,2.797,2.98])o.box(0,l,.127,4.11,.119,.128,"aged");for(const l of[-1.978,1.983,-1.065,1.231])o.box(l,1.62,.086,.137,3.028,.173,"aged",J0);o.box(.069,1.807,.119,2.226,1.298,.113,"dark",6638648);for(let l=0;l<16;l++){const h=-.945+l*.137;o.box(h,1.83,.203,.089,1.263,.076,"aged",Z(J0,.74+s()*.273)),Ls(o,h,2.31,.25,.007)}const a=o.frame(.071,2.489,.215,N(-.157,0,.012));a.box(0,-.126,.047,2.379,.369,.14,"aged",13475956),a.box(0,-.264,.097,2.421,.042,.091,"timber");for(let l=-1;l<=1;l++)a.box(l*.966,-.107,.121,.077,.333,.031,"steel",Xt),Ls(a,l*.966,-.048,.143,.014);for(const l of[-1,1])r.frame(-3.031+l*1.89,.148,1.18).beam(y(0,.226,.012),y(-l*.43,.843,.037),.096,.087,"aged");const n=r.frame(-2.86,1.15,1.18);M2(n.frame(-1.379,.041,.14,N(A*.48,.537,-.17)),.732),j2(n.frame(1.143,.046,.223,N(A*.5,1.976,0)),.501);for(let l=0;l<4;l++)n.box(1.442,.047+l*.081,-.205,.531,.08,.104,"steel",Z(6648450,.74+.113*l),N(0,-.16+.052*l,0));for(const l of[-1,1])n.box(l*.722,.369,-.365,.073,.84,.091,"aged",13741186),Ls(n,l*.722,.711,-.29,.013);T1(r,-4.82,.156,1.73,.316,.551),T1(r,-3.272,.139,2.912,.294,.594),T1(r,-4.038,.139,2.858,.24,.487),ta(r,-.39,.147,-1.117,.812,.718,.671),Tu(r),qu(r),q2(r,-1.435,.147,2.48,.48),q2(r,1.307,.143,-.334,-.32);const c=r.frame(4.732,.18,1.191,.13);for(let l=0;l<5;l++){const h=.159*(l-2),d=1.51+.51*s();c.rod(y(h,.014,.612),y(h*.51,.14+d,-.673),.018,.022,"steel",6707020,7),c.rod(y(h*.51,.14+d,-.673),y(h*.5,d+.29,-.738),.021,.008,"glint",13026495,5)}for(const l of[-1,1])r.frame(-2.748+l*1.94,2.049,.352).beam(y(0,.813,0),y(-l*.46,1.057,.56),.091,.101,"aged");for(const l of[-1,1])r.box(.765*l,2.926,3.216,.064,.579,.055,"steel",Xt),Ls(r,.765*l,3.06,3.25,.024);td(e,r.frame(0,2.815,3.337,N(.063,0,-.011)),"林家铁匠铺",2.067,.469)}function Wr(r,e,t,s,i,o=1,a=.22){const n=oe(Math.round(e*3881+t*73)),c=Math.round(e/(o?.218:.289)),l=Math.ceil(t*1.7),h=e/2,d=(u,m,g)=>{const v=Math.pow(H(u),4.3),b=(h-a*h*m*m)*u,x=g*t*.5*(1-m),w=i*(.47*m+.53*m*m)+v*(.22+.44*(1-m)**3)*Math.min(e*.153,1.19);return y(b,s+w,x)},f=(u,m,g)=>d(u,m,g);for(const u of[1,-1]){r.frame(0,0,0,0).patch("roof",14409439,c,l,(w,z,S)=>S.copy(f(w*2-1,z,u)),e,t*.63,(w,z)=>.69+z*.14,u<0);const g=(w,z)=>f(w*2-1,z,u);r.patch("dark",16765872,20,6,(w,z,S)=>{S.copy(g(w,z)),S.y-=.115},e,t*.63,void 0,u>0);const v=[],b=[];for(let w=0;w<=c;w++){const z=w/c*2-1;v.push(f(z,0,u).add(y(0,-.125,0))),b.push(f(z,0,u).add(y(0,-.045,u*.027)))}r.tube(v,.099,"timber",14860695,6),r.tube(b,.073,"slab",5660778,6);const x=r.frame(0,0,0,0,0);for(let w=0;w<=c;w++){const z=w/c*2-1,S=w===0||w===c,j=S?.115:.061,q=Z(S?7040623:6316645,.71+.55*n()),F=[],P=o?12:6,L=n()-.5;for(let R=0;R<=P;R++)F.push(f(z,R/P,u).add(y(.008*k(L*5+R*2),j*(.34+.199*L),.014*L)));const D=F[0].clone().add(y(.012*L,.007,u*(.141+.057*L)));if(F.unshift(D),x.tube(F,F.map((R,B)=>j*(B===0?1.12:B%2?.937:1.045)),S?"slab":"cap",q,o?7:5),o){const R=D.clone().add(y(0,0,u*.035));x.rod(D,R,j*1.14,j*1.17,"cap",q,9),x.rod(R,R.clone().add(y(0,0,u*.008)),j*.86,j*.86,"plain",Z(4144957,.67+.46*n()),8);const B=R.clone().add(y(0,0,u*.016));if(x.rod(R,B,j*.374,j*.339,"cap",9602677,6),w>0){const O=f(z-1/c,0,u),Q=[];for(let $=0;$<=4;$++){const _=A*$/4;Q.push(O.clone().add(y(-.087*T(_),.008-.044*k(_),u*(.125+.03*L))))}x.tube(Q,.014,"cap",Z(7565676,.91+n()*.27),4)}}if(w%2===0){const R=f(z,0,u).add(y(0,-.191,-u*.038)),B=f(z,.46,u).add(y(0,-.192,0));x.rod(R,B,.057,.066,"wood",16041620,6)}}for(const w of[-1,1]){const z=[f(w,.28,u),f(w,.11,u),f(w,0,u),f(w,0,u).add(y(.096*w,.16,u*.14))];r.tube(z,[.117,.135,.15,.028],"slab",5858160,8),r.tube(z.map(S=>S.add(y(0,-.146,0))),.081,"dark",15720645,5)}}if(o&&e>5){const u=r.frame(0,0,0,0,0);for(const m of[-1,1]){const g=[];for(let v=0;v<=c;v+=2){const b=f(v/c*2-1,.028,m);g.push(b.clone().add(y(0,-.233,0)));const x=b.clone().add(y(0,-.21,-m*.26)),w=b.clone().add(y(0,-.217,m*.108));u.rod(x,w,.058,.063,"aged",16637370,6),u.rod(w,w.clone().add(y(0,0,.019*m)),.05,.05,"timber",12031593,6)}u.tube(g,.045,"aged",16237464,5)}}const p=[];for(let u=0;u<=22;u++)p.push(f(u/11-1,1,1).add(y(0,.092,0)));r.tube(p,.143,"slab",4805726,8),r.tube(p.map(u=>u.clone().add(y(0,.116,0))),.06,"slab",9147546,7);for(const u of[-1,1]){const m=f(u,1,1);r.tube([m.clone().add(y(-.33*u,.099,0)),m.clone().add(y(0,.14,0)),m.clone().add(y(.25*u,.38,0)),m.clone().add(y(.3*u,.54,0))],[.126,.156,.122,.029],"slab",6450549,8)}}function En(r,e,t,s,i,o,a,n){const c=r.frame(e,t,s);c.box(0,0,0,i+.18,o+.13,.154,"dark",15389622),c.box(0,0,.085,i,o,.033,a?"paper":"plain",a?14258253:4536878);const l=n===0?16768951:14394226;for(const f of[-1,1])c.box(0,f*o*.5,.13,i+.27,.084,.15,"wood",l),c.box(f*i*.5,0,.12,.092,o,.126,"timber",l);const h=c.frame(0,0,0,0,0),d=Math.max(4,2*Math.round(i/.38));for(let f=1;f<d;f++){const p=i*(f/d-.5);h.box(p,0,.133,f===d/2?.068:.032,o,.051,"wood",l)}for(const f of[-.35,-.22,.22,.35])h.box(0,o*f,.128,i,.029,.05,"wood",l);if(n===1&&i>1.2)for(const f of[-1,1])h.box(f*i*.24,0,.146,.33,.33,.018,"timber",16242859,N(0,0,A*.25))}function Pu(r,e,t,s){r.box(0,e+1.25,t,1.77,2.53,.14,"dark",5326660);const i=14926756;for(const o of[-1,1]){const a=r.frame(o*.81,e,t+.09,0);a.box(-o*.398,1.2,0,.8,2.45,.082,"board",i),a.box(-o*.398,1.74,.052,.61,.84,.03,"dark",i);for(let n=1;n<=4;n++)a.box(-o*(.13+.107*n),1.74,.1,.045,.84,.065,"wood",i);for(const n of[.2,1.21,2.28])a.box(-o*.398,n,.077,.812,.1,.079,"wood",i);a.box(-o*.76,1.22,.071,.082,2.33,.09,"wood",i),a.cyl(-o*.62,1.13,.16,.058,.08,"bronze",Xe),a.frame(-o*.62,1.078,.185,N(A/2,0,0)).ring(0,0,0,.066,.066,.012,"bronze",Xe,10,4),r.box(o*.92,e+1.28,t+.068,.166,2.65,.247,"timber")}r.box(0,e+2.57,t+.07,2.15,.175,.34,"timber"),r.box(0,e+.061,t+.085,1.8,.126,.32,"timber")}function Vl(r,e,t,s,i){const o=r.frame(e,t,s);o.box(0,-.12,0,.34,.21,.41,"dark"),o.box(0,.013,i*.12,.6,.126,.71,"wood",14528643),o.box(0,.119,i*.25,.22,.132,.96,"timber"),o.rod(y(0,-.68,.015),y(0,.018,i*.68),.065,.082,"wood",15583903,7);for(const a of[-1,1])o.rod(y(0,-.43,.03),y(a*.43,.065,.06),.044,.074,"wood",15056273,6)}function T2(r,e,t,s,i,o,a){const n=t/2,c=n+.8,l=i===2?.82:1,h=e>8.4?4:3;r.box(0,s+1.39,0,e,2.76,t,"plaster",Z(16774620,l)),r.box(0,s+.31,0,e+.1,.62,t+.1,"board",13479312),r.box(0,s+.64,0,e+.15,.082,t+.14,"timber");for(let p=0;p<h+1;p++){const u=(p/h-.5)*e;for(const m of[-1,1])r.box(u,s+1.43,m*n,.16,2.86,.17,"timber")}const d=e*.295;o?En(r,0,s+1.46,n+.065,e*.25,1.6,!1,1):Pu(r,s,n+.027);for(const p of[-1,1]){En(r,d*p,s+1.56,n+.006,e*.22,1.24,p>0||i===1,i);const u=r.frame(p*(e*.5+.01),s,0,p*A/2);u.box(0,1.38,0,.176,2.76,.15,"dark"),u.box(0,2.63,.035,t,.14,.13,"timber"),En(u,-t*.23,1.56,.01,t*.26,1.02,!1,0),r.box(e*.34*p,s+1.38,-n,.12,2.76,.17,"dark")}En(r.frame(0,0,0,A),0,s+1.57,n+.02,e*.29,1.15,!1,0),r.box(0,s+2.56,n+.06,e+.29,.18,.214,"dark"),r.box(0,s+2.68,-n,e+.35,.23,.28,"timber"),r.box(0,s+2.69,c,e+.34,.23,.235,"timber"),r.box(0,s+2.83,c,e+.49,.073,.294,"wood",14793095);const f=[-e*.49,-e*.157,e*.157,e*.49];for(const p of f)r.cyl(p,s+1.35,c,.113,2.76,"timber",16113605,10,.105),r.cyl(p,s+.14,c,.178,.31,"slab",13025453,8,.165),r.cyl(p,s+.36,c,.132,.114,"metal",Xt,8),a&&Vl(r,p,s+2.62,c,1);if(o===1){r.box(0,s-.1,c-.38,e+.34,.212,1.33,"board");for(const p of[.21,.87])r.box(0,s+p,c-.04,e+.12,.082,.118,"wood");for(let p=0;p<e/.36;p++)r.box(-e/2+.18+p*.36,s+.551,c-.04,.039,.63,.054,"timber")}if(a||o===0)for(const p of[-1,1])si(r,p*(e*.15+.33),s+2.14,c+.043,.6,i===1)}function rd(r,e,t,s,i,o){const a=e*.5,n=t*.5;for(const c of[-1,1]){const l=(h,d)=>{const f=(1-Math.abs(h))*d;return y(c*a*(1-o*f*f),s+i*(.36*f+.61*f*f)+.01,h*n)};r.patch("dark",16311238,12,3,(h,d,f)=>f.copy(l(h*1.999-.999,d)),t,i,void 0,c===1);for(const h of[-1,1]){const d=Array.from({length:8},(f,p)=>l(h*(1-p/7),1));r.tube(d,.111,"wood",15584679,6)}r.box(a*c,s+.1,0,.21,.24,t+.24,"timber")}}function Lu(r,e,t){const{x:s,z:i,w:o,d:a,y:n,rot:c,type:l}=e,h=r.frame(s,n,i,c),d=Math.hypot(s,i)<21,f=l===1,p=a*.5+.77;h.box(0,-.81,.31,o+.52,2.14,a+1.63,"wall",14341578),h.box(0,.31,.31,o+.62,.16,a+1.74,"slab");for(let b=0;b<2;b++)h.box(0,.07+b*.133,p+1.13-b*.34,2.51,.18,.66,"granite",12631745);if(T2(h,o,a,.39,l,0,d),f){const b=h.frame(0,0,.18);Wr(b,o+1.61,a+2.75,3.13,.91,0,.13),h.box(0,3.64,0,o-.04,1.1,a-.04,"board"),T2(h.frame(0,0,.09),o-.37,a-.25,4.1,l,1,!1)}const u=f?6.8:3.13,m=1.7+.25*l+a*.044,g=h.frame(0,0,.29);rd(g,o-.068,a+.43,u-.012,m+.15,.18),Wr(g,o+1.75,a+2.89,u+.01,m,d?1:0,f?.23:.115);const v=t%2===0?1:-1;t%3===1?Dr(h,v*o*.32,.39,p-.27,6):(oi(h,v*o*.31,.39,p-.16,.31,.63),Jo(h,v*o*.39,.39,p-.27,.94,!0)),Jo(h,-v*o*.33,.39,p-.18,.88,t%3===0),t%2===0&&ta(h,-v*o*.24,.39,p-.32,.5,.45,.47),l===1&&(h.box(-o*.24,u+1.47,-.6,.72,3,.72,"brick"),h.box(-o*.24,u+2.94,-.6,.86,.18,.86,"slab"))}function Cu(r,e,t){const s=r.frame(e.x,e.y,e.z,e.rot),{w:i,d:o}=e,a=o*.5;s.box(0,-.4,0,i+.64,1.08,o+.94,"slab"),s.box(0,1.65,-a+.12,i,3.07,.27,"plaster");for(const h of[-1,1]){s.box(h*i*.5,1.73,-.72,.22,3.14,o-1.44,"plaster"),s.box(h*i*.5,.44,-.72,.37,.75,o-1.37,"brick"),s.box(h*i*.5,3.1,0,.25,.32,o+.77,"timber"),s.box(0,3.18,h*a,i+.74,.28,.32,"timber");for(const d of[-i/2,-1.68,1.68,i/2])s.cyl(d,1.7,a*h,.138,3.18,"timber",15913143),s.cyl(d,.26,a*h,.226,.39,"slab",O3,8,.199),Vl(s,d,3.1,a*h,h)}for(let h=0;h<14;h++)s.box(-i/2+.17+h*.754,3.21,0,.17,.136,o+.8,"dark");rd(s,i,o,3.16,2.4,.18),Wr(s,i+2.12,o+2.26,3.23,2.32,1,.14),Fu(s,t),Au(s,t);const n=oe(718),c=s.frame(2.47,0,4.02,.24);c.cyl(0,.68,0,.32,.036,"wood",14401951),c.box(0,.758,0,.63,.109,.43,"steel",6315095),c.box(0,.889,0,.326,.23,.266,"steel",6774099),c.box(.06,1.03,0,.74,.124,.31,"steel",7960433),c.rod(y(-.307,.997,0),y(-.71,1.058,0),.095,.021,"steel",6841960,16),c.box(.06,1.1017,0,.742,.0195,.311,"glint",8223352);for(const h of[-1,1]){c.box(.06,1.097,h*.154,.74,.013,.013,"metal",6841957,N(A/4));for(const d of[-.26,.374])c.cyl(d,1.111,h*.118,.013,.001,"metal",4538169,12),c.cyl(d,1.111,h*.118,.008,.0016,"steel",6578007,6)}ku(c),oi(s,4.18,.01,4.03,.48,.64,!0),s.cyl(4.18,.503,4.03,.406,.014,"metal",5141112);const l=s.frame(-2.86,.14,1.18);l.box(0,.906,0,3.8,.18,1.16,"aged");for(const h of[-1,1])for(const d of[-1,1])l.box(h*1.66,.48,d*.38,.141,.93,.141,"dark");for(let h=0;h<5;h++)l.box(-1+.145*h,1.041,-.02,.126,.084,.73,"metal",5527652);for(let h=0;h<5;h++)M4(l,h*.254-.24,1.01,-.26,-.08);l.box(.31,1.72,-.37,1.62,.113,.1,"wood"),l.box(0,.06,0,3.24,.08,.85,"timber"),ta(l,.86,.119,0),Dr(s,-3.65,.13,2.35,6),Dr(s,-4.64,.13,2.43,4),oi(s,-2.55,.05,3.7,.44,.73,!0);for(let h=0;h<7;h++){const d=U*h/7;s.rod(y(-2.55+.1*k(d),.3,3.7+.1*T(d)),y(-2.55+.48*k(d),1.29+n()*.52,3.7+.48*T(d)),.023,.016,"metal",Xt,6)}for(let h=0;h<7;h++)s.box(-.23,.19+.08*h,1.8,.31,.071,.84,"metal",5589316);s.box(-.4,.22,2.67,1,.18,.51,"timber"),s.box(-.4,.45,2.67,.88,.33,.45,"timber",13207122),si(s,-1.31,2.61,3.28,.72),si(s,1.28,2.61,3.28,.72)}function cd(r,e,t,s=!1){const i=s?.76:1.93;for(const o of[-1,1]){const a=o*e*.5;r.box(a,.13,0,.623,.43,.788,"granite"),r.box(a,.48,0,.56,.344,.646,"wall"),r.box(a,.721,0,.62,.14,.72,"granite"),r.cyl(a,t*.5+.31,0,.167,t-.33,"timber",14728342,12);for(const n of[.87,1.13,t-.56])r.cyl(a,n,0,.186,.085,"metal",Xt);Vl(r,a,t,0,o),r.rod(y(a,t-1,0),y(a-o*.69,t-.28,0),.08,.079,"wood"),s||si(r,a-o*.43,t-.99,.3,.91,!0)}if(r.box(0,t-.29,0,e+1.05,.23,.355,"wood"),r.box(0,t+.036,0,e+1.37,.22,.37,"timber"),r.box(0,t+.081,0,e+1.26,.04,.39,"bronze",Xe),!s){r.box(0,t-.354,.234,e*.52,.8,.09,"dark");for(const o of[-1,1])r.box(0,t-.362+o*.366,.29,e*.51,.036,.026,"bronze",Xe);for(const o of[-1,1])r.box(o*e*.277,t-.355,.247,.254,.254,.06,"bronze",Xe,N(0,0,.785))}Wr(r,e+(s?1.01:2.05),i+(s?.59:.95),t+.164,s?.42:.913,1,.17)}function Du(r,e,t){const s=new $e;for(const[i,o]of vo.entries())if(o.type===3){Cu(s,o,r);const a=s.frame(o.x,o.y,o.z,o.rot),n=(c,l,h,d,f)=>{const p=a.point(c,0,l);t.box(p.x,p.z,o.y-.15,h,d,f+.15,o.rot)};n(0,-1.84,o.w,2.4,3.23),n(3.34,.44,3.06,4.22,3),n(-3.23,1.22,4.04,4.82,1.87),n(-.38,2.17,1.04,1.68,.75),n(.373,.94,1.814,.852,1.68),n(2.47,4,.78,.72,1.12),n(4.18,4.03,1,.95,.73),n(-2.55,3.7,.91,.91,1.5);for(const c of[-o.w/2,-1.68,1.68,o.w/2])n(c,o.d*.5,.3,.3,3);t.box(o.x,o.z,o.y+2.86,o.w+1.55,o.d+1,1.42,o.rot)}else{Lu(s,o,i);const a=s.frame(o.x,o.y,o.z,o.rot).point(0,0,.425);t.box(a.x,a.z,o.y-1.14,o.w+.33,o.d+1.38,o.type===1?8.3:4.9,o.rot),t.box(o.x,o.z,o.y+2.83,o.w+1.45,o.d+2.19,o.type===1?4.31:1.28,o.rot)}s.finish(r,e,"石井村")}const ei=12499372,wr=10198164;function Ru(r){r.box(0,.013,0,.48,.249,.48,"slab",ei),r.box(0,.195,0,.413,.13,.413,"granite",10394767),r.box(0,.66,0,.328,.86,.329,"granite",13092026),r.box(0,1.053,0,.383,.112,.388,"slab",wr),r.box(0,1.148,0,.454,.1,.46,"granite",ei),r.cyl(0,1.243,0,.297,.107,"slab",13552316,4,.173),r.ball(0,1.293,0,.138,.113,.138,"granite",ei,9)}function Vu(r,e,t,s){const i=oe(703),o=e[0].clone().lerp(e[e.length-1],.5),a=e[0].distanceTo(o),n=Oe(e[0].z-o.z,o.x-e[0].x),c=r.frame(o.x,0,o.z,n),l=p=>{const u=c.point(E(p,-a,a),0,0);return mt(u.x,u.z).y},h=(p,u,m)=>y((6.53+.63*u)*T(p),6.472+(3.88+.689*u)*k(p),m),d=23;for(let p=0;p<d;p++){const u=A*p/d+.0013,m=A*(p+1)/d-.0013,g=Z(12435122,.68+i()*.37),v=t-.047+i()*.03;c.panel(h(u,0,-v),h(u,0,v),h(m,0,v),h(m,0,-v),"granite",Z(g,.42));for(const b of[-1,1]){const x=v*b,w=h(u,1,x),z=h(m,1,x);c.panel(h(u,0,x),w,z,h(m,0,x),"granite",g);const S=l(w.x),j=l(z.x),q=b*(t-.19);c.panel(y(w.x,w.y-.07,q),y(z.x,z.y-.07,q),y(z.x,j-.22,q),y(w.x,S-.22,q),"brick",Z(12236460,.7+i()*.2)),c.panel(w,z,y(z.x,z.y,q),y(w.x,w.y,q),"moss",10724476),i()<.58&&c.ball(w.x,w.y,x,.35,.11+.12*i(),.14,"moss",9020002,7,N(.02,.11,(u-A/2)*.52))}}for(const p of[-1,1]){c.box(p*(a+7.02)/2,7.41,0,a-7.02,3.99,2*t-.27,"wall",10264214),c.box(p*(a+.82),7.69,0,1.77,3.31,t*2-.23,"brick",wr);for(const u of[-1,1])c.box(p*7.56,7.14,u*(t-.175),1.48,1.55,.43,"slab",9013630),c.box(p*7.5,7.89,u*(t-.184),1.56,.21,.61,"slab",ei)}const f=34;for(let p=0;p<f;p++){const u=((p+.5)/f-.5)*2*a,m=l(u),g=2*a/f,v=c.point(u,m,0);s.tread(v.x,v.z,m+.009,g,t*2-.07,n);const b=.39+i()*.24,x=t*2-.069;c.box(u,m-.249,0,g+.004,.21,x-.14,"brick",wr);for(const w of[-1,1]){const z=x*(w<0?b:1-b)-.012;c.box(u,m-.112,w*(x-z)*.5,g-.008,.242,z,"slab",Z(13289398,.82+i()*.26)),c.box(u,m+.04,w*(t-.155),g-.014,.378,.35,"granite",Z(13157302,.8+i()*.28))}}for(const p of[-1,1]){const u=p*(t-.159);for(let m=0;m<=8;m++){const g=(m/4-1)*a,v=l(g);if(Ru(c.frame(g,v,u)),m>0){const b=g-a/4,x=l(b),w=(b+g)*.5,z=c.frame(w,(x+v)/2,u,N(0,0,Oe(v-x,g-b))),S=ae(g-b,v-x);z.box(0,.819,0,S,.192,.182,"granite",ei),z.box(0,.906,0,S,.069,.207,"slab",14209989),z.box(0,.287,0,S,.148,.183,"granite",ei);for(let j=-1;j<=1;j++)z.box(j*.49,.53,0,.117,.43,.123,"granite",wr)}}}}function Z0(r,e){const t=r[W(0,e-1)],s=r[ee(r.length-1,e+1)],i=Oe(t.z-s.z,s.x-t.x),o=r[e];return{p:o,rot:i,d:y(k(i),0,T(i)),at:(a,n=0)=>y(o.x+a*k(i),o.y+n,o.z+a*T(i))}}function li(r,e,t,s,i=.13,o=4){for(let a=0;a<o;a++)r.ring(e,t+a*.032,s,i,i,.021,"fiber",Z(12952689,.75+.22*T(a*3)),9,4)}function Eu(r,e,t,s,i){const o=s==="rope",a=s==="board",n=!o&&!a,c=oe(o?655:352),l=e.length-1,h=e.slice(1).reduce((m,g,v)=>m+g.distanceTo(e[v]),0),d=Math.round(h/(n?.329:o?.298:.314)),f=(m,g)=>{const v=E(m/d)*l,b=ee(l-1,Math.floor(v));return Z0(e,b).at(g).lerp(Z0(e,b+1).at(g),v-b)};for(let m=0;m<d;m++){const g=o?.112:.145,v=t+c()*.119,b=t+c()*.112,x=o?.058:.009,w=[f(m+x,-v),f(m+1-x,-v),f(m+1-x,b),f(m+x,b)],z=c()*.015;w.forEach(q=>q.y+=z);const S=w.map(q=>q.clone().add(y(0,-g,0))),j=Z(o?14337181:14927512,.66+.48*c());r.panel(w[3],w[0],w[1],w[2],"wood",j),r.panel(S[0],S[3],S[2],S[1],"timber",j);for(let q=0;q<4;q++){const F=(q+1)%4;r.panel(S[q],S[F],w[F],w[q],"wood",Z(j,.75))}if(!o)for(const q of[-1,1]){const F=f(m+.48,q*(t-.34));r.cyl(F.x,F.y+z+.005,F.z,.024,.012,"metal",Xt,6)}}const p=o?2:n?4:5,u=Array.from(new Set([...Array.from({length:Math.floor(l/p)+1},(m,g)=>g*p),l]));for(const m of[-1,1]){const g=(t-.131)*m;if(o){for(const v of[g,g*.44])r.tube(e.map((b,x)=>Z0(e,x).at(v,-.179)),.092,"fiber",9532242,8);for(const v of[1.09,.52])for(let b=0;b<(v>1?3:1);b++)r.tube(e.map((x,w)=>{const z=v+1.17*(H(w/l-.5)*2)**5;return Z0(e,w).at(g*1.07+.032*T(b*U/3+w*1.6),z+.032*k(b*U/3+w*1.6))}),v>1?.036:.021,"fiber",b===1?9990473:13281658,6)}else for(const v of[g,g*.49])r.tube(e.map((b,x)=>Z0(e,x).at(v,-.27)),.157,"timber",12952958,8);for(let v=0;v<u.length;v++){const b=u[v],x=Z0(e,b),w=r.frame(x.p.x,x.p.y,x.p.z,x.rot);if(o){const z=1.09+1.17*(H(b/l-.5)*2)**5;w.rod(y(0,-.242,g),y(0,z+.043,g*1.07),.028,.026,"fiber",12096874,7),li(w,0,z-.04,g*1.07,.069,3),li(w,0,-.224,g,.104,3),v%7===0&&b>3&&b<l-4&&w.frame(0,z-.116,g*1.07).patch("linen",10893344,3,8,(j,q,F)=>F.set((j-.5)*.15+.21*q,-q*.42,q*.14+.024*k(q*7)),.15,.41)}else{if(m===1&&(w.box(0,-.49,0,.266,.322,t*2+.68,"timber",14792333),a&&(w.rod(y(0,-.486,t*.95),y(0,-4.93,-t*2.54),.17,.22,"wood",12294520,9),w.box(0,-2.22,-t+.18,.317,4.55,.348,"timber",14464409),w.rod(y(0,-.44,-t*1.07),y(0,-2.47,-t*2.1),.117,.14,"timber"))),n&&b>0&&b<l&&(w.cyl(0,-2.21,g,.167,4.25,"wood",13020290,9),w.cyl(0,-2.255,g,.182,.53,"timber",6051912,9),w.rod(y(0,-.34,g),y(0,-2.29,-g),.077,.084,"timber",15843971,7)),w.box(0,.323,g,.177,1.798,.177,"wood",Z(15980473,.86+.14*c())),w.box(0,1.211,g,.214,.085,.203,"timber",14268296),li(w,0,.872,g,.124,5),li(w,0,.056,g,.117,3),v){const z=Z0(e,u[v-1]);for(const S of[.489,.989])r.rod(z.at(g,S),x.at(g,S),S<.5?.057:.084,S<.5?.058:.081,"wood",14859667,8)}a&&m===1&&v%10===3&&(w.cyl(0,1.73,g,.072,1.89,"wood",13151873,9),w.rod(y(0,2.56,g+.33),y(0,2.56,g-.63),.049,.054,"wood"),si(w,0,2.026,g-.397,.74,!0))}}}if(o)for(const m of[0,l]){const g=Z0(e,m),v=r.frame(g.p.x,g.p.y,g.p.z,g.rot);cd(v.frame(0,-.088,0,A/2),t*2+.07,3.86,!0);for(const b of[-1,1]){const x=b*(t+.036);li(v,0,1.932,x,.179,9);const w=g.at(x);i.disk(w.x,w.z,.25,w.y-.35,4);const z=m?1:-1;v.cyl(z*1.9,.52,x*1.72,.157,1.48,"wood",14730904,8),li(v,z*1.9,1,x*1.72,.164),v.rod(y(0,2.14,x),y(z*1.9,1.06,x*1.72),.049,.055,"fiber",12098415)}}}function Bu(r,e){const t=oe(990);for(const s of ea){if(!["north","bamboo","brook","pond","flowers","west","saddle","ridge","bank","ford"].includes(s.name))continue;const i=Ns(s,s.name==="north"?.54:.486);for(let o=1;o<i.length-1;o++){const a=i[o],{x:n,z:c}=a;if(ae(n,c)<17.6||mt(n,c,.55))continue;const l=(i[o+1].y-i[o-1].y)*.5;if(H(l)<.065&&Pe(n*.25,c*.25)<.18||s.name==="flowers"&&c>-8||s.name==="brook"&&n<80||s.name==="pond"&&c>-38||s.name==="bamboo"&&c>74)continue;const h=be(n,c),d=Z0(i,o).rot,f=r.get(n,c).frame(n,h,c,d),p=s.width*(.83+t()*.085),u=(a.distanceTo(i[o-1])+a.distanceTo(i[o+1]))*.5,m=t()>.58?1:t()*.97-.49;for(const[g,v]of[[-1,m],[m,1]]){if(g===v)continue;const b=Z(13618878,.72+.35*t()),x=p*(v-g),w=p*(v+g)*.5,z=.297+t()*.06,S=f.point(0,-.115+z*.5,w);f.box(0,-.115,w,u+.056,z,x-.013,"slab",b,N(t()*.01,0,l*.052)),e.tread(S.x,S.z,S.y,u+.056,x,d)}if(o%3===0&&s.name==="north")for(const g of[-1,1])f.box(0,.027,g*(p+.12),u*2.68,.31,.292,"granite",Z(11316898,.69+t()*.34),N(.04,0,Oe(l,u)))}}}function Uu(r,e,t){const s=new $e;for(const{name:a,path:n,w:c}of kl){a==="stone"?Vu(s,n,c,t):Eu(s,n,c,a,t);for(const l of[-1,1]){const h=l*(c-.138);for(let d=0;d<n.length-1;d++)t.wall(Z0(n,d).at(h),Z0(n,d+1).at(h),.202,1.14)}s.finish(r,e,"山径 · "+a)}const i=s.frame(wn.x,be(wn.x,wn.z)-.118,wn.z,.281);cd(i,6.19,4.86),td(r,i.frame(0,4.49,.336),"石井村",2.98,.79);for(const a of[-1,1]){const n=i.point(a*3.095,0,0);t.disk(n.x,n.z,.429,n.y-.48,5.45);const c=i.frame(a*3.1,0,0);c.rod(y(0,.77,1.056),y(0,3.303,0),.162,.149,"timber"),c.rod(y(0,.77,-1.056),y(0,3.303,0),.162,.149,"timber");for(const l of[-1,1])c.box(0,.258,l*1.131,.65,1.04,.637,"slab",ei)}s.finish(r,e,"山门");const o=new M3(42);Bu(o,t),o.finish(r,e,"青石阶")}function F2(r,e,t,s,i,o,a,n,c,l){const h=r.frame(e.x,e.y,e.z,N(s,t,i),5),d=.22+.11*T(c);h.patch("vines",Z(n,.88+.19*k(c)),l?8:4,l?7:5,(f,p,u)=>{const m=f*2-1,g=H(m),v=Math.pow(W(.002,k(p*A)),l?.45:.65),b=l?.87+.13*T((p-.3)*A*5.92):.95+.05*T(13*p),x=m*a*v*b*(l?1.29-.66*p:.9+.27*p),w=o*(d*k(A*p)-.11*p*p+.12*g*v+.058*k(c+6.12*p)*m),z=o*(p+(l?.133:.053)*g*v*(1.41*p-.91)+.05*m*v);u.set(x,w,z)},1,1,(f,p)=>(.61+.47*p)*(.83+.27*H(2*f-1)+.34*+(f===.5)),!0),h.shape("vines").fasten(h.at,o,4)}function Gu(r,e,t,s){const i=r.frame(e.x,e.y,e.z,N(.19*T(t),t,.12*k(t))),o=.63+s*.55;i.tube([y(),y(.013*o,-.06*o,0),y(0,-.102*o,.01*o)],[.009,.01,.016],"wood",8623171,6),i.loft([[-.374,.006],[-.364,.048],[-.334,.073],[-.3,.08],[-.26,.066],[-.211,.037],[-.18,.046],[-.15,.051],[-.126,.046],[-.105,.021],[-.101,.007]].map(([a,n])=>[a*o,n*o,n*o,a*a*.17*o,.011*o]),"produce",s<.68?9938249:14520633,12,(a,n,c)=>(a.x+=.003*k(n*7),(.788+.258*T(n*5)*T(n*3))*(c<2?.84:1))),i.ball(.023*o,-.374*o,.01*o,.013,.006,.012,"dark",9269821,5)}function Wu(r,e,t,s){const i=r.frame(e.x,e.y,e.z,N(-.44,t,.3));for(let o=0;o<5;o++){const a=o*U/5;i.ball(s*.031*T(a),s*.031*k(a),.015,s*.031,s*.021,.018,"plain",o%2?16438650:15840047,5,N(0,0,a))}i.ball(0,0,.017,.018,.016,.022,"plain",13397011,6)}function Hu(r,e,t,s){const i=oe(s),o=Math.floor(e/.56),a=[7244602,8425556,5668929,2639910,6717499];for(let l=0;l<o;l++){const h=-e*.5+.44+l*.55;r.box(h,.131,0,.35,.1,t-.23,"bark",8611922);for(let d=0;d<Math.floor(t/.62);d++){const f=-t/2+.43+d*.58,p=.176+i()*.141;for(let u=0;u<8;u++){const m=2.397*u+i()*.4;F2(r,y(h,.18,f),m,-.17-u*.179,i()*.34-.17,p*(1.06-.045*u),p*(.226+i()*.16),u>5?10137427:a[Math.floor(i()*5)],m+l,!1)}}}const n=r.frame(0,0,-t*.28);for(const l of[-.48,-.19,.19,.48]){n.cyl(l*e,1,0,.04,2.36,"wood",15849620,8,.031);for(let h=0;h<7;h++)n.cyl(l*e,.29*h+.224,0,.042,.015,"dark",14794113,8)}for(const l of[.83,1.43,2.03]){n.rod(y(-e*.54,l,0),y(e*.54,l,0),.034,.035,"wood");for(const h of[-.48,-.19,.19,.48]){n.ring(h*e,l+.04,0,.044,.044,.01,"fiber",13611125,8,4),n.ring(h*e,l-.04,0,.044,.044,.01,"fiber",12031852,8,4);for(const d of[-1,1])n.rod(y(h*e-.05,l+.054*d,.034),y(h*e+.05,l-.055*d,.034),.01,.011,"fiber",12098152,5)}}const c=Math.max(6,Math.round(e/.417));for(let l=0;l<c;l++){const h=e*((l+.5+i()*.28)/c-.5),d=[],f=i()>.5?1:-1,p=U*i();for(let g=0;g<20;g++){const v=ee(1,g/15),b=V(.184,2.092,v)+.052*k(g*1.13+p),x=h+.121*k(p+g*.46)+.036*T(g*1.496)+f*.079*W(g-15,0),w=.049*k(p+g*.83)+.035,z=y(x,b,w);if(d.push(z),g<3||g>5&&g<13&&i()<.36)continue;const S=i()>.38?1:-1,j=g*2.395+p,q=z.clone().add(y(.128*T(j),.03+i()*.074,S*(.07+.074*i())));n.tube([z,q],[.007,.0039],"plain",7504949,4);const F=.145+i()*.183;if(F2(n,q,(S>0?0:A)+.83*T(j),i()*.76+.34,.56*k(j),F,F*(.43+i()*.24),a[Math.floor(i()*a.length)],j,!0),i()<.142&&Wu(n,q,j,.54+i()*.46),g===6||g===15){const P=[];for(let L=0;L<17;L++){const D=U*L/7,R=.024-L*83e-5;P.push(z.clone().add(y(f*L*.011,.11*L/16+R*k(D),R*T(D))))}n.tube(P,.0021,"plain",9935672,3)}}if(n.tube(d,d.map((g,v)=>.014-53e-5*v),"plain",6910005,5),l%3===1)continue;const u=d[9+Math.round(i()*8)],m=u.clone().add(y(.072,-.043,.136));n.tube([u,m],[.008,.011],"plain",7901489,5),Gu(n,m,l*.63,i())}}function A2(r,e,t,s,i,o,a,n,c,l,h=.013){const d=oe(l);r.shape(n);for(let f=0;f<o;f++){const p=U*(f+a)/o+.004/e,u=U*(f+a+1)/o-.004/e,m=Z(c,.67+d()*.562),g=(d()-.5)*.014,v=e+g,b=s+i+g,x=(q,F,P)=>y(k(q)*F,P+k(q*42.7+a)*.004,T(q)*F),w=q=>[[p+q/e,t+q],[p+q/e,v-q],[u-q/e,v-q],[u-q/e,t+q]],z=[w(.003),w(.003),w(h)],S=[s,b-h,b];for(let q=0;q<4;q++){const F=(q+1)%4;for(let P=0;P<2;P++){const L=(D,R)=>x(z[R][D][0],z[R][D][1],S[R]);r.panel(L(q,P),L(F,P),L(F,P+1),L(q,P+1),n,m,void 0,void 0,P===0?.82:.96)}}const j=z[2].map(([q,F])=>x(q,F,b));r.panel(j[0],j[1],j[2],j[3],n,m)}}function Ou(r){const e=r.frame(0,12,0);J3(e);const t=oe(63);for(let s=0;s<53;s++){const i=U*t(),o=T(i)*1.491,a=k(i)*1.491;(t()<.51||a<.1)&&e.ball(o,.09+t()*.11,a,.05+t()*.094,.02+t()*.1,.081,"moss",11385969,7)}for(let s=0;s<7;s++)A2(e,2.14+s*.58,1.56+s*.58,-.036,.088-s*.0047,22+5*s,s%2*.5,"flagstone",s===5?12039852:13288885,s*47,.012);A2(e,6.79,6.42,-.021,.057,54,0,"flagstone",11711918,71);for(let s=0;s<144;s++){const i=U*t(),o=1.51+t()**1.71*.33,a=T(i)*o,n=k(i)*o,c=.023+t()**2*.105;e.ball(a,.039+t()*.046,n,c,c*(.28+t()*.34),c*.78,"moss",Z(12632965,.52+t()*.7),5)}}function P2(r,e,t,s,i,o,a,n){const c=r.frame(e,o,t,a),l=oe(L2(e,t));n.box(e,t,o-.18,s,i,.93,a,!1),c.box(0,.04,0,s,.22,i,"bark",7690814);for(let h=0;h<4;h++){const d=c.frame(0,0,0,h*A/2),f=h%2===0?s:i,p=h%2===0?i:s;d.box(0,.13,p/2,f+.12,.23,.131,"wood",14003840);for(const m of[.41,.66])d.rod(y(-f*.53,m,p*.5),y(f*.53,m+.022,p*.5),.027,.031,"wood");const u=Math.ceil(f/.6);for(let m=0;m<=u;m++){const g=(m/u-.5)*f;d.cyl(g,.42,p*.5,.036,.83+l()*.147,"wood",15784100,6,.031);for(const v of[.42,.67])d.cyl(g,v,p*.5,.059,.06,"fiber",14463355,6)}}Hu(c,s,i,L2(e,t))}function L2(r,e){return Math.floor(r*1241+e*291)}function Nu(r,e,t,s,i){const o=r.frame(e,12,t,s);i.box(e,t,11.89,2.85,1.2,1.26,s,!1);for(const h of[-1,1])for(const d of[-1,1])o.box(h*1.24,.49,d*.419,.12,.96,.12,"timber"),d<0&&o.cyl(h*1.31,1.15,d*.5,.064,2.49,"wood",13871222,7);o.box(0,.905,0,2.94,.115,1.18,"board"),o.box(0,2.29,-.49,2.98,.081,.087,"timber");const a=(h,d,f)=>{const p=.049*(1-(h*2-1)**2);return f.set((h-.5)*3.13,2.344-d*.302+.014*T(h*26)-p-.069*k(d*A),-.71+d*1.51)},n=o.frame(0,0,0,0,5);for(const h of[-1,1]){const d=y(1.411*h,2.047,.8),f=y(h*1.31,2.28,-.5);o.rod(f,d,.039,.034,"wood",14663818,8),o.rod(y(h*1.31,1.482,-.5),y(h*1.372,2.11,.294),.024,.03,"wood",14333569,7),o.cyl(h*1.31,2.264,-.5,.073,.11,"fiber",13144665),o.rod(d,y(h*1.527,2.013,.8),.041,.044,"dark",15515266,8),S4(o,y(h*1.35,1.966,.78),y(h*1.313,1.251,-.492),.007,5)}o.rod(y(-1.53,1.992,.779),y(1.53,1.992,.779),.03,.03,"wood",11903082,9);const c=10644290;o.patch("linen",c,27,11,a,3.13,1.58,(h,d)=>.721+.092*T(h*23)+.193*d);for(let h=0;h<11;h++){const d=n.frame(0,0,0),f=h/11,p=h===0||h===10;d.patch("awning",p?5456685:Z(c,.75+.165*T(h)),10,8,(u,m,g)=>{a(f+u/11,1,g),g.y-=m*(.121+.05*k(A*u)+.012*T(h*7.35)),g.z+=m*(.036*k(2.71*u+h*2.47)+.033)},.282,.184,(u,m)=>m===.75?1.91:m===.875?.53:.83+.18*m),d.shape("awning").drape(11,.176)}const l=oe(14523);for(const h of[-1.33,1.28]){const d=y(h,1.987,.292),f=.45+.08*l();o.rod(d,d.clone().add(y(0,-f,0)),.005,.006,"fiber");for(let p=0;p<18;p++){const u=p*2.39,m=f*p/18,g=.84+l()*.43,v=d.clone().add(y(.04*T(u),-m,.04*k(u)));o.rod(d.clone().add(y(0,-m+.037,0)),v,.006,.005,"wood",9996354,4,!1);const b=Z(l()<.77?11874844:8270357,.713+.43*l()),x=[v,v.clone().add(y(.03*T(u),-.037*g,.03*k(u))),v.clone().add(y(.051*T(u),-.084*g,.054*k(u))),v.clone().add(y(.047*T(u),-.14*g,.049*k(u)))];o.tube(x,[.009,.02,.014,.0022],"produce",b,6)}}br(o,-.9,.98,.11,.36,.16,10364434),br(o,.01,.98,.08,.36,.14,15840574),br(o,.913,.98,.1,.36,.24,7310134),ta(o,-.73,0,.1),Jo(o,.47,0,.091,1.24,!0),oi(o,1.76,0,.14,.36,.86)}function Qu(r,e,t){const s=new $e;Ou(s),su(r,e),t.finish=(p,u)=>{const m=ae(p,u);return m>=1.56&&m<6.2?12.052-Math.floor((m-1.56)/.58)*.0047:m>6.42&&m<6.79?12.036:t.support(p,u)},t.disk(0,0,1.56,11.68,1.41,!1);for(const p of[-1,1])t.disk(p*1.25,0,.144,12,2.66,!1);P2(s,-9.5,2.36,4.11,2.82,12,-.34,t),P2(s,12.67,5.55,3.45,2.48,12,.31,t),Nu(s,-7.66,-6.41,.17,t),y1(s,-11.17,-3.25,12,2.91,1.93,1.27),y1(s,20.26,-.12,11.92,2.88,1.95,-.32),y1(s,6.4,18.14,11.91,3.37,1.94,-1.28);const i=s.frame(14.06,12,-5.94,-.16);Dr(i,0,0,0,8),t.box(14.06,-5.94,11.9,1.88,1.1,1.6,-.16),ta(s,14.04,12,-4.71,.87,.55,.72),Jo(s,13.25,12,-4.61,1.1,!0);const o=s.frame(-5.35,12,-6.97,.13);oi(o,0,0,0,.47,.83),oi(o,.22,0,.77,.35,.64),br(o,0,.846,0,.39,.159,15649925);const a=s.frame(-4.23,12,9.19,-.29);a.box(0,.537,0,1.09,.15,1.49,"board");for(const p of[-1,1]){const u=a.frame(p*.666,.5,0,N(0,0,A*.5));u.cyl(0,0,0,.112,.281,"wood",14925966),u.ring(0,0,0,.484,.484,.049,"wood",13150337),u.ring(0,0,0,.524,.524,.021,"metal",Xt);for(let m=0;m<6;m++){const g=m*A/6,v=k(g)*.47,b=T(g)*.47;u.rod(y(-v,0,-b),y(v,0,b),.017,.016,"wood")}a.rod(y(.379*p,.5,-.667),y(.44*p,.22,2.23),.046,.04,"wood"),a.box(p*.54,.769,0,.072,.38,1.49,"board")}t.box(-4.23,9.38,12,1.35,2.01,1.15,-.29,!1),a.box(0,.757,-.692,1.08,.39,.072,"wood"),a.box(0,.737,.692,1.08,.32,.072,"wood"),Jo(a,-.21,.61,-.284,.9,!0),Jo(a,.23,.61,-.231,.798,!0);const n=s.frame(7.21,12,4.64,1.11);for(const p of[-1,1])n.box(.92*p,.27,0,.22,.56,.56,"slab");n.box(0,.55,0,2.72,.122,.543,"wood"),t.box(7.21,4.64,11.89,2.65,.57,.7,1.11,!1);const c=[[-5.93,3.36,.4],[15.46,-4.23,-.95],[2.14,-13.95,-.46],[-2.18,17.02,.86],[-23.3,10.56,.94],[-44.76,21.79,.61],[35.72,4.95,.29],[52.03,6.7,2.77],[50.41,32.21,-1.76],[43.51,48.86,.93],[-11.9,-65,.35],[5.12,-46.31,.17],[-51.4,-22.21,1.43],[-78.8,44.34,.39],[73.78,-121.12,.61],[134.74,-122.15,-1.42],[-94.62,-91.98,1.54],[33.13,-83.3,2.51],[-1.49,84.67,.43]];for(const[p,u,m]of c){const g=be(p,u);if(t.blocked(p,u,g+.2,.33,2.8)||ae(p,u)>12&&Le(p,u)>.27)continue;const v=s.frame(p,g,u,m);v.cyl(0,.013,0,.238,.53,"granite",11512217,8,.175),v.box(0,1.42,0,.146,2.81,.156,"timber",14269843),v.box(.21,2.67,0,1.06,.106,.118,"wood",13210210),v.rod(y(.025,2.19,0),y(.36,2.66,0),.039,.039,"dark",16110233,6),v.box(0,2.79,0,.193,.087,.182,"bronze",11176529);for(let b=0;b<4;b++)v.ring(0,2.47+b*.031,0,.102,.099,.016,"fiber",13478512,7,4);si(v,.565,2.096,0,.806,ae(p,u)>27),t.disk(p,u,.168,g-.12,2.96)}const l=oe(364),h=s.frame(0,0,0,0,0),d=[11544339,13713947,13317400,15496485,9644567,11616791,15311937];function f(p,u){const m=Z(d[Math.floor(l()*d.length)],.67+l()*.59),g=p.shape("plain"),v=p.push(g,0,.004,0,.5,.5,m,.75);for(let b=0;b<=20;b++){const x=b===20?0:b,w=x<19?(x-9)*.243:A,z=u*(x===19?.17:x%4===1?1-H(x-9)*.04:x%2===0?.64-H(x-9)*.032:.256),S=k(w)*z,j=T(w)*z,q=p.push(g,S,.003+H(S)*.13+j*.051,j,S/u,j/u,m,b%2===0?.72:1.16);b&&g.idx.push(v,q-1,q)}}for(let p=0;p<101;p++){const u=U*l(),m=1.074+.429*l();k(u)<-.53&&l()>.32||f(h.frame(T(u)*m,13.064+l()*.008,k(u)*m,l()*U),.038+.054*l())}N4(r,s.finish(r,e,"古井 · 村心广场"))}const C2=["twig","stem","blade","pinna","leaf","petal","pollen","spike","lobe","needle","cane","floret","spray","crown"];function ld(r,e=!1){const t=new Kt;let s=0,i=0;for(const{s:d,key:f}of r.buckets.values()){if(C2.indexOf(f)<0)throw Error("Unknown organ "+f);s+=d.start,i+=d.idx.length}const o=new Float32Array(s*3),a=new Float32Array(s*3),n=new Float32Array(s*3),c=s>65535?new Uint32Array(i):new Uint16Array(i);let l=0,h=0;for(const{s:d,key:f}of r.buckets.values()){const p=C2.indexOf(f);o.set(d.p,l*3),a.set(d.c,l*3);for(let u=0;u<d.idx.length;u++)c[h++]=l+d.idx[u];for(let u=0;u<d.start;u++){const m=(l+u)*3;n[m]=d.uv[2*u],n[m+1]=d.uv[2*u+1],n[m+2]=p+(e?16:0)}l+=d.start}return t.setAttribute("position",new Yt(o,3)),t.setAttribute("color",new Yt(a,3)),t.setAttribute("veins",new Yt(n,3)),t.setIndex(new Yt(c,1)),t.computeVertexNormals(),t.computeBoundingSphere(),t}const $u=zl+`
attribute vec3 veins;
uniform vec4 uSurface;
uniform vec3 uPlayer;
uniform float uTime;
varying vec3 vPos,vNormal,vPigment,vOrgan;
varying float vGrowth,vSector;
float ramp(float v){return clamp(v,0.,1.);}
void main(){
 vec4 world=instanceMatrix*vec4(position,1.);
 vec3 p=world.xyz;
 vec3 root=instanceMatrix[3].xyz;
 mat3 m=mat3(instanceMatrix);
 vec3 n=m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
 float rise=ramp(position.y);
 bool crown=veins.z>15.;
 float k=veins.z-(crown?16.:0.);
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
    p.xz+=size*tip*lean;
    p.y-=size*rise*(.682*touch+.057*wind*wind);
    n.xz+=n.y*lean*rise;
 }
 vPos=p;
 vNormal=n*inversesqrt(max(.000001,dot(n,n)));
 vOrgan=vec3(veins.xy,k);
 vSector=crown?1.:0.;
 vGrowth=rise;
 vPigment=color*instanceColor;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Iu=At+os+`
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
 float crown=vSector;
 // Tendrils can cross the third person sightline. Dither only the part
 // obstructing the figure, leaving the unoccluded outline intact.
 if(d<7.5&&crown>.5){
    vec3 line=uPlayer+vec3(.0,1.274,.0)-cameraPosition;
    float t=clamp(-dot(toEye,line)/max(.01,dot(line,line)),0.,1.);
    float hide=distance(vPos,cameraPosition+t*line);
    float valid=1.-smoothstep(10.,15.,length(line));
    float visible=mix(1.,smoothstep(.51,.854,hide),valid)*smoothstep(.085,.284,d);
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
       float fibre=.094*sin(31.*x+.53*pro)+.028*cos(x*127.+2.1*pro);
       vein=.448*smoothLine+.19*edge+fibre;
       col*=mix(vec3(.777,1.039,1.29),vec3(1.25,1.086,.831),pro*.813+edge*.187);
       // Dry tips and a fine split follow the midrib, independent of wind.
       float weathered=noise2(vOrgan.xy*vec2(18.1,6.4));
       float split=smoothstep(.796,.988,weathered+.177*edge)*smoothstep(.49,.982,pro);
       col=mix(col,vec3(.252,.177,.047),split*.736);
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
    glossColor=vec3(.742,.86,.697);
    if(type==10.){
       gleam=.213+.109*patchy;
       glossColor=vec3(.648,.827,.821);
       ambient=1.04;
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
`,hd=`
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
`,Yu=hd+"void main(){float k,coarse;branchMask(k,coarse);gl_FragColor=vec4(1.);}",_u=At+os+hd+`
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
 vec3 col=mix(vPigment,trueColor,k==5.?.442:.569)*(.497+.323*wash+.287*tip);
 if(k==2.)col*=vec3(.723,.836,.937);
 if(k==3.)col*=mix(vec3(.836,1.,1.271),vec3(.578,.896,1.427),coarse);
 float frost=uSurface.y;
 col=mix(col,vec3(.71,.77,.836),frost*(.11+.741*wash)*sunNormal.y);
 vec3 c=shadeSurface(vPos,sunNormal,sunNormal,col,.061,.688+.193*tip,.694);
 c+=col*pow(sat(dot(-dir,uLight)),3.)*.213*uSun;
 gl_FragColor=vec4(haze(c,vPos),1.);
}
`;function on(r,e=!1,t=!1){return new Te({name:e?"草木 · 近影":t?"树梢 · 远叶":"草木 · 透射",uniforms:r.uniforms,vertexShader:$u,fragmentShader:t?e?Yu:_u:e?"void main(){gl_FragColor=vec4(1.);}":Iu,vertexColors:!0,side:nt,colorWrite:!e})}const Xu=15046945,D2=16760108,qi=5994794,Xo=7245868,El=5206301,dd=7902501,Ku=[0,0,0,0,0,0,0,0,16075653,8276914,16775390,16756239],Xc=A*.5;function Hr(r){return y(k(r),0,T(r))}function fd(r,e,t,s,i,o,a){r.rod(e,t,s,i,"stem",o,a===0?5:3,!1)}function po(r,e,t,s,i,o,a,n,c="blade"){const l=n===0?6:n===1?4:2;r.patch(c,a,n===0?2:1,l,(h,d,f)=>{const p=h-.5,u=k(A*d),m=c==="blade"?.036+1.128*(1-d)**.678:.019+u**.667,g=p*t*m,v=o*d;f.set(g*T(v)+d*d*t*o*.492,s*d-i*d*d+g*k(v)+t*u*(.161-.253*H(p)),e*d*(.863+.137*d))},1,1,(h,d)=>(.41+.628*d)*(.928+.137*h))}function Zu(r,e,t,s,i,o){const a=oe(o),n=e===10,c=e===8,l=e===5,h=e===11,d=l?5:n?17:h?10:8,f=l?.168:n?.289:c?.198:.243,p=n?.154:c?.354:l?.428:.278;if(i===3){const m=r.shape("petal"),g=r.push(m,0,-.07*t,0,.5,0,s,.61);for(let v=0;v<7;v++){const b=v*U/6,x=r.push(m,1.109*t*k(b),t*(p+.251*T(3*b)),1.109*t*T(b),.5+.5*k(b),1,s,1.03);v&&m.idx.push(g,x-1,x)}return}if(i===2){const m=l?5:n?9:8,g=r.shape("petal");for(let v=0;v<=m*2;v++){const b=v*A/m,x=(v%2?.877:1.046)*t,w=t*(p+.183*k(b*3+1.9)+.136*T(b*2));r.push(g,0,0,0,.5,0,s,.662);const z=r.push(g,k(b)*x,w,T(b)*x,v%2,1,s,v%2?.918:1.17);v&&g.idx.push(z-3,z-2,z)}r.cyl(0,t*.106,0,t*f,t*.193,"pollen",D2,5,f*.872*t,!1);return}const u=i&&n?13:d;for(let m=0;m<u;m++){const g=U*(m+.083*(a()-.5))/u,v=a()-.441,b=t*f*.47,x=(a()-.487)*(.481+(n?.26:0)),w=r.frame(k(g)*b,(a()-.5)*.064*t,T(g)*b,N(-x,g,.307*v)),z=t*(.868+a()*.249-.52*f),S=t*(l?1.024:c?.629:n?.188:.497)*(.818+.347*a()),j=t*(.624+.371*a()),q=l?3:n?2:4,F=Z(s,.742+.419*a()),P=a()*.47+.541;w.patch("petal",F,i===0?q:1,i===0?5:2,(L,D,R)=>{const B=L*2-1,O=k(D*A),Q=l?.104:c?.078:h?.081:.042,$=(1-H(B))*Q-B*B*Q*.514,_=.046+Math.pow(O*.783+k(D*Xc)*.64,.757);R.set(B*.5*S*_*(1-.434*D**5)+S*v*D*D*.323,p*j*D+.083*t*k(D*A*1.42+P*.25)*D+S*B*B*D*.198+.052*t*O*(1-P+B*v)+.032*t*D*T(B*A*2+v*3.5),D*z-t*($+.11*B*B)*D**3)},1,1,(L,D)=>.471+.617*k(D*Xc)+.091*T(L*A*4)*D)}if(r.loft([[-.072*t,.064*t],[-.037*t,.219*t],[.021*t,.292*t]],"stem",qi,i?5:9),r.loft([[0,f*t],[.129*t,f*t*1.04],[.213*t,f*t*.531],[.23*t,.001*t]],"pollen",c||n?D2:l?16761962:Xu,i?6:12,(m,g,v)=>.59+.234*v),!(i||t<.068)){for(let m=0;m<47;m++){const g=Math.sqrt((m+.46)/47),v=f*t*g,b=m*2.39996+.137*a(),x=t*(.223-.112*g*g),w=y(v*k(b),x,v*T(b)),z=Z(a()<.232?16499004:m%7?14251543:11093770,.69+.736*a()),S=w.clone().add(y(.023*t*k(b),t*(.012+a()*.062),.026*t*T(b)));r.rod(w,S,t*.027,t*.016,"pollen",z,3,!1),m>=32&&r.rod(S,S.clone().add(y(.013*t*k(b),.017*t,.023*t*T(b))),t*.01,t*.016,"pollen",16106805,3,!1)}for(let m=0;m<7;m++){const g=r.frame(0,-.087*t,0,m*2.4);po(g,.409*t,.108*t,.192*t,.17*t,.314,El,2,"leaf")}}}function Ju(r,e,t,s){const i=oe(1932+e*311+s*773),o=Ku[e],a=e===10?7:6,n=e===8?[16341658,14038374,16423073,16085862]:e===11?[16759820,16748032,16764437]:[16447972,16776954,15725565];for(let c=0;c<a;c++){const l=c*2.4+i()*.62,h=c?.089+.083*c+.123*i():.054,d=n[me(i()*n.length)]||o,f=(e===10?.091:.133)*(.713+.493*i()),p=c===0?.951+.098*i():.574+.316*i()+.116*(1-h),u=Hr(l).multiplyScalar(h),m=Hr(l+Xc).multiplyScalar(i()-.5),g=y(u.x,p,u.z),v=y(u.x*.55+m.x*.149,.578*p,u.z*.49+m.z*.132),b=y(u.x*.105,0,u.z*.105),x=y(u.x+.616*(i()-.5),.404+i()*.866,u.z+.626*(i()-.5)).normalize(),w=new Ae().setFromUnitVectors(y(0,1,0),x),z=i()*49271,S=oe(463+c*23+e*173+s*33);if(!(t===3&&c>3)&&!(t===2&&c>4)){if(t>=2){const j=r.shape("stem"),q=y(-T(l)*.012,0,k(l)*.012),F=r.push(j,b.x+q.x,b.y,b.z+q.z,0,0,qi,.49);r.push(j,b.x-q.x,b.y,b.z-q.z,1,0,Xo,.87),r.push(j,g.x,g.y,g.z,.5,1,Xo),j.idx.push(F,F+1,F+2)}else{const j=.0037+S()*.0038;r.tube([b,v,g],[j,j*.777,j*.585],"stem",S()<.5?dd:qi,t?3:5);for(let F=1;F<=5;F++){const P=.16+F*.112,L=F*2.419+l,D=.092+(.889-P)*.243,R=P<=.578?b.clone().lerp(v,P/.578):v.clone().lerp(g,(P-.578)/.422),B=r.frame(R.x,R.y,R.z,L);if(po(B,D*.877,D*(e===8?.16:.258),D*.814,D*(S()*.61+.188),1.109*S()-.571,Z(S()>.5?qi:Xo,.78+.464*S()),t+1,"leaf"),t===0&&F<4){const O=B.frame(0,D*.227,D*.316,(F%2?1:-1)*.767);po(O,D*.513,D*.183,D*.187,D*.081,.572,El,2,"leaf")}}const q=r.frame(b.x,.032,b.z,l);for(let F=0;F<(t?2:5);F++){const P=q.frame(0,.015*F,0,F*2.399+.27*S()),L=.166+.293*S(),D=.141+.197*S(),R=.095+S()*.186;if(po(P,D,.043+.039*S(),L,R,S()*2-1,Z(F%2?6194735:7704874,.71+S()*.613),t?2:1,"leaf"),F%2===1&&!t)for(const B of[-1,1]){const O=P.frame(0,L*.42-R*.176,D*.377,B*.711);po(O,.151,.021,L*.48,.107,.483*B,6456879,2,"leaf")}}if(c<3){const F=v.clone().add(y(.091*k(l+1.661),p*.34,.151*T(l+.33)));fd(r,v,F,.006,.004,Xo,t);const P=r.frame(F.x,F.y,F.z,w);P.loft([[-.027,.003],[-.016,.013],[.003,.019],[.019,.013]],"leaf",qi,7,(L,D,R)=>(L.y+=.011*k(3*D)*R/3,.53+.181*R)),P.ball(0,.016,0,.015,.017,.014,"petal",d,6)}}Zu(r.frame(g.x,g.y,g.z,w),e,f*(t===3?1.19:1),d,t,z)}}}function e5(r,e,t){const s=oe(13461+193*t);for(let i=0;i<[11,9,7,5][e];i++){const o=i*2.3999+s()*.279,a=.961-i*.073,n=.327+.191*s()+.18*(1-a),c=.247+a*(.829-.158*s()),l=Z(s()>.3?5734192:6850100,.627+.567*s()),h=r.frame(0,0,0,o),d=.113+s()*.089,f=s()*.75-.37,p=m=>y(n*f*m*m,c*(1.873*m-(1.169-.28*a)*m*m),m*n*(.24+m*.809)),u=e===0?13:7;if(e<2){const m=Array.from({length:u+1},(g,v)=>p(v/u));h.tube(m,m.map((g,v)=>.008-.0063*v/u),"stem",dd,e?3:4)}t5(h,e,p,u,d,l)}}function t5(r,e,t,s,i,o){if(e<2){const a=1/s;for(let n=2;n<=s;n++)for(const c of[-1,1]){const l=(n-.673+.141*c)*a,h=i*(.286+.71*k((1.11-l)*A))*(.79+.144*k(n*11.68+c)),d=t(l),f=t(l+.722*a),p=f.clone().sub(d),u=d.clone().lerp(f,.33),m=h*(1+.08*k(n*12.71+3*c)),g=y(c*m,.047*m,.33*m).addScaledVector(p,.728),v=p.clone().normalize().multiplyScalar(ee(.042+m*.112,p.length()*1.02)),b=.166+.273*k(1.793*n+c*3.414),x=Z(o,.817+.154*l+.132*k(n*9.126+c*4.82));r.patch("pinna",x,e?1:2,e?3:11,(w,z,S)=>{const j=w*2-1,q=k(A*z)**.642,F=e?1:.904+.096*T(A*(z*11-.133*j)),P=j*(.032+(.59-.153*z)*q*F);S.copy(u).addScaledVector(g,z).addScaledVector(v,P),S.x+=c*m*.04*q,S.y+=m*(.141*q-(.121+.138*b)*z*z+.072*q*(1-j*j)+b*P*z),S.z+=m*(z*z*.084-.038*q*H(j))},1,1,(w,z)=>.529+z*.46+.102*(1-H(2*w-1))+.076*l)}}else r.patch("pinna",o,e===2?2:1,e===2?6:3,(a,n,c)=>{c.copy(t(n));const l=k(A*n)**.665+.081;c.x+=(a-.5)*i*1.27*l,c.y-=(a-.5)**2*.21*l},1,1,(a,n)=>.442+.625*n)}function s5(r,e,t){const s=oe(2113+54*t);for(let i=0;i<[41,27,15,6][e];i++){const o=i*2.399+.479*s(),a=s()**1.45*.252,n=Hr(o).multiplyScalar(a),c=(.704+s()*.54)*(1-a*1.87),l=.046+.366*s()+.09*a,h=l*(.21+1.12*s()),d=.014+.029*s(),f=o+.79*s()-.46,p=s()>.882,u=Z(p?12034894:s()>.39?7574314:6786585,.73+.414*s()),m=s()*2.4-1.21,g=r.frame(n.x,-a*.067,n.z,f);if(e===3){const v=r.shape("blade"),b=g.push(v,-.034,0,0,0,0,u,.43);g.push(v,.034,0,0,1,0,u,.61),g.push(v,.021*m,c-.476*h,l,.5,1,u,1.09),v.idx.push(b,b+1,b+2)}else po(g,l,d*(e===2?1.433:1),c,h,m,u,e);if(!e&&i<2){const v=y(0,c*.811,0),b=y(0,c+.11,.08);g.tube([y(),v,b],[.003,.002,.001],"stem",11050056,3);for(let x=0;x<8;x++){const w=v.clone().lerp(b,.43+.07*x),z=g.frame(w.x,w.y,w.z,x*2.41);po(z,.023,.013,.059,.016,.21,14073192,2,"leaf")}}}}function o5(r,e,t){const s=oe(862+71*t);for(let i=0;i<(e===3?2:3);i++){const o=Hr(2.468*i+t*.59),a=(.866+.187*s())*(1-i*.154),n=.123+i*.041,c=o.clone().multiplyScalar(i===0?.045:n),l=y(c.x*.66,a*.589,c.z*.629),h=y(c.x,a,c.z),d=new Zt(t%2?5387148:4535945),f=new Zt(t%2?15976920:11257341),p=e===0?36:e===1?19:6;if(e===3){r.rod(y(),l,.029,.013,"stem",Xo,3,!1),r.rod(l,h,.081,.023,"spike",Z(9658315,.9),5,!1);continue}if(r.tube([y(),l,h],[.011,.008,.004],"stem",Xo,e===0?5:3),e===2){r.loft([[.58*a,.034,.043,l.x,l.z],[.644*a,.077,.073,l.x,l.z],[.81*a,.065,.068,l.x*.449+c.x*.551,l.z*.449+c.z*.551],[a,.008,.012,c.x,c.z]],"spike",10579175,6,(u,m,g)=>(.35+.256*g)*(.911+.114*T(m*2)));continue}for(let u=0;u<p;u++){const m=u/p,g=u*2.3999,v=l.clone().lerp(h,m),b=r.frame(v.x,v.y,v.z,g),x=(.079-.05*m*m)*(e?.983:1),w=d.clone().lerp(f,m**2);b.loft([[-.29*x,.119*x,.391*x,0,.409*x],[-.058*x,.41*x,.447*x,0,.536*x],[.294*x,.473*x,.368*x,0,.628*x],[.541*x,.017*x,.017*x,0,.616*x]],"spike",w,e?4:6,(z,S,j)=>.619+.158*j),(e===0||u%2===0)&&b.patch("petal",Z(w,1.181),2,2,(z,S,j)=>{j.set((z-.5)*x*k(A*S)**.41,x*(S*.618+.16),x*(.628+.465*S-.291*H(z-.5)))}),e||b.ball(0,x*.241,x*.975,.138*x,.089*x,.109*x,"pollen",15190426,4)}}if(!(e>1))for(let i=0;i<10;i++){const o=r.frame(0,.111+i*.024,0,i*2.4),a=y(0,.164-.01*i,.157+i*.023);fd(o,y(),a,.004,.003,Xo,e);for(let n=0;n<7;n++){const c=o.frame(a.x,a.y,a.z,(n-3)*.656);po(c,.152,.04,.068,.053,.124,n%3?El:qi,2,"leaf")}}}function i5(r,e,t){const s=new $e(0);return r===6?e5(s,e,t):r===7?s5(s,e,t):r===9?o5(s,e,t):Ju(s,r,e,t),ld(s)}const F1=9,a5=["凤尾蕨","芒草","波斯菊","羽扇豆","白菊","金鸡菊"];function n5(r,e,t){const s=on(r),i=new Int32Array(12),o=[],a=(S,j)=>(j-6)*2+(S&1);for(const S of t.values())for(let j=0;j<S.length;j++)i[a(j,S[j][3])]++;const n=Array.from(i,(S,j)=>{const q=6+me(j/2),F=j%2,P=[0,1,2,3].map(L=>{const D=i5(q,L,F),R=new xo(D,s,S);return R.name="草木 · "+a5[q-6]+" "+F+"."+L,R.instanceMatrix.setUsage(c0),R.instanceColor=new bs(new Float32Array(S*3),3),R.instanceColor.setUsage(c0),R.frustumCulled=!1,R.visible=!1,R.count=0,L<2&&R.layers.enable(6),e.add(R),R});return{raw:new Float32Array(S*19),levels:P,count:0,pick:[[],[],[],[]]}}),c=new Tt,l=new Zt,h=y(),d=new Ae,f=y(0,1,0),p=y(),u=oe(440159);for(const[S,j]of t){const[q,F]=S.split(":").map(Number),P=new Float32Array(j.length*F1);let L=1/0,D=-1/0;for(let R=0;R<j.length;R++){const[B,O,Q,$,_,C,G,I]=j[R],Y=a(R,$),J=n[Y],K=J.count++,X=E(.765+.597*C,.72,1.583),ie=u()*.34+.84,se=u();L=ee(L,O),D=W(D,O+C);const te=$===6?43:$===7?31:$===9?94:134;P.set([B,O+C*.51,Q,Y,K,1/(X*ie),te*(.731+.432*u()),se,$],R*F1);const re=$===8?16773353:$===9?15854335:$===10?16777207:$===11?16774106:16646103;c.compose(h.set(B,O,Q),d.setFromAxisAngle(f,G),p.set(_,C,_)),l.set(re).multiplyScalar(I*($===6?1.341:$===7?.871:1.074)),l.g*=.938+.105*u(),$===8&&(l.b*=.691+.538*u(),l.g*=.798+.373*se),$===9&&(l.r*=.813+.441*u(),l.g*=.84+.384*u()),c.toArray(J.raw,19*K),l.toArray(J.raw,19*K+16)}o.push({x:(q+.5)*22,z:(F+.5)*22,minY:L,maxY:D,values:P})}const m=y(0,1e6),g=y(1,0,0),v=y();let b=-1,x=0,w=0;const z=(S,j)=>{const q=S.levels[j],F=S.pick[j],P=S.raw;if(q.visible=!!(q.count=F.length),!q.visible)return;const L=q.instanceMatrix.array,D=q.instanceColor.array;for(let R=0;R<F.length;R++){const B=F[R]*19;for(let O=0;O<16;O++)L[16*R+O]=P[B+O];D[R*3]=P[B+16],D[R*3+1]=P[B+17],D[R*3+2]=P[B+18]}q.instanceMatrix.clearUpdateRanges(),q.instanceMatrix.addUpdateRange(0,16*q.count),q.instanceColor.clearUpdateRanges(),q.instanceColor.addUpdateRange(0,3*q.count),q.instanceMatrix.needsUpdate=q.instanceColor.needsUpdate=!0};return S=>{const j=r.cam;j.getWorldDirection(v);const q=Math.tan(j.fov*A/360)/j.zoom,F=q*ae(1,j.aspect);if(b===r.quality&&x===r.density&&H(F-w)<.033&&m.distanceToSquared(S)<.087&&v.dot(g)>.9973)return;m.copy(S),g.copy(v),b=r.quality,x=r.density,w=F;for(const _ of n)for(const C of _.pick)C.length=0;const P=E(.519/W(.1,q),.817,1.76),L=(.812+.188*x)*P,D=[1.362,2.419,3.032,3.726][b]*L,R=[3.653,5.264,7.533,9.128][b]*L,B=[8.223,12.877,16.49,20.19][b]*L,O=[.437,.653,.819,1][b],Q=T(.174+Math.atan(F)),$=[.638,.812,.951,1][b]*ee(1.07,x);for(const _ of o){const C=_.x-S.x,G=_.z-S.z,I=.5*(_.minY+_.maxY)-S.y,Y=16+.5*(_.maxY-_.minY),J=Math.sqrt(C*C+I*I+G*G);if(J>160*O+Y||C*v.x+I*v.y+G*v.z<J*Q-Y-3.12)continue;const K=_.values;for(let X=0;X<K.length;X+=F1){const ie=K[X]-S.x,se=K[X+1]-S.y,te=K[X+2]-S.z,re=Math.sqrt(ie*ie+se*se+te*te);if(re>O*K[X+6]||ie*v.x+se*v.y+te*v.z<re*Q-1.939)continue;const ce=K[X+3],ue=K[X+7],he=re*K[X+5];if(he>R&&ue>$*(1-.718*M(17,84,he)))continue;const ge=he<D?0:he<R?1:he<B?2:3;n[ce].pick[ge].push(K[X+4])}}for(const _ of n)for(let C=0;C<4;C++)z(_,C)}}function pd(r,e,t,s,i){const o=i>0?56:0,a=2*o+1,n=i>0?o/i:1,c=new Float32Array(a*a).fill(-1/0),l=y(),h=y(),d=y();for(const{key:f,model:p,slots:u}of r.groups.values())if(["bank","moss","ledge","granite","gneiss","strata"].includes(f))for(const m of u){const g=m.r;if(!(g<.24||H(e-m.x)>g+i||H(s-m.z)>g+i||m.y-g>t+1.4||m.y+g<t-3.5))for(const v of p.parts){const b=v.lods[0],x=b.getAttribute("position"),w=b.index,z=w?w.count:x.count;for(let S=0;S<z;S+=3){l.fromBufferAttribute(x,w?w.getX(S):S).applyMatrix4(m.m),h.fromBufferAttribute(x,w?w.getX(S+1):S+1).applyMatrix4(m.m),d.fromBufferAttribute(x,w?w.getX(S+2):S+2).applyMatrix4(m.m);const j=W(0,o+Math.ceil((ee(l.x,h.x,d.x)-e)*n)),q=ee(a-1,o+me((W(l.x,h.x,d.x)-e)*n));if(q<j)continue;const F=W(0,o+Math.ceil((ee(l.z,h.z,d.z)-s)*n)),P=ee(a-1,o+me((W(l.z,h.z,d.z)-s)*n));if(P<F)continue;const L=h.x-l.x,D=h.z-l.z,R=d.x-l.x,B=d.z-l.z,O=L*B-D*R;if(!(H(O)<1e-9))for(let Q=F;Q<=P;Q++)for(let $=j;$<=q;$++){const _=e+($-o)/n-l.x,C=s+(Q-o)/n-l.z,G=(_*B-C*R)/O,I=(L*C-D*_)/O;if(G<0||I<0||G+I>1)continue;const Y=l.y+G*(h.y-l.y)+I*(d.y-l.y);Y<=t+1.4&&(c[Q*a+$]=W(Y,c[Q*a+$]))}}}}return(f,p)=>{const u=E(o+Math.round((f-e)*n),0,a-1),m=E(o+Math.round((p-s)*n),0,a-1);return W(be(f,p),c[m*a+u])}}function r5(r,e,t,s,i,o){const{x:a,y:n,z:c,scale:l,angle:h}=s,d=pd(t,a,n,c,l*3.44),f=d(a,c);s.y=ee(n,f-.026*l);const p=l*(i==="pine*"?.62:i==="oak*"?.81:1.08),u=oe(Math.round(a*41+c*19+h*3456)),m=new $e,g=Z(i==="pine*"||i==="oak*"?15391683:13022887,.867).multiply(s.tint),v=6+me(4*u());for(let x=0;x<v;x++){let w=function($){const _=$?[B[$]]:B,C=$?[O[$]*.684]:O,G=u()>.5?1:-1,I=$?11:22;for(let te=1;te<=I;te++){const re=te/I,ce=$?$/22+re*(.333+.224*Q):re,ue=p*(F*ce*ce+.119*ce*k(ce*9+P)+($?G*re*(.527+.14*k(re*4)):0)),he=p*(.13+(q-.13)*ce),ge=a+S*he-j*ue,xe=c+j*he+S*ue,ye=d(ge,xe),fe=_[_.length-1],pe=L*($?.59:1)*(.04+.96*(1-re)**.86)*(.98+.09*k(P+re*13)),Ve=pe*(.044+.193*k(P+5*ce)),De=ye+Ve-.17*p*M(.678,1,re),Me=$?V(_[0].y,De,M(0,.34,re)):V(s.y+D,De,M(-.035,.457,re));if((ye<fe.y-.375*p&&ce>.451||Le(ge,xe)>.41)&&te>1){const je=fe.clone();je.y=ee(je.y,d(je.x,je.z))-.21*p,_.push(je),C.push(.013*p);break}_.push(y(ge,Me,xe)),C.push(pe)}$||(Q=(_.length-1)/22);const Y=_[_.length-1];if(Y.y=ee(Y.y,d(Y.x,Y.z)-.105*p),_.length<=2)return;const J=new Ft(_),K=_.length-1,X=K*2,ie=[],se=[];for(let te=0;te<=X;te++){const re=te/X,ce=J.getPoint(re),ue=ee(K-1,me(re*K)),he=V(C[ue],C[ue+1],re*K-ue);if(te>1&&te<X-1){const ge=J.getPoint((te-1.6)/X),xe=J.getPoint((te+1.6)/X);ce.y=V(ce.y,(ge.y+xe.y)*.5,.639)}ie.push(ce),se.push(he)}m.tube(ie,se,o,g,$?5:9)};const z=h+(x+.49*u())*U/v,S=T(z),j=k(z),q=1.44+u()*1.41,F=(u()-.5)*.76,P=u()*U,L=p*(.167+u()*.129),D=p*(1.047+u()*.853),B=[y(a+S*p*.13,s.y+D,c+j*p*.13)],O=[L*.694];let Q=1;w(0),B.length>12&&w(7+me(4*u())),B.length>18&&u()>.49&&w(13+me(3*u()))}const b=new ft(m.shape(o).geometry(),i1(r,o));return b.name="盘根 · "+i,Ml(b),e.add(b),b}const ud=r=>new Ft(r,!1,"catmullrom",.416),c5=y(0,1,0),l5=y(0,0,1);function h5(r,e,t,s,i,o,a){const n=e.length>6,c=ud(e),l=e.length-1,h=t[0]>.13,d=n?s>=10?32:14:s>=8?11:s>=6?8:5,f=n?s>=10?9:4:s>5?5:2,p=l*f,u=r.shape(i),m=u.start,g=y(),v=y(),b=y(),x=y(),w=y(),z=y(),S=y();let j=0;const q=i==="pine"?.47:.62,F=W(1,Math.round((n?t[1]:t[0])*U*q*.834));for(let P=0;P<=p;P++){const L=P/p,D=L*l,R=ee(l-1,me(D)),B=D-R,O=V(t[R],t[R+1],B);c.getPoint(L,x),c.getTangent(L,w),P===0&&g.crossVectors(w,H(w.z)>.917?c5:l5).normalize(),v.crossVectors(w,g).normalize(),g.crossVectors(v,w).normalize(),P>0&&(j+=S.distanceTo(x)),S.copy(x);const Q=n?1-M(.025,1.559,x.y):0,$=n?.121:.144,_=a+.44*k(L*3.921)+.37*L,C=n?0:Math.exp(-(((j-t[0]*2.32)/(.039+1.41*t[0]))**2)),G=1+.28*C,I=Math.sin(B*A);z.copy(g).multiplyScalar(k(D*8.332+a)).addScaledVector(v,T(D*7.824+a*.41)),x.addScaledVector(z,(n?.084:.14)*O*I);for(let Y=0;Y<=d;Y++){const J=Y*U/d,K=J+_,X=.37*T(5*K+.31*L)+.451*T(3*K+1.712)+.21*k(2*J-.71+a),ie=k(11*J+1.66*_),se=X*$+.017*ie+.031*k(7.46*D+J*5+a),te=.164*Q*W(0,T(8*J+a+.157*j)),re=O*G*(1+se+te),ce=O*(.021*k(3*K+5*L)+.046*k(8*J-3.71*D));b.copy(x).addScaledVector(g,re*T(J)).addScaledVector(v,re*k(J)).addScaledVector(w,ce);const ue=(.91+.181*X+.021*ie-.196*Q)*(1-.166*C),he=h&&n?Y/d*F/q:J*W(.029,t[0]*.64);if(r.push(u,b.x,b.y,b.z,he+.077*a+.031*k(D*.81+J*2),j+.373*a+ce,o,ue),Y&&P){const ge=m+P*(d+1)+Y,xe=ge-d-2;u.quad(xe,xe+1,ge,ge-1)}}}}const md=6373940,gd=8741188,Ra=6977587,d5=6658104,f5=3502920,R2=["青冈","槭树","松针","翠竹","朱枫","桃枝"],Qt=(r,e=0)=>y(k(r),e,T(r)),Kc=y(0,1,0),vd=(r,e,t,s=0,i=0)=>r.frame(e.x,e.y,e.z,N(-s,t,i));function $i(r,e){const t=E(e)*(r.length-1),s=Math.min(r.length-2,me(t));return r[s].clone().lerp(r[s+1],t-s)}function Ii(r,e,t,s,i){if(i===4)return;if(i>=2){if(i===3&&t<.0031)return;const a=r.shape("twig");for(let n=1;n<e.length;n++){const c=e[n-1],l=e[n],h=t*(1-.47*(n-1)/e.length),d=y().subVectors(l,c).normalize().cross(y(.47,1,.29)).normalize().multiplyScalar(h*(i===3?1.66:1.31)),f=r.push(a,c.x-d.x,c.y-d.y,c.z-d.z,0,0,s,.684);r.push(a,c.x+d.x,c.y+d.y,c.z+d.z,1,0,s,.935),r.push(a,l.x-d.x*.617,l.y-d.y*.617,l.z-d.z*.617,0,1,s,.741),r.push(a,l.x+d.x*.617,l.y+d.y*.617,l.z+d.z*.617,1,1,s,.978),a.quad(f,f+1,f+3,f+2)}return}const o=e.map((a,n)=>t*(1-.836*n/(e.length-1)));r.tube(e,o,"twig",s,i?3:t>.01?6:4)}function bd(r,e,t,s,i,o,a,n){const c=a===3,l=e*s,h=e*i*.083,d=c?"cane":"leaf";if(n>=2){const p=r.shape(d),u=r.push(p,0,0,0,.5,0,o,.53),m=t*.62;r.push(p,-m,.23*l-m*i*.24,e*.465,0,.465,o,.854),r.push(p,h,l,e,.5,1,o,1.21),r.push(p,m,.23*l+m*i*.24,e*.46,1,.46,o,1),p.quad(u,u+1,u+2,u+3);return}const f=n?3:c?7:6;r.patch(d,o,n?1:2,f,(p,u,m)=>{const g=p*2-1,v=i*(u-.24),b=k(A*u)**(c?.88:.711),x=c?.033+b*(1.136-.287*u):.041+b*(.756+.417*u),w=g*t*.5*x,z=u*(u-.138)*1.16;m.set(w*T(v)+h*u*u,l*z+w*k(v)+t*b*(.172-.187*H(g)-.073*g*g),e*u-t*.063*b*H(g))},1,1,(p,u)=>.597+.451*u+.129*k(A*u)+.094*(p-.64))}function p5(r,e,t,s,i,o){const a=r.shape("lobe"),n=r.push(a,0,0,0,.5,.094,i,.589),c=o===2?5:7,l=(c-1)*.5;let h=-1;for(let d=0;d<c;d++){const f=(d-l)/l,p=f*1.793,u=e*(1-.493*f*f)*(.939+.096*T(9.4*f+s*5.83)),m=o===0?8:o===1?4:2;for(let g=0;g<=m;g++){if(d>0&&g===0)continue;const v=g/m*2-1,b=H(v),x=1-b,w=p+v*(.897/l),z=o===0?g%2?.062:-.022:0,S=x===1?1:.293+.632*x**.632+z,j=u*S,q=j*k(w),F=j*T(w),P=t*(.618*F*F-.484*q*q)/e+.129*j*(1-1.413*b)+s*q*F/e*.372+j*k(w*6.2+s)*.069,L=r.push(a,q,P,F,.5+.495*q/e,.094+.89*F/e,i,.718+.345*j/e+.126*k(w*3.16)+.061*x);h>=0&&a.idx.push(n,h,L),h=L}}a.idx.push(n,h,n+1)}function V2(r,e,t,s,i){const o=oe(i);if(s){const c=r.shape("floret"),l=s>=2?5:15,h=r.push(c,0,0,0,.5,0,14645636,.917);for(let d=0;d<=l;d++){const f=d*U/l,p=d%3||l===5?e*1.029:e*.663,u=r.push(c,p*k(f),p*(.331+.195*k(2*f)),p*T(f),d%2,1,t,1.17+.136*T(f));d&&c.idx.push(h,u-1,u)}return}for(let c=0;c<5;c++){const l=-.27+.461*o(),h=r.frame(0,0,0,N(l,c*U/5,.217*(o()-.43))),d=e*(1.097+o()*.183),f=(.874+.178*o())*e;h.patch("floret",t,4,4,(p,u,m)=>{const g=p*2-1,v=.065+.676*k(A*u*.921)**.861+.392*u,b=u*f*(1-.26*g*g*u-.112*(1-H(g))**4*u**4);m.set(.5*g*v*d,e*(.126*u+.209*u*u+.124*g*g*u+.027*k(u*18+g)),b)},1,1,(p,u)=>.525+.63*k(A*u*.548)+.082*p)}const a=r.shape("pollen"),n=r.push(a,0,e*.286,0,.5,.5,16760640,1.32);for(let c=0;c<=7;c++){const l=c*U/7,h=r.push(a,e*.267*k(l),e*.172,e*.267*T(l),c%2,0,16225579);c&&a.idx.push(n,h-1,h)}if(o()<.648)for(let c=0;c<7;c++){const l=c*U/7,h=y(e*.291*k(l),e*(.412+.158*o()),e*.291*T(l));r.rod(y(),h,e*.017,e*.031,"pollen",16765780,3,!1)}}function Or(r,e,t,s,i,o,a){const n=r.shape("crown"),c=t.clone().sub(e);if(c.lengthSq()<1e-7)return;const l=c.clone().normalize(),h=y().crossVectors(l,H(l.y)>.947?y(0,0,1):Kc).normalize().applyAxisAngle(l,a),d=h.clone().cross(l).normalize();d.y<0&&d.negate();const f=(b,x,w,z)=>{const S=e.clone().addScaledVector(c,b).addScaledVector(h,x*s).addScaledVector(d,w*i);return r.push(n,S.x,S.y,S.z,.5+.5*x,b,o,z)},p=f(.543,.118,.801,.958),u=f(0,0,-.601,.411),m=f(.48,-1,.061,.756),g=f(1,.13,-.108,1.177),v=f(.693,.92,-.48,1.027);n.idx.push(u,m,p,m,g,p,g,v,p,v,u,p)}function u5(r,e,t){const s=.724+.17*t(),i=.377+.181*t(),o=[y(),y(.017,.07,s*.249),y(-.027,.114-.21*i,s*.581),y(.044,.129-.539*i,s*.809),y(.056,.159-i,s)];if(e===4){Or(r,o[0],o[4].clone().add(y(.123,-.211,.271)),.383,.294,Z(d5,.775),.07),Or(r,o[1],o[3].clone().add(y(-.194,-.094,.238)),.346,.242,Z(f5,.89),-.592);return}Ii(r,o,.0051,Z(Ra,.722),e);for(let a=0;a<9;a++){const n=(a+.914)/10,c=$i(o,n),l=(a%2?1:-1)*(.489+t()*.723),h=.122+t()*.184+.088*k(A*n),d=Qt(l,.351-n*.76).multiplyScalar(h).add(c),f=c.clone().lerp(d,.584).add(y(.021,.058,.016)),p=[c,f,d];Ii(r,p,.00298,Z(Ra,.794),e);for(let u=0;u<7;u++){const m=$i(p,.173+u*.136),g=l+(u===6?0:(u%2?1:-1)*(.371+t()*.931)),v=t()*.72-.614-.21*n,b=.117+.133*t(),x=b*(.129+t()*.114),w=Z(t()>.141?t()>.5?5608775:3962941:10136899,(.58+.572*t())*(.736+.286*n)),z=-.119-.414*t(),S=t()*1.87-.938,j=t()*1.673-.841;if(e===3&&u%3!==0||e===2&&u%2)continue;const q=vd(r,m,g,v+.358,j);bd(q,b*(e===3?1.242:1),x*(e===3?2.917:e===2?2.013:1),z,S,w,3,e)}}}function m5(r,e,t){for(let s=0;s<10;s++){const i=s*2.3999+.389*t(),o=.648+.378*t(),a=.093+.289*t(),n=Qt(i+.271,-.051).multiplyScalar(o*.429),c=Qt(i,a).multiplyScalar(o),l=[y(),n,n.clone().lerp(c,.527).add(y(0,-.069,0)),c];Ii(r,l,.011,md,e),e===4&&Or(r,l[1].clone().multiplyScalar(.41),c.clone().addScaledVector(Qt(i,.614),.323),.364,.246,Z(s%2?5402165:6521654,.939+.168*k(s*7.72)),.416*T(s*1.31));for(let h=0;h<9;h++){const d=.248+h*.089,f=$i(l,d),p=i+(h%2?1:-1)*(.524+.934*t()),u=Qt(p,.49+.713*t()).multiplyScalar(.121+.16*t()).add(f),m=f.clone().lerp(u,.598);m.y-=.037;const g=[f,m,u];Ii(r,g,.0054,gd,e);const v=oe(t()*572811),b=Z(t()>.432?6454830:4350762,.673+.478*t());if(e===4)continue;const x=[43,26,14,8][e];for(let w=0;w<x;w++){const z=.32+.68*(w/x),S=$i(g,z),j=p+w*2.4+.26*v(),q=(.074+.117*v())*(1-.169*z),F=Qt(j).multiplyScalar(q);F.y=q*(.197+v()*.92),F.addScaledVector(Qt(p),q*.31);const P=S.clone().add(F),L=[.0048,.0081,.0143,.0242][e]*(.761+.447*v()),D=T(j)*L,R=-k(j)*L,B=r.shape("needle"),O=w%5===0?Z(9545278,v()*.49+.58):b,Q=r.push(B,S.x-D,S.y,S.z-R,0,0,O,.427);r.push(B,S.x+D,S.y,S.z+R,1,0,O,.718),r.push(B,P.x,P.y,P.z,.5,1,O,1.37),B.idx.push(Q,Q+1,Q+2)}}}}const g5=[[4622394,5735491,2911282,7706162,3507017],[8560440,7577662,3765045,6460727,3177531],[],[],[13119256,14171412,13379866,12003356,14963734,11674150,10823449],[8890185,10726743,7437874]],E2=[16771819,16762331,16771055,16752319,16768753,16764119];function v5(r,e,t,s){const i=e===5,o=e===4,a=o||e===1,n=g5[e],c=10;for(let l=0;l<c;l++){const h=l*2.39996+s()*.418,d=.634+.378*s(),f=s()*.633+.182,p=s()*.41-.207,u=Qt(h,f-.159).multiplyScalar(d),m=Qt(h+p,(f+.067)*.819).multiplyScalar(d*.339),g=Qt(h-.172,f+.018).multiplyScalar(d*.724),v=[y(),m,g,u];Ii(r,v,.0122,md,t);const b=oe(49452*s());if(t===4){const x=i?16762070:n[l%n.length];Or(r,m.clone().multiplyScalar(.38),u.clone().addScaledVector(Qt(h,.442),.289),.474,.374,Z(x,.872+.114*T(l*7.22)),.52*T(l*1.47))}for(let x=0;x<8;x++){const w=.251+.104*x,z=$i(v,w),S=h+(x%2?1:-1)*(.429+s()*.919),j=.117+.162*s()+.069*k(w*A),q=s()*1.68-.527,F=Qt(S,q).multiplyScalar(j).add(z),P=z.clone().lerp(F,.548);P.y+=.047;const L=[z,P,F],D=Z(n[me(s()*n.length)],.73+s()*.438);Ii(r,L,.00438,gd,t);for(let R=0;R<7;R++){const B=.117+.146*R,O=$i(L,B),Q=S+(R===6?0:(R%2?-1:1)*(.43+1.147*s())),$=s()>.904,_=(.098+.074*s())*($?.771:1),C=.763+.297*w+.164*B,G=s()*1.848-.937+.057*q,I=s()*2.34-1.17,Y=.818*s()-.431,J=1.628*s()-.814,K=Z($?o?15619613:10661433:D,C*(.727+.506*s())),X=_*(.391+.289*s());if(t===4)continue;if(i&&R%3!==1){const se=Qt(Q,G).multiplyScalar(.043+.039*b()),te=O.clone().add(se),re=.036+.024*b(),ce=b()*83291,ue=Z(E2[me(b()*E2.length)],C*(.856+.297*b()));if(t<2&&r.rod(O,te,.00156,.00219,"twig",Ra,3,!1),t===3&&R!==2&&R!==5||t===2&&R===0)continue;const he=Qt(Q,G*1.74+.27).normalize(),ge=r.frame(te.x,te.y,te.z,new Ae().setFromUnitVectors(Kc,he));if(V2(ge,re*(t===3?1.53:t===2?1.31:1),ue,t,ce),t<=1){const xe=Qt(Q+1.283,-G*.62),ye=O.clone().addScaledVector(xe,.079);r.rod(O,ye,.00172,.00241,"twig",Ra,3,!1);const fe=Qt(Q+1.71,-G*1.47+.34).normalize(),pe=r.frame(ye.x,ye.y,ye.z,new Ae().setFromUnitVectors(Kc,fe));ce%1<=.186?pe.loft([[-.007,.003],[.004,.013],[.021,.017],[.036,.003]],"floret",Z(ue,.687),5,(Ve,De,Me)=>.542+.175*Me):V2(pe,re*.828,Z(ue,1.189),1,ce+729)}continue}if(t===3&&R!==1&&R!==3&&R!==6||t===2&&R%2)continue;const ie=vd(r,O,Q,G+.144,I);if(a&&t<3){const se=.145*_;t<=1&&ie.rod(y(),y(0,0,se),_*.014,_*.009,"twig",o?10899241:Ra,3,!1),p5(ie.frame(0,0,se),_*(t===2?.781:.557),Y,J,K,t)}else bd(ie,_*(t===3?1.143:1),X*(t===3?2.342:t===2?1.719:1),Y,J,K,e,t)}}}}function b5(r,e,t){const s=new $e(0),i=oe(263653+r*4151+t*33943);r===2?m5(s,e,i):r===3?u5(s,e,i):v5(s,r,e,i);const o=ld(s,!0);if(e>=3){const a=o.getAttribute("veins");for(let n=0;n<a.count;n++)a.setZ(n,28+r+6*(e-3))}return o}function y5(r,e){const t=oe(3277+337*e),s=[];for(const i of r){const{o,az:a,tilt:n,length:c,k:l,light:h}=i,d=l===3;let f=0;for(const g of r){if(g.o.y<=o.y+.079)continue;const v=g.o.x-o.x,b=g.o.z-o.z,x=(g.o.y-o.y)*.462,w=(v*v+b*b+x*x)/(g.length*g.length);w<1.43&&(f+=1.43-w)}const p=.543+.457*Math.exp(-(d?.15:.262)*f),u=new Tt().compose(o,N(-n,a,(t()-.5)*(d?.731:.261)),y(c,c,c)),m=d?y(0,-.064,.561):y(0,.26,0);m.applyMatrix4(u),s.push({matrix:u,center:m,size:c,base:(2*l+me(t()*2))*Ho,light:h*p*(.891+.272*t()),rank:.83+.293*t()})}return s}const Ho=5,B2=24;function x5(r,e){const t=on(r),s=on(r,!1,!0),i=new Tt,o=new Zt,a=y(),n=y(),c=(S,j,q)=>{const F=me(S/(2*Ho)),P=me(S/Ho)%2,L=S%Ho,D=q||b5(F,L,P),R=new xo(D,L<3?t:s,j);return R.name="树梢 · "+R2[F]+" "+P+"."+L,R.instanceMatrix.setUsage(c0),R.instanceColor=new bs(new Float32Array(j*3),3),R.instanceColor.setUsage(c0),R.frustumCulled=!1,R.visible=!1,R.count=0,R.layers.enable(L<3?6:2),e.add(R),R},l=Array.from({length:12*Ho},(S,j)=>({mesh:c(j,32),pick:[]}));let h=[],d;const f=(S,j)=>{const q=h.length;for(const F of j){a.copy(F.center).applyMatrix4(S.transform);const P=S.scale*F.size,L=1/(F.rank*(.222+.518*Math.sqrt(P)));h.push(a.x,a.y,a.z,L,F.base),i.multiplyMatrices(S.transform,F.matrix).toArray(h,h.length),o.copy(S.tint).multiplyScalar(F.light).toArray(h,h.length)}return{start:q,end:h.length}},p=(S,j)=>{const q=S.count=j.length;if(S.visible=!!q,!q)return;const F=S.instanceMatrix.array,P=S.instanceColor.array;for(let L=0;L<q;L++){const D=j[L]+5;for(let R=0;R<16;R++)F[L*16+R]=d[D+R];P[L*3]=d[D+16],P[L*3+1]=d[D+17],P[L*3+2]=d[D+18]}S.instanceMatrix.clearUpdateRanges(),S.instanceMatrix.addUpdateRange(0,q*16),S.instanceMatrix.needsUpdate=!0,S.instanceColor.clearUpdateRanges(),S.instanceColor.addUpdateRange(0,q*3),S.instanceColor.needsUpdate=!0},u=()=>{d=new Float32Array(h),h=[];const S=Array.from({length:12},()=>[]);for(let j=0;j<d.length;j+=B2)S[d[j+4]/Ho].push(j);for(let j=0;j<S.length;j++){const q=S[j];if(!q.length)continue;const F=(j+1)*Ho-1,P=c(F,q.length,l[F].mesh.geometry);P.name="远影 · "+R2[me(j/2)],P.layers.set(7),P.instanceMatrix.setUsage(Jl),P.instanceColor.setUsage(Jl),p(P,q)}};let m=0,g=0,v=0,b=0;return{register:f,seal:u,begin:S=>{for(const j of l)j.pick.length=0;r.cam.getWorldDirection(n),m=[1.77,2.56,3.78,4.78][r.quality]*S,g=[4.27,6.33,8.37,10.03][r.quality]*S,v=[8.47,13.91,20.19,25.11][r.quality]*S,b=[23.91,39.54,58.27,73.09][r.quality]*S},add:(S,j,q)=>{const F=n.x,P=n.y,L=n.z;for(let D=S.start;D<S.end;D+=B2){const R=d[D]-j.x,B=d[D+1]-j.y,O=d[D+2]-j.z,Q=Math.sqrt(R*R+B*B+O*O),$=d[D+3],_=(Q*q-R*F-B*P-O*L)*$>3.52;if(_&&Q>48)continue;const C=Q*$,G=_?Q<18?3:4:C<m?0:C<g?1:C<v?2:C<b?3:4;l[d[D+4]+G].pick.push(D)}},finish:()=>{for(let S=0;S<l.length;S++){const j=l[S],q=j.pick.length;if(q>j.mesh.instanceMatrix.count){const F=j.mesh;e.remove(F),F.dispose(),j.mesh=c(S,2**Math.ceil(Math.log2(q)),F.geometry)}p(j.mesh,j.pick)}}}}const yd=(r,e)=>r<-35&&e>-14&&r>-123&&e<79,Zc=(r,e)=>r>28&&e<23&&r<132&&e>-70,xd=(r,e)=>r>23&&r<88&&e>19&&e<86;function w5(r,e,t=0){const s=oe(e),i=(q,F)=>V(q,F,s()),o=new $e,a=new $e,n=[],c=r==="pine",l=r==="cherry",h=l||r==="maple",d=c?2:l?5:h?4:s()>.5?0:1,f=c?"pine":"bark",p=l?1.366:h?1.06:c?1.133:.991+.234*s(),u=h?13022887:15391683,m=oe(e+228661),g=(q,F,P)=>h5(o,q,F,P,f,u,m()*U),v=i(.45,1.75)*(h?1.32:1),b=i(-.85,.85),x=[y(0,t?-2.01:-.85,0),y(),y(-.1,.75,.05),y(.19,1.9,.12),y(.07+v*.4,2.9,.02),y(v*.15,4.36,b*.4),y(v*.93,5.34,b*.75),y(v,6.4,b),y(v*.74,7.3,b*1.3)],w=[t?.279:.7,.59,.39,.34,.305,.249,.168,.094,.022].map(q=>q*(h?1.45:c?.77:1)),z=ud(x);g(x,w,t?13:7),a.tube([x[0],x[2],x[4],x[6],x[8]],w.filter((q,F)=>!(F%2)),f,u,5);const S=t?12:c?7:6;function j(q,F,P,L){n.push({o:q,az:A*.5-F,tilt:c?.038:.106,length:P,k:d,light:p});const D=(L?12:c?5:6)*8;for(let R=0;R<D;R++)s()}for(let q=0;q<S;q++){const F=q/(S-1),P=2.77+F*4.37+i(-.18,.18),L=x.findIndex(K=>K.y>P),D=L<0?x.length-1:W(1,L),R=z.getPoint((D-1+E((P-x[D-1].y)/(x[D].y-x[D-1].y)))/(x.length-1)),B=q*2.41+i(-.45,.45),O=T(B),Q=k(B),$=i(.5,1.3)*(c?.67:1.44),_=i(2.6,3.99)*(1-F*.55)*(h?1.38:1),C=R.clone().add(y(O*_*.37,.23*$+i(-.21,.13),Q*_*.37)),G=R.clone().add(y(O*_*.74-Q*.27,$*.42,Q*_*.74+O*.27)),I=R.clone().add(y(O*_,$,Q*_)),Y=w[D-1]*(t?.47:.54);a.tube([R,G,I],[Y,Y*.51,.018],f,u,3),g([R,C,G,I],[Y,Y*.67,Y*.42,.013],t?8:4);const J=(t?i(1.21,1.91):i(1.48,2.12))*(c?1.06:1.21);j(I,B,J,!!t);for(const K of[-1,1]){const X=K===-1?C:G,ie=B+K*i(.72,1.3),se=X.clone().add(y(T(ie)*_*.43,i(.35,1.02),k(ie)*_*.43));if((t||K===-1)&&(g([X,X.clone().lerp(se,.57).add(y(.02,-.12,0)),se],[Y*.59,Y*.31,.011],t?6:4),j(se,ie,J*.82,!!t)),t){const te=G.clone().lerp(I,.69).add(y(T(ie)*1.17,.42,k(ie)*1.17));g([G,G.clone().lerp(te,.51),te],[.048,.028,.005],4),j(te,ie,J*.61,!1)}}}return j(x[8],0,1.87,!!t),{low:a.shape(f).geometry(),stem:o.shape(f).geometry(),bark:f,sprays:n}}function k5(r){const e=oe(r),t=new $e,s=new $e,i=[];for(let o=0;o<8;o++){const a=U*o/8,n=o?T(a)*(.22+e()):0,c=o?k(a)*(.22+e()):0,l=10.7+e()*5.6,h=.047+e()*.042,d=t.frame(n,-.75,c,N(k(a)*e()*.19,0,-T(a)*e()*.16)),f=Z(e()>.39?5342281:3565122,.742+e()*.528),p=[],u=Math.ceil(l/.81);for(let m=0;m<=u;m++){const g=h*(1-.58*m/u),v=(m+.064*k(m*2.13+a))*l/u;p.push([v-.019,g*.974],[v-.006,g*1.123],[v+.008,g*1.126],[v+.017,g*1.042],[v+.034,g])}s.frame(n,-.75,c,d.q).loft([[0,h],[l,h*.46]],"culm",f,5),d.loft(p,"culm",f,9,(m,g,v)=>{const b=[.516,1.071,1.588,.844,1.074][v%5],x=Math.floor(v/5),w=1+.029*k(3*g+a+.74*x)+.014*T(5*g-.457*x);return m.x*=w,m.z*=w,m.y+=.006*T(a+x+2*g),b*(.593+.391*m.y/l+.07*T(g*2+a)+.11*k(x*7.3))});for(let m=0;m<9;m++){const g=Math.round((.364+.59*m/9)*u),v=p[5*g+2][0],b=d.point(0,v,0),x=m*2.4+a,w=y(T(x),.37+e()*.72,k(x)).normalize(),z=e()*2-1,S=1.62+e()*.6,j=1.72+e()*.98,q=.34+e()*.25,F=y(T(x),0,k(x)),P=b.clone().addScaledVector(F,h*.831*(1-.58*g/u));i.push({o:P,az:A*.5-x,tilt:Math.asin(w.y)+.057+.04*z,length:j,k:3,light:q*(2.138+.158*S)});const L=b.clone().addScaledVector(w,h*2.62);if(t.rod(b,L,h*.248,.008,"culm",7831605,5,!1),m<3){const R=d.point(0,v-.273,0).clone().addScaledVector(F,h*1.432);R.y+=.134,t.rod(b,R,h*.489,.003,"culm",11575633,4,!1)}}}return{low:s.shape("culm").geometry(),stem:t.shape("culm").geometry(),bark:"culm",sprays:i}}function z5(r,e,t,s,i){let o=oe(6445);const a=new Map,n=new Map;function c(x,w,z,S,j,q=0,F=!0,P=!1){const L=x+(q?"*":String(me(o()*3)));a.has(L)||a.set(L,x==="cane"?k5(158+a.size):w5(x,me(o()*45353),q));const D=L;n.has(D)||n.set(D,[]);const R={x:w,y:z,z:S,scale:j,angle:o()*U,tint:Z(16777215,.78+o()*.41)};if(P){for(const[B,O]of n)if(B.endsWith("*")&&O.some(Q=>ae(w-Q.x,S-Q.z)<1.87*Q.scale+.63*j))return;R.y=ee(z,pd(i,w,z,S,0)(w,S)-.072*j)}if(q&&(R.roots=r5(r,e,i,R,D,a.get(D).bark)),n.get(D).push(R),F){const B=j*(x==="cane"?.6:x==="pine"?.35:x==="maple"||x==="cherry"?.68:.47);t.disk(w,S,B,R.y-.75,j*4.65,!0)}}c("maple",Oi.x,12,Oi.z,1.12,1),c("cherry",Si.x,be(Si.x,Si.z)+1.66,Si.z,1.16,1);for(const[x,w,z]of[[-12.7,5,.53],[-16.1,-10,.5],[15,-14,.42],[14,18,.63],[-25,8.5,.61],[-25,-11,.59],[26,8,.49],[-41.7,27.12,.77],[26,-81.4,.63]])c("cherry",x,be(x,w),w,z,1);for(const[x,w,z]of[[-5.92,-17,.92],[-18,3,.95],[-28,-11,1.2],[19,-2,.77],[19,24,.92],[-14,-44,.92],[5,-65,.91],[-4,-93,1.1],[-56.42,-18.49,.97],[31,-80,1.3],[33.15,14.43,1.16],[-101,-91,1.26],[71.42,-121.63,1.04],[-90.17,-74.68,.81],[-96.74,47,.91]])Le(x,w)<.3&&c("pine",x,be(x,w),w,z,1);for(const[x,w,z]of s.outcrops)o()<.27&&c("pine",x,w-.23,z,.41+o()*.51,0,!1,!0);const l=(x,w,z)=>Le(x,w)>.03||Le(x+z,w)+Le(x-z,w)+Le(x,w-z)+Le(x,w+z)>.16||!!mt(x,w,1.85);for(let x=0;x<2700;x++){o=oe(32644+x*29587);const w=o()*315-157,z=o()*290-178,S=be(w,z),j=xd(w,z),q=Zc(w,z);if(ae(w,z)<32||H(w)<13&&z>-94||yd(w,z)||S<it(w,z)+.17||O0(w,z)>1.65||j||l(w,z,1.3)||!q&&(o()>.67||Dt(w*.06,z*.06)<-.21)||H(w)<10&&z>=37&&z<100||H(w+56)<15&&z>-62&&z<-23||w>-92&&w<-73&&z>-85&&z<-62||w<-27&&w>-40&&z>23&&z<34||w>75&&w<137&&z<-112&&z>-133||t.blocked(w,z,S,1.12)||ae(w-35,z-10)<5.3||ae(w+95,z+89)<6||ae(w+48,z+25)<5.5)continue;const F=o()<.028?"maple":o()<(q?.83:.27)?"oak":"pine";c(F,w,S-.16,z,(q?.85:.46)+o()*.82,0)}for(let x=0;x<710;x++){o=oe(23531+x*29401);const w=24+o()*63,z=17+o()*68;Dt(w*.041,z*.041)<-.34||l(w,z,1.6)||be(w,z)<it(w,z)+.2||O0(w,z)>1.3||(w-51)**2+(z-60)**2<19||ae(w-43.25,z-50.25)<6.46||t.blocked(w,z,be(w,z),.55)||c("cane",w,be(w,z),z,.68+.51*o())}o=oe(85743);for(const[x,w,z]of[[-4.72,10.36,.83],[-8.3,-29.7,.64],[1.2,-38.6,.56],[-9.44,-55,.66],[-10.45,-83.8,.68],[8.95,-74.11,.7],[72.2,-126.9,.61],[141,-118,.65],[-28.4,20.8,.74],[-42.47,32.9,.9],[-20.24,74.1,.839],[12.4,74.8,.86],[-50.65,-18.8,.72]]){const S=be(x,w);Le(x,w)>.13||mt(x,w,.5)||t.blocked(x,w,S,.55)||S<it(x,w)||c(w<-31||w>8&&x<-30||x<-17&&w>71?"cherry":"oak",x,S-.13,w,z,1)}c("maple",74.18,be(74.18,-71.32)-.34,-71.32,.89,1,!1),c("pine",129.7,be(129.7,-134.15)-.42,-134.15,1.41,1,!1);for(const[x,w,z,S]of s.tips)c("pine",x,w-.21,z,S/7,0,!1);for(const[x,w,z,S]of s.ledges)c(o()<.74?"pine":"oak",x,w,z,S/7.6,0,!1);const h=x5(r,e),d=Array.from(n,([x,w])=>{const{stem:z,low:S,bark:j,sprays:q}=a.get(x),F=y5(q,x.charCodeAt(0)*19+x.charCodeAt(x.length-1));function P(B){const O=new xo(B,i1(r,j),w.length);return O.instanceMatrix.setUsage(c0),O.setColorAt(0,new Zt),O.instanceColor.setUsage(c0),O.frustumCulled=!1,O.name=x,Ml(O),e.add(O),O}const L=P(z),D=P(S),R=w.map(({x:B,y:O,z:Q,scale:$,angle:_,tint:C,roots:G})=>{const I=new Tt().compose(y(B,O,Q),N(0,_,0),y($,$,$));return{x:B,y:O+$*(x.startsWith("cane")?7:4.3),z:Q,scale:$,tint:C,transform:I,roots:G,crown:h.register({transform:I,tint:C,scale:$},F)}});if(!x.startsWith("cane"))for(const B of R)B.scale>.47&&t.sight.add(S,B.transform);return{trees:R,near:L,far:D,bamboo:j==="culm"}});h.seal();const f=y(0,1e6),p=y(),u=y();let m=-1,g=-1,v=-1;const b=(x,w)=>{x.count=w,x.visible=w>0,w&&(x.instanceMatrix.clearUpdateRanges(),x.instanceMatrix.addUpdateRange(0,w*16),x.instanceMatrix.needsUpdate=!0,x.instanceColor.clearUpdateRanges(),x.instanceColor.addUpdateRange(0,w*3),x.instanceColor.needsUpdate=!0)};return(x,w=!1)=>{r.cam.getWorldDirection(u);const z=r.quality,S=Math.tan(r.cam.fov*A/360)/r.cam.zoom;if(!w&&z===m&&v===r.density&&H(g-S)<.027&&f.distanceToSquared(x)<.133&&u.dot(p)>.996)return;v=r.density,g=S,m=w?-1:z,f.copy(x),p.copy(u);const j=[21,31,48,79][z],q=T(.29+Math.atan(Math.tan(r.cam.fov*A/360)*ae(1,r.cam.aspect)/r.cam.zoom)),F=E(.519/W(.1,S),.783,1.461)*(.881+.119*v);h.begin(F);for(const{trees:P,near:L,far:D,bamboo:R}of d){let B=0,O=0;for(const Q of P){const $=Q.x-x.x,_=Q.y-x.y,C=Q.z-x.z,G=$*$+_*_+C*C;if(Q.roots&&(Q.roots.visible=w||G<(.64*j+18)**2),!w&&G>2601&&$*u.x+_*u.y+C*u.z<Math.sqrt(G)*q-17-Q.scale*9)continue;const I=w||G<((R?ee(j,21.6):j)*(.46+.61*Q.scale))**2,Y=I?L:D,J=I?B++:O++;Y.setMatrixAt(J,Q.transform),Y.setColorAt(J,Q.tint),w||h.add(Q.crown,x,q)}b(L,B),b(D,O)}h.finish()}}function S5(r,e){const t=oe(403),s=new Map;function i(a,n,c,l,h,d,f){const p=T(.34),u=k(.34),m=a+9.5,g=c-2.36,v=a-12.67,b=c-5.55,x=t()*U;if(H(m*p+g*u)<2.087&&H(g*p-m*u)<1.46||H(v*.95233-b*.30506)<1.78&&H(b*.95233+v*.30506)<1.27)return;const w=me(a/22)+":"+me(c/22);s.has(w)||s.set(w,[]),s.get(w).push([a,n,c,l,h,d,x,f])}for(let a=0;a<135e3;a++){const n=-146+t()*292,c=-160+t()*258,l=be(n,c);if(ae(n,c)<11.5||Le(n,c)>.46||C0(gs,n,c)>.6||it(n,c)>l+.035||O0(n,c)>1.25)continue;const h=Dt(n*.24,c*.24);if(h<-.23&&t()<.69)continue;const d=.21+t()*.29+h*.16,p=(l<it(n,c)+2||Zc(n,c))&&t()<.41,u=p?6:t()<.09?8+me(t()*4):7;i(n,l-.048,c,u,d*(1.27+t()*.67),d*(p?1.21:1),p?.46:.49+t()*.39)}for(let a=0;a<46200;a++){const n=-126+t()*91,c=-15+t()*96,l=be(n,c);if(((n+80)/47)**2+((c-36)/47)**2>1+.51*Pe(n*.1,c*.1)||Le(n,c)>.47||l<it(n,c)+.3||O0(n,c)>1.05)continue;const d=k(n*.136+c*.33+Dt(n*.06,c*.066)*2.9)+Pe(n*.36,c*.3)*.38+t()*.23;let f=d<-.63?9:d<-.12?8:d<.19?10:d<.6?11:8;const p=Dt(n*.19,c*.19);t()<.24+.37*p||p<-.28?f=7:t()<.18&&(f=8+me(t()*4));const u=.19+t()*.38+.12*p;i(n,l-.042,c,f,u*1.32,u*(f===9?1.31:1),.64+.49*t())}for(let a=0;a<8100;a++){const n=-31+t()*62,c=-28+t()*58,l=be(n,c);if(ae(n,c)<11.4||Le(n,c)>.35||C0(gs,n,c)>.7||l<it(n,c)+.22)continue;const h=.24+.45*t(),d=t()>.43?7:t()>.48?6:8+me(t()*3);i(n,l-.03,c,d,h*(d===6?1.43:1.23),h,.75+t()*.41)}function o(a,n,c,l,h,d,f=!1){const p=Math.max(4,Math.round(l));for(let u=0;u<p;u++){const m=t()*U,g=c*Math.sqrt(t()),v=a+T(m)*g,b=n+k(m)*g,x=be(v,b),w=O0(v,b);if(w>1.32||x<it(v,b)+.052||mt(v,b,.39)||!f&&(Le(v,b)>.19||C0(gs,v,b)>.81))continue;const z=t(),S=z<.24?7:z<.43?6:z<.51&&h>=8?10:h,q=d*(.68+t()*.75)*(1-.6*(g/c)**2)*(S===6?.89:S===9?1.07:1);i(v,x-.04-w*.056,b,S,q*(S===6?1.73:1.32),q,(S<8?.43:.73)+t()*.38)}}for(const[a,n,c,l,h]of[[-4.2,7.76,1.08,8,.76],[-4.29,8.24,.83,9,.64],[-5.3,8.2,.99,6,.86],[-7.65,3.83,.85,10,.52],[-6.77,2.81,.64,8,.7],[-8.7,3.9,.81,9,.81],[-8.1,4.17,.57,8,.52],[-3.83,-7.4,1.27,8,.71],[-4.46,-8.65,.9,6,.78],[-3.6,-10.23,1.61,8,.87],[4.7,-7.31,.94,6,.69],[3.63,-8.7,1.32,8,.91],[4.16,-11.38,.71,9,.64],[6.57,2.41,1.68,6,.51],[6.79,2.99,.74,8,.62],[5.34,1.79,.69,7,.51],[8.52,3.9,.96,8,.59],[10.05,4.98,1.06,9,.65],[10.41,6.06,1.11,6,.81],[15,-7.53,1.48,8,.59],[5.53,-5.65,.71,11,.54],[-6.1,10.2,1.01,6,.63],[-37.2,26.68,2.51,8,.63],[-40.1,27.13,1.83,9,.39],[-41.2,27.14,1.89,8,.46],[76.3,-126.8,1.57,8,.94],[73.1,-118.85,1.25,9,.76],[73,-126.6,1.31,6,1.06],[133.6,-128,1.08,9,.76],[136.9,-120.73,1.56,8,.82],[71.58,-128.19,1.32,8,.69],[-50.8,-22.6,1.21,8,.75],[-46.9,-20.8,1.47,9,.8],[-45.1,-27.81,1.06,6,.55],[-81.72,55.21,2.24,9,.74],[-76.91,45.2,2.28,8,.75],[-78.32,48.7,2.19,10,.81],[-91.33,-72.01,2.74,8,.75],[-84.3,-70.22,1.76,9,.68],[-88.29,-73.85,2.41,8,.67],[-16.83,74.15,1.21,9,.52],[-19.04,74.86,2.74,8,.85],[-13.66,74.37,1.19,10,.56],[-42.31,-8.22,1.68,8,.63],[-37.63,-10.13,1.13,6,.65],[-36.18,-12.8,1.52,9,.54],[-33.41,28.59,1.4,6,.46],[-37.4,28.82,2.29,9,.52],[-38.9,28.2,1.77,8,.64],[77.31,-119.91,1.17,9,.71],[73.81,-119.43,1.11,8,.64],[86.76,-127.17,2.46,6,.81],[31.9,12.71,2.18,6,.86],[35.3,13.6,1.71,6,1.04],[40.9,11.05,1.65,6,.91],[33.6,3.41,2.02,8,.75],[51.3,8.6,2.01,6,1.1],[17.74,-84.7,1.62,8,.81]])o(a,n,c,22+12*c*c,l,h,ae(a,n)<17);for(let a=0;a<112;a++){const n=a*.27,c=(a%2?1:-1)*(9+t()*26),l=37+t()*10+k(n);be(c,l)>it(c,l)&&o(c,l,1.34+t()*1.82,36,a%3?8:9,.57+t()*.28)}for(const a of vo.slice(2))for(const n of[-1,1]){const c=(a.w*.5+.18)*n,l=a.d*.5+1.56,h=a.x+T(a.rot)*c+k(a.rot)*l,d=a.z-k(a.rot)*c+T(a.rot)*l;Le(h,d)<.25&&ae(h,d)>11.5&&o(h,d,.95,19,n<0?8:6,.693,!0)}for(const a of ea){const n=Ns(a,1.42);for(let c=0;c<n.length-1;c++){const l=n[c],h=n[c+1],d=Math.atan2(h.x-l.x,l.z-h.z);if(ae(l.x,l.z)<15.3||yd(l.x,l.z))continue;const f=xd(l.x,l.z)||Zc(l.x,l.z),p=a.name==="north"||a.name==="pond"||a.name==="cliff";if(t()>(f?.79:p?.72:.43))continue;const u=(a.width+1.03+t()**2*4.14)*(t()<.5?-1:1),m=l.x+T(d)*u,g=l.z+k(d)*u,v=.63+t()*1.76,b=f||t()<.33?6:t()<.67?8:t()<.66?9:10;o(m,g,v,12+10*v,b,(f?.68:.49)+t()*.45)}}for(let a=0;a<159;a++){const n=U*t(),c=1.55+t()**2*.37,l=T(n)*c,h=k(n)*c,d=.07+t()**1.6*.23;i(l,12.04,h,a%9?7:10,d*1.32,d,.66+t()*.22)}return n5(r,e,s)}const M0=12,M5=zl+`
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
 vec4 pressure=meadowBend(p.xz);
 float press=mix(pressure.z,pressure.w,blade.x*.49);
 float sway=.42*sin(uTime*1.86+p.x*.69+p.z*.7)+.18*sin(uTime*4.23+p.z*2.52+.37*p.x)+.13*sin(2.2*uTime+p.x*3.68);
 float h=position.y*tuft.w*fade;
 p.y+=h*(1.-press*.77);
 p.xz+=h*blade.x*(vec2(.65,.32)*sway*(1.+.62*uRain)+pressure.xy*.888);
 vPos=p;
 vNormal=normalize(vec3(-detail.y,1.,-detail.z)+vec3(xy.x,0.,xy.y)*1.4);
 vHeight=blade.x;
 float color=detail.w;
 vec3 low=mix(vec3(.021,.054,.013),vec3(.096,.113,.023),color);
 vec3 tip=mix(vec3(.086,.216,.037),vec3(.36,.31,.087),color);
 vShade=mix(low,tip,blade.x)*blade.y;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,j5=At+os+`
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
}`;function q5(){const r=oe(2421),e=[],t=[],s=[];for(let i=0;i<11;i++){const o=i*2.399+r()*.61,a=.018+r()*.186,n=.063+r()*.083,c=T(o),l=k(o),h=.008+r()*.013,d=.53+.52*r(),f=.58+.56*r(),p=e.length/3;for(const[u,m]of[[0,-1],[0,1],[.51,-.68],[.51,.68],[1,0]]){const g=a+n*u*u;e.push(c*g+l*h*m,u*d,l*g-c*h*m),t.push(u,f*(m<0?.81:1.06))}s.push(p,p+1,p+2,p+2,p+1,p+3,p+2,p+3,p+4)}return{pos:gt(e,3),data:gt(t,2),index:new wl(s,1)}}function T5(r,e){const t=q5(),s={value:25},i=new Te({uniforms:{...r.uniforms,uReach:s},vertexShader:M5,fragmentShader:j5,side:nt}),o=new L0;e.add(o);function a(f,p){const u=oe(4577+f*8192+p),m=[],g=[],v=f*M0,b=p*M0;let x=1/0,w=-1/0;for(let j=0;j<1680;j++){const q=v+u()*M0,F=b+u()*M0;if(ae(q,F)<11.29||C0(gs,q,F)>.43||Le(q,F)>.34)continue;const P=be(q,F);if(P<it(q,F)-.04||mt(q,F,.18))continue;const L=be(q+.5,F)-be(q-.5,F),D=be(q,F+.5)-be(q,F-.5),R=ae(L,D);if(R>1.01||R>.65&&u()>.52)continue;const B=.5+.26*Pe(q*.416,F*.416)+.31*Pe(q*.19,F*.19);if(u()>.33+B||B<.15)continue;const O=(.119+.32*B)*(.41+u()*.65)*(1-M(.13,.4,Le(q,F))),Q=E(.37+Pe(q*.14,F*.14)*.34+.25*Pe(q*.58,F*.58)+u()*.14);m.push(q,P-.024,F,O),g.push(u()*U,L,D,Q),x=Math.min(x,P),w=Math.max(w,P)}if(!m.length)return null;const z=new Hi;z.setAttribute("position",t.pos.clone()),z.setIndex(t.index.clone()),z.setAttribute("blade",t.data.clone()),z.setAttribute("tuft",new bs(new Float32Array(m),4)),z.setAttribute("detail",new bs(new Float32Array(g),4)),z.instanceCount=m.length/4,z.boundingSphere=new t1(y(v+M0*.5,(x+w)*.5,b+M0*.5),ae(M0*.74,(w-x)*.5)+.72);const S=new ft(z,i);return S.name="Meadow · "+f+","+p,o.add(S),S}const n=new Map;let c=500,l=500,h=-1,d=-1;return f=>{const p=r.quality;if(o.visible=p>0,!p||ae(c-f.x,l-f.z)<2.2&&h===p&&r.density===d)return;c=f.x,l=f.z,h=p,d=r.density;const u=s.value=[0,13,23,30][p],m=me(f.x/M0),g=me(f.z/M0),v=Math.ceil(u/M0)+1,b=new Set;for(let x=m-v;x<=m+v;x++)for(let w=g-v;w<=g+v;w++){if(ae(f.x-(x+.5)*M0,f.z-(w+.5)*M0)>u+M0*.76)continue;const S=x*1024+w;b.add(S),n.has(S)||n.set(S,a(x,w));const j=n.get(S);if(!j)continue;const q=j.geometry;q.instanceCount=Math.ceil(q.getAttribute("tuft").count*Math.min(1,(p===1?.47:p===2?.82:1)*d)),j.visible=!0}for(const[x,w]of n)b.has(x)||(w&&(w.visible=!1),n.size>72&&(w&&(o.remove(w),w.geometry.dispose()),n.delete(x)))}}class F5{constructor(e){this.r=e,lp(),e.root.add(this.surface,this.under);const t=this.surface,s=this.land,i=this.scenery=new Ep(e,t,s.sight);this.floor=b4(e,t);const o=Ap(e,t),a=k4(e,t,s,i);$4(e),this.stream.add(...e.water.children.slice()),this.clouds.add(...e.effects.children.slice()),e.water.add(this.stream,this.river),e.effects.add(this.clouds),Uu(e,t,s),Qu(e,t,s),Du(e,t,s),this.forest=z5(e,t,s,a,i);const n=S5(e,t),c=T5(e,t);p4(i,s),u4(i),f4(i,s),i.finish(),e.shelter.attach(t),this.cranes=d4(e,t),this.grass=l=>{this.floor(l),this.forest(l),o(),n(l),c(l),i.update()},this.cave=pu(e,this.under,this.river),e.uniforms.uLampGrid.value=z4(),this.switch("surface")}r;surface=new L0;under=new L0;land=new Ll;cave;zone="surface";stream=new L0;river=new L0;clouds=new L0;grass;cranes;floor;forest;scenery;get c(){return this.zone==="surface"?this.land:this.cave}switch(e){this.zone=e;const t=e==="surface";this.surface.visible=this.stream.visible=this.clouds.visible=t,this.under.visible=this.river.visible=!t,this.r.gl.setClearColor(t?9947109:464673),this.r.farDirty=!0}update(e){const t=this.r;t.lighting(e,this.zone==="under"),this.zone==="surface"&&this.grass(t.cam.position)}}const ht=8,wi=(r,e)=>"ribbon"+((r>0?ht+1:0)+e),wd=r=>r<0?.223:.172,kd=r=>.014*r-.003,Nr=.136,Jc=.115;function A5(r){const e=oe(1664);r.piece("head",t=>{const s=t.frame(-.005,Nr+.009,Jc-.008,N(-.41,-.116,-.127));for(const o of[-1,1]){const a=s.frame(.011*o,.001*o,.001,N(.041*o,.43*o,.136*o));a.ball(0,0,0,.019,.012,.011,"knotband",3420470,18);for(let n=0;n<4;n++)a.frame(0,0,0,N(.053*n,.416*o-.041*n,.24*o+.31*n)).ring(0,.0023*(n-1.5),0,.018,.012,.0027,"knotband",3881278,24,7)}const i=s.frame(-.002,.001,.003,N(-.074,-.032,.152));i.loft([[-.014,.009,.008],[-.011,.013,.012],[0,.01,.015],[.011,.013,.01],[.015,.008,.008]],"knotband",4604747,21);for(const o of[-1,1])i.tube(Array.from({length:31},(a,n)=>{const c=n/30*U;return y(.0122*T(c),.009*o+.0013*k(c),.0134*k(c))}),.00141,"knotband",5394005,6)});for(const t of[-1,1]){const s=wd(t);for(let a=0;a<=ht;a++)r.joint(wi(t,a),"head",kd(t),Nr-s*a/ht,Jc);const i=r.geo.start,o=r.joints.get(wi(t,0)).pos.y;r.piece(wi(t,0),a=>{const n=(c,l,h)=>{const d=k(3*A*c+.94*l*t+.76),f=.26+.74*M(0,.36,l),p=(c-.5)*(.02+.014*f)-.002*t*T(l*5)+.001*k(l*8),u=l**12*(.0058*k(4*c+t)+9e-4*T(21*c)),m=.0041*d*(1.39-.67*l)+f*.00157*k(15*c-2.9*l)+.0015*k(12*l+3*c);return h.set(p,-l*s+u,m)};a.patch("knotband",t>0?4604746:4933457,16,33,n,.125,.733,(c,l)=>.74+.223*k(A*c)+.089*T(3*A*c+l*t)-.077*l);for(const c of[.017,.983]){const l=h=>n(c,h,y());a.tube(Array.from({length:32},(h,d)=>l(d/31)),934e-6,"knotband",5721940,5);for(let h=0;h<26;h++){const d=y(c<.5?.00123:-.00123,0,44e-5);a.rod(l((h+.08)/26).add(d),l((h+.68)/26).add(d),29e-5,32e-5,"binding",8745841,3)}}for(let c=0;c<22;c++){const l=n(e(),1,y()),h=e()**1.74*.012,d=l.clone().add(y(.002*(e()-.5),-.001-h,.002*e()));a.rod(l,d,42e-5,1e-4,"knotband",Z(5722201,e()*.52+.71),4)}});for(let a=i;a<r.geo.start;a++){const n=E((o-r.geo.p[a*3+1])/s)*ht,c=ee(ht-1,Math.floor(n)),l=n-c;r.indices[4*a]=r.ids.get(wi(t,c)),r.indices[4*a+1]=r.ids.get(wi(t,c+1)),r.weights[4*a]=1-l,r.weights[4*a+1]=l}}}const hi=y(),Bn=y(),la=y(),Ke=y(),zd=y(),el=y(),Qr=y(),A1=y(),U2=y(0,-1,0),Sd=y(),Md=new Ae,ha=new Ae,P1=new Ae,is=new Ae,G2=y(),Un=y();class W2{constructor(e){this.d=e,this.span=wd(e)/ht}d;p=Array.from({length:ht+1},()=>y());v=this.p.map(()=>y());prev=this.p.map(()=>y());span;reset(){this.p[0].set(kd(this.d),Nr,Jc);for(let e=1;e<=ht;e++){const t=e/ht;Ke.set(this.d*(.086+.047*k(6*t)),-1,.043+.112*T(4.5*t)),this.p[e].copy(this.p[e-1]).addScaledVector(Ke.normalize(),this.span),this.v[e].setScalar(0)}}force(e,t,s,i,o){const a=E(s*.144+.43*o),n=V(5.83,7.7,a),{p:c,d:l}=this,h=ee(17.7,s*s*(l<0?.236:.193))+o*(36-5*l);for(let d=1;d<=ht;d++){const f=d/ht,p=k(t*(6.37+.86*l)+1.42*l-6.89*f),u=T(t*(13.1+1.43*l)-f*9.47+l*2.671),m=.95+1.79*i+a*6.3+o*6.47,g=this.v[d];la.copy(Sd).addScaledVector(zd,.69+.51*f),la.x+=l*(.619+.17*f)+m*(.724*p+.42*u)*f,la.z+=h*(.54+.69*f)+.28+m*(.28*p+.275*u)*f,la.y+=o*(8+m*.27*u)+a*H(s)*1.186*u*f,g.multiplyScalar(Math.exp(-e*n)).addScaledVector(la,e),this.prev[d].copy(c[d]),c[d].addScaledVector(g,e)}}solve(e,t,s){const{p:i,d:o}=this,a=i[e],n=i[e-1],c=e/ht;e>1?(Un.subVectors(n,i[e-2]),Ke.subVectors(a,n).sub(Un).multiplyScalar(t),a.sub(Ke),n.addScaledVector(Ke,2),e>2&&i[e-2].sub(Ke)):(Ke.set(o*.102,-1,.127).normalize(),a.lerp(Ke.multiplyScalar(this.span).add(n),.031)),Ke.subVectors(a,n);const l=Ke.length();l<1e-5?Ke.set(0,-1,0):Ke.multiplyScalar(1/l);const h=l-this.span;e>1&&n.addScaledVector(Ke,h*.37),a.addScaledVector(Ke,-h*(e===1?1:.63));const d=.072+.045*M(.004,.11,a.y)-ee(.038,a.x*a.x*3.63);if(a.z=W(a.z,d,.041-.062*c),a.y=ee(a.y,Nr+.095*c),s>0){A1.copy(Qr).addScaledVector(el,E(Ke.subVectors(a,Qr).dot(el)/s)),Ke.subVectors(a,A1);const f=Ke.lengthSq();f<.044**2&&(f<1e-8&&Ke.set(-1,0,0),a.copy(A1).addScaledVector(Ke.normalize(),.044))}}finish(e){const{p:t}=this;for(let s=1;s<=ht;s++){const i=this.v[s].subVectors(t[s],this.prev[s]).multiplyScalar(1/e);i.lerp(this.v[s-1],ee(.29,e*14)),i.clampLength(0,3.11),Ke.subVectors(t[s],t[s-1]).normalize(),i.addScaledVector(Ke,-.14*i.dot(Ke))}}bind(e,t,s){const{p:i,d:o}=this;for(let a=0;a<=ht;a++){const n=e.b[wi(o,a)];n.position.copy(i[a]),Un.subVectors(i[ee(a+1,ht)],i[W(0,a-1)]).normalize(),n.quaternion.setFromUnitVectors(U2,Un);const c=a/ht,l=-.172*o+.273*k(4.17*c+.39*o)+c*(.378*k(t*2.932-4.1*c+o)+.133*T(t*5.21+1.44*o-6*c)),h=E(-this.v[a].x*.24,-.62,.62)+.249*k(9*t-6.18*c+o)*s;n.quaternion.multiply(Md.setFromAxisAngle(U2,l+c*h))}}}class P5{tails=[new W2(-1),new W2(1)];pivot=y();rot=new Ae;age=-1;solve(e,t,s=0){const{head:i}=e.b,o=e.animTime;i.getWorldPosition(hi),i.getWorldQuaternion(P1),ha.copy(P1).invert(),Bn.subVectors(this.pivot,hi).applyQuaternion(ha);const a=Bn.lengthSq(),n=t<=0||t>.11||this.age<0||H(o-this.age)>.2||a>4;this.age=o;const c=E(e.speed,0,8),l=ee(1,c*.151+s),h=e.mat.defines?.STAGE?0:e.mat.uniforms.uSurface?.value.z||0,f=(.715*k(1.4*o+.5*hi.x+.27*hi.z)+.26*T(2.31*o+.86*hi.z))*(1+.86*h)+h*3.69;zd.set(f,0,f*.54).applyQuaternion(ha),Sd.set(0,-11.2,0).applyQuaternion(ha),is.copy(ha).multiply(this.rot),is.w<0&&is.set(-is.x,-is.y,-is.z,-is.w);let p=0;e.b.weapon.parent===e.b.scabbard&&e.mood!=="rest"&&s<.14&&(i.worldToLocal(e.tip(.171,Qr)),i.worldToLocal(e.tip(-.294,G2)),p=el.subVectors(G2,Qr).lengthSq());const[u,m]=this.tails;if(n)for(const w of this.tails)w.reset();const g=n?1:W(1,Math.ceil(t*120)),v=n?1/144:t/g,b=1/g;Bn.multiplyScalar(b).clampLength(0,v*(.68+.51*l));const x=.29+.122*l;is.slerp(Md.identity(),1-b*x);for(let w=0;w<g;w++){if(!n)for(const z of this.tails){for(let S=1;S<=ht;S++){const j=z.v[S],q=z.p[S],F=S/ht;j.applyQuaternion(is),q.applyQuaternion(is).addScaledVector(Bn,F*.28)}z.force(v,o+t*(w+1-g)*b,c,h,s)}for(let z=0;z<7;z++)for(let S=1;S<=ht;S++){const j=(.022-.018*S/ht)*ee(1,v*128);u.solve(S,j,p),m.solve(S,j,p);const q=u.p[S],F=m.p[S],P=.026+.009*S/ht,L=F.x-q.x;if(L<P&&H(q.z-F.z)<.027&&H(q.y-F.y)<.026){const D=.45*(P-L);q.x-=D,F.x+=D}}for(const z of this.tails){for(let S=1;S<=ht;S++){const j=z.p[S],q=z.p[S-1];Ke.subVectors(j,q).normalize(),j.copy(q).addScaledVector(Ke,z.span)}n||z.finish(v)}}for(const w of this.tails)w.bind(e,o,l);this.pivot.copy(hi),this.rot.copy(P1)}}const Gn=[[[0,129,-90],[24,130,-84],[42,127,-77],[55,111,-64],[60,83,-55],[64,51,-42],[61,25,-22],[63,55,-9],[67,57,9],[63,27,19],[42,2,39],[24,-7,41],[0,-12,43]],[[0,144,-100],[25,142,-96],[47,134,-89],[63,119,-75],[74,98,-59],[76,67,-42],[73,42,-21],[74,66,-9],[73,64,14],[72,46,29],[59,17,61],[35,-1,74],[0,-4,79]],[[0,159,-91],[29,157,-88],[51,151,-77],[71,142,-64],[83,121,-48],[88,102,-28],[83,82,-10],[80,85,9],[79,83,31],[76,60,48],[67,36,74],[38,21,95],[0,16,101]],[[0,178,-69],[28,178,-63],[54,171,-51],[69,163,-32],[76,145,-14],[82,130,3],[86,113,19],[85,110,35],[82,99,52],[77,82,70],[64,66,95],[37,55,109],[0,52,115]],[[0,193,-25],[29,190,-22],[45,184,-8],[55,175,9],[66,164,23],[72,153,38],[76,146,49],[75,136,64],[72,123,77],[63,112,92],[48,104,108],[27,99,117],[0,97,122]],[[0,196,16],[22,194,16],[37,190,25],[46,184,40],[49,178,53],[51,170,62],[51,165,73],[50,159,82],[46,154,91],[39,152,100],[29,148,109],[16,145,112],[0,144,114]],[[0,183,64],[10,184,63],[17,183,63],[22,184,64],[27,181,66],[31,179,69],[32,179,73],[30,179,78],[28,178,82],[23,177,85],[17,176,86],[9,175,87],[0,174,88]]].map(r=>new Ft(r.map(([e,t,s])=>y(e,t,s).multiplyScalar(.001)),!1,"catmullrom",.42));function Bl(r,e,t=0){const s=U*(r-Math.floor(r)-.5),i=s<0?-1:1,o=H(s)/A,a=E(e)*(Gn.length-1),n=Math.min(Gn.length-2,Math.floor(a)),c=a-n,l=m=>{const g=Gn[E(m,0,Gn.length-1)].getPoint(o);return g.x*=i,g},h=l(n),d=l(n+1),f=h.clone().lerp(d,c*c*(3-2*c));f.addScaledVector(d.clone().sub(l(n-1)),.5*c*(1-c)*(1-c)),f.addScaledVector(h.sub(l(n+2)),.5*c*c*(1-c));const p=f.clone().sub(y(0,.074,.025)).normalize(),u=t+(.0024*k(s*14+e*2)+.0015*T(s*28+e*3.36))*(1-.76*e);return f.addScaledVector(p,u),f.y+=.0011*k(s*29+e*4)+.0018*k(s*9-e*1.7)+.0023*T(34*s)*M(.23,0,e),f.x+=.0034*k(e*A*2.7),f}function L5(r){const e=oe(6354),t=(i,o,a=0)=>{const n=Bl(i,o,a),c=M(-.025,-.078,n.z),l=Math.exp(-((n.x-.004)**2/12e-5));n.y+=c*(.0056*M(.4,0,o)-.0031*l+8e-4*T(n.x*72)),n.z+=.0061*c*M(.05,.19,o)+.0019*l*c;const h=M(.047,.072,H(n.x))*M(.143,.064,n.y)*M(-.043,.016,n.y);return n.x*=1.006+.013*k(42*n.y+31*n.z)-.036*h,n.z+=h*M(-.063,-.023,n.z)*M(.048,.008,n.z)*.004,n.z+=.0099*c*M(.111,.143,n.y)*M(.182,.152,n.y),n.y-=.005*M(.138,.21,n.y),n.z+=.0053*M(.12,.185,n.y),n},s=2236192;r.piece("head",i=>{const o=()=>Z(s,.59+1.07*e());i.patch("combed",s,96,28,(p,u,m)=>m.copy(t(p,u)),38,1,(p,u)=>.54+.51*k(A*u)+.087*k(p*73));for(let p=0;p<153;p++){const u=p/153,m=.007+e()*.012,g=.0014+.0056*e(),v=.037*(e()-.51),b=e()*U;i.patch("combed",o(),3,16,(x,w,z)=>{const S=u+(x-.5)*m+w*v+k(A*w)*.007*T(u*24+b),j=g*(.28+k(A*x)*.61)*(.32+.71*k(A*w));z.copy(t(S,w,j))},1,1,(x,w)=>.739+.381*k(x*A)-.113*w)}const a=(p,u,m,g=!1,v=1)=>{const b=new Ft(p),x=e()*6.28,w=(e()-.5)*1.26,z=e()*.00108+26e-5;i.patch(g?"fringe":"combed",o().multiplyScalar(v),u>.0026?2:1,12,(S,j,q)=>{q.copy(b.getPoint(j));const F=M(.052,.086,H(q.x))*M(.175,.072,q.y);q.x*=1-.079*F;const P=M(.042,.012,H(q.x))*M(-.077,-.102,q.z);q.y+=P*(.0053+.0012*k(q.x*173)),q.z+=.0039*P,q.z+=M(-.137,-.103,q.z)*M(-.039,-.091,q.z)*M(.127,.161,q.y)*.0052;const L=m+w*j+.16*k(x+j*4.2),D=u*(S-.5)*(.64+k(A*j)*.54)*(1-.972*j**3);q.x+=D*T(L)+z*k(x+9*j),q.z+=D*k(L)+z*T(x+11*j),q.y+=D*.28*k(x+3*j)},1,1,(S,j)=>.89+.24*j)};for(let p=0;p<157;p++){const u=e(),m=(e()-.5)*.068,g=.003+e()*.012,v=Array.from({length:7},(b,x)=>{const w=x/6;return t(u+w*m,.017+w*.93,g*k(A*w)*(.86+.3*T(w*7.1)))});a(v,21e-5+e()*68e-5,u*U,!1,1.08)}{const p=oe(9397);for(let u=0;u<142;u++){const m=p(),g=p(),v=p(),b=(m-.5)*.104,x=M(.033,.052,H(b)),w=.1288-.023*x-.0028*T(b*121)+.0035*k(262*b)-.006*v,z=-.093+(w-.122)*.48+.021*(b/.054)**2,S=(b+.013*k(b*248))*.276,j=[y(b*1.15,.163-.011*x,-.064+.025*x),y(b+S,.152-.011*x,-.089+.021*x),y(b+.67*S,.136-.015*x,z-.001-.008*g),y(b+.29*S,w+.007,z-.005),y(b,w,z+.005)];a(j,16e-5+56e-5*g,.52*(m-.5),!1,1.44)}}for(let p=0;p<129;p++){const u=p%2===0?1:-1,m=u*e()*.117,g=e()-.5,v=.5+m,b=u*.009+g*.017,x=t(v,.079,8e-4);x.y-=.004+e()*.009,x.z-=.0016;const w=x.clone().add(y(-u*.003,-.004,.006)),z=x.clone().lerp(t(v+b,.132,.006),.53);z.x+=.0014*k(m*88+g*.32),z.z-=.003;const S=[w,x,z,t(v+b,.213,.009+.005*e()),t(v+b*.66,.33,.004),t(v,.57,.001)];a(S.reverse(),19e-5+58e-5*e(),.55*u,!1,2.21)}for(const p of[-1,1]){for(let g=0;g<50;g++){const v=e(),b=e()-.5,x=e(),w=e(),z=p*.5,S=[y(p*(.051+b*.026),.157+x*.021,-.046+.044*v),y(p*(.068+x*.009),.138+b*.028,-.072+.052*v),y(p*(.071+v*.008+x*.004),.099+b*.033,-.069+.054*v),y(p*(.071+v*.006+x*.005),.074+b*.028,-.059+.046*v),y(p*(.069+v*.004+.007*b),.037-w*.016,-.052+.038*v),y(p*(.061+v*.012+.009*b),.032-w*.046,-.039+.031*v+.012*b)];a(S,(g<9?.0028:79e-5)*(.49+.88*x),z*A,!0,.78)}for(let g=0;g<42;g++){const v=e(),b=e(),x=e()-.5,w=e(),z=p<0?.007:0,S=[y(p*(.012+.029*v),.15+x*.011,-.084+.01*v),y(p*(.036+.019*v),.148+x*.018,-.109+.005*v),y(p*(.062+.013*v),.122+.028*x,-.095+.016*v),y(p*(.063+.018*v),.095+.014*x,-.078+.017*v),y(p*(.058+v*.022+.012*x),.073-.041*b-z,-.077+.016*v+x*.008)];g<12&&(S[1].x*=.76,S[2].x*=.78,S[3].x*=.81,S[4].x*=.82,S[2].z-=.015,S[3].z-=.017,S[4].z-=.021,S[4].y+=.034),a(S,(g<18?64e-5:.00128)*(.3+w),.56*p,!0,1.24)}for(let g=0;g<22;g++){const v=e(),b=e(),x=e()-.5,w=e(),z=g<9,S=z?.019+.024*v:.044+.031*v,j=z?.068+.049*b:.011+.072*b,q=z?-.089+.009*w:-.049+.031*w,F=[y(p*S,.164+b*.019,q+.054),y(p*(S+.017),.164+.014*x,q+.006*x),y(p*(.071+v*.014),.127+w*.027,q-.016*b),y(p*(.075+v*.021),.102+.029*x,q+.012),y(p*(.081+v*.016),.073+.03*x,q+.011),y(p*(.068+v*.021),j,q-.019*x+.008)];z&&(F[1].x*=.75,F[2].x*=.78,F[3].x*=.78,F[4].x*=.82,F[5].x*=.796,F[1].z-=.014,F[2].z-=.015,F[3].z-=.009,F[4].z-=.014,F[3].y+=.016,F[4].y=.091+j*.124),a(F,(g%4?84e-5:.00173)*(.54+b),.6*p,!0,1.17)}const u=oe(447+p*971),m=u()*.007;for(let g=0;g<5;g++){const v=g<2,b=g===0?-.005:g===1?.001:.011,x=.006+.0078*g+m,w=.056+b+(p>0?.002:-.004),z=v?.089-g*.034+u()*.012:.038-.014*(g-2)-.016*u(),S=v?0:.005+.0055*(g-2),j=[y(x*p,.171,-.053),y((x+.011)*p,.159,-.084+.004*g),y((w-.012)*p,.143,-.105+S),y(w*p,.116,-.104+S),y((w+.003)*p,.095,-.098+S),y((w+.012*u())*p,V(.091,z,.49),-.094+1.88*S),y((w-.01+u()*.021)*p,z,-.087+2.4*S)];for(let q=0;q<16;q++){const F=u()-.5,P=(u()-.5)*.003,L=u()-.5,D=j.map((R,B)=>{const O=B/6;return R.clone().add(y(p*F*(.003+.012*k(O*A))+.004*L*O,O*O*.026*L+.001*k(O*7+q),P-.002*F*O+O*O*(q%5===0?-.011*u():.003*F)))});a(D,(q<4?.00179:51e-5)*(.51+.76*u()),.36*p+.27*L,!0,.75+.52*u())}}for(let g=0;g<39;g++){const v=u(),b=u()-.5,x=u(),w=u(),z=-.061+.093*v,S=[y(p*.037,.168,.017),y(p*(.075+.009*x),.151+.018*b,z-.019),y(p*(.088+.008*x),.124+.022*b,z-.016),y(p*(.086+.009*x),.091+.031*b,z-.019),y(p*(.078+.018*x),.091-.064*w,z-.007+.017*b),y(p*(.068+.016*x+.012*b),.078-.113*w,z+.004*w+.024*b)];a(S,(g%9===0?91e-5:43e-5)*(.64+u()*.61),p*.93+.7*b,!0,.97)}for(let g=0;g<60;g++){const v=e(),b=e(),x=(e()-.5)*.022,w=.5+p*(.3+.2*v),z=t(w,.05,.003),S=z.clone();S.y-=.017+.025*b,S.x-=p*.012*e(),S.z+=x;const j=S.clone().add(y(x,-.013*e(),.008*e())),q=[t(w,.58,.003),t(w+.013*p,.35,.011*e()),t(w,.18,.009),z,S,j];a(q,69e-5+e()*.0026,v*p*2,!0,.94)}}const n=oe(67904);for(const p of[-1,1]){const u=(g,v,b)=>{const x=.065+.0091*k(A*v)+.0031*k(g*A+v)-.0039*M(.71,1,v),w=.137-v*(.078+.015*M(.46,.92,g))-.014*k(A*v),z=-.03+v*(.083-.104*g)+.004*g+.007*T(g*6+v*3.2);b.set(x*p,w,z)};i.patch("combed",Z(s,.86),18,14,u,4,1,(g,v)=>.61+.249*T(g*13.39+v*6));for(let g=0;g<64;g++){const v=g/63,b=n()-.5,x=n(),w=n(),z=Array.from({length:7},(S,j)=>{const q=j/6,F=y();return u(v,q,F),F.x+=p*(.004+.004*k(q*A)*x+.003*b+.0053*q),F.y+=.019*b*q+.003*w*q*q,F.z+=.007*b-.005*q*x,F});a(z,51e-5+.00156*w,.92*p,!1,.72+.61*x)}for(let g=0;g<33;g++){const v=n(),b=n(),x=-.046+.023*b,w=[y(.053*p,.119,-.069),y(.079*p,.096,x-.016),y((.074+.009*b)*p,.064,x-.009),y((.072+.004*v)*p,.035,x),y((.069+.009*v)*p,.02-.016*v,x+.002*b),y((.065+.009*v)*p,.001-.027*b,x+.0014*v)];a(w,23e-5+47e-5*n(),.78*p,!0,.91+n()*.66)}const m=oe(4999+73*p);for(let g=0;g<42;g++){const v=m(),b=m(),x=m(),w=m(),z=[y(.065*p,.136,.027),y(.082*p,.114,.034-.048*x),y((.082+.005*b)*p,.079,.026-.043*x),y((.074+.004*b)*p,.061-.013*v,.023-.021*x),y((.07+.004*b)*p,.04-.026*v,.026-.018*x+.007*w),y((.064+.006*b)*p,.021-.03*v,.013-.014*x+.012*w)];a(z,g%5===1?51e-5:.0011+.0029*w,-1.16*p,!1,.784+.62*b)}for(let g=0;g<68;g++){const v=.5+p*(.09+.291*m()),b=m(),x=m()-.5,w=.016*m(),z=.006+.166*m(),S=.45+.41*m(),j=Array.from({length:8},(q,F)=>{const P=F/7,L=v+.013*k(P*5+6*b)*P+.056*x*P;return t(L,z+S*P,(.0041+w*(.41+.61*b))*k(A*P))});a(j,29e-5+51e-5*b,p*(.89+x),!1,1.53+.72*b)}for(let g=0;g<31;g++){const v=n(),b=n(),x=n(),w=[y(.058*p,.124,.061),y((.076+.005*v)*p,.101,.046-.039*b),y((.077+.004*x)*p,.076,.037-.021*b),y((.069+.003*x)*p,.044,.032-.012*b),y((.052+.018*x)*p,.012-.019*v,.026+.024*b)];a(w,.00122+.0027*v,-.87*p,!1,.893)}for(let g=0;g<39;g++){const v=n(),b=.51+.045*p+.047*p*v,x=n(),w=b+p*.056,z=[t(b,.52),t(b,.38,.006),t(w,.227,.007),t(w+.024*p,.146,.003),t(w+.042*p,.093,.002)],S=z[z.length-1].clone();S.y-=.012+.008*v,S.x+=p*x*.008,S.z-=.009*n(),z.push(S),a(z,18e-5+x*58e-5,.48*p,g%5===1,1.14)}}for(const{s:p}of i.buckets.values()){const u=p.p;for(let m=0;m<u.length;m+=3){const g=u[m],v=u[m+1],b=u[m+2],x=H(g),w=g<0?-1:1,z=M(.014,.094,b)*M(.188,.112,v),S=M(.04,.068,x)*M(.11,.038,v)*M(-.032,-.008,b)*M(.067,.008,b),j=M(.045,.07,x)*M(.107,.036,v)*M(-.068,-.041,b)*M(.003,-.036,b),q=M(.083,.011,v);u[m]-=w*(.0062*z*M(.035,.083,x)+.0032*S+.0034*j),u[m+1]+=S*(.007+.006*k(154*g+94*b))+.005*j,u[m+2]-=b*z*(.141+.156*q),u[m+2]+=S*(.0026+.006*q),u[m+2]-=.003*j}}const c=i.frame(.002,.174,.065,N(.896,.06,-.104));c.ball(0,.005,0,.04,.047,.042,"hair",s,21);const l=(p,u,m)=>{const g=p*U,v=-.017+u*.031+.0043*k(g-.24+u)+.0021*T(3*g+u*.23);return y(k(g)*m,v,T(g)*m*1.03)};for(let p=0;p<3;p++){const u=(g,v,b)=>{const x=v*.531+p*.274+.072*T(U*g+p),w=.0457-.0029*x+.0019*k(v*A)+.0012*T(12*g+2*v)+.0015*p;b.copy(l(g,x,w))},m=Z(4342090,.88+e()*.31);c.patch("knotband",m,41,6,u,1.136,.11,(g,v)=>.79+.21*k(v*A));for(const g of[.012,.972])c.tube(Array.from({length:46},(v,b)=>{const x=y();return u(b/45,g,x),x}),.00101,"knotband",m,5)}const h=(p,u,m)=>{const g=A*(u-.5),v=.021+k(g)*.041,b=(.039+.004*T(3*p+u*3)+m)*T(g);return y(k(p)*b,v,.004+T(p)*b*1.023)};c.patch("combed",s,44,21,(p,u,m)=>m.copy(h(U*p+.61*u,u,0)),17,1);for(let p=0;p<36;p++){const u=U*p/36,m=.238+.18*e(),g=.002+e()*.004;c.patch("combed",o(),4,12,(v,b,x)=>{x.copy(h(u+m*(v-.5)+.44*b+.095*T(u+b*4),b,g*k(A*v)))},1,1)}for(let p=0;p<2;p++){const u=(m,g,v)=>{const b=U*m,x=(p+g)*.0072+.034+.002*k(b*3+.5*p),w=.0405+92e-5*k(g*A)-.0029*p+.0021*T(3*b+1.4);v.set(k(b)*w,x,.004+T(b)*w)};c.patch("linen",4530209,51,5,u,1,.06);for(const m of[.09,.93])c.tube(Array.from({length:52},(g,v)=>{const b=y();return u(v/51,m,b),b}),69e-5,"binding",6964791,5)}const d=c.frame(-.003,.042,.003,N(-.13,.24,.21)),f=(p,u,m)=>{const g=V(-A*.5,A*.5,u),v=.036+k(g)*(.034+m)+.0025*k(7*p+5*g)*T(g),b=k(p)*(.036+m)*T(g)-.004*T(g*2),x=T(p)*(.042+m)*T(g)+.004;return y(b,v,x)};d.patch("combed",s,41,14,(p,u,m)=>m.copy(f(U*p+.5*u,u,0)),15,1);for(let p=0;p<54;p++){const u=U*p/54,m=.0015+.0059*e(),g=.16+.237*e();d.patch("combed",o(),3,11,(v,b,x)=>{x.copy(f(u+g*(v-.5)+.27*b+.18*k(3*u)*k(3*b),b,m*(.12+.88*k(A*v))))},1,1)}for(let p=0;p<39;p++){const u=p%2?-1:1,m=e()-.5,g=e()-.5,v=e(),b=u*1.71+v*.59,w=new Ft([f(b,.24,0),f(b,.45,.005),f(b+.064*u,.64,.005),y(u*(.037+.009*v),.059+.012*m,.019+.034*g),y(u*(.04+.009*v),.048+.012*m,.013+.039*g),y(u*(.051+.007*v+.009*g),.018+.03*m,.023+.048*g)]).getPoints(9);d.tube(w,w.map((z,S)=>(16e-5+25e-5*v)*(1-.89*(S/9)**2)),"hair",o(),3)}for(let p=0;p<111;p++){const u=U*e(),m=e(),g=p%4===0,v=.76*e(),b=Array.from({length:10},(x,w)=>{const z=w/9;return f(u+v*z,.026+(g?.58:.95)*z,.004+m*(g?.032:.013)*k(A*z*(g?.58:1)))});d.tube(b,b.map((x,w)=>(13e-5+28e-5*m)*(1-.91*(w/9)**4)),"hair",Z(s,1.6+e()*.83),3)}}),A5(r)}const no=10717027,Wn=6525834,tl=3485232,jd=(r,e)=>Math.exp(-(r*r)/(e*e));function C5(r){const e=r.frame(0,0,0,N(.068,-.036,.043)),t=e.frame(0,-.002,0);for(let a=0;a<5;a++)t.frame(0,-.006+a*.006,0).ring(0,0,0,.043+.002*k(a),.042,.0032,"metal",a%2?Wn:no,37,5);const s=oe(82133);for(let a=0;a<9;a++){const n=e.frame(0,.008,0,U*a/9),c=a===0?.095:.053+.032*s(),l=(d,f,p,u=0)=>{const m=(d-.5)*2;return p.set(.023*m*(.771+.29*k(A*f))*(1-f**2)+f*f*.016,c*f,.042+.011*k(A*f)+.007*m*f+.005*(1-m*m)+u),p};n.patch("metal",a%2?4481117:5523517,6,9,(d,f,p)=>l(d,f,p),.037,.087);for(const d of[0,.483,1])n.tube(Array.from({length:10},(f,p)=>l(d,p/9,y(),61e-5)),.00143,"metal",no,5);const h=l(.49,.29,y(),.002);n.ball(h.x,h.y,h.z,.0047,.009,.00171,"metal",Wn,8,N(0,0,-.23))}const i=e.frame(.006,.022,.004,N(.127,.057,.136));i.rod(y(-.108,0,0),y(.096,0,0),.001,.0037,"metal",no,7);for(const a of[.057,.062,.067,.083])i.rod(y(a,0,0),y(a+.003,0,0),.005,.005,"metal",no,8);i.ball(.078,0,0,.009,.006,.006,"metal",Wn,10),i.ball(.098,0,0,.007,.005,.005,"metal",no,9);const o=e.frame(0,.019,-.05,N(A/2));o.ring(0,0,0,.022,.022,.0029,"metal",no,23,5),o.ball(0,-.001,0,.009,.005,.016,"metal",Wn,13);for(const a of[-1,1])o.tube([y(.006*a,0,.011),y(.026*a,0,.023),y(.035*a,0,.046),y(.032*a,0,.053),y(.024*a,0,.038)],[.0014,.0021,.0029,.0017,48e-5],"metal",no,5)}function qd(r,e){const t=(o,a,n,c=0)=>{const l=(2*o-1)*2.11,h=k(l),d=T(l),f=jd(l,.297),p=M(.952,1.99,H(l)),u=k(l*2.1-2.6*a+.63*T(5*a))+.72*T(6.91*l+a*4.1),m=(.0028*k(19*a+2.44*l)+.00171*k(33*a+4*l))*M(0,.141,a),g=V(.087,.091,a)+.003*T(24*a+6*l)+.004*k(A*a)+c,v=.039+.011*f-.0155*k(1.85*l)**2+.018*p,b=-.123+.064*h*h+.076*p+.014*k(l*3),x=V(.095,.092,a)+.0064*k(A*a)+.009*f+.0034*u+m+c,w=-.027-.005*f+.041*a**3;return n.set(h*g,V(v,b,a)+.0038*u*k(A*a),w-d*x),n},s=e?77:37,i=e?27:16;r.patch("blackSilk",14077899,s,i,t,.931,.439,(o,a)=>.78+.182*T(a*5.1+o)+.088*k(a*21-o*6));for(const[o,a]of[0,.039,.067,.883,.994].entries()){const n=Array.from({length:s+1},(c,l)=>t(l/s,a,y(),.0011));r.tube(n,o===0?.0018:.00114,o===0?"leather":"binding",o===1?6895666:o===3?4207672:tl,4)}if(e)for(const o of[-1,1]){for(let c=0;c<23;c++){const l=.5+o*c*.0148,h=t(l,.059,y(),.0028),d=t(l+.00931*o,.066,y(),.0028);r.rod(h,d,61e-5,54e-5,"binding",8679517,4)}for(let c=0;c<3;c++){const l=.5+(.183+c*.033)*o,h=Array.from({length:19},(d,f)=>{const p=f/18;return t(l-o*.126*p,.082+p*(.41+c*.08),y(),.0023)});r.tube(h,.00126,"binding",c===0?7881527:5325113,5)}const a=t(.5+.213*o,.174,y(),.0043),n=r.frame(a.x,a.y,a.z,N(0,-.964*o,.41));n.box(0,0,0,.018,.014,.002,"metal",7230017,N(0,0,A*.25)),n.ball(0,0,-.0019,.0047,.0047,.0026,"metal",tl,10)}}function D5(r,e){const t=oe(7581);r.piece("knot",s=>{if(e)for(let i=0;i<37;i++){const o=(i/36-.5)*2,a=t(),n=t(),c=.026*a,l=.028*t()-.014,h=.467+.23*n-.117*H(o),d=p=>{const u=p/15,m=o*(.037+.024*M(0,.53,u))+.012*k(u*7+o*.76)+l*u;return y(m,-h*u+.004*T(7*u),.013+c+.08*M(.02,.432,u)+.019*u+.007*k(8*u+a))},f=Array.from({length:16},(p,u)=>d(u));s.tube(f,f.map((p,u)=>(.0041+.006*a)*(.94+.175*k(A*u/15))*(1-M(.673,1.04,u/15))+19e-5),"hair",Z(2433574,.54+.79*t()),5);for(let p=0;p<2;p++){const u=t()>.825,m=f.map((g,v)=>g.clone().add(y((t()-.5)*.0027,.004*p,.0038+.0034*T(v*1.22))));s.tube(m,64e-5,"hair",Z(u?8877930:4471608,.44+.37*t()),3)}}for(const i of[-1,1]){const o=(e?.391:.226)+(i>0?.048:0),a=(n,c,l)=>{const h=.021+.019*k(A*c),d=e?.151:.096;l.set(i*(.021+.068*c+.024*k(6*c))+(n-.5)*h,-c*o+.011*T(n*A)+.012*k(4*c),.028+d*M(0,1,c)+.02*c+.007*k(A*n+13*c))};s.patch(e?"mist":"scarlet",e?11917011:12222313,7,23,a,.109,1.11),s.tube(Array.from({length:24},(n,c)=>{const l=y();return a(.941,c/23,l),l}),.0012,"metal",no,4)}},s=>["knotEnd",M(.08,.35,-s.y)])}function R5(r){const e=r.role==="guide",t=oe(e?783:4482),s=e?2367522:1907228,i=()=>Z(s,.53+.77*t()),o=(a,n,c=0)=>{const l=Bl(a,n,c),h=M(0,.28,n)*M(.8,.12,n),d=M(-.016,-.096,l.z),f=jd(l.x-.002,.008);return l.y+=d*(.006*h+.003-.003*f),l.z-=d*.0032*h,l.y-=(e?.002:.007)*M(.6,.95,n),l.x*=1.043,l};r.piece("head",a=>{a.patch("combed",s,97,29,(c,l,h)=>h.copy(o(c,l)),52,1,(c,l)=>.68+.33*k(A*l));for(let c=0;c<83;c++){const l=c/83,h=.012+.008*t(),d=.021*t(),f=.002+.006*t();a.patch("combed",i(),4,13,(p,u,m)=>{m.copy(o(l+h*(p-.5)+d*u,u,(.0018+f*k(A*p))*(.21+.73*k(A*u))))},1.096,1,(p,u)=>.67+.38*k(A*p))}for(let c=0;c<176;c++){const l=t(),h=.014*(t()-.5),d=.0036+.006*t(),f=t(),p=Array.from({length:10},(u,m)=>o(l+h*m/9,.036+.096*m,d*k(A*(m+.09)/10)));a.tube(p,p.map((u,m)=>23e-5+53e-5*k(A*m/9)),"hair",e&&f>.84?Z(10984330,.27+.56*t()):i(),3)}for(const c of[-1,1]){const l=new Ft([y(.039*c,.162,-.086),y(.064*c,.131,-.078),y(.073*c,.093,-.059),y(.074*c,.057,-.046),y(.072*c,.022,-.047),y(.073*c,-.009,-.048),y(.069*c,-.04,-.051)]);for(let h=0;h<62;h++){const d=t(),f=.013*(d-.47),p=.012*(t()-.5),u=e?.72+.439*t():.47+.268*t(),m=Array.from({length:12},(v,b)=>{const x=b*u/11,w=l.getPoint(E(x));return w.y-=.23*Math.max(x-1,0),w.x+=c*(p+.0042*k(x*3.16)),w.z+=f+.006*k(4*x+7*d)+.007*x*(t()-.5),w}),g=53e-5+81e-5*t();a.tube(m,m.map((v,b)=>g*(1-M(.422,1,b/11))+84e-6),"hair",e&&t()>.846?Z(8483937,.21+.37*t()):i(),3)}}const n=a.frame(0,e?.176:.178,.074,N(e?.261:.488,-.045,.018));n.ball(0,.039,0,.045,.049,.043,"hair",s,23);for(let c=0;c<39;c++){const l=n.frame(0,0,0,U*c/39),h=.041+.01*t();l.tube([y(.004,.002,h*.78),y(-.001,.032,h),y(-.005,.059,h*.977),y(.005,.078,h*.7),y(.009,.086,.006)],[.0028,.005,.0064,.005,.0021],"hair",i(),4)}if(e)C5(n);else{for(let l=0;l<7;l++)n.frame(0,-.005+.0043*l,0,N(.076*k(l*3),0,-.083)).ring(0,0,0,.044,.046,.0042,"binding",Z(5710622,.59+.73*t()),29,4);const c=n.frame(0,.009,-.045);c.box(0,0,0,.024,.025,.007,"metal",V5,N(0,0,A*.25)),c.box(0,0,-.004,.014,.016,.005,"metal",tl,N(0,0,A*.25)),qd(a,!0)}}),D5(r,e)}const V5=9200465,da=[[62.03,62.03,62.03,87.84,87.61,89.32],[63.47,61.58,61.72,88.34,87.66,90.82],[64.55,61.09,61.26,89.21,87.86,91.38],[65.23,60.59,60.78,90.04,87.95,91.74],[65.72,60.09,60.31,90.43,87.97,91.58],[66.04,59.61,59.96,90.42,87.86,91.1],[66.16,59.24,59.78,89.99,87.63,90.24],[66.19,59.04,59.76,89.11,87.04,89.11],[66.12,59.02,59.87,87.57,85.92,87.62],[65.92,59.26,60.17,85.52,84.27,85.78],[65.62,59.78,60.67,83.04,81.81,83.47],[65.3,60.77,61.54,80.18,78.34,80.97],[64.96,62.32,62.88,77.31,74.75,78.42],[64.65,64.65,64.65,74.39,71.64,75.31],[65.34,65.34,65.34,70.21,69.03,70.74]];function Xs(r,e){const t=da.length-1,s=E(r)*t,i=Math.min(t-1,Math.floor(s)),o=s-i,a=da[Math.max(0,i-1)][e],n=da[i][e],c=da[i+1][e],l=da[Math.min(t,i+2)][e];return n+.5*o*(c-a+o*(2*a-5*n+4*c-l+o*(3*(n-c)+l-a)))}function E5(r){for(const e of[-1,1]){const t=oe(78317+e*1411);for(const i of[!0,!1]){const o=r.geo.start,a=i?1:-1;r.piece("head",n=>{const c=n.shape("lid"),l=72,h=7;for(let d=0;d<=l;d++){const f=d/l,p=e*(18.5+28*f),u=Xs(f,i?0:1)+(i?.113:-.371)*k(f*A),m=Xs(f,2),g=Xs(f,i?3:4),v=Xs(f,5),b=M(0,.19,f)*M(.985,.78,f);for(let x=0;x<=h;x++){const w=x/h,z=M(.37,1,w),S=(i?1.93:1.39)*w,j=.091*k(w*A)-1.49*z,q=u+a*S,F=g+.28*b+j-.285+(i?.37:.57)*w,P=c.vertex(p*.001,q*.001,-F*.001,f,w+(i?0:2),i?5583145:12745830,.73+.27*b),L=m-a*.13+a*S,D=v+.11*a+.127*b+j-.297+.19*w;r.morphs.set(o+P,[0,(L-q)*.001,(F-D)*.001,0]),d&&x&&c.quad(P-h-2,P-1,P,P-h-1)}}})}const s=r.geo.start;r.piece("head",i=>{const o=i.shape("lashes");for(let a=0;a<75;a++){const n=.087+.843*(a+.34*t())/75,c=18.5+28*n,l=Xs(n,0),h=Xs(n,3),d=Xs(n,2),f=Xs(n,5),p=(1.84+2.41*t())*(.38+.74*M(.035,.58,n)),u=1.32*t()-.68+(n-.35)*3.46,m=.41+.64*t(),g=.029+.052*t();for(let v=0;v<=6;v++){const b=v/6,x=g*(1-.889*b**1.65);for(let w=0;w<2;w++){const z=w===0?1:-1,S=c+u*b+z*x,j=l+.149-.14*b+b*b*m+z*x*.56,q=h-.38+p*b,F=o.vertex(.001*e*S,.001*j,-.001*q,n,b,3154209);r.morphs.set(s+F,[0,.001*(d+.02-.756*b+b*b*m*.65-j),.001*(q-f+.24-p*.91*b),0]),w&&v&&o.quad(F-3,F-1,F,F-2)}}}})}}function B5(r){return r==="guide"?4:r==="stranger"||r==="bandit"?5:r==="hunter"?6:r==="villager"?7:r==="vendor"?3:r==="elder"?2:r==="smith"?1:0}function U5(r,e){const t=oe(3933),s=r.role==="smith",i=()=>Z(s?4800055:3614754,.35+t()*.978);for(let o=0;o<(s?206:94);o++){const a=t()-.5,n=a*.084,c=H(a)*2,l=t(),h=-.114+.022*c**1.84,d=-.027-.011*l+c*c*.008,f=(.52+t()*.98)*(s?.0013:.00176),p=(.015+t()*(s?.022:.046))*(1-.47*c*c);e.tube([y(n,d,h+.011),y(n*.99,d-.006,h),y(n*.94,d-p*.64,h-.003+l*.006),y(n*.82,d-p,h+.009)],[28e-5,f,67e-5,45e-6],"hair",i(),3)}for(const o of[-1,1])for(let a=0;a<(s?87:44);a++){const n=t(),c=.01+t()*.012,l=.003+.029*n,h=.009-.005*n+t()*.004,d=-.116+.015*n*n;e.tube([y(o*l,h,d+.009),y(o*(l+.002),h-.005,d),y(o*(l+.005),h-c*.68,d-.001),y(o*(l+.006),h-c*(.51+.66*n),d+.002)],[65e-5,.0011,73e-5,8e-5],"hair",i(),3)}}function G5(r,e){const t=oe(432+r.role.charCodeAt(0)*37),s=r.role==="smith",i=r.role==="elder",o=s,a=i?6510929:s?3354155:r.masked?1644829:2169886,n=r.masked?7610907:i?5002839:s?5521457:5849916,c=()=>Z(a,.41+1.33*t()),l=(p,u,m=0)=>{const g=Bl(p,u,m);return g.y-=M(.2,.95,u)*(i?.041:s?.015:0),g.z+=M(.2,.95,u)*(i?.023:s?.012:.004),g};e.patch("combed",a,o?61:36,o?19:13,(p,u,m)=>m.copy(l(p,u)),37,1,(p,u)=>.51+.54*k(A*u));const h=o?76:41;for(let p=0;p<h;p++){const u=p/h,m=.014+.021*t(),g=.007*t(),v=.021*(t()-.5);e.patch("combed",c(),2,o?11:7,(b,x,w)=>{w.copy(l(u+v*x+(b-.5)*m,x,.0011+g*(.147+.86*k(A*b))*k(A*x)))},1,1,(b,x)=>.61+.35*k(A*b)+.2*x)}for(let p=0;p<(o?107:50);p++){const u=t(),m=.05*(t()-.5),g=.004+.013*t(),v=Array.from({length:8},(w,z)=>l(u+z*m/7,z*.134+.029,g*k(z*.42))),b=32e-5+58e-5*t(),x=r.old&&t()<(s?.46:.64);e.tube(v,v.map((w,z)=>b*k(.04+z*.437)),"hair",x?Z(11446172,.54+t()*.34):c(),3)}for(const p of[-1,1])for(let u=0;u<(o?34:21);u++){const m=t(),g=t()-.5,v=.037-t()*(r.woman?.084:.035),b=-.069+m*.051,x=r.old&&t()<.32;e.tube([y(p*(.048+g*.012),.167,b+.036),y(p*(.066+g*.018),.131,b-.003),y(p*(.071+.012*m),.098+g*.029,b),y(p*(.07+.01*m),.055+g*.019,b+.007),y(p*(.063+.01*m),v,b+.012+g*.009)],[8e-4,.0015,.0018,.0012,12e-5],"hair",x?Z(9406076,.3+.62*t()):c(),3)}const d=e.frame(0,i?.139:s?.166:.181,i?.103:s?.072:.061,N(i?.88:.52,.041,-.068));d.ball(0,-.012,0,.048,.048,.042,"hair",a,15);const f=s?.046:.05;d.ball(0,.044,0,f,.044,f,"hair",a,16);for(let p=0;p<31;p++){const u=d.frame(0,.045,0,p*U/31),m=f*(.93+.13*t());u.tube([y(.006,.046,0),y(.004,.037,.63*m),y(0,.013,m),y(-.004,-.011,m),y(-.006,-.033,m*.74),y(-.004,-.043,.012)],[.001,.005,.006,.006,.004,.001],"hair",c(),4)}for(let p=0;p<4;p++)d.ring(0,-.013+p*.006,0,.048,.048,.006,"binding",Z(n,.6+.25*t()),19,4);if(r.woman||s){const p=i?7562067:11174227;if(d.rod(y(-.083,-.01,0),y(.098,.028,0),.002,.004,s?"binding":"metal",p,7),r.woman&&d.ball(.093,.027,0,.014,.011,.011,"metal",i?6850936:14455403,9),r.role==="vendor"){const u=d.frame(.03,-.016,-.024,N(-.171,.28,-.352));u.tube([y(0,0,0),y(.024,.032,-.016),y(.041,.049,-.021)],.0022,"binding",7364660,5);for(let m=0;m<7;m++){const g=2.391*m,v=.019*Math.sqrt(m/6),b=u.frame(.034+v*T(g),.044+v*k(g),-.024-t()*.012,N(.18+t()*.33,-.48-.09*m,g));b.ball(0,0,-.001,.0031,.0032,.0027,"metal",10708009,6);for(let x=0;x<4;x++)b.frame(0,0,0,N(-.15,.26,x*A/2)).ball(0,.005,0,.0037,.0052,.0021,"linen",Z(16768401,.79+t()*.36),6)}for(const m of[-1,1])e.rod(y(m*.083,.035,-.007),y(m*.084,.013,-.006),.0011,.0014,"metal",p,5),e.ball(m*.084,.011,-.006,.0037,.0068,.0037,"metal",9349525,7)}}r.masked&&qd(e,!1),(s||r.role==="villager")&&U5(r,e),(r.woman||r.masked)&&r.piece("knot",p=>{for(const u of[-1,1])p.patch("linen",n,5,14,(m,g,v)=>{v.set((m-.5)*.034+u*(.011+g*.024)+.012*k(g*5+u),-g*(u>0?.225:.173)-.014*m*m,.008+g*.077+.019*k(A*g)+.014*m+.013*k(m*4))},.04,.22,(m,g)=>.87+.29*k(2.1*m));p.ball(0,.001,.011,.023,.021,.017,"linen",Z(n,.83),8)},p=>["knotEnd",M(.064,.18,-p.y)])}function W5(r){if(go(r,0),go(r,1),r.hero?E5(r):go(r,6),(r.hero||r.role==="smith"||r.role==="guide"||r.woman)&&r.piece("head",e=>{for(const t of[-1,1])for(const s of r.hero||r.role==="smith"?[.00369,.01046,.0167,.0223]:[.00369,.01046]){const i=s<.008?.00389:.00324,o=r.hero?-.1021+25*s*s:-.1047+14*s*s+(r.woman?.0056:r.role==="guide"?.0018:0),a=(r.hero?63e-5:-.00498)+.0016*(s/.0223)**2;e.frame(t*s,a,o,N(-.08,-t*s*(r.hero?38:26),-.017*t)).loft([[-.0051,.001,6e-4],[-.00491,.85*i,.00185],[-.00429,i,.00227],[.002,i,.00238],[.006,.83*i,.00165]],"enamel",13547414,11,(n,c,l)=>.54+.32*k(l*.92))}}),r.hero){L5(r);return}if(r.court){R5(r);return}r.piece("head",e=>G5(r,e))}const Td=16053489,sl=5723218,Ko=(r,e)=>Math.exp(-(r*r)/(e*e)),Hn=.188,H5=.332,ol=.179,Ta=(r,e,t,s,i)=>r*(1-i)**3+3*i*(1-i)*((1-i)*e+i*t)+s*i**3,Fd=r=>.151+.038*M(0,1,r),il=r=>ol+.181*(.5-.5*T(r*A)),Ad=r=>.097*k(A*r)*(.92+.14*r),Pd=r=>(e,t,s)=>{const i=(e-.5)*2*r,o=H(i),a=i*1.571,n=E((t-.5)*2),c=E(t*2),l=.0028*k(24*i-5*t+T(t*4.5))+.0021*k(13*i+t*9),h=.006*T(t*76+5*i+k(8*i+t*5))+.003*T(t*119-5*i),d=(l+h*Ko(t-.218,.147)+.0016*Pe(e*42,t*33))*M(1,.77,o)*M(1,.87,t);if(t<=.5){const F=.151+.011*Ko(c-.48,.27)+.007*Ko(c-.78,.138);s.set((F+d)*k(a),V(-.014,ol,c),r*(.118+.009*k(A*c)+d)*T(a));return}const f=Fd(n),p=V(.151*k(a),i*f,M(0,.8,n)),u=M(.67,1,o),m=.189*o,g=r>0?.398:.278,v=E(m/.087),b=.404-.046*M(.034,.203,m),x=V(g,b,r>0?M(.035,.088,m):v),w=r>0?.068*(1-M(.019,.091,m)):.139*(1-v**1.99),z=V(V(ol,x,n),il(n),u),S=Ta(.118*T(a),.143-.043*o,.121-.016*o,w,n),j=V(S,Ad(n),o**3.15),q=.0052*T(34*o+n*11)*Ko(n-.729,.272)*M(.28,.68,o)*M(1,.86,o);s.set(p+d*i,z,r*(j+d+q))};function Ul(r,e){const t=!e||e.fine;r.piece("body",s=>{for(const i of[-1,1]){const o=e?.shell||(i>0?"shirtBack":"shirt"),a=Pd(i);s.patch(o,e?.body??(r.hero?Td:15851464),t?60:24,t?42:14,a,1,1,(l,h)=>{const d=Ko(h-.47,.14)*(1-M(.01,.21,Math.min(l,1-l)));return(.73+.31*M(.111,.35,h))*(1-.38*d)*(.96+.057*k(l*22+3*h))});const n=(l,h)=>(a(.5+.5*l,1,h),h.y+=9e-4,h),c=Array.from({length:23},(l,h)=>n(.391+h*.605/22,y()));if(s.tube(c,.00214,"binding",e?.seam??4473415,5),!!t)for(let l=0;l<16;l++){const h=n(.412+.034*l,y()),d=n(.43+.034*l,y());h.y+=.0021,d.y+=.0021,s.rod(h,d,48e-5,6e-4,"binding",7695973,4)}}},s=>{if(s.y<.107)return["hip",.73*M(.107,0,s.y)];const i=M(.081,.149,H(s.x))*M(.106,.177,s.y);return[s.x<0?"capL":"capR",i]})}function H2(r,e,t){const s=!t||t.fine,i=e>0?0:.006,o=[[0,.419,.05,0,.371,.081],[.036,.41,.037,.062,.376,.067],[.052,.402,.006,.087,.377,.011],[.052,.391,-.036,.092,.361,-.049],[.043,.365,-.076,.084,.337,-.095],[.024,.341,-.107,.067,.304,-.12],[0,.311,-.127,.039,.267,-.145],[-.027,.271,-.142,.008,.236,-.147],[-.068,.213,-.139,-.031,.185,-.133],[-.103,.157,-.115,-.069,.125,-.122],[-.133,.093,-.079,-.11,.064,-.104],[-.166,.045,-.027,-.14,.019,-.081]];e>0&&(o.length=8);const a=u=>{const m=o.map((g,v)=>y(g[u]*e,g[u+1],g[u+2]-i*M(4,7,v)));return new Ft(m,!1,"catmullrom",.47)},n=a(0),c=a(3),l=(u,m,g,v=0)=>{const b=n.getPoint(m),x=c.getPoint(m),w=n.getTangent(m),z=y().crossVectors(x.clone().sub(b),w).normalize().multiplyScalar(e);g.copy(b).lerp(x,u);const S=.0029*k(u*A)+7e-4*T(m*44+u)+v;return g.addScaledVector(z,S),g},h=s?6:3,d=o.length*h,f=(u,m,g=0)=>l(u,m/d,y(),g);r.patch("binding",t?.lining??9863531,s?6:3,d,(u,m,g)=>{l(u*.355-.015,m*6.6/(o.length-1),g)},.041,.33,(u,m)=>.51+.25*k(u*A)),r.patch("binding",t?.lining??7693135,s?6:3,d,(u,m,g)=>{l(-.228*u,m*5.75/(o.length-1),g),g.y-=.024*u},.046,.35,()=>.57),r.patch(t?.shell||"shirtBack",t?.body??12960186,s?11:4,d,(u,m,g)=>{l(.03+u*(1.01+.3*M(0,.4,m)),m,g,-.007),g.y-=.004},.31,.746,()=>.72),r.patch(t?.trim||"sleeve",t?.edge??16777215,s?10:5,d,(u,m,g)=>{const v=.23-.21*M(5.2,6.16,m*(o.length-1));l(V(v,1,u),m,g,.0014)},t?.181:.263,t?1.543:.711,(u,m)=>1.02+.09*k(4.3*u)+.052*k(19*m));for(const[u,m]of[[.216,.00101],[.925,.00111],[.999,.0014]]){const g=Array.from({length:d+1},(v,b)=>f(u>.5?u:u-.19*M(5.2,6.16,b/h),b,.0024));r.tube(g,m,t&&u<.99?"metal":"binding",t?.seam??(u<.24?8089697:sl),4)}if(!s)return;const p=Math.ceil(n.getLength()/.0076);for(let u=0;u<p;u++){const m=f(.874,d*(u+.07)/p,.0028),g=f(.873,d*(u+.69)/p,.0028);r.rod(m,g,49e-5,46e-5,"binding",8813421,3)}}function Gl(r,e){H2(r,1,e),H2(r,-1,e)}function Wl(r,e,t){const s=!t||t.fine,i=dt(e),o=oe(i>0?782:971),a=Hn*i;r.piece("sleeve"+e,n=>{const c=(h,d,f)=>{const p=U*h+A*i*.5,u=k(p)*i,m=T(p),g=m<0?-1:1,v=.5+Math.asin(E(u,-1,1))/A,b=M(-.77,.87,u),x=M(.977,.406,d),w=.008*k(3*p+d*2.1)+.005*k(5*p-2*d)+.0041*T(2*p-7*d),S=(.0059*k(5*p-1.9*d+.56*T(11*d))+.0032*k(9*p-d*3.3)+.0018*T(p*14+d*4)+.0028*T(21*d+4*p)*Ko(d-.29,.21)+.0022*T(36*d-3*p)*Ko(d-.54,.29))*x,j=Ta(Hn+.084*u,Hn+.073*u,.164+.071*u+.024*b,Fd(v),d),q=r.hero||t?Ta(.011+.021*b+.006*m,.093+.037*b,.136+.197*b,il(v),d):Ta(.111+.018*b+.006*m,.163+.018*b,.17+.197*b,il(v),d),F=Ta(.092*m,.085*m,.101*m,g*Ad(v),d);f.set(i*(j+S*u)-a,q-H5+w*x,F+S*m)};n.patch(t?.shell||"sleeve",t?.body??(r.hero?Td:15326143),s?84:26,s?33:13,c,1,1,(h,d)=>{const f=U*h+A*i*.5;return(1-.28*M(.09,-1,k(f)*i)*M(.086,.655,d))*(.93+.071*k(d*7+h*9))});const l=(h,d)=>{const f=y();return c(h,d,f),f};t&&n.patch(t.trim,t.edge,s?72:24,5,(h,d,f)=>{c(h,.004+.086*d,f),f.x*=s?1.044:1.075,f.z*=s?1.052:1.074},1.5,.124);for(const h of t?[.004,.093,.973]:[.007,.051,.067,.95,.987])n.tube(Array.from({length:s?85:29},(d,f)=>l(f/(s?84:28),h)),h<.01?.00222:.00106,"binding",t?.seam??(h<.01?4670794:sl),4);if(n.patch(t?.shell||"sleeve",t?.lining??7367009,s?48:24,6,(h,d,f)=>{c(h,0,f),f.x*=1-.46*d,f.z*=1-.35*d,f.y+=.028*d},.93,.15,()=>.65,!0),!t)for(let h=0;h<46;h++){const d=o(),f=l(d,0);n.rod(f,f.clone().add(y(.003,-.008*o(),.001)),69e-5,9e-5,"binding",Z(sl,.72+o()),3)}},n=>{const c=n.x*i+Hn,l=M(.276,.191,c)*(r.hero||t?M(-.177,-.153,n.y):M(-.17,-.144,n.y));return l>0?["cap"+e,l]:null})}const lo=12552782,O5=9927008,N5=12425335,$r=6176043;function Q5(r,e){const t=new Ft([y(.086,.246,-.16),y(.102,.305,-.131),y(.111,.364,-.077),y(.11,.389,.006),y(.104,.348,.087),y(.064,.287,.122),y(.004,.21,.144),y(-.075,.134,.138),y(-.145,.064,.082),y(-.172,.034,.023)]),s=(i,o,a)=>{a.copy(t.getPoint(o));const n=t.getTangent(o),c=(i-.5)*.031,l=Math.atan2(n.x,Math.hypot(n.y,n.z));return a.x=e*(a.x+c*T(l)),a.y+=c*k(l),a.z+=e*.0024+.0014*k(A*i),a};r.patch("hide",N5,6,28,s,1,.98,(i,o)=>.74+.21*o);for(const i of[.02,.98])r.tube(Array.from({length:34},(o,a)=>s(i,a/33,y())),.00198,"binding",$r,5);for(const i of[0,1])r.ball(e*(.086+i*.003),.257+.019*i,-.163+.006*i,.0049,.005,.0025,"metal",lo,7);r.frame(.099*e,.31,-.13,N(.61,0,-.26*e)).ring(0,0,0,.023,.009,.0031,"metal",lo,14,4)}function $5(r){const e=oe(8168);r.piece("hip",t=>{const s=t.frame(0,.147,0);for(const n of[-1,1])Q5(s,n);const i=(n,c,l)=>{const h=2*n-1,d=.101+.097*M(0,.333,c)+.027*c,f=.091-.041*M(.127,.53,c),p=(.01*k(13*h+c*4.6)+.006*T(24*h-c*4))*(.26+.64*c),u=M(.316,.964,c);return l.set(h*d,.268-.717*c+.008*T(4*n+.6)*c+.028*M(.93,1,c)*h*h,-.188+.013*c-.092*u+h*h*f*M(0,.276,c)+p+.004*k(45*c+4*n)),l};s.patch("hide",Z(13674117,1.38),42,48,i,1,1,(n,c)=>.95-.43*c+.097*k(6*n+5*c)-.26*M(.828,.97,c));for(const n of[0,1,2,3]){const c=d=>n<2?i(n,d,y()):i(d,n-2,y());s.tube(Array.from({length:41},(d,f)=>c(f/40)),.0046,"binding",5716778,6);const l=n<2?74:40,h=d=>{const f=n<2?i(n===0?.027:.973,d,y()):i(d,n===2?.017:.98,y());return f.z-=.0015,f};for(let d=0;d<l;d++)s.rod(h((d+.04)/l),h((d+.749)/l),96e-5,71e-5,"binding",Z(O5,.72+.51*e()),3)}for(const n of[-1,1])s.ball(n*.081,.251,-.19,.006,.006,.0026,"metal",lo,8);for(const n of[-1,1])s.ball(n*.169,.085,-.128,.006,.006,.0038,"metal",lo,8);s.patch("hide",13216394,52,7,(n,c,l)=>{const h=n*U;l.set(.208*k(h),-.041+.061*c-.015*T(2*h),.175*T(h)-.024)},2,.37,(n,c)=>.54+.26*k(c*A));for(const n of[-.055,.007])s.ring(0,n,-.024,.208,.175,.004,"leather",3746337,46,5);const o=s.frame(.077,-.022,-.195,N(.056,-.38,-.124));for(const n of[-1,1])o.box(.041*n,0,0,.006,.078,.008,"metal",lo),o.box(0,.036*n,0,.081,.005,.008,"metal",lo);o.rod(y(.041,0,-.004),y(-.016,0,-.004),.0026,.003,"metal",lo,5);for(let n=0;n<3;n++)s.ball(.017-n*.021,-.022,-.202+.002*n,.0026,.0026,.002,"metal",2434088,6);const a=s.frame(-.198,-.055,-.011,N(-.071,.366,.173));a.loft([[-.134,.01,.046],[-.122,.041,.071],[-.039,.048,.082],[.014,.039,.078],[.021,.031,.074]],"leather",$r,17),a.ring(0,.011,0,.044,.084,.004,"binding",8939084,19,4);for(let n=0;n<2;n++){const c=n===0?.042:-.014;a.rod(y(0,-.039,c),y(-.026,.114-.049*n,c),.012,.015,"metal",n===0?7104615:4668982,9)}},t=>t.y<.084?[t.x>0?"thighR":"thighL",.66*M(.084,-.29,t.y)*M(0,.17,H(t.x))]:["body",M(.084,.279,t.y)]),r.piece("hip",t=>{t.patch("hemBack",13679002,54,23,(s,i,o)=>{const a=(s-.5)*U,n=.008*T(a*9-3.17*i)+.004*T(19*a+5*i);o.set((.189+.041*i+n)*k(a),.151-i*.29+.012*T(5*a)*i,(.135+.044*i+n)*T(a)+.024*i)},1,1,(s,i)=>.54+.21*i)},t=>[t.x>0?"thighR":"thighL",M(.087,-.18,t.y)])}function I5(r){Ul(r),r.piece("body",Gl),$5(r);for(const e of r0){const t=dt(e);Wl(r,e),r.piece("upper"+e,s=>{const i=(o,a,n)=>{const c=o*U,l=.075+.006*k(A*a)+.0023*k(6*c+8*a);return n.set(l*k(c),-.224+a*.067+.008*T(c),l*1.044*T(c)),n};s.patch("sleeve",13944753,36,7,i,1,.35,(o,a)=>.83-.12*k(9*a));for(const o of[.014,.18,.91])s.tube(Array.from({length:37},(a,n)=>i(n/36,o,y())),.0022,"binding",6837321,4);s.loft([[-.317,.043,.043],[-.285,.051,.052],[-.228,.058,.068],[-.203,.058,.06],[-.181,.047,.049],[-.163,.036,.038],[-.145,.014,.017]],"skin",11432271,22,(o,a,n)=>.894+.08*T(4*a)-.17*M(2,5,n))},s=>["fore"+e,.44*M(-.224,-.323,s.y)]);for(const s of[2,4])go(r,s+(e==="R"?0:1));r.piece("fore"+e,s=>{const i=(o,a,n)=>{const c=U*o,l=.039+.028*a+.0028*T(39*a-1.78*k(c))+.004*k(a*A);return n.set(l*k(c),-.279+.193*a+.012*T(2*c+a),l*1.052*T(c)),n};s.patch("hide",13412487,32,31,i,1,.99,(o,a)=>.67+.17*T(4*o+a)+.06*k(a*25));for(const o of[.01,.083,.767,.913,.967])s.tube(Array.from({length:29},(a,n)=>i(n/28,o,y())),o<.8?.0044:.0033,"leather",$r,6);for(let o=0;o<2;o++){const a=Array.from({length:31},(n,c)=>i(c/30,.16+o*.52+(o>0?-.49:.49)*c/30,y()).multiply(y(1.049,1,1.044)));s.tube(a,.006,"binding",Z($r,.89+o*.36),6)}for(let o=0;o<4;o++){const a=.19+.19*o,n=i(.5-.25*t,a,y());s.ball(n.x*1.053,n.y,n.z,.0033,.0047,.0043,"metal",lo,7)}})}}const Ao=(r,e,t,s,i,o,a,n,c,l=!1)=>({shell:r,trim:e,body:t,edge:s,seam:i,lining:o,sash:a,hide:n,length:c,fine:l}),Ld={guide:Ao("ivory","mist",15334143,11917286,11636051,13034459,3890272,5260602,.978,!0),stranger:Ao("blackSilk","scarlet",15853284,13019539,9990746,3551282,6561833,3614249,.809,!0),bandit:Ao("blackSilk","scarlet",14276566,12754831,7951939,3681062,7350052,4600113,.622),vendor:Ao("ivory","scarlet",15243377,16238224,11370837,15125908,6895657,6636084,.947),elder:Ao("ivory","mist",7307139,10271402,8482906,12762016,4344134,5259576,.895),hunter:Ao("ivory","mist",7500870,13151625,8876098,12097906,4407340,6503721,.613),villager:Ao("ivory","ivory",5533815,9941679,7825497,14006681,5260341,6833971,.551)},Ws=(r,e)=>Math.exp(-(r*r)/(e*e)),Yi=6791058,_i=4143424,ti=9398856,O2=10717027;function at(r,e,t,s,i,o,a,n,c,l="binding"){const h=Array.from({length:a+1},(d,f)=>{const p=y();return e(V(t,i,f/a),V(s,o,f/a),p),p});r.tube(h,n,l,c,4)}function Cd(r,e,t,s,i=11){const o=r.frame(e.x,e.y,e.z),a=oe(141);o.cyl(0,-.009,0,.008,.015,"metal",ti,10);for(const n of[-.005,-.012])o.ring(0,n,0,.0083,.0083,.0016,"binding",8737836,9,4);for(let n=0;n<i;n++){const c=n/i*U,l=.007*k(c),h=.007*T(c),d=t*(.91+.14*a());o.tube([y(l*.76,-.013,h*.76),y(l,-.028,h),y(l*1.4,-.57*d,h*1.5+.008),y(l*1.69+a()*.003,-d,h*1.74+.009)],[.0019,.0027,.0026,28e-5],"binding",Z(s,.56+.87*a()),3)}}function Xi(r,e,t,s,i,o,a){const n=r.frame(e,t,s,N(A/2));n.ring(0,0,0,i,i,.0026,"metal",o,22,4),n.ring(0,-7e-4,0,i*.82,i*.82,i*.116,"metal",a?Yi:_i,28,6),n.ball(0,.001,0,i*.27,.004,i*.27,"metal",a?Yi:6300196,12);for(let c=0;c<4;c++){const l=n.frame(0,0,0,c*A*.5),h=[y(.03*i,0,.21*i),y(.34*i,0,.27*i),y(.49*i,0,.51*i),y(.33*i,0,.68*i),y(.22*i,0,.51*i)];l.tube(h,.0016,"metal",o,4)}}function Y5(r,e){const t=r.masked,s=e.fine,i=r.role==="guide",o=s?64:28;r.piece("hip",a=>{const n=(d,f,p)=>{const u=U*d,g=k(f*27+u+1.2*T(3*u+5*f))*.0027+k(f*13+2*u)*.0024+.011*k(A*f);p.set((.165+g)*k(u),.119+.116*f+.009*k(u+.5),(.137+g)*T(u))};a.patch("linen",e.sash,o,s?24:13,n,1.03,.19,(d,f)=>.78+.16*T(7*f));for(const d of[-1,1]){const f=(p,u,m)=>{const g=U*p,v=.006*k(A*u)+d*.002,b=(u-.5)*.037+.184;m.set((.177+v)*k(g),b+d*.024*k(2*g-.713)+.003*T(5*g),(.147+v)*T(g))};a.patch(e.trim,t?13534822:e.edge,o,6,f,3.34,.138,(p,u)=>.89+.12*k(u*A)),at(a,f,0,.056,1,.056,o,.00171,e.seam),at(a,f,0,.971,1,.971,o,.0015,e.seam)}const c=(d,f,p)=>{const u=U*d,m=.003*T((f-.5)*A);p.set((.183+m)*k(u),.141+.052*f+.0051*T(2*u),(.155+m)*T(u))};a.patch("hide",Z(e.hide,3.54),o,6,c,2.46,.223);for(const d of[.03,.941])at(a,c,0,d,1,d,o,.0022,e.hide);const l=i?11374693:t?ti:7758148;if(s||t)for(let d=0;d<10;d++){if(d===5)continue;const f=U*d/10,p=.167+.0051*T(2*f),u=a.frame(.184*k(f),p,.157*T(f),f);u.box(0,0,0,.026,.055,.008,"metal",l),u.box(0,0,.004,.021,.047,.005,"metal",i?3692887:_i);for(const m of[-.016,.016])u.ball(0,m,.008,.0038,.0038,.0026,"metal",l,6)}const h=a.frame(.013,.177,-.161,N(0,-.081,-.05));h.box(0,0,0,.122,.057,.017,"metal",l),h.box(0,0,-.011,.114,.052,.011,"metal",i?3299674:_i);for(const d of[-1,1])h.box(.044*d,0,-.019,.021,.019,.003,"metal",l,N(0,0,A/4)),h.ball(.044*d,0,-.019-.003,.008,.007,.003,"metal",i?Yi:4927013,8);if(s&&Xi(h,0,0,-.021,.031,e.seam,i),r.role==="hunter"||r.role==="villager"){const d=a.frame(.151,.161,.048,N(-.13,.613,-.14));d.tube([y(0,0,0),y(.044,-.062,-.019),y(.064,-.122,-.022)],.012,"leather",e.hide,6);const f=d.frame(.065,-.18,-.02);f.loft([[-.083,.018,.028],[-.066,.056,.067],[-.031,.058,.072],[.014,.051,.064],[.032,.044,.057],[.043,.028,.041],[.059,.005,.011]],"leather",7294262,21,(p,u,m)=>(p.x+=.004*T(u*5),m===4?.6:1)),f.ring(0,.04,0,.047,.059,.007,"binding",10122833,13,4)}}),r.piece("strap",a=>{const n=a.frame(-.032,.023,-.247,N(.12,.05,-.123));for(const c of[-1,1]){const l=(h,d,f)=>{const p=(h-.5)*.043;f.set(c*(.023+.013*d+k(6*d+c)*.012)+p,.004-d*(c===1?.233:.321),-.015-.048*d+.018*k(d*4+c)+.007*T(9*h+d))};n.patch(e.trim,e.edge,7,13,l,.15,1.1);for(const h of[.04,.96])at(n,l,h,0,h,1,12,.00132,e.seam)}if(s){const c=n.frame(.082,-.016,.015,N(.19,-.021,-.46));c.tube([y(0,0,0),y(.008,-.027,-.013),y(.016,-.089,-.025),y(.016,-.138,-.035)],.0034,"binding",e.sash,6);const l=c.frame(.016,-.162,-.036);Xi(l,0,0,0,.038,e.seam,i),Cd(l,y(0,-.036,0),.114,i?3965302:9384488)}},a=>["hip",M(-.11,-.009,a.y)])}function _5(r,e){const t=e.fine,s=r.role==="guide",i=t?38:19,o=t?42:19,a=e.length>.75;r.piece("hip",n=>{const c=(l,h,d)=>{const f=U*l,p=.161+(a?.096:.061)*h-.006*k(A*h)+h*.006*k(12*f+2*h);d.set(p*k(f),.184-(a?e.length-.091:.423)*h,(.125+(a?.067:.036)*h)*T(f))};n.patch(e.shell,Z(e.body,.61),i,15,c,2.3,.88)},n=>[n.x<0?"thighL":"thighR",(a?.63:.77)*M(.12,-.221,n.y)*M(.015,.115,H(n.x))]);for(const n of r0){const c=dt(n);r.piece("robe"+n,l=>{const h=(p,u,m,g=0)=>{const v=u*((a?.112:.087)+.029*k(A*u)),b=M(.14,.937,u),x=V(-.128+.232*b,A+(n==="L"?.287:.042)-b*.397,p),w=.011*k(15*x-2*u+.91*k(4*x))+.0034*k(27*x-4*u)+.003*T(7*x+.75*u),z=.172+v+.014*k(A*u)+g+(.24+.76*M(0,.78,u))*w,S=.122*(1-k(A*p))+.024*T(7*p+c)+.019*k(21*p),j=c*z*k(x),q=.076-u*(e.length-.02)+u**3*S+.009*k(7*p+4*u),F=(z-.027-.024*b)*T(x)+.031*b;m.set(j-c*.122,q,F)};l.patch(e.shell,e.body,i,o,h,1.48,2.24,(p,u)=>(.95-.19*u+.061*k(47*p-3*u))*(.68+.32*M(0,.138,u)));const d=(p,u,m)=>h(p,.946+.054*u,m,.0067);l.patch(e.trim,e.edge,i,4,d,2.27,.173);for(const p of[.056,.969])at(l,d,0,p,1,p,i,.00167,e.seam);const f=(p,u,m)=>h(.934+.066*p,u,m,.0079);if(l.patch(e.trim,e.edge,5,o,f,.193,t?3.67:1.4,(p,u)=>1-.23*u),at(l,f,.024,0,.024,1,o,.00139,e.seam),t)for(const p of[.84,.872,.931])at(l,(m,g,v)=>h(m,p,v,.0012),0,0,1,0,i,94e-5,e.seam)},l=>l.y>-.143?["hip",M(-.143,.061,l.y)]:l.y<-.303?["robeEnd"+n,M(-.303,-.686,l.y)]:null)}r.piece("back",n=>{const c=(d,f,p)=>{const u=(d-.5)*2,m=(s?.185:.126)+f*.062,g=e.length-.015-.088*u*u+.018*T(17*d);p.set(u*m,-f*g+.013*k(8*d),.038+.156*f-.091*u*u+.036*k(A*f)+.017*f*k(32*d+f))},l=t?37:16;n.patch(e.shell,Z(e.body,.95),l,o,c,.93,a?1.97:1.21,(d,f)=>.97-.27*f+.058*k(28*d));for(const d of[.026,.976])at(n,c,d,0,d,1,o,.0022,e.seam);const h=(d,f,p)=>{c(d,.939+.061*f,p),p.z+=.003};if(n.patch(e.trim,e.edge,l,3,h,1.86,.246),t)for(const d of[.031,.042,.964,.976])at(n,c,d,0,d,1,o,.00135,e.seam,"metal")},n=>["backEnd",M(-.21,-.493,n.y)])}function X5(r,e,t){const s=dt(e),i=t.fine,o=r.role==="guide",a=r.court,n=i?44:21;Wl(r,e,t),r.piece("fore"+e,c=>{const l=u=>.044+.037*(1-u)+.017*k(A*u),h=(u,m,g)=>{const v=u*U,b=(o?.026:r.woman?.02:.004)*k(A*m)*M(.18,.495,m),x=l(m)*(.793+.207*M(.14,.51,m))+(.0051*k(5*v+2*m)+.0037*T(9*v+11*m)+.0044*T(23*m+3*v));g.set(x*k(v)+b*s*.38,.071-.337*m+.006*T(3*v+5*m),x*1.072*T(v)+b)},d=r.masked?.468:r.woman||o?1:.687,f=(u,m,g)=>h(u,m*d,g);c.patch(t.shell,t.body,n,i?27:14,f,.989,.683,(u,m)=>.77+.13*k(14*m+7*u)+.073*k(19*m+9*u));const p=(u,m,g)=>{f(u,.847+.153*m,g),g.x*=1.047,g.z*=1.05};c.patch(t.trim,t.edge,n,5,p,1.41,.197);for(const u of[.048,.93])at(c,p,0,u,1,u,n,.00161,t.seam);if(c.patch("linen",t.lining,n,3,(u,m,g)=>{p(u,.998,g),g.x*=1-.637*m,g.z*=1-.633*m,g.y+=.027*m},.44,.09,()=>.39),d<1){const u=r.masked?.059:.073,m=(g,v,b)=>{const x=g*U,w=.04+.019*v+.0023*k(31*v+5*x);b.set(w*k(x),-.272+(.276-u)*v,w*1.111*T(x))};c.patch("hide",Z(t.hide,3.9),n,15,m,1,.69);for(const g of[.04,.184,.751,.963])at(c,m,0,g,1,g,n,.0031,t.hide);for(let g=0;g<4;g++){const v=-.257+g*.044,b=.043+g*.005,x=c.frame(0,v,0,N(.105*T(3*g),1.1*g,.138*s*k(g*3)));x.loft([[-.016,b,b*1.096],[-.012,b+.006,b*1.096+.007],[.011,b+.008,b*1.09+.008],[.014,b,b*1.09]],"leather",Z(t.hide,1.24),n),g%3===0&&x.ring(0,-.011,0,b+.004,b*1.091+.007,.00183,"metal",t.seam,n,4)}if(r.masked){const g=(v,b,x)=>{const w=(v-.5)*2.09+A*.5*s,z=.053+.021*b+.006*Ws(v-.5,.089);x.set(k(w)*z,-.241+.112*b+.048*b*Ws(v-.5,.271),T(w)*z*1.113)};c.patch("metal",_i,15,7,g);for(const v of[.03,.947])at(c,g,0,v,1,v,16,.0029,ti,"metal");for(const v of[.067,.433,.57,.94])at(c,g,v,.01,v,.983,7,.00178,6444105,"metal")}}},c=>c.y>-.058?["upper"+e,M(-.061,.062,c.y)]:null),go(r,e==="R"?2:3),a&&r.masked&&go(r,e==="R"?4:5)}function K5(r){const e=Ld[r.role];Ul(r,e),r.piece("body",t=>{if(Gl(t,e),r.masked){e6(r,t,e);return}if(r.role!=="guide")for(const s of[-1,1]){const i=y(.065*s,.273,-.107),o=new Ft([i,y(.104*s,.227,-.116),y(.14*s,.171,-.082),y(.158*s,.157,-.031)]);t.tube(o.getPoints(14),.0018,"binding",e.seam,4)}}),Y5(r,e),_5(r,e),r.role==="guide"&&t6(r,e),(r.role==="elder"||r.role==="hunter")&&s6(r,e),r.role==="villager"&&o6(r,e);for(const t of r0)X5(r,t,e),r.masked&&J5(r,t,e)}function Z5(r,e){const t=Ld[r.role],s=dt(e),i=t.fine?37:17,o=r.role==="guide",a=r.masked,n=t.seam,c=a||o,l=a?2696749:o?8028798:r.woman?4208178:4603188,h=a?2366753:o?4209460:5062194;r.piece("thigh"+e,d=>{const f=(p,u,m)=>{const g=U*p,v=Ws(u-.18,.155),b=.066+.029*u+.008*k(A*u)+(.004+.002*v)*k(g*11+.41*k(11*u))+v*(.0064*T(51*u-4*g)+.004*k(g*3+u*76));m.set(k(g)*b,-.486+.557*u,T(g)*b*1.093-.02*v)};d.patch("linen",l,i,t.fine?28:17,f,.74,.82,(p,u)=>.86-.17*u+.135*k(23*p+4*u))},d=>d.y>-.074?["hip",M(-.072,.061,d.y)]:d.y<-.361?["shin"+e,.886*M(-.36,-.473,d.y)]:null),r.piece("shin"+e,d=>{d.loft([[-.346,.039,.049],[-.227,.051,.056],[-.156,.056,.06],[-.099,.064,.069],[-.083,.075,.081],[-.041,.071,.077],[.004,.073,.077],[.063,.066,.074]],"linen",l,i,(p,u,m)=>{const g=.0043*k(8*u+m)+.0021*k(15*u-m*.416);return p.x+=k(u)*g,p.z+=T(u)*g,.86+.1*k(A*m)});const f=(p,u,m)=>{const g=U*p,v=.053+.018*u+.0057*k(A*u)-.007*Ws(u-.19,.143),b=.0021*k(42*u+4*g)+.0039*k(32*u-g*3)*Ws(u-.256,.154);m.set((v+b)*k(g),-.442+.348*u+.027*u*u*T(g+A),.021*(1-u)+(v+b)*1.117*T(g))};d.patch("hide",Z(h,4.47),i,26,f,.994,1,(p,u)=>.71+.27*u+.056*T(35*p));for(const[p,u]of[.161,.715,.924].entries()){const m=(g,v,b)=>{f(g,u+.072*v,b);const x=g*U;b.x+=.0048*k(x),b.z+=.0055*T(x)};d.patch("leather",Z(t.hide,1.21),i,5,m,.6,.042);for(const g of[.02,.983])at(d,m,0,g,1,g,i,.00153,c&&p===2?n:h,c?"metal":"binding");if(c||p===0){const g=y();m(.5+.167*s,.5,g);const v=d.frame(g.x,g.y,g.z,.97*s);v.box(0,0,-.002,.023,.018,.006,"metal",n,N(0,0,A/4)),v.ball(0,0,-.005,.006,.006,.003,"metal",o?Yi:_i,6)}}if(c)for(const p of[-1,1]){const u=(g,v,b)=>{f(g,v,b),b.z-=.002,b.x+=.0026*p},m=.5-p*.108;at(d,u,m,.029,m,.99,24,.00154,n)}},d=>d.y>-.067?["thigh"+e,.93*M(-.067,.065,d.y)]:null)}function J5(r,e,t){const s=dt(e),i=r.court;r.piece("upper"+e,o=>{const a=i?4:2,n=i?32:16,c=e==="R"?.91:1.052;for(let l=a-1;l>=0;l--){const h=.043-l*.039,d=(p,u,m,g=0)=>{const v=(p-.5)*3.747,b=T(v*1.68),x=M(1.312,1.895,H(v)),z=.009+.006*Ws(v,.135)+g+.004*T(v*6.3)+.009*u-.00272*l,S=(l===0&&i?.018:.004)*(1-u)**2,j=(.094+z-S)*T(v)*c+.009;return m.set(j*s,h-.063*u+.014*b-.027*x-.015*Ws(p-.5,.151)*u**3,(.117+z-S*.27)*k(v)),m},f=i?4275780:4404534;o.patch("metal",Z(f,1.13-l*.117),n,9,d,.348,.068,(p,u)=>.723+.241*k(u*A)+.1*T(p*A*4)+.097*k(p*51));for(const[p,u]of[[.014,.0026],[.899,.00102],[.98,.0028]]){const m=Array.from({length:n+1},(g,v)=>d(v/n,p,y(),91e-5));o.tube(m,u,"metal",p>.914?t.seam:p<.1?3156266:8414026,4)}for(const p of[.106,.308,.5,.692,.894]){const u=d(p,.64,y(),.0032);o.ball(u.x,u.y,u.z,.0036,.0034,.0035,"metal",ti,6)}if(i)for(const p of[.286,.699]){const u=Array.from({length:9},(m,g)=>d(p-.008*T(g*1.47),g/8,y(),.005));o.tube(u,.0038,"binding",5251099,5)}}{const l=(f,p,u)=>{const m=(f-.5)*3.93,g=(i?.13:.119)*T(m)*p+.003,v=.105-.062*p*p-.033*p*H(k(m));u.set(g*s,v,.147*p*k(m))},h=i?36:18;o.patch("metal",4143416,h,i?11:6,l,.352,.086,(f,p)=>.72+.37*p);for(const f of[.913,.989])at(o,l,0,f,1,f,h,.00254,t.seam,"metal");for(let f=0;f<7;f+=i?1:2){const p=(f+1)/8;at(o,l,p,.09,p,.917,11,.00161,f%2?t.seam:6049351,"metal")}if(!i)return;const d=o.frame(s*.138,.028,0,N(0,-s*1.571,-.12*s));Xi(d,0,0,0,.0316,t.seam,!1)}},o=>["cap"+e,.51*M(-.113,.042,o.y)])}function e6(r,e,t){const s=t.fine,i=(o,a,n,c=0)=>{const l=(o-.5)*2.274;return n.set((.175+c)*k(l),.092+a*.185-.014*T(l*3),-(.158+c-.011*a)*T(l)-.012*Ws(l,.234)),n};e.patch("leather",3746598,25,8,i,.37,.17);for(let o=0;o<(s?5:4);o++){const a=s?12:8;for(let n=0;n<a;n++){const c=(h,d,f)=>{const p=(n+h*.941+.018)/a,u=1-.168*Ws(d,.16),m=(n+.49+u*(h-.5)*.964)/a,g=.027*T(2*A*p)+.03*(n%2),v=(o+d*(1.19+.039*T(n)))/(s?5.1:4.1)+g;return i(m,v,f,.002+.0071*(1-d)+.0034*k(A*h)+.002*o)};e.patch("metal",Z(_i,.78+.157*T(n*9.107+o*3)),5,4,c,.031,.042,(h,d)=>.64+.228*k(A*h)+.216*T(d*2.73)),at(e,c,0,.053,1,.053,5,.00117,7494213,"metal");const l=c(.512,.381,y());e.ball(l.x,l.y,l.z,.0026,.0026,.0023,"metal",ti,5)}}for(const o of[-1,1]){const a=new Ft([y(.135*o,.137,-.101),y(.147*o,.27,-.095),y(.145*o,.341,-.062),y(.149*o,.376,-.007),y(.137*o,.364,.055),y(.148*o,.291,.094),y(.124*o,.183,.112),y(.088*o,.071,.124)]),n=(l,h,d)=>{d.copy(a.getPoint(h));const f=(l-.5)*.047;d.x+=o*f,d.y+=.0074*k(A*l),d.z+=.0168*(l-.5)*T(h*A)};e.patch("hide",10982262,6,33,n,.731,1.16,(l,h)=>.64+.299*k(h*4.11));for(const l of[.03,.962])at(e,n,l,0,l,1,33,.00243,ti);const c=e.frame(.151*o,.284,-.097,N(.173,-.548*o));c.box(0,0,0,.052,.032,.012,"metal",t.seam),c.box(0,0,-.006,.04,.024,.011,"leather",t.hide),c.ball(0,0,-.013,.005,.005,.003,"metal",ti,7)}if(s){const o=(a,n,c)=>{const l=a*U,h=.111+.057*n+.008*T(n*27+2*l)+.004*T(l*7-n*9);c.set(h*k(l),.412-.131*n+.033*T(l-.492)*n+.014*k(3*l+n*4),(.047+h)*T(l))};e.patch("blackSilk",8549239,58,21,o,1.66,.377,(a,n)=>.742+.179*k(23*n+6*a)),at(e,o,0,.976,1,.976,63,.0027,5519155),Xi(e,-.091,.243,-.173,.036,t.seam,!1)}}function t6(r,e){for(const t of r0){const s=dt(t);r.piece("body",i=>{const o=new Ft([y(.053,.11,.138),y(.071,.236,.131),y(.055,.334,.104),y(.071,.398,.058),y(.084,.406,0),y(.089,.378,-.064),y(.09,.334,-.102),y(.093,.257,-.148),y(.105,.172,-.129),y(.115,.082,-.118),y(.126,.013,-.101)]),a=new Ft([y(.155,.069,.091),y(.173,.161,.088),y(.211,.251,.123),y(.236,.353,.098),y(.239,.389,.003),y(.237,.353,-.096),y(.221,.281,-.137),y(.16,.201,-.118),y(.161,.133,-.069),y(.167,.082,-.061),y(.163,.021,-.054)]),n=(d,f,p,u=0)=>{const m=.007*k(A*d*3.4+f*1.56)+.009*k(A*d)+u;return p.copy(o.getPoint(f)).lerp(a.getPoint(f),d),p.x*=s,p.y+=m*k(A*f)+.009*k(A*d),p.z+=m*T(A*f),p.z+=.005*T(29*d+4*f)*M(0,.34,d),p.multiplyScalar(1-.136*M(.881,.99,f)),p},c=(d,f,p)=>n(.16+.67*d,f,p);i.patch("ivory",15596026,15,46,c,.471,2.47,(d,f)=>.938+.077*k(d*A)+.083*T(f*19));for(const d of[-1,1]){const f=(p,u,m)=>n(d>0?.83+.17*p:.16*p,u,m);i.patch("mist",11913694,6,46,f,.148,2.18);for(const p of[.046,.939])at(i,f,p,0,p,1,46,.00161,e.seam,"metal")}const l=n(.457,.656,y(),.0071),h=i.frame(l.x,l.y,l.z,N(.242,-.391*s,.179*s));Xi(h,0,0,0,.024,e.seam,!0);for(let d=0;d<2;d++){const f=Array.from({length:19},(p,u)=>{const m=u/18,g=l.clone().lerp(y(0,.198-d*.015,-.156),m);return g.y-=.033*k(A*m),g.z-=(.0101+d*.003)*k(A*m),g});if(i.tube(f,.00149,"metal",e.seam,4),!d)for(let p=1;p<7;p++){const u=f[p*2];i.ball(u.x,u.y,u.z,.0029,.0031,.0028,"metal",p%2===0?O2:Yi,6)}}},i=>i.y<.106?["hip",M(.106,.039,i.y)]:["cap"+t,.781*M(.129,.226,H(i.x))*M(.151,.288,i.y)])}r.piece("body",t=>{const s=t.frame(0,.191,-.158,N(.152,0,0));Xi(s,0,0,0,.0241,e.seam,!0),s.rod(y(0,-.023,0),y(0,-.041,0),.0027,.0021,"metal",O2,6),s.ball(0,-.051,0,.0079,.013,.007,"metal",Yi,11)})}function s6(r,e){const t=r.role==="hunter",s=oe(t?184:1496),i=t?4139553:9466445,o=t?5455150:7957856;r.piece("body",a=>{const n=(f,p)=>M(.237,.861,H(f))*k(p*A),c=(f,p,u,m=0)=>{const g=U*f-A+.114,v=k(g),b=T(g),x=b*.5+.5,w=.0031*k(7*g+p*27)+.0041*T(13*g-7*p)+.0084*T(31*p+g)+.0033*k(41*p+3*g),z=M(.031,.972,p),S=v*(t?.68:.16),j=.094+w+.009*k(3*g)+.003*x,q=.293-.036*S+.013*k(4*g)+.008*k(g*14),F=.208+.013*x+.041*b*b-.081*S+.017*k(4*g-.78),P=.174+.006*x+.008*k(3*g+1.86),L=w*.693+m+.017*k(p*A)+.008*n(v,p),D=(t?.007:.003)*k(33*g+p*2.1),R=k(A*p*.5);return u.set((V(j,q,R)+L)*v,.416+.021*b+.009*k(4*g)-z*(.427+.024*b-F+D)+w*.633-.019*S+.021*n(v,p),(V(.118,P,R)+L)*b),u};a.patch("linen",o,64,21,c,1.81,.44,(f,p)=>.84+.13*T(27*p)+.15*k(18*f-7*p));const l=(f,p,u)=>c(f,.824+.176*p,u,.00271);a.patch(t?"leather":"ivory",t?5584672:9273446,64,5,l,2.3,.29);for(const f of[.019,.249,.899,.993])at(a,l,0,f,1,f,64,.0021,i);for(let f=0;f<(t?774:67);f++){const p=t?s():f/67,u=t?.468+.52*s():.967,m=c(p,u,y(),.0026),g=y(m.x,0,m.z).normalize(),v=t?.022+.035*s():.019+.013*s(),b=m.clone().addScaledVector(g,.006+s()*.014);b.x+=s()*.014-.007,b.y-=v;const x=m.clone().lerp(b,.58).addScaledVector(g,.006);a.tube([m,x,b],t?[.0038,.0023,9e-5]:[.0023,.0037,.0013],t?"hair":"binding",Z(t?s()<.19?9008210:5256745:9596752,.59+.76*s()),3)}const h=c(.011,.604,y(),.0084),d=a.frame(h.x,h.y,h.z,-.19);if(d.ball(0,0,0,.024,.024,.007,"metal",e.seam,12),d.ball(0,0,-.004,.015,.015,.009,"metal",t?5653040:6455669,10),!t){Cd(d,y(0,-.012,-.011),.094,7947060,8);for(let f=0;f<17;f++){const p=.164+f*.0043;a.rod(c(p,.795,y(),.004),c(p+.002,.847,y(),.004),.00112,.00129,"binding",13021319,4)}}},a=>[a.x<0?"capL":"capR",.73*M(.111,.29,H(a.x))])}function o6(r,e){r.piece("body",t=>{const s=t.frame(0,.202,.201,N(.137,0,.061)),i=oe(1967);s.loft([[-.183,.103,.064],[-.164,.157,.079],[-.097,.173,.093],[.078,.162,.094],[.164,.112,.081],[.17,.002,.003]],"linen",7824453,23,(o,a,n)=>(o.z+=k(11*a+n)*.012,.66+i()*.39));for(const o of[-1,1]){const a=new Ft([y(o*.111,.015,.276),y(o*.111,.224,.298),y(o*.112,.358,.223),y(o*.136,.326,.132),y(o*.137,.37,.069),y(o*.135,.385,-.028),y(o*.122,.329,-.096),y(o*.113,.235,-.121),y(o*.135,.132,-.086),y(o*.164,.073,-.026),y(o*.168,.066,.065),y(o*.117,.04,.189),y(o*.111,.015,.276)]),n=(c,l,h)=>{h.copy(a.getPoint(l)),h.x+=o*(c-.5)*.034,h.z+=.005*(c-.5)*T(l*U)};t.patch("hide",12625285,4,39,n,.38,1.2);for(const c of[.038,.967])at(t,n,c,0,c,1,39,.0026,e.hide)}for(const o of[-.119,-.091,.039,.069])s.frame(0,o,0,N(.061,0,o*.48)).ring(0,0,0,.177,.103,.007,"binding",9991504,21,5)})}const an=16,nn=7,b0=an+1,ai=b0*(nn+1),Ri=.089,Hl=-.333,Dd=1.713,i6=y(),On=y(),Nn=y(),fa=y(),a6=new Tt,n6=y(),L1=y(),N2=y(),g0=y(),as=y(),$o=new Ae,Rd=r=>"fold"+r,Vd=r=>r<ai?-1:1;function Ed(r){const e=E((.151-r)/.411);return[.154+.069*e,.129+.045*e]}function Bd(r){const e=Vd(r),t=r%ai,s=t%b0/an,i=Math.floor(t/b0)/nn,o=V(Ri,Hl,i),a=(2*s-1)*Dd,[n,c]=Ed(o);return y(e*n*k(a),o,e*c*T(a))}function r6(r,e,t){const s=t<0?0:ai,i=r.ids.size;for(let a=s;a<s+ai;a++){const n=Bd(a);r.joint(Rd(a),"hip",n.x,n.y,n.z)}const o=r.joints.get("hip").pos.y;for(let a=e;a<r.geo.start;a++){const[n,c,l]=i6.fromArray(r.geo.p,a*3).toArray(),[h,d]=Ed(c-o),f=Oe(t*n/h,t*(l-.004)/d),p=E(.5+.5*f/Dd)*an,u=E((Ri-c+o)/(Ri-Hl))*nn,m=ee(an-1,Math.floor(p)),g=ee(nn-1,Math.floor(u)),v=i+g*b0+m,b=a*4,x=p-m,w=u-g;r.indices[b]=v,r.indices[b+1]=v+1,r.indices[b+2]=v+b0,r.indices[b+3]=v+b0+1,r.weights[b]=(1-x)*(1-w),r.weights[b+1]=x*(1-w),r.weights[b+2]=(1-x)*w,r.weights[b+3]=x*w}}class Q2{hip=y();axis=y();bend=0;flex=0;length=0;update(e,t){const s=e["thigh"+t];this.hip.copy(s.position);const i=this.axis.copy(e["shin"+t].position).applyQuaternion(s.quaternion);this.length=i.length(),i.normalize(),this.bend=E(Oe(-i.z,-i.y),-1.68,1.927),this.flex=Oe(i.x,ae(i.y,i.z))}drape(e,t,s,i){const o=this.bend*s<0?V(.934,.978,t):V(.164,.331,t),a=.5*this.bend*o,n=.5*this.flex*(.81+t*.113);return $o.set(k(a)*T(n),-k(a)*k(n),k(n)*T(a),T(n)*T(a)),i.copy(e).sub(this.hip).applyQuaternion($o).add(this.hip)}collide(e,t,s){const i=E(g0.copy(e).sub(this.hip).dot(this.axis),0,this.length);g0.addScaledVector(this.axis,-i);const o=g0.lengthSq(),a=.097+.016*M(.011,.109,i)+.003*M(.24,.41,i);if(o>.18*.18)return;const n=n6.copy(t).sub(this.hip);n.addScaledVector(this.axis,-E(n.dot(this.axis),0,this.length));const c=n.lengthSq();if(c<.177*.177&&c>1e-5){n.normalize();const h=n.dot(g0),d=V(.887,.31,M(.131,.177,tt(c)))*a;if(h<d){const f=(d-h)*s;e.addScaledVector(n,f),g0.addScaledVector(n,f)}}const l=g0.lengthSq();l>=a*a||l<1e-7||e.addScaledVector(g0,(a/tt(l)-1)*s)}}function $2(r,e,t){const s=e%b0,i=Math.floor(e%ai/b0);return On.subVectors(r[s===an?e:e+1].p,r[s===0?e:e-1].p).normalize(),Nn.subVectors(r[i===0?e:e-b0].p,r[i===nn?e:e+b0].p),fa.crossVectors(On,Nn),fa.lengthSq()<1e-10?t.identity():(fa.normalize(),Nn.crossVectors(fa,On),t.setFromRotationMatrix(a6.makeBasis(On,Nn,fa)),t)}const c6=[[-27,-10,-19,0,0,0,0,0,0],[-27,-12,21,0,0,0,0,0,0],[-44,-177,-2,-26,88,2,-77,-8,-3],[-32,-174,-21,-36,89,-4,-82,-18,-5],[-59,-161,22,-15,74,4,-55,0,-2],[-52,-107,-57,-28,27,42,-13,-17,5],[-47,-173,-1,-17,84,2,-72,2,-2],[-14,-123,22,-14,6,-1,-2,-3,0],[-30,-116,40,-4,4,-2,0,-3,0],[-35,-78,-39,-14,-4,18,0,0,0]];class l6{tie=new P5;previousLift=[0,0];clearance(e,t,s){const{body:i}=e.b,o=e.b[`upper${t}`],a=e.b[`fore${t}`],n=e.b[`hand${t}`],c=s>0?e.mat.uniforms.uGrasp.value.x:e.mat.uniforms.uGrasp.value.y,l=c*(1-c),h=L1.copy(n.position).applyQuaternion(a.quaternion).add(a.position).applyQuaternion(o.quaternion).add(o.position).applyQuaternion(i.quaternion).add(i.position);if(h.y>.29||h.z<-.56||h.z>.48)return 0;$o.copy(i.quaternion).multiply(o.quaternion).multiply(a.quaternion).multiply(n.quaternion);const d=s>0?this.r.axis.x:-this.l.axis.x;let p=.203*M(.17,.51,d)*M(.303,.028,h.y)*M(.558,.341,H(h.z))*M(.512,.328,s*h.x);for(const[u,m,g,v,b,x,w,z,S]of c6){as.set((u+v*c+w*l)*s,m+b*c+z*l,g+x*c+S*l).multiplyScalar(.001).applyQuaternion($o).add(h);const j=s*as.x;if(j<.048||as.y>.186)continue;const q=E(.478-as.y,.314,.742);for(const{p:F}of this.nodes){const P=s*F.x-j+.018;if(P<=p*q)continue;const L=as.z-F.z,D=as.y-F.y,R=L*L+D*D;if(R>=.015625)continue;const B=P-12.6*R;B<=0||(p=W(p,B/q*M(.015625,.004,R)))}}return ee(.348,p*1.059)}clearHands(e,t){if(e.mood!=="idle"||e.guard||e.walk<.04||t<=0){this.previousLift.fill(0);return}const s=e.b.body;for(let i=0;i<2;i++){const o=i===0?"L":"R",a=i===0?-1:1;if(a>0&&e.carry.progress>0&&e.carry.progress<1){this.previousLift[i]=0;continue}const n=this.clearance(e,o,a),c=this.previousLift[i]=W(n,this.previousLift[i]*Math.exp(-t*15));c<1e-4||(as.set(0,0,1).applyQuaternion($o.copy(s.quaternion).invert()),$o.setFromAxisAngle(as,a*c),e.b[`upper${o}`].quaternion.premultiply($o))}}nodes=[];edges=[];l=new Q2;r=new Q2;last=-1;constructor(){for(let e=0;e<2*ai;e++){const t=Bd(e),s=e%b0,i=Math.floor(e%ai/b0),o={p:t,v:y(),rest:t.clone(),goal:t.clone(),inv:new Ae,edge:M(.128,.209,H(t.x)),weight:M(Ri,-.106,t.y),blend:M(-.201,.201,t.x)};this.nodes.push(o);const a=(n,c)=>{const l=this.nodes[n];this.edges.push({a:o,b:l,len:o.p.distanceTo(l.p),stiffness:c})};s&&a(e-1,.338),i&&a(e-b0,.369),s>1&&a(e-2,.143),i>1&&a(e-2*b0,.169)}for(let e=0;e<this.nodes.length;e++)$2(this.nodes,e,this.nodes[e].inv).invert()}solve(e,t,s=0){this.tie.solve(e,t,s);const{b:i,animTime:o}=e,a=this.nodes,n=t<=0||this.last<0||Math.abs(o-this.last)>.162;this.last=o,this.l.update(i,"L"),this.r.update(i,"R");const c=E(e.walk+.58*e.air+s),l=M(1,6.7,e.speed),h=E(e.turnSpeed,-4,4),d=(.014+.061*l)*c+.097*s,f=k(o*3.71)+.44*T(o*5.13),p=ee(.054,W(0,t)),u=n?1:W(1,Math.ceil(p*90)),m=p/u;for(let g=0;g<a.length;g++){const v=a[g],b=v.rest,x=v.goal,w=Vd(g),z=v.weight,S=E((Ri-b.y)/(Ri-Hl));this.l.drape(b,v.edge,w,L1),this.r.drape(b,v.edge,w,N2),x.lerpVectors(L1,N2,v.blend).lerp(b,1-z);const j=S*S,q=k(5*o+17*b.x-4*S+w*.63)+.54*k(7.16*o+56*b.x-1.35*S);x.z+=j*((w<0?.27:1)*d+.0052*f+(.0026+.009*c)*q),x.x+=j*((.0062+.0049*c)*f+h*(w<0?.008:-.016)),x.y+=j*(.0026*q+W(0,w*d*.48)),n&&(v.p.copy(x),v.v.setScalar(0))}for(let g=0;g<u;g++){if(!n)for(const{p:v,v:b,weight:x,goal:w}of a){const z=43-21*x;b.addScaledVector(g0.subVectors(w,v),m*z*z).multiplyScalar(1/(1+1.04*m*z)),v.addScaledVector(b,m)}for(let v=0;v<3;v++){for(const{a:b,b:x,len:w,stiffness:z}of this.edges){const S=g0.subVectors(x.p,b.p).length();if(S<1e-6)continue;const j=E(S,w*.836,w*1.145);if(j===S)continue;const q=.5*(S-j)*V(z,.899,M(1.12,1.89,S/w))/S;b.p.addScaledVector(g0,q*b.weight),x.p.addScaledVector(g0,-q*x.weight)}for(const{p:b,v:x,weight:w,goal:z,rest:S}of a){if(w<.01)continue;const j=.014+.066*M(.06,-.29,S.y);g0.subVectors(b,z),g0.lengthSq()>j*j&&b.copy(z).add(g0.setLength(j)),as.copy(b),this.l.collide(b,z,w),this.r.collide(b,z,w),!n&&as.distanceToSquared(b)>1e-6&&x.multiplyScalar(.73)}}}for(let g=0;g<a.length;g++){const v=a[g],b=i[Rd(g)];b.position.copy(v.p),$2(a,g,b.quaternion).multiply(v.inv)}}}const h6=5987430,Ud=8878186,I2=5063225,Qn=8155744,Y2=15921129,Vi=(r,e)=>Math.exp(-(r*r)/(e*e));function uo(r,e){const t=E(e)*(r.length-1),s=Math.min(r.length-2,Math.floor(t)),i=t-s,o=r[Math.max(0,s-1)],a=r[s],n=r[s+1],c=r[Math.min(r.length-1,s+2)];return a+.5*i*(n-o+i*(2*o-5*a+4*n-c+i*(3*(a-n)+c-o)))}function d6(r){const e=new Ft([y(-.036,.014,.119),y(-.022,.05,.135),y(-.013,.079,.144),y(.011,.124,.139),y(.041,.174,.131),y(.074,.22,.123),y(.104,.258,.12),y(.126,.297,.108),y(.141,.334,.079),y(.15,.361,.042),y(.15,.369,.009),y(.146,.364,-.031),y(.14,.35,-.065),y(.126,.334,-.095),y(.091,.311,-.131),y(.057,.272,-.154),y(.011,.216,-.153),y(-.056,.133,-.128),y(-.121,.074,-.105),y(-.151,.031,-.074),y(-.164,-.008,-.009)]),t=e.getLength(),s=(o,a,n,c=0)=>{const l=e.getPointAt(a),h=e.getTangentAt(a),d=y(.6*E(l.x/.17,-1,1),M(.214,.353,l.y)*M(.139,.036,H(l.z)),E(l.z/.068,-1,1)),f=y().crossVectors(h,d).normalize(),p=y().crossVectors(f,h).normalize(),u=c+.003*k(o*A)+67e-5*k(a*A*15+o*2);return n.copy(l).addScaledVector(f,.035*(o-.5)).addScaledVector(p,u)},i=Math.ceil(t/.007);r.patch("hide",Z(16777215,1.26),8,i,s,.17,.97,(o,a)=>.81+.153*k(A*o)+.074*T(a*31));for(const o of[.03,.97]){r.tube(Array.from({length:i+1},(c,l)=>s(o,l/i,y())),.0018,"binding",6309428,5);const a=Math.round(t/.008),n=o<.5?.112:.888;for(let c=0;c<a;c++)r.rod(s(n,(c+.03)/a,y(),.001),s(n,(c+.64)/a,y(),.001),71e-5,57e-5,"binding",9926487,3)}}function f6(r){Ul(r),r.piece("body",e=>{Gl(e),d6(e);for(const[s,i,o,a]of[[.103,.258,.121,.32],[-.012,.075,.143,-.046]]){const n=e.frame(s,i,o,N(-.094,a,-.49));for(const c of[-1,1])n.rod(y(.021*c,-.016,.006),y(.021*c,.017,.006),.0025,.00265,"metal",Qn,7),n.rod(y(-.021,.014*c,.006),y(.021,.014*c,.006),.0021,.0021,"metal",Qn,7),n.ball(0,.025*c,.0036,.0036,.0036,.0017,"metal",9925197,8);n.box(0,.002,.007,.043,.011,.005,"leather",5389359),n.ball(0,.002,.01,.0034,.0034,.0019,"metal",8810578,7)}const t=e.frame(.074,.292,-.15,N(.31,-.01,-.73));for(const s of[-1,1])t.box(s*.019,0,0,.004,.043,.005,"metal",Qn),t.box(0,s*.021,0,.039,.004,.005,"metal",Qn),t.ball(0,.037*s,0,.0029,.003,.003,"metal",9335636,7);t.rod(y(0,.02,-.003),y(.002,-.014,-.003),.0018,.0015,"metal",6441785,5)},e=>e.y<.116?["hip",.71*M(.108,-.01,e.y)]:e.y>.257&&e.x>.082?["capR",M(.082,.143,e.x)*M(.257,.355,e.y)]:null)}function p6(r){r.piece("body",e=>{const t=oe(207);e.loft([[-.049,.162,.115],[-.038,.165,.127],[.036,.163,.127],[.048,.158,.116]],"linen",2630689,42);for(let o=0;o<6;o++){const a=o*1.53,n=(l,h,d)=>{const f=U*l,p=-.038+.015*o+.012*k(f+a)+.007*k(f*3+a)+.036*(h-.5),u=.0042*k(A*h)+.0024*k(f*3+h*8+a)+.0011*T(f*23+6*h+a);d.set((.172+.0012*o+u)*k(f),p,(.141+.0011*o+u)*T(f))};e.patch("trouser",Z(13684686,.89+.21*t()),49,6,n,.92,.34,(l,h)=>.57+.46*k(h*A));const c=Array.from({length:51},(l,h)=>{const d=y();return n(h/50,.05,d),d});e.tube(c,.0016,"binding",Z(I2,.62+t()*.46),4)}const s=e.frame(.058,.002,-.148,N(-.097,-.114,.062)),i=oe(16511);for(const o of[-1,1]){const a=new Ft(o>0?[y(.094,.017,.079),y(.041,.011,.021),y(.003,.024,-.003),y(-.024,.013,-.009),y(-.018,-.008,-.026),y(.005,-.012,-.025),y(.019,-.004,-.003),y(.014,-.026,.026)]:[y(-.079,-.014,.043),y(-.039,-.007,.009),y(-.015,.003,.009),y(.011,.008,-.004),y(.023,.017,-.017),y(.007,.017,-.031),y(-.005,.002,-.033),y(-.009,-.02,-.011),y(-.015,-.037,.031)]),n=(c,l,h,d=0)=>{const f=a.getPoint(l),p=a.getTangent(l),u=y(.23*T(l*6),o*.37*T(7*l),-1).normalize(),m=y().crossVectors(p,u).normalize();u.crossVectors(m,p).normalize();const g=.035*(1-.32*k(A*l))+.0041*k(13*l),v=.006*k(A*c)+.00176*k(17*c+1.82*l)+83e-5*k(43*c-8*l),b=o*(.44*k(l*6)+.171*k(l*11));return m.applyAxisAngle(p,b),u.applyAxisAngle(p,b),h.copy(f).addScaledVector(m,(c-.5)*g).addScaledVector(u,v+d)};s.patch("wrap",o>0?12170675:11184293,13,31,n,.103,.637,(c,l)=>.64+.264*k(l*A)+.082*k(c*28+l*2.1));for(const c of[.019,.97]){s.tube(Array.from({length:32},(l,h)=>n(c,h/31,y(),1e-4)),.00121,"binding",4471861,4);for(let l=0;l<13;l++){const h=i()*.8+.07,d=n(c,h,y());s.rod(d,d.clone().add(y(.002*o,-.007*i(),-.002)),4e-4,1e-4,"binding",5851200,3)}}}},e=>["hip",.82*M(.057,-.065,e.y)]),r.piece("strap",e=>{const t=oe(484);for(const s of[-1,1]){const i=(o,a,n)=>{const c=s>0?.187:.221;n.set((o-.5)*(.044+.002*k(37*a))+s*a*.023+.005*k(6*a+5*o),-a*c+.007*k(7*o)*a**6,-.018-.006*a+.009*k(12*o+a*3.2)+.003*s+.0019*a*k(28*a+6*o))};e.patch("wrap",10196625,12,21,i,.167,.838,(o,a)=>.83+.171*k(14*o+a)-.193*a);for(const o of[.026,.969])e.tube(Array.from({length:22},(a,n)=>{const c=y();return i(o,n/21,c),c}),.0013,"binding",5327165,3);for(let o=0;o<27;o++){const a=y();i(t(),1,a),e.rod(a,a.clone().add(y(.003,-.019*t(),.006*t())),.001,17e-5,"binding",Z(I2,.72+t()),4)}}})}function u6(r){const e=oe(7522);for(const t of[-1,1]){const s=r.geo.start;r.piece("hip",i=>{const o=(n,c,l)=>{const h=(n-.5)*A*(.755+.292*(2*n-1)**4),d=H(k(h)),f=1-c,p=.0051*k(32*n+1.63*c)+.0028*T(67*n-2.3*c)+.0031*T(52*n*c*.49),u=f**8*(.0013*T(99*n)+9e-4*k(127*n)+.0017*T(27*n)),m=.151-f*(t<0?.412-.036*n:.425-.014*d)+u,g=.153+f*.068,v=.129+f*.046;l.set(t*k(h)*(g+p*f),m,t*(v*Math.sign(T(h))*H(T(h))**.76+p*.61)+f*.007)};i.patch(t<0?"hemFront":"hemBack",Y2,55,27,o,1,1,(n,c)=>.82+.14*k(n*20+c*3)+.133*(1-c));const a=(n,c)=>{const l=y();return o(n,c,l),l.z+=.0019*t,l};i.tube(Array.from({length:68},(n,c)=>a(c/67,.01)),.0021,"binding",5591114,4);for(let n=0;n<147;n++){const c=e(),l=a(c,0);i.rod(l,l.clone().add(y(.004*e(),-.001-e()*.008,.003*t)),8e-4,13e-5,"binding",Z(h6,.58+e()*.96),3)}for(const n of[.012,.988]){const c=Array.from({length:24},(l,h)=>a(n,h/23));i.tube(c,.002,"binding",4539201,4)}if(t===-1){i.patch("hemBack",Z(Y2,.76),15,24,(c,l,h)=>{o(c*.304,l,h),h.y-=.069*(1-l),h.x-=.0036,h.z+=.0067},.56,.79);for(const c of[.238,.251]){const l=Array.from({length:36},(h,d)=>{const f=a(c,d/35);return f.z-=9e-4,f});i.tube(l,.0015,"binding",c<.25?4736586:5722711,4)}const n=(c,l,h=0)=>{const d=a(.67+.189*c+.008*l,.092+.214*l+.008*c);return d.z-=h+.0017,d.x-=h*.51,d};i.patch("hemBack",14144465,12,9,(c,l,h)=>{h.copy(n(c,l))},.46,.38);for(const c of[0,1])for(const l of[!0,!1])for(let h=0;h<8;h++){const d=(h+.14)/8,f=(h+.62)/8,p=c?.969:.035,u=c?1.02:-.009,m=l?n(d,p,.0015):n(p,d,.0015),g=l?n(f,u,3e-4):n(u,f,3e-4);i.rod(m,g,.00106,78e-5,"binding",Z(Ud,.82+.75*e()),3)}}}),r6(r,s,t)}}function m6(r,e){const t=dt(e),s=oe(t>0?782:971);Wl(r,e),r.piece("fore"+e,i=>{const o=(n,c,l)=>{const h=U*n+t*A*.5,d=.0019*k(31*c+1.78*k(h+3*c))+.0015*T(59*c+T(h)),f=.0336+.01067*c-.0014*k(c*A)+d*.66;l.set(f*k(h),-.265+.14*c+.0024*T(h*2+c),f*1.12*T(h))};i.patch("wrap",8744287,31,23,o,1,1,(n,c)=>1-.36*Vi(c,.024));for(let n=0;n<6;n++){const c=(h,d,f)=>{const p=U*h+A/2*t,u=E((n+.17+.461*k(p+n*2)+d*.882)/6,0,1);o(h,u,f);const m=.00191+28e-5*n+.00118*k(A*d)+.001*T(11*p+n);f.x+=k(p)*m,f.z+=T(p)*m};i.patch("hide",Z(14997964,.885+.233*s()),28,4,c,1,.39,(h,d)=>.72+.27*k(A*d));const l=Array.from({length:29},(h,d)=>{const f=y();return c(d/28,.081,f),f});i.tube(l,.00121,"binding",5259570,4)}for(const n of[0,1]){const c=(l,h,d)=>{o(l,n,d);const f=1+.073*k(h*A)-.477*M(.4,1,h);d.x*=f,d.z*=f,d.y+=(n?1:-1)*(.0017*h+.0033*k(A*h))};i.patch("hide",11904669,33,6,c,1,.12,(l,h)=>.43+.166*k(A*h),n===0)}const a=(n,c,l)=>{const h=.768+.16*n+.059*k(c*A),d=.327+.163*c-.025*n;o(d,h,l);const f=U*d+t*A*.5,p=.0039+.0013*k(A*n)+.0024*k(A*c);l.x+=p*k(f),l.z+=p*T(f)};i.patch("hide",14735824,7,11,a,.163,.406,(n,c)=>.64+.26*k(n*A));for(const n of[.019,.991]){const c=Array.from({length:12},(l,h)=>{const d=y();return a(n,h/11,d),d});i.tube(c,.00124,"binding",5784372,4)}},i=>{if(i.y<-.219){const o=M(.034,.019,ae(i.x,i.z));return["hand"+e,M(-.221,-.276,i.y)*(.407+.201*o)]}return i.y>-.048?["upper"+e,M(-.045,.063,i.y)]:null}),go(r,e==="R"?2:3),go(r,e==="R"?4:5)}function g6(r,e){const t=dt(e),s=oe(t>0?181:295);r.piece("thigh"+e,i=>{i.patch("trouser",15196638,41,44,(o,a,n)=>{const c=U*o+A/2*t,l=.88+.086*M(.016,.28,a)-.053*M(.55,.92,a),h=uo([.069,.087,.096,.092,.089,.095,.091,.089,.087,.082,.074,.051],a),d=M(.72,.17,a),f=.002*k(c*8-4*a)+.003*k(c*6+a*1.27)+.0039*d*k(58*a+3.3*c+k(c*3))+d*.0023*k(79*a-2*c-a*7),p=-.581+a*.671+.0045*d*T(c*3+4*a);n.set((h+f)*k(c)*l,p,(h*1.068+f)*T(c)-.018*Vi(p+.43,.13))},1,1,(o,a)=>.95+.032*k(a*64+3*o)-.24*M(.4,.74,a))},i=>i.y>-.058?["hip",M(-.058,.079,i.y)]:i.y<-.317?["shin"+e,M(-.33,-.518,i.y)]:null),r.piece("shin"+e,i=>{const o=(a,n,c)=>{const l=U*a,h=.043+.021*M(0,1,n)+.0031*k(n*50+1.6*T(l)+1.05*k(l+4*n))+.001*k(l*7+n);c.set(h*k(l),-.448+.316*n+.007*T(l*2+4.7*n),(h+.002)*T(l)+.008*(1-n))};i.patch("wrap",16775154,36,36,o,1,1,(a,n)=>.89+.096*k(24*n+a*4)-.13*Vi(n,.13)-.14*Vi(n-1,.038));for(let a=0;a<6;a++){const n=a%2===0,c=.078+a*.162,l=(h,d,f)=>{const p=E(c+.089*(d-.5)+.052*k(U*h+(n?.36:3.1)+t*.3));o(h,p,f);const u=U*h,m=.002+.001*k(d*A);f.x+=k(u)*m,f.z+=T(u)*m};i.patch("wrap",Z(16774899,.93+.28*s()),34,4,l,.81,.14,(h,d)=>.76+.23*k(A*d)),i.tube(Array.from({length:33},(h,d)=>{const f=y();return l(d/32,.015,f),f}),.0012,"binding",Ud,3)}for(const a of[.01,.99]){const n=Array.from({length:41},(c,l)=>{const h=y();return o(l/40,a,h),h});i.tube(n,.003,"binding",a>.5?7431507:5523258,5)}},i=>i.y<-.33?["foot"+e,.248*M(-.331,-.449,i.y)]:null),v6(r,e)}function Gd(r){const e=(c,l)=>Math.sign(c)*Math.pow(H(c),l),t=(c,l=0,h=0)=>{const d=U*c,f=T(d),p=e(k(d),.767),u=-.059+(.1335+h)*e(f,.82),m=Vi(u+.015,.061),g=r*(.0042*m-.0037*Vi(u+.148,.048)),v=.055+.0041*M(.016,-.133,u)-.007*m+h,b=.0118*M(-.144,-.196,u)+.0029*M(.05,.081,u),x=.0037*m*(1-p*r);return y(g+p*v,-.103+b+x+l,u)},s=[.931,.957,.941,.927,.924,.953,.973,1],i=[.979,.993,.98,.931,.824,.672,.538,.459],o=[-.059,-.059,-.059,-.055,-.046,-.031,-.021,-.012],a=[.015,.018,.032,.045,.053,.067,.079,.106];return{vamp:(c,l,h,d=0)=>{const f=c*U,p=M(.04,-.88,T(f)),u=t(c),m=E(l),g=uo(i,m),v=uo(a,m),b=(.0022*k(36*m+1.9*T(f*3+2*l)+.97*k(5*f))+.00136*k(7*f+l*15)+83e-5*T(14*f-l*30))*k(m*A),x=8e-4*k(8*f)+94e-5*T(4*f),w=k(f),z=T(f),S=M(.63,1,m),j=V(u.x*uo(s,m),w*.0507,S),q=V((u.z+.059)*g+uo(o,m),-.011+z*.0551,S),F=V(u.y,-.103,M(.26,.84,m))+v+S*(.0083*p+.0053*z*z-.0035)+.0024*k(4*f+l*2.51)*k(A*m),P=d+b+x*M(.16,.89,m)-.008*M(1,1.079,l);h.set(j+P*w,F+d*.4+b*.59-.028*M(1,1.12,l),q+P*z)},outsole:t}}function v6(r,e){const t=dt(e),s=oe(t>0?8176:7649);r.piece("foot"+e,i=>{const o=i.frame(0,0,0,-t*.031),{outsole:a,vamp:n}=Gd(t),c=[9e-4,2e-4,.0016,.004,.0067,.009,.0119,.014,.0157,.0166,.0178,.0183],l=[-.005,-.0029,-4e-4,2e-4,7e-4,2e-4,.001,7e-4,.0012,7e-4,-3e-4,-.0038],h=[.46,.41,.55,.68,.61,.74,.81,.72,.95,.79,.58,.38],d=(b,x,w)=>{const z=51e-5*k(U*23*b+x*2.3)+82e-5*T(U*7*b);w.copy(a(b,uo(c,x),uo(l,x)+z)),w.y+=36e-5*k(U*12*b+x*4)};o.patch("binding",13219223,54,15,d,.69,.036,(b,x)=>uo(h,x)*(.93+.086*k(U*23*b+x)));for(const b of[.0051,.0119,.016]){const x=Array.from({length:55},(w,z)=>a(z/54,b+67e-5*T(z*U*9/54+b*214),b<.006?0:73e-5));o.tube(x,94e-5,"binding",b<.007?8615266:11707011,3)}const f=y(0,-.1033,-.069);o.patch("binding",10126958,64,7,(b,x,w)=>{w.copy(a(b,.0021,-.002)).lerp(f,x),w.y+=6e-4*k(37*w.z)+48e-5*T(w.x*323)},.69,.18,(b,x)=>.63+.17*k(15*x+10*T(U*b))+.083*x,!0);const p=(b,x)=>Array.from({length:73},(w,z)=>a(z/72,b,x));o.tube(p(.0179,-.0018),.0021,"binding",5391673,5);const u=(b,x)=>a(b,.019-x*.009,36e-5+9e-4*k(A*x)),m=71;for(let b=0;b<m;b++){const x=(b+.05*s())/m,w=Z(11968120,.8+.33*s()),z=[u(x,.03),u(x+.084/m,.46),u(x+.15/m,.82)];o.tube(z,[68e-5,.00129,.001],"binding",w,3);const S=a(x,.0045,76e-5),j=a(x+.586/m,.0049,76e-5);o.rod(S,j,91e-5,81e-5,"binding",10851705,4)}o.patch("shoe",15261914,56,23,(b,x,w)=>n(b,x*1.123,w),1,1,(b,x)=>.73+.184*k(A*x)+.069*T(b*U*6+x*8)-.31*M(.895,.98,x));const g=(b,x)=>Array.from({length:57},(w,z)=>{const S=y();return n(z/56,b,S,x),S});o.tube(g(.972,.0014),.0036,"binding",5263442,6),o.tube(g(1,1e-4),.0026,"binding",6183766,5),o.tube(g(.931,.0016),.0012,"binding",9671047,4);for(const b of[-1,1]){const x=(w,z,S,j=0)=>{const q=.25+.224*w-.028*k(A*w),F=.822-.46*(1-(1-w)**1.71)+.021*k(A*w);n(.5+b*(.474-q),F+z,S,.0013+j)};o.patch("shoe",14012101,27,3,(w,z,S)=>x(w,(z-.5)*.077,S,7e-4*k(A*z)),.53,.12,(w,z)=>.79+.16*k(z*A));for(const w of[-.04,.04])o.tube(Array.from({length:30},(z,S)=>{const j=y();return x(S/29,w,j),j}),.0015,"binding",5789267,4);for(let w=0;w<21;w++){const z=y(),S=y();x((w+.11)/21,0,z,.00136),x((w+.72)/21,0,S,.00136),o.rod(z,S,77e-5,67e-5,"binding",11773064,3)}}const v=(b,x,w)=>n((b-.5)*.053,.06+.883*x,w,.0014+.0013*k(A*b));o.patch("shoe",13417902,6,19,v,.095,.53,(b,x)=>.806+.144*k(b*A));for(const b of[.121,.889])o.tube(Array.from({length:26},(x,w)=>{const z=y();return v(b,w/25,z),z}),.00123,"binding",8550504,4)},i=>i.y>-.039?["shin"+e,.974*M(-.036,.011,i.y)]:null)}function b6(r){f6(r),u6(r),p6(r);for(const e of r0)g6(r,e),m6(r,e)}const y6=3682358,x6=6768176;function C1(r,e,t,s,i=.046,o=7,a=0,n=[-A,A]){r.loft(e,"linen",t,s,(c,l,h)=>{const d=o*l+c.y*8+a,f=T(d)*.62+T(d*2+k(l*3))*.35+.4*k(3*d+l*2),p=1+i*f,u=e[h][3]||0,m=e[h][4]||0;return c.x=u+(c.x-u)*p,c.z=m+(c.z-m)*p,c.y+=i*.14*T(l*3+c.y*5.1),.91+.12*f-.17*+(h===0)},n)}function w6(r,e){const t=dt(e),i=r.court?27:14;r.role!=="smith"?Z5(r,e):(r.piece("thigh"+e,o=>{C1(o,[[-.516,.057,.065],[-.466,.09,.096],[-.436,.109,.11],[-.419,.099,.111],[-.387,.111,.121],[-.357,.088,.098],[-.298,.102,.102],[-.241,.107,.116],[-.12,.112,.119],[-.058,.114,.124],[.028,.109,.109],[.081,.075,.085]],5130307,i,.093,6,t)},o=>o.y>-.066?["hip",M(-.066,.07,o.y)]:o.y<-.366?["shin"+e,.74*M(-.37,-.514,o.y)]:null),r.piece("shin"+e,o=>{C1(o,[[-.383,.041,.048],[-.34,.055,.055],[-.217,.061,.075],[-.146,.081,.081],[-.126,.087,.086],[-.087,.078,.074],[-.063,.091,.088],[-.038,.101,.103],[.009,.089,.103],[.078,.057,.089]],5130307,i,.092,6,.5);const a=6177072,n=l=>.054+.019*M(0,.84,l),c=[];for(let l=0;l<=10;l++){const h=l/10,d=n(h)+.006*H(k(h*17.1));c.push([-.431+.326*h,d,d*1.04,0,.014*(1-h)])}C1(o,c,a,i,.048,6,.13);for(let l=0;l<5;l++){const h=l/4,d=n(h)+.003,f=o.frame(0,-.405+.285*h,.014*(1-h),N(T(l*2.43)*.137,l*.19,(l%2?-.179:.282)*t));f.loft([[-.021,d,d*1.06],[-.015,d+.005,d*1.06+.005],[.013,d+.005,d*1.07+.005],[.022,d,d*1.06]],"binding",Z(a,.78+.21*k(l*2)+.18),10,(p,u,m)=>m===0?.53:1),l%3===0&&f.ring(0,-.016,0,d+.004,d*1.1,.006,"leather",Z(x6,.7),14,4)}},o=>o.y>-.067?["thigh"+e,.92*M(-.067,.065,o.y)]:null)),r.piece("foot"+e,o=>{const a=r.masked?2696497:y6,n=o.frame(0,0,0,-t*.058);n.loft([[-.099,.057,.14,0,-.058],[-.09,.06,.144,0,-.057],[-.069,.059,.14,0,-.056]],"leather",7561812,i,(c,l,h)=>(c.y+=.017*M(-.14,-.19,c.z),h===0?.48:.83)),n.loft([[-.089,.057,.136,0,-.057],[-.069,.061,.14,0,-.056],[-.038,.058,.135,0,-.055],[-.022,.057,.124,0,-.043],[-.011,.055,.091,0,-.017],[.018,.056,.069],[.061,.057,.061]],"leather",a,i,(c,l,h)=>(c.y+=.013*M(-.132,-.178,c.z),h===1?.56:1)),n.ring(0,.017,0,.055,.069,.009,"linen",Z(a,1.35),i,5);for(let c=0;c<4;c++){const l=-.05-c*.012;n.tube([y(-.046,-.034,l),y(0,.002-.007*c,l-.016),y(.049,-.031,l)],[.004,.005,.004],"linen",6378313,4)}n.cyl(0,-.096,.016,.056,.018,"leather",3485751,12)},o=>o.y>-.011?["shin"+e,M(-.014,.054,o.y)]:null)}function k6(r){const e=new sd(r);if(W5(e),e.hero)return b6(e),e;e.role==="smith"?I5(e):K5(e);for(const t of r0)w6(e,t);return e}const _2=8482390,pa=6446682,z6=4339509;function S6(r){if(!r.hero&&!r.masked&&r.role!=="hunter")return;const e=r.hero||r.role==="stranger",t=r.masked?12427164:15527144,s=r.masked?4727856:5061424,i=r.masked?10047556:_2;r.piece("scabbard",o=>{o.loft([[-.973,.002,.003],[-.958,.024,.018],[-.915,.031,.02],[-.35,.031,.02],[-.016,.033,.024],[.002,.033,.023]],"leather",s,14,(a,n,c)=>.86+.13*k(3*n));for(const a of r.hero?[-.942,-.016]:[-.942,-.834,-.536,-.153,-.041,-.01])o.loft([[a-.017,.032,.023],[a-.014,.035,.025],[a+.014,.035,.025],[a+.016,.032,.023]],"metal",a<-.8?pa:i,14),e&&(o.ring(0,a-.01,0,.035,.026,.0016,"metal",9797217,12,4),o.ring(0,a+.009,0,.035,.026,.0019,"metal",9929065,12,4),o.cyl(0,a,0,.018,.012,"leather",z6),o.ball(0,a,.026,.007,.007,.003,"metal",_2,6));if(r.hero)for(const a of[-.181,-.545]){o.box(-.003,a,-.029,.041,.04,.029,"leather",4600358),o.loft([[a-.021,.034,.024],[a-.017,.039,.029],[a+.017,.039,.029],[a+.022,.034,.024]],"leather",6308915,18);for(const n of[-1,1])o.ring(0,a+n*.018,0,.038,.028,.0025,"metal",8417633,18,5);o.ball(0,a,.029,.005,.005,.0027,"metal",10060134,7);for(const n of[-1,1])o.ball(.021*n,a,.024,.0028,.0028,.003,"metal",8417631,6)}o.loft([[-.981,.005,.004],[-.964,.03,.019],[-.957,.03,.021],[-.941,.031,.022]],"metal",8615011,12);for(const a of[-1,1])o.rod(y(.029*a,-.937,.005),y(.032*a,0,.006),.0021,.0023,"leather",7755849,5)}),r.piece("weapon",o=>{const a=r.hero?7824976:i;o.cyl(0,.001,0,.018,.287,"leather",3156265,21);const n=e?16:10,c=(d,f,p)=>{const u=d*U*n,m=-.119+.226*d+(f-.5)*.0165+.0019*k(u*2+.4),g=.0194+.00168*k(A*f)+.0016*k(A*d)+3e-4*T(5*u+f);p.set(g*k(u),m,g*T(u)*.89)};if(o.patch("hide",r.hero?10131093:11832952,n*(e?19:9),5,c,5,.23,(d,f)=>.64+.38*k(f*A)+.04*k(d*56)),e)for(const d of[.11,.93]){const f=Array.from({length:n*18+1},(p,u)=>{const m=y();return c(u/(n*18),d,m),m});o.tube(f,d<.5?87e-5:62e-5,"binding",d<.5?2104345:6312521,4)}for(const d of[-1,1])o.cyl(0,d*.122,0,.022,.018,"metal",pa,19),o.ring(0,d*.115,0,.021,.022,.0019,"metal",a,17,4);o.loft([[.126,.022,.02],[.135,.024,.022],[.141,.032,.025],[.149,.033,.026],[.166,.028,.021],[.172,.021,.016],[.175,.013,.012]],"metal",pa,e?20:10),o.ring(0,.14,0,.031,.024,.0019,"metal",a,18,5),o.ring(0,.161,0,.029,.022,.0014,"metal",a,18,5),o.ball(0,.173,0,.016,.007,.013,"metal",a,12),o.loft([[-.166,.043,.021],[-.157,.063,.024],[-.152,.084,.026],[-.148,.088,.027],[-.138,.084,.027],[-.134,.051,.025],[-.129,.031,.022],[-.121,.023,.021]],"metal",pa,24,(d,f)=>(d.y+=.008*(d.x/.088)**2,.82+.13*T(4*f))),o.loft([[-.189,.025,.017],[-.183,.028,.018],[-.159,.03,.02],[-.155,.039,.022]],"metal",a,16);for(const d of[-1,1])if(o.box(0,-.147,.027*d,.022,.022,.004,"metal",a,N(0,0,A/4)),o.box(0,-.147,.029*d,.015,.015,.0025,"metal",pa,N(0,0,A/4)),o.ball(0,-.147,.031*d,.004,.004,.0026,"metal",9467995,9),e)for(const f of[-1,1]){const p=o.frame(0,-.144,0),u=[y(f*.014,-.003,.027*d),y(f*.024,.002,.026*d),y(f*.047,.002,.0235*d),y(f*.062,.003,.0196*d),y(f*.079,.005,.012*d)];p.tube(u,.0013,"metal",a,5),p.ball(.032*f,-.004,.025*d,.0024,.0024,.0021,"metal",a,6)}const l=(d,f,p)=>{const u=[[-.191,.027,.009],[-.986,.022,.006],[-1.061,.019,.004],[-1.11,1e-4,5e-4]][d];return y(u[1]*f,u[0],u[2]*p)};for(let d=1;d<4;d++)for(const f of[-1,1])for(const p of[-1,1])o.panel(l(d-1,0,p),l(d-1,f*.75,p*.46),l(d,f*.75,p*.46),l(d,0,p),"shine",f>0?11253438:7503756),o.panel(l(d-1,f*.75,p*.46),l(d-1,f,0),l(d,f,0),l(d,f*.75,p*.46),"shine",t);const h=o.shape("shine");for(let d=0;d<h.start;d++){const f=-h.p[d*3+1],p=f<.3?.027:f<1?.022:f<1.09?.019:1e-4;h.uv[d*2]=h.p[d*3]/p,h.uv[d*2+1]=f-.191}}),e&&r.piece("tassel",o=>{const a=r.masked?11279647:7810597;o.tube([y(0,0,0),y(.005,.007,0),y(.015,.011,.002),y(.025,.009,.004),y(.032,.004,.007),y(.037,-.013,.011),y(.043,-.09,.021)],.0033,"binding",a,5);const n=o.frame(.043,-.09,.021,N(-.09,0,0));n.cyl(0,-.008,0,.006,.027,"binding",a,10);for(let c=0;c<8;c++)n.ring(0,-c*.0023,0,.0067,.0067,.0014,"cord",a,10,4);n.ball(0,-.029,0,.011,.013,.011,"metal",6502185,12),n.cyl(0,-.048,0,.012,.013,"metal",7228212,14);for(let c=0;c<18;c++){const l=U*c/18;n.tube([y(.01*T(l),-.052,.01*k(l)),y(.012*T(l),-.09,.013*k(l)),y(.019*T(l),-.132+.017*T(3*l),.017*k(l))],[.0036,.003,.0018],"cord",Z(a,.65+.52*k(l)*k(l)),4)}})}function X2(r,e){return r*e>0?2*r*e/(r+e):0}function Je(r,e,t){if(e<=r[0][0])return r[0][t];let s=1;for(;s<r.length&&r[s][0]<e;)s++;if(s>=r.length)return r[s-1][t];const i=r[s-2],o=r[s-1],a=r[s],n=r[s+1],c=a[0]-o[0],l=(e-o[0])/c,h=l*l,d=(a[t]-o[t])/c,f=i?X2((o[t]-i[t])/(o[0]-i[0]),d):0,p=n?X2(d,(n[t]-a[t])/(n[0]-a[0])):0;return V(o[t],a[t],h*(3-2*l))+c*l*(1-l)*((1-l)*f-l*p)}const c1=[0,1.36,-.49,.31,-.16,-.115,-.283,-.166,-.051],l1=[1,...c1.slice(1)],M6=[c1,[.126,1.937,.451,.463,.319,-.184,-.164,.132,-.347],[.211,2.022,.604,.535,.323,-.13,-.119,.177,-.346],[.275,1.367,.475,.456,.317,-.319,-.261,.116,-.316],[.376,-.121,.084,.168,.255,-.543,-.437,.144,.013],[.479,-1.091,-.263,-.082,.163,-.46,-.509,.174,.241],[.605,-1.927,-.51,-.188,.061,-.299,-.427,.177,.362],[.721,-1.985,-.639,-.176,.052,-.253,-.39,.058,.312],[.829,-1.158,-.885,-.071,.01,-.318,-.331,-.057,.114],[.933,.635,-.762,.272,-.089,-.274,-.303,-.116,.059],l1],j6=[[0,-1.295,-.815,-.098,.034,-.31,-.337,-.026,.163],[.082,-1.579,-.667,-.142,.012,-.315,-.397,.099,.194],[.186,-1.873,-.547,-.163,.027,-.317,-.437,.136,.28],[.259,-1.774,-.489,-.111,.065,-.413,-.47,.201,.146],[.394,-.028,.107,.188,.279,-.538,-.423,.104,-.069],[.521,1.254,.553,.498,.387,-.376,-.049,.067,-.338],[.652,1.981,.659,.629,.449,-.058,-.045,.128,-.357],[.736,2.067,.624,.598,.437,.064,-.071,.169,-.303],[.854,1.846,.184,.473,.245,-.196,-.147,.086,-.253],l1],q6=[c1,[.13,.635,-.024,.333,-.052,.019,-.112,.279,-.407],[.224,.043,.041,.35,.004,.109,-.217,.352,-.498],[.332,-.122,.091,.204,.131,-.272,-.407,.218,-.093],[.429,-.04,.091,.136,.26,-.552,-.51,.213,.306],[.561,-.024,.044,.093,.227,-.551,-.477,.262,.349],[.701,.035,.018,.191,.143,-.453,-.411,.105,.238],[.822,.46,-.198,.271,.102,-.284,-.392,.043,.021],l1],T6=[c1,[.125,1.683,.313,.393,.217,-.324,-.09,.243,-.342],[.214,1.795,.409,.557,.331,-.117,-.139,.239,-.313],[.331,.514,.201,.58,.293,-.214,-.345,.147,-.133],[.456,-1.909,-.048,.552,.226,-.342,-.514,.165,.161],[.605,-4.317,-.225,.317,.229,-.498,-.547,.231,.152],[.735,-6.791,-.143,.012,.237,-.466,-.476,.125,.227],[.842,-7.816,-.422,-.131,.101,-.359,-.357,.041,.19],[.927,-6.56,-.819,.101,-.036,-.327,-.288,-.123,.121],[1,-U+1.36,...l1.slice(2)]],Ol=[[0,1.36,-.49],[.147,.88,1.53],[.238,.18,2.076],[.351,-.24,2.247],[.437,.074,1.844],[.497,.083,1.181],[.564,.115,.117],[.658,-.061,-.473],[.737,-.158,-.535],[.814,-.037,-.477],[.934,.96,-.587],[1,1.36,-.49]],Wd=[[0,1.828,.419],[.147,.943,1.67],...Ol.slice(2)];function F6(r){switch(r){case"light":return M6;case"reverse":return j6;case"lunge":case"riposte":return q6;case"wheel":case"burst":return T6;case"heavy":return Ol;case"finish":return Wd}}const K2=y(0,-.303,.001).normalize(),D1=y(0,-1,0),Cs=new Ae,Z2=Cs.clone(),R1=Cs.clone(),V1=Cs.clone(),J2=Cs.clone(),$n=y(),E1=y(),In=y(),di=y(),B1=y(),eh=y();function A6(r,e,t){if(e===Ol||e===Wd||t<.001)return;const s=r.b,i=r.phase,o=r.mood==="reverse";for(const a of["L","R"]){const n=a==="R",c=n?1:-1,l=n?3:6,h=s[`upper${a}`],d=s[`fore${a}`],f=s[`hand${a}`];$n.set(Je(e,i,l),Je(e,i,l+1),Je(e,i,l+2));const p=E(di.subVectors($n,h.position).length(),.113,.5686);di.normalize();const u=M(-.106,.166,$n.z);In.set(c*(.719+.176*u),-.89,.36-u*.552),In.addScaledVector(di,-In.dot(di)).normalize();const m=(p*p+.303**2-.266**2)/(2*p);E1.copy(di).multiplyScalar(m).addScaledVector(In,tt(W(1e-5,.303**2-m*m))),B1.copy(di).multiplyScalar(p).sub(E1).normalize(),Cs.setFromUnitVectors(K2,E1.normalize());const g=$n.copy(B1).applyQuaternion(J2.copy(Cs).invert()),v=Math.atan2(-g.x,-g.z);R1.setFromAxisAngle(K2,-v),Cs.multiply(R1),Z2.setFromUnitVectors(D1,B1.applyQuaternion(J2.copy(Cs).invert()));const b=M(.23,.495,i)*M(.843,.621,i);eh.set(-.061*c,-.988,n?-.049:.138*b).normalize(),V1.setFromUnitVectors(D1,eh),n||V1.multiply(R1.setFromAxisAngle(D1,b*(o?.76:-.58))),h.quaternion.slerp(Cs,t),d.quaternion.slerp(Z2,t),f.quaternion.slerp(V1,t)}}const Nt=()=>new Ae,U1=y(1,0,0),Yn=y(0,1,0),ns=y(0,-1,0),Rt=Nt(),_0=Nt(),Ks=Nt(),kr=Nt(),R0=Nt(),G1=Nt(),rs=y(),W1=y(),zs=y(),fi=y(),pi=y(),ua=y(),P6=y(),H1=y(),_n=y(),Xn=y(),ma=y(),th=y(),L6=y(),ga=y(),C6=y(),Kn=new Tt,V0=.332,Po=Math.hypot(.303,.001),O1=y(0,-.303,.001).normalize(),Lo=r=>kr.copy(r.upperR.quaternion).multiply(r.foreR.quaternion).multiply(r.handR.quaternion),Zn=r=>{const{upperR:e,foreR:t,handR:s}=r;return P6.copy(s0).applyQuaternion(s.quaternion).add(s.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion).add(e.position)};class D6{progress=0;previousAim=y();currentAim=y();axis=y();palmSpace=Nt();wrist=0;tail=y();previous=y();end=y();swing=y();holder=Nt();target=Nt();bend=Nt();started=!1;advance(e,t,s,i,o){if(o||e<=0)this.progress=t?1:0,this.started=!1,this.wrist=0,this.previousAim.setScalar(0);else if(t&&(s||i)){const n=s?.198:.181,l=(this.progress<V0?this.progress*.095/V0:.095+(this.progress-V0)*(n-.095)/(1-V0))+e;this.progress=E(l<.095?V0*l/.095:V0+(1-V0)*(l-.095)/(n-.095))}else this.progress=E(this.progress+e*(t?1/.586:-1/.753));return this.progress>=V0}wristTurn(e,t){const{b:s}=e,{foreR:i,handR:o,weapon:a}=s;if(!e.sword){this.wrist=0;return}R0.copy(Lo(s)).multiply(a.quaternion);const n=H1.copy(ns).applyQuaternion(a.quaternion),c=Math.atan2(-n.x,-n.z),l=E(c,-1.49,1.51);this.wrist=t===0?l:le(this.wrist,l,28,t);const h=E(Math.asin(E(n.y,-1,1)),-.36,.4);i.quaternion.multiply(Rt.setFromAxisAngle(Yn,this.wrist*.43)),o.quaternion.multiply(Rt.setFromAxisAngle(Yn,this.wrist*.57)),o.quaternion.multiply(Rt.setFromAxisAngle(U1,h)),a.quaternion.copy(Lo(s).invert()).multiply(R0)}drawPoint=y();drawLine=y();drawPole=y();fast=0;drawWeight=0;apply(e,t){const s=this.progress;if(this.drawWeight=0,this.wristTurn(e,t),s<=0||s>=1)return;const i=e.b,{scabbard:o,weapon:a}=i,n=e.mood!=="idle"||e.guard>0;this.fast=t<=0?0:le(this.fast,n?1:0,43,t);const c=M(V0,.56,s),l=M(.469,.933,s),h=M(.592,.951,s);this.drawWeight=M(0,.174,s)*(1-M(.734,1,s));const d=this.drawPoint.set(0,(.144+c*V(.234,.144,this.fast))*o.scale.y,0).applyQuaternion(o.quaternion).add(o.position),f=ua.copy(Zn(i)),p=this.drawPole;p.set(.607,.527,-.35),p.lerp(ma.set(.551,.317,-.427),l);const u=this.drawLine.copy(ns).applyQuaternion(o.quaternion);if(s>=V0&&(d.lerp(f,l),d.addScaledVector(ma.set(.204,.129,-.048),k(A*l)),e.sword)){const g=Lo(i);R0.copy(g).multiply(a.quaternion);const v=_n.copy(ns).applyQuaternion(R0);u.lerp(rs.set(.788,-.119,.573),M(.458,.684,s)).normalize(),u.lerp(v,h).normalize(),G1.setFromUnitVectors(ns,u),G1.slerp(R0,M(.812,.997,s)),a.quaternion.copy(g.invert()).multiply(G1),a.position.copy(s0).add(fi.subVectors(d,f).applyQuaternion(g)),a.scale.y=V(o.scale.y,1,l)}const m=this.drawWeight;i.upperL.rotateZ(-m*.13).rotateX(-.284*m),i.foreL.rotateX(.431*m),i.body.rotation.y+=.134*k(A*s),i.neck.rotation.y-=.082*k(A*s)}follow(e,t){const{b:s}=e,i=this.previousAim;if(!e.sword){i.setScalar(0);return}const o=this.palmSpace.copy(s.root.quaternion).multiply(s.hip.quaternion).multiply(s.body.quaternion).multiply(Lo(s)),a=this.currentAim.copy(ns).applyQuaternion(s.weapon.quaternion).applyQuaternion(o).normalize();if(t>0&&i.lengthSq()>.5&&this.progress>.456){const c=(this.progress<1?41:e.guard>0?28:e.mood==="dodge"?29:e.mood==="idle"?19:32)*t,l=Math.acos(E(i.dot(a),-1,1));if(l>c){const h=this.axis.crossVectors(a,i);h.lengthSq()<1e-7&&h.set(0,1,0),h.normalize();const d=Rt.setFromAxisAngle(h,l-c);a.applyQuaternion(d),s.weapon.quaternion.premultiply(kr.copy(o).invert().multiply(d).multiply(o))}}if(a.y<-.28&&this.progress>.72&&e.mood!=="death"){const n=e.socket("weapon",Xn.setScalar(0)),c=1.124*s.weapon.scale.y,l=e.yaw,h=k(l),d=T(l),f=(a.x*d-a.z*h)*c,p=(a.x*h+a.z*d)*c,u=e.floor?E(e.floor(n.x+f,n.z+p),e.pos.y-.18,e.pos.y+.38):e.pos.y,m=E((u+.072-n.y)/c,-.974,-.12);if(a.y<m){const v=Math.hypot(a.x,a.z)>.004?Math.atan2(a.x,-a.z):Math.atan2(i.x,-i.z),b=tt(1-m*m);_n.set(k(v)*b,m,-T(v)*b);const x=Rt.setFromUnitVectors(a,_n);s.weapon.quaternion.premultiply(kr.copy(o).invert().multiply(x).multiply(o)),a.copy(_n)}}i.copy(a)}overhead(e,t,s,i){const o=s*M(.641,.965,this.progress);if(o<=0||!e.sword)return;const a=e.b,n=a.weapon;if(R0.copy(Lo(a)).multiply(n.quaternion),i){const v=ga.copy(i.dir).normalize().negate(),b=fi.crossVectors(v,i.face).normalize(),x=ua.crossVectors(b,v);R0.slerp(Rt.setFromRotationMatrix(Kn.makeBasis(b,v,x)),o)}const c=H1.copy(ns).applyQuaternion(R0),l=1-M(.087,.723,t),h=M(.595,1,t),d=i?.at.x??V(.029,-.064,t)+.056*l,f=i?.at.y??.319+l*.354-.221*h,p=i?.at.z??-.478+.214*l+.076*h,u=v=>{const b=v?1:-1,x=v?a.upperR:a.upperL,w=v?a.foreR:a.foreL,z=v?a.handR:a.handL,S=ua.set(d,f,p).addScaledVector(c,v?.061:-.061),j=x.position,q=Xn.copy(S),F=L6.copy(v?s0:en),P=ma.copy(c).negate(),L=th,D=ga,R=this.bend,B=W1;for(let $=0;$<12;$++){const _=fi.subVectors(q,j),C=E(_.length(),.098,.5686);_.normalize();const G=zs.set(.753*b,-.62+.2*l,.11);G.addScaledVector(_,-G.dot(_)).normalize();const I=(C*C+Po**2-.266**2)/(2*C);if(pi.copy(j).addScaledVector(_,I).addScaledVector(G,tt(W(5e-5,Po**2-I*I))),B.subVectors(q,pi).normalize(),L.crossVectors(P,B),L.lengthSq()<.008&&L.copy(C6.set(0,1,0).cross(P)),L.normalize(),D.crossVectors(P,L).normalize(),R.setFromRotationMatrix(Kn.makeBasis(L,D,P)),$<11){if(rs.copy(F).applyQuaternion(R).negate().add(S),q.distanceToSquared(rs)<1e-10)break;q.lerp(rs,$<2?1:.735)}}_0.setFromUnitVectors(O1,rs.subVectors(pi,j).normalize()),Ks.setFromUnitVectors(ns,B);const O=Rt.copy(Ks).invert().multiply(R);O.set(0,O.y,0,O.w).normalize();const Q=this.target.copy(Ks).multiply(O);x.quaternion.slerp(_0,o),w.quaternion.slerp(Rt.copy(_0).invert().multiply(Q),o),z.quaternion.slerp(Rt.copy(Q).invert().multiply(R),o)};u(!0),u(!1),n.quaternion.copy(Lo(a).invert()).multiply(R0);const g=ua.set(d,f,p).addScaledVector(c,.061).sub(Zn(a)).applyQuaternion(kr);n.position.addScaledVector(g.clampLength(0,.0015),M(.978,1,o))}beforeArm=Nt();beforeFore=Nt();beforeHand=Nt();carried=Nt();tracking=!1;armDir=y();foreDir=y();along=y();normal=y();roll=Nt();flex=Nt();align(e,t){const s=e.b,{handR:i,foreR:o,upperR:a,weapon:n}=s,c=e.sword;if(!c&&!this.drawWeight){this.beforeArm.copy(a.quaternion),this.beforeFore.copy(o.quaternion),this.beforeHand.copy(i.quaternion),this.tracking=!1,this.along.setScalar(0);return}const l=Lo(s);R0.copy(l).multiply(n.quaternion);const h=H1.copy(ns).applyQuaternion(R0).negate().normalize(),d=ua.copy(Zn(s));c?d.add(fi.subVectors(n.position,s0).applyQuaternion(l)):(d.copy(this.drawPoint),h.copy(this.drawLine).negate());const f=a.position,p=ma.copy(o.position).applyQuaternion(a.quaternion).add(f);this.drawWeight>0&&p.lerp(this.drawPole,c?this.drawWeight:1);const u=zs.subVectors(p,d);c||u.copy(this.drawPole).sub(d),u.addScaledVector(h,-u.dot(h));const m=u.length();m<.025&&u.set(0,1,0).applyQuaternion(l),u.addScaledVector(h,-u.dot(h)),u.lengthSq()<1e-5&&u.crossVectors(h,Math.abs(h.x)>.91?Yn:U1),u.normalize();const g=this.normal,v=this.along;if(!c||t<=0||v.lengthSq()<.5)g.copy(u);else{g.applyQuaternion(Rt.setFromUnitVectors(v,h));const I=Math.atan2(rs.crossVectors(g,u).dot(h),g.dot(u)),Y=V(8.6,19,M(.04,.25,m));g.applyAxisAngle(h,E(I,-Y*t,Y*t)*M(.008,.112,m))}v.copy(h);const b=th.crossVectors(g,h).normalize();g.crossVectors(h,b).normalize();const x=this.roll.setFromRotationMatrix(Kn.makeBasis(b,g,h)),w=Math.acos(E(ga.set(0,0,1).applyQuaternion(l).dot(h),-1,1));if(c&&(e.mood==="heavy"||e.mood==="finish")){const I=ga.set(0,0,1).applyQuaternion(l),Y=this.flex.copy(l).premultiply(Rt.setFromUnitVectors(I,h));x.slerp(Y,(1-M(.01,.57,w))*M(.741,.939,this.progress)),g.set(0,1,0).applyQuaternion(x)}if(c&&w<5e-4&&this.drawWeight===0){this.tracking=!1;return}const z=fi.copy(s0).applyQuaternion(x).negate().add(d).sub(f),S=E(z.length(),.088,Po+.2654);z.normalize();const j=Xn.copy(f).addScaledVector(z,S),q=(S*S+Po*Po-.266*.266)/(2*S),F=tt(W(1e-5,Po*Po-q*q)),P=pi.copy(f).addScaledVector(z,q),L=W1.subVectors(p,P),D=rs.copy(j).addScaledVector(g,.266).sub(P);L.addScaledVector(D,.23),L.addScaledVector(z,-L.dot(z)),L.lengthSq()<1e-4&&L.crossVectors(z,Math.abs(z.x)<.93?U1:Yn),P.addScaledVector(L.normalize(),F);const R=rs.subVectors(pi,f).normalize(),B=W1.subVectors(j,pi).normalize(),O=E(-B.dot(g),-1,1),Q=Math.acos(O),$=.895+.161*Math.abs(B.dot(b));if(Q>$-.095){const I=Q-$,Y=Q-.5*(I+tt(I*I+.009025)),J=zs.copy(B).addScaledVector(g,O);J.lengthSq()<1e-6&&J.copy(h),B.copy(J.normalize()).multiplyScalar(k(Y)).addScaledVector(g,-T(Y)),R.copy(z).multiplyScalar(S).addScaledVector(B,-.266).normalize()}const C=e.mood==="finish"||e.mood==="heavy"?M(.668,.975,this.progress):0;if(t>0&&this.tracking&&C<.999&&this.progress>.681){const I=(K,X,ie)=>{const se=E(K.dot(X),-1,1);if(se<Math.cos(ee(A,ie*t))){const te=(1-C)*(1-ie*t/Math.acos(se));X.applyQuaternion(Rt.identity().slerp(this.flex.setFromUnitVectors(X,K),te))}},Y=M(0,.181,this.progress)*M(.63,.283,this.progress);I(this.armDir,R,18.5+Y*6),I(this.foreDir,B,29+Y*7);const J=E(-B.dot(g),-1,1);if(J<.46){const K=zs.copy(B).addScaledVector(g,J);K.lengthSq()<1e-4&&K.copy(h),B.copy(K.normalize()).multiplyScalar(.8879).addScaledVector(g,-.46).normalize()}}this.armDir.copy(R),this.foreDir.copy(B);const G=zs.copy(O1).applyQuaternion(a.quaternion);if(_0.setFromUnitVectors(G,R).multiply(a.quaternion),this.tracking&&t>0){const I=this.carried,Y=zs.copy(O1).applyQuaternion(I);I.premultiply(Rt.setFromUnitVectors(Y,R)),I.rotateTowards(_0,t*13.4),_0.copy(I)}if(Ks.setFromUnitVectors(zs.copy(g).negate(),B).multiply(x),!c){const I=M(0,V0,this.progress),Y=E(this.progress/V0),J=.624*Y+.376*I-.033*k(A*Y),K=k(A*J),X=ga.crossVectors(R,B).normalize();_0.setFromRotationMatrix(Kn.makeBasis(X,zs.copy(R).negate(),fi.crossVectors(X,zs)));const ie=M(0,.146,this.progress);a.quaternion.slerp(this.beforeArm,ie),o.quaternion.slerp(this.beforeFore,ie),i.quaternion.slerp(this.beforeHand,ie),a.quaternion.slerp(_0,J-.128*K),o.quaternion.slerp(Rt.copy(_0).invert().multiply(Ks),J+.205*K),i.quaternion.slerp(Rt.copy(Ks).invert().multiply(x),J),a.rotation.z+=.117*K,this.tracking=!0,this.carried.copy(a.quaternion);return}if(a.quaternion.copy(_0),o.quaternion.copy(_0).invert().multiply(Ks),i.quaternion.copy(Ks).invert().multiply(x),this.tracking=!0,this.carried.copy(a.quaternion),n.position.copy(s0),n.quaternion.copy(Rt.copy(x).invert()).multiply(R0),this.progress<.67){const I=d.sub(Zn(s)).applyQuaternion(Rt.copy(x).invert());n.position.addScaledVector(I.clampLength(0,.0038),1-M(.456,.67,this.progress))}}tassel(e,t){const{tassel:s,weapon:i}=e.b;if(e.mood==="rest"){this.started=!1;return}const o=.209,a=e.socket("weapon",Xn.set(.006,.162,0));i.getWorldQuaternion(this.holder),(!this.started||t===0||this.previous.distanceToSquared(a)>.81)&&(this.started=!0,this.end.copy(a).addScaledVector(ns,o),this.swing.setScalar(0),this.tail.copy(a));const n=W(1,Math.ceil(t/.009)),c=t/n;for(let h=0;h<n;h++){const d=ma.copy(this.tail).lerp(a,(h+1)/n);this.swing.y-=c*14.7,this.swing.multiplyScalar(Math.exp(-c*6.9)),this.end.addScaledVector(this.swing,c);const f=rs.subVectors(this.end,d).normalize();this.end.copy(d).addScaledVector(f,o),this.swing.addScaledVector(f,-f.dot(this.swing))}this.previous.copy(a),this.tail.copy(a);const l=rs.subVectors(this.end,a).normalize();if(!e.sword){l.y=ee(l.y,-.29);const h=k(e.yaw)*l.z+T(e.yaw)*l.x;h<-.24&&(l.x+=T(e.yaw)*(-.24-h),l.z+=k(e.yaw)*(-.24-h))}l.normalize().applyQuaternion(this.holder.invert()),s.quaternion.setFromUnitVectors(ns,l)}}const Va=Uint8Array.from(atob(Kl.slice(Kl.indexOf(",")+1)),r=>r.charCodeAt(0)),Hd=new Map,sh=new WeakMap,R6=new DataView(Va.buffer),Fa=r=>R6.getUint32(r,!0);for(let r=0;r<Va.length;r+=32+Fa(r+28)){let e="";for(let t=0;t<12&&Va[r+t];t++)e+=String.fromCharCode(Va[r+t]);Hd.set(e,r)}function Od(r,e){const t=sh.get(e);if(t)return t;const s=Hd.get(r),i=e.attributes.position.count;if(s===void 0||Fa(s+12)!==i||Fa(s+16)!==e.index.count)return[e,e,e];let o=s+32;function a(c){const l=i>65535?new Uint32Array(c):new Uint16Array(c);for(let d=0,f=0;d<c;d++){let p=0,u=0,m;do m=Va[o++],p|=(m&127)<<u,u+=7;while(m&128);f+=p>>>1^-(p&1),l[d]=f}const h=new Kt;for(const[d,f]of Object.entries(e.attributes))h.setAttribute(d,f);return h.setIndex(new Yt(l,1)),h.boundingSphere=e.boundingSphere,h}const n=[e,a(Fa(s+20)),a(Fa(s+24))];return sh.set(e,n),n}function V6(r,e,t,s){const i=Od(t,e.geometry),o=t==="hero";let a=0;const n=new ot;r.figures.push((c,l)=>{if(!e.visible)return;n.setFromMatrixPosition(e.matrixWorld),n.y+=e.scale.y*.98;const h=n.distanceTo(r.cam.position)*c/e.scale.y;if(!l){const f=(o?6.2:4.32)*(a===0?1.074:.926),p=(o?18:13.49)*(a===2?.927:1.073);a=h<f?0:h<p?1:2}const d=l?h<12?1:2:a;e.geometry=i[d],s?.(d)})}const E6=9081970,Ea=6508862,Nd=11374177,B6=12697248,rn=11635797;function us(r,e,t,s,i,o,a=6){const n=Array.from({length:e+1},(l,h)=>h/e),c=n.map(l=>{const[h,d,f]=t(l);return y(h,d,f)});r.tube(c,typeof s=="number"?s:n.map(s),i,o,a)}function Ir(r,e,t,s,i,o){r.ball(e,t,s,i,i*.94,i,"jade",o,14);for(const a of[-1,1])r.ring(e,t+a*.84*i,s,.566*i,.566*i,74e-5,"gilt",rn,11,4)}function U6(r){for(let s=-1;s<=1;s++){const i=s*.014;r.tube([y(-.055,i,.021),y(-.021,i,.003),y(.014,i,.006),y(.053,i,.02)],.0032,"binding",s?Ea:Nd,6)}const e=r.frame(0,-.001,-.003,N(A*.5)),t=(s,i,o,a,n,c)=>{e.ring(s,0,i,o,a,n,"jade",c,24,7)};t(0,0,.033,.017,.0038,E6),t(0,0,.031,.015,.0031,7832934);for(const s of[-1,1]){t(.033*s,0,.009,.012,.00358,10329724),r.ball(.026*s,.01*s,-.004,.01,.011,.0052,"jade",10329714,11),us(r,32,o=>{const a=-1.49+o*7.91,n=.014*(1-.91*o);return[s*(.013+n*T(a)),-s*(.001+n*k(a)),-.0035-.003*k(A*o)]},o=>.0046-.0012*o,"jade",11513998,7);for(let o=0;o<3;o++){const a=.286*o-.19;r.ball(.019*s*T(a),.0097*s-.0031*o,-.009,.006,.0021,.00198,"jade",9015920,10,N(.02,0,s*.41))}r.ball(.012*s,-.007*s,-.011,.0023,.0023,.0012,"jade",B6,9);for(let o=-1;o<=1;o++){const a=n=>[s*(.034+.014*n),o*.003+.0018*k(A*2*n),.006-.017*k(A*n)];us(r,12,a,.00177,"binding",5126180,5),us(r,12,n=>{const c=a(n);return c[1]+=.00151,c[2]-=77e-5,c},36e-5,"gilt",9071947,3)}for(let o=0;o<4;o++)r.ball(s*(.047+o*.003),0,.003,.0025,.0076,.0046,"binding",o%2?Ea:5457203,9)}r.ball(0,0,-.006,.0063,.0063,.0052,"jade",11908246,12),r.ball(0,0,-.011,.0022,.0022,.0014,"gilt",rn,9)}function G6(r){for(const a of[-1,1]){const n=d=>[a*(.008+.016*d*d),-.034+.052*d,.026*d*d-.0051*k(A*d)],[c,l,h]=n(.774);r.ball(c,l,h,.0063,.0057,.0044,"binding",Ea,12),r.ball(c,l,h-.0034,.0041,.0041,.0026,"gilt",rn,10);for(let d=-1;d<=1;d++){const[f,p,u]=n(.438+.057*d);r.ring(f,p,u,.0022,.0022,.00157,"silk",d?Ea:Nd,8,5)}us(r,18,n,.00174,"binding",5452581),us(r,12,d=>[.011*k(d*A)*a,-.042-.035*d,.0045*T(d*U)],.0018,"binding",Ea)}for(let a=0;a<3;a++)Ir(r,0,-.019-a*.008,0,.0051,a===1?11631948:6371884);const e=7837321,t=10399897,s=r.frame(0,-.085,-.001,N(.11,-.1,-.075)),i=a=>.0232*Math.pow(W(0,k(A*a)),.467)*(.91+.17*a+.136*T(a*12.6));s.patch("jade",e,32,33,(a,n,c)=>{const l=U*a,h=.0019*k(n*10.54);c.set(h+i(n)*k(l),-.037+.071*n,.0069*T(l)*Math.pow(W(0,k(A*n)),.268))},1,1,(a,n)=>.78+.22*k(A*n)),s.frame(0,.033,0,N(A/2)).ring(0,0,0,.0087,.009,.0036,"jade",e,18,6);for(const a of[-1,1]){const n=s.frame(0,0,0,N(0,a===1?0:A));for(const c of[-1,1])us(n,28,l=>{const h=U*l*1.4+c*.54,d=.013*(1-l)+.003;return[d*k(h)+c*.004,d*T(h)+.012*c,-.0061-.0011*k(l*A)]},l=>.00253-82e-5*l,"jade",t),us(n,32,l=>{const h=.035+.89*l;return[c*i(h)*.946+.0019*k(h*10.54),-.037+.071*h,-.002]},.00144,"jade",6718325);Ir(n,0,.003,-.008,.0031,12831151)}}function W6(r){const e=r.frame(.002,.176,.065,N(.645,.08,-.124));e.patch("silk",3296101,42,6,(t,s,i)=>{const o=t*U,a=.051+.00166*k(A*s);i.set(a*k(o),-.013+.028*s+.0021*k(o*3+1.32),a*T(o))},1,.21);for(const t of[-1,1])us(e,49,s=>[.0519*k(s*U),.0129*t+.0021*k(s*U*3+1.32),.0519*T(s*U)],.00124,"gilt",11901028,4);for(let t=0;t<10;t++){const s=e.frame(0,0,0,U*t/10).frame(0,1e-4,-.053);us(s,14,i=>[.027*(i-.5),.0057*k(i*U),.0019*T(i*U)],79e-5,"gilt",11373147,4),s.ball(0,0,0,.0018,.0018,.0011,"gilt",13018732,6)}e.rod(y(-.078,0,0),y(.076,0,0),.0019,.0039,"gilt",rn,10);for(const t of[-1,1])Ir(e,t*.069,0,0,.0068,t>0?10660513:9598294),e.frame(t*.06,0,0,N(0,0,A*.5)).ring(0,0,0,.0051,.0051,.00165,"gilt",rn,12,5)}function H6(r){const e=r.frame(.043,-.09,.021,N(-.09));Ir(e,0,-.029,0,.0151,10006162);for(const t of[-1,1])e.ring(0,-.029+.0117*t,0,.009,.009,.0011,"gilt",11897169,17,6);for(let t=0;t<16;t++){const s=U*t/16;us(e,8,i=>{const o=.0122+.0046*k(A*i)+.003*i;return[o*k(s+.12*i),-.047-.074*i-.011*k(3*s)*i,o*T(s+.12*i)]},i=>V(.0029,43e-5,i),"silk",Z(12620603,.78+.31*H(k(123*t))),4)}}function O6(r,e){switch(e){case 5:r.piece("charm",U6);break;case 6:r.piece("head",W6);break;case 11:r.piece("tassel",H6);break;case 12:r.piece("charm",G6);break;default:return!1}return!0}const Io=9925971,N6=3680551;function Re(r,e,t,s,i,o,a=5){r.tube(Array.from({length:e+1},(n,c)=>t(c/e)),s,i,o,a)}function o0(r,e,t=.0029,s=11834475){r.ball(e.x,e.y,e.z,t,t,t,"gilt",s,6)}function Q6(r,e){const t=dt(e);r.piece("fore"+e,s=>{const i=(n,c,l=0)=>{const h=Math.pow(.5+.5*T(n),6),d=.0016*T(2*n+.9*c)+42e-5*k(16*n+3*c),f=.0426+.0123*c+d+l,p=.0166*M(.469,.961,T(n-1.95))*(1-c)**2;return y(t*f*T(n),-.249+.115*c+(.014*c-.012*(1-c))*h*.836+p,f*1.11*k(n))};for(const n of[.136,.838]){s.patch("leather",N6,36,4,(h,d,f)=>{const p=U*h;return f.copy(i(p,n+.172*(d-.5),-.0036+.0014*k(A*d)))});for(const h of[-2.89,2.94]){const d=i(h,n,-.0021);o0(s,d,.00351)}const c=i(A,n,-.0029),l=s.frame(c.x,c.y,c.z,N(.03,0,t*.093));for(const h of[-1,1])l.box(0,h*.011,0,.003,.003,.023,"gilt",Io),l.box(0,0,h*.011,.003,.024,.003,"gilt",Io);l.rod(y(0,-.001,0),y(-t*.001,.013,0),94e-5,.00116,"gilt",Io,5)}const o=(n,c)=>V(-2.33,2.33,n)*(.912+.088*k(A*c)),a=(n,c,l=0)=>i(o(n,c),c,l);s.patch("ironwork",6709083,34,15,(n,c,l)=>l.copy(a(n,c)),1,1,(n,c)=>.63+.23*M(0,.06,c)+.12*T(5.7*n+c));for(const n of[0,1]){const c=.053+.894*n;Re(s,31,h=>a(h,n),.0032,"ironwork",7694171),Re(s,31,h=>a(h,c,.001),.00106,"gilt",Io),Re(s,10,h=>a(n,h),.0026,"ironwork",5851970),Re(s,10,h=>a(.029+.942*n,h,54e-5),.00102,"gilt",Io);const l=n?.842:.144;for(let h=0;h<7;h++)o0(s,a(.067+.144*h,l),.00276,h%2?11440755:9864820);if(n)for(let h=0;h<3;h++){const d=.692-h*.021;Re(s,36,f=>a(f,d+.038*T(12.57*f),77e-5),.0011,"ironwork",h===1?3288107:9998732)}}for(const n of[-1,1]){const c=(l,h)=>{const d=9.6*l,f=.116*(1-l)+.019;return a(.5+n*(.104+f*T(d+.83)),.412+.039*n+f*1.12*k(d+.83),h)};Re(s,30,l=>c(l,32e-5),.00229,"ironwork",3156776),Re(s,30,l=>c(l,.00176),.00121,"gilt",10123861),Re(s,17,l=>a(.497+n*(.31-.16*l),.23+.32*l+.044*k(l*A*2),75e-5),.00141,"ironwork",10193526);for(const l of[.314,.543])o0(s,a(.091+(n+1)*.409,l),.0022)}o0(s,a(.5,.403),.0053,10384705)},s=>s.y<-.236?["hand"+e,.147*M(-.236,-.271,s.y)]:null)}function $6(r,e){const t=dt(e),s=oe(t>0?529:160);r.piece("shin"+e,i=>{const o=(c,l,h=0)=>{const d=-.341+.191*l+(.012*l-.007)*T(c*3),f=E((d+.448)/.316),p=.0521+.021*M(0,1,f)+.004*M(.91,.99,f)+h;return y(-p*k(c),d,-(p+.002)*T(c)+.008*(1-f))};for(const c of[.14,.518,.902]){i.patch("pelt",5585965,44,4,(d,f,p)=>{const u=U*d;return p.copy(o(u,c+.132*(f-.5),-.0024+.0012*k(A*f)))},1,.19,(d,f)=>.744+.217*k(A*f));for(const d of[-1,1])Re(i,23,f=>o(1.48+f*3.324,c+d*.052,-.001),.00119,"binding",8480596);for(const d of[2.01,2.31,2.7,3.15,3.51,3.93,4.31])o0(i,o(d,c,-.002),.00342);const l=o(A-t*.261,c),h=i.frame(l.x,l.y,l.z,-t*.261);for(const d of[-1,1])h.box(d*.012,0,0,.004,.032,.004,"gilt",Io),h.box(0,d*.015,0,.026,.0034,.004,"gilt",Io)}const a=(c,l)=>(c-.5)*3.665*(.958+.042*k(A*l)),n=(c,l,h=0)=>o(a(c,l),l,h);i.patch("pelt",4798764,32,9,(c,l,h)=>h.copy(n(c,l)));for(const c of[0,1])Re(i,28,l=>n(l,c),.0038,"pelt",4666928),Re(i,20,l=>n(c,l),.0042,"pelt",4404273),Re(i,20,l=>n(c===0?.014:.986,l,.00231),.00117,"binding",10585180);for(let c=0;c<4;c++){const l=c%2?8:7;for(let h=0;h<l;h++){const d=s(),f=s(),p=Z(d>.47?8809036:d>.12?8414799:6713696,.73+.381*f),u=(m,g,v=0)=>{const b=2*m-1,x=.5-.144*Math.pow(1-g,2)*b*b,w=.032+.936*(h+.5+x*b)/l,z=.048+.221*c+.25*g-.051*(1-b*b)*(1-g),S=.0031+.0058*(1-g)+.0025*T(A*(m-.5));return n(w,z,S+v)};i.patch("bronze",p,6,4,(m,g,v)=>v.copy(u(m,g)),.261,.31,(m,g)=>(.757+.239*k(A*m))*(1-.45*M(.64,.95,g)*(c===3?.18:1))),Re(i,6,m=>u(m,0),.00193,"ironwork",5785909,4),Re(i,6,m=>u(m,.064,4e-4),.00114,"gilt",10323815,4);for(const m of[.264,.741])o0(i,u(m,.558),.00243,11572069)}}for(const c of[0,1]){const l=(h,d)=>n(h,.9+.102*d,.0064+.0013*k(A*d));c||i.patch("bronze",7955281,32,5,(h,d,f)=>f.copy(l(h,d)),1,.317,(h,d)=>.74+.32*k(A*d)),Re(i,32,h=>l(h,c),.00223,"gilt",9664855)}for(let c=0;c<13;c++)o0(i,n(.039+.077*c,.951,.0078),.00248)},i=>i.y<-.33?["foot"+e,.248*M(-.331,-.449,i.y)]:null)}function I6(r,e){const t=dt(e),{outsole:s,vamp:i}=Gd(t),o=3425097,a=3484713,n=9005378;r.piece("foot"+e,c=>{const l=c.frame(0,0,0,-t*.031),h=(d,f,p=.0033)=>{const u=y();return i(d,f,u,p),u};l.patch("pelt",a,60,8,(d,f,p)=>{p.copy(s(d,.0019+.022*f,.00191+.0018*k(A*f)))},1,.135,(d,f)=>.416+.461*f+.073*k(18*f)),Re(l,60,d=>s(d,.019,.0035),.00261,"pelt",7691333),Re(l,60,d=>s(d,.012,.0036),.00196,"pelt",5653559);for(let d=0;d<57;d++){const f=s(d/57,.015,.0041),p=s((d+.59)/57,.0149,.0041);l.rod(f,p,91e-5,79e-5,"binding",10914920,4)}for(const d of[!0,!1]){const f=d?0:.5,p=d?.224:.191,u=(m,g,v=0)=>{const b=.381+.173*T(A*(m-.5)*2),x=d?.914-.324*M(.276,.51,H(m-.5)):b;return h(f+(m-.5)*p*2,.145+(x-.145)*g,.00447+v)};l.patch("pelt",o,31,13,(m,g,v)=>v.copy(u(m,g)),1,.51,(m,g)=>.586+.231*k(A*m)+.222*g),Re(l,34,m=>u(m,1),.00266,"leather",6640189),Re(l,34,m=>u(m,.88,4e-4),.00109,"gilt",n);for(const m of[0,1])Re(l,17,g=>u(m,g),.00234,"pelt",5653814)}for(let d=0;d<4;d++){const f=.254+d*.017,p=.923-.071*d,u=(m,g,v=0)=>{const b=.5+(m-.5)*(1-2*f),x=p-.23*(.5+.5*T(2*A*m))+(g-.5)*.051,w=.0046+.0019*k(A*g);return h(b,x,w+v)};l.patch("pelt",d%2?6047285:6835773,33,3,(m,g,v)=>v.copy(u(m,g)),1,.065),Re(l,32,m=>u(m,0),.00116,"binding",9861462),Re(l,32,m=>u(m,1),.00126,"pelt",3682087);for(const m of[.036,.964])o0(l,u(m,.5),.00325)}},c=>c.y>-.039?["shin"+e,.974*M(-.036,.011,c.y)]:null),r.piece("shin"+e,c=>{const l=(h,d,f=0)=>{const p=T(h),u=.0589-.0024*k(A*d)+.0013*T(3*h+8.4*d)+f;return y(u*k(h),-.44+.083*d+.0023*T(h+3*d),.007+.0016*d+(u+.0017)*p)};c.patch("pelt",o,42,13,(h,d,f)=>f.copy(l(U*h,d)),1,.37,(h,d)=>.698+.07*k(A*6*d+2*h)+.259*d);for(const h of[.147,.886]){c.patch("pelt",5323049,36,3,(p,u,m)=>m.copy(l(U*p,h+.174*(u-.5),.0026+.001*k(A*u))),1,.107);for(const p of[-1,1])Re(c,44,u=>l(U*u,h+p*.078,.0032),.00173,p===1?"gilt":"binding",p===1?9402195:3418145);for(let p=0;p<12;p++)o0(c,l(U*p/12,h,.00341),.00194);const d=l(1.37*t,h,.0038),f=c.frame(d.x,d.y,d.z,t*1.37);for(const p of[-1,1])f.box(p*.0092,0,0,.0027,.018,.0027,"gilt",n),f.box(0,p*.0092,0,.0211,.0027,.0027,"gilt",n)}for(const h of[-1,1]){const d=(f,p)=>{const u=1.86*A*f,m=1-f*.863;return l(t*1.596+h*(.213+.312*m*T(u+.836)),.479+.188*m*k(u+.836),p)};Re(c,24,f=>d(f,41e-5),.00274,"pelt",1778981),Re(c,24,f=>d(f,.00158),.00144,"gilt",10650967)}o0(c,l(t*1.602,.546,.0018),.0043)},c=>c.y<-.33?["foot"+e,.248*M(-.331,-.449,c.y)]:null)}function Y6(r){r.piece("body",o=>{const a=oe(4381),n=[];for(const h of[-1,1]){const d=h<0,f=Pd(h),p=(m,g,v=0)=>{const b=2*m-1,x=H(b),w=M(.684,1,x),z=M(.518,.013,x),S=(d?.979:.982)-(d?.44:.18)*z-.472*w,j=.167+.019*T(A*b),q=V(j,S,g),F=y();f(.5+.466*b*(1-.103*M(.469,.82,q)),q,F);const P=.917+.07*T(A*b*3.124+.26),D=.012+.012*(M(.97,.42,x)*M(.126,.434,q))*P+(d?.015*M(.82,.29,x)*M(.9,.549,q):0)+.002*k(g*21+m*13)+v;return F.x+=D*k(b*1.31)*h*(1-.32*q),F.z+=D*T(b*1.27)*h*(1-.21*w),F.y+=D*M(.678,.97,q)*.7,F};n.push(p);const u=(m,g,v=.002)=>p(m,g,v);o.patch("pelt",d?5849395:5258031,62,39,(m,g,v)=>v.copy(p(m,g)),1,1,(m,g)=>.624+.274*k(A*m)+.102*g+.044*T(16*m+3*g));for(const m of[0,1]){const g=(b,x)=>u(b,m,x),v=(b,x)=>u(m,b,x);for(const[b,x]of[[g,52],[v,24]])Re(o,x,w=>b(w,-.0014),.0051,"pelt",3746078),Re(o,x,w=>b(w,.0024),.0031,"pelt",8939339);Re(o,60,b=>u(b,m===1?.963:.042),.00123,"pelt",3023129);for(let b=0;b<76;b++){const x=m===1?.958:.047,w=u((b+.044)/76,x,.0031),z=u((b+.68)/76,x,.0031);o.rod(w,z,94e-5,81e-5,"binding",Z(9993310,.879+.263*a()),4)}}for(const m of[-1,1]){for(let g=0;g<3;g++){const v=.025+.149*g,b=(x,w,z=0)=>{const S=v+x*.146+.011*k(3.4*w+g),j=.086+.751*w,q=.0047*k(A*x)*k(A*w);return p(.5+m*S,j,.0022+z+q)};o.patch("pelt",Z(d?7098688:6046773,.889+.158*a()),11,21,(x,w,z)=>z.copy(b(x,w)),.36,.86,(x,w)=>(.637+.283*k(A*x)+.146*w)*(.778+.231*M(0,.165,w))),Re(o,24,x=>b(0,x),.0021,"pelt",4141094),Re(o,24,x=>b(1,x,66e-5),.00156,"pelt",8545098);for(const x of[.089,.913]){for(const w of[.079,.933])o0(o,b(x,w),.00326,10057034);for(let w=0;w<18;w++){const z=b(x,(w+.09)/18,91e-5),S=b(x,(w+.63)/18,91e-5);o.rod(z,S,69e-5,76e-5,"binding",Z(9993310,.69+.24*a()),3)}}}if(Re(o,16,g=>p(.5+m*.013,g),.00271,"pelt",3746078),!!d)for(let g=0;g<3;g++){const v=.207+.271*g,b=(x,w)=>p(.5+m*(.008+.073*x),v+(w-.5)*(.094-.029*x),.0116);if(o.patch("pelt",4009507,13,3,(x,w,z)=>z.copy(b(x,w))),o0(o,b(.826,.5),.00339),Re(o,8,x=>b(x,.098),.00102,"binding",9004616),Re(o,8,x=>b(x,.936),.00102,"binding",9004616),m===1){const x=p(.5,v,.017);o.rod(y(-.012,x.y,x.z),y(.012,x.y,x.z),.0034,.0027,"gilt",10651484,8),o.frame(0,x.y,x.z,N(0,.2,1.57)).ring(0,0,0,.0046,.0063,.00136,"ironwork",7429455,10,4)}}}}for(const h of[-1,1]){const d=(f,p,u=0)=>{const m=h*(.492+.182*f),g=n[0](.5-.5*m,.844,.0068),v=n[1](.5+.5*m,.843,.0068),b=g.lerp(v,p),x=k(A*p);return b.z+=(p-.5)*(.002+x*.021+u),b.y+=(.065-.009*f)*x+u,b.x+=h*.002*x,b};o.patch("pelt",5783858,9,24,(f,p,u)=>u.copy(d(f,p)),.12,.346,(f,p)=>.691+.243*k(A*f));for(const f of[0,1]){Re(o,22,p=>d(f,p),.00328,"pelt",4665635),Re(o,22,p=>d(.088+.824*f,p,.0013),.00103,"binding",9925714),Re(o,8,p=>d(p,f),.00247,"pelt",7491641);for(const p of[.236,.764])o0(o,d(p,.083+f*.834,.0032),.00348,8938565)}for(const f of[.249,.722]){const p=(u,m,g=0)=>{const v=.485*h,b=f+.143*(m-.5),x=n[0](.5-v,b,.006),w=n[1](.5+v,b,.006),z=x.lerp(w,u);return z.x+=h*(.011*k(A*u)+g),z};o.patch("pelt",3746078,14,4,(u,m,g)=>g.copy(p(u,m)),.142,.081);for(const u of[0,1])Re(o,14,m=>p(m,u,.0011),.00148,"pelt",8939339),o0(o,p(.103+u*.793,.5,.0027))}}const c=new Ft([y(.087,.306,-.138),y(.069,.285,-.161),y(.038,.244,-.176),y(.007,.204,-.186),y(-.031,.16,-.176),y(-.076,.118,-.157),y(-.121,.077,-.133),y(-.152,.034,-.087),y(-.169,-.002,-.014)]),l=(h,d,f=0)=>{const p=c.getPointAt(d),u=c.getTangentAt(d),m=y(-M(-.034,-.161,p.x),0,-1+M(-.123,-.012,p.z)),g=y().crossVectors(u,m).normalize(),v=y().crossVectors(g,u).normalize();return p.addScaledVector(g,.039*(h-.5)).addScaledVector(v,f+.0024*k(A*h))};o.patch("hide",16051950,9,53,(h,d,f)=>f.copy(l(h,d)),.16,.62,(h,d)=>.67+.261*k(A*h));for(const h of[.017,.983]){Re(o,52,f=>l(h,f),.00218,"pelt",5849138);const d=h<.5?.097:.903;for(let f=0;f<46;f++)o.rod(l(d,(f+.088)/46,.0011),l(d,(f+.736)/46,.0011),87e-5,81e-5,"binding",11239773,3)}for(const h of[.206,.798])for(const d of[.157,.768])o0(o,l(h,d),.00324,11374956)},o=>o.y<.107?["hip",.73*M(.107,0,o.y)]:[o.x<0?"capL":"capR",M(.081,.149,H(o.x))*M(.106,.177,o.y)])}function _6(r,e){if(e===7)Y6(r);else if(e===8)for(const t of r0)Q6(r,t);else if(e===9)for(const t of r0)$6(r,t);else if(e===10)for(const t of r0)I6(r,t);else return!1;return!0}const oh=new Map;function X6(r){if(r<5)return;const e=new sd("hero");if(!O6(e,r)&&!_6(e,r))return;const{g:t}=e.finish();return t.setAttribute("gesture",new Yt(new Float32Array(t.attributes.position.count*4),4)),t}function K6(r){const e=oh.get(r);if(e)return e;const t=X6(zt.findIndex(s=>s.name===r));if(t)return oh.set(r,t),t}class Z6{selected=[];parts=[];detail=[];level(e){for(let t=0;t<this.parts.length;t++){const s=this.parts[t];s?.visible&&(s.geometry=this.detail[t][e])}}swing=0;speed=0;lift=0;rise=0;pendant=!1;set(e,t){const{model:s}=e;for(let i=0;i<6;i++){if(this.selected[i]===t[i])continue;const o=this.selected[i]=t[i],a=K6(o);let n=this.parts[i];if(!a){n&&(n.visible=!1);continue}n||(n=this.parts[i]=new l3(a,e.mat),n.bind(s.skeleton,s.bindMatrix),n.boundingSphere=s.boundingSphere,n.layers.enable(1),s.add(n));const c=zt.findIndex(l=>l.name===o);this.detail[i]=Od(`kit${c}`,a),n.geometry=a,n.name=o,n.visible=!0}this.pendant=t[5]==="青崖佩"}move(e,t){const{charm:s}=e.b;if(s){if(!this.pendant||t<=0||t>.13)this.swing=this.speed=this.rise=this.lift=0;else{const i=e.walk,o=E(e.turnSpeed,-5,5),a=k(e.step*6.283),n=E(.047*o+i*(.206*a+.089*T(e.animTime*4.13)),-.491,.491),c=M(.18,.91,i)*(.106+.084*T(e.step*12.566)),l=e.mood==="dodge"?.469*k(e.phase*3.142):0,h=.051+c+l+.057*W(0,-e.fallSpeed),d=Math.ceil(t*112),f=t/d;for(let p=0;p<d;p++)this.speed=le(this.speed,(n-this.swing)*28,7.3,f),this.rise=le(this.rise,(h-this.lift)*18,9.7,f),this.swing=E(this.swing+this.speed*f,-.56,.56),this.lift=E(this.lift+this.rise*f,.019,.758)}s.rotation.set(this.lift,.558,this.swing,"YXZ")}}}const ki=1.47,Qd=2.946,ih=y(),Co=y(),ah=y(),J6=y(0,1,0),$d=r=>r?.0326:.0288;function em(r,e=!1){return r.socket("handL",y($d(e),-.082,.003))}class tm{kind;time=0;cooldown=0;fading=0;interrupted=!1;extent=0;from=[N(0),N(0),N(0)];drawn=0;read=0;toss=0;get active(){return this.kind!==void 0&&!this.interrupted}get holding(){return this.active&&this.time>=ki&&this.time<Qd}reset(){this.kind=void 0,this.cooldown=this.fading=this.time=this.extent=this.read=this.toss=0,this.interrupted=!1,this.drawn=0}observe(e,t,s){if(this.cooldown-=t,this.kind&&(s<=0&&(this.interrupted=!0),this.interrupted?this.fading+=t:this.time+=t,(this.fading>.206||this.time>4.31)&&(this.kind=void 0,this.extent=this.read=this.toss=0)),this.kind||this.cooldown>0||s<3.31||e.zone!=="surface")return;this.cooldown=1.33;const i=e.actor;Co.copy(i.pos),Co.y+=1.63;const o=e.world.c,n=e.weather>.32||e.snow>.33?5.7:1.63;if(o.cameraDistance(Co,J6,n)<n-.15)return;Co.y-=.261;const c=ah.set(-.478,0,-.879).applyQuaternion(i.model.quaternion);o.cameraDistance(Co,c,.865)<.78||(this.kind=e.weather>.32?"rain":e.snow>.33?"snow":e.fx.leaves.invite(),this.kind&&(this.time=this.fading=0,this.interrupted=!1,this.drawn=0,this.cooldown=26.7+3.7*T(i.animTime)))}begin(e){if(!this.kind)return;e||(this.interrupted=!0);const t=this.time,s=M(.204,0,this.fading);this.extent=M(.252,1.24,t)*M(3.997,3.173,t)*s,this.read=M(1.671,2.535,t)*M(3.382,2.622,t),this.toss=M(2.734,3.02,t)*M(3.602,3.06,t)}aim(e,t){if(!this.active)return;const s=this.time,i=M(.67,1.426,s),o=M(2.865,3.522,s),a=M(0,.272,s)*M(4.294,3.608,s),n=this.kind==="rain"?.041:.124,c=.312+.113*k(4.54*s)*(1-i)-.109*M(1.818,2.51,s)-n*o,l=V(.37,-.449,i)+.047*this.read+.229*o;return[V(e,c,a),V(t,l,a)]}torso(e){if(!this.extent)return;const{body:t,head:s}=e.b;t.rotation.y-=.159*this.extent,t.rotation.z+=.036*this.extent,t.rotation.x-=(.036+.075*this.read)*this.extent,s.rotation.y+=.122*this.extent,s.rotation.z-=.093*this.read*this.extent,s.rotation.x-=.067*this.extent}arm(e){if(!this.extent)return;const{upperL:t,foreL:s,handL:i}=e.b;if(this.interrupted){if(this.drawn&&!e.airborne&&e.mood==="idle"){const w=M(.193,0,this.fading);t.quaternion.slerp(this.from[0],w),t.quaternion.premultiply(N(0,0,-.279*k(A*w)*this.drawn)),s.quaternion.slerp(this.from[1],w),i.quaternion.slerp(this.from[2],w)}return}const o=this.time,a=this.read,n=this.toss,c=M(.31,1.223,o),l=M(3.04,3.959,o),h=this.extent,d=.026*M(1.413,1.692,o)*M(2.02,1.699,o);Co.set(-.221+.078*a-.098*(1-c+l)-.117*n,1.325+.088*a-.26*(1-c+l)+.052*n-d+.008*k(4.31*o),-.516+.122*a+.197*(1-c+l)-.054*n);const f=-.169-.31*a+.197*n,p=1.57+.157*a-.081*(1-c)+.164*n-.323*l,u=1.516-.113*a-.591*(1-c)-.223*n-.895*l,m=N(p,f).multiply(N(0,u));ih.copy(Co).sub(ah.set($d(this.kind==="peach"),-.082,.003).applyQuaternion(m)),tn(e,!1,ih,m,h,.195);const g=e.b.handL.quaternion,v=e.b.foreL.quaternion,b=Ue(2*Math.atan2(g.y,g.w)),x=N(0,E(b,-2.165,2.165)*.88*h);v.multiply(x),g.premultiply(x.invert()),this.from[0].copy(t.quaternion),this.from[1].copy(s.quaternion),this.from[2].copy(i.quaternion),this.drawn=h,e.b.upperR.rotation.x-=h*(.128+.052*a),e.b.foreR.rotation.x+=.101*h}expression(e){if(!this.extent)return;const t=e.mat.uniforms,s=this.time,i=this.extent;t.uGrasp.value.y=V(t.uGrasp.value.y,.247+.088*this.read,i),t.uPresent.value.y=i*(.634-.203*this.read+.036*k(3.82*s)),t.uFace.value.x+=i*(.043+.063*this.read),t.uFace.value.z+=i*(.157-.256*this.read),t.uBlink.value=W(t.uBlink.value,i*.91*M(1.64,1.705,s)*M(1.827,1.725,s))}}const Jn=y(),Zs=y();class sm{palm=new tm;watching;seen=0;wait=0;check=0;observed=!1;active=!1;attention=0;neck=0;gaze=0;elevation=0;eyes=0;glanceY=0;eyesY=0;loose=0;support=0;elapsed=0;side=1;age=0;reset(){this.palm.reset(),this.observed=this.active=!1,this.watching=void 0,this.seen=this.wait=this.check=this.attention=this.eyes=this.eyesY=0,this.neck=this.gaze=this.glanceY=this.elevation=this.loose=this.support=0,this.elapsed=this.age=0,this.side=1}person(e){if(e.zone!=="surface")return;const t=e.actor;let s=4.42,i;Jn.copy(t.pos),Jn.y+=1.64;for(const{a:o}of e.people.all){if(!o.model.visible||o.opacity<.6)continue;Zs.copy(o.pos).sub(Jn),Zs.y+=1.62*o.model.scale.y;const a=Zs.length();if(a<.39||a>3.72||H(Zs.y)>1.28)continue;const n=H(Ue(Oe(Zs.x,-Zs.z)-t.yaw)),c=a+.83*n-(o===this.watching?.71:0);c>=s||n>1.33||(Zs.multiplyScalar(1/a),!(e.world.c.cameraDistance(Jn,Zs,a)<a-.27)&&(i=o,s=c))}return i}exhibit(e,t){this.observed=!0,this.age+=e;const s=this.age,i=-.29*E(t,-1,1)*M(1.67,.88,H(t))+.096*k(s*.695+.1)*k(s*.45);this.attention=1,this.eyes=le(this.eyes,i,13,e),this.neck=le(this.neck,this.eyes*.64,6,e),this.glanceY=.019*k(s*.563+.23),this.eyesY=this.glanceY+.021*T(s*1.14),this.elevation=.83*this.glanceY}observe(e,t){const{actor:s,battle:i,camera:o}=e;this.observed=!0;const a=!i.threatened&&!i.lock&&!i.current&&!s.sword&&!s.armed&&!s.airborne,n=a&&s.speed<2.34;if(this.check-=t,this.wait-=t,this.age+=t,!n||this.check<=0){this.check=n?.16:0;const g=n&&this.wait<=0?this.person(e):void 0;g!==this.watching&&(this.watching=g,this.seen=0)}const c=this.watching,l=Ue(o.heading-s.yaw);let h=-E(.62*l,-.787,.787)*M(2.67,1.56,H(l)),d=E(o.pitch*.48,-.31,.258)*M(2.48,1.44,H(l));const f=this.age,p=M(.042,.22,H(k(.97*f)))*M(.15,.51,k(f*.67-.8));if(h+=.157*p*k(.97*f)*M(.92,.215,H(l)),d+=.041*T(1.45*f+.1)*p,c){this.seen+=t;const g=c.pos,v=g.x-s.pos.x,b=g.z-s.pos.z,x=Ue(Oe(v,-b)-s.yaw),w=Oe(g.y-s.pos.y+1.63*(c.model.scale.y-1)-.025,ae(v,b)),z=M(1.64,1.12,H(x))*M(2.23,1.64,this.seen);h=V(h,-E(x,-1.08,1.08),z),d=V(d,E(w,-.37,.29),z),this.seen>2.24&&(this.wait=4.85+k(f*.37),this.watching=void 0)}this.palm.observe(e,t,a?this.elapsed:0);const u=this.palm.aim(h,d);u&&(h=u[0],d=u[1]);const m=a?M(3.21,.115,s.speed):0;this.attention=le(this.attention,m,a?8:22,t),this.eyes=le(this.eyes,h,25,t),this.eyesY=le(this.eyesY,d,26,t),this.gaze=le(this.gaze,this.eyes,8.35,t),this.neck=le(this.neck,.81*this.gaze,12.56,t),this.glanceY=le(this.glanceY,this.eyesY,9,t),this.elevation=le(this.elevation,.88*this.glanceY,11,t)}begin(e,t){if(this.active=this.observed&&t>0,this.observed=!1,!this.active){this.age&&this.reset();return}const s=e.mood==="idle"&&!e.airborne&&!e.armed&&!e.sword&&!e.guard;s||(this.attention=0);const i=s&&!e.intent&&e.speed<.095;this.palm.begin(i),i?this.elapsed+=t:(this.elapsed=0,e.speed>.91&&(this.side=e.movement.progress<.5?1:-1));const o=this.elapsed,a=this.side*Math.tanh(3.7*T(.618*o-.53+.46*k(.534*o)));this.support=le(this.support,a,3.36,t),this.loose=le(this.loose,M(.134,.705,o),i?5.51:14.2,t),s||(this.loose=0)}posture(e){if(!this.active)return;const{b:t,animTime:s}=e,i=this.loose,o=i*this.support,a=this.neck*this.attention,n=this.elevation*this.attention,c=k(s*2.14+.205*k(s*.76));t.hip.position.x+=.042*o,t.hip.position.y-=i*(.0105+.0016*c),t.hip.position.z+=.006*o,t.hip.rotation.y-=.066*o-.046*a,t.hip.rotation.z+=.061*o,t.body.rotation.x+=.13*n+i*(.019+.014*c),t.body.rotation.y+=.119*a+.105*o,t.body.rotation.z-=.091*o+.019*a,t.neck.rotation.x+=.31*n-.009*i*c,t.neck.rotation.y+=.323*a,t.neck.rotation.z+=.008*a+.021*o,t.head.rotation.x+=.56*n+i*(-.034+.009*k(s*1.59)),t.head.rotation.y+=.512*a-.039*o,t.head.rotation.z+=.019*a-.017*o,this.palm.torso(e)}arms(e){if(!this.active)return;if(this.loose<.001){this.palm.arm(e);return}const{b:t,animTime:s}=e,i=this.loose,o=this.support;for(const a of[-1,1]){const n=a===1?"R":"L",c=.5+.5*a*o,l=.031*k(s*1.59+a*.71)+.014*T(s*2.371-.56*a),h=t[`upper${n}`],d=t[`fore${n}`],f=t[`hand${n}`];h.rotation.x+=i*(.002-.077*c+.067*o*a+l),h.rotation.y+=i*a*(.093+c*.109),h.rotation.z-=i*a*(.019-.043*c)-i*.011*o,d.rotation.x+=i*(.031+.169*c-.019*T(s*1.62+a)),d.rotation.z-=i*a*(.012-.033*c),f.rotation.x+=i*(.022-.094*c),f.rotation.y+=i*a*(.071-.232*c),f.rotation.z+=i*a*(.043+.093*c)}this.palm.arm(e)}expression(e){if(!this.active)return;const t=e.mat.uniforms,s=t.uFocus.value,i=this.age,o=this.attention,a=E((this.eyes-this.neck)*.042,-.012,.012),n=E((this.eyesY-this.elevation)*.038,-.008,.008);s.x=V(s.x,a+.081*s.x,o*.865),s.y=V(s.y,n+.086*s.y,o*.865),t.uGrasp.value.x+=this.loose*(.084+.064*this.support+.023*k(1.314*i)),t.uGrasp.value.y+=this.loose*(.112-.073*this.support+.027*T(1.11*i)),this.palm.expression(e)}}const zr={walk:1.46,jog:3.64,sprint:6.75},om=.896,Id=3.84,Aa=6.99,Ba=18.41,er=[[0,.884,-.261,.18,.27,.66,.22],[.102,.939,-.362,.37,.78,1.19,.33],[.241,.966,-.336,.41,1.12,1.59,.49],[.415,.946,-.286,.31,.87,1.47,.77],[.566,.919,-.282,.16,.56,1.06,.94],[.691,.921,-.235,.041,.13,.67,1.03],[.822,.947,-.166,-.081,-.276,.45,.98],[.926,.935,-.132,-.119,-.44,.42,.723],[1,.899,-.177,-.106,-.49,.44,.52]],im=[[0,.184,-.061,-.511,.11],[.113,.369,.136,-.727,.122],[.28,.506,.22,-.599,.139],[.446,.552,.253,-.46,.165],[.581,.493,.321,-.301,.166],[.736,.364,.398,-.157,.12],[.862,.198,.33,.021,.086],[.961,.112,.277,.057,.063],[1,.105,.249,.057,.061]],am=[[0,.147,-.244,-.551,.104],[.111,.195,-.407,-.899,.114],[.269,.341,-.476,-1.177,.143],[.472,.476,-.387,-1.283,.169],[.615,.415,-.382,-1.162,.171],[.75,.356,-.408,-.938,.144],[.891,.295,-.445,-.824,.116],[1,.29,-.413,-.749,.093]],nm=[[0,.357],[.053,1],[.098,.807],[.178,.21],[.269,0]],Yd=y(1,0,0),W0=()=>new Ae,_d=(r,e)=>W0().setFromAxisAngle(r,e),rm=new Os,U0=(r,e,t)=>W0().setFromEuler(rm.set(r,e,t,"YXZ")),nh=new Set(["light","reverse","finish","heavy","lunge","wheel","burst","riposte"]),Xd=[[0,.948,-.04,0,0,0,0],[.053,.854,-.216,-.082,.046,-.053,.009],[.105,.719,-.591,-.235,.14,-.034,.082],[.201,.682,-.879,-.346,.176,.037,.335],[.285,.732,-.87,-.421,.143,.052,.623],[.384,.699,-.8,-.316,.121,.061,.864],[.476,.622,-.686,-.063,.189,.07,.974],[.545,.597,-.607,.21,.135,.084,1],[.641,.656,-.492,.316,.083,.076,1],[.756,.816,-.291,.224,.022,.032,1],[.911,.944,-.063,.069,-.019,-.011,1],[1,.949,-.039,0,0,0,1]],al=r=>Id*Je(Xd,r,6),cm=[[0,-.076,0,0,.076,0,0,.144],[.066,.124,.051,-.228,-.181,0,-.093,.21],[.145,.366,.17,-.219,-.561,0,-.904,.176],[.239,.585,.238,.048,-.736,.059,-1.072,.145],[.326,.573,.17,.201,-.719,.161,-1.27,.144],[.404,.453,.055,.085,-.605,.211,-.99,.168],[.479,.342,0,.001,-.397,.049,-.8,.229],[.548,.29,0,0,-.48,0,-.611,.241],[.654,.239,0,0,-.423,0,-.377,.222],[.766,.186,0,0,-.244,.095,-.447,.197],[.904,.089,.011,.061,.035,.018,-.073,.161],[1,-.076,0,0,.076,0,0,.144]],lm=[[0,-.062,0,0,.062,0,0,.147],[.075,-.133,.01,-.088,.174,0,.137,.169],[.17,-.227,.172,-.519,.394,.023,.176,.197],[.287,-.325,.213,-.678,.491,.135,.235,.214],[.403,-.34,.065,-.625,.372,.122,.182,.193],[.492,-.223,0,-.34,.489,.032,.166,.188],[.589,-.201,0,-.204,.42,0,.135,.211],[.744,-.121,0,-.052,.248,.045,.09,.184],[.887,-.057,.032,.074,.114,0,.053,.153],[1,-.062,0,0,.062,0,0,.147]],hm=[[0,-.14,.23,.26,-.13,.22,.24],[.069,.247,.21,.779,-.37,.44,.564],[.141,1.092,.12,1.378,-.581,.43,.616],[.241,1.362,.126,1.154,-.762,.351,.383],[.385,1.127,.18,1.326,-.793,.443,.38],[.514,.682,.36,1.29,-.51,.571,.43],[.679,.253,.29,.949,-.367,.432,.394],[.879,-.33,.243,.246,-.061,.24,.436],[1,-.14,.23,.26,-.13,.22,.24]],nl=ae(.43,.019),Kd=ae(.424,.019),Zd=nl+Kd-47e-5,dm=_d(Yd,-Math.atan2(.019,.43)),fm=_d(Yd,Math.atan2(.019,.424)),pm=new Tt,rl=y(),N1=y(),cl=y(),ps=y(),Q1=y(),mo=y(),$1=y(),Sr=W0(),I1=W0(),Y1=W0();function rh(r,e,t){return N1.subVectors(e,t).normalize(),cl.crossVectors(rl,N1).normalize(),r.setFromRotationMatrix(pm.makeBasis(rl,N1,cl))}function ch(r){const e=1-2*(r.x*r.x+r.z*r.z),t=2*(r.y*r.z-r.w*r.x);return W(.102*e-.066*t,.103*e+.079*t,.101*e+.151*t,.094*e+.181*t,.091*e+.192*t)}class Ki{constructor(e,t=dt(e)){this.s=e,this.d=t}s;d;goal=y();orient=W0();pole=y();level=0;on=!1;wx=0;wz=0;lockYaw=0;lockAngle=0;stepWeight=0;phase=0;toe=0;planted=!1;reset(){this.stepWeight=this.level=0,this.on=!1,this.planted=!1}solve(e,t){const s=this.s,i=e[`thigh${s}`],o=e[`shin${s}`],a=e[`foot${s}`];mo.copy(i.position).applyQuaternion(e.hip.quaternion).add(e.hip.position),ps.subVectors(this.goal,mo);const n=E(ps.length(),.156,Zd);ps.normalize(),Q1.copy(this.pole).addScaledVector(ps,-this.pole.dot(ps)).normalize(),rl.crossVectors(ps,Q1).normalize();const c=(n*n+nl**2-Kd**2)/(2*n),l=tt(W(0,nl**2-c*c));$1.copy(mo).addScaledVector(ps,c).addScaledVector(Q1,l),rh(Sr,mo,$1).multiply(dm),rh(I1,$1,this.goal).multiply(fm),i.quaternion.slerp(Y1.copy(e.hip.quaternion).invert().multiply(Sr),t),o.quaternion.slerp(Y1.copy(Sr).invert().multiply(I1),t),a.quaternion.slerp(Y1.copy(I1).invert().multiply(this.orient),t)}}const um=[[0,0,0,-.85],[.114,-.051,.04,-.938],[.278,.095,.06,-.633],[.487,.436,.057,-.194],[.69,.813,.053,.021],[.859,1.012,.032,.239],[1,1,0,.225]],mm=[[0,0,0,-.959],[.139,-.161,.129,-1.196],[.302,-.113,.244,-1.14],[.464,.173,.252,-.758],[.623,.555,.192,-.394],[.807,.983,.142,-.128],[.919,1.103,.068,.094],[1,1,0,.076]],gm=[[0,0,0,-1.1],[.13,-.18,.171,-1.31],[.295,-.109,.337,-1.11],[.498,.273,.325,-.751],[.666,.731,.276,-.461],[.818,1.216,.21,-.111],[.927,1.169,.094,-.043],[1,1,0,-.052]];function vm(r,e,t,s,i,o,a,n){const{d:c}=o,l=m0(1+e+(c>0?0:.5)),h=V(V(.614,.309,t),.206,s),d=E((l-h)/(1-h)),f=d>0,p=l/h,u=n*h,m=V(.432,.342,t)-.026*s,g=ue=>V(V(Je(um,d,ue),Je(mm,d,ue),t),Je(gm,d,ue),s),v=g(1);let b=f?m-1+v:m-p,x=f?g(3):V(V(.225,.076,t),-.052,s)*M(.29,0,p)-V(V(.85,.959,t),1.1,s)*M(V(.65,.43,t),1,p);const w=ee(1,H(r.dirX)),z=r.dirX,S=r.dirZ;o.stepWeight=le(o.stepWeight,M(.038,.324,r.speed),7.2,i);const j=W(r.walk,o.stepWeight),q=.135+a*.101,F=.083-.032*t-.007*s+.038*w+.096*a,P=k(d*A)*(.027+w*.052),L=u*j,D=b*L;let R=c*V(q,F+P,j)+z*D,B=c*(.061+.134*a)*(1-j)-S*D;const O=g(2)*j,Q=k(r.yaw),$=T(r.yaw),_=!f&&j>.24&&!r.airborne;let C=-c*(.104+.14*a)-.47*z*(.72+.28*S)*j;const G=o.on&&_,I=r.pos.x+$*R-Q*B,Y=r.pos.z+Q*R+$*B;if(G){const ue=o.wx-I,he=o.wz-Y,ge=ae(ue,he),ye=(1-M(.282,.512,ge))*M(.122,.276,j)*M(1.07,.895,p);R+=(ue*$+he*Q)*ye,B+=(he*$-ue*Q)*ye,C+=E(Ue(o.lockAngle+r.yaw-o.lockYaw-C),-.893,.893)*ye}const J=_&&!o.on&&(r.drive<-.2?l>h*.36:l<h*.64);_&&!G&&(o.wx=I,o.wz=Y,o.lockYaw=r.yaw,o.lockAngle=C),o.planted=J,o.on=_,o.phase=l,x*=j*(1-w*.61);const K=x>0?.064:-.182,X=.102*k(x)+K*(1-T(x));R+=X*k(C),B+=X*T(C);const ie=r.floor;let se=0,te=0;if(ie){const ue=r.pos.x+$*R-Q*B,he=r.pos.z+Q*R+$*B,ge=r.yaw-C,xe=k(ge),ye=T(ge),fe=ie(ue,he)-r.pos.y,pe=E(ie(ue+xe*.181,he-ye*.181)-r.pos.y,-.24,.32),Ve=E(ie(ue-xe*.071,he+ye*.071)-r.pos.y,-.24,.32),De=E(W(fe,pe*.28+Ve*.72),-.235,.27);o.level=i===0?De:le(o.level,De,f?20:48,i),se=E(Math.atan2(pe-Ve,.252),-.41,.43),te=E((ie(ue+ye*.056,he+xe*.056)-ie(ue-ye*.056,he-xe*.056))*7,-.29,.29)}const re=1-.76*k(d*A),ce=.105*T(x)+K*k(x)+O+o.level+.012*j*k(d*A);o.toe=x,o.goal.set(R,ce,B),o.orient.copy(U0(x+se*re,C,te*re)),o.pole.set(c*(.154+.25*a)+z*.65,-.02,-1).normalize()}const lh=(r,e,t)=>V(V(1.548*E(.19+.81*r/zr.walk,.24,1),2.38,e),3.68,t),bm=[[0,.918],[.091,.913],[.268,.95],[.372,.944],[.5,.918]],ym=[[0,.917],[.113,.863],[.238,.917],[.356,.962],[.5,.917]],xm=[[0,.901],[.087,.834],[.205,.893],[.338,.972],[.5,.901]],hh=[[0,-.96],[.065,-1],[.174,-.58],[.287,.19],[.418,.862],[.532,1],[.66,.62],[.812,-.21],[1,-.96]];class wm{repose=new sm;feet=[new Ki("L"),new Ki("R")];last=y(1e4);startYaw=0;cycle=.14;gait=0;run=0;lateral=0;lean=0;lastSpeed=0;kick=0;flight=0;coasting=0;braking=!1;stopFirst=0;plantedPos=[y(),y()];plantedRot=[W0(),W0()];brakingPos=y();previous="idle";previousTime=0;store=[];blend=0;transition=0;footTick=0;contacts=[];endYaw=0;evadeYaw=0;evadeFacing=0;evadeLead=1;get progress(){return this.cycle}contact(){return this.contacts.shift()}reset(){this.repose.reset(),this.feet.forEach(e=>e.reset()),this.contacts.length=0,this.last.set(1e4,0,0),this.cycle=.14,this.pivotShift=this.yawRate=this.windup=this.duration=0,this.turnClock=1,this.kick=this.run=this.gait=this.lateral=this.lean=this.flight=this.footTick=0,this.landingForce=this.descent=0,this.landingTime=1,this.leadLeg=-1,this.cutRange=0,this.cutIn[0].set(-.164,.105,-.124),this.cutIn[1].set(.164,.105,.124),this.braking=!1,this.lastSpeed=this.blend=this.coasting=this.transition=0,this.previous="idle",this.previousTime=0,this.store.length=0}beginEvade(e,t,s,i){this.startYaw=e,this.evadeYaw=t,this.evadeFacing=s,this.endYaw=s,this.evadeLead=i,this.feet.forEach(o=>o.reset()),this.contacts.length=0,this.previousTime=2}facing(e){return this.startYaw+Ue(this.endYaw-this.startYaw)*M(0,.192,e)}brace(e,t){const s=e.b.hip;let i=s.position.y;for(const o of this.feet){const a=mo.set(o.d*.104,-.013,0).applyQuaternion(s.quaternion),n=o.goal.x-s.position.x-a.x,c=o.goal.z-s.position.z-a.z,l=o.goal.y+tt(W(.045,Zd**2-n*n-c*c))-a.y;(o.on||o.toe>-.57)&&(i=ee(i,l))}s.position.y=V(s.position.y,W(i,s.position.y-.162),t);for(const o of this.feet)o.solve(e.b,t)}stop(e,t,s){if(!this.braking)return;const i=k(e.yaw),o=T(e.yaw),a=e.pos.x-this.brakingPos.x,n=e.pos.z-this.brakingPos.z;for(let c=0;c<2;c++){const l=this.feet[c],h=l.d,d=c===this.stopFirst,f=d?E(this.coasting/.161):E((this.coasting-.142)/.166),p=M(0,1,f),u=this.plantedPos[c],m=h*(.135+s*.101),g=h*(.061+.134*s),v=e.pos.x+o*m-i*g,b=e.pos.z+i*m+o*g,x=e.floor?E(e.floor(v,b)-e.pos.y,-.24,.246):0,w=ae(m-u.x,g-u.z),z=k(f*A)*E(w*.36,.026,.104);l.goal.set(V(u.x-a*o-n*i,m,p),V(u.y-e.pos.y+this.brakingPos.y,.105+x,p)+z,V(u.z+a*i-n*o,g,p)),l.orient.copy(this.plantedRot[c]).slerp(U0(0,-h*(.104+.14*s),0),p),l.on=f<.01,l.planted=!1,l.toe=0,f===1&&this.coasting-t<(d?.161:.308)&&w>.131&&this.footTick<=0&&(this.contacts.push(l.s),this.footTick=.121)}this.coasting>.315&&(this.braking=!1)}yawRate=0;windup=0;turnClock=1;duration=0;pivot=1;contactPhase=0;startPhase=0;shoulderPhase=0;incoming=0;pivotShift=0;beforeYaw=0;stepOrigin=[y(),y()];stepRot=[W0(),W0()];pivotGap=0;heelPivot=!1;hipStart=.945;pivotTime=0;pivotPoint=y();steer(e,t,s,i){let o=Ue(t-e.yaw);if(H(o)>3.07){if(H(this.yawRate)>.62)o*this.yawRate<0&&(o-=U*Math.sign(o));else if(H(o)>3.122&&!s&&e.speed>.34&&!e.airborne&&e.mood==="idle"){e.b.footL.getWorldPosition(mo),e.b.footR.getWorldPosition(ps);const p=ps.sub(mo),u=p.z*T(e.yaw)-p.x*k(e.yaw);H(u)>.069&&u*o<0&&(o-=U*Math.sign(o))}}const a=H(o),n=s?17.7:e.airborne?10.6:14.8,c=s?24:e.airborne?12:17.9,l=s?72:53,h=E(o*c,-n,n),d=o*this.yawRate<=0?0:this.yawRate,f=h*i+(d-h)*(1-Math.exp(-l*i))/l;if(this.yawRate=H(f)>=a?0:le(d,h,l,i),!e.airborne&&e.mood==="idle"&&a>.927&&(this.turnClock>=this.duration||this.turnClock>.065&&o*this.windup<0)){const p=M(2.56,6.7,e.speed),u=M(.917,3.14,a);this.duration=V(.156+.071*u,.099+.08*u*u,p),this.hipStart=e.b.hip.position.y,this.turnClock=0,this.beforeYaw=e.yaw,this.windup=o;for(let F=0;F<2;F++){const P=e.b["foot"+this.feet[F].s];P.getWorldPosition(this.stepOrigin[F]),P.getWorldQuaternion(this.stepRot[F])}const[m,g]=this.feet,v=m.phase>.64&&m.phase>=g.phase,b=!m.on&&!g.on;this.pivot=m.on!==g.on?m.on?0:1:b&&e.speed>1.64?v?0:1:H(this.stepOrigin[0].y-this.stepOrigin[1].y)>.023?this.stepOrigin[0].y<this.stepOrigin[1].y?0:1:o>0?0:1;const x=this.stepOrigin[this.pivot],w=this.stepRot[this.pivot],z=e.floor?.(x.x,x.z)??e.pos.y;this.pivotGap=E(x.y-ch(w)-z,0,.29);const S=k(e.yaw)*(x.x-e.pos.x)-T(e.yaw)*(x.z-e.pos.z);if(this.heelPivot=this.pivotGap<.067&&S>.13&&this.feet[this.pivot].toe>-.017,this.pivotTime=E(.011+this.pivotGap*.309,.012,.067),this.pivotPoint.copy(x),this.pivotGap>.012){const F=M(.012,.128,this.pivotGap),P=this.feet[this.pivot].d,L=M(0,1,P*o),D=E(.059*e.speed,.104,.292)*(1-.55*L),R=P*(.099+.054*L);this.pivotPoint.x=V(x.x,e.pos.x+D*k(e.yaw)+R*T(e.yaw),F),this.pivotPoint.z=V(x.z,e.pos.z-D*T(e.yaw)+R*k(e.yaw),F)}const j=this.pivot===0?.5:0;this.contactPhase=j+.5;const q=m0(this.cycle-j+1);this.startPhase=j+E(q>.5?q-1:q,-.04,.257),this.incoming=this.cycle,this.shoulderPhase=j+(q>.861?q-1:q)}return e.yaw+Math.sign(o)*ee(a,H(f))}pivotStep(e,t){const{yaw:s}=e,i=t.s==="L"?0:1,o=this.pivot===i,a=this.stepOrigin[i],n=Ue(s-this.beforeYaw),c=o?M(0,this.pivotTime,this.turnClock):0,l=V(a.x,this.pivotPoint.x,c)-e.pos.x,h=V(a.z,this.pivotPoint.z,c)-e.pos.z,d=l*T(s)+h*k(s),f=h*T(s)-l*k(s),p=this.turnClock/this.duration,u=E((this.pivotTime+.0334)/this.duration,.449,.711),m=o?W(M(u,1.22,p),M(.382,.659,ae(l,h))*M(u,.961,p)):M(0,1,p);if(m>=1)return;const g=k(A*m),v=Sr.copy(U0(0,s,0)).multiply(this.stepRot[i]),b=E(H(n)*.46,0,.54),x=o&&this.heelPivot,w=o?M(.16,.87,H(n))*b*(1-m)*(x?-.29:1):0,z=n-E(n,-.641,.641),S=x?.065:-.154,j=mo.set(0,-.101,S).applyQuaternion(v);v.premultiply(U0(0,-z,0)).multiply(U0(-w,0,0)),j.sub(cl.set(0,-.101,S).applyQuaternion(v)),j.add(ps.set(d,a.y-e.pos.y,f));const q=t.d*j.x;if(q<.039&&(j.x+=t.d*(.039-q)*M(.22,.91,H(n))*M(.01,.42,m)),!o){const F=E(this.windup-n,-A,A),P=1-M(.48,.982,p),L=E(.297+(this.duration-this.turnClock)*W(1.6,e.speed),.2,1.04),D=t.d*(.064+.041*(1-this.gait)),R=k(F)*L+D*T(F),B=D*k(F)-L*T(F);t.goal.x=V(t.goal.x,R,P),t.goal.z=V(t.goal.z,B,P),t.goal.y=V(t.goal.y,.126+.045*k(A*p),P),t.orient.slerp(U0(-.137,-.39*F-.105*t.d,0),P)}if(t.goal.lerp(j,1-m),o){const F=e.floor?E(e.floor(e.pos.x+l,e.pos.z+h)-e.pos.y,-.216,.224):0,P=ch(v)+F+.002+this.pivotGap*(1-c);t.goal.y=V(P,t.goal.y,m)}t.goal.y+=g*(o?.036:.084),t.goal.x+=g*.048*t.d,t.orient.slerp(v,1-m),t.toe=-w,t.planted=!1,t.on=o&&m===0&&c>=.999}separateSteps(e,t){const s=this.feet[this.pivot],i=this.feet[1-this.pivot],o=s.goal.x*s.d,a=i.d,n=.148+.026*k(A*e),c=E(n-o,.056,.345),l=a*i.goal.x,h=M(0,.238,e)*M(1,.834,e),d=W(0,c-l),f=s.d*E(o-.069,-.116,0)*h*.67;this.pivotShift+=E(f-this.pivotShift,-1.02*t,1.02*t),d>0&&(i.goal.x+=a*d*h,i.goal.y+=ee(.034,d*.14)*h);for(const p of this.feet){const u=W(0,.076-p.goal.x*p.d);p.pole.x=V(p.pole.x,p.d*(.216+ee(.625,2.06*u)),h),p.pole.normalize()}}sway(e,t,s,i){const{b:o,speed:a,animTime:n,turnSpeed:c}=e,l=e.walk,h=this.turnClock/W(.001,this.duration),d=h<1?m0(V(this.shoulderPhase,this.contactPhase,h)):this.cycle,f=this.gait,p=this.run,u=lh(a,f,p),m=m0(d*2)*.5,g=T(d*U),v=k(d*U+.289),b=k(n*2.38),x=l*(1-i*.72),w=h,z=w<1.23,S=z?k(A*E(w/1.23)):0,j=E(this.windup/A,-1,1)*S,q=z?1:e.dirZ*(e.drive<-.2?-1:1),F=e.dirX,P=.962+.003*b-.069*s-.045*i,L=V(V(Je(bm,m,1),Je(ym,m,1),f),Je(xm,m,1),p),D=l*(.154-.043*f)*T(d*U+.211)*q-s*.123-.16*F*l,R=l*v*(.042-.026*f),B=l*k(d*U+.517)*(.043+.003*f),O=.22*this.kick+.019*s*l+.031*i*l;let Q=V(P,L-.034*s-.021*i,l)-O;if(Q-=this.flight*.141+.081*S,z){const J=V(this.hipStart,.898-.037*f-.025*p,M(0,.093,this.turnClock));Q=V(J,Q,M(.352,1.16,w))}o.hip.position.set(R+.007*k(n*1.2)*(1-l),Q,-.039*this.lean),o.hip.rotation.set(-.019*l-.046*l*f,D,B);const $=q*(.028+.175*f+.13*p)*l,_=T(U*2*d-.65),C=-.18*this.lateral*l,G=M(.031,.233,this.turnClock),I=V(T(this.incoming*U-.336),T(d*U-.336),G),Y=-q*(.215+.076*f+.038*p)*I*x;o.body.rotation.set(-.031-.008*b-$-.117*this.lean-.16*this.flight+.018*_*l,Y+.129*s-.24*i+.081*F*l-.193*j,C-.8*B-.038*s-.026*g*l),o.neck.rotation.set(.19*$,.35*e.look-.29*(D+Y)-.079*j,-.11*C),o.head.rotation.set(.59*$+.051*this.lean+e.tilt+.013*k(n*1.8)+.071*p*l,.65*e.look-.556*(D+Y)+.025*T(n*.813)-.046*c-.115*j,-.407*C+.014*g*l),this.repose.posture(e);for(const J of this.feet)vm(e,this.cycle,f,p,t,J,s,u),z&&!this.braking&&this.pivotStep(e,J),e.floor&&!this.braking&&J.planted&&l>.227&&a>.185&&this.footTick<=0&&(this.contacts.push(J.s),this.footTick=.14);z&&!this.braking?this.separateSteps(E(w),t):this.pivotShift=le(this.pivotShift,0,31,t),o.hip.position.x+=this.pivotShift,this.stop(e,t,s),this.brace(e,1);for(const J of this.feet){const K=J.s,X=J.d,ie=m0(1+d+(X>0?0:.5)),se=X>0,te=m0(1+this.incoming+(X>0?0:.5)),re=V(Je(hh,te,1),Je(hh,ie,1),G)*q,ce=V(k((te-.056)*U),k((ie-.056)*U),G),ue=k(1.113*n+X*.67),he=-.186+.018*T(2.41*n+.61*X)+.017*ue,ge=.304+.027*k(n*2.32-.26*X)+.039*X+.021*ue,xe=se?s:i*.64,ye=l*(1-.83*xe)*(1-i*.79),fe=.293+.072*re+.062*ce+f*(.957+.144*re+.069*ce)+.131*p,pe=-.13+.171*f+re*(.3+.404*f+.161*p)+.093*p,Ve=V(ge,fe,ye),De=.077*X+.016*l*ce+X*f*(-.106+.082*W(0,re)-.086*p)*l,Me=X*(.239+.013*b+.039*l+.048*l*f-.044*l*re),ke=o[`upper${K}`],je=o[`fore${K}`],Ge=o[`hand${K}`],we=1-W(i,xe);ke.quaternion.slerp(U0(V(he,pe,ye),De,Me),we),je.quaternion.slerp(U0(Ve,X*V(-.095,.062,ye),X*((.055+.034*p)*f*ye-.039)),we),Ge.quaternion.slerp(U0(-.044+.121*ce*l+.045*ue*(1-l),X*V(-.197,.17,l),-X*V(.144,.06,l)),we)}this.repose.arms(e)}leadLeg=-1;landingTime=1;landingForce=0;descent=0;jump(e,t,s){const{b:i,fallSpeed:o}=e;if(this.previous!=="jump"){const[S,j]=this.feet;this.leadLeg=S.on!==j.on?S.on?1:-1:H(S.goal.y-j.goal.y)>.061?S.goal.y>j.goal.y?-1:1:e.walk>.31?S.goal.z>j.goal.z?-1:1:-this.leadLeg,this.descent=0,this.contacts.length=0}const a=this.leadLeg,n=M(.08,4.6,e.speed),c=.129+.213*n,l=e.pos.x+k(e.yaw)*c,h=e.pos.z-T(e.yaw)*c,d=e.floor?.(l,h)??e.pos.y,f=W(0,e.pos.y-d),p=(o+tt(o*o+2*Ba*f))/Ba,u=E(1-p*Ba/Aa);o<0&&(this.descent=E(W(this.descent,u),0,this.descent+t*6));const m=o>0?.5*(1-E(o/Aa)):.5+.5*this.descent,g=S=>Je(er,m,S),v=a*(.048+g(3)*.31),b=g(2)*(.67+.4*n),x=a*g(3)*(.83+.26*n),w=-.08*a*k(A*m)-.057*this.lateral,z=T(e.animTime*8);i.hip.position.set(.017*a*k(U*m),g(1),-.028*n),i.hip.rotation.set(-.066*k(A*m),v,w*.58),i.body.rotation.set(b,-x,w*.42),i.neck.rotation.set(-.21*b,.28*(x-v),-.24*w),i.head.rotation.set(-.49*b-.083*M(.42,.763,m)+.042*z,.61*(x-v),-.56*w);for(const S of this.feet){const{s:j,d:q}=S,F=a===q,P=F?im:am,L=se=>Je(P,m,se),D=L(2)*(.56+.57*n),R=M(.793,1,m)*(1-n),B=V(D,F?.113:-.131,R),O=V(L(3),F?.066:-.247,R),Q=V(L(1),F?.109:.159,R),$=k(A*m);S.goal.set(q*(L(4)+.043*(1-n)+.037*s)+.072*e.side*$,Q,-B),S.orient.copy(U0(O,-q*(.192+.197*$),.109*q*$)),S.pole.set(q*(.213+.133*$),0,-1).normalize(),S.on=S.planted=!1,S.toe=O,S.solve(i,1);const _=q===1?s:0,C=E(m-(F?.032:.014)),G=Je(er,C,4),I=(F?-G*.857:G)-.131,Y=F?.324+.226*$:Je(er,C,5),J=Je(er,C,6)+.089*a*q,K=i[`upper${j}`],X=i[`fore${j}`],ie=i[`hand${j}`];K.rotation.set(V(I,I*.39-.059,_),q*(.144+.179*$),q*V(J,.5+.33*$,_),"YXZ"),X.rotation.set(V(Y,.46+$*.29,_),.11*q,-q*(.079+.16*$)),ie.rotation.set(-.152+I*.201,q*(.049+.247*$),-.198*q)}this.landingForce=E((1.7-o)/8.67,.26,1.55),this.landingTime=0,this.flight=0}evade(e,t){const{b:s,phase:i,sword:o}=e,a=this.evadeLead,n=x=>Je(Xd,i,x),c=M(0,.206,i)*M(.951,.461,i),l=Ue(this.evadeYaw-this.evadeFacing),h=k(l),d=T(l),f=E(.81*h+a*.47,-1,1),p=n(2)+.04,u=H(d),m=M(-.12,-.71,d),g=x=>V(Je(cm,i,x),Je(lm,i,x),m),v=n(1);s.hip.position.set(n(5)*a,v-.029*Number(o),0),s.hip.rotation.set(-.072*c,.134*a*c-.43*h*c,f*.09*c),s.body.rotation.set(-.046+p*(.61+.39*d)+.083*c*m,n(3)*a-.26*h*c,n(4)*a-h*.68*c),s.neck.rotation.set(-p*.25*d,.04*a+.094*h*c,h*c*.24),s.head.rotation.set(-p*(.37+.15*d)-.086*c,-.48*a*n(3)-.209*h*c,-.42*n(4)*a+h*c*.21);const b=g(7);for(const x of this.feet){const{s:w,d:z}=x,S=z===a,j=S?1:4,q=g(j+2),F=g(j),P=-z*.16-h*.45*c;let L=z*b*(1-.6*H(h)*c)+h*F,D=-V(d,1,m)*F+.107*h*z*c;const R=S?M(.395,.476,i)*M(.783,.629,i):0;if(R>0){const J=V(.29,-.21,m),K=z*V(.237,.209,m)*(1-.6*H(h)),X=Id-al(i);L=V(L,K+h*(J+X),R),D=V(D,-V(d,1,m)*J-d*X+.107*h*z,R)}const B=q*u,O=R*(.102*k(B)+(q<0?-.183:.064)*(1-T(B)));L+=O*k(P),D+=O*T(P);const Q=T(e.yaw)*L-k(e.yaw)*D,$=k(e.yaw)*L+T(e.yaw)*D;let _=0;e.floor&&(_=E(e.floor(e.pos.x+Q,e.pos.z+$)-e.pos.y,-.22,.241)),x.level=le(x.level,_,26,t),x.toe=q;const C=.105*T(B)+(q<0?-.181:.064)*k(B)+g(j+1);x.goal.set(L,C+x.level,D),x.orient.copy(U0(q*u,P,.02*z)),x.pole.set(z*.214+h*.57,0,-1),x.on=S&&i>=.476&&i<=.629;const G=S?4:1,I=J=>Je(hm,i,G+J),Y=z>0&&o;s[`upper${w}`].rotation.set(Y?-.285-.32*c:V(I(0),.369+.437*Number(S),m*c),z*(S?-.245:.276)*c,z*(Y?.42+.1*c:I(1))),s[`fore${w}`].rotation.set(Y?.594-.22*c:V(I(2),.68+.5*+!S,m*c),z*.21*c,-z*.138*c),s[`hand${w}`].rotation.set(-.15*c,z*.22*c,.083*z)}this.brace(e,1)}cutOrigin=y();cutRange=0;cutIn=[y(),y()];cutAngle=[.244,-.244];cutBearing=0;beginCut(e,t,s){this.cutOrigin.copy(e.pos),this.cutRange=t,this.cutBearing=s;const i=T(s),o=k(s);for(let a=0;a<2;a++){const n=this.feet[a];n.on=!1;const c=n.s==="L"?"footL":"footR",l=e.socket(c,y(0,0,-1)),h=e.socket(c);l.sub(h),this.cutAngle[a]=E(Ue(s-Math.atan2(l.x,-l.z)),-.84,.84),h.sub(e.pos),this.cutIn[a].set(E(i*h.x+o*h.z,-.33,.33),E(h.y,.08,.29),E(-o*h.x+i*h.z,-.41,.41)),this.cutIn[a].x*n.d<.04&&(this.cutIn[a].x=n.d*.12)}}shortenCut(e,t){const s=(e.pos.x-this.cutOrigin.x)*k(this.cutBearing)-(e.pos.z-this.cutOrigin.z)*T(this.cutBearing);s+.01<ee(this.cutRange,t)&&(this.cutRange=W(0,s))}footwork(e,t,s){const{b:i,yaw:o,mood:a,phase:n}=e,c=k(o),l=T(o),h=a==="wheel"||a==="burst",d=a==="lunge"||a==="riposte",f=a==="heavy"||a==="finish",p=this.cutBearing,u=W(0,(e.pos.x-this.cutOrigin.x)*k(p)-(e.pos.z-this.cutOrigin.z)*T(p)),m=e.charge>0,g=m?0:this.cutRange,v=g,b=m?0:ee(g,u),x=M(.17,1.34,v),w=d?M(.8,1.89,v):0,z=f?.478:h?.51:d?.454:.359,S=M(.078,z,n)*M(.93,z+.071,n),j=M(.626,.976,n),q=M(.013,.244,n),F=h?U*M(.17,.79,n):0,P=.052*k(A*q)+.03*S+.063*x*S;i.hip.position.y-=P,i.hip.position.x+=(-.063*S+.026*q)*(1-j),i.hip.position.z+=.076*k(A*q)-.069*S,i.hip.rotation.z+=.059*S;for(let L=0;L<2;L++){const D=this.feet[L],R=D.d,B=R<0,O=B?f?.232:.022:V(z-.018-.048*x,.164,w),Q=B?z:V(f?.802:.734,.682,x),$=m?0:E((n-O)/(Q-O)),_=k(A*$),C=M(0,1,$),G=this.cutIn[L],I=R*V(.135,.236,s),Y=R*V(.061,.195,s),J=R*(.224+.098*x),K=R*(.248+.041*x),X=B?M(f?.805:h?.802:.734,.985,n):0,ie=k(A*X);let se=V(G.x,(B?K:I)+_*R*.042,C),te=V(G.z,(B?J:Y)-v,C)+b,re=(B?.067+.063*x:.041+.033*x)*_,ce=(B?-.158:-.565)*_;const ue=this.cutAngle[L];let he=ue+Ue((B?.126:-.244)-ue)*C;if(!B&&!m){const je=f?.268:.079;ce-=M(je,je+.127,n)*M(je+.413,je+.15,n)*(.26+.311*x)}if(w>0){const je=M(.147,.277,n)*M(B?z:.562,B?.321:.409,n);te=V(te,B?-.495:.514,je*w),re+=(B?.035:.136)*je*w,ce-=je*w*(B?.061:.394)}if(h){const je=M(.12,.298,n)*M(.803,.632,n),Ge=F+R*.29;se=V(se,R*.248*T(Ge),je),te=V(te,-R*.26*k(Ge),je),he+=F,re=B?.109*_:.095*k(A*M(.429,.798,n))}se=V(se,I,X),te=V(E(te,-.605,.609),Y,X),he=V(he,-R*.244+(h?U:0),X),re+=(.035+.022*x)*ie,ce-=.236*ie;const ge=m?0:Ue(o-p),xe=se,ye=te;se=xe*T(ge)+ye*k(ge),te=ye*T(ge)-xe*k(ge),he+=ge;const fe=!h&&(m||n<=O||n>=Q&&(X<=0||X>=1));if(fe&&D.on){const je=D.wx-e.pos.x,Ge=D.wz-e.pos.z,we=l*je+c*Ge,ze=l*Ge-c*je;ae(we-se,ze-te)<.265&&(se=we,te=ze,he=o-D.lockYaw)}else fe&&(D.wx=e.pos.x+l*se-c*te,D.wz=e.pos.z+c*se+l*te,D.lockYaw=o-he,D.lockAngle=0);const pe=.102*k(ce)-.18*(1-T(ce));se+=pe*k(he),te+=pe*T(he);const Ve=e.floor,De=c,Me=l,ke=Ve?E(Ve(e.pos.x+Me*se-De*te,e.pos.z+De*se+Me*te)-e.pos.y,-.235,.241):0;D.level=le(D.level,ke,48,t),D.goal.set(se,.105*T(ce)-.18*k(ce)+re+D.level+(1-q)*W(0,G.y-.105),te),D.orient.copy(U0(ce,he,0)),D.pole.set(-k(he)+.059*R,0,-T(he)).normalize(),D.on=fe,D.planted=!1,D.toe=ce,B&&this.previousTime<Q&&n>=Q&&this.footTick<=0&&v>.158&&(this.contacts.push(D.s),this.footTick=.124)}this.brace(e,1)}clearGround(e,t){const{b:s,yaw:i,pos:o,floor:a}=t,n=e.s,c=s[`thigh${n}`],l=s[`shin${n}`],h=s[`foot${n}`],d=s.hip.quaternion.clone(),f=c.position.clone().applyQuaternion(d).add(s.hip.position);d.multiply(c.quaternion);const p=l.position.clone().applyQuaternion(d).add(f);d.multiply(l.quaternion);const u=h.position.clone().applyQuaternion(d).add(p);d.multiply(h.quaternion);const m=k(i),g=T(i);let v=-1;const b=(w,z)=>{const S=y(0,z,w).applyQuaternion(d).add(u),j=a?E(a(o.x+g*S.x-m*S.z,o.z+m*S.x+g*S.z)-o.y,-.26,.26):0;v=W(v,j-S.y)};if(b(.064,-.102),b(-.071,-.103),b(-.181,-.094),v<=3e-4)return;e.goal.copy(u),e.goal.y+=v+.001,e.orient.copy(d),e.pole.subVectors(p,f).normalize();const x=u.clone().sub(f).normalize();H(e.pole.dot(x))>.998&&e.pole.set(e.d*.124,0,-1),e.solve(s,1)}ribbons(e){const{b:t,animTime:s,turnSpeed:i}=e,o=e.walk,a=e.mood==="dodge",n=a?M(0,.24,e.phase)*M(.9,.455,e.phase):o*(.23+.64*this.gait+.23*this.run),c=T(s*3.93)+.47*k(s*5.19),l=E(i,-4,4);t.strap.rotation.set(.019+.483*W(0,T(U*this.cycle+.29)*o)+.021*k(s*4.12)+.58*Number(a)*n,.056*l+.061*c,-.039+.115*o*k(this.cycle*U)),t.knot.rotation.set(-.082-.73*n+.061*c+.137*o*k(this.cycle*U*2),.139*k(2.91*s)-.071*l,.077*k(s*2.07)+.13*o*k(this.cycle*U)),t.knotEnd.rotation.set(.27*T(s*4.01+.91)*(.47+.82*n)+.13*o*T(this.cycle*U*2),l*.137,.116*k(2.19*s+.63))}apply(e,t,s,i){this.repose.begin(e,t);const{b:o,speed:a,airborne:n,mood:c,phase:l}=e,h=ae(e.pos.x-this.last.x,e.pos.z-this.last.z),d=h>1.12?0:h;if((h>1.12||t===0)&&this.feet.forEach(z=>z.reset()),e.floor&&a>.46&&e.mood==="idle"&&e.air<.16&&!e.intent&&this.lastSpeed>a&&h<1.12&&!this.braking){this.braking=!0,this.coasting=0,this.brakingPos.copy(this.last);for(let z=0;z<2;z++)this.plantedPos[z].copy(this.feet[z].goal),this.plantedRot[z].copy(this.feet[z].orient);this.stopFirst=this.plantedPos[0].y>this.plantedPos[1].y?0:1}(e.intent||c!=="idle"||n||t===0)&&(this.braking=!1),this.coasting+=t,this.last.copy(e.pos),this.footTick=W(0,this.footTick-t);const f=c==="idle",p=c==="dodge",u=f&&!n;this.turnClock=u&&!this.braking?this.turnClock+t:1,!u&&!n&&(this.yawRate=0);const m=M(1.57,3.25,a),g=M(3.72,6.64,a);this.gait=le(this.gait,m,24,t),this.run=le(this.run,g,15,t),this.lateral=le(this.lateral,E(e.turnSpeed*a*.054,-1,1),11,t),this.lean=le(this.lean,E((a-this.lastSpeed)/(t*16+1e-4),-.69,1),12,t),this.lastSpeed-a>.8&&u&&(this.kick=ee(.23,this.kick+.043)),this.lastSpeed=a,this.kick*=Math.exp(-t*15);const v=this.previous==="jump"&&!n;if(n||(v?this.footTick=.119:this.landingTime+=t,this.flight=this.landingForce*Je(nm,this.landingTime,1)),n)this.jump(e,t,s),this.ribbons(e),o.knot.rotation.x+=.27*E(e.fallSpeed/Aa,-1,1),o.knotEnd.rotation.x+=.31*E(e.fallSpeed/Aa,-1,1);else if(u){this.previous!=="idle"&&this.feet.forEach(q=>q.on=!1);const z=lh(a,this.gait,this.run),S=e.drive<-.2?-1:1,j=d>0||e.floor?d:t*a;if(this.turnClock<.24&&(this.incoming=m0(this.incoming+j/z)),v)this.cycle=this.leadLeg>0?0:.5;else if(this.turnClock<this.duration){const q=this.turnClock/this.duration;this.cycle=m0(1+V(this.startPhase,this.contactPhase,q)),e.dirX*=Math.exp(-t*16),e.dirZ=le(e.dirZ,1,21,t)}else this.duration>0&&this.turnClock-t<this.duration?this.cycle=m0(this.contactPhase):this.cycle=m0(this.cycle+S*j/z+1);a<.045&&e.walk<.014&&(this.cycle=.14),e.step=this.cycle,this.sway(e,t,s,i),this.ribbons(e)}else if(p)this.evade(e,t),this.ribbons(e);else if(nh.has(c)&&!n){if(e.charge>0&&e.speed>.04){const z=[o.upperL,o.upperR,o.foreL,o.foreR,o.handL,o.handR,o.body,o.head,o.neck],S=z.map(j=>j.quaternion.clone());this.cycle=m0(this.cycle+(e.drive<-.2?-1:1)*d/1.548+1),this.sway(e,t,s,i),z.forEach((j,q)=>j.quaternion.copy(S[q]))}else this.footwork(e,t,s);this.ribbons(e)}else for(const z of this.feet)z.on=!1;const b=n?"jump":c;if(this.previous!==b||p&&this.previousTime>l){for(const z of this.store)z.start.copy(z.pos),z.rotation.copy(z.q);this.blend=p?.079:this.previous==="dodge"?u?.202:.143:b==="jump"?.112:v?.106:u?.147:.089,this.transition=this.blend}if(this.previous=b,this.previousTime=l,this.store.length===0){const z=["hip","body","neck","head","thighR","shinR","footR","thighL","shinL","footL","upperL","foreL","handL","upperR","foreR","handR","strap","knot","knotEnd"];this.store=z.map(S=>({bone:o[S],pos:y(),q:W0(),start:y(),rotation:W0()})),this.blend=0}this.blend=W(0,this.blend-t);const x=this.blend>0&&t>0?M(0,this.transition,this.blend):0;for(const{bone:z,start:S,rotation:j}of this.store)x>0&&(z.position.lerp(S,x),z.quaternion.slerp(j,x));const w=!n&&b!=="rest"&&b!=="death";if(w&&x>0&&(nh.has(b)||u))for(const z of this.feet)z.on&&z.solve(o,1);if(w&&(x>0||!u||this.braking||this.turnClock<1.24*this.duration))for(const z of this.feet)this.clearGround(z,e);for(const{bone:z,q:S,pos:j}of this.store)j.copy(z.position),S.copy(z.quaternion)}}const _1=new Map;function km(r){if(!_1.has(r)){const e=k6(r);S6(e),_1.set(r,e.finish())}return _1.get(r)}const X1=new Ae,va=new Ae,Pa=y(0,-1,0),tr=(r,e)=>{const t=new Ae().setFromUnitVectors(Pa,e.normalize());return r.quaternion.copy(t),t},Do=y(),zm=r=>Math.acos(E(r,-1,1));class gn{constructor(e,t,s,i){this.r=e,this.role=s,this.name=i;const{model:o,bones:a,mat:n}=vu(e,t,km(s),B5(s),i);this.model=o,this.b=a,this.mat=n,this.pos=this.model.position;const c=s==="smith"?1.04:s==="stranger"?1.11:s==="guide"?1.03:s==="vendor"?.914:s==="elder"?.871:s==="villager"?.981:1;o.scale.set(c*(s==="smith"?1.12:s==="vendor"||s==="elder"?.92:s==="stranger"?1.063:1),c,c),s==="hero"&&(this.drape=new l6),(t===e.root||!(t instanceof Da))&&V6(e,o,s,s==="hero"?l=>this.kit?.level(l):void 0),this.animTime=s==="hero"?0:i.charCodeAt(0)*.816%7,this.pose(0)}r;role;name;model;mat;b;pos;yaw=0;step=0;walk=0;intent=!1;speed=0;workWeight=0;side=0;drive=1;stepLift=[0,0];dirZ=1;dirX=0;movement=new wm;carry=new D6;airborne=!1;fallSpeed=0;air=0;aim=0;guard=0;sword=!1;armed=!1;hit=0;animTime=0;look=0;tilt=0;charge=0;turnSpeed=0;mood="idle";phase=0;combat=0;steel=0;opacity=1;floor;oldYaw=0;stance=0;kit;drape;parentRot=new Ae;previewPose(e){this.pos.setScalar(0),this.yaw=this.oldYaw=A,this.drive=this.dirZ=1,this.dirX=this.side=0,this.animTime=this.turnSpeed=this.step=this.look=this.tilt=this.combat=0,this.stance=e?1:0,this.armed=e,this.pose(0)}equipment(e,t="old"){const s=this.mat.uniforms;this.role==="hero"&&(this.kit??=new Z6).set(this,e),s.uRiver.value=t==="river"?1:0,s.uGear.value.set(+(e[1]==="猎户皮甲"),+(e[2]==="乌铁护腕"),+(e[3]==="沉渊腿甲"),+(e[4]==="踏云靴")),s.uKnot.value.set(+(e[0]==="听风巾"),+(e[5]==="桂花剑穗"),+(e[5]==="青崖佩"))}action(e,t){this.mood=e,this.phase=E(t)}grip(e){if(e===this.sword)return;const{weapon:t,scabbard:s,handR:i}=this.b;this.sword=e,e?(i.add(t),t.position.copy(s0)):(s.add(t),t.position.set(0,.144,0),t.quaternion.identity())}tip(e=-1.11,t=y()){const s=this.b.weapon;return s.updateWorldMatrix(!0,!1),t.set(0,e,0).applyMatrix4(s.matrixWorld)}socket(e,t=y()){const s=this.b[e];return s.updateWorldMatrix(!0,!1),t.applyMatrix4(s.matrixWorld)}poseWeapon(e,t,s){const{b:i}=this;if(this.sword){const o=this.parentRot.identity();for(const n of[i.root,i.hip,i.body,i.upperR,i.foreR,i.handR])o.multiply(n.quaternion);const a=Do.set(k(e)*T(t),k(t),-T(e)*T(t));X1.setFromUnitVectors(Pa,a),va.setFromAxisAngle(Pa,s),i.weapon.quaternion.copy(o.invert()).multiply(X1).multiply(va)}i.tassel.rotation.set(.056*T(s+this.animTime*3)-.39*this.walk,0,(this.sword?0:.39)+.085*k(this.animTime*5)-.24*this.walk)}seated(){const e=this.b,t=this.animTime,s=k(t*1.66)*.003;e.hip.position.set(0,.182,0),e.hip.rotation.set(0,0,0),e.body.rotation.set(-.057+s,0,0),e.body.position.y=.147+s,e.head.rotation.set(-.14+s,0,-.016),e.neck.rotation.set(0,0,0),e.scabbard.position.set(.331,-.063,-.361),e.scabbard.scale.set(.732,.89,.818),e.scabbard.rotation.set(0,0,-A*.5),e.tassel.rotation.set(0,.04*k(t*2.5),1.51),e.back.rotation.set(-1.45,0,0),e.backEnd.rotation.set(-.014,0,0);for(const o of r0){const a=dt(o),n=tr(e[`thigh${o}`],y(.348*a,-.041,-.247)),c=tr(e[`shin${o}`],y(-.405*a,-.019,a>0?-.151:-.018).applyQuaternion(n.clone().invert()));e[`foot${o}`].quaternion.copy(n.multiply(c).invert()).multiply(new Ae().setFromEuler(new Os(-.069,1.415*a,.938*a,"YXZ"))),e.strap.rotation.set(.48,.036,.29);const h=tr(e[`upper${o}`],y(a*.056,-.277,-.105)),d=tr(e[`fore${o}`],y(-.166*a,.004+a*.015,-.198+a*.004).applyQuaternion(h.clone().invert()));e[`hand${o}`].quaternion.copy(h.multiply(d).invert()).multiply(new Ae().setFromEuler(new Os(.06,-a*.219,-a*(a>0?1.468:1.51),"YXZ")))}const i=this.mat.uniforms;i.uBlink.value=.995,i.uGrasp.value.set(.346,.422)}pose(e,t=!1){const s=this.animTime+=e,{b:i,mood:o}=this,a=this.phase,n=this.role==="hero",c=this.role==="bandit"||this.role==="stranger",l=o==="light"||o==="reverse"||o==="finish"||o==="heavy"||o==="lunge"||o==="wheel"||o==="burst"||o==="riposte",h=o!=="rest"&&(this.armed||l||c);this.grip(n?this.carry.advance(e,h,l,this.guard>0||o==="dodge",o==="rest"||o==="death"):h),n&&(i.weapon.scale.y=1,this.sword&&i.weapon.position.copy(s0));const d=this.speed,f=W(n?.431*M(.014,.452,d):0,M(.08,1.66,d));this.walk=le(this.walk,f,13,e);const p=M(2,6.2,d),u=this.walk;this.air=le(this.air,this.airborne?1:0,15,e),this.turnSpeed=le(this.turnSpeed,E(Ue(this.yaw-this.oldYaw)/W(.001,e),-5,5),8,e),this.oldYaw=this.yaw;const m=this.drive<-.2?-1:1;d>.04&&(this.dirZ=le(this.dirZ,this.drive*m,12,e),this.dirX=le(this.dirX,this.side*m,12,e));const g=V(.61,1.28,p),v=E(d/(2*g),.19,2.66);this.step+=v*e*m;const b=U*this.step,x=T(b),w=k(b),z=k(s*2.31);this.stance=le(this.stance,this.sword?1:0,12,e),this.combat=le(this.combat,this.guard,n&&this.guard>this.combat?26:18,e);const S=this.stance,j=this.combat,q=o==="impact"?k(a*A):0,F=o==="break"?M(0,.19,a)*M(1,.72,a):0,P=o==="death"?M(0,.77,a):0,L=o==="rest"?M(0,.43,a):0,D=o==="bow"?k(A*a)**1.8:0,R=(1-this.air)*(1-L),B=u*R*(1-P),O=k(A*a),Q=n?.01:k(s*.414)*.025,$=u*(.58+.45*p),_=.048*S+.071*j+.02*q+.19*F;let C=-.038-p*B*.235-.031*B-.011*z+q*.6-.48*F-.56*D,G=-.17*B*x+.15*S-.28*j,I=.025*x*B-.043*S,Y=.969+.004*z-.042*B+.021*p*B+(.019+.017*p)*k(b*2-.63)*B-_,J=.103*x*B-.115*S,K=0,X=0,ie=1.03,se=-1.14,te=.31,re=1.21,ce=-.37,ue=0;const he=o==="work"?ad(a)*this.workWeight:0,ge=o==="heal"?M(0,.33,a)*M(1,.68,a):0;if(l){const we=o==="wheel"||o==="burst",ze=o==="lunge"||o==="riposte",Ye=o==="heavy"||o==="finish",St=o==="reverse"?-1:1,xs=we?.79:ze?.53:Ye?.69:.61,We=K=M(we?.17:ze?.29:Ye?.358:o==="reverse"?.166:.135,xs,a),$s=M(0,ze?.212:.17,a),zo=M(1,xs+.034,a);X=$s*zo;const Mt=k(A*We);C-=X*(.11+.21*Mt),G+=X*(ze?-.46+.83*We:Ye?-.262+.491*We:St*(-.73+1.39*We)),J+=X*(ze?-.27+.58*We:Ye?-.155+.316*We:St*(-.38+.64*We)),Y-=X*(.043+Mt*.079),I+=X*(ze?.104:Ye?.14:St*(-.16+.29*We)),we&&(J+=We*U),Ye?(ie=V(.54,-.23,We),se=V(1.12,-.97,We),re=V(.18,-.164,We),ce=V(2.017,-.617,We),te=V(1.3,.13,We),ue=.39):ze?(ie=V(.89,-.116,We),se=V(-.399,-.11,We),re=V(.029,-.088,We),ce=V(.05,0,We),te=V(1.68,.093,We)):(ie=St*V(1.04,-.71,We)+.03,se=(St===1?.32:-.31)*(1-We*1.97)-.22,re=St*V(2.11,-1.82,We)+(we?-We*U:0),ce=St*(.64-1.12*We)-.1,ue=St*A*.43,te=.32+.56*(1-Mt)),we&&We>.5&&(re+=U)}o==="spell"&&(C+=.19*k(a*U),G-=.39*O,Y-=.11*O),o==="work"&&(C-=.123*this.workWeight+he*.311,G+=.281*he-.112*this.workWeight,Y-=.029*he,J+=.06*he,I-=.088*he),this.role==="elder"&&(C-=.162),i.root.rotation.set(0,0,0),this.model.rotation.y=-this.yaw,i.hip.position.set(.028*B*w+.006*k(1.2*s),V(V(Y,.292,L),.175,P),0),i.hip.rotation.set(P*1.44,J,.039*B*w-P*.13),i.body.rotation.set(C+P*.196-.132*L,G,.005*z+I+.006*this.turnSpeed*u),i.neck.rotation.set(-.19*C-.039*F,.33*this.look-.27*G,0),i.head.rotation.set(-.66*C+(n?-.025:.015)+.027*k(s*1.9)-.24*F-.269*L+this.tilt,.67*this.look-.5*G+.052*T(s*.93)+Q,-I*.46),o==="work"&&(i.head.rotation.x-=.263*this.workWeight-.03*he),i.knot.rotation.set(-.088-.5*$+.052*k(s*3)+.091*x*B,.22*k(s*2.1)-this.turnSpeed*.07,.091*k(s*2.43)+.09*w*B),i.knotEnd.rotation.set(.21*T(s*3.8+.34)*(.41+$),this.turnSpeed*.13,.14*k(s*2));const xe=M(-5,3,this.fallSpeed),ye=E(.67*u+.19*p+.39*this.air);for(const we of r0){const ze=dt(we),Ye=ze>0,St=i["thigh"+we],xs=i["shin"+we],We=i["foot"+we],$s=i["upper"+we],zo=i["fore"+we],Mt=i["hand"+we],x0=i["robe"+we],ni=i["robeEnd"+we],de=(this.step+(Ye?0:.5)+1e3)%1,So=Ye?0:1,Is=.501-.103*p,ri=E((de-Is)/(1-Is)),$0=((de<Is?de/Is:1-M(0,1,ri))-.5)*g*(1-p*.21),Mo=k(ri*A),bt=Mo*(.127+p*.234)*B;let jt=V(ze*(.076+.145*S+.04*j),$0*this.dirZ,B),qt=ze*(.046+S*.096)*(1-.62*B)+$0*this.dirX*B*.75;if(X>0&&(jt+=ze*X*.093,qt+=ze*X*.038),this.floor&&R>.9&&!P){const h0=k(this.yaw),xn=T(this.yaw),jo=qt+ze*.103,Rf=this.floor(this.pos.x+xn*jo-h0*jt,this.pos.z+h0*jo+xn*jt);this.stepLift[So]=le(this.stepLift[So],E(Rf-this.pos.y,-.168,.211),17,e)}const ws=W(.185,Y-.118-bt-this.stepLift[So]),ks=ee(.8538,ae(ws,qt,jt)),bn=zm((ks*ks-.43**2-.424**2)/(2*.43*.424));let w0=Oe(-jt,ws)+bn*.496,Ys=-bn,oa=Oe(qt,ws);w0=V(w0,Ye?-.13+.57*xe:.97+.18*xe,this.air),Ys=V(Ys,Ye?-.42-.98*xe:-1.12,this.air),w0=V(w0,1.32,L),Ys=V(Ys,-2.22,L),oa=V(oa,ze*.84,L),w0=V(w0,.052,P),Ys=V(Ys,-.23,P),St.rotation.set(w0,-.36*J*(o==="wheel"||o==="burst"?0:1)-.058*ze,oa,"ZXY"),xs.rotation.set(Ys,0,-ze*L*.26),We.rotation.set(-(w0+Ys)*(.987-.22*Mo)-Mo*.53+this.air*.362,0,-oa*.89),n||(x0.rotation.set(.42*w0-ye*.33-.07+.053*z,-.093*ze-.09*x*ze*u,ze*(.048+u*.093)+.26*oa),ni.rotation.set(-.57*ye+.115*k(s*3.8+ze)+.14*w*ze*u-.075,.069*ze+this.turnSpeed*.05,-.041*ze+.059*k(s*2.6+ze)));const yn=-x*ze;let rt=-.155+.043*T(s*2.34)+yn*B*(.41+p*.39)-.27*p*B,k0=.052*ze+.162*yn*B,l0=ze*(.222+.087*u+.084*S+.016*z),yt=.26+.047*z+.91*p*B+.24*B;if(Ye&&this.sword){rt=V(rt,-.284+.24*yn*B,.81),yt=V(yt,.61+.137*yn*B,.86),l0=.433+.103*B;const h0=j*(1-X);rt=V(rt,.814,h0),k0=V(k0,.13,h0),l0=V(l0,.116,h0),yt=V(yt,1.18,h0),X>0&&(rt=V(rt,se+A/2-te*.513-C,X),k0=V(k0,-ie-G-J*(o==="wheel"||o==="burst"?0:.814),X),l0=V(l0,.019,X),yt=V(yt,te,X))}if(!Ye){if(n&&l){const h0=o==="lunge"||o==="riposte",xn=o==="reverse"?1-K:K,jo=M(0,.524,xn);rt=V(rt,V(.693,h0?-1.03:-.734,jo),X),k0=V(k0,V(-.49,.028,jo),X),l0=V(l0,V(-.144,-.615,jo),X),yt=V(yt,V(1.047,.337,jo),X)}else rt-=X*.96,yt+=X*.59,l0-=X*.33;if(rt=V(rt,.75,j),k0=V(k0,-.36,j),yt=V(yt,1.25,j),o==="spell"||o==="point"){const h0=o==="point"?a:O;rt=V(rt,1.31,h0),yt=V(yt,.28,h0),l0=V(l0,-.058,h0),k0=V(k0,-.15,h0)}rt=V(rt,.53,ge),yt=V(yt,1.967,ge),k0=V(k0,-.556,ge)}o==="work"&&Ye&&(rt=-.21,yt=.354,l0=.37),o==="reach"&&(rt=V(rt,.882,O),yt=V(yt,.68,O)),rt=V(rt,-.73+ze*.39,this.air),l0+=ze*.66*this.air,rt+=.38*L,yt+=.97*L,l0+=ze*.67*P+ze*.35*q,$s.rotation.set(rt,k0,l0,"YXZ"),zo.rotation.set(yt,0,-ze*.051),Mt.rotation.set(.056*z-.16*j,0,-.073*ze)}i.back.rotation.set(-.09-.53*ye-.057*T(s*2.4)+.069*x*B,.12*k(s*1.4)+this.turnSpeed*.066,-.14+.076*k(s*1.76)),i.backEnd.rotation.set(.13*k(s*3.7+1.7)+.14*u*w-.19*ye,this.turnSpeed*.053,.13*T(s*1.88+1.1)),i.strap.rotation.set(-.069+u*.171*x,.09*z,-.044+.036*w*u),n&&(i.strap.rotation.set(.13+.59*W(0,x*u)+.069*k(s*4.2),.07*z,-.082+.091*w*u),i.body.position.y=.147,i.scabbard.position.set(.166,.385,.144),i.scabbard.scale.set(.837,.767,.86),i.scabbard.rotation.set(-.031-.017*w*B,0,-.477+.012*k(s*1.95),"YXZ"));const fe=n&&l?F6(o):void 0;fe&&(re=Je(fe,a,1),ce=Je(fe,a,2),A6(this,fe,M(0,.107,a)*M(1,.897,a))),n&&this.movement.apply(this,e,S,j);const pe=o==="dodge"?M(0,.17,a)*M(.923,.476,a):0,Ve=V(1.36+.13*x*B+pe*1.18,-.83,j),De=V(-.49+.12*k(s*1.53)*B+pe*.62,.69,j),Me=fe?1:X;this.poseWeapon(V(Ve,re,Me),V(De,ce,Me),V(.35,ue,X)),n&&(this.carry.apply(this,e),this.carry.follow(this,e),(o==="heavy"||o==="finish")&&this.carry.overhead(this,K,X),this.carry.align(this,e),this.carry.tassel(this,e));const ke=this.mat.uniforms,je=(s+1.3)%18.956,Ge=we=>M(we,we+.062,je)*M(we+.183,we+.087,je);if(ke.uSpeak.value=0,ke.uFace.value.set(.16*D,0,-.24*he-.26*q,.28*he),ke.uBlink.value=W(P,Ge(.007),Ge(4.731),Ge(7.527),Ge(7.801)*.87,Ge(13.041),Ge(16.5)),n){const we=E(.44*X+.37*X*k(A*K)+.55*j+.19*p*B+.49*pe+q);ke.uMuscle.value.set(we,1-i.foreR.quaternion.w**6,1-i.foreL.quaternion.w**6);const ze=k(4.3*s)*.0019+.0013*k(7*s);ke.uWisps.value.set(ze-.0018*this.turnSpeed,7e-4*z+.003*B*(1-.7*w),.0013+.0035*B+.0084*B*p+.012*pe+.0011*k(3*s));const Ye=(.0034+.0034*k(s*.91))*Math.tanh(9*k(s*1.04)+1.53*k(s*3.2));ke.uFocus.value.set(E(.012*this.look+.002*this.turnSpeed+Ye*(1-S),-.013,.013),E(.0011*k(s*3.07)+.0028*k(s*.61)+.011*this.tilt,-.009,.009)),ke.uBlink.value=W(ke.uBlink.value,.177*we+.67*q),ke.uFace.value.set(-.31*we,.133*p*B,-.44*we-.134*j+.044*z,.22*j-.256*X-.319*q),ke.uSpeak.value=.26*X*k(A*K)+.201*q+.099*B*p*z*z}if(ke.uGrasp.value.set(this.sword?1:.085+u*.51+pe*.52,o==="heal"?ge*.8:o==="heavy"||o==="finish"?.12+.88*X:.04+u*.56+j*.28+pe*.57),ke.uSeal.value=0,ke.uPresent.value.set(0,0),ke.uSteel.value=this.steel,ke.uStrike.value=E(this.hit),ke.uFade.value=E(this.opacity),n){const we=(1-u)*(1-j)*(1-X)*(1-pe);ke.uGrasp.value.x=V(ke.uGrasp.value.x,1,M(.22,.332,this.carry.progress)),this.sword||(ke.uGrasp.value.x+=(.126+.021*k(2.39*s-.29))*we),ke.uGrasp.value.y+=(.124+.017*k(2.27*s+.66))*we,this.movement.repose.expression(this)}o==="work"&&nd(this),n&&L>.96&&this.seated(),this.finishPose(e,t,!0)}finishPose(e,t=!1,s=!1){!t&&this.drape&&(this.drape.solve(this,e),s&&this.drape.clearHands(this,e));const i=this.b;if(this.role==="guide"){const o=this.animTime,a=X1.copy(i.neck.quaternion).multiply(i.head.quaternion),n=E(this.turnSpeed,-3,3);i.knot.rotation.set(-.032-.025*k(2.01*o)-.193*this.walk,.034*k(1.77*o)-n*.031,.022*k(o*2.29)+n*.019),i.knot.quaternion.premultiply(a.invert().slerp(va.identity(),.16)),i.knotEnd.rotation.set(.077+.043*k(o*2.31-.78),.068*k(1.81*o)-.034*n,.044*k(2.1*o-.671)+.023*n)}this.kit?.move(this,e),this.fitSleeves()}fitSleeves(){const e=this.b;for(const t of r0){const s=e[`upper${t}`],i=e[`cap${t}`];Do.copy(e[`fore${t}`].position).normalize().applyQuaternion(s.quaternion),Do.x+=dt(t)*.122*M(.73,.967,Do.y),e[`sleeve${t}`].quaternion.setFromUnitVectors(Pa,Do.normalize()),Do.y-=.35,va.setFromUnitVectors(Pa,Do.normalize()),i.quaternion.identity().slerp(va,.45)}}}class Jd{constructor(e,t,s){this.r=e,this.player=t,this.collision=s}r;player;collision;yaw=0;pitch=.021;range=2.92;shift=.687;sensitivity=1;shake=0;shakeScale=1;fov=54;time=0;pivot=y();focus=y();away=y();actual=3;lift=1.453;pending=!0;bob=0;dist=3;offset=.6;orbit=0;get heading(){return this.yaw+this.orbit}right=y();shotFov=54;moving=!1;reverse=!1;photo=!1;speedFov=0;reset(e=this.player.yaw,t=.021){this.yaw=e,this.pitch=t,this.pending=!0,this.shake=0,this.orbit=0}look(e,t=!1){const s=t?0:e.lookX*this.sensitivity,i=t?0:e.lookY*this.sensitivity;this.yaw=Ue(this.yaw+s*.00257),this.pitch=E(this.pitch-i*.00232*(this.reverse?-1:1),this.photo?-1.51:-1.19,this.photo?1.36:.78),this.range=E(this.range+e.zoom,this.photo?.66:1.63,this.photo?12:6.42)}jolt(e){this.shake=ee(1,this.shake+e)}frame(e,t){const s=this.player.pos,i=this.player,o=this.r.cam,a=this.pending;this.pending=!1;const n=i.armed||!!t,c=i.speed,l=E((1.3-o.aspect)/.71),h=this.time+=e,d=M(3.1,6.2,c);let f=this.range+(this.photo?0:(n?.89:0)+d*.53+l*.74),p=this.shift*(this.photo?1:n?.61:1)*(1-l*.64)*(this.range/3)**.44;if(t){const P=t.x-s.x,L=t.z-s.z,D=ae(P,L),R=1-M(2.15,7.3,D);this.yaw=Bs(this.yaw,Oe(P,-L),10,e),this.orbit=le(this.orbit,-(.17+.462*R)*(1-.73*l),7.65,e),this.pitch=le(this.pitch,E(Oe(t.y-s.y-1.7,D+f),-.53,.212),7.4,e),f+=.18-.394*R,p=(.606+.095*R)*(1-.61*l)}else this.orbit&&(this.yaw=Ue(this.heading),this.orbit=0);this.offset=a?p:le(this.offset,p,5.7,e),this.dist=a?f:le(this.dist,f,7.4,e);const u=k(this.heading),m=T(this.heading),g=k(this.pitch),v=T(this.pitch);this.right.set(m,0,u),this.away.set(-u*v,-g,m*v);const b=(i.mood==="rest"?.82:i.mood==="death"?.63:1.327)+this.lift-1.327,x=s.y+b+(i.airborne?-.09:0)+.009*i.walk*k(i.step*U*2);(a||this.pivot.distanceToSquared(s)>64)&&this.pivot.set(s.x,x,s.z),this.pivot.x=le(this.pivot.x,s.x,19,e),this.pivot.z=le(this.pivot.z,s.z,19,e),this.pivot.y=le(this.pivot.y,x,i.airborne?13:11,e);const w=this.offset<0?this.right.clone().negate():this.right,z=this.collision.cameraDistance(this.pivot,w,H(this.offset));this.focus.copy(this.pivot).addScaledVector(w,z);const S=this.collision.cameraDistance(this.focus,this.away,this.dist);this.actual=a?S:ee(S,le(this.actual,S,10,e));const j=M(.39,1.81,this.actual);j<1&&(this.focus.lerp(this.pivot,1-j),this.actual=ee(this.actual,this.collision.cameraDistance(this.focus,this.away,this.dist))),o.position.copy(this.focus).addScaledVector(this.away,this.actual);const q=this.shake*this.shakeScale;o.position.x+=.037*q*T(h*117.6),o.position.y+=.046*q*k(h*138.25),this.shake*=Math.exp(-e*9.3),o.lookAt(this.focus),o.rotateZ(.014*q*k(h*73)),this.speedFov=le(this.speedFov,this.photo?0:d*4.3+Number(n)*2,4,e);const F=E(this.fov+this.speedFov+l*7,22,87);H(o.fov-F)>.02&&(o.fov=F,o.updateProjectionMatrix()),o.updateMatrixWorld(),i.opacity=this.photo&&this.actual<1.44?1:M(.35,1.12,this.actual),i.mat.uniforms.uFade.value=i.opacity,this.r.uniforms.uPlayer.value.copy(s),this.r.uniforms.uLantern.value.copy(s).add(Sm.set(-.22,.93,.31))}}const Sm=y(),Mm={CapsLock:"stroll",Digit2:"stroll",KeyJ:"attack",KeyK:"heavy",KeyQ:"guard",ShiftLeft:"run",ShiftRight:"run",AltLeft:"roll",KeyL:"roll",Space:"jump",KeyE:"interact",KeyF:"art",KeyR:"heavy",KeyZ:"spell",KeyX:"burst",KeyT:"heal",KeyG:"guide",Slash:"guide",KeyV:"draw",KeyM:"map",KeyN:"journal",KeyB:"pack",KeyI:"pack",KeyU:"realm",KeyO:"gear",F10:"settings",Digit1:"arts",KeyP:"photo",Escape:"pause",KeyH:"hud",Tab:"target",Enter:"confirm",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",Backspace:"cancel",KeyC:"stance",KeyY:"capture",BracketLeft:"prev",BracketRight:"next"},dh={0:"jump",1:"roll",2:"attack",3:"interact",4:"guard",5:"art",6:"spell",7:"heavy",8:"map",9:"pause",10:"run",11:"target",12:"heal",13:"guide",14:"burst",15:"stance"};class jm{constructor(e){this.canvas=e,window.addEventListener("keydown",s=>{if(s.metaKey||s.ctrlKey||s.code==="F5"||s.code==="F11"||s.code==="F12"||s.target?.matches("input,textarea,select")&&s.code!=="Escape")return;const i=Mm[s.code];if((s.code==="F10"||i&&this.live||s.code==="Tab"||s.code==="AltLeft")&&s.preventDefault(),!(s.repeat&&!(!this.live&&s.code.startsWith("Arrow")))){if(this.gamepad=!1,this.onGesture(),!this.live){(s.code==="Space"||s.code==="Enter")&&s.preventDefault(),i&&this.onMenuKey(i);return}this.keys.add(s.code),i&&this.put("key"+s.code,i)}}),window.addEventListener("keyup",s=>{this.keys.delete(s.code),this.lift("key"+s.code)}),window.addEventListener("blur",()=>{this.reset(),this.live&&this.autoPause&&this.onPause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.reset(),this.live&&this.autoPause&&this.onPause())}),e.addEventListener("contextmenu",s=>s.preventDefault()),e.addEventListener("wheel",s=>{this.live&&(this.zoom+=E(s.deltaY,-180,180)*.0047,s.preventDefault())},{passive:!1}),e.addEventListener("pointerdown",s=>{if(this.onGesture(),!this.live)return;const i=s.pointerType==="touch";if(this.gamepad=!1,!i&&s.button===1&&document.pointerLockElement!==e){this.tap("target"),s.preventDefault();return}if(i&&!this.touch&&(this.touch=!0,this.onTouch()),!(!i&&document.pointerLockElement===e)&&(!i&&this.allowLock&&!this.lockQueued&&this.lock(),!(i&&this.aimTouch>=0))){i&&(this.aimTouch=s.pointerId),this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,time:performance.now(),button:s.button,touch:i});try{e.setPointerCapture(s.pointerId)}catch{}s.button===2&&this.put("mouse2","guard"),s.preventDefault()}}),e.addEventListener("pointermove",s=>{if(!this.live||document.pointerLockElement===e)return;const i=this.pointers.get(s.pointerId);if(!i)return;const o=s.clientX-i.x,a=s.clientY-i.y;H(o)+H(a)>1&&(i.time=0),this.lookX+=o*(i.touch?1.57:1),this.lookY+=a*(i.touch?1.39:1),i.x=s.clientX,i.y=s.clientY});const t=s=>{const i=this.pointers.get(s.pointerId);i&&(this.pointers.delete(s.pointerId),i.touch&&(this.aimTouch=-1),this.live&&i.button===0&&!i.touch&&s.type==="pointerup"&&i.time>0&&performance.now()-i.time<360&&document.pointerLockElement!==e&&this.tap("attack"),i.button===2&&this.lift("mouse2"))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),document.addEventListener("pointerlockchange",()=>{this.lockQueued=!1;const s=this.captured;if(this.captured=document.pointerLockElement===e,this.captured&&!this.live){this.unlock();return}this.pointers.clear(),this.aimTouch=-1,s&&!this.captured&&this.live&&this.autoPause&&this.onPause()}),document.addEventListener("pointerlockerror",()=>{this.lockQueued=!1,this.allowLock=!1}),document.addEventListener("mousemove",s=>{!this.live||document.pointerLockElement!==e||(H(s.movementX)+H(s.movementY)>1&&(this.gamepad=!1),H(s.movementX)<360&&(this.lookX+=s.movementX),H(s.movementY)<360&&(this.lookY+=s.movementY))}),document.addEventListener("mousedown",s=>{!this.live||document.pointerLockElement!==e||(s.preventDefault(),this.gamepad=!1,s.button===0?this.put("mouse0","attack"):s.button===2?this.put("mouse2","guard"):s.button===1&&this.tap("target"))}),document.addEventListener("mouseup",s=>this.lift("mouse"+s.button)),window.addEventListener("gamepadconnected",s=>{this.padIndex<0&&(this.padIndex=s.gamepad.index)}),window.addEventListener("gamepaddisconnected",s=>{this.padIndex===s.gamepad.index&&this.detach()})}canvas;keys=new Set;sources=new Map;press=new Set;release=new Set;pointers=new Map;allowLock=!0;onPause=()=>{};onMenuKey=e=>{};onGesture=()=>{};onTouch=()=>{};touch=navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches;gamepad=!1;live=!1;autoPause=!1;captured=!1;lookX=0;lookY=0;zoom=0;moveX=0;moveZ=0;joyX=0;joyY=0;joyRun=!1;lockQueued=!1;aimTouch=-1;deadzone=.141;padIndex=-1;padPressed=new Set;lock(){if(!(this.touch||!this.allowLock||this.lockQueued||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.lockQueued=!0;const e=this.canvas.requestPointerLock();e&&e.catch(()=>{this.lockQueued=!1})}catch{this.lockQueued=!1}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.lockQueued=!1}bindButton(e,t){const s=i=>this.lift("touch"+i.pointerId);e.addEventListener("pointerdown",i=>{this.onGesture(),i.preventDefault(),i.stopPropagation(),e.setPointerCapture(i.pointerId),this.live?this.put("touch"+i.pointerId,t):this.onMenuKey(t)}),e.addEventListener("lostpointercapture",s),e.addEventListener("pointercancel",s),e.addEventListener("pointerup",s),e.addEventListener("contextmenu",i=>i.preventDefault())}joystick(e,t){let s=-1;const i=a=>{if(s!==a.pointerId)return;const n=e.getBoundingClientRect(),c=n.width*.39,l=(a.clientX-n.x-n.width*.5)/c,h=(a.clientY-n.y-n.height*.5)/c,d=ae(l,h);this.gamepad=!1,this.joyRun=d>(this.joyRun?1.01:1.145),this.joyX=l/W(1,d),this.joyY=-h/W(1,d),t.style.transform="translate("+this.joyX*c+"px,"+-this.joyY*c+"px)"};e.addEventListener("pointerdown",a=>{!this.live||s!==-1||(a.preventDefault(),s=a.pointerId,e.setPointerCapture(s),i(a))}),e.addEventListener("pointermove",i);const o=a=>{s===a.pointerId&&(s=-1,this.joyX=this.joyY=0,this.joyRun=!1,t.style.transform="")};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),e.addEventListener("lostpointercapture",o)}put(e,t){this.down(t)||this.press.add(t),this.sources.set(e,t)}lift(e){const t=this.sources.get(e);t&&(this.sources.delete(e),this.down(t)||this.release.add(t))}tap(e){this.press.add(e),this.release.add(e)}down(e){for(const t of this.sources.values())if(t===e)return!0;return!1}hit(e){return this.press.has(e)}up(e){return this.release.has(e)}end(){this.press.clear(),this.release.clear(),this.lookX=this.lookY=this.zoom=0}reset(){this.end(),this.keys.clear(),this.sources.clear(),this.pointers.clear(),this.orbitX=this.orbitY=0,this.aimTouch=-1,this.moveX=this.moveZ=this.joyX=this.joyY=0,this.joyRun=!1}padLook=0;orbitX=0;orbitY=0;axisKey;repeatTime=0;waitNeutral=!1;detach(){this.padIndex=-1;for(const e of this.padPressed){const t=dh[e];this.sources.delete("pad"+e),this.down(t)||this.press.delete(t)}this.padPressed.clear(),this.gamepad=!1,this.padLook=0,this.axisKey=void 0}menuStick(e,t,s){const i=W(H(e),H(t));if(i<.35){this.waitNeutral=!1,this.axisKey=void 0;return}if(this.waitNeutral||i<.55)return;const o=H(e)>H(t)?e>0?"right":"left":t>0?"down":"up";this.repeatTime-=s,(o!==this.axisKey||this.repeatTime<=0)&&(this.repeatTime=this.axisKey===o?.121:.39,this.axisKey=o,this.gamepad=!0,this.onMenuKey(o))}poll(e){const t=c=>Number(this.keys.has(c));let s=t("KeyD")-t("KeyA")+this.joyX,i=t("KeyW")-t("KeyS")+this.joyY;this.lookX+=e*760*(t("ArrowRight")-t("ArrowLeft")),this.lookY+=e*540*(t("ArrowDown")-t("ArrowUp"));const o=navigator.getGamepads?.(),a=o?.[this.padIndex]??o?.find(c=>c?.connected);if(this.padLook=this.orbitX=this.orbitY=0,a){this.padIndex>=0&&a.index!==this.padIndex&&this.detach(),this.padIndex=a.index;const[c=0,l=0,h=0,d=0]=a.axes,f=ae(c,l),p=ae(h,d),u=E((f-this.deadzone)/(.982-this.deadzone)),m=E((p-this.deadzone)/(.978-this.deadzone)),g=u/W(f,.001),v=m*(.39+.61*m)/W(p,.001);this.live?((u>.033||m>.018)&&(this.gamepad=!0),this.waitNeutral=f>.47,this.axisKey=void 0,s+=c*g,i-=l*g,this.padLook=h*v,this.lookX+=this.padLook*e*1068,this.lookY+=d*v*e*851):(this.menuStick(c,l,e),this.orbitX=h*v,this.orbitY=d*v);for(const[b,x]of Object.entries(dh)){const w=+b,z=a.buttons[w],S=z?.pressed||(w===6||w===7)&&z?.value>(this.padPressed.has(w)?.21:.47);S&&!this.padPressed.has(w)?(this.gamepad=!0,this.padPressed.add(w),this.live?this.put("pad"+b,x):this.onMenuKey(w===0?"confirm":w===1?"cancel":w===4?"prev":w===5?"next":w===12?"up":w===13?"down":w===14?"left":w===15?"right":x)):!S&&this.padPressed.has(w)&&(this.padPressed.delete(w),this.lift("pad"+b))}}else this.padIndex>=0&&this.detach();const n=W(1,ae(s,i));this.moveX=s/n,this.moveZ=i/n}}const ef=1,tf="skyfall.shijing.slot.1",sf="skyfall.shijing.options.1",cn=r=>r==="old"?"父亲旧剑":"照水",ll=r=>r==="blade"?"裂石":"回风",Nl=()=>({quality:devicePixelRatio>=2&&innerWidth<1260?1:2,gamma:1,fps:0,zoom:3.14,view:54,scale:1,bloom:1,vignette:1,foliage:1,showFps:!1,damage:!0,sound:.9,portrait:!0,auto:!0,sensitivity:1,deadzone:.14,sprint:"hybrid",assist:!0,volume:.72,music:.49,ambience:.67,shake:.8,inverted:!1,help:!0,tracking:!0,lock:!0,clock:!0,weather:"auto",difficulty:"normal"}),Ei=()=>({schema:ef,updated:0,elapsed:0,loc:{x:-1.81,z:8.57,zone:"surface"},yaw:-.097,chapter:0,seen:["square"],opened:[],cleared:[],circles:["home"],flags:[],souls:null,xp:0,level:1,copper:0,herbs:0,ore:0,crystals:0,essence:0,tea:2,balm:1,elixir:1,quick:0,gear:zt.slice(0,6).map(r=>r.name),skills:[],element:0,school:2,weapon:"old",art:"blade",oldRank:0,waterRank:0,hp:120,mp:68,charge:0,doses:3,last:"home",hour:14.08,target:"main",pin:null,defeats:0,victories:0,dodges:0,parries:0,finishers:0,combo:0}),Se=(r,e)=>r.flags.includes(e),wt=(r,e)=>{r.includes(e)||r.push(e)},Yr=r=>["petal","bamboo","spring"].filter(e=>Se(r,e)).length,It=r=>110+(r.level-1)*14+pt(r,"root")*10+pt(r,"hp"),Hs=r=>92+(r.level-1)*5+pt(r,"step")*4+pt(r,"energy"),P0=r=>68+(r.level-1)*6+pt(r,"soul")*5+pt(r,"mp"),ln=r=>60+(r.level-1)*6+pt(r,"root")*4+pt(r,"poise"),Ua=r=>3+Number(Se(r,"salve"))+Number(Se(r,"cup")),hn=r=>r.level>=10?1/0:58+25*r.level+3*(r.level-1)**2,Ql=r=>14+(r.level-1)*2+pt(r,"force")+pt(r,"attack")+(r.weapon==="old"?r.oldRank*4:6+r.waterRank*4),of=(r,e)=>{const t=e==="old"?r.oldRank:r.waterRank;return{copper:22+t*18,ore:1+t}},qm=["归家","三处浊痕","炉火重燃","山门来客","灰烬","归途"],Mr=r=>me(r/3600)+" 时 "+String(me(r/60)%60).padStart(2,"0")+" 分";function K1(r){if(!r||typeof r!="object")return!1;const e=r;return Number.isFinite(e.x)&&Number.isFinite(e.z)&&(e.zone==="surface"&&Math.abs(e.x)<155&&e.z>=-180&&e.z<=114||e.zone==="under"&&Math.abs(e.x)<36&&e.z>=-80&&e.z<24)}function Tm(){try{return af(localStorage.getItem(tf))}catch{return null}}function af(r){try{if(!r)return null;const e=JSON.parse(r);if(!e||e.schema!==ef||!K1(e.loc)||!e.updated)return null;const t=Ei();for(const i of Object.keys(t)){const o=e[i];typeof t[i]=="number"&&typeof o=="number"&&Number.isFinite(o)?Object.assign(t,{[i]:W(0,o)}):Array.isArray(t[i])&&Array.isArray(o)&&Object.assign(t,{[i]:[...new Set(o.filter(a=>typeof a=="string"&&a.length<90))]})}t.yaw=Number.isFinite(e.yaw)?e.yaw%(2*Math.PI):0,t.circles=t.circles.filter(i=>["home","floral","forest","pass","summit","cavern"].includes(i)),t.seen=t.seen.filter(i=>["square","well","smith","peaks","falls","bridge","flowers","valley","bamboo","brook","road","walk","rope"].includes(i)),t.level=E(me(t.level),1,10),t.chapter=E(me(t.chapter),0,5),n4(t),t.quick=E(me(t.quick),0,3),t.hp=E(t.hp,1,It(t)),t.mp=E(t.mp,0,P0(t)),t.doses=E(me(t.doses),0,Ua(t)),t.charge=E(t.charge,0,100),t.oldRank=E(me(t.oldRank),0,3),t.waterRank=E(me(t.waterRank),0,3);const s=i=>({x:i.x,z:i.z,zone:i.zone});return t.loc=s(e.loc),t.hour=t.hour%24,e.weapon==="river"&&Se(t,"riverSword")&&(t.weapon="river"),e.art==="flow"&&(t.art="flow"),K1(e.pin)&&(t.pin=s(e.pin)),K1(e.souls)&&Number.isFinite(e.souls.count)&&e.souls.count>0&&(t.souls={...s(e.souls),count:e.souls.count}),wt(t.circles,"home"),t.circles.includes(e.last)&&(t.last=e.last),["none","main","herbs","letter","spring","vista"].includes(e.target)&&(t.target=e.target),t}catch{return null}}function nf(r){try{return r.updated=Date.now(),localStorage.setItem(tf,JSON.stringify(r)),!0}catch{return!1}}function Fm(){const r=Nl();try{const e=JSON.parse(localStorage.getItem(sf)||"{}");for(const t of Object.keys(r))typeof e[t]==typeof r[t]&&Object.assign(r,{[t]:e[t]});r.gamma=E(r.gamma,.65,1.5),r.zoom=E(r.zoom,2,6),r.view=E(r.view,40,74),r.scale=E(r.scale,.6,1.5),[0,30,45,60,90,120].includes(r.fps)||(r.fps=0),r.bloom=E(r.bloom,0,2),r.vignette=E(r.vignette),r.foliage=E(r.foliage,.25,1.4),["clear","cloud","rain","snow","auto"].includes(r.weather)||(r.weather="auto"),r.quality=E(Math.round(r.quality),0,3),r.deadzone=E(r.deadzone,.04,.34),["hybrid","hold","toggle"].includes(r.sprint)||(r.sprint="hybrid"),r.sensitivity=E(r.sensitivity,.25,2.9);for(const t of["music","ambience","volume","shake","sound"])r[t]=E(r[t])}catch{}return r}function rf(r){try{localStorage.setItem(sf,JSON.stringify(r))}catch{}}const Ne=(r,e,t,s,i,o=2.31,a=0,n="surface")=>({id:r,name:e,kind:t,x:s,z:i,range:o,yaw:a,zone:n}),Q0=[Ne("father","林铁匠","person",10.98,-6,2.94,.18),Ne("aunt","姜婆婆","person",-5.12,2.65,2.72,1.19),Ne("seller","阿芷","person",-7.3,-4.57,2.59,2.37),Ne("hunter","顾山","person",-93.9,-87.2,2.88,4.57),Ne("guide","白衣客","person",-1.7,-99.3,3.12,2.53),Ne("well","古井","well",0,0,3.72),Ne("home","枫下","circle",3.26,5.36,2.31,.08),Ne("floral","桃花坡","circle",-73.6,44.1,2.35,-1.44),Ne("forest","听竹亭","circle",53.43,34.42,2.4,.12),Ne("pass","山门","circle",6.11,-86.12,2.4,.14),Ne("summit","望云台","circle",-90.2,-105.96,2.4,.39),Ne("cavern","井下石台","circle",-2.3,5.4,2.36,.19,"under"),Ne("eye","灵泉之眼","eye",-45.68,-33.96,3.02,.12),Ne("petal","桃枝上的浊痕","seal",-81.65,47.91,2.45,-.29),Ne("bamboo","竹节里的浊痕","seal",46.94,59.81,2.42,.16),Ne("spring","潭边的浊痕","seal",-46.66,-25.52,2.61,-.32),Ne("bridgeBox","桥下旧匣","chest",-43,20.43,2.38,2.61),Ne("walkBox","栈道木箱","chest",54.12,-82.21,2.26,2.96),Ne("peakBox","石台上的旧匣","chest",-29,-123.49,2.33,2.86),Ne("cliffBox","峡谷木箱","chest",136.6,-126.38,2.45,-1.59),Ne("valleyBox","临崖药箱","chest",4.5,80.2,2.59,3.14),Ne("brookBox","樵夫的木箱","chest",68.6,-6.8,2.44,-1.67),Ne("riverBox","苔封的铜箱","chest",9.11,-20.5,2.32,-1.33,"under"),Ne("memory","旧日的火钳","ember",9.87,-5.74,2.51,.45),Ne("anvil","铁砧","forge",11.41,-6.99,2.27,.17),Ne("gate","界碑","monument",118.14,-168.32,2.62,2.31),Ne("rope","攀绳回村","rope",0,8.07,2.45,0,"under"),Ne("blade","照水","blade",-.12,-51.12,2.7,.32,"under"),Ne("record","守井人手记","tablet",-5.66,-10.7,2.48,.63,"under")];for(const[r,[e,t]]of[[-5.7,6.7],[-24.28,12.12],[-57.71,31.02],[-80.01,53.3],[-101.4,61.5],[33.44,7.56],[53.45,23.28],[44.36,51.31],[53.88,72.76],[29.14,89.11],[-46.14,-37.8],[-25.53,-16.56],[6.12,-43.76],[-6.17,-58.18],[-95.4,-62.6]].entries())Q0.push(Ne("herb"+r,"青心草","herb",e,t,2.01,r*1.5));for(const[r,[e,t]]of[[-18.88,9.21],[-46.1,-27.4],[-70.22,38.71],[32.88,4.65],[57.61,13.15],[-5.38,-29.05],[-8,-64.2],[-69.75,-122.84],[27.35,-85.16],[74.1,-128.1],[132.7,-138.4],[-47.53,80.16],[-3.38,-6.35],[2.24,-42.29]].entries())Q0.push(Ne("ore"+r,"赤铜矿","ore",e,t,2.18,.12*r,r>=12?"under":"surface"));const st=Object.fromEntries(Q0.map(r=>[r.id,r])),Z1=Q0.filter(r=>r.kind==="circle"),Am=Q0.filter(r=>r.kind==="seal"),d0=(r,e,t,s,i,o=9,a="surface")=>({id:r,name:e,kind:t,x:s,z:i,range:o,zone:a}),$l=[d0("petal","失心樵夫","shade",-78.25,50.67,7),d0("spring","失心渔夫","shade",-48,-29.32,7.3),d0("bamboo","失心猎户","shade",47.44,56.18,7.1),d0("hill","山匪","duelist",-5.44,-61.15,8),d0("brook","山匪","duelist",66,-6.21,7.8),d0("wild","失心猎户","shade",-98.91,-68.22,7.3),d0("upper","浊影剑客","duelist",76.39,-134.58,7.3),d0("step","山匪","duelist",-27.87,-124.41,7.6),d0("cliff","浊影剑客","duelist",136.5,-130,7.5),d0("valley","失心樵夫","shade",-19.13,86.9,8.4),d0("lake","失心渔夫","shade",-46.27,70.39,7.9),d0("under1","井下浊影","shade",-3.4,-12.6,6.3,"under"),d0("watcher","沉渊守剑人","watcher",0,-44.1,10,"under"),d0("boss","黑衣人","boss",1.44,-104.9,12.5)],_r=Object.fromEntries($l.map(r=>[r.id,r])),Pm=Q0.filter(r=>r.kind==="herb"),fh=Q0.filter(r=>r.kind==="chest");function vn(r,e){return e.id==="father"?r.chapter<4:e.id==="guide"||e.id==="memory"?r.chapter>=4:e.kind==="seal"?!Se(r,e.id):e.kind==="blade"?!Se(r,"riverSword"):e.kind==="herb"||e.kind==="ore"?!r.opened.includes(e.id):!0}const cf={main:"灰烬",spring:"井底回声",letter:"山家书",herbs:"药篓空了",vista:"山川志",none:"自由游历"};function J1(r,e){let t=1/0,s;for(const i of e){const o=Ce(r.loc,i)+(r.loc.zone===i.zone?0:1e3);o<t&&(t=o,s=i)}return s}function Rs(r,e=r.target){let t=e==="main"?qm[r.chapter]:cf[e],s="",i="",o=null,a=!1;if(e==="main")switch(r.chapter){case 0:i="去铁匠铺找养父",s="十年过去了。林洛在铁匠铺长大，每天听着打铁声醒来。今晨炉火烧得通红，铁锤却迟迟没有落下。",o=st.father;break;case 1:{const n=Am.filter(l=>!Se(r,l.id)),c=J1(r,n);i="平息浊痕  "+Yr(r)+" / 3",s="花海、瀑布潭和竹林里都有村民被浊气侵扰。先破开他们的架势，再靠近紫黑色的浊痕，以旧剑净化。",o=c||st.father,c||(i="将残卷交还养父");break}case 2:i="回铁匠铺重铸旧剑",s="三处浊气都已散去，残卷上的剑诀渐渐清晰。回家去，问问养父，这柄剑究竟从何而来。",o=st.father;break;case 3:i="沿盘山道前往山门",s="北山传来一声长啸。一个黑衣人站在山门后，正在等你。留意他抬剑时的红光，卸势或闪避后再出手。",o=_r.boss;break;case 4:i="与山门下的白衣客交谈",s="铁锤落地的声音还在耳边。白衣客俯身从灰烬里拾起一件东西，向你招了招手。",o=st.guide;break;default:i="序章已完结",s="铁匠铺还留着养父打过的最后一柄剑。再回去看看，或循山路走向更远的地方。",o=Se(r,"ember")?null:st.memory,a=!0}else if(e==="herbs"){a=Se(r,"salve"),s="村西菜地旁的姜婆婆正在替受伤的村民熬药。把三株青心草交给她，她会教你怎样多装一口药。";const n=Se(r,"needHerbs")&&r.herbs<3;i=a?"药葫芦已扩充":n?"采青心草  "+r.herbs+" / 3":"拜访姜婆婆",o=a?null:n&&J1(r,Pm.filter(c=>vn(r,c)))||st.aunt}else if(e==="letter")a=Se(r,"letterDone"),i=a?"家书已送达":Se(r,"answer")?"将回信带给阿芷":Se(r,"letter")?"到群峰找顾山":"同集市的阿芷说话",s="阿芷的哥哥守在群峰西侧的山脊上。信里的桂花被压得很平，闻起来还像秋天。",o=a?null:Se(r,"letter")&&!Se(r,"answer")?st.hunter:st.seller;else if(e==="spring")a=Se(r,"riverSword"),s="村中古井通往地下暗河。顺着水声穿过井下石台，击败沉渊守剑人，可以取得水属古剑「照水」。",i=a?"已取得照水":r.loc.zone==="surface"?"沿古井下到暗河":r.cleared.includes("watcher")?"取出石中的古剑":"寻找沉渊守剑人",o=a?null:r.loc.zone==="surface"?st.well:r.cleared.includes("watcher")?st.blade:_r.watcher;else if(e==="vista"){const n=_e.filter(c=>!r.seen.includes(c.id));a=!n.length,i="踏访石井村  "+(13-n.length)+" / 13",s="沿两溪和山道走遍石井村。每到一处，山川志里就会多一段见闻。",o=J1(r,n.map(c=>({...c,zone:"surface"})))||null}return{goal:i,label:t,text:s,dest:o,done:a}}function Xr(r){const e=r.pin||Rs(r).dest;return!e||e.zone===r.loc.zone?e:r.loc.zone==="under"?st.rope:st.well}const Lm={father:"smith",aunt:"elder",seller:"vendor",hunter:"hunter",guide:"guide"},Cm=[["villager","郑伯",[[-2.9,-6.55],[.92,-4.33],[2.75,-.82],[2.39,3.11],[.84,6.38],[-2.1,3.87],[-3.45,-.53]]],["vendor","采药女",[[-7.3,6.17],[-11.13,6.86],[-15.32,8.67],[-20.98,11.49],[-24.77,13.65],[-14.63,8.45]]],["hunter","赶路人",[[12.56,.53],[17.56,.95],[22.01,2.69],[30.71,5.94],[37.76,7.29],[26.22,4.22],[19.76,2.4]]],["villager","挑夫",[[1.87,-14.73],[-.76,-20.26],[-5.68,-30.61],[-1.61,-21.46],[.76,-12.62]]],["elder","秦婶",[[4.37,7.83],[1.33,11.9],[-.04,17.1],[.34,21.4],[.02,26.17],[1.6,13.05]]]];class Dm{constructor(e,t,s){this.r=e,this.w=t,this.e=s,this.billet=xu(e,t.surface);function i(o,a,n=[],c=0){const l=new gn(e,t.surface,a,o.name);l.model.visible=!1,l.pos.set(o.x,t.land.support(o.x,o.z),o.z),l.yaw=o.yaw,l.floor=t.land.sole;const h={a:l,q:o,route:n,next:1,wait:c*.81,phase:0,working:!1};return a==="smith"&&(h.hammer=wu(l),l.workWeight=1),a==="vendor"&&n.length&&(l.mat.uniforms.uIndex.value=2),h}for(const o of Q0){if(o.kind!=="person")continue;const a=i(o,Lm[o.id]);this.cast.set(o.id,a),this.all.push(a)}for(const[o,[a,n,c]]of Cm.entries()){const[l,h]=c[0];this.all.push(i({id:"passer"+o,kind:"person",name:n,x:l,z:h,zone:"surface",range:1.82,yaw:1.72},a,c,o))}}r;w;e;billet;cast=new Map;all=[];time=0;get(e){return this.cast.get(e)?.a}update(e,t,s,i){if(this.w.zone!=="under"){this.time+=e;for(const o of this.all){const{a,q:n,route:c}=o,l=Ce(a.pos,t.pos),h=Ce(a.pos,this.r.cam.position),d=vn(s,n)&&h<57&&(!c.length||s.hour>5&&s.hour<20.51);if(a.model.visible=d,!d)continue;a.opacity=1-M(47,57,h);const f=i===n.id;if(f&&n.id==="guide"&&s.chapter===4)continue;const p=Oe(t.pos.x-a.pos.x,a.pos.z-t.pos.z),u=n.id==="father",m=l<(u?o.working?3.11:3.56:2.87)||f;let g=0,v=m?p:n.yaw;if(u){if(f&&s.chapter===2)continue;const b=this.time/1.616%1;o.working=!m,a.workWeight=le(a.workWeight,!m&&H(Ue(a.yaw-.205))<.21?1:0,14,e),m?a.action("work",o.phase):(a.action("work",b),o.phase<Di&&b>=Di&&a.workWeight>.99&&(a.action("work",Di),this.e.cue("forge",F0.clone(),.87,a)),v=.205),m||(o.phase=b)}else if(c.length){const b=c[o.next];o.wait-=e;const x=b[0]-a.pos.x,w=b[1]-a.pos.z,z=Oe(x,-w);if(m||(v=z),!m&&o.wait<0&&H(Ue(z-a.yaw))<.68){const S=a.pos.clone();this.w.land.move(a.pos,k(z)*e*1.23,-T(z)*e*1.23,.269),ae(x,w)<.32||Ce(S,a.pos)<.001&&e>.002?(o.next=(o.next+1)%c.length,o.wait=o.next===1?3.87:.56):g=1.23}}else!f&&n.id==="aunt"?a.action("bow",.27+.114*k(this.time*1.45)):a.action("idle",0);a.yaw=Bs(a.yaw,v,f?6.72:3.81,e),a.look=m?E(-Ue(p-a.yaw),-.71,.71):.32*k(this.time*.83+n.x),a.tilt=m?E((t.pos.y-a.pos.y)*.23,-.16,.17):0,a.speed=le(a.speed,g,11,e),a.pose(e)}}}separate(e){if(this.w.zone!=="under")for(const{a:t}of this.all){if(!t.model.visible)continue;const s=e.pos,i=Ce(t.pos,s);if(i<.61&&H(s.y-t.pos.y)<1.2){const o=Oe(s.x-t.pos.x,s.z-t.pos.z);this.w.c.move(s,k(o)*(.613-i),T(o)*(.613-i),.349,e.airborne)}}}}const Rm=7528399,Vm=16373380;function Em(r,e){const i=e?1.62:1.14;r.cyl(0,-.147,0,i,.351,"slab",8028797,24,i-.044),r.cyl(0,.036,0,i*.86,.041,"granite",7370873,32);for(const o of[.393,.64,.91,.978]){const a=i*o;r.ring(0,.058,0,a,a,.017,"bronze",o===.64?10194541:Xe,58,5)}for(let o=0;o<16;o++){const a=o/16*U,n=r.frame(0,.066,0,a);if(o%2)n.box(0,0,i*.551,.012,.022,.667*i,"bronze",10454370),n.box(0,0,i*.79,.074,.023,.075,"bronze",Xe,.785);else{for(let c=0;c<3;c++){const l=(.68+c*.08)*i;if(o/2&1<<c)n.box(0,0,l,.298,.012,.046,"bronze",Xe);else for(const h of[-.097,.097])n.box(h,0,l,.119,.012,.041,"bronze",Xe)}n.box(0,0,i*.496,.134,.025,.132,"bronze",12756861,.785),n.box(0,.018,i*.493,.091,.016,.091,"granite",5595995,.785)}}r.cyl(0,.06,0,i*.368,.043,"slab",4345938,32),r.ring(0,.082,0,i*.287,i*.287,.013,"metal",Xe,40,5);for(let o=0;o<8;o++)r.frame(0,.08,0,o*A/4).patch("bronze",Xe,5,4,(n,c,l)=>l.set((n-.5)*.137*k(c*A),.009+.017*k(c*A)*k(n*A),.367*c),.14,.35);if(r.ball(0,.098,0,.096,.035,.096,"bright",8308904,12),e)for(const o of[-1,1]){const a=r.frame(o*1.25,0,-1.1);a.cyl(0,.247,0,.21,.94,"granite",11252390,8,.122),a.cyl(0,.79,0,.187,.194,"slab",8028797,8,.317),a.cyl(0,.938,0,.295,.095,"bronze",Xe,8),a.loft([[.97,.195],[1.11,.187],[1.49,0]],"light",5688251,6);for(let n=0;n<6;n++)a.frame(0,.916,0,n*A/3).rod(y(0,0,.12),y(0,.293,.257),.045,.012,"bronze",Xe,6)}}function ph(r,e){const t=e==="seal",s=e==="soul",i=t?15876632:s?16759872:Rm,o=t?.56:s?.31:e==="eye"?1.054:.73;r.ring(0,0,0,o,o,.009,"bright",i,58,4),r.ring(0,.021,0,o*.962,o*.962,.004,"bright",i,58,4);for(let a=0;a<8;a++){const n=r.frame(0,0,0,a*A/4);n.box(0,0,o,.068,.012,.068,"bright",i,.785),n.box(0,-.013,o*.881,.012,.014,o*.14,"bright",i);for(let c=0;c<3;c++)n.box(.071+c*.04,0,o-.014,.01,.012,.045,"bright",i)}for(const a of[-1,1])r.frame(0,0,0,a*A/2).patch("bright",i,1,27,(c,l,h)=>{const d=o*(.87-.69*l),f=U*l;h.set(d*T(f),.034+l*.603+c*.009*k(l*A),d*k(f))},1,.7,(c,l)=>.4+.65*k(l*A))}function Bm(r,e){r.box(0,.238,0,.956,.46,.541,"timber",10249018),r.box(0,.046,0,1.05,.095,.617,"metal",Xt),r.box(0,.456,0,1.041,.061,.629,"bronze",Xe),r.box(0,.484,0,.944,.05,.487,"dark"),r.box(0,.517,0,.833,.071,.419,"bright",Vm),r.box(0,.538,0,.585,.053,.371,"linen",8922916),r.box(0,.394,.331,.133,.181,.036,"bronze",Xe),r.ring(0,.414,.342,.048,.048,.015,"metal",Xt,11,4);for(const i of[-1,1]){r.box(i*.417,.259,0,.069,.42,.604,"metal",Xt);for(const o of[.106,.239,.379])r.ball(i*.415,o,.308,.016,.016,.012,"bronze",Xe,6)}const s=e.frame(0,0,.3);s.box(0,.052,0,1.043,.131,.621,"wood",10249018);for(let i=0;i<6;i++){const o=(i-2.5)*.303;s.box(0,-.119+.382*T(o),.382*k(o),1.034,.055,.118,"wood",13011798,N(o,0,0));for(const a of[-1,1])s.box(.417*a,-.118+.382*T(o),.382*k(o),.054,.079,.125,"metal",Xt,N(o,0,0)),s.box(.506*a,.019+.169*T(o),.281*k(o),.027,.152,.182,"timber",10249018)}s.box(0,.047,.306,1.054,.074,.038,"bronze",Xe),s.box(0,.014,.323,.084,.159,.041,"bronze",14333558)}function Um(r,e){const t=oe(e*391+78);for(let i=0;i<12;i++){const o=r.frame(0,.014,0,i*U/12),a=.23+.26*t(),n=.27*t();o.patch("plain",Z(i%3===0?3245655:7250243,.73+t()*.4),4,6,(c,l,h)=>{h.set((c-.5)*.121*k(A*l),a*k(l*2.24),l*n+.017*k(c*A))},.091,.28,(c,l)=>.44+l*.81)}r.cyl(0,.286,0,.009,.59,"plain",11785847,6);const s=r.frame(0,.546,0,.54);for(let i=0;i<7;i++)s.frame(0,0,0,i*U/7).ball(0,.035,.043,.032,.058,.023,"light",15725764,7,N(.743,0,.016));s.ball(0,.064,0,.036,.033,.038,"bright",16757030,8)}function Gm(r,e){const t=oe(e.charCodeAt(0)*36);for(let s=0;s<6;s++){const i=.34*t()-.17,o=.34*t()-.17,a=r.frame(i,-.039,o,N(.47*(t()-.5),s*2,.73*(t()-.5))),n=.18+t()*.37;a.loft([[-.043,.109],[.162,.142],[n,.074],[n+.074,.003]],"granite",Z(3287346,.31+1.33*t()),6),a.ring(0,n-.009,0,.086,.08,.009,"bright",15090454,7,3)}}function Wm(r,e){const t=oe(e);for(let s=0;s<6;s++){const i=r.frame(t()*.41-.19,0,t()*.42-.2,N(t()-.44,0,t()-.63)),o=.119+t()*.249;i.loft([[-.079,.09],[o*.56,.13],[o,.098],[o+.054,0]],s%2?"metal":"granite",s%2?10575927:6639938,5),i.ring(0,o,0,.089,.093,.008,"bright",15767862,6,3)}}function Hm(r,e,t){switch(e.kind){case"eye":case"circle":Em(r,e.kind==="eye");break;case"herb":Um(r,t);break;case"ore":Wm(r,t);break;case"seal":Gm(r,e.id);break;case"monument":case"tablet":{r.box(0,.122,0,1.78,.358,.92,"granite",11842982),r.box(0,.439,0,1.047,.321,.693,"slab",13026488),r.box(0,1.43,0,.981,1.762,.438,"slab",9013382),r.box(0,1.558,.222,.59,1.223,.04,"granite",3750973),r.box(0,2.4,0,1.37,.26,.645,"granite",11512219),r.box(0,2.57,0,1.58,.082,.766,"slab",8158582);for(let s=0;s<3;s++)r.box(0,1.916-.342*s,.251,.19,.21,.022,"bronze",Xe,N(0,0,.785));break}case"ember":{r.box(0,.061,0,.658,.147,.324,"wood",9726790,.33),r.box(.092,.216,0,.159,.151,.241,"metal",Xt,.25),r.rod(y(.108,.216,.01),y(-.29,.158,.16),.031,.029,"wood");break}}}class Om{constructor(e,t,s){this.r=e,this.world=t,this.river=bu(s.model,s.mat);for(const[o,a]of Q0.entries()){if(["person","well","rope","forge"].includes(a.kind))continue;const n=a.zone==="under"?t.cave:t.land,c=a.zone==="under"?t.under:t.surface,l=n.floor(a.x,a.z),h=y(a.x,l,a.z),d=new $e(0),f=new $e;a.kind==="chest"?Bm(d,f):Hm(d,a,o);const p=d.finish(e,c,a.name);a.kind==="blade"&&p.add(this.river.root),p.position.copy(h),a.zone==="surface"&&["circle","eye"].includes(a.kind)&&p.quaternion.setFromUnitVectors(y(0,1,0),_a(a.x,a.z)),p.rotateY(a.yaw);const u={q:a,body:p,pos:h};if(a.kind==="chest"&&(u.lid=f.finish(e,p,"匣盖"),u.lid.position.set(0,.505,-.302)),["circle","eye","seal","blade"].includes(a.kind)){const m=new $e(0);ph(m,a.kind),u.fx=m.finish(e,p,"灵纹")}this.entries.push(u)}const i=new $e(0);ph(i,"soul"),i.ball(0,.42,0,.139,.218,.136,"fire",15377986,12),this.souls=i.finish(e,e.root,"残魂")}r;world;entries=[];souls;river;update(e,t,s){const i=this.r.cam.position;for(const o of this.entries){const a=o.q,n=a.zone===this.world.zone&&vn(s,a)&&o.pos.distanceToSquared(i)<(a.kind==="herb"||a.kind==="ore"?1024:5776);o.body.visible=n,n&&(o.lid&&(o.lid.rotation.x=le(o.lid.rotation.x,s.opened.includes(a.id)?-1.834:0,7,t)),a.kind==="blade"&&(this.river.mat.uniforms.uSteel.value=.361+.115*k(e*1.673)),o.fx&&(o.fx.visible=a.kind!=="circle"||s.circles.includes(a.id),a.kind==="blade"&&o.fx.scale.setScalar(.52),o.fx.position.y=(a.kind==="blade"?.596:.187)+(a.kind==="seal"?.553:.048)*(.5+.5*k(e*1.76+a.x)),o.fx.rotation.y=e*(a.kind==="seal"?-1.416:.338),a.kind==="seal"&&(o.fx.rotation.x=.34*T(e*2.4))))}if(this.souls.visible=!!s.souls&&s.souls.zone===this.world.zone,s.souls){const{x:o,z:a}=s.souls;this.souls.position.set(o,this.world.c.support(o,a)+.11+.063*k(e*2.66),a),this.souls.rotation.y=e*.88}}}class lf{onSignal=e=>{};onTip=e=>{};onImpact=e=>{};onChange=()=>{};onBoss=()=>{};onDeath=()=>{};orient=e=>{};cue(e,t,s=1,i){this.onSignal({name:e,at:t,power:s,actor:i})}tip(e,t,s){this.onTip({text:e,sub:t,rare:s})}damage(e,t,s="hit"){this.onImpact({at:e,text:t,mode:s})}}const uh=y(),Vt=y(),Ss=y(),cs=y(),Et=y(),Js=y(),eo=y(),j0=new Ae,ba=["hip","body","neck","head","upperL","foreL","handL","upperR","foreR","handR","weapon","thighL","thighR","shinL","shinR","footL","footR"],ya=new Ae,mh=y(0,1,0);class Nm{strike="";elapsed=1;release=.31;origin=y();resting=ba.map(()=>new Ae);locked=!1;point=y();clear(){this.elapsed=1,this.pending=0,this.strike="",this.locked=!1}meet(e){this.strike=e,this.pending=0}crossing(e,t,s=0){if(t.tip(0,Ss),t.tip(-1,Et).sub(Ss).normalize(),s>0){const f=Math.min(.076,s);cs.set(.285,1.163,-.506).applyAxisAngle(mh,-t.yaw).add(t.pos),Ss.lerp(cs,1-Math.exp(-23*f)),cs.set(-.572,.636,-.52).normalize().applyAxisAngle(mh,-t.yaw);const p=Et.angleTo(cs);j0.setFromUnitVectors(Et,cs).slerp(ya,1-Math.min(1,f*24/Math.max(.001,p))),Et.applyQuaternion(j0)}e.tip(0,Vt);const i=uh.copy(Vt).sub(Ss),o=i.dot(Et),a=E(o,.244,1.053),n=E(.419+.58*(i.length()-.821),.308,.885),c=Math.max(0,i.lengthSq()-o*o),l=Math.sqrt(Math.max(0,1.087*1.087-c)),h=l>0?E(n,Math.min(a,o-l),Math.max(a,o+l)):a;let d=h;if(this.locked){let f=-100;for(let p=0;p<=18;p++){const u=.209+.827*p/18,m=cs.copy(Et).multiplyScalar(u).sub(i),g=m.length(),v=m.dot(this.previous)/Math.max(.001,g),b=.47*(u-h)**2+19*Math.max(0,g-1.082)+2*Math.max(0,.26-g);v-b>f&&(f=v-b,d=u)}d=d*.916+h*.084}return eo.copy(Ss).addScaledVector(Et,d),Js.subVectors(eo,Vt),Js.length()}previous=y();sample=y();pending=0;held=y();orient(e,t,s=1){const{weapon:i}=e.b,o=cs.copy(t);i.parent.worldToLocal(o).sub(i.position),!(o.lengthSq()<1e-8)&&(Et.set(0,-1,0).applyQuaternion(i.quaternion),j0.setFromUnitVectors(Et,o.normalize()),s<1&&j0.slerp(ya,1-s),i.quaternion.premultiply(j0))}limit(e,t,s){e.tip(0,Vt);const i=e.tip(-1,this.sample).sub(Vt).normalize();if(this.locked&&s>0){const o=this.previous.angleTo(i);o>t*s&&(j0.setFromUnitVectors(this.previous,i),j0.slerp(ya,1-t*s/o),i.copy(this.previous).applyQuaternion(j0),this.orient(e,cs.copy(Vt).add(i)))}}remember(e){ba.forEach((t,s)=>this.resting[s].copy(e.b[t].quaternion)),this.origin.copy(e.b.hip.position)}update(e,t,s,i,o=s){const a=e.a;if(!e.active||!a.model.visible||!a.sword){this.clear();return}const n=this.strike==="parry",c=!!this.strike||t.guard>.1&&e.aggro&&e.timeToHit<.183&&e.distance<3.811,l=t.sword&&c;if(this.pending>0&&(ba.forEach((d,f)=>a.b[d].quaternion.copy(this.resting[f])),a.b.hip.position.copy(this.origin),s=o),l){const d=this.strike?0:e.timeToHit;this.crossing(a,t,d);const f=this.strike?1:Math.min(1,s*1.528/(d+s));this.locked?(j0.setFromUnitVectors(this.previous,Js.normalize()),j0.slerp(ya,1-f),this.orient(a,cs.copy(this.previous).applyQuaternion(j0).add(Vt))):this.orient(a,eo,f)}if(this.limit(a,l?32:28,s),a.carry.progress=1,a.carry.align(a,this.locked?s:0),!this.strike&&this.elapsed<this.release){this.elapsed+=s;const d=1-M(.009,this.release,this.elapsed);a.tip(-1,Js).sub(a.tip(0,Vt)).normalize(),j0.setFromUnitVectors(Js,this.held).slerp(ya,1-d),Js.applyQuaternion(j0);for(let f=0;f<ba.length;f++)a.b[ba[f]].quaternion.slerp(this.resting[f],d);a.b.hip.position.lerp(this.origin,d),this.orient(a,a.tip(0,Vt).add(Js))}if(a.fitSleeves(),this.strike){if(l){this.crossing(a,t),this.orient(a,eo);const d=a.tip(-1,Et).sub(Vt).angleTo(this.previous);if(this.locked&&o>0&&d>o*35&&this.pending+o<.034){this.limit(a,34,o),this.pending+=o,this.remember(a),this.previous.copy(a.tip(-1,Et)).sub(a.tip(0,Vt)).normalize();return}this.point.copy(eo);const f=a.tip(-1.11,cs);if(Js.lengthSq()>Vt.distanceToSquared(f)){const p=t.tip(-1.11,this.sample),u=Ss.distanceTo(p)-.004;if(this.point.lerpVectors(Vt,f,.994),Ss.distanceToSquared(this.point)>u*u){const m=uh.subVectors(Vt,Ss),g=m.length(),v=Vt.distanceTo(f)-.017,b=(g*g+u*u-v*v)/(2*g);m.multiplyScalar(1/g),eo.copy(Ss).addScaledVector(m,b),Et.subVectors(this.point,eo),Et.addScaledVector(m,-Et.dot(m)).normalize(),this.point.copy(eo).addScaledVector(Et,Math.sqrt(Math.max(0,u*u-b*b))),this.orient(a,this.point)}this.orient(t,this.point)}}else this.point.copy(t.pos),this.point.y+=1.213;i.cue(this.strike,this.point.clone()),l&&(this.elapsed=0,this.release=n?.312:.227,this.remember(a),this.held.copy(a.tip(-1,Et)).sub(a.tip(0,Vt)).normalize()),this.strike="",this.pending=0}this.previous.copy(a.tip(-1,Et)).sub(a.tip(0,Vt)).normalize(),this.locked=!0}}const ec=y(),sr=y(),tc=(r,e)=>Oe(e.pos.x-r.p.x,r.p.z-e.pos.z);function Ga(r,e){ec.copy(r.p),ec.y+=1.247,sr.subVectors(e.pos,r.p),sr.y+=e.elite?.118:0;const t=sr.length();return t<.47||r.c.cameraDistance(ec,sr.normalize(),t-.22)>=t-.225}class Qm{flick=0;cool=0;latch=!1;hidden=0;check=0;intent(e){const{input:t,cam:s}=e;return t.moveX*t.moveX+t.moveZ*t.moveZ>.057?s.yaw+Oe(t.moveX,t.moveZ):s.yaw}reset(){this.flick=this.cool=this.check=this.hidden=0,this.latch=!1}attack(e,t){const s=this.intent(e),i=e.lock||(e.prefs.assist?this.pick(e,t,s,1.26):null);return{target:i,yaw:i?tc(e,i):s}}defend(e){return e.lock||(e.prefs.assist?this.pick(e,8.1,e.cam.yaw,1.59):null)}pick(e,t,s,i=A,o=0){let a=null,n=1/0;for(const c of e.all){if(c===e.lock||!c.active||c.hp<=0||c.spec.zone!==e.zone||H(c.pos.y-e.p.y)>3.4)continue;const l=Ce(e.p,c.pos);if(l>t)continue;const h=Ue(tc(e,c)-s);if(H(h)>i||o&&o*h<.021)continue;const d=o?H(h)*5.2+l*.174:l+H(h)*3.23-(c.aggro?1.56:0);d>=n||!Ga(e,c)||(n=d,a=c)}return a}frame(e,t){const{input:s,cam:i}=e;if(s.hit("target")){const d=e.lock;e.lock=d?null:this.pick(e,15.5,i.yaw),e.lock?e.e.cue("lock",e.lock.pos):d||i.reset(e.hero.yaw,-.137),this.reset(),this.cool=.222;return}const o=e.lock;if(!o)return;if(o.hp<=0||o.distance>19||!o.active){e.lock=null,this.reset();return}if(this.check-=t,this.check<=0&&(this.check=.096,this.hidden=Ga(e,o)?0:this.hidden+this.check,this.hidden>.763)){e.lock=null,this.reset();return}H(s.padLook)<.29&&(this.latch=!1),this.cool=W(0,this.cool-t);const a=H(s.padLook)>.712&&!this.latch;a&&(this.latch=!0),this.flick=this.flick*Math.exp(-t*10)+(s.gamepad?0:E(s.lookX,-112,112));const n=Number(s.hit("next"))-Number(s.hit("prev"));if(this.cool>0&&!n){this.flick=0;return}const c=n||(a?Math.sign(s.padLook):H(this.flick)>73?Math.sign(this.flick):0);if(!c)return;this.flick=0,this.cool=.273;const l=tc(e,o),h=this.pick(e,15.5,l,A,c);h&&(e.lock=h,this.hidden=0,e.e.cue("lock",h.pos))}}const Ms=(r,e,t,s,i,o,a,n)=>({duration:r,hit:e,damage:t,poise:s,reach:i,arc:o,cost:a,drift:n}),ro={light:Ms(.529,.376,1,11,2.35,1.235,10,.475),reverse:Ms(.512,.394,1.04,14,2.47,1.4,11,.47),finish:Ms(.722,.565,1.68,26,2.76,1.12,17,.75),heavy:Ms(.874,.564,1.97,35,2.77,.96,22,.932),lunge:Ms(.697,.429,2.63,37,3.36,.922,17,2.29),wheel:Ms(.876,.413,2.24,31,3.59,A,19,.68),spell:Ms(.808,.476,2.09,22,13,.677,8,0),burst:Ms(1.41,.461,4.88,69,5.71,A,0,1.17),riposte:Ms(.952,.414,4.1,0,2.78,.81,0,.68)},sc=r=>Object.hasOwn(ro,r),to=(r,e)=>Oe(e.x-r.x,r.z-e.z),f0=(r,e)=>r.clone().add(y(0,e,0)),oc=(r,e,t)=>1-(1-M(r,e,t))**2,$m={shade:64,duelist:93,watcher:235,boss:354},Im={shade:46,duelist:64,watcher:86,boss:105},Ym={shade:2.27,duelist:2.84,watcher:3.2,boss:3.6},_m={shade:14,duelist:18,watcher:24,boss:25};class hf{constructor(e,t,s,i){this.spec=s,this.index=i,this.kind=s.kind,this.boss=s.kind==="boss",this.elite=this.boss||s.kind==="watcher",this.a=new gn(e,t,this.elite?"stranger":"bandit",s.name),this.a.animTime+=i*.419,this.a.armed=!0,this.spawn=y(s.x,0,s.z),this.a.model.visible=!1}spec;index;contact=new Nm;a;spawn;kind;state="patrol";hp=0;maxHp=0;guard=0;maxGuard=0;clock=0;duration=0;wait=.42;seq=0;cooldown=0;aggro=!1;active=!1;hit=!1;second=!1;distance=1/0;vx=0;vz=0;alert=0;boss=!1;elite=!1;attack="light";get pos(){return this.a.pos}get id(){return this.spec.id}get preparation(){return this.attack==="heavy"?.268:.187}get swingTime(){return(this.attack==="heavy"?.924:this.attack==="lunge"?.724:.663)*(this.second?.81:1)}get timeToHit(){if(this.state!=="wind"&&(this.state!=="attack"||this.hit))return 1/0;const e=(ro[this.attack].hit-this.preparation)/(1-this.preparation);return(this.state==="wind"?this.duration+this.swingTime*e:this.duration*e)-this.clock}start(e,t=0){this.state=e,this.duration=t,this.clock=0,this.hit=!1}reset(e,t){this.contact.clear();const s=t.difficulty==="story"?.79:t.difficulty==="hard"?1.23:1;this.hp=this.maxHp=Math.round($m[this.kind]*s),this.guard=0,this.maxGuard=Im[this.kind]*s,this.spawn.y=e.support(this.spawn.x,this.spawn.z),this.pos.copy(this.spawn),this.a.yaw=this.index*1.23%U,this.a.hit=this.a.steel=0,this.a.opacity=1,this.vx=this.vz=0,this.start("patrol"),this.seq=0,this.wait=.59,this.cooldown=0,this.aggro=!1,this.active=!0,this.second=!1,this.alert=0,this.a.action("idle",0)}}class df{constructor(e,t,s,i,o,a,n,c,l){this.r=e,this.hero=s,this.input=o,this.cam=a,this.prefs=c,this.e=l,this.s=n,this.c=i,this.all=t?$l.map((h,d)=>new hf(e,t,h,d)):[]}r;hero;input;cam;prefs;e;all;get p(){return this.hero.pos}s;c;zone="surface";energy=100;armor=0;tired=0;grace=0;latest=0;fatigue=0;combo=0;comboGap=0;lock=null;threatened=!1;lastEnemy=null;artCD=0;spellCD=0;drinkCD=0;wind=0;parry=0;guard=!1;current=null;autoStow=0;forceDraw=!1;slow=0;freeze=0;damage=0;boost=0;flash=0;velocity=y();fall=0;distance=0;aim=new Qm;buffer="";queue=0;runTime=0;runToggle=!1;strolling=!1;dodgeBuffer=0;guardBuffer=0;deflect=0;give=y();jumpBuffer=0;evadeX=0;evadeZ=0;lead=-1;heavyTime=0;time=0;tipTimeout=0;lastGround=y();idleJump=0;journey=y();finishReady=!1;failed=!1;available(e){return e.spec.zone===this.zone&&!this.s.cleared.includes(e.id)&&(!e.boss||this.s.chapter===3)&&(!(e.id==="petal"||e.id==="spring"||e.id==="bamboo")||!Se(this.s,e.id))}sync(e=!1){for(const t of this.all)this.available(t)?(e||!t.active)&&t.reset(this.c,this.prefs):(t.active=!1,t.aggro=!1,t.a.model.visible=!1);e&&(this.cancel(),this.energy=Hs(this.s),this.armor=0,this.tired=0,this.parry=0,this.slow=0,this.freeze=0,this.combo=0,this.comboGap=0,this.artCD=this.spellCD=this.drinkCD=this.autoStow=this.fatigue=this.latest=this.wind=this.damage=this.boost=0,this.grace=.63,this.forceDraw=!1,this.lead=-1,this.hero.hit=this.hero.steel=0,this.hero.action("idle",0),this.hero.armed=!1,this.hero.carry.progress=0,this.failed=!1,this.lastGround.copy(this.p))}cancel(){this.velocity.setScalar(0),this.fall=0,this.guard=!1,this.heavyTime=0,this.buffer="",this.queue=0,this.runTime=0,this.runToggle=!1,this.current=null,this.aim.reset(),this.hero.movement.reset(),this.deflect=0,this.give.setScalar(0),this.dodgeBuffer=this.guardBuffer=this.jumpBuffer=0,this.hero.speed=0,this.hero.airborne=!1,this.hero.guard=0,this.hero.walk=0,this.hero.air=0,this.hero.charge=0,this.hero.intent=!1,this.hero.fallSpeed=0,this.idleJump=0,this.lock=this.lastEnemy=null,this.threatened=!1,this.hero.action("idle",0)}get isDead(){return this.current?.kind==="death"||this.s.hp<=0}get canAct(){return!this.current&&!this.hero.airborne}get canUse(){return!this.current&&!this.guard&&!this.heavyTime&&!this.hero.airborne}get pending(){return this.all.find(e=>e.active&&e.aggro&&e.hp>0&&e.distance<9)}get staggered(){return this.all.find(e=>e.active&&e.state==="exposed"&&e.hp>0&&e.distance<=2.68&&(!this.lock||this.lock===e)&&Ga(this,e))}get timeScale(){return this.freeze>0?.037:this.slow>0?.34:1}inform(e){this.tipTimeout<=0&&(this.e.tip(e),this.tipTimeout=1.25)}takeEnergy(e){return this.energy+.001<e||this.tired>.01?(this.inform("体力不足"),!1):(this.energy=W(0,this.energy-e),this.fatigue=.53,this.energy<.4&&(this.tired=.67),!0)}spark(e){this.s.charge=E(this.s.charge+e,0,100)}ready(e=4.2){this.hero.armed||this.e.cue("draw",this.p),this.autoStow=W(this.autoStow,e),this.hero.armed=!0}set(e,t,s=0,i=0,o=0,a=null){this.current={kind:e,advance:0,time:0,duration:t,hit:!1,times:0,x:s,z:i,startYaw:this.hero.yaw,charge:o,lock:a},this.guard=!1,this.parry=0,this.heavyTime=0,this.hero.action(e,0)}roll(e,t){const s=this.hero;if(s.airborne||this.isDead||this.current?.kind==="break")return;if(this.current&&this.current.kind!=="impact"){const c=this.current;if(c.kind==="dodge"&&c.time<.386||c.kind!=="dodge"&&c.time/c.duration<.4)return}if(this.dodgeBuffer=0,!this.takeEnergy(this.s.school===0?16:19))return;const i=ae(e,t)<.1,o=i?this.cam.yaw+A:Oe(e,-t),a=this.lock?to(this.p,this.lock.pos):i?this.cam.yaw:o,n=k(o-s.yaw);this.lead=H(n)>.27?Math.sign(n):-this.lead,s.movement.beginEvade(s.yaw,o,a,this.lead),this.velocity.set(0,0,0),this.guardBuffer=0,this.jumpBuffer=0,this.set("dodge",om,k(o),-T(o)),this.grace=.371,this.e.cue("dodge",this.p)}swing(e,t=0){if(this.hero.airborne||this.isDead)return;const s=this.s,i=this.staggered;i&&(e==="light"||e==="heavy")?e="riposte":e==="light"&&(this.comboGap<=0&&(this.combo=0),e=["light","reverse","finish"][this.combo%3]);const o=e==="wheel"||e==="lunge",a=e==="spell"?W3(s):o?10:0;if(o&&this.artCD>0||e==="spell"&&this.spellCD>0){this.inform("招式尚未调息");return}if(s.mp<a){this.inform("法力不足");return}if(e==="burst"&&s.charge<99.9){this.inform("剑意未满");return}const n=ro[e];if(e!=="riposte"&&e!=="burst"&&!this.takeEnergy(n.cost))return;s.mp-=a,o&&(this.artCD=4.6*Cr(s)),e==="spell"&&(this.spellCD=5.9*Cr(s)),e==="burst"&&(s.charge=0,this.grace=1.39),e==="riposte"&&(this.grace=1);const c=this.aim.attack(this,e==="spell"?13.6:n.reach+n.drift+1),l=e==="riposte"?i:c.target,h=l?to(this.p,l.pos):c.yaw,d=l?ee(n.drift,W(0,Ce(this.p,l.pos)-.938)):n.drift,f=y().copy(this.p);d>0&&this.c.move(f,k(h)*d,-T(h)*d);const p=E((f.x-this.p.x)*k(h)-(f.z-this.p.z)*T(h),0,d);this.hero.movement.beginCut(this.hero,p,h),this.set(e,n.duration,k(h),-T(h),t,l||null),this.current.advance=p,this.ready(),["light","reverse","finish"].includes(e)?(this.combo=(this.combo+1)%3,this.comboGap=1.13):this.combo=0,(o||e==="spell"||e==="burst")&&(this.hero.steel=1),this.e.cue(e==="burst"?"burst":o?"skill":e==="spell"?"spell":e==="heavy"||e==="finish"?"strong":"swing",this.p,1,this.hero)}useMedicine(){this.heal()}heal(){if(this.drinkCD>0)return;const e=Oc(this.s);if(!Wc(this.s)){this.inform(this.s.quick===0?"药已用尽，归元阵打坐可补满":fo[this.s.quick]+"已用尽，请在行囊中切换");return}if((!e.hp||this.s.hp>=It(this.s))&&(!e.mp||this.s.mp>=P0(this.s))&&(!e.qi||this.s.charge>=100)){this.inform("气息充盈，无需服用");return}this.set("heal",.812),this.drinkCD=1.25}hitTest(e,t){const s=this.s,i=ro[e];let o=0;for(const a of this.all){if(!a.active||a.hp<=0||H(a.pos.y-this.p.y)>2.62||e==="riposte"&&a!==t.lock)continue;const n=Ce(a.pos,this.p);if(n>i.reach+.14||!Ga(this,a))continue;const c=to(this.p,a.pos);if(H(Ue(c-this.hero.yaw))>i.arc&&n>1||e==="spell"&&t.lock&&a!==t.lock&&Ce(t.lock.pos,a.pos)>2.36)continue;const l=e==="riposte"||Math.random()<E3(s),h=e==="heavy"?1+t.charge*.81:e==="spell"&&s.weapon==="river"?1.42:1,d=Math.round(Ql(s)*i.damage*h*r4(s,e)*(l?B3(s):1)*(a.boss?.94:1));this.hurtFoe(a,d,i.poise*(1+t.charge*.71)*Gc(s)*(e==="burst"&&s.element===0?1.15:1),l,e),o++,e==="spell"&&this.e.cue("crystal",f0(a.pos,1.17),1.5)}o>0&&(this.freeze=W(this.freeze,e==="heavy"||e==="riposte"?.102:.055),this.cam.jolt(e==="heavy"||e==="burst"?.87:.46),e==="riposte"?(s.finishers++,s.hp=ee(It(s),s.hp+18+(s.school===6?Math.round(It(s)*.1):0)),s.mp=ee(P0(s),s.mp+19),this.spark(23),this.e.cue("execute",this.p)):(["light","reverse","finish","heavy"].includes(e)&&(s.mp=ee(P0(s),s.mp+(s.element===1?6.5:4.8)*ee(o,2)),s.school===6&&(s.hp=ee(It(s),s.hp+2*ee(o,2)))),e!=="burst"&&this.spark(7.6*ee(2,o))))}hurtFoe(e,t,s,i,o){e.hp=W(0,e.hp-t),e.guard=ee(e.maxGuard,e.guard+s),e.cooldown=2.84,e.a.hit=1,e.aggro=!0,e.alert=4.71,this.lastEnemy=e,this.e.damage(f0(e.pos,1.45),String(t),i?"crit":"hit"),this.e.cue("impact",f0(e.pos,1.26),i?1.54:1,e.a);const a=e.guard>=e.maxGuard&&e.state!=="exposed";if(e.hp<=0){this.kill(e);return}if(o==="riposte"?(e.guard=0,e.start("reel",.92)):a?this.expose(e):e.state!=="exposed"&&(!e.elite&&(e.state!=="attack"&&e.state!=="wind"||o==="heavy")||o==="burst")&&(e.start("reel",i?.423:.282),e.wait=.17),!e.elite&&o!=="riposte"){const n=o==="heavy"||o==="lunge"?.41:.138;this.c.move(e.pos,k(this.hero.yaw)*n,-T(this.hero.yaw)*n,.33)}}expose(e){e.start("exposed",e.elite?2.62:2.38),e.guard=e.maxGuard,e.cooldown=3.1,this.e.cue("break",f0(e.pos,1.25)),this.e.damage(f0(e.pos,1.95),"破势","parry")}kill(e){e.start("lost",1.48),e.aggro=!1,e===this.lock&&(this.lock=null),this.s.victories++;const t=e.boss?175:e.elite?116:e.kind==="shade"?34:47,s=e.elite?53:e.kind==="shade"?8:14;this.s.xp+=t,this.s.copper+=s,this.s.essence+=e.elite?3:1,e.elite&&(this.s.crystals+=2),wt(this.s.cleared,e.id),this.e.damage(f0(e.pos,1.95),"修为 +"+t,"xp"),e.boss||this.e.tip(e.kind==="shade"?"浊气消散":"击败 · "+e.spec.name,"铜钱 +"+s+(e.id==="watcher"?"　石台上的剑光重新亮了起来":"")),e.boss&&(this.s.chapter=4,this.e.onBoss()),this.e.cue(e.elite?"victory":"fall",e.pos),this.slow=e.elite?.47:.163,this.e.onChange()}receive(e){const t=this.current,s=e.attack,i=ro[s],o=i.reach+(e.elite?.22:0),a=Ce(this.p,e.pos),n=H(this.p.y-e.pos.y);if(this.isDead||n>2.5||a>o||H(Ue(to(e.pos,this.p)-e.a.yaw))>i.arc+.13||!Ga(this,e))return;if(this.grace>0){t?.kind==="dodge"&&t.time<=.198&&(this.s.dodges++,this.spark(24),this.slow=.324,this.e.cue("perfect",this.p),this.e.damage(f0(this.p,1.86),"无隙","parry"));return}const c=this.guard&&H(Ue(to(this.p,e.pos)-this.hero.yaw))<1.8,l=s==="heavy"||s==="finish"?1.38:s==="lunge"?1.14:1,h=this.prefs.difficulty==="story"?.57:this.prefs.difficulty==="hard"?1.34:1;let d=W(2,Math.round(_m[e.kind]*h*l*98/(98+U3(this.s))));if(c&&this.parry>0){e.guard=ee(e.maxGuard,e.guard+W(25,i.poise*2.21)*Gc(this.s)),e.cooldown=3,this.s.parries++,this.spark(28),this.s.mp=ee(P0(this.s),this.s.mp+8),this.armor=W(0,this.armor-22),this.energy=ee(Hs(this.s),this.energy+18),this.e.damage(f0(this.p,1.84),"卸势","parry"),e.contact.meet("parry"),this.deflect=.127,this.grace=.41,this.freeze=.101,this.slow=.198,this.cam.jolt(.47),e.guard>=e.maxGuard?this.expose(e):e.start("reel",.88),this.parry=0;return}if(this.armor+=i.poise*(c?.68:1),this.latest=2.86,c?(this.energy=W(0,this.energy-12*l),this.fatigue=.71,d=Math.round(d*.234),e.contact.meet("clash")):this.e.cue("hurt",f0(this.p,1.11)),this.s.hp=W(0,this.s.hp-d),this.s.school===5&&this.spark(6),this.grace=.53,this.damage=c?.17:.535,this.hero.hit=c?.32:.84,this.cam.jolt(c?.3:.82),this.e.damage(f0(this.p,1.42),String(d),"hurt"),this.s.hp<=0){this.die();return}this.armor>=ln(this.s)||c&&this.energy<.5?(this.armor=ln(this.s),this.tired=1.1,this.set("break",1.37),this.e.cue("break",this.p),this.e.tip("架势崩解")):c||this.set("impact",.43),c?this.give.set(k(e.a.yaw)*.135,0,-T(e.a.yaw)*.135):this.c.move(this.p,k(e.a.yaw)*.341,-T(e.a.yaw)*.341,.359,this.hero.airborne)}die(){this.current?.kind!=="death"&&(this.s.hp=0,this.lock=null,this.set("death",1.93),this.e.cue("fall",this.p),this.e.onChange())}think(e,t,s){const i=e.a,o=e.distance=Ce(this.p,e.pos);if(!e.active||e.spec.zone!==this.zone){i.model.visible=!1;return}if(o>64&&e.state!=="lost"&&!e.aggro){i.model.visible=!1;return}i.model.visible=!0,e.clock+=t,e.alert=W(0,e.alert-t),e.cooldown-=t,i.hit=W(0,i.hit-t*6.4);const a=E(e.clock/W(.001,e.duration)),n=Ce(e.pos,e.spawn),c=to(e.pos,this.p),l=H(this.p.y-e.pos.y);e.cooldown<=0&&e.state!=="exposed"&&(e.guard=W(0,e.guard-t*(e.elite?6.4:10)));let h=0,d=i.yaw,f="idle",p=0;if(i.steel=le(i.steel,0,5,t),i.guard=0,e.state==="lost"){i.action("death",a),i.opacity=1-M(.67,1,a),i.speed=0,i.pose(t),a>=1&&(e.active=!1,i.model.visible=!1);return}switch((!s||o>28||n>(e.elite?14:18)||l>6)&&e.aggro&&(e.aggro=!1,e.start("return")),s&&o<e.spec.range&&l<3.95&&!e.aggro&&e.state!=="return"&&(e.aggro=!0,e.start("hunt"),this.e.cue("alert",e.pos),!e.boss&&!Se(this.s,"combat")&&this.prefs.help&&(wt(this.s.flags,"combat"),this.e.tip("破开架势，再出剑","定身前一刻点按防御，可卸势反击"))),e.elite&&e.hp<e.maxHp*.49&&!e.second&&e.aggro&&(e.second=!0,e.seq=3,e.wait=.187,this.e.cue("warning",e.pos),this.e.damage(f0(e.pos,2.18),"浊气翻涌","hurt")),e.state){case"patrol":d=i.yaw,i.yaw=e.index*1.23%U+k(this.time*.41+e.index)*.39;break;case"return":{d=to(e.pos,e.spawn),i.yaw=Bs(i.yaw,d,8.5,t),h=3.1,(n<.46||e.clock>7)&&(e.reset(this.c,this.prefs),h=0);break}case"hunt":{const m=e.seq%3===2,g=e.elite&&(e.seq%4===3||e.second&&e.seq%4===1);d=c,i.yaw=Bs(i.yaw,c,8.65,t),e.wait=W(0,e.wait-t),o>(g?4.16:m?2.38:1.926)||l>1.66?h=Ym[e.kind]*(e.second?1.22:1):e.wait<=0&&s&&H(Ue(i.yaw-c))<.495?(e.attack=g?"lunge":m?"heavy":e.seq%2===0?"light":"reverse",e.seq++,e.start("wind",(e.elite?.46:.562)*(m?1.47:g?1.08:1)*(e.second?.8:1)*(this.prefs.difficulty==="story"?1.21:1)),this.e.cue("warning",f0(e.pos,1.6),m?1.3:.75)):e.wait>.04&&(d=c+(o<1.57?A:A*.51)*(e.index%2?1:-1),h=.86,i.guard=e.elite?.41:0);break}case"wind":i.yaw=Bs(i.yaw,c,4.61,t),f=e.attack,p=e.preparation*a,i.steel=k(A*a*.61)*.89,a>=1&&e.start("attack",e.swingTime);break;case"attack":{const m=ro[e.attack];f=e.attack,p=V(e.preparation,1,a),d=i.yaw,a<.43&&o>1.04&&(h=e.attack==="lunge"?5.13:1.06),p>m.hit&&!e.hit&&(e.hit=!0,this.e.cue(e.attack==="heavy"?"strong":"swing",e.pos,.74,i),this.receive(e)),a>=1&&e.state==="attack"&&(e.wait=(e.elite?.392:.747)+.149*T(e.seq*4.28),e.second&&(e.wait*=.64),e.start("hunt"));break}case"reel":f="impact",p=a,a>=1&&(e.start("hunt"),e.wait=.153);break;case"exposed":f="break",p=a,a>=1&&(e.start("hunt"),e.guard=0,e.wait=.19);break}const u=e.state==="attack"?23:13;e.vx=le(e.vx,h*k(d),u,t),e.vz=le(e.vz,-h*T(d),u,t),ae(e.vx,e.vz)>.026&&this.c.move(e.pos,e.vx*t,e.vz*t,.324),o<.88&&l<1.58&&this.c.move(e.pos,-k(c)*(.879-o),T(c)*(.879-o),.325),i.speed=ae(e.vx,e.vz),i.drive=T(d-i.yaw),i.side=k(d-i.yaw),i.action(f,p),i.pose(t)}motion(e){const t=this.current;if(!t)return;const s=t.time/t.duration;t.time+=e;const i=E(t.time/t.duration);if(this.hero.action(t.kind,i),sc(t.kind)){const a=t.kind,n=ro[a],c=t.lock?Ce(t.lock.pos,this.p):99,l=Oe(t.x,-t.z);this.hero.yaw=t.startYaw+Ue(l-t.startYaw)*M(0,.147,i);const h=a==="heavy"||a==="finish"?.282:.086,d=h>.2?.66:.604,f=ee(W(0,c-.938),t.advance*(oc(h,d,i)-oc(h,d,s))),p=W(1,Math.ceil(f/.155));for(let u=0;u<p;u++)this.c.move(this.p,t.x*f/p,t.z*f/p);this.hero.movement.shortenCut(this.hero,t.advance*oc(h,d,i)),i>=n.hit&&!t.hit&&(t.hit=!0,this.hitTest(a,t)),a==="burst"&&i>.675&&!t.times&&(t.times=1,this.hitTest("wheel",t))}else if(t.kind==="heal"){if(i>.47&&!t.hit){t.hit=!0;const a=this.s,n=a.hp,c=Oc(a),l=Pl[a.quick];if(!a[l])return;a[l]--,a.hp=ee(It(a),a.hp+Math.round(It(a)*c.hp*Hc(a))),a.mp=ee(P0(a),a.mp+c.mp),this.spark(c.qi),this.e.damage(f0(this.p,1.69),a.hp>n?"+"+Math.round(a.hp-n):fo[a.quick],"heal"),this.e.cue("drink",f0(this.p,.99)),this.e.onChange()}}else if(t.kind==="dodge"){const a=al(i)-al(s),n=W(1,Math.ceil(a/.168));this.hero.yaw=this.hero.movement.facing(i);for(let c=0;c<n;c++)this.c.move(this.p,t.x*a/n,t.z*a/n);i>=.469&&!t.hit&&(t.hit=!0,this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y+.06?"splash":"land",this.p,.76),this.cam.jolt(.079))}else if(t.kind==="death"){i>=1&&!this.failed&&(this.failed=!0,this.e.onDeath());return}const o=i>.811&&sc(t.kind)&&this.queue>0&&this.buffer==="attack";(i>=1||o)&&(this.current=null,t.kind==="break"&&(this.armor=0),o&&(this.buffer="",this.queue=0,this.swing("light")),this.current||this.hero.action("idle",0))}move(e,t){const s=this.input,i=this.cam,o=this.hero,a=!o.airborne,n=k(i.yaw),c=T(i.yaw),l=s.moveX*c+s.moveZ*n,h=s.moveX*n-s.moveZ*c,d=ae(l,h);(d<.038&&o.intent||this.prefs.sprint!=="toggle")&&(this.runToggle=!1),o.intent=d>.039,s.hit("run")&&(this.runTime=0,!s.gamepad&&this.prefs.sprint==="toggle"&&(this.runToggle=!this.runToggle)),s.down("run")&&(this.runTime+=t);const f=s.up("run")&&this.runTime<.181;if((s.hit("stroll")||f&&s.gamepad)&&(this.strolling=!this.strolling,this.e.tip(this.strolling?"慢走":"慢跑")),s.hit("guard")&&(this.guardBuffer=.132),s.hit("jump")&&(this.jumpBuffer=.135),(s.hit("roll")||f&&!s.gamepad&&this.prefs.sprint==="hybrid")&&(this.dodgeBuffer=.162,this.evadeX=l,this.evadeZ=h),this.dodgeBuffer>0){const p=d>.1;this.roll(p?l:this.evadeX,p?h:this.evadeZ)}this.guardBuffer>0&&this.heavyTime>0&&(this.heavyTime=0,o.action("idle",0)),(this.guardBuffer>0||s.down("guard"))&&this.current&&sc(this.current.kind)&&this.current.hit&&this.current.time/this.current.duration>.622&&(this.current=null,o.action("idle",0)),this.current?.kind==="dodge"&&this.current.time>.493&&(d>.12||this.queue>0||s.hit("attack")||this.guardBuffer>0||s.down("guard")||s.hit("heavy")||this.jumpBuffer>0)&&(this.current=null,o.action("idle",0)),s.hit("draw")&&!this.current&&(this.forceDraw=!this.hero.armed,this.forceDraw?this.ready(.5):(this.autoStow=0,this.hero.armed=!1,this.e.cue("return",this.p))),this.aim.frame(this,t);for(const p of["attack","art","burst","spell","heal","heavy"])s.hit(p)&&(this.buffer=p,this.queue=.286);if(this.canAct){if(this.guardBuffer>0&&this.tired<=0&&this.energy>3&&(this.guardBuffer=0,this.parry=(this.prefs.difficulty==="story"?.33:.222)+(this.s.school===2?.05:0),this.ready()),this.guard=(s.down("guard")||this.parry>0)&&this.tired<=0&&this.energy>1,this.guard&&this.ready(),this.queue>0){const p=this.buffer;this.buffer="",this.queue=0,p==="attack"&&this.swing("light"),p==="art"&&this.swing(this.s.art==="blade"?"lunge":"wheel"),p==="spell"&&this.swing("spell"),p==="burst"&&this.swing("burst"),p==="heal"&&this.heal(),p==="heavy"&&(s.down("heavy")?(this.hero.movement.beginCut(o,0,o.yaw),this.heavyTime=.01,this.ready()):this.swing("heavy"))}if(this.heavyTime>0&&(this.heavyTime+=e*(this.s.school===1?1.24:1),o.action("heavy",M(0,.51,this.heavyTime)*.252),!s.down("heavy")||this.heavyTime>1.19)){const p=E(this.heavyTime/.9),u=o.phase;this.heavyTime=0,o.action("idle",0),this.swing("heavy",p),this.current&&this.current.kind==="heavy"&&(this.current.time=u*ro.heavy.duration)}!this.current&&this.heavyTime===0&&this.jumpBuffer>0&&this.idleJump<=0&&this.takeEnergy(11)&&(this.jumpBuffer=0,this.fall=Aa,o.airborne=!0,this.idleJump=.37,this.lastGround.copy(this.p),this.e.cue("jump",this.p),this.guard=!1,this.parry=0)}if(this.current)this.velocity.multiplyScalar(Math.exp(-e*16)),o.speed=le(o.speed,0,21,e),this.motion(e);else{const p=this.c.water(this.p.x,this.p.z)>this.p.y+.136,m=!s.gamepad&&this.prefs.sprint!=="hybrid"?this.prefs.sprint==="toggle"?this.runToggle:s.down("run"):s.down("run")&&this.runTime>=.181,g=d>.167&&(m||s.joyRun)&&this.tired<=0&&this.energy>1&&this.heavyTime===0&&!this.guard,v=zr.walk*ee(1,d*2.11),b=this.strolling?v:V(v,zr.jog,M(.409,.944,d)),x=ee(1,d*1.39),w=(this.heavyTime>0?1.2*x:this.guard?1.92*x:g?W(b,zr.sprint*x):b)*(p?.66:1),z=d>.025?1/d:0;g&&a&&(this.energy=W(0,this.energy-e*(this.threatened?13.6:5.8)),this.fatigue=.47,this.energy<=1&&(this.tired=.9));const S=o.airborne?3.55:d>.03?14.7:20;this.velocity.x=le(this.velocity.x,l*z*w,S,e),this.velocity.z=le(this.velocity.z,h*z*w,S,e);const j=this.guard||this.heavyTime>0?this.aim.defend(this):this.lock,q=j?to(this.p,j.pos):this.guard||this.heavyTime>0?this.cam.yaw:d>.01?Oe(l,-h):o.yaw;o.yaw=o.movement.steer(o,q,!!j||this.guard,e);const F=this.journey.copy(this.p);this.c.move(this.p,this.velocity.x*e,this.velocity.z*e,.348,o.airborne);const P=Ce(F,this.p);this.distance+=P,o.speed=le(o.speed,ee(7.2,P/W(1e-4,e)),18,e);const L=Oe(this.velocity.x,-this.velocity.z)-o.yaw;o.drive=T(L),o.side=k(L)}if(o.airborne){this.p.y+=e*(this.fall-.5*Ba*e),this.fall-=Ba*e;const p=this.c.support(this.p.x,this.p.z);if(this.p.y<=p){this.p.y=p,o.airborne=!1;const u=this.lastGround.y-p;if(u>5.7)if(u>10)this.p.copy(this.lastGround),this.e.tip("山路险峻","已返回起跳处");else{const m=ee(this.s.hp-1,Math.round((u-5.2)*8));this.s.hp-=W(0,m),this.damage=.39}this.e.cue(this.c.water(this.p.x,this.p.z)>this.p.y?"splash":"land",this.p),this.cam.jolt(.218),this.fall=0}}o.fallSpeed=this.fall,o.guard=this.guard?1:0,o.charge=this.heavyTime}tick(e){const t=this.hero;this.freeze=W(0,this.freeze-e),this.slow=W(0,this.slow-e);const s=e*this.timeScale;this.time+=s,this.queue=W(0,this.queue-s),this.guardBuffer=W(0,this.guardBuffer-s),this.jumpBuffer=W(0,this.jumpBuffer-s),this.dodgeBuffer=W(0,this.dodgeBuffer-s),this.tired=W(0,this.tired-s),this.grace=W(0,this.grace-s),this.comboGap=W(0,this.comboGap-s),this.fatigue=W(0,this.fatigue-s),this.parry=W(0,this.parry-s),this.artCD=W(0,this.artCD-s),this.spellCD=W(0,this.spellCD-s),this.drinkCD=W(0,this.drinkCD-s),this.latest=W(0,this.latest-s),this.autoStow=W(0,this.autoStow-s),this.tipTimeout=W(0,this.tipTimeout-e),this.damage=W(0,this.damage-e*1.18),this.idleJump=W(0,this.idleJump-s),t.hit=W(0,t.hit-s*5),t.steel=le(t.steel,(this.s.weapon==="river"?.21:0)+E(this.heavyTime)*.99,3.07,s),this.threatened=!1;for(const o of this.all)o.active&&o.spec.zone===this.zone&&(o.distance=Ce(this.p,o.pos),o.aggro&&o.hp>0&&(this.threatened=!0));if(this.give.lengthSq()>1e-9){const o=1-Math.exp(-24*s);!this.current&&!t.airborne&&this.c.move(this.p,this.give.x*o,this.give.z*o,.359),this.give.multiplyScalar(this.current||t.airborne?0:1-o)}this.isDead?this.motion(s):this.move(s,e);for(const o of this.all)this.think(o,s,!this.isDead);(this.threatened||this.lock||this.forceDraw)&&this.ready(.94),this.autoStow<=0&&!this.threatened&&!this.current&&!this.guard&&this.heavyTime<.001&&(t.armed=!1),this.fatigue<=0&&(this.energy=ee(Hs(this.s),this.energy+(this.guard?9:this.tired>0?12:this.s.school===3?36:29)*s)),this.latest<=0&&(this.armor=W(0,this.armor-s*18)),this.s.mp=ee(P0(this.s),this.s.mp+s*(this.threatened?.63:1.97)),this.deflect>0&&!this.current?(t.guard=Math.max(t.guard,M(0,.1,this.deflect)),this.deflect=W(0,this.deflect-s)):this.deflect=0,t.pose(s);for(const o of this.all)o.active&&o.contact.update(o,t,s,this.e,e);const i=t.movement.contact();if(i&&!t.airborne){const o=t.socket(i==="R"?"footR":"footL",y(0,-.096,-.047)),a=this.c.water(o.x,o.z)>o.y+.043;this.e.cue(a?"splash":"step",o,t.speed>4.8?1.11:t.speed>2?.81:.54)}this.cam.frame(s,this.lock?.pos)}}const gh={map:"M4 9 13 5l12 4 11-5v27l-11 5-12-4-9 4ZM13 6v25M25 10v25m-7-14q-2-8 3-10m-4 17 5-5M7 26l3-5 2 2m16-1 3-7 3 9",journal:"M7 6h24v27H10Q4 33 4 28V10q1-5 7-4m0 0v27m5-19h10m-9 5h6m-6 5h7M6 11h7m-7 7h7M6 27h7M32 9l3 1v26H12",pack:"M14 11 9 5l8 1 3-3 4 4 8-2-6 7m-13 1q-22 23 7 23t6-23Zm0-2 16 1m-12 3-5 10m11-11 5 12m-14 2q4-5 8-4l-3 5m-2-10 5 3",guide:"M2 25Q14 11 29 10l-3-5 12 4-8 9v-6Q20 17 8 28m-5 5q10-7 23-9 4-1 3-4m-18 1 8 8-1-5m14-1-2 10-1-7-4-1Z",heal:"M17 6h7l-1 5c5 1 7 8 3 11 10 9 1 16-6 16S4 31 14 21c-5-5-2-9 3-11Zm-2 15q5 2 11 0m-10-2q6 2 10 0M14 24q-4 5-1 9m9-21 1 3",target:"M16 5a15 15 0 0 0-11 11m0 8q1 8 11 11m8 0q8-1 11-11m0-8Q33 7 24 5M20 2v7M2 20h7m29 0h-7M20 38v-7M13 20l7-7 7 7-7 7Z",eye:"M2 20q18-22 36 0Q20 42 2 20Zm11 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M20 15v10",photo:"M5 10h8l3-5h9l3 5h7v23H5zM12 21a8 8 0 1 0 16 0 8 8 0 1 0-16 0M29 14h3",menu:"M6 10h28M6 19h22M6 28h25",close:"m8 8 24 24M8 32 32 8",back:"M30 9 8 20l22 11M9 20h25",compass:"M20 2 9 35l11-8 11 8Zm0 0v25",flame:"M21 35Q1 35 6 16l7 9q-3-12 8-20-2 6 4 15 6-4 5-9 12 24-9 24Zm-6-1q0-9 6-12 5 4 5 9",spring:"M4 30q13 6 25-2 11-7-4-13l-1 5-7-6q5-4 12-4m-17 7Q-1 30 21 27l5-4m-7-5q-14 5 1 5",willow:"M4 34Q17 16 36 6M8 29Q3 19 7 13q0 5 5 8m1 2q5-16 11-18m-10 21q12-6 19-5m-28 10q8 6 17 2",circle:"M5 20a15 15 0 1 0 30 0 15 15 0 1 0-30 0M20 9l11 11-11 11L9 20ZM20 2v7m0 29v-7M2 20h7m29 0h-7",gem:"M20 2 34 20 20 38 6 20Zm0 8 7 10-7 10-7-10Z",check:"M7 21l9 9L34 9",jump:"M20 5 6 19m14-14 14 14M20 7v27M8 32H3M32 32h5",chest:"M5 15h30v18H5zM5 15v-4l4-5h22l4 5v4M11 6v27M29 6v27M5 21h30M18 18h4v7h-4Z",home:"M4 16q8-1 16-11 7 10 16 11H4Zm5 0v17m22-17v17M4 32h32m-20 0V21h8v11",scroll:"M7 7h26M7 33h26M10 7v26M30 7v26M16 13h8m-8 6h8m-8 6h4",ring:"M20 3 36 12v16l-16 9-16-9V12Z"},vh={sword:"M8 29 30 6l8-4-4 8L12 32Zm-4-6 4 1 9 9 1 4-4-1-9-9ZM9 27l4 4-7 7-5 1 1-5Z",attack:"M23 6a2.6 2.6 0 1 0 3.7 3.65A2.6 2.6 0 0 0 23 6Zm-3.3 5.2-9-.1-7-4 6.4 5.3 6 1.9-5.9.6-4.7 3.8 8.7-3.8 5.4.7-4.9 6-10.2 1.6-4 2.2 12.5-1.3L4 30.2l5.2-1.9-5.4 5.1 6.8-3.2 6.6-4.8 6.3-.6 3.6 6.9 5.3 1.6-3.4-3.2-1.8-8.3-6.1-.9 2.2-5.5 6.2-.9.1-1.2L40 12l-10.6-.6-1.2-1.6-.3 1.5-5.6 1.1 1-2.1-7.2-3.4-7.6.2 6.9 1.2Z",art:"m3 32 12-19 10-9-8 13 6-4L9 32l3-9Zm6 6L26 11l10-6-9 13 10-5-13 14 2-6Zm12 0 9-13 6-3-5 8Z",spell:"m2 8 12 2 11 9-3-10 5 2 6 13 4-2-6 6-5 1-6 8 1-9-8 3 5-6-11-1 9-3Zm5 23 7-4-4 6Z",guard:"m10 29-6-11 3-2 5 5L11 9l3-2 3 10-1-13 3-1 3 14 1-14 3 1 1 14 2-11 3 2-1 16-7 10-9 1Z",heavy:"m2 33 11-10-4-7 3-5 9-6 8 1 4 11-6 10-8 1-10 10Zm19-21-6 3 4 6 5-3Z",roll:"M29 4a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 29 4Zm-15 4 10 3-1 7 7-2 5-6 2 1-5 9-10 2-6 6-5 8H7l3-10 6-8 2-5-5-1-7 7-4-2ZM4 23h7l-3 3H2Zm18 2 9 3-5 8h-4l4-6-8-2Z",burst:"m18 3 4 11L36 7l-6 9 8 3-11 4 4 14-12-8L8 38l3-14-9-5 12-2Zm3 12-7 7 5 5 7-9Z",leaf:"M19 34q-14-4-12-18T35 4Q38 28 21 32l8-15-13 13L4 39l-1-4Z",diamond:"M20 5 31 20 20 35 9 20Z",pin:"M20 2C2 2 2 21 20 38 38 21 38 2 20 2Zm0 7a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"};function i0(r){return'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+(vh[r]||gh[r]||gh.ring)+'" '+(vh[r]?'fill="currentColor" fill-rule="evenodd"':'fill="none" stroke="currentColor" stroke-width="2.14" stroke-linecap="round" stroke-linejoin="round"')+"/></svg>"}const Bi={realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置"},kt=(r,e)=>e?(r%e+e)%e:0,D0=r=>r?" paper":"",qe=(r,e,t="",s=!0,i="")=>'<button data-act="panel" data-id="'+r+'" class="'+t+'" '+(s?"":"disabled ")+(i?'aria-label="'+i+'" title="'+i+'"':"")+">"+e+"</button>",y0=r=>'<div class="gold-line">'+r+"</div>",dn=(r,e="")=>'<section class="lacquer '+e+'">'+r+"</section>",Ui=(r,e)=>r.toFixed(e).replace(/\.0+$/,""),ff=(r,e)=>"<kbd>"+r+"</kbd>"+e;function ms(r,e="relics"){return'<i aria-hidden="true" class="sprite '+e+'" style="background-position:'+r%4*100/3+"% "+Math.floor(r/4)*100/3+'%"></i>'}const bh={lock:"M6 11h20v17H6z M10 11V8a6 6 0 0 1 12 0v3m-6 7v4",monitor:"M2 5h28v18H2z M5 8h22v12H5z M16 23v3m-7 2h14",pad:"M6 7C1 9 0 25 3 26s7-6 8-7h10c2 2 4 8 8 7s1-17-3-19c-2-1-7 1-10 1S9 6 6 7z M6 13h7m-3-3v7m10-3v1m4-4v1m2 3v1",audio:"M4 12h6l8-8v24l-8-8H4z M22 10q6 6 0 12m4-16q9 10 0 20",settings:"M4 11l4-5 4 2 2-5h5l2 5 4-2 4 5-3 4 3 4-3 6-5-1-2 5h-6l-1-5-6 1-3-5 3-5z M10 16a6 6 0 1 0 12 0 6 6 0 1 0-12 0",exit:"M14 7V4H4v24h10v-3M10 16h20m-8-8 8 8-8 8",text:"M3 7h15m-8-4v4m5 0Q12 18 3 23m3-12q4 7 11 10m-1 7 7-19 7 19m-11-6h9",folder:"M3 9h9l3 4h14v15H3zM6 9V6h13l4 4",tea:"M3 14h22v4q0 7-8 8H9q-6-2-6-12z m23 0q8 0 0 7m-21 8h18M9 3q-4 2 0 7m6-8q-4 3 0 8m6-7q-4 2 0 7",ingot:"M1 13 10 4l21 10-8 10-22-8z M1 13l20 8 10-7v5l-9 9-21-9z",stone:"M3 12h26l-5-7H8z M3 12l13 16 13-16M9 12l7 16 7-16-3-7h-8z",heart:"M16 28 4 16Q-2 4 9 5q4 0 7 5 4-6 8-5 10 2 4 11z M8 16h5l2-3 3 6 2-3h4",flask:"M14 3h5v6q10 4 4 11 9 11-7 10Q0 30 9 20q-5-8 5-11z M9 20q7 3 14 0",clock:"M3 16a13 13 0 0 0 26 0 13 13 0 1 0-26 0M16 7v10l7 4",shield:"M16 2Q8 8 4 7l2 13 10 9 10-9 2-13q-7-1-12-5zM16 6v18M9 11l7 4 7-4",spirit:"M16 2C13 9 5 14 6 21a10 10 0 0 0 20-1C25 11 19 10 16 2zM16 10q0 4-4 8t4 7",surge:"M18 1 5 19h10l-3 12 15-20H17z",coat:"M10 3 2 9l4 8 5-3-3 14h16l-3-14 5 3 4-8-8-6-6 5z M10 4l10 13m2-13-12 15m0-1h12m-12 3h12",sort:"M3 5h12M3 11h16M3 17h11M3 23h6m9 0 5 5 6-5m-6 5V4"},ts=r=>bh[r]?'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+bh[r]+'"/></svg>':i0(r),yh={spirit:0,ingot:1,stone:2,circle:3,root:4,force:5,step:6,eye:7,heart:8,leaf:9,shield:10,burst:11,sword:12,guard:13,lock:14,book:15,art:5},pf=r=>r in yh?ms(yh[r],"bronzes"):ts(r),h1=r=>ms(r,"marks"),uf=r=>qe("goArts",'<span class="coin">'+R3(r)+"</span><small>可用技能点</small>","talents-left");function Xm(r,e,t,s){const i=Object.keys(Bi).map((a,n)=>qe("tab-"+a,Bi[a],"folio-tab"+D0(a===e),!t||a===e)).join(""),o=(a,n,c)=>'<span title="'+n+'" aria-label="'+n+" "+c+'">'+pf(a)+c+"</span>";return'<header class="folio-nav"><div>'+qe("prev",s?"LB":"[","turn",!t,"上一页")+i+qe("next",s?"RB":"]","turn",!t,"下一页")+"</div><aside>"+o("spirit","修为",r.xp)+o("ingot","铜钱",r.copper)+o("stone","灵晶",r.crystals)+o("circle","精魄",r.essence)+'</aside></header><div class="side-ink" aria-hidden="true">'+Bi[e]+"</div>"}function hl(){return'<div class="gilt-dust" aria-hidden="true">'+Array.from({length:48},(r,e)=>'<i style="left:'+(17+e*31%79)+"%;top:"+(14+e*29%78)+"%;animation-delay:-"+e*.57+"s;animation-duration:"+(7+e%7)+'s"></i>').join("")+"</div>"}function mf(r,e,t){let s="";for(let i=0;i<8;i++){const o=(i+.1)*Math.PI/4;let a="M"+r+" "+e;for(let n=1;n<=13;n++){const c=Math.sin(n*221+i*379)*9;a+="L"+(r+Math.cos(o)*t*n/13+c)+" "+(e+Math.sin(o)*t*n/13+Math.sin(c)*6)}s+='<path d="'+a+'" style="animation-delay:-'+i/2+'s"/>'}return'<svg class="meridian" width="100%" height="100%">'+s+"</svg>"}const Km={square:"一树红枫，半村炊烟。",well:"井底有风，水向北流。",smith:"炉火未熄，砧上犹有余温。",peaks:"云压松腰，石隙飞出三重白练。",falls:"潭烟生处，水声里藏着人声。",bridge:"桥上青苔，年年漫过旧凿痕。",flowers:"花潮从山脊一路漫到桥头。",valley:"两溪在此相逢，一同跌入深谷。",bamboo:"竹影过阶，隔断了村里的锤声。",brook:"过木桥，溯溪可入深山。",road:"松枝探出山门，像在等人归来。",walk:"碎石落了半晌，才传来回声。",rope:"一桥系两山，白鸟掠过深峡。",under:"逆流而上，石中有剑，名曰照水。"},Zm=`
 <section id="arrival" class="badge-zone" aria-live="polite" aria-atomic="true" hidden>
  <span id="area-name"></span>
  <span id="seal-name" aria-hidden="true">石井村</span>
  <span id="area-verse"></span>
 </section>
 <aside id="chart-note" hidden></aside>`,Jm={id:"under",name:"地下暗河"},ic=5.77;class e7{node;note;key="";focus="";age=0;exit=0;clock=0;dwell=0;patience=0;state="waiting";shown=new Map;reward=0;name="村心广场";constructor(e){this.node=e.querySelector("#arrival"),this.note=e.querySelector("#chart-note")}reset(){this.key=this.focus="",this.state="waiting",this.age=this.clock=this.dwell=this.patience=this.reward=0,this.shown.clear(),this.node.hidden=this.note.hidden=!0}discover(e){this.reward=3.92,this.note.textContent="山川志　"+e+" / "+_e.length+"　　修为 +12"}begin(e){const t=this.node;this.age=this.exit=0,this.focus=e,this.state="showing",this.shown.delete(e),t.querySelector("#area-name").textContent=this.name,t.style.setProperty("--chars",String(this.name.length)),t.querySelector("#seal-name").textContent=e==="under"?"井下":"石井村",t.querySelector("#area-verse").textContent=Km[e],t.hidden=!1}update(e,t,s,i){const o=e.zone==="under"?Jm:(s?_e.find(n=>n.name===s):void 0)??Ti(e.p.x,e.p.z);this.name=o.name,this.clock+=t,this.key!==o.id&&(this.key=o.id,this.dwell=0,this.patience=0,this.state!=="showing"&&(this.state="waiting")),this.dwell+=t;const a=e.threatened||i;if(this.state==="waiting"&&this.dwell>=(s?.111:.408)&&(this.clock-(this.shown.get(o.id)??-30)<16.5?this.state="done":a?(this.patience+=t)>9.1&&(this.state="done"):this.begin(o.id)),this.state==="showing"){const n=this.key!==this.focus&&this.dwell>.314;this.age+=t,(this.exit>0||n||a)&&(this.exit+=t*(a?3.64:1.18));const c=this.node,l=ee(this.age,ic),h=M(0,1.35,l)*(1-M(3.942,ic,l))*(1-M(0,1,this.exit)),d=M(.409,1.834,l);c.style.opacity=h.toFixed(4),c.style.setProperty("--words",d.toFixed(4)),l>=1.06&&this.exit===0&&!this.shown.has(this.focus)&&this.shown.set(this.focus,this.clock),(l>=ic||this.exit>=1)&&(c.hidden=!0,this.state=this.key===this.focus?"done":"waiting")}this.reward>0&&(this.reward-=t,this.note.hidden=this.reward<=0,this.note.style.opacity=String(M(0,.976,this.reward)*M(3.92,3.256,this.reward)))}}const ve=(r,e=document)=>e.querySelector(r),p0=(r,e)=>{r.hidden===e&&(r.hidden=!e)},X0=(r,e)=>{r.textContent!==e&&(r.textContent=e)};function Ro(r,e){const t=ve("#"+r),s=E(e);t.style.transform="scaleX("+s.toFixed(4)+")"}const xh={attack:0,art:1,sword:2,roll:3,spell:4,heavy:5,guard:6,heal:8,guide:11,burst:13},Il=r=>r in xh?h1(xh[r]):i0(r),Vo=(r,e,t,s="")=>'<button data-key="'+r+'" aria-label="'+t+'" class="hud-key '+s+'"><span>'+Il(e)+"</span></button>",so=(r,e,t,s)=>'<button aria-label="'+t+'" class="hex '+s+'" data-key="'+r+'"><span>'+Il(e)+"</span></button>",t7=()=>`
 <div id="hud" class="hud">
  ${Zm}
  <div class="quest-tag"><button data-key="journal"><b>◆</b><span id="quest-goal"></span></button><small></small></div>
  <div id="reticle"></div>
  <div id="left-stack" class="hex-stack">
    ${so("heal","heal","饮药 · T","top")}
    ${so("pack","pack","行囊 · B","west")}
    ${so("map","map","舆图 · M","east")}
    ${so("guide","guide","灵光指引 · G","south")}
  </div>
  <div id="right-stack" class="hex-stack">
    ${so("spell","spell","流泉诀 · Z","top")}
    ${so("heavy","heavy","重击 · K","west")}
    ${so("guard","guard","卸势或防御 · Q","east")}
    ${so("roll","roll","闪避 · L","south")}
  </div>
  <div id="readout">
    <button data-key="heal" class="bottle" aria-label="饮药"><i aria-hidden="true"></i><em id="doses">3</em></button>
    <div class="status">
      <div class="bar hp"><i id="old-life"></i><i id="life"></i></div>
      <div class="bar mp"><i id="mana"></i></div>
      <div id="breath" class="bar"><i id="energy"></i></div>
      <div class="sigils">${i0("flame")+i0("spring")+i0("willow")}<span id="stats"></span></div>
    </div>
  </div>
  <div class="main-buttons">
    ${Vo("art","art","剑技 · F","round skill")}
    ${Vo("draw","sword","收剑或拔剑 · V","round")}
    ${Vo("attack","attack","轻击 · J","slash")}
  </div>
  <div class="touch-aux">
     ${Vo("jump","jump","跳跃 · 空格","round aux-jump")}
     ${Vo("target","target","锁定目标 · Tab","round aux-lock")}
  </div>
  <div id="air-controls">
    <button data-key="jump" aria-label="升高">升</button><button data-key="guard" aria-label="降低">降</button><button data-key="run" aria-label="疾飞">疾</button>
  </div>
  <div id="player-poise"><i id="armor"></i></div>
  <button id="ultimate" data-key="burst" aria-label="剑意 · X">${Il("burst")}<small>X</small></button>
  <div id="boss-hp"><div id="boss-name"></div><div class="boss-track"><i id="boss-v"></i></div><div class="boss-poise"><i id="boss-p"></i></div></div>
  <div id="enemy-ui"></div>
  <div id="impact-ui"></div>
  <div id="route-arrow"><b>${i0("gem")}</b><span></span></div>
  <button id="interact" data-key="interact" hidden><b>E</b><span></span></button>
  <div id="walkpad"><div></div></div>
  <div id="quick-menu">${Vo("pause","menu","暂歇 · Esc")} ${Vo("photo","photo","留影 · P")}</div>
  <div id="hint"></div>
  <div id="toasts"></div>
  <div id="saving" hidden>${i0("circle")}<span>已存档</span></div>
 </div>`,s7=()=>'<div class="enemy-tag"><div class="enemy-title"></div><b></b><em></em><span></span><i class="blow"></i></div>';class o7{constructor(e,t,s,i,o){this.r=e,this.i=t,this.battle=s,this.prefs=i,this.e=o,ve("#app").insertAdjacentHTML("beforeend",t7()),this.root=ve("#hud"),this.arrival=new e7(this.root);const a=s.all.length;ve("#enemy-ui").innerHTML=s7().repeat(a),this.enemy=Array.from(this.root.querySelectorAll(".enemy-tag")),this.keyStates=Array.from(this.root.querySelectorAll("[data-key]"));for(const n of this.keyStates)t.bindButton(n,n.dataset.key);t.joystick(ve("#walkpad"),ve("#walkpad div")),t.onTouch=()=>this.touch(),this.touch(),o.onTip=n=>this.tip(n),o.onImpact=n=>this.impact(n)}r;i;battle;prefs;e;root;enemy;impacts=[];hints=[];nextHint=0;toastTime=0;saveTime=0;keyStates=[];lastCast="";lastPhase=0;lastHP=0;guideTime=0;pending=0;arrival;lastGoal="";lastHelp="";lastLabel="";vanish="";locClock=0;hidden=!1;vista="";uxTime=0;get siteName(){return this.arrival.name}touch(){document.body.classList.toggle("touch",this.i.touch)}guide(e=12){this.guideTime=e}save(){this.saveTime=2.2}clear(){this.hints.length=0,this.impacts.length=0,this.lastHP=0,this.nextHint=this.toastTime=this.guideTime=this.locClock=this.saveTime=0,this.arrival.reset(),this.lastGoal="",ve("#impact-ui").replaceChildren(),ve("#toasts").replaceChildren()}tip(e){e.rare&&(this.hints.length=0,this.toastTime=0),this.hints.length<3&&this.hints.push(e)}impact(e){if(!this.prefs.damage&&e.mode!=="parry")return;const t=document.createElement("div");t.className="damage "+e.mode,t.textContent=e.text,ve("#impact-ui").append(t),this.impacts.push({...e,t:0,el:t})}names(e,t){const s=this.battle;if(this.locClock-=t,this.locClock<=0){this.locClock=.23;const i=Rs(e),o=e.pin?"前往标记处":i.goal,a=ve(".quest-tag");p0(a,(this.prefs.tracking||this.guideTime>0)&&!!o&&!s.pending?.elite),o!==this.lastGoal&&(this.lastGoal=o,ve("#quest-goal").textContent=o);const n=Xr(e);X0(ve("small",a),n&&this.guideTime>0?Math.round(Ce(s.p,n))+" 步":"")}}gauges(e,t){const s=this.battle;this.lastHP=W(t.hp,le(this.lastHP,t.hp,3.2,e)),Ro("life",t.hp/It(t)),Ro("old-life",this.lastHP/It(t)),Ro("mana",t.mp/P0(t)),Ro("energy",s.energy/Hs(t)),Ro("armor",s.armor/ln(t));const i=s.threatened||s.hero.armed;this.root.classList.toggle("combat",i),this.root.classList.toggle("low-life",t.hp/It(t)<.29),this.root.classList.toggle("empty",!Wc(t)),p0(ve("#player-poise"),s.armor>0),p0(ve("#breath"),s.energy<Hs(t)-.1||i);const o=t.charge>=99.9,a=ve("#ultimate");a.classList.toggle("full",o),p0(a,i||o),a.style.setProperty("--stock",t.charge*3.6+"deg");const n=ve("#stats");X0(n,i?Math.ceil(t.hp)+" / "+It(t):""),X0(ve("#doses"),""+Wc(t));const c=(f,p)=>{const u=ve(f);u.classList.toggle("cooling",p>.08),u.setAttribute("data-time",p>0?p.toFixed(1):"")};c("[data-key=art]",s.artCD),c("[data-key=spell]",s.spellCD),c("[data-key=heal]",s.drinkCD);const l=s.hero.mood,h=s.hero.phase,d={light:"attack",reverse:"attack",finish:"attack",heavy:"heavy",spell:"spell",burst:"burst",riposte:"attack",lunge:"art",wheel:"art",dodge:"roll",heal:"heal"};if(this.lastCast!==l||this.lastPhase>h){const f=this.keyStates.find(p=>p.dataset.key===d[l]);f&&(f.getAnimations().filter(p=>p.id==="ink-impact").forEach(p=>p.cancel()),f.animate([{scale:.84,filter:"brightness(1.78) drop-shadow(0 0 6em #e7a944)"},{scale:1.08,offset:.32,filter:"brightness(1.14)"},{scale:1,filter:"brightness(1)"}],{duration:340,easing:"ease-out",id:"ink-impact"}))}this.lastCast=l,this.lastPhase=h,this.root.classList.toggle("windup",s.hero.charge>0),this.root.classList.toggle("parry-now",s.parry>0),this.root.style.setProperty("--wind",E(s.hero.charge/.9)*360+"deg"),this.root.classList.toggle("no-stamina",s.tired>.1),ve("[data-key=guard]").classList.toggle("blocking",s.guard),ve("[data-key=heavy]").classList.toggle("blocking",s.hero.charge>.15),ve(".slash").classList.toggle("execute",!!s.staggered)}anchor(e,t,s=.05){const i=t.project(this.r.cam);return H(i.x)>1+s||H(i.y)>1+s||i.z>1||i.z<-1?!1:(e.style.left=50+i.x*50+"%",e.style.top=50-i.y*50+"%",!0)}enemyTags(){const e=this.battle;let t;for(const[s,i]of e.all.entries()){const o=this.enemy[s];if(!i.active||i.hp<=0||i.distance>15||!i.aggro&&i.distance>8&&e.lock!==i){p0(o,!1);continue}i.elite&&i.aggro&&(t=i);const a=i.pos.clone();a.y+=i.elite?2.37:2.16,p0(o,this.anchor(o,a)),o.classList.toggle("locked",e.lock===i);const n=i.timeToHit,c=Number.isFinite(n);if(o.classList.toggle("red",c),c){const l=(this.prefs.difficulty==="story"?.33:.222)+(e.s.school===2?.05:0);o.classList.toggle("imminent",n<l),o.style.setProperty("--tell",String(E(n/.64).toFixed(3)))}o.classList.toggle("exposed",i.state==="exposed"),X0(ve("div",o),i.state==="exposed"?"破势":i.elite&&i.aggro?"":i.spec.name),ve("b",o).style.setProperty("--ratio",i.hp/i.maxHp*100+"%"),ve("em",o).style.setProperty("--ratio",i.guard/i.maxGuard*100+"%"),p0(ve("b",o),!i.elite||!i.aggro),p0(ve("em",o),!i.elite||!i.aggro)}p0(ve("#boss-hp"),!!t),t&&(X0(ve("#boss-name"),t.spec.name+(t.second?"　·　浊变":"")),Ro("boss-v",t.hp/t.maxHp),Ro("boss-p",t.guard/t.maxGuard))}display(e){this.saveTime-=e,this.toastTime-=e,this.guideTime-=e,p0(ve("#saving"),this.saveTime>0);const t=ve("#toasts");if(this.toastTime<=0&&this.hints.length){const s=this.hints.shift();t.innerHTML="<b></b><small></small>",X0(ve("b",t),s.text),X0(ve("small",t),s.sub||""),this.toastTime=s.rare?4.11:s.sub?2.96:1.89,t.classList.toggle("important",!!s.rare),t.classList.remove("inked"),t.offsetWidth,t.classList.add("inked")}t.style.opacity=String(E(this.toastTime*3.1));for(let s=this.impacts.length-1;s>=0;s--){const i=this.impacts[s];if(i.t+=e,i.t>=1.03){i.el.remove(),this.impacts.splice(s,1);continue}const o=i.at.clone();o.y+=i.t*.846,p0(i.el,this.anchor(i.el,o)),i.el.style.opacity=String(E((1-i.t)*2.73)),i.el.style.transform="translate(-50%,-50%) scale("+(1+.39*k(ee(1,i.t*5.1)*A))+")"}}prompt(e){const t=ve("#interact"),s=e?.label||"";p0(t,!!s),s&&X0(ve("b",t),this.i.gamepad?"Y":this.i.touch?"触":"E"),this.lastLabel!==s&&(X0(ve("span",t),s),this.lastLabel=s)}guidance(e){const t=this.battle,s=ve("#route-arrow"),i=Xr(e),o=!!i&&Ce(t.p,i)>2.71&&(this.guideTime>0||e.pin!==null||e.chapter===0&&this.prefs.tracking&&!t.threatened);if(p0(s,o),!o||!i)return;const a=i.x,n=i.z,c=t.c.support(a,n)+2.23,l=Ue(Oe(a-t.p.x,t.p.z-n)-t.cam.heading),h=y(a,c,n).project(this.r.cam),d=h.z>1||H(h.x)>.85||H(h.y)>.77;s.classList.toggle("clipped",d);const f=h.z>1?Math.sign(l)*.84:E(h.x,-.84,.84),p=h.z>1?.16:E(h.y,-.55,.74);s.style.left=50+f*50+"%",s.style.top=50-p*50+"%",ve("b",s).style.transform=d?"rotate("+l+"rad)":"",X0(ve("span",s),Math.round(Ce(t.p,i))+" m")}update(e,t,s){const i=this.battle.s,o=e==="play"&&!this.hidden;if(p0(this.root,o),e==="play"&&this.arrival.update(this.battle,t,this.vista,this.toastTime>0||this.hints.length>0),!o)return;this.uxTime+=t,this.names(i,t),this.gauges(t,i),this.enemyTags(),this.display(t),this.prompt(s),this.guidance(i);let a="";if(this.prefs.help&&(!this.i.touch||this.i.gamepad)&&!s){const n=this.prefs.sprint==="hybrid",c=n?"轻按 Shift":"L",l=n?"疾跑 / 闪避":this.prefs.sprint==="toggle"?"切换疾跑":"疾跑",h=this.i.gamepad;this.battle.lock&&this.uxTime<119?a=h?"右摇杆  切换目标　·　按下  解除锁定":"[ / ]  切换目标　·　Tab  解除锁定":this.battle.threatened&&this.uxTime<119?a=h?"X  出剑　·　LB  卸势　·　RB  剑技　·　B  闪避":"左键  出剑　·　右键  卸势　·　F  剑技　·　"+c+"  闪避":this.uxTime<11?a=h?"左摇杆  移动　·　右摇杆  环视　·　A  跳跃　·　Y  互动":"WASD  移动　·　2  慢走　·　Shift  "+l+"　·　E  互动":this.uxTime<18&&(a=h?"视图键  舆图　·　↓  灵光指引　·　菜单键  暂歇":"M  舆图　·　G  灵光指引　·　Esc  暂歇")}a!==this.lastHelp&&(X0(ve("#hint"),a),this.lastHelp=a)}}const xt=(r,...e)=>({who:r,lines:e,options:[]}),E0="林铁匠",B0="林洛",or="姜婆婆",ui="阿芷",ac="顾山",ir="白衣客";function i7(r,e){if(r==="father"){if(e.chapter===0){const s=xt(r,[E0,"洛儿，来。把铺门掩一掩，别让风把这半卷纸吹走了。","warm"],[B0,"这是……我爹的字？","surprise"],[E0,"十年前我在井边捡到你时，这残卷就缝在你衣襟里。你背上那柄旧剑，也跟了你十年。","concern"],[E0,"今早井里冒了黑气。桃花坡、瀑布潭，还有东边的竹林，都有人没回来。","urgent"],[B0,"我去找他们。","resolve"],[E0,"听好。他们只是失了心神。照残卷上的法子卸了他们的力，再拿旧剑去挑那团浊气。","resolve"],[E0,"炉子我替你看着。天黑之前，回来吃饭。","warm"]);return s.options=[["带上残卷出发","accept"],["先看看剑","forge"]],s}if(e.chapter===1){const s=xt(r,[E0,"已经平息了"+["零","一","两","三"][Yr(e)]+"处。放轻手脚，听见剑鸣就循声去找。井水最凉的地方，还有一眼灵泉。"]);return s.options=[["查看浊痕方位","track"],["淬炼兵器","forge"],["我再去找找","close"]],s}if(e.chapter===2){const s=xt(r,[B0,"都醒了。可每净一处，剑上便多一道裂纹。","concern"],[E0,"把剑给我。你小时候总问，这炉子为什么从不熄火。","resolve"],[E0,"你爹临走前嘱咐过，若有一天旧剑裂成三道，就用这炉火替你把它接起来。","grief"],[B0,"爹，您听见了吗？山门那边有人在叫我的名字。","surprise"],[E0,"……拿好剑。那人穿的黑袍，和十年前一模一样。","urgent"]);return s.options=[["接过旧剑，前往山门","accept"]],s}const t=xt(r,[E0,"山门在村北。捏紧了剑，记着他起手的时候，脚下别乱。","concern"]);return t.options=[["淬炼兵器","forge"],["我记得了","close"]],t}if(r==="aunt"){if(Se(e,"salve"))return xt(r,[or,"葫芦里多装一口，可别急着喝。药要留给最需要的时候。","warm"]);if(e.herbs>=3){const s=xt(r,[or,"哎，这几株正新鲜。帮我把药篓扶稳，我给你换个大些的葫芦。","warm"]);return s.options=[["交出青心草 × 3","deliver"],["等一等","close"]],s}const t=xt(r,[or,"这两天病人多，青心草都用光了。你路上若见着开小白花的，替我捎三株来。","concern"],[or,"出村过石桥，沿路往桃花坡走。那边向阳，最好找。"]);return t.options=[["记下药方","accept"],["先告辞了","close"]],t}if(r==="seller"){if(Se(e,"letterDone"))return xt(r,[ui,"哥哥说等他回来就开坛桂花酒。洛哥，到时候给你留一碗。","warm"]);if(Se(e,"answer")){const s=xt(r,[ui,"他回信了？这人，连字也不肯多写两个。","surprise"],[ui,"这是我替他攒的铜钱。还有他留下的这枚剑穗，系上它，往后出门也有个照应。","warm"]);return s.options=[["交付回信","deliver"],["再等等","close"]],s}const t=Se(e,"letter")?xt(r,[ui,"哥哥守在西北群峰的老松树下。从山门往西走，沿山脊能望见他。"]):xt(r,[ui,"洛哥，替我送封信好吗？我哥顾山守在西边的群峰上，我走不开。","concern"],[ui,"信里夹了一朵桂花。他说山上再好，也没有桂花香。","warm"]);return t.options=[[Se(e,"letter")?"去找顾山":"收下家书","accept"],["下次再来","close"]],t}if(r==="hunter"){if(Se(e,"letter")&&!Se(e,"answer")){const t=xt(r,[ac,"花都压扁了，倒还很香。她是不是又催我回去？"],[B0,"只说这几天村里不太平，叫你当心。"],[ac,"我得守着这条路。替我回一句，等雾一散就到家。","resolve"]);return t.options=[["收好回信","deliver"]],t}return xt(r,[ac,"看见那边的白水了么？一路跟着它走，能回到石井村。走山路别只顾着看景。","warm"])}if(r==="guide"){if(e.chapter===4){const t=xt(r,[ir,"他挡下了那一剑。剑尖离你心口，只剩半寸。","grief"],[B0,"我明明已经打倒那个人了……为什么还有第二把剑？","urgent"],[ir,"那是浊气留下的影子。你体内有残枢，集齐灵枢才能止住浊气。","resolve"],[ir,"这是你养父手里攥着的铁片。拿着它。去苍原，找一座被树根缠住的古城。","concern"],[B0,"我想先回家一趟。炉子还没熄。","grief"]);return t.options=[["收下铁片","accept"]],t}return xt(r,[ir,"过了北山关隘，风就会卷着草籽迎面扑来。那是苍原的风。"])}return r==="memory"?xt(r,[B0,"小时候我怕黑，您就让我听着打铁声睡。","grief"],[B0,"您说炉子响一声，就离天亮近一点。","grief"],[B0,"爹，我回来了。","grief"]):r==="record"?xt(r,["守井人手记","长夏初四。村中取水，绳入井三丈有余，未及水而先闻风。"],["守井人手记","又七日，探井得暗河。逆流行百步，见石上藏剑，水色尽碧。"],["守井人手记","剑名照水。水若映出故人，切莫回头。"]):r==="gate"?xt(r,["石碑","石井村界　·　北去苍原"],["林洛",e.chapter===5?"越过这道关隘，就是苍原了。临行前，再回去看看村子吧。":"山后雾重。还是先把村里的事情办完吧。"]):r==="ashes"?xt("ashes",[B0,"爹！","urgent"],[E0,"别回头。剑……握稳了。","urgent"],[E0,"炉边的饭，记得趁热吃。","grief"]):xt(r,[B0,"山外起风了。"])}const a7=`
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
}`,n7=`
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
}`,r7=At+`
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
}`;function gf(r,e,t){const s=new ys(1,1,168,10),i={value:0},o={value:0},a={value:y()},n=f=>{const p=new L0;for(let u=0;u<3;u++){const m=new ft(s,new Te({side:nt,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,forceSinglePass:!0,uniforms:{uStage:i,uSkill:o,uEnd:a,uBand:{value:u}},vertexShader:f?n7:a7,fragmentShader:r7}));m.frustumCulled=!1,m.renderOrder=14,p.add(m)}return p.visible=!1,r.add(p),p},c=n(!1),l=n(!0);let h=!1;const d=y();return()=>{const f=e.phase,p=e.mood,u=p==="burst"||p==="wheel";if(c.visible=u&&f>.238&&f<.948,l.visible=p==="spell"&&f>.167&&f<.608,c.visible&&(c.position.copy(e.pos),c.position.y+=1.037,c.rotation.y=-e.yaw,i.value=E((f-.238)/.71),o.value=p==="burst"?1:0),!l.visible){h=!1;return}const m=t.current?.lock;h||(d.copy(e.socket("handL")),h=!0,a.value.set(12.81*k(e.yaw),.231,-12.81*T(e.yaw))),l.position.copy(d),m&&(a.value.subVectors(m.pos,d),a.value.y+=1.173),i.value=E((f-.167)/.441),o.value=2}}const ls=()=>new ot,Wa={transparent:!0,depthTest:!0,depthWrite:!1,blending:r3,side:nt,forceSinglePass:!0};function c7(r,e){const t=new ys(1,1,90,8),s=new Te({...Wa,uniforms:e,vertexShader:`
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
    }`}),i=new xo(t,s,5);return i.frustumCulled=!1,r.add(i),i}function l7(r,e){const t=new ys(1,1,72,4),s=new Te({...Wa,uniforms:e,vertexShader:`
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
   }`}),i=new xo(t,s,33);return i.visible=!1,i.frustumCulled=!1,r.add(i),i}function vf(r,e=!1){const s=e?12:14,i=121*s*2,o=new Kt,a=new Yt(new Float32Array(3*i),3),n=[],c=[],l=new Float64Array(121*s),h=new Float64Array(121),d=new Float64Array(121),f=new Float64Array(s);for(let C=0;C<121;C++){const G=C/120;h[C]=.56+.74*M(.025,.4,G),d[C]=M(.02,.094,G)}for(let C=0;C<s;C++)for(let G=0;G<121;G++){const I=Math.sin(G/120*6.1+C);l[C*121+G]=.24+.53*I*I;const Y=(C*121+G)*2;n.push(-1,G/120,C,1,G/120,C),G>0&&c.push(Y-2,Y-1,Y,Y,Y-1,Y+1)}o.setAttribute("position",a),o.setAttribute("strip",new a0(n,3)),o.setIndex(c);const p={form:{value:0},speed:{value:0},still:{value:0},strength:{value:0},clock:{value:0},tint:{value:new ot(...e?[.046,1.52,.69]:[.018,.41,1.65])},amp:{value:1}},u=c7(r,p),m=l7(r,p),g=new ft(o,new Te({...Wa,uniforms:p,...e?{defines:{CELADON:1},blending:Yf,premultipliedAlpha:!0}:{},vertexShader:`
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
   }`}));g.frustumCulled=!1,r.add(g);const v=new ft(new ys(1,1),new Te({...Wa,uniforms:p,vertexShader:`
    varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;uniform float strength;
    void main(){
      float z=dot(v,v),w=exp(-6.1*z)+.87*exp(-36.*z);
      vec3 col=tint*.78*w+(vec3(.81)+.93*tint)*exp(-109.*z);
      gl_FragColor=vec4(col,strength);
    }`}));v.frustumCulled=!1,r.add(v);const b=new Kt,x=e?23:64,w=new Yt(new Float32Array(x*3),3),z=new Yt(new Float32Array(x),1);b.setAttribute("position",w),b.setAttribute("size",z);const S=new c3(b,new Te({...Wa,uniforms:p,vertexShader:`attribute float size;varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(size*106./(-q.z),1.,18.);v=size;}`,fragmentShader:`uniform vec3 tint;uniform float strength,amp;varying float v;void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float f=exp(-5.*dot(p,p))+.55*max(0.,1.-p.x-p.y);
    gl_FragColor=vec4((tint*1.61+vec3(.49,.66,.56))*f,clamp(v*1.55,0.,1.)*strength*amp);
 }`}));S.frustumCulled=!1,r.add(S);const j=[],q=ls(),F=ls(),P=ls(),L=ls(),D=ls(),R=ls(),B=ls(),O=ls(),Q=ls(),$=Array.from({length:x},(C,G)=>[G*.61803%1,Math.sin(G*124.25),Math.sin(G*85.2+.7),Math.sin(G*87.48)]),_=Array.from({length:121},ls);return function(C,G,I,Y=0,J=0,K=0,X=0,ie=!1,se){const te=X>.002,re=(1-M(.022,.386,Y))*X,ce=M(.023,.727,Y);if(p.form.value=K,m.visible=te&&p.form.value>.007&&p.form.value<.993,m.visible&&(m.position.copy(G.position),m.quaternion.copy(G.quaternion)),u.visible=te&&re>.015,g.visible=te&&Y>.008,S.visible=te&&Y>.32,v.visible=!1,u.visible&&(u.position.copy(G.position),p.still.value=re),p.clock.value=C,p.speed.value=.55*J+.45*Y,!te){j.length=0;return}if(e||p.tint.value.set(ie?1.35:.036,ie?.58:.759,ie?.08:1.482),!g.visible){j.length=0;return}const ue=G.quaternion;q.set(1,0,0).applyQuaternion(ue),F.set(0,1,0).applyQuaternion(ue),P.set(0,0,1).applyQuaternion(ue),se?L.copy(se):L.copy(G.position).addScaledVector(P,.827-.097*ce).addScaledVector(F,-.017+.036*ce);const he=I.position.distanceTo(G.position),ge=se?0:M(13,54,he),xe=(.53*Y+.14*J+.191*ce+.247)*X;for(p.strength.value=xe,p.amp.value=e?.861:1,ce>.58&&ge>.02&&xe>.005&&(v.visible=!0,v.position.copy(G.position).addScaledVector(F,.04).addScaledVector(P,.13),v.scale.setScalar((1.4+Math.min(8,he*.097))*ge),v.quaternion.copy(I.quaternion)),j.length&&j[0].p.distanceToSquared(L)>49&&(j.length=0),!j.length||j[0].t<C-1e-5?j.unshift({t:C,p:L.clone()}):j[0].p.copy(L);j.length>2&&j[j.length-2].t<C-.725;)j.pop();let ye=0;for(let fe=2;fe<s;fe++)f[fe]=fe*2.39996-C*(1.9+fe*.088);for(let fe=0;fe<121;fe++){const pe=fe/120,Ve=pe*(.372+.628*pe),De=C-Ve*(se?.195:.215+.148*ce+.216*J);for(;ye+2<j.length&&j[ye+1].t>De;)ye++;const Me=j[ye],ke=j[ye+1]||Me,je=se?.23:1;_[fe].lerpVectors(Me.p,ke.p,E((Me.t-De)/Math.max(Me.t-ke.t,.001))).addScaledVector(P,se?pe*.164:pe*(1.96+1.35*ce)),_[fe].addScaledVector(q,je*.088*pe*Math.sin(C*4.41-9*pe)),_[fe].y+=je*.124*pe*Math.sin(C*4.7-11*pe)}for(let fe=0;fe<121;fe++){const pe=fe/120;Q.subVectors(_[Math.min(120,fe+1)],_[Math.max(0,fe-1)]).normalize(),R.subVectors(I.position,_[fe]),O.crossVectors(Q,R).normalize(),fe===0&&O.lengthSq()<.3&&O.copy(q),fe!==0&&O.dot(B)<0&&O.negate(),B.copy(O);const Ve=p.speed.value*M(0,.051,pe),De=(se?.264:1)*(.065+.081*ce+.063*Y+.035*J)*(1+pe*.96+ge*1.43)*(1+.109*Ve*Math.sin(52*pe-10*C));for(let Me=0;Me<s;Me++){const ke=Me*121+fe,je=ke*2;if(D.copy(_[fe]),Me>=2){const we=f[Me]+pe*(6.88+Me*.913)+Math.sin(pe*12-C*4+Me)*.34,ze=.73*Math.sin(21*pe-C*6+Me*1.321)+.26*Math.sin(15*pe-C*3.1+Me*7),Ye=De*(.64+.118*Me)*l[ke]*(h[fe]+Ve*d[fe]*(.71+.49*ze)),St=we+Ve*(1.54*ze+.053*Me+3.76*pe);D.addScaledVector(q,Ye*Math.sin(St)).addScaledVector(F,Ye*Math.cos(St))}const Ge=Me===0?De*2.29:Me===1?De*(.508-.187*Ve):Me<4?De*(.612-.19*Ve):(Me>9?De*(.067+.114*Ve):(.008+.0135*Y+.014*Ve)*(se?.32:1))*(1-pe*.61);a.setXYZ(je,D.x-Ge*O.x,D.y-Ge*O.y,D.z-Ge*O.z),a.setXYZ(je+1,D.x+Ge*O.x,D.y+Ge*O.y,D.z+Ge*O.z)}}if(S.visible)for(let fe=0;fe<x;fe++){const[pe,Ve,De,Me]=$[fe],ke=(pe+C*(.7+Y*.39+Me*.21))%1,je=ke*120,Ge=je|0;D.lerpVectors(_[Ge],_[Ge+1],je-Ge);const we=(se?.23:1)*(.44+.58*Y+.46*J)*(.15+ke*1.85);D.addScaledVector(q,Ve*we).addScaledVector(F,De*we+(se?.096:.33)*ke),w.setXYZ(fe,D.x,D.y,D.z),z.setX(fe,(se?.49:1)*(.108+.078*Me+.136*Y)*Math.sin(ke*Math.PI)*(.76+.48*Math.sin(fe+C*11)))}a.needsUpdate=w.needsUpdate=z.needsUpdate=!0}}function h7(){const r=[],e=[];for(let s=0;s<=9;s++){const i=s/9;for(let o=-3;o<=3;o++){const a=o/3,n=a*(.019+.301*Math.sin(Math.PI*i*.838)**.73),c=-.5+i-.124*i**8*a**4-.128*i**12*(1-Math.abs(a))**3-.035*a*i**6;r.push(c,.179*a*a*(.38+.62*i)+.059*Math.sin(i*5.92+a)-.092*Math.sin(i*3.14),n);const l=r.length/3-1;s&&o>-3&&e.push(l-8,l-1,l,l-8,l,l-7)}}const t=new Kt;return t.setAttribute("position",new a0(r,3)),t.setAttribute("rib",new a0(new Float32Array(r.length),3)),t.setIndex(e),t.computeVertexNormals(),t}function d7(){const r=[],e=[],t=[];function s(c,l,h,d,f,p=1){r.push(c,l,h),t.push(d,f,p)}const i=-.051;function o(c){const l=(c+.5)*.735,h=[.127,.122,.098,.074][me(H(c+.5))];return[T(l)*h,k(l)*h]}for(let c=-3;c<=3;c++){const l=c*.735,h=H(c),d=[.594,.51,.371,.216][h]*(1-.007*c),f=[.102,.095,.074,.043][h],p=T(l),u=k(l),m=.016+.035*T(4.312*c),g=r.length/3;s(i,.013,0,0,0);for(let b=0;b<4;b++){const x=[0,.409,.602,.824][b]+(h===3?.142:h===2?.061:0)*(4-b)/3;for(let z=-1;z<=1;z++){let S,j,q;if(b===0&&z){const P=o(c+(z===-1?-1:0));S=P[0],j=P[1],q=(S*p+j*u)/d}else{q=b===0?[.203,.216,.242,.323][h]:x;const P=[0,1,.714,.393][b],L=f*P*z*(1+.081*k(2*b-4*c))+.028*q*q*k(c-1.89);S=p*d*q-u*L,j=u*d*q+p*L}const F=.014+.063*j*j+m*q*q+.013*k(7.41*q-c*.98)*q+.024*z*z*k(A*q);s(S+i,b===0&&z?.025:F,j,q,z)}const w=g+1+b*3;for(let z=w;z<w+2;z++)b?e.push(z-3,z,z+1,z-3,z+1,z-2):e.push(g,z,z+1)}const v=.028*k(c-1.89);s(p*d+i-u*v,.038+m,u*d+p*v,1,0),e.push(g+10,g+13,g+11,g+11,g+13,g+12)}const a=r.length/3;for(let c=0;c<=6;c++){const l=c/6,h=i+.022-.462*l,d=.056*l*l-.021*k(l*A);for(let f=-1;f<=1;f++)s(h,.013+.027*k(l*A)+.014*l+.007*(1-f*f),d+f*(.012-.005*l),l,f,-1);if(c)for(let f=a+3*c;f<a+3*c+2;f++)e.push(f-3,f+1,f,f-3,f-2,f+1)}const n=new Kt;return n.setAttribute("position",new a0(r,3)),n.setAttribute("rib",new a0(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function wh(r){const e=r?d7():h7(),t=Array.from(e.index.array),s=t.length;let i=s;for(const o of[!1,!0]){if(r){for(let a=0;a<98;a+=14){const n=o?[1,4,13,6,3]:[1,4,7,13,9,6,3];for(let c=1;c<n.length;c++)t.push(a,a+n[c-1],a+n[c])}o||t.push(98,100,107,100,109,107,107,109,116,109,118,116)}else{const a=o?[0,3,6,9]:[0,2,4,6,8,9],n=o?[0,3,6]:[0,2,3,4,6];for(let c=1;c<a.length;c++)for(let l=1;l<n.length;l++){const h=a[c-1]*7,d=a[c]*7,f=n[l-1],p=n[l];t.push(h+f,d+f,d+p,h+f,d+p,h+p)}}o||(i=t.length)}return e.setIndex(t),{shape:e,ranges:[[0,s],[s,i-s],[i,t.length-i]]}}const f7=`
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
`,p7=At+os+`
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
`;function Eo(r,e){const t=r*r+e*e;return t<2.4?t<1.06?12.525:13.056:t<31.47?12.065-W(0,me((Math.sqrt(t)-1.55)/.58))*.0047:t>41.08&&t<46.24?12.048:z3(r,e)+.009}const u7=[11544339,13713947,13317400,15496485,9644567,11616791,15311937],m7=[16751002,16758714,16762027,16217492,15904443,16768222,16762573];function g7(r){const e=oe(6732),t=[],s=[],{r:i}=r,o=new Set,a=new Te({name:"落英 · 枫叶",uniforms:i.uniforms,vertexShader:f7,fragmentShader:p7,side:nt,vertexColors:!1}),n=[wh(!1),wh(!0)],c=C=>{const{x:G,z:I}=C,Y=Eo(G,I),J=it(G,I);C.liquid=J>Y,C.fall=C.liquid?J:Y+.003+.008*C.seed,C.liquid?C.pitch=C.roll=0:(C.pitch=Math.atan2(Eo(G+.047,I)-Eo(G-.047,I),.094),C.roll=Math.atan2(Eo(G,I-.047)-Eo(G,I+.047),.094)),C.y=C.fall,C.dy=C.dx=C.dz=0,C.air=!1,C.vortex=0,C.spin=0,C.rest=0,C.age=0},l=(C,G)=>{C.x=C.homeX,C.z=C.homeZ,C.air=!0,C.age=C.rest=0,C.y=G+.9+3.1*e(),C.dx=.13+e()*.5,C.dz=e()*.46-.31,C.dy=-.43-e()*.613,C.pitch=e()*A,C.roll=e()*A,C.spin=e()*4+2.8,C.vortex=0};function h(C,G,I,Y,J,K=!1,X=!1){const ie=[],se=be(C,G),{shape:te,ranges:re}=n[K?1:0],ce=new Hi;ce.setIndex(te.index);for(const pe of["position","normal","rib"])ce.setAttribute(pe,te.getAttribute(pe));const ue=new _f(new Float32Array(I*8),8);ue.setUsage(c0),ce.setAttribute("atSize",new e2(ue,4,0)),ce.setAttribute("spin",new e2(ue,4,4));const he=new bs(new Float32Array(I*4),4);ce.setAttribute("ink",he);const ge=new ft(ce,a);ge.name=K?"红枫 · 落叶":"桃花 · 落英",ge.renderOrder=3,ge.frustumCulled=!1,ge.visible=!1,i.effects.add(ge);const xe=K?u7:m7,ye=new Zt,fe=se+J;for(let pe=0;pe<I;pe++){const Ve=e()*U,De=!X&&pe%12===1,Me=(De?.31+e()*.37:.073+e()**.83)*Y,ke=C+Me*T(Ve)+(K?-.81:0),je=G+Me*k(Ve);if(ke**2+je**2<1.55**2||K&&(ke>10||je<-6.3)||!De&&O0(ke,je)>1.37)continue;const Ge=e(),we={x:ke,z:je,y:0,dx:0,dy:0,dz:0,fall:0,liquid:!1,spin:0,vortex:0,sign:e()<.5?-1:1,theta:e()*U,roll:0,pitch:0,size:(K?.076:.041)*(1+Ge),seed:Ge,homeX:ke,homeZ:je,age:0,rest:0,sky:De,air:!1};c(we),De&&(l(we,fe),we.y=V(we.fall,we.y,e())),ye.set(xe[me(e()*xe.length)]).multiplyScalar((.74+e()*.54)*(K?.871:1.19)),he.setXYZW(ie.length,ye.r,ye.g,ye.b,e()),ie.push(we)}if(!X){const pe=ie[0];pe.sky=!0,pe.air=!1,pe.rest=20,pe.size=K?.103:.057,o.add(pe),K&&he.setXYZ(0,1.11,.115,.021)}ce.instanceCount=ie.length,t.push({x:C,y:fe,z:G,reach:Y,ranges:re,leaves:ie,mesh:ge,data:ue,catchment:X?0:Y*.832})}h(Oi.x,Oi.z,1640,7.93,3.38,!0),h(Si.x,Si.z,2140,10.72,3.21);for(const[C,G,I]of[[-12.7,5,4.57],[-16.1,-10,4.31],[15,-14,4.73],[14,18,5.42],[-25,8.5,4.99],[-25,-11,4.51],[26,8,4.9],[-41.7,27.12,7.86],[-20.24,74.1,7.15],[26,-81.4,6.41],[-10.45,-83.8,6.5],[72.2,-126.9,8.3]])h(C,G,Math.round(52*I),I,I*.4);for(const[C,G]of[[-78,50],[-74,45],[-62,39],[-56,34],[-48,32],[-91,35],[-86,28]])h(C,G,324,7.4,0,!1,!0);const d=y(),f=y(),p=y(),u=y(),m=y(),g=new Ae;let v,b=0,x=0,w=0,z=0;function S(){const C=r.actor,G=C.pos;let I=-1,Y=1;for(let te=0;te<t.length;te++){const{x:re,z:ce,catchment:ue}=t[te];if(!ue)continue;const he=ae(re-G.x,ce-G.z)/ue;he<Y&&(Y=he,I=te)}if(I<0)return;const{leaves:J,y:K}=t[I];f.set(-.221,1.325,-.516).applyQuaternion(C.model.quaternion).add(G);const X=p.set(-.664,2.892,-.768).applyQuaternion(C.model.quaternion).add(G);let ie=1.15,se;for(let te=1;te<J.length*.48;te++){const re=J[te];if(!re.sky||!re.air||re.vortex>.1||re.y-G.y<2.27||re.size>(I===0?.111:.064))continue;const ce=ae(X.x-re.x,(X.y-re.y)*.86,X.z-re.z);ce<ie&&(ie=ce,se=re)}return se||(se=J[0],l(se,K),se.x=X.x,se.y=X.y,se.z=X.z),v=se,d.set(v.x,v.y,v.z),u.set(v.dx,v.dy,v.dz).clampLength(0,1.53),b=v.theta,x=Ue(v.pitch),w=Ue(v.roll),z=v.age,I===0?"maple":"peach"}function j(C){const G=v;if(!G)return;const I=r.actor,Y=I.movement.repose.palm,J=Y.time;if(Y.active&&["photo","menu","options","album","help","confirm"].includes(r.mode))return;if(!Y.active||J>=Qd||r.zone!=="surface"||r.mode!=="play"){if(z>=ki){const ue=G.sign;G.dx+=.427+.18*ue,G.dy=W(.29,G.dy*.42+.71),G.dz-=.22,G.vortex=.185,G.spin=3.94}v=void 0;return}const K=E(J/ki),X=k(A*K)**2,ie=K*K*(3-2*K),se=ki*K*(1-K)**2,te=M(.72,1,K),re=em(I,Y.kind==="peach");p.copy(f).lerp(re,te),p.lerp(d,1-ie).addScaledVector(u,se),p.x+=X*(.127+.203*k(8.63*K+G.seed)),p.z+=X*(.12*T(10.22*K+G.seed)-.068),p.y+=.923*K*K*(1-K)+X*.082*k(12*K),J>ki&&(p.y+=.008*k(A*E((J-ki)/.135))),m.set(1,0,0).applyQuaternion(I.b.handL.getWorldQuaternion(g));const ce=M(.32,1,K);G.pitch=V(x+.573*X*k(9.43*K),-Math.asin(E(m.x,-1,1)),ce),G.roll=V(w-.49*X*T(12.51*K),Math.atan2(m.z,m.y),ce),G.theta=b+G.sign*(K*(2-K)*2.63+X*.238),C>0&&(G.dx=E((p.x-G.x)/C,-1.7,1.7),G.dy=E((p.y-G.y)/C,-2.2,1.4),G.dz=E((p.z-G.z)/C,-1.7,1.7)),G.x=p.x,G.y=p.y,G.z=p.z,G.age+=C,z=J}const q=y(),F=y(),P=y(),L=y();let D=-1,R=0,B=0;function O({name:C,at:G,power:I,actor:Y}){if(r.zone!=="surface")return;const J=Y||r.actor,K=C==="step"||C==="jump"||C==="land"||C==="splash",X=C==="dodge",ie=C==="swing"||C==="strong"||C==="skill"||C==="burst"||C==="spell"||C==="parry";if(!K&&!X&&!ie)return;const se=K?C==="step"?.49:.96:X?1.67:C==="swing"?1.92:C==="strong"?2.48:3.98,te=K?C==="step"?.81*I:1.14:X?2.1:C==="swing"?1.55:C==="strong"?2.23:2.91,re=J.mood==="reverse"||J.mood==="finish"?-1:1;s.push({x:G.x,y:G.y,z:G.z,vx:k(J.yaw),vz:-T(J.yaw),radius:se,power:te,side:re*(ie?1.72:X?1.37:.24)})}function Q(C,G,I,Y,J){Y<=.058||(C.air=!0,C.vortex=W(C.vortex,.84*Y),C.dx+=G*Y,C.dz+=I*Y,C.dy=ee(4.82,W(C.dy,.35)+Y*(1.32+C.seed*.94)),C.spin=ee(21,C.spin+Y*(6.75+C.seed*5.9)),C.sign=J<0?-1:1,C.age=0)}function $(C,G,I,Y,J){const K=C.seed;C.age+=I;const X=C.theta;if(C.vortex>.006){const ge=C.vortex*I*(4.33+K*7.91),xe=k(C.age*12+K*U);C.dx+=ge*(T(X)*.37-C.sign*k(X)*xe),C.dz+=ge*(k(X)*.37+C.sign*T(X)*xe),C.dy+=ge*(.46+xe*.53),C.vortex*=Math.exp(-5.67*I)}const ie=k(G*1.46+C.z*.25+C.x*.57)+.37*T(G*3.1+C.z*.73-.23*C.x),se=T(G*5.21+K*U+C.pitch*.32),te=I*(1.91+1.33*K),re=.33+1.12*J+.34*ie;C.dx+=te*(re+.45*se-C.dx),C.dz+=te*(.24*ie-.17+.73*k(G*3.9+C.x*1.5)-C.dz);const ce=C.dy>0?4.36+.97*K:3.47+2.41*K;if(C.dy-=I*(ce+C.dy*(C.dy>0?.76:4.81+1.79*se)),C.theta+=I*C.spin*C.sign,C.spin+=I*(2.07+2.17*K-C.spin)*1.78,C.pitch+=I*(1.99+se*1.166+K*1.06+C.vortex)*C.sign,C.roll+=I*(1.24+ie+k(C.age*6.19)),C.x+=C.dx*I,C.y+=C.dy*I,C.z+=C.dz*I,C.y>C.fall+.28&&C.age<.54)return;const ue=Eo(C.x,C.z),he=it(C.x,C.z);C.fall=W(ue,he),C.y<=C.fall+.009&&C.dy<=0?((C.y<C.fall-.28||ae(C.x-C.homeX,C.z-C.homeZ)>13)&&(C.x=C.homeX,C.z=C.homeZ),c(C)):C.age>14&&(C.x=C.homeX,C.z=C.homeZ,c(C))}function _(C){const G=r.actor,I=G.pos,Y=r.r.cam.position,J=r.time,K=i.air.active,X=r.zone==="surface",ie=C<=1e-4||D<0,se=ie?0:C;D=J;const te=G.tip(-1.18,F),re=G.mood,ce=G.sword&&["light","heavy","reverse","finish","riposte","wheel","lunge","burst"].includes(re),ue=!ie&&ce?ee(22,q.distanceTo(te)/C):0;!ie&&P.distanceToSquared(I)<1.21?L.subVectors(I,P).multiplyScalar(1/C):L.setScalar(0);const he=ee(16,L.length()),ge=L.x/(he||1),xe=L.z/(he||1),ye=re==="dodge"||re==="lunge"?1.53:.74,fe=E(1-K.wet*.46-K.frost*.81);se&&v&&j(se);const pe=G.mat.uniforms.uLeaf.value;v?pe.set(v.x,v.y,v.z,v.size):pe.w=0,R=B=0;const Ve=.5*i.sceneTarget.height*i.cam.projectionMatrix.elements[5];for(const De of t){const{mesh:Me,leaves:ke,x:je,z:Ge,y:we,data:ze}=De,Ye=ae(je-Y.x,Ge-Y.z);if(Me.visible=X&&Ye<44&&H(we-Y.y)<32,!Me.visible)continue;const St=i.quality===0?.51:i.quality===1?.81:1,xs=W(.1,Ye-De.reach*.92),We=Ve*.094/xs,[$s,zo]=De.ranges[We>13?0:We>5?1:2];Me.geometry.setDrawRange($s,zo);const Mt=Me.geometry.instanceCount=me(ke.length*St*M(44,23,Ye)),x0=ze.array;for(let ni=0;ni<Mt;ni++){const de=ke[ni],So=de.x-I.x,Is=de.z-I.z,ri=So*So+Is*Is,f1=de.y-I.y;if(se&&de!==v&&(de.air||de.rest<12||!o.has(de))){for(const bt of s){const jt=de.x-bt.x,qt=de.z-bt.z,ws=jt*jt+qt*qt;if(ws>=bt.radius**2||H(de.y-bt.y)>(bt.radius<1?.46:1.74))continue;const ks=Math.sqrt(ws)+.043,bn=bt.power*M(1,.04,ks/bt.radius)*(.48+de.seed*.72),w0=bt.side*E(1-ks/bt.radius,.42,1);Q(de,(jt-qt*w0)/ks+bt.vx*.69,(qt+jt*w0)/ks+bt.vz*.69,bn*fe,w0)}if(ri<9&&H(f1)<2.31){if(ue>3.42){const bt=Ar(de.x,de.z,q.x,q.z,te.x,te.z),jt=de.x-V(q.x,te.x,bt),qt=de.z-V(q.z,te.z,bt),ws=ae(jt,qt,(de.y-V(q.y,te.y,bt))*.623);if(ws<1.63){const ks=M(1.63,.03,ws)*ue*se*2.21*fe;Q(de,jt*.41+(te.x-q.x)*3.4,qt*.41+(te.z-q.z)*3.4,ks,re==="reverse"?-1:1)}}if(he>.91&&H(f1)<ye&&ri<ye*ye){const jt=xe*So-ge*Is<0?-1:1,qt=se*M(ye,0,Math.sqrt(ri))*he*(1.28+ye*.63)*fe;Q(de,ge+jt*xe*2.1,xe-jt*ge*2.1,qt,jt)}}if(de.air)$(de,J,se,we,K.wind);else if(de.liquid){de.rest+=se;const bt=de.x,jt=de.z;de.x+=se*(.083+.143*k(J+de.seed*4)),de.z+=se*(.214+.49*de.seed);const qt=it(de.x,de.z);qt<Eo(de.x,de.z)||H(qt-de.fall)>.6?(de.x=bt,de.z=jt,c(de),de.liquid=!1):(de.fall=qt,de.y=qt+.032+.02*k(de.z*2.61+de.x*1.77-J*2.37),de.theta+=se*.43),de.rest>19&&(de.x=de.homeX,de.z=de.homeZ,c(de))}else de.sky&&(de.rest+=se,de.rest>2.1+7.3*de.seed&&!o.has(de)&&l(de,we))}de.air&&B++;const $0=ni*8;let Mo=de===v&&!G.model.visible?0:de.size;de.sky&&(Mo*=de.air?M(0,.21,de.age):1-M(1.17+7.3*de.seed,2.1+7.3*de.seed,de.rest)),!de.air&&K.frost>.35&&(Mo*=1-M(.31,.94,K.frost-.39*de.seed)),x0[$0]=de.x,x0[$0+1]=de.y,x0[$0+2]=de.z,x0[$0+3]=Mo,x0[$0+4]=de.theta,x0[$0+5]=de.pitch,x0[$0+6]=de.roll,x0[$0+7]=de.air?1:0}ze.clearUpdateRanges(),Mt>0&&ze.addUpdateRange(0,Mt*8),ze.needsUpdate=!0,R+=Mt}P.copy(I),q.copy(F),s.length=0}return{update:_,signal:O,invite:S,get carried(){return v},get active(){return R},get aloft(){return B}}}const v7=`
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
}`,b7=At+`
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
}`,bf={blending:Zf,blendSrc:Kf,blendDst:Xf,transparent:!0,depthWrite:!1,side:nt,forceSinglePass:!0},ar=16748068,nr=8316159,oo=16767626,kh=16184807,Ut=oe(29087),He=r=>r*(2*Ut()-1),zh=()=>y(He(1),Ut(),He(1)),Ee=(r,e)=>V(r,e,Ut()),rr=new Zt,dl=2048;function xa(r){return new bs(new Float32Array(dl*r),r).setUsage(c0)}class y7{constructor(e){this.g=e;const t=new Hi;t.setAttribute("position",gt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),t.setAttribute("uv",gt([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]);for(const[i,o]of Object.entries({origin:this.origins,velocity:this.velocity,dye:this.color,seed:this.seeds,flags:this.flags}))t.setAttribute(i,o);t.instanceCount=dl,this.seeds.array.fill(-50);const s=new Te({...bf,uniforms:e.r.uniforms,vertexShader:v7,fragmentShader:b7});this.obj=Qs(t,s,e.r.effects,0),this.obj.frustumCulled=!1,this.obj.renderOrder=17,this.obj.name="山风、灵气与火星"}g;seeds=xa(4);flags=xa(4);origins=xa(3);velocity=xa(3);color=xa(3);obj;ix=0;dirty=!1;point(e,t,s,i,o,a=y(),n=0,c=1,l=1,h=0){const d=this.ix;this.ix=(d+1)%dl,rr.set(s).multiplyScalar(l),this.seeds.setXYZW(d,this.g.time+h,o,i,c),this.flags.setXYZW(d,t,n,Ut()*U,Ut()),this.origins.setXYZ(d,e.x,e.y,e.z),this.velocity.setXYZ(d,a.x,a.y,a.z),this.color.setXYZ(d,rr.r,rr.g,rr.b),this.dirty=!0}clear(){this.seeds.array.fill(-50),this.dirty=!0}flush(){if(this.dirty){this.dirty=!1;for(const e of[this.seeds,this.flags,this.origins,this.velocity,this.color])e.needsUpdate=!0}}}const cr=73,x7=`
varying vec2 st;
void main(){
 st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,w7=`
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
}`;class fl{constructor(e,t,s,i){this.a=t,this.hero=s,this.cold=i;const o=[];for(let n=1;n<cr;n++){const c=n*2;o.push(c-2,c-1,c,c-1,c+1,c)}this.geo.setIndex(o),this.geo.setAttribute("position",this.p),this.geo.setAttribute("uv",this.uv);const a=new Te({...bf,uniforms:{uColor:{value:this.color}},vertexShader:x7,fragmentShader:w7});this.m=Qs(this.geo,a,e,0),this.m.visible=!1,this.m.frustumCulled=!1,this.m.renderOrder=16}a;hero;cold;poses=[];p=new Yt(new Float32Array(cr*6),3).setUsage(c0);uv=new Yt(new Float32Array(cr*4),2).setUsage(c0);geo=new Kt;color=new Zt;m;lastTime=0;clear(){this.poses=[],this.m.visible=!1,this.lastTime=0}update(e){const{mood:t,phase:s}=this.a;if(!this.a.model.visible){this.clear();return}const i=["burst","wheel","lunge","riposte"].includes(t),o=t==="heavy"||t==="finish",a=t==="lunge"||t==="riposte",n=t==="burst"||t==="wheel",c=o?.381:a?.227:n?.231:.247,l=o?.695:a?.643:n?.84:.624,h=this.a.sword&&(o||a||n||t==="light"||t==="reverse")&&s>c&&s<l,d=i?.203:.135;if(h&&e-this.lastTime>.0061){const f=this.a.tip(-.181),p=this.a.tip(a?-1.247:i?-1.56:-1.144),u=this.poses[0];if(u&&e-u.time<.097&&u.a.distanceToSquared(f)<1.63){const m=u.b.clone().sub(u.a),g=p.clone().sub(f),v=Math.min(13,Math.ceil(m.angleTo(g)/.127)),b=g.length();for(let x=1;x<v;x++){const w=x/v,z=u.a.clone().lerp(f,w),S=m.clone().lerp(g,w).setLength(b).add(z);this.poses.unshift({a:z,b:S,time:V(u.time,e,w)})}}else u&&(this.poses.length=0);this.poses.unshift({time:e,a:f,b:p}),this.lastTime=e,this.color.set(this.hero?i||this.cold()?9368575:16773062:16735032).multiplyScalar(i?1.96:1.54)}for(;this.poses.length>cr||this.poses.length&&this.poses[this.poses.length-1].time<e-d;)this.poses.pop();this.m.visible=this.poses.length>1,this.m.visible&&(this.poses.forEach(({time:f,a:p,b:u},m)=>{const g=(e-f)/d;this.p.setXYZ(2*m,p.x,p.y,p.z),this.p.setXYZ(2*m+1,u.x,u.y,u.z),this.uv.setXY(2*m,0,g),this.uv.setXY(2*m+1,1,g)}),this.p.needsUpdate=this.uv.needsUpdate=!0,this.geo.setDrawRange(0,6*(this.poses.length-1)))}}class k7{constructor(e){this.g=e,this.waves=gf(e.r.effects,e.actor,e.battle),this.wake=vf(e.r.effects,!0),this.leaves=g7(e),this.showers=W4(e),this.air=new y7(e),this.ribbons=[e.actor,...e.battle.all.map(t=>t.a)].map(t=>new fl(e.r.effects,t,t===e.actor,()=>e.s.weapon==="river"))}g;air;ribbons;wake;edge=y();waves;lastZone="";lastTime=0;glimmer=0;leaves;chimney=0;oven=0;mist=0;showers;soul=0;touch=0;trace=0;flash=0;lastTarget;travel=0;waterIndex=0;glow(e,t,s){const i=this.g.r.uniforms;i.uAura.value.copy(e);const o=new Zt(t);i.uMagic.value.set(o.r,o.g,o.b),this.flash=W(this.flash,s)}sparks(e,t,s,i){for(let o=0;o<i;o++){const a=y(He(1),He(.924)+.423,He(1)).normalize().multiplyScalar(s*Ee(.28,1.16));this.air.point(e,1,Ut()>.56?t:oo,Ee(.017,.047),Ee(.18,.49),a,-9.4,.92,2.6)}this.air.point(e,0,t,s*.321,.29,y(),0,.82,1.88)}scaleSparks(e,t){const s=t>=.96,i=s?74:31,o=e.clone();for(let a=0;a<i;a++){const n=Ut()*U,c=Ee(.45,s?3.93:2.35)*t,l=Ee(.096,s?2.19:1.21)*t,h=Ee(.027,.053);o.copy(e),o.x+=h*k(n),o.z+=h*T(n),o.y+=.006;const d=Ee(.0029,.0091),f=y(k(n)*c,l,T(n)*c),p=Ut()>.31?16756024:16739097,u=Ee(.11,.461),m=(l+Math.sqrt(l*l+.11772))/9.81,g=m<u&&(!s||Math.abs((h+m*c)*T(n))<.127&&Math.abs((h+m*c)*k(n))<.31);this.air.point(o,1,p,d,g?m:u,f,-9.81,1,3.72),g&&(o.addScaledVector(f,m),o.y=e.y+.002,f.multiplyScalar(.336),f.y+=.078,this.air.point(o,1,ar,d*.78,ee(u-m,.137),f,-9.81,.92,2.8,m))}this.air.point(e,0,ar,s?.271:.16,.133,y(),0,.928,2.08),s&&this.glow(e,ar,.657)}signal(e){this.leaves.signal(e);const{name:t,at:s,power:i,actor:o}=e,a=this.air,n=s.clone(),c=this.g.r.uniforms;if(t==="impact"||t==="hurt"||t==="clash"||t==="parry"||t==="perfect"||t==="execute"||t==="break"){const l=t==="impact"?oo:t==="parry"||t==="perfect"||t==="clash"?nr:ar;t==="execute"&&(n.y+=1.14),this.sparks(n,l,i*4.21,t==="parry"||t==="execute"?91:31),this.glow(n,l,2.21*i),(t==="parry"||t==="perfect"||t==="break")&&a.point(n,4,kh,1.6,.236,y(),0,.99,2.6)}if(t==="forge"&&i>.32&&Ce(n,this.g.r.cam.position)<19&&this.scaleSparks(n,i),t==="step"||t==="dodge"||t==="land"||t==="jump"){const l=this.g,h=l.r.air.active;if(l.zone==="surface"){if(t==="step")l.r.shelter.mark(n,l.actor.yaw,l.time);else if(t==="land"||t==="jump")for(const u of["footL","footR"]){const m=l.actor.socket(u,y(0,-.096,-.047));m.y=n.y,l.r.shelter.mark(m,l.actor.yaw,l.time)}}const d=l.zone==="surface"&&h.frost>.31,f=l.zone==="surface"&&h.wet>.4,p=t==="step"?d?5:2:t==="dodge"?15:7;for(let u=0;u<p;u++){const m=zh().multiplyScalar(.62);f&&!d?a.point(n,1,11982577,Ee(.008,.019),Ee(.1,.27),m,-4.6,.47):a.point(n,2,d?16120575:15257514,Ee(.1,.414),Ee(.19,.57),m,-.4,t==="step"?d?.31:.14:.32)}}if(t==="splash"){const l=this.g.zone==="surface"&&n.x*n.x+n.z*n.z<1.1;l||(n.y=this.g.world.c.water(n.x,n.z)+.072);const h=c.uWakes.value,d=E(i*.82+this.g.actor.speed*.063,.46,1.63);l?c.uPlunge.value.set(n.x,n.z,this.g.time,d):h[this.waterIndex++%h.length].set(n.x,n.z,c.uTime.value,d),a.point(n,5,11334655,1.14*d,.51,y(),0,.48);for(let f=0;f<Math.ceil(22*d);f++){const p=zh().multiplyScalar(Ee(.65,2.35)*d);p.y=Math.abs(p.y)*.68+Ee(.28,1.3)*d,a.point(n,f%4?1:2,f%3?14086655:14811135,Ee(.013,.047)*d*(f%4?1:2.6),Ee(.192,.43),p,-9.8,f%4?.84:.41)}}if(t==="warning"&&(a.point(n,0,16723993,1.23,.53,y(),0,.57,1.65),a.point(n,4,16736055,.81,.43,y(),0,.81,3.6)),t==="burst"||t==="skill"||t==="spell"){const l=y(n.x,n.y+.92,n.z),h=t==="burst",d=h?68:t==="spell"?16:22;for(let f=0;f<d;f++){const p=f*2.399963,u=h?Ee(2.8,7.39):Ee(.74,3.64),m=y(T(p)*u,He(1.7),k(p)*u),g=l.clone().addScaledVector(m,.096);a.point(g,1,Ut()>.67?16771257:9436654,Ee(.008,.021),Ee(.213,.59),m,-2.65,.84,2.25,(h?.481:.158)+Ut()*.17)}this.glow(l,6543827,h?1.84:1.07)}if(t==="rise"||t==="bloom"||t==="crystal"||t==="fall"||t==="altar"||t==="drink"||t==="take"||t==="victory"||t==="chest"){const l=t==="fall",h=l?16733993:t==="drink"?6225844:t==="chest"||t==="take"||t==="victory"?oo:nr,d=t==="take"?13:l?48:86;for(let f=0;f<d;f++){const p=y(He(.67),Ee(.36,2.14),He(.67)),u=y(He(.37),Ut()*(l?1.35:.48),He(.37));a.point(n.clone().add(u),l?1:4,h,l?Ee(.007,.025):Ee(.032,.24),Ee(.49,1.51),p,l?-1.74:-.392,.78,1.72,Ee(0,.46))}!l&&t!=="take"&&this.glow(n,h,1.96)}}update(){const e=this.g,t=e.time,s=this.air,i=e.r,o=e.position,a=i.cam.position,n=e.zone,c=E(t-this.lastTime,0,.081);this.lastTime=t,this.showers(c),this.leaves.update(c),n==="surface"&&e.world.cranes.update(t,o);const l=i.quality,h=i.uniforms.uDay.value,d=l>1?1:l===1?.71:.43;if(n!==this.lastZone){this.lastZone=n,s.clear();for(const f of this.ribbons)f.clear()}if(c>0){this.flash*=Math.exp(-5.36*c),i.uniforms.uFlash.value=this.flash;for(const v of this.ribbons)v.update(t);const f=e.actor,p=f.phase,m=f.sword&&(f.mood==="lunge"||f.mood==="riposte")?M(.177,.313,p)*M(.722,.456,p):0;this.waves(),this.wake(t,f.model,i.cam,.92,.59,1,m*.751,!1,m>0?f.tip(-1.084,this.edge):void 0);const g=n==="under";if(this.glimmer+=c,this.glimmer>.073){this.glimmer=0;for(const b of e.markers.entries){if(!b.body.visible||Ce(b.pos,a)>24||b.q.zone!==n)continue;const x=b.q.kind,w=b.pos;if(x==="herb"||x==="ore"||x==="chest"&&!e.s.opened.includes(b.q.id)){if(Ut()>.881){const z=w.clone().add(y(0,x==="ore"?.42:x==="herb"?.63:.907,0));s.point(z,4,oo,.226,.614,y(0,.09,0),0,.93,2.1)}}else if(x==="seal"||x==="blade"||x==="circle"||x==="eye"){const z=x==="seal",S=x!=="circle"||e.s.circles.includes(b.q.id),j=w.clone().add(y(He(.39),.19,He(.39))),q=z?16733484:S?nr:oo;Ut()>.31&&s.point(j,4,q,.094,1.36,y(He(.16),.96,He(.16)),-.29,1,2.16),z&&(s.point(j,2,2364716,.71,1.32,y(He(.14),1.113,He(.14)),0,.72),Ut()>.51&&s.point(j,0,15877156,1.27,.79,y(0,.31,0),0,.12,1.08))}}const v=y(o.x+He(9.41),o.y+Ut()*6,o.z+He(9.31));if(g)s.point(v,4,nr,.096,3.3,y(.16,.296,0),0,.71,1.6);else{const b=h<.72;s.point(v,b?4:0,b?13168497:oo,b?.115:.054,Ee(2.7,5.36),y(.36,He(.25),.092),0,b?.81:.51,2.3),b&&s.point(v,0,13956200,.29,4,y(.36,0,.092),0,.76)}}if(!g){if(this.oven+=c,this.oven>=.023/d&&Ce(a,i.uniforms.uFlame.value)<46){this.oven=0;const b=i.uniforms.uFlame.value.clone().add(y(He(.599),-.228,He(.122)-.417));s.point(b,1,16759380,Ee(.004,.012),Ee(.55,.94),y(He(.24),Ee(.79,1.65),.124),-.71,1.17,2.03),Ut()>.69&&s.point(y(13.1+He(.25),12.51,-6.71+He(.25)),2,12964822,Ee(.061,.213),Ee(.7,1.39),y(-.188,.374,-.114),-.022,.128)}if(this.chimney+=c,this.chimney>.21/d){this.chimney=0;for(const v of[y(12.69,18.52,-10.91),y(-12.14,21.74,-12.78),y(6.76,20.7,24.1)])Ce(v,a)<122&&s.point(v,2,12829110,1.83+Ut()*1.08,Ee(4.69,6.88),y(-.63+He(.27),1.14+He(.29),-.083),.022,.26)}if(this.mist+=c,this.mist>.044/d){this.mist=0;for(const v of o1){if(Ce(a,v)>85)continue;const b=y(v.x+He(v.w*.47),v.bottom+.02,v.z+4.1+He(1.82));s.point(b,6,15398911,Ee(1.13,3.83),1.67,y(He(1.1),2.76+He(1.21),1.37),-1.38,.22),s.point(b,5,13823487,Ee(2.23,4.71),1.91,y(0,.038,.73),0,.22);for(let x=0;x<4;x++)s.point(b,1,kh,.043,.76,y(He(2.19),Ee(2.2,3.91),Ee(.5,2.39)),-9.81,.86)}}}if(e.mode==="play"){const v=Xr(e.s);if(v&&this.travel>0&&(this.travel-=c,this.trace+=c,this.trace>.023)){this.trace=0;const b=v.x-o.x,x=v.z-o.z,w=ae(b,x),z=(3.6-this.travel)%1.21,S=E(z/1.21)*ee(w,8.31),j=k(z*U)*.34;if(w>.1){const q=o.x+(b*S-x*j)/w,F=o.z+(x*S+b*j)/w,P=y(q,E(e.world.c.support(q,F)+1.07,o.y-.69,o.y+3.11)+.42*k(z*3.13),F);s.point(P,4,oo,.118,.73,y(He(.21),.31,He(.21)),0,1,3.9),s.point(P,0,oo,.34,.52,y(0,.13,0),0,.51)}}}}s.flush()}guide(){this.travel=3.6,this.trace=0}}const z7=[0,2,4,7,9],Bo=r=>146.83238*2**(Math.floor(r/5)+z7[(r%5+5)%5]/12),S7=[[5,-1,6,7,8,-1,-1,7,6,-1,-1,-1,3,4,5,-1],[4,-1,-1,-1,3,4,6,-1,5,-1,-1,-1,-1,-1,-1,-1],[8,-1,10,11,12,-1,11,10,8,-1,-1,7,8,-1,10,-1],[6,-1,-1,5,4,-1,3,-1,5,-1,-1,-1,-1,-1,-1,-1],[3,4,6,-1,7,-1,8,6,5,-1,-1,4,5,-1,-1,-1],[3,-1,-1,4,5,-1,7,-1,6,-1,4,-1,-1,-1,-1,-1],[8,-1,-1,10,11,-1,-1,10,8,7,8,-1,6,5,3,-1],[4,-1,6,-1,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]],M7=[0,-2,-1,-3,0,-2,-4,0],j7=v3.flatMap(r=>Ns(r,2)),Uo=(r,e,t,s=.08)=>r.setTargetAtTime(e,t,s);class q7{constructor(e){this.g=e;const t=()=>{if(!(this.disabled||document.hidden)){if(!this.ctx)try{this.start()}catch{this.disabled=!0;return}this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{})}};document.addEventListener("pointerdown",t,{capture:!0,passive:!0}),document.addEventListener("touchend",t,{capture:!0,passive:!0}),this.g.input.onGesture=t,document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx&&t()})}g;ctx;master;music;ambient;effects;send;mix;bands=[];white;samples=new Map;rnd=oe(12345);beat=0;next=0;nextWild=0;nextDrip=0;last=0;alternate=1;fight=!1;disabled=!1;bus(e,t){const s=this.ctx.createGain();return s.gain.value=t,s.connect(e),s}start(){const e=this.ctx=new AudioContext({latencyHint:"interactive"}),t=e.createDynamicsCompressor();t.threshold.value=-13,t.knee.value=11,t.ratio.value=4,t.attack.value=.003,t.release.value=.23,t.connect(e.destination),this.master=this.bus(t,0),this.mix=this.bus(this.master,1),this.music=this.bus(this.mix,0),this.ambient=this.bus(this.mix,0),this.effects=this.bus(this.mix,.82);const s=e.createConvolver(),i=e.createBuffer(2,Math.floor(e.sampleRate*2.3),e.sampleRate);for(let n=0;n<2;n++){const c=i.getChannelData(n);let l=0;for(let h=Math.floor(.022*e.sampleRate);h<c.length;h++)l=l*.57+.43*(this.rnd()*2-1),c[h]=l*(1-h/c.length)**3.2}s.buffer=i,s.connect(this.master),this.send=this.bus(s,.15),this.mix.connect(this.send);const o=this.white=e.createBuffer(1,4*e.sampleRate,e.sampleRate),a=o.getChannelData(0);for(let n=0;n<a.length;n++)a[n]=this.rnd()*2-1;for(const[n,c]of[[168,.6],[680,1.1],[1900,.68],[410,.84],[3500,.6],[730,.6],[1050,.65],[5450,.7],[7700,1.3]]){const l=e.createBufferSource();l.buffer=o,l.loop=!0,l.playbackRate.value=.78+this.rnd()*.42;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=n,h.Q.value=c;const d=e.createStereoPanner();d.connect(this.ambient);const f=this.bus(d,0);l.connect(h).connect(f),l.start(0,this.rnd()*3),this.bands.push({vol:f,pan:d})}this.next=e.currentTime+.3,this.nextWild=this.next+2,this.last=-100,this.update()}envelope(e,t,s,i,o,a,n,c,l=!1){const h=this.ctx,d=h.createGain(),f=h.createStereoPanner();f.pan.value=E(n,-1,1),t.connect(d).connect(f).connect(c);const p=d.gain;p.setValueAtTime(0,s),p.linearRampToValueAtTime(a,s+o),l?(p.linearRampToValueAtTime(.81*a,s+i*.69),p.linearRampToValueAtTime(0,s+i)):p.exponentialRampToValueAtTime(1e-5,s+i),e.start(s),e.stop(s+i+.025)}tone(e,t,s,i,o,a,n="sine",c=this.effects,l=.004,h=!1){const d=this.ctx.createOscillator();return d.type=n,d.frequency.setValueAtTime(t,e),d.frequency.exponentialRampToValueAtTime(s,e+ee(.18,i*.8)),this.envelope(d,d,e,i,ee(i*.3,l),o,a,c,h),d}air(e,t,s,i,o,a,n=.8,c=this.effects,l=.014){const h=this.ctx,d=h.createBufferSource();d.buffer=this.white,d.playbackRate.value=.82+this.rnd()*.38;const f=h.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(t,e),f.frequency.exponentialRampToValueAtTime(s,e+i*.72),f.Q.value=n,d.connect(f),this.envelope(d,f,e,i,ee(i*.5,l),o,a,c)}string(e){let t=this.samples.get(e);if(t)return t;const s=this.ctx,i=32e3,o=Bo(e),a=i/o-.5,n=Math.floor(a),c=a-n;t=s.createBuffer(1,Math.floor(i*(2.8+ee(1,220/o))),i);const l=t.getChannelData(0);let h=0;for(let p=0;p<n;p++)h+=l[p]=.37*(this.rnd()*2-1)+.4*k(U*p/a)+.18*k(2*U*p/a)+.12*k(3*U*p/a);h/=n;for(let p=0;p<n;p++)l[p]-=h;let d=0;const f=Math.exp(-1.94/o);for(let p=n;p<l.length;p++){const u=l[p-n]*(1-c)+(l[p-n-1]||0)*c;l[p]=(u+d)*.5*f,d=u}return this.samples.set(e,t),t}pluck(e,t,s,i=0,o=this.music){const a=this.ctx,n=a.createBufferSource();n.buffer=this.string(t),n.detune.value=(this.rnd()-.5)*4,this.envelope(n,n,e,n.buffer.duration,.002,s,i,o,!0)}reed(e,t,s){const i=Bo(t),o=this.ctx.createOscillator();o.frequency.value=5.11;const a=this.ctx.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(12,e+s*.64),o.connect(a);for(const[n,c]of[[1,.045],[2,.009],[3,.006]]){const l=this.tone(e,.988*i*n,i*n,s,c,.31,"sine",this.music,.085,!0);a.connect(l.detune)}o.start(e),o.stop(e+s),this.air(e,2*i,i*4,s,.019,.36,1.7,this.music,.052)}strike(e,t,s,i,o,a=this.effects){for(const[n,c,l]of[[1,1,1],[1.51,.6,.64],[2.19,.29,.62],[2.83,.23,.33],[4.69,.22,.18],[5.16,.13,.1]]){const h=t*n;this.tone(e,h*1.007,h,s*l,c*i,o,"sine",a)}}score(e,t,s){const i=this.beat%16,o=(this.beat>>4)%8,a=M7[o],n=S7[o],c=this.fight?.239:t?.537:.411+s*.044;if(this.fight){(i%4===0||i===7||i===13)&&(this.tone(e,121,42,.57,i%4===0?.24:.14,-.18,"sine",this.music),this.air(e,475,93,.25,.23,-.2,.7,this.music));const l=[0,0,3,5,1,2,4,3][i%8];(i%2===0||i===3||i===11||i===15)&&this.pluck(e,a+l-3,.19,i%2?.42:-.36),(i===0||i===10)&&this.strike(e,Bo(a),2.4,.04,.1,this.music)}else{if(i===0||i===8){const l=a+(i===0?-5:-2);this.pluck(e,l,.157,-.18),t||this.pluck(e+.055,l+5,.085,-.24),this.tone(e,Bo(l),Bo(l)*.997,c*9,.026,.13,"sine",this.music,.62,!0)}if(t)(i===4||i===10&&o%2===1)&&this.strike(e,Bo(5+o%4),3.3,.029,-.32,this.music);else{const l=n[i];if(l>=0){const h=this.beat%256<128?o===2||o===3||o===6:o!==0&&o!==5;let d=1;for(;i+d<16&&n[i+d]<0;)d++;h&&i+d<18&&this.reed(e,l,ee(d+.05,4)*c),(!h||d>=2)&&this.pluck(e+.02,l-(h?5:0),h?.091:.147,-.21)}if(i===14&&o%2===1)for(let h=0;h<4;h++)this.pluck(e+.097*h,a+2*h,.065,.42)}}this.beat++,this.next=e+c}pan(e,t){const s=this.g.camera.yaw,i=this.g.position,o=e-i.x,a=t-i.z;return E((o*T(s)+a*k(s))/W(2,ae(o,a)),-.86,.86)}update(){const e=this.ctx;if(!e||this.disabled||e.state!=="running")return;const t=e.currentTime;if(t-this.last<.067)return;this.last=t;const s=this.g,i=s.position,o=s.zone==="under",a=s.prefs,n=["play","intro","ending","talk","travel","title"].includes(s.mode),c=1-M(-.1,.31,k((s.s.hour-6)*U/24)),l=o?0:s.weather,h=s.battle.threatened&&s.mode==="play";for(this.fight!==h&&(this.fight=h,this.beat=this.beat+15&-16),Uo(this.master.gain,a.volume,t,.04),Uo(this.effects.gain,a.sound*.91,t,.04),Uo(this.music.gain,a.music*(n?1.05:.55)*(s.mode==="talk"?.69:1),t,.22),Uo(this.ambient.gain,a.ambience*(n?1:.48),t,.19),Uo(this.send.gain,o?.62:.24,t,.2),this.next<t&&(this.next=t+.01);this.next<t+.22;)this.score(this.next,o,c);let d=0,f=0,p=0,u=0;if(o)d=.67;else{let x=1/0;for(const w of j7){const z=i.distanceToSquared(w);z<x&&(x=z,f=this.pan(w.x,w.z))}d=1-M(3.3,19,Math.sqrt(x));for(const w of o1){const z=ae(Ce(i,w),i.y-E(i.y,w.bottom,w.top)),S=1-M(2,59,z);S>p&&(p=S,u=this.pan(w.x,w.z))}}const m=o?0:1-M(2,12,ae(Ce(i,{x:13.2,z:-10.1}),i.y-13)),g=s.ride.active&&s.mode==="play"?s.ride.speed:0,v=(o?.65:1+ee(1.53,W(0,i.y-13)*.022)+g*1.87)*(.91+.12*k(t*.59)+.15*k(t*.934)+.14*k(t*.21)),b=(x,w,z)=>{const S=this.bands[x];Uo(S.vol.gain,w,t,.18),Uo(S.pan.pan,z,t,.1)};if(b(0,.143*v+p*.36,.21*k(t*.43)),b(1,.055*v+p*.16,-.51),b(2,.012*v+d*.081+g*.169,g>.1?s.ride.bank:f),b(3,p*.39+m*.126,p>m?u:this.pan(13,-10)),b(4,.067*p+.041*d,u*.71),b(5,.152*l,-.47),b(6,.134*l,.46),b(7,.043*l,-.52),b(8,.027*l,.67),t>this.nextWild){const x=this.rnd()*1.48-.74;if(!o&&!h&&l<.59)if(c<.53){const w=1570+this.rnd()*1190,z=Math.floor(2+this.rnd()*4);for(let S=0;S<z;S++){const j=w*(.88+this.rnd()*.22),q=t+.164*S;this.tone(q,j*.9,j*1.21,.102,.012,x,"sine",this.ambient,.025,!0),this.tone(q+.071,j*1.21,j*.94,.081,.01,x,"sine",this.ambient,.006,!0)}}else for(let w=0;w<9;w++)this.tone(t+w*.094,4520,4820,.057,.008,x,"sine",this.ambient,.014,!0);else o&&(this.tone(t,458,1290,.162,.064,x,"sine",this.ambient),this.tone(t+.032,1290,1301,.52,.018,x,"sine",this.ambient));this.nextWild=t+1.74+this.rnd()*(o||c>.5?2.6:7.25)}if(t>this.nextDrip){const x=this.rnd()*1.8-.9;d>.14&&this.tone(t,381+this.rnd()*400,960,.077,.021*d,f+x*.32,"sine",this.ambient),l>.2&&this.air(t,4800,1420,.051,.105*l,x,.83,this.ambient,.001),m>.11&&this.air(t,1100+this.rnd()*1600,300,.061,.217*m,this.pan(13,-10),.73,this.ambient,.001),this.nextDrip=t+.042+this.rnd()*.248}}signal({name:e,at:t,power:s}){const i=this.ctx;if(!i||this.disabled||i.state!=="running")return;const o=t.distanceTo(this.g.position);if(o>46)return;const a=E(s,.22,1.84)/(1+o*.092+o*o*.0023),n=i.currentTime+.005,c=this.pan(t.x,t.z)*.74,l=.94+this.rnd()*.12,h=(u,m=.09,g=.8,v=0)=>this.strike(n+v,u*l,g,m*a,c),d=(u,m,g=.25,v=0)=>this.tone(n+v,u*l,u*.33,g,m*a,c),f=(u,m,g,v,b=.008,x=0,w=.74)=>this.air(n+x,u*l,m,g,v*a,c,w,this.effects,b),p=(u,m=.111,g=.1)=>u.forEach((v,b)=>this.pluck(n+b*m,v,g*a,c,this.effects));switch(e){case"step":case"land":case"jump":{const u=mt(t.x,t.z),m=u&&u.name!=="stone",g=this.g.zone==="surface"&&!u&&Le(t.x,t.z)<.44&&ae(t.x,t.z)>10,v=e==="land"?1.65:e==="jump"?.7:1;this.alternate*=-1,d(m?178:137,.133*v,.14),m&&(h(344,.021,.124),d(243,.081,.1,.039)),f(g?2750:1651,510,.19,(g?.26:.186)*v,.005),this.air(n+.036,g?3900:2400,940,.17,.082*a*v,.14*this.alternate,.96,this.effects,.017);break}case"cord":f(238,127,.152,.33,.011,0,2.07),f(3480,649,.239,.236,.016,.023,1.14);for(let u=0;u<4;u++)f(836+184*u,319,.083,.138-.017*u,.008,.059+u*.027,2.7);this.tone(n+.026,251,189,.124,.048*a,c);break;case"splash":f(820,3215,.43,.44,.034);for(let u=0;u<5;u++)this.tone(n+.026*u,320+u*114,1121+u*113,.099,.044*a,c);break;case"swing":case"strong":case"dodge":case"wind":{const u=e==="strong",m=u?1.52:1;f(176/m,2320,.322*m,.85,.092*m,.016,1.57),f(1150,112,.38*m,.58,.051,.129*m),e!=="dodge"&&h(1524,.032,.5,.134*m),u&&d(149,.19,.43,.146);break}case"skill":case"spell":case"burst":{const u=e==="burst";f(270,4230,u?.93:.69,.57,.16,.011,1.78),f(2183,121,u?1.49:.87,.66,.135,.159),d(135,.29,u?1.6:.75,.28),p(u?[0,3,4,7,8,9,10,11,13,15]:e==="skill"?[5,7,10,11]:[7,8,10,13,15],.048,.135),u&&h(286,.15,2.8,.358);break}case"impact":case"hurt":case"execute":d(173,.48,.32),f(1780,189,.292,.78,.003),f(2730,810,.13,.37,.003,.028),e==="hurt"?d(226,.17,.4,.041):h(e==="execute"?534:946,.05,.464),e==="execute"&&(d(83,.48,.83,.057),h(284,.17,1.55,.071));break;case"parry":case"clash":case"perfect":case"forge":{const u=e==="forge",m=e==="perfect"||e==="parry";f(4150,1390,.26,u?.34:.68,.003),h(u?854:m?1191:693,m?.166:u?.087:.132,m?1.91:.72),d(u?336:177,u?.081:.235),m&&(h(741,.09,1.7,.048),f(3110,175,.81,.427,.13));break}case"break":case"fall":d(155,.256,.65),f(2146,186,.71,.44,.01);for(let u=0;u<6;u++)h(385+718*this.rnd(),.037,.38,u*.038);break;case"return":case"draw":f(e==="draw"?840:5213,e==="draw"?5400:801,.287,.314,.033),h(e==="draw"?1267:560,.058,.78,e==="draw"?.16:.086);break;case"drink":case"crystal":case"take":case"chest":p(e==="crystal"?[8,10,11,12,13]:e==="drink"?[2,5,8]:[7,10],.069),e==="chest"&&(f(1460,110,.558,.36),h(481,.06,.52,.141));break;case"enter":case"bloom":case"altar":case"victory":case"rise":p(e==="victory"?[0,3,5,6,8,10,11,13,15]:[0,3,4,5,8],e==="enter"?.09:.142,.134),f(620,3640,.86,.14,.27),h(Bo(5),.064,2.6,.18);break;case"alert":case"warning":d(214,.195,.487),f(390,1638,.511,.268,.154),h(e==="alert"?496:287,.063,.711);break;case"bells":case"exp":h(1128,.051,1.66),h(1523,.034,1.3,.101);break;case"paper":case"open":case"close":f(1300,3870,.22,.169,.04),p([e==="close"?3:5],0,.079);break;case"lock":case"dialog":case"click":f(2470,980,.074,.106,.002),this.tone(n,e==="lock"?1050:720,680,.107,.056*a,c);break;default:f(915,390,.27,.17)}}}const q0=(r,e,t,s,i,o,a,n=54)=>({place:mr[r],x:e,z:t,yaw:s*Math.PI/180,pitch:i,range:o,hour:a,fov:n}),Vs=[q0("square",-2.35,8.67,-2.95,.041,2.97,13.85,55),q0("well",-1.396,1.583,-8.89,-.125,2.59,13.98,61),q0("smith",6.54,-1.4,2,.048,2.97,11.59,56),q0("falls",-40.1,-8.71,-24,.167,2.89,9.45,59),q0("bridge",-33.36,30.6,-26,.059,2.88,9.64,56),q0("flowers",-83.17,53.83,41,-.105,2.91,9.83,56),q0("bamboo",44.03,52.55,160,.059,2.96,12.64,57),q0("walk",75.13,-104.4,164,-.079,3.02,9.27,56),q0("rope",75.89,-117.76,69,.027,3.04,11.32,59),q0("brook",37.31,15.49,36,.004,2.94,10.37,56),q0("valley",-15.3,73.69,16,-.188,2.9,14.23,59),q0("road",1.74,-75.25,-5,.192,3.02,11.63,58),q0("peaks",-85.21,-73.43,37,-.185,2.87,11.61,59)];class T7{index=-1;time=0;start=0;lens=new mn;player=y();lamp=y();double;follow;pending=!0;hidden=[];select(e){e!==this.index&&(this.index=e,this.start=this.time,this.pending=!0)}begin(e){if(this.index=-1,this.start=this.time=0,this.select(e.tourIndex),!this.double){const t=this.double=new gn(e.r,e.world.surface,"hero","林洛 · 巡游");t.model.visible=!1,t.floor=e.world.land.sole,this.follow=new Jd(e.r,t,e.world.land)}this.double.equipment(e.s.gear,e.s.weapon)}draw(e,t){const s=this.double,i=this.follow,{r:o,world:a}=e,n=Vs[this.index],c=this.time+=t,l=c-this.start,h=o.cam,d=this.lens.copy(h),f=E((1.21-h.aspect)/.47),p=o.gl.domElement.width,u=o.gl.domElement.height,m=e.actor.model.visible;this.player.copy(o.uniforms.uPlayer.value),this.lamp.copy(o.uniforms.uLantern.value),e.actor.model.visible=!1,s.model.visible=!0;for(const g of o.effects.children)g.visible&&g!==a.clouds&&(g.visible=!1,this.hidden.push(g));try{o.cam=d,this.pending&&(this.pending=!1,s.pos.set(n.x,a.land.support(n.x,n.z),n.z),s.yaw=n.yaw,i.reset(n.yaw,n.pitch),s.pose(0));const g=k(l*.22);s.look=.12*k(1.07*c+.6),s.pose(t),i.yaw=n.yaw+.052*g,i.range=n.range+.46+.094*k(c*.53),i.shift=.89,i.pitch=n.pitch-.018+.011*k(.41*l),i.fov=n.fov+1.2,i.frame(t),d.setViewOffset(p,u,-p*.132*(1-f),u*(.037+.186*f),p,u),d.updateMatrixWorld(),a.update(n.hour),a.cranes.update(e.time+c,s.pos),o.shelter.begin(),o.shelter.feet(s,d.position);for(const v of e.people.all)o.shelter.feet(v.a,d.position);o.draw(e.time+c,t)}finally{s.model.visible=!1,e.actor.model.visible=m,o.cam=h,o.uniforms.uPlayer.value.copy(this.player),o.uniforms.uLantern.value.copy(this.lamp);for(const g of this.hidden)g.visible=!0;this.hidden.length=0}}}const F7=`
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
}`,A7=`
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
}`;function P7(r){const e=new Kt,t=[],s=[],i=[],o=[],a=oe(805);for(let f=0;f<=108;f++){const p=f*4,u=U*a(),m=.7+Math.pow(a(),1.76)*8.41,g=k(u)*m*.61,v=T(u)*m+.94,b=(a()-.5)*m*1.71,x=.099+.317*a(),w=a(),z=f?a():-1;for(let S=0;S<4;S++)t.push(g,v,b),s.push(S%2,S>>1),i.push(x,w,z);o.push(p,p+1,p+2,p+1,p+3,p+2)}e.setAttribute("position",new a0(t,3)),e.setAttribute("uv",new a0(s,2)),e.setAttribute("shape",new a0(i,3)),e.setIndex(o);const n={value:1},c={value:1},l=new ft(e,new Te({uniforms:{age:n,power:c},vertexShader:F7,fragmentShader:A7,transparent:!0,premultipliedAlpha:!0,side:nt,depthWrite:!1,depthTest:!0,forceSinglePass:!0}));return l.name="演武 · 交锋",l.visible=!1,l.frustumCulled=!1,l.renderOrder=19,r.add(l),{signal:f=>{f.name!=="parry"&&f.name!=="clash"&&f.name!=="impact"||(l.position.copy(f.at),c.value=f.name==="parry"?1:0,n.value=0,l.visible=!0)},step:f=>{n.value+=f,n.value>.469&&(l.visible=!1)}}}const Ot=(r,e,t,s,i,o,a,n)=>({title:r,key:e,seconds:t,angle:s,span:i,hint:o,form:a,detail:n}),fn=[Ot("三式连斩","attack",2.73,.717,2.78,"J · J · J","连按轻击","顺斩后反手回切，第三剑借转身之势下劈。可在收势前提前输入下一剑。"),Ot("蓄力重斩","heavy",2.68,-.848,2.89,"长按 K，松开","蓄力后松开重击","重心先沉，剑过肩头。蓄力越久，斩落时的伤害和破势越高。"),Ot("裂石","art",1.92,1.12,2.36,"F","剑技 · 裂石","压低剑尖，前脚蹬出，一剑直取中线。按 C 在裂石与回风间切换。"),Ot("回风","art",2.19,.352,2.57,"F","剑技 · 回风","跨步转腰，剑随身走，横扫四周。身陷重围时可用此招打开退路。"),Ot("流泉诀","spell",2.01,1.18,2.31,"Z","施放法术","左手结诀，引水气向前疾射。锁定远处的对手，可以隔空出手。"),Ot("千川","burst",2.66,-.317,2.87,"X","剑意满时发动","剑意盈满，水势随剑铺开。两次回旋相接，留意转身后的第二道剑浪。"),Ot("闪避","roll",1.99,1.014,2.39,"方向 + L","方向与闪避","前脚蹬地，贴地掠出。敌招将至时闪开，可触发无隙。原地闪避会向后撤。"),Ot("慢走","stroll",3.92,1.14,2.229,"2 · W","切换步态后向前","脚跟先着地，脚尖最后离地。按 2 或 CapsLock 切换慢走与慢跑。"),Ot("慢跑","up",3.67,1.284,2.34,"W","向前移动","脚步轻快，肩与胯反向转动。松开方向键，观察接步与停稳。"),Ot("疾跑","run",3.41,1.102,2.49,"W + Shift","向前并长按疾跑","身体前倾，落脚后迅速蹬离。默认长按 Shift 疾跑，轻按闪避。"),Ot("腾跃","jump",2.287,1.176,3.247,"空格","跳跃","起跳时前腿抬膝，落地以屈膝缓冲。可以在助跑后起跳。"),Ot("格挡","guard",2.18,1.366,2.517,"按住 Q","长按防御","正面接招，削减所受伤害。留意体力和架势，避免连续硬接重击。"),Ot("出鞘","draw",3.34,-.672,2.567,"V · V","拔剑后再收剑","手先握紧剑柄，再顺着剑鞘拔出长剑。再按一次收剑归鞘。"),Ot("退步","roll",1.946,-1.137,2.587,"L","原地闪避","松开方向键后闪避。上身护住中线，向后撤出剑锋所及之处。"),Ot("卸势","guard",2.19,1.413,2.653,"轻点 Q","迎击瞬间防御","看准对手由蓄势转为出招的一刻，迎着剑锋按下防御。卸势可令对手失衡。"),Ot("破势追击","guard",2.684,1.33,2.749,"Q · J","卸势后接轻击","陪练的架势将满。卸势使其破势，靠近后轻击可接追击。")],L7=r=>r.art==="blade"?2:3,Oo=120;class C7{moveX=0;moveZ=0;lookX=0;padLook=0;gamepad=!1;joyRun=!1;tap;hold;release;hit=e=>e===this.tap;down=e=>e===this.hold;up=e=>e===this.release;sample(e,t,s){const i=fn[e],o=t-43,a=e>=7&&e<=9;if(this.tap=this.hold=this.release=void 0,o===0&&e<14&&(this.tap=i.key),e===11&&o>=0&&o<153&&(this.hold="guard"),e===12&&o===166&&(this.tap="draw"),e>=14){const n=s.all[0];n.timeToHit<=.124&&s.parry<=0&&(this.tap="guard"),e===15&&n.state==="exposed"&&n.clock>.123&&!s.current&&(this.tap="attack")}e===0&&(o===42||o===96)&&(this.tap="attack"),e===1&&(o>=0&&o<111?this.hold="heavy":o===111&&(this.release="heavy")),this.moveZ=Number(a&&o>=0&&t<(i.seconds-.89)*Oo||e===6&&o>=0&&o<24),e===9&&this.moveZ&&(this.hold="run")}}const D7={yaw:A,heading:A,reset(){},frame(){},jolt(){}},Yl=[1,.5,.25];class R7{constructor(e,t){this.actor=t;const s=new Ll,i=new lf;s.floor=s.terrain=()=>0,s.water=()=>-1;const o=Nl();o.assist=!1,this.battle=new df(e,null,t,s,this.keys,D7,this.snapshot,o,i),i.onSignal=a=>{this.sparks.signal(a),!this.rewinding&&!this.paused&&this.sound?.(a)},this.stage.name="演武 · 剑迹",this.waves=gf(this.stage,t,this.battle),this.ribbon=new fl(this.stage,t,!0,()=>this.snapshot.weapon==="river")}actor;stage=new L0;sparks=P7(this.stage);battle;keys=new C7;ribbon;waves;ticks=0;overflow=0;rewinding=!1;controls;snapshot=Ei();id=-1;speed=0;paused=!1;sound;opponent;incoming;get partner(){return this.battle.all[0]?.a}prepareDuel(){const{battle:e}=this;if(this.id===11||this.id>=14){if(!this.opponent){const i=this.opponent=new hf(e.r,this.actor.model.parent,{name:"演武陪练",id:"practice",kind:"duelist",range:5,x:0,z:1.732,zone:"surface"},0);i.a.floor=e.c.sole,this.incoming=new fl(this.stage,i.a,!1,()=>!1);const{uniforms:o}=this.actor.mat;i.a.mat.defines={STAGE:1};for(const a of["studioMap","lightToNDC","keyDir"])i.a.mat.uniforms[a]=o[a]}e.all[0]=this.opponent}else e.all.length=0,this.opponent&&(this.opponent.a.model.visible=!1);if(e.sync(!0),this.incoming?.clear(),!e.all.length)return;const t=e.all[0],s=t.a;s.model.visible=!0,s.previewPose(!0),s.pos.copy(t.spawn),s.yaw=0,s.speed=s.walk=0,s.pose(0),t.aggro=!0,t.attack="light",t.start("wind",.731),t.hp=t.maxHp=512,this.id===15&&(t.guard=t.maxGuard-8,t.cooldown=2.17)}get active(){return this.id>=0}get current(){return this.id}get lesson(){return fn[this.id]}get time(){return this.ticks/Oo}get total(){return Math.round(this.lesson.seconds*Oo)}get exact(){return this.ticks}select(e,t){if(e===this.id)return;this.id=e,this.pending=-1,this.paused=!1,this.snapshot=Ei();const s=this.snapshot;s.gear=[...t.gear],s.weapon=t.weapon,s.school=t.school,s.skills=[...t.skills],s.level=t.level,s.element=t.element,s.art=e===3?"flow":"blade",this.actor.equipment(s.gear,s.weapon),this.battle.s=s,this.actor.floor=this.battle.c.sole,this.stage.visible=!0,this.start()}stop(){this.opponent&&(this.opponent.a.model.visible=!1),this.battle.cancel(),this.actor.floor=void 0,this.actor.previewPose(!1),this.id=-1,this.controls=void 0,this.stage.visible=!1,this.ribbon.clear(),this.paused=!1,this.speed=0,this.overflow=0}start(){const e=this.battle;this.sparks.step(1),this.ticks=this.overflow=0,this.snapshot.charge=this.snapshot.mp=100,this.snapshot.hp=200,this.snapshot.parries=this.snapshot.finishers=0,this.prepareDuel(),e.strolling=!1;const t=this.id<7||this.id===11||this.id>=13;e.forceDraw=t,this.actor.previewPose(t),this.ribbon.clear(),this.waves()}advance(){this.sparks.step(1/Oo),this.keys.sample(this.id,this.ticks,this.battle),this.battle.tick(1/Oo),this.ticks++,this.ribbon.update(this.time),this.partner&&this.incoming?.update(this.time),this.waves()}pending=-1;seek(e){this.paused=!0,this.overflow=0,this.pending=-1;const t=Math.round(E(e,0,this.total));t<this.ticks&&this.start(),this.rewinding=!0;try{for(;this.ticks<t;)this.advance()}finally{this.rewinding=!1}this.report()}play(){this.ticks>=this.total&&this.paused&&this.start(),this.paused=!this.paused,this.report()}again(){this.pending=-1,this.paused=!1,this.start(),this.report()}mount(e){const t=i=>e.querySelector(i),s=t(".form-time");this.controls={seek:s,clock:t(".form-clock"),state:t(".form-state"),hold:t(".form-play")},s.max=String(this.total),s.onpointerup=s.onchange=()=>s.blur(),s.oninput=()=>{this.paused=!0,this.pending=s.valueAsNumber},this.report()}draw(e){if(this.pending>=0&&this.seek(this.pending),!this.paused){for(this.overflow+=e*Oo*Yl[this.speed];this.overflow>=1;){if(this.overflow--,this.ticks>=this.total){const t=this.overflow;this.start(),this.overflow=t}this.advance()}this.report()}}report(){if(!this.controls)return;const{seek:e,clock:t,state:s,hold:i}=this.controls,{actor:o,battle:a}=this,n=a.current,c=d=>d.toFixed(2);e.value=String(this.ticks),e.style.setProperty("--progress",(100*this.ticks/this.total).toFixed(3)+"%");const l=this.paused?"继续":"暂停";i.textContent!==l&&(i.textContent=l),t.textContent=c(this.time)+" / "+c(this.total/Oo)+" 秒";let h="起势";if(this.id===10)h=o.airborne?o.fallSpeed>0?"腾起":"落下":this.time<.36?"起势":"落地";else if(this.id===12)h=o.armed?"拔剑":this.time>.49?"还剑":"起势";else if(this.id===11)h=a.damage>0?"接招":o.guard?"格挡":"起势";else if(this.id>=14&&o.mood!=="riposte")h=a.s.parries>0?this.id===15?"破势":"卸势":a.parry>0?"迎击":"观势";else if(o.mood==="riposte")h="追击";else if(o.charge>0)h="蓄力";else if(o.mood==="dodge")h=o.phase<.16?"蹬地":o.phase<.53?"闪身":"落步";else if(n){const d=n.kind==="light"?"一式":n.kind==="reverse"?"二式":n.kind==="finish"?"三式":"";h=d+(n.times>0?" · 再击":n.hit?o.phase<.69?" · 发力":" · 收剑":" · 起手"),d||(h=h.slice(3))}else this.id>=7&&o.speed>.031?h=o.speed.toFixed(1)+" 米 / 秒":this.time>.41&&(h="收势");s.textContent!==h&&(s.textContent=h)}}const V7=["X · X · X","长按 RT，松开","RB","RB","LT","方向键左","方向 + B","按下 LS","左摇杆","左摇杆 + LS","A","按住 LB","收剑 / 拔剑","B","轻点 LB","LB · X"],Sh=["剑法","剑法","剑技","剑技","法术","绝技","身法","步法","步法","步法","身法","防守","剑法","身法","防守","反击"],La=[[0,1,2,3,4,5,14,15],[7,8,9,10,6,13,11,12]],nc=La.flat(),E7=(r,e)=>nc[kt(nc.indexOf(r)+e,nc.length)],yf=r=>'<i aria-hidden="true" class="form-glyph" style="mask-position:'+r%4*100/3+"% "+Math.floor(r/4)*100/3+'%"></i>';function B7(r,e,t){const s=fn[r],i=La[0].includes(r)?0:1,o=["剑术","身法"].map((h,d)=>qe("lesson-"+La[d][0],h,"form-category"+D0(d===i))).join(""),a=La[i].map(h=>qe("lesson-"+h,yf(h)+"<b>"+fn[h].title+"</b><small>"+Sh[h]+"</small>","form-row"+D0(h===r))).join(""),n=La[i].indexOf(r),c=e?V7[r]:t?s.form:s.hint,l=e||t?s.detail.replace("按 C 在裂石与回风间切换。","在装备页切换剑技。").replace("按 2 或 CapsLock 切换慢走与慢跑。","").replace("默认长按 Shift 疾跑，轻按闪避。",""):s.detail;return'<div class="form-stage stage"></div><div class="form-list">'+y0("演武 · 招式录")+'<div class="form-groups">'+o+"</div>"+a+'</div><section class="form-legend"><div><span>'+Sh[r]+"</span><small>第"+"一二三四五六七八"[n]+"式</small></div><h2>"+s.title+'</h2><div class="form-input">'+c+"</div><p>"+l+'</p></section><section class="form-transport"><div><span class="form-state"></span><span class="form-clock"></span></div><input type="range" min="0" max="1000" value="0" step="1" aria-label="演武进度" class="form-time"></section>'}function U7(r,e,t){const s=(i,o,a)=>qe(i,(e?"":"<kbd>"+o+"</kbd>")+a,"command");return'<footer class="folio-commands form-commands"><div>'+s("earlier","↑","上一式")+s("later","↓","下一式")+s("retreat","←","退一帧")+s("advance","→","进一帧")+"</div><div>"+s("hold",r?"A":"↵",'<span class="form-play">暂停</span>')+s("tempo","X",Yl[t].toString()+" 倍速")+s("repeat","Y","重演")+s("back",r?"B":"Esc","返回")+"</div></footer>"}class G7{slot=6;item=13;close=!1;gear=[];showing=0;target=y();grip={at:y(),dir:y(),face:y()};centre=y(0,.958,0);span=2.074;pitch=.092;reset(e){this.showing=0,this.centre.set(0,e==="realm"?.462:e==="gear"?.958:1.2,0),this.span=e==="realm"?1.478:e==="gear"?2.074:1.35,this.pitch=e==="realm"?.157:e==="gear"?.092:.096}select(e,t,s){return this.item=t,this.slot=e,this.close=s,this.close?t===11?1.797:[.642,.108,-1.049,-.753,-.633,-.532,.165][e]:0}atSide(e,t){const{b:s}=e,i=N(.376+.035*k(t*.971),-.317+.038*T(t*.86),-.087),o=y(-.294+.018*k(.741*t),.871+.008*T(1.471*t),-.213+.012*k(1.318*t));tn(e,!1,o.sub(y().copy(en).applyQuaternion(i)),i,1,.23);const a=N().copy(s.hip.quaternion).multiply(s.body.quaternion).invert(),n=s.scabbard;n.quaternion.copy(a).multiply(i).multiply(N(-A*.5,0,.095)),n.scale.set(.877,.825,.868);const c=e.socket("handL",y().copy(en));n.position.copy(s.body.worldToLocal(c)).add(y(0,.112,0).applyQuaternion(n.quaternion)),a.copy(n.quaternion).invert().multiply(a);const l=y(.061*k(t*2.13),-1,.047*T(t*1.574)).normalize().applyQuaternion(a);s.tassel.quaternion.setFromUnitVectors(y(0,-1,0),l);const h=e.mat.uniforms;h.uGrasp.value.y=.985,h.uFace.value.z-=.067,h.uFace.value.x-=.109,s.upperR.rotation.z-=.068,s.foreR.rotation.x+=.084,s.handR.rotation.x-=.071,e.fitSleeves()}pose(e,t,s,i,o){const a=t==="realm",n=t==="gear",c=n&&this.close&&this.slot===6;c?e.carry.progress>.728&&(this.showing=E(this.showing+o*2.314)):this.showing=E(this.showing-o*3.89);const l=M(0,1,this.showing),h=.021*k(i*1.26)+.015*T(i*.67);e.tilt=a?0:V(-.034+h,-.203+.027*k(i*1.441),l),e.look=l*.163+(a?0:.036)*k(i*.61),t==="arts"&&(e.tilt-=.103,e.look+=.236);for(let f=0;f<6;f++)this.gear[f]=n&&f===this.slot?zt[this.item]?.name??s.gear[f]:s.gear[f];const d=n&&this.slot===6?this.item===14?"river":"old":s.weapon;if(e.equipment(this.gear,d),e.steel=d==="river"?.21:0,e.armed=c||this.showing>0,e.action(a?"rest":"idle",1),!a&&!e.armed&&!e.sword&&e.movement.repose.exhibit(o,Ue(A-e.yaw)),e.pose(o,!0),t==="arts"&&this.atSide(e,i),l>0&&e.sword){const{at:f,dir:p,face:u}=this.grip;f.set(.105+.024*k(i*.94),.079+.016*k(i*1.52),-.387+.017*T(i*1.12)),p.set(-.611+.052*k(i*1.197),.811+.053*T(i*1.153),-.118-.036*k(i*.623)),u.set(.375*k(i*1.89),.273*k(i*1.93),-1),e.carry.overhead(e,.48,l,this.grip),e.carry.tassel(e,o);const m=e.mat.uniforms;m.uGrasp.value.y=V(m.uGrasp.value.y,1,l),m.uFocus.value.x=V(m.uFocus.value.x,.003-.006*k(i*1.143),l),m.uFocus.value.y=V(m.uFocus.value.y,-.004+.004*k(i*.94),l)}e.finishPose(o)}frame(e,t,s){let i=2.074,o=.092;const a=this.target.set(0,.958,0);if(t==="realm")a.y=.462,i=1.478,o=.157;else if(t==="arts")a.y=1.183,i=1.371,o=.069;else if(this.showing>0||this.close&&this.slot===6){const c=M(.061,.979,this.showing);e.model.localToWorld(a.set(-.174*c,.958+.496*c,-.237*c)),i=V(2.074,1.809,c),o=.077}else if(this.close)switch(this.slot){case 0:e.socket("head",a.set(0,.078,.009)),i=.587,o=.063;break;case 1:e.socket("body",a.set(0,.191,0)),i=.866;break;case 2:e.socket("foreL",a.set(0,-.18,0)),i=.474,o=.058;break;case 3:a.set(0,.316,.013),i=.812,o=.146;break;case 4:a.set(0,.16,.068),i=.617,o=.253;break;case 5:this.item===11?e.socket("tassel",a.set(.031,-.11,.021)):e.socket("charm",a.set(0,this.item===12?-.058:0,0)),i=this.item===11?.431:.307,o=.037;break}const n=1-Math.exp(-9.27*s);this.centre.lerp(a,n),this.span=le(this.span,i,9.27,s),this.pitch=le(this.pitch,o,8.2,s)}}const W7=`
varying vec3 world;
void main(){
   world=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,H7=`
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
}`;function Mh(r,e,t,s){const i=[y(),y()],o=[y(),y()],a={center:{value:y()},studioMap:{value:e},lightToNDC:{value:t},keyDir:{value:s},tStone:{value:r.maps.crag},tGrain:{value:r.maps["crag.nor"]},toe:{value:i},heel:{value:o}},n=new ft(new ys(2.26,2.2),new Te({uniforms:a,vertexShader:W7,fragmentShader:H7,transparent:!0,depthWrite:!1}));return n.name="石坪 · 鞋底接触",n.rotation.x=-Math.PI/2,n.position.y=.004,{mesh:n,fit:l=>{n.position.set(l.pos.x,.004,l.pos.z),a.center.value.copy(l.pos);for(let h=0;h<2;h++){const d=h===0?"footL":"footR";l.socket(d,i[h].set(0,-.094,-.146)),l.socket(d,o[h].set(0,-.099,.026))}}}}const jh=`
 varying vec3 p,n;
 varying vec2 st;
 void main(){
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=mat3(modelMatrix)*normal;
    st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,O7=`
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
 }`,N7=`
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
 }`;function Q7(r,e,t){const s=oe(2029),i={value:0},o=new Te({uniforms:{...t,tStone:{value:r.maps.crag},tBump:{value:r.maps["crag.nor"]}},vertexShader:jh,fragmentShader:O7,side:nt}),a=(n,c,l)=>{for(let h=0;h<c;h++){const d=c===1?0:.004+s()*.004,f=U/c,p=n.map(([b,x])=>new Lt(b,x)),u=new ep(p,c===1?120:16,h*f+l+d,f-2*d),m=u.getAttribute("position"),g=c>1?(s()-.5)*.005:0;for(let b=0;b<m.count;b++){const x=b<p.length||b+p.length>=m.count;m.setY(b,m.getY(b)+g-(x&&c>1?.007:0)+(s()-.5)*.0018)}u.computeVertexNormals();const v=new ft(u,o);v.name="静台 · 石座",e.add(v)}};a([[0,-.094],[.61,-.09],[.634,-.083],[.638,-.061],[.612,-.042],[.481,-.024],[.477,.004],[.469,.012],[0,.012]],1,0),a([[.48,-.069],[.632,-.069],[.649,-.06],[.655,-.012],[.65,-.006],[.642,-.002],[.486,.007],[.481,.004],[.479,-.033]],14,.091);for(const[n,c,l,h,d]of[[0,2.2,.83,.266,-.26],[1,1.78,.529,.115,.38],[2,2.17,2.17,-.054,0]]){const f=new ft(new ys(c,l),new Te({uniforms:{seconds:i,kind:{value:n}},vertexShader:jh,fragmentShader:N7,transparent:!0,depthWrite:!1,side:Jf}));f.position.set(0,h,d),n===2&&(f.rotation.x=-A*.5),f.renderOrder=2+n,f.name="静台 · 流岚",e.add(f)}return i}function qh(r){const e=new Te({vertexShader:r.vertexShader,uniforms:r.uniforms,side:nt,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});return e.allowOverride=!1,e}const wa=y(-.67,.85,1.07).normalize();class $7{canvas=document.createElement("canvas");gl;camera=new mn(31,1,.12,16);light=new e1(-1.2,1.2,1.2,-1.2,.05,7);scene=new Da;pedestal=new L0;actor;clock=0;angle=0;target=0;scale=1;active="";fitting=new G7;secondFloor;floor;zoom=1;shadow;depth;partnerDepth;lightToNDC=new Tt;mist;home=0;elevation=0;lift=0;practice;renderer;constructor(e){this.renderer=e,this.gl=new h3({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0}),this.canvas.setAttribute("aria-label","林洛 · 拖动旋转，滚轮缩放，双击复位"),this.gl.setClearColor(0,0),this.actor=new gn(e,this.scene,"hero","林洛");const t=this.actor.mat;t.defines={STAGE:1};const s=new Na(2048,2048,Qa);s.compareFunction=d3,s.magFilter=s.minFilter=yo,this.shadow=new es(2048,2048,{depthTexture:s,depthBuffer:!0,generateMipmaps:!1}),Object.assign(t.uniforms,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:wa}}),this.depth=qh(t),this.scene.add(this.pedestal),this.mist=Q7(e,this.pedestal,{studioMap:{value:s},lightToNDC:{value:this.lightToNDC},keyDir:{value:wa}}),this.floor=Mh(e,s,this.lightToNDC,wa),this.scene.add(this.floor.mesh);const i=this.canvas,o=new Map,a=()=>{const[n,c]=o.values();return c?Math.max(8,Math.hypot(n.x-c.x,n.y-c.y)):0};i.onpointerdown=n=>{o.size>=2||(o.set(n.pointerId,{x:n.clientX,y:n.clientY}),i.setPointerCapture(n.pointerId),n.preventDefault())},i.onpointermove=n=>{const c=o.get(n.pointerId);if(!c)return;const l=a(),h=n.clientX-c.x,d=n.clientY-c.y;if(c.x=n.clientX,c.y=n.clientY,l)this.scale=E(this.scale*a()/l,.81,1.49);else{const f=5.57/Math.max(240,i.clientWidth);this.target+=h*f,this.elevation=E(this.elevation+.247*f*d,-.282,.451)}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=n=>{o.delete(n.pointerId)},i.ondblclick=()=>{this.target+=Ue(this.home-this.target),this.scale=1,this.elevation=0},i.addEventListener("wheel",n=>{this.scale=E(this.scale-n.deltaY*74e-5,.81,1.49),n.preventDefault()},{passive:!1})}orbit(e,t,s){this.canvas.isConnected&&(this.target+=t*e*3.41,this.scale=E(this.scale-e*s*.81,.81,1.49))}dismiss(){this.practice?.active&&(this.practice.stop(),this.active="")}mount(e,t,s=6,i=13,o=!1,a=-1,n){if(a<0&&this.dismiss(),a>=0&&n){let p=this.practice;p||(p=this.practice=new R7(this.renderer,this.actor),this.scene.add(p.stage));const u=a!==p.current;p.select(a,n),u&&(this.fitting.select(6,13,!1),this.lift=this.elevation=0,this.scale=this.zoom=1,this.angle=this.target=this.home=p.lesson.angle),this.active=t,p.mount(e.closest(".folio")),e.append(this.canvas);return}const c=this.fitting,l=this.active!==t,h=c.close,d=c.slot!==s||c.close!==o||s===5&&c.item!==i,f=c.select(s,i,t==="gear"&&o);e.classList.toggle("is-close",t==="gear"&&o),this.home=f,l?(this.lift=this.elevation=0,this.actor.movement.reset(),this.actor.action(t==="realm"?"rest":"idle",1),this.actor.armed=!1,this.actor.guard=0,this.actor.pose(0),this.active=t,this.angle=this.target=f,this.scale=this.zoom=1,c.reset(t)):t==="gear"&&d&&((o||h)&&(this.target+=Ue(f-this.target)),this.scale=1,this.elevation=0),e.append(this.canvas)}draw(e,t){const{canvas:s,gl:i,actor:o,camera:a,light:n,scene:c}=this;if(!s.isConnected)return;const l=s.getBoundingClientRect(),h=Math.max(1,Math.min(1.65,1380/Math.max(1,l.height))),d=Math.round(l.width*h),f=Math.round(l.height*h);if(!d||!f)return;(s.width!==d||s.height!==f)&&i.setSize(d,f,!1);const p=this.active;if(!p)return;const u=p==="realm",m=p==="gear",g=this.practice?.active?this.practice:void 0;this.clock+=e,this.mist.value=this.clock,this.angle=le(this.angle,this.target,13,e);const v=this.fitting;if(g){g.draw(e);const D=g.lesson,R=g.current>=7,B=g.current,O=g.time,Q=B===0?M(.59,1.14,O)*(1-M(1.36,1.989,O)):B===1?M(.116,.536,O)*(1-M(1.57,2.23,O)):0;v.centre.copy(o.pos),v.centre.y=R?.927:[.947,.956,.913,.921,.863,.914,.855][B]+.447*Q,v.centre.z+=R?.081:[.108,.294,.401,.108,.335,.036,-.138][B],v.span=D.span+(B===3?.261:B===4?.127:0)+(B===0?.556:.521)*Q,v.pitch=R?.081:.094,g.partner?(v.centre.lerp(g.partner.pos,.5),v.centre.y=.981):B===10?(v.centre.y=1.531,v.span=3.61):B===12?(v.centre.y=1.039,v.centre.z+=.035):B===13&&(v.centre.z-=.128)}else o.yaw=A+(u?0:m?-.153:.39)+.013*k(this.clock*.77)-this.angle,v.pose(o,p,t,this.clock,e),v.frame(o,p,e);this.zoom=le(this.zoom,this.scale,13,e);const{centre:b,span:x}=v;this.lift=le(this.lift,this.elevation,11,e);const w=Math.max(g||v.close&&(v.slot===3||v.slot===4)?.047:-.27,this.lift+v.pitch);a.aspect=d/f,a.zoom=this.zoom;const z=x*.5/Math.tan(a.fov*A/360),S=g?this.angle:0,j=z*T(w);a.position.set(b.x-j*k(S),b.y+z*k(w),b.z+j*T(S)),a.lookAt(b),a.updateProjectionMatrix();const q=u?.462:.941,F=g?.partner,P=F?b:o.pos,L=F?2.236:1.2;n.right!==L&&(n.left=n.bottom=-L,n.right=n.top=L,n.updateProjectionMatrix()),n.position.copy(wa).multiplyScalar(3.54),n.position.x+=P.x,n.position.z+=P.z,n.position.y+=q,n.lookAt(P.x,q,P.z),n.updateMatrixWorld(),this.lightToNDC.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i.setRenderTarget(this.shadow),g&&(g.stage.visible=!1),this.secondFloor&&(this.secondFloor.mesh.visible=!1),this.pedestal.visible=this.floor.mesh.visible=!1,c.overrideMaterial=this.depth,F&&(F.model.material=this.partnerDepth??=qh(F.mat)),i.render(c,n),F&&(F.model.material=F.mat),this.pedestal.visible=u,this.floor.mesh.visible=m||!!g,g&&(g.stage.visible=!0),(m||g)&&this.floor.fit(o),F&&!this.secondFloor&&(this.secondFloor=Mh(this.renderer,this.shadow.depthTexture,this.lightToNDC,wa),this.scene.add(this.secondFloor.mesh)),this.secondFloor&&(this.secondFloor.mesh.visible=!!F,F&&this.secondFloor.fit(F)),c.overrideMaterial=null,i.setRenderTarget(null),i.render(c,a)}}const hs=(r,e,t,s="")=>'<div class="stat-line">'+pf(r)+e+"<span>"+t+s+"</span></div>",I7=(r,e,t="",s="")=>qe(r,e,"coin "+t,!0,s);function xf(r,e=!1){const t=a4(r),s=["root","force","step","spirit","eye"],i=D3.map((n,c)=>hs(s[c],P3[n],t[c])).join(""),o=hs("heart","气血",It(r))+hs("leaf","体力",Hs(r))+hs("spirit","法力",P0(r))+hs("shield","架势",ln(r)),a=hs("sword","攻击",Ql(r))+hs("shield","防御",U3(r))+hs("burst","暴击率",Ui(E3(r)*100,1),"%")+hs("art","暴击伤害",Ui(B3(r)*100,1),"%")+hs("guard","削架",Ui(Gc(r)*100,1),"%");return'<aside class="character-sheet">'+y0(e?"战斗属性":"基础属性")+(e?a:i)+y0("四条资源")+o+"</aside>"}function Y7(r,e,t,s){const i=r.level<4?0:r.level<8?1:2,o=["初期","中期","后期"],a=["炼气","筑基","金丹","元婴","化神"],n=r.level<10?E(r.xp/hn(r)):1;let c="";for(let u=0;u<10;u++){const m=(161+u*24.22222222222222)*Math.PI/180,g="left:"+(217+Math.cos(m)*181)+"px;top:"+(217+Math.sin(m)*181)+"px";c+='<i class="bead'+(u<r.level?" lit":"")+(u===r.level-1?" current":"")+'" style="'+g+'" title="炼气 '+(u+1)+' 层"></i>'}const h='<svg class="active-channel" viewBox="0 0 434 434"><circle pathLength="360" cx="217" cy="217" r="181" transform="rotate(161 217 217)" stroke-dasharray="'+218*Math.min(1,(r.level-1+n)/9)+' 360"/></svg>',d=a.map((u,m)=>I7("tier-"+m,u,(m?"sealed":"enlightened")+(s===m?" pointed":""),u+(m?" · 后续境界":" · 当前境界"))).join(""),f=s>0?"<b>"+a[s]+" · 未开启</b>须先修至"+a[s-1]+"圆满。<br>石井村篇最高可达炼气十层。":r.level<10?"<b>突破收益</b>升层 · 四项资源上限提升<br>武力提升　·　技能点 +2<br>灵泉之眼在瀑布潭北岸。":"<b>炼气圆满</b>吐纳自如，气行周天。<br>此地的灵气已尽数归入经脉。",p=dn("<b>灵根共鸣</b>"+Bc.map((u,m)=>qe("element-"+m,"<b>"+u+"</b>"+G3[m],"element"+D0(r.element===m))).join("")+qe("roots","收起","gilt-btn"),"element-popup");return'<div class="realm-scene"><div class="halo"><div class="wheel"></div>'+h+c+mf(212,216,122)+'</div><div class="whorl"></div><div class="sage stage"></div><div class="whorl front"></div><div class="tierline">'+d+'</div></div><section class="realm-copy"><div class="tier-name">炼气<i>'+o[i]+'</i></div><div class="tier-exact">'+o[i]+" · "+r.level+' 层</div><div class="phases">'+o.map((u,m)=>'<span class="'+(m===i?"now":m<i?"before":"")+'"><i></i>'+u+"</span>").join("")+'</div><div class="exp-head">修为<span>'+r.xp+" / "+(r.level>=10?"圆满":hn(r))+'</span></div><div class="exp-track"><i style="width:'+100*n+'%"></i></div><div class="exp-hint">于灵泉之眼打坐升层</div>'+y0("灵根")+'<div class="root-pair">'+qe("roots",'<span class="hex-bead">'+(r.element===0?h1(7):ts(["surge","spring","leaf","flame","stone"][r.element]))+"</span>主灵根 · "+Bc[r.element]+"<small>灵根共鸣</small>","root-icon")+qe("closedRoot",'<span class="hex-bead">'+ts("lock")+"</span>次灵根 · 未开启","root-icon held")+"</div>"+dn(f,"benefits")+"</section>"+uf(r)+xf(r,e)+(t?p:"")}function _7(r,e,t,s){const i=vr.concat("武器").map((g,v)=>{const b=v===6,x=Tl(r,Math.min(5,v)),w=b?r.weapon==="old"?13:14:x.icon,z=b?cn(r.weapon):x.name;return qe("slot-"+v,ms(w,"gear")+"<span><small>"+g+"</small>"+z+"</span>","gear-slot"+D0(e===v))}).join(""),o=e===6,a=C3(e),n=L3(r,e);a.includes(t)||(t=n);const c=g=>g<13?zt[g].name:cn(g===13?"old":"river"),l=g=>g===13||g===14&&Se(r,"riverSword")||g<13&&a1(r,zt[g]),h=zt[t],d=t===n?"已装备":l(t)?"换上":"尚未取得",f=o?"淬炼 +"+(t===13?r.oldRank:r.waterRank):vr[e],p=o?t===13?"铁匠反复折打的旧剑。磨平的剑柄里藏着十年炉火。":"暗河中取出的水属古剑。流泉诀伤害提高 42%。":h.desc,u=g=>o?"攻击 "+Ql({...r,weapon:g===13?"old":"river"}):Xa(zt[g].stat,zt[g].n),m=a.map(g=>qe("garment-"+g,ms(o?g:zt[g].icon,"gear")+(l(g)?"":"<em>"+ts("lock")+"</em>")+(n===g?"<small>◆</small>":""),"item-cell"+D0(g===t),!0,c(g))).join("");return'<div class="actor-drawing gear-hero stage"></div><div class="loadout-list">'+y0("衣装与佩剑")+i+'</div><section class="gear-alts">'+y0(vr[e]||"佩剑")+'<div class="gear-cells">'+m+"</div>"+dn((t===n?"":'<span class="try">'+(o||e===5?"试佩":"试穿")+"</span>")+"<small>"+f+"</small><b>"+c(t)+'</b><div class="gilt">'+u(t)+"</div>"+(n!==t?'<div class="faint">当前　'+u(n)+"</div>":"")+'<div class="item-desc">'+p+"</div>"+(l(t)?"":'<div class="known">出处　'+(o?"井底暗河":h.source)+"</div>")+qe("wear",d,"gilt-btn",l(t)&&t!==n),"gear-desc")+'</section><div class="hero-name"><b>林洛</b>炼气 · '+r.level+" 层</div>"+xf(r,!s)+'<div class="weapon-foot">'+y0("剑技 · "+ll(r.art))+qe("stance","切换为"+(r.art==="blade"?"回风":"裂石"),"gilt-btn")+"</div>"}const X7={sword:12,guard:15,heavy:5,roll:3,attack:0,burst:13,spell:7,guide:4,flame:11,art:1,pack:10},wf=[3,1,7,14,4,15,12],K7=[0,1,2,3,4,5,6,7,8,9,10,13];function Z7(r,e,t,s){const i=s?250:530,o=414;let a="",n="";const c=f=>{const p=bo[f];return[s?(.5+Math.sign(p.x-50)*.39)*i:p.x*i/100,p.y*o/100]},l=Qi(r,e),h=f=>l&&Ka(r,e,f),d=f=>l&&Al(r,e,f);for(const[f,p]of bo.entries()){if(s&&!K7.includes(f))continue;const u=Lr(e,f),[m,g]=c(f);for(const q of f===13&&s?[10]:p.parent){const[F,P]=c(q),L=h(f)?"live":d(f)?"possible":"",D="M"+F+" "+P+"L"+m+" "+g;a+='<path class="'+L+'" d="'+D+'"/>',L&&(a+='<path class="live shimmer" style="animation-delay:-'+f*.891+'s" d="'+D+'"/>')}const v=f===10,b=h(f),x=d(f),w=f===t,z=v?wf[e]:X7[u.icon]??2,S=u.short?u.name+"<br>"+Xa(u.bonus,u.n):s&&f===13?"终极绝技":u.name,j=(u.short?"tiny ":"")+(v?"core ":"")+(b?"lit":x?"possible":"dim")+(w?" lit-focus":"");n+='<div class="vertex" style="left:'+m+"px;top:"+g+'px">'+qe("talent-"+f,h1(z)+(x?"":"<em>"+ts("lock")+"</em>")+"<small>"+S+"</small>",j,!0,u.name+" · "+Xa(u.bonus,u.n))+"</div>"}return'<div class="constellation'+(s?" thin":"")+'"><svg class="channels" viewBox="0 0 '+i+" "+o+'">'+a+"</svg>"+mf(i*.5,o*.4,93)+n+"</div>"}function J7(r,e,t,s){const i=G0.map(([v,b],x)=>(x===0?"<div>武学 · 流派</div>":x===3?"<div>法术 · 修派</div>":"")+qe("branch-"+x,v+" · "+b+(r.school===x?"<small>主攻</small>":Qi(r,x)?"":ts("lock")),"branch"+D0(e===x))).join(""),o=Qi(r,e),a=Lr(e,t),n=Ka(r,e,t),c=o&&Al(r,e,t),l=r.skills.filter(v=>v.startsWith(e+"-")).length,h=o?n?r.school===e?"已习得":"设为主攻":c?"参悟 · 1":"未解锁":"未开启",d=t===0?G0[e][2]:Xa(a.bonus,a.n),f=n?"已习得":c?"消耗技能点 1":"需先习得 "+a.parent.filter(v=>!Ka(r,e,v)).map(v=>Lr(e,v).name.split(" · ").at(-1)).join("、"),p=o?f:Uc[e],u=(o&&t>0?"习得后常驻生效。":"")+G0[e][3],g=[ll(r.art),"流泉诀","千川",ql[r.school]].map((v,b)=>qe("move-"+b,"<span>"+(b===3?h1(wf[r.school]):yf(b?b+3:r.art==="blade"?2:3))+"</span><small>"+v+"</small>","arsenal-skill")).join("");return(s?'<div class="actor-drawing art-hero stage"></div>':"")+'<div class="schools">'+y0("流派与修派")+i+"</div>"+dn("<b>"+G0[e][0]+" · "+G0[e][1]+"</b>已激活节点　"+(l+Number(o))+" / "+bo.length+"<br>"+G0[e][2]+"<br>本章可随时重置分支，返还技能点。","school-info")+'<div class="tree-title">'+y0("功法天赋树")+qe("study","演武","gilt-btn study-link")+"</div>"+Z7(r,e,t,s)+uf(r)+dn("<b>"+a.name+'</b><div class="gilt">'+d+'</div><div class="node-lock">'+p+'</div><div class="node-effect"><span>【功法效果】</span>'+u+"<span>【主攻加成】</span>"+G0[e][2]+'</div><div class="choice-pair">'+qe("learn",h,"gilt-btn",!!(c&&(!n||r.school!==e)))+qe("school",r.school===e?"已主攻":"设为主攻","gilt-btn",o&&r.school!==e)+'</div><div class="arsenal-title">已装备武学　·　'+ll(r.art)+'</div><div class="arsenal">'+g+"</div>","node-info")}const e8=(r,e)=>[(r.art==="blade"?"裂石 · 向前疾刺":"回风 · 横扫周身")+"，耗法 10，调息 "+Ui(4.6*Cr(r),1)+" 秒。按 C 切换。","流泉诀 · 隔空御剑，耗法 "+W3(r)+"，调息 "+Ui(5.9*Cr(r),1)+" 秒。","千川 · 剑意满时按 X，剑气横扫周围两次。",ql[r.school]+" · "+G0[r.school][2]][e],ut=(r,e,t,s,i,o,a,n)=>({name:r,icon:e,quantity:t,kind:s,rarity:i,desc:o,verse:a,quick:n}),jr=["道具","材料","装备","卷册","信物"],kf=["默认","数量","品阶"],t8=["凡品","良品","珍品","逸品","仙品"];function zi(r,e,t){const s=[ut("养父的玉扣",0,1,0,4,`镂着双鱼的玉扣。内侧刻着一个小小的洛字。
可在装备中更换饰品。`,"白玉无言，岁岁相随。"),ut(fo[0],1,r.doses,0,2,"服用后回复 "+Math.round(59*Hc(r))+`% 气血和 24 点法力。
于归元阵打坐补满，使用时可被打断。`,"固本培元，凝神守中。莫贪急功而损灵脉。",0),ut(fo[1],2,r.tea,0,3,`服用后回复 58 点法力。
山中的木箱里常备有一瓶，亦可消耗一枚灵晶调制。`,"清露落入青瓷盏，白云浮在碧水间。",1),ut(fo[2],3,r.balm,0,1,"服用后回复 "+Math.round(32*Hc(r))+`% 气血，积蓄 40 点剑意。
净化浊痕时获得。两枚精魄可炼一份。`,"心如寒潭，照见山月。",2),ut(fo[3],4,r.elixir,0,2,`服用后补满气血，回复 120 点法力。
消耗两株青心草和两枚精魄炼制。`,"南山多灵草，犹有一味可还元。",3),ut("行路札记",5,r.seen.length,0,1,"石井村十三景，已记下 "+r.seen.length+` 处。
在典籍的山川志中翻阅沿途的见闻。`,"江山万里，皆在足下。"),ut("玉匣",6,1,0,1,`姜婆婆赠予的药匣，可收纳青心草和丹药。
在行囊中选中药品，按炼制即可查看所需材料。`,"百草入口，冷暖自知。"),ut("青心草",7,r.herbs,1,1,"山风拂过叶脉，泛起浅绿光芒。姜婆婆正缺三株入药。","草木有心，春风知意。"),ut("赤铜矿",8,r.ore,1,1,"从赤红色的矿脉里采得。配以铜钱，可在林家铁匠铺的砧台上淬炼佩剑。","锤落星火开。"),ut("铜钱",9,r.copper,1,0,"人界各地通用的钱币，石井村的铁匠会收作炉炭钱。","金石有价，知己难寻。"),ut("灵晶",10,r.crystals,1,3,"净化浊痕、探索宝箱时获得的结晶。可以调制青瓷灵茗。","一线泉光，千年不散。"),ut("精魄",11,r.essence,1,2,"浊气散去后留下的纯净精魄。可用来配制白玉养神散和回元丹。","守心如一。")],i=a=>({...ut(cn(a===13?"old":"river"),a,1,2,a===13?1:4,a===13?"旧剑重锻，锋芒犹在。":"水属古剑，流泉诀伤害提高 42%。","听剑长鸣。"),gear:!0,wear:a});s.push(i(13)),Se(r,"riverSword")&&s.push(i(14));for(const a of zt.filter(n=>a1(r,n)))s.push({...ut(a.name,a.icon,1,2,a.token?3:1,Xa(a.stat,a.n)+`
`+a.desc,a.source),gear:!0,wear:zt.indexOf(a)});s.push({...ut("林家剑谱",15,1,3,2,`一套家传的剑术，行气之法藏在锤法里。
打开功法可以参悟新的枝节。`,"举重若轻，落叶不惊。"),gear:!0}),Se(r,"page")&&s.push(ut("守枢残卷",5,1,3,3,"铁匠交给林洛的残卷。卷首记载着三处浊痕。","守一方水脉，候一人归来。")),Se(r,"record")&&s.push(ut("守井人手记",12,1,3,2,"沿暗河的水声走，剑光会指向守剑人的石台。","滴水十年，石上成字。")),s.push(ut("旧衣角",13,1,4,1,"林洛幼时包裹襁褓的一角，针脚细得难以看清。","来时雪深，归日花开。")),Se(r,"letter")&&!Se(r,"letterDone")&&s.push(ut(Se(r,"answer")?"顾山的回信":"阿芷的家书",12,1,4,2,"纸上有细小的桂花碎屑。","一纸家书抵万金。")),Se(r,"letterDone")&&s.push(ut("桂花剑穗",14,1,4,3,"阿芷的谢礼。可以在装备中佩戴。","山风吹不散桂花香。")),(Se(r,"ember")||r.chapter>=5)&&s.push(ut("旧铁片",15,1,4,3,"养父最后的炉火。","一锤一声，声声是归途。"));const o=s.filter(a=>a.kind===e);return t&&o.sort((a,n)=>t===1?n.quantity-a.quantity:n.rarity-a.rarity),o}function Kr(r,e){return e.quick!==void 0?r.quick===e.quick:e.wear===void 0?e.name==="养父的玉扣"&&r.gear[5]===e.name:e.wear>=13?e.wear===(r.weapon==="old"?13:14):r.gear.includes(e.name)}const zf=r=>r.quick!==void 0?"使用":r.wear!==void 0||r.icon===0?"装备":r.kind===3?"参悟":r.kind===4||r.icon===5?"翻阅":"检视";function s8(r,e,t,s,i){const o=jr.map((u,m)=>qe("group-"+m,ts(["pack","stone","coat","scroll","gem"][m]),"item-type"+D0(m===e),!0,u)).join(""),a=zi(r,e,s),n=kt(t,a.length),c=a[n],l=Array.from({length:16},(u,m)=>{const g=a[m];if(!g)return'<div class="item-cell"></div>';const v=ms(g.icon,g.gear?"gear":"relics"),b=g.quantity>0?g.quantity:"—";return qe("item-"+m,v+"<span>"+b+"</span>"+(Kr(r,g)?"<small>"+(g.quick==null?"◆":"✚")+"</small>":""),"item-cell rare"+g.rarity+D0(m===n),!0,g.name)}).join(""),h=Pl.map((u,m)=>qe("quick-"+m,ms(m+1)+"<small>"+r[u]+"</small>","swift"+(r.quick===m?" active":""),!0,fo[m])).join(""),d=Kr(r,c),f='<div class="item-quality rare'+c.rarity+'">'+t8[c.rarity]+"</div>"+y0(c.name)+'<div class="item-count">持有　'+c.quantity+(c.quick===0?" / "+Ua(r):"")+"<br>"+jr[e]+"　·　"+(c.quick==null?c.kind===2?"衣装":c.kind===1?"素材":"随身物":"回复")+'</div><div class="bag-lore">'+c.desc.replace(/\n/g,"<br><br>")+"</div>"+(d?'<div class="equipped">✚　已装备</div>':"")+'<div class="pack-action">'+qe("use",zf(c),"gilt-btn")+(c.quick!==void 0?qe(d&&c.quick?"craft":"prepare",d?c.quick?"炼制":"已携带":"设为快捷","gilt-btn",!d||!!c.quick):"")+"</div>",p=qe("inspect",ms(c.icon,c.gear?"gear":"relics"),"exhibit",!0,"检视 · "+c.name);return'<div class="stash"><div class="item-types">'+qe("priorGroup","‹","turn")+o+qe("nextGroup","›","turn")+'</div><div class="group-name">'+jr[e]+'</div><div class="item-grid">'+l+"</div>"+qe("sort",ts("sort")+"排序　"+kf[s],"sort-items")+'<div class="belt">'+qe("group-0",ms(r.quick+1),"quick-now",!0,"快捷道具")+h+'</div></div><div class="bag-copy">'+f+'</div><div class="exhibit-shadow"></div>'+p+'<div class="item-couplet">「 '+c.verse+" 」</div>"+(i?'<div class="close-inspect">'+p+"<b>"+c.name+"</b>"+qe("inspect","收起","gilt-btn")+"</div>":"")}const pl=["游记","头目","异众","人物","山川志","纪行"],o8=["main","spring","herbs","letter","vista"],Bt=(r,e,t,s,i,o="",a=!1)=>({name:r,picture:e,tag:t,verse:s,body:i,foot:o,hidden:a}),i8=["柴门日暮，炉火初明。","井深千尺，自有回声。","叶底春深，山前药香。","青鸟过山，家书有信。","一溪分两岸，百步又逢山。"];function qr(r,e){switch(e){case 0:return o8.map((t,s)=>{const i=Rs(r,t),o=i.done?"已了结":t==="main"?"主线 · "+i.label:t==="vista"?"游历 · "+r.seen.length+" / 13":"支线 · 石井村";return{...Bt(cf[t],[10,11,12,13,14][s],i.goal,i8[s],i.text,o),quest:t}});case 1:return[Bt("沉渊守剑人",2,"一剑镇泉，百年不移",`石冷苔生剑有光，
半轮水月照寒江。
谁言此地无人守，
犹听泉声绕旧堂。`,`井下石台上站着一人。衣袍早已朽烂，剑柄却被手掌磨得透亮。
他每隔片刻便侧耳听水，像在等一个不会回来的人。`,"沉渊的重斩落得迟，见红光后稍候再卸势。"),Bt("黑衣人",3,"山门夜雨",`若问来时路，
山头一片云。`,`衣上没有纹饰，剑上也没有落款。唯有他抬腕时露出的那一段旧伤，似被灼热的铁片烫过。
山门前有两行脚印，来时是一行，去时却成了半行。`,"剑势一变，须提防紧随而来的第二击。",r.chapter<3)];case 2:return[Bt("山匪",0,"巡山探道，伺机而动",`刀光侵草露，
乱石压松根。
半夜穿林去，
柴门不敢闻。`,`山道上多有这样的汉子。腰间悬着三四只布袋，黄铜钱串得叮当响。
他们熟悉峭壁间每一条容人侧身的缝隙，专拣背篓沉重的过路人下手。`,"连斩中途有一个收刀的空隙，贴身可以破势。"),Bt("失心樵夫",1,"浊气入心，难识故人",`山中砍柴客，
日落忘还家。`,`过去进山砍柴，总记得捎一束花回来。如今花落满肩，握斧的手却始终不曾松开。
莫伤及性命。浊痕还在时，他们只当眼前的人都是妖物。`,"净化附近的浊痕，可使村民恢复神智。"),Bt("失心渔夫",1,"心迷水雾，困于潭边",`昨日垂钩客，
今朝逐浪人。`,"他在岸边来回走动，嘴里念着谁家的小名。潭底的浊气仍在涌动，听久了，隐约有孩子在应他。","避开深水，在岸边引他出招。"),Bt("失心猎户",1,"林影摇曳，飞鸟未归",`新弓闲挂处，
旧箭落苔深。`,"猎户丢了弓，只凭竹叶的动静辨认来人。脚步若是近了，他便猛然回头，仿佛始终有人紧随其后。","听竹亭的归元阵就在不远处。"),Bt("浊影剑客",3,"负剑而行，影随人动",`一剑随身老，
千山不见人。`,"无人知晓他为何来此。有人曾见他对着月影演剑，影子早已收手，他却还在出招。","击破架势，近身轻击可处决。")];case 3:return[Bt("林铁匠",4,"林家铁匠铺",`十年炉火暖，
一柄旧剑寒。`,"林洛的养父。村里谁家断了锄、缺了钉，都来找他。顾客挑工钱的时候，他只管低头打铁，听得林洛喊一声爹，倒会立刻放下铁锤。","带上赤铜矿和铜钱，在砧台上淬炼佩剑。"),Bt("姜婆婆",5,"村心广场",`溪边三叶草，
煎作一堂春。`,"她说记不清自己年岁，却能在几十只一模一样的药罐中找出最苦的那一个。林洛从小喝到大，听见揭盖声就想往外跑。","婆婆要三株青心草。"),Bt("阿芷",6,"石井村集市",`山前桂子落，
风里故人书。`,"她在村口卖花。顾山离家时，院里的桂树还没开，捎去的第一封家书里却夹满了桂花。后来才知道，她攒了整整一年。","哥哥顾山守在群峰西侧。"),Bt("顾山",7,"群峰西麓",`高崖风猎猎，
纸上有余温。`,"风口站得久了，他说话也带些山里的回音。来人报出阿芷的名字，他才笑着低下头，把手在衣襟上擦了又擦。","把回信送给阿芷，可得到桂花剑穗。"),Bt("白衣客",8,"山门",`来去无踪迹，
云深一笛声。`,"林洛第一次望见他时，山风正把灰烬吹向北方。白衣客拢起袖子，像是很久以前就认识这条路，也认识路上的人。","",r.chapter<4)];case 4:return _e.map((t,s)=>({...Bt(t.name,s,"人界 · 石井村",r.seen.includes(t.id)?"山川已入卷。":"未曾踏访。",r.seen.includes(t.id)?t.desc:"在舆图上标记此地，循山水间的灵光前往。",r.seen.includes(t.id)?"第 "+(s+1)+" 景　·　已收录":"尚未收录"),site:{x:t.x,z:t.z,zone:"surface"}}));default:return[Bt("山行录",14,"石井村 · 游历","一壶一剑，一路一山。","探访山川　"+r.seen.length+` / 13
归元阵　`+r.circles.length+` / 6
开启宝箱　`+fh.filter(t=>r.opened.includes(t.id)).length+" / "+fh.length+`
破敌　`+r.victories+`
卸势　`+r.parries+`
完美闪避　`+r.dodges+`
处决　`+r.finishers,"主灵根 · "+Bc[r.element]),Bt("古井旧闻",9,"井下石台","山水有脉，来去无声。",`儿时在井边，林洛问养父，井绳的尽头是什么。老林答，是村里的另一条路。
那时只当他在玩笑。`,"在村心古井旁互动，可以进入暗河。"),Bt("归元阵",15,"灵气萦绕之地","来时有路，归时有灯。",`归元阵旁可以打坐、调息、补充凝元绛露，也可以等候天色变化。打坐后，山野间尚未消散的浊气会重新聚集。
倒下后，修为凝为一缕残魂。循原路返回可取回，若再次倒下便会消散。`,"已点亮的阵之间可以相互传送。")]}}function a8(r,e,t,s){const i=qr(r,e),o=kt(t,i.length),a=i[o],n=a.quest,c=n&&r.target===n,l=i.map((v,b)=>qe("entry-"+b,(v.hidden?"？？？":v.name)+(v.quest===r.target?"<i>◆</i>":v.site&&r.seen.includes(_e[b].id)?"<i>·</i>":""),"record"+D0(b===o))).join(""),h=pl.map((v,b)=>qe("chapter-"+b,(e===b?"▾　":"　")+v,"chapter"+D0(e===b))+(e===b?'<div class="chapter-entries scrollable">'+l+"</div>":"")).join(""),d=a.hidden?"未录":a.name,f=a.hidden?"行至山门再记。":a.tag,p=a.hidden?"":ms(a.picture,e===4?"landprints":"etching"),u=qe("unroll",'<div class="parchment"><strong>'+d+"</strong><span>"+f+"</span><i>石井<br>村志</i>"+p+"</div>","book-roll",!0,s?"合拢长卷":"展开长卷"),m=a.hidden?"此人尚未现身。":a.body,g=n&&Rs(r,n).dest?qe("track",c?"循迹前往":"追踪目标","gilt-btn")+(c?qe("forget","停止追踪","gilt-btn"):""):a.site?qe("pin","标记地点","gilt-btn"):"";return'<section class="codex-nav">'+y0("影神图 · "+pl[e])+'<div class="chapters">'+h+'</div></section><div class="book-copy scrollable">'+y0(d)+'<div class="poem">'+(a.hidden?"":a.verse.replace(/\n/g,"<br>"))+'</div><div class="chronicle">'+m.replace(/\n/g,"<br>")+"</div>"+(a.hidden?"":'<div class="book-foot">'+a.foot+"</div>")+(n?'<div class="entry-tag">'+f+"</div>":"")+'<div class="record-actions">'+g+"</div>"+qe("unroll",ff("Y","展开长卷"),"reveal")+"</div>"+(s?'<section class="opened-scroll">'+u+'<div class="inscription"><b>'+d+"</b>"+m+"</div>"+qe("unroll","合拢长卷","gilt-btn")+"</section>":u)}const rc=["操作设置","画面显示","图形画质","声音音效","界面显示","游戏设定","本地存档"],n8=["pad","monitor","settings","audio","text","compass","folder"],No=(r,e,t,s,i)=>({key:r,name:e,desc:t,values:s,labels:i}),K0=(r,e,t)=>No(r,e,t,[!1,!0],["关闭","开启"]),t0=(r,e,t,s=0,i=1,o=.05,a=100)=>({key:r,name:e,desc:t,band:[s,i,o,a]}),T0=(r,e,t,s)=>({key:r,name:e,desc:s,read:t}),Th=["轻量","均衡","精细","极致"],Fh=r=>r.r.gl.domElement.width+" × "+r.r.gl.domElement.height;function cc(r,e,t){switch(r.prefs,e){case 0:return[T0("manual","操作指南","查看","查看键鼠、触屏和手柄的按键说明。"),t0("sensitivity","镜头灵敏度","调整鼠标、触屏与右摇杆的转向速度。",.25,2.75,.05,1),K0("inverted","纵向反转","反转环视时镜头的上下方向。"),K0("lock","捕获鼠标",`开启时点击画面即可锁住鼠标，移动鼠标环视。关闭后，按住左键拖动画面环视。
按 Esc 可释放鼠标。`),t0("shake","镜头震动","调整剑击、卸势与落地时镜头震动的强度。"),t0("zoom","镜头距离","设定行走时的默认跟随距离。亦可在游历时滚动鼠标滚轮调整。",2,6,.1,1),No("sprint","键盘疾跑","默认轻按 Shift 闪避，长按疾跑。独立长按会立刻疾跑，按下切换则无需一直按住。三种模式均可用 L 或左 Alt 闪避。",["hybrid","hold","toggle"],["轻按闪避","独立长按","按下切换"]),K0("assist","出剑辅助","未锁定时，朝移动方向或镜头前方的近敌修正出剑方向。关闭后可用移动方向控制出剑朝向。"),t0("deadzone","手柄死区","忽略摇杆回中时的轻微漂移。数值越小，轻推时响应越早。",.04,.34,.01)];case 1:return[T0("monitor","显示设备",Math.round(screen.width*devicePixelRatio)+" × "+Math.round(screen.height*devicePixelRatio),"使用当前窗口所在的屏幕，显示尺寸随浏览器窗口自动调整。"),T0("adjust","图像校准","【进入校准】","调整光照强度，使暗处的层次和云端的高光都清晰可辨。"),T0("full","显示模式",document.fullscreenElement?"全屏":"窗口模式",`在窗口与全屏之间切换。

开启全屏可隐藏浏览器边框，并使用整个屏幕显示游戏。`),T0("aspect","画面比例",innerHeight>innerWidth?"纵向适配":"自动","镜头随窗口比例扩展。在超宽屏下，山峦和两岸将在视野两侧展开。"),T0("resolution","渲染分辨率",Fh(r),"当前实际绘制的像素数。可在图形画质中选择渲染比例。"),No("fps","帧率上限","限制每秒渲染帧数。浏览器将与显示器刷新同步，实际帧率取决于设备性能。",[0,30,45,60,90,120],["不限","30","45","60","90","120"]),K0("showFps","显示帧率","在游历画面左上角显示当前帧率、内部渲染尺寸和画质。"),{...t0("view","镜头视野","调整垂直视野角度，视野过大时画面边缘的拉伸会更加明显。",40,74,1,1),header:"镜头与运动效果"},t0("shake","镜头抖动","降低受击时的画面晃动。"),t0("zoom","镜头距离","调整角色和镜头的默认间距。奔跑或进入战斗后，镜头自动拉远。",2,6,.1,1)];case 2:return[No("quality","画面品质","控制阴影、草木与体积光。精细、极致在设备支持时启用多重采样，改善发丝和远景边缘。手动更改会关闭自动调节。",[0,1,2,3],Th),K0("auto","自动调节画质","在持续低帧率时降低品质，恢复流畅后逐步上调。当前画质为"+Th[r.r.quality]+"。"),No("scale","渲染比例","在画质预设的分辨率上进行缩放，超过 100% 时增加采样细节，也会消耗更多显存。",[.6,.75,.9,1,1.15,1.25,1.5],["60%","75%","90%","100%","115%","125%","150%"]),t0("gamma","画面亮度","整体调整场景曝光。以远山的轮廓和竹林的近景作为参照。",.65,1.5,.025),t0("bloom","泛光强度","调整阳光、灯火和剑光在周围散射的亮度。轻量模式下关闭。",0,2,.05),t0("vignette","边缘暗角","降低边缘亮度，使视线聚焦在角色和道路。"),t0("foliage","近景草叶密度","调整角色脚下小草的绘制数量。轻量模式下关闭。",.25,1,.05),T0("resolution","渲染分辨率",Fh(r),"当前实际绘制的像素数，按屏幕尺寸、画质预设和渲染比例确定。")];case 3:return[t0("volume","主音量","调整游历、菜单与战斗的总音量。"),t0("music","背景音乐","山风里的笛声、弦音与战斗鼓点。"),t0("sound","动作音效","调整脚步、剑鸣、炉火敲打和翻页的声音。"),t0("ambience","环境音效","溪流、瀑布、雨声与林间的鸟鸣。"),T0("audition","试听","【播放】","试听一声归元阵响。")];case 4:return[K0("help","操作提示","显示靠近目标的操作提示和初遇敌人时的战斗指引。"),K0("tracking","目标追踪","在游历时显示当前目标和指引。按 G 可主动呼出指路灵光。"),K0("damage","战斗数值","显示伤害、回复和修为变化。卸势等状态始终可见。"),K0("showFps","性能信息","显示帧率与当前渲染分辨率。"),K0("portrait","功法人物立绘","开启带角色的紧凑天赋树。可在功法页按 Y 随时切换完整视图。")];case 5:return[No("difficulty","战斗难度",`问路适合游历山水。行侠注重攻守平衡。试锋需要留意出招节奏和体力。

变更会影响敌人的强度。`,["story","normal","hard"],["问路","行侠","试锋"]),No("weather","山中天气","晴、云、雨、雪在山间交替。静候片刻，风雪渐积，雨霁后积水慢慢消退。",["clear","cloud","rain","snow","auto"],["晴天","多云","山雨","飞雪","自然变化"]),K0("clock","昼夜流转","关闭后时辰固定，仍可在归元阵旁静候至清晨、白昼、薄暮或月夜。"),...t?[T0("rescue","返回归元阵","【移步】","若不慎困在山石间，可回到最近点亮的归元阵。未战胜的敌人会恢复。")]:[]];default:return[T0("slot","游历时长",r.saved?Mr(r.saved.elapsed):"尚未启程","进度保存在当前浏览器与站点的本地存储中。更换浏览器或清理站点数据前，请先导出存档。"),...t?[T0("save","存入进度","【保存】","在游历时随时保存。战斗或腾空时保存，读档会回到归元阵。")]:[],...r.saved?[T0("export","导出存档","【导出】","将当前存档下载为本地文件，可以在另一台设备上导入。")]:[],T0("import","导入存档","【选择文件】","载入从石井村导出的存档文件。检查通过后会询问是否覆盖本地进度。")]}}class r8{constructor(e){this.g=e}g;group=1;row=2;calibrating=!1;get inGame(){return this.g.mode!=="options"&&this.g.underMenu!=="title"}get list(){return cc(this.g,this.group,this.inGame)}choose(e){this.group=kt(e,rc.length),this.row=this.group===1?2:0,this.calibrating=!1}field(e){return this.g.prefs[e.key]}name(e){if(e.read!==void 0)return e.read;if(e.band)return Ui(Number(this.field(e))*e.band[3],e.band[3]===1?2:0);const t=e.values.indexOf(this.field(e));return e.labels?.[t]||e.values[t]+""}value(e){const t=this.name(e);if(!e.band)return"<span>"+t+"</span><i>"+(e.key==="adjust"?ts("monitor"):"﹀")+"</i>";const[s,i,o]=e.band;return'<input aria-label="'+e.name+'" type="range" data-preference="'+e.key+'" min="'+s+'" max="'+i+'" step="'+o+'" value="'+this.field(e)+'"><output>'+t+"</output>"}update(e,t){const s=this.g;if(e in s.prefs){if(Object.assign(s.prefs,{[e]:t}),e==="quality"&&(s.prefs.auto=!1),e==="difficulty")for(const i of s.battle.all)i.active&&!i.aggro&&i.hp>0&&i.reset(s.world.c,s.prefs);s.settings()}}input(e){const t=e.dataset.preference;if(!t)return;this.update(t,Number(e.value));const s=this.list.find(o=>o.key===t)||cc(this.g,2,this.inGame).find(o=>o.key===t);s&&e.nextElementSibling&&(e.nextElementSibling.textContent=this.name(s));const i=this.list.findIndex(o=>o.key===t);i>=0&&this.focus(i),document.querySelector(".folio")?.style.setProperty("--exposure",String(this.g.prefs.gamma))}focus(e){const t=this.list;this.row=kt(e,t.length);const s=t[this.row],i=document.querySelector(".preview-copy");i&&(i.innerHTML="<b>"+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+"</div>",document.querySelectorAll(".option-row").forEach((o,a)=>o.classList.toggle("paper",a===this.row)))}change(e){const t=this.list[this.row];if(t.band){const[s,i,o]=t.band;this.update(t.key,Math.min(i,Math.max(s,Number((Number(this.field(t))+o*e).toFixed(3)))))}else if(t.values)this.update(t.key,t.values[kt(t.values.indexOf(this.field(t))+e,t.values.length)]);else return t.key;return""}render(){const e=this.g,t=this.list;this.row=kt(this.row,t.length);const s=t[this.row],i=rc.map((n,c)=>qe("prefs-"+c,ts(n8[c])+n,"prefs-group"+D0(c===this.group))).join(""),o=t.map((n,c)=>{const l=qe("option-"+c,n.name,"pref-label")+'<div class="option-value">'+this.value(n)+"</div>";return(n.header?y0(n.header):"")+'<div data-row="'+c+'" class="option-row'+D0(c===this.row)+'">'+l+"</div>"}).join(""),a=this.calibrating?'<div class="calibrate"><div class="calibration-view"></div><div>调节亮度，让两侧明暗层次都清晰可辨</div><div class="luma-ramp"></div><div class="option-value">'+this.value(this.group===2?t[3]:cc(e,2,this.inGame)[3])+"</div>"+qe("adjust","完成校准","gilt-btn")+"</div>":"";return'<div class="prefs-tabs">'+i+qe("exit",ts("exit")+"返回标题","prefs-exit")+'</div><div class="preference-list scrollable">'+y0(rc[this.group])+o+'</div><div class="pref-preview"><div class="preview-copy"><b>'+s.name+"</b><div>"+s.desc.replace(/\n/g,"<br>")+'</div></div><div class="concept-preview"><i></i></div></div>'+a}}class c8{constructor(e){this.g=e,this.prefs=new r8(e),window.addEventListener("resize",()=>this.resize()),document.addEventListener("fullscreenchange",()=>{this.isOpen()&&this.page==="settings"&&this.redraw()})}g;last;selected=-1;details=!1;roots=!1;tier=0;slot=6;lesson=-1;leaveStudy(){this.lesson=-1,this.studio?.dismiss()}trial(e){if(this.lesson<0)return!1;const t=e==="up"?"earlier":e==="down"?"later":e==="left"?"retreat":e==="right"?"advance":e==="burst"||e==="attack"?"tempo":e==="capture"||e==="interact"&&this.g.input.gamepad?"repeat":e==="confirm"||e==="jump"||e==="interact"?"hold":"";return t?(this.act(t),!0):!1}closeUp=!1;garment=13;branch=2;node=10;group=0;sort=0;item=1;inspecting=!1;chapter=0;entry=0;expanded=!1;studio;prefs;get page(){return this.g.mode==="options"?"settings":this.g.tab}get title(){return this.g.mode==="options"||this.g.underMenu==="title"}get entryInfo(){return qr(this.g.s,this.chapter)[this.entry]}get activeItem(){return zi(this.g.s,this.group,this.sort)[this.item]}isOpen(){return this.g.mode==="options"||this.g.mode==="menu"&&Object.hasOwn(Bi,this.g.tab)}reset(){this.last=void 0,this.clearPanels()}clearPanels(){this.leaveStudy(),this.closeUp=!1,this.roots=!1,this.inspecting=!1,this.expanded=!1,this.prefs.calibrating=!1,this.details=!1,this.selected=-1}chooseSlot(e){this.slot=kt(e,7),this.garment=L3(this.g.s,this.slot)}setPage(e){if(this.last===e)return;const t=this.g.s;this.clearPanels(),this.last=e,e==="gear"&&this.chooseSlot(6),e==="realm"&&(this.tier=0),e==="arts"&&(this.branch=t.school,this.node=10),e==="pack"&&(this.group=0,this.sort=0,this.item=t.quick+1),e==="journal"&&(this.chapter=0,this.entry=Math.max(0,qr(t,0).findIndex(s=>s.quest===t.target)))}actions(){const e=this.g.s;switch(this.page){case"realm":return[["roots",this.roots?"收起":"灵根共鸣"],["details","属性"],["goArts","功法"]];case"gear":return[["wear","装备"],["stance","切换剑技"],["details","属性"]];case"arts":return[["learn","参悟"],["refund","重置分支"],["dual",this.g.prefs.portrait?"全树":"角色"]];case"pack":{const t=this.activeItem;return[["use",zf(t)],t.quick!==void 0?[t.quick&&Kr(e,t)?"craft":"prepare",t.quick&&Kr(e,t)?"炼制":"快捷"]:["sort","排序"],["inspect","检视"]]}case"journal":return[[this.chapter===0?"track":this.chapter===4?"pin":"unroll",this.chapter===0?"追踪":this.chapter===4?"标记":"诵读"],["nextChapter","分类"],["unroll","展开"]];case"settings":return[["adjustOption","确定"],["performance","性能信息"],["defaults","恢复默认"]]}}footer(){const e=this.g.input.gamepad,t=this.g.input.touch&&!e,s=(o,a,n)=>qe(o,t?n:ff(a,n),"command");if(this.page==="arts"&&this.lesson>=0)return U7(e,t,this.studio?.practice?.speed||0);const i=this.actions();return'<footer class="folio-commands"><div>'+(this.title?"":s("photo","P","摄影模式")+s("map","M","舆图"))+s("manual","？","操作指南")+"</div><div>"+(this.page==="gear"?s("closeup",e?"RS":"V",this.closeUp?"全身":"细看"):this.page==="arts"?s("study",e?"RS":"V","演武"):"")+i.map(([o,a],n)=>s(o,(e?["A","X","Y"]:["↵","X","Y"])[n],a)).join("")+s("back",e?"B":"Esc","返回")+"</div></footer>"}draw(){const e=this.g,t=e.s,s=this.page;this.setPage(s);let i="";switch(s){case"realm":i=Y7(t,this.details,this.roots,this.tier);break;case"gear":i=_7(t,this.slot,this.garment,this.details);break;case"arts":i=this.lesson>=0?B7(this.lesson,e.input.gamepad,e.input.touch):J7(t,this.branch,this.node,e.prefs.portrait);break;case"pack":i=s8(t,this.group,this.item,this.sort,this.inspecting);break;case"journal":i=a8(t,this.chapter,this.entry,this.expanded);break;case"settings":i=this.prefs.render();break}return'<div class="folio-wrap section-'+s+'"><div class="folio" style="--exposure:'+e.prefs.gamma+'">'+Xm(e.s,s,this.title,e.input.gamepad)+hl()+'<article class="folio-content">'+i+"</article>"+this.footer()+"</div></div>"}resize(){if(!this.isOpen())return;const e=document.querySelector(".folio");if(!e)return;const t=innerWidth,s=innerHeight,i=t/s<.99,o=i?Math.min(t/493,s/920):Math.min(t/1100,s/619);e.style.setProperty("--fit",String(o)),e.classList.toggle("portrait-folio",i),e.classList.toggle("pocket",o<.9)}mount(){this.resize();const e=document.querySelector(".stage");e&&(this.studio||(this.studio=new $7(this.g.r)),this.studio.mount(e,this.page,this.slot,this.garment,this.closeUp,this.lesson,this.g.s),this.studio.practice&&(this.studio.practice.sound=t=>this.g.audio.signal({...t,at:this.g.position,power:t.power*.49})),this.studio.draw(.001,this.g.s)),this.page==="settings"&&this.scroll(".option-row.paper"),this.page==="journal"&&this.scroll(".record.paper")}scroll(e){const t=document.querySelector(e),s=t?.closest(".scrollable");if(t&&s){const i=s.getBoundingClientRect(),o=t.getBoundingClientRect(),a=s.clientHeight/i.height;o.top<i.top?s.scrollTop+=(o.top-i.top-5)*a:o.bottom>i.bottom&&(s.scrollTop+=(o.bottom-i.bottom+5)*a)}}redraw(){this.g.ui.display()}notice(e){this.g.ui.notify(e)}commit(e="paper"){const t=this.g,s=t.s,i=t.battle;s.hp=Math.min(s.hp,It(s)),s.mp=Math.min(s.mp,P0(s)),i.energy=Math.min(i.energy,Hs(s)),i.armor=Math.min(i.armor,ln(s)),t.sound(e),t.save(!1),this.redraw()}step(e){if(this.title)return;const t=Object.keys(Bi);this.g.openTab(t[kt(t.indexOf(this.page)+e,t.length)])}closeExtra(){return this.lesson>=0?(this.leaveStudy(),this.redraw(),!0):this.closeUp?(this.closeUp=!1,this.redraw(),!0):this.roots||this.expanded||this.inspecting||this.prefs.calibrating?(this.clearPanels(),this.redraw(),!0):!1}setGroup(e){this.group=kt(e,jr.length),this.item=0,this.inspecting=!1}setChapter(e){this.chapter=kt(e,pl.length),this.entry=0,this.expanded=!1}setBranch(e){this.branch=kt(e,G0.length),this.node=10}learn(){const e=this.branch,t=this.node,s=this.g.s;if(!Qi(s,e))return this.notice(Uc[e]);if(Ka(s,e,t))return this.act("school");if(!Al(s,e,t))return this.notice("需先参悟前置节点");if(!R3(s))return this.notice("升层、踏访或完成委托可获得技能点");s.skills.push(Fl(e,t)),this.commit("bloom")}refund(){const e=this.branch,t=this.g,s=t.s,i=s.skills.filter(a=>!a.startsWith(e+"-")),o=s.skills.length-i.length;if(!o)return this.notice("本分支尚未使用技能点");t.ui.confirm("重置「"+G0[e][0]+"」将返还 "+o+" 点技能点，其他分支保持不变。",()=>{s.skills=i,t.setMode("menu"),this.commit("crystal")})}wear(){const e=this.g,t=this.garment;if(t>12){if(t===14&&!Se(e.s,"riverSword"))return this.notice("先在井底暗河中取得照水");e.equip(t===13?"old":"river");return}const s=zt[t];if(!a1(e.s,s))return this.notice("尚未取得 · "+s.source);e.s.gear[s.slot]=s.name,this.commit("draw")}craft(){const e=this.g.s,t=this.activeItem;if(t.quick===1){if(!e.crystals)return this.notice("调制所需　灵晶 × 1");e.crystals--,e.tea++}else if(t.quick===2){if(e.essence<2)return this.notice("炼制所需　精魄 × 2");e.essence-=2,e.balm++}else if(t.quick===3){if(e.herbs<2||e.essence<2)return this.notice("炼制所需　青心草 × 2　精魄 × 2");if(!Se(e,"salve")&&e.herbs<5&&e.opened.filter(s=>/^herb\d+$/.test(s)).length-e.herbs>=11)return this.notice("请为姜婆婆留下三株青心草");e.essence-=2,e.herbs-=2,e.elixir++}else return this.notice("归元阵打坐可补满凝元绛露");this.item=zi(e,this.group,this.sort).findIndex(s=>s.quick===t.quick),this.commit("take"),this.notice(t.name+"　+1")}use(){const e=this.g,t=e.s,s=this.activeItem;if(this.inspecting){this.inspecting=!1,this.redraw();return}if(s.quick!==void 0){if(!s.quantity)return this.notice("药品已用尽");if(!e.battle.canUse||e.battle.drinkCD>0)return this.notice("请在动作完成后使用");const i=t.quick;t.quick=s.quick;const o=Oc(t);if((!o.hp||t.hp>=It(t))&&(!o.mp||t.mp>=P0(t))&&(!o.qi||t.charge>=100)){t.quick=i,this.notice("气息充盈，无需服用");return}e.play(!0),e.battle.useMedicine();return}if(s.wear!==void 0||s.icon===0){const i=s.wear??5;this.g.openTab("gear"),this.chooseSlot(i<13?zt[i].slot:6),this.garment=i,this.redraw();return}if(s.kind===3){this.g.openTab("arts");return}if(s.icon===5||s.kind===4){e.openTab("journal"),this.setChapter(s.icon===5?4:0),this.redraw();return}this.inspecting=!0,this.redraw()}track(){const e=this.g,t=this.entryInfo;if(t.quest&&Rs(e.s,t.quest).dest){e.track(t.quest);return}if(t.site){e.pin(t.site),e.play(!0),e.events.tip("已标记 · "+t.name);return}this.expanded=!this.expanded,this.redraw()}importSave(){const e=this.g,t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{const s=t.files?.[0];if(s)try{const i=s.size<524288?af(await s.text()):null;if(!i){this.notice("无法读取此文件，请选择石井村存档");return}e.ui.confirm("导入炼气 "+i.level+" 层、已探访 "+i.seen.length+" 景的存档并覆盖当前进度？",()=>{if(!nf(i)){e.ui.reject(),this.notice("写入失败，请检查浏览器的站点存储权限");return}e.saved=i,e.begin(!0)})}catch{this.notice("文件读取失败")}},t.click()}change(e){const t=this.g,s=this.prefs.change(e);switch(s){case"manual":case"full":case"rescue":case"adjust":this.act(s);return;case"resolution":this.prefs.choose(2),this.prefs.row=2;break;case"aspect":case"monitor":this.notice("随设备及窗口尺寸自动适配");return;case"audition":t.sound("bells");return;case"slot":this.notice("自动保存于本浏览器");return;case"save":t.save(),this.notice("已请求保存当前进度");return;case"export":{if(t.save(!1),!t.saved)return;const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([JSON.stringify(t.saved)],{type:"application/json"})),i.download="石井村-"+new Date().toISOString().slice(0,10)+".json",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),5e3);return}case"import":this.importSave();return}this.redraw()}act(e){if(!this.isOpen())return;const t=this.g,s=t.s,[i,o]=e.split("-"),a=Number(o);switch(i){case"tab":!this.title&&Object.hasOwn(Bi,o)&&t.openTab(o);return;case"prev":this.step(-1);return;case"next":this.step(1);return;case"back":this.closeExtra()||t.goBack();return;case"map":case"manual":t.mode==="options"?(t.setMode("title"),t.openTab("manual")):t.openTab(i);return;case"photo":this.title||(t.play(),t.photo());return;case"exit":this.title||t.save(!1),t.title();return;case"rescue":t.ui.confirm("回到最近点亮的归元阵？途中未击败的敌人会恢复气血。",()=>t.warp(s.last,!0));return;case"tier":this.tier=a;break;case"goArts":this.page==="arts"?this.notice("升层、踏访、净化浊痕与游历委托均可获得技能点"):t.openTab("arts");return;case"details":this.details=!this.details;break;case"roots":this.roots=!this.roots;break;case"closedRoot":this.notice("次灵根需在后续境界开启");return;case"element":s.element=a,this.roots=!1,this.commit("crystal"),this.notice(G3[a]);return;case"closeup":this.closeUp=!this.closeUp;break;case"slot":this.chooseSlot(a);break;case"garment":this.garment=a;break;case"wear":this.wear();return;case"stance":t.art();return;case"branch":this.setBranch(a);break;case"talent":if(this.node===a){this.learn();return}this.node=a;break;case"learn":this.learn();return;case"school":if(!Qi(s,this.branch))return this.notice(Uc[this.branch]);if(s.school===this.branch)return this.notice("当前主攻 · "+G0[s.school][0]);s.school=this.branch,this.commit("crystal");return;case"study":this.lesson>=0?this.leaveStudy():this.lesson=0;break;case"lesson":this.lesson=kt(a,fn.length);break;case"earlier":case"later":this.lesson=E7(this.lesson,i==="later"?1:-1);break;case"hold":this.studio?.practice?.play();return;case"repeat":this.studio?.practice?.again();return;case"advance":case"retreat":{const n=this.studio?.practice;n&&n.seek(n.exact+(i==="advance"?2:-2));return}case"tempo":{const n=this.studio?.practice;n&&(n.speed=kt(n.speed+1,Yl.length));break}case"dual":t.prefs.portrait=!t.prefs.portrait,rf(t.prefs),t.prefs.portrait&&this.node>10&&this.node!==13&&(this.node=10);break;case"refund":this.refund();return;case"move":if(a===3){this.notice(e8(s,a));return}this.lesson=a===0?L7(s):a+3;break;case"group":this.setGroup(a);break;case"priorGroup":this.setGroup(this.group-1);break;case"nextGroup":this.setGroup(this.group+1);break;case"item":this.item=a;break;case"inspect":this.inspecting=!this.inspecting;break;case"quick":this.setGroup(0),this.item=zi(s,0,this.sort).findIndex(n=>n.quick===a);break;case"sort":{const n=this.activeItem;this.sort=kt(this.sort+1,kf.length),this.item=zi(s,this.group,this.sort).findIndex(c=>c.name===n.name);break}case"prepare":{const n=this.activeItem.quick;if(n===void 0)return;if(s.quick===n&&n!==0){this.craft();return}s.quick=n,this.commit("take"),this.notice("快捷使用 · "+fo[n]);return}case"use":this.use();return;case"craft":this.craft();return;case"chapter":this.setChapter(a);break;case"nextChapter":this.setChapter(this.chapter+1);break;case"entry":this.entry=a;break;case"unroll":this.expanded=!this.expanded;break;case"track":case"pin":this.track();return;case"forget":t.track("none");return;case"prefs":this.prefs.choose(a);break;case"adjust":this.prefs.calibrating=!this.prefs.calibrating;break;case"option":if(this.prefs.row=a,this.prefs.list[a]?.band){this.prefs.focus(a);return}this.change(1);return;case"adjustOption":this.prefs.calibrating?this.act("adjust"):this.change(1);return;case"performance":this.prefs.update("showFps",!t.prefs.showFps),this.redraw(),this.notice("性能信息已"+(t.prefs.showFps?"开启":"关闭"));return;case"defaults":t.ui.confirm("恢复全部设置为初始值？游历进度将保留。",()=>{Object.assign(t.prefs,Nl()),t.settings(),t.ui.reject()});return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notice("此环境不支持全屏")):this.notice("此环境不支持全屏");return;default:return}this.redraw()}key(e){if(!this.isOpen())return!1;if(e==="pause"||e==="cancel")return this.closeExtra();if(this.page==="arts"&&(e==="draw"||e==="target"))return this.act("study"),!0;if(this.trial(e))return!0;if(this.page==="gear"&&(e==="draw"||e==="target"))return this.act("closeup"),!0;if(e==="prev"||e==="next")return this.act(e),!0;if(e==="photo")return this.act("photo"),!0;if(e==="guide")return this.act("manual"),!0;const t=e==="confirm"||e==="jump"||e==="interact"&&!this.g.input.gamepad;if(t||e==="capture"||e==="burst"||e==="attack"||e==="interact"){const c=t?0:e==="burst"||e==="attack"?1:2;return this.expanded||this.inspecting?(this.closeExtra(),!0):(this.act(this.actions()[c][0]),!0)}const s=e==="left"?-1:e==="right"?1:0,i=e==="up"?-1:e==="down"?1:0;if(!s&&!i&&e!=="target"&&e!=="guard"&&e!=="art"&&e!=="stance"&&e!=="spell"&&e!=="heavy")return!1;this.g.sound("click");const o=e==="guard"||e==="spell"?-1:1,a=s||i,n=this.g.s;switch(this.page){case"settings":if(this.prefs.calibrating)a&&this.prefs.update("gamma",Math.min(1.5,Math.max(.65,this.g.prefs.gamma+a*.05)));else{if(s)return this.change(s),!0;if(i)return this.prefs.focus(this.prefs.row+i),this.scroll(".option-row.paper"),!0;this.prefs.choose(this.prefs.group+o)}break;case"realm":if(this.roots&&a)return this.act("element-"+kt(n.element+a,5)),!0;s?this.tier=kt(this.tier+s,5):this.details=!this.details;break;case"gear":{if(e==="stance")return this.act("stance"),!0;const c=C3(this.slot);s?this.garment=c[kt(c.indexOf(this.garment)+s,c.length)]:this.chooseSlot(this.slot+(i||o));break}case"arts":{if(e==="stance")return this.g.art(),!0;if(!a){this.setBranch(this.branch+o);break}const c=bo[this.node];let l=1/0,h=this.node;for(const[d,f]of bo.entries()){if(this.g.prefs.portrait&&d>10&&d!==13)continue;const p=f.x-c.x,u=f.y-c.y;if(p*s+u*i<=0)continue;const g=Math.hypot(p,u)+Math.abs(p*i-u*s)*1.3;g<l&&(l=g,h=d)}this.node=h;break}case"pack":a?this.item=kt(this.item+s+i*4,zi(n,this.group,this.sort).length):this.setGroup(this.group+o);break;case"journal":i?this.entry=kt(this.entry+i,qr(n,this.chapter).length):this.setChapter(this.chapter+(s||o));break}return this.redraw(),!0}}const Pt=1176,Ca=r=>r==="surface"?{x:-155,z:-186,s:310}:{x:-38,z:-69,s:76};function l8(r,e){const t=document.createElement("canvas");t.width=t.height=Pt;const s=t.getContext("2d"),i=s.createImageData(Pt,Pt),o=i.data,a=Ca(e),n=Pt/a.s,c=w=>(w-a.x)*n,l=w=>(w-a.z)*n,h=oe(9005),d=e==="surface",f=d?r.world.land:r.world.cave,p=d?be:f.floor,u=d?.59:.14,m=d?Pt:Pt/2,g=new Float32Array((m+1)**2);for(let w=0;w<=m;w++)for(let z=0;z<=m;z++){const S=a.x+z/m*a.s,j=a.z+w/m*a.s;g[w*(m+1)+z]=!d&&!f.limit(S,j)?-6:p(S,j)}const v=(w,z)=>g[E(z,0,m)*(m+1)+E(w,0,m)],b=[89,129,125];for(let w=0;w<Pt;w++)for(let z=0;z<Pt;z++){const S=(w*Pt+z)*4,j=me(m*z/Pt),q=me(m*w/Pt),F=a.x+z/n,P=a.z+w/n,L=v(j,q),D=d?it(F,P):-.29,R=d?2:1,B=v(j+R,q)-v(j-R,q),O=v(j,q+R)-v(j,q-R),Q=Pe(z*.017,w*.017)*5+Pe(z*.006,w*.006)*8+(h()-.5)*17,$=E(.1+.46*ae(B,O)/u),_=E((B*.77+O)*.28,-.81,.96),C=H(L/5-Math.round(L/5)),G=M(14,63,L),I=d&&C<.053&&$>.23,Y=d?[222,208,172]:[186,177,151],J=d?[76,96,91]:[52,62,54],K=d&&(F>27&&P>6&&P<82&&F<98||F>28&&P<-5&&P>-50||F<-36&&P>-26&&P<74),X=!d&&L<-5?.81:E(G*.27+$*.25+.086-.31*_+(I?.154:0)+(K?.088:0));for(let ie=0;ie<3;ie++){let se=V(Y[ie],J[ie],X);d&&K&&F<0&&(se+=[12,-4,-1][ie]),(L<D+.009&&L>-5||d&&L<D)&&(se=b[ie]+.11*Q+W(0,15+(L-D)*16),L>D-.16&&(se+=20));const te=1-M(.012,.089,ee(z,w,Pt-z,Pt-w)/Pt);o[S+ie]=E(se+Q-te*29,0,255)}o[S+3]=255}s.putImageData(i,0,0),s.lineJoin="round",s.lineCap="round";const x=(w,z,S)=>{s.beginPath();for(const j of w)s.lineTo(c(j.x),l(j.z));s.strokeStyle=z,s.lineWidth=S,s.stroke()};if(d){for(let z=0;z<8200;z++){const S=h()*297-149,j=h()*290-179;if(be(S,j)<it(S,j)||ae(S,j)<30)continue;const q=S<-40&&S>-118&&j>-9&&j<75,F=S>26&&S<110&&j>-50&&j<87;if(!q&&!F&&(h()<.6||O0(S,j)<.45))continue;const P=c(S),L=l(j);if(q)s.beginPath(),s.arc(P,L,1.61+h()*2.8,0,U),s.fillStyle=h()>.33?"#b0443e52":"#d883687e",s.fill();else{const D=6+h()*12;s.beginPath(),s.moveTo(P,L-D),s.lineTo(P+1.8,L-D*.74),s.lineTo(P+.16,L-D*.7),s.lineTo(P+D*.25,L),s.lineTo(P-D*.21,L-D*.06),s.closePath(),s.fillStyle=h()>.2?"#334b3b47":"#29443c65",s.fill()}}for(const z of ea){const S=Ns(z,1.62);x(S,"rgba(85,65,43,.47)",6),x(S,"#f2ddaa",3.39)}for(const z of g3){const S=Ns(z,.71);x(S,"#503c2e",8.61),x(S,"#dbb87d",5),s.setLineDash([1.7,4.2]),x(S,"#614832",5),s.setLineDash([])}const w=(z,S,j,q,F,P)=>{s.beginPath(),s.arc(c(z),l(S),j*n,0,U),s.fillStyle=q,s.strokeStyle=F,s.lineWidth=P,s.fill(),s.stroke()};w(0,0,12.1,"#e5d2a4a6","#81573772",1.4),w(0,0,9.6,"#ddca9d84","#a68058c0",1);for(const[z,S]of[[-4,11],[9,7],[-9,-8],[8,-7]])x([{x:z,z:S},{x:0,z:0}],"#b68c60ab",4.5),x([{x:z,z:S},{x:0,z:0}],"#efdea8",3.3);w(0,0,1.67,"#595c52","#543b2c",1.5),w(0,0,.94,"#55797c","#e4cfa1",1.4);for(const[z,S,j]of[[6.2,2.45,"#943623"],[-86,43,"#b95857"],[-14,9,"#786641"],[36,4,"#546448"],[-24,13,"#9e5360"]])for(let q=0;q<61;q++){const F=3.8*tt(h()),P=q*2.4;w(z+F*k(P),S+F*T(P),.39+.86*h(),j+"82",j+"42",.56)}for(const z of vo){s.save(),s.translate(c(z.x),l(z.z)),s.rotate(-z.rot);const S=n*z.w,j=n*z.d;s.fillStyle="#57391e6b",s.fillRect(-S/2+2.2,-j/2+2.5,S+.8,j),s.fillStyle="#47392e",s.fillRect(-S/2,-j/2,S,j),s.beginPath(),s.moveTo(-S/2,-j/2),s.lineTo(S/2,-j/2),s.lineTo(S/2-3,0),s.lineTo(-S/2+3,0),s.closePath(),s.fillStyle="#928163",s.fill(),s.fillStyle="#f6e3b839";for(let q=-S/2+2.3;q<S/2;q+=2.7)s.fillRect(q,-j/2,.72,j);s.lineWidth=1,s.strokeStyle="#dbb87b",s.strokeRect(-S/2,-j/2,S,j),s.fillStyle="#d2b584",s.fillRect(-S/2-2,-.81,S+4,1.62),s.fillStyle=z.type===3?"#ad4127":"#694c35",s.fillRect(-S*.19,j*.45,S*.38,j*.23),s.restore()}for(const[z,S,j]of[[-107,28,"桃 花 坡"],[66,63,"听 竹 岭"],[98,-103,"断 云 峡"],[-28,62,"南 溪"],[15,-149,"北 山"]])s.font="24px Shan,serif",s.fillStyle="rgba(48,50,37,.57)",s.fillText(j,c(z),l(S))}else for(const[w,z,S]of[[4,6,"古井"],[-6,-24,"暗 河"],[7,-47,"藏 剑 台"]])s.font="28px Shan,serif",s.fillStyle="#171d18a6",s.fillText(S,c(w),l(z));return s.strokeStyle="#6655379e",s.lineWidth=2.4,s.strokeRect(13,13,Pt-26,Pt-26),s.strokeStyle="#66553752",s.lineWidth=1.7,s.strokeRect(19,19,Pt-38,Pt-38),t}class h8{constructor(e){this.g=e}g;cache=new Map;wrap;image;zone="surface";zoom=1;sx=0;sy=0;chosen=null;points=[];dragging=!1;mount(){this.zone=this.g.zone,this.chosen=null,this.zoom=1,this.sx=this.sy=0,this.wrap=ve("#map-surface"),this.image=ve("#map-paint"),this.paint(),this.wrap.addEventListener("wheel",o=>{o.preventDefault(),this.scale(o.deltaY>0?-.4:.4,o.clientX,o.clientY)},{passive:!1});const e=new Map,t=()=>{const[o,a]=e.values();return a?{x:(o.x+a.x)/2,y:(o.y+a.y)/2,d:ae(o.x-a.x,o.y-a.y)}:{...o,d:0}};let s={x:0,y:0,d:0};this.wrap.addEventListener("pointerdown",o=>{o.button!==0||o.target.closest("button")||(e.set(o.pointerId,{x:o.clientX,y:o.clientY}),s=t(),this.dragging=e.size>1,this.wrap.setPointerCapture(o.pointerId))}),this.wrap.addEventListener("pointermove",o=>{if(!e.has(o.pointerId))return;e.set(o.pointerId,{x:o.clientX,y:o.clientY});const a=t(),n=a.x-s.x,c=a.y-s.y;!this.dragging&&ae(n,c)<4||(this.dragging=!0,s.d>6&&a.d>6&&this.scale(this.zoom*(a.d/s.d-1),s.x,s.y),this.sx+=n,this.sy+=c,this.transform(),s=a)});const i=o=>{if(!e.delete(o.pointerId))return;if(e.size){s=t();return}if(this.dragging||o.type!=="pointerup")return;const a=this.image.getBoundingClientRect(),n=Ca(this.zone),c=(o.clientX-a.left)/a.width*n.s+n.x,l=(o.clientY-a.top)/a.height*n.s+n.z;if((this.zone==="surface"?this.g.world.land:this.g.world.cave).limit(c,l)){const d=this.zone==="surface"?Ti(c,l).name:"地下暗河";this.choose({p:{x:c,z:l,zone:this.zone},id:"custom",kind:"pin",label:d,desc:"在此处设下路标，返回游戏后按 G 可循灵光辨别方位。",live:!0})}};this.wrap.addEventListener("pointerup",i),this.wrap.addEventListener("pointercancel",i),this.wrap.addEventListener("lostpointercapture",i)}add(e,t,s,i,o,a=!0){e.zone===this.zone&&this.points.push({p:e,id:t,kind:s,label:i,desc:o,live:a})}at(e){const t=Ca(this.zone);return"left:"+100*(e.x-t.x)/t.s+"%;top:"+100*(e.z-t.z)/t.s+"%"}paint(){const e=this.g,t=e.s;if(this.cache.has(this.zone)||this.cache.set(this.zone,l8(e,this.zone)),this.image.replaceChildren(this.cache.get(this.zone)),this.points=[],this.zone==="surface")for(const a of _e)this.add({...a,zone:"surface"},a.id,"spot",a.name,a.desc,t.seen.includes(a.id));for(const a of Q0){if(!vn(t,a))continue;const n=t.circles.includes(a.id);a.kind==="circle"?this.add(a,a.id,"circle",a.name+"归元阵",n?"阵纹已经点亮。可在此打坐、补给或传送。":"走进阵中点亮阵纹，今后便可传送到这里。",n):a.kind==="eye"?this.add(a,a.id,"spring",a.name,"靠近泉眼打坐，消耗修为提升炼气层数。"):a.kind==="chest"&&!t.opened.includes(a.id)&&(Ce(a,e.position)<15||t.chapter===5)?this.add(a,a.id,"chest",a.name,"尚未开启的箱子。"):a.kind==="seal"&&t.chapter===1?this.add(a,a.id,"gem",a.name,"压下失心村民的浊气后，接近这处浊痕。"):["rope","blade","tablet"].includes(a.kind)&&this.add(a,a.id,a.kind==="blade"?"sword":"home",a.name,"井下暗河。")}const s=Rs(t).dest;s&&!t.pin&&this.add(s,"goal","diamond",Rs(t).goal,Rs(t).text),t.souls&&this.add(t.souls,"souls","flame","残魂","未用修为 "+t.souls.count+"，可在此找回。"),t.pin&&this.add(t.pin,"pin","pin","自定路标","已在此处设下路标。");const i=a=>a.kind==="spot"?"<span>"+a.label+"</span>":"",o=this.points.map((a,n)=>'<button class="map-mark mk-'+a.kind+(a.live?" known":" unknown")+'" style="'+this.at(a.p)+'" data-point="'+a.id+'" data-map="'+n+'" aria-label="'+a.label+'" title="'+a.label+'">'+i0(a.kind==="spot"?"circle":a.kind)+i(a)+"</button>").join("");this.image.insertAdjacentHTML("beforeend",o+(e.zone===this.zone?'<div class="map-me" style="'+this.at(e.position)+";rotate:"+e.actor.yaw+'rad">'+i0("compass")+"</div>":"")),this.image.querySelectorAll("[data-map]").forEach(a=>a.addEventListener("click",n=>{n.stopPropagation(),this.choose(this.points[+a.dataset.map]),this.g.sound("click")})),this.transform(),this.choose(this.chosen||this.points.find(a=>a.id==="pin"||a.id==="goal")||this.points[0])}choose(e){this.chosen=e||null;const t=ve("#map-copy");if(!e){t.replaceChildren();return}const s=this.g.s,i=e.kind==="circle"&&s.circles.includes(e.id),o=Ce(e.p,s.loc),a=e.p.zone===s.loc.zone?o<1.5?"当前位置":"约 "+Math.round(o)+" 米":e.p.zone==="under"?"井下":"地表",n=e.kind==="spot"?e.live?"已踏访":"未踏访":e.kind==="circle"?i?"已点亮":"未点亮":e.id==="goal"?"追踪中":"",c=e.p.zone==="surface"?_e.findIndex(l=>l.id===(e.kind==="spot"?e.id:Ti(e.p.x,e.p.z).id)):1;t.innerHTML='<div class="cartouche">'+ms(W(0,c),"landprints")+'</div><div class="small-title">'+[n,a].filter(Boolean).join("　·　")+"</div><h3>"+e.label+"</h3><p>"+e.desc+'</p><div class="link-row"><button class="ink-action" data-act="mark">'+(e.id==="pin"?"取消路标":"设为路标")+"</button>"+(i?'<button class="ink-action" data-act="warp" data-id="'+e.id+'">传送</button>':"")+"</div>",ve("#select-dot",this.image)?.remove(),this.image.insertAdjacentHTML("beforeend",'<div id="select-dot" style="'+this.at(e.p)+'"></div>'),this.image.querySelectorAll("[data-map]").forEach(l=>l.classList.toggle("picked",this.points[+l.dataset.map]===e))}transform(){const e=this.wrap.clientWidth*(this.zoom-1)*.5;this.sx=E(this.sx,-e,e),this.sy=E(this.sy,-e,e),this.image.style.transform="translate("+this.sx+"px,"+this.sy+"px) scale("+this.zoom+")",this.image.style.setProperty("--reverse",String(1/this.zoom)),this.image.classList.toggle("local-map",this.zoom>2.15),this.image.classList.toggle("detail-map",this.zoom>3.25),this.image.classList.toggle("town-map",this.zone==="surface");const t=this.wrap.querySelector(".map-scale");if(t){const s=this.zone==="under"?this.zoom>=2.8?2:5:this.zoom>=3.4?10:this.zoom>=1.6?20:50;t.style.width=s*this.zoom/Ca(this.zone).s*100+"%",t.textContent=s+" 米"}}scale(e,t,s){const i=this.zoom,o=this.wrap.getBoundingClientRect(),a=t===void 0?0:t-o.left-o.width*.5,n=s===void 0?0:s-o.top-o.height*.5;this.zoom=E(i+e,1,5.25),this.sx=a+(this.sx-a)*this.zoom/i,this.sy=n+(this.sy-n)*this.zoom/i,this.transform()}focus(e,t){this.zone!==e.zone&&this.swap();const s=Ca(this.zone);this.zoom=t,this.sx=(.5-(e.x-s.x)/s.s)*this.wrap.clientWidth*t,this.sy=(.5-(e.z-s.z)/s.s)*this.wrap.clientHeight*t,this.transform()}locate(){const e=this.g.s.loc;this.focus(e,3.7);const t=this.zone==="surface"?Ti(e.x,e.z):null;this.choose(this.points.find(s=>s.kind==="spot"&&s.id===t?.id)||this.points.find(s=>s.id==="goal"))}target(){const e=this.g.s.pin||Rs(this.g.s).dest;if(!e){this.locate();return}this.focus(e,2.33),this.choose(this.points.find(t=>t.id==="pin"||t.id==="goal"))}swap(){this.zone=this.zone==="under"?"surface":"under",this.zoom=1,this.sx=this.sy=0,this.chosen=null,this.paint(),ve("#level-name").textContent=this.zone==="under"?"地下暗河":"石井村"}}const Ah={map:"舆图",realm:"境界",gear:"装备",arts:"功法",pack:"行囊",journal:"典籍",settings:"设置",manual:"操作"},Be=(r,e,t="",s="ink-action",i=!1)=>'<button type="button" class="'+s+'" data-act="'+r+'" data-id="'+t+'" '+(i?"disabled":"")+">"+e+"</button>",ka=(r,e,t)=>'<button class="icon-key" title="'+t+'" aria-label="'+t+'" data-act="'+e+'">'+i0(r)+"</button>",mi=(r,e="")=>'<div class="eyebrow">'+e+"</div><h2>"+r+"</h2>",js=(r,e)=>'<div class="ledger"><span>'+r+"</span><b>"+e+"</b></div>",Ph=r=>r.loc.zone==="under"?"地下暗河":Ti(r.loc.x,r.loc.z).name,za=(r,e,t=0,s=1,i=.01)=>'<input aria-label="'+r+'" data-opt="'+r+'" type="range" step="'+i+'" min="'+t+'" max="'+s+'" value="'+e+'">',d8=r=>'<div class="small-title">'+r+"</div>",u0=(r,e,t="")=>Be(r,"<i></i>"+e+(t?"<small>"+t+"</small>":""),"","title-link"),Lh=r=>String(r).padStart(2,"0"),f8=r=>r.chapter>=5?"序章已完结":"序章 · 灰烬",p8=[["W A S D","行走","拖动左侧摇杆"],["鼠标","环视","拖动画面右侧"],["滚轮","镜头远近","留影中可调整视野"],["2 / CapsLock","切换慢走与常态慢跑","轻推摇杆慢走"],["Shift","按住疾跑，轻按闪避","推满摇杆疾跑，点按闪避键侧身闪避"],["空格","跳跃","轻按上箭头"],["E","采集、交谈、互动","点按画面中的互动提示"],["G","循灵光看向目标","左侧下方指引键"],["左键 / J","轻击，连续出剑，破势后处决","右下角出剑"],["K / R","重击，长按蓄力","右侧拳形键"],["右键 / Q","点按卸势，按住防御","掌形键"],["L / 左 Alt","闪避","奔跑键"],["Tab / 中键","锁定或解除锁定","准星键"],["[ / ]","锁定时切换敌人，也可左右甩动鼠标","横划切换目标"],["F","剑技","剑痕键"],["C","切换剑技","在行囊中切换"],["Z","流泉诀","飞鸟键"],["X","剑意满时施展「千川」","点亮的星形键"],["T","饮药","葫芦键"],["V","收剑或拔剑","小剑键"],["M / B / N","舆图、行囊、见闻","左侧图标或暂歇菜单"],["U / O / 1","境界、装备、功法","打开右上角菜单后选择对应页"],["[ / ]","切换系统页签，Tab 切换分类","点按页签或分类"],["Y / X","详情、辅助操作，按页面提示","点按底部提示"],["P / H","留影、显隐界面","右上角相机"],["Esc","暂歇或返回","右上角菜单"]];class u8{constructor(e){this.g=e,this.panels=new c8(e),this.atlas=new h8(e),this.perf=document.createElement("div"),this.perf.id="fps-hint",ve("#app").append(this.perf),this.layer=document.createElement("section"),this.layer.id="layer",ve("#app").append(this.layer),this.layer.addEventListener("click",t=>{const s=t.target.closest("button[data-act]"),i=t.target.closest(".option-row");if(!s&&i&&!t.target.closest("input")){this.panels.act("option-"+i.dataset.row);return}if(s&&this.g.input.touch&&s.classList.contains("tour-choice")&&this.panorama.index!==Number(s.dataset.id)){this.focus=this.buttons().indexOf(s),this.highlight(),this.g.sound("click");return}s&&!s.matches(":disabled")&&this.handle(s.dataset.act,s.dataset.id||"")}),this.layer.addEventListener("pointermove",t=>{if(this.panels.isOpen()){const o=t.target.closest(".option-row");o&&!o.classList.contains("paper")&&this.panels.prefs.focus(Number(o.dataset.row));return}const s=t.target.closest("button");if(!s||s===this.focusElm||t.pointerType==="touch")return;this.focusElm?.classList.remove("selected"),this.focusElm=s;const i=this.buttons().indexOf(s);i>=0&&(this.focus=i),this.preview(s)}),this.layer.addEventListener("input",t=>{const s=t.target;if(s.dataset.preference){this.panels.prefs.input(s);return}const i=s.dataset.opt;if(!i)return;const o=Number(s.value);switch(i){case"sun":e.photoHour=o,this.syncLook();break;case"light":e.r.atmosphere=o;break;case"lens":e.aperture=o;break;case"fov":e.camera.fov=o;break;case"zoom":e.camera.range=o;break;default:Object.assign(e.prefs,{[i]:o}),e.settings()}})}g;layer;atlas;panorama=new T7;focus=0;savedMode="title";positive=()=>{};rejectFocus="";message="";time=0;panels;last="title";tipTimer=0;perf;focusElm;buttons(){return Array.from(this.layer.querySelectorAll("button[data-act]:not(:disabled)")).filter(e=>e.offsetHeight>0)}highlight(){const e=this.buttons();if(!e.length)return;this.focusElm?.classList.remove("selected"),this.focus=(this.focus+e.length)%e.length;const t=e[this.focus];this.focusElm=t,t.classList.add("selected"),this.preview(t),t.scrollIntoView({block:"nearest",inline:"nearest"})}navigate(e){if(this.g.mode==="album"&&(e==="prev"||e==="next")){this.focus=(this.panorama.index+Vs.length+(e==="prev"?-1:1))%Vs.length+1,this.g.sound("click"),this.highlight();return}const t=e==="up"||e==="left"?-1:e==="down"||e==="right"?1:0;t&&(this.g.sound("click"),this.focus+=t,this.highlight())}choose(){const e=this.buttons()[this.focus]||this.buttons()[0];e&&e.click()}confirm(e,t){this.message=e,this.positive=t,this.savedMode=this.g.mode,this.g.setMode("confirm")}reject(){this.g.setMode(this.savedMode)}notify(e){const t=ve("#notice",this.layer);t&&(t.textContent=e,this.tipTimer=2.9,t.hidden=!1)}titleScreen(){const e=this.g.saved,t=e?'<div class="slot">'+Ph(e)+"　·　炼气 "+e.level+" 层　·　"+Mr(e.elapsed)+"</div>":"";return`<div class="home-brand">
     <div class="world-title"><div><span>天</span><span>倾</span></div><i>归脉</i></div>
     <div class="chapter-name"><i></i><span>序章</span><em></em>石井村<i></i></div>
   </div>
   <div class="start-list">
      ${e?u0("resume","继续游历")+t+u0("new","重新启程"):u0("new","进入石井村")}
      ${u0("tour","十三景巡游")}
      ${u0("options","设　　定")}
      ${u0("help","操作指南")}
   </div>
   <div class="start-hint">${this.g.input.touch?"轻触选项，横屏游玩体验更佳":"↑ ↓　选择　　　 Enter　确定"}</div>
   <div class="top-utility">${ka("eye","full","切换全屏")}</div>`}tourBar(){const e=this.g,t=String(e.tourIndex+1).padStart(2,"0"),s=e.ride,i=e.input.touch?"":e.input.gamepad?"Y　":"E　",o=s.descending?"继续飞行":s.active?"落剑":"御剑",a=e.input.gamepad?"左摇杆　移动　·　A 升　LB 降　L3 疾飞　·　Y 落剑":"WASD 飞行　·　空格 升　Q 降　Shift 疾飞　·　E 落剑　·　P 留影",n=e.input.gamepad?"摇杆移动　·　Y 御剑　·　菜单 返回目录":"拖动环视　·　WASD 走动　·　E 御剑　·　[ ] 切换　·　P 留影";return'<nav class="tour-dial" aria-label="十三景巡游"><button data-act="tour-prev" aria-label="上一景" title="上一景 [">‹</button>'+Be("album","巡游　<em>"+t+"</em><small> / 13</small>","","tour-index")+'<button data-act="tour-next" aria-label="下一景" title="下一景 ]">›</button>'+Be("ride","<small>"+i+"</small>"+o,"","tour-index tour-ride")+"</nav>"+(e.prefs.help?'<div class="tour-prompt">'+(s.active?a:n)+"</div>":"")}album(){const e=this.g.tourIndex;this.panorama.begin(this.g);const t=this.g.input.gamepad,s=this.g.input.touch?"轻触地名可预览":t?"十字键 选景　A 前往　B 合卷":"↑ ↓ 选景　Enter 前往　Esc 合卷";return'<section class="travel-book">'+hl()+'<div class="travel-shade" aria-hidden="true"></div><header class="travel-heading"><div><b>人界</b><i></i>石井村</div><h2>十三景巡游</h2></header>'+ka("close","back","合卷，继续巡游")+'<nav class="tour-grid scroller" aria-label="石井村十三景">'+Vs.map((i,o)=>Be("tour","<small>"+Lh(o+1)+"</small><b>"+i.place.name+"</b><i></i>"+(e===o?"<em>当前</em>":""),String(o),"tour-choice")).join("")+'</nav><article class="scenic-verse" aria-live="polite"></article><div class="travel-actions">'+Be("tour-open","前往此景　›","","ink-action")+Be("tour-origin","回到取景点","","paper-link")+Be("exit-tour","返回标题","","paper-link")+"</div><footer><span>"+s+"</span><span>巡游不写入存档</span></footer></section>"}preview(e){if(this.g.mode!=="album"||!e.classList.contains("tour-choice"))return;const t=Number(e.dataset.id),s=this.panorama.index!==t,i=ve(".scenic-verse",this.layer);if(!s&&i.firstChild)return;this.panorama.select(t);for(const a of this.layer.querySelectorAll(".tour-choice"))a.setAttribute("aria-pressed",String(a===e));const o=Vs[t];i.innerHTML='<div class="panorama-title"><strong>'+o.place.name+"</strong><em>"+ia(o.hour)+'</em></div><div class="panorama-notes"><div>山川志　·　'+Lh(t+1)+"　／　13</div><p>"+o.place.desc+"</p></div>",s&&ve(".travel-shade",this.layer).animate([{opacity:.46},{opacity:0}],{duration:340,easing:"ease-out"})}pause(){const e=this.g,t=e.s;return`<div class="pause-ink">
    ${mi("暂歇",f8(t)+"　／　"+Ph(t))}
    <div class="pause-list">
     ${u0("play","继续游历","Esc")}
     ${u0("map","舆　图","M")+u0("pack","行　囊","B")+u0("journal","见　闻","N")}
     ${u0("options","设　定")+u0("manual","操作指南")}
     ${u0("rescue","返回归元阵")}
     ${u0("return","保存并回到标题")}
    </div><div class="slot">炼气 ${t.level} 层　·　${Mr(t.elapsed)}</div></div>`}map(){const e=this.g,t=e.s;return`<div class="atlas">
      <div id="map-surface"><div id="map-paint"></div>
      <div class="north">北<i></i></div><div class="map-scale"></div>
      <div class="zoom-keys">${Be("minus","−")+Be("plus","＋")}</div></div>
      <div class="atlas-aside scroller">
      <div class="atlas-kicker"><span>人界　／　山川志</span><span>${ia(t.hour)}　${Tn(t.hour)}</span></div>
      <div class="map-title"><h2 id="level-name">${e.zone==="under"?"地下暗河":"石井村"}</h2>${Se(t,"under")?Be("switch","切换层图"):""}</div>
      <div class="summary">山川志　${t.seen.length} / 13　　归元阵　${t.circles.length} / ${Z1.length}</div>
      <section id="map-copy"></section>
      <div class="map-key">${Be("locate",i0("compass")+"林洛","","chart-link")}${Be("focus-goal",i0("diamond")+"目标","","chart-link")}<span>${i0("circle")}归元阵</span><span>${i0("spring")}灵泉</span></div>
      <div class="map-links">${Z1.filter(s=>t.circles.includes(s.id)).map(s=>Be("warp",i0("circle")+s.name,s.id,"warp-link")).join("")}</div>
      ${d8("选择已点亮的归元阵传送，点按空地可设路标。")}
      ${t.pin?Be("unmark","移除路标","","text-button"):""}
      </div>
    </div>`}manual(){return`<section class="scroller controls-help">
       <div class="key-table"><div class="col-labels"><b>键鼠</b><strong>招式与操作</strong><span>触屏</span></div>${p8.map(([t,s,i])=>"<div><b>"+t+"</b><strong>"+s+"</strong><span>"+i+"</span></div>").join("")}</div>
       <h3>剑诀</h3><p>轻击命中回法，重击蓄力破势。看准敌人抬剑的红光，在刀锋落下前点按防御卸势。敌人架势满时，贴近轻击或按 E 处决。完美闪避、卸势和处决会积蓄剑意。</p>
       <h3>归元阵</h3><p>走进地面上的圆阵并互动即可点亮。打坐会补满药葫芦，也会使普通敌人重聚。倒下后会在最近点亮的圆阵重生。舆图可在已激活的阵之间传送。</p>
       <h3>手柄</h3><p>左摇杆移动，右摇杆环视。A 跳跃，B 闪避，X 轻击，Y 互动，左肩防御，右肩剑技，左扳机法术，右扳机重击。轻按左摇杆切换慢走，按住疾跑。按下右摇杆锁定，左右拨动切换目标。十字键上饮药、下指引、左千川、右换招。</p>
       <p>按键盘方向键也能转动镜头。鼠标未捕获时，拖动画面即可环视。在操作设置中可调整键盘疾跑方式、出剑辅助与手柄死区。进度自动保存在当前浏览器中。</p>
    </section>`}menu(){const e=this.g.tab;if(this.panels.isOpen())return this.panels.draw();const t=this.g.underMenu==="title"?'<span class="eyebrow">操作指南</span>':Object.keys(Ah).map(s=>Be("tab",Ah[s],s,"nav-tab"+(e===s?" chosen":""))).join("");return'<section class="pane records chart-'+e+'">'+hl()+'<div class="large-rubbing">'+(e==="map"?"舆图":"操作")+"</div><header><nav>"+t+"</nav>"+ka("close","back","返回")+"</header>"+(e==="map"?this.map():this.manual())+"</section>"}rest(){const e=this.g,t=e.s,s=e.restAt;let i="";if(s.kind==="forge"){const o=a=>{const n=of(t,a),c=a==="old"?t.oldRank:t.waterRank;return'<div class="steel-card"><h3>'+cn(a)+"　+"+c+"</h3>"+(c===3?"<p>已淬炼至极。</p>":"<p>赤铜矿 "+n.ore+"　铜钱 "+n.copper+"　·　攻击 +4</p>"+Be("upgrade","淬炼",a))+"</div>"};i=mi("淬炼","林家铁匠铺")+"<p>赤铜矿 "+t.ore+"　／　铜钱 "+t.copper+"</p>"+o("old")+(Se(t,"riverSword")?o("river"):"")}else if(s.kind==="eye")i=mi("灵泉之眼","瀑布潭")+"<h3>炼气 "+t.level+" 层</h3>"+js("修为",t.xp+" / "+(t.level>=10?"圆满":hn(t)))+"<p>静坐凝神，收束散落于山水间的灵气。每层提升气血、法力、体力、架势与攻击。</p>"+Be("grow","打坐升层","","ink-action",t.level>=10||t.xp<hn(t));else{const o=ia(t.hour)+" "+Tn(t.hour)+"　"+Qo[e.front].name;i=mi(s.name,"归元阵　·　"+o)+"<p>打坐会补满药葫芦与各项气力，山野间的浊影也会重聚。</p>"+Be("rest","打坐调息")+'<h3>静候时辰</h3><div class="daylist">'+f2.map(([a,n])=>Be("rest",n,String(a),"time-button")).join("")+'</div><h3>移步换景</h3><div class="map-links">'+Z1.filter(a=>a!==s&&t.circles.includes(a.id)).map(a=>Be("warp",a.name,a.id,"warp-link")).join("")+"</div>"+(t.circles.length===1?"<p>点亮其他归元阵后可在此传送。</p>":Be("map","打开舆图","","text-button"))}return'<section class="side-menu scroller">'+i+'<p class="msg">'+e.menuText+"</p>"+Be("back",s.kind==="forge"?"离开":"起身")+"</section>"}dialogue(){const e=this.g,t=e.talking,[s,i]=t.lines[e.line],o=e.line===t.lines.length-1,a=o&&t.options.length?t.options.map(([n,c])=>Be("answer",n,c,"dialog-choice")).join(""):Be("next",o?"告辞　◇":"继续　◇","","dialog-next");return'<section class="dialogue"><div class="talk-copy"><span class="speaker">'+s+"</span><p>"+i+'</p><div class="answers">'+a+"</div></div></section>"}syncLook(){const e=this.g,t=this.layer.querySelector(".shot-time");t&&(t.textContent=ia(e.photoHour)+"　"+Tn(e.photoHour));for(const s of this.layer.querySelectorAll(".preset"))s.classList.toggle("chosen",s.dataset.act==="hour"?Math.abs(Number(s.dataset.id)-e.photoHour)<.025:Number(s.dataset.id)===e.r.air.active.index)}photo(){const e=this.g;return e.hideOverlay?'<div class="photo-small">'+ka("eye","overlay","显示界面")+"</div>":`<div class="camera-tools scroller">
       <header><h3>留影</h3><span class="shot-time">${ia(e.photoHour)}　${Tn(e.photoHour)}</span>${ka("close","photoexit","返回")}</header>
       ${e.zone==="surface"?`<div class="sky-picks">${f2.map(([s,i])=>Be("hour",i,String(s),"preset"+(Math.abs(s-e.photoHour)<.025?" chosen":""))).join("")}</div>
       ${js("时辰",za("sun",e.photoHour,0,23.99))}
       <div class="sky-picks">${Qo.map((s,i)=>Be("front",s.name,String(i),"preset"+(i===e.r.air.active.index?" chosen":""))).join("")}</div>`:""}
       ${js("明暗",za("light",e.r.atmosphere,.25,2))}
       ${js("视野",za("fov",e.camera.fov,25,82,1))}
       ${js("距离",za("zoom",e.camera.range,.68,12))}
       ${js("虚化",za("lens",e.aperture,0,2.4))}
       ${Be("hero",e.hideHero?"显示林洛":"隐藏林洛","","text-button")+Be("overlay","收起面板","","text-button")}
       <p>拖动环视　·　Y 保存原图<br>退出留影后恢复时辰与天气</p>${Be("capture","保存留影")}
    </div>`}display(){const e=this.g,t=e.s,s=e.mode,i=this.layer;this.focusElm=void 0,this.focus=0,s!=="menu"&&s!=="options"&&s!=="confirm"&&this.panels.reset(),this.last=s,i.className="mode-"+s,i.hidden=s==="play"&&!e.touring;let o="";switch(s){case"title":o=this.titleScreen();break;case"play":e.touring&&(o=this.tourBar());break;case"album":o=this.album();break;case"help":o=this.pause();break;case"options":o=this.panels.draw();break;case"menu":o=this.menu();break;case"photo":o=this.photo();break;case"rest":o=this.rest();break;case"talk":o=this.dialogue();break;case"travel":e.passage.active?(i.classList.add("shaft"),o=Be("skip","略过　›","","skip")):o='<div class="travel-name">'+e.transitionLabel+"</div>";break;case"confirm":o='<section class="decision"><p>'+this.message+'</p><div class="link-row">'+Be("reject","返回")+Be("yes","确认")+"</div></section>";break;case"lost":o='<div class="lost-copy">'+mi("魂散","石井村")+"<p>"+(t.souls?"残魂留在倒下之处，寻回可取回 "+t.souls.count+" 修为。":"一念归元，再入山中。")+"</p>"+Be("revive","回到"+st[t.last].name+"归元阵")+"</div>";break;case"intro":o='<div id="shadow-line"><b>黑衣人</b>你以为……只有一把剑？</div>'+Be("skip","略过　›","","skip");break;case"ending":o='<div class="end-copy">'+mi("灰烬","序章 · 完")+'<p>火星落进山风里。很远的地方，传来第一声晨钟。</p><div class="end-stats">'+js("山川志",t.seen.length+" / 13")+js("破敌",t.victories)+js("游历",Mr(t.elapsed))+"</div>"+Be("continue","继续游历")+"</div>";break}i.innerHTML=o+(s==="play"?"":'<div id="notice" hidden></div>'),this.panels.isOpen()&&this.panels.mount(),s==="menu"&&e.tab==="map"&&this.atlas.mount(),s==="album"&&(this.focus=e.tourIndex+1),(s==="title"||s==="talk"||s==="confirm"||s==="lost"||s==="help"||s==="album")&&this.highlight()}arrival(){const e=document.createElement("div");e.className="shaft-arrival",e.setAttribute("aria-hidden","true"),document.body.append(e);const t=e.animate([{opacity:1},{opacity:0}],{duration:229,easing:"ease-out"});t.onfinish=t.oncancel=()=>e.remove()}handle(e,t){const s=this.g,i=s.s;switch(ve(".scroller",this.layer)?.scrollTop,["back","yes","reject","resume","new","rest","capture"].includes(e)||s.sound("click"),e){case"panel":this.panels.act(t);return;case"tour":s.tour(Number(t)||0);return;case"ride":s.ride.toggle(s);return;case"tour-prev":s.tour(s.tourIndex-1);return;case"tour-next":s.tour(s.tourIndex+1);return;case"album":s.pause();return;case"tour-open":s.tour(this.panorama.index);return;case"tour-origin":s.tour(s.tourIndex);return;case"exit-tour":s.title();return;case"new":s.saved?this.confirm("重新启程将覆盖此浏览器中的石井村存档。",()=>s.begin(!1)):s.begin(!1);return;case"resume":s.begin(!0);return;case"play":s.play(!0);return;case"options":s.openSettings();return;case"help":case"manual":s.openTab("manual");return;case"return":s.save(),s.title();return;case"rescue":this.confirm("返回最近点亮的归元阵，途中未击败的敌人会恢复气血。",()=>s.warp(i.last,!0));return;case"next":s.nextLine();return;case"answer":s.endTalk(t);return;case"back":s.goBack();return;case"reject":this.reject();return;case"yes":this.positive();return;case"skip":case"continue":s.key("confirm");return;case"restore":s.rest();return;case"revive":s.awaken();return;case"rest":s.rest(t?Number(t):void 0);return;case"grow":s.grow();return;case"warp":s.warp(t);return;case"upgrade":s.upgrade(t);return;case"tab":s.openTab(t);return;case"map":case"pack":case"journal":s.openTab(e);return;case"track":s.track(t);return;case"weapon":s.equip(t);return;case"art":s.art();return;case"mark":{const a=this.atlas.chosen;a&&(s.pin(a.id==="pin"?null:a.p),s.play(!0),s.events.tip(s.s.pin?"已标记 · "+a.label:"已取消路标"));return}case"unmark":s.pin(null),this.display();return;case"locate":this.atlas.locate();return;case"focus-goal":this.atlas.target();return;case"switch":this.atlas.swap();return;case"minus":this.atlas.scale(-.57);return;case"plus":this.atlas.scale(.57);return;case"capture":s.capture();return;case"hour":s.photoHour=Number(t),ve('[data-opt="sun"]',this.layer).value=t,this.syncLook();return;case"front":s.r.air.previewFront(Number(t)),this.syncLook();return;case"hero":s.hideHero=!s.hideHero,this.display();return;case"overlay":s.hideOverlay=!s.hideOverlay,this.display();return;case"photoexit":s.finishPhoto();return;case"full":document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.notify("当前环境不支持全屏")):this.notify("当前环境不支持全屏");return;default:return}}update(e){const t=this.g;if(this.panels.isOpen()&&this.panels.studio&&(this.panels.studio.orbit(e,t.input.orbitX,t.input.orbitY),this.panels.studio.draw(e,t.s)),this.perf.hidden=t.mode!=="play"||!t.prefs.showFps||t.hud.hidden,!this.perf.hidden){const s=t.r.gl.domElement,i=Math.round(t.fps)+" FPS　"+s.width+"×"+s.height+"　"+["轻量","均衡","精细","极致"][t.r.quality];this.perf.textContent!==i&&(this.perf.textContent=i)}if(this.g.mode==="play"&&this.g.touring&&(this.layer.hidden=this.g.hud.hidden),this.tipTimer>0&&(this.tipTimer-=e,this.tipTimer<=0)){const s=ve("#notice");s&&(s.hidden=!0)}}}const lc=y(),Ch=y(),Dh=y(),Zr=y(),v0=y(),Ds=y(),Gi=y(),Jr=y(),ul=y(),ss=new Ae,Rh=ss.clone(),Yo=ss.clone(),Zo=ss.clone(),Wi=ss.clone(),Vh=ss.clone(),Eh=ss.clone(),Sf=ss.clone(),hc=ss.clone(),Tr=y(0,-1,0),lr=y(),dc=y();function m8(r,e,t,s,i){const o=r.b;Ch.set(.013*k(i*2.3)-.037*s,.904-.079*t+.008*T(i*3.1),-.025*t),o.hip.position.lerp(Ch,e),o.hip.quaternion.slerp(N(-.018,.493,-.039*s),e);for(const a of r0){const n=dt(a),c=n>0,l=o[`thigh${a}`],h=o[`shin${a}`],d=o[`foot${a}`],f=c?-1.071:.099;Dh.copy(l.position).applyQuaternion(o.hip.quaternion).add(o.hip.position),Zr.set(c?-.021:.004,.11,c?.246:-.242),v0.subVectors(Zr,Dh);const p=E(v0.length(),.13,.854);v0.normalize(),Ds.set(c?.849:-.337,-.05,c?-.563:-1),Ds.addScaledVector(v0,-Ds.dot(v0)).normalize();const u=h.position.length(),m=d.position.length(),g=(p*p+u*u-m*m)/(2*p);Gi.copy(v0).multiplyScalar(g).addScaledVector(Ds,tt(W(0,u*u-g*g))),Jr.copy(v0).multiplyScalar(p).sub(Gi),Yo.copy(o.hip.quaternion).invert(),Zo.setFromUnitVectors(ul.copy(h.position).normalize(),Gi.normalize().applyQuaternion(Yo)),Yo.premultiply(Sf.copy(Zo).invert()),Wi.setFromUnitVectors(ul.copy(d.position).normalize(),Jr.normalize().applyQuaternion(Yo)),Vh.copy(Wi).invert().multiply(Yo).multiply(N(0,f,-.006*n)),l.quaternion.slerp(Zo,e),h.quaternion.slerp(Wi,e),d.quaternion.slerp(Vh,e)}}function g8(r,e){const t=r.b;lc.set(0,.144,0),ss.identity();for(const i of[t.scabbard,t.body,t.hip])lc.multiply(i.scale).applyQuaternion(i.quaternion).add(i.position),ss.premultiply(i.quaternion);const s=k(A*e);Rh.copy(N(A/2,0,0)),t.weapon.position.copy(lc).lerp(Zr.set(0,-.004,.847),e),t.weapon.position.x+=.925*s,t.weapon.position.z+=.427*s-.21*k(2*A*e),t.weapon.position.y+=.431*k(2*A*e),t.weapon.scale.copy(t.scabbard.scale).lerp(Zr.set(2.626,1.836,1.74),e),Eh.setFromAxisAngle(Tr,s*2.21),t.weapon.quaternion.copy(ss).slerp(Rh,e).multiply(Eh),t.tassel.rotation.set(-.068-.12*k(9*r.animTime)*e,.197*e,.272*k(7*r.animTime)*e)}function v8(r){const e=r.b;e.root.rotation.set(0,0,0),e.scabbard.add(e.weapon),e.weapon.position.set(0,.144,0),e.weapon.quaternion.identity(),e.weapon.scale.setScalar(1),r.armed=r.sword=r.airborne=!1,r.speed=r.air=0,r.carry.progress=0,r.movement.reset(),r.action("idle",0),r.pose(0)}function b8(r,e,t,s,i,o,a){const n=r.b;r.armed=!1,r.speed=0,r.airborne=!1,r.guard=0,r.hit=0,r.action("idle",0),r.pose(e,!0);const c=M(.071,.93,s),l=M(.14,.94,s),h=.041*k(t*5.71)+.026*T(t*8.3),d=T(t*2.7);n.root.rotation.set(o*l,0,-a*.413*l),m8(r,l,i,a,t),n.body.quaternion.slerp(N(-.118-.428*i+.018*d,-.429+.253*a,-.142*a),l),n.neck.quaternion.slerp(N(.078+.17*i,-.057*a,.084*a),l),n.head.quaternion.slerp(N(.021+.213*i-.57*o,-.056-.559*a,.183*a+.041*d),l),n.knot.rotation.set(-.264-.791*i+h,.17*a,.053*d),n.knotEnd.rotation.set(-.201-.171*i+3.2*h,.291*a,.158*d),n.strap.rotation.set(.41+.21*i+.27*h,a*.44,.201-.29*a);for(const p of r0){const u=dt(p),m=n[`upper${p}`],g=n[`fore${p}`],v=n[`hand${p}`],b=k(s*A),x=i*i;u<0?(lr.set(-.057-.043*i-.115*b,.237-.041*i+.021*d+.047*b,-.289-.121*i-.042*b),lr.x-=.061*a,Ds.set(-.91,-1,.13),dc.set(.194-.128*i+a*.181,.948-.114*x,-.224-.439*x)):(lr.set(.104+.237*i+.267*b,.051+.101*i+.077*a+.023*d+.189*b,.229+.207*i-.17*b),Ds.set(.786,-.846-.266*i,.391),dc.set(-.787+.911*i,-.362-.131*i,.16+.946*i));const w=W(c,.859*b),z=E(v0.subVectors(lr,m.position).length(),.136,.567);v0.normalize(),Ds.addScaledVector(v0,-v0.dot(Ds)).normalize();const S=(z*z+.303**2-.266**2)/(2*z);Gi.copy(v0).multiplyScalar(S).addScaledVector(Ds,tt(W(0,.303**2-S*S))),Jr.copy(v0).multiplyScalar(z).sub(Gi),Zo.setFromUnitVectors(ul.copy(g.position).normalize(),Gi.normalize()),Wi.setFromUnitVectors(Tr,Jr.normalize().applyQuaternion(Yo.copy(Zo).invert()));const j=v0.copy(dc).normalize().applyQuaternion(Yo.copy(Zo).multiply(Wi).invert());hc.setFromUnitVectors(Tr,j),hc.multiply(Sf.setFromAxisAngle(Tr,u<0?-.432-.41*i:.216)),m.quaternion.slerp(Zo,w),g.quaternion.slerp(Wi,w),v.quaternion.slerp(hc,w)}r.fitSleeves();const f=r.mat.uniforms;f.uGrasp.value.set(.17+.164*i,.162+.74*c),f.uSeal.value=c,f.uSteel.value=c*.68,f.uWisps.value.set(a*.011,.001+.004*i,.004+.019*i),f.uMuscle.value.x=.29*i,f.uFocus.value.set(a*.012,-.0026-.0014*i),n.weapon.parent!==n.root&&n.root.add(n.weapon),r.drape?.solve(r,e,c*i),g8(r,c)}const Bh=y(),hr=y(),fc=y(0,1,0),gi=y(),Sa=y(),pc=y(),y8=r=>Math.hypot(r.x/143,(r.z+34)/136),Uh=124;function uc(r,e,t){const s=r.support(e,t);if(!r.limit(e,t)||s<r.water(e,t)-.017||r.blocked(e,t,s+.04,.449,2.07)||Ps(e,t,.962)>s+.882)return null;for(let i=0;i<6;i++){const o=U*i/6;if(H(r.support(e+T(o)*.482,t+k(o)*.482)-s)>.226)return null}return y(e,s,t)}function Gh(r,e,t){const s=Ce(e,t),i=Math.ceil(s/.182),o=e.clone();for(let a=0;a<i;a++){o.lerpVectors(e,t,(a+1)/i);const n=r.support(o.x,o.z);if(H(o.y-n)>.29||r.blocked(o.x,o.z,n+.065,.36,1.7))return!1}return!0}function Wh(r,e=!1){const t=r.position,s=r.world.land,i=t.clone().addScaledVector(r.ride.velocity,e?0:.197),o=uc(s,i.x,i.z);if(o)return o;const a=l=>!r.people.all.some(({a:h})=>h.model.visible&&Ce(h.pos,l)<.87);let n=null,c=e?6.11:23.87;if(e){const l=Math.round(i.x*2),h=Math.round(i.z*2);for(let d=0;d<=12&&!((d-.5)*.5>=c);d++)for(let f=-d;f<=d;f++)for(let p=-d;p<=d;p++){if(W(H(f),H(p))!==d)continue;const u=(l+f)*.5,m=(h+p)*.5,g=ae(u-i.x,m-i.z);if(g>=c)continue;const v=uc(s,u,m);!v||!a(v)||!Gh(s,t,v)||(n=v,c=g)}}for(let l=.61;l<c;l+=.67){const h=Math.ceil(U*l/.8);for(let d=0;d<h;d++){const f=r.camera.yaw+A*Math.ceil(d*.5)*(d%2?-2:2)/h,p=i.x+k(f)*l,u=i.z-T(f)*l,m=uc(s,p,u);if(!(!m||e&&!Gh(s,t,m))&&a(m))return m}}return n}function x8(r,e,t,s,i,o=2.25){const a=ee(42,8+i*1.307);let n=Ps(r,e,1.72)+o;for(let c=1.27;c<=a;c+=1.32){const l=Ps(r+t*c,e+s*c,1.576+c*.044)+o,h=M(a,a*.06,c);n=W(n,V(Ps(r,e,.114),l,h))}return n}class w8{phase="ground";from=y();target=y();pivot=y();chase=3.4;ramp=0;queued=!1;sky=new n3;trail;velocity=y();heading=0;speed=0;bank=0;pitch=0;boost=0;lift=0;elapsed=0;age=0;steps=0;form=0;high=0;startPitch=0;restRange=2.91;restFov=54;restAngle=.02;shadow=0;whoosh=0;enabled=!1;get active(){return this.phase!=="ground"}get descending(){return this.phase==="approach"||this.phase==="landing"}constructor(e){this.trail=vf(e.effects),this.trail(0,this.sky,e.cam)}change(e,t){this.phase=t,this.elapsed=0,e.hud.root.classList.toggle("ascending",this.active),e.mode==="play"&&e.touring&&e.ui.display()}reset(e){if(!this.active)return;this.trail(e.time,this.sky,e.r.cam);const t=e.camera;t.range=this.restRange,t.fov=this.restFov,t.pitch=this.restAngle,this.velocity.setScalar(0),this.form=this.steps=this.pitch=this.bank=this.boost=this.speed=this.lift=this.whoosh=0,this.enabled=!1,v8(e.actor),e.battle.sync(!0),this.change(e,"ground")}toggle(e){if(!e.touring||e.mode!=="play")return;const{actor:t,camera:s}=e;if(this.active)if(this.phase==="takeoff")this.queued=!this.queued;else if(this.phase==="soaring"){const i=Wh(e);if(!i){e.events.tip("此处难以落脚","靠近山路或村中空地，再按一次落剑");return}this.from.copy(t.pos),this.target.copy(i),this.steps=.52+Ce(t.pos,i)/11.6,this.shadow=this.from.y,this.change(e,"approach"),e.sound("wind")}else this.descending&&(this.high=W(this.target.y+10,t.pos.y),this.startPitch=s.pitch,this.change(e,"soaring"),e.sound("bells"));else{if(t.airborne)return;const i=Wh(e,!0);if(!i){e.events.tip("头顶有遮挡","移步到开阔处再御剑");return}e.battle.sync(!0),t.pose(0),this.from.copy(t.pos),this.target.copy(i),this.chase=s.range,this.ramp=0,this.queued=!1,this.steps=Ce(t.pos,i)/5.23,this.restRange=s.range,this.restFov=s.fov,this.restAngle=this.startPitch=s.pitch,this.pivot.copy(t.pos).addScaledVector(fc,1.453),this.heading=t.yaw,this.age=this.form=0,this.enabled=!1,this.high=ee(Uh,W(i.y+12.3,Ps(i.x,i.z,3.19)+4.17)),this.change(e,"takeoff"),e.sound("draw")}}takeoff(e,t){const{actor:s,camera:i}=e,o=this.elapsed-this.steps;if(o<0)return s.yaw=Bs(s.yaw,Oe(this.target.x-this.from.x,this.from.z-this.target.z),18,t),s.pos.lerpVectors(this.from,this.target,this.elapsed/this.steps),s.pos.y=e.world.c.support(s.pos.x,s.pos.z),s.speed=5.23,s.intent=!0,s.action("idle",0),s.pose(t),i.frame(t),!1;this.enabled||(e.sound("rise"),this.enabled=!0,s.intent=!1);const a=k(A*E(o/.354));this.form=M(.037,.766,o),s.yaw=this.heading=Bs(s.yaw,i.yaw,6.3,t);const n=V(this.target.y,this.high,M(.266,1.626,o));return s.pos.copy(this.target),s.pos.y=n+1.238*k(A*E((o-.138)/.763))-.057*a,s.b.hip.position.y-=.086*a,this.pitch=le(this.pitch,.173*k(A*E(o/1.709)),7.6,t),e.input.lookY||(i.pitch=le(i.pitch,ee(this.startPitch,-.231),2.91,t)),o>1.652&&(this.change(e,"soaring"),this.queued&&this.toggle(e)),!0}arc(e,t){const s=e.actor;if(this.phase==="approach"){const i=E(this.elapsed/this.steps),o=M(0,1,i);this.shadow=W(this.shadow,Ps(V(this.from.x,this.target.x,o),V(this.from.z,this.target.z,o),1.54)+2.34);for(let a=1;a<7;a++){const n=V(o,1,a/7);this.shadow=W(this.shadow,Ps(V(this.from.x,this.target.x,n),V(this.from.z,this.target.z,n),1.41)+2.14)}if(this.shadow>s.pos.y+.37){this.elapsed-=t*.985,s.pos.y+=ee(t*32,this.shadow-s.pos.y);return}s.pos.lerpVectors(this.from,this.target,o),s.pos.y=this.shadow,this.velocity.multiplyScalar(Math.exp(-t*6.91)),i===1&&(this.from.copy(s.pos),this.steps=.827+Math.sqrt(this.shadow-this.target.y)*.204,this.change(e,"landing"))}else{const i=E(this.elapsed/this.steps);this.form=M(1.01,.637,i);const o=M(0,.91,i);s.pos.lerpVectors(this.from,this.target,o),s.pos.y+=.737*k(M(.48,.98,i)*A),e.camera.pitch=le(e.camera.pitch,this.restAngle,4*o,t),i>=1&&(this.reset(e),s.pos.copy(this.target),s.action("idle",0),s.pose(0),e.camera.reset(e.camera.yaw,this.restAngle),e.camera.frame(0),e.sound("land"))}this.bank=le(this.bank,0,5,t),this.boost=le(this.boost,0,9,t),this.pitch=le(this.pitch,-.148*this.form,4.52,t)}cruise(e,t){const{actor:s,input:i,camera:o}=e,a=s.pos,n=i.moveX,c=i.moveZ,l=ae(n,c),h=this.age,d=(i.down("run")||i.joyRun)&&l>.055;d&&this.boost<.33&&this.whoosh<=0&&(e.sound("wind"),this.whoosh=1.3),this.whoosh-=t,this.boost=le(this.boost,d?1:0,4.8,t);const f=o.yaw;Sa.set(T(f)*n+k(f)*c,0,k(f)*n-T(f)*c);const p=y8(a);if(p>.85){pc.set(a.x/143,0,(a.z+34)/136).normalize();const Q=M(.85,1.023,p),$=W(0,pc.dot(Sa));Sa.addScaledVector(pc,-$*Q-.47*M(.93,1.06,p))}const u=12.7+this.boost*16.31,m=l>.022?4.23:4.83,g=this.velocity;g.x=le(g.x,u*Sa.x,m,t),g.z=le(g.z,u*Sa.z,m,t);let v=ae(g.x,g.z);const b=M(.1,6.3,v),x=v>.37?Oe(g.x,-g.z):this.heading,w=E(Ue(x-this.heading),-.849,.849);this.bank=le(this.bank,E(2.37*w,-1,1)*b,5.75,t),this.heading=s.yaw=Bs(this.heading,x,7.97,t);const z=Number(i.down("jump"))-Number(i.down("guard")||i.down("roll"));this.high=E(this.high+z*t*(14.3+this.boost*9.29),-6,Uh),z&&(this.high=E(this.high,a.y-7.61,a.y+12));const S=v>.627?g.x/v:0,j=v>.627?g.z/v:0,q=x8(a.x,a.z,S,j,v,2.36),F=Ps(a.x+g.x*t,a.z+g.z*t,1.531)+1.32,L=W(q,F,this.high+.131*k(h*1.724)+.051*k(h*3.133))-a.y,D=E(L*(L>0?4.17:2.01),-17,25.5);g.y=le(g.y,D,L>0?9.4:5.53,t);const R=a.y+g.y*t,B=M(-.14,1.21,R-F),O=B<1?B:1;a.x+=g.x*t*O,a.z+=g.z*t*O,a.y=R,O<1&&v>2&&(g.x*=1-t*2.536*(1-O),g.z*=1-t*2.536*(1-O)),this.pitch=le(this.pitch,.031+.3*E(g.y/20,-1,1)-.067*b+.013*k(h*2.9),4.7,t)}follow(e,t){const{camera:s,actor:i,r:o}=e,a=o.cam;this.age;const n=this.form,c=this.speed,l=E((1.3-a.aspect)/.71),h=s.yaw,d=k(s.pitch),f=T(s.pitch),p=s.range+n*(1.313+c*.715+this.boost*.948)+l*.67,u=V(s.shift*(1-l*.62),.18*l,n);Bh.set(T(h),0,k(h)),gi.set(-k(h)*f,-d,T(h)*f),hr.copy(i.pos).addScaledVector(fc,V(s.lift,1.063,n)).addScaledVector(Bh,u-.173*n*this.bank),this.pivot.lerp(hr,1-Math.exp(-t*17.3)),this.pivot.y=E(this.pivot.y,hr.y-.36,hr.y+.36);let m=e.world.c.cameraDistance(this.pivot,gi,p),g=0;if(n>.37){const b=M(.37,.95,n);for(let x=.23;x<m+.19;x+=.227){const w=this.pivot.x+gi.x*x,z=this.pivot.z+gi.z*x,S=(Ps(w,z,.293)+.55-(this.pivot.y+gi.y*x))/x;if(S>.42){m=ee(m,W(.298,x-.34));break}g=W(g,S*b)}}this.chase=ee(m,le(this.chase,m,6.29,t)),this.ramp=W(g,le(this.ramp,g,3.28,t));const v=this.chase;a.position.copy(this.pivot).addScaledVector(gi,v),a.position.y+=this.ramp*v,a.lookAt(this.pivot),a.rotateZ(-.057*this.bank*n*e.prefs.shake),a.fov=E(s.fov+l*7+n*(.72*c+this.boost*9.231),27,84),a.updateProjectionMatrix(),a.updateMatrixWorld(),i.opacity=M(.39,1.07,v),i.mat.uniforms.uFade.value=i.opacity,o.uniforms.uPlayer.value.copy(i.pos),o.uniforms.uLantern.value.copy(i.pos).addScaledVector(fc,.837)}draw(e){if(!this.active)return;const t=e.actor,s=t.b;this.sky.position.copy(t.pos),this.sky.quaternion.copy(t.model.quaternion).multiply(s.root.quaternion),this.trail(e.time,this.sky,e.r.cam,this.speed,this.boost,this.form,e.hideHero||e.mode==="title"?0:M(.006,.316,this.form),!1)}frame(e,t){if(this.elapsed+=t,this.age+=t,this.phase==="takeoff"){if(!this.takeoff(e,t))return}else this.phase==="soaring"?this.cruise(e,t):this.arc(e,t);this.active&&(this.speed=le(this.speed,E(this.velocity.length()/26),9,t),b8(e.actor,t,this.age,this.form,this.speed,this.pitch,this.bank),this.follow(e,t),this.draw(e))}}const k8="洛我铺不风卷走十捡旧竹都回说炉火住湖出初雾屋书口处水谁破福路龙送归古树寻找户灰外宫物父胡问公从好东顾空再吹护光药篓葫芦取武穗束叔忽悟",z8="是之纸你一心急今听青去起字林西给剑些只记道近有井死时边轻着里系醒见请前石神间沉事铁信谁十息渠袭气片借箭叶云影儿披昨击",S8="来把半爹大下上白害他花山藏散好到发家法看话吧桃拿我当那张找潭开药熄满亮饭它早还让帮向黑光再想淬哎怕关长路声交",M8="把半别铺怕冒边没吗么门片病帮买每不背陪朋婆百风方白慢马黑满明命跑破木名发法问莫枚扶放饭配瓶封",Hh=/[，。、“”？！…：；]/;class d1{beats=[];duration=0;jaw=0;round=0;stretch=0;beat=0;blink=0;phrase=0;breath=0;gaze=0;expression="neutral";begin(e,t="neutral"){this.expression=t,this.beats=[];const s=t==="grief"?1.36:t==="urgent"?.83:t==="surprise"?1.09:1;let i=0,o=.137;for(let a=0;a<e.length;a++){const n=e[a],c=e[a+1];if(Hh.test(n)){o+=n==="…"?.29:n==="。"?.36:n==="，"?.214:.112,i=0;continue}const l=i===0,h=!c||Hh.test(c),d=z8.includes(n),f=k8.includes(n),p=h?.94:l?.85:i%3===1?.47:.14,u=(S8.includes(n)?.727:d?.316:f?.526:.47)*(.86+.23*p),m=s*(.143+.061*p+(h?.042:0));this.beats.push({start:o,duration:m,jaw:u,round:f?.68:0,spread:d?.55:0,close:M8.includes(n)?.895:0,swing:p}),o+=m,i++}this.duration=o}sample(e){this.jaw=this.round=this.stretch=this.beat=this.blink=this.gaze=0;const t=this.duration;this.phrase=M(.01,.31,e)*M(t+.33,t-.06,e),this.breath=M(0,.25,e)*M(.76,.27,e);for(const s of this.beats){const i=(e-s.start)/s.duration;if(i<-.56)break;if(i>2)continue;const o=M(-.17,.42,i)*M(1.33,.58,i),a=s.close*M(-.39,.04,i)*M(.39,.08,i);if(this.jaw=W(this.jaw,s.jaw*o),this.round=W(this.round,s.round*M(-.27,.33,i)*M(1.38,.59,i)),this.stretch=W(this.stretch,s.spread*o),a>.06&&(this.stretch=-a),this.beat=W(this.beat,s.swing*k(A*E((i+.17)*.68))),s.swing>.9&&s.start+s.duration<t-.3){const n=e-s.start-s.duration;this.gaze=W(this.gaze,M(-.093,.081,n)*M(.38,.16,n)),(this.expression==="grief"||this.expression==="concern"||s.start>1.72)&&(this.blink=W(this.blink,M(-.01,.049,n)*M(.198,.069,n)))}}this.jaw*=1+ee(0,this.stretch),this.stretch=-this.stretch}}function Zi(r,e,t,s,i,o){const{b:a,mat:n}=r,c=n.uniforms,{expression:l,phrase:h,beat:d,gaze:f}=t,p=l==="grief"?1:0,u=l==="surprise"?1:0,m=l==="warm"?1:0,g=l==="resolve"?1:0,v=l==="urgent"?1:0,b=l==="concern"?1:0,x=M(.01,u?.143:.36,s),w=x*(.57+.43*h)*(e?1:.56),z=p*M(.13,.61,s)*(1-.46*h),S=e?f:0,j=u*M(1.24,.35,s)*x,q=m*(.71+.29*k(1.5*s)),F=c.uFace.value,P=c.uFocus.value,L=e?i:0;c.uSpeak.value=L,F.x=w*(.58*q-.41*p-.21*b-.42*v-.16*g),F.y=e?t.round:0,F.z=w*(.37*v-.32*g-.19*q-.18*p+.26*b)+.91*j,F.w=e?t.stretch:.13*(b+p)*w;const D=t.breath*(.25+.54*u+.21*p),R=E(z+.31*S+.14*b*w),B=e?d*.027+t.breath*.023:0,O=.013*k(r.animTime*2.13)+.024*k(1.36*s+.4);a.body.rotation.x+=.061*j-.066*z-.064*v*w+.022*D,a.body.rotation.y+=O*w,a.neck.rotation.x+=.046*j-.056*R-B*.38,a.head.rotation.x+=.053*j-.082*R-.028*g*w-B*.64,a.head.rotation.z+=w*(.055*(q+b)-.042*p)+O*.54,a.head.rotation.y+=.044*S-.021*u*w,P.y=E(o*.019-.009*R+.0034*j,-.009,.009),P.x=E(.011*r.look-.005*S+.0028*Math.tanh(9*k(2.51*s+.3)),-.012,.012);const Q=e?t.blink:M(.24,.301,s)*M(.43,.33,s)*(.89*p+.8*b);c.uBlink.value=W(c.uBlink.value,Q);const $=e?M(.173,.768,s)*M(2.768,1.25,s)*(.821+.104*k(5*s)):0,_=p+b*.36,C=$*(.64+.43*m+.68*u),G=$*(g+v),I=$*_;a.upperL.rotation.x+=.34*C+.398*G+.187*I,a.upperL.rotation.z-=.107*C+.114*G,a.foreL.rotation.x+=.92*C+.63*G+1.27*I,a.foreL.rotation.y+=.26*C+.223*G+.168*I,a.handL.rotation.z-=.632*C,a.handL.rotation.y+=.544*G-.64*C,c.uGrasp.value.y=E(c.uGrasp.value.y+.32*I-.161*C),r.fitSleeves()}const vi=y(),mc=y(),Oh=y(),gc=y(),vc=y();function Nh(r,e){return e.copy(r.pos).addScaledVector(j8,r.model.scale.y*(r.role==="elder"?1.614:1.641))}const j8=y(0,1,0);function Qh(r){r.mat.uniforms.uSpeak.value=0,r.mat.uniforms.uFace.value.set(0,0,0,0),r.tilt=0,r.look=0}class q8{direction=y();offset=y();timer=0;jaw=0;line=new d1;prior=-1;focus;partner;tilt=0;span=1.4;height=1.03;half=1;end(e){Qh(e.actor),this.partner&&Qh(this.partner),this.focus=void 0,this.partner=void 0,this.prior=-1,this.timer=0,e.r.displayPass.uniforms.lens.value.set(0,0)}select(e,t,s){const i=!this.focus,{direction:o,offset:a}=this;o.copy(s.pos).sub(t.pos),o.y=0,o.lengthSq()<.001&&o.set(k(t.yaw),0,-T(t.yaw)),o.normalize();const n=e.r.cam.aspect,c=Ce(s.pos,t.pos),l=E(c*1.063,1.33,2.487)+(i?.206:0);Nh(t,vi);const h=t===e.actor?-1:1;Oh.set(-o.z*h,0,o.x*h);let d=-1e5,f=i?1:this.half;const p=E(Oe(.66,c),.32,.749);for(const u of[f,-f])for(const m of[p,p+.24,p+.53,.926,1.211]){mc.copy(o).multiplyScalar(T(m)).addScaledVector(Oh,u*k(m)).normalize();const g=e.world.c.cameraDistance(vi,mc,l),v=2.1*ee(1,g/l)-H(m-p)*.68-(u===f?0:.47);v<=d||(d=v,this.half=u,this.span=g,a.copy(mc))}this.height=(i?1.287:t===e.actor?.91:1.012)*W(1,ee(1.58,1.15/n)),this.focus=t,this.tilt=(s.model.scale.y-t.model.scale.y)*.574+s.pos.y-t.pos.y+.062}frame(e,t){const{actor:s,people:i,camera:o,r:a}=e,n=e.talking,c=i.get(n.who);if(!c?.model.visible){s.action("idle",0),s.pose(t),o.frame(t);return}this.partner=c;const[l,h,d]=n.lines[e.line],f=l==="林洛"?s:c,p=f===s?c:s;this.prior!==e.line&&(this.timer=this.jaw=0,this.prior=e.line,this.line.begin(h,d));const u=this.timer+=t,m=Oe(c.pos.x-s.pos.x,s.pos.z-c.pos.z);s.yaw=Bs(s.yaw,m,13,t),s.look=.036*k(e.time*.93),this.line.sample(u),this.jaw=le(this.jaw,this.line.jaw,34,t);const g=.019*this.line.beat+.053*k(A*M(0,.37,u))+.017*this.jaw,v=c.pos.y-s.pos.y+(c.model.scale.y-1)*1.61;s.tilt=E(Oe(v,W(1,Ce(s.pos,c.pos))),-.254,.267)*.86-(f===s?g:0),s.action("idle",0),s.pose(t),c.b.head.rotation.x-=f===c?g:-s.tilt*.56,c.b.head.rotation.z+=.014*k(u*1.67);for(const F of[s,c])Zi(F,F===f,this.line,u,this.jaw,F===s?s.tilt:-s.tilt);this.focus!==f&&this.select(e,f,p),Nh(f,vi);const b=this.span,x=b*(1-.055*M(0,6,e.sceneTime)),w=this.height,z=a.cam,S=z.aspect,j=E((S-.55)/1.16);gc.copy(vi).addScaledVector(this.offset,x),gc.y+=E(this.tilt,-.19,.22)+.014*k(e.time*.83),vc.copy(vi).addScaledVector(this.direction,.166*j+.012),vc.y-=w*(S<1?.194:.173),z.position.copy(gc),z.fov=E(360/A*Math.atan(w/(2*b)),23,72),z.updateProjectionMatrix(),z.lookAt(vc),z.updateMatrixWorld();const q=vi.applyMatrix4(z.matrixWorldInverse);a.displayPass.uniforms.lens.value.set(-q.z-.054,.97),a.uniforms.uPlayer.value.copy(s.pos),a.uniforms.uLantern.value.copy(s.pos),a.uniforms.uLantern.value.y+=.84}}const bc=y(),Mf=y(),T8=y();function Es(r,e,t,s,i=1,o=0,a=e==="R"?s0:en){i<=0||(r.model.worldToLocal(bc.copy(t)),bc.sub(Mf.copy(a).applyQuaternion(s)),tn(r,e==="R",bc,s,i,o))}const F8=[new Ki("L"),new Ki("R")];function $h(r,e,t){if(e<=0)return;const{b:s,model:i}=r,o=r.role==="smith",a=k(A*e),n=o?.479-.073*t:.564-.026*t;s.hip.position.y=V(s.hip.position.y,n,e),s.hip.position.z+=e*(o?.052:.027)+.032*a,s.hip.rotation.y=V(s.hip.rotation.y,o?-.047:.149,e),s.hip.rotation.z+=e*(o?-.038:.062);for(const c of F8){const{d:l}=c,h=!o&&l===-1,d=M(l===1?.05:0,l===1?.962:.889,e),f=V(l*.159,l*(h?.303:o?.202:.164),d),p=o?-.01:.084,u=V(.054*l+p,h?-.389:o?.405-.088*t:.47,d),m=h?.015:-1.299*M(.029,.947,d),g=h?.094:.076,v=.104/i.scale.y+.104*(i.scale.y-1),b=h?v:v*Math.cos(m)-(o?.181:.192)*k(m);c.goal.set(f,b+g*k(A*d),u),c.orient.setFromEuler(new Os(m,-l*(h?.574:.186),l*(h?.006:.113),"YXZ")),c.pole.set(l*(o?.211:h?.664:.208),0,-1).normalize(),c.solve(s,d)}}function Ie(r,e,t,s,i=t,o=.87,a=0){const{r:n,actor:c}=r,l=n.cam,h=s*W(1,1.46/l.aspect);l.position.copy(e),l.fov=E(360/A*Math.atan(.5*h/W(.08,e.distanceTo(t))),16,81),l.updateProjectionMatrix(),l.lookAt(t),a&&l.rotateZ(a),l.updateMatrixWorld();const d=-T8.copy(i).applyMatrix4(l.matrixWorldInverse).z;n.displayPass.uniforms.lens.value.set(d,o),n.uniforms.uPlayer.value.copy(c.pos),n.uniforms.uLantern.value.copy(c.pos),n.uniforms.uLantern.value.y+=.87}const Ih=s0.clone().add(y(0,0,-.362).applyAxisAngle(y(1,0,0),.081)),A8=new Ae().setFromEuler(new Os(.106,-.71,A/2,"YXZ")).multiply(new Ae().setFromAxisAngle(y(1,0,0),-.081));class P8{at=y();rotation=new Ae;grounded=!1;detached=!1;head=y();restore(e){const t=e.people.cast.get("father"),s=t.hammer;this.detached&&t.a.b.handR.add(s),s.position.setScalar(0),s.scale.setScalar(1),s.quaternion.identity(),s.visible=!0,this.detached=this.grounded=!1}fall(e,t){const s=e.people.cast.get("father").hammer;this.detached||(s.updateWorldMatrix(!0,!1),this.at.copy(Ih).applyMatrix4(s.matrixWorld),s.getWorldQuaternion(this.rotation).normalize(),e.world.surface.add(s),this.detached=!0);const i=E(t*.744,0,.927),o=this.head.copy(this.at);o.x-=.623*i-.285*i*i,o.z+=.268*i-.113*i*i;const a=e.world.c.sole(o.x,o.z)+.079,n=(Math.sqrt(.14**2+19.62*W(0,this.at.y-a))-.14)/9.81,c=E(i/W(.01,n)),l=W(0,i-n);o.y=this.at.y-.14*i-4.905*i*i,i>=n&&(o.y=a+.031*k(A*E(l/.15))+.005*k(A*E((l-.153)/.072)),!this.grounded&&t<1.38&&e.events.cue("forge",o,.88),this.grounded=!0),s.quaternion.copy(this.rotation).slerp(A8,c),s.rotateZ(.382*k(A*c)+.112*k(47*l)*Math.exp(-l*9)),s.scale.setScalar(V(1.066,1,c)),s.position.copy(o).sub(Mf.copy(Ih).multiplyScalar(s.scale.x).applyQuaternion(s.quaternion))}}function L8(r){const e=new $e,t=4143413,s=11633742,i=14068848,o=[[-37,-11],[-33,-16],[-20,-18],[1,-19],[23,-17],[34,-12],[39,-3],[39,4],[33,13],[25,16],[14,17],[6,17],[3,14],[1,17],[-16,18],[-33,16],[-37,11],[-30,9],[-32,6],[-39,4],[-34,2],[-32,-1],[-37,-3],[-39,-8]],a=(c,l,h=1)=>y(o[c][0]*.001*h,l,o[c][1]*.001*h);for(let c=0;c<o.length;c++){const l=(c+1)%o.length,h=c>15?9470071:5984323;e.panel(a(c,-.0024),a(l,-.0024),a(l,.0024),a(c,.0024),"steel",h);for(const d of[-1,1]){const f=u=>a(u,d*.00358,.954);e.panel(a(c,d*.0024),a(l,d*.0024),f(l),f(c),"metal",h);const p=y(0,d*.00358,0);e.panel(f(c),f(l),p,p,"steel",t,.058,.036),c<15&&e.rod(a(c,d*.00365,.848),a(l,d*.00365,.848),52e-5,51e-5,"bronze",s,5)}}const n=oe(9188);for(const c of[-1,1]){const l=e.frame(0,c*.00365,0,N(c>0?0:A));for(let h=0;h<48;h++){const d=n()*.059-.027,f=(n()-.5)*.026;l.rod(y(d,0,f),y(d-.0016-.006*n(),0,f-.0019*n()),11e-5,4e-5,"metal",Z(8546393,.24+n()*.69),4)}l.ring(.011,0,0,.0118,.0118,79e-5,"bronze",s,35,6),l.ring(.011,0,0,.0099,.0099,42e-5,"bronze",i,31,5),l.ring(.03,0,0,.00361,.00361,.00113,"metal",9863529,17,5),l.ball(.03,0,0,.0027,41e-5,.0027,"metal",1382176,9);for(const h of[-1,1]){const d=(f,p)=>y(f*.001,44e-6,p*.001*h);l.tube([d(19,6),d(15,3.3),d(14.3,0),d(10,3.2),d(7,1.6),d(1,1),d(-7,4),d(-14,4),d(-18,11),d(-23,9),d(-29,11)],[37e-5,78e-5,.0012,.00114,91e-5,.001,86e-5,71e-5,8e-4,54e-5,37e-5],"bronze",i,6),l.tube([d(9,2.7),d(9,6),d(12.3,7),d(13,5.3)],65e-5,"bronze",s,5),l.tube([d(-11,4),d(-18,1),d(-21,4),d(-28,5)],49e-5,"bronze",s,5),l.tube([d(-4,4),d(-6,9.2),d(-12,12)],68e-5,"bronze",s,5)}}return e.finish(r.r,r.world.surface,"旧铁片 · 根纹")}const Ma=y(0,1,0),jf=y(.031,-.086,.005),qf=y(-.029,-.085,.005),io=.572,C8=new Tt().makeBasis(y(0,0,-1),y(-1,0,0),y(0,1,0)),Yh=new Ae().setFromRotationMatrix(C8),_h=r=>r.socket("head",y(0,.058,-.097)),yc=(r,e,t)=>N(r,e).multiply(N(0,-A/2+t));function dr(r){r.action("idle",0),r.look=r.tilt=0,r.speed=0,r.walk=0,r.movement.reset(),r.pose(0)}function xc(r,e,t,s,i){Es(r,e,t,s,i,.24,e==="L"?jf:qf);const o=r.b[`hand${e}`].quaternion,a=r.b[`fore${e}`].quaternion,n=Ue(2*Math.atan2(o.y,o.w)),c=N(0,E(n,-2.1,2.1)*.84*i);a.multiply(c),o.premultiply(c.invert())}class D8{origin=y();headYaw=0;guideYaw=0;stamp=-1;clock=0;mouth=0;voice=new d1;piece;donor=y();receiver=y();spin=new Ae;turned=new Ae;active=!1;start(e){if(this.active=e.talking?.who==="guide"&&e.s.chapter===4,!this.active)return;const t=e.actor,s=e.people.get("guide");this.origin.copy(t.pos),this.headYaw=t.yaw,this.guideYaw=s.yaw,this.piece||(this.piece=L8(e)),this.stamp=-1,this.piece.visible=!1;const i=s.pos.x+k(io)*1.046,o=s.pos.z-T(io)*1.046;t.pos.set(i,e.world.c.support(i,o),o),t.yaw=io-A,s.yaw=io,dr(t),dr(s)}end(e){if(!this.active)return;this.active=!1;const t=e.actor,s=e.people.get("guide");this.piece.visible=!1,t.pos.copy(this.origin),t.yaw=this.headYaw,s.yaw=this.guideYaw,dr(t),dr(s),s.mat.uniforms.uSpeak.value=0,s.mat.uniforms.uFace.value.setScalar(0)}frame(e,t){const s=e.actor,i=e.people.get("guide"),o=e.line,[a,n,c]=e.talking.lines[o],l=a==="林洛";o!==this.stamp&&(this.stamp=o,this.clock=this.mouth=0,this.voice.begin(n,c));const h=this.clock+=t;this.voice.sample(h),this.mouth=le(this.mouth,this.voice.jaw,34,t);const d=(_,C,G)=>y(_*T(io)+G*k(io),C,_*k(io)-G*T(io)).add(i.pos),f=o===2?M(2.73,3.76,h):o>=3?1:0,p=o<3?0:o===3?h:4.7+h,u=M(0,.959,p),m=M(.308,1.16,p),g=M(1.38,1.657,p),v=M(1.634,2.338,p),b=M(1.831,2.644,p),x=M(2.033,3.154,p),w=o===4?M(.76,2.09,h):0,z=o===0?.082*(1-M(.46,1.27,h)):0,S=M(.217,.873,p);i.tilt=-.053-.236*f+.21*b,i.look=-.137*f+.143*b;const j=o===4?M(1.93,3.21,h):0;s.tilt=.019-z-.425*S+.041*x-.059*w+.286*j,s.look=.102*S-.131*x+.03*j,i.pose(t,!0),s.pose(t,!0),Zi(i,!l,this.voice,h,this.mouth,i.tilt),Zi(s,l,this.voice,h,this.mouth,s.tilt),i.b.body.rotation.y-=f*.103*(1-b),i.b.body.rotation.x-=.052*u*(1-b),s.b.body.rotation.y+=.131*S-.061*x,s.b.body.rotation.x-=.083*S+.061*w,s.b.neck.rotation.x-=.075*S,s.b.head.rotation.z+=.029*x,o===4&&(s.mat.uniforms.uFace.value.x-=.2+.16*w);const q=M(1.112,1.512,p),F=d(-.125+.006*q,1.258-.016*q+.0018*k(5.7*p),.517+.009*q),P=d(-.145-.061*v,1.154+.112*v,.226+.105*v).lerp(F,u*(1-v));P.y+=.067*k(u*A)+.071*k(A*v)+.019*(1-q)*u;const L=d(-.215,1.019,.764).lerp(F,m);L.y-=.057*k(A*m)+.019*(1-q)*m;const D=k(p*2.864);L.lerp(d(-.072+.095*w+.004*D,1.344+.019*w+.006*k(2.53*p+.6),.707+.113*w+.003*D),x);const R=(.351+.042*D+.019*k(4.13*p))*x+.753*w,B=yc(1.161+.421*u-.496*v,-.247+.084*u,-.58*(1-u)-.413*v),O=yc(1.349+.146*m+.353*x+.782*w,.173+.298*x+.217*w,R);xc(i,"L",P,B,f*(1-b)),xc(s,"R",L,O,m),i.mat.uniforms.uGrasp.value.y=V(i.mat.uniforms.uGrasp.value.y,.79-.668*M(.973,1.531,p),f),s.mat.uniforms.uGrasp.value.x=V(s.mat.uniforms.uGrasp.value.x,.034+(.129+.023*D)*x+.735*w,m);const Q=M(.866,1.146,p)*M(2.316,1.77,p);if(s.mat.uniforms.uPresent.value.x=Q*.589+.13*x*(1-w),i.mat.uniforms.uPresent.value.y=Q*.789,o===4){const _=M(.221,1.877,h),C=L.clone().add(d(-.013+.057*(1-w),-.05+.023*w,-.066-.137*(1-w)).sub(i.pos)),G=yc(1.864+.388*w,-.855-.579*w,.385+.954*w);xc(s,"L",C,G,_),s.mat.uniforms.uGrasp.value.y=V(.21,.38,_),s.mat.uniforms.uBlink.value=Math.max(s.mat.uniforms.uBlink.value,M(1.18,1.52,h)*M(2.137,1.765,h)*.881)}s.finishPose(t),i.finishPose(t);const $=this.piece;$.visible=f>.228,i.socket("handL",this.donor.copy(jf)),s.socket("handR",this.receiver.copy(qf)),$.position.copy(this.donor).lerp(this.receiver,g),i.b.handL.getWorldQuaternion(this.spin).multiply(Yh),s.b.handR.getWorldQuaternion(this.turned).multiply(Yh).multiply(N(0,A)),$.quaternion.copy(this.spin).slerp(this.turned,g),o===3&&h>=1.53&&h-t<1.53&&e.events.cue("take",$.position,.47),this.camera(e,d,h,_h(i),_h(s),$.position)}camera(e,t,s,i,o,a){const n=e.line,c=M(0,4.61,s);if(n===0){const l=t(-1.696+.41*c,1.614-.08*c,1.79-.13*c),h=i.clone().lerp(o,.218-.106*c).addScaledVector(Ma,-.142);Ie(e,l,h,1.157-.235*c,i,.89)}else if(n===1){const l=t(-.738+.124*c,1.72-.128*c,-.288+.141*c),h=o.clone().lerp(i,.137).addScaledVector(Ma,-.101);Ie(e,l,h,.747-.086*c,o,1.084)}else if(n===2||n===3&&s<.679||n===3&&s>4.773){const l=n===2?c:n===3&&s>4.773?1-M(4.78,9.4,s):1,h=t(-.712+.103*l,1.576+.012*l,1.372-.164*l),d=n===3&&s<.679?M(0,.723,s):0,f=i.clone().lerp(o,.066).addScaledVector(Ma,-.081-.157*d);Ie(e,h,f,.793-.078*l+.211*d,i,.972)}else if(n===3){const l=M(1.763,3.464,s),h=t(-.656+.341*l,1.548+.305*l,.719+.368*l),d=a.clone().addScaledVector(Ma,-.043+.033*l);Ie(e,h,d,.462-.198*l,a,1.071,.017*k(A*l))}else{const l=t(-.74+.182*c,1.425+.19*c,-.227+.118*c),h=o.clone().lerp(a,.291-.116*c);h.addScaledVector(Ma,-.047),Ie(e,l,h,.782-.132*c,o,.921)}}}const R8=y(),V8=y(0,1,0),E8=y(0,0,-1),ao=y(),fr=y(),Xh=y(),wc=y(),kc=new Ae,Kh=new Ae,B8=new Tt,zc=r=>r.socket("head",y(0,.055,-.099)),qs=(r,e,t)=>y(r,e,t).add(F0);class U8{origin=y();yaw=0;stamp=-1;mouth=0;clock=0;text=new d1;memory=!1;loose=!1;beats=0;active=!1;start(e){const{actor:t,talking:s}=e;this.memory=s?.who==="memory",this.active=this.memory||s?.who==="father"&&e.s.chapter===2,this.active&&(this.origin.copy(t.pos),this.yaw=t.yaw,this.stamp=-1,this.loose=!1,this.beats=0,t.tilt=t.look=0,t.movement.reset(),t.action("idle",0),t.pose(0),this.memory&&(e.people.billet.visible=!1))}end(e){if(!this.active)return;const{actor:t,people:s}=e,i=s.get("father");if(this.active=!1,t.pos.copy(this.origin),t.yaw=this.yaw,t.look=t.tilt=0,this.loose){const o=t.b;o.scabbard.add(o.weapon),o.weapon.position.set(0,.144,0),o.weapon.scale.setScalar(1),o.weapon.quaternion.identity(),this.loose=!1}s.billet.visible=!0,t.mat.uniforms.uWeld.value.w=0,t.movement.reset(),t.pose(0),i.workWeight=0,i.tilt=i.look=0,i.action("idle",0),i.pose(0)}frame(e,t){const[s,i,o]=e.talking.lines[e.line];this.stamp!==e.line&&(this.stamp=e.line,this.clock=this.mouth=0,this.text.begin(i,o)),this.clock+=t,this.text.sample(this.clock),this.mouth=le(this.mouth,this.text.jaw,34,t),this.memory?this.embers(e,t):this.repair(e,t,s==="林洛")}emote(e,t){Zi(e,t,this.text,this.clock,this.mouth,e.tilt)}embers(e,t){const{actor:s,line:i}=e,o=s.b,a=this.clock,n=M(0,4.5,a),c=i===0?M(.29,2.454,a):1,l=i===0?0:i===1?M(.04,1.96,a):1,h=i===2?M(.224,2.81,a):0,d=.014*k(a*2.75),f=M(1.3,2.17,a);s.pos.set(10.309,e.world.land.support(10.309,-6.121),-6.121),s.yaw=.653,s.look=-.027+.07*c,s.tilt=-.107-.241*c,s.action("idle",0),s.pose(t,!0),this.emote(s,!0),o.body.rotation.x-=.138*c+.066*l+.051*h,o.body.rotation.y+=.096*c,o.neck.rotation.x-=.051*h,o.head.rotation.z+=.048*h,o.head.rotation.x+=.04*l-.094*h+d,s.mat.uniforms.uFace.value.x-=.213*h,s.mat.uniforms.uBlink.value=W(s.mat.uniforms.uBlink.value,h*.686);const p=k(A*l),u=l*.029+.01*h,m=_o.clone().add(y(-.031+u,.004+.104*p+.002*d,.026-u*.846));Es(s,"R",m,N(.507+.362*p,-.163-.054*l,-.127-.151*l),l,.17),s.mat.uniforms.uGrasp.value.x=.19+.576*M(.654,1,l)-.127*h,s.finishPose(t);const g=zc(s);if(i===0){const v=qs(-2.971+.38*n,1.269-.145*n,2.937-.642*n),b=g.clone().lerp(F0,.386);Ie(e,v,b.clone().add(y(.065,-.117,0)),2.473-.345*n,b,.49),a>=.813&&a-t<.813&&e.events.cue("forge",F0,.298)}else if(i===1){const v=_o.clone().add(y(.802-.122*n,.356+.051*n,.888-.267*n)),b=_o.clone().add(y(-.062+.078*l,.033+.068*p,.016));Ie(e,v,b.clone().add(y(-.083*(1-l),-.018+.034*l,0)),.59-.146*f,b,1.05),a>=1.724&&a-t<1.724&&e.events.cue("take",_o,.29)}else{const v=g.clone().add(y(.557+.194*n,.067-.301*n,-1.517+.246*n)),b=g.clone().add(y(.153,-.062+.012*h,-.029));Ie(e,v,b,.812-.171*n,g,1.02)}}placeBlade(e,t,s,i=0){const o=e.actor,a=o.b;this.loose||(o.model.add(a.weapon),e.people.billet.visible=!1,this.loose=!0),fr.copy(s).normalize().negate(),wc.crossVectors(fr,V8).normalize(),Xh.crossVectors(wc,fr),Kh.setFromRotationMatrix(B8.makeBasis(wc,fr,Xh)),a.weapon.position.copy(o.model.worldToLocal(R8.copy(t))),a.weapon.quaternion.copy(o.model.quaternion).invert().multiply(Kh),a.weapon.scale.setScalar(1),o.carry.tassel(o,0),o.mat.uniforms.uSteel.value=0,o.mat.uniforms.uWeld.value.set(F0.x,F0.y,F0.z,i)}repair(e,t,s){const{actor:i,line:o}=e,a=this.clock,n=e.people.get("father"),c=M(0,3.84,a),l=o===3?M(.136,.793,a):0,h=o===2||o===3,d=o===4,f=o===1?M(1.688,3.287,a):0,p=o===1?M(.44,1.638,a):o>=2?1:0;n.model.visible=!0;const u=d?10.131:9.977,m=d?-6.066:-6.415;i.pos.set(u,e.world.land.support(u,m),m),i.yaw=d?1.39:1.689,i.look=d?-.38:-.193+.962*l,i.tilt=.042-.305*p+.337*l,i.action("idle",0),i.pose(t,!0),this.emote(i,s),i.b.body.rotation.y+=.473*l,i.b.body.rotation.x-=.054*p-.12*l,i.b.foreL.rotation.x+=.519*l;const g=E((a-.194)/1.389,0,1.956);let v=o===2?V(g%1,.482,M(1.553,1.933,g)):o===3?.482:0;const b=o===2&&this.beats<2&&g>=this.beats+Di;if(b&&(v=Di),n.workWeight=h?1:f,n.yaw=h?.205:d?-.416:V(-1.199,.205,f),n.look=d?.638:h?.076+.294*l:.137-.143*f,n.tilt=h?.251*l:-.042,n.action("work",v),n.pose(t),this.emote(n,!s),n.b.neck.rotation.x+=.153*l,n.workWeight>0&&nd(n),b&&(this.beats++,e.events.cue("forge",F0.clone(),1,n)),h){ao.copy(F0).addScaledVector(Br,.558),ao.y-=.009;const z=o===2?1-.165*M(.861,1.47,a)-.835*M(2.248,3.953,a):0;this.placeBlade(e,ao,Br.clone().negate(),z)}else d&&this.receipt(e,n,a);n.finishPose(t),i.finishPose(t);const x=zc(i),w=zc(n);if(o===0){const z=qs(-.032+.134*c,.58+.107*c,-.915-.133*c);Ie(e,z,x.clone().add(y(.229,-.154,.023)),1.082-.11*c,x,.923)}else if(o===1){const z=qs(-1.713+.487*c,.65-.097*c,-.47+.018*c);Ie(e,z,w.clone().add(y(-.091,-.133,-.107)),.967+.109*c,w,.941)}else if(o===2&&a<3.283){const z=M(0,3.317,a),S=qs(-.037,.045-.038*z,.012),j=qs(.448+.131*z,.509+.212*z,-.951+.357*z);Ie(e,j,S,.638-.261*z,F0,.917)}else if(o===2){const z=qs(-1.398,.799-.117*c,-.587);Ie(e,z,w.clone().add(y(0,-.091,-.133)),.771,w,1.06)}else if(o===3){const z=qs(-.353,.74+.128*l,-.75+.11*l);Ie(e,z,x.clone().add(y(.135,-.088,.057-.212*l)),.777-.01*c,x,.92)}else if(a<1.946){const z=i.socket("weapon"),S=qs(-.502,.286+.352*c,-.454+.106*c);Ie(e,S,z.clone().add(y(.16,-.014,.026)),.682+.117*c,z,1.06)}else{const z=qs(-2.122+.396*c,.773-.148*c,-.217);Ie(e,z,w.clone().add(y(-.064,-.097,-.137)),.881,w,.873)}}receipt(e,t,s){const i=e.actor,o=M(.186,1.239,s),a=M(1.297,2.218,s),n=M(1.764,3.134,s),c=.041*k(A*o);ao.set(10.369-.097*n,13.189+.026*o+.037*n+c,-6.354-.068*n);const l=y(.948,.174+.206*n,-.227-.344*n).normalize();this.placeBlade(e,ao,l);const h=ao.clone().addScaledVector(l,.441);h.y-=.03+.176*a,Es(t,"L",h,N(.032,1.427,1.518),1-a,.374),t.mat.uniforms.uGrasp.value.y=.057+.11*a;const d=l.clone().applyQuaternion(kc.copy(i.model.quaternion).invert());kc.setFromUnitVectors(E8,d).multiply(N(0,0,-1.471-.126*n)),Es(i,"R",ao,kc,o,1.997),i.mat.uniforms.uGrasp.value.x=.13+.87*M(.881,1.28,s),this.beats<3&&o>=1&&(this.beats=3,e.events.cue("draw",ao.clone(),.45,i))}}const Tf=7.26,ja=3.53,Zh=4.229,G8=y(0,0,-1),W8=y(),Sc=y(),H8=y(),O8=new Ae,N8=N(A/2),bi=(r,e,t,s)=>M(e,t,r)*M(s,t,r);class Q8{center=y();text=new d1;hammer=new P8;mouth=0;last=-1;clock=0;frameFocus=y();place=(e,t,s)=>y(e,t,s).add(this.center);start(e){const{actor:t}=e;this.center.set(1.24,e.world.c.support(1.24,-104.27),-104.27),this.last=-1,this.clock=this.mouth=0,this.hammer.restore(e),t.armed=!1,t.look=t.tilt=0,t.pose(0);const s=e.battle.all.find(o=>o.boss).a;s.armed=!0,s.hit=0,s.speed=s.guard=0,s.opacity=1,s.look=s.tilt=0,s.action("idle",0),s.pose(0);const i=e.people.get("father");i.workWeight=0,i.hit=0,i.tilt=i.look=0,i.speed=0,i.action("idle",0),i.pose(0)}finish(e){const t=e.people.get("father"),s=e.battle.all.find(a=>a.boss).a;this.hammer.restore(e),s.model.visible=!1,s.opacity=1,s.hit=0,s.steel=0;const i=st.father;t.pos.set(i.x,e.world.land.support(i.x,i.z),i.z),t.model.visible=!1,t.yaw=i.yaw,t.action("idle",0),t.hit=0,t.opacity=1,t.speed=0,t.pose(0);const o=e.actor;o.tilt=o.look=0,o.action("idle",0),o.movement.reset(),o.pose(0),e.r.displayPass.uniforms.lens.value.set(0,0),this.last=-1}shadow(e,t,s,i){const o=e.battle.all.find(v=>v.boss).a,a=o.b;if(o.model.visible=s<4.93,!o.model.visible)return;const n=M(.01,.71,s),c=M(2.29,ja,s),l=M(1.39,2.77,s),h=M(2.931,ja,s)*M(4.59,3.821,s),d=M(2.397,3.48,s),f=bi(s,2.33,3.58,4.63);o.pos.copy(this.place(.344-.081*c,-.013,-2.65+d*.82)),o.yaw=A+.051,o.opacity=(.69+.31*n)*M(4.914,3.826,s),o.steel=.132,o.armed=!0,o.action("lunge",.093+.317*h),o.pose(t),a.body.rotation.set(-.137-.16*f,.153-.413*h,-.053-.056*f),a.hip.position.y=.847+.079*n-.061*c,a.neck.rotation.set(-.142+.198*n,.046,0),a.head.rotation.set(-.164+.256*n+.086*f,.034-.069*l,.117-.111*l),a.upperL.rotation.set(-.19-.465*h,-.344,-.365-.7*h),a.foreL.rotation.set(.32+.324*l,.061,-.209);const p=o.model.worldToLocal(W8.copy(i)),u=H8.set(.473-.084*l,1.148+.264*l,-.156+.038*l);Sc.subVectors(p,u).normalize();const m=h*(p.distanceTo(u)-1.11);u.addScaledVector(Sc,m);const g=O8.setFromUnitVectors(G8,Sc);Es(o,"R",o.model.localToWorld(u),g,1,.92),a.weapon.quaternion.copy(N8),a.weapon.position.copy(s0),o.mat.uniforms.uGrasp.value.set(1,.531),o.mat.uniforms.uFace.value.set(-.398,0,-.476,.161),o.mat.uniforms.uFocus.value.set(-.001,-.001-.005*f),o.mat.uniforms.uBlink.value*=.23,s>=2.619&&s-t<2.619&&e.events.cue("strong",o.pos,.89,o),s>=ja&&s-t<ja&&(e.events.cue("impact",i,.976),e.events.cue("clash",i,.802)),s>=4.212&&s-t<4.212&&e.events.cue("fall",o.socket("body",y(0,.307,.04)),.83)}actors(e,t,s){const i=e.actor,o=e.people.get("father");e.people.get("guide").model.visible=!1;const a=M(1.571,3.416,s),n=M(2.49,3.482,s),c=bi(s,ja,3.799,4.86),l=M(3.527,4.416,s),h=M(1.441,1.994,s)*M(3.471,3.059,s),d=bi(s,1.137,2.29,3.928),f=M(4.51,6.478,s),p=M(4.741,6.598,s),u=M(6.221,7.26,s),m=M(3.74,4.524,s),g=this.place;o.model.visible=!0,o.opacity=1,o.workWeight=0;const v=V(-4.965,0,a);o.pos.copy(g(v+.073*l,0,V(-.172,0,a)+.071*l-.012*u)),o.yaw=A/2+n*1.213+.122*l,o.speed=h*3.971,o.drive=1,o.side=0,o.tilt=0,o.look=0,o.action("idle",0),o.pose(t,!0);const b=o.b.body;$h(o,f,u),b.rotation.x-=.097*h+.104*n-.134*c+.053*f,b.rotation.y+=-.159*n+.157*f,b.rotation.z+=.106*c-.068*f,o.b.neck.rotation.x+=.067*n-.04*c,o.b.head.rotation.x+=.048*n-.044*f-.199*c+.183*u,o.b.head.rotation.z+=.068*c+.076*f,o.b.upperL.rotation.x+=.58*n,o.b.foreL.rotation.x+=.379*n,o.b.upperR.rotation.z+=.246*n,o.b.foreR.rotation.x+=.054*n,o.mat.uniforms.uGrasp.value.set(V(.971,.19,M(4.08,4.306,s)),.143),o.mat.uniforms.uFace.value.set(-.31*h-.6*c,.42*c,.283*n-.52*f,.12*u),o.mat.uniforms.uSpeak.value=.449*c+.124*l,o.mat.uniforms.uBlink.value=W(o.mat.uniforms.uBlink.value,.922*c),i.pos.copy(g(.368+.092*d-.047*m,0,1.12-.278*n-.271*m-.067*f)),i.yaw=-.159-.292*n-.073*f,i.tilt=0,i.look=0,i.action("idle",0),i.pose(t,!0),$h(i,p,u),i.b.body.rotation.x+=.065*d+.098*c-.136*m-.075*f,i.b.body.rotation.y-=.137*d,i.b.head.rotation.x+=.03*d-.067*l-.037*f,i.b.head.rotation.y+=.085*n-.075*f,i.b.foreL.rotation.x+=.263*d+.233*c,i.b.upperR.rotation.z+=.124*d,i.mat.uniforms.uFace.value.set(-.477*l,.131*c,.82*d+.624*l,-.14*m),i.mat.uniforms.uSpeak.value=.125*d+.323*l+.177*c,i.mat.uniforms.uBlink.value=W(i.mat.uniforms.uBlink.value,.53*c);const x=M(3.222,3.802,s);this.contact(i,o,x,m,M(3.826,4.703,s)),o.finishPose(t),i.finishPose(t),s>=Zh&&this.hammer.fall(e,s-Zh),this.shadow(e,t,s,o.socket("body",y(.005,.154,.116))),s>=5.88&&s-t<5.88&&e.events.cue("land",o.pos,.478);for(const w of[1.98,2.313,2.633,2.93,3.238])s>=w&&s-t<w&&e.events.cue("step",o.pos,.865)}contact(e,t,s,i,o,a=0){Es(t,"L",e.socket("body",y(.14-.061*a,.251-.257*a,-.116-.033*a)),N(1.58-.407*a,-.451,.289),s,.186),Es(e,"R",t.socket("upperL",y(.081,-.156,-.017)),N(1.79,.166,-.018),o,.214),Es(e,"L",t.socket("upperR",y(.068,-.112,-.104)),N(1.283,.418,.544),i,.139),e.mat.uniforms.uGrasp.value.set(.21+.131*o,.21+.091*i),t.mat.uniforms.uGrasp.value.y=.116+s*.193*(1-a)}frame(e,t){const{actor:s,sceneTime:i}=e,o=e.people.get("father"),a=e.battle.all.find(p=>p.boss).a;this.actors(e,t,i);const n=this.place,c=bi(i,3.524,3.581,3.856)*e.prefs.shake,l=bi(i,1.616,1.739,1.827),h=a.socket("head",y(0,.05,-.089)),d=s.socket("head",y(0,.043,-.094)),f=document.getElementById("shadow-line");if(f&&(f.style.opacity=String(M(.155,.487,i)*M(2.797,2.39,i))),i<1.724){const p=M(0,1.88,i),u=n(1.38-.271*p,1.69+.025*p,-1.03-.131*p),m=h.clone().add(y(.102,-.093,.02));Ie(e,u,m,.804-.262*p,h,1.1,-.016)}else if(i<2.57){s.mat.uniforms.uBlink.value=W(s.mat.uniforms.uBlink.value,l*.85);const p=n(1.31+.046*i,1.619,-.466);Ie(e,p,d.clone().add(y(-.015,-.047,-.118)),.564,d,1.06)}else if(i<3.138){const p=M(2.52,3.26,i);Ie(e,n(3.721-.401*p,1.241+.082*p,2.11-.51*p),n(-.537+.397*p,1.043,-.204),2.531-.308*p,o.socket("body"),.48,.013*p)}else if(i<4.412){const p=M(3.221,4.53,i),u=o.socket("body",y(0,.183,.087)),m=n(2.176-.241*p,1.287+.241*p,-.791+.358*p),g=u.clone().add(y(0,.076+.062*p+.021*c*T(87*i),.068*p-.154));Ie(e,m,g,1.229+.018*p,u,.917,.018+.015*c*k(i*92))}else if(i<5.339){const p=this.hammer.head,u=M(4.325,5.439,i);Ie(e,n(-1.756+.054*u,.326,.764-.097*u),p.clone().add(y(.077,.078-.031*u,-.067)),.74-.157*u,p,1.197)}else{const p=M(5.231,7.53,i),u=this.frameFocus.lerpVectors(o.socket("head"),d,.5),m=n(-2.09+.36*p,1.327-.353*p,1.353-.216*p);Ie(e,m,u.clone().add(y(.024,-.21+.068*p,0)),1.395-.366*p,u,.827)}}lines(e,t){const{actor:s,line:i}=e,[o,a,n]=e.talking.lines[i],c=e.people.get("father");i!==this.last&&(this.clock=0,this.mouth=0,this.last=i,this.text.begin(a,n));const l=this.clock+=t,h=o==="林洛";this.text.sample(l),this.mouth=le(this.mouth,this.text.jaw,34,t);const d=i===2?M(this.text.duration-.32,this.text.duration+.74,l):0;this.actors(e,t,Tf+1),Zi(c,!h,this.text,l,this.mouth,.083),Zi(s,h,this.text,l,this.mouth,-.083);const f=bi(l,0,.308,.794),p=k(l*3.42)*.031;s.b.head.rotation.x-=.042+.167*d,s.b.neck.rotation.x-=.085*d,s.b.head.rotation.y+=.024*d,s.mat.uniforms.uFace.value.x-=.234,c.b.head.rotation.x+=.074+.086*f-.526*d+p,c.b.head.rotation.z+=.064+.112*d,c.mat.uniforms.uBlink.value=W(c.mat.uniforms.uBlink.value,.21+.79*d),this.contact(s,c,1,1,1,M(.12,1,d)),s.finishPose(t,!0),c.finishPose(t,!0);const u=M(0,3,l),m=this.place;if(h){const g=s.socket("head",y(0,.048,-.108)),v=g.clone().add(y(-.052,-.036,-.112));Ie(e,m(-1.266+.136*u,1.332,-.526),v,.753-.066*u,g,.937)}else{const g=c.socket("head",y(0,.044,-.108)),v=i===1?m(-.856+.097*u,1.243-.104*u,1.436):m(-.712+.15*u,1.161,1.218-.177*u),b=g.clone().add(y(.069,-.046-.047*d,.071-.023*u));Ie(e,v,b,i===1?.753:.614-.036*u,g,1.17,-.027*d)}}}function co(r,e,t=1){const s=r.length-1;if(e<=r[0][0])return r[0][t];if(e>=r[s][0])return r[s][t];let i=0;for(;i<s-1&&e>r[i+1][0];)i++;const o=r[i],a=r[i+1],n=a[0]-o[0],c=(a[t]-o[t])/n,l=(e-o[0])/n,h=d=>{if(!d||d===s)return 0;const f=(r[d+1][t]-r[d-1][t])/(r[d+1][0]-r[d-1][0]),p=(r[d][t]-r[d-1][t])/(r[d][0]-r[d-1][0]),u=(r[d+1][t]-r[d][t])/(r[d+1][0]-r[d][0]);return p*u<=0?0:Math.sign(c)*ee(H(f),2*H(p),2*H(u))};return V(o[t],a[t],l*l*(3-2*l))+l*(1-l)*n*((1-l)*h(i)-l*h(i+1))}const Go=12,Ha=8.07,Ff=[new Ki("L"),new Ki("R")],$8=y(),Fr=1.923,_l=2.43,ml=2.285,Oa=(r,e,t,s,i)=>M(r,e,i)*(1-M(t,s,i));function gl(r,e,t,s,i,o,a,n=.24){if(a<=0)return;Es(r,e,$8.set(t,s,i),o,a,n);const c=r.b[`hand${e}`].quaternion,l=r.b[`fore${e}`].quaternion,h=Ue(2*Math.atan2(c.y,c.w)),d=N(0,E(h,-2.18,2.18)*.779*a);l.multiply(d),c.premultiply(d.invert())}function vl(r,e,t,s,i,o,a,n,c=1,l=0){r.goal.set(t,s,i),e.model.worldToLocal(r.goal),r.pole.set(r.d*n,-.038,-1).normalize(),r.orient.setFromEuler(new Os(o,a,l,"YXZ")),r.solve(e.b,c)}function Af(r,e,t,s,i,o){r.yaw=o,r.pos.set(t,s,i),r.pose(e,!0),r.model.updateWorldMatrix(!0,!1)}const I8=[[0,-.302,1.012,2.156,-.076,.037,.021,-.236],[.226,-.319,.903,2.087,-.45,-.11,.096,-.17],[.423,-.374,.769,2.011,-.646,-.24,.167,-.03],[.535,-.392,.985,1.922,-.529,-.248,.143,-.061],[.669,-.39,1.33,1.822,-.532,-.11,.105,-.14],[.857,-.342,1.631,1.528,-.547,.136,-.046,-.21],[.993,-.294,1.677,1.324,-.497,.263,-.15,-.119],[1.126,-.256,1.584,1.233,-.529,.176,-.148,-.056],[1.291,-.249,1.719,1.08,-.379,-.038,-.069,-.15],[1.471,-.313,1.664,.893,-.283,-.216,.062,-.254],[1.618,-.384,1.436,.682,-.107,-.22,.13,-.31],[1.794,-.389,.942,.578,.053,-.148,.1,-.376],[1.949,-.366,.146,.523,.066,-.068,.06,-.292],[2.1,-.358,-.704,.501,.012,0,.018,-.121]],Y8=[[0,-.135,.156,2.028,0],[.325,-.135,.156,2.028,0],[.459,-.13,.227,2.099,-.611],[.598,-.123,.668,2.118,-.816],[.741,-.083,1.106,1.959,-.725],[.848,-.081,1.279,1.687,-.196],[.962,-.122,1.202,1.328,.074],[1.039,-.145,1.157,1.255,.019],[1.351,-.145,1.157,1.255,.019],[1.478,-.161,1.256,1.189,-.69],[1.607,-.227,1.279,.926,-.739],[1.715,-.254,.911,.734,-.466],[1.845,-.247,.273,.639,-.426],[1.96,-.221,-.445,.598,-.487],[2.09,-.206,-1.27,.521,-.52]],_8=[[0,-.464,.156,2.253,0],[.456,-.464,.156,2.253,0],[.573,-.477,.246,2.282,-.822],[.681,-.506,.663,2.267,-1.01],[.825,-.53,1.166,2.086,-.971],[.979,-.55,1.39,1.603,-.581],[1.148,-.531,1.397,1.22,-.399],[1.314,-.494,1.199,.78,-.34],[1.468,-.481,1.056,.592,-.567],[1.661,-.511,.722,.452,-.653],[1.791,-.526,.196,.364,-.539],[1.959,-.491,-.635,.385,-.449],[2.092,-.46,-1.429,.377,-.443]];function X8(r,e,t,s){const i=r.actor,o=i.b,a=z=>co(I8,e,z),n=a(1),c=a(2),l=a(3),h=M(.006,.229,e),d=Oa(.506,.807,1.366,1.678,e);Af(i,t,n,Go+c-.966,l,0),o.hip.position.set(0,.966,0),o.hip.rotation.set(-.068*d,-.128*k(e*5.43),a(6)*.48),o.body.rotation.set(a(4),a(5),a(6)),o.neck.rotation.set(.16*d,-a(5)*.29,-a(6)*.32),o.head.rotation.set(a(7)+.14*d,.094-.56*a(5),-.42*a(6));const f=Oa(.015,.167,.581,.863,e),p=M(.656,1.206,e);for(const z of Ff){const{s:S,d:j}=z,q=S==="R",F=q?Y8:_8,P=B=>co(F,e,B),L=.104*T(P(4))-.189*k(P(4))+.056;vl(z,i,P(1),Go+(e<.677?W(L,P(2)):P(2)),P(3),P(4),-j*(.126+.197*d),.17+d*(q?.38:.619));const D=o[`upper${S}`].rotation,R=o[`fore${S}`].rotation;if(q){const B=Oa(0,.356,.441,.81,e),O=M(.47,.919,e);D.set(.138-B*.957+.78*O,.12+.22*O,.261+.262*B+.262*O+.691*M(1.267,1.748,e)),R.set(.343+.577*B+.452*O-.415*M(.96,1.52,e),.139,.024),gl(i,S,n+.464,Go+c+.671,l+.247,N(-.35,-.28,1.862),M(1.464,1.824,e),.43)}else{D.set(.16+.82*p,-.18,-.24-.753*p+.263*M(1.542,1.919,e)),R.set(.306+.257*p,.17,.02);const B=M(.582,.844,e),O=1-M(.174,.309,e);gl(i,S,-.621-.209*B,Go+1.073+.278*B+.206*O,1.291+.117*B+.267*O,N(0,-.276,-A/2).multiply(N(A/2-.115-.54*B)),f)}}const u=i.mat.uniforms;u.uGrasp.value.set(.197+.229*d,.148*(1-f)),u.uPresent.value.y=f*.739,u.uFace.value.set(-.361*h,.051,-.216-.392*d,.02),u.uMuscle.value.x=.571*h,u.uSpeak.value=.12*d,i.finishPose(t);const m=M(0,.964,e),g=M(1.36,Fr,e),v=s?-.1:.1,b=y(-.234,Go+1.328+.398*m-.538*g,1.539-.705*M(.247,1.724,e)),x=y(-2.743-.49*v-.353*m+.426*g,Go+1.614+1.01*m+1.466*g,2.669-.617*m+.191*g),w=y(n,Go+c+.396,l);Ie(r,x,b,2.007+.55*m+.216*g,w,.374,v*.225*k(e*A))}const Mc=[[-.1,4.819,.446,.046],[0,4.56,.422,.012],[.37,3.399,.392,-.122],[.736,2.253,.378,.072],[.966,1.723,.382,-.167],[1.087,1.634,.537,-.258],[1.23,1.711,.959,-.147],[1.408,1.493,1.61,-.181],[1.588,.925,2.268,-.297],[1.694,.59,2.399,-.718],[1.8,.613,2.453,-.665],[2.1,.922,2.469,-.192],[_l,.963,2.45,-.074]],jc=[[-.14,.965,.731,-.137],[0,.955,.727,-.166],[.167,.703,.69,-.382],[.314,1.017,.568,-.264],[.446,1.46,.406,.003],[.612,1.593,.366,.046]],pr=.498;function Jh(r,e,t,s,i){const o=dt(e);gl(r,e,-o*.121*s,t,Ha-.062*s,N(A/2,o*(.756+.147*s)),i,1.16);const a=r.mat.uniforms.uGrasp.value;a[e==="R"?"x":"y"]=V(a[e==="R"?"x":"y"],1-.842*s,i)}function K8(r,e,t,s){const i=r.actor,o=i.b,a=(e-.446)/.368,n=A*a,c=M(.195,.474,e),l=M(.102,.34,e),h=s?l:1-M(1.041,1.268,e),d=s?0:M(1.051,1.56,e),f=s?c:1-M(1.077,1.55,e),p=s?c*k(n):0,u=s?Oa(0,.16,.181,.33,e):Oa(1.48,1.689,1.8,2.212,e),m=s?-.035*p:.076*Math.sin(5.41*e)*f,v=(s?V(co(jc,e),1.46+.326*a-.044*p,M(.441,.603,e)):co(Mc,e))+pr,b=s?co(jc,e,2)+.047*p:co(Mc,e,2),x=Ha-b,w=s?co(jc,e,3)-.106*c*(1-T(n))*.5:co(Mc,e,3),z=A*(1+d);Af(i,t,m,v-.96,x,z),o.hip.position.set(0,.96,0);const S=k(A*d);o.hip.rotation.set(-.061*f,.11*f+.217*S,.06*p),o.body.rotation.set(w,-.229*S+(s?.165*p:-.201*f),-.078*p+.061*S),o.neck.rotation.set(-.265*w,.143*p,0),o.head.rotation.set(-.479*w+(s?.433:-.393)*h,-.387*S,.023);for(const q of Ff){const{s:F,d:P}=q;let L=0;if(s){const Q=(a+(P>0?0:1))*.5,$=Math.floor(Q),_=Q-$,C=M(.597,1,_),G=k(A*C),I=.73+.652*($+C)-(P>0?0:.326),Y=V(v+.615,1.46+pr+I,c);Jh(i,F,Y,G,h),L=k(A*(a-.23))*P}else{const Q=P>0?.771:.431,$=M(1.007,1.11,e);o[`upper${F}`].rotation.set(.67-.493*d,.093*P,P*(.361+.691*S+.17*u)),o[`fore${F}`].rotation.x=.394+.349*S+.269*u,Jh(i,F,v+Q+.052*k(7.438*e+.683*P),$,h),L=P*(.811+.174*k(e*7.125))}const D=Ha-.036-.083*P*L,R=.28+.41*f+.133*u,B=v-.568+.127*L,O=-P*(.072+.039*H(L));if(s)vl(q,i,V(-.175*P,O,f),V(pr+.108,B,f),V(Ha-.729+.115*P,D,f),-.55*f,P*.162,R,1,P*.166*f);else{const Q=M(1.326,1.584,e),$=k(A*d),_=.187*P+.113+.152*$,C=P*.196+.068*$*P,G=5.62+P*.221,I=m+T(z)*P*.218-k(z)*_,Y=x+k(z)*P*.218+T(z)*_,J=M(1.048,1.278,e),K=V(V(O,I,J),C,Q),X=V(V(D,Y,J),G,Q),ie=V(B+.159*$*P,pr+.104,Q);vl(q,i,K,ie,X,-.54*f,-.109*P,R,1-M(2.088,2.391,e),-.133*P*f)}}const j=i.mat.uniforms;if(j.uFace.value.set(-.432*f-.62*u,.221*f,-.278*f-.562*u,-.257*S),j.uMuscle.value.x=.776*h,j.uSpeak.value=.194*h+.246*u,i.finishPose(t),s){const q=M(0,ml,e),F=y(2.759-.384*q,v+.28-1.181*q,8.151-.935*q),P=y(m,v+.145,7.735);Ie(r,F,P,2.441-.23*q,P,.358,-.019*q)}else{const q=M(.54,_l,e),F=1.904*q-.551,P=2.141+.869*M(.739,1.667,e),L=y(m+.38*q,v+.123+.279*q,x+.103*(1-q)),D=y(m+2.814*T(F),v+.132-.651*f+.327*q,x+2.884*k(F));Ie(r,D,L,P,L,.375,-.017*S)}}const Z8=[[.281,"step",.34],[.532,"jump",.93],[1.041,"step",1.23],[1.549,"wind",.36],[1.703,"splash",1.3],[2.02,"cord",.71],[2.594,"cord",.655],[3.012,"jump",.69],[3.514,"land",1.33]],J8=[[.213,"jump",1.18],[.389,"cord",1],[.816,"cord",.74],[1.164,"cord",.93],[1.521,"cord",.864],[1.89,"cord",.779],[2.41,"splash",.92],[3.061,"step",1.12],[3.693,"land",.87]];class e9{active=!1;down=!0;last=-1;get cut(){return this.down?Fr:ml}get length(){return this.down?Fr+_l:ml+Fr}start(e,t){this.active=!0,this.down=t,this.last=-1,e.battle.cancel();const s=e.actor;s.look=s.tilt=0,s.carry.progress=s.combat=0,s.armed=!1,s.pose(0)}frame(e,t){const s=e.sceneTime;s>=this.cut===this.down?K8(e,this.down?s-this.cut:s,t,!this.down):X8(e,this.down?s:this.length-s,t,!this.down);for(const[a,n,c]of this.down?Z8:J8){if(this.last>=a||s<a)continue;const l=e.actor.pos.clone();n==="splash"&&l.set(-.433,12.526,.583),n==="cord"&&l.set(0,l.y+1.45,Ha),n==="step"&&a>.41&&l.set(-.145,13.051,1.255),e.events.cue(n,l,c)}this.last=s;const o=W(1-M(0,.128,s),1-M(.017,.125,H(s-this.cut)),M(this.length-.139,this.length,s));e.ui.layer.style.setProperty("--shaft",String(o))}finish(e){if(!this.active)return;this.active=!1,e.ui.layer.style.removeProperty("--shaft"),e.r.displayPass.uniforms.lens.value.set(0,0);const t=e.actor,{loc:s,yaw:i}=e.s;t.pos.set(s.x,e.world.c.support(s.x,s.z),s.z),t.yaw=i,t.turnSpeed=t.look=t.tilt=0,t.movement.reset(),t.pose(0),e.camera.reset(i,.021),e.camera.frame(0)}}const e3=r=>(r+24)%24,t9=(r,e)=>H(Ue(r-e));class s9{constructor(e){this.r=e;const t=this.world=new F5(e),s=this.actor=new gn(e,e.root,"hero","林洛"),i=this.input=new jm(e.gl.domElement),o=this.camera=new Jd(e,s,t.land),a=this.events;this.ride=new w8(e),this.people=new Dm(e,t,a),this.markers=new Om(e,t,s),this.battle=new df(e,e.root,s,t.land,i,o,this.s,this.prefs,a),this.hud=new o7(e,i,this.battle,this.prefs,a),this.fx=new k7(this),this.ui=new u8(this),this.audio=new q7(this),a.onSignal=n=>{this.fx.signal(n),this.audio.signal(n)},this.settings(),i.onPause=()=>{this.mode==="play"?this.pause():this.mode==="photo"&&this.finishPhoto()},i.onMenuKey=n=>this.key(n),a.onDeath=()=>this.lost(),a.onBoss=()=>{wt(this.s.flags,"atGate"),this.pendingBoss=1.36,this.s.pin=null,this.s.target="main"},a.onChange=()=>{this.saving=!0},window.addEventListener("resize",()=>{e.resize(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.save(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save(!1)}),this.title()}r;passage=new e9;dialogue=new q8;farewell=new Q8;hearth=new U8;witness=new D8;ride;world;actor;camera;input;events=new lf;people;markers;s=Ei();saved=Tm();prefs=Fm();hud;battle;fx;audio;ui;mode="title";tab="map";tourIndex=-1;get touring(){return this.tourIndex>=0}underMenu="play";time=0;played=0;sceneTime=0;nearby;talking=null;line=0;stop=0;restAt=st.home;menuText="";get weather(){return this.r.air.active.rain}get snow(){return this.r.air.active.snow}photoHour=9;get front(){return Up(this.prefs.weather,this.touring?0:this.s.elapsed)}climate(e){const t=this.r.air,s=t.weather;t.active=s,s.choose(this.front),s.advance(e,this.r.cam.position.y*Ec),this.world.update(this.s.hour)}hideHero=!1;hideOverlay=!1;frozen=!1;oldRange=2.92;oldFov=54;oldYaw=0;oldPitch=.02;prior="title";autoSave=0;saving=!1;started=!1;transitioning=!1;onTransition=()=>{};afterFade="play";nextPlace="";walked=0;pendingBoss=0;locTimer=0;frameNow=0;cutYaw=0;aperture=0;notice=!1;bgFrame=0;dirty=!0;guideMessages=0;adaptive=0;refresh=0;qualityCooldown=0;frameTotal=0;qualityTicks=0;fps=60;settings(){const e=this.prefs;this.r.quality!==e.quality&&this.r.setQuality(e.quality),this.r.res!==e.scale&&(this.r.res=e.scale,this.r.resize()),this.r.glow=e.bloom,this.r.vignette=e.vignette,this.r.density=e.foliage,this.r.atmosphere=e.gamma,this.camera.fov=e.view,this.camera.range=e.zoom,this.camera.sensitivity=e.sensitivity,this.input.deadzone=e.deadzone,this.camera.shakeScale=e.shake,this.camera.reverse=e.inverted,this.input.allowLock=e.lock&&!this.touring,this.dirty=!0,rf(e)}get position(){return this.actor.pos}get zone(){return this.world.zone}sound(e){this.events.cue(e,this.position)}savePoint(e){const t=st[e]||st.home;return{x:t.x,z:t.z+(t.id==="home"?1.49:0),zone:t.zone}}save(e=!0){if(!this.started||this.touring||this.mode==="title"||this.frozen)return;const t=this.s,s=this.battle;if((this.mode==="play"||this.mode==="menu")&&!this.actor.airborne&&!s.isDead&&this.world.c.limit(this.position.x,this.position.z)&&(s.threatened||(t.loc={x:this.position.x,z:this.position.z,zone:this.zone},t.yaw=this.camera.yaw)),t.hp<1)return;const o=s.threatened||this.actor.airborne||s.isDead||this.mode==="lost"?{...t,loc:this.savePoint(t.last),yaw:0}:t;nf(o)?(this.saved=structuredClone(o),e&&this.hud.save()):this.notice||(this.notice=!0,this.events.tip("无法写入本地存档","请允许浏览器使用本地存储")),this.saving=!1,this.autoSave=16}setMode(e){const t=this.mode;t==="travel"&&e!=="travel"&&this.passage.finish(this),t==="talk"&&e!=="talk"&&(this.hearth.end(this),this.witness.end(this),this.dialogue.end(this)),t==="photo"&&e!=="photo"&&this.r.displayPass.uniforms.lens.value.set(0,0),this.prior=t,this.mode=e,this.sceneTime=0,this.dirty=!0,this.input.live=e==="play"||e==="photo",this.input.autoPause=e==="play"||e==="photo",this.input.reset(),this.input.live||this.input.unlock(),e!=="play"&&(this.nearby=void 0),document.body.dataset.mode=e,this.ui.display()}title(){(this.mode==="intro"||this.talking?.who==="ashes")&&this.farewell.finish(this),this.hearth.end(this),this.witness.end(this),this.ride.reset(this),this.r.air.active=this.r.air.weather,this.r.air.weather.restore(),this.started=!1,this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock,this.world.switch("surface"),this.actor.model.visible=!0,this.talking=null,this.pendingBoss=0,this.battle.cancel();for(const e of this.battle.all)e.active=!1,e.a.model.visible=!1;this.actor.armed=!1,this.actor.yaw=.81,this.actor.pos.set(-79.6,this.world.c.support(-79.6,51.67),51.67),this.actor.floor=this.world.c.sole,this.hud.clear(),this.camera.reset(.81,.083),this.camera.range=3.26,this.setMode("title")}tour(e=0){this.ride.reset(this);const t=this.tourIndex=(e+Vs.length)%Vs.length,s=Vs[t];this.started=!1,this.pendingBoss=0,this.talking=null;const i=this.s=Ei();i.seen=_e.map(o=>o.id),i.cleared=$l.map(o=>o.id),i.opened=Q0.filter(o=>["chest","ore","herb"].includes(o.kind)).map(o=>o.id),i.flags=["spring","petal","bamboo"],i.target="none",i.hour=s.hour,this.r.air.weather.restore(this.front),this.battle.s=i,this.hud.clear(),this.hud.uxTime=300,this.hud.hidden=!1,this.hud.vista=s.place.name,this.input.allowLock=!1,this.actor.model.visible=!0,this.camera.range=s.range,this.camera.fov=s.fov,this.land({zone:"surface",x:s.x,z:s.z},s.yaw),this.camera.reset(s.yaw,s.pitch),this.camera.frame(0),this.play(!1),this.sound("bells")}begin(e){this.ride.reset(this),this.tourIndex=-1,this.battle.strolling=!1,this.hud.vista="",this.input.allowLock=this.prefs.lock;const t=e&&this.saved?structuredClone(this.saved):Ei();if(this.s=t,this.r.air.weather.restore(this.front),this.battle.s=t,this.actor.equipment(t.gear,t.weapon),this.pendingBoss=0,this.autoSave=12,this.sceneTime=0,this.actor.model.visible=!0,this.started=!0,this.frozen=!1,this.hud.clear(),this.hud.uxTime=t.elapsed,this.hud.hidden=!1,this.camera.range=this.prefs.zoom,this.camera.fov=this.prefs.view,this.land(t.loc,t.yaw,!0),this.updateLocation(1),this.play(!0),this.sound("enter"),this.save(!1),e&&t.chapter===4&&Se(t,"atGate")){this.bossScene();return}}land(e,t,s=!0){this.r.shelter.clear(),this.world.switch(e.zone);const i=this.world.c,o=this.actor,a=this.battle;let n=e.x,c=e.z;(!i.limit(n,c)||i.blocked(n,c,i.support(n,c)+.16,.241,1.46))&&(n=e.zone==="surface"?-1.5:0,c=e.zone==="surface"?9:5.72),this.camera.collision=a.c=i,a.zone=e.zone,o.floor=i.sole,o.yaw=t,o.pos.set(n,i.support(n,c),c),o.stepLift=[0,0],this.s.loc={x:n,z:c,zone:e.zone},this.s.yaw=t,this.s.pin&&this.s.pin.zone===e.zone&&Ce(o.pos,this.s.pin)<3.55&&(this.s.pin=null),a.sync(s),o.pose(0),this.camera.reset(t,.021),this.camera.frame(0),this.updateLocation(.5)}play(e=!1){this.talking=null,this.actor.equipment(this.s.gear,this.s.weapon),this.setMode("play"),e&&!this.input.gamepad&&this.input.lock()}pause(){if(this.mode==="play"){if(this.touring){this.setMode("album"),this.sound("paper");return}this.save(!1),this.sound("open"),this.menuText="",this.openTab("realm")}}openTab(e){!this.started&&e!=="manual"&&e!=="settings"||(this.tab=e,this.menuText="",this.mode!=="menu"&&(this.underMenu=this.mode),this.setMode("menu"),this.sound("paper"))}openSettings(){this.underMenu=this.mode,this.setMode("options"),this.sound("open")}goBack(){switch(this.mode){case"title":case"lost":case"travel":case"intro":return;case"talk":this.endTalk("close");break;case"confirm":this.ui.reject();return;case"options":this.setMode(this.underMenu==="title"?"title":"help");break;case"rest":this.actor.action("idle",0),this.save(!1),this.play(!0);break;case"menu":this.underMenu==="title"?this.setMode("title"):this.underMenu==="help"?this.setMode("help"):this.underMenu==="rest"?this.setMode("rest"):this.play(!0);break;case"ending":this.complete();return;default:this.play(!0)}this.sound("close")}key(e){if(this.mode==="talk"){["pause","cancel"].includes(e)?this.endTalk("close"):e==="attack"||e==="interact"||e==="confirm"||e==="jump"?this.line<this.talking.lines.length-1?this.nextLine():this.ui.choose():this.ui.navigate(e);return}if(this.mode==="travel"){this.passage.active&&["pause","cancel","confirm","jump","interact","skip"].includes(e)&&this.transition(!0);return}if(this.mode==="intro"){["pause","confirm","interact","jump"].includes(e)&&this.endScene();return}if(this.mode==="ending"){["pause","confirm","interact","jump"].includes(e)&&this.complete();return}if(!((this.mode==="menu"||this.mode==="options")&&this.ui.panels.key(e))){if(e==="pause"||e==="cancel"){this.goBack();return}if(this.mode==="album"&&["map","journal","pack"].includes(e)){this.play();return}if(this.mode==="menu"){const t=["map","journal","pack","realm","gear","arts","settings"].includes(e)?e:null;if(t){t===this.tab?this.goBack():this.openTab(t);return}}if(this.mode==="help"&&["map","journal","pack"].includes(e)){this.openTab(e);return}e==="confirm"||e==="jump"||e==="interact"?this.ui.choose():this.ui.navigate(e)}}travel(e,t,s="play"){this.nextPlace=e,this.onTransition=t,this.afterFade=s,this.transitioning=!0,this.passage.active||this.sound("rise"),this.setMode("travel")}get transitionLabel(){return this.nextPlace}transition(e=!1){const t=this.passage;this.transitioning&&(e||this.sceneTime>=(t.active?t.cut:.388))&&(this.transitioning=!1,this.onTransition(),this.r.farDirty=!0),(e||this.sceneTime>=(t.active?t.length:1.11))&&(t.active&&!e&&this.ui.arrival(),t.finish(this),this.actor.action("idle",0),this.afterFade==="play"?this.play():this.setMode(this.afterFade),this.save(!0))}warp(e,t=!1){if(!this.s.circles.includes(e))return;if(this.battle.threatened&&!t||this.actor.airborne&&!t){this.ui.notify("战斗或腾空时无法传送");return}const s=st[e];!s||s.kind!=="circle"||this.travel(s.name,()=>{this.s.last=s.id,this.s.pin=null,t&&this.refill(),this.land(this.savePoint(s.id),s.yaw,!0)})}refill(){const e=this.s;e.hp=It(e),e.mp=P0(e),e.doses=Ua(e),e.cleared=e.cleared.filter(t=>t==="watcher"||t==="boss"||Se(e,t)),this.battle.energy=Hs(e),this.battle.armor=0}lost(){const e=this.s;if(this.mode!=="lost"){if(this.touring){this.tour(this.tourIndex);return}e.defeats++,e.souls=e.xp>0?{x:this.position.x,z:this.position.z,zone:this.zone,count:e.xp}:null,e.xp=0,e.charge=0,this.refill(),this.setMode("lost"),this.save(!1)}}awaken(){this.warp(this.s.last,!0)}rest(e){Number.isFinite(e)?this.s.hour=e:this.s.hour=e3(this.s.hour+.6),this.refill(),this.battle.sync(!0),this.actor.action("rest",1),this.sound("altar"),this.save(),this.menuText="气血、法力与药葫芦已补满，山野间的浊影也已重聚。",this.ui.display()}grow(){const e=this.s,t=hn(e);if(e.level>=10||e.xp<t){this.ui.notify("修为尚浅");return}e.xp-=t,e.level++,e.hp=It(e),e.mp=P0(e),this.battle.energy=Hs(e),this.menuText="气沉丹田，炼气升至第 "+e.level+" 层。",this.sound("bloom"),this.save(),this.ui.display()}upgrade(e){const t=this.s,s=of(t,e);if(!(e==="river"&&!Se(t,"riverSword"))){if((e==="old"?t.oldRank:t.waterRank)>=3){this.ui.notify("已淬炼至极");return}if(t.copper<s.copper||t.ore<s.ore){this.ui.notify("铜钱或赤铜矿不足");return}t.copper-=s.copper,t.ore-=s.ore,e==="old"?t.oldRank++:t.waterRank++,this.menuText=cn(e)+"淬炼成功，攻击提升 4 点。",this.sound("forge"),this.save(),this.ui.display()}}track(e){this.s.target=e,this.s.pin=null,this.hud.guide(18),this.sound("paper"),this.save(!1),this.play(!0)}pin(e){this.s.pin=e?{x:e.x,z:e.z,zone:e.zone}:null,this.sound("click"),e&&this.hud.guide(35),this.save(!1)}equip(e){e==="river"&&!Se(this.s,"riverSword")||(this.s.weapon=e,this.actor.equipment(this.s.gear,e),this.sound("draw"),this.save(!1),this.ui.display())}art(){this.s.art=this.s.art==="flow"?"blade":"flow",this.sound("draw"),this.save(!1),this.mode==="menu"?this.ui.display():this.events.tip("剑技 · "+(this.s.art==="blade"?"裂石":"回风"))}notifyLoot(e,t){this.events.tip(e,t),this.sound("take"),this.save(!1)}collect(e){const t=this.s;if(!t.opened.includes(e.id))if(wt(t.opened,e.id),e.kind==="herb")t.herbs++,this.notifyLoot("青心草  +1","行囊中共有 "+t.herbs+" 株");else if(e.kind==="ore")t.ore++,this.notifyLoot("赤铜矿  +1","可在铁砧上淬炼兵器");else{const s=e.id==="riverBox"?58:e.id==="cliffBox"?72:32;t.copper+=s,t.xp+=24,t.ore+=1,t.tea++,t.crystals++;const i=zt.find(o=>o.token===e.id);e.id==="valleyBox"?(wt(t.flags,"cup"),t.doses=Ua(t),this.notifyLoot("行医人的药囊","药葫芦上限 +1　·　铜钱 +"+s+"　·　赤铜矿 +1")):this.notifyLoot(i?.name||e.name,"铜钱 +"+s+"　·　赤铜矿 +1　·　灵晶 +1　·　修为 +24"),this.sound("chest")}}seal(e){if(!this.s.cleared.includes(e.id)){this.events.tip("浊气未散","先帮失心的村民恢复神智");return}const t=this.s;wt(t.flags,e.id);const s=Yr(t);this.events.cue("crystal",y(e.x,this.world.c.support(e.x,e.z)+1,e.z),1.6),t.xp+=28,t.copper+=9,t.crystals++,t.balm++,s>=3&&t.chapter===1&&(t.chapter=2),t.pin&&Ce(e,t.pin)<7&&(t.pin=null),this.notifyLoot("净化浊痕　"+s+" / 3",(s===3?"旧剑裂开了三道细纹。回去找林铁匠。":"残卷上又显出了一行字。")+"　修为 +28"),this.hud.guide()}activate(e){const t=this.s;this.menuText="",this.restAt=e,e.kind==="circle"&&(t.circles.includes(e.id)||(wt(t.circles,e.id),this.menuText=e.name+"归元阵已点亮，可在舆图中传送至此。",this.events.cue("bloom",y(e.x,this.world.c.support(e.x,e.z),e.z))),t.last=e.id,this.save()),e.kind!=="forge"?(this.heroStill(),this.actor.armed=!1,this.actor.action("rest",1),this.sound("altar")):this.sound("forge"),this.setMode("rest")}heroStill(){const e=this.battle;this.actor.speed=0,this.actor.guard=0,this.actor.walk=0,e.velocity.set(0,0,0)}speak(e){this.talking=i7(e,this.s),this.line=0,this.heroStill(),this.actor.armed=!1,this.sound("dialog"),this.cutYaw=this.camera.yaw,this.hearth.start(this),this.witness.start(this),this.setMode("talk")}nextLine(){if(this.talking){if(this.line===this.talking.lines.length-1){this.endTalk(this.talking.options[0]?.[1]||"close");return}this.sound("dialog"),this.line++,this.ui.display()}}endTalk(e){if(!this.talking)return;this.hearth.end(this),this.witness.end(this);const t=this.talking.who,s=this.s;this.talking=null;const i=e!=="close";if(t==="father"&&i&&(s.chapter===0?(s.chapter=Yr(s)>=3?2:1,s.target="main",s.pin=null,wt(s.flags,"page"),this.events.tip("习得 · 卸势","在敌人出剑前点按防御　·　按 G 寻找浊痕",!0)):s.chapter===2&&(s.chapter=3,s.target="main",s.pin=null,s.oldRank=ee(3,s.oldRank+1),s.xp+=56,this.refill(),this.events.tip("炉火重燃","父亲旧剑淬炼至 +"+s.oldRank+"　·　北山门外，黑衣人正在等你",!0),this.sound("forge"),this.battle.sync()),e==="track"&&(s.target="main"),this.hud.guide()),t==="aunt"&&i&&(e==="deliver"&&!Se(s,"salve")&&s.herbs>=3?(s.herbs-=3,wt(s.flags,"salve"),s.xp+=57,s.doses=Ua(s),s.target="main",s.pin=null,this.notifyLoot("药葫芦上限 +1","药篓空了　·　完成　　修为 +57")):(wt(s.flags,"needHerbs"),s.target="herbs",s.pin=null,this.hud.guide())),t==="seller"&&i&&(e==="deliver"&&Se(s,"answer")&&!Se(s,"letterDone")?(wt(s.flags,"letterDone"),s.gear[5]="桂花剑穗",s.xp+=79,s.copper+=66,s.target="main",s.pin=null,this.notifyLoot("取得 · 桂花剑穗","暴击率 +3.4%　·　修为 +79　·　铜钱 +66")):(wt(s.flags,"letter"),s.target="letter",s.pin=null,this.hud.guide())),t==="hunter"&&e==="deliver"&&(wt(s.flags,"answer"),s.target="letter",s.pin=null,this.hud.guide(),this.notifyLoot("收下顾山的回信","带回村里交给阿芷。")),t==="record"&&(wt(s.flags,"record"),Se(s,"riverSword")||(s.target="spring")),t==="memory"&&!Se(s,"ember")&&(wt(s.flags,"ember"),s.xp+=64,this.notifyLoot("炉火未熄","修为 +64")),t==="guide"&&s.chapter===4&&i){s.chapter=5,s.target="main",s.pin=null,this.save(),this.sound("victory"),this.setMode("ending");return}if(t==="ashes"&&(this.farewell.finish(this),s.flags=s.flags.filter(o=>o!=="atGate"),this.events.tip("山门下的白衣客","与他交谈，弄清黑衣人的来历。",!0)),this.save(!1),this.camera.reset(this.cutYaw,.013),e==="forge"){this.activate(st.anvil);return}this.play(!0)}complete(){this.s.target="vista",this.save(!1),this.nearby=void 0,this.camera.reset(this.actor.yaw,-.04),this.play(!0),this.events.tip("山路未尽","村内见闻与暗河支线仍可继续探索。")}nearest(){const e=this.s,t=this.battle,s=this.position;if(!t.canUse||t.isDead)return;const i=t.staggered;if(i)return{id:"finish",label:"处决 · "+i.spec.name,at:i.pos};const o=this.battle.pending;if(e.souls&&e.souls.zone===this.zone&&Ce(s,e.souls)<2.5)return{id:"soul",label:"取回残魂　"+e.souls.count,at:y(e.souls.x,0,e.souls.z)};let a,n=1/0;for(const c of Q0){if(c.zone!==this.zone||!vn(e,c)||c.kind==="chest"&&e.opened.includes(c.id)||o&&c.kind!=="herb"&&c.kind!=="ore")continue;const l=Ce(s,c);if(l>c.range||H(this.world.c.support(c.x,c.z)-s.y)>1.86)continue;const h=t9(Oe(c.x-s.x,s.z-c.z),this.camera.heading);let d=l+h*.41;if(c.kind==="person"&&c.id==="father"&&e.chapter<=2&&(d-=.84),c.kind==="forge"&&e.chapter>=4&&(d-=.39),c.kind==="seal"&&e.cleared.includes(c.id)&&(d-=.73),c.kind==="ember"&&Se(e,"ember")&&(d+=1.42),d>=n)continue;let f=c.name;c.kind==="person"&&(f="交谈 · "+c.name),c.kind==="circle"&&(f=(e.circles.includes(c.id)?"打坐":"点亮")+" · "+c.name+"归元阵"),c.kind==="eye"&&(f="修炼 · 灵泉之眼"),c.kind==="chest"&&(f="打开 · "+c.name),(c.kind==="herb"||c.kind==="ore")&&(f="采集 · "+c.name),c.kind==="well"&&(f="沿古井下到暗河"),c.kind==="seal"&&(f="净化 · "+c.name),c.kind==="forge"&&(f="淬炼兵器"),c.kind==="ember"&&(f="拾起旧火钳"),c.kind==="blade"&&(f="取剑 · 照水"),(c.kind==="monument"||c.kind==="tablet")&&(f="查看 · "+c.name),a={id:c.id,label:f,at:y(c.x,s.y,c.z)},n=d}return a}interact(){const e=this.nearest();if(!e)return;if(e.id==="soul"){const s=this.s.souls?.count||0;this.s.xp+=s,this.s.souls=null,this.notifyLoot("取回残魂","修为 +"+s),this.sound("bloom");return}if(e.id==="finish"){this.input.tap("attack");return}const t=st[e.id];if(t)switch(t.kind){case"well":this.passage.start(this,!0),this.travel("地下暗河",()=>{this.land({x:0,z:5.62,zone:"under"},0),wt(this.s.flags,"under"),Se(this.s,"riverSword")||(this.s.target="spring"),this.s.pin=null});break;case"rope":this.passage.start(this,!1),this.travel("石井村 · 古井",()=>{this.land({x:-.4,z:2.71,zone:"surface"},.11),this.s.target==="spring"&&(this.s.target="main"),this.s.pin=null});break;case"seal":this.seal(t);break;case"eye":case"circle":case"forge":this.activate(t);break;case"person":case"monument":case"tablet":case"ember":this.speak(t.id);break;case"chest":case"herb":case"ore":this.collect(t);break;case"blade":if(!this.s.cleared.includes("watcher")){this.events.tip("剑锋被浊气缠住","先击败沉渊守剑人");break}wt(this.s.flags,"riverSword"),this.s.weapon="river",this.s.xp+=80,this.s.target="main",this.s.pin=null,this.events.tip("古剑 · 照水","水属　·　流泉诀伤害提升 42%　·　已装备",!0),this.sound("bloom"),this.save();break}}updateLocation(e){this.locTimer-=e;const t=this.s,s=this.position;if(!(this.locTimer>0)){if(this.locTimer=.181,t.loc={x:s.x,z:s.z,zone:this.zone},this.zone==="surface"){const i=Ti(s.x,s.z);if((i.id==="square"||i.id==="well"||Ce(s,i)<i.r||i.id==="bridge"&&mt(s.x,s.z)?.name==="stone")&&!t.seen.includes(i.id)){wt(t.seen,i.id),t.xp+=12;const a=t.seen.length===_e.length;a&&(t.xp+=128,t.copper+=100,wt(t.flags,"atlas")),a?this.events.tip("山川志 · 十三景齐集","踏遍石井村　·　修为 +140　·　铜钱 +100",!0):this.hud.arrival.discover(t.seen.length),this.sound("bells"),this.saving=!0}}t.pin&&t.pin.zone===this.zone&&Ce(s,t.pin)<2.57&&(t.pin=null,this.events.tip("已到达标记处"))}}bossScene(){this.heroStill(),this.battle.cancel(),this.land({x:1.5,z:-103.02,zone:"surface"},-.311,!0),this.s.hour=17.41,this.camera.reset(0,0),this.sound("warning"),this.farewell.start(this),this.setMode("intro"),this.save(!1)}endScene(){this.battle.all.find(e=>e.boss).a.model.visible=!1,this.camera.reset(-.66,-.09),this.speak("ashes")}renderScene(e){this.farewell.frame(this,e),this.sceneTime>=Tf&&this.endScene()}titleFrame(e){const t=this.r,s=this.sceneTime,i=this.actor;i.pose(e),this.r.air.weather.advance(e,0),this.world.update(9.15+.49*k(s*.071));const o=i.pos,a=.741+.037*k(s*.12),n=-1.47*ee(1,t.cam.aspect/1.53),c=k(a),l=T(a),h=3.48+.278*k(s*.186),d=t.cam;d.fov=d.aspect<1?64:51,d.updateProjectionMatrix();const f=o.x+l*n,p=o.z+c*n;d.position.set(f-c*h,o.y+1.649+.053*k(s*.31),p+l*h),d.lookAt(f+c*14,o.y+2.22,p-l*14),d.updateMatrixWorld(),t.uniforms.uPlayer.value.copy(o),t.uniforms.uLantern.value.copy(o);for(const u of this.markers.entries)u.body.visible=!1;this.markers.souls.visible=!1}photo(){if(this.mode!=="play"||this.battle.isDead)return;const e=this.camera;this.oldRange=e.range,this.oldFov=e.fov,this.oldPitch=e.pitch,this.oldYaw=e.yaw,this.photoHour=this.s.hour,this.r.air.previewFront(),this.hideHero=this.hideOverlay=!1,e.photo=!0,this.setMode("photo"),this.input.autoPause=!1,this.input.allowLock=!1,this.input.unlock()}finishPhoto(){const e=this.camera;this.r.air.active=this.r.air.weather,e.photo=!1,e.fov=this.oldFov,e.range=this.oldRange,e.reset(this.oldYaw,this.oldPitch),this.actor.model.visible=!0,this.hideOverlay=this.hideHero=!1,this.r.atmosphere=this.prefs.gamma,this.input.allowLock=this.prefs.lock&&!this.touring,this.play()}photoTick(e){const t=this.input;if(t.hit("photo")||t.hit("pause")){this.finishPhoto();return}t.hit("capture")&&this.capture(),t.hit("hud")&&(this.hideOverlay=!this.hideOverlay,this.ui.display());const s=this.camera;s.yaw+=t.moveX*e*1.41,s.pitch+=t.moveZ*e,s.look(t),s.frame(e);const i=this.r.cam,o=this.hideHero?0:-this.actor.socket("head").applyMatrix4(i.matrixWorldInverse).z-.046;this.r.displayPass.uniforms.lens.value.set(o,this.aperture),this.actor.model.visible=!this.hideHero,this.ride.draw(this),this.world.update(this.photoHour)}snap=!1;capture(){this.snap=!0}takeShot(){this.snap=!1;const e=document.createElement("a");e.download="天倾-石井村-"+this.hud.siteName+"-"+new Date().toISOString().replace(/[:.]/g,"-")+".png",e.href=this.r.gl.domElement.toDataURL("image/png"),e.click(),this.sound("click")}playFrame(e){const{input:t,actor:s,battle:i,s:o,camera:a}=this;if(!i.isDead&&this.pendingBoss<=0){if(t.hit("pause")){this.pause();return}if(this.touring){if(t.hit("map")||t.hit("pack")||t.hit("journal")){this.pause();return}if(t.hit("guide")||t.hit("prev")||t.hit("next")){this.tour(this.tourIndex+(t.hit("prev")?-1:t.hit("next")?1:0));return}(t.hit("interact")||t.hit("confirm"))&&this.ride.toggle(this),t.hit("capture")&&this.capture(),Ce(s.pos,Vs[this.tourIndex])>3.5&&(this.hud.vista="")}if(!this.touring){for(const n of["realm","arts","gear","settings"])if(t.hit(n)){this.openTab(n);return}}if(t.hit("map")){this.openTab("map");return}if(t.hit("journal")){this.openTab("journal");return}if(t.hit("pack")){this.openTab("pack");return}if(t.hit("photo")){this.photo();return}if(t.hit("hud")&&(this.hud.hidden=!this.hud.hidden),t.hit("stance")&&this.art(),t.hit("guide")){this.hud.guide(24),this.fx.guide(),this.sound("bells");const n=Xr(o);n&&!i.threatened&&(a.yaw=Oe(n.x-s.pos.x,s.pos.z-n.z),a.pitch=-.057),n||this.events.tip("无追踪目标","按 N 选择一则见闻。")}if(!this.touring&&(t.hit("interact")||t.hit("confirm"))&&(this.interact(),this.mode!=="play"))return}if(a.look(t,!!i.lock&&!this.ride.active),this.ride.active){this.ride.frame(this,e),this.nearby=void 0;return}if(s.movement.repose.observe(this,e),i.tick(e),this.people.separate(s),this.mode==="play"){if(this.touring){this.nearby=void 0;return}this.nearby=this.nearest(),this.updateLocation(e),this.autoSave-=e,this.played+=e,o.elapsed+=e,this.prefs.clock&&(o.hour=e3(o.hour+e/139)),(this.saving||this.autoSave<=0)&&!i.isDead&&!s.airborne&&this.save(!1),this.pendingBoss>0&&(this.pendingBoss-=e,this.pendingBoss<=0&&this.bossScene())}}updateQuality(e){this.frameTotal+=e,this.refresh++,this.qualityCooldown-=e,!(this.frameTotal<1.53)&&(this.fps=this.refresh/this.frameTotal,this.refresh=this.frameTotal=0,!(!this.prefs.auto||this.qualityCooldown>0||this.mode!=="play")&&(this.qualityTicks=this.fps<Math.min(37,(this.prefs.fps||60)*.75)?this.qualityTicks+1:this.fps>58?ee(0,this.qualityTicks-1):0,this.qualityTicks>=2&&this.r.quality>0?(this.r.setQuality(this.r.quality-1),this.qualityTicks=0,this.qualityCooldown=4):this.qualityTicks<-5&&this.r.quality<this.prefs.quality&&(this.r.setQuality(this.r.quality+1),this.qualityTicks=0,this.qualityCooldown=8.1)))}frame(e){this.updateQuality(e);const t=E(e,1e-4,.054),s=this.r,i=this.input;if(i.poll(t),this.sceneTime+=t,this.mode==="album"){i.end(),this.hud.update(this.mode,t),this.ui.update(t),this.ui.panorama.draw(this,t),this.audio.update();return}if((this.mode==="menu"||this.mode==="options")&&this.ui.panels.isOpen()){i.end(),this.ui.update(t),this.audio.update();return}if(this.frozen){this.time+=t,this.actor.pose(t),this.climate(t),this.fx.update(),s.draw(this.time,t),i.end();return}["play","title","talk","rest","intro","travel"].includes(this.mode)&&(this.time+=t*(this.mode==="play"?this.battle.timeScale:1));const o=this.mode;if(o==="title")this.titleFrame(t);else if(o==="photo")this.photoTick(t);else{if(o==="play"?this.playFrame(t):o==="travel"?this.transition():o==="rest"&&(this.actor.pose(t),this.camera.frame(t)),this.mode==="photo"?this.world.update(this.photoHour):this.climate(["play","talk","intro","rest","travel"].includes(o)?t:0),this.people.update(t,this.actor,this.s,this.talking?.who),this.touring){for(const c of this.markers.entries)c.body.visible=!1;this.markers.souls.visible=!1}else this.markers.update(this.time,t,this.s);this.mode==="travel"&&this.passage.active?this.passage.frame(this,t):o==="talk"&&this.talking?.who==="ashes"?this.farewell.lines(this,t):o==="talk"&&this.witness.active?this.witness.frame(this,t):o==="talk"&&this.hearth.active?this.hearth.frame(this,t):o==="talk"&&this.talking?this.dialogue.frame(this,t):o==="intro"&&this.renderScene(t)}i.end(),this.hud.update(this.mode,t,this.nearby),this.ui.update(t),this.audio.update(),this.fx.update();const a=s.shelter,n=s.cam.position;a.begin(this.zone==="surface"&&this.mode==="play"?this.position:void 0),a.feet(this.actor,n);for(const c of this.battle.all)(c.active||c.boss&&this.mode==="intro")&&a.feet(c.a,n);if(this.zone==="surface")for(const c of this.people.all)a.feet(c.a,n);this.zone==="surface"&&this.mode==="play"&&a.meadow.update(this.time),s.draw(this.time,t,this.mode==="play"?this.battle.damage:0),this.snap&&this.takeShot()}debugGo(e,t,s,i){const o=e.startsWith("cave"),a=mr[e]||st[e]||_r[e],n=t??(o?0:a.x),c=s??(o?Number(e.slice(4)||5.6):a.z),l=o?"under":mr[e]?"surface":st[e]?.zone||_r[e]?.zone||"surface",h=i??(mr[e]?.look??0)*A/180;this.started||this.begin(!1),this.frozen=!1,this.play(),this.land({x:n,z:c,zone:l},h)}}const o9=`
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
}`,i9=`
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
}`,qc=(r=1,e=1)=>new es(r,e,{depthBuffer:!1,minFilter:$a,magFilter:$a,generateMipmaps:!1}),t3=(r,e)=>new Te({uniforms:r,vertexShader:yi,fragmentShader:e,depthTest:!1,depthWrite:!1});class a9{tiles=qc(12,7);back=qc();current=qc();reduce=t3({scene:{value:null}},o9);meter=t3({cells:{value:this.tiles.texture},previous:{value:null},daylight:{value:1},rain:{value:0},delta:{value:.016},cut:{value:1},cave:{value:0}},i9);last=y(0,1e6);look=y();gaze=y();zone=-1;lastTime=-1e4;reset(){this.zone=-1}update(e,t,s,i,o,a,n,c,l,h){const d=this.meter.uniforms;i.getWorldDirection(this.gaze);const f=this.zone!==c||this.last.distanceToSquared(i.position)>19.36||this.look.dot(this.gaze)<.682||Math.abs(this.lastTime-l)>.416||Math.abs(d.daylight.value-a)>.39;this.last.copy(i.position),this.look.copy(this.gaze),this.zone=c,this.lastTime=l,t.material=this.reduce,this.reduce.uniforms.scene.value=o,e.setRenderTarget(this.tiles),e.render(t,s);const p=this.current;return this.current=this.back,this.back=p,t.material=this.meter,d.previous.value=p.texture,d.daylight.value=a,d.rain.value=n,d.cave.value=c,d.cut.value=Number(f),d.delta.value=E(h,0,.119),e.setRenderTarget(this.current),e.render(t,s),this.current.texture}}const Pf=7.54,Lf=29,Cf=3.8,Df=14;class n9{centre=y(0,1e5);direction=y();sun=y();aim=y();x=y();y=y();up=y(0,1,0);detail=y();local=y();bins=new WeakMap;live=[];epoch=0;collect=e=>{const t=e;if(!t.isInstancedMesh||t.frustumCulled||t.count<2||!t.instanceColor||t.instanceMatrix.usage!==c0||!(t.layers.mask&78))return;let s=this.bins.get(t);s||(s={epoch:-1,m:t,version:-1,total:0,local:0,detail:0},this.bins.set(t,s)),(this.epoch!==s.epoch||s.total!==t.count||s.version!==t.instanceMatrix.version)&&this.split(s),this.live.push(s)};prepare(e,t,s){this.live.length=0,t.getWorldDirection(this.aim),(this.centre.distanceToSquared(t.position)>.21||this.direction.dot(this.aim)<.9983||this.sun.distanceToSquared(s)>9e-6)&&(this.epoch++,this.centre.copy(t.position),this.direction.copy(this.aim),this.sun.copy(s),this.x.crossVectors(this.up,s).normalize(),this.y.crossVectors(s,this.x).normalize(),this.detail.copy(this.centre).addScaledVector(this.direction,Cf),this.local.copy(this.centre).addScaledVector(this.direction,Df)),e.traverseVisible(this.collect)}split(e){const{m:t}=e,s=t.geometry;s.boundingSphere||s.computeBoundingSphere();const{center:i,radius:o}=s.boundingSphere,a=t.instanceMatrix.array,n=t.instanceColor.array,{x:c,y:l,detail:h,local:d}=this,f=(g,v)=>{if(g!==v){for(let b=0;b<16;b++){const x=16*g+b,w=16*v+b,z=a[x];a[x]=a[w],a[w]=z}for(let b=0;b<3;b++){const x=3*g+b,w=3*v+b,z=n[x];n[x]=n[w],n[w]=z}}};let p=0,u=0,m=t.count;for(;u<m;){const g=16*u,v=a[g]*i.x+a[g+4]*i.y+a[g+8]*i.z+a[g+12],b=a[g+1]*i.x+a[g+5]*i.y+a[g+9]*i.z+a[g+13],x=a[g+2]*i.x+a[g+6]*i.y+a[g+10]*i.z+a[g+14],w=a[g]*a[g]+a[g+1]*a[g+1]+a[g+2]*a[g+2],z=a[g+4]*a[g+4]+a[g+5]*a[g+5]+a[g+6]*a[g+6],S=a[g+8]*a[g+8]+a[g+9]*a[g+9]+a[g+10]*a[g+10],j=Math.sqrt(W(w,z,S))*o,q=v-d.x,F=b-d.y,P=x-d.z;if(W(H(q*c.x+F*c.y+P*c.z),H(q*l.x+F*l.y+P*l.z))>j+Lf+2.94){f(u,--m);continue}const L=v-h.x,D=b-h.y,R=x-h.z;W(H(L*c.x+D*c.y+R*c.z),H(L*l.x+D*l.y+R*l.z))<=j+Pf+2.28&&f(u,p++),u++}e.epoch=this.epoch,e.total=t.count,e.detail=p,e.local=m,t.instanceMatrix.updateRanges.length===0&&(t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceColor.addUpdateRange(0,t.count*3)),t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,e.version=t.instanceMatrix.version}select(e){for(const t of this.live)t.m.count=t[e]}}const s3=["schist","feldspar","cliff","crag","rock","moss","wall","stone","lane","paving","grass","earth","gravel","wood","boards","lime","bark","pine","cloth","tiles","trail"],r9=r=>new Promise((e,t)=>{new i3().load(f3("media/"+r+".webp"),s=>{s.colorSpace=r.endsWith(".nor")?Ac:xl,s.wrapS=s.wrapT=Ji,s.anisotropy=r==="leaf"||r==="grove"?2:4,r==="sky"&&(s.wrapT=Fc),r==="canopy"&&(s.wrapS=s.wrapT=Fc,s.colorSpace=Ac,s.premultiplyAlpha=!0,s.anisotropy=1),e(s)},void 0,()=>t(new Error("材质读取失败 · "+r)))});async function c9(r){const e=[...s3,...s3.map(a=>a+".nor"),"leaf","grove","sky","faces","wanderers","brocade","dermis","homespun","clothkit","canopy"];let t=0;const s={},i=e.slice();async function o(){for(;i.length;){const a=i.shift();s[a]=await p3("材质「"+a+"」",()=>r9(a)),r(++t/e.length)}}return await Promise.all(Array.from({length:6},o)),s}const ur=(r,e=0)=>{const t=new Na(r+e,r,Qa);return t.format=sp,t.compareFunction=d3,t.magFilter=t.minFilter=yo,new es(r+e,r,{depthTexture:t,depthBuffer:!0,generateMipmaps:!1})},Tc=r=>new e1(-r,r,r,-r,.1,670),ne=r=>({value:r});class l9{constructor(e,t,s,i,o){this.maps=t,this.scans=s,this.gl=new h3({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!0,preserveDrawingBuffer:!1}),this.gl.info.autoReset=!1,this.gl.autoClear=!1,this.gl.setClearColor(9947109);const a=this.gl.extensions.has("EXT_color_buffer_float"),n=this.gl.getContext(),c=f=>n.getInternalformatParameter(n.RENDERBUFFER,f,n.SAMPLES),l=c(a?n.RGBA16F:n.RGBA8),h=c(n.DEPTH_COMPONENT24);this.coverage=[2,4].filter(f=>l?.includes(f)&&h?.includes(f));const d={type:a?o3:t2,generateMipmaps:!1};this.sceneTarget=new es(4,4,{...d,depthTexture:new Na(4,4,Qa)}),this.waterTarget=new es(4,4,{...d,depthTexture:new Na(4,4,Qa)}),this.resolvePass=new Te({uniforms:{src:ne(this.sceneTarget.texture),depth:ne(this.sceneTarget.depthTexture)},vertexShader:yi,depthTest:!0,depthWrite:!0,depthFunc:tp,fragmentShader:"uniform sampler2D src,depth;varying vec2 vUv;void main(){gl_FragColor=texture2D(src,vUv);gl_FragDepth=texture2D(depth,vUv).x;}"}),this.bloomA=new es(4,4,{...d,depthBuffer:!1}),this.bloomB=this.bloomA.clone(),this.airTarget=this.bloomA.clone(),this.air=new s4(this.root,o,d.type),this.mirror=new P4(d.type),this.uniforms={...this.air.uniforms,...this.shelter.uniforms,...this.mirror.uniforms,uSkyField:ne(i),uProbeStrength:ne(i?1:0),uScene:ne(this.sceneTarget.texture),uSceneDepth:ne(this.sceneTarget.depthTexture),uVP:ne(new Tt),uClip:ne(new Lt(this.cam.near,this.cam.far)),uScreen:ne(new Lt(1,1)),uDrip:ne(y(.084,.198,0)),uPlunge:ne(new Ct(0,0,-5,0)),uWakes:ne(Array.from({length:7},()=>new Ct(0,0,-30,0))),uTime:ne(0),uDay:ne(1),uRain:ne(0),uSun:ne(1),uCave:ne(0),uQuality:ne(2),uLight:ne(y(-.63,.79,.35).normalize()),uSky:ne(y(.062,.28,.66)),uHorizon:ne(y(.73,.86,1)),uLampGrid:ne(null),uEvening:ne(0),uClouds:ne(t.sky),uDirect:ne(y(1.6,1.44,1.15)),uAmbient:ne(y(.45,.49,.55)),uPlayer:ne(y()),uFlame:ne(y(12.2,13.5,-10.8)),uAura:ne(y()),uLantern:ne(y()),uFlash:ne(0),uMagic:ne(y()),uFarMap:ne(this.far.depthTexture),uCloseMap:ne(this.close.depthTexture),uFarProj:ne(new Tt),uCloseProj:ne(new Tt),uDetailProj:ne(new Tt),uAtlas:ne(new Ct),uTexel:ne(new Lt),tLeaf:ne(t.leaf),tGrove:ne(t.grove)},this.hungDepth=new Te({defines:{HUNG:1},uniforms:this.uniforms,side:nt,colorWrite:!1,vertexShader:Pi,fragmentShader:this.solidDepth.fragmentShader}),this.plantDepth=Vp(this),this.botanicalDepth=on(this,!0),this.leafDepth=on(this,!0,!0),this.bloomPass=new Te({uniforms:{inputTex:ne(null),axis:ne(new Lt),threshold:ne(.8)},depthTest:!1,depthWrite:!1,vertexShader:yi,fragmentShader:wp}),this.airPass=new Te({uniforms:{...this.uniforms,eye:ne(y()),worldRay:ne(new Tt),depthTex:ne(this.sceneTarget.depthTexture)},vertexShader:yi,fragmentShader:zp,depthTest:!1,depthWrite:!1}),this.contactPass=new Te({uniforms:{depthTex:ne(this.sceneTarget.depthTexture),radianceTex:ne(this.sceneTarget.texture),pixel:ne(new Lt),span:ne(new Lt),clipRange:this.uniforms.uClip,sun:this.uniforms.uSun,quality:ne(2),lightView:ne(y())},vertexShader:yi,fragmentShader:gp,depthTest:!1,depthWrite:!1}),this.displayPass=new Te({uniforms:{adapted:ne(this.meter.current.texture),contactTex:ne(this.contactMask.texture),bounceTex:ne(this.contactMask.textures[1]),daylight:this.uniforms.uDay,weatherFront:this.uniforms.uWeather,lens:ne(new Lt),airTex:ne(this.airTarget.texture),airCell:ne(new Lt),airEnabled:ne(1),inputTex:ne(this.sceneTarget.texture),depthTex:ne(this.sceneTarget.depthTexture),bloomTex:ne(this.bloomB.texture),pixel:ne(new Lt),clipRange:ne(new Lt(this.cam.near,this.cam.far)),sunUV:ne(y()),intensity:ne(1),bloomAmount:ne(.11),vignette:ne(1),damage:ne(0),quality:ne(2),exposure:ne(.96),cave:this.uniforms.uCave},vertexShader:yi,fragmentShader:kp,depthTest:!1,depthWrite:!1}),this.quad.frustumCulled=!1,this.setQuality(2)}maps;scans;shelter=new fp;root=new Da;water=new Da;effects=new Da;resolvePass;waterTarget;cam=new mn(56,1,.075,1450);gl;uniforms;mats=new Map;solidDepth=new Te({colorWrite:!1,side:nt,vertexShader:Pi,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});hungDepth;plantDepth;botanicalDepth;leafDepth;casters=new n9;closeCam=Tc(Lf);detailCam=Tc(Pf);farCam=Tc(224);far=ur(4096);close=ur(2048);frame=0;farDirty=!0;quality=2;glow=1;density=1;vignette=1;res=1;lastLight=y();atmosphere=1;coverage;sceneTarget;airTarget;airPass;contactMask=new es(4,4,{count:2,type:t2,depthBuffer:!1,minFilter:$a,magFilter:$a,generateMipmaps:!1});contactPass;bloomA;bloomB;blitCamera=new e1(-1,1,1,-1,0,1);quad=new ft(new ys(2,2),new Te);bloomPass;displayPass;mirror;meter=new a9;figures=[];stat={calls:0,faces:0,main:0};air;setQuality(e){this.quality=e,this.uniforms.uQuality.value=e;const t=[1536,2048,3072,4096][e],s=[512,1024,2048,3072][e],i=Math.min([0,0,1536,2304][e],Math.max(0,this.gl.capabilities.maxTextureSize-s)),o=i>=1024?i:0;if(this.uniforms.uAtlas.value.set(s/(s+o),o/(s+o),o/s,1/Math.max(1,o)),t!==this.far.width||s+o!==this.close.width||s!==this.close.height){this.far.dispose(),this.close.dispose(),this.far=ur(t),this.close=ur(s,o),this.uniforms.uFarMap.value=this.far.depthTexture,this.uniforms.uCloseMap.value=this.close.depthTexture;const a=this.gl.getRenderTarget();for(const n of[this.far,this.close])this.gl.setRenderTarget(n),this.gl.clear();this.gl.setRenderTarget(a)}this.uniforms.uTexel.value.set(1/s,1/t),this.farDirty=!0,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,s=[980,1366,1920,2880][this.quality],i=this.quality===3?1.42:this.quality===2?1.16:1,o=this.res*Math.min(Math.max(i,devicePixelRatio),s/Math.max(e,t)),a=Math.max(2,Math.round(e*o)),n=Math.max(2,Math.round(t*o));this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.gl.setSize(a,n,!1);const c=[0,0,88,224][this.quality]*1048576,h=(this.quality===3?[4,2]:[2,4]).find(p=>this.coverage.includes(p)&&a*n*12*p<=c)??0;this.sceneTarget.samples!==h&&(this.sceneTarget.dispose(),this.sceneTarget.samples=h),this.mirror.resize(a,n,this.quality),this.sceneTarget.setSize(a,n),this.waterTarget.setSize(a,n),this.uniforms.uScreen.value.set(a,n);const d=this.quality>=2?4:6;this.bloomA.setSize(Math.max(1,Math.floor(a/d)),Math.max(1,Math.floor(n/d)));const f=this.quality>2?3:d;this.airTarget.setSize(Math.max(1,Math.ceil(a/f)),Math.max(1,Math.ceil(n/f))),this.displayPass.uniforms.airCell.value.set(1/this.airTarget.width,1/this.airTarget.height),this.bloomB.setSize(this.bloomA.width,this.bloomA.height),this.displayPass.uniforms.pixel.value.set(1/a,1/n),this.contactMask.setSize(Math.ceil(a/2),Math.ceil(n/2)),this.contactPass.uniforms.pixel.value.set(1/a,1/n)}material(e,t={}){const s=this.mats.get(e);if(s)return s;const{map:i,color:o=16777215,brightness:a=1,normal:n=.72,scale:c=1,gray:l=0,tri:h=0,gloss:d=.1,emission:f=0}=t,p={plaster:1,roof:2,cap:3,wood:4,aged:4,timber:4,dark:4,board:4,kiln:5,soot:5,coal:6,steel:7,glint:7,ceramic:8,patina:9,culm:10,bark:11,pine:12},u=["lamp","vines","awning"].includes(e),m=["karst","shoal","flowstone","geode"].indexOf(e)+1,g=m?{uFissure:ne(this.maps.schist),uFissureN:ne(this.maps["schist.nor"])}:{},v=new Te({name:e,defines:u?{HUNG:1}:m?{GROTTO:m}:{},vertexColors:!0,side:nt,vertexShader:Pi,fragmentShader:bp,uniforms:{...this.uniforms,...g,uAge:ne(p[e]||0),uBase:ne(i?this.maps[i]:null),uDetail:ne(i?this.maps[i+".nor"]:null),uTint:ne(new Zt(o).multiplyScalar(a)),uNormalAmp:ne(n),uTiling:ne(i?c:0),uGray:ne(l),uTri:ne(h),uGloss:ne(d),uEmission:ne(f)}});return this.mats.set(e,v),v}terrain(){const e={};for(const t of["Grass","Trail","Earth","Gravel","Cobble","Rock"]){const s=t==="Cobble"?"lane":t==="Rock"?"crag":t.toLowerCase();e["t"+t]=ne(this.maps[s]),e["n"+t]=ne(this.maps[s+".nor"])}return new Te({name:"Mountain floor",vertexShader:yp,fragmentShader:xp,uniforms:{...this.uniforms,...e},vertexColors:!0})}lighting(e,t=!1){const s=this.uniforms,i=this.air.active;this.air.illuminate(e,this.sceneTarget.height);const{direct:o,fill:a,key:n,climate:c}=this.air.light,l=t?0:c.y,h=c.z;s.uDay.value=l,s.uSun.value=t?0:M(-.03,.13,c.x)*(1-.964*i.shade),s.uRain.value=t?0:i.rain,s.uCave.value=t?1:0,s.uEvening.value=t?.45:1-M(-.015,.26,c.x-i.shade*.061),s.uLight.value.copy(o),s.uSky.value.set(.053,.275,.672).lerp(y(.21,.26,.329),i.shade).multiply(a),s.uHorizon.value.set(.72+h*.39,.86-h*.17,.99-h*.39).lerp(y(.388,.471,.565),i.shade).multiply(a),s.uAmbient.value.set(.347,.436,.541).multiply(a),s.uDirect.value.set(2.893,2.511,2.081).multiply(n),t&&(s.uAmbient.value.set(.082,.16,.22),s.uDirect.value.setScalar(0)),this.lastLight.distanceTo(o)>.016&&(this.farDirty=!0)}shadows(e,t,s,i){const o=this.gl,a=this.uniforms.uLight.value;e.position.copy(a).multiplyScalar(310),e.lookAt(0,0,0);const n=e===this.detailCam,c=n?t.width-t.height:t.height,l=2*e.right/c,h=s.clone().applyQuaternion(e.quaternion.clone().invert());h.x=Math.round(h.x/l)*l,h.y=Math.round(h.y/l)*l,h.applyQuaternion(e.quaternion),e.position.add(h),e.updateMatrixWorld(),i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),t.viewport.set(n?t.height:0,0,c,c),o.setRenderTarget(t),n||o.clear(),e.layers.set(1),this.root.overrideMaterial=this.solidDepth,o.render(this.root,e),e.layers.set(e!==this.farCam&&this.quality>1?2:7),this.root.overrideMaterial=this.leafDepth,o.render(this.root,e),e.layers.set(3),this.root.overrideMaterial=this.plantDepth,o.render(this.root,e),e!==this.farCam&&this.quality>1&&(e.layers.set(6),this.root.overrideMaterial=this.botanicalDepth,o.render(this.root,e)),e.layers.set(5),this.root.overrideMaterial=this.hungDepth,o.render(this.root,e),this.root.overrideMaterial=null}draw(e,t,s=0){const i=this.gl,o=this.cam,a=this.uniforms;this.frame++,a.uTime.value=e,this.air.sky.visible=a.uCave.value===0,i.info.reset(),this.root.updateMatrixWorld();const n=o.getWorldDirection(y()),c=1.881/o.projectionMatrix.elements[5];if(!a.uCave.value){if(this.farDirty||this.quality>0)for(const g of this.figures)g(c,!0);if(this.shelter.update(this),this.air.prepare(i,o,e,this.quality,a.uPlayer.value),this.farDirty&&(this.shadows(this.farCam,this.far,y(0,26,-33),a.uFarProj.value),this.farDirty=!1,this.lastLight.copy(a.uLight.value)),this.quality>0){const g=o.position.clone().addScaledVector(n,Df);this.casters.prepare(this.root,o,a.uLight.value);try{this.casters.select("local"),this.shadows(this.closeCam,this.close,g,a.uCloseProj.value),this.close.width>this.close.height&&(this.casters.select("detail"),g.copy(o.position).addScaledVector(n,Cf),this.shadows(this.detailCam,this.close,g,a.uDetailProj.value))}finally{this.casters.select("total")}}}const l=i.info.render.calls;for(const g of this.figures)g(c,!1);this.mirror.draw(this),i.setRenderTarget(this.sceneTarget),i.clear(),i.render(this.root,o),a.uCave.value||this.air.composite(i,o,this.sceneTarget);const h=this.displayPass.uniforms,d=this.bloomPass.uniforms,f=this.water.children.length&&this.water.visible?this.waterTarget:this.sceneTarget;f===this.waterTarget&&(i.setRenderTarget(f),this.resolvePass.uniforms.depth.value=this.sceneTarget.depthTexture,this.quad.material=this.resolvePass,i.render(this.quad,this.blitCamera),a.uVP.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),a.uSceneDepth.value=this.sceneTarget.depthTexture,i.render(this.water,o)),this.effects.children.length&&i.render(this.effects,o),h.inputTex.value=f.texture;const p=this.quality>0;if(p){const g=this.contactPass.uniforms,v=o.projectionMatrix.elements;g.span.value.set(2/v[0],2/v[5]),g.lightView.value.copy(a.uLight.value).transformDirection(o.matrixWorldInverse),g.quality.value=this.quality,g.depthTex.value=f.depthTexture,g.radianceTex.value=f.texture,this.quad.material=this.contactPass,i.setRenderTarget(this.contactMask),i.render(this.quad,this.blitCamera)}if(h.airEnabled.value=p&&a.uSun.value>.05?1:0,h.airEnabled.value){const g=this.airPass.uniforms;g.depthTex.value=f.depthTexture,g.eye.value.copy(o.position),g.worldRay.value.copy(o.matrixWorld).setPosition(0,0,0).multiply(o.projectionMatrixInverse),this.quad.material=this.airPass,i.setRenderTarget(this.airTarget),i.render(this.quad,this.blitCamera)}p&&(this.quad.material=this.bloomPass,i.setRenderTarget(this.bloomA),d.inputTex.value=f.texture,d.axis.value.set(1.55/this.bloomA.width,0),d.threshold.value=.72,i.render(this.quad,this.blitCamera),i.setRenderTarget(this.bloomB),d.inputTex.value=this.bloomA.texture,d.axis.value.set(0,1.55/this.bloomB.height),d.threshold.value=0,i.render(this.quad,this.blitCamera)),p?h.adapted.value=this.meter.update(i,this.quad,this.blitCamera,o,f.texture,a.uDay.value,a.uRain.value,a.uCave.value,e,t):this.meter.reset(),h.bloomAmount.value=p?.072*this.glow:0,h.vignette.value=this.vignette,h.quality.value=this.quality,h.damage.value=s,h.exposure.value=this.atmosphere*V(1.35,.876,a.uDay.value),h.depthTex.value=f.depthTexture;const u=a.uLight.value,m=u.clone().multiplyScalar(300).add(o.position).project(o);h.sunUV.value.set(m.x*.5+.5,m.y*.5+.5,n.dot(u)),h.intensity.value=p?a.uSun.value:0,this.quad.material=this.displayPass,i.setRenderTarget(null),i.render(this.quad,this.blitCamera),this.stat.calls=i.info.render.calls,this.stat.main=i.info.render.calls-l,this.stat.faces=i.info.render.triangles}}async function h9(){const r=ve("#load");let e=0,t=0,s=0,i=0,o=0;function a(){const v=e*.547+t*.221+s*.11+i*.112+o*.01;ve("#percent").textContent=Math.round(v*100)+"%",ve("#progress-fill").style.transform="scaleX("+v+")"}const[n,c,l,h]=await Promise.all([c9(v=>{e=v,a()}),Cp(v=>{t=v,a()}),up(v=>{s=v,a()}).then(v=>(s=1,a(),v)),Promise.all([qp(v=>{i=v,a()}),ip(v=>{o=v,a()})]).then(([v])=>(i=o=1,a(),v))]),d=ve("#world"),f=new l9(d,n,c,l,h),p=new s9(f);let u=performance.now(),m=u;const g=v=>{const b=p.prefs.fps;if(b&&v+.66<m){requestAnimationFrame(g);return}m=b?Math.max(v-1e3/b*.85,m)+1e3/b:v;const x=Math.max(1e-4,(v-u)/1e3);u=v,p.frame(x),requestAnimationFrame(g)};d.addEventListener("webglcontextlost",v=>{v.preventDefault(),p.mode==="play"&&p.pause(),r.hidden=!1,r.innerHTML="<p>图形设备连接已中断，正在恢复。</p>"}),d.addEventListener("webglcontextrestored",()=>location.reload()),p.frame(.001),r.hidden=!0,requestAnimationFrame(g)}h9().catch(r=>{const e=ve("#load");e.innerHTML='<div><h1>山路未通</h1><p></p><button onclick="location.reload()">重新加载</button></div>',ve("p",e).textContent=r instanceof u3?r.message+"。请检查网络和游戏文件后重试。":"请使用支持 WebGL 2 的现代浏览器。"+String(r.message),console.error(r)});
