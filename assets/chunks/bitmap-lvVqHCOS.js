import{j as a}from"./client-C42KW-Vk.js";import{s as C}from"./stage-i18n-CrbE8SK_.js";import{c as D}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const Q=`
[data-crucible="bitmap"] .bm-grid { display: grid; }
[data-crucible="bitmap"] .bm-cell {
  position: relative;
  background-color: var(--bm-off);
  border-radius: var(--bm-radius);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.04);
}
[data-crucible="bitmap"] .bm-lit {
  position: absolute;
  inset: 0;
  border-radius: var(--bm-radius);
  background-color: var(--bm-on);
  box-shadow: 0 0 4px 0 color-mix(in oklab, var(--bm-glow) 70%, transparent),
    inset 0 0 0 1px color-mix(in oklab, var(--bm-on) 60%, #ffffff);
  opacity: var(--bm-o, 0);
  will-change: opacity;
}
@keyframes crucible-bitmap-march {
  0%   { opacity: 1; }
  30%  { opacity: 0.1; }
  100% { opacity: 0.1; }
}
@keyframes crucible-bitmap-sweep {
  0%   { opacity: 1; }
  24%  { opacity: 0.12; }
  100% { opacity: 0.12; }
}
@keyframes crucible-bitmap-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.5; }
}
@keyframes crucible-bitmap-dot {
  0%, 100% { opacity: 0.18; }
  50%      { opacity: 1; }
}
[data-crucible="bitmap"][data-anim="march"]:not([data-paused="true"]) .bm-lit {
  animation: crucible-bitmap-march var(--bm-dur) steps(6, end) infinite;
}
[data-crucible="bitmap"][data-anim="sweep"]:not([data-paused="true"]) .bm-lit {
  animation: crucible-bitmap-sweep var(--bm-dur) steps(7, end) infinite;
}
[data-crucible="bitmap"] .bm-frontier { opacity: 1; }
[data-crucible="bitmap"]:not([data-paused="true"]) .bm-frontier {
  animation: crucible-bitmap-pulse calc(var(--bm-dur) * 0.5) ease-in-out infinite;
}
[data-crucible="bitmap"] .bm-dot {
  width: var(--bm-dotsize);
  height: var(--bm-dotsize);
  background-color: var(--bm-on);
  border-radius: var(--bm-radius);
  box-shadow: 0 0 4px 0 color-mix(in oklab, var(--bm-glow) 60%, transparent);
  opacity: 0.18;
}
[data-crucible="bitmap"]:not([data-paused="true"]) .bm-dot {
  animation: crucible-bitmap-dot calc(var(--bm-dur) * 0.75) steps(3, end) infinite;
}
/* Paused → collapse animated overlays to their resting pose. */
[data-crucible="bitmap"][data-paused="true"] .bm-lit { animation: none !important; opacity: var(--bm-rest, 0) !important; }
[data-crucible="bitmap"][data-paused="true"] .bm-frontier { animation: none !important; }
[data-crucible="bitmap"][data-paused="true"] .bm-dot { animation: none !important; opacity: 1 !important; }
/* Reduced motion → same designed static frame, no motion. */
@media (prefers-reduced-motion: reduce) {
  [data-crucible="bitmap"] .bm-lit { animation: none !important; opacity: var(--bm-rest, 0) !important; }
  [data-crucible="bitmap"] .bm-frontier { animation: none !important; }
  [data-crucible="bitmap"] .bm-dot { animation: none !important; opacity: 1 !important; }
}
`,$=Math.PI*2;function j({o,rest:m,frontier:p,animated:u,delay:h}){const e={"--bm-rest":m,...o!==void 0?{"--bm-o":o}:null,...u?{animationDelay:h}:null};return a.jsx("span",{className:"bm-cell","aria-hidden":!0,children:a.jsx("span",{className:D("bm-lit",p&&"bm-frontier"),style:e})})}function V({variant:o="bar",value:m,cells:p=24,rows:u=3,grid:h=7,size:e=10,gap:x=2,radius:_=1,speed:d=1,paused:E=!1,onColor:w="#e8ecf5",offColor:L="#22252e",glowColor:B="#9fd8ff",label:N=C?"Loading":"正在加载",showLabel:I=!1,labelText:P=C?"LOADING":"正在加载",className:G,style:O,...U}){const s=Math.max(3,Math.min(Math.round(p),80)),k=Math.max(1,Math.min(Math.round(u),12)),c=(()=>{const t=Math.max(3,Math.min(Math.round(h),21));return t%2===0?t+1:t})(),Y=`${(1.6/Math.max(d,.05)).toFixed(3)}s`,i=o==="bar"&&m!==void 0&&Number.isFinite(m),f=i?Math.max(0,Math.min(100,m)):0,F=i?Math.round(f/100*s):0,q={"--bm-on":w,"--bm-off":L,"--bm-glow":B,"--bm-radius":`${Math.max(0,_)}px`,"--bm-dur":Y,"--bm-dotsize":`${Math.max(4,Math.round(e*.7))}px`,...O},A={gap:x};let y=null,g;if(o==="bar"){g=i?void 0:"march";const t=Math.round(s*.6);y=a.jsx("div",{className:"bm-grid",style:{...A,gridTemplateColumns:`repeat(${s}, ${e}px)`,gridTemplateRows:`repeat(${k}, ${e}px)`,gridAutoFlow:"column"},children:Array.from({length:s},(T,r)=>Array.from({length:k},(l,v)=>{if(i){const n=r<F,b=n&&r===F-1;return a.jsx(j,{o:n?1:0,rest:n?1:0,frontier:b},`${r}-${v}`)}return a.jsx(j,{rest:r<t?1:.1,animated:!0,delay:`${(-(1-r/s)*(1.6/Math.max(d,.05))).toFixed(3)}s`},`${r}-${v}`)}))})}else{g="sweep";const t=(c-1)/2,T=t+.55;y=a.jsx("div",{className:"bm-grid",style:{...A,gridTemplateColumns:`repeat(${c}, ${e}px)`,gridTemplateRows:`repeat(${c}, ${e}px)`},children:Array.from({length:c},(r,l)=>Array.from({length:c},(v,n)=>{const b=n-t,R=l-t,S=Math.hypot(b,R);if(S<.9||S>T)return a.jsx("span",{className:"bm-cell","aria-hidden":!0,children:a.jsx("span",{className:"bm-lit",style:{"--bm-rest":0}})},`${n}-${l}`);const M=(Math.atan2(b,-R)+$)%$/$,H=`${(-(1-M)*(1.6/Math.max(d,.05))).toFixed(3)}s`,J=Math.min(M,1-M)*2,K=Math.max(.14,1-J*2.6);return a.jsx(j,{rest:Number(K.toFixed(3)),animated:!0,delay:H},`${n}-${l}`)}))})}return a.jsxs("div",{...U,"data-crucible":"bitmap","data-anim":g,"data-paused":E?"true":void 0,role:i?"progressbar":"status","aria-label":N,"aria-busy":i?f<100:!0,"aria-valuemin":i?0:void 0,"aria-valuemax":i?100:void 0,"aria-valuenow":i?Math.round(f):void 0,className:D("relative inline-flex flex-col items-center gap-3",G),style:q,children:[a.jsx("style",{children:Q}),y,I&&a.jsxs("div",{"aria-hidden":!0,className:"flex items-center",style:{gap:`${Math.max(3,x*2)}px`},children:[a.jsx("span",{className:"font-mono uppercase leading-none",style:{color:w,fontSize:`${Math.max(8,Math.round(e*.9))}px`,letterSpacing:`${Math.max(2,Math.round(e*.35))}px`},children:P}),a.jsx("span",{className:"flex items-center",style:{gap:`${Math.max(2,x)}px`},children:[0,1,2].map(t=>a.jsx("span",{className:"bm-dot",style:{animationDelay:`${(-(1-t/3)*(.75*(1.6/Math.max(d,.05)))).toFixed(3)}s`}},t))})]}),a.jsx("span",{className:"sr-only",children:N})]})}function ta(){return a.jsx("div",{className:"stage",children:a.jsx(V,{})})}export{ta as default};
