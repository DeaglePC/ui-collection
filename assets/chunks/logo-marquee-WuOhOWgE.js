import{r as m,j as n}from"./client-C42KW-Vk.js";import{s as v}from"./stage-i18n-CrbE8SK_.js";function ee(s){const u=s.trim();return u?((typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(u)[Symbol.iterator]().next().value?.segment:Array.from(u)[0])??"?").toLocaleUpperCase():"?"}function te({logo:s,named:u}){const[p,b]=m.useState(!1),_=s.svg??(s.src&&!p?n.jsx("img",{src:s.src,alt:"",draggable:!1,onError:()=>b(!0)}):null);return!_&&u?null:n.jsx("span",{className:"ui-lm__mark","aria-hidden":"true",children:_??n.jsx("span",{className:"ui-lm__tile",children:ee(s.name)})})}const re=(s,u)=>u>0?(s%u+u)%u:0,ie=(s,u,p)=>Math.min(p,Math.max(u,s));function ae({logos:s,speed:u=40,direction:p="left",rows:b=1,gap:_=56,pauseOnHover:N=!0,grayscale:D=!0,labels:w="none",label:z=v?"Logos of companies using the product":"使用该产品的公司标志",className:q}){const T=m.useRef(null),E=m.useRef([]),y=m.useRef([]),k=m.useRef([]),h=m.useRef([]),j=m.useRef(!1),M=m.useRef(!1),[B,X]=m.useState([]),[f,O]=m.useState(!1),x=b===2&&s.length>1?[{logos:s.filter((t,e)=>e%2===0),dir:p==="left"?1:-1},{logos:s.filter((t,e)=>e%2===1),dir:p==="left"?-1:1}]:[{logos:s,dir:p==="left"?1:-1}],A=m.useRef({speed:u,pauseOnHover:N,split:x});A.current={speed:u,pauseOnHover:N,split:x},m.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)"),e=()=>O(t.matches);return e(),t.addEventListener("change",e),()=>t.removeEventListener("change",e)},[]),m.useEffect(()=>{if(f)return;const t=()=>{const r=x.map((i,a)=>{const l=y.current[a],c=k.current[a];if(!l||!c)return 2;const d=l.getBoundingClientRect().width,g=h.current[a]??={x:a*d*.5,v:0,w:d,drag:null,seek:0};return g.w>0&&d>0&&g.w!==d&&(g.x=g.x/g.w*d),g.w=d,d>0?Math.ceil(c.clientWidth/d)+1:2});X(i=>i.length===r.length&&i.every((a,l)=>a===r[l])?i:r)};t();const e=new ResizeObserver(t);for(const r of[...y.current,...k.current])r&&e.observe(r);return()=>e.disconnect()},[f,x.length,s,_,w]),m.useEffect(()=>{const t=T.current;if(f||!t)return;let e=0,r=0,i=!1;const a=c=>{const d=r?Math.min(.05,(c-r)/1e3):0;r=c;const{speed:g,pauseOnHover:J,split:Q}=A.current,L=J&&(j.current||M.current);Q.forEach((Y,P)=>{const o=h.current[P],C=E.current[P];if(!(!o||!C||o.w<=0)){if(!o.drag){const F=L?0:g*Y.dir,Z=Math.abs(o.v-F)>Math.max(120,g*2)?.55:L?.32:.7;if(o.v+=(F-o.v)*(1-Math.exp(-d/Z)),o.x+=o.v*d,o.seek){const R=o.seek*(1-Math.exp(-d/.12));o.x+=R,o.seek=Math.abs(o.seek-R)<.5?0:o.seek-R}}o.x=re(o.x,o.w),C.style.transform=`translate3d(${-o.x}px, 0, 0)`}}),e=i?requestAnimationFrame(a):0},l=new IntersectionObserver(([c])=>{i=c.isIntersecting,i&&!e&&(r=0,e=requestAnimationFrame(a))});return l.observe(t),()=>{l.disconnect(),cancelAnimationFrame(e)}},[f]);const U=t=>e=>{const r=h.current[t];!r||e.pointerType==="mouse"&&e.button!==0||(r.drag={id:e.pointerId,lastX:e.clientX,lastT:e.timeStamp,moved:0,captured:!1},r.v=0)},$=t=>e=>{const r=h.current[t],i=r?.drag;if(!r||!i||i.id!==e.pointerId)return;const a=e.clientX-i.lastX,l=Math.max(1,e.timeStamp-i.lastT)/1e3;i.moved+=Math.abs(a),!i.captured&&i.moved>4&&(i.captured=!0,e.currentTarget.setPointerCapture(e.pointerId),e.currentTarget.setAttribute("data-dragging","")),r.x-=a,r.v=r.v*.6+-a/l*.4,i.lastX=e.clientX,i.lastT=e.timeStamp},I=t=>e=>{const r=h.current[t],i=r?.drag;if(!(!r||!i||i.id!==e.pointerId)&&(e.timeStamp-i.lastT>80&&(r.v=0),r.v=ie(r.v,-2400,2400),r.drag=null,e.currentTarget.removeAttribute("data-dragging"),i.captured)){const a=e.currentTarget,l=c=>{c.preventDefault(),c.stopPropagation()};a.addEventListener("click",l,{capture:!0,once:!0}),setTimeout(()=>a.removeEventListener("click",l,{capture:!0}),0)}},G=t=>e=>{const r=h.current[t],i=k.current[t];if(f||!r||!i)return;const a=i.getBoundingClientRect(),l=e.currentTarget.getBoundingClientRect(),c=Math.min(96,a.width*.15);l.left<a.left+c?r.seek=l.left-(a.left+c):l.right>a.right-c&&(r.seek=l.right-(a.right-c))},S=(t,e,r,i)=>{const a=n.jsxs(n.Fragment,{children:[n.jsx(te,{logo:t,named:w!=="none"}),w!=="none"?n.jsx("span",{className:"ui-lm__name",title:t.name,children:t.name}):n.jsx("span",{className:"ui-lm__sr",children:t.name})]});return n.jsx("li",{className:"ui-lm__item",style:{"--ui-lm-brand":t.color,"--ui-lm-scale":t.scale},children:t.href?n.jsx("a",{className:"ui-lm__link",href:t.href,draggable:!1,tabIndex:r?void 0:-1,onFocus:r?G(e):void 0,children:a}):n.jsx("span",{className:"ui-lm__link",children:a})},`${i}-${t.name}`)},H=s.some(t=>t.href),K=t=>{if(t.key!=="ArrowLeft"&&t.key!=="ArrowRight")return;const e=t.key==="ArrowLeft";if(t.target instanceof HTMLAnchorElement){const r=Array.from(t.target.closest("ul")?.querySelectorAll("a[href]")??[]),i=r[r.indexOf(t.target)+(e?-1:1)];i&&(t.preventDefault(),i.focus());return}if(!(f||t.target!==t.currentTarget)){t.preventDefault();for(const r of h.current)r&&(r.seek+=e?-160:160)}};if(s.length===0)return null;const V={"--ui-lm-gap":`${_}px`},W=["ui-lm",q].filter(Boolean).join(" ");return n.jsxs(n.Fragment,{children:[n.jsx("style",{href:"ui-logo-marquee",precedence:"default",children:ne}),n.jsx("div",{ref:T,className:W,style:V,role:"region","aria-label":z,tabIndex:!H&&!f?0:void 0,onKeyDown:K,"data-labels":w,"data-grayscale":D||void 0,"data-static":f||void 0,onPointerEnter:t=>{t.pointerType!=="touch"&&(j.current=!0)},onPointerLeave:()=>j.current=!1,onFocus:t=>M.current=t.target.matches(":focus-visible"),onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||(M.current=!1)},children:f?n.jsx("ul",{className:"ui-lm__wrap",children:s.map((t,e)=>S(t,0,!0,e))}):x.map((t,e)=>n.jsx("div",{ref:r=>{k.current[e]=r},className:"ui-lm__row",onPointerDown:U(e),onPointerMove:$(e),onPointerUp:I(e),onPointerCancel:I(e),children:n.jsx("div",{ref:r=>{E.current[e]=r},className:"ui-lm__track",children:Array.from({length:Math.max(2,B[e]??2)},(r,i)=>n.jsx("ul",{ref:i===0?a=>{y.current[e]=a}:void 0,className:"ui-lm__set","aria-hidden":i>0||void 0,inert:i>0||void 0,children:t.logos.map((a,l)=>S(a,e,i===0,l))},i))})},e))})]})}const ne=`
.ui-lm {
  --ui-lm-h: 28px;
  --ui-lm-g: var(--ui-lm-gap, 56px);
  --ui-lm-row-gap: 20px;
  --ui-lm-fade: min(14%, 120px);
  --ui-lm-muted: #9a9a9a;
  --ui-lm-ink: #171717;
  --ui-lm-label: var(--aui-muted, #8f8f8f);
  --ui-lm-dim: 0.75;
  --ui-lm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-lm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  gap: var(--ui-lm-row-gap);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}
/* Narrow containers (phones): smaller logos, tighter gaps */
@container (max-width: 520px) {
  .ui-lm__row, .ui-lm__wrap { --ui-lm-h: 22px; --ui-lm-g: calc(var(--ui-lm-gap, 56px) * 0.62); }
}

.ui-lm__row {
  overflow: hidden;
  /* Vertical page scroll stays native; horizontal swipes scrub the strip */
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  /* Room for focus rings so they aren't clipped */
  padding-block: 6px;
}
.ui-lm__row[data-dragging] { cursor: grabbing; }
.ui-lm__track {
  display: flex;
  width: max-content;
  will-change: transform;
}
.ui-lm__set,
.ui-lm__wrap {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ui-lm__set { flex: none; }
/* Every logo carries its gap on the right, so one set's width is exactly the wrap distance */
.ui-lm__item { flex: none; margin-inline-end: var(--ui-lm-g); }

.ui-lm__link {
  display: flex;
  align-items: center;
  gap: calc(var(--ui-lm-h) * 0.32);
  border-radius: 8px;
  color: var(--ui-lm-muted);
  text-decoration: none;
  transition: color 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease), filter 260ms var(--ui-lm-ease);
  -webkit-user-drag: none;
}
.ui-lm[data-labels="below"] .ui-lm__link { flex-direction: column; gap: 8px; }
.ui-lm:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: -2px; }
.ui-lm__link:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: 2px; }

/* Consistent optical height: every mark fills the same box, nudged by its own scale */
.ui-lm__mark {
  display: grid;
  place-items: center;
  height: var(--ui-lm-h);
  transition: color 260ms var(--ui-lm-ease);
}
.ui-lm__mark > svg,
.ui-lm__mark > img {
  display: block;
  height: calc(var(--ui-lm-h) * var(--ui-lm-scale, 1));
  width: auto;
  max-width: calc(var(--ui-lm-h) * 5);
  pointer-events: none;
}
.ui-lm__name {
  /* A long company name ends in an ellipsis; the full name is in the title */
  max-width: calc(var(--ui-lm-h) * 9);
  overflow: hidden;
  font-size: calc(var(--ui-lm-h) * 0.68);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-lm__tile {
  display: grid;
  place-items: center;
  width: var(--ui-lm-h);
  height: var(--ui-lm-h);
  border-radius: calc(var(--ui-lm-h) * 0.26);
  background: color-mix(in srgb, currentColor 14%, transparent);
  font-size: calc(var(--ui-lm-h) * 0.5);
  font-weight: 600;
  line-height: 1;
}
.ui-lm[data-labels="below"] .ui-lm__name {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--ui-lm-label);
}
.ui-lm__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Grayscale: muted marks, images without colour – the hovered logo lifts to its brand colour */
.ui-lm[data-grayscale] .ui-lm__mark > img { filter: grayscale(1); opacity: 0.6; transition: filter 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease); }
.ui-lm:not([data-grayscale]) .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
.ui-lm:not([data-grayscale]) .ui-lm__link { color: var(--ui-lm-ink); }
@media (hover: hover) {
  .ui-lm__link:hover,
  .ui-lm__link:focus-visible { color: var(--ui-lm-ink); }
  .ui-lm[data-grayscale] .ui-lm__link:hover .ui-lm__mark,
  .ui-lm[data-grayscale] .ui-lm__link:focus-visible .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
  .ui-lm[data-grayscale] .ui-lm__link:hover img { filter: none; opacity: 1; }
  /* Full colour: the others step back a little while one is hovered */
  .ui-lm:not([data-grayscale]) .ui-lm__set:has(.ui-lm__link:hover) .ui-lm__link:not(:hover) { opacity: var(--ui-lm-dim); }
  /* No colour flicker under the pointer while scrubbing */
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__link { color: var(--ui-lm-muted); }
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__mark { color: inherit; }
}

/* Reduced motion: a static, centred, wrapping row */
.ui-lm__wrap {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: calc(var(--ui-lm-g) * 0.5);
  padding-inline: 8px;
}
.ui-lm__wrap .ui-lm__item { margin-inline: calc(var(--ui-lm-g) * 0.5); }

@media (hover: none) and (pointer: coarse) {
  /* Bigger touch targets for linked logos */
  a.ui-lm__link { min-height: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-lm__link, .ui-lm__mark, .ui-lm__mark > img { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lm {
  --ui-lm-muted: #7a7a82;
  --ui-lm-ink: #ededed;
  --ui-lm-label: var(--aui-muted, #8b8b92);
  --ui-lm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function ue(){return n.jsx("div",{className:"stage",style:{width:"100%"},children:n.jsx(ae,{logos:[{name:v?"Northwind":"北窗"},{name:v?"Southpeak":"山南"},{name:v?"Clearbay":"澄海"},{name:v?"Greenfield":"青田"},{name:v?"Dewpoint":"白露"}]})})}export{ue as default};
