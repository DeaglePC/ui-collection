import{r as o,j as i}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";const u=new Intl.NumberFormat("en-US");function F({page:l,onPageChange:t,total:s,pageSize:h=20,pageCount:g,pageSizes:m,onPageSizeChange:w,siblings:N=1,compact:v=!1,disabled:d=!1,className:E,"aria-label":I=e?"Pagination":"分页",ref:b,...S}){const T=o.useId(),f=Math.max(1,Math.floor(h)||1),p=s!=null&&Number.isFinite(s)?Math.max(0,Math.floor(s)):null,c=Math.max(1,p!=null?Math.ceil(p/f):Math.floor(g??1)||1),n=Math.min(c,Math.max(1,Math.floor(l)||1)),P=Math.max(0,Math.floor(N)||0),x=o.useRef(null),[z,k]=o.useState(!1),C=o.useRef(0),y=`${c}|${P}|${v}`,[W,L]=o.useState(y);W!==y&&(L(y),k(!1)),o.useLayoutEffect(()=>{const a=x.current;!a||z||v||a.scrollWidth>a.clientWidth+1&&(C.current=a.clientWidth,k(!0))}),o.useEffect(()=>{const a=x.current;if(!a||typeof ResizeObserver>"u")return;const r=new ResizeObserver(()=>{a.clientWidth>C.current+1&&k(!1)});return r.observe(a),()=>r.disconnect()},[]);const j=o.useRef(!1);o.useLayoutEffect(()=>{j.current&&(j.current=!1,x.current?.querySelector(`[data-page="${n}"]`)?.focus({preventScroll:!0}))},[n]);const M=(a,r=!1)=>{if(d)return;const _=Math.min(c,Math.max(1,a));_!==n&&(j.current=r&&!!x.current?.contains(document.activeElement),t(_))},A=p===0?0:(n-1)*f+1,q=p==null?0:Math.min(n*f,p),B=!v&&!z,R=m?.length?[...new Set([...m,f])].filter(a=>a>0).sort((a,r)=>a-r):null;return i.jsxs("nav",{...S,ref:a=>{x.current=a,typeof b=="function"?b(a):b&&(b.current=a)},"aria-label":I,className:["ui-pgn",E].filter(Boolean).join(" "),"data-disabled":d||void 0,style:{...S.style,"--ui-pgn-digits":u.format(c).length},children:[i.jsx("style",{href:"ui-pagination",precedence:"default",children:U}),i.jsxs("div",{className:"ui-pgn__info",children:[R&&i.jsxs("label",{className:"ui-pgn__size",children:[i.jsx("span",{className:"ui-pgn__size-label",children:e?"Rows per page":"每页行数"}),i.jsxs("span",{className:"ui-pgn__select",children:[i.jsx("select",{id:`${T}-size`,value:f,disabled:d,onChange:a=>{const r=Number(a.target.value);w?.(r);const _=Math.floor((n-1)*f/r)+1;_!==n&&t(_)},children:R.map(a=>i.jsx("option",{value:a,children:u.format(a)},a))}),i.jsx(O,{})]})]}),i.jsx("span",{className:"ui-pgn__range","aria-live":"polite","aria-atomic":"true",children:p!=null?p===0?e?"0 of 0":"0 / 0":i.jsxs(i.Fragment,{children:[u.format(A),"–",u.format(q)," ",i.jsx("span",{className:"ui-pgn__of",children:e?"of":"共"})," ",u.format(p)]}):i.jsxs(i.Fragment,{children:[e?"Page ":"页 ",u.format(n)," ",i.jsx("span",{className:"ui-pgn__of",children:e?"of":"共"})," ",u.format(c)]})})]}),i.jsxs("ul",{className:"ui-pgn__pages",children:[i.jsx("li",{children:i.jsx("button",{type:"button",className:"ui-pgn__step","aria-label":e?"Previous page":"上一页","aria-disabled":d||n<=1||void 0,onClick:()=>M(n-1),children:i.jsx($,{dir:"left"})})}),B&&D(n,c,P).map((a,r)=>a===0?i.jsx("li",{className:"ui-pgn__gap","aria-hidden":"true",children:"…"},r):i.jsx("li",{children:i.jsx("button",{type:"button",className:"ui-pgn__num","data-page":a,"aria-label":`${e?"Page ":"第 "}${u.format(a)}${e?"":" 页"}`,"aria-current":a===n?"page":void 0,"aria-disabled":d||void 0,onClick:()=>M(a,!0),children:u.format(a)})},r)),i.jsx("li",{children:i.jsx("button",{type:"button",className:"ui-pgn__step","aria-label":e?"Next page":"下一页","aria-disabled":d||n>=c||void 0,onClick:()=>M(n+1),children:i.jsx($,{dir:"right"})})})]})]})}function D(l,t,s){const h=2*s+5,g=(m,w)=>Array.from({length:w-m+1},(N,v)=>m+v);return t<=h?g(1,t):l-s<=3?[...g(1,h-2),0,t]:l+s>=t-2?[1,0,...g(t-(h-3),t)]:[1,0,...g(l-s,l+s),0,t]}function $({dir:l}){return i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:i.jsx("path",{d:l==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function O(){return i.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:i.jsx("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}const U=`
/* Colors as variables – override them on .ui-pgn (see Theming in the docs) */
.ui-pgn {
  --ui-pgn-ink: var(--aui-ink, #171717);
  --ui-pgn-text: #404040;
  --ui-pgn-muted: var(--aui-muted, #737373);
  --ui-pgn-faint: var(--aui-placeholder, #a3a3a3);
  --ui-pgn-wash: #f0f0f0;
  --ui-pgn-active: var(--aui-subtle, #ebebeb);
  --ui-pgn-surface: var(--aui-surface, #ffffff);
  --ui-pgn-surface-hover: #fafafa;
  --ui-pgn-line: var(--aui-border, #e5e5e5);
  --ui-pgn-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-pgn-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pgn-radius: calc(var(--aui-radius, 12px) - 2px);
  --ui-pgn-h: 32px;

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--ui-pgn-muted);
  white-space: nowrap;
  -webkit-font-smoothing: antialiased;
}
.ui-pgn *, .ui-pgn *::before, .ui-pgn *::after { box-sizing: border-box; }
.ui-pgn svg { display: block; flex: none; }

.ui-pgn__info { display: flex; align-items: center; gap: 16px; min-width: 0; }
.ui-pgn__range { color: var(--ui-pgn-text); }
.ui-pgn__of { color: var(--ui-pgn-muted); }

/* Rows per page: a quiet label and a small white field – the browser's own list opens from it */
.ui-pgn__size { display: inline-flex; align-items: center; gap: 8px; cursor: default; }
.ui-pgn__select { position: relative; display: inline-flex; align-items: center; }
.ui-pgn__select > select {
  appearance: none;
  height: var(--ui-pgn-h);
  margin: 0;
  padding: 0 28px 0 11px;
  border: 1px solid var(--ui-pgn-line);
  border-radius: var(--ui-pgn-radius);
  background: var(--ui-pgn-surface);
  box-shadow: var(--ui-pgn-shadow);
  font: inherit;
  font-weight: 500;
  color: var(--ui-pgn-ink);
  cursor: pointer;
  transition: background-color 140ms ease;
}
.ui-pgn__select > select:hover:not(:disabled) { background: var(--ui-pgn-surface-hover); }
.ui-pgn__select > svg { position: absolute; right: 9px; width: 14px; height: 14px; color: var(--ui-pgn-muted); pointer-events: none; }
.ui-pgn__select > select:dir(rtl) { padding: 0 11px 0 28px; }
.ui-pgn__select > select:dir(rtl) + svg { right: auto; left: 9px; }

/* The arrows and the numbers: one row, every number as wide as the longest */
.ui-pgn__pages { display: flex; align-items: center; gap: 4px; margin: 0 0 0 auto; padding: 0; list-style: none; }
.ui-pgn__pages > li { display: flex; }
.ui-pgn__num,
.ui-pgn__step {
  position: relative;
  display: inline-grid;
  place-items: center;
  height: var(--ui-pgn-h);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-pgn-radius);
  background: none;
  font: inherit;
  color: var(--ui-pgn-text);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-pgn__num { min-width: max(var(--ui-pgn-h), calc(var(--ui-pgn-digits, 1) * 1ch + 16px)); padding: 0 8px; }
.ui-pgn__step { width: var(--ui-pgn-h); border: 1px solid var(--ui-pgn-line); background: var(--ui-pgn-surface); box-shadow: var(--ui-pgn-shadow); color: var(--ui-pgn-muted); }
.ui-pgn__step > svg { width: 16px; height: 16px; }
.ui-pgn__step > svg:dir(rtl) { transform: scaleX(-1); }
.ui-pgn__num:hover:not([aria-disabled]) { background: var(--ui-pgn-wash); color: var(--ui-pgn-ink); }
.ui-pgn__step:hover:not([aria-disabled]) { background: var(--ui-pgn-surface-hover); color: var(--ui-pgn-ink); }
/* The page you're on: a gray fill, like an active tab */
.ui-pgn__num[aria-current="page"],
.ui-pgn__num[aria-current="page"]:hover { background: var(--ui-pgn-active); color: var(--ui-pgn-ink); font-weight: 500; cursor: default; }
.ui-pgn__step[aria-disabled] { opacity: 0.45; box-shadow: none; cursor: default; }
.ui-pgn__num:focus-visible,
.ui-pgn__step:focus-visible,
.ui-pgn__select > select:focus-visible { outline: 2px solid var(--ui-pgn-focus); outline-offset: 2px; }
.ui-pgn__select > select:focus:not(:focus-visible) { outline: none; }
.ui-pgn__gap { display: grid; place-items: center; min-width: 20px; height: var(--ui-pgn-h); color: var(--ui-pgn-faint); user-select: none; }

/* While rows load: everything stays, nothing can be pressed */
.ui-pgn[data-disabled] .ui-pgn__pages,
.ui-pgn[data-disabled] .ui-pgn__size { opacity: 0.5; }
.ui-pgn[data-disabled] button { cursor: default; }
.ui-pgn[data-disabled] .ui-pgn__num[aria-current="page"] { background: var(--ui-pgn-active); }

/* Touch screens: every number and arrow a finger can hit */
@media (pointer: coarse) {
  .ui-pgn { --ui-pgn-h: 40px; font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pgn__num, .ui-pgn__step, .ui-pgn__select > select { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pgn {
  --ui-pgn-ink: var(--aui-ink, #ededed);
  --ui-pgn-text: #d4d4d8;
  --ui-pgn-muted: var(--aui-muted, #8f8f8f);
  --ui-pgn-faint: var(--aui-placeholder, #5c5c63);
  --ui-pgn-wash: rgba(255, 255, 255, 0.06);
  --ui-pgn-active: var(--aui-subtle, rgba(255, 255, 255, 0.1));
  --ui-pgn-surface: var(--aui-surface, #232326);
  --ui-pgn-surface-hover: #2a2a2d;
  --ui-pgn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-pgn-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-pgn-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;function X(){return i.jsx("div",{className:"stage",children:i.jsx(F,{items:[{id:"a",label:e?"Sample":"示例",value:"a",href:"#",name:e?"Sample":"示例",title:e?"Sample":"示例",text:e?"Preview text":"预览文字",status:"done",quote:e?"Preview":"预览"}],options:[{label:e?"Sample":"示例",value:"a"}],steps:[{id:"a",label:e?"Step 1":"一步"}],nodes:[{id:"a",label:e?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:e?"Preview":"预览",text:e?"Preview":"预览"}],notifications:[{id:"a",title:e?"Sample":"示例",body:e?"Preview":"预览"}],tips:[{title:e?"Sample":"示例",body:e?"Preview":"预览"}],logos:[e?"A":"甲",e?"B":"乙",e?"C":"丙"],testimonials:[{name:"Ada",quote:e?"Preview":"预览",role:e?"Design":"设计"}],links:[{label:e?"Sample":"示例",href:"#"}],columns:[{id:"a",header:e?"Column":"列",accessorKey:"a"}],data:[{a:e?"Sample":"示例"}],text:e?"Preview text":"预览文字",value:e?"Preview":"预览",label:e?"Sample":"示例",code:"const n = 1",title:e?"Title":"标题",placeholder:e?"Type here":"输入"})})}export{X as default};
