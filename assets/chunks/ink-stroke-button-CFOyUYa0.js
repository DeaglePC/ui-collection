import{r as $,j as V}from"./client-C42KW-Vk.js";import{T as ae}from"./wrapper-Br8D3r4L.js";import{s as ce}from"./stage-i18n-CrbE8SK_.js";import{u as ue}from"./index-BAuznkL7.js";import{g as H}from"./index-I1jVCVBc.js";import{c as J}from"./utils-0Vhn7WZk.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";H.registerPlugin(ue);const fe=[4/255,95/255,100/255],le=[198/255,245/255,111/255],Z=.52,de=.08,me=.06,ve=1.6,xe=1.6,re=.15,oe=2.5,se=.28,ie=1,Ee=.22,pe=.8,Te=1.6,Re=2.4,he=.88,_e=.35,K=3,Pe=12,be=.8,ye=3.5,Ae=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,z=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
`,Le=`${z}
uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec2 uValue;
uniform float uRadius;
uniform float uAspect;
uniform float uShape;
uniform float uMax;
uniform float uInk;
void main() {
  vec2 d = vUv - uPoint;
  d.x *= uAspect;
  float dab = exp(-pow(dot(d, d) / uRadius, uShape));
  vec4 base = texture(uTarget, vUv);
  outColor = uInk > 0.5
    ? vec4(min(base.x + dab * uValue.x, uMax), max(base.y, dab * uValue.y), 0.0, 1.0)
    : vec4(base.xy + dab * uValue, 0.0, 1.0);
}`,we=`${z}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uCell;
uniform float uDt;
uniform vec4 uFade;
uniform float uInk;
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uCell;
  vec4 value = texture(uSource, from);
  // Nothing flows in from outside, so teal washes back in behind the ink.
  vec2 edge = min(from, 1.0 - from) / (uCell * 0.75);
  vec4 carried = value * clamp(min(edge.x, edge.y), 0.0, 1.0);
  if (uInk > 0.5) {
    carried.y = value.y; // pools sit against the edge, so they keep it
    outColor = max(carried - uFade * uDt, 0.0);
  } else {
    outColor = carried / (1.0 + uFade * uDt);
  }
}`,te=`${z}
uniform vec2 uCell;
vec4 L(sampler2D s) { return texture(s, vUv - vec2(uCell.x, 0.0)); }
vec4 R(sampler2D s) { return texture(s, vUv + vec2(uCell.x, 0.0)); }
vec4 B(sampler2D s) { return texture(s, vUv - vec2(0.0, uCell.y)); }
vec4 T(sampler2D s) { return texture(s, vUv + vec2(0.0, uCell.y)); }
`,De=`${te}
uniform sampler2D uVelocity;
void main() {
  float div = R(uVelocity).x - L(uVelocity).x + T(uVelocity).y - B(uVelocity).y;
  outColor = vec4(0.5 * div, 0.0, 0.0, 1.0);
}`,Fe=`${te}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform float uKeep;
void main() {
  float sum = L(uPressure).x + R(uPressure).x + B(uPressure).x + T(uPressure).x;
  outColor = vec4((sum * uKeep - texture(uDivergence, vUv).x) * 0.25, 0.0, 0.0, 1.0);
}`,Ue=`${te}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  vec2 grad = vec2(R(uPressure).x - L(uPressure).x, T(uPressure).x - B(uPressure).x);
  outColor = vec4(texture(uVelocity, vUv).xy - 0.5 * grad, 0.0, 1.0);
}`,Se=`${z}
uniform sampler2D uInk;
uniform sampler2D uLabel;
uniform vec3 uBase;
uniform vec3 uFill;
void main() {
  vec2 ink = texture(uInk, vUv).xy;
  float k = smoothstep(0.3, 0.72, ink.x + ink.y);
  vec3 surface = mix(uBase, uFill, k);
  vec3 text = mix(uFill, uBase, k);
  outColor = vec4(mix(surface, text, texture(uLabel, vUv).a), 1.0);
}`,Ie=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ce=(t,u,o,e,x,a)=>{const T=t<0?-t/(o-t):t>x?(t-x)/(t-o):-1,f=u<0?-u/(e-u):u>a?(u-a)/(u-e):-1,R=Math.max(T,f);return{x:t+(o-t)*R,y:u+(e-u)*R,side:T>=f}},Me=t=>{try{return t.matches(":focus-visible")}catch{return!0}},ke=(t,u)=>{const o=t.createProgram();if(!o)return null;for(const[a,T]of[[t.VERTEX_SHADER,Ae],[t.FRAGMENT_SHADER,u]]){const f=t.createShader(a);if(!f)return null;t.shaderSource(f,T),t.compileShader(f),t.attachShader(o,f),t.deleteShader(f)}if(t.bindAttribLocation(o,0,"aPos"),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS))return null;const e={},x=t.getProgramParameter(o,t.ACTIVE_UNIFORMS);for(let a=0;a<x;a+=1){const T=t.getActiveUniform(o,a)?.name;T&&(e[T]=t.getUniformLocation(o,T))}return{use:()=>t.useProgram(o),set:e}},ne=(t,...u)=>{for(const o of u)if(o)for(const e of"read"in o?[o.read,o.write]:[o])t.deleteTexture(e.tex),t.deleteFramebuffer(e.fbo)},ee=(t,u,o)=>{const e=t.createTexture(),x=t.createFramebuffer();if(!e||!x)return null;t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA16F,u,o,0,t.RGBA,t.HALF_FLOAT,null),t.bindFramebuffer(t.FRAMEBUFFER,x),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0);const a={tex:e,fbo:x,w:u,h:o};return t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE?(ne(t,a),null):(t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),a)},Q=(t,u,o)=>{const e=ee(t,u,o),x=ee(t,u,o);if(!e||!x)return ne(t,e,x),null;const a={read:e,write:x,swap:()=>{[a.read,a.write]=[a.write,a.read]}};return a},Be=(t,u,o)=>{const e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!e)return null;e.getExtension("EXT_color_buffer_float"),e.getExtension("EXT_color_buffer_half_float");const x=()=>e.getExtension("WEBGL_lose_context")?.loseContext(),T=[Le,we,De,Fe,Ue,Se].map(n=>ke(e,n));if(T.some(n=>!n))return x(),null;const[f,R,M,k,r,w]=T;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const B=e.createTexture();e.bindTexture(e.TEXTURE_2D,B),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const c=document.createElement("canvas");let m=null,y=null,A=null,i=null,v=1,h=1,U=1,D=1,L=1;const S=n=>{e.bindFramebuffer(e.FRAMEBUFFER,n?n.fbo:null),e.viewport(0,0,n?n.w:U,n?n.h:D),e.drawArrays(e.TRIANGLE_STRIP,0,4)},b=(n,s)=>(e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,s),n),I=(n,s,E,l,{radius:p,aspect:d,shape:_,isInk:P})=>{f.use(),e.uniform1i(f.set.uTarget,b(0,n.read.tex)),e.uniform2f(f.set.uPoint,s/v,1-E/h),e.uniform2f(f.set.uValue,...l),e.uniform1f(f.set.uRadius,p*p),e.uniform1f(f.set.uAspect,d),e.uniform1f(f.set.uShape,_),e.uniform1f(f.set.uMax,ve),e.uniform1f(f.set.uInk,P?1:0),S(n.write),n.swap()},G=(n,s,E,l)=>{if(!m)return;const p=n===i;R.use(),e.uniform1i(R.set.uVelocity,b(0,m.read.tex)),e.uniform1i(R.set.uSource,b(1,n.read.tex)),e.uniform2f(R.set.uCell,...s),e.uniform1f(R.set.uDt,E),e.uniform4f(R.set.uFade,...l,0),e.uniform1f(R.set.uInk,p?1:0),S(n.write),n.swap()},j=()=>{const n=c.getContext("2d");if(!n)return;c.width=U,c.height=D;const s=getComputedStyle(o);n.font=`${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize)*L}px ${s.fontFamily}`,"letterSpacing"in n&&(n.letterSpacing=`${(parseFloat(s.letterSpacing)||0)*L}px`);const E=o.textContent??"",l=n.measureText(E),p=l.fontBoundingBoxAscent??l.actualBoundingBoxAscent,d=l.fontBoundingBoxDescent??l.actualBoundingBoxDescent,_=(o.offsetHeight*L-(p+d))/2;n.fillStyle="#fff",n.fillText(E,o.offsetLeft*L,o.offsetTop*L+_+p),e.bindTexture(e.TEXTURE_2D,B),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,c),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1)},W=()=>{i&&(w.use(),e.uniform1i(w.set.uInk,b(0,i.read.tex)),e.uniform1i(w.set.uLabel,b(1,B)),e.uniform3fv(w.set.uBase,fe),e.uniform3fv(w.set.uFill,le),S(null))};return{resize:()=>{v=Math.max(1,u.offsetWidth),h=Math.max(1,u.offsetHeight),L=Math.min(window.devicePixelRatio||1,2),U=Math.round(v*L),D=Math.round(h*L),t.width=U,t.height=D,ne(e,m,y,A,i);const n=Math.max(8,Math.round(v/K)),s=Math.max(8,Math.round(h/K));return m=Q(e,n,s),y=Q(e,n,s),A=ee(e,n,s),i=Q(e,Math.max(8,v),Math.max(8,h)),!m||!y||!A||!i?!1:(j(),W(),!0)},step:(n,s)=>{if(!m||!y||!A||!i)return;const E=[1/m.read.w,1/m.read.h];if(s){const l={radius:Z,aspect:v/h,shape:1},p=[s.vx/K*re,-s.vy/K*re];I(m,s.x,s.y,p,{...l,isInk:!1}),I(i,s.x,s.y,[s.moved*me,0],{...l,isInk:!0})}M.use(),e.uniform2f(M.set.uCell,...E),e.uniform1i(M.set.uVelocity,b(0,m.read.tex)),S(A),k.use(),e.uniform2f(k.set.uCell,...E),e.uniform1i(k.set.uDivergence,b(1,A.tex));for(let l=0;l<Pe;l+=1)e.uniform1f(k.set.uKeep,l===0?be:1),e.uniform1i(k.set.uPressure,b(0,y.read.tex)),S(y.write),y.swap();r.use(),e.uniform2f(r.set.uCell,...E),e.uniform1i(r.set.uPressure,b(0,y.read.tex)),e.uniform1i(r.set.uVelocity,b(1,m.read.tex)),S(m.write),m.swap(),G(m,E,n,[oe,oe,0]),G(i,E,n,[xe,Re,0]),W()},pool:(n,s,E,l,p)=>{i&&I(i,n,s,[0,Te],{radius:l*p,aspect:l/E,shape:2,isInk:!0})},dispose:x}},Oe=({children:t,className:u,type:o="button",ref:e,...x})=>{const a=$.useRef(null),T=$.useRef(null),f=$.useRef(null),[R,M]=$.useState(!1),k=r=>{a.current=r,typeof e=="function"?e(r):e&&(e.current=r)};return ue(()=>{const r=a.current,w=T.current,B=f.current;if(!r||!w||!B)return;let c=null,m=!1,y=-1/0,A=null;const i={x:0,y:0,known:!1},v={x:0,y:0},h={x:0,y:0,rx:se,ry:ie,at:-1/0},U=(d,_,P)=>d>-P&&_>-P&&d<r.offsetWidth+P&&_<r.offsetHeight+P,D=()=>{H.ticker.remove(L),m=!1};function L(d,_){if(!c||!r)return D();const P=Math.min(_/1e3,1/30),C=1-Math.exp(-P/de),F=v.x+(i.x-v.x)*C,O=v.y+(i.y-v.y)*C,Y=F-v.x,g=O-v.y,X=Math.hypot(Y,g),N=i.known&&X>.2&&U(F,O,r.offsetHeight*Z*.6);v.x=F,v.y=O;const q=(d-h.at)/he;q<1&&c.pool(h.x,h.y,h.rx,h.ry,.15+.85*(1-(1-q)**3)),c.step(P,N?{x:F,y:O,vx:Y/P,vy:g/P,moved:X}:null),(N||q<1)&&(y=d),!A?.isActive()&&d-y>ye&&D()}const S=()=>{m||!c||(m=!0,H.ticker.add(L))},b=d=>{if(d.pointerType==="touch"||!c||r.disabled)return;const _=r.getBoundingClientRect(),P=_.width/r.offsetWidth||1,C=(d.clientX-_.left)/P,F=(d.clientY-_.top)/P,O=H.ticker.time;if(i.known&&U(C,F,0)&&!U(i.x,i.y,0)&&O-h.at>_e){const g=r.offsetWidth,X=r.offsetHeight,N=Ce(i.x,i.y,C,F,g,X);Object.assign(h,N.side?{x:N.x<g/2?0:g,y:X/2,rx:se,ry:ie}:{x:Math.min(Math.max(N.x,0),g),y:N.y<X/2?0:X,rx:Ee,ry:pe},{at:O})}(!i.known||!m)&&(v.x=i.known?i.x:C,v.y=i.known?i.y:F),Object.assign(i,{x:C,y:F,known:!0}),U(C,F,r.offsetHeight*Z*2)&&S()},I=d=>{r.dataset.active=String(d.type==="pointerenter"&&!r.disabled)},G=()=>{if(!Me(r)||(r.dataset.active="true",!c))return;A?.kill();const d=r.offsetHeight/2;Object.assign(i,{x:-r.offsetHeight*.4,y:d,known:!0}),Object.assign(v,{x:i.x,y:d}),S(),A=H.to(i,{x:r.offsetWidth*.75,duration:.6,ease:"power2.out"})},j=()=>{r.matches(":hover")||(r.dataset.active="false")},W=()=>{D(),c?.dispose(),c=null,M(!1)},n=()=>{c&&!c.resize()&&W()},s=new ResizeObserver(n),E=()=>{if(!(c||Ie())&&(c=Be(w,r,B),!!c)){if(!c.resize())return W();M(!0),s.observe(r),s.observe(B),document.fonts?.ready.then(n)}},l=()=>{D(),c=null,M(!1)},p=typeof IntersectionObserver>"u"?null:new IntersectionObserver(d=>{d.some(_=>_.isIntersecting)&&(p?.disconnect(),E())});return p?p.observe(r):E(),window.addEventListener("pointermove",b,{passive:!0}),r.addEventListener("pointerenter",I),r.addEventListener("pointerleave",I),r.addEventListener("focus",G),r.addEventListener("blur",j),w.addEventListener("webglcontextlost",l),()=>{window.removeEventListener("pointermove",b),r.removeEventListener("pointerenter",I),r.removeEventListener("pointerleave",I),r.removeEventListener("focus",G),r.removeEventListener("blur",j),w.removeEventListener("webglcontextlost",l),p?.disconnect(),s.disconnect(),A?.kill(),D(),c?.dispose(),c=null}},{scope:a}),V.jsxs("button",{ref:k,type:o,"data-active":"false","data-live":R,className:J("relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-[14px] bg-[#045f64] px-6 text-base font-medium text-[#c6f56f] transition-[background-color,color,scale] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none select-none focus-visible:ring-2 focus-visible:ring-[#045f64] focus-visible:ring-offset-2 not-disabled:active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 data-[active=true]:data-[live=false]:bg-[#c6f56f] data-[active=true]:data-[live=false]:text-[#045f64] motion-reduce:transition-none motion-reduce:active:scale-100",u),...x,children:[V.jsx("canvas",{ref:T,"aria-hidden":"true",className:J("pointer-events-none absolute inset-0 size-full forced-colors:hidden",R?"opacity-100":"opacity-0")}),V.jsx("span",{ref:f,className:J("relative whitespace-nowrap",R&&"text-transparent"),children:t})]})},ge=()=>V.jsx("div",{className:"flex w-full justify-center px-4 py-16",children:V.jsx(Oe,{children:ce?"Start a project":"创建项目"})});function Ke(){return V.jsx(ae,{mode:"ui",children:V.jsx(ge,{})})}export{Ke as default};
