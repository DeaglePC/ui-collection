import{r as S,j as o}from"./client-C42KW-Vk.js";import{S as G}from"./runner-CjBDZ9xL.js";import"./stage-i18n-CrbE8SK_.js";const V=(...t)=>t.filter(Boolean).join(" "),O={still:0,slow:.04,medium:.09},H=["--sk-hue-deep","--sk-hue-700","--sk-hue-300","--sk-hue-50"],K="attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }",W=`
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

float height(vec2 p, float t) {
  vec2 q = p;
  for (int i = 0; i < 3; i++) {
    float f = float(i);
    q += 0.28 * vec2(sin(q.y * 1.4 + t + f * 1.3), cos(q.x * 1.2 - t * 0.8 + f));
  }
  return 0.5 + 0.5 * sin(q.x * 1.3 + q.y * 1.1 + t * 0.7);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0) * 3.2;
  float t = uTime;
  float e = 0.004;
  float h = height(p, t);
  vec2 slope = vec2(height(p + vec2(e, 0.0), t) - h, height(p + vec2(0.0, e), t) - h) / e;
  vec3 n = normalize(vec3(-slope * 0.8, 1.0));
  // The metal reflects a sky with a few soft bands of light, so every fold shows hard, bright edges.
  float s = n.y * 0.5 + 0.5 + n.x * 0.22;
  float env = smoothstep(0.2, 0.8, 0.5 + 0.5 * cos(s * 9.0 + 1.2));
  vec3 col = mix(uC0, uC1, env);
  col = mix(col, uC2, pow(env, 3.0) * 0.7);
  col = mix(col, uC3, pow(env, 14.0) * 0.55);
  float spec = pow(max(0.0, dot(n, normalize(vec3(0.3, 0.5, 1.0)))), 80.0);
  col += uC3 * spec * 0.35;
  col *= mix(0.55, 1.0, smoothstep(-0.1, 0.9, uv.y));
  gl_FragColor = vec4(col + dither(), 1.0);
}
`;function D(t){const c=document.createElement("canvas");c.width=c.height=1;const n=c.getContext("2d",{willReadFrequently:!0}),s=getComputedStyle(t);return H.map(x=>{if(!n)return[0,0,0];n.clearRect(0,0,1,1),n.fillStyle=s.getPropertyValue(x).trim()||"black",n.fillRect(0,0,1,1);const[p=0,g=0,r=0]=n.getImageData(0,0,1,1).data;return[p/255,g/255,r/255]})}function I(t,c,n){const s=t.createShader(c);return s?(t.shaderSource(s,n),t.compileShader(s),t.getShaderParameter(s,t.COMPILE_STATUS)?s:null):null}function X(){return o.jsxs("svg",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 size-full opacity-[0.16] mix-blend-overlay",children:[o.jsxs("filter",{id:"sk-chrome-grain",children:[o.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.85",numOctaves:"3",stitchTiles:"stitch"}),o.jsx("feColorMatrix",{type:"saturate",values:"0"})]}),o.jsx("rect",{width:"100%",height:"100%",filter:"url(#sk-chrome-grain)"})]})}function Y({speed:t="slow",grain:c=!1,className:n,children:s,...x}){const p=S.useRef(null),g=S.useRef(null);return S.useEffect(()=>{const r=g.current,l=p.current,e=r?.getContext("webgl",{antialias:!1,premultipliedAlpha:!1});if(!r||!l||!e)return;const T=I(e,e.VERTEX_SHADER,K),F=I(e,e.FRAGMENT_SHADER,W),i=e.createProgram();if(!T||!F||!i||(e.attachShader(i,T),e.attachShader(i,F),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)))return;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const j=e.getAttribLocation(i,"p");e.enableVertexAttribArray(j),e.vertexAttribPointer(j,2,e.FLOAT,!1,0,0);const b=a=>e.getUniformLocation(i,a),R={res:b("uRes"),time:b("uTime"),colours:["uC0","uC1","uC2","uC3"].map(b)},k=matchMedia("(prefers-reduced-motion: reduce)").matches,M=k?0:O[t]??O.slow;let m=D(l),w=m,_=5,y=performance.now(),A=!0,h=0;const P=()=>{const a=Math.min(devicePixelRatio,1.5);r.width=Math.max(1,Math.round(l.clientWidth*a)),r.height=Math.max(1,Math.round(l.clientHeight*a)),e.viewport(0,0,r.width,r.height)},z=a=>{const L=Math.min(.05,(a-y)/1e3);y=a,_+=L*M*10;const B=k?1:1-Math.pow(.001,L);m=m.map((d,v)=>d.map((f,E)=>f+((w[v]?.[E]??f)-f)*B)),e.uniform2f(R.res,r.width,r.height),e.uniform1f(R.time,_),R.colours.forEach((d,v)=>e.uniform3fv(d,m[v]??[0,0,0])),e.drawArrays(e.TRIANGLES,0,3);const U=m.some((d,v)=>d.some((f,E)=>Math.abs(f-(w[v]?.[E]??f))>.002));A&&!document.hidden&&(M>0||U)?h=requestAnimationFrame(z):h=0},u=()=>{h||(y=performance.now(),h=requestAnimationFrame(z))},q=new ResizeObserver(()=>{P(),u()});q.observe(l);const N=new IntersectionObserver(([a])=>{A=a?.isIntersecting??!0,A&&u()});N.observe(l);const C=new MutationObserver(()=>{w=D(l),u()});return C.observe(document.head,{childList:!0,subtree:!0,characterData:!0}),C.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme"]}),document.addEventListener("visibilitychange",u),P(),u(),()=>{cancelAnimationFrame(h),q.disconnect(),N.disconnect(),C.disconnect(),document.removeEventListener("visibilitychange",u)}},[t]),o.jsxs("div",{...x,ref:p,className:V("relative isolate size-full overflow-hidden bg-sk-hue-deep",n),children:[o.jsx("canvas",{ref:g,"aria-hidden":"true",className:"absolute inset-0 size-full"}),c&&o.jsx(X,{}),o.jsx("div",{className:"relative z-10 grid size-full place-items-center p-8 text-center font-sk-display text-3xl font-semibold text-balance text-white",children:s})]})}const J=Object.freeze(Object.defineProperty({__proto__:null,Background:Y},Symbol.toStringTag,{value:"Module"}));function ee(){return o.jsx(G,{name:"background-chrome",parts:J})}export{ee as default};
