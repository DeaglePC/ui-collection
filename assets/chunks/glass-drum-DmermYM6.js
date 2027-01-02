import{r as O,j as X}from"./client-C42KW-Vk.js";import{s as mt}from"./stage-i18n-CrbE8SK_.js";import{W as Dt,S as we,C as Pt,a6 as Vt,L as It,d as gt,aa as Wt,a7 as Me,n as xt,Y as jt,e as bt,f as yt,p as Ut,o as _t,s as Ce,l as Ht,V as Ot}from"./three.module-B_dyRva5.js";const wt=Math.PI/180,le=Math.PI*2,h=(B,ie,Q)=>Math.min(Q,Math.max(ie,B)),Xt=`
attribute float aSlot;
attribute float aCell;
attribute float aAspect;
uniform float uTheta;
uniform float uPitch;
uniform float uW;     // card arc, radians (radius 1)
uniform float uH;     // card height
uniform float uVel;   // -1..1
varying vec2 vUv;
varying float vCell;
varying float vAspect;
varying float vFace;
varying float vSheen;
void main() {
  vUv = uv;
  vCell = aCell;
  vAspect = aAspect;
  float stretch = 1.0 + 0.07 * abs(uVel);
  float ang = aSlot * uPitch + uTheta + position.x * uW * stretch;
  vec3 wp = vec3(sin(ang), position.y * uH, cos(ang));
  vec4 mv = modelViewMatrix * vec4(wp, 1.0);
  vec3 vn = normalize(normalMatrix * vec3(sin(ang), 0.0, cos(ang)));
  vec3 vd = normalize(-mv.xyz);
  vFace = dot(vn, vd);
  // a key light up and to the left: a soft sheen slides over each card as it turns
  vec3 L = normalize(vec3(-0.55, 0.45, 0.7));
  vSheen = pow(max(dot(vn, normalize(L + vd)), 0.0), 18.0);
  gl_Position = projectionMatrix * mv;
}`,Yt=`
uniform sampler2D uAtlas;
uniform vec2 uAtlasSize;
uniform float uCols;
uniform float uCellS;
uniform float uCellP;
uniform float uGut;
uniform float uAspect;  // card w / h
uniform float uCorner;  // share of the height
uniform float uVel;
varying vec2 vUv;
varying float vCell;
varying float vAspect;
varying float vFace;
varying float vSheen;
vec2 cellUv(vec2 uv) {
  uv = clamp(uv, 0.0, 1.0);
  vec2 o = vec2(mod(vCell, uCols), floor(vCell / uCols + 1e-3)) * uCellP + uGut;
  return (o + vec2(uv.x, 1.0 - uv.y) * uCellS) / uAtlasSize;
}
vec3 tex(vec2 uv) { return texture2D(uAtlas, cellUv(uv)).rgb; }
void main() {
  vec2 hb = vec2(uAspect, 1.0) * 0.5;
  vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 dd = abs(q) - hb + uCorner;
  float sd = length(max(dd, 0.0)) + min(max(dd.x, dd.y), 0.0) - uCorner;
  float aa = max(fwidth(sd), 1e-5);
  float alpha = clamp(0.5 - sd / aa, 0.0, 1.0);
  if (alpha <= 0.001) discard;
  float rim = 1.0 - smoothstep(0.0, 2.5 * aa, -sd);
  if (!gl_FrontFacing) {
    // the back of a card: plain card stock with only a faint, blurred glow of its image
    vec3 glow = texture2D(uAtlas, cellUv(vec2(0.5)), 6.0).rgb;
    vec3 back = vec3(0.0103, 0.0103, 0.013) + glow * 0.02 + rim * 0.006;
    gl_FragColor = vec4(back * mix(1.0, 0.6, smoothstep(0.0, 0.9, -vFace)), alpha);
    return;
  }
  vec2 uv = vUv;
  // cover-fit the image into the card
  vec2 s = vAspect > uAspect ? vec2(uAspect / vAspect, 1.0) : vec2(1.0, vAspect / uAspect);
  uv = 0.5 + (uv - 0.5) * s;
  // speed smears the print sideways and splits red from blue
  float o = uVel * 0.016;
  vec3 c;
  c.r = tex(uv - vec2(o, 0.0)).r;
  c.g = tex(uv).g;
  c.b = tex(uv + vec2(o, 0.0)).b;
  c = mix(c, (tex(uv - vec2(o * 2.2, 0.0)) + tex(uv + vec2(o * 2.2, 0.0))) * 0.5, 0.35 * abs(uVel));
  c *= mix(0.2, 1.0, smoothstep(0.05, 0.95, vFace));
  c += vSheen * 0.07;
  // a hairline of light on the card edge
  c += 0.05 * rim * smoothstep(0.2, 0.9, vFace);
  gl_FragColor = vec4(c, alpha);
}`,Kt=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,$t=`
uniform sampler2D tScene;
uniform vec2 uRes;
uniform vec2 uC;       // centre
uniform vec2 uB;       // half size
uniform float uR;      // corner radius
uniform float uLean;
uniform float uBevel;
uniform float uRefr;
uniform float uDisp;
uniform float uMag;
uniform vec3 uTint;
uniform float uVis;
uniform float uWob;
uniform float uTime;
uniform float uDpr;
uniform vec3 uBg;
uniform float uHasBg;

vec4 scene(vec2 px) {
  vec2 h = 0.5 / uRes;
  return texture2D(tScene, clamp(px / uRes, h, 1.0 - h));
}
// rounded box with squircle corners, plus a liquid ripple on the outline
float sdGlass(vec2 p) {
  vec2 q = abs(p) - uB + uR;
  vec2 m = max(q, 0.0);
  float l = pow(pow(m.x, 4.0) + pow(m.y, 4.0), 0.25);
  float d = l + min(max(q.x, q.y), 0.0) - uR;
  float a = atan(p.y, p.x + 1e-3);
  return d + uWob * (0.6 * sin(a * 3.0 + uTime * 6.3) + 0.4 * sin(a * 5.0 - uTime * 8.7));
}
vec2 toGlass(vec2 rel, float cs, float sn) { return vec2(cs * rel.x + sn * rel.y, -sn * rel.x + cs * rel.y); }
vec2 toScreen(vec2 q, float cs, float sn) { return uC + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y); }

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec4 base = scene(frag);
  vec4 outc = base;
  vec2 rel = frag - uC;
  // the slab and its shadow live in a box around the centre; skip everything else
  vec2 reach = uB * 1.3 + vec2(0.0, 0.8 * uB.y);
  if (uVis > 0.001 && abs(rel.x) < reach.x && abs(rel.y) < reach.y) {
    float cs = cos(uLean);
    float sn = sin(uLean);
    vec2 p = toGlass(rel, cs, sn);
    float sd = sdGlass(p);
    // drop shadow straight down, plus a tight contact shade at the outline
    float soft = 0.26 * uB.y;
    float sdS = sdGlass(toGlass(rel + vec2(0.0, 0.1 * uB.y), cs, sn));
    float sh = (1.0 - smoothstep(-soft, soft * 1.6, sdS)) * 0.55;
    sh += (1.0 - smoothstep(0.0, 0.06 * uB.y, sd)) * 0.18;
    sh = clamp(sh, 0.0, 0.8) * uVis;
    outc = vec4(base.rgb * (1.0 - sh), sh + base.a * (1.0 - sh));
    float mask = clamp(0.5 - sd, 0.0, 1.0);
    if (mask > 0.0) {
      // height field: flat top, quarter-round bevel; its slope tilts the normal
      vec2 e = vec2(1.0, 0.0);
      vec2 g = vec2(sdGlass(p + e.xy) - sdGlass(p - e.xy), sdGlass(p + e.yx) - sdGlass(p - e.yx));
      vec2 inward = -g / max(length(g), 1e-5);
      float d = max(-sd, 0.0);
      float t = clamp(d / uBevel, 0.0, 1.0);
      float u = 1.0 - t;
      float h = sqrt(max(1.0 - u * u, 0.0));
      float slope = u / max(h, 0.16);
      vec3 n = normalize(vec3(-inward * slope, 1.0));
      // refraction (index 1.5) through a convex rim: the bevel squeezes the content
      // beneath it toward the middle, so the glass stays clear up to its edge
      vec3 T = refract(vec3(0.0, 0.0, -1.0), n, 0.6667);
      vec2 bend = T.xy / max(-T.z, 0.3) * uBevel * (0.5 + 0.9 * h) * uRefr;
      float mag = 1.0 + (uMag - 1.0) * uRefr;
      float k = uDisp * 0.075;
      vec2 pr = p / (mag * (1.0 + k * 0.35)) + bend * (1.0 - k);
      vec2 pg = p / mag + bend;
      vec2 pb = p / (mag * (1.0 - k * 0.35)) + bend * (1.0 + k);
      vec4 sg = scene(toScreen(pg, cs, sn));
      vec3 col = vec3(scene(toScreen(pr, cs, sn)).r, sg.g, scene(toScreen(pb, cs, sn)).b);
      float a = sg.a;
      // clear glass: content keeps its brightness, the tint only adds a faint body colour
      col = col * mix(vec3(1.0), uTint, 0.25) * 1.04 + uTint * 0.0025;
      vec2 q = p / uB;
      col *= 1.0 + 0.03 * q.y;
      // faint inner shadow along the lower edge
      float low = smoothstep(0.1, 1.0, inward.y) * (1.0 - smoothstep(0.0, uBevel * 1.3, d));
      col *= 1.0 - 0.12 * low;
      // fresnel: the rim mirrors a soft studio, bright above, dark below
      float F = 0.04 + 0.96 * pow(1.0 - n.z, 5.0);
      vec3 rv = reflect(vec3(0.0, 0.0, -1.0), n);
      float env = mix(0.0, 0.9, smoothstep(-0.2, 0.9, rv.y));
      col += env * F * 0.6;
      a = mix(a, 1.0, F * 0.8);
      // one fixed light: a specular kick on the bevel and a soft streak across the top
      vec3 L = normalize(vec3(-0.55, 0.7, 0.5));
      float spec = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 40.0) * 0.7 * pow(1.0 - t, 1.5);
      float sl = dot(q, normalize(vec2(1.0, 0.85)));
      float streak = exp(-pow((sl + 0.42) / 0.13, 2.0)) * 0.022 * t;
      streak += exp(-pow((sl + 0.7) / 0.035, 2.0)) * 0.018 * t;
      // a crisp bright edge, strongest on the lit side
      float lit = max(dot(-inward, normalize(vec2(-0.55, 0.7))), 0.0);
      float edge = (1.0 - smoothstep(0.0, 1.8 * uDpr, d)) * (0.18 + 0.6 * lit);
      // the bevel holds a little light, more on the lit side
      edge += pow(1.0 - t, 2.0) * (0.003 + 0.05 * lit);
      vec3 add = vec3(spec + streak + edge);
      col += add;
      a = clamp(a + spec + streak + edge + 0.03, 0.0, 1.0);
      a = max(a, max(col.r, max(col.g, col.b)));
      outc = mix(outc, vec4(col, a), mask * smoothstep(0.0, 0.35, uVis));
    }
  }
  if (uHasBg > 0.5) outc = vec4(outc.rgb + uBg * (1.0 - outc.a), 1.0);
  gl_FragColor = linearToOutputTexel(outc);
}`;function Nt({images:B,count:ie,radius:Q=.46,tilt:Ae=19,speed:Se=10,autoplay:ke="step",glass:Re=!0,glassWidth:Te=1.08,glassHeight:qe=1.07,refraction:Le=1,dispersion:Be=.45,tint:Fe="#ffffff",cardAspect:Ee=.86,cardRadius:Ge=.06,gap:ze=.17,background:De="transparent",wheel:Pe=!1,followPointer:Ve=!0,onChange:Ie,label:Mt,className:Ct,style:At}){const We=O.useRef(null),V=O.useRef({radius:Q,tilt:Ae,speed:Se,autoplay:ke,glass:Re,glassWidth:Te,glassHeight:qe,refraction:Le,dispersion:Be,tint:Fe,cardAspect:Ee,cardRadius:Ge,gap:ze,background:De,wheel:Pe,followPointer:Ve}),je=O.useRef(Ie),ce=O.useRef(()=>{});O.useEffect(()=>{V.current={radius:Q,tilt:Ae,speed:Se,autoplay:ke,glass:Re,glassWidth:Te,glassHeight:qe,refraction:Le,dispersion:Be,tint:Fe,cardAspect:Ee,cardRadius:Ge,gap:ze,background:De,wheel:Pe,followPointer:Ve},je.current=Ie,ce.current()});const ue=B.join(`
`),Ue=B.length,_e=Math.round(h(ie??h(Ue,10,12),3,48));return O.useEffect(()=>{const n=We.current,ve=ue?ue.split(`
`):[];if(!n||!ve.length)return;let d;try{d=new Dt({alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return}const I=matchMedia("(prefers-reduced-motion: reduce)").matches;d.outputColorSpace=we,d.setClearColor(0,0);const fe=d.domElement;fe.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",n.appendChild(fe);const M=_e,R=le/M,W=ve.length,He=Math.min(4096,d.capabilities.maxTextureSize),F=Math.ceil(Math.sqrt(W)),Oe=Math.ceil(W/F),j=8,Z=Math.max(64,Math.min(512,Math.floor(He/F)-2*j,Math.floor(He/Oe)-2*j)),y=Z+2*j,U=document.createElement("canvas");U.width=F*y,U.height=Oe*y;const Y=U.getContext("2d");for(let e=0;e<W;e++){const a=e%F*y,t=Math.floor(e/F)*y,o=Y.createLinearGradient(a,t,a+y,t+y);o.addColorStop(0,"#3a3a3e"),o.addColorStop(1,"#202023"),Y.fillStyle=o,Y.fillRect(a,t,y,y)}const T=new Pt(U);T.colorSpace=we,T.flipY=!1,T.generateMipmaps=!0,T.minFilter=Vt,T.magFilter=It,T.anisotropy=Math.min(8,d.capabilities.getMaxAnisotropy());const ee=new gt(1,1,48,1),q=new Wt;q.index=ee.index,q.setAttribute("position",ee.getAttribute("position")),q.setAttribute("uv",ee.getAttribute("uv"));const Xe=new Float32Array(M),Ye=new Float32Array(M),Ke=new Float32Array(M).fill(1);for(let e=0;e<M;e++)Xe[e]=e,Ye[e]=e%W;const $e=new Me(Ke,1);q.setAttribute("aSlot",new Me(Xe,1)),q.setAttribute("aCell",new Me(Ye,1)),q.setAttribute("aAspect",$e),q.instanceCount=M;const E=new xt({vertexShader:Xt,fragmentShader:Yt,side:jt,alphaToCoverage:!0,uniforms:{uTheta:{value:0},uPitch:{value:R},uW:{value:.4},uH:{value:.3},uVel:{value:0},uAtlas:{value:T},uAtlasSize:{value:[U.width,U.height]},uCols:{value:F},uCellS:{value:Z},uCellP:{value:y},uGut:{value:j},uAspect:{value:1.4},uCorner:{value:.06}}}),Ne=new bt(q,E);Ne.frustumCulled=!1;const Je=new yt;Je.add(Ne);const C=new Ut(30,1,.05,60),te=new _t(1,1,{samples:4,colorSpace:we}),Qe=new gt(2,2),p={tScene:{value:te.texture},uRes:{value:[1,1]},uC:{value:[0,0]},uB:{value:[1,1]},uR:{value:1},uLean:{value:0},uBevel:{value:1},uRefr:{value:1},uDisp:{value:.4},uMag:{value:1.08},uTint:{value:new Ce(1,1,1)},uVis:{value:0},uWob:{value:0},uTime:{value:0},uDpr:{value:1},uBg:{value:new Ce(0,0,0)},uHasBg:{value:0}},Ze=new xt({vertexShader:Kt,fragmentShader:$t,uniforms:p,depthTest:!1,depthWrite:!1}),et=new bt(Qe,Ze);et.frustumCulled=!1;const tt=new yt;tt.add(et);const St=new Ht(-1,1,1,-1,0,1);let D=!0;const kt=ve.map((e,a)=>{const t=new Image;return t.crossOrigin="anonymous",t.decoding="async",t.onload=()=>{const o=a%F*y,r=Math.floor(a/F)*y;Y.drawImage(t,o,r,y,y),Y.drawImage(t,o+j,r+j,Z,Z);const b=t.naturalWidth/Math.max(1,t.naturalHeight);for(let u=0;u<M;u++)u%W===a&&(Ke[u]=b);$e.needsUpdate=!0,T.needsUpdate=!0,D=!0},t.src=e,t});let x=1,m=1,g=1,he=300;const v={x:0,y:0,w:100,h:70},w={w:0,h:0,tilt:-1,radius:-1,aspect:-1,gap:-1},ae=new Ot,_=(e,a,t)=>ae.set(e,a,t).project(C),at=()=>{const e=V.current,a=h(e.tilt,0,45)*wt,t=R*(1-h(e.gap,0,.8)),o=t/h(e.cardAspect,.3,4);E.uniforms.uW.value=t,E.uniforms.uH.value=o,E.uniforms.uAspect.value=2*Math.sin(t/2)/o,C.aspect=x/m,C.clearViewOffset();const r=h(e.radius,.1,1)*2*h(Math.sqrt(m/x),1,1.5);let b=5,u=0,f=0;for(let dt=0;dt<5;dt++){C.position.set(0,Math.sin(a),Math.cos(a)).multiplyScalar(b),C.lookAt(0,0,0),C.updateMatrixWorld(),C.updateProjectionMatrix();let be=0;u=1/0,f=-1/0;for(let ye=0;ye<48;ye++){const pt=ye/48*le;for(const zt of[-o/2,o/2])_(Math.sin(pt),zt,Math.cos(pt)),be=Math.max(be,Math.abs(ae.x)),u=Math.min(u,ae.y),f=Math.max(f,ae.y)}b*=Math.max(be/r,(f-u)/(2*.8))}C.setViewOffset(x,m,0,-(u+f)/2*m/2,x,m),C.updateProjectionMatrix();const H=_(0,0,1),z=H.x,Lt=H.y,Bt=_(Math.sin(t/2),0,Math.cos(t/2)).x,Ft=_(0,o/2,1).y,Et=_(0,-o/2,1).y;v.x=(z*.5+.5)*x,v.y=(.5-Lt*.5)*m,v.w=(Bt-z)*x,v.h=(Ft-Et)/2*m;const Gt=_(Math.sin(.01),0,Math.cos(.01)).x;he=Math.max(1,(Gt-z)/2*x/.01),w.w=x,w.h=m,w.tilt=e.tilt,w.radius=e.radius,w.aspect=e.cardAspect,w.gap=e.gap},st=()=>{const e=n.getBoundingClientRect();x=Math.max(1,e.width),m=Math.max(1,e.height),g=Math.min(2,devicePixelRatio||1,Math.sqrt(26e5/(x*m))),g=Math.max(g,.5),d.setPixelRatio(g),d.setSize(x,m,!1),te.setSize(Math.round(x*g),Math.round(m*g)),p.uRes.value=[Math.round(x*g),Math.round(m*g)],p.uDpr.value=g,at(),D=!0};st();let i=0,l=0,c="auto",G=0,de=0,K=0,P=!1,pe=0,A=0;const S=[],s={sq:0,sqv:0,ln:0,lnv:0,ox:0,oxv:0,oy:0,oyv:0,vis:0,visv:0};let $=null,se=0,me=-1;const ge=e=>Math.round(e/R)*R;let k=null;const ot=e=>{k||e.pointerType==="mouse"&&e.button!==0||(k={id:e.pointerId,x:e.clientX},n.setPointerCapture(e.pointerId),n.style.cursor="grabbing",c="drag",P=!1,A=l,S.length=0,S.push({t:performance.now(),th:i}),L())},nt=e=>{const a=n.getBoundingClientRect();if($={x:e.clientX-a.left,y:e.clientY-a.top},k&&k.id===e.pointerId){const t=e.clientX-k.x;k.x=e.clientX,i+=t/he;const o=performance.now();for(S.push({t:o,th:i});S.length>2&&o-S[0].t>100;)S.shift();const r=S[0];o-r.t>4&&(A=(i-r.th)/((o-r.t)/1e3)),D=!0}L()},oe=e=>{if(!k||k.id!==e.pointerId)return;k=null,n.style.cursor="";const a=performance.now();l=S[0]&&a-S[S.length-1].t<60?h(A,-14,14):0,c="glide",P=!1,L()},rt=()=>{$=null},lt=e=>{const a=Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!a&&!V.current.wheel)return;e.preventDefault();const t=e.deltaMode===1?16:e.deltaMode===2?m:1,r=-((a?e.deltaX:e.deltaY)*t)/he;i+=r,c!=="wheel"&&(A=0),A=A*.75+r*60*.25,c="wheel",P=!1,pe=0,D=!0,L()},it=e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;e.preventDefault(),G=(c==="snap"?G:ge(i))+(e.key==="ArrowRight"?-R:R),c="snap",P=!1,L()};n.addEventListener("pointerdown",ot),n.addEventListener("pointermove",nt),n.addEventListener("pointerup",oe),n.addEventListener("pointercancel",oe),n.addEventListener("pointerleave",rt),n.addEventListener("wheel",lt,{passive:!1}),n.addEventListener("keydown",it);const xe=new Ce(1,1,1);let ct="",ut="\0",N=0,ne=0,re=!0;const J=(e,a,t,o,r,b)=>{const u=o*(t-e)-r*a;return a+=u*b,[e+a*b,a]},Rt=e=>{const a=V.current,t=I?0:-h(a.speed,-360,360)*wt;if(c==="auto")if(a.autoplay==="spin")l+=(t-l)*(1-Math.exp(-e*1.4)),i+=l*e;else{l*=Math.exp(-e*8),i+=l*e,K+=e;const f=Math.max(.6,R/Math.max(.001,Math.abs(t))-.75);t!==0&&K>f&&(G=ge(i)+Math.sign(t)*R,c="snap",P=!0,K=0)}else if(c==="drag")A*=Math.exp(-e*6),l=A;else if(c==="wheel")pe+=e,l=A,A*=Math.exp(-e*4),pe>.14&&(c="glide");else if(c==="glide")l*=Math.exp(-e*1.7),i+=l*e,Math.abs(l)<1.3&&(G=ge(i+l*.32),c="snap");else if(c==="snap"){const f=P?30:46;l+=(f*(G-i)-2*.7*Math.sqrt(f)*l)*e,i+=l*e,Math.abs(G-i)<1e-4&&Math.abs(l)<.002&&(i=G,l=0,c=P?"auto":"rest",de=0,K=0)}else c==="rest"&&(de+=e,t!==0&&de>2.6&&(c="auto",K=0));if(Math.abs(i)>1e4){const f=Math.round(i/le)*le;i-=f,G-=f}const o=Math.tanh(l/3),r=I?0:1;[s.sq,s.sqv]=J(s.sq,s.sqv,r*.34*Math.abs(o),190,7.5,e),[s.ln,s.lnv]=J(s.ln,s.lnv,r*-.075*o,150,8,e);let b=r*.05*o*v.w,u=0;a.followPointer&&!I&&($?(b+=h(($.x-v.x)*.06,-.06*v.w,.06*v.w),u+=h(($.y-v.y)*.06,-.06*v.h,.06*v.h)):(b+=Math.sin(se*.41)*.035*v.w,u+=Math.sin(se*.57+1.3)*.04*v.h)),[s.ox,s.oxv]=J(s.ox,s.oxv,b,90,11,e),[s.oy,s.oyv]=J(s.oy,s.oyv,u,90,11,e),[s.vis,s.visv]=J(s.vis,s.visv,a.glass?1:0,140,I?24:13,e)},Tt=()=>{const e=V.current;if((w.w!==x||w.h!==m||w.tilt!==e.tilt||w.radius!==e.radius||w.aspect!==e.cardAspect||w.gap!==e.gap)&&at(),e.tint!==ct){ct=e.tint;try{xe.set(e.tint||"#ffffff")}catch{xe.set(1,1,1)}p.uTint.value.copy(xe)}if(e.background!==ut){ut=e.background;const z=!e.background||e.background==="transparent";p.uHasBg.value=z?0:1,z||p.uBg.value.set(e.background)}const a=Math.tanh(l/6);E.uniforms.uTheta.value=i,E.uniforms.uVel.value=I?0:a,E.uniforms.uCorner.value=h(e.cardRadius,0,.5);const o=.72+.28*h(s.vis,0,1.2),r=Math.max(-.2,s.sq),b=v.w/2*h(e.glassWidth,.2,3)*o*(1+r),u=v.h/2*h(e.glassHeight,.2,3)*o/(1+r*.85),f=Math.min(b,u);p.uC.value=[(v.x+s.ox)*g,(m-v.y-s.oy)*g],p.uB.value=[b*g,u*g],p.uR.value=f*.62*g,p.uBevel.value=f*.44*g,p.uLean.value=s.ln,p.uRefr.value=h(e.refraction,0,2),p.uDisp.value=h(e.dispersion,0,1),p.uVis.value=Math.max(0,s.vis),p.uWob.value=Math.min(.035,Math.abs(s.sqv)*.02)*f*g,p.uTime.value=se,d.setRenderTarget(te),d.setClearColor(0,0),d.clear(),d.render(Je,C),d.setRenderTarget(null),d.render(tt,St);const H=(Math.round(-i/R)%M+M)%M%W;if(H!==me){const z=me<0;me=H,z||je.current?.(H)}},qt=()=>(c==="rest"||c==="auto"&&Math.abs(l)<1e-4)&&!k&&Math.abs(s.sqv)+Math.abs(s.lnv)+Math.abs(s.oxv)+Math.abs(s.oyv)+Math.abs(s.visv)<.001&&Math.abs(s.vis-(V.current.glass?1:0))<.001,vt=e=>{N=0;const a=ne?Math.min(.05,(e-ne)/1e3):1/60;ne=e,se+=a;const t=Math.ceil(a/(1/120));for(let r=0;r<t;r++)Rt(a/t);Tt(),D=!1,re&&(!I||!qt()||D)?N=requestAnimationFrame(vt):ne=0},L=()=>{!N&&re&&(N=requestAnimationFrame(vt))};L(),ce.current=()=>{D=!0,L()};const ft=new ResizeObserver(()=>{st(),L()});ft.observe(n);const ht=new IntersectionObserver(([e])=>{re=e.isIntersecting,re&&L()});return ht.observe(n),()=>{ce.current=()=>{},cancelAnimationFrame(N),ft.disconnect(),ht.disconnect(),n.removeEventListener("pointerdown",ot),n.removeEventListener("pointermove",nt),n.removeEventListener("pointerup",oe),n.removeEventListener("pointercancel",oe),n.removeEventListener("pointerleave",rt),n.removeEventListener("wheel",lt),n.removeEventListener("keydown",it),kt.forEach(e=>e.onload=null),ee.dispose(),q.dispose(),E.dispose(),T.dispose(),te.dispose(),Qe.dispose(),Ze.dispose(),d.dispose(),d.forceContextLoss(),fe.remove()}},[ue,_e]),X.jsx("div",{ref:We,className:["gdrum",Ct].filter(Boolean).join(" "),role:"region","aria-roledescription":"carousel","aria-label":Mt??`${mt?"Gallery of ":"含 "}${Ue}${mt?" images, use the arrow keys to turn":" 张图片的画廊，用方向键旋转"}`,tabIndex:0,style:{position:"relative",overflow:"hidden",touchAction:"pan-y",cursor:"grab",outline:"none",...At},children:X.jsx("style",{children:".gdrum:focus-visible{box-shadow:inset 0 0 0 2px rgba(255,255,255,.55)}"})})}const Jt={speed:10,autoplay:"step",refraction:1,dispersion:.45,tilt:19,glass:!0},Qt=["liquid-orb","katana-slash","agent-face","grass-field","fur-plush","metal-flow","island-dock","blob-buddy","xray-lens","submerged","torn-title"].map(B=>`/posters/${B}.webp`);function Zt(B){return X.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:X.jsx(Nt,{...Jt,...B,images:Qt,background:"#111113",style:{position:"absolute",inset:0}})})}function sa(){return X.jsx("div",{className:"spimi-stage",children:X.jsx(Zt,{})})}export{sa as default};
