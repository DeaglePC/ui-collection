import{A as ze,d as Ne}from"./runtime-Cj9diCct.js";const xe=`#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 pos = vec2((gl_VertexID & 1) * 2 - 1, (gl_VertexID & 2) - 1);
  vUv = pos * 0.5 + 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}`,Ge=`#version 300 es
precision highp float;
in vec2 vUv;
layout(location = 0) out vec4 oScene;
layout(location = 1) out vec4 oGlow;

uniform vec2 uRes;
uniform float uTime;
uniform float uDark;
uniform float uStanceA;
uniform float uCleaveU;
uniform float uCopiedA;

uniform int uBoltCount;
uniform int uFlareCount;
uniform sampler2D uBoltTex;
uniform sampler2D uFlareTex;
uniform vec3 uElPri;
uniform vec3 uElSec;
uniform vec3 uElDeep;
uniform vec3 uElHot;
uniform vec3 uElInk;
uniform vec3 uElArc;

// --- Fast 2D Simplex Noise + FBM ---
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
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
float fbm2(vec2 p) {
  float v = 0.0, a = 0.55;
  mat2 r = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 2; i++) {
    v += a * (0.5 + 0.5 * snoise(p));
    p = r * p * 2.04 + vec2(9.2, 4.7);
    a *= 0.5;
  }
  return v;
}
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}
float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
  return length(pa - ba * h);
}
float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Porter-Duff safe blend onto sc (never darkens transparent Warm Paper toward black!)
void overMix(inout vec4 sc, vec3 col, float a) {
  if (a <= 0.001) return;
  float ac = clamp(a, 0.0, 1.0);
  sc.rgb = mix(sc.a > 0.001 ? sc.rgb : col, col, ac);
  sc.a = max(sc.a, ac);
}

// Evaluate GPU HDR SDF Lightning segments (layer 0: cyan ground-arc, layer 1: fine gold forks)
vec3 evalBolts(vec2 p, float layerFilter, float tStep, bool includeFlares) {
  if (uBoltCount <= 0 && (!includeFlares || uFlareCount <= 0)) return vec3(0.0);
  vec2 warp = vec2(
    snoise(p * 0.064 + vec2(tStep * 3.7, tStep * 1.9)),
    snoise(p * 0.064 + vec2(-tStep * 2.9 + 19.3, tStep * 4.1))
  );
  vec2 pw = p + warp * 1.5;

  float coreAcc = 0.0;
  float sheathAcc = 0.0;
  float auraAcc = 0.0;

  for (int i = 0; i < 96; i++) {
    if (i >= uBoltCount) break;
    vec4 ab = texelFetch(uBoltTex, ivec2(i, 0), 0);
    vec4 pr = texelFetch(uBoltTex, ivec2(i, 1), 0);
    if (abs(pr.w - layerFilter) > 0.25) continue;

    vec2 a = ab.xy;
    vec2 b = ab.zw;
    vec2 lo = min(a, b) - 96.0;
    vec2 hi = max(a, b) + 96.0;
    if (p.x < lo.x || p.x > hi.x || p.y < lo.y || p.y > hi.y) continue;

    vec2 ba = b - a;
    float ba2 = max(dot(ba, ba), 0.001);
    float hu = clamp(dot(p - a, ba) / ba2, 0.0, 1.0);
    float du = length((p - a) - ba * hu);
    float hw0 = clamp(dot(pw - a, ba) / ba2, 0.0, 1.0);
    float dw = length((pw - a) - ba * hw0);

    float w = mix(pr.x, pr.y, hu);
    float tipPin = smoothstep(0.0, 1.35, w);
    float df = mix(du, dw, tipPin * 0.65);
    float inten = pr.z;

    float hw = max(0.22, w * 0.5);
    float cVal = smoothstep(hw * 0.96 + 0.42, hw * 0.14, df) * inten * smoothstep(0.04, 0.55, w + 0.12);
    float sRad = hw * 1.24 + mix(2.2, 2.8, uDark);
    float sVal = smoothstep(sRad + 1.15, hw * 0.55, df) * inten;
    float radFade = smoothstep(88.0, 16.0, df);
    float aVal = (1.0 / (1.0 + pow(df / (hw * 1.4 + 3.6), 1.8))) * radFade * inten * smoothstep(0.04, 1.0, w + 0.35);

    coreAcc += cVal;
    sheathAcc = max(sheathAcc, sVal) + sVal * 0.14;
    auraAcc += aVal * 0.52;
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
      float starH = exp(-abs(q.y) / (r * 0.09 + 0.35)) * exp(-abs(q.x) / (r * 0.88));
      float starV = exp(-abs(q.x) / (r * 0.09 + 0.35)) * exp(-abs(q.y) / (r * 0.88));
      float orb = exp(-(dist * dist) / (r * r * 0.25));
      coreAcc += (orb * 1.15 + (starH + starV) * 0.56) * fFade * fl.w;
      sheathAcc += (orb * 0.95 + (starH + starV) * 0.86) * fFade * fl.w;
      auraAcc += exp(-dist / (r * 0.72)) * fFade * fl.w * 0.74;
    }
  }

  return vec3(coreAcc, sheathAcc, auraAcc);
}

void compositeBoltLayer(vec3 lf, vec3 coreCol, vec3 outCol, vec3 glowCol, vec3 inkCol, float alphaMask, inout vec4 sc, inout vec3 glw) {
  if (alphaMask <= 0.005) return;
  float cE = lf.x * alphaMask;
  float sE = lf.y * alphaMask;
  float aE = lf.z * alphaMask;
  if (cE + sE + aE < 0.004) return;

  if (uDark > 0.5) {
    vec3 hdr = coreCol * (cE * 4.0) + outCol * (sE * 2.1) + glowCol * (aE * 0.95);
    float cov = clamp(max(cE * 1.35, sE * 0.96) + aE * 0.28, 0.0, 1.0);
    sc.rgb = mix(sc.rgb, hdr, cov) + hdr * 0.38 * alphaMask;
    sc.a = max(sc.a, cov);
    glw += coreCol * (cE * 1.8) + outCol * (sE * 1.35) + glowCol * (aE * 0.92);
  } else {
    float auraCov = clamp(aE * 0.32, 0.0, 0.44);
    float inkCov  = clamp(smoothstep(0.14, 0.42, sE), 0.0, 0.92);
    float outCov  = clamp(smoothstep(0.32, 0.76, sE) * 1.15, 0.0, 1.0);
    float coreCov = clamp(cE * 1.34, 0.0, 1.0);
    overMix(sc, glowCol * 1.06, auraCov * (1.0 - inkCov));
    overMix(sc, inkCol, inkCov * (1.0 - outCov));
    overMix(sc, outCol * 1.10, outCov);
    overMix(sc, coreCol * 1.32, coreCov);
    glw += outCol * (sE * 0.72 + aE * 0.44) + coreCol * (cE * 0.32);
  }
}

void main() {
  vec2 p = (vUv - 0.5) * uRes;
  p.y = -p.y;

  vec2 edgeD = (uRes * 0.5 - abs(p)) / 36.0;
  float edgeMask = smoothstep(0.0, 1.0, min(edgeD.x, edgeD.y));

  vec4 sc = vec4(0.0);
  vec3 glw = vec3(0.0);
  float t = uTime;
  float tStep = floor(t * 14.0);

  // =========================================================================
  // STAGE 01 · THUNDERCLAP STANCE (CONCENTRIC CYAN FLOOR RING + GROUND-ARC BOLTS!)
  // =========================================================================
  if (uStanceA > 0.01) {
    float st = uStanceA;
    vec2 fc = vec2(-22.0, 96.0);
    vec2 fq = p - fc;

    // 1. Soft upward volumetric element floor bounce tightly localized above the floor ring!
    float vUp = exp(-pow(fq.x / 88.0, 2.0)) * (1.0 - smoothstep(-8.0, 14.0, fq.y)) * smoothstep(-96.0, -10.0, fq.y) * st;
    if (vUp > 0.004) {
      vec3 bC = mix(uElPri, mix(uElPri, uElHot, 0.14), uDark);
      if (uDark > 0.5) {
        sc.rgb += bC * (vUp * 0.34);
        sc.a = max(sc.a, clamp(vUp * 0.38, 0.0, 1.0));
        glw += bC * (vUp * 0.65);
      } else {
        overMix(sc, bC, vUp * 0.14);
        glw += bC * (vUp * 0.18);
      }
    }

    // 2. Three nested 3D perspective electric floor rings (5:1 foreshortened, strictly bounded!)
    float pulse = 0.97 + 0.03 * sin(t * 12.0);
    vec2 rOuter = vec2(114.0, 22.5) * pulse;
    vec2 rMid   = vec2( 76.0, 15.0) * pulse;
    vec2 rInner = vec2( 36.0,  7.2) * (0.95 + 0.05 * cos(t * 15.0));

    float ellNorm = length(fq / rOuter);
    if (ellNorm < 1.65) {
      float ringBound = 1.0 - smoothstep(1.12, 1.60, ellNorm);
      float dR1 = abs(length(fq / rOuter) - 1.0) * (1.0 / max(0.0001, length(fq / (rOuter * rOuter))));
      float dR2 = abs(length(fq / rMid)   - 1.0) * (1.0 / max(0.0001, length(fq / (rMid * rMid))));
      float dR3 = abs(length(fq / rInner) - 1.0) * (1.0 / max(0.0001, length(fq / (rInner * rInner))));

      float r1 = (1.0 - smoothstep(1.0, 4.2, dR1)) * ringBound * st;
      float r2 = (1.0 - smoothstep(0.9, 3.4, dR2)) * ringBound * st;
      float r3 = (1.0 - smoothstep(0.7, 2.6, dR3)) * ringBound * st;
      float rCore = max(1.0 - smoothstep(0.3, 1.9, dR1), max(1.0 - smoothstep(0.25, 1.5, dR2), 1.0 - smoothstep(0.2, 1.3, dR3))) * ringBound * st;
      float rAll = max(r1, max(r2, r3));
      float dMin = min(dR1, min(dR2, dR3));
      float rHalo = exp(-dMin / 8.5) * (1.0 - smoothstep(6.0, 34.0, dMin)) * ringBound * st;

      if (rAll > 0.005 || rHalo > 0.005) {
        vec3 ringCol = mix(uElPri * 0.94, mix(uElPri, uElHot, 0.16), uDark);
        if (uDark > 0.5) {
          sc.rgb += ringCol * (rHalo * 0.65 + rAll * 1.85) + (uElHot * 3.2) * rCore;
          sc.a = max(sc.a, clamp(rAll * 0.96 + rHalo * 0.42, 0.0, 1.0));
          glw += ringCol * (rHalo * 1.15 + rAll * 1.75) + mix(uElPri, uElHot, 0.55) * (rCore * 2.1);
        } else {
          float inkRing = (1.0 - smoothstep(3.2, 5.2, dMin)) * ringBound * st * 0.62;
          overMix(sc, uElDeep * 1.1, inkRing);
          overMix(sc, ringCol * 1.08, clamp(rAll * 0.96, 0.0, 1.0));
          overMix(sc, uElHot * 1.32, clamp(rCore * 0.92, 0.0, 1.0));
          glw += ringCol * (rAll * 0.68 + rHalo * 0.32);
        }
      }
    }

    // 3. Layer 0: Hero primary lightning grounding from above into floor ring!
    vec3 lfCyan = evalBolts(p, 0.0, tStep, true);
    vec3 cCore = uElHot;
    vec3 cOut  = uDark > 0.5 ? mix(uElPri, uElHot, 0.12) : uElPri * 0.92;
    vec3 cGlow = uDark > 0.5 ? uElPri : mix(uElPri, uElHot, 0.14);
    vec3 cInk  = uElInk;
    compositeBoltLayer(lfCyan, cCore, cOut, cGlow, cInk, st, sc, glw);

    // 4. Layer 1: Secondary razor-thin accent lightning forks!
    vec3 lfGold = evalBolts(p, 1.0, tStep, false);
    vec3 gCore = uElHot;
    vec3 gOut  = uDark > 0.5 ? mix(uElSec, uElHot, 0.10) : uElSec * 0.92;
    vec3 gGlow = uElSec;
    vec3 gInk  = uElInk;
    compositeBoltLayer(lfGold, gCore, gOut, gGlow, gInk, st, sc, glw);
  }

  // =========================================================================
  // STAGE 02 · THUNDERCLAP FLASH-CLEAVE (HORIZONTAL LASER SMEAR + ORBITAL SLASH ARCS + Z-CLEAVE!)
  // =========================================================================
  if (uCleaveU >= 0.0 && uCleaveU < 1.0) {
    float u = uCleaveU;
    float env = (u < 0.06) ? (u / 0.06) : (1.0 - pow(max(0.0, (u - 0.52) / 0.48), 1.55));
    float sweepEase = 1.0 - pow(1.0 - min(1.0, u * 3.8), 3.0);

    // --- PASS 2A: BLINDING HORIZONTAL LASER SPEED-SMEAR ACROSS COPY BAR! ---
    float smEnv = (u < 0.045) ? (u / 0.045) : (1.0 - pow(max(0.0, (u - 0.36) / 0.64), 1.4));
    if (smEnv > 0.01 && abs(p.y) < 42.0) {
      float halfLen = mix(110.0, 295.0, sweepEase);
      float xNorm = abs(p.x + 12.0) / max(1.0, halfLen);
      float taper = pow(max(0.0, 1.0 - xNorm), 1.35);
      float f0 = exp(-pow(p.y / (5.2 * taper + 0.55), 2.0));
      float f1 = exp(-pow((p.y + 8.5) / (2.4 * taper + 0.35), 2.0)) * 0.72;
      float f2 = exp(-pow((p.y - 8.0) / (2.5 * taper + 0.35), 2.0)) * 0.76;
      float f3 = exp(-pow((p.y + 15.5) / (1.5 * taper + 0.28), 2.0)) * 0.46;
      float f4 = exp(-pow((p.y - 14.5) / (1.5 * taper + 0.28), 2.0)) * 0.46;
      float streak = clamp((f0 * 1.25 + f1 + f2 + f3 + f4) * taper * smEnv, 0.0, 1.4);
      float coreH = clamp(exp(-pow(p.y / (2.2 * taper + 0.3), 2.0)) * taper * smEnv, 0.0, 1.0);
      if (streak > 0.005) {
        vec3 sCol = uDark > 0.5 ? mix(uElPri, uElHot, 0.14) : uElPri * 0.94;
        if (uDark > 0.5) {
          sc.rgb += sCol * (streak * 1.95) + (uElHot * 3.8) * coreH;
          sc.a = max(sc.a, clamp(streak * 0.94, 0.0, 1.0));
          glw += sCol * (streak * 1.85) + mix(uElPri, uElHot, 0.55) * (coreH * 2.8);
        } else {
          overMix(sc, sCol * 1.08, clamp(streak * 0.90, 0.0, 0.96));
          overMix(sc, uElHot * 1.38, clamp(coreH * 0.95, 0.0, 1.0));
          glw += sCol * (streak * 0.72 + coreH * 0.45);
        }
      }
    }

    // --- PASS 2B: DUAL COUNTER-CURVED ANIME CEL-SHADED ORBITAL SLASH RIBBONS! ---
    if (env > 0.01) {
      float arcSpin = u * 0.85;
      vec2 ap = rot2(p - vec2(4.0, 2.0), 0.38 - arcSpin * 0.30);
      vec2 eR1 = vec2(196.0, 96.0) * (0.82 + 0.22 * sweepEase);
      vec2 eR2 = vec2(170.0, 74.0) * (0.84 + 0.20 * sweepEase);

      float eNorm1 = length(ap / eR1);
      float eNorm2 = length(ap / eR2);
      if (eNorm1 < 1.45 && eNorm2 > 0.55) {
        float eAng = atan(ap.y / eR1.y, ap.x / eR1.x);
        float sD1 = (eNorm1 - 1.0) / max(0.0001, length(ap / (eR1 * eR1)));
        float sD2 = (eNorm2 - 1.0) / max(0.0001, length(ap / (eR2 * eR2)));
        float flk = snoise(vec2(eAng * 5.0 + u * 6.0, 2.3)) * 2.2;

        float a1 = mod(eAng + 3.05 + 6.283185, 6.283185);
        float span1 = smoothstep(0.0, 0.55, a1) * (1.0 - smoothstep(1.95, 2.85, a1));
        float w1 = (11.0 * pow(span1, 0.72) + 0.15) * env;

        float a2 = mod(eAng - 0.12 + 6.283185, 6.283185);
        float span2 = smoothstep(0.0, 0.55, a2) * (1.0 - smoothstep(1.90, 2.80, a2));
        float w2 = (10.5 * pow(span2, 0.72) + 0.15) * env;

        float a3 = mod(eAng - 0.55 + 6.283185, 6.283185);
        float span3 = smoothstep(0.0, 0.40, a3) * (1.0 - smoothstep(1.30, 2.05, a3));
        float w3 = (4.2 * pow(span3, 0.75) + 0.15) * env;

        float d1 = abs(sD1 + flk * 0.35);
        float d2 = abs(sD2 - flk * 0.35);
        float d3 = abs(sD1 - 13.5);

        float m1 = (1.0 - smoothstep(max(0.2, w1 * 0.72), w1 + 1.2, d1)) * step(0.015, span1);
        float m2 = (1.0 - smoothstep(max(0.2, w2 * 0.72), w2 + 1.2, d2)) * step(0.015, span2);
        float m3 = (1.0 - smoothstep(max(0.2, w3 * 0.65), w3 + 1.1, d3)) * step(0.015, span3);

        float lead1 = smoothstep(w1 * 0.35, -w1 * 0.55, sD1) * m1;
        float lead2 = smoothstep(w2 * 0.35, -w2 * 0.55, sD2) * m2;
        float arcM = max(m1, max(m2, m3));
        float leadM = max(lead1, lead2);

        if (arcM > 0.005) {
          vec3 backC = uElArc;
          vec3 leadC = uElSec;
          vec3 hotC  = uElHot;
          if (uDark > 0.5) {
            vec3 aCol = mix(backC, leadC, clamp(leadM * 1.15, 0.0, 1.0));
            sc.rgb = mix(sc.rgb, aCol * 1.95, clamp(arcM * 0.92, 0.0, 1.0)) + hotC * (pow(leadM, 2.2) * 1.6);
            sc.a = max(sc.a, clamp(arcM * 0.96, 0.0, 1.0));
            glw += mix(backC, leadC, leadM) * (arcM * 1.35) + hotC * (pow(leadM, 2.0) * 0.95);
          } else {
            float backInk1 = smoothstep(w1 * 0.35, w1 * 0.75, sD1) * (1.0 - smoothstep(w1 + 0.5, w1 + 3.2, sD1)) * step(0.04, span1);
            float backInk2 = smoothstep(w2 * 0.35, w2 * 0.75, sD2) * (1.0 - smoothstep(w2 + 0.5, w2 + 3.2, sD2)) * step(0.04, span2);
            float thinIn1  = (1.0 - smoothstep(0.0, 1.5, abs(sD1 + w1 * 0.85))) * step(0.08, span1);
            float thinIn2  = (1.0 - smoothstep(0.0, 1.5, abs(sD2 + w2 * 0.85))) * step(0.08, span2);
            vec3 celFill = mix(backC, leadC, smoothstep(0.28, 0.55, leadM));
            celFill = mix(celFill, hotC * 1.18, smoothstep(0.72, 0.92, leadM));
            overMix(sc, celFill, clamp(arcM * 0.96, 0.0, 1.0));
            overMix(sc, uElInk * 0.65, clamp(max(max(backInk1, backInk2), max(thinIn1, thinIn2) * 0.75), 0.0, 0.96));
            glw += leadC * (arcM * 0.42 + leadM * 0.28);
          }
        }
      }
    }

    // --- PASS 2C: BLAZING HDR Z-LIGHTNING CLEAVE AURA & ANAMORPHIC FLARE! ---
    if (env > 0.01) {
      float zSc = 0.74 + 0.32 * sweepEase;
      vec2 z0 = vec2(-64.0, -48.0) * zSc;
      vec2 z1 = vec2( 78.0, -78.0) * zSc;
      vec2 z2 = vec2(-78.0,  78.0) * zSc;
      vec2 z3 = vec2( 62.0,  46.0) * zSc;

      float dZ1 = sdSegment(p, z0, z1);
      float dZ2 = sdSegment(p, z1, z2);
      float dZ3 = sdSegment(p, z2, z3);
      float dZ = min(dZ2 * 0.88, min(dZ1, dZ3));

      float zGlow = exp(-dZ / 15.0) * (1.0 - smoothstep(10.0, 74.0, dZ)) * env;
      float zHot  = (1.0 - smoothstep(1.5, 10.5, dZ)) * env;

      vec2 fp = p;
      float fH = exp(-abs(fp.y) / 3.0) * exp(-abs(fp.x) / (118.0 * env + 1.0)) * (1.0 - smoothstep(85.0, 260.0, abs(fp.x)));
      float fC = exp(-dot(fp, fp) / 620.0);
      float fl = (fH * 1.15 + fC * 1.30) * env;

      if (uDark > 0.5) {
        sc.rgb += uElSec * (zGlow * 1.35) + (uElHot * 3.8) * (zHot * 0.82 + fC * 0.90);
        sc.a = max(sc.a, clamp(zHot * 0.90 + zGlow * 0.50 + fl * 0.58, 0.0, 1.0));
        glw += uElSec * (zGlow * 1.70 + zHot * 2.0) + (uElHot * 2.5) * fl;
      } else {
        overMix(sc, uElSec, clamp(zGlow * 0.40, 0.0, 0.48));
        overMix(sc, uElHot * 1.32, clamp(zHot * 0.72, 0.0, 0.82));
        glw += uElSec * (zGlow * 0.58 + zHot * 0.78 + fl * 0.50);
      }
    }

    // --- PASS 2D: 16 FLYING SPARK NEEDLES BURSTING OFF THE CLEAVE! ---
    if (env > 0.02) {
      for (int k = 0; k < 16; k++) {
        float fk = float(k);
        float sa = hash11(fk * 13.7 + 1.2) * 6.283185;
        float dist0 = 32.0 + hash11(fk * 23.1) * 38.0;
        float dist1 = dist0 + (82.0 + hash11(fk * 31.7) * 76.0) * sweepEase;
        vec2 sp = vec2(cos(sa) * dist1 * 1.28, sin(sa) * dist1 * 0.58);
        vec2 dq = rot2(p - sp, -sa);
        float sLen = 8.0 + hash11(fk * 41.3) * 10.0;
        float sWid = 1.7 + hash11(fk * 19.9) * 1.1;
        if (abs(dq.x) > sLen * 1.8 || abs(dq.y) > sWid * 3.5) continue;
        float sm = exp(-pow(dq.x / sLen, 2.0)) * exp(-pow(dq.y / sWid, 2.0)) * env;
        if (sm > 0.01) {
          vec3 sCol = mix(uElArc, uElHot * 1.25, sm);
          if (uDark > 0.5) {
            sc.rgb += sCol * (sm * 2.2);
            sc.a = max(sc.a, clamp(sm * 0.95, 0.0, 1.0));
            glw += uElSec * (sm * 1.6);
          } else {
            overMix(sc, sCol, clamp(sm * 0.92, 0.0, 1.0));
            glw += uElSec * (sm * 0.55);
          }
        }
      }
    }
  }

  // =========================================================================
  // STAGE 03 · COPIED · EMBER AFTERGLOW (WHISPER-THIN HEAT-HAZE + BACKLIT ELEMENT BOKEH!)
  // =========================================================================
  if (uCopiedA > 0.01) {
    float ca = uCopiedA;

    if (p.y < -4.0 && p.y > -172.0 && abs(p.x - 24.0) < 190.0) {
      vec2 hp = vec2((p.x - 24.0) * 0.020, p.y * 0.018 + t * 0.46);
      float w1 = fbm2(hp + vec2(fbm2(hp * 1.55 + vec2(3.4, t * 0.28)), 0.0) * 1.05);
      float w2 = fbm2(hp * 1.40 - vec2(4.2, -t * 0.38));
      float hEnv = (1.0 - smoothstep(-28.0, -6.0, p.y)) * smoothstep(-168.0, -56.0, p.y) * (1.0 - smoothstep(52.0, 185.0, abs(p.x - 24.0)));
      float biasR = 0.45 + 0.55 * smoothstep(-75.0, 95.0, p.x);
      float haze = smoothstep(0.32, 0.74, w1 * 0.65 + w2 * 0.35) * hEnv * biasR * ca;
      if (haze > 0.004) {
        vec3 hCol = uDark > 0.5 ? mix(vec3(0.42, 0.46, 0.62), uElPri, 0.24) : mix(vec3(0.76, 0.66, 0.62), uElSec, 0.18);
        if (uDark > 0.5) {
          sc.rgb += hCol * (haze * 0.46);
          sc.a = max(sc.a, clamp(haze * 0.48, 0.0, 1.0));
        } else {
          overMix(sc, hCol, haze * 0.30);
        }
      }
    }

    for (int i = 0; i < 24; i++) {
      float fi = float(i);
      float x0 = (hash11(fi * 17.3 + 1.1) - 0.44) * 310.0;
      float spd = 0.12 + hash11(fi * 23.7 + 2.3) * 0.18;
      float lift = fract(hash11(fi * 31.1 + 3.7) + t * spd);
      float sway = sin(t * 2.1 + fi * 1.9) * (6.0 + hash11(fi * 11.3) * 12.0);
      vec2 bp = vec2(x0 + sway, -14.0 - lift * 150.0);
      float br = (3.4 + hash11(fi * 41.9) * 9.2) * (0.72 + 0.36 * sin(lift * 3.14159));
      float bd = length(p - bp);
      if (bd > br * 2.5) continue;
      float bFade = 1.0 - smoothstep(br * 0.55, br * 2.4, bd);
      float lifeF = sin(lift * 3.14159) * ca * bFade;
      float kind = mod(fi, 3.0);
      float softDisc = exp(-(bd * bd) / (br * br * 0.54));
      float hotCore  = exp(-(bd * bd) / (br * br * 0.14));
      float orb = (softDisc * 0.66 + hotCore * 0.62) * lifeF;
      vec3 bCol = kind < 1.0 ? uElSec : (kind < 2.0 ? uElArc : mix(uElSec, uElHot, 0.45));
      vec3 bHot = uElHot * 1.32;
      vec3 orbCol = mix(bCol, bHot, hotCore);
      if (uDark > 0.5) {
        sc.rgb += orbCol * (orb * 0.86);
        sc.a = max(sc.a, clamp(orb * 0.86, 0.0, 1.0));
        glw += bCol * (orb * 1.05);
      } else {
        overMix(sc, orbCol, clamp(orb * 0.68, 0.0, 0.84));
        glw += bCol * (orb * 0.36);
      }
    }

    for (int s = 0; s < 8; s++) {
      float fs = float(s);
      float lift = fract(hash11(fs * 29.3 + 4.1) + t * (0.28 + hash11(fs * 9.7) * 0.22));
      float sx = 64.0 + (hash11(fs * 13.1) - 0.35) * 138.0 + lift * 22.0;
      float sy = -18.0 - lift * 96.0;
      vec2 dq = rot2(p - vec2(sx, sy), -1.18);
      if (abs(dq.x) > 14.0 || abs(dq.y) > 4.0) continue;
      float sm = exp(-pow(dq.x / 7.5, 2.0)) * exp(-pow(dq.y / 1.15, 2.0)) * sin(lift * 3.14159) * ca;
      if (sm > 0.01) {
        vec3 sc2 = mix(uElSec, uElHot, 0.45) * 1.25;
        if (uDark > 0.5) {
          sc.rgb += sc2 * (sm * 1.9);
          sc.a = max(sc.a, clamp(sm * 0.92, 0.0, 1.0));
          glw += uElSec * (sm * 1.3);
        } else {
          overMix(sc, uElSec, clamp(sm * 0.85, 0.0, 0.94));
          glw += uElSec * (sm * 0.45);
        }
      }
    }
  }

  sc *= edgeMask;
  glw *= edgeMask;

  oScene = vec4(sc.rgb * sc.a, sc.a);
  oGlow = vec4(glw, 1.0);
}`,qe=`#version 300 es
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
}`,Xe=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uTex;
uniform vec2 uTexel;
vec3 hotSample(vec2 uv) {
  vec3 c = texture(uTex, uv).rgb;
  float peak = max(c.r, max(c.g, c.b));
  float keep = smoothstep(1.30, 2.50, peak);
  return c * keep;
}
void main() {
  vec3 acc = hotSample(vUv) * 0.22;
  float w[6] = float[6](0.17, 0.13, 0.09, 0.055, 0.03, 0.015);
  for (int i = 1; i <= 6; i++) {
    float dx = float(i) * 3.2 * uTexel.x;
    acc += (hotSample(vUv + vec2(dx, 0.0)) + hotSample(vUv - vec2(dx, 0.0))) * w[i - 1];
  }
  fragColor = vec4(acc, 1.0);
}`,Ve=`#version 300 es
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
uniform float uShockU;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 dCenter = uv - 0.5;
  float r = length(dCenter);
  vec2 dir = r > 0.0001 ? dCenter / r : vec2(0.0);

  float ca = 0.0;
  if (uShockU > 0.001 && uShockU < 1.0) {
    float waveR = uShockU * 0.44;
    float band = exp(-pow((r - waveR) / 0.06, 2.0)) * (1.0 - uShockU);
    uv -= dir * band * 0.009;
    ca = band * 0.0055;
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
    ? (b1 * 0.48 + b2 * 0.36 + b3 * 0.24 + b4 * 0.14 + st * 0.28)
    : (b1 * 0.42 + b2 * 0.24 + b3 * 0.12 + b4 * 0.05 + st * 0.18);

  vec2 eDist = (0.5 - abs(vUv - 0.5)) / 0.10;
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
    premul = clamp(premul + vec3(hot * 0.42), 0.0, outA);
    fragColor = vec4(premul, outA);
  }
}`;function De(d,i,c){const s=d.createShader(i);if(d.shaderSource(s,c),d.compileShader(s),!d.getShaderParameter(s,d.COMPILE_STATUS))throw new Error("ThunderCopyGL shader error: "+d.getShaderInfoLog(s));return s}function de(d,i,c){const s=d.createProgram();if(d.attachShader(s,De(d,d.VERTEX_SHADER,i)),d.attachShader(s,De(d,d.FRAGMENT_SHADER,c)),d.linkProgram(s),!d.getProgramParameter(s,d.LINK_STATUS))throw new Error("ThunderCopyGL link error: "+d.getProgramInfoLog(s));return s}class We{constructor(i,{z:c=9,bleedX:s=240,bleedY:o=200}={}){this.host=i,this.bleedX=s,this.bleedY=o,this.cv=document.createElement("canvas"),Object.assign(this.cv.style,{position:"absolute",left:-s+"px",top:-o+"px",pointerEvents:"none",zIndex:String(c)}),i.appendChild(this.cv);const p=this.cv.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(this.gl=p,!p){this.ok=!1;return}this.hasFloatFBO=!!p.getExtension("EXT_color_buffer_float"),p.getExtension("OES_texture_float_linear"),this.ok=!0,this.progScene=de(p,xe,Ge),this.progKawase=de(p,xe,qe),this.progStreak=de(p,xe,Xe),this.progComp=de(p,xe,Ve),this.uS=this._uniforms(this.progScene,["uRes","uTime","uDark","uStanceA","uCleaveU","uCopiedA","uBoltCount","uFlareCount","uBoltTex","uFlareTex","uElPri","uElSec","uElDeep","uElHot","uElInk","uElArc"]),this.uK=this._uniforms(this.progKawase,["uTex","uTexel","uOff"]),this.uSt=this._uniforms(this.progStreak,["uTex","uTexel"]),this.uC=this._uniforms(this.progComp,["uScene","uBloom1","uBloom2","uBloom3","uBloom4","uStreak","uRes","uDark","uShockU"]),this.vao=p.createVertexArray(),this.boltData=new Float32Array(768),this.flareData=new Float32Array(64),this.boltTex=this._createDataTex(96,2),this.flareTex=this._createDataTex(16,1),this.cssW=0,this.cssH=0,this.pw=0,this.ph=0,this.fbos=null,this.resize()}_uniforms(i,c){const s={};for(const o of c)s[o]=this.gl.getUniformLocation(i,o);return s}_createDataTex(i,c){const s=this.gl,o=s.createTexture();return s.bindTexture(s.TEXTURE_2D,o),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.NEAREST),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA32F,i,c,0,s.RGBA,s.FLOAT,null),o}_createRT(i,c,s=!1){const o=this.gl,p=this.hasFloatFBO?o.RGBA16F:o.RGBA8,T=this.hasFloatFBO?o.HALF_FLOAT:o.UNSIGNED_BYTE,B=()=>{const H=o.createTexture();return o.bindTexture(o.TEXTURE_2D,H),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,p,i,c,0,o.RGBA,T,null),H},x=o.createFramebuffer();o.bindFramebuffer(o.FRAMEBUFFER,x);const e=B();o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0);let q=null;return s?(q=B(),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT1,o.TEXTURE_2D,q,0),o.drawBuffers([o.COLOR_ATTACHMENT0,o.COLOR_ATTACHMENT1])):o.drawBuffers([o.COLOR_ATTACHMENT0]),o.bindFramebuffer(o.FRAMEBUFFER,null),{fbo:x,tex0:e,tex1:q,w:i,h:c}}_disposeRTs(){if(!this.fbos)return;const i=this.gl;for(const c of Object.values(this.fbos))c&&(c.tex0&&i.deleteTexture(c.tex0),c.tex1&&i.deleteTexture(c.tex1),c.fbo&&i.deleteFramebuffer(c.fbo));this.fbos=null}resize(){if(!this.ok)return;const i=(this.host.clientWidth||400)+this.bleedX*2,c=(this.host.clientHeight||64)+this.bleedY*2,s=Math.min(2,window.devicePixelRatio||1),o=Math.max(2,Math.round(i*s)),p=Math.max(2,Math.round(c*s));if(o===this.pw&&p===this.ph&&i===this.cssW&&c===this.cssH)return;this.cssW=i,this.cssH=c,this.pw=o,this.ph=p,this.cv.width=o,this.cv.height=p,this.cv.style.width=i+"px",this.cv.style.height=c+"px",this._disposeRTs();const T=Math.max(2,o>>1),B=Math.max(2,p>>1),x=Math.max(2,o>>2),e=Math.max(2,p>>2),q=Math.max(2,o>>3),H=Math.max(2,p>>3),k=Math.max(2,o>>4),$=Math.max(2,p>>4);this.fbos={scene:this._createRT(o,p,!0),b1:this._createRT(T,B),b2:this._createRT(x,e),b3:this._createRT(q,H),b4:this._createRT(k,$),streakA:this._createRT(x,e),streakB:this._createRT(x,e)}}render({timeSec:i,dark:c,stanceA:s,cleaveU:o,copiedA:p,segments:T,flares:B,el:x}){if(!this.ok)return;this.resize();const e=this.gl;if(!(s>.005||o>=0&&o<1||p>.005)){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.pw,this.ph),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);return}const H=Math.min(96,T?T.length:0),k=this.boltData;for(let b=0;b<H;b++){const n=T[b],f=b*4;k[f]=n.ax,k[f+1]=n.ay,k[f+2]=n.bx,k[f+3]=n.by;const h=(96+b)*4;k[h]=n.wA,k[h+1]=n.wB,k[h+2]=n.inten,k[h+3]=n.layer}e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.boltTex),H>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,96,2,e.RGBA,e.FLOAT,k);const $=Math.min(16,B?B.length:0),W=this.flareData;for(let b=0;b<$;b++){const n=B[b],f=b*4;W[f]=n.x,W[f+1]=n.y,W[f+2]=n.r,W[f+3]=n.inten}e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.flareTex),$>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,16,1,e.RGBA,e.FLOAT,W),e.bindVertexArray(this.vao),e.disable(e.BLEND);const O=this.fbos.scene;e.bindFramebuffer(e.FRAMEBUFFER,O.fbo),e.viewport(0,0,O.w,O.h),e.useProgram(this.progScene),e.uniform2f(this.uS.uRes,this.cssW,this.cssH),e.uniform1f(this.uS.uTime,i),e.uniform1f(this.uS.uDark,c?1:0),e.uniform1f(this.uS.uStanceA,s),e.uniform1f(this.uS.uCleaveU,o),e.uniform1f(this.uS.uCopiedA,p),e.uniform1i(this.uS.uBoltCount,H),e.uniform1i(this.uS.uFlareCount,$),e.uniform1i(this.uS.uBoltTex,0),e.uniform1i(this.uS.uFlareTex,1);const te=x?.id==="arcane"?[.58,.12,1]:x?.id==="solar"?[1,.16,.22]:[.98,.24,.06];e.uniform3fv(this.uS.uElPri,x?.pri||[.08,.9,.96]),e.uniform3fv(this.uS.uElSec,x?.sec||[1,.76,.16]),e.uniform3fv(this.uS.uElDeep,x?.deep||[.05,.32,.56]),e.uniform3fv(this.uS.uElHot,x?.hot||[1,.99,.88]),e.uniform3fv(this.uS.uElInk,x?.ink||[.05,.18,.24]),e.uniform3fv(this.uS.uElArc,te),e.drawArrays(e.TRIANGLE_STRIP,0,4);const J=(b,n,f,h,ee)=>{e.bindFramebuffer(e.FRAMEBUFFER,h.fbo),e.viewport(0,0,h.w,h.h),e.useProgram(this.progKawase),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b),e.uniform1i(this.uK.uTex,0),e.uniform2f(this.uK.uTexel,1/n,1/f),e.uniform1f(this.uK.uOff,ee),e.drawArrays(e.TRIANGLE_STRIP,0,4)};J(O.tex1,O.w,O.h,this.fbos.b1,1),J(this.fbos.b1.tex0,this.fbos.b1.w,this.fbos.b1.h,this.fbos.b2,1.5),J(this.fbos.b2.tex0,this.fbos.b2.w,this.fbos.b2.h,this.fbos.b3,2.2),J(this.fbos.b3.tex0,this.fbos.b3.w,this.fbos.b3.h,this.fbos.b4,2.8);const Q=(b,n,f,h)=>{e.bindFramebuffer(e.FRAMEBUFFER,h.fbo),e.viewport(0,0,h.w,h.h),e.useProgram(this.progStreak),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b),e.uniform1i(this.uSt.uTex,0),e.uniform2f(this.uSt.uTexel,1/n,1/f),e.drawArrays(e.TRIANGLE_STRIP,0,4)};Q(this.fbos.b2.tex0,this.fbos.b2.w,this.fbos.b2.h,this.fbos.streakA),Q(this.fbos.streakA.tex0,this.fbos.streakA.w,this.fbos.streakA.h,this.fbos.streakB),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.pw,this.ph),e.useProgram(this.progComp);const P=(b,n,f)=>{e.activeTexture(e.TEXTURE0+b),e.bindTexture(e.TEXTURE_2D,n),e.uniform1i(f,b)};P(0,O.tex0,this.uC.uScene),P(1,this.fbos.b1.tex0,this.uC.uBloom1),P(2,this.fbos.b2.tex0,this.uC.uBloom2),P(3,this.fbos.b3.tex0,this.uC.uBloom3),P(4,this.fbos.b4.tex0,this.uC.uBloom4),P(5,this.fbos.streakB.tex0,this.uC.uStreak),e.uniform2f(this.uC.uRes,this.cssW,this.cssH),e.uniform1f(this.uC.uDark,c?1:0);const oe=o>=0&&o<.36?o/.36:0;e.uniform1f(this.uC.uShockU,oe),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}const Ze=`
<div class="stage" id="s-copy">
  <div class="copy-wrap">
    <div class="copy-stage">
      <div class="copy-bar" data-text="gh repo clone finktheartist/aura-clash-ui">
        <code class="copy-code"><span class="cc-cmd">gh</span> <span class="cc-pkg">repo</span> <span class="cc-arg">clone finktheartist/aura-clash-ui</span></code>
        <button class="copy-btn" type="button" aria-label="Copy gh repo clone finktheartist/aura-clash-ui">
          <span class="cb-chk" aria-hidden="true">✓</span>
          <span class="cb-lbl">COPY</span>
        </button>
      </div>
      <svg class="copy-cursor" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M5 3 L5 21 L10.2 16.2 L14 24 L16.8 22.6 L13.1 15 L19.8 15 Z" fill="#ffffff" stroke="#160d28" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    </div>
    <div class="copy-chips" aria-label="Jump to thunderclap copy bar stage">
      <button class="chip" type="button" data-cp="demo">Replay Flash</button>
      <button class="chip" type="button" data-cp="stance">01 Stance</button>
      <button class="chip" type="button" data-cp="cleave">02 Flash-Cleave</button>
      <button class="chip" type="button" data-cp="copied">03 Copied</button>
      <button class="chip" type="button" data-cp="reset">Reset</button>
    </div>
  </div>
</div>
<p class="line" id="l-copy">Hover COPY to enter Thunderclap Stance, then click to cleave and copy it!</p>
`;class Ye extends ze{static key="copy";static markup=Ze;setup(i){const{document:c,soloKey:s,state:o,ELEMENTS:p,getElement:T,elStyleIdx:B,sound:x,spawnSfx:e,mountLiveSfx:q,layoutCallbacks:H,api:k,makeAura:$,makeFx:W,shake:O,flashHot:te,rgbRecoil:J,announce:Q}=i;(()=>{const P=c.getElementById("s-copy");if(!P)return;const oe=P.closest(".cell"),b=P.querySelector(".copy-wrap"),n=b.querySelector(".copy-stage"),f=n.querySelector(".copy-bar"),h=n.querySelector(".copy-btn"),ee=h.querySelector(".cb-lbl"),D=n.querySelector(".copy-cursor"),ce=c.getElementById("l-copy"),le=new We(n,{z:9,bleedX:240,bleedY:200}),we=W(n,{z:11,bleed:240});le.ok&&H.push(()=>le.resize());let M="rest",Z=0,Y=-1;const Me=1420;let ie=0,be=[],ae=[],Ee=[],se=-1;const Fe=360;function ne(t){if(s!=="copy")return;const a=c.getElementById("x-steps");a&&a.querySelectorAll("span").forEach(r=>r.classList.toggle("on",Number(r.dataset.st)===t))}function fe(){for(const t of be)t.remove();be=[]}function ue(t,a){be.push(q(n,t,a))}function pe(){return[n.clientWidth*.5,n.clientHeight*.5]}function ge(t){let a=(t|0)^2654435769;return()=>{a=a+1831565813|0;let r=Math.imul(a^a>>>15,1|a);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}function X(t,a,r,m,l,g,v,u){const C=(t+r)*.5,w=(a+m)*.5,S=r-t,y=m-a,_=Math.hypot(S,y)||1,A=-y/_,F=S/_,K=C+A*l,N=w+F*l;let L=[[t,a],[K,N],[r,m]];for(let E=0;E<v;E++){const U=[L[0]],G=g*Math.pow(.56,E);for(let R=0;R<L.length-1;R++){const I=L[R],j=L[R+1],ye=.32+u()*.36,Ue=I[0]+(j[0]-I[0])*ye,He=I[1]+(j[1]-I[1])*ye,Ae=j[0]-I[0],Re=j[1]-I[1],Ce=Math.hypot(Ae,Re)||1,Ie=-Re/Ce,Oe=Ae/Ce,ke=(u()-.5)*2*Ce*G;U.push([Ue+Ie*ke,He+Oe*ke]),U.push(j)}L=U}return L}function z(t,a,r,m,l,g){const v=a.length-1;for(let u=0;u<v;u++){if(t.length>=96)return;const C=u/v,w=(u+1)/v;t.push({ax:a[u][0],ay:a[u][1],bx:a[u+1][0],by:a[u+1][1],wA:r+(m-r)*C,wB:r+(m-r)*w,inten:l,layer:g})}}function Le(t){const a=[],r=[],m=Math.floor(t/86),l=ge(4109+m*97),g=-24+(l()-.5)*34,v=112+(l()-.5)*24,u=-2+(l()-.5)*18,C=-22+(l()-.5)*16,w=95,S=X(g,-138,v,u,-46+(l()-.5)*24,.36,3,l),y=X(v,u,C,w,34+(l()-.5)*20,.34,3,l),_=S.slice(0,3),A=S.slice(2);z(a,_,.4,7.2,1.25,0),z(a,A,7.2,5.4,1.25,0),z(a,y,5.8,1.8,1.25,0);const F=S[Math.floor(S.length*.45)],K=X(F[0],F[1],144+(l()-.5)*20,-68+(l()-.5)*24,-18,.38,2,l);z(a,K,4.4,.2,1.1,0);const N=y[Math.floor(y.length*.52)],L=X(N[0],N[1],-88+(l()-.5)*30,88+(l()-.5)*14,-22,.35,2,l);z(a,L,4.8,.3,1.05,0);const E=S[Math.floor(S.length*.28)],U=X(E[0],E[1],E[0]-68,E[1]-24,-16,.42,2,l);z(a,U,2.8,.15,1.25,1);const G=X(62,-44,158,22,28,.4,2,l);z(a,G,3,.2,1.2,1);const R=X(44,24,-12+(l()-.5)*26,94,-18,.38,2,l);z(a,R,3.2,.2,1.25,1);const I=X(-44,52,48,86,18,.4,2,l);return z(a,I,2.4,.15,1.15,1),r.push({x:C,y:w,r:14,inten:1.25}),r.push({x:v,y:u,r:10,inten:1.05}),{segs:a,flares:r}}function Be(t,a,r,m,l,g){if(l||g<=.04)return;const v=a-22,u=r+96,C=Math.floor(m/90),w=ge(733+C*31);t.save(),t.translate(v,u),t.globalAlpha=g*.72,t.strokeStyle="#121826",t.lineCap="round";for(let S=0;S<28;S++){const y=S/28*Math.PI*2+(w()-.5)*.08,_=Math.abs(Math.cos(y))*28+(Math.sin(y)<0?18:0),A=1.04+w()*.08,F=1.24+w()*.38,K=Math.cos(y)*116*A,N=Math.sin(y)*24*A,L=Math.cos(y)*(116*F+_),E=Math.sin(y)*(24*F+_*.42)-(Math.sin(y)<0?_*.55:0);t.lineWidth=.8+w()*.9,t.beginPath(),t.moveTo(K,N),t.lineTo(L,E),t.stroke()}t.restore()}function Pe(t,a,r,m,l,g){if(g<0||g>=1)return;const v=g<.06?g/.06:1-Math.pow(Math.max(0,(g-.52)/.48),1.55);if(v<=.01)return;const C=.72+.34*(1-Math.pow(1-Math.min(1,g*3.8),3)),w=Math.sin(m*.09)*1.4;t.save(),t.translate(a,r),t.scale(C,C),t.globalAlpha=v;const S=[[-68,-44],[84,-82],[56,-42],[-26,42],[66,42],[-84,82],[-56,42],[26,-42]],y=[[-50,-46],[66,-70],[44,-44],[-40,46],[48,46],[-66,70],[-44,44],[40,-46]],_=(E,U=0,G=0)=>{t.beginPath(),t.moveTo(E[0][0]+U,E[0][1]+G);for(let R=1;R<E.length;R++)t.lineTo(E[R][0]+U,E[R][1]+G);t.closePath()},A=T().zCleave;l&&(t.shadowColor=A.glow,t.shadowBlur=24);const F=t.createLinearGradient(-70,-70,70,70);F.addColorStop(0,A.g0),F.addColorStop(.5,A.g1),F.addColorStop(1,A.g2),_(S,w*.4,-w*.3),t.fillStyle=F,t.fill(),l||(t.strokeStyle=A.ink,t.lineWidth=2.4,t.lineJoin="miter",t.stroke()),t.shadowBlur=0,_(y,w*.2,0),t.fillStyle="#fffef2",t.fill();const K=Math.floor(m/68),N=ge(9201+K*47);t.strokeStyle=l?A.whipD:A.whipL,t.lineWidth=l?2:2.2,t.lineCap="round";const L=[[88,-82,118,-104],[-88,84,-122,102],[42,-30,88,-22],[-40,28,-86,22]];for(const[E,U,G,R]of L){const I=(E+G)*.5+(N()-.5)*18,j=(U+R)*.5+(N()-.5)*18;t.beginPath(),t.moveTo(E,U),t.lineTo(I,j),t.lineTo(G,R),t.stroke()}t.restore()}we.addPersistent((t,a,r)=>{const m=a*.001,[l,g]=pe();if(se>=0&&D){const u=Math.min(1,(a-se)/Fe),C=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,w=195+-57*C,S=52+-46*C;D.style.setProperty("--cx",`${w.toFixed(1)}px`),D.style.setProperty("--cy",`${S.toFixed(1)}px`),u>=1&&(se=-1)}Z+=((M==="stance"?1:0)-Z)*.22,ie+=((M==="copied"?1:0)-ie)*.14;let v=-1;if(Y>=0&&(v=(a-Y)/Me,v>=1&&(Y=-1,v=-1)),le.ok){let u=[],C=[];Z>.02&&({segs:u,flares:C}=Le(a)),le.render({timeSec:m,dark:r,stanceA:Z,cleaveU:v,copiedA:ie,segments:u,flares:C,el:T()})}Z>.04&&Be(t,l,g,a,r,Z),v>=0&&v<1&&Pe(t,l,g,a,r,v)});function he(){Ee.forEach(t=>clearTimeout(t)),Ee=[]}function me(){ae.forEach(t=>clearTimeout(t)),ae=[]}function _e(){me(),he()}function re(){if(M==="stance"||M==="cleave")return;he(),M="stance",Y=-1,ne(1),f.classList.remove("cleaving","copied"),f.classList.add("stance"),h.classList.remove("copied"),ee.textContent="COPY",te(oe,1400),x.crackle(1.25);const[t,a]=pe(),r=T();fe(),ue("ピキィン!",{x:t+98,y:a-92,palette:r.sfx,size:28,tilt:-9,tremble:1.5,zIndex:20}),ce.textContent="01 THUNDERCLAP STANCE — ground-arc electric ring grounding under the bar. Click COPY to flash!",Q("Thunderclap stance charged")}function ve(t=1280){he(),M="cleave",Y=performance.now(),ne(2),D&&D.classList.remove("show"),f.classList.remove("stance","copied"),f.classList.add("cleaving"),h.classList.remove("copied"),ee.textContent="COPY";try{navigator.clipboard?.writeText(f.dataset.text)?.catch?.(()=>{})}catch{}i.emit("aura-copy",f.dataset.text),te(oe,1500),O(b,12,300),J(f),x.flashStep(!0),x.crackle(1.9);const[a,r]=pe(),m=T(),l=m.id==="thunder"?"solar":m.sfx;we.impactFrame(a,r,{rMax:132,spikes:28,dur:460,colors:[m.hex.pri,m.hex.sec,m.hex.light,"#ffffff"]}),fe(),ue("霹靂一閃!!",{x:a+10,y:r-102,palette:l,size:33,tilt:-7,tremble:2.2,zIndex:20}),ue("ズバッ!",{x:a+114,y:r+84,palette:l,size:29,tilt:-11,tremble:1.8,zIndex:20}),ce.textContent="02 THUNDERCLAP FLASH-CLEAVE — Horizontal cyan smear + golden Z-bolt cleaving command to clipboard!",Q("Thunderclap flash cleave executed"),t>0&&Ee.push(setTimeout(()=>Te(),t))}function Te(){he(),M="copied",Y=-1,ne(3),D&&D.classList.remove("show"),f.classList.remove("stance","cleaving"),f.classList.add("copied"),h.classList.add("copied"),ee.textContent="COPIED",te(oe,900),x.parryClang();const[t,a]=pe(),r=T(),m=r.id==="thunder"?"solar":r.sfx;fe(),ue("コピー完了!",{x:t+112,y:a-82,palette:m,size:26,tilt:-7,tremble:.8,zIndex:20}),ce.textContent=`03 COPIED · EMBER AFTERGLOW — ${f.dataset.text} is in your clipboard. Click ✓ COPIED to reset.`,Q(`Copied ${f.dataset.text} to the clipboard`)}function V(){_e(),M="rest",Z=0,Y=-1,ie=0,se=-1,ne(0),fe(),D&&(D.classList.remove("show"),D.style.setProperty("--cx","195px"),D.style.setProperty("--cy","52px")),f.classList.remove("stance","cleaving","copied"),h.classList.remove("copied"),ee.textContent="COPY",ce.textContent="Hover COPY to enter Thunderclap Stance, then click to cleave and copy it!"}function Se(){V(),ae.push(setTimeout(()=>{D&&D.classList.add("show"),se=performance.now()},120)),ae.push(setTimeout(()=>{re()},450)),ae.push(setTimeout(()=>{ve(1300)},1850))}h.addEventListener("pointerenter",()=>{M==="rest"&&(me(),re())}),h.addEventListener("pointerleave",()=>{M==="stance"&&V()}),h.addEventListener("focus",()=>{M==="rest"&&re()}),h.addEventListener("blur",()=>{M==="stance"&&V()}),h.addEventListener("click",()=>{me(),M==="copied"?V():ve(1300)}),P.querySelectorAll(".copy-chips .chip[data-cp]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.cp;me(),a==="demo"?Se():a==="stance"?re():a==="cleave"?ve(1300):a==="copied"?(V(),Te()):a==="reset"&&V()})}),V(),k.copy={demo:Se,stance:re,cleave:ve,copied:Te,reset:V}})()}bridge({root:i}){const c=this.getAttribute("text")||this.textContent.trim()||"gh repo clone finktheartist/aura-clash-ui";this.text=c}get text(){return this._text}set text(i){this._text=String(i);const c=this.shadowRoot;if(!c)return;c.querySelector(".copy-bar").dataset.text=this._text;const[s="",o="",...p]=this._text.split(" "),T=B=>B.replace(/[&<>]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[x]);c.querySelector(".copy-code").innerHTML=`<span class="cc-cmd">${T(s)}</span> <span class="cc-pkg">${T(o)}</span> <span class="cc-arg">${T(p.join(" "))}</span>`,c.querySelector(".copy-btn").setAttribute("aria-label","Copy "+this._text)}}Ne("aura-copy",Ye);export{Ye as AuraCopy};
