import{r as _,j as R}from"./client-C42KW-Vk.js";const P={coral:[.029,.057,.2],spots:[.03,.062,.2],worms:[.046,.0642,.2],waves:[.014,.045,.17]},U=12,Ae=540,Xe=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,Oe=`
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}`,He=`#version 300 es
precision highp float;
uniform sampler2D uState;uniform vec2 uRes;uniform float uF;uniform float uK;uniform float uT;
uniform vec4 uSeg;uniform float uSegR;uniform vec4 uSeeds[${U}];
out vec4 o;${Oe}
vec4 S(ivec2 c){return texelFetch(uState,clamp(c,ivec2(0),ivec2(uRes)-1),0);}
float blob(vec2 p,vec2 c,float r){return step(length(p-c),r*(.65+.7*n(p*.13+c)));}
void main(){
ivec2 c=ivec2(gl_FragCoord.xy);
vec4 s=S(c);
vec4 l=-s+.2*(S(c+ivec2(1,0))+S(c-ivec2(1,0))+S(c+ivec2(0,1))+S(c-ivec2(0,1)))
+.05*(S(c+ivec2(1,1))+S(c+ivec2(-1,1))+S(c+ivec2(1,-1))+S(c-ivec2(1,1)));
float a=s.x,v=s.y,u=1.-a,z=s.z,w=s.w;
// fields in cell units so holes keep their size in any box
vec2 p=gl_FragCoord.xy/100.;
float f=uF;
// a slow drifting field raises kill: patches dissolve, then regrow from their edges;
// z marks fresh paint, which is spared for a few seconds so new strokes can take root
float e=smoothstep(.66,.86,n(p+vec2(uT*.035,-uT*.02)+9.1))*(1.-smoothstep(.05,.35,z));
float k=uK+e*.022;
float r=u*v*v;
a+=l.x+r-f*a;
v+=.5*l.y+r-(f+k)*v;
z=max(0.,z-.0004);
w=max(0.,w+.1*l.w-.0007);
vec2 q=gl_FragCoord.xy;
float m=0.,zm=0.;
for(int i=0;i<${U};i++){if(uSeeds[i].z>0.){m=max(m,blob(q,uSeeds[i].xy,uSeeds[i].z));
zm=max(zm,smoothstep(uSeeds[i].z*3.,uSeeds[i].z*1.5,length(q-uSeeds[i].xy)));}}
if(uSegR>0.){vec2 ab=uSeg.zw-uSeg.xy;float t=clamp(dot(q-uSeg.xy,ab)/max(dot(ab,ab),1e-4),0.,1.);
float d=length(q-uSeg.xy-ab*t);
m=max(m,step(d,uSegR*(.7+.6*n(q*.21+uT))));zm=max(zm,smoothstep(uSegR*4.,uSegR*1.5,d));}
z=max(z,zm);
// a little grain breaks symmetry so blobs grow organically instead of in rings
if(m>0.){a=.5;v=.25+.06*(h(q+fract(uT)*91.7)-.5);w=1.;}
o=vec4(clamp(a,0.,1.),clamp(v,0.,1.),z,w);
}`,Ne=`#version 300 es
precision highp float;
uniform sampler2D uState;uniform vec2 uRes;uniform vec2 uOld;uniform float uZoom;out vec4 o;
// resize keeps the pattern anchored at the centre; a scale change zooms it about the centre
void main(){vec2 c=(gl_FragCoord.xy-.5*uRes)*uZoom+.5*uOld;
o=all(greaterThanEqual(c,vec2(0.)))&&all(lessThan(c,uOld))?texture(uState,c/uOld):vec4(0.);}`,Ve=`#version 300 es
precision highp float;
uniform sampler2D uState;uniform vec2 uRes;uniform vec2 uSim;
uniform vec3 uBg;uniform vec3 uInk;uniform float uRelief;uniform float uTh;
out vec4 o;
float V(vec2 uv){vec4 s=texture(uState,uv);return max(s.y,s.w*(uTh+.2));}
// cubic B-spline from four bilinear taps: smooth iso lines instead of faceted ones
float cubic(vec2 uv){
vec2 t=uv*uSim-.5,f=fract(t),i=floor(t);
vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w2=(1.+3.*f+3.*f*f-3.*f*f*f)/6.,w3=f*f*f/6.;
vec2 g0=w0+w1,g1=w2+w3,h0=(w1/g0-1.+i+.5)/uSim,h1=(w3/g1+1.+i+.5)/uSim;
return g0.y*(g0.x*V(vec2(h0.x,h0.y))+g1.x*V(vec2(h1.x,h0.y)))+g1.y*(g0.x*V(vec2(h0.x,h1.y))+g1.x*V(vec2(h1.x,h1.y)));
}
float H(vec2 uv){return smoothstep(uTh-.1,uTh+.08,V(uv));}
void main(){
vec2 uv=gl_FragCoord.xy/uRes,px=1./uSim;
float v=cubic(uv);
float w=max(fwidth(v)*.85,.0015);
float t=smoothstep(uTh-w,uTh+w,v);
float hc=H(uv),hl=H(uv-vec2(px.x,0.)),hr=H(uv+vec2(px.x,0.)),hd=H(uv-vec2(0.,px.y)),hu=H(uv+vec2(0.,px.y));
vec3 nr=normalize(vec3((hl-hr)*1.7,(hd-hu)*1.7,1.));
vec3 L=normalize(vec3(-.55,.65,.8));
float dif=dot(nr,L)-L.z;
float spec=pow(max(dot(reflect(-L,nr),vec3(0.,0.,1.)),0.),26.);
// pattern a little toward the light casts a soft shadow onto the background
float sh=(H(uv+vec2(-1.6,1.6)*px)+H(uv+vec2(-3.,3.)*px))*.5;
vec3 ink=uInk*(1.+uRelief*(dif*1.15-.16*(1.-hc)))+uRelief*spec*.5;
vec3 bg=uBg*(1.-uRelief*.6*sh*(1.-t));
vec3 col=mix(bg,ink,t);
col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
o=vec4(col,1.);
}`;function _e(d){let v=String(d).replace("#","");v.length===3&&(v=v.replace(/./g,L=>L+L));const g=parseInt(v.slice(0,6),16);return Number.isNaN(g)?[0,0,0]:[(g>>16&255)/255,(g>>8&255)/255,(g&255)/255]}function Ge(){const d=navigator;return(d.hardwareConcurrency||8)<=4||(d.deviceMemory??8)<=4||!!d.connection?.saveData}function qe({background:d="#111113",ink:v="#ececed",pattern:g="coral",scale:L=1,speed:ne=1,relief:se=.6,mouse:ae=!0,quality:O="auto",children:ie,className:Pe,style:Le}){const ce=_.useRef(null),ue=_.useRef(null),x=_.useRef({background:d,ink:v,pattern:g,scale:L,speed:ne,relief:se,mouse:ae}),H=_.useRef(null);return _.useEffect(()=>{x.current={background:d,ink:v,pattern:g,scale:L,speed:ne,relief:se,mouse:ae},H.current?.()}),_.useEffect(()=>{const p=ce.current,le=ue.current;if(!p||!le)return;const f=document.createElement("canvas");f.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const T=O==="low"||O==="auto"&&Ge(),e=f.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:T?"low-power":"default"});if(!e)return;const N=()=>e.getExtension("WEBGL_lose_context")?.loseContext();if(!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float")){N();return}const fe=[],V=t=>{const r=e.createProgram();for(const[o,s]of[[e.VERTEX_SHADER,Xe],[e.FRAGMENT_SHADER,t]]){const a=e.createShader(o);e.shaderSource(a,s),e.compileShader(a),e.attachShader(r,a),fe.push(a)}return e.bindAttribLocation(r,0,"a"),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS)?r:null},k=V(He),D=V(Ne),B=V(Ve),me=[k,D,B],he=()=>{me.forEach(t=>t&&e.deleteProgram(t)),fe.forEach(t=>e.deleteShader(t))};if(!k||!D||!B){he(),N();return}const de=e.createVertexArray();e.bindVertexArray(de);const ve=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,ve),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.activeTexture(e.TEXTURE0);const G=t=>r=>e.getUniformLocation(t,r),E=G(k),q=G(D),y=G(B),b={res:E("uRes"),f:E("uF"),k:E("uK"),t:E("uT"),seg:E("uSeg"),segR:E("uSegR"),seeds:E("uSeeds")},j={res:q("uRes"),old:q("uOld"),zoom:q("uZoom")},S={res:y("uRes"),sim:y("uSim"),bg:y("uBg"),ink:y("uInk"),relief:y("uRelief"),th:y("uTh")};for(const t of me)e.useProgram(t),e.uniform1i(e.getUniformLocation(t,"uState"),0);const xe=(t,r)=>{const o=e.createTexture();e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,r,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0);const a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a?{tex:o,fbo:s}:(e.deleteFramebuffer(s),e.deleteTexture(o),null)},w=t=>{t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.tex))},W=matchMedia("(prefers-reduced-motion: reduce)").matches,ze=T?1:2,pe=T?9e4:26e4,Ue=T?14:28,ke=1e3/60;let m=0,l=0,ge=0,h=null,M=null,$=0,K=!1,Y=!1;const C=new Float32Array(U*4),De=new Float32Array(U*4),i={on:!1,ax:0,ay:0,bx:0,by:0,r:0},F=[...P[x.current.pattern]??P.coral],Be=()=>{C.fill(0);const t=Math.max(6,Math.min(U,Math.round(m*l/4200))),r=Math.ceil(Math.sqrt(t*m/l)),o=Math.ceil(t/r);for(let s=0;s<t;s++){const a=(s%r+.2+Math.random()*.6)/r,u=(Math.floor(s/r)+.2+Math.random()*.6)/o;C.set([a*m,u*l,5+Math.random()*7,0],s*4)}},Ee=t=>{e.useProgram(k),e.viewport(0,0,m,l),e.uniform2f(b.res,m,l),e.uniform1f(b.f,F[0]),e.uniform1f(b.k,F[1]);for(let r=0;r<t;r++){const o=r===0;e.uniform4fv(b.seeds,o?C:De),e.uniform1f(b.segR,o&&i.on?i.r:0),o&&i.on&&e.uniform4f(b.seg,i.ax,i.ay,i.bx,i.by),e.uniform1f(b.t,$),e.bindFramebuffer(e.FRAMEBUFFER,M.fbo),e.bindTexture(e.TEXTURE_2D,h.tex),e.drawArrays(e.TRIANGLES,0,3);const s=h;h=M,M=s,$=($+1/Ae)%4e3}C.fill(0),i.on=!1},Z=()=>{const t=p.clientWidth,r=p.clientHeight;if(!t||!r)return!1;let o=2.6*Math.max(.3,Math.min(4,x.current.scale||1));const s=t/o*(r/o);s>pe&&(o*=Math.sqrt(s/pe));const a=Math.max(8,Math.round(t/o)),u=Math.max(8,Math.round(r/o));if(a===m&&u===l&&h)return!0;const X=xe(a,u),oe=xe(a,u);return!X||!oe?(w(X),w(oe),h||(Y=!0,f.remove()),!1):(h&&(e.useProgram(D),e.viewport(0,0,a,u),e.uniform2f(j.res,a,u),e.uniform2f(j.old,m,l),e.uniform1f(j.zoom,o/ge),e.bindFramebuffer(e.FRAMEBUFFER,X.fbo),e.bindTexture(e.TEXTURE_2D,h.tex),e.drawArrays(e.TRIANGLES,0,3)),w(h),w(M),h=X,M=oe,m=a,l=u,ge=o,!0)},J=()=>{if(!h)return;const t=x.current;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,f.width,f.height),e.useProgram(B),e.uniform2f(S.res,f.width,f.height),e.uniform2f(S.sim,m,l),e.uniform3fv(S.bg,_e(t.background)),e.uniform3fv(S.ink,_e(t.ink)),e.uniform1f(S.relief,Math.max(0,Math.min(1.5,t.relief))),e.uniform1f(S.th,F[2]),e.bindTexture(e.TEXTURE_2D,h.tex),e.drawArrays(e.TRIANGLES,0,3)},Ce=()=>{if(K||!Z())return!1;K=!0;const t=P[x.current.pattern]??P.coral;return F.splice(0,3,...t),Be(),Ee(W?2600:T?900:1300),!0},be=()=>{const t=Math.min(devicePixelRatio||1,ze);f.width=Math.max(1,Math.round(p.clientWidth*t)),f.height=Math.max(1,Math.round(p.clientHeight*t)),K?Z():Ce(),J()},c={x:0,y:0,px:0,py:0,has:!1,fresh:!1,last:-1e9},Re=t=>{if(!x.current.mouse||W)return;const r=p.getBoundingClientRect(),o=(t.clientX-r.left)/r.width,s=1-(t.clientY-r.top)/r.height;if(o<0||o>1||s<0||s>1){c.has=!1;return}c.has||(c.px=o,c.py=s),c.x=o,c.y=s,c.has=!0,c.fresh=!0,c.last=performance.now()},n={next:performance.now()+900,t0:0,dur:0,sx:0,sy:0,ang:0,len:0,bend:0,px:0,py:0,on:!1},Te=t=>{const r=Math.cos(n.ang),o=Math.sin(n.ang),s=Math.sin(t*Math.PI)*n.bend;return[n.sx+r*n.len*t-o*s,n.sy+o*n.len*t+r*s]},Ie=t=>{if(c.fresh){c.fresh=!1,i.on=!0,i.ax=c.px*m,i.ay=c.py*l,i.bx=c.x*m,i.by=c.y*l,i.r=4.5,c.px=c.x,c.py=c.y,n.on=!1;return}if(!(!x.current.mouse||t-c.last>2500)||(!n.on&&t>n.next&&(n.on=!0,n.t0=t,n.dur=500+Math.random()*500,n.sx=(.1+Math.random()*.8)*(m/l),n.sy=.1+Math.random()*.8,n.ang=Math.random()*Math.PI*2,n.len=.12+Math.random()*.16,n.bend=(Math.random()-.5)*.18,[n.px,n.py]=Te(0)),!n.on))return;const s=Math.min(1,(t-n.t0)/n.dur),[a,u]=Te(s);i.on=!0,i.ax=n.px*l,i.ay=n.py*l,i.bx=a*l,i.by=u*l,i.r=4.5,n.px=a,n.py=u,s>=1&&(n.on=!1,n.next=t+1400+Math.random()*1800)};let A=0,I=0,Q=0,ee=!0,te=!document.hidden;const ye=t=>{if(A=requestAnimationFrame(ye),t-I<ke-2)return;const r=Math.min(.1,(t-(I||t))/1e3);I=t;const o=x.current,s=P[o.pattern]??P.coral;for(let u=0;u<3;u++)F[u]+=(s[u]-F[u])*.04;if(!Z()){Y&&z();return}Ie(t),Q+=r*Ae*Math.max(0,o.speed)*(T?.7:1);let a=Math.floor(Q);Q-=a,a=Math.min(a,Ue),a===0&&i.on&&(a=1),a>0&&Ee(a),J()},re=()=>{!A&&ee&&te&&!W&&!Y&&(I=0,A=requestAnimationFrame(ye))},z=()=>{cancelAnimationFrame(A),A=0};le.appendChild(f),H.current=()=>{A||J()};const Se=new ResizeObserver(be);Se.observe(p);const we=new IntersectionObserver(([t])=>{ee=!!t?.isIntersecting,ee?re():z()});we.observe(p);const Me=()=>{te=!document.hidden,te?re():z()},Fe=t=>{t.preventDefault(),z()};return f.addEventListener("webglcontextlost",Fe),document.addEventListener("visibilitychange",Me),addEventListener("pointermove",Re,{passive:!0}),be(),re(),()=>{z(),H.current=null,Se.disconnect(),we.disconnect(),f.removeEventListener("webglcontextlost",Fe),document.removeEventListener("visibilitychange",Me),removeEventListener("pointermove",Re),w(h),w(M),e.deleteBuffer(ve),e.deleteVertexArray(de),he(),N(),f.remove()}},[O]),R.jsxs("div",{ref:ce,className:Pe,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",background:`radial-gradient(70% 60% at 50% 45%, color-mix(in oklab, ${v} 7%, transparent), transparent 70%), ${d}`,...Le},children:[R.jsx("div",{ref:ue,"aria-hidden":"true",style:{position:"absolute",inset:0}}),ie?R.jsx("div",{style:{position:"relative",height:"100%"},children:ie}):null]})}const je={background:"#111113",ink:"#ececed",pattern:"coral",scale:1,speed:1,relief:.6};function We(d){return R.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:R.jsx(qe,{...je,...d})})}function Ke(){return R.jsx("div",{className:"spimi-stage",children:R.jsx(We,{})})}export{Ke as default};
