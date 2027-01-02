import{r as s,j as r}from"./client-C42KW-Vk.js";import{s as k}from"./stage-i18n-CrbE8SK_.js";function R(n){const i=Math.hypot(n[0],n[1])||1;return[n[0]/i,n[1]/i]}function T(n){return[-n[1],n[0]]}function A(n,i){const l=n.length,o=[];for(let e=0;e<l-1;e++){const t=n[e+1][0]-n[e][0],u=n[e+1][1]-n[e][1];o.push(R(T([t,u])))}const c=n.map((e,t)=>{if(t===0)return o[0];if(t===l-1)return o[l-2];const u=o[t-1],f=o[t];return R([u[0]+f[0],u[1]+f[1]])}),h=n.map((e,t)=>[e[0]+c[t][0]*i[t],e[1]+c[t][1]*i[t]]),g=n.map((e,t)=>[e[0]-c[t][0]*i[t],e[1]-c[t][1]*i[t]]),b=e=>`${e[0].toFixed(2)},${e[1].toFixed(2)}`;let p=`M${b(h[0])}`;for(let e=1;e<l;e++)p+=` L${b(h[e])}`;for(let e=l-1;e>=0;e--)p+=` L${b(g[e])}`;return`${p} Z`}const S=[[4,12.4],[7.6,15.6],[9.7,18],[12.3,15.1],[15.2,11.5],[18.1,8],[19.7,6.1]],F=[.55,1.05,1.7,1.55,1.15,.7,.35],M=A(S,F),$=S[0],m={x:6,y:10.6,width:12,height:2.8,rx:1.4};function _({checked:n,defaultChecked:i=!1,onCheckedChange:l,disabled:o=!1,label:c,id:h,name:g,value:b,className:p="","aria-label":e}){const t=s.useId(),u=h??`checkbox-ink-stroke-${t}`,f=s.useRef(null),N=s.useRef(null),v=s.useRef(!1),j=n!==void 0,[C,z]=s.useState(i),y=j?n:C,a=y==="indeterminate"?"indeterminate":y?"checked":"unchecked",[I,D]=s.useState(0),[H,w]=s.useState(!1),E=s.useRef(a);s.useEffect(()=>{v.current=window.matchMedia("(prefers-reduced-motion: reduce)").matches},[]),s.useEffect(()=>{f.current&&(f.current.indeterminate=a==="indeterminate")},[a]),s.useEffect(()=>{E.current!=="unchecked"&&a==="unchecked"&&!v.current&&(D(x=>x+1),w(!0)),E.current=a},[a]),s.useEffect(()=>{const d=N.current;!d||v.current||a!=="checked"||(d.classList.remove("ns-nib-pop"),d.offsetWidth,d.classList.add("ns-nib-pop"))},[a]);const L=d=>{const x=d.target.checked;j||z(x),l?.(x)};return r.jsxs("label",{htmlFor:c?u:void 0,className:`inline-flex items-center gap-2.5 ${o?"cursor-not-allowed":"cursor-pointer"} ${p}`,children:[r.jsx("style",{children:`
        .ns-nib-box {
          transition: border-radius 200ms cubic-bezier(.16,1,.3,1), border-color 150ms cubic-bezier(.16,1,.3,1);
        }
        .ns-nib-ink {
          clip-path: inset(0 100% 0 0) fill-box;
          transition: clip-path 220ms cubic-bezier(.16,1,.3,1);
        }
        [data-state="checked"] .ns-nib-ink-check,
        [data-state="indeterminate"] .ns-nib-ink-dash {
          clip-path: inset(0 0 0 0) fill-box;
        }
        [data-state="checked"] .ns-nib-box {
          border-radius: 6px;
        }
        .ns-nib-dot {
          animation: ns-nib-dot-fade 320ms cubic-bezier(.16,1,.3,1) forwards;
        }
        @keyframes ns-nib-dot-fade {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        .ns-nib-pop {
          animation: ns-nib-pop-settle 220ms cubic-bezier(.34,1.4,.64,1);
        }
        @keyframes ns-nib-pop-settle {
          0% { transform: scale(1); }
          55% { transform: scale(1.04); }
          100% { transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-nib-box, .ns-nib-ink { transition: none !important; }
          .ns-nib-dot, .ns-nib-pop { animation: none !important; }
        }
      `}),r.jsxs("span",{className:"relative inline-flex h-[18px] w-[18px] shrink-0",children:[r.jsx("input",{ref:f,type:"checkbox",id:u,name:g,value:b,checked:y===!0,disabled:o,onChange:L,"aria-label":c?void 0:e??(k?"Checkbox":"复选框"),className:"peer absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed"}),r.jsx("span",{ref:N,"data-state":a,"aria-hidden":!0,className:`ns-nib-box pointer-events-none absolute inset-0 rounded-[4px] border border-border peer-hover:border-foreground/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ns-accent ${o?"opacity-40":""}`,children:r.jsxs("svg",{"aria-hidden":!0,viewBox:"0 0 24 24",className:"pointer-events-none absolute inset-0 h-full w-full text-foreground",children:[r.jsx("path",{d:M,"data-nib-ink":"check",className:"ns-nib-ink ns-nib-ink-check fill-current"}),r.jsx("rect",{x:m.x,y:m.y,width:m.width,height:m.height,rx:m.rx,"data-nib-ink":"dash",className:"ns-nib-ink ns-nib-ink-dash fill-current"}),H&&r.jsx("circle",{cx:$[0],cy:$[1],r:1.15,className:"ns-nib-dot fill-current",onAnimationEnd:()=>w(!1)},I)]})})]}),c&&r.jsx("span",{className:`text-sm text-foreground ${o?"opacity-40":""}`,children:c})]})}function K(){return r.jsx("div",{className:"ns-stage",children:r.jsx(_,{label:k?"Sample":"示例",id:"a",name:k?"Sample":"示例",value:"a","aria-label":k?"Sample":"示例"})})}export{K as default};
