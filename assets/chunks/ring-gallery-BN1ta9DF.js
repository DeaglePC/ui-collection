import{r as j,j as U}from"./client-C42KW-Vk.js";import{s as Nt}from"./stage-i18n-CrbE8SK_.js";import{W as jt,S as xt,f as Ut,p as Gt,C as _t,d as Wt,a7 as gt,a5 as yt,m as Ae,n as Mt,Y as bt,I as wt,V as p,Q as Re,ab as Ot,c as zt,z as Xt}from"./three.module-B_dyRva5.js";const kt=`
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
}`,Et=`
float sdCard(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}`,$t=`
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
${Et}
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
}`,Bt=`
uniform float uAspect;
uniform float uRadius;
uniform float uStrength;
uniform vec2 uFade;
varying vec2 vLocal;
varying vec3 vFx;
varying float vDepth;
${Et}
void main() {
  float sd = sdCard(vLocal, vec2(uAspect, 1.0) * 0.5, uRadius);
  float soft = 0.12 + 0.22 * vFx.z;
  float a = 1.0 - smoothstep(-soft, soft * 1.4, sd);
  float d = smoothstep(uFade.x, uFade.y, vDepth);
  a *= uStrength * (1.0 - 0.55 * d) * (1.0 - 0.35 * vFx.z);
  gl_FragColor = vec4(0.03, 0.03, 0.04, a);
}`,Ht=".rg-root{outline:none}.rg-root:focus-visible{box-shadow:inset 0 0 0 2px rgba(21,57,255,.55)}",K=Math.PI*2,It=30,de=Math.tan(It/2*Math.PI/180),Ge=.56,Ct=.72;function St(r,i){const x=i,g=r<=18?r:Math.max(12,Math.min(18,Math.round(r*.7))),b=Math.max(2.4,g*x*1.32/K),w=b*.56,R=Math.min(r-g,Math.floor(K*w/(x*Ct*1.3)));return{w:x,R:b,ri:w,k:g,ki:R,ext:b+x*.5}}const H=new p,Ft=new p,Q=new p,At=new zt,ze=new Re,Lt=new Xt,qt=new p(0,1,0);function Qt(r,i,x){Q.copy(i).normalize(),H.crossVectors(x,Q),H.lengthSq()<1e-8&&H.set(1,0,0),H.normalize(),Ft.crossVectors(Q,H),At.makeBasis(H,Ft,Q),r.setFromRotationMatrix(At)}function Rt(r,i,x,g,b,w){const R=i.w/x,I=r<i.k,ue=r-i.k;if(!I&&ue>=i.ki)return b.set(0,0,0),w.identity(),0;const C=I?r/i.k*K+g.Y:(ue+.5)/i.ki*K+g.Y*.7,ve=I?i.R:i.ri;return b.set(ve*Math.sin(C),.05*R*Math.sin(g.t*1.1+r*.9),ve*Math.cos(C)),Q.set(Math.sin(C),0,Math.cos(C)),Qt(w,Q,qt),ze.setFromEuler(Lt.set(Ge+g.T,0,-.05)),b.applyQuaternion(ze),w.premultiply(ze),I?R:R*Ct}const A=r=>{const i=Math.sin(r*127.1+311.7)*43758.5453;return i-Math.floor(i)};function Kt({images:r,count:i,speed:x=1,cardSize:g=1,cardAspect:b=16/11,cardRadius:w=.07,stagger:R=.6,onSelect:I,label:ue,className:C,style:ve}){const _e=j.useRef(null),he=j.useRef({speed:x,cardSize:g,cardAspect:b,cardRadius:w,stagger:R,onSelect:I,images:r}),Ee=j.useRef(()=>!1),Ie=j.useRef(()=>{});j.useEffect(()=>{he.current={speed:x,cardSize:g,cardAspect:b,cardRadius:w,stagger:R,onSelect:I,images:r}});const We=Math.max(1,Math.min(200,Math.round(i??r.length)||1)),Ce=`${We}
${r.join(`
`)}`;return j.useEffect(()=>{const o=_e.current;if(!o)return;const Oe=Ce.split(`
`).slice(1).filter(Boolean),h=Number(Ce.split(`
`)[0]),L=matchMedia("(prefers-reduced-motion: reduce)").matches;let y;try{y=new jt({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}y.outputColorSpace=xt,y.setClearColor(0,0),y.setPixelRatio(Math.min(2,devicePixelRatio||1));const Le=y.domElement;Le.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",o.appendChild(Le);const Xe=new Ut,z=new Gt(It,1,.1,100),Z=Math.max(1,Oe.length),E=Math.ceil(Math.sqrt(Z)),qe=Math.ceil(Z/E),$e=Math.min(4096,y.capabilities.maxTextureSize),q=Math.floor(Math.min(560,$e/E)),G=Math.floor(Math.min(q/1.4545,$e/qe)),me=document.createElement("canvas");me.width=E*q,me.height=qe*G;const Te=me.getContext("2d");for(let e=0;e<Z;e++)Te.fillStyle=["#c9c9cb","#c2c2c5","#cfcfd1"][e%3],Te.fillRect(e%E*q,Math.floor(e/E)*G,q,G);const _=new _t(me);_.colorSpace=xt,_.flipY=!1,_.anisotropy=Math.min(8,y.capabilities.getMaxAnisotropy());const J=new Wt(1,1,18,12),fe=new gt(new Float32Array(h*3),3);fe.setUsage(yt);const pe=new gt(new Float32Array(h*2),2);for(let e=0;e<h;e++)pe.setXY(e,e%Z,16/11);J.setAttribute("aFx",fe),J.setAttribute("aImg",pe);const ee={uAspect:{value:16/11},uRadius:{value:.07},uFade:{value:new Ae(6,12)}},Be=new Mt({vertexShader:kt,fragmentShader:$t,side:bt,alphaToCoverage:!0,uniforms:{...ee,uExpand:{value:1},uShadow:{value:0},uAtlas:{value:_},uGrid:{value:new Ae(E,qe)},uPad:{value:new Ae(6/q,6/G)}}}),He=new Mt({vertexShader:kt,fragmentShader:Bt,side:bt,transparent:!0,depthWrite:!1,uniforms:{...ee,uExpand:{value:1.5},uShadow:{value:1},uStrength:{value:.26}}}),k=new wt(J,Be,h);k.instanceMatrix.setUsage(yt),k.frustumCulled=!1;const xe=new wt(J,He,h);xe.instanceMatrix=k.instanceMatrix,xe.frustumCulled=!1,xe.renderOrder=1,Xe.add(k,xe);let Ve=!1;const Tt=Oe.map((e,a)=>{const n=new Image;return n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>{Te.drawImage(n,a%E*q,Math.floor(a/E)*G,q,G);const l=n.naturalWidth/Math.max(1,n.naturalHeight);for(let v=a;v<h;v+=Z)pe.setY(v,l);pe.needsUpdate=!0,Ve=!0,m()},n.src=e,n}),ge=Array.from({length:h},(e,a)=>({p:new p,q:new Re,s:0,prev:new p,p0:new p((A(a)-.5)*.4,(A(a+9)-.5)*.4,0),q0:new Re,off:new p,tumble:0,delay:0,k:0,kv:0,b:0,bv:0,hov:0,dim:0})),S={Y:0,T:0,t:0};let Qe=0,T=0,te=0,V=10,ye=0,De=0,D=0,Me=1,ae=1,ne=-1;const oe=new Ae(9,9),Ke=new Ot,P=new p,se=new Re,d=new p,F=new p,Y=new p,Ze=new zt;let u=St(h,1);const Je=()=>{const e=o.getBoundingClientRect();Me=Math.max(1,e.width),ae=Math.max(1,e.height),y.setSize(Me,ae,!1),z.aspect=Me/ae,z.updateProjectionMatrix()};Je();const Vt=()=>{const e=he.current;Qe=D;for(let a=0;a<h;a++){const n=ge[a];Rt(a,u,e.cardAspect,S,P,se),n.q0.copy(se),n.delay=(A(a*3.1)*.5+a/h*.5)*e.stagger*.75,d.addVectors(n.p0,P).multiplyScalar(.5);const l=n.p0.distanceTo(P);d.lengthSq()<.09&&d.set(A(a)-.5,A(a+3)-.5,.3),d.normalize(),F.crossVectors(d,qt),F.lengthSq()<1e-4&&F.set(1,0,0),F.normalize();const v=Math.min(1.8,.35+l*.32);n.off.copy(d).multiplyScalar(v*(.45+.6*A(a*1.7+D))).addScaledVector(F,v*(A(a*2.3+D)-.5)*1.3).add(Y.set(0,0,v*(.1+.3*A(a*4.1+D)))),n.tumble=(A(a*5.3+D)-.5)*1.4,n.k=0,n.kv=0}};let s=null;const et=()=>2*V*de/ae,Pe=e=>{const a=o.getBoundingClientRect();oe.set((e.clientX-a.left)/a.width*2-1,-((e.clientY-a.top)/a.height)*2+1)},tt=()=>{k.computeBoundingSphere(),Ke.setFromCamera(oe,z);const e=Ke.intersectObject(k,!1)[0];return e&&e.instanceId!==void 0&&ge[e.instanceId].s>.05?e.instanceId:-1},at=e=>{S.T=Math.max(-.45,Math.min(.45,S.T+e))},nt=e=>{s||e.pointerType==="mouse"&&e.button!==0||(s={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),vx:0,vy:0,moved:!1,type:e.pointerType},o.setPointerCapture(e.pointerId),Pe(e),T=0,te=0,m())},ot=e=>{if(Pe(e),!s||s.id!==e.pointerId){m();return}const a=performance.now(),n=e.clientX-s.x,l=e.clientY-s.y;if(!s.moved&&Math.hypot(n,l)<5)return;s.moved||(s.moved=!0,o.style.cursor="grabbing");const v=et(),Se=n*v/u.R,ce=l*v/(u.R*2.2);S.Y+=Se,at(ce);const W=Math.max(1,a-s.t)/1e3;s.vx=s.vx*.55+Se/W*.45,s.vy=s.vy*.55+ce/W*.45,s.x=e.clientX,s.y=e.clientY,s.t=a,m()},be=e=>{if(!s||s.id!==e.pointerId)return;const a=s;if(s=null,o.style.cursor="",a.moved){const n=performance.now()-a.t>90;T=n?0:Math.max(-9,Math.min(9,a.vx)),te=n?0:Math.max(-40,Math.min(40,a.vy))}else{Pe(e);const n=tt(),l=he.current;n>=0&&l.onSelect&&l.images.length&&l.onSelect(n,l.images[n%l.images.length])}a.type!=="mouse"&&oe.set(9,9),m()},st=()=>{oe.set(9,9),m()},rt=e=>{Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2||(e.preventDefault(),S.Y-=e.deltaX*et()/u.R,T=0,m())};o.addEventListener("pointerdown",nt),o.addEventListener("pointermove",ot),o.addEventListener("pointerup",be),o.addEventListener("pointercancel",be),o.addEventListener("pointerleave",st),o.addEventListener("wheel",rt,{passive:!1});const ct=2.6;Ee.current=e=>e!=="ArrowLeft"&&e!=="ArrowRight"?!1:(T+=(e==="ArrowRight"?1:-1)*(K/u.k)*ct,m(),!0);let re=0,we=0,ke=!0,it=!0;const lt=e=>{re=0;const a=we?Math.min(1/20,(e-we)/1e3):1/60;we=e,D+=a;const n=he.current;L||(S.t+=a);const l=Math.max(.3,n.cardAspect);if(ee.uAspect.value=l,ee.uRadius.value=Math.max(0,Math.min(.5,n.cardRadius)),u=St(h,Math.max(.2,n.cardSize)),it)if(it=!1,L)for(const c of ge)c.k=1;else Vt();const v=L?0:n.speed;if(!s){const c=Math.exp(-a*ct);T*=c,te*=c,S.Y+=T*a+v*.13*a,at(te*a),S.T*=Math.exp(-a*2.2)}const Se=Me/ae,ce=u.w/l/2,W=Math.cos(Ge),Dt=Math.sin(Ge);let vt=0;const ht=c=>{let t=-9,N=9;for(let X=0;X<48;X++){const $=X/48*K,ie=Math.abs(u.R*Math.sin($))+u.w*.5*Math.abs(Math.cos($)),le=u.R*Math.cos($),B=-le*Dt,f=le*W,M=c-f;if(M<.5||ie/(M*de*Se)>.88)return!1;t=Math.max(t,(B+ce*W)/(M*de)),N=Math.min(N,(B-ce*W)/(M*de))}return vt=(t+N)/2,t-N<=1.84};let mt=1,O=80;for(let c=0;c<22;c++){const t=(mt+O)/2;ht(t)?O=t:mt=t}ht(O);const Pt=-vt*O*de,Ye=5.2;De+=((O-V)*Ye*Ye-2*Ye*De)*a,V+=De*a,L&&(V=O),ye+=(Pt-ye)*(L?1:1-Math.exp(-a*6)),z.position.set(0,-ye,V),z.lookAt(0,-ye,0),z.updateMatrixWorld(),ee.uFade.value.set(V-u.ext*.6,V+u.ext*1.1),ne=!s&&oe.x<2?tt():-1,o.style.cursor=s?.moved?"grabbing":ne>=0&&n.onSelect?"pointer":"grab";const Ne=7.5,Yt=.58;let Fe=s!==null||Math.abs(T)+Math.abs(te)>1e-4||v!==0;for(let c=0;c<h;c++){const t=ge[c],N=Rt(c,u,l,S,P,se);if(t.k<1||t.kv!==0){if(Fe=!0,D-Qe>=t.delay){for(let ft=0;ft<3;ft++){const pt=a/3;t.kv+=((1-t.k)*Ne*Ne-2*Yt*Ne*t.kv)*pt,t.k+=t.kv*pt}Math.abs(1-t.k)<1e-4&&Math.abs(t.kv)<.001&&(t.k=1,t.kv=0)}const f=t.k,M=Math.min(1,Math.max(0,f)),je=1-f;d.addVectors(t.p0,P).multiplyScalar(.5).add(t.off),t.p.copy(t.p0).multiplyScalar(je*je).addScaledVector(d,2*je*f).addScaledVector(P,f*f),t.q.slerpQuaternions(t.q0,se,M);const Ue=Math.sin(Math.PI*M);t.q.multiply(ze.setFromEuler(Lt.set(Ue*t.tumble,Ue*t.tumble*.5,(f-M)*2.5*t.tumble))),t.s=N*M*(1-.1*Ue)}else t.p.copy(P),t.q.copy(se),t.s=N;const X=c===ne?1:0,$=ne>=0&&c!==ne?1:0;t.hov+=(X-t.hov)*(1-Math.exp(-a*10)),t.dim+=($-t.dim)*(1-Math.exp(-a*7)),(Math.abs(X-t.hov)>.001||Math.abs($-t.dim)>.001)&&(Fe=!0),d.copy(t.p),t.hov>.001&&(F.copy(z.position).sub(t.p).normalize(),d.addScaledVector(F,t.hov*t.s*.9));const ie=t.s*(1+.06*t.hov);Y.copy(d).sub(t.prev),t.prev.copy(d);let le=0;if(!L&&Y.lengthSq()<1.2){Y.divideScalar(a),F.set(0,0,1).applyQuaternion(t.q);const f=Y.dot(F),M=Math.sqrt(Math.max(0,Y.lengthSq()-f*f));le=Math.max(-.2,Math.min(.2,f*.035+M*.022))}const B=15;t.bv+=((le-t.b)*B*B-2*.32*B*t.bv)*a,t.b+=t.bv*a,(Math.abs(t.b)>.001||Math.abs(t.bv)>.01)&&(Fe=!0),Ze.compose(d,t.q,Y.set(ie*l,ie,ie)),k.setMatrixAt(c,Ze),fe.setXYZ(c,t.b,t.dim,t.hov)}k.instanceMatrix.needsUpdate=!0,fe.needsUpdate=!0,Ve&&(_.needsUpdate=!0,Ve=!1),y.render(Xe,z),ke&&(Fe||!L)?re=requestAnimationFrame(lt):we=0},m=()=>{!re&&ke&&(re=requestAnimationFrame(lt))};m();const dt=new ResizeObserver(()=>{Je(),m()});dt.observe(o);const ut=new IntersectionObserver(([e])=>{ke=e.isIntersecting,ke&&m()});return ut.observe(o),Ie.current=m,()=>{Ie.current=()=>{},Ee.current=()=>!1,cancelAnimationFrame(re),dt.disconnect(),ut.disconnect(),o.removeEventListener("pointerdown",nt),o.removeEventListener("pointermove",ot),o.removeEventListener("pointerup",be),o.removeEventListener("pointercancel",be),o.removeEventListener("pointerleave",st),o.removeEventListener("wheel",rt),Tt.forEach(e=>{e.onload=null,e.src=""}),J.dispose(),Be.dispose(),He.dispose(),_.dispose(),k.dispose(),y.dispose(),y.forceContextLoss(),Le.remove()}},[Ce]),j.useEffect(()=>{Ie.current()}),U.jsxs("div",{className:`rg-root${C?` ${C}`:""}`,role:"region","aria-roledescription":"carousel","aria-label":ue??`Ring gallery of ${We} images`,tabIndex:0,onKeyDown:o=>{o.target===o.currentTarget&&Ee.current(o.key)&&o.preventDefault()},style:{position:"relative",overflow:"hidden",...ve},children:[U.jsx("style",{children:Ht}),U.jsx("div",{ref:_e,style:{position:"absolute",inset:0,touchAction:"none",cursor:"grab"}})]})}const Zt={count:24,speed:1,cardSize:1,stagger:.6},Jt=["submerged","liquid-orb","katana-slash","agent-face","grass-field","liquid-tank-slider","island-dock","fur-plush","edge-lens","blob-buddy","torn-title","horizon-chart","block-drag","ink-path","hairline-word","metal-flow","odometer","smash-counter","step-wheel","sticker-statement","swap-text","unfold-card","wave-flood","xray-lens","depth-field","emerge","formation-scroll","marquee-preloader"],ea=Jt.map(r=>`/posters/${r}.webp`);function ta(r){return U.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:U.jsx(Kt,{...Zt,...r,images:ea,label:Nt?"Gallery of component posters":"组件海报画廊",style:{position:"absolute",inset:0}})})}function ra(){return U.jsx("div",{className:"spimi-stage",children:U.jsx(ta,{})})}export{ra as default};
