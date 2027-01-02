import{r as A,j as v}from"./client-C42KW-Vk.js";import{m as L}from"./mount-DhmKjmZm.js";const T=[1.3575,1.36,1.3625],q=R([-.45,-.55,.7]),D=R([-.5,-.62,.62]),N=R([-.08,-.62,.78]),z=R([.84,.42,.26]),C=150,E=.4,M=.52;function R(x){const t=Math.hypot(...x);return x.map(e=>e/t)}const _=(x,t,e)=>Math.min(e,Math.max(t,x)),F=`#version 300 es
in vec2 a;
uniform vec4 u_box;     // the quad: x, y, w, h in css px
uniform vec2 u_size;    // the root, css px
out vec2 v_p;
void main() {
  v_p = u_box.xy + a * u_box.zw;
  gl_Position = vec4(v_p / u_size * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`,U=`#version 300 es
precision highp float;
in vec2 v_p;
out vec4 o;
uniform sampler2D u_page;   // the text's coverage, drawn white on black
uniform vec2 u_size;        // css px
uniform float u_fade;       // px the text fades over at the top and bottom
uniform vec3 u_c;           // the ball's centre (x, y down the page, z up off it = radius)
uniform float u_r;
uniform vec3 u_L;           // towards the lamp that casts the shadow, from the ball
uniform vec3 u_mid;         // the middle of the page (css px; z 0)
uniform vec3 u_win, u_bulb, u_strip;   // where the room's lamps are (css px, z up off the page)
uniform vec3 u_bg, u_ink, u_lens;   // the table, its text, the text seen through the glass (linear)
uniform float u_lt;         // 1 on a light page
uniform float u_px;         // css px per device pixel
uniform float u_a;          // opacity (fades in)

float ink(vec2 p) {
  float on = step(0.0, p.x) * step(0.0, p.y) * step(p.x, u_size.x) * step(p.y, u_size.y);
  float f = clamp(p.y / u_fade, 0.0, 1.0) * clamp((u_size.y - p.y) / u_fade, 0.0, 1.0);
  return texture(u_page, p / u_size).r * on * f;
}

// where a ray from the glass lands on the table (rays going up land nowhere)
vec2 land(vec3 p, vec3 d) { return p.xy + d.xy * (p.z / max(-d.z, 1e-3)); }

float rbox(vec2 q, vec2 b, float r) { return length(max(abs(q) - b + r, 0.0)) - r; }

// a flat lamp at c, facing the middle of the page: where the ray p + d·t meets it, in its own px (z: 1 if it does)
vec3 panel(vec3 c, vec3 p, vec3 d) {
  vec3 n = normalize(u_mid - c);
  float dn = dot(d, n);
  float t = dot(c - p, n) / min(dn, -1e-4);
  vec3 h = p + d * t, U = normalize(cross(n, vec3(0.0, 0.0, 1.0))), V = cross(U, n);
  return vec3(dot(h - c, U), dot(h - c, V), step(dn, -1e-4) * step(0.0, t));
}

// The room the ball reflects, seen from p on the glass along d: dark (bright on a light page), with lamps at
// real places in it (a window up to the left, a bare bulb, a strip low on the right). They're near enough
// that where the ball is changes where they land on it: roll it and its highlights slide over the glass.
vec3 env(vec3 p, vec3 d) {
  float up = smoothstep(-0.1, 1.0, d.z);
  vec3 c = mix(mix(vec3(0.004), vec3(0.022), up), mix(vec3(0.42), vec3(0.9), up), u_lt);
  // a window of four panes: its bars show in the reflection, as a real window's do
  vec3 w = panel(u_win, p, d);
  vec2 q = w.xy / length(u_win - u_mid);
  float kb = rbox(q, vec2(0.3, 0.2), 0.05);
  float bars = smoothstep(0.012, 0.022, abs(q.x)) * smoothstep(0.012, 0.022, abs(q.y));
  float key = (1.0 - smoothstep(-0.02, 0.02, kb)) * bars * w.z;
  c += vec3(1.0, 0.985, 0.96) * (key * mix(30.0, 10.0, u_lt) + exp(-max(kb, 0.0) * 7.0) * w.z * mix(0.45, 0.15, u_lt));
  // a bare bulb off to one side: a hard pin-point glint
  float b = dot(d, normalize(u_bulb - p));
  c += vec3(1.0, 0.97, 0.92) * (smoothstep(0.99955, 0.99992, b) * 60.0 + smoothstep(0.985, 1.0, b) * mix(1.2, 0.3, u_lt));
  // a tall strip light low on the right
  vec3 sp = panel(u_strip, p, d);
  vec2 sq = sp.xy / length(u_strip - u_mid);
  float strip = (1.0 - smoothstep(-0.02, 0.03, rbox(sq, vec2(0.035, 0.5), 0.035))) * sp.z;
  c += vec3(0.88, 0.92, 1.0) * strip * mix(9.0, 1.5, u_lt);
  return c;
}

// the table in the ball's shadow: x how dark, y the caustic it focuses
vec2 shade(vec2 p) {
  vec3 d = u_c - vec3(p, 0.0);
  float t = dot(d, u_L);
  float m = length(d - u_L * t) / u_r;
  float soft = 0.05 + 0.1 * t / u_r;
  float occ = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, m)) * step(0.0, t);
  float f = ${(T[1]/(2*(T[1]-1))).toFixed(3)} * u_r;                                // a ball lens's focus, from its centre
  float spread = max(0.2, abs(t - f) / f + 0.08);
  float caus = occ * exp(-(m * m) / (spread * spread)) / (spread * spread);
  float rr = length(p - u_c.xy) / u_r;
  float ao = 0.55 * exp(-max(rr - 0.92, 0.0) * 7.0);   // dark where it sits
  // (where it focuses the light, the shadow isn't dark at all)
  return vec2(max(occ * mix(0.5, 0.16, u_lt) * (1.0 - clamp(caus * 0.12, 0.0, 1.0)), ao * mix(0.8, 0.3, u_lt)), caus);
}

vec3 tone(vec3 c) {   // highlights roll off; the rest is left alone
  vec3 k = 0.82 + 0.18 * (1.0 - exp(-(c - 0.82) / 0.18));
  return mix(c, k, step(0.82, c));
}

void main() {
  vec2 p = v_p;
  vec3 C = u_c;
  float R = u_r;
  vec2 dp = p - C.xy;
  float r = length(dp);

  // ---- the table round the ball: its shadow, and the light it focuses
  vec2 sh = shade(p);
  float ca = clamp(sh.y * mix(0.03, 0.0, u_lt), 0.0, 0.42);
  float dark = sh.x;
  vec4 under = vec4(vec3(1.0, 0.96, 0.88) * ca, 1.0 - (1.0 - dark) * (1.0 - ca));

  // ---- the ball
  // (worked out for every pixel of the quad, so the texture lookups stay in uniform control flow)
  float cover = clamp((R - r) / u_px + 0.5, 0.0, 1.0);
  vec4 ball;
  {
    vec2 rp = dp * min(1.0, (R - 0.02) / max(r, 1e-4));
    vec3 P = vec3(C.xy + rp, C.z + sqrt(max(R * R - dot(rp, rp), 0.0)));
    vec3 N = (P - C) / R;
    vec3 I = vec3(0.0, 0.0, -1.0);
    float F = 0.04 + 0.96 * pow(1.0 - clamp(N.z, 0.0, 1.0), 5.0);

    // reflected: the room, or (low on the ball) the table round it
    vec3 Rf = reflect(I, N);
    vec2 rl = land(P, Rf);
    vec3 tab = mix(u_bg, u_ink, ink(rl)) * (1.0 - shade(rl).x);
    vec3 refl = mix(env(P, Rf), tab, smoothstep(0.02, -0.06, Rf.z));

    // refracted, one path per colour: in, across, out, and down onto the page. Clear glass: nothing in it,
    // nothing tinting it, so all it shows is the page, bigger and bent
    vec3 thru;
    for (int k = 0; k < 3; k++) {
      float n = k == 0 ? ${T[0]} : k == 1 ? ${T[1]} : ${T[2]};
      vec3 T1 = refract(I, N, 1.0 / n);
      vec3 P2 = P + T1 * (-2.0 * dot(T1, P - C));
      vec3 T2 = refract(T1, -(P2 - C) / R, n);
      vec2 at = land(P2, T2);
      // Where the glass stretches the page hard one way (the ring where the picture folds over, and rays that
      // leave nearly level), the words smear into streaks whose colours split wide apart. Glass that bent
      // would blur them anyway: they fade out there.
      vec2 jx = dFdx(at), jy = dFdy(at);
      float squeeze = abs(jx.x * jy.y - jx.y * jy.x) / max(length(vec4(jx, jy)), 1e-5) / u_px;
      float w = ink(at) * smoothstep(0.07, 0.2, squeeze) * smoothstep(-0.06, -0.32, T2.z);
      thru[k] = mix(u_bg, u_lens, w)[k];
    }

    vec3 col = thru * (1.0 - F) + refl * F;
    // the very edge, a hair's width: light on a dark page, a soft grey on a light one, so the ball has an outline
    float edge = smoothstep(R - 1.6 * u_px, R - 0.2 * u_px, r);
    col = mix(col, mix(vec3(0.16), u_bg * 0.6, u_lt), edge * 0.8);
    col = pow(tone(col), vec3(1.0 / 2.2));
    ball = vec4(col, 1.0);
  }

  o = mix(under, ball, cover) * u_a;
}`;function S(x,t){t.clearRect(0,0,1,1),t.fillStyle="#000",t.fillStyle=x,t.fillRect(0,0,1,1);const e=t.getImageData(0,0,1,1).data;return[e[0]/255,e[1]/255,e[2]/255]}const P=x=>x.map(t=>Math.pow(t,2.2));let X=class{constructor(t,{size:e=140,sound:a=!0}={}){this.root=t,this.text=t.querySelector(".mbl-text"),this.cv=t.querySelector(".mbl-canvas"),this.ball=t.querySelector(".mbl-ball"),this.reduce=window.matchMedia("(prefers-reduced-motion: reduce)"),this.size=e,this.sound=new j(a),this.rolled=0,this.w=0,this.h=0,this.d=1,this.x=0,this.y=0,this.vx=0,this.vy=0,this.placed=!1,this.shown=0,this.started=!1,this.drag=null,this.raf=0,this.last=0,this.visible=!1,this.dirty=!0,this.frame=this.frame.bind(this),this.pc=document.createElement("canvas"),this.pg=this.pc.getContext("2d",{willReadFrequently:!0}),this.gl=this.cv.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),!this.gl||this.gl.isContextLost()?(this.gl=null,t.setAttribute("data-fallback","")):this.#e(),this.#o(),this.ro=new ResizeObserver(()=>this.#s()),this.ro.observe(t),this.mo=new MutationObserver(()=>{this.dirty=!0,this.#t()}),this.mo.observe(this.text,{childList:!0,characterData:!0,subtree:!0}),this.io=new IntersectionObserver(([i])=>{this.visible=i.isIntersecting,this.visible&&(this.#i(),this.#t())},{threshold:.25}),this.io.observe(t),this.themes=new MutationObserver(i=>{i.some(o=>o.target.contains(t))&&(this.colours=null,this.#t())}),this.themes.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0});const s=()=>{this.dirty=!0,this.#t()};document.fonts?.addEventListener?.("loadingdone",s),document.fonts?.ready.then(()=>!this.dead&&s()),this.cv.addEventListener("webglcontextlost",i=>i.preventDefault()),this.cv.addEventListener("webglcontextrestored",()=>{this.#e(),this.dirty=!0,this.#t()}),this.#s()}set({size:t,sound:e}={}){t!=null&&t!==this.size&&(this.size=t,this.#a(),this.#t()),e!=null&&(this.sound.on=e)}push(t,e){this.vx+=t,this.vy+=e,this.#t()}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.mo?.disconnect(),this.io?.disconnect(),this.themes?.disconnect(),this.sound.destroy()}get radius(){return Math.max(12,Math.min(this.size/2,Math.min(this.w,this.h)*.22))}#e(){const t=this.gl,e=t.createProgram();for(const[i,o]of[[t.VERTEX_SHADER,F],[t.FRAGMENT_SHADER,U]]){const n=t.createShader(i);t.shaderSource(n,o),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)||console.error(t.getShaderInfoLog(n)),t.attachShader(e,n)}t.bindAttribLocation(e,0,"a"),t.linkProgram(e),this.prog=e,this.u={};for(const i of["u_box","u_size","u_page","u_fade","u_c","u_r","u_L","u_mid","u_win","u_bulb","u_strip","u_bg","u_ink","u_lens","u_lt","u_px","u_a"])this.u[i]=t.getUniformLocation(e,i);const a=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),this.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const s=t.getExtension("EXT_texture_filter_anisotropic");s&&t.texParameterf(t.TEXTURE_2D,s.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA)}#o(){const t=this.ball,e=s=>{const i=this.root.getBoundingClientRect(),o=this.root.offsetWidth/(i.width||1);return[(s.clientX-i.left)*o,(s.clientY-i.top)*o]},a=s=>{if(!this.drag||s&&s.pointerId!==this.drag.id)return;if(s)try{t.releasePointerCapture(s.pointerId)}catch{}this.drag=null,this.root.removeAttribute("data-dragging");const i=Math.hypot(this.vx,this.vy),o=2600;i>o&&(this.vx*=o/i,this.vy*=o/i),this.#t()};t.addEventListener("pointerdown",s=>{if(s.button!==0||this.drag)return;s.preventDefault(),s.stopPropagation();try{t.setPointerCapture(s.pointerId)}catch{}this.sound.wake(),this.sound.hit(260,this.radius,.25);const[i,o]=e(s);this.drag={id:s.pointerId,dx:this.x-i,dy:this.y-o,tx:this.x,ty:this.y},this.root.setAttribute("data-dragging",""),this.#t()}),window.addEventListener("pointermove",s=>{if(!this.drag||s.pointerId!==this.drag.id)return;if(s.pointerType==="mouse"&&s.buttons===0){a(s);return}const[i,o]=e(s);this.drag.tx=i+this.drag.dx,this.drag.ty=o+this.drag.dy,this.#t()}),window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0),t.addEventListener("lostpointercapture",a),window.addEventListener("blur",()=>a(null)),t.addEventListener("keydown",s=>{const i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[s.key];i&&(s.preventDefault(),this.sound.wake(),this.push(i[0]*320,i[1]*320))})}#s(){const t=this.root.clientWidth,e=this.root.clientHeight;if(!t||!e)return;const a=Math.min(2,devicePixelRatio||1),s=[this.w,this.h];this.w=t,this.h=e,this.d=a,this.cv.width=Math.round(t*a),this.cv.height=Math.round(e*a),this.placed&&s[0]&&(this.x*=t/s[0],this.y*=e/s[1]),this.#a(),this.dirty=!0,this.#t()}#i(){if(this.started||!this.w)return;this.started=!0;const t=this.radius,e=this.w*.62,a=this.h*.52;if(this.reduce.matches){this.x=e,this.y=a,this.shown=1,this.placed=!0;return}const s=Math.min(this.w*.34,e-t-8);this.x=e-s,this.y=a+s*.12,this.placed=!0;const i=B(s*Math.hypot(1,.12));this.vx=i/Math.hypot(1,.12),this.vy=-i*.12/Math.hypot(1,.12)}#a(){this.placed||(this.x=this.w*.62,this.y=this.h*.52);const t=this.radius;this.x=_(this.x,t,Math.max(t,this.w-t)),this.y=_(this.y,t,Math.max(t,this.h-t))}#t(){this.raf||this.dead||(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame))}frame(t){this.raf=0;const e=Math.min(1/30,Math.max(0,(t-this.last)/1e3));this.last=t,!this.started&&this.visible&&this.#i();const a=this.#n(e);this.#r(),this.gl&&this.started&&this.#c(),(a||this.drag||this.shown<1)&&(this.raf=requestAnimationFrame(this.frame))}#n(t){const e=this.radius;if(this.started&&(this.shown=Math.min(1,this.shown+t/.35)),this.drag){const l=2*Math.sqrt(520)*.92,u=_(this.drag.tx,e,this.w-e),d=_(this.drag.ty,e,this.h-e);this.vx+=(520*(u-this.x)-l*this.vx)*t,this.vy+=(520*(d-this.y)-l*this.vy)*t}else{const h=Math.hypot(this.vx,this.vy);if(h>0){const l=Math.max(0,h-C*t)*Math.exp(-E*t);this.vx*=l/h,this.vy*=l/h}}const a=this.x,s=this.y;this.x+=this.vx*t,this.y+=this.vy*t;let i=0;this.x<e&&(this.x=e,i=Math.max(i,-this.vx),this.vx=Math.abs(this.vx)*M),this.x>this.w-e&&(this.x=this.w-e,i=Math.max(i,this.vx),this.vx=-Math.abs(this.vx)*M),this.y<e&&(this.y=e,i=Math.max(i,-this.vy),this.vy=Math.abs(this.vy)*M),this.y>this.h-e&&(this.y=this.h-e,i=Math.max(i,this.vy),this.vy=-Math.abs(this.vy)*M),i>0&&this.sound.hit(i,e);const o=Math.hypot(this.x-a,this.y-s);this.rolled+=o,this.sound.roll(t>0?o/t:0,this.rolled,e);const n=Math.hypot(this.vx,this.vy)>1.5;return!n&&!this.drag&&(this.vx=this.vy=0),n}#r(){const t=this.radius;this.ball.style.width=this.ball.style.height=`${t*2}px`,this.ball.style.transform=`translate(${this.x-t}px, ${this.y-t}px)`}#h(){const t=this.gl,e=this.w,a=this.h,s=Math.min(4096,t.getParameter(t.MAX_TEXTURE_SIZE)),i=Math.min(3,s/e,s/a,Math.sqrt(1e7/(e*a))),o=this.pc,n=this.pg;o.width=Math.max(1,Math.round(e*i)),o.height=Math.max(1,Math.round(a*i)),n.setTransform(1,0,0,1,0,0),n.fillStyle="#000",n.fillRect(0,0,o.width,o.height),n.setTransform(i,0,0,i,0,0),n.fillStyle="#fff",n.textBaseline="alphabetic";const h=this.root.getBoundingClientRect(),l=this.root.offsetWidth/(h.width||1),u=document.createTreeWalker(this.text,NodeFilter.SHOW_TEXT),d=document.createRange(),g=new Map;for(let f=u.nextNode();f;f=u.nextNode()){const p=f.parentElement;if(!p)continue;if(!g.has(p)){const r=getComputedStyle(p);if(r.visibility==="hidden"||r.display==="none"){g.set(p,null);continue}const c=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`;n.font=c;const w=r.letterSpacing==="normal"?"0px":r.letterSpacing;g.set(p,{font:c,spacing:w,ascent:n.measureText("Hg").fontBoundingBoxAscent})}const m=g.get(p);if(!m)continue;n.font=m.font,"letterSpacing"in n&&(n.letterSpacing=m.spacing);const y=f.textContent??"";for(const r of y.matchAll(/\S+/g)){const c=r.index??0;d.setStart(f,c),d.setEnd(f,c+r[0].length);const w=d.getClientRects();if(!(!w.length||w[0].top-h.top>a/l))if(w.length===1){const b=w[0];n.fillText(r[0],(b.left-h.left)*l,(b.top-h.top)*l+m.ascent)}else for(let b=0;b<r[0].length;b++){d.setStart(f,c+b),d.setEnd(f,c+b+1);const k=d.getBoundingClientRect();k.width&&n.fillText(r[0][b],(k.left-h.left)*l,(k.top-h.top)*l+m.ascent)}}}d.detach?.(),t.bindTexture(t.TEXTURE_2D,this.tex),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,t.RED,t.UNSIGNED_BYTE,o),t.generateMipmap(t.TEXTURE_2D),o.width=o.height=1,this.fade=parseFloat(getComputedStyle(this.root).getPropertyValue("--mbl-fade"))||1e-4,this.dirty=!1}#l(){const t=getComputedStyle(this.root),e=this.pg;this.pc.width=this.pc.height=1;const a=i=>t.getPropertyValue(i).trim(),s=S(a("--mbl-bg")||"#111",e);this.colours={bg:P(s),ink:P(S(getComputedStyle(this.text).color,e)),lens:P(S(a("--mbl-lens")||"#fff",e)),light:s[0]*.3+s[1]*.59+s[2]*.11>.5?1:0}}#c(){const t=this.gl,e=this.u;this.colours||this.#l(),this.dirty&&this.#h();const a=this.colours,s=this.radius;t.viewport(0,0,this.cv.width,this.cv.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(this.prog);const i=Math.max(this.w,this.h),o=this.w/2,n=this.h/2,h=c=>[o+c[0]*i,n+c[1]*i,c[2]*i],l=h(q),u=R([l[0]-this.x,l[1]-this.y,l[2]-s]),d=this.x-u[0]/u[2]*s,g=this.y-u[1]/u[2]*s,f=s/u[2]+s*.8,p=Math.min(this.x-s*1.4,d-f),m=Math.min(this.y-s*1.4,g-f),y=Math.max(this.x+s*1.4,d+f),r=Math.max(this.y+s*1.4,g+f);t.uniform4f(e.u_box,p,m,y-p,r-m),t.uniform2f(e.u_size,this.w,this.h),t.uniform1i(e.u_page,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tex),t.uniform1f(e.u_fade,this.fade),t.uniform3f(e.u_c,this.x,this.y,s),t.uniform1f(e.u_r,s),t.uniform3f(e.u_L,u[0],u[1],u[2]),t.uniform3f(e.u_mid,o,n,0),t.uniform3fv(e.u_win,h(D)),t.uniform3fv(e.u_bulb,h(N)),t.uniform3fv(e.u_strip,h(z)),t.uniform3fv(e.u_bg,a.bg),t.uniform3fv(e.u_ink,a.ink),t.uniform3fv(e.u_lens,a.lens),t.uniform1f(e.u_lt,a.light),t.uniform1f(e.u_px,1/this.d),t.uniform1f(e.u_a,this.reduce.matches?1:1-Math.pow(1-this.shown,3)),t.drawArrays(t.TRIANGLE_STRIP,0,4)}};function B(x){let t=0,e=4e3;for(let a=0;a<40;a++){const s=(t+e)/2;s/E-C/(E*E)*Math.log(1+E*s/C)<x?t=s:e=s}return t}class j{constructor(t){this.on=t,this.ctx=null,this.last=0}wake(){if(!this.on)return;if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t,a=e.createDynamicsCompressor();a.threshold.value=-14,a.knee.value=8,a.ratio.value=6,a.attack.value=.002,a.release.value=.12,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(a).connect(e.destination);const s=e.sampleRate*2,i=e.createBuffer(1,s,e.sampleRate),o=i.getChannelData(0);let n=0,h=0,l=0;for(let r=0;r<s;r++){const c=Math.random()*2-1;n=.99765*n+c*.099,h=.963*h+c*.2965,l=.57*l+c*1.0527,o[r]=(n+h+l+c*.1848)*.2}this.noise=i;const u=e.sampleRate*3,d=e.createBuffer(1,u,e.sampleRate),g=d.getChannelData(0);let f=0;for(let r=0;r<u;r++)f=(f+.02*(Math.random()*2-1))/1.02,g[r]=f*3.5;const p=e.createBufferSource();p.buffer=d,p.loop=!0,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=200,this.lp.Q.value=.5;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=900,m.Q.value=.5;const y=e.createBiquadFilter();y.type="highpass",y.frequency.value=70,y.Q.value=.5,this.rollGain=e.createGain(),this.rollGain.gain.value=0,p.connect(y).connect(this.lp).connect(m).connect(this.rollGain).connect(this.out),p.start()}roll(t,e,a){const s=this.ctx;if(!s||!this.rollGain||!this.lp)return;const i=s.currentTime,o=this.on?_(t/1600,0,1):0,n=.9+.1*Math.sin(e/7.3)*Math.sin(e/3.1+1.7);this.rollGain.gain.setTargetAtTime(.3*Math.pow(o,1.3)*n,i,.06),this.lp.frequency.setTargetAtTime((150+450*o)*Math.sqrt(70/a),i,.08)}hit(t,e,a=1){const s=this.ctx;if(!s||!this.on||!this.out||!this.noise)return;const i=_((t-40)/1300,0,1);if(i<=0)return;const o=s.currentTime;if(o-this.last<.03)return;this.last=o;const n=.8*Math.pow(i,.9)*a,h=(1750+Math.random()*220)*Math.sqrt(70/e),l=(f,p,m,y="sine")=>{const r=s.createOscillator(),c=s.createGain();r.type=y,r.frequency.value=f,c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(p,o+.0015),c.gain.exponentialRampToValueAtTime(1e-4,o+m),r.connect(c).connect(this.out),r.start(o),r.stop(o+m+.02)};l(h,n,.16+.1*i),l(h*2.76,n*.42,.09),l(h*5.4,n*.22*(.5+i),.05),l(h*8.93,n*.1*i,.03),l(190*Math.sqrt(70/e),n*.5,.07);const u=s.createBufferSource(),d=s.createBiquadFilter(),g=s.createGain();u.buffer=this.noise,d.type="bandpass",d.frequency.value=4200,d.Q.value=.8,g.gain.setValueAtTime(n*.9,o),g.gain.exponentialRampToValueAtTime(1e-4,o+.012),u.connect(d).connect(g).connect(this.out),u.start(o,Math.random()*1.5,.03)}destroy(){this.ctx?.close().catch(()=>{}),this.ctx=null}}const I=typeof window<"u"?A.useLayoutEffect:A.useEffect;function O({children:x,size:t=140,sound:e=!0,label:a="Glass marble. Drag it, or use the arrow keys, to roll it.",className:s,...i}){const o=A.useRef(null),n=A.useRef(null);return I(()=>{const h=L(()=>new X(o.current,{size:t,sound:e}));return n.current=h.instance,()=>{n.current=null,h.dispose()}},[]),I(()=>{n.current?.set({size:t,sound:e})},[t,e]),v.jsxs("div",{ref:o,className:`fui fui-marble mbl ${s??""}`,...i,children:[v.jsx("div",{className:"mbl-text",children:x}),v.jsx("canvas",{className:"mbl-canvas","aria-hidden":"true"}),v.jsx("span",{className:"mbl-ball",role:"button",tabIndex:0,"aria-label":a})]})}function G(){return v.jsxs(O,{"data-no-swipe":"",className:"self-stretch justify-self-stretch",style:{aspectRatio:"auto",minHeight:560},children:[v.jsx("p",{children:"Glass is a liquid that forgot to keep moving. Sand, soda and lime are heated past the point where they remember being crystals, then cooled too quickly to find their places again. What is left is a solid with the manners of a pour."}),v.jsx("p",{children:"A marble starts as a rod of that glass, still soft, cut into short lengths by a pair of shears. Each piece drops onto two turning rollers with a spiral groove, and the grooves walk it along while it spins. By the end of the run it has rounded itself, and it has cooled enough to keep the shape."}),v.jsx("p",{children:"Set one on a page and the words under it swell. A ball of glass bends light at the top, again at the bottom, and the two bends together make a lens that doubles whatever lies under it. The letters in the middle come up large and upright. Near the edge they stretch, turn and slide out of reach."}),v.jsx("p",{children:"Roll it and the reflections stay where the lamps are. Clear glass has nothing in it to turn, so the only sign it is moving is the page itself, sliding through it word by word as it goes."}),v.jsx("p",{children:"Its shadow is lighter than you would expect. Most of the light that should have reached the table goes through the glass instead, and comes out the other side bent toward a point."})]})}function H(){return v.jsx(G,{})}export{H as default};
