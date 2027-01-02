import{r as i,j as s}from"./client-C42KW-Vk.js";import{s as c}from"./stage-i18n-CrbE8SK_.js";const x=8,P=6*x,M=14*x,k=62,C=90,L=14,R=216,O=88,H=100,B=1,K=1e7;function U(r){let l=0;for(let u=0;u<r.length;u++)l=Math.imul(l,31)+r.charCodeAt(u)|0;const m=(l%2e3+2e3)%2e3/2e3;return Math.round((m*2-1)*3*100)/100}function X(r,l,m){return Math.min(m,Math.max(l,r))}function Z({transactions:r,ariaLabel:l=c?"Payment history":"付款记录",className:m=""}){const[u,I]=i.useState(!1),[f,g]=i.useState(()=>new Set),[$,b]=i.useState(null),[_,A]=i.useState(""),v=i.useRef(new Map),w=i.useRef(!1);i.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>I(e.matches);return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),i.useLayoutEffect(()=>{const e=v.current;if(w.current){const t=[];let o=null;for(const n of r){const d=e.get(n.id);d===void 0?t.push(n.id):d==="settled"&&n.status==="refunded"&&(o=n)}if(t.length>0&&g(n=>{const d=new Set(n);for(const p of t)d.add(p);return d}),o){const n=o.refundedAmount??o.amount;A(`Refunded: ${o.date}, $${o.amount.toFixed(2)} — $${n.toFixed(2)} returned`)}}v.current=new Map(r.map(t=>[t.id,t.status])),w.current=!0},[r,u]),i.useEffect(()=>{if(f.size===0)return;const e=setTimeout(()=>g(new Set),32);return()=>clearTimeout(e)},[f]);const y=i.useMemo(()=>{const e=new Map;return[...r].reverse().forEach((o,n)=>e.set(o.id,n)),e},[r]),j=i.useMemo(()=>{const e=r.map(a=>{const h=(y.get(a.id)??0)*x-(a.status==="refunded"?P:0);return{id:a.id,rawY:h}}),t=Math.min(0,...e.map(a=>a.rawY)),o=Math.max(0,...e.map(a=>a.rawY)),n=-t,d=O+(o-t);return{byId:new Map(e.map(a=>[a.id,{rawY:a.rawY,shiftedY:a.rawY+n}])),height:d,topPad:n}},[r,y]);return s.jsxs("div",{className:["ns-spindle relative mx-auto",m].join(" "),style:{width:R+40,height:j.height},children:[s.jsx("style",{children:`
.ns-spindle-spine{position:absolute;top:0;bottom:0;left:50%;width:1px;background:var(--border);transform:translateX(-0.5px);pointer-events:none}
.ns-spindle-list{position:relative;margin:0;padding:0;height:100%;list-style:none}
.ns-spindle-card{
  position:absolute;
  left:50%;
  top:0;
  width:${R}px;
  padding:20px 14px 12px;
  border-radius:12px;
  box-shadow:0 1px 3px color-mix(in srgb, var(--foreground) 14%, transparent);
  transition:transform 560ms cubic-bezier(.34,1.56,.64,1), opacity 460ms ease-out, color 560ms ease-out;
  cursor:default;
}
.ns-spindle-card:focus-visible{outline:2px solid var(--ns-accent);outline-offset:2px}
.ns-spindle-puncture{
  position:absolute;
  left:50%;
  top:16px;
  width:3px;
  height:3px;
  border-radius:9999px;
  background:color-mix(in srgb, var(--foreground) 45%, var(--ns-muted));
  transform:translate(-50%,-50%) scale(1);
  opacity:1;
  transition:width 320ms cubic-bezier(.22,1,.36,1), height 320ms cubic-bezier(.22,1,.36,1),
    opacity 160ms ease-out 380ms, transform 160ms cubic-bezier(.34,1.56,.64,1) 380ms;
}
.ns-spindle-card[data-status="refunded"] .ns-spindle-puncture{width:3px;height:13px;border-radius:9999px}
.ns-spindle-card[data-entering="true"] .ns-spindle-puncture{opacity:0;transform:translate(-50%,-50%) scale(.25)}
.ns-spindle-dl{margin:6px 0 0}
.ns-spindle-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;line-height:1.35}
.ns-spindle-date{font-family:var(--font-mono);font-size:11px;letter-spacing:.04em;color:var(--ns-muted)}
.ns-spindle-amount{font-family:var(--font-mono);font-size:16px;font-weight:600;color:inherit}
.ns-spindle-status{font-family:var(--font-mono);font-size:11px;color:var(--ns-muted)}
.ns-spindle-card[data-status="refunded"] .ns-spindle-status{color:inherit}
@media (prefers-reduced-motion: reduce){
  /* Not a snap: the strike still needs to read as a card landing, just
     short and linear instead of the 560ms spring overshoot — small-scale
     UI motion on transform/opacity/color, not the ambient or parallax
     motion prefers-reduced-motion exists to suppress. */
  .ns-spindle-card{transition:transform 160ms linear, opacity 140ms linear, color 160ms linear!important}
  .ns-spindle-puncture{transition:width 140ms linear, height 140ms linear, opacity 100ms linear 60ms, transform 100ms linear 60ms!important}
}
`}),s.jsx("div",{"aria-hidden":"true",className:"ns-spindle-spine"}),s.jsx("ol",{"aria-label":l,className:"ns-spindle-list",children:r.map(e=>{const t=j.byId.get(e.id),o=t?.rawY??0,n=t?.shiftedY??0,d=e.status==="refunded",p=f.has(e.id),a=$===e.id,h=(p?n-(u?L:C):n)-(a?2:0),S=U(e.id),T=X(o,0,M)/M*k,Y=a?K:Math.round(3e3-o)*H+(d?B:0),F=e.refundedAmount??e.amount,E=d?`${c?"Refunded, $":"已退款，已退回 "}${F.toFixed(2)}${c?" returned":" 美元"}`:c?"Settled":"已结算",z=`${e.date}, $${e.amount.toFixed(2)}, ${E}`;return s.jsxs("li",{tabIndex:0,"aria-label":z,"data-id":e.id,"data-status":e.status,"data-entering":p,onFocus:()=>b(e.id),onBlur:()=>b(N=>N===e.id?null:N),className:"ns-spindle-card border border-border bg-background",style:{transform:`translate(-50%, ${h}px) rotate(${S}deg)`,transformOrigin:"50% 16px",zIndex:Y,opacity:p?0:1,color:`color-mix(in srgb, var(--foreground) ${100-T}%, var(--ns-muted))`},children:[s.jsx("span",{"aria-hidden":"true",className:"ns-spindle-puncture"}),s.jsxs("dl",{className:"ns-spindle-dl",children:[s.jsxs("div",{className:"ns-spindle-row",children:[s.jsx("dt",{className:"sr-only",children:c?"Date":"日期"}),s.jsx("dd",{className:"ns-spindle-date",children:e.date})]}),s.jsxs("div",{className:"ns-spindle-row",children:[s.jsx("dt",{className:"sr-only",children:c?"Amount":"金额"}),s.jsxs("dd",{className:"ns-spindle-amount",children:["$",e.amount.toFixed(2)]})]}),s.jsxs("div",{className:"ns-spindle-row",children:[s.jsx("dt",{className:"sr-only",children:c?"Status":"状态"}),s.jsx("dd",{className:"ns-spindle-status",children:E})]})]})]},e.id)})}),s.jsx("div",{"aria-live":"polite",className:"sr-only",children:_})]})}function W(){return s.jsx("div",{className:"ns-stage",children:s.jsx(Z,{transactions:[{id:"a",date:"2026-11-15",amount:42,status:"settled"},{id:"b",date:"2026-11-14",amount:18,status:"settled"}]})})}export{W as default};
