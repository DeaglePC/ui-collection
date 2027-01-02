import{r as t,j as i}from"./client-C42KW-Vk.js";import{s as $}from"./stage-i18n-CrbE8SK_.js";const T="cubic-bezier(0.16, 1, 0.3, 1)",A=16;function J(n){return!!n&&(typeof n=="object"||typeof n=="function")&&typeof n.then=="function"}function F(n,a,o,b){const c=getComputedStyle(n);a.style.font=c.font,a.style.letterSpacing=c.letterSpacing;const l=Math.max(0,Math.min(b,o.length));a.textContent=o.slice(0,l);const f=a.offsetWidth;a.textContent=o.slice(0,l)+(o[l]??" ");const h=a.offsetWidth,y=Math.max(1,h-f),w=parseFloat(c.paddingLeft)||0,S=n.clientWidth||1,j=w+f+y/2;return Math.max(0,Math.min(100,j/S*100))}function Q({label:n,name:a,id:o,placeholder:b,defaultValue:c="",value:l,onValueChange:f,validate:h,debounceMs:y=260,required:w,disabled:S,autoComplete:j,className:q=""}){const E=t.useId(),W=o??`litmus-${E}`,L=`litmus-msg-${E}`,C=t.useRef(null),M=t.useRef(null),N=t.useRef(0),d=t.useRef(null),I=l!==void 0,[z,H]=t.useState(c),O=I?l:z,[r,m]=t.useState("idle"),[_,g]=t.useState(""),[v,P]=t.useState(50);t.useEffect(()=>()=>{d.current&&clearTimeout(d.current)},[]);function R(e,u,s,k){if(e!==N.current)return;if(s.valid){m("valid"),g(k?"Looks good.":"");return}const p=C.current,x=M.current;p&&x&&P(F(p,x,u,s.index)),m("invalid"),g(`Character ${s.index+1}: ${s.reason}`)}function K(e){const u=++N.current;if(!h)return;const s=h(e);if(J(s)){const k=C.current,p=M.current;k&&p&&P(F(k,p,e,e.length)),m("checking"),g("Checking…"),s.then(x=>R(u,e,x,!0),()=>R(u,e,{valid:!1,index:Math.max(0,e.length-1),reason:"check failed"},!0))}else R(u,e,s,!1)}function V(e){if(I||H(e),f?.(e),d.current&&clearTimeout(d.current),e===""){N.current++,m("idle"),g("");return}d.current=setTimeout(()=>K(e),y)}const Z=r==="invalid"?0:r==="checking"?Math.max(0,v-A):v,B=r==="invalid"?100:r==="checking"?Math.min(100,v+A):v,D={"--validation-inline-wick-left":`${Z}%`,"--validation-inline-wick-right":`${B}%`,backgroundColor:"var(--error, #ea001d)"},G=r==="invalid"?{color:"var(--error, #ea001d)"}:void 0;return i.jsxs("div",{className:q,children:[i.jsx("style",{children:`
        @property --validation-inline-wick-left {
          syntax: '<percentage>';
          inherits: false;
          initial-value: 50%;
        }
        @property --validation-inline-wick-right {
          syntax: '<percentage>';
          inherits: false;
          initial-value: 50%;
        }
        .ns-validation-inline-wick {
          transition:
            --validation-inline-wick-left 480ms ${T},
            --validation-inline-wick-right 480ms ${T},
            opacity 480ms ease;
          opacity: 1;
          mask-image: linear-gradient(
            to right,
            transparent 0%, transparent var(--validation-inline-wick-left),
            black var(--validation-inline-wick-left), black var(--validation-inline-wick-right),
            transparent var(--validation-inline-wick-right), transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%, transparent var(--validation-inline-wick-left),
            black var(--validation-inline-wick-left), black var(--validation-inline-wick-right),
            transparent var(--validation-inline-wick-right), transparent 100%
          );
        }
        .ns-validation-inline-wick[data-phase="checking"] {
          transition-duration: 1100ms;
          opacity: .6;
          animation: ns-litmus-pulse 900ms ease-in-out infinite;
        }
        .ns-validation-inline-wick[data-phase="invalid"] {
          transition-duration: 420ms;
          opacity: 1;
        }
        @keyframes ns-litmus-pulse {
          0%, 100% { opacity: .4; }
          50% { opacity: .72; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-validation-inline-wick {
            transition: none;
          }
          .ns-validation-inline-wick[data-phase="checking"] {
            animation: none;
            opacity: .6;
          }
        }
      `}),i.jsx("label",{htmlFor:W,className:"block font-mono text-[11px] uppercase tracking-wide text-ns-muted",children:n}),i.jsxs("div",{className:"group relative mt-1.5",children:[i.jsx("input",{ref:C,id:W,name:a,type:"text",placeholder:b,required:w,disabled:S,autoComplete:j,value:O,onChange:e=>V(e.target.value),"aria-invalid":r==="invalid","aria-describedby":L,className:"w-full bg-transparent px-0 py-2 text-sm text-foreground outline-none placeholder:text-ns-muted disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-ns-accent"}),i.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-border transition-colors group-hover:bg-foreground/25"}),i.jsx("div",{"aria-hidden":!0,"data-phase":r,className:"ns-validation-inline-wick pointer-events-none absolute inset-x-0 bottom-0 h-[2px]",style:D}),i.jsx("span",{ref:M,"aria-hidden":!0,className:"pointer-events-none absolute left-0 top-0 -z-10 whitespace-pre",style:{visibility:"hidden"}})]}),i.jsx("p",{id:L,"aria-live":"polite",className:"mt-1.5 min-h-[1em] font-mono text-xs text-ns-muted",style:G,children:_})]})}function Y(){return i.jsx("div",{className:"ns-stage",children:i.jsx(Q,{label:$?"Sample":"示例",name:$?"Sample":"示例",id:"a",placeholder:$?"Sample":"示例",validate:()=>{},required:!0,disabled:!0,autoComplete:"2026-11-15T09:00:00.000Z"})})}export{Y as default};
