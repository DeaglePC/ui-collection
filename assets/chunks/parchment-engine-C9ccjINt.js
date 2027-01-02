const _=`#version 300 es
precision highp float;
layout(location=0) in vec2 aAt; // within one panel
uniform vec2 uPanel, uFold;     // column and row; angle of the pleats and of the lower half
uniform float uLift;            // above 0, draws the shadow at that spread
out vec2 vMap; out vec3 vWorld; out vec2 vClip;
void main() {
  float w = .4, side = mod(uPanel.x, 2.), across = side > .5 ? 1. - aAt.x : aAt.x;
  float x = ((uPanel.x + aAt.x) - 2.) * w * cos(uFold.x), z = -across * w * sin(uFold.x);
  float down = aAt.y * .5, y = .5 - down;
  if (uPanel.y > .5) { y = -down * cos(uFold.y); z += down * sin(uFold.y) + .012 * uFold.y / 3.1416; }
  y -= .25 * uFold.y / 3.1416;
  vMap = vec2((uPanel.x + aAt.x) / 4., (uPanel.y + aAt.y) / 2.);
  vWorld = vec3(x, y, z);
  float height = z + w * sin(uFold.x);
  if (uLift > 0.) { x += .010 + height * .20 * uLift; y -= .014 + height * .27 * uLift; z = -.5; }
  float eye = 4., k = uLift > 0. ? 1. : eye / (eye - z);
  gl_Position = vec4(x * k / .8, y * k * 2., -z * .2, 1.);
  vClip = gl_Position.xy;
}`,C=`#version 300 es
precision highp float;
in vec2 vMap; in vec3 vWorld; in vec2 vClip; uniform float uLift; out vec4 o;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float cloud(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return v; }
float rumple(vec2 p) { return cloud(p * 5.) * .7 + abs(cloud(p * 3.1 + 9.) - .5) * .9; }
void main() {
  vec2 p = vec2(vMap.x * 1.6, vMap.y), edge = min(vMap, 1. - vMap) * vec2(1.6, 1.);
  float rim = min(edge.x, edge.y), torn = rim - .004 - .007 * cloud(p * 26.) * noise(p * 5.), px = fwidth(rim) + 1e-5;
  float cover = smoothstep(-px, px, torn);
  if (uLift > 0.) {
    vec2 out2 = smoothstep(vec2(1.), vec2(.93), abs(vClip));
    float a = smoothstep(-.004, .05, rim) * .062 * out2.x * out2.y;
    o = vec4(vec3(.17, .085, .03) * a, a); return;
  }
  if (cover < .01) discard;
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld))); if (n.z < 0.) n = -n;
  float e = .004, h = rumple(p);
  n = normalize(n + vec3(h - rumple(p + vec2(e, 0.)), rumple(p + vec2(0., e)) - h, 0.) * 1.5);
  vec2 cell = vec2(vMap.x * 4., vMap.y * 2.), near = abs(cell - round(cell)) * vec2(.4, .5);
  if (round(cell.x) < .5 || round(cell.x) > 3.5) near.x = 1.;
  if (round(cell.y) < .5 || round(cell.y) > 1.5) near.y = 1.;
  // The sheet keeps a memory of its folds: each panel still leans a little.
  vec2 lean = vec2(mod(floor(cell.x), 2.) * 2. - 1., mod(floor(cell.y), 2.) * 2. - 1.);
  vec2 bend = exp(-near * 16.);
  n = normalize(n + vec3(lean.x * (.045 + .13 * bend.x), lean.y * (.030 + .10 * bend.y), 0.));
  vec3 key = normalize(vec3(-.55, .56, .82));
  float light = max(0., dot(n, key)) / key.z;
  float stain = cloud(p * 2.3 + 3.), fibre = noise(vec2(p.x * 520., p.y * 90.)) * .5 + noise(vec2(p.x * 80., p.y * 610.)) * .5;
  vec3 c = mix(vec3(.930, .815, .600), vec3(.805, .630, .395), smoothstep(.38, .78, stain) * .62);
  c = mix(c, vec3(.52, .32, .155), exp(-max(rim, 0.) * 15.) * (.42 + .4 * stain));
  c = mix(c, vec3(.36, .20, .09), exp(-max(torn, 0.) * 130.) * .55);
  float ring = length((p - vec2(1.425, .865)) * vec2(1., 1.04)); // someone set a cup down
  c *= 1. - .13 * smoothstep(.006, .0, abs(ring - .072 - .003 * noise(p * 30.))) * smoothstep(.25, .6, noise(p * 9.));
  c *= .955 + .09 * fibre;
  float crease = max(exp(-near.x * 900.), exp(-near.y * 900.)), worn = exp(-near.x * 150.) * exp(-near.y * 150.);
  c = mix(c, vec3(.97, .885, .70), crease * (.32 + .3 * noise(p * 60.)) + worn * .5);
  c *= 1. - .10 * max(exp(-near.x * 170.), exp(-near.y * 170.));
  if (!gl_FrontFacing) c *= vec3(.90, .87, .83);
  c *= mix(vec3(.60, .54, .50), vec3(1.02, 1.015, 1.), clamp(light, 0., 1.35));
  o = vec4(c * cover, cover);
}`;function L(){const o=document.createElement("canvas"),e=o.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,powerPreference:"low-power",preserveDrawingBuffer:!0});if(!e)return null;const s=e.createProgram();for(const[t,p]of[[e.VERTEX_SHADER,_],[e.FRAGMENT_SHADER,C]]){const l=e.createShader(t);if(!l)return null;e.shaderSource(l,p),e.compileShader(l),e.attachShader(s,l)}if(e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))return null;e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,0,1,1,0,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const x=t=>e.getUniformLocation(s,t),[A,M,c]=[x("uPanel"),x("uFold"),x("uLift")];return e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),(t,p,l)=>{if(e.isContextLost())return!1;const u=t.canvas.height>t.canvas.width,r=u?t.canvas.height:t.canvas.width,f=u?t.canvas.width:t.canvas.height;(o.width!==r||o.height!==f)&&(o.width=r,o.height=f),e.viewport(0,0,r,f),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform2f(M,p,l);for(const y of[.35,.55,.75,.95,1.15,1.35,1.55,0]){e.uniform1f(c,y),y?e.disable(e.DEPTH_TEST):e.enable(e.DEPTH_TEST);for(let m=0;m<2;m++)for(let v=0;v<4;v++)e.uniform2f(A,v,m),e.drawArrays(e.TRIANGLE_STRIP,0,4)}return t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,t.canvas.width,t.canvas.height),u&&t.setTransform(0,1,1,0,0,0),t.drawImage(o,0,0),!0}}let P;const T=o=>{const e=Math.min(1,Math.max(0,o));return e<.5?4*e**3:1-(-2*e+2)**3/2},z=1500,k=1600,D=[[.5,.52],[.21,.27],[.8,.22],[.74,.76],[.16,.81]];function I(o,e,{flat:s,onFlat:x}){P??=L();const A=o.getContext("2d");if(!P||!A)return null;const M=P;let c=s?1:0,t=0,p=s;const l=()=>{if(!o.width||!o.height)return;const n=T((c-.38)/.62);M(A,1.36*(1-T(c/.62)),Math.PI*(1-n))},u=()=>{const n=Math.min(2,devicePixelRatio||1),a=Math.round(o.offsetWidth*n),i=Math.round(o.offsetHeight*n);(o.width!==a||o.height!==i)&&(o.width=a,o.height=i,l())},r=e.getContext("2d");let f=0,y=-1;const m=n=>{if(!r||n===y)return;y=n;const{width:a,height:i}=o,h=n>0&&n<1;if(e.width!==(h?a:1)&&(e.width=h?a:1),e.height!==(h?i:1)&&(e.height=h?i:1),!!h){r.globalCompositeOperation="copy",r.drawImage(o,0,0),r.globalCompositeOperation="destination-out";for(const[F,E]of D){const w=F*a,g=E*i,b=Math.hypot(Math.max(w,a-w),Math.max(g,i-g)),d=n*.74*b,S=Math.max(0,d-.09*b);if(d<1)continue;const R=r.createRadialGradient(w,g,S,w,g,d);R.addColorStop(0,"#000"),R.addColorStop(1,"#0000"),r.fillStyle=R,r.fillRect(w-d,g-d,d*2,d*2)}}},v=new ResizeObserver(u);return v.observe(o),u(),{open(){if(t||c===1)return;const n=performance.now(),a=i=>{c=Math.min(1,Math.max(0,(i-n)/z)),l(),c>.86&&!p&&(p=!0,x()),t=c<1?requestAnimationFrame(a):0};t=requestAnimationFrame(a)},hold(n){cancelAnimationFrame(t),t=0,n!==c&&(c=n,l())},soak(n){if(cancelAnimationFrame(f),n!==void 0)return m(n);const a=performance.now(),i=h=>{const F=Math.min(1,Math.max(0,(h-a)/k));m(Math.max(.001,1-(1-F)**1.6)),F<1&&(f=requestAnimationFrame(i))};i(a)},dispose(){cancelAnimationFrame(t),cancelAnimationFrame(f),v.disconnect()}}}export{I as mountParchment};
