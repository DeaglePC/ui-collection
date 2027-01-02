import{r as O,j as X}from"./client-C42KW-Vk.js";import{s as It}from"./stage-i18n-CrbE8SK_.js";import{W as qt,S as vt,f as Ct,p as Lt,C as Vt,d as Dt,a7 as ht,a5 as pt,m as be,n as mt,Y as ft,I as xt,V as x,Q as Se,ab as Tt,c as St,z as Pt}from"./three.module-B_dyRva5.js";const gt=`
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
}`,Ft=`
float sdCard(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}`,Yt=`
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
${Ft}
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
}`,jt=`
uniform float uAspect;
uniform float uRadius;
uniform float uStrength;
uniform vec2 uFade;
varying vec2 vLocal;
varying vec3 vFx;
varying float vDepth;
${Ft}
void main() {
  float sd = sdCard(vLocal, vec2(uAspect, 1.0) * 0.5, uRadius);
  float soft = 0.12 + 0.22 * vFx.z;
  float a = 1.0 - smoothstep(-soft, soft * 1.4, sd);
  float d = smoothstep(uFade.x, uFade.y, vDepth);
  a *= uStrength * (1.0 - 0.55 * d) * (1.0 - 0.35 * vFx.z);
  gl_FragColor = vec4(0.03, 0.03, 0.04, a);
}`,Nt=".wg-root{outline:none}.wg-root:focus-visible{box-shadow:inset 0 0 0 2px rgba(21,57,255,.55)}",kt=30,Pe=Math.tan(kt/2*Math.PI/180),ue=2.2;function yt(c,i,l,b){const g=.9*i,y=g*1.1,z=g/l*1.17;let v=2;for(let S=Math.min(6,Math.floor(c/2));S>2;S--)if(Math.ceil(c/S)*y/2-y*.9>=(S*z/2+.25)/.85*b*1.08){v=S;break}const T=Math.ceil(c/v);return{w:g,px:y,py:z,rows:v,cols:T,ext:[Math.max(1,T*y/2-y*.9),v*z/2+.25]}}const Ut=(c,i,l)=>{const b=Math.min(1,Math.max(0,(l-c)/(i-c)));return b*b*(3-2*b)},Gt=(c,i)=>(c%i+i)%i,Z=new x,wt=new x,J=new x,Mt=new St,Fe=new Se,At=new Pt,zt=new x(0,1,0);function _t(c,i,l){J.copy(i).normalize(),Z.crossVectors(l,J),Z.lengthSq()<1e-8&&Z.set(1,0,0),Z.normalize(),wt.crossVectors(J,Z),Mt.makeBasis(Z,wt,J),c.setFromRotationMatrix(Mt)}function bt(c,i,l,b,g,y,z){const v=Math.min(l.rows-1,Math.floor(c*l.rows/i)),T=Math.ceil(v*i/l.rows),S=Math.ceil((v+1)*i/l.rows)-T,C=l.cols*l.px,ee=C/Math.max(1,S),p=Gt((c-T)*ee+v%2*ee*.5+g.Y*ue+C/2,C)-C/2,P=.85*p+1.15*g.t+v*1.1,$=.045,ve=$*p*p+.17*Math.sin(P),te=2*$*p+.17*.85*Math.cos(P);y.set(p,((l.rows-1)/2-v)*l.py+.05*Math.sin(.7*p+g.t*.9),ve),J.set(-te,.06*Math.cos(P),1),_t(z,J,zt),Fe.setFromEuler(At.set(-.04+g.T*.6,0,0)),y.applyQuaternion(Fe),z.premultiply(Fe);const s=Math.abs(p)/(C/2);return l.w/b*(1-Ut(.8,1,s))}const A=c=>{const i=Math.sin(c*127.1+311.7)*43758.5453;return i-Math.floor(i)};function Wt({images:c,count:i,speed:l=1,cardSize:b=1,cardAspect:g=16/11,cardRadius:y=.07,stagger:z=.6,onSelect:v,label:T,className:S,style:C}){const ee=O.useRef(null),p=O.useRef({speed:l,cardSize:b,cardAspect:g,cardRadius:y,stagger:z,onSelect:v,images:c}),P=O.useRef(()=>!1),$=O.useRef(()=>{});O.useEffect(()=>{p.current={speed:l,cardSize:b,cardAspect:g,cardRadius:y,stagger:z,onSelect:v,images:c}});const ve=Math.max(1,Math.min(200,Math.round(i??c.length)||1)),te=`${ve}
${c.join(`
`)}`;return O.useEffect(()=>{const s=ee.current;if(!s)return;const Ye=te.split(`
`).slice(1).filter(Boolean),u=Number(te.split(`
`)[0]),Y=matchMedia("(prefers-reduced-motion: reduce)").matches;let w;try{w=new qt({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}w.outputColorSpace=vt,w.setClearColor(0,0),w.setPixelRatio(Math.min(2,devicePixelRatio||1));const ke=w.domElement;ke.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",s.appendChild(ke);const je=new Ct,E=new Lt(kt,1,.1,100),ae=Math.max(1,Ye.length),L=Math.ceil(Math.sqrt(ae)),Ae=Math.ceil(ae/L),Ne=Math.min(4096,w.capabilities.maxTextureSize),j=Math.floor(Math.min(560,Ne/L)),B=Math.floor(Math.min(j/1.4545,Ne/Ae)),he=document.createElement("canvas");he.width=L*j,he.height=Ae*B;const ze=he.getContext("2d");for(let e=0;e<ae;e++)ze.fillStyle=["#c9c9cb","#c2c2c5","#cfcfd1"][e%3],ze.fillRect(e%L*j,Math.floor(e/L)*B,j,B);const H=new Vt(he);H.colorSpace=vt,H.flipY=!1,H.anisotropy=Math.min(8,w.capabilities.getMaxAnisotropy());const oe=new Dt(1,1,18,12),pe=new ht(new Float32Array(u*3),3);pe.setUsage(pt);const me=new ht(new Float32Array(u*2),2);for(let e=0;e<u;e++)me.setXY(e,e%ae,16/11);oe.setAttribute("aFx",pe),oe.setAttribute("aImg",me);const ne={uAspect:{value:16/11},uRadius:{value:.07},uFade:{value:new be(6,12)}},Ue=new mt({vertexShader:gt,fragmentShader:Yt,side:ft,alphaToCoverage:!0,uniforms:{...ne,uExpand:{value:1},uShadow:{value:0},uAtlas:{value:H},uGrid:{value:new be(L,Ae)},uPad:{value:new be(6/j,6/B)}}}),Ge=new mt({vertexShader:gt,fragmentShader:jt,side:ft,transparent:!0,depthWrite:!1,uniforms:{...ne,uExpand:{value:1.5},uShadow:{value:1},uStrength:{value:.26}}}),R=new xt(oe,Ue,u);R.instanceMatrix.setUsage(pt),R.frustumCulled=!1;const fe=new xt(oe,Ge,u);fe.instanceMatrix=R.instanceMatrix,fe.frustumCulled=!1,fe.renderOrder=1,je.add(R,fe);let Ee=!1;const Et=Ye.map((e,a)=>{const o=new Image;return o.crossOrigin="anonymous",o.decoding="async",o.onload=()=>{ze.drawImage(o,a%L*j,Math.floor(a/L)*B,j,B);const n=o.naturalWidth/Math.max(1,o.naturalHeight);for(let f=a;f<u;f+=ae)me.setY(f,n);me.needsUpdate=!0,Ee=!0,m()},o.src=e,o}),xe=Array.from({length:u},(e,a)=>({p:new x,q:new Se,s:0,prev:new x,p0:new x((A(a)-.5)*.4,(A(a+9)-.5)*.4,0),q0:new Se,s0:0,off:new x,tumble:0,delay:0,k:0,kv:0,b:0,bv:0,hov:0,dim:0})),I={Y:0,T:0,t:0};let _e=0,Re=1,Ie=0,N=0,se=0,U=10,qe=0,V=0,re=1,Q=1,ce=-1;const ie=new be(9,9),We=new Tt,G=new x,le=new Se,d=new x,q=new x,_=new x,Oe=new St;let M=yt(u,1,16/11,1.6);const Xe=()=>{const e=s.getBoundingClientRect();re=Math.max(1,e.width),Q=Math.max(1,e.height),w.setSize(re,Q,!1),E.aspect=re/Q,E.updateProjectionMatrix()};Xe();const $e=e=>{const a=p.current;_e=V,Re=-Re;for(let o=0;o<u;o++){const n=xe[o];e||(n.p0.copy(n.p),n.q0.copy(n.q),n.s0=n.s),bt(o,u,M,a.cardAspect,I,G,le),e&&n.q0.copy(le),d.copy(n.p0).project(E);const f=Math.max(-1,Math.min(1,d.x)),W=Re>0?(f+1)/2:(1-f)/2;n.delay=e?(A(o*3.1)*.5+o/u*.5)*a.stagger*.75:a.stagger*(W*.8+A(o*7.7+V)*.2),d.addVectors(n.p0,G).multiplyScalar(.5);const D=n.p0.distanceTo(G);d.lengthSq()<.09&&d.set(A(o)-.5,A(o+3)-.5,.3),d.normalize(),q.crossVectors(d,zt),q.lengthSq()<1e-4&&q.set(1,0,0),q.normalize();const F=Math.min(1.8,.35+D*.32);n.off.copy(d).multiplyScalar(F*(.45+.6*A(o*1.7+V))).addScaledVector(q,F*(A(o*2.3+V)-.5)*1.3).add(_.set(0,0,F*(.1+.3*A(o*4.1+V)))),n.tumble=(A(o*5.3+V)-.5)*1.4,n.k=Y?1:0,n.kv=0}};let r=null;const Be=()=>2*U*Pe/Q,Ce=e=>{const a=s.getBoundingClientRect();ie.set((e.clientX-a.left)/a.width*2-1,-((e.clientY-a.top)/a.height)*2+1)},He=()=>{R.computeBoundingSphere(),We.setFromCamera(ie,E);const e=We.intersectObject(R,!1)[0];return e&&e.instanceId!==void 0&&xe[e.instanceId].s>.05?e.instanceId:-1},Qe=e=>{I.T=Math.max(-.45,Math.min(.45,I.T+e))},Ke=e=>{r||e.pointerType==="mouse"&&e.button!==0||(r={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),vx:0,vy:0,moved:!1,type:e.pointerType},s.setPointerCapture(e.pointerId),Ce(e),N=0,se=0,m())},Ze=e=>{if(Ce(e),!r||r.id!==e.pointerId){m();return}const a=performance.now(),o=e.clientX-r.x,n=e.clientY-r.y;if(!r.moved&&Math.hypot(o,n)<5)return;r.moved||(r.moved=!0,s.style.cursor="grabbing");const f=Be(),W=o*f/ue,D=n*f/(ue*2.2);I.Y+=W,Qe(D);const F=Math.max(1,a-r.t)/1e3;r.vx=r.vx*.55+W/F*.45,r.vy=r.vy*.55+D/F*.45,r.x=e.clientX,r.y=e.clientY,r.t=a,m()},ge=e=>{if(!r||r.id!==e.pointerId)return;const a=r;if(r=null,s.style.cursor="",a.moved){const o=performance.now()-a.t>90;N=o?0:Math.max(-9,Math.min(9,a.vx)),se=o?0:Math.max(-40,Math.min(40,a.vy))}else{Ce(e);const o=He(),n=p.current;o>=0&&n.onSelect&&n.images.length&&n.onSelect(o,n.images[o%n.images.length])}a.type!=="mouse"&&ie.set(9,9),m()},Je=()=>{ie.set(9,9),m()},et=e=>{Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.2||(e.preventDefault(),I.Y-=e.deltaX*Be()/ue,N=0,m())};s.addEventListener("pointerdown",Ke),s.addEventListener("pointermove",Ze),s.addEventListener("pointerup",ge),s.addEventListener("pointercancel",ge),s.addEventListener("pointerleave",Je),s.addEventListener("wheel",et,{passive:!1});const tt=2.6;P.current=e=>e!=="ArrowLeft"&&e!=="ArrowRight"?!1:(N+=(e==="ArrowRight"?1:-1)*(M.px/ue)*tt,m(),!0);let de=0,ye=0,we=!0,at=!0;const ot=e=>{de=0;const a=ye?Math.min(1/20,(e-ye)/1e3):1/60;ye=e,V+=a;const o=p.current;Y||(I.t+=a);const n=Math.max(.3,o.cardAspect);if(ne.uAspect.value=n,ne.uRadius.value=Math.max(0,Math.min(.5,o.cardRadius)),M=yt(u,Math.max(.2,o.cardSize),n,re/Q),at)if(at=!1,Ie=M.rows,Y)for(const h of xe)h.k=1;else $e(!0);else M.rows!==Ie&&(Ie=M.rows,$e(!1));const f=Y?0:o.speed;if(!r){const h=Math.exp(-a*tt);N*=h,se*=h,I.Y+=N*a+f*.1*a,Qe(se*a),I.T*=Math.exp(-a*2.2)}const W=1.1*Math.max(M.ext[1]/Pe,M.ext[0]/(Pe*(re/Q)))+.45,D=5.2;qe+=((W-U)*D*D-2*D*qe)*a,U+=qe*a,Y&&(U=W),E.position.set(0,0,U),E.lookAt(0,0,0),E.updateMatrixWorld(),ne.uFade.value.set(U-M.ext[0]*.6,U+M.ext[0]*1.1),ce=!r&&ie.x<2?He():-1,s.style.cursor=r?.moved?"grabbing":ce>=0&&o.onSelect?"pointer":"grab";const F=7.5,Rt=.58;let Me=r!==null||Math.abs(N)+Math.abs(se)>1e-4||f!==0;for(let h=0;h<u;h++){const t=xe[h],rt=bt(h,u,M,n,I,G,le);if(t.k<1||t.kv!==0){if(Me=!0,V-_e>=t.delay){for(let dt=0;dt<3;dt++){const ut=a/3;t.kv+=((1-t.k)*F*F-2*Rt*F*t.kv)*ut,t.k+=t.kv*ut}Math.abs(1-t.k)<1e-4&&Math.abs(t.kv)<.001&&(t.k=1,t.kv=0)}const k=t.k,K=Math.min(1,Math.max(0,k)),De=1-k;d.addVectors(t.p0,G).multiplyScalar(.5).add(t.off),t.p.copy(t.p0).multiplyScalar(De*De).addScaledVector(d,2*De*k).addScaledVector(G,k*k),t.q.slerpQuaternions(t.q0,le,K);const Te=Math.sin(Math.PI*K);t.q.multiply(Fe.setFromEuler(At.set(Te*t.tumble,Te*t.tumble*.5,(k-K)*2.5*t.tumble))),t.s=(t.s0+(rt-t.s0)*K)*(1-.1*Te)}else t.p.copy(G),t.q.copy(le),t.s=rt;const ct=h===ce?1:0,it=ce>=0&&h!==ce?1:0;t.hov+=(ct-t.hov)*(1-Math.exp(-a*10)),t.dim+=(it-t.dim)*(1-Math.exp(-a*7)),(Math.abs(ct-t.hov)>.001||Math.abs(it-t.dim)>.001)&&(Me=!0),d.copy(t.p),t.hov>.001&&(q.copy(E.position).sub(t.p).normalize(),d.addScaledVector(q,t.hov*t.s*.9));const Le=t.s*(1+.06*t.hov);_.copy(d).sub(t.prev),t.prev.copy(d);let lt=0;if(!Y&&_.lengthSq()<1.2){_.divideScalar(a),q.set(0,0,1).applyQuaternion(t.q);const k=_.dot(q),K=Math.sqrt(Math.max(0,_.lengthSq()-k*k));lt=Math.max(-.2,Math.min(.2,k*.035+K*.022))}const Ve=15;t.bv+=((lt-t.b)*Ve*Ve-2*.32*Ve*t.bv)*a,t.b+=t.bv*a,(Math.abs(t.b)>.001||Math.abs(t.bv)>.01)&&(Me=!0),Oe.compose(d,t.q,_.set(Le*n,Le,Le)),R.setMatrixAt(h,Oe),pe.setXYZ(h,t.b,t.dim,t.hov)}R.instanceMatrix.needsUpdate=!0,pe.needsUpdate=!0,Ee&&(H.needsUpdate=!0,Ee=!1),w.render(je,E),we&&(Me||!Y)?de=requestAnimationFrame(ot):ye=0},m=()=>{!de&&we&&(de=requestAnimationFrame(ot))};m();const nt=new ResizeObserver(()=>{Xe(),m()});nt.observe(s);const st=new IntersectionObserver(([e])=>{we=e.isIntersecting,we&&m()});return st.observe(s),$.current=m,()=>{$.current=()=>{},P.current=()=>!1,cancelAnimationFrame(de),nt.disconnect(),st.disconnect(),s.removeEventListener("pointerdown",Ke),s.removeEventListener("pointermove",Ze),s.removeEventListener("pointerup",ge),s.removeEventListener("pointercancel",ge),s.removeEventListener("pointerleave",Je),s.removeEventListener("wheel",et),Et.forEach(e=>{e.onload=null,e.src=""}),oe.dispose(),Ue.dispose(),Ge.dispose(),H.dispose(),R.dispose(),w.dispose(),w.forceContextLoss(),ke.remove()}},[te]),O.useEffect(()=>{$.current()}),X.jsxs("div",{className:`wg-root${S?` ${S}`:""}`,role:"region","aria-roledescription":"carousel","aria-label":T??`Wall of ${ve} images`,tabIndex:0,onKeyDown:s=>{s.target===s.currentTarget&&P.current(s.key)&&s.preventDefault()},style:{position:"relative",overflow:"hidden",...C},children:[X.jsx("style",{children:Nt}),X.jsx("div",{ref:ee,style:{position:"absolute",inset:0,touchAction:"none",cursor:"grab"}})]})}const Ot={count:24,speed:1,cardSize:1,stagger:.6},Xt=["submerged","liquid-orb","katana-slash","agent-face","grass-field","liquid-tank-slider","island-dock","fur-plush","edge-lens","blob-buddy","torn-title","horizon-chart","block-drag","ink-path","hairline-word","metal-flow","odometer","smash-counter","step-wheel","sticker-statement","swap-text","unfold-card","wave-flood","xray-lens","depth-field","emerge","formation-scroll","marquee-preloader"],$t=Xt.map(c=>`/posters/${c}.webp`);function Bt(c){return X.jsx("div",{style:{position:"absolute",inset:0,background:"#d9d9d9"},children:X.jsx(Wt,{...Ot,...c,images:$t,label:It?"Gallery of component posters":"组件海报画廊",style:{position:"absolute",inset:0}})})}function Jt(){return X.jsx("div",{className:"spimi-stage",children:X.jsx(Bt,{})})}export{Jt as default};
