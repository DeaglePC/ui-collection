import{r as m,j as P}from"./client-C42KW-Vk.js";import{s as ue}from"./stage-i18n-CrbE8SK_.js";import{h as B,g as fe,a as N,o as me,e as V,E as Z}from"./use-reduced-motion-DuWVIzlJ.js";import{a as v}from"./orb-color-5VfhuIgz.js";import{u as pe}from"./use-orb-animator-DvdKHEFP.js";import{u as de}from"./use-webgl-support-jE1d2xw7.js";import"./use-in-view-B4tIR3Mu.js";const he={idle:{speed:.3,warp:.52,ridge:.48,sharp:.9,zoom:.94,exposure:.68,mute:.4,glow:.12,rim:.55,hear:0,voice:0,fade:1},connecting:{speed:.5,warp:.78,ridge:.72,sharp:.95,zoom:.97,exposure:.84,mute:.16,glow:.22,rim:.7,hear:0,voice:0,fade:1},listening:{speed:.55,warp:.66,ridge:.7,sharp:1,zoom:1,exposure:1.04,mute:0,glow:.3,rim:.85,hear:1,voice:0,fade:1},thinking:{speed:1,warp:1,ridge:1,sharp:1,zoom:1,exposure:1,mute:0,glow:.28,rim:.8,hear:0,voice:0,fade:1},speaking:{speed:.78,warp:.72,ridge:.9,sharp:1,zoom:1,exposure:.96,mute:0,glow:.34,rim:.8,hear:0,voice:1,fade:1},error:{speed:.5,warp:.7,ridge:.8,sharp:1,zoom:.98,exposure:.94,mute:0,glow:.3,rim:.8,hear:0,voice:0,fade:1},disabled:{speed:0,warp:.42,ridge:.36,sharp:.88,zoom:.93,exposure:.42,mute:.92,glow:0,rim:.35,hear:0,voice:0,fade:.62}},A=([o,t,a])=>[o/255,t/255,a/255],K=([o,t,a],s)=>{const c=s*Math.PI/180,g=Math.cos(c),C=Math.sin(c),p=1/3,x=Math.sqrt(p),S=g+(1-g)*p,L=p*(1-g)-x*C,y=p*(1-g)+x*C,u=q=>Math.min(255,Math.max(0,q));return[u(o*S+t*L+a*y),u(o*y+t*S+a*L),u(o*L+t*y+a*S)]},_=(o,t)=>{const a=o[0]*.2126+o[1]*.7152+o[2]*.0722;return v(o,[a,a,a],t)},G=[255,255,255],ve=(o,t,a)=>{const s=_(o,a),c=_(t,a),g=_(K(v(o,t,.35),-38),a),C=_(K(v(o,t,.65),42),a),p=v(s,c,.5);return{a:A(s),b:A(c),c:A(g),d:A(C),hi:A(v(p,G,.82)),cool:A(v(s,G,.15)),warm:A(v(C,G,.1)),glow:A(p)}},ge=`
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,xe=`
precision highp float;

uniform float uSize;
uniform float uPhase;
uniform float uLevel;
uniform float uWarp;
uniform float uRidge;
uniform float uSharp;
uniform float uZoom;
uniform float uExposure;
uniform float uGlow;
uniform float uRim;
uniform float uHear;
uniform float uFade;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;
uniform vec3 uColD;
uniform vec3 uHi;
uniform vec3 uCool;
uniform vec3 uWarm;
uniform vec3 uGlowCol;

const float RAD = 0.86;
const float SOFT = 0.005;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.03;
    a *= 0.5;
  }
  return s / 0.9375;
}

vec2 band(vec2 q, float drift, float offset, float amp, float mainY, float env, float soft) {
  float y = amp * env * sin(q.x * 1.0 + drift + offset);
  float d = abs(q.y - y);
  float line = 0.018 / (sqrt(d * d + soft * soft) + 0.026);
  float bd = max(0.0, max(q.y - max(mainY, y), min(mainY, y) - q.y));
  float fillB = 0.014 / (bd * bd * 5.0 + 0.06);
  return vec2(line, fillB);
}

vec3 sheet(vec2 p, float t) {
  float scale = 0.74 + uZoom * 0.34;
  vec2 q = p / scale;
  vec2 w = vec2(fbm(q * 1.1 + vec2(0.0, t * 0.09)), fbm(q * 1.1 + vec2(7.7, -t * 0.07))) - 0.5;
  q += uWarp * 0.075 * w;
  float xn = q.x;
  float envB = cos(1.57079633 * min(abs(0.9 * xn), 1.0));
  float env = envB * envB;
  float low = 0.5 + 0.5 * cos(t * 0.37);
  float mid = 0.5 + 0.5 * sin(t * 0.51 + 1.2);
  float high = 0.5 + 0.5 * cos(t * 0.73 + 2.1);
  float drift = t * 2.4;
  float mainAmp = 0.1 + uRidge * 0.17 + low * 0.018;
  float bandAmp = mainAmp + mid * 0.025 + high * 0.018;
  float mainY = mainAmp * env * sin(q.x * 1.1 + drift);
  float sep = 1.85 + uWarp * 0.12 + mid * 0.28;
  float soft = 0.03 / max(uSharp, 0.2) + mid * 0.006;

  vec2 b0 = band(q, drift, -sep, bandAmp, mainY, env, soft);
  vec2 b1 = band(q, drift, -sep * 0.34, bandAmp, mainY, env, soft);
  vec2 b2 = band(q, drift, sep * 0.34, bandAmp, mainY, env, soft);
  vec2 b3 = band(q, drift, sep, bandAmp, mainY, env, soft);
  float w0 = b0.x + b0.y;
  float w1 = b1.x + b1.y;
  float w2 = b2.x + b2.y;
  float w3 = b3.x + b3.y;
  float total = w0 + w1 + w2 + w3;
  float d0 = w0 * w0;
  float d1 = w1 * w1;
  float d2 = w2 * w2;
  float d3 = w3 * w3;
  vec3 spectral = (uColA * d0 + uColC * d1 + uColB * d2 + uColD * d3) / max(d0 + d1 + d2 + d3, 0.0001);
  float energy = (1.0 - exp(-max(total - 0.12, 0.0) * 0.75)) * env;
  float md = abs(q.y - mainY);
  float core = exp(-md * md / (0.0028 / max(uSharp, 0.2))) * env;

  float haze = fbm(q * 1.6 + vec2(t * 0.05, -t * 0.03));
  vec3 atmos = mix(uColD, uColB, smoothstep(-0.7, 0.7, q.y)) * (0.012 + 0.022 * haze);
  atmos += mix(uColA, uColC, haze) * 0.035 * exp(-q.y * q.y * 7.0) * haze;

  vec3 col = atmos + spectral * energy * 1.14;
  col += uHi * core * (0.2 + 0.1 * low);
  col = col / (1.0 + col * 0.18);
  col = mix(col, uHi, 0.06 * smoothstep(0.15, 1.15, dot(p, vec2(-0.32, 0.78))));
  col *= 1.0 - 0.3 * smoothstep(-0.1, 1.2, dot(p, vec2(0.45, -0.62)));
  return col;
}

float profile(float t) {
  float d = clamp(t, 0.0, 1.0);
  return 1.0 - sqrt(max(1.0 - (1.0 - d) * (1.0 - d), 0.0));
}

float lobe(vec2 n, vec2 dir, float cut, float power) {
  return pow(clamp((dot(n, dir) - cut) / max(1.0 - cut, 0.001), 0.0, 1.0), power);
}

vec3 over(vec3 dst, vec3 src, float a) {
  float k = clamp(a, 0.0, 1.0);
  return src * k + dst * (1.0 - k);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uSize) / uSize;
  float r = length(uv);
  float ang = atan(uv.y, uv.x);
  float t = uPhase;

  float contour = uHear * uLevel * (0.011 * sin(ang * 3.0 + t * 1.9) + 0.006 * sin(ang * 5.0 - t * 1.3 + 1.7));
  float rad = RAD * (1.0 + contour);
  vec3 glowCol = uGlowCol * (0.6 + 0.4 * uHear * uLevel);
  float glowAmt = uGlow * (1.0 + 0.9 * uHear * uLevel);

  if (r > rad * (1.01 + SOFT)) {
    vec3 halo = glowCol * glowAmt * exp(-(r - rad) * 11.0) * (1.0 - smoothstep(rad, 0.995, r));
    halo = clamp(halo, 0.0, 1.0);
    gl_FragColor = vec4(halo, max(halo.r, max(halo.g, halo.b))) * uFade;
    return;
  }

  vec2 p = uv / rad;
  float pd = length(p);
  vec2 n = pd > 0.0001 ? p / pd : vec2(0.0);
  float edge = max(1.0 - pd, 0.0);
  float prof = pow(profile(edge / 0.3), 0.68);
  vec2 rp = p - n * prof * 0.5;

  vec3 fcol;
  if (prof > 0.002) {
    float split = 0.12 * prof;
    fcol = vec3(sheet(rp - n * split, t).r, sheet(rp, t).g, sheet(rp + n * split, t).b);
  } else {
    fcol = sheet(p, t);
  }

  float lum = dot(fcol, vec3(0.213, 0.715, 0.072));
  vec3 col = clamp(vec3(lum) + (fcol - vec3(lum)) * 1.18, 0.0, 1.0);

  float rimReact = uRim * (1.0 + 0.45 * uHear * uLevel);
  float surfW = 0.035 + 0.03 * uHear * uLevel;
  float surf = 1.0 - smoothstep(0.0, surfW, edge);
  float optical = pow(surf, 1.8);
  col = over(col, mix(uColA, uHi, 0.5) * 0.35, optical * 0.1 * rimReact);

  float coolS = lobe(n, normalize(vec2(0.84, 0.54)), 0.05, 1.6);
  float warmS = lobe(n, normalize(vec2(-0.62, -0.78)), 0.05, 1.8);
  float disp = optical * 0.5 * rimReact;
  col = over(col, uCool, disp * coolS);
  col = over(col, uWarm, disp * warmS);

  col *= 1.0 - optical * 0.12 * (0.15 + 0.85 * max(dot(n, vec2(0.45, -0.89)), 0.0));

  float key = optical * lobe(n, normalize(vec2(-0.68, 0.73)), 0.2, 2.8) * 0.6 * rimReact;
  float fillL = optical * lobe(n, normalize(vec2(0.74, -0.67)), 0.4, 3.6) * 0.4 * rimReact;
  col = over(col, mix(uHi, vec3(1.0), 0.35), key);
  col = over(col, mix(uColC, uHi, 0.55), fillL);

  col *= 1.0 - 0.4 * smoothstep(0.95, 1.0, pd);
  col += mix(uColA, uColB, 0.3 + 0.3 * sin(ang + t * 0.6)) * optical * 0.3 * uHear * uLevel;

  float spec = exp(-dot(p - vec2(-0.38, 0.46), p - vec2(-0.38, 0.46)) * 22.0);
  col += uHi * spec * 0.07 * uRim;

  float ballA = 1.0 - smoothstep(0.99 - SOFT, 1.01 + SOFT, pd);
  col = clamp(col * max(uExposure, 0.0), 0.0, 1.0) * ballA;
  float outside = smoothstep(rad - SOFT, rad + SOFT, r);
  col += glowCol * glowAmt * exp(-max(r - rad, 0.0) * 11.0) * (1.0 - smoothstep(rad, 0.995, r)) * outside;
  col = clamp(col, 0.0, 1.0);
  float a = clamp(max(ballA, max(col.r, max(col.g, col.b))), 0.0, 1.0);
  gl_FragColor = vec4(col, a) * uFade;
}
`,be=["uSize","uPhase","uLevel","uWarp","uRidge","uSharp","uZoom","uExposure","uGlow","uRim","uHear","uFade","uColA","uColB","uColC","uColD","uHi","uCool","uWarm","uGlowCol"],W=.55,X=(o,t,a)=>({position:"absolute",inset:"7%",borderRadius:"50%",background:`radial-gradient(ellipse 70% 16% at 50% 50%, color-mix(in oklab, ${o} 45%, white) 0%, ${o} 30%, transparent 72%), radial-gradient(ellipse 85% 34% at 50% 52%, color-mix(in oklab, ${t} 70%, transparent) 0%, transparent 70%), radial-gradient(circle at 34% 28%, rgba(255, 255, 255, 0.18), transparent 38%), radial-gradient(circle at 50% 50%, color-mix(in oklab, ${t} 18%, #07060f) 55%, color-mix(in oklab, ${o} 40%, #07060f) 100%)`,boxShadow:`0 0 calc(${Math.round(a*.05)}px + var(--orb-level, 0) * ${Math.round(a*.14)}px) color-mix(in oklab, ${t} 50%, transparent), inset 0 0 ${Math.round(a*.04)}px color-mix(in oklab, ${o} 55%, transparent)`,transform:"scaleY(calc(1 + var(--orb-level, 0) * 0.05))",transition:"opacity 0.4s ease"}),we=({state:o="idle",size:t=168,speed:a=1,colorFrom:s="#82f4ff",colorTo:c="#8e6cff",levelRef:g,label:C=ue?"Siri Sheet orb":"Siri 浮层光球",className:p,ref:x})=>{const S=m.useRef(null),L=m.useRef(null),y=m.useRef({from:s,to:c}),u=m.useRef(null),q=m.useRef({sheet:1.7,lastPhase:0,errorAge:W,prevState:o}),[J,M]=m.useState(!1),D=de()===!0&&!J,Q=m.useCallback(l=>{S.current=l,typeof x=="function"?x(l):x&&(x.current=l)},[x]),ee=m.useCallback(l=>{const e=S.current,d=q.current;if(l.state==="error"&&d.prevState!=="error"&&(d.errorAge=0),d.prevState=l.state,d.errorAge=Math.min(W,d.errorAge+l.dt),e){e.style.setProperty("--orb-level",l.level.toFixed(3));const b=d.errorAge,E=l.reduced||b>=W?0:Math.sin(b*Math.PI*2*7)*Math.sin(Math.PI*b/W)*.022;e.style.transform=E===0?"":`translateX(${(E*100).toFixed(2)}%)`}u.current?.(l)},[]),{frameRef:H}=pe(S,{state:o,levelRef:g,speed:a,onFrame:ee});m.useEffect(()=>{if(!D)return;const l=L.current;if(!l)return;const e=l.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!e){M(!0);return}const d=(i,h)=>{const r=e.createShader(i);return r?(e.shaderSource(r,h),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},b=d(e.VERTEX_SHADER,ge),E=d(e.FRAGMENT_SHADER,xe),f=e.createProgram(),z=()=>{b&&e.deleteShader(b),E&&e.deleteShader(E),f&&e.deleteProgram(f)};if(!b||!E||!f){z(),M(!0);return}if(e.attachShader(f,b),e.attachShader(f,E),e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS)){z(),M(!0);return}e.useProgram(f);const te=Math.min(window.devicePixelRatio||1,2),F=Math.max(1,Math.round(t*te));l.width=F,l.height=F,e.viewport(0,0,F,F);const $=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,$),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const j=e.getAttribLocation(f,"aPos");e.enableVertexAttribArray(j),e.vertexAttribPointer(j,2,e.FLOAT,!1,0,0);const n={};for(const i of be)n[i]=e.getUniformLocation(f,i);e.uniform1f(n.uSize,F);const ae=B(V),re=B(Z),w=(i,h)=>e.uniform3f(n[i],h[0],h[1],h[2]);u.current=i=>{const h=i.weights,r=fe(h,he),T=N(i.level),k=q.current,le=Math.max(0,i.phase-k.lastPhase);k.lastPhase=i.phase;const O=r.voice*T;k.sheet+=le*r.speed*(1+.7*O);const ne=B(y.current.from),ie=B(y.current.to),se=v(ne,ae,h.error),ce=v(ie,re,h.error),R=ve(se,ce,N(r.mute));e.uniform1f(n.uPhase,k.sheet),e.uniform1f(n.uLevel,T),e.uniform1f(n.uWarp,r.warp*3.2+.85*O),e.uniform1f(n.uRidge,r.ridge+.35*O+.25*r.hear*T),e.uniform1f(n.uSharp,r.sharp*2.2),e.uniform1f(n.uZoom,r.zoom),e.uniform1f(n.uExposure,r.exposure*1.9*(1+.12*O+.1*r.hear*T)),e.uniform1f(n.uGlow,r.glow*.45),e.uniform1f(n.uRim,r.rim),e.uniform1f(n.uHear,r.hear),e.uniform1f(n.uFade,r.fade),w("uColA",R.a),w("uColB",R.b),w("uColC",R.c),w("uColD",R.d),w("uHi",R.hi),w("uCool",R.cool),w("uWarm",R.warm),w("uGlowCol",R.glow),e.drawArrays(e.TRIANGLES,0,3)},u.current(H.current);const U=i=>{i.preventDefault(),u.current=null,M(!0)};return l.addEventListener("webglcontextlost",U),()=>{u.current=null,l.removeEventListener("webglcontextlost",U),e.deleteBuffer($),z()}},[t,D,H]),m.useEffect(()=>{y.current={from:s,to:c},u.current?.(H.current)},[s,c,H]);const Y=o==="error",I=o==="disabled",oe=o==="idle"?.82:o==="connecting"?.9:1;return P.jsx("div",{ref:Q,role:"img","aria-label":C,"data-state":o,className:p,style:{...me({size:t,speed:a,colorFrom:s,colorTo:c}),width:t,height:t,position:"relative",display:"grid",placeItems:"center"},children:D?P.jsx("canvas",{ref:L,"aria-hidden":!0,style:{width:t,height:t}}):P.jsxs("div",{"aria-hidden":!0,style:{width:"100%",height:"100%",position:"relative",opacity:I?.5:oe,filter:I?"grayscale(0.85)":"grayscale(0)",transition:"opacity 0.4s ease, filter 0.4s ease"},children:[P.jsx("div",{style:{...X(s,c,t),opacity:Y?0:1}}),P.jsx("div",{style:{...X(V,Z,t),opacity:Y?1:0}})]})})};function Fe(){return P.jsx("div",{className:"stage",children:P.jsx(we,{state:"listening",size:184})})}export{Fe as default};
