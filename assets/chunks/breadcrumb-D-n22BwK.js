import{r as h,j as i}from"./client-C42KW-Vk.js";import{s as t}from"./stage-i18n-CrbE8SK_.js";function M({items:r,separator:n="chevron",maxItems:o=4,className:d,"aria-label":b=t?"Breadcrumb":"面包屑导航",ref:f,...x}){const m=h.useRef(null),l=r.length,g=l>Math.max(2,o)?l-Math.max(2,o):0,[e,a]=h.useState(0),[,s]=h.useState(0),u=r.map(c=>c.label).join("\0")+`|${o}`,[y,S]=h.useState(u);y!==u&&(S(u),a(0));const w=Math.min(Math.max(0,l-2),g+e),E=r.slice(1,1+w);if(h.useLayoutEffect(()=>{const c=m.current;!c||w>=l-2||P(c)>c.clientWidth+1&&a(p=>p+1)}),h.useEffect(()=>{const c=m.current;if(!c||typeof ResizeObserver>"u")return;let p=c.clientWidth;const _=new ResizeObserver(()=>{Math.abs(c.clientWidth-p)<1||(p=c.clientWidth,a(0),s(p))});return _.observe(c),()=>_.disconnect()},[l===0]),l===0)return null;const j=c=>i.jsx("li",{className:"ui-bcr__sep",role:"presentation","aria-hidden":"true",children:n==="slash"?"/":n==="chevron"?i.jsx($,{}):n},c),v=[];return r.forEach((c,p)=>{if(p>0&&p<=w){p===1&&(v.push(j("s-more")),v.push(i.jsx("li",{className:"ui-bcr__item",children:i.jsx(L,{items:E})},"more")));return}p>0&&v.push(j(`s-${p}`));const _=p===l-1;v.push(i.jsx("li",{className:"ui-bcr__item","data-current":_||void 0,children:i.jsx(N,{item:c,current:_})},`${p}-${c.label}`))}),i.jsxs("nav",{...x,ref:f,"aria-label":b,className:["ui-bcr",d].filter(Boolean).join(" "),"data-tight":w>=l-2&&l>2?"":void 0,children:[i.jsx("style",{href:"ui-breadcrumb",precedence:"default",children:I}),i.jsx("ol",{ref:m,className:"ui-bcr__list",children:v})]})}function N({item:r,current:n}){const o=i.jsxs(i.Fragment,{children:[r.icon!=null&&i.jsx("span",{className:"ui-bcr__icon","aria-hidden":"true",children:i.jsx(C,{icon:r.icon})}),i.jsx("span",{className:"ui-bcr__label","data-label":"",dir:"auto",children:r.label})]});return n?i.jsx("span",{className:"ui-bcr__current","aria-current":"page",onPointerEnter:k(r.label),children:o}):r.href?i.jsx("a",{className:"ui-bcr__link",href:r.href,onClick:r.onClick,onPointerEnter:k(r.label),children:o}):r.onClick?i.jsx("button",{type:"button",className:"ui-bcr__link",onClick:r.onClick,onPointerEnter:k(r.label),children:o}):i.jsx("span",{className:"ui-bcr__link","data-static":"",onPointerEnter:k(r.label),children:o})}const k=r=>n=>{const o=n.currentTarget.querySelector("[data-label]");o&&(o.scrollWidth>o.clientWidth+1?n.currentTarget.title=r:n.currentTarget.removeAttribute("title"))};function P(r){let n=0;for(const o of Array.from(r.children)){const d=o.querySelector("[data-label]"),b=o.getBoundingClientRect().width;n+=d?b-d.getBoundingClientRect().width+Math.min(d.scrollWidth,A):b}return n}const A=200;function L({items:r}){const n=h.useId(),[o,d]=h.useState(!1),b=h.useRef(null),f=h.useRef(null),x=()=>Array.from(f.current?.querySelectorAll("[role='menuitem']")??[]),m=e=>{d(!1),e&&b.current?.focus({preventScroll:!0})};h.useLayoutEffect(()=>{const e=f.current,a=b.current;if(!o||!e||!a)return;"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover();const s=()=>W(e,a.getBoundingClientRect());return s(),x()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}},[o]),h.useEffect(()=>{if(!o)return;const e=a=>{const s=a.target;!f.current?.contains(s)&&!b.current?.contains(s)&&d(!1)};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[o]);const l=e=>{const a=x(),s=a.indexOf(document.activeElement),u=y=>a[(y+a.length)%a.length]?.focus();if(e.key==="ArrowDown")u(s+1);else if(e.key==="ArrowUp")u(s-1);else if(e.key==="Home")u(0);else if(e.key==="End")u(a.length-1);else if(e.key==="Escape")m(!0);else return e.key==="Tab"?d(!1):void 0;e.preventDefault(),e.stopPropagation()},g=e=>a=>{e.onClick?.(a),m(!e.href)};return i.jsxs(i.Fragment,{children:[i.jsx("button",{ref:b,type:"button",className:"ui-bcr__more","aria-label":r.length===1?t?"Show 1 more crumb":"再显示 1 级路径":`${t?"Show ":"再显示 "}${r.length}${t?" more crumbs":" 级路径"}`,"aria-haspopup":"menu","aria-expanded":o,"aria-controls":o?`${n}-menu`:void 0,title:r.map(e=>e.label).join(" / "),onClick:()=>d(e=>!e),onKeyDown:e=>{e.key==="ArrowDown"&&!o&&(e.preventDefault(),d(!0))},children:i.jsx(z,{})}),o&&i.jsx("div",{ref:f,id:`${n}-menu`,className:"ui-bcr__menu",role:"menu","aria-label":t?"More crumbs":"更多导航层级",popover:"manual",onKeyDown:l,children:r.map((e,a)=>{const s=i.jsxs(i.Fragment,{children:[i.jsx("span",{className:"ui-bcr__menu-icon","aria-hidden":"true",children:e.icon!=null?i.jsx(C,{icon:e.icon}):i.jsx(B,{})}),i.jsx("span",{className:"ui-bcr__menu-label",dir:"auto",children:e.label})]}),u={"--depth":Math.min(a,3)};return e.href?i.jsx("a",{role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:u,href:e.href,title:e.label,onClick:g(e),children:s},a):i.jsx("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:u,title:e.label,"aria-disabled":e.onClick?void 0:!0,onClick:e.onClick?g(e):void 0,children:s},a)})})]})}function W(r,n){const b=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight;r.style.maxHeight="";const x=r.offsetWidth,m=r.offsetHeight,l=f-n.bottom-6-8,g=n.top-6-8,e=l>=m||l>=g,a=Math.max(120,Math.min(m,e?l:g));let u=getComputedStyle(r).direction==="rtl"?n.right-x:n.left-4;u=Math.min(Math.max(8,u),b-8-x),r.style.top=`${Math.round(e?n.bottom+6:n.top-6-a)}px`,r.style.left=`${Math.round(u)}px`,m>a&&(r.style.maxHeight=`${a}px`),r.dataset.side=e?"bottom":"top"}const T=r=>Array.isArray(r)&&r.length>0&&r.every(n=>Array.isArray(n)&&typeof n[0]=="string");function C({icon:r}){return T(r)?i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:r.map(([n,{key:o,...d}],b)=>h.createElement(n,{...d,key:String(o??b)}))}):i.jsx(i.Fragment,{children:r})}function $(){return i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:i.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function z(){return i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:i.jsx("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function B(){return i.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[i.jsx("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),i.jsx("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}const I=`
/* Colors as variables – override them on .ui-bcr (see Theming in the docs) */
.ui-bcr {
  --ui-bcr-ink: var(--aui-ink, #171717);
  --ui-bcr-muted: var(--aui-muted, #737373);
  --ui-bcr-faint: var(--aui-placeholder, #c4c4c4);
  --ui-bcr-wash: #f0f0f0;
  --ui-bcr-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-bcr-text: var(--aui-ink, #262626);
  --ui-bcr-icon: var(--aui-muted, #8f8f8f);
  --ui-bcr-glow: #f4f4f5;
  --ui-bcr-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-bcr-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-bcr-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-bcr-radius: calc(var(--aui-radius-sm, 5px) + 1px);

  display: block;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-bcr-muted);
  -webkit-font-smoothing: antialiased;
}
.ui-bcr *, .ui-bcr *::before, .ui-bcr *::after { box-sizing: border-box; }

/* One line; the crumbs shorten before anything wraps */
.ui-bcr__list {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  white-space: nowrap;
}
/* The other crumbs keep their names (each capped at 200px, and folded into … when the row is short); only the
   current page shortens to fit */
.ui-bcr__item { display: flex; flex: none; align-items: center; min-width: 0; }
.ui-bcr__item[data-current] { flex: 0 1 auto; }

.ui-bcr__sep {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 20px;
  padding: 0 2px;
  color: var(--ui-bcr-faint);
  user-select: none;
}
.ui-bcr__sep > svg { display: block; width: 14px; height: 14px; }
.ui-bcr__sep > svg:dir(rtl) { transform: scaleX(-1); }

/* The links: quiet text that turns to ink on hover */
.ui-bcr__link,
.ui-bcr__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcr-radius);
  background: none;
  font: inherit;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.ui-bcr__link { cursor: pointer; transition: color 120ms ease; }
.ui-bcr__link[data-static] { cursor: default; }
.ui-bcr__link:not([data-static]):hover { color: var(--ui-bcr-ink); }
.ui-bcr__link:focus-visible,
.ui-bcr__more:focus-visible { outline: 2px solid var(--ui-bcr-focus); outline-offset: 2px; }
.ui-bcr__current { font-weight: 500; color: var(--ui-bcr-ink); cursor: default; animation: ui-bcr-in 260ms var(--ui-bcr-ease) both; }

/* Long names shorten with … – the full one on hover */
.ui-bcr__label { min-width: 0; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-bcr__current .ui-bcr__label { max-width: none; }
.ui-bcr__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-bcr__icon > svg, .ui-bcr__icon > img { display: block; width: 14px; height: 14px; }

/* The … for the folded crumbs */
.ui-bcr__more {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcr-radius);
  background: none;
  color: var(--ui-bcr-muted);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcr__more:hover, .ui-bcr__more[aria-expanded="true"] { background: var(--ui-bcr-wash); color: var(--ui-bcr-ink); }
.ui-bcr__more > svg { display: block; width: 16px; height: 16px; }

/* The menu with the folded crumbs: the Dropdown Menu's card in the top layer */
.ui-bcr__menu {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  box-sizing: border-box;
  min-width: 180px;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-bcr-surface);
  box-shadow: var(--ui-bcr-shadow);
  color: var(--ui-bcr-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-bcr-menu 220ms var(--ui-bcr-ease) both;
}
.ui-bcr__menu::backdrop { display: none; }
.ui-bcr__menu[data-side="top"] { transform-origin: bottom left; animation-name: ui-bcr-menu-up; }
.ui-bcr__menu-item {
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  margin: 0;
  padding: 0 10px 0 calc(10px + var(--depth, 0) * 12px);
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 5px) + 4px);
  background: none;
  font: inherit;
  color: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcr__menu-item:hover:not([aria-disabled]), .ui-bcr__menu-item:focus { background: var(--ui-bcr-glow); color: var(--ui-bcr-ink); outline: none; }
.ui-bcr__menu-item:focus-visible { outline: 2px solid var(--ui-bcr-focus); outline-offset: -2px; }
.ui-bcr__menu-item[aria-disabled] { cursor: default; }
.ui-bcr__menu-icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-bcr-icon); }
.ui-bcr__menu-icon > svg, .ui-bcr__menu-icon > img { display: block; width: 16px; height: 16px; }
.ui-bcr__menu-icon > svg:dir(rtl) { transform: scaleX(-1); }
.ui-bcr__menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

@keyframes ui-bcr-in { from { opacity: 0; transform: translateX(-4px); } }
@keyframes ui-bcr-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-bcr-menu-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: crumbs and rows a finger can hit, without moving the text */
@media (pointer: coarse) {
  .ui-bcr__link:not([data-static]) { position: relative; }
  .ui-bcr__link:not([data-static])::after { content: ""; position: absolute; inset: -10px -4px; }
  .ui-bcr__more::after { content: ""; position: absolute; inset: -8px -6px; }
  .ui-bcr__menu-item { min-height: 42px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-bcr__current, .ui-bcr__menu { animation: none; }
  .ui-bcr__link, .ui-bcr__more, .ui-bcr__menu-item { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bcr {
  --ui-bcr-ink: var(--aui-ink, #ededed);
  --ui-bcr-muted: var(--aui-muted, #8f8f8f);
  --ui-bcr-faint: var(--aui-placeholder, #52525b);
  --ui-bcr-wash: rgba(255, 255, 255, 0.06);
  --ui-bcr-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-bcr-text: var(--aui-ink, #e4e4e7);
  --ui-bcr-icon: var(--aui-muted, #8b8b92);
  --ui-bcr-glow: #26262a;
  --ui-bcr-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-bcr-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;function q(){return i.jsx("div",{className:"stage",children:i.jsx(M,{items:[{id:"a",label:t?"Sample":"示例",value:"a",href:"#",name:t?"Sample":"示例",title:t?"Sample":"示例",text:t?"Preview text":"预览文字",status:"done",quote:t?"Preview":"预览"}],options:[{label:t?"Sample":"示例",value:"a"}],steps:[{id:"a",label:t?"Step 1":"一步"}],nodes:[{id:"a",label:t?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:t?"Preview":"预览",text:t?"Preview":"预览"}],notifications:[{id:"a",title:t?"Sample":"示例",body:t?"Preview":"预览"}],tips:[{title:t?"Sample":"示例",body:t?"Preview":"预览"}],logos:[t?"A":"甲",t?"B":"乙",t?"C":"丙"],testimonials:[{name:"Ada",quote:t?"Preview":"预览",role:t?"Design":"设计"}],links:[{label:t?"Sample":"示例",href:"#"}],columns:[{id:"a",header:t?"Column":"列",accessorKey:"a"}],data:[{a:t?"Sample":"示例"}],text:t?"Preview text":"预览文字",value:t?"Preview":"预览",label:t?"Sample":"示例",code:"const n = 1",title:t?"Title":"标题",placeholder:t?"Type here":"输入"})})}export{q as default};
