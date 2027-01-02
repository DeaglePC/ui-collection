import{r as t,j as c}from"./client-C42KW-Vk.js";import{s as i}from"./stage-i18n-CrbE8SK_.js";const H=18,j=420,B=1200,P="•";function W(n){return n<0?0:n>1?1:n}async function O(n){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(n),!0}catch{}try{const e=document.createElement("textarea");e.value=n,e.setAttribute("readonly",""),e.style.position="fixed",e.style.top="0",e.style.left="0",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.focus(),e.select();const p=document.execCommand("copy");return document.body.removeChild(e),p}catch{return!1}}function q({value:n,label:e,masked:p=!1,ariaLabel:R,onCopy:f,className:M=""}){const x=t.useRef(null),u=t.useRef([]),A=t.useId(),[b,m]=t.useState("idle"),[y,N]=t.useState(0),[S,E]=t.useState(()=>n.split("").map(()=>0)),[L,g]=t.useState(""),r=n.split(""),l=t.useCallback(()=>{u.current.forEach(clearTimeout),u.current=[]},[]),h=t.useCallback(s=>{g(""),window.requestAnimationFrame(()=>g(s))},[]),v=t.useCallback(s=>{const o=x.current;if(!o||r.length<=1)return 0;const a=o.getBoundingClientRect();if(a.width===0)return 0;const d=W((s-a.left)/a.width);return Math.round(d*(r.length-1))},[r.length]),w=t.useCallback(async s=>{const o=await O(n);if(l(),!o){h(i?"Copy failed":"复制失败");return}f?.(n),h("Copied");const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,d=r.map((C,$)=>a?0:Math.abs($-s)*H);E(d),N(C=>C+1),m("idle");const z=a?0:Math.max(0,...d),k=a?0:z+j,D=window.setTimeout(()=>m("success"),k),I=window.setTimeout(()=>m("idle"),k+B);u.current.push(D,I)},[h,r,l,f,n]),_=t.useCallback(s=>{const o=s.detail===0?0:v(s.clientX);w(o).catch(()=>{})},[w,v]);t.useEffect(()=>l,[l]);const T=R??(e?`${i?"Copy ":"复制 "}${e}`:i?"Copy value":"复制值");return c.jsxs("div",{className:`ns-cc-wrap ${M}`,children:[e&&c.jsx("span",{className:"ns-cc-label",children:e}),c.jsxs("button",{type:"button",className:"ns-cc","aria-label":T,onClick:_,children:[c.jsx("span",{className:"ns-cc-chars",ref:x,"aria-hidden":"true",children:r.map((s,o)=>c.jsx("span",{className:"ns-cc-char","data-crimp":y>0?"":void 0,style:{"--cc-delay":`${S[o]??0}ms`},children:p?P:s===" "?" ":s},o))},y),c.jsxs("span",{className:"ns-cc-icon","aria-hidden":"true",children:[c.jsxs("svg",{className:"ns-cc-icon-copy","data-hidden":b==="success"?"":void 0,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:[c.jsx("rect",{x:"4.5",y:"4.5",width:"8",height:"8",rx:"1.5",stroke:"currentColor",strokeWidth:"1.3"}),c.jsx("path",{d:"M2.5 9.5V2.5a1 1 0 0 1 1-1H9.5",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})]}),c.jsx("svg",{className:"ns-cc-icon-check","data-visible":b==="success"?"":void 0,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:c.jsx("path",{d:"M2.5 7.3L5.4 10.5L11.5 3.8",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),c.jsx("span",{id:A,className:"ns-cc-sr",role:"status","aria-live":"polite",children:L}),c.jsx("style",{children:`
        .ns-cc-wrap {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-width: 26rem;
        }
        .ns-cc-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--ns-muted);
        }
        .ns-cc-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .ns-cc {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          padding: 9px 12px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--surface);
          cursor: pointer;
          text-align: left;
          transition: border-color 140ms ease-out, background-color 140ms ease-out;
        }
        .ns-cc:hover {
          border-color: color-mix(in oklab, var(--foreground) 24%, var(--border));
          background: color-mix(in oklab, var(--foreground) 3%, var(--surface));
        }
        .ns-cc:active {
          background: color-mix(in oklab, var(--foreground) 6%, var(--surface));
        }
        .ns-cc:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }

        .ns-cc-chars {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 13px;
          color: var(--foreground);
        }
        .ns-cc-char {
          display: inline-block;
          letter-spacing: 0em;
          white-space: pre;
        }
        .ns-cc-char[data-crimp] {
          animation: ns-cc-crimp ${j}ms cubic-bezier(0.22, 0.9, 0.34, 1) both;
          animation-delay: var(--cc-delay, 0ms);
        }
        @keyframes ns-cc-crimp {
          0% { letter-spacing: 0em; }
          32% { letter-spacing: -0.06em; }
          60% { letter-spacing: -0.06em; }
          82% { letter-spacing: 0.01em; }
          100% { letter-spacing: 0em; }
        }

        .ns-cc-icon {
          position: relative;
          flex-shrink: 0;
          width: 14px;
          height: 14px;
        }
        .ns-cc-icon-copy,
        .ns-cc-icon-check {
          position: absolute;
          inset: 0;
        }
        .ns-cc-icon-copy {
          color: var(--ns-muted);
          opacity: 1;
          transform: scale(1);
          transition: opacity 200ms ease-out, transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ns-cc-icon-copy[data-hidden] {
          opacity: 0;
          transform: scale(0.55);
        }
        .ns-cc-icon-check {
          color: var(--foreground);
          opacity: 0;
          transform: scale(0.4);
          transition: opacity 260ms cubic-bezier(0.16, 1, 0.3, 1), transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ns-cc-icon-check[data-visible] {
          opacity: 1;
          transform: scale(1);
        }

        @media (prefers-reduced-motion: reduce) {
          .ns-cc-char[data-crimp] {
            animation: none;
          }
          .ns-cc-icon-copy,
          .ns-cc-icon-check {
            transition-duration: 1ms;
          }
        }
      `})]})}function U(){return c.jsx("div",{className:"ns-stage",children:c.jsx(q,{value:"a",label:i?"Sample":"示例",ariaLabel:i?"Sample":"示例",onCopy:()=>{}})})}export{U as default};
