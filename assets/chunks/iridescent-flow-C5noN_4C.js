import{r as l,j as p}from"./client-C42KW-Vk.js";import{s as le}from"./stage-i18n-CrbE8SK_.js";import{o as ce,d as ue,b as fe,h as me,e as J,E as Q}from"./use-reduced-motion-DuWVIzlJ.js";import{u as pe}from"./use-orb-animator-DvdKHEFP.js";import{u as de}from"./use-webgl-support-jE1d2xw7.js";import"./use-in-view-B4tIR3Mu.js";const _={idle:.22,connecting:.55,listening:.72,thinking:.46,speaking:1.35,error:.4,disabled:.02},H=Object.keys(_),X=4.7,S=o=>{const[i,c,f]=me(o);return[i/255,c/255,f/255]},z=(o,i,c)=>[o[0]+(i[0]-o[0])*c,o[1]+(i[1]-o[1])*c,o[2]+(i[2]-o[2])*c],he=S(J),ve=S(Q),ge=`
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,be=`
precision highp float;

uniform float uSize;
uniform float uTime;
uniform float uFlow;
uniform float uLevel;
uniform vec3 uColorFrom;
uniform vec3 uColorTo;
uniform float uConnect;
uniform float uListen;
uniform float uThink;
uniform float uSpeak;
uniform float uError;
uniform float uDisabled;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.55;
  for (int i = 0; i < 3; i++) {
    v += amp * noise(p);
    p = p * 2.03 + vec2(11.7, 5.3);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - uSize) / uSize;
  float r = length(p);
  float mask = 1.0 - smoothstep(0.86, 0.92, r);
  if (mask < 0.003) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec2 drift = vec2(uFlow * 0.32, -uFlow * 0.21);
  vec2 q = vec2(fbm(p * 2.1 + drift), fbm(p * 2.1 + drift.yx + vec2(4.7, 1.9)));
  float n = fbm(p * 2.6 + 2.2 * q + vec2(uFlow * 0.42, uFlow * 0.27));

  float inter = sin(r * 24.0 - uTime * 3.1) * sin(r * 15.0 + uTime * 2.3);
  n += uThink * inter * (0.14 + 0.12 * uLevel);

  float ripple = sin(r * 30.0 + uTime * 6.5);
  n += uListen * ripple * (0.05 + 0.2 * uLevel);

  float emit = sin(r * 16.0 - uTime * 4.6);
  n += uSpeak * emit * (0.04 + 0.16 * uLevel);

  n = clamp(n, 0.0, 1.0);

  float fres = pow(smoothstep(0.3, 0.9, r), 2.0);

  float th = n * 1.7 + fres * 1.15 + uFlow * 0.1 + 0.14 * uSpeak - 0.1 * uListen;
  vec3 film = 0.5 + 0.5 * cos(6.28318 * (th + vec3(0.0, 0.33, 0.67)));

  float tone = clamp(smoothstep(0.15, 0.85, n) + 0.28 * uListen - 0.3 * uSpeak, 0.0, 1.0);
  vec3 base = mix(uColorFrom, uColorTo, tone);
  float irid = clamp(0.4 + 0.35 * uSpeak + 0.18 * uListen + 0.3 * uLevel, 0.0, 1.0);
  irid *= 1.0 - 0.75 * uError;
  irid *= 1.0 - 0.7 * uDisabled;

  vec3 col = base * (0.62 + 0.85 * n);
  col += mix(uColorFrom, uColorTo, 0.5) * (1.0 - smoothstep(0.05, 0.75, r)) * 0.3;
  col += film * irid * (0.35 + 0.65 * fres);

  float ang = atan(p.y, p.x);
  float sweep = pow(0.5 + 0.5 * cos(ang - uTime * 2.4), 10.0);
  col += mix(uColorTo, vec3(1.0), 0.55) * sweep * smoothstep(0.35, 0.85, r) * uConnect * 1.1;

  col *= 1.0 + uListen * 0.22 * max(ripple, 0.0) * (0.4 + 0.6 * uLevel);
  col += mix(uColorFrom, vec3(1.0), 0.35) * uSpeak * max(emit, 0.0) * (1.0 - smoothstep(0.1, 0.8, r)) * (0.08 + 0.3 * uLevel);
  col *= 1.0 + uThink * (0.12 * sin(uTime * 4.2) + 0.1 * inter);

  vec3 rim = mix(uColorTo, vec3(1.0), 0.45);
  col += rim * pow(smoothstep(0.55, 0.9, r), 3.0) * (0.4 + 0.55 * uLevel);
  col += vec3(0.98, 0.28, 0.35) * fres * uError * 0.35;

  col *= 0.9 + 0.45 * uLevel + 0.25 * uSpeak * uLevel;

  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lum), uDisabled * 0.85);
  col *= 1.0 - 0.35 * uDisabled;

  col = col / (1.0 + 0.22 * col);
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col * mask, mask);
}
`,Re=o=>{switch(o){case"listening":case"speaking":return 1;case"thinking":return .9;case"connecting":return .7;case"error":return .95;default:return .85}},xe=({state:o="idle",size:i=168,speed:c=1,colorFrom:f="#c084fc",colorTo:d="#67e8f9",levelRef:Z,label:ee=le?"Iridescent Flow orb":"虹彩流动光球",className:te,ref:h})=>{const T=l.useRef(null),O=l.useRef(null),P=l.useRef(i),v=l.useRef({from:f,to:d}),g=l.useRef(null),[oe,b]=l.useState(!1),y=de()===!0&&!oe,re=l.useCallback(r=>{T.current=r,typeof h=="function"?h(r):h&&(h.current=r)},[h]),ne=l.useCallback(r=>{T.current?.style.setProperty("--orb-level",r.level.toFixed(3)),g.current?.(r)},[]),{frameRef:R}=pe(T,{state:o,levelRef:Z,speed:c,onFrame:ne});l.useEffect(()=>{P.current=i,v.current={from:f,to:d},g.current?.(R.current)},[i,f,d,R]),l.useEffect(()=>{if(!y)return;const r=O.current;if(!r)return;const e=r.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!e){b(!0);return}const j=(a,u)=>{const n=e.createShader(a);return n?(e.shaderSource(n,u),e.compileShader(n),e.getShaderParameter(n,e.COMPILE_STATUS)?n:(e.deleteShader(n),null)):null},x=j(e.VERTEX_SHADER,ge),L=j(e.FRAGMENT_SHADER,be),t=e.createProgram(),E=()=>{x&&e.deleteShader(x),L&&e.deleteShader(L),t&&e.deleteProgram(t)};if(!x||!L||!t){E(),b(!0);return}if(e.attachShader(t,x),e.attachShader(t,L),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){E(),b(!0);return}e.useProgram(t);const D=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,D),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const $=e.getAttribLocation(t,"aPos");e.enableVertexAttribArray($),e.vertexAttribPointer($,2,e.FLOAT,!1,0,0);const s={size:e.getUniformLocation(t,"uSize"),time:e.getUniformLocation(t,"uTime"),flow:e.getUniformLocation(t,"uFlow"),level:e.getUniformLocation(t,"uLevel"),colorFrom:e.getUniformLocation(t,"uColorFrom"),colorTo:e.getUniformLocation(t,"uColorTo"),connect:e.getUniformLocation(t,"uConnect"),listen:e.getUniformLocation(t,"uListen"),think:e.getUniformLocation(t,"uThink"),speak:e.getUniformLocation(t,"uSpeak"),error:e.getUniformLocation(t,"uError"),disabled:e.getUniformLocation(t,"uDisabled")};let m=0;const ie=()=>{const a=Math.min(window.devicePixelRatio||1,2),u=Math.max(1,Math.round(P.current*a));u!==m&&(m=u,r.width=m,r.height=m,e.viewport(0,0,m,m),e.uniform1f(s.size,m))};let I="",V=[1,1,1],B=[1,1,1];const ae=()=>{const a=`${v.current.from}|${v.current.to}`;a!==I&&(I=a,V=S(v.current.from),B=S(v.current.to))},w=R.current;let G=0,N=w.phase,k=0;for(const a of H)k+=w.weights[a]*_[a];const K=({dt:a,phase:u,weights:n,level:se,reduced:Y})=>{ie(),ae();let F=0;for(const q of H)F+=n[q]*_[q];k=Y?F:ue(k,F,4,a),G+=Math.max(0,u-N)*k,N=u;const C=z(V,he,n.error),A=z(B,ve,n.error);e.uniform1f(s.time,u+X),e.uniform1f(s.flow,G),e.uniform1f(s.level,Y?fe(n,X):se),e.uniform3f(s.colorFrom,C[0],C[1],C[2]),e.uniform3f(s.colorTo,A[0],A[1],A[2]),e.uniform1f(s.connect,n.connecting),e.uniform1f(s.listen,n.listening),e.uniform1f(s.think,n.thinking),e.uniform1f(s.speak,n.speaking),e.uniform1f(s.error,n.error),e.uniform1f(s.disabled,n.disabled),e.drawArrays(e.TRIANGLES,0,3)};g.current=K,K(w);const W=a=>{a.preventDefault(),g.current=null,b(!0)};return r.addEventListener("webglcontextlost",W),()=>{r.removeEventListener("webglcontextlost",W),g.current=null,e.deleteBuffer(D),E()}},[y,R]);const U=o==="error",M=(r,e)=>({position:"absolute",inset:0,borderRadius:"50%",background:`radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.45), transparent 44%), conic-gradient(from 210deg, ${r}, ${e}, ${r}, ${e}, ${r})`,boxShadow:`0 0 calc(${Math.round(i*.08)}px + var(--orb-level, 0) * ${Math.round(i*.2)}px) color-mix(in oklab, ${e} 55%, transparent)`,transition:"opacity 0.35s ease"});return p.jsx("div",{ref:re,role:"img","aria-label":ee,"data-state":o,className:te,style:{...ce({size:i,speed:c,colorFrom:f,colorTo:d}),width:i,height:i,position:"relative",display:"grid",placeItems:"center",opacity:o==="disabled"?.5:1,filter:o==="disabled"?"grayscale(0.85)":"grayscale(0)",transition:"opacity 300ms ease, filter 300ms ease"},children:y?p.jsx("canvas",{ref:O,style:{width:i,height:i,borderRadius:"50%"}}):p.jsxs("div",{"aria-hidden":!0,style:{width:"100%",height:"100%",position:"relative",opacity:Re(o),transition:"opacity 0.3s ease"},children:[p.jsx("div",{style:{...M(f,d),opacity:U?0:1}}),p.jsx("div",{style:{...M(J,Q),opacity:U?1:0}})]})})};function Fe(){return p.jsx("div",{className:"stage",children:p.jsx(xe,{state:"listening",size:184})})}export{Fe as default};
