import{r as n,j as s}from"./client-C42KW-Vk.js";import{s as c}from"./stage-i18n-CrbE8SK_.js";const t="cubic-bezier(0.22, 1, 0.36, 1)",e=220;function h({name:o,href:p,deliveryState:f,seenAt:a,authoredByViewer:l=!1,className:b=""}){const r=f>=2,x=r?`mentioned, seen ${a??""}`.trim():c?"mentioned, not yet seen":"已提及，尚未查看",[v,u]=n.useState(""),i=n.useRef(r),m=n.useRef(!0),d=n.useRef(void 0);return n.useEffect(()=>{if(m.current){m.current=!1,i.current=r;return}const g=!i.current&&r;i.current=r,!(!g||!l)&&(u(`@${o}${c?" saw your mention":" 已看到你的提及"}${a?` at ${a}`:""}`),window.clearTimeout(d.current),d.current=window.setTimeout(()=>u(""),4e3))},[r,l,o,a]),n.useEffect(()=>()=>window.clearTimeout(d.current),[]),s.jsxs(s.Fragment,{children:[s.jsxs("a",{href:p,"aria-description":x,"data-ns-aviso-seen":r?"":void 0,className:`ns-aviso relative inline-flex items-stretch rounded-sm border border-border bg-transparent py-1 pl-2.5 pr-4 font-sans text-sm leading-none text-foreground no-underline transition-colors duration-150 hover:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent ${b}`,children:[s.jsxs("span",{className:"self-center",children:["@",o]}),s.jsx("span",{className:"ns-aviso-time self-center overflow-hidden font-mono text-[10px] tracking-tight text-ns-muted","data-seen":r?"":void 0,"aria-hidden":"true",children:s.jsx("span",{className:"ns-aviso-time-inner block whitespace-nowrap",children:a??""})}),s.jsx("span",{"aria-hidden":"true",className:"ns-aviso-perf pointer-events-none absolute inset-y-[3px] right-3 w-px"}),s.jsx("span",{"aria-hidden":"true","data-seen":r?"":void 0,className:"ns-aviso-stub pointer-events-none absolute inset-y-0 right-0"}),s.jsx("style",{children:`
        .ns-aviso-perf {
          background: var(--border);
          -webkit-mask-image: repeating-linear-gradient(to bottom, black 0 2px, transparent 2px 4px);
          mask-image: repeating-linear-gradient(to bottom, black 0 2px, transparent 2px 4px);
        }
        .ns-aviso-stub {
          width: 3px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 0;
          opacity: 0.4;
          transform: translateX(12px);
          transition:
            transform ${e}ms ${t},
            width ${e}ms ${t},
            opacity ${e}ms ${t},
            background-color ${e}ms ${t},
            border-color ${e}ms ${t},
            border-radius ${e}ms ${t};
        }
        .ns-aviso-stub[data-seen] {
          width: 7px;
          background: var(--foreground);
          border-color: var(--foreground);
          border-radius: 0 6px 6px 0;
          opacity: 1;
          transform: translateX(0);
        }
        .ns-aviso-time {
          display: grid;
          grid-template-columns: 0fr;
          opacity: 0;
          transition:
            grid-template-columns ${e}ms ${t},
            opacity ${e}ms ${t};
        }
        .ns-aviso-time[data-seen] {
          grid-template-columns: 1fr;
          opacity: 1;
          margin-left: 6px;
        }
        .ns-aviso-time-inner {
          min-width: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          /* No travel: the stub sits docked at all times and the three
             states crossfade through fill/opacity only, never position or
             width — a pure state indicator instead of a physical journey. */
          .ns-aviso-stub,
          .ns-aviso-stub[data-seen] {
            width: 5px;
            transform: none;
            border-radius: 0 6px 6px 0;
            transition:
              opacity ${e}ms linear,
              background-color ${e}ms linear,
              border-color ${e}ms linear;
          }
          .ns-aviso-time,
          .ns-aviso-time[data-seen] {
            grid-template-columns: 1fr;
            transition: opacity ${e}ms linear;
          }
        }
      `})]}),s.jsx("span",{"aria-live":"polite",className:"sr-only",children:v})]})}function w(){return s.jsx("div",{className:"ns-stage",children:s.jsx(h,{name:c?"Sample":"示例",href:"#",seenAt:"2026-11-15T09:00:00.000Z"})})}export{w as default};
