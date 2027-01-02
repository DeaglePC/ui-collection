import{r as d,j as m}from"./client-C42KW-Vk.js";import{s as te}from"./stage-i18n-CrbE8SK_.js";const oe="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",ne=`
precision mediump float;
uniform vec2 uRes;
uniform float uTime, uDepth, uVel, uDpr, uDensity;
uniform vec3 uShallow, uMid, uDeep, uLight;

float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}

float particles(vec2 px, float scale, float speed, float size){
  vec2 q=px/(scale*uDpr);
  // particles sink past you as you go down, plus their own slow rise
  q.y+=uTime*speed+uDepth*uRes.y/(scale*uDpr)*1.6;
  vec2 id=floor(q), f=fract(q)-.5;
  float n=h21(id);
  if(n<1.-.45*uDensity) return 0.;
  vec2 o=vec2(h21(id+3.1)-.5,h21(id+7.7)-.5)*.6;
  vec2 d=f-o;
  d.y/=1.+abs(uVel)*.035;
  float r=size*(.4+n*.6)/scale;
  return smoothstep(r,r*.3,length(d))*(.35+n*.65);
}

void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 uv=px/uRes;
  float d=clamp(uDepth+uv.y*.10,0.,1.);
  vec3 col=mix(uShallow,uMid,smoothstep(0.,.35,d));
  col=mix(col,uDeep,smoothstep(.3,.8,d));

  float light=1.-smoothstep(0.,.45,d);
  vec2 q=px/uDpr*.006;
  float c=sin(q.x*1.7+q.y*.6+uTime*.5+sin(q.y*1.3-uTime*.4)*1.5)+sin(q.x*-.8+q.y*1.9-uTime*.6+sin(q.x*1.1+uTime*.3)*1.2);
  col+=uLight*pow(max(0.,c*.5),4.)*.12*light;
  float shaft=pow(max(0.,sin((uv.x+uv.y*.35)*9.+sin(uTime*.2)*.6)),12.)*(1.-uv.y)*light;
  col+=uLight*shaft*.07;

  float p=particles(px,46.,.35,5.)*.5+particles(px+vec2(91.,17.),23.,.6,3.2)*.35+particles(px+vec2(13.,57.),88.,.2,7.)*.25;
  col+=mix(uLight,vec3(.55),smoothstep(.2,.8,d))*p*(.55-d*.25);

  float vig=smoothstep(1.25,.35,length((uv-.5)*vec2(1.25,1.)));
  col*=.62+.38*vig;
  gl_FragColor=vec4(col,1.);
}`,U=l=>Math.min(1,Math.max(0,l));function F(l){const i=document.createElement("canvas");i.width=i.height=1;const o=i.getContext("2d");if(!o)return[0,0,0];o.fillStyle="#000",o.fillStyle=l,o.fillRect(0,0,1,1);const u=o.getImageData(0,0,1,1).data;return[u[0]/255,u[1]/255,u[2]/255]}function re({progress:l,root:i,shallow:o="#2a2a2d",mid:u="#121213",deep:p="#040404",light:f="#f2f2f2",particles:h=1,resolution:x=.6,className:w,style:y}){const v=d.useRef(null),b=d.useRef(l),E=d.useRef({shallow:o,mid:u,deep:p,light:f,particles:h});return d.useEffect(()=>{b.current=l,E.current={shallow:o,mid:u,deep:p,light:f,particles:h}}),d.useEffect(()=>{const a=v.current;if(!a)return;const r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"});const e=r.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"low-power"});if(!e)return;const A=matchMedia("(prefers-reduced-motion: reduce)").matches,g=(t,n)=>{const D=e.createShader(t);return e.shaderSource(D,n),e.compileShader(D),D},c=e.createProgram();if(e.attachShader(c,g(e.VERTEX_SHADER,oe)),e.attachShader(c,g(e.FRAGMENT_SHADER,ne)),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS)){console.warn("[DepthField]",e.getProgramInfoLog(c)),e.getExtension("WEBGL_lose_context")?.loseContext();return}e.useProgram(c);const P=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,P),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const _=e.getAttribLocation(c,"p");e.enableVertexAttribArray(_),e.vertexAttribPointer(_,2,e.FLOAT,!1,0,0);const s=t=>e.getUniformLocation(c,t),Y=s("uRes"),G=s("uTime"),W=s("uDepth"),$=s("uVel"),z=s("uDpr"),N=s("uShallow"),K=s("uMid"),X=s("uDeep"),J=s("uLight"),Q=s("uDensity");let I="";const Z=()=>{const t=E.current,n=`${t.shallow}|${t.mid}|${t.deep}|${t.light}|${t.particles}`;n!==I&&(I=n,e.uniform3fv(N,F(t.shallow)),e.uniform3fv(K,F(t.mid)),e.uniform3fv(X,F(t.deep)),e.uniform3fv(J,F(t.light)),e.uniform1f(Q,Math.max(0,Math.min(2,t.particles))))};a.appendChild(r);let M=1;const k=()=>{M=Math.min(window.devicePixelRatio||1,1.25)*Math.max(.2,Math.min(2,x)),r.width=Math.max(1,Math.round(a.clientWidth*M)),r.height=Math.max(1,Math.round(a.clientHeight*M)),e.viewport(0,0,r.width,r.height)};k();const H=new ResizeObserver(k);H.observe(a);const j=()=>{const t=b.current,n=i?.current??null,D=n?n.clientHeight:innerHeight;return typeof t=="number"?[U(t),t*D*4]:n?[n.scrollTop/Math.max(1,n.scrollHeight-n.clientHeight),n.scrollTop]:[scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight),scrollY]},ee=performance.now();let C=j()[1],L=0,R=0,T=!0,S=!document.hidden;const B=()=>{if(R=0,!T||!S)return;const[t,n]=j();L+=(n-C-L)*.18,C=n,Z(),e.uniform2f(Y,r.width,r.height),e.uniform1f(G,A?0:(performance.now()-ee)/1e3),e.uniform1f(W,U(t)),e.uniform1f($,A?0:L),e.uniform1f(z,M),e.drawArrays(e.TRIANGLE_STRIP,0,4),R=requestAnimationFrame(B)},q=()=>{!R&&T&&S&&(R=requestAnimationFrame(B))},V=new IntersectionObserver(([t])=>{T=t.isIntersecting,q()});V.observe(a);const O=()=>{S=!document.hidden,q()};return document.addEventListener("visibilitychange",O),q(),()=>{T=!1,cancelAnimationFrame(R),H.disconnect(),V.disconnect(),document.removeEventListener("visibilitychange",O),e.deleteBuffer(P),e.deleteProgram(c),e.getExtension("WEBGL_lose_context")?.loseContext(),r.remove()}},[i,x]),m.jsx("div",{ref:v,"aria-hidden":"true",className:w,style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",background:p,...y}})}const ie={shallow:"#3a3a3f",mid:"#18181a",deep:"#040404",light:"#f2f2f2",particles:1};function se(l){const i=d.useRef(null);return d.useEffect(()=>{const o=i.current;if(!o||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const u=12,p=.55;let f=0,h=performance.now(),x=h+700,w=0,y=!1,v=!0;const b=e=>{f=0;const A=Math.min(.05,(e-h)/1e3);h=e;const g=o.scrollHeight-o.clientHeight;e>=x&&g>0&&(y||(w=Math.acos(1-2*Math.min(1,Math.max(0,o.scrollTop/(g*p))))/(2*Math.PI),y=!0),w+=A/u,o.scrollTop=(.5-.5*Math.cos(2*Math.PI*w))*g*p),v&&(f=requestAnimationFrame(b))},E=()=>{y=!1,x=performance.now()+4e3},a=new IntersectionObserver(([e])=>{v=e.isIntersecting,v&&!f&&(h=performance.now(),f=requestAnimationFrame(b))});a.observe(o);const r=["wheel","touchstart","pointerdown","keydown"];return r.forEach(e=>o.addEventListener(e,E,{passive:!0})),()=>{cancelAnimationFrame(f),a.disconnect(),r.forEach(e=>o.removeEventListener(e,E))}},[]),m.jsxs("div",{style:{position:"absolute",inset:0,overflow:"hidden",background:"#111113"},children:[m.jsx(re,{...ie,...l,root:i}),m.jsx("div",{ref:i,tabIndex:0,"aria-label":te?"Scroll to dive":"滚动下潜",style:{position:"absolute",inset:0,overflowY:"auto",outline:"none",scrollbarWidth:"none"},children:m.jsx("div",{style:{height:"500%"}})})]})}function le(){return m.jsx("div",{className:"spimi-stage",children:m.jsx(se,{})})}export{le as default};
