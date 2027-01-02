import{r as B,j as D}from"./client-C42KW-Vk.js";import{s as Lt}from"./stage-i18n-CrbE8SK_.js";const Kt="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",Jt=`
precision highp float;
uniform sampler2D uText;
uniform vec2 uRes;
uniform float uTime, uLevel, uDpr, uTilt, uGlare;
uniform vec3 uBg, uInk, uLiq, uDeep;
uniform vec4 uRip[8];
uniform vec4 uDrop[4];

float hash(float n){return fract(sin(n)*43758.5453);}
vec3 lift(float k){return mix(uLiq,vec3(1.),k);}

float surface(float x){
  float t=uTime;
  float h=uLevel
    +sin(x*.0042/uDpr+t*.9)*7.*uDpr
    +sin(x*.0113/uDpr-t*1.7)*3.2*uDpr
    +sin(x*.021/uDpr+t*2.6)*1.2*uDpr
    +uTilt*(x-uRes.x*.5)
    -16.*uDpr*(exp(-x/(30.*uDpr))+exp(-(uRes.x-x)/(30.*uDpr)));
  for(int i=0;i<8;i++){
    vec4 r=uRip[i];
    float age=t-r.y;
    if(r.z<=0.||age<0.||age>5.)continue;
    float d=abs(x-r.x);
    float front=age*420.*uDpr;
    float env=exp(-age*1.1)*exp(-d/(520.*uDpr))*smoothstep(front+60.*uDpr,front-60.*uDpr,d);
    h+=sin(d*.035/uDpr-age*9.)*r.z*16.*uDpr*env;
  }
  return h;
}

void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  float h=surface(px.x);
  vec2 uv=px/uRes;
  float depth=px.y-h;
  vec3 col;

  if(depth<0.){
    float a=texture2D(uText,uv).a;
    vec3 bg=uBg+vec3(.025)*(1.-uv.y);
    float rim=exp(depth/(14.*uDpr))*.55;
    col=mix(bg,uInk,a)+uLiq*rim*.35;
  }else{
    // refraction grows with depth
    float k=1.+depth/(240.*uDpr);
    vec2 off=vec2(
      sin(px.y*.031/uDpr+uTime*2.1)*3.5+sin(px.x*.017/uDpr-uTime*1.3)*2.,
      cos(px.x*.024/uDpr+uTime*1.7)*2.5
    )*uDpr*k;
    float a=texture2D(uText,(px+off)/uRes).a;
    float g=clamp(depth/(uRes.y-uLevel+1.),0.,1.);
    vec3 liquid=mix(uLiq,uDeep,pow(g,.7));
    vec2 q=px/uDpr*.012;
    float c=sin(q.x*1.7+q.y*.6+uTime*.7+sin(q.y*1.3-uTime*.5)*1.5)
           +sin(q.x*-.8+q.y*1.9-uTime*.9+sin(q.x*1.1+uTime*.4)*1.2)
           +sin(q.x*1.2-q.y*1.4+uTime*.6);
    float caust=pow(max(0.,c/3.),3.)*.22*(1.-g);
    // the headline mirrored on the underside of the surface
    float refl=texture2D(uText,vec2(px.x+off.x*1.6,h-depth*1.08+off.y*2.)/uRes).a;
    col=liquid+caust+lift(.72)*a*.42*(1.-g*.6)+lift(.86)*refl*.22*exp(-depth/(110.*uDpr));
    for(int i=0;i<14;i++){
      float fi=float(i);
      float sp=(40.+hash(fi)*70.)*uDpr;
      float bx=hash(fi*7.1)*uRes.x+sin(uTime*1.3+fi)*8.*uDpr;
      float span=max(1.,uRes.y-h);
      float by=uRes.y-mod(uTime*sp+hash(fi*3.3)*span,span);
      float r=(1.5+hash(fi*5.7)*3.)*uDpr;
      float b=smoothstep(r,r-1.2*uDpr,length(px-vec2(bx,by)));
      col+=lift(.8)*b*.35*smoothstep(0.,40.*uDpr,by-h);
    }
  }
  for(int i=0;i<4;i++){
    vec4 dr=uDrop[i];
    float tt=uTime-dr.z;
    if(dr.w<=0.||tt<0.||tt>3.)continue;
    float y=dr.y+.5*2600.*uDpr*tt*tt;
    float sx=surface(dr.x);
    if(y>=sx)continue;
    // the droplet stretches upward with its speed
    float v=2600.*uDpr*tt;
    vec2 dd=px-vec2(dr.x,y);
    dd.y=dd.y>0.?dd.y:dd.y/(1.+v/(900.*uDpr));
    float r=5.5*uDpr;
    float body=smoothstep(r,r-1.3*uDpr,length(dd));
    col=mix(col,lift(.38),body*.95);
    col+=vec3(1.)*smoothstep(r*.45,0.,length(dd-vec2(-1.6,-1.8)*uDpr))*body*.6;
  }
  col+=lift(.92)*exp(-abs(depth)/(3.*uDpr))*exp(-pow((px.x-uGlare)/(190.*uDpr),2.))*.55;
  col+=lift(.8)*exp(-abs(depth)/(1.6*uDpr))*.75;
  col+=uLiq*exp(-abs(depth)/(26.*uDpr))*.22;
  gl_FragColor=vec4(col,1.);
}`,F=p=>Math.min(1,Math.max(0,p));function G(p){const T=document.createElement("canvas");T.width=T.height=1;const l=T.getContext("2d");if(!l)return[0,0,0];l.fillStyle="#000",l.fillStyle=p,l.fillRect(0,0,1,1);const u=l.getImageData(0,0,1,1).data;return[u[0]/255,u[1]/255,u[2]/255]}const Qt="a, button, input, textarea, select, label, [data-no-drop]";function Zt({lines:p=["Below","the surface."],as:T="h1",mode:l="drain",level:u="auto",progress:k,root:z,fit:it=!0,fontFamily:Bt="inherit",fontWeight:Ft=800,letterSpacing:Mt="-0.035em",lineHeight:$=.86,background:M="#070707",ink:C="#f1f1f1",liquid:j="#8d8d92",deep:N="#0b0b0c",interactive:at=!0,idle:st=!0,headlineStyle:Ct,className:It,style:Pt,children:lt}){const ut=B.useRef(null),ct=B.useRef(null),ft=B.useRef(k),qt=p.join(`
`);B.useEffect(()=>{ft.current=k},[k]),B.useEffect(()=>{const i=ut.current,m=ct.current;if(!i||!m)return;const O=matchMedia("(prefers-reduced-motion: reduce)").matches,R=document.createElement("canvas");R.setAttribute("aria-hidden","true"),Object.assign(R.style,{position:"absolute",inset:"0",width:"100%",height:"100%",zIndex:"0",pointerEvents:"none"});const t=R.getContext("webgl",{antialias:!1,premultipliedAlpha:!1,alpha:!1});if(!t)return;const dt=(e,r)=>{const n=t.createShader(e);if(t.shaderSource(n,r),t.compileShader(n),!t.getShaderParameter(n,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(n)??"shader");return n},h=t.createProgram();try{if(t.attachShader(h,dt(t.VERTEX_SHADER,Kt)),t.attachShader(h,dt(t.FRAGMENT_SHADER,Jt)),t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(h)??"link")}catch(e){console.warn("[Submerged]",e),t.getExtension("WEBGL_lose_context")?.loseContext();return}t.useProgram(h);const mt=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,mt),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const ht=t.getAttribLocation(h,"p");t.enableVertexAttribArray(ht),t.vertexAttribPointer(ht,2,t.FLOAT,!1,0,0);const c=e=>t.getUniformLocation(h,e),Ut=c("uRes"),Xt=c("uTime"),Gt=c("uLevel"),kt=c("uDpr"),zt=c("uRip"),$t=c("uTilt"),jt=c("uGlare"),Nt=c("uDrop");t.uniform3fv(c("uBg"),G(M)),t.uniform3fv(c("uInk"),G(C)),t.uniform3fv(c("uLiq"),G(j)),t.uniform3fv(c("uDeep"),G(N));const W=t.createTexture();t.bindTexture(t.TEXTURE_2D,W),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const I=document.createElement("canvas");let x=1,g=1,a=1,y=0;const H=()=>[...m.querySelectorAll("[data-line]")],Ot=()=>{const e=H();if(!it||!e.length)return;const r=getComputedStyle(m),n=m.clientWidth-parseFloat(r.paddingLeft)-parseFloat(r.paddingRight),o=e.map(f=>(f.style.fontSize="100px",100*n/Math.max(1,f.getBoundingClientRect().width))),s=Math.min(...o);let d=i.clientWidth<768?o.map(()=>s):o;const S=d.reduce((f,L)=>f+L*$,0),_=i.clientHeight*.62;S>_&&(d=d.map(f=>f*_/S)),e.forEach((f,L)=>f.style.fontSize=`${d[L]}px`)},Wt=()=>{const e=I.getContext("2d");I.width=x,I.height=g,e.clearRect(0,0,x,g),e.fillStyle="#fff";const r=i.getBoundingClientRect();for(const n of H()){const o=n.getBoundingClientRect(),s=getComputedStyle(n),d=parseFloat(s.fontStretch),S=e;e.font=`${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize)*a}px ${s.fontFamily}`,"fontStretch"in e&&(S.fontStretch=d<=80||s.fontStretch==="condensed"?"condensed":d<=90?"semi-condensed":"normal"),"letterSpacing"in e&&(S.letterSpacing=`${(parseFloat(s.letterSpacing)||0)*a}px`),e.textBaseline="alphabetic";const _=n.textContent??"",f=e.measureText(_),L=(o.top-r.top)*a+(o.height*a+f.actualBoundingBoxAscent-f.actualBoundingBoxDescent)/2;e.fillText(_,(o.left-r.left)*a,L)}t.bindTexture(t.TEXTURE_2D,W),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,I)},xt=()=>{Ot();const e=i.getBoundingClientRect();a=Math.min(window.devicePixelRatio||1,e.width<700?1.5:2),x=Math.max(1,Math.round(e.width*a)),g=Math.max(1,Math.round(e.height*a)),R.width=x,R.height=g,t.viewport(0,0,x,g);const r=H(),n=r[r.length-1];if(u==="auto"&&n){const o=n.getBoundingClientRect();y=(o.top-e.top+o.height*.56)*a}else y=F(typeof u=="number"?u:.55)*g;Wt(),nt=!0},Y=new Float32Array(32),gt=new Float32Array(16);let E=0,V=0,vt=0,b=-1;const Ht=performance.now(),K=()=>(performance.now()-Ht)/1e3;let J=0,Q=0,Z=0,A=-9999,P=-9999,v=0,q=-10,Dt=1.2;const Tt=(e,r,n)=>{const o=r<v?Math.sqrt(2*(v-r)/(2600*a)):0;o>0&&(gt.set([e,r,n,1],V*4),V=(V+1)%4),Y.set([e,n+o,1.4,0],E*4),E=(E+1)%8},Rt=e=>{const r=i.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right){b=-1;return}const n=(e.clientX-r.left)*a,o=K();q=o;const s=b<0?0:Math.abs(n-b);b>=0&&(Z=Math.max(-.05,Math.min(.05,-(n-b)/x*2.2))),P=n,b=n,!(o-vt<.12||s<6*a)&&(vt=o,Y.set([n,o,Math.min(1,s/(60*a))*.9,0],E*4),E=(E+1)%8)},yt=e=>{if(e.target.closest(Qt))return;const r=i.getBoundingClientRect();q=K(),Tt((e.clientX-r.left)*a,(e.clientY-r.top)*a,q)},Et=()=>{const e=ft.current;if(typeof e=="number")return F(e);const r=i.getBoundingClientRect(),n=z?.current??null,o=n?n.getBoundingClientRect().top:0,s=n?n.clientHeight:innerHeight,d=r.top-o;return F(l==="drain"?-d/(r.height*.75):(d-s*.05)/(s*.75))};let w=0,tt=!1,U=!1,et=!1,nt=!0,bt=-1,X=Et();const rt=()=>{if(w=0,!tt||U||!et)return;const e=K();if(X+=(Et()-X)*(O?1:.12),v=l==="drain"?y-X*(y+80*a):y+X*(g-y+40*a),O){(nt||Math.abs(v-bt)>.5)&&(nt=!1,bt=v,wt(0)),w=requestAnimationFrame(rt);return}st&&e-q>2.5&&(P=x*(.5+.38*Math.sin(e*.35)),e>Dt&&v>60*a&&(Tt(x*(.12+Math.random()*.76),v*(.25+Math.random()*.35),e),Dt=e+1.4+Math.random()*1.8)),Q+=((Z-J)*90-Q*19)/60,J+=Q/60,Z*=.9,A=A<-9e3?P:A+(P-A)*.08,wt(e),w=requestAnimationFrame(rt)},wt=e=>{t.uniform2f(Ut,x,g),t.uniform1f(Xt,e),t.uniform1f(kt,a),t.uniform1f(Gt,v),t.uniform1f($t,J),t.uniform1f(jt,A),t.uniform4fv(Nt,gt),t.uniform4fv(zt,Y),t.drawArrays(t.TRIANGLE_STRIP,0,4)},At=()=>{!w&&tt&&et&&!U&&(w=requestAnimationFrame(rt))},St=new IntersectionObserver(([e])=>{tt=e.isIntersecting,At()},{root:z?.current??null});let ot=null;const Yt=i.style.background,Vt=m.style.color,_t=()=>{U||(i.insertBefore(R,i.firstChild),xt(),i.style.background="transparent",m.style.color="transparent",et=!0,ot=new ResizeObserver(()=>xt()),ot.observe(i),St.observe(i),At())};return document.fonts?.ready?document.fonts.ready.then(_t):_t(),at&&!O&&(window.addEventListener("pointermove",Rt,{passive:!0}),i.addEventListener("pointerdown",yt)),()=>{U=!0,cancelAnimationFrame(w),St.disconnect(),ot?.disconnect(),window.removeEventListener("pointermove",Rt),i.removeEventListener("pointerdown",yt),i.style.background=Yt,m.style.color=Vt,t.deleteTexture(W),t.deleteBuffer(mt),t.deleteProgram(h),t.getExtension("WEBGL_lose_context")?.loseContext(),R.remove()}},[qt,l,u,z,it,M,C,j,N,at,st,$]);const pt=typeof u=="number"?`${(F(u)*100).toFixed(1)}%`:"58%";return D.jsxs("div",{ref:ut,className:It,style:{position:"relative",isolation:"isolate",overflow:"hidden",display:"flex",flexDirection:"column",minHeight:"100%",background:`linear-gradient(to bottom, ${M} 0%, ${M} ${pt}, ${j} ${pt}, ${N} 100%)`,color:C,...Pt},children:[D.jsx(T,{ref:ct,style:{position:"relative",zIndex:1,margin:0,padding:"clamp(40px, 9vw, 150px) 3.2% 0",fontFamily:Bt,fontWeight:Ft,letterSpacing:Mt,lineHeight:$,color:C,...Ct},children:p.map((i,m)=>D.jsx("span",{"data-line":"",style:{display:"block",width:"max-content",whiteSpace:"pre",fontSize:"clamp(48px, 12vw, 220px)"},children:i},m))}),lt!=null&&D.jsx("div",{style:{position:"relative",zIndex:1,marginTop:"auto"},children:lt})]})}const te={fontFamily:"var(--font-display)",background:"#111113",ink:"#f1f1f1",liquid:"#8d8d92",deep:"#0b0b0c",progress:0,idle:!0};function ee({lines:p,...T}){const l=typeof p=="string"?p.split("/").map(u=>u.trim()).filter(Boolean):p;return D.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:D.jsx(Zt,{...te,...T,lines:l?.length?l:[Lt?"Below":"潜入",Lt?"the surface.":"水面之下。"],style:{height:"100%"}})})}function oe(){return D.jsx("div",{className:"spimi-stage",children:D.jsx(ee,{})})}export{oe as default};
