import{r as l,j as t}from"./client-C42KW-Vk.js";import{s as a}from"./stage-i18n-CrbE8SK_.js";function ce({options:s,value:N,defaultValue:X=null,onChange:ee,placeholder:T=a?"Choose…":"请选择…",label:g,hint:H,error:m,optional:ie=!1,size:K="md",disabled:y=!1,name:B,required:ae,id:te,className:se,"aria-label":D,ref:k}){const b=l.useId(),E=te??`${b}-trigger`,R=`${b}-list`,I=`${b}-label`,q=`${b}-message`,O=e=>`${b}-option-${e}`,[re,ne]=l.useState(X),p=N!==void 0?N:re,h=s.find(e=>e.value===p)??null,[n,U]=l.useState(!1),[u,d]=l.useState(-1),[o,W]=l.useState(null),[P,Y]=l.useState(null),j=l.useRef(null),w=l.useRef(null),f=l.useRef({text:"",at:0}),F=!!m,L=z(m)?m:z(H)?H:null,le=pe.includes(K)?K:"md",C=e=>e>=0&&e<s.length&&!s[e].disabled,V=()=>s.findIndex(e=>!e.disabled),oe=()=>{for(let e=s.length-1;e>=0;e--)if(!s[e].disabled)return e;return-1},G=(e,i)=>{for(let r=e+i;r>=0&&r<s.length;r+=i)if(!s[r].disabled)return r;return e},Z=e=>{if(y||!s.length)return;const i=s.findIndex(r=>r.value===p);d(C(i)?i:V()),U(!0)},_=(e=!0)=>{U(!1),Y(null),W(null),e&&j.current?.focus({preventScroll:!0})},M=e=>{if(!C(e))return;const i=s[e];N===void 0&&ne(i.value),i.value!==p&&ee?.(i.value,i),_()},J=()=>{const e=j.current;if(!e)return;const i=e.getBoundingClientRect(),r=4,x=8,S=window.innerHeight-i.bottom-r-x,v=i.top-r-x,c=Math.min(w.current?.scrollHeight??280,288),A=S<Math.min(c,160)&&v>S,Q=Math.max(i.width,180),de=Math.min(Math.max(x,i.left),window.innerWidth-Q-x);W({top:A?i.top-r:i.bottom+r,left:de,width:Q,maxHeight:Math.max(120,Math.min(288,A?v:S)),up:A})};l.useLayoutEffect(()=>{if(!n)return;const e=w.current;e&&"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover(),J();const i=()=>J();return window.addEventListener("resize",i),window.addEventListener("scroll",i,!0),()=>{window.removeEventListener("resize",i),window.removeEventListener("scroll",i,!0),e&&"hidePopover"in e&&e.matches(":popover-open")&&e.hidePopover()}},[n]),l.useEffect(()=>{if(!n)return;const e=i=>{const r=i.target;j.current?.contains(r)||w.current?.contains(r)||_(!1)};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[n]),l.useLayoutEffect(()=>{if(!n||u<0)return;const e=w.current?.querySelector(`[data-index="${u}"]`);e&&(Y({top:e.offsetTop,height:e.offsetHeight}),e.scrollIntoView({block:"nearest"}))},[u,n,o]);const $=e=>{const i=Date.now();f.current.text=i-f.current.at>700?e:f.current.text+e,f.current.at=i;const r=f.current.text.toLowerCase(),x=n?u:s.findIndex(c=>c.value===p),v=[...s.keys()].map(c=>(c+x+(r.length===1?1:0)+s.length)%s.length).find(c=>C(c)&&s[c].label.toLowerCase().startsWith(r));v!==void 0&&(n?d(v):M(v))},ue=e=>{if(!y){if(!n){e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Enter"||e.key===" "?(e.preventDefault(),Z()):e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&$(e.key);return}switch(e.key){case"ArrowDown":e.preventDefault(),d(i=>G(i,1));break;case"ArrowUp":e.preventDefault(),d(i=>G(i,-1));break;case"Home":case"PageUp":e.preventDefault(),d(V());break;case"End":case"PageDown":e.preventDefault(),d(oe());break;case"Enter":case" ":e.preventDefault(),e.key===" "&&Date.now()-f.current.at<700?$(" "):M(u);break;case"Escape":e.preventDefault(),_();break;case"Tab":_(!1);break;default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&$(e.key)}}};return t.jsxs("div",{className:["ui-sel",se].filter(Boolean).join(" "),"data-size":le,"data-open":n||void 0,"data-invalid":F||void 0,"data-disabled":y||void 0,children:[t.jsx("style",{href:"ui-select",precedence:"default",children:xe}),g!=null&&t.jsxs("div",{className:"ui-sel__head",children:[t.jsx("label",{className:"ui-sel__label",id:I,htmlFor:E,children:g}),ie&&t.jsx("span",{className:"ui-sel__optional",children:a?"Optional":"可选"})]}),t.jsxs("button",{ref:e=>{j.current=e,typeof k=="function"?k(e):k&&(k.current=e)},id:E,type:"button",className:"ui-sel__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":n,"aria-controls":R,"aria-activedescendant":n&&u>=0?O(u):void 0,"aria-label":D,"aria-labelledby":D?void 0:g!=null?`${I} ${E}`:void 0,"aria-describedby":L?q:void 0,"aria-invalid":F||void 0,"aria-required":ae||void 0,disabled:y,onClick:()=>n?_():Z(),onKeyDown:ue,children:[h?.icon&&t.jsx("span",{className:"ui-sel__icon","aria-hidden":"true",children:h.icon}),t.jsx("span",{className:"ui-sel__value","data-empty":h?void 0:"",title:h?.label,children:h?h.label:T}),t.jsx("span",{className:"ui-sel__chevron","aria-hidden":"true",children:t.jsx(he,{})})]}),B&&t.jsx("input",{type:"hidden",name:B,value:p??""}),n&&t.jsxs("div",{ref:w,id:R,className:"ui-sel__list",role:"listbox","aria-labelledby":g!=null?I:void 0,"aria-label":g==null?D??T:void 0,popover:"manual","data-up":o?.up||void 0,style:o?{top:o.up?void 0:o.top,bottom:o.up?window.innerHeight-o.top:void 0,left:o.left,width:o.width,maxHeight:o.maxHeight}:void 0,onPointerLeave:()=>d(-1),children:[P&&t.jsx("span",{className:"ui-sel__glow","aria-hidden":"true",style:{transform:`translateY(${P.top}px)`,height:P.height}}),s.map((e,i)=>t.jsxs("div",{id:O(i),className:"ui-sel__option",role:"option","data-index":i,"aria-selected":e.value===p,"aria-disabled":e.disabled||void 0,"data-active":i===u||void 0,onPointerMove:()=>e.disabled||i===u||d(i),onPointerDown:r=>r.preventDefault(),onClick:()=>M(i),children:[e.icon&&t.jsx("span",{className:"ui-sel__icon","aria-hidden":"true",children:e.icon}),t.jsxs("span",{className:"ui-sel__text",children:[t.jsx("span",{className:"ui-sel__option-label",children:e.label}),e.description&&t.jsx("span",{className:"ui-sel__option-hint",children:e.description})]}),t.jsx("span",{className:"ui-sel__check","aria-hidden":"true",children:e.value===p&&t.jsx(fe,{})})]},e.value))]}),L&&t.jsx("p",{className:"ui-sel__message",id:q,"aria-live":z(m)?"polite":void 0,children:L},z(m)?"error":"hint")]})}const pe=["sm","md","lg"],z=s=>s!=null&&typeof s!="boolean"&&s!=="";function he(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"m7 10 5 5 5-5"})})}function fe(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-sel__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const xe=`
/* Colors and motion as variables – override them on .ui-sel (see Theming in the docs) */
.ui-sel {
  --ui-sel-title: var(--aui-ink, #171717);
  --ui-sel-ink: var(--aui-ink, #171717);
  --ui-sel-subtle: var(--aui-muted, #8f8f8f);
  --ui-sel-faint: var(--aui-placeholder, #b5b5b5);
  --ui-sel-icon: var(--aui-muted, #8f8f8f);
  --ui-sel-surface: var(--aui-surface, #ffffff);
  --ui-sel-menu: var(--aui-surface, #ffffff);
  --ui-sel-line: var(--aui-border, #e6e6e8);
  --ui-sel-edge: var(--aui-border-strong, #d4d4d8);
  --ui-sel-edge-open: var(--aui-border-strong, #b4b4bb);
  --ui-sel-glow: #f4f4f5;
  --ui-sel-readonly: #fafafa;
  --ui-sel-shadow-menu: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06);
  --ui-sel-danger: var(--aui-danger, #c4320a);
  --ui-sel-danger-edge: #ff8a7a;
  --ui-sel-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-sel-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sel-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-sel-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-sel[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-sel[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-sel { --fs: 16px; }
  .ui-sel[data-size="sm"] { --h: 36px; }
  .ui-sel[data-size="md"] { --h: 40px; }
  .ui-sel[data-size="lg"] { --h: 44px; }
}

.ui-sel__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-sel__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-sel-title); overflow-wrap: anywhere; cursor: default; }
.ui-sel__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-sel-subtle); }

/* The field: the Text Field's look – white with a 1px gray edge that darkens on hover and while open */
.ui-sel__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-sel-surface);
  box-shadow: 0 0 0 1px var(--ui-sel-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-sel-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-sel__trigger:hover { box-shadow: 0 0 0 1px var(--ui-sel-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel[data-open] .ui-sel__trigger { box-shadow: 0 0 0 1px var(--ui-sel-edge-open), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel__trigger:focus-visible { outline: 2px solid var(--ui-sel-focus); outline-offset: 2px; }
.ui-sel[data-invalid] .ui-sel__trigger { background: var(--ui-sel-danger-wash); box-shadow: 0 0 0 1px var(--ui-sel-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel__trigger:disabled { background: var(--ui-sel-readonly); box-shadow: 0 0 0 1px var(--ui-sel-line); cursor: not-allowed; }
.ui-sel[data-disabled] { opacity: 0.55; }

.ui-sel__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sel__value[data-empty] { color: var(--ui-sel-faint); }
.ui-sel__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-icon); }
.ui-sel__icon > svg, .ui-sel__icon > img { display: block; width: 16px; height: 16px; }
.ui-sel__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-icon); transition: transform 240ms var(--ui-sel-ease); }
.ui-sel[data-open] .ui-sel__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-sel__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-sel-menu);
  box-shadow: var(--ui-sel-shadow-menu);
  color: var(--ui-sel-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-sel-in 200ms var(--ui-sel-ease) both;
}
.ui-sel__list[data-up] { transform-origin: bottom center; }
.ui-sel__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-sel__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-sel-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-sel-ease), height 180ms var(--ui-sel-ease);
}

.ui-sel__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 7px 10px;
  box-sizing: border-box;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-sel__option[aria-disabled] { color: var(--ui-sel-faint); cursor: default; }
.ui-sel__option[aria-disabled] .ui-sel__icon { opacity: 0.5; }
.ui-sel__text { display: grid; flex: 1; min-width: 0; }
.ui-sel__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sel__option[aria-selected="true"] .ui-sel__option-label { font-weight: 500; }
.ui-sel__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-sel-subtle); }
.ui-sel__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-ink); }
.ui-sel__tick { stroke-dasharray: 1; animation: ui-sel-draw 280ms 40ms var(--ui-sel-ease) both; }
@media (pointer: coarse) {
  .ui-sel__option { min-height: 40px; font-size: 15px; }
}

.ui-sel__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-sel-subtle); overflow-wrap: anywhere; animation: ui-sel-message 260ms var(--ui-sel-ease); }
.ui-sel[data-invalid] .ui-sel__message { color: var(--ui-sel-danger); }

@keyframes ui-sel-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-sel__list[data-up] { animation-name: ui-sel-in-up; }
@keyframes ui-sel-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-sel-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-sel-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sel *, .ui-sel__list { animation-duration: 1ms !important; }
  .ui-sel__glow, .ui-sel__chevron, .ui-sel__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sel {
  --ui-sel-title: var(--aui-ink, #ededed);
  --ui-sel-ink: var(--aui-ink, #ededed);
  --ui-sel-subtle: var(--aui-muted, #8b8b92);
  --ui-sel-faint: var(--aui-placeholder, #5c5c63);
  --ui-sel-icon: var(--aui-muted, #8b8b92);
  --ui-sel-surface: var(--aui-surface, #19191b);
  --ui-sel-menu: var(--aui-surface, #19191b);
  --ui-sel-line: var(--aui-border, #2a2a2e);
  --ui-sel-edge: var(--aui-border-strong, #3a3a40);
  --ui-sel-edge-open: var(--aui-border-strong, #4e4e55);
  --ui-sel-glow: #26262a;
  --ui-sel-readonly: #151517;
  --ui-sel-shadow-menu: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6);
  --ui-sel-danger: var(--aui-danger, #ff8a7a);
  --ui-sel-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-sel-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-sel-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function me(){return t.jsx("div",{className:"stage",children:t.jsx(ce,{items:[{id:"a",label:a?"Sample":"示例",value:"a",href:"#",name:a?"Sample":"示例",title:a?"Sample":"示例",text:a?"Preview text":"预览文字",status:"done",quote:a?"Preview":"预览"}],options:[{label:a?"Sample":"示例",value:"a"}],steps:[{id:"a",label:a?"Step 1":"一步"}],nodes:[{id:"a",label:a?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:a?"Preview":"预览",text:a?"Preview":"预览"}],notifications:[{id:"a",title:a?"Sample":"示例",body:a?"Preview":"预览"}],tips:[{title:a?"Sample":"示例",body:a?"Preview":"预览"}],logos:[a?"A":"甲",a?"B":"乙",a?"C":"丙"],testimonials:[{name:"Ada",quote:a?"Preview":"预览",role:a?"Design":"设计"}],links:[{label:a?"Sample":"示例",href:"#"}],columns:[{id:"a",header:a?"Column":"列",accessorKey:"a"}],data:[{a:a?"Sample":"示例"}],text:a?"Preview text":"预览文字",value:a?"Preview":"预览",label:a?"Sample":"示例",code:"const n = 1",title:a?"Title":"标题",placeholder:a?"Type here":"输入"})})}export{me as default};
