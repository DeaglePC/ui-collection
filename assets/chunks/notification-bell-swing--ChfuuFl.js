import{r as t,j as n}from"./client-C42KW-Vk.js";import{s as i}from"./stage-i18n-CrbE8SK_.js";const H=6.4,X=10,V=.22,O=.05,$=34,Z=2,J=4e3,q='button, [href], input, [tabindex]:not([tabindex="-1"])';function Q({items:k,className:I=""}){const[l,L]=t.useState(!1),[m,N]=t.useState(0),[_,z]=t.useState(""),[C,B]=t.useState([]),d=t.useRef(!1),M=t.useRef(new Set),f=t.useRef(0),p=t.useRef(0),a=t.useRef(void 0),v=t.useRef(void 0),R=t.useRef(null),u=t.useRef(null),S=t.useRef(null),w=t.useRef(null),g=t.useRef(null),E=t.useRef(0),j=t.useRef(void 0),A=t.useId();t.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)");d.current=e.matches;const r=()=>{d.current=e.matches};return e.addEventListener("change",r),()=>e.removeEventListener("change",r)},[]);const x=t.useCallback(e=>{R.current&&(R.current.style.transform=`rotate(${e}deg)`),u.current&&(u.current.style.transform=`rotate(${-e*V}deg)`)},[]),T=t.useCallback(e=>{const r=v.current??e,s=Math.min((e-r)/1e3,.05);v.current=e;const o=f.current,c=p.current,b=-90*o-H*c,h=c+b*s,G=o+h*s;if(f.current=Math.max(-$,Math.min($,G)),p.current=h,x(f.current),Math.abs(f.current)<O&&Math.abs(p.current)<O){f.current=0,p.current=0,x(0),v.current=void 0,a.current=void 0;return}a.current=requestAnimationFrame(T)},[x]),P=t.useCallback(()=>{a.current===void 0&&(a.current=requestAnimationFrame(T))},[T]),D=t.useCallback(()=>{const e=S.current;e&&(e.classList.remove(d.current?"ns-cb-badge-pulse-reduced":"ns-cb-badge-pulse"),e.offsetWidth,e.classList.add(d.current?"ns-cb-badge-pulse-reduced":"ns-cb-badge-pulse"))},[]),F=t.useCallback(()=>{a.current!==void 0&&(cancelAnimationFrame(a.current),a.current=void 0),v.current=void 0,f.current=0,p.current=0,x(0)},[x]);t.useEffect(()=>{const e=M.current,r=k.filter(s=>!e.has(s.id));M.current=new Set(k.map(s=>s.id)),r.length!==0&&(B(s=>[...r,...s]),N(s=>s+r.length),D(),d.current||(p.current+=X*r.length,P()),E.current+=r.length,window.clearTimeout(j.current),j.current=window.setTimeout(()=>{const s=E.current;E.current=0,z(`${s} new notification${s===1?"":"s"}`)},J))},[k]),t.useEffect(()=>()=>{a.current!==void 0&&cancelAnimationFrame(a.current),window.clearTimeout(j.current)},[]);const K=()=>{L(!0),F(),N(0)},y=e=>{L(!1),e&&w.current?.focus()};t.useEffect(()=>{if(!l)return;const e=o=>{if(o.key==="Escape"){o.preventDefault(),y(!0);return}if(o.key!=="Tab"||!g.current)return;const c=Array.from(g.current.querySelectorAll(q));if(c.length===0)return;const b=c[0],h=c[c.length-1];o.shiftKey&&document.activeElement===b?(o.preventDefault(),h.focus()):!o.shiftKey&&document.activeElement===h&&(o.preventDefault(),b.focus())},r=o=>{const c=o.target;g.current?.contains(c)||w.current?.contains(c)||y(!1)};return document.addEventListener("keydown",e),document.addEventListener("pointerdown",r,!0),g.current?.querySelector(q)?.focus(),()=>{document.removeEventListener("keydown",e),document.removeEventListener("pointerdown",r,!0)}},[l]);const W=e=>{if(d.current||a.current!==void 0)return;const r=e.currentTarget.getBoundingClientRect(),s=(e.clientX-(r.left+r.width/2))/(r.width/2),o=s<0?-1:1,c=Math.max(.5,Math.min(1,Math.abs(s))),b=o*c*Z;u.current&&(u.current.style.transform=`rotate(${b}deg)`)},U=()=>{a.current===void 0&&u.current&&(u.current.style.transform="rotate(0deg)")};return n.jsxs("div",{className:`ns-cb-root ${I}`,children:[n.jsx("style",{children:Y}),n.jsx("span",{role:"status","aria-live":"polite","aria-atomic":"true",className:"sr-only",children:_}),n.jsxs("button",{ref:w,type:"button","aria-haspopup":"true","aria-expanded":l,"aria-controls":l?A:void 0,"aria-label":m>0?`${i?"Notifications, ":"通知，"}${m}${i?" unread":" 条未读"}`:i?"Notifications":"通知",className:"ns-cb-trigger",onClick:()=>l?y(!1):K(),onPointerMove:W,onPointerLeave:U,children:[n.jsxs("svg",{width:"26",height:"26",viewBox:"0 0 26 26","aria-hidden":"true",focusable:"false",children:[n.jsxs("g",{ref:u,className:"ns-cb-body",style:{transformOrigin:"13px 4px"},children:[n.jsx("path",{d:"M13 3.5c-3.6 0-6 2.8-6 6.6 0 5-1.8 6.9-1.8 6.9h15.6s-1.8-1.9-1.8-6.9c0-3.8-2.4-6.6-6-6.6Z",fill:"none",stroke:"var(--foreground)",strokeWidth:"1.3",strokeLinejoin:"round"}),n.jsx("path",{d:"M10.4 19c.3 1.2 1.3 2 2.6 2s2.3-.8 2.6-2",fill:"none",stroke:"var(--foreground)",strokeWidth:"1.3",strokeLinecap:"round"})]}),n.jsxs("g",{ref:R,style:{transformOrigin:"13px 11px"},children:[n.jsx("line",{x1:"13",y1:"11",x2:"13",y2:"16.5",stroke:"var(--ns-muted)",strokeWidth:"1.2",strokeLinecap:"round"}),n.jsx("circle",{cx:"13",cy:"17.4",r:"1.5",fill:"var(--ns-muted)"})]})]}),m>0&&n.jsx("span",{ref:S,className:"ns-cb-badge","aria-hidden":"true",children:m>9?"9+":m})]}),l&&n.jsxs("div",{ref:g,id:A,role:"dialog","aria-label":i?"Notifications":"通知",className:"ns-cb-tray",children:[C.length===0?n.jsx("p",{className:"ns-cb-empty",children:i?"No notifications yet.":"暂无通知。"}):n.jsx("ul",{className:"ns-cb-list",children:C.map(e=>n.jsx("li",{className:"ns-cb-row",children:e.message},e.id))}),n.jsx("button",{type:"button",className:"ns-cb-close",onClick:()=>y(!0),children:i?"Close":"关闭"})]})]})}const Y=`
.ns-cb-root{position:relative;display:inline-block;}
.ns-cb-trigger{
  position:relative;
  display:inline-flex;align-items:center;justify-content:center;
  width:40px;height:40px;
  border:1px solid var(--border);border-radius:8px;
  background:var(--background);
  cursor:pointer;
}
.ns-cb-trigger:focus-visible{outline:2px solid var(--ns-accent);outline-offset:2px;}
.ns-cb-badge{
  position:absolute;top:2px;right:2px;
  min-width:16px;height:16px;padding:0 4px;
  display:flex;align-items:center;justify-content:center;
  border-radius:999px;
  background:var(--foreground);color:var(--background);
  font-size:10px;font-family:var(--font-geist-mono, ui-monospace, monospace);
  line-height:1;
}
@keyframes ns-cb-squash{
  0%{transform:scale(1);}
  35%{transform:scale(1.5,0.7);}
  65%{transform:scale(0.85,1.15);}
  100%{transform:scale(1);}
}
@keyframes ns-cb-fade-pulse{
  0%{opacity:1;}
  40%{opacity:0.35;}
  100%{opacity:1;}
}
.ns-cb-badge-pulse{animation:ns-cb-squash 340ms cubic-bezier(0.34,1.56,0.64,1);}
.ns-cb-badge-pulse-reduced{animation:ns-cb-fade-pulse 340ms ease;}

.ns-cb-tray{
  position:absolute;top:calc(100% + 8px);right:0;
  width:260px;max-height:280px;overflow:auto;
  border:1px solid var(--border);border-radius:12px;
  background:var(--background);
  box-shadow:0 8px 24px -8px rgba(0,0,0,0.45);
  padding:10px;
  z-index:20;
}
.ns-cb-empty{margin:8px 4px;font-size:12px;color:var(--ns-muted);}
.ns-cb-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;}
.ns-cb-row{padding:8px;border-radius:6px;font-size:13px;color:var(--foreground);}
.ns-cb-row:hover{background:color-mix(in oklab, var(--ns-muted) 10%, var(--background));}
.ns-cb-close{
  margin-top:8px;width:100%;
  padding:6px 0;
  border:1px solid var(--border);border-radius:6px;
  background:var(--background);color:var(--ns-muted);
  font-size:12px;cursor:pointer;
}
.ns-cb-close:hover{color:var(--foreground);}
.ns-cb-close:focus-visible{outline:2px solid var(--ns-accent);outline-offset:1px;}
`;function ne(){return n.jsx("div",{className:"ns-stage",children:n.jsx(Q,{items:[{id:"a",message:i?"Sample":"示例"},{id:"b",message:i?"Second item":"第二项"}]})})}export{ne as default};
