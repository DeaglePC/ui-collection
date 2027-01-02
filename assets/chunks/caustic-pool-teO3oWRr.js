import{r as y,j as _}from"./client-C42KW-Vk.js";const O=8,Ue=4.2,Ce=.14,Ne=`
uniform float uTime;uniform vec4 uDrops[${O}];uniform vec2 uView;uniform float uCell;
vec2 wv(vec2 p,float an,float k,float f,float ph){
vec2 d=vec2(cos(an),sin(an));
float th=dot(d,p)*k+uTime*.62*sqrt(k)+ph;
return d*(f/k)*cos(th);}
vec2 waves(vec2 p){
return wv(p,.3,5.1,.38,0.)+wv(p,2.7,6.3,.36,1.7)+wv(p,5.1,7.4,.34,4.2)+wv(p,1.2,8.9,.3,2.9)
+wv(p,3.6,5.7,.34,5.6)+wv(p,6.0,10.6,.25,.8)+wv(p,4.4,4.3,.3,3.3)+wv(p,1.9,12.2,.2,6.1)
+wv(p,.9,17.3,.14,2.2)+wv(p,4.0,21.1,.11,4.9)+wv(p,2.2,26.4,.08,1.3);}
// drops: a packet of rings (x, y in box uv, age in s, strength)
vec2 rings(vec2 p){
vec2 g=vec2(0.);
for(int i=0;i<${O};i++){
vec4 dr=uDrops[i];
if(dr.w<=0.)continue;
vec2 v=p-(dr.xy-.5)*uView/uCell;
float r=length(v)+1e-4;
float x=r-dr.z*1.25;
float env=exp(-x*x*3.5);
// fades in, decays, spreads; the centre is held flat so the slope has no kink there
float s=dr.w*.026*exp(-dr.z*.7)*smoothstep(0.,.25,dr.z)*smoothstep(0.,.35,r)/sqrt(1.+r*1.4);
g+=v/r*s*env*(12.*cos(12.*x)-7.*x*sin(12.*x));}
return g;}
vec2 slope(vec2 p){return waves(p)+rings(p);}
`,Ie=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`,je=`precision highp float;
attribute vec2 a;
${Ne}
uniform vec2 uMargin;uniform vec2 uRes;uniform float uDepth;
varying vec2 vO;
void main(){
vec2 uv=mix(-uMargin,1.+uMargin,a);
vec2 p=(uv-.5)*uView/uCell;
vec2 q=p-uDepth*slope(p);
vO=uv*uRes;
gl_Position=vec4((q*uCell/uView+.5)*2.-1.,0.,1.);
}`,$e=`#extension GL_OES_standard_derivatives : enable
${Ie}
varying vec2 vO;
void main(){
vec2 dx=dFdx(vO),dy=dFdy(vO);
float a=abs(dx.x*dy.y-dx.y*dy.x);
gl_FragColor=vec4(vec3(min(a,40.)*${Ce.toFixed(3)}),1.);
}`,We="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",He=`#extension GL_OES_standard_derivatives : enable
${Ie}
${Ne}
uniform sampler2D uTex;uniform vec2 uRes;uniform vec3 uFloor;uniform vec3 uLight;uniform vec3 uGrout;
uniform float uTiles;uniform float uInt;
vec3 dens(vec2 uv){return texture2D(uTex,uv).rgb*${(1/Ce).toFixed(4)};}
void main(){
vec2 uv=gl_FragCoord.xy/uRes;
vec2 p=(uv-.5)*uView/uCell;
// the eye looks down through the same surface: the floor point it sees is shifted by the slope
vec2 rs=rings(p);
vec2 f=p+(waves(p)+rs)*.55;
vec2 fuv=f*uCell/uView+.5;
vec3 c=dens(fuv);
vec2 px=1.6/uRes;
vec3 glow=(dens(fuv+vec2(px.x,0.))+dens(fuv-vec2(px.x,0.))+dens(fuv+vec2(0.,px.y))+dens(fuv-vec2(0.,px.y))
+dens(fuv+px*2.)+dens(fuv-px*2.)+dens(fuv+vec2(px.x,-px.y)*2.)+dens(fuv+vec2(-px.x,px.y)*2.))*.125;
float grout=0.;
if(uTiles>.5){
vec2 tp=f*uCell/uTiles+.5;
vec2 d=abs(fract(tp)-.5);
vec2 w=fwidth(tp);
float lw=clamp(1.3/uTiles,.006,.08);
vec2 l=smoothstep(.5-lw-w,.5-lw+w,d);
grout=max(l.x,l.y);
}
vec3 alb=mix(uFloor,uGrout,grout);
// light on the floor: dim where rays spread, bright filaments where they focus
vec3 lit=clamp(c-.55,0.,8.);
vec3 core=pow(lit*.25,vec3(1.65));
vec3 halo=pow(clamp(glow-.7,0.,8.)*.16,vec3(1.6));
// a faint sheen where the ripples tilt the surface makes the rings readable
float sheen=pow(clamp(length(rs)*3.5,0.,1.),2.)*.28;
vec3 col=alb*(.82+.18*clamp(c,0.,2.))+uLight*uInt*((core*1.25+halo*.4+lit*.03)*(1.+grout*.6)+sheen);
float vig=smoothstep(1.35,.2,length((uv-.5)*vec2(uRes.x/uRes.y,1.)*.9));
col*=mix(.72,1.,vig);
col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
gl_FragColor=vec4(col,1.);
}`;function oe(i){let f=i.replace("#","");f.length===3&&(f=f.replace(/./g,M=>M+M));const g=parseInt(f.slice(0,6),16);return Number.isNaN(g)?[0,0,0]:[(g>>16&255)/255,(g>>8&255)/255,(g&255)/255]}function qe(){const i=navigator;return(i.hardwareConcurrency||8)<=4||(i.deviceMemory??8)<=4||!!i.connection?.saveData}const U=(i,f)=>typeof i=="number"&&Number.isFinite(i)?i:f;function ze({floor:i="#111113",light:f="#f4f4f5",intensity:g=1,scale:M=1,speed:ie=1,tiles:se=0,tileColor:ae="#28282d",dispersion:ce=.35,ripples:ue=!0,quality:G="auto",children:le,className:Se,style:Pe}){const fe=y.useRef(null),de=y.useRef(null),D=y.useRef({floor:i,light:f,intensity:g,scale:M,speed:ie,tiles:se,tileColor:ae,dispersion:ce,ripples:ue}),k=y.useRef(()=>{});return y.useEffect(()=>{D.current={floor:i,light:f,intensity:g,scale:M,speed:ie,tiles:se,tileColor:ae,dispersion:ce,ripples:ue},k.current()}),y.useEffect(()=>{const d=fe.current,ve=de.current;if(!d||!ve)return;const b=document.createElement("canvas");b.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const e=b.getContext("webgl",{antialias:!1,alpha:!1,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e||!e.getExtension("OES_standard_derivatives"))return;const Oe=!!e.getExtension("OES_element_index_uint"),me=[],pe=(r,t)=>{const n=e.createProgram();for(const[o,v]of[[e.VERTEX_SHADER,r],[e.FRAGMENT_SHADER,t]]){const c=e.createShader(o);e.shaderSource(c,v),e.compileShader(c),e.attachShader(n,c),me.push(c)}return e.bindAttribLocation(n,0,"a"),e.linkProgram(n),e.getProgramParameter(n,e.LINK_STATUS)?n:null},C=pe(je,$e),N=pe(We,He);if(!C||!N){e.getExtension("WEBGL_lose_context")?.loseContext();return}ve.appendChild(b);const he=(r,t)=>Object.fromEntries(t.map(n=>[n,e.getUniformLocation(r,n)])),xe=["uTime","uDrops","uView","uCell","uRes"],p=he(C,[...xe,"uMargin","uDepth"]),l=he(N,[...xe,"uTex","uFloor","uLight","uGrout","uTiles","uInt"]),X=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,X),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const V=e.createBuffer(),Y=e.createBuffer();let j=0,$=e.UNSIGNED_SHORT;e.enableVertexAttribArray(0);const L=e.createTexture();e.bindTexture(e.TEXTURE_2D,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const W=e.createFramebuffer(),I=matchMedia("(prefers-reduced-motion: reduce)").matches,S=G==="low"||G==="auto"&&qe(),Ge=S?.55:1,Ee=S?6e5:14e5,Re=S?150:Oe?420:255,ke=1e3/(S?24:40);let h=1,x=1,E=1,R=1,ge="";const Xe=(r,t)=>{const n=Math.max(48,Math.min(Re,Math.round(h*(1+2*r)/3))),o=Math.max(48,Math.min(Re,Math.round(x*(1+2*t)/3))),v=`${n}x${o}`;if(v===ge)return;ge=v;const c=new Float32Array((n+1)*(o+1)*2);let s=0;for(let m=0;m<=o;m++)for(let A=0;A<=n;A++)c[s++]=A/n,c[s++]=m/o;const w=(n+1)*(o+1)>65535,a=w?new Uint32Array(n*o*6):new Uint16Array(n*o*6);s=0;for(let m=0;m<o;m++)for(let A=0;A<n;A++){const re=m*(n+1)+A,Be=re+1,ne=re+n+1,Ye=ne+1;a[s++]=re,a[s++]=Be,a[s++]=ne,a[s++]=Be,a[s++]=Ye,a[s++]=ne}e.bindBuffer(e.ARRAY_BUFFER,V),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,Y),e.bufferData(e.ELEMENT_ARRAY_BUFFER,a,e.STATIC_DRAW),j=a.length,$=w?e.UNSIGNED_INT:e.UNSIGNED_SHORT},H=Array.from({length:O},()=>({x:0,y:0,t:-1e9,s:0})),q=new Float32Array(O*4),P=(r,t,n,o)=>{let v=0,c=1/0;H.forEach((s,u)=>{const w=(o-s.t)/1e3,a=w>Ue?0:s.s*Math.exp(-w*.85);a<c&&(c=a,v=u)}),H[v]={x:r,y:t,t:o,s:n}};let z=30,B=performance.now();const K=r=>{const t=D.current;z+=(r-B)/1e3*U(t.speed,1),B=r;const o=104*Math.max(.62,Math.min(1,Math.min(E,R)/700))*Math.max(.2,U(t.scale,1));H.forEach((u,w)=>{const a=(r-u.t)/1e3,m=t.ripples&&a>=0&&a<Ue;q.set([u.x,u.y,a,m?u.s:0],w*4)});const v=o*.9/E,c=o*.9/R;Xe(v,c),e.bindFramebuffer(e.FRAMEBUFFER,W),e.viewport(0,0,h,x),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(C),e.uniform1f(p.uTime,z),e.uniform4fv(p.uDrops,q),e.uniform2f(p.uView,E,R),e.uniform1f(p.uCell,o),e.uniform2f(p.uRes,h,x),e.uniform2f(p.uMargin,v,c),e.bindBuffer(e.ARRAY_BUFFER,V),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,Y),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);const s=Math.max(0,Math.min(2,U(t.dispersion,0)))*.07;if(s>.001)for(let u=0;u<3;u++)e.colorMask(u===0,u===1,u===2,!1),e.uniform1f(p.uDepth,1+(u-1)*s),e.drawElements(e.TRIANGLES,j,$,0);else e.colorMask(!0,!0,!0,!1),e.uniform1f(p.uDepth,1),e.drawElements(e.TRIANGLES,j,$,0);e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,h,x),e.useProgram(N),e.uniform1f(l.uTime,z),e.uniform4fv(l.uDrops,q),e.uniform2f(l.uView,E,R),e.uniform1f(l.uCell,o),e.uniform2f(l.uRes,h,x),e.uniform3fv(l.uFloor,oe(t.floor)),e.uniform3fv(l.uLight,oe(t.light)),e.uniform3fv(l.uGrout,oe(t.tileColor)),e.uniform1f(l.uTiles,Math.max(0,U(t.tiles,0))),e.uniform1f(l.uInt,Math.max(0,U(t.intensity,1))),e.uniform1i(l.uTex,0),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,L),e.bindBuffer(e.ARRAY_BUFFER,X),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.drawArrays(e.TRIANGLES,0,3)},Te=()=>{E=Math.max(1,d.clientWidth),R=Math.max(1,d.clientHeight);const r=Math.min(window.devicePixelRatio||1,2);let t=Ge*r;E*R*t*t>Ee&&(t=Math.sqrt(Ee/(E*R))),h=Math.max(1,Math.round(E*t)),x=Math.max(1,Math.round(R*t)),b.width=h,b.height=x,e.bindTexture(e.TEXTURE_2D,L),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,h,x,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,W),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),K(performance.now())};let Q=-1e9,T={x:0,y:0,t:-1e9};const we=r=>{const t=d.getBoundingClientRect();return{x:(r.clientX-t.left)/t.width,y:1-(r.clientY-t.top)/t.height,w:t.width,h:t.height}},Ae=r=>{if(!D.current.ripples||I)return;const t=we(r),n=performance.now();P(t.x,t.y,1,n),Q=n,T={x:t.x,y:t.y,t:n}},_e=r=>{if(!D.current.ripples||I)return;const t=we(r),n=performance.now();Q=n,T.t<0&&(T={x:t.x,y:t.y,t:n}),Math.hypot((t.x-T.x)*t.w,(t.y-T.y)*t.h)>70&&n-T.t>320&&(P(t.x,t.y,.6,n),T={x:t.x,y:t.y,t:n})};let be=performance.now()+1200;const Ve=r=>{!D.current.ripples||r<be||(be=r+1400+Math.random()*1600,!(r-Q<3e3)&&P(.14+Math.random()*.72,.16+Math.random()*.68,.55+Math.random()*.45,r))};if(!I){const r=performance.now();P(.64,.58,.9,r-400)}let F=0,Fe=0,J=!0,Z=!document.hidden;const ye=r=>{F=requestAnimationFrame(ye),!(r-Fe<ke)&&(Fe=r,Ve(r),K(r))},ee=()=>{!F&&J&&Z&&!I&&(B=performance.now(),F=requestAnimationFrame(ye))},te=()=>{cancelAnimationFrame(F),F=0};k.current=()=>{F||(B=performance.now(),K(B))};const Me=new ResizeObserver(Te);Me.observe(d);const De=new IntersectionObserver(([r])=>{J=!!r?.isIntersecting,J?ee():te()});De.observe(d);const Le=()=>{Z=!document.hidden,Z?ee():te()};return document.addEventListener("visibilitychange",Le),d.addEventListener("pointerdown",Ae),d.addEventListener("pointermove",_e,{passive:!0}),Te(),ee(),()=>{te(),k.current=()=>{},Me.disconnect(),De.disconnect(),document.removeEventListener("visibilitychange",Le),d.removeEventListener("pointerdown",Ae),d.removeEventListener("pointermove",_e),e.deleteBuffer(X),e.deleteBuffer(V),e.deleteBuffer(Y),e.deleteFramebuffer(W),e.deleteTexture(L),e.deleteProgram(C),e.deleteProgram(N),me.forEach(r=>e.deleteShader(r)),e.getExtension("WEBGL_lose_context")?.loseContext(),b.remove()}},[G]),_.jsxs("div",{ref:fe,className:Se,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",touchAction:"pan-y",background:`radial-gradient(70% 60% at 50% 45%, color-mix(in oklab, ${f} 7%, transparent), transparent 70%), ${i}`,...Pe},children:[_.jsx("div",{ref:de,"aria-hidden":"true",style:{position:"absolute",inset:0}}),le?_.jsx("div",{style:{position:"relative",height:"100%"},children:le}):null]})}const Ke={floor:"#111113",light:"#f4f4f5",intensity:1,scale:1,speed:1,tiles:72,tileColor:"#28282d",dispersion:.35,ripples:!0};function Qe(i){return _.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:_.jsx(ze,{...Ke,...i})})}function Ze(){return _.jsx("div",{className:"spimi-stage",children:_.jsx(Qe,{})})}export{Ze as default};
