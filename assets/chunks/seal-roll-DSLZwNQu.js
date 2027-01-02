import{r as s,j as e}from"./client-C42KW-Vk.js";import{s as r}from"./stage-i18n-CrbE8SK_.js";const te=[{quote:r?"We moved our whole onboarding flow over in a week. The thing that convinced the team was how little custom CSS it took to make it feel like ours.":"一周内我们就迁移了整个新手引导流程。只需少量自定义 CSS 就能匹配自己的风格，这点说服了团队。",author:"Priya Nair",role:r?"VP Engineering, Fathom":"Fathom 工程副总裁"},{quote:r?"Shipped a working demo before lunch. That never happens.":"午餐前就交付了能跑的演示，前所未有。",author:"Marcus Ohl",role:r?"Founder, Driftwood":"Driftwood 创始人"},{quote:r?"Every component reads its own theme tokens, so dark mode just worked the day we flipped the switch. No follow-up ticket, which is rare enough that I remember it.":"每个组件都读取各自的主题变量，所以打开深色模式后就能直接使用。我印象很深，那次竟然不用再提工单。",author:"Elena Voss",role:r?"Design Lead, Northbound":"Northbound 设计负责人"},{quote:r?"Fast, honest docs, and the demos actually match the shipped behavior.":"文档简明准确，演示效果和实际使用一致。",author:"Aiyana Redcloud",role:"Product, Kestrel"}],p=76,u=46,z=u/2,O=260,P=800,ue=.22;function H(t){return t<0?0:t>1?1:t}function I(t,i,m){return t+(i-t)*m}function se(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function U(t){return t*180/Math.PI}function pe(){const[t,i]=s.useState(!1);return s.useEffect(()=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)");i(m.matches);const j=()=>i(m.matches);return m.addEventListener("change",j),()=>m.removeEventListener("change",j)},[]),t}function ne(t){const i=Math.sin(t*12.9898+7.233)*43758.5453;return i-Math.floor(i)}function me({seed:t,clipId:i}){const R=p/6,h=u/4,x=[];for(let a=0;a<4;a++){const q=a%2===1;for(let l=0;l<6;l++){const w=ne(a*6+l+t*97),f=R*(.35+w*.4),A=l*R+(R-f)/(q?1.6:2.2),D=a*h+h*.28;x.push(e.jsx("rect",{x:q?p-A-f:A,y:D,width:f,height:Math.max(1.4,h*.3),rx:.8,fill:"var(--foreground)"},`${a}-${l}`))}}return e.jsx("g",{clipPath:`url(#${i})`,opacity:.2,children:x})}function fe({seed:t}){const i=s.useId();return e.jsxs("svg",{width:p,height:u,viewBox:`0 0 ${p} ${u}`,className:"ns-seal-barrel-svg","aria-hidden":"true",focusable:"false",children:[e.jsx("defs",{children:e.jsx("clipPath",{id:i,children:e.jsx("rect",{x:1,y:1,width:p-2,height:u-2,rx:u/2-1})})}),e.jsx("rect",{x:1,y:1,width:p-2,height:u-2,rx:u/2-1,fill:"var(--background)",stroke:"var(--border)",strokeWidth:1.5}),e.jsx(me,{seed:t,clipId:i}),e.jsx("line",{x1:p/2,y1:3,x2:p/2,y2:u-3,stroke:"var(--ns-muted)",strokeWidth:1,opacity:.5})]})}function he({items:t=te,rollMs:i=4e3,dwellMs:m=2200,className:j="","aria-label":R=r?"Testimonials":"客户评价"}){const h=Math.max(1,t.length),x=pe(),[a,q]=s.useState(0),[l,w]=s.useState("rolling"),[f,A]=s.useState(!1),[D,V]=s.useState(!1),[ae,G]=s.useState(!1),K=f||D||ae,$=t[a%h]??te[0],J=s.useMemo(()=>$.quote.trim().split(/\s+/),[$.quote]),B=s.useRef(null),Q=s.useRef(null),Y=s.useRef(null),y=s.useRef([]),T=s.useRef(null),k=s.useCallback(n=>{q((n%h+h)%h)},[h]),re=s.useCallback(()=>k(a-1),[k,a]),oe=s.useCallback(()=>k(a+1),[k,a]),ie=s.useCallback(()=>{const n=!f;n&&l==="rolling"&&T.current&&T.current(),A(n)},[f,l]),Z=s.useCallback(()=>{const n=B.current?.clientWidth??320;return{x0:-p,x1:Math.max(0,n-p)}},[]);return s.useLayoutEffect(()=>{let n=0,c=!1,v=!1;if(x)return y.current.forEach(o=>o?.setAttribute("data-revealed","true")),w("stamped"),()=>{v=!0};w("rolling");const{x0:F,x1:b}=Z(),d=Y.current;d&&(d.style.transition="none",d.style.opacity="1",d.style.transform=`translateX(${F}px) translateY(0px) rotate(0deg)`);const N=Q.current?.clientWidth||B.current?.clientWidth||320,S=y.current.map(o=>o?o.offsetTop*N+o.offsetLeft:0),E=y.current.reduce((o,g)=>g?Math.max(o,g.offsetTop*N+g.offsetLeft+g.offsetWidth):o,1),M=(o,g)=>{y.current.forEach(W=>W?.setAttribute("data-revealed","true")),d&&(d.style.transition=`transform ${O}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${O}ms ease`,d.style.transform=`translateX(${o}px) translateY(-12px) rotate(${g}deg)`,d.style.opacity="0"),window.setTimeout(()=>{v||w("stamped")},O)};T.current=()=>{c||(c=!0,cancelAnimationFrame(n),M(b,U(b/z)))};const C=performance.now(),L=o=>{if(c)return;const g=H((o-C)/i),W=se(g),_=I(F,b,W),ee=U(_/z);d&&(d.style.transform=`translateX(${_}px) translateY(0px) rotate(${ee}deg)`);const le=W*E;S.forEach((ce,de)=>{if(ce<=le){const X=y.current[de];X&&!X.hasAttribute("data-revealed")&&X.setAttribute("data-revealed","true")}}),g<1?n=requestAnimationFrame(L):(c=!0,M(_,ee))};return n=requestAnimationFrame(L),()=>{v=!0,c=!0,cancelAnimationFrame(n),T.current=null}},[a,x]),s.useEffect(()=>{if(l!=="stamped"||K)return;const n=window.setTimeout(()=>w("clearing"),m);return()=>window.clearTimeout(n)},[l,K,m]),s.useEffect(()=>{if(l!=="clearing")return;if(x){const S=window.setTimeout(()=>k(a+1),0);return()=>window.clearTimeout(S)}let n=0,c=!1;const{x0:v,x1:F}=Z(),b=Y.current,d=performance.now(),N=S=>{if(c)return;const E=H((S-d)/P),M=se(E),C=I(F,v,M),L=U(C/z),o=H(E/ue);b&&(b.style.transition="none",b.style.opacity=String(I(0,1,o)),b.style.transform=`translateX(${C}px) translateY(${I(-12,0,o)}px) rotate(${L}deg)`),E<1?n=requestAnimationFrame(N):k(a+1)};return n=requestAnimationFrame(N),()=>{c=!0,cancelAnimationFrame(n)}},[l,x]),e.jsxs("div",{className:`ns-seal-root ${j}`,"data-reduced":x||void 0,role:"region","aria-label":R,onPointerEnter:()=>V(!0),onPointerLeave:()=>V(!1),onFocus:()=>G(!0),onBlur:n=>{n.currentTarget.contains(n.relatedTarget)||G(!1)},children:[e.jsx("style",{children:xe}),e.jsxs("div",{className:"ns-seal-card",children:[e.jsxs("div",{className:"ns-seal-stage",ref:B,children:[!x&&e.jsx("div",{className:"ns-seal-barrel-wrap",ref:Y,"aria-hidden":"true",children:e.jsx(fe,{seed:ne(a)})}),e.jsx("blockquote",{className:"ns-seal-quote",ref:Q,"data-phase":l,children:J.map((n,c)=>e.jsxs(s.Fragment,{children:[e.jsx("span",{ref:v=>{y.current[c]=v},className:"ns-seal-word",children:n}),c<J.length-1?" ":""]},`${a}-${c}`))})]}),e.jsxs("footer",{className:"ns-seal-impression","data-phase":l,"data-seal-attribution":"",children:[e.jsx("cite",{className:"ns-seal-cite",children:$.author}),$.role?e.jsxs("span",{className:"ns-seal-role",children:[", ",$.role]}):null]})]}),e.jsxs("div",{className:"ns-seal-controls",children:[e.jsx("button",{type:"button",className:"ns-seal-btn",onClick:re,"aria-label":r?"Previous testimonial":"上一条评价",children:r?"Prev":"上一项"}),e.jsx("button",{type:"button",className:"ns-seal-btn",onClick:oe,"aria-label":r?"Next testimonial":"下一条评价",children:r?"Next":"下一步"}),e.jsx("button",{type:"button",className:"ns-seal-btn",onClick:ie,"aria-pressed":f,"aria-label":f?r?"Resume testimonial rotation":"继续轮播评价":r?"Pause testimonial rotation":"暂停轮播评价","data-seal-pause":"",children:f?r?"Resume":"继续":r?"Pause":"暂停"})]})]})}const xe=`
.ns-seal-root {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  max-width: 560px;
  font-family: var(--font-sans, ui-sans-serif, system-ui);
  color: var(--foreground);
}
.ns-seal-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--background);
  padding: 28px 24px 20px;
}
.ns-seal-stage {
  position: relative;
  overflow: hidden;
  padding-top: ${u+16}px;
  min-height: 116px;
}
.ns-seal-barrel-wrap {
  position: absolute;
  top: 0;
  left: 0;
  width: ${p}px;
  height: ${u}px;
  pointer-events: none;
  will-change: transform;
}
.ns-seal-barrel-svg {
  display: block;
}
.ns-seal-quote {
  margin: 0;
  padding: 0;
  border: none;
  position: relative;
  font-size: 1.05rem;
  line-height: 1.55;
  font-weight: 500;
}
.ns-seal-word {
  display: inline-block;
  opacity: 0;
  color: var(--foreground);
  border-radius: 3px;
  padding: 0 1px;
}
.ns-seal-word[data-revealed] {
  opacity: 1;
  animation: ns-seal-press 400ms ease-out both;
}
.ns-seal-quote[data-phase="clearing"] {
  filter: blur(6px);
  opacity: 0;
  transition: filter ${P}ms ease-in, opacity ${P}ms ease-in;
}
@keyframes ns-seal-press {
  0% {
    text-shadow: 0 1px 0 var(--background);
    background-color: color-mix(in oklab, var(--ns-muted) 45%, transparent);
  }
  100% {
    text-shadow: none;
    background-color: transparent;
  }
}
.ns-seal-impression {
  margin-top: 16px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.8rem;
  color: var(--ns-muted);
}
.ns-seal-cite {
  font-style: normal;
  color: var(--foreground);
  opacity: 0;
  transform: translateY(4px);
  display: inline-block;
  transition: opacity 300ms ease, transform 300ms ease;
}
.ns-seal-role {
  opacity: 0;
  transition: opacity 300ms ease;
}
.ns-seal-impression[data-phase="stamped"] .ns-seal-cite,
.ns-seal-impression[data-phase="clearing"] .ns-seal-cite {
  opacity: 1;
  transform: translateY(0);
}
.ns-seal-impression[data-phase="stamped"] .ns-seal-role,
.ns-seal-impression[data-phase="clearing"] .ns-seal-role {
  opacity: 1;
}
.ns-seal-impression[data-phase="clearing"] {
  filter: blur(6px);
  opacity: 0;
  transition: filter ${P}ms ease-in, opacity ${P}ms ease-in;
}
.ns-seal-impression[data-phase="clearing"] .ns-seal-cite,
.ns-seal-impression[data-phase="clearing"] .ns-seal-role {
  transition: none;
}
.ns-seal-controls {
  display: flex;
  gap: 8px;
}
.ns-seal-btn {
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--foreground);
  border-radius: 6px;
  padding: 6px 12px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.78rem;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease;
  outline: none;
}
.ns-seal-btn:hover {
  border-color: var(--ns-muted);
  background: color-mix(in oklab, var(--foreground) 4%, transparent);
}
.ns-seal-btn:focus-visible {
  outline: 2px solid var(--ns-accent);
  outline-offset: 2px;
}
.ns-seal-btn[aria-pressed="true"] {
  border-color: var(--foreground);
}

.ns-seal-root[data-reduced] .ns-seal-word {
  animation: none !important;
  transition: none !important;
}
.ns-seal-root[data-reduced] .ns-seal-quote,
.ns-seal-root[data-reduced] .ns-seal-impression,
.ns-seal-root[data-reduced] .ns-seal-cite,
.ns-seal-root[data-reduced] .ns-seal-role {
  transition: none !important;
  filter: none !important;
}

@media (prefers-reduced-motion: reduce) {
  .ns-seal-word {
    animation: none !important;
  }
  .ns-seal-quote,
  .ns-seal-impression,
  .ns-seal-cite,
  .ns-seal-role,
  .ns-seal-btn {
    transition: none !important;
    filter: none !important;
  }
}
`;function ve(){return e.jsx("div",{className:"ns-stage",children:e.jsx(he,{})})}export{ve as default};
