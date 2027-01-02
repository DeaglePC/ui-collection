const K=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0., 1.);
}`,Q=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform float uTime, uLevel, uGlow;
uniform vec2 uTilt;
uniform vec3 uDeep, uLight;
uniform sampler2D uWaves;
uniform vec4 uBubbles[10];
out vec4 outColor;

const float GLASS = 1.5, POTION = 1.34;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }

float outer(vec3 p) {
  vec2 q = vec2(length(p.xz), p.y);
  float d = smin(length(q) - 1., box(q - vec2(0., 1.25), vec2(.33, .6)), .24);
  d = min(d, box(q - vec2(0., 1.83), vec2(.39, .03)) - .04);
  return smax(d, -(q.y + .9), .14);
}
float inner(vec3 p) {
  vec2 q = vec2(length(p.xz), p.y);
  float d = smin(length(q) - .925, box(q - vec2(0., 1.4), vec2(.25, .9)), .24);
  return smax(d, -(q.y + .79), .16);
}
float wax(vec3 p) {
  float a = atan(p.z, p.x);
  float drip = .17 * pow(.5 + .5 * sin(a * 3. + .4), 3.) + .10 * pow(.5 + .5 * sin(a * 5. + 2.1), 4.);
  vec2 q = vec2(length(p.xz), p.y);
  float top = 2.16, bottom = 1.83 - drip;
  float d = box(q - vec2(0., (top + bottom) * .5), vec2(.375, (top - bottom) * .5 - .05)) - .075;
  return d * .72;
}
float brass(vec3 p) {
  vec2 q = vec2(length(p.xz), p.y);
  return min(length(q - vec2(.375, 1.2)) - .042, length(q - vec2(.385, 1.115)) - .03);
}

#define NORMAL(F, p) normalize(vec2(1., -1.).xyy * F(p + vec2(1., -1.).xyy * .002) + vec2(1., -1.).yyx * F(p + vec2(1., -1.).yyx * .002) + vec2(1., -1.).yxy * F(p + vec2(1., -1.).yxy * .002) + F(p + vec3(.002)))

float surface(vec2 xz) {
  return uLevel + texture(uWaves, xz * .5 / .95 + .5).r + dot(uTilt, xz);
}
vec3 surfaceNormal(vec2 xz) {
  float e = .05;
  return normalize(vec3(surface(xz - vec2(e, 0.)) - surface(xz + vec2(e, 0.)), 2. * e, surface(xz - vec2(0., e)) - surface(xz + vec2(0., e))));
}

/* The room: a leaded window on the left, candles on the right. */
vec3 room(vec3 d) {
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1., 1.));
  vec3 c = mix(vec3(.010, .013, .019), vec3(.045, .06, .08), smoothstep(-.5, 1., d.y));
  vec2 w = vec2(az + .82, el - .50) / vec2(.30, .50);
  float arch = max(abs(w.x), w.y > .25 ? length(vec2(abs(w.x) + .55, (w.y - .25) * 1.25)) / 1.55 : -w.y);
  float pane = smoothstep(1., .90, arch);
  float lead = smoothstep(.03, .09, abs(w.x)) * smoothstep(.03, .08, abs(fract(w.y * 1.6 + .2) - .5));
  c += pane * lead * mix(vec3(4.2, 6., 7.6), vec3(7.5, 8.6, 9.2), smoothstep(-1., 1., w.y));
  for (int i = 0; i < 3; i++) {
    vec2 k = vec2(az - .72 - float(i) * .20, el - .20 - .09 * float(i == 1));
    c += vec3(12., 6.2, 2.1) * exp(-dot(k * vec2(1.7, .8), k * vec2(1.7, .8)) * 420.) + vec3(.42, .19, .06) * exp(-dot(k, k) * 16.);
  }
  return c;
}
float fresnel(float c, float f0) { return f0 + (1. - f0) * pow(clamp(1. - c, 0., 1.), 5.); }

/* Light scattered back by the pigment between two points. */
vec4 pigment(vec3 a, vec3 b) {
  float len = length(b - a); vec3 sum = vec3(0.); float thick = 0.;
  for (int i = 0; i < 5; i++) {
    vec3 p = mix(a, b, (float(i) + .5) / 5.);
    float turn = uTime * .55 + (1. - length(p.xz)) * 1.7;
    vec3 q = vec3(mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz, p.y).xzy;
    float n = noise(q * vec3(2.6, 3.4, 2.6) + vec3(0., -uTime * .3, 0.));
    n = noise(q * 3.1 + n * 2.4 + vec3(0., -uTime * .2, 4.));
    float vein = smoothstep(.34, .72, n);
    float depth = max(0., surface(p.xz) - p.y);
    float sun = exp(-depth * 1.15) * (.72 + .5 * dot(normalize(p + vec3(0., .001, 0.)), normalize(vec3(-.6, .5, .6))));
    float under = .38 * smoothstep(-.2, -.8, p.y);
    vec3 c = mix(uDeep, uLight, vein * vein * .62 + .07 * sun);
    sum += c * (.14 + .80 * max(sun, 0.) + under * .8 + uGlow * vein * .9) * (.45 + vein);
    thick += .75 + vein * .8;
  }
  float s = 1. - exp(-len * thick / 5. * 1.55);
  return vec4(sum / 5. * s, s * .94);
}
/* Flecks of mica caught by the light. */
float mica(vec3 p) {
  float turn = uTime * .3; p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec3 g = p * 9., c = floor(g); float h = hash3(c + 7.);
  vec3 o = vec3(hash3(c + 1.), hash3(c + 2.), hash3(c + 3.)) * .6 + .2;
  float d = length(g - c - o);
  return step(.80, h) * smoothstep(.15, .0, d) * (.35 + .65 * pow(.5 + .5 * sin(uTime * 2.4 + h * 90.), 3.));
}

vec4 inside(vec3 p, vec3 rd, vec3 rd0, float tr0) {
  vec3 col = vec3(0.); float tr = tr0; bool wet = p.y < surface(p.xz);
  for (int k = 0; k < 4; k++) {
    vec3 a = p; int hit = 0;
    for (int i = 0; i < 44; i++) {
      float wall = -inner(p), lid = p.y - surface(p.xz);
      if (i > 0 && (lid < 0.) != wet) { hit = 2; break; }
      if (wall < .002 && i > 1) { hit = 1; break; }
      if (p.y > 1.72) { hit = 3; break; }
      p += rd * (max(min(wall, abs(lid) * .7), 0.) + .006);
    }
    if (wet) {
      vec4 body = pigment(a, p);
      col += tr * body.rgb;
      for (int i = 0; i < 10; i++) {
        vec4 b = uBubbles[i]; if (b.w <= 0.) continue;
        float t = clamp(dot(b.xyz - a, rd), 0., length(p - a)); float d = length(a + rd * t - b.xyz) / b.w;
        if (d < 1.) col += tr * exp(-t * 1.1) * (uLight * (.05 + .42 * smoothstep(.62, 1., d)) + vec3(1.5) * smoothstep(.35, .0, length((a + rd * t - b.xyz) / b.w - vec3(-.4, .45, 0.)))) * smoothstep(1., .9, d);
      }
      for (int i = 0; i < 4; i++) {
        float f = .06 + float(i) * .2; vec3 m = a + rd * f; if (f < length(p - a)) col += tr * exp(-f * 1.4) * mica(m) * (uLight * 2.2 + .5);
      }
      tr *= 1. - body.a;
    }
    if (tr < .015) return vec4(col, 0.);
    if (hit == 2) {
      vec3 n = surfaceNormal(p.xz); if (wet) n = -n;
      float eta = wet ? POTION : 1. / POTION; vec3 q = refract(rd, n, eta);
      float fr = dot(q, q) < .1 ? 1. : fresnel(wet ? dot(q, -n) : dot(-rd, n), .03);
      if (!wet) {
        float ring = smoothstep(.10, .0, -inner(p));
        col += tr * (fr * room(reflect(rd, n)) + mix(uDeep, uLight, .5) * .22 + uLight * .5 * ring); tr *= (1. - fr) * (1. - .35 * ring);
      }
      if (fr > .6) rd = reflect(rd, n); else { tr *= wet ? 1. - fr : 1.; rd = q; wet = !wet; }
      p += rd * .012; continue;
    }
    if (hit == 3) { col += tr * vec3(.10, .055, .028); return vec4(col, 0.); }
    /* Out through the far wall, or thrown back into the flask. */
    vec3 n = -NORMAL(inner, p); vec3 q = refract(rd, n, wet ? POTION : 1.06);
    if (dot(q, q) < .1) { rd = reflect(rd, n); p += rd * .015; continue; }
    vec3 back = reflect(rd, n);
    col += tr * .07 * room(vec3(-back.x, -back.y * .6, abs(back.z)));
    float bent = smoothstep(.02, .42, 1. - dot(q, rd0));
    col += tr * bent * room(q) * .8; tr *= 1. - bent * .38;
    return vec4(col, tr);
  }
  return vec4(col, tr * .4);
}

void main() {
  vec2 uv = (gl_FragCoord.xy / uSize - .5) * vec2(3., 3.9);
  vec3 eye = vec3(0., 2.35, 9.), aim = vec3(0., .56, 0.);
  vec3 f = normalize(aim - eye), r = normalize(cross(f, vec3(0., 1., 0.))), u = cross(r, f);
  vec3 rd = normalize(f * length(aim - eye) + r * uv.x + u * uv.y);
  float t = 6.6; int id = 0; vec3 p;
  for (int i = 0; i < 80; i++) {
    p = eye + rd * t; float g = outer(p), w = wax(p), b = brass(p), d = min(g, min(w, b));
    if (d < .0012) { id = w <= g && w <= b ? 2 : b <= g ? 3 : 1; break; }
    t += d; if (t > 12.) break;
  }
  vec3 col = vec3(0.); float tr = 1.;
  vec3 key = normalize(vec3(-.62, .55, .62));
  if (id == 0) {
    /* The shelf: a soft shadow, with light that came through the potion. */
    float s = (-.9 - eye.y) / rd.y; vec3 g = eye + rd * s; vec2 q = g.xz - vec2(.20, -.10);
    float fill = smoothstep(-.79, .5, uLevel);
    float shade = .62 * exp(-dot(q, q) * 1.5) + .3 * exp(-dot(g.xz, g.xz) * 3.2);
    vec2 c = (g.xz - vec2(.34, .30)) * vec2(1., .9);
    float web = pow(1. - abs(2. * noise(vec3(g.xz * 4.5, uTime * .5)) - 1.), 5.);
    col = mix(uDeep, uLight, .7) * fill * exp(-dot(c, c) * 3.1) * (.24 + .75 * web) * .5;
    tr = 1. - shade * .8;
  } else if (id == 2) {
    vec3 n = NORMAL(wax, p); float bump = noise(p * 13.); n = normalize(n + (bump - .5) * .16);
    float dif = max(dot(n, key), 0.), rim = pow(1. - max(dot(n, -rd), 0.), 3.);
    col = vec3(.105, .009, .011) * (.16 + 1.35 * dif + .25 * max(n.y, 0.)) + vec3(.26, .03, .02) * rim * .3;
    col += room(reflect(rd, n)) * .035; tr = 0.;
  } else if (id == 3) {
    vec3 n = NORMAL(brass, p); col = vec3(.62, .37, .14) * (.10 + .75 * max(dot(n, key), 0.)) + room(reflect(rd, n)) * vec3(.62, .42, .2) * .5; tr = 0.;
  } else {
    vec3 n = NORMAL(outer, p); float fr = fresnel(-dot(n, rd), .04);
    col += fr * room(reflect(rd, n)) * 1.25; tr = 1. - fr;
    vec3 g = refract(rd, n, 1. / GLASS), q = p + g * .02; bool in_ = false;
    for (int i = 0; i < 34; i++) { float d = inner(q); if (d < .0015) { in_ = true; break; } if (outer(q) > .004) break; q += g * max(d, .004); }
    /* Glass seen edge-on is a rod: it gathers the room instead of the page. */
    if (!in_) { vec3 m = NORMAL(outer, q); vec3 o = refract(g, -m, GLASS); if (dot(o, o) < .1) o = reflect(g, -m); col += tr * (room(o) * .5 + vec3(.022, .034, .040)); tr *= .62; }
    else {
      vec3 m = NORMAL(inner, q);
      bool wet = q.y < surface(q.xz);
      vec3 o = refract(g, m, wet ? GLASS / POTION : GLASS);
      float line = smoothstep(.030, .0, abs(q.y - surface(q.xz) - .012));
      if (uLevel > -.785) { col += tr * line * (uLight * .5 + .07); tr *= 1. - line * .35; }
      if (dot(o, o) < .1) { col += tr * room(reflect(g, m)) * .4; tr *= .4; }
      else { float f2 = fresnel(-dot(g, m), wet ? .004 : .035); vec3 back = refract(reflect(g, m), -n, GLASS); if (dot(back, back) > .1) col += tr * f2 * room(back); vec4 v = inside(q + o * .012, o, rd, tr * (1. - f2)); col += v.rgb; tr = v.a; }
    }
  }
  col = 1. - exp(-col * 1.35); col = pow(col, vec3(1. / 2.2));
  col += (hash(gl_FragCoord.xy) - .5) / 255. * step(.001, 1. - tr);
  float alpha = clamp(max(1. - tr, max(col.r, max(col.g, col.b))), 0., 1.);
  vec2 edge = smoothstep(vec2(.5), vec2(.34, .45), abs(gl_FragCoord.xy / uSize - .5));
  float fade = id == 0 ? edge.x * edge.y : 1.;
  outColor = vec4(max(col, 0.), alpha) * fade;
}`;const f=.008333333333333333,V=1.5;function J(){const i=document.createElement("canvas"),t=i.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,powerPreference:"low-power",preserveDrawingBuffer:!0});if(!t)return null;const m=t.createProgram();for(const[c,a]of[[t.VERTEX_SHADER,K],[t.FRAGMENT_SHADER,Q]]){const l=t.createShader(c);if(!l)return null;t.shaderSource(l,a),t.compileShader(l),t.attachShader(m,l)}if(t.linkProgram(m),!t.getProgramParameter(m,t.LINK_STATUS))return null;t.useProgram(m),t.bindVertexArray(t.createVertexArray()),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texStorage2D(t.TEXTURE_2D,1,t.R16F,24,24);for(const[c,a]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,c,a);const d=c=>t.getUniformLocation(m,c),h={size:d("uSize"),time:d("uTime"),level:d("uLevel"),glow:d("uGlow"),tilt:d("uTilt"),deep:d("uDeep"),light:d("uLight"),bubbles:d("uBubbles")};return(c,a)=>{if(t.isContextLost())return!1;const{width:l,height:b}=a,p=Math.round(l*V),u=Math.round(b*V);return(i.width!==p||i.height!==u)&&(i.width=p,i.height=u),t.viewport(0,0,p,u),t.texSubImage2D(t.TEXTURE_2D,0,0,0,24,24,t.RED,t.FLOAT,a.waves),t.uniform2f(h.size,p,u),t.uniform1f(h.time,a.time),t.uniform1f(h.level,a.level),t.uniform1f(h.glow,a.glow),t.uniform2f(h.tilt,a.tilt[0],a.tilt[1]),t.uniform3fv(h.deep,a.deep),t.uniform3fv(h.light,a.light),t.uniform4fv(h.bubbles,a.bubbles),t.drawArrays(t.TRIANGLES,0,3),c.clearRect(0,0,l,b),c.imageSmoothingQuality="high",c.drawImage(i,0,0,p,u,0,0,l,b),!0}}let S;function Z(i,t){S??=J();const m=i.getContext("2d");if(!S||!m)return null;const d=S,h=matchMedia("(prefers-reduced-motion: reduce)"),c=new Float32Array(576),a=new Float32Array(576),l=[],b=new Float32Array(40),p=r=>-.8+(.86- -.8)*r;let u=p(t.fraction),w=u,I=0;const y=[0,0],x=[0,0];let _=3,z=0,G=0,M=0,D=0,T=0,R=!1,F=!1,L=null;const W=(r,n)=>{const e=r/23*2-1,o=n/23*2-1;return e*e+o*o<=1.02},E=Array.from({length:576},(r,n)=>W(n%24,Math.floor(n/24))),H=E.flatMap((r,n)=>{if(r)return[];const e=n%24-23/2,o=Math.floor(n/24)-23/2,s=(24/2-1)/Math.hypot(e,o),v=Math.round(e*s+23/2),g=Math.round(o*s+23/2);return[[n,g*24+v]]});function k(r,n,e,o=.2){for(let s=0;s<c.length;s++){const v=s%24/23*2-1-r,g=Math.floor(s/24)/23*2-1-n;c[s]-=e*Math.exp(-(v*v+g*g)/(o*o))}}function Y(){I+=((u-w)*46-I*9.5)*f,w+=I*f;for(const e of[0,1])x[e]+=(-y[e]*88-x[e]*2.3)*f,y[e]=Math.max(-.42,Math.min(.42,y[e]+x[e]*f));let r=0,n=0;for(let e=0;e<c.length;e++){if(!E[e])continue;const o=e%24,s=c[e],v=(X,j)=>j&&E[X]?c[X]:s,g=v(e-1,o>0)+v(e+1,o<23)+v(e-24,e>=24)+v(e+24,e<552)-4*s;a[e]=(a[e]+g*620*f)*(1-2.1*f)}for(let e=0;e<c.length;e++)E[e]&&(c[e]+=a[e]*f,r+=c[e],n++);for(let e=0;e<c.length;e++)c[e]-=r/n;for(const[e,o]of H)c[e]=c[o];for(let e=l.length-1;e>=0;e--){const o=l[e];o.y+=(.5+o.r*9)*f,o.wobble+=f*9,o.x+=Math.sin(o.wobble)*.09*f,o.y>w-o.r&&(k(o.x,o.z,-o.r*.5,.12),l.splice(e,1))}if(M>0&&(M-=f,l.length<10&&Math.random()<f*16)){const e=Math.random()*6.28,o=Math.random()*.4;l.push({x:Math.cos(e)*o,y:-.74,z:Math.sin(e)*o,r:.022+Math.random()*.045,wobble:e})}}const $=()=>{let r=0;for(const n of c)r=Math.max(r,Math.abs(n));return r+Math.abs(y[0])+Math.abs(y[1])+(Math.abs(x[0])+Math.abs(x[1]))*.1+Math.abs(u-w)+Math.abs(I)*.2+l.length*.05};function q(){if(!i.width||!i.height)return;const r=Math.max(.2,Math.min(1,(w+.85)/.95));b.fill(0),l.forEach(({x:e,y:o,z:s,r:v},g)=>b.set([e,o,s,v],g*4)),d(m,{width:i.width,height:i.height,time:_,level:w,glow:z,tilt:[y[0]*r,y[1]*r],deep:t.deep,light:t.light,waves:c,bubbles:b})&&!F&&(F=!0,t.onReady())}function P(r){if(T=0,!R)return;const n=D?Math.min(.05,(r-D)/1e3):f;for(D=r,G+=n;G>=f;)Y(),G-=f;const e=Math.min(1,$()*4);z+=(e-z)*Math.min(1,n*3),_+=n*(.12+z*1.1),q(),e>.012||z>.02||M>0?T=requestAnimationFrame(P):D=0}function A(){!T&&R&&!h.matches&&(D=0,T=requestAnimationFrame(P))}function O(){const r=i.getBoundingClientRect(),n=Math.min(2,devicePixelRatio||1),e=Math.round((i.offsetWidth||r.width)*n),o=Math.round((i.offsetHeight||r.height)*n);!e||!o||((i.width!==e||i.height!==o)&&(i.width=e,i.height=o),R&&q())}const N=new ResizeObserver(O);N.observe(i);const B=new IntersectionObserver(([r])=>{R=r.isIntersecting,R&&(O(),A())});B.observe(i);function U(r){const n=i.getBoundingClientRect(),e=((r.clientX-n.left)/n.width-.5)*3;if(L!==null&&!h.matches){const o=Math.max(-.25,Math.min(.25,e-L));x[0]-=o*2.6,k(Math.max(-.8,Math.min(.8,e)),.2,Math.abs(o)*.12),A()}L=e}const C=()=>{L=null};return i.addEventListener("pointermove",U),i.addEventListener("pointerleave",C),{pour(r){const n=p(r),e=n-u;if(!e)return;if(u=n,h.matches){w=n,R&&q();return}const o=Math.max(-.5,Math.min(.5,e));x[0]+=o*5.5,x[1]+=o*2.4,k(.15,-.1,o*.22,.3),e>0&&(M=Math.min(1.1,M+.35+e)),A()},dispose(){cancelAnimationFrame(T),N.disconnect(),B.disconnect(),i.removeEventListener("pointermove",U),i.removeEventListener("pointerleave",C)}}}export{Z as mountPotion};
