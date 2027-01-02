import{r as S,j as i}from"./client-C42KW-Vk.js";import{S as G}from"./runner-CjBDZ9xL.js";import"./stage-i18n-CrbE8SK_.js";const V=(...t)=>t.filter(Boolean).join(" "),O={still:0,slow:.05,medium:.11},H=["--sk-hue-deep","--sk-hue-800","--sk-accent","--sk-hue-200"],K="attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }",W=`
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
  vec2 q = (uv * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime;
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    q += 0.32 * vec2(sin(q.y * 1.6 + t * 1.2 + f), cos(q.x * 1.4 - t * 1.0 + f * 1.7));
  }
  float fold = smoothstep(0.1, 0.95, 0.5 + 0.5 * sin(q.x * 1.15 + q.y * 0.85 + t * 1.6));
  float light = smoothstep(-0.25, 1.15, uv.y * 0.65 + uv.x * 0.35);
  vec3 col = mix(uC0, uC1, fold * 0.9);
  col = mix(col, uC2, pow(fold, 3.0) * light * 0.85);
  col = mix(col, uC3, pow(fold, 9.0) * light * 0.45);
  col *= mix(0.5, 1.0, light);
  gl_FragColor = vec4(col + dither(), 1.0);
}
`;function D(t){const c=document.createElement("canvas");c.width=c.height=1;const o=c.getContext("2d",{willReadFrequently:!0}),n=getComputedStyle(t);return H.map(x=>{if(!o)return[0,0,0];o.clearRect(0,0,1,1),o.fillStyle=n.getPropertyValue(x).trim()||"black",o.fillRect(0,0,1,1);const[p=0,g=0,r=0]=o.getImageData(0,0,1,1).data;return[p/255,g/255,r/255]})}function I(t,c,o){const n=t.createShader(c);return n?(t.shaderSource(n,o),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:null):null}function X(){return i.jsxs("svg",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 size-full opacity-[0.16] mix-blend-overlay",children:[i.jsxs("filter",{id:"sk-silk-grain",children:[i.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.85",numOctaves:"3",stitchTiles:"stitch"}),i.jsx("feColorMatrix",{type:"saturate",values:"0"})]}),i.jsx("rect",{width:"100%",height:"100%",filter:"url(#sk-silk-grain)"})]})}function Y({speed:t="slow",grain:c=!1,className:o,children:n,...x}){const p=S.useRef(null),g=S.useRef(null);return S.useEffect(()=>{const r=g.current,l=p.current,e=r?.getContext("webgl",{antialias:!1,premultipliedAlpha:!1});if(!r||!l||!e)return;const T=I(e,e.VERTEX_SHADER,K),k=I(e,e.FRAGMENT_SHADER,W),a=e.createProgram();if(!T||!k||!a||(e.attachShader(a,T),e.attachShader(a,k),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)))return;e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const F=e.getAttribLocation(a,"p");e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,0,0);const b=s=>e.getUniformLocation(a,s),R={res:b("uRes"),time:b("uTime"),colours:["uC0","uC1","uC2","uC3"].map(b)},j=matchMedia("(prefers-reduced-motion: reduce)").matches,M=j?0:O[t]??O.slow;let m=D(l),A=m,_=7.3,y=performance.now(),w=!0,d=0;const P=()=>{const s=Math.min(devicePixelRatio,1.5);r.width=Math.max(1,Math.round(l.clientWidth*s)),r.height=Math.max(1,Math.round(l.clientHeight*s)),e.viewport(0,0,r.width,r.height)},q=s=>{const L=Math.min(.05,(s-y)/1e3);y=s,_+=L*M*10;const B=j?1:1-Math.pow(.001,L);m=m.map((h,v)=>h.map((f,E)=>f+((A[v]?.[E]??f)-f)*B)),e.uniform2f(R.res,r.width,r.height),e.uniform1f(R.time,_),R.colours.forEach((h,v)=>e.uniform3fv(h,m[v]??[0,0,0])),e.drawArrays(e.TRIANGLES,0,3);const U=m.some((h,v)=>h.some((f,E)=>Math.abs(f-(A[v]?.[E]??f))>.002));w&&!document.hidden&&(M>0||U)?d=requestAnimationFrame(q):d=0},u=()=>{d||(y=performance.now(),d=requestAnimationFrame(q))},N=new ResizeObserver(()=>{P(),u()});N.observe(l);const z=new IntersectionObserver(([s])=>{w=s?.isIntersecting??!0,w&&u()});z.observe(l);const C=new MutationObserver(()=>{A=D(l),u()});return C.observe(document.head,{childList:!0,subtree:!0,characterData:!0}),C.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme"]}),document.addEventListener("visibilitychange",u),P(),u(),()=>{cancelAnimationFrame(d),N.disconnect(),z.disconnect(),C.disconnect(),document.removeEventListener("visibilitychange",u)}},[t]),i.jsxs("div",{...x,ref:p,className:V("relative isolate size-full overflow-hidden bg-sk-hue-deep",o),children:[i.jsx("canvas",{ref:g,"aria-hidden":"true",className:"absolute inset-0 size-full"}),c&&i.jsx(X,{}),i.jsx("div",{className:"relative z-10 grid size-full place-items-center p-8 text-center font-sk-display text-3xl font-semibold text-balance text-white",children:n})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,Background:Y},Symbol.toStringTag,{value:"Module"}));function ee(){return i.jsx(G,{name:"background-silk",parts:J})}export{ee as default};
