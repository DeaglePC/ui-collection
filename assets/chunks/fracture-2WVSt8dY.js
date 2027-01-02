import{r as m,j as a}from"./client-C42KW-Vk.js";import{s as w}from"./stage-i18n-CrbE8SK_.js";import{c as b}from"./utils-nMyXSn7x.js";import{u as M}from"./use-reduced-motion-Di2stSNt.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const N={ember:"#ff2d2d",violet:"#31e6ff",base:"#fdf1e3",spark:"#ffffff"};function E({children:t,as:v="span",trigger:e="hover",intensity:y=.6,cadence:c=3.2,burstDuration:i=.5,colors:g,paused:n=!1,className:u,style:l,...f}){const s=M(),r={...N,...g},o=v,[h,d]=m.useState(!1);return m.useEffect(()=>{if(s||e!=="interval"||n)return;const x=Math.max(c,.2)*1e3,j=Math.max(i,.05)*1e3;let p;const k=setInterval(()=>{d(!0),p=setTimeout(()=>d(!1),j)},x);return()=>{clearInterval(k),clearTimeout(p)}},[e,c,i,s,n]),s?a.jsx(o,{className:b("inline-block",u),style:{color:r.base,...l},...f,children:t}):a.jsxs(o,{"data-crucible":"fracture","data-trigger":e,"data-burst":h?"":void 0,"aria-label":t,className:b("relative isolate inline-block",u),style:{"--fracture-intensity":y,"--fracture-cadence":`${c}s`,"--fracture-burst-duration":`${i}s`,...n?{"--fracture-play":"paused"}:{},color:r.base,...l},...f,children:[a.jsx("style",{children:`
        /* Ghost layers only: sliced, displaced, and visible solely mid-burst. */
        @keyframes crucible-fracture-glitch {
          0%   { opacity: 0; transform: translate3d(0, 0, 0); clip-path: inset(0 0 0 0); }
          4%   { opacity: 1; transform: translate3d(calc(var(--fracture-intensity) * var(--fracture-sign, 1) * -9px), calc(var(--fracture-intensity) * 2px), 0); clip-path: inset(6% 0 78% 0); }
          8%   { opacity: 1; transform: translate3d(calc(var(--fracture-intensity) * var(--fracture-sign, 1) * 7px), 0, 0); clip-path: inset(42% 0 18% 0); }
          12%  { opacity: 1; transform: translate3d(calc(var(--fracture-intensity) * var(--fracture-sign, 1) * -5px), calc(var(--fracture-intensity) * -2px), 0); clip-path: inset(70% 0 3% 0); }
          17%  { opacity: 0; transform: translate3d(0, 0, 0); clip-path: inset(0 0 0 0); }
          100% { opacity: 0; transform: translate3d(0, 0, 0); clip-path: inset(0 0 0 0); }
        }
        /* Base layer stays whole and legible: a 1-2px stress jitter, no slicing. */
        @keyframes crucible-fracture-jitter {
          0%   { transform: translate3d(0, 0, 0); }
          4%   { transform: translate3d(calc(var(--fracture-intensity) * -1.5px), calc(var(--fracture-intensity) * 1px), 0); }
          8%   { transform: translate3d(calc(var(--fracture-intensity) * 1.5px), 0, 0); }
          12%  { transform: translate3d(calc(var(--fracture-intensity) * -1px), calc(var(--fracture-intensity) * -1px), 0); }
          17%  { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        @keyframes crucible-fracture-spark {
          0%, 5% { opacity: 0; transform: scale(0.4); }
          7%     { opacity: 1; transform: scale(1.2); }
          11%    { opacity: 0; transform: scale(0.6); }
          100%   { opacity: 0; }
        }
        [data-crucible="fracture"] .fracture-layer { will-change: transform, clip-path, opacity; opacity: 0; }
        [data-crucible="fracture"] .fracture-base { will-change: transform; }
        [data-crucible="fracture"] .fracture-ember { --fracture-sign: -1; mix-blend-mode: screen; }
        [data-crucible="fracture"] .fracture-violet { --fracture-sign: 1; mix-blend-mode: screen; }
        [data-crucible="fracture"] .fracture-spark { opacity: 0; }

        [data-crucible="fracture"][data-trigger="always"] .fracture-layer {
          animation: crucible-fracture-glitch var(--fracture-cadence) steps(1, jump-end) infinite;
          animation-play-state: var(--fracture-play, running);
        }
        [data-crucible="fracture"][data-trigger="always"] .fracture-base {
          animation: crucible-fracture-jitter var(--fracture-cadence) steps(1, jump-end) infinite;
          animation-play-state: var(--fracture-play, running);
        }
        [data-crucible="fracture"][data-trigger="always"] .fracture-spark {
          animation: crucible-fracture-spark var(--fracture-cadence) steps(1, jump-end) infinite;
          animation-play-state: var(--fracture-play, running);
        }

        [data-crucible="fracture"][data-trigger="hover"] .fracture-layer,
        [data-crucible="fracture"][data-trigger="hover"] .fracture-base,
        [data-crucible="fracture"][data-trigger="hover"] .fracture-spark {
          animation: none;
        }
        [data-crucible="fracture"][data-trigger="hover"]:hover .fracture-layer {
          animation: crucible-fracture-glitch var(--fracture-burst-duration) steps(1, jump-end) infinite;
          animation-play-state: var(--fracture-play, running);
        }
        [data-crucible="fracture"][data-trigger="hover"]:hover .fracture-base {
          animation: crucible-fracture-jitter var(--fracture-burst-duration) steps(1, jump-end) infinite;
          animation-play-state: var(--fracture-play, running);
        }
        [data-crucible="fracture"][data-trigger="hover"]:hover .fracture-spark {
          animation: crucible-fracture-spark var(--fracture-burst-duration) steps(1, jump-end) infinite;
          animation-play-state: var(--fracture-play, running);
        }

        [data-crucible="fracture"][data-trigger="interval"] .fracture-layer,
        [data-crucible="fracture"][data-trigger="interval"] .fracture-base,
        [data-crucible="fracture"][data-trigger="interval"] .fracture-spark {
          animation: none;
        }
        [data-crucible="fracture"][data-trigger="interval"][data-burst] .fracture-layer {
          animation: crucible-fracture-glitch var(--fracture-burst-duration) steps(1, jump-end) 1;
        }
        [data-crucible="fracture"][data-trigger="interval"][data-burst] .fracture-base {
          animation: crucible-fracture-jitter var(--fracture-burst-duration) steps(1, jump-end) 1;
        }
        [data-crucible="fracture"][data-trigger="interval"][data-burst] .fracture-spark {
          animation: crucible-fracture-spark var(--fracture-burst-duration) steps(1, jump-end) 1;
        }

        @media (prefers-reduced-motion: reduce) {
          [data-crucible="fracture"] .fracture-layer,
          [data-crucible="fracture"] .fracture-base,
          [data-crucible="fracture"] .fracture-spark {
            animation: none !important;
          }
        }
      `}),a.jsx("span",{"aria-hidden":!0,className:"fracture-base relative z-10",children:t}),a.jsx("span",{"aria-hidden":!0,className:"fracture-layer fracture-ember pointer-events-none absolute inset-0 select-none",style:{color:r.ember},children:t}),a.jsx("span",{"aria-hidden":!0,className:"fracture-layer fracture-violet pointer-events-none absolute inset-0 select-none",style:{color:r.violet},children:t}),a.jsx("span",{"aria-hidden":!0,className:"fracture-spark pointer-events-none absolute rounded-full",style:{top:"28%",left:"18%",width:4,height:4,background:r.spark,boxShadow:`0 0 8px 2px ${r.spark}`}}),a.jsx("span",{"aria-hidden":!0,className:"fracture-spark pointer-events-none absolute rounded-full",style:{top:"62%",left:"78%",width:3,height:3,background:r.spark,boxShadow:`0 0 6px 2px ${r.spark}`}})]})}function B(){return a.jsx("div",{className:"stage",children:a.jsx(E,{children:w?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{B as default};
