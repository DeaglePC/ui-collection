import{A as Et,d as kt}from"./runtime-Cj9diCct.js";const We=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,wt=`#version 300 es
precision highp float;

in vec2 vUv;
layout(location = 0) out vec4 oScene;
layout(location = 1) out vec4 oGlow;

uniform vec2 uRes;           // CSS pixels of GL canvas
uniform float uTime;         // seconds
uniform float uDark;         // 0.0 = Warm Paper, 1.0 = Midnight Dojo
uniform float uHoverA;       // 0..1 Stage 01 Drag-Over Glyph Activation
uniform float uLockU;        // -1 or 0..1 Stage 02A Purple Laser Lock & File Dissolve
uniform float uImpactU;      // -1 or 0..1 Stage 02B Purple Spell-Cast Blast & Flames
uniform float uVerifyA;      // 0..1 Stage 03 Uploaded & Verified
uniform vec4 uGlyphA;        // glyph 0..3 lit intensities (0..1)
uniform float uGlyph4;       // glyph 4 lit intensity (0..1)
uniform int uBoltCount;      // active lightning + laser segments in uBoltTex
uniform int uFlareCount;     // active electric/laser node flares in uFlareTex
uniform sampler2D uBoltTex;  // 96x2 RGBA32F: y=0 (ax,ay,bx,by), y=1 (wA,wB,inten,layer)
uniform sampler2D uFlareTex; // 16x1 RGBA32F: (x,y,r,inten)
uniform vec3 uBoltCore;
uniform vec3 uBoltOut;
uniform vec3 uBoltGlow;
uniform vec3 uElPri;
uniform vec3 uElSec;
uniform vec3 uElDeep;
uniform vec3 uElHot;
uniform vec3 uElInk;
uniform vec2 uMouse;

// --- Clean 2D Simplex Noise ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

const mat2 M2 = mat2(0.80, 0.60, -0.60, 0.80);

float fbm2(vec2 p) {
  float f = 0.62 * (snoise(p) * 0.5 + 0.5);
  p = M2 * p * 2.03 + vec2(13.1, 7.7);
  f += 0.38 * (snoise(p) * 0.5 + 0.5);
  return f;
}

float fbm3(vec2 p) {
  float f = 0.54 * (snoise(p) * 0.5 + 0.5);
  p = M2 * p * 2.04 + vec2(17.3, 9.2);
  f += 0.30 * (snoise(p) * 0.5 + 0.5);
  p = M2 * p * 2.08 + vec2(5.7, 13.4);
  f += 0.16 * (snoise(p) * 0.5 + 0.5);
  return f;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h);
}

vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Delaunay / Voronoi crystal facet generator returning vec3(f1, edgeDist, cellHash)
// Inspired by CJT-Jackton/URP-Anime-Crystal-Shader
vec3 voronoiCrystal(vec2 x) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  vec2 mg = vec2(0.0), mr = vec2(0.0);
  float md = 8.0;
  float cid = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) {
        md = d;
        mr = r;
        mg = g;
        cid = fract(o.x * 13.7 + o.y * 29.3);
      }
    }
  }
  float edge = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      vec2 r = g + o - f;
      if (dot(mr - r, mr - r) > 0.0001) {
        edge = min(edge, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }
  return vec3(sqrt(md), edge, cid);
}

// Signed distance to a 6-vertex convex polygon (CCW or CW auto-handled via edge normals)
float sdCrystalPoly(vec2 p, vec2 v0, vec2 v1, vec2 v2, vec2 v3, vec2 v4, vec2 v5) {
  vec2 pts[6];
  pts[0] = v0; pts[1] = v1; pts[2] = v2; pts[3] = v3; pts[4] = v4; pts[5] = v5;
  float d = dot(p - pts[0], p - pts[0]);
  float s = 1.0;
  for (int i = 0; i < 6; i++) {
    vec2 a = pts[i];
    vec2 b = pts[(i + 1) % 6];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 q = w - e * clamp(dot(w, e) / max(dot(e, e), 1e-5), 0.0, 1.0);
    d = min(d, dot(q, q));
    bvec3 cond = bvec3(p.y >= a.y, p.y < b.y, e.x * w.y > e.y * w.x);
    if (all(cond) || all(not(cond))) s *= -1.0;
  }
  return s * sqrt(d);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// 5 exact pentagon glyph vertex coordinates around the dropbox (centered CSS px, Y-down!)
vec2 pentVertex(int k) {
  if (k == 0) return vec2(   0.0, -144.0);
  if (k == 1) return vec2( 166.0,  -46.0);
  if (k == 2) return vec2( 104.0,  122.0);
  if (k == 3) return vec2(-104.0,  122.0);
  return vec2(-166.0, -46.0);
}

float glyphVal(int k) {
  if (k == 0) return uGlyphA.x;
  if (k == 1) return uGlyphA.y;
  if (k == 2) return uGlyphA.z;
  if (k == 3) return uGlyphA.w;
  return uGlyph4;
}

// Sculpted pointed translucent lotus spellfire petal ring SDF (Concept 1 · Arcane Alchemy Transmutation!)
// Returns vec3(dPetal, contourRim, centerVein)
vec3 lotusPetalLayer(vec2 q, float nPetals, float rMax, float rMin, float swirlAmt, float twist) {
  float rad = length(q);
  float ang = atan(q.y, q.x) + twist + swirlAmt * pow(min(1.2, rad / max(1.0, rMax)), 1.35);
  float sector = 6.2831853 / nPetals;
  float a = mod(ang + sector * 0.5, sector) - sector * 0.5;
  float uA = abs(a) / (sector * 0.5); // 0 along petal ridge, 1 at crease between petals
  // Elegant pointed ogive lotus petal silhouette (crisp tip at uA=0, tucked valley at uA=1)
  float ogive = pow(max(0.0, 1.0 - pow(uA, 1.15)), 0.62);
  float belly = sin(clamp((rad - rMin * 0.6) / max(1.0, rMax - rMin * 0.6), 0.0, 1.0) * 3.14159);
  float petalR = mix(rMin, rMax, ogive) + belly * 7.5 * (1.0 - uA);
  float d = rad - petalR;
  float rim = smoothstep(2.6, 0.35, abs(d)) * smoothstep(rMin * 0.55, rMin * 0.95, rad);
  float vein = exp(-pow(uA * 8.0, 2.0)) * smoothstep(rMax, rMin * 0.65, rad) * smoothstep(rMin * 0.5, rMin * 0.9, rad);
  return vec3(d, rim, vein);
}

// Smooth crisp 4-point anime star sparkle SDF (zero bounding-box clipping!)
float starSparkle(vec2 q, float r) {
  float dist = length(q);
  if (dist > r * 3.6) return 0.0;
  float fade = 1.0 - smoothstep(r * 0.85, r * 3.4, dist);
  float h = exp(-abs(q.y) / (r * 0.12 + 0.35)) * exp(-abs(q.x) / (r * 0.92));
  float v = exp(-abs(q.x) / (r * 0.12 + 0.35)) * exp(-abs(q.y) / (r * 0.92));
  float c = exp(-(dist * dist) / (r * r * 0.18));
  return clamp((h + v) * 0.92 + c * 1.15, 0.0, 1.6) * fade;
}

// =========================================================================
// TRUE ANALYTICAL 3D RAYTRACED 18-FACET PRISMATIC ANIME CRYSTAL
// Exact convex hexagonal brilliant-cut double-bipyramid polyhedron:
//  - 6 upper crown spire planes + 6 staggered diamond waist planes + 6 lower pavilion planes
//  - Real Snell internal refraction tracing back-wall facets + refracted inner star core
//  - True Beer-Lambert jewel depth absorption + fiery RGB rainbow diamond dispersion
//  - Exact 3D facet bevel ridge detection + razor hand-inked outer anime silhouette
//  - 4 depth-sorted orbiting mini 3D crystal shards!
// =========================================================================
void crystalPlane(int i, out vec3 n, out float d) {
  if (i < 6) {
    float a = float(i) * 1.04719755;
    n = vec3(cos(a) * 0.892, 0.452, sin(a) * 0.892);
    d = 0.56;
  } else if (i < 12) {
    float a = float(i - 6) * 1.04719755 + 0.52359878;
    n = vec3(cos(a) * 0.9968, 0.080, sin(a) * 0.9968);
    d = 0.525;
  } else {
    float a = float(i - 12) * 1.04719755;
    n = vec3(cos(a) * 0.864, -0.503, sin(a) * 0.864);
    d = 0.54;
  }
}

void traceCrystal18(
  vec3 ro, vec3 rd,
  out float tNear, out float tFar,
  out vec3 nNear, out vec3 nFar,
  out int idNear, out int idFar
) {
  tNear = -1e5;
  tFar = 1e5;
  nNear = vec3(0.0, 0.0, 1.0);
  nFar = vec3(0.0, 0.0, -1.0);
  idNear = 0;
  idFar = 0;
  for (int i = 0; i < 18; i++) {
    vec3 pn;
    float pd;
    crystalPlane(i, pn, pd);
    float denom = dot(rd, pn);
    float dist = dot(ro, pn) - pd;
    if (abs(denom) < 1e-6) {
      if (dist > 0.0) { tNear = 1e5; tFar = -1e5; return; }
    } else {
      float th = -dist / denom;
      if (denom < 0.0) {
        if (th > tNear) { tNear = th; nNear = pn; idNear = i; }
      } else {
        if (th < tFar) { tFar = th; nFar = pn; idFar = i; }
      }
    }
  }
}

float crystalEdgeDist(vec3 p3, int skipId) {
  float maxSd = -1e5;
  for (int i = 0; i < 18; i++) {
    if (i == skipId) continue;
    vec3 pn;
    float pd;
    crystalPlane(i, pn, pd);
    maxSd = max(maxSd, dot(p3, pn) - pd);
  }
  return max(0.0, -maxSd);
}

mat3 crystalRot(float yaw, float pitch, float roll) {
  float cy = cos(yaw), sy = sin(yaw);
  float cp = cos(pitch), sp = sin(pitch);
  float cr = cos(roll), sr = sin(roll);
  mat3 my = mat3(cy, 0.0, sy, 0.0, 1.0, 0.0, -sy, 0.0, cy);
  mat3 mx = mat3(1.0, 0.0, 0.0, 0.0, cp, -sp, 0.0, sp, cp);
  mat3 mz = mat3(cr, -sr, 0.0, sr, cr, 0.0, 0.0, 0.0, 1.0);
  return mz * mx * my;
}

void drawMiniShard(vec2 q, vec2 pos, float sz, float rotA, float alpha, inout vec4 sc, inout vec3 glw) {
  vec2 d = rot2(q - pos, rotA);
  // Crisp faceted kite-diamond crystal shard SDF
  vec2 s = vec2(abs(d.x) / (sz * 0.56), (d.y < 0.0 ? -d.y / (sz * 1.15) : d.y / (sz * 0.85)));
  float dist = (s.x + s.y - 1.0) * sz * 0.48;
  float mask = (1.0 - smoothstep(-0.015, 0.015, dist)) * alpha;
  if (mask <= 0.005) return;
  float leftFacet = smoothstep(-0.01, 0.01, d.x);
  float topFacet = 1.0 - smoothstep(-0.01, 0.01, d.y);
  vec3 col = mix(uElDeep * 0.72, uElPri * 1.12, leftFacet);
  col = mix(col, mix(uElSec, uElHot, 0.65), topFacet * (0.45 + 0.55 * (1.0 - leftFacet)));
  float ridge = 1.0 - smoothstep(0.005, 0.025, abs(d.x));
  col = mix(col, vec3(1.0), ridge * 0.65);
  float rim = 1.0 - smoothstep(0.012, 0.036, abs(dist));
  col = mix(col, mix(uElInk * 0.35, vec3(0.05, 0.02, 0.10), uDark), rim * 0.90);
  sc.rgb = mix(sc.a > 0.001 ? sc.rgb : col, col, mask);
  sc.a = max(sc.a, mask);
  glw += mix(uElSec, uElHot, 0.5) * (mask * (0.35 + 0.65 * topFacet) * mix(0.28, 0.85, uDark));
}

void renderPrismaticCrystal3D(vec2 qPx, float scalePx, float alpha, float t, float darkBackdrop, inout vec4 sc, inout vec3 glw) {
  if (alpha <= 0.01 || scalePx < 4.0) return;
  vec2 q = qPx / scalePx;
  float qLen = length(q);
  if (qLen > 2.35) return;

  // 1. Deep velvet jewel-box contrast pool behind crystal so shadow facets & rainbow fire POP
  if (darkBackdrop > 0.01 && uDark > 0.5) {
    float vig = exp(-dot(q * vec2(0.95, 0.72), q * vec2(0.95, 0.72)) * 1.15) * alpha * darkBackdrop;
    sc.rgb = mix(sc.rgb, uElInk * 0.14, vig * 0.86);
    sc.a = max(sc.a, vig * 0.65);
    glw *= (1.0 - vig * 0.92);
  }

  // 2. Orbiting mini 3D crystal shards — REAR PASS (behind main crystal)
  for (int k = 0; k < 4; k++) {
    float fk = float(k);
    float oa = fk * 1.5708 + 0.45 + t * (0.85 + 0.14 * fk);
    float zOrb = sin(oa);
    if (zOrb < 0.0) {
      vec2 sp = vec2(cos(oa) * (0.94 + 0.16 * mod(fk, 2.0)), sin(oa) * 0.28 + (fk - 1.5) * 0.30);
      drawMiniShard(q, sp, 0.15 + 0.04 * mod(fk, 2.0), sin(t * 2.2 + fk) * 0.35, alpha * 0.90, sc, glw);
    }
  }

  // 3. Exact 18-Plane Analytical Raytracing of Hero Brilliant-Cut Anime Crystal!
  if (qLen < 1.62) {
    float yaw   = t * 0.58 + uMouse.x * 0.85 + 0.36;
    float pitch = 0.15 + uMouse.y * 0.42 + sin(t * 1.4) * 0.05;
    float roll  = -0.05 + cos(t * 1.1) * 0.04;
    mat3 R = crystalRot(yaw, pitch, roll);

    // Camera ray (CSS Y-down -> 3D +Y up so tall crown spire points UP!)
    vec3 roW = vec3(q.x * 0.96, -q.y * 0.96, 3.65);
    vec3 rdW = normalize(vec3(q.x * 0.20, -q.y * 0.20, -1.0));
    vec3 ro = R * roW;
    vec3 rd = R * rdW;

    float tNear, tFar;
    vec3 nNear, nFar;
    int idNear, idFar;
    traceCrystal18(ro, rd, tNear, tFar, nNear, nFar, idNear, idFar);

    if (tNear < tFar && tFar > 0.0) {
      vec3 P = ro + rd * tNear;
      vec3 N = nNear;
      float thickness = max(0.0, tFar - tNear);

      // Exact 3D front bevel ridge edge distance
      float fEdge = crystalEdgeDist(P, idNear);
      float ridgeLine = 1.0 - smoothstep(0.006, 0.026, fEdge);

      // Real Snell Internal Refraction -> exact 3D back-wall exit facet & refracted internal ridges!
      vec3 rdIn = refract(rd, N, 1.0 / 1.62);
      if (length(rdIn) < 0.01) rdIn = rd;
      float tIn0, tExit;
      vec3 nIn0, nBack;
      int idIn0, idBack;
      traceCrystal18(P + rdIn * 0.004, rdIn, tIn0, tExit, nIn0, nBack, idIn0, idBack);
      vec3 Pback = P + rdIn * max(0.01, tExit);
      float bEdge = crystalEdgeDist(Pback, idBack);
      float backRidge = (1.0 - smoothstep(0.007, 0.032, bEdge)) * 0.58;

      // Internal Delaunay crystalline micro-facets refracted across back facets!
      vec2 vorUv1 = Pback.xy * 3.1 + Pback.zy * 2.0 + uMouse * 0.35 + vec2(t * 0.06, -t * 0.05);
      vec2 vorUv2 = rot2(Pback.xy * 4.6 - Pback.xz * 2.5, 0.55) + vec2(-t * 0.04, t * 0.06);
      vec3 vor1 = voronoiCrystal(vorUv1);
      vec3 vor2 = voronoiCrystal(vorUv2);
      float facetStep = floor(vor1.z * 5.0) / 4.0;
      float subStep   = floor(vor2.z * 4.0) / 3.0;
      float causticNet = (1.0 - smoothstep(0.015, 0.080, vor1.y)) * 0.45
                       + (1.0 - smoothstep(0.012, 0.068, vor2.y)) * 0.30;

      // Per-facet distinct jewel identity so adjacent flat planes SNAP with dramatic anime contrast!
      float fIdRand = hash11(float(idNear) * 17.3 + 2.1);
      float bIdRand = hash11(float(idBack) * 23.7 + 4.3);

      // World key & rim lights transformed into crystal local space (tracking uMouse live!)
      vec3 L1 = R * normalize(vec3(-0.56 + uMouse.x * 0.32, 0.72 - uMouse.y * 0.25, 0.56));
      vec3 L2 = R * normalize(vec3( 0.72, -0.45, 0.38));
      float ndl = dot(N, L1) * 0.5 + 0.5;
      float ndl2 = dot(N, L2) * 0.5 + 0.5;
      float celBand = smoothstep(0.38, 0.43, ndl) * 0.46 + smoothstep(0.70, 0.75, ndl) * 0.54;
      float backLit = clamp(dot(-nBack, L1) * 0.5 + 0.5, 0.0, 1.0);
      float fres = pow(1.0 - clamp(dot(-rd, N), 0.0, 1.0), 2.35);
      float absorb = exp(-max(0.0, tExit) * 0.78);

      // RICH DEEP-JEWEL HIGH-CONTRAST ANIME PALETTE (deep saturated amethyst/sapphire/ruby facets vs diamond fire!)
      vec3 abyssal   = mix(uElInk * 0.16, uElDeep * 0.34, 0.52);
      vec3 richGem   = mix(uElDeep * 0.96, uElPri * 1.18, 0.35 + 0.65 * fIdRand);
      vec3 vividGem  = mix(uElPri * 1.12, uElSec * 1.05, 0.30 + 0.70 * bIdRand);
      vec3 gem = mix(abyssal, richGem, clamp(celBand * 0.58 + facetStep * 0.28 + backLit * 0.16 * absorb, 0.0, 1.0));
      gem = mix(gem, vividGem, smoothstep(0.54, 0.88, celBand * 0.52 + subStep * 0.34 + bIdRand * 0.28) * 0.68);
      // Translucent jewel sparkle toward upper spire & lower point
      gem += uElPri * (smoothstep(0.58, 1.24, abs(P.y)) * 0.36 * absorb);

      // Fiery Saturated Prismatic RGB Spectral Dispersion (iconic rainbow cyan/emerald/magenta/gold fire!)
      float dispPhase = dot(rdIn, nBack) * 7.2 + Pback.x * 5.6 - Pback.y * 4.8 + vor1.z * 4.2 + uMouse.x * 1.6;
      vec3 rainbow = vec3(
        0.50 + 0.50 * sin(dispPhase),
        0.50 + 0.50 * sin(dispPhase + 2.094),
        0.50 + 0.50 * sin(dispPhase + 4.188)
      );
      rainbow = pow(clamp(rainbow, 0.0, 1.0), vec3(1.85)) * 1.55;
      float dispZone = clamp(
        smoothstep(-0.18, 0.62, -P.y * 0.82 + P.x * 0.50 + fres * 0.70) * (0.45 + 0.55 * fres),
        0.0, 1.0
      );
      gem = mix(gem, rainbow, clamp(dispZone * mix(0.48, 0.78, uDark), 0.0, 0.82));

      // Tight, Piercing 3D Refracted Inner Star Heart (pinpoint diamond heart — preserves vivid jewel facet colors!)
      vec3 toHeart = vec3(0.0, 0.05, 0.0) - P;
      float hProj = dot(toHeart, rdIn);
      float heartD = length(toHeart - rdIn * hProj);
      float coreTight = exp(-heartD * heartD * 96.0);
      float coreMid   = exp(-heartD * heartD * 24.0);
      gem += mix(uElPri, uElSec, 0.62) * (coreMid * 0.55) + vec3(1.0, 0.98, 1.0) * (coreTight * mix(0.90, 1.45, uDark));

      // Razor Diamond Mirror Specular ONLY on tightly angled facing planes + subtle rim catchlight
      float spec1 = pow(max(0.0, dot(reflect(rd, N), L1)), 54.0);
      float spec2 = pow(max(0.0, dot(reflect(rd, N), L2)), 24.0);
      gem += vec3(1.0, 0.99, 1.0) * (spec1 * 1.15) + mix(uElSec, vec3(1.0), 0.35) * (spec2 * 0.42);

      // Crisp 3D Front Facet Ridges + Refracted Back-Wall Wireframe + Subtle Caustic Net!
      vec3 ridgeCol = mix(uElHot, vec3(1.0), 0.72);
      gem = mix(gem, ridgeCol, clamp(ridgeLine * 0.78 + backRidge * 0.42 + causticNet * 0.20, 0.0, 0.86));

      // Crisp Inner White Rim Highlight on lit silhouette edge + Bold Dark-Ink Anime Silhouette!
      float innerRim = (1.0 - smoothstep(0.06, 0.18, thickness)) * smoothstep(0.36, 0.80, ndl + ndl2 * 0.35);
      gem = mix(gem, vec3(1.0), innerRim * 0.70);
      float outerEdge = 1.0 - smoothstep(0.0, 0.12, thickness);
      vec3 inkCol = mix(uElInk * 0.32, vec3(0.03, 0.01, 0.08), uDark);
      gem = mix(gem, inkCol, outerEdge * 0.96);

      sc.rgb = mix(sc.a > 0.001 ? sc.rgb : gem, gem, alpha);
      sc.a = max(sc.a, alpha);
      // Completely clear background bloom under the crystal + emit selective HDR sparkle ONLY on heart, speculars & rainbow!
      glw *= (1.0 - alpha * 0.98);
      glw += (mix(uElPri, uElSec, 0.55) * (coreMid * 0.36 + ridgeLine * 0.18 + fres * 0.22)
           + rainbow * (dispZone * 0.34)
           + uElHot * (coreTight * 0.92 + spec1 * 0.72)) * alpha * mix(0.24, 0.65, uDark);
    } else {
      // Bold Hand-Inked Outer Anime Silhouette Contour + Subtle Elemental Rim Aura right outside the crystal!
      float missGap = tNear - tFar;
      float inkMask = (1.0 - smoothstep(0.0, 0.105, missGap)) * alpha;
      float auraRim = (1.0 - smoothstep(0.02, 0.34, missGap)) * alpha;
      if (auraRim > 0.005) {
        vec3 rimC = mix(uElPri, uElSec, 0.55);
        sc.rgb += rimC * (auraRim * mix(0.16, 0.36, uDark));
        sc.a = max(sc.a, auraRim * mix(0.18, 0.40, uDark));
        glw += rimC * (auraRim * mix(0.22, 0.65, uDark));
      }
      if (inkMask > 0.005) {
        vec3 inkCol = mix(uElInk * 0.38, vec3(0.04, 0.015, 0.09), uDark);
        sc.rgb = mix(sc.a > 0.001 ? sc.rgb : inkCol, inkCol, inkMask * 0.95);
        sc.a = max(sc.a, inkMask * 0.96);
      }
    }
  }

  // 4. Orbiting mini 3D crystal shards — FRONT PASS (in front of main crystal!)
  for (int k = 0; k < 4; k++) {
    float fk = float(k);
    float oa = fk * 1.5708 + 0.45 + t * (0.85 + 0.14 * fk);
    float zOrb = sin(oa);
    if (zOrb >= 0.0) {
      vec2 sp = vec2(cos(oa) * (0.94 + 0.16 * mod(fk, 2.0)), sin(oa) * 0.28 + (fk - 1.5) * 0.30);
      drawMiniShard(q, sp, 0.16 + 0.04 * mod(fk, 2.0), sin(t * 2.2 + fk) * 0.35, alpha * 0.96, sc, glw);
    }
  }

  // 5. Crisp 4-Point Gem Sparkles on Crown Shoulder & Lower Pavilion Facet!
  float twA = 0.72 + 0.28 * sin(t * 7.8);
  float twB = 0.65 + 0.35 * cos(t * 6.5 + 1.4);
  float glA = starSparkle(qPx - vec2(-0.34, -0.64) * scalePx, scalePx * 0.18 * twA) * alpha;
  float glB = starSparkle(qPx - vec2( 0.34,  0.46) * scalePx, scalePx * 0.14 * twB) * alpha;
  float glTot = clamp(glA + glB, 0.0, 1.0);
  if (glTot > 0.01) {
    vec3 gCol = uDark > 0.5 ? (vec3(1.0) * 1.9) : vec3(1.0);
    sc.rgb = mix(sc.rgb, gCol, glTot);
    sc.a = max(sc.a, glTot);
    glw += mix(uElSec, uElHot, 0.6) * (glTot * mix(0.35, 0.92, uDark));
  }
}

// Evaluate GPU HDR SDF Lightning (layer 0, 1: turbulent electric plasma) OR Laser Beams (layer 2: razor-straight!)
vec3 evalEnergySegments(vec2 p, float layerFilter, float tStep, bool includeFlares) {
  if (uBoltCount <= 0 && (!includeFlares || uFlareCount <= 0)) return vec3(0.0);
  vec2 warp = vec2(
    snoise(p * 0.068 + vec2(tStep * 3.7, tStep * 1.9)),
    snoise(p * 0.068 + vec2(-tStep * 2.9 + 19.3, tStep * 4.1))
  );
  vec2 pw = p + warp * 1.45;

  float coreAcc = 0.0;
  float sheathAcc = 0.0;
  float auraAcc = 0.0;

  for (int i = 0; i < 96; i++) {
    if (i >= uBoltCount) break;
    vec4 ab = texelFetch(uBoltTex, ivec2(i, 0), 0);
    vec4 pr = texelFetch(uBoltTex, ivec2(i, 1), 0);
    if (layerFilter >= 0.0 && abs(pr.w - layerFilter) > 0.25) continue;

    vec2 a = ab.xy;
    vec2 b = ab.zw;
    vec2 lo = min(a, b) - 96.0;
    vec2 hi = max(a, b) + 96.0;
    if (p.x < lo.x || p.x > hi.x || p.y < lo.y || p.y > hi.y) continue;

    bool isLaser = (pr.w > 1.5);
    vec2 ba = b - a;
    float ba2 = max(dot(ba, ba), 0.001);
    float hu = clamp(dot(p - a, ba) / ba2, 0.0, 1.0);
    float du = length((p - a) - ba * hu);

    float w = mix(pr.x, pr.y, hu);
    float df = du;
    if (!isLaser) {
      float hw0 = clamp(dot(pw - a, ba) / ba2, 0.0, 1.0);
      float dw = length((pw - a) - ba * hw0);
      float tipPin = smoothstep(0.0, 1.3, w);
      df = mix(du, dw, tipPin * 0.68);
    }
    float inten = pr.z;

    float hw = max(0.20, w * 0.5);
    float cVal = smoothstep(hw * 0.98 + 0.42, hw * 0.14, df) * inten * smoothstep(0.04, 0.55, w + 0.12);
    float sRad = hw * (isLaser ? 1.35 : 1.12) + mix(isLaser ? 2.4 : 2.05, isLaser ? 3.2 : 2.55, uDark);
    float sVal = smoothstep(sRad + 1.15, hw * 0.55, df) * inten;
    float radFade = smoothstep(88.0, 16.0, df);
    float aVal = (1.0 / (1.0 + pow(df / (hw * 1.35 + (isLaser ? 4.4 : 3.2)), 1.8))) * radFade * inten * smoothstep(0.04, 1.0, w + 0.35);

    coreAcc += cVal * (isLaser ? 1.25 : 1.0);
    sheathAcc = max(sheathAcc, sVal) + sVal * (isLaser ? 0.20 : 0.14);
    auraAcc += aVal * (isLaser ? 0.62 : 0.48);
  }

  if (includeFlares) {
    for (int j = 0; j < 16; j++) {
      if (j >= uFlareCount) break;
      vec4 fl = texelFetch(uFlareTex, ivec2(j, 0), 0);
      if (fl.w <= 0.01) continue;
      vec2 q = p - fl.xy;
      float r = max(2.0, fl.z);
      float dist = length(q);
      if (dist > r * 4.5) continue;
      float fFade = smoothstep(r * 4.2, r * 1.15, dist);
      float starH = exp(-abs(q.y) / (r * 0.085 + 0.35)) * exp(-abs(q.x) / (r * 0.88));
      float starV = exp(-abs(q.x) / (r * 0.085 + 0.35)) * exp(-abs(q.y) / (r * 0.88));
      float orb = exp(-(dist * dist) / (r * r * 0.25));
      coreAcc += (orb * 1.15 + (starH + starV) * 0.56) * fFade * fl.w;
      sheathAcc += (orb * 0.95 + (starH + starV) * 0.88) * fFade * fl.w;
      auraAcc += exp(-dist / (r * 0.72)) * fFade * fl.w * 0.74;
    }
  }

  return vec3(coreAcc, sheathAcc, auraAcc);
}

void addEnergyToOut(vec3 lf, vec3 coreCol, vec3 outCol, vec3 glowCol, float alphaMask, inout vec4 sc, inout vec3 glw) {
  if (alphaMask <= 0.005) return;
  float cE = lf.x * alphaMask;
  float sE = lf.y * alphaMask;
  float aE = lf.z * alphaMask;
  if (cE + sE + aE < 0.004) return;

  if (uDark > 0.5) {
    vec3 hdr = coreCol * (cE * 4.1) + outCol * (sE * 2.15) + glowCol * (aE * 0.98);
    float cov = clamp(max(cE * 1.35, sE * 0.96) + aE * 0.28, 0.0, 1.0);
    sc.rgb = mix(sc.rgb, hdr, clamp(cov, 0.0, 1.0)) + hdr * 0.42 * alphaMask;
    sc.a = max(sc.a, cov);
    glw += coreCol * (cE * 1.9) + outCol * (sE * 1.4) + glowCol * (aE * 0.96);
  } else {
    float outCov = clamp(sE * 1.14, 0.0, 1.0);
    float coreCov = clamp(cE * 1.32, 0.0, 1.0);
    float auraCov = clamp(aE * 0.38, 0.0, 0.56);
    sc.rgb = mix(sc.rgb, glowCol * 1.12, auraCov * (1.0 - outCov));
    sc.a = max(sc.a, auraCov * 0.68);
    sc.rgb = mix(sc.rgb, outCol * 1.16, outCov);
    sc.a = max(sc.a, outCov);
    sc.rgb = mix(sc.rgb, vec3(1.48), coreCov);
    sc.a = max(sc.a, coreCov);
    glw += outCol * (sE * 0.88 + aE * 0.52) + coreCol * (cE * 0.40);
  }
}

void main() {
  vec2 p = (vUv - 0.5) * uRes;
  p.y = -p.y;

  vec2 edgeD = (uRes * 0.5 - abs(p)) / 38.0;
  float edgeMask = smoothstep(0.0, 1.0, min(edgeD.x, edgeD.y));

  vec4 sc = vec4(0.0);
  vec3 glw = vec3(0.0);
  float t = uTime;
  float tStep = floor(t * 14.0);

  // =========================================================================
  // PENTAGON GLYPH HDR AURA HALOS (Active whenever ANY of the 5 glyphs are lit!)
  // =========================================================================
  float maxGlyph = max(max(uGlyphA.x, uGlyphA.y), max(max(uGlyphA.z, uGlyphA.w), uGlyph4));
  if (maxGlyph > 0.01) {
    for (int k = 0; k < 5; k++) {
      float gv = glyphVal(k);
      if (gv <= 0.01) continue;
      vec2 vp = p - pentVertex(k);
      float d = length(vp);
      if (d > 82.0) continue;
      // Glowing outer arcane aura + crisp HDR magic ring behind each glyph medallion!
      float hFade = smoothstep(78.0, 22.0, d);
      float halo = exp(-d / 22.0) * hFade * gv;
      float ring = smoothstep(2.4, 0.4, abs(d - 23.0)) * gv;
      float inner = exp(-(d * d) / 280.0) * gv;
      vec3 gCol = mix(uElPri, mix(uElPri, uElSec, 0.50), uDark);
      vec3 cCol = uElHot;
      if (uDark > 0.5) {
        sc.rgb += gCol * (halo * 0.65 + ring * 2.2) + cCol * (ring * 1.4 + inner * 0.75);
        sc.a = max(sc.a, clamp(ring * 0.95 + halo * 0.52, 0.0, 1.0));
        glw += gCol * (halo * 1.15 + ring * 2.1 + inner * 0.95);
      } else {
        sc.rgb = mix(sc.a > 0.001 ? sc.rgb : gCol * 1.08, gCol * 1.08, clamp(halo * 0.42 + ring * 0.92, 0.0, 0.95));
        sc.a = max(sc.a, clamp(halo * 0.42 + ring * 0.92, 0.0, 0.95));
        glw += gCol * (halo * 0.55 + ring * 0.95);
      }
    }
  }

  // =========================================================================
  // STAGE 01 & 02A · INK FLAME / SPELL CHARGE FLAMES + PENTAGON LASER LOCK & DISSOLVE!
  // =========================================================================
  float chargeA = max(uHoverA, uLockU >= 0.0 ? 1.0 : 0.0);
  if (chargeA > 0.01) {
    float tiltRad = uLockU >= 0.0 ? 0.0 : 0.087; // slight -5deg hover tilt, straightens on laser lock!
    vec2 pDrop = rot2(p, tiltRad);
    float dBox = sdRoundBox(pDrop, vec2(121.0, 76.0), 18.0);
    float behindMask = smoothstep(-1.5, 2.0, dBox);

    // Sculpted Voronoi-eroded 3-band stepped cel flames hugging the dropbox fire language!)
    float lockBoost = uLockU >= 0.0 ? (1.0 + uLockU * 0.55) : 1.0;
    float rise = clamp((-p.y + 72.0) / 185.0, 0.0, 1.0);
    vec2 curlUv = vec2(p.x * 0.020, p.y * 0.016 + t * (1.85 * lockBoost));
    vec2 cWarp = vec2(
      snoise(curlUv + vec2(3.1, 0.0)),
      snoise(curlUv * 1.25 + vec2(17.4, -t * 1.0))
    );
    float fNoise = fbm3(vec2(p.x * 0.029, p.y * 0.019 + t * 2.45) + cWarp * 0.72);
    float fVor = voronoiCrystal(vec2(p.x * 0.028 + cWarp.x * 0.5, (p.y + t * 88.0 * lockBoost) * 0.022)).x;
    float tongueLick = 0.5 + 0.5 * sin(p.x * 0.072 + cWarp.x * 2.4);

    float reach = mix(16.0, 46.0 * lockBoost, 1.0 - smoothstep(-90.0, 52.0, p.y)) * (0.65 + 0.55 * tongueLick);
    float topCap = smoothstep(-190.0, -125.0, p.y);
    float flameField = (((reach * (0.44 + 0.56 * fNoise + 0.34 * (1.0 - fVor)) - dBox) / max(16.0, reach)) - 0.05) * topCap;

    // Bold dark-ink outer cel silhouette + 3-band stepped element fire interior!
    float outerM = smoothstep(0.03, 0.09, flameField) * behindMask * chargeA;
    float bodyM  = smoothstep(0.13, 0.19, flameField) * behindMask * chargeA;
    float midM   = smoothstep(0.36, 0.42, flameField + (1.0 - rise) * 0.24) * bodyM;
    float hotM   = smoothstep(0.66, 0.72, flameField + exp(-max(0.0, dBox) / 10.0) * 0.42) * bodyM;

    vec3 inkCol  = mix(uElInk * 0.48, uElInk * 0.24, uDark);
    vec3 fCol    = mix(uElPri, uElSec, midM);
    fCol         = mix(fCol, mix(uElHot, vec3(1.0), 0.75), hotM);
    vec3 finalF  = mix(inkCol, fCol * mix(1.06, 1.38, uDark), bodyM);

    sc.rgb = mix(sc.a > 0.001 ? sc.rgb : finalF, finalF, outerM);
    sc.a = max(sc.a, outerM);
    float edgeFire = max(0.0, midM * 0.85 + hotM * 1.15);
    glw += fCol * (edgeFire * mix(0.62, 1.25, uDark) * lockBoost);

    // Stage 02A · File Dissolve Arcane Vortex & Burning Element Flame Wisps right at the center of the dropbox!
    if (uLockU >= 0.0) {
      float lu = uLockU;
      float dCent = length(p);
      float vortAng = atan(p.y, p.x) + dCent * 0.028 - lu * 7.5;
      float vNoise = fbm2(vec2(vortAng * 2.2, dCent * 0.04 - lu * 4.0));
      float vortR = mix(72.0, 26.0, lu * lu);
      float vMask = smoothstep(vortR + 28.0, vortR * 0.2, dCent) * (0.45 + 0.65 * vNoise) * smoothstep(0.0, 0.22, lu);
      float coreSing = exp(-(dCent * dCent) / (mix(900.0, 260.0, lu))) * pow(lu, 1.4);

      vec3 vCol = mix(uElPri, uElSec, vNoise);
      if (uDark > 0.5) {
        sc.rgb += vCol * (vMask * 1.45) + (uElHot * 4.4) * coreSing;
        sc.a = max(sc.a, clamp(vMask * 0.85 + coreSing, 0.0, 1.0));
        glw += vCol * (vMask * 1.85) + (uElSec * 3.4) * coreSing;
      } else {
        sc.rgb = mix(sc.rgb, vCol * 1.15, clamp(vMask * 0.72, 0.0, 0.82));
        sc.rgb = mix(sc.rgb, uElHot * 1.38, clamp(coreSing * 1.1, 0.0, 1.0));
        sc.a = max(sc.a, clamp(vMask * 0.75 + coreSing, 0.0, 1.0));
        glw += vCol * (vMask * 0.85 + coreSing * 1.5);
      }

      // 26 dissolving element ember sparks tearing upward off the dissolving file card!
      for (int e = 0; e < 26; e++) {
        float fe = float(e);
        float ex0 = (hash11(fe * 13.7 + 1.2) - 0.5) * 82.0;
        float ey0 = (hash11(fe * 19.3 + 2.4) - 0.5) * 90.0;
        float eLag = hash11(fe * 29.1) * 0.35;
        float eu = clamp((lu - eLag) / max(0.25, 1.0 - eLag), 0.0, 1.0);
        if (eu <= 0.01) continue;
        vec2 ep = vec2(
          mix(ex0, ex0 * 0.35 + sin(fe * 4.1 + eu * 8.0) * 18.0, eu),
          ey0 - eu * (58.0 + hash11(fe * 7.7) * 52.0)
        );
        float er = (3.8 + hash11(fe * 37.3) * 4.5) * (1.0 - eu * 0.65);
        float ed = length(p - ep);
        if (ed > er * 2.2) continue;
        float em = exp(-(ed * ed) / (er * er * 0.35)) * sin(eu * 3.14159);
        vec3 ec = mix(uElSec, uElHot * 1.4, exp(-(ed * ed) / (er * er * 0.12)));
        sc.rgb = mix(sc.rgb, ec * mix(1.1, 2.6, uDark), clamp(em, 0.0, 1.0));
        sc.a = max(sc.a, clamp(em * 0.95, 0.0, 1.0));
        glw += uElPri * (em * mix(0.85, 2.0, uDark));
      }
    }

    // Layer 0: Turbulent element ink lightning crackling around dropbox & glyphs
    vec3 lfInk = evalEnergySegments(p, 0.0, tStep, uLockU < 0.0);
    addEnergyToOut(lfInk, uBoltCore, uBoltOut, uBoltGlow, chargeA, sc, glw);

    // Layer 2: RAZOR-STRAIGHT HDR ELEMENT LASER BEAMS connecting the 5 pentagon points + pentagram star!
    if (uLockU >= 0.0) {
      vec3 lfLaser = evalEnergySegments(p, 2.0, tStep, true);
      vec3 lCore = uElHot;
      vec3 lOut  = uDark > 0.5 ? mix(uElPri, uElSec, 0.55) : uElPri * 0.92;
      vec3 lGlow = uDark > 0.5 ? uElPri : mix(uElPri, uElSec, 0.35);
      addEnergyToOut(lfLaser, lCore, lOut, lGlow, 1.0, sc, glw);
    }
  }

  // =========================================================================
  // STAGE 02B · CONCEPT 1 · ARCANE ALCHEMY FORGE (LOTUS SPELLFIRE MANDALA + INWARD VORTEX!)
  // (Zero crater smoke cloud! Layered 10-petal translucent violet-magenta lotus spellfire,
  //  swirling inward logarithmic alchemy ribbons, spinning concentric HDR magic circles,
  //  drifting luminous petals & 4-point star sparkles forging the central amethyst crystal!)
  // =========================================================================
  if (uImpactU >= 0.0 && uImpactU < 1.0) {
    float u = uImpactU;
    float rad = length(p);
    float ang = atan(p.y, p.x);

    // Snappy elastic lotus bloom open (0.0 -> 0.24), luminous forge hold, then graceful fold inward (0.76 -> 1.0)!
    float openE  = 1.0 - pow(1.0 - min(1.0, u / 0.24), 3.0);
    float closeE = smoothstep(1.0, 0.72, u);
    float fScale = mix(0.42, 1.03, openE) * mix(0.62, 1.0, closeE);
    float fAlpha = smoothstep(0.0, 0.055, u) * smoothstep(1.0, 0.80, u);
    vec2 qp = p / max(0.05, fScale);
    float qRad = length(qp);

    // --- PASS 0: OPENING TRANSMUTATION 8-POINT RADIANT FLASH & EXPANDING ALCHEMY PULSE RING ---
    if (u < 0.14) {
      float fu = 1.0 - u / 0.14;
      float spk = pow(abs(cos(ang * 4.0)), 6.0);
      float burstR = mix(42.0, 178.0, spk) * (0.65 + 0.55 * (u / 0.14));
      float bM = smoothstep(burstR + 8.0, burstR * 0.25, rad) * fu * fu;
      vec3 fCol = uDark > 0.5 ? (uElHot * 3.8) : mix(uElPri, uElSec, 0.65);
      sc.rgb = mix(sc.rgb, fCol, clamp(bM * 0.85, 0.0, 0.95));
      sc.a = max(sc.a, clamp(bM * 0.85, 0.0, 0.95));
      glw += mix(uElPri, uElSec, 0.5) * bM * mix(0.75, 1.95, uDark);
    }
    if (u < 0.36) {
      float ru = u / 0.36;
      float ringR = mix(36.0, 178.0, 1.0 - pow(1.0 - ru, 2.5));
      float dR = abs(rad - ringR);
      float rFade = (1.0 - ru) * (1.0 - ru);
      float rLine = smoothstep(3.2, 0.5, dR) * rFade;
      if (rLine > 0.005) {
        vec3 rCol = uDark > 0.5 ? mix(uElPri, uElHot, 0.45) * 2.1 : mix(uElPri, uElSec, 0.4);
        float aR = clamp(rLine * 0.85, 0.0, 0.92);
        sc.rgb = mix(sc.a > 0.001 ? sc.rgb : rCol, rCol, aR);
        sc.a = max(sc.a, aR);
        glw += uElPri * (rLine * mix(0.65, 1.45, uDark));
      }
    }

    // --- PASS 1: LAYERED 10-PETAL TRANSLUCENT ELEMENT LOTUS SPELLFIRE MANDALA! ---
    if (fAlpha > 0.01 && qRad < 196.0) {
      float auraW = exp(-max(0.0, qRad - 110.0) / 28.0) * smoothstep(192.0, 118.0, qRad) * fAlpha;
      vec3 auraCol = mix(mix(uElPri, uElHot, 0.28), uElPri, uDark);
      if (uDark > 0.5) {
        sc.rgb += auraCol * (auraW * 0.24);
        sc.a = max(sc.a, clamp(auraW * 0.30, 0.0, 1.0));
        glw += auraCol * (auraW * 0.58);
      } else {
        float aA = clamp(auraW * 0.22, 0.0, 0.26);
        sc.rgb = mix(sc.a > 0.001 ? sc.rgb : auraCol, auraCol, aA);
        sc.a = max(sc.a, aA);
        glw += auraCol * (auraW * 0.24);
      }

      // Layer 1A: Outer 10-petal pointed lotus flower
      float outerSwirl = mix(0.14, 0.44, uDark) + 0.06 * sin(t * 2.8);
      vec3 lpOut = lotusPetalLayer(qp, 10.0, 146.0, 90.0, outerSwirl, t * 0.34);
      float mOut = smoothstep(2.0, -1.5, lpOut.x) * fAlpha;
      if (mOut > 0.005 || lpOut.y > 0.01) {
        float tipGrad = smoothstep(72.0, 144.0, qRad);
        vec3 baseC = mix(uElPri, uElDeep, uDark * 0.72);
        vec3 tipC  = mix(mix(uElPri, uElSec, 0.68), uElSec, uDark);
        vec3 pCol = mix(baseC, tipC, tipGrad) + uElHot * (0.18 * lpOut.z);
        if (uDark > 0.5) {
          sc.rgb = mix(sc.rgb, pCol * 0.96, mOut * 0.68);
          sc.rgb += mix(uElSec, uElHot, 0.30) * (lpOut.y * fAlpha * 0.88);
          sc.a = max(sc.a, clamp(mOut * 0.76 + lpOut.y * fAlpha * 0.72, 0.0, 1.0));
          glw += mix(baseC, tipC, tipGrad) * (mOut * 0.52 + lpOut.y * fAlpha * 0.88);
        } else {
          sc.rgb = mix(sc.a > 0.001 ? sc.rgb : pCol, pCol, mOut * 0.76);
          sc.a = max(sc.a, mOut * 0.78);
          float edgeM = lpOut.y * fAlpha;
          sc.rgb = mix(sc.rgb, uElDeep * 1.15, edgeM * 0.88);
          sc.a = max(sc.a, edgeM * 0.88);
          glw += tipC * (mOut * 0.20 + edgeM * 0.32);
        }
      }

      // Layer 1B: Offset inner 10-petal lotus flower
      float innerSwirl = mix(-0.12, -0.54, uDark) - 0.05 * cos(t * 3.1);
      vec3 lpIn = lotusPetalLayer(qp, 10.0, 120.0, 70.0, innerSwirl, 0.31416 - t * 0.46);
      float mIn = smoothstep(2.0, -1.5, lpIn.x) * fAlpha;
      if (mIn > 0.005 || lpIn.y > 0.01) {
        float tipGrad2 = smoothstep(56.0, 118.0, qRad);
        vec3 inBase = mix(uElPri, uElDeep * 1.25, uDark * 0.45);
        vec3 inTip  = mix(mix(uElSec, uElHot, 0.22), uElSec * 1.08, uDark);
        vec3 pCol2 = mix(inBase, inTip, tipGrad2) + uElHot * (0.22 * lpIn.z);
        if (uDark > 0.5) {
          sc.rgb = mix(sc.rgb, pCol2 * 1.04, mIn * 0.68);
          sc.rgb += mix(uElSec, uElHot, 0.42) * (lpIn.y * fAlpha * 0.92);
          sc.a = max(sc.a, clamp(mIn * 0.80 + lpIn.y * fAlpha * 0.76, 0.0, 1.0));
          glw += inTip * (mIn * 0.56 + lpIn.y * fAlpha * 0.92);
        } else {
          sc.rgb = mix(sc.a > 0.001 ? sc.rgb : pCol2, pCol2, mIn * 0.70);
          sc.a = max(sc.a, mIn * 0.80);
          float edgeM2 = lpIn.y * fAlpha;
          sc.rgb = mix(sc.rgb, uElDeep * 1.35, edgeM2 * 0.82);
          sc.a = max(sc.a, edgeM2 * 0.82);
          glw += inTip * (mIn * 0.24 + edgeM2 * 0.34);
        }
      }
    }

    // --- PASS 2: SWIRLING INWARD LOGARITHMIC ALCHEMY SPELLFIRE VORTEX RIBBONS (r < 112) ---
    if (fAlpha > 0.01 && qRad < 118.0) {
      float vEnv = smoothstep(112.0, 76.0, qRad) * smoothstep(10.0, 32.0, qRad);
      float discM = smoothstep(104.0, 88.0, qRad) * fAlpha;
      vec3 crucCol = uDark > 0.5 ? (uElDeep * 0.24) : (uElDeep * 1.10);
      sc.rgb = mix(sc.rgb, crucCol, discM * mix(0.56, 0.88, uDark));
      sc.a = max(sc.a, discM * mix(0.64, 0.92, uDark));
      if (uDark > 0.5) glw *= (1.0 - discM * 0.55);

      float logR = log(max(12.0, qRad));
      float nW = fbm2(vec2(ang * 2.2 + t * 1.4, qRad * 0.038 - t * 2.6));
      float s1 = pow(0.5 + 0.5 * sin(ang * 5.0 + logR * 5.6 - t * 5.4 + nW * 1.5), 2.5);
      float s2 = pow(0.5 + 0.5 * sin(ang * 3.0 + logR * 4.2 - t * 4.1 - nW * 1.2 + 1.8), 2.9);
      float swirl = clamp((s1 * 0.78 + s2 * 0.56) * vEnv, 0.0, 1.0) * fAlpha;
      vec3 swCol = mix(uElPri, uElSec, clamp(s1 * 0.8 + nW * 0.25, 0.0, 1.0));
      if (uDark > 0.5) {
        sc.rgb += swCol * (swirl * 0.72);
        sc.a = max(sc.a, clamp(swirl * 0.80, 0.0, 1.0));
        glw += swCol * (swirl * 0.42);
      } else {
        sc.rgb = mix(sc.rgb, mix(swCol, uElHot, s2 * 0.5), clamp(swirl * 0.78, 0.0, 0.85));
        sc.a = max(sc.a, clamp(swirl * 0.82, 0.0, 0.92));
        glw += swCol * (swirl * 0.35);
      }
    }

    // --- PASS 3: GLOWING CONCENTRIC HDR ALCHEMY CIRCLES BEHIND CRYSTAL (zero center washout!) ---
    if (fAlpha > 0.01) {
      float cRing1 = smoothstep(2.3, 0.45, abs(qRad - 106.0));
      float cRing2 = smoothstep(1.9, 0.45, abs(qRad - 88.0));
      float ringsM = clamp(max(cRing1, cRing2 * 0.85), 0.0, 1.0) * fAlpha;
      if (ringsM > 0.01) {
        vec3 rCore = uDark > 0.5 ? mix(uElPri, uElHot, 0.55) * 1.45 : uElHot * 1.15;
        sc.rgb = mix(sc.rgb, rCore, clamp(ringsM * 0.86, 0.0, 1.0));
        sc.a = max(sc.a, clamp(ringsM * 0.92, 0.0, 1.0));
        glw += mix(uElPri, uElSec, 0.45) * (ringsM * mix(0.45, 0.72, uDark));
      }
    }

    // --- PASS 4: 12 ORBITING LUMINOUS PETALS + 10 CRISP 4-POINT STAR SPARKLES! ---
    if (fAlpha > 0.01) {
      for (int k = 0; k < 12; k++) {
        float fk = float(k);
        float pAng = fk * 0.5236 + t * (0.62 + hash11(fk * 11.3) * 0.35) * (mod(fk, 2.0) < 0.5 ? 1.0 : -1.0);
        float pDist = (114.0 + hash11(fk * 19.7) * 56.0) * fScale;
        vec2 pp = vec2(cos(pAng), sin(pAng)) * pDist;
        vec2 dq = rot2(p - pp, -pAng - 0.55);
        float pLen = 10.0 + hash11(fk * 29.3) * 7.0;
        float pWid = 4.2 + hash11(fk * 37.1) * 2.4;
        if (abs(dq.x) > pLen * 1.6 || abs(dq.y) > pWid * 2.4) continue;
        float lx = dq.x / pLen;
        float ly = dq.y / (pWid * max(0.08, 1.0 - lx * lx));
        float pm = smoothstep(1.15, 0.45, length(vec2(lx, ly))) * step(abs(lx), 1.0) * fAlpha;
        if (pm > 0.01) {
          vec3 pc = mix(uElSec, uElHot * 1.15, clamp(0.5 - lx * 0.5, 0.0, 1.0));
          sc.rgb = mix(sc.a > 0.001 ? sc.rgb : pc, pc * mix(1.06, 1.75, uDark), pm * 0.90);
          sc.a = max(sc.a, pm * 0.92);
          glw += uElSec * (pm * mix(0.42, 1.35, uDark));
        }
      }

      for (int s = 0; s < 10; s++) {
        float fs = float(s);
        float sAng = fs * 0.6283 + 0.3 + t * 0.25;
        float sDist = (s < 4 ? (34.0 + fs * 7.5) : (102.0 + hash11(fs * 23.1) * 62.0)) * fScale;
        vec2 sp = vec2(cos(sAng), sin(sAng)) * sDist;
        float tw = 0.55 + 0.45 * sin(t * 6.5 + fs * 2.3);
        float sr = (s < 4 ? 11.0 : 8.5) * (0.75 + 0.35 * tw);
        float sm = starSparkle(p - sp, sr) * tw * fAlpha;
        if (sm > 0.01) {
          vec3 sCol = uDark > 0.5 ? (uElHot * 2.8) : mix(uElSec, uElHot, 0.55) * 1.18;
          sc.rgb = mix(sc.a > 0.001 ? sc.rgb : sCol, sCol, clamp(sm, 0.0, 1.0));
          sc.a = max(sc.a, clamp(sm, 0.0, 1.0));
          glw += mix(uElPri, uElSec, 0.5) * (sm * mix(0.48, 1.45, uDark));
        }
      }
    }

    // --- PASS 5: TRUE ANALYTICAL 3D RAYTRACED 18-FACET PRISMATIC ANIME CRYSTAL! ---
    {
      float crysPop = clamp((u - 0.04) / 0.22, 0.0, 1.0);
      float crysEase = crysPop < 1.0
        ? (1.0 - pow(1.0 - crysPop, 3.0) + sin(crysPop * 3.14159265) * 0.14)
        : 1.0;
      float crysFold = u > 0.78 ? max(0.28, 1.0 - (u - 0.78) / 0.22) : 1.0;
      float cSc = crysEase * crysFold * fScale;
      float hoverY = sin(t * 4.4) * 3.8 * fScale;
      renderPrismaticCrystal3D(p - vec2(0.0, hoverY), 108.0 * cSc, fAlpha, t, 1.0, sc, glw);
    }
  }

  // =========================================================================
  // STAGE 03 · VERIFIED RELIC (COHESIVE GLOBAL ELEMENT AURA!)
  // =========================================================================
  if (uVerifyA > 0.01) {
    float vRad = length(p);

    float ringAura = exp(-abs(vRad - 96.0) / 16.0) * smoothstep(168.0, 108.0, vRad) * uVerifyA;
    float centerGlow = exp(-(vRad * vRad) / 9200.0) * smoothstep(165.0, 75.0, vRad) * uVerifyA;
    vec3 rGlowC = mix(mix(uElPri, uElHot, 0.25), uElPri, uDark);
    if (uDark > 0.5) {
      sc.rgb += rGlowC * (ringAura * 0.24 + centerGlow * 0.26);
      sc.a = max(sc.a, clamp((ringAura * 0.28 + centerGlow * 0.26), 0.0, 1.0));
      glw += rGlowC * (ringAura * 0.65 + centerGlow * 0.55);
    } else {
      float aRg = clamp((ringAura * 0.16 + centerGlow * 0.14), 0.0, 0.24);
      if (aRg > 0.002) {
        sc.rgb = mix(sc.a > 0.001 ? sc.rgb : rGlowC, rGlowC, aRg);
        sc.a = max(sc.a, aRg);
        glw += rGlowC * (ringAura * 0.22);
      }
    }

    if (vRad < 182.0) {
      vec2 wp = vec2(p.x * 0.012 - t * 0.28, p.y * 0.022);
      float wn = fbm2(wp + vec2(fbm2(wp * 1.4 + vec2(0.0, t * 0.22)), 0.0) * 0.85);
      float ribbon1 = exp(-pow((p.y + sin(p.x * 0.019 + t * 1.1) * 26.0 - 6.0) / 22.0, 2.0));
      float ribbon2 = exp(-pow((p.y - cos(p.x * 0.016 - t * 0.9) * 28.0 + 10.0) / 24.0, 2.0));
      float xFade = smoothstep(178.0, 86.0, abs(p.x)) * smoothstep(115.0, 42.0, abs(p.y));
      float wisp = max(ribbon1, ribbon2 * 0.85) * smoothstep(0.34, 0.74, wn) * xFade * uVerifyA;
      if (wisp > 0.005) {
        vec3 wCol = mix(mix(uElPri, uElHot, 0.22), mix(uElSec, uElHot, 0.32), wn);
        if (uDark > 0.5) {
          sc.rgb += wCol * (wisp * 0.52);
          sc.a = max(sc.a, clamp(wisp * 0.54, 0.0, 1.0));
          glw += wCol * (wisp * 0.72);
        } else {
          float aW = clamp(wisp * 0.26, 0.0, 0.30);
          sc.rgb = mix(sc.a > 0.001 ? sc.rgb : wCol, wCol, aW);
          sc.a = max(sc.a, aW);
          glw += wCol * (wisp * 0.20);
        }
      }
    }

    for (int i = 0; i < 24; i++) {
      float fi = float(i);
      float a0 = hash11(fi * 17.3 + 1.1) * 6.283185 + t * (0.08 + hash11(fi * 7.1) * 0.09) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
      float rBase = 62.0 + hash11(fi * 29.7 + 2.3) * 86.0;
      float lift = fract(hash11(fi * 31.1 + 3.7) + t * (0.08 + hash11(fi * 13.7) * 0.10));
      vec2 bp = vec2(cos(a0) * rBase * 1.18, sin(a0) * rBase * 0.84 - (lift - 0.5) * 34.0);
      float br = (4.0 + hash11(fi * 41.9) * 10.5) * (0.72 + 0.36 * sin(lift * 3.14159));
      float bd = length(p - bp);
      if (bd > br * 2.4) continue;
      float bFade = smoothstep(br * 2.3, br * 0.6, bd);
      float lifeF = sin(lift * 3.14159) * uVerifyA * bFade;
      float kind = mod(fi, 3.0);
      float softDisc = exp(-(bd * bd) / (br * br * 0.55));
      float hotCore  = exp(-(bd * bd) / (br * br * 0.14));
      float orb = (softDisc * 0.68 + hotCore * 0.54) * lifeF;
      vec3 bCol = kind < 1.0 ? uElPri : (kind < 2.0 ? uElSec : mix(uElPri, uElHot, 0.52));
      vec3 bHot = uElHot * 1.32;
      vec3 orbCol = mix(bCol, bHot, hotCore);
      if (uDark > 0.5) {
        sc.rgb += orbCol * (orb * 0.72);
        sc.a = max(sc.a, clamp(orb * 0.74, 0.0, 1.0));
        glw += bCol * (orb * 0.88);
      } else {
        float aO = clamp(orb * 0.58, 0.0, 0.76);
        if (aO > 0.002) {
          sc.rgb = mix(sc.a > 0.001 ? sc.rgb : orbCol, orbCol, aO);
          sc.a = max(sc.a, aO);
          glw += bCol * (orb * 0.28);
        }
      }
    }

    for (int s = 0; s < 10; s++) {
      float fs = float(s);
      float sa = fs * 0.6283 + 0.45 + t * 0.12;
      float sr0 = 84.0 + hash11(fs * 19.3) * 58.0;
      vec2 sp = vec2(cos(sa) * sr0 * 1.15, sin(sa) * sr0 * 0.88);
      float tw = 0.40 + 0.60 * pow(0.5 + 0.5 * sin(t * 3.6 + fs * 2.1), 1.8);
      float sz = (6.5 + hash11(fs * 43.7) * 5.0) * (0.75 + 0.35 * tw);
      float sm = starSparkle(p - sp, sz) * tw * uVerifyA;
      if (sm > 0.01) {
        vec3 sCol = uDark > 0.5 ? (uElHot * 2.4) : mix(uElPri, uElSec, 0.55);
        float aS = clamp(sm * 0.92, 0.0, 1.0);
        sc.rgb = mix(sc.a > 0.001 ? sc.rgb : sCol, sCol, aS);
        sc.a = max(sc.a, aS);
        glw += mix(uElPri, uElSec, 0.5) * (sm * mix(0.42, 1.25, uDark));
      }
    }

    // Living Floating 3D Raytraced Transmuted Relic Crystal hovering cleanly above the Verified Pill!
    if (uImpactU < 0.0 || uImpactU >= 1.0) {
      float relY = -98.0 + sin(t * 2.9) * 4.2;
      renderPrismaticCrystal3D(p - vec2(0.0, relY), 54.0, uVerifyA, t, 0.70, sc, glw);
    }
  }

  sc *= edgeMask;
  glw *= edgeMask;

  oScene = vec4(sc.rgb * sc.a, sc.a);
  oGlow = vec4(glw, 1.0);
}`,St=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uOff;
void main() {
  vec2 o = uTexel * uOff;
  vec4 c = texture(uTex, vUv) * 0.36;
  c += texture(uTex, vUv + vec2( o.x,  o.y)) * 0.16;
  c += texture(uTex, vUv + vec2(-o.x,  o.y)) * 0.16;
  c += texture(uTex, vUv + vec2( o.x, -o.y)) * 0.16;
  c += texture(uTex, vUv + vec2(-o.x, -o.y)) * 0.16;
  fragColor = c;
}`,At=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
vec3 hotSample(vec2 uv) {
  vec3 c = texture(uTex, uv).rgb;
  float peak = max(c.r, max(c.g, c.b));
  float keep = smoothstep(1.35, 2.6, peak);
  return c * keep;
}
void main() {
  vec3 acc = hotSample(vUv) * 0.22;
  float w[6] = float[6](0.17, 0.13, 0.09, 0.055, 0.03, 0.015);
  for (int i = 1; i <= 6; i++) {
    float dx = float(i) * 3.0 * uTexel.x;
    acc += (hotSample(vUv + vec2(dx, 0.0)) + hotSample(vUv - vec2(dx, 0.0))) * w[i - 1];
  }
  fragColor = vec4(acc, 1.0);
}`,Tt=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uScene;
uniform sampler2D uBloom1;
uniform sampler2D uBloom2;
uniform sampler2D uBloom3;
uniform sampler2D uBloom4;
uniform sampler2D uStreak;
uniform vec2 uRes;
uniform float uDark;
uniform float uHoverA;
uniform float uLockA;
uniform float uVerifyA;
uniform float uShockU;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

void main() {
  vec2 uv = vUv;
  vec2 dCenter = uv - 0.5;
  float r = length(dCenter);
  vec2 dir = r > 0.0001 ? dCenter / r : vec2(0.0);

  float ca = 0.0;
  if (uShockU > 0.001 && uShockU < 1.0) {
    float waveR = uShockU * 0.46;
    float band = exp(-pow((r - waveR) / 0.065, 2.0)) * (1.0 - uShockU);
    uv -= dir * band * 0.011;
    ca = band * 0.0065;
  }

  vec4 sc;
  if (ca > 0.0002) {
    vec4 scR = texture(uScene, uv + dir * ca);
    vec4 scG = texture(uScene, uv);
    vec4 scB = texture(uScene, uv - dir * ca);
    sc = vec4(scR.r, scG.g, scB.b, max(scG.a, max(scR.a, scB.a)));
  } else {
    sc = texture(uScene, uv);
  }

  vec3 b1 = texture(uBloom1, uv).rgb;
  vec3 b2 = texture(uBloom2, uv).rgb;
  vec3 b3 = texture(uBloom3, uv).rgb;
  vec3 b4 = texture(uBloom4, uv).rgb;
  vec3 st = texture(uStreak, uv).rgb;

  vec3 bloom = uDark > 0.5
    ? (b1 * 0.50 + b2 * 0.38 + b3 * 0.26 + b4 * 0.16 + st * 0.26)
    : (b1 * 0.44 + b2 * 0.26 + b3 * 0.14 + b4 * 0.06 + st * 0.16);

  // Protect DOM card interiors from bloom washout during hover & verified (allow full bloom during laser-lock!)
  vec2 p = (vUv - 0.5) * uRes;
  p.y = -p.y;
  float bloomKeep = 1.0;
  if (uHoverA > 0.02 && uLockA < 0.02) {
    float dBox = sdRoundBox(rot2(p, 0.087), vec2(118.0, 73.0), 16.0);
    float insideCard = smoothstep(8.0, -14.0, dBox);
    bloomKeep *= mix(1.0, 0.12, insideCard * uHoverA);
  }
  if (uVerifyA > 0.02) {
    float dPill = sdRoundBox(p, vec2(106.0, 22.0), 22.0);
    float insidePill = smoothstep(6.0, -10.0, dPill);
    bloomKeep *= mix(1.0, 0.14, insidePill * uVerifyA);
  }
  bloom *= bloomKeep;

  vec2 eDist = (0.5 - abs(vUv - 0.5)) / 0.11;
  float eFade = smoothstep(0.0, 1.0, min(eDist.x, eDist.y));
  bloom *= eFade;

  if (uDark > 0.5) {
    vec3 hdr = sc.rgb + bloom * 0.90;
    float bLum = max(bloom.r, max(bloom.g, bloom.b));
    float outA = clamp(max(sc.a, 1.0 - exp(-bLum * 1.12)), 0.0, 1.0);
    vec3 col = aces(hdr);
    fragColor = vec4(col, outA);
  } else {
    vec3 unpre = sc.a > 0.001 ? sc.rgb / sc.a : vec3(0.0);
    vec3 scTone = clamp(unpre / (1.0 + max(vec3(0.0), unpre - 1.0) * 0.55), 0.0, 1.0);
    float bPeak = max(bloom.r, max(bloom.g, bloom.b));
    vec3 bNorm = bPeak > 0.001 ? bloom / bPeak : vec3(0.0);
    float bAlpha = clamp(1.0 - exp(-bPeak * 0.62), 0.0, 0.66) * (1.0 - sc.a * 0.80);
    vec3 bTone = clamp(bNorm * 1.06, 0.0, 1.0);
    vec3 premul = scTone * sc.a + bTone * bAlpha * (1.0 - sc.a);
    float outA = clamp(sc.a + bAlpha * (1.0 - sc.a), 0.0, 1.0);
    float hot = max(0.0, max(unpre.r, max(unpre.g, unpre.b)) - 1.12) * sc.a;
    premul = mix(premul, vec3(outA), clamp(hot * 0.50, 0.0, 0.72));
    fragColor = vec4(clamp(premul, 0.0, 1.0), outA);
  }
}`;function it(L,b,k){const a=L.createShader(b);if(L.shaderSource(a,k),L.compileShader(a),!L.getShaderParameter(a,L.COMPILE_STATUS))throw new Error("SakugaGL shader error: "+L.getShaderInfoLog(a));return a}function Ve(L,b,k){const a=L.createProgram();if(L.attachShader(a,it(L,L.VERTEX_SHADER,b)),L.attachShader(a,it(L,L.FRAGMENT_SHADER,k)),L.linkProgram(a),!L.getProgramParameter(a,L.LINK_STATUS))throw new Error("SakugaGL link error: "+L.getProgramInfoLog(a));return a}class Mt{constructor(b,{z:k=9,bleed:a=220}={}){this.host=b,this.bleed=a,this.cv=document.createElement("canvas"),Object.assign(this.cv.style,{position:"absolute",left:-a+"px",top:-a+"px",pointerEvents:"none",zIndex:String(k)}),b.appendChild(this.cv);const c=this.cv.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(this.gl=c,!c){this.ok=!1;return}this.hasFloatFBO=!!c.getExtension("EXT_color_buffer_float"),c.getExtension("OES_texture_float_linear"),this.ok=!0,this.progScene=Ve(c,We,wt),this.progKawase=Ve(c,We,St),this.progStreak=Ve(c,We,At),this.progComp=Ve(c,We,Tt),this.uS=this._uniforms(this.progScene,["uRes","uTime","uDark","uHoverA","uLockU","uImpactU","uVerifyA","uGlyphA","uGlyph4","uBoltCount","uFlareCount","uBoltTex","uFlareTex","uBoltCore","uBoltOut","uBoltGlow","uElPri","uElSec","uElDeep","uElHot","uElInk","uMouse"]),this.uK=this._uniforms(this.progKawase,["uTex","uTexel","uOff"]),this.uSt=this._uniforms(this.progStreak,["uTex","uTexel"]),this.uC=this._uniforms(this.progComp,["uScene","uBloom1","uBloom2","uBloom3","uBloom4","uStreak","uRes","uDark","uHoverA","uLockA","uVerifyA","uShockU"]),this.vao=c.createVertexArray(),c.bindVertexArray(this.vao);const P=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,P),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW);const F=c.getAttribLocation(this.progScene,"aPos");c.enableVertexAttribArray(F),c.vertexAttribPointer(F,2,c.FLOAT,!1,0,0),c.bindVertexArray(null),this.boltData=new Float32Array(768),this.flareData=new Float32Array(64),this.boltTex=this._makeDataTex(96,2),this.flareTex=this._makeDataTex(16,1),this.fbos=null,this.cssW=0,this.cssH=0,this.pixW=0,this.pixH=0}_uniforms(b,k){const a={};for(const c of k)a[c]=this.gl.getUniformLocation(b,c);return a}_makeDataTex(b,k){const a=this.gl,c=a.createTexture();return a.bindTexture(a.TEXTURE_2D,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,a.RGBA32F,b,k,0,a.RGBA,a.FLOAT,null),c}_makeColorTex(b,k){const a=this.gl,c=a.createTexture();return a.bindTexture(a.TEXTURE_2D,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.hasFloatFBO?a.texImage2D(a.TEXTURE_2D,0,a.RGBA16F,b,k,0,a.RGBA,a.HALF_FLOAT,null):a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,b,k,0,a.RGBA,a.UNSIGNED_BYTE,null),c}_makeFBO(b,k,a=!1){const c=this.gl,P=c.createFramebuffer();c.bindFramebuffer(c.FRAMEBUFFER,P);const F=this._makeColorTex(b,k);c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,F,0);let J=null;return a?(J=this._makeColorTex(b,k),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT1,c.TEXTURE_2D,J,0),c.drawBuffers([c.COLOR_ATTACHMENT0,c.COLOR_ATTACHMENT1])):c.drawBuffers([c.COLOR_ATTACHMENT0]),c.bindFramebuffer(c.FRAMEBUFFER,null),{fbo:P,tex0:F,tex1:J,w:b,h:k}}_destroyFBOs(){if(!this.fbos)return;const b=this.gl;for(const k of Object.keys(this.fbos)){const a=this.fbos[k];a.tex0&&b.deleteTexture(a.tex0),a.tex1&&b.deleteTexture(a.tex1),a.fbo&&b.deleteFramebuffer(a.fbo)}this.fbos=null}resize(){if(!this.ok)return;const b=Math.max(64,(this.host.clientWidth||260)+this.bleed*2),k=Math.max(64,(this.host.clientHeight||172)+this.bleed*2),a=Math.min(2,window.devicePixelRatio||1),c=Math.round(b*a),P=Math.round(k*a);c===this.pixW&&P===this.pixH||(this.cssW=b,this.cssH=k,this.pixW=c,this.pixH=P,this.cv.width=c,this.cv.height=P,this.cv.style.width=b+"px",this.cv.style.height=k+"px",this._destroyFBOs(),this.fbos={scene:this._makeFBO(c,P,!0),b1:this._makeFBO(Math.max(16,c>>1),Math.max(16,P>>1)),b2:this._makeFBO(Math.max(16,c>>2),Math.max(16,P>>2)),b3:this._makeFBO(Math.max(8,c>>3),Math.max(8,P>>3)),b4:this._makeFBO(Math.max(8,c>>4),Math.max(8,P>>4)),streak:this._makeFBO(Math.max(16,c>>2),Math.max(8,P>>3))})}render({timeSec:b,dark:k,hoverA:a,lockU:c,impactU:P,verifyA:F,glyphs:J,segments:oe,flares:He,boltColors:De,el:ne,mouse:ge}){if(!this.ok)return;this.resize();const o=this.gl;if(!this.fbos)return;const Le=J?.[0]||0,Fe=J?.[1]||0,ce=J?.[2]||0,Xe=J?.[3]||0,fe=J?.[4]||0,q=Math.max(Le,Fe,ce,Xe,fe)>.005;if(a<.005&&F<.005&&c<0&&(P<0||P>=1)&&!q){o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.pixW,this.pixH),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);return}const Y=Math.min(96,oe?oe.length:0);for(let I=0;I<Y;I++){const y=oe[I],D=I*4,W=(96+I)*4;this.boltData[D]=y.ax,this.boltData[D+1]=y.ay,this.boltData[D+2]=y.bx,this.boltData[D+3]=y.by,this.boltData[W]=y.wA,this.boltData[W+1]=y.wB,this.boltData[W+2]=y.inten,this.boltData[W+3]=y.layer||0}o.bindTexture(o.TEXTURE_2D,this.boltTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,96,2,o.RGBA,o.FLOAT,this.boltData);const $=Math.min(16,He?He.length:0);for(let I=0;I<$;I++){const y=He[I],D=I*4;this.flareData[D]=y.x,this.flareData[D+1]=y.y,this.flareData[D+2]=y.r,this.flareData[D+3]=y.inten}o.bindTexture(o.TEXTURE_2D,this.flareTex),o.texSubImage2D(o.TEXTURE_2D,0,0,0,16,1,o.RGBA,o.FLOAT,this.flareData),o.bindVertexArray(this.vao),o.disable(o.BLEND);const d=this.fbos;o.bindFramebuffer(o.FRAMEBUFFER,d.scene.fbo),o.viewport(0,0,d.scene.w,d.scene.h),o.useProgram(this.progScene),o.uniform2f(this.uS.uRes,this.cssW,this.cssH),o.uniform1f(this.uS.uTime,b),o.uniform1f(this.uS.uDark,k?1:0),o.uniform1f(this.uS.uHoverA,a),o.uniform1f(this.uS.uLockU,c),o.uniform1f(this.uS.uImpactU,P),o.uniform1f(this.uS.uVerifyA,F),o.uniform4f(this.uS.uGlyphA,Le,Fe,ce,Xe),o.uniform1f(this.uS.uGlyph4,fe),o.uniform1i(this.uS.uBoltCount,Y),o.uniform1i(this.uS.uFlareCount,$),o.uniform3fv(this.uS.uBoltCore,De.core),o.uniform3fv(this.uS.uBoltOut,De.out),o.uniform3fv(this.uS.uBoltGlow,De.glow),o.uniform3fv(this.uS.uElPri,ne?.pri||[.64,.22,1]),o.uniform3fv(this.uS.uElSec,ne?.sec||[.95,.34,1]),o.uniform3fv(this.uS.uElDeep,ne?.deep||[.3,.06,.64]),o.uniform3fv(this.uS.uElHot,ne?.hot||[1,.94,1]),o.uniform3fv(this.uS.uElInk,ne?.ink||[.16,.05,.28]),o.uniform2f(this.uS.uMouse,ge?ge[0]:0,ge?ge[1]:0),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,this.boltTex),o.uniform1i(this.uS.uBoltTex,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,this.flareTex),o.uniform1i(this.uS.uFlareTex,1),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.useProgram(this.progKawase);const O=(I,y,D,W,be)=>{o.bindFramebuffer(o.FRAMEBUFFER,W.fbo),o.viewport(0,0,W.w,W.h),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,I),o.uniform1i(this.uK.uTex,0),o.uniform2f(this.uK.uTexel,1/y,1/D),o.uniform1f(this.uK.uOff,be),o.drawArrays(o.TRIANGLE_STRIP,0,4)};O(d.scene.tex1,d.scene.w,d.scene.h,d.b1,1.25),O(d.b1.tex0,d.b1.w,d.b1.h,d.b2,1.85),O(d.b2.tex0,d.b2.w,d.b2.h,d.b3,2.35),O(d.b3.tex0,d.b3.w,d.b3.h,d.b4,2.85),o.bindFramebuffer(o.FRAMEBUFFER,d.streak.fbo),o.viewport(0,0,d.streak.w,d.streak.h),o.useProgram(this.progStreak),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,d.b2.tex0),o.uniform1i(this.uSt.uTex,0),o.uniform2f(this.uSt.uTexel,1/d.b2.w,1/d.b2.h),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.pixW,this.pixH),o.useProgram(this.progComp);const S=(I,y,D)=>{o.activeTexture(o.TEXTURE0+I),o.bindTexture(o.TEXTURE_2D,y),o.uniform1i(D,I)};S(0,d.scene.tex0,this.uC.uScene),S(1,d.b1.tex0,this.uC.uBloom1),S(2,d.b2.tex0,this.uC.uBloom2),S(3,d.b3.tex0,this.uC.uBloom3),S(4,d.b4.tex0,this.uC.uBloom4),S(5,d.streak.tex0,this.uC.uStreak),o.uniform2f(this.uC.uRes,this.cssW,this.cssH),o.uniform1f(this.uC.uDark,k?1:0),o.uniform1f(this.uC.uHoverA,a),o.uniform1f(this.uC.uLockA,c>=0?1:0),o.uniform1f(this.uC.uVerifyA,F);const E=P>=0&&P<.28?P/.28:0;o.uniform1f(this.uC.uShockU,E),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null)}}const Ct=`
<div class="stage" id="s-dropzone">
  <div class="drop-wrap">
    <div class="drop-stage">
      <div class="drop-file" role="button" tabindex="0" aria-label="Drag build-v2.zip into the dropbox">
        <svg class="df-ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
          <polyline points="13 2 13 9 20 9"/>
        </svg>
        <span>build-v2.zip</span>
        <em class="df-hint">DRAG ME</em>
      </div>
      <svg class="drop-cursor" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M5 3 L5 21 L10.2 16.2 L14 24 L16.8 22.6 L13.1 15 L19.8 15 Z" fill="#ffffff" stroke="#160d28" stroke-width="2" stroke-linejoin="round"/>
      </svg>
      <div class="drop-zone" role="button" tabindex="0" aria-label="Drop file to cast transmutation spell">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 16V4m0 0l-4.5 4.5M12 4l4.5 4.5"/>
          <path d="M4 17v1.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V17"/>
        </svg>
        <span class="dz-lbl">Drop file to deploy</span>
      </div>
      <button class="drop-verified" type="button" aria-label="Transmuted build-v2.zip verified relic — click to re-arm">
        <svg class="dv-crest" viewBox="0 0 32 32" aria-hidden="true">
          <defs>
            <linearGradient id="dvAmethyst" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop id="dv-cr-0" offset="0%" stop-color="#f2c4ff"/>
              <stop id="dv-cr-1" offset="48%" stop-color="#a83dff"/>
              <stop id="dv-cr-2" offset="100%" stop-color="#5812b8"/>
            </linearGradient>
          </defs>
          <polygon points="16,2.2 29,11.6 24.1,27.2 7.9,27.2 3,11.6" fill="url(#dvAmethyst)" stroke="#f6ddff" stroke-width="1.8" stroke-linejoin="round"/>
          <polygon points="16,5.8 25.4,12.6 21.8,23.8 10.2,23.8 6.6,12.6" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1"/>
          <path d="M10.8 16.4 L14.5 20.1 L21.6 12.6" fill="none" stroke="#ffffff" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="dv-name">build-v2.zip</span>
        <span class="dv-meta">· 4.2 MB</span>
      </button>
    </div>
    <div class="drop-chips" aria-label="Jump to arcane alchemy dropzone stage">
      <button class="chip" type="button" data-dz="demo">Replay Spell</button>
      <button class="chip" type="button" data-dz="hover">01 Pentagon Glyphs</button>
      <button class="chip" type="button" data-dz="lock">02 Alchemy Forge</button>
      <button class="chip" type="button" data-dz="verified">03 Verified Relic</button>
      <button class="chip" type="button" data-dz="reset">Reset</button>
    </div>
  </div>
</div>
<p class="line" id="l-dropzone">Grab build-v2.zip and drag it over the dropbox to ignite the pentagon glyphs, then release to transmute!</p>
`;class Rt extends Et{static key="dropzone";static markup=Ct;setup(b){const{document:k,soloKey:a,state:c,ELEMENTS:P,getElement:F,elStyleIdx:J,sound:oe,spawnSfx:He,mountLiveSfx:De,layoutCallbacks:ne,api:ge,makeAura:o,makeFx:Le,shake:Fe,flashHot:ce,rgbRecoil:Xe,announce:fe}=b,q={dropMouse:[0,0],dropTarget:[0,0]};addEventListener("pointermove",Y=>{const $=k.getElementById("s-dropzone");if(!$)return;const d=$.getBoundingClientRect();q.dropTarget[0]=Math.max(-1,Math.min(1,(Y.clientX-(d.left+d.width*.5))/Math.max(120,d.width*.5))),q.dropTarget[1]=Math.max(-1,Math.min(1,(Y.clientY-(d.top+d.height*.5))/Math.max(120,d.height*.5)))},{passive:!0}),k.documentElement.addEventListener("pointerleave",()=>{q.dropTarget[0]=0,q.dropTarget[1]=0},{passive:!0}),(()=>{const Y=k.getElementById("s-dropzone");if(!Y)return;const $=Y.closest(".cell"),d=Y.querySelector(".drop-wrap"),O=d.querySelector(".drop-stage"),S=O.querySelector(".drop-zone"),E=O.querySelector(".drop-file"),I=E.querySelector("span"),y=O.querySelector(".drop-cursor"),D=O.querySelector(".drop-verified"),W=D.querySelector(".dv-name"),be=D.querySelector(".dv-meta"),ye=k.getElementById("l-dropzone"),lt=Le(O,{z:2,bleed:220}),Ie=new Mt(O,{z:9,bleed:220}),je=Le(O,{z:11,bleed:220});Ie.ok&&ne.push(()=>Ie.resize());let w="rest",Ee=0,ae=-1,Q=-1;const Ye=480;let ee=-1,Qe=1900,re=0,_e=null,Be=[],Ue=[];const C={x:-146,y:-116,rot:-7};let h={x:C.x,y:C.y,rot:C.rot,sc:1},Ne={x:C.x,y:C.y,rot:C.rot},se=!1,ke={x:0,y:0,fx:0,fy:0},ue=-1;const nt=640,Z=[{x:0,y:-144,kanji:"封",delay:0},{x:166,y:-46,kanji:"雷",delay:.08},{x:104,y:122,kanji:"焔",delay:.16},{x:-104,y:122,kanji:"虚",delay:.24},{x:-166,y:-46,kanji:"陣",delay:.32}],we=[0,0,0,0,0],Ge=[!1,!1,!1,!1,!1],ct=[{x:-136,y:-38,sz:19,rot:-.25,ph:.3},{x:-146,y:34,sz:12,rot:.4,ph:1.4},{x:132,y:-44,sz:20,rot:.22,ph:2.5},{x:144,y:14,sz:12,rot:-.45,ph:3.6},{x:-74,y:-96,sz:13,rot:.32,ph:4.2},{x:78,y:-88,sz:15,rot:-.18,ph:5.1},{x:-92,y:88,sz:11,rot:.55,ph:1.9},{x:96,y:82,sz:12,rot:-.35,ph:.8}];[...Array(30)].map((e,t)=>({x:(Math.random()-.5)*280,y:Math.random(),vy:.14+Math.random()*.24,sway:6+Math.random()*14,ph:Math.random()*6.28,r:4.5+Math.random()*11.5,gold:t%2===0,soft:t%3!==0}));function pe(e){if(a==="dropzone"){const t=k.getElementById("x-steps");t&&t.querySelectorAll("span[data-st]").forEach(l=>{l.classList.toggle("on",Number(l.dataset.st)===e)})}}function me(e,t){_e&&(_e.remove(),_e=null),e&&(_e=De(O,e,t))}function Se(){return[(O.offsetWidth||260)/2,(O.offsetHeight||172)/2]}function ft(e,t,l,x,f,n,i,u=1){e.save(),e.translate(t,l),e.rotate(f),e.globalAlpha=u;const s=x*.52,r=x*.56;e.fillStyle=i?"#343248":"#4a455a",e.beginPath(),e.moveTo(0,-s*1.15),e.lineTo(r,-s*.42),e.lineTo(0,s*.22),e.lineTo(-r,-s*.42),e.closePath(),e.fill(),e.fillStyle=i?"#1a1928":"#262232",e.beginPath(),e.moveTo(-r,-s*.42),e.lineTo(0,s*.22),e.lineTo(0,s*1.15),e.lineTo(-r,s*.48),e.closePath(),e.fill(),e.fillStyle=i?"#100f1b":"#191522",e.beginPath(),e.moveTo(r,-s*.42),e.lineTo(0,s*.22),e.lineTo(0,s*1.15),e.lineTo(r,s*.48),e.closePath(),e.fill(),e.strokeStyle=i?n:"#0e0b16",e.lineWidth=i?1.5:1.8,e.beginPath(),e.moveTo(0,-s*1.15),e.lineTo(r,-s*.42),e.lineTo(r,s*.48),e.lineTo(0,s*1.15),e.lineTo(-r,s*.48),e.lineTo(-r,-s*.42),e.closePath(),e.stroke(),e.strokeStyle=n,e.globalAlpha=u*(i?.85:.45),e.lineWidth=1.1,e.beginPath(),e.moveTo(-r*.86,-s*.36),e.lineTo(0,s*.18),e.lineTo(r*.86,-s*.36),e.stroke(),e.restore()}function N(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function Ae(e,t,l){t&&t.length>=2&&e.push({pts:t,widths:l})}function Ke(e,t,l,{seed:x,step:f,depth:n=3,jagAmp:i=.24,grow:u=1}){const s=m=>{const g=m*u,A=1-g;return[A*A*e[0]+2*A*g*t[0]+g*g*l[0],A*A*e[1]+2*A*g*t[1]+g*g*l[1]]},r=[s(0)];let p=0;function v(m,g,A,R,V,U){if(V<=0){r.push(R);return}p++;const G=.36+N(x*13.7+p*7.3)*.28,T=m+(g-m)*G,j=s(T),z=R[0]-A[0],B=R[1]-A[1],H=Math.hypot(z,B)||1,M=-B/H,_=z/H,X=V>=n?x*29.3+p*11.7:x*29.3+f*17.1+p*11.7,K=N(X)*2-1,xe=(K>=0?1:-1)*(.32+Math.abs(K)*.68)*H*U,ve=A[0]+z*G+(j[0]-(A[0]+z*G))*.65+M*xe,Re=A[1]+B*G+(j[1]-(A[1]+B*G))*.65+_*xe,te=[ve,Re];v(m,T,A,te,V-1,U*.56),v(T,g,te,R,V-1,U*.56)}return v(0,1,s(0),s(1),n,i),r}function ut(e,t,l,x,f,{seed:n,microStep:i,u,depth:s=3,jagAmp:r=.24,peakW:p=7.4,taperStart:v=!0,taperEnd:m=!0,forks:g=1,splitLoop:A=!1}){if(u<0||u>=1)return;const R=u<.14?1-Math.pow(1-u/.14,2.4):1,V=u>.7?(u-.7)/.3:0,U=(u<.09?.45+.55*(u/.09):1)*(1-V*.82);if(U<=.1)return;const G=Ke(l,x,f,{seed:n,step:i,depth:s,jagAmp:r,grow:R}),T=G.length,j=.24+N(n*9.1)*.32,z=G.map((B,H)=>{const M=H/(T-1);if(H===0&&v||H===T-1&&m)return 0;const _=Math.exp(-Math.pow((M-j)/.28,2)),X=.35+.45*N(n*41.3+H*7.1),K=(v?Math.min(1,M*4.2):1)*(m?Math.pow(Math.max(0,1-M),.85):1);return(1.2+p*(.28+.72*_)*X)*K*U});if(u<.24&&t.push({x:l[0],y:l[1],r:(8+p*1.1)*(1-u/.24)}),V>.18&&T>=7){const B=Math.floor(T*(.42+N(n*5.7)*.18)),H=G.slice(0,Math.max(3,B-1)),M=z.slice(0,H.length);M[0]=0,M[M.length-1]=0,Ae(e,H,M);const _=G.slice(Math.min(T-3,B+1)),X=z.slice(T-_.length);X[0]=0,X[X.length-1]=0,Ae(e,_,X)}else Ae(e,G,z);if(A&&V<.2&&T>=8){const H=T-3,M=G[2],_=G[H],X=_[0]-M[0],K=_[1]-M[1],le=Math.hypot(X,K)||1,xe=-K/le,ve=X/le,Re=N(n*33.7)<.5?1:-1,te=[(M[0]+_[0])*.5+xe*Re*(22+N(n*39.1)*14),(M[1]+_[1])*.5+ve*Re*(22+N(n*39.1)*14)],Pe=Ke(M,te,_,{seed:n+77.7,step:i,depth:2,jagAmp:.22,grow:1}),st=Pe.map(($e,Ze)=>{const yt=Ze/(Pe.length-1);return Ze===0||Ze===Pe.length-1?1.6*U:(1.2+p*.42*Math.sin(yt*Math.PI))*U});Ae(e,Pe,st)}if(g>0&&V<.45&&T>=6)for(let B=0;B<g;B++){const H=Math.min(T-3,Math.max(2,Math.floor(T*(.34+B*.28)))),M=G[H],_=G[H-1],X=Math.atan2(M[1]-_[1],M[0]-_[0]),K=(B+Math.floor(n))%2===0?1:-1,le=X+K*(.48+N(n*53.1+B*7.7)*.46),xe=(28+N(n*61.3+B*9.3)*32)*R,ve=[M[0]+Math.cos(le)*xe,M[1]+Math.sin(le)*xe],Re=[(M[0]+ve[0])*.5-Math.sin(le)*K*12,(M[1]+ve[1])*.5+Math.cos(le)*K*12],te=Ke(M,Re,ve,{seed:n+41+B*19,step:i,depth:2,jagAmp:.24,grow:1}),Pe=te.map((st,$e)=>$e===te.length-1?0:Math.max(.8,p*.4*(1-$e/(te.length-1))*U));Ae(e,te,Pe)}}function et(e,t,l,x,f,n){const i=Math.cos(x),u=Math.sin(x),s=-u,r=i,p=[[t-i*f*.55,l-u*f*.55],[t-i*f*.08+s*(f*.26),l-u*f*.08+r*(f*.26)],[t+i*f*.22-s*(f*.14),l+u*f*.22-r*(f*.14)],[t+i*f*.6,l+u*f*.6]];Ae(e,p,[0,n,n*.65,0])}function pt(e,t,l,x,f){for(const n of e){const i=n.pts,u=n.widths;for(let s=0;s<i.length-1;s++){if(f.length>=96)return;f.push({ax:i[s][0]-t,ay:i[s][1]-l,bx:i[s+1][0]-t,by:i[s+1][1]-l,wA:u[s]??0,wB:u[s+1]??0,inten:1,layer:x})}}}function mt(e,t,l,x){const f=[],n=[],i=u=>{for(const s of u){if(n.length>=16)break;n.push({x:s.x-e,y:s.y-t,r:s.r,inten:1})}};{const u=Math.floor(l/74),s=[],r=[],p=[{per:480,ph:30,p0:[e+96,t+4],ctrl:[e+128,t-68],p1:[e+188,t-144],jag:.22,w:6.2,forks:1,split:!0},{per:520,ph:210,p0:[e-88,t+58],ctrl:[e-148,t+42],p1:[e-188,t+98],jag:.23,w:5.8,forks:1,split:!1},{per:430,ph:115,p0:[e-110,t+32],ctrl:[e-160,t-28],p1:[e-102,t-110],jag:.21,w:4.8,forks:1,split:!1},{per:450,ph:300,p0:[e+62,t+74],ctrl:[e+144,t+74],p1:[e+168,t+16],jag:.22,w:4.6,forks:1,split:!1}];for(let v=0;v<p.length;v++){const m=p[v],g=Math.floor((l+m.ph)/m.per),A=(l+m.ph)%m.per/m.per,R=(v+1)*19.7+g*7.3;ut(s,r,m.p0,[m.ctrl[0]+(N(R+3.7)-.5)*28,m.ctrl[1]+(N(R+4.9)-.5)*28],[m.p1[0]+(N(R+1.1)-.5)*32,m.p1[1]+(N(R+2.3)-.5)*32],{seed:R,microStep:u,u:A,depth:3,jagAmp:m.jag,peakW:m.w,forks:m.forks,splitLoop:m.split})}et(s,e+158+(N(u*3.1)-.5)*22,t-64+(N(u*5.3)-.5)*18,-.7,20,2.4),et(s,e-156+(N(u*7.1)-.5)*20,t+14+(N(u*9.3)-.5)*22,2.2,18,2.2),pt(s,e,t,0,f),i(r)}return{segs:f,glFlares:n}}function ht(e,t,l){const x=.88+.18*Math.sin(l*38),f=(3.4+l*1.8)*x,n=(3+l*2)*x;for(let i=0;i<5;i++){const u=Z[i],s=Z[(i+1)%5],r=Math.max(0,Math.min(1,(l-i*.065)/.22));if(r>.01&&e.length<96){const p=u.x+(s.x-u.x)*r,v=u.y+(s.y-u.y)*r;e.push({ax:u.x,ay:u.y,bx:p,by:v,wA:f,wB:f*(.85+.15*r),inten:1.22,layer:2}),r<.99&&t.length<16&&t.push({x:p,y:v,r:10,inten:1.2})}}for(let i=0;i<5;i++){const u=Z[i],s=Z[(i+2)%5],r=Math.max(0,Math.min(1,(l-.34-i*.05)/.26));if(r>.01&&e.length<96){const p=u.x+(s.x-u.x)*r,v=u.y+(s.y-u.y)*r;e.push({ax:u.x,ay:u.y,bx:p,by:v,wA:n,wB:n*(.85+.15*r),inten:1.3,layer:2})}}for(let i=0;i<5;i++)t.length<16&&t.push({x:Z[i].x,y:Z[i].y,r:10+l*6,inten:1.05+l*.45});if(l>.45&&t.length<16){const i=(l-.45)/.55;t.push({x:0,y:0,r:12+i*18,inten:1.05+i*1.25})}}function dt(e,t,l,x,f,n,i){if(w==="verified"&&re>.6)return;const u=x*.001,s=w==="rest"||w==="hover"||w==="lock",r=i>=0?Math.max(0,1-i*5.2):0,p=s?1:r;if(!(p<=.02)){e.save();for(let v=0;v<5;v++){const m=Z[v],g=Math.max(we[v],n>=0?1:0,r),A=(.26+.74*g)*p,R=.88+.18*g+(n>=0?Math.sin(n*28+v)*.05:0),V=t+m.x,U=l+m.y,G=v%2===0?1:-1;e.save(),e.translate(V,U),e.scale(R,R),e.globalAlpha=A,e.fillStyle=f?g>.15?"rgba(26, 12, 48, 0.86)":"rgba(18, 16, 36, 0.55)":g>.15?"rgba(22, 12, 40, 0.90)":"rgba(28, 22, 48, 0.12)",e.beginPath(),e.arc(0,0,19.5,0,Math.PI*2),e.fill();const T=F();e.save(),e.rotate(u*(.9+g*1.9)*G+v*.8),e.strokeStyle=g>.15?f?T.hex.light:T.hex.pri:f?T.crystal.lineD:T.crystal.lineL,e.lineWidth=g>.15?2.2:1.5;for(let j=0;j<4;j++){const z=j*(Math.PI*.5)+.14,B=z+Math.PI*.34;e.beginPath(),e.arc(0,0,21.5,z,B),e.stroke()}for(let j=0;j<4;j++){const z=j*(Math.PI*.5);e.beginPath(),e.moveTo(Math.cos(z)*18.5,Math.sin(z)*18.5),e.lineTo(Math.cos(z)*25,Math.sin(z)*25),e.stroke()}e.restore(),e.save(),e.rotate(-u*(.7+g*1.3)*G+Math.PI*.25),e.strokeStyle=g>.15?"#ffffff":f?T.crystal.innerD:T.crystal.innerL,e.lineWidth=g>.15?1.5:1.1,e.strokeRect(-11.5,-11.5,23,23),e.restore(),e.font="900 17px 'Noto Sans CJK JP Black', 'Noto Sans CJK JP', 'Noto Sans JP', sans-serif",e.textAlign="center",e.textBaseline="middle",g>.15?(e.shadowColor=T.hex.pri,e.shadowBlur=f?14:6,e.fillStyle="#ffffff"):e.fillStyle=f?T.crystal.runeD:T.crystal.runeL,e.fillText(m.kanji,0,1),e.restore()}e.restore()}}const Te=["封","錬","陣","焔","虚","晶","転","印","環","結","浄","輝","魔","術","核","紋"];function xt(e,t,l,x,f,n){if(n<0||n>=1)return;const i=x*.001,u=1-Math.pow(1-Math.min(1,n/.24),3),s=n>.72?Math.max(0,1-(n-.72)/.28):1,r=(.42+.61*u)*(.62+.38*s),p=Math.min(1,n/.06)*Math.min(1,(1-n)/.18);if(p<=.01)return;e.save(),e.translate(t,l),e.scale(r,r),e.globalAlpha=p;const v=F().crystal;e.save(),e.rotate(i*.36),e.strokeStyle=f?v.runeD:"rgba(255, 250, 255, 0.88)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,102,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,84,0,Math.PI*2),e.stroke(),e.strokeStyle=f?v.lineD:"rgba(255, 240, 255, 0.65)",e.lineWidth=1.1;for(let m=0;m<32;m++){const g=m/32*Math.PI*2,A=m%2===0?102:103.5,R=m%2===0?108:106;e.beginPath(),e.moveTo(Math.cos(g)*A,Math.sin(g)*A),e.lineTo(Math.cos(g)*R,Math.sin(g)*R),e.stroke()}e.font="800 9.5px 'Noto Sans CJK JP', 'Noto Sans JP', sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle=f?v.runeD:"rgba(255, 252, 255, 0.94)";for(let m=0;m<Te.length;m++){const g=m/Te.length*Math.PI*2;e.save(),e.rotate(g+Math.PI*.5),e.translate(0,-93),e.fillText(Te[m],0,0),e.restore()}e.restore(),e.save(),e.rotate(-i*.58),e.strokeStyle=f?v.runeD:"rgba(255, 248, 255, 0.88)",e.lineWidth=1.35;for(let m=0;m<3;m++)e.save(),e.rotate(m*Math.PI/3),e.beginPath(),e.ellipse(0,0,74,52,0,0,Math.PI*2),e.stroke(),e.restore();if(e.restore(),!Ie.ok){const m=Math.min(1,Math.max(0,(n-.05)/.22)),g=m<1?1-Math.pow(1-m,3)+Math.sin(m*Math.PI)*.14:1,A=n>.78?Math.max(.25,1-(n-.78)/.22):1,R=g*A,V=Math.sin(i*5.2)*3.4;if(R>.04){e.save(),e.translate(0,V),e.scale(R,R);const U=F().crystal;e.beginPath(),e.moveTo(0,-47),e.lineTo(25,-15),e.lineTo(20,18),e.lineTo(0,47),e.lineTo(-20,18),e.lineTo(-25,-15),e.closePath(),e.fillStyle=f?U.f1D:U.f1L,e.fill(),e.strokeStyle=f?"#ffffff":"#18082e",e.lineWidth=2,e.stroke(),e.restore()}}e.restore()}function vt(e,t,l,x,f,n){if(n<=.02)return;const i=x*.001,u=.86+.14*Math.min(1,n*1.15),s=F().crystal;e.save(),e.translate(t,l),e.scale(u,u),e.globalAlpha=n,e.save(),e.rotate(i*.14),e.strokeStyle=f?s.lineD:s.lineL,e.lineWidth=1.25,e.beginPath(),e.arc(0,0,108,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,92,0,Math.PI*2),e.stroke(),e.font="700 8.5px 'Noto Sans CJK JP', 'Noto Sans JP', sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle=f?s.runeD:s.runeL;for(let r=0;r<Te.length;r++){const p=r/Te.length*Math.PI*2;e.save(),e.rotate(p+Math.PI*.5),e.translate(0,-100),e.fillText(Te[r],0,0),e.restore()}e.restore(),e.save(),e.rotate(-i*.19),e.strokeStyle=f?s.innerD:s.innerL,e.lineWidth=1,e.beginPath(),e.arc(0,0,82,0,Math.PI*2),e.stroke(),e.setLineDash([4,6]),e.beginPath(),e.arc(0,0,72,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.fillStyle=f?s.nodeD:s.nodeL;for(let r=0;r<6;r++){const p=r/6*Math.PI*2,v=Math.cos(p)*108,m=Math.sin(p)*108;e.save(),e.translate(v,m),e.rotate(p+Math.PI*.25),e.fillRect(-2.4,-2.4,4.8,4.8),e.restore()}e.restore(),e.restore()}function ie(){E.style.setProperty("--fx",`${h.x.toFixed(1)}px`),E.style.setProperty("--fy",`${h.y.toFixed(1)}px`),E.style.setProperty("--frot",`${h.rot.toFixed(1)}deg`),E.style.setProperty("--fsc",h.sc.toFixed(3))}lt.addPersistent((e,t,l)=>{const x=t*.001,[f,n]=Se();if(ue>=0){const r=Math.min(1,(t-ue)/nt),p=r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,v=Math.sin(r*Math.PI)*-28;h.x=C.x+(0-C.x)*p,h.y=C.y+(-4-C.y)*p+v,h.rot=C.rot+(5-C.rot)*p,h.sc=1+Math.sin(r*Math.PI)*.06,ie(),y&&(y.style.setProperty("--cx",`${(h.x+12).toFixed(1)}px`),y.style.setProperty("--cy",`${(h.y+18).toFixed(1)}px`)),r>=1&&(ue=-1)}else if(!se&&w==="rest"){const r=Math.sin(x*2.8)*3.2;h.x+=(Ne.x-h.x)*.18,h.y+=(Ne.y+r-h.y)*.18,h.rot+=(Ne.rot-h.rot)*.18,h.sc+=(1-h.sc)*.18,ie()}else if(!se&&w==="hover"){const r=Math.sin(x*4.2)*4;h.x+=(0-h.x)*.18,h.y+=(-6+r-h.y)*.18,h.rot+=(5-h.rot)*.18,h.sc+=(1.03-h.sc)*.18,ie(),y&&y.classList.contains("show")&&(y.style.setProperty("--cx",`${(h.x+12).toFixed(1)}px`),y.style.setProperty("--cy",`${(h.y+18).toFixed(1)}px`))}let i=-1;if(Q>=0){i=Math.min(1,(t-Q)/Ye);const r=(1-i)*3.8;h.x=Math.sin(t*.09)*r,h.y=-2+Math.cos(t*.11)*r-i*14,h.rot=Math.sin(t*.07)*5*(1-i),h.sc=Math.max(.35,1.04-i*.62),ie();const p=Math.max(0,1-Math.pow(Math.max(0,(i-.22)/.72),1.4));E.style.opacity=p.toFixed(3),E.style.filter=`brightness(${(1.2+i*1.8).toFixed(2)}) blur(${(i*2.2).toFixed(1)}px)`}const u=ae>=0?(t-ae)*.001:0;for(let r=0;r<5;r++){let p=0;w==="lock"?p=1:w==="hover"&&(p=u>=Z[r].delay?1:0,p>.5&&!Ge[r]&&(Ge[r]=!0,je.ring(f+Z[r].x,n+Z[r].y,{r0:10,r1:36,dur:260,color:"#f0b8ff",outerColor:"#9c28ff",width:3.4}))),we[r]+=(p-we[r])*(p>we[r]?.26:.16)}Ee+=((w==="hover"?1:0)-Ee)*.16,re+=((w==="verified"?1:0)-re)*.14;let s=-1;if(ee>=0&&(s=(t-ee)/Qe,s>=1&&(ee=-1,s=-1)),re>.02&&vt(e,f,n,t,l,re),Ie.ok){const r=F(),p=Ee>.02&&re<.5||i>=0;let v=[],m=[];const g=l?{core:r.hot,out:r.sec,glow:r.pri}:{core:[1,1,1],out:r.pri,glow:r.sec};p&&({segs:v,glFlares:m}=mt(f,n,t),i>=0&&ht(v,m,i)),q.dropMouse[0]+=(q.dropTarget[0]-q.dropMouse[0])*.14,q.dropMouse[1]+=(q.dropTarget[1]-q.dropMouse[1])*.14,Ie.render({timeSec:x,dark:l,hoverA:Ee,lockU:i,impactU:s,verifyA:re,glyphs:we,segments:v,flares:m,boltColors:g,el:r,mouse:q.dropMouse})}s>=0&&s<1&&xt(e,f,n,t,l,s)}),je.addPersistent((e,t,l)=>{const x=t*.001,[f,n]=Se(),i=Q>=0?Math.min(1,(t-Q)/Ye):-1,u=ee>=0?(t-ee)/Qe:-1,s=F();dt(e,f,n,t,l,i,u);const r=Math.max(Ee,i>=0?1:0);if(r>.03)for(const p of ct){const v=Math.sin(x*3.8+p.ph)*7;ft(e,f+p.x,n+p.y+v,p.sz,p.rot+Math.sin(x*2.4+p.ph)*.18,s.hex.cubeRim,l,r)}});function Oe(){Ue.forEach(e=>clearTimeout(e)),Ue=[]}function Me(){Be.forEach(e=>clearTimeout(e)),Be=[]}function gt(){Me(),Oe()}function ze(e="build-v2.zip"){if(w==="hover")return;Oe(),w="hover",ae=performance.now(),Q=-1,ee=-1;for(let f=0;f<5;f++)Ge[f]=!1;pe(1),I&&(I.textContent=e),S.classList.remove("hidden","locking"),S.classList.add("hover"),E.classList.remove("dissolving","gone"),E.style.opacity="",E.style.filter="",D.classList.remove("show"),ce($,1600),oe.dropHover();const[t,l]=Se(),x=F().sfx;me("ゴゴゴッ!",{x:t-108,y:l-94,palette:x,size:28,tilt:-11,tremble:1.8,zIndex:20}),ye.textContent="01 PENTAGON GLYPHS IGNITED — Release inside the dropbox to connect the purple lasers!",fe("Pentagon glyphs awakened around dropbox")}function Ce(e="build-v2.zip",t="4.2 MB",l=1650){Oe(),w="lock",ue=-1,se=!1,Q=performance.now(),ee=-1,pe(2),y&&y.classList.remove("show"),I&&(I.textContent=e),W&&(W.textContent=e),be&&(be.textContent=`· ${t}`),S.classList.remove("hover","hidden"),S.classList.add("locking"),E.classList.remove("dragging","gone"),E.classList.add("dissolving"),D.classList.remove("show"),ce($,1800),Fe(d,5,320),oe.crackle(1.8);const[x,f]=Se(),n=F().sfx;me("連成!!",{x:x+92,y:f-108,palette:n,size:29,tilt:-9,tremble:2.2,zIndex:20}),ye.textContent="02 PENTAGON LASER SEAL — Purple laser lines locking & dissolving file into arcane flame!",fe("Pentagon lasers connecting and dissolving file"),Ue.push(setTimeout(()=>{tt(e,t,l)},Ye))}function tt(e="build-v2.zip",t="4.2 MB",l=1650){Oe(),w="impact",Q=-1,ae=-1,pe(2),W&&(W.textContent=e),be&&(be.textContent=`· ${t}`),S.classList.remove("hover","locking"),S.classList.add("hidden"),E.classList.remove("dragging","dissolving"),E.classList.add("gone"),E.style.opacity="",E.style.filter="",D.classList.remove("show"),ee=performance.now(),ce($,1800),Fe(d,7,260),oe.dropImpact();const[x,f]=Se(),n=F().sfx;me("錬成!!",{x:x+104,y:f-114,palette:n,size:34,tilt:-7,tremble:1.8,zIndex:20}),ye.textContent="02 ALCHEMY FORGE — Lotus spellfire & concentric rune rings transmuting file into an amethyst relic!",fe("Alchemy forge transmuting file into amethyst relic"),l>0&&Ue.push(setTimeout(()=>Je(),l))}function Je(){Oe(),w="verified",Q=-1,ae=-1,pe(3),y&&y.classList.remove("show"),S.classList.add("hidden"),S.classList.remove("hover","locking"),E.classList.remove("dragging","dissolving"),E.classList.add("gone"),E.style.opacity="",E.style.filter="",D.classList.add("show"),ce($,1100),oe.dropVerify();const[e,t]=Se(),l=F();je.ring(e,t,{r0:26,r1:122,dur:420,color:l.hex.ring,outerColor:l.hex.ringOut,width:4.5,aspect:.72}),me("完了!!",{x:e+104,y:t+72,palette:l.sfx,size:30,tilt:-7,tremble:1,zIndex:20}),ye.textContent="03 VERIFIED RELIC — Sealed with amethyst pentagon crest & rotating hairline rune rings. Click pill to re-arm.",fe("File transmuted and verified")}function he(){gt(),w="rest",Ee=0,ae=-1,Q=-1,ee=-1,re=0,se=!1,ue=-1;for(let e=0;e<5;e++)we[e]=0,Ge[e]=!1;h={x:C.x,y:C.y,rot:C.rot,sc:1},Ne={x:C.x,y:C.y,rot:C.rot},ie(),me(null),pe(0),y&&(y.classList.remove("show"),y.style.setProperty("--cx",`${(C.x+12).toFixed(1)}px`),y.style.setProperty("--cy",`${(C.y+18).toFixed(1)}px`)),S.classList.remove("hover","locking","hidden"),E.classList.remove("dragging","dissolving","gone"),E.style.opacity="",E.style.filter="",D.classList.remove("show"),ye.textContent="Grab build-v2.zip and drag it over the dropbox to ignite the pentagon glyphs, then release to cast!"}function qe(){he(),Be.push(setTimeout(()=>{y&&y.classList.add("show"),E.classList.add("dragging"),ue=performance.now()},250)),Be.push(setTimeout(()=>{ze("build-v2.zip")},500)),Be.push(setTimeout(()=>{Ce("build-v2.zip","4.2 MB",1670)},1850))}function ot(e,t){return Math.abs(e)<136&&Math.abs(t)<96}E.addEventListener("pointerdown",e=>{if(w==="lock"||w==="impact"||w==="verified")return;e.preventDefault(),Me(),ue=-1,y&&y.classList.remove("show"),se=!0,E.classList.add("dragging");try{E.setPointerCapture(e.pointerId)}catch{}const l=O.getBoundingClientRect().width/(O.offsetWidth||260);ke={x:e.clientX,y:e.clientY,fx:h.x,fy:h.y,scale:l||1}}),E.addEventListener("pointermove",e=>{if(!se)return;const t=ke.scale||1,l=ke.fx+(e.clientX-ke.x)/t,x=ke.fy+(e.clientY-ke.y)/t,f=l-h.x;if(h.x=Math.max(-240,Math.min(240,l)),h.y=Math.max(-190,Math.min(180,x)),h.rot=Math.max(-20,Math.min(20,f*1.4)),h.sc=1.06,ie(),ot(h.x,h.y))w!=="hover"&&ze("build-v2.zip");else if(w==="hover"){w="rest",ae=-1,pe(0),me(null),S.classList.remove("hover");for(let n=0;n<5;n++)Ge[n]=!1;ye.textContent="Drag build-v2.zip back over the dropbox to light up the pentagon glyphs!"}});const at=e=>{if(se){se=!1,E.classList.remove("dragging");try{E.releasePointerCapture(e.pointerId)}catch{}ot(h.x,h.y)?Ce("build-v2.zip","4.2 MB",1650):(w="rest",ae=-1,pe(0),me(null),S.classList.remove("hover"),Ne={x:C.x,y:C.y,rot:C.rot})}};E.addEventListener("pointerup",at),E.addEventListener("pointercancel",at),S.addEventListener("dragenter",e=>{e.preventDefault(),Me(),w==="rest"&&(h={x:0,y:-6,rot:5,sc:1.03},ie(),ze("upload.zip"))}),S.addEventListener("dragover",e=>{e.preventDefault()}),S.addEventListener("dragleave",e=>{!S.contains(e.relatedTarget)&&w==="hover"&&he()}),S.addEventListener("drop",e=>{e.preventDefault(),Me(),rt(e.dataTransfer?.files)});const de=Object.assign(k.createElement("input"),{type:"file",hidden:!0,tabIndex:-1});Y.append(de);const bt=()=>{de.multiple=b.host.hasAttribute("multiple"),de.accept=b.host.getAttribute("accept")||""};de.addEventListener("change",()=>{rt(de.files),de.value=""});function rt(e){const t=e?.[0],l=t?t.name:"build-v2.zip",x=t?`${Math.max(.1,t.size/1e6).toFixed(1)} MB`:"4.2 MB";Ce(l,x,1650),e?.length&&(b.host.files=e,b.host.dispatchEvent(new CustomEvent("aura-files",{detail:e,bubbles:!0,composed:!0})))}S.addEventListener("click",()=>{if(Me(),!b.host.hasAttribute("demo")){w==="rest"&&(bt(),de.click());return}w==="rest"?qe():w==="hover"&&Ce("build-v2.zip","4.2 MB",1650)}),S.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),S.click())}),E.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),qe())}),D.addEventListener("click",he),Y.querySelectorAll(".drop-chips .chip[data-dz]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.dz;Me(),t==="demo"?qe():t==="hover"?(h={x:0,y:-6,rot:5,sc:1.03},ie(),ze("build-v2.zip")):t==="lock"||t==="impact"?Ce("build-v2.zip","4.2 MB",1650):t==="verified"?(he(),Je()):t==="reset"&&he()})}),he(),ge.dropzone={demo:qe,hover:ze,lock:Ce,impact:tt,verify:Je,reset:he}})()}bridge({root:b}){this.getAttribute("label")&&(b.querySelector(".dz-lbl").textContent=this.getAttribute("label"),b.querySelector(".drop-zone").setAttribute("aria-label",this.getAttribute("label"))),this.files=null}}kt("aura-dropzone",Rt);export{Rt as AuraDropzone};
