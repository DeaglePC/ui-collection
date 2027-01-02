import{r as d,j as e}from"./client-C42KW-Vk.js";import{s as i}from"./stage-i18n-CrbE8SK_.js";import{u as z}from"./use-reduced-motion-Di2stSNt.js";import{c as w}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const s=["amber","green","white"],f={amber:"#ffb000",green:"#38ff7b",white:"#eef2ff"},P={amber:i?"Amber":"琥珀色",green:i?"Green":"绿",white:i?"White":"白色"},H=`PHOSPHOR TERMINAL  v1.0
MEMORY ......... 64K OK
DISPLAY ........ ONLINE
READY.
> `;function K(c){const n=c.replace("#",""),l=n.length===3?n.split("").map(p=>p+p).join(""):n,t=Number.parseInt(l,16);return Number.isNaN(t)?"255 176 0":`${t>>16&255} ${t>>8&255} ${t&255}`}function U({phosphor:c,defaultPhosphor:n="amber",onPhosphorChange:l,switcher:t=!0,children:p,caret:y=!0,intensity:N=1,speed:j=1,paused:E=!1,colors:R,switcherLabel:A=i?"Phosphor coating":"荧光涂层",className:M,style:_,...L}){const S=!z()&&!E,u=c!==void 0,[D,I]=d.useState(n),h=u?c:D,g={...f,...R},x=g[h]??f[h],O=K(x),T=Math.min(Math.max(N,0),1),C=Math.min(Math.max(j,.1),4),v=d.useRef([]),b=d.useCallback(r=>{u||I(r),l?.(r)},[u,l]),Y=d.useCallback((r,o)=>{let a=o;switch(r.key){case"ArrowRight":case"ArrowDown":a=(o+1)%s.length;break;case"ArrowLeft":case"ArrowUp":a=(o-1+s.length)%s.length;break;case"Home":a=0;break;case"End":a=s.length-1;break;default:return}r.preventDefault(),b(s[a]),v.current[a]?.focus()},[b]);return e.jsxs("div",{"data-crucible":"phosphor","data-phosphor":h,"data-animate":S?"on":"off",className:w("inline-flex flex-col overflow-hidden rounded-2xl","bg-neutral-900 p-2.5 shadow-[0_1px_0_rgba(255,255,255,0.05)_inset,0_20px_50px_-20px_rgba(0,0,0,0.9)]","ring-1 ring-white/5",M),style:{"--phos":x,"--phos-rgb":O,"--phos-i":T,"--phos-speed":C,..._},...L,children:[e.jsx("style",{children:`
        @keyframes crucible-phosphor-blink {
          0%, 49.9% { opacity: 1; }
          50%, 99.9% { opacity: 0; }
        }
        @keyframes crucible-phosphor-flicker {
          0%, 100% { opacity: 0.5; }
          8%   { opacity: 0.85; }
          9%   { opacity: 0.35; }
          20%  { opacity: 0.6; }
          50%  { opacity: 1; }
          52%  { opacity: 0.45; }
          70%  { opacity: 0.7; }
          88%  { opacity: 0.9; }
        }
        @keyframes crucible-phosphor-roll {
          0%   { transform: translateY(-140%); }
          100% { transform: translateY(140%); }
        }
        [data-crucible="phosphor"] .cru-phos-caret {
          animation: crucible-phosphor-blink calc(1.05s / var(--phos-speed, 1)) linear infinite;
        }
        [data-crucible="phosphor"] .cru-phos-flicker {
          animation: crucible-phosphor-flicker calc(5.5s / var(--phos-speed, 1)) linear infinite;
        }
        [data-crucible="phosphor"] .cru-phos-bar {
          animation: crucible-phosphor-roll calc(7s / var(--phos-speed, 1)) linear infinite;
        }
        [data-crucible="phosphor"][data-animate="off"] .cru-phos-caret,
        [data-crucible="phosphor"][data-animate="off"] .cru-phos-flicker,
        [data-crucible="phosphor"][data-animate="off"] .cru-phos-bar {
          animation: none;
        }
      `}),e.jsxs("div",{className:"relative isolate min-h-[180px] min-w-[240px] overflow-hidden rounded-xl bg-black",style:{backgroundImage:"radial-gradient(120% 100% at 50% 42%, rgb(var(--phos-rgb) / calc(0.12 * var(--phos-i))), transparent 62%)"},children:[e.jsx("div",{className:"relative z-10 h-full w-full p-5",children:e.jsxs("div",{className:"font-mono text-[13px] leading-relaxed whitespace-pre-wrap [word-break:break-word]",style:{color:"var(--phos)",textShadow:"0 0 1px currentColor, 0 0 6px rgb(var(--phos-rgb) / 0.55), 0 0 16px rgb(var(--phos-rgb) / 0.28)"},children:[p??H,y&&e.jsx("span",{"aria-hidden":!0,className:"cru-phos-caret ml-0.5 inline-block h-[1.05em] w-[0.6em] translate-y-[0.18em] align-baseline",style:{background:"currentColor",boxShadow:"0 0 8px rgb(var(--phos-rgb) / 0.7)"}})]})}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-20",style:{backgroundImage:"repeating-linear-gradient(to bottom, rgb(0 0 0 / calc(0.34 * var(--phos-i))) 0 1px, transparent 1px 3px)"}}),e.jsx("div",{"aria-hidden":!0,className:"cru-phos-bar pointer-events-none absolute inset-x-0 top-0 z-20 h-1/3",style:{background:"linear-gradient(to bottom, transparent, rgb(255 255 255 / calc(0.05 * var(--phos-i))), transparent)"}}),e.jsx("div",{"aria-hidden":!0,className:"cru-phos-flicker pointer-events-none absolute inset-0 z-20 mix-blend-screen",style:{background:"rgb(var(--phos-rgb) / calc(0.05 * var(--phos-i)))"}}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-30 rounded-xl",style:{background:"radial-gradient(120% 120% at 50% 50%, transparent 52%, rgb(0 0 0 / calc(0.6 * var(--phos-i))) 100%)",boxShadow:"inset 0 0 40px rgb(0 0 0 / 0.7), inset 0 0 3px rgb(var(--phos-rgb) / 0.3)"}})]}),t&&e.jsx("div",{role:"radiogroup","aria-label":A,className:"mt-2.5 flex items-center justify-center gap-1.5",children:s.map((r,o)=>{const a=r===h,k=g[r]??f[r];return e.jsxs("button",{ref:m=>{v.current[o]=m},type:"button",role:"radio","aria-checked":a,tabIndex:a?0:-1,onClick:()=>b(r),onKeyDown:m=>Y(m,o),className:w("inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1","font-mono text-[11px] tracking-wide uppercase transition-colors outline-none","focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900",a?"bg-white/10 text-neutral-100":"text-neutral-500 hover:text-neutral-300"),children:[e.jsx("span",{"aria-hidden":!0,className:"h-2.5 w-2.5 rounded-full",style:{background:k,boxShadow:a?`0 0 7px ${k}`:"none"}}),P[r]]},r)})})]})}function Q(){return e.jsx("div",{className:"stage",children:e.jsx(U,{children:i?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{Q as default};
