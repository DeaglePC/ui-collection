import{r as n,j as t}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const v=280;function y({children:k,label:a,resealMs:x=900,className:h=""}){const[l,f]=n.useState(!1),[p,s]=n.useState(!1),m=n.useRef(0),i=n.useRef(void 0),c=n.useRef(!1),e=l||p;n.useEffect(()=>()=>window.clearTimeout(i.current),[]),n.useEffect(()=>{if(!e)return;const r=d=>{d.key==="Escape"&&(window.clearTimeout(i.current),f(!1),s(!1))};return document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)},[e]);const b=r=>{r.button!==0||l||(window.clearTimeout(i.current),c.current=!1,m.current=performance.now(),s(!0))},u=()=>{if(!p)return;performance.now()-m.current>=v?(c.current=!0,i.current=setTimeout(()=>s(!1),x)):s(!1)},w=r=>{if(c.current){c.current=!1;return}window.clearTimeout(i.current),s(!1),f(d=>!d)};return t.jsxs("button",{type:"button","aria-pressed":e,"aria-label":e?`${o?"Hide redacted ":"隐藏已遮盖的"}${a??"content"}`:`${o?"Reveal redacted ":"显示已遮盖的"}${a??"content"}${o?" — hold to peek, click to keep open":"，按住预览，点击保持展开"}`,onPointerDown:b,onPointerUp:u,onPointerCancel:u,onPointerLeave:u,onClick:w,className:`ns-underink group relative inline-block cursor-pointer whitespace-nowrap rounded-[3px] px-[3px] align-baseline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent ${h}`,children:[t.jsx("style",{children:`
        .ns-underink .ns-underink-bar {
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease-out;
          transform-origin: top;
        }
        .ns-underink[aria-pressed="true"] .ns-underink-bar {
          transform: scaleY(0.14) translateY(-2px);
          opacity: 0.85;
        }
        .ns-underink .ns-underink-text {
          transition: opacity 180ms ease-out 60ms;
        }
        .ns-underink:hover .ns-underink-bar { opacity: 0.82; }
        @media (prefers-reduced-motion: reduce) {
          .ns-underink .ns-underink-bar, .ns-underink .ns-underink-text { transition: none; }
        }
      `}),t.jsx("span",{"data-underink-text":!0,"aria-hidden":!e,className:`ns-underink-text relative z-0 ${e?"opacity-100":"opacity-0"}`,children:k}),t.jsx("span",{"aria-hidden":!0,className:"ns-underink-bar absolute inset-0 z-10 rounded-[3px] bg-foreground",children:a&&t.jsx("span",{className:`flex h-full items-center justify-center overflow-hidden px-1 font-mono text-[9px] uppercase tracking-[0.18em] text-background/80 ${e?"opacity-0":"opacity-100"}`,children:a})})]})}function E(){return t.jsx("div",{className:"ns-stage",children:t.jsx(y,{children:o?"Sample":"示例",label:o?"Sample":"示例"})})}export{E as default};
