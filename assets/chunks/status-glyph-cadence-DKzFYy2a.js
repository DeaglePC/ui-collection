import{j as n}from"./client-C42KW-Vk.js";import{s}from"./stage-i18n-CrbE8SK_.js";const b={working:s?"Working":"执行",searching:s?"Searching":"搜索中","awaiting-input":"Awaiting input",blocked:s?"Blocked":"已阻塞",done:s?"Done":"完成"},f=[[12,4],[18.93,8],[18.93,16],[12,20],[5.07,16],[5.07,8]],d={working:[1,.83,.66,.49,.32,.15],searching:[1,.7,.15,.15,.15,.15],"awaiting-input":[.22,.22,.22,.22,.22,.22],blocked:[0,.55,.55,.55,.55,.55],done:[1,1,1,1,1,1]},p=1.7,g=`
.ns-bc-ring{transform-box:fill-box;transform-origin:center;}
.ns-bc-center{transform-box:fill-box;transform-origin:center;}
.ns-bc-check{transform-box:fill-box;transform-origin:center;}
.ns-bc-spin{animation:ns-bc-spin 1.2s linear infinite;}
.ns-bc-sweep{animation:ns-bc-sweep 1.7s cubic-bezier(.45,0,.55,1) infinite;}
.ns-bc-tremor{animation:ns-bc-tremor 1.5s steps(1) infinite;}
.ns-bc-pulse{animation:ns-bc-pulse 1.9s ease-in-out infinite;}
.ns-bc-settle{animation:ns-bc-settle .42s cubic-bezier(.34,1.56,.64,1) both;}
@keyframes ns-bc-spin{to{transform:rotate(360deg)}}
@keyframes ns-bc-sweep{
  0%,100%{transform:rotate(-35deg)}
  50%{transform:rotate(35deg)}
}
@keyframes ns-bc-tremor{
  0%,58%,100%{transform:rotate(0deg)}
  15%{transform:rotate(9deg)}
  30%{transform:rotate(-5deg)}
  44%{transform:rotate(3deg)}
}
@keyframes ns-bc-pulse{
  0%,100%{transform:scale(.8);opacity:.5}
  50%{transform:scale(1.22);opacity:1}
}
@keyframes ns-bc-settle{
  from{transform:scale(.5);opacity:0}
  to{transform:scale(1);opacity:1}
}
@media (prefers-reduced-motion: reduce){
  .ns-bc-spin,.ns-bc-sweep,.ns-bc-tremor,.ns-bc-pulse,.ns-bc-settle{animation:none;}
}
`,u={working:"ns-bc-spin",searching:"ns-bc-sweep","awaiting-input":"",blocked:"ns-bc-tremor",done:""};function h({state:e,size:r=24,label:o,className:a=""}){const c=d[e],t=u[e];return n.jsxs("span",{role:"status","aria-live":"polite",className:`inline-flex shrink-0 items-center justify-center ${a}`,style:{width:r,height:r},children:[n.jsx("style",{children:g}),n.jsxs("svg",{viewBox:"0 0 24 24",width:r,height:r,"aria-hidden":"true",focusable:"false",children:[n.jsx("g",{className:t?`ns-bc-ring ${t}`:"ns-bc-ring",children:f.map(([l,m],i)=>n.jsx("circle",{cx:l,cy:m,r:p,style:{fill:"var(--foreground)",opacity:c[i]}},i))}),e==="awaiting-input"&&n.jsx("circle",{className:"ns-bc-center ns-bc-pulse",cx:12,cy:12,r:2.8,style:{fill:"var(--foreground)"}}),e==="done"&&n.jsx("path",{className:"ns-bc-check",d:"M8.3 12.4l2.5 2.5 4.9-5.4",fill:"none",stroke:"var(--foreground)",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]},e),n.jsx("span",{className:"sr-only",children:o??b[e]})]})}function y(){return n.jsx("div",{className:"ns-stage",children:n.jsx(h,{state:"working",label:s?"Sample":"示例"})})}export{y as default};
