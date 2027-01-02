import{r as o,j as x}from"./client-C42KW-Vk.js";import{s as le}from"./stage-i18n-CrbE8SK_.js";import{u as fe,g as he,a as pe,o as de,h as me,e as ae,E as se}from"./use-reduced-motion-DuWVIzlJ.js";import{u as ge}from"./use-orb-animator-DvdKHEFP.js";import{u as Re}from"./use-webgl-support-jE1d2xw7.js";import"./use-in-view-B4tIR3Mu.js";const G={idle:{speed:10,scale:.24,thick:.05,warp:.055,brightLo:1,brightHi:1,shimmer:0,sweepRate:.6,desat:0},connecting:{speed:14,scale:.22,thick:.045,warp:.04,brightLo:.9,brightHi:.9,shimmer:1,sweepRate:1.3,desat:0},listening:{speed:20,scale:.3,thick:.058,warp:.1,brightLo:1.5,brightHi:2,shimmer:0,sweepRate:.8,desat:0},thinking:{speed:30,scale:.27,thick:.05,warp:.14,brightLo:.5,brightHi:2.5,shimmer:.6,sweepRate:2.8,desat:0},speaking:{speed:70,scale:.2,thick:.06,warp:.12,brightLo:1.6,brightHi:1.6,shimmer:0,sweepRate:1,desat:0},error:{speed:25,scale:.24,thick:.058,warp:.18,brightLo:1.4,brightHi:1.4,shimmer:0,sweepRate:.6,desat:0},disabled:{speed:0,scale:.2,thick:.04,warp:.05,brightLo:.5,brightHi:.5,shimmer:0,sweepRate:0,desat:.85}},xe=.02,be=.35,z=.26,ee=1.05,we=.2,ve={omega:2*Math.PI/1,zeta:1-.35},Se={omega:2*Math.PI/.8,zeta:1},Ae=(t,r,a,n,i)=>{if(i<=0)return;const b=t.x-r,k=t.v;if(n<1){const w=a*Math.sqrt(1-n*n),P=Math.exp(-n*a*i),y=Math.cos(w*i),E=Math.sin(w*i),L=(k+n*a*b)/w,_=P*(b*y+L*E);t.x=r+_,t.v=-n*a*_+P*w*(L*y-b*E);return}const T=Math.exp(-a*i),m=k+a*b;t.x=r+(b+m*i)*T,t.v=(k-a*i*m)*T},ke=t=>{const r=t/be,a=Math.floor(r),n=r-a,i=1-(1-n)*(1-n);return a%2===0?i:1-i},H=t=>{const[r,a,n]=me(t);return[r/255,a/255,n/255]},te=(t,r,a)=>[t[0]+(r[0]-t[0])*a,t[1]+(r[1]-t[1])*a,t[2]+(r[2]-t[2])*a],Pe=H(ae),ye=H(se),Ee=`
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Le=`
precision highp float;

uniform float uRes;
uniform float uPhase;
uniform float uSweep;
uniform float uRadius;
uniform float uThick;
uniform float uWarp;
uniform float uBright;
uniform float uShimmer;
uniform float uDesat;
uniform vec3 uFrom;
uniform vec3 uTo;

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

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - uRes) / uRes;
  float r = length(p);
  float edge = 1.0 - smoothstep(0.8, 1.0, r);
  if (edge <= 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  float a = atan(p.y, p.x);

  vec3 acc = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float ph = uPhase * (1.0 + 0.35 * fi) + fi * 2.1;
    float amp1 = 0.6 + 0.8 * noise(vec2(ph * 0.35, fi * 7.3));
    float amp2 = 0.4 + 0.8 * noise(vec2(fi * 3.9, ph * 0.28 + 4.0));
    float n = 0.5 * amp1 * sin(3.0 * a + ph * 1.3)
      + 0.32 * amp2 * sin(5.0 * a - ph * 1.7 + fi * 2.0)
      + 0.22 * sin(2.0 * a + ph * 0.8 + fi);
    n *= 0.5;
    float rr = uRadius * (1.0 + n * uWarp * 2.2) + (fi - 1.0) * uThick * 0.9;
    float d = abs(r - rr);
    float w = uThick * (0.8 + 0.6 * abs(n));
    float band = exp(-(d * d) / (w * w));
    float bloom = exp(-d / (w * 2.6));
    float hue = 0.5 + 0.5 * sin(a + uPhase * 0.3 + fi * 1.4 + n * 3.0);
    vec3 c = mix(uFrom, uTo, smoothstep(0.1, 0.9, hue));
    float layer = i == 1 ? 1.0 : 0.55;
    acc += c * (band * 1.0 + bloom * 0.28) * layer;
    acc += mix(c, vec3(1.0), 0.45) * pow(band, 6.0) * 0.35 * layer;
  }

  float hollow = smoothstep(uRadius * 0.25, uRadius * 0.95, r);
  acc *= mix(0.1, 1.0, hollow);

  float sweep = pow(0.5 + 0.5 * cos(a - uSweep), 6.0);
  float sweep2 = pow(0.5 + 0.5 * cos(a - uSweep * 0.7 + 2.6), 10.0);
  acc *= 1.0 + uShimmer * (sweep * 1.5 + sweep2 * 0.8);

  acc *= uBright;

  float lum = dot(acc, vec3(0.299, 0.587, 0.114));
  acc = mix(acc, vec3(lum), uDesat);

  float peak = max(max(acc.r, acc.g), acc.b);
  vec3 hueKeep = acc * ((1.0 - exp(-peak * 1.3)) / max(peak, 1e-4));
  vec3 col = mix(hueKeep, 1.0 - exp(-acc * 1.3), 0.45);
  col *= edge;
  float alpha = clamp(max(max(col.r, col.g), col.b) * 1.25, 0.0, 1.0);
  col *= mix(1.0, 0.78, uDesat);
  gl_FragColor = vec4(col, alpha);
}
`,_e=["uRes","uPhase","uSweep","uRadius","uThick","uWarp","uBright","uShimmer","uDesat","uFrom","uTo"],re=(t,r,a)=>({position:"absolute",inset:"14%",borderRadius:"50%",background:`conic-gradient(from 0deg, ${t}, ${r}, ${t}, ${r}, ${t})`,WebkitMask:"radial-gradient(closest-side, transparent 72%, #000 80%, #000 88%, transparent 100%)",mask:"radial-gradient(closest-side, transparent 72%, #000 80%, #000 88%, transparent 100%)",filter:`blur(${Math.max(1,Math.round(a*.012))}px) drop-shadow(0 0 ${Math.round(a*.06)}px ${r})`}),Fe=({state:t="idle",size:r=168,speed:a=1,colorFrom:n="#34d399",colorTo:i="#60a5fa",levelRef:b,label:k=le?"Aura Field orb":"光晕场光球",className:T,ref:m})=>{const w=o.useRef(null),P=o.useRef(null),y=o.useRef(null),E=o.useRef(null),L=o.useRef(null),_=o.useRef(null),O=o.useRef(null),oe=o.useRef({shaderPhase:0,sweep:0,pulse:0,spring:{x:G[t].scale,v:0}}),[ne,I]=o.useState(!1),ie=Re(),V=fe(),N=ie===!0&&!ne,ce=o.useCallback(c=>{w.current=c,typeof m=="function"?m(c):m&&(m.current=c)},[m]),W=o.useMemo(()=>H(n),[n]),X=o.useMemo(()=>H(i),[i]),C=o.useCallback(c=>{const{dt:e,weights:h,level:v,reduced:S,state:l}=c,u=oe.current,f=he(h,G),d=Math.max(0,a),F=G[l].scale;if(S)u.spring.x=F,u.spring.v=0;else{const s=l==="listening"?ve:Se;Ae(u.spring,F,s.omega,s.zeta,e),u.shaderPhase+=e*d*f.speed*xe,u.sweep+=e*d*f.sweepRate,u.pulse+=e*d}const B=S?.5:ke(u.pulse),M=f.brightLo+(f.brightHi-f.brightLo)*B,A=h.speaking*v,g=u.spring.x+we*A,D=z+ee*g,R=f.thick+.035*A,ue=f.warp+.14*A+.04*h.listening*v,q=.5+.42*M,J=O.current;if(J){const{gl:s,loc:p}=J,$=te(W,Pe,h.error),j=te(X,ye,h.error);s.uniform1f(p.uPhase,u.shaderPhase),s.uniform1f(p.uSweep,u.sweep),s.uniform1f(p.uRadius,D),s.uniform1f(p.uThick,R),s.uniform1f(p.uWarp,ue),s.uniform1f(p.uBright,q),s.uniform1f(p.uShimmer,f.shimmer),s.uniform1f(p.uDesat,f.desat),s.uniform3f(p.uFrom,$[0],$[1],$[2]),s.uniform3f(p.uTo,j[0],j[1],j[2]),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLES,0,3)}const U=E.current;if(U){const s=(u.shaderPhase*40%360).toFixed(2);U.style.transform=`rotate(${s}deg) scale(${(D/(z+ee*.3)).toFixed(4)})`,U.style.opacity=pe(.35+.5*q).toFixed(3),U.style.filter=`grayscale(${f.desat.toFixed(3)})`}const Q=L.current;Q&&(Q.style.opacity=(1-h.error).toFixed(3));const Z=_.current;Z&&(Z.style.opacity=h.error.toFixed(3))},[a,W,X]),{frameRef:K}=ge(w,{state:t,levelRef:b,speed:a,onFrame:C}),Y=o.useRef(C);return o.useEffect(()=>{Y.current=C},[C]),o.useEffect(()=>{if(!N)return;const c=y.current;if(!c)return;const e=c.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"low-power"});if(!e){I(!0);return}const h=(g,D)=>{const R=e.createShader(g);return R?(e.shaderSource(R,D),e.compileShader(R),e.getShaderParameter(R,e.COMPILE_STATUS)?R:(e.deleteShader(R),null)):null},v=h(e.VERTEX_SHADER,Ee),S=h(e.FRAGMENT_SHADER,Le),l=e.createProgram(),u=()=>{v&&e.deleteShader(v),S&&e.deleteShader(S),l&&e.deleteProgram(l)};if(!v||!S||!l){u(),I(!0);return}if(e.attachShader(l,v),e.attachShader(l,S),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){u(),I(!0);return}e.useProgram(l);const f=Math.min(window.devicePixelRatio||1,2),d=Math.max(1,Math.round(r*f));c.width=d,c.height=d,e.viewport(0,0,d,d),e.clearColor(0,0,0,0);const F=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const B=e.getAttribLocation(l,"aPos");e.enableVertexAttribArray(B),e.vertexAttribPointer(B,2,e.FLOAT,!1,0,0);const M={};for(const g of _e)M[g]=e.getUniformLocation(l,g);e.uniform1f(M.uRes,d),O.current={gl:e,loc:M},Y.current(K.current);const A=g=>{g.preventDefault(),O.current=null,I(!0)};return c.addEventListener("webglcontextlost",A),()=>{c.removeEventListener("webglcontextlost",A),O.current=null,e.deleteBuffer(F),u()}},[r,N,K]),o.useEffect(()=>{if(t!=="error"||V)return;const c=P.current;if(!c)return;const e=c.animate([{transform:"translateX(0)"},{transform:"translateX(-1.5px)"},{transform:"translateX(3px)"},{transform:"translateX(-2px)"},{transform:"translateX(1px)"},{transform:"translateX(0)"}],{duration:340,easing:"ease-out"});return()=>e.cancel()},[t,V]),x.jsx("div",{ref:ce,role:"img","aria-label":k,"data-state":t,className:T,style:{...de({size:r,speed:a,colorFrom:n,colorTo:i}),width:r,height:r,position:"relative"},children:x.jsx("div",{ref:P,"aria-hidden":!0,style:{position:"absolute",inset:0},children:N?x.jsx("canvas",{ref:y,style:{width:r,height:r,display:"block"}}):x.jsxs("div",{ref:E,style:{position:"absolute",inset:0},children:[x.jsx("div",{ref:L,style:re(n,i,r)}),x.jsx("div",{ref:_,style:{...re(ae,se,r),opacity:0}})]})})})};function De(){return x.jsx("div",{className:"stage",children:x.jsx(Fe,{state:"listening",size:184})})}export{De as default};
