import{j as e}from"./client-C42KW-Vk.js";import{s as m}from"./stage-i18n-CrbE8SK_.js";import{c as f}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";function y({headColor:l="#ffffff",tailColor:d="#93c5fd",duration:n=3.2,radius:t=10,reverse:a=!1,delay:o=0,paused:s=!1,className:c,style:w,disabled:p,children:h,...u}){return e.jsxs("button",{"data-crucible":"weld",className:f("relative isolate inline-flex items-center justify-center overflow-visible","border border-neutral-800 bg-neutral-900 px-6 py-3 text-sm font-medium text-white","select-none","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950","focus-visible:ring-[color:var(--weld-head)]","disabled:cursor-not-allowed disabled:opacity-50",c),style:{"--weld-head":l,"--weld-tail":d,"--weld-duration":`${n}s`,"--weld-delay":`${o}s`,"--weld-direction":a?"reverse":"normal","--weld-play":s?"paused":"running","--weld-radius":`${t}px`,borderRadius:t,...w},disabled:p,...u,children:[e.jsx("style",{children:`
        @keyframes crucible-weld-travel {
          to { offset-distance: 100%; }
        }
        @keyframes crucible-weld-spark {
          0%, 92%, 100% { opacity: 0; transform: scale(0.4); }
          95% { opacity: 1; transform: scale(1); }
        }
        @keyframes crucible-weld-heat {
          0%   { opacity: 0; }
          6%   { opacity: 0.9; }
          30%  { opacity: 0; }
          100% { opacity: 0; }
        }
        [data-crucible="weld"] .weld-track {
          position: absolute;
          inset: 0;
          offset-path: inset(0 round var(--weld-radius));
          offset-distance: 0%;
          animation: crucible-weld-travel var(--weld-duration) linear infinite;
          animation-delay: var(--weld-delay);
          animation-direction: var(--weld-direction);
          animation-play-state: var(--weld-play);
        }
        /* The track box is exactly container-sized so its own perimeter IS the
           button's border; offset-distance rides that perimeter by moving the
           box's center anchor. Centering the head/tail on that anchor makes
           them ride the path while the (invisible) track box itself overflows. */
        [data-crucible="weld"] .weld-track { offset-rotate: auto; }
        [data-crucible="weld"] .weld-head,
        [data-crucible="weld"] .weld-trail-dot {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 999px;
        }
        [data-crucible="weld"] .weld-head {
          width: 7px;
          height: 7px;
          /* A tight white-hot core so the beam reads as a point riding the
             seam, not a loose orb hovering off the edge. */
          background: radial-gradient(circle, #fff 0%, var(--weld-head) 30%, var(--weld-tail) 62%, transparent 80%);
          filter: blur(0.3px);
          box-shadow: 0 0 5px 1px color-mix(in oklab, var(--weld-head) 85%, transparent),
            0 0 11px 2px color-mix(in oklab, var(--weld-tail) 45%, transparent);
        }
        /* The tail is drip dots on their own tracks, phase-lagged behind the
           head via negative animation-delays — they ride the same offset-path,
           so the trail bends around corners instead of flying off tangentially
           like a straight gradient bar would. */
        [data-crucible="weld"] .weld-trail-dot {
          background: var(--weld-tail);
          filter: blur(0.4px);
          box-shadow: 0 0 4px 1px color-mix(in oklab, var(--weld-tail) 55%, transparent);
        }
        [data-crucible="weld"] .weld-corner {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 999px;
          background: var(--weld-head);
          box-shadow: 0 0 5px 1px color-mix(in oklab, var(--weld-tail) 60%, transparent);
          animation: crucible-weld-spark var(--weld-duration) linear infinite;
          /* backwards: adopt the 0% keyframe (opacity 0) during the staggered
             start delay, so delayed corners stay dark on mount instead of
             flashing at their base opacity 1 until their animation begins. */
          animation-fill-mode: backwards;
          animation-play-state: var(--weld-play);
          transform: translate(-50%, -50%);
        }
        [data-crucible="weld"] .weld-heat {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--weld-tail) 55%, transparent);
          animation: crucible-weld-heat var(--weld-duration) ease-out infinite;
          animation-delay: var(--weld-delay);
          /* backwards so a non-zero delay holds the rim at the 0% keyframe
             (opacity 0) rather than its base opacity 1 during the wait. */
          animation-fill-mode: backwards;
          animation-play-state: var(--weld-play);
        }
        [data-crucible="weld"]:disabled .weld-track,
        [data-crucible="weld"]:disabled .weld-corner,
        [data-crucible="weld"]:disabled .weld-heat {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="weld"] .weld-track,
          [data-crucible="weld"] .weld-corner,
          [data-crucible="weld"] .weld-heat {
            animation: none;
          }
          [data-crucible="weld"] .weld-track { offset-distance: 0%; }
          [data-crucible="weld"] .weld-heat { opacity: 0.25; }
          [data-crucible="weld"] .weld-corner { opacity: 0; }
        }
      `}),e.jsx("span",{"aria-hidden":!0,className:"weld-heat pointer-events-none"}),e.jsx("span",{"aria-hidden":!0,className:"weld-corner pointer-events-none",style:{top:0,left:0,animationDelay:"calc(var(--weld-delay) + var(--weld-duration) * 0.0)"}}),e.jsx("span",{"aria-hidden":!0,className:"weld-corner pointer-events-none",style:{top:0,right:0,animationDelay:`calc(var(--weld-delay) + var(--weld-duration) * ${a?.75:.25})`}}),e.jsx("span",{"aria-hidden":!0,className:"weld-corner pointer-events-none",style:{bottom:0,right:0,animationDelay:"calc(var(--weld-delay) + var(--weld-duration) * 0.5)"}}),e.jsx("span",{"aria-hidden":!0,className:"weld-corner pointer-events-none",style:{bottom:0,left:0,animationDelay:`calc(var(--weld-delay) + var(--weld-duration) * ${a?.25:.75})`}}),[{lag:.008,size:5,opacity:.85},{lag:.018,size:4,opacity:.6},{lag:.03,size:3.5,opacity:.4},{lag:.044,size:3,opacity:.22}].map(({lag:i,size:r,opacity:b})=>e.jsx("span",{"aria-hidden":!0,className:"weld-track pointer-events-none",style:{animationDelay:`calc(var(--weld-delay) - var(--weld-duration) * ${1-i})`},children:e.jsx("span",{className:"weld-trail-dot",style:{width:r,height:r,opacity:b}})},i)),e.jsx("span",{"aria-hidden":!0,className:"weld-track pointer-events-none",children:e.jsx("span",{className:"weld-head"})}),e.jsx("span",{className:"relative z-10",children:h})]})}function N(){return e.jsx("div",{className:"stage",children:e.jsx(y,{children:m?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{N as default};
