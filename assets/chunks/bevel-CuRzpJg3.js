import{r as a,j as n}from"./client-C42KW-Vk.js";import{s as $}from"./stage-i18n-CrbE8SK_.js";import{c as A}from"./utils-nMyXSn7x.js";import{u as E}from"./use-reduced-motion-Di2stSNt.js";import{u as N}from"./use-visibility-pause-DhUfuEUa.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const z=1500,C=.55;function I(d){let i=2166136261;for(let c=0;c<d.length;c++)i=Math.imul(i^d.charCodeAt(c),16777619);return(i>>>0)/4294967296*Math.PI*2}function L({children:d,tilt:i=6,causticColor:c="#7dd3fc",blur:h=16,idle:k=!0,className:w,style:P,...R}){const s=E(),b=a.useRef(!1),l=a.useRef(0),v=a.useRef({presence:0,last:0,on:!1}),f=I(a.useId()),y=a.useRef(null),o=N(t=>{const r=y.current,e=v.current;if(!r)return;t<e.last&&(e.last=t);const p=Math.min(t-e.last,.05);if(e.last=t,b.current){e.presence=0,e.on=!1;return}const u=performance.now()-l.current>z?1:0;if(e.presence+=(u-e.presence)*Math.min(1,p*1.6),e.presence<.01&&!u){e.on&&(e.on=!1,r.setAttribute("data-hover","false"));return}e.on||(e.on=!0,r.setAttribute("data-hover","ghost"));const g=.5+.34*Math.sin(t*.41+f+.7),x=.45+.3*Math.sin(t*.29+2.1+f*1.7),m=e.presence*C;r.style.setProperty("--bevel-rx",`${(-(x-.5)*2*i*m).toFixed(3)}deg`),r.style.setProperty("--bevel-ry",`${((g-.5)*2*i*m).toFixed(3)}deg`),r.style.setProperty("--bevel-px",`${((.5+(g-.5)*e.presence)*100).toFixed(2)}%`),r.style.setProperty("--bevel-py",`${((.4+(x-.4)*e.presence)*100).toFixed(2)}%`)},{paused:!k||s});a.useEffect(()=>{y.current=o.current}),a.useEffect(()=>{l.current=performance.now()},[]);const j=a.useCallback(t=>{if(s||t.pointerType==="touch")return;const r=o.current;if(!r)return;b.current=!0,l.current=performance.now(),r.getAttribute("data-hover")!=="true"&&r.setAttribute("data-hover","true");const e=r.getBoundingClientRect(),p=(t.clientX-e.left)/e.width,u=(t.clientY-e.top)/e.height;r.style.setProperty("--bevel-rx",`${(-(u-.5)*2*i).toFixed(3)}deg`),r.style.setProperty("--bevel-ry",`${((p-.5)*2*i).toFixed(3)}deg`),r.style.setProperty("--bevel-px",`${(p*100).toFixed(2)}%`),r.style.setProperty("--bevel-py",`${(u*100).toFixed(2)}%`)},[s,i,o]),M=a.useCallback(t=>{s||t.pointerType==="touch"||(b.current=!0,l.current=performance.now(),v.current.presence=0,v.current.on=!1,o.current?.setAttribute("data-hover","true"))},[s,o]),F=a.useCallback(()=>{b.current=!1,l.current=performance.now();const t=o.current;t&&(t.setAttribute("data-hover","false"),t.style.setProperty("--bevel-rx","0deg"),t.style.setProperty("--bevel-ry","0deg"),t.style.setProperty("--bevel-px","50%"),t.style.setProperty("--bevel-py","40%"))},[o]);return n.jsxs("div",{ref:o,"data-crucible":"bevel","data-hover":"false","data-reduced-motion":s,onPointerMove:j,onPointerEnter:M,onPointerLeave:F,className:A("relative overflow-hidden rounded-2xl border border-white/10","focus-within:border-white/25",w),style:{"--bevel-rx":"0deg","--bevel-ry":"0deg","--bevel-px":"50%","--bevel-py":"40%","--bevel-caustic":c,backgroundColor:"rgba(18, 21, 27, 0.32)",backdropFilter:`blur(${h}px) saturate(150%)`,WebkitBackdropFilter:`blur(${h}px) saturate(150%)`,...P},...R,children:[n.jsx("style",{children:`
        @property --bevel-rx {
          syntax: "<angle>";
          inherits: true;
          initial-value: 0deg;
        }
        @property --bevel-ry {
          syntax: "<angle>";
          inherits: true;
          initial-value: 0deg;
        }
        @property --bevel-px {
          syntax: "<percentage>";
          inherits: true;
          initial-value: 50%;
        }
        @property --bevel-py {
          syntax: "<percentage>";
          inherits: true;
          initial-value: 40%;
        }
        [data-crucible="bevel"] {
          isolation: isolate;
          transform: perspective(1100px) rotateX(var(--bevel-rx)) rotateY(var(--bevel-ry));
          /* Registered custom properties interpolate, so the tilt and the
             refracted light trail the pointer with a heavy, glassy lag
             instead of snapping. Unregistered fallback follows instantly. */
          transition:
            --bevel-rx 260ms cubic-bezier(0.22, 1, 0.36, 1),
            --bevel-ry 260ms cubic-bezier(0.22, 1, 0.36, 1),
            --bevel-px 260ms cubic-bezier(0.22, 1, 0.36, 1),
            --bevel-py 260ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        [data-crucible="bevel"] .bevel-layer {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
        }
        /* Inner bevel: soft white top edge, faint bottom return, hairline
           inner ring — the three-line stack that reads as ground glass. */
        [data-crucible="bevel"] .bevel-edge {
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.22),
            inset 0 2px 6px -2px rgba(255, 255, 255, 0.1),
            inset 0 -1px 0 rgba(255, 255, 255, 0.05),
            inset 0 0 0 1px rgba(255, 255, 255, 0.04);
        }
        /* Caustic sheen drifting along the top bevel. */
        [data-crucible="bevel"] .bevel-caustic-top {
          inset: 0 0 auto 0;
          height: 2px;
          border-radius: 0;
          background: linear-gradient(
            90deg,
            transparent,
            color-mix(in oklab, var(--bevel-caustic) 55%, white) 45%,
            color-mix(in oklab, var(--bevel-caustic) 85%, transparent) 55%,
            transparent
          );
          background-size: 55% 100%;
          background-repeat: no-repeat;
          background-position: 35% 0;
          filter: drop-shadow(0 0 6px color-mix(in oklab, var(--bevel-caustic) 60%, transparent));
          opacity: 0.7;
          animation: bevel-drift 9s ease-in-out infinite alternate;
          transition: opacity 400ms ease;
        }
        [data-crucible="bevel"][data-hover="true"] .bevel-caustic-top {
          opacity: 1;
        }
        [data-crucible="bevel"][data-hover="ghost"] .bevel-caustic-top {
          opacity: 0.85;
        }
        /* The refracted line on the lower-inside bevel — slides with the
           pointer, like a caustic cast through the pane onto its far edge. */
        [data-crucible="bevel"] .bevel-caustic-low {
          inset: auto 0 0 0;
          height: 1.5px;
          border-radius: 0;
          background: linear-gradient(
            90deg,
            transparent,
            color-mix(in oklab, var(--bevel-caustic) 70%, transparent),
            transparent
          );
          background-size: 45% 100%;
          background-repeat: no-repeat;
          background-position: var(--bevel-px) 0;
          opacity: 0;
          transition: opacity 400ms ease;
        }
        [data-crucible="bevel"][data-hover="true"] .bevel-caustic-low {
          opacity: 0.8;
        }
        [data-crucible="bevel"][data-hover="ghost"] .bevel-caustic-low {
          opacity: 0.5;
        }
        /* Internal refracted highlight: offset from the pointer (light bends
           through the glass, so it never sits directly under the cursor). */
        [data-crucible="bevel"] .bevel-refract {
          background: radial-gradient(
            130% 90% at calc(var(--bevel-px) + 14%) calc(var(--bevel-py) - 22%),
            color-mix(in oklab, var(--bevel-caustic) 12%, transparent),
            color-mix(in oklab, var(--bevel-caustic) 5%, transparent) 40%,
            transparent 68%
          );
          mix-blend-mode: screen;
          opacity: 0.55;
          transition: opacity 400ms ease;
        }
        [data-crucible="bevel"][data-hover="true"] .bevel-refract {
          opacity: 0.95;
        }
        [data-crucible="bevel"][data-hover="ghost"] .bevel-refract {
          opacity: 0.75;
        }
        @keyframes bevel-drift {
          from {
            background-position: -12% 0;
          }
          to {
            background-position: 112% 0;
          }
        }
        [data-crucible="bevel"][data-reduced-motion="true"] {
          transform: none;
          transition: none;
        }
        [data-crucible="bevel"][data-reduced-motion="true"] .bevel-caustic-top {
          animation: none;
          background-position: 35% 0;
          opacity: 0.7;
        }
        [data-crucible="bevel"][data-reduced-motion="true"] .bevel-caustic-low {
          opacity: 0.5;
        }
        [data-crucible="bevel"][data-reduced-motion="true"] .bevel-refract {
          opacity: 0.45;
          transition: none;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="bevel"] .bevel-caustic-top {
            animation: none;
          }
        }
      `}),n.jsx("div",{className:"relative z-10",children:d}),n.jsx("div",{className:"bevel-layer bevel-refract","aria-hidden":!0}),n.jsx("div",{className:"bevel-layer bevel-edge","aria-hidden":!0}),n.jsx("div",{className:"bevel-layer bevel-caustic-top","aria-hidden":!0}),n.jsx("div",{className:"bevel-layer bevel-caustic-low","aria-hidden":!0})]})}function D(){return n.jsx("div",{className:"stage",children:n.jsx(L,{children:$?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{D as default};
