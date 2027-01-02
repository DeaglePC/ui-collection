import{r as O,j as y}from"./client-C42KW-Vk.js";import{u as q}from"./use-reduced-motion-Bh1h3gzd.js";import"./index-CXHAiFMv.js";const $=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,K=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uClock;
uniform vec2 uPointer;
uniform float uHover;
uniform vec3 uColors[4];
uniform vec4 uPoints[4];
uniform float uCount;
uniform float uGrain;
uniform float uWarp;

float hash(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p.yx + 19.19);
  return fract((p.x + p.y) * p.x);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.15;

  // Bend space before blending, so the color fields swirl instead of sitting as round blobs.
  vec2 w = p;
  // Space bulges toward the pointer, so the nearest colors lean in to follow it.
  vec2 m = vec2(uPointer.x * aspect, uPointer.y);
  vec2 toPointer = w - m;
  w -= toPointer * 0.35 * exp(-dot(toPointer, toPointer) * 9.0) * uHover;
  w += uWarp * 0.28 * vec2(sin(p.y * 3.0 + t * 2.0), cos(p.x * 2.6 - t * 1.6));
  w += uWarp * 0.12 * vec2(sin(w.y * 6.0 - t * 2.4), cos(w.x * 5.2 + t * 2.0));

  vec3 col = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uCount) break;
    vec4 pt = uPoints[i];
    vec2 center = vec2(pt.x * aspect, pt.y);
    center += vec2(cos(t * pt.z + pt.w) * 0.22 * aspect, sin(t * (pt.z * 0.8 + 0.3) + pt.w * 1.7) * 0.2);
    vec2 d = w - center;
    float weight = 1.0 / (pow(dot(d, d), 1.25) + 0.003);
    col += uColors[i] * weight;
    total += weight;
  }
  col /= total;

  col *= 0.86 + 0.14 * (1.0 - smoothstep(0.2, 0.95, length(uv - 0.5)));
  // Grain refreshes at film rate (24 fps), not every frame.
  float g = hash(gl_FragCoord.xy + floor(uClock * 24.0) * 17.31) - 0.5;
  col += g * uGrain * 0.2;
  gl_FragColor = vec4(col, 1.0);
}
`;function J(t){let a=t.replace("#","");a.length===3&&(a=a.replace(/./g,f=>f+f));const o=parseInt(a,16)||0;return[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255]}function Q(t){let a=Math.floor(t*9973)^2654435769;return()=>{a=a+1831565813|0;let o=Math.imul(a^a>>>15,1|a);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Z(t,a){const o=t.createProgram(),f=[];for(const[d,v]of[[t.VERTEX_SHADER,$],[t.FRAGMENT_SHADER,a]]){const c=t.createShader(d);if(!c||!o)return null;if(t.shaderSource(c,v),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS))return console.warn(t.getShaderInfoLog(c)),null;t.attachShader(o,c),f.push(c)}if(!o)return null;t.linkProgram(o);for(const d of f)t.deleteShader(d);return t.getProgramParameter(o,t.LINK_STATUS)?o:null}function ee(t,a){window.setTimeout(()=>{a.isConnected||t.getExtension("WEBGL_lose_context")?.loseContext()},0)}const W=["#ff784f","#ffc24a","#e2552b","#2d2824"];function te({colors:t=W,speed:a=1,grain:o=.35,warp:f=.5,seed:d=1,mouseReact:v=!0,quality:c=1,className:U=""}){const E=O.useRef(null),h=q(),M=(t.length>=2?t:W).slice(0,4).join(",");return O.useEffect(()=>{const n=E.current;if(!n)return;const P=M.split(","),C=`linear-gradient(135deg, ${P.join(", ")})`,e=n.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"}),p=e?Z(e,K):null;if(!e||!p){n.style.background=C;return}n.style.background="";const F=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const T=e.getAttribLocation(p,"aPos");e.enableVertexAttribArray(T),e.vertexAttribPointer(T,2,e.FLOAT,!1,0,0),e.useProgram(p);const u=i=>e.getUniformLocation(p,i),z=u("uRes"),D=u("uTime"),V=u("uClock"),X=u("uPointer"),Y=u("uHover"),S=new Float32Array(12);P.forEach((i,s)=>S.set(J(i),s*3)),e.uniform3fv(u("uColors"),S);const g=Q(d),_=new Float32Array(16);for(let i=0;i<4;i++)_.set([.12+g()*.76,.12+g()*.76,.6+g()*.9,g()*Math.PI*2],i*4);e.uniform4fv(u("uPoints"),_),e.uniform1f(u("uCount"),P.length),e.uniform1f(u("uGrain"),Math.min(1,Math.max(0,o))),e.uniform1f(u("uWarp"),Math.min(1,Math.max(0,f)));const r={x:.5,y:.5,tx:.5,ty:.5,hover:0,target:0};let L=10,k=0,w=0,l=0,R=!0,A=!1;const x=i=>{if(A)return;const s=w?Math.min(50,i-w):16;if(w=i,!h){L+=s/1e3*a,k+=s/1e3;const m=Math.min(1,s*.004);r.x+=(r.tx-r.x)*m,r.y+=(r.ty-r.y)*m,r.hover+=(r.target-r.hover)*Math.min(1,s*.002)}e.uniform1f(D,L%3600),e.uniform1f(V,k%3600),e.uniform2f(X,r.x,r.y),e.uniform1f(Y,r.hover),e.drawArrays(e.TRIANGLES,0,3),!h&&R?l=requestAnimationFrame(x):l=0},G=()=>{const i=Math.min(window.devicePixelRatio||1,2)*Math.min(1,Math.max(.25,c));n.width=Math.max(1,Math.round(n.clientWidth*i)),n.height=Math.max(1,Math.round(n.clientHeight*i)),e.viewport(0,0,n.width,n.height),e.uniform2f(z,n.width,n.height),h&&x(0)},I=i=>{const s=n.getBoundingClientRect(),m=(i.clientX-s.left)/s.width,b=1-(i.clientY-s.top)/s.height,j=m>=0&&m<=1&&b>=0&&b<=1;j&&(r.tx=m,r.ty=b,r.hover<.05&&(r.x=m,r.y=b)),r.target=j?1:0},H=()=>{A=!0,cancelAnimationFrame(l),n.style.background=C};G();const B=new ResizeObserver(G);B.observe(n);const N=new IntersectionObserver(([i])=>{R=i.isIntersecting,R&&!h&&!l&&!A&&(w=0,l=requestAnimationFrame(x))});return N.observe(n),n.addEventListener("webglcontextlost",H),h||(v&&window.addEventListener("pointermove",I,{passive:!0}),l=requestAnimationFrame(x)),()=>{cancelAnimationFrame(l),B.disconnect(),N.disconnect(),window.removeEventListener("pointermove",I),n.removeEventListener("webglcontextlost",H),e.deleteBuffer(F),e.deleteProgram(p),ee(e,n)}},[M,a,o,f,d,v,c,h]),y.jsx("canvas",{ref:E,className:`pointer-events-none absolute inset-0 block size-full ${U}`,"aria-hidden":"true"})}function ie(){return y.jsx("div",{className:"stage",children:y.jsx(te,{name:"preview_task"})})}export{ie as default};
