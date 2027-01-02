import{r as e,j as d}from"./client-C42KW-Vk.js";import{C as A,u as O,a as V}from"./react-three-fiber.esm-CZezO848.js";import{u as L,E as Y,e as G,c as I,d as $,f as K}from"./use-reduced-motion-DuWVIzlJ.js";import{o as Q}from"./use-in-view-B4tIR3Mu.js";import{s as v}from"./three.module-B_dyRva5.js";import"./with-selector-Bmo5Zylw.js";const k=`
vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`,H=`
uniform float uTime;
uniform float uAudio;
uniform float uDistort;
uniform float uFreq;
uniform float uFreqBoost;
uniform float uSpin;
uniform float uBreath;
varying float vNoise;
varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vViewDir;

${k}

float fbm(vec3 p){
  float n = snoise(p * 1.1);
  n += snoise(p * 2.4) * 0.4;
  n += snoise(p * 5.0) * 0.15;
  return n * 0.35;
}

vec3 rotateY(vec3 p, float a){
  float c = cos(a);
  float s = sin(a);
  return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
}

vec3 warpDomain(vec3 p, float freq){
  return rotateY(p, uSpin) * freq + uTime * vec3(0.12, 0.27, 0.08);
}

float fieldNoise(vec3 p){
  if (uFreqBoost >= 0.999) return fbm(warpDomain(p, 1.45));
  float n = fbm(warpDomain(p, uFreq));
  if (uFreqBoost > 0.001) n = mix(n, fbm(warpDomain(p, 1.45)), uFreqBoost);
  return n;
}

vec3 surfacePoint(vec3 p, float amp){
  return p + normalize(p) * fieldNoise(p) * amp;
}

void main(){
  float amp = uDistort * 0.55 + uAudio * 0.3;
  float radius = length(position);
  vec3 dir = normalize(position);
  float noise = fieldNoise(position);
  vec3 displaced = position + dir * noise * amp;

  vec3 axis = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tangent = normalize(cross(dir, axis));
  vec3 bitangent = cross(dir, tangent);
  float eps = 0.01;
  vec3 pT = surfacePoint(normalize(position + tangent * eps) * radius, amp);
  vec3 pB = surfacePoint(normalize(position + bitangent * eps) * radius, amp);
  vec3 bent = normalize(cross(pT - displaced, pB - displaced));

  vNoise = noise;
  vPos = rotateY(position, uSpin);
  vec4 mv = modelViewMatrix * vec4(displaced * uBreath, 1.0);
  vNormal = normalize(normalMatrix * bent);
  vViewDir = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`,J=`
uniform vec3 uColorFrom;
uniform vec3 uColorTo;
uniform float uTime;
uniform float uAudio;
uniform float uRim;
uniform float uShimmerPhase;
varying float vNoise;
varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vViewDir;

${k}

float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main(){
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);

  float warp = snoise(vPos * 1.6 + uTime * vec3(0.1, 0.22, 0.0));
  float blend = clamp(0.5 + vNoise * 1.4 + warp * 0.3 + vPos.y * 0.1, 0.0, 1.0);
  vec3 base = mix(uColorFrom * 0.45, uColorFrom, smoothstep(0.0, 0.55, blend));
  base = mix(base, uColorTo, smoothstep(0.5, 1.0, blend));

  vec3 key = normalize(vec3(0.6, 0.8, 0.5));
  float lambert = dot(N, key) * 0.5 + 0.5;
  float diffuse = lambert * lambert;
  vec3 fillDir = normalize(vec3(-0.55, -0.35, 0.4));
  float fill = max(dot(N, fillDir), 0.0);
  vec3 halfway = normalize(key + V);
  float specular = pow(max(dot(N, halfway), 0.0), 48.0) * 0.35;

  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  float pulse = 0.5 + 0.5 * sin(uTime * 3.0);
  vec3 rimColor = mix(uColorTo, vec3(1.0), 0.3);

  vec3 col = base * (0.32 + diffuse * 1.15);
  col += vec3(0.42, 0.48, 0.7) * fill * 0.22;
  col += vec3(specular);
  col += rimColor * fres * (0.42 + uAudio * 0.38 + uRim * pulse * 0.55);
  col = col / (1.0 + col * 0.6);

  float grain = hash(gl_FragCoord.xy + uShimmerPhase * 43.7);
  col *= 1.0 + (grain - 0.5) * 0.08;

  gl_FragColor = vec4(col, 1.0);
}
`,U=["idle","connecting","listening","thinking","speaking","error","disabled"],W={idle:.3,connecting:.3,listening:.34,thinking:.46,speaking:.38,error:.34,disabled:.24},X={idle:1,connecting:1,listening:1,thinking:.85,speaking:1.1,error:1.25,disabled:.9},Z={idle:8,connecting:8,listening:14,thinking:8,speaking:10,error:8,disabled:8},ee={connecting:[.12,.1],listening:[.4,.5],thinking:[.24,.2],speaking:[.3,.4]},oe=(n,s)=>{const i=K(n,s),r=ee[n];if(!r)return i;const a=Math.min(Math.max((i-r[0])/r[1],0),1);return r[0]+r[1]*a*a},re=({state:n,speed:s,colorFrom:i,colorTo:r,reduced:a,levelRef:z,onReady:y})=>{const m=e.useRef(null),u=O(F=>F.invalidate),h=e.useRef(0),c=e.useRef(0),w=e.useRef(0),b=e.useRef(0),g=e.useRef(null),S=e.useRef(!1),l=e.useRef({from:new v(i),to:new v(r),errorFrom:new v(G),errorTo:new v(Y)}),_=e.useMemo(()=>({uTime:{value:0},uAudio:{value:0},uDistort:{value:.3},uFreq:{value:1},uFreqBoost:{value:0},uSpin:{value:0},uBreath:{value:1},uRim:{value:0},uShimmerPhase:{value:0},uColorFrom:{value:new v},uColorTo:{value:new v}}),[]);return e.useEffect(()=>{l.current.from.set(i),l.current.to.set(r),u()},[i,r,u]),e.useEffect(()=>{u()},[n,u]),V((F,q)=>{const o=m.current?.uniforms;if(!o)return;g.current||(g.current=I(n));const f=Math.min(q,.1);a||(h.current+=f*Math.max(0,s));const R=h.current,t=a?g.current.update(n,1,1e3):g.current.update(n,f);let N=0,T=0,D=0,E=0;for(const p of U){const x=t[p];x!==0&&(N+=x*W[p],T+=x*X[p],D+=x*Z[p],E+=x*oe(p,R))}const C=z?.current,P=typeof C=="number"&&C>=0,B=.04*t.idle,M=Math.min(Math.max(P?C:E,B),1.15),j=.028*t.thinking+.01*t.idle;a?c.current=M:(c.current=$(c.current,M,D,f),w.current=(w.current+f*Math.max(0,s)*(.12+.43*t.thinking))%(Math.PI*2),b.current=(b.current+f*Math.max(0,s)*(9+24*t.listening))%1),o.uTime.value=R,o.uAudio.value=c.current,o.uDistort.value=N,o.uFreq.value=T,o.uFreqBoost.value=t.listening,o.uSpin.value=w.current,o.uBreath.value=1+j*Math.sin(R*1.3),o.uRim.value=t.connecting,o.uShimmerPhase.value=b.current,o.uColorFrom.value.copy(l.current.from).lerp(l.current.errorFrom,t.error),o.uColorTo.value.copy(l.current.to).lerp(l.current.errorTo,t.error),S.current||(S.current=!0,y?.())}),d.jsxs("mesh",{children:[d.jsx("icosahedronGeometry",{args:[1.2,16]}),d.jsx("shaderMaterial",{ref:m,vertexShader:H,fragmentShader:J,uniforms:_})]})},ue=({state:n,speed:s,colorFrom:i,colorTo:r,levelRef:a,onReady:z})=>{const y=e.useRef(null),m=L(),[u,h]=e.useState(!0);return e.useEffect(()=>{const c=y.current;if(c)return Q(c,h)},[]),d.jsx(A,{ref:y,frameloop:m||!u?"demand":"always",camera:{position:[0,0,3.6],fov:45},gl:{antialias:!0,alpha:!0},dpr:[1,2],resize:{offsetSize:!0},children:d.jsx(re,{state:n,speed:s,colorFrom:i,colorTo:r,reduced:m,levelRef:a,onReady:z})})};export{ue as NebulaScene};
