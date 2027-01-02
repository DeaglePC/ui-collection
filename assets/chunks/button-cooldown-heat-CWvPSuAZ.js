import{r as t,j as a}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const L=.34,P=2.5,_=Math.LN2/P,C=1,b=.05,D=.18,H=1e3;function q(n){return Math.max(0,Math.min(n,.1))}function E(n){return n<=b?0:Math.max(1,Math.ceil(Math.log(n/b)/_))}function j(n,d){return d?`${o?"cooling down, ready in about ":"冷却中，约 "}${E(n)}${o?"s":" 秒后可用"}`:n<=.01?o?"ready":"就绪":`${o?"heat ":"热度 "}${Math.round(Math.min(n,1)*100)}%`}function K({children:n,onPress:d,className:N=""}){const z=t.useId(),p=t.useRef(null),c=t.useRef(0),m=t.useRef(0),s=t.useRef(!1),r=t.useRef(0),h=t.useRef(0),u=t.useRef(0),g=t.useRef(()=>{}),[F,w]=t.useState(!1),[$,v]=t.useState(o?"ready":"就绪"),[I,x]=t.useState(""),y=`${z}-desc`;t.useEffect(()=>{const R=l=>{const S=q((l-h.current)/1e3);h.current=l;let e=c.current;e>0&&(e=e*Math.exp(-_*S),e<.001&&(e=0)),c.current=e;let i=m.current;i>0&&(i=Math.max(0,i-S/D),m.current=i);const f=p.current;f&&(f.style.setProperty("--heat",e.toFixed(4)),f.style.setProperty("--dip",i.toFixed(4))),s.current&&e<=b?(s.current=!1,w(!1),x(o?"Re-armed — ready to press again.":"已就绪，可以再次按下。"),u.current=l,v(j(e,!1))):l-u.current>=H&&(u.current=l,v(A=>{const M=j(e,s.current);return M===A?A:M})),e>0||i>0||s.current?r.current=requestAnimationFrame(R):r.current=0};return g.current=()=>{r.current||(h.current=performance.now(),r.current=requestAnimationFrame(R))},()=>{r.current&&cancelAnimationFrame(r.current),r.current=0}},[]);const k=()=>g.current(),T=()=>{if(s.current){m.current=1,k();return}c.current+=L,d?.(),c.current>=C&&(s.current=!0,w(!0),x(`${o?"Soaked — cooling down, ready in about ":"冷却中，约 "}${E(c.current)}${o?"s.":" 秒后就绪。"}`)),u.current=0,k()};return a.jsxs("div",{className:N,children:[a.jsx("style",{children:`
.ns-button-cooldown-heat-btn{
  --h: min(var(--heat, 0), 1);
  /* warmup ramp: 0 until h=0.7, 0->1 across 0.7-1.0 — a "near the limit"
     glow, independent of the (much lower) re-arm point below. It fades out
     partway through the soak as h keeps decaying past 0.7; the hazard hatch
     and dimmed label (gated on aria-disabled, not --warm) are what stay on
     for the full lockout. Same scalar drives the shimmer intensity and the
     fill's hottest tone whether climbing toward the limit or draining
     through it. */
  --warm: max(0, min(1, calc((var(--heat, 0) - 0.7) * 3.3333)));
  position: relative;
  overflow: hidden;
  transform: translateY(calc(var(--dip, 0) * 1px)) scale(calc(1 + 0.02 * var(--h)));
  border-color: color-mix(in srgb, var(--border), var(--foreground) calc(var(--h) * 100%));
}
.ns-button-cooldown-heat-btn:hover{ background-color: color-mix(in srgb, var(--background), var(--foreground) 6%); }
.ns-button-cooldown-heat-btn[aria-disabled="true"]{ cursor: not-allowed; }

/* accumulated-heat fill: a bottom-up band reading the same --h the border
   and scale already use, so the gauge is legible even where the swelling
   is subtle. Tone shifts from --ns-muted (cool) toward --foreground (hot) as
   --warm rises, never toward --ns-accent — thermal state, not an affordance. */
.ns-button-cooldown-heat-fill{
  position: absolute;
  inset: 0;
  background-image: linear-gradient(to top,
    color-mix(in srgb, var(--ns-muted), var(--foreground) calc(var(--warm) * 45%)) 0%,
    color-mix(in srgb, var(--ns-muted), var(--foreground) calc(var(--warm) * 45%)) calc(var(--h) * 100%),
    transparent calc(var(--h) * 100%),
    transparent 100%);
  opacity: calc(0.16 + var(--warm) * 0.16);
  transition: opacity 200ms ease-out;
}
/* soaked (over-limit): the fill grows a hazard hatch and breathes — a
   distinct, unmissable "dead" read, still no color outside the palette. */
.ns-button-cooldown-heat-btn[aria-disabled="true"] .ns-button-cooldown-heat-fill{
  background-image:
    repeating-linear-gradient(135deg,
      color-mix(in srgb, var(--foreground) 22%, transparent) 0 1px,
      transparent 1px 6px),
    linear-gradient(to top,
      color-mix(in srgb, var(--ns-muted), var(--foreground) 45%) 0%,
      color-mix(in srgb, var(--ns-muted), var(--foreground) 45%) calc(var(--h) * 100%),
      transparent calc(var(--h) * 100%),
      transparent 100%);
  animation: ns-button-cooldown-heat-hazard 1.6s ease-in-out infinite;
}
.ns-button-cooldown-heat-btn[aria-disabled="true"] .ns-button-cooldown-heat-label{
  color: color-mix(in srgb, var(--foreground), var(--ns-muted) 35%);
}

/* heat shimmer/haze: a soft band sweeping the surface, opacity gated to
   --warm so it's invisible until the button is genuinely close to (or
   still cooling from) the limit — never at rest, never mid-warmup. */
.ns-button-cooldown-heat-haze{
  position: absolute;
  inset: 0;
  background-image: linear-gradient(100deg,
    transparent 30%,
    color-mix(in srgb, var(--ns-muted), var(--foreground) 30%) 50%,
    transparent 70%);
  background-size: 220% 100%;
  opacity: calc(var(--warm) * 0.35);
  animation: ns-button-cooldown-heat-shimmer 2.4s linear infinite;
}

.ns-button-cooldown-heat-label{
  position: relative;
  z-index: 1;
  letter-spacing: calc(var(--h) * 0.06em);
  transition: color 200ms ease-out;
}

@keyframes ns-button-cooldown-heat-shimmer{
  0%{ background-position: 130% 0; }
  100%{ background-position: -30% 0; }
}
@keyframes ns-button-cooldown-heat-hazard{
  0%, 100%{ opacity: 0.6; }
  50%{ opacity: 1; }
}

@media (prefers-reduced-motion: reduce){
  .ns-button-cooldown-heat-btn{ transform: none !important; }
  .ns-button-cooldown-heat-label{ letter-spacing: 0 !important; transition: none !important; }
  .ns-button-cooldown-heat-fill{ transition: none !important; }
  .ns-button-cooldown-heat-haze{ display: none !important; }
  .ns-button-cooldown-heat-btn[aria-disabled="true"] .ns-button-cooldown-heat-fill{
    animation: none !important;
    opacity: 1 !important;
  }
}
`}),a.jsxs("button",{ref:p,type:"button","aria-disabled":F?"true":void 0,"aria-describedby":y,onClick:T,className:"ns-button-cooldown-heat-btn inline-flex items-center justify-center rounded-sm border bg-background px-5 py-2.5 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:[a.jsx("span",{"aria-hidden":"true",className:"ns-button-cooldown-heat-fill"}),a.jsx("span",{"aria-hidden":"true",className:"ns-button-cooldown-heat-haze"}),a.jsx("span",{className:"ns-button-cooldown-heat-label",children:n})]}),a.jsx("p",{id:y,className:"mt-1.5 font-mono text-[11px] text-ns-muted",children:$}),a.jsx("span",{role:"status","aria-live":"polite",className:"sr-only",children:I})]})}function V(){return a.jsx("div",{className:"ns-stage",children:a.jsx(K,{children:o?"Sample":"示例",onPress:()=>{}})})}export{V as default};
