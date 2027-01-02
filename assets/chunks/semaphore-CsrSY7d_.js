import{r as u,j as e}from"./client-C42KW-Vk.js";import{s as c}from"./stage-i18n-CrbE8SK_.js";import{c as H}from"./utils-nMyXSn7x.js";import{u as re}from"./use-reduced-motion-Di2stSNt.js";import{u as ie}from"./use-visibility-pause-DhUfuEUa.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const X={operational:{color:"#8b9bb4",opacity:.34,notch:!1,emphasis:!1},degraded:{color:"#c2913c",opacity:.85,notch:!0,emphasis:!1},incident:{color:"#e0552e",opacity:1,notch:!1,emphasis:!0},empty:{color:"#57616f",opacity:.14,notch:!1,emphasis:!1}},ce=X.operational,le=.5,ue=.35,me=.035,de=`
[data-crucible="semaphore"] .sem-seg {
  position: relative;
  flex: none;
  width: var(--sem-w);
  height: var(--sem-h);
  border-radius: var(--sem-r);
  opacity: var(--seg-o, 1);
}
[data-crucible="semaphore"] .sem-notch {
  position: absolute;
  left: 0;
  right: 0;
  top: 30%;
  height: 2px;
  background: rgba(8, 10, 14, 0.9);
  pointer-events: none;
}
@keyframes crucible-sem-ignite {
  0%  { opacity: 0; filter: brightness(0.4); }
  45% { opacity: 1; filter: brightness(2.1); }
  /* no 100% frame: settles to the element's own status opacity/brightness */
}
@keyframes crucible-sem-pulse {
  0%, 100% { opacity: var(--seg-o, 1); filter: brightness(1); }
  50%      { opacity: calc(var(--seg-o, 1) + 0.45); filter: brightness(1.4); }
}
@keyframes crucible-sem-enter {
  0% { opacity: 0; transform: translateX(calc(var(--sem-w) + 4px)); }
}
@keyframes crucible-sem-chip {
  0% { opacity: 0; transform: translate(-50%, 3px); }
}
[data-crucible="semaphore"][data-boot="pending"] .sem-seg { opacity: 0; }
[data-crucible="semaphore"][data-boot="go"] .sem-seg {
  animation: crucible-sem-ignite var(--sem-ignite) cubic-bezier(0.2, 0.7, 0.3, 1) var(--seg-delay, 0s) backwards;
}
[data-crucible="semaphore"][data-boot="go"][data-pulse="true"] .sem-latest {
  animation:
    crucible-sem-ignite var(--sem-ignite) cubic-bezier(0.2, 0.7, 0.3, 1) var(--seg-delay, 0s) backwards,
    crucible-sem-pulse 2.4s ease-in-out calc(var(--seg-delay, 0s) + var(--sem-ignite)) infinite;
}
[data-crucible="semaphore"][data-boot="done"][data-pulse="true"] .sem-latest {
  animation: crucible-sem-pulse 2.4s ease-in-out infinite;
}
[data-crucible="semaphore"][data-boot="done"] .sem-new {
  animation: crucible-sem-enter 0.35s ease-out backwards;
}
[data-crucible="semaphore"][data-boot="done"][data-pulse="true"] .sem-latest.sem-new {
  animation:
    crucible-sem-enter 0.35s ease-out backwards,
    crucible-sem-pulse 2.4s ease-in-out 0.35s infinite;
}
[data-crucible="semaphore"] .sem-chip {
  position: absolute;
  bottom: calc(100% + 8px);
  transform: translateX(-50%);
  z-index: 20;
  pointer-events: none;
  white-space: nowrap;
  animation: crucible-sem-chip 0.16s ease-out;
}
/* Paused → the designed resting frame: fully-populated wall, no motion. */
[data-crucible="semaphore"][data-paused="true"] .sem-seg {
  animation: none !important;
  opacity: var(--seg-o, 1) !important;
}
/* Reduced motion → same static wall: no cascade, no pulse, no slide. */
@media (prefers-reduced-motion: reduce) {
  [data-crucible="semaphore"] .sem-seg {
    animation: none !important;
    opacity: var(--seg-o, 1) !important;
  }
  [data-crucible="semaphore"] .sem-chip { animation: none !important; }
}
`;function G(s){let a=s>>>0;return()=>{a=a+1831565813|0;let n=Math.imul(a^a>>>15,1|a);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function pe(s,a){const n=G(s);return Array.from({length:a},(i,g)=>{const b=n(),d=b>.985?"incident":b>.9?"degraded":"operational";return{status:d,label:g===a-1?c?"Just now":"刚刚":`${a-1-g}${c?" min ago":" 分钟前"}`,detail:d==="incident"?c?"Health check failed":"运行状况检查失败":d==="degraded"?c?"Latency above threshold":"延迟超过阈值":c?"All checks passing":"所有检查均已通过"}})}const be=[{segments:pe(42,48)}];function ge(s,a){const i=G(s*92821+a*68917)()>.94?"degraded":"operational";return{status:i,label:c?"Just now":"刚刚",detail:i==="degraded"?c?"Latency above threshold":"延迟超过阈值":c?"All checks passing":"所有检查均已通过"}}function J(s,a){const n=X[s]??ce,i=a?.[s];return typeof i=="string"?{...n,color:i}:i?{...n,...i}:n}function he(s,a){const n=s.segments.length,i=new Map;for(const d of s.segments)i.set(d.status,(i.get(d.status)??0)+1);const g=[...i].map(([d,w])=>`${w} ${L(d)}`),b=s.segments[n-1];return`${s.label??`${c?"Row ":"第 "}${a+1}${c?"":" 行"}`}${c?": ":"，共 "}${n}${c?" buckets — ":" 个时段，"}${g.join(", ")}${c?". Latest: ":"。最新状态为"}${L(b?.status??"none")}${c?".":"。"}`}function fe({segments:s,rows:a,colors:n,liveInterval:i=0,nextSegment:g,cascade:b=!0,cascadeSpeed:d=1,pulse:w=!0,segmentWidth:S=6,segmentHeight:K=26,gap:M=3,radius:V=2,axis:j,showChip:$=!0,renderChip:E,paused:k=!1,className:W,style:q,...Q}){const y=re(),R=Math.max(d,.05),T=i>0,_=u.useMemo(()=>(a??(s?[{segments:s}]:be)).map((o,r)=>({label:o.label,segments:o.segments.map((m,l)=>({...m,__id:`s${r}-${l}`}))})),[a,s]),[A,Z]=u.useState(null),f=A?.rows??_,F=u.useRef(_),I=u.useRef(g);u.useEffect(()=>{F.current=_,I.current=g});const ee=u.useCallback(()=>{Z(t=>{const o=(t?.tick??0)+1,r=t?.rows??F.current;return{tick:o,rows:r.map((m,l)=>{const p=(I.current??ge)(l,o);return{label:m.label,segments:[...m.segments.slice(1),{...p,__id:`l${o}-${l}`}]}})}})},[]),te=T?i/1e3:1/0,v=u.useRef(0),z=ie(t=>{t<v.current&&(v.current=t),!(t-v.current<te)&&(v.current=t,ee())},{paused:k||!T}),O=u.useMemo(()=>Math.max(1,...f.map(t=>t.segments.length)),[f]),Y=le/R/Math.max(1,O-1),B=me/R,P=ue/R,[se,U]=u.useState("pending"),C=u.useRef(!1),ae=!b||y?"done":se;u.useEffect(()=>{if(C.current||!b||y)return;const t=z.current;if(!t)return;let o=0;const r=new IntersectionObserver(([m])=>{if(!m.isIntersecting)return;r.disconnect(),C.current=!0,U("go");const l=((O-1)*Y+(f.length-1)*B+P)*1e3+120;o=window.setTimeout(()=>U("done"),l)},{threshold:.25});return r.observe(t),()=>{r.disconnect(),window.clearTimeout(o)}},[b,y]);const[x,D]=u.useState(null),N=f.some(t=>t.label!=null&&t.label!==""),ne={"--sem-w":`${S}px`,"--sem-h":`${K}px`,"--sem-r":`${Math.max(0,V)}px`,"--sem-ignite":`${P.toFixed(3)}s`,...q};return e.jsxs("div",{...Q,ref:z,"data-crucible":"semaphore","data-boot":ae,"data-pulse":w&&!y&&!k?"true":"false","data-paused":k?"true":void 0,className:H("inline-grid items-center gap-x-3 gap-y-2.5",N?"grid-cols-[auto_1fr]":"grid-cols-1",W),style:ne,children:[e.jsx("style",{children:de}),f.map((t,o)=>{const r=$&&x?.row===o?t.segments[x.index]:void 0;return e.jsxs(u.Fragment,{children:[N&&e.jsx("span",{className:"text-xs font-medium leading-none text-neutral-400",children:t.label}),e.jsxs("div",{className:"relative",children:[e.jsx("span",{className:"sr-only",children:he(t,o)}),e.jsx("div",{"aria-hidden":!0,className:"flex items-center",style:{gap:`${M}px`},onMouseOver:$?m=>{const l=m.target.closest("[data-sem-idx]");if(!l)return;const p=Number(l.dataset.semIdx);D(h=>h&&h.row===o&&h.index===p?h:{row:o,index:p})}:void 0,onMouseLeave:$?()=>D(null):void 0,children:t.segments.map((m,l)=>{const p=J(m.status,n),h=l===t.segments.length-1,oe={backgroundColor:p.color,"--seg-o":p.opacity,"--seg-delay":`${(l*Y+o*B).toFixed(3)}s`,...p.emphasis?{boxShadow:`0 0 9px 1px color-mix(in oklab, ${p.color} 55%, transparent)`,transform:"scaleY(1.16)"}:null};return e.jsx("span",{"data-sem-idx":l,className:H("sem-seg",h&&"sem-latest",h&&A!==null&&"sem-new"),style:oe,children:p.notch&&e.jsx("span",{className:"sem-notch"})},m.__id)})}),r&&x&&e.jsx("div",{"aria-hidden":!0,className:"sem-chip rounded-md border border-white/10 bg-neutral-900/95 px-2.5 py-1.5 text-[11px] leading-tight text-neutral-200 shadow-lg shadow-black/40",style:{left:x.index*(S+M)+S/2},children:E?E(r,{rowIndex:o,segmentIndex:x.index,rowLabel:t.label}):e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"inline-block size-1.5 rounded-full",style:{backgroundColor:J(r.status,n).color}}),e.jsx("span",{className:"font-medium capitalize text-neutral-100",children:L(r.status)}),r.label&&e.jsx("span",{className:"text-neutral-500",children:r.label})]}),r.detail&&e.jsx("span",{className:"mt-0.5 block text-neutral-400",children:r.detail})]})})]})]},o)}),j&&e.jsxs(e.Fragment,{children:[N&&e.jsx("span",{"aria-hidden":!0}),e.jsxs("div",{"aria-hidden":!0,className:"flex justify-between text-[10px] uppercase tracking-[0.18em] text-neutral-600",children:[e.jsx("span",{children:j[0]}),e.jsx("span",{children:j[1]})]})]})]})}function L(s){return c?s:{operational:"运行正常",degraded:"性能下降",incident:"故障",empty:"无数据",none:"无"}[s]??s}function ke(){return e.jsx("div",{className:"stage",children:e.jsx(fe,{segments:Array.from({length:36},(s,a)=>({status:a===12?"incident":a%13===9?"degraded":"operational"}))})})}export{ke as default};
