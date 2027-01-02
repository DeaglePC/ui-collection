import{r as g,j as d}from"./client-C42KW-Vk.js";const Le="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",Se=`#extension GL_OES_standard_derivatives : enable
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uTime;uniform vec2 uHill;uniform float uAmp;uniform float uRad;
uniform vec3 uBg;uniform vec3 uLine;uniform vec3 uAccent;
uniform float uDensity;uniform float uWidth;uniform float uEvery;uniform float uFill;
vec2 hash2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy)*2.-1.;}
// gradient noise with a quintic fade: C2-smooth, so iso-lines have no kinks or grid bias
float gn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.);
float a=dot(hash2(i),f),b=dot(hash2(i+vec2(1.,0.)),f-vec2(1.,0.));
float c=dot(hash2(i+vec2(0.,1.)),f-vec2(0.,1.)),d=dot(hash2(i+vec2(1.,1.)),f-vec2(1.,1.));
return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
const mat2 R=mat2(1.62,1.18,-1.18,1.62);
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*gn(p);p=R*p+vec2(3.1,1.7);a*=.46;}return v;}
void main(){
vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;
float t=uTime*.018;
vec2 s=p*.95;
vec2 q=vec2(fbm(s+vec2(0.,t)),fbm(s+vec2(5.2,1.3)-vec2(t*.8,0.)));
float h=fbm(s*.9+1.25*q+vec2(t*.3,-t*.2))*1.35;
vec2 d=p-uHill;
h+=uAmp*.4*exp(-dot(d,d)/(uRad*uRad));
float v=h*uDensity;
// euclidean gradient (not fwidth) keeps diagonal lines as wide as straight ones
float fw=max(length(vec2(dFdx(v),dFdy(v))),1e-5);
float k=floor(v+.5);
float dist=abs(v-k)/fw;
float n=max(uEvery,1.);
float m=mod(k,n);
float idx=uEvery>=1.?clamp(step(m,.5)+step(n-.5,m),0.,1.):0.;
float w=uWidth*mix(1.,2.2,idx);
float a=clamp(max(w,1.)*.5+.5-dist,0.,1.)*min(w,1.);
// where lines pile closer than a few pixels they melt into their average ink instead of moire
a=mix(a,clamp(w*fw,0.,1.),smoothstep(.18,.42,fw));
float lvl=clamp(floor(v)/uDensity/1.1+.5,0.,1.);
vec3 col=mix(uBg,uLine,uFill*.75*lvl);
col=mix(col,mix(uLine,uAccent,idx),a*mix(.78,1.,idx));
gl_FragColor=vec4(col,1.);
}`;function G(i){let s=(i||"").replace("#","");s.length===3&&(s=s.replace(/./g,v=>v+v));const l=parseInt(s.slice(0,6),16);return Number.isNaN(l)?[0,0,0]:[(l>>16&255)/255,(l>>8&255)/255,(l&255)/255]}function Te(){const i=navigator;return(i.hardwareConcurrency||8)<=4||(i.deviceMemory??8)<=4||!!i.connection?.saveData}const f=(i,s)=>typeof i=="number"&&Number.isFinite(i)?i:s;function ke({background:i="#d9d9d9",line:s="#111113",accent:l,density:v=20,lineWidth:b=1,indexEvery:E=5,speed:w=1,fill:A=.15,mouse:M=!0,hill:F=1,radius:_=.22,quality:L="auto",children:j,className:ue,style:fe}){const H=g.useRef(null),I=g.useRef(null),h=g.useRef({background:i,line:s,accent:l,density:v,lineWidth:b,indexEvery:E,speed:w,fill:A,mouse:M,hill:F,radius:_}),S=g.useRef(()=>{});return g.useEffect(()=>{h.current={background:i,line:s,accent:l,density:v,lineWidth:b,indexEvery:E,speed:w,fill:A,mouse:M,hill:F,radius:_},S.current()},[i,s,l,v,b,E,w,A,M,F,_]),g.useEffect(()=>{const p=H.current,W=I.current;if(!p||!W)return;const x=document.createElement("canvas");x.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const e=x.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e||!e.getExtension("OES_standard_derivatives")){e?.getExtension("WEBGL_lose_context")?.loseContext();return}const O=(t,o)=>{const r=e.createShader(t);return e.shaderSource(r,o),e.compileShader(r),r},z=O(e.VERTEX_SHADER,Le),U=O(e.FRAGMENT_SHADER,Se),u=e.createProgram();if(e.attachShader(u,z),e.attachShader(u,U),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){e.getExtension("WEBGL_lose_context")?.loseContext();return}W.appendChild(x),e.useProgram(u);const V=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,V),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const Y=e.getAttribLocation(u,"a");e.enableVertexAttribArray(Y),e.vertexAttribPointer(Y,2,e.FLOAT,!1,0,0);const a=t=>e.getUniformLocation(u,t),me=a("uRes"),de=a("uTime"),ve=a("uHill"),he=a("uAmp"),pe=a("uRad"),xe=a("uBg"),ge=a("uLine"),ye=a("uAccent"),Re=a("uDensity"),be=a("uWidth"),Ee=a("uEvery"),we=a("uFill"),Ae=matchMedia("(prefers-reduced-motion: reduce)").matches,T=L==="low"||L==="auto"&&Te(),Me=T?1:2,X=T?12e5:4e6,Fe=1e3/(T?30:60);let m=1,K=1;const n={x:.35,y:-.1,vx:0,vy:0,amp:0,va:0},y={x:0,y:0,at:-1e9};let J=0,Q=0,k=performance.now();const Z=t=>({x:.42*Math.sin(t*.21+.9)+.16*Math.sin(t*.53+2.1),y:.3*Math.sin(t*.17+2.6)+.12*Math.cos(t*.41)}),_e=(t,o)=>{const r=h.current,c=r.mouse!==!1&&o-y.at<2600,se=c?y:Z(Q),P=c?34:18,ce=2*Math.sqrt(P)*.82;n.vx+=((se.x-n.x)*P-n.vx*ce)*t,n.vy+=((se.y-n.y)*P-n.vy*ce)*t,n.x+=n.vx*t,n.y+=n.vy*t;const le=10;n.va+=((f(r.hill,1)-n.amp)*le-n.va*2*Math.sqrt(le))*t,n.amp+=n.va*t},B=()=>{const t=h.current;e.uniform3fv(xe,G(t.background)),e.uniform3fv(ge,G(t.line)),e.uniform3fv(ye,G(t.accent??t.line)),e.uniform1f(Re,Math.max(1,f(t.density,20))),e.uniform1f(be,Math.max(.1,f(t.lineWidth,1))*m),e.uniform1f(Ee,Math.max(0,Math.round(f(t.indexEvery,5)))),e.uniform1f(we,Math.min(1,Math.max(0,f(t.fill,.15)))),e.uniform1f(pe,Math.max(.02,f(t.radius,.22))),e.uniform1f(he,n.amp),e.uniform2f(ve,n.x*.5*K,-n.y*.5),e.uniform1f(de,J),e.drawArrays(e.TRIANGLES,0,3)};S.current=B;const $=()=>{const t=Math.max(1,p.clientWidth),o=Math.max(1,p.clientHeight);m=Math.min(devicePixelRatio||1,Me),t*o*m*m>X&&(m=Math.sqrt(X/(t*o)));const r=Math.max(1,Math.round(t*m)),c=Math.max(1,Math.round(o*m));K=t/o,x.width=r,x.height=c,e.viewport(0,0,r,c),e.uniform2f(me,r,c),B()},ee=t=>{if(!h.current.mouse)return;const o=p.getBoundingClientRect(),r=(t.clientX-o.left)/o.width*2-1,c=(t.clientY-o.top)/o.height*2-1;Math.abs(r)>1.15||Math.abs(c)>1.15||(y.x=r,y.y=c,y.at=performance.now())};let R=0,te=0,C=!0,D=!document.hidden;const ne=t=>{if(R=requestAnimationFrame(ne),t-te<Fe-1)return;te=t;const o=Math.min(.05,(t-k)/1e3);k=t,J+=o*f(h.current.speed,1),Q+=o,_e(o,t),B()},q=()=>{!R&&C&&D&&!Ae&&(k=performance.now(),R=requestAnimationFrame(ne))},N=()=>{cancelAnimationFrame(R),R=0};n.amp=f(h.current.hill,1);const oe=Z(0);n.x=oe.x,n.y=oe.y;const ie=new ResizeObserver($);ie.observe(p);const re=new IntersectionObserver(([t])=>{C=!!t?.isIntersecting,C?q():N()});re.observe(p);const ae=()=>{D=!document.hidden,D?q():N()};return document.addEventListener("visibilitychange",ae),addEventListener("pointermove",ee,{passive:!0}),$(),q(),()=>{N(),S.current=()=>{},ie.disconnect(),re.disconnect(),document.removeEventListener("visibilitychange",ae),removeEventListener("pointermove",ee),e.deleteBuffer(V),e.deleteProgram(u),e.deleteShader(z),e.deleteShader(U),e.getExtension("WEBGL_lose_context")?.loseContext(),x.remove()}},[L]),d.jsxs("div",{ref:H,className:ue,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",background:i,...fe},children:[d.jsx("div",{ref:I,"aria-hidden":"true",style:{position:"absolute",inset:0}}),j?d.jsx("div",{style:{position:"relative",height:"100%"},children:j}):null]})}const Be={background:"#d9d9d9",line:"#111113",density:20,lineWidth:1,indexEvery:5,speed:1,fill:.15,hill:1};function Ce(i){return d.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:d.jsx(ke,{...Be,...i})})}function qe(){return d.jsx("div",{className:"spimi-stage",children:d.jsx(Ce,{})})}export{qe as default};
