import{r as A,j as ee}from"./client-C42KW-Vk.js";import{u as tn}from"./motion-CTjMzCYl.js";import{r as ot}from"./index-F2pGANHr.js";import{S as nn}from"./spellwork-button-uUKBicQx.js";var it=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),st=e=>e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055,rn=(e,n,t)=>{const a=.4122214708*e+.5363325363*n+.0514459929*t,o=.2119034982*e+.6806995451*n+.1073969566*t,i=.0883024619*e+.2817188376*n+.6299787005*t,l=Math.cbrt(a),s=Math.cbrt(o),r=Math.cbrt(i);return[.2104542553*l+.793617785*s-.0040720468*r,1.9779984951*l-2.428592205*s+.4505937099*r,.0259040371*l+.7827717662*s-.808675766*r]},jt=(e,n,t)=>{const a=e+.3963377774*n+.2158037573*t,o=e-.1055613458*n-.0638541728*t,i=e-.0894841775*n-1.291485548*t,l=a*a*a,s=o*o*o,r=i*i*i;return[4.0767416621*l-3.3077115913*s+.2309699292*r,-1.2684380046*l+2.6097574011*s-.3413193965*r,-.0041960863*l-.7034186147*s+1.707614701*r]},Oe=e=>{const[n,t,a]=rn(it(e[0]),it(e[1]),it(e[2]));return{L:n,C:Math.sqrt(t*t+a*a),H:Math.atan2(a,t)}},je=({L:e,C:n,H:t})=>{const a=n*Math.cos(t),o=n*Math.sin(t),[i,l,s]=jt(e,a,o),r=c=>Math.max(0,Math.min(1,c));return[r(st(i)),r(st(l)),r(st(s))]},Ut=({L:e,C:n,H:t})=>jt(e,n*Math.cos(t),n*Math.sin(t)).every(o=>o>=-1e-4&&o<=1+1e-4),Ee=e=>{const n=parseInt(e.replace("#",""),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]},an=(e,n,t)=>{let a=n-e;return a>Math.PI&&(a-=2*Math.PI),a<-Math.PI&&(a+=2*Math.PI),e+a*t},on=(e,n,t)=>{const o=e.C<1e-4?n.H:e.H,i=n.C<1e-4?e.H:n.H;return{L:e.L+(n.L-e.L)*t,C:e.C+(n.C-e.C)*t,H:an(o,i,t)}};function bt(e,n){if(e.length===0)return[];if(e.length===1){const o=je(e[0]);return Array.from({length:n},()=>o)}const t=[],a=e.length;for(let o=0;o<n;o++){const l=o/(n-1)*(a-1),s=Math.min(a-2,Math.floor(l)),r=l-s;t.push(je(on(e[s],e[s+1],r)))}return t}var lt=e=>Math.max(0,Math.min(1,e));function sn(e){return e.split("/")[0].trim().split(/[\s,]+/).filter(Boolean)}function pe(e,n=1){if(e===void 0||e==="none")return 0;const t=parseFloat(e);return Number.isFinite(t)?e.endsWith("%")?t/100*n:t:NaN}function Ht(e){if(e===void 0||e==="none")return 0;const n=parseFloat(e);return e.endsWith("rad")?n*180/Math.PI:e.endsWith("grad")?n*.9:e.endsWith("turn")?n*360:n}function ln(e,n,t){const a=l=>(l+e/30)%12,o=n*Math.min(t,1-t),i=l=>t-o*Math.max(-1,Math.min(a(l)-3,9-a(l),1));return[i(0),i(8),i(4)]}function cn(e){const n=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(e);if(n){let l=n[1];return l.length<=4&&(l=[...l].map(s=>s+s).join("")),Ee(l.slice(0,6))}const t=/^([a-z]+)\((.*)\)$/i.exec(e);if(!t)return null;const a=t[1].toLowerCase(),o=sn(t[2]);let i=null;if(a==="rgb"||a==="rgba")i=[pe(o[0],255)/255,pe(o[1],255)/255,pe(o[2],255)/255];else if(a==="hsl"||a==="hsla")i=ln((Ht(o[0])%360+360)%360,lt(pe(o[1],100)/100),lt(pe(o[2],100)/100));else if(a==="oklch")i=je({L:pe(o[0]),C:pe(o[1],.4),H:Ht(o[2])*Math.PI/180});else if(a==="oklab"){const l=pe(o[0]),s=pe(o[1],.4),r=pe(o[2],.4);i=je({L:l,C:Math.hypot(s,r),H:Math.atan2(r,s)})}return!i||i.some(l=>!Number.isFinite(l))?null:i.map(lt)}var ge;function un(e){if(typeof document>"u")return null;if(ge===void 0){const o=document.createElement("canvas");o.width=o.height=1;try{ge=o.getContext("2d",{willReadFrequently:!0})}catch{ge=null}}if(!ge||(ge.fillStyle="#010203",ge.fillStyle=e,ge.fillStyle==="#010203"&&e.toLowerCase()!=="#010203"))return null;ge.clearRect(0,0,1,1),ge.fillRect(0,0,1,1);const[n,t,a]=ge.getImageData(0,0,1,1).data;return[n/255,t/255,a/255]}function ft(e,n,t=0){const a=e.trim();if(!a||t>8)return null;const o=/^var\(\s*(--[\w-]+)\s*(?:,\s*([\s\S]*))?\)$/.exec(a);if(o){if(typeof document>"u")return null;const i=getComputedStyle(n??document.documentElement).getPropertyValue(o[1]).trim();return i?ft(i,n,t+1):o[2]?ft(o[2],n,t+1):null}return cn(a)??un(a)}var mt={red:"#FF3D7F",orange:"#FF7A1A",yellow:"#FFD600",green:"#C2FF3D",mint:"#00FFA8",teal:"#00E5D6",cyan:"#1FC8FF",blue:"#2E70FF",indigo:"#7B4FFF",purple:"#D33CFF",pink:"#FF3DC0",brown:"#D8A87B"};Object.fromEntries(Object.entries(mt).map(([e,n])=>[e,Oe(Ee(n))]));function dn(e,n){const t=i=>i[0][0]*(i[1][1]*i[2][2]-i[1][2]*i[2][1])-i[0][1]*(i[1][0]*i[2][2]-i[1][2]*i[2][0])+i[0][2]*(i[1][0]*i[2][1]-i[1][1]*i[2][0]),a=t(e);if(Math.abs(a)<1e-9)return null;const o=i=>e.map((l,s)=>l.map((r,c)=>c===i?n[s]:r));return[t(o(0))/a,t(o(1))/a,t(o(2))/a]}function wt(e){const n=e.length,t=.5,a=e.map((y,u)=>u/(n-1)),o=a.map(y=>Math.cos(2*Math.PI*t*y)),i=a.map(y=>Math.sin(2*Math.PI*t*y)),l=o.reduce((y,u)=>y+u,0),s=i.reduce((y,u)=>y+u,0),r=o.reduce((y,u)=>y+u*u,0),c=i.reduce((y,u)=>y+u*u,0),g=o.reduce((y,u,T)=>y+u*i[T],0),m=[[n,l,s],[l,r,g],[s,g,c]],v=y=>{const u=e.map(H=>H[y]),T=u.reduce((H,U)=>H+U,0),b=u.reduce((H,U,k)=>H+U*o[k],0),O=u.reduce((H,U,k)=>H+U*i[k],0),P=dn(m,[T,b,O]);if(!P)return{a:T/n,b:0,d:0};const[W,F,x]=P,R=Math.sqrt(F*F+x*x),X=(Math.atan2(-x,F)/(2*Math.PI)+1)%1;return{a:W,b:R,d:X}},w=v(0),L=v(1),p=v(2);return{a:[w.a,L.a,p.a],b:[w.b,L.b,p.b],c:[t,t,t],d:[w.d,L.d,p.d]}}var fn=(e,n)=>{const t=bt([Oe(Ee(e)),Oe(Ee(n))],17);return t[0]=Ee(e),t[t.length-1]=Ee(n),wt(t)};function _e(e){if(e.length===0)return fn(mt.indigo,mt.cyan);if(e.length===1)return{a:Ee(e[0]),b:[0,0,0],c:[1,1,1],d:[0,0,0]};const n=e.map(a=>Oe(Ee(a))),t=bt(n,17);return wt(t)}var Ge={spectrum:{a:[.74,.72,.76],b:[.5,.52,.48],c:[1,1,1],d:[.92,.25,.58]},prism:_e(["#00C0E8","#6155F5","#CB30E0"]),berry:_e(["#FF2D55","#CB30E0"]),lagoon:_e(["#0088FF","#00C0E8","#34C759"]),citrus:_e(["#34C759","#FFCC00","#FF8D28"]),azure:_e(["#00C0E8","#0088FF","#6155F5"]),ember:_e(["#FFCC00","#FF8D28","#FF2D55"])},mn=.65,zt=30*Math.PI/180;function Vt(e){const n=Math.min(1,Math.max(mn,e.L)),t={...e,L:n,C:e.L>0?e.C*Math.max(1,n/e.L):e.C};if(Ut(t))return t;let a=0,o=t.C;for(let i=0;i<16;i++){const l=(a+o)/2;Ut({...t,C:l})?a=l:o=l}return{...t,C:a}}function hn(e,n){const t=Array.isArray(e)?e:[e],a=[];for(const i of t){const l=ft(i,n);l?a.push(l):typeof document<"u"&&console.warn(`[glimm] "${i}" isn't a colour glimm can read; leaving it out of the palette`)}if(!a.length)return null;let o=a.map(i=>Vt(Oe(i)));if(o.length===1){const[i]=o;o=i.C<.02?[i,i]:[-zt,0,zt].map(l=>Vt({...i,H:i.H+l}))}return wt(bt(o,17))}function Ue(e,n){return e?typeof e=="string"&&Object.prototype.hasOwnProperty.call(Ge,e)?Ge[e]:typeof e=="string"||Array.isArray(e)?hn(e,n)??Ge.spectrum:e:Ge.spectrum}function ct(e,n,t,a){const o=s=>3*(1-s)*(1-s)*s*e+3*(1-s)*s*s*t+s*s*s,i=s=>3*(1-s)*(1-s)*s*n+3*(1-s)*s*s*a+s*s*s,l=s=>3*(1-4*s+3*s*s)*e+3*(2*s-3*s*s)*t+3*s*s;return s=>{if(s<=0)return 0;if(s>=1)return 1;let r=s;for(let c=0;c<8;c++){const g=o(r)-s;if(Math.abs(g)<1e-6)break;const m=l(r);if(Math.abs(m)<1e-6)break;r-=g/m}return i(r)}}var Wt={linear:e=>e,easeOutQuart:e=>1-Math.pow(1-e,4),easeOutCubic:e=>1-Math.pow(1-e,3),easeInCubic:e=>e*e*e,easeInOutCubic:e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,easeOutExpo:e=>e===1?1:1-Math.pow(2,-10*e),easeInOutQuint:e=>e<.5?16*e*e*e*e*e:1-Math.pow(-2*e+2,5)/2,snap:ct(1,0,.35,.95),ease:ct(.25,.1,.25,1),back:ct(.175,.885,.32,1.1)},pn=e=>e?typeof e=="function"?e:Wt[e]:Wt.easeOutQuart,gn=`
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`,vn=`
precision mediump float;
uniform vec2 uRes;
uniform float uFeather; // device px faded at the canvas edges, 0 = off
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
uniform float uBandTight;
uniform float uPosStart;
uniform float uPosEnd;
uniform float uHueShift;
uniform vec2  uDirV;     // the band's travel, a unit vector in device px (y up)
uniform vec2  uPerpV;    // across the travel, a unit vector in device px (y up)
uniform vec2  uAxisRange;  // min projection of the canvas on uDirV, and its length
uniform vec2  uCrossRange; // the same across it
uniform float uVertical;   // 1 when the travel is mostly up or down (for the hue only)
uniform float uWaveAmount;   // 0..2, multiplies edge wave displacement
uniform float uRippleAmount; // 0..2, multiplies vertical ripple intensity
uniform float uWaveSpeed;    // 0..3, multiplies all time-based motion
uniform float uBrightness;   // 0..1.5, scales the band's RGB before composite
uniform float uSwellAmount;  // 0..1, depth/iridescence intensity. 0 = flat band.
uniform float uCurve;        // how far the band's ends trail its middle, in travel-axis UV
uniform float uSpan;         // 0..1, share of the cross axis the band covers, centred
uniform float uCenter;       // where the curve and span centre on the cross axis, in UV
uniform vec3 uPalA;
uniform vec3 uPalB;
uniform vec3 uPalC;
uniform vec3 uPalD;

#define PI 3.14159265359

vec3 pal(in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d) {
  return a + b * cos(2.0 * PI * (c * t + d));
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  // Along the travel (0 where the band enters, 1 where it leaves) and across
  // it. Any direction, so a band can run from a corner as well as an edge.
  float axis  = (dot(gl_FragCoord.xy, uDirV) - uAxisRange.x) / uAxisRange.y;
  float cross = (dot(gl_FragCoord.xy, uPerpV) - uCrossRange.x) / uCrossRange.y;
  // The colours run along the screen's own axes, as they always have
  float hueAxis = mix(uv.x, uv.y, uVertical);

  float pos = uPosStart + uProgress * (uPosEnd - uPosStart);

  float tw = uTime * uWaveSpeed;

  // One shallow bend keeps the silhouette organic without reading as a
  // wave. It moves less than 0.5% of the viewport and drifts slowly enough
  // to feel shaped rather than animated; richer motion stays inside the
  // foil texture below instead of distorting the band's sides.
  float waveX = sin(cross * 4.2 + tw * 0.08 + 0.3) * 0.004;
  waveX *= uWaveAmount;

  // Curve: the ends trail the middle on a parabola, reaching uCurve at the
  // edges of the span. Span: the band covers only the middle of the cross
  // axis and fades out towards its ends.
  float c = (cross - uCenter) / max(0.5 * uSpan, 0.001);
  float cc = clamp(c, -1.0, 1.0);
  float lag = uCurve * cc * cc;
  float spanMask = uSpan >= 1.0 ? 1.0 : 1.0 - smoothstep(0.45, 1.0, abs(c));

  float d = (axis - pos) - waveX + lag;
  // Measured square to the band, not along its run: a curved band's slanted
  // ends would otherwise come out thinner than its middle, which then reads
  // as a bump of colour
  float bend = 2.0 * uCurve * cc / max(0.5 * uSpan, 0.001) * step(abs(c), 1.0) * uAxisRange.y / uCrossRange.y;
  d /= sqrt(1.0 + bend * bend);
  float band = exp(-d * d * uBandTight);

  // Analytic slope of the band's pseudo-elevation map along the travel
  // axis only. We deliberately ignore the cross-axis chain-rule term
  // (∂waveX/∂cross) — letting the high-frequency edge wobble leak into
  // the normal made iridescence shimmer at the wave's frequency, which
  // read as "too wavy". Keeping the cross slope at zero gives a clean
  // left→right hue sweep that matches the iOS name-drop feel.
  float dhDaxis = -2.0 * d * uBandTight * band;
  vec2 slope = dhDaxis * uDirV;

  // Synthesised surface normal. The 0.18 gain controls perceived
  // height — higher = steeper flanks, more dramatic iridescent shift.
  vec3 N = normalize(vec3(-slope.x * 0.18, slope.y * 0.18, 1.0));

  // Keep a short, faint wake behind the crest, in the travel direction.
  // The old saturating trail tinted the entire revealed page until fade-out.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind)
              * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;

  float midpointFocus = 4.0 * uProgress * (1.0 - uProgress);
  float halo = exp(-d * d * 2.5) * 0.05 * midpointFocus;
  float intensity = max(band, trail) * spanMask;
  intensity = clamp(intensity + halo * (1.0 - band), 0.0, 1.0);

  // Keep the crest continuous to the viewport edges. A vertical fade here
  // exposes the hard snapshot boundary at the top and bottom of a wipe.
  float vfade = 1.0;

  // Hue rotates with the synthesised normal — the trick that reads as
  // iOS-name-drop iridescence — but on a deliberately gentle scale so
  // the foil shift looks calm, not strobing.
  // Ripple changes the foil texture, not the edge geometry. Keeping those
  // responsibilities separate lets the band stay calm while its colour
  // still feels alive.
  float ripple = sin(cross * 12.0 + hueAxis * 3.0 + tw * 0.40)
               * 0.015 * uRippleAmount;
  float t = N.x * 0.12 + N.y * 0.08
          + hueAxis * 0.90 + cross * 0.16
          + ripple + uHueShift + uTime * 0.04;
  // Low-pass the cosine palette across neighbouring samples. This keeps
  // adjacent hues flowing into one another instead of forming hard colour
  // lanes when the surface normal changes around the crest.
  vec3 col = pal(t, uPalA, uPalB, uPalC, uPalD) * 0.50
           + pal(t - 0.18, uPalA, uPalB, uPalC, uPalD) * 0.25
           + pal(t + 0.18, uPalA, uPalB, uPalC, uPalD) * 0.25;
  col *= uBrightness;

  // Fixed key light + camera looking down +z. View-independent because
  // there's no real camera; this gives a stable highlight that travels
  // across the crest as the band moves, instead of one that wobbles with
  // viewport size.
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L = normalize(vec3(0.35, 0.55, 0.9));
  vec3 H = normalize(L + V);
  float NdotH = clamp(dot(N, H), 0.0, 1.0);
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - NdotV, 3.0);
  float spec    = pow(NdotH, 80.0);

  // Edge fade: as the band's traversal progress nears 0 or 1 (entering or
  // exiting the screen) the band reads at 20% alpha; at midpoint it's at
  // 100%. Softens the band's appearance/disappearance so it doesn't pop
  // into existence at full strength.
  float entryFade = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));

  // Body — palette colour where the band has presence. Premultiplied.
  float bodyA = intensity * vfade * uAlpha * entryFade;
  vec3  bodyPM = col * bodyA;

  // Highlights are emissive — they add light without occluding the page,
  // gated to the band's body so they only fire on the crest, not the wake.
  float highMask = band * spanMask * vfade * uAlpha * entryFade * uSwellAmount;
  vec3  highEmit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * highMask;
  float highA    = (fresnel * 0.4 + spec * 0.9) * highMask;

  // Fade to nothing at the canvas edges, so a sweep inside a container has

  // no hard border. Off (0) when the canvas fills the viewport.

  vec2 edgeDist = min(gl_FragCoord.xy, uRes - gl_FragCoord.xy);

  float edgeFade = uFeather > 0.0 ? smoothstep(0.0, uFeather, min(edgeDist.x, edgeDist.y)) : 1.0;

  gl_FragColor = vec4(bodyPM + highEmit, min(bodyA + highA, 1.0)) * edgeFade;
}
`;function $e(e,n=[.5,.5],t=1,a=1){switch(e){case"ltr":return[1,0];case"rtl":return[-1,0];case"ttb":return[0,1];case"btt":return[0,-1]}const o=(.5-n[0])*t,i=(.5-n[1])*a,l=Math.hypot(o,i);return l<1e-6?[1,0]:[o/l,i/l]}function Ye(e,n,t){const a=[[0,0],[n,0],[0,t],[n,t]];let o=[-e[1],e[0]];(o[0]<-1e-9||Math.abs(o[0])<=1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]);const i=a.map(([s,r])=>s*e[0]+r*e[1]),l=a.map(([s,r])=>s*o[0]+r*o[1]);return{dir:[e[0],e[1]],perp:o,axisMin:Math.min(...i),L:Math.max(1e-6,Math.max(...i)-Math.min(...i)),crossMin:Math.min(...l),A:Math.max(1e-6,Math.max(...l)-Math.min(...l)),angle:Math.atan2(e[0],-e[1])*180/Math.PI}}var Xt=e=>Math.max(.2,Math.sqrt(4.6/Math.max(.1,e)));function ht(e,n,t){return{start:-(t?Xt(e):.2),end:1+Xt(e)+Math.max(0,n)}}function bn(e,n,t,a){const o=$e(e.direction,e.origin,n,t),i=Ye([o[0],-o[1]],n,t),l=e.start+(e.end-e.start)*a,s=Math.max(.5*e.span,.001),r=(m,v)=>{const w=i.dir[0]*(i.axisMin+m*i.L)+i.perp[0]*(i.crossMin+v*i.A),L=i.dir[1]*(i.axisMin+m*i.L)+i.perp[1]*(i.crossMin+v*i.A);return[w,t-L]},c=[];for(let m=0;m<=32;m++){const v=-.02+1.04*m/32,w=Math.max(-1,Math.min(1,(v-e.center)/s));c.push(r(l-e.curve*w*w,v))}const g=3;return[...c,r(l+g,1.02),r(l+g,-.02)]}function qt(e={}){if(typeof window>"u")return null;const n=e.canvas??document.createElement("canvas"),t=n.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;const a=(d,N)=>{const _=t.createShader(d);return _?(t.shaderSource(_,N),t.compileShader(_),t.getShaderParameter(_,t.COMPILE_STATUS)?_:(console.error("[glimm] shader compile error:",t.getShaderInfoLog(_)),t.deleteShader(_),null)):null},o=a(t.VERTEX_SHADER,gn);if(!o)return null;const i=a(t.FRAGMENT_SHADER,vn);if(!i)return t.deleteShader(o),null;const l=t.createProgram();if(!l)return t.deleteShader(o),t.deleteShader(i),null;if(t.attachShader(l,o),t.attachShader(l,i),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))return console.error("[glimm] shader link error:",t.getProgramInfoLog(l)),t.deleteProgram(l),t.deleteShader(o),t.deleteShader(i),null;t.useProgram(l);const s=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const r=t.getAttribLocation(l,"a");t.enableVertexAttribArray(r),t.vertexAttribPointer(r,2,t.FLOAT,!1,0,0);const c=d=>t.getUniformLocation(l,d),g=c("uRes"),m=c("uFeather"),v=c("uTime"),w=c("uProgress"),L=c("uAlpha"),p=c("uBandTight"),y=c("uPosStart"),u=c("uPosEnd"),T=c("uHueShift"),b=c("uDirV"),O=c("uPerpV"),P=c("uAxisRange"),W=c("uCrossRange"),F=c("uVertical"),x=c("uWaveAmount"),R=c("uRippleAmount"),X=c("uWaveSpeed"),H=c("uBrightness"),U=c("uSwellAmount"),k=c("uCurve"),j=c("uSpan"),Q=c("uCenter"),de=c("uPalA"),we=c("uPalB"),ye=c("uPalC"),se=c("uPalD");t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);const z=(d,N,_)=>Math.max(N,Math.min(_,d)),f={progress:0,alpha:0,palette:e.palette??Ue(void 0),bandTight:z(e.bandTight??14,.1,200),direction:e.direction??"ltr",origin:e.origin??[.5,.5],waveAmount:z(e.waveAmount??0,0,2),rippleAmount:z(e.rippleAmount??1,0,2),waveSpeed:z(e.waveSpeed??1,0,3),brightness:z(e.brightness??1,0,1.5),swellAmount:z(e.swellAmount??.55,0,1),curve:e.curve??0,span:z(e.span??1,.05,1),center:e.center??.5},fe=Math.random()*.4;let me=e.feather??"auto",le=0,D=!1;const E=()=>{const d=Math.min(window.devicePixelRatio||1,2),N=n.getBoundingClientRect(),_=N.width>=window.innerWidth-1&&N.height>=window.innerHeight-1;D=!_,me==="auto"?le=_?0:Math.min(24,.15*Math.min(N.width,N.height))*d:le=Math.max(0,me)*d},S=()=>{E();const d=Math.min(window.devicePixelRatio||1,2),N=n.getBoundingClientRect(),_=Math.max(1,Math.round(N.width*d)),h=Math.max(1,Math.round(N.height*d));(n.width!==_||n.height!==h)&&(n.width=_,n.height=h,t.viewport(0,0,_,h))};S();const I=new ResizeObserver(S);I.observe(n);const V=performance.now();let q=0,te=!1;const Z=()=>{if(q=0,te||f.alpha===0)return;const d=(performance.now()-V)/1e3,N=ht(f.bandTight,f.curve,D),_=n.width,h=n.height,ne=$e(f.direction,f.origin,_,h),M=Ye([ne[0],-ne[1]],_,h);t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(g,n.width,n.height),t.uniform1f(m,le),t.uniform1f(v,d),t.uniform1f(w,f.progress),t.uniform1f(L,f.alpha),t.uniform1f(p,f.bandTight),t.uniform1f(y,N.start),t.uniform1f(u,N.end),t.uniform2f(b,M.dir[0],M.dir[1]),t.uniform2f(O,M.perp[0],M.perp[1]),t.uniform2f(P,M.axisMin,M.L),t.uniform2f(W,M.crossMin,M.A),t.uniform1f(F,Math.abs(ne[1])>Math.abs(ne[0])?1:0),t.uniform1f(x,f.waveAmount),t.uniform1f(R,f.rippleAmount),t.uniform1f(X,f.waveSpeed),t.uniform1f(H,f.brightness),t.uniform1f(U,f.swellAmount),t.uniform1f(k,f.curve),t.uniform1f(j,f.span),t.uniform1f(Q,f.center),t.uniform1f(T,fe),t.uniform3f(de,f.palette.a[0],f.palette.a[1],f.palette.a[2]),t.uniform3f(we,f.palette.b[0],f.palette.b[1],f.palette.b[2]),t.uniform3f(ye,f.palette.c[0],f.palette.c[1],f.palette.c[2]),t.uniform3f(se,f.palette.d[0],f.palette.d[1],f.palette.d[2]),t.drawArrays(t.TRIANGLE_STRIP,0,4),q=requestAnimationFrame(Z)};return{canvas:n,setProgress:d=>{f.progress=z(d,0,1)},setAlpha:d=>{te||(f.alpha=z(d,0,1.5),f.alpha>0?q||(q=requestAnimationFrame(Z)):(cancelAnimationFrame(q),q=0,t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)))},setPalette:d=>{f.palette=d},setBandTight:d=>{f.bandTight=z(d,.1,200)},setDirection:d=>{f.direction=d},setOrigin:d=>{f.origin=[d[0],d[1]]},setWaveAmount:d=>{f.waveAmount=z(d,0,2)},setRippleAmount:d=>{f.rippleAmount=z(d,0,2)},setWaveSpeed:d=>{f.waveSpeed=z(d,0,3)},setBrightness:d=>{f.brightness=z(d,0,1.5)},setSwellAmount:d=>{f.swellAmount=z(d,0,1)},setCenter:d=>{f.center=d},setCurve:d=>{f.curve=d},setSpan:d=>{f.span=z(d,.05,1)},setFeather:d=>{me=d,E()},getProgress:()=>f.progress,getTravel:()=>({direction:f.direction,origin:f.origin,curve:f.curve,span:f.span,center:f.center,...ht(f.bandTight,f.curve,D)}),getAlpha:()=>f.alpha,destroy:()=>{te||(te=!0,cancelAnimationFrame(q),I.disconnect(),t.deleteProgram(l),t.deleteBuffer(s),t.deleteShader(o),t.deleteShader(i))}}}var wn=e=>1-Math.pow(1-e,4),yn=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function qe(e,n={}){const t=Ne(n.sweepMs,1100,0),a=Ne(n.outroMs,220,0),o=Ne(n.midpoint,.56,0,1),i=pn(n.easing??"ease")??wn,l=Ne(n.peakAlpha,1,0,1.5);n.palette&&e.setPalette(Ue(n.palette)),n.bandTight!==void 0&&e.setBandTight(n.bandTight),n.direction&&e.setDirection(n.direction),n.origin&&e.setOrigin?.(n.origin),n.waveAmount!==void 0&&e.setWaveAmount(n.waveAmount),n.rippleAmount!==void 0&&e.setRippleAmount(n.rippleAmount),n.waveSpeed!==void 0&&e.setWaveSpeed(n.waveSpeed),n.brightness!==void 0&&e.setBrightness(n.brightness),n.swellAmount!==void 0&&e.setSwellAmount(n.swellAmount);let s=!1,r=0,c,g,m,v;const w=new Promise(u=>{v=u}),L=new Promise(u=>{g=u}),p=new Promise(u=>{m=u}),y=(u,T)=>new Promise((b,O)=>{c=b;const P=performance.now(),W=()=>{if(s){b();return}try{const F=u===0?1:Math.min(1,(performance.now()-P)/u);T(F),s||F===1?b():r=requestAnimationFrame(W)}catch(F){O(F)}};r=requestAnimationFrame(W)});return(async()=>{const u=e.getProgress(),T=u>=.999?0:Math.max(0,Math.min(1,u));e.setAlpha(l),e.setProgress(T);const b=1-T,O=Math.max(80,t*b);let P=!1,W=Promise.resolve();const F=()=>{P=!0,W=Promise.resolve().then(()=>{if(!s)return n.onMidpoint?.()}).then(()=>{}),W.then(g,x=>{console.error("[glimm] midpoint callback failed:",x),g()})};await y(O,x=>{const R=Ne(i(x),x,0,1),X=T+b*R;e.setProgress(X),!P&&X>=o&&F()}),!s&&(P||F(),await Promise.race([W.catch(()=>{}),w]),!s&&(await y(a,x=>e.setAlpha(l*(1-yn(x)))),!s&&(e.setProgress(0),n.onComplete?.(),m())))})().catch(u=>{console.error("[glimm] sweep callback failed:",u),s||(e.setAlpha(0),e.setProgress(0))}).finally(()=>{g(),m()}),{midpoint:L,done:p,cancel:()=>{s=!0,cancelAnimationFrame(r),c?.(),v(),g(),m()}}}function Ne(e,n,t,a=1/0){return Number.isFinite(e)?Math.max(t,Math.min(a,e)):n}function xn(e){const n=document.createElement("div");n.dataset.glimmCurtain="idle",n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"absolute",inset:"0",display:"none",pointerEvents:"none"}),e.prepend(n);let t="ltr",a,o={start:-.2,end:1.2},i=0,l="idle";const s=(c,g)=>{i=c,l=g,n.dataset.glimmCurtain=l;const m=(o.start+(o.end-o.start)*c)*100,v=t==="origin"?`${Ye($e("origin",a,e.clientWidth,e.clientHeight),e.clientWidth,e.clientHeight).angle.toFixed(2)}deg`:`to ${{ltr:"right",rtl:"left",ttb:"bottom",btt:"top"}[t]}`,w=l==="cover"?"#000":"transparent",L=l==="cover"?"transparent":"#000",p=`linear-gradient(${v}, ${w} ${m-3}%, ${L} ${m+3}%)`;n.style.maskImage=p,n.style.webkitMaskImage=p};return{element:n,begin(c,g,m){o=m??{start:-.2,end:1.2};const v=t===c&&(c!=="origin"||String(a)===String(g)),w=l==="cover"&&v?i:0;a=g;const L=l==="hold"||l==="reveal";return t=c,n.style.background=An(e),n.style.display="block",s(L?1:w,"cover"),L?1:w},update:s,hold(){l="hold",i=1,n.dataset.glimmCurtain=l,n.style.maskImage="none",n.style.webkitMaskImage="none"},hide:()=>{l="idle",i=0,n.dataset.glimmCurtain=l,n.style.display="none"},destroy(){n.remove()}}}function An(e){for(let n=e.parentElement;n;n=n.parentElement){const t=getComputedStyle(n).backgroundColor;if(!t||t==="transparent")continue;const a=t.startsWith("rgba(")||t.includes("/")?t.match(/(?:,|\/)\s*([\d.]+%?)\s*\)$/)?.[1]:void 0;if(!(a&&parseFloat(a)<(a.endsWith("%")?100:1)))return t}return getComputedStyle(document.documentElement).colorScheme==="dark"?"#111":"#fff"}var Tn=200;function $t(e,n,t,a){const o=new AbortController;let i,l=!1,s,r;const c=new Promise(u=>{s=u}),g=new Promise(u=>{r=u}),m=Number.isFinite(a.sweepMs)?Math.max(0,a.sweepMs):1100,v=Number.isFinite(a.midpoint)?Math.max(.1,Math.min(.9,a.midpoint)):.56;a.direction&&e.setDirection(a.direction),a.origin&&e.setOrigin?.(a.origin),a.bandTight!==void 0&&e.setBandTight(a.bandTight);const w=n.begin(a.direction??"ltr",a.origin,e.getTravel?.());let L=!1,p=!1;const y=u=>{l=!0,o.abort(),i?.cancel(),u||(n.hide(),e.setAlpha(0),e.setProgress(0)),s(),r()};return(async()=>{const u={...e,getProgress:()=>0,setProgress:b=>{L||(n.update(w+(1-w)*b,"cover"),e.setProgress(w+(1-w)*b))}};if(i=qe(u,{...a,sweepMs:w>=1?0:m*v,outroMs:0,midpoint:1,onComplete:void 0,onMidpoint:async()=>{if(L=!0,n.hold(),e.setAlpha(0),await pt(o.signal),l)return;let b,O;try{const P=Yt(t(o.signal),o.signal);!await Promise.race([P.then(()=>!0),new Promise(F=>{O=setTimeout(()=>F(!1),Tn)})])&&!l&&(p=!0,n.hide()),await Promise.race([P,new Promise(F=>{b=setTimeout(()=>{console.warn("[glimm] content commit timed out; releasing the curtain"),o.abort(),F()},8e3)})])}catch(P){console.error("[glimm] content commit failed:",P)}finally{clearTimeout(b),clearTimeout(O)}l||await pt(o.signal),s()}}),await i.done,l)return;const T={...e,getProgress:()=>0,setProgress:b=>{p||n.update(b,"reveal"),e.setProgress(b)}};i=qe(T,{...a,sweepMs:m*(1-v),midpoint:1,onMidpoint:()=>n.hide(),onComplete:void 0}),await i.done,l||(n.hide(),a.onComplete?.())})().catch(u=>{console.error("[glimm] covered sweep failed:",u),l||(n.hide(),e.setAlpha(0))}).finally(()=>{s(),r()}),{midpoint:c,done:g,cancel:()=>y(!1),interrupt:()=>y(!0)}}function pt(e){return new Promise(n=>{if(e.aborted){n();return}let t=0;const a=()=>{cancelAnimationFrame(t),e.removeEventListener("abort",a),n()};e.addEventListener("abort",a,{once:!0}),t=requestAnimationFrame(()=>{t=requestAnimationFrame(a)})})}function Yt(e,n){return new Promise((t,a)=>{const o=()=>{n.removeEventListener("abort",o),t()};n.addEventListener("abort",o,{once:!0}),e.then(o,i=>{n.removeEventListener("abort",o),a(i)}),n.aborted&&o()})}var Ce,En=200,Gt=["pointerdown","wheel","keydown"];function Mn(e){const n=o=>{if(a(),o.target!==document.documentElement)return;const i=document.elementFromPoint(e.clientX,e.clientY);if(!(i instanceof HTMLElement)||i===document.documentElement)return;o.stopImmediatePropagation(),i.closest('a[href], button, input, select, textarea, summary, [tabindex], [contenteditable=""], [contenteditable="true"]')?.focus({preventScroll:!0}),i.click()},t=setTimeout(()=>a(),1500),a=()=>{clearTimeout(t),removeEventListener("click",n,!0)};addEventListener("click",n,!0)}function Pn(e,n,t,a){Ce?.();const o=new AbortController,i=document.documentElement,l=n.element.parentElement;let s=!1,r,c,g,m;const v=new Promise(R=>{g=R}),w=new Promise(R=>{m=R});let L;const p=R=>L??(L=t(R)),y=document.createElement("style");y.textContent=`
    html[data-glimm-transition] { view-transition-name: root !important; }
    html[data-glimm-transition] * { view-transition-name: none !important; }
    html[data-glimm-transition] [data-glimm-layer] { view-transition-name: glimm-layer !important; }
    @keyframes glimm-snapshot-hold { from { opacity: 1 } to { opacity: 1 } }
    html[data-glimm-transition]::view-transition { pointer-events: none; }
    html[data-glimm-transition]::view-transition-group(*) {
      animation: glimm-snapshot-hold 86400s linear both;
    }
    html[data-glimm-transition]::view-transition-image-pair(*) { isolation: auto; }
    html[data-glimm-transition]::view-transition-old(*),
    html[data-glimm-transition]::view-transition-new(*) {
      animation: none; mix-blend-mode: normal; opacity: 1;
    }
    html[data-glimm-transition]::view-transition-old(root) { z-index: 2; }
    html[data-glimm-transition]::view-transition-new(root) {
      z-index: 1;
    }
    html[data-glimm-transition]::view-transition-group(glimm-layer) { z-index: 2147483647; }
    html[data-glimm-transition]::view-transition-old(glimm-layer) { display: none; }
  `;let u,T=!1;const b=R=>{if(!u){const X=e.getTravel?.();let H;if(X){const U=k=>`polygon(${bn(X,innerWidth,innerHeight,k).map(([j,Q])=>`${j.toFixed(1)}px ${Q.toFixed(1)}px`).join(", ")})`;H=[U(0),U(1)]}else{const U={ltr:[0,0,0,1],rtl:[0,1,0,0],ttb:[1,0,0,0],btt:[0,0,1,0],origin:[0,0,0,1]}[a.direction??"ltr"],k=j=>`inset(${U.map(Q=>Q*j+"%").join(" ")})`;H=[k(0),k(100)]}try{u=i.animate({clipPath:H},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(root)"}),u.pause()}catch{return}T=!!X}u.currentTime=(T?Math.max(0,Math.min(1,R)):Math.max(0,Math.min(1,-.2+R*1.4)))*1e3},O=()=>Gt.forEach(R=>removeEventListener(R,F,!0)),P=()=>{y.remove(),O(),u?.cancel(),Ce===x&&(Ce=void 0,i.removeAttribute("data-glimm-transition"),l.removeAttribute("data-glimm-layer"))};let W=!1;const F=R=>{W||s||(W=!0,O(),r?.skipTransition(),R instanceof PointerEvent&&R.isPrimary&&R.button===0&&Mn(R))},x=()=>{s||(s=!0,o.abort(),c?.cancel(),r?.skipTransition(),e.setAlpha(0),n.hide(),P(),g(),m())};return Ce=x,a.direction&&e.setDirection(a.direction),a.origin&&e.setOrigin?.(a.origin),a.bandTight!==void 0&&e.setBandTight(a.bandTight),n.hide(),e.setAlpha(0),e.setProgress(0),i.setAttribute("data-glimm-transition",""),l.setAttribute("data-glimm-layer",""),document.head.append(y),(async()=>{let R,X;try{r=document.startViewTransition(async()=>{if(s)return;const k=Yt(p(o.signal),o.signal),j=await Promise.race([k.then(()=>!0),new Promise(Q=>{R=setTimeout(()=>Q(!1),En)})]);clearTimeout(R),j||(X=k,k.catch(()=>{}))}),r.updateCallbackDone.catch(()=>{}),r.finished.catch(()=>{}),await r.ready}catch{if(clearTimeout(R),r?.skipTransition(),s)return;P(),c=$t(e,n,p,a),c.midpoint.then(g),await c.done;return}if(s)return;if(X){r.skipTransition(),P(),Ce=x;try{await Promise.race([X,new Promise(k=>{R=setTimeout(()=>{console.warn("[glimm] content commit timed out; skipping the sweep"),x(),k()},8e3)})])}finally{clearTimeout(R)}if(s||(await pt(o.signal),s))return;c=qe(e,a),c.midpoint.then(g),await c.done,Ce===x&&(Ce=void 0);return}Gt.forEach(k=>addEventListener(k,F,{capture:!0,passive:!0})),b(0);let H=!1;r.finished.then(()=>{!H&&!s&&!W&&x()});const U={...e,setProgress:k=>{b(k),e.setProgress(k)}};c=qe(U,{...a,onComplete:void 0}),c.midpoint.then(g),await c.done,!s&&(b(1),H=!0,r.skipTransition(),await r.finished,s||(P(),a.onComplete?.()))})().catch(R=>{console.error("[glimm] masked sweep failed:",R),x()}).finally(()=>{g(),m()}),{midpoint:v,done:w,cancel:x,interrupt:x}}var Rn=A.createContext(null),Sn=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function Cn({children:e,...n}){const t=A.useRef(null),a=A.useRef(null),o=A.useRef(null),i=A.useRef(null),[l,s]=A.useTransition(),[r,c]=A.useState(0),g=A.useRef(0),m=A.useRef(new Map);A.useEffect(()=>{if(!l)for(const[u,T]of m.current)u<=r&&T()},[r,l]);const v=(u,T)=>{if(T.aborted)return Promise.resolve();const b=++g.current;let O,P;const W=new Promise(F=>{P=()=>{m.current.delete(b),T.removeEventListener("abort",P),F()},m.current.set(b,P),T.addEventListener("abort",P,{once:!0})});try{s(()=>{O=u(),c(b)})}catch(F){return P(),Promise.reject(F)}return Promise.all([W,O]).then(()=>{})},w=A.useRef(n);A.useEffect(()=>{w.current=n},[n]);const L=()=>{if(a.current)return a.current;const u=t.current;if(!u)return null;const T=document.createElement("canvas");T.setAttribute("aria-hidden","true"),Object.assign(T.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),u.appendChild(T);const b=w.current,P=(b.shaderFactory??qt)({canvas:T,palette:Ue(b.palette),bandTight:b.bandTight,direction:b.direction,origin:b.origin});return P?(i.current=xn(u),a.current=P,b.onController?.(P),P):(T.remove(),null)};A.useEffect(()=>()=>{o.current?.cancel(),i.current?.destroy(),i.current=null;for(const u of m.current.values())u();a.current?.destroy(),a.current?.canvas.remove(),a.current=null},[]);const p=A.useMemo(()=>(u,T)=>{const b=w.current;o.current?.interrupt?o.current.interrupt():o.current?.cancel(),o.current=null;const O=()=>{i.current?.hide(),a.current?.setAlpha(0),a.current?.setProgress(0);let x=!1,R;const X=new Promise(j=>{R=j}),H=Promise.resolve().then(async()=>{x||(await u(),!x&&(await T?.onMidpoint?.(),x||T?.onComplete?.()))}).catch(j=>{console.error("[glimm] navigation callback failed:",j)}),U=Promise.race([H,X]),k={midpoint:U,done:U,cancel:()=>{x=!0,R()}};return o.current=k,U.then(()=>{o.current===k&&(o.current=null)}),k};if(b.reducedMotion!=="sweep"&&Sn())return O();const P=L();if(!P)return O();const F=(typeof document.startViewTransition=="function"?Pn:$t)(P,i.current,async x=>{await v(u,x),x.aborted||await T?.onMidpoint?.()},{...b,...T,onMidpoint:void 0});return o.current=F,F.done.finally(()=>{o.current===F&&(o.current=null)}),F},[]),y=A.useMemo(()=>({sweep:p,defaults:n}),[p,n]);return ee.jsxs(Rn.Provider,{value:y,children:[e,ee.jsx("div",{ref:t,"aria-hidden":!0,style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:n.zIndex??9999}})]})}var gt="glimm:page-effect",vt="glimm:page-effect";function Fn(){try{return localStorage.getItem(gt)!=="off"}catch{return!0}}function kn(e){try{e?localStorage.removeItem(gt):localStorage.setItem(gt,"off")}catch{}window.dispatchEvent(new Event(vt))}function Dn(e){return window.addEventListener(vt,e),window.addEventListener("storage",e),()=>{window.removeEventListener(vt,e),window.removeEventListener("storage",e)}}function Ln(){return[A.useSyncExternalStore(Dn,Fn,()=>!0),kn]}function In(){if(typeof document>"u")return!1;const e=document.createElement("canvas");return e.setAttribute("content","drawable"),e.content==="drawable"}var _n=220,Bn=90,ut=.08,Nn=120,On=440,Un=.32,Hn=400,zn=700,Vn=320,Wn=140,Xn=160,Gn=160,jn=120,qn=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,$n=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uNew;
uniform sampler2D uOld;
uniform vec2  uRes;     // CSS px
uniform float uDpr;
uniform vec2  uO;       // origin, CSS px
uniform vec2  uDir;     // the band's travel, a unit vector
uniform vec2  uPerp;    // across the travel, a unit vector
uniform vec4  uFrame;   // where the box starts along the travel, its length; the same across it
uniform float uScale;   // 0..1, how hard the content moves, by box size
uniform float uDim;     // 0..1, how much the rest dims while gathering
uniform float uGather;  // 0..1, pull towards the origin
uniform float uHaze;    // 0..1, how much the gather softens (none in a long hold)
uniform float uFront;   // the band's crest, CSS px along the travel axis
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform float uCurve;   // the band's curve, as a fraction of the travel length
uniform float uSpan;    // 0..1, share of the cross axis the band covers
uniform float uCenter;  // where the curve and span centre on the cross axis, 0..1
uniform float uBurst;   // 1 once the run has started (old/new split on)
uniform float uActive;

vec4 page(vec2 p, bool isNew, float lod) {
  vec2 uv = clamp(p / uRes, vec2(0.0), vec2(1.0));
  return isNew ? textureLod(uNew, uv, lod) : textureLod(uOld, uv, lod);
}

vec4 soft(vec2 p, bool isNew, float r) {
  if (r < 0.4) return page(p, isNew, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, isNew, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, isNew, lod);
  }
  return acc / 16.0;
}

void main() {
  if (uActive < 0.5) { outColor = texture(uNew, vUV); return; }
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  float span = min(uRes.x, uRes.y);

  // Gather: sample further out near the origin, so the content there is
  // drawn in towards it. The softening rings it: the origin is usually what
  // was just pressed, so that stays readable, and the blur comes in around it.
  float near = exp(-dist / (0.45 * span));
  vec2 sp = px + d * uGather * 0.16 * near;
  float blur = uHaze * 16.0 * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * span, dist);

  // Along and across the band's travel
  vec2 dir = uDir;
  float L = uFrame.y;
  // Distance travelled from the edge (or corner) the band enters by
  float al = dot(px, dir) - uFrame.x;
  float ac = dot(px, uPerp) - uFrame.z;
  float A = uFrame.w;

  // The crest pushes the content on as it passes and a weaker trough
  // behind it pulls back, so the surface ripples and springs flat.
  // Follows the band's curve and span: the ends trail the middle, and the
  // effect fades out towards the ends of the span.
  float c = (ac / A - uCenter) / (0.5 * uSpan);
  float cc = clamp(c, -1.0, 1.0);
  float spanMask = uSpan >= 1.0 ? 1.0 : 1.0 - smoothstep(0.45, 1.0, abs(c));
  float lag = uCurve * cc * cc * L;
  float front = uFront - lag;
  // Square to the band, as the band is drawn: the slanted ends of a curved
  // band move the content as far as its middle does
  float bend = 2.0 * uCurve * cc / (0.5 * uSpan) * step(abs(c), 1.0) * L / A;
  float u = (al - front) / uWidth / sqrt(1.0 + bend * bend);
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  float push = (crest * 22.0 - trough * 8.0) * uRing * spanMask * uScale;
  sp -= dir * push;
  // Our progressive blur: heaviest just behind the crest, easing out ahead
  // of it and over a longer run behind, as in the band.
  float bu = u * 0.5;
  blur += 14.0 * uScale * uRing * spanMask * exp(-pow((bu + 0.2) / 0.9, 2.0));

  // Old and new meet in a soft dissolve rather than a line, widest beyond
  // the band's span where nothing else covers it. The split straightens
  // out as the ripple fades, so the far corners have turned over by the
  // time the band has gone. Before the burst it's all the live page.
  float zone = uWidth * (1.2 + 3.0 * (1.0 - spanMask));
  float mixNew = uBurst < 0.5 ? 1.0 : 1.0 - smoothstep(-zone, zone, al - (uFront - lag * uRing));
  vec4 col;
  if (mixNew > 0.999) col = soft(sp, true, blur);
  else if (mixNew < 0.001) col = soft(sp, false, blur);
  else col = mix(soft(sp, false, blur), soft(sp, true, blur), mixNew);

  // A hairline of colour either side of the crest, as soft as the content
  // around it: sharp channels over a blurred one fringe small details.
  float split = crest * uRing * spanMask * 2.0 * uScale;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    // Blended like the rest: taking these two from one page or the other drew
    // a hard green and magenta line wherever old and new differ
    col.r = mix(page(sp + dir * split, false, lod).r, page(sp + dir * split, true, lod).r, mixNew);
    col.b = mix(page(sp - dir * split, false, lod).b, page(sp - dir * split, true, lod).b, mixNew);
  }

  // While it gathers, the rest of the page dims slightly (full-page boxes
  // only: on a smaller box the dim would outline it).
  col.rgb *= 1.0 - 0.09 * uDim * uGather * (1.0 - near);

  // Premultiplied, so a box taller than its content stays clear below it
  outColor = vec4(min(col.rgb, vec3(col.a)), col.a);
}`,Kt={gather:0,haze:0,front:0,width:1,curve:0,span:1,center:.5,dir:[0,1],perp:[1,0],frame:[0,1,0,1],scale:1,dim:0,ring:0,burst:!1,active:!1},Yn=A.forwardRef(function({children:n,style:t,origin:a=[.5,0],originOffset:o=[0,-12],direction:i="ttb",gatherMs:l=620,sweepMs:s=1600,fade:r,intensity:c=1,palette:g,bandTight:m=28,peakAlpha:v=1.1,brightness:w=1.15,swellAmount:L=.15,curve:p=0,span:y=1,pageEffect:u=!0},T){const b=g,[O]=Ln(),[P,W]=A.useState(!1);A.useEffect(()=>{W(u&&O&&In())},[u,O]);const F=A.useRef(null),x=A.useRef(null),R=A.useRef(null),X=A.useRef(null),H=A.useRef(null);Kn({enabled:P,surfaceRef:F,shellRef:X,pageRef:H,onFail:A.useCallback(()=>W(!1),[])});const U=A.useRef(null),k=A.useRef(null),j=A.useRef(null),Q=A.useRef(null),de=A.useRef(0),we=A.useRef(null),ye=A.useRef({gather:0,strength:0,progress:0,origin:null}),se=A.useRef({palette:b,bandTight:m,peakAlpha:v,brightness:w,swellAmount:L,curve:p,span:y,origin:a,originOffset:o,direction:i,gatherMs:l,sweepMs:s,fade:r,intensity:c});se.current={palette:b,bandTight:m,peakAlpha:v,brightness:w,swellAmount:L,curve:p,span:y,origin:a,originOffset:o,direction:i,gatherMs:l,sweepMs:s,fade:r,intensity:c},A.useEffect(()=>()=>{cancelAnimationFrame(de.current),we.current&&(we.current.done=!0),j.current?.remove(),Q.current?.destroy(),Q.current=null},[]),A.useImperativeHandle(T,()=>({play(E={}){const S=we.current;if(S&&!S.done){if(document.hidden)return S.abort(),D(E);if(S.begun){const V=E.work?.();V&&(V.catch(()=>{}),E={...E,work:()=>V});let q;if(!V&&!E.anticipate){F.current?.hold(!0),F.current||(R.current=le(x.current));const{change:Z}=E;q={settled:Z?ot.flushSync(()=>Z(void 0)):void 0}}const te=me();return S.fastForward(),S.dropQueued?.(),S.dropQueued=E.onLeave,S.next=()=>te.attach(D(E,!1,q)),te}const I=S.committed;return S.abort(),D(E,I)}return D(E)}}),[]);function z(){const E=j.current,S=k.current;if(!E||!S)return;const I=S.getBoundingClientRect();E.style.transform=`translate(${I.left}px, ${I.top}px)`,E.style.width=I.width+"px",E.style.height=I.height+"px"}function f(){const E=U.current,S=k.current;if(j.current||!E||!S?.parentElement?.closest('canvas[content="drawable"]'))return;const I=document.createElement("div");I.style.cssText="position:fixed;left:0;top:0;z-index:1000;pointer-events:none;overflow:hidden",I.style.borderRadius=getComputedStyle(S).borderRadius,document.body.appendChild(I),I.appendChild(E),j.current=I,z()}function fe(){const E=U.current,S=k.current;!j.current||!E||!S||(S.appendChild(E),j.current.remove(),j.current=null)}function me(){let E=null,S=!1,I=!1;return{fastForward(){S=!0,E?.fastForward()},cancel(){I=!0,E?.cancel()},attach(V){E=V,I?V.cancel():S&&V.fastForward()}}}function le(E=null){const S=H.current,I=X.current;if(!S||!I)return null;const V=S.cloneNode(!0);V.inert=!0,V.setAttribute("aria-hidden","true"),V.setAttribute("data-glimm-frozen",""),Object.assign(V.style,{position:"absolute",inset:"0",zIndex:"1",pointerEvents:"none"});const q=document.createElement("style");q.textContent="[data-glimm-frozen] *{animation:none!important;transition:none!important}",V.appendChild(q),I.insertBefore(V,E);const te=S.querySelectorAll("*"),Z=V.querySelectorAll("*");return te.forEach((d,N)=>{(d.scrollTop||d.scrollLeft)&&(Z[N].scrollTop=d.scrollTop,Z[N].scrollLeft=d.scrollLeft),(d instanceof HTMLInputElement||d instanceof HTMLTextAreaElement)&&(Z[N].value=d.value)}),V}function D({work:E,change:S,anticipate:I,at:V,fromOld:q,onBurst:te,onFail:Z,onLeave:d},N=!1,_){cancelAnimationFrame(de.current);const h=se.current,ne=U.current,M=ne?.clientWidth??0,J=ne?.clientHeight??0,[re,Fe]=V??[h.origin[0]*M+h.originOffset[0],h.origin[1]*J+h.originOffset[1]],xe=h.direction==="origin",Me=h.direction==="ltr"||h.direction==="rtl",Ke=[re/Math.max(1,M),Fe/Math.max(1,J)],yt=(C,G)=>xe?.5:Me?G/Math.max(1,J):C/Math.max(1,M),xt=C=>Me?1-C:C;!Q.current&&ne&&(Q.current=qt({canvas:ne,palette:Ue(h.palette,k.current),bandTight:h.bandTight,direction:h.direction,origin:Ke,brightness:h.brightness,swellAmount:h.swellAmount,curve:h.curve,span:h.span,center:xt(yt(re,Fe))}));const ae=Q.current;ae?.setPalette(Ue(h.palette,k.current)),ae?.setDirection(h.direction),ae?.setOrigin?.(Ke),ae?.setBandTight(h.bandTight),ae?.setBrightness(h.brightness),ae?.setSwellAmount(h.swellAmount),ae?.setCurve?.(h.curve),ae?.setSpan?.(h.span);const Pe=F.current,He=!Pe,B={committed:!1,begun:!1,done:!1,fastForward(){},cancel(){},abort(){}};we.current=B;let At=!1;const Tt=()=>{At||(At=!0,te?.())},ze=()=>{ae?.setAlpha(0),Pe?.set(Kt),x.current?.remove(),x.current=null,fe(),ye.current={gather:0,strength:0,progress:0,origin:null}},ke=()=>{B.done||(B.done=!0,B.committed&&Tt(),d?.(),B.next?.())};if(B.abort=()=>{cancelAnimationFrame(de.current),B.done||(B.done=!0,d?.())},!ae||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches){ze();let C=!0;return B.cancel=()=>{B.committed||(C=!1,ke())},B.abort=()=>{C=!1,B.done=!0,d?.()},Promise.resolve(E?.()).then(G=>{!C||B.done||(B.committed=!0,ot.flushSync(()=>{S?.(G)}),ke())},G=>{C&&!B.done&&(Z?.(G),ke())}),B}f();const Ae=Ye($e(h.direction,Ke,M,J),M,J),Et=Ae.L,Mt=ne.getBoundingClientRect(),Pt=Mt.width>=innerWidth-1&&Mt.height>=innerHeight-1,Qe=ht(h.bandTight,h.curve,!Pt),Rt=C=>(Qe.start+(Qe.end-Qe.start)*C)*Et,St=.5*Et/Math.sqrt(h.bandTight),Zt=Math.min(1,Math.max(.25,Math.min(M,J)/600))*h.intensity,Jt=C=>{if(!h.fade)return 1;const G=Math.min(1,Math.max(0,(C-h.fade[0])/(h.fade[1]-h.fade[0])));return 1-G*G*(3-2*G)},en={width:St,curve:h.curve,span:h.span,dir:Ae.dir,perp:Ae.perp,frame:[Ae.axisMin,Ae.L,Ae.crossMin,Ae.A],scale:Zt,dim:Pt?1:0};q&&!N&&Pe?.snapshot();const Ze=h.gatherMs,oe=C=>C*C*(3-2*C),ve=C=>Math.min(1,Math.max(0,C)),Te=ye.current,De=Te.gather>.01||Te.strength>.01,Re=De?Te.origin:null,Je=performance.now();let Be=null,Ve=0,We=0,Ct=!!q||N,Se=null,Ft=0,kt=0,be=null,et=1,Dt=1,Le=null,Xe=0,tt=!1;const Lt=h.sweepMs;let nt=0,$={gather:De?Te.gather:0,haze:De?Te.gather:0,progress:De?Te.progress:0,strength:De?Te.strength:0};const It=()=>{const C=Re?oe(ve((performance.now()-Je)/Gn)):1,G=Re?Re[0]+(re-Re[0])*C:re,K=Re?Re[1]+(Fe-Re[1])*C:Fe,he=yt(G,K);if(z(),ae.setCenter?.(xt(he)),ae.setProgress($.progress),ae.setAlpha($.strength*h.peakAlpha),x.current){const ce=Rt($.progress),ue=St*.4,Y=`linear-gradient(${Ae.angle.toFixed(2)}deg, transparent ${ce-ue}px, #000 ${ce+ue}px)`;x.current.style.maskImage=Y,x.current.style.webkitMaskImage=Y}Pe?.setOrigin(G,K),Pe?.set({...en,center:he,gather:$.gather,haze:$.haze,front:Rt($.progress),ring:be!==null?$.strength*oe(ve((performance.now()-be)/jn)):0,burst:Ct,active:!0}),ye.current={gather:$.gather,strength:$.strength,progress:$.progress,origin:[G,K]}},_t=()=>{B.begun=!0,be=performance.now(),et=$.strength,Dt=$.gather,tt&&(Le=be,Xe=0)},rt=()=>{if(!(B.done||Be!==null||Se!==null)){if(document.hidden){cancelAnimationFrame(de.current),ze(),ke();return}Be=performance.now(),Ve=$.gather,nt=$.haze,He||tt||Be-Je<Nn?_t():We=On*(1-Ve)}};function at(){Se=performance.now(),Ft=$.gather,kt=$.strength}const Bt=C=>{if(B.committed)return;B.committed=!0,!q&&!N&&Pe?.snapshot(),He&&!q&&(_?(x.current=R.current,R.current=null):!N&&S&&(x.current=le())),Ct=!0,It();let G;if(_)G=_.settled,Pe?.hold(!1);else try{G=S?ot.flushSync(()=>S(C)):void 0}catch(K){throw at(),K}G&&typeof G.then=="function"?G.catch(()=>{}).then(()=>requestAnimationFrame(()=>requestAnimationFrame(rt))):rt()};B.cancel=()=>{!B.committed&&!B.done&&Se===null&&at()},B.fastForward=()=>{if(be===null){We=0,tt=!0;return}Le===null&&(Le=performance.now(),Xe=Math.min(1,(Le-be)/Lt))};const Nt=()=>{const C=performance.now(),G=C-Je;let K,he,ce,ue;if(Se!==null){const Y=ve((C-Se)/Vn);if(K=Ft*(1-Y)**2,he=Math.min($.haze,K),ce=$.progress,ue=kt*(1-Y)**2,Y>=1){ze(),ke();return}}else if(be===null&&He)K=0,he=0,ce=0,ue=0;else if(be===null){const Y=ve(G/Ze),ie=De?Te:{gather:0,strength:0,progress:0};if(K=ie.gather+((E?Un:1)-ie.gather)*oe(Y)*Y,he=E?ie.gather*(1-oe(Y)):K*(1-oe(ve((G-Ze-Hn)/zn))),ue=ie.strength+((E?.55:1)-ie.strength)*oe(Y),ce=ie.progress+(ut-ie.progress)*oe(Y),Be!==null){const Ie=We>0?ve((C-Be)/We):1;K=Ve+(1-Ve)*oe(Ie),he=nt+(1-nt)*oe(Ie),ue=Math.max(ue,oe(Ie)),$={gather:K,haze:he,progress:ce,strength:ue},Ie>=1&&_t()}}else{const Y=C-be;Y>=Bn&&Tt(),K=Dt*Math.max(0,1-Y/_n)**2,he=K;let ie=ve(Y/Lt);Le!==null&&(ie=Xe+(1-Xe)*oe(ve((C-Le)/Xn))),ce=ut+(1-ut)*(1-(1-ie)**2.4);const Ie=et+(1-et)*oe(ve(Y/Wn));if(ue=(1-ie)**1.2*Jt(ce)*Ie,ie>=1||h.fade&&ce>=h.fade[1]){ze(),ke();return}}$={gather:K,haze:he,progress:ce,strength:ue},It(),de.current=requestAnimationFrame(Nt)};de.current=requestAnimationFrame(Nt);const Ot=_?null:E??(I&&!He?()=>new Promise(C=>setTimeout(C,Ze)):null);return Ot?new Promise(C=>C(Ot())).then(C=>{!B.done&&Se===null&&Bt(C)},C=>{B.done||Se!==null||(Z?.(C),N?rt():at())}):Bt(void 0),B}return ee.jsxs("div",{ref:k,style:{position:"relative",overflow:"hidden",isolation:"isolate",...t},children:[ee.jsx("div",{ref:X,style:{position:"relative",width:"100%",height:"100%"},children:ee.jsx("div",{ref:H,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden"},children:n})}),ee.jsx("canvas",{ref:U,"aria-hidden":!0,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",pointerEvents:"none"}})]})});function Kn({enabled:e,surfaceRef:n,shellRef:t,pageRef:a,onFail:o}){A.useEffect(()=>{if(!e)return;const i=t.current,l=a.current,s=document.createElement("canvas");s.setAttribute("content","drawable"),s.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";const r=s.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1});if(!r){o();return}l.setAttribute("drawable",""),i.appendChild(s),s.appendChild(l);const c=r,g=s,m=(M,J)=>{const re=r.createShader(M);return r.shaderSource(re,J),r.compileShader(re),r.getShaderParameter(re,r.COMPILE_STATUS)||console.error("[glimm]",r.getShaderInfoLog(re)),re},v=r.createProgram();r.attachShader(v,m(r.VERTEX_SHADER,qn)),r.attachShader(v,m(r.FRAGMENT_SHADER,$n)),r.linkProgram(v),r.useProgram(v);const w=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,w),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW);const L=r.getAttribLocation(v,"aPos");r.enableVertexAttribArray(L),r.vertexAttribPointer(L,2,r.FLOAT,!1,0,0);const p=M=>r.getUniformLocation(v,M),y=p("uRes"),u=p("uDpr"),T=p("uO"),b=p("uGather"),O=p("uHaze"),P=p("uFront"),W=p("uCurve"),F=p("uSpan"),x=p("uCenter"),R=p("uPerp"),X=p("uFrame"),H=p("uDir"),U=p("uScale"),k=p("uDim"),j=p("uWidth"),Q=p("uRing"),de=p("uBurst"),we=p("uActive");r.uniform1i(p("uNew"),0),r.uniform1i(p("uOld"),1);const ye=()=>{const M=r.createTexture();return r.bindTexture(r.TEXTURE_2D,M),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),M},se=ye(),z=ye(),f=r.createFramebuffer();let fe=0,me=0,le=0,D=Kt,E=[0,0],S=!0,I=!1,V=!1;const q=()=>{r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,se),r.generateMipmap(r.TEXTURE_2D),S=!1},te=()=>{const M=s.clientWidth,J=s.clientHeight;r.viewport(0,0,s.width,s.height),r.uniform2f(y,M,J),r.uniform1f(u,s.width/Math.max(1,M)),r.uniform2f(T,E[0],E[1]),r.uniform1f(b,D.gather),r.uniform1f(O,D.haze),r.uniform1f(P,D.front),r.uniform1f(W,D.curve),r.uniform1f(F,D.span),r.uniform1f(x,D.center),r.uniform2f(R,D.perp[0],D.perp[1]),r.uniform4f(X,D.frame[0],D.frame[1],D.frame[2],D.frame[3]),r.uniform2f(H,D.dir[0],D.dir[1]),r.uniform1f(U,D.scale),r.uniform1f(k,D.dim),r.uniform1f(j,D.width),r.uniform1f(Q,D.ring),r.uniform1f(de,D.burst&&I?1:0),r.uniform1f(we,D.active?1:0),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,z),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,se),r.drawArrays(r.TRIANGLE_STRIP,0,4)},Z=()=>{const M=Math.min(window.devicePixelRatio||1,2);s.width=Math.round(s.clientWidth*M),s.height=Math.round(s.clientHeight*M),g.requestPaint?.()};let d=!1;const N=window.setTimeout(()=>{!d&&!document.hidden&&o()},1e3),_=()=>o();s.addEventListener("webglcontextlost",_);const h=()=>{if(d=!0,V){g.updateElementGeometry?.(l,{canvasTransform:new DOMMatrix});return}const M=g.getElementImageDefaultSize?.(l)??{width:s.width,height:s.height};let J=!1;const re=(xe,Me)=>{xe===fe&&Me===me||(fe=xe,me=Me,J=!0,I=!1,r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,xe,Me,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindTexture(r.TEXTURE_2D,z),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,xe,Me,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindTexture(r.TEXTURE_2D,se))};r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,se);const Fe=fe===0;re(Math.ceil(M.width)+le,Math.ceil(M.height)+le);try{for(;r.getError(););c.texElementSubImage2D(r.TEXTURE_2D,0,0,0,l),r.getError()===r.INVALID_VALUE&&le<2&&(le++,re(fe+1,me+1),c.texElementSubImage2D(r.TEXTURE_2D,0,0,0,l)),S=!0,(D.active||Fe||J)&&q()}catch(xe){console.warn("[glimm] upload failed",xe)}g.updateElementGeometry?.(l,{canvasTransform:new DOMMatrix}),te()};s.addEventListener("paint",h);const ne=new ResizeObserver(Z);return ne.observe(s),Z(),n.current={snapshot(){fe&&(r.bindFramebuffer(r.FRAMEBUFFER,f),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,se,0),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,z),r.copyTexSubImage2D(r.TEXTURE_2D,0,0,0,0,0,fe,me),r.generateMipmap(r.TEXTURE_2D),r.bindFramebuffer(r.FRAMEBUFFER,null),I=!0)},set(M){D=M,M.active&&S&&q(),te()},setOrigin(M,J){E=[M,J]},hold(M){V=M,M||g.requestPaint?.()}},()=>{n.current=null,clearTimeout(N),s.removeEventListener("webglcontextlost",_),s.removeEventListener("paint",h),ne.disconnect(),r.deleteProgram(v),r.deleteBuffer(w),r.deleteTexture(se),r.deleteTexture(z),r.deleteFramebuffer(f),l.removeAttribute("drawable"),i.appendChild(l),s.remove()}},[e,n,t,a,o])}const Qt=["#17374a","#3d7a99","#f3ab76","#ffe9b5"];function Qn({children:e}){return ee.jsx(Cn,{palette:Qt,direction:"ltr",sweepMs:680,outroMs:135,waveAmount:.24,rippleAmount:.32,brightness:.84,reducedMotion:"instant",children:e})}const Zn=A.forwardRef(function({mode:n="canvas",palette:t=Qt,direction:a="ltr",sweepMs:o=720,curve:i=.1,intensity:l=.72,...s},r){const c=A.useRef(null),g=tn();return A.useImperativeHandle(r,()=>({play(m={}){if(n!=="off"&&g&&c.current)return c.current.play(m);let v=!0;const w=()=>{v&&(v=!1,m.onLeave?.())},L=()=>w(),p=y=>{if(v)try{const u=m.change?.(y);m.onBurst?.(),Promise.resolve(u).catch(T=>{v&&m.onFail?.(T)}).finally(w)}catch(u){v&&m.onFail?.(u),w()}};try{m.work?m.work().then(p,y=>{v&&m.onFail?.(y),w()}):p(void 0)}catch(y){v&&m.onFail?.(y),w()}return{cancel:L,fastForward:()=>{}}}}),[n,g]),ee.jsx(Yn,{...s,ref:c,palette:t,direction:a,sweepMs:o,curve:i,intensity:l,pageEffect:n==="canvas"&&g})}),dt=[{title:"Plate I · Observatory",body:"Brass dome instrumentation and moonlit elevation sketches."},{title:"Plate II · Scriptorium",body:"Wax seals, iron-gall ink recipes and archival bindings."}];function rr(){const e=A.useRef(null),[n,t]=A.useState(0),a=()=>{const o=(n+1)%dt.length;t(o),e.current?.play()};return ee.jsx(Qn,{children:ee.jsxs("div",{className:"wz-specimen",style:{alignItems:"center"},children:[ee.jsx(Zn,{ref:e,style:{width:"100%",maxWidth:400,borderRadius:10},children:ee.jsxs("div",{style:{padding:"24px 26px",background:"#1a2831",border:"1px solid rgba(240,191,136,0.28)",borderRadius:10},children:[ee.jsx("strong",{style:{display:"block",marginBottom:6},children:dt[n].title}),ee.jsx("p",{style:{margin:0,opacity:.84},children:dt[n].body})]})}),ee.jsx(nn,{quiet:!0,onClick:a,children:"Sweep veil transition"})]})})}export{rr as default};
