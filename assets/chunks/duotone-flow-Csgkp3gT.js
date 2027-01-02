import{r as s,j as f}from"./client-C42KW-Vk.js";import{s as tt}from"./stage-i18n-CrbE8SK_.js";import{u as ot,g as et,d as I,o as rt,h as nt,a as j,e as $,E as V}from"./use-reduced-motion-DuWVIzlJ.js";import{s as at,m as D,t as q}from"./orb-color-5VfhuIgz.js";import{u as it}from"./use-orb-animator-DvdKHEFP.js";import{u as st}from"./use-webgl-support-jE1d2xw7.js";import"./use-in-view-B4tIR3Mu.js";const ut=.35,B=10,H=4,lt=1,v=e=>{const[n,u,d]=nt(e);return[n/255,u/255,d/255]},N=(e,n,u)=>[e[0]+(n[0]-e[0])*u,e[1]+(n[1]-e[1])*u,e[2]+(n[2]-e[2])*u],ct=v($),ft=v(V),pt=e=>.1+(1-(e-1)**2)*.9,dt=(e,n)=>({idle:{input:.05+.03*Math.sin(e*.9),output:.12+.05*Math.sin(e*.63+1.1),spin:.05,motion:1,saturation:1,brightness:.96},connecting:{input:.14+.07*Math.sin(e*.8),output:.22+.14*Math.sin(e*1.05+.4),spin:.18,motion:1,saturation:.92,brightness:.94},listening:{input:n,output:.12,spin:.06,motion:1,saturation:1,brightness:1},thinking:{input:.2+.1*Math.sin(e*1.6),output:.35+.25*Math.sin(e*2.1),spin:.38,motion:1,saturation:1,brightness:1},speaking:{input:.06,output:n,spin:.08,motion:1,saturation:1.04,brightness:1.04},error:{input:.32,output:.42,spin:.1,motion:1,saturation:1,brightness:1},disabled:{input:0,output:0,spin:0,motion:0,saturation:.12,brightness:.62}}),mt=`
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,gt=`
precision highp float;

uniform float uSize;
uniform float uFlow;
uniform float uSpin;
uniform float uIn;
uniform float uOut;
uniform float uSat;
uniform float uBright;
uniform vec3 uFrom;
uniform vec3 uTo;

vec2 rotate(vec2 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

vec3 toLinear(vec3 c) {
  return pow(c, vec3(2.2));
}

vec3 toSrgb(vec3 c) {
  return pow(max(c, 0.0), vec3(1.0 / 2.2));
}

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - uSize) / uSize;
  float r = length(p);
  float aa = 3.0 / uSize;
  float edge = 0.96;
  float mask = 1.0 - smoothstep(edge - aa, edge, r);
  if (mask <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec2 q = rotate(p, uSpin);
  float amount = 0.08 + 0.17 * uOut;
  vec2 warp = vec2(
    sin(q.y * 3.1 + uFlow * 1.7) + 0.5 * sin(q.x * 5.3 - uFlow * 2.3),
    cos(q.x * 2.7 - uFlow * 1.3) + 0.5 * cos(q.y * 4.9 + uFlow * 1.9)
  );
  q += amount * warp;

  float num = 0.0;
  float den = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float a = fi * 0.8976 + uFlow * (0.32 + 0.06 * fi);
    float b = fi * 1.7 + uFlow * (0.27 + 0.05 * (6.0 - fi));
    float rad = 0.22 + 0.42 * fract(fi * 0.618 + 0.13);
    vec2 c = vec2(cos(a), sin(b)) * rad;
    vec2 d = q - c;
    float w = exp(-dot(d, d) * 6.0);
    num += w * mod(fi, 2.0);
    den += w;
  }
  float t = num / max(den, 1e-5);
  float tone = smoothstep(0.14, 0.86, t);

  vec3 from = toLinear(uFrom);
  vec3 to = toLinear(uTo);
  vec3 col = mix(from, to, tone);

  float seam = 1.0 - abs(2.0 * t - 1.0);
  col += mix(from, to, 0.5) * seam * 0.14;
  col *= 0.82 + 0.3 * (1.0 - r * r);

  float ang = atan(q.y, q.x);
  float ringAlpha = 0.2 + 0.4 * uIn;
  vec3 ringCol = mix(col, vec3(1.0), 0.75);
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float radius = 0.5 + 0.12 * fk + 0.2 * uIn * (0.55 + 0.225 * fk);
    radius = min(radius, 0.915);
    float wobble = 0.01 * sin(ang * 3.0 + uFlow * (0.6 + 0.3 * fk) + fk * 2.1) * (0.5 + uIn);
    float width = 0.009 + 0.008 * uIn;
    float dr = (r + wobble - radius) / width;
    float line = exp(-dr * dr);
    float fade = 0.55 + 0.225 * fk;
    col = mix(col, ringCol, clamp(line * ringAlpha * fade, 0.0, 1.0));
  }

  float rim = smoothstep(edge - 0.07, edge, r);
  col = mix(col, col * 0.7, rim * 0.6);
  col += mix(from, to, 0.5) * smoothstep(edge - 0.035, edge - 0.005, r) * (1.0 - smoothstep(edge - 0.005, edge, r)) * 0.35;

  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(lum), col, uSat) * uBright;

  vec3 outCol = clamp(toSrgb(col), 0.0, 1.0);
  gl_FragColor = vec4(outCol * mask, mask);
}
`,ht=[{transform:"translateX(0)"},{transform:"translateX(-1.5px)"},{transform:"translateX(3px)"},{transform:"translateX(-2px)"},{transform:"translateX(1px)"},{transform:"translateX(0)"}],bt=({state:e="idle",size:n=168,speed:u=1,colorFrom:d="#38bdf8",colorTo:R="#f472b6",levelRef:X,label:G=tt?"Duotone Flow orb":"双色流动光球",className:K,ref:w})=>{const E=s.useRef(null),A=s.useRef(null),y=s.useRef(null),x=s.useRef(null),W=s.useRef({input:0,output:0,flow:3.7,spin:0,primed:!1}),F=s.useRef({flow:3.7,spin:0,input:0,output:0,saturation:1,brightness:1,from:v(d),to:v(R)}),[Y,S]=s.useState(!1),z=st(),k=ot(),L=z===!0&&!Y,J=s.useCallback(o=>{E.current=o,typeof w=="function"?w(o):w&&(w.current=o)},[w]),Q=s.useCallback(o=>{const t=W.current,g=o.reduced?ut:o.level,h=o.reduced?2.4:o.time,i=et(o.weights,dt(h,g)),r=j(i.input),m=j(i.output);if(!t.primed||o.reduced?(t.input=r,t.output=m,t.primed=!0):(t.input=I(t.input,r,r>t.input?B:H,o.dt),t.output=I(t.output,m,m>t.output?B:H,o.dt)),!o.reduced){const p=o.dt*Math.max(0,u)*i.motion;t.flow+=p*lt*pt(t.output),t.spin+=p*i.spin}const l=F.current;l.flow=t.flow,l.spin=t.spin,l.input=t.input,l.output=t.output,l.saturation=i.saturation,l.brightness=i.brightness,l.from=N(v(d),ct,o.weights.error),l.to=N(v(R),ft,o.weights.error),E.current?.style.setProperty("--orb-level",Math.max(t.input,t.output).toFixed(3)),x.current?.()},[d,R,u]);it(E,{state:e,levelRef:X,speed:u,onFrame:Q}),s.useEffect(()=>{if(!L)return;const o=y.current;if(!o)return;const t=o.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!t){S(!0);return}const g=(a,Z)=>{const b=t.createShader(a);return b?(t.shaderSource(b,Z),t.compileShader(b),t.getShaderParameter(b,t.COMPILE_STATUS)?b:(t.deleteShader(b),null)):null},h=g(t.VERTEX_SHADER,mt),i=g(t.FRAGMENT_SHADER,gt),r=t.createProgram(),m=()=>{h&&t.deleteShader(h),i&&t.deleteShader(i),r&&t.deleteProgram(r)};if(!h||!i||!r){m(),S(!0);return}if(t.attachShader(r,h),t.attachShader(r,i),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS)){m(),S(!0);return}t.useProgram(r);const l=Math.min(window.devicePixelRatio||1,2),p=Math.max(1,Math.round(n*l));o.width=p,o.height=p,t.viewport(0,0,p,p);const O=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,O),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);const P=t.getAttribLocation(r,"aPos");t.enableVertexAttribArray(P),t.vertexAttribPointer(P,2,t.FLOAT,!1,0,0);const c={size:t.getUniformLocation(r,"uSize"),flow:t.getUniformLocation(r,"uFlow"),spin:t.getUniformLocation(r,"uSpin"),input:t.getUniformLocation(r,"uIn"),output:t.getUniformLocation(r,"uOut"),saturation:t.getUniformLocation(r,"uSat"),brightness:t.getUniformLocation(r,"uBright"),from:t.getUniformLocation(r,"uFrom"),to:t.getUniformLocation(r,"uTo")};t.uniform1f(c.size,p);const T=()=>{const a=F.current;t.uniform1f(c.flow,a.flow),t.uniform1f(c.spin,a.spin),t.uniform1f(c.input,a.input),t.uniform1f(c.output,a.output),t.uniform1f(c.saturation,a.saturation),t.uniform1f(c.brightness,a.brightness),t.uniform3f(c.from,a.from[0],a.from[1],a.from[2]),t.uniform3f(c.to,a.to[0],a.to[1],a.to[2]),t.drawArrays(t.TRIANGLES,0,3)};x.current=T,T();const U=a=>{a.preventDefault(),x.current=null,S(!0)};return o.addEventListener("webglcontextlost",U),()=>{x.current=null,o.removeEventListener("webglcontextlost",U),t.deleteBuffer(O),m()}},[n,L]),s.useEffect(()=>{if(e!=="error"||k)return;const o=A.current;if(!o)return;const t=o.animate(ht,{duration:340,easing:"ease-out"});return()=>t.cancel()},[e,k]);const _=e==="error",C=e==="disabled",M=(o,t,g)=>({position:"absolute",inset:0,borderRadius:"50%",backgroundImage:`radial-gradient(circle at 30% 32%, ${q(o,.15)}, transparent 58%), radial-gradient(circle at 70% 66%, ${q(t,.1)}, transparent 60%), linear-gradient(140deg, ${o}, ${D(o,t,.5)} 50%, ${t})`,boxShadow:`inset 0 0 ${Math.round(n*.06)}px ${at(D(o,t,.5),.35)}`,opacity:g?1:0,transition:"opacity 0.35s ease"});return f.jsx("div",{ref:J,role:"img","aria-label":G,"data-state":e,className:K,style:{...rt({size:n,speed:u,colorFrom:d,colorTo:R}),width:n,height:n,position:"relative",display:"grid",placeItems:"center"},children:f.jsx("div",{ref:A,"aria-hidden":!0,style:{position:"absolute",inset:0,borderRadius:"50%"},children:L?f.jsx("canvas",{ref:y,style:{width:n,height:n,display:"block",borderRadius:"50%"}}):f.jsxs("div",{style:{position:"absolute",inset:`${Math.round(n*.02)}px`,borderRadius:"50%",scale:"calc(1 + var(--orb-level, 0) * 0.04)",opacity:C?.55:1,filter:C?"grayscale(0.88)":"grayscale(0)",transition:"opacity 0.4s ease, filter 0.4s ease"},children:[f.jsx("div",{style:M(d,R,!_)}),f.jsx("div",{style:M($,V,_)}),f.jsx("div",{style:{position:"absolute",inset:0,borderRadius:"50%",backgroundImage:"radial-gradient(circle closest-side, transparent 54%, rgba(255,255,255,0.55) 55%, transparent 56.5%, transparent 66%, rgba(255,255,255,0.5) 67%, transparent 68.5%, transparent 78%, rgba(255,255,255,0.45) 79%, transparent 80.5%)",opacity:"calc(0.2 + var(--orb-level, 0) * 0.4)",scale:"calc(1 + var(--orb-level, 0) * 0.12)"}})]})})})};function At(){return f.jsx("div",{className:"stage",children:f.jsx(bt,{state:"listening",size:184})})}export{At as default};
