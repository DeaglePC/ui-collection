import{r as s,j as e}from"./client-C42KW-Vk.js";import{s as a}from"./stage-i18n-CrbE8SK_.js";const R=1.15,U=30,Y=10,me=Array.from({length:U},(n,r)=>String(r%10)),ee=400,ue=40,pe="cubic-bezier(0.65, 0, 0.35, 1)",F=140,K=120,Q=180,xe="cubic-bezier(0.16, 1, 0.3, 1)",he=90,ge=[a?"JAN":"1月",a?"FEB":"2月",a?"MAR":"3月",a?"APR":"4月",a?"MAY":"5月",a?"JUN":"6月",a?"JUL":"7月",a?"AUG":"8月",a?"SEP":"9月",a?"OCT":"10月",a?"NOV":"11月",a?"DEC":"12月"];function z(n){return Math.round(Math.max(0,n)*100)}function f(n){return`$${(n/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}`}function $(n,r){if(r>=0){const o=Math.floor(n/100);return Math.floor(o/10**r)%10}const t=n%100;return r===-1?Math.floor(t/10)%10:t%10}function ve(n){return`${String(n.getDate()).padStart(2,"0")} ${ge[n.getMonth()]} ${String(n.getFullYear()).slice(-2)}`}function T(n,r){return r.map(t=>{const o=Y+$(n,t);return{place:t,rest:o,play:o,final:o,delay:0}})}function X(n,r,t,o){const h=t.filter(d=>$(n,d)!==$(r,d)),k=h.length?Math.min(...h):0;return t.map(d=>{const S=$(n,d),l=$(r,d),C=Y+S,b=Y+l;let M=b;o==="asc"&&l<S&&(M=b+U/3),o==="desc"&&l>S&&(M=b-U/3);const i=h.includes(d)?ue*(d-k):0;return{place:d,rest:C,play:M,final:b,delay:i}})}function ye(){const[n,r]=s.useState(!1);return s.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)");r(t.matches);const o=()=>r(t.matches);return t.addEventListener("change",o),()=>t.removeEventListener("change",o)},[]),n}function Z({cols:n,armed:r}){return e.jsx("div",{"aria-hidden":"true",className:"ns-fr-wheel",children:n.map(t=>{const o=r?t.play:t.rest;return e.jsx("span",{className:"ns-fr-wcell",children:e.jsx("span",{className:"ns-fr-wtrack",style:{transform:`translateY(-${(o*R).toFixed(3)}em)`,transition:r?`transform ${ee}ms ${pe} ${t.delay}ms`:"none"},children:me.map((h,k)=>e.jsx("span",{className:"ns-fr-wdigit",children:h},k))})},t.place)})})}function we({creditsPurchased:n,balance:r,defaultBalance:t,amount:o,description:h,actionLabel:k=a?"Charge":"收费",onCommit:d,className:S=""}){const l=z(n),C=r!==void 0,[b,M]=s.useState(()=>Math.min(l,z(t??n))),i=Math.min(l,C?z(r):b),A=l-i,m=z(o),q=m>0&&m<=i,G=Math.max(4,String(Math.floor(l/100)).length),j=[...Array.from({length:G},(c,w)=>G-1-w),-1,-2],N=ye(),[ne,_]=s.useState(()=>T(i,j)),[re,L]=s.useState(()=>T(A,j)),[J,D]=s.useState(!1),W=s.useRef(i),P=s.useRef(void 0),g=s.useRef(void 0),H=s.useRef(!1);s.useLayoutEffect(()=>{const c=W.current;if(W.current=i,!H.current){H.current=!0;return}if(c===i)return;window.clearTimeout(P.current),g.current!==void 0&&cancelAnimationFrame(g.current);const w=l-c;if(N){_(T(i,j)),L(T(A,j)),D(!1);return}const u=X(c,i,j,"desc"),y=X(w,A,j,"asc");_(u),L(y),D(!1),g.current=requestAnimationFrame(()=>{g.current=requestAnimationFrame(()=>D(!0))});const B=Math.max(0,...u.map(p=>p.delay),...y.map(p=>p.delay));return P.current=window.setTimeout(()=>{_(p=>p.map(x=>({...x,rest:x.final,play:x.final,delay:0}))),L(p=>p.map(x=>({...x,rest:x.final,play:x.final,delay:0}))),D(!1)},B+ee+30),()=>{g.current!==void 0&&cancelAnimationFrame(g.current)}},[i]),s.useEffect(()=>()=>{window.clearTimeout(P.current),g.current!==void 0&&cancelAnimationFrame(g.current)},[]);const[v,te]=s.useState(null),[se,ae]=s.useState(0),[I,O]=s.useState("rest"),[oe,ie]=s.useState(""),V=s.useRef(0),E=s.useRef([]),ce=()=>{if(!q)return;const c=i-m;V.current+=1;const u={amountCents:m,date:ve(new Date),serial:String(V.current).padStart(6,"0")};te(u),ae(y=>y+1),C||M(c),d?.(m/100,c/100),ie(`Stamped — ${f(m)}. Balance ${f(c)} remaining, ${f(l-c)} spent to date, registers reconcile.`),E.current.forEach(y=>window.clearTimeout(y)),E.current=[],N||(O("down"),E.current.push(window.setTimeout(()=>O("up"),F+K)),E.current.push(window.setTimeout(()=>O("rest"),F+K+Q)))};s.useEffect(()=>()=>E.current.forEach(c=>window.clearTimeout(c)),[]);const le=I==="down"?"translateY(8px)":"translateY(0px)",fe=N||I==="rest"?"none":I==="down"?`transform ${F}ms ${xe}`:`transform ${Q}ms ease-in`,de=v?`Franking indicium: ${f(v.amountCents)}, stamped ${v.date}, serial ${v.serial}`:"";return e.jsxs("div",{className:`ns-fr-root ${S}`,"data-reduced":N||void 0,children:[e.jsxs("div",{className:"ns-fr-card",children:[e.jsxs("div",{className:"ns-fr-head",children:[e.jsx("span",{className:"ns-fr-kicker",children:a?"Invoice":"发票"}),h&&e.jsx("span",{className:"ns-fr-desc",children:h})]}),e.jsxs("div",{className:"ns-fr-amount-row",children:[e.jsx("span",{className:"ns-fr-amount",children:f(m)}),e.jsx("span",{className:"ns-fr-amount-label",children:a?"due":"到期"})]}),e.jsx("div",{className:"ns-fr-stampzone",children:v&&e.jsxs("svg",{role:"img","aria-label":de,viewBox:"0 0 168 76",className:"ns-fr-frank",style:{animationDelay:N?"0ms":`${F}ms`},children:[e.jsx("rect",{x:"1",y:"1",width:"166",height:"74",rx:"6",className:"ns-fr-frank-border"}),e.jsxs("g",{transform:"translate(38, 38)",className:"ns-fr-frank-rosette",children:[Array.from({length:12},(c,w)=>{const u=w*30*Math.PI/180,y=Math.cos(u)*9,B=Math.sin(u)*9,p=Math.cos(u)*15,x=Math.sin(u)*15;return e.jsx("line",{x1:y.toFixed(2),y1:B.toFixed(2),x2:p.toFixed(2),y2:x.toFixed(2),className:"ns-fr-frank-ray"},w)}),e.jsx("circle",{r:"16",className:"ns-fr-frank-ring"}),e.jsx("circle",{r:"2.5",className:"ns-fr-frank-hub"})]}),e.jsx("line",{x1:"70",y1:"8",x2:"70",y2:"68",className:"ns-fr-frank-div"}),e.jsx("text",{x:"80",y:"34",className:"ns-fr-frank-amt",children:f(v.amountCents)}),e.jsx("text",{x:"80",y:"49",className:"ns-fr-frank-date",children:v.date}),e.jsxs("text",{x:"80",y:"63",className:"ns-fr-frank-serial",children:["SER ",v.serial]})]},se)}),e.jsxs("button",{type:"button",className:"ns-fr-die","aria-label":`${k} ${f(m)}`,disabled:!q,onClick:ce,style:{transform:N?void 0:le,transition:fe},children:[e.jsx("span",{"aria-hidden":"true",className:"ns-fr-die-label",children:k}),e.jsx("span",{"aria-hidden":"true",className:"ns-fr-die-amt",children:f(m)})]})]}),e.jsxs("div",{className:"ns-fr-registers",children:[e.jsxs("div",{className:"ns-fr-register",children:[e.jsx("span",{className:"ns-fr-reg-caption",children:a?"Balance":"余额"}),e.jsx(Z,{cols:ne,armed:J}),e.jsx("span",{className:"ns-fr-reg-mirror",children:f(i)})]}),e.jsxs("div",{className:"ns-fr-register",children:[e.jsx("span",{className:"ns-fr-reg-caption",children:a?"Spent to date":"累计支出"}),e.jsx(Z,{cols:re,armed:J}),e.jsx("span",{className:"ns-fr-reg-mirror",children:f(A)})]})]}),e.jsxs("p",{className:"ns-fr-reconcile",children:[a?"registers reconcile: ":"账目核对 ",f(l)]}),e.jsx("div",{role:"status","aria-live":"polite","aria-atomic":"true",className:"sr-only",children:oe}),e.jsx("style",{children:`
        .ns-fr-root {
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 100%;
          max-width: 22rem;
          font-family: var(--font-sans);
          color: var(--foreground);
        }
        .ns-fr-card {
          position: relative;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--background);
          padding: 16px 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ns-fr-head {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ns-fr-kicker {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ns-muted);
        }
        .ns-fr-desc {
          font-size: 13px;
          color: var(--foreground);
        }
        .ns-fr-amount-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
        }
        .ns-fr-amount {
          font-family: var(--font-mono);
          font-size: 26px;
          font-weight: 500;
          font-variant-numeric: tabular-nums;
        }
        .ns-fr-amount-label {
          font-size: 12px;
          color: var(--ns-muted);
        }
        .ns-fr-stampzone {
          min-height: 78px;
          display: flex;
          align-items: center;
        }
        .ns-fr-frank {
          width: 100%;
          max-width: 220px;
          height: auto;
          overflow: visible;
          animation: ns-fr-press ${he}ms ease-out both;
        }
        .ns-fr-frank-border {
          fill: none;
          stroke: var(--border);
          stroke-width: 1.5px;
          stroke-dasharray: 3 2.5;
        }
        .ns-fr-frank-ray {
          stroke: var(--ns-muted);
          stroke-width: 1.2px;
        }
        .ns-fr-frank-ring {
          fill: none;
          stroke: var(--foreground);
          stroke-width: 1.4px;
        }
        .ns-fr-frank-hub {
          fill: var(--foreground);
        }
        .ns-fr-frank-div {
          stroke: var(--border);
          stroke-width: 1px;
        }
        .ns-fr-frank-amt {
          font-family: var(--font-mono);
          font-size: 15px;
          font-weight: 600;
          fill: var(--foreground);
        }
        .ns-fr-frank-date {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.06em;
          fill: var(--foreground);
        }
        .ns-fr-frank-serial {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.05em;
          fill: var(--ns-muted);
        }
        @keyframes ns-fr-press {
          0% { opacity: 0.35; }
          55% { opacity: 1; filter: brightness(1.25); }
          100% { opacity: 1; filter: brightness(1); }
        }

        .ns-fr-die {
          align-self: flex-start;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
          padding: 8px 14px;
          border: 1px solid var(--foreground);
          border-radius: 6px;
          background: var(--background);
          color: var(--foreground);
          cursor: pointer;
          outline: none;
          -webkit-tap-highlight-color: transparent;
        }
        .ns-fr-die:not(:disabled):hover {
          background: color-mix(in oklab, var(--foreground) 6%, transparent);
        }
        .ns-fr-die:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }
        .ns-fr-die:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .ns-fr-die-label {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ns-muted);
        }
        .ns-fr-die-amt {
          font-family: var(--font-mono);
          font-size: 14px;
          font-weight: 600;
        }

        .ns-fr-registers {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .ns-fr-register {
          display: flex;
          flex-direction: column;
          gap: 4px;
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 8px 10px;
        }
        .ns-fr-reg-caption {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ns-muted);
        }
        .ns-fr-wheel {
          display: flex;
          font-family: var(--font-mono);
          font-size: 15px;
          font-weight: 600;
          line-height: ${R};
        }
        .ns-fr-wcell {
          display: inline-block;
          width: 1ch;
          height: ${R}em;
          overflow: hidden;
        }
        .ns-fr-wtrack {
          display: flex;
          flex-direction: column;
          will-change: transform;
        }
        .ns-fr-wdigit {
          height: ${R}em;
          line-height: ${R}em;
          text-align: center;
        }
        .ns-fr-reg-mirror {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--ns-muted);
        }

        .ns-fr-reconcile {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.04em;
          color: var(--ns-muted);
          text-align: center;
        }

        .ns-fr-root[data-reduced] .ns-fr-frank {
          animation: none;
          opacity: 1;
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-fr-frank {
            animation: none;
            opacity: 1;
          }
        }
      `})]})}function je(){return e.jsx("div",{className:"ns-stage",children:e.jsx(we,{creditsPurchased:42,amount:42,description:a?"Sample paragraph text for previewing typography.":"这是一段用来预览排版的示例文字。",onCommit:()=>{}})})}export{je as default};
