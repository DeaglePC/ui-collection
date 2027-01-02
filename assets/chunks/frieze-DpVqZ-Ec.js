import{r as i,j as t}from"./client-C42KW-Vk.js";import{s as D}from"./stage-i18n-CrbE8SK_.js";import{c as l}from"./utils-nMyXSn7x.js";import{u as W}from"./use-reduced-motion-Di2stSNt.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const X=1400,N=`
@keyframes crucible-frieze-x { to { transform: translateX(calc(-50% - var(--frieze-gap, 0px) / 2)); } }
@keyframes crucible-frieze-y { to { transform: translateY(calc(-50% - var(--frieze-gap, 0px) / 2)); } }
[data-crucible="frieze"] .frieze-track {
  animation-name: var(--frieze-name);
  animation-duration: var(--frieze-duration, 40s);
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-direction: var(--frieze-dir, normal);
}
[data-crucible="frieze"][data-paused="true"] .frieze-track { animation-play-state: paused; }
[data-crucible="frieze"][data-pause-on-hover="true"]:hover .frieze-track,
[data-crucible="frieze"][data-pause-on-hover="true"]:focus-within .frieze-track { animation-play-state: paused; }
[data-crucible="frieze"] .frieze-item {
  opacity: var(--frieze-rest, 0.55);
  transition: opacity 0.4s ease, transform 0.4s ease, filter 0.4s ease;
}
[data-crucible="frieze"] .frieze-item:hover,
[data-crucible="frieze"] .frieze-item:focus-within {
  opacity: 1;
  transform: scale(1.05);
}
@media (prefers-reduced-motion: reduce) {
  [data-crucible="frieze"] .frieze-track { animation: none !important; }
}
`;function F({children:v,orientation:R="horizontal",reverse:S=!1,speed:d=40,gap:s=48,pauseOnHover:I=!0,fade:f=64,repeat:M=2,perspective:x=!1,tilt:z=18,restOpacity:A=.55,baseline:b=!0,className:g,style:m,...y}){const L=W(),p=i.useRef(null),j=i.useRef(null),[k,T]=i.useState(null),[V,Y]=i.useState(!0),a=R==="horizontal",n=i.Children.toArray(v),w=Math.max(1,Math.floor(M));if(i.useEffect(()=>{const r=p.current;if(!r||typeof IntersectionObserver>"u")return;let e=!0,o=!document.hidden;const h=()=>Y(e&&o),u=new IntersectionObserver(([_])=>{e=_.isIntersecting,h()},{threshold:0});u.observe(r);const c=()=>{o=!document.hidden,h()};return document.addEventListener("visibilitychange",c),()=>{u.disconnect(),document.removeEventListener("visibilitychange",c)}},[]),i.useEffect(()=>{const r=j.current;if(!r)return;const e=()=>{const u=((a?r.scrollWidth:r.scrollHeight)+s)/2,c=d>0?u/d:0;T(c>0?c:null)};e();const o=new ResizeObserver(e);return o.observe(r),()=>o.disconnect()},[a,s,d,w,v]),L)return t.jsxs("div",{ref:p,"data-crucible":"frieze",className:l("relative",a?"w-full":"h-full",g),style:m,...y,children:[t.jsx("style",{children:N}),t.jsx("ul",{className:"m-0 flex list-none flex-wrap items-center justify-center p-0",style:{gap:`${s}px`},children:n.map((r,e)=>t.jsx("li",{className:"flex shrink-0 items-center justify-center",children:r},e))}),b&&t.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 h-px",style:{background:"linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent)"}})]});const C=n.length*w,H=Array.from({length:C*2},(r,e)=>n[e%n.length]),E=a?`linear-gradient(to right, transparent 0, #000 ${f}px, #000 calc(100% - ${f}px), transparent 100%)`:`linear-gradient(to bottom, transparent 0, #000 ${f}px, #000 calc(100% - ${f}px), transparent 100%)`,$=x?a?`rotateY(${z}deg)`:`rotateX(${z}deg)`:void 0,O={"--frieze-name":a?"crucible-frieze-x":"crucible-frieze-y","--frieze-dir":S?"reverse":"normal","--frieze-gap":`${s}px`,"--frieze-rest":String(A),...k?{"--frieze-duration":`${k}s`}:null,gap:`${s}px`},P={maskImage:E,WebkitMaskImage:E,...$?{transform:$}:null};return t.jsxs("div",{ref:p,"data-crucible":"frieze","data-paused":!V,"data-pause-on-hover":I,className:l("relative",a?"w-full":"h-full",g),style:x?{perspective:`${X}px`,...m}:m,...y,children:[t.jsx("style",{children:N}),t.jsxs("div",{className:l("relative overflow-hidden",a?"w-full":"h-full"),style:P,children:[t.jsx("ul",{ref:j,className:l("frieze-track m-0 flex list-none p-0 will-change-transform",a?"w-max flex-row items-center":"h-max flex-col items-center"),style:O,children:H.map((r,e)=>t.jsx("li",{"aria-hidden":e>=n.length||void 0,inert:e>=n.length||void 0,className:"frieze-item flex shrink-0 items-center justify-center",children:r},e))}),b&&t.jsx("div",{"aria-hidden":!0,className:l("pointer-events-none absolute",a?"inset-x-0 bottom-0 h-px":"inset-y-0 left-0 w-px"),style:{background:a?"linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent)":"linear-gradient(to bottom, transparent, rgba(255,255,255,0.18), transparent)"}})]})]})}function U(){return t.jsx("div",{className:"stage",children:t.jsx(F,{name:"preview_task",children:D?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{U as default};
