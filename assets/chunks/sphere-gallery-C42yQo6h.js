import{r as C,j as P}from"./client-C42KW-Vk.js";import{s as Rt}from"./stage-i18n-CrbE8SK_.js";import{W as Et,S as rt,f as It,p as zt,C as qt,d as Ct,a7 as ct,a5 as it,m as he,n as lt,Y as dt,I as ut,V as m,Q as fe,ab as Lt,c as gt,z as Pt}from"./three.module-B_dyRva5.js";const vt=`
attribute vec3 aFx;   // bend, dim, lift
attribute vec2 aImg;  // atlas cell, image aspect
uniform float uAspect;
uniform float uExpand;
uniform float uShadow;
varying vec2 vUv;
varying vec2 vLocal;
varying vec3 vN;
varying vec3 vView;
varying vec2 vImg;
varying vec3 vFx;
varying float vDepth;
void main() {
  vec3 p = position;
  p.xy *= uExpand;
  // velocity bend: the edges lag behind the centre (z is in card heights after the instance scale)
  float bx = 2.0 * p.x;
  float by = 2.0 * p.y;
  p.z -= aFx.x * (bx * bx + 0.25 * by * by);
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  if (uShadow > 0.5) {
    // the shadow sits behind its card along the view ray, a little lower; lifted cards cast it further
    float s = length(instanceMatrix[1].xyz);
    mv.y -= (0.07 + 0.16 * aFx.z) * s;
    mv.z -= (0.22 + 0.45 * aFx.z) * s;
  }
  // normal of the bent surface; instance scale is (aspect, 1, 1) * h, hence the 1/aspect^2
  vec3 n = vec3(8.0 * aFx.x * p.x / (uAspect * uAspect), 2.0 * aFx.x * p.y, 1.0);
  vN = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * n);
  vView = mv.xyz;
  vUv = uv;
  vLocal = p.xy * vec2(uAspect, 1.0);
  vImg = aImg;
  vFx = aFx;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,yt=`
float sdCard(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}`,Vt=`
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform vec2 uPad;
uniform float uAspect;
uniform float uRadius;
uniform vec2 uFade;
varying vec2 vUv;
varying vec2 vLocal;
varying vec3 vN;
varying vec3 vView;
varying vec2 vImg;
varying vec3 vFx;
varying float vDepth;
${yt}
void main() {
  float sd = sdCard(vLocal, vec2(uAspect, 1.0) * 0.5, uRadius);
  float alpha = clamp(0.5 - sd / max(fwidth(sd), 1e-5), 0.0, 1.0);
  if (alpha < 0.004) discard;
  bool front = gl_FrontFacing;
  vec2 uv = vUv;
  if (!front) uv.x = 1.0 - uv.x;
  float ia = vImg.y;
  vec2 k = ia > uAspect ? vec2(uAspect / ia, 1.0) : vec2(1.0, ia / uAspect);
  uv = (uv - 0.5) * k + 0.5;
  uv.y = 1.0 - uv.y;
  float id = vImg.x + 0.5;
  vec2 cell = vec2(floor(mod(id, uGrid.x)), floor(id / uGrid.x));
  vec3 col = texture2D(uAtlas, (cell + uPad + uv * (1.0 - 2.0 * uPad)) / uGrid).rgb;
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));

  vec3 N = normalize(vN);
  if (!front) N = -N;
  vec3 V = normalize(-vView);
  float facing = clamp(dot(N, V), 0.0, 1.0);
  col *= 0.8 + 0.2 * facing;
  // glossy print: a soft key light that slides over the card as it turns or bends
  vec3 H = normalize(normalize(vec3(-0.35, 0.8, 0.5)) + V);
  float nh = max(dot(N, H), 0.0);
  vec3 spec = vec3(pow(nh, 70.0) * 0.28 + pow(nh, 9.0) * 0.035);

  // thickness: a darker band at the border and a hairline of light just inside it
  float edge = smoothstep(-0.05, 0.0, sd);
  col *= 1.0 - 0.32 * edge;
  float hair = smoothstep(-0.034, -0.024, sd) * (1.0 - smoothstep(-0.02, -0.01, sd));
  col += hair * 0.07 * (0.6 + 0.4 * clamp(vLocal.y * 2.0, -1.0, 1.0));

  if (!front) col = mix(col, vec3(luma), 0.45) * 0.72;

  float d = smoothstep(uFade.x, uFade.y, vDepth);
  col = mix(col, vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), 0.5 * d);
  col *= 1.0 - 0.3 * d;
  col *= 1.0 - 0.3 * vFx.y;
  col *= 1.0 + 0.06 * vFx.z;
  gl_FragColor = vec4(col + spec * (1.0 - 0.6 * d), alpha);
  #include <colorspace_fragment>
}`,Dt=`
uniform float uAspect;
uniform float uRadius;
uniform float uStrength;
uniform vec2 uFade;
varying vec2 vLocal;
varying vec3 vFx;
varying float vDepth;
${yt}
void main() {
  float sd = sdCard(vLocal, vec2(uAspect, 1.0) * 0.5, uRadius);
  float soft = 0.12 + 0.22 * vFx.z;
  float a = 1.0 - smoothstep(-soft, soft * 1.4, sd);
  float d = smoothstep(uFade.x, uFade.y, vDepth);
  a *= uStrength * (1.0 - 0.55 * d) * (1.0 - 0.35 * vFx.z);
  gl_FragColor = vec4(0.03, 0.03, 0.04, a);
}`,Yt=".sg-root{outline:none}.sg-root:focus-visible{box-shadow:inset 0 0 0 2px rgba(21,57,255,.55)}",Nt=Math.PI*2,bt=30,mt=Math.tan(bt/2*Math.PI/180),Ut=2.399963229728653;function pt(r,h,x){const w=.74*h;return{w,R:Math.max(1.85,Math.sqrt(r*w*w*2.6/x/(4*Math.PI)))}}const _=new m,ht=new m,L=new m,ft=new gt,xe=new fe,wt=new Pt,Mt=new m(0,1,0);function jt(r,h,x){L.copy(h).normalize(),_.crossVectors(x,L),_.lengthSq()<1e-8&&_.set(1,0,0),_.normalize(),ht.crossVectors(L,_),ft.makeBasis(_,ht,L),r.setFromRotationMatrix(ft)}function xt(r,h,x,w,V,O,W){const D=1-2*(r+.5)/h,ne=Math.sqrt(Math.max(0,1-D*D)),X=r*Ut;return L.set(Math.cos(X)*ne,D,Math.sin(X)*ne),O.copy(L).multiplyScalar(x.R),jt(W,L,Mt),xe.setFromEuler(wt.set(V.P+.22*Math.sin(V.t*.31),V.Y,0,"XYZ")),O.applyQuaternion(xe),W.premultiply(xe),x.w/w}const b=r=>{const h=Math.sin(r*127.1+311.7)*43758.5453;return h-Math.floor(h)};function Gt({images:r,count:h,speed:x=1,cardSize:w=1,cardAspect:V=16/11,cardRadius:O=.07,stagger:W=.6,onSelect:D,label:ne,className:X,style:St}){const Ce=C.useRef(null),oe=C.useRef({speed:x,cardSize:w,cardAspect:V,cardRadius:O,stagger:W,onSelect:D,images:r}),ge=C.useRef(()=>!1),ye=C.useRef(()=>{});C.useEffect(()=>{oe.current={speed:x,cardSize:w,cardAspect:V,cardRadius:O,stagger:W,onSelect:D,images:r}});const Le=Math.max(1,Math.min(200,Math.round(h??r.length)||1)),be=`${Le}
${r.join(`
`)}`;return C.useEffect(()=>{const o=Ce.current;if(!o)return;const Pe=be.split(`
`).slice(1).filter(Boolean),i=Number(be.split(`
`)[0]),Y=matchMedia("(prefers-reduced-motion: reduce)").matches;let p;try{p=new Et({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}p.outputColorSpace=rt,p.setClearColor(0,0),p.setPixelRatio(Math.min(2,devicePixelRatio||1));const we=p.domElement;we.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",o.appendChild(we);const Ve=new It,M=new zt(bt,1,.1,100),$=Math.max(1,Pe.length),S=Math.ceil(Math.sqrt($)),Me=Math.ceil($/S),De=Math.min(4096,p.capabilities.maxTextureSize),A=Math.floor(Math.min(560,De/S)),N=Math.floor(Math.min(A/1.4545,De/Me)),se=document.createElement("canvas");se.width=S*A,se.height=Me*N;const Se=se.getContext("2d");for(let e=0;e<$;e++)Se.fillStyle=["#c9c9cb","#c2c2c5","#cfcfd1"][e%3],Se.fillRect(e%S*A,Math.floor(e/S)*N,A,N);const U=new qt(se);U.colorSpace=rt,U.flipY=!1,U.anisotropy=Math.min(8,p.capabilities.getMaxAnisotropy());const B=new Ct(1,1,18,12),re=new ct(new Float32Array(i*3),3);re.setUsage(it);const ce=new ct(new Float32Array(i*2),2);for(let e=0;e<i;e++)ce.setXY(e,e%$,16/11);B.setAttribute("aFx",re),B.setAttribute("aImg",ce);const H={uAspect:{value:16/11},uRadius:{value:.07},uFade:{value:new he(6,12)}},Ye=new lt({vertexShader:vt,fragmentShader:Vt,side:dt,alphaToCoverage:!0,uniforms:{...H,uExpand:{value:1},uShadow:{value:0},uAtlas:{value:U},uGrid:{value:new he(S,Me)},uPad:{value:new he(6/A,6/N)}}}),Ne=new lt({vertexShader:vt,fragmentShader:Dt,side:dt,transparent:!0,depthWrite:!1,uniforms:{...H,uExpand:{value:1.5},uShadow:{value:1},uStrength:{value:.26}}}),g=new ut(B,Ye,i);g.instanceMatrix.setUsage(it),g.frustumCulled=!1;const ie=new ut(B,Ne,i);ie.instanceMatrix=g.instanceMatrix,ie.frustumCulled=!1,ie.renderOrder=1,Ve.add(g,ie);let Fe=!1;const Ft=Pe.map((e,a)=>{const n=new Image;return n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>{Se.drawImage(n,a%S*A,Math.floor(a/S)*N,A,N);const c=n.naturalWidth/Math.max(1,n.naturalHeight);for(let d=a;d<i;d+=$)ce.setY(d,c);ce.needsUpdate=!0,Fe=!0,v()},n.src=e,n}),le=Array.from({length:i},(e,a)=>({p:new m,q:new fe,s:0,prev:new m,p0:new m((b(a)-.5)*.4,(b(a+9)-.5)*.4,0),q0:new fe,off:new m,tumble:0,delay:0,k:0,kv:0,b:0,bv:0,hov:0,dim:0})),F={Y:0,P:.25,t:0};let Ue=0,k=0,Q=0,R=10,Ae=0,E=0,de=1,Z=1,K=-1;const J=new he(9,9),je=new Lt,I=new m,ee=new fe,l=new m,y=new m,z=new m,Ge=new gt;let q=pt(i,1,16/11);const Te=()=>{const e=o.getBoundingClientRect();de=Math.max(1,e.width),Z=Math.max(1,e.height),p.setSize(de,Z,!1),M.aspect=de/Z,M.updateProjectionMatrix()};Te();const At=()=>{const e=oe.current;Ue=E;for(let a=0;a<i;a++){const n=le[a];xt(a,i,q,e.cardAspect,F,I,ee),n.q0.copy(ee),n.delay=(b(a*3.1)*.5+a/i*.5)*e.stagger*.75,l.addVectors(n.p0,I).multiplyScalar(.5);const c=n.p0.distanceTo(I);l.lengthSq()<.09&&l.set(b(a)-.5,b(a+3)-.5,.3),l.normalize(),y.crossVectors(l,Mt),y.lengthSq()<1e-4&&y.set(1,0,0),y.normalize();const d=Math.min(1.8,.35+c*.32);n.off.copy(l).multiplyScalar(d*(.45+.6*b(a*1.7+E))).addScaledVector(y,d*(b(a*2.3+E)-.5)*1.3).add(z.set(0,0,d*(.1+.3*b(a*4.1+E)))),n.tumble=(b(a*5.3+E)-.5)*1.4,n.k=0,n.kv=0}};let s=null;const _e=()=>2*R*mt/Z,ke=e=>{const a=o.getBoundingClientRect();J.set((e.clientX-a.left)/a.width*2-1,-((e.clientY-a.top)/a.height)*2+1)},Oe=()=>{g.computeBoundingSphere(),je.setFromCamera(J,M);const e=je.intersectObject(g,!1)[0];return e&&e.instanceId!==void 0&&le[e.instanceId].s>.05?e.instanceId:-1},We=e=>{s||e.pointerType==="mouse"&&e.button!==0||(s={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),vx:0,vy:0,moved:!1,type:e.pointerType},o.setPointerCapture(e.pointerId),ke(e),k=0,Q=0,v())},Xe=e=>{if(ke(e),!s||s.id!==e.pointerId){v();return}const a=performance.now(),n=e.clientX-s.x,c=e.clientY-s.y;if(!s.moved&&Math.hypot(n,c)<5)return;s.moved||(s.moved=!0,o.style.cursor="grabbing");const d=_e(),j=n*d/q.R,ae=c*d/q.R;F.Y+=j,F.P+=ae;const G=Math.max(1,a-s.t)/1e3;s.vx=s.vx*.55+j/G*.45,s.vy=s.vy*.55+ae/G*.45,s.x=e.clientX,s.y=e.clientY,s.t=a,v()},ue=e=>{if(!s||s.id!==e.pointerId)return;const a=s;if(s=null,o.style.cursor="",a.moved){const n=performance.now()-a.t>90;k=n?0:Math.max(-9,Math.min(9,a.vx)),Q=n?0:Math.max(-40,Math.min(40,a.vy))}else{ke(e);const n=Oe(),c=oe.current;n>=0&&c.onSelect&&c.images.length&&c.onSelect(n,c.images[n%c.images.length])}a.type!=="mouse"&&J.set(9,9),v()},$e=()=>{J.set(9,9),v()},Be=e=>{Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2||(e.preventDefault(),F.Y-=e.deltaX*_e()/q.R,k=0,v())};o.addEventListener("pointerdown",We),o.addEventListener("pointermove",Xe),o.addEventListener("pointerup",ue),o.addEventListener("pointercancel",ue),o.addEventListener("pointerleave",$e),o.addEventListener("wheel",Be,{passive:!1});const He=2.6;ge.current=e=>e!=="ArrowLeft"&&e!=="ArrowRight"?!1:(k+=(e==="ArrowRight"?1:-1)*(Nt/10)*He,v(),!0);let te=0,ve=0,me=!0,Qe=!0;const Ze=e=>{te=0;const a=ve?Math.min(1/20,(e-ve)/1e3):1/60;ve=e,E+=a;const n=oe.current;Y||(F.t+=a);const c=Math.max(.3,n.cardAspect);if(H.uAspect.value=c,H.uRadius.value=Math.max(0,Math.min(.5,n.cardRadius)),q=pt(i,Math.max(.2,n.cardSize),c),Qe)if(Qe=!1,Y)for(const u of le)u.k=1;else At();const d=Y?0:n.speed;if(!s){const u=Math.exp(-a*He);k*=u,Q*=u,F.Y+=k*a+d*.13*a,F.P+=Q*a}const j=q.R+.35,ae=1.1*j/(mt*Math.min(1,de/Z)),G=5.2;Ae+=((ae-R)*G*G-2*G*Ae)*a,R+=Ae*a,Y&&(R=ae),M.position.set(0,0,R),M.lookAt(0,0,0),M.updateMatrixWorld(),H.uFade.value.set(R-j*.6,R+j*1.1),K=!s&&J.x<2?Oe():-1,o.style.cursor=s?.moved?"grabbing":K>=0&&n.onSelect?"pointer":"grab";const Re=7.5,kt=.58;let pe=s!==null||Math.abs(k)+Math.abs(Q)>1e-4||d!==0;for(let u=0;u<i;u++){const t=le[u],et=xt(u,i,q,c,F,I,ee);if(t.k<1||t.kv!==0){if(pe=!0,E-Ue>=t.delay){for(let ot=0;ot<3;ot++){const st=a/3;t.kv+=((1-t.k)*Re*Re-2*kt*Re*t.kv)*st,t.k+=t.kv*st}Math.abs(1-t.k)<1e-4&&Math.abs(t.kv)<.001&&(t.k=1,t.kv=0)}const f=t.k,T=Math.min(1,Math.max(0,f)),ze=1-f;l.addVectors(t.p0,I).multiplyScalar(.5).add(t.off),t.p.copy(t.p0).multiplyScalar(ze*ze).addScaledVector(l,2*ze*f).addScaledVector(I,f*f),t.q.slerpQuaternions(t.q0,ee,T);const qe=Math.sin(Math.PI*T);t.q.multiply(xe.setFromEuler(wt.set(qe*t.tumble,qe*t.tumble*.5,(f-T)*2.5*t.tumble))),t.s=et*T*(1-.1*qe)}else t.p.copy(I),t.q.copy(ee),t.s=et;const tt=u===K?1:0,at=K>=0&&u!==K?1:0;t.hov+=(tt-t.hov)*(1-Math.exp(-a*10)),t.dim+=(at-t.dim)*(1-Math.exp(-a*7)),(Math.abs(tt-t.hov)>.001||Math.abs(at-t.dim)>.001)&&(pe=!0),l.copy(t.p),t.hov>.001&&(y.copy(M.position).sub(t.p).normalize(),l.addScaledVector(y,t.hov*t.s*.9));const Ee=t.s*(1+.06*t.hov);z.copy(l).sub(t.prev),t.prev.copy(l);let nt=0;if(!Y&&z.lengthSq()<1.2){z.divideScalar(a),y.set(0,0,1).applyQuaternion(t.q);const f=z.dot(y),T=Math.sqrt(Math.max(0,z.lengthSq()-f*f));nt=Math.max(-.2,Math.min(.2,f*.035+T*.022))}const Ie=15;t.bv+=((nt-t.b)*Ie*Ie-2*.32*Ie*t.bv)*a,t.b+=t.bv*a,(Math.abs(t.b)>.001||Math.abs(t.bv)>.01)&&(pe=!0),Ge.compose(l,t.q,z.set(Ee*c,Ee,Ee)),g.setMatrixAt(u,Ge),re.setXYZ(u,t.b,t.dim,t.hov)}g.instanceMatrix.needsUpdate=!0,re.needsUpdate=!0,Fe&&(U.needsUpdate=!0,Fe=!1),p.render(Ve,M),me&&(pe||!Y)?te=requestAnimationFrame(Ze):ve=0},v=()=>{!te&&me&&(te=requestAnimationFrame(Ze))};v();const Ke=new ResizeObserver(()=>{Te(),v()});Ke.observe(o);const Je=new IntersectionObserver(([e])=>{me=e.isIntersecting,me&&v()});return Je.observe(o),ye.current=v,()=>{ye.current=()=>{},ge.current=()=>!1,cancelAnimationFrame(te),Ke.disconnect(),Je.disconnect(),o.removeEventListener("pointerdown",We),o.removeEventListener("pointermove",Xe),o.removeEventListener("pointerup",ue),o.removeEventListener("pointercancel",ue),o.removeEventListener("pointerleave",$e),o.removeEventListener("wheel",Be),Ft.forEach(e=>{e.onload=null,e.src=""}),B.dispose(),Ye.dispose(),Ne.dispose(),U.dispose(),g.dispose(),p.dispose(),p.forceContextLoss(),we.remove()}},[be]),C.useEffect(()=>{ye.current()}),P.jsxs("div",{className:`sg-root${X?` ${X}`:""}`,role:"region","aria-roledescription":"carousel","aria-label":ne??`Sphere gallery of ${Le} images`,tabIndex:0,onKeyDown:o=>{o.target===o.currentTarget&&ge.current(o.key)&&o.preventDefault()},style:{position:"relative",overflow:"hidden",...St},children:[P.jsx("style",{children:Yt}),P.jsx("div",{ref:Ce,style:{position:"absolute",inset:0,touchAction:"none",cursor:"grab"}})]})}const Tt={count:24,speed:1,cardSize:1,stagger:.6},_t=["submerged","liquid-orb","katana-slash","agent-face","grass-field","liquid-tank-slider","island-dock","fur-plush","edge-lens","blob-buddy","torn-title","horizon-chart","block-drag","ink-path","hairline-word","metal-flow","odometer","smash-counter","step-wheel","sticker-statement","swap-text","unfold-card","wave-flood","xray-lens","depth-field","emerge","formation-scroll","marquee-preloader"],Ot=_t.map(r=>`/posters/${r}.webp`);function Wt(r){return P.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:P.jsx(Gt,{...Tt,...r,images:Ot,label:Rt?"Gallery of component posters":"组件海报画廊",style:{position:"absolute",inset:0}})})}function Qt(){return P.jsx("div",{className:"spimi-stage",children:P.jsx(Wt,{})})}export{Qt as default};
