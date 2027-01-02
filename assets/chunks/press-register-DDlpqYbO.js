import{r as n,j as e}from"./client-C42KW-Vk.js";import{s as d}from"./stage-i18n-CrbE8SK_.js";const se=6,re=.3,B=280,ne=.95,oe=2*ne*Math.sqrt(B),ie=.002,ae=.01,ce=900,V=60,C="ns-pr-strike",le='button, [href], input, [tabindex]:not([tabindex="-1"])';function q(r,s,i){return r<s?s:r>i?i:r}function z(r){const s=r.trim();return s===""?[]:s.split(/\s+/)}function de(r,s){const i=r.length,u=s.length,o=new Array(u+1);for(let l=0;l<=u;l++)o[l]=l;for(let l=1;l<=i;l++){let b=o[0];o[0]=l;for(let a=1;a<=u;a++){const g=o[a];o[a]=r[l-1]===s[a-1]?b:1+Math.min(b,o[a],o[a-1]),b=g}}return o[u]}function ue(r,s){return r==="kept"?`Resolved — kept your version, out of register with ${s} no longer.`:r==="theirs"?`Resolved — took ${s}'s version, plates back in register.`:`Resolved — merged with ${s}'s version, plates back in register.`}function U({ghost:r,dx:s,dy:i}){const u=r?10+s:10,o=r?10+i:10;return e.jsxs("g",{children:[e.jsx("line",{x1:u,y1:o-4,x2:u,y2:o+4,stroke:r?"var(--ns-muted)":"var(--foreground)",strokeWidth:1.1,strokeLinecap:"round"}),e.jsx("line",{x1:u-4,y1:o,x2:u+4,y2:o,stroke:r?"var(--ns-muted)":"var(--foreground)",strokeWidth:1.1,strokeLinecap:"round"})]})}function M({corner:r,dx:s,dy:i}){return e.jsxs("svg",{"aria-hidden":"true",width:20,height:20,viewBox:"0 0 20 20",className:`ns-pr-mark ns-pr-mark-${r}`,children:[e.jsx(U,{ghost:!0,dx:s,dy:i}),e.jsx(U,{ghost:!1,dx:0,dy:0})]})}function fe({text:r,theirText:s,collaboratorName:i,onResolve:u,className:o=""}){const[l,b]=n.useState(r),{dist:a,dRaw:g}=n.useMemo(()=>{const t=z(l),p=z(s),f=de(t,p),m=Math.max(t.length,1);return{dist:f,dRaw:q(f/m,0,1)}},[l,s]),[v,A]=n.useState(()=>g>0?"conflict":"clear"),[Z,S]=n.useState(0),[I,L]=n.useState(!1),[Y,H]=n.useState(""),_=n.useRef(!1),F=n.useRef(0),T=n.useRef(null),R=n.useRef(null),D=n.useRef(null),$=n.useRef(null),K=n.useId(),G=n.useId(),O=v==="resolving"?Z:v==="conflict"?g:0,E=v!=="clear",W=O*se,k=W,y=W*.4,J=O*re,Q=`translate(${k.toFixed(2)}px, ${y.toFixed(2)}px) skewX(${J.toFixed(3)}deg)`,ee=n.useCallback(()=>{const t=R.current;!t||t.open||(L(!0),t.showModal())},[]),w=n.useCallback(t=>{L(!1),R.current?.close(),t&&D.current?.focus()},[]),N=n.useCallback(()=>{const t=T.current;t&&(t.classList.remove(C),t.offsetWidth,t.classList.add(C),window.setTimeout(()=>t.classList.remove(C),V)),document.activeElement===D.current&&t?.focus(),A("clear")},[]),P=n.useCallback(t=>{if(_.current)return;if(_.current=!0,b(t==="theirs"?s:r),H(ue(t,i)),u?.(t,{mine:r,theirs:s}),w(!1),window.matchMedia("(prefers-reduced-motion: reduce)").matches){S(0),A("resolving"),requestAnimationFrame(()=>N());return}F.current=g,S(g),A("resolving")},[r,s,i,u,w,g,N]);return n.useEffect(()=>{if(v!=="resolving"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let p=0,f=performance.now(),m=F.current,c=0;const h=f+ce,j=x=>{const X=Math.min((x-f)/1e3,.03333333333333333);f=x;const te=-B*m-oe*c;if(c+=te*X,m+=c*X,Math.abs(m)<ie&&Math.abs(c)<ae||x>=h){S(0),N();return}S(q(m,0,1)),p=requestAnimationFrame(j)};return p=requestAnimationFrame(j),()=>cancelAnimationFrame(p)},[v,N]),n.useEffect(()=>{if(!I)return;const t=R.current,p=c=>{if(c.key!=="Tab"||!t)return;const h=Array.from(t.querySelectorAll(le));if(h.length===0)return;const j=h[0],x=h[h.length-1];c.shiftKey&&document.activeElement===j?(c.preventDefault(),x.focus()):!c.shiftKey&&document.activeElement===x&&(c.preventDefault(),j.focus())},f=c=>{c.preventDefault(),w(!0)},m=c=>{c.target===t&&w(!1)};return document.addEventListener("keydown",p),t?.addEventListener("cancel",f),t?.addEventListener("pointerdown",m),$.current?.focus(),()=>{document.removeEventListener("keydown",p),t?.removeEventListener("cancel",f),t?.removeEventListener("pointerdown",m)}},[I,w]),e.jsxs("div",{className:`relative ${o}`,children:[e.jsx("style",{children:pe}),e.jsxs("div",{ref:T,tabIndex:-1,className:"ns-pr-block relative rounded-md border border-border bg-background p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent","aria-describedby":E?K:void 0,children:[e.jsxs("div",{className:"ns-pr-stack",children:[e.jsx("p",{className:"ns-pr-mine m-0 text-sm leading-relaxed text-foreground",children:l}),E&&e.jsx("p",{"aria-hidden":"true",className:"ns-pr-ghost m-0 text-sm leading-relaxed",style:{transform:Q,opacity:.35,color:"var(--ns-muted)"},children:s})]}),E&&e.jsxs(e.Fragment,{children:[e.jsx(M,{corner:"tl",dx:k,dy:y}),e.jsx(M,{corner:"tr",dx:k,dy:y}),e.jsx(M,{corner:"bl",dx:k,dy:y}),e.jsx(M,{corner:"br",dx:k,dy:y})]})]}),E&&e.jsxs(e.Fragment,{children:[e.jsxs("p",{id:K,className:"sr-only",children:[i,d?" has unsynced changes to this paragraph, ":" 对此段有尚未同步的更改， ",a,d?" word":" 单词",a===1?"":"s",d?" differ.":" 存在差异。"]}),e.jsxs("div",{className:"mt-2 flex items-center gap-2",children:[e.jsx("button",{ref:D,type:"button","data-pr-review":!0,onClick:ee,className:"ns-pr-review inline-flex items-center gap-1.5 rounded-sm border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-ns-accent hover:text-ns-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:d?"Review changes":"查看变更"}),e.jsxs("span",{"aria-hidden":"true",className:"font-mono text-[11px] text-ns-muted",children:[i," · ",a,d?" word":" 单词",a===1?"":"s"]})]})]}),e.jsx("p",{role:"status","aria-live":"polite",className:"sr-only",children:Y}),e.jsxs("dialog",{ref:R,role:"dialog","aria-modal":"true","aria-labelledby":G,className:"ns-pr-dialog",children:[e.jsxs("h2",{id:G,className:"m-0 text-sm font-medium text-foreground",children:[d?"Unsynced changes from ":"未同步的更改来自 ",i]}),e.jsxs("p",{className:"mb-0 mt-1.5 text-xs leading-relaxed text-ns-muted",children:[a,d?" word":" 单词",a===1?"":"s",d?" differ from your version of this paragraph.":" ，与此段落的本地版本不同。"]}),e.jsx("div",{className:"mt-4 rounded-sm border border-border bg-background p-2.5 font-mono text-xs leading-relaxed text-ns-muted",children:s}),e.jsxs("div",{className:"mt-4 flex flex-wrap justify-end gap-2",children:[e.jsx("button",{type:"button",onClick:()=>P("merged"),className:"ns-pr-btn rounded-sm border border-border bg-background px-3 py-1.5 text-xs text-foreground transition-colors hover:border-ns-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:d?"Merge":"合并"}),e.jsx("button",{type:"button",onClick:()=>P("theirs"),className:"ns-pr-btn rounded-sm border border-border bg-background px-3 py-1.5 text-xs text-foreground transition-colors hover:border-ns-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:d?"Take theirs":"采用对方版本"}),e.jsx("button",{ref:$,type:"button",onClick:()=>P("kept"),className:"ns-pr-btn rounded-sm border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-ns-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",children:d?"Keep mine":"保留我的版本"})]})]})]})}const pe=`
.ns-pr-stack{display:grid;}
.ns-pr-stack > *{grid-area:1/1;}
/* the reader's own text stays the top plate; the ghost is unpositioned
   (static) and painted first in DOM order, so without this it would
   composite OVER the real text instead of behind it. */
.ns-pr-mine{position:relative;z-index:1;}
.ns-pr-ghost{pointer-events:none;will-change:transform;}
.ns-pr-mark{position:absolute;pointer-events:none;overflow:visible;}
.ns-pr-mark-tl{top:-10px;left:-10px;}
.ns-pr-mark-tr{top:-10px;right:-10px;}
.ns-pr-mark-bl{bottom:-10px;left:-10px;}
.ns-pr-mark-br{bottom:-10px;right:-10px;}

@keyframes ns-pr-strike{
  0%{filter:contrast(1) brightness(1);}
  40%{filter:contrast(1.2) brightness(1.06);}
  100%{filter:contrast(1) brightness(1);}
}
/* Deliberately NOT gated behind prefers-reduced-motion: this is the single
   60ms acknowledgement frame the spec calls out as the reduced-motion
   resolution itself ("resolves with the strike frame alone") — a filter
   flash on existing pixels, not a translate/scale motion. */
.ns-pr-strike{animation:ns-pr-strike ${V}ms ease-out;}

dialog.ns-pr-dialog{
  /* A host that resets margin to 0 on every element (Tailwind preflight,
     most CSS resets) kills the UA stylesheet's own <dialog> centering,
     which depends on margin:auto with an implicit inset. Pin position and
     centering explicitly instead of relying on that default. */
  position:fixed;
  top:50%;
  left:50%;
  margin:0;
  transform:translate(-50%, -50%) scale(0.96);
  border:1px solid var(--border);
  border-radius:12px;
  background:var(--background);
  color:var(--foreground);
  padding:16px;
  width:min(26rem, calc(100vw - 2rem));
  opacity:0;
  transition:opacity 180ms cubic-bezier(0.16,1,0.3,1), transform 180ms cubic-bezier(0.16,1,0.3,1), overlay 180ms allow-discrete, display 180ms allow-discrete;
}
dialog.ns-pr-dialog[open]{
  opacity:1;
  transform:translate(-50%, -50%) scale(1);
}
@starting-style{
  dialog.ns-pr-dialog[open]{
    opacity:0;
    transform:translate(-50%, -50%) scale(0.96);
  }
}
/* Never a hardcoded grey: the scrim is a translucent wash of --background
   itself (not --foreground), so it reads as a soft dim of the page in
   whichever theme is active rather than a flat mid-grey overlay, with a
   blur for the "more smooth" ask instead of a harder darkening trick. */
dialog.ns-pr-dialog::backdrop{
  background:color-mix(in srgb, var(--background) 55%, transparent);
  backdrop-filter:blur(6px);
  -webkit-backdrop-filter:blur(6px);
  opacity:0;
  transition:opacity 180ms cubic-bezier(0.16,1,0.3,1), display 180ms allow-discrete, overlay 180ms allow-discrete;
}
dialog.ns-pr-dialog[open]::backdrop{
  opacity:1;
}
@starting-style{
  dialog.ns-pr-dialog[open]::backdrop{
    opacity:0;
  }
}
@media (prefers-reduced-motion: reduce){
  dialog.ns-pr-dialog{
    transition:opacity 120ms linear;
    transform:translate(-50%, -50%);
  }
  dialog.ns-pr-dialog[open]{
    transform:translate(-50%, -50%);
  }
  @starting-style{
    dialog.ns-pr-dialog[open]{
      transform:translate(-50%, -50%);
    }
  }
  dialog.ns-pr-dialog::backdrop{
    transition:opacity 120ms linear;
  }
}
`;function xe(){return e.jsx("div",{className:"ns-stage",children:e.jsx(fe,{text:d?"Sample paragraph text for previewing typography.":"这是一段用来预览排版的示例文字。",theirText:d?"Sample":"示例",collaboratorName:"2026-11-15T09:00:00.000Z",onResolve:()=>{}})})}export{xe as default};
