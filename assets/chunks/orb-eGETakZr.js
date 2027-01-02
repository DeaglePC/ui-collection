import{r as N,j as A}from"./client-C42KW-Vk.js";import{u as q}from"./use-reduced-motion-Bh1h3gzd.js";import"./index-CXHAiFMv.js";const W=`
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,X=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uColor;
uniform float uSize;
uniform float uHover;
uniform float uSpin;

void main() {
  float unit = min(uRes.x, uRes.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / unit;
  float t = uTime;
  float hover = uHover;

  // Breathing radius, and a liquid wobble while hovered.
  float radius = 0.5 * uSize * (1.0 + 0.025 * sin(t * 1.4) + 0.03 * hover);
  p += hover * 0.016 * vec2(sin(p.y * 22.0 + t * 5.0), cos(p.x * 22.0 + t * 4.3));
  float r = length(p) / radius;
  float a = atan(p.y, p.x + 1e-5) + uSpin;

  // Swirling bands: the angle is twisted more toward the rim.
  float swirl = a + r * 2.6 - t * 0.4;
  float bands = 0.5 + 0.25 * sin(swirl * 3.0 + sin(r * 7.0 - t * 1.3) * 1.4) + 0.15 * sin(swirl * 5.0 - t * 0.9 + r * 4.0);

  vec3 deep = uColor * 0.3;
  vec3 hot = mix(uColor, vec3(1.0, 0.93, 0.86), 0.55);
  float rim = pow(clamp(r, 0.0, 1.0), 4.0);
  vec3 inner = mix(deep, uColor, bands);
  inner += hot * (rim * 0.85 + pow(bands, 4.0) * 0.45);
  inner += hot * (1.0 - smoothstep(0.0, 0.6, r)) * 0.3;
  inner *= 1.0 + 0.45 * hover;

  float body = 1.0 - smoothstep(0.97, 1.0, r);
  float glow = exp(-max(r - 1.0, 0.0) * 4.5) * (0.5 + 0.35 * hover + 0.07 * sin(t * 1.4));
  float alpha = clamp(body + glow * (1.0 - body), 0.0, 1.0);
  vec3 col = inner * body + uColor * glow * (1.0 - body);
  // Premultiplied output: color can never exceed its alpha.
  gl_FragColor = vec4(min(col, vec3(alpha)), alpha);
}
`;function Y(t){let i=t.replace("#","");i.length===3&&(i=i.replace(/./g,c=>c+c));const n=parseInt(i,16)||0;return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function K(t,i){const n=t.createProgram(),c=[];for(const[u,w]of[[t.VERTEX_SHADER,W],[t.FRAGMENT_SHADER,i]]){const a=t.createShader(u);if(!a||!n)return null;if(t.shaderSource(a,w),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS))return console.warn(t.getShaderInfoLog(a)),null;t.attachShader(n,a),c.push(a)}if(!n)return null;t.linkProgram(n);for(const u of c)t.deleteShader(u);return t.getProgramParameter(n,t.LINK_STATUS)?n:null}function J(t,i){window.setTimeout(()=>{i.isConnected||t.getExtension("WEBGL_lose_context")?.loseContext()},0)}function Q({color:t="#ff784f",size:i=.6,hoverIntensity:n=.6,rotateOnHover:c=!0,quality:u=1,className:w=""}){const a=N.useRef(null),f=q();return N.useEffect(()=>{const o=a.current;if(!o)return;const[M,S,E]=Y(t),b=r=>`rgba(${Math.round(M*255)},${Math.round(S*255)},${Math.round(E*255)},${r})`,m=Math.min(1,Math.max(.2,i)),P=`radial-gradient(circle closest-side, ${b(1)} 0%, ${b(.9)} ${m*80}%, ${b(.25)} ${m*100}%, transparent ${Math.min(100,m*130)}%)`,e=o.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"}),h=e?K(e,X):null;if(!e||!h){o.style.background=P;return}o.style.background="";const T=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const y=e.getAttribLocation(h,"aPos");e.enableVertexAttribArray(y),e.vertexAttribPointer(y,2,e.FLOAT,!1,0,0),e.useProgram(h);const d=r=>e.getUniformLocation(h,r),k=d("uRes"),G=d("uTime"),j=d("uHover"),z=d("uSpin");e.uniform3f(d("uColor"),M,S,E),e.uniform1f(d("uSize"),m);const O=Math.min(1,Math.max(0,n));let p=0,F=0,_=0,C=10,v=0,l=0,x=!0,R=!1;const g=r=>{if(R)return;const s=v?Math.min(50,r-v):16;v=r,f||(C+=s/1e3,p+=(F-p)*Math.min(1,s*.005),_+=s/1e3*(.15+(c?p*1.6:0))),e.uniform1f(G,C%3600),e.uniform1f(j,p*O),e.uniform1f(z,_%(Math.PI*2)),e.drawArrays(e.TRIANGLES,0,3),!f&&x?l=requestAnimationFrame(g):l=0},L=()=>{const r=Math.min(window.devicePixelRatio||1,2)*Math.min(1,Math.max(.25,u));o.width=Math.max(1,Math.round(o.clientWidth*r)),o.height=Math.max(1,Math.round(o.clientHeight*r)),e.viewport(0,0,o.width,o.height),e.uniform2f(k,o.width,o.height),f&&g(0)},I=r=>{const s=o.getBoundingClientRect(),U=r.clientX-(s.left+s.width/2),D=r.clientY-(s.top+s.height/2),V=Math.min(s.width,s.height)*m/2;F=Math.hypot(U,D)<V*1.1?1:0},$=()=>{R=!0,cancelAnimationFrame(l),o.style.background=P};L();const B=new ResizeObserver(L);B.observe(o);const H=new IntersectionObserver(([r])=>{x=r.isIntersecting,x&&!f&&!l&&!R&&(v=0,l=requestAnimationFrame(g))});return H.observe(o),o.addEventListener("webglcontextlost",$),f||(window.addEventListener("pointermove",I,{passive:!0}),l=requestAnimationFrame(g)),()=>{cancelAnimationFrame(l),B.disconnect(),H.disconnect(),window.removeEventListener("pointermove",I),o.removeEventListener("webglcontextlost",$),e.deleteBuffer(T),e.deleteProgram(h),J(e,o)}},[t,i,n,c,u,f]),A.jsx("canvas",{ref:a,className:`pointer-events-none absolute inset-0 block size-full ${w}`,"aria-hidden":"true"})}function oe(){return A.jsx("div",{className:"stage",children:A.jsx(Q,{name:"preview_task"})})}export{oe as default};
