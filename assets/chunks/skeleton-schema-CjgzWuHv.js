import{r as o,j as e}from"./client-C42KW-Vk.js";import{s as i,a as $}from"./stage-i18n-CrbE8SK_.js";const C=2,O=350;function S(s,n){return typeof s=="object"&&s!==null&&Object.prototype.hasOwnProperty.call(s,n)}function A(s,n){let t=s;for(const a of n.split(".")){if(!S(t,a))return{present:!1,value:void 0};if(t=t[a],t===void 0)return{present:!1,value:void 0}}return{present:!0,value:t}}function w(s,n=""){const t=[];for(const a of s){const l=n?`${n}.${a.key}`:a.key;t.push(l),a.kind==="object"&&a.fields&&t.push(...w(a.fields,l))}return t}function T(s,n){return s==="null"?e.jsx("span",{className:"italic",children:"null"}):s==="boolean"?n?"true":"false":s==="number"?typeof n=="number"?n.toLocaleString($):String(n??""):typeof n=="string"?n:String(n??"")}function N({kind:s,present:n,value:t}){return e.jsxs("span",{className:`ns-slip-value-wrap ns-slip-${s}`,"data-state":n?"set":"pending",children:[e.jsx("span",{className:"ns-slip-edge ns-slip-edge-dashed","aria-hidden":"true"}),e.jsx("span",{className:"ns-slip-edge ns-slip-edge-solid","aria-hidden":"true"}),e.jsx("span",{className:"ns-slip-tick","aria-hidden":"true"}),e.jsx("span",{className:"ns-slip-value",children:n?T(s,t):""})]})}function b({present:s,children:n}){return e.jsxs("div",{className:"ns-slip-container","data-state":s?"set":"pending",children:[e.jsx("span",{className:"ns-slip-edge ns-slip-edge-dashed","aria-hidden":"true"}),e.jsx("span",{className:"ns-slip-edge ns-slip-edge-solid","aria-hidden":"true"}),e.jsx("span",{className:"ns-slip-tick","aria-hidden":"true"}),e.jsx("dl",{className:"ns-slip-dl",children:n})]})}function j(s,n,t,a){const l=S(n,s.key),u=l?n[s.key]:void 0,p=`${a}.${s.key}`,h={paddingLeft:t*16};if(s.kind==="object"){const c=s.fields??[];return e.jsxs("div",{className:"ns-slip-row",style:h,children:[e.jsx("dt",{className:"ns-slip-key",children:s.key}),e.jsx("dd",{children:e.jsx(b,{present:l,children:c.map(k=>j(k,u,t+1,p))})})]},p)}if(s.kind==="array"){const c=l&&Array.isArray(u)?u:[],k=c.length+C,v=Array.isArray(s.item)?s.item:void 0,m=typeof s.item=="string"?s.item:"string";return e.jsxs("div",{className:"ns-slip-row",style:h,children:[e.jsx("dt",{className:"ns-slip-key",children:s.key}),e.jsx("dd",{children:e.jsx(b,{present:l,children:Array.from({length:k},(f,r)=>{const x=r<c.length,y=x?c[r]:void 0,g=`${p}.${r}`;return v?e.jsxs("div",{className:"ns-slip-row",style:{paddingLeft:(t+1)*16},children:[e.jsxs("dt",{className:"ns-slip-index",children:["[",r,"]"]}),e.jsx("dd",{children:e.jsx(b,{present:x,children:v.map(d=>j(d,y,t+2,g))})})]},g):e.jsxs("div",{className:"ns-slip-row",style:{paddingLeft:(t+1)*16},children:[e.jsxs("dt",{className:"ns-slip-index",children:["[",r,"]"]}),e.jsx("dd",{children:e.jsx(N,{kind:m,present:x,value:y})})]},g)})})})]},p)}return e.jsxs("div",{className:"ns-slip-row",style:h,children:[e.jsx("dt",{className:"ns-slip-key",children:s.key}),e.jsx("dd",{children:e.jsx(N,{kind:s.kind,present:l,value:u})})]},p)}async function E(s){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(s),!0}catch{}try{const n=document.createElement("textarea");n.value=s,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.focus(),n.select();const t=document.execCommand("copy");return document.body.removeChild(n),t}catch{return!1}}const L=`
.ns-skeleton-schema dt,.ns-skeleton-schema dd,.ns-skeleton-schema dl{margin:0;padding:0}
.ns-skeleton-schema .ns-slip-dl{display:flex;flex-direction:column;gap:8px}
.ns-skeleton-schema .ns-slip-row{display:flex;align-items:flex-start;gap:12px}
.ns-skeleton-schema .ns-slip-row > dd{flex:1;min-width:0;display:flex}
.ns-skeleton-schema .ns-slip-key,.ns-skeleton-schema .ns-slip-index{
  flex:0 0 auto;min-width:64px;padding-top:3px;
  font-family:var(--font-mono);font-size:11.5px;line-height:18px;color:var(--ns-muted);white-space:nowrap;
}
.ns-skeleton-schema .ns-slip-index{opacity:.75;min-width:32px}

.ns-skeleton-schema .ns-slip-container{position:relative;display:block;flex:1;padding:8px;border-radius:12px}
.ns-skeleton-schema .ns-slip-container > .ns-slip-dl{position:relative}

.ns-skeleton-schema .ns-slip-value-wrap{
  position:relative;display:inline-flex;align-items:center;box-sizing:border-box;
  min-height:22px;padding:2px 7px;border-radius:6px;
}
.ns-skeleton-schema .ns-slip-string{display:flex;width:100%}
.ns-skeleton-schema .ns-slip-number{min-width:3.5ch;justify-content:flex-end;font-family:var(--font-mono);font-variant-numeric:tabular-nums}
.ns-skeleton-schema .ns-slip-boolean{width:5ch;font-family:var(--font-mono)}
.ns-skeleton-schema .ns-slip-null{width:4ch;font-family:var(--font-mono)}

.ns-skeleton-schema .ns-slip-edge{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
.ns-skeleton-schema .ns-slip-edge-dashed{border:1px dashed var(--border);opacity:1}
.ns-skeleton-schema .ns-slip-edge-solid{border:1px solid var(--border);opacity:0}
.ns-skeleton-schema [data-state="set"] > .ns-slip-edge-dashed{opacity:0}
.ns-skeleton-schema [data-state="set"] > .ns-slip-edge-solid{opacity:1}
.ns-skeleton-schema [data-state="set"] > .ns-slip-tick{background:var(--foreground)}
.ns-skeleton-schema [data-state="set"] > .ns-slip-value{opacity:1;transform:translateY(0)}

.ns-skeleton-schema .ns-slip-tick{
  position:absolute;top:-1px;left:-1px;width:4px;height:4px;background:var(--ns-muted);
}
.ns-skeleton-schema .ns-slip-value{position:relative;font-size:12.5px;color:var(--foreground);opacity:0;transform:translateY(3px)}

/* the fill transitions only arm once mounted-live, so pre-filled content
   (a value that arrived complete on first render) never plays a cascade it
   didn't earn */
.ns-skeleton-schema.ns-slip-live .ns-slip-edge{transition:opacity 150ms cubic-bezier(.16,1,.3,1)}
.ns-skeleton-schema.ns-slip-live .ns-slip-tick{transition:background-color 200ms ease-out}
.ns-skeleton-schema.ns-slip-live .ns-slip-value{transition:transform 320ms cubic-bezier(.34,1.56,.64,1),opacity 200ms ease-out}

.ns-skeleton-schema .ns-slip-copy{outline:none}
.ns-skeleton-schema .ns-slip-copy:focus-visible{outline:2px solid var(--ns-accent);outline-offset:2px}

@media (prefers-reduced-motion: reduce){
  .ns-skeleton-schema .ns-slip-edge,.ns-skeleton-schema .ns-slip-tick,.ns-skeleton-schema .ns-slip-value{transition:none !important}
}
`;function z({schema:s,value:n,streaming:t=!1,label:a=i?"Structured output":"结构化输出",className:l=""}){const[u,p]=o.useState(!1),[h,c]=o.useState(!1),[k,v]=o.useState(""),m=o.useRef(void 0),f=o.useRef(void 0);o.useEffect(()=>{const d=requestAnimationFrame(()=>p(!0));return()=>cancelAnimationFrame(d)},[]);const r=o.useMemo(()=>w(s),[s]),x=o.useMemo(()=>r.filter(d=>A(n,d).present).length,[r,n]),y=r.length;o.useEffect(()=>(f.current&&clearTimeout(f.current),f.current=setTimeout(()=>{v(`${x} of ${y} field${y===1?"":"s"} complete`)},O),()=>{f.current&&clearTimeout(f.current)}),[x,y]),o.useEffect(()=>()=>{m.current&&clearTimeout(m.current)},[]);const g=async()=>{await E(JSON.stringify(n??{},null,2))&&(c(!0),m.current&&clearTimeout(m.current),m.current=setTimeout(()=>c(!1),1500))};return e.jsxs("div",{role:"region","aria-busy":t,"aria-label":a,className:`ns-skeleton-schema ${u?"ns-slip-live":""} ${l}`,children:[e.jsx("style",{children:L}),e.jsxs("div",{className:"mb-3 flex items-center justify-between gap-3",children:[e.jsx("span",{className:"font-mono text-[11px] uppercase tracking-[0.14em] text-ns-muted",children:a}),e.jsx("button",{type:"button",className:"ns-slip-copy rounded-sm border border-border px-2 py-1 font-mono text-[11px] text-ns-muted transition-colors duration-150 hover:text-foreground",onClick:g,"aria-label":h?`${i?"":"已将 "}${a}${i?" copied to clipboard":" 复制到剪贴板"}`:`${i?"Copy ":"将 "}${a}${i?" as JSON":" 复制为 JSON"}`,children:h?i?"Copied":"已复制":i?"Copy JSON":"复制 JSON"})]}),e.jsx("dl",{className:"ns-slip-dl",children:s.map(d=>j(d,n,0,"root"))}),e.jsx("p",{"aria-live":"polite",className:"sr-only",children:k})]})}function _(){return e.jsx("div",{className:"ns-stage",children:e.jsx(z,{schema:[{key:"a",kind:"string",fields:[{id:"a",label:i?"Sample":"示例"},{id:"a",label:i?"Sample":"示例"}],item:[{id:"a",label:i?"Sample":"示例"},{id:"a",label:i?"Sample":"示例"}]},{key:"b",kind:"string",fields:[{id:"a",label:i?"Sample":"示例"},{id:"a",label:i?"Sample":"示例"}],item:[{id:"a",label:i?"Sample":"示例"},{id:"a",label:i?"Sample":"示例"}]}],value:{a:i?"Sample":"示例"}})})}export{_ as default};
