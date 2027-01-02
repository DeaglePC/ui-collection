import{r as D,j as P}from"./client-C42KW-Vk.js";import{s as Et}from"./stage-i18n-CrbE8SK_.js";import{W as It,S as dt,f as zt,p as Lt,C as qt,d as Vt,a7 as ut,a5 as vt,m as ye,n as mt,Y as ht,I as ft,V as f,Q as be,ab as Dt,c as wt,z as Pt}from"./three.module-B_dyRva5.js";const pt=`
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
}`,Mt=`
float sdCard(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}`,Tt=`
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
${Mt}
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
}`,Ut=`
uniform float uAspect;
uniform float uRadius;
uniform float uStrength;
uniform vec2 uFade;
varying vec2 vLocal;
varying vec3 vFx;
varying float vDepth;
${Mt}
void main() {
  float sd = sdCard(vLocal, vec2(uAspect, 1.0) * 0.5, uRadius);
  float soft = 0.12 + 0.22 * vFx.z;
  float a = 1.0 - smoothstep(-soft, soft * 1.4, sd);
  float d = smoothstep(uFade.x, uFade.y, vDepth);
  a *= uStrength * (1.0 - 0.55 * d) * (1.0 - 0.35 * vFx.z);
  gl_FragColor = vec4(0.03, 0.03, 0.04, a);
}`,Yt=".hg-root{outline:none}.hg-root:focus-visible{box-shadow:inset 0 0 0 2px rgba(21,57,255,.55)}",we=Math.PI*2,St=30,De=Math.tan(St/2*Math.PI/180),se=10,Pe=.26;function xt(r,c,l){const v=.6*c,y=Math.max(1.2,se*v*1.08/we),A=v/l*2.2/se,F=r*A/2*Math.cos(Pe)+y*Math.sin(Pe);return{w:v,R:y,dy:A,ext:[y+v*.5,F],near:y*.7}}const Nt=(r,c,l)=>{const v=Math.min(1,Math.max(0,(l-r)/(c-r)));return v*v*(3-2*v)},jt=(r,c)=>(r%c+c)%c,X=new f,gt=new f,H=new f,yt=new wt,oe=new be,At=new Pt,Ft=new f(0,1,0),Gt=new f(0,0,1);function _t(r,c,l){H.copy(c).normalize(),X.crossVectors(l,H),X.lengthSq()<1e-8&&X.set(1,0,0),X.normalize(),gt.crossVectors(H,X),yt.makeBasis(X,gt,H),r.setFromRotationMatrix(yt)}function bt(r,c,l,v,y,A,F){const re=l.w/v,ce=r+y.C,O=jt(ce,c),T=ce*we/se+y.Y,ie=(O-c/2+.5)*l.dy;A.set(l.R*Math.sin(T),ie,l.R*Math.cos(T)),H.set(Math.sin(T),0,Math.cos(T)),_t(F,H,Ft),F.multiply(oe.setFromAxisAngle(Gt,Math.atan2(l.dy*se,we*l.R))),oe.setFromEuler(At.set(Pe,0,.1)),A.applyQuaternion(oe),F.premultiply(oe);const U=Math.abs(O-c/2+.5)/(c/2);return re*(1-Nt(.74,1,U))}const S=r=>{const c=Math.sin(r*127.1+311.7)*43758.5453;return c-Math.floor(c)};function Wt({images:r,count:c,speed:l=1,cardSize:v=1,cardAspect:y=16/11,cardRadius:A=.07,stagger:F=.6,onSelect:re,label:ce,className:O,style:T}){const ie=D.useRef(null),U=D.useRef({speed:l,cardSize:v,cardAspect:y,cardRadius:A,stagger:F,onSelect:re,images:r}),Me=D.useRef(()=>!1),Se=D.useRef(()=>{});D.useEffect(()=>{U.current={speed:l,cardSize:v,cardAspect:y,cardRadius:A,stagger:F,onSelect:re,images:r}});const Te=Math.max(1,Math.min(200,Math.round(c??r.length)||1)),Ae=`${Te}
${r.join(`
`)}`;return D.useEffect(()=>{const o=ie.current;if(!o)return;const Ue=Ae.split(`
`).slice(1).filter(Boolean),d=Number(Ae.split(`
`)[0]),Y=matchMedia("(prefers-reduced-motion: reduce)").matches;let x;try{x=new It({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}x.outputColorSpace=dt,x.setClearColor(0,0),x.setPixelRatio(Math.min(2,devicePixelRatio||1));const Fe=x.domElement;Fe.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",o.appendChild(Fe);const Ye=new zt,k=new Lt(St,1,.1,100),$=Math.max(1,Ue.length),R=Math.ceil(Math.sqrt($)),ke=Math.ceil($/R),Ne=Math.min(4096,x.capabilities.maxTextureSize),E=Math.floor(Math.min(560,Ne/R)),N=Math.floor(Math.min(E/1.4545,Ne/ke)),le=document.createElement("canvas");le.width=R*E,le.height=ke*N;const Re=le.getContext("2d");for(let e=0;e<$;e++)Re.fillStyle=["#c9c9cb","#c2c2c5","#cfcfd1"][e%3],Re.fillRect(e%R*E,Math.floor(e/R)*N,E,N);const j=new qt(le);j.colorSpace=dt,j.flipY=!1,j.anisotropy=Math.min(8,x.capabilities.getMaxAnisotropy());const B=new Vt(1,1,18,12),de=new ut(new Float32Array(d*3),3);de.setUsage(vt);const ue=new ut(new Float32Array(d*2),2);for(let e=0;e<d;e++)ue.setXY(e,e%$,16/11);B.setAttribute("aFx",de),B.setAttribute("aImg",ue);const Q={uAspect:{value:16/11},uRadius:{value:.07},uFade:{value:new ye(6,12)}},je=new mt({vertexShader:pt,fragmentShader:Tt,side:ht,alphaToCoverage:!0,uniforms:{...Q,uExpand:{value:1},uShadow:{value:0},uAtlas:{value:j},uGrid:{value:new ye(R,ke)},uPad:{value:new ye(6/E,6/N)}}}),Ge=new mt({vertexShader:pt,fragmentShader:Ut,side:ht,transparent:!0,depthWrite:!1,uniforms:{...Q,uExpand:{value:1.5},uShadow:{value:1},uStrength:{value:.26}}}),w=new ft(B,je,d);w.instanceMatrix.setUsage(vt),w.frustumCulled=!1;const ve=new ft(B,Ge,d);ve.instanceMatrix=w.instanceMatrix,ve.frustumCulled=!1,ve.renderOrder=1,Ye.add(w,ve);let Ce=!1;const kt=Ue.map((e,a)=>{const n=new Image;return n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>{Re.drawImage(n,a%R*E,Math.floor(a/R)*N,E,N);const i=n.naturalWidth/Math.max(1,n.naturalHeight);for(let u=a;u<d;u+=$)ue.setY(u,i);ue.needsUpdate=!0,Ce=!0,p()},n.src=e,n}),me=Array.from({length:d},(e,a)=>({p:new f,q:new be,s:0,prev:new f,p0:new f((S(a)-.5)*.4,(S(a+9)-.5)*.4,0),q0:new be,off:new f,tumble:0,delay:0,k:0,kv:0,b:0,bv:0,hov:0,dim:0})),C={Y:0,C:0,t:0};let _e=0,I=0,Z=0,z=10,Ee=0,L=0,he=1,K=1,J=-1;const ee=new ye(9,9),We=new Dt,q=new f,te=new be,m=new f,M=new f,V=new f,Xe=new wt;let g=xt(d,1,16/11);const He=()=>{const e=o.getBoundingClientRect();he=Math.max(1,e.width),K=Math.max(1,e.height),x.setSize(he,K,!1),k.aspect=he/K,k.updateProjectionMatrix()};He();const Rt=()=>{const e=U.current;_e=L;for(let a=0;a<d;a++){const n=me[a];bt(a,d,g,e.cardAspect,C,q,te),n.q0.copy(te),n.delay=(S(a*3.1)*.5+a/d*.5)*e.stagger*.75,m.addVectors(n.p0,q).multiplyScalar(.5);const i=n.p0.distanceTo(q);m.lengthSq()<.09&&m.set(S(a)-.5,S(a+3)-.5,.3),m.normalize(),M.crossVectors(m,Ft),M.lengthSq()<1e-4&&M.set(1,0,0),M.normalize();const u=Math.min(1.8,.35+i*.32);n.off.copy(m).multiplyScalar(u*(.45+.6*S(a*1.7+L))).addScaledVector(M,u*(S(a*2.3+L)-.5)*1.3).add(V.set(0,0,u*(.1+.3*S(a*4.1+L)))),n.tumble=(S(a*5.3+L)-.5)*1.4,n.k=0,n.kv=0}};let s=null;const Oe=()=>2*z*De/K,Ie=e=>{const a=o.getBoundingClientRect();ee.set((e.clientX-a.left)/a.width*2-1,-((e.clientY-a.top)/a.height)*2+1)},$e=()=>{w.computeBoundingSphere(),We.setFromCamera(ee,k);const e=We.intersectObject(w,!1)[0];return e&&e.instanceId!==void 0&&me[e.instanceId].s>.05?e.instanceId:-1},Be=e=>{s||e.pointerType==="mouse"&&e.button!==0||(s={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),vx:0,vy:0,moved:!1,type:e.pointerType},o.setPointerCapture(e.pointerId),Ie(e),I=0,Z=0,p())},Qe=e=>{if(Ie(e),!s||s.id!==e.pointerId){p();return}const a=performance.now(),n=e.clientX-s.x,i=e.clientY-s.y;if(!s.moved&&Math.hypot(n,i)<5)return;s.moved||(s.moved=!0,o.style.cursor="grabbing");const u=Oe(),ne=n*u/g.R,G=-i*u/Math.max(.01,g.dy);C.Y+=ne,C.C+=G;const _=Math.max(1,a-s.t)/1e3;s.vx=s.vx*.55+ne/_*.45,s.vy=s.vy*.55+G/_*.45,s.x=e.clientX,s.y=e.clientY,s.t=a,p()},fe=e=>{if(!s||s.id!==e.pointerId)return;const a=s;if(s=null,o.style.cursor="",a.moved){const n=performance.now()-a.t>90;I=n?0:Math.max(-9,Math.min(9,a.vx)),Z=n?0:Math.max(-40,Math.min(40,a.vy))}else{Ie(e);const n=$e(),i=U.current;n>=0&&i.onSelect&&i.images.length&&i.onSelect(n,i.images[n%i.images.length])}a.type!=="mouse"&&ee.set(9,9),p()},Ze=()=>{ee.set(9,9),p()},Ke=e=>{Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2||(e.preventDefault(),C.Y-=e.deltaX*Oe()/g.R,I=0,p())};o.addEventListener("pointerdown",Be),o.addEventListener("pointermove",Qe),o.addEventListener("pointerup",fe),o.addEventListener("pointercancel",fe),o.addEventListener("pointerleave",Ze),o.addEventListener("wheel",Ke,{passive:!1});const Je=2.6;Me.current=e=>e!=="ArrowLeft"&&e!=="ArrowRight"?!1:(I+=(e==="ArrowRight"?1:-1)*(we/se)*Je,p(),!0);let ae=0,pe=0,xe=!0,et=!0;const tt=e=>{ae=0;const a=pe?Math.min(1/20,(e-pe)/1e3):1/60;pe=e,L+=a;const n=U.current;Y||(C.t+=a);const i=Math.max(.3,n.cardAspect);if(Q.uAspect.value=i,Q.uRadius.value=Math.max(0,Math.min(.5,n.cardRadius)),g=xt(d,Math.max(.2,n.cardSize),i),et)if(et=!1,Y)for(const h of me)h.k=1;else Rt();const u=Y?0:n.speed;if(!s){const h=Math.exp(-a*Je);I*=h,Z*=h,C.Y+=I*a+u*.03*a,C.C+=Z*a+u*.32*a}const ne=1.1*Math.max(g.ext[1]/De,g.ext[0]/(De*(he/K)))+g.near,G=5.2;Ee+=((ne-z)*G*G-2*G*Ee)*a,z+=Ee*a,Y&&(z=ne),k.position.set(0,0,z),k.lookAt(0,0,0),k.updateMatrixWorld(),Q.uFade.value.set(z-g.ext[0]*.6,z+g.ext[0]*1.1),J=!s&&ee.x<2?$e():-1,o.style.cursor=s?.moved?"grabbing":J>=0&&n.onSelect?"pointer":"grab";const _=7.5,Ct=.58;let ge=s!==null||Math.abs(I)+Math.abs(Z)>1e-4||u!==0;for(let h=0;h<d;h++){const t=me[h],ot=bt(h,d,g,i,C,q,te);if(t.k<1||t.kv!==0){if(ge=!0,L-_e>=t.delay){for(let it=0;it<3;it++){const lt=a/3;t.kv+=((1-t.k)*_*_-2*Ct*_*t.kv)*lt,t.k+=t.kv*lt}Math.abs(1-t.k)<1e-4&&Math.abs(t.kv)<.001&&(t.k=1,t.kv=0)}const b=t.k,W=Math.min(1,Math.max(0,b)),qe=1-b;m.addVectors(t.p0,q).multiplyScalar(.5).add(t.off),t.p.copy(t.p0).multiplyScalar(qe*qe).addScaledVector(m,2*qe*b).addScaledVector(q,b*b),t.q.slerpQuaternions(t.q0,te,W);const Ve=Math.sin(Math.PI*W);t.q.multiply(oe.setFromEuler(At.set(Ve*t.tumble,Ve*t.tumble*.5,(b-W)*2.5*t.tumble))),t.s=ot*W*(1-.1*Ve)}else t.p.copy(q),t.q.copy(te),t.s=ot;const st=h===J?1:0,rt=J>=0&&h!==J?1:0;t.hov+=(st-t.hov)*(1-Math.exp(-a*10)),t.dim+=(rt-t.dim)*(1-Math.exp(-a*7)),(Math.abs(st-t.hov)>.001||Math.abs(rt-t.dim)>.001)&&(ge=!0),m.copy(t.p),t.hov>.001&&(M.copy(k.position).sub(t.p).normalize(),m.addScaledVector(M,t.hov*t.s*.9));const ze=t.s*(1+.06*t.hov);V.copy(m).sub(t.prev),t.prev.copy(m);let ct=0;if(!Y&&V.lengthSq()<1.2){V.divideScalar(a),M.set(0,0,1).applyQuaternion(t.q);const b=V.dot(M),W=Math.sqrt(Math.max(0,V.lengthSq()-b*b));ct=Math.max(-.2,Math.min(.2,b*.035+W*.022))}const Le=15;t.bv+=((ct-t.b)*Le*Le-2*.32*Le*t.bv)*a,t.b+=t.bv*a,(Math.abs(t.b)>.001||Math.abs(t.bv)>.01)&&(ge=!0),Xe.compose(m,t.q,V.set(ze*i,ze,ze)),w.setMatrixAt(h,Xe),de.setXYZ(h,t.b,t.dim,t.hov)}w.instanceMatrix.needsUpdate=!0,de.needsUpdate=!0,Ce&&(j.needsUpdate=!0,Ce=!1),x.render(Ye,k),xe&&(ge||!Y)?ae=requestAnimationFrame(tt):pe=0},p=()=>{!ae&&xe&&(ae=requestAnimationFrame(tt))};p();const at=new ResizeObserver(()=>{He(),p()});at.observe(o);const nt=new IntersectionObserver(([e])=>{xe=e.isIntersecting,xe&&p()});return nt.observe(o),Se.current=p,()=>{Se.current=()=>{},Me.current=()=>!1,cancelAnimationFrame(ae),at.disconnect(),nt.disconnect(),o.removeEventListener("pointerdown",Be),o.removeEventListener("pointermove",Qe),o.removeEventListener("pointerup",fe),o.removeEventListener("pointercancel",fe),o.removeEventListener("pointerleave",Ze),o.removeEventListener("wheel",Ke),kt.forEach(e=>{e.onload=null,e.src=""}),B.dispose(),je.dispose(),Ge.dispose(),j.dispose(),w.dispose(),x.dispose(),x.forceContextLoss(),Fe.remove()}},[Ae]),D.useEffect(()=>{Se.current()}),P.jsxs("div",{className:`hg-root${O?` ${O}`:""}`,role:"region","aria-roledescription":"carousel","aria-label":ce??`Helix gallery of ${Te} images`,tabIndex:0,onKeyDown:o=>{o.target===o.currentTarget&&Me.current(o.key)&&o.preventDefault()},style:{position:"relative",overflow:"hidden",...T},children:[P.jsx("style",{children:Yt}),P.jsx("div",{ref:ie,style:{position:"absolute",inset:0,touchAction:"none",cursor:"grab"}})]})}const Xt={count:24,speed:1,cardSize:1,stagger:.6},Ht=["submerged","liquid-orb","katana-slash","agent-face","grass-field","liquid-tank-slider","island-dock","fur-plush","edge-lens","blob-buddy","torn-title","horizon-chart","block-drag","ink-path","hairline-word","metal-flow","odometer","smash-counter","step-wheel","sticker-statement","swap-text","unfold-card","wave-flood","xray-lens","depth-field","emerge","formation-scroll","marquee-preloader"],Ot=Ht.map(r=>`/posters/${r}.webp`);function $t(r){return P.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:P.jsx(Wt,{...Xt,...r,images:Ot,label:Et?"Gallery of component posters":"组件海报画廊",style:{position:"absolute",inset:0}})})}function Jt(){return P.jsx("div",{className:"spimi-stage",children:P.jsx($t,{})})}export{Jt as default};
