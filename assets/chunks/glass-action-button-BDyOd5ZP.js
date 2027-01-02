import{r as le,j as W}from"./client-C42KW-Vk.js";import{B as It}from"./button-YjiGQIZu.js";import{r as Nt}from"./index-F2pGANHr.js";import{h as Ot,u as Wt,D as qt,G as Gt}from"./glass-layer-pez6IkwD.js";import{g as Ht,c as G,s as mt}from"./engine-BAregJwx.js";import{G as et,l as $t,a as Xt,b as jt,R as Yt}from"./glass-gather-CsIi6n8S.js";const $e={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},Et={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}};function Vt(t){for(const e in $e)if($e[e]===t)return Et[e];return t}const Ue={colour:.6,blur:.35,trail:.5};function Kt(t){const e={...t};return e.strength*=Ue.colour,e.rimStrength*=Ue.colour,e.hairlineOpacity*=Ue.colour,e.gatherGlow*=Ue.colour,e.blur*=Ue.blur,e.blurBehind*=Ue.trail,(t.palette===$e.mono||t.palette===Et.mono)&&(e.hairlineOpacity=0),e.palette=Vt(t.palette),e}function Zt(t){const e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:$e.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:$e.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function Tt(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function ut(t,e,n,i){const a=(r,l,d)=>{const o=1-r;return 3*o*o*r*l+3*o*r*r*d+r*r*r};return r=>{if(r<=0)return 0;if(r>=1)return 1;let l=0,d=1;for(let o=0;o<24;o++){const s=(l+d)/2;a(s,t,n)<r?l=s:d=s}return a((l+d)/2,e,i)}}const At=ut(.22,1,.36,1);let He=[.22,1,.36,1],pt=At;function Qt(t){const e=t.easeX1??.22,n=t.easeY1??1,i=t.easeX2??.36,a=t.easeY2??1;return e===.22&&n===1&&i===.36&&a===1?At:((e!==He[0]||n!==He[1]||i!==He[2]||a!==He[3])&&(He=[e,n,i,a],pt=ut(Math.min(Math.max(e,0),1),n,Math.min(Math.max(i,0),1),a)),pt)}const gt=ut(.42,0,.58,1),J=(t,e,n)=>{const i=Math.min(Math.max((n-t)/(e-t),0),1);return i*i*(3-2*i)};function St(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}const tt=60,Jt=1.4,en=.22,tn=.5,nn=100,an=.45,rn=.2,on=.55;function sn(t,e,n,i,a,r,l){const d=Tt(a),o=Math.min(Math.max(t,0),1)*d,s=o-a.anticipation,y=J(0,Math.max(a.anticipation,.001),o),h=Math.min(Math.max(s/a.travel,0),1),v=Qt(a)(h),A=a.type==="center",I=a.type==="horizontal",B=A?1:Jt,S=e.x+e.w/2,g=e.y+e.h/2,L=Math.min(e.w,e.h)/2,u=I?e.h:e.w,c=A?0:Math.max(0,u/2-L),p=I?Math.PI/2:0,_=Math.cos(p),P=Math.sin(p);let F=0;const X=F*u/2*a.orientation,H=F*a.orientation*an,Z=p+H,ae=J(0,.45,v),ee=Math.cos(Z),ie=Math.sin(Z);let U=0;for(let z=0;z<4;z++){const N=(z&1?n:0)-S-X*_,M=(z&2?i:0)-g-X*P;U=Math.max(U,Math.hypot((ee*N+ie*M)*B,-ie*N+ee*M))}const $=U+(a.swell+tt)*B,R=1-J(rn,on,h),j=L+Math.max(a.launchGap,0),Q=s<0?j+a.inhale*(1-y):j+($+nn-j)*v,Y=Math.min(tn*Math.max(a.gatherGlow,0),1),te=L-a.rimSoftness,re=U+(a.rimSoftness+a.swell)*B,f=l??St(),ne=J(0,.1,v);return f.ox=S+X*ne*_,f.oy=g+X*ne*P,f.tilt=p+H*ne,f.spine=c*(1-ae),f.radius=Q,f.moved=v,f.squash=1+(B-1)*J(0,.5,v),f.time=o,f.energy=J(0,.05,h)*R,f.swell=a.swell*J(0,.3,v),f.width=n,f.height=i,f.gravity=a.pull*y*(1-J(0,en,s)),f.glow=s<0?Y*y:(Y+(1-Y)*J(0,.07,h))*R,f.clearRadius=te+(re-te)*gt((s-a.linger)/Math.max(a.rimFade,.01)),f.hairClearRadius=te+(re-te)*gt((s-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),f.rim=a.rimStrength*J(0,.1,h)*(1-J(.9,1,o/d)),f.sparkle=J(0,Math.max(a.anticipation,.001)*.35,o),f.flying=Math.max(s,0),f.launched=s>0,f.hasCleared=Q>$,f.ring=A,f.sideways=I,f.hold=A?L:0,f}const ze=7,ln=new Float32Array(ze*3),rt=(t,e,n)=>{const i=Math.sin(t*e+n)*43758.5453;return i-Math.floor(i)};function vt(t,e,n,i,a){const r=Math.max(e/2-i,0),l=Math.max(n/2-i,0),d=4*(r+l+.5*Math.PI*i),o=ln;for(let s=0;s<ze;s++){const y=rt(s,12.9898,1.3),h=rt(s,78.233,4.1),v=rt(s,39.425,2.7),A=d*(s+.35*y)/ze+t*(-22+44*h)*(1+2*a),I=d/ze*(.2+.25*v),B=(.25+.3*a)*Math.sin(t*(1.1+1.2*y)*(1+a)+s*2.4);o[s*3]=A,o[s*3+1]=I,o[s*3+2]=(.2+2.6*h)*(1+B)}return o}const cn=.22,un=.3,Ke=(t,e,n)=>{const i=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return i-Math.floor(i)};function hn(t){const e=[];for(let n=0;n<Math.round(t.particleCount);n++){const i=n+1,a=l=>i*l%1,r=a(.5497004779);e.push({index:i,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*a(.6457513111)),size:t.particleSize*(.55+.45*r*r),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function dn(t,e,n,i,a={x:0,y:0,a:0}){const r=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),l=t.brightness*(.7+.3*r),d=Math.min(Math.max(i.particleSpread,0),1),o=n.x+n.w/2,s=n.y+n.h/2;if(!e.launched){const u=e.time/t.hop+t.hopOffset,c=Math.floor(u),p=u-c,_=J(0,.25,p)*(1-J(.55,1,p)),P=1-J(i.anticipation*.75,i.anticipation,e.time),F=e.sparkle*_*P*l*i.gatherDots;if(e.ring){const f=Ke(t.index,c,1)*2*Math.PI,ne=Math.min(n.w,n.h)/2+i.particleGap+i.particleFlight,N=ne+Math.max(i.particleReach-ne,0)*Ke(t.index,c,2)-i.particleFlight*p*p;return a.x=o+Math.cos(f)*N,a.y=s+Math.sin(f)*N,a.a=F,a}const X=(e.sideways?n.h:n.w)/2,H=(e.sideways?n.w:n.h)/2,Z=(Ke(t.index,c,1)*2-1)*(X+24),ae=i.particleGap+i.particleFlight,ee=ae+Math.max(i.particleReach-ae,0)*Ke(t.index,c,2),ie=Math.min(n.w,n.h)/2,U=H+ee,$=Math.min(Math.max(Z,-X+ie),X-ie),R=e.sideways?o+U:o+Z,j=e.sideways?s+Z:s-U,Q=(e.sideways?o+H:o+$)-R,Y=(e.sideways?s+$:s-H)-j,te=Math.max(Math.hypot(Q,Y),1),re=i.particleFlight*p*p;return a.x=R+Q/te*re,a.y=j+Y/te*re,a.a=F,a}const h=(1-J(t.life*.55,t.life,e.flying))*l,v=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){const u=Math.min(n.w,n.h)/2,c=u+((e.radius-u)*t.pace+t.drift*e.flying)*d,p=Math.cos(t.heading),_=Math.sin(t.heading);return a.x=e.ox+p*c-_*v,a.y=e.oy+_*c+p*v,a.a=h,a}const A=Math.min(n.w,n.h)/2,I=1+cn*e.moved*t.pace*d,B=t.column*(e.sideways?n.h:n.w)/2*I+v,S=(A+(e.radius-A)*t.pace*d)*(1-un*t.column*t.column)+t.drift*e.flying*d,g=Math.cos(e.tilt),L=Math.sin(e.tilt);return a.x=e.ox+g*B+L*S,a.y=e.oy+L*B-g*S,a.a=h,a}function ot(t){const e=o=>{const s=o/255;return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)},[n,i,a]=[e(t[0]),e(t[1]),e(t[2])],r=Math.cbrt(.4122214708*n+.5363325363*i+.0514459929*a),l=Math.cbrt(.2119034982*n+.6806995451*i+.1073969566*a),d=Math.cbrt(.0883024619*n+.2817188376*i+.6299787005*a);return[.2104542553*r+.793617785*l-.0040720468*d,1.9779984951*r-2.428592205*l+.4505937099*d,.0259040371*r+.7827717662*l-.808675766*d]}const st=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,fn=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,mn=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,pn=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[${ze}];
out vec4 outColor;

const float coverZone = ${tt.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${ze}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,gn=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,vn=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function xt(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function Ze(t,e,n){const i=t.createProgram();t.attachShader(i,xt(t,t.VERTEX_SHADER,e)),t.attachShader(i,xt(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(i,0,"aPos"),t.bindAttribLocation(i,0,"aDot"),t.linkProgram(i);const a=new Map;return{p:i,loc:l=>(a.has(l)||a.set(l,t.getUniformLocation(i,l)),a.get(l))}}const xn=["uC0","uC1","uC2","uR0","uR1","uR2"],Le=7;function wt(t){const e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class wn{constructor(e,n={}){this.canvas=e,this.screens={content:null,revealed:null},this.blank=null,this.sizePt={w:1,h:1},this.farBlur=-1,this.field=new Float32Array(19),this.dotsSize=0,this.pal=new Float32Array(27),this.palKey=null,this.ahead=new Float32Array(3),this.behind=new Float32Array(3),this.scratches=new Map,this.alpha=!!n.alpha;const i=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!i,this.gl=i,!i){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null,this.beside=null;return}this.beside=i.getExtension("KHR_parallel_shader_compile"),this.main=Ze(i,st,pn),this.blur=Ze(i,st,fn),this.copy=Ze(i,st,mn),this.dot=Ze(i,gn,vn),this.quad=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),this.dots=i.createBuffer(),i.flush()}get compiled(){const e=this.beside;return!e||[this.main,this.blur,this.copy,this.dot].every(n=>this.gl.getProgramParameter(n.p,e.COMPLETION_STATUS_KHR))}check(){const e=this.gl;for(const{p:n}of[this.main,this.blur,this.copy,this.dot]){if(e.getProgramParameter(n,e.LINK_STATUS)){e.getUniformLocation(n,"uTex");continue}for(const i of e.getAttachedShaders(n)??[])if(!e.getShaderParameter(i,e.COMPILE_STATUS))throw new Error(`shader: ${e.getShaderInfoLog(i)}`);throw new Error(e.getProgramInfoLog(n)||(e.isContextLost()?"context lost":"link"))}}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,n,i,a=!1){const r=this.gl,l=r.createTexture();return r.bindTexture(r.TEXTURE_2D,l),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i?r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,i):r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,a?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),a&&r.generateMipmap(r.TEXTURE_2D),l}target(e,n){const i=this.gl,a=this.texture(e,n),r=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),{tex:a,fb:r,w:e,h:n}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){const n=this.gl;n.useProgram(e.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(e,n,i,a,r){const l=this.gl,d=n/this.sizePt.w,o=a*d,s=Math.max(1,Math.round(o/5)),y=Math.max(1,Math.round(n/s)),h=Math.max(1,Math.round(i/s));let v=r;(!v||v.w!==y||v.h!==h)&&(this.drop(v),v=this.target(y,h));const A=this.scratch(y,h);l.viewport(0,0,y,h),l.bindFramebuffer(l.FRAMEBUFFER,v.fb),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.useProgram(this.copy.p),l.uniform1i(this.copy.loc("uTex"),0),l.uniform1f(this.copy.loc("uLod"),Math.log2(s)),this.quadDraw(this.copy);const I=o/s;return l.useProgram(this.blur.p),l.uniform1i(this.blur.loc("uTex"),0),l.uniform1f(this.blur.loc("uSigma"),Math.max(I,.01)),l.bindFramebuffer(l.FRAMEBUFFER,A.fb),l.bindTexture(l.TEXTURE_2D,v.tex),l.uniform2f(this.blur.loc("uStep"),1/y,0),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,v.fb),l.bindTexture(l.TEXTURE_2D,A.tex),l.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,null),v}scratch(e,n){const i=`${e}x${n}`;let a=this.scratches.get(i);if(!a){for(const[r,l]of this.scratches){if(this.scratches.size<2)break;this.drop(l),this.scratches.delete(r)}a=this.target(e,n),this.scratches.set(i,a)}return a}setScreen(e,n,i,a,r="content"){if(!this.ok)return;const l=this.gl,{w:d,h:o}=wt(e);this.sizePt.w=n,this.sizePt.h=i;let s=this.screens[r];s&&(s.w!==d||s.h!==o)&&(this.dropScreen(s),s=null),s?(l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,0,0,l.RGBA,l.UNSIGNED_BYTE,e),l.generateMipmap(l.TEXTURE_2D)):s={sharp:this.texture(d,o,e,!0),near:null,far:null,w:d,h:o},s.near=this.blurred(s.sharp,s.w,s.h,Le,s.near),s.far=this.blurred(s.sharp,s.w,s.h,Math.max(a,Le),s.far),this.screens[r]=s,this.farBlur=a}setSize(e,n){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(n,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,n,i,a){if(!this.ok)return;const r=this.screens[e];if(!r)return;const{w:l,h:d}=wt(n);if(i<0||a<0||i+l>r.w||a+d>r.h)return;const o=this.gl;o.bindTexture(o.TEXTURE_2D,r.sharp),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texSubImage2D(o.TEXTURE_2D,0,i,a,o.RGBA,o.UNSIGNED_BYTE,n),o.generateMipmap(o.TEXTURE_2D)}reblur(e){if(!this.ok)return;const n=this.screens[e];n&&(n.near=this.blurred(n.sharp,n.w,n.h,Le,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,Le),n.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(const n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(e,Le),n.far))}}clear(){if(!this.ok)return;const e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){const e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,n,i,a,r={}){if(!this.ok)return;const l=this.screens.content;if(!l&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}const d=r.same?l:this.screens.revealed??l,o=this.gl,s=this.canvas.width,y=this.canvas.height;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,s,y),o.disable(o.BLEND);const h=this.main;o.useProgram(h.p);const v=l?null:this.blankTexture();for(let c=0;c<6;c++){const p=c<3?l:d,_=p?c%3===0?p.sharp:c%3===1?p.near.tex:p.far.tex:v;o.activeTexture(o.TEXTURE0+c),o.bindTexture(o.TEXTURE_2D,_),o.uniform1i(h.loc(xn[c]),c)}o.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),o.uniform2f(h.loc("uPx"),s,y);const A=!!e;if(o.uniform1i(h.loc("uLive"),A?1:0),!e){o.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}const I=l?Math.min(Math.max(r.gain??1,0),1):0,B=e.energy*I,S=e.gravity*I,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=B,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=S,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=e.ring?1:0,g[16]=e.hold,g[17]=e.launched?1:0,g[18]=e.hairClearRadius,o.uniform1fv(h.loc("uF"),g);const L=B>0;o.uniform1i(h.loc("uContent"),e.hasCleared?0:1),o.uniform1i(h.loc("uRevealed"),e.launched?1:0),o.uniform1i(h.loc("uLens"),L||S>0?1:0),o.uniform1i(h.loc("uSame"),r.same||d===l?1:0),o.uniform1i(h.loc("uRound"),r.round?1:0),o.uniform1f(h.loc("uFloor"),Math.min(Math.max(r.floor??(this.alpha?0:1),0),1)),o.uniform1f(h.loc("uRelease"),Math.max(r.release??0,0)),o.uniform1f(h.loc("uAmplitude"),n.amplitude),o.uniform1f(h.loc("uLensWidth"),n.lensWidth),o.uniform1f(h.loc("uAberration"),n.aberration),o.uniform1f(h.loc("uBlur"),L?Math.max(n.blur,Le):0),o.uniform1f(h.loc("uBlurAhead"),n.blurAhead),o.uniform1f(h.loc("uBlurBehind"),n.blurBehind),o.uniform1f(h.loc("uNear"),Le);const u=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let c=0;c<u;c++)this.pal.set(ot(n.palette.colors[c]),c*3);this.ahead.set(ot(n.palette.ahead)),this.behind.set(ot(n.palette.behind))}if(o.uniform3fv(h.loc("uPal"),this.pal),o.uniform1i(h.loc("uPalCount"),Math.max(u,1)),o.uniform3fv(h.loc("uAhead"),this.ahead),o.uniform3fv(h.loc("uBehind"),this.behind),o.uniform1f(h.loc("uLead"),n.lead),o.uniform1f(h.loc("uTail"),n.tail),o.uniform1f(h.loc("uStrength"),n.strength),o.uniform1f(h.loc("uRimWidth"),n.rimWidth),o.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),o.uniform1f(h.loc("uCorner"),n.cornerRadius),o.uniform1f(h.loc("uUneven"),n.rimUnevenness),o.uniform1f(h.loc("uPulse"),n.rimPulse),o.uniform1f(h.loc("uHairW"),n.hairlineWidth),o.uniform1f(h.loc("uHairO"),n.hairlineOpacity),o.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),o.uniform1f(h.loc("uLight"),r.light?1:0),o.uniform3fv(h.loc("uLumps"),i),this.quadDraw(h),a&&a.count>0){const c=this.dot;o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(c.p),o.uniform2f(c.loc("uSize"),this.sizePt.w,this.sizePt.h);const p=s/this.sizePt.w;o.uniform1f(c.loc("uScale"),p),o.uniform1f(c.loc("uLight"),r.light?1:0),o.uniform1f(c.loc("uPoint"),Math.ceil((n.particleSize+1)*p)+2),o.bindBuffer(o.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(o.bufferData(o.ARRAY_BUFFER,a.data.byteLength,o.DYNAMIC_DRAW),this.dotsSize=a.data.length),o.bufferSubData(o.ARRAY_BUFFER,0,a.data,0,a.count*3),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,3,o.FLOAT,!1,0,0),o.drawArrays(o.POINTS,0,a.count),o.disable(o.BLEND)}}prime(e,n,i,a,r={}){if(!this.ok)return;const l=this.gl;l.enable(l.SCISSOR_TEST),l.scissor(0,0,1,1),this.render(e,n,i,a,r),l.disable(l.SCISSOR_TEST),this.clear(),l.flush()}dispose(){if(!this.ok)return;const e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(const n of this.scratches.values())this.drop(n);this.scratches.clear();for(const n of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(n.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}const bn=["top","bottom","left","right","center"],Mt={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},yn=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,kt=200,nt=["pointerdown","wheel","keydown"],Rn=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,En=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;let Me;function Tn(){if(Me!==void 0)return Me;Me=null;const t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!e)return null;const n=(o,s)=>{const y=e.createShader(o);return y?(e.shaderSource(y,s),e.compileShader(y),y):null},i=n(e.VERTEX_SHADER,Rn),a=n(e.FRAGMENT_SHADER,En),r=e.createProgram();if(!i||!a||!r)return null;if(e.attachShader(r,i),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(a)),null;e.useProgram(r),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const l=e.getAttribLocation(r,"a");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);const d={};for(const o of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])d[o]=e.getUniformLocation(r,o);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),Me=void 0}),Pt(),Me={canvas:t,gl:e,at:d,hue:Math.random()*.4,born:performance.now()},Me}function Pt(){if(document.querySelector("style[data-sweep-css]"))return;const t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=yn,document.head.appendChild(t)}function at(t){const e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT);let n=e.nextNode();for(;n;){let i=!0;if(!t.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){const a=getComputedStyle(n),r=a.getPropertyValue("view-transition-name");r&&r!=="none"&&(n.setAttribute("data-sweep-unnamed",""),t.add(n)),i=a.display!=="none"}n=i?e.nextNode():An(e)}}function An(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Ft(t){for(const e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}let xe;const Sn=393*852,Mn=9e6,kn={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function Pn(){if(xe!==void 0)return xe;xe=null;const t=document.createElement("canvas");t.width=t.height=1;const e=new wn(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";const n=()=>{const a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},i={canvas:t,renderer:e,pictures:[n(),n()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(const a of i.pictures)a.remove();xe=void 0}),Pt();try{const a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);const r=a.sheet;r&&(r.insertRule("html[data-sweep]::view-transition-old(root) {}",0),r.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),i.cut=[r.cssRules[0],r.cssRules[1]])}catch{}return xe=i,i}function Fn(t){if(t.sure)return!0;try{return t.renderer.check(),t.sure=!0}catch(e){return t.renderer.lost||(console.warn("[sweep] the wave could not be made",e),xe=null),!1}}let bt=()=>{};function Ct(){bt(),bt=jt(t=>ke?!1:!t||ct?!0:(xe&&(xe.renderer.clearScreen("content"),xe.renderer.clearScreen("revealed"),xe.canvas.height=1),Me&&(Me.canvas.height=1),!1),Yt)}const Cn=t=>{const[e,n,i]=_t(t);return[e*255,n*255,i*255]},Qe=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function Ln(t,e){if(t){const[i,a,r,l]=[0,1,2,3].map(d=>Cn(t[d%t.length]));return{colors:[a,r,i,l,a,Qe(r,l,.5),Qe(a,i,.5)],ahead:l,behind:i}}const n=i=>[0,1,2].map(a=>G(e.a[a]+e.b[a]*Math.cos(2*Math.PI*(e.c[a]*i+e.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(i=>n(i/7)),ahead:Qe(n(.2),[255,255,255],.45),behind:Qe(n(.7),[0,0,0],.3)}}let _e=null;function _n(t){if(!_e){const r=document.createElement("canvas");r.width=r.height=1,_e=r.getContext("2d",{willReadFrequently:!0})}if(!_e)return!1;_e.clearRect(0,0,1,1),_e.fillStyle=t,_e.fillRect(0,0,1,1);const[e,n,i]=_e.getImageData(0,0,1,1).data,a=r=>(r/=255)<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4);return .2126*a(e)+.7152*a(n)+.0722*a(i)>.3}function Dn({point:t,keep:e,under:n,span:i,above:a,work:r,change:l,S:d,from:o,colors:s,taken:y,engine:h,w:v}){ke=!0;const A=e instanceof HTMLElement?e:null,I=A?.contains(document.activeElement)?document.activeElement:null;A&&(A.inert=!0);const B=()=>{!A||!A.inert||(A.inert=!1,I?.isConnected&&document.activeElement===document.body&&I.focus({preventScroll:!0}))},{canvas:S,renderer:g,pictures:L}=v,u=document.documentElement,c=innerWidth,p=innerHeight,_=y?.lean.canvas.isConnected?y:null,P=!_;let F=_?_.lean:P?null:Bt(t,i,e,a);const X=_?.gather??0,H=_?.haze??0,Z=Ut(e,t,d.sink,X),ae=()=>d.beat>0?Ie(d.beat):void 0,ee=o==="center",ie=ee?"center":o==="left"||o==="right"?"horizontal":"vertical",U=o==="right",$=o==="top",R=G(Math.sqrt(c*p/Sn),.6,2.2),j=c/R,Q=p/R,Y=Zt(ie),te=Y;for(const[m,E]of Object.entries({...ee&&!P?kn:null,...d.wave}))typeof E=="number"&&Number.isFinite(E)&&(te[m]=E);Y.palette=Ln(s,d.palette),Y.cornerRadius=0,Y.hairlineWidth/=Math.sqrt(R),Y.particleSize/=Math.sqrt(R);const re=_n(mt(document.body)),f=re?Kt(Y):Y,ne=Tt(f),z=hn(f),N={data:new Float32Array(z.length*3),count:0},M=St(),oe={x:0,y:0,a:0},D=ee&&n?.isConnected?n.getBoundingClientRect():null,Pe=U?c-t.x:t.x,me=$?p-t.y:t.y;let ce;if(ee)ce=D&&D.width>0?{x:D.left,y:D.top,w:D.width,h:D.height}:{x:Pe-29*R,y:me-29*R,w:58*R,h:58*R};else if(ie==="horizontal"){const m=p-48*R;ce={x:-20*R,y:(p-m)/2,w:40*R,h:m}}else{const m=c-48*R;ce={x:(c-m)/2,y:p-20*R,w:m,h:40*R}}const V={x:ce.x/R,y:ce.y/R,w:ce.w/R,h:ce.h/R},K=Math.min(2,devicePixelRatio||1,Math.sqrt(Mn/(c*p))),Re=Math.max(1,Math.round(c*K)),fe=Math.max(1,Math.round(p*K)),it=m=>m.hasAttribute("data-glass-skip")||m===e,Ee=(m,E)=>{const b=L[m];b.isConnected||document.body.appendChild(b),(b.width!==Re||b.height!==fe)&&(b.width=Re,b.height=fe);const C=b.getContext("2d");return C?(C.setTransform(U?-K:K,0,0,$?-K:K,U?Re:0,$?fe:0),C.globalAlpha=1,C.fillStyle=mt(document.body),C.fillRect(0,0,c,p),Ot(C,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:c,bottom:p},skip:it}),g.setScreen(b,j,Q,f.blur,E),!0):!1},De=(m=0,E=0)=>{const b=M.radius-tt;if(b<=0)return"none";const C=[],q=(T,O)=>C.push(`${(T-m).toFixed(1)}px ${(O-E).toFixed(1)}px`);for(const[T,O]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])q(T*c,O*p);const k=Math.cos(M.tilt),w=Math.sin(M.tilt);for(let T=0;T<=56;T++){const O=T/56*Math.PI*2,ve=((Math.cos(O)>=0?M.spine:-M.spine)+b*Math.cos(O))/M.squash,We=b*Math.sin(O),qe=(M.ox+k*ve-w*We)*R,Ge=(M.oy+w*ve+k*We)*R;q(U?c-qe:qe,$?p-Ge:Ge)}return`polygon(evenodd, ${C.join(", ")})`},Ne=tt+f.swell+12;let se="waiting";const Xe=performance.now();let ue=0,Fe=0,Oe=0,we=1,Te={gather:X,haze:H},pe=!1,ge=null,he=null;const be=new Set,ye=()=>{for(const m of v.cut??[])m.style.clipPath=""},Ae=()=>{const m=!!ge&&!M.hasCleared;ge?.skipTransition(),F?.end(),F=null,B(),m&&pe&&(pe=!1,Ee(1,"content"))},Se=m=>{Ae(),m instanceof PointerEvent&&m.isPrimary&&m.button===0&&Dt(m)},je=()=>{ge=null,he?.cancel(),he=null,ye();for(const m of nt)removeEventListener(m,Se,!0);u.removeAttribute("data-sweep"),Ft(be),e?.removeAttribute("data-sweep-kept"),se==="run"&&Ae()},Ye=()=>{Oe=performance.now(),we=Te.gather,se="run"},Be=m=>m.catch(()=>{}).then(()=>{Ae(),pe=!1,Ee(0,"content"),requestAnimationFrame(Ye)}),Ve=()=>{if(se="turn",!Fn(v)){Ce(),Promise.resolve().then(l).catch(()=>{});return}F?.still(),Ee(0,"content"),S.width!==Re&&(S.width=Re),S.height!==fe&&(S.height=fe),S.style.width=`${c}px`,S.style.height=`${p}px`,S.style.transform=U||$?`scale(${U?-1:1}, ${$?-1:1})`:"",g.clear(),document.body.appendChild(S),at(be),u.setAttribute("data-sweep",""),D&&e?.setAttribute("data-sweep-kept","");let m=Promise.resolve(),E=!1;const b=document.startViewTransition(async()=>{v.primed||g.prime(M,f,vt(0,j,Q,0,f.rimPulse),{data:new Float32Array(3),count:1}),v.primed=!0,m=Promise.resolve().then(l),E=!await Promise.race([m.then(()=>!0,()=>!0),Ie(kt).then(()=>!1)]),E||(pe=Ee(1,"revealed"),at(be))});ge=b,b.finished.catch(()=>{}).then(je),b.ready.then(()=>{if(E){b.skipTransition(),Be(m);return}if(D)try{he=u.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),he.pause()}catch{}for(const C of nt)addEventListener(C,Se,{capture:!0,passive:!0});Ye()},()=>{Be(m)})},Ce=()=>{F?.end(),F=null,Z.end(),ge?.skipTransition(),ye(),g.lost||g.clear(),S.remove(),ke=!1,Ct(),B()};Promise.all([r,Ie(P?0:d.gather)]).then(ae).then(()=>{ue=performance.now(),Fe=Te.gather,se="snap"},Ce);const x=D?Math.max(...[D.left,D.right].flatMap(m=>[D.top,D.bottom].map(E=>Math.hypot(m-(D.left+D.width/2),E-(D.top+D.height/2))))):0;return h.drive(()=>{if(!ke)return!1;const m=performance.now();let{gather:E,haze:b}=Te;if(P&&se==="snap")return Ve(),!0;if(P&&se==="waiting")return!0;if(se==="waiting"||se==="snap"){const C=G((m-Xe)/(d.gather+d.beat));if(E=X+Math.max(0,d.hold-X)*de(C)*C,b=H,se==="snap"){const q=Math.max(d.strike,Fe),k=q>0?d.snap*(1-Fe/q):0,w=k>0?G((m-ue)/k):1;if(E=Fe+(q-Fe)*Lt(w),b=H+(1-H)*de(w),w>=1)return Te={gather:E,haze:b},F?.lean(E,b),Z.to(E),Ve(),!0}}else if(se==="run"){if(g.lost)return Ce(),!1;const C=m-Oe,q=G(C/(ne*1e3)),k=Math.max(0,1-Math.max(0,C-f.anticipation*1e3)/Math.max(1,d.letGo))**2;if(E=we*k,b=Math.min(1,we)*k,q>=1)return Ce(),!1;if(sn(q,V,j,Q,f,null,M),ge){if(M.hasCleared)Ae();else if(v.cut){v.cut[0].style.clipPath=De();const T=F?.canvas.getBoundingClientRect();v.cut[1].style.clipPath=T?De(T.left,T.top):""}he&&(he.currentTime=de(G((M.radius*R-x-24)/(.3*p)))*1e3)}let w=0;for(const T of z)dn(T,M,V,f,oe),!(oe.a<=.002)&&(N.data[w*3]=oe.x,N.data[w*3+1]=oe.y,N.data[w*3+2]=Math.floor(T.size*10)+Math.min(oe.a,.999),w++);N.count=w,g.setSize(j,Q),g.setBlur(f.blur),g.render(M,f,vt(q*ne,j,Q,0,f.rimPulse),N,{floor:0,gain:1,round:!0,same:!pe,light:re,release:pe?Ne:0})}return Te={gather:E,haze:b},F?.lean(E,b),Z.to(E),!0}),!0}const de=t=>t*t*(3-2*t),Lt=t=>1-(1-t)**3,_t=t=>{const e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ie=t=>new Promise(e=>setTimeout(e,t));function Dt(t){const e=a=>{if(i(),a.target!==document.documentElement)return;const r=document.elementFromPoint(t.clientX,t.clientY);!(r instanceof HTMLElement)||r===document.documentElement||(a.stopImmediatePropagation(),r.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),r.click())},n=setTimeout(()=>i(),1500),i=()=>{clearTimeout(n),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function Bn({zone:t,along:e,lag:n,center:i,sideways:a,far:r}){const o=n+t,s=Math.ceil((o+t+1.5*e)/4),y=s*4,h=document.createElement("canvas");h.width=a?s:96,h.height=a?96:s;const v=h.getContext("2d");if(!v)return null;const A=v.createImageData(h.width,h.height);for(let S=0;S<96;S++){const g=G(((S+.5)/96-i)/.5,-1,1),L=o-n*g*g;for(let u=0;u<s;u++){const c=G(((u+.5)*4-L+t)/(2*t)),p=r?s-1-u:u;A.data[(a?S*h.width+p:p*h.width+S)*4+3]=Math.round(255*c*c*(3-2*c))}}v.putImageData(A,0,0);const I=h.toDataURL("image/png"),B=new Image;return B.src=I,B.decode?.().catch(()=>{}),{url:I,length:y,crest:o,read:B}}let ke=!1;const Un=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,Bt=(t,e,n,i)=>Xt(t,{span:e??Math.min(innerWidth,innerHeight),keep:n,soft:zn(n),above:i,skip:n&&(a=>a===n)}),zn=t=>{if(!t?.hasAttribute("data-sweep-keep"))return 0;const e=getComputedStyle(t);return Math.max(0,Math.min(parseFloat(e.paddingTop),parseFloat(e.paddingRight),parseFloat(e.paddingBottom),parseFloat(e.paddingLeft))||0)};function Ut(t,e,n,i){const a=n>0&&t instanceof HTMLElement?t:null;if(!a)return{to:d=>{},end:()=>{}};const r=a.getBoundingClientRect(),l={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${e.x-r.left}px ${e.y-r.top}px`,{to:d=>{a.style.transform=`scale(${(1/(1+n*et.pull*Math.max(0,d-i))).toFixed(4)})`},end:()=>{a.style.transformOrigin=l.origin,a.style.transform=l.transform}}}let ct=null;function In({at:t,keep:e,under:n=e,span:i,above:a,tune:r,work:l,change:d,...o}){const s={...Mt,...r},y=o.from??s.from,h=o.colors!==void 0?o.colors:s.colors,v=ct;ct=null;const A=Un()&&!ke?Ht():null,I=A&&s.look==="wave"?Pn():null;if(A&&I)return Dn({point:t,keep:e,under:n,span:i,above:a,work:l,change:d,S:s,from:y,colors:h?.length?h:null,taken:v,engine:A,w:I});A&&!v&&$t();const B=A&&Tn();if(!A||!B)return v?.lean.end(),!1;ke=!0;const S=e instanceof HTMLElement?e:null,g=S?.contains(document.activeElement)?document.activeElement:null;S&&(S.inert=!0);const{canvas:L,gl:u,at:c}=B,p=document.documentElement,_=innerWidth,P=innerHeight,F=Math.min(2,devicePixelRatio||1),X=v?.lean.canvas.isConnected?v:null;let H=X?X.lean:Bt(t,i,e,a);const Z=X?.gather??0,ae=X?.haze??0,ee=Ut(e,t,s.sink,Z),ie=()=>s.beat>0?Ie(s.beat):void 0,U=h?.length?h:null,$=y==="center",R=y==="left"||y==="right",j=y==="bottom"||y==="right",Q=s.wake>0&&!!U,Y=Math.max(.2,s.linger),te=Q?Y:Math.max(.2,Math.sqrt(4.6/s.tight)),re=Math.hypot(Math.max(t.x,_-t.x),Math.max(t.y,P-t.y))/P,f=$?{start:0,end:re+te}:{start:-.2,end:1+te+s.curve},ne=G(R?t.y/P:t.x/_),z=(x,m)=>{const E=j?1-m:m;return R?[E*_,x*P]:[x*_,E*P]},N=(x,m=0,E=0)=>{const b=f.start+(f.end-f.start)*x,C=[],q=(k,w)=>C.push(`${(k-m).toFixed(1)}px ${(w-E).toFixed(1)}px`);if($){const k=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(const[w,T]of k)q(w*_,T*P);for(let w=0;w<=48;w++){const T=w/48*Math.PI*2;q(t.x+Math.cos(T)*b*P,t.y+Math.sin(T)*b*P)}return`polygon(evenodd, ${C.join(", ")})`}for(let k=0;k<=32;k++){const w=-.02+1.04*k/32,T=G((w-ne)/.5,-1,1);q(...z(w,b-s.curve*T*T))}return q(...z(1.02,b+3)),q(...z(-.02,b+3)),`polygon(${C.join(", ")})`},M=R?_:P,oe=$?0:Math.max(0,s.soft)*.5*M/Math.sqrt(s.tight),D=oe>0?Bn({zone:oe,along:M,lag:s.curve*M,center:ne,sideways:R,far:j}):null,Pe=(($?re:1+s.curve+oe/M)-f.start)/(f.end-f.start),me=Math.round(_*F),ce=Math.round(P*F);L.width!==me&&(L.width=me),L.height!==ce&&(L.height=ce),L.style.width=`${_}px`,L.style.height=`${P}px`,u.viewport(0,0,L.width,L.height),u.uniform2f(c.uRes,L.width,L.height),u.uniform1f(c.uTight,s.tight),u.uniform2f(c.uTravel,f.start,f.end),u.uniform1f(c.uHue,B.hue),u.uniform1f(c.uBrightness,p.getAttribute("data-theme")==="dark"?s.dim:s.brightness),u.uniform1f(c.uSwell,s.swell),u.uniform1f(c.uCurve,s.curve),u.uniform1f(c.uCenter,ne),u.uniform1f(c.uFrom,bn.indexOf(y)),u.uniform2f(c.uOrigin,t.x*F,t.y*F),u.uniform1f(c.uEdge,s.edge*F),u.uniform1f(c.uTones,s.tones),u.uniform1f(c.uWake,s.wake*F),u.uniform1f(c.uLine,Math.max(.5,s.line)*F),u.uniform1f(c.uDots,s.dots),u.uniform1f(c.uDpr,F),u.uniform1f(c.uLinger,Y);const V=$&&n?n.getBoundingClientRect():null,K=()=>{const x=n?.isConnected?n.getBoundingClientRect():null;if(!n||!x||x.width<=0)return;const m=Math.min(x.width/2,x.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);u.uniform4f(c.uUnder,(x.left+x.width/2)*F,(x.top+x.height/2)*F,x.width/2*F,x.height/2*F),u.uniform1f(c.uUnderR,m*F)};u.uniform4f(c.uUnder,0,0,0,0),V&&K();const Re=V?Math.max(Math.hypot(V.left-t.x,V.top-t.y),Math.hypot(V.right-t.x,V.top-t.y),Math.hypot(V.left-t.x,V.bottom-t.y),Math.hypot(V.right-t.x,V.bottom-t.y)):0,fe=[(Re+24)/(f.end*P),(Re+24)/(f.end*P)+.3/f.end].map(x=>G(x,0,.98)),it=x=>1-de(G((x-fe[0])/Math.max(.001,fe[1]-fe[0])));if(u.uniform1f(c.uStops,U?1:0),U)for(let x=0;x<4;x++)u.uniform3f(c[`uC${x}`],..._t(U[x%U.length]));const{a:Ee,b:De,c:Ne,d:se}=s.palette;u.uniform3f(c.uPalA,Ee[0],Ee[1],Ee[2]),u.uniform3f(c.uPalB,De[0],De[1],De[2]),u.uniform3f(c.uPalC,Ne[0],Ne[1],Ne[2]),u.uniform3f(c.uPalD,se[0],se[1],se[2]),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),document.body.appendChild(L);const Xe=s.hold>=s.strike;let ue="waiting";const Fe=performance.now();let Oe=0,we=0,Te=0,pe=1,ge=1,he={gather:Z,haze:ae,progress:0,strength:0},be=null,ye=[];const Ae=new Set,Se=()=>{be?.skipTransition(),H?.end(),H=null},je=x=>{Se(),x instanceof PointerEvent&&x.isPrimary&&x.button===0&&Dt(x)},Ye=()=>{be=null;for(const x of ye)x.cancel();ye=[];for(const x of nt)removeEventListener(x,je,!0);p.removeAttribute("data-sweep"),Ft(Ae),e?.removeAttribute("data-sweep-kept"),ue==="run"&&Se()},Be=()=>{Te=performance.now(),pe=he.strength,ge=he.gather,ue="run"},Ve=()=>{ue="turn",H?.still(),at(Ae),p.setAttribute("data-sweep",""),V&&e?.setAttribute("data-sweep-kept","");let x=Promise.resolve(),m=!1;const E=document.startViewTransition(async()=>{x=Promise.resolve().then(d),m=!await Promise.race([x.then(()=>!0,()=>!0),Ie(kt).then(()=>!1)]),m||at(Ae)});be=E,E.finished.catch(()=>{}).then(Ye),E.ready.then(()=>{if(m){E.skipTransition(),x.catch(()=>{}).then(()=>{Se(),requestAnimationFrame(Be)});return}const b=(w,T=0,O=0)=>{try{const ve=p.animate({clipPath:[N(0,T,O),N(1,T,O)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:w});ve.pause(),ye.push(ve)}catch{}},C=(w,T=0,O=0)=>{if(!D)return!1;try{const ve=zt=>{const dt=(f.start+(f.end-f.start)*zt)*M-D.crest,ft=j?M-dt-D.length:dt;return R?`${(ft-T).toFixed(1)}px ${-O}px`:`${-T}px ${(ft-O).toFixed(1)}px`},We=R?`${D.length}px ${P}px`:`${_}px ${D.length}px`,qe=`url("${D.url}")`,Ge=p.animate({maskImage:[qe,qe],maskSize:[We,We],maskRepeat:["no-repeat","no-repeat"],maskPosition:[ve(0),ve(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:w});return Ge.pause(),ye.push(Ge),!0}catch{return!1}},q=(w,T=0,O=0)=>{C(w,T,O)||b(w,T,O)};q("::view-transition-old(root)");const k=H?.canvas.getBoundingClientRect();if(k&&q("::view-transition-new(sweep-lean)",k.left,k.top),V)try{const w=p.animate({opacity:[1,1,0,0],offset:[0,fe[0],fe[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});w.pause(),ye.push(w)}catch{}for(const w of nt)addEventListener(w,je,{capture:!0,passive:!0});Be()},()=>x.catch(()=>{}).then(()=>{Se(),Be()}))},Ce=()=>{H?.end(),H=null,ee.end(),be?.skipTransition(),L.remove(),ke=!1,Ct(),S&&(S.inert=!1,g?.isConnected&&document.activeElement===document.body&&g.focus({preventScroll:!0}))};return Promise.all([l,Ie(s.gather)]).then(ie).then(()=>{Oe=performance.now(),we=he.gather,ue="snap"},Ce),A.drive(()=>{if(!ke)return!1;const x=performance.now();let{gather:m,haze:E,progress:b,strength:C}=he,q={along:0,ring:0};if(ue==="waiting"||ue==="snap"){const k=G((x-Fe)/(s.gather+s.beat));if(m=Z+Math.max(0,s.hold-Z)*de(k)*k,E=Xe?Math.max(ae,Math.min(1,m)):ae,C=(Xe?1:.55)*de(k),b=s.peek*de(k),ue==="snap"){const w=Math.max(s.strike,we),T=w>0?s.snap*(1-we/w):0,O=T>0?G((x-Oe)/T):1;m=we+(w-we)*Lt(O),E=ae+(1-ae)*de(O),C=Math.max(C,de(O)),O>=1&&Ve()}}else if(ue==="run"){const k=x-Te,w=G(k/s.run),T=Math.max(0,1-k/s.release)**2;m=ge*T,E=Math.min(1,ge)*T;const O=s.rippleRun>0?G(k/s.rippleRun):1;q={along:et.peek+(1-et.peek)*(1-(1-O)**2.4),ring:s.ripple*(1-O)**1.2*de(G(k/s.ramp))},b=s.peek+(1-s.peek)*(1-(1-w)**2.4),C=(Q?1-de(G((w-.7)/.3)):(1-w)**1.2)*(pe+(1-pe)*de(G(k/s.ramp)));for(const ve of ye)ve.currentTime=G(b)*1e3;if(be&&b>=Pe&&Se(),w>=1)return Ce(),!1}return he={gather:m,haze:E,progress:b,strength:C},H?.lean(m,E),ee.to(m),H?.ripple(q.along,q.ring),u.uniform1f(c.uTime,(x-B.born)/1e3),u.uniform1f(c.uProgress,b),u.uniform1f(c.uAlpha,G(C*s.alpha,0,1.5)),u.uniform1f(c.uUnderA,ue==="run"?it(b):1),u.uniform1f(c.uDusk,G(s.dusk)*G(m)),V&&K(),u.clear(u.COLOR_BUFFER_BIT),u.drawArrays(u.TRIANGLE_STRIP,0,4),!0}),!0}const Nn=t=>t.closest("[data-glass-value]")??t;function On(t,e=Mt.from){const n=Nn(t),i=n.getBoundingClientRect(),a=e==="center"&&n.matches('[data-glass-value], [role="slider"]'),r={x:a?i.right-i.height/2:i.left+i.width/2,y:i.top+i.height/2};let l=0;for(const h of document.querySelectorAll("[data-sweep-above]"))l=Math.max(l,h.getBoundingClientRect().bottom);const d=l<r.y?l:0,o=e==="top"?{x:r.x,y:d}:e==="bottom"?{x:r.x,y:innerHeight}:e==="left"?{x:0,y:r.y}:e==="right"?{x:innerWidth,y:r.y}:r,s=e==="center"&&l<r.y?(r.y-l)/et.reach:1/0,y=a&&n.querySelector('[data-glass-slide="disc"]')||n;return{at:o,keep:n.closest("[data-sweep-keep]")??n,under:y,span:Math.min(innerWidth,innerHeight,s),above:d,from:e}}const Wn={sm:{host:"h-8 pl-4 text-[13px]",drop:"size-8 [&_svg]:size-3.5",apart:52,merged:30,cap:32},md:{host:"h-10 pl-5 text-sm",drop:"size-10 [&_svg]:size-4",apart:65,merged:36,cap:40},lg:{host:"h-12 pl-6 text-[15px]",drop:"size-12 [&_svg]:size-[18px]",apart:78,merged:42,cap:48}},qn={clear:"border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",tinted:""},yt={duration:.25,gap:.01},Gn=.25,Hn=.54,$n=.6,Xn=`
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`,Je=t=>`linear-gradient(${t},transparent,#000 8px,#000 calc(100% - 8px),transparent)`,jn={maskImage:`${Je("to right")},${Je("to bottom")}`,maskComposite:"intersect",WebkitMaskImage:`${Je("to right")},${Je("to bottom")}`,WebkitMaskComposite:"source-in"},Rt={scale:"var(--glass-bend, 1)"},lt="duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",ht={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},Yn=()=>W.jsxs("svg",{...ht,strokeWidth:"2",children:[W.jsx("path",{d:"M4 12h14"}),W.jsx("path",{d:"m11 5 7 7-7 7"})]}),Vn=()=>W.jsx("svg",{...ht,strokeWidth:"2.5","data-glass-spin":"",children:W.jsx("path",{d:"M21 12a9 9 0 1 1-6.22-8.56"})}),Kn=()=>W.jsx("svg",{...ht,strokeWidth:"2.5",children:W.jsx("path",{"data-glass-draw":"",d:"M4.5 12.75l6 6 9-13.5"})});function aa({children:t,onAction:e,onActionError:n,pendingLabel:i,successLabel:a,errorLabel:r,resetAfter:l=0,resetKey:d,icon:o,sweep:s=!1,material:y="clear",surface:h,size:v="md",tint:A,className:I="",type:B="button",...S}){const g=Wn[v],L=Wt(h,A===void 0&&!I.includes("--glass-tint")?qt:"liquid"),[u,c]=le.useState("idle"),[p,_]=le.useState(!1),[P,F]=le.useState(!1),[X,H]=le.useState(),[Z,ae]=le.useState(0),ee=le.useRef(null),ie=le.useRef(!0),U=u==="pending"?i??t:u==="success"?a??t:p?r??t:t;le.useEffect(()=>{const z=ee.current;if(!z)return;const N=new ResizeObserver(()=>H(z.offsetWidth));return N.observe(z),()=>N.disconnect()},[]),le.useEffect(()=>(ie.current=!0,()=>{ie.current=!1}),[]),le.useEffect(()=>{if(u!=="success"||!l)return;const z=setTimeout(()=>c("idle"),l);return()=>clearTimeout(z)},[u,l]);const $=le.useRef(0),R=le.useRef(void 0),j=le.useRef(d);le.useEffect(()=>{Object.is(j.current,d)||(j.current=d,$.current++,R.current?.(),c("idle"),_(!1))},[d]);const Q=z=>{if(u!=="idle")return z.preventDefault();const N=z.currentTarget;return new Promise(M=>{R.current=M,Y(N)})},Y=z=>{const N=++$.current,M=()=>ie.current&&N===$.current;F(!0),_(!1),c("pending");const oe=new Promise(K=>K(e())),D=()=>{M()&&(c("success"),ae(K=>K+1),R.current?.())},Pe=K=>{M()&&(c("idle"),_(!0),R.current?.()),n?.(K)},me=s===!0?{}:s||null;if(!me)return void oe.then(D,Pe);const ce=()=>{if(!M())return;let K;return Nt.flushSync(()=>{D(),K=me.change?.()}),K},V=On(z,me.from);y==="clear"&&(V.under=null),In({...V,colors:me.colors,tune:me.tune,work:oe,change:ce})?oe.catch(Pe):oe.then(ce,Pe)},te=P?{"data-glass-in":""}:{},re=typeof U=="string",f=P?re?yt.duration+yt.gap*Math.max(0,Array.from(U).length-1):Gn:0,ne=Math.max(f,P?Hn:0)+$n;return W.jsxs(It,{type:B,"data-glass-host":"","data-glass-tempo":"quick","data-state":u,"aria-disabled":u!=="idle"||void 0,pendingAnnouncement:"",onClick:Q,style:{paddingRight:g.merged},className:`inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default data-disabled:cursor-not-allowed data-disabled:opacity-40 ${g.host} ${qn[y]} ${I}`,...S,children:[W.jsx(Gt,{material:y,surface:L,tint:A,droplet:u==="idle"?"apart":"merged",pulse:Z,pulseHold:ne}),W.jsx("style",{href:"liquid-glass-letters",precedence:"default",children:Xn}),W.jsxs("span",{"aria-hidden":!0,className:`relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${lt}`,style:{width:X,...jn,...Rt},children:[W.jsx("span",{ref:ee,className:"invisible absolute",children:U}),re?W.jsx("span",{children:Array.from(U,(z,N)=>W.jsx("span",{...P?{"data-glass-letter":""}:{},style:{"--glass-c":N},children:z},N))},u):W.jsx("span",{...te,children:U},u)]}),W.jsx("span",{"aria-hidden":!0,className:`shrink-0 transition-[width] ${lt}`,style:{width:u==="idle"?g.apart-g.merged:0}}),u==="idle"&&W.jsx("span",{"aria-hidden":!0,"data-glass-fallback":"",className:"pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",style:{right:g.cap}}),W.jsx("span",{"aria-hidden":!0,"data-glass-drop":"",className:`pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${lt} ${g.drop}`,style:{...Rt,translate:u==="idle"?void 0:"-3px"},children:W.jsx("span",{className:"flex",...te,children:u==="pending"?W.jsx(Vn,{}):u==="success"?W.jsx(Kn,{}):o??W.jsx(Yn,{})},u)}),W.jsx("span",{className:"sr-only",children:t}),W.jsx("span",{role:"status",className:"sr-only",children:u==="pending"?i??"":u==="success"?a??"":p?r??"":""})]})}export{aa as G};
