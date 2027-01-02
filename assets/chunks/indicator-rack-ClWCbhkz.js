import{r as t,j as e}from"./client-C42KW-Vk.js";import{s as l}from"./stage-i18n-CrbE8SK_.js";const un=[{value:"a",label:l?"Plan A":"方案 A"},{value:"b",label:l?"Plan B":"方案 B"},{value:"c",label:l?"Plan C":"方案 C"}],mn={a:19,b:42,c:128},pn={a:[0,1,9],b:[0,4,2],c:[1,2,8]},xn=[0,0,0],hn={monthly:0,annual:1},gn=["M","A","2","3","4","5","6","7","8","9"],bn=[l?"HUND":"百位",l?"TENS":"十位",l?"UNITS":"个位",l?"TERM":"周期"],w=10,vn=30,wn=3,yn=.19,kn=44,Nn=96,S=0,M=40,J=210,En=90,L=M+J+En,jn=4,Sn=0,Q=178,Tn=70,G=Q+Tn,_n=2,An=25,Rn=350;function q(c,i,d){return c<i?i:c>d?d:c}function In(){const[c,i]=t.useState(!1);return t.useEffect(()=>{const d=window.matchMedia("(prefers-reduced-motion: reduce)");i(d.matches);const x=()=>i(d.matches);return d.addEventListener("change",x),()=>d.removeEventListener("change",x)},[]),c}function W(c){const i=getComputedStyle(c).transform;if(!i||i==="none")return 0;const d=i.match(/matrix\(([^)]+)\)/);return d?d[1].split(",").map(y=>parseFloat(y.trim()))[5]??0:0}function v(c,i){return i+c*wn}function Ln(c){return{tablets:new Array(w).fill(null),anims:new Array(w).fill(null),digit:c}}function Mn({label:c=l?"Plan":"套餐",plans:i=un,value:d,defaultValue:x,onValueChange:y,term:P,defaultTerm:V="monthly",onTermChange:C,name:Z,className:nn=""}){const en=t.useId(),$=Z??en,T=d!==void 0,[rn,an]=t.useState(()=>x??i[0]?.value??""),k=T?d:rn,h=i.find(n=>n.value===k)??i[0],_=P!==void 0,[tn,sn]=t.useState(V),m=_?P:tn,N=In(),O=t.useCallback(n=>{T||an(n),n!==k&&y?.(n)},[T,k,y]),Y=t.useCallback(n=>{_||sn(n),n!==m&&C?.(n)},[_,m,C]),z=t.useRef(null),[u,on]=t.useState(62);t.useEffect(()=>{const n=z.current;if(!n||typeof ResizeObserver>"u")return;const s=new ResizeObserver(r=>{const o=r[0]?.contentRect;if(!o)return;const a=q(yn*Math.min(o.width,o.height),kn,Nn);on(a)});return s.observe(n),()=>s.disconnect()},[]);const ln=q(u*.62,28,64),[D,B,U]=pn[h?.value??""]??xn,A=mn[h?.value??""]??0,X=hn[m],g=t.useMemo(()=>[D,B,U,X],[D,B,U,X]),E=t.useRef(g.map(n=>Ln(n)));t.useLayoutEffect(()=>{if(N){E.current.forEach((n,s)=>{n.anims.forEach(r=>r?.cancel()),n.anims.fill(null),n.digit=g[s]});return}g.forEach((n,s)=>{const r=E.current[s];if(!r||r.digit===n)return;const o=r.digit,a=n,f=r.tablets[o],b=r.tablets[a];if(r.digit=n,f){const j=r.anims[o]?W(f):S;r.anims[o]?.cancel();const p=v(o,u),I=f.animate([{transform:`translateY(${j}px)`,offset:0},{transform:`translateY(${p+_n}px)`,offset:Q/G,easing:"cubic-bezier(0.55,0,1,0.45)"},{transform:`translateY(${p}px)`,offset:1,easing:"ease-out"}],{duration:G,delay:An,fill:"forwards",easing:"linear"});r.anims[o]=I,I.onfinish=()=>{r.anims[o]===I&&(r.anims[o]=null)}}if(b){const j=r.anims[a]?W(b):v(a,u);r.anims[a]?.cancel();const p=b.animate([{transform:`translateY(${j}px)`,offset:0},{transform:`translateY(${j}px)`,offset:M/L},{transform:`translateY(${S-jn}px)`,offset:(M+J)/L,easing:"cubic-bezier(0.34,1.56,0.64,1)"},{transform:`translateY(${S}px)`,offset:1,easing:"ease-out"}],{duration:L,delay:Sn,fill:"forwards",easing:"linear"});r.anims[a]=p,p.onfinish=()=>{r.anims[a]===p&&(r.anims[a]=null)}}})},[g,u,N]),t.useEffect(()=>()=>{E.current.forEach(n=>n.anims.forEach(s=>s?.cancel()))},[]);const[cn,dn]=t.useState(""),R=t.useRef(void 0);t.useEffect(()=>(window.clearTimeout(R.current),R.current=window.setTimeout(()=>{const n=m==="annual"?"annually":"monthly";dn(`${h?.label}, ${A} dollars per month, billed ${n}.`)},Rn),()=>window.clearTimeout(R.current)),[h,m,A]);const F=t.useRef([]),H=t.useRef([]),K=t.useCallback((n,s,r,o)=>{if(n.key!=="Home"&&n.key!=="End")return;n.preventDefault();const a=n.key==="Home"?0:s.current.length-1,f=s.current[a];f&&(f.focus(),f.checked=!0,r(o[a]))},[]),fn=m==="annual"?l?"billed annually":"按年计费":l?"billed monthly":"按月计费";return e.jsxs("div",{ref:z,className:`ns-ir-root ${nn}`,style:{"--fr-lift":`${u}px`,"--fr-col-w":`${ln}px`},children:[e.jsx("style",{children:Pn}),e.jsxs("div",{className:"ns-ir-rack","aria-hidden":"true","data-reduced":N||void 0,children:[e.jsxs("div",{className:"ns-ir-window",children:[e.jsx("div",{className:"ns-ir-cur",children:"$"}),g.map((n,s)=>{const r=(n+w-1)%w;return e.jsx("div",{className:"ns-ir-column",children:e.jsx("div",{className:"ns-ir-stack",children:Array.from({length:w},(o,a)=>{let f;return N&&(a===n?f=`translateY(${21/62*u}px)`:a===r?f=`translateY(${v(a,u)-22/62*u}px)`:f=`translateY(${v(a,u)}px)`),e.jsx("div",{ref:b=>{E.current[s].tablets[a]=b},className:"ns-ir-tablet",style:{transform:f??`translateY(${a===n?S:v(a,u)}px)`},children:e.jsx("span",{children:s===3?gn[a]:a})},a)})})},s)}),e.jsx("div",{className:"ns-ir-reflection"})]}),e.jsx("div",{className:"ns-ir-flag"}),e.jsxs("div",{className:"ns-ir-labels",children:[e.jsx("span",{className:"ns-ir-labels-cur"}),bn.map(n=>e.jsx("span",{children:n},n))]})]}),e.jsxs("div",{className:"ns-ir-controls",children:[e.jsx("div",{role:"radiogroup","aria-label":c,className:"ns-ir-radiogroup",children:i.map((n,s)=>e.jsxs("label",{className:"ns-ir-option",children:[e.jsx("input",{ref:r=>{F.current[s]=r},type:"radio",className:"ns-ir-input",name:$,value:n.value,checked:n.value===k,onChange:()=>O(n.value),onKeyDown:r=>K(r,F,O,i.map(o=>o.value))}),e.jsx("span",{className:"ns-ir-option-face",children:n.label})]},n.value))}),e.jsx("div",{role:"radiogroup","aria-label":l?"Billing term":"计费周期",className:"ns-ir-radiogroup ns-ir-radiogroup-term",children:["monthly","annual"].map((n,s)=>e.jsxs("label",{className:"ns-ir-option ns-ir-option-term",children:[e.jsx("input",{ref:r=>{H.current[s]=r},type:"radio",className:"ns-ir-input",name:`${$}-term`,value:n,checked:n===m,onChange:()=>Y(n),onKeyDown:r=>K(r,H,o=>Y(o),["monthly","annual"])}),e.jsx("span",{className:"ns-ir-option-face",children:n==="monthly"?l?"Monthly":"按月":l?"Annual":"按年"})]},n))}),e.jsxs("p",{className:"ns-ir-price",children:[e.jsx("span",{className:"ns-ir-price-plan",children:h?.label}),e.jsxs("span",{className:"ns-ir-price-word",children:[e.jsx("span",{className:"ns-ir-price-cur",children:"$"}),A]}),e.jsxs("span",{className:"ns-ir-price-meta",children:[l?"per month, ":"每月， ",fn]})]}),e.jsxs("div",{className:"ns-ir-actions",children:[e.jsx("button",{type:"button",className:"ns-ir-cta",children:l?"Primary action":"主要操作"}),e.jsx("button",{type:"button",className:"ns-ir-link",children:l?"Secondary link":"次要链接"})]})]}),e.jsx("div",{role:"status","aria-live":"polite","aria-atomic":"true",className:"ns-ir-sr-only",children:cn})]})}const Pn=`
.ns-ir-root{
  display:flex;
  flex-direction:column;
  gap:16px;
  container-type:inline-size;
}
.ns-ir-sr-only{
  position:absolute;
  width:1px;height:1px;
  padding:0;margin:-1px;
  overflow:hidden;
  clip:rect(0,0,0,0);
  white-space:nowrap;
  border:0;
}
.ns-ir-rack{
  position:relative;
  align-self:flex-start;
  padding:10px 10px 4px;
  border:1px solid var(--border);
  border-radius:8px;
  background:var(--background);
}
.ns-ir-window{
  position:relative;
  display:flex;
  gap:calc(var(--fr-col-w) * 0.14);
  height:calc(var(--fr-lift) + ${vn}px);
  overflow:hidden;
  border-radius:4px;
}
.ns-ir-column{
  position:relative;
  width:var(--fr-col-w);
  height:100%;
  overflow:hidden;
  border-left:1px solid color-mix(in oklab, var(--ns-muted) 30%, transparent);
}
.ns-ir-column:first-child{ border-left:none; }
.ns-ir-stack{
  position:relative;
  width:100%;
  height:100%;
}
.ns-ir-tablet{
  position:absolute;
  top:0;
  left:0;
  width:100%;
  height:var(--fr-lift);
  display:flex;
  align-items:center;
  justify-content:center;
  box-sizing:border-box;
  /* a printed plate, not a hole in the rack: one step off the rack's own
     background so the down-stacked edges read as a stack of plates rather
     than as pinstriping, and the raised plate reads as a face. */
  background:color-mix(in oklab, var(--background) 90%, var(--foreground) 10%);
  color:var(--foreground);
  border-top:1px solid color-mix(in oklab, var(--ns-muted) 75%, transparent);
  border-bottom:1px solid color-mix(in oklab, var(--background) 55%, var(--foreground) 45%);
  font-family:var(--font-geist-mono, ui-monospace, monospace);
  font-size:calc(var(--fr-col-w) * 0.72);
  font-weight:500;
  line-height:1;
  font-variant-numeric:tabular-nums;
  will-change:transform;
}
.ns-ir-cur{
  display:flex;
  align-items:center;
  justify-content:center;
  width:calc(var(--fr-col-w) * 0.6);
  height:var(--fr-lift);
  flex:none;
  font-family:var(--font-geist-mono, ui-monospace, monospace);
  font-size:calc(var(--fr-col-w) * 0.5);
  color:var(--ns-muted);
}
.ns-ir-labels-cur{
  width:calc(var(--fr-col-w) * 0.6) !important;
  flex:none;
}
.ns-ir-reflection{
  position:absolute;
  top:0;
  left:-40px;
  width:40px;
  height:100%;
  background:linear-gradient(
    90deg,
    transparent,
    color-mix(in oklab, var(--background) 90%, var(--foreground) 10%),
    transparent
  );
  mix-blend-mode:overlay;
  opacity:0.14;
  pointer-events:none;
  animation:ns-ir-reflect 6s linear infinite;
}
.dark .ns-ir-reflection{
  background:linear-gradient(
    90deg,
    transparent,
    color-mix(in oklab, var(--foreground) 55%, var(--background) 45%),
    transparent
  );
}
@keyframes ns-ir-reflect{
  from{ transform:translateX(0); }
  to{ transform:translateX(196px); }
}
.ns-ir-flag{
  position:absolute;
  top:2px;
  right:14px;
  width:2px;
  height:7px;
  background:var(--ns-muted);
  transform-origin:top center;
  animation:ns-ir-flag 3.4s ease-in-out infinite;
}
@keyframes ns-ir-flag{
  0%,100%{ transform:rotate(1.2deg); }
  50%{ transform:rotate(-1.2deg); }
}
.ns-ir-rack:not([data-reduced]) .ns-ir-window{
  animation:ns-ir-tick 3.2s ease-in-out infinite;
}
@keyframes ns-ir-tick{
  0%,7%{ transform:translateX(0); }
  50%{ transform:translateX(0.5px); }
  57%,100%{ transform:translateX(0.5px); }
}
.ns-ir-rack[data-reduced] .ns-ir-reflection{
  animation:none;
  transform:translateX(9px);
  opacity:0.14;
}
.ns-ir-rack[data-reduced] .ns-ir-flag{
  animation:none;
  transform:rotate(1.2deg);
}
.ns-ir-rack[data-reduced] .ns-ir-window{
  animation:none;
}
.ns-ir-labels{
  display:flex;
  gap:calc(var(--fr-col-w) * 0.14);
  margin-top:4px;
}
.ns-ir-labels span{
  width:var(--fr-col-w);
  font-family:var(--font-geist-mono, ui-monospace, monospace);
  font-size:8px;
  letter-spacing:0.1em;
  text-align:center;
  color:var(--ns-muted);
}

.ns-ir-controls{
  display:flex;
  flex-direction:column;
  gap:12px;
}
.ns-ir-radiogroup{
  display:flex;
  gap:6px;
  flex-wrap:wrap;
}
.ns-ir-option{
  position:relative;
  cursor:pointer;
  -webkit-tap-highlight-color:transparent;
}
.ns-ir-input{
  position:absolute;
  width:1px;height:1px;
  padding:0;margin:-1px;
  overflow:hidden;
  clip:rect(0,0,0,0);
  white-space:nowrap;
  border:0;
}
.ns-ir-option-face{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-height:36px;
  padding:6px 14px;
  border:1px solid var(--border);
  border-radius:6px;
  font-size:0.8125rem;
  color:var(--ns-muted);
  transition:color 140ms ease, border-color 140ms ease, background-color 140ms ease;
}
.ns-ir-input:checked + .ns-ir-option-face{
  color:var(--foreground);
  border-color:var(--foreground);
  background:color-mix(in oklab, var(--foreground) 5%, transparent);
}
.ns-ir-input:focus-visible + .ns-ir-option-face{
  outline:2px solid var(--ns-accent);
  outline-offset:2px;
}
.ns-ir-option-term .ns-ir-option-face{ min-height:32px; padding:5px 12px; font-size:0.75rem; }

.ns-ir-price{
  display:flex;
  align-items:baseline;
  gap:8px;
  margin:0;
}
.ns-ir-price-plan{
  font-size:0.75rem;
  color:var(--ns-muted);
}
.ns-ir-price-word{
  font-family:var(--font-geist-mono, ui-monospace, monospace);
  font-size:1.05rem;
  font-weight:500;
  color:var(--foreground);
  letter-spacing:0.04em;
}
.ns-ir-price-meta{
  font-size:0.75rem;
  color:var(--ns-muted);
}

.ns-ir-actions{
  display:flex;
  align-items:center;
  gap:14px;
}
.ns-ir-cta{
  min-height:40px;
  padding:0 18px;
  border:1px solid var(--ns-accent);
  border-radius:6px;
  background:var(--ns-accent);
  color:var(--background);
  font-size:0.8125rem;
  font-weight:500;
  cursor:pointer;
}
.ns-ir-cta:focus-visible{
  outline:2px solid var(--ns-accent);
  outline-offset:2px;
}
.ns-ir-link{
  border:none;
  background:none;
  padding:0;
  font-size:0.8125rem;
  color:var(--ns-muted);
  text-decoration:underline;
  text-underline-offset:3px;
  cursor:pointer;
}
.ns-ir-link:focus-visible{
  outline:2px solid var(--ns-accent);
  outline-offset:2px;
}

@media (prefers-reduced-motion: reduce){
  .ns-ir-tablet{ transition:none !important; }
}
`;function On(){return e.jsx("div",{className:"ns-stage",children:e.jsx(Mn,{name:l?"Sample":"示例"})})}export{On as default};
