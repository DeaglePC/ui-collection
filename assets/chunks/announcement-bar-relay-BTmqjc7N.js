import{r as s,j as e}from"./client-C42KW-Vk.js";import{s as u}from"./stage-i18n-CrbE8SK_.js";const p=240,D=60,Y=300,W=200,o="cubic-bezier(0.4, 0, 0.2, 1)",ee=400;function S({item:t,linkTabIndex:c}){return e.jsxs("span",{className:"block text-sm leading-6 text-foreground",children:[t.message,t.action&&e.jsxs(e.Fragment,{children:[" ",e.jsx("a",{href:t.action.href,tabIndex:c,className:"rounded-sm text-ns-accent underline decoration-ns-accent/40 underline-offset-[3px] outline-none transition-colors hover:decoration-ns-accent focus-visible:ring-2 focus-visible:ring-ns-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",children:t.action.label})]})]})}function ne({items:t,storageKeyPrefix:c="ns-announcement-bar-relay:",resetOnMount:X=!1,onExhausted:k,className:z=""}){const[G,g]=s.useState([]),[i,E]=s.useState(null),[q,A]=s.useState(!1),[M,I]=s.useState(!1),[T,x]=s.useState(null),[O,H]=s.useState(!1),[P,L]=s.useState(!1),b=s.useRef(null),B=s.useRef(null),_=s.useRef(null),m=s.useRef(!1),v=s.useRef(null),f=s.useRef(null),j=s.useRef(void 0),w=s.useRef(0),N=s.useRef(k);N.current=k;const C=s.useId();s.useEffect(()=>{if(typeof window>"u")return;let n=null;try{n=window.localStorage}catch{return}if(!n)return;if(X){for(const l of t)try{n.removeItem(`${c}${l.id}`)}catch{}return}const a=[];for(const l of t)try{n.getItem(`${c}${l.id}`)==="1"&&a.push(l.id)}catch{}a.length&&g(a)},[]),s.useEffect(()=>()=>{window.clearTimeout(j.current),cancelAnimationFrame(w.current)},[]);const d=t.filter(n=>!G.includes(n.id)),r=d[0]??null,h=d[1]??null,y=Math.min(t.length,t.length-d.length+1),J=s.useCallback(()=>{if(m.current||!r)return;const n=b.current,a=B.current;if(!n||!a)return;m.current=!0;try{window.localStorage.setItem(`${c}${r.id}`,"1")}catch{}const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,$=h==null;if(l){g(R=>[...R,r.id]),$&&(L(!0),N.current?.()),m.current=!1;return}const V=n.getBoundingClientRect().height,Z=n.offsetHeight-a.offsetHeight,K=$?0:(_.current?.offsetHeight??a.offsetHeight)+Z;v.current={h1:K,last:$},x(V),H(!0),E(r),A(!0),g(R=>[...R,r.id])},[r,h,c]);s.useLayoutEffect(()=>{const n=v.current;if(!n||!i)return;v.current=null,w.current=requestAnimationFrame(()=>{x(n.h1),A(!1),I(!0)});const a=()=>{f.current&&(f.current=null,window.clearTimeout(j.current),H(!1),x(null),E(null),I(!1),m.current=!1,n.last&&(L(!0),N.current?.()))};return f.current=a,j.current=window.setTimeout(a,Y+ee),()=>cancelAnimationFrame(w.current)},[i]);const Q=n=>{n.propertyName!=="height"||n.target!==b.current||f.current?.()};if(P||!r&&!i)return null;const F=r??i;if(!F)return null;const U=(r??i)?.tone==="accent";return e.jsxs("div",{ref:b,role:"region","aria-labelledby":C,"data-announcement-bar":"",onTransitionEnd:Q,style:{height:T==null?void 0:`${T}px`,transition:O?`height ${Y}ms ${o}`:void 0},className:`ns-abr relative w-full overflow-hidden border-b border-border bg-surface ${z}`,children:[e.jsx("span",{id:C,className:"sr-only",children:u?"Announcements":"公告"}),e.jsx("span",{"aria-hidden":"true",className:"pointer-events-none absolute inset-y-0 left-0 w-[2px]",style:{background:U?"var(--ns-accent)":"var(--border)"}}),e.jsxs("div",{ref:B,className:"flex items-center gap-4 px-4 py-2.5 pl-5 sm:px-6 sm:pl-7",children:[e.jsxs("div",{className:"relative min-w-0 flex-1","aria-live":"polite",children:[i&&e.jsx("div",{"aria-hidden":"true",className:"ns-abr-msg absolute inset-x-0 top-0","data-leave":M?"":void 0,children:e.jsx(S,{item:i,linkTabIndex:-1})}),r&&e.jsx("div",{className:"ns-abr-msg","data-enter":q?"":void 0,children:e.jsx(S,{item:r})},r.id),e.jsxs("span",{className:"sr-only",children:[u?"Announcement ":"公告 ",y,u?" of ":" 共 ",t.length]})]}),e.jsxs("div",{className:"flex shrink-0 items-center gap-3",children:[e.jsxs("div",{className:"flex items-center","aria-hidden":"true",children:[e.jsxs("span",{className:"flex items-center",children:[i&&e.jsx("span",{className:"ns-abr-pip ns-abr-pip-on","data-collapse":M?"":void 0}),d.map((n,a)=>e.jsx("span",{className:`ns-abr-pip ${a===0?"ns-abr-pip-on":""}`},n.id))]}),e.jsxs("span",{className:"ml-1 font-mono text-[11px] tabular-nums text-ns-muted",children:[y,"/",t.length]})]}),e.jsx("button",{type:"button","data-announcement-dismiss":"",onClick:J,"aria-label":`${u?"Dismiss: ":"关闭 "}${F.message}`,className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-ns-muted outline-none transition-colors hover:bg-foreground/[0.07] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ns-accent focus-visible:ring-inset",children:e.jsx("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",className:"h-3.5 w-3.5","aria-hidden":"true",children:e.jsx("path",{d:"M4 4l8 8M12 4l-8 8",strokeLinecap:"round"})})})]})]}),e.jsxs("div",{ref:_,"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 top-0 flex items-center gap-4 px-4 py-2.5 pl-5 sm:px-6 sm:pl-7",style:{visibility:"hidden"},children:[e.jsx("div",{className:"min-w-0 flex-1",children:h&&e.jsx(S,{item:h,linkTabIndex:-1})}),e.jsxs("div",{className:"flex shrink-0 items-center gap-3",children:[e.jsxs("div",{className:"flex items-center",children:[e.jsx("span",{className:"flex items-center",children:d.slice(1).map(n=>e.jsx("span",{className:"ns-abr-pip"},n.id))}),e.jsxs("span",{className:"ml-1 font-mono text-[11px] tabular-nums text-ns-muted",children:[Math.min(t.length,y+1),"/",t.length]})]}),e.jsx("span",{className:"h-7 w-7"})]})]}),e.jsx("style",{children:`
        .ns-abr-msg {
          transform: translateY(0) skewX(0deg);
          opacity: 1;
          transition: transform ${p}ms ${o} ${D}ms, opacity ${p}ms ${o} ${D}ms;
          will-change: transform;
        }
        .ns-abr-msg[data-enter] {
          transform: translateY(100%) skewX(3deg);
          opacity: 0;
          transition: none;
        }
        .ns-abr-msg[data-leave] {
          transform: translateY(-100%) skewX(-3deg);
          opacity: 0;
          transition: transform ${p}ms ${o}, opacity ${p}ms ${o};
        }
        .ns-abr-pip {
          box-sizing: border-box;
          display: inline-block;
          width: 6px;
          height: 6px;
          margin-right: 6px;
          border-radius: 9999px;
          border: 1px solid var(--border);
          transition: width ${W}ms ${o}, margin-right ${W}ms ${o};
        }
        .ns-abr-pip-on {
          background: var(--foreground);
          border-color: var(--foreground);
        }
        .ns-abr-pip[data-collapse] {
          width: 0;
          margin-right: 0;
          border-width: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-abr-msg,
          .ns-abr-msg[data-leave],
          .ns-abr-pip {
            transition: none;
          }
        }
      `})]})}function re(){return e.jsx("div",{className:"ns-stage",children:e.jsx(ne,{items:[{id:"a",message:u?"Sample":"示例"},{id:"b",message:u?"Second item":"第二项"}],onExhausted:()=>{}})})}export{re as default};
