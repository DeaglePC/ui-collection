import{r as n,j as e}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const T=8,P=9,k=15,E=5,B=`
.ns-ps-row{
  display:flex;
  align-items:flex-start;
  justify-content:center;
  gap:13px;
  height:76px;
  padding-top:6px;
}
.ns-ps-pendulum{
  position:relative;
  width:1px;
  height:64px;
  transform-origin:top center;
  animation-name:ns-ps-swing;
  animation-timing-function:cubic-bezier(.37,0,.63,1);
  animation-iteration-count:infinite;
  transition:transform 520ms cubic-bezier(.16,1,.3,1),
             opacity 420ms ease;
}
.ns-ps-arm{
  position:absolute;
  inset:0;
  width:1px;
  background:var(--ns-muted);
}
.ns-ps-bob{
  position:absolute;
  left:50%;
  bottom:-2px;
  width:4px;
  height:4px;
  margin-left:-2px;
  border-radius:9999px;
  background:var(--foreground);
}
@keyframes ns-ps-swing{
  0%{transform:rotate(var(--ns-ps-amp))}
  50%{transform:rotate(calc(-1 * var(--ns-ps-amp)))}
  100%{transform:rotate(var(--ns-ps-amp))}
}
.ns-ps-row.ns-ps-done .ns-ps-pendulum{
  animation-play-state:paused;
  transition-delay:var(--ns-ps-retract-delay,0ms);
  transform:translateY(-140%);
  opacity:0;
}
@media (prefers-reduced-motion: reduce){
  .ns-ps-pendulum{
    animation:none;
    transition:opacity 200ms ease;
    transform:rotate(0deg);
  }
  .ns-ps-row.ns-ps-done .ns-ps-pendulum{
    transform:rotate(0deg);
    opacity:0;
  }
}
`;function G({label:M=o?"Building":"构建中",doneLabel:S=o?"Build complete":"构建完成",value:i,done:a=!1,periodMs:x=1e4,count:A=13,amplitudeDeg:D=26,className:_=""}){const d=Math.min(k,Math.max(P,Math.round(A))),p=n.useMemo(()=>Array.from({length:d},(t,s)=>x/(T+s)),[d,x]),h=p[Math.floor((d-1)/2)]??p[0],r=n.useMemo(()=>{if(i==null)return p;const t=Math.min(100,Math.max(0,i))/100;return p.map(s=>s+(h-s)*t)},[p,h,i]),g=n.useRef(null),[w,C]=n.useState(()=>r.map(()=>"-1ms")),[y,I]=n.useState(()=>r.map(()=>0));n.useLayoutEffect(()=>{const t=performance.now(),s=g.current;if(!s||s.length!==r.length){g.current=r.map(c=>({start:t,duration:c,phase:0}));return}if(i==null)return;let l=!1;const j=w.slice(),f=y.slice();r.forEach((c,m)=>{const u=s[m];if(Math.abs(c-u.duration)<.01)return;const R=t-u.start,v=(u.phase+R/u.duration)%1;s[m]={start:t,duration:c,phase:v},j[m]=`${-(v*c)}ms`,f[m]=(f[m]??0)+1,l=!0}),l&&(C(j),I(f))},[r,i]);const[b,N]=n.useState(0),$=n.useRef(a);n.useEffect(()=>{$.current&&!a&&N(0),$.current=a},[a]),n.useEffect(()=>{if(a)return;const t=window.setInterval(()=>N(s=>s+E),E*1e3);return()=>window.clearInterval(t)},[a]);const O=a?S:`${M}${o?", ":"，已用 "}${b}${o?" second":" 秒"}${o?b===1?"":"s":""}${o?" elapsed":""}`;return e.jsxs("div",{role:"status","aria-live":"polite",className:`inline-flex flex-col items-center gap-3 ${_}`,children:[e.jsx("style",{children:B}),e.jsx("div",{className:a?"ns-ps-row ns-ps-done":"ns-ps-row","aria-hidden":"true",children:r.map((t,s)=>{const l={animationDuration:`${t}ms`,animationDelay:w[s]??"-1ms","--ns-ps-amp":`${D}deg`,"--ns-ps-retract-delay":`${s*22}ms`};return e.jsxs("span",{className:"ns-ps-pendulum",style:l,children:[e.jsx("span",{className:"ns-ps-arm"}),e.jsx("span",{className:"ns-ps-bob"})]},`${s}-${y[s]??0}`)})}),e.jsx("p",{className:"font-mono text-xs text-ns-muted",children:O})]})}function z(){return e.jsx("div",{className:"ns-stage",children:e.jsx(G,{value:42})})}export{z as default};
