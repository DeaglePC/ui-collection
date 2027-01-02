function Rt(x,a,{omega:S,zeta:z},re){const fe=x.x-a;if(z>.9995){const de=x.v+S*fe,ne=Math.exp(-S*re);x.x=a+(fe+de*re)*ne,x.v=(x.v-S*de*re)*ne}else{const de=S*Math.sqrt(1-z*z),ne=(x.v+z*S*fe)/de,Ze=Math.exp(-z*S*re),_e=Math.cos(de*re),Ct=Math.sin(de*re),lt=(fe*_e+ne*Ct)*Ze;x.x=a+lt,x.v=Ze*de*(ne*_e-fe*Ct)-z*S*lt}const Me=Math.max(1,Math.abs(a)),Qe=Math.abs(x.x-a)<5e-4*Me&&Math.abs(x.v)<.005*Me;return Qe&&(x.x=a,x.v=0),!Qe}const At={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},E={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},_a={...At,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Jr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Zo={...At,stack:3.5,hold:.5},ln={..._a,stack:Zo.stack,hold:Zo.hold},ye={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},cn={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Oe={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Qr(x){return Math.min(Math.max(Oe.reach*x,Oe.reachMin),Math.max(Oe.reachMin,Oe.reachMax))}const un={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Oa=new WeakSet,fn={stretch:{open:2.12,close:1.12},morph:{open:3.4,close:2.08},menu:{open:.4,close:.27}};let Zr="default";const er=new Set;function dn(x){return er.add(x),()=>{er.delete(x)}}const hn=x=>x??Zr,mn=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function tr(x,a,S=.55){return a>0?Math.sign(x)*a*(1-1/(Math.abs(x)*S/a+1)):0}const xn={weight:6,openSpeed:11,openDamping:1,closeSpeed:26,detachAt:.1,snapSpeed:5.6,neckSoftness:50,neckPull:11,kick:6,recoilSpeed:4,recoilDamping:1,triggerJolt:0,panelJolt:0,triggerSag:6,itemsAt:.85,itemsGap:.06,itemsFade:.22,smallNeckSoftness:14,smallEdgeFade:1,smallEdgeReach:.5,smallNeck:.6,smallNeckWide:1.2},pn={openSpeed:30,openDamping:1,crossSpeed:16,crossDamping:.58,pinch:0,calmSpeed:12,closePace:1.7,labelOut:.02,contentFade:.75,labelBlur:0,contentBlur:5.5,zoom:1,seed:1,cornersFrom:.3,weight:8,kick:8,swingSpeed:17.5,swingDamping:.6,throw:80,openDelay:.1,drop:60,dropDelay:.2,dropSpeed:9,dropDamping:1,closeDelay:0,closeSoft:1,closeSpeed:14,closeFade:.12,closeGlowReach:1,frostFrom:0,frostTo:.05},gn={open:.94,openBounce:.18,close:.56,closeBounce:.1,reach:.43,reachBounce:.47,size:.33,sizeBounce:0,reachAcross:.54,reachAcrossBounce:.28,sizeAcross:.58,sizeAcrossBounce:.2,round:.5,roundFrom:.55,roundUntil:.85,labelFrom:.01,labelTo:.12,labelBlur:3,contentFrom:.3,contentTo:.7,closeFade:.12,contentBlur:8,contentZoom:.22,contentZoomFrom:.45,frostFrom:0,frostTo:.3},Bt=(x,a,S)=>x+(a-x)*S,y=(x,a=0,S=1)=>Math.max(a,Math.min(S,x)),ra=(x,a,S)=>{const z=y((S-x)/(a-x));return z*z*(3-2*z)},bn=(x,a,S)=>[Bt(x[0],a[0],S),Bt(x[1],a[1],S),Bt(x[2],a[2],S)],vn=x=>`rgb(${Math.round(x[0]*255)} ${Math.round(x[1]*255)} ${Math.round(x[2]*255)})`,en=x=>!!x&&x!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(x)&&!/\/\s*0\)$/.test(x);function wn(x){for(let a=x;a;a=a.parentElement){const S=getComputedStyle(a).backgroundColor;if(en(S))return S}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}const tn=120,ar=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],an=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,on=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,rn=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function nn(){const x=document.createElement("canvas"),a=x.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;const S=(e,t)=>{const r=a.createShader(e);return r?(a.shaderSource(r,t),a.compileShader(r),r):null},z=a.getExtension("KHR_parallel_shader_compile"),re=S(a.VERTEX_SHADER,an);if(!re)return null;const fe=0;a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(fe),a.vertexAttribPointer(fe,2,a.FLOAT,!1,0,0);const Me=()=>{const e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},Qe=e=>{a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,e?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)},de=e=>{const t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),Qe(e),e&&a.generateMipmap(a.TEXTURE_2D),t},ne={clear:Me(),face:Me()},Ze=(e,t,r,n)=>e.tex&&e.w===t&&e.h===r?(a.bindTexture(a.TEXTURE_2D,e.tex),!1):(e.tex&&a.deleteTexture(e.tex),e.tex=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e.tex),Qe(n),a.texStorage2D(a.TEXTURE_2D,n?Math.floor(Math.log2(Math.max(t,r)))+1:1,a.RGBA8,t,r),e.w=t,e.h=r,!0),_e=(e,t,r,n,s=r,i=ne.clear)=>{const o=t.width,u=t.height;if(Ze(e,o,u,r)&&(n=null),n&&i.ctx){const l=Math.min(o,Math.max(i.canvas.width,n.w)),m=Math.min(u,Math.max(i.canvas.height,n.h));(i.canvas.width!==l||i.canvas.height!==m)&&(i.canvas.width=l,i.canvas.height=m),n={x:Math.min(n.x,o-l),y:Math.min(n.y,u-m),w:l,h:m};const p=i.ctx;p.globalCompositeOperation="copy",p.imageSmoothingEnabled=!1,p.drawImage(t,n.x,n.y,n.w,n.h,0,0,n.w,n.h),a.texSubImage2D(a.TEXTURE_2D,0,n.x,u-n.y-n.h,a.RGBA,a.UNSIGNED_BYTE,i.canvas)}else n=null,a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,t);return s&&a.generateMipmap(a.TEXTURE_2D),n??null},Ct=Me(),lt=Me();if(!Ct.ctx||!lt.ctx)return null;const or=12,Ce=new Map;let rr=0;const Ia=(e,t)=>{const r=Me();return r.canvas.width=e,r.canvas.height=t,r},nr=(e,t,r,n,s)=>{const i=`${e}x${t}|${r}x${n}`;let o=Ce.get(i);if(!o){if(Ce.size>=or){let u="",l=1/0;for(const[p,w]of Ce)w.used<l&&([u,l]=[p,w.used]);const m=Ce.get(u);for(const p of m?[m.back,m.front]:[])p&&(p.canvas.width=p.canvas.height=0);Ce.delete(u)}Ce.set(i,o={back:Ia(e,t),front:null,used:0,of:s})}return r&&!o.front&&(o.front=Ia(r,n)),o.used=++rr,o},sr={most:2},ir=(e,t)=>{const r=e.refraction;if(!r||e.blob?.material||y(r.blurMix??1)<1)return 0;const n=Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return n>0?y(Math.floor(Math.log2(n*.8)-.5),0,sr.most):0},lr=(e,t,r)=>{const n=e.refraction;return n.tab?!0:r||e.face||e.frame||(n.blur??0)>0||e.blob||(e.droplet?.r??0)>0||e.droplets?.length||(n.radial??0)>0||(n.bezel?.depth??0)>0?!1:Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(e.unit*t/2.27,.001))<-.01},et=new Map,he=Me();if(!he.ctx)return null;const na=[],te=new Map,se=.5,Lt=new Set,Ha=.25,cr=2,Ee=document.createElement("canvas"),ct=Ee.getContext("2d",{willReadFrequently:!0}),ur=e=>{if(!ct)return null;const t=Math.max(1,Math.round(e.width*Ha)),r=Math.max(1,Math.round(e.height*Ha));return(Ee.width<t||Ee.height<r)&&(Ee.width=Math.max(Ee.width,t),Ee.height=Math.max(Ee.height,r)),ct.globalCompositeOperation="copy",ct.imageSmoothingQuality="high",ct.drawImage(e,0,0,e.width,e.height,0,0,t,r),ct.getImageData(0,0,t,r).data},fr=(e,t)=>{if(e.length!==t.length)return!0;for(let r=0;r<e.length;r++)if(Math.abs(e[r]-t[r])>cr)return!0;return!1};let Te;const Nt=()=>{if(Te!==void 0)return Te;Te=null;const e=S(a.FRAGMENT_SHADER,on),t=a.createProgram(),r=a.createFramebuffer();return!e||!t||!r?null:(a.attachShader(t,re),a.attachShader(t,e),a.bindAttribLocation(t,fe,"a"),a.linkProgram(t),Te={program:t,at:null,fbo:r,sure:!1})},Ga=()=>{const e=Nt();if(!e||e.sure)return!!e;if(a.getProgramParameter(e.program,a.LINK_STATUS)){a.useProgram(e.program),a.uniform1i(a.getUniformLocation(e.program,"uWas"),4),a.uniform1i(a.getUniformLocation(e.program,"uNext"),5),e.at=a.getUniformLocation(e.program,"uMix");const t={tex:null,w:0,h:0};a.activeTexture(a.TEXTURE5),Ze(t,1,1,!1),a.bindFramebuffer(a.FRAMEBUFFER,e.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,t.tex,0),e.sure=a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE;for(const r of[a.TEXTURE4,a.TEXTURE5])a.activeTexture(r),a.bindTexture(a.TEXTURE_2D,Le.front);e.sure&&(a.viewport(0,0,1,1),a.drawArrays(a.TRIANGLES,0,3)),a.deleteTexture(t.tex),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(dt?.program??null)}return e.sure||(Te=null),e.sure},sa=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},dr=(e,t)=>{if(!Ga())return sa(e);const r=Te;a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,e.was.tex),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,e.next.tex),a.activeTexture(a.TEXTURE2),Ze(e.pic,e.w,e.h,!0),a.bindFramebuffer(a.FRAMEBUFFER,r.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e.pic.tex,0),a.viewport(0,0,e.w,e.h),a.useProgram(r.program),a.uniform4f(r.at,e.dx,e.dy,t,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(dt?.program??null),a.generateMipmap(a.TEXTURE_2D)},ia=400,hr=2e3;let ut=!1,Ya=!1;const Le={back:de(!0),front:de(!1)};for(const e of[a.TEXTURE1,a.TEXTURE2,a.TEXTURE3])a.activeTexture(e),a.bindTexture(a.TEXTURE_2D,Le.front);const la=a.createTexture();a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,la),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,1,1,3),a.activeTexture(a.TEXTURE0);const mr=120,ca={reach:48,after:600};a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const Pt={area:15e4,sigma:5,texel:2.5,most:3},R={tex:null,fbo:null,w:0,h:0,broken:!1},xr=(e,t)=>{if(R.broken)return!1;if(R.tex&&R.w>=e&&R.h>=t)return!0;const r=Math.max(R.w,e),n=Math.max(R.h,t);R.tex&&a.deleteTexture(R.tex),R.tex=a.createTexture(),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,R.tex),Qe(!1),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,r,n);const s=!R.fbo;return R.fbo??=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,R.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,R.tex,0),s&&(R.broken=a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE),a.bindFramebuffer(a.FRAMEBUFFER,null),R.w=r,R.h=n,!R.broken},C={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},pr=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Ut=511,tt=C.face|C.tab|C.frame,ua=e=>z?e|(e&tt?C.face:C.lit)|(e&C.frame?C.lit:0)|(e&C.bend?C.pass:0):e&tt?Ut:Ut&~tt,qa=C.drops|C.blob|C.near,Ie=new Map,ft=new Map;let dt=null;const Wa=e=>{let t=0;for(;e;e&=e-1)t++;return t},at=e=>{const t=Ie.get(e);if(t)return t;const r=S(a.FRAGMENT_SHADER,rn.replace(`
`,`
${pr.map((i,o)=>e&1<<o?`#define ${i}
`:"").join("")}`)),n=a.createProgram();if(!r||!n)return;a.attachShader(n,re),a.attachShader(n,r),a.bindAttribLocation(n,fe,"a"),a.linkProgram(n);const s={parts:e,started:n,shader:r};return Ie.set(e,s),s},fa=e=>!z||!!a.getProgramParameter(e,z.COMPLETION_STATUS_KHR),ht=e=>e.ready!==void 0||fa(e.started),$a=e=>{if(e.ready!==void 0)return e.ready;if(!a.getProgramParameter(e.started,a.LINK_STATUS))return a.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[re,e.shader].map(r=>a.getShaderInfoLog(r)).join(" ")),e.ready=null;ft.clear();const t=e.started;return a.useProgram(t),a.uniform1i(a.getUniformLocation(t,"uBack"),0),a.uniform1i(a.getUniformLocation(t,"uFront"),1),a.uniform1i(a.getUniformLocation(t,"uAround"),2),a.uniform1i(a.getUniformLocation(t,"uFrostPic"),3),a.uniform1i(a.getUniformLocation(t,"uKeptPic"),6),dt=e.ready={program:t,at:new Map,held:new Map,frostPassAt:a.getUniformLocation(t,"uFrostPass"),frostPassHeld:0,keptAt:a.getUniformLocation(t,"uKept"),reads:!1,origin:a.getUniformLocation(t,"uAt"),warm:!1}},Ne=(e,t)=>{let r,n=1/0;for(const s of Ie.values()){if((s.parts&e)!==e||(s.parts^e)&C.face||!t(s))continue;const i=16*Wa(s.parts&~e&qa)+Wa(s.parts&~e);i<n&&([r,n]=[s,i])}return r},Dt=e=>(e.sync&&a.getSyncParameter(e.sync,a.SYNC_STATUS)===a.SIGNALED&&(a.deleteSync(e.sync),e.sync=null,ft.clear()),e.ready===null||!!e.ready?.warm&&!e.sync),Ka=e=>{const t=ft.get(e);if(t)return t;let r=Ne(e,s=>!!s.ready&&Dt(s))??Ne(e,s=>!!s.ready);for(;!r?.ready&&(r=Ne(e,s=>s.ready===void 0&&fa(s.started))??Ne(e,s=>s.ready===void 0)??(Ie.has(e)?void 0:at(e)),!!r);)$a(r);const n=r?.ready??(e&tt?Ka(ua(e&~tt)):null);return n&&(ft.set(e,n),z&&_t(e)),n},ja=e=>{dt!==e&&(dt=e,a.useProgram(e.program))},da=(e,t)=>{const r=e.refraction,n=r&&!e.blob?.material?Math.max(0,r.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t:0,s=n>=Pt.sigma&&4*e.hx*e.hy*t*t>=Pt.area?Math.min(Pt.most,Math.floor(n/Pt.texel)):0;return s>=2?s:0},Xt=(e,t,r)=>{const n=e.refraction;let s=0;e.face&&(s|=C.face),n?.tab&&(s|=C.tab),e.frame&&(s|=C.frame);const i=e.face?.bezel??0,o=i>0&&(e.face?.share??1)>=1;return!(o&&e.face?.kitLight===void 0)&&!(i>0&&(n?.tab?.lift??0)>0)&&(s|=C.lit),!o&&((n?.radial??0)>0||(n?.bezel?.depth??0)>0)&&(s|=C.bend),r&&(s|=C.pass),((e.droplet?.r??0)>0||e.droplets?.length)&&(s|=C.drops),e.blob&&(s|=C.blob),t&&(s|=C.near),ua(s)},Va=[Ut,Ut&~tt],ha=new Set;let ma=!1;const He=[],me={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3};let mt=0,zt=!1;const Ja=e=>!!Ne(e,t=>t.ready!==null&&!(t.parts&~e&qa)),xa=e=>{const t=$a(e);if(t){ja(t);for(const r of[a.TEXTURE2,a.TEXTURE1,a.TEXTURE0])a.activeTexture(r),a.bindTexture(a.TEXTURE_2D,Le.front);a.viewport(0,0,1,1),a.drawArrays(a.TRIANGLES,0,3),e.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),t.warm=!0,ft.clear()}};let xt=0,pa=0;const Qa=e=>{const{pointerType:t,buttons:r}=e;e.type==="pointermove"&&t==="mouse"&&!r?pa=performance.now():xt=performance.now()},gr=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],Za=e=>{for(const t of gr)e?window.addEventListener(t,Qa,{passive:!0,capture:!0}):window.removeEventListener(t,Qa,{capture:!0})},ot=e=>Va.includes(e.parts);let eo=0;const to=()=>{const e=[...Ie.values()].filter(t=>t.sync||t.ready!==null&&!t.ready?.warm&&(eo<me.tries||!ot(t)));return e.find(t=>t.sync)??e.find(t=>!ot(t)&&ht(t))??e.find(t=>!ot(t))??e[0]},ao=()=>z?Va.filter(e=>!Ie.has(e)):[],pt=()=>[...$.keys()].some(e=>e.visible);let oo=!1;const br=()=>!!document.getAnimations?.().some(e=>e.playState==="running"&&e.playbackRate!==0);let ro,Ot=0,no=0,so=!1;const Ge=()=>{if(ie||pt())return;if(mt){if(!zt||!He.length)return;clearTimeout(mt)}mt=0;const e=to();if(e!==ro&&([ro,Ot]=[e,performance.now()]),so!==!!e&&Za(so=!!e),!e&&!He.length&&!ao().length)return;const t=()=>{if(mt=0,ie)return Za(!1);if(pt())return;if(document.hidden)return document.addEventListener("visibilitychange",Ge,{once:!0});Te&&!Te.sure&&fa(Te.program)&&Ga();const n=ao();if(He.length){for(const s of He.splice(0))Ja(s)||at(s);a.flush()}else if(n.length&&[...Ie.values()].every(ht))n.forEach(at),a.flush();else{const s=performance.now(),i=to();if(i?.sync)Dt(i);else if(i&&ht(i)){no||=s;const o=s-(ot(i)?Math.max(xt,pa):xt)>me.calm;o&&s-Ot>me.calm&&!Ue&&!br()?xa(i):ot(i)?eo+=o?1:0:(o&&s-Ot>me.most||!co()&&s-no<me.load&&!Ue&&s-xt>me.wait)&&xa(i)}}Ge()};zt=!He.length&&!!e&&ot(e)&&!e.sync&&ht(e);const r=me.calm+Math.max(xt,pa,Ot)-performance.now();mt=window.setTimeout(()=>{zt=!1,typeof requestIdleCallback=="function"?requestIdleCallback(t,{timeout:1e3}):t()},zt?r>0?r+me.wait:me.last:me.wait)},_t=e=>{!He.includes(e)&&!Ja(e)&&He.push(e),Ge()},io=e=>ua(e.reduce((t,r)=>t|C[r],0)),It=(e=["face","tab","lit"],t=!1)=>{const r=io(e);if(t)return _t(r);ha.add(r),!ma&&(ma=!0,queueMicrotask(()=>{ma=!1;const n=[...ha];if(ha.clear(),!ie){for(const s of[C.face,0]){const i=n.filter(u=>(u&C.face)===s),o=i.reduce((u,l)=>u|l,0);i.length&&!Ne(o,u=>u.ready!==null)&&at(o)}Nt(),a.flush(),z&&n.forEach(_t),Ge()}}))},ga={most:2e4,after:5e3},$=new Map,gt=new Map;let ba=!1,bt=!1;const lo=e=>{e.type==="pointerdown"&&(ba=!0);const t=e.target;if(t instanceof Node&&[...$.keys()].some(r=>K(r)?.contains(t))&&(bt=!0,A()),ba&&!$.size)for(const r of["pointerdown","keydown"])window.removeEventListener(r,lo,{capture:!0})};for(const e of["pointerdown","keydown"])window.addEventListener(e,lo,{passive:!0,capture:!0});const co=()=>ba||navigator.userActivation?.hasBeenActive!==!1,vr=e=>{if(!z||co()||e.parts?.includes("frame"))return!1;const t=performance.getEntriesByType("navigation")[0];return!t?.loadEventEnd||performance.now()-t.loadEventEnd<ga.after},Ht=e=>Ne(e,t=>!!t.ready&&Dt(t))??Ne(e,t=>t.ready!==null),va=e=>$.get(e)?.need??io(e.parts),wa=e=>{const t=Ht(e);return!!t&&!Dt(t)},uo=()=>[...$.keys()].some(e=>e.visible&&wa(va(e))),wr=(e,t)=>{const r=$.get(e);return!r||!e.visible?!1:(r.since||=t||1,!bt&&(wa(va(e))||uo())&&t-r.since<ga.most?!0:($.delete(e),gt.set(e,r),pt()||Ge(),!1))},yr=(e,t)=>{const r=gt.get(e);return!r||(gt.delete(e),bt||performance.now()-r.since>=ga.most)||(!Ht(t)&&at(t)&&a.flush(),!wa(t)&&!uo())?!1:(r.need=t,$.set(e,r),e.dirty=!0,A(),!0)},Mr=({at:e,program:t},r)=>(e.has(r)||e.set(r,a.getUniformLocation(t,r)),e.get(r)??null),J=[],Se=[],vt=[],d=(e,t,r,n,s)=>{Se.push(e),vt.push(r===void 0?1:n===void 0?2:s===void 0?3:4),J.push(t,r??0,n??0,s??0)},Er=e=>{const{held:t}=e;for(let r=0;r<Se.length;r++){const n=r*4,s=J[n],i=J[n+1],o=J[n+2],u=J[n+3];let l=t.get(Se[r]);if(l&&l[0]===s&&l[1]===i&&l[2]===o&&l[3]===u)continue;l?[l[0],l[1],l[2],l[3]]=[s,i,o,u]:t.set(Se[r],l=[s,i,o,u]);const m=Mr(e,Se[r]);m&&(vt[r]===1?a.uniform1f(m,s):vt[r]===2?a.uniform2f(m,s,i):vt[r]===3?a.uniform3f(m,s,i,o):a.uniform4f(m,s,i,o,u))}},Gt=new WeakMap,j=new Set,ae={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},Ye=[],Y={x:0,y:0,row:0},Yt=[];let qt=0,ya=0,Fe=null,Wt=!1,Ma=!1;const Ea=e=>{e.canvas.shows={}},wt=()=>{for(const{v:e,x:t,y:r,w:n,h:s,only:i}of Ye){delete e.canvas.settle,Ea(e),e.ctx.clearRect(0,0,n,s);for(const o of i)e.ctx.drawImage(x,t+o.x,x.height-r-s+o.y,o.w,o.h,o.x,o.y,o.w,o.h)}Ye.length=0,Y.x=Y.y=Y.row=0},Ta=(e,t)=>{Wt||=e>x.width||t>x.height,x.width!==e&&(x.width=e),x.height!==t&&(x.height=t)},Pe=(e,t=ae.step)=>Math.ceil(e/t)*t,$t=(e,t)=>Ta(Math.max(x.width,Pe(e)),Math.max(x.height,Pe(t))),Sa=(e,t=1,r=x.width,n=ae.step)=>{let s=0,i=r;for(let m=0;m<e.length;m+=2)s+=e[m]*e[m+1]*t,i=Math.max(i,e[m]);i=Pe(Math.max(i,Math.min(ae.side,Math.sqrt(s))),n);let o=0,u=0,l=0;for(let m=0;m<e.length*t;m+=2){const p=m%e.length;o+e[p]>i&&(u+=l,o=l=0),o+=e[p],l=Math.max(l,e[p+1])}return{w:i,h:Math.min(u+l,ae.side,Math.floor(ae.most/i/n)*n)}},Tr=()=>{const e=[...j].filter(n=>n.visible&&Gt.get(n)?.clear===!1).map(({canvas:n})=>({w:n.width,h:n.height,b:n.getBoundingClientRect()}));let t=[],r=0;for(;e.length;){const n=e.splice(-1);let s=0;for(const{w:i,h:o,b:u}of n){s+=i*o;for(let l=e.length;l--;){const m=e[l].b;m.left<u.right&&m.right>u.left&&m.top<u.bottom&&m.bottom>u.top&&n.push(...e.splice(l,1))}}s<=r||(r=s,t=n.flatMap(({w:i,h:o})=>[i+i%2,o+o%2]))}return t},Sr=(e,t)=>{const r=e+e%2,n=t+t%2;if(Yt.push(r,n),Y.x+r>x.width&&(Y.y+=Y.row,Y.x=Y.row=0),r>x.width||Y.y+n>x.height){if(Ye.length&&(wt(),++qt>1&&!ut)){const{w:i,h:o}=Sa(Yt,2);$t(i,o)}Y.x=Y.y=Y.row=0,$t(r,n)}Ye.length||a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR]);const s={x:Y.x,y:Y.y};return Y.x+=r,Y.row=Math.max(Y.row,n),s},Fr=e=>{wt(),qt&&e&&(Fe=Sa(Yt)),Wt&&!e&&(Ma=!0),Wt=!1,ya=qt?ya+1:0,Fe&&ya>=ae.patience&&($t(Fe.w,Fe.h),Fe=null),qt=Yt.length=0};let Fa=0;const Rr=()=>{if(Fa=0,ie||Ue)return;let e=2,t=2;const r=new Set;for(const{canvas:n}of j)e=Math.max(e,n.width),t=Math.max(t,n.height),r.add(`${n.width}x${n.height}`);if(Ma&&j.size){const n=Sa(Tr(),1,e,ae.fit),s=Pe(Math.max(t,n.h),ae.fit);(!(n.w<=x.width&&s<=x.height)||n.w*s<x.width*x.height*(1-ae.spare))&&Ta(n.w,s)}else Fe&&$t(Fe.w,Fe.h);Fe=null,Ma=Wt=!1,(!j.size||x.width*x.height>ae.most&&Pe(e)*Pe(t)<=ae.most)&&Ta(Pe(e),Pe(t));for(const[n,s]of Ce)if(!r.has(s.of)){for(const i of[s.back,s.front])i&&(i.canvas.width=i.canvas.height=0);Ce.delete(n)}for(const[n,s]of et)Gt.get(n)?.clear&&(a.deleteTexture(s.back.tex),a.deleteTexture(s.front.tex),et.delete(n));for(const n of qe.keys())Na(n);for(const n of te.values())if(!n.since)for(const s of[n.was,n.next])a.deleteTexture(s.tex),s.tex=null,s.w=s.h=0;if(!j.size){for(const n of[ne.clear,ne.face,he])n.canvas.width=n.canvas.height=1;Ee.width=Ee.height=1,R.tex&&a.deleteTexture(R.tex),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Le.front),R.tex=null,R.w=R.h=0}},fo=()=>{Fa||(Fa=window.setTimeout(Rr,ae.rest))},ho=window.matchMedia("(prefers-reduced-motion: reduce)");let ie=!1;const Ra=document.createElement("canvas");Ra.width=Ra.height=1;const yt=Ra.getContext("2d",{willReadFrequently:!0}),kr=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Kt=new Map,Ar=e=>{if(!yt)return[1,1,1,1];const t=kr.test(e)&&!/currentcolor/i.test(e),r=t?Kt.get(e):void 0;if(r)return[r[0],r[1],r[2],r[3]];const n=document.createElement("span");n.style.color=e,document.body.appendChild(n);const s=getComputedStyle(n).color;n.remove(),yt.clearRect(0,0,1,1),yt.fillStyle=s,yt.fillRect(0,0,1,1);const[i,o,u,l]=yt.getImageData(0,0,1,1).data;return t&&(Kt.size>400&&Kt.clear(),Kt.set(e,[i/255,o/255,u/255,l/255])),[i/255,o/255,u/255,l/255]},k={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},L={x:0,y:0,over:null,id:-1},oe=new Map;let ka=!1;const K=e=>e.canvas.parentElement,mo=e=>!!e.blob&&Math.abs(L.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(L.y-(e.sy+e.blob.y))<=e.blob.hy,xo=(e,t)=>{if((Math.abs(L.x-t.sx)>t.hx||Math.abs(L.y-t.sy)>t.hy)&&!mo(t))return!1;if(t.free)return!0;const r=K(e);return!!r&&L.over instanceof Node&&r.contains(L.over)&&!r.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Br=e=>{const t=K(e);for(const[r,n]of oe){const s=K(r);if(r!==e&&!n.free&&r.visible&&t&&s&&s!==t&&t.contains(s)&&xo(r,n))return!1}return!0},Cr=e=>{const t=oe.get(e);return!t||e.follows||t.free||t.lent||t.press||t.key||k.mix>0||te.get(e)?.due?!1:!(L.over instanceof Node&&K(e)?.contains(L.over))},Lr=(e,t,r)=>{const n=oe.get(e);if(!n)return!1;const s=n.press||n.key,i=s?ye.press:0;if(r){const o=n.glow.x!==i;return n.glow.x=i,n.glow.v=0,o}return Rt(n.glow,i,s?{omega:2*Math.PI/Math.max(ye.rise,.01),zeta:y(1-ye.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(ye.fade,.01),zeta:1},t)},po=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Re=new Map,jt=(e,t=!1)=>{if(t)return{...jt(e),...Jr};if(e<=0)return At;if(e>=1)return _a;const r={...At};for(const n of Object.keys(r))r[n]=Bt(At[n],_a[n],e);return r},Mt=(e,t,r,n,s,i=!1,o=!1)=>{const u=K(e);if(!u)return null;let l=Re.get(e);l||Re.set(e,l={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});const m=u.getBoundingClientRect();l.glow.x<.08&&(l.spread.x=l.spread.v=0),l.x=t===void 0?0:y(t-(m.left+m.width/2),-m.width/2,m.width/2),l.y=r===void 0?0:y(r-(m.top+m.height/2),-m.height/2,m.height/2),l.choice=!!n,l.halo=i,l.brief=o,l.height=(n??s??u).offsetHeight,l.small=n?0:1-ra(2,2.4,(s??u).offsetWidth/Math.max(l.height,1));const p=jt(l.small,l.brief),w=e.button===!0?1:e.flash??1;return l.level=Math.min(Math.max(l.glow.x,0)+(n?p.select:w),p.stack*w),l.hold=p.hold,A(),l},Nr=(e,t,r)=>{const n=Re.get(e);if(!n)return!1;if(r){const m=n.glow.x!==0;return n.glow.x=n.glow.v=n.spread.x=n.spread.v=n.hold=0,m}const s=n.by!==-1||n.key||n.hold>0,i=n.hold>0;n.hold=Math.max(0,n.hold-t);const o=jt(n.small,n.brief),u=Rt(n.glow,s?n.level:0,{omega:s?o.riseSpeed:o.fadeSpeed,zeta:1},t),l=Rt(n.spread,s||n.glow.x>.004?1:0,{omega:o.spreadSpeed,zeta:1},t);return i||u||l&&n.glow.x>.004},go=e=>{const t=Re.get(e);if(!t||t.glow.x<=.004)return;const r=jt(t.small,t.brief),n=Math.max(.5,e.grow??1),s=y(t.spread.x),i=t.choice?r.selectReach+r.selectSpread*s:r.reach+r.spread*s;return{x:t.x/n,y:t.y/n,r:t.height*i,amount:Math.max(0,t.glow.x)*r.amount,blob:1,halo:t.halo?{around:"body",amount:r.halo}:void 0}},xe=new Map,bo=e=>{let t=xe.get(e);return t||xe.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},vo=(e,t)=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2-t.x.x,y:r.top+r.height/2-t.y.x}},wo=(e,t)=>{t.by=null,e.held=!1},Pr=(e,t,r)=>{const n=xe.get(e);if(!n&&e.grow===void 0)return!1;const s=K(e);if(!s)return!1;const i=n??bo(e);i.by&&e.pull!==!0&&wo(e,i);let o=1,u=1,l=!1;if(r)i.x.x=i.x.v=i.y.x=i.y.v=i.driftX=i.driftY=0;else if(i.by||i.x.x!==0||i.y.x!==0||i.x.v!==0||i.y.v!==0||i.driftX!==0||i.driftY!==0){const P=Math.max(s.offsetWidth,1),I=Math.max(s.offsetHeight,1),T=Math.max(P,I),U=T<=_.smallUntil;let pe=0,H=0;const F=i.by;if(F){const M=vo(s,i),ve=U?F.nowX-F.x-(M.x-F.cx):F.nowX-y(F.nowX,M.x-P/2,M.x+P/2),st=U?F.nowY-F.y-(M.y-F.cy):F.nowY-y(F.nowY,M.y-I/2,M.y+I/2),De=U?_.smallReach+_.smallReachPerPx*T:Math.min(_.reachMax,_.reach+_.reachPerPx*T);pe=tr(ve,De,_.resistance),H=tr(st,De,_.resistance),t>0&&(i.driftX+=((M.x-F.lastX)/t-i.driftX)*Math.min(1,t*_.driftIn),i.driftY+=((M.y-F.lastY)/t-i.driftY)*Math.min(1,t*_.driftIn)),F.lastX=M.x,F.lastY=M.y}else i.driftX=Math.abs(i.driftX)<1?0:i.driftX*Math.exp(-t*_.driftOut),i.driftY=Math.abs(i.driftY)<1?0:i.driftY*Math.exp(-t*_.driftOut);const q=F?{omega:2*Math.PI/(_.follow+_.followPerPx*F.size),zeta:1}:{omega:2*Math.PI/_.release,zeta:1-_.releaseBounce},N=Rt(i.x,pe,q,t),ge=Rt(i.y,H,q,t),be=U?_.smallStretchMax:_.stretchMax,nt=(M,ve,st)=>Math.min(be,_.stretch*Math.abs(M.x)/ve+_.stretchPerSpeed*Math.abs(M.v)+_.stretchPerDrift*Math.abs(st)),We=nt(i.x,P,i.driftX),V=nt(i.y,I,i.driftY);o=(1+We)/Math.sqrt(1+V),u=(1+V)/Math.sqrt(1+We),l=!!F||N||ge||i.driftX!==0||i.driftY!==0}const m=Math.abs(i.x.x)>.01||Math.abs(i.y.x)>.01,p=`${i.x.x.toFixed(3)}px`,w=`${i.y.x.toFixed(3)}px`,h=m?i.own?`calc(${i.own[0]} + ${p}) calc(${i.own[1]??"0px"} + ${w})`:`${p} ${w}`:"",f=e.grow??1,b=Math.abs(o-1)<1e-4&&Math.abs(u-1)<1e-4,g=b?f===1?"":f.toFixed(4):`${(f*o).toFixed(5)} ${(f*u).toFixed(5)}`;(h!==i.moved||g!==i.scaled)&&(l=!0),h!==i.moved&&(s.style.translate=i.moved=h),g!==i.scaled&&(s.style.scale=i.scaled=g);const v=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return v.x=m?i.x.x:0,v.y=m?i.y.x:0,v.sx=b?1:o,v.sy=b?1:u,l},Aa=e=>{const t=k.x-e.screenX,r=k.y-e.screenY,n=Math.hypot(t,r),s=e.cursorLight||e.face?.follow?k.mix:0;return{aim:s>0&&n>.5?Math.round(Math.atan2(r,t)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:s}},yo=(e,t)=>{const r=t.pointerLight!==!1?y(e.glow.x):0;if(r<=0)return null;const n=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],s=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),i=y(ye.size*2*s,ye.sizeMin,Math.max(ye.sizeMin,ye.sizeMax));return[e.x,e.y,i,r*y(Bt(ye.strengthDark,ye.strength,ra(.25,.6,n)))]},Vt=4,Jt=Array.from({length:Vt},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(r=>`${r}[${t}]`)),Ur=Array.from({length:Vt},(e,t)=>`uNearPair[${t}]`),rt=Jt[0].length*4+2,Ba=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*y((1-(e.face?.kitLight??e.refraction.frost))/.4):0,Dr=e=>{const t=e.reflection?y(e.reflection.height*E.reach,E.reachMin,Math.max(E.reachMin,E.reachMax)):0;return{deep:Math.max(.01,E.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:Ba(e)>0&&e.reflection?t:0,soft:Math.max(0,E.soft)*t}},Mo=28,Eo=new Set,ke=new Map;let Ca=new Set,Qt=!1;const Xr=(e,t)=>{const r=K(e);if(!r||!t||t.width<2||t.height<2)return null;const n=t.scale&&t.scale>0?t.scale:1,s=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),i=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:r,g:n,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*n,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*n,hy:Math.max(t.hy,.5*t.unit)*n,r:s*n,fr:Math.min(Math.max(s,i),Math.max(0,Math.min(t.hx,t.hy)-.5))*n,rest:tn*t.unit*n,du:t.unit*n}},To=e=>e.dialog===void 0?e.dialog=e.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):e.dialog,So=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,zr=(e,t,r,n,s)=>{const i=1/e.du,o=t.m,u=o.refraction,l=o.border?Math.max(0,o.borderWidth??1):0,m=o.border??o.color;s.push((t.x-e.sx)*i,(t.y-e.sy)*i,t.hx*i,t.hy*i),s.push(t.r*i,t.fr*i,Math.max(r*i,.001),Math.max(o.bevel,2)*t.du*i),s.push(o.color[0],o.color[1],o.color[2],u?y(u.frost):0),s.push(m[0],m[1],m[2],l>0?y(o.borderAlpha??1):0),s.push((u?.refract??0)*t.du*i,u?1:0,l*t.g*i,Aa(o).aim),s.push(o.shadow*o.strength,o.shadowSoftness*t.du*i,o.shadowOffset*t.du*i,t.du*i);const p=Dr(o),w=Ba(e.m);s.push(p.deep*t.g*i,p.reach*t.g*i,p.soft*t.g*i,w>0?Ba(o)/w:0);const h=o.glow??go(t.v);h?s.push((t.sx+h.x*t.g-e.sx)*i,(t.sy+h.y*t.g-e.sy)*i,h.r*t.g*i,Math.max(0,h.amount)):s.push(0,0,1,0);const f=oe.get(t.v),b=f?yo(f,o):null;b?s.push((t.sx+b[0]*t.g-e.sx)*i,(t.sy+b[1]*t.g-e.sy)*i,b[2]*t.g*i,b[3]):s.push(0,0,1,0);const[g,v]=[So(e.host),So(t.host)];s.push((g!==v?v>g:e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,n)},Or=e=>{const t=[],r=new Set;for(const o of j){if(o.button!==!0||!o.visible)continue;r.add(o);let u=e.get(o);u===void 0&&e.set(o,u=o.lens(!1));const l=Xr(o,u);l&&t.push(l)}Ca=r;const n=new Set,s=new Set,i=new Set;for(const o of t){const u=[];for(const f of t){if(f===o)continue;const b=Qr(Math.min(o.rest,f.rest));if(b<=0)continue;const g=Math.max(Math.abs(f.x-o.x)-o.hx-f.hx,Math.abs(f.y-o.y)-o.hy-f.hy);if(g>=Math.max(b,Mo)||To(o)!==To(f)||o.host.contains(f.host)||f.host.contains(o.host))continue;if(g<Mo){const P=Xt(o.m,!0,!1);Eo.has(P)||(Eo.add(P),_t(P))}const v=b*(1-ra(.5,1,g/b));v>.05&&u.push({b:f,gap:g,k:v,join:(1-ra(b/4,b/2,g))*y(Oe.light)})}u.sort((f,b)=>f.gap-b.gap);const l=u.length?$.get(o.v):void 0;l&&(l.need=Xt(o.m,!0,da(o.m,Math.min(window.devicePixelRatio||1,2))>0),!Ht(l.need)&&at(l.need)&&a.flush());const m=[],p=[];for(const{b:f,k:b,join:g}of u.slice(0,Vt))zr(o,f,b,g,m),p.push(f.host);const w=ke.get(o.v);((w?.length??0)!==m.length||m.some((f,b)=>f!==w[b]))&&n.add(o.v),m.length?(ke.set(o.v,m),i.add(o.v)):ke.delete(o.v);const h=o.v.near??[];(h.length!==p.length||p.some(f=>!h.includes(f)))&&(o.v.near=p.length?p:void 0,s.add(o.v))}for(const o of[...ke.keys()])i.has(o)||(ke.delete(o),n.add(o));return{changed:n,regrouped:s}},La={grain:32,most:.85},_r=(e,t,r,n,s,i)=>{const o=t.refraction;if(!o?.part||i||o.tab||(o.blur??0)>0||(o.radial??0)>0||o.bezel&&o.bezel.depth>0||o.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||e.button===!0&&Oe.on&&ke.get(e)?.length)return null;const u=t.unit,l=o.magnify>=0?1:1/(1+o.magnify),m=Math.max(t.hx,u/2)+2,p=Math.max(t.hy,u/2)+2;let w=Math.abs(o.refract)*(1+.35*Math.abs(o.dispersion))*u;const h=Math.log2(Math.max(u*r/2.27,.001));let f=Math.max(o.blurCenter,o.blurEdge)+h;if(t.face){const U=Math.max(0,t.face.frost??0);w=Math.max(w,Math.max(16,Math.min(m,p)/2)+2.5*U),f=Math.max(f,Math.log2(Math.max(U*.8*r,1))-.5,Math.max(h,0)+1.4)}const b=2**(Math.ceil(Math.max(f,0))+2)+4,g=(U,pe,H)=>{const F=Math.max(0,Math.floor(y(U*r,0,H)-b)),q=Math.min(H,Math.ceil(y(pe*r,0,H)+b)),N=Math.min(H,Math.ceil((q-F)/La.grain)*La.grain);return[Math.max(0,Math.min(F,H-N)),N]},[v,P]=g(t.cx+Math.min(0,l*(t.bodyX-m))-w,t.cx+Math.max(0,l*(t.bodyX+m))+w,n),[I,T]=g(t.cy-l*p-w,t.cy+l*p+w,s);return P*T<La.most*n*s?{x:v,y:I,w:P,h:T}:null},Ir=(e,t)=>!e||!!t&&e.x<=t.x&&e.y<=t.y&&e.x+e.w>=t.x+t.w&&e.y+e.h>=t.y+t.h,Et={pad:3,most:.85},Hr=(e,t,r,n,s,i)=>{if(s||i||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;const o=e.unit,u=Math.max(e.hx/o,.5),l=Math.max(e.hy/o,.5);let m=u,p=l,w=l;if(e.face){const T=(2.6*e.face.shadow.sigma+e.face.shadow.y+3)/o;m=u+T,p=l+T,w=l+T}if((!e.face||(e.face.share??1)<1)&&e.shadow*e.strength>0){const T=e.shadowSoftness,U=e.shadowOffset;if(!(T>0)||!Number.isFinite(U))return null;m=Math.max(m,u+1.5*T),p=Math.max(p,l+Math.max(0,T-U,1.5*T-1.6*U)),w=Math.max(w,l+Math.max(0,T+U,1.5*T+1.6*U))}const h=o*t,f=(e.cx+e.bodyX)/o,b=e.cy/o,g=Math.max(0,Math.floor((f-m)*h)-Et.pad),v=Math.min(r,Math.ceil((f+m)*h)+Et.pad),P=Math.max(0,Math.floor((b-p)*h)-Et.pad),I=Math.min(n,Math.ceil((b+w)*h)+Et.pad);return v>g&&I>P&&(v-g)*(I-P)<Et.most*r*n?{x:g,y:P,w:v-g,h:I-P}:null},Gr=(e,t,r)=>{const n=(s,i,o)=>y(Math.round(s*r),i,i+o);return e.map(s=>{const i=n(s.x,t.x,t.w),o=n(s.y,t.y,t.h);return{x:i,y:o,w:n(s.x+s.w,t.x,t.w)-i,h:n(s.y+s.h,t.y,t.h)-o}}).filter(s=>s.w>0&&s.h>0)},Fo={after:3,most:25e5},qe=new Map,Ro=a.createFramebuffer(),Yr=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...Jt.flatMap(e=>e.filter(t=>/Glow|Light/.test(t)))]),qr=new Set([...Jt.flatMap(e=>e.filter(t=>/Look/.test(t)))]),Wr=e=>{if(e.length!==J.length)return!1;for(let t=0;t<Se.length;t++){const r=t*4;if(!(e[r]===J[r]&&e[r+1]===J[r+1]&&e[r+2]===J[r+2]&&(e[r+3]===J[r+3]||qr.has(Se[t])))&&!Yr.has(Se[t]))return!1}return!0},Na=e=>{const t=qe.get(e);t&&(a.bindFramebuffer(a.FRAMEBUFFER,Ro),a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,null,0,0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,la),a.deleteTexture(t.tex),qe.delete(e))},$r=(e,t,r,n,s,i)=>{const o=i>0||!!t.blob||(t.droplet?.r??0)>0||!!t.droplets?.length,u=Math.max(t.hx,t.unit/2),l=Math.max(t.hy,t.unit/2),m=v=>Math.max(0,2*Math.floor(v/2)-2),p=o?0:m((t.cx+t.bodyX-u)*r),w=o?0:m(s-(t.cy+l)*r),h=(o?n:Math.min(n,Math.ceil((t.cx+t.bodyX+u)*r)+2))-p,f=(o?s:Math.min(s,Math.ceil(s-(t.cy-l)*r)+2))-w;if(!(h>0&&f>0))return;let b=qe.get(e);if(b&&(b.w!==h||b.h!==f))Na(e);else if(b)return b.x=p,b.y=w,b;let g=h*f;for(const v of qe.values())g+=v.w*v.h;if(!(g>Fo.most))return b={tex:a.createTexture(),x:p,y:w,w:h,h:f,colours:0},a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,b.tex),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,h,f,3),qe.set(e,b),b},Pa=(e,t,r,n,s=!1,i=!1)=>{if(ie)return;e.canvas.settle&&wt();const o=n!==void 0?n:e.lens(t);let u=Gt.get(e);if(u||Gt.set(e,u={sent:[],box:"",still:0}),!o||o.width<2||o.height<2){u.clear||(Ea(e),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height)),u.clear=!0,u.sent.length=0;return}if(!e.parts&&!bt&&pt())return bt=e.dirty=!0,A();const l=Math.min(window.devicePixelRatio||1,2);if(gt.has(e)&&yr(e,Xt(o,e.button===!0&&!!ke.get(e)?.length,da(o,l)>0)))return;const m=`${o.left}|${o.top}|${o.width}|${o.height}`;if(m!==u.box){u.box=m;const c=e.canvas.style;c.left=`${o.left}px`,c.top=`${o.top}px`,c.width=`${o.width}px`,c.height=`${o.height}px`}const p=Math.max(2,Math.round(o.width*l)),w=Math.max(2,Math.round(o.height*l));(e.canvas.width!==p||e.canvas.height!==w)&&(Ea(e),e.canvas.width=p,e.canvas.height=w,u.sent.length=0);const h=o.unit,f=o.refraction;let b=!0,g,v,P=!1;const I=!!f&&f.front!==!1&&f.paint.length>1,T=ir(o,l),U=f?.part?_r(e,o,l,p,w,T):null;if(f){g=et.get(e),g||et.set(e,g={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});const c=performance.now(),X=g.w===p&&g.h===w&&g.skip===T,G=Ir(g.held,U);k.active&&Math.abs(k.x-o.screenX)<=o.width/2+ca.reach&&Math.abs(k.y-o.screenY)<=o.height/2+ca.reach&&(g.near=c);const Z=i&&c-g.near>ca.after;if(b=!r&&X&&G&&(s||Z||c-g.at<mr),!b){const ce=T?Math.max(2,Math.ceil(p/2**T)):p,ue=T?Math.max(2,Math.ceil(w/2**T)):w,O=nr(ce,ue,I?p:0,I?w:0,`${p}x${w}`);O.back.ctx.setTransform(1,0,0,1,0,0),O.back.ctx.clearRect(0,0,ce,ue),T?O.back.ctx.setTransform(ce/o.width,0,0,ue/o.height,0,0):O.back.ctx.setTransform(l,0,0,l,0,0),I&&O.front&&(O.front.ctx.setTransform(1,0,0,1,0,0),O.front.ctx.clearRect(0,0,p,w),O.front.ctx.setTransform(l,0,0,l,0,0));const Ft=X&&G&&(!I||!!g.front.tex&&g.front.w===p&&g.front.h===w),Ve=f.paint(O.back.ctx,(O.front??lt).ctx,Ft);b=(Ve===!1||Ve==="same")&&X&&G,Ve==="same"&&(g.at=c),b||(v=O,P=I&&!(Ft&&Ve==="back"),g.w=p,g.h=w,g.skip=T,g.at=c)}}J.length=Se.length=vt.length=0;const pe=f?y((1-(o.face?.kitLight??f.frost))/.4):0,H=o.strength*Math.max(0,o.tune?.mirror??1)*pe,F=!!o.face&&o.face.kitLight===void 0,q=F||H>.001?o.reflection:void 0;if(t&&o.reflection&&!q){const c=te.get(e);c&&(c.due=!0)}let N,ge=!1,be,nt=-1;if(q){let c=te.get(e);c||(Nt(),te.set(e,c={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),be=c;const X=c,G=y(q.height*E.reach,F?84:E.reachMin,Math.max(E.reachMin,E.reachMax,F?84:0)),Z=Math.max(2,Math.ceil((o.width+2*G)*se)),ce=Math.max(2,Math.ceil((o.height+2*G)*se)),ue=performance.now();if((t||q.live&&r||c.w!==Z||c.h!==ce||c.reach!==G)&&(c.due=!0),!(c.due&&c.w&&e.around==="moving"&&!q.live)){if(c.due&&c.w&&ut&&!q.live&&ue-c.at<hr)c.busy=!0;else if(c.due&&c.w&&ue-c.at<ia)c.timer||(c.timer=window.setTimeout(()=>{X.timer=0,te.get(e)===X&&(e.repaint=!0,A())},ia-(ue-c.at)));else if(c.due){c.due=!1,(he.canvas.width!==Z||he.canvas.height!==ce)&&(he.canvas.width=Z,he.canvas.height=ce);const O=he.ctx;O.setTransform(1,0,0,1,0,0),O.clearRect(0,0,Z,ce),O.setTransform(se,0,0,se,G*se,G*se),q.paint(O,G),N=c,c.since&&ue-c.since>=c.over&&sa(c);const Ft=Math.max(0,q.live?Math.min(E.fade,ia):E.fade),Ve=c.pic.tex!==null&&c.w===Z&&c.h===ce&&c.reach===G,za=Ft>0?ur(he.canvas):null;Ve&&za&&c.glance&&fr(za,c.glance)&&Nt()?(ge=!0,c.since=ue,c.over=Ft,c.even=!!q.live,c.dx=(o.left-c.left)*se/Z,c.dy=-(o.top-c.top)*se/ce):Ve||(c.since=0),c.glance=za,c.w=Z,c.h=ce,c.at=ue,c.left=o.left,c.top=o.top,c.reach=G,na.push(c),b=!1}}if(c.since){b=!1;const O=(ue-c.since)/c.over;nt=O>=1?1:c.even?O:.5-.5*Math.cos(Math.PI*O),O<1&&Lt.add(e)}d("uAroundBox",(c.left-o.left-c.reach)/h,(c.top-o.top-c.reach)/h,c.w/se/h,c.h/se/h),d("uAroundScale",se*h),d("uReach",G/h)}else d("uAroundBox",0,0,1,1),d("uAroundScale",1),d("uReach",0);d("uTextured",f?1:0),d("uRefract",f?.refract??0),d("uMag",f?.magnify??0),d("uDisp",f?.dispersion??0),d("uBlurCenter",f?.blurCenter??0),d("uBlurEdge",f?.blurEdge??0),d("uBlurShift",Math.log2(Math.max(h*l/2.27,.001))),d("uFrost",f?.frost??0),d("uBackSkip",T),d("uFrostBlur",Math.max(0,f?.blur??0)/h),d("uFrostMix",y(f?.blurMix??1));const We=Math.max(0,f?.radial??0);d("uRadial",We&&We*window.innerWidth/h,We&&We*window.innerHeight/h);const V=f?.bezel&&f.bezel.depth>0?f.bezel:void 0;d("uBezel",V?V.depth/h:0,V?V.bend/h:0,V?y(V.zoom??1,.25,8):1,V?Math.max(0,V.split??0):0),d("uBezelShine",V?y(V.shine??0):0);const M=o.face;if(M||f?.tab||o.frame){const c=o.frame;d("uFrame",c?.shine??0,c?.sheen??0,c?.hairline??0,c?.hairlineCap??0),d("uFrameOn",y(c?.body??0),c?1:0),d("uTab",f?.tab?.lift??0,f?.tab?.size??0,f?.tab?.zoom??1,f?.tab?.dark?1:0),d("uFace",M?.lift??0,M?.gain??0,M?.curve??0,M?.saturation??0),d("uFaceBend",M?.bezel??0,M?.pull??0,y(M?.dim??0),M?.gamma??1),d("uFaceLight",M?.shine??0,M?.sheen??0,M?.hairline??0,M?.hairlineCap??0),d("uFaceMore",y(M?.share??1),Math.max(0,M?.frost??f?.blur??0)/h,Math.max(1,M?.spread??3)/h);const X=M?.tint;d("uFaceTint",X?.color[0]??0,X?.color[1]??0,X?.color[2]??0,y(X?.alpha??0)),d("uFaceMade",M?.split??0,M?.squircle?1:y(c?.body??0)),d("uFaceAim",M?.kitLight!==void 0?-1:(M?.follow??0)*Aa(o).mix),d("uFaceCast",M?.shadow.y??0,M?.shadow.sigma??1,M?.shadow.alpha??0,f?.tab?.px??1)}d("uCssPx",1/h),d("uSize",p,w),d("uRoom",Math.max(0,o.room?.x??0)*l,Math.max(0,o.room?.top??0)*l),d("uUnit",h*l),d("uDevicePx",1/(h*l)),d("uCenter",o.cx/h,o.cy/h),d("uHalf",Math.max(o.hx/h,.5),Math.max(o.hy/h,.5));const ve=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)/h);d("uRadius",ve);const st=f?V?V.depth/h:o.band??0:0;d("uBand",st);const De=c=>Math.min(Math.max(c,st),Math.max(0,(Math.min(o.hx,o.hy)-.5)/h));d("uFieldRadius",De(ve));const[_o,Io,Ho,Go]=o.corners?o.corners.map(c=>Math.max(0,Math.min(c,o.hx-.5,o.hy-.5)/h)):[ve,ve,ve,ve];d("uCorners",_o,Io,Ho,Go),d("uFieldCorners",De(_o),De(Io),De(Ho),De(Go)),d("uBodyX",o.bodyX/h),d("uDrop",(o.droplet?.x??0)/h,(o.droplet?.r??0)/h,(o.droplet?.k??0)/h);const it=o.droplets,Yo=it?Math.min(ar.length,it.length):0;d("uDropCount",Yo);for(let c=0;c<Yo;c++)d(ar[c],it[c].x/h,it[c].y/h,it[c].r/h,it[c].k/h);const W=o.blob;d("uBlob",(W?.x??0)/h,(W?.y??0)/h,(W?.hx??0)/h,(W?.hy??0)/h),d("uBlobShape",(W?.r??0)/h,(W?.k??0)/h),d("uBlobNeck",(W?.neck?.x??0)/h,(W?.neck?.w??0)/h),d("uBlobFade",W?.fade?.amount??0,W?.fade?.reach??.5);const we=W?.material;d("uBlobMat",y(we?.frost??0),Math.max(0,we?.blur??0)/h,Math.max(.05,we?.bendCurve??1.6),.35*Math.max(.05,we?.bendDepth??1)),d("uBlobLine",Math.max(0,we?.borderWidth??0)/h,y(we?.borderAlpha??0),we?1:0,y(we?.borderShade??1));const Ua=we?.color??o.color;d("uBlobLook",Ua[0],Ua[1],Ua[2],Math.max(0,we?.saturation??o.tune?.saturation??1)),d("uBevel",Math.max(o.bevel,2));const le=o.tune??{};d("uRim",.55*o.strength*(le.rim??1)),d("uCaustic",.08*o.strength*(le.caustic??1)),d("uInner",.1*o.strength*(le.inner??1)),d("uTopRefl",.3*o.strength*(le.reflection??1)),d("uTopBase",.02*o.strength*(le.reflection??1)),d("uRimWidth",Math.max(.05,le.rimWidth??1)),d("uFresnel",.02*(le.fresnel??1));const qo=o.reflection?y(o.reflection.height*E.reach,E.reachMin,Math.max(E.reachMin,E.reachMax)):0,jr=Math.max(.01,E.depth)*Math.max(1,Math.min(o.hx,o.hy,qo||1/0))/h;d("uMirror",y(E.line)*H,E.band*H,jr,y(E.dim)),d("uSoft",Math.max(0,E.soft)*qo/h);const Da=Math.max(E.near+E.mid+E.far,.001);d("uSeen",E.near/Da,E.mid/Da,E.far/Da,Math.max(0,E.gain)),d("uBounce",Math.max(0,E.bounce),y(E.tint)*pe),d("uFall",Math.max(.05,E.fall)),d("uUnder",Math.max(0,E.under),Math.max(E.under+.001,E.underFull)),d("uBendCurve",Math.max(.05,le.bendCurve??1.6)),d("uEdgeBand",.35*Math.max(.05,le.bendDepth??1)),d("uSaturation",Math.max(0,le.saturation??1)),d("uFrostEdge",Math.max(.05,le.frostEdge??1)),d("uShadow",o.shadow*o.strength),d("uShadowSoft",o.shadowSoftness),d("uShadowOffset",o.shadowOffset),d("uShadowFlush",o.shadowFlush?1:0),d("uSurface",...o.surface),d("uColor",...o.color),d("uEdgeClear",o.edgeClear),d("uBorder",...o.border??o.color);const Xa=o.outline&&o.outline.alpha>0?Math.max(0,o.outline.width):0;d("uBorderWidth",o.border?(Math.max(0,o.borderWidth??1)+Xa)/h:0),d("uOutline",...o.outline?.color??o.color,Xa?y(o.outline.alpha):0),d("uOutlineWidth",Xa/h),d("uBorderAlpha",y(o.borderAlpha??1));const{aim:Wo,mix:Vr}=Aa(o);d("uLightDir",Math.cos(Wo),Math.sin(Wo)),d("uLightMix",Vr);const Ae=o.glow??go(e);d("uGlow",(Ae?.x??0)/h,(Ae?.y??0)/h,(Ae?.r??0)/h,Math.max(0,Ae?.amount??0)),d("uGlowHalo",Ae?.halo?Ae.halo.around==="blob"&&W?2:1:0,y(Ae?.halo?.amount??0)),d("uGlowBlob",y(Ae?.blob??1));let B=oe.get(e);const Xe=o.lightOf&&o.lightOf!==e?oe.get(o.lightOf):void 0;if(B&&(B.lent=!!Xe),Xe)B={...Xe,x:Xe.x+Xe.sx-Xe.bodyX-o.screenX,y:Xe.y+Xe.sy-o.screenY};else if(o.pointerLight!==!1){if(!B){const X=K(e);B={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!X&&getComputedStyle(X).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},oe.set(e,B)}B.sx=o.screenX+o.bodyX,B.sy=o.screenY,B.hx=o.hx,B.hy=o.hy,B.bodyX=o.bodyX,B.blob=W?{x:W.x,y:W.y,hx:W.hx,hy:W.hy}:null;const c=B.press||L.id!==-1&&xo(e,B)&&Br(e);c!==B.press&&(ka=!0,c&&(B.x=L.x-o.screenX,B.y=L.y-o.screenY,B.onBlob=mo(B)&&(Math.abs(L.x-B.sx)>B.hx||Math.abs(L.y-B.sy)>B.hy))),B.press=c}const St=B?yo(B,o):null;St?d("uLight",St[0]/h,St[1]/h,St[2]/h,St[3]):d("uLight",0,0,1,0);const ze=e.button===!0&&Oe.on?ke.get(e):void 0,$e=ze?Math.min(Vt,ze.length/rt):0;d("uNearCount",$e),$e&&d("uNearFade",Math.max(.01,Oe.lightFade));for(let c=0;c<$e;c++){const X=Jt[c];for(let G=0;G<X.length;G++){const Z=c*rt+G*4;d(X[G],ze[Z],ze[Z+1],ze[Z+2],ze[Z+3])}d(Ur[c],ze[c*rt+rt-2],ze[c*rt+rt-1])}for(const c of o.shows??[])d("uShows",c.x,c.y,c.w,c.h);if(b&&u.sent.length===J.length&&J.every((c,X)=>c===u.sent[X]))return;u.still=!v&&o.face&&o.face.bezel>0&&(o.face.share??1)>=1&&!((f?.tab?.lift??0)>0)&&Wr(u.sent)?u.still+1:0,u.sent=J.slice(),u.clear=!1;const Ke=Sr(p,w);a.activeTexture(a.TEXTURE0);const oa=!!f&&!lr(o,l,$e);g&&v?g.held=_e(g.back,v.back.canvas,!0,U,oa,o.face?ne.face:ne.clear):a.bindTexture(a.TEXTURE_2D,g?.back.tex??Le.back),g?.back.tex&&(oa&&!v&&!g.levels&&(a.generateMipmap(a.TEXTURE_2D),u.still=0),(oa||v)&&(g.levels=oa)),a.activeTexture(a.TEXTURE1),g&&v?.front&&P?_e(g.front,v.front.canvas,!1):a.bindTexture(a.TEXTURE_2D,I&&g?.front.tex||Le.front),N&&ge?([N.pic,N.was]=[N.was,N.pic],a.activeTexture(a.TEXTURE5),_e(N.next,he.canvas,!0)):N&&(a.activeTexture(N.since?a.TEXTURE5:a.TEXTURE2),_e(N.since?N.next:N.pic,he.canvas,!0)),be?.since&&(nt>=1?sa(be):dr(be,nt)),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,be?.pic.tex||Le.back);const Be=da(o,l),$o=Be?Math.ceil(p/Be)+1:0,Ko=Be?Math.ceil(w/Be)+1:0,jo=Be>0&&xr($o,Ko),D=Ka(Xt(o,$e>0,jo));if(!D)return Oo(a.isContextLost()?void 0:null);ja(D),Er(D);const Vo=qe.get(e);Vo&&!u.still&&(Vo.colours=0);const Q=u.still>=Fo.after&&D.keptAt?$r(e,o,l,p,w,$e):void 0,je=Q?.colours===3;if(D.reads&&!je&&(a.uniform3f(D.keptAt,0,0,0),D.reads=!1),jo&&!je){const c=1/(Be*R.w),X=1/(Be*R.h);a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,Le.front),a.bindFramebuffer(a.FRAMEBUFFER,R.fbo),a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.viewport(0,0,$o,Ko),a.uniform4f(D.frostPassAt,1,Be,c,X),a.uniform2f(D.origin,0,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindTexture(a.TEXTURE_2D,R.tex),a.uniform4f(D.frostPassAt,2,Be,c,X),D.frostPassHeld=2}else D.frostPassHeld&&(a.uniform4f(D.frostPassAt,0,1,0,0),D.frostPassHeld=0);Q&&!je&&(a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,la),a.bindFramebuffer(a.FRAMEBUFFER,Ro),a.framebufferTextureLayer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,Q.tex,0,Q.colours++),a.viewport(-Q.x,-Q.y,p,w),a.uniform3f(D.keptAt,Q.colours,Q.x,Q.y),a.uniform2f(D.origin,-Q.x,-Q.y),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),D.reads=!0),(je||D.reads)&&(je&&(a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,Q.tex)),a.uniform3f(D.keptAt,je?4:0,Q?.x??0,Q?.y??0),D.reads=je);const Jo=Hr(o,l,p,w,$e,!!Ae?.halo)??{x:0,y:0,w:p,h:w},Qo=o.shows?Gr(o.shows,Jo,l):[Jo];a.uniform2f(D.origin,Ke.x,Ke.y),a.viewport(Ke.x,Ke.y,p,w),a.enable(a.SCISSOR_TEST);for(const c of Qo)a.scissor(Ke.x+c.x,Ke.y+w-c.y-c.h,c.w,c.h),a.drawArrays(a.TRIANGLES,0,3);a.disable(a.SCISSOR_TEST),D.warm=!0,Ye.push({v:e,...Ke,w:p,h:w,only:Qo}),e.canvas.settle=wt,e.drawn?.()},Tt=new Set,ko=e=>{let t=!1;for(const r of[...Tt])r(e)?t=!0:Tt.delete(r);return t};let Zt=!1,ea=0;const Ao=e=>{const t=ea?Math.min((e-ea)/1e3,.03333333333333333):.016666666666666666;ea=e,Zt=ko(t),Zt?requestAnimationFrame(Ao):ea=0},Bo=()=>{Zt||!Tt.size||(Zt=!0,requestAnimationFrame(Ao))};let Ue=0,ta=0;const Kr=e=>{if(Ue=0,ie)return;for(const f of $.keys()){const b=f.visible?Ht(va(f)):void 0;b?.ready===void 0&&b&&ht(b)&&xa(b)}gt.clear();const t=ta?Math.min((e-ta)/1e3,1/30):1/60;ta=e;const r=ho.matches,n=k.active&&!r?1:0,s=k.mix;k.mix+=(n-k.mix)*Math.min(1,t*6),Math.abs(k.mix-n)<.002&&(k.mix=n);const i=k.moved||k.mix!==s,o=k.slid;k.moved=k.slid=!1;let u=k.mix!==n;ut=Ya||u,ko(t)&&(u=ut=!0);const l=[];let m=!1,p=!1,w=Qt;Qt=!1;for(const f of j){if($.size&&wr(f,e)){f.visible&&(p=!0);continue}const b=f.step(t,r),g=Pr(f,t,r),v=b||g,P=Lr(f,t,r),I=Nr(f,t,r),T=P||I;(v||T)&&(u=ut=!0);const U=f.button===!0;U&&f.visible!==Ca.has(f)&&(w=!0);let pe=Lt.delete(f);if(!f.visible)continue;const H=f.repaint===!0;if(f.around==="changed"){const N=te.get(f);N&&m?p=!0:(f.around=void 0,N&&(m=pe=N.due=!0))}const F=o&&!i&&Cr(f),q=i||o&&!F;if(F&&U&&(w=!0),v||T||f.dirty||H||q||pe){const N=!(v||T||f.dirty||H||q),ge=f.dirty;f.dirty=!1,f.repaint=!1;const be=!(v||T||ge||H);if(U?l.push({v:f,refresh:ge,repaint:v||ge||H,kept:N,lightOnly:be}):Pa(f,ge,v||ge||H,void 0,N,be),ie)return}}if(l.length||w){const f=new Map;for(const v of l)f.set(v.v,v.v.lens(v.refresh));const{changed:b,regrouped:g}=Or(f);for(const v of l)Pa(v.v,v.refresh,v.repaint||g.has(v.v),f.get(v.v),v.kept,v.lightOnly&&!b.has(v.v)&&!g.has(v.v));for(const v of b)v.visible&&!$.has(v)&&!l.some(P=>P.v===v)&&Pa(v,!1,g.has(v),f.get(v))}if(Fr(u),ka&&(u=!0),ka=!1,u)for(const f of na)f.busy=!0;if(na.length=0,Ya=u,u)A();else{Ue||(ta=0);let f=!1;for(const[b,g]of te)g.busy&&(g.busy=!1,g.due=!0,g.at=0,b.repaint=!0,f=!0);f&&A()}(Lt.size||p)&&A(),Ue||fo();const h=$.size>0&&pt();oo&&!h&&Ge(),oo=h},A=()=>{!Ue&&!ie&&(Ue=requestAnimationFrame(Kr))},aa=()=>{for(const e of j)e.dirty=!0;A()},Co=120,ee={at:0,timer:0,boxes:new Set,beside:new Set},Lo=()=>{const e=Co-(performance.now()-ee.at);if(e>1){ee.timer=window.setTimeout(Lo,e);return}ee.timer=0,ee.boxes.clear();let t=!1;for(const r of ee.beside)j.has(r)&&(r.around="changed",t=!0);ee.beside.clear(),t&&A()};window.addEventListener("scroll",e=>{const t=e.target instanceof Element?e.target:null;if(!(!t||!te.size)){if(!ee.boxes.has(t)){ee.boxes.add(t);let r;for(const[n,s]of te){if(!n.visible||!s.w||ee.beside.has(n)||t.contains(n.canvas))continue;r??=t.getBoundingClientRect();const i=n.canvas.getBoundingClientRect();r.right>i.left-s.reach&&r.left<i.right+s.reach&&r.bottom>i.top-s.reach&&r.top<i.bottom+s.reach&&(ee.beside.add(n),n.around="moving")}}ee.at=e.timeStamp,ee.timer||(ee.timer=window.setTimeout(Lo,Co))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(k.x=e.clientX,k.y=e.clientY,k.active=!0,k.moved=!0,A())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{k.active=!1,k.moved=!0,A()}),window.addEventListener("pointerdown",e=>{if(e.button!==0||ho.matches||!(e.target instanceof Node)||Oa.has(e))return;let t=null,r=null;for(const i of j){const o=K(i);if(!(i.pull!==!0||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(xe.get(i)?.by)return;(!r||r.contains(o))&&(t=i,r=o)}}if(!t||!r)return;const n=bo(t);if(!n.moved){const i=getComputedStyle(r).translate;n.own=!i||i==="none"?null:i.split(" ")}const s=vo(r,n);n.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:s.x,cy:s.y,lastX:s.x,lastY:s.y,size:Math.max(r.offsetWidth,r.offsetHeight)},n.driftX=n.driftY=0,t.held=!0,A()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(const t of xe.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,A())},{passive:!0,capture:!0});const No=e=>{for(const[t,r]of xe)r.by?.id===e.pointerId&&(wo(t,r),A())};window.addEventListener("pointerup",No,{passive:!0,capture:!0}),window.addEventListener("pointercancel",No,{passive:!0,capture:!0});const Po=()=>{k.moved=!0,A()};window.addEventListener("pointermove",e=>{e.pointerId===L.id&&(L.x=e.clientX,L.y=e.clientY,L.over=e.target,k.slid=!0,A())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{e.button!==0||Oa.has(e)||(L.x=e.clientX,L.y=e.clientY,L.over=e.target,L.id=e.pointerId,Po())},{passive:!0,capture:!0});const Uo=e=>{if(e.pointerId===L.id){L.id=-1,L.over=null;for(const t of oe.values())t.press=!1;Po()}};window.addEventListener("pointerup",Uo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Uo,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||Oa.has(e)||!(e.target instanceof Node))return;const t=e.target instanceof Element?e.target.closest(po):null,r=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null;let n=null,s=null;for(const o of j){const u=K(o);!u||u.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(o.button===!0||!!o.flash?!(o.pressArea??u).contains(e.target):!r||o.choices===!1||!o.visible||!u.contains(r))||(!s||s.contains(u))&&(n=o,s=u)}const i=n&&Mt(n,e.clientX,e.clientY,n.button===!0||n.flash?void 0:r??void 0);i&&(i.by=e.pointerId)},{passive:!0,capture:!0});const Do=e=>{for(const t of Re.values())t.by===e.pointerId&&(t.by=-1,A())};window.addEventListener("pointerup",Do,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Do,{passive:!0,capture:!0});const Xo=e=>{if(e.key!==" "&&e.key!=="Enter")return;const t=e.type==="keydown";if(t&&e.repeat)return;if(!t){for(const u of Re.values())u.key=!1;return A()}const r=document.activeElement;if(!r)return;const n=r.closest(po),s=n&&!n.matches('[data-disabled], [aria-disabled="true"]')?n:null;let i=null,o=null;for(const u of j){const l=K(u);if(!(!l||l.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(u.button===!0){if(!r.contains(u.canvas))continue;const m=Mt(u);m&&(m.key=!0)}else s&&u.choices!==!1&&u.visible&&l.contains(s)&&(!o||o.contains(l))&&(i=u,o=l)}if(i&&s){const u=s.getBoundingClientRect(),l=Mt(i,u.left+u.width/2,u.top+u.height/2,s);l&&(l.key=!0)}A()};window.addEventListener("keydown",Xo,!0),window.addEventListener("keyup",Xo,!0),window.addEventListener("focusout",()=>{for(const e of Re.values())e.key=!1;A()},!0);const zo=e=>{if(e.key!==" "&&e.key!=="Enter")return;const t=e.type==="keydown";if(t&&e.repeat)return;const r=document.activeElement;for(const[n,s]of oe){const i=t&&!s.free&&!!r&&r.contains(n.canvas);i&&!s.key&&!s.press&&(s.x=s.bodyX,s.y=0),s.key=i}A()};window.addEventListener("keydown",zo,!0),window.addEventListener("keyup",zo,!0),window.addEventListener("focusout",()=>{for(const e of oe.values())e.key=!1;A()},!0),new MutationObserver(aa).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(aa).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",aa),window.addEventListener("resize",aa,{passive:!0});const Oo=e=>{if(!ie){ie=!0;for(const{v:t}of Ye)delete t.canvas.settle;Ye.length=0;for(const t of j)t.lost(),t.ctx.clearRect(0,0,t.canvas.width,t.canvas.height);for(const[t,r]of xe){const n=K(t);t.held=!1,n&&r.moved&&(n.style.translate=""),n&&r.scaled&&(n.style.scale="")}xe.clear(),Bo(),Je=e}};x.addEventListener("webglcontextlost",()=>Oo(void 0));for(const e of kt.splice(0))It(e,!0);return z||It([]),{prepare:It,add:e=>{j.add(e),Qt=!0,e.parts&&(It(e.parts),vr(e)&&$.set(e,{since:0})),A()},remove:e=>{e.canvas.settle&&wt(),delete e.canvas.shows,j.delete(e),fo(),$.delete(e)&&Ge(),oe.delete(e),Re.delete(e),e.button===!0&&(Qt=!0,A()),ke.delete(e),Ca.delete(e),e.near=void 0;const t=xe.get(e);if(t){xe.delete(e),e.held=!1;const s=K(e);s&&t.moved&&(s.style.translate=""),s&&t.scaled&&(s.style.scale="")}const r=te.get(e);r&&(te.delete(e),Lt.delete(e),clearTimeout(r.timer),a.deleteTexture(r.pic.tex),a.deleteTexture(r.was.tex),a.deleteTexture(r.next.tex)),Na(e);const n=et.get(e);n&&(et.delete(e),a.deleteTexture(n.back.tex),a.deleteTexture(n.front.tex))},wake:A,light:(e,t)=>{e.button===!0||t?.press?Mt(e,void 0,void 0,void 0,t?.on,t?.press===!0&&e.button!==!0,t?.brief):Mt(e,void 0,void 0,t?.on??K(e)??void 0,void 0,!1,t?.brief)},lit:e=>(Re.get(e)?.glow.x??0)>.004||(oe.get(e)?.glow.x??0)>.004,drive:e=>(Tt.add(e),ie?Bo():A(),()=>{Tt.delete(e)}),awaits:e=>[...$.keys()].some(t=>t.visible&&K(t)===e),resolveColor:Ar}}let Je;const kt=[];function yn(...x){if(Je)return Je.prepare(x,!0);if(Je===null||kt.some(z=>z.join()===x.join())||(kt.push(x),kt.length>1))return;const a=()=>{kt.length&&sn()},S=()=>window.setTimeout(()=>typeof requestIdleCallback=="function"?requestIdleCallback(a,{timeout:4e3}):a(),1e3);document.readyState==="complete"?S():window.addEventListener("load",S,{once:!0})}const Mn=x=>(x.settle?.(),x);function sn(){return typeof window>"u"?null:(Je===void 0&&(Je=nn()),Je)}export{un as B,tn as D,xn as G,Oa as H,ye as L,pn as M,_ as P,fn as Q,cn as S,mn as T,ra as a,gn as b,y as c,Rt as d,Zo as e,At as f,sn as g,ln as h,_a as i,Mn as j,tr as k,Bt as l,bn as m,yn as n,dn as o,Qr as p,vn as r,wn as s,hn as t};
