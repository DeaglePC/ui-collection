import{r as b,j as S}from"./client-C42KW-Vk.js";import{s as we}from"./stage-i18n-CrbE8SK_.js";const ye=`
uniform vec2 lensVp;
uniform float lensZone;
uniform float lensWarp;
uniform float lensNoTop;
float lensNear(float c, float L) {
  return clamp(1.0 - min(c, L - c) / lensZone, 0.0, 1.0);
}
// e: distance from the edge. Inside the band the slope falls from 1 and turns
// slightly back at the edge, so a strip just inside the band is smeared over it.
float lensEdge(float e, float off) {
  float Z = lensZone;
  if (e >= Z) return e;
  float s = 1.0 - e / Z;
  return Z - Z * (s - 0.5 * lensWarp * pow(s, 2.5)) + off * lensWarp * Z * smoothstep(0.3, 1.0, s);
}
float lensAxis(float c, float L, float off) {
  if (c < lensZone) return lensEdge(c, off);
  if (c > L - lensZone) return L - lensEdge(L - c, off);
  return c;
}
vec2 lensMap(vec2 p, float off) {
  vec2 L = lensVp;
  float top = 1.0 - lensNoTop * step(p.y, 0.5 * L.y);
  vec2 q = vec2(lensAxis(p.x, L.x, off), mix(p.y, lensAxis(p.y, L.y, off), top));
  vec2 c = 0.5 * L;
  q.y = c.y + (q.y - c.y) / (1.0 + 0.12 * lensWarp * pow(lensNear(p.x, L.x), 1.5));
  q.x = c.x + (q.x - c.x) / (1.0 + 0.12 * lensWarp * pow(lensNear(p.y, L.y) * top, 1.5));
  return q;
}
`,Z={zone:.14,warp:1,split:[-.1,0,.07]},Te=`
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Ae=`
precision highp float;
varying vec2 uv;
uniform sampler2D atlas;
uniform vec2 cell;    // one atlas cell, in atlas uv
uniform vec2 texel;   // one atlas texel, in atlas uv
uniform float cols;
uniform float count;
uniform vec2 card;    // px
uniform float gap;
uniform float radius;
uniform float scroll; // px
uniform float top;    // card top, px
uniform vec3 split;
${ye}
// the strip, sampled at q (px): premultiplied colour, transparent between cards
vec4 strip(vec2 q) {
  float pitch = card.x + gap;
  float x = q.x + scroll;
  float i = floor(x / pitch);
  vec2 l = vec2(x - i * pitch, q.y - top);
  vec2 h = 0.5 * card;
  vec2 d = abs(l - h) - (h - radius);
  float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
  float a = clamp(0.5 - sd, 0.0, 1.0);
  if (a <= 0.0) return vec4(0.0);
  float k = mod(i, count);
  vec2 o = vec2(mod(k, cols), floor(k / cols)) * cell;
  vec2 f = clamp(l / card * cell, texel, cell - texel);
  return texture2D(atlas, o + f) * a;
}
// a few taps along the edge: the stretched part is also smeared
vec4 tap(vec2 q, float r) {
  return (strip(q) * 2.0 + strip(q + vec2(r, 0.0)) + strip(q - vec2(r, 0.0))
    + strip(q + vec2(0.0, r)) + strip(q - vec2(0.0, r))) / 6.0;
}
void main() {
  vec2 p = uv * lensVp;
  float n = max(lensNear(p.x, lensVp.x), lensNear(p.y, lensVp.y));
  if (n <= 0.0 || lensWarp <= 0.0) {
    gl_FragColor = strip(p);
    return;
  }
  float r = 1.0 + 9.0 * pow(n, 1.5) * lensWarp;
  vec4 sr = tap(lensMap(p, split.x), r);
  vec4 sg = tap(lensMap(p, split.y), r);
  vec4 sb = tap(lensMap(p, split.z), r);
  float a = max(sr.a, max(sg.a, sb.a));
  vec3 rgb = vec3(sr.r, sg.g, sb.b) * (1.0 + 0.12 * n * lensWarp);
  gl_FragColor = vec4(min(rgb, vec3(a)), a);
}`;function Re({images:n,cardHeight:o=.62,aspect:w=.78,gap:y=20,radius:L=14,speed:V=40,draggable:F=!0,zone:z=Z.zone,warp:H=Z.warp,split:Y=Z.split,label:me,className:ge,style:xe}){const K=b.useRef(null),I=b.useRef({cardHeight:o,aspect:w,gap:y,radius:L,speed:V,zone:z,warp:H,split:Y,draggable:F}),G=b.useRef(()=>{});b.useEffect(()=>{I.current={cardHeight:o,aspect:w,gap:y,radius:L,speed:V,zone:z,warp:H,split:Y,draggable:F},G.current()});const W=n.join(`
`);return b.useEffect(()=>{const a=K.current;if(!a)return;const C=W?W.split(`
`):[];if(!C.length)return;const m=document.createElement("canvas");m.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const e=m.getContext("webgl",{antialias:!1,depth:!1,alpha:!0,premultipliedAlpha:!0});if(!e)return;a.appendChild(m);const ve=matchMedia("(prefers-reduced-motion: reduce)").matches,J=(t,f)=>{const r=e.createShader(t);if(e.shaderSource(r,f),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw new Error(`[edge-lens] ${e.getShaderInfoLog(r)}`);return r},Q=J(e.VERTEX_SHADER,Te),ee=J(e.FRAGMENT_SHADER,Ae),v=e.createProgram();e.attachShader(v,Q),e.attachShader(v,ee),e.linkProgram(v),e.useProgram(v);const te=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,te),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const re=e.getAttribLocation(v,"p");e.enableVertexAttribArray(re),e.vertexAttribPointer(re,2,e.FLOAT,!1,0,0);const i=t=>e.getUniformLocation(v,t),c={cell:i("cell"),texel:i("texel"),cols:i("cols"),count:i("count"),card:i("card"),gap:i("gap"),radius:i("radius"),scroll:i("scroll"),top:i("top"),split:i("split"),vp:i("lensVp"),zone:i("lensZone"),warp:i("lensWarp")};e.uniform1i(i("atlas"),0),e.clearColor(0,0,0,0);const P=C.length,g=Math.ceil(Math.sqrt(P)),oe=Math.ceil(P/g),ne=Math.min(4096,e.getParameter(e.MAX_TEXTURE_SIZE)),Ee=I.current.aspect;let p=640,h=Math.round(p/Ee);const ae=Math.min(1,ne/(g*p),ne/(oe*h));p=Math.floor(p*ae),h=Math.floor(h*ae);const x=document.createElement("canvas");x.width=g*p,x.height=oe*h;const X=x.getContext("2d");for(let t=0;t<P;t++)X.fillStyle=`hsl(0 0% ${18+t%3*6}%)`,X.fillRect(t%g*p,Math.floor(t/g)*h,p,h);const j=e.createTexture();e.bindTexture(e.TEXTURE_2D,j),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const se=()=>{e.bindTexture(e.TEXTURE_2D,j),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,x),E=!0};e.uniform2f(c.cell,p/x.width,h/x.height),e.uniform2f(c.texel,1/x.width,1/x.height),e.uniform1f(c.cols,g),e.uniform1f(c.count,P);let E=!0;const $e=C.map((t,f)=>{const r=new Image;return r.crossOrigin="anonymous",r.onload=()=>{const $=Math.max(p/r.naturalWidth,h/r.naturalHeight),u=p/$,he=h/$;X.drawImage(r,(r.naturalWidth-u)/2,(r.naturalHeight-he)/2,u,he,f%g*p,Math.floor(f/g)*h,p,h),se(),R()},r.src=t,r});se();let U=1,T=1;const ie=()=>{const t=a.getBoundingClientRect();U=Math.max(1,t.width),T=Math.max(1,t.height);const f=Math.min(2,devicePixelRatio||1);m.width=Math.round(U*f),m.height=Math.round(T*f),e.viewport(0,0,m.width,m.height),E=!0};ie();let B=0,A=0,s=null;const le=t=>{!I.current.draggable||s||(s={id:t.pointerId,x:t.clientX,t:performance.now(),v:0},a.setPointerCapture(t.pointerId),a.style.cursor="grabbing",R())},ce=t=>{if(!s||s.id!==t.pointerId)return;const f=performance.now(),r=t.clientX-s.x;B-=r;const $=Math.max(1,f-s.t)/1e3;s.v=s.v*.6+-r/$*.4,s.x=t.clientX,s.t=f,E=!0},D=t=>{!s||s.id!==t.pointerId||(A=Math.max(-4e3,Math.min(4e3,s.v)),s=null,a.style.cursor="")};a.addEventListener("pointerdown",le),a.addEventListener("pointermove",ce),a.addEventListener("pointerup",D),a.addEventListener("pointercancel",D);let M=0,N=0,k=!0;const fe=t=>{M=0;const f=N?Math.min(.05,(t-N)/1e3):1/60;N=t;const r=I.current,$=ve?0:r.speed;if(!s){A*=Math.exp(-f*2.4),Math.abs(A)<1&&(A=0);const u=($+A)*f;u&&(B+=u,E=!0)}if(E){const u=T*r.cardHeight;e.uniform2f(c.card,u*r.aspect,u),e.uniform1f(c.gap,r.gap),e.uniform1f(c.radius,Math.min(r.radius,u*r.aspect*.5)),e.uniform1f(c.top,(T-u)/2),e.uniform1f(c.scroll,B),e.uniform3f(c.split,r.split[0],r.split[1],r.split[2]),e.uniform2f(c.vp,U,T),e.uniform1f(c.zone,Math.max(.001,r.zone*Math.min(U,T))),e.uniform1f(c.warp,r.warp),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4),E=!1}k&&($||A||s)?M=requestAnimationFrame(fe):N=0},R=()=>{!M&&k&&(M=requestAnimationFrame(fe))};R(),G.current=()=>{E=!0,R()};const pe=new ResizeObserver(()=>{ie(),R()});pe.observe(a);const de=new IntersectionObserver(([t])=>{k=t.isIntersecting,k&&R()});return de.observe(a),()=>{G.current=()=>{},cancelAnimationFrame(M),pe.disconnect(),de.disconnect(),a.removeEventListener("pointerdown",le),a.removeEventListener("pointermove",ce),a.removeEventListener("pointerup",D),a.removeEventListener("pointercancel",D),$e.forEach(t=>t.onload=null),e.deleteTexture(j),e.deleteBuffer(te),e.deleteProgram(v),e.deleteShader(Q),e.deleteShader(ee),e.getExtension("WEBGL_lose_context")?.loseContext(),m.remove()}},[W]),S.jsx("div",{ref:K,className:ge,role:"img","aria-label":me??`${n.length} images`,style:{position:"relative",overflow:"hidden",touchAction:"pan-y",cursor:F?"grab":void 0,...xe}})}const _e={warp:1,zone:.14,speed:40,cardHeight:.62,radius:14},l=480,d=615,q="#141414",_="#d9d9d9",ue="#1539ff",O="#fe8500",Le=(n,o,w)=>Array.from({length:n},(y,L)=>L%2===0?"":`<rect x="${L*l/n}" y="0" width="${l/n}" height="${d}" fill="${o}"/>`).join(""),Me=[`<rect width="${l}" height="${d}" fill="#2a2a2d"/><circle cx="240" cy="330" r="150" fill="${O}"/><circle cx="240" cy="330" r="196" fill="none" stroke="${_}" stroke-width="2"/>`,`<rect width="${l}" height="${d}" fill="${_}"/>${Le(13,q)}`,`<rect width="${l}" height="${d}" fill="#bdbdbd"/>${Array.from({length:30},(n,o)=>{const w=o%5,y=Math.floor(o/5);return(w+y)%2?`<rect x="${w*96}" y="${y*102.5}" width="96" height="102.5" fill="${o===17?ue:"#3a3a3e"}"/>`:""}).join("")}`,`<rect width="${l}" height="${d}" fill="${_}"/>${Array.from({length:9},(n,o)=>`<circle cx="240" cy="308" r="${24+o*30}" fill="none" stroke="${q}" stroke-width="${o%3?3:9}"/>`).join("")}`,`<rect width="${l}" height="${d}" fill="${ue}"/>${Array.from({length:7},(n,o)=>`<line x1="${o*80}" y1="0" x2="${o*80}" y2="${d}" stroke="#fff" stroke-opacity=".35"/><line x1="0" y1="${o*102.5}" x2="${l}" y2="${o*102.5}" stroke="#fff" stroke-opacity=".35"/>`).join("")}<rect x="60" y="420" width="360" height="40" fill="#fff"/>`,`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a5a60"/><stop offset="1" stop-color="#0b0b0c"/></linearGradient></defs><rect width="${l}" height="${d}" fill="url(#g)"/><rect x="96" y="120" width="120" height="380" rx="60" fill="${_}"/><rect x="264" y="250" width="120" height="250" rx="60" fill="${O}"/>`,`<rect width="${l}" height="${d}" fill="#111113"/>${[30,80,115,170,190,260,300,380,400,470,540].map((n,o)=>`<rect x="0" y="${n}" width="${l}" height="${o%3?10:34}" fill="${o===5?O:_}"/>`).join("")}`,`<rect width="${l}" height="${d}" fill="${_}"/>${Array.from({length:80},(n,o)=>`<circle cx="${30+o%8*60}" cy="${30+Math.floor(o/8)*60}" r="5" fill="${q}"/>`).join("")}<path d="M60 615 A180 180 0 0 1 420 615 Z" fill="${q}"/>`],be=Me.map(n=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${d}" viewBox="0 0 ${l} ${d}">${n}</svg>`)}`);function Se(n){return S.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:S.jsx(Re,{..._e,...n,images:be,label:we?"A drifting strip of generated posters":"缓缓移动的海报带",style:{position:"absolute",inset:0}})})}function Ue(){return S.jsx("div",{className:"spimi-stage",children:S.jsx(Se,{})})}export{Ue as default};
