import{r as u,j as s}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";function y({title:d=e?"Getting started":"快速入门",steps:o,autoPlay:x=!1,interval:c=2200,onChange:v,className:_}){const[p,g]=u.useState(()=>new Set(o.filter(r=>r.done).map(r=>r.id))),[m,h]=u.useState(x),f=u.useRef(new Set(o.map(r=>r.id))),k=o.map(r=>r.id).join("|");u.useEffect(()=>{const r=o.filter(a=>!f.current.has(a.id));r.forEach(a=>f.current.add(a.id)),r.some(a=>a.done)&&g(a=>new Set([...a,...r.filter(i=>i.done).map(i=>i.id)]))},[k]);const n=o.length,t=o.filter(r=>p.has(r.id)).length,w=n?t/n:0,b=r=>{const a=new Set(p);a.has(r)?a.delete(r):a.add(r),g(a),v?.(o.map(i=>({...i,done:a.has(i.id)})))};return u.useEffect(()=>{if(!m)return;const r=o.find(i=>!p.has(i.id)),a=window.setTimeout(()=>{r?b(r.id):g(new Set(o.filter(i=>i.done).map(i=>i.id)))},r?c:c*2);return()=>clearTimeout(a)},[m,p]),s.jsxs("div",{className:["ui-progress",_].filter(Boolean).join(" "),"data-complete":t===n||void 0,onPointerDown:()=>h(!1),onKeyDown:()=>h(!1),children:[s.jsx("style",{href:"ui-progress-tracker",precedence:"default",children:j}),s.jsxs("div",{className:"ui-progress__head",children:[s.jsx("h3",{className:"ui-progress__title",dir:"auto",title:d,children:d}),s.jsxs("span",{className:"ui-progress__count","aria-hidden":"true",children:[s.jsx("span",{className:"ui-progress__digit",children:l.format(t)},t),"/",l.format(n)]})]}),s.jsx("div",{className:"ui-progress__bar",role:"progressbar","aria-label":d,"aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t,"aria-valuetext":`${e?"":"已完成 "}${l.format(t)}${e?" of ":" / "}${l.format(n)}${e?" done":""}`,children:s.jsx("span",{className:"ui-progress__fill",style:{transform:`scaleX(${w})`},children:s.jsx("span",{className:"ui-progress__shine"},t)})}),s.jsx("ul",{className:"ui-progress__list",children:o.map((r,a)=>{const i=p.has(r.id);return s.jsx("li",{style:{animationDelay:`${180+Math.min(a,12)*90}ms`},children:s.jsxs("button",{type:"button",role:"checkbox","aria-checked":i,className:"ui-progress__step",onClick:()=>b(r.id),children:[s.jsx("span",{className:"ui-progress__check","aria-hidden":"true",children:s.jsx("svg",{viewBox:"0 0 24 24",children:s.jsx("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),s.jsx("span",{className:"ui-progress__label",title:r.label||void 0,children:s.jsx("span",{dir:"auto",children:r.label||" "})}),r.icon&&s.jsx("span",{className:"ui-progress__icon","aria-hidden":"true",children:r.icon})]})},r.id)})})]})}const l=new Intl.NumberFormat("en"),j=`
/* Colors and motion as variables – override them on .ui-progress (see Theming in the docs) */
.ui-progress {
  --ui-pg-card: var(--aui-surface, #ffffff);
  --ui-pg-line: var(--aui-border, #e5e5e5);
  --ui-pg-ink: var(--aui-ink, #171717);
  --ui-pg-muted: var(--aui-muted, #a3a3a3);
  --ui-pg-ring: var(--aui-border-strong, #8f8f8f);
  --ui-pg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pg-track: #f0f0f0;
  --ui-pg-hover: var(--aui-subtle, #f7f7f7);
  --ui-pg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-pg-pop: cubic-bezier(0.34, 1.56, 0.64, 1);

  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  padding: 22px 16px 14px;
  background: var(--ui-pg-card);
  border: 1px solid var(--ui-pg-line);
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.03),
    0 8px 24px rgba(0, 0, 0, 0.035);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-pg-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-progress *,
.ui-progress *::before,
.ui-progress *::after {
  box-sizing: border-box;
}

.ui-progress__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 6px;
}
.ui-progress__title {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.ui-progress__count {
  font-size: 14px;
  color: var(--ui-pg-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progress__digit {
  display: inline-block;
  animation: ui-progress-roll 560ms var(--ui-pg-ease);
}

.ui-progress__bar {
  position: relative;
  height: 8px;
  margin: 16px 6px 12px;
  border-radius: 999px;
  background: var(--ui-pg-track);
  overflow: hidden;
}
.ui-progress__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pg-ink);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pg-ease);
}
.ui-progress__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progress-shine 1400ms ease-out both;
}

.ui-progress__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progress {
  animation: ui-progress-in 520ms var(--ui-pg-ease) both;
}
.ui-progress__list > li {
  position: relative;
  animation: ui-progress-row-in 640ms var(--ui-pg-ease) both;
}

.ui-progress__step {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 9px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 5px);
  background: transparent;
  font: inherit;
  font-size: 15px;
  line-height: 1.45;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-progress__step:hover {
  background: var(--ui-pg-hover);
}
.ui-progress__step:focus-visible {
  outline: 2px solid var(--ui-pg-focus);
  outline-offset: -2px;
}

/* Checkbox: the ring fills and pops, then the tick draws itself */
.ui-progress__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--ui-pg-ring);
  border-radius: 50%;
  background: transparent;
  transition:
    background-color 220ms var(--ui-pg-ease),
    border-color 220ms var(--ui-pg-ease);
}
.ui-progress__check svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--aui-on-primary, #ffffff);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progress__step[aria-checked="true"] .ui-progress__check {
  background: var(--aui-primary, var(--ui-pg-ink));
  border-color: var(--aui-primary, var(--ui-pg-ink));
  animation: ui-progress-pop 560ms var(--ui-pg-ease);
}
.ui-progress__step[aria-checked="true"] .ui-progress__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pg-ease) 160ms;
}

/* Label: grays out while a line strikes through it, line by line */
.ui-progress__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progress__label > span {
  background: linear-gradient(currentColor, currentColor) 0 58% / 0% 1.5px no-repeat;
  transition: background-size 380ms var(--ui-pg-ease);
}
.ui-progress__step[aria-checked="true"] .ui-progress__label {
  color: var(--ui-pg-muted);
}
.ui-progress__step[aria-checked="true"] .ui-progress__label > span {
  background-size: 100% 1.5px;
  transition: background-size 620ms var(--ui-pg-ease) 220ms;
}

.ui-progress__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  transition: opacity 300ms ease;
}
/* Any icon – an svg or an image of any shape – fits its 16px tile */
.ui-progress__icon {
  overflow: hidden;
}
.ui-progress__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progress__step[aria-checked="true"] .ui-progress__icon {
  opacity: 0.45;
}

@keyframes ui-progress-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.06); }
  100% { transform: scale(1); }
}
@keyframes ui-progress-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progress-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progress-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progress-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progress,
  .ui-progress *,
  .ui-progress *::before,
  .ui-progress *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progress {
  --ui-pg-card: var(--aui-surface, #232326);
  --ui-pg-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pg-ink: var(--aui-ink, #ededed);
  --ui-pg-muted: var(--aui-muted, #8f8f8f);
  --ui-pg-ring: var(--aui-border-strong, #6b6b70);
  --ui-pg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pg-track: rgba(255, 255, 255, 0.1);
  --ui-pg-hover: var(--aui-subtle, #2a2a2d);
  box-shadow:
    var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4),
    0 8px 24px rgba(0, 0, 0, 0.35));
}
/* The filled check is light in dark mode, so the tick turns dark */
:where(.dark, [data-theme="dark"]) .ui-progress__check svg { stroke: var(--aui-on-primary, #121213); }
:where(.dark, [data-theme="dark"]) .ui-progress__shine {
  background-image: linear-gradient(90deg, transparent 30%, rgba(255, 255, 255, 0.7) 50%, transparent 70%);
}
`;function P(){return s.jsx("div",{className:"stage",children:s.jsx(y,{items:[{id:"a",label:e?"Sample":"示例",value:"a",href:"#",name:e?"Sample":"示例",title:e?"Sample":"示例",text:e?"Preview text":"预览文字",status:"done",quote:e?"Preview":"预览"}],options:[{label:e?"Sample":"示例",value:"a"}],steps:[{id:"a",label:e?"Step 1":"一步"}],nodes:[{id:"a",label:e?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:e?"Preview":"预览",text:e?"Preview":"预览"}],notifications:[{id:"a",title:e?"Sample":"示例",body:e?"Preview":"预览"}],tips:[{title:e?"Sample":"示例",body:e?"Preview":"预览"}],logos:[e?"A":"甲",e?"B":"乙",e?"C":"丙"],testimonials:[{name:"Ada",quote:e?"Preview":"预览",role:e?"Design":"设计"}],links:[{label:e?"Sample":"示例",href:"#"}],columns:[{id:"a",header:e?"Column":"列",accessorKey:"a"}],data:[{a:e?"Sample":"示例"}],text:e?"Preview text":"预览文字",value:e?"Preview":"预览",label:e?"Sample":"示例",code:"const n = 1",title:e?"Title":"标题",placeholder:e?"Type here":"输入"})})}export{P as default};
