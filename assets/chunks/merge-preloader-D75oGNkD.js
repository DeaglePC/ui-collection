import{r as v,j as g}from"./client-C42KW-Vk.js";import{s as Ce}from"./stage-i18n-CrbE8SK_.js";const Ge=`
.mgp{position:absolute;inset:0;z-index:20;overflow:hidden;container-type:size;background:var(--mgp-bg);transition:opacity .22s}
.mgp[data-fixed]{position:fixed;z-index:200}
.mgp[data-open]{background:transparent}
.mgp canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s ease-out}
.mgp[data-gl] canvas{opacity:1}
.mgp-n{position:absolute;left:0;right:0;top:calc(50% + 37cqmin);display:flex;justify-content:center;gap:10px;color:var(--mgp-fg);
  font:500 11px/1 ui-monospace,"SF Mono","Cascadia Mono",Consolas,monospace;letter-spacing:.16em;text-transform:uppercase;
  font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;transition:opacity .25s,transform .45s cubic-bezier(.3,0,.2,1)}
.mgp-n span{opacity:.55}
.mgp-n b{font-weight:500;min-width:4ch;text-align:right}
.mgp[data-out] .mgp-n{opacity:0;transform:translateY(6px)}
`,Ne="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",Ue=`precision highp float;
uniform vec2 uRes;
uniform float uPx, uTime, uCount, uCore, uK, uBevel, uWob, uHole, uHoleWob, uBgA, uRipple, uShadow;
uniform vec3 uDrops[8];
uniform vec3 uBg, uTint;

float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float smax(float a, float b, float k){ return -smin(-a, -b, k); }

// x: the real distance (edge, coverage); y: a fatter blend used only for shading,
// so pockets between merging drops bulge up like surface tension instead of sinking
// z: the local feature radius (distance-weighted), so a small drop domes as fully as the big one
vec3 field(vec2 p){
  float d = length(p) - uCore;
  float f = d;
  float kf = uK + .09;
  float w = exp(-max(d, -.05) * 40.);
  float ws = w, rs = w * uCore;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= uCount) break;
    vec3 c = uDrops[i];
    float di = length(p - c.xy) - c.z;
    d = smin(d, di, uK);
    f = smin(f, di, kf);
    w = exp(-max(di, -.05) * 40.) * step(.002, c.z);
    ws += w;
    rs += w * c.z;
  }
  // slow bulges around the centre, faded out at the middle where the angle is undefined
  float r = length(p);
  float a = atan(p.y, p.x);
  float wb = sin(3. * a + uTime * 1.7) * .55 + sin(5. * a - uTime * 2.3 + 1.3) * .3 + sin(2. * a + uTime * 1.1) * .4;
  vec2 o = vec2(d, f) + uWob * wb * r / (r + .06);
  if (uHole > 0.) {
    float hw = sin(3. * a - uTime * 3.1) * .6 + sin(5. * a + uTime * 4.3 + 2.) * .3 + sin(2. * a + 1.) * .5;
    float dh = r - uHole - uHoleWob * hw;
    o = vec2(smax(o.x, -dh, .05), smax(o.y, -dh, .05));
  }
  return vec3(o, rs / ws);
}

// a grey photo studio: dark floor, soft horizon, two softboxes and a strip light
float box(vec2 q, vec2 c, vec2 s, float soft){
  vec2 e = abs(q - c) - s;
  return 1. - smoothstep(-soft, soft, max(e.x, e.y));
}
vec3 env(vec3 r){
  float az = atan(r.x, r.z) + sin(uTime * .21) * .3;
  // horizon sits below eye level, so flat metal mirrors bright sky, not a hard split
  float el = asin(clamp(r.y, -1., 1.)) + .32;
  vec2 q = vec2(az, el);
  // bright studio sky over a dark floor, split by a crisp horizon
  float sky = mix(.55, 1., smoothstep(.0, 1.3, el));
  float floorv = .025 + .3 * smoothstep(-.3, -1.5, el) * (.6 + .4 * sin(az * 2. + 1.));
  float v = mix(floorv, sky, smoothstep(-.03, .03, el));
  v -= .12 * exp(-abs(el - .05) * 18.);
  // the darker studio wall behind the camera: domes get a soft centre-to-rim gradient
  v *= mix(.55, 1., smoothstep(.15, 1.25, length((q - vec2(.12, .42)) * vec2(.8, 1.))));
  // the backdrop behind the drop lights its rim
  v = mix(v, .7 + .2 * r.y, smoothstep(1.9, 2.8, abs(az)) * step(-.4, el));
  v += 2.8 * box(q, vec2(-.95, 1.1), vec2(.32, .2), .05);
  v += .9 * box(q, vec2(-.7, .7), vec2(.4, .2), .1);
  v += 1.4 * box(q, vec2(1.35, .25), vec2(.07, .6), .03);
  v += .5 * box(q, vec2(.2, -.55), vec2(1.1, .04), .05);
  v += 1.5 * box(q, vec2(.45, 1.12), vec2(.75, .05), .03);
  return vec3(v);
}

float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec2 p = (gl_FragCoord.xy - .5 * uRes) * uPx;
  vec3 fd = field(p);
  float d = fd.x;
  vec4 bg = vec4(uBg * uBgA, uBgA);
  // faint light the metal throws onto the backdrop
  bg.rgb += uTint * .05 * exp(-max(d, 0.) * 9.) * uBgA;

  float a = clamp(.5 - d / uPx, 0., 1.);
  vec3 col = vec3(0.);
  if (d < 2. * uPx) {
    float e = uPx * 1.5;
    vec2 fx1 = field(p + vec2(e, 0.)).xy, fx0 = field(p - vec2(e, 0.)).xy;
    vec2 fy1 = field(p + vec2(0., e)).xy, fy0 = field(p - vec2(0., e)).xy;
    vec2 gt = vec2(fx1.x - fx0.x, fy1.x - fy0.x);
    // smooth-min breaks |grad| = 1 inside the pockets it fills: treat those as interior too
    float pocket = smoothstep(.9, .55, length(gt) / (2. * e)) * smoothstep(0., .02, -d);
    vec2 g = mix(gt, vec2(fx1.y - fx0.y, fy1.y - fy0.y), pocket);
    g /= max(length(g), 1e-5);
    // quarter-circle profile: vertical wall at the edge, flat on top past the bevel
    float bev = uBevel > .05 ? uBevel : max(fd.z * .98, uBevel);
    float s = max(clamp(-d / bev, 0., 1.), clamp(-fd.y / (bev * 1.7 + .05), 0., 1.) * pocket);
    float q = 1. - s;
    vec3 n = vec3(g * q * .98, sqrt(max(1. - q * q * .96, 0.)));
    if (uRipple > 0.) {
      // slow, crossing swells on the flooded sheet
      vec2 rp = vec2(sin(p.x * 3.1 + p.y * 1.7 + uTime * 1.9) + .5 * sin(p.y * 5.3 - uTime * 2.4),
                     sin(p.y * 2.7 - p.x * 2.2 - uTime * 1.6) + .5 * sin(p.x * 4.7 + uTime * 2.2));
      n.xy += rp * uRipple * .075 * s;
      n = normalize(n);
    }
    vec3 v = vec3(0., 0., 1.);
    vec3 r = reflect(-v, n);
    vec3 c = env(r) * uTint;
    float f = pow(1. - n.z, 5.);
    // a touch of fresnel at the lip, a soft occlusion where the profile turns down
    c *= mix(1., .78, smoothstep(.55, .95, q));
    c += uTint * f * .6;
    vec3 L1 = normalize(vec3(-.45, .62, .64));
    vec3 L2 = normalize(vec3(.7, -.3, .65));
    c += pow(max(dot(n, normalize(L1 + v)), 0.), 140.) * 3.;
    c += pow(max(dot(n, normalize(L2 + v)), 0.), 70.) * .35;
    col = c / (1. + c * .35) * 1.12;
  }
  vec4 o = vec4(col, 1.) * a + bg * (1. - a);
  // once the backdrop is gone, the ring casts a soft shadow onto what it reveals
  if (uShadow > 0.) o.a = max(o.a, (1. - a) * uShadow * exp(-max(d, 0.) / .045));
  o.rgb += (hash(gl_FragCoord.xy) - .5) / 255.;
  gl_FragColor = vec4(min(o.rgb, vec3(o.a)), o.a);
}`,R=t=>Math.min(1,Math.max(0,t)),Q=(t,l,i)=>t+(l-t)*i,Qe=(t,l,i)=>{const m=R((i-t)/(l-t));return m*m*(3-2*m)},Ve=t=>1-(1-t)**5,Ye=t=>t*t,$e=t=>-(Math.cos(Math.PI*t)-1)/2,Xe=200,V=150,Je=860,O=Array.from({length:8},(t,l)=>{const i=m=>{const p=Math.sin((l+1)*127.1+m*311.7)*43758.5453;return p-Math.floor(p)};return{a:.2+i(1)*.1,b:.55+i(2)*.3,rot:i(3)*Math.PI,w:(.55+i(4)*.45)*(l%4===3?-1:1),jit:(i(5)-.5)*.6,r:.036+i(6)*.022,k:34+i(7)*30}});function Pe(t,l,i){if(!t)return i;t.fillStyle="#000",t.fillStyle=l;const m=String(t.fillStyle);if(m[0]==="#"){const T=parseInt(m.slice(1,7),16);return[(T>>16&255)/255,(T>>8&255)/255,(T&255)/255]}const p=m.match(/[\d.]+/g);return p?[+p[0]/255,+p[1]/255,+p[2]/255]:i}function Ze({progress:t,tasks:l,onReveal:i,onDone:m,minDuration:p=1600,timeout:T=1e4,label:D=Ce?"Loading":"正在加载",droplets:H=6,tint:G="#d6d6d6",viscosity:M=.5,background:w="#0b0b0c",fixed:N=!1,children:Fe,className:Be,style:je}){const se=v.useRef(null),[re,De]=v.useState(!1),P=v.useRef({progress:t,onReveal:i,onDone:m,minDuration:p,timeout:T,droplets:H,tint:G,viscosity:M,background:w}),Y=v.useRef({done:0,total:0,active:!1});v.useEffect(()=>{P.current={progress:t,onReveal:i,onDone:m,minDuration:p,timeout:T,droplets:H,tint:G,viscosity:M,background:w}}),v.useEffect(()=>{if(!l){Y.current={done:0,total:0,active:!1};return}const o={done:0,total:l.length,active:!0};Y.current=o;let c=!0;for(const $ of l)Promise.resolve($).catch(()=>{}).then(()=>{c&&o.done++});return()=>{c=!1}},[l]),v.useEffect(()=>{const o=se.current;if(!o)return;const c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),o.prepend(c);const $=o.querySelector(".mgp-n b"),Le=matchMedia("(prefers-reduced-motion: reduce)").matches,C=performance.now();let q=0,ie=!1,y=0,ce=-1;const We=()=>{const n=P.current;if(n.timeout>0&&performance.now()-C>n.timeout)return 1;if(typeof n.progress=="number")return R(n.progress);const h=Y.current;return h.active&&h.total?h.done/h.total:1},le=(n,h)=>{const s=R(Math.min(We(),(n-C)/P.current.minDuration));y=Math.max(y,y+(s-y)*(1-Math.exp(-h/.16))),s>=1&&y>.996&&(y=1);const k=Math.round(y*100);k!==ce&&(ce=k,$.textContent=`${k}%`,o.setAttribute("aria-valuenow",String(k)))},ue=()=>{ie||(ie=!0,P.current.onDone?.(),De(!0))};let F=o.clientWidth||1,B=o.clientHeight||1;const e=Le?null:c.getContext("webgl",{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!e){c.remove();let n=C;const h=s=>{const k=Math.min(.05,Math.max(0,(s-n)/1e3));if(n=s,le(s,k),y<1)return void(q=requestAnimationFrame(h));P.current.onReveal?.(),o.style.opacity="0",window.setTimeout(ue,240)};return q=requestAnimationFrame(h),()=>{cancelAnimationFrame(q),delete o.dataset.out,o.style.opacity=""}}const fe=(n,h)=>{const s=e.createShader(n);return e.shaderSource(s,h),e.compileShader(s),s},j=e.createProgram();e.attachShader(j,fe(e.VERTEX_SHADER,Ne)),e.attachShader(j,fe(e.FRAGMENT_SHADER,Ue)),e.linkProgram(j),e.useProgram(j);const de=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,de),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const u=n=>e.getUniformLocation(j,n),f={res:u("uRes"),px:u("uPx"),time:u("uTime"),count:u("uCount"),core:u("uCore"),k:u("uK"),bevel:u("uBevel"),wob:u("uWob"),hole:u("uHole"),holeWob:u("uHoleWob"),bgA:u("uBgA"),ripple:u("uRipple"),shadow:u("uShadow"),drops:u("uDrops"),bg:u("uBg"),tint:u("uTint")},he=document.createElement("canvas").getContext("2d");let me="",pe="",L=1;const ve=()=>{F=o.clientWidth||1,B=o.clientHeight||1,L=Math.min(2,window.devicePixelRatio||1),L=Math.min(L,Math.sqrt(32e5/(F*B))),c.width=Math.max(1,Math.round(F*L)),c.height=Math.max(1,Math.round(B*L)),e.viewport(0,0,c.width,c.height)};ve();const ge=new ResizeObserver(ve);ge.observe(o);let xe=!0;const be=new IntersectionObserver(([n])=>{xe=n.isIntersecting});be.observe(o);let d="load",W=C,we=C,ye=!1;const X=O.map(()=>({x:1,v:0})),Me=O.map(()=>0),x={x:0,v:0},U=new Float32Array(24),ke=n=>{q=requestAnimationFrame(ke);const h=Math.min(.05,Math.max(0,(n-we)/1e3));we=n;const s=P.current,k=R(s.viscosity),J=Math.max(3,Math.min(8,Math.round(s.droplets)||6)),Ie=Math.max(0,n-C)/1e3,Ae=Math.min(F,B),Z=Math.hypot(F,B)/2/Ae+.1;d==="load"&&(le(n,h),y>=1&&(d="gather",W=n,o.dataset.out=""));const I=n-W,_=$e(d==="load"?y:1),_e=d==="load"?1-_:0,Re=1/(.6+k*.9);for(let a=0;a<J;a++){const r=X[a],b=(d==="load"?O[a].k:260)*Re,A=2*.62*Math.sqrt(b);for(let E=0,S=h/4;E<4;E++)r.v+=(b*(_e-r.x)-A*r.v)*S,r.x+=r.v*S;Me[a]+=h*O[a].w*(1+1.6*_)*Re*1.4}let z=Q(.04,.085,_),ee=.03,Te=.002+.008*_,te=0,Se=0,qe=1,oe=0,ze=0;if(d==="gather"&&I>=Xe)d="swell",W=n;else if(d==="swell"||d==="hole"){const a=d==="swell"?I:I+99999,r=d==="swell"&&a<V?Math.sin(a/V*Math.PI)*.12:0;if(a>=V){const E=1.16*Math.sqrt(95);for(let S=0,K=h/4;S<4;S++)x.v+=(95*(1-x.x)-E*x.v)*K,x.x+=x.v*K}const b=Q(.085,Z,x.x*x.x*(2-Math.min(1,x.x)))*(1-r);z=Math.max(b,.06),ee=Math.max(.07,z*.85),Te=.008+Math.min(.03,Math.abs(x.v)*.006),oe=R(x.x)*.9,d==="swell"&&(x.x>=1&&I>V||I>900)&&(d="hole",W=n)}if(d==="hole"){ye||(ye=!0,o.dataset.open="",s.onReveal?.());const a=R((n-W)/Je),r=Math.min(F,B)/2/Ae+.06,b=Ve(R(a/.55)),A=Ye(R((a-.36)/.64));if(qe=0,te=1e-4+b*r+A*(Z+.3-r),Se=Math.min(te*.09,.012+.03*Math.sin(a*Math.PI)),z=Math.max(z,Z)+.45*A,ee=.08+.22*b,oe*=1-.6*b,ze=.5*(1-A),a>=1){cancelAnimationFrame(q),ue();return}}const Ke=Math.min(z,.085)*.84;for(let a=0;a<8;a++){const r=O[a],b=a/J*Math.PI*2+r.jit+Me[a],A=Math.cos(b)*r.a,E=Math.sin(b)*r.a*r.b,S=A*Math.cos(r.rot)-E*Math.sin(r.rot),K=A*Math.sin(r.rot)+E*Math.cos(r.rot),ae=Math.hypot(S,K)||1,ne=Math.max(0,Q(Ke,ae,X[a].x)),Ee=r.r*(.8+.2*R(X[a].x)),Oe=z-ne;U[a*3]=S/ae*ne,U[a*3+1]=K/ae*ne,U[a*3+2]=Ee*(1-Qe(0,Ee*1.4,Oe))}xe&&(s.tint!==me&&(me=s.tint,e.uniform3fv(f.tint,Pe(he,s.tint,[.84,.84,.84]))),s.background!==pe&&(pe=s.background,e.uniform3fv(f.bg,Pe(he,s.background,[.04,.04,.05]))),e.uniform2f(f.res,c.width,c.height),e.uniform1f(f.px,1/Math.min(c.width,c.height)),e.uniform1f(f.time,Ie),e.uniform1f(f.count,d==="hole"?0:J),e.uniform1f(f.core,z),e.uniform1f(f.k,Q(.05,.13,_)*(.45+k*1.3)+(d==="load"?0:.03)),e.uniform1f(f.bevel,ee),e.uniform1f(f.wob,Te),e.uniform1f(f.hole,te),e.uniform1f(f.holeWob,Se),e.uniform1f(f.bgA,qe),e.uniform1f(f.ripple,oe),e.uniform1f(f.shadow,ze),e.uniform3fv(f.drops,U),e.drawArrays(e.TRIANGLES,0,3),o.dataset.gl===void 0&&(o.dataset.gl=""))};return q=requestAnimationFrame(ke),()=>{cancelAnimationFrame(q),ge.disconnect(),be.disconnect(),e.deleteBuffer(de),e.deleteProgram(j),e.getExtension("WEBGL_lose_context")?.loseContext(),c.remove(),delete o.dataset.gl,delete o.dataset.out,delete o.dataset.open}},[]);const He=/^#?([0-9a-f]{6})$/i.test(w)?(()=>{const o=parseInt(w.replace("#",""),16);return .299*(o>>16)+.587*(o>>8&255)+.114*(o&255)>140?"#1a1a1c":"#e8e8ea"})():"#e8e8ea";return g.jsxs("div",{className:Be,style:{position:"relative",...je},"aria-busy":!re,children:[Fe,!re&&g.jsxs("div",{ref:se,className:"mgp","data-fixed":N?"":void 0,role:"progressbar","aria-label":D,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":0,style:{"--mgp-bg":w,"--mgp-fg":He},children:[g.jsx("style",{children:Ge}),g.jsxs("div",{className:"mgp-n","aria-hidden":"true",children:[g.jsx("span",{children:D}),g.jsx("b",{children:"0%"})]})]})]})}const et={label:Ce?"Loading":"正在加载",droplets:6,tint:"#d6d6d6",viscosity:.5,background:"#0b0b0c",minDuration:1600};function tt({on:t}){return g.jsxs("div",{"aria-hidden":"true",style:{position:"absolute",inset:0,overflow:"hidden",background:"#111113"},children:[g.jsx("div",{style:{position:"absolute",inset:"-10%",background:"radial-gradient(circle at 50% 50%, rgba(236,236,238,.9) 0, rgba(170,170,174,.55) 9%, rgba(60,60,64,.35) 26%, rgba(17,17,19,0) 52%),repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,.07) 0 1px, transparent 1px 34px)",transform:t?"scale(1)":"scale(1.22)",transition:t?"transform 1.8s cubic-bezier(.16,1,.3,1)":"none",willChange:"transform"}}),g.jsx("div",{style:{position:"absolute",inset:0,opacity:.18,mixBlendMode:"overlay",backgroundImage:`url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>")`}})]})}function ot(t){const[l,i]=v.useState(0),[m,p]=v.useState(0),[T,D]=v.useState(!1),H=v.useRef([]);v.useEffect(()=>{let M=0;const w=[];H.current=w;const N=()=>{M=Math.min(1,M+Math.random()*.12+(Math.random()<.2?.18:.02)),p(M),M<1&&w.push(window.setTimeout(N,160+Math.random()*320))};return w.push(window.setTimeout(N,600)),()=>w.forEach(clearTimeout)},[l]);const G=()=>{H.current.push(window.setTimeout(()=>{p(0),D(!1),i(M=>M+1)},1600))};return v.createElement(Ze,{...et,...t,key:l,progress:m,onReveal:()=>D(!0),onDone:G,style:{position:"absolute",inset:0,overflow:"hidden",background:"#111113"}},g.jsx(tt,{on:T}))}function rt(){return g.jsx("div",{className:"spimi-stage",children:g.jsx(ot,{})})}export{rt as default};
