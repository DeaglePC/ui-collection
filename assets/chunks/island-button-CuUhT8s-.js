import{j as r}from"./client-C42KW-Vk.js";import"./index-F2pGANHr.js";import{f,j as p,a as g,h as x,g as e,t as y}from"./theme-bdtPsPvA.js";const m=`
.icn-button {
  appearance: none; border: 0; margin: 0; cursor: pointer; user-select: none;
  -webkit-tap-highlight-color: transparent; touch-action: manipulation;
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  font-family: ${x}; font-weight: 600; -webkit-font-smoothing: antialiased;
  background: var(--icn-bg); color: var(--icn-fg);
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), filter 160ms ease-out, background-color 160ms ease-out;
}
@media (hover: hover) and (pointer: fine) { .icn-button:hover { filter: brightness(1.12); } }
/* Buttons drawn smaller than 44 pt still take a 44 pt touch. */
.icn-button::after { content: ""; position: absolute; inset: min(0px, calc((100% - 44px) / 2)); }
.icn-button:active { transform: scale(0.96); filter: brightness(0.9); }
.icn-button:focus-visible { outline: 2px solid var(--icn-ring); outline-offset: 2px; }
.icn-button:disabled { cursor: default; opacity: 0.4; transform: none; filter: none; }
@media (prefers-reduced-motion: reduce) { .icn-button { transition: none; } .icn-button:active { transform: none; } }
/* The island's own reduced-motion setting ("always"), which the media query can't see. */
.icn-button[data-reduced] { transition: none; }
.icn-button[data-reduced]:active { transform: none; }
`,v=t=>t.kind==="accent"?{"--icn-bg":t.color,"--icn-fg":t.text??"#000","--icn-ring":t.color}:{"--icn-bg":e.fill,"--icn-fg":e.primary,"--icn-ring":e.primary},b={regular:17,compact:15},h=t=>t.stopPropagation(),I=({children:t,onPress:s,tone:c={kind:"neutral"},fill:l=!0,disabled:i=!1,label:a,size:o="regular"})=>{const d=f(),u={height:p.button,padding:o==="compact"?"0 12px":"0 18px",borderRadius:p.button/2,fontSize:b[o],letterSpacing:y(b[o]),whiteSpace:"nowrap",flex:l?"1 1 0":"none",minWidth:0,...v(c)};return r.jsxs("button",{type:"button",className:"icn-button","data-reduced":d?"":void 0,style:u,disabled:i,"aria-label":a,onClick:n=>{h(n),s()},onPointerDown:n=>n.stopPropagation(),children:[r.jsx(g,{id:"button",css:m}),t]})},S=({children:t,label:s,onPress:c,color:l=e.fill,iconColor:i=e.primary,size:a=p.button,disabled:o=!1})=>{const d=f(),u={width:a,height:a,padding:0,borderRadius:"50%",flex:"none","--icn-bg":l,"--icn-fg":i,"--icn-ring":i};return r.jsxs("button",{type:"button",className:"icn-button","data-reduced":d?"":void 0,style:u,"aria-label":s,disabled:o,onClick:n=>{h(n),c()},onPointerDown:n=>n.stopPropagation(),children:[r.jsx(g,{id:"button",css:m}),t]})};export{I,S as a};
