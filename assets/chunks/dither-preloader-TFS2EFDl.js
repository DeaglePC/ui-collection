import{r as l,j as c}from"./client-C42KW-Vk.js";import{s as be}from"./stage-i18n-CrbE8SK_.js";const ke=`
.dthp{position:absolute;inset:0;z-index:20;overflow:hidden;background:var(--dthp-bg);color:var(--dthp-ink);
  font:500 11px/1 ui-monospace,"SF Mono","Cascadia Mono",Consolas,monospace;letter-spacing:.14em;text-transform:uppercase}
.dthp[data-fixed]{position:fixed;z-index:200}
.dthp[data-live]{background:transparent}
.dthp[data-fade]{opacity:0;transition:opacity .22s ease-out}
.dthp-gl,.dthp-gl canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.dthp-cap{position:absolute;left:clamp(14px,3.2%,40px);top:clamp(14px,4%,40px);display:flex;gap:12px;align-items:center;
  white-space:nowrap;transition:opacity .25s ease-out}
.dthp-cap i{width:7px;height:7px;background:currentColor;animation:dthp-blink 1s steps(2,jump-none) infinite}
.dthp[data-dir=down] .dthp-cap{top:auto;bottom:clamp(14px,4%,40px)}
.dthp[data-late] .dthp-cap{opacity:0;transition-duration:.18s}
.dthp-fb{position:absolute;right:4%;bottom:2%;display:none;font:800 min(38vh,30vw)/.8 system-ui,sans-serif;
  letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.dthp[data-nogl] .dthp-fb{display:block}
.dthp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@keyframes dthp-blink{to{opacity:0}}
@media (prefers-reduced-motion:reduce){.dthp-cap i{animation:none}}
`,De="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",Ce=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uCell, uP, uT, uE, uDir, uMotion, uNumOff;
uniform vec3 uInk, uPaper;
uniform sampler2D uNum;

// ordered dither threshold, 8x8 Bayer built bit by bit: the lowest bit carries the largest weight
float bayer(vec2 p){
  float v = 0., w = 16.;
  for (int i = 0; i < 3; i++){
    vec2 b = mod(floor(p), 2.);
    v += w * (2. * abs(b.x - b.y) + b.y);
    p = floor(p * .5);
    w *= .25;
  }
  return (v + .5) / 64.;
}
float hash(vec2 p){
  p = fract(p * vec2(.1031, .1137));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p){
  return vnoise(p) * .55 + vnoise(p * 2.07 + 17.3) * .3 + vnoise(p * 4.13 - 9.1) * .15;
}

void main(){
  vec2 cell = floor(gl_FragCoord.xy / uCell);
  vec2 uv = (cell + .5) * uCell / uRes;
  float asp = uRes.x / uRes.y;
  vec2 np = uv * vec2(asp, 1.);

  // 0 at the origin of the band, 1 at the far side
  float g;
  if (uDir < .5) g = uv.y;
  else if (uDir < 1.5) g = 1. - uv.y;
  else g = length((uv - .5) * vec2(asp, 1.)) / (.5 * length(vec2(asp, 1.)));

  float n = fbm(np * 2.6 + vec2(uT * .05, -uT * .11) * uMotion);

  // the band: a soft gradient with a dense head riding on progress and a long tail fading to paper
  float P = mix(-.06, 1.06, uP);
  float d = g - P + (n - .5) * .07 + .012 * sin(np.x * 8. + np.y * 3. + uT * 1.7) * uMotion;
  float band = d < 0. ? .8 * exp(-d * d / .09) : .8 * (1. - smoothstep(0., .12, d));

  // the counter is a print knockout: ink over the light band, paper over its dense head.
  // a hard switch keeps it legible where a tonal XOR would cancel out at mid grey
  float m = texture2D(uNum, uv + vec2(0., uNumOff)).r;
  float knock = step(.42, band);
  float dt = mix(m, (1. - m) * .5, knock);
  float tone = mix(band, dt, clamp(m / .6, 0., 1.));

  // exit: a noisy front inks the paper ahead of itself, then dissolves it through the threshold
  float alpha = 1.;
  bool flip = false;
  if (uE > 0.) {
    float f = g + (n - .5) * .4 + (vnoise(np * 16. + uT * 2.) - .5) * .07;
    float s = mix(-.44, 1.4, uE) - f;
    tone = mix(tone, 1., smoothstep(-.24, -.02, s));
    float dz = clamp(s / .16, 0., 1.);
    alpha = step(dz, bayer(cell.yx + vec2(3., 5.)));
    flip = hash(cell + floor(uT * 30.) * 7.13) < .45 * dz * (1. - dz) * 4. * step(0., s);
  }

  bool on = tone > bayer(cell);
  if (flip) on = !on;
  vec3 col = on ? uInk : uPaper;
  gl_FragColor = vec4(col * alpha, alpha);
}
`,ge=u=>Math.min(1,Math.max(0,u)),Ie=u=>.5-.5*Math.cos(Math.PI*u),Ne=220,Le=1250,Ue=[.3,.52,.72];function ve(u,i){if(!i)return[0,0,0];i.clearRect(0,0,1,1),i.fillStyle="#000",i.fillStyle=u,i.fillRect(0,0,1,1);const v=i.getImageData(0,0,1,1).data;return[v[0]/255,v[1]/255,v[2]/255]}function Fe({progress:u,tasks:i,onReveal:v,onDone:F,minDuration:P=1600,timeout:G=1e4,label:S=be?"Loading":"正在加载",ink:M="#121214",paper:_="#ececed",cell:m=7,direction:b="up",background:j,fixed:Ee=!1,children:Te,className:Re,style:ye}){const Z=l.useRef(null),ee=l.useRef(null),[te,we]=l.useState(!1),k=l.useRef({progress:u,onReveal:v,onDone:F,minDuration:P,timeout:G,ink:M,paper:_,cell:m,direction:b}),W=l.useRef({done:0,total:0,active:!1});return l.useEffect(()=>{k.current={progress:u,onReveal:v,onDone:F,minDuration:P,timeout:G,ink:M,paper:_,cell:m,direction:b}}),l.useEffect(()=>{if(!i){W.current={done:0,total:0,active:!1};return}const r={done:0,total:i.length,active:!0};W.current=r;let D=!0;for(const q of i)Promise.resolve(q).catch(()=>{}).then(()=>{D&&r.done++});return()=>{D=!1}},[i]),l.useEffect(()=>{const r=Z.current,D=ee.current;if(!r||!D)return;const q=r.querySelector(".dthp-fb"),C=matchMedia("(prefers-reduced-motion: reduce)").matches,I=performance.now();let Y=0,ae=!1,oe=!1;const Se=()=>{const t=k.current;if(t.timeout>0&&performance.now()-I>t.timeout)return 1;if(typeof t.progress=="number")return ge(t.progress);const o=W.current;return o.active&&o.total?o.done/o.total:1},x=document.createElement("canvas");D.appendChild(x);const e=x.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"}),O=document.createElement("canvas"),a=O.getContext("2d"),K=document.createElement("canvas");K.width=K.height=1;const ne=K.getContext("2d",{willReadFrequently:!0});let d=null,N=null,V=null;const f={};if(e){const t=(o,n)=>{const s=e.createShader(o);return e.shaderSource(s,n),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)||console.error(e.getShaderInfoLog(s)),s};d=e.createProgram(),e.attachShader(d,t(e.VERTEX_SHADER,De)),e.attachShader(d,t(e.FRAGMENT_SHADER,Ce)),e.linkProgram(d),e.getProgramParameter(d,e.LINK_STATUS)||(d=null)}const $=!!(e&&d);if(e&&d){e.useProgram(d),V=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,V),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const t=e.getAttribLocation(d,"a");e.enableVertexAttribArray(t),e.vertexAttribPointer(t,2,e.FLOAT,!1,0,0);for(const o of["uRes","uCell","uP","uT","uE","uDir","uMotion","uNumOff","uInk","uPaper","uNum"])f[o]=e.getUniformLocation(d,o);N=e.createTexture(),e.bindTexture(e.TEXTURE_2D,N),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.uniform1i(f.uNum,0),r.dataset.live=""}else r.dataset.nogl="";let R=0,y=0,B=1,J=-1;const re=()=>{B=Math.min(2,window.devicePixelRatio||1),R=Math.max(1,r.clientWidth),y=Math.max(1,r.clientHeight),x.width=Math.round(R*B),x.height=Math.round(y*B),J=-1};re();const ie=new ResizeObserver(re);ie.observe(r);let se=!0;const le=new IntersectionObserver(([t])=>se=t.isIntersecting);le.observe(r);const Me=t=>{if(!a||!e||!N)return;O.width=R,O.height=y;const o=Math.min(y*.56,R*.34),n=`800 ${o*1.36}px ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif`;a.font=n;let s=0;for(let T=0;T<10;T++)s=Math.max(s,a.measureText(String(T)).width);s*=.94;const p=Math.max(12,Math.min(R,y)*.05),A=R-p,E=y-p,h=a.createLinearGradient(0,E-o,0,E);h.addColorStop(0,"rgb(200,200,200)"),h.addColorStop(1,"rgb(255,255,255)"),a.fillStyle="#000",a.fillRect(0,0,R,y),a.filter=`blur(${Math.max(1,k.current.cell*.45)}px)`,a.fillStyle=h,a.textBaseline="alphabetic",a.textAlign="center";const U=o*.4;a.font=`800 ${U*1.36}px ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif`;const Pe=a.measureText("%").width;a.textAlign="right",a.fillText("%",A,E-o+U),a.font=n,a.textAlign="center";const Q=String(t),_e=A-Pe-s*.06;for(let T=0;T<Q.length;T++)a.fillText(Q[Q.length-1-T],_e-s*(T+.5),E);a.filter="none",e.bindTexture(e.TEXTURE_2D,N),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,O)};let ce="",ue="",X=[0,0,0],H=[1,1,1],g=0,de=I,L="load",z=I,fe=-1;const w={x:-.24,v:0},pe=90,Ae=2*.62*Math.sqrt(pe),he=()=>{oe||(oe=!0,cancelAnimationFrame(Y),ie.disconnect(),le.disconnect(),e&&(e.deleteTexture(N),e.deleteBuffer(V),e.deleteProgram(d),e.getExtension("WEBGL_lose_context")?.loseContext()),x.remove())},me=()=>{ae||(ae=!0,he(),k.current.onDone?.(),we(!0))},xe=t=>{Y=requestAnimationFrame(xe);const o=Math.min(.05,(t-de)/1e3);de=t;const n=k.current,s=Math.min(Se(),(t-I)/Math.max(1,n.minDuration));g=Math.max(g,g+(s-g)*(1-Math.exp(-o/.18))),s>=1&&g>.996&&(g=1);const p=Math.round(g*100);p!==fe&&(fe=p,r.setAttribute("aria-valuenow",String(p)),q.textContent=String(p),p>=84&&(r.dataset.late=""));let A=0;if(L==="load"&&g>=1&&(L="hold",z=t),L==="hold"&&t-z>=Ne&&(L="out",z=t,r.dataset.out="",n.onReveal?.(),(C||!$)&&(r.dataset.fade="",setTimeout(me,240))),L==="out"){if(C||!$)return;const h=ge((t-z)/Le);if(A=Ie(h),h>=1)return me()}for(let h=0,U=o/4;h<4;h++)w.v+=(pe*(0-w.x)-Ae*w.v)*U,w.x+=w.v*U;if(C&&(w.x=0),!e||!$||!se)return;p!==J&&(J=p,Me(p)),n.ink!==ce&&(ce=n.ink,X=ve(n.ink,ne)),n.paper!==ue&&(ue=n.paper,H=ve(n.paper,ne));let E=Math.max(1,Math.round(Math.max(2,n.cell)*B));for(const h of Ue)A>h&&(E=Math.max(1,Math.round(E/2)));e.viewport(0,0,x.width,x.height),e.uniform2f(f.uRes,x.width,x.height),e.uniform1f(f.uCell,E),e.uniform1f(f.uP,g),e.uniform1f(f.uT,C?0:(t-I)/1e3),e.uniform1f(f.uE,A),e.uniform1f(f.uDir,n.direction==="down"?1:n.direction==="radial"?2:0),e.uniform1f(f.uMotion,C?0:1),e.uniform1f(f.uNumOff,w.x),e.uniform3f(f.uInk,X[0],X[1],X[2]),e.uniform3f(f.uPaper,H[0],H[1],H[2]),e.drawArrays(e.TRIANGLES,0,3)};return Y=requestAnimationFrame(xe),he},[]),c.jsxs("div",{className:Re,style:{position:"relative",...ye},"aria-busy":!te,children:[Te,!te&&c.jsxs("div",{ref:Z,className:"dthp","data-fixed":Ee?"":void 0,"data-dir":b,role:"progressbar","aria-label":S,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":0,style:{"--dthp-ink":M,"--dthp-bg":j??_},children:[c.jsx("style",{children:ke}),c.jsx("div",{ref:ee,className:"dthp-gl","aria-hidden":"true"}),c.jsxs("span",{className:"dthp-cap","aria-hidden":"true",children:[c.jsx("i",{}),S]}),c.jsx("span",{className:"dthp-fb","aria-hidden":"true",children:"0"}),c.jsx("span",{className:"dthp-sr",children:S})]})]})}const Ge={label:be?"Loading":"正在加载",ink:"#121214",paper:"#ececed",cell:7,direction:"up",minDuration:1600};function je({on:u}){return c.jsx("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,background:"radial-gradient(circle, rgba(17,17,19,.16) 1px, transparent 1.4px) 0 0/14px 14px, radial-gradient(120% 90% at 50% 40%, #e4e4e5 0%, #d9d9d9 55%, #c9c9cb 100%)"},children:c.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",height:"64%",aspectRatio:"1",borderRadius:"50%",translate:"-50% -54%",scale:u?"1":"0.86",transition:"scale 1.3s cubic-bezier(.3,1.5,.5,1)",background:"radial-gradient(circle at 34% 28%, #fff 0%, #f1f1f2 9%, #b9b9bd 34%, #6d6d72 62%, #2a2a2d 86%, #161618 100%)",boxShadow:"0 40px 60px -30px rgba(17,17,19,.55), inset -10px -14px 30px rgba(0,0,0,.25)"}})})}function Oe(u){const[i,v]=l.useState(0),[F,P]=l.useState(0),[G,S]=l.useState(!1),M=l.useRef([]);l.useEffect(()=>{let m=0;const b=[];M.current=b;const j=()=>{m=Math.min(1,m+Math.random()*.14+(Math.random()<.2?.18:.02)),P(m),m<1&&b.push(window.setTimeout(j,140+Math.random()*280))};return b.push(window.setTimeout(j,600)),()=>b.forEach(clearTimeout)},[i]);const _=()=>{M.current.push(window.setTimeout(()=>{P(0),S(!1),v(m=>m+1)},1600))};return l.createElement(Fe,{...Ge,...u,key:i,progress:F,onReveal:()=>S(!0),onDone:_,style:{position:"absolute",inset:0,overflow:"hidden",background:"#d9d9d9"}},c.jsx(je,{on:G}))}function He(){return c.jsx("div",{className:"spimi-stage",children:c.jsx(Oe,{})})}export{He as default};
