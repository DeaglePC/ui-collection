import{r as A,j as _}from"./client-C42KW-Vk.js";import{s as Ce}from"./stage-i18n-CrbE8SK_.js";const Oe=`
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`,je=`
precision highp float;
varying vec2 uv;
uniform sampler2D tex;
uniform sampler2D grid;
uniform vec2 size;     // canvas, css px
uniform vec2 span;     // the grid's extent, css px (whole cells, >= size)
uniform float maxShift;
uniform float split;
uniform vec4 fit;      // canvas uv -> image uv (cover)
vec3 tap(vec2 cu) {
  return texture2D(tex, clamp(fit.xy + cu * fit.zw, vec2(0.001), vec2(0.999))).rgb;
}
void main() {
  vec2 g = (texture2D(grid, uv * size / span).rg * 255.0 - 128.0) / 127.0 * maxShift / size;
  gl_FragColor = vec4(
    tap(uv - g * (1.0 + split)).r,
    tap(uv - g).g,
    tap(uv - g * (1.0 - split)).b,
    1.0);
}`,ze=d=>/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(d);function He({src:d,video:Ae,alt:ee="",cell:T=24,maxShift:C=100,reach:O=5,dragGain:j=2.6,pokeStrength:z=55,relax:H=.93,split:W=.1,idle:te=!1,className:_e,style:Se}){const re=A.useRef(null),[Ue,De]=A.useState(!1),G=Ae??ze(d),h=A.useRef({maxShift:C,reach:O,dragGain:j,pokeStrength:z,relax:H,split:W}),Y=A.useRef(null);return A.useEffect(()=>{h.current={maxShift:C,reach:O,dragGain:j,pokeStrength:z,relax:H,split:W},Y.current?.()},[C,O,j,z,H,W]),A.useEffect(()=>{const l=re.current;if(!l)return;const p=document.createElement("canvas");p.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const e=p.getContext("webgl",{antialias:!1,depth:!1,alpha:!1,premultipliedAlpha:!1});if(!e){De(!0);return}l.appendChild(p);const Ne=matchMedia("(prefers-reduced-motion: reduce)").matches,ie=(t,r)=>{const i=e.createShader(t);if(e.shaderSource(i,r),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS))throw new Error(`[block-drag] ${e.getShaderInfoLog(i)}`);return i},ne=ie(e.VERTEX_SHADER,Oe),oe=ie(e.FRAGMENT_SHADER,je),y=e.createProgram();e.attachShader(y,ne),e.attachShader(y,oe),e.linkProgram(y),e.useProgram(y);const ae=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,ae),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const se=e.getAttribLocation(y,"p");e.enableVertexAttribArray(se),e.vertexAttribPointer(se,2,e.FLOAT,!1,0,0);const R=t=>e.getUniformLocation(y,t);e.uniform1i(R("tex"),0),e.uniform1i(R("grid"),1);const ce=R("maxShift"),le=R("split");e.uniform1f(ce,h.current.maxShift),e.uniform1f(le,h.current.split);const Le=R("size"),Xe=R("span"),Pe=R("fit"),ue=(t,r)=>{const i=e.createTexture();return e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),i},fe=ue(0,e.LINEAR),V=ue(1,e.NEAREST);let b=1,M=1,m=1,g=1,x=new Float32Array(2),S=new Uint8Array(4),U=!1,v=!0,a=null,D=0,N=0,L=!1;const de=()=>{a&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,fe),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,a))},q=()=>{if(!D||!N)return;const t=Math.max(b/D,M/N),r=b/(D*t),i=M/(N*t);e.uniform4f(Pe,(1-r)/2,(1-i)/2,r,i)};if(G){const t=document.createElement("video");t.crossOrigin="anonymous",t.muted=!0,t.loop=!0,t.playsInline=!0,t.autoplay=!0,t.src=d,t.addEventListener("loadeddata",()=>{D=t.videoWidth,N=t.videoHeight,L=!0,q(),v=!0}),t.play().catch(()=>{}),a=t}else{const t=new Image;t.crossOrigin="anonymous",t.decoding="async",t.onload=()=>{D=t.naturalWidth,N=t.naturalHeight,de(),L=!0,q(),v=!0},t.src=d,a=t}const he=()=>{const t=l.getBoundingClientRect();b=Math.max(1,t.width),M=Math.max(1,t.height);const r=Math.min(2,devicePixelRatio||1);p.width=Math.round(b*r),p.height=Math.round(M*r),e.viewport(0,0,p.width,p.height),m=Math.ceil(b/T),g=Math.ceil(M/T),x=new Float32Array(m*g*2),S=new Uint8Array(m*g*4).fill(128),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,V),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,m,g,0,e.RGBA,e.UNSIGNED_BYTE,S),e.uniform2f(Le,b,M),e.uniform2f(Xe,m*T,g*T),q(),U=!1,v=!0};he();const me=(t,r,i)=>{const{reach:o,maxShift:u}=h.current,n=t/T-.5,s=r/T-.5,c=Math.ceil(o);for(let E=Math.max(0,Math.floor(s)-c);E<=Math.min(g-1,Math.ceil(s)+c);E++)for(let F=Math.max(0,Math.floor(n)-c);F<=Math.min(m-1,Math.ceil(n)+c);F++){const Me=Math.hypot(F-n,E-s);if(Me>=o)continue;const Ie=(1-Me/o)**2,[ke,Be]=i(F-n,E-s,Ie),B=(E*m+F)*2;let K=x[B]+ke,Q=x[B+1]+Be;const Z=Math.hypot(K,Q);Z>u&&(K*=u/Z,Q*=u/Z),x[B]=K,x[B+1]=Q}U=!0},xe=(t,r,i,o)=>{const u=Math.hypot(i,o);if(!u||u>400)return;const n=h.current.dragGain;me(t,r,(s,c,E)=>[i*E*n,o*E*n])},pe=(t,r,i)=>{const o=h.current.pokeStrength*i;me(t,r,(u,n,s)=>{const c=Math.hypot(u,n)||1;return[u/c*s*o,n/c*s*o]})},Fe=t=>{if(!U)return;const{relax:r,maxShift:i}=h.current,o=Math.pow(r,t*60);let u=!1;for(let n=0;n<m*g;n++){let s=x[n*2]*o,c=x[n*2+1]*o;Math.abs(s)<.05&&Math.abs(c)<.05?s=c=0:u=!0,x[n*2]=s,x[n*2+1]=c,S[n*4]=Math.max(1,Math.min(255,Math.round(128+s/i*127))),S[n*4+1]=Math.max(1,Math.min(255,Math.round(128+c/i*127)))}e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,V),e.texSubImage2D(e.TEXTURE_2D,0,0,0,m,g,e.RGBA,e.UNSIGNED_BYTE,S),U=u,v=!0};let I=NaN,$=NaN,J=-1e9;const ge=t=>{const r=l.getBoundingClientRect();return[t.clientX-r.left,t.clientY-r.top]},ve=t=>{const[r,i]=ge(t);Number.isNaN(I)||xe(r,i,t.clientX-I,t.clientY-$),I=t.clientX,$=t.clientY,J=performance.now(),w()},Ee=()=>{I=$=NaN},Te=t=>{const[r,i]=ge(t);pe(r,i,1),J=performance.now(),w()};l.addEventListener("pointermove",ve),l.addEventListener("pointerleave",Ee),l.addEventListener("pointerdown",Te);const f={on:te&&!Ne,x:NaN,y:NaN,nextPoke:0},Ge=t=>{if(!f.on||t-J<2500){f.x=NaN;return}const r=t/1e3,i=b*(.5+.34*Math.sin(r*.9)+.06*Math.sin(r*2.3)),o=M*(.5+.3*Math.sin(r*1.55+.6));Number.isNaN(f.x)||xe(i,o,i-f.x,o-f.y),f.x=i,f.y=o,t>f.nextPoke&&(f.nextPoke&&pe(i,o,.9),f.nextPoke=t+1800+Math.random()*1400)};let X=0,k=0,P=!0;const ye=t=>{X=0;const r=k?Math.min(.05,(t-k)/1e3):1/60;k=t,Ge(t),Fe(r),G&&L&&(de(),v=!0),L&&v&&(e.drawArrays(e.TRIANGLE_STRIP,0,4),v=!1),P&&(U||G||f.on||!L)?X=requestAnimationFrame(ye):k=0},w=()=>{!X&&P&&(X=requestAnimationFrame(ye))};w(),Y.current=()=>{e.uniform1f(ce,h.current.maxShift),e.uniform1f(le,h.current.split),v=!0,w()};const Re=new ResizeObserver(()=>{he(),w()});Re.observe(l);const be=new IntersectionObserver(([t])=>{P=t.isIntersecting,a instanceof HTMLVideoElement&&(P?a.play().catch(()=>{}):a.pause()),P&&w()});return be.observe(l),()=>{Y.current=null,cancelAnimationFrame(X),Re.disconnect(),be.disconnect(),l.removeEventListener("pointermove",ve),l.removeEventListener("pointerleave",Ee),l.removeEventListener("pointerdown",Te),a instanceof HTMLVideoElement?(a.pause(),a.removeAttribute("src"),a.load()):a&&(a.onload=null),e.deleteTexture(fe),e.deleteTexture(V),e.deleteBuffer(ae),e.deleteProgram(y),e.deleteShader(ne),e.deleteShader(oe),e.getExtension("WEBGL_lose_context")?.loseContext(),p.remove()}},[d,G,T,te]),_.jsx("div",{ref:re,className:_e,role:ee?"img":void 0,"aria-label":ee||void 0,style:{position:"relative",overflow:"hidden",touchAction:"pan-y",...Se},children:Ue&&_.jsx("img",{src:d,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})})}const We=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c20"/><stop offset="1" stop-color="#0b0b0d"/></linearGradient>
<radialGradient id="orb" cx="0.38" cy="0.34" r="0.75"><stop offset="0" stop-color="#6f86ff"/><stop offset="0.45" stop-color="#1539ff"/><stop offset="1" stop-color="#050c40"/></radialGradient>
<pattern id="st" width="1600" height="14" patternUnits="userSpaceOnUse"><rect width="1600" height="6" fill="#d9d9d9"/></pattern>
<pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="2.2" fill="#5a5a60"/></pattern>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.16 0"/></filter>
</defs>
<rect width="1600" height="1000" fill="url(#bg)"/>
<rect width="1600" height="1000" fill="url(#dots)"/>
<rect x="0" y="640" width="1600" height="168" fill="url(#st)"/>
<g fill="none" stroke="#8a8a90" stroke-width="3">
<circle cx="800" cy="480" r="300"/><circle cx="800" cy="480" r="350"/><circle cx="800" cy="480" r="400"/>
</g>
<circle cx="800" cy="480" r="250" fill="url(#orb)"/>
<rect x="1130" y="190" width="210" height="210" fill="#e9e9ec"/>
<rect x="1162" y="222" width="146" height="146" fill="#0b0b0d"/>
<circle cx="330" cy="300" r="74" fill="#fe8500"/>
<rect x="210" y="820" width="420" height="34" fill="#e9e9ec"/>
<rect x="1040" y="860" width="300" height="18" fill="#fe8500"/>
<rect width="1600" height="1000" filter="url(#grain)"/>
</svg>`,we=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(We)}`,Ye={src:we,alt:Ce?"Abstract shapes that shift in blocks under the pointer":"指针下随色块移动的抽象图形",idle:!0,cell:24,maxShift:100,split:.1,relax:.93,pokeStrength:55};function Ve(d){return _.jsx("div",{style:{position:"absolute",inset:0,background:"#111113"},children:_.jsx(He,{...Ye,...d,src:d.src||we,style:{position:"absolute",inset:0,cursor:"crosshair"}})})}function Je(){return _.jsx("div",{className:"spimi-stage",children:_.jsx(Ve,{})})}export{Je as default};
