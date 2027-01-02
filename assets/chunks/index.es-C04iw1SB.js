import{r as D,j as K}from"./client-C42KW-Vk.js";function Xe(e){const t=e.trim(),a=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(a){const i=a[1].length===3?a[1].split("").map(s=>s+s).join(""):a[1];return[parseInt(i.slice(0,2),16),parseInt(i.slice(2,4),16),parseInt(i.slice(4,6),16)]}const n=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return n?[Math.round(+n[1]),Math.round(+n[2]),Math.round(+n[3])]:null}function jr(e){const t=Xe(e);return t?`rgb(${t[0]}, ${t[1]}, ${t[2]})`:null}function ft(e){const t=Xe(e);return t?`${t[0]}, ${t[1]}, ${t[2]}`:null}const Nr={dark:{strokeOpacity:1.16,innerOpacity:.47,bloomOpacity:.89,innerShadow:"rgba(255, 255, 255, 0.1)",saturation:1.2,brightness:1.1},light:{strokeOpacity:1.2,innerOpacity:.85,bloomOpacity:.5,innerShadow:"rgba(0, 0, 0, 0.08)",saturation:1.6,brightness:.95,hueRange:40,hueDuration:8.5,hueBase:5,strength:.8,bandStrength:1.7}},ne=[{x:0,w:74,h:46,band:0},{x:-36,w:54,h:40,band:1},{x:36,w:54,h:40,band:1},{x:-72,w:48,h:32,band:2},{x:72,w:48,h:32,band:2},{x:-108,w:42,h:26,band:1},{x:108,w:42,h:26,band:1}],qr=36,Br=qr*ne.length,Mn={colorful:{dark:["rgb(255, 70, 120)","rgb(60, 190, 255)","rgb(175, 70, 255)","rgb(60, 220, 130)","rgb(255, 150, 40)","rgb(90, 100, 255)","rgb(40, 200, 190)"],light:["rgb(255, 201, 21)","rgb(126, 196, 255)","rgb(180, 40, 230)","rgb(235, 100, 160)","rgb(255, 176, 122)","rgb(154, 160, 255)","rgb(127, 217, 238)"]},mono:{dark:["rgb(215, 215, 215)","rgb(180, 180, 180)","rgb(190, 190, 190)","rgb(160, 160, 160)","rgb(170, 170, 170)","rgb(150, 150, 150)","rgb(155, 155, 155)"],light:["rgb(60, 60, 60)","rgb(90, 90, 90)","rgb(85, 85, 85)","rgb(110, 110, 110)","rgb(105, 105, 105)","rgb(125, 125, 125)","rgb(120, 120, 120)"]},ocean:{dark:["rgb(80, 140, 255)","rgb(40, 200, 230)","rgb(120, 90, 255)","rgb(30, 170, 210)","rgb(160, 80, 240)","rgb(60, 110, 255)","rgb(40, 190, 180)"],light:["rgb(40, 100, 240)","rgb(20, 160, 200)","rgb(90, 60, 230)","rgb(20, 130, 180)","rgb(130, 50, 220)","rgb(40, 80, 230)","rgb(20, 150, 150)"]},sunset:{dark:["rgb(255, 110, 60)","rgb(255, 180, 40)","rgb(255, 60, 90)","rgb(255, 210, 80)","rgb(240, 70, 140)","rgb(255, 140, 50)","rgb(230, 50, 110)"],light:["rgb(235, 80, 30)","rgb(230, 150, 10)","rgb(230, 30, 70)","rgb(225, 175, 30)","rgb(215, 40, 110)","rgb(235, 110, 20)","rgb(205, 30, 90)"]},forest:{dark:["rgb(70, 220, 120)","rgb(40, 200, 180)","rgb(140, 230, 80)","rgb(30, 170, 140)","rgb(190, 235, 70)","rgb(50, 190, 110)","rgb(30, 150, 120)"],light:["rgb(30, 170, 80)","rgb(20, 150, 130)","rgb(90, 180, 30)","rgb(20, 130, 100)","rgb(130, 180, 20)","rgb(30, 150, 80)","rgb(20, 120, 90)"]},candy:{dark:["rgb(255, 90, 170)","rgb(255, 120, 220)","rgb(210, 80, 255)","rgb(255, 150, 190)","rgb(180, 110, 255)","rgb(255, 70, 140)","rgb(230, 100, 240)"],light:["rgb(235, 40, 140)","rgb(230, 70, 190)","rgb(180, 40, 230)","rgb(235, 100, 160)","rgb(150, 70, 230)","rgb(230, 30, 110)","rgb(200, 60, 210)"]},ice:{dark:["rgb(150, 230, 255)","rgb(90, 200, 255)","rgb(190, 240, 255)","rgb(120, 190, 255)","rgb(160, 220, 250)","rgb(80, 170, 255)","rgb(200, 235, 255)"],light:["rgb(30, 160, 220)","rgb(20, 130, 210)","rgb(60, 180, 230)","rgb(40, 120, 220)","rgb(50, 160, 220)","rgb(20, 110, 220)","rgb(70, 170, 230)"]},gold:{dark:["rgb(255, 200, 70)","rgb(255, 170, 40)","rgb(255, 220, 110)","rgb(240, 150, 30)","rgb(255, 235, 140)","rgb(230, 160, 40)","rgb(250, 210, 90)"],light:["rgb(200, 140, 10)","rgb(190, 120, 0)","rgb(210, 160, 30)","rgb(180, 110, 0)","rgb(205, 170, 40)","rgb(175, 115, 5)","rgb(195, 150, 20)"]}};function Dr(e,t){const a=e.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return a?`rgba(${a[1]}, ${a[2]}, ${a[3]}, ${t.toFixed(2)})`:e}function Yt(e,t=1){return Math.max(.5,Math.round(e*t*100)/100)}function Ir(e,t){return`calc(50% + (var(--vb-cx-${t}) + var(--vb-x${e}-${t})) * var(--vb-w-${t}) * var(--vb-z-${t}, 1))`}function Gt({id:e,colors:t,alpha:a,sw:n,sh:i,y:s,fade:o,count:r}){return(r?ne.slice(0,r):ne).map((d,l)=>{const h=a>=1?t[l%t.length]:Dr(t[l%t.length],a),b=`calc(${Math.round(d.w*n)}px * var(--vb-w-${e}) * var(--vb-z-${e}, 1))`,u=`calc(${Math.round(d.h*i)}px * var(--vb-h-${e}) * var(--vb-l${l}-${e}) * var(--vb-z-${e}, 1))`,x=`calc(100% + (${s}px + var(--vb-y${l}-${e})) * var(--vb-z-${e}, 1))`;return`radial-gradient(ellipse ${b} ${u} at ${Ir(l,e)} ${x}, ${h} 0%, transparent ${o}%)`}).join(`,
    `)}function Ua(e,t,a=1){return`
@property --vb-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-voice-beam="${e}"] {
  position: relative;
  border-radius: ${t}px;
  overflow: hidden;
  --vb-level-${e}: 0;
  --vb-glow-${e}: 0.4;
}

[data-voice-beam="${e}"][data-active] {
  animation: vb-fade-in-${e} 0.6s ease forwards;
}

[data-voice-beam="${e}"][data-fading] {
  animation: vb-fade-out-${e} 0.5s ease forwards;
}

/* The surface — under the host's content (z 5), above its background. */
[data-voice-beam="${e}"] [data-voice-beam-surface] {
  display: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
}

/* The pixels that fly into the closing button: above the content, and not
   faded with the effect — they outlive it by their flight. */
[data-voice-beam="${e}"] [data-voice-beam-flyers] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* With the surface, under the host's content (z 5): the flyers pass
     beneath the buttons' fills, as the wave does. Later in the DOM than
     the surface, so they still cross over the wave. */
  z-index: 4;
  /* The surface's strength, but not its fade: the flyers are its pixels. */
  opacity: var(--voice-strength, 1);
}

/* Opening from a button: the pixels fly out first and the wave fades in
   behind them, landing as they land. */
[data-voice-beam="${e}"][data-active][data-arriving] {
  animation-delay: 0.22s;
  animation-duration: 0.65s;
}

/* The pixel looks' halo: a small copy of the picture beneath
   it, stretched and blurred into a soft glow of its own colours. */
[data-voice-beam="${e}"] [data-voice-beam-pixel-glow] {
  display: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  filter: blur(${Math.round(7*Math.sqrt(a)*10)/10}px) saturate(1.3);
}

[data-voice-beam="${e}"][data-active] [data-voice-beam-pixel-glow],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-pixel-glow] {
  display: block;
  opacity: calc(var(--vb-opacity-${e}, 1) * var(--voice-strength, 1) * var(--vb-pixel-glow-${e}, 0.6));
}

[data-voice-beam="${e}"][data-active] [data-voice-beam-surface],
[data-voice-beam="${e}"][data-fading] [data-voice-beam-surface] {
  display: block;
  opacity: calc(var(--vb-opacity-${e}, 1) * var(--voice-strength, 1));
}

@keyframes vb-fade-in-${e} {
  to { --vb-opacity-${e}: 1; }
}

@keyframes vb-fade-out-${e} {
  from { --vb-opacity-${e}: 1; }
  to { --vb-opacity-${e}: 0; }
}

[data-voice-beam="${e}"][data-paused] {
  animation-play-state: paused !important;
}
`}function Sn(e){if(e.look==="pixel"){const{id:L}=e;return`${Sn({...e,look:"glow",distortion:!1})}
${Ua(L,e.borderRadius,e.scale)}
[data-voice-beam="${L}"]::before,
[data-voice-beam="${L}"][data-active]::before,
[data-voice-beam="${L}"][data-fading]::before {
  content: none !important;
}
[data-voice-beam="${L}"][data-active]::after,
[data-voice-beam="${L}"][data-fading]::after {
  z-index: 4;
}
`}if(e.look==="surface")return Ua(e.id,e.borderRadius,e.scale);const{id:t,borderRadius:a,borderWidth:n,strokeOpacity:i,innerOpacity:s,bloomOpacity:o,innerShadow:r,colorVariant:d,colors:l,brightness:h,saturation:b,theme:u,hueBase:x=0,glowSize:m=1,glowWidth:T=1,glowHeight:c=1,strokeScale:f=1,innerScale:v=1,innerHeight:y=1,bloomScale:M=1,bloomHeight:P=1,coreSize:E=1,coreLight:H=0,coreLightWidth:Y=1,coreLightHeight:V=1,rangeWidth:$=1,rangeHeight:g=1,softness:p=1,distortion:C=!1,scale:S=1}=e,F=Math.round(28*S*10)/10,ee=Math.round(9*S*10)/10,j=Math.max(0,a-n),z=Math.round(Math.max(40,Math.min(95,70*p))),X=L=>T*L,R=L=>c*L,I=L=>Math.round(L*10)/10,W=`var(--vb-z-${t}, 1)`,O=L=>`calc(${I(L)}px * ${W})`,te=u==="dark",w=Mn[d][te?"dark":"light"].map((L,_)=>{const re=l?.[_];return re&&jr(re)||L}),k=d==="mono"?.6:1,Q=(i*k).toFixed(2),J=(s*k).toFixed(2),N=(o*k).toFixed(2),ae=h.toFixed(2),U=b.toFixed(2),de=`hue-rotate(calc(var(--voice-hue-base, ${x}deg) + var(--vb-hue-${t})))`,Ae=C?` url(#vb-distort-${t})`:"",Ke=`filter: ${de} brightness(${ae}) saturate(${U});`,At=`filter: ${de} brightness(${ae}) saturate(${U})${Ae};`,Tt=`filter: blur(${O(Yt(10,m))}) ${de} brightness(${ae}) saturate(${U});`,Ft=`filter: blur(${O(Yt(10,m))}) ${de} brightness(${ae}) saturate(${U})${Ae};`,Te=`calc(50% + var(--vb-cx-${t}) * var(--vb-w-${t}) * ${W})`,Je=`calc(100% + (2px + var(--vb-cy-${t})) * ${W})`,Pt=te?`radial-gradient(ellipse calc(${I(30*E)}px * var(--vb-w-${t}) * ${W}) calc(${I(30*E)}px * var(--vb-h-${t}) * ${W}) at ${Te} ${Je}, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.14) 30%, transparent 65%)`:`radial-gradient(ellipse calc(${I(40*E)}px * var(--vb-w-${t}) * ${W}) calc(${I(30*E)}px * var(--vb-h-${t}) * ${W}) at ${Te} ${Je}, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.22) 35%, transparent 70%)`,zt=Gt({id:t,colors:w,alpha:1,sw:X(f),sh:R(f),y:2,fade:z}),Wt=Gt({id:t,colors:w,alpha:.46,sw:X(.9*v),sh:R(.9*v*y),y:0,fade:z}),Ot=Gt({id:t,colors:w,alpha:te?.9:.7,sw:X(1.15*M),sh:R(1.5*M*P),y:0,fade:Math.min(95,z+2)}),ge=(L,_,re,fe=0)=>`radial-gradient(ellipse calc(${I(L*$)}px * var(--vb-w-${t}) * var(--vb-mw-${t}) * ${W}) calc((${I(_*g)}px * var(--vb-h-${t}) + var(--vb-bh-${t})) * ${W}) at ${Te} calc(100% + var(--vb-cy-${t}) * ${W}), white 0%, rgba(255, 255, 255, 0.5) ${re}%${fe>0?`, rgba(255, 255, 255, ${fe}) 85%`:""}, transparent 100%)`,Fe=(L,_)=>`opacity: calc(var(--vb-opacity-${t}, 1) * var(--vb-glow-${t}) * ${_} * var(--voice-${L}-opacity, 1) * var(--voice-strength, 1));`,Ue=(L,_,re,fe)=>`${L} {
  ${_}
  position: absolute;
  inset: 0;
  border-radius: ${O(a)};
  background: ${Wt};
  box-shadow: inset 0 0 ${O(ee)} 1px ${r};
  -webkit-mask-image:
    ${ge(170,64,45,.3)},
    linear-gradient(white, transparent ${O(F)}, transparent calc(100% - ${F}px * ${W}), white),
    linear-gradient(to right, white, transparent ${O(F)}, transparent calc(100% - ${F}px * ${W}), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    ${ge(170,64,45,.3)},
    linear-gradient(white, transparent ${O(F)}, transparent calc(100% - ${F}px * ${W}), white),
    linear-gradient(to right, white, transparent ${O(F)}, transparent calc(100% - ${F}px * ${W}), white);
  mask-composite: intersect, add;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 1;
  ${re}
  ${Fe("inner",J)}
  ${fe}
}`;return`
@property --vb-opacity-${t} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-voice-beam="${t}"] {
  position: relative;
  border-radius: ${a}px;
  overflow: hidden;
  --vb-h-${t}: 0.8;
  --vb-w-${t}: 1;
${ne.map((L,_)=>`  --vb-x${_}-${t}: ${L.x}px;
  --vb-l${_}-${t}: 1;
  --vb-y${_}-${t}: 0px;`).join(`
`)}
  --vb-glow-${t}: 0.4;
  --vb-z-${t}: 1;
  --vb-cx-${t}: 0px;
  --vb-cy-${t}: 0px;
  --vb-bh-${t}: 0px;
  --vb-bendA-${t}: 0;
  --vb-mw-${t}: 1;
  --vb-hue-${t}: 0deg;
  --vb-level-${t}: 0;
}

[data-voice-beam="${t}"][data-active] {
  animation: vb-fade-in-${t} 0.6s ease forwards;
}

[data-voice-beam="${t}"][data-fading] {
  animation: vb-fade-out-${t} 0.5s ease forwards;
}

/* Stroke — the colours painted into the 1px edge ring, masked to the centred ellipse. */
[data-voice-beam="${t}"][data-active]::after,
[data-voice-beam="${t}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${O(j)};
  padding: ${O(n)};
  clip-path: inset(0 round ${O(a)});
  background:
    ${Pt},
    ${zt};
  -webkit-mask:
    ${ge(170,64,45)},
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    ${ge(170,64,45)},
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 2;
  ${Fe("stroke",Q)}
  ${Ke}
}

/* Inner glow — soft light inside the element, faded off at the corners.
   With distortion on, this copy is clipped to ABOVE the band line (the
   polygon the driver writes each frame) and a mirror layer below carries
   the displacement filter, so only the glow under the line warps. */
${Ue(`[data-voice-beam="${t}"][data-active]::before,
[data-voice-beam="${t}"][data-fading]::before`,'content: "";',C?`clip-path: var(--vb-clip-above-${t}, inset(0 round ${a}px));`:`clip-path: inset(0 round ${a}px);`,Ke)}
${C?Ue(`[data-voice-beam="${t}"][data-active] [data-voice-beam-warp="inner"],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-warp="inner"]`,"display: block;",`clip-path: var(--vb-clip-below-${t}, inset(0 round ${a}px));`,At):""}

/* Bloom — the blurred halo, tallest of the three, above the content. */
[data-voice-beam="${t}"] [data-voice-beam-bloom],
[data-voice-beam="${t}"] [data-voice-beam-warp] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${O(j)};
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  opacity: 0;
}

[data-voice-beam="${t}"] [data-voice-beam-bloom],
[data-voice-beam="${t}"] [data-voice-beam-warp="bloom"] {
  -webkit-mask: ${ge(200,130,35)};
  mask: ${ge(200,130,35)};
  background: ${Ot};
  z-index: 3;
}

[data-voice-beam="${t}"][data-active] [data-voice-beam-bloom],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-bloom] {
  display: block;
  clip-path: ${C?`var(--vb-clip-above-${t}, inset(0 round ${a}px))`:`inset(0 round ${a}px)`};
  ${Fe("bloom",N)}
  ${Tt}
}
${C?`
[data-voice-beam="${t}"][data-active] [data-voice-beam-warp="bloom"],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-warp="bloom"] {
  display: block;
  clip-path: var(--vb-clip-below-${t}, inset(0 round ${a}px));
  ${Fe("bloom",N)}
  ${Ft}
}

/* Processing drops the distortion: the driver marks the wrapper once the
   warp has faded out, the warp layers leave the paint and the base layers
   give up their split at the band line. */
[data-voice-beam="${t}"][data-voice-warp="off"]::before,
[data-voice-beam="${t}"][data-voice-warp="off"] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${a}px);
}

[data-voice-beam="${t}"][data-voice-warp="off"] [data-voice-beam-warp] {
  display: none;
}`:""}

/* Epicentre — a soft white wash at the source, under the band line (the
   driver's clip; unclipped when no line is drawn), sitting above every
   glow layer and the band's halo so the centre reads lighter than the
   band (same z as the band canvases, painted after them). Sized by the voice like the
   other layers; off unless \`coreLight\` is set (the light theme sets it).
   Up to 1 it is the wash's opacity; past 1 the solid white core widens
   too, for a centre that stays lighter than a strong band. It follows the
   glow's presence but not \`strength\`, which would only dim it. */
${H>0?(()=>{const L=Math.max(0,Math.min(2,H-1)),_=Math.min(1,L),re=Math.max(0,L-1),fe=1+.3*L,Lt=I(45*_+27*re),Ht=I(40+25*_+15*re),Rt=Math.min(1,.55+.35*_+.1*re).toFixed(2),Et=I(72+14*_+8*re);return`[data-voice-beam="${t}"] [data-voice-beam-core] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${O(j)};
  overflow: hidden;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  /* The blur sits on this wrapper and the band-line clip on the child,
     so the cut edge is blurred too rather than left hard. */
  filter: blur(${O(Yt(8,m))});
  z-index: 4;
}

[data-voice-beam="${t}"] [data-voice-beam-core] > div {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse calc(${I(120*Y*fe*S)}px * var(--vb-w-${t}) * ${W}) calc((${I(70*V*fe*S)}px * var(--vb-h-${t}) + var(--vb-bh-${t})) * ${W}) at ${Te} calc(100% + var(--vb-cy-${t}) * ${W}), white 0%, white ${Lt}%, rgba(255, 255, 255, ${Rt}) ${Ht}%, transparent ${Et}%);
  clip-path: var(--vb-clip-below-${t}, none);
}

[data-voice-beam="${t}"][data-active] [data-voice-beam-core],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-core] {
  display: block;
  opacity: calc(var(--vb-opacity-${t}, 1) * min(1, var(--vb-glow-${t}) * ${Math.min(1,H).toFixed(2)} * ${(1.6+1.4*L).toFixed(2)}) * var(--voice-core-light-opacity, 1));
}
`})():""}
/* Band — the canvas the driver draws the bend's contour on: an organic
   bell with chromatic fringes. Fades with the root, follows the strength
   and turns with the hue drift like the other layers. */
[data-voice-beam="${t}"] [data-voice-beam-band],
[data-voice-beam="${t}"] [data-voice-beam-band-halo] {
  display: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 4;
}

[data-voice-beam="${t}"][data-active] [data-voice-beam-band],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-band],
[data-voice-beam="${t}"][data-active] [data-voice-beam-band-halo],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-band-halo] {
  display: block;
  opacity: calc(var(--vb-opacity-${t}, 1) * var(--voice-band-opacity, 1) * var(--voice-strength, 1));
  /* The blur vars are 0 where the canvas blurs its own strokes; where the
     2D context has no filter (WebKit) the driver sets them and the layers
     are blurred here instead — the ridge on the band canvas, its wider
     halo on the canvas beneath. */
  filter: blur(var(--vb-band-blur-${t}, 0px)) ${de} brightness(${ae}) saturate(${U});
}

[data-voice-beam="${t}"][data-active] [data-voice-beam-band-halo],
[data-voice-beam="${t}"][data-fading] [data-voice-beam-band-halo] {
  filter: blur(var(--vb-band-halo-blur-${t}, 0px)) ${de} brightness(${ae}) saturate(${U});
}

/* Resolution. The soft layers — inner light and its warp mirror, bloom and
   its mirror, the epicentre — are rastered at half size and scaled back
   up by the compositor: the box is halved, every length inside rides the
   layer's factor \`--vb-z\` at 0.5 (the driver also writes the band-line
   clips at half scale), and the will-change transform is rastered
   pre-scale where the engine does that (Chromium, Safari 18). For blurred
   gradients that is the same picture at a quarter of the raster and
   filter work, which is what a phone at 3x runs out of. The 1px stroke
   stays full-res on every screen: at half size it is half a CSS pixel,
   which a 3x phone rasters into a faint smear instead of the hairline,
   and the layer is cheap (no blur). The component sets
   \`data-voice-halfres\`. */
[data-voice-beam="${t}"][data-voice-halfres]::before,
[data-voice-beam="${t}"][data-voice-halfres] [data-voice-beam-warp],
[data-voice-beam="${t}"][data-voice-halfres] [data-voice-beam-bloom],
[data-voice-beam="${t}"][data-voice-halfres] [data-voice-beam-core] {
  --vb-z-${t}: 0.5;
  inset: auto;
  left: 0;
  top: 0;
  width: 50%;
  height: 50%;
  transform: translateZ(0) scale(2);
  transform-origin: 0 0;
}
${C?`[data-voice-beam="${t}"][data-voice-halfres][data-active]::before,
[data-voice-beam="${t}"][data-voice-halfres][data-fading]::before,
[data-voice-beam="${t}"][data-voice-halfres][data-active] [data-voice-beam-bloom],
[data-voice-beam="${t}"][data-voice-halfres][data-fading] [data-voice-beam-bloom] {
  clip-path: var(--vb-clip-above-z-${t}, inset(0 round ${O(a)}));
}
[data-voice-beam="${t}"][data-voice-halfres][data-active] [data-voice-beam-warp],
[data-voice-beam="${t}"][data-voice-halfres][data-fading] [data-voice-beam-warp] {
  clip-path: var(--vb-clip-below-z-${t}, inset(0 round ${O(a)}));
}
/* Processing (warp off): the mirrors are gone, so the base layers paint
   the whole box again — this must outweigh the split above. */
[data-voice-beam="${t}"][data-voice-halfres][data-voice-warp="off"]::before,
[data-voice-beam="${t}"][data-voice-halfres][data-voice-warp="off"] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${O(a)});
}`:`[data-voice-beam="${t}"][data-voice-halfres][data-active]::before,
[data-voice-beam="${t}"][data-voice-halfres][data-fading]::before,
[data-voice-beam="${t}"][data-voice-halfres][data-active] [data-voice-beam-bloom],
[data-voice-beam="${t}"][data-voice-halfres][data-fading] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${O(a)});
}`}
[data-voice-beam="${t}"][data-voice-halfres] [data-voice-beam-core] > div {
  clip-path: var(--vb-clip-below-z-${t}, none);
}
@keyframes vb-fade-in-${t} {
  to { --vb-opacity-${t}: 1; }
}

@keyframes vb-fade-out-${t} {
  from { --vb-opacity-${t}: 1; }
  to { --vb-opacity-${t}: 0; }
}

[data-voice-beam="${t}"][data-paused],
[data-voice-beam="${t}"][data-paused]::after,
[data-voice-beam="${t}"][data-paused]::before,
[data-voice-beam="${t}"][data-paused] [data-voice-beam-bloom] {
  animation-play-state: paused !important;
}
`}let Ie=null;function Vr(){if(typeof window>"u")return null;const e=window;return e.AudioContext??e.webkitAudioContext??null}function Xr(){const e=Vr();return e?(Ie||(Ie=new e),Ie.state==="suspended"&&Ie.resume().catch(()=>{}),Ie):null}const Kt=new WeakMap;function Yr(e){const t=Xr();if(!t||e.getAudioTracks().length===0)return null;let a=Kt.get(e);a||(a={node:t.createMediaStreamSource(e),refs:0},Kt.set(e,a)),a.refs+=1;const n=t.createAnalyser();n.fftSize=1024,n.smoothingTimeConstant=.5,a.node.connect(n);let i=!1;return{analyser:n,release:()=>{if(!i){i=!0;try{a.node.disconnect(n)}catch{}if(a.refs-=1,a.refs<=0){try{a.node.disconnect()}catch{}Kt.delete(e)}}}}}const kn=2,Gr=3.2,we=6;function oa(e,t){let a=Math.imul(e,668265261)^Math.imul(t,374761393);return a=Math.imul(a^a>>>15,2246822507),a^=a>>>13,(a>>>0)/4294967296}const Cn=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(e=>(e+.5)/16),Qa=4,Kr=.16,Mt=new WeakMap;function An(e){const t=Mt.get(e.canvas);if(!t)return null;const a=performance.now(),n=new Set;return t.forEach((i,s)=>{a>i?t.delete(s):n.add(s)}),t.size||Mt.delete(e.canvas),n.size?n:null}function Tn(e,t,a){let n=Mt.get(e.canvas);n||Mt.set(e.canvas,n=new Map),n.set(t,Math.max(n.get(t)??0,a))}function Qt(e,t,a,n,i,s,o=-1){if(e.litN>=e.litX.length){const d=Math.max(1024,e.litX.length*2),l=(h,b)=>{const u=b(d);return u.set(h),u};e.litX=l(e.litX,h=>new Float32Array(h)),e.litY=l(e.litY,h=>new Float32Array(h)),e.litS=l(e.litS,h=>new Float32Array(h)),e.litV=l(e.litV,h=>new Float32Array(h)),e.litC=l(e.litC,h=>new Int32Array(h)),e.litM=l(e.litM,h=>new Int32Array(h))}const r=e.litN++;e.litX[r]=t,e.litY[r]=a,e.litS[r]=n,e.litV[r]=i,e.litC[r]=s,e.litM[r]=o}const Jr=140,Ur=16,_a=.95,Qr=170,_r=13;function Zr(e,t){const a=e.getContext("2d");if(!a)return null;const n=t?.getContext("2d")??null,i=new Float32Array(0);return{canvas:e,ctx:a,glowCanvas:n?t:null,glowCtx:n,magnetKey:"",mx:i,my:i,mvx:i,mvy:i,litX:i,litY:i,litS:i,litV:i,litC:new Int32Array(0),litM:new Int32Array(0),litN:0,dust:i,dustC:new Int32Array(0),dustCols:0,dustAny:!1,travelX:NaN,travelV:0}}const ce=ne.length,pt=new Float32Array(ce*3),Fn=new Float32Array(ce),Pn=new Float32Array(ce),ei=new Float32Array(ce),la=new Float32Array(ce),Za=.62,Jt=1.35,vt=new Float32Array(9);let _t=0,zn=1,Ce=new Float32Array(0),Ee=0,je=0,St=1,kt=0,Wn=.18,he=0;const be=new Float32Array(3),Ye=new Map;let On=()=>"";const ti=.12,ai=2,en=.6,ni=2.5;function Ln(e){const t=e*Math.PI/180,a=Math.cos(t),n=Math.sin(t);return[.213+a*.787-n*.213,.715-a*.715-n*.715,.072-a*.072+n*.928,.213-a*.213+n*.143,.715+a*.285+n*.14,.072-a*.072-n*.283,.213-a*.213-n*.787,.715-a*.715+n*.715,.072+a*.928+n*.072]}function Hn(e){return[.213+.787*e,.715-.715*e,.072-.072*e,.213-.213*e,.715+.285*e,.072-.072*e,.213-.213*e,.715-.715*e,.072+.928*e]}function Ct(e,t,a,n,i,s){i[s]=Math.min(1,Math.max(0,e[0]*t+e[1]*a+e[2]*n)),i[s+1]=Math.min(1,Math.max(0,e[3]*t+e[4]*a+e[5]*n)),i[s+2]=Math.min(1,Math.max(0,e[6]*t+e[7]*a+e[8]*n))}function ri(e,t){je=0;const a=t.band;if(!a||a.length<2||e.bandWidth<=0||(je=Math.min(1,.6*e.bandStrength*t.bandAlpha)*.85,je<=.004))return;Ce.length<a.length&&(Ce=new Float32Array(a.length)),Ee=a.length,_t=a[0][0],zn=(a[a.length-1][0]-_t)/(a.length-1)||1;for(let d=0;d<a.length;d++)Ce[d]=a[d][1];St=Math.max(.9,1.5*e.bandWidth*(1+.35*t.level)),kt=t.bandSplit*.55,Wn=e.bandTail>0?.015:.18;const n=Ln(t.hue),i=Hn(e.saturation),s=e.layers.brightness,o=new Float32Array(3),r=[e.bandColors.core,e.bandColors.above,e.bandColors.below];for(let d=0;d<3;d++){const[l,h,b]=r[d].split(",").map(u=>Number(u)/255);Ct(n,l,h,b,o,0),Ct(i,Math.min(1,o[0]*s),Math.min(1,o[1]*s),Math.min(1,o[2]*s),vt,d*3)}}function ii(e,t){const a=Ln(t),n=Hn(e.saturation),i=e.layers.brightness,s=new Float32Array(3);for(let o=0;o<ce;o++){const[r,d,l]=e.palette[o%e.palette.length];Ct(a,r/255,d/255,l/255,s,0),Ct(n,Math.min(1,s[0]*i),Math.min(1,s[1]*i),Math.min(1,s[2]*i),pt,o*3)}}let wt=0,ke=0,Rn=0,En=1;const oi=.5;let Zt=0,jn=0,Nn=0;function qn(e){if(Zt<=0)return 1;const t=(e-jn)*Nn;return 1+Zt*t*t}function xt(e,t,a,n){let i=1;const s=qn(e);for(let o=0;o<ce;o++){const r=(e-a.lobeX[o])*Fn[o],d=(t-(a.ch+a.lobeY[o]))*Pn[o]*s,l=r*r+d*d,h=Math.sqrt(l)/n,b=h<1?1-h:0;ei[o]=b,la[o]=a.lobeL[o]>.01?Math.exp(-l/(Za*Za))*Math.min(1,a.lobeL[o]):0,i*=1-b*.92}return 1-i}function Bn(e,t,a,n,i,s){let o=e,r=1;if(ke!==0){const u=Math.abs(ke)*oi,x=wt+ke*Rn*.85,m=(e-x)*ke;let T,c;m>0?(T=wt+ke*m*4,c=1):(T=wt,c=Math.pow(Math.max(0,1+m/En),1.35)),o=e+(T-e)*u,r=1+(c-1)*u}li(o,t),r<1&&(he*=r,be[0]*=r,be[1]*=r,be[2]*=r);const d=(o-a.beamX)/i,l=(t-(a.ch+a.cy))/s*qn(o),h=Math.sqrt(d*d+l*l);if(h>=1)return 0;const b=h<.45?1-.5*h/.45:.5*(1-(h-.45)/.55);return xt(o,t,a,n)*b*r}function li(e,t){if(he=0,be[0]=be[1]=be[2]=0,je<=.004||Ee<2)return;const a=(e-_t)/zn;if(a<0||a>Ee-1)return;const n=Math.min(Ee-2,Math.floor(a)),i=Ce[n]+(Ce[n+1]-Ce[n])*(a-n),s=a/(Ee-1),o=Math.min(1,Math.min(s,1-s)/Wn),r=je*o;if(r<=.004)return;const d=1/(St*St),l=t-i,h=t-(i-kt),b=t-(i+kt),u=Math.exp(-l*l*d),x=Math.exp(-h*h*d)*.6,m=Math.exp(-b*b*d)*.6;be[0]=u*r,be[1]=x*r,be[2]=m*r,he=Math.min(1,Math.max(u,x,m)*r)}const le=new Float32Array(3);function Dn(){let e=0,t=0,a=0,n=0;for(let s=0;s<ce;s++){const o=la[s];e+=o,t+=pt[s*3]*o,a+=pt[s*3+1]*o,n+=pt[s*3+2]*o}for(let s=0;s<3;s++){const o=be[s]*ni;o<=0||(e+=o,t+=vt[s*3]*o,a+=vt[s*3+1]*o,n+=vt[s*3+2]*o)}if(e<=1e-6)return!1;t/=e,a/=e,n/=e;const i=.2126*t+.7152*a+.0722*n;return le[0]=Math.min(1,Math.max(0,i+(t-i)*Jt)),le[1]=Math.min(1,Math.max(0,i+(a-i)*Jt)),le[2]=Math.min(1,Math.max(0,i+(n-i)*Jt)),!0}function si(e,t,a){var n;sa.set(e.canvas,e);const{cw:i,ch:s}=a,o=Math.min(kn,typeof window<"u"&&window.devicePixelRatio||1),r=Math.round(i*o),d=Math.round(s*o),{canvas:l,ctx:h}=e;(l.width!==r||l.height!==d)&&(l.width=r,l.height=d),h.setTransform(o,0,0,o,0,0),h.clearRect(0,0,i,s),ii(t,a.hue),ri(t,a);const b=t.layers,u=b.glowWidth*1.15*b.bloomScale,x=b.glowHeight*1.5*b.bloomScale*b.bloomHeight;for(let g=0;g<ce;g++){const p=ne[g];Fn[g]=1/Math.max(1,Math.round(p.w*u)*a.w),Pn[g]=1/Math.max(1,Math.round(p.h*x)*a.h*Math.max(.02,a.lobeL[g]))}const m=Math.max(40,Math.min(95,70*b.softness))/100,T=Math.max(1,170*t.rangeWidth*a.w*a.maskWidth),c=Math.max(1,64*t.rangeHeight*a.h+a.lift),f=Math.min(1,a.glow*1.15);Zt=Math.max(0,t.pixelDome)*2.2,jn=i/2,Nn=2/Math.max(1,i);let v=0,y=0;for(let g=0;g<ce;g++)v+=a.lobeL[g],y+=a.lobeX[g]*a.lobeL[g];const M=v>1e-4?y/v:i/2,P=Math.max(0,a.dt);if(e.travelX===e.travelX&&P>0){const g=(M-e.travelX)/P;e.travelV+=(g-e.travelV)*(1-Math.exp(-P/.08))}e.travelX=M;const E=a.gather??0;if(wt=M,ke=E>.02&&!t.reducedMotion?Math.max(-1,Math.min(1,e.travelV/(i*.33)))*E:0,ke!==0){let g=0;for(let F=0;F<ce;F++)g+=a.lobeY[F]*a.lobeL[F];const p=a.ch+(v>1e-4?g/v:0),C=xt(M,p,a,m);let S=8;if(C>.01)for(let F=4;F<i/2&&!(xt(M+F,p,a,m)+xt(M-F,p,a,m)<C);F+=4)S=F;Rn=S,En=Math.max(24,S*3.2)}let H=Math.max(0,a.ch+a.cy-c);if(je>.004)for(let g=0;g<Ee;g++)H=Math.min(H,Ce[g]-3*St-kt);H=Math.max(0,H);const Y=((n=t.lookPlugin)==null?void 0:n.kind)==="pixel"?t.lookPlugin:null;Y?Y.paint(hi(e,h,t,a,m,T,c,f,H)):di(e,h,t,a,m,T,c,f,H);const{glowCanvas:V,glowCtx:$}=e;if(V&&$){const g=Math.max(1,Math.ceil(i/Qa)),p=Math.max(1,Math.ceil(s/Qa));if((V.width!==g||V.height!==p)&&(V.width=g,V.height=p),$.clearRect(0,0,g,p),t.pixelGlow>0){if($.imageSmoothingEnabled=!0,$.imageSmoothingQuality="high",$.drawImage(l,0,0,g,p),Y){const C=Math.max(1,Math.min(4,Math.round(Y.halo??1)));if(C>1){$.globalCompositeOperation="lighter";for(let S=1;S<C;S++)$.drawImage(l,0,0,g,p);$.globalCompositeOperation="source-over"}}else if(Ye.size){$.save(),$.setTransform(g/i,0,0,p/s,0,0),$.globalCompositeOperation="lighter";for(let C=0;C<ai;C++)Ye.forEach((S,F)=>{$.fillStyle=On(F),$.fill(S)});$.restore()}}}}const ci=.3;function In(e,t,a,n,i){const s=t*a;if(e.dust.length!==s||e.dustCols!==t){e.dust=new Float32Array(s),e.dustC=new Int32Array(s),e.dustCols=t,e.dustAny=!1;return}if(!e.dustAny||n<=0)return;const o=i>0?Math.exp(-n/i):0,r=e.dust;let d=!1;for(let l=0;l<s;l++)r[l]<=0||(r[l]*=o,r[l]<.02?r[l]=0:d=!0);e.dustAny=d}function Vn(e,t,a,n,i){if(n<=.05||a<ci)return;const s=Math.min(1,a*n);s>e.dust[t]&&(e.dust[t]=s,e.dustC[t]=i,e.dustAny=!0)}function ea(e,t,a,n,i,s,o,r){const d=t.dust[a];if(!(d>0))return!1;const l=.22+.78*oa(n+17,i+31);if(d<l)return!1;const h=Math.min(1,(d-l)*5)*.9,b=t.dustC[a];return e.fillStyle=`rgba(${b>>16&255},${b>>8&255},${b&255},${h.toFixed(3)})`,e.fillRect(s-r/2,o-r/2,r,r),!0}function Xn(e,t,a,n,i,s,o,r){const d=t.reducedMotion?0:Math.max(0,Math.min(1,t.pixelMagnet)),l=`${n}x${i}@${s.toFixed(2)}`;e.magnetKey!==l&&(e.magnetKey=l,e.mx=new Float32Array(n*i),e.my=new Float32Array(n*i),e.mvx=new Float32Array(n*i),e.mvy=new Float32Array(n*i));const h=Math.sqrt(Math.max(.05,t.scale)),b=Jr*h*(.55+.45*d),u=a.pointer&&d>0?a.pointer.x:NaN,x=a.pointer&&d>0?a.pointer.y:NaN;if(aa.clear(),u===u){const c=Math.max(1,Math.round(Ur*d)),f=[];for(let v=0;v<e.litN;v++){const y=e.litM[v];if(y<0||y>=n*i)continue;const M=o+(y%n+.5)*s,P=r+(Math.floor(y/n)+.5)*s,E=Math.hypot(u-M,x-P);E>b||(f.length<c?(f.push([E,y]),f.sort((H,Y)=>H[0]-Y[0])):E<f[c-1][0]&&(f[c-1]=[E,y],f.sort((H,Y)=>H[0]-Y[0])))}for(let v=0;v<f.length;v++){const[y,M]=f[v],P=y/b;aa.set(M,(1-P*P)*(1-.35*v/Math.max(1,f.length)))}}const m=Math.min(.05,a.dt),T=m>0?Math.max(1,Math.ceil(m/(1/120))):0;return{px:u,py:x,steps:T,h:T?m/T:0}}function Yn(e,t,a,n,i,s,o){const{mx:r,my:d,mvx:l,mvy:h}=e;let b=r[a],u=d[a];const x=aa.get(a)??0,m=x>0?(t.px-s)*_a*x:0,T=x>0?(t.py-o)*_a*x:0;if(t.steps&&(x>.001||b!==0||u!==0||l[a]!==0||h[a]!==0)){const c=.8+.4*oa(n,i),f=Qr/c,v=_r/c;let y=l[a],M=h[a];const P=t.h;for(let E=0;E<t.steps;E++)y+=((m-b)*f-y*v)*P,M+=((T-u)*f-M*v)*P,b+=y*P,u+=M*P;x<=.001&&Math.abs(b)+Math.abs(u)<.02&&Math.abs(y)+Math.abs(M)<.05&&(b=u=y=M=0),r[a]=b,d[a]=u,l[a]=y,h[a]=M}return[b,u]}function di(e,t,a,n,i,s,o,r,d){const{cw:l,ch:h}=n,b=Gr*Math.sqrt(Math.max(.05,a.scale))*Math.max(.3,a.pixelSize),u=Math.max(1,b-Math.max(.6,b*.22)),x=Math.ceil(l/b),m=Math.ceil(h/b),T=h-m*b,c=(l-x*b)/2,f=we-1,v=new Map,y=new Map;Ye.clear();const M=u*.42,P=Xn(e,a,n,x,m,b,c,T);In(e,x,m,n.dt,a.pixelDust);const E=a.pixelDust>0?n.gather??0:0,H=u*.8;e.litN=0;const Y=An(e);for(let $=m-1;$>=0;$--){const g=T+($+.5)*b;if(g+b<d)break;for(let p=0;p<x;p++){const C=c+(p+.5)*b,S=$*x+p,[F,ee]=Yn(e,P,S,p,$,C,g),j=C+F,z=g+ee,X=1-(1-Bn(C,g,n,i,s,o)*r)*(1-he);if(X<=.004){ea(t,e,S,p,$,C,g,H);continue}const R=Math.min(1,Math.pow(X,.65)*1.15),I=Cn[($&3)*4+(p&3)],W=R>=I*.92+.03;if(!W&&(ea(t,e,S,p,$,C,g,H)||R<.06)||!Dn())continue;const O=Math.max(0,R-.7)/.3,te=N=>Math.min(f,Math.floor((N+(1-N)*O*.6)*f+I)),w=(te(le[0])*we+te(le[1]))*we+te(le[2]);if(Y&&Y.has(S)){if(W){const N=U=>Math.round(te(U)/f*255),ae=u*(1+en*he);Qt(e,j,z,ae,Math.max(R,he),N(le[0])<<16|N(le[1])<<8|N(le[2]),S)}continue}const k=W?v:y;let Q=k.get(w);Q||(Q=new Path2D,k.set(w,Q));const J=W?u*(1+en*he):M;if(Q.rect(j-J/2,z-J/2,J,J),W&&he>ti){let N=Ye.get(w);N||(N=new Path2D,Ye.set(w,N)),N.rect(j-J/2,z-J/2,J,J)}if(W){const N=U=>Math.round(te(U)/f*255),ae=N(le[0])<<16|N(le[1])<<8|N(le[2]);Qt(e,j,z,J,Math.max(R,he),ae,S),Vn(e,S,R,E,ae)}}}const V=$=>{const g=$%we,p=Math.floor($/we)%we,C=Math.floor($/(we*we)),S=F=>Math.round(F/f*255);return`rgb(${S(C)},${S(p)},${S(g)})`};On=V,t.globalAlpha=Kr,y.forEach(($,g)=>{t.fillStyle=V(g),t.fill($)}),t.globalAlpha=1,v.forEach(($,g)=>{t.fillStyle=V(g),t.fill($)})}let Oe=null,ta=null,Gn=1,Kn=1,Jn=1,Un=1,tn=0,an={px:NaN,py:NaN,steps:0,h:0},Le=null;const ue={ctx:null,config:null,cw:0,ch:0,top:0,lobes:la,rgb:le,light(e,t){return 1-(1-Bn(e,t,ta,Gn,Kn,Jn)*Un)*(1-he)},blend:Dn,hash:oa,bayer:(e,t)=>Cn[(t&3)*4+(e&3)],grid(e,t,a,n,i){const s=Oe,o=ta;an=Xn(s,ue.config,o,e,t,a,n,i),In(s,e,t,o.dt,ue.config.pixelDust),tn=ue.config.pixelDust>0?o.gather??0:0,s.litN=0,Le=An(s)},pull:(e,t,a,n,i)=>Yn(Oe,an,e,t,a,n,i),away:e=>Le!==null&&Le.has(e),lit(e,t,a,n,i,s){Qt(Oe,e,t,a,n,i,s),Le&&Le.has(s)||Vn(Oe,s,n,tn,i)},dust:(e,t,a,n,i,s)=>ea(ue.ctx,Oe,e,t,a,n,i,s)};function hi(e,t,a,n,i,s,o,r,d){return Oe=e,ta=n,Gn=i,Kn=s,Jn=o,Un=r,ue.ctx=t,ue.config=a,ue.cw=n.cw,ue.ch=n.ch,ue.top=d,e.litN=0,Le=null,ue}const aa=new Map,Qn=26,sa=new WeakMap;function bi(e,t){const a=new Map,n=sa.get(e);if(!n||!t.size)return a;for(let i=0;i<n.litN;i++)t.has(n.litM[i])&&a.set(n.litM[i],i);return a}const nn=new WeakMap;function _n(e,t){const a=e.getContext("2d");if(!a||!t.length)return;let n=nn.get(e);if(n||nn.set(e,n={flyers:[],running:!1}),n.flyers.push(...t),n.running)return;n.running=!0;const i=n,s=o=>{var r;const d=e.clientWidth,l=e.clientHeight,h=Math.min(kn,typeof window<"u"&&window.devicePixelRatio||1),b=Math.round(d*h),u=Math.round(l*h);(e.width!==b||e.height!==u)&&(e.width=b,e.height=u),a.setTransform(h,0,0,h,0,0),a.clearRect(0,0,d,l);const x=((r=i.flyers.find(c=>c.surface))==null?void 0:r.surface)??null,m=x?sa.get(x):void 0,T=x?bi(x,new Set(i.flyers.filter(c=>c.arrive).map(c=>c.cell))):new Map;i.flyers=i.flyers.filter(c=>{const f=((o-c.t0)/1e3-c.delay)/c.dur,v=c.arrive?T.get(c.cell):void 0;if(c.arrive&&m&&v!==void 0&&(c.x1=m.litX[v],c.y1=m.litY[v],c.s=Math.max(1.5,m.litS[v]),c.rgb=ca(m.litC[v])),f>=1){if(!c.arrive||o>=c.hold)return!1;if(v===void 0){c.gone||(c.gone=o);const p=1-(o-c.gone)/150;if(p<=0)return!1;a.fillStyle=`rgba(${c.rgb},${p.toFixed(3)})`}else c.gone=0,a.fillStyle=`rgb(${c.rgb})`;return a.fillRect(c.x1-c.s/2,c.y1-c.s/2,c.s,c.s),!0}if(f<=0)return c.arrive||(a.fillStyle=`rgb(${c.rgb})`,a.fillRect(c.x0-c.s/2,c.y0-c.s/2,c.s,c.s)),!0;const y=p=>p*p*(2.2-1.2*p),M=c.arrive?1-y(1-f):y(f),P=p=>{const C=1-p,S=C*C*c.x0+2*C*p*c.cx+p*p*c.x1,F=C*C*c.y0+2*C*p*c.cy+p*p*c.y1;if(!c.wa)return[S,F];const ee=2*C*(c.cx-c.x0)+2*p*(c.x1-c.cx),j=2*C*(c.cy-c.y0)+2*p*(c.y1-c.cy),z=Math.hypot(ee,j)||1,X=c.wa*Math.sin(Math.PI*p)*Math.sin(2*Math.PI*c.wf*p+c.wp);return[S-j/z*X,F+ee/z*X]},[E,H]=P(M),[Y,V]=P(Math.max(0,M-.07)),$=c.s*(c.arrive?.35+.65*M:1-.65*M),g=c.arrive?Math.min(1,f/.15):f>.85?(1-f)/.15:1;return a.strokeStyle=`rgba(${c.rgb},${(.35*g).toFixed(3)})`,a.lineWidth=$*.7,a.beginPath(),a.moveTo(Y,V),a.lineTo(E,H),a.stroke(),a.fillStyle=`rgba(${c.rgb},${g.toFixed(3)})`,a.fillRect(E-$/2,H-$/2,$,$),!0}),i.flyers.length?requestAnimationFrame(s):(a.clearRect(0,0,d,l),i.running=!1)};requestAnimationFrame(s)}function Zn(e,t,a){const n=e.litN,i=new Set;let s=0;for(let r=0;r<n;r++)s+=.15+e.litV[r]*e.litV[r];const o=Math.min(t,n);for(let r=0;i.size<o&&r<o*12;r++){let d=a()*s,l=0;for(;l<n-1&&(d-=.15+e.litV[l]*e.litV[l],!(d<=0));l++);i.add(l)}return[...i]}function er(){let e=Math.random()*4294967295>>>0||2654435769;return()=>(e^=e<<13,e^=e>>>17,e^=e<<5,(e>>>0)/4294967296)}function ui(e){return{x:e.x,y:e.y+(e.h??0)*.3}}function tr(e,t,a,n){const i=ui(a),s=a.w??a.h??0;i.x+=(n()-.5)*s*.5,i.y+=(n()-.5)*(a.h??0)*.25;const o=a.y+(a.h??0)/2,r=i.x-e,d=i.y-t,l=Math.sqrt(r*r+d*d)||1;return{dist:l,ex:i.x,ey:i.y,cx:i.x-r*(.02+.4*n())+(n()-.5)*l*.22,cy:Math.max(o+4,Math.min(t,o+(t-o)*(.25+.55*n()))),wa:n()<.25?0:(n()-.5)*Math.min(18,4+l*.05)*2,wf:.6+n()*1.4,wp:n()*Math.PI*2}}const ca=e=>`${e>>16&255},${e>>8&255},${e&255}`;function fi(e,t,a,n){if(n||e.litN===0)return;const i=er(),s=performance.now(),o=Zn(e,Qn,i),r=o.map(l=>{const h=e.litX[l],b=e.litY[l],{dist:u,cx:x,cy:m,ex:T,ey:c,wa:f,wf:v,wp:y}=tr(h,b,a,i);return{x0:h,y0:b,cx:x,cy:m,x1:T,y1:c,wa:f,wf:v,wp:y,s:Math.max(1.5,e.litS[l]),rgb:ca(e.litC[l]),delay:Math.min(.22,u/2400)+i()*.14,dur:.38+Math.min(.4,u/900)+i()*.26,t0:s,arrive:!1,cell:-1,surface:null,hold:0,gone:0}});if(!r.length)return;const d=s+(Math.max(...r.map(l=>l.delay+l.dur))+.05)*1e3+600;for(const l of o)Tn(e,e.litM[l],d);_n(t,r)}function gi(e,t,a,n,i){if(n||e.litN===0)return;const s=er(),o=performance.now(),r=[];for(const d of Zn(e,Qn,s)){const l=e.litX[d],h=e.litY[d],{dist:b,cx:u,cy:x,ex:m,ey:T,wa:c,wf:f,wp:v}=tr(l,h,a,s),y=Math.min(.08,b/4e3)+s()*.1,M=.38+Math.min(.4,b/900)+s()*.26;r.push({x0:m,y0:T,cx:u,cy:x,x1:l,y1:h,wa:c,wf:f,wp:v,s:Math.max(1.5,e.litS[d]),rgb:ca(e.litC[d]),delay:y,dur:M,t0:o,arrive:!0,cell:e.litM[d],surface:e.canvas,hold:Math.max(i,o+(y+M)*1e3),gone:0}),Tn(e,e.litM[d],o+(y+M)*1e3)}_n(t,r)}const ar={gather:0,offset:0,stretch:0,heldLevel:0,cornerFollow:0},na=new WeakMap;function mi(e){let t=na.get(e);return t||(t={level:0,bands:[0,0,0],phase:0,motion:{...ar},t:0,lastTs:0,warp:1,drift:0,fast:0,fastBands:[0,0,0]},na.set(e,t)),t}const Ge=new Set,rn=new Float32Array(ne.length),on=new Float32Array(ne.length),ln=new Float32Array(ne.length),sn=new Float32Array(ne.length),cn=new Float32Array(ne.length);let Ne=null,ra=0;const pi=1e3/60-2,vi=22,wi=500,xi=4e3;let $t=0,Ut=!1,gt=!1,He=0,dn=0;const nr=Math.PI*2,$i=5,yi=1.7,Mi=[[80,300],[300,2e3],[2e3,6e3]];function Re(e){return e<0?0:e>1?1:e}function hn(e,t){const a=t/2;return((e+a)%t+t)%t-a}function bn(e,t){const a=e/(t/2+4);return Math.max(0,1-a*a)}function un(e,t){if(e<=t)return 0;const a=(e-t)/Math.max(.001,1-t);return Re((1-Math.exp(-3*a))/(1-Math.exp(-3)))}function Ve(e,t,a,n,i){const s=t>e?n:i,o=1-Math.exp(-a/Math.max(.001,s));return e+(t-e)*o}const Si=2,ki=.06,Ci=.35,Ai=.03,fn=.03,Ti=!(typeof navigator<"u"&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent)),gn=.05,Fi=6,Pi=12,zi=.1,mn=.1,Wi=170,Oi=64,pn=56;function Li(e,t,a,n){const i=e<0?1-n:1+n,s=Math.max(.05,a*i),o=Math.exp(-Math.pow(Math.abs(e)/s,t)),r=Math.exp(-Math.pow(1/s,t));return Math.max(0,(o-r)/(1-r))}function Hi(e,t,a,n,i){if(a<=0||t<=0)return 0;const s=t*Math.max(0,Math.min(.98,n));if(e<=s)return 0;const o=Math.min(1,(e-s)/Math.max(1,t-s));return a*Math.pow(o,Math.max(.5,i))}function rr(e,t,a){return Math.max(0,Math.min(e,t/2,a/2))}function yt(e,t,a,n=0){if(a<=0)return 0;const i=Math.min(e,t-e)-n;if(i>=a)return 0;if(i<=0)return a;const s=a-i;return a-Math.sqrt(Math.max(0,a*a-s*s))}function vn(e,t,a,n){const i=a/2+t.cx*t.w,s=Wi*e.rangeWidth*t.w*t.mw,o=n*.82*Math.min(1,e.scale),r=Math.min(o,(Oi*e.rangeHeight*t.h+t.lift)*e.bandPosition),d=n-e.bandOffset,l=Math.min(1,t.corner*4),h=e.bandTail*(1-l*l*(3-2*l)),b=h>.001,u=b?e.bandTailOverflow:0,x=b?-u:i-s,m=b?a+u:i+s,T=[];for(let c=0;c<=pn;c++){const f=x+(m-x)*c/pn,v=Math.max(-1,Math.min(1,(f-i)/Math.max(1,s))),y=(f<i?i:a-i)+u,M=Li(v,e.bandCurve,e.bandSpread,e.bandSkew)+Hi(Math.abs(f-i),y,h,e.bandTailPosition,e.bandTailCurve),P=t.corner>0?yt(f,a,rr(e.radius,a,n))*t.corner:0;T.push([f,d-r*M-P])}return T}function Ri(e,t,a,n,i){for(const[s,o]of[["",1],["-z",.5]]){const r=b=>(b*o).toFixed(1)+"px",d=a.map(([b,u])=>`${r(b)} ${r(u)}`),l=`polygon(0 ${r(i)}, ${d.join(", ")}, ${r(n)} ${r(i)})`,h=`polygon(0 0, ${r(n)} 0, ${r(n)} ${r(i)}, ${d.slice().reverse().join(", ")}, 0 ${r(i)})`;e.style.setProperty(`--vb-clip-below${s}-${t}`,l),e.style.setProperty(`--vb-clip-above${s}-${t}`,h)}}function Ei(e,t,a){let n=a;for(let r=0;r<t.length;r++)t[r][1]<n&&(n=t[r][1]);const i=Math.max(0,Math.min(.9,Math.floor((n-Fi)/a/gn)*gn));if(i===e.filterTop)return;e.filterTop=i;const s=1+Math.max(zi,Pi/a),o=e.filter;o.setAttribute("x",`${-mn*100}%`),o.setAttribute("width",`${(1+2*mn)*100}%`),o.setAttribute("y",`${(i*100).toFixed(0)}%`),o.setAttribute("height",`${((s-i)*100).toFixed(1)}%`)}function ji(e,t,a){const{canvas:n,ctx:i,el:s,config:o}=e;if(!n||!i)return;const r=s.clientWidth,d=s.clientHeight;if(!r||!d)return;const l=Math.min(Si,typeof window<"u"&&window.devicePixelRatio||1),h=Math.round(r*l),b=Math.round(d*l);(n.width!==h||n.height!==b)&&(n.width=h,n.height=b),i.setTransform(l,0,0,l,0,0),i.clearRect(0,0,r,d);const u=e.haloCanvas,x=e.haloCtx;u&&x&&((u.width!==h||u.height!==b)&&(u.width=h,u.height=b),x.setTransform(l,0,0,l,0,0),x.clearRect(0,0,r,d));const m=Math.min(1,.6*o.bandStrength*t.strength);if(m<.005||o.bandWidth<=0)return;const T=o.theme==="dark",c=o.bandWidth*(1+.35*t.level),f=o.bandAberration*(.35+.65*t.level),v=(4+12*f)*o.scale,y=4*f*o.scale,M=(z,X)=>{i.beginPath(),i.moveTo(a[0][0]+z,a[0][1]+X);for(let R=1;R<a.length;R++)i.lineTo(a[R][0]+z,a[R][1]+X)},P={r:o.bandColors.above,g:o.bandColors.mid,c:o.bandColors.core,b:o.bandColors.below},E=(T?.42:.4)*m,H=14*c,Y=3.5*o.bandWidth/2,V=Y*l,$=typeof i.filter=="string",g=$?"0px":`${Y.toFixed(2)}px`;e.cssBlur!==g&&(s.style.setProperty(`--vb-band-blur-${o.id}`,g),s.style.setProperty(`--vb-band-halo-blur-${o.id}`,$?"0px":`${(Y*3).toFixed(2)}px`),e.cssBlur=g);const p=[[1,.16],[.72,.2],[.46,.26],[.22,.34]],C=[{rgb:P.r,a:1,ox:y,oy:-v},{rgb:P.g,a:.55,ox:y*.35,oy:-v*.35},{rgb:P.b,a:1,ox:-y,oy:v},{rgb:P.c,a:.9,ox:0,oy:0}];i.lineCap="round",i.lineJoin="round",i.globalCompositeOperation="source-over";const S=a[0][0],F=a[a.length-1][0],ee=(z,X)=>{const R=i.createLinearGradient(S,0,F,0),I=o.bandTail>0?.015:.18;return R.addColorStop(0,`rgba(${z}, 0)`),R.addColorStop(I,`rgba(${z}, ${X.toFixed(3)})`),R.addColorStop(1-I,`rgba(${z}, ${X.toFixed(3)})`),R.addColorStop(1,`rgba(${z}, 0)`),R},j=!$&&x?x:i;$&&(i.filter=`blur(${(V*3).toFixed(1)}px)`),j.lineCap="round",j.lineJoin="round",j.strokeStyle=ee(P.c,E*.3),j.lineWidth=H*2.2,j.beginPath(),j.moveTo(a[0][0],a[0][1]);for(let z=1;z<a.length;z++)j.lineTo(a[z][0],a[z][1]);j.stroke(),$&&(i.filter=`blur(${V.toFixed(1)}px)`);for(const z of C)for(const[X,R]of p)i.strokeStyle=ee(z.rgb,E*z.a*R),i.lineWidth=Math.max(.6,H*X),M(z.ox,z.oy),i.stroke();$&&(i.filter="none"),i.globalCompositeOperation="source-over"}function Ni(e){return(1-Math.cos(nr*e))/2}function qi(e,t){const a=e.analyser,n=e.time,i=e.freq;a.getFloatTimeDomainData(n);let s=0;for(let r=0;r<n.length;r++)s+=n[r]*n[r];t.level=Math.sqrt(s/n.length)*$i*e.config.sensitivity,a.getByteFrequencyData(i);const o=a.context.sampleRate/a.fftSize;for(let r=0;r<3;r++){const[d,l]=Mi[r],h=Math.max(0,Math.floor(d/o)),b=Math.min(i.length-1,Math.ceil(l/o));let u=0;for(let m=h;m<=b;m++)u+=i[m];const x=b>=h?u/(b-h+1)/255:0;t.bands[r]=x*yi*e.config.sensitivity}}const Se={level:0,bands:[0,0,0]};function ir(e){Ne=requestAnimationFrame(ir);const t=$t?e-$t:0;if($t=e,Ut){if(gt=!gt,gt)return;e>=dn&&(Ut=!1,He=0)}else t>vi?He?e-He>wi&&(Ut=!0,gt=!1,dn=e+xi):He=e:He=0;e-ra<pi||(ra=e,Ge.forEach(a=>{var n,i,s;const{el:o,config:r,source:d,s:l}=a,h=r.paused;if(h&&a.paintedConfig===r)return;const b=h?0:l.lastTs?Math.min(.05,(e-l.lastTs)/1e3):1/60;l.lastTs=e,l.t+=b;const u=l.t;if(!h)if(a.analyser)qi(a,Se);else{const w=d.getLevel?Re(d.getLevel()):0;Se.level=w,Se.bands[0]=w,Se.bands[1]=w*(.72+.28*Math.sin(u*9.1)),Se.bands[2]=w*(.6+.4*Math.sin(u*13.7+2))}const x=un(Se.level,r.threshold);l.level=Ve(l.level,x,b,r.attack,r.release);for(let w=0;w<3;w++){const k=un(Se.bands[w],r.threshold*.6);l.bands[w]=Ve(l.bands[w],k,b,r.attack,r.release*1.15),a.surface&&(l.fastBands[w]=Ve(l.fastBands[w],k,b,r.attack*.6,fn))}a.surface&&(l.fast=Ve(l.fast,x,b,r.attack*.6,fn));const m=Br*r.lobeSpacing;if(!h){const w=(n=d.getMotion)==null?void 0:n.call(d);l.motion=w?{gather:Re(w.gather),offset:w.offset??0,stretch:Re(w.stretch??0),heldLevel:Re(w.heldLevel??0),cornerFollow:Re(w.cornerFollow??0)}:ar}const T=l.motion,c=T.gather,f=o.clientWidth,v=o.clientHeight,y=r.reducedMotion?0:T.offset*m/2,M=1-c*.6,P=1-c*.45,E=1+c*.3*T.stretch,H=r.reducedMotion?.5:.5+.5*Math.sin(nr*u/r.breatheDuration),Y=l.level+(1-l.level)*r.idle*H,V=Math.max(0,Math.min(1,(c-.25)/.75)),$=V*V*(3-2*V),g=Math.max(Y,T.heldLevel*$),p=.15+.85*g,C=.5+r.reach*g,S=(.85+r.spread*g)*E;if(r.flow!==0&&!r.reducedMotion&&(l.phase=((l.phase+r.flow*g*b)%m+m)%m,l.drift+=r.flow*g*b),a.surface){for(let k=0;k<ne.length;k++){const Q=ne[k],J=hn(Q.x*r.lobeSpacing+l.phase,m);sn[k]=f/2+(y+J*M)*S;const N=r.bands?.6+.7*l.fastBands[Q.band]:1;cn[k]=(N+(1-N)*c)*bn(J,m)}const w=l.fast+(1-l.fast)*r.idle*H;f&&v&&a.surface.look.draw(a.surface.state,r,{cw:f,ch:v,lobeX:sn,lobeL:cn,w:S,lift:Math.max(w,T.heldLevel*$),glow:p,t:u,dt:b,drift:l.drift,gather:c}),o.style.setProperty(`--vb-level-${r.id}`,l.level.toFixed(3)),o.style.setProperty(`--vb-glow-${r.id}`,p.toFixed(3)),(i=a.onLevel)==null||i.call(a,l.level),a.paintedConfig=r;return}o.style.setProperty(`--vb-level-${r.id}`,l.level.toFixed(3)),o.style.setProperty(`--vb-cx-${r.id}`,`${y.toFixed(1)}px`),o.style.setProperty(`--vb-mw-${r.id}`,P.toFixed(3));const F=r.bend*g;o.style.setProperty(`--vb-bh-${r.id}`,`${Math.max(0,F).toFixed(1)}px`);const ee=r.bend>0?Math.min(1,F/r.bend):0;o.style.setProperty(`--vb-bendA-${r.id}`,ee.toFixed(3));const j={cx:y,w:S,h:C,mw:P,lift:F,strength:ee,level:l.level,corner:c},z=f/2+y*S,X=30*r.scale*S,R=rr(r.radius,f,v),I=c*T.cornerFollow;o.style.setProperty(`--vb-cy-${r.id}`,`${(-yt(z,f,R,X*1.4)*I).toFixed(1)}px`),l.warp=Ve(l.warp,c>.02?0:1,b,Ci,ki);const W=l.warp,O=a.displace!=null&&W<Ai;if(O!==a.warpOff&&(a.warpOff=O,O?o.setAttribute("data-voice-warp","off"):o.removeAttribute("data-voice-warp")),f&&v&&(a.ctx||a.displace)){const w=vn(r,j,f,v);(a.displace&&!O||r.coreLight>0)&&Ri(o,r.id,w,f,v),a.filter&&!O&&Ti&&Ei(a,w,v),a.ctx&&ji(a,j,w)}if(a.displace&&!O){const w=r.reducedMotion?0:r.distortion*120*r.scale*(.15+.85*g)*W;a.displace.scale.baseVal=w,a.noiseShift&&(a.noiseShift.dx.baseVal=8*r.scale*Math.sin(u*.9),a.noiseShift.dy.baseVal=4*r.scale*Math.sin(u*.6+1.3))}o.style.setProperty(`--vb-glow-${r.id}`,p.toFixed(3)),o.style.setProperty(`--vb-h-${r.id}`,C.toFixed(3)),o.style.setProperty(`--vb-w-${r.id}`,S.toFixed(3));for(let w=0;w<ne.length;w++){const k=ne[w],Q=hn(k.x*r.lobeSpacing+l.phase,m),J=(r.bands?.6+.7*l.bands[k.band]:1)*bn(Q,m);o.style.setProperty(`--vb-x${w}-${r.id}`,`${(Q*M).toFixed(1)}px`),o.style.setProperty(`--vb-l${w}-${r.id}`,J.toFixed(3));const N=f/2+(y+Q*M)*S,ae=-yt(N,f,R,X)*I;o.style.setProperty(`--vb-y${w}-${r.id}`,`${ae.toFixed(1)}px`),rn[w]=N,on[w]=ae,ln[w]=J}const te=r.staticColors||r.reducedMotion||r.hueRange===0?0:-r.hueRange+2*r.hueRange*Ni(u/r.hueDuration);if(o.style.setProperty(`--vb-hue-${r.id}`,`${te.toFixed(2)}deg`),a.pixel&&f&&v){if(e-a.hueBaseReadAt>500){a.hueBaseReadAt=e;const k=getComputedStyle(o).getPropertyValue("--voice-hue-base").trim(),Q=k?parseFloat(k):NaN;a.hueBaseOverride=Number.isFinite(Q)?Q:null}si(a.pixel,r,{cw:f,ch:v,lobeX:rn,lobeY:on,lobeL:ln,w:S,h:C,maskWidth:P,lift:F,cy:-yt(z,f,R,X*1.4)*I,glow:p,beamX:z,hue:(a.hueBaseOverride??r.hueBase)+te,band:r.bandStrength>0?vn(r,j,f,v):null,bandAlpha:ee,bandSplit:(4+12*r.bandAberration*(.35+.65*l.level))*r.scale,level:l.level,dt:b,pointer:a.pointer,gather:c});const w=ia.get(a.el);if(w&&a.pixel.litN>0){ia.delete(a.el);const k=a.el.querySelector(":scope > [data-voice-beam-flyers]");k&&performance.now()-w.at<1500&&gi(a.pixel,k,w.origin,r.reducedMotion,w.at+Vi)}}(s=a.onLevel)==null||s.call(a,l.level),a.paintedConfig=r}))}function Bi(){Ne==null&&(ra=0,$t=0,He=0,Ne=requestAnimationFrame(ir))}function Di(){Ge.size===0&&Ne!=null&&(cancelAnimationFrame(Ne),Ne=null)}function Ii(e){const t=na.get(e);t&&(t.level=0,t.fast=0,t.bands=[0,0,0],t.fastBands=[0,0,0])}const Vi=950,ia=new WeakMap;function Xi(e,t){ia.set(e,{origin:t,at:performance.now()})}function Yi(e,t){for(const a of Ge){if(a.el!==e||!a.pixel)continue;const n=e.querySelector(":scope > [data-voice-beam-flyers]");n&&fi(a.pixel,n,t,a.config.reducedMotion);return}}function Gi(e,t,a,n){var i,s;const o={el:e,config:t,source:a,onLevel:n,analyser:null,releaseAnalyser:null,time:null,freq:null,canvas:null,ctx:null,haloCanvas:null,haloCtx:null,displace:null,noiseShift:null,filter:null,filterTop:-1,s:mi(e),paintedConfig:null,cssBlur:null,warpOff:e.hasAttribute("data-voice-warp"),surface:null,pixel:null,pointer:null,hueBaseOverride:null,hueBaseReadAt:0};if(t.look==="dither"||((i=t.lookPlugin)==null?void 0:i.kind)==="pixel"){const l=e.querySelector(":scope > [data-voice-beam-surface]"),h=e.querySelector(":scope > [data-voice-beam-pixel-glow]");l&&(o.pixel=Zr(l,h)),e.style.setProperty(`--vb-pixel-glow-${t.id}`,t.pixelGlow.toFixed(3))}else if(((s=t.lookPlugin)==null?void 0:s.kind)==="surface"){const l=e.querySelector(":scope > [data-voice-beam-surface]"),h=l?t.lookPlugin.create(l):null;h&&(o.surface={look:t.lookPlugin,state:h})}t.distortion>0&&(o.displace=e.querySelector(":scope > svg feDisplacementMap"),o.noiseShift=e.querySelector(":scope > svg feOffset"),o.filter=e.querySelector(":scope > svg filter"));const r=e.querySelector(":scope > [data-voice-beam-band]");if(r){o.canvas=r,o.ctx=r.getContext("2d");const l=e.querySelector(":scope > [data-voice-beam-band-halo]");l&&(o.haloCanvas=l,o.haloCtx=l.getContext("2d"))}if(o.s.lastTs=0,a.stream){const l=Yr(a.stream);l&&(o.analyser=l.analyser,o.releaseAnalyser=l.release,o.time=new Float32Array(l.analyser.fftSize),o.freq=new Uint8Array(l.analyser.frequencyBinCount))}let d=null;if(o.pixel&&t.pixelMagnet>0){const l=b=>{const u=e.getBoundingClientRect();o.pointer={x:b.clientX-u.left,y:b.clientY-u.top}},h=()=>{o.pointer=null};e.addEventListener("pointermove",l,{passive:!0}),e.addEventListener("pointerdown",l,{passive:!0}),e.addEventListener("pointerleave",h,{passive:!0}),e.addEventListener("pointercancel",h,{passive:!0}),d=()=>{e.removeEventListener("pointermove",l),e.removeEventListener("pointerdown",l),e.removeEventListener("pointerleave",h),e.removeEventListener("pointercancel",h)}}return Ge.add(o),Bi(),()=>{var l;d?.(),Ge.delete(o),(l=o.releaseAnalyser)==null||l.call(o),Di()}}const Ki={scale:1,glowSize:1,strokeOpacity:1,innerOpacity:1,bloomOpacity:1,idle:.18,reach:1.2,spread:1.05,flow:48,bend:60,bandStrength:1.55,bandWidth:2.15,bandPosition:.35,bandCurve:1.75,bandSpread:.87,bandSkew:.12,bandOffset:-27,bandTail:.59,bandTailPosition:.67,bandTailCurve:2.4,bandTailOverflow:15,bandAberration:.89,distortion:.62,distortionDetail:2.3,glowWidth:.65,glowHeight:1.25,lobeSpacing:.85,rangeWidth:.75,rangeHeight:1,softness:1.07,coreSize:1,coreLight:0,coreLightWidth:1,coreLightHeight:1,strokeScale:1,innerScale:1,innerHeight:1,bloomScale:1,bloomHeight:1,pixelSize:1},Ji={default:{},pill:{scale:.45,glowSize:.95,strokeOpacity:1.2,innerOpacity:.85,reach:1.35,spread:1.1,flow:0,bend:23,bandStrength:1.55,bandWidth:1.85,bandCurve:1.95,bandSpread:.38,bandOffset:-16,bandTail:0,distortion:.45,distortionDetail:3,glowWidth:.65,glowHeight:.95,lobeSpacing:.45,rangeWidth:.8,rangeHeight:.7,softness:.88,coreSize:.25,strokeScale:1.25,innerScale:.95,bloomScale:1.05,bloomHeight:2.25},mobile:{scale:1.25,spread:.45,reach:3,flow:60,bend:70,bandWidth:2.4,bandCurve:1.55,bandSpread:.9,bandOffset:-50,bandTail:.62,bandTailPosition:.42,bandTailCurve:2.7,bandTailOverflow:22,bandStrength:1.8,distortionDetail:2,glowWidth:1.15,glowHeight:2.1,lobeSpacing:1.35,rangeWidth:1.25,rangeHeight:1.2,softness:1.1}},Ui={default:{brightness:1.15},pill:{brightness:1.35,saturation:1.5},mobile:{strength:1,brightness:1.2,saturation:1.5}},Qi={default:{},pill:{},mobile:{strength:1}};function _i(e="default",t="dark"){return(t==="light"?Qi[e]:void 0)??Ui[e]}const Zi={default:{bandStrength:1.7},pill:{bandStrength:2},mobile:{bandStrength:1.7}},wn={scale:1.05,spread:.6,bandStrength:3,bandPosition:.44,glowWidth:1.2,rangeHeight:.85,softness:1.09,innerHeight:1.2,bloomHeight:.35},eo={bend:68,bandStrength:1.3,bandWidth:2.45,bandSkew:0},to={default:{pixelSize:.85},mobile:{scale:1,spread:.9,flow:56,bend:19,bandStrength:1.05,bandWidth:3,bandPosition:.5,bandTailPosition:.21,glowWidth:1.6,glowHeight:3,lobeSpacing:1.2,softness:.84,coreSize:.85,innerHeight:1.6,bloomHeight:.3}},ao={default:.38};function no(e,t){return(t==="dither"?ao[e]:void 0)??.6}const ro={mobile:1.5};function io(e){return ro[e]??1.1}const oo={mobile:.6};function lo(e){return oo[e]??0}function xn(e,t,a,n){var i;const s=n==="dither",o=s?{...wn,...eo}:wn,r=s?to[t]:n.kind==="pixel"?(i=n.types)==null?void 0:i[t]:void 0;if(t==="mobile"&&a==="dark")return{...e,...o,...r};const d=or("mobile","dark"),l={...e};for(const h of Object.keys(o)){const b=o[h];l[h]=d[h]?Math.round(e[h]*(b/d[h])*1e3)/1e3:b}return{...l,...r}}function or(e="default",t="dark",a="glow"){const n=so(e,t);return a==="dither"?xn(n,e,t,"dither"):typeof a=="object"&&a.kind==="pixel"?xn(n,e,t,a):n}function so(e,t){const a=Ji[e],n={};return t==="light"&&(a.reach===void 0&&(n.reach=1.8),a.spread===void 0&&(n.spread=.8),a.coreLight===void 0&&(n.coreLight=1.8)),{...Ki,...n,...a,...t==="light"?Zi[e]:void 0}}const mt={dark:{core:"255, 255, 255",above:"255, 70, 80",mid:"90, 255, 150",below:"80, 140, 255"},light:{core:"197, 139, 255",above:"255, 122, 182",mid:"126, 196, 255",below:"45, 255, 171"}},co=1,ho=16,bo=6e4,$n=typeof navigator<"u"&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent),uo=(()=>{if(typeof document>"u")return!0;const e=document.createElement("canvas").getContext("2d");return!!e&&typeof e.filter=="string"})(),yn=new Set;function fo(e){yn.has(e)||typeof console>"u"||(yn.add(e),console.warn(`voice-glow: look="${e}" is not built in; drawing the glow. Built in: "glow", "dither". `+(e==="mosaic"||e==="dots"||e==="lines"?"Mosaic, dots and lines are Libraries Pro looks since 0.5.0: pass the look object (look={mosaic}).":"Other looks plug in as objects (VoiceLook).")))}function go(){const[e,t]=D.useState(()=>typeof window>"u"||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return D.useEffect(()=>{if(typeof window>"u")return;const a=window.matchMedia("(prefers-color-scheme: dark)"),n=i=>t(i.matches?"dark":"light");return a.addEventListener("change",n),()=>a.removeEventListener("change",n)},[]),e}function mo(){const[e,t]=D.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches);return D.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const a=window.matchMedia("(prefers-reduced-motion: reduce)"),n=i=>t(i.matches);return a.addEventListener("change",n),()=>a.removeEventListener("change",n)},[]),e}function po(e,t){return e==="auto"?t:e}const wo=D.forwardRef(function({children:e,type:t="default",look:a="glow",pixelSize:n,pixelGlow:i,pixelDust:s,pixelDome:o,pixelMagnet:r,pixelExitTarget:d,dotSize:l=1,dotGap:h=1,dotShape:b="round",lineWidth:u=1,lineGap:x=1,linePattern:m="rows",seeThrough:T=!1,texture:c=.6,gravity:f=1,surfaceHeight:v=1,surfaceCurve:y=1,surfaceTail:M=0,surfaceTailPosition:P=.6,surfaceTailCurve:E=2.4,surfaceFade:H=.2,scale:Y,stream:V=null,level:$=0,sensitivity:g=3.1,threshold:p=.015,attack:C=.325,release:S=.86,idle:F,breatheDuration:ee=5.2,reach:j,spread:z,bands:X=!0,flow:R,motion:I=null,colorVariant:W="colorful",colors:O,tint:te,tintAmount:w=1,bandColors:k,theme:Q="dark",staticColors:J=!1,hueRange:N,hueDuration:ae,active:U=!0,paused:de=!1,borderRadius:Ae,brightness:Ke,saturation:At,glowSize:Tt,strokeOpacity:Ft,innerOpacity:Te,bloomOpacity:Je,bend:Pt,bandStrength:zt,bandWidth:Wt,bandPosition:Ot,bandCurve:ge,bandSpread:Fe,bandSkew:Ue,bandOffset:L,bandTail:_,bandTailPosition:re,bandTailCurve:fe,bandTailOverflow:Lt,bandAberration:Ht,distortion:Rt,distortionDetail:Et,glowWidth:lr,glowHeight:sr,lobeSpacing:cr,rangeWidth:dr,rangeHeight:hr,softness:br,coreSize:ur,coreLight:fr,coreLightWidth:gr,coreLightHeight:mr,strokeScale:pr,innerScale:vr,innerHeight:wr,bloomScale:xr,bloomHeight:$r,strength:yr,className:Mr,style:Sr,css:da,onLevel:ha,onActivate:jt,onDeactivate:Nt,onAnimationEnd:qt,...kr},qe){const xe=D.useId().replace(/:/g,"-"),Cr=go(),se=po(Q,Cr),ba=O?O.join("|"):"",Ar=k?[k.core,k.above,k.mid,k.below].join("|"):"",ie=typeof a=="object"&&a!==null?a:null,$e=ie?ie.name:a==="dither"?"dither":"glow";!ie&&a!==$e&&fo(String(a));const A=or(t,se,ie??$e),Z=Math.max(.05,Y??A.scale),ua=Tt??A.glowSize,fa=n??A.pixelSize,ga=r??(ie?.kind==="pixel"?ie.magnet??.7:.7),ma=i??no(t,$e),pa=s??io(t),va=o??lo(t),Qe=Ft??A.strokeOpacity,_e=Te??A.innerOpacity,Ze=Je??A.bloomOpacity,wa=F??A.idle,xa=j??A.reach,$a=z??A.spread,ya=(R??A.flow)*Z,Ma=(Pt??A.bend)*Z,Sa=zt??A.bandStrength,ka=(Wt??A.bandWidth)*Z,Ca=Ot??A.bandPosition,Aa=ge??A.bandCurve,Ta=Fe??A.bandSpread,Fa=Ue??A.bandSkew,Pa=(L??A.bandOffset)*Z,za=_??A.bandTail,Wa=re??A.bandTailPosition,Oa=fe??A.bandTailCurve,La=(Lt??A.bandTailOverflow)*Z,Ha=Ht??A.bandAberration,Tr=Rt??A.distortion,Ra=(Et??A.distortionDetail)/Z,et=(lr??A.glowWidth)*Z,tt=(sr??A.glowHeight)*Z,Ea=(cr??A.lobeSpacing)*Z,at=(dr??A.rangeWidth)*Z,nt=(hr??A.rangeHeight)*Z,rt=br??A.softness,it=(ur??A.coreSize)*Z,Be=Math.max(0,Math.min(3,fr??A.coreLight)),ja=gr??A.coreLightWidth,Na=mr??A.coreLightHeight,ot=pr??A.strokeScale,lt=vr??A.innerScale,st=wr??A.innerHeight,ct=xr??A.bloomScale,dt=$r??A.bloomHeight,Bt=mo(),Pe=D.useRef(null),[ye,qa]=D.useState(U),[me,Ba]=D.useState(!1),[Dt,Fr]=D.useState(!0),[Pr,zr]=D.useState(null),[Wr,Or]=D.useState(0);D.useEffect(()=>{if(!$n)return;const q=Pe.current;if(!q)return;const B=()=>Or(q.clientWidth*q.clientHeight);if(B(),typeof ResizeObserver>"u")return;const G=new ResizeObserver(B);return G.observe(q),()=>G.disconnect()},[]);const Da=ie?.kind==="surface",De=$e==="dither"||ie?.kind==="pixel",pe=Da||De,Ia=De?"pixel":Da?"surface":"glow",ze=pe||$n&&Wr>bo?0:Tr;D.useEffect(()=>{if(Ae!=null)return;const q=Pe.current;if(!q)return;const B=()=>{const Me=q.firstElementChild;if(!Me)return;const ve=getComputedStyle(Me),We=parseFloat(ve.borderTopLeftRadius);!isNaN(We)&&We>0&&zr(We)};B();const G=new MutationObserver(B);return G.observe(q,{childList:!0,subtree:!1}),()=>G.disconnect()},[Ae,e]),D.useEffect(()=>{U&&!ye&&!me?qa(!0):!U&&ye&&!me&&Ba(!0)},[U,ye,me]);const It=D.useRef(U);D.useLayoutEffect(()=>{const q=It.current&&!U,B=!It.current&&U;It.current=U;const G=Pe.current;if(B&&G&&Ii(G),!(q||B)||!De||!G||!d)return;const Me=G.getBoundingClientRect(),ve=d.getBoundingClientRect(),We={x:ve.left+ve.width/2-Me.left,y:ve.top+ve.height/2-Me.top,w:ve.width,h:ve.height};q?Yi(G,We):Bt||(Xi(G,We),G.setAttribute("data-arriving",""),window.setTimeout(()=>G.removeAttribute("data-arriving"),1200))},[U]),D.useEffect(()=>{const q=Pe.current;if(!q||typeof IntersectionObserver>"u")return;const B=new IntersectionObserver(G=>{for(const Me of G)Fr(Me.isIntersecting)},{rootMargin:"256px"});return B.observe(q),()=>B.disconnect()},[]);const Lr=D.useCallback(q=>{const B=q.animationName;B.includes("fade-out")?(qa(!1),Ba(!1),Nt?.()):B.includes("fade-in")&&jt?.(),qt?.(q)},[jt,Nt,qt]),oe=Nr[se],ht=Ae??Pr??ho,Vt=_i(t,se),Hr=yr??Vt.strength??oe.strength??1,Va=N??oe.hueRange??24,Xa=ae??oe.hueDuration??12,bt=Ke??Vt.brightness??oe.brightness,ut=At??Vt.saturation??oe.saturation,Ya=D.useMemo(()=>Sn({id:xe,borderRadius:ht,borderWidth:co,strokeOpacity:oe.strokeOpacity*Qe,innerOpacity:oe.innerOpacity*_e,bloomOpacity:oe.bloomOpacity*Ze,innerShadow:oe.innerShadow,colorVariant:W,colors:O,brightness:bt,saturation:ut,theme:se,hueBase:oe.hueBase??0,glowSize:ua*Z,glowWidth:et,glowHeight:tt,strokeScale:ot,innerScale:lt,innerHeight:st,bloomScale:ct,bloomHeight:dt,coreSize:it,coreLight:Be,coreLightWidth:ja,coreLightHeight:Na,rangeWidth:at,rangeHeight:nt,softness:rt,distortion:ze>0,scale:Z,look:Ia}),[xe,ht,oe,W,ba,bt,ut,se,A,ua,Qe,_e,Ze,Z,et,tt,ot,lt,st,ct,dt,it,Be,ja,Na,at,nt,rt,ze>0,Ia]),Ga=D.useMemo(()=>({id:xe,sensitivity:Math.max(0,g),threshold:Math.max(0,Math.min(.95,p)),attack:Math.max(0,C),release:Math.max(0,S),idle:Math.max(0,Math.min(1,wa)),breatheDuration:Math.max(.2,ee),reach:Math.max(0,xa),spread:Math.max(0,$a),bands:X,flow:ya,lobeSpacing:Math.max(.1,Ea),bend:Math.max(0,Ma),bandStrength:Math.max(0,Sa),bandWidth:Math.max(0,ka),bandPosition:Math.max(0,Ca),bandCurve:Math.max(.3,Aa),bandSpread:Math.max(.05,Ta),bandSkew:Math.max(-.9,Math.min(.9,Fa)),bandOffset:Pa,bandTail:Math.max(0,Math.min(1.5,za)),bandTailPosition:Math.max(0,Math.min(.98,Wa)),bandTailCurve:Math.max(.5,Oa),bandTailOverflow:Math.max(0,La),bandAberration:Math.max(0,Math.min(1,Ha)),rangeWidth:at,rangeHeight:nt,theme:se,tint:te&&Xe(te)||null,tintAmount:Math.max(0,Math.min(1,w)),bandColors:{core:k?.core&&ft(k.core)||mt[se].core,above:k?.above&&ft(k.above)||mt[se].above,mid:k?.mid&&ft(k.mid)||mt[se].mid,below:k?.below&&ft(k.below)||mt[se].below},distortion:Math.max(0,Math.min(1,ze)),coreLight:Be,scale:Z,radius:ht,hueRange:Math.max(0,Va),hueDuration:Math.max(.5,Xa),staticColors:W==="mono"?!0:J,reducedMotion:Bt,paused:de,look:$e,lookPlugin:ie,palette:Mn[W][se].map((q,B)=>{const G=O?.[B];return G&&Xe(G)||Xe(q)||[255,255,255]}),saturation:ut,hueBase:oe.hueBase??0,pixelSize:Math.max(.3,fa),pixelGlow:Math.max(0,Math.min(1,ma)),pixelDust:Math.max(0,pa),pixelDome:Math.max(0,va),pixelMagnet:Math.max(0,Math.min(1,ga)),dotSize:Math.max(.1,l),dotGap:Math.max(.3,h),dotShape:b==="square"?"square":"round",lineWidth:Math.max(.05,u),lineGap:Math.max(.3,x),linePattern:m==="columns"||m==="grid"?m:"rows",seeThrough:T,texture:Math.max(0,Math.min(1,c)),gravity:Math.max(.05,f),surfaceHeight:Math.max(.1,v),surfaceCurve:Math.max(-3,Math.min(5,y)),surfaceTail:Math.max(-2,Math.min(3,M)),surfaceTailPosition:Math.max(0,Math.min(.98,P)),surfaceTailCurve:Math.max(.5,E),surfaceFade:Math.max(0,Math.min(1,H)),layers:{glowWidth:et,glowHeight:tt,innerScale:lt,innerHeight:st,bloomScale:ct,bloomHeight:dt,strokeScale:ot,softness:rt,coreSize:it,innerOpacity:_e,bloomOpacity:Ze,strokeOpacity:Qe,brightness:bt}}),[xe,g,p,C,S,wa,ee,xa,$a,X,ya,Ea,Ma,Sa,ka,Ca,Aa,Ta,Fa,Pa,za,Wa,Oa,La,Ha,at,nt,se,te,w,Ar,ze,Be,Z,ht,Va,Xa,J,W,Bt,de,$e,ie,fa,ma,pa,va,ga,ba,ut,oe,l,h,b,u,x,m,T,c,f,v,y,M,P,E,H,et,tt,lt,st,ct,dt,ot,rt,it,_e,Ze,Qe,bt]),Ka=D.useRef($);Ka.current=$;const Xt=D.useRef(ha);Xt.current=ha;const Ja=D.useRef(I);Ja.current=I,D.useEffect(()=>{if(!(ye||me)||!Dt)return;const q=Pe.current;return q?Gi(q,Ga,{stream:V,getLevel:()=>{const B=Ka.current;return typeof B=="function"?B():B},getMotion:()=>{const B=Ja.current;return typeof B=="function"?B():B}},B=>{var G;return(G=Xt.current)==null?void 0:G.call(Xt,B)}):void 0},[Ga,V,ye,me,Dt]);const Rr=D.useCallback(q=>{Pe.current=q,typeof qe=="function"?qe(q):qe&&(qe.current=q)},[qe]),Er={...Sr??{},"--voice-strength":Math.max(0,Math.min(1,Hr))};return K.jsxs(K.Fragment,{children:[K.jsx("style",{children:da?`${Ya}
${da.split("{id}").join(xe)}`:Ya}),K.jsxs("div",{...kr,ref:Rr,"data-voice-beam":xe,"data-voice-type":t,"data-voice-look":$e,"data-voice-halfres":"","data-active":ye&&!me?"":void 0,"data-fading":me?"":void 0,"data-paused":ye&&!me&&(!Dt||de)?"":void 0,"data-listening":V?"":void 0,className:Mr,style:Er,onAnimationEnd:Lr,children:[e,De&&K.jsx("canvas",{"data-voice-beam-pixel-glow":!0,"aria-hidden":"true"}),pe&&K.jsx("canvas",{"data-voice-beam-surface":!0,"aria-hidden":"true"}),De&&K.jsx("canvas",{"data-voice-beam-flyers":!0,"aria-hidden":"true"}),!pe&&K.jsx("div",{"data-voice-beam-bloom":!0}),!pe&&ze>0&&K.jsxs(K.Fragment,{children:[K.jsx("div",{"data-voice-beam-warp":"inner"}),K.jsx("div",{"data-voice-beam-warp":"bloom"})]}),!pe&&!uo&&K.jsx("canvas",{"data-voice-beam-band-halo":!0,"aria-hidden":"true"}),!pe&&K.jsx("canvas",{"data-voice-beam-band":!0,"aria-hidden":"true"}),!pe&&Be>0&&K.jsx("div",{"data-voice-beam-core":!0,children:K.jsx("div",{})}),!pe&&ze>0&&K.jsx("svg",{"aria-hidden":"true",width:"0",height:"0",style:{position:"absolute",pointerEvents:"none"},children:K.jsxs("filter",{id:`vb-distort-${xe}`,x:"-20%",y:"-20%",width:"140%",height:"140%",colorInterpolationFilters:"sRGB",children:[K.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:`${(.012*Ra).toFixed(4)} ${(.05*Ra).toFixed(4)}`,numOctaves:2,seed:7,result:"noise"}),K.jsx("feOffset",{in:"noise",dx:"0",dy:"0",result:"moved"}),K.jsx("feColorMatrix",{in:"moved",type:"matrix",values:"1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 0 1",result:"map"}),K.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"map",scale:0,xChannelSelector:"R",yChannelSelector:"G"})]})})]})]})});export{wo as P};
