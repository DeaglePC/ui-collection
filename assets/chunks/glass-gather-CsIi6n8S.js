import{h as Ee}from"./glass-layer-pez6IkwD.js";import{g as se,s as ae,c as T}from"./engine-BAregJwx.js";const f={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},Se=120,Te=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,be=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,C=.19;function Me(t,r,n,u){const h=a=>a*t*Math.exp(-a/n)+r*Math.exp(-2*a/n);if(t*n/Math.E+r*Math.exp(-96/n)<C)return 0;if(h(u)>=C)return u;let l=Math.min(n,u);if(h(l)<C)return l;let o=u;for(let a=0;a<24;a++){const e=(l+o)/2;h(e)>=C?l=e:o=e}return o}let g,le=!1,y;function W(){if(y!==void 0)return y;y=null;const t=document.createElement("canvas");t.width=t.height=1;const r=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement("canvas"),u=n.getContext("2d");if(!r||!u)return null;const h=r.getExtension("KHR_parallel_shader_compile"),l=(i,c)=>{const d=r.createShader(i);return d?(r.shaderSource(d,c),r.compileShader(d),d):null},o=l(r.VERTEX_SHADER,Te),a=l(r.FRAGMENT_SHADER,be),e=r.createProgram();return!o||!a||!e?null:(r.attachShader(e,o),r.attachShader(e,a),r.linkProgram(e),r.flush(),t.addEventListener("webglcontextlost",()=>{b?.end(),g=y=le?null:void 0}),y={canvas:t,gl:r,picture:n,ctx:u,program:e,shaders:[o,a],finished:()=>!h||!!r.getProgramParameter(e,h.COMPLETION_STATUS_KHR)},y)}function X(){if(g!==void 0)return g;g=null;const t=W();if(!t)return null;const{canvas:r,gl:n,picture:u,ctx:h,program:l}=t;if(!n.getProgramParameter(l,n.LINK_STATUS)){for(const e of t.shaders)n.getShaderParameter(e,n.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",n.getShaderInfoLog(e));return null}n.useProgram(l),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);const o=n.getAttribLocation(l,"aPos");n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0),n.uniform1i(n.getUniformLocation(l,"uPage"),0);const a={};for(const e of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])a[e]=n.getUniformLocation(l,e);return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.setAttribute("data-glass-gather",""),r.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",g={canvas:r,gl:n,at:a,tex:null,tw:0,th:0,picture:u,ctx:h},g}const k={wait:2e3,again:100,calm:1e3,most:4e3},_e=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"];function ue(t,r=0){let n=0,u=0,h=0,l=performance.now();const o=new AbortController,a=()=>{window.clearTimeout(n),u&&cancelIdleCallback(u),o.abort()},e=d=>{if(document.hidden)return addEventListener("visibilitychange",c,{once:!0,signal:o.signal});const v=performance.now(),w=!d||d.timeRemaining()>20||v-h>k.most;t(w&&v-l>k.calm)?i(k.again):a()},i=d=>{n=window.setTimeout(()=>{typeof requestIdleCallback=="function"?u=requestIdleCallback(e,{timeout:2e3}):e()},d)},c=()=>{h=performance.now()+r,i(r)};for(const d of _e)addEventListener(d,()=>{l=performance.now()},{capture:!0,passive:!0,signal:o.signal});return c(),a}function Ae({gl:t,tex:r}){r||(t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,1,1)),t.viewport(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.flush()}function De(){return ue(t=>{if(g!==void 0||matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;const r=W();if(!r)return!1;if(!t||!r.finished())return!0;const n=X();return n&&Ae(n),!1},k.wait)}let L=null,b=null;const ye=1e4;let Ce=0,oe=()=>{};function ke(){oe(),g&&(oe=ue(t=>!g||b||L||Ce?!1:t?(g.gl.deleteTexture(g.tex),g.tex=null,g.canvas.height=1,!1):!0,ye))}const G=t=>t*t*(3-2*t);function fe(t,r,n,u,h){if(!Le())return null;const l=se(),o=X();if(!l||!o)return null;const{canvas:a,gl:e,at:i,picture:c,ctx:d}=o,v=Math.max(120,r.span??f.span),w=v*f.reach,x=Math.max(0,Math.floor(t.x-w)),R=Math.max(0,Math.ceil(r.above??0),Math.floor(t.y-w)),P=Math.min(innerWidth,Math.ceil(t.x+w)),U=Math.min(innerHeight,Math.ceil(t.y+w)),M=P-x,_=U-R;if(M<8||_<8)return null;const E=Math.min(2,devicePixelRatio||1),B=b?.gather??0;b?.end();const H=s=>s.hasAttribute("data-glass-skip")||!!r.skip?.(s);let D=!1;const he=()=>{D=!0},I=()=>{D=!1,d.setTransform(E,0,0,E,0,0),d.fillStyle=ae(document.body),d.fillRect(0,0,M,_),Ee(d,document.body,{origin:{left:x,top:R},region:{left:x,top:R,right:P,bottom:U},skip:H,onStale:he}),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,c),e.generateMipmap(e.TEXTURE_2D)},N=()=>document.getAnimations().some(s=>{if(s.playState!=="running")return!1;const p=s.effect?.target;if(!p)return!1;for(let S=p;S;S=S.parentElement)if(H(S))return!1;const m=p.getBoundingClientRect();return m.width>0&&m.height>0&&m.right>x&&m.left<P&&m.bottom>R&&m.top<U}),q=Math.round(M*E),V=Math.round(_*E);for(const s of[c,a])s.width!==q&&(s.width=q),s.height!==V&&(s.height=V);a.style.left=`${x}px`,a.style.top=`${R}px`,a.style.width=`${M}px`,a.style.height=`${_}px`,e.viewport(0,0,a.width,a.height),e.activeTexture(e.TEXTURE0);const ce=[x,R,M,_,E,scrollX,scrollY,ae(document.body)].join(),de=!!o.tex&&L?.key===ce&&L.keep===r.keep&&L.fresh()&&!N();!o.tex||o.tw!==c.width||o.th!==c.height?(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texStorage2D(e.TEXTURE_2D,Math.floor(Math.log2(Math.max(c.width,c.height)))+1,e.RGBA8,c.width,c.height),o.tw=c.width,o.th=c.height):e.bindTexture(e.TEXTURE_2D,o.tex),de||I();let $=performance.now();const Y=T(v/600,.25,1),pe=.5*w/Math.sqrt(f.tight);e.uniform2f(i.uRes,M,_),e.uniform1f(i.uDpr,E),e.uniform2f(i.uO,t.x-x,t.y-R),e.uniform1f(i.uSpan,v),e.uniform1f(i.uReach,w),e.uniform1f(i.uScale,Y),e.uniform1f(i.uWidth,pe);const j=f.pull,me=f.falloff*v,ge=(r.haze??f.haze)*Y;e.uniform2f(i.uLean,j,f.falloff),e.uniform4f(i.uWave,r.haze??f.haze,f.crest,f.trough,f.wake),e.uniform1f(i.uSplit,f.split);const we=r.keep&&parseFloat(getComputedStyle(r.keep).borderTopLeftRadius)||0,ve=Math.max(0,r.soft??0);let J="";const Q=()=>{const s=r.keep?.getBoundingClientRect(),p=s?`${s.left},${s.top},${s.width},${s.height}`:"";if(!s||p===J)return;J=p,e.uniform4f(i.uKeep,s.left+s.width/2-x,s.top+s.height/2-R,s.width/2,s.height/2),e.uniform1f(i.uKeepR,Math.min(s.width/2,s.height/2,we));const m=r.keep instanceof HTMLElement&&r.keep.offsetWidth?s.width/r.keep.offsetWidth:1;e.uniform1f(i.uKeepSoft,ve*m)};e.uniform4f(i.uKeep,0,0,0,0),e.uniform1f(i.uKeepR,0),e.uniform1f(i.uKeepSoft,0),Q();const xe=performance.now();let z=!1,Z=()=>{};const A=()=>{z||(z=!0,Z(),removeEventListener("scroll",ee,{capture:!0}),removeEventListener("resize",A),a.remove(),b===F&&(b=null),ke())},ee=()=>{u?.()||A()},F={end:A,gather:B};b=F;let O=!0;const Re=()=>{if(z)return!1;const s=performance.now();u?.()||(D?I():s-$>=Se&&($=s,N()&&I())),r.keep?.isConnected&&!u?.()&&Q();const p=n(s-xe,B,w);if(!p)return A(),!1;F.gather=p.gather;const m=p.ring>0?w:Me(Math.abs(p.gather)*j,Math.abs(p.haze)*ge,me,w);if(m<=0)return O||(O=!0,e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)),!0;O=!1,e.uniform1f(i.uGather,p.gather),e.uniform1f(i.uHaze,p.haze),e.uniform1f(i.uFront,p.front),e.uniform1f(i.uRing,p.ring),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);const S=Math.max(0,Math.floor((t.x-x-m-1)*E)),te=Math.min(a.width,Math.ceil((t.x-x+m+1)*E)),re=Math.max(0,Math.floor((t.y-R-m-1)*E)),K=Math.min(a.height,Math.ceil((t.y-R+m+1)*E)),ne=te-S<a.width||K-re<a.height;return ne&&(e.enable(e.SCISSOR_TEST),e.scissor(S,a.height-K,Math.max(0,te-S),Math.max(0,K-re))),e.drawArrays(e.TRIANGLES,0,3),ne&&e.disable(e.SCISSOR_TEST),!0};return addEventListener("scroll",ee,{capture:!0,passive:!0}),addEventListener("resize",A),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),document.body.appendChild(a),Z=l.drive(Re),{end:A,canvas:a}}function Le(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches||!se()?!1:(le=!0,!!X())}function Ie(t,r={}){let n=1;const u=fe(t,r,(h,l,o)=>{if(h<f.in){const v=h/f.in;return n=l+(1-l)*G(v)*v,{gather:n,haze:n,front:0,ring:0}}const a=h-f.in,e=T(a/f.run);if(e>=1)return null;const i=n*Math.max(0,1-a/f.release)**2,c=(f.peek+(1-f.peek)*(1-(1-e)**2.4))*o,d=(1-e)**1.2*G(T(a/f.ramp))*G(T(a/f.ringIn));return{gather:i,haze:i,front:c,ring:d}});return u&&u.end}const ze=()=>{const t=W();return!t||t.finished()},ie=2;function Fe(t,r={}){let n=0,u=0,h=0,l=0,o=!1;const a=fe(t,r,(e,i,c)=>({gather:n,haze:u,front:h*c,ring:l}),()=>o);return a&&{lean:(e,i=e)=>{n=T(e,0,ie),u=T(i)},ripple:(e,i)=>{h=T(e),l=T(i,0,ie)},still:()=>{o=!0},end:a.end,canvas:a.canvas}}export{f as G,ye as R,Fe as a,ue as b,Le as c,Ie as g,ze as l,De as w};
