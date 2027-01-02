import{r as c,j as i}from"./client-C42KW-Vk.js";import{s as r}from"./stage-i18n-CrbE8SK_.js";const fe=7,F=110;function pe({items:_,index:w,defaultIndex:U,onIndexChange:q,onSelect:N,itemWidth:k=280,itemHeight:J=280,angle:L=50,reflection:X=!0,caption:V=!0,renderCaption:B,controls:R=!0,ticks:$=!0,sound:K=!1,"aria-label":Q=r?"Cover flow":"封面流",className:Z}){const h=_.length,v=Math.max(h-1,0),T=(e=>Math.min(Math.max(e,0),v))(w??U??Math.floor(v/2)),[m,W]=c.useState(T),[ee,te]=c.useState(1),[y,ae]=c.useState(1),I=c.useRef(null),Y=c.useRef([]),s=c.useRef({pos:T,target:T,vel:0,raf:0,last:0,active:T}),l=c.useRef({angle:L,scale:y,itemWidth:k,onIndexChange:q,sound:K,count:h});l.current={angle:L,scale:y,itemWidth:k,onIndexChange:q,sound:K,count:h};const A=c.useRef(!1);c.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)");A.current=e.matches;const t=()=>A.current=e.matches;return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]);const b=c.useRef(null),re=()=>{const e=b.current;if(!e||e.state!=="running")return;const t=e.currentTime,a=e.createOscillator(),n=e.createGain();a.type="triangle",a.frequency.setValueAtTime(2200,t),a.frequency.exponentialRampToValueAtTime(900,t+.03),n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.05,t+.004),n.gain.exponentialRampToValueAtTime(1e-4,t+.045),a.connect(n).connect(e.destination),a.start(t),a.stop(t+.05)},z=()=>{if(!l.current.sound)return;const e=window.AudioContext??window.webkitAudioContext;!b.current&&e&&(b.current=new e),b.current?.state==="suspended"&&b.current.resume()};c.useEffect(()=>()=>{b.current?.close()},[]);const f=c.useCallback(()=>{const{pos:e}=s.current,{angle:t,scale:a,itemWidth:n}=l.current,o=n*.78*a,u=n*.27*a,S=n*.7*a;Y.current.forEach((g,ue)=>{if(!g)return;const C=ue-e,M=Math.abs(C);if(M>fe+1){g.style.visibility="hidden";return}const j=Math.min(M,1),O=Math.sign(C),de=O*(j*o+Math.max(M-1,0)*u);g.style.visibility="";const le=1-j*.08-Math.min(Math.max(M-1,0),4)*.015;g.style.transform=`translate3d(${de}px, 0, ${-j*S}px) rotateY(${-O*j*t}deg) scale(${le.toFixed(4)})`,g.style.zIndex=String(1e3-Math.round(M*10)),g.style.setProperty("--ui-cf-t",j.toFixed(3)),g.style.setProperty("--ui-cf-d",Math.min(Math.max(C,-1.5),1.5).toFixed(3)),g.dataset.side=C<0?"left":"right"});const p=Math.round(Math.min(Math.max(e,0),l.current.count-1));p!==s.current.active&&(te(p>s.current.active?1:-1),s.current.active=p,W(p),l.current.onIndexChange?.(p),re())},[]),E=c.useCallback(()=>{const e=s.current;if(e.raf)return;e.last=performance.now();const t=a=>{const n=Math.min(a-e.last,32)/1e3;e.last=a;const o=190,u=2*Math.sqrt(o)*.92;if(e.vel+=(o*(e.target-e.pos)-u*e.vel)*n,e.pos+=e.vel*n,Math.abs(e.target-e.pos)<6e-4&&Math.abs(e.vel)<.002){e.pos=e.target,e.vel=0,e.raf=0,f();return}f(),e.raf=requestAnimationFrame(t)};e.raf=requestAnimationFrame(t)},[f]),d=c.useCallback(e=>{const t=s.current;t.target=Math.min(Math.max(Math.round(e),0),l.current.count-1),A.current?(t.pos=t.target,t.vel=0,f()):E()},[f,E]);c.useEffect(()=>()=>cancelAnimationFrame(s.current.raf),[]),c.useEffect(()=>{w!==void 0&&w!==Math.round(s.current.target)&&d(w)},[w,d]),c.useEffect(()=>{s.current.target>v?d(v):f()},[v,d,f]),c.useLayoutEffect(()=>{const e=I.current;if(!e)return;const t=()=>ae(Math.min(1,Math.max(.5,e.clientWidth/(k*3.2))));t();const a=new ResizeObserver(t);return a.observe(e),()=>a.disconnect()},[k]),c.useLayoutEffect(f);const D=c.useRef(0);c.useEffect(()=>{const e=I.current;if(!e)return;const t=a=>{const n=a.shiftKey&&!a.deltaX?a.deltaY:a.deltaX;if(Math.abs(n)<=Math.abs(a.deltaY)&&!a.shiftKey)return;a.preventDefault(),z();const o=s.current,u=F*l.current.scale*1.4;o.target=Math.min(Math.max(o.target+n/u,-.35),l.current.count-1+.35),E(),window.clearTimeout(D.current),D.current=window.setTimeout(()=>d(o.target+Math.sign(n)*.3),110)};return e.addEventListener("wheel",t,{passive:!1}),()=>{e.removeEventListener("wheel",t),window.clearTimeout(D.current)}},[E,d]);const P=c.useRef(null),ie=e=>{if(e.button!==0)return;z();const t=e.target.closest("[data-cf-index]");P.current={id:e.pointerId,x:e.clientX,from:s.current.pos,moved:!1,hit:t?Number(t.dataset.cfIndex):null,samples:[{x:e.clientX,t:performance.now()}]}},ne=e=>{const t=P.current;if(!t||t.id!==e.pointerId)return;const a=e.clientX-t.x;if(!t.moved){if(Math.abs(a)<6)return;t.moved=!0,e.currentTarget.setPointerCapture(e.pointerId),e.currentTarget.dataset.dragging=""}const n=s.current;cancelAnimationFrame(n.raf),n.raf=0;let o=t.from-a/(F*l.current.scale);const u=l.current.count-1;o<0&&(o=o*.3),o>u&&(o=u+(o-u)*.3),n.pos=n.target=o,n.vel=0,t.samples.push({x:e.clientX,t:performance.now()}),t.samples.length>6&&t.samples.shift(),f()},G=e=>{const t=P.current;if(!t||t.id!==e.pointerId)return;if(P.current=null,delete e.currentTarget.dataset.dragging,!t.moved){if(t.hit===null)return;t.hit===Math.round(s.current.target)?N?.(_[t.hit],t.hit):d(t.hit);return}const a=t.samples[0],n=t.samples[t.samples.length-1],o=Math.max(n.t-a.t,1),u=-((n.x-a.x)/o)*1e3/(F*l.current.scale),S=s.current;S.vel=A.current?0:u;let p=Math.round(S.pos+u*.18);Math.abs(u)>.8&&p===Math.round(t.from)&&(p+=Math.sign(u)),d(p)},ce=e=>{const t=Math.round(s.current.target),a={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:v};e.key in a?(e.preventDefault(),z(),d(a[e.key])):(e.key==="Enter"||e.key===" ")&&N&&e.target===e.currentTarget&&(e.preventDefault(),N(_[t],t))},x=_[m],oe=Math.round(k*y),se=Math.round(J*y),H=(e,t=!1)=>i.jsx("div",{className:"ui-cf__media",children:e.cover??(e.image?i.jsx("img",{src:e.image,alt:t?"":e.alt??e.title??"",draggable:!1,loading:"lazy",decoding:"async",onError:a=>a.currentTarget.style.visibility="hidden"}):null)});return i.jsxs("div",{className:["ui-cf",Z].filter(Boolean).join(" "),style:{"--ui-cf-w":`${oe}px`,"--ui-cf-h":`${se}px`},"data-reflection":X||void 0,children:[i.jsx("style",{href:"ui-cover-flow",precedence:"default",children:he}),i.jsx("div",{ref:I,className:"ui-cf__viewport",role:"region","aria-roledescription":"carousel","aria-label":Q,tabIndex:0,onKeyDown:ce,onPointerDown:ie,onPointerMove:ne,onPointerUp:G,onPointerCancel:G,"data-selectable":N?"":void 0,children:i.jsx("div",{className:"ui-cf__stage",style:{perspective:`${Math.round(1e3*y)}px`},children:_.map((e,t)=>i.jsxs("div",{ref:a=>{Y.current[t]=a},className:"ui-cf__item","data-cf-index":t,"data-active":t===m||void 0,role:"group","aria-roledescription":"slide","aria-label":`${t+1}${r?" of ":" / "}${h}${e.title?`: ${e.title}`:""}`,"aria-hidden":t!==m||void 0,children:[i.jsx("div",{className:"ui-cf__ground","aria-hidden":"true"}),i.jsx("div",{className:"ui-cf__card",children:H(e)}),X&&i.jsx("div",{className:"ui-cf__reflection","aria-hidden":"true",inert:!0,children:i.jsx("div",{className:"ui-cf__card",children:H(e,!0)})})]},e.id))})}),(V||R||$)&&i.jsxs("div",{className:"ui-cf__footer",children:[i.jsxs("div",{className:"ui-cf__row",children:[R&&i.jsx("button",{type:"button",className:"ui-cf__nav","aria-label":r?"Previous":"上一步",disabled:m===0,onClick:()=>d(Math.round(s.current.target)-1),children:i.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:i.jsx("path",{d:"M10 3.5 5.5 8l4.5 4.5"})})}),V&&i.jsx("div",{className:"ui-cf__caption","aria-live":"polite",children:i.jsx("div",{className:"ui-cf__caption-in","data-dir":ee>0?"next":"prev",children:x&&(B?B(x,m):i.jsxs(i.Fragment,{children:[x.title&&i.jsx("div",{className:"ui-cf__title",children:x.title}),x.subtitle&&i.jsx("div",{className:"ui-cf__subtitle",children:x.subtitle})]}))},x?.id)}),R&&i.jsx("button",{type:"button",className:"ui-cf__nav","aria-label":r?"Next":"下一步",disabled:m===v,onClick:()=>d(Math.round(s.current.target)+1),children:i.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:i.jsx("path",{d:"M6 3.5 10.5 8 6 12.5"})})})]}),$&&h>15&&i.jsxs("div",{className:"ui-cf__counter","aria-hidden":"true",children:[m+1," / ",h]}),$&&h>1&&h<=15&&i.jsx("div",{className:"ui-cf__ticks",children:_.map((e,t)=>i.jsx("button",{type:"button",tabIndex:-1,className:"ui-cf__tick","aria-label":`${r?"Show ":"显示 "}${e.title??`cover ${t+1}`}`,"aria-current":t===m||void 0,onClick:()=>d(t)},e.id))})]})]})}const he=`
.ui-cf {
  --ui-cf-ink: #171717;
  --ui-cf-muted: #8a8a8a;
  --ui-cf-card: #f1f1f1;
  --ui-cf-edge: rgba(0, 0, 0, 0.08);
  --ui-cf-dim: rgba(255, 255, 255, 0.24);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 20px -12px rgba(0, 0, 0, 0.18);
  --ui-cf-reflect: 0.22;
  --ui-cf-ground: rgba(0, 0, 0, 0.16);
  --ui-cf-tick: rgba(0, 0, 0, 0.16);
  --ui-cf-nav: #ffffff;
  --ui-cf-nav-line: #e7e7e7;
  --ui-cf-focus: rgba(23, 23, 23, 0.25);
  --ui-cf-ease: cubic-bezier(0.22, 1, 0.36, 1);
  display: grid;
  gap: 4px;
  width: 100%;
  min-width: 0;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Soft fade on both sides, so the stacks run out instead of being cut off */
.ui-cf__viewport {
  position: relative;
  overflow: hidden;
  padding: calc(var(--ui-cf-h) * 0.08) 0 0;
  height: calc(var(--ui-cf-h) * 1.08);
  border-radius: 12px;
  outline: none;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
}
.ui-cf[data-reflection] .ui-cf__viewport { height: calc(var(--ui-cf-h) * 1.4); }
.ui-cf__viewport[data-dragging] { cursor: grabbing; }
.ui-cf__viewport:focus-visible .ui-cf__item[data-active] .ui-cf__card {
  box-shadow: var(--ui-cf-shadow), 0 0 0 3px var(--ui-cf-focus);
}

.ui-cf__stage {
  position: relative;
  height: var(--ui-cf-h);
  transform-style: preserve-3d;
}
.ui-cf__item {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--ui-cf-w);
  height: var(--ui-cf-h);
  margin-left: calc(var(--ui-cf-w) / -2);
  transform-style: preserve-3d;
  will-change: transform;
}
.ui-cf__viewport[data-selectable] .ui-cf__item[data-active] { cursor: pointer; }
.ui-cf__card {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: var(--ui-cf-card);
  box-shadow: var(--ui-cf-shadow);
}
.ui-cf__media {
  position: absolute;
  inset: 0 -8%;
  transform: translateX(calc(var(--ui-cf-d, 0) * -5%));
}
.ui-cf__media > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
/* A soft shadow on the floor that fades as a cover turns away */
.ui-cf__ground {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: -3px;
  height: 8px;
  border-radius: 50%;
  background: var(--ui-cf-ground);
  filter: blur(5px);
  opacity: calc(1 - var(--ui-cf-t, 0) * 0.7);
  pointer-events: none;
}
/* Hairline edge, a dim that grows as a cover turns away, and a sheen on the side facing the light */
.ui-cf__card::before,
.ui-cf__card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
.ui-cf__card::before {
  z-index: 2;
  box-shadow: inset 0 0 0 1px var(--ui-cf-edge);
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.22), transparent 45%);
  opacity: calc(var(--ui-cf-t, 0) * 0.9);
}
.ui-cf__item[data-side="right"] .ui-cf__card::before {
  background: linear-gradient(270deg, rgba(255, 255, 255, 0.22), transparent 45%);
}
.ui-cf__card::after {
  z-index: 1;
  background: var(--ui-cf-dim);
  opacity: var(--ui-cf-t, 0);
}

/* The floor: a flipped copy that fades out – a mask, so it works on any background */
.ui-cf__reflection {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 32%;
  margin-top: 2px;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
}
.ui-cf__reflection > .ui-cf__card {
  height: var(--ui-cf-h);
  transform: scaleY(-1);
  transform-origin: 50% calc(var(--ui-cf-h) / 2);
  box-shadow: none;
}
.ui-cf__reflection > .ui-cf__card {
  position: absolute;
  bottom: auto;
  top: 0;
}

/* Caption with previous / next on either side, position ticks below */
.ui-cf__footer {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 14px;
  margin-top: calc(var(--ui-cf-h) * -0.04);
}
.ui-cf:not([data-reflection]) .ui-cf__footer { margin-top: 12px; }
.ui-cf__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 44px;
}
.ui-cf__counter { color: var(--ui-cf-muted); font-size: 12px; line-height: 14px; font-variant-numeric: tabular-nums; }
.ui-cf__ticks {
  display: flex;
  align-items: center;
  gap: 2px;
}
.ui-cf__tick {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.ui-cf__tick::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ui-cf-tick);
  transition: width 320ms var(--ui-cf-ease), background-color 200ms ease;
}
.ui-cf__tick[aria-current]::before {
  width: 14px;
  background: var(--ui-cf-ink);
}
.ui-cf__tick:hover::before { background: var(--ui-cf-muted); }
.ui-cf__tick[aria-current]:hover::before { background: var(--ui-cf-ink); }
.ui-cf__caption {
  display: grid;
  min-width: min(220px, 50vw);
  text-align: center;
}
.ui-cf__caption-in { animation: ui-cf-in 420ms var(--ui-cf-ease) both; }
.ui-cf__caption-in[data-dir="prev"] { animation-name: ui-cf-in-prev; }
.ui-cf__title {
  color: var(--ui-cf-ink);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.ui-cf__subtitle {
  color: var(--ui-cf-muted);
  font-size: 13px;
  line-height: 1.4;
}
.ui-cf__nav {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-cf-nav);
  box-shadow: inset 0 0 0 1px var(--ui-cf-nav-line), 0 1px 2px rgba(0, 0, 0, 0.05);
  color: var(--ui-cf-ink);
  cursor: pointer;
  transition: transform 160ms var(--ui-cf-ease), opacity 160ms ease;
}
.ui-cf__nav:active { transform: scale(0.92); }
.ui-cf__nav:disabled { opacity: 0.35; cursor: default; transform: none; }
.ui-cf__nav:focus-visible { outline: 2px solid var(--ui-cf-focus); outline-offset: 2px; }
.ui-cf__nav svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (pointer: coarse) {
  .ui-cf__nav { width: 40px; height: 40px; }
}

/* The caption rises in from the direction of travel */
@keyframes ui-cf-in {
  from { opacity: 0; transform: translate(14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-cf-in-prev {
  from { opacity: 0; transform: translate(-14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-cf__caption-in { animation: none; }
  .ui-cf__media { transform: none; }
  .ui-cf__tick::before { transition: none; }
  .ui-cf__nav { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cf {
  --ui-cf-ink: #ededed;
  --ui-cf-muted: #8f8f8f;
  --ui-cf-card: #1d1d20;
  --ui-cf-edge: rgba(255, 255, 255, 0.1);
  --ui-cf-dim: rgba(0, 0, 0, 0.5);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 24px -14px rgba(0, 0, 0, 0.6);
  --ui-cf-reflect: 0.3;
  --ui-cf-ground: rgba(0, 0, 0, 0.45);
  --ui-cf-tick: rgba(255, 255, 255, 0.2);
  --ui-cf-nav: #1d1d20;
  --ui-cf-nav-line: rgba(255, 255, 255, 0.1);
  --ui-cf-focus: rgba(255, 255, 255, 0.35);
}
`;function xe(){return i.jsx("div",{className:"stage",children:i.jsx(pe,{items:[{id:"a",label:r?"Sample":"示例",value:"a",href:"#",name:r?"Sample":"示例",title:r?"Sample":"示例",text:r?"Preview text":"预览文字",status:"done",quote:r?"Preview":"预览"}],options:[{label:r?"Sample":"示例",value:"a"}],steps:[{id:"a",label:r?"Step 1":"一步"}],nodes:[{id:"a",label:r?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:r?"Preview":"预览",text:r?"Preview":"预览"}],notifications:[{id:"a",title:r?"Sample":"示例",body:r?"Preview":"预览"}],tips:[{title:r?"Sample":"示例",body:r?"Preview":"预览"}],logos:[r?"A":"甲",r?"B":"乙",r?"C":"丙"],testimonials:[{name:"Ada",quote:r?"Preview":"预览",role:r?"Design":"设计"}],links:[{label:r?"Sample":"示例",href:"#"}],columns:[{id:"a",header:r?"Column":"列",accessorKey:"a"}],data:[{a:r?"Sample":"示例"}],text:r?"Preview text":"预览文字",value:r?"Preview":"预览",label:r?"Sample":"示例",code:"const n = 1",title:r?"Title":"标题",placeholder:r?"Type here":"输入"})})}export{xe as default};
