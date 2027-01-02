import{j as e}from"./client-C42KW-Vk.js";import{s as f}from"./stage-i18n-CrbE8SK_.js";import{c as d}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";function c({children:n,colors:a=["#ffffff","#dbe4f0","#93a8c4","#5f7896"],radius:i=16,thickness:t=1.5,duration:r=6,paused:l=!1,className:s,style:m,...o}){return e.jsxs("div",{"data-crucible":"filament",className:d("relative isolate overflow-hidden bg-neutral-900",s),style:{"--filament-head":a[0],"--filament-hot":a[1],"--filament-cool":a[2],"--filament-trace":a[3],"--filament-thickness":`${t}px`,"--filament-duration":`${r}s`,"--filament-play":l?"paused":"running","--filament-angle":"0deg",borderRadius:i,...m},...o,children:[e.jsx("style",{children:`
        @property --filament-angle {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        }
        @keyframes crucible-filament-spin {
          to { --filament-angle: 360deg; }
        }
        [data-crucible="filament"] .filament-ring {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: var(--filament-thickness);
          background: conic-gradient(
            from var(--filament-angle),
            var(--filament-head) 0%,
            var(--filament-hot) 3%,
            var(--filament-cool) 9%,
            color-mix(in oklab, var(--filament-cool) 25%, transparent) 15%,
            transparent 20%,
            color-mix(in oklab, var(--filament-trace) 35%, transparent) 30%,
            transparent 38%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask-composite: exclude;
          animation: crucible-filament-spin var(--filament-duration) linear infinite;
          animation-play-state: var(--filament-play);
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="filament"] .filament-ring {
            animation: none;
            --filament-angle: 20deg;
          }
        }
      `}),e.jsx("span",{"aria-hidden":!0,className:"filament-ring pointer-events-none"}),e.jsx("div",{className:"relative z-10",children:n})]})}function x(){return e.jsx("div",{className:"stage",children:e.jsx(c,{children:f?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{x as default};
