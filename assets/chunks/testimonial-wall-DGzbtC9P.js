import{r as m,j as n}from"./client-C42KW-Vk.js";import{s as r}from"./stage-i18n-CrbE8SK_.js";const Z=[1,-.84,1.12],ee=[0,.42,.18],te=(o,c)=>c>0?(o%c+c)%c:0,q=(o,c,g)=>Math.min(g,Math.max(c,o)),ae=o=>(typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(o)[Symbol.iterator]().next().value?.segment:Array.from(o)[0])??"",ie=/^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\.?,?$/i,re=o=>{const c=o.split(/\s+/).filter(Boolean),g=c.filter(v=>new RegExp("^\\p{L}","u").test(v)),b=g.length?g:c,y=b.length>1?b.filter((v,j)=>j===0||!ie.test(v)):b;return(y.length>1?[y[0],y[y.length-1]]:y).map(v=>ae(v).toUpperCase()).join("")||"?"},A=o=>{const c=o.currentTarget,g=c.scrollWidth>c.clientWidth+1||c.scrollHeight>c.clientHeight+1;c.title=g?c.textContent??"":""};function ne({src:o,name:c}){const[g,b]=m.useState(null);return o&&g!==o?n.jsx("img",{className:"ui-tw__avatar",src:o,alt:"",width:36,height:36,loading:"lazy",decoding:"async",draggable:!1,onError:()=>b(o)}):n.jsx("span",{className:"ui-tw__avatar ui-tw__avatar--initials","aria-hidden":"true",children:re(c)})}const se=(o,c)=>Math.min(c,o>=740?3:o>=480?2:1);function oe({items:o,columns:c=3,speed:g=28,pauseOnHover:b=!0,label:y=r?"What customers say":"客户评价",className:C}){const v=m.useRef(null),j=m.useRef([]),z=m.useRef([]),P=m.useRef([]),x=m.useRef([]),T=m.useRef([]),N=m.useRef([]),S=m.useRef([]),[$,W]=m.useState(c),_=Math.max(1,Math.min($,o.length)),[D,O]=m.useState([]),[k,U]=m.useState(!1),R=Array.from({length:_},(a,t)=>o.filter((e,i)=>i%_===t)),L=m.useRef({speed:g,pauseOnHover:b,count:_});L.current={speed:g,pauseOnHover:b,count:_},m.useEffect(()=>{const a=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>U(a.matches);return t(),a.addEventListener("change",t),()=>a.removeEventListener("change",t)},[]),m.useLayoutEffect(()=>{const a=v.current;if(!a)return;const t=()=>W(se(a.clientWidth,c));t();const e=new ResizeObserver(t);return e.observe(a),()=>e.disconnect()},[c]),m.useEffect(()=>{if(k)return;const a=()=>{const e=R.map((i,s)=>{const l=P.current[s],u=j.current[s];if(!l||!u)return 2;const h=u.getBoundingClientRect().height/(u.offsetHeight||1)||1,p=l.getBoundingClientRect().height/h,w=x.current[s]??={y:p*(ee[s]??0),v:0,h:p,drag:null,seek:0};return w.h>0&&p>0&&w.h!==p&&(w.y=w.y/w.h*p),w.h=p,p>0?Math.min(12,Math.ceil(u.clientHeight/p)+1):2});x.current.length=R.length,O(i=>i.length===e.length&&i.every((s,l)=>s===e[l])?i:e)};a();const t=new ResizeObserver(a);for(const e of[...P.current.slice(0,_),...j.current.slice(0,_)])e&&t.observe(e);return()=>t.disconnect()},[k,_,o]),m.useEffect(()=>{const a=v.current;if(k||!a)return;let t=0,e=0,i=!1;const s=u=>{const h=e?Math.min(.05,(u-e)/1e3):0;e=u;const{speed:p,pauseOnHover:w,count:M}=L.current;for(let f=0;f<M;f++){const d=x.current[f],F=z.current[f];if(!d||!F||d.h<=0)continue;const J=M===1?1:Z[f%3],H=N.current[f]||S.current[f]||w&&T.current[f];if(!d.drag){const Y=H?0:p*J,Q=Math.abs(d.v-Y)>Math.max(120,p*2)?.55:H?.32:.7;if(d.v+=(Y-d.v)*(1-Math.exp(-h/Q)),d.y+=d.v*h,d.seek){const E=d.seek*(1-Math.exp(-h/.12));d.y+=E,d.seek=Math.abs(d.seek-E)<.5?0:d.seek-E}}d.y=S.current[f]?q(d.y,-d.h,d.h*2):te(d.y,d.h),F.style.transform=`translate3d(0, ${-(d.h+d.y)}px, 0)`}t=i?requestAnimationFrame(s):0},l=new IntersectionObserver(([u])=>{i=u.isIntersecting,i&&!t&&(e=0,t=requestAnimationFrame(s))});return l.observe(a),()=>{l.disconnect(),cancelAnimationFrame(t)}},[k]);const K=a=>t=>{const e=x.current[a];if(e){if(t.pointerType==="touch"){N.current[a]=!0;return}t.button===0&&(e.drag={id:t.pointerId,lastY:t.clientY,lastT:t.timeStamp,moved:0,captured:!1},e.v=0)}},V=a=>t=>{const e=x.current[a],i=e?.drag;if(!e||!i||i.id!==t.pointerId)return;const s=t.currentTarget,l=s.getBoundingClientRect().height/(s.offsetHeight||1)||1,u=(t.clientY-i.lastY)/l,h=Math.max(1,t.timeStamp-i.lastT)/1e3;i.moved+=Math.abs(u),!i.captured&&i.moved>4&&(i.captured=!0,s.setPointerCapture(t.pointerId),s.setAttribute("data-dragging","")),e.y-=u,e.v=e.v*.6+-u/h*.4,i.lastY=t.clientY,i.lastT=t.timeStamp},I=a=>t=>{N.current[a]=!1;const e=x.current[a],i=e?.drag;if(!(!e||!i||i.id!==t.pointerId)&&(t.timeStamp-i.lastT>80&&(e.v=0),e.v=q(e.v,-2400,2400),e.drag=null,t.currentTarget.removeAttribute("data-dragging"),i.captured)){const s=t.currentTarget,l=u=>{u.preventDefault(),u.stopPropagation()};s.addEventListener("click",l,{capture:!0,once:!0}),setTimeout(()=>s.removeEventListener("click",l,{capture:!0}),0)}},X=a=>t=>{const e=x.current[a],i=j.current[a];if(k||!e||!i||e.h<=0||!t.currentTarget.matches(":focus-visible"))return;const l=t.currentTarget.parentElement.offsetTop,u=t.currentTarget.offsetHeight,h=i.clientHeight,p=Math.min(56,h*.12);e.y=[e.y-e.h,e.y,e.y+e.h].reduce((M,f)=>Math.abs(l-f-h/2)<Math.abs(l-M-h/2)?f:M);const w=l-e.y;u>h-p*2||w<p?e.seek=w-p:w+u>h-p?e.seek=w+u-(h-p):e.seek=0},B=(a,t,e,i)=>{const s=[a.role?.trim(),a.company?.trim()].filter(Boolean).join(" · "),l=a.rating?q(Math.round(a.rating),1,5):0;return n.jsx("li",{className:"ui-tw__item",children:n.jsxs("figure",{className:"ui-tw__card",tabIndex:e?0:void 0,onFocus:e?X(t):void 0,children:[l&&Number.isFinite(l)?n.jsx("div",{className:"ui-tw__stars",role:"img","aria-label":`${r?"Rated ":"评分 "}${l}${r?" out of 5":"，满分 5 分"}`,children:Array.from({length:5},(u,h)=>n.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true","data-on":h<l||void 0,children:n.jsx("path",{d:"M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z"})},h))}):null,a.quote.trim()&&n.jsx("blockquote",{className:"ui-tw__quote",children:n.jsx("p",{dir:"auto",onPointerEnter:A,children:a.quote.trim()})}),n.jsxs("figcaption",{className:"ui-tw__who",children:[n.jsx(ne,{src:a.avatar,name:a.name}),n.jsxs("span",{className:"ui-tw__id",children:[n.jsxs("span",{className:"ui-tw__name",children:[n.jsx("span",{className:"ui-tw__name-text",dir:"auto",onPointerEnter:A,children:a.name.trim()}),a.verified?n.jsxs("svg",{className:"ui-tw__verified",viewBox:"0 0 16 16",role:"img","aria-label":r?"Verified customer":"认证客户",children:[n.jsx("circle",{cx:"8",cy:"8",r:"7"}),n.jsx("path",{d:"M5.2 8.1l1.9 1.9 3.7-3.8",fill:"none",stroke:"var(--ui-tw-card)",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):null]}),s?n.jsx("span",{className:"ui-tw__meta",dir:"auto",onPointerEnter:A,children:s}):null]})]})]})},i)},G=["ui-tw",C].filter(Boolean).join(" ");return n.jsxs(n.Fragment,{children:[n.jsx("style",{href:"ui-testimonial-wall",precedence:"default",children:le}),n.jsxs("div",{ref:v,className:G,role:"region","aria-label":y,"data-cols":_,"data-static":k||void 0,style:{"--ui-tw-cols":_},"data-empty":o.length===0||void 0,children:[o.length===0&&n.jsx("p",{className:"ui-tw__empty",children:r?"No quotes yet":"暂无评价"}),o.length>0&&R.map((a,t)=>k?n.jsx("div",{className:"ui-tw__col",children:n.jsx("ul",{className:"ui-tw__set",children:a.map((e,i)=>B(e,t,!0,String(i)))})},t):n.jsx("div",{ref:e=>{j.current[t]=e},className:"ui-tw__col",onPointerEnter:e=>{e.pointerType!=="touch"&&(T.current[t]=!0)},onPointerLeave:()=>T.current[t]=!1,onPointerDown:K(t),onPointerMove:V(t),onPointerUp:I(t),onPointerCancel:I(t),onFocus:e=>S.current[t]=e.target.matches(":focus-visible"),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||(S.current[t]=!1)},children:n.jsx("div",{ref:e=>{z.current[t]=e},className:"ui-tw__track",style:{transform:`translate3d(0, ${-((x.current[t]?.h??0)+(x.current[t]?.y??0))}px, 0)`},children:Array.from({length:1+Math.max(2,D[t]??2)},(e,i)=>{const s=i===1;return n.jsx("ul",{ref:s?l=>{P.current[t]=l}:void 0,className:"ui-tw__set","aria-hidden":!s||void 0,inert:!s||void 0,children:a.map((l,u)=>B(l,t,s,`${i}-${u}`))},s?"real":i)})})},t))]})]})}const le=`
.ui-tw {
  --ui-tw-card: var(--aui-surface, #ffffff);
  --ui-tw-line: var(--aui-border, #ececec);
  --ui-tw-ink: var(--aui-ink, #171717);
  --ui-tw-text: var(--aui-ink, #404040);
  --ui-tw-muted: var(--aui-muted, #8f8f8f);
  --ui-tw-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tw-star: #a3a3a8;
  --ui-tw-star-off: #e2e2e5;
  --ui-tw-initials: #f0f0f1;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-tw-lift: 0 0 0 1px var(--ui-tw-line), 0 2px 4px rgba(0, 0, 0, 0.03), 0 12px 28px -10px rgba(0, 0, 0, 0.14);
  --ui-tw-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tw-gap: 16px;
  --ui-tw-fade: 96px;
  --ui-tw-dim: 0.62;
  --ui-tw-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(var(--ui-tw-cols, 3), minmax(0, 1fr));
  /* One row exactly as tall as the wall, so a column's height never follows its (repeated) content */
  grid-template-rows: minmax(0, 1fr);
  gap: var(--ui-tw-gap);
  width: 100%;
  min-width: 0;
  height: var(--ui-tw-height, 600px);
  /* Room at the sides for the lifted card's shadow; the wall clips everything else */
  padding-inline: 12px;
  box-sizing: border-box;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}

.ui-tw[data-empty] { display: grid; place-items: center; height: auto; min-height: 160px; -webkit-mask-image: none; mask-image: none; }
.ui-tw__empty { margin: 0; font-size: 14px; color: var(--ui-tw-muted); }

.ui-tw__col {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.ui-tw__col[data-dragging] { cursor: grabbing; }
.ui-tw__track { will-change: transform; }
.ui-tw__set {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Every card carries its gap below, so one set's height is exactly the wrap distance */
.ui-tw__item { margin-bottom: var(--ui-tw-gap); }

.ui-tw__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 18px 20px 18px;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-tw-card);
  box-shadow: var(--ui-tw-shadow);
  color: var(--ui-tw-text);
  transition: transform 320ms var(--ui-tw-ease), box-shadow 320ms var(--ui-tw-ease), opacity 320ms var(--ui-tw-ease);
}
.ui-tw__card:focus { outline: none; }
.ui-tw__card:focus-visible { outline: 2px solid var(--ui-tw-focus); outline-offset: 2px; }

.ui-tw__stars { display: flex; gap: 2px; margin-bottom: -4px; }
.ui-tw__stars svg { width: 13px; height: 13px; fill: var(--ui-tw-star-off); }
.ui-tw__stars svg[data-on] { fill: var(--ui-tw-star); }

.ui-tw__quote { margin: 0; }
.ui-tw__quote p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  letter-spacing: -0.006em;
  text-wrap: pretty;
  overflow-wrap: break-word;
  /* Line breaks in a quote are kept; very long quotes stop at ten lines so a card never outgrows the wall */
  white-space: pre-line;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  line-clamp: 10;
  overflow: hidden;
}

.ui-tw__who { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-tw__avatar {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--ui-tw-initials);
  /* A hairline ring keeps light photos from melting into the card */
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
  pointer-events: none;
}
.ui-tw__avatar--initials {
  display: grid;
  place-items: center;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--ui-tw-muted);
}
.ui-tw__id { display: grid; gap: 1px; min-width: 0; }
.ui-tw__name {
  display: flex;
  /* Top-aligned, so the check stays on the first line when a long name wraps */
  align-items: flex-start;
  gap: 5px;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-tw-ink);
}
/* The name identifies the person: it wraps to a second line (an email-like name breaks anywhere) and only then is cut */
.ui-tw__name-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.ui-tw__verified { flex: none; margin-top: 2px; width: 14px; height: 14px; fill: var(--ui-tw-faint); }
/* Role and company wrap once at most, then end in an ellipsis */
.ui-tw__meta {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-tw-muted);
}

/* Hover: the card under the pointer lifts a little, the rest of the wall steps back */
@media (hover: hover) {
  .ui-tw__col:not([data-dragging]) .ui-tw__card:hover { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }
  .ui-tw:has(.ui-tw__col:not([data-dragging]) .ui-tw__card:hover) .ui-tw__card:not(:hover) { opacity: var(--ui-tw-dim); }
}
/* Keyboard focus gets the same lift */
.ui-tw__card:focus-visible { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }

/* Narrow walls (one column on phones): roomier, more readable quotes */
@container (max-width: 479px) {
  .ui-tw__card { padding: 18px 18px 18px; }
  .ui-tw__quote p { font-size: 15px; line-height: 1.58; }
}
@container (max-width: 739px) {
  .ui-tw__col { --ui-tw-gap: 14px; }
}

/* Reduced motion: a static masonry that shows every quote – no fixed height, no fade */
.ui-tw[data-static] {
  height: auto;
  grid-template-rows: auto;
  overflow: visible;
  -webkit-mask-image: none;
  mask-image: none;
}
.ui-tw[data-static] .ui-tw__col { height: auto; cursor: auto; user-select: auto; -webkit-user-select: auto; }

@media (prefers-reduced-motion: reduce) {
  .ui-tw__card { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tw {
  --ui-tw-card: var(--aui-surface, #19191b);
  --ui-tw-line: var(--aui-border, #2a2a2e);
  --ui-tw-ink: var(--aui-ink, #ededed);
  --ui-tw-text: var(--aui-ink, #c8c8cc);
  --ui-tw-muted: var(--aui-muted, #8b8b92);
  --ui-tw-faint: var(--aui-placeholder, #6b6b72);
  --ui-tw-star: #7a7a82;
  --ui-tw-star-off: #2f2f34;
  --ui-tw-initials: #232327;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line));
  --ui-tw-lift: 0 0 0 1px #34343a, 0 12px 28px -10px rgba(0, 0, 0, 0.6);
  --ui-tw-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tw__avatar { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06); }
`;function he(){return n.jsx("div",{className:"stage",children:n.jsx(oe,{items:[{id:"a",label:r?"Sample":"示例",value:"a",href:"#",name:r?"Sample":"示例",title:r?"Sample":"示例",text:r?"Preview text":"预览文字",status:"done",quote:r?"Preview":"预览"}],options:[{label:r?"Sample":"示例",value:"a"}],steps:[{id:"a",label:r?"Step 1":"一步"}],nodes:[{id:"a",label:r?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:r?"Preview":"预览",text:r?"Preview":"预览"}],notifications:[{id:"a",title:r?"Sample":"示例",body:r?"Preview":"预览"}],tips:[{title:r?"Sample":"示例",body:r?"Preview":"预览"}],logos:[r?"A":"甲",r?"B":"乙",r?"C":"丙"],testimonials:[{name:"Ada",quote:r?"Preview":"预览",role:r?"Design":"设计"}],links:[{label:r?"Sample":"示例",href:"#"}],columns:[{id:"a",header:r?"Column":"列",accessorKey:"a"}],data:[{a:r?"Sample":"示例"}],text:r?"Preview text":"预览文字",value:r?"Preview":"预览",label:r?"Sample":"示例",code:"const n = 1",title:r?"Title":"标题",placeholder:r?"Type here":"输入"})})}export{he as default};
