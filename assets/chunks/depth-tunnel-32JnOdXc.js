import{r as N,j as _}from"./client-C42KW-Vk.js";import{s as Rt}from"./stage-i18n-CrbE8SK_.js";import{W as Qt,S as Ft,s as Ie,C as Jt,a6 as ea,L as ta,f as At,p as aa,m as Et,t as oa,E as na,B as Ct,a as sa,a7 as zt,a5 as Le,n as de,a8 as ra,i as It,I as Lt,d as ia,e as Pe,o as la,a9 as ca,F as Pt,l as ua,c as fa,V as Te,z as va,Q as da}from"./three.module-B_dyRva5.js";const ke=.024,pa=.045,Tt=.034,kt=.032,$=4.4,H=26,Q=48,Gt=-1.18,ha=2.3,Dt=`
attribute vec4 aCell;
attribute vec4 aInfo;
uniform float uMirror;
uniform float uFloorY;
uniform float uStretchZ;
varying vec2 vP;
varying vec3 vW;
varying vec3 vRight;
varying vec3 vUp;
varying vec3 vN;
varying vec3 vSideN;
varying float vSide;
varying float vDepth;
varying float vH;
varying vec4 vCell;
varying vec4 vInfo;
void main() {
  vP = position.xy;
  vSide = 1.0 - abs(normal.z);
  vec4 w = instanceMatrix * vec4(position, 1.0);
  vec3 c = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  // speed stretches every plate along the flight axis, the far half a little more
  float dz = w.z - c.z;
  w.z = c.z + dz * (1.0 + uStretchZ * (1.0 + 0.35 * sign(-dz)));
  vH = w.y - uFloorY;
  mat3 m = mat3(instanceMatrix);
  vRight = normalize(m * vec3(1.0, 0.0, 0.0));
  vUp = normalize(m * vec3(0.0, 1.0, 0.0));
  vN = normalize(m * vec3(0.0, 0.0, 1.0));
  vSideN = normalize(m * normal);
  if (uMirror > 0.5) {
    w.y = 2.0 * uFloorY - w.y;
    vRight.y = -vRight.y;
    vUp.y = -vUp.y;
    vN.y = -vN.y;
    vSideN.y = -vSideN.y;
  }
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vDepth = -mv.z;
  vCell = aCell;
  vInfo = aInfo;
  gl_Position = projectionMatrix * mv;
}`,Bt=`
uniform sampler2D uAtlas;
uniform vec2 uHalf;
uniform float uMargin;
uniform float uRadius;
uniform float uBevel;
uniform float uGlass;
uniform float uMirror;
uniform vec3 uBg;
uniform float uFogStart;
uniform float uFogEnd;
uniform float uLift;
varying vec2 vP;
varying vec3 vW;
varying vec3 vRight;
varying vec3 vUp;
varying vec3 vN;
varying vec3 vSideN;
varying float vSide;
varying float vDepth;
varying float vH;
varying vec4 vCell;
varying vec4 vInfo;

float sdRR(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// outward direction of the rounded rect at p
vec2 dirRR(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  vec2 g = (q.x > 0.0 && q.y > 0.0) ? normalize(q) : (q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0));
  return g * vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
}
vec3 img(vec2 q) {
  vec2 ib = uHalf - uMargin;
  vec2 uv = clamp(q / (2.0 * ib) + 0.5, 0.0, 1.0);
  return texture2D(uAtlas, vCell.xy + uv * vCell.zw).rgb;
}
// studio lights seen in reflection: slanted strips beside the corridor and a ceiling wash.
// R changes with the view, so the strips slide across a plate as the camera passes it.
// Each strip is widened by its screen-space rate of change so it never thins below a pixel.
float strip(float x, float c, float w, float fw) {
  float we = sqrt(w * w + fw * fw);
  return exp(-pow((x - c) / we, 2.0)) * (w / we);
}
float env(vec3 R) {
  float az = atan(R.z, abs(R.x)) + R.y * 0.55;
  float fw = fwidth(az) * 1.2;
  float vert = smoothstep(0.9, 0.2, abs(R.y - 0.05));
  float s = strip(az, 0.50, 0.028, fw) + strip(az, 0.66, 0.035, fw) * 0.5 + strip(az, 1.30, 0.03, fw) * 0.6;
  return s * vert + smoothstep(0.5, 1.0, R.y) * 0.12;
}

void main() {
  vec3 V = normalize(cameraPosition - vW);
  float act = vInfo.x;
  float f = smoothstep(uFogStart, uFogEnd, vDepth);
  vec3 col;
  float alpha;

  if (vSide > 0.5) {
    // the plate's cut edge: a bright sliver of glass that flares at grazing angles
    vec3 N = normalize(vSideN);
    float ndv = abs(dot(N, V));
    float e = env(reflect(-V, N));
    vec3 edge = uBg * 2.2 + uLift * 3.0;
    col = mix(edge, vec3(1.0), (0.10 + 0.35 * pow(1.0 - ndv, 2.0) + 0.6 * e) * uGlass);
    col = mix(edge * 1.4, col, uGlass);
    alpha = mix(0.92, 0.85, uGlass) * vInfo.y;
  } else {
    float d = sdRR(vP, uHalf, uRadius);
    float aa = max(fwidth(d), 1e-4);
    float cov = clamp(0.5 - d / aa, 0.0, 1.0);
    if (cov <= 0.0) discard;

    vec2 g = dirRR(vP, uHalf, uRadius);
    float t = clamp(-d / uBevel, 0.0, 1.0);
    float s = 1.0 - t;
    float slope = s * sqrt(s) * uGlass; // rounded bevel: steep at the rim, flat inside

    vec3 F = vN;
    if (dot(F, V) < 0.0) F = -F;
    vec3 nl = normalize(vec3(g * slope * 1.4, 1.0));
    vec3 N = normalize(vRight * nl.x + vUp * nl.y + F * nl.z);

    // refraction through the bevel: the rim pulls the image outward and splits it
    float k = uBevel * 1.1 * slope * slope;
    vec2 qG = vP - g * k;
    vec3 im = vec3(img(vP - g * k * 1.22).r, img(qG).g, img(vP - g * k * 0.80).b);
    float di = sdRR(qG, uHalf - uMargin, max(uRadius - uMargin, 0.004));
    float aai = max(fwidth(di), 1e-4);
    float imask = clamp(0.5 - di / aai, 0.0, 1.0);

    float lum = dot(im, vec3(0.2126, 0.7152, 0.0722));
    im = mix(vec3(lum), im, mix(0.7, 1.0, act)) * mix(0.62, 1.0, act);
    // the print sits under the glass: a soft contact shadow along its edge
    im *= mix(1.0, 0.8, smoothstep(-0.025, 0.0, di) * uGlass);

    vec3 glassBody = uBg * 1.5 + uLift;
    col = mix(glassBody, im, imask);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fr = pow(1.0 - ndv, 4.0);
    float e = env(reflect(-V, N));
    // top bevel catches light, bottom bevel falls into shade
    float shade = dot(nl.xy, vec2(0.2, 0.95)) * slope;
    float rim = exp(d / (aa * 1.3)); // hairline at the very edge
    float spec = e * (0.07 + 0.75 * slope) + fr * 0.35 + rim * 0.22 + max(shade, 0.0) * 0.12;
    col = col * (1.0 + min(shade, 0.0) * 0.7 * uGlass) + spec * uGlass * mix(0.6, 1.0, act);
    alpha = cov * mix(mix(0.5, 1.0, 1.0 - uGlass), 1.0, imask) * vInfo.y;
  }

  if (uMirror > 0.5) alpha *= 0.085 * exp(-vH * 1.1);
  col = mix(col, uBg, f);
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}`,ma=`
varying vec3 vW;
varying float vDepth;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mv = viewMatrix * w;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,ga=`
uniform vec3 uBg;
uniform float uSpacing;
uniform float uSpread;
uniform float uSpeed;
uniform float uFogStart;
uniform float uFogEnd;
uniform float uAmp;
varying vec3 vW;
varying float vDepth;
float line(float v, float w) {
  float fw = max(fwidth(v), 1e-5);
  float dd = abs(fract(v + 0.5) - 0.5);
  return clamp(1.0 - dd / (fw * w), 0.0, 1.0) * (1.0 - smoothstep(0.12, 0.45, fw));
}
void main() {
  // hairline grid: cross lines once per frame, rails under each wall and a faint centre pair
  float cross = line(vW.z / uSpacing, 1.0);
  float ax = abs(vW.x);
  float fx = max(fwidth(ax), 1e-5);
  float rail = clamp(1.0 - abs(ax - uSpread * 1.18) / fx, 0.0, 1.0)
             + 0.45 * clamp(1.0 - abs(ax - uSpread * 0.42) / fx, 0.0, 1.0);
  // dashes on the rails that lengthen into streaks with speed
  float dash = smoothstep(0.0, 0.08, fract(vW.z * 0.35)) * step(fract(vW.z * 0.35), mix(0.18, 0.96, uSpeed));
  float a = cross * 0.035 + rail * (0.05 + 0.2 * dash * (0.3 + 0.7 * uSpeed));
  float near = smoothstep(0.4, 2.6, vDepth);
  float f = smoothstep(uFogStart, uFogEnd, vDepth);
  // hairlines lighter than a dark background, darker than a light one
  vec3 ink = dot(uBg, vec3(0.2126, 0.7152, 0.0722)) > 0.25 ? vec3(0.0) : vec3(1.0);
  vec3 col = mix(uBg, ink, 0.55);
  gl_FragColor = vec4(col, a * near * (1.0 - f) * uAmp);
  #include <colorspace_fragment>
}`,xa=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,wa=`
uniform sampler2D tScene;
uniform vec2 uC;
uniform float uAmt;
uniform float uAsp;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 col;
  if (uAmt < 0.002) {
    col = texture2D(tScene, vUv).rgb;
  } else {
    // radial streak toward the vanishing point, longer and more split toward the screen edges
    vec2 d = vUv - uC;
    float L = length(d * vec2(uAsp, 1.0));
    float k = uAmt * 0.09 * smoothstep(0.06, 0.8, L);
    float ca = uAmt * 0.018 * L * L;
    float j = hash(gl_FragCoord.xy) / 12.0;
    vec3 acc = vec3(0.0);
    float ws = 0.0;
    for (int i = 0; i < 12; i++) {
      float f = float(i) / 12.0 + j;
      float sc = 1.0 - k * f;
      float w = 1.0 - 0.7 * f;
      acc.r += texture2D(tScene, uC + d * sc * (1.0 + ca)).r * w;
      acc.g += texture2D(tScene, uC + d * sc).g * w;
      acc.b += texture2D(tScene, uC + d * sc * (1.0 - ca)).b * w;
      ws += w;
    }
    col = acc / ws;
  }
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`,D=(n,c)=>{const u=Math.sin(n*12.9898+c*78.233)*43758.5453;return u-Math.floor(u)},Ge=(n,c)=>(n%c+c)%c,De=(n,c,u)=>{const b=Math.min(1,Math.max(0,(u-n)/(c-n)));return b*b*(3-2*b)};function ya(n,c){const u=n%2===0?-1:1,b=D(n,1);return n%7===4?{x:u*c*(.5+.08*b),y:.42+.2*D(n,3),ry:-u*(.12+.1*b),rx:-.04,rz:u*.02}:{x:u*c*(.94+.12*b),y:(D(n,2)-.5)*.4+(n%4===2?.95:n%4===0?-.12:.1),ry:-u*(n%3===1?.6+.16*D(n,4):1.1+.2*D(n,4)),rx:(D(n,5)-.5)*.06,rz:(D(n,6)-.5)*.05}}function Ma({images:n,root:c,progress:u,spacing:b=1.7,spread:Be=1.9,fog:Ue=.45,speed:qe=.35,surge:We=0,stretch:He=1,loop:Ne=!0,background:pe="#111113",glass:_e=!0,aspect:he=16/11,interactive:J=!0,onActiveChange:Ye,label:qt,className:Wt,style:Ht}){const Oe=N.useRef(null),h=N.useRef({root:c,progress:u,spacing:b,spread:Be,fog:Ue,speed:qe,surge:We,stretch:He,loop:Ne,background:pe,glass:_e,interactive:J,onActiveChange:Ye}),me=N.useRef(()=>{});N.useEffect(()=>{h.current={root:c,progress:u,spacing:b,spread:Be,fog:Ue,speed:qe,surge:We,stretch:He,loop:Ne,background:pe,glass:_e,interactive:J,onActiveChange:Ye},me.current()});const ge=n.join(`
`);return N.useEffect(()=>{const r=Oe.current;if(!r)return;const xe=ge?ge.split(`
`):[];if(!xe.length)return;const B=matchMedia("(prefers-reduced-motion: reduce)").matches;let v;try{v=new Qt({antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{return}v.outputColorSpace=Ft;const we=v.domElement;we.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",r.appendChild(we);const R=new Ie(h.current.background);v.setClearColor(R,1);const p=xe.length,je=p%2?p*2:p,ee=Math.min(4096,v.capabilities.maxTextureSize);let f=720,d=Math.round(f/he),m=Math.max(1,Math.round(Math.sqrt(p*d/f))),ye=Math.ceil(p/m);const Ve=Math.min(1,ee/(m*f),ee/(ye*d));f=Math.floor(f*Ve),d=Math.floor(d*Ve),m*f>ee&&(m=Math.floor(ee/f)),ye=Math.ceil(p/m);const te=6,F=document.createElement("canvas");F.width=m*f,F.height=ye*d;const Me=F.getContext("2d"),Nt=new Ie(h.current.background).lerp(new Ie("#ffffff"),.07);for(let t=0;t<p;t++)Me.fillStyle=`#${Nt.getHexString()}`,Me.fillRect(t%m*f,Math.floor(t/m)*d,f,d);const A=new Jt(F);A.colorSpace=Ft,A.anisotropy=v.capabilities.getMaxAnisotropy(),A.minFilter=ea,A.magFilter=ta,A.generateMipmaps=!0;const _t=Array.from({length:p},(t,o)=>{const a=o%m,s=Math.floor(o/m);return[(a*f+te)/F.width,1-(s*d+d-te)/F.height,(f-2*te)/F.width,(d-2*te)/F.height]});let ae=!1,Xe=0;const Yt=xe.map((t,o)=>{const a=new Image;return a.crossOrigin="anonymous",a.decoding="async",a.onload=()=>{const s=Math.max(f/a.naturalWidth,d/a.naturalHeight),g=f/s,y=d/s;Me.drawImage(a,(a.naturalWidth-g)/2,(a.naturalHeight-y)/2,g,y,o%m*f,Math.floor(o/m)*d,f,d),ae=!0,k()},a.src=t,a}),Ze=new At,x=new aa(50,1,.05,80);x.rotation.order="YXZ";const be=new Et(he/2+ke,.5+ke),S=new oa;{const t=be.x,o=be.y,a=Tt;S.moveTo(-t+a,-o),S.lineTo(t-a,-o),S.absarc(t-a,-o+a,a,-Math.PI/2,0,!1),S.lineTo(t,o-a),S.absarc(t-a,o-a,a,0,Math.PI/2,!1),S.lineTo(-t+a,o),S.absarc(-t+a,o-a,a,Math.PI/2,Math.PI,!1),S.lineTo(-t,-o+a),S.absarc(-t+a,-o+a,a,Math.PI,Math.PI*1.5,!1)}const oe=new na(S,{depth:kt,bevelEnabled:!1,curveSegments:5});oe.translate(0,0,-kt);const U=new Ct;{const t=[...oe.groups].sort((o,a)=>(a.materialIndex??0)-(o.materialIndex??0));for(const o of["position","normal"]){const a=oe.getAttribute(o),s=new Float32Array(a.count*3);let g=0;for(const y of t){const W=a.array.subarray(y.start*3,(y.start+y.count)*3);s.set(W,g),g+=W.length}U.setAttribute(o,new sa(s,3))}oe.dispose()}const ne=new zt(new Float32Array(Q*4),4),se=new zt(new Float32Array(Q*4),4);ne.setUsage(Le),se.setUsage(Le),U.setAttribute("aCell",ne),U.setAttribute("aInfo",se);const w={uAtlas:{value:A},uHalf:{value:be},uMargin:{value:ke},uRadius:{value:Tt},uBevel:{value:pa},uGlass:{value:h.current.glass?1:0},uBg:{value:R.clone()},uFogStart:{value:2},uFogEnd:{value:20},uFloorY:{value:Gt},uStretchZ:{value:0},uLift:{value:.012}},Ke=new de({uniforms:{...w,uMirror:{value:0}},vertexShader:Dt,fragmentShader:Bt,transparent:!0,depthWrite:!0,side:ra}),$e=new de({uniforms:{...w,uMirror:{value:1}},vertexShader:Dt,fragmentShader:Bt,transparent:!0,depthWrite:!1,side:It}),E=new Lt(U,Ke,Q);E.instanceMatrix.setUsage(Le),E.frustumCulled=!1,E.renderOrder=2;const Y=new Lt(U,$e,Q);Y.instanceMatrix=E.instanceMatrix,Y.frustumCulled=!1,Y.renderOrder=0;const re=new ia(40,H+14);re.rotateX(-Math.PI/2);const I=new de({uniforms:{uBg:w.uBg,uFogStart:w.uFogStart,uFogEnd:w.uFogEnd,uSpacing:{value:1},uSpread:{value:1},uSpeed:{value:0},uAmp:{value:1}},vertexShader:ma,fragmentShader:ga,transparent:!0,depthWrite:!1}),O=new Pe(re,I);O.position.y=Gt,O.frustumCulled=!1,O.renderOrder=1;const ie=I.clone();ie.uniforms={...I.uniforms,uAmp:{value:.32}},ie.side=It;const j=new Pe(re,ie);j.position.y=ha,j.frustumCulled=!1,j.renderOrder=1,Ze.add(Y,O,j,E);const le=new la(1,1,{samples:4,type:ca,depthBuffer:!0}),ce=new Ct;ce.setAttribute("position",new Pt([-1,-1,0,3,-1,0,-1,3,0],3)),ce.setAttribute("uv",new Pt([0,0,2,0,0,2],2));const V=new de({uniforms:{tScene:{value:le.texture},uC:{value:new Et(.5,.5)},uAmt:{value:0},uAsp:{value:1}},vertexShader:xa,fragmentShader:wa,depthTest:!1,depthWrite:!1}),Qe=new Pe(ce,V);Qe.frustumCulled=!1;const Je=new At;Je.add(Qe);const Ot=new ua(-1,1,1,-1,0,1);let q=1,C=1;const et=()=>{const t=r.getBoundingClientRect();q=Math.max(1,t.width),C=Math.max(1,t.height);const o=Math.min(2,devicePixelRatio||1,Math.sqrt(24e5/(q*C)));v.setPixelRatio(o),v.setSize(q,C,!1),le.setSize(Math.round(q*o),Math.round(C*o));const a=q/C;x.aspect=a,x.fov=Math.max(50,2*Math.atan(Math.tan(32*Math.PI/180)/a)*180/Math.PI),x.updateProjectionMatrix(),V.uniforms.uAsp.value=a};et();const e={pos:0,vel:0,offset:0,fling:0,auto:0,autoT:0,base:0,lastRaw:null,fx:0,sx:0,sy:0,svx:0,svy:0,px:0,py:0,lastPointer:-1e9,lastInput:-1e9,glass:h.current.glass?1:0,active:-1,time:0};let i=null;const jt=()=>{const t=h.current;if(t.progress!==void 0&&t.progress!==null)return Math.min(1,Math.max(0,t.progress));const o=t.root?.current;if(o){const s=o.scrollHeight-o.clientHeight;return s>0?o.scrollTop/s:0}const a=document.documentElement.scrollHeight-innerHeight;return a>0?scrollY/a:0},tt=()=>h.current.loop?je:Math.max(0,p-1),Se=()=>e.base+e.offset,L=()=>{e.lastInput=performance.now(),k()},at=t=>{!h.current.interactive||i||t.button>0||(i={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),v:0},e.fling=0,r.setPointerCapture(t.pointerId),r.style.cursor="grabbing",L())},ot=t=>{const o=r.getBoundingClientRect();if(e.px=(t.clientX-o.left)/o.width*2-1,e.py=(t.clientY-o.top)/o.height*2-1,e.lastPointer=performance.now(),!i||i.id!==t.pointerId){L();return}const a=performance.now(),s=(-(t.clientY-i.y)-.6*(t.clientX-i.x))/(Math.min(q,C)*.34);e.offset+=s;const g=Math.max(1,a-i.t)/1e3;i.v=i.v*.6+s/g*.4,i.x=t.clientX,i.y=t.clientY,i.t=a,L()},ue=t=>{!i||i.id!==t.pointerId||(e.fling=performance.now()-i.t<80?Math.max(-14,Math.min(14,i.v)):0,i=null,r.style.cursor="",L())},nt=t=>{const o=h.current;if(!o.interactive)return;if(o.progress===void 0||o.progress===null){const s=o.root?.current;if(s?s.scrollHeight>s.clientHeight+1:document.documentElement.scrollHeight>innerHeight+1){L();return}}t.preventDefault();const a=t.deltaMode===1?16:t.deltaMode===2?C:1;e.offset+=(t.deltaY+t.deltaX)*a/(C*.9),L()},st=t=>{if(!h.current.interactive)return;const o=t.key==="ArrowDown"||t.key==="ArrowRight"||t.key==="PageDown"?1:t.key==="ArrowUp"||t.key==="ArrowLeft"||t.key==="PageUp"?-1:0;if(!o)return;t.preventDefault();const a=Se();e.offset+=Math.round(a)+o-a,e.fling=0,L()},rt=()=>{e.lastPointer=-1e9};r.addEventListener("pointerdown",at),r.addEventListener("pointermove",ot),r.addEventListener("pointerup",ue),r.addEventListener("pointercancel",ue),r.addEventListener("pointerleave",rt),r.addEventListener("wheel",nt,{passive:!1}),r.addEventListener("keydown",st);const it=h.current.root?.current??window,lt=()=>k();it.addEventListener("scroll",lt,{passive:!0});const ct=new fa,ut=new da,ft=new va(0,0,0,"YXZ"),vt=new Te,Vt=new Te(1,1,1),Re=new Te,P=[];let T=0,X=0,fe=!0,dt=!0;const pt=t=>{T=0;const o=X?Math.min(.05,(t-X)/1e3):1/60;X=t,e.time+=o;const a=h.current,s=Math.max(.6,a.spacing),g=jt()*tt();e.lastRaw===null&&(e.lastRaw=g);let y=g-e.lastRaw;e.lastRaw=g;const W=tt();a.loop&&W>0&&(y-=Math.round(y/W)*W),Math.abs(y)>1e-6&&(e.lastInput=t),e.base+=y;const Z=!B&&!i&&a.speed!==0&&t-e.lastInput>1500;Z?e.autoT+=o:e.autoT=0,e.auto+=((Z?a.speed:0)-e.auto)*(1-Math.exp(-o*(Z?1.2:8)));let gt=0;if(Z&&a.surge>0&&e.autoT>2.2){const M=(e.autoT-2.2)%Math.max(a.surge,2.4);M<1.9&&(gt=Math.sign(a.speed)*4.2*Math.sin(Math.PI*M/1.9)**2)}if(e.offset+=(e.auto+gt)*o,!i&&e.fling&&(e.offset+=e.fling*o,e.fling*=Math.exp(-o*3.2),Math.abs(e.fling)<.01&&(e.fling=0)),!a.loop){const l=Math.min(p-1,Math.max(0,Se()));e.offset=l-e.base}const ve=Se();if(dt&&(e.pos=ve,dt=!1),B)e.pos+=(ve-e.pos)*(1-Math.exp(-o*5)),e.vel=0;else{const M=2*Math.sqrt(40)*.84,K=Math.ceil(o/(1/120)),z=o/K;for(let G=0;G<K;G++)e.vel+=(40*(ve-e.pos)-M*e.vel)*z,e.pos+=e.vel*z}const Xt=Math.abs(e.vel)*s,xt=B?0:De(1,9,Xt)*Math.max(0,a.stretch);e.fx+=(xt-e.fx)*(1-Math.exp(-o*(xt>e.fx?10:3.5)));const wt=t-e.lastPointer<1500,yt=B?0:wt?e.px:.55*Math.sin(e.time*.23),Mt=B?0:wt?e.py:.4*Math.sin(e.time*.31+1.2),Fe=9,bt=2*Math.sqrt(Fe);e.svx+=(Fe*(yt-e.sx)-bt*e.svx)*o,e.svy+=(Fe*(Mt-e.sy)-bt*e.svy)*o,e.sx+=e.svx*o,e.sy+=e.svy*o,e.glass+=((a.glass?1:0)-e.glass)*(1-Math.exp(-o*6));const Ae=-e.pos*s+$;x.position.set(e.sx*.22,.2-e.sy*.12,Ae),x.rotation.set(-.075+e.sy*.05,-e.sx*.075,-e.sx*.022-e.svx*.01),x.updateMatrixWorld(),P.length=0;let Ee=Math.ceil(e.pos-($+1.8)/s),Ce=Math.floor(e.pos+(H-$)/s);a.loop||(Ee=Math.max(0,Ee),Ce=Math.min(p-1,Ce));for(let l=Ee;l<=Ce&&P.length<Q;l++)P.push({k:l,ahead:$+(l-e.pos)*s});P.sort((l,M)=>M.ahead-l.ahead);for(let l=0;l<P.length;l++){const{k:M,ahead:K}=P[l],z=ya(Ge(M,je),a.spread);ft.set(z.rx,z.ry,z.rz,"YXZ"),ut.setFromEuler(ft),vt.set(z.x,z.y,-M*s),ct.compose(vt,ut,Vt),E.setMatrixAt(l,ct);const G=_t[Ge(M,p)];ne.setXYZW(l,G[0],G[1],G[2],G[3]);const Kt=Math.exp(-(((M-e.pos)/.75)**2)),$t=(1-De(H-4,H,K))*De(-1.6,.4,K);se.setXYZW(l,Kt,$t,0,0)}E.count=Y.count=P.length,E.instanceMatrix.needsUpdate=!0,ne.needsUpdate=!0,se.needsUpdate=!0;const ze=Ge(Math.round(e.pos),p);ze!==e.active&&(e.active=ze,a.onActiveChange?.(ze)),R.set(a.background),v.setClearColor(R,1),w.uBg.value.copy(R),w.uLift.value=R.r+R.g+R.b>1.2?-.03:.012,w.uGlass.value=e.glass;const St=Math.min(1,Math.max(0,a.fog));w.uFogEnd.value=H*(1.15-.72*St),w.uFogStart.value=$*(1.2-.6*St),w.uStretchZ.value=e.fx*.65,I.uniforms.uSpacing.value=s,I.uniforms.uSpread.value=a.spread,I.uniforms.uSpeed.value=Math.min(1,e.fx),O.position.z=j.position.z=Ae-(H+14)/2+5,Re.set(x.position.x,x.position.y,Ae-1e3).project(x),V.uniforms.uC.value.set(Re.x*.5+.5,Re.y*.5+.5),V.uniforms.uAmt.value=e.fx,ae&&t-Xe>120&&(A.needsUpdate=!0,ae=!1,Xe=t),v.setRenderTarget(le),v.render(Ze,x),v.setRenderTarget(null),v.render(Je,Ot);const Zt=!i&&!Z&&e.fling===0&&Math.abs(ve-e.pos)<1e-4&&Math.abs(e.vel)<1e-4&&e.fx<.001&&Math.abs(e.svx)+Math.abs(e.svy)<1e-4&&Math.abs(yt-e.sx)+Math.abs(Mt-e.sy)<1e-4&&Math.abs(e.glass-(a.glass?1:0))<.001&&!ae;fe&&(!B||!Zt)?T=requestAnimationFrame(pt):X=0},k=()=>{!T&&fe&&(T=requestAnimationFrame(pt))};k(),me.current=k;const ht=new ResizeObserver(()=>{et(),k()});ht.observe(r);const mt=new IntersectionObserver(([t])=>{fe=t.isIntersecting,fe?k():(cancelAnimationFrame(T),T=0,X=0)});return mt.observe(r),()=>{me.current=()=>{},cancelAnimationFrame(T),ht.disconnect(),mt.disconnect(),r.removeEventListener("pointerdown",at),r.removeEventListener("pointermove",ot),r.removeEventListener("pointerup",ue),r.removeEventListener("pointercancel",ue),r.removeEventListener("pointerleave",rt),r.removeEventListener("wheel",nt),r.removeEventListener("keydown",st),it.removeEventListener("scroll",lt),Yt.forEach(t=>{t.onload=null}),U.dispose(),re.dispose(),ce.dispose(),Ke.dispose(),$e.dispose(),I.dispose(),ie.dispose(),V.dispose(),A.dispose(),le.dispose(),v.dispose(),v.forceContextLoss(),we.remove()}},[ge,he]),_.jsx("div",{ref:Oe,className:Wt,tabIndex:J?0:void 0,role:"region","aria-roledescription":"carousel","aria-label":qt??`${Rt?"Gallery corridor, ":"画廊长廊，共 "}${n.length}${Rt?" images":" 张图片"}`,style:{position:"relative",overflow:"hidden",background:pe,touchAction:u===void 0?"pan-y":"none",cursor:J?"grab":void 0,outline:"none",...Ht}})}const ba=["katana-slash","fur-plush","block-drag","grass-field","edge-lens","blob-buddy","wave-flood","unfold-card","agent-face","torn-title","horizon-chart","submerged","smash-counter","metal-flow"],Sa=ba.map(n=>`/posters/${n}.webp`),Ut={speed:.35,surge:6,stretch:1,fog:.45,spread:1.9,glass:!0,background:"#111113"};function Ra(n){const c=N.useRef(null),u=n.background??Ut.background;return _.jsx("div",{ref:c,style:{position:"absolute",inset:0,overflowY:"auto",background:u,scrollbarWidth:"none",containerType:"size"},children:_.jsx("div",{style:{height:"900cqh"},children:_.jsx(Ma,{...Ut,...n,images:Sa,root:c,style:{position:"sticky",top:0,width:"100%",height:"100cqh"}})})})}function Ca(){return _.jsx("div",{className:"spimi-stage",children:_.jsx(Ra,{})})}export{Ca as default};
