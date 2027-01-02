import{r as S,j as a}from"./client-C42KW-Vk.js";import{S as G}from"./runner-CjBDZ9xL.js";import"./stage-i18n-CrbE8SK_.js";const V=(...t)=>t.filter(Boolean).join(" "),D={still:0,slow:.03,medium:.07},H=["--sk-hue-deep","--sk-hue-900","--sk-accent","--sk-hue-300"],K="attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }",W=`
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

// The classic ordered threshold, built up from a two by two pattern without bit operations.
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
void main() {
  // Each cell is 3 CSS pixels and takes one tone, measured at its centre, so the grid stays crisp.
  vec2 cell = floor(gl_FragCoord.xy / 3.0);
  vec2 uv = (cell + 0.5) * 3.0 / uRes;
  vec2 p = (uv * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime * 0.3;
  // Light falls from the top, with a slow, soft warp so the tones drift like weather.
  float w = fbm(p * 0.8 + vec2(t * 0.35, -t * 0.25));
  float light = uv.y * 0.85 + (w - 0.5) * 0.9 + 0.12 * sin(p.x * 1.3 + t * 1.4) + 0.05;
  float v = clamp(light, 0.0, 0.999) * 3.0;
  float level = floor(v + bayer8(cell));
  vec3 col = uC0;
  if (level >= 1.0) col = uC1;
  if (level >= 2.0) col = uC2;
  if (level >= 3.0) col = uC3;
  gl_FragColor = vec4(col, 1.0);
}
`;function I(t){const s=document.createElement("canvas");s.width=s.height=1;const o=s.getContext("2d",{willReadFrequently:!0}),i=getComputedStyle(t);return H.map(b=>{if(!o)return[0,0,0];o.clearRect(0,0,1,1),o.fillStyle=i.getPropertyValue(b).trim()||"black",o.fillRect(0,0,1,1);const[p=0,g=0,r=0]=o.getImageData(0,0,1,1).data;return[p/255,g/255,r/255]})}function B(t,s,o){const i=t.createShader(s);return i?(t.shaderSource(i,o),t.compileShader(i),t.getShaderParameter(i,t.COMPILE_STATUS)?i:null):null}function X(){return a.jsxs("svg",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 size-full opacity-[0.16] mix-blend-overlay",children:[a.jsxs("filter",{id:"sk-dither-grain",children:[a.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.85",numOctaves:"3",stitchTiles:"stitch"}),a.jsx("feColorMatrix",{type:"saturate",values:"0"})]}),a.jsx("rect",{width:"100%",height:"100%",filter:"url(#sk-dither-grain)"})]})}function Y({speed:t="slow",grain:s=!1,className:o,children:i,...b}){const p=S.useRef(null),g=S.useRef(null);return S.useEffect(()=>{const r=g.current,c=p.current,e=r?.getContext("webgl",{antialias:!1,premultipliedAlpha:!1});if(!r||!c||!e)return;const T=B(e,e.VERTEX_SHADER,K),k=B(e,e.FRAGMENT_SHADER,W),n=e.createProgram();if(!T||!k||!n||(e.attachShader(n,T),e.attachShader(n,k),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)))return;e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const F=e.getAttribLocation(n,"p");e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,0,0);const x=l=>e.getUniformLocation(n,l),y={res:x("uRes"),time:x("uTime"),colours:["uC0","uC1","uC2","uC3"].map(x)},j=matchMedia("(prefers-reduced-motion: reduce)").matches,M=j?0:D[t]??D.slow;let d=I(c),w=d,_=4,R=performance.now(),A=!0,m=0;const P=()=>{r.width=Math.max(1,Math.round(c.clientWidth*1)),r.height=Math.max(1,Math.round(c.clientHeight*1)),e.viewport(0,0,r.width,r.height)},L=l=>{const O=Math.min(.05,(l-R)/1e3);R=l,_+=O*M*10;const U=j?1:1-Math.pow(.001,O);d=d.map((h,v)=>h.map((f,E)=>f+((w[v]?.[E]??f)-f)*U)),e.uniform2f(y.res,r.width,r.height),e.uniform1f(y.time,_),y.colours.forEach((h,v)=>e.uniform3fv(h,d[v]??[0,0,0])),e.drawArrays(e.TRIANGLES,0,3);const q=d.some((h,v)=>h.some((f,E)=>Math.abs(f-(w[v]?.[E]??f))>.002));A&&!document.hidden&&(M>0||q)?m=requestAnimationFrame(L):m=0},u=()=>{m||(R=performance.now(),m=requestAnimationFrame(L))},N=new ResizeObserver(()=>{P(),u()});N.observe(c);const z=new IntersectionObserver(([l])=>{A=l?.isIntersecting??!0,A&&u()});z.observe(c);const C=new MutationObserver(()=>{w=I(c),u()});return C.observe(document.head,{childList:!0,subtree:!0,characterData:!0}),C.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme"]}),document.addEventListener("visibilitychange",u),P(),u(),()=>{cancelAnimationFrame(m),N.disconnect(),z.disconnect(),C.disconnect(),document.removeEventListener("visibilitychange",u)}},[t]),a.jsxs("div",{...b,ref:p,className:V("relative isolate size-full overflow-hidden bg-sk-hue-deep",o),children:[a.jsx("canvas",{ref:g,"aria-hidden":"true",className:"absolute inset-0 size-full [image-rendering:pixelated]"}),s&&a.jsx(X,{}),a.jsx("div",{className:"relative z-10 grid size-full place-items-center p-8 text-center font-sk-display text-3xl font-semibold text-balance text-white",children:i})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,Background:Y},Symbol.toStringTag,{value:"Module"}));function ee(){return a.jsx(G,{name:"background-dither",parts:J})}export{ee as default};
