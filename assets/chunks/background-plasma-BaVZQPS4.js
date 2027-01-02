import{r as S,j as a}from"./client-C42KW-Vk.js";import{S as G}from"./runner-CjBDZ9xL.js";import"./stage-i18n-CrbE8SK_.js";const V=(...t)=>t.filter(Boolean).join(" "),q={still:0,slow:.035,medium:.08},H=["--sk-hue-deep","--sk-hue-900","--sk-accent","--sk-hue-300"],K="attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }",W=`
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC0, uC1, uC2, uC3;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 s = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), s.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), s.x), s.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
// A fine ordered dither so the long gradients never band.
float dither() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0) * 1.4;
  float t = uTime * 0.6;
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.4)), fbm(p + vec2(5.2, 1.3) - t * 0.3));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + t * 0.5), fbm(p + 3.0 * q + vec2(8.3, 2.8) - t * 0.35));
  float f = fbm(p + 3.0 * r);
  vec3 col = mix(uC0, uC1, smoothstep(0.15, 0.65, f));
  col = mix(col, uC2, smoothstep(0.35, 0.95, f * length(q) * 1.6));
  col = mix(col, uC3, pow(smoothstep(0.55, 1.0, f * length(r)), 3.0) * 0.55);
  col *= mix(0.55, 1.0, smoothstep(-0.2, 0.9, uv.y));
  gl_FragColor = vec4(col + dither(), 1.0);
}
`;function D(t){const c=document.createElement("canvas");c.width=c.height=1;const n=c.getContext("2d",{willReadFrequently:!0}),o=getComputedStyle(t);return H.map(b=>{if(!n)return[0,0,0];n.clearRect(0,0,1,1),n.fillStyle=o.getPropertyValue(b).trim()||"black",n.fillRect(0,0,1,1);const[p=0,g=0,r=0]=n.getImageData(0,0,1,1).data;return[p/255,g/255,r/255]})}function I(t,c,n){const o=t.createShader(c);return o?(t.shaderSource(o,n),t.compileShader(o),t.getShaderParameter(o,t.COMPILE_STATUS)?o:null):null}function X(){return a.jsxs("svg",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 size-full opacity-[0.16] mix-blend-overlay",children:[a.jsxs("filter",{id:"sk-plasma-grain",children:[a.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.85",numOctaves:"3",stitchTiles:"stitch"}),a.jsx("feColorMatrix",{type:"saturate",values:"0"})]}),a.jsx("rect",{width:"100%",height:"100%",filter:"url(#sk-plasma-grain)"})]})}function Y({speed:t="slow",grain:c=!1,className:n,children:o,...b}){const p=S.useRef(null),g=S.useRef(null);return S.useEffect(()=>{const r=g.current,l=p.current,e=r?.getContext("webgl",{antialias:!1,premultipliedAlpha:!1});if(!r||!l||!e)return;const T=I(e,e.VERTEX_SHADER,K),F=I(e,e.FRAGMENT_SHADER,W),i=e.createProgram();if(!T||!F||!i||(e.attachShader(i,T),e.attachShader(i,F),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)))return;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const j=e.getAttribLocation(i,"p");e.enableVertexAttribArray(j),e.vertexAttribPointer(j,2,e.FLOAT,!1,0,0);const x=s=>e.getUniformLocation(i,s),R={res:x("uRes"),time:x("uTime"),colours:["uC0","uC1","uC2","uC3"].map(x)},M=matchMedia("(prefers-reduced-motion: reduce)").matches,k=M?0:q[t]??q.slow;let f=D(l),A=f,_=3.1,w=performance.now(),y=!0,d=0;const P=()=>{const s=Math.min(devicePixelRatio,1.5);r.width=Math.max(1,Math.round(l.clientWidth*s)),r.height=Math.max(1,Math.round(l.clientHeight*s)),e.viewport(0,0,r.width,r.height)},N=s=>{const O=Math.min(.05,(s-w)/1e3);w=s,_+=O*k*10;const B=M?1:1-Math.pow(.001,O);f=f.map((h,v)=>h.map((m,E)=>m+((A[v]?.[E]??m)-m)*B)),e.uniform2f(R.res,r.width,r.height),e.uniform1f(R.time,_),R.colours.forEach((h,v)=>e.uniform3fv(h,f[v]??[0,0,0])),e.drawArrays(e.TRIANGLES,0,3);const U=f.some((h,v)=>h.some((m,E)=>Math.abs(m-(A[v]?.[E]??m))>.002));y&&!document.hidden&&(k>0||U)?d=requestAnimationFrame(N):d=0},u=()=>{d||(w=performance.now(),d=requestAnimationFrame(N))},z=new ResizeObserver(()=>{P(),u()});z.observe(l);const L=new IntersectionObserver(([s])=>{y=s?.isIntersecting??!0,y&&u()});L.observe(l);const C=new MutationObserver(()=>{A=D(l),u()});return C.observe(document.head,{childList:!0,subtree:!0,characterData:!0}),C.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme"]}),document.addEventListener("visibilitychange",u),P(),u(),()=>{cancelAnimationFrame(d),z.disconnect(),L.disconnect(),C.disconnect(),document.removeEventListener("visibilitychange",u)}},[t]),a.jsxs("div",{...b,ref:p,className:V("relative isolate size-full overflow-hidden bg-sk-hue-deep",n),children:[a.jsx("canvas",{ref:g,"aria-hidden":"true",className:"absolute inset-0 size-full"}),c&&a.jsx(X,{}),a.jsx("div",{className:"relative z-10 grid size-full place-items-center p-8 text-center font-sk-display text-3xl font-semibold text-balance text-white",children:o})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,Background:Y},Symbol.toStringTag,{value:"Module"}));function ee(){return a.jsx(G,{name:"background-plasma",parts:J})}export{ee as default};
