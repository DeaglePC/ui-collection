import{r as a,j as t}from"./client-C42KW-Vk.js";import{s as i}from"./stage-i18n-CrbE8SK_.js";function L(){return t.jsx("svg",{"aria-hidden":!0,width:10,height:10,viewBox:"0 0 10 10",className:"shrink-0",children:t.jsx("circle",{cx:5,cy:5,r:3.2,fill:"none",stroke:"var(--ns-muted)",strokeWidth:1.5,pathLength:1,className:"cinch-knot"})})}function y({className:c=""}){return t.jsx("span",{"aria-hidden":!0,className:["h-px shrink-0 bg-border",c].join(" ")})}function T({defaultTags:c=[],placeholder:j=i?"Add a tag…":"添加标签…",label:w=i?"Tags":"标签",maxTags:N=1/0,onChange:f,className:X=""}){const[s,p]=a.useState(c),[d,m]=a.useState([]),[S,x]=a.useState(null),[u,l]=a.useState(""),g=a.useRef(null),h=a.useRef(new Set),k=a.useRef(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches).current;a.useEffect(()=>{const e=h.current;return()=>e.forEach(clearTimeout)},[]);const b=(e,r)=>{if(k)return e();const n=setTimeout(()=>{h.current.delete(n),e()},r);h.current.add(n)},R=e=>{const r=e.trim();if(!r)return;if(s.includes(r)){x(r),b(()=>x(null),300),l("");return}if(s.length>=N)return;const n=[...s,r];p(n),l(""),f?.(n)},v=e=>{if(d.includes(e))return;m(n=>[...n,e]);const r=()=>{m(n=>n.filter(o=>o!==e)),p(n=>{const o=n.filter(E=>E!==e);return f?.(o),o})};k?r():b(r,240)},C=e=>{if(e.key==="Enter"||e.key===",")e.preventDefault(),R(u);else if(e.key==="Backspace"&&u===""&&s.length>0){const r=[...s].reverse().find(n=>!d.includes(n));r&&v(r)}};return t.jsxs("div",{onClick:()=>g.current?.focus(),className:["flex w-full cursor-text flex-wrap items-center rounded-md border border-border bg-surface px-3 py-2.5","transition-colors duration-150 focus-within:border-ns-muted",X].join(" "),children:[t.jsx("style",{children:`
        @keyframes cinch-in {
          0% { opacity: 0; transform: translateX(18px) scaleX(1.1); }
          62% { opacity: 1; transform: translateX(-2px) scaleX(0.97); }
          100% { opacity: 1; transform: translateX(0) scaleX(1); }
        }
        @keyframes cinch-knot-draw {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes cinch-unravel {
          to { opacity: 0; transform: translateY(12px) rotate(8deg); }
        }
        @keyframes cinch-shudder {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-3px); }
          55% { transform: translateX(2.5px); }
          80% { transform: translateX(-1.5px); }
        }
        .tag-input-cord-chip { animation: cinch-in 280ms cubic-bezier(0.22, 1, 0.36, 1) backwards; }
        .tag-input-cord-chip .cinch-knot {
          stroke-dasharray: 1;
          animation: cinch-knot-draw 320ms 120ms ease-out backwards;
        }
        .tag-input-cord-chip[data-leaving="true"] {
          animation: cinch-unravel 240ms cubic-bezier(0.55, 0, 0.55, 0.2) forwards;
        }
        .tag-input-cord-chip[data-shaking="true"] { animation: cinch-shudder 280ms ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .tag-input-cord-chip, .tag-input-cord-chip .cinch-knot,
          .tag-input-cord-chip[data-leaving="true"],
          .tag-input-cord-chip[data-shaking="true"] { animation: none; }
        }
      `}),t.jsx(y,{className:"w-2"}),s.map(e=>t.jsxs("span",{className:"flex items-center",children:[t.jsxs("span",{"data-leaving":d.includes(e)||void 0,"data-shaking":S===e||void 0,className:"tag-input-cord-chip flex items-center gap-1.5 rounded-full border border-border bg-background py-1 pl-2 pr-1",children:[t.jsx(L,{}),t.jsx("span",{className:"max-w-[16ch] truncate text-xs text-foreground",children:e}),t.jsx("button",{type:"button","aria-label":`${i?"Remove ":"移除 "}${e}`,onClick:r=>{r.stopPropagation(),v(e)},className:"grid size-4 cursor-pointer place-items-center rounded-full text-ns-muted transition-colors duration-150 hover:bg-border hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ns-accent",children:t.jsx("svg",{"aria-hidden":!0,width:8,height:8,viewBox:"0 0 8 8",children:t.jsx("path",{d:"M 1.5 1.5 L 6.5 6.5 M 6.5 1.5 L 1.5 6.5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round"})})})]}),t.jsx(y,{className:"w-3"})]},e)),t.jsx("input",{ref:g,type:"text","aria-label":w,value:u,placeholder:s.length===0?j:"",onChange:e=>l(e.target.value),onKeyDown:C,className:"ml-1.5 min-w-[8ch] flex-1 bg-transparent py-0.5 text-sm text-foreground outline-none placeholder:text-ns-muted"}),t.jsxs("span",{"aria-live":"polite",className:"sr-only",children:[s.length,i?" tags":" 标签"]})]})}function z(){return t.jsx("div",{className:"ns-stage",children:t.jsx(T,{defaultTags:[i?"Sample":"示例",i?"Second item":"第二项"],onChange:()=>{}})})}export{z as default};
