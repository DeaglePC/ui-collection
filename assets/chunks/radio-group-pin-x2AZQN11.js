import{r as t,j as s}from"./client-C42KW-Vk.js";import{s as N}from"./stage-i18n-CrbE8SK_.js";const X="cubic-bezier(0.22, 1, 0.36, 1)",ae=65,ie=90,ce=160,le=220,a=10,de=3,pe=28;function ue(){const[R,i]=t.useState(!1);return t.useEffect(()=>{const d=window.matchMedia("(prefers-reduced-motion: reduce)");i(d.matches);const x=()=>i(d.matches);return d.addEventListener("change",x),()=>d.removeEventListener("change",x)},[]),R}function fe({label:R,options:i,value:d,defaultValue:x,onValueChange:C,name:Y,className:q=""}){const D=t.useId(),J=Y??D,S=d!==void 0,[K,V]=t.useState(()=>x??i[0]?.value??""),y=S?d:K,o=Math.max(0,i.findIndex(e=>e.value===y)),E=ue(),T=t.useRef(null),$=t.useRef([]),L=t.useRef(null),[l,Z]=t.useState([]),g=t.useCallback(()=>{const e=T.current;if(!e)return;const n=e.getBoundingClientRect().top,c=$.current.map(p=>{if(!p)return 0;const u=p.getBoundingClientRect();return u.top-n+u.height/2});Z(c)},[]);t.useLayoutEffect(()=>{g()},[g,i.length]),t.useEffect(()=>{const e=T.current;if(!e||typeof ResizeObserver>"u")return;const n=new ResizeObserver(()=>g());return n.observe(e),()=>n.disconnect()},[g]);const G=t.useCallback(e=>{S||V(e),e!==y&&C?.(e)},[S,y,C]),[j,_]=t.useState(o),f=t.useRef(null),v=t.useRef([]),[Q,k]=t.useState(()=>new Set);t.useLayoutEffect(()=>{const e=j;if(o===e)return;const n=L.current,c=l[e],p=l[o];let u=c!==void 0?c-a/2:void 0,O=a,z=a;if(n&&f.current){const r=getComputedStyle(n),I=parseFloat(r.top),h=parseFloat(r.height),w=parseFloat(r.width);!Number.isNaN(I)&&!Number.isNaN(h)&&!Number.isNaN(w)&&(u=I,O=h,z=w)}if(v.current.forEach(r=>window.clearTimeout(r)),v.current=[],f.current?.cancel(),f.current=null,k(new Set),E||!n||typeof n.animate!="function"||u===void 0||c===void 0||p===void 0){_(o);return}const te=p-a/2,ne=Math.min(c,p)-a/2,se=Math.abs(p-c)+a,W=Math.abs(o-e),M=Math.max(ie,W*ae),H=M+ce,re=M/H,F=n.animate([{top:`${u}px`,height:`${O}px`,width:`${z}px`,offset:0,easing:X},{top:`${ne}px`,height:`${se}px`,width:`${de}px`,offset:re,easing:X},{top:`${te}px`,height:`${a}px`,width:`${a}px`,offset:1}],{duration:H,fill:"forwards"});f.current=F,F.onfinish=()=>{_(o)};const P=o>e?1:-1;for(let r=e+P;r!==o;r+=P){const h=Math.abs(r-e)/W*M,w=window.setTimeout(()=>{k(m=>new Set(m).add(r))},h),oe=window.setTimeout(()=>{k(m=>{if(!m.has(r))return m;const B=new Set(m);return B.delete(r),B})},h+le);v.current.push(w,oe)}},[o,E,l,j]),t.useEffect(()=>()=>{v.current.forEach(e=>window.clearTimeout(e)),f.current?.cancel()},[]);const b=l.length===i.length&&i.length>0,A=b?l[0]:0,U=b?l[l.length-1]-A:0,ee=(l[j]??0)-a/2;return s.jsxs("div",{className:`ns-pt-wrap ${q}`,children:[s.jsxs("div",{ref:T,role:"radiogroup","aria-label":R,"data-reduced":E||void 0,className:"ns-pt-group",style:{"--pt-rail-col":`${pe}px`},children:[i.length>1&&s.jsx("div",{"aria-hidden":"true",className:"ns-pt-rail",style:{top:A,height:Math.max(0,U),opacity:b?1:0}}),i.map((e,n)=>s.jsxs("label",{ref:c=>{$.current[n]=c},className:"ns-pt-row",children:[s.jsx("input",{type:"radio",className:"ns-pt-input",name:J,value:e.value,checked:n===o,onChange:()=>G(e.value)}),s.jsxs("span",{className:"ns-pt-visual",children:[s.jsx("span",{className:"ns-pt-rail-col",children:s.jsx("span",{className:"ns-pt-notch","data-ticking":Q.has(n)||void 0})}),s.jsxs("span",{className:"ns-pt-text",children:[s.jsx("span",{className:"ns-pt-label-text","data-checked":n===o||void 0,children:e.label}),e.description&&s.jsx("span",{className:"ns-pt-desc",children:e.description})]})]})]},e.value)),s.jsx("div",{ref:L,"aria-hidden":"true",className:"ns-pt-pin",style:{top:ee,height:a,width:a,opacity:b?1:0}})]}),s.jsx("style",{children:`
        .ns-pt-wrap {
          display: block;
        }
        .ns-pt-group {
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .ns-pt-rail {
          position: absolute;
          left: calc(var(--pt-rail-col) / 2 - 0.5px);
          width: 1px;
          background: var(--border);
          pointer-events: none;
        }
        .ns-pt-row {
          position: relative;
          display: block;
          min-height: 44px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .ns-pt-input {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
          outline: none;
        }
        .ns-pt-visual {
          display: flex;
          align-items: center;
          gap: 4px;
          min-height: 44px;
          padding: 6px 12px 6px 0;
          border-radius: 8px;
          transition: background-color 140ms ease;
        }
        .ns-pt-row:hover .ns-pt-visual {
          background: color-mix(in oklab, var(--foreground) 4%, transparent);
        }
        .ns-pt-input:focus-visible + .ns-pt-visual {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }
        .ns-pt-rail-col {
          flex: 0 0 var(--pt-rail-col);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ns-pt-notch {
          width: 10px;
          height: 10px;
          border-radius: 3px;
          border: 1px solid var(--border);
          box-sizing: border-box;
          transform: scale(1);
          transition: transform 160ms ease, border-color 160ms ease;
        }
        .ns-pt-notch[data-ticking] {
          border-color: var(--foreground);
          transform: scale(1.35);
        }
        .ns-pt-text {
          display: flex;
          flex-direction: column;
          gap: 1px;
          min-width: 0;
        }
        .ns-pt-label-text {
          font-size: 0.875rem;
          color: var(--ns-muted);
          transition: color 160ms ease;
        }
        .ns-pt-label-text[data-checked] {
          color: var(--foreground);
          font-weight: 500;
        }
        .ns-pt-desc {
          font-size: 0.75rem;
          color: var(--ns-muted);
        }
        .ns-pt-pin {
          /* left sits at the rail column's center and stays there via a
             permanent translateX(-50%) — width is animated (dot <-> thin
             traveling pill) straight through JS/WAAPI inline styles, so
             centering can't be a fixed calc() against a constant width. */
          position: absolute;
          left: calc(var(--pt-rail-col) / 2);
          transform: translateX(-50%);
          border-radius: 9999px;
          background: var(--foreground);
          pointer-events: none;
        }

        .ns-pt-group[data-reduced] .ns-pt-notch,
        .ns-pt-group[data-reduced] .ns-pt-label-text {
          transition: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .ns-pt-notch,
          .ns-pt-label-text,
          .ns-pt-visual {
            transition: none;
          }
        }
      `})]})}function xe(){return s.jsx("div",{className:"ns-stage",children:s.jsx(fe,{label:N?"Sample":"示例",options:[{value:"a",label:N?"Sample":"示例"},{value:"b",label:N?"Second item":"第二项"}],name:N?"Sample":"示例"})})}export{xe as default};
