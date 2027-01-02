import{r as c,j as o}from"./client-C42KW-Vk.js";import{s as l}from"./stage-i18n-CrbE8SK_.js";const Ze=[{id:"starter",name:l?"Starter":"入门版",tagline:l?"A low crest. Holds a trickle, spills early.":"低堰顶，只能拦住小股水流，很快就会溢出。",base:19,included:5e4,overagePer1k:.9,features:["1 project","7-day retention","Email alerts",l?"Community support":"社区支持"],cta:l?"Start on Starter":"从入门版开始"},{id:"growth",name:l?"Growth":"成长版",tagline:l?"The working crest. Most teams sit under it.":"常用堰顶，大多数团队的用量都在此线以下。",base:79,included:4e5,overagePer1k:.45,features:["10 projects","90-day retention","Alert routing",l?"Priority support":"优先支持"],cta:l?"Choose Growth":"选择成长版"},{id:"scale",name:l?"Scale":"规模版",tagline:l?"A high crest. Dry until the reservoir is full.":"高堰顶，蓄水池满后才有水流出。",base:249,included:2e6,overagePer1k:.22,features:["Unlimited projects","2-year retention","Custom routing","Named engineer"],cta:l?"Talk to sales":"联系销售"}],Ue=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`,Ee=7.3,$e=.4,et=[0,1,0],tt="row-start-1",st="row-start-3",ot="clamp(3.5rem,10vh,7rem)",Pe="hidden sm:[@media(min-height:760px)]:block",rt=`
precision highp float;

uniform vec2 u_res;
uniform float u_dpr;
uniform float u_time;
uniform float u_level;
uniform float u_bodyTop;
uniform float u_bodyBot;
uniform float u_slosh;
uniform float u_tick0;
uniform float u_tickStep;
uniform vec4 u_cols[3];
uniform vec4 u_notch[3];
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return s;
}

// One surface for the whole reservoir: three harmonics plus a drifting fbm
// term, all scaled by the slosh the level spring is carrying — plus, over any
// dam whose crest is already drowned, the standing boil a submerged weir
// actually throws. That boil is the surface-level tell that this plan is
// spilling, and unlike the pour down the face it sits in open water where
// nothing can hide it.
float surfH(float x) {
  float t = u_time;
  float amp = 2.4 + u_slosh * 11.0;
  float h = sin(x * 0.0113 + t * 0.85) * amp
          + sin(x * 0.0271 - t * 1.35) * amp * 0.48
          + sin(x * 0.0605 + t * 2.05) * amp * 0.2
          + (fbm(vec2(x * 0.011, t * 0.33)) - 0.5) * amp * 1.5;
  for (int i = 0; i < 3; i++) {
    vec4 c = u_cols[i];
    vec4 n = u_notch[i];
    float inX = smoothstep(-26.0, 14.0, x - n.x) * smoothstep(-26.0, 14.0, n.x + n.y - x);
    h -= inX * c.w * (3.5
       + sin(x * 0.085 - t * 4.2) * 2.6
       + (fbm(vec2(x * 0.05, t * 1.7)) - 0.5) * 9.0);
  }
  return u_level + h;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / u_dpr, u_res.y - gl_FragCoord.y / u_dpr);
  float bodyH = max(1.0, u_bodyBot - u_bodyTop);

  // --- dry field ---------------------------------------------------------
  float gy = clamp((p.y - u_bodyTop) / bodyH, 0.0, 1.0);
  vec3 col = mix(u_c0, mix(u_c0, u_c1, 0.42), gy * 0.55);

  // decade rules: the gauge the rail is labelled against, run full width so
  // the whole frame reads as one instrument rather than a picture with a
  // slider beside it
  float rules = 0.0;
  for (int k = 0; k < 8; k++) {
    float f = u_tick0 + float(k) * u_tickStep;
    float ty = u_bodyBot - f * bodyH;
    float major = mod(float(k), 3.0) < 0.5 ? 1.0 : 0.45;
    rules = max(rules, (1.0 - smoothstep(0.0, 1.1, abs(p.y - ty))) * major * step(f, 1.001));
  }
  col = mix(col, mix(u_c1, u_c2, 0.5), rules * 0.55);

  // --- piers -------------------------------------------------------------
  float pier = 0.0;
  float edge = 0.0;
  float crest = 0.0;
  float nappe = 0.0;
  float foam = 0.0;
  float lip = 0.0;
  float crestShadow = 0.0;

  for (int i = 0; i < 3; i++) {
    vec4 c = u_cols[i];
    vec4 n = u_notch[i];
    float x0 = c.x;
    float x1 = c.x + c.y;
    float cy = c.z;
    float sp = c.w;

    float inX = smoothstep(-1.0, 1.0, p.x - x0) * smoothstep(-1.0, 1.0, x1 - p.x);
    // The spillway bay: the crest number a plan advertises is the elevation of
    // this notch, and the non-overflow shoulders either side stand a parapet
    // above it — so the pour has one lane, permanently clear of the type that
    // sits on the shoulder.
    float inN = smoothstep(-1.0, 1.0, p.x - n.x) * smoothstep(-1.0, 1.0, n.x + n.y - p.x);
    float topY = mix(cy - 22.0, cy, inN);
    float below = smoothstep(-1.0, 1.5, p.y - topY) * smoothstep(2.0, -1.0, p.y - u_bodyBot);
    float body = inX * below;
    pier = max(pier, body);

    float e = max(1.0 - smoothstep(0.4, 1.6, abs(p.x - x0)),
                  1.0 - smoothstep(0.4, 1.6, abs(p.x - x1)));
    e = max(e, max(1.0 - smoothstep(0.4, 1.6, abs(p.x - n.x)),
                   1.0 - smoothstep(0.4, 1.6, abs(p.x - n.x - n.y)))
              * smoothstep(0.0, 3.0, p.y - cy + 22.0) * (1.0 - smoothstep(18.0, 26.0, p.y - cy + 22.0)));
    edge = max(edge, e * below);

    crest = max(crest, inX * (1.0 - smoothstep(1.2, 3.2, abs(p.y - topY))));
    crestShadow = max(crestShadow, inX * (1.0 - smoothstep(2.0, 16.0, p.y - topY)) * step(topY, p.y));

    if (sp > 0.002) {
      body *= inN;
      float fall = clamp((p.y - cy) / max(60.0, u_bodyBot - cy), 0.0, 1.0);
      // vertical striations scrolling down the face, faster the harder it pours
      float streak = fbm(vec2(p.x * 0.055, p.y * 0.004 - u_time * (1.1 + 2.2 * sp)));
      float ribs = 0.5 + 0.5 * sin(p.x * 0.075 + fbm(vec2(p.x * 0.012, u_time * 0.35)) * 5.0);
      float sheet = body * sp * (0.22 + 1.15 * streak) * (0.45 + 0.55 * ribs) * (0.55 + 0.5 * fall);
      nappe = max(nappe, sheet);

      // the lip: a thick bright roll of water right at the crest, and the
      // clear glassy tongue just under it before the sheet breaks up
      lip = max(lip, inN * sp * (1.0 - smoothstep(0.0, 6.0 + 11.0 * sp, abs(p.y - cy - 4.0))));

      // the apron: a boiling hydraulic jump where the sheet lands
      float boil = fbm(vec2(p.x * 0.045, (u_bodyBot - p.y) * 0.05 - u_time * 1.5))
                 + 0.6 * fbm(vec2(p.x * 0.12 + 11.0, u_time * 2.1));
      float apron = body * sp * exp(-abs(p.y - u_bodyBot + 6.0) * 0.028) * (0.25 + 0.95 * boil);
      foam = max(foam, apron);
    }
  }

  // masonry courses, so a submerged pier still reads as built structure
  float course = 1.0 - smoothstep(0.0, 1.4, abs(mod(p.y, 19.0) - 9.5));
  float joint = 1.0 - smoothstep(0.0, 1.4, abs(mod(p.x + floor(p.y / 19.0) * 26.0, 52.0) - 26.0));
  vec3 pierCol = mix(u_c1, u_c2, 0.26);
  pierCol = mix(pierCol, mix(u_c1, u_c0, 0.6), max(course, joint * (1.0 - course)) * 0.5);
  pierCol = mix(pierCol, u_c0, clamp((p.y - u_bodyTop) / bodyH, 0.0, 1.0) * 0.3);
  col = mix(col, pierCol, pier);
  col = mix(col, mix(u_c2, u_c3, 0.3), edge * 0.5);

  // --- water -------------------------------------------------------------
  float hs = surfH(p.x);
  float sub = smoothstep(-1.0, 1.0, p.y - hs);
  float d = max(0.0, p.y - hs);
  float caust = sin(d * 0.048 - u_time * 0.8 + p.x * 0.0072
                    + fbm(vec2(p.x * 0.0055, d * 0.0055 - u_time * 0.11)) * 3.6);
  float caust2 = sin(d * 0.017 + u_time * 0.45 - p.x * 0.0033
                    + fbm(vec2(p.x * 0.0032 + 4.0, d * 0.003)) * 2.4);
  vec3 water = mix(u_c1, u_c2, 0.24 + 0.42 * (caust * 0.5 + 0.5) * exp(-d * 0.0016));
  water = mix(water, u_c2, (caust2 * 0.5 + 0.5) * 0.16);
  water = mix(water, u_c0, clamp(d * 0.0008, 0.0, 0.38));
  col = mix(col, water, sub * 0.86);

  // Rising bubbles, biased toward whichever dam is pouring: the aeration a
  // drowned crest drags under is the second surface-level tell, and unlike the
  // face pour it happens in open water.
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float pick = hash(vec2(fi, 3.0));
    float bx = fract(pick + fi * 0.19) * u_res.x;
    for (int k = 0; k < 3; k++) {
      vec4 c = u_cols[k];
      bx = mix(bx, c.x + c.y * (0.15 + 0.7 * pick), step(0.55, c.w) * step(hash(vec2(fi, 5.0 + float(k))), 0.42));
    }
    float ph = fract(u_time * (0.05 + 0.03 * fi) + hash(vec2(fi, 7.0)));
    float by = mix(u_bodyBot, hs, ph);
    float r = 1.6 + 2.4 * hash(vec2(fi, 11.0));
    vec2 dv = p - vec2(bx + sin(u_time * 0.9 + fi) * 7.0, by);
    float g = exp(-dot(dv, dv) / (r * r * 2.0));
    col = mix(col, u_c3, g * 0.26 * sub * (1.0 - ph * 0.3));
  }

  // --- surface line ------------------------------------------------------
  float men = 1.0 - smoothstep(0.0, 2.4, abs(p.y - hs));
  col = mix(col, u_c3, men * 0.6);
  float glow = exp(-max(0.0, hs - p.y) * 0.05) * (1.0 - sub);
  col = mix(col, mix(u_c2, u_c3, 0.45), glow * 0.12);

  // --- pour --------------------------------------------------------------
  col = mix(col, mix(u_c2, u_c3, 0.55), clamp(nappe, 0.0, 1.0) * 0.95);
  col = mix(col, mix(u_c2, u_c3, 0.85), clamp(lip, 0.0, 1.0) * 0.8);
  col = mix(col, u_c3, clamp(foam, 0.0, 1.0) * 0.6);
  // the crest reads as an edge: a bright sill with its own shadow under it
  col = mix(col, u_c0, crestShadow * 0.5);
  col = mix(col, mix(u_c2, u_c3, 0.85), crest * 0.9);

  // grain + a mild vignette so the frame edges never out-value the type
  col += (hash(p * 1.7 + fract(u_time)) - 0.5) * 0.013;
  vec2 q = (p / u_res - 0.5) * vec2(1.25, 1.0);
  col = mix(col, u_c0, clamp(dot(q, q) * 0.55, 0.0, 0.3));

  gl_FragColor = vec4(col, 1.0);
}
`;function Q(n){const s=n.trim(),t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);if(t){let m=t[1];m.length===3&&(m=m.split("").map(O=>O+O).join(""));const _=parseInt(m,16);return[(_>>16&255)/255,(_>>8&255)/255,(_&255)/255]}const d=/^rgba?\(([^)]+)\)$/i.exec(s);if(d){const m=d[1].split(/[\s,/]+/).filter(Boolean).map(Number);if(m.length>=3&&m.every(_=>Number.isFinite(_)))return[m[0]/255,m[1]/255,m[2]/255]}return null}function $(n,s,t){return[n[0]+(s[0]-n[0])*t,n[1]+(s[1]-n[1])*t,n[2]+(s[2]-n[2])*t]}function at([n,s,t]){return .2126*n+.7152*s+.0722*t}function Te(n,s,t){const d=n.createShader(s);if(n.shaderSource(d,t),n.compileShader(d),!n.getShaderParameter(d,n.COMPILE_STATUS)){const m=n.getShaderInfoLog(d);throw n.deleteShader(d),new Error(`weir-crest: shader compile failed: ${m??""}`)}return d}class nt{constructor(s,t){this.canvas=s,this.frag=t,this.gl=null,this.program=null,this.vs=null,this.fs=null,this.buffer=null,this.locs=new Map}init(s=!1){const t=this.canvas.getContext("webgl",{alpha:!1,antialias:!1,premultipliedAlpha:!1,powerPreference:"high-performance"});if(!t)return!1;this.gl=t;try{this.vs=Te(t,t.VERTEX_SHADER,Ue),this.fs=Te(t,t.FRAGMENT_SHADER,this.frag);const m=t.createProgram();if(!m)return this.abandon(s),!1;if(this.program=m,t.attachShader(m,this.vs),t.attachShader(m,this.fs),t.linkProgram(m),!t.getProgramParameter(m,t.LINK_STATUS))return this.abandon(s),!1}catch{return this.abandon(s),!1}t.useProgram(this.program),this.buffer=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this.buffer),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const d=t.getAttribLocation(this.program,"a_pos");return t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0),this.locs.clear(),!0}abandon(s){const t=s?null:this.gl?.getExtension("WEBGL_lose_context");this.destroy(),t?.loseContext()}loc(s){return this.locs.has(s)||this.locs.set(s,this.gl.getUniformLocation(this.program,s)),this.locs.get(s)??null}f(s,t){this.gl?.uniform1f(this.loc(s),t)}v2(s,t,d){this.gl?.uniform2f(this.loc(s),t,d)}v3(s,t){this.gl?.uniform3f(this.loc(s),t[0],t[1],t[2])}v4a(s,t){this.gl?.uniform4fv(this.loc(s),t)}draw(s,t){const d=this.gl;!d||!this.program||(d.viewport(0,0,s,t),d.drawArrays(d.TRIANGLES,0,6))}destroy(){const s=this.gl;s&&(this.buffer&&s.deleteBuffer(this.buffer),this.program&&s.deleteProgram(this.program),this.vs&&s.deleteShader(this.vs),this.fs&&s.deleteShader(this.fs),this.buffer=null,this.program=null,this.vs=null,this.fs=null,this.locs.clear(),this.gl=null)}}function B(n){if(n>=1e6){const s=n/1e6;return`${s>=10?Math.round(s):Math.round(s*10)/10}M`}if(n>=1e3){const s=n/1e3;return`${s>=10?Math.round(s):Math.round(s*10)/10}k`}return`${Math.round(n)}`}function I(n){return`$${Math.round(n).toLocaleString("en-US")}`}function Le(n){return Math.round(n).toLocaleString("en-US")}function lt({plans:n=Ze,minUsage:s=1e4,maxUsage:t=5e6,defaultUsage:d=3e5,eyebrow:m=l?"ns-ui / weir-crest":"ns-ui / 堰顶",headline:_=l?`Raise the level.
See which dam holds.`:"提高水位，看看哪座堤坝能挡住水流。",footnote:O="Every plan is a dam. Its crest is the volume it holds without overage — past the crest it pours, and you pay for the spill.",annualDiscount:D=.2,onChange:Z,className:Fe=""}){const Be=c.useId(),U=c.useRef(null),he=c.useRef(null),H=c.useRef(null),fe=c.useRef([]),pe=c.useRef([]),[f,Ie]=c.useState(d),[y,Oe]=c.useState(!1),[De,He]=c.useState(""),j=Math.log(s),Ve=Math.log(t),C=Math.max(1e-6,Ve-j),k=c.useCallback(e=>(Math.log(Math.min(t,Math.max(s,e)))-j)/C,[j,C,s,t]),V=c.useCallback(e=>Math.exp(j+Math.min(1,Math.max(0,e))*C),[j,C]),M=c.useMemo(()=>n.map(e=>{const a=e.base*(y?1-D:1),r=Math.max(0,f-e.included)/1e3*e.overagePer1k;return{plan:e,base:a,over:r,total:a+r,frac:k(e.included)}}),[n,f,y,D,k]),Ye=c.useMemo(()=>{let e=0;for(let a=1;a<M.length;a++)M[a].total<M[e].total&&(e=a);return e},[M]),ee=k(f),xe=c.useRef(ee);xe.current=ee;const be=c.useRef(M.map(e=>e.frac));be.current=M.map(e=>e.frac);const te=c.useRef([0,1]);te.current=[(Math.ceil(Math.log10(s))*Math.LN10-j)/C,Math.LN10/C];const P=c.useCallback((e,a=y)=>{const r=n.reduce((x,p)=>{const v=p.base*(a?1-D:1)+Math.max(0,e-p.included)/1e3*p.overagePer1k;return v<x.t?{p,t:v}:x},{p:n[0],t:Number.POSITIVE_INFINITY});He(`${l?"":"每月 "}${Le(e)}${l?" events per month. Cheapest plan ":" 个事件。最经济的方案是 "}${r.p.name}${l?", ":"，每月 "}${I(r.t)}${l?" per month":""}${a?", billed annually":""}${l?".":"。"}`)},[n,y,D]),R=c.useCallback((e,a)=>{const r=Math.min(t,Math.max(s,e));Ie(r),Z?.(r,y),a&&P(r)},[t,s,Z,y,P]),Y=c.useRef(!1),G=c.useCallback(e=>{const a=H.current;if(!a)return f;const r=a.getBoundingClientRect(),x=1-(e-r.top)/Math.max(1,r.height);return V(x)},[f,V]),Ge=c.useCallback(e=>{const a=H.current;if(a){Y.current=!0;try{a.setPointerCapture(e.pointerId)}catch{}a.focus(),R(G(e.clientY),!1)}},[R,G]),We=c.useCallback(e=>{Y.current&&R(G(e.clientY),!1)},[R,G]),ge=c.useCallback(e=>{if(Y.current){Y.current=!1;try{H.current?.releasePointerCapture(e.pointerId)}catch{}P(f)}},[P,f]),qe=c.useCallback(e=>{let r=k(f);switch(e.key){case"ArrowUp":case"ArrowRight":r+=.02;break;case"ArrowDown":case"ArrowLeft":r-=.02;break;case"PageUp":r+=.02*5;break;case"PageDown":r-=.02*5;break;case"Home":r=0;break;case"End":r=1;break;default:return}e.preventDefault();const x=V(Math.min(1,Math.max(0,r)));R(x,!0)},[R,k,f,V]);c.useEffect(()=>{const e=U.current,a=he.current;if(!e||!a)return;const r=new nt(a,rt);if(!r.init())return;let x=0,p=!1,W=!1,v=!1,se=!0,ve=0,ye=0,q=1,oe=performance.now(),re=Ee,S=0,w=0;const T=new Float32Array(12),ae=new Float32Array(12),ne=[];let N=-1,L=0,X=0,le=[.04,.04,.04],ie=[.14,.14,.14],ce=[.5,.5,.5],ue=[.93,.93,.93];const z=()=>{const i=getComputedStyle(document.documentElement),u=Q(i.getPropertyValue("--background"))??[1,1,1],b=Q(i.getPropertyValue("--foreground"))??[.09,.09,.09],h=Q(i.getPropertyValue("--ns-muted"))??[.55,.55,.55],g=Q(i.getPropertyValue("--border"))??[.2,.2,.2];at(u)<.5?(le=$(u,[0,0,0],.45),ie=$(u,g,.9),ce=$(h,b,.15),ue=b):(le=$(u,b,.035),ie=$(u,b,.34),ce=$(u,b,.62),ue=b),r.v3("u_c0",le),r.v3("u_c1",ie),r.v3("u_c2",ce),r.v3("u_c3",ue)},we=()=>{const i=e.getBoundingClientRect();let u=-1/0,b=1/0;ne.length=0;for(let h=0;h<3;h++){const g=fe.current[h]?.getBoundingClientRect();ne.push(g?{x:g.left-i.left,w:g.width}:{x:0,w:0});const E=pe.current[h]?.getBoundingClientRect();E&&(u=Math.max(u,E.top-i.top),b=Math.min(b,E.bottom-i.top))}S=Number.isFinite(u)?u:i.height*.35,w=Number.isFinite(b)?b:i.height*.9,w-S<40&&(w=S+40)},de=()=>{const i=Math.max(1,Math.round(e.clientWidth)),u=Math.max(1,Math.round(e.clientHeight));q=Math.min(window.devicePixelRatio||1,1.5),ve=i,ye=u,a.style.width=`${i}px`,a.style.height=`${u}px`,a.width=Math.round(i*q),a.height=Math.round(u*q),we(),N=-1,A(0)},ze=()=>{const i=Math.max(1,w-S);return w-xe.current*i},A=i=>{const u=Math.max(1,w-S),b=ze();if(N<0||v)N=b,L=0,X=0;else{const h=-60*(N-b)-11*L;L+=h*i,N+=L*i,X+=(Math.min(1,Math.abs(L)/900)-X)*Math.min(1,i*6)}for(let h=0;h<3;h++){const g=ne[h]??{x:0,w:0},E=w-(be.current[h]??0)*u,Je=Math.min(1,Math.max(0,(E-N)/70));T[h*4]=g.x,T[h*4+1]=g.w,T[h*4+2]=E,T[h*4+3]=Je;const Qe=g.w*$e;ae[h*4]=et[h]===0?g.x+g.w*.05:g.x+g.w*(.95-$e),ae[h*4+1]=Qe}r.v2("u_res",ve,ye),r.f("u_dpr",q),r.f("u_time",re),r.f("u_level",N),r.f("u_bodyTop",S),r.f("u_bodyBot",w),r.f("u_slosh",X),r.f("u_tick0",te.current[0]),r.f("u_tickStep",te.current[1]),r.v4a("u_cols",T),r.v4a("u_notch",ae),r.draw(a.width,a.height)},_e=i=>{if(W)return;const u=Math.min(.05,Math.max(0,(i-oe)/1e3));oe=i,re+=u,A(u),x=requestAnimationFrame(_e)},K=()=>{p||W||v||!se||document.hidden||(p=!0,oe=performance.now(),x=requestAnimationFrame(_e))},F=()=>{p=!1,x&&cancelAnimationFrame(x),x=0};z(),de();const J=window.matchMedia("(prefers-reduced-motion: reduce)"),me=()=>{v=J.matches,v?(F(),re=Ee,A(0)):K()};v=J.matches,me();const ke=new ResizeObserver(de);ke.observe(e);const Me=new IntersectionObserver(i=>{se=i.some(u=>u.isIntersecting),se?K():F()},{threshold:0});Me.observe(e);const Ne=()=>{document.hidden?F():K()};document.addEventListener("visibilitychange",Ne),J.addEventListener("change",me);const je=new MutationObserver(()=>{z(),(v||!p)&&A(0)});je.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style"]});const Ce=()=>{z(),(v||!p)&&A(0)},Re=window.matchMedia("(prefers-color-scheme: dark)");Re.addEventListener("change",Ce);const Se=i=>{i.preventDefault(),F()},Ae=()=>{r.init(!0)&&(z(),de(),K())};a.addEventListener("webglcontextlost",Se),a.addEventListener("webglcontextrestored",Ae);const Ke=()=>{we(),(v||!p)&&A(0)};return e.__weirPoke=Ke,()=>{W=!0,F(),ke.disconnect(),Me.disconnect(),je.disconnect(),J.removeEventListener("change",me),Re.removeEventListener("change",Ce),document.removeEventListener("visibilitychange",Ne),a.removeEventListener("webglcontextlost",Se),a.removeEventListener("webglcontextrestored",Ae),delete e.__weirPoke;const i=r.gl?.getExtension("WEBGL_lose_context");r.destroy(),a.isConnected||i?.loseContext()}},[]),c.useEffect(()=>{U.current?.__weirPoke?.()},[f,y,n]);const Xe=c.useMemo(()=>{const e=[];for(let a=Math.ceil(Math.log10(s));Math.pow(10,a)<=t;a++){const r=Math.pow(10,a);e.push({v:r,f:k(r)})}return e},[s,t,k]);return o.jsxs("div",{ref:U,className:`relative isolate h-full min-h-screen w-full overflow-hidden bg-background text-foreground ${Fe}`,children:[o.jsx("canvas",{ref:he,"aria-hidden":"true",className:"absolute inset-0 block h-full w-full"}),o.jsxs("div",{className:"relative z-10 flex h-full min-h-screen flex-col gap-4 px-4 py-5 sm:px-8 sm:py-7",children:[o.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-4",children:[o.jsxs("div",{className:"max-w-2xl rounded-md bg-background/78 px-4 py-3 backdrop-blur-md",children:[o.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.28em] text-ns-muted sm:text-[11px]",children:m}),o.jsx("h2",{className:"mt-2 whitespace-pre-line text-[clamp(1.6rem,4.2vw,3.1rem)] font-medium leading-[0.98] tracking-tight text-foreground",children:_})]}),o.jsxs("div",{className:"flex items-end gap-4 rounded-md bg-background/78 px-4 py-3 backdrop-blur-md",children:[o.jsxs("div",{children:[o.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.24em] text-ns-muted",children:l?"Volume / month":"每月用量"}),o.jsx("p",{className:"mt-1 font-mono text-2xl leading-none tracking-tight text-foreground tabular-nums sm:text-3xl",children:B(f)})]}),o.jsxs("fieldset",{className:"border-0 p-0",children:[o.jsx("legend",{className:"sr-only",children:l?"Billing term":"计费周期"}),o.jsx("div",{className:"flex overflow-hidden rounded-sm border border-border",children:[{label:l?"Monthly":"按月",value:!1},{label:l?"Annual":"按年",value:!0}].map(e=>o.jsxs("label",{className:`cursor-pointer px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ns-accent ${y===e.value?"bg-foreground text-background":"bg-background/60 text-ns-muted hover:text-foreground"}`,children:[o.jsx("input",{type:"radio",name:`${Be}-term`,className:"sr-only",checked:y===e.value,onChange:()=>{Oe(e.value),Z?.(f,e.value),P(f,e.value)}}),e.label]},e.label))})]})]})]}),o.jsxs("div",{className:"relative flex flex-1 gap-3 sm:gap-5",children:[o.jsx("div",{className:"flex w-16 shrink-0 flex-col sm:w-24",children:o.jsxs("div",{ref:H,"data-weir-track":"",role:"slider",tabIndex:0,"aria-label":l?"Monthly event volume":"每月事件量","aria-orientation":"vertical","aria-valuemin":s,"aria-valuemax":t,"aria-valuenow":Math.round(f),"aria-valuetext":`${l?"":"每月 "}${Le(f)}${l?" events per month":" 个事件"}`,onPointerDown:Ge,onPointerMove:We,onPointerUp:ge,onPointerCancel:ge,onKeyDown:qe,className:"relative min-h-0 flex-1 cursor-ns-resize touch-none rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:[o.jsx("span",{"aria-hidden":"true",className:"absolute inset-y-0 right-2 w-px bg-border"}),Xe.map(e=>o.jsxs("span",{"aria-hidden":"true",className:"absolute right-2 flex -translate-y-1/2 items-center gap-1",style:{top:`${(1-e.f)*100}%`},children:[o.jsx("span",{className:"font-mono text-[10px] tabular-nums text-ns-muted",children:B(e.v)}),o.jsx("span",{className:"block h-px w-1.5 bg-border"})]},e.v)),o.jsx("span",{"aria-hidden":"true",className:"absolute inset-x-0 -translate-y-1/2",style:{top:`${(1-ee)*100}%`},children:o.jsxs("span",{className:"flex items-center justify-end",children:[o.jsx("span",{className:"mr-1 bg-background/78 px-1 font-mono text-[10px] leading-tight tabular-nums text-foreground backdrop-blur-sm",children:B(f)}),o.jsx("span",{className:"block h-2.5 w-2.5 shrink-0 -translate-x-[3px] rotate-45 border border-foreground bg-background"})]})})]})}),o.jsx("div",{className:"grid min-h-0 flex-1 grid-cols-3 gap-3 sm:gap-5",style:{gridTemplateRows:`auto minmax(${ot},1fr) auto`},children:M.map((e,a)=>{const r=a===Ye,x=f>e.plan.included;return o.jsxs("article",{ref:p=>{fe.current[a]=p},"aria-label":`${e.plan.name}${l?" plan":" 套餐"}`,className:"relative row-span-3 grid min-h-0 grid-rows-subgrid gap-3 sm:gap-5",children:[o.jsxs("div",{className:`overflow-hidden rounded-md bg-background/78 p-3 backdrop-blur-md sm:p-4 ${tt}`,children:[o.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[o.jsx("h3",{className:"text-base font-medium tracking-tight text-foreground sm:text-lg",children:e.plan.name}),r?o.jsx("span",{className:"shrink-0 rounded-sm border border-foreground px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground",children:l?"Cheapest here":"此处价格最低"}):null]}),o.jsx("p",{className:`mt-1 text-xs leading-snug text-ns-muted ${Pe}`,children:e.plan.tagline}),o.jsxs("p",{className:"mt-3 font-mono text-[clamp(1.5rem,3.4vw,2.6rem)] leading-none tracking-tight text-foreground tabular-nums",children:[I(e.total),o.jsx("span",{className:"ml-1 font-sans text-xs text-ns-muted",children:l?"/mo":"/月"})]}),o.jsxs("p",{className:"mt-2 font-mono text-[10px] leading-relaxed text-ns-muted tabular-nums sm:text-[11px]",children:[I(e.base),l?" base":" 基准",x?`${l?" + ":"另有 "}${I(e.total-Math.round(e.base))}${l?" spill · ":" 溢出 · 超出堰顶 "}${B(f-e.plan.included)}${l?" over the crest":""}`:l?" · holds, no spill":" · 未溢出"]})]}),o.jsx("div",{ref:p=>{pe.current[a]=p},className:"relative min-h-0 flex-1",children:o.jsx("span",{className:"pointer-events-none absolute inset-x-0 -translate-y-full pb-1 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-ns-muted",style:{top:`${(1-e.frac)*100}%`},children:o.jsxs("span",{className:"bg-background/78 px-1.5 py-0.5 backdrop-blur-sm",children:[l?"Crest · ":"堰顶 · ",B(e.plan.included),l?" included":" 已包含"]})})}),o.jsxs("div",{className:`overflow-hidden rounded-md bg-background/78 p-3 backdrop-blur-md sm:p-4 ${st}`,children:[o.jsx("ul",{className:`space-y-1 text-xs text-ns-muted ${Pe}`,children:e.plan.features.map(p=>o.jsxs("li",{className:"flex gap-2",children:[o.jsx("span",{"aria-hidden":"true",className:"mt-[7px] h-px w-2.5 shrink-0 bg-border"}),o.jsx("span",{children:p})]},p))}),o.jsxs("p",{className:"font-mono text-[10px] uppercase tracking-[0.18em] text-ns-muted sm:mt-3",children:[I(e.plan.overagePer1k*1e3),l?" per million over":" 超出部分每百万"]}),o.jsx("button",{type:"button",className:`mt-2 w-full rounded-sm px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent sm:text-sm ${r?"bg-ns-accent text-white hover:bg-ns-accent-hover":"border border-border bg-background/70 text-foreground hover:bg-background"}`,children:e.plan.cta})]})]},e.plan.id)})})]}),o.jsx("p",{className:"max-w-3xl rounded-md bg-background/78 px-3 py-2 font-mono text-[10px] leading-relaxed text-ns-muted backdrop-blur-md sm:text-[11px]",children:O})]}),o.jsx("p",{"aria-live":"polite",className:"sr-only",children:De})]})}function ut(){return o.jsx("div",{className:"ns-stage",children:o.jsx(lt,{onChange:()=>{}})})}export{ut as default};
