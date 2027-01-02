import{r as F,j as nt}from"./client-C42KW-Vk.js";import{s as ve}from"./stage-i18n-CrbE8SK_.js";const Le=`#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`,Ie=`#version 300 es
precision highp float;
uniform sampler2D uSdf;
uniform sampler2D uImg;
uniform vec2 uRes, uCenter, uSpan, uImgScale;
uniform float uFont, uTexel, uTime, uFlow, uIntro, uThick, uRefr, uDisp, uStagger, uMotion;
uniform int uMode, uCuts;
uniform vec3 uBase, uBands, uAccA, uAccB, uLight, uLamp;
uniform vec4 uBulge;
uniform vec4 uRip[8];
uniform float uCut[32];
out vec4 outColor;

// damped spring step response: the pour overshoots a little and settles
float spring(float t){
  if(t<=0.) return 0.;
  const float w=10.5, z=.4;
  float wd=w*sqrt(1.-z*z);
  return 1.-exp(-z*w*t)*(cos(wd*t)+z*w/wd*sin(wd*t));
}
float prog(float ex){
  if(uIntro>50.) return 1.;
  float idx=0.;
  for(int i=0;i<32;i++){ if(i>=uCuts) break; idx+=step(uCut[i],ex); }
  return spring(uIntro-idx*uStagger);
}
// r: signed distance (em, + inside); g: the same field heavily blurred, a crease-free "pillow"
vec2 sdf2(vec2 e){ return texture(uSdf,(e*uFont+uCenter)/uRes).rg; }
float sdf(vec2 e){ return sdf2(e).r; }

float waves(vec2 e){
  if(uMotion<.5) return 0.;
  vec2 b=e-uBulge.xy;
  float w=uBulge.z*exp(-dot(b,b)/(uBulge.w*uBulge.w));
  for(int i=0;i<8;i++){
    vec4 r=uRip[i];
    float age=uTime-r.z;
    if(r.w<=0.||age<0.||age>3.5) continue;
    float x=length(e-r.xy)-age*.85;
    w+=r.w*exp(-age*1.05)*sin(x*18.)*exp(-x*x*7.);
  }
  if(uIntro>0.&&uIntro<4.){
    float x=e.x-mix(uSpan.x-.5,uSpan.y+.5,clamp(uIntro/1.7,0.,1.));
    w+=.8*exp(-x*x*8.)*sin(x*10.)*(1.-smoothstep(.9,3.4,uIntro));
  }
  return w;
}

float bevelW(float p){ return min(.06,.034*uThick)*mix(2.4,1.,clamp(p,0.,1.)); }
// pouring: the edge starts inside the strokes and swells out (a touch past rest on the overshoot)
float grow(float p){ return .1*(1.-max(p,0.)); }

float heightAt(vec2 e,float p,out float dE){
  float w=waves(e);
  vec2 f=sdf2(e);
  float gr=grow(p)-w*.01;
  dE=f.r-gr;
  float B=bevelW(p);
  float s=clamp(dE/B,0.,1.);
  float h=sqrt(1.-(1.-s)*(1.-s));
  float pil=smoothstep(-.01,.1,f.g-gr*.8);
  pil=pil*pil*(3.-2.*pil);
  return (h*.58+pil*.42)*.13*uThick*max(p,0.)*smoothstep(-.5,.5,dE*uFont) + w*.06*uThick*smoothstep(0.,B,dE);
}

vec3 backdrop(vec2 px){
  if(uMode==2) return texture(uImg,(px/uRes-.5)*uImgScale+.5).rgb;
  vec2 q=(px-uRes*.5)/uRes.y;
  float t=uFlow;
  float m, broad, ph;
  if(uMode==1){
    float wob=.03*sin(q.y*3.5+t*.5)+.015*sin(q.y*8.-t*.8);
    ph=(q.x*.94+q.y*.34+wob)*34.-t*1.1;
    m=smoothstep(-.15,.15,sin(ph));
    broad=.35+.65*smoothstep(-.6,.9,sin(q.x*1.7-q.y*1.2+t*.18));
  }else{
    // slowly flowing bands: a domain-warped stripe field, bright lines thinner than the dark gaps
    vec2 w=q*1.1;
    w+=.3*vec2(sin(w.y*1.9+t*.3),sin(w.x*1.6-t*.25));
    w+=.11*vec2(sin(w.y*3.7-t*.45+1.3),sin(w.x*3.3+t*.38));
    float f=w.x*1.1+w.y*.8;
    ph=f*52.+t*.5;
    m=smoothstep(.45,.7,sin(ph));
    broad=.14+.86*smoothstep(-.6,.9,sin(f*2.4-t*.21+w.y*1.5));
  }
  // two soft pools of light drift behind the word: through the glass they read as bright lenses
  vec2 g1=q-vec2(.42*sin(t*.07+.5),.1*sin(t*.11)); vec2 g2=q-vec2(.45*sin(t*.06+3.1),.12*cos(t*.09+1.));
  float pool=exp(-dot(g1,g1)*7.)*.55+exp(-dot(g2,g2)*9.)*.4;
  vec3 c=mix(uBase,uBands,clamp(m*broad*.9+pool*(.3+.25*m)+broad*broad*.05,0.,1.));
  // sparse accents: two small drifting pools that tint only a few bright lines
  vec2 ca=vec2(.5*sin(t*.11+1.),.24*cos(t*.13)); float ma=exp(-dot(q-ca,q-ca)*26.);
  vec2 cb=vec2(.56*sin(t*.08+3.7),.22*sin(t*.12+2.)); float mb=exp(-dot(q-cb,q-cb)*38.);
  c=mix(c,uAccA*(.55+.45*broad),ma*m*.9);
  c=mix(c,uAccB*(.55+.45*broad),mb*m*.9);
  float v=smoothstep(1.05,.2,length(q*vec2(.62,1.)));
  return mix(uBase,c,.2+.8*v);
}

// backdrop with the shadow of the glass: dark under the bevels, a caustic where the top focuses light
vec3 lit(vec2 e,float sk){
  vec3 c=backdrop(e*uFont+uCenter);
  vec2 toL=uLamp.xy-e;
  float k=length(toL);
  vec2 se=e+toL/max(k,1e-3)*(.03+.028*min(k,3.))*uThick;
  float p=prog(se.x);
  if(p<=0.) return c;
  float ds=sdf(se)-grow(p);
  float B=bevelW(p);
  float a=clamp(p,0.,1.);
  // the bevel bends light away (dark band), the top lets it through and focuses a bright line
  float ring=smoothstep(-.06,-.005,ds)*(1.-smoothstep(B*.5,B*1.4,ds));
  float caus=exp(-pow((ds-B*1.6)/(B*.5),2.));
  c*=1.-.42*ring*a*sk;
  c+=uLight*caus*.1*a*(.3+c);
  return c;
}

float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }

void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 e=(px-uCenter)/uFont;
  float dither=(hash(px)-.5)/255.;
  float pr=prog(e.x);
  vec3 bg=lit(e,1.);
  float d0=sdf(e);
  if(d0<-.08||pr<=0.){ outColor=vec4(bg+dither,1.); return; }

  float dE;
  float H=heightAt(e,pr,dE);
  float cov=clamp(dE*uFont+.5,0.,1.);
  // a dark contact line hugging the outside of the glass gives the edge definition on bright bands
  bg*=1.-.4*exp(min(dE,0.)*uFont/2.2)*(1.-cov)*clamp(pr,0.,1.);
  if(cov<=0.){ outColor=vec4(bg+dither,1.); return; }

  float t=uTexel*1.25, dd;
  float hx=heightAt(e+vec2(t,0.),pr,dd)-heightAt(e-vec2(t,0.),pr,dd);
  float hy=heightAt(e+vec2(0.,t),pr,dd)-heightAt(e-vec2(0.,t),pr,dd);
  vec3 N=normalize(vec3(-hx/(2.*t),-hy/(2.*t),1.));

  // refraction through a slab sitting a little above the backdrop, one ray per colour channel
  vec3 rr=refract(vec3(0.,0.,-1.),N,1./1.5);
  // most of the bending happens at the bevel; the top stays a clear window with a gentle lens
  float bevelK=mix(1.,.45,smoothstep(bevelW(pr),bevelW(pr)*2.5,dE));
  vec2 off=rr.xy/max(-rr.z,.35)*(H+.06)*bevelK;
  float ol=length(off);
  off*=uRefr*.11/(.11+ol);
  float sp=.16*uDisp;
  vec3 col=vec3(lit(e+off*(1.-sp),.45).r,lit(e+off,.45).g,lit(e+off*(1.+sp),.45).b);

  vec3 P=vec3(e,H);
  vec3 L=normalize(uLamp-P);
  vec3 V=vec3(0.,0.,1.);
  vec3 Hv=normalize(L+V);
  float nh=max(dot(N,Hv),0.);
  float spec=pow(nh,150.)*1.6+pow(nh,16.)*.16;
  float fres=pow(1.-N.z,2.2);
  vec3 R=reflect(-V,N);
  vec3 env=mix(vec3(.1),vec3(.95),smoothstep(-.4,.9,-R.y));
  env=mix(env,lit(e+R.xy*.3,1.),.4);

  col=col*.94+.035;
  col*=.82+.18*N.z;
  col+=uLight*.07*max(dot(N,L),0.);
  col=mix(col,env,clamp(fres*.8,0.,.82));
  col+=uLight*spec;
  vec2 nOut=N.xy/max(length(N.xy),1e-4);
  float facing=max(dot(nOut,normalize(uLamp.xy-e+1e-4)),0.);
  float rim=exp(-max(dE,0.)*uFont/1.25);
  col+=uLight*rim*(.22+.6*facing)*clamp(pr,0.,1.);

  outColor=vec4(mix(bg,col,cov)+dither,1.);
}`;function ft(l){const r=document.createElement("canvas");r.width=r.height=1;const f=r.getContext("2d");if(!f)return[0,0,0];f.fillStyle="#000",f.fillStyle=l,f.fillRect(0,0,1,1);const o=f.getImageData(0,0,1,1).data;return[o[0]/255,o[1]/255,o[2]/255]}const mt=1e20;function xe(l,r,f,o,h){let n=0;o[0]=0,h[0]=-mt,h[1]=mt;for(let i=1;i<r;i++){let a=(l[i]+i*i-(l[o[n]]+o[n]*o[n]))/(2*i-2*o[n]);for(;a<=h[n];)n--,a=(l[i]+i*i-(l[o[n]]+o[n]*o[n]))/(2*i-2*o[n]);n++,o[n]=i,h[n]=a,h[n+1]=mt}n=0;for(let i=0;i<r;i++){for(;h[n+1]<i;)n++;const a=i-o[n];f[i]=a*a+l[o[n]]}}function ge(l,r,f){const o=Math.max(r,f),h=new Float64Array(o),n=new Float64Array(o),i=new Int32Array(o),a=new Float64Array(o+1);for(let x=0;x<r;x++){for(let m=0;m<f;m++)h[m]=l[m*r+x];xe(h,f,n,i,a);for(let m=0;m<f;m++)l[m*r+x]=n[m]}for(let x=0;x<f;x++){const m=x*r;for(let c=0;c<r;c++)h[c]=l[m+c];xe(h,r,n,i,a);for(let c=0;c<r;c++)l[m+c]=n[c]}}function Fe(l,r,f){const o=r*f,h=new Float64Array(o),n=new Float64Array(o);for(let a=0;a<o;a++){const x=l[a*4+3]/255;if(x>=.999)h[a]=0,n[a]=mt;else if(x<=.001)h[a]=mt,n[a]=0;else{const m=Math.max(0,.5-x),c=Math.max(0,x-.5);h[a]=m*m,n[a]=c*c}}ge(h,r,f),ge(n,r,f);const i=new Float32Array(o);for(let a=0;a<o;a++)i[a]=Math.sqrt(n[a])-Math.sqrt(h[a]);return i}function Se(l,r,f){const o=new Float32Array(l.length);for(let h=0;h<2;h++){for(let n=0;n<f;n++){const i=n*r;for(let a=0;a<r;a++){const x=l[i+Math.max(0,a-1)],m=l[i+Math.min(r-1,a+1)];o[i+a]=(x+l[i+a]+m)/3}}for(let n=0;n<f;n++){const i=Math.max(0,n-1)*r,a=Math.min(f-1,n+1)*r,x=n*r;for(let m=0;m<r;m++)l[x+m]=(o[i+m]+o[x+m]+o[a+m])/3}}}function De(l,r,f,o,h){const n=new Float32Array(r),i=new Float32Array(l.length),a=new Float64Array(r),x=1/(2*o+1);for(let m=0;m<h;m++){for(let c=0;c<f;c++){const w=c*r;for(let g=0;g<r;g++)n[g]=l[w+g];let M=0;for(let g=-o;g<=o;g++)M+=n[g<0?0:g>=r?r-1:g];for(let g=0;g<r;g++){l[w+g]=M*x;const R=g+o+1,rt=g-o;M+=n[R>=r?r-1:R]-n[rt<0?0:rt]}}i.set(l),a.fill(0);for(let c=-o;c<=o;c++){const w=(c<0?0:c>=f?f-1:c)*r;for(let M=0;M<r;M++)a[M]+=i[w+M]}for(let c=0;c<f;c++){const w=c*r,M=(c+o+1>=f?f-1:c+o+1)*r,g=(c-o<0?0:c-o)*r;for(let R=0;R<r;R++)l[w+R]=a[R]*x,a[R]+=i[M+R]-i[g+R]}}}function _e({text:l=ve?"Glass":"玻璃",as:r="h2",fontFamily:f="inherit",fontWeight:o=800,letterSpacing:h=-.02,fit:n=!0,fontSize:i=160,thickness:a=1,refraction:x=1,dispersion:m=1,light:c="#ffffff",backdrop:w="flow",background:M="#111113",bands:g="#e6e6e8",accent:R="#1539ff",accent2:rt="#fe8500",speed:Mt=1,stagger:bt=90,interactive:Rt=!0,idle:At=!0,trigger:dt="mount",playKey:ht,ref:ye,className:Ee,style:we}){const Pt=F.useRef(null),Ot=F.useRef(null),H=F.useRef(null),zt=w!=="flow"&&w!=="stripes",_=F.useRef({text:l,fontWeight:o,letterSpacing:h,fit:n,fontSize:i,thickness:a,refraction:x,dispersion:m,speed:Mt,stagger:bt,interactive:Rt,idle:At,mode:w==="stripes"?1:0,colors:null});F.useImperativeHandle(ye,()=>({play:()=>H.current?.play()}),[]),F.useEffect(()=>{const v=_.current;Object.assign(v,{thickness:a,refraction:x,dispersion:m,speed:Mt,stagger:bt,interactive:Rt,idle:At}),v.mode=w==="stripes"?1:w==="flow"?0:v.mode,v.colors={base:ft(M),bands:ft(g),a:ft(R),b:ft(rt),light:ft(c)}},[a,x,m,Mt,bt,Rt,At,w,M,g,R,rt,c]),F.useEffect(()=>{Object.assign(_.current,{text:l,fontWeight:o,letterSpacing:h,fit:n,fontSize:i}),H.current?.rebuild()},[l,o,h,n,i,f]),F.useEffect(()=>{const v=Pt.current,I=Ot.current;if(!v||!I)return;const Te=matchMedia("(prefers-reduced-motion: reduce)").matches,W=document.createElement("canvas");W.setAttribute("aria-hidden","true"),Object.assign(W.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"});const t=W.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!t)return;const Ht=(e,s)=>{const u=t.createShader(e);if(t.shaderSource(u,s),t.compileShader(u),!t.getShaderParameter(u,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(u)??"shader");return u},G=t.createProgram();try{if(t.attachShader(G,Ht(t.VERTEX_SHADER,Le)),t.attachShader(G,Ht(t.FRAGMENT_SHADER,Ie)),t.linkProgram(G),!t.getProgramParameter(G,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(G)??"link")}catch(e){console.warn("[GlassType]",e),t.getExtension("WEBGL_lose_context")?.loseContext();return}t.useProgram(G);const Wt=t.createVertexArray();t.bindVertexArray(Wt);const d={};for(const e of["uSdf","uImg","uRes","uCenter","uSpan","uImgScale","uFont","uTexel","uTime","uFlow","uIntro","uThick","uRefr","uDisp","uStagger","uMotion","uMode","uCuts","uBase","uBands","uAccA","uAccB","uLight","uLamp","uBulge","uRip","uCut"])d[e]=t.getUniformLocation(G,e);t.uniform1i(d.uSdf,0),t.uniform1i(d.uImg,1);const Vt=e=>{const s=t.createTexture();return t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),s},$t=Vt(0);t.texImage2D(t.TEXTURE_2D,0,t.RG16F,1,1,0,t.RG,t.FLOAT,new Float32Array([-1,-1]));const Yt=Vt(1);t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));let at=null;const Bt=document.createElement("canvas"),T=Bt.getContext("2d",{willReadFrequently:!0});let C=1,k=1,q=1,st=100,Kt=.01,$=!1,V=-1,Y=1;const Jt=new Float32Array(32);let pt=0;const Me=()=>{if(!at)return[1,1];const e=C/k,s=at.naturalWidth/Math.max(1,at.naturalHeight);return e>s?[1,s/e]:[e/s,1]},Lt=()=>{const e=_.current,s=v.getBoundingClientRect(),u=Math.max(1,s.width),b=Math.max(1,s.height);q=Math.min(devicePixelRatio||1,2),u*b*q*q>46e5&&(q=Math.max(1,Math.sqrt(46e5/(u*b)))),C=Math.max(1,Math.round(u*q)),k=Math.max(1,Math.round(b*q)),W.width=C,W.height=k,t.viewport(0,0,C,k);const B=getComputedStyle(I).fontFamily||"sans-serif",L=e.text.trim()?e.text:" ",yt=p=>`${e.fontWeight} ${p}px ${B}`;T.font=yt(100),"letterSpacing"in T&&(T.letterSpacing=`${e.letterSpacing*100}px`);const Z=T.measureText(L),O=Math.max(1,Z.actualBoundingBoxLeft+Z.actualBoundingBoxRight),Et=Math.max(1,Z.actualBoundingBoxAscent+Z.actualBoundingBoxDescent),z=e.fit?Math.min(u*.86*100/O,b*.64*100/Et):e.fontSize;I.style.fontSize=`${z}px`,st=z*q;const U=Math.min(1,1e3/Math.max(C,k)),A=Math.max(8,Math.round(C*U)),X=Math.max(8,Math.round(k*U));Bt.width=A,Bt.height=X;const S=st*U;T.font=yt(S),"letterSpacing"in T&&(T.letterSpacing=`${e.letterSpacing*S}px`),T.textBaseline="alphabetic",T.textAlign="left",T.fillStyle="#fff";const D=T.measureText(L),tt=A/2-(D.actualBoundingBoxRight-D.actualBoundingBoxLeft)/2,Ut=X/2+(D.actualBoundingBoxAscent-D.actualBoundingBoxDescent)/2;T.clearRect(0,0,A,X),T.fillText(L,tt,Ut),V=(tt-D.actualBoundingBoxLeft-A/2)/S,Y=(tt+D.actualBoundingBoxRight-A/2)/S;const wt=Array.from(L);pt=0;let de="";for(let p=0;p<wt.length-1&&pt<32;p++){if(de+=wt[p],/\s/.test(wt[p+1])||/\s/.test(wt[p]))continue;const ot=T.measureText(de).width-e.letterSpacing*S*.5;Jt[pt++]=(tt+ot-A/2)/S}const Tt=.4*S,Xt=Math.max(0,Math.floor(tt-D.actualBoundingBoxLeft-Tt)),Ae=Math.min(A,Math.ceil(tt+D.actualBoundingBoxRight+Tt)),Gt=Math.max(0,Math.floor(Ut-D.actualBoundingBoxAscent-Tt)),Be=Math.min(X,Math.ceil(Ut+D.actualBoundingBoxDescent+Tt)),et=Math.max(1,Ae-Xt),ct=Math.max(1,Be-Gt),j=Fe(T.getImageData(Xt,Gt,et,ct).data,et,ct);for(let p=0;p<j.length;p++)j[p]=Math.max(-1,Math.min(1,j[p]/S));Se(j,et,ct);const Nt=new Float32Array(j.length);for(let p=0;p<j.length;p++)Nt[p]=Math.max(-.03,Math.min(.2,j[p]));De(Nt,et,ct,Math.max(1,Math.round(.045*S)),3);const ut=new Float32Array(A*X*2);for(let p=0;p<A*X;p++)ut[p*2]=-1,ut[p*2+1]=-.03;for(let p=0;p<ct;p++)for(let ot=0;ot<et;ot++){const he=p*et+ot,pe=((p+Gt)*A+ot+Xt)*2;ut[pe]=j[he],ut[pe+1]=Nt[he]}Kt=1/S,t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,$t),t.texImage2D(t.TEXTURE_2D,0,t.RG16F,A,X,0,t.RG,t.FLOAT,ut),$=!0,lt=!0},Qt=new Float32Array(32);let It=0;const xt=(e,s,u,b)=>{Qt.set([e,s,u,b],It*4),It=(It+1)%8},be=performance.now(),it=()=>(performance.now()-be)/1e3;let Ft=null,St=!1;const Dt=()=>{Ft=it(),St=!0,lt=!0,P()},E={x:0,y:0,on:!1,at:-10},K={x:-.6,y:-.9},y={x:0,y:0,amp:0,vel:0};let Zt=0,te=0,gt=-1,ee=2.2,oe=0,_t=0,N={x:0,y:0},Ct={x:0,y:0};const ne=(e,s)=>{const u=v.getBoundingClientRect();return{x:((e-u.left)*q-C/2)/st,y:((s-u.top)*q-k/2)/st,r:u}},re=e=>{if(!_.current.interactive)return;const s=ne(e.clientX,e.clientY),u=40;if(!(e.clientX>s.r.left-u&&e.clientX<s.r.right+u&&e.clientY>s.r.top-u&&e.clientY<s.r.bottom+u)){E.on=!1;return}const B=it();if(E.on){const L=Math.hypot(s.x-E.x,s.y-E.y)/Math.max(.008333333333333333,B-E.at);L>.5&&B-gt>.1&&(gt=B,xt(s.x,s.y,B,Math.min(.7,L*.09)))}E.x=s.x,E.y=s.y,E.on=!0,E.at=B,P()},ae=()=>E.on=!1,se=e=>{if(!_.current.interactive)return;const s=ne(e.clientX,e.clientY),u=it();E.at=u,xt(s.x,s.y,u,1.5),y.vel-=6,P()};let J=0,vt=!1,Q=!1,lt=!0;const kt=()=>{if(J=0,Q||!vt||!$)return;const e=_.current,s=it(),u=Math.min(.05,Math.max(0,s-_t));_t=s;const b=!Te;b&&(oe+=u*e.speed);let B=-.15*(Y-V),L=-.95;const yt=!E.on||s-E.at>2.4;if(E.on&&!yt)B=E.x,L=E.y;else if(e.idle&&b){const z=s*.45*Math.max(.3,e.speed);Ct=N,N={x:(V+Y)/2+(Y-V)/2*.92*Math.sin(z),y:-.06+.24*Math.sin(z*2.3+.7)},B=N.x,L=N.y;const U=Math.hypot(N.x-Ct.x,N.y-Ct.y)/Math.max(u,.001);U>.4&&s-gt>.16&&(gt=s,xt(N.x,N.y,s,Math.min(.45,U*.06))),s>ee&&(ee=s+2.6+Math.random()*2.2,xt(V+Math.random()*(Y-V),-.1+(Math.random()-.5)*.4,s,1.1),y.vel-=3)}if(b){const z=1-Math.exp(-u*5);K.x+=(B-K.x)*z,K.y+=(L-.22-K.y)*z;const U=1-Math.exp(-u*6);y.x+=(B-y.x)*U,y.y+=(L-y.y)*U;const A=Math.hypot(y.x-Zt,y.y-te)/Math.max(u,.001);Zt=y.x,te=y.y;const X=Math.min(.6,A*.25);y.vel+=((X-y.amp)*110-y.vel*8.5)*u,y.amp+=y.vel*u}if(!b&&!lt){J=requestAnimationFrame(kt);return}lt=!1;const Z=b?Ft!==null?s-Ft:!St&&dt==="manual"?99:-1:99,O=e.colors;t.uniform2f(d.uRes,C,k),t.uniform2f(d.uCenter,C/2,k/2),t.uniform2f(d.uSpan,V,Y);const Et=Me();t.uniform2f(d.uImgScale,Et[0],Et[1]),t.uniform1f(d.uFont,st),t.uniform1f(d.uTexel,Kt),t.uniform1f(d.uTime,s),t.uniform1f(d.uFlow,oe+7),t.uniform1f(d.uIntro,Z),t.uniform1f(d.uThick,Math.max(.05,e.thickness)),t.uniform1f(d.uRefr,e.refraction),t.uniform1f(d.uDisp,e.dispersion),t.uniform1f(d.uStagger,e.stagger/1e3),t.uniform1f(d.uMotion,b?1:0),t.uniform1i(d.uMode,at&&e.mode===2?2:e.mode===1?1:0),t.uniform1i(d.uCuts,pt),O&&(t.uniform3fv(d.uBase,O.base),t.uniform3fv(d.uBands,O.bands),t.uniform3fv(d.uAccA,O.a),t.uniform3fv(d.uAccB,O.b),t.uniform3fv(d.uLight,O.light)),t.uniform3f(d.uLamp,K.x,K.y,1.5),t.uniform4f(d.uBulge,y.x,y.y,Math.max(-1.5,Math.min(1.5,y.amp)),.32),t.uniform4fv(d.uRip,Qt),t.uniform1fv(d.uCut,Jt),t.drawArrays(t.TRIANGLES,0,3),J=requestAnimationFrame(kt)},P=()=>{!J&&vt&&$&&!Q&&(_t=it(),J=requestAnimationFrame(kt))},ie=new IntersectionObserver(([e])=>{vt=e.isIntersecting,vt&&$&&!St&&dt==="in-view"&&Dt(),P()});let qt=0,le=!0;const ce=new ResizeObserver(()=>{if(le){le=!1;return}clearTimeout(qt),qt=window.setTimeout(()=>{!Q&&$&&(Lt(),P())},140)}),Re=I.style.color,ue=()=>{Q||!$||(Lt(),P())},fe=()=>ue(),me=()=>{Q||(v.insertBefore(W,v.firstChild),Lt(),I.style.color="transparent",dt==="mount"&&Dt(),ce.observe(v),ie.observe(v),P())};return H.current={rebuild:ue,play:Dt,setImage:e=>{at=e,_.current.mode=e?2:_.current.mode===2?0:_.current.mode,e&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Yt),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e)),lt=!0,P()}},document.fonts?.ready?document.fonts.ready.then(me):me(),document.fonts?.addEventListener?.("loadingdone",fe),window.addEventListener("pointermove",re,{passive:!0}),v.addEventListener("pointerdown",se),v.addEventListener("pointerleave",ae),()=>{Q=!0,H.current=null,cancelAnimationFrame(J),clearTimeout(qt),ie.disconnect(),ce.disconnect(),document.fonts?.removeEventListener?.("loadingdone",fe),window.removeEventListener("pointermove",re),v.removeEventListener("pointerdown",se),v.removeEventListener("pointerleave",ae),I.style.color=Re,t.deleteTexture($t),t.deleteTexture(Yt),t.deleteVertexArray(Wt),t.deleteProgram(G),t.getExtension("WEBGL_lose_context")?.loseContext(),W.remove()}},[dt]),F.useEffect(()=>{if(!zt){H.current?.setImage(null);return}let v=!1;const I=new Image;return I.crossOrigin="anonymous",I.onload=()=>!v&&H.current?.setImage(I),I.src=w,()=>{v=!0}},[w,zt]);const jt=F.useRef(ht);return F.useEffect(()=>{jt.current!==ht&&(jt.current=ht,H.current?.play())},[ht]),nt.jsx("div",{ref:Pt,className:Ee,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",background:M,touchAction:"pan-y",...we},children:nt.jsx(r,{ref:Ot,style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",margin:0,zIndex:1,whiteSpace:"pre",lineHeight:1,fontFamily:f,fontWeight:o,letterSpacing:`${h}em`,fontSize:"min(22vw, 40vh)",color:g},children:l})})}const Ce={text:ve?"Glass":"玻璃",fontFamily:"var(--font-display)",fontWeight:800,refraction:1,dispersion:1,thickness:1,speed:1,backdrop:"flow"};function ke(l){return nt.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:nt.jsx(_e,{...Ce,...l})})}function Xe(){return nt.jsx("div",{className:"spimi-stage",children:nt.jsx(ke,{})})}export{Xe as default};
