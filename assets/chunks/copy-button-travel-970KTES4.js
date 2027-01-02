import{r as o,j as n}from"./client-C42KW-Vk.js";import{s as a}from"./stage-i18n-CrbE8SK_.js";const y=720,_=260,X=Math.max(0,y-_-40),J=2e3,K=12,Q=.82,Z=8,h=24;function ee(){const[e,t]=o.useState(!1);return o.useEffect(()=>{const r=window.matchMedia("(prefers-reduced-motion: reduce)");t(r.matches);const d=()=>t(r.matches);return r.addEventListener("change",d),()=>r.removeEventListener("change",d)},[]),e}async function te(e){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(e);return}throw new Error("clipboard api unavailable")}catch{try{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.top="-1000px",t.style.left="-1000px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select(),document.execCommand("copy"),document.body.removeChild(t)}catch{}}}function oe({value:e,description:t,copyLabel:r=a?"Copy":"复制",copiedLabel:d=a?"Copied":"已复制",className:z=""}){const p=ee(),[l,b]=o.useState(!1),[s,w]=o.useState(null),[v,B]=o.useState(0),[F,O]=o.useState(""),C=o.useRef(null),k=o.useRef(null),R=o.useRef(null),S=o.useRef(0),f=o.useRef(void 0),m=o.useRef(void 0);o.useEffect(()=>()=>{window.clearTimeout(f.current),window.clearTimeout(m.current)},[]);const E=o.useCallback(()=>{const c=C.current,g=k.current,j=R.current;if(!c||!g||!j)return;const i=g.getBoundingClientRect(),A=window.innerWidth||document.documentElement.clientWidth,G=window.innerHeight||document.documentElement.clientHeight;if(!(i.width>0&&i.height>0&&i.bottom>0&&i.top<G&&i.right>0&&i.left<A))return;const $=c.getBoundingClientRect(),u=j.getBoundingClientRect(),P=i.left+i.width/2,Y=i.top+i.height/2,q=u.left+u.width/2,D=u.top+u.height/2,T=q-P,N=D-Y,x=Math.hypot(T,N)||1,L=Math.max(x*Q,K),I=T/x*L,U=N/x*L-Z,M=window.getComputedStyle(g),V=e.length>h?`${e.slice(0,h)}…`:e;S.current+=1,w({id:S.current,left:i.left-$.left,top:i.top-$.top,width:i.width,height:i.height,fontSize:M.fontSize,fontFamily:M.fontFamily,tx:I,ty:U,text:V}),window.clearTimeout(m.current),m.current=setTimeout(()=>w(null),y+60)},[e]),H=o.useCallback(async()=>{await te(e),b(!0),B(c=>c+1),O(c=>c==="Copied to clipboard"?"Copied to clipboard​":a?"Copied to clipboard":"已复制到剪贴板"),p||E(),window.clearTimeout(f.current),f.current=setTimeout(()=>b(!1),J)},[e,p,E]),W=t?`${a?"Copy ":"复制 "}${t}`:`${a?"Copy ":"复制 "}${e.length>h?`${e.slice(0,h)}…`:e}`;return n.jsxs("div",{ref:C,className:`ns-cl-row ${z}`,children:[n.jsx("code",{ref:k,className:"ns-cl-source",children:e}),n.jsxs("button",{type:"button",onClick:H,"aria-label":W,"data-state":l?"copied":"idle",className:"ns-cl-button",children:[n.jsxs("span",{ref:R,className:"ns-cl-icon","data-bounce":!p&&v>0?!0:void 0,"aria-hidden":"true",children:[n.jsxs("svg",{viewBox:"0 0 16 16",width:"14",height:"14",className:"ns-cl-icon-glyph","data-visible":!l||void 0,children:[n.jsx("rect",{x:"4.5",y:"1.5",width:"7",height:"2.5",rx:"0.6",fill:"none",stroke:"currentColor",strokeWidth:"1.1"}),n.jsx("rect",{x:"2.5",y:"2.75",width:"11",height:"12",rx:"1.4",fill:"none",stroke:"currentColor",strokeWidth:"1.1"})]}),n.jsx("svg",{viewBox:"0 0 16 16",width:"14",height:"14",className:"ns-cl-icon-glyph ns-cl-icon-check","data-visible":l||void 0,children:n.jsx("path",{d:"M3.5 8.5 L6.5 11.5 L12.5 4.5",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})})]},p?"static":`icon-${v}`),n.jsx("span",{className:"ns-cl-label",children:l?d:r},l?"copied":"copy")]}),n.jsx("span",{role:"status","aria-live":"polite",className:"sr-only",children:F}),s&&n.jsx("span",{"aria-hidden":"true",className:"ns-cl-ghost",style:{left:`${s.left}px`,top:`${s.top}px`,width:`${s.width}px`,height:`${s.height}px`,fontSize:s.fontSize,fontFamily:s.fontFamily,"--cl-tx":`${s.tx}px`,"--cl-ty":`${s.ty}px`},children:s.text},s.id),n.jsx("style",{children:`
        .ns-cl-row {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          max-width: 100%;
        }
        .ns-cl-source {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 260px;
          font-family: var(--font-geist-mono, ui-monospace, monospace);
          font-size: 13px;
          color: var(--foreground);
          opacity: 0.85;
        }
        .ns-cl-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          height: 30px;
          padding: 0 10px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: transparent;
          color: var(--foreground);
          font-family: var(--font-geist-mono, ui-monospace, monospace);
          font-size: 12px;
          cursor: pointer;
          outline: none;
          transition: border-color 150ms ease, background 150ms ease;
        }
        .ns-cl-button:hover {
          border-color: color-mix(in oklab, var(--foreground) 30%, var(--border));
          background: color-mix(in oklab, var(--foreground) 4%, transparent);
        }
        .ns-cl-button:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }
        .ns-cl-button[data-state="copied"] {
          border-color: color-mix(in oklab, var(--foreground) 35%, var(--border));
        }

        .ns-cl-icon {
          position: relative;
          display: inline-grid;
          place-items: center;
          width: 14px;
          height: 14px;
        }
        .ns-cl-icon-glyph {
          grid-area: 1 / 1;
          opacity: 0;
          transition: opacity 150ms ease;
        }
        .ns-cl-icon-glyph[data-visible] {
          opacity: 1;
        }
        .ns-cl-icon-check {
          color: var(--foreground);
        }
        .ns-cl-icon[data-bounce] {
          animation: ns-cl-bounce ${_}ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: ${X}ms;
        }

        .ns-cl-label {
          display: inline-block;
          min-width: 3.6em;
          text-align: left;
          animation: ns-cl-tick 150ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .ns-cl-ghost {
          position: absolute;
          display: flex;
          align-items: center;
          overflow: hidden;
          white-space: nowrap;
          pointer-events: none;
          color: var(--foreground);
          opacity: 0.85;
          letter-spacing: 0;
          transform: translate(0, 0);
          animation: ns-cl-lift ${y}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* Holds near-full opacity through the first half of the flight —
           the duplicate needs to visibly separate from the source before it
           starts fading, or the two overlapping copies read as one string
           that never moved. Fade and letter-spacing crimp happen entirely
           in the second half, timed to finish as it reaches the glyph. */
        @keyframes ns-cl-lift {
          0% {
            transform: translate(0, 0);
            opacity: 0.85;
            letter-spacing: 0em;
          }
          45% {
            opacity: 0.85;
          }
          100% {
            transform: translate(var(--cl-tx), var(--cl-ty));
            opacity: 0;
            letter-spacing: -0.03em;
          }
        }
        @keyframes ns-cl-bounce {
          0% { transform: scale(1); }
          55% { transform: scale(1.06); }
          100% { transform: scale(1); }
        }
        @keyframes ns-cl-tick {
          from { opacity: 0; transform: translateY(3px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ns-cl-ghost { display: none; animation: none; }
          .ns-cl-icon[data-bounce] { animation: none; }
          .ns-cl-label { animation: none; }
          .ns-cl-button { transition: none; }
        }
      `})]})}function re(){return n.jsx("div",{className:"ns-stage",children:n.jsx(oe,{value:"a",description:a?"Sample paragraph text for previewing typography.":"这是一段用来预览排版的示例文字。"})})}export{re as default};
