import{r as d,j as t}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";const m=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,x=a=>m?Array.from(m.segment(a),s=>s.segment):Array.from(a);function g({text:a,by:s="word",stagger:p=40,delay:f=0,duration:h=700,as:w="p",once:n=!0,className:b}){const v=d.useRef(null),[y,l]=d.useState(!1);d.useEffect(()=>{const r=v.current;if(!r||typeof IntersectionObserver>"u")return l(!0);const i=new IntersectionObserver(o=>{for(const u of o)u.isIntersecting?(l(!0),n&&i.disconnect()):n||l(!1)},{threshold:0});return i.observe(r),()=>i.disconnect()},[n]);let c=0;const _=a.split(/(\s+)/).map((r,i)=>r===""?null:/^\s+$/.test(r)?r:s==="word"?t.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":c++},children:r},i):t.jsx("span",{className:"ui-trv__w",children:x(r).map((o,u)=>t.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":c++},children:o},u))},i));return t.jsxs(w,{ref:v,className:["ui-trv",b].filter(Boolean).join(" "),"data-shown":y?"":void 0,style:{"--ui-trv-stagger":`${p}ms`,"--ui-trv-delay":`${f}ms`,"--ui-trv-duration":`${h}ms`},children:[t.jsx("style",{href:"ui-text-reveal",precedence:"default",children:S}),t.jsx("span",{className:"ui-trv__sr",children:a}),t.jsx("span",{"aria-hidden":"true",children:_})]})}const S=`
.ui-trv {
  --ui-trv-blur: 8px;
  --ui-trv-rise: 0.35em;
  --ui-trv-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ui-trv__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.ui-trv__w {
  display: inline-block;
  max-width: 100%;
  white-space: nowrap;
}
/* A word longer than the line breaks inside instead of running past it */
.ui-trv__p, .ui-trv__w { overflow-wrap: anywhere; }
.ui-trv__w:has(> .ui-trv__p) { white-space: normal; }
.ui-trv__p {
  display: inline-block;
  opacity: 0;
  filter: blur(var(--ui-trv-blur));
  transform: translateY(var(--ui-trv-rise));
  will-change: opacity, filter, transform;
}
.ui-trv[data-shown] .ui-trv__p {
  animation: ui-trv-in var(--ui-trv-duration) var(--ui-trv-ease) both;
  animation-delay: calc(var(--ui-trv-delay) + var(--ui-trv-i) * var(--ui-trv-stagger));
}
@keyframes ui-trv-in {
  from {
    opacity: 0;
    filter: blur(var(--ui-trv-blur));
    transform: translateY(var(--ui-trv-rise));
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: none;
  }
}

/* Reduced motion: the text is simply there */
@media (prefers-reduced-motion: reduce) {
  .ui-trv .ui-trv__p,
  .ui-trv[data-shown] .ui-trv__p {
    opacity: 1;
    filter: none;
    transform: none;
    animation: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The text takes its color from the parent, so only the blur softens a touch on dark backgrounds */
:where(.dark, [data-theme="dark"]) .ui-trv {
  --ui-trv-blur: 6px;
}
`;function P(){return t.jsx("div",{className:"stage",children:t.jsx(g,{items:[{id:"a",label:e?"Sample":"示例",value:"a",href:"#",name:e?"Sample":"示例",title:e?"Sample":"示例",text:e?"Preview text":"预览文字",status:"done",quote:e?"Preview":"预览"}],options:[{label:e?"Sample":"示例",value:"a"}],steps:[{id:"a",label:e?"Step 1":"一步"}],nodes:[{id:"a",label:e?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:e?"Preview":"预览",text:e?"Preview":"预览"}],notifications:[{id:"a",title:e?"Sample":"示例",body:e?"Preview":"预览"}],tips:[{title:e?"Sample":"示例",body:e?"Preview":"预览"}],logos:[e?"A":"甲",e?"B":"乙",e?"C":"丙"],testimonials:[{name:"Ada",quote:e?"Preview":"预览",role:e?"Design":"设计"}],links:[{label:e?"Sample":"示例",href:"#"}],columns:[{id:"a",header:e?"Column":"列",accessorKey:"a"}],data:[{a:e?"Sample":"示例"}],text:e?"Preview text":"预览文字",value:e?"Preview":"预览",label:e?"Sample":"示例",code:"const n = 1",title:e?"Title":"标题",placeholder:e?"Type here":"输入"})})}export{P as default};
