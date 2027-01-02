const q=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,pe=`#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uDpr;
uniform float uDark;     // 0.0 = warm paper light, 1.0 = midnight dojo dark
uniform int uMode;       // 0=flameBar, 1=spectralRing, 2=kiAura, 3=beamClash, 4=sealVortex, 5=burstFlare
uniform vec4 uBox;       // cx, cy, hw, hh (CSS px, y-down)
uniform float uRad;      // corner radius (CSS px)
uniform float uLit;      // global visibility 0..1
uniform float uLevel;    // intensity / progress 0..3
uniform float uHeight;   // flame/aura reach (CSS px)
uniform float uSpeed;    // animation speed multiplier
uniform float uParam1;   // mode-specific
uniform float uParam2;   // mode-specific
uniform float uParam3;   // mode-specific
uniform vec3 uOuter;
uniform vec3 uMid;
uniform vec3 uCore;
uniform vec3 uRim;

layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outBloom;

// --- Clean isotropic 2D Simplex Noise ---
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
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);

// Smooth 2-octave painterly noise (sculptural anime silhouettes, ZERO pixel grit!)
float fbm2(vec2 p) {
  float f = 0.64 * (snoise(p) * 0.5 + 0.5);
  p = ROT * p * 2.02 + vec2(11.3, 7.1);
  f += 0.36 * (snoise(p) * 0.5 + 0.5);
  return f;
}

// 3-octave fluid noise for internal flow & beam plasma
float fbm3(vec2 p) {
  float f = 0.56 * (snoise(p) * 0.5 + 0.5);
  p = ROT * p * 2.04 + vec2(17.3, 9.2);
  f += 0.29 * (snoise(p) * 0.5 + 0.5);
  p = ROT * p * 2.08 + vec2(5.7, 13.4);
  f += 0.15 * (snoise(p) * 0.5 + 0.5);
  return f;
}

float ridged2(vec2 p) {
  float n1 = 1.0 - abs(snoise(p));
  p = ROT * p * 2.05 + vec2(6.1, 14.3);
  float n2 = 1.0 - abs(snoise(p));
  return 0.68 * n1 * n1 + 0.32 * n2 * n2;
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Fast 2D Voronoi cellular F1 distance (drives Stylized-Sword-Aura & Godot-style cel flame erosion)
float voronoiF1(vec2 x) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      vec2 r = g + o - f;
      md = min(md, dot(r, r));
    }
  }
  return sqrt(md);
}

float sdRR(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Unified cel-fire compositing shader language across ALL 12 controls!):
// Razor-sharp 3-band stepped cel tiers + deep shadow-tip curl + bold dark-ink calligraphic outline
// on BOTH Warm Paper and Midnight Dojo + selective optical outer halo strictly outside the ink contour.
vec4 shadeSakuga(float field, float temp, float distFromCore, float glowReach) {
  float aa = 0.032;
  float body = smoothstep(-aa, aa, field);

  // Crisp calligraphic anime dark-ink contour tracing every flame tongue on BOTH Paper & Dark!
  float inkW = mix(0.115, 0.095, uDark);
  float innerBody = smoothstep(inkW - aa, inkW + aa, field);
  vec3 cInk   = mix(uRim * 0.72, uRim * 0.34, uDark);
  vec3 cDeep  = mix(uOuter * 0.62, mix(uRim * 0.85, uOuter * 0.72, 0.5), uDark);
  vec3 cOuter = mix(uOuter * 0.94, uOuter * 1.12, uDark);
  vec3 cHot   = mix(uCore, vec3(1.0, 0.996, 0.98), 0.86);

  // Razor-sharp stepped anime luminance ladder (shadow curl -> primary -> neon mid -> white-hot heart!)
  float bandPri  = smoothstep(0.14, 0.19, temp);
  float bandMid  = smoothstep(0.38, 0.43, temp);
  float bandCore = smoothstep(0.66, 0.71, temp);
  float bandHot  = smoothstep(0.84, 0.88, temp);

  vec3 col = mix(cDeep, cOuter, bandPri);
  col = mix(col, uMid, bandMid);
  col = mix(col, uCore, bandCore);
  col = mix(col, cHot, bandHot);
  col = mix(cInk, col, innerBody);

  // Selective luminous optical bloom strictly behind the crisp dark-ink silhouette
  float outside = max(0.0, -field);
  float haloFall = exp(-outside * mix(6.8, 3.6, uDark)) * (1.0 - smoothstep(0.0, glowReach, distFromCore));
  float haloA = (1.0 - body) * haloFall * mix(0.16, 0.48, uDark);
  vec3 haloCol = mix(uOuter, uMid, 0.52);

  float a = clamp(body + haloA * (1.0 - body), 0.0, 1.0);
  vec3 rgb = (col * body + haloCol * haloA * (1.0 - body)) / max(a, 0.0001);
  return vec4(rgb, a);
}

// =========================================================================
// MODE 0: SCULPTED CALLIGRAPHIC SAKUGA FIRE ON SUPER METER & TOAST
// Escalates dramatically from calm LV.1 edge lick -> LV.2 billowing plumes
// -> LV.3 MAX OVERDRIVE (double-layer overdrive aura shroud, side plasma
// jets, vertical ki wind-streaks, incandescent reactor core, detached wisps).
// =========================================================================
vec4 modeFlameBar(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float d = sdRR(rel, uBox.zw, uRad);
  float dOut = max(0.0, d);

  // Smooth boundary safety margin so flames NEVER crop at the canvas edge
  float mFade = smoothstep(0.0, 38.0, px.x) * smoothstep(sizeCss.x, sizeCss.x - 38.0, px.x)
              * smoothstep(0.0, 48.0, px.y) * smoothstep(sizeCss.y, sizeCss.y - 28.0, px.y);

  // Escalation kicks into overdrive EARLY — starting right at the 2nd notch (LV.2)!
  float od2 = smoothstep(1.35, 2.05, uLevel); // 0 at LV.1, 1.0 at LV.2+
  float od3 = smoothstep(2.25, 3.00, uLevel); // ramps into ULTRA GOD MODE at LV.3!
  float od  = clamp(od2 * 0.52 + od3 * 0.68, 0.0, 1.2);

  float xLeft = uBox.x - uBox.z;
  float xHot = uParam1;
  float sideReachPad = 24.0 + od2 * 44.0 + od3 * 64.0;
  float xMask = smoothstep(xLeft - sideReachPad, xLeft + 2.0, px.x)
              * smoothstep(xHot + sideReachPad, xHot - 4.0, px.x);
  if (xMask < 0.002) return vec4(0.0);

  float above = max(0.0, -rel.y - uBox.w);
  float below = max(0.0, rel.y - uBox.w);
  float topFace = smoothstep(uBox.w * 0.45, -uBox.w * 0.55, rel.y);
  float t = uTime * uSpeed;

  // Fluid S-curve curl warp: strictly capped so flames stay razor-graphic — ZERO woodgrain marbling!
  float hotDist = abs(px.x - xHot);
  float hotBoost = exp(-(hotDist * hotDist) / (1050.0 + uLevel * 380.0)) * (0.45 + 0.25 * uParam3);
  float wind = uParam2 * (0.26 + 0.24 * hotBoost);

  float xNorm = clamp(rel.x / max(uBox.z, 1.0), -1.6, 1.6);
  float fanOut = (od2 * 0.10 + od3 * 0.14) * xNorm * above;

  float curlAmp = min(22.0 + 4.0 * od3, 9.0 + above * 0.16);
  float curlX = snoise(vec2(px.x * 0.016, px.y * 0.011 + t * 1.75)) * curlAmp;
  float curlY = snoise(vec2(px.x * 0.017 + 13.7, px.y * 0.012 + t * 1.55)) * min(9.0, 4.5 + above * 0.05);
  vec2 q = vec2(px.x + curlX - above * wind - fanOut, px.y + curlY);

  // Sculptural rolling flame billows (2-octave smooth noise -> sweeping anime tongues!)
  float macroBillow = fbm2(vec2(q.x * 0.013 - t * 0.48, t * 0.85));
  float lickShape   = fbm2(vec2(q.x * 0.031, q.y * 0.014 + t * 2.35));
  float sharpTip    = pow(clamp(fbm2(vec2(q.x * 0.045 + 4.2, q.y * 0.019 + t * 3.0)), 0.0, 1.0), 1.45);

  float fullBarMix = smoothstep(0.85, 1.55, uLevel);
  float leadFocus = mix(exp(-pow(max(0.0, xHot - px.x) / 105.0, 1.5)), 1.0, fullBarMix);
  float edgeTaper = smoothstep(xLeft - (16.0 * od2 + 34.0 * od3), xLeft + 18.0, px.x)
                  * smoothstep(xHot + 16.0 + (22.0 * od2 + 44.0 * od3), xHot - 12.0, px.x);
  float arch = 1.0 - (0.14 * od2 + 0.16 * od3) * clamp(xNorm * xNorm, 0.0, 1.3);

  // Furious reactor throb at LV.2 -> LV.3 ULTRA!
  float pulse = 1.0 + od2 * (0.08 * sin(t * 14.0)) + od3 * (0.15 * sin(t * 19.0) + 0.09 * sin(t * 31.0));

  float localH = uHeight * arch * (0.40 + 0.74 * macroBillow) * (0.50 + 0.90 * lickShape)
               * (1.0 + hotBoost) * pulse * (0.36 + 0.64 * edgeTaper) * (0.30 + 0.70 * leadFocus);

  // MASSIVE blazing wing-jets blasting horizontally & diagonally outward off BOTH rounded caps!
  float capSide = smoothstep(uBox.z - 16.0, uBox.z + 10.0, abs(rel.x));
  float capBand = exp(-pow((rel.y + 4.0 * od3) / (26.0 + 18.0 * od3), 2.0));
  float jetStream = fbm2(vec2(abs(rel.x) * 0.030 - t * (3.6 + 2.2 * od3), rel.y * 0.055 + sign(rel.x) * 4.3));
  float jetTip    = fbm2(vec2(abs(rel.x) * 0.052 - t * 5.2, rel.y * 0.085));
  float capJet = capSide * capBand * ((28.0 + 26.0 * jetStream) * od2 + (46.0 + 44.0 * jetStream * (0.6 + 0.6 * jetTip)) * od3) * pulse;

  // Under-bar blazing flames hugging & licking violently around the underside at LV.2 -> LV.3!
  float underNoise = fbm2(vec2(q.x * 0.044, q.y * 0.035 - t * 3.2));
  float rimBot = (2.6 + uLevel * 1.4 + od2 * 8.0 * underNoise + od3 * 16.0 * underNoise)
               * smoothstep(uBox.w + 8.0 + od2 * 14.0 + od3 * 22.0, -uBox.w * 0.2, rel.y);
  float flameReach = max(rimBot, max(capJet, localH * topFace));

  float rawField = (flameReach - dOut) / max(flameReach, 1.0);
  float tipCarve = smoothstep(0.16, 0.92, above / max(uHeight, 1.0));
  // Voronoi crescent anime flame erosion (matches fire!)
  float vorBar = voronoiF1(vec2(q.x * 0.025, (q.y + t * (82.0 + 48.0 * od)) * 0.021));
  float vorCarve = ((1.0 - vorBar) - 0.52) * (0.42 + 0.38 * tipCarve);
  float field = rawField + ((sharpTip - 0.38) * 0.32 + vorCarve) * max(topFace, capSide * od2);

  // Detached calligraphic teardrop flame droplets flying high out of the inferno
  vec2 dq = vec2(q.x * 0.040, (q.y + t * (62.0 + 45.0 * od)) * 0.025);
  float dropN = snoise(dq);
  float dropZone = (1.0 - smoothstep(uHeight * 0.44, uHeight * 1.65, above))
                 * smoothstep(10.0, 26.0, above) * edgeTaper * topFace;
  if (dropZone > 0.02) {
    float dropField = (dropN - (0.65 - 0.08 * od)) * 3.9;
    field = max(field, mix(-2.0, dropField, dropZone));
  }

  // Internal temperature: white-hot ionized reactor core -> electric neon mid -> saturated primary -> shadow curl tips!
  float contact = exp(-dOut / (8.0 + uLevel * 3.0 + od3 * 8.0)) * (0.44 + 0.56 * topFace + 0.30 * od);
  float innerFlow = fbm2(vec2(q.x * 0.036, q.y * 0.017 + t * 2.9));
  float temp = clamp(field * 0.52 + contact * (0.58 + 0.22 * od) + (innerFlow - 0.46) * 0.28, 0.0, 1.0);

  vec4 res = shadeSakuga(field, temp, dOut, uHeight * (1.35 + 0.45 * od));

  // --- OVERDRIVE VERTICAL KI SPIRES (STARTS AT LV.2, GOES NUCLEAR AT LV.3 ULTRA!) ---
  if (od > 0.02) {
    float sx = (rel.x - fanOut * 0.55) * 0.035 + sin(above * 0.028 + t * 5.8) * 0.24;
    float s1 = pow(clamp(1.0 - abs(snoise(vec2(sx, (px.y + t * (145.0 + 75.0 * od3)) * 0.0042))), 0.0, 1.0), 2.2);
    float s2 = pow(clamp(1.0 - abs(snoise(vec2(sx * 1.95 + 8.7, (px.y + t * (215.0 + 95.0 * od3)) * 0.0062))), 0.0, 1.0), 2.5);
    float spires = max(s1, s2 * 0.88);

    float spireMaxH = uHeight * (1.30 + 0.42 * od3) * arch * (0.52 + 0.68 * s1) * pulse;
    float hMask = smoothstep(spireMaxH, 6.0, above) * smoothstep(2.0, 16.0, above)
                * smoothstep(uBox.z + 32.0 + 36.0 * od3, uBox.z * 0.45, abs(rel.x)) * topFace;

    float spireBody = smoothstep(0.24, 0.50, spires * (0.50 + 0.98 * hMask)) * hMask;
    float spireCore = smoothstep(0.52, 0.76, spires * (0.58 + 0.98 * hMask)) * hMask;
    // Element-reactive overdrive spires (Arcane violet / Thunder cyan-gold / Solar crimson-gold!)
    vec3 spireLow = mix(uOuter, uOuter * 1.18, uDark);
    vec3 spireMid = mix(uMid, mix(uMid, uCore, 0.35), uDark);
    vec3 spireCol = mix(spireLow, spireMid, smoothstep(0.20, 0.56, spires));
    vec3 hotTip   = mix(uCore, vec3(1.0, 0.99, 0.96), 0.55 + od3 * 0.30);
    spireCol = mix(spireCol, hotTip, spireCore * mix(0.75, 1.0, uDark));

    float backGlow = exp(-dOut / (38.0 + 22.0 * od3 + 18.0 * uDark)) * smoothstep(uBox.w + 20.0, -uBox.w, rel.y)
                   * edgeTaper * od * mix(0.28, 0.52, uDark);
    float spireA = clamp(spireBody * mix(0.84, 0.92, uDark) * clamp(od * 1.1, 0.0, 1.0) + backGlow, 0.0, 1.0);
    vec3 backCol = mix(uMid, spireCol, clamp(spireBody * 1.5, 0.0, 1.0));

    float outA = clamp(res.a + spireA * (1.0 - res.a), 0.0, 1.0);
    res.rgb = (res.rgb * res.a + backCol * spireA * (1.0 - res.a)) / max(outA, 0.0001);
    res.a = outA;
  }

  // Rising glowing ember streaks (dense blazing storm from LV.2 -> LV.3!)
  vec2 spGrid = vec2(px.x / (22.0 - 7.0 * clamp(od, 0.0, 1.0)), (px.y + t * (58.0 + 62.0 * od)) / 26.0);
  vec2 si = floor(spGrid), sf = fract(spGrid) - 0.5;
  float sh = hash21(si + vec2(3.1, 7.7));
  if (sh > (0.85 - 0.14 * clamp(od, 0.0, 1.0))) {
    vec2 dp = sf - (vec2(hash21(si + 1.3), hash21(si + 9.1)) - 0.5) * 0.45;
    dp.x += dp.y * (0.20 - 0.14 * clamp(od, 0.0, 1.0));
    float sd = length(vec2(dp.x * 3.2, dp.y * 0.9));
    float sLife = smoothstep(uHeight * (2.0 + 0.6 * od), 8.0, above) * smoothstep(3.0, 14.0, above) * edgeTaper;
    float sp = (1.0 - smoothstep(0.05, 0.15, sd)) * sLife;
    res.rgb = mix(res.rgb, mix(uCore, vec3(1.0), 0.85), sp);
    res.a = max(res.a, sp * 0.98);
  }

  float outsidePill = smoothstep(-1.5, 1.0, d);
  res.a *= outsidePill * xMask * mFade;
  return res;
}

// =========================================================================
// MODE 1: SLEEK SPECTRAL GHOST-FLAME PERIMETER (CHECKBOX OVERDRIVE)
// =========================================================================
vec4 modeSpectralRing(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float d = sdRR(rel, uBox.zw, uRad);
  float dOut = max(0.0, d);
  float mFade = smoothstep(0.0, 12.0, px.x) * smoothstep(sizeCss.x, sizeCss.x - 12.0, px.x)
              * smoothstep(0.0, 14.0, px.y) * smoothstep(sizeCss.y, sizeCss.y - 10.0, px.y);

  float t = uTime * uSpeed;
  float above = max(0.0, -rel.y - uBox.w);
  float topBias = smoothstep(uBox.w * 0.45, -uBox.w * 0.85, rel.y);

  // Smooth calligraphic sway for ghost-flame crest (zero speckled noise!)
  float swayX = snoise(vec2(rel.x * 0.032, rel.y * 0.025 + t * 1.7)) * (7.0 + above * 0.32);
  vec2 q = vec2(rel.x + swayX, rel.y);

  float crestWave = fbm2(vec2(q.x * 0.052, q.y * 0.030 + t * 2.1));
  float centerTaper = exp(-(rel.x * rel.x) / (uBox.z * uBox.z * 1.35));
  float topReach = uHeight * (0.42 + 0.82 * centerTaper) * (0.55 + 0.75 * crestWave);

  // Crisp glowing aura rim hugging all 4 sides, licking slightly upward on sides, clean bottom!
  float rimWob = fbm2(vec2(q.x * 0.06 + q.y * 0.05, t * 2.3));
  float rimWidth = (3.8 + 3.4 * rimWob) * (0.62 + 0.48 * topBias);

  float onSide = smoothstep(uBox.z - 4.0, uBox.z + 2.0, abs(rel.x)) * smoothstep(uBox.w * 0.55, -uBox.w * 0.4, rel.y);
  float sideLick = fbm2(vec2(sign(rel.x) * 2.5, (rel.y + t * 40.0) * 0.055));
  float sideReach = onSide * (4.5 + 8.5 * sideLick);

  float topZone = smoothstep(uBox.z + 10.0, uBox.z * 0.3, abs(rel.x)) * smoothstep(4.0, -uBox.w * 0.5, rel.y);
  float reach = max(rimWidth, max(sideReach, topReach * topZone));

  float field = (reach - dOut) / max(reach, 1.0);
  // Smooth sharp tip pinch on top ghost tongue
  float tipPinch = fbm2(vec2(q.x * 0.068 + 3.1, q.y * 0.036 + t * 2.6));
  field += (tipPinch - 0.46) * (0.24 + 0.28 * smoothstep(4.0, uHeight, above));

  // Clean detached soul teardrop rising cleanly off the crest
  float wispZone = smoothstep(uHeight * 1.75, uHeight * 0.55, above)
                 * smoothstep(10.0, 22.0, above)
                 * smoothstep(uBox.z + 8.0, 0.0, abs(rel.x));
  float wn = snoise(vec2(q.x * 0.068, (q.y + t * 48.0) * 0.048));
  field = max(field, (wn - 0.68) * 3.8 * wispZone - (1.0 - wispZone) * 2.0);

  float contact = exp(-dOut / 5.5);
  float temp = clamp(field * 0.72 + contact * 0.56 + (crestWave - 0.45) * 0.24, 0.0, 1.0);

  vec4 res = shadeSakuga(field, temp, dOut, uHeight * 1.4);
  res.a *= smoothstep(-1.4, 1.0, d) * mFade;
  return res;
}

// =========================================================================
// MODE 2: VERTICAL KI POWER-CHARGE SHROUD (TEXT INPUT & ACTIVE TAB)
// =========================================================================
vec4 modeKiAura(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float d = sdRR(rel, uBox.zw, uRad);
  float dOut = max(0.0, d);
  float mFade = smoothstep(0.0, 14.0, px.x) * smoothstep(sizeCss.x, sizeCss.x - 14.0, px.x)
              * smoothstep(0.0, 18.0, px.y) * smoothstep(sizeCss.y, sizeCss.y - 10.0, px.y);

  float t = uTime * uSpeed;
  float above = max(0.0, -rel.y - uBox.w);
  float topBias = smoothstep(uBox.w * 0.45, -uBox.w * 0.85, rel.y);

  // Smooth calligraphic upward-sweeping ki curtains (arched naturally, ZERO flat top ceiling!)
  float sway = snoise(vec2(rel.x * 0.022, rel.y * 0.014 + t * 1.8)) * (8.0 + above * 0.24);
  vec2 q = vec2(rel.x + sway, rel.y);

  // Natural hero arch: taller irregular pillars across the width, gracefully tapering toward corners
  float xNorm = clamp(rel.x / max(uBox.z + 8.0, 1.0), -1.0, 1.0);
  float arch = 0.52 + 0.48 * (1.0 - xNorm * xNorm * 0.68);
  float pillars = fbm2(vec2(q.x * 0.036, q.y * 0.013 + t * 2.2));
  float streaks = fbm2(vec2(q.x * 0.062 + 7.1, q.y * 0.016 + t * 2.9));

  float topReach = uHeight * arch * (0.42 + 0.88 * pillars) * (0.65 + 0.55 * streaks) * topBias;
  float rimReach = (3.4 + 3.0 * pillars) * (1.0 - smoothstep(-uBox.w * 0.4, uBox.w + 8.0, rel.y));
  float reach = max(rimReach, topReach);

  // Voronoi crescent cel flame carving (matches Tabs & Command Input!)
  float vorKi = voronoiF1(vec2(q.x * 0.032, (q.y + t * 78.0) * 0.024));
  float field = (reach - dOut) / max(reach, 1.0)
              + ((streaks - 0.48) * 0.26 + ((1.0 - vorKi) - 0.52) * 0.44) * topBias;
  float contact = exp(-dOut / 6.0);
  float temp = clamp(field * 0.54 + contact * 0.62 + (streaks - 0.48) * 0.24, 0.0, 1.0);

  vec4 res = shadeSakuga(field, temp, dOut, uHeight * 1.4);

  // Floating ink-rimmed 4-point anime diamond mana sparks rising off the cel ki shroud!
  vec2 spK = vec2(q.x / 26.0, (-rel.y - t * 48.0) / 28.0);
  vec2 ki = floor(spK), kf = fract(spK) - 0.5;
  if (hash21(ki + vec2(5.1, 8.7)) > 0.78) {
    vec2 dp = kf - (hash22(ki + 2.7) - 0.5) * 0.44;
    float dDia = abs(dp.x) * 2.1 + abs(dp.y) * 1.15;
    float sZone = smoothstep(6.0, 22.0, above) * (1.0 - smoothstep(uHeight * 1.0, uHeight * 1.65, above))
                * (1.0 - smoothstep(uBox.z * 0.82, uBox.z * 1.18, abs(rel.x)));
    if (sZone > 0.02) {
      float diaOut = (1.0 - smoothstep(0.14, 0.19, dDia)) * sZone;
      float diaIn  = (1.0 - smoothstep(0.07, 0.11, dDia)) * sZone;
      vec3 cInkK = mix(uRim * 0.72, uRim * 0.34, uDark);
      vec3 dCol = mix(cInkK, mix(uMid, vec3(1.0), 0.72), diaIn);
      res.rgb = mix(res.rgb, dCol, diaOut);
      res.a = clamp(res.a + diaOut * (1.0 - res.a), 0.0, 1.0);
    }
  }

  res.a *= smoothstep(-1.2, 1.1, d) * mFade;
  return res;
}

// =========================================================================
// MODE 3: REAL-TIME DUAL ENERGY BEAM CLASH (SLIDER)
// =========================================================================
// =========================================================================
// MODE 3: REAL-TIME DUAL ENERGY BEAM CLASH (CONCEPT A · SLIDER)
// Left = Electric Cyan-Blue beam flowing RIGHTWARD
// Right = Blazing Solar Crimson-Gold beam flowing LEFTWARD
// uLevel: 0.0 (Deadlock) -> 1.0 (Overpowering) -> 2.0 (Beam Break Finish!)
// uParam1: clash X (CSS px), uParam2: push (-1..1), uParam3: surge (0..1.6)
// =========================================================================
vec4 modeBeamClash(vec2 px, vec2 sizeCss) {
  float cx = uParam1;
  float cy = uBox.y;
  float x0 = uBox.x - uBox.z;
  float x1 = uBox.x + uBox.z;
  float push = clamp(uParam2, -1.0, 1.0);
  float surge = clamp(uParam3, 0.0, 1.6);
  float ovp = smoothstep(0.18, 0.95, uLevel); // 0->1 overpowering
  float brk = smoothstep(1.15, 2.00, uLevel); // 0->1 BEAM BREAK FINISH!
  float t = uTime * uSpeed;

  // Generous self-contained feather so beams & explosions NEVER crop on canvas edges
  float mFade = smoothstep(0.0, 44.0, px.x) * smoothstep(sizeCss.x, sizeCss.x - 44.0, px.x)
              * smoothstep(0.0, 38.0, px.y) * smoothstep(sizeCss.y, sizeCss.y - 38.0, px.y);

  float dy = px.y - cy;
  float ady = abs(dy);
  float dx = px.x - cx;

  // Parabolic bow-shock curve bending violently away from the overpowering beam
  float bowOffset = (dy * dy) * (-0.011 * push * (1.0 + 0.5 * ovp) + 0.002 * sin(t * 16.0));
  float seamDx = dx - bowOffset;
  float nearCore = exp(-(seamDx * seamDx) / (1550.0 + 900.0 * ovp));
  float pulse = 1.0 + ovp * 0.07 * sin(t * 18.0) + brk * (0.14 * sin(t * 25.0) + 0.08 * sin(t * 39.0));

  float cyanWin = smoothstep(0.05, 0.45, push);
  float redWin  = smoothstep(-0.05, -0.45, push);

  // When BEAM BREAK hits at right cap (cyanWin) or left cap (redWin), super-beam blasts PAST the rail!
  float blastReachR = 118.0 * brk * cyanWin;
  float blastReachL = 118.0 * brk * redWin;

  // --- LEFT BEAM: Electric Cyan-Blue flowing RIGHTWARD (tapered aerodynamic anime spear tips!) ---
  float tipLx = x0 - 44.0;
  float uTipL = clamp((px.x - tipLx) / 92.0, 0.0, 1.0);
  float pointL = pow(uTipL, 0.72); // smooth pointed spear cone from 0px tip to full beam body!
  float uBlastR = clamp((x1 + blastReachR - px.x) / max(42.0, blastReachR * 0.92), 0.0, 1.0);
  float pointBlastR = mix(1.0, pow(uBlastR, 0.72), brk * cyanWin);
  float endTaperL = pointL * pointBlastR;

  float leftActive = smoothstep(tipLx - 2.0, tipLx + 4.0, px.x)
                   * mix(1.0 - smoothstep(-5.0, 10.0, seamDx), 1.0 - smoothstep(x1 + blastReachR - 4.0, x1 + blastReachR + 4.0, px.x), brk * cyanWin);
  float nL1 = fbm2(vec2(px.x * 0.022 - t * (6.2 + 3.8 * ovp + 2.8 * brk), dy * 0.055));
  float nL2 = fbm2(vec2(px.x * 0.042 - t * (9.5 + 4.5 * brk), dy * 0.088 + (nL1 - 0.5) * 0.85));
  float baseL = (11.5 + 3.5 * surge + 6.8 * ovp * cyanWin + 12.0 * brk * cyanWin + 6.5 * nearCore * (1.0 - brk * 0.5)) * pulse;
  float halfHL = baseL * (0.76 + 0.44 * nL1) * endTaperL;
  halfHL += exp(-pow(max(0.0, -seamDx) / 34.0, 1.5)) * (8.0 + 8.0 * surge + 6.0 * ovp) * nL2 * (1.0 - brk * 0.5) * endTaperL;
  // Crisp contained cap flare where the beam blows out the endcap!
  float capFlareR = exp(-pow((px.x - x1) / 36.0, 2.0)) * exp(-ady / 44.0) * brk * cyanWin * (18.0 + 12.0 * nL2) * pointBlastR;
  halfHL += capFlareR;
  float safeHL = max(halfHL, 0.35);
  float fieldL = (halfHL - ady) / safeHL + (nL2 - 0.48) * (0.22 + 0.10 * ovp) * smoothstep(0.08, 0.45, endTaperL);
  // Keep pointed spear tips razor-clean with crisp outline
  float tipCleanL = smoothstep(0.02, 0.12, endTaperL);
  float maskL = smoothstep(-0.05, 0.05, fieldL) * leftActive * tipCleanL;
  float coreL = smoothstep(0.30, 0.70, fieldL + (1.0 - ady / max(safeHL * 0.58, 0.35)) * 0.48) * leftActive * tipCleanL;
  float hotL  = smoothstep(0.66, 0.90, fieldL + exp(-ady / (4.4 + 3.6 * brk * cyanWin)) * 0.62) * leftActive * tipCleanL;

  vec3 colL = mix(vec3(0.08, 0.34, 0.98), vec3(0.14, 0.88, 1.0), smoothstep(0.16, 0.52, fieldL + nL1 * 0.22));
  // At BEAM BREAK, add incandescent golden-white energy edge inside the cyan energy blast!
  colL = mix(colL, vec3(1.0, 0.86, 0.32), brk * cyanWin * smoothstep(x1 - 22.0, x1 + 48.0, px.x) * (1.0 - coreL) * 0.55);
  colL = mix(colL, vec3(0.78, 0.98, 1.0), coreL);
  colL = mix(colL, vec3(1.0, 1.0, 1.0), hotL);
  colL = mix(colL, vec3(0.05, 0.10, 0.34), maskL * (1.0 - smoothstep(0.03, 0.13, fieldL)) * mix(0.62, 0.34, uDark));
  float haloL = (1.0 - maskL) * exp(-max(0.0, -fieldL) * mix(5.4, 3.2, uDark)) * exp(-ady / 54.0) * leftActive * endTaperL * mix(0.24 + 0.12 * brk, 0.64, uDark);

  // --- RIGHT BEAM: Blazing Solar Crimson-Gold flowing LEFTWARD (tapered aerodynamic anime spear tips!) ---
  float tipRx = x1 + 44.0;
  float uTipR = clamp((tipRx - px.x) / 92.0, 0.0, 1.0);
  float pointR = pow(uTipR, 0.72);
  float uBlastL = clamp((px.x - (x0 - blastReachL)) / max(42.0, blastReachL * 0.92), 0.0, 1.0);
  float pointBlastL = mix(1.0, pow(uBlastL, 0.72), brk * redWin);
  float endTaperR = pointR * pointBlastL;

  float rightActive = (1.0 - smoothstep(tipRx - 4.0, tipRx + 2.0, px.x))
                    * mix(smoothstep(-10.0, 5.0, seamDx), smoothstep(x0 - blastReachL - 4.0, x0 - blastReachL + 4.0, px.x), brk * redWin);
  // Suppress losing beam completely during opponent's BEAM BREAK
  leftActive  *= (1.0 - brk * redWin);
  rightActive *= (1.0 - brk * cyanWin);

  float nR1 = fbm2(vec2(px.x * 0.022 + t * (6.2 + 3.8 * ovp + 2.8 * brk), dy * 0.055 + 7.3));
  float nR2 = fbm2(vec2(px.x * 0.042 + t * (9.5 + 4.5 * brk), dy * 0.088 + (nR1 - 0.5) * 0.85));
  float baseR = (11.5 + 3.5 * surge + 6.8 * ovp * redWin + 12.0 * brk * redWin + 6.5 * nearCore * (1.0 - brk * 0.5)) * pulse;
  float halfHR = baseR * (0.76 + 0.44 * nR1) * endTaperR;
  halfHR += exp(-pow(max(0.0, seamDx) / 34.0, 1.5)) * (8.0 + 8.0 * surge + 6.0 * ovp) * nR2 * (1.0 - brk * 0.5) * endTaperR;
  float capFlareL = exp(-pow((px.x - x0) / 36.0, 2.0)) * exp(-ady / 44.0) * brk * redWin * (18.0 + 12.0 * nR2) * pointBlastL;
  halfHR += capFlareL;
  float safeHR = max(halfHR, 0.35);
  float fieldR = (halfHR - ady) / safeHR + (nR2 - 0.48) * (0.22 + 0.10 * ovp) * smoothstep(0.08, 0.45, endTaperR);
  float tipCleanR = smoothstep(0.02, 0.12, endTaperR);
  float maskR = smoothstep(-0.05, 0.05, fieldR) * rightActive * tipCleanR;
  float coreR = smoothstep(0.30, 0.70, fieldR + (1.0 - ady / max(safeHR * 0.58, 0.35)) * 0.48) * rightActive * tipCleanR;
  float hotR  = smoothstep(0.66, 0.90, fieldR + exp(-ady / (4.4 + 3.6 * brk * redWin)) * 0.62) * rightActive * tipCleanR;

  vec3 colR = mix(vec3(0.92, 0.09, 0.32), vec3(1.0, 0.70, 0.12), smoothstep(0.16, 0.52, fieldR + nR1 * 0.22));
  colR = mix(colR, vec3(1.0, 0.95, 0.58), coreR);
  colR = mix(colR, vec3(1.0, 0.995, 0.96), hotR);
  colR = mix(colR, vec3(0.30, 0.04, 0.12), maskR * (1.0 - smoothstep(0.03, 0.13, fieldR)) * mix(0.62, 0.34, uDark));
  float haloR = (1.0 - maskR) * exp(-max(0.0, -fieldR) * mix(5.4, 3.2, uDark)) * exp(-ady / 54.0) * rightActive * endTaperR * mix(0.24 + 0.12 * brk, 0.64, uDark);

  // --- CLASH CORE REACTOR ORB / SHATTERED CAP EXPLOSION CORE ---
  float orbX = mix(cx, cyanWin > 0.5 ? x1 + 2.0 : x0 - 2.0, brk);
  vec2 cRel = px - vec2(orbX, cy);
  float r = length(cRel);
  float ang = atan(cRel.y, cRel.x);
  float spikes = ridged2(vec2(cos(ang) * 2.2 + t * 2.6, sin(ang) * 2.2 - t * 2.2));
  float clashR = (18.0 + 5.5 * surge + 7.5 * ovp + 18.0 * brk) * (0.78 + 0.46 * spikes) * pulse;
  float coreField = (clashR - r) / max(clashR, 1.0);
  float coreBody = smoothstep(-0.05, 0.05, coreField);
  float coreWhite = smoothstep(0.24, 0.60, coreField);
  float sideMix = smoothstep(-6.0, 6.0, seamDx);
  vec3 clashCyan = vec3(0.18, 0.86, 1.0);
  vec3 clashGold = vec3(1.0, 0.62, 0.14);
  vec3 sphereEdge = mix(mix(clashCyan, clashGold, sideMix), cyanWin > 0.5 ? vec3(1.0, 0.78, 0.22) : vec3(1.0, 0.34, 0.18), brk);
  vec3 sphereCol = mix(sphereEdge, vec3(1.0, 0.995, 0.95), coreWhite);
  sphereCol = mix(sphereCol, mix(vec3(0.07, 0.16, 0.45), vec3(0.36, 0.05, 0.18), sideMix),
                  coreBody * (1.0 - smoothstep(0.04, 0.14, coreField)) * mix(0.44, 0.08, uDark));
  float sphereHalo = (1.0 - coreBody) * exp(-max(0.0, -coreField) * mix(4.8, 2.8, uDark)) * exp(-r / 68.0) * mix(0.32 + 0.16 * brk, 0.74, uDark);

  float aL = clamp(maskL + haloL, 0.0, 1.0);
  vec3 rgbL = (colL * maskL + vec3(0.16, 0.72, 1.0) * haloL) / max(aL, 0.0001);
  float aR = clamp(maskR + haloR, 0.0, 1.0);
  vec3 rgbR = (colR * maskR + vec3(1.0, 0.48, 0.16) * haloR) / max(aR, 0.0001);

  float wL = aL * (1.0 - sideMix * 0.5 * (1.0 - brk));
  float wR = aR * (0.5 + sideMix * 0.5);
  float beamA = clamp(aL + aR * (1.0 - aL * 0.6), 0.0, 1.0);
  vec3 beamRgb = (rgbL * wL + rgbR * wR) / max(wL + wR, 0.0001);

  float aS = clamp(coreBody + sphereHalo, 0.0, 1.0);
  vec3 rgbS = (sphereCol * coreBody + sphereEdge * sphereHalo) / max(aS, 0.0001);

  float outA = clamp(aS + beamA * (1.0 - coreBody), 0.0, 1.0);
  vec3 outRgb = mix(beamRgb, rgbS, clamp(coreBody + sphereHalo * (1.0 - beamA * 0.5), 0.0, 1.0));
  return vec4(outRgb, outA * mFade);
}

// =========================================================================
// MODE 4: CONCEPT B · SINGULARITY HOLD (SELF-CONTAINED ZERO-CROP VORTEX & FLAME RING)
// uLevel: hold progress 0..1 (0..0.36 Awakening golden-crimson flames -> 0.36..1.0 Gravity Implosion)
// uParam1: blast 0..1 (Domain Detonation starburst & dome)
// =========================================================================
vec4 modeSealVortex(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float r = length(rel);
  float maxR = min(sizeCss.x, sizeCss.y) * 0.45;
  float ringR = uBox.z; // ~66px golden arcane ring radius
  float prog = clamp(uLevel, 0.0, 1.0);
  float blast = clamp(uParam1, 0.0, 1.0);
  float t = uTime * uSpeed;

  // Strict radial safety feather so ZERO glow or flame ever touches the canvas edge
  float env = smoothstep(maxR, maxR * 0.62, r);
  if (env < 0.002) return vec4(0.0);

  vec4 res = vec4(0.0);

  if (prog > 0.005 && blast < 0.85) {
    float chargeVis = smoothstep(0.0, 0.08, prog) * (1.0 - blast);
    float imp = smoothstep(0.32, 0.56, prog); // 0 = Awakening flame ring, 1 = Gravity Implosion
    float pinch = smoothstep(0.88, 1.0, prog);
    float ang = atan(rel.y, rel.x);

    // --- STAGE 1: ELEMENT-SYNCED VORONOI CEL CURLING FLAMES AROUND THE RUNES ---
    float flameFade = (1.0 - imp * 0.72) * chargeVis;
    if (flameFade > 0.01) {
      float swirlDist = r - ringR;
      float curlA = ang - t * 1.35 - max(0.0, swirlDist) * 0.026;
      float lick1 = fbm2(vec2(cos(curlA) * 1.85 + t * 0.65, sin(curlA) * 1.85 - t * 0.72));
      float lick2 = fbm2(vec2(cos(curlA * 2.0 + 2.4) * 2.1 - t * 1.05, sin(curlA * 2.0) * 2.1 + t * 0.85));
      float vorS = voronoiF1(vec2(cos(curlA) * 3.1 + t * 0.9, sin(curlA) * 3.1 - t * 0.9));
      float flameReach = (28.0 + 20.0 * smoothstep(0.0, 0.35, prog)) * (0.44 + 0.96 * lick1 * lick2);
      float outerBand = (flameReach - max(0.0, swirlDist)) / max(flameReach, 1.0);
      float innerCut = smoothstep(ringR - 12.0, ringR - 2.0, r);
      float fField = (outerBand + (lick2 - 0.44) * 0.36 + ((1.0 - vorS) - 0.52) * 0.44) * innerCut - (1.0 - innerCut) * 1.8;
      float fTemp = clamp(fField * 0.56 + exp(-abs(swirlDist) / 10.0) * 0.68, 0.0, 1.0);
      vec4 fRes = shadeSakuga(fField, fTemp, max(0.0, swirlDist), 56.0);
      fRes.a *= flameFade * env;
      res = fRes;
    }

    // --- STAGE 2: SELF-CONTAINED INWARD GRAVITY SINGULARITY VORTEX (Element-Synced!) ---
    if (imp > 0.01) {
      vec2 pillRel = rel / vec2(1.56, 0.84);
      float pr = length(pillRel);
      float swirlAng = atan(pillRel.y, pillRel.x) + log(max(pr, 16.0)) * (2.6 + imp * 1.6) + t * (4.4 + imp * 3.8);
      vec2 sp = vec2(cos(swirlAng), sin(swirlAng)) * (2.2 + (pr / maxR) * 3.0);
      float wisp = fbm2(sp + vec2(t * 1.2, -t * 0.9));
      float reach = mix(ringR * 1.56, ringR * 0.98, pinch);
      float band = smoothstep(ringR * 0.44, ringR * 0.84, pr) * (1.0 - smoothstep(ringR * 0.78, reach, pr));
      float vField = (band * (0.58 + 0.88 * wisp) - 0.32) * 2.5;
      float vBody = smoothstep(-0.06, 0.06, vField);
      float armPhase = sin(swirlAng * 2.0);
      vec3 vCol = mix(uOuter, uMid, smoothstep(-0.25, 0.25, armPhase));
      vCol = mix(uRim * 1.25, vCol, smoothstep(0.18, 0.72, vField));
      vCol = mix(vCol, mix(uCore, vec3(1.0), 0.75), smoothstep(0.68, 0.96, vField) * 0.60 + pinch * 0.45);
      float vHalo = exp(-abs(pr - ringR * 0.86) / (14.0 + 8.0 * imp)) * (0.24 + 0.30 * imp) * mix(0.30, 0.72, uDark);
      float va = clamp((vBody * mix(0.46, 0.62, uDark) + vHalo) * imp * chargeVis * env, 0.0, 0.90);
      vec3 vrgb = mix(uOuter, vCol, clamp(vBody + 0.35, 0.0, 1.0));
      res.rgb = mix(res.rgb, vrgb, va);
      res.a = clamp(res.a + va * (1.0 - res.a * 0.50), 0.0, 1.0);
    }
  }

  // --- STAGE 3: SELF-CONTAINED DOMAIN DETONATION STARBURST & ENERGY DOME (Element-Synced!) ---
  if (blast > 0.001) {
    float ease = 1.0 - pow(1.0 - blast, 3.0);
    float domeR = mix(ringR * 0.72, maxR * 0.86, ease);
    float fade = 1.0 - smoothstep(0.38, 1.0, blast);
    float ang = atan(rel.y, rel.x);
    float edgeNoise = snoise(vec2(cos(ang) * 3.6, sin(ang) * 3.6 + t * 5.0)) * 3.5 * (1.0 - blast * 0.5);
    float rd = r + edgeNoise;

    float shell = exp(-abs(rd - domeR) / (7.0 + 9.0 * (1.0 - blast)));
    float innerGlow = exp(-r / (52.0 * (1.0 - blast * 0.45))) * (1.0 - blast * 0.7);
    vec3 domeCol = mix(uOuter, uMid, smoothstep(0.25, 0.75, shell + innerGlow));
    domeCol = mix(domeCol, mix(uCore, vec3(1.0), 0.85), smoothstep(0.45, 0.88, shell + innerGlow));
    float domeA = clamp((shell * 0.92 + innerGlow * 0.78) * fade * env, 0.0, 1.0);

    res.rgb = mix(res.rgb, domeCol, domeA);
    res.a = clamp(res.a + domeA * (1.0 - res.a * 0.35), 0.0, 1.0);
  }
  return res;
}

// =========================================================================
// MODE 5: RADIAL FINISHING-BLOW KI FLARE BURST (UNLEASH PRIMARY BUTTON)
// =========================================================================
vec4 modeBurstFlare(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float r = length(rel);
  float maxR = min(sizeCss.x, sizeCss.y) * 0.48;
  float k = clamp(uParam1, 0.0, 1.0);
  float t = uTime * uSpeed;

  float env = smoothstep(maxR, maxR * 0.65, r);
  if (env < 0.002 || k <= 0.001 || k >= 0.999) return vec4(0.0);

  float ang = atan(rel.y, rel.x);
  float easeOut = 1.0 - pow(1.0 - k, 3.0);
  float fade = 1.0 - smoothstep(0.48, 1.0, k);

  float petals = ridged2(vec2(cos(ang) * 3.4, sin(ang) * 3.4) + vec2(r * 0.014 - k * 3.2, t * 0.4));
  float sub    = fbm2(vec2(cos(ang) * 5.2 + 4.1, sin(ang) * 5.2) - vec2(k * 3.6));

  float outerR = mix(26.0, maxR * 0.96, easeOut) * (0.64 + 0.62 * petals);
  float innerHole = mix(0.0, maxR * 0.56, smoothstep(0.18, 0.95, k)) * (0.80 + 0.32 * sub);

  float field = min((outerR - r) / max(outerR, 1.0), (r - innerHole) / max(outerR * 0.4, 1.0));
  field += (petals - 0.5) * 0.38;

  float temp = clamp(field * 0.72 + (1.0 - k) * 0.52 + (sub - 0.45) * 0.28, 0.0, 1.0);
  vec4 res = shadeSakuga(field, temp, max(0.0, r - outerR * 0.5), maxR * 0.5);
  res.a *= fade * env;
  return res;
}

// =========================================================================
// MODE 6: UPGRADE 01 · RISING 3-BAND STEPPED CEL-ERODED KI AURA (CONTROL 01)
// Inspired by IRCSS/Stylized-Sword-Aura & GDQuest/godot-shaders:
// Voronoi-eroded organic rising anime flame tongues with crisp 3-band stepped
// cel shading, bold dark-ink calligraphic outline, and detached diamond sparks.
// =========================================================================
vec4 modeCelKiFlame(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float dPill = sdRR(rel, uBox.zw, uRad);
  float t = uTime * uSpeed;
  float lvl = clamp(uLevel, 0.25, 1.65);

  // Soft canvas margin fade so curling tips never clip cleanly
  float mFade = smoothstep(0.0, 18.0, px.x) * (1.0 - smoothstep(sizeCss.x - 18.0, sizeCss.x, px.x))
              * smoothstep(0.0, 22.0, px.y) * (1.0 - smoothstep(sizeCss.y - 12.0, sizeCss.y, px.y));
  if (mFade < 0.002) return vec4(0.0);

  // Coordinate measured upward from the pill top lip (yUp = 0 at pill center, > hh above pill)
  float yUp = -rel.y;
  float above = max(0.0, yUp - uBox.w * 0.45);
  float flameH = uHeight * (0.72 + 0.46 * lvl);
  float hNorm = above / max(flameH, 1.0);

  // Sculptural multi-fingered S-curve flame sway + curling tips (closer to
  float sway = snoise(vec2(rel.x * 0.017, yUp * 0.015 - t * 2.2)) * (13.0 + above * 0.28)
             + sin(yUp * 0.055 - t * 4.9) * (4.5 + above * 0.10);
  float xTaper = 1.0 + hNorm * 0.68;
  vec2 q = vec2((rel.x + sway) * xTaper, yUp);

  // Hero multi-tongue flame crown: tall curling central spire + twin flanking curling hook tongues!
  float xHalf = uBox.z * (0.96 + 0.08 * lvl);
  float xEnv = 1.0 - pow(abs(q.x) / max(xHalf, 1.0), 1.85);
  float centralArch = exp(-pow(q.x / (xHalf * 0.42), 2.0)) * 0.56;
  float sideTongues = exp(-pow((abs(q.x) - xHalf * 0.58) / (xHalf * 0.22), 2.0)) * 0.40;

  // Dual-scale Voronoi + scrolling FBM cel erosion (carves dramatic concave anime flame bites & curling fingers!)
  float vor1 = voronoiF1(vec2(q.x * 0.026, (yUp - t * 82.0) * 0.020));
  float vor2 = voronoiF1(vec2(q.x * 0.044 + 4.3, (yUp - t * 116.0) * 0.032));
  float fbm  = fbm2(vec2(q.x * 0.030 + 3.1, (yUp - t * 94.0) * 0.023));
  float erode = (1.0 - vor1) * 0.52 + (1.0 - vor2) * 0.24 + fbm * 0.42;

  // Smooth vertical reach profile (ZERO hard box cutoff, ZERO side horizontal smudge!)
  float horizEnv = 1.0 - smoothstep(xHalf * 0.78, xHalf * 1.08, abs(rel.x));
  float maxReach = flameH * clamp(xEnv * 0.58 + centralArch + sideTongues, 0.0, 1.36) * horizEnv;
  float baseField = (maxReach - above) / max(flameH * 0.44, 1.0);
  float erodeMask = smoothstep(0.05, 0.30, hNorm);
  float field = baseField + (erode - 0.55) * (0.58 + 0.56 * erodeMask) * horizEnv;
  // Pull far-side pixels cleanly negative so no horizontal ink smudge ever appears off-shoulder!
  field = mix(-2.2, field, smoothstep(0.02, 0.22, horizEnv));

  // Crisp bottom hug so flame wraps around pill shoulders without spilling below bottom edge
  float belowCut = smoothstep(-uBox.w * 0.25, uBox.w * 0.62, yUp);
  field = mix(-2.2, field, belowCut);

  // Detached curling upper flame wisp tongue floating cleanly above the peak!
  float wispMask = (1.0 - smoothstep(flameH * 0.72, flameH * 1.55, above)) * horizEnv * belowCut;
  if (wispMask > 0.01) {
    float wispY = yUp - (uBox.w + flameH * 0.98);
    float wispX = rel.x + sin(t * 2.8) * 9.0 + sway * 0.55;
    float wispR = length(vec2(wispX * 1.55, wispY * 0.66));
    float wispN = snoise(vec2(wispX * 0.05, (wispY - t * 55.0) * 0.04));
    float wispField = (16.0 * lvl - wispR) / 14.0 + wispN * 0.45;
    field = max(field, mix(-2.2, wispField, wispMask));
  }

  // --- RAZOR-SHARP 4-TIER STEPPED CEL SHADING + DEEP SHADOW CURL + BOLD DARK-INK OUTLINE ---
  float aa = 0.028;
  float outerMask = smoothstep(-aa, aa, field);
  // Crisp anime sumi/deep-indigo ink outline around the outer silhouette!
  float inkWidth = mix(0.115, 0.10, uDark);
  float innerBody = smoothstep(inkWidth - aa, inkWidth + aa, field);

  // Stepped internal temperature (deep shadow outer curl tips -> royal primary -> vivid neon mid -> jagged white mini-flame!)
  float lipHeat = exp(-above / max(flameH * 0.26, 1.0)) * (1.0 - smoothstep(xHalf * 0.10, xHalf * 0.84, abs(rel.x)));
  float coreCurl = fbm2(vec2(q.x * 0.040 + 7.4, (yUp - t * 124.0) * 0.032));
  float temp = clamp(field * 0.36 + lipHeat * 0.78 + (coreCurl - 0.48) * 0.28, 0.0, 1.0);

  float bandPri = smoothstep(0.16, 0.21, temp);
  float bandMid = smoothstep(0.42, 0.47, temp);
  float bandHot = smoothstep(0.76, 0.81, temp);

  vec3 cDeep  = mix(uOuter * 0.58, mix(uRim * 0.90, uOuter * 0.62, 0.55), uDark);
  vec3 cOuter = mix(uOuter * 0.94, uOuter * 1.12, uDark);
  vec3 cMid   = uMid;
  vec3 cHot   = mix(uCore, vec3(1.0, 0.996, 0.99), 0.90);
  vec3 cInk   = mix(uRim * 0.72, uRim * 0.32, uDark);

  vec3 bodyCol = mix(cDeep, cOuter, bandPri);
  bodyCol = mix(bodyCol, cMid, bandMid);
  bodyCol = mix(bodyCol, cHot, bandHot);
  vec3 fillCol = mix(cInk, bodyCol, innerBody);

  // Subtle luminous optical outer aura ONLY behind the dark-ink contour (strictly bounded horizontally!)
  float outside = max(0.0, -field);
  float glowFall = exp(-outside * mix(6.2, 3.4, uDark)) * (1.0 - smoothstep(0.0, flameH * 1.45, above)) * belowCut * horizEnv;
  float glowA = (1.0 - outerMask) * glowFall * mix(0.18, 0.56, uDark);
  vec3 glowCol = mix(uOuter, uMid, 0.55);

  float a = clamp(outerMask + glowA * (1.0 - outerMask), 0.0, 1.0);
  vec3 rgb = (fillCol * outerMask + glowCol * glowA * (1.0 - outerMask)) / max(a, 0.0001);

  // --- DETACHED 4-POINT ANIME DIAMOND MANA SPARKS FLOATING AROUND THE FLAME! ---
  vec2 spGrid = vec2((rel.x + sway * 0.35) / 28.0, (yUp - t * 52.0) / 30.0);
  vec2 si = floor(spGrid), sf = fract(spGrid) - 0.5;
  float sh = hash21(si + vec2(4.7, 9.3));
  if (sh > 0.76) {
    vec2 jitter = (hash22(si + vec2(1.9, 6.1)) - 0.5) * 0.46;
    vec2 dp = sf - jitter;
    float dDia = abs(dp.x) * 2.15 + abs(dp.y) * 1.12;
    float sR = 0.14 + 0.10 * hash21(si + vec2(2.3, 5.1));
    float sZone = smoothstep(8.0, 28.0, above) * (1.0 - smoothstep(flameH * 1.15, flameH * 1.65, above))
                * (1.0 - smoothstep(xHalf * 0.85, xHalf * 1.42, abs(rel.x)));
    if (sZone > 0.02) {
      float diaOut = (1.0 - smoothstep(sR - 0.025, sR + 0.025, dDia)) * sZone;
      float diaIn  = (1.0 - smoothstep(sR * 0.58 - 0.02, sR * 0.58 + 0.02, dDia)) * sZone;
      vec3 diaCol  = mix(cInk, mix(uMid, vec3(1.0), 0.65), diaIn);
      float outA = clamp(a + diaOut * (1.0 - a), 0.0, 1.0);
      rgb = mix(rgb, diaCol, diaOut);
      a = outA;
    }
  }

  // Cleanly mask out the pill interior so the flame emerges seamlessly from behind the Obsidian rim
  float outPill = smoothstep(-2.0, 1.2, dPill);
  a *= outPill * mFade;
  return vec4(rgb, a);
}

// =========================================================================
// MODE 8: UPGRADE 03 · TAPERED UV-SCROLLED ELEMENTAL BRUSH RIBBONS
// Inspired by AvatarCastingAbilitiesThreeJS & stylized-components:
// Sweeping tilted elliptical calligraphic brushstroke wrapping around Obsidian UI
// pills (02 Slider, 05 Toggle, 06 Tabs) with Arcane Void Swirl (0), Thunder
// Zigzag Lightning Vein (1), or Solar Fire Tongues (2) + sumi ink rim.
// uParam1 = sweep phase/intensity (0..1), uParam2 = style (0=arcane,1=thunder,2=solar),
// uParam3 = depth pass (0=full with pill-front cut, -1=back, +1=front)
// =========================================================================
vec4 modeBrushRibbon(vec2 px, vec2 sizeCss) {
  vec2 rel = px - uBox.xy;
  float dPill = sdRR(rel, uBox.zw, uRad);
  float t = uTime * uSpeed;
  float lvl = clamp(uLevel, 0.0, 1.5);
  float style = uParam2;

  float mFade = smoothstep(0.0, 16.0, px.x) * (1.0 - smoothstep(sizeCss.x - 16.0, sizeCss.x, px.x))
              * smoothstep(0.0, 16.0, px.y) * (1.0 - smoothstep(sizeCss.y - 16.0, sizeCss.y, px.y));
  if (mFade < 0.002 || lvl < 0.01) return vec4(0.0);

  // Tilted 3D elliptical brushstroke orbit wrapping organically around the Obsidian Glass pill
  float tilt = -0.26;
  float ct = cos(tilt), st = sin(tilt);
  vec2 rp = vec2(rel.x * ct - rel.y * st, rel.x * st + rel.y * ct);

  float rx = max(uBox.z + 24.0, 48.0);
  float ry = max(uBox.w + 26.0, 34.0);
  vec2 ep = vec2(rp.x / rx, rp.y / ry);
  float eRad = length(ep);
  float ang = atan(ep.y, ep.x); // -PI..PI

  // Quick reject far from orbital band
  if (eRad < 0.35 || eRad > 1.72) return vec4(0.0);

  // Continuous sweeping arc head rotating smoothly (or surging faster on interaction uParam1!)
  float sweepHead = -t * (1.55 + uParam1 * 2.2);
  // Arc coordinate uArc in [0..1] along the 285-degree calligraphic stroke
  float dAng = mod(ang - sweepHead + 6.2831853, 6.2831853);
  float arcSpan = 4.95; // ~284 deg open calligraphic C-sweep (leaving a dramatic breathing gap!)
  float uArc = dAng / arcSpan;
  float inArc = smoothstep(0.0, 0.05, uArc) * (1.0 - smoothstep(0.95, 1.0, uArc));

  // Tapered calligraphic brush width: needle tail -> sweeping crest -> razor-whip leading tip!
  float taper = pow(sin(clamp(uArc, 0.0, 1.0) * 3.14159265), 0.70) * inArc;

  // Approximate Euclidean distance to ellipse curve (strictly bounded by eRad!)
  vec2 grad = vec2(ep.x / rx, ep.y / ry);
  float distToArc = (eRad - 1.0) / max(length(grad), 1e-4);

  // Organic calligraphic edge modulation per element style!
  float scrollU = uArc * 5.2 - t * 2.6;
  float edgeNoise = fbm2(vec2(scrollU * 1.4, distToArc * 0.05 + 2.3));
  float lick = 0.0;
  if (style > 1.5) {
    // Solar: curling stepped fire tongues licking off outer edge!
    float flameLick = fbm2(vec2(scrollU * 2.2, (distToArc - t * 22.0) * 0.055));
    lick = smoothstep(0.42, 0.85, flameLick) * 9.5 * smoothstep(-2.0, 8.0, distToArc);
  } else if (style > 0.5) {
    // Thunder: sharp angular electric notch spurs!
    float jag = abs(snoise(vec2(scrollU * 3.6, 1.7)));
    lick = smoothstep(0.55, 0.92, jag) * 5.2;
  } else {
    // Arcane Void: silky trailing speed-whip split strands!
    float silk = fbm2(vec2(scrollU * 1.9, distToArc * 0.08));
    lick = (silk - 0.45) * 6.5;
  }

  float halfW = (11.5 * lvl) * taper + lick * taper;
  float ribField = (halfW - abs(distToArc)) / max(halfW + 3.0, 1.0);

  // Secondary delicate trailing whip filament offset cleanly outside the main brush sweep!
  float distWhip = distToArc - (7.5 + 3.5 * sin(scrollU * 2.2));
  float whipW = (2.8 * lvl) * pow(sin(clamp(uArc * 1.08 - 0.04, 0.0, 1.0) * 3.14159265), 0.9) * inArc;
  float whipField = (whipW - abs(distWhip)) / max(whipW + 2.0, 1.0);
  float field = max(ribField, whipField * 0.85);

  float aa = 0.05;
  float outerMask = smoothstep(-aa, aa, field);
  // Bold Japanese calligraphy sumi-ink outline on EVERY ribbon edge (crisp on Paper & Dark!)
  float inkT = mix(0.20, 0.14, uDark);
  float innerBody = smoothstep(inkT - aa, inkT + aa, field);
  vec3 cInk = mix(vec3(0.08, 0.06, 0.12), uRim * 0.45, uDark);

  // Normalized cross-ribbon coordinate vRib in [-1..1]
  float vRib = clamp(distToArc / max(halfW, 1.0), -1.0, 1.0);
  vec3 ribCol = uOuter;

  if (style > 1.5) {
    // SOLAR: vermilion outer -> blazing gold mid -> incandescent core + black sumi inner swirl!
    float fireBand = fbm2(vec2(scrollU * 2.6, vRib * 1.8));
    float midStep = smoothstep(0.35, 0.45, (1.0 - abs(vRib)) * 0.72 + fireBand * 0.45);
    float hotStep = smoothstep(0.72, 0.80, (1.0 - abs(vRib)) * 0.88 + fireBand * 0.25);
    ribCol = mix(uOuter, uMid, midStep);
    ribCol = mix(ribCol, mix(uCore, vec3(1.0), 0.70), hotStep);
    // Crisp dark sumi calligraphic swirl line weaving inside the fire ribbon
    float sumiLine = (1.0 - smoothstep(0.04, 0.14, abs(vRib - 0.34 * sin(scrollU * 2.4)))) * smoothstep(0.25, 0.75, taper);
    ribCol = mix(ribCol, cInk, sumiLine * mix(0.82, 0.55, uDark));
  } else if (style > 0.5) {
    // THUNDER BREATHING: turquoise cyan body + RAZOR-SHARP GOLDEN-WHITE ZIGZAG LIGHTNING VEIN!
    float zig = sin(scrollU * 5.5) * 0.38 + (fract(scrollU * 2.1) - 0.5) * 0.42;
    float dVein = abs(vRib - zig * 0.65);
    float veinMask = 1.0 - smoothstep(0.12, 0.24, dVein);
    float veinCore = 1.0 - smoothstep(0.03, 0.10, dVein);
    float cyanBand = smoothstep(-0.3, 0.45, 0.55 - abs(vRib) + edgeNoise * 0.25);
    ribCol = mix(uOuter, mix(uMid, vec3(0.20, 0.94, 1.0), 0.5), cyanBand);
    ribCol = mix(ribCol, vec3(1.0, 0.84, 0.22), veinMask);
    ribCol = mix(ribCol, vec3(1.0, 1.0, 0.94), veinCore);
  } else {
    // ARCANE VOID: stepped royal violet -> orchid magenta -> razor white silk speed-streaks!
    float streak1 = 1.0 - smoothstep(0.10, 0.22, abs(vRib + 0.16 * sin(scrollU * 2.0)));
    float streak2 = 1.0 - smoothstep(0.05, 0.14, abs(vRib - 0.42));
    float midBand = smoothstep(0.26, 0.36, (1.0 - abs(vRib)) * 0.72 + edgeNoise * 0.34);
    ribCol = mix(uOuter, uMid, midBand);
    ribCol = mix(ribCol, mix(uCore, vec3(1.0), 0.88), max(streak1 * 0.85, streak2 * 0.55));
  }

  vec3 fillCol = mix(cInk, ribCol, innerBody);

  // Subtle luminous glow behind the ribbon on Midnight Dojo
  float outside = max(0.0, -field);
  float haloFall = exp(-outside * mix(7.0, 3.4, uDark)) * inArc;
  float haloA = (1.0 - outerMask) * haloFall * mix(0.14, 0.52, uDark);
  vec3 haloCol = mix(uOuter, uMid, 0.5);

  float a = clamp(outerMask + haloA * (1.0 - outerMask), 0.0, 1.0);
  vec3 rgb = (fillCol * outerMask + haloCol * haloA * (1.0 - outerMask)) / max(a, 0.0001);

  // Floating 4-point diamond sparks / embers orbiting just outside the brush ribbon!
  vec2 spP = vec2(uArc * 10.0 - t * 1.4, (distToArc + 14.0) / 14.0);
  vec2 si = floor(spP), sf = fract(spP) - 0.5;
  if (hash21(si + vec2(3.7, 8.1)) > 0.74 && inArc > 0.2) {
    vec2 dp = sf - (hash22(si + 2.1) - 0.5) * 0.45;
    float dDia = abs(dp.x) * 1.8 + abs(dp.y) * 1.8;
    float sM = (1.0 - smoothstep(0.12, 0.20, dDia)) * inArc;
    vec3 sCol = style > 0.5 ? vec3(1.0, 0.86, 0.28) : mix(uMid, vec3(1.0), 0.75);
    rgb = mix(rgb, sCol, sM);
    a = max(a, sM * 0.95);
  }

  // True 3D wrap illusion: keep pill interior text crisp while front lower sweep hugs outer rim cleanly!
  // (When uParam3 == -1 back half; when +1 front half; when 0 duck behind pill interior!)
  float isFrontHalf = smoothstep(-0.08, 0.14, rp.y);
  if (uParam3 < -0.5) {
    a *= (1.0 - isFrontHalf) * smoothstep(-2.0, 1.5, dPill);
  } else if (uParam3 > 0.5) {
    a *= isFrontHalf;
  } else {
    float insidePill = 1.0 - smoothstep(-1.5, 1.5, dPill);
    float hideBehind = mix(insidePill, insidePill * 0.82, isFrontHalf);
    a *= (1.0 - hideBehind);
  }

  a *= clamp(lvl, 0.0, 1.0) * mFade;
  return vec4(rgb, a);
}

void main() {
  vec2 sizeCss = uRes / uDpr;
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;

  vec4 c = vec4(0.0);
  if (uMode == 0)      c = modeFlameBar(px, sizeCss);
  else if (uMode == 1) c = modeSpectralRing(px, sizeCss);
  else if (uMode == 2) c = modeKiAura(px, sizeCss);
  else if (uMode == 3) c = modeBeamClash(px, sizeCss);
  else if (uMode == 4) c = modeSealVortex(px, sizeCss);
  else if (uMode == 5) c = modeBurstFlare(px, sizeCss);
  else if (uMode == 6) c = modeCelKiFlame(px, sizeCss);
  else if (uMode == 8) c = modeBrushRibbon(px, sizeCss);

  float alpha = clamp(c.a * uLit, 0.0, 1.0);
  outColor = vec4(c.rgb * alpha, alpha);

  // Selective HDR bloom extraction: incandescent cores & neon inner energy ONLY (never dark ink outlines!)
  float peak = max(c.r, max(c.g, c.b));
  float bMask = smoothstep(0.54, 0.94, peak) * alpha;
  float boost = 0.90 + 0.95 * smoothstep(0.84, 1.0, peak);
  outBloom = vec4(c.rgb * bMask * boost, bMask);
}`,ce=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform vec2 uUvMax;
uniform float uOff;
out vec4 fragColor;
vec2 cl(vec2 uv) {
  return clamp(uv, uTexel * 0.5, max(uTexel * 0.5, uUvMax - uTexel * 0.5));
}
void main() {
  vec2 uv = vUv * uUvMax;
  vec2 d = uTexel * uOff;
  vec4 c = texture(uTex, cl(uv)) * 0.25;
  c += texture(uTex, cl(uv + vec2( d.x,  d.y))) * 0.1875;
  c += texture(uTex, cl(uv + vec2(-d.x,  d.y))) * 0.1875;
  c += texture(uTex, cl(uv + vec2( d.x, -d.y))) * 0.1875;
  c += texture(uTex, cl(uv + vec2(-d.x, -d.y))) * 0.1875;
  fragColor = c;
}`,de=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uB1;
uniform sampler2D uB2;
uniform vec2 uScMax;
uniform vec2 uB1Max;
uniform vec2 uB2Max;
uniform vec2 uScTexel;
uniform vec2 uB1Texel;
uniform vec2 uB2Texel;
uniform float uDark;
out vec4 fragColor;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 uvSc = clamp(vUv * uScMax, uScTexel * 0.5, max(uScTexel * 0.5, uScMax - uScTexel * 0.5));
  vec2 uvB1 = clamp(vUv * uB1Max, uB1Texel * 0.5, max(uB1Texel * 0.5, uB1Max - uB1Texel * 0.5));
  vec2 uvB2 = clamp(vUv * uB2Max, uB2Texel * 0.5, max(uB2Texel * 0.5, uB2Max - uB2Texel * 0.5));

  vec4 sc = texture(uScene, uvSc);
  vec3 b1 = texture(uB1, uvB1).rgb;
  vec3 b2 = texture(uB2, uvB2).rgb;
  vec3 bloom = b1 * 0.44 + b2 * 0.62;

  if (uDark > 0.5) {
    // Theatrical selective Dual-Kawase HDR bloom + ACES tone-mapping while preserving razor-sharp dark-ink strokes!
    vec3 straight = sc.a > 0.002 ? (sc.rgb / sc.a) : vec3(0.0);
    float darkInk = (1.0 - smoothstep(0.08, 0.24, max(straight.r, max(straight.g, straight.b)))) * sc.a;
    vec3 bloomAdd = bloom * 0.72 * (1.0 - darkInk * 0.85);
    vec3 hdrPremul = sc.rgb + bloomAdd;
    float bLum = max(bloomAdd.r, max(bloomAdd.g, bloomAdd.b));
    float outA = clamp(max(sc.a, bLum * 0.86), 0.0, 1.0);
    vec3 unpremul = outA > 0.002 ? (hdrPremul / outA) : vec3(0.0);
    vec3 mapped = mix(aces(unpremul * 1.12), straight, darkInk);
    fragColor = vec4(mapped * outA, outA);
  } else {
    // Warm Paper: ultra-crisp cel art + subtle incandescent core gleam (zero muddy bloom halo!)
    vec3 gleam = bloom * 0.20 * sc.a;
    vec3 rgb = clamp(sc.rgb + gleam, 0.0, sc.a);
    fragColor = vec4(rgb, sc.a);
  }
}`,G=A=>[parseInt(A.slice(1,3),16)/255,parseInt(A.slice(3,5),16)/255,parseInt(A.slice(5,7),16)/255],he={solar:{outer:"#e8194a",mid:"#ff9e18",core:"#fff5b8",rim:"#2a0610"},overdrive:{outer:"#ff2442",mid:"#ffb420",core:"#fff5a8",rim:"#2e0812"},spectral:{outer:"#7b4dff",mid:"#14e09e",core:"#e6fff6",rim:"#160d34"},volt:{outer:"#0ea5e9",mid:"#28f2ff",core:"#fffad0",rim:"#07182c"},arcane:{outer:"#6e24f4",mid:"#e84aff",core:"#fff2ff",rim:"#16072c"},gale:{outer:"#0fa880",mid:"#48f2b8",core:"#ecfff8",rim:"#092a22"},plasma:{outer:"#7e3aff",mid:"#1ad8ff",core:"#ecfeff",rim:"#140b34"},parryGold:{outer:"#14bfff",mid:"#ffcb30",core:"#fffbe0",rim:"#140e28"}},xe={flameBar:0,spectralRing:1,kiAura:2,beamClash:3,sealVortex:4,burstFlare:5,celKiFlame:6,brushRibbon:8};class ue{constructor(){if(this.cv=document.createElement("canvas"),this.gl=this.cv.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!this.gl)return;const e=this.gl;this.halfFloat=!!e.getExtension("EXT_color_buffer_float"),this.internalFmt=this.halfFloat?e.RGBA16F:e.RGBA8,this.texType=this.halfFloat?e.HALF_FLOAT:e.UNSIGNED_BYTE;const o=(a,n)=>{const l=e.createShader(a);if(e.shaderSource(l,n),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error("AuraGL shader error: "+e.getShaderInfoLog(l));return l},t=(a,n)=>{const l=e.createProgram();if(e.attachShader(l,o(e.VERTEX_SHADER,a)),e.attachShader(l,o(e.FRAGMENT_SHADER,n)),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))throw new Error("AuraGL link error: "+e.getProgramInfoLog(l));return l};this.pr=t(q,pe),this.prKawase=t(q,ce),this.prComp=t(q,de);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const i=(a,n)=>{const l={};for(const f of n)l[f]=e.getUniformLocation(a,f);return l};this.u=i(this.pr,["uRes","uTime","uDpr","uDark","uMode","uBox","uRad","uLit","uLevel","uHeight","uSpeed","uParam1","uParam2","uParam3","uOuter","uMid","uCore","uRim"]),this.uKawase=i(this.prKawase,["uTex","uTexel","uUvMax","uOff"]),this.uComp=i(this.prComp,["uScene","uB1","uB2","uScMax","uB1Max","uB2Max","uScTexel","uB1Texel","uB2Texel","uDark"]),this.w=0,this.h=0,this.targets=null}_makeTex(e,o){const t=this.gl,s=t.createTexture();return t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,this.internalFmt,e,o,0,t.RGBA,this.texType,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),s}_makeFbo(e){const o=this.gl,t=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,t);const s=[];return e.forEach((i,a)=>{o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+a,o.TEXTURE_2D,i,0),s.push(o.COLOR_ATTACHMENT0+a)}),o.drawBuffers(s),o.bindFramebuffer(o.FRAMEBUFFER,null),t}_ensureTargets(e,o){if(this.w>=e&&this.h>=o&&this.targets)return;const t=this.gl;if(this.targets)for(const r of Object.keys(this.targets)){const w=this.targets[r];w.fbo&&t.deleteFramebuffer(w.fbo),w.tex&&t.deleteTexture(w.tex),w.tex2&&t.deleteTexture(w.tex2)}this.w=Math.max(this.w,e),this.h=Math.max(this.h,o),this.cv.width=this.w,this.cv.height=this.h;const s=this._makeTex(this.w,this.h),i=this._makeTex(this.w,this.h),a=Math.max(4,this.w>>1),n=Math.max(4,this.h>>1),l=Math.max(4,this.w>>2),f=Math.max(4,this.h>>2),b=this._makeTex(a,n),v=this._makeTex(l,f);this.targets={scene:{fbo:this._makeFbo([s,i]),tex:s,tex2:i,w:this.w,h:this.h},b1:{fbo:this._makeFbo([b]),tex:b,w:a,h:n},b2:{fbo:this._makeFbo([v]),tex:v,w:l,h:f}}}renderTo(e,o,t,s,i){const a=this.gl;if(!a)return;this._ensureTargets(o,t);const n=this.targets,l=Math.max(2,o>>1),f=Math.max(2,t>>1),b=Math.max(2,o>>2),v=Math.max(2,t>>2);a.disable(a.BLEND),a.enable(a.SCISSOR_TEST),a.bindFramebuffer(a.FRAMEBUFFER,n.scene.fbo),a.viewport(0,0,o,t),a.scissor(0,0,o,t),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(this.pr);const r=this.u;a.uniform2f(r.uRes,o,t),a.uniform1f(r.uTime,i.time),a.uniform1f(r.uDpr,s),a.uniform1f(r.uDark,i.dark?1:0),a.uniform1i(r.uMode,i.mode),a.uniform4f(r.uBox,i.box.cx,i.box.cy,i.box.hw,i.box.hh),a.uniform1f(r.uRad,i.box.r??12),a.uniform1f(r.uLit,i.lit),a.uniform1f(r.uLevel,i.level),a.uniform1f(r.uHeight,i.height),a.uniform1f(r.uSpeed,i.speed),a.uniform1f(r.uParam1,i.p1??0),a.uniform1f(r.uParam2,i.p2??0),a.uniform1f(r.uParam3,i.p3??0),a.uniform3fv(r.uOuter,i.pal.outer),a.uniform3fv(r.uMid,i.pal.mid),a.uniform3fv(r.uCore,i.pal.core),a.uniform3fv(r.uRim,i.pal.rim),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,n.b1.fbo),a.viewport(0,0,l,f),a.scissor(0,0,l,f),a.useProgram(this.prKawase),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.scene.tex2),a.uniform1i(this.uKawase.uTex,0),a.uniform2f(this.uKawase.uTexel,1/n.scene.w,1/n.scene.h),a.uniform2f(this.uKawase.uUvMax,o/n.scene.w,t/n.scene.h),a.uniform1f(this.uKawase.uOff,1.35),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,n.b2.fbo),a.viewport(0,0,b,v),a.scissor(0,0,b,v),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.b1.tex),a.uniform2f(this.uKawase.uTexel,1/n.b1.w,1/n.b1.h),a.uniform2f(this.uKawase.uUvMax,l/n.b1.w,f/n.b1.h),a.uniform1f(this.uKawase.uOff,1.95),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,o,t),a.scissor(0,0,o,t),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(this.prComp),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.scene.tex),a.uniform1i(this.uComp.uScene,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.b1.tex),a.uniform1i(this.uComp.uB1,1),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.b2.tex),a.uniform1i(this.uComp.uB2,2),a.uniform2f(this.uComp.uScMax,o/n.scene.w,t/n.scene.h),a.uniform2f(this.uComp.uB1Max,l/n.b1.w,f/n.b1.h),a.uniform2f(this.uComp.uB2Max,b/n.b2.w,v/n.b2.h),a.uniform2f(this.uComp.uScTexel,1/n.scene.w,1/n.scene.h),a.uniform2f(this.uComp.uB1Texel,1/n.b1.w,1/n.b1.h),a.uniform2f(this.uComp.uB2Texel,1/n.b2.w,1/n.b2.h),a.uniform1f(this.uComp.uDark,i.dark?1:0),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.SCISSOR_TEST),e.clearRect(0,0,o,t),e.drawImage(this.cv,0,this.h-t,o,t,0,0,o,t)}}let me=null;const be=()=>me||=new ue;class ge{constructor(e,{mode:o="flameBar",palette:t="solar",height:s=34,speed:i=1.15,z:a=1,quality:n=1}={}){this.cv=document.createElement("canvas"),Object.assign(this.cv.style,{position:"absolute",pointerEvents:"none",zIndex:String(a),opacity:"0"}),e.appendChild(this.cv),this.ctx=this.cv.getContext("2d"),this.mode=typeof o=="number"?o:xe[o],this.height=s,this.speed=i,this.quality=n,this.setPalette(t),this.x=0,this.y=0,this.w=0,this.h=0,this.box=null,this.lit=0,this.target=0,this.level=1,this.p1=0,this.p2=0,this.p3=0,this.visible=!0,this.dirty=!1,this.t0=performance.now(),this.stepped=!1,this.dark=!1,typeof IntersectionObserver<"u"&&new IntersectionObserver(l=>{this.visible=l[0]?.isIntersecting??!0},{rootMargin:"80px"}).observe(this.cv)}setPalette(e){const o=typeof e=="string"?he[e]:e;this.pal={outer:G(o.outer),mid:G(o.mid),core:G(o.core),rim:G(o.rim)}}place(e,o,t,s,i){this.x=e,this.y=o,this.w=t,this.h=s,this.box=i,Object.assign(this.cv.style,{left:e+"px",top:o+"px",width:t+"px",height:s+"px"})}set on(e){this.target=e?1:0}snap(e){this.lit=this.target=e}render(e,o){if(!this.box||this.w<2||this.h<2)return;const t=Math.min(1,o*10.5);if(this.lit+=(this.target-this.lit)*t,this.lit<.008&&this.target===0){this.lit=0,this.dirty&&(this.cv.style.opacity="0",this.ctx.clearRect(0,0,this.cv.width,this.cv.height),this.dirty=!1);return}if(!this.visible)return;this.cv.style.opacity="1",this.dirty=!0;const s=be(),i=Math.min(2,(window.devicePixelRatio||1)*this.quality),a=Math.max(2,Math.round(this.w*i)),n=Math.max(2,Math.round(this.h*i));(this.cv.width!==a||this.cv.height!==n)&&(this.cv.width=a,this.cv.height=n);let l=(e-this.t0)/1e3;this.stepped&&(l=Math.floor(l*12)/12),s.renderTo(this.ctx,a,n,i,{time:l,dark:this.dark,mode:this.mode,box:this.box,lit:Math.min(1,this.lit),level:this.level,height:this.height,speed:this.speed,p1:this.p1,p2:this.p2,p3:this.p3,pal:this.pal})}}const ae=new Set;let $=performance.now(),Z=!1;function re(A){const e=Math.min(.05,Math.max(.001,(A-$)/1e3));$=A;for(const o of ae)o.render(A,e);requestAnimationFrame(re)}function ve(A){return ae.add(A),Z||(Z=!0,$=performance.now(),requestAnimationFrame(re)),A}const C=(A,e)=>A+Math.random()*(e-A),_=(A,e,o)=>Math.max(e,Math.min(o,A));function V(A,e,o,t,s,i=0){A.save(),A.translate(e,o),A.rotate(i),A.beginPath(),A.moveTo(0,-t),A.quadraticCurveTo(0,0,s,0),A.quadraticCurveTo(0,0,0,t),A.quadraticCurveTo(0,0,-s,0),A.quadraticCurveTo(0,0,0,-t),A.closePath(),A.restore()}function J(A,e,o,t,s=.24,i=5){const a=Math.hypot(o-A,t-e)||1,n=[];let l=0;function f(v,r,w,h,c,y,u,p){if(y<=0){u.push([w,h]);return}const m=w-v,T=h-r,d=Math.hypot(m,T)||1,R=-T/d,k=m/d,E=(Math.random()-.5)*c,x=.42+Math.random()*.16,g=v+m*x+R*E,S=r+T*x+k*E;if(f(v,r,g,S,c*.54,y-1,u,p),p<2&&y>=2&&l<i&&Math.random()<(p===0?.34:.22)){l++;const B=Math.atan2(h-r,w-v)+(Math.random()<.5?-1:1)*C(.32,.88),D=d*C(.55,1.05)*(p===0?.85:.65),P=g+Math.cos(B)*D,z=S+Math.sin(B)*D,F=[[g,S]];f(g,S,P,z,c*.58,Math.max(2,y-1),F,p+1),n.push({pts:F,level:p+1})}f(g,S,w,h,c*.54,y-1,u,p)}const b=[[A,e]];return f(A,e,o,t,a*s*1.15,5,b,0),[{pts:b,level:0},...n]}const se=new Set;let Q=!1;function ie(A){for(const e of se)e.frame(A);requestAnimationFrame(ie)}class we{constructor(e,{z:o=6,bleed:t=0}={}){this.host=e,this.bleed=t,this.cv=document.createElement("canvas"),Object.assign(this.cv.style,{position:"absolute",left:-t+"px",top:-t+"px",pointerEvents:"none",zIndex:String(o)}),e.appendChild(this.cv),this.ctx=this.cv.getContext("2d"),this.items=[],this.persistent=[],this.stepped=!1,this.dark=!1,this.dirty=!1,this.visible=!0,typeof IntersectionObserver<"u"&&new IntersectionObserver(s=>{this.visible=s[0]?.isIntersecting??!0},{rootMargin:"120px"}).observe(this.cv),se.add(this),Q||(Q=!0,requestAnimationFrame(ie))}size(){const e=this.host.clientWidth+this.bleed*2,o=this.host.clientHeight+this.bleed*2,t=Math.min(2,window.devicePixelRatio||1),s=Math.max(2,Math.round(e*t)),i=Math.max(2,Math.round(o*t));(this.cv.width!==s||this.cv.height!==i)&&(this.cv.width=s,this.cv.height=i,this.cv.style.width=e+"px",this.cv.style.height=o+"px"),this.ctx.setTransform(t,0,0,t,this.bleed*t,this.bleed*t)}add(e){return e.t0=performance.now()+(e.delay||0),this.items.push(e),e}addPersistent(e){return this.persistent.push(e),()=>{const o=this.persistent.indexOf(e);o>=0&&this.persistent.splice(o,1)}}clear(){this.items.length=0,this.dirty=!0}frame(e){if(!(this.items.length>0||this.persistent.length>0)){this.dirty&&(this.size(),this.ctx.clearRect(-this.bleed,-this.bleed,this.host.clientWidth+this.bleed*2,this.host.clientHeight+this.bleed*2),this.dirty=!1);return}if(!this.visible&&this.items.length===0)return;this.size(),this.dirty=!0;const t=this.ctx;t.clearRect(-this.bleed,-this.bleed,this.host.clientWidth+this.bleed*2,this.host.clientHeight+this.bleed*2);const s=this.stepped?Math.floor(e/83.33)*83.33:e;for(const i of this.persistent)i(t,s,this.dark);this.items=this.items.filter(i=>{const a=(s-i.t0)/i.dur;return a>=1?(i.onDone&&!i._done&&(i._done=!0,i.onDone()),!1):(a>=0&&(t.save(),i.draw(t,_(a,0,1),s,this.dark),t.restore()),!0)})}bolt(e,o,t,s,{dur:i=270,width:a=2.6,jag:n=.22,coreColor:l="#ffffff",midColor:f="#66e4ff",outerColor:b="#2542e8",outerColorDark:v="#3a86ff",anchorFlare:r=!0,taper:w="both",delay:h=0}={}){let c=J(e,o,t,s,n,5),y=0;const u=p=>p<.14?1:p<.25?.28:p<.4?.96:p<.56?.42:p<.66?.78:Math.max(0,(1-(p-.66)/.34)*.72);return this.add({dur:i,delay:h,draw(p,m,T,d){T-y>72&&m>.22&&m<.72&&Math.random()<.65&&(c=J(e,o,t,s,n*1.08,4),y=T);const R=u(m);if(R<=.01)return;p.lineCap="round",p.lineJoin="round";const k=(E,x,g,S="source-over")=>{p.save(),p.globalCompositeOperation=S,p.strokeStyle=E;for(const{pts:L,level:B}of c){const D=L.length-1,P=B===0?1:B===1?.52:.3;for(let z=0;z<D;z++){const F=(z+.5)/D;let O=1;B>0||w==="tip"?O=Math.max(.18,1-F*.85):w==="both"&&(O=.58+.52*Math.sin(F*Math.PI));const I=Math.max(.45,a*P*O*x);p.globalAlpha=_(R*g*(B===0?1:.82),0,1),p.lineWidth=I,p.beginPath(),p.moveTo(L[z][0],L[z][1]),p.lineTo(L[z+1][0],L[z+1][1]),p.stroke()}}p.restore()};if(d?(k(v,4.6,.17,"lighter"),k(f,2,.56,"lighter"),k(l,.72,1,"lighter")):(k(b,3.6,.11,"source-over"),k(b,1.65,.72,"source-over"),k(f,1.05,.94,"source-over"),k(l,.48,1,"source-over")),r&&m<.65){const E=(1-m/.65)*R,x=[[e,o],[t,s]];for(const[g,S]of x)p.save(),p.globalCompositeOperation=d?"lighter":"source-over",p.globalAlpha=E*.65,p.fillStyle=d?f:b,V(p,g,S,9*E+3,2.2*E+.8,.2),p.fill(),p.globalAlpha=E,p.fillStyle="#ffffff",V(p,g,S,5.5*E+2,1.3*E+.5,.2),p.fill(),p.restore()}}})}slash(e,o,t,s,{dur:i=280,bend:a=-28,width:n=16,color:l="#e8194a",midColor:f="#ffbe2e",coreColor:b="#ffffff",inkColor:v="#2a0918",delay:r=0}={}){const w=(e+t)/2,h=(o+s)/2,c=t-e,y=s-o,u=Math.hypot(c,y)||1,p=-y/u,m=c/u,T=w+p*a,d=h+m*a,R=x=>{const g=1-x;return[g*g*e+2*g*x*T+x*x*t,g*g*o+2*g*x*d+x*x*s]},k=x=>{const g=2*(1-x)*(T-e)+2*x*(t-T),S=2*(1-x)*(d-o)+2*x*(s-d),L=Math.hypot(g,S)||1;return[-S/L,g/L]},E=(x,g,S,L,B)=>{const P=[],z=[];for(let F=0;F<=18;F++){const O=F/18,I=g+(S-g)*O,[X,Y]=R(I),[K,j]=k(I),fe=Math.pow(Math.sin(O*Math.PI),.72)*(.65+.55*O),N=L*fe*.5;P.push([X+K*N,Y+j*N]),z.push([X-K*N,Y-j*N])}x.beginPath(),x.moveTo(P[0][0],P[0][1]);for(let F=1;F<P.length;F++)x.lineTo(P[F][0],P[F][1]);for(let F=z.length-1;F>=0;F--)x.lineTo(z[F][0],z[F][1]);x.closePath(),x.fillStyle=B,x.fill()};return this.add({dur:i,delay:r,draw(x,g,S,L){const B=_(Math.pow(g*1.45,.55),0,1),D=_((g-.16)/.84,0,1),P=g<.6?1:1-(g-.6)/.4;if(B-D<.02)return;const z=n*(1-g*.45);x.save(),L?(x.globalCompositeOperation="lighter",x.globalAlpha=P*.35,E(x,D,B,z*2.1,l)):(x.globalAlpha=P*.25,E(x,D,B,z*1.75,l),x.globalAlpha=P*.75,E(x,D,B,z*1.15,v)),x.globalAlpha=P*.96,E(x,D,B,z,l),x.globalAlpha=P,E(x,D,B,z*.62,f),E(x,D,B,z*.32,b),x.restore()}})}hexShatter(e,o,t=34,{dur:s=580,delay:i=0}={}){const a=[];for(let f=0;f<14;f++){const b=f/14*Math.PI*2+C(-.1,.1),v=b+C(.28,.56),r=C(.15,.48)*t,w=C(.75,1.12)*t,h=(b+v)/2,c=(r+w)*.5,y=Math.cos(h)*c,u=Math.sin(h)*c,p=[[Math.cos(b)*r-y,Math.sin(b)*r-u],[Math.cos(b)*w-y,Math.sin(b)*w-u],[Math.cos(v)*w-y,Math.sin(v)*w-u],[Math.cos(v)*r-y,Math.sin(v)*r-u]];a.push({px0:y,py0:u,poly:p,vx:Math.cos(h)*C(110,235),vy:Math.sin(h)*C(110,235)-C(20,65),rotSpd:C(-11,11),flipSpd:C(5,13),tint:f%3===0?"#a8f8ff":f%3===1?"#3ee0ff":"#c4a8ff"})}const l=[...Array(7)].map((f,b)=>{const v=b/7*Math.PI*2+C(-.2,.2),r=[[0,0]];let w=0;for(let h=1;h<=3;h++){w=h/3*t;const c=v+C(-.22,.22);r.push([Math.cos(c)*w,Math.sin(c)*w])}return r});return this.add({dur:s,delay:i,draw(f,b,v,r){if(b<.24){const u=b/.24;f.save(),f.translate(e,o),f.beginPath();for(let p=0;p<6;p++){const m=p/6*Math.PI*2-Math.PI/6,T=Math.cos(m)*t*(.94+.1*u),d=Math.sin(m)*t*(.94+.1*u);p===0?f.moveTo(T,d):f.lineTo(T,d)}f.closePath(),f.fillStyle=r?"rgba(56, 224, 255, 0.24)":"rgba(32, 190, 240, 0.22)",f.fill(),f.strokeStyle=r?"#7ef4ff":"#1680c8",f.lineWidth=2.6,f.stroke(),f.strokeStyle="#ffffff",f.lineWidth=2.2;for(const p of l){f.beginPath(),f.moveTo(p[0][0],p[0][1]);for(let m=1;m<p.length;m++)f.lineTo(p[m][0]*(.4+.65*u),p[m][1]*(.4+.65*u));f.stroke()}f.restore();return}const w=(b-.24)/.76,h=w*(s*.76)/1e3,c=w<.55?1:1-(w-.55)/.45,y=(1-Math.exp(-h*3.8))/3.8;for(const u of a){const p=e+u.px0+u.vx*y,m=o+u.py0+u.vy*y+220*h*h,T=u.rotSpd*h,d=.28+.72*Math.abs(Math.cos(u.flipSpd*h));f.save(),f.translate(p,m),f.rotate(T),f.scale(1,d),f.globalAlpha=c*.92,f.beginPath(),f.moveTo(u.poly[0][0],u.poly[0][1]);for(let R=1;R<u.poly.length;R++)f.lineTo(u.poly[R][0],u.poly[R][1]);f.closePath(),f.fillStyle=u.tint,f.fill(),f.strokeStyle=r?"#ffffff":"#1b3b72",f.lineWidth=1.4,f.stroke(),f.restore()}}})}impactFrame(e,o,{rMax:t=136,spikes:s=28,dur:i=480,colors:a=["#24f0ff","#a84dff","#ffca2c","#ffffff"],delay:n=0}={}){const l=[...Array(s)].map((r,w)=>({a:w/s*Math.PI*2+C(-.08,.08),len:C(.56,1.06),w:C(.028,.074),col:a[w%a.length]})),f=[...Array(56)].map((r,w)=>({a:w/56*Math.PI*2+C(-.025,.025),inR:C(.32,.62),w:C(.01,.036)})),b=[...Array(4)].map((r,w)=>{const h=w*(Math.PI*.5)+C(-.35,.35),c=[];for(let y=0;y<=6;y++){const u=y/6,p=h+(y>0&&y<6?C(-.22,.22):0);c.push({a:p,r:u*.96})}return c}),v=[...Array(14)].map(()=>({a:C(0,Math.PI*2),dist0:C(.28,.62),dist1:C(.88,1.28),sz:C(2.2,5.2),col:a[Math.floor(C(0,a.length))]}));return this.add({dur:i,delay:n,draw(r,w,h,c){const y=a[0]||"#24f0ff",u=a[1]||"#a84dff";if(a[2],w<.24){const k=w<.12,E=.84+.2*(w/.24),x=t*E;r.save(),r.translate(e,o),r.beginPath(),r.arc(0,0,x,0,Math.PI*2),r.clip(),r.fillStyle=k?"#ffffff":"#0b0a14",r.fillRect(-x,-x,x*2,x*2),r.fillStyle=k?"#090812":"#ffffff";for(const g of f){const S=x*g.inR;r.beginPath(),r.moveTo(Math.cos(g.a-g.w)*(x*1.05),Math.sin(g.a-g.w)*(x*1.05)),r.lineTo(Math.cos(g.a)*S,Math.sin(g.a)*S),r.lineTo(Math.cos(g.a+g.w)*(x*1.05),Math.sin(g.a+g.w)*(x*1.05)),r.closePath(),r.fill()}r.beginPath();for(let g=0;g<s;g++){const S=l[g],L=x*S.len*.88,B=x*(g%2===0?.24:.34),D=S.a+Math.PI/s,P=Math.cos(S.a)*L,z=Math.sin(S.a)*L,F=Math.cos(D)*B,O=Math.sin(D)*B;g===0?r.moveTo(P,z):r.lineTo(P,z),r.lineTo(F,O)}r.closePath(),r.fillStyle=k?"#090812":"#ffffff",r.fill(),r.beginPath(),r.arc(0,0,x*(k?.28:.22),0,Math.PI*2),r.fillStyle=k?"#ffffff":"#090812",r.fill(),r.save(),r.strokeStyle=y,r.lineWidth=6.5,r.shadowColor=y,r.shadowBlur=22,r.beginPath(),r.arc(0,0,x*.62,0,Math.PI*2),r.stroke(),r.strokeStyle="#ffffff",r.lineWidth=2,r.stroke(),r.restore(),r.save(),r.strokeStyle="#ffffff",r.shadowColor=y,r.shadowBlur=12,r.lineWidth=2.6,r.lineJoin="miter";for(const g of b){r.beginPath();for(let S=0;S<g.length;S++){const L=Math.cos(g[S].a)*x*g[S].r,B=Math.sin(g[S].a)*x*g[S].r;S===0?r.moveTo(L,B):r.lineTo(L,B)}r.stroke()}r.restore(),r.restore();return}const p=(w-.24)/.76,m=1-Math.pow(1-p,3),T=Math.pow(1-p,1.25),d=t*(.44+.72*m);if(r.save(),r.translate(e,o),T>.08){r.save(),r.beginPath(),r.arc(0,0,d,0,Math.PI*2),r.clip();const k=r.createRadialGradient(0,0,d*.52,0,0,d);k.addColorStop(0,"rgba(255,255,255,0)"),k.addColorStop(.76,c?"rgba(255,255,255,0.03)":"rgba(20,16,38,0.02)"),k.addColorStop(.94,y),k.addColorStop(1,"rgba(255,255,255,0)"),r.globalAlpha=T*(c?.24:.14),r.fillStyle=k,r.fillRect(-d,-d,d*2,d*2),r.strokeStyle=c?"rgba(180, 232, 255, 0.22)":"rgba(40, 32, 68, 0.12)",r.lineWidth=1,r.globalAlpha=T*(1-p*.5);const E=Math.max(18,d*.26);for(let g=-d;g<=d;g+=E){const S=g/d*d*.22*(1-p*.4);r.beginPath(),r.moveTo(-d,g),r.quadraticCurveTo(0,g+S,d,g),r.stroke(),r.beginPath(),r.moveTo(g,-d),r.quadraticCurveTo(g+S,0,g,d),r.stroke()}r.save(),r.rotate(-.62);const x=r.createLinearGradient(-d,0,d,0);x.addColorStop(0,"rgba(255,255,255,0)"),x.addColorStop(.5,c?"rgba(220,235,255,0.28)":"rgba(60,55,88,0.14)"),x.addColorStop(1,"rgba(255,255,255,0)"),r.globalAlpha=T*.65,r.fillStyle=x,r.beginPath(),r.ellipse(d*.15*p,-d*.08,d*.85,11*(1-p*.4),0,0,Math.PI*2),r.fill(),r.restore(),r.restore()}c&&(r.globalCompositeOperation="lighter");const R=Math.max(1.2,7.5-5.5*p);if(r.globalAlpha=T*(c?.72:.48),r.strokeStyle=u,r.lineWidth=R*.85,r.beginPath(),r.arc(2.4*(1-p*.5),1.6*(1-p*.5),Math.max(2,d-2.2),0,Math.PI*2),r.stroke(),r.globalAlpha=T*(c?.92:.72),r.strokeStyle=y,r.lineWidth=R,c&&(r.shadowColor=y,r.shadowBlur=14),r.beginPath(),r.arc(0,0,d,0,Math.PI*2),r.stroke(),r.shadowBlur=0,r.globalAlpha=T*.88,r.strokeStyle="#ffffff",r.lineWidth=Math.max(1,R*.36),r.beginPath(),r.arc(0,0,d-.5,-Math.PI*.82,-Math.PI*.24),r.stroke(),r.beginPath(),r.arc(0,0,d-.5,Math.PI*.16,Math.PI*.64),r.stroke(),p<.55){const k=p/.55;for(let E=0;E<l.length;E+=2){const x=l[E],g=t*(.22+.48*k),S=t*x.len*(.68+.38*k),L=x.w*(1-k*.75);r.globalAlpha=(1-k)*.68,r.beginPath(),r.moveTo(Math.cos(x.a-L)*g,Math.sin(x.a-L)*g),r.lineTo(Math.cos(x.a)*S,Math.sin(x.a)*S),r.lineTo(Math.cos(x.a+L)*g,Math.sin(x.a+L)*g),r.closePath(),r.fillStyle=x.col,r.fill()}}for(const k of v){const E=t*(k.dist0+(k.dist1-k.dist0)*m),x=Math.cos(k.a)*E,g=Math.sin(k.a)*E-p*14;r.save(),r.translate(x,g),r.rotate(k.a),r.globalAlpha=T*.92,r.fillStyle=k.col,r.beginPath(),r.ellipse(0,0,k.sz*1.45,k.sz*.58,0,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.ellipse(0,0,k.sz*.65,k.sz*.25,0,0,Math.PI*2),r.fill(),r.restore()}r.restore()}})}compressRings(e,o,{hw:t=74,hh:s=26,dur:i=360,pri:a="#24f0ff",sec:n="#a84dff",delay:l=0}={}){return this.add({dur:i,delay:l,draw(f,b,v,r){const w=1-Math.pow(b,1.5),h=Math.sin(b*Math.PI)*(r?.82:.62);if(!(h<=.01)){f.save(),f.translate(e,o),r&&(f.globalCompositeOperation="lighter");for(let c=0;c<3;c++){const y=(12+c*16)*(.28+.72*w),u=t+y,p=s+y*.85;f.globalAlpha=h*(1-c*.25),f.strokeStyle=c%2===0?a:n,f.lineWidth=Math.max(1.1,2.4-c*.5),f.beginPath(),f.ellipse(0,0,u,p,0,Math.PI*.64,Math.PI*1.36),f.stroke(),f.beginPath(),f.ellipse(0,0,u,p,0,-Math.PI*.36,Math.PI*.36),f.stroke()}f.restore()}}})}ring(e,o,{r0:t=12,r1:s=96,dur:i=380,color:a="#ffbe2e",outerColor:n="#e8194a",width:l=8,aspect:f=1,tilt:b=0,delay:v=0}={}){return this.add({dur:i,delay:v,draw(r,w,h,c){const y=1-Math.pow(1-w,3),u=t+(s-t)*y,p=Math.max(.8,l*(1-w*.88)),m=1-w*w;r.save(),r.translate(e,o),r.rotate(b),r.scale(1,f),c&&(r.globalCompositeOperation="lighter"),r.beginPath(),r.arc(0,0,u,0,Math.PI*2);const T=c?1:.68;r.strokeStyle=n,r.globalAlpha=m*(c?.34:.2),r.lineWidth=p*2.4*T,r.stroke(),r.strokeStyle=a,r.globalAlpha=m*(c?.94:.85),r.lineWidth=p*1.05*T,r.stroke(),r.strokeStyle="#ffffff",r.globalAlpha=m,r.lineWidth=Math.max(.8,p*.36*T),r.stroke(),r.restore()}})}sparks(e,o,{n:t=16,speed:s=240,dur:i=520,colors:a=["#ffbe2e","#ff2855","#34d8ff","#ffffff"],dir:n=0,spread:l=Math.PI*2,size:f=4.5,gravity:b=190,debris:v=!1,delay:r=0}={}){const w=[...Array(t)].map((h,c)=>{const y=n+C(-l/2,l/2),u=s*C(.38,1.15);return{vx:Math.cos(y)*u,vy:Math.sin(y)*u,col:a[c%a.length],sz:f*C(.65,1.35),rot:C(0,Math.PI*2),rotV:C(-10,10),isCube:v&&c%3===0}});return this.add({dur:i,delay:r,draw(h,c,y,u){const p=c*i/1e3,m=3.4,T=(1-Math.exp(-p*m))/m,d=Math.exp(-p*m),R=c<.55?1:1-(c-.55)/.45;h.save();for(const k of w){const E=e+k.vx*T,x=o+k.vy*T+.5*b*p*p;if(k.isCube){const P=k.sz*1.45*(1-c*.55);h.save(),h.translate(E,x),h.rotate(k.rot+k.rotV*p),h.globalAlpha=R,h.fillStyle=u?"#2a3048":"#262033",h.fillRect(-P*.5,-P*.5,P,P*.72),h.fillStyle=k.col,h.fillRect(-P*.5,-P*.5,P,P*.26),h.restore();continue}const g=k.vx*d,S=k.vy*d+b*p,L=.042,B=E-g*L,D=x-S*L;h.save(),u&&(h.globalCompositeOperation="lighter"),h.lineCap="round",h.strokeStyle=k.col,h.globalAlpha=R*(u?.5:.4),h.lineWidth=k.sz*1.65*(1-c*.5),h.beginPath(),h.moveTo(B,D),h.lineTo(E,x),h.stroke(),h.globalAlpha=R*.95,h.lineWidth=k.sz*.85*(1-c*.5),h.stroke(),h.strokeStyle="#ffffff",h.globalAlpha=R,h.lineWidth=Math.max(.8,k.sz*.38*(1-c*.5)),h.beginPath(),h.moveTo((B+E)*.5,(D+x)*.5),h.lineTo(E,x),h.stroke(),h.restore()}h.restore()}})}smoke(e,o,{n:t=8,dur:s=760,r:i=14,spread:a=24,rise:n=44,tint:l="cool",delay:f=0}={}){const b=[...Array(t)].map((v,r)=>{const w=r/t*Math.PI*2+C(-.35,.35);return{ox:Math.cos(w)*C(.25,1)*a,oy:Math.sin(w)*C(.2,.8)*a*.6,vx:Math.cos(w)*C(18,52),vy:-C(n*.55,n*1.25),r:i*C(.75,1.38),phase:C(0,6.28)}});return this.add({dur:s,delay:f,draw(v,r,w,h){const c=r*s/1e3,y=r<.28?.45+r/.28*.72:1.17+(r-.28)*.32,u=r<.32?r/.32:Math.pow(1-(r-.32)/.68,1.35);for(const p of b){const m=e+p.ox+p.vx*c*.75+Math.sin(c*4+p.phase)*3,T=o+p.oy+p.vy*c,d=p.r*y,R=v.createRadialGradient(m-d*.25,T-d*.28,d*.08,m,T,d);if(h){const k=l==="spectral"?`rgba(180, 245, 225, ${.55*u})`:`rgba(210, 206, 232, ${.52*u})`,E=l==="spectral"?`rgba(92, 74, 155, ${.28*u})`:`rgba(108, 102, 134, ${.26*u})`;R.addColorStop(0,k),R.addColorStop(.62,E),R.addColorStop(1,"rgba(80, 76, 110, 0)")}else{const k=l==="spectral"?`rgba(145, 210, 194, ${.65*u})`:`rgba(220, 214, 228, ${.72*u})`,E=l==="spectral"?`rgba(96, 84, 136, ${.42*u})`:`rgba(132, 124, 148, ${.42*u})`;R.addColorStop(0,k),R.addColorStop(.65,E),R.addColorStop(1,"rgba(120, 112, 138, 0)")}v.fillStyle=R,v.beginPath(),v.arc(m,T,d,0,Math.PI*2),v.fill()}}})}homingBolt(e,o,t,s,{dur:i=300,bend:a=55,color:n="#ff2454",midColor:l="#ffbe2e",onHit:f=null,delay:b=0}={}){const v=t-e,r=s-o,w=Math.hypot(v,r)||1,h=-r/w,c=v/w,y=e+v*.28+h*a,u=o+r*.28+c*a,p=e+v*.72+h*(a*.55),m=o+r*.72+c*(a*.55),T=d=>{const R=1-d;return[R*R*R*e+3*R*R*d*y+3*R*d*d*p+d*d*d*t,R*R*R*o+3*R*R*d*u+3*R*d*d*m+d*d*d*s]};return this.add({dur:i,delay:b,onDone:f,draw(d,R,k,E){const x=_(Math.pow(R,.78),0,1),g=_(x-.44,0,1),S=16;d.save(),E&&(d.globalCompositeOperation="lighter"),d.lineCap="round";for(let D=0;D<S;D++){const P=g+(x-g)*D/S,z=g+(x-g)*(D+1)/S,F=T(P),O=T(z),I=(D+1)/S;d.strokeStyle=n,d.globalAlpha=I*(E?.55:.42),d.lineWidth=I*12,d.beginPath(),d.moveTo(F[0],F[1]),d.lineTo(O[0],O[1]),d.stroke(),d.strokeStyle=l,d.globalAlpha=I*.95,d.lineWidth=I*5.5,d.stroke(),d.strokeStyle="#ffffff",d.globalAlpha=I,d.lineWidth=Math.max(1,I*2.4),d.stroke()}const[L,B]=T(x);d.fillStyle="#ffffff",d.globalAlpha=1,V(d,L,B,11,3.4,x*4),d.fill(),d.restore()}})}speedLines(e,o,t,s,{n:i=9,spreadY:a=22,dur:n=240,color:l="#24d8ff",delay:f=0}={}){const b=[...Array(i)].map(()=>({oy:C(-a,a),s0:C(0,.25),s1:C(.75,1.08),w:C(1.2,2.8)}));return this.add({dur:n,delay:f,draw(v,r,w,h){const c=1-r;v.save(),h&&(v.globalCompositeOperation="lighter");for(const y of b){const u=y.s0+(y.s1-y.s0)*_(r*.9,0,1),p=_(y.s1+r*.15,0,1.15),m=e+(t-e)*u,T=o+(s-o)*u+y.oy,d=e+(t-e)*p,R=o+(s-o)*p+y.oy,k=v.createLinearGradient(m,T,d,R);k.addColorStop(0,"rgba(36, 216, 255, 0)"),k.addColorStop(.6,l),k.addColorStop(1,"#ffffff"),v.strokeStyle=k,v.globalAlpha=c*(h?.95:.85),v.lineWidth=y.w*(1-r*.4),v.beginPath(),v.moveTo(m,T),v.lineTo(d,R),v.stroke()}v.restore()}})}glint(e,o,{r:t=24,dur:s=240,color:i="#ffbe2e",rot:a=.25,delay:n=0}={}){return this.add({dur:s,delay:n,draw(l,f,b,v){const r=f<.35?f/.35:1-(f-.35)/.65;l.save(),v&&(l.globalCompositeOperation="lighter"),l.globalAlpha=r*.85,l.fillStyle=i,V(l,e,o,t*r*1.25,t*.22*r,a+f*.35),l.fill(),l.globalAlpha=r,l.fillStyle="#ffffff",V(l,e,o,t*r*.85,t*.12*r,a+f*.35),l.fill(),l.restore()}})}drawPentagram(e,o,t,s,i,a,n){if(i<=.01)return;const l=_(i,0,1);e.save(),e.translate(o,t),n&&(e.globalCompositeOperation="lighter");const f=n?"#7c3aed":"#4a26d4",b=n?"#c084fc":"#8b3dff",v="#eefaff",r=(y,u)=>{e.lineCap="round",e.lineJoin="round",e.strokeStyle=f,e.globalAlpha=(n?.32:.24)*Math.min(1,l*2.2),e.lineWidth=u*4.2,e.beginPath(),y(),e.stroke(),e.strokeStyle=b,e.globalAlpha=.88*Math.min(1,l*2),e.lineWidth=u*1.7,e.beginPath(),y(),e.stroke(),e.strokeStyle=v,e.globalAlpha=.96*Math.min(1,l*2),e.lineWidth=Math.max(1,u*.68),e.beginPath(),y(),e.stroke()},w=Math.PI*2*_(l*1.25,0,1),h=a*(.45+l*.9);if(r(()=>{e.arc(0,0,s,-Math.PI/2+h*.35,-Math.PI/2+h*.35+w)},2.4),l>.12){const y=Math.PI*2*_((l-.12)*1.3,0,1);r(()=>{e.arc(0,0,s*.86,Math.PI/2-h*.5,Math.PI/2-h*.5+y)},1.5)}if(l>.22){const u=Math.floor(24*_((l-.22)/.68,0,1));e.save(),e.rotate(h*.25),r(()=>{for(let p=0;p<u;p++){const m=p/24*Math.PI*2,T=s*(p%4===0?.82:.87),d=s*(p%4===0?1.03:.98);e.moveTo(Math.cos(m)*T,Math.sin(m)*T),e.lineTo(Math.cos(m)*d,Math.sin(m)*d)}},1.2),e.restore()}const c=_((l-.15)/.8,0,1);if(c>0){const y=[0,2,4,1,3,0],u=[...Array(5)].map((T,d)=>{const R=-Math.PI/2+d*Math.PI*2/5+h*.15;return[Math.cos(R)*s*.84,Math.sin(R)*s*.84]}),p=5,m=c*p;r(()=>{for(let T=0;T<p;T++){const d=_(m-T,0,1);if(d<=0)break;const R=u[y[T]],k=u[y[T+1]];e.moveTo(R[0],R[1]),e.lineTo(R[0]+(k[0]-R[0])*d,R[1]+(k[1]-R[1])*d)}},2.6);for(let T=0;T<5;T++)if(m>=T+.25){const[d,R]=u[y[T]];e.save(),e.globalAlpha=.95,e.fillStyle="#ffffff",V(e,d,R,9+l*6,2.5+l*1.5,a*2),e.fill(),e.restore()}}e.restore()}drawCrater(e,o,t,s,i,a){if(i<=.01)return;e.save(),e.translate(o,t),e.globalAlpha=i;const n=e.createRadialGradient(0,0,s*.35,0,0,s*1.12);a?(n.addColorStop(0,"rgba(6, 5, 14, 0.8)"),n.addColorStop(.58,"rgba(34, 26, 62, 0.42)"),n.addColorStop(1,"rgba(18, 14, 34, 0)")):(n.addColorStop(0,"rgba(36, 28, 48, 0.32)"),n.addColorStop(.55,"rgba(72, 62, 86, 0.16)"),n.addColorStop(1,"rgba(72, 62, 86, 0)")),e.fillStyle=n,e.beginPath(),e.arc(0,0,s*1.12,0,Math.PI*2),e.fill();const l=[{a:.18,len:1.02,w:5,kinks:[.06,-.09,.07,-.04],fork:.42},{a:.92,len:.88,w:4.2,kinks:[-.08,.11,-.05,.03],fork:-.48},{a:1.62,len:1.08,w:5.4,kinks:[.09,-.07,.08,-.06],fork:.38},{a:2.38,len:.82,w:3.8,kinks:[-.07,-.05,.1,-.03],fork:0},{a:3.04,len:1.04,w:4.8,kinks:[.05,.09,-.1,.05],fork:-.4},{a:3.82,len:.9,w:4.2,kinks:[-.09,.06,-.08,.04],fork:.46},{a:4.62,len:1,w:5,kinks:[.08,-.1,.06,-.05],fork:-.44},{a:5.42,len:.86,w:3.6,kinks:[-.06,.08,-.04,.03],fork:0}],f=a?"#7e76a8":"#241c30",b=a?"rgba(180,170,230,0.35)":"rgba(255,250,242,0.55)";for(const r of l){const w=s*.46,h=s*r.len*.68,c=[[Math.cos(r.a)*w,Math.sin(r.a)*w]];let y=r.a;for(let m=0;m<r.kinks.length;m++){y+=r.kinks[m];const T=w+h*(m+1)/r.kinks.length;c.push([Math.cos(y)*T,Math.sin(y)*T])}const u=[],p=[];for(let m=0;m<c.length;m++){const T=m/(c.length-1),d=r.w*Math.pow(1-T,1.35)*.5,R=c[m],k=c[Math.min(c.length-1,m+1)],E=c[Math.max(0,m-1)],x=k[0]-E[0],g=k[1]-E[1],S=Math.hypot(x,g)||1,L=-g/S,B=x/S;u.push([R[0]+L*d,R[1]+B*d]),p.push([R[0]-L*d,R[1]-B*d])}e.strokeStyle=b,e.lineWidth=1.1,e.beginPath(),e.moveTo(u[0][0]+.8,u[0][1]+.8);for(let m=1;m<u.length;m++)e.lineTo(u[m][0]+.8,u[m][1]+.8);e.stroke(),e.fillStyle=f,e.beginPath(),e.moveTo(u[0][0],u[0][1]);for(let m=1;m<u.length;m++)e.lineTo(u[m][0],u[m][1]);for(let m=p.length-1;m>=0;m--)e.lineTo(p[m][0],p[m][1]);if(e.closePath(),e.fill(),r.fork){const m=c[2],T=r.a+r.fork,d=s*.24,R=m[0]+Math.cos(T+.08)*d*.5,k=m[1]+Math.sin(T+.08)*d*.5,E=m[0]+Math.cos(T-.06)*d,x=m[1]+Math.sin(T-.06)*d,g=-Math.sin(T),S=Math.cos(T);e.beginPath(),e.moveTo(m[0]+g*1.4,m[1]+S*1.4),e.lineTo(R+g*.7,k+S*.7),e.lineTo(E,x),e.lineTo(R-g*.7,k-S*.7),e.lineTo(m[0]-g*1.4,m[1]-S*1.4),e.closePath(),e.fill()}}e.strokeStyle=a?"rgba(130, 118, 172, 0.45)":"rgba(32, 24, 44, 0.5)",e.lineWidth=2;for(let r=0;r<5;r++){const w=r*1.26+.15;e.beginPath(),e.arc(0,0,s*.68,w,w+.65),e.stroke()}const v=[[.78,-.32,11,7,.4],[-.76,.36,12,8,-.5],[.4,.8,10,7,1.1],[-.52,-.72,11,7,.8],[.68,.58,8,5,-.2],[-.82,-.2,8,5,.5],[.14,-.82,9,6,-.9],[-.22,.82,8,5,.3]];for(const[r,w,h,c,y]of v)e.save(),e.translate(r*s*.9,w*s*.9),e.rotate(y),e.fillStyle=a?"#383254":"#554c66",e.strokeStyle=a?"#110e1c":"#1b1526",e.lineWidth=1.5,e.beginPath(),e.moveTo(-h*.55,c*.32),e.lineTo(-h*.22,-c*.58),e.lineTo(h*.52,-c*.22),e.lineTo(h*.36,c*.52),e.closePath(),e.fill(),e.fillStyle=a?"#5b5282":"#857b98",e.beginPath(),e.moveTo(-h*.52,c*.1),e.lineTo(-h*.22,-c*.56),e.lineTo(h*.48,-c*.22),e.lineTo(0,-c*.05),e.closePath(),e.fill(),e.stroke(),e.restore();e.restore()}}const W=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ye=`#version 300 es
precision highp float;

in vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uDark;
uniform float uSolo;
uniform vec3 uElPri;
uniform vec3 uElSec;
uniform vec3 uElDeep;
uniform vec3 uElHot;
uniform float uWaveU;
uniform vec3 uPrevPri;
uniform vec3 uPrevSec;
uniform vec3 uPrevDeep;
uniform int uPillCount;
uniform vec4 uPills[16];     // cx, cy, hw, hh (CSS px, y-down)
uniform vec4 uPillMeta[16];  // radius, energy, active, pad

layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outBloom;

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
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);

float fbm2(vec2 p) {
  float f = 0.64 * (snoise(p) * 0.5 + 0.5);
  p = ROT * p * 2.02 + vec2(13.1, 7.7);
  f += 0.36 * (snoise(p) * 0.5 + 0.5);
  return f;
}

float sdRR(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Flowing multi-ribbon anime ki energy currents sweeping diagonally across the viewport
vec4 evalKiStreams(vec2 uv, float t, vec3 pri, vec3 sec, vec3 deep) {
  // Diagonal flow coordinate (bottom-left -> top-right, sweeping gently behind controls)
  vec2 p = vec2(uv.x * 1.45 - 0.22, uv.y * 1.15 - 0.08);
  float warpA = snoise(vec2(p.x * 1.35 - t * 0.16, p.y * 1.55 + t * 0.11));
  float warpB = fbm2(vec2(p.x * 2.4 - t * 0.28 + warpA * 0.45, p.y * 2.1 + t * 0.19));

  // Stream 1: Broad hero primary silk ribbon sweeping lower-left to upper-right
  float y1 = 0.72 - p.x * 0.46 + 0.13 * sin(p.x * 3.6 - t * 0.45) + (warpA * 0.09);
  float d1 = abs(p.y - y1);
  float w1 = 0.055 + 0.045 * warpB;
  float s1Body = exp(-pow(d1 / max(0.015, w1), 1.65));
  float s1Silk = pow(clamp(1.0 - abs(sin((p.y - y1) * 44.0 + warpB * 4.5 - t * 1.6)), 0.0, 1.0), 3.2) * s1Body;

  // Stream 2: Secondary accent ribbon weaving gracefully across mid-screen
  float y2 = 0.34 + p.x * 0.26 + 0.11 * cos(p.x * 4.2 + t * 0.38) - (warpA * 0.08);
  float d2 = abs(p.y - y2);
  float w2 = 0.044 + 0.036 * (1.0 - warpB);
  float s2Body = exp(-pow(d2 / max(0.015, w2), 1.75));
  float s2Silk = pow(clamp(1.0 - abs(sin((p.y - y2) * 52.0 - warpB * 3.8 + t * 1.9)), 0.0, 1.0), 3.5) * s2Body;

  // Stream 3: Lower sweeping luminous counter-ribbon near bottom cards
  float y3 = 0.88 - p.x * 0.20 + 0.08 * sin(p.x * 5.0 - t * 0.52 + 1.4) + (warpB - 0.5) * 0.09;
  float d3 = abs(p.y - y3);
  float w3 = 0.038 + 0.028 * warpB;
  float s3Body = exp(-pow(d3 / max(0.014, w3), 1.8));
  float s3Silk = pow(clamp(1.0 - abs(sin((p.y - y3) * 58.0 + warpA * 4.2 - t * 2.1)), 0.0, 1.0), 3.6) * s3Body;

  // Rich elemental silk color ramp (never flat noise, pure luminous silk)
  vec3 c1 = mix(deep, pri, smoothstep(0.10, 0.72, s1Body)) + sec * (s1Silk * 0.72) + uElHot * (s1Silk * s1Silk * 0.85);
  vec3 c2 = mix(pri, sec, smoothstep(0.15, 0.80, s2Body)) + uElHot * (s2Silk * 0.92);
  vec3 c3 = mix(sec, pri, 0.55) * (0.75 + 0.45 * warpB) + uElHot * (s3Silk * 0.80);

  vec3 col = c1 * (s1Body * 0.62 + s1Silk * 0.55)
           + c2 * (s2Body * 0.48 + s2Silk * 0.52)
           + c3 * (s3Body * 0.36 + s3Silk * 0.42);
  float density = clamp(s1Body * 0.62 + s2Body * 0.46 + s3Body * 0.34 + (s1Silk + s2Silk + s3Silk) * 0.45, 0.0, 1.0);
  return vec4(col, density);
}

void main() {
  vec2 px = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float t = uTime;

  float soloAtten = mix(1.0, 0.45, uSolo);

  // Diagonal Elemental Shockwave Transition Curtain (0..1 sweep across viewport)
  bool waveActive = (uWaveU >= 0.0 && uWaveU <= 1.0);
  float diag = uv.x * 0.78 + uv.y * 0.42;
  float waveFront = -10.0;
  float waveDelta = -10.0;
  float waveEnv = 0.0;
  vec3 curPri = uElPri;
  vec3 curSec = uElSec;
  vec3 curDeep = uElDeep;

  if (waveActive) {
    float ripple = snoise(vec2(uv.y * 5.6 - uWaveU * 3.8, uv.x * 3.4 + t * 1.4)) * 0.032;
    waveFront = mix(-0.18, 1.38, uWaveU) + ripple;
    waveDelta = diag - waveFront; // < 0: behind slash (NEW element), > 0: ahead (PREV element)
    waveEnv = sin(clamp(uWaveU, 0.0, 1.0) * 3.14159265);
    float side = smoothstep(-0.025, 0.025, waveDelta);
    curPri = mix(uElPri, uPrevPri, side);
    curSec = mix(uElSec, uPrevSec, side);
    curDeep = mix(uElDeep, uPrevDeep, side);
  }

  vec4 stream = evalKiStreams(uv, t, curPri, curSec, curDeep);

  // Balanced ambient energy visibility (silky luminous currents on Midnight Dojo that never wash out captions;
  // ultra-clean pure pastel tinted ribbons on Warm Paper with ZERO grey muddiness!)
  float baseStrength = mix(0.18, 0.34, uDark) * soloAtten;
  vec3 paperTint = mix(curPri, curSec, 0.45);
  vec3 scRgb = uDark > 0.5 ? (stream.rgb * baseStrength) : (paperTint * 0.92);
  float scA = uDark > 0.5
    ? clamp(stream.a * 0.48 * soloAtten, 0.0, 0.72)
    : clamp(smoothstep(0.28, 0.92, stream.a) * 0.13 * soloAtten, 0.0, 0.15);
  vec3 bloomRgb = stream.rgb * max(0.0, stream.a - 0.42) * mix(0.08, 0.58, uDark) * soloAtten;

  // Blazing 3-Band Sakuga Diagonal Energy Shockwave Slash + Turbulent Elemental Plasma Wake!
  if (waveActive && waveEnv > 0.01) {
    float wakeN = fbm2(vec2(uv.x * 11.5 - uWaveU * 9.0, uv.y * 11.5 + t * 2.8));
    // Razor-thin hot blade core + vivid colored elemental plasma edge + silky trailing wake (never foggy white!)
    float leadCore = exp(-pow(waveDelta / 0.0042, 2.0)) * waveEnv;
    float midBlade = exp(-pow((waveDelta + 0.011) / 0.016, 2.0)) * waveEnv;
    float backDist = max(0.0, -waveDelta);
    float wakeBand = (1.0 - smoothstep(0.0, 0.13, backDist)) * (1.0 - smoothstep(-0.006, 0.010, waveDelta)) * (0.35 + 0.65 * wakeN) * waveEnv;
    float streakLine = pow(clamp(1.0 - abs(sin((uv.y - uv.x * 0.48) * 72.0 + wakeN * 4.5 - uWaveU * 20.0)), 0.0, 1.0), 4.5) * wakeBand;

    vec3 slashCol = mix(uElSec, uElHot, 0.72) * (leadCore * mix(1.05, 1.55, uDark))
                  + mix(uElPri, uElSec, 0.55) * (midBlade * mix(0.85, 1.45, uDark))
                  + mix(uElDeep, uElPri, wakeN) * ((wakeBand * 0.62 + streakLine * 0.95) * mix(0.55, 1.15, uDark));
    float slashA = clamp(leadCore * 0.94 + midBlade * 0.76 + wakeBand * 0.44 + streakLine * 0.48, 0.0, 0.92);

    scRgb = mix(scRgb, slashCol, clamp(slashA * mix(0.52, 0.88, uDark), 0.0, 0.90)) + uElHot * (leadCore * mix(0.20, 0.45, uDark));
    scA = max(scA, slashA * mix(0.42, 0.90, uDark));
    bloomRgb += (mix(uElSec, uElHot, 0.45) * (leadCore * 1.05) + mix(uElPri, uElSec, 0.45) * (midBlade * 1.15 + wakeBand * 0.48 + streakLine * 0.72)) * mix(0.28, 0.95, uDark);
  }

  // --- DOM-SYNCED PRISMATIC OBSIDIAN GLASS BEVEL REFRACTION ---
  // For every visible Obsidian Glass pill, compute smooth rounded-box SDF bevel normal
  // and refract the underlying WebGL2 ki stream prismatically (R/G/B dispersion!) along the bevel!
  for (int i = 0; i < 16; i++) {
    if (i >= uPillCount) break;
    vec4 box = uPills[i];
    vec4 meta = uPillMeta[i];
    vec2 rel = px - box.xy;
    float d = sdRR(rel, box.zw, meta.x);

    // Quick reject far outside pill influence halo
    if (d > 38.0) continue;

    // Bevel band right along the glass perimeter (-7px inside to +4px outside)
    float bevelMask = exp(-pow((d + 1.2) / 4.2, 2.0));
    // Soft exterior Fresnel spill aura hugging the pill
    float outerAura = (1.0 - smoothstep(0.0, 32.0, max(0.0, d))) * smoothstep(-2.0, 2.0, d);

    if (bevelMask > 0.015 || outerAura > 0.015) {
      // Analytic rounded-box outward normal for prismatic refraction
      vec2 q = abs(rel) - box.zw + meta.x;
      vec2 g = (q.x > 0.0 || q.y > 0.0)
        ? normalize(max(q, 0.0) + 1e-5) * sign(rel)
        : (q.x > q.y ? vec2(sign(rel.x), 0.0) : vec2(0.0, sign(rel.y)));

      // Prismatic RGB chromatic dispersion sampling the live ki streams through the glass bevel!
      vec2 offR = g * (0.012);
      vec2 offG = g * (0.004);
      vec2 offB = g * (-0.010);
      float sR = evalKiStreams(uv + offR, t, curPri, curSec, curDeep).r;
      float sG = evalKiStreams(uv + offG, t, curPri, curSec, curDeep).g;
      float sB = evalKiStreams(uv + offB, t, curPri, curSec, curDeep).b;
      vec3 refrCol = vec3(sR, sG, sB) * 1.45;

      // Extra incandescent bezel ignition right as the diagonal elemental wave hits this pill!
      float waveHit = waveActive ? exp(-pow(waveDelta / 0.065, 2.0)) * waveEnv : 0.0;

      // Top-edge specular glass glint + chromatic Fresnel corner highlight
      float topSpec = (1.0 - smoothstep(-0.85, 0.35, g.y)) * (0.55 + 0.45 * meta.y);
      vec3 fresCol = mix(curPri, curSec, 0.5 + 0.5 * g.x) * (0.65 + 0.55 * meta.y + waveHit * 1.1)
                   + refrCol * (0.75 + 0.5 * uDark)
                   + uElHot * (topSpec * 0.42 + waveHit * 0.95);

      float bAmt = bevelMask * mix(0.24, 0.92, uDark) * (0.65 + 0.55 * meta.y + waveHit * 0.85);
      float aAmt = outerAura * (0.14 + 0.34 * stream.a + 0.24 * meta.y + waveHit * 0.65) * mix(0.18, 0.65, uDark);

      scRgb += fresCol * bAmt + mix(curPri, curSec, 0.35) * aAmt;
      scA = clamp(scA + bAmt * 0.72 + aAmt * 0.55, 0.0, 0.96);

      // Selective HDR Bloom feeds ONLY the luminous glass rim refraction & active corner highlights!
      bloomRgb += fresCol * (bAmt * mix(0.18, 1.15, uDark)) + mix(curPri, curSec, 0.4) * (aAmt * mix(0.10, 0.68, uDark));
    }
  }

  // On Warm Paper, keep strictly non-muddy tinted color without dark premultiply halos
  outColor = vec4(scRgb, scA);
  outBloom = vec4(bloomRgb, clamp(max(bloomRgb.r, max(bloomRgb.g, bloomRgb.b)), 0.0, 1.0));
}`,ke=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uOff;
out vec4 fragColor;
void main() {
  vec2 d = uTexel * uOff;
  vec4 c = texture(uTex, vUv) * 0.25;
  c += texture(uTex, vUv + vec2( d.x,  d.y)) * 0.1875;
  c += texture(uTex, vUv + vec2(-d.x,  d.y)) * 0.1875;
  c += texture(uTex, vUv + vec2( d.x, -d.y)) * 0.1875;
  c += texture(uTex, vUv + vec2(-d.x, -d.y)) * 0.1875;
  fragColor = c;
}`,Te=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uB1;
uniform sampler2D uB2;
uniform sampler2D uB3;
uniform float uDark;
out vec4 fragColor;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec4 sc = texture(uScene, vUv);
  vec3 b1 = texture(uB1, vUv).rgb;
  vec3 b2 = texture(uB2, vUv).rgb;
  vec3 b3 = texture(uB3, vUv).rgb;
  vec3 bloom = b1 * 0.42 + b2 * 0.55 + b3 * 0.65;

  if (uDark > 0.5) {
    vec3 hdr = sc.rgb + bloom * 0.85;
    vec3 col = aces(hdr);
    float bLum = max(bloom.r, max(bloom.g, bloom.b));
    float a = clamp(max(sc.a, bLum * 0.78), 0.0, 1.0);
    fragColor = vec4(col * a, a);
  } else {
    // Warm Paper: ultra-clean tinted editorial silk (zero grey muddiness!)
    vec3 rgb = clamp(sc.rgb, 0.0, 1.0);
    float a = clamp(sc.a, 0.0, 0.22);
    fragColor = vec4(rgb * a, a);
  }
}`;class Re{constructor(){if(this.cv=document.createElement("canvas"),this.cv.id="glass-field-gl",this.cv.setAttribute("aria-hidden","true"),Object.assign(this.cv.style,{position:"fixed",inset:"0",width:"100vw",height:"100vh",pointerEvents:"none",zIndex:"0"}),document.body.prepend(this.cv),this.gl=this.cv.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),this.ok=!1,!this.gl)return;const e=this.gl;this.halfFloat=!!e.getExtension("EXT_color_buffer_float"),this.internalFmt=this.halfFloat?e.RGBA16F:e.RGBA8,this.texType=this.halfFloat?e.HALF_FLOAT:e.UNSIGNED_BYTE;const o=(a,n)=>{const l=e.createShader(a);if(e.shaderSource(l,n),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error("GlassFieldGL shader error: "+e.getShaderInfoLog(l));return l},t=(a,n)=>{const l=e.createProgram();if(e.attachShader(l,o(e.VERTEX_SHADER,a)),e.attachShader(l,o(e.FRAGMENT_SHADER,n)),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))throw new Error("GlassFieldGL link error: "+e.getProgramInfoLog(l));return l};this.prScene=t(W,ye),this.prKawase=t(W,ke),this.prComp=t(W,Te),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null);const i=(a,n)=>{const l={};for(const f of n)l[f]=e.getUniformLocation(a,f);return l};this.uScene=i(this.prScene,["uRes","uTime","uDark","uSolo","uElPri","uElSec","uElDeep","uElHot","uWaveU","uPrevPri","uPrevSec","uPrevDeep","uPillCount"]),this.uScene.uPills=e.getUniformLocation(this.prScene,"uPills[0]"),this.uScene.uPillMeta=e.getUniformLocation(this.prScene,"uPillMeta[0]"),this.uKawase=i(this.prKawase,["uTex","uTexel","uOff"]),this.uComp=i(this.prComp,["uScene","uB1","uB2","uB3","uDark"]),this.dark=!1,this.solo=!1,this.stepped=!1,this.el={id:"arcane",pri:[.64,.22,1],sec:[.95,.34,1],deep:[.3,.06,.64],hot:[1,.94,1]},this.prevEl={pri:[...this.el.pri],sec:[...this.el.sec],deep:[...this.el.deep]},this.waveStart=-1,this.waveDur=580,this.waveFreeze=null,this.pillData=new Float32Array(64),this.pillMeta=new Float32Array(64),this.pillCount=0,this.pillNodes=[],this.rectsDirty=!0,this.w=0,this.h=0,this.cssW=1,this.cssH=1,this.targets=null,this.t0=performance.now(),this.ok=!0,this._bindEvents(),this._resize(),this._start()}_bindEvents(){const e=()=>{this.rectsDirty=!0};window.addEventListener("scroll",e,{passive:!0}),window.addEventListener("resize",()=>{this._resize(),this.rectsDirty=!0},{passive:!0})}trackPills(e){this.pillNodes=[...e].filter(Boolean),this.rectsDirty=!0}setElement(e,{wave:o=!1}={}){e&&(o&&this.el&&e.id!==this.el.id&&(this.prevEl={pri:[...this.el.pri],sec:[...this.el.sec],deep:[...this.el.deep]},this.waveStart=performance.now(),this.waveFreeze=null,this.rectsDirty=!0),this.el=e)}triggerWave(e=null,o=null){e&&(this.prevEl={pri:[...e.pri],sec:[...e.sec],deep:[...e.deep]}),this.waveFreeze=typeof o=="number"?o:null,this.waveStart=performance.now(),this.rectsDirty=!0}setTheme(e){this.dark=!!e}setSolo(e){this.solo=!!e}_makeTex(e,o){const t=this.gl,s=t.createTexture();return t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,this.internalFmt,e,o,0,t.RGBA,this.texType,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),s}_makeFbo(e){const o=this.gl,t=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,t);const s=[];return e.forEach((i,a)=>{o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+a,o.TEXTURE_2D,i,0),s.push(o.COLOR_ATTACHMENT0+a)}),o.drawBuffers(s),o.bindFramebuffer(o.FRAMEBUFFER,null),t}_destroyTargets(){if(!this.targets)return;const e=this.gl;for(const o of Object.keys(this.targets)){const t=this.targets[o];t.fbo&&e.deleteFramebuffer(t.fbo),t.tex&&e.deleteTexture(t.tex),t.tex2&&e.deleteTexture(t.tex2)}this.targets=null}_resize(){if(!this.ok)return;this.cssW=Math.max(1,window.innerWidth),this.cssH=Math.max(1,window.innerHeight);const e=Math.min(1,window.devicePixelRatio||1),o=Math.max(64,Math.round(this.cssW*e)),t=Math.max(64,Math.round(this.cssH*e));if(o===this.w&&t===this.h&&this.targets)return;this.w=o,this.h=t,this.cv.width=o,this.cv.height=t,this._destroyTargets();const s=this._makeTex(o,t),i=this._makeTex(o,t),a=Math.max(16,o>>1),n=Math.max(16,t>>1),l=Math.max(8,o>>2),f=Math.max(8,t>>2),b=Math.max(4,o>>3),v=Math.max(4,t>>3),r=this._makeTex(a,n),w=this._makeTex(l,f),h=this._makeTex(b,v);this.targets={scene:{fbo:this._makeFbo([s,i]),tex:s,tex2:i,w:o,h:t},b1:{fbo:this._makeFbo([r]),tex:r,w:a,h:n},b2:{fbo:this._makeFbo([w]),tex:w,w:l,h:f},b3:{fbo:this._makeFbo([h]),tex:h,w:b,h:v}}}_syncPills(){if(!this.rectsDirty)return;this.rectsDirty=!1;let e=0;const o=this.cssH,t=this.cssW;for(let s=0;s<this.pillNodes.length&&e<16;s++){const i=this.pillNodes[s];if(!i||!i.isConnected)continue;const a=i.getBoundingClientRect();if(a.width<12||a.height<10||a.bottom<-40||a.top>o+40||a.right<-40||a.left>t+40)continue;const n=e*4;this.pillData[n]=a.left+a.width*.5,this.pillData[n+1]=a.top+a.height*.5,this.pillData[n+2]=a.width*.5,this.pillData[n+3]=a.height*.5;const l=Math.min(a.height*.5,Number(i.dataset.glassRad)||18),f=i.classList.contains("on")||i.classList.contains("lit")||i.classList.contains("checked")||i.classList.contains("charging")?1:.45;this.pillMeta[n]=l,this.pillMeta[n+1]=f,this.pillMeta[n+2]=1,this.pillMeta[n+3]=0,e++}this.pillCount=e}_kawasePass(e,o,t,s,i){const a=this.gl;a.bindFramebuffer(a.FRAMEBUFFER,o.fbo),a.viewport(0,0,o.w,o.h),a.useProgram(this.prKawase),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.uniform1i(this.uKawase.uTex,0),a.uniform2f(this.uKawase.uTexel,1/t,1/s),a.uniform1f(this.uKawase.uOff,i),a.drawArrays(a.TRIANGLES,0,3)}_render(e){if(!this.ok||!this.targets||document.hidden)return;this._syncPills();const o=this.gl,t=this.targets;let s=(e-this.t0)*.001;this.stepped&&(s=Math.floor(s*12)/12),o.bindVertexArray(this.vao),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,t.scene.fbo),o.viewport(0,0,t.scene.w,t.scene.h),o.useProgram(this.prScene);const i=this.uScene;o.uniform2f(i.uRes,this.cssW,this.cssH),o.uniform1f(i.uTime,s),o.uniform1f(i.uDark,this.dark?1:0),o.uniform1f(i.uSolo,this.solo?1:0),o.uniform3fv(i.uElPri,this.el.pri),o.uniform3fv(i.uElSec,this.el.sec),o.uniform3fv(i.uElDeep,this.el.deep),o.uniform3fv(i.uElHot,this.el.hot);let a=-1;if(typeof this.waveFreeze=="number")a=this.waveFreeze;else if(this.waveStart>=0){const n=(e-this.waveStart)/this.waveDur;n>=1?this.waveStart=-1:n>=0&&(a=1-Math.pow(1-n,2.2))}o.uniform1f(i.uWaveU,a),o.uniform3fv(i.uPrevPri,this.prevEl.pri),o.uniform3fv(i.uPrevSec,this.prevEl.sec),o.uniform3fv(i.uPrevDeep,this.prevEl.deep),o.uniform1i(i.uPillCount,this.pillCount),o.uniform4fv(i.uPills,this.pillData),o.uniform4fv(i.uPillMeta,this.pillMeta),o.drawArrays(o.TRIANGLES,0,3),this._kawasePass(t.scene.tex2,t.b1,t.scene.w,t.scene.h,1.25),this._kawasePass(t.b1.tex,t.b2,t.b1.w,t.b1.h,1.75),this._kawasePass(t.b2.tex,t.b3,t.b2.w,t.b2.h,2.25),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,this.w,this.h),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(this.prComp),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,t.scene.tex),o.uniform1i(this.uComp.uScene,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,t.b1.tex),o.uniform1i(this.uComp.uB1,1),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,t.b2.tex),o.uniform1i(this.uComp.uB2,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,t.b3.tex),o.uniform1i(this.uComp.uB3,3),o.uniform1f(this.uComp.uDark,this.dark?1:0),o.drawArrays(o.TRIANGLES,0,3),o.bindVertexArray(null)}_start(){let e=0;const o=t=>{t-e>450&&(this.rectsDirty=!0,e=t),this._render(t),requestAnimationFrame(o)};requestAnimationFrame(o)}}const H={arcane:{id:"arcane",label:"Arcane",aura:"arcane",sfx:"arcane",pri:[.64,.22,1],sec:[.95,.34,1],deep:[.3,.06,.64],hot:[1,.94,1],ink:[.16,.05,.28],hex:{pri:"#a84dff",sec:"#f056ff",light:"#f0c4ff",deep:"#4c129e",darkInk:"#18082e",sparks:["#a84dff","#f056ff","#e4b6ff","#ffffff"],ring:"#f0c4ff",ringOut:"#9c2eff",boltMid:"#e8b6ff",boltOut:"#7e22ff",boltDark:"#d874ff",slash:"#a83dff",slashMid:"#f486ff",cubeRim:"#d874ff",crest0:"#f2c4ff",crest1:"#a83dff",crest2:"#5812b8"},crystal:{f0D:"#df8cff",f0L:"#cc66ff",f1D:"#9a36f0",f1L:"#8020d8",f2D:"#4c1288",f2L:"#3a0c6e",f3D:"#2d0a56",f3L:"#240748",f4D:"#6e20c4",f4L:"#5814a8",f5D:"#f8dcff",f5L:"#efc6ff",t0D:"#fff2ff",t0L:"#f7d8ff",t1D:"#b850ff",t1L:"#9c34f2",t2D:"#4c1494",t2L:"#400e7e",glow:"#d45cff",glint:"#e69cff",runeD:"rgba(238, 198, 255, 0.78)",runeL:"rgba(138, 52, 214, 0.62)",lineD:"rgba(212, 152, 255, 0.54)",lineL:"rgba(148, 62, 224, 0.46)",innerD:"rgba(196, 128, 255, 0.36)",innerL:"rgba(156, 76, 228, 0.34)",nodeD:"rgba(236, 196, 255, 0.70)",nodeL:"rgba(154, 62, 232, 0.60)"},zCleave:{g0:"#9c28ff",g1:"#f062ff",g2:"#6a12d8",glow:"#d454ff",ink:"#1a062c",whipD:"#f8d2ff",whipL:"#a838ff"}},thunder:{id:"thunder",label:"Thunder",aura:"volt",sfx:"cyan",pri:[.08,.9,.96],sec:[1,.76,.16],deep:[.05,.32,.56],hot:[1,.99,.88],ink:[.05,.18,.24],hex:{pri:"#24f0ff",sec:"#ffca2c",light:"#c2fcff",deep:"#0e4c86",darkInk:"#091826",sparks:["#24f0ff","#ffca2c","#98f8ff","#ffffff"],ring:"#b8fcff",ringOut:"#1698ff",boltMid:"#c4fbff",boltOut:"#1688ff",boltDark:"#38f2ff",slash:"#1698ff",slashMid:"#ffcf38",cubeRim:"#38f2ff",crest0:"#e2ffff",crest1:"#24dcff",crest2:"#0e58b8"},crystal:{f0D:"#9efcff",f0L:"#62e8ff",f1D:"#18a8f0",f1L:"#1084d8",f2D:"#0d4488",f2L:"#0a3670",f3D:"#07224d",f3L:"#051a3c",f4D:"#1c78c8",f4L:"#1462b0",f5D:"#fff6c4",f5L:"#ffe68c",t0D:"#ffffff",t0L:"#e6fcff",t1D:"#38dcff",t1L:"#18b4f0",t2D:"#0d4288",t2L:"#0a3674",glow:"#28f0ff",glint:"#9ef8ff",runeD:"rgba(196, 250, 255, 0.82)",runeL:"rgba(14, 124, 178, 0.68)",lineD:"rgba(92, 236, 255, 0.56)",lineL:"rgba(14, 148, 198, 0.48)",innerD:"rgba(255, 212, 92, 0.40)",innerL:"rgba(218, 148, 18, 0.38)",nodeD:"rgba(255, 224, 120, 0.78)",nodeL:"rgba(20, 148, 198, 0.65)"},zCleave:{g0:"#ff8c12",g1:"#ffd838",g2:"#ff5c10",glow:"#ffaa18",ink:"#1a0c04",whipD:"#fff6ba",whipL:"#ffae18"}},solar:{id:"solar",label:"Solar",aura:"solar",sfx:"solar",pri:[1,.22,.3],sec:[1,.72,.14],deep:[.48,.04,.14],hot:[1,.96,.84],ink:[.22,.04,.08],hex:{pri:"#ff3454",sec:"#ffbe2e",light:"#ffe0a8",deep:"#7a0c26",darkInk:"#240810",sparks:["#ff3454","#ffbe2e","#ff8c42","#ffffff"],ring:"#ffe0a8",ringOut:"#e8194a",boltMid:"#ffe294",boltOut:"#e8194a",boltDark:"#ff6438",slash:"#e8194a",slashMid:"#ffbe2e",cubeRim:"#ff7040",crest0:"#fff0b8",crest1:"#ff5a30",crest2:"#a80c30"},crystal:{f0D:"#ffcf70",f0L:"#ffb048",f1D:"#ff3856",f1L:"#e62044",f2D:"#8a0e2c",f2L:"#6e0a22",f3D:"#4a0618",f3L:"#3a0412",f4D:"#c81c40",f4L:"#a61432",f5D:"#fff0c2",f5L:"#ffe09a",t0D:"#fff6dc",t0L:"#ffedd0",t1D:"#ff5a3c",t1L:"#e83828",t2D:"#7a0a24",t2L:"#62081c",glow:"#ff4258",glint:"#ffd888",runeD:"rgba(255, 224, 174, 0.82)",runeL:"rgba(196, 32, 64, 0.66)",lineD:"rgba(255, 134, 112, 0.56)",lineL:"rgba(214, 42, 74, 0.48)",innerD:"rgba(255, 198, 78, 0.40)",innerL:"rgba(222, 128, 22, 0.36)",nodeD:"rgba(255, 218, 124, 0.78)",nodeL:"rgba(214, 42, 74, 0.64)"},zCleave:{g0:"#e8194a",g1:"#ffbe2e",g2:"#ff4a18",glow:"#ff5432",ink:"#22060c",whipD:"#ffe8a2",whipL:"#e82848"}}},Ae=["arcane","thunder","solar"];let le="arcane";const Se=new Set;function Ee(){return H[le]||H.arcane}function ee(A){const e=H[A]?A:"arcane";le=e;const o=H[e];for(const t of Se)t(o,e);return o}const te={solar:{top:"#fffef2",mid:"#ffcf33",bot:"#ff2b55",stroke:"#171122",shadow:"#e5134d"},cyan:{top:"#ffffff",mid:"#78f2ff",bot:"#1e78ff",stroke:"#0c1830",shadow:"#1b85f0"},thunder:{top:"#ffffff",mid:"#ffdf5c",bot:"#18c8ff",stroke:"#0d162c",shadow:"#e89614"},spectral:{top:"#f4fffb",mid:"#3cf0b4",bot:"#7b4dff",stroke:"#151930",shadow:"#7b4dff"},arcane:{top:"#ffffff",mid:"#f08cff",bot:"#7822e8",stroke:"#160a2a",shadow:"#c434ff"},impact:{top:"#ffffff",mid:"#ffe478",bot:"#ff1f4a",stroke:"#110c1c",shadow:"#110c1c"},overdrive:{top:"#ffffff",mid:"#fff08a",bot:"#ff2442",stroke:"#120b1c",shadow:"#ff9618"}};let Ce=0;function ne(A,{x:e="50%",y:o="14%",palette:t="solar",size:s=30,tilt:i=-11,zIndex:a=20}={}){const n=te[t]||te.solar,l="sfx-g-"+ ++Ce,f=[...A],b=Math.max(130,f.length*s*1.12+56),v=s*2.2,r=document.createElement("div");r.className="sfx-pop",Object.assign(r.style,{position:"absolute",left:typeof e=="number"?e+"px":e,top:typeof o=="number"?o+"px":o,width:b+"px",height:v+"px",marginLeft:-b/2+"px",marginTop:-v/2+"px",pointerEvents:"none",zIndex:String(a),transformOrigin:"50% 60%"});const w=f.map((u,p)=>{const m="ァィゥェォッャュョ・".includes(u),T=u==="!"||u==="！",d=(p%2===0?-2:2.2)+(m?3.2:0)-(T?2.5:0),R=m?s*.78:T?s*1.16:s*(1+(p===0?.14:0));return`<tspan dx="${(p===0?0:-s*.05).toFixed(1)}" dy="${d.toFixed(1)}" font-size="${R.toFixed(1)}">${u}</tspan>`}).join(""),h=b/2,c=v*.62,y=`font-family="'Noto Sans CJK JP Black', 'Noto Sans CJK JP', 'Noto Sans JP', 'Hiragino Kaku Gothic StdN', ui-sans-serif, system-ui, sans-serif" font-weight="900" font-style="italic" text-anchor="middle"`;return r.innerHTML=`<svg width="${b}" height="${v}" viewBox="0 0 ${b} ${v}" overflow="visible" aria-hidden="true">
    <defs>
      <linearGradient id="${l}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${n.top}"/>
        <stop offset="50%" stop-color="${n.mid}"/>
        <stop offset="100%" stop-color="${n.bot}"/>
      </linearGradient>
    </defs>
    <g transform="translate(${h}, ${c}) skewX(-12) rotate(${i})">
      <text x="5" y="6" ${y} fill="${n.shadow}" stroke="${n.stroke}" stroke-width="${(s*.26).toFixed(1)}" stroke-linejoin="round" paint-order="stroke fill" opacity="0.94">${w}</text>
      <text x="0" y="0" ${y} fill="url(#${l})" stroke="${n.stroke}" stroke-width="${(s*.22).toFixed(1)}" stroke-linejoin="round" paint-order="stroke fill">${w}</text>
    </g>
  </svg>`,r}function Me(A,e,o={}){const{dur:t=780,scale:s=1}=o,i=ne(e,o);A.appendChild(i);const a=i.animate([{opacity:0,transform:`scale(${.35*s}, ${1.55*s}) translateY(10px)`},{opacity:1,transform:`scale(${1.18*s}, ${.88*s}) translateY(-4px)`,offset:.14},{opacity:1,transform:`scale(${.98*s}, ${1.03*s}) translate(-2px, -2px)`,offset:.28},{opacity:1,transform:`scale(${1.02*s}, ${.99*s}) translate(2px, -4px)`,offset:.48},{opacity:1,transform:`scale(${1*s}) translateY(-6px)`,offset:.72},{opacity:0,transform:`scale(${1.12*s}, ${.86*s}) translateY(-16px)`}],{duration:t,easing:"cubic-bezier(0.16, 1, 0.3, 1)",fill:"forwards"});return a.onfinish=()=>i.remove(),i}function Le(A,e,o={}){const{tremble:t=2.2,scale:s=1}=o,i=ne(e,{zIndex:14,...o});A.appendChild(i),i.animate([{opacity:0,transform:`scale(${.4*s}, ${1.5*s}) translateY(12px)`},{opacity:1,transform:`scale(${1.15*s}, ${.92*s}) translateY(-3px)`,offset:.55},{opacity:1,transform:`scale(${s}) translateY(0)`}],{duration:240,easing:"cubic-bezier(0.16, 1, 0.3, 1)",fill:"forwards"});const a=i.animate([{transform:`scale(${s}) translate(${-t}px, ${-t*.6}px)`},{transform:`scale(${s*1.04}) translate(${t}px, ${t*.5}px)`},{transform:`scale(${s*.99}) translate(${-t*.6}px, ${t*.7}px)`},{transform:`scale(${s*1.03}) translate(${t*.8}px, ${-t*.5}px)`}],{duration:190,iterations:1/0,delay:230,easing:"steps(2)"});return{el:i,remove(){a.cancel(),i.remove()}}}const Be={lv1:"sounds/lv1-ignite.wav",lv2:"sounds/lv2-overclock.wav",lv3:"sounds/lv3-max.wav",lv3Alt:"sounds/lv3-max-alt.wav",aura:"sounds/aura-storm.wav",bolt1:"sounds/bolt-1.wav",bolt2:"sounds/bolt-2.wav",bolt3:"sounds/bolt-3.wav",flash:"sounds/flash-step.wav",beamDeadlock:"sounds/beam-deadlock.wav",beamSweep:"sounds/beam-sweep.wav",beamPush:"sounds/beam-push.wav",beamBreak:"sounds/beam-break.wav",beamBreakAlt:"sounds/beam-break-alt.wav",sealAwake:"sounds/seal-awake.wav",sealImplode:"sounds/seal-implode.wav",sealDetonate:"sounds/seal-detonate.wav",sealEmbers:"sounds/seal-embers.wav",toggleFlashStep:"sounds/toggle-flashstep.wav",toggleBoom:"sounds/toggle-boom.wav",toggleLock:"sounds/toggle-lock.wav",toggleOff:"sounds/toggle-off.wav",parryClang:"sounds/parry-clang.wav",parryCrush:"sounds/parry-crush.wav",parryChain:"sounds/parry-chain.wav",dropHover:"sounds/drop-hover.wav",dropImpact:"sounds/drop-impact.wav",dropVerify:"sounds/drop-verify.wav"};class Pe{constructor(){this.ctx=null,this.muted=!1,this.noiseBuf=null,this.onEvent=null,this.buffers=new Map,this._loading=!0,this._boltIdx=0}_emit(e,...o){this.onEvent&&this.onEvent(e,...o)}_loadSamples(e){if(!(this._loading||!e||typeof fetch!="function")){this._loading=!0;for(const[o,t]of Object.entries(Be))fetch(new URL(t.replace(/^sounds\//,""),this.base||new URL("sounds/",document.baseURI))).then(s=>s.ok?s.arrayBuffer():null).then(s=>s?e.decodeAudioData(s):null).then(s=>{s&&this.buffers.set(o,s)}).catch(()=>{})}}_playSample(e,{vol:o=.72,rate:t=1}={}){const s=this.ensure();if(!s)return!1;const i=this.buffers.get(e);if(!i)return!1;const a=s.createBufferSource();a.buffer=i,a.playbackRate.value=t;const n=s.createGain();return n.gain.value=o,a.connect(n).connect(s.destination),a.start(s.currentTime),!0}ensure(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this._loadSamples(this.ctx)}if(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!this.noiseBuf&&this.ctx){const e=this.ctx.sampleRate,o=this.ctx.createBuffer(1,e*1.2,e),t=o.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;this.noiseBuf=o}return this.ctx}unleash(){if(this._emit("unleash"),this._playSample("lv3Alt",{vol:.72,rate:1.04}))return;const e=this.ensure();if(!e)return;const o=e.currentTime,t=e.createOscillator(),s=e.createGain();t.type="sawtooth",t.frequency.setValueAtTime(175,o),t.frequency.exponentialRampToValueAtTime(34,o+.34),s.gain.setValueAtTime(.28,o),s.gain.exponentialRampToValueAtTime(.001,o+.38);const i=e.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(420,o),t.connect(i).connect(s).connect(e.destination),t.start(o),t.stop(o+.4);const a=e.createBufferSource();a.buffer=this.noiseBuf;const n=e.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1800,o),n.frequency.exponentialRampToValueAtTime(280,o+.25);const l=e.createGain();l.gain.setValueAtTime(.24,o),l.gain.exponentialRampToValueAtTime(.001,o+.28),a.connect(n).connect(l).connect(e.destination),a.start(o),a.stop(o+.3)}crackle(e=1){this._emit("crackle",e);const o=["bolt1","bolt2","bolt3"],t=o[this._boltIdx++%o.length];if(this._playSample(t,{vol:.36,rate:.94+Math.random()*.14*e}))return;const s=this.ensure();if(!s)return;const i=s.currentTime,a=s.createBufferSource();a.buffer=this.noiseBuf;const n=s.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(2400*e,i),n.Q.value=3.2;const l=s.createGain();l.gain.setValueAtTime(.08,i),l.gain.exponentialRampToValueAtTime(.001,i+.065),a.connect(n).connect(l).connect(s.destination),a.start(i),a.stop(i+.07)}beamSweep(e=1){this._emit("beamSweep",e),!this._playSample("beamSweep",{vol:.44,rate:.92+e*.16})&&this.crackle(e)}beamPush(){this._emit("beamPush"),!this._playSample("beamPush",{vol:.78})&&this.levelUp(2)}beamBreak(){this._emit("beamBreak"),!this._playSample("beamBreak",{vol:.92})&&this.levelUp(3)}sealAwake(){this._emit("sealAwake"),!this._playSample("sealAwake",{vol:.72})&&this.levelUp(1)}sealImplode(){this._emit("sealImplode"),!this._playSample("sealImplode",{vol:.78})&&this.sealPulse(.75)}sealDetonate(){this._emit("sealDetonate"),!this._playSample("sealDetonate",{vol:.94})&&this.unleash()}toggleFlashStep(){this._emit("toggleFlashStep"),!this._playSample("toggleFlashStep",{vol:.78})&&this.flashStep(!0)}toggleBoom(){this._emit("toggleBoom"),!this._playSample("toggleBoom",{vol:.88})&&this.levelUp(2)}toggleOff(){this._emit("toggleOff"),!this._playSample("toggleOff",{vol:.72})&&this.flashStep(!1)}parryClang(){this._emit("parryClang"),!this._playSample("parryClang",{vol:.84})&&this.crackle(1.5)}parryCrush(){this._emit("parryCrush"),!this._playSample("parryCrush",{vol:.9})&&this.shatter()}parryChain(){this._emit("parryChain"),!this._playSample("parryChain",{vol:.94})&&this.levelUp(3)}dropHover(){this._emit("dropHover"),!this._playSample("dropHover",{vol:.78})&&this.sealImplode()}dropImpact(){this._emit("dropImpact"),!this._playSample("dropImpact",{vol:.95})&&this.unleash()}dropVerify(){this._emit("dropVerify"),!this._playSample("dropVerify",{vol:.86})&&this.parryClang()}levelUp(e){if(this._emit("levelUp",e),e===1&&this._playSample("lv1",{vol:.72})||e===2&&this._playSample("lv2",{vol:.8})||e===3&&this._playSample("lv3",{vol:.9}))return;const o=this.ensure();if(!o)return;const t=o.currentTime;(e===1?[523.25,659.25]:e===2?[659.25,880]:[587.33,880,1174.66,1760]).forEach((i,a)=>{const n=o.createOscillator(),l=o.createGain();n.type=e===3?"triangle":"sine",n.frequency.setValueAtTime(i,t+a*.035),e===3&&n.frequency.exponentialRampToValueAtTime(i*1.015,t+.45),l.gain.setValueAtTime(e===3?.12:.09,t+a*.035),l.gain.exponentialRampToValueAtTime(.001,t+(e===3?.55:.22)+a*.035),n.connect(l).connect(o.destination),n.start(t+a*.035),n.stop(t+.65)}),e===3&&this.unleash()}shatter(){const e=this.ensure();if(!e)return;const o=e.currentTime;[1920,2640,3380,4120].forEach((t,s)=>{const i=e.createOscillator(),a=e.createGain();i.type="sine",i.frequency.setValueAtTime(t,o+s*.018),i.frequency.exponentialRampToValueAtTime(t*.72,o+.18+s*.018),a.gain.setValueAtTime(.07,o+s*.018),a.gain.exponentialRampToValueAtTime(.001,o+.2+s*.018),i.connect(a).connect(e.destination),i.start(o+s*.018),i.stop(o+.24)}),this.slash(1.15)}puff(){const e=this.ensure();if(!e)return;const o=e.currentTime,t=e.createBufferSource();t.buffer=this.noiseBuf;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(900,o),s.frequency.exponentialRampToValueAtTime(220,o+.22);const i=e.createGain();i.gain.setValueAtTime(.11,o),i.gain.exponentialRampToValueAtTime(.001,o+.24),t.connect(s).connect(i).connect(e.destination),t.start(o),t.stop(o+.25)}flashStep(e){if(this._emit("flashStep",e),this._playSample("flash",{vol:.72,rate:e?1.04:.92}))return;const o=this.ensure();if(!o)return;const t=o.currentTime,s=o.createOscillator(),i=o.createGain();s.type="sine",s.frequency.setValueAtTime(e?540:1280,t),s.frequency.exponentialRampToValueAtTime(e?1960:420,t+.085),i.gain.setValueAtTime(.13,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),s.connect(i).connect(o.destination),s.start(t),s.stop(t+.12),this.crackle(1.4)}slash(e=1){const o=this.ensure();if(!o)return;const t=o.currentTime,s=o.createBufferSource();s.buffer=this.noiseBuf;const i=o.createBiquadFilter();i.type="bandpass",i.Q.value=2.4,i.frequency.setValueAtTime(3600*e,t),i.frequency.exponentialRampToValueAtTime(620*e,t+.14);const a=o.createGain();a.gain.setValueAtTime(.16,t),a.gain.exponentialRampToValueAtTime(.001,t+.16),s.connect(i).connect(a).connect(o.destination),s.start(t),s.stop(t+.18)}homing(){const e=this.ensure();if(!e)return;const o=e.currentTime,t=e.createOscillator(),s=e.createGain();t.type="triangle",t.frequency.setValueAtTime(920,o),t.frequency.exponentialRampToValueAtTime(1640,o+.24),s.gain.setValueAtTime(.08,o),s.gain.exponentialRampToValueAtTime(.001,o+.27),t.connect(s).connect(e.destination),t.start(o),t.stop(o+.28)}jab(){const e=this.ensure();if(!e)return;const o=e.currentTime,t=e.createOscillator(),s=e.createGain();t.type="triangle",t.frequency.setValueAtTime(480+Math.random()*240,o),t.frequency.exponentialRampToValueAtTime(160,o+.04),s.gain.setValueAtTime(.06,o),s.gain.exponentialRampToValueAtTime(.001,o+.045),t.connect(s).connect(e.destination),t.start(o),t.stop(o+.05)}sealPulse(e){const o=this.ensure();if(!o)return;const t=o.currentTime,s=o.createOscillator(),i=o.createGain();s.type="sine";const a=220+e*540;s.frequency.setValueAtTime(a,t),s.frequency.exponentialRampToValueAtTime(a*1.18,t+.09),i.gain.setValueAtTime(.06+e*.05,t),i.gain.exponentialRampToValueAtTime(.001,t+.11),s.connect(i).connect(o.destination),s.start(t),s.stop(t+.12)}cutIn(){const e=this.ensure();if(!e)return;const o=e.currentTime;[440,659.25,1108.73,1760].forEach((t,s)=>{const i=e.createOscillator(),a=e.createGain();i.type="sawtooth";const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=2600,i.frequency.setValueAtTime(t,o+s*.015),a.gain.setValueAtTime(.055,o+s*.015),a.gain.exponentialRampToValueAtTime(.001,o+.34),i.connect(n).connect(a).connect(e.destination),i.start(o+s*.015),i.stop(o+.36)})}elementShift(e="arcane"){this._emit("elementShift",e);const o=this.ensure();if(!o)return;const t=o.currentTime;if(e==="thunder"){const a=o.createOscillator(),n=o.createGain();a.type="sawtooth";const l=o.createBiquadFilter();l.type="bandpass",l.Q.value=3.2,l.frequency.setValueAtTime(2800,t),l.frequency.exponentialRampToValueAtTime(720,t+.14),a.frequency.setValueAtTime(2180,t),a.frequency.exponentialRampToValueAtTime(340,t+.09),a.frequency.exponentialRampToValueAtTime(1640,t+.22),n.gain.setValueAtTime(.14,t),n.gain.exponentialRampToValueAtTime(.001,t+.26),a.connect(l).connect(n).connect(o.destination),a.start(t),a.stop(t+.28),this.crackle(1.65),setTimeout(()=>this.crackle(1.25),70);return}if(e==="solar"){const a=o.createBufferSource();a.buffer=this.noiseBuf;const n=o.createBiquadFilter();n.type="bandpass",n.Q.value=1.6,n.frequency.setValueAtTime(340,t),n.frequency.exponentialRampToValueAtTime(2150,t+.14),n.frequency.exponentialRampToValueAtTime(520,t+.42);const l=o.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.22,t+.07),l.gain.exponentialRampToValueAtTime(.001,t+.44),a.connect(n).connect(l).connect(o.destination),a.start(t),a.stop(t+.46);const f=o.createOscillator(),b=o.createGain();f.type="sine",f.frequency.setValueAtTime(132,t),f.frequency.exponentialRampToValueAtTime(42,t+.3),b.gain.setValueAtTime(.26,t),b.gain.exponentialRampToValueAtTime(.001,t+.34),f.connect(b).connect(o.destination),f.start(t),f.stop(t+.36);return}[587.33,880,1318.51,1760].forEach((a,n)=>{const l=o.createOscillator(),f=o.createGain();l.type=n%2===0?"sine":"triangle",l.frequency.setValueAtTime(a*.996,t+n*.022),l.frequency.exponentialRampToValueAtTime(a*1.012,t+.36),f.gain.setValueAtTime(.001,t+n*.022),f.gain.linearRampToValueAtTime(.068-n*.01,t+n*.022+.035),f.gain.exponentialRampToValueAtTime(.001,t+.44),l.connect(f).connect(o.destination),l.start(t+n*.022),l.stop(t+.46)});const s=o.createOscillator(),i=o.createGain();s.type="sine",s.frequency.setValueAtTime(155,t),s.frequency.exponentialRampToValueAtTime(56,t+.32),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.36),s.connect(i).connect(o.destination),s.start(t),s.stop(t+.38)}comboTick(e=1){const o=this.ensure();if(!o)return;const t=o.currentTime,s=[0,2,4,7,9,12,14,16,19,21,24],i=s[Math.min(s.length-1,Math.max(0,(e-1)%s.length))],a=e>11?1.25:1,n=440*Math.pow(2,i/12)*a,l=o.createOscillator(),f=o.createGain();if(l.type="triangle",l.frequency.setValueAtTime(n,t),l.frequency.exponentialRampToValueAtTime(n*1.12,t+.055),f.gain.setValueAtTime(.075,t),f.gain.exponentialRampToValueAtTime(.001,t+.085),l.connect(f).connect(o.destination),l.start(t),l.stop(t+.095),e>0&&e%5===0){const b=o.createOscillator(),v=o.createGain();b.type="sine",b.frequency.setValueAtTime(n*2,t),v.gain.setValueAtTime(.055,t),v.gain.exponentialRampToValueAtTime(.001,t+.16),b.connect(v).connect(o.destination),b.start(t),b.stop(t+.18)}}}const U=new Pe,oe=':host{display:block;position:relative}:host([hidden]){display:none}.ac-body{font:15px/1.45 ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Noto Sans JP,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}.ac-body *,.ac-body *:before,.ac-body *:after{box-sizing:border-box}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.ac-body{--bg: #f6f1e7;--bg-grid: rgba(23, 18, 31, .035);--surface: #ffffff;--surface-sub: #efe8da;--ink: #17121f;--muted: #686074;--line: rgba(23, 18, 31, .14);--crimson: #e8194a;--gold: #ffbe2e;--gold-hi: #ffe98a;--cyan: #1fc8f0;--violet: #7b4dff;--emerald: #14d898;--pill-bg: #171c36;--shadow-ink: #17121f}.ac-body.dark{--bg: #0b0d17;--bg-grid: rgba(145, 165, 255, .04);--surface: #15192b;--surface-sub: #101322;--ink: #f4f2fc;--muted: #9894b2;--line: rgba(255, 255, 255, .12);--pill-bg: #0d1020;--shadow-ink: #05060c}*{box-sizing:border-box}.cell{position:relative;padding:18px 0 16px;min-height:340px;display:flex;flex-direction:column}.cell.hot{z-index:6}.cell-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.cell h2{margin:0;font-size:14px;font-weight:800;color:var(--ink)}.cell .move-tag{font-size:11.5px;font-weight:700;color:var(--muted);letter-spacing:.02em}.stage{position:relative;flex:1;display:grid;place-items:center;min-height:245px}.line{margin:4px 0 0;min-height:2.85em;line-height:1.4;font-size:13.5px;color:var(--muted);text-align:center}.unleash{position:relative;z-index:3;font:inherit;font-size:22px;font-weight:900;font-style:italic;letter-spacing:.03em;color:#fff;background:linear-gradient(180deg,#ff335f,#e5134d 58%,#bd0b3d);border:3px solid var(--shadow-ink);border-radius:14px;padding:14px 40px;box-shadow:0 6px 0 var(--shadow-ink),inset 0 3px #ffffff57,inset 0 -5px #0003;cursor:pointer;overflow:hidden;-webkit-user-select:none;user-select:none;transition:transform 95ms cubic-bezier(.2,1.6,.4,1),box-shadow 95ms ease}.unleash:after{content:"";position:absolute;inset:0;background:linear-gradient(112deg,transparent 20%,rgba(255,255,255,.45) 48%,transparent 70%);transform:translate(-130%);pointer-events:none}.unleash.sheen:after{animation:btn-sheen .42s ease-out forwards}@keyframes btn-sheen{0%{transform:translate(-120%)}to{transform:translate(130%)}}.unleash.down{transform:translateY(5px) scale(1.06,.91);box-shadow:0 1px 0 var(--shadow-ink),inset 0 -4px #00000040}.unleash.rebound{transform:translateY(-3px) scale(.97,1.05)}.unleash:focus-visible{outline:3px solid var(--cyan);outline-offset:5px}.clash-wrap{position:relative;width:min(440px,88vw);display:flex;flex-direction:column;align-items:center}.clash{position:relative;width:100%;height:196px;-webkit-user-select:none;user-select:none}.clash .rail{position:absolute;left:16px;right:16px;top:98px;height:28px;border:3px solid var(--shadow-ink);border-radius:999px;background:var(--pill-bg);box-shadow:0 4.5px 0 var(--shadow-ink);z-index:3;transition:box-shadow .16s ease,border-color .16s ease}.ac-body.dark .clash .rail{border-color:#ffffff47;box-shadow:0 4px 16px #000000b3}.clash.ovp-cyan .rail{border-color:#78f2ff;box-shadow:0 0 0 2.5px var(--shadow-ink),0 4.5px 0 var(--shadow-ink),0 0 26px #28e0ffb8;animation:clash-hum .1s steps(2) infinite}.clash.ovp-red .rail{border-color:#ffe588;box-shadow:0 0 0 2.5px var(--shadow-ink),0 4.5px 0 var(--shadow-ink),0 0 26px #ff9418bf;animation:clash-hum .1s steps(2) infinite}.clash.brk-cyan .rail{border-color:#fff;box-shadow:0 0 0 3px var(--shadow-ink),0 5px 0 var(--shadow-ink),0 0 38px #38e4fff5,0 0 72px #ffc82ea6;animation:clash-hum-max 65ms steps(2) infinite}.clash.brk-red .rail{border-color:#fff;box-shadow:0 0 0 3px var(--shadow-ink),0 5px 0 var(--shadow-ink),0 0 38px #ffbe2ef5,0 0 72px #e8194abf;animation:clash-hum-max 65ms steps(2) infinite}@keyframes clash-hum{0%{transform:translate(-.8px,-.5px)}50%{transform:translate(.9px,.5px)}to{transform:translate(-.4px,.6px)}}@keyframes clash-hum-max{0%{transform:translate(-1.9px,-1.1px) scale(1.005,.995)}50%{transform:translate(1.9px,1.1px) scale(.995,1.006)}to{transform:translate(-1px,1.2px) scale(1.004,.996)}}.clash .thumb{position:absolute;top:89px;left:50%;width:15px;height:46px;margin-left:-7.5px;border-radius:8px;background:linear-gradient(180deg,#323c6e,#171c36 55%,#0c1022);border:3px solid var(--shadow-ink);box-shadow:0 3px 0 var(--shadow-ink),inset 0 2px #ffffff47;z-index:6;pointer-events:none;transition:opacity .14s ease,border-color .14s ease,box-shadow .14s ease}.ac-body.dark .clash .thumb{border-color:#ffffff73;box-shadow:0 0 12px #38e4ff73}.clash.brk-cyan .thumb,.clash.brk-red .thumb{opacity:0}.clash .val{position:absolute;z-index:16;top:28px;font-family:Noto Sans CJK JP Black,Noto Sans CJK JP,ui-sans-serif,system-ui,sans-serif;font-weight:900;font-style:italic;font-size:16px;letter-spacing:.02em;background:var(--surface);color:var(--ink);border:2.5px solid var(--shadow-ink);border-radius:9px;padding:2px 10px;transform:translate(-50%) skew(-10deg);box-shadow:3px 3px 0 var(--cyan);pointer-events:none;white-space:nowrap;transition:box-shadow .12s ease,background-color .14s ease,color .14s ease,font-size .14s ease}.clash .val.red-lead{box-shadow:3px 3px 0 var(--crimson)}.clash.brk-cyan .val,.clash.brk-red .val{font-size:20px;background:#17121f;color:#fff6b8;border-color:#fff;box-shadow:3px 3px 0 var(--crimson),0 0 22px #ffc82ee6}.clash.brk-cyan .val{box-shadow:3px 3px #24dcff,0 0 24px #38e4fff2}.clash input[type=range]{position:absolute;left:6px;right:6px;top:72px;height:78px;width:calc(100% - 12px);margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y;z-index:14}.clash:focus-within .rail{outline:3px solid var(--cyan);outline-offset:5px}.clash-chips{position:relative;display:flex;gap:6px;margin-top:2px;z-index:12}.meter-wrap{position:relative;width:min(440px,88vw);display:flex;flex-direction:column;align-items:center}.meter{position:relative;width:100%;height:220px;cursor:pointer;-webkit-user-select:none;user-select:none}.meter:focus-visible{outline:3px solid var(--cyan);outline-offset:6px;border-radius:12px}.meter .lv{position:absolute;left:6px;top:74px;font-family:Noto Sans CJK JP Black,Noto Sans CJK JP,Noto Sans JP,ui-sans-serif,system-ui,sans-serif;font-weight:900;font-style:italic;font-size:21px;letter-spacing:.03em;z-index:11;transform-origin:left center;paint-order:stroke fill;-webkit-text-stroke:4px var(--bg);transition:transform .14s cubic-bezier(.2,1.7,.4,1),color .14s}.meter.l1 .lv{font-size:22px;color:#fff2b2;-webkit-text-stroke:4.5px #17121f;text-shadow:2px 2px 0 #d95d00}.meter.l2 .lv{font-size:25px;color:#fff2a8;-webkit-text-stroke:5px #17121f;text-shadow:2.5px 2.5px 0 #e8194a,0 0 16px rgba(255,165,24,.9);animation:lv2-pulse .32s ease-in-out infinite alternate}@keyframes lv2-pulse{0%{transform:scale(1) rotate(-2deg)}to{transform:scale(1.07) rotate(-4.5deg)}}.meter.l3 .lv{font-size:28px;color:#fff8cc;-webkit-text-stroke:6px #17121f;text-shadow:3px 3px 0 #e8194a,0 0 24px rgba(255,200,60,1),0 0 44px rgba(56,228,255,.8);animation:lv3-pulse .19s ease-in-out infinite alternate}@keyframes lv3-pulse{0%{transform:scale(1) rotate(-3deg)}to{transform:scale(1.13) rotate(-6deg)}}.meter .lv.pop{transform:scale(1.52) rotate(-8deg)}.meter .pill{position:absolute;left:0;right:0;top:140px;height:36px;border:3px solid var(--shadow-ink);border-radius:18px;background:var(--pill-bg);overflow:hidden;z-index:3;box-shadow:0 4.5px 0 var(--shadow-ink);transition:box-shadow .18s ease,right .26s cubic-bezier(.2,1.2,.35,1)}.meter.has-dragon .pill{right:112px}.chip.active{border-color:var(--crimson);color:var(--crimson);background:#e8194a14}.ac-body.dark .chip.active{border-color:var(--gold);color:var(--gold);background:#ffbe2e1f}.ac-body.dark .meter .pill{border-color:#ffffff40;box-shadow:0 4px 16px #000000a6}.meter.l2 .pill{border-color:#ffe588;box-shadow:0 0 0 2.5px var(--shadow-ink),0 4.5px 0 var(--shadow-ink),0 0 24px #ff9418b8,0 0 44px #e8194a61;animation:pill-hum-l2 .11s steps(2) infinite}@keyframes pill-hum-l2{0%{transform:translate(-.9px,-.5px)}50%{transform:translate(.9px,.5px)}to{transform:translate(-.4px,.6px)}}.meter.l3 .pill{border-color:#fff;box-shadow:0 0 0 3px var(--shadow-ink),0 5px 0 var(--shadow-ink),0 0 36px #ffc82efa,0 0 68px #e8194ab8,0 0 96px #38e4ff73;animation:pill-hum 65ms steps(2) infinite}@keyframes pill-hum{0%{transform:translate(-2px,-1.2px) scale(1.006,.994)}50%{transform:translate(2px,1.1px) scale(.995,1.008)}to{transform:translate(-1.1px,1.4px) scale(1.004,.996)}}.meter .fill{position:absolute;left:0;top:0;bottom:0;width:0%;border-right:2.5px solid var(--shadow-ink);background:linear-gradient(108deg,transparent 0 38%,rgba(255,255,255,.65) 47%,rgba(255,255,255,0) 56%) 0 0 / 160px 100% repeat-x,linear-gradient(180deg,#fff09e,#ffc42c 44%,#f2880a);box-shadow:inset 0 6px #ffffe69e,inset 0 -5px #cd4a0073;animation:meter-sheen 1.1s linear infinite}@keyframes meter-sheen{0%{background-position:0 0,0 0}to{background-position:160px 0,0 0}}.meter.l2 .fill{background:linear-gradient(108deg,transparent 0 34%,rgba(255,255,255,.78) 46%,rgba(255,255,255,0) 58%) 0 0 / 135px 100% repeat-x,linear-gradient(180deg,#fff7c2,#ffd23a 42%,#ff7d14)}.meter.l3 .fill{border-right:0;background:linear-gradient(108deg,transparent 0 30%,rgba(255,255,255,.9) 45%,rgba(255,255,255,0) 58%) 0 0 / 110px 100% repeat-x,linear-gradient(180deg,#fff,#ffef8a 34%,#ffaa1e 76%,#ff4e26);animation-duration:.65s}.meter .seg{position:absolute;top:0;bottom:0;width:2.5px;background:var(--shadow-ink);opacity:.6;z-index:2}.meter .num{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:13px;font-weight:900;font-style:italic;color:#eef0ff;mix-blend-mode:difference;z-index:3;pointer-events:none}.meter-chips{position:relative;display:flex;gap:6px;margin-top:2px;z-index:12}.chip{font:inherit;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;border:2px solid var(--line);background:var(--surface);color:var(--muted);cursor:pointer;transition:border-color .14s,color .14s,transform 90ms}.chip:hover{border-color:var(--ink);color:var(--ink);transform:translateY(-1px)}.parry-wrap{position:relative;width:min(372px,86vw);display:flex;flex-direction:column;align-items:center;padding:34px 18px 18px}.parry-list{position:relative;z-index:4;width:100%;display:flex;flex-direction:column;gap:11px}.parry-row{position:relative;display:flex;align-items:center;gap:14px;padding:10px 16px 10px 12px;border-radius:14px;background:linear-gradient(180deg,#1b243f,#101628);border:2.5px solid #0b0e18;box-shadow:0 4px #0e0a18d9,inset 0 1px #a0d2ff29;color:#eef5ff;cursor:pointer;-webkit-user-select:none;user-select:none;transition:transform .13s cubic-bezier(.2,1.6,.4,1),border-color .18s,box-shadow .18s}.ac-body.dark .parry-row{background:linear-gradient(180deg,#19213c,#0d1224);border-color:#76b2ff47;box-shadow:0 8px 22px #0000008c,inset 0 1px #b4e8ff2e}.parry-row:hover{border-color:#38e4ff;box-shadow:0 4px #0e0a18d9,0 0 16px #38e4ff59}.parry-row.checked{border-color:#38e4ff;box-shadow:0 4px #0e0a18d9,0 0 18px #38e4ff52,inset 0 0 18px #38e4ff1f}.parry-row.crushed.checked{border-color:#ffcf38;box-shadow:0 4px #0e0a18d9,0 0 20px #ffcf3861,inset 0 0 18px #ffbe2e24}.parry-row.chained{border-color:#ffe278;box-shadow:0 4px #0e0a18d9,0 0 24px #38e4ff73,0 0 12px #ffcf386b}.parry-row input{position:absolute;opacity:0;width:1px;height:1px}.parry-row .box{position:relative;z-index:4;width:30px;height:30px;border-radius:8px;border:2.5px solid rgba(118,220,255,.62);background:#0b1020;box-shadow:inset 0 2px 6px #000000b3;flex:none;transition:transform .13s cubic-bezier(.2,1.7,.4,1),border-color .16s,background-color .16s,box-shadow .16s}.parry-row .box.on{background:#102438;border-color:#58ecff;box-shadow:0 0 14px #38e4ffa6,inset 0 0 10px #38e4ff40}.parry-row.crushed .box.on{background:#221c14;border-color:#ffcf38;box-shadow:0 0 16px #ffcf38b8,inset 0 0 10px #ffcf3847}.parry-row .box.punch{transform:scale(1.28) rotate(-5deg)}.parry-row input:focus-visible+.box{outline:3px solid var(--cyan);outline-offset:4px}.parry-row .box svg{position:absolute;left:-7px;top:-12px;width:44px;height:44px;overflow:visible;pointer-events:none;filter:drop-shadow(0 0 6px rgba(56,232,255,.75))}.parry-row.crushed .box svg{left:-9px;top:-16px;width:52px;height:52px;filter:drop-shadow(0 0 8px rgba(255,207,56,.85)) drop-shadow(0 0 14px rgba(232,25,74,.55))}.parry-row .box path{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:76;stroke-dashoffset:76}.parry-row .box .ink{stroke:#0d0a16;stroke-width:9.2}.parry-row .box .hot{stroke:#24dcff;stroke-width:5.8}.parry-row .box .core{stroke:#f2ffff;stroke-width:2.2}.parry-row.crushed .box .hot{stroke:#ffbe2e;stroke-width:6.4}.parry-row.crushed .box .core{stroke:#fffde6;stroke-width:2.6}.parry-row .word{position:relative;z-index:3;font-size:16.5px;font-weight:800;letter-spacing:-.005em;color:#f3f7ff;white-space:nowrap}.parry-row.checked .word{color:#fff;text-shadow:0 0 10px rgba(88,236,255,.35)}.parry-tag{margin-left:auto;font-size:10px;font-weight:900;letter-spacing:.11em;text-transform:uppercase;padding:3px 8px;border-radius:999px;opacity:0;transform:scale(.75) translate(6px);transition:opacity .14s ease,transform .18s cubic-bezier(.2,1.8,.4,1);pointer-events:none;white-space:nowrap}.parry-tag.show{opacity:1;transform:scale(1) translate(0)}.parry-tag.t-parry{background:linear-gradient(135deg,#18d4ff,#2660ff);color:#fff;border:1.5px solid #0b0e18;box-shadow:0 0 12px #24dcffa6}.parry-tag.t-crush{background:linear-gradient(135deg,#ffbe2e,#e8194a);color:#fff;border:1.5px solid #0b0e18;box-shadow:0 0 14px #ffa020b3}.parry-tag.t-chain{background:linear-gradient(135deg,#ffe268,#24dcff);color:#0b0e18;border:1.5px solid #0b0e18;box-shadow:0 0 16px #ffe068c7}.all-clear-pill{position:absolute;top:-6px;right:12px;z-index:14;padding:5px 13px;border-radius:999px;font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;background:linear-gradient(135deg,#fff4a8,#ffbe2e 48%,#24dcff);color:#0d0c18;border:2.5px solid #0e0b18;box-shadow:0 4px 18px #ffc42e9e,0 0 18px #24dcff8c;opacity:0;transform:scale(.6) rotate(-4deg);pointer-events:none;transition:opacity .18s ease,transform .24s cubic-bezier(.2,1.85,.4,1)}.all-clear-pill.show{opacity:1;transform:scale(1) rotate(-3deg)}.parry-chips{position:relative;z-index:8;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:16px}.tp-wrap{position:relative;width:min(360px,86vw);display:flex;flex-direction:column;align-items:center;padding:36px 24px 16px}.tp-row{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;padding:28px 54px}.tp-cap{position:relative;z-index:5;font-size:12px;font-weight:900;letter-spacing:.2em;text-transform:uppercase;color:var(--ink);opacity:.72;transition:color .18s,opacity .18s,text-shadow .18s}.ac-body.dark .tp-cap{color:#b8c6ea}.tp-row.on .tp-cap{opacity:0}.tp-row.dashing .tp-cap{opacity:.85;transform:translateY(0);color:#1698d8}.ac-body.dark .tp-row.dashing .tp-cap{color:#66f0ff;text-shadow:0 0 12px rgba(56,232,255,.65)}.tp{position:relative;z-index:4;width:148px;height:68px;border-radius:999px;border:2.5px solid #161d36;background:linear-gradient(180deg,#19213c,#0d1224);box-shadow:inset 0 2px 8px #000000b8,inset 0 -1.5px #82b9ff29;cursor:pointer;padding:0;transition:background .16s ease,border-color .16s ease,box-shadow .16s ease}.ac-body.dark .tp{border-color:#8cc6ff57;box-shadow:inset 0 2px 10px #000000d9,inset 0 -1px #a0dcff38}.tp[aria-checked=true]:not(.dashing){background:linear-gradient(100deg,#0ea5e9,#2a48d8 48%,#7b35ff);border-color:#54ecff;box-shadow:0 0 24px #24dcffa6,0 0 44px #7e3aff73,inset 0 2px 10px #cdfaff7a}.tp:focus-visible{outline:3px solid var(--cyan);outline-offset:6px}.tp-on-txt{position:absolute;left:22px;top:50%;transform:translateY(-50%) scale(.8);font-size:20px;font-weight:900;letter-spacing:.08em;color:#fff;text-shadow:0 0 12px rgba(255,255,255,.85),0 0 22px rgba(56,232,255,.9);opacity:0;pointer-events:none;transition:opacity .14s ease,transform .2s cubic-bezier(.2,1.7,.4,1)}.tp[aria-checked=true]:not(.dashing) .tp-on-txt{opacity:1;transform:translateY(-50%) scale(1)}.tp .k,.tp .ghost{position:absolute;top:6px;width:51px;height:51px;border-radius:50%;pointer-events:none}.tp .k{left:7px;z-index:4;border:2.5px solid #16182c;background:radial-gradient(circle at 38% 34%,#fff,#f0f9ff 62%,#bfeaff);box-shadow:0 0 14px #c8f5ffb3}.tp[aria-checked=true] .k{left:84px;border-color:#e8fcff;box-shadow:0 0 22px #fff,0 0 36px #38e8fffa}.tp .ghost{display:none;z-index:2;background:#38e8ff8c;border:2.5px solid rgba(56,232,255,.85)}.tp-chips{position:relative;z-index:8;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:12px}.tabs-wrap{position:relative;padding:46px 20px 12px;display:flex;flex-direction:column;align-items:center}.tabs{position:relative;z-index:3;display:flex;border-bottom:3px solid var(--shadow-ink)}.ac-body.dark .tabs{border-bottom-color:#ffffff47}.tabs button{position:relative;z-index:2;font:inherit;font-weight:900;font-size:16px;padding:10px 22px;min-width:108px;background:var(--surface);color:var(--muted);border:3px solid var(--shadow-ink);border-bottom:0;margin-right:-3px;border-radius:11px 11px 0 0;cursor:pointer;transition:transform .15s cubic-bezier(.2,1.6,.4,1),background-color .14s,color .14s}.ac-body.dark .tabs button{border-color:#ffffff40}.tabs button[aria-selected=true]{z-index:4;color:var(--ink);background:#fff8df;transform:translateY(-5px);box-shadow:inset 0 -4px 0 var(--gold)}.ac-body.dark .tabs button[aria-selected=true]{background:#222842;color:#fff}.tabs button[data-stance=volt][aria-selected=true]{box-shadow:inset 0 -4px 0 var(--cyan)}.tabs button[data-stance=void][aria-selected=true]{box-shadow:inset 0 -4px 0 var(--violet)}.tabs button:focus-visible{outline:3px solid var(--cyan);outline-offset:2px}.tabpanel{margin-top:14px;font-weight:800;font-size:14.5px;text-align:center;min-height:1.4em}.ki{position:relative;width:min(350px,84vw);padding:44px 18px 22px}.ki input{position:relative;z-index:4;width:100%;font:inherit;font-size:17px;font-weight:700;padding:13px 16px;border:3px solid var(--shadow-ink);border-radius:12px;background:var(--surface);color:var(--ink);box-shadow:0 4.5px 0 var(--shadow-ink);caret-color:var(--crimson);transition:border-color .16s,box-shadow .16s}.ac-body.dark .ki input{border-color:#ffffff47}.ki input:focus{outline:none;border-color:#d97800;box-shadow:0 4.5px 0 var(--shadow-ink),0 0 18px #ffbe2e6b}.ac-body.dark .ki input:focus{border-color:var(--gold);box-shadow:0 0 22px #ffbe2e8c}.ki input::placeholder{color:var(--muted);opacity:.72}.radio-wrap{position:relative;width:min(320px,84vw);padding:20px 10px 20px 88px}.radio{position:relative;z-index:3;border:0;padding:0;margin:0;display:grid;gap:15px}.radio label{position:relative;display:flex;align-items:center;gap:14px;font-size:20px;font-weight:900;cursor:pointer;-webkit-user-select:none;user-select:none}.radio input{position:absolute;opacity:0;width:1px;height:1px}.radio .dot{position:relative;z-index:3;width:30px;height:30px;border-radius:50%;border:3px solid var(--shadow-ink);background:var(--surface);box-shadow:2.5px 2.5px 0 var(--shadow-ink);flex:none;transition:transform .14s cubic-bezier(.2,1.7,.4,1)}.ac-body.dark .radio .dot{border-color:#ffffff57}.radio .dot:after{content:"";position:absolute;inset:4.5px;border-radius:50%;background:var(--crimson);transform:scale(0);transition:transform .18s cubic-bezier(.2,1.8,.4,1)}.radio label[data-el=Volt] .dot:after{background:#1e7eff}.radio label[data-el=Gale] .dot:after{background:#12c48c}.radio label.lit .dot:after{transform:scale(1)}.radio label.hit .dot{transform:scale(1.24)}.radio input:focus-visible+.dot{outline:3px solid var(--cyan);outline-offset:4px}.seal-wrap{position:relative;width:min(440px,88vw);display:flex;flex-direction:column;align-items:center}.seal{position:relative;width:100%;height:316px;display:flex;align-items:center;justify-content:center;touch-action:none;-webkit-user-select:none;user-select:none}.seal-btn{position:relative;z-index:5;width:230px;height:56px;border-radius:999px;border:3px solid var(--shadow-ink);background:linear-gradient(180deg,#2d3766,#171c36 52%,#0c1022);color:#fff;box-shadow:0 5px 0 var(--shadow-ink),inset 0 2px #d2e4ff40,inset 0 -4px 8px #0000008c;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:-16px;overflow:hidden;transition:transform .11s ease,box-shadow .16s ease,border-color .16s ease;-webkit-tap-highlight-color:transparent}.ac-body.dark .seal-btn{border-color:#b9c8ff6b;box-shadow:0 6px 24px #000000c7,inset 0 2px #d2e4ff3d}.seal-btn:focus-visible{outline:3px solid var(--cyan);outline-offset:6px}.seal-btn .seal-fill{position:absolute;inset:0;width:0%;background:linear-gradient(90deg,#ffbe2e3d,#a855f75c 58%,#38e4ff8f 94%,#ffffffd9);box-shadow:0 0 14px #64e8ff8c;pointer-events:none;z-index:0;transition:opacity .26s ease}.seal-btn.done .seal-fill{opacity:0}.seal-btn .en{position:relative;z-index:2;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;font-size:16px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;text-shadow:0 2px 0 #090a16;white-space:nowrap}.seal-btn.charging{border-color:#ffcf48;box-shadow:0 3px 0 var(--shadow-ink),0 0 22px #ffb42ea6}.seal-btn.imploding{border-color:#78f2ff;box-shadow:0 0 0 2.5px var(--shadow-ink),0 3px 0 var(--shadow-ink),0 0 28px #9b56ffd9,0 0 48px #38e4ff8c}.seal-btn.done{background:linear-gradient(180deg,#283058,#151932 55%,#0c1022);border-color:#58ecff;transform:translateY(-5px);box-shadow:0 5px 0 var(--shadow-ink),0 0 22px #38e4ff73,inset 0 2px #a0f5ff52}.seal-btn.done .en{color:#d6fbff;text-shadow:0 0 12px rgba(56,228,255,.65)}.seal-chips{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:-10px;z-index:12}.nm-outer{display:flex;flex-direction:column;align-items:center;width:min(440px,88vw)}.nm{position:relative;width:100%;height:268px;border:3px solid var(--shadow-ink);border-radius:18px;background:var(--surface-sub);overflow:hidden;box-shadow:inset 0 2px 10px #0000000f}.ac-body.dark .nm{border-color:#ffffff38;background:#0f1221}.nm .dim{position:absolute;inset:0;background:#0c0f22;opacity:0;pointer-events:none;z-index:3}.nm .cutin{position:absolute;left:-18%;right:-18%;top:34%;height:76px;background:linear-gradient(90deg,#0b0e20,#1d1545 45%,#e8194a 85%,#ffbe2e);border-top:3px solid #fff;border-bottom:3px solid #34d8ff;transform:rotate(-7deg) translate(-115%);opacity:0;z-index:5;pointer-events:none;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 0 28px #e8194aa6}.nm .cutin svg{width:100%;height:100%}.nm .toast-slot{position:absolute;left:18px;right:18px;top:66px;z-index:7}.nm .toast{position:relative;display:flex;gap:12px;align-items:center;padding:13px 42px 13px 14px;background:linear-gradient(180deg,#1f2547,#141831);color:#fff;border:3px solid #090b18;border-radius:14px;box-shadow:0 0 0 2px var(--crimson),0 6px #090b18;opacity:0;pointer-events:none}.nm .toast.up{pointer-events:auto}.nm .toast .ico{flex:none;width:36px;height:36px;border-radius:50%;background:linear-gradient(180deg,#ff3860,#cf1042);border:2.5px solid #090b18;display:grid;place-items:center;font-weight:900;font-size:18px;box-shadow:0 0 12px #e8194a99}.nm .toast b{display:block;font-size:16px;font-style:italic;font-weight:900;letter-spacing:.04em;transform:skew(-8deg);text-shadow:2px 2px 0 var(--crimson)}.nm .toast .msg{display:block;font-size:13.5px;color:#d7dcf5}.nm .toast .x{position:absolute;right:8px;top:8px;width:30px;height:30px;border:0;border-radius:8px;background:#ffffff14;color:#fff;font-size:19px;font-weight:800;cursor:pointer;transition:background-color .12s,transform .12s}.nm .toast .x:hover{background:var(--crimson);transform:scale(1.08)}.nm .toast .x:focus-visible{outline:3px solid var(--cyan);outline-offset:2px}.nm .half{position:absolute;inset:0;pointer-events:none;z-index:8}.nm-send{margin-top:14px;font:inherit;font-weight:900;font-size:14px;padding:9px 18px;border:3px solid var(--shadow-ink);border-radius:11px;background:var(--surface);color:var(--ink);box-shadow:0 3.5px 0 var(--shadow-ink);cursor:pointer;transition:transform 90ms,box-shadow 90ms}.ac-body.dark .nm-send{border-color:#ffffff4d}.nm-send:hover{transform:translateY(-1px);box-shadow:0 4.5px 0 var(--shadow-ink)}.nm-send:active{transform:translateY(2px);box-shadow:0 1px 0 var(--shadow-ink)}.nm-send:focus-visible{outline:3px solid var(--cyan);outline-offset:3px}.drop-wrap{position:relative;width:min(400px,88vw);display:flex;flex-direction:column;align-items:center;padding:58px 20px 18px}.drop-stage{position:relative;width:260px;height:172px;display:flex;align-items:center;justify-content:center}.drop-zone{position:relative;z-index:4;width:242px;height:152px;border-radius:18px;background:linear-gradient(155deg,#1b223d,#0e1326);border:2.5px solid #12172c;box-shadow:inset 0 2px 10px #000000b8,inset 0 1px #a0c6ff24;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#eef4ff;cursor:pointer;-webkit-user-select:none;user-select:none;transition:transform .22s cubic-bezier(.2,1.45,.35,1),border-color .18s ease,box-shadow .18s ease,opacity .16s ease}.ac-body.dark .drop-zone{border-color:#91b9ff47;box-shadow:inset 0 2px 14px #000000d6,inset 0 1px #b4dcff2e}.drop-zone:before{content:"";position:absolute;inset:8px;border-radius:12px;border:1.8px dashed rgba(168,134,255,.45);pointer-events:none;transition:border-color .18s ease}.drop-zone:hover,.drop-zone.hover{border-color:#b458ff;box-shadow:0 0 26px #a848ff85,inset 0 0 22px #983aff3d}.drop-zone.hover{transform:rotate(-5deg) scale(1.02)}.drop-zone.locking{border-color:#e478ff;box-shadow:0 0 38px #c44cffc7,inset 0 0 32px #b03eff70;transform:scale(.98)}.drop-zone.hover:before{border-color:#d4a0ffd9}.drop-zone.locking:before{border-color:#ffdcfff2}.drop-zone.hidden{opacity:0;transform:scale(.76);pointer-events:none}.drop-zone svg{width:28px;height:28px;stroke:#9b82ff;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:stroke .18s,transform .18s,opacity .16s ease}.drop-zone.hover svg{stroke:#e4b4ff;transform:translateY(-2px)}.drop-zone .dz-lbl{font-size:15px;font-weight:800;letter-spacing:.01em;color:#eef4ffe0;transition:opacity .16s ease}.drop-zone.hover .dz-lbl,.drop-zone.hover svg,.drop-zone.locking .dz-lbl,.drop-zone.locking svg{opacity:0}.drop-file{position:absolute;z-index:12;top:50%;left:50%;width:86px;height:98px;margin-left:-43px;margin-top:-49px;border-radius:6px 15px;background:linear-gradient(155deg,#273156,#11172c);border:2.2px solid #b86eff;box-shadow:0 0 18px #a448ff70,inset 0 1px #ffffff38;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:8px 6px;color:#fff;font-size:11px;font-weight:800;letter-spacing:.01em;cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;opacity:1;transform:translate(var(--fx, -142px),var(--fy, -118px)) rotate(var(--frot, -7deg)) scale(var(--fsc, 1));transition:box-shadow .18s ease,border-color .18s ease,opacity .14s ease}.drop-file:hover{border-color:#df9eff;box-shadow:0 0 26px #c456ffb8,inset 0 1px #ffffff47}.drop-file.dragging{cursor:grabbing;border-color:#eebcff;box-shadow:0 0 32px #d05cffe0,inset 0 0 16px #ba48ff59}.drop-file.dissolving{pointer-events:none;border-color:#fff;background:linear-gradient(155deg,#d878ff,#6c1eff);box-shadow:0 0 42px #d862fff5,inset 0 0 22px #ffffffd9}.drop-file.gone{opacity:0;pointer-events:none}.drop-file .df-ico{width:22px;height:22px;stroke:#d2a4ff;fill:none;stroke-width:2;margin-bottom:2px}.drop-file .df-hint{font-size:8.5px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;color:#c692ff;opacity:.9}.drop-file.dragging .df-hint,.drop-file.dissolving .df-hint{opacity:0}.drop-file:after{content:"";position:absolute;left:12px;right:12px;top:6px;height:2.5px;border-radius:99px;background:var(--el-grad);opacity:.85;box-shadow:0 0 8px var(--el-glow);pointer-events:none}.drop-cursor{position:absolute;z-index:18;top:50%;left:50%;width:26px;height:26px;margin-left:-4px;margin-top:-4px;pointer-events:none;opacity:0;transform:translate(var(--cx, -142px),var(--cy, -118px));transition:opacity .15s ease;filter:drop-shadow(0 2px 6px rgba(10,6,22,.55))}.drop-cursor.show{opacity:1}.drop-verified{position:absolute;z-index:10;display:inline-flex;align-items:center;gap:11px;padding:11px 22px 11px 13px;border-radius:999px;background:linear-gradient(180deg,#1b1631,#0d0a1a);border:2px solid #9d5cff;box-shadow:0 0 24px #a448ff7a,inset 0 1px #ecceff3d;color:#f8f4ff;font-size:15.5px;font-weight:800;letter-spacing:.01em;white-space:nowrap;opacity:0;pointer-events:none;cursor:pointer;transform:scale(.72);transition:opacity .22s ease,transform .28s cubic-bezier(.2,1.7,.4,1)}.drop-verified.show{opacity:1;pointer-events:auto;transform:scale(1)}.drop-verified .dv-crest{width:28px;height:28px;flex-shrink:0;display:block;filter:drop-shadow(0 0 8px rgba(196,98,255,.85))}.drop-verified .dv-meta{color:#ceb8f0c7;font-weight:700}.drop-chips{position:relative;z-index:8;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:16px}.copy-wrap{position:relative;width:min(420px,90vw);display:flex;flex-direction:column;align-items:center;padding:58px 14px 20px}.copy-stage{position:relative;width:min(392px,86vw);height:62px;display:flex;align-items:center;justify-content:center}.copy-bar{position:relative;z-index:5;width:100%;height:60px;padding:0 9px 0 22px;border-radius:15px;background:linear-gradient(155deg,#171f38,#0d1224);border:2px solid #243054;box-shadow:inset 0 1px #a8d4ff24,inset 0 -2px 8px #00000085;display:flex;align-items:center;justify-content:space-between;gap:14px;transition:transform .15s cubic-bezier(.2,1.5,.4,1),border-color .18s ease,box-shadow .18s ease}.ac-body.dark .copy-bar{background:linear-gradient(155deg,#161e38eb,#0c1020f0);border-color:#84b2f047}.copy-bar.stance{border-color:#2ceeff;transform:translateY(1.5px) scale(.994);box-shadow:0 0 24px #24ecff5c,inset 0 0 18px #24ecff24}.copy-bar.cleaving{border-color:#ffe26a;transform:scale(1.015);box-shadow:0 0 34px #ffc62aa6,0 0 20px #24f4ff8c}.copy-bar.copied{border-color:#60ece07a;box-shadow:0 0 18px #48e8da38,inset 0 1px #c4fff429}.copy-code{font-family:JetBrains Mono,Fira Code,ui-monospace,SFMono-Regular,Menlo,monospace;font-size:14.5px;font-weight:700;letter-spacing:.01em;color:#eef5ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;-webkit-user-select:all;user-select:all}.copy-code .cc-cmd{color:#54e8d4}.copy-code .cc-pkg{color:#f6fbff}.copy-code .cc-arg{color:#b8c9ee}.copy-btn{position:relative;flex-shrink:0;min-width:102px;height:40px;padding:0 16px;border-radius:999px;border:1.8px solid rgba(154,188,244,.34);background:linear-gradient(180deg,#253055,#141b33);color:#f4f8ff;font-family:inherit;font-size:12.5px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;transition:transform .14s cubic-bezier(.2,1.6,.4,1),background .18s ease,border-color .18s ease,color .18s ease,box-shadow .18s ease}.copy-btn:hover,.copy-bar.stance .copy-btn{border-color:#46f6ff;background:linear-gradient(180deg,#1b3656,#10203a);color:#fff;box-shadow:0 0 18px #38f4ff7a,inset 0 0 12px #40f4ff38}.copy-btn.copied{border-color:#ffe28a;background:linear-gradient(180deg,#d8fff8,#98f2e8);color:#0b1929;box-shadow:0 0 22px #82ffeca6,0 0 14px #ffd6668c}.ac-body.dark .copy-btn.copied{border-color:#ffe89a;background:linear-gradient(180deg,#409498d1,#225662e0);color:#fff;box-shadow:0 0 24px #54f8ec94,0 0 14px #ffe08080,inset 0 0 12px #b0fff647}.copy-btn .cb-chk{display:none;font-size:14px;font-weight:900}.copy-btn.copied .cb-chk{display:inline}.copy-cursor{position:absolute;z-index:18;top:50%;left:50%;width:24px;height:24px;margin-left:-4px;margin-top:-4px;pointer-events:none;opacity:0;transform:translate(var(--cx, 180px),var(--cy, 38px));transition:opacity .15s ease;filter:drop-shadow(0 2px 6px rgba(10,6,22,.55))}.copy-cursor.show{opacity:1}.copy-chips{position:relative;z-index:8;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:18px}.ac-body.dark .x-top .x-theme{background:#ffffff0d;border-color:#ffffff24;color:#b8b6d4}.ac-body.dark .x-steps span.on[data-st="2"]{color:var(--el-sec)}.ac-body.dark .x-steps span.on[data-st="3"]{color:var(--el-pri)}.ac-body,.ac-body[data-el=arcane]{--el-pri: #a84dff;--el-sec: #f056ff;--el-deep: #4c129e;--el-hot: #fae8ff;--el-glow: rgba(176, 84, 255, .52);--el-glow-soft: rgba(168, 72, 255, .24);--el-grad: linear-gradient(100deg, #6e22e8 0%, #a83dff 52%, #e852ff 100%);--el-pill-bg: linear-gradient(180deg, #ecd2ff 0%, #c88eff 100%);--el-pill-fg: #18082e;--el-pill-bg-dark: linear-gradient(180deg, rgba(134, 62, 224, .85) 0%, rgba(74, 24, 148, .9) 100%);--el-tint: #d8a4ff;--shell-bg: linear-gradient(155deg, #1a203a 0%, #0d1122 100%);--shell-bg-dark: linear-gradient(155deg, rgba(22, 28, 52, .94) 0%, rgba(11, 14, 28, .96) 100%);--shell-border: rgba(154, 178, 236, .26);--shell-spec: inset 0 1px 0 rgba(226, 236, 255, .16), inset 0 -2px 10px rgba(0, 0, 0, .56)}.ac-body[data-el=thunder]{--el-pri: #24f0ff;--el-sec: #ffca2c;--el-deep: #0e4c86;--el-hot: #fffee8;--el-glow: rgba(40, 240, 255, .48);--el-glow-soft: rgba(40, 236, 255, .22);--el-grad: linear-gradient(100deg, #0ea5e9 0%, #24e4ff 52%, #ffca2c 100%);--el-pill-bg: linear-gradient(180deg, #d8fff8 0%, #98f2e8 100%);--el-pill-fg: #0b1929;--el-pill-bg-dark: linear-gradient(180deg, rgba(58, 146, 154, .84) 0%, rgba(30, 82, 98, .9) 100%);--el-tint: #54f0e0}.ac-body[data-el=solar]{--el-pri: #ff3454;--el-sec: #ffbe2e;--el-deep: #7a0c26;--el-hot: #fff6dc;--el-glow: rgba(255, 62, 86, .5);--el-glow-soft: rgba(255, 118, 46, .24);--el-grad: linear-gradient(100deg, #cf1240 0%, #ff3856 50%, #ffbe2e 100%);--el-pill-bg: linear-gradient(180deg, #ffefc2 0%, #ffba66 100%);--el-pill-fg: #240810;--el-pill-bg-dark: linear-gradient(180deg, rgba(196, 42, 66, .86) 0%, rgba(114, 18, 38, .92) 100%);--el-tint: #ffae68}.chip{border:1.5px solid var(--line);box-shadow:none;background:var(--surface);color:var(--muted);transition:border-color .14s ease,color .14s ease,box-shadow .14s ease,transform .1s ease}.chip:hover{color:var(--ink);border-color:var(--el-pri);box-shadow:0 0 12px var(--el-glow-soft);transform:translateY(-1px)}.chip:active{transform:translateY(0)}.unleash{background:var(--shell-bg);border:2px solid var(--el-pri);border-radius:999px;padding:13px 40px;font-size:18px;font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:#fff;box-shadow:0 0 24px var(--el-glow),var(--shell-spec);transition:transform .11s cubic-bezier(.2,1.6,.4,1),box-shadow .16s ease,border-color .16s ease}.unleash:hover{border-color:var(--el-sec);box-shadow:0 0 32px var(--el-glow),inset 0 0 16px var(--el-glow-soft);transform:translateY(-1px)}.unleash.down{transform:translateY(2px) scale(.97);box-shadow:0 0 38px var(--el-glow),inset 0 0 22px var(--el-glow-soft)}.clash .rail{border:2px solid var(--shell-border);background:var(--shell-bg);box-shadow:var(--shell-spec)}.clash .thumb{border:2px solid var(--el-pri);box-shadow:0 0 14px var(--el-glow),inset 0 1px #ffffff47}.clash .val{background:var(--shell-bg);color:#fff;border:1.8px solid var(--el-pri);border-radius:999px;padding:3px 12px;font-style:normal;font-size:14px;transform:translate(-50%);box-shadow:0 0 16px var(--el-glow)}.clash .val.red-lead{border-color:var(--el-sec);box-shadow:0 0 18px var(--el-glow)}.parry-row{background:var(--shell-bg);border:2px solid var(--shell-border);box-shadow:var(--shell-spec)}.parry-row.checked{border-color:var(--el-pri);box-shadow:0 0 22px var(--el-glow-soft),var(--shell-spec)}.parry-row.crushed{border-color:var(--el-sec);box-shadow:0 0 26px var(--el-glow),var(--shell-spec)}.parry-row .box .hot{stroke:var(--el-pri)}.parry-row.crushed .box .hot{stroke:var(--el-sec)}.parry-row .box svg{filter:drop-shadow(0 0 7px var(--el-glow))}.parry-tag.t-parry{background:var(--el-grad);border-color:#ffffff38;box-shadow:0 0 12px var(--el-glow)}.parry-tag.t-crush,.parry-tag.t-chain{background:var(--el-pill-bg);color:var(--el-pill-fg);border-color:#ffffff47;box-shadow:0 0 14px var(--el-glow)}.tp{border:2px solid var(--shell-border);background:var(--shell-bg);box-shadow:var(--shell-spec)}.tp[aria-checked=true]:not(.dashing){background:var(--el-grad);border-color:var(--el-pri);box-shadow:0 0 26px var(--el-glow),inset 0 1px 10px #ffffff59}.tp[aria-checked=true] .k{box-shadow:0 0 18px #fff,0 0 30px var(--el-glow)}.tabs{border:2px solid var(--shell-border);border-radius:16px;padding:5px;gap:5px;background:var(--shell-bg);box-shadow:var(--shell-spec)}.tabs button{font-size:13.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:9px 20px;min-width:102px;background:transparent;color:#d6e0f8a6;border:1.5px solid transparent;margin-right:0;border-radius:11px;transition:transform .14s ease,background .16s ease,color .16s ease,border-color .16s ease,box-shadow .16s ease}.tabs button:hover{color:#fff}.tabs button[aria-selected=true],.ac-body.dark .tabs button[aria-selected=true],.tabs button[data-stance=volt][aria-selected=true],.tabs button[data-stance=void][aria-selected=true]{color:#fff;background:#ffffff17;border-color:var(--el-pri);transform:translateY(0);box-shadow:0 0 20px var(--el-glow),inset 0 0 12px var(--el-glow-soft)}.ki input{font-size:15.5px;font-weight:700;padding:14px 18px;border:2px solid var(--shell-border);border-radius:15px;background:var(--shell-bg);color:#f4f7ff;box-shadow:var(--shell-spec);caret-color:var(--el-pri)}.ki input::placeholder{color:#bac6e88f;opacity:1}.ki input:focus,.ac-body.dark .ki input:focus{outline:none;border-color:var(--el-pri);box-shadow:0 0 24px var(--el-glow),inset 0 0 14px var(--el-glow-soft),var(--shell-spec)}.radio-wrap{width:min(350px,88vw);padding:16px 12px 16px 46px}.radio{gap:10px}.radio label{padding:10px 16px;border-radius:14px;background:var(--shell-bg);border:2px solid var(--shell-border);box-shadow:var(--shell-spec);color:#e8eeffd9;font-size:15.5px;font-weight:800;transition:border-color .16s ease,box-shadow .16s ease,color .16s ease,transform .12s ease}.radio label.lit{border-color:var(--el-pri);color:#fff;box-shadow:0 0 20px var(--el-glow-soft),var(--shell-spec)}.radio .dot{width:24px;height:24px;border:2px solid rgba(186,204,245,.42);background:#0c101ed9;box-shadow:none}.radio label.lit .dot{border-color:var(--el-pri);box-shadow:0 0 12px var(--el-glow)}.radio .dot:after,.radio label[data-el=Volt] .dot:after,.radio label[data-el=Gale] .dot:after{inset:4px;background:var(--el-pri);box-shadow:0 0 10px var(--el-glow)}.seal-btn{border:2px solid var(--shell-border);background:var(--shell-bg);box-shadow:var(--shell-spec)}.seal-btn .seal-fill{background:var(--el-grad);opacity:.42;box-shadow:0 0 16px var(--el-glow)}.seal-btn.charging,.seal-btn.imploding,.seal-btn.done{border-color:var(--el-pri);box-shadow:0 0 28px var(--el-glow),var(--shell-spec);transform:translateY(-2px)}.seal-btn.done .en{color:var(--el-hot);text-shadow:0 0 12px var(--el-glow)}.nm{border:1.5px solid var(--line);border-radius:18px;background:#0e12220a;box-shadow:none}.ac-body.dark .nm{background:#1014266b;border-color:#ffffff1a}.nm .cutin{background:var(--el-grad);border-top-color:#fff;border-bottom-color:var(--el-sec);box-shadow:0 0 28px var(--el-glow)}.nm .toast{background:var(--shell-bg);border:2px solid var(--el-pri);border-radius:16px;box-shadow:0 0 24px var(--el-glow),var(--shell-spec)}.nm .toast .ico{background:var(--el-grad);border:1.5px solid rgba(255,255,255,.45);box-shadow:0 0 14px var(--el-glow)}.nm .toast b{font-style:normal;transform:none;text-shadow:0 0 12px var(--el-glow)}.nm .toast .x:hover{background:var(--el-pri)}.nm-send{border:1.5px solid var(--shell-border);border-radius:999px;background:var(--shell-bg);color:#f4f7ff;padding:8px 18px;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;box-shadow:var(--shell-spec)}.nm-send:hover{border-color:var(--el-pri);box-shadow:0 0 16px var(--el-glow-soft),var(--shell-spec);transform:translateY(-1px)}.drop-zone{background:var(--shell-bg);border-color:var(--shell-border);box-shadow:var(--shell-spec)}.drop-zone:before{border-color:var(--el-glow-soft)}.drop-zone svg{stroke:var(--el-tint)}.drop-zone:hover,.drop-zone.hover{border-color:var(--el-pri);box-shadow:0 0 26px var(--el-glow),inset 0 0 20px var(--el-glow-soft)}.drop-zone.hover:before{border-color:var(--el-pri)}.drop-zone.locking{border-color:var(--el-sec);box-shadow:0 0 38px var(--el-glow),inset 0 0 30px var(--el-glow-soft)}.drop-file{background:var(--shell-bg);border-color:var(--el-pri);box-shadow:0 0 18px var(--el-glow-soft),var(--shell-spec)}.drop-file .df-ico{stroke:var(--el-tint)}.drop-file .df-hint{color:var(--el-tint)}.drop-file.dragging{border-color:var(--el-sec);box-shadow:0 0 30px var(--el-glow),inset 0 0 14px var(--el-glow-soft)}.drop-file.dissolving{background:var(--el-grad);box-shadow:0 0 42px var(--el-glow),inset 0 0 22px #ffffffd9}.drop-verified{background:var(--shell-bg);border-color:var(--el-pri);box-shadow:0 0 24px var(--el-glow),var(--shell-spec)}.drop-verified .dv-crest{filter:drop-shadow(0 0 8px var(--el-glow))}.copy-bar{background:var(--shell-bg);border-color:var(--shell-border);box-shadow:var(--shell-spec)}.copy-code .cc-cmd{color:var(--el-tint)}.copy-bar.stance{border-color:var(--el-pri);box-shadow:0 0 24px var(--el-glow),inset 0 0 16px var(--el-glow-soft)}.copy-bar.cleaving{border-color:var(--el-sec);box-shadow:0 0 34px var(--el-glow)}.copy-bar.copied{border-color:var(--el-pri);box-shadow:0 0 18px var(--el-glow-soft),var(--shell-spec)}.copy-btn:hover,.copy-bar.stance .copy-btn{border-color:var(--el-pri);box-shadow:0 0 18px var(--el-glow),inset 0 0 12px var(--el-glow-soft)}.copy-btn.copied{border-color:var(--el-sec);background:var(--el-pill-bg);color:var(--el-pill-fg);box-shadow:0 0 22px var(--el-glow)}.ac-body.dark .copy-btn.copied{border-color:var(--el-sec);background:var(--el-pill-bg-dark);color:#fff;box-shadow:0 0 24px var(--el-glow),inset 0 0 12px var(--el-glow-soft)}.ac-body.dark{--shell-bg: linear-gradient(155deg, rgba(20, 26, 52, .68) 0%, rgba(10, 13, 28, .78) 100%);--shell-border: rgba(186, 206, 255, .3);--shell-spec: inset 0 1px 0 rgba(242, 248, 255, .24), inset 0 -1px 0 rgba(255, 255, 255, .06), inset 0 -4px 14px rgba(0, 0, 0, .52)}.unleash,.clash .rail,.meter .pill,.parry-row,.tp,.tabs,.ki input,.radio label,.seal-btn,.nm .toast,.drop-zone,.drop-verified,.copy-bar{backdrop-filter:blur(14px) saturate(1.45);-webkit-backdrop-filter:blur(14px) saturate(1.45)}.ac-body.dark .meter .pill{background:var(--shell-bg);border-color:var(--shell-border);box-shadow:var(--shell-spec),0 0 22px var(--el-glow-soft)}.meter .fill,.meter.l2 .fill,.meter.l3 .fill{background:linear-gradient(108deg,transparent 0 32%,rgba(255,255,255,.72) 46%,rgba(255,255,255,0) 58%) 0 0 / 128px 100% repeat-x,var(--el-grad);box-shadow:inset 0 2px #ffffff5c,0 0 20px var(--el-glow)}.meter .lv{color:var(--el-hot);text-shadow:0 2px 0 var(--shadow-ink),0 0 18px var(--el-glow)}.meter .num{mix-blend-mode:normal;font-family:var(--font-anime);color:#fff;text-shadow:var(--ink-stroke-sm),0 0 8px rgba(0,0,0,.65)}.tabs-wrap [role=tabpanel]{position:relative;z-index:4;margin-top:26px}.ac-body{--font-anime: "Noto Sans CJK JP Black", "Noto Sans JP", "Arial Black", "Impact", ui-sans-serif, system-ui, sans-serif;--ink-stroke: -1.5px -1.5px 0 #090612, 1.5px -1.5px 0 #090612, -1.5px 1.5px 0 #090612, 2px 2.5px 0 #090612;--ink-stroke-sm: -1px -1px 0 #090612, 1px -1px 0 #090612, -1px 1px 0 #090612, 1.5px 1.8px 0 #090612}.unleash{font-family:var(--font-anime);font-size:22px;font-weight:900;font-style:italic;letter-spacing:.09em;padding:13px 46px 13px 40px;border-radius:5px 22px;transform:skew(-10deg);text-shadow:var(--ink-stroke),0 0 14px var(--el-glow);box-shadow:0 0 26px var(--el-glow),inset 0 1px #ffffff57,inset 0 -4px 14px #0000009e}.unleash:before{content:"";position:absolute;left:7px;top:7px;bottom:7px;width:4.5px;border-radius:2px;background:var(--el-grad);box-shadow:0 0 12px var(--el-glow),0 0 4px #fff;pointer-events:none}.unleash:hover{transform:skew(-12deg) translateY(-2px) scale(1.03);border-color:var(--el-sec);box-shadow:0 0 34px var(--el-glow),inset 0 0 18px var(--el-glow-soft)}.unleash.down{transform:skew(-14deg) translateY(2px) scale(.96,.92);box-shadow:0 0 42px var(--el-glow),inset 0 0 24px var(--el-glow-soft)}.unleash.rebound{transform:skew(-7deg) translateY(-4px) scale(1.04,1.07)}.clash .rail{left:38px;right:38px;top:107px;height:10px;border:1px solid rgba(154,178,236,.16);background:#0a0e1c57;box-shadow:none;opacity:.45;transition:opacity .18s ease}.clash.ovp-cyan .rail,.clash.ovp-red .rail,.clash.brk-cyan .rail,.clash.brk-red .rail{opacity:0;border-color:transparent;box-shadow:none;animation:none}.clash .val{font-family:var(--font-anime);font-size:16px;font-weight:900;font-style:italic;letter-spacing:.05em;padding:4px 18px 4px 13px;border-radius:4px 14px;border:2px solid var(--el-pri);text-shadow:var(--ink-stroke-sm),0 0 10px var(--el-glow);box-shadow:0 0 18px var(--el-glow),inset 0 1px #ffffff47}.parry-wrap{width:min(418px,92vw);padding:42px 18px 18px}.parry-row{border-radius:4px 16px;gap:12px;padding:10px 16px 10px 13px;overflow:hidden}.parry-row:before{content:"";position:absolute;left:0;top:0;bottom:0;width:3.5px;background:var(--el-grad);opacity:0;transition:opacity .16s ease;pointer-events:none}.parry-row.checked:before,.parry-row.crushed:before{opacity:1;box-shadow:0 0 10px var(--el-glow)}.parry-row .box{border-radius:4px 9px;transform:skew(-6deg)}.parry-row .box.punch{transform:skew(-10deg) scale(1.28) rotate(-4deg)}.parry-row .word{font-weight:850;letter-spacing:.01em;transition:transform .14s ease,text-shadow .14s ease}.parry-row.checked .word{font-style:italic;text-shadow:0 1px 0 #090612,0 0 12px var(--el-glow-soft)}.parry-tag{position:relative;flex:none;overflow:hidden;font-family:var(--font-anime);font-size:11px;font-weight:900;font-style:italic;letter-spacing:.07em;padding:4px 16px 4px 13px;border-radius:3px 11px;border:2px solid #0b0816;transform:skew(-12deg) scale(.75) translate(8px);text-shadow:var(--ink-stroke-sm);box-shadow:inset 0 1.5px #ffffff73,0 0 14px var(--el-glow)}.parry-tag:after{content:"";position:absolute;top:-4px;bottom:-4px;left:-35%;width:34%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skew(-22deg);pointer-events:none}.parry-tag.show{opacity:1;transform:skew(-12deg) scale(1) translate(0)}.parry-tag.show:after{animation:tag-sheen .62s ease-out 1}@keyframes tag-sheen{0%{left:-40%}to{left:125%}}.parry-tag.t-parry{background:var(--el-grad);color:#fff;border-color:#ffffff8c;text-shadow:var(--ink-stroke-sm),0 0 8px var(--el-glow)}.parry-tag.t-crush{background:linear-gradient(125deg,#ffe670,#ff9818 52%,#e8194a);color:#fff;border-color:#fff2b2;text-shadow:var(--ink-stroke-sm);box-shadow:inset 0 1.5px #ffffff8c,0 0 16px #ffa822b8}.parry-tag.t-chain{background:linear-gradient(125deg,#ffffff 0%,var(--el-sec) 52%,var(--el-pri) 100%);color:#fff;border-color:#fff;text-shadow:var(--ink-stroke-sm),0 0 10px var(--el-glow);box-shadow:inset 0 1.5px #ffffffb8,0 0 18px var(--el-glow)}.all-clear-pill{top:4px;right:20px;padding:5px 19px 5px 15px;border-radius:3px 13px;font-family:var(--font-anime);font-size:12.5px;font-weight:900;font-style:italic;letter-spacing:.1em;color:#fff;background:linear-gradient(115deg,var(--el-deep) 0%,var(--el-pri) 46%,var(--el-sec) 100%);border:2px solid #ffffff;text-shadow:var(--ink-stroke-sm),0 0 10px var(--el-glow);box-shadow:inset 0 2px #ffffff80,0 0 22px var(--el-glow),0 0 8px #ffffff73;transform:skew(-13deg) scale(.65) rotate(-2deg)}.all-clear-pill:before{content:"▸ ";color:var(--el-hot)}.all-clear-pill:after{content:" ◂";color:var(--el-hot)}.all-clear-pill.show{opacity:1;transform:skew(-13deg) scale(1) rotate(-2deg)}.tabs{border-radius:6px 18px;transform:skew(-5deg)}.tabs button{font-family:var(--font-anime);font-size:13.5px;font-weight:900;font-style:italic;letter-spacing:.08em;border-radius:4px 12px}.tabs button[aria-selected=true],.ac-body.dark .tabs button[aria-selected=true],.tabs button[data-stance=volt][aria-selected=true],.tabs button[data-stance=void][aria-selected=true]{text-shadow:var(--ink-stroke-sm),0 0 12px var(--el-glow)}.radio label{border-radius:4px 16px;font-family:var(--font-anime);font-style:italic;font-weight:900;letter-spacing:.04em}.radio label.lit{transform:skew(-4deg) translate(3px);text-shadow:var(--ink-stroke-sm),0 0 10px var(--el-glow)}.seal-btn{border-radius:6px 22px;transform:skew(-7deg)}.seal-btn .en{font-family:var(--font-anime);font-style:italic;font-weight:900;letter-spacing:.08em;text-shadow:var(--ink-stroke-sm),0 0 10px var(--el-glow)}.seal-btn.charging,.seal-btn.imploding,.seal-btn.done{transform:skew(-10deg) translateY(-2px)}.nm-send{font-family:var(--font-anime);font-style:italic;font-weight:900;letter-spacing:.07em;padding-left:16px;padding-right:20px;border-radius:4px 14px;transform:skew(-9deg);text-shadow:var(--ink-stroke-sm)}.nm-send:hover{transform:skew(-11deg) translateY(-1px)}.copy-btn{font-family:var(--font-anime);font-style:italic;font-weight:900;letter-spacing:.09em;padding-left:15px;padding-right:19px;border-radius:4px 12px;transform:skew(-9deg);text-shadow:var(--ink-stroke-sm)}.copy-btn:hover{transform:skew(-11deg) translateY(-1px)}.copy-btn.copied{color:#fff;background:var(--el-grad);border-color:#fff;text-shadow:var(--ink-stroke-sm),0 0 10px var(--el-glow)}@keyframes sakuga-rgb-hit{0%{filter:drop-shadow(-3.4px 0 0 rgba(255,34,96,.94)) drop-shadow(3.4px 0 0 rgba(46,240,255,.94)) brightness(1.2)}38%{filter:drop-shadow(2.2px -1px 0 rgba(255,34,96,.75)) drop-shadow(-2.2px 1px 0 rgba(46,240,255,.75)) brightness(1.08)}72%{filter:drop-shadow(-1.1px 0 0 rgba(255,34,96,.42)) drop-shadow(1.1px 0 0 rgba(46,240,255,.42))}to{filter:none}}.rgb-hit{animation:sakuga-rgb-hit .13s steps(3,end) 1}.cell{transform-style:preserve-3d;transform:rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));transition:transform .24s cubic-bezier(.2,.85,.3,1),border-color .18s ease,box-shadow .22s ease;will-change:transform}.cell:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:1;opacity:var(--glint, 0);background:radial-gradient(290px circle at var(--mx, 50%) var(--my, 50%),rgba(255,255,255,.14) 0%,var(--el-glow-soft) 28%,transparent 66%);transition:opacity .22s ease}.ac-body:not(.dark) .cell:after{background:radial-gradient(270px circle at var(--mx, 50%) var(--my, 50%),rgba(255,255,255,.52) 0%,var(--el-glow-soft) 26%,transparent 64%)}.cell>*{position:relative;z-index:2}.tabs{position:relative;overflow:visible}.tabs .tab-slider{position:absolute;top:4px;bottom:4px;left:4px;width:96px;z-index:1;border-radius:4px 12px;background:var(--el-grad);border:1.5px solid rgba(255,255,255,.72);box-shadow:0 0 22px var(--el-glow),inset 0 1.5px #ffffff8c;pointer-events:none;transition:left .24s cubic-bezier(.18,1.48,.34,1),width .24s cubic-bezier(.18,1.48,.34,1),box-shadow .18s ease}.tabs .tab-ghost{position:absolute;top:4px;bottom:4px;z-index:0;border-radius:4px 12px;pointer-events:none;mix-blend-mode:screen}.tabs button{position:relative;z-index:3;background:transparent!important;border-color:transparent!important;box-shadow:none!important}.tabs button[aria-selected=true],.ac-body.dark .tabs button[aria-selected=true],.tabs button[data-stance=volt][aria-selected=true],.tabs button[data-stance=void][aria-selected=true]{background:transparent!important;color:#fff!important;transform:translateY(-1px);box-shadow:none!important;text-shadow:var(--ink-stroke-sm),0 0 14px var(--el-glow)}.ki-combo{position:absolute;top:-4px;right:16px;z-index:10;display:flex;align-items:baseline;gap:5px;padding:4px 17px 4px 12px;border-radius:3px 12px;background:linear-gradient(125deg,rgba(16,14,34,.9) 0%,var(--el-deep) 65%,var(--el-pri) 100%);border:2px solid rgba(255,255,255,.72);box-shadow:0 0 20px var(--el-glow),inset 0 1px #ffffff73;transform:skew(-13deg) scale(.55) translateY(8px);opacity:0;pointer-events:none;transition:opacity .15s ease,transform .18s cubic-bezier(.2,1.85,.35,1),box-shadow .18s ease}.ki-combo.show{opacity:1;transform:skew(-13deg) scale(1) translateY(0)}.ki-combo.pop{transform:skew(-16deg) scale(1.22,.9) translateY(-3px);box-shadow:0 0 32px var(--el-glow),0 0 12px #fff}.ki-combo.finisher{background:linear-gradient(120deg,#ffffff 0%,var(--el-hot) 28%,var(--el-sec) 72%,var(--el-pri) 100%);border-color:#fff;box-shadow:0 0 36px var(--el-glow),0 0 18px #fff}.ki-combo .kc-lbl{font-family:var(--font-anime);font-style:italic;font-size:10px;font-weight:900;letter-spacing:.12em;color:var(--el-hot);text-shadow:var(--ink-stroke-sm)}.ki-combo .kc-num{font-family:var(--font-anime);font-style:italic;font-size:24px;line-height:1;font-weight:900;color:#fff;text-shadow:var(--ink-stroke),0 0 14px var(--el-glow)}.ki-combo .kc-hits{font-family:var(--font-anime);font-style:italic;font-size:11px;font-weight:900;letter-spacing:.08em;color:#fff;text-shadow:var(--ink-stroke-sm)}.nm .bisect-seam{position:absolute;left:-14%;right:-14%;top:50%;height:5px;z-index:12;pointer-events:none;border-radius:999px;background:linear-gradient(90deg,transparent 0%,var(--el-pri) 12%,#ffffff 48%,var(--el-sec) 86%,transparent 100%);box-shadow:0 0 16px #fff,0 0 30px var(--el-glow),0 0 48px var(--el-pri);transform:translateY(-50%) rotate(-10.5deg) scaleX(0);opacity:0}.nm .toast.half{box-shadow:0 0 22px var(--el-glow),inset 0 1px #ffffff5c}.ac-body .cell{padding:0;min-height:0;transform:none;will-change:auto}.ac-body .cell:after{display:none}.ac-body .cell-head,.ac-body .line{display:none}:host([status]) .ac-body .line{display:block}:host(:not([demo])) .ac-body :is(.meter-chips,.clash-chips,.seal-chips,.tp-chips,.parry-chips,.drop-chips,.copy-chips){display:none!important}:host(:not([demo])) .ac-body .drop-file{visibility:hidden;pointer-events:none}:host(:not([demo])) .ac-body .nm-send{display:none}';function De(){const A=document.documentElement,e={dark:A.dataset.auraTheme==="dark",stepped:A.dataset.auraMotion==="twos",el:H[A.dataset.auraElement]?A.dataset.auraElement:"arcane"},o=new Set,t=new Set;let s=null;ee(e.el),document.head.append(Object.assign(document.createElement("style"),{textContent:":where(html, body){overflow-x:clip}"}));let i=null;const a=c=>{c.adoptedStyleSheets!==void 0&&typeof CSSStyleSheet=="function"&&"replaceSync"in CSSStyleSheet.prototype?(i||(i=new CSSStyleSheet,i.replaceSync(oe)),c.adoptedStyleSheets=[i]):c.prepend(Object.assign(document.createElement("style"),{textContent:oe}))},n=c=>c==="thunder"?1:c==="solar"?2:0,l=()=>{for(const c of t)c({...e})};function f(c){e.dark=c==="dark"||c===!0;for(const y of o)y._applyTheme();s?.setTheme(e.dark),l()}function b(c){e.stepped=c==="twos"||c===!0;for(const y of o)y._applyMotion();s&&(s.stepped=e.stepped),l()}function v(c,{wave:y=!1}={}){const u=H[e.el],p=ee(c);e.el=p.id;for(const m of o)m._applyElement(p);return s?.setElement(p,{wave:y&&u.id!==p.id}),u.id!==p.id&&U.elementShift?.(p.id),l(),p.id}const r=".unleash, .meter .pill, .tp, .tabs, .ki input, .seal-btn, .toast, .drop-zone, .drop-verified, .copy-bar";function w(){s&&s.trackPills([...o].flatMap(c=>[...c.shadowRoot.querySelectorAll(r)]))}function h(c=!0){return c&&!s?(s=new Re,s.setSolo(!1),s.setTheme(e.dark),s.stepped=e.stepped,s.setElement(H[e.el]),w()):!c&&s&&(s.cv?.remove(),s.ok=!1,s=null),!!s}return addEventListener("resize",()=>{for(const c of o)c._layout();s&&(s.rectsDirty=!0)}),{version:"1.0.0",ELEMENTS:H,ELEMENT_KEYS:Ae,state:e,sound:U,instances:o,adopt:a,elStyleIdx:n,trackPills:w,setTheme:f,setMotion:b,setElement:v,get theme(){return e.dark?"dark":"paper"},get motion(){return e.stepped?"twos":"smooth"},get element(){return e.el},get muted(){return U.muted},set muted(c){U.muted=!!c,l()},field:h,get fieldOn(){return!!s},get glass(){return s},sounds(c){U.base=new URL(c,document.baseURI),U._loading=!1,U.buffers?.clear?.(),U.ctx&&U._loadSamples(U.ctx)},on(c){return t.add(c),()=>t.delete(c)},AuraLayer:ge,registerAura:ve,VfxCanvas:we,spawnSfx:Me,mountLiveSfx:Le,getElement:Ee}}const M=window.AuraClash||=De();function ze(A){return new Proxy(document,{get(e,o){if(o==="getElementById")return s=>A.getElementById(s);if(o==="querySelector")return s=>A.querySelector(s);if(o==="querySelectorAll")return s=>A.querySelectorAll(s);const t=Reflect.get(e,o);return typeof t=="function"?t.bind(e):t}})}class Fe extends HTMLElement{connectedCallback(){if(this._built){M.instances.add(this),M.trackPills();return}this._built=!0;const e=this.constructor,o=this.attachShadow({mode:"open"});M.adopt(o);const t=this._body=document.createElement("div");t.className="ac-body",t.innerHTML=`<section class="cell" data-k="${e.key}">${e.markup}</section><p class="sr" aria-live="polite"></p>`,o.append(t),this._cell=t.firstElementChild,this._live=t.lastElementChild,this._auras=[],this._fxs=[],this._layouts=[],M.instances.add(this),this._applyTheme(),this._applyMotion(),t.dataset.el=M.state.el;const s={},i=this,a={root:o,body:t,cell:this._cell,host:this,document:ze(o),soloKey:this.hasAttribute("featured")?e.key:null,state:M.state,ELEMENTS:M.ELEMENTS,getElement:M.getElement,elStyleIdx:M.elStyleIdx,sound:M.sound,spawnSfx:M.spawnSfx,mountLiveSfx:M.mountLiveSfx,layoutCallbacks:this._layouts,api:new Proxy(s,{set(l,f,b){l[f]=b;for(const[v,r]of Object.entries(Object.getOwnPropertyDescriptors(b)))v in e.prototype&&!(v in HTMLElement.prototype)||v in HTMLElement.prototype&&v!=="focus"&&v!=="blur"||Object.defineProperty(i,v,{...r,configurable:!0});return!0}}),makeAura:(l,f)=>{const b=M.registerAura(new M.AuraLayer(l,f));return b.dark=M.state.dark,b.stepped=M.state.stepped,b._followEl=f?.followElement!==!1,b._followEl&&M.ELEMENTS[M.state.el]&&b.setPalette(M.ELEMENTS[M.state.el].aura),f?.mode==="brushRibbon"&&(b.p2=M.elStyleIdx(M.state.el)),this._auras.push(b),b},makeFx:(l,f)=>{const b=new M.VfxCanvas(l,f);return b.dark=M.state.dark,b.stepped=M.state.stepped,this._fxs.push(b),b},shake(l,f=6,b=260){l?.animate([{transform:`translate(${f}px, ${-f*.7}px)`},{transform:`translate(${-f*.9}px, ${f*.6}px)`},{transform:`translate(${f*.65}px, ${f*.4}px)`},{transform:`translate(${-f*.4}px, ${-f*.3}px)`},{transform:"translate(0, 0)"}],{duration:b,easing:"linear"})},flashHot:(l,f=900)=>{l?.classList.add("hot"),this.classList.add("aura-hot"),this.style.zIndex="6",clearTimeout(this._hotTimer),this._hotTimer=setTimeout(()=>{l?.classList.remove("hot"),this.classList.remove("aura-hot"),this.style.zIndex=""},f)},rgbRecoil(l){l&&(l.classList.remove("rgb-hit"),l.offsetWidth,l.classList.add("rgb-hit"),clearTimeout(l._rgbTimer),l._rgbTimer=setTimeout(()=>l.classList.remove("rgb-hit"),155))},emit:(l,f)=>this.dispatchEvent(new CustomEvent(l,{detail:f,bubbles:!0,composed:!0})),announce:l=>{this._live.textContent="",requestAnimationFrame(()=>{this._live.textContent=l})}};this._ctx=a;const n=this._cell.querySelector(".line");n&&new MutationObserver(()=>this.dispatchEvent(new CustomEvent("aura-status",{detail:n.textContent,bubbles:!0,composed:!0}))).observe(n,{childList:!0,characterData:!0,subtree:!0}),this.setup(a),this.bridge?.(a),new ResizeObserver(()=>this._layout()).observe(this),M.trackPills()}disconnectedCallback(){M.instances.delete(this),M.trackPills()}_layout(){cancelAnimationFrame(this._lr),this._lr=requestAnimationFrame(()=>{for(const e of this._layouts)e();M.glass&&(M.glass.rectsDirty=!0)})}_applyTheme(){this._body?.classList.toggle("dark",M.state.dark);for(const e of this._auras||[])e.dark=M.state.dark;for(const e of this._fxs||[])e.dark=M.state.dark}_applyMotion(){for(const e of this._auras||[])e.stepped=M.state.stepped;for(const e of this._fxs||[])e.stepped=M.state.stepped}_applyElement(e){if(!this._body)return;this._body.dataset.el=e.id;for(const t of this._auras)t._followEl!==!1&&t.setPalette(e.aura),t.mode===8&&(t.p2=M.elStyleIdx(e.id));const o=["dv-cr-0","dv-cr-1","dv-cr-2"].map(t=>this.shadowRoot.getElementById(t));[e.hex.crest0,e.hex.crest1,e.hex.crest2].forEach((t,s)=>o[s]?.setAttribute("stop-color",t)),this.onElement?.(e)}}function _e(A,e){return customElements.get(A)||customElements.define(A,e),e}export{Fe as A,_e as d};
