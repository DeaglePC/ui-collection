import{r as x,j as h}from"./client-C42KW-Vk.js";const le="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",fe=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uDpr;uniform float uTime;uniform float uCell;
uniform float uAng;uniform float uAng2;uniform vec2 uOff2;uniform float uHas2;
uniform vec3 uLens;uniform float uLensR;uniform float uContrast;uniform float uGrain;
uniform vec3 uBg;uniform vec3 uInk;uniform vec3 uInk2;
vec2 hash2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453)*2.-1.;}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// gradient noise, roughly -0.7..0.7
float gn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.);
return mix(mix(dot(hash2(i),f),dot(hash2(i+vec2(1.,0.)),f-vec2(1.,0.)),u.x),
mix(dot(hash2(i+vec2(0.,1.)),f-vec2(0.,1.)),dot(hash2(i+vec2(1.,1.)),f-vec2(1.,1.)),u.x),u.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(h1(i),h1(i+vec2(1.,0.)),u.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),u.x),u.y);}
// the continuous image being screened: light drifting over the sheet
float field(vec2 px){
vec2 uv=(px-.5*uRes)/min(uRes.x,uRes.y);
float t=uTime*.75;
vec2 w=vec2(gn(uv*1.2+vec2(0.,t*.045)),gn(uv*1.2+vec2(5.2,1.3-t*.04)));
vec2 q=uv*1.55+w*.6;
float f=gn(q+vec2(t*.06,-t*.045))*.75+gn(q*2.2+vec2(3.1-t*.05,t*.07))*.32+gn(uv*.65+vec2(7.4+t*.025,2.))*.6;
return f;
}
float lensAt(vec2 px){vec2 d=(px-uLens.xy)/uLensR;return uLens.z*exp(-dot(d,d)*1.6);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
// ink coverage of one screen at this pixel
float screen(vec2 px,float ang,float tone,float rough){
float c=cos(ang),s=sin(ang);
vec2 p=mat2(c,-s,s,c)*(px-.5*uRes)/uCell;
vec2 f=fract(p);
// dot area follows tone (r=sqrt(a/pi)); the tone^4 term closes the last holes near full ink
float r=sqrt(tone*.3183)+.14*tone*tone*tone*tone+rough*min(1.,tone*12.);
float k=.28;
float d=smin(smin(length(f)-r,length(f-vec2(1.,0.))-r,k),smin(length(f-vec2(0.,1.))-r,length(f-1.)-r,k),k);
float aa=.85/uCell;
// sub-pixel dots fade out instead of leaving a half-covered pixel behind
return smoothstep(aa,-aa,d)*clamp(r/(1.5*aa),0.,1.);
}
void main(){
vec2 px=gl_FragCoord.xy;
float base=field(px);
float tone=clamp(.45+base*1.25*uContrast+lensAt(px),0.,1.);
// ragged edges and paper tooth at CSS-pixel scale so they look the same on any screen
float g=vn(px/(1.7*uDpr));
float rough=(g-.5)*.07*uGrain;
float cov=screen(px,uAng,tone,rough);
vec3 col=uBg*(1.+(h1(floor(px/uDpr))-.5)*.07*uGrain);
// ink is not perfectly flat either
col=mix(col,uInk,cov*(1.-.1*uGrain*vn(px/(5.*uDpr))));
if(uHas2>.5){
vec2 p2=px+uOff2;
float tone2=clamp(.4+(field(p2)*.75+gn(p2/min(uRes.x,uRes.y)*1.8+vec2(uTime*.03,9.))*.35)*1.25*uContrast+lensAt(p2)*.8+.02,0.,1.);
float cov2=screen(p2,uAng2,tone2,rough);
col*=mix(vec3(1.),uInk2,cov2);
}
gl_FragColor=vec4(col,1.);
}`;function T(i){let a=i.replace("#","");a.length===3&&(a=a.replace(/./g,m=>m+m));const d=parseInt(a.slice(0,6),16);return Number.isNaN(d)?[0,0,0]:[(d>>16&255)/255,(d>>8&255)/255,(d&255)/255]}function ue(){const i=navigator;return(i.hardwareConcurrency||8)<=4||(i.deviceMemory??8)<=4||!!i.connection?.saveData}function de({background:i="#d9d9d9",ink:a="#111113",second:d=null,cell:m=10,angle:_=30,speed:F=1,contrast:P=1,mouse:D=!0,lens:B=.4,grain:G=.4,quality:k="auto",children:N,className:ie,style:ae}){const j=x.useRef(null),H=x.useRef(null),R=x.useRef({background:i,ink:a,second:d,cell:m,angle:_,speed:F,contrast:P,mouse:D,lens:B,grain:G}),E=x.useRef(null);return x.useEffect(()=>{R.current={background:i,ink:a,second:d,cell:m,angle:_,speed:F,contrast:P,mouse:D,lens:B,grain:G},E.current?.()}),x.useEffect(()=>{const p=j.current,O=H.current;if(!p||!O)return;const s=document.createElement("canvas");s.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const e=s.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e)return;const U=(t,f)=>{const c=e.createShader(t);return e.shaderSource(c,f),e.compileShader(c),c},q=U(e.VERTEX_SHADER,le),$=U(e.FRAGMENT_SHADER,fe),u=e.createProgram();if(e.attachShader(u,q),e.attachShader(u,$),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){e.getExtension("WEBGL_lose_context")?.loseContext();return}O.appendChild(s),e.useProgram(u);const V=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,V),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const W=e.getAttribLocation(u,"a");e.enableVertexAttribArray(W),e.vertexAttribPointer(W,2,e.FLOAT,!1,0,0);const o=t=>e.getUniformLocation(u,t),r={res:o("uRes"),dpr:o("uDpr"),time:o("uTime"),cell:o("uCell"),ang:o("uAng"),ang2:o("uAng2"),off2:o("uOff2"),has2:o("uHas2"),lens:o("uLens"),lensR:o("uLensR"),contrast:o("uContrast"),grain:o("uGrain"),bg:o("uBg"),ink:o("uInk"),ink2:o("uInk2")},se=matchMedia("(prefers-reduced-motion: reduce)").matches,z=k==="low"||k==="auto"&&ue(),l=Math.min(window.devicePixelRatio||1,z?1:2),ce=1e3/(z?24:30);let y=1,b=1;const n={x:0,y:0,tx:0,ty:0};let Y=-1/0,A=!1,X=30,w=performance.now();const K=t=>{n.tx=y*(.5+.3*Math.sin(t*.23)+.06*Math.sin(t*.61)),n.ty=b*(.5+.28*Math.sin(t*.17+1.3))},M=()=>{const t=R.current;e.uniform2f(r.res,s.width,s.height),e.uniform1f(r.dpr,l),e.uniform1f(r.time,X),e.uniform1f(r.cell,Math.max(3,t.cell)*l),e.uniform1f(r.ang,t.angle*Math.PI/180),e.uniform1f(r.ang2,(t.angle+45)*Math.PI/180),e.uniform2f(r.off2,2.5*l,-1.8*l),e.uniform1f(r.has2,t.second?1:0),e.uniform3fv(r.ink2,T(t.second||"#ffffff")),e.uniform3f(r.lens,n.x*l,(b-n.y)*l,t.lens),e.uniform1f(r.lensR,Math.max(90,Math.min(y,b)*.28)*l),e.uniform1f(r.contrast,t.contrast),e.uniform1f(r.grain,Math.max(0,Math.min(1,t.grain))),e.uniform3fv(r.bg,T(t.background)),e.uniform3fv(r.ink,T(t.ink)),e.drawArrays(e.TRIANGLES,0,3)},J=()=>{y=Math.max(1,p.clientWidth),b=Math.max(1,p.clientHeight),s.width=Math.round(y*l),s.height=Math.round(b*l),e.viewport(0,0,s.width,s.height),v||(K(performance.now()/1e3),n.x=n.tx,n.y=n.ty),M()},Q=t=>{if(!R.current.mouse)return;const f=p.getBoundingClientRect(),c=t.clientX-f.left,g=t.clientY-f.top;A=c>=0&&g>=0&&c<=f.width&&g<=f.height,A&&(n.tx=c,n.ty=g,Y=performance.now())},Z=()=>{A=!1};let v=0,ee=0,L=!0,C=!document.hidden;const te=t=>{if(v=requestAnimationFrame(te),t-ee<ce)return;const f=Math.min(.1,(t-w)/1e3);ee=t,w=t,X+=f*R.current.speed;const c=R.current.mouse&&A&&t-Y<2500;c||K(t/1e3);const g=1-Math.exp(-f*(c?7:2.5));n.x+=(n.tx-n.x)*g,n.y+=(n.ty-n.y)*g,M()},I=()=>{!v&&L&&C&&!se&&(w=performance.now(),v=requestAnimationFrame(te))},S=()=>{cancelAnimationFrame(v),v=0},ne=new ResizeObserver(J);ne.observe(p);const oe=new IntersectionObserver(([t])=>{L=!!t?.isIntersecting,L?I():S()});oe.observe(p);const re=()=>{C=!document.hidden,C?I():S()};return document.addEventListener("visibilitychange",re),addEventListener("pointermove",Q,{passive:!0}),document.documentElement.addEventListener("pointerleave",Z),E.current=()=>{v||M()},J(),I(),()=>{S(),E.current=null,ne.disconnect(),oe.disconnect(),document.removeEventListener("visibilitychange",re),removeEventListener("pointermove",Q),document.documentElement.removeEventListener("pointerleave",Z),e.deleteBuffer(V),e.deleteProgram(u),e.deleteShader(q),e.deleteShader($),e.getExtension("WEBGL_lose_context")?.loseContext(),s.remove()}},[k]),h.jsxs("div",{ref:j,className:ie,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",background:`radial-gradient(circle, ${a} 0 28%, transparent 31%) 0 0 / ${m}px ${m}px, ${i}`,...ae},children:[h.jsx("div",{ref:H,"aria-hidden":"true",style:{position:"absolute",inset:0}}),N?h.jsx("div",{style:{position:"relative",height:"100%"},children:N}):null]})}const me={background:"#d9d9d9",ink:"#111113",second:null,cell:10,angle:30,speed:1};function ve(i){const a=i.second&&/^#[0-9a-f]{3,8}$/i.test(i.second)?i.second:null;return h.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:h.jsx(de,{...me,...i,second:a})})}function pe(){return h.jsx("div",{className:"spimi-stage",children:h.jsx(ve,{})})}export{pe as default};
