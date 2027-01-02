import{r as Q,j as ee}from"./client-C42KW-Vk.js";import{s as zt}from"./stage-i18n-CrbE8SK_.js";const j=64,Nt=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`,Yt=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uAtlas;
uniform vec2 uRes;        // css px
uniform float uDpr;
uniform vec2 uPan;        // world offset in px, wrapped to one period of the pattern
uniform vec2 uCard;       // card size, px
uniform float uGap;
uniform float uRadius;
uniform float uCount;
uniform float uStepX;     // image index step from one column to the next
uniform float uAtlasAspect;
uniform vec4 uRect[${j}];  // image rect in the atlas (uv)
uniform vec4 uFade[${j/4}];  // load fade per image, packed by four
uniform vec3 uBg;         // linear
uniform vec3 uCardBg;     // linear
uniform vec2 uFlowDir;    // direction the content travels on screen
uniform float uBulge;     // velocity distortion, 0..~1
uniform float uShrink;
uniform float uLens;      // lens presence 0..1
uniform vec2 uHead;
uniform vec2 uTail;
uniform float uR;
uniform float uTailR;
uniform vec2 uDir;        // stretch axis
uniform float uStretch;
uniform float uMag;
uniform float uRefr;
uniform float uDisp;
uniform vec3 uTint;       // linear
uniform vec4 uRipple;     // origin xy, age s, strength
out vec4 fragColor;

float hash1(float i) { return fract(i * 0.618034); }

float sdRoundBox(vec2 p, vec2 h, float r) {
  vec2 d = abs(p) - h + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// the glass blob: an upright squircle stretched along its velocity, melted into a lagging droplet tail
float sdLens(vec2 p) {
  vec2 d = p - uHead;
  vec2 l = vec2(dot(d, uDir), dot(d, vec2(-uDir.y, uDir.x)));
  vec2 sc = vec2(1.0 + uStretch, inversesqrt(1.0 + uStretch));
  l /= sc;
  // back to screen axes, so the squircle at rest stays upright whatever the last direction was
  vec2 a = abs(l.x * uDir + l.y * vec2(-uDir.y, uDir.x)) / uR;
  float n = 2.6;
  float se = pow(pow(a.x, n) + pow(a.y, n), 1.0 / n);
  float dh = (se - 1.0) * uR * min(sc.x, sc.y);
  float dt = length(p - uTail) - uTailR;
  return smin(dh, dt, uR * 0.6);
}

// the card grid as seen at screen point p; zoom = local magnification (texture LOD and edge AA)
vec3 grid(vec2 p, float zoom) {
  // velocity bulge: the middle of the sheet swells and leads in the travel direction
  vec2 c = 0.5 * uRes;
  float m = min(uRes.x, uRes.y);
  vec2 q = (p - c) / m;
  float f = exp(-dot(q, q) * 2.2);
  float sq = 1.0 - uBulge * 0.16 * f;
  q = q * sq - uFlowDir * uBulge * 0.05 * f;
  p = c + q * m;
  zoom /= sq;

  vec2 w = p + uPan;
  vec2 pitch = uCard + uGap;
  float i = floor(w.x / pitch.x);
  float im = mod(i, 2.0 * uCount);
  // staggered columns: alternate half-card shift plus a little irregularity
  float wy = w.y + (mod(im, 2.0) * 0.5 + 0.22 * hash1(im)) * pitch.y;
  float j = floor(wy / pitch.y);
  vec2 l = vec2(w.x - i * pitch.x, wy - j * pitch.y) - 0.5 * pitch;
  float s = 1.0 - uShrink;
  l /= s;
  float sd = sdRoundBox(l, 0.5 * uCard, uRadius);
  float pxs = s * uDpr * zoom; // device px per local px
  float a = clamp(0.5 - sd * pxs, 0.0, 1.0);
  // a short contact shadow, tight enough to die out before the middle of the gap
  float sds = sdRoundBox(l - vec2(0.0, 0.18 * uGap), 0.5 * uCard, uRadius);
  vec3 bg = uBg * (1.0 - 0.13 * (1.0 - smoothstep(-0.1 * uGap, 0.38 * uGap, sds)));
  if (a <= 0.0) return bg;
  int k = int(mod(i * uStepX + j, uCount) + 0.5);
  float fd = uFade[k >> 2][k & 3];
  vec3 col = uCardBg;
  if (fd > 0.0) {
    vec4 rc = uRect[k];
    float ca = uCard.x / uCard.y;
    float ia = rc.z / rc.w * uAtlasAspect;
    vec2 cs = ia > ca ? vec2(ca / ia, 1.0) : vec2(1.0, ia / ca);
    vec2 uv = clamp(0.5 + (l / uCard) * cs, 0.0, 1.0);
    // explicit gradients: no mip seams where neighbouring pixels land in different cards
    vec2 g = rc.zw * cs / (uCard * pxs);
    vec3 t = textureGrad(uAtlas, rc.xy + uv * rc.zw, vec2(g.x, 0.0), vec2(0.0, g.y)).rgb;
    col = mix(uCardBg, t, fd);
  }
  // hairline rim so cards whose image matches the background still read as objects
  float rim = 1.0 - smoothstep(0.0, 1.2 / pxs, -sd);
  col *= 1.0 - 0.12 * rim;
  return mix(bg, col, a);
}

// light on the surface under the glass: a soft shadow with a focused caustic inside it
float lightAt(vec2 p) {
  if (uLens <= 0.001) return 1.0;
  vec2 off = vec2(0.1, 0.26) * uR;
  float d = sdLens(p - off);
  if (d > uR) return 1.0;
  float sh = 1.0 - smoothstep(-0.45 * uR, 0.6 * uR, d);
  float x = (d + 0.32 * uR) / (0.2 * uR);
  float caus = exp(-x * x) * smoothstep(0.2 * uR, -0.2 * uR, d);
  return 1.0 - 0.34 * sh * uLens + 0.12 * caus * uLens;
}

float bevelH(vec2 p, float bw) {
  float t = 1.0 - clamp(-sdLens(p) / bw, 0.0, 1.0);
  return 1.0 - t * t * t;
}

vec3 surf(vec2 p, float zoom) { return grid(p, zoom) * lightAt(p); }

vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;

  // liquid ripple from a press: a travelling ring that pushes the sheet radially
  vec2 rp = vec2(0.0);
  float rl = 0.0;
  if (uRipple.w > 0.001) {
    vec2 q = p - uRipple.xy;
    float dist = length(q);
    float lam = max(uR * 0.5, 16.0);
    float front = uRipple.z * (0.75 * min(uRes.x, uRes.y) + 160.0);
    float x = (dist - front) / lam;
    float env = exp(-x * x * 1.2) * uRipple.w * smoothstep(0.0, lam, dist);
    rp = (q / max(dist, 1e-3)) * sin(x * 6.2831) * env * lam * 0.16;
    rl = cos(x * 6.2831) * env;
  }

  vec3 col;
  float d = uLens > 0.001 ? sdLens(p) : 1e5;
  float cov = clamp(0.5 - d * uDpr, 0.0, 1.0);
  vec3 outside = vec3(0.0);
  if (cov < 1.0) {
    outside = surf(p + rp, 1.0);
    // a faint contact line hugging the glass
    outside *= 1.0 - 0.1 * uLens * exp(-max(d, 0.0) * 0.6);
  }
  vec3 inside = vec3(0.0);
  if (cov > 0.0) {
    float s = -d;
    float bw = uR * 0.42;
    float edge = 1.0 - clamp(s / bw, 0.0, 1.0);
    // height field: a plateau with a cubic bevel; its gradient (taken over a few px, so the
    // ridge where the droplet's neck folds stays smooth) bends rays and tilts the normal
    float e = clamp(uR * 0.03, 1.0, 6.0);
    vec2 gh = vec2(
      bevelH(p + vec2(e, 0.0), bw) - bevelH(p - vec2(e, 0.0), bw),
      bevelH(p + vec2(0.0, e), bw) - bevelH(p - vec2(0.0, e), bw)) * (bw / (2.0 * e));
    vec2 out2 = -gh / 3.0; // outward, 1 at the rim of a circle
    vec2 rel = p - uHead;
    float A = uRefr * uR * 0.5;
    vec3 g;
    // per channel: the middle magnifies, the bevel pulls in what lies beyond the rim
    for (int ch = 0; ch < 3; ch++) {
      float kd = 1.0 + (float(ch) - 1.0) * uDisp;
      float mg = 1.0 + (uMag - 1.0) * kd;
      vec2 src = uHead + rel / mg + out2 * A * kd + rp * 0.4;
      // seen through the glass, the sheet is lit by the lens itself: keep only a trace of its shadow
      g[ch] = (grid(src, mg + 2.0 * A * kd * edge / bw) * mix(1.0, lightAt(src), 0.25))[ch];
    }
    g = g * mix(vec3(1.0), uTint, 0.6);

    // shading from the bevel's height field
    vec3 N = normalize(vec3(out2 * 2.4, 1.0));
    vec3 V = vec3(0.0, 0.0, 1.0);
    vec3 H1 = normalize(normalize(vec3(-0.5, -0.8, 0.9)) + V);
    vec3 H2 = normalize(normalize(vec3(0.55, 0.75, 0.8)) + V);
    float spec = pow(max(dot(N, H1), 0.0), 70.0) * 1.3;
    float spec2 = pow(max(dot(N, H2), 0.0), 26.0) * 0.28;
    float fres = pow(1.0 - N.z, 1.6);
    // dark band where the bevel bends light away, just inside the rim
    g *= 1.0 - 0.14 * smoothstep(0.45, 0.85, edge) * (1.0 - smoothstep(0.9, 1.0, edge));
    float line = 1.0 - smoothstep(0.0, 1.4, s); // crisp lit rim
    g = mix(g, vec3(1.0), clamp(fres * 0.16 + spec + spec2 + line * 0.55, 0.0, 1.0));
    // a soft sheen on the top surface
    vec2 sp = (p - uHead - vec2(-0.3, -0.38) * uR) / (uR * vec2(0.5, 0.28));
    g += 0.045 * exp(-dot(sp, sp)) * (1.0 - edge);
    inside = g;
  }
  col = mix(outside, inside, cov * smoothstep(0.0, 0.15, uLens));
  col *= 1.0 + rl * 0.06;
  vec3 o = toSRGB(col);
  // dither against banding in the soft shadow
  o += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  fragColor = vec4(o, 1.0);
}`,Vt=x=>x-Math.floor(x),ge=(x,G)=>x-G*Math.floor(x/G),m=(x,G,te)=>Math.min(te,Math.max(G,x));function jt({images:x,columns:G=3.6,gap:te=16,cardRadius:He=14,cardAspect:qe=16/11,lens:ze=!0,lensSize:Ne=.4,magnify:Ye=1.32,refraction:Ve=1,dispersion:je=.18,tint:Oe="#ffffff",bulge:We=1,background:ye="#d9d9d9",cardColor:$e="#cacacc",drift:Ke=!0,onSelect:Ze,label:kt,className:Xt,style:Pt}){const Je=Q.useRef(null),H=Q.useRef({columns:G,gap:te,cardRadius:He,cardAspect:qe,lens:ze,lensSize:Ne,magnify:Ye,refraction:Ve,dispersion:je,tint:Oe,bulge:We,background:ye,cardColor:$e,drift:Ke,onSelect:Ze}),we=Q.useRef(()=>{});Q.useEffect(()=>{H.current={columns:G,gap:te,cardRadius:He,cardAspect:qe,lens:ze,lensSize:Ne,magnify:Ye,refraction:Ve,dispersion:je,tint:Oe,bulge:We,background:ye,cardColor:$e,drift:Ke,onSelect:Ze},we.current()});const Re=x.slice(0,j).join(`
`);return Q.useEffect(()=>{const f=Je.current;if(!f)return;const Me=Re?Re.split(`
`):[],U=document.createElement("canvas");U.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const e=U.getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!1,powerPreference:"high-performance"});if(!e||!Me.length)return;f.appendChild(U);const S=matchMedia("(prefers-reduced-motion: reduce)").matches,Qe=(t,r)=>{const o=e.createShader(t);if(e.shaderSource(o,r),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error(`[glass-canvas] ${e.getShaderInfoLog(o)}`);return o},et=Qe(e.VERTEX_SHADER,Nt),tt=Qe(e.FRAGMENT_SHADER,Yt),k=e.createProgram();if(e.attachShader(k,et),e.attachShader(k,tt),e.linkProgram(k),!e.getProgramParameter(k,e.LINK_STATUS))throw new Error(`[glass-canvas] ${e.getProgramInfoLog(k)}`);e.useProgram(k);const ot=e.createVertexArray();e.bindVertexArray(ot);const rt=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,rt),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const at=e.getAttribLocation(k,"aPos");e.enableVertexAttribArray(at),e.vertexAttribPointer(at,2,e.FLOAT,!1,0,0);const s=t=>e.getUniformLocation(k,t),i={res:s("uRes"),dpr:s("uDpr"),pan:s("uPan"),card:s("uCard"),gap:s("uGap"),radius:s("uRadius"),count:s("uCount"),stepX:s("uStepX"),atlasAspect:s("uAtlasAspect"),rect:s("uRect"),fade:s("uFade"),bg:s("uBg"),cardBg:s("uCardBg"),flowDir:s("uFlowDir"),bulge:s("uBulge"),shrink:s("uShrink"),lens:s("uLens"),head:s("uHead"),tail:s("uTail"),r:s("uR"),tailR:s("uTailR"),dir:s("uDir"),stretch:s("uStretch"),mag:s("uMag"),refr:s("uRefr"),disp:s("uDisp"),tint:s("uTint"),ripple:s("uRipple")};e.uniform1i(s("uAtlas"),0);const oe=document.createElement("canvas").getContext("2d"),nt=new Map,Ee=t=>{const r=nt.get(t);if(r)return r;oe.fillStyle="#000",oe.fillStyle=t,oe.fillRect(0,0,1,1);const o=oe.getImageData(0,0,1,1).data,n=v=>{const L=v/255;return L<=.04045?L/12.92:Math.pow((L+.055)/1.055,2.4)},l=[n(o[0]),n(o[1]),n(o[2])];return nt.set(t,l),l},R=Me.length,q=Math.ceil(Math.sqrt(R)),be=Math.ceil(R/q),Ae=Math.min(4096,e.getParameter(e.MAX_TEXTURE_SIZE)),st=m(H.current.cardAspect,.4,2.5);let z=Math.min(640,Math.floor(Ae/q)),I=Math.round(z/st);I*be>Ae&&(I=Math.floor(Ae/be),z=Math.round(I*st));const M=4,g=document.createElement("canvas");g.width=q*z,g.height=be*I;const it=g.getContext("2d"),Te=new Float32Array(j*4),re=new Float32Array(j),ae=new Uint8Array(j);for(let t=0;t<R;t++)Te.set([(t%q*z+M)/g.width,(Math.floor(t/q)*I+M)/g.height,(z-2*M)/g.width,(I-2*M)/g.height],t*4);const De=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,De),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const _e=e.getExtension("EXT_texture_filter_anisotropic");_e&&e.texParameterf(e.TEXTURE_2D,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,e.getParameter(_e.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),e.texImage2D(e.TEXTURE_2D,0,e.SRGB8_ALPHA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([200,200,200,255])),e.generateMipmap(e.TEXTURE_2D);let ne=!1,ct=-1e9;const Ut=t=>{e.bindTexture(e.TEXTURE_2D,De),e.texImage2D(e.TEXTURE_2D,0,e.SRGB8_ALPHA8,e.RGBA,e.UNSIGNED_BYTE,g),e.generateMipmap(e.TEXTURE_2D);for(let r=0;r<R;r++)ae[r]===1&&(ae[r]=2);ne=!1,ct=t},It=Me.map((t,r)=>{const o=new Image;return o.crossOrigin="anonymous",o.decoding="async",o.onload=()=>{const n=o.naturalWidth,l=o.naturalHeight;if(!n||!l)return;const v=r%q*z,L=Math.floor(r/q)*I,B=z-2*M,u=I-2*M,F=Math.min(B/n,u/l),P=n*F,N=l*F,Y=v+M+(B-P)/2,V=L+M+(u-N)/2;it.drawImage(o,Y-M,V-M,P+2*M,N+2*M),it.drawImage(o,Y,V,P,N),Te.set([Y/g.width,V/g.height,P/g.width,N/g.height],r*4),ae[r]=1,ne=!0,b()},o.src=t,o});let E=1,T=1,se=1;const lt=()=>{const t=f.getBoundingClientRect();E=Math.max(1,t.width),T=Math.max(1,t.height),se=Math.min(2,devicePixelRatio||1),U.width=Math.round(E*se),U.height=Math.round(T*se),e.viewport(0,0,U.width,U.height)};lt();const Le=()=>{const t=H.current,r=E/m(t.columns||3.6,1,14),o=m(t.gap,0,r*.08),n=r-o,l=n/m(t.cardAspect||1,.3,3);return{pitchX:r,pitchY:l+o,g:o,cardW:n,cardH:l,radius:m(t.cardRadius,0,Math.min(n,l)*.08+2)}},ut=R>=5?Math.max(2,Math.round(R*.382)):1,p={x:0,y:0},y={x:0,y:0},C={x:0,y:0},Se=3.2;let ie=0,O=-1e9,a=null,W=0,ke=0;const D={x:1,y:0},d={x:0,y:0,inside:!1,at:-1e9,touchUp:-1e9},c={x:E/2,y:T/2,vx:0,vy:0},h={x:E/2,y:T/2,vx:0,vy:0};let Xe=0,Pe=0;const _={x:1,y:0};let $=H.current.lens?1:0,Ue=0,Ie=0,ce=0,Ce=1,le=0,ue={x:0,y:0,t0:-1e9},fe=0,ft=!1;const dt=(t,r)=>{const o=Le(),n=t+p.x,l=r+p.y,v=Math.floor(n/o.pitchX),L=ge(v,2*R),B=l+(L%2*.5+.22*Vt(L*.618034))*o.pitchY,u=Math.floor(B/o.pitchY),F=n-v*o.pitchX-o.pitchX/2,P=B-u*o.pitchY-o.pitchY/2;return Math.abs(F)>o.cardW/2||Math.abs(P)>o.cardH/2?-1:ge(v*ut+u,R)},ht=t=>{const r=f.getBoundingClientRect();return{x:t.clientX-r.left,y:t.clientY-r.top}},pt=t=>{if(a||t.pointerType==="mouse"&&t.button!==0)return;const r=ht(t),o=performance.now();a={id:t.pointerId,x:r.x,y:r.y,t:o,vx:0,vy:0,moved:0,lastMove:o},y.x=y.y=0,d.x=r.x,d.y=r.y,d.inside=!0,d.at=o,O=o;try{f.setPointerCapture(t.pointerId)}catch{}f.style.cursor="grabbing",S||(ce+=7,le-=2.4,ue={x:c.x,y:c.y,t0:fe}),b()},mt=t=>{const r=ht(t),o=performance.now();if(d.x=r.x,d.y=r.y,d.inside=!0,d.at=o,!a||a.id!==t.pointerId){b();return}const n=r.x-a.x,l=r.y-a.y,v=Math.max(4,o-a.t)/1e3;p.x-=n,p.y-=l,a.vx=a.vx*.55+-n/v*.45,a.vy=a.vy*.55+-l/v*.45,a.moved+=Math.abs(n)+Math.abs(l),a.x=r.x,a.y=r.y,a.t=o,a.lastMove=o,O=o,b()},de=t=>{if(!a||a.id!==t.pointerId)return;const r=performance.now(),o=r-a.lastMove>80;if(a.moved<6){const n=dt(a.x,a.y);n>=0&&t.type==="pointerup"&&H.current.onSelect?.(n)}else o||(y.x=m(a.vx,-5e3,5e3),y.y=m(a.vy,-5e3,5e3));t.pointerType!=="mouse"&&(d.touchUp=r),a=null,O=r,f.style.cursor="",b()},vt=t=>{t.pointerType==="mouse"&&!a&&(d.inside=!1)},xt=t=>{if(t.ctrlKey)return;t.preventDefault();const r=t.deltaMode===1?16:t.deltaMode===2?T:1,o=m(t.deltaX*r,-400,400),n=m(t.deltaY*r,-400,400);p.x+=o,p.y+=n,C.x+=o*9,C.y+=n*9,O=performance.now(),b()},gt=t=>{const r=Le(),n={ArrowLeft:[-r.pitchX,0],ArrowRight:[r.pitchX,0],ArrowUp:[0,-r.pitchY],ArrowDown:[0,r.pitchY]}[t.key];if(n)t.preventDefault(),y.x+=n[0]*Se,y.y+=n[1]*Se,O=performance.now(),b();else if(t.key==="Enter"){const l=dt(E/2,T/2);l>=0&&H.current.onSelect?.(l)}};f.addEventListener("pointerdown",pt),f.addEventListener("pointermove",mt),f.addEventListener("pointerup",de),f.addEventListener("pointercancel",de),f.addEventListener("pointerleave",vt),f.addEventListener("wheel",xt,{passive:!1}),f.addEventListener("keydown",gt);const yt=new Float32Array(j);let K=0,he=0,pe=!0,Z=!0;const X=(t,r,o,n,l,v)=>(r+=(-n*(t-o)-l*r)*v,[t+r*v,r]),wt=t=>{K=0;const r=he?Math.min(.05,(t-he)/1e3):1/60;he=t;const o=H.current;ne&&t-ct>140&&Ut(t);const n=Le();let l=!1;const v=!a&&t-O>2600,L=o.drift&&!S&&v?1:0,B=Math.max(1,Math.ceil(r/(1/120))),u=r/B;for(let w=0;w<B;w++){if(fe+=u,ie+=(L-ie)*Math.min(1,u*.9),a){if(t-a.lastMove>50){const A=Math.exp(-u*14);a.vx*=A,a.vy*=A}}else{const A=Math.exp(-u*Se);y.x*=A,y.y*=A,p.x+=y.x*u,p.y+=y.y*u}const bt=E*.022*ie;p.x+=bt*.8*u,p.y+=bt*.45*u;const At=Math.exp(-u*10);C.x*=At,C.y*=At;const Tt=a?a.vx:y.x+C.x,Dt=a?a.vy:y.y+C.y,me=Math.hypot(Tt,Dt);if(me>25){const A=Math.min(1,u*10);D.x+=(-Tt/me-D.x)*A,D.y+=(-Dt/me-D.y)*A;const J=Math.hypot(D.x,D.y)||1;D.x/=J,D.y/=J}[W,ke]=X(W,ke,S?0:Math.min(1,me/2600),160,15,u);const Ft=t-d.at>6e3,Gt=d.touchUp>d.at-1&&t-d.touchUp>1400,Fe=a||d.inside&&!Ft&&!Gt;ft=!Fe&&!S;const _t=fe,Ht=Fe?d.x:S?E/2:E*(.5+.3*Math.sin(_t*.43)),qt=Fe?d.y:S?T/2:T*(.5+.27*Math.sin(_t*.61+1.1)),ve=230,Lt=S?2*Math.sqrt(ve):2*Math.sqrt(ve)*.42;[c.x,c.vx]=X(c.x,c.vx,Ht,ve,Lt,u),[c.y,c.vy]=X(c.y,c.vy,qt,ve,Lt,u);const Ge=75,St=2*Math.sqrt(Ge)*.8;[h.x,h.vx]=X(h.x,h.vx,c.x,Ge,St,u),[h.y,h.vy]=X(h.y,h.vy,c.y,Ge,St,u);const xe=Math.hypot(c.vx,c.vy);if(xe>40){const A=Math.min(1,u*12);_.x+=(c.vx/xe-_.x)*A,_.y+=(c.vy/xe-_.y)*A;const J=Math.hypot(_.x,_.y)||1;_.x/=J,_.y/=J}[Xe,Pe]=X(Xe,Pe,S?0:Math.min(1,xe/2400)*.42,170,11,u),[$,Ue]=X($,Ue,o.lens?1:0,140,16,u),[Ie,ce]=X(Ie,ce,0,95,9,u),[Ce,le]=X(Ce,le,1,260,9,u)}S&&(h.x=c.x,h.y=c.y);const F=Math.max(1,.5*m(o.lensSize,.05,1.2)*Math.min(E,T)*Math.max(0,$)*Ce),P=h.x-c.x,N=h.y-c.y,Y=Math.hypot(P,N),V=F*1.5;Y>V&&(h.x=c.x+P/Y*V,h.y=c.y+N/Y*V);const Ct=2*R*n.pitchX,Bt=R*n.pitchY;p.x=ge(p.x,Ct),p.y=ge(p.y,Bt);for(let w=0;w<R;w++)ae[w]===2&&re[w]<1&&(re[w]=Math.min(1,re[w]+r*3),l=!0),yt[w]=re[w];const Be=fe-ue.t0,Et=Be<3?Math.exp(-Be*1.5):0;if(l=l||!!a||ie>.001||Math.hypot(y.x,y.y)>.5||Math.hypot(C.x,C.y)>.5||Math.abs(W)+Math.abs(ke)>.001||Math.hypot(c.vx,c.vy)+Math.hypot(h.vx,h.vy)>.05||Math.abs(c.x-(d.inside?d.x:c.x))>.1||Math.abs(Ue)+Math.abs(ce)+Math.abs(le)>.001||Et>0||ft&&$>.01||Math.abs(Pe)>.001,l||Z){const w=m(o.bulge,0,2);e.uniform2f(i.res,E,T),e.uniform1f(i.dpr,se),e.uniform2f(i.pan,p.x,p.y),e.uniform2f(i.card,n.cardW,n.cardH),e.uniform1f(i.gap,n.g),e.uniform1f(i.radius,n.radius),e.uniform1f(i.count,R),e.uniform1f(i.stepX,ut),e.uniform1f(i.atlasAspect,g.width/g.height),e.uniform4fv(i.rect,Te),e.uniform4fv(i.fade,yt),e.uniform3fv(i.bg,Ee(o.background)),e.uniform3fv(i.cardBg,Ee(o.cardColor)),e.uniform2f(i.flowDir,D.x,D.y),e.uniform1f(i.bulge,W*w),e.uniform1f(i.shrink,m(W*w*.07,-.02,.14)),e.uniform1f(i.lens,m($,0,1)),e.uniform2f(i.head,c.x,c.y),e.uniform2f(i.tail,h.x,h.y),e.uniform1f(i.r,F),e.uniform1f(i.tailR,F*.5),e.uniform2f(i.dir,_.x,_.y),e.uniform1f(i.stretch,Math.max(0,Xe)),e.uniform1f(i.mag,Math.max(1,m(o.magnify,1,2.5)+.32*Ie)),e.uniform1f(i.refr,m(o.refraction,0,1.5)),e.uniform1f(i.disp,m(o.dispersion,0,.5)),e.uniform3fv(i.tint,Ee(o.tint)),e.uniform4f(i.ripple,ue.x,ue.y,Math.max(0,Be),Et),e.drawArrays(e.TRIANGLES,0,3),Z=!1}pe&&(l||ne)?K=requestAnimationFrame(wt):he=0},b=()=>{!K&&pe&&(K=requestAnimationFrame(wt))};b(),we.current=()=>{Z=!0,b()};const Rt=new ResizeObserver(()=>{lt(),Z=!0,b()});Rt.observe(f);const Mt=new IntersectionObserver(([t])=>{pe=t.isIntersecting,pe&&(Z=!0,b())});return Mt.observe(f),()=>{we.current=()=>{},cancelAnimationFrame(K),Rt.disconnect(),Mt.disconnect(),f.removeEventListener("pointerdown",pt),f.removeEventListener("pointermove",mt),f.removeEventListener("pointerup",de),f.removeEventListener("pointercancel",de),f.removeEventListener("pointerleave",vt),f.removeEventListener("wheel",xt),f.removeEventListener("keydown",gt),It.forEach(t=>{t.onload=null,t.src=""}),e.deleteTexture(De),e.deleteBuffer(rt),e.deleteVertexArray(ot),e.deleteProgram(k),e.deleteShader(et),e.deleteShader(tt),e.getExtension("WEBGL_lose_context")?.loseContext(),U.remove()}},[Re]),ee.jsx("div",{ref:Je,className:Xt,tabIndex:0,role:"region","aria-roledescription":"carousel","aria-label":kt??`Endless gallery of ${x.length} images. Drag or use the arrow keys to pan.`,style:{position:"relative",overflow:"hidden",touchAction:"none",cursor:"grab",userSelect:"none",WebkitUserSelect:"none",background:ye,...Pt}})}const Ot=["submerged","liquid-orb","katana-slash","agent-face","grass-field","liquid-tank-slider","island-dock","fur-plush","edge-lens","blob-buddy","torn-title","horizon-chart","block-drag","ink-path","hairline-word","metal-flow","odometer","smash-counter","step-wheel","sticker-statement","swap-text","unfold-card","wave-flood","xray-lens","depth-field","emerge","formation-scroll","marquee-preloader"],Wt=Ot.map(x=>`/posters/${x}.webp`),$t={columns:3.6,lens:!0,lensSize:.4,magnify:1.32,dispersion:.18,bulge:1};function Kt(x){return ee.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:ee.jsx(jt,{...$t,...x,images:Wt,label:zt?"Endless gallery of component posters under a glass lens":"透过玻璃透镜查看无限延伸的组件海报",style:{position:"absolute",inset:0}})})}function Qt(){return ee.jsx("div",{className:"spimi-stage",children:ee.jsx(Kt,{})})}export{Qt as default};
