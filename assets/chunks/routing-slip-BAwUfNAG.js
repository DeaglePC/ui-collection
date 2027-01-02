import{r,j as e}from"./client-C42KW-Vk.js";import{s as n,a as G}from"./stage-i18n-CrbE8SK_.js";const R=260;function J(s){return typeof s=="number"?s:s.getTime()}function K(s){const a=s.trim().split(/\s+/).filter(Boolean);return a.length===0?"?":a.length===1?a[0].slice(0,2).toUpperCase():(a[0][0]+a[a.length-1][0]).toUpperCase()}function V(){const[s,a]=r.useState(!1);return r.useEffect(()=>{const u=window.matchMedia("(prefers-reduced-motion: reduce)");a(u.matches);const d=()=>a(u.matches);return u.addEventListener("change",d),()=>u.removeEventListener("change",d)},[]),s}function Y({ts:s}){const a=new Date(s).toLocaleTimeString(G,{hour:"numeric",minute:"2-digit",second:"2-digit"});return e.jsx("span",{suppressHydrationWarning:!0,children:a})}function Z({approvers:s,initialSignatures:a,quorum:u,currentApproverId:d,docLabel:N=n?"Routing slip":"传阅单",onSign:O,onPublish:z,className:A=""}){const k=r.useId().replace(/:/g,""),D=`rs-caption-${k}`,S=`rs-reason-${k}`,q=V(),[h,H]=r.useState(()=>(a??[]).map(t=>({approverId:t.approverId,at:J(t.at)}))),[c,L]=r.useState(!1),[X,M]=r.useState(null),[Q,$]=r.useState(""),j=r.useRef(void 0),P=r.useRef(h.length),T=r.useRef(!1);r.useEffect(()=>()=>clearTimeout(j.current),[]);const w=r.useMemo(()=>{const t=s.length||1;return Math.min(t,Math.max(1,u??t))},[u,s.length]),m=r.useMemo(()=>{const t=new Map;for(const o of h)t.set(o.approverId,o.at);return t},[h]),U=r.useMemo(()=>{const t=new Array(s.length).fill(!1);for(let o=0;o<s.length;o++){const x=m.get(s[o].id);if(x!==void 0)for(let i=0;i<o;i++){const v=m.get(s[i].id);if(v===void 0||v>x){t[o]=!0;break}}}return t},[s,m]),y=r.useMemo(()=>s.findIndex(t=>!m.has(t.id)),[s,m]),p=y>=0?s[y]:null,l=h.length,f=l>=w,g=s.length;r.useEffect(()=>{if(l>P.current){const t=p?`${l} of ${g} signed; waiting on ${p.role}.`:`${l} of ${g} signed; all signed.`;$(f?`${t}${n?" Publish unlocked.":" 现在可以发布。"}`:t)}P.current=l},[l,g,p,f]),r.useEffect(()=>{c&&!T.current&&$(n?"Published.":"已发布。"),T.current=c},[c]);function W(){if(!d||c||m.has(d))return;const t=Date.now();H(o=>[...o,{approverId:d,at:t}]),O?.(d,t),q||(M(d),clearTimeout(j.current),j.current=setTimeout(()=>M(null),R))}function B(){c||!f||(L(!0),z?.())}const I=Math.max(0,w-l);let b;c?b="Published.":f?b=n?"Quorum met — ready to publish.":"已达到所需人数，可以发布。":p?b=`Publish disabled — needs ${I} more signature${I===1?"":"s"}, waiting on ${p.role}.`:b="Publish disabled — awaiting signatures.";const C=!f||c;return e.jsxs("div",{className:`w-full max-w-xl rounded-md border border-border bg-background ${A}`,children:[e.jsx("style",{children:ee}),e.jsx("span",{role:"status","aria-live":"polite","aria-atomic":"true",className:"sr-only",children:Q}),e.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-border px-4 py-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"truncate text-sm font-medium text-foreground",children:N}),e.jsxs("p",{className:"font-mono text-[11px] text-ns-muted",children:[n?"Quorum ":"法定人数 ",w,n?" of ":" 共 ",g]})]}),e.jsxs("p",{className:"shrink-0 font-mono text-xs tabular-nums text-ns-muted",children:[l,n?" of ":" 共 ",g,n?" signed":" 已签名"]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse text-sm",children:[e.jsxs("caption",{id:D,className:"sr-only",children:[n?"Approver routing slip for ":"审批人传阅单 ",N,n?", in routed order":"，按传阅顺序"]}),e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-border",children:[e.jsx("th",{scope:"col",className:"px-4 py-2 text-left font-mono text-[10px] uppercase tracking-wide text-ns-muted",children:n?"Approver":"审批人"}),e.jsx("th",{scope:"col",className:"px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wide text-ns-muted",children:n?"Role":"角色"}),e.jsx("th",{scope:"col",className:"px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wide text-ns-muted",children:n?"Status":"状态"}),e.jsx("th",{scope:"col",className:"px-4 py-2 text-right font-mono text-[10px] uppercase tracking-wide text-ns-muted",children:n?"Time":"时间"})]})}),e.jsx("tbody",{children:s.map((t,o)=>{const x=m.get(t.id),i=x!==void 0,v=!i&&o===y,E=i&&U[o],_=t.id===d&&!i&&!c,F=X===t.id;return e.jsxs("tr",{className:"border-b border-border last:border-b-0",children:[e.jsxs("td",{className:"px-4 py-3 align-top",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{className:"text-foreground",children:t.name}),e.jsx("span",{"aria-hidden":"true",className:"ns-rs-box","data-signed":i||void 0,"data-out-of-turn":E||void 0,"data-arriving":F||void 0,children:i?K(t.name):null})]}),E&&e.jsx("p",{"data-slip-out-of-turn":!0,className:"mt-1 font-mono text-[10px] uppercase tracking-wide text-ns-muted",children:n?"out of turn":"顺序有误"})]}),e.jsx("td",{className:"px-3 py-3 align-top text-ns-muted",children:t.role}),e.jsx("td",{className:"px-3 py-3 align-top",children:i?e.jsx("span",{className:"font-mono text-xs text-foreground",children:n?"Signed":"已签名"}):_?e.jsxs("button",{type:"button","data-slip-sign":!0,onClick:W,className:"ns-rs-btn",children:[n?"Sign as ":"签署身份 ",t.name]}):v?e.jsx("span",{className:"ns-rs-now",children:n?"Now":"现在"}):e.jsx("span",{className:"font-mono text-xs text-ns-muted",children:n?"Awaiting":"等待中"})}),e.jsx("td",{className:"px-4 py-3 align-top text-right",children:i?e.jsx("time",{dateTime:new Date(x).toISOString(),suppressHydrationWarning:!0,className:"font-mono text-xs tabular-nums text-ns-muted",children:e.jsx(Y,{ts:x})}):e.jsx("span",{"aria-hidden":"true",className:"font-mono text-xs text-ns-muted",children:"—"})})]},t.id)})})]})}),e.jsxs("div",{className:"border-t border-border px-4 py-3",children:[e.jsx("button",{type:"button","data-slip-publish":!0,"aria-disabled":C,"aria-describedby":S,"data-disabled":C||void 0,onClick:B,className:"ns-rs-btn w-full py-2 text-xs uppercase tracking-wide",children:c?n?"Published":"已发布":n?"Publish":"发布"}),e.jsx("p",{id:S,className:"mt-2 font-mono text-[11px] text-ns-muted",children:b})]})]})}const ee=`
.ns-rs-box{
  position: relative;
  display: inline-flex;
  min-width: 42px;
  height: 26px;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  border: 1px dashed var(--border);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--foreground);
  transform-origin: center;
}
.ns-rs-box[data-signed]{
  border-style: solid;
  border-color: var(--foreground);
  transform: rotate(3deg);
}
.ns-rs-box[data-out-of-turn]{
  transform: rotate(2deg) skewX(8deg);
}
.ns-rs-box[data-arriving]{
  animation: ns-rs-chop-in ${R}ms cubic-bezier(0.16,1,0.3,1) both;
}
.ns-rs-box[data-arriving][data-out-of-turn]{
  animation-name: ns-rs-chop-in-skew;
}
@keyframes ns-rs-chop-in{
  from{ transform: scale(1.15) rotate(0deg); opacity: 0.45; }
  to{ transform: scale(1) rotate(3deg); opacity: 1; }
}
@keyframes ns-rs-chop-in-skew{
  from{ transform: scale(1.15) rotate(0deg) skewX(0deg); opacity: 0.45; }
  to{ transform: scale(1) rotate(2deg) skewX(8deg); opacity: 1; }
}

.ns-rs-now{
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--foreground);
  padding-bottom: 3px;
  background-image: repeating-linear-gradient(90deg, var(--foreground) 0 5px, transparent 5px 10px);
  background-position: 0 100%;
  background-repeat: repeat-x;
  background-size: 20px 1px;
  animation: ns-rs-crawl 900ms linear infinite;
}
@keyframes ns-rs-crawl{
  to{ background-position: -20px 100%; }
}

.ns-rs-btn{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 4px 10px;
  cursor: pointer;
  transition: background-color 150ms ease-out, border-color 150ms ease-out;
}
.ns-rs-btn:hover{
  border-color: var(--ns-accent);
  background: color-mix(in srgb, var(--ns-accent) 10%, var(--background));
}
.ns-rs-btn:active{
  background: color-mix(in srgb, var(--ns-accent) 18%, var(--background));
}
.ns-rs-btn:focus-visible{
  outline: 2px solid var(--ns-accent);
  outline-offset: 2px;
}
.ns-rs-btn[data-disabled="true"]{
  color: var(--ns-muted);
  cursor: not-allowed;
}
.ns-rs-btn[data-disabled="true"]:hover,
.ns-rs-btn[data-disabled="true"]:active{
  border-color: var(--border);
  background: var(--background);
}
.ns-rs-btn[data-disabled="true"]:focus-visible{
  outline: 2px solid var(--foreground);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce){
  .ns-rs-box[data-arriving]{ animation: none; }
  .ns-rs-now{ animation: none; }
  .ns-rs-btn{ transition: none; }
}
`;function se(){return e.jsx("div",{className:"ns-stage",children:e.jsx(Z,{approvers:[{id:"a",name:n?"Sample":"示例",role:n?"Sample":"示例"},{id:"b",name:n?"Second item":"第二项",role:n?"Second item":"第二项"}],initialSignatures:[{approverId:n?"Sample":"示例",at:42},{approverId:n?"Second item":"第二项",at:18}],quorum:42,currentApproverId:n?"Sample":"示例",onSign:()=>{},onPublish:()=>{}})})}export{se as default};
