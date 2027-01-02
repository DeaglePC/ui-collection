import{r as t,j as o}from"./client-C42KW-Vk.js";import{s as g}from"./stage-i18n-CrbE8SK_.js";const K=140,U=380,X=90,Z=170,E=30,J={sm:26,md:34,lg:42};function v(l,i){return Number.isFinite(l)?Math.min(i,Math.max(0,Math.round(l))):0}function O(l){const i=Math.sin(l*12.9898+4.1414)*43758.5453,r=i-Math.floor(i);return{rotate:(r-.5)*5,rx:3.2+r*1.8}}function Q(){const[l,i]=t.useState(!1);return t.useEffect(()=>{const r=window.matchMedia("(prefers-reduced-motion: reduce)");i(r.matches);const u=()=>i(r.matches);return r.addEventListener("change",u),()=>r.removeEventListener("change",u)},[]),l}function V({label:l,max:i=5,value:r,defaultValue:u=0,onValueChange:b,levelNames:R,size:j="md",className:N=""}){const c=Math.max(1,Math.floor(i)),h=r!==void 0,[I,F]=t.useState(()=>v(u,c)),n=v(h?r:I,c),x=Q(),k=t.useRef(n),[_,A]=t.useState(0),[z,M]=t.useState(new Map),[y,m]=t.useState(null),w=t.useRef([]),C=t.useId();t.useLayoutEffect(()=>{const e=k.current;if(n!==e){if(x)M(new Map);else{const s=new Map;if(n>e)for(let a=e;a<n;a++)s.set(a,{kind:"press",delay:(a-e)*E});else for(let a=n;a<e;a++)s.set(a,{kind:"drain",delay:(e-1-a)*E});M(s),A(a=>a+1)}k.current=n}},[n,x]);const $=t.useCallback(e=>{const s=v(e,c);h||F(s),s!==n&&b?.(s)},[c,h,n,b]),D=e=>{let s=null;if(e.key==="ArrowRight"||e.key==="ArrowUp")s=Math.min(c,Math.max(1,n+1));else if(e.key==="ArrowLeft"||e.key==="ArrowDown")s=Math.max(1,n-1);else if(e.key==="Home")s=1;else if(e.key==="End")s=c;else return;e.preventDefault(),$(s),w.current[s-1]?.focus()},P=t.useMemo(()=>Array.from({length:c},(e,s)=>s),[c]);return o.jsxs("div",{role:"radiogroup","aria-label":l,onKeyDown:D,"data-reduced":x||void 0,className:`ns-cp-group ${N}`,style:{"--cp-size":`${J[j]}px`},children:[P.map(e=>{const s=e<n,a=y!==null?e<=y:s,B=y!==null&&a!==s,G=e===n-1,f=z.get(e),p=O(e),S=e+1,L=R?.[e],T=`${S}${g?" of ":" / "}${c}${L?` - ${L}`:""}`,H=n===0?e===0:e===n-1,q=f?.kind==="drain"?Z:X;return o.jsxs("button",{ref:d=>{w.current[e]=d},type:"button",role:"radio","aria-checked":G,"aria-label":T,id:`${C}-${e}`,tabIndex:H?0:-1,"data-transition":f?.kind,className:"ns-cp-seal",style:{"--cp-delay":`${f?.delay??0}ms`,"--cp-fill-ms":`${q}ms`},onClick:()=>$(S),onMouseEnter:()=>m(e),onMouseLeave:()=>m(d=>d===e?null:d),onFocus:()=>m(e),onBlur:()=>m(d=>d===e?null:d),children:[o.jsxs("svg",{viewBox:"0 0 32 32","aria-hidden":"true",focusable:"false",className:"ns-cp-glyph",style:{transform:`rotate(${p.rotate.toFixed(2)}deg)`},children:[o.jsx("rect",{x:3,y:3,width:26,height:26,rx:p.rx,className:"ns-cp-base","data-filled":s||void 0,"data-preview":B||void 0}),o.jsx("path",{d:`M 6 ${(6+p.rx).toFixed(1)} L 6 6 L ${(6+p.rx).toFixed(1)} 6`,className:"ns-cp-edge-hi","data-filled":s||void 0}),o.jsx("path",{d:`M ${(26-p.rx).toFixed(1)} 26 L 26 26 L 26 ${(26-p.rx).toFixed(1)}`,className:"ns-cp-edge-lo","data-filled":s||void 0})]}),f?.kind==="press"&&o.jsx("span",{className:"ns-cp-ring","aria-hidden":"true"},`ring-${_}-${e}`)]},e)}),o.jsx("style",{children:`
        .ns-cp-group {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .ns-cp-seal {
          position: relative;
          width: var(--cp-size, 34px);
          height: var(--cp-size, 34px);
          padding: 0;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: inherit;
          cursor: pointer;
          display: grid;
          place-items: center;
          outline: none;
          -webkit-tap-highlight-color: transparent;
        }
        .ns-cp-seal:hover {
          background: color-mix(in oklab, var(--foreground) 4%, transparent);
        }
        .ns-cp-seal:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }
        .ns-cp-glyph {
          width: 68%;
          height: 68%;
          overflow: visible;
        }
        .ns-cp-base {
          /* fill is always --foreground; only fill-opacity animates. a
             color <-> "none" transition is a discrete 50% flip in every
             engine, not an interpolation — fill-opacity is a plain number
             and always interpolates smoothly. */
          fill: var(--foreground);
          fill-opacity: 0;
          stroke: var(--ns-muted);
          stroke-width: 1.5px;
          transition:
            fill-opacity var(--cp-fill-ms, 140ms) ease var(--cp-delay, 0ms),
            stroke 140ms ease var(--cp-delay, 0ms),
            stroke-dasharray 120ms ease;
        }
        .ns-cp-base[data-filled] {
          fill-opacity: 1;
          stroke-opacity: 0.4;
        }
        .ns-cp-base[data-preview] {
          stroke-dasharray: 3 2.5;
          stroke: color-mix(in oklab, var(--foreground) 55%, var(--ns-muted));
        }
        .ns-cp-edge-hi,
        .ns-cp-edge-lo {
          fill: none;
          stroke-width: 1px;
          opacity: 0;
          transition: opacity var(--cp-fill-ms, 140ms) ease var(--cp-delay, 0ms);
        }
        .ns-cp-edge-hi[data-filled],
        .ns-cp-edge-lo[data-filled] {
          opacity: 1;
        }
        .ns-cp-edge-hi {
          stroke: color-mix(in oklab, var(--background) 45%, transparent);
        }
        .ns-cp-edge-lo {
          stroke: var(--border);
        }

        .ns-cp-seal[data-transition="press"] {
          animation: ns-cp-press ${K}ms cubic-bezier(0.16, 1, 0.3, 1) both;
          animation-delay: var(--cp-delay, 0ms);
        }

        .ns-cp-ring {
          position: absolute;
          inset: 2px;
          border-radius: 6px;
          border: 1px solid var(--border);
          pointer-events: none;
          opacity: 0.9;
          transform: scale(0.85);
          animation: ns-cp-ring ${U}ms ease-out both;
          animation-delay: var(--cp-delay, 0ms);
        }

        @keyframes ns-cp-press {
          from { transform: scale(1.15); }
          to { transform: scale(1); }
        }
        @keyframes ns-cp-ring {
          from { opacity: 0.9; transform: scale(0.9); }
          to { opacity: 0; transform: scale(1.6); }
        }

        .ns-cp-group[data-reduced] .ns-cp-base,
        .ns-cp-group[data-reduced] .ns-cp-edge-hi,
        .ns-cp-group[data-reduced] .ns-cp-edge-lo {
          transition: none;
        }
        .ns-cp-group[data-reduced] .ns-cp-seal[data-transition],
        .ns-cp-group[data-reduced] .ns-cp-ring {
          animation: none;
          display: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .ns-cp-base,
          .ns-cp-edge-hi,
          .ns-cp-edge-lo {
            transition: none;
          }
          .ns-cp-seal[data-transition],
          .ns-cp-ring {
            animation: none;
          }
        }
      `})]})}function ee(){return o.jsx("div",{className:"ns-stage",children:o.jsx(V,{label:g?"Sample":"示例",levelNames:[g?"Sample":"示例",g?"Second item":"第二项"]})})}export{ee as default};
