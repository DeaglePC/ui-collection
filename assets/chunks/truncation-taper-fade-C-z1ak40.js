import{r as t,j as o}from"./client-C42KW-Vk.js";import{s as J}from"./stage-i18n-CrbE8SK_.js";const O=220,Q=900,U=650,Y=12;function b(a,u,p){return a+(u-a)*p}const L={isOverflowing:!1,overflowPx:0,hiddenRatio:0,tailStart:0,lastVisibleIndex:0};function Z({text:a,maxTailChars:u=Y,className:p=""}){const M=t.useRef(null),S=t.useRef(null),[v,E]=t.useState(L),[P,k]=t.useState(!1),[_,R]=t.useState(!1),[A,m]=t.useState(!1),[y,N]=t.useState(!1),g=P||_,s=t.useMemo(()=>Array.from(a),[a]);t.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)"),n=()=>N(e.matches);return n(),e.addEventListener("change",n),()=>e.removeEventListener("change",n)},[]),t.useLayoutEffect(()=>{const e=M.current,n=S.current;if(!e||!n)return;const r=()=>{const i=e.clientWidth,d=n.scrollWidth;if(i<=0||s.length===0){E(L);return}const f=d>i+.5,I=Math.max(0,d-i),q=Math.min(1,Math.max(0,I/Math.max(i,1)));let T=s.length,x=s.length-1;if(f){const B=d/s.length,D=Math.max(1,Math.floor(i/Math.max(B,.01)));x=Math.min(s.length-1,D-1);const G=Math.min(u,s.length);T=Math.max(0,x-G+1)}E({isOverflowing:f,overflowPx:I,hiddenRatio:q,tailStart:T,lastVisibleIndex:x})};r();const h=new ResizeObserver(r);h.observe(e);let c=!1;return document.fonts?.ready?.then(()=>{c||r()}).catch(()=>{}),()=>{c=!0,h.disconnect()}},[s,u]),t.useEffect(()=>{if(!g||!v.isOverflowing){m(!1);return}if(y){m(!0);return}const e=window.setTimeout(()=>m(!0),O),n=window.setTimeout(()=>m(!1),O+Q);return()=>{window.clearTimeout(e),window.clearTimeout(n)}},[g,v.isOverflowing,y]);const{isOverflowing:V,overflowPx:W,hiddenRatio:w,tailStart:l,lastVisibleIndex:$}=v,z=s.slice(0,l).join(""),F=s.slice(l),C=-.02-w*.16,X=100-w*38,H=1-w*.16,K=Math.max(1,$-l),j=V?"linear-gradient(to right, black, black calc(100% - 3ch), transparent 100%)":void 0;return o.jsxs("span",{ref:M,tabIndex:0,title:a,"data-vt-active":g?"true":void 0,onMouseEnter:()=>k(!0),onMouseLeave:()=>k(!1),onFocus:()=>R(!0),onBlur:()=>R(!1),className:`ns-vt relative block cursor-default overflow-hidden whitespace-nowrap outline-none ${p}`,style:{maskImage:j,WebkitMaskImage:j,transition:"-webkit-mask-image 260ms ease, mask-image 260ms ease"},children:[o.jsx("style",{children:`
        /* An outline paints outside the border box, but this element clips
           its own overflow — an outline here would itself get clipped away.
           An inset box-shadow paints inside instead, so it always shows. */
        .ns-vt:focus-visible {
          box-shadow: inset 0 0 0 2px var(--ns-accent);
        }
        .ns-vt[data-vt-active="true"] {
          -webkit-mask-image: none !important;
          mask-image: none !important;
        }
        .ns-vt-tail-char {
          display: inline-block;
          transition:
            letter-spacing 220ms cubic-bezier(.16,1,.3,1),
            font-stretch 220ms cubic-bezier(.16,1,.3,1),
            transform 220ms cubic-bezier(.16,1,.3,1);
        }
        .ns-vt-line {
          display: inline-block;
          transition: transform ${U}ms cubic-bezier(.65,0,.35,1);
        }
        [data-vt-active="true"] .ns-vt-tail-char {
          letter-spacing: 0 !important;
          font-stretch: 100% !important;
          transform: scaleX(1) !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-vt-tail-char, .ns-vt-line, .ns-vt {
            transition: none !important;
          }
        }
      `}),o.jsx("span",{ref:S,"aria-hidden":!0,className:"pointer-events-none absolute left-0 top-0 whitespace-nowrap",style:{visibility:"hidden"},children:a}),o.jsxs("span",{className:"ns-vt-line",style:{transform:`translateX(${A?-W:0}px)`},children:[z,F.map((e,n)=>{const r=l+n,h=Math.min(1,(r-l)/K),c=Math.pow(h,1.6),i=b(-.004,C,c),d=b(100,X,c),f=b(1,H,c);return o.jsx("span",{className:"ns-vt-tail-char",style:{letterSpacing:`${i.toFixed(3)}em`,fontStretch:`${d.toFixed(1)}%`,transform:`scaleX(${f.toFixed(3)})`,transformOrigin:"right"},children:e},r)})]})]})}function ne(){return o.jsx("div",{className:"ns-stage",children:o.jsx(Z,{text:J?"Sample paragraph text for previewing typography.":"这是一段用来预览排版的示例文字。"})})}export{ne as default};
