import{r as n,j as t}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const ne=6e4,z=100,K=.4,re=1/(1-K),te=1/.35,oe=.3,se=1/.35,ae=.55,ie=1/.45,ce=88;function le(r){return(Math.imul(r+1,2654435761)>>>0)%1e3/1e3*K}function de(r){const a=r.getHours().toString().padStart(2,"0"),p=r.getMinutes().toString().padStart(2,"0");return`${a}:${p}`}function fe(r){return Math.max(0,Math.ceil(r/1e3))}async function H(r){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(r),!0}catch{}try{const a=document.createElement("textarea");a.value=r,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="0",a.style.left="0",a.style.opacity="0",a.style.pointerEvents="none",document.body.appendChild(a),a.focus(),a.select();const p=document.execCommand("copy");return document.body.removeChild(a),p}catch{return!1}}function ue({value:r,label:a=o?"New API key":"新建 API 密钥",prefixLen:p=8,suffixLen:S=4,decayMs:m=ne,copiedAtOverride:A,onCopy:v,className:q=""}){const w=n.useRef(null),h=n.useRef(null),x=n.useRef(void 0),k=n.useRef(!1),y=n.useRef(!1),[i,M]=n.useState("idle"),[B,E]=n.useState(()=>Math.round(m/1e3)),[L,D]=n.useState("copied"),[V,W]=n.useState(null),[X,T]=n.useState(""),[G,N]=n.useState(""),l=Math.round(m/1e3),C=Math.min(p,Math.max(0,r.length-S)),$=Math.min(S,Math.max(0,r.length-C)),P=r.slice(0,C),F=$>0?r.slice(r.length-$):"",j=r.slice(C,r.length-$),d=`${P}…${F}`,U=n.useMemo(()=>j.split("").map((e,s)=>le(s)),[j]),c=n.useCallback(e=>{T(""),window.requestAnimationFrame(()=>T(e))},[]),_=n.useCallback(e=>{N(""),window.requestAnimationFrame(()=>N(e))},[]),f=n.useCallback(()=>{x.current!==void 0&&(window.clearTimeout(x.current),x.current=void 0)},[]),b=n.useCallback(e=>{const s=e<0?0:e>1?1:e,u=k.current?s>=1?1:s>=.5?.5:0:s;w.current?.style.setProperty("--fi-t",u.toFixed(4))},[]),R=n.useCallback(()=>{const e=h.current;if(e==null)return;const s=performance.now()-e,u=Math.min(1,s/m);if(b(u),E(I=>{const O=fe(m-s);return I===O?I:O}),!y.current&&u>=.5&&(y.current=!0,c(`Half faded — ${Math.round(l/2)} seconds left.`)),u>=1){M("expired"),c("Key no longer readable."),f();return}x.current=window.setTimeout(R,z)},[m,b,c,f,l]),g=n.useCallback(e=>{h.current==null&&(h.current=performance.now(),y.current=!1,M("armed"),E(l),D(e?"copied":"shown"),W(A??de(new Date)),_(e?`${o?"Copied. Key becomes unreadable in ":"已复制，密钥将在 "}${l}${o?" seconds.":" 秒后隐藏。"}`:`Key becomes unreadable in ${l} seconds.`),b(0),f(),x.current=window.setTimeout(R,z))},[_,A,f,R,l,b]);n.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)");k.current=e.matches;const s=()=>{k.current=e.matches};return e.addEventListener?.("change",s),()=>e.removeEventListener?.("change",s)},[]),n.useEffect(()=>f,[f]);const Y=n.useCallback(()=>{(async()=>{if(i==="expired"){await H(d)?(v?.(d,"stub"),c("Copied identifier.")):c("Copy failed.");return}const e=h.current!=null;if(!await H(r)){c("Copy failed.");return}v?.(r,"full"),e?c("Copied."):g(!0)})()},[c,g,v,i,d,r]),Z=n.useCallback(e=>{const s=e.relatedTarget;s&&w.current?.contains(s)||g(!1)},[g]),J=i==="expired"?`${o?"Copy key identifier ":"复制密钥标识符 "}${d}${o?", secret no longer available":"，密钥已不可用"}`:o?"Copy secret key, shown only once":"复制密钥，仅显示一次",Q=i==="idle"?`${o?"Copy, or click away, to start the ":"复制或点击其他位置后，开始 "}${l}${o?"s clock":" 秒倒计时"}`:i==="expired"?o?"Faded — no longer shown":"已淡出，不再显示":`${o?"":"剩余 "}${B}${o?"s remaining":" 秒"}`,ee=i==="idle"?`${d}${o?" — not yet ":"，尚未"}${L==="copied"?o?"copied":"复制":o?"shown":"已显示"}`:`${d}${o?", ":"，"}${L} ${V}${o?", will not be shown again":"，不会再次显示"}`;return t.jsxs("div",{ref:w,className:`ns-fi ${q}`,"data-phase":i,onBlur:Z,style:{"--fi-t":0},children:[t.jsx("p",{className:"ns-fi-label",children:a}),t.jsxs("div",{className:"ns-fi-secret",role:"textbox","aria-readonly":"true","aria-label":`${a}${o?" value":" 的值"}`,tabIndex:0,children:[t.jsx("span",{className:"ns-fi-exempt",children:P}),t.jsx("span",{className:"ns-fi-chars",children:j.split("").map((e,s)=>t.jsx("span",{className:"ns-fi-char",style:{"--fi-o":U[s]?.toFixed(4)??"0"},children:e===" "?" ":e},s))}),t.jsx("span",{className:"ns-fi-exempt",children:F})]}),t.jsxs("div",{className:"ns-fi-rulewrap",children:[t.jsx("div",{className:"ns-fi-rule","aria-hidden":"true"}),t.jsx("span",{className:"ns-fi-countdown","data-ns-fi-countdown":i!=="idle"?"":void 0,children:Q})]}),t.jsxs("button",{type:"button",className:"ns-fi-copy-btn","aria-label":J,onClick:Y,children:[t.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none","aria-hidden":"true",children:[t.jsx("rect",{x:"4.5",y:"4.5",width:"8",height:"8",rx:"1.5",stroke:"currentColor",strokeWidth:"1.3"}),t.jsx("path",{d:"M2.5 9.5V2.5a1 1 0 0 1 1-1H9.5",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})]}),i==="expired"?o?"Copy identifier":"复制标识符":o?"Copy secret key":"复制密钥"]}),t.jsx("p",{className:"ns-fi-record",children:ee}),t.jsx("span",{className:"ns-fi-sr",role:"status","aria-live":"polite",children:X}),t.jsx("span",{className:"ns-fi-sr",role:"alert","aria-live":"assertive",children:G}),t.jsx("style",{children:`
        .ns-fi {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 26rem;
          padding: 16px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--background);
        }
        .ns-fi-label {
          margin: 0;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--ns-muted);
        }
        .ns-fi-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .ns-fi-secret {
          display: block;
          padding: 10px 12px;
          border: 1px solid var(--border);
          border-radius: 6px;
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 13px;
          line-height: 1.5;
          color: var(--foreground);
          word-break: break-all;
          user-select: text;
          cursor: text;
        }
        .ns-fi-secret:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }
        .ns-fi-exempt {
          font-weight: 600;
          color: var(--foreground);
          white-space: pre;
        }
        .ns-fi-chars {
          white-space: pre-wrap;
        }
        .ns-fi-char {
          display: inline-block;
          white-space: pre;
          --fi-local: max(0, min(1, calc((var(--fi-t, 0) - var(--fi-o, 0)) * ${re.toFixed(4)})));
          --fi-w01: min(1, calc(var(--fi-local, 0) * ${te.toFixed(4)}));
          --fi-mix: calc(100 * max(0, min(1, calc((var(--fi-local, 0) - ${oe}) * ${se.toFixed(4)}))));
          --fi-eat: calc(${ce} * max(0, min(1, calc((var(--fi-local, 0) - ${ae}) * ${ie.toFixed(4)}))));
          font-weight: calc(600 - 300 * var(--fi-w01, 0));
          color: color-mix(in oklab, var(--foreground), var(--ns-muted) calc(var(--fi-mix, 0) * 1%));
          clip-path: inset(0 0 calc(var(--fi-eat, 0) * 1%) 0);
        }
        @media (prefers-reduced-motion: no-preference) {
          .ns-fi-char {
            transition: color 160ms linear, clip-path 160ms linear;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-fi-char {
            transition: none;
          }
        }

        .ns-fi-rulewrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ns-fi-rule {
          position: relative;
          flex: 1;
          height: 2px;
          border-radius: 999px;
          background: var(--border);
          overflow: hidden;
        }
        .ns-fi-rule::after {
          content: "";
          position: absolute;
          inset: 0;
          transform-origin: left center;
          transform: scaleX(calc(1 - var(--fi-t, 0)));
          background: var(--foreground);
        }
        @media (prefers-reduced-motion: no-preference) {
          .ns-fi-rule::after {
            transition: transform 160ms linear;
          }
        }
        .ns-fi-countdown {
          flex-shrink: 0;
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 11px;
          color: var(--ns-muted);
          white-space: nowrap;
        }

        .ns-fi-copy-btn {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 8px;
          padding: 8px 14px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--background);
          color: var(--foreground);
          font-size: 13px;
          cursor: pointer;
          transition: border-color 140ms ease-out, background-color 140ms ease-out;
        }
        .ns-fi-copy-btn:hover {
          border-color: color-mix(in oklab, var(--foreground) 24%, var(--border));
          background: color-mix(in oklab, var(--foreground) 3%, var(--background));
        }
        .ns-fi-copy-btn:active {
          background: color-mix(in oklab, var(--foreground) 6%, var(--background));
        }
        .ns-fi-copy-btn:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }

        .ns-fi-record {
          margin: 0;
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 11px;
          color: var(--ns-muted);
          word-break: break-all;
        }
      `})]})}function xe(){return t.jsx("div",{className:"ns-stage",children:t.jsx(ue,{value:"a",copiedAtOverride:"2026-11-15T09:00:00.000Z",onCopy:()=>{}})})}export{xe as default};
