import{r as s,j as e}from"./client-C42KW-Vk.js";import{s as t}from"./stage-i18n-CrbE8SK_.js";const F={0:[".###.","#...#","#..##","#.#.#","##..#","#...#",".###."],1:["..#..",".##..","..#..","..#..","..#..","..#..",".###."],2:[".###.","#...#","....#","...#.","..#..",".#...","#####"],3:[".###.","#...#","....#","..##.","....#","#...#",".###."],4:["...#.","..##.",".#.#.","#..#.","#####","...#.","...#."],5:["#####","#....","####.","....#","....#","#...#",".###."],6:["..##.",".#...","#....","####.","#...#","#...#",".###."],7:["#####","....#","...#.","..#..",".#...",".#...",".#..."],8:[".###.","#...#","#...#",".###.","#...#","#...#",".###."],9:[".###.","#...#","#...#",".####","....#","...#.",".##.."],$:["..#..",".####","#.#..",".###.","..#.#","####.","..#.."],",":[".....",".....",".....",".....","..##.","..#..",".#..."],".":[".....",".....",".....",".....",".....",".##..",".##.."],V:["#...#","#...#","#...#","#...#","#...#",".#.#.","..#.."],O:[".###.","#...#","#...#","#...#","#...#","#...#",".###."],I:["#####","..#..","..#..","..#..","..#..","..#..","#####"],D:["####.","#...#","#...#","#...#","#...#","#...#","####."]},G=[".....",".....",".....",".....",".....",".....","....."],S=60,H=4e3,K=5,q=1.1,z=7,W=2;function L(i){const d=[[],[],[],[],[],[],[]],o=[...i];return o.forEach((c,l)=>{const u=F[c]??G;for(let a=0;a<7;a++)for(let f=0;f<5;f++)d[a].push(u[a][f]==="#");if(l<o.length-1)for(let a=0;a<7;a++)d[a].push(!1)}),{rows:d,cols:d[0]?.length??0}}function J(i,d){const o=Math.abs(i).toFixed(2),[c,l]=o.split("."),u=c.replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${i<0?"-":""}${d}${u}.${l}`}function A({layout:i,headCol:d,cell:o,gap:c}){const l=[],u=Math.min(d,i.cols-1);for(let a=0;a<7;a++){const f=i.rows[a];for(let p=0;p<=u;p++)f[p]&&l.push(e.jsx("span",{className:"ns-pf-hole",style:{gridColumn:p+1,gridRow:a+1}},`${a}-${p}`))}return e.jsx("div",{className:"ns-pf-grid",style:{gridTemplateColumns:`repeat(${i.cols}, ${o}px)`,gridTemplateRows:`repeat(7, ${o}px)`,gap:`${c}px`,width:i.cols*o+Math.max(0,i.cols-1)*c,height:7*o+6*c},children:l})}function Q({amount:i=1180,currency:d="$",invoiceId:o="INV-2041",label:c=t?"Invoice":"发票",onIssue:l,onVoid:u,className:a=""}){const f=s.useId().replace(/:/g,""),p=s.useRef(null),b=s.useRef(!1),y=s.useRef(void 0),N=s.useRef(l);N.current=l;const C=s.useRef(u);C.current=u;const[n,g]=s.useState("unissued"),[E,I]=s.useState(-1),[T,R]=s.useState(-1),[x,V]=s.useState(!1),[D,j]=s.useState(""),v=s.useMemo(()=>J(i,d),[i,d]),h=s.useMemo(()=>L(v),[v]),k=s.useMemo(()=>L("VOID"),[]);s.useLayoutEffect(()=>{const r=window.matchMedia("(prefers-reduced-motion: reduce)");b.current=r.matches,r.matches&&(I(h.cols-1),g("issued"));const m=()=>{b.current=r.matches};return r.addEventListener("change",m),()=>r.removeEventListener("change",m)},[]),s.useEffect(()=>()=>clearTimeout(y.current),[]);const w=s.useCallback(()=>{const r=p.current;!r||b.current||(r.classList.remove("ns-pf-flinch"),r.offsetWidth,r.classList.add("ns-pf-flinch"))},[]);s.useEffect(()=>{if(n!=="issuing")return;let r=-1;const m=setInterval(()=>{r+=1,I(r),w(),r>=h.cols-1&&(clearInterval(m),g("issued"),j(`${t?"Invoice ":"发票 "}${o}${t?" issued for ":" 已开具，金额为 "}${v}${t?".":"。"}`),N.current?.())},S);return()=>clearInterval(m)},[n,h.cols,w,o,v]),s.useEffect(()=>{if(n!=="voiding")return;let r=-1;const m=setInterval(()=>{r+=1,R(r),w(),r>=k.cols-1&&(clearInterval(m),g("voided"),j(`${t?"Invoice ":"发票 "}${o}${t?" voided.":" 已作废。"}`),C.current?.())},S);return()=>clearInterval(m)},[n,k.cols,w,o]);const O=s.useCallback(()=>{if(n==="unissued"){if(b.current){I(h.cols-1),g("issued"),j(`${t?"Invoice ":"发票 "}${o}${t?" issued for ":" 已开具，金额为 "}${v}${t?".":"。"}`),N.current?.();return}g("issuing")}},[n,h.cols,o,v]),$=s.useCallback(()=>{clearTimeout(y.current),V(!1)},[]),P=s.useCallback(()=>{if(n==="issued"){if(!x){V(!0),y.current=setTimeout(()=>V(!1),H);return}if($(),b.current){R(k.cols-1),g("voided"),j(`${t?"Invoice ":"发票 "}${o}${t?" voided.":" 已作废。"}`),C.current?.();return}g("voiding")}},[n,x,$,k.cols,o]),Y=s.useCallback(r=>{r.key==="Escape"&&x&&(r.preventDefault(),$())},[x,$]),M=h.cols>1?Math.max(0,Math.min(1,(E+1)/h.cols)):0,_={unissued:"Not yet issued",issuing:t?"Issuing…":"正在开具…",issued:t?"Issued":"已签发",voiding:t?"Voiding…":"正在作废…",voided:t?"Void":"虚空"},B=n==="voided"?" — VOID, does not settle.":n==="unissued"||n==="issuing"?t?" (draft, not yet issued)":" （草稿，尚未开具）":"";return e.jsxs("div",{className:`ns-pf-root w-full max-w-sm ${a}`,children:[e.jsx("style",{children:U}),e.jsx("span",{role:"status","aria-live":"polite","aria-atomic":"true",className:"sr-only",children:D}),e.jsxs("div",{ref:p,className:`ns-pf-sheet relative overflow-hidden rounded-[16px] border border-border p-5 ${n!=="unissued"?"ns-pf-active":""}`,"aria-hidden":"true",children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-3",children:[e.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-ns-muted",children:c}),e.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.15em] text-ns-muted",children:o})]}),e.jsxs("div",{className:"ns-pf-mech relative mt-4",children:[e.jsx(A,{layout:h,headCol:E,cell:K,gap:q}),(n==="voiding"||n==="voided")&&e.jsx("div",{className:"ns-pf-void-layer absolute left-1/2 top-1/2",style:{transform:"translate(-50%, -50%) rotate(-14deg)"},children:e.jsx(A,{layout:k,headCol:T,cell:z,gap:W})})]}),e.jsxs("div",{className:"ns-pf-track mt-4",children:[e.jsx("div",{className:"ns-pf-track-fill",style:{width:`${M*100}%`}}),e.jsx("div",{className:"ns-pf-track-head",style:{left:`${M*100}%`}})]})]}),e.jsxs("p",{id:`pf-amount-${f}`,className:"sr-only",children:[c," ",o,": ",v,B]}),e.jsxs("div",{className:"mt-3 flex items-center justify-between gap-3",children:[e.jsx("span",{className:"ns-pf-status-badge font-mono text-[11px] uppercase tracking-[0.12em] text-ns-muted",children:_[n]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{type:"button","data-pf-issue":!0,onClick:O,disabled:n!=="unissued","aria-describedby":`pf-amount-${f}`,className:"ns-pf-btn",children:n==="unissued"?t?"Issue":"问题":n==="issuing"?t?"Issuing…":"正在开具…":t?"Issued":"已签发"}),e.jsx("button",{type:"button","data-pf-void":!0,onClick:P,onKeyDown:Y,onBlur:()=>x&&$(),disabled:n!=="issued",className:`ns-pf-btn ${x?"ns-pf-btn-armed":""}`,children:n==="voided"?t?"Voided":"已作废":n==="voiding"?t?"Voiding…":"正在作废…":x?t?"Confirm void":"确认作废":t?"Void":"虚空"})]})]})]})}const U=`
/* A hole is var(--background) showing through the sheet, so the sheet tint IS
   the contrast that makes the punched figure readable. At the original 4% the
   paper sat 4% off the hole colour and the whole figure rode on the 1px ring
   below — which, on a ~5px dot in --border, rendered the amount essentially
   invisible in the light theme (verified in light-open.png). 10% gives the
   paper a real edge against the void in both themes without turning the sheet
   into a filled block. */
.ns-pf-sheet{ background: color-mix(in oklab, var(--foreground) 10%, var(--background)); }
.ns-pf-grid{ position: relative; display: grid; }
.ns-pf-hole{
  background: var(--background);
  border-radius: 9999px;
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--foreground) 35%, transparent);
}
.ns-pf-void-layer{ opacity: 0.92; }
@keyframes ns-pf-flinch-kf{
  0%{ transform: translateY(0); }
  35%{ transform: translateY(1px); }
  70%{ transform: translateY(-0.3px); }
  100%{ transform: translateY(0); }
}
.ns-pf-flinch{ animation: ns-pf-flinch-kf 90ms ease-out; }

.ns-pf-track{ position: relative; height: 2px; border-radius: 9999px; background: color-mix(in oklab, var(--ns-muted) 30%, transparent); }
.ns-pf-track-fill{ position: absolute; inset: 0 auto 0 0; height: 100%; border-radius: 9999px; background: var(--border); transition: width 60ms linear; }
.ns-pf-track-head{ position: absolute; top: 50%; width: 3px; height: 8px; margin-left: -1.5px; border-radius: 1px; background: var(--foreground); transform: translateY(-50%); transition: left 60ms linear; }

.ns-pf-btn{
  border-radius: 9999px;
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--foreground);
  padding: 0.4rem 0.9rem;
  font-size: 0.75rem;
  font-weight: 500;
  transition: border-color 150ms ease-out, color 150ms ease-out;
}
.ns-pf-btn:hover:not(:disabled){ border-color: var(--foreground); }
.ns-pf-btn:disabled{ color: var(--ns-muted); cursor: not-allowed; }
.ns-pf-btn:focus-visible{ outline: 2px solid var(--ns-accent); outline-offset: 2px; }
.ns-pf-btn-armed{ border-color: var(--ns-accent); color: var(--ns-accent); }

@media (prefers-reduced-motion: reduce){
  .ns-pf-flinch{ animation: none !important; }
  .ns-pf-track-fill, .ns-pf-track-head{ transition: none !important; }
  .ns-pf-btn{ transition: none !important; }
}
`;function ee(){return e.jsx("div",{className:"ns-stage",children:e.jsx(Q,{onIssue:()=>{},onVoid:()=>{}})})}export{ee as default};
