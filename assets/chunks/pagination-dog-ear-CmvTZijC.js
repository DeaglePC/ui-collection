import{r as s,j as n}from"./client-C42KW-Vk.js";import{s as u}from"./stage-i18n-CrbE8SK_.js";const y=280;function I({page:t,count:c,onChange:R,className:S=""}){const[z,w]=s.useState(null),[k,f]=s.useState(0),[D,j]=s.useState(null),[T,C]=s.useState(()=>new Set([t])),b=s.useRef(!1),N=s.useRef(t),x=s.useRef(void 0),d=c+2,p=s.useRef([]),L=e=>e===0&&t<=1||e===d-1&&t>=c,o=Array.from({length:d},(e,r)=>r).filter(e=>!L(e));s.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)");b.current=e.matches;const r=()=>{b.current=e.matches};return e.addEventListener("change",r),()=>e.removeEventListener("change",r)},[]),s.useEffect(()=>{const e=N.current;if(N.current=t,C(r=>r.has(t)?r:new Set(r).add(t)),e!==t&&(window.clearTimeout(x.current),!b.current))return j({from:e}),x.current=window.setTimeout(()=>j(null),y),()=>window.clearTimeout(x.current)},[t]);const v=(e,r)=>{const a=o.indexOf(r);let i=-1;e.key==="ArrowLeft"?i=a<=0?o.length-1:a-1:e.key==="ArrowRight"?i=(a+1)%o.length:e.key==="Home"?i=0:e.key==="End"&&(i=o.length-1),i>=0&&(e.preventDefault(),p.current[o[i]]?.focus())},h=e=>{e<1||e>c||e===t||R(e)};return n.jsxs("nav",{"aria-label":u?"Pagination":"分页",className:`ns-ft-nav ${S}`,children:[n.jsx("style",{children:A}),n.jsxs("ul",{className:"ns-ft-list",children:[n.jsx("li",{children:n.jsx("button",{ref:e=>{p.current[0]=e},type:"button","aria-label":u?"Previous page":"上一页",disabled:t<=1,tabIndex:o[0]===0?0:-1,className:"ns-ft-nav-btn",onClick:()=>h(t-1),onKeyDown:e=>v(e,0),onPointerEnter:()=>f(-1),onPointerLeave:()=>f(0),children:"‹"})}),Array.from({length:c},(e,r)=>r+1).map(e=>{const r=e,a=e===t,i=z===e,P=T.has(e)&&!a,E=D?.from===e,g=a&&k!==0,m=g?t+k:null,$=E?1:i?.55:g?.7:0;return n.jsx("li",{className:"ns-ft-item",children:n.jsxs("button",{ref:l=>{p.current[r]=l},type:"button","aria-label":`${u?"Page ":"第 "}${e}${u?"":" 页"}`,"aria-current":a?"page":void 0,tabIndex:o[0]===r?0:-1,className:"ns-ft-page","data-current":a||void 0,"data-turning":E||void 0,"data-visited":P||void 0,"data-peek":g||void 0,style:{"--curl":$},onClick:()=>h(e),onKeyDown:l=>v(l,r),onPointerEnter:()=>w(e),onPointerLeave:()=>w(l=>l===e?null:l),children:[n.jsx("span",{className:"ns-ft-num",children:e}),m&&m>=1&&m<=c&&n.jsx("span",{className:"ns-ft-peek","aria-hidden":"true",children:m}),n.jsx("span",{className:"ns-ft-curl","aria-hidden":"true"}),P&&n.jsx("span",{className:"ns-ft-crease","aria-hidden":"true"})]})},e)}),n.jsx("li",{children:n.jsx("button",{ref:e=>{p.current[d-1]=e},type:"button","aria-label":u?"Next page":"下一页",disabled:t>=c,tabIndex:o[0]===d-1?0:-1,className:"ns-ft-nav-btn",onClick:()=>h(t+1),onKeyDown:e=>v(e,d-1),onPointerEnter:()=>f(1),onPointerLeave:()=>f(0),children:"›"})})]})]})}const A=`
.ns-ft-nav{display:inline-block;}
.ns-ft-list{display:flex;align-items:flex-end;gap:6px;list-style:none;margin:0;padding:0;}
.ns-ft-nav-btn{
  display:flex;align-items:center;justify-content:center;
  width:32px;height:38px;
  border:1px solid var(--border);border-radius:4px;
  background:var(--background);color:var(--ns-muted);
  font-size:16px;line-height:1;cursor:pointer;
  transition:color 150ms ease, border-color 150ms ease;
}
.ns-ft-nav-btn:not(:disabled):hover{color:var(--foreground);border-color:var(--ns-muted);}
.ns-ft-nav-btn:disabled{opacity:0.35;cursor:default;}
.ns-ft-nav-btn:focus-visible{outline:2px solid var(--ns-accent);outline-offset:1px;}

.ns-ft-item{position:relative;}
.ns-ft-page{
  --curl:0;
  position:relative;
  overflow:hidden;
  width:34px;height:40px;
  border:1px solid var(--border);border-radius:4px;
  background:var(--background);
  color:var(--ns-muted);
  font-family:var(--font-geist-mono, ui-monospace, monospace);
  font-size:13px;
  cursor:pointer;
  transform:translateY(0);
  box-shadow:none;
  transition:color 150ms ease, transform 200ms cubic-bezier(0.16,1,0.3,1), box-shadow 200ms ease, border-color 150ms ease;
}
.ns-ft-page:hover{color:var(--foreground);border-color:var(--ns-muted);}
.ns-ft-page:focus-visible{outline:2px solid var(--ns-accent);outline-offset:1px;}
.ns-ft-page[data-current]{
  color:var(--foreground);
  transform:translateY(-1px);
  box-shadow:0 2px 4px -1px rgba(0,0,0,0.35);
  border-color:var(--foreground);
}
.ns-ft-page[data-turning]{
  transition:transform ${y}ms cubic-bezier(0.55,0,0.85,0.35), opacity ${y}ms ease;
  transform:translateY(-1px) rotateZ(-3deg) translateX(-2px);
  opacity:0.75;
}

.ns-ft-num{position:relative;z-index:1;}
.ns-ft-peek{
  position:absolute;
  top:3px;right:3px;
  font-size:9px;
  color:var(--ns-muted);
  opacity:0;
  transition:opacity 200ms ease;
  z-index:1;
}
.ns-ft-page[data-peek] .ns-ft-peek{opacity:1;}

.ns-ft-curl{
  position:absolute;
  top:0;right:0;
  width:0;height:0;
  border-style:solid;
  border-color:transparent var(--border) transparent transparent;
  border-width:0 calc(var(--curl) * 16px) calc(var(--curl) * 16px) 0;
  transition:border-width 220ms cubic-bezier(0.22,1,0.36,1);
}

.ns-ft-crease{
  position:absolute;
  bottom:0;right:0;
  width:0;height:0;
  border-style:solid;
  border-width:0 0 7px 7px;
  border-color:transparent transparent var(--border) transparent;
}

@media (prefers-reduced-motion: reduce){
  .ns-ft-page,.ns-ft-curl,.ns-ft-peek{transition:none !important;}
}
`;function H(){return n.jsx("div",{className:"ns-stage",children:n.jsx(I,{page:0,count:42,onChange:()=>{}})})}export{H as default};
