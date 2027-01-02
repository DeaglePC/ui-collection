import{j as a}from"./client-C42KW-Vk.js";import{s as v}from"./stage-i18n-CrbE8SK_.js";import{c as d}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";function u({colors:e=["#cbd5e1","#60a5fa","#8b5cf6"],radius:i=12,thickness:n=1.5,duration:r=5,paused:t=!1,className:l,style:s,disabled:o,children:c,...g}){return a.jsxs("button",{"data-crucible":"galvanize",className:d("relative isolate inline-flex items-center justify-center overflow-hidden","bg-neutral-900 px-6 py-3 text-sm font-medium text-white","select-none transition-colors","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950","focus-visible:ring-[color:var(--galvanize-c1)]","disabled:cursor-not-allowed disabled:opacity-50",l),style:{"--galvanize-c1":e[0],"--galvanize-c2":e[1],"--galvanize-c3":e[2],"--galvanize-thickness":`${n}px`,"--galvanize-duration":`${r}s`,"--galvanize-play":t?"paused":"running",borderRadius:i,...s},disabled:o,...g,children:[a.jsx("style",{children:`
        @property --galvanize-angle {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }
        @keyframes crucible-galvanize-rotate {
          to { --galvanize-angle: 360deg; }
        }
        /* The rotating conic lives ON the ring element (not an oversized child),
           so the border fills evenly at any button aspect ratio — animating the
           gradient's start angle rather than transform-rotating a rectangle. */
        [data-crucible="galvanize"] .galvanize-ring {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: var(--galvanize-thickness);
          transition: padding 200ms ease;
          background: conic-gradient(
            from var(--galvanize-angle),
            var(--galvanize-c1),
            var(--galvanize-c2),
            var(--galvanize-c3),
            var(--galvanize-c1)
          );
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask-composite: exclude;
          animation: crucible-galvanize-rotate var(--galvanize-duration) linear infinite;
          animation-play-state: var(--galvanize-play);
        }
        [data-crucible="galvanize"]:hover .galvanize-ring {
          padding: calc(var(--galvanize-thickness) + 1px);
          animation-duration: calc(var(--galvanize-duration) * 0.35);
        }
        [data-crucible="galvanize"]:disabled .galvanize-ring {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="galvanize"] .galvanize-ring {
            animation: none;
            background: conic-gradient(from 35deg, var(--galvanize-c1), var(--galvanize-c2), var(--galvanize-c3), var(--galvanize-c1));
          }
          [data-crucible="galvanize"]:hover .galvanize-ring {
            padding: var(--galvanize-thickness);
          }
        }
      `}),a.jsx("span",{"aria-hidden":!0,className:"galvanize-ring pointer-events-none"}),a.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 rounded-[inherit] border border-white/15"}),a.jsx("span",{className:"relative z-10",children:c})]})}function h(){return a.jsx("div",{className:"stage",children:a.jsx(u,{children:v?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{h as default};
