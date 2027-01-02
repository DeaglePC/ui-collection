import{r as n,j as s}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const R=60,N=420,y=380,M=240,W=220,B=10,F=`
.ns-echo-ring{transform-box:fill-box}
.ns-echo-pinging{animation:ns-echo-ping var(--ns-echo-period,7000ms) cubic-bezier(.32,.72,.35,1) infinite}
@keyframes ns-echo-ping{
  0%{r:3;stroke-opacity:.85}
  70%{stroke-opacity:.18}
  100%{r:47;stroke-opacity:0}
}
.ns-echo-row{position:relative}
.ns-echo-skel{
  position:absolute;inset:0;border-radius:8px;background:var(--border);
  transform:scaleX(0);transform-origin:50% 50%;opacity:0;
}
.ns-echo-row-in .ns-echo-skel{
  animation:ns-echo-row-in ${N}ms cubic-bezier(.16,1,.3,1) forwards;
}
@keyframes ns-echo-row-in{
  from{transform:scaleX(0);opacity:0}
  to{transform:scaleX(1);opacity:1}
}
.ns-echo-loaded .ns-echo-skel{opacity:0;transition:opacity ${M}ms ease-out}
.ns-echo-content{
  position:absolute;inset:0;opacity:0;transition:opacity ${M}ms ease-out;
}
.ns-echo-loaded .ns-echo-content{opacity:1}
@media (prefers-reduced-motion: reduce){
  .ns-echo-pinging{animation:none}
  .ns-echo-row-in .ns-echo-skel{animation:none}
  .ns-echo-content,.ns-echo-loaded .ns-echo-skel{transition:none}
}
`;function G(e,l,d){const i=Math.max(1,d),u=i*e+Math.max(0,i-1)*l,g=e/2/u*100;return Math.max(6,50-g)}function H({items:e,query:l="",rowHeight:d=52,rowGap:i=10,stageRows:u=4,className:g=""}){const w=n.useId(),x=n.useRef(null),p=n.useRef([]),[f,T]=n.useState(!1),[r,m]=n.useState(e&&e.length>0?"loaded":"empty"),[P,E]=n.useState(0),[C,_]=n.useState(""),[v,b]=n.useState(e??[]),S=n.useRef(r==="empty"),[A,O]=n.useState(7e3);n.useEffect(()=>{O(Math.round(6e3+Math.random()*2e3))},[]),n.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)"),h=()=>T(t.matches);return h(),t.addEventListener("change",h),()=>t.removeEventListener("change",h)},[]),n.useEffect(()=>{const t=()=>{p.current.forEach(a=>window.clearTimeout(a)),p.current=[]};if(!(!!e&&e.length>0)){t();const a=x.current;return a&&(a.style.removeProperty("animation"),a.style.removeProperty("transition"),a.style.removeProperty("r"),a.style.removeProperty("stroke-opacity")),m("empty"),E(0),S.current=!0,t}if(!S.current)return b(e),m("loaded"),t;if(S.current=!1,_(`${o?"":"已加载 "}${e.length}${o?" result":" 条结果"}${o?e.length===1?"":"s":""}${o?" loaded":""}`),b(e),f)return m("loaded"),t;m("arriving");const c=x.current;if(c){const a=getComputedStyle(c),X=a.getPropertyValue("r")||"3px",z=a.getPropertyValue("stroke-opacity")||"1";c.style.animation="none",c.style.setProperty("r",X),c.style.setProperty("stroke-opacity",z),c.getBoundingClientRect(),c.style.transition=`r ${y}ms cubic-bezier(.16,1,.3,1), stroke-opacity ${y}ms ease-out`;const V=G(d,i,u);requestAnimationFrame(()=>{c.style.setProperty("r",`${V}px`),c.style.setProperty("stroke-opacity","0.55")})}const k=Math.min(e.length,B);let $=0;const j=()=>{$+=1,E($),$<k&&p.current.push(window.setTimeout(j,R))};return p.current.push(window.setTimeout(j,y),window.setTimeout(()=>m("loaded"),y+k*R+N+W)),t},[e,f,d,i,u]),n.useEffect(()=>()=>{p.current.forEach(t=>window.clearTimeout(t))},[]);const I=l?`${o?'No results for "':"没有找到“"}${l}${o?'"':"”的相关结果"}`:o?"Nothing here yet":"暂无内容",L=`${v.length}${o?" result":" 条结果"}${o?v.length===1?"":"s":""}${l?` for "${l}"`:""}`,D=u*d+Math.max(0,u-1)*i;return s.jsxs("div",{className:`ns-echo relative w-full ${g}`,children:[s.jsx("style",{children:F}),s.jsxs("div",{role:"region","aria-labelledby":w,className:"flex w-full flex-col items-center gap-4",children:[s.jsxs("div",{className:"relative w-full",style:{height:f?void 0:D},children:[r!=="loaded"&&!f&&s.jsx("svg",{"aria-hidden":"true",focusable:"false",className:"absolute inset-0 h-full w-full",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:s.jsx("circle",{ref:x,r:3,cx:50,cy:50,vectorEffect:"non-scaling-stroke",className:r==="empty"?"ns-echo-ring ns-echo-pinging":"ns-echo-ring",style:{fill:"none",stroke:"var(--border)",strokeWidth:1,"--ns-echo-period":`${A}ms`}})}),(r==="arriving"||r==="loaded")&&s.jsx("ul",{className:`relative flex w-full list-none flex-col ${r==="loaded"?"ns-echo-loaded":""}`,style:{gap:i},children:v.map((t,h)=>s.jsxs("li",{className:`ns-echo-row ${r==="loaded"||h<P?"ns-echo-row-in":""}`,style:{height:d},children:[s.jsx("div",{className:"ns-echo-skel","aria-hidden":"true"}),s.jsx("div",{className:"ns-echo-content","aria-hidden":r!=="loaded",children:t.content})]},t.id))})]}),s.jsx("p",{id:w,className:r==="empty"?"text-center text-sm text-ns-muted":"sr-only",children:r==="empty"?I:L})]}),s.jsx("span",{role:"status","aria-live":"polite",className:"sr-only",children:C})]})}function Q(){return s.jsx("div",{className:"ns-stage",children:s.jsx(H,{items:[{id:"a",content:o?"Sample paragraph text for previewing typography.":"这是一段用来预览排版的示例文字。"},{id:"b",content:o?"Secondary placeholder description text.":"第二段用来占位的说明。"}]})})}export{Q as default};
