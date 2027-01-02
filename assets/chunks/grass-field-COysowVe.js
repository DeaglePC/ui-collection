import{r as q,j as W}from"./client-C42KW-Vk.js";import{W as Ae,f as Ce,p as Te,s as A,m as $,n as oe,Y as De,d as Pe,e as ae,ab as Oe,ac as He,V as pe,aa as we,F as ge,a7 as b}from"./three.module-B_dyRva5.js";const xe=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,ye=`
uniform float uTime;
uniform float uWind;
uniform vec2 uMouse;
uniform float uPart;
vec3 windBend(vec3 w, vec3 root, float h, float k) {
  // waves rolling across the field + a shiver + gusts
  float wave = sin(uTime * 1.1 + root.x * 0.35 + root.z * 0.22) * 0.5
             + sin(uTime * 2.6 + root.x * 1.6 - root.z * 1.2) * 0.14;
  float gust = smoothstep(0.35, 1.0, noise(vec2(root.x * 0.12 - uTime * 0.55, root.z * 0.12)));
  float bend = (wave * 0.16 + gust * 0.42) * h * h * k * uWind;
  w.x += bend;
  w.z += bend * 0.25;
  w.y -= abs(bend) * 0.22 * h;
  // the cursor pushes blades away from it, tips the most
  vec2 d = w.xz - uMouse;
  float push = smoothstep(uPart, 0.0, length(d)) * h * h * k * 0.8;
  w.xz += normalize(d + vec2(0.0001)) * push;
  w.y -= push * 0.5;
  return w;
}
`,Se=`
${xe}
${ye}
attribute vec3 aOffset;
attribute float aAngle;
attribute float aScale;
attribute float aTint;
attribute float aCurve;
varying float vH;
varying float vTint;
varying float vDist;
varying float vPatch;
varying float vLight;
void main() {
  vec3 p = position;
  float h = p.y;
  // clumps: low-frequency noise makes patches of taller and shorter grass
  float patchN = noise(aOffset.xz * 0.35);
  float scale = aScale * (0.7 + patchN * 0.75);
  p.y *= scale;
  p.x += aCurve * h * h * scale * 0.35;
  float c = cos(aAngle);
  float s = sin(aAngle);
  p = vec3(c * p.x, p.y, s * p.x);
  vec3 w = windBend(p + aOffset, aOffset, h, scale);
  vH = h;
  vTint = aTint;
  vPatch = patchN;
  vLight = 0.75 + 0.25 * abs(sin(aAngle + 0.6));
  vec4 mv = modelViewMatrix * vec4(w, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Ee=`
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
uniform vec3 uHaze;
uniform float uFar;
varying float vH;
varying float vTint;
varying float vDist;
varying float vPatch;
varying float vLight;
void main() {
  vec3 tip = mix(uTip, uDry, smoothstep(0.86, 1.0, vTint) * 0.85);
  tip = mix(tip, tip * vec3(0.86, 1.04, 0.9), vPatch);
  vec3 base = uBase * (0.75 + vTint * 0.3);
  vec3 col = mix(base, tip, pow(vH, 1.15));
  col *= mix(0.55, 1.08, vH) * vLight;
  col += vec3(0.1, 0.09, 0.02) * pow(vH, 6.0);
  // a touch of posterisation reads as painted rather than noisy
  col = mix(col, floor(col * 7.0 + 0.5) / 7.0, 0.3);
  float fog = smoothstep(uFar * 0.42, uFar, vDist);
  col = mix(col, uHaze, fog * 0.8);
  gl_FragColor = vec4(col, 1.0);
}
`,Ge=`
${xe}
${ye}
attribute vec3 aOffset;
attribute float aSize;
attribute vec3 aColor;
varying vec2 vUv;
varying vec3 vColor;
varying float vDist;
void main() {
  // the head rides the same wind and parting as a blade of its stem height
  vec3 stem = windBend(aOffset, vec3(aOffset.x, 0.0, aOffset.z), 1.0, aOffset.y * 1.6);
  vec4 mv = modelViewMatrix * vec4(stem, 1.0);
  mv.xy += position.xy * aSize;
  vUv = position.xy;
  vColor = aColor;
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Re=`
uniform vec3 uHaze;
uniform vec3 uCenter;
uniform float uFar;
varying vec2 vUv;
varying vec3 vColor;
varying float vDist;
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float petals = 0.36 + 0.14 * cos(a * 5.0);
  if (r > petals) discard;
  vec3 col = r < 0.13 ? uCenter : vColor;
  float fog = smoothstep(uFar * 0.42, uFar, vDist);
  gl_FragColor = vec4(mix(col, uHaze, fog * 0.8), 1.0);
}
`,Le=`
varying float vDist;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,Ie=`
uniform vec3 uGround;
uniform vec3 uHaze;
uniform float uFar;
varying float vDist;
void main() {
  float fog = smoothstep(uFar * 0.42, uFar, vDist);
  float edge = 1.0 - smoothstep(uFar * 0.86, uFar * 0.98, vDist);
  gl_FragColor = vec4(mix(uGround * 0.55, uHaze, fog * 0.8), edge);
}
`;function We(){const w=[],f=[];for(let u=0;u<5;u++){const s=u/5,o=.055*Math.pow(1-s,.8);w.push(-o,s,0,o,s,0)}w.push(0,1,0);for(let u=0;u<4;u++){const s=u*2;f.push(s,s+1,s+2,s+1,s+3,s+2)}const r=8;f.push(r,r+1,10);const h=new we;return h.setAttribute("position",new ge(w,3)),h.setIndex(f),h}function Be(){const n=new we;return n.setAttribute("position",new ge([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]),n}function je({baseColor:n="#2d5a1c",tipColor:w="#b4da64",dryColor:f="#e2c86c",groundColor:r="#24501a",hazeColor:h="#d6d8a2",flowerColors:u=["#fffff8","#ffdb4d","#ffbdcc","#fffff8"],flowerCenter:s="#fac733",density:o=1,flowers:m=520,wind:x=1,windSpeed:l=1,partRadius:S=1.3,cursor:E="auto",className:B,style:j}){const G=q.useRef(null),C=q.useRef(null),T=u.join(",");return q.useEffect(()=>{const y=G.current;if(!y)return;let i;const c=window.setTimeout(()=>{i=_e(y,C,{density:o,flowers:m,flowerColors:T.split(",")})},60);return()=>{window.clearTimeout(c),i?.(),C.current=null}},[o,m,T]),q.useEffect(()=>{const y=()=>{const c=C.current;if(!c)return!1;const v=c.uniforms;return v.uBase.value.set(n),v.uTip.value.set(w),v.uDry.value.set(f),v.uGround.value.set(r),v.uHaze.value.set(h),v.uCenter.value.set(s),v.uWind.value=x,v.uPart.value=S,c.speed=l,c.cursor=E,c.redraw(),!0};if(y())return;const i=window.setInterval(()=>y()&&window.clearInterval(i),50);return()=>window.clearInterval(i)},[n,w,f,r,h,s,x,l,S,E,o,m,T]),W.jsx("div",{ref:G,className:B,"aria-hidden":"true",style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",...j}})}function _e(n,w,f){let r;try{r=new Ae({alpha:!0,antialias:!1,powerPreference:"low-power"})}catch{return}const h=matchMedia("(prefers-reduced-motion: reduce)").matches;r.setClearColor(0,0);const u=r.domElement;u.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",n.appendChild(u);const s=new Ce,o=new Te(30,1,.1,80);o.position.set(0,1.35,6.4),o.lookAt(0,.12,0);const m=5.3,x=-15,l={uTime:{value:0},uWind:{value:1},uMouse:{value:new $(99,99)},uPart:{value:1.3},uHaze:{value:new A},uFar:{value:o.position.z-x}},S={value:new A},E={value:new A},B={value:new A},j={value:new A},G={value:new A},C=new oe({vertexShader:Se,fragmentShader:Ee,side:De,uniforms:{...l,uBase:S,uTip:E,uDry:B}}),T=new oe({vertexShader:Ge,fragmentShader:Re,uniforms:{...l,uCenter:G}}),y=new oe({vertexShader:Le,fragmentShader:Ie,transparent:!0,depthWrite:!1,uniforms:{uGround:j,uHaze:l.uHaze,uFar:l.uFar}}),i=We(),c=Be(),v=new Pe(80,m-x+2),_=new ae(v,y);_.rotation.x=-Math.PI/2,_.position.set(0,-.01,(m+x)/2),_.renderOrder=-1;const ne=new ae(i,C),X=new ae(c,T);ne.frustumCulled=!1,X.frustumCulled=!1,s.add(_,ne,X);const d=t=>{const a=Math.sin(t*127.1+311.7)*43758.5453;return a-Math.floor(a)},se=t=>Math.tan(o.fov/2*Math.PI/180)*t*1.12,be=(t,a)=>{const M=se(t),z=e=>(o.position.z-e)*M+.4,p=Math.max(1e3,Math.round((a?42e3:16e3)*f.density)),g=new Float32Array(p*3),F=new Float32Array(p),P=new Float32Array(p),I=new Float32Array(p),V=new Float32Array(p);for(let e=0;e<p;e++){const H=m-(m-x)*Math.pow(d(e+1),1.85);g[e*3]=(d(e+7.3)*2-1)*z(H),g[e*3+2]=H,F[e]=d(e+3.1)*Math.PI,P[e]=.3+d(e+5.7)*.5+(H>2.5?.1:0),I[e]=d(e+9.9),V[e]=d(e+2.2)*2-1}i.setAttribute("aOffset",new b(g,3)),i.setAttribute("aAngle",new b(F,1)),i.setAttribute("aScale",new b(P,1)),i.setAttribute("aTint",new b(I,1)),i.setAttribute("aCurve",new b(V,1)),i.instanceCount=p;const O=Math.max(0,Math.round(f.flowers*(a?1:.32))),k=new Float32Array(Math.max(1,O)*3),de=new Float32Array(Math.max(1,O)),he=new Float32Array(Math.max(1,O)*3),me=(f.flowerColors.length?f.flowerColors:["#ffffff"]).map(e=>new A(e));for(let e=0;e<O;e++){const H=m-.4-(m-.4-x*.7)*Math.pow(d(e+51),1.6);k[e*3]=(d(e+61)*2-1)*z(H),k[e*3+1]=.2+d(e+71)*.28,k[e*3+2]=H,de[e]=.07+d(e+81)*.05;const te=me[Math.floor(d(e+91)*me.length)];he.set([te.r,te.g,te.b],e*3)}c.setAttribute("aOffset",new b(k,3)),c.setAttribute("aSize",new b(de,1)),c.setAttribute("aColor",new b(he,3)),c.instanceCount=O,X.visible=O>0},D={x:99,z:99,at:-1e9},R=new $(99,99),Me=new $,re=new Oe,ze=new He(new pe(0,1,0),0),Y=new pe,N=new $,ie=t=>{const a=n.getBoundingClientRect();N.set((t.clientX-a.left)/a.width*2-1,-((t.clientY-a.top)/a.height)*2+1),!(Math.abs(N.x)>1.05||Math.abs(N.y)>1.05)&&(re.setFromCamera(N,o),re.ray.intersectPlane(ze,Y)&&(D.x=Y.x,D.z=Y.z,D.at=performance.now()))};let ce=0,K=performance.now();const Fe=t=>{const a=Math.min(.05,(t-K)/1e3);K=t;const M=w.current;ce+=a*(M?.speed??1),l.uTime.value=ce;const z=M?.cursor??"auto",p=(z==="pointer"||z==="auto")&&t-D.at<1600;let g=99,F=99;if(p)g=D.x,F=D.z;else if(z==="auto"||z==="wander"){const P=t/1e3,I=-1.5+Math.sin(P*.41)*1,V=(o.position.z-I)*se(o.aspect)/1.12;g=(Math.sin(P*.29)*.72+Math.sin(P*.83+1.3)*.18)*V,F=I}g===99?R.set(99,99):R.x===99?R.set(g,F):R.lerp(Me.set(g,F),1-Math.exp(-a*(p?14:4))),l.uMouse.value.copy(R)},J=()=>r.render(s,o);let U=0,Q=!0;const ue=()=>{const t=n.clientWidth,a=n.clientHeight;if(!t||!a)return;r.setPixelRatio(Math.min(devicePixelRatio||1,t<760?1.5:1.75)),r.setSize(t,a,!1),o.aspect=t/a,o.updateProjectionMatrix();const M=t>=760;(Math.abs(o.aspect-U)/(U||1)>.2||M!==Q)&&(U=o.aspect,Q=M,be(U,Q)),J()};let L=0,Z=!0;const le=t=>{L=0,!(!Z||document.hidden)&&(Fe(t),J(),L=requestAnimationFrame(le))},ee=()=>{Z&&!h&&!document.hidden&&!L&&(K=performance.now(),L=requestAnimationFrame(le))},fe=new IntersectionObserver(([t])=>{Z=t.isIntersecting,ee()});fe.observe(n);const ve=new ResizeObserver(ue);return ve.observe(n),w.current={uniforms:{uHaze:l.uHaze,uWind:l.uWind,uPart:l.uPart,uCenter:G,uBase:S,uTip:E,uDry:B,uGround:j},speed:1,cursor:"auto",redraw:()=>{h&&J()}},ue(),h||addEventListener("pointermove",ie,{passive:!0}),document.addEventListener("visibilitychange",ee),()=>{cancelAnimationFrame(L),fe.disconnect(),ve.disconnect(),removeEventListener("pointermove",ie),document.removeEventListener("visibilitychange",ee),i.dispose(),c.dispose(),v.dispose(),C.dispose(),T.dispose(),y.dispose(),r.dispose(),r.forceContextLoss(),u.remove()}}const Ne={tipColor:"#b4da64",baseColor:"#2d5a1c",hazeColor:"#d9d9d9",wind:1,windSpeed:1,density:1,flowers:520};function Ue(n){return W.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:W.jsx(je,{...Ne,...n})})}function qe(){return W.jsx("div",{className:"spimi-stage",children:W.jsx(Ue,{})})}export{qe as default};
