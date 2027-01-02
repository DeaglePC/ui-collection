import{r as d,j as n}from"./client-C42KW-Vk.js";import{s}from"./stage-i18n-CrbE8SK_.js";function h(a){const e=[];let l=0;return a.forEach((c,o)=>{if(c.type==="append"){const t=e[e.length-1];t&&t.kind==="text"?t.content+=c.text:e.push({kind:"text",content:c.text,start:l}),l+=c.text.length;return}let u=c.chars,r="";for(;u>0;){const t=e[e.length-1];if(!t||t.kind!=="text")break;const p=Math.min(u,t.content.length);r=t.content.slice(t.content.length-p)+r,t.content=t.content.slice(0,t.content.length-p),u-=p,t.content.length===0&&e.pop()}r.length>0&&e.push({kind:"scar",content:r,opIndex:o})}),e}const m=1050;function f({content:a,live:e}){const[l,c]=d.useState(!e),[o,u]=d.useState(!1);if(d.useEffect(()=>{if(l)return;const t=window.setTimeout(()=>c(!0),m);return()=>window.clearTimeout(t)},[l]),!l)return n.jsx("span",{"aria-hidden":!0,className:"ns-retract-strike text-ns-muted",children:a});const r=a.trim().split(/\s+/).filter(Boolean).length;return n.jsxs(n.Fragment,{children:[n.jsx("button",{type:"button","data-scar":!0,"aria-expanded":o,"aria-label":o?s?"Hide retracted text":"隐藏已撤回的文字":`${s?"Show retracted text (":"显示已撤回的文字（已移除 "}${r} ${r===1?s?"word":"单词":s?"words":"单词"}${s?" removed)":"）"}`,onClick:()=>u(t=>!t),className:"ns-retract-tick relative mx-[1px] inline-block h-[0.95em] w-[7px] translate-y-[0.12em] cursor-pointer rounded-[2px] align-text-bottom transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:n.jsx("span",{"aria-hidden":!0,className:"absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-background"})}),o&&n.jsx("span",{"data-retract-ghost":!0,className:"mx-0.5 rounded-sm bg-surface px-1 text-ns-muted line-through decoration-ns-muted/70",children:a})]})}function g({ops:a,streaming:e=!0,className:l=""}){const c=d.useMemo(()=>h(a),[a]),o=d.useRef(null);o.current===null&&(o.current=a.length);const u=o.current,r=c.reduce((i,x)=>x.kind==="scar"?i+1:i,0),[t,p]=d.useState("");return d.useEffect(()=>{e?p(r>0?`${s?"Generating — ":"正在生成，已自行修正 "}${r}${s?" self-corrections so far":" 次"}`:s?"Generating response…":"正在生成回复…"):a.length>0&&p(r>0?`${s?"Response complete with ":"回复已完成，共自行修正 "}${r}${s?" self-corrections.":" 次。"}`:s?"Response complete.":"回复已完成。")},[e,r,a.length]),n.jsxs("span",{className:`relative whitespace-pre-wrap ${l}`,children:[n.jsx("style",{children:`
        .ns-retract-strike {
          position: relative;
          background-image: linear-gradient(currentColor, currentColor);
          background-repeat: no-repeat;
          background-position: 0 52%;
          background-size: 100% 1px;
          animation: ns-retract-sweep ${m}ms linear both;
        }
        @keyframes ns-retract-sweep {
          0%   { background-size: 0% 1px; opacity: 1; }
          45%  { background-size: 100% 1px; opacity: 1; }
          72%  { opacity: 0.35; }
          100% { background-size: 100% 1px; opacity: 0; }
        }
        .ns-retract-tick { background-color: var(--ns-muted); opacity: .5; }
        .ns-retract-tick:hover, .ns-retract-tick[aria-expanded="true"] { opacity: 1; background-color: var(--foreground); }
        @keyframes ns-retract-blink { 0%, 50% { opacity: 1 } 50.01%, 100% { opacity: .25 } }
        .ns-retract-caret { animation: ns-retract-blink 1s steps(1, end) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ns-retract-strike { animation: none; opacity: .45; }
          .ns-retract-caret { animation: none; opacity: .55; }
        }
      `}),c.map(i=>i.kind==="text"?n.jsx("span",{children:i.content},`t-${i.start}`):n.jsx(f,{content:i.content,live:i.opIndex>=u},`s-${i.opIndex}`)),e&&n.jsx("span",{"aria-hidden":!0,className:"ns-retract-caret ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] rounded-[2px] bg-ns-muted align-text-bottom"}),n.jsx("span",{role:"status","aria-live":"polite",className:"sr-only",children:t})]})}function y(){return n.jsx("div",{className:"ns-stage",children:n.jsx(g,{streaming:!1,ops:[{type:"append",text:"React 18"},{type:"retract",chars:2},{type:"append",text:"19 + JavaScript"},{type:"retract",chars:10},{type:"append",text:"TypeScript"}]})})}export{y as default};
