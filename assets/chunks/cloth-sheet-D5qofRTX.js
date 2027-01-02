import{D as j}from"./dither-BenG4M7J.js";class U{static SP=7;static ITERS=8;static HZ=120;static G=1400;static F=900;constructor(o,{tint:p,opacity:v=[.8,.42],hem:t=!1}={}){this.canvas=o,this.hem=t,this.ownTint=!p,this.tint=p||[.27,.268,.264],this.fold=.6,this.opacity=v,this.gl=o.getContext("webgl2",{antialias:!0,premultipliedAlpha:!0,alpha:!0,depth:!0}),this.acc=0,this.gl&&this.#o()}get ok(){return!!this.gl}resize(o,p){this.dpr=Math.min(2,devicePixelRatio||1);const v=Math.round(o*this.dpr),t=Math.round(p*this.dpr);this.canvas.width!==v&&(this.canvas.width=v),this.canvas.height!==t&&(this.canvas.height=t),this.W=v/this.dpr,this.H=t/this.dpr,this.canvas.style.width=this.W+"px",this.canvas.style.height=this.H+"px"}build(o,p=0){const v=getComputedStyle(this.canvas);if(this.ownTint){const c=v.getPropertyValue("--fabric-cloth").trim().split(/\s+/).map(Number);c.length===3&&c.every(Number.isFinite)&&(this.tint=c.map(h=>h/255))}const t=parseFloat(v.getPropertyValue("--fabric-fold-shade"));this.fold=Number.isFinite(t)?t:.6;const e=U.SP,g=o.w,F=o.h,s=Math.max(2,Math.round(g/e)+1),l=Math.max(3,Math.round(F/e)+1),n=s*l,a=g/(s-1),d=F/(l-1),i={nx:s,ny:l,n,sx:a,sy:d,cw:g,ch:F,box:o,p:new Float32Array(3*n),q:new Float32Array(3*n),pp:new Float32Array(3*n),rp:new Float32Array(3*n),r:new Float32Array(2*n)};for(let c=0;c<l;c++)for(let h=0;h<s;h++){const u=c*s+h,y=o.x+h*a,r=o.y+c*d;i.r[2*u]=y,i.r[2*u+1]=r,i.p[3*u]=y+p,i.p[3*u+1]=r,i.p[3*u+2]=0}i.q.set(i.p),i.pp.set(i.p);const S=[],b=(c,h)=>Math.hypot(i.r[2*h]-i.r[2*c],i.r[2*h+1]-i.r[2*c+1]),x=(c,h,u)=>S.push(c,h,b(c,h),u);for(let c=0;c<l;c++)for(let h=0;h<s;h++){const u=c*s+h;h+1<s&&x(u,u+1,1),c+1<l&&x(u,u+s,1),h+1<s&&c+1<l&&x(u,u+s+1,.5),h>0&&c+1<l&&x(u,u+s-1,.5),h+2<s&&x(u,u+2,.12),c+2<l&&x(u,u+2*s,.12)}i.C=new Float32Array(S),i.ux=2*s-1,i.uy=2*l-1,i.U=new Float32Array(3*i.ux*i.uy),i.T=new Float32Array(3*i.ux*l),i.V=new Float32Array(9*i.ux*i.uy);const A=new Uint16Array((i.ux-1)*(i.uy-1)*6);let R=0;for(let c=0;c<i.uy-1;c++)for(let h=0;h<i.ux-1;h++){const u=c*i.ux+h,y=u+1,r=u+i.ux,f=r+1;A[R++]=u,A[R++]=y,A[R++]=r,A[R++]=y,A[R++]=f,A[R++]=r}return i.idx=A,i.icount=R,this.S=i,this.acc=0,i}step(o,p){const v=1/U.HZ;this.acc=Math.min(4*v,this.acc+o);const t=Math.floor(this.acc/v+1e-6);this.acc-=t*v;for(let e=0;e<t;e++)this.S.pp.set(this.S.p),this.#t(v,p)}#t(o,p){const v=this.S,{p:t,q:e,n:g,C:F}=v,s=U.G*o*o;for(let n=0;n<g;n++){const a=3*n,d=(t[a]-e[a])*.99,i=(t[a+1]-e[a+1])*.99,S=(t[a+2]-e[a+2])*.98;e[a]=t[a],e[a+1]=t[a+1],e[a+2]=t[a+2],t[a]+=d,t[a+1]+=i,t[a+2]+=S-s}const l=F.length/4;for(let n=0;n<U.ITERS;n++){for(let a=0;a<l;a++){const d=3*F[4*a],i=3*F[4*a+1],S=t[i]-t[d],b=t[i+1]-t[d+1],x=t[i+2]-t[d+2],A=Math.sqrt(S*S+b*b+x*x);if(A<1e-6)continue;const R=(A-F[4*a+2])/A*.5*F[4*a+3];t[d]+=S*R,t[d+1]+=b*R,t[d+2]+=x*R,t[i]-=S*R,t[i+1]-=b*R,t[i+2]-=x*R}for(const[a,d,i,S,b]of p){const x=3*a;t[x]+=(d-t[x])*b,t[x+1]+=(i-t[x+1])*b,t[x+2]+=(S-t[x+2])*b}for(let a=0;a<g;a++)t[3*a+2]<0&&(t[3*a+2]=0)}for(let n=0;n<g;n++){const a=3*n;t[a+2]<=.05&&(t[a]=e[a]+(t[a]-e[a])*.86,t[a+1]=e[a+1]+(t[a+1]-e[a+1])*.86)}}#o(){const o=this.gl,p=`#version 300 es
      in vec3 aP; in vec3 aN; in vec2 aUV; in float aS;
      uniform vec2 uCanvas;
      out vec3 vN; out vec2 vUV; out float vS;
      void main() {
        gl_Position = vec4(aP.x / uCanvas.x * 2.0 - 1.0, 1.0 - aP.y / uCanvas.y * 2.0, clamp(-aP.z / 400.0, -1.0, 1.0), 1.0);
        vN = aN; vUV = aUV; vS = aS;
      }`,v=`#version 300 es
      precision highp float;
      in vec3 vN; in vec2 vUV; in float vS;
      uniform float uAlpha; uniform float uCell; uniform vec2 uSize; uniform vec3 uTint; uniform float uFold; uniform vec2 uCover; uniform float uHem; uniform float uRound;
      uniform vec4 uClip; uniform float uRad; uniform float uClipOn; uniform float uDpr; uniform float uCssH;
      out vec4 o;
      ${j.GLSL}
      void main() {
        // kept inside a rounded box when asked (a row, a button)
        float inside = 1.0;
        if (uClipOn > 0.5) {
          vec2 pc = vec2(gl_FragCoord.x / uDpr, uCssH - gl_FragCoord.y / uDpr);
          vec2 hs = uClip.zw * 0.5, q = abs(pc - (uClip.xy + hs)) - (hs - uRad);
          float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRad;
          inside = clamp(0.5 - sd, 0.0, 1.0);
          if (inside <= 0.0) discard;
        }
        // the sheet's own corners can be rounded (so it stays rounded however it moves)
        if (uRound > 0.0) {
          vec2 hs = uSize * 0.5, q = abs(vUV - hs) - (hs - uRound);
          float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRound;
          float w = fwidth(sd) + 0.001;
          inside *= clamp(0.5 - sd / w, 0.0, 1.0);
          if (inside <= 0.0) discard;
        }
        vec3 n = normalize(vN);
        if (!gl_FrontFacing) n = -n;
        // the knit: rows of little loops, each row offset by half a loop
        vec2 k = vUV / vec2(3.4, 3.0);
        k.x += 0.5 * mod(floor(k.y), 2.0);
        vec2 f = fract(k) - 0.5;
        float d = length(f * vec2(1.0, 1.3));
        float aa = fwidth(d) + 0.02;
        float hole = 1.0 - smoothstep(0.27 - aa, 0.27 + aa, d);
        hole *= clamp(2.2 - length(fwidth(k)) * 3.0, 0.0, 1.0);
        float a = mix(uCover.x, uCover.y, hole);
        float cz = max(abs(n.z), 0.22);
        a = 1.0 - pow(1.0 - a, 1.0 / cz);
        a *= 1.0 - 0.3 * clamp(vS * 6.0, 0.0, 1.0);
        // light: dithered fold shade, a satin sheen
        vec3 K = normalize(vec3(-0.45, -0.6, 1.0));
        float lit = dot(n, K) / K.z;
        float dark = clamp((1.0 - lit) * 2.0 - 0.03, 0.0, 1.0);
        float lite = clamp((lit - 1.0) * 2.2 - 0.02, 0.0, 1.0);
        float b = bayer4(gl_FragCoord.xy / uCell) + 1.0 / 32.0;
        float qd = (floor(dark * 4.0) + step(b, fract(dark * 4.0))) / 4.0;
        float ql = (floor(lite * 3.0) + step(b, fract(lite * 3.0))) / 3.0;
        vec3 H = normalize(K + vec3(0.0, 0.0, 1.0));
        float sheen = max(0.0, pow(max(dot(n, H), 0.0), 16.0) - pow(H.z, 16.0) * 0.85);
        // the hem: a turned-over edge, denser and a touch lighter
        vec2 e = min(vUV, uSize - vUV);
        float hem = (1.0 - smoothstep(2.0, 3.2, min(e.x, e.y))) * uHem;
        a = mix(a, 0.96, hem);
        vec3 rgb = uTint * (1.0 - qd * uFold) + vec3(ql * 0.1 + sheen * 0.3) + uTint * 0.13 * (1.0 - hole) + vec3(0.05) * hem;
        o = vec4(rgb * a, a) * uAlpha * inside;
      }`,t=(F,s)=>{const l=o.createShader(F);if(o.shaderSource(l,s),o.compileShader(l),!o.getShaderParameter(l,o.COMPILE_STATUS))throw new Error(o.getShaderInfoLog(l));return l},e=o.createProgram();o.attachShader(e,t(o.VERTEX_SHADER,p)),o.attachShader(e,t(o.FRAGMENT_SHADER,v)),o.linkProgram(e),o.useProgram(e),this.prog=e,this.u={};for(const F of["uCanvas","uAlpha","uCell","uSize","uTint","uFold","uCover","uHem","uRound","uClip","uRad","uClipOn","uDpr","uCssH"])this.u[F]=o.getUniformLocation(e,F);this.vbo=o.createBuffer(),this.ibo=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,this.vbo);const g=(F,s,l)=>{const n=o.getAttribLocation(e,F);o.enableVertexAttribArray(n),o.vertexAttribPointer(n,s,o.FLOAT,!1,36,l*4)};g("aP",3,0),g("aN",3,3),g("aUV",2,6),g("aS",1,8),o.frontFace(o.CW),o.enable(o.DEPTH_TEST),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA)}clear(){const o=this.gl;o&&(o.viewport(0,0,this.canvas.width,this.canvas.height),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT))}static#a(o,p,v,t){return(-o+9*p+9*v-t)/16}draw({alpha:o=1,clip:p=null,round:v=0}={}){const t=this.gl,e=this.S;if(!t||!e)return;const{nx:g,ny:F,ux:s,uy:l,U:n,T:a,V:d,rp:i}=e,S=Math.min(1,this.acc*U.HZ);for(let r=0;r<i.length;r++)i[r]=e.pp[r]+(e.p[r]-e.pp[r])*S;const b=i,x=U.#a;for(let r=0;r<F;r++)for(let f=0;f<s;f++){const C=3*(r*s+f);for(let m=0;m<3;m++){if(f%2===0){a[C+m]=b[3*(r*g+f/2)+m];continue}const w=(f-1)/2,M=Math.max(0,w-1),E=w+1,T=Math.min(g-1,E+1);a[C+m]=x(b[3*(r*g+M)+m],b[3*(r*g+w)+m],b[3*(r*g+E)+m],b[3*(r*g+T)+m])}}for(let r=0;r<l;r++)for(let f=0;f<s;f++){const C=3*(r*s+f);for(let m=0;m<3;m++){if(r%2===0){n[C+m]=a[3*(r/2*s+f)+m];continue}const w=(r-1)/2,M=Math.max(0,w-1),E=w+1,T=Math.min(F-1,E+1);n[C+m]=x(a[3*(M*s+f)+m],a[3*(w*s+f)+m],a[3*(E*s+f)+m],a[3*(T*s+f)+m])}}const A=U.F,R=e.box.x+e.box.w/2,c=e.box.y+e.box.h/2,h=e.sx/2,u=e.sy/2;for(let r=0;r<l;r++)for(let f=0;f<s;f++){const C=r*s+f,m=3*C,w=9*C,M=3*(r*s+Math.max(0,f-1)),E=3*(r*s+Math.min(s-1,f+1)),T=3*(Math.max(0,r-1)*s+f),_=3*(Math.min(l-1,r+1)*s+f),H=n[E]-n[M],N=n[E+1]-n[M+1],P=n[E+2]-n[M+2],z=n[_]-n[T],B=n[_+1]-n[T+1],L=n[_+2]-n[T+2],q=n[m],V=n[m+1],k=n[m+2],D=A/(A-k);d[w]=R+(q-R)*D,d[w+1]=c+(V-c)*D,d[w+2]=k,d[w+3]=N*L-P*B,d[w+4]=P*z-H*L,d[w+5]=H*B-N*z,d[w+6]=f*h,d[w+7]=r*u;const I=Math.hypot(H,N,P)/((E-M)/3*h),O=Math.hypot(z,B,L)/((_-T)/3/s*u);d[w+8]=Math.max(0,I-1)+Math.max(0,O-1)}t.viewport(0,0,this.canvas.width,this.canvas.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(this.prog),t.bindBuffer(t.ARRAY_BUFFER,this.vbo),this.vS!==e&&(t.bufferData(t.ARRAY_BUFFER,d.byteLength,t.DYNAMIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.ibo),t.bufferData(t.ELEMENT_ARRAY_BUFFER,e.idx,t.STATIC_DRAW),this.vS=e),t.bufferSubData(t.ARRAY_BUFFER,0,d),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.ibo);const y=this.u;t.uniform2f(y.uCanvas,this.W,this.H),t.uniform1f(y.uAlpha,o),t.uniform1f(y.uCell,2*this.dpr),t.uniform2f(y.uSize,e.cw,e.ch),t.uniform3f(y.uTint,...this.tint),t.uniform1f(y.uFold,this.fold),t.uniform2f(y.uCover,...this.opacity),t.uniform1f(y.uHem,this.hem?1:0),t.uniform1f(y.uRound,v),t.uniform1f(y.uClipOn,p?1:0),p&&(t.uniform4f(y.uClip,p.x,p.y,p.w,p.h),t.uniform1f(y.uRad,p.r||0)),t.uniform1f(y.uDpr,this.dpr),t.uniform1f(y.uCssH,this.H),t.depthFunc(t.LESS),t.depthMask(!0),t.colorMask(!1,!1,!1,!1),t.drawElements(t.TRIANGLES,e.icount,t.UNSIGNED_SHORT,0),t.depthFunc(t.LEQUAL),t.depthMask(!1),t.colorMask(!0,!0,!0,!0),t.drawElements(t.TRIANGLES,e.icount,t.UNSIGNED_SHORT,0)}}export{U as C};
