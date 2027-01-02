import{j as e}from"./client-C42KW-Vk.js";import{s as n}from"./stage-i18n-CrbE8SK_.js";import{c as N}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const R=`
@property --billet-pos {
  syntax: "<number>";
  inherits: false;
  initial-value: 0;
}
@keyframes crucible-billet-sweep {
  0%, 44%  { --billet-pos: var(--billet-from); }
  44%      { --billet-pos: var(--billet-from); animation-timing-function: cubic-bezier(0.45, 0, 0.15, 1); }
  80%      { --billet-pos: var(--billet-to); }
  100%     { --billet-pos: var(--billet-to); }
}
@keyframes crucible-billet-pulse {
  0%, 100% { opacity: 0.5; }
  50%      { opacity: 1; }
}
[data-crucible="billet"] .billet-block {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--billet-base);
  border-radius: var(--billet-radius);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035), inset 0 0 0 1px rgba(255, 255, 255, 0.02);
}
[data-crucible="billet"] .billet-shine {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(
    var(--billet-grad-angle),
    transparent 34%,
    color-mix(in oklab, var(--billet-highlight) 85%, transparent) 50%,
    transparent 66%
  );
  transform: translateX(calc(var(--billet-pos) * 1%));
  mix-blend-mode: screen;
  opacity: 0.7;
  will-change: transform;
}
[data-crucible="billet"][data-mode="sweep"]:not([data-paused="true"]) .billet-shine {
  animation: crucible-billet-sweep var(--billet-dur) linear infinite;
}
[data-crucible="billet"][data-mode="pulse"] .billet-shine {
  display: none;
}
[data-crucible="billet"][data-mode="pulse"]:not([data-paused="true"]) .billet-block {
  animation: crucible-billet-pulse var(--billet-dur) ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  [data-crucible="billet"] .billet-shine {
    display: none !important;
  }
  [data-crucible="billet"]:not([data-paused="true"]) .billet-block {
    animation: crucible-billet-pulse calc(var(--billet-dur) * 1.5) ease-in-out infinite !important;
  }
}
`;function i({style:l}){return e.jsx("div",{className:"billet-block",style:l,"aria-hidden":!0,children:e.jsx("span",{className:"billet-shine"})})}function M({lines:l,lastLineWidth:o,lineRadius:t}){return e.jsx("div",{className:"flex w-full flex-col",style:{gap:"0.62rem"},children:Array.from({length:l},(d,a)=>e.jsx(i,{style:{height:"0.85rem",width:a===l-1&&l>1?o:"100%",borderRadius:t}},a))})}function E({shape:l="card",lines:o=3,lastLineWidth:t="62%",size:d=48,speed:a=1,direction:c="right",angle:h=12,radius:b=8,mode:p="sweep",baseColor:x="#1c1e24",highlightColor:g="#e6ecf7",paused:f=!1,label:u=n?"Loading":"正在加载",className:v,style:y,...j}){const r=Math.max(1,Math.min(Math.round(o),12)),s=Math.min(b,6),w={"--billet-base":x,"--billet-highlight":g,"--billet-radius":`${b}px`,"--billet-grad-angle":`${90+h}deg`,"--billet-dur":`${(2.8/Math.max(a,.05)).toFixed(3)}s`,"--billet-from":c==="left"?"120":"-120","--billet-to":c==="left"?"-120":"120",...y},k={padding:"1rem",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"calc(var(--billet-radius) + 6px)",background:"rgba(255,255,255,0.015)"};return e.jsxs("div",{...j,"data-crucible":"billet","data-mode":p,"data-paused":f?"true":void 0,role:"status","aria-busy":"true","aria-label":u,className:N("relative block w-full",v),style:w,children:[e.jsx("style",{children:R}),l==="circle"&&e.jsx(i,{style:{width:d,height:d,borderRadius:9999}}),l==="rect"&&e.jsx(i,{style:{width:"100%",height:"9rem"}}),l==="text"&&e.jsx(M,{lines:r,lastLineWidth:t,lineRadius:s}),l==="card"&&e.jsxs("div",{className:"billet-card w-full",style:k,children:[e.jsxs("div",{className:"flex items-center",style:{gap:"0.85rem"},children:[e.jsx(i,{style:{width:44,height:44,borderRadius:9999,flex:"0 0 auto"}}),e.jsxs("div",{className:"flex min-w-0 flex-1 flex-col",style:{gap:"0.5rem"},children:[e.jsx(i,{style:{height:"0.95rem",width:"55%",borderRadius:s}}),e.jsx(i,{style:{height:"0.75rem",width:"32%",borderRadius:s}})]})]}),e.jsx(i,{style:{height:"8.5rem",width:"100%",borderRadius:"var(--billet-radius)",marginTop:"1rem"}}),e.jsx("div",{className:"flex flex-col",style:{gap:"0.6rem",marginTop:"1rem"},children:Array.from({length:r},(T,m)=>e.jsx(i,{style:{height:"0.8rem",width:m===r-1&&r>1?t:"100%",borderRadius:s}},m))})]}),e.jsx("span",{className:"sr-only",children:u})]})}function _(){return e.jsx("div",{className:"stage",children:e.jsx(E,{lines:[n?"Design is the art of restraint":"设计是克制的艺术",n?"Every frame feels just right":"每一帧都恰到好处"],placeholder:n?"Search keywords…":"输入关键词…"})})}export{_ as default};
