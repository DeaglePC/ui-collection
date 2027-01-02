import{r as v,j as H}from"./client-C42KW-Vk.js";import{s as ot}from"./stage-i18n-CrbE8SK_.js";const it=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,ut=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uText;   // sharp coverage (alpha), mipmapped
uniform sampler2D uHalo;   // blurred coverage (alpha)
uniform sampler2D uCols;   // per pixel column: r = letter lock, g = lock flash
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uTau;
uniform float uScan;
uniform float uBand;
uniform float uMaxLvl;
uniform float uFont;
uniform vec2 uTextY;
uniform vec3 uInk;
uniform vec3 uBg;
uniform vec3 uAccent;
uniform vec3 uPtr;
uniform float uPtrR;
uniform vec4 uRip[4];
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(233.34, 851.73));
  p += dot(p, p + 23.45);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = p * 2.07 + 13.7; a *= 0.5; }
  return s / 0.875;
}

// Bayer 8x8 built from three nested 2x2 matrices (low bits weigh most)
int b2(int x, int y) { return (((x ^ y) & 1) << 1) | (y & 1); }
float bayer(vec2 c) {
  ivec2 p = ivec2(c) & 7;
  int v = 16 * b2(p.x, p.y) + 4 * b2(p.x >> 1, p.y >> 1) + b2(p.x >> 2, p.y >> 2);
  return (float(v) + 0.5) / 64.0;
}

vec2 colAt(float x) {
  return texelFetch(uCols, ivec2(clamp(int(x), 0, int(uRes.x) - 1), 0), 0).rg;
}

// pointer zone + press ripples: how much the signal is knocked out of sync here
float desync(vec2 q) {
  vec2 d = (q - uPtr.xy) / uPtrR;
  float k = uPtr.z * exp(-dot(d, d) * 1.15);
  for (int i = 0; i < 4; i++) {
    vec4 r = uRip[i];
    if (r.w <= 0.0) continue;
    float x = (length(q - r.xy) - r.z) / (uPtrR * 0.42);
    k += r.w * exp(-x * x);
  }
  return clamp(k, 0.0, 1.0);
}

// local lock progress 0..1
float lockAt(vec2 q) {
  // a letter's lock reaches only a little above and below the line, not the whole column
  float oy = max(uTextY.x - q.y, q.y - uTextY.y);
  float L = colAt(q.x).r * (1.0 - smoothstep(0.0, uFont * 0.45, oy));
  float scanned = smoothstep(uScan + uBand, uScan - uBand, q.y);
  // scan alone resolves to a fine dither; only the letter lock (or the final settle) makes it solid
  float p = 0.12 * smoothstep(0.0, 0.35, uTau) + 0.5 * scanned + 0.38 * L + 0.4 * smoothstep(0.88, 1.0, uTau);
  return clamp(p, 0.0, 1.0) * (1.0 - 0.94 * desync(q));
}

void main() {
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float t = uTime;

  // cell size per block: power-of-two grids nest, the level itself is dithered
  float B = exp2(uMaxLvl);
  vec2 blk = floor(fc / B);
  float pb = lockAt((blk + 0.5) * B);
  float lf = pow(1.0 - pb, 1.2) * uMaxLvl;
  float lvl = clamp(floor(lf + bayer(blk)), 0.0, uMaxLvl);
  float cs = exp2(lvl);
  vec2 cell = floor(fc / cs);
  vec2 cc = (cell + 0.5) * cs;

  float pc = lockAt(cc);
  vec2 uvc = cc / uRes;
  float cov = textureLod(uText, uvc, lvl).a;   // mip = coverage averaged over the cell
  float halo = textureLod(uHalo, uvc, 0.0).a;
  float cfl = colAt(cc.x).g;

  // carrier: drifting fbm + interference lines + per-cell static
  vec2 qn = cc / uDpr;
  float n = smoothstep(0.3, 0.8, fbm(qn * 0.0105 + vec2(t * 0.085, -t * 0.03)));
  n += 0.15 * sin(qn.y * 0.085 - t * 3.0);
  n += 0.36 * (hash(cell + floor(t * 12.0)) - 0.5);
  float fy = (cc.y - 0.5 * (uTextY.x + uTextY.y)) / (uRes.y * 0.32);
  n *= 0.6 * (0.42 + 0.58 * exp(-fy * fy));

  // the glyphs show through as chunky blocks early, then take over as the lock rises
  float tx = max(smoothstep(0.06, 0.7, pc), 0.3 * smoothstep(0.04, 0.4, uTau) * (1.0 - desync(cc)));
  float v = mix(n, cov * 1.04, tx);
  v += 0.6 * halo * cfl;
  float sb = (cc.y - uScan) / uBand;
  v += 0.5 * exp(-sb * sb * 2.5) * (0.55 + 0.45 * hash(cell + floor(t * 30.0)));
  float dith = step(bayer(cell), v);

  // native pixel: crisp AA text once locked, sliced sideways while the flash lasts
  float pp = lockAt(fc);
  float fl = colAt(fc.x).g;
  float sliceH = max(2.0, uFont * 0.07);
  float sl = floor(fc.y / sliceH);
  float dx = fl * uFont * 0.11 * (hash(vec2(sl, floor(t * 24.0))) - 0.5) * 2.0 * step(0.4, hash(vec2(sl, 7.3)));
  float covP = textureLod(uText, (fc + vec2(dx, 0.0)) / uRes, 0.0).a;
  float solid = smoothstep(0.84, 0.99, pp);

  // breathing halo grain around the locked glyphs
  float gcs = 2.0 * max(1.0, floor(uDpr + 0.5));
  vec2 gc = floor(fc / gcs);
  float hp = textureLod(uHalo, (gc + 0.5) * gcs / uRes, 0.0).a;
  float breath = 0.07 + 0.19 * vnoise(gc * gcs / uDpr * 0.008 + vec2(t * 0.17, -t * 0.1));
  float grain = step(bayer(gc), hp * hp * breath) * (1.0 - covP);

  float ink = mix(dith, covP, solid);
  ink = max(ink, grain * solid);
  // the flash fades back to ink through the dither too: two tones at every moment
  vec3 inkC = bayer(gc + 3.0) < max(fl, cfl) * 1.3 ? uAccent : uInk;
  outColor = vec4(mix(uBg, inkC, ink), 1.0);
}`;function Ee(o,E){if(!o)return E;let g=o.trim().replace("#","");g.length===3&&(g=g.replace(/./g,U=>U+U));const k=parseInt(g.slice(0,6),16);return g.length<6||Number.isNaN(k)?E:[(k>>16&255)/255,(k>>8&255)/255,(k&255)/255]}const ft=o=>o<=0?0:o>=1?1:o*o*(3-2*o),ht=o=>o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,dt=o=>{const E=Math.sin(o*127.1+311.7)*43758.5453;return E-Math.floor(E)},mt={position:"absolute",width:1,height:1,margin:-1,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",whiteSpace:"nowrap",border:0};function xt({text:o,as:E="h2",fontFamily:g="inherit",fontWeight:k=800,tracking:U=-.02,fit:se=!0,ink:ye="#ecebe8",background:ce="#111113",accent:Re="#1539ff",duration:be=2400,cell:Ae=16,hold:we=2500,loop:ke=!1,interactive:Me=!0,trigger:Be="mount",playKey:V,ref:at,className:lt,style:st}){const Le=v.useRef(null),K=v.useRef(null),Se=v.useRef(null),F=(Array.isArray(o)?o:[o]).map(l=>String(l??"")).filter(l=>l.trim());F.length||F.push(" ");const J=F.join("\0"),T=v.useRef({lines:F,fontFamily:g,fontWeight:k,tracking:U,fit:se,ink:ye,background:ce,accent:Re,duration:be,cell:Ae,hold:we,loop:ke,interactive:Me,trigger:Be});v.useEffect(()=>{T.current={lines:F,fontFamily:g,fontWeight:k,tracking:U,fit:se,ink:ye,background:ce,accent:Re,duration:be,cell:Ae,hold:we,loop:ke,interactive:Me,trigger:Be}});const X=v.useRef(null);v.useImperativeHandle(at,()=>({play:()=>X.current?.play()}),[]),v.useEffect(()=>{const l=Le.current;if(!l)return;const u=document.createElement("canvas");u.setAttribute("aria-hidden","true"),u.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",u.style.fontFamily=T.current.fontFamily,l.prepend(u),K.current=u;const D=matchMedia("(prefers-reduced-motion: reduce)").matches,e=u.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1}),ue=Se.current,De=()=>{ue&&(ue.style.cssText=`position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(28px,12vw,120px);font-weight:${T.current.fontWeight};color:${T.current.ink};background:${T.current.background};`,ue.textContent=T.current.lines[0])};if(!e)return De(),()=>u.remove();const Pe=(t,n)=>{const a=e.createShader(t);return e.shaderSource(a,n),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS)||console.error(e.getShaderInfoLog(a)),a},Ie=Pe(e.VERTEX_SHADER,it),Ue=Pe(e.FRAGMENT_SHADER,ut),M=e.createProgram();if(e.attachShader(M,Ie),e.attachShader(M,Ue),e.linkProgram(M),!e.getProgramParameter(M,e.LINK_STATUS))return console.error(e.getProgramInfoLog(M)),De(),()=>u.remove();e.useProgram(M);const Fe=e.createVertexArray();e.bindVertexArray(Fe);const h=t=>e.getUniformLocation(M,t),d={res:h("uRes"),dpr:h("uDpr"),time:h("uTime"),tau:h("uTau"),scan:h("uScan"),band:h("uBand"),lvl:h("uMaxLvl"),font:h("uFont"),textY:h("uTextY"),ink:h("uInk"),bg:h("uBg"),accent:h("uAccent"),ptr:h("uPtr"),ptrR:h("uPtrR"),rip:h("uRip")},fe=(t,n,a)=>{const f=e.createTexture();return e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,a===e.NEAREST?e.NEAREST:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.uniform1i(h(n),t),f},Xe=fe(0,"uText",e.LINEAR_MIPMAP_LINEAR),Ce=fe(1,"uHalo",e.LINEAR),he=fe(2,"uCols",e.NEAREST),Q=document.createElement("canvas"),P=document.createElement("canvas");let i=1,m=1,R=1,I=64,Ne=0,Ge=1;const qe=new Set;let x=[],de=new Int16Array(1),j=new Uint8Array(4),$=new Float32Array(0),Z=new Float64Array(0),B=0;const ee=()=>{const t=T.current;R=Math.min(devicePixelRatio||1,2),i=Math.max(1,Math.round(l.clientWidth*R)),m=Math.max(1,Math.round(l.clientHeight*R)),(u.width!==i||u.height!==m)&&(u.width=i,u.height=m);const n=t.lines[B%t.lines.length]??"",a=getComputedStyle(u).fontFamily||"sans-serif";Q.width=i,Q.height=m;const f=Q.getContext("2d"),W="letterSpacing"in f,re=(s,p)=>{s.font=`${t.fontWeight} ${p}px ${a}`,W&&(s.letterSpacing=`${t.tracking*p}px`)};if(t.fit){re(f,100);const s=f.measureText(n),p=Math.max(1,s.actualBoundingBoxLeft+s.actualBoundingBoxRight),Y=Math.max(1,s.actualBoundingBoxAscent+s.actualBoundingBoxDescent);I=Math.min(i*.86*100/p,m*.62*100/Y)}else I=(parseFloat(getComputedStyle(l).fontSize)||64)*R;re(f,I);const N=`${t.fontWeight} 100px ${a}`;!qe.has(N)&&document.fonts&&!document.fonts.check(N)&&(qe.add(N),document.fonts.load(N).then(C,()=>{}));const b=f.measureText(n),G=i/2-(b.actualBoundingBoxRight-b.actualBoundingBoxLeft)/2,q=m/2+(b.actualBoundingBoxAscent-b.actualBoundingBoxDescent)/2;Ne=q-b.actualBoundingBoxAscent,Ge=q+b.actualBoundingBoxDescent,f.clearRect(0,0,i,m),f.fillStyle="#fff",f.textBaseline="alphabetic",f.fillText(n,G,q);const z=Array.from(n),c=W?t.tracking*I:0;x=[];let A="";for(const s of z){const p=f.measureText(A).width;if(A+=s,!s.trim())continue;const Y=f.measureText(s).width-c;x.push({x0:G+p,x1:G+p+Y,k:0})}const S=Math.max(1,x.length);x.forEach((s,p)=>{s.k=Math.min(1,Math.max(0,(S>1?p/(S-1):.5)*.72+dt(p*7.31+B*3.7)*.28))}),x.length||x.push({x0:0,x1:i,k:0}),de=new Int16Array(i);for(let s=0;s<i;s++){let p=0,Y=1/0;for(let ae=0;ae<x.length;ae++){const le=x[ae],nt=s<le.x0?le.x0-s:s>le.x1?s-le.x1:0;nt<Y&&(Y=nt,p=ae)}de[s]=p}j=new Uint8Array(i*4),$=new Float32Array(x.length),Z=new Float64Array(x.length).fill(-1e9);const w=.25;P.width=Math.max(1,Math.ceil(i*w)),P.height=Math.max(1,Math.ceil(m*w));const _=P.getContext("2d");re(_,I*w);const tt=P.width+40;_.clearRect(0,0,P.width,P.height),_.fillStyle="#fff",_.shadowColor="#fff",_.shadowBlur=I*w*.22,_.shadowOffsetX=tt,_.textBaseline="alphabetic",_.fillText(n,G*w-tt,q*w),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Xe),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,Q),e.generateMipmap(e.TEXTURE_2D),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,Ce),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,P),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,he),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,i,1,0,e.RGBA,e.UNSIGNED_BYTE,j),e.viewport(0,0,i,m)};let L="wait",y=0,Ye=0;const He=performance.now();let me=He;const r={x:0,y:0,tx:0,ty:0,inside:!1,h:0,v:0,seen:!1},O=[],xe=new Float32Array(16),je=t=>{const n=T.current,a=Math.min(.05,Math.max(0,(t-me)/1e3));me=t;const f=Math.max(300,n.duration)/1e3;D?y=1:L==="decode"?(y=Math.min(1,y+a/f),y>=1&&(L="hold",Ye=t)):L==="hold"?n.loop&&t-Ye>Math.max(0,n.hold)+350&&(L="dissolve"):L==="dissolve"&&(y=Math.max(0,y-a/(f*.5)),y<=0&&(B=(B+1)%n.lines.length,ee(),L="decode"));const W=new Float32Array(x.length);for(let c=0;c<x.length;c++){const A=.2+.56*x[c].k,S=D?1:ft((y-A)/.17);!D&&L==="decode"&&S>=.999&&$[c]<.999&&(Z[c]=t),$[c]=S;const w=(t-Z[c])/1e3;W[c]=w<.7?Math.exp(-w/.11):0}for(let c=0;c<i;c++){const A=de[c];j[c*4]=$[A]*255|0,j[c*4+1]=W[A]*255|0}e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,he),e.texSubImage2D(e.TEXTURE_2D,0,0,0,i,1,e.RGBA,e.UNSIGNED_BYTE,j);const N=140*((n.interactive&&r.inside&&!D?1:0)-r.h)-15*r.v;r.v+=N*a,r.h=Math.min(1.15,Math.max(0,r.h+r.v*a));const b=1-Math.exp(-a*12);r.x+=(r.tx-r.x)*b,r.y+=(r.ty-r.y)*b;const G=Math.max(i,m)*.85;for(;O.length&&(t-O[0].t)/1e3>1.6;)O.shift();xe.fill(0),O.slice(-4).forEach((c,A)=>{const S=(t-c.t)/1e3;xe.set([c.x,c.y,S*G,.95*Math.exp(-S*2.2)],A*4)});const q=ht(Math.min(1,y/.7)),z=m*.07;e.uniform2f(d.res,i,m),e.uniform1f(d.dpr,R),e.uniform1f(d.time,D?0:(t-He)/1e3),e.uniform1f(d.tau,y),e.uniform1f(d.scan,-2*z+q*(m+4*z)),e.uniform1f(d.band,z),e.uniform1f(d.lvl,Math.max(0,Math.min(6,Math.round(Math.log2(Math.max(1,n.cell*R)))))),e.uniform1f(d.font,I),e.uniform2f(d.textY,Ne,Ge),e.uniform3fv(d.ink,Ee(n.ink,[.93,.93,.91])),e.uniform3fv(d.bg,Ee(n.background,[.07,.07,.075])),e.uniform3fv(d.accent,Ee(n.accent,[.08,.13,1])),e.uniform3f(d.ptr,r.x,r.y,r.h),e.uniform1f(d.ptrR,Math.min(240*R,Math.max(60*R,Math.min(i,m)*.27))),e.uniform4fv(d.rip,xe),e.drawArrays(e.TRIANGLES,0,3)};let pe=0,te=!1,$e=!1;const Oe=t=>{je(t),pe=requestAnimationFrame(Oe)},ct=()=>{te||D||ne||(te=!0,me=performance.now(),pe=requestAnimationFrame(Oe))},ve=()=>{te=!1,cancelAnimationFrame(pe)},ge=()=>{ne||te||je(performance.now())},Te=()=>{B!==0&&(B=0,ee()),y=0,Z.fill(-1e9),$.fill(0),L="decode",ge()};let We=!1;const C=()=>{We||ne||(B=B%Math.max(1,T.current.lines.length),ee(),ge())};X.current={play:Te,relayout:C};let ne=!1;const ze=t=>{t.preventDefault(),ne=!0,ve()};u.addEventListener("webglcontextlost",ze),ee(),(D||T.current.trigger==="mount")&&Te(),ge(),document.fonts?.ready.then(C),document.fonts?.addEventListener?.("loadingdone",C);let Ve=!1;const Ke=new IntersectionObserver(([t])=>{$e=t.isIntersecting,$e?(!Ve&&T.current.trigger==="in-view"&&Te(),Ve=!0,ct()):ve()},{threshold:.15});Ke.observe(l);const Je=new ResizeObserver(C);Je.observe(l);const Qe=t=>{const n=u.getBoundingClientRect();return[(t.clientX-n.left)*R,(t.clientY-n.top)*R]},oe=t=>{const[n,a]=Qe(t);r.tx=n,r.ty=a,(!r.seen||!r.inside)&&(r.x=n,r.y=a),r.seen=!0,r.inside=!0},Ze=()=>{r.inside=!1},et=t=>{if(!T.current.interactive)return;const[n,a]=Qe(t);O.push({x:n,y:a,t:performance.now()})};return l.addEventListener("pointermove",oe),l.addEventListener("pointerenter",oe),l.addEventListener("pointerleave",Ze),l.addEventListener("pointerdown",et),()=>{We=!0,X.current=null,ve(),Ke.disconnect(),Je.disconnect(),document.fonts?.removeEventListener?.("loadingdone",C),u.removeEventListener("webglcontextlost",ze),l.removeEventListener("pointermove",oe),l.removeEventListener("pointerenter",oe),l.removeEventListener("pointerleave",Ze),l.removeEventListener("pointerdown",et),e.deleteTexture(Xe),e.deleteTexture(Ce),e.deleteTexture(he),e.deleteVertexArray(Fe),e.deleteProgram(M),e.deleteShader(Ie),e.deleteShader(Ue),e.getExtension("WEBGL_lose_context")?.loseContext(),u.remove(),K.current=null}},[]);const ie=v.useRef(null);v.useEffect(()=>{const l=ie.current!==null&&ie.current!==J;ie.current=J,l&&X.current?.play()},[J]),v.useEffect(()=>{K.current&&(K.current.style.fontFamily=g),X.current?.relayout()},[J,g,k,U,se]);const _e=v.useRef(V);return v.useEffect(()=>{_e.current!==V&&(_e.current=V,X.current?.play())},[V]),H.jsx(E,{ref:Le,className:lt,style:{position:"relative",display:"block",width:"100%",height:"100%",margin:0,overflow:"hidden",background:ce,...st},children:H.jsx("span",{ref:Se,style:mt,children:F.join(" ")})})}const rt={text:[ot?"SIGNAL":"信号",ot?"Decoded":"已解码","SPIMI"],fontFamily:"var(--font-display)",fontWeight:800,tracking:-.035,duration:2400,cell:16,hold:2500,loop:!0,ink:"#ecebe8",background:"#111113",accent:"#1539ff"};function pt(o){const E=typeof o.text=="string"?o.text.split(",").map(g=>g.trim()).filter(Boolean):o.text;return H.jsx("div",{style:{position:"absolute",inset:0,background:"#111113",overflow:"hidden"},children:H.jsx(xt,{...rt,...o,text:E&&E.length?E:rt.text})})}function Tt(){return H.jsx("div",{className:"spimi-stage",children:H.jsx(pt,{})})}export{Tt as default};
