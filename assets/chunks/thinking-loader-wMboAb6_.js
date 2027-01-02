import{r as i,j as n}from"./client-C42KW-Vk.js";import{s as u}from"./stage-i18n-CrbE8SK_.js";const D=[u?"Thinking":"思考中",u?"Searching the web":"正在搜索网页",u?"Reading sources":"正在阅读资料",u?"Writing response":"正在撰写回复"],H=Array.from({length:8},(s,r)=>r),G=s=>{if(s<60)return`${s}s`;const r=Math.floor(s/60);if(r<60)return`${r}m ${s%60}s`;const a=Math.floor(r/60);return a<24?`${a}h ${String(r%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function J({phases:s=D,interval:r=2200,phase:a,loop:S=!1,done:l=!1,doneLabel:p=h=>`${u?"Thought for ":"思考了 "}${G(h)}`,size:F="md",variant:T="pill",className:W}){const h=Array.isArray(s)?s.map(t=>String(t??"")):[],c=h.length?h:D.slice(0,1),j=Number.isFinite(r)&&r>0?Math.max(r,200):2200,[I,R]=i.useState(0),[L,C]=i.useState(()=>Date.now()),[m,M]=i.useState(null),$=m??Math.max(1,Math.round((Date.now()-L)/1e3));l&&m===null&&M($),!l&&m!==null&&(M(null),C(Date.now()),R(0)),i.useEffect(()=>{if(l||a!==void 0&&Number.isFinite(a)||c.length<2)return;const t=window.setInterval(()=>{R(e=>e+1<c.length?e+1:S?0:e)},j);return()=>window.clearInterval(t)},[l,a,c.length,j,S]);const Y=a!==void 0&&Number.isFinite(a)?Math.floor(a):I,O=Math.min(Math.max(Y,0),Math.max(c.length-1,0)),g=String((l?typeof p=="function"?p($):p:c[O])??""),[o,U]=i.useState({key:0,text:g}),[x,E]=i.useState(null);g!==o.text&&(E(o),U({key:o.key+1,text:g}));const b=i.useRef(null),y=i.useRef(null),N=i.useRef(null),w=i.useRef(!1),v=i.useRef(()=>{});return v.current=()=>{const t=b.current,e=y.current,A=N.current;if(!t||!e||!A)return;const f=A.scrollWidth+1,d=t.parentElement,z={width:e.style.width,transition:e.style.transition};e.style.transition="none",e.style.width=`${f}px`;const k=d?getComputedStyle(d):null,q=d&&k?d.clientWidth-parseFloat(k.paddingLeft)-parseFloat(k.paddingRight):0,_=d?Math.floor(q-(t.offsetWidth-e.offsetWidth)):f;e.style.width=z.width,e.getBoundingClientRect(),e.style.transition=z.transition;const B=_>0&&f>_;t.toggleAttribute("data-cut",B),e.style.width=`${B?_:f}px`},i.useLayoutEffect(()=>{const t=y.current;t&&(w.current||(t.style.transition="none"),v.current(),w.current||(t.getBoundingClientRect(),t.style.transition="",w.current=!0))},[o.key]),i.useEffect(()=>{const t=b.current?.parentElement;if(!t||typeof ResizeObserver>"u")return;const e=new ResizeObserver(()=>v.current());return e.observe(t),()=>e.disconnect()},[]),n.jsxs("span",{ref:b,className:["ui-tl",W].filter(Boolean).join(" "),"data-size":F,"data-variant":T,"data-done":l||void 0,role:"status","aria-live":"polite",children:[n.jsx("style",{href:"ui-thinking-loader",precedence:"default",children:K}),n.jsxs("span",{className:"ui-tl__icon","aria-hidden":"true",children:[n.jsx("svg",{className:"ui-tl__spinner",viewBox:"0 0 16 16",children:H.map(t=>n.jsx("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${t*45} 8 8)`,style:{animationDelay:`${(t-8)*100}ms`}},t))}),n.jsx("svg",{className:"ui-tl__check",viewBox:"0 0 16 16",children:n.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),n.jsxs("span",{ref:y,className:"ui-tl__text",children:[x&&n.jsx("span",{className:"ui-tl__label ui-tl__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>E(null),children:x.text},x.key),n.jsx("span",{ref:N,className:["ui-tl__label",o.key>0&&"ui-tl__label--in",!l&&"ui-tl__shine"].filter(Boolean).join(" "),"data-text":o.text,title:o.text,dir:"auto",children:o.text},o.key)]})]})}const K=`
.ui-tl {
  --ui-tl-ink: var(--aui-ink, #171717);
  --ui-tl-text: var(--aui-muted, #6b6b6b);
  --ui-tl-ray: #171717;
  --ui-tl-bg: var(--aui-surface, #ffffff);
  --ui-tl-line: var(--aui-border, #e7e7e7);
  --ui-tl-shine: rgba(255, 255, 255, 0.82);
  --ui-tl-done: #171717;
  --ui-tl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tl-h: 34px;
  --ui-tl-font: 14px;
  --ui-tl-icon: 15px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  height: var(--ui-tl-h);
  padding: 0 15px 0 12px;
  border-radius: 999px;
  background: var(--ui-tl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  color: var(--ui-tl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tl-font);
  font-weight: 450;
  line-height: 1;
  letter-spacing: -0.006em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tl[data-size="sm"] {
  --ui-tl-h: 28px;
  --ui-tl-font: 13px;
  --ui-tl-icon: 13px;
  gap: 7px;
  padding: 0 12px 0 10px;
}
.ui-tl[data-variant="plain"] {
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tl__icon {
  position: relative;
  flex: none;
  width: var(--ui-tl-icon);
  height: var(--ui-tl-icon);
}
.ui-tl__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tl-ease);
}
.ui-tl__spinner line {
  stroke: var(--ui-tl-ray);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.18;
  animation: ui-tl-ray 800ms linear infinite;
}
.ui-tl__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tl-done);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tl__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tl[data-done] .ui-tl__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tl[data-done] .ui-tl__check {
  opacity: 1;
  transform: none;
}
.ui-tl[data-done] .ui-tl__check path {
  animation: ui-tl-draw 360ms var(--ui-tl-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "…" */
.ui-tl__text {
  position: relative;
  display: block;
  min-width: 0;
  height: 1.3em;
  overflow: hidden;
  transition: width 460ms var(--ui-tl-ease);
}
.ui-tl__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: 1.3em;
  white-space: nowrap;
}
.ui-tl[data-cut] .ui-tl__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-done] .ui-tl__label {
  color: var(--ui-tl-ink);
}
.ui-tl__label--in {
  animation: ui-tl-in 460ms var(--ui-tl-ease) both;
}
.ui-tl__label--out {
  animation: ui-tl-out 320ms var(--ui-tl-ease) both;
}

/* A soft light sweeping over the label while it works */
.ui-tl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tl-ray {
  0% { opacity: 1; }
  100% { opacity: 0.18; }
}
@keyframes ui-tl-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tl-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tl-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tl *,
  .ui-tl *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tl__spinner line { opacity: 0.6; }
  .ui-tl__shine::after { display: none; }
  .ui-tl__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tl {
  --ui-tl-ink: var(--aui-ink, #ededed);
  --ui-tl-text: var(--aui-muted, #8f8f8f);
  --ui-tl-ray: #ededed;
  --ui-tl-bg: var(--aui-surface, #161618);
  --ui-tl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tl-shine: rgba(255, 255, 255, 0.95);
  --ui-tl-done: #ededed;
}
`;function X(){return n.jsx("div",{className:"stage",children:n.jsx(J,{label:u?"Thinking":"思考"})})}export{X as default};
