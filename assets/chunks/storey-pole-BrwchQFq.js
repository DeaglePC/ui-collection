import{r as s,j as r}from"./client-C42KW-Vk.js";import{s as l}from"./stage-i18n-CrbE8SK_.js";const pe=15,G=44,ne=300,me=280,fe=45,he=640,ge=.28,ve=.11,xe=220,be=.3;function ye(){const[o,a]=s.useState(!1);return s.useEffect(()=>{const i=window.matchMedia("(prefers-reduced-motion: reduce)");a(i.matches);const h=()=>a(i.matches);return i.addEventListener("change",h),()=>i.removeEventListener("change",h)},[]),o}function se(o){if(o===0)return"at ground level";const a=Math.abs(o).toFixed(1);return o>0?`${l?"":"地面以上 "}${a}${l?" m above ground":" 米"}`:`${l?"":"地面以下 "}${a}${l?" m below ground":" 米"}`}function we(o){return o===0?"±0.0 m":`${o>0?"+":"−"}${Math.abs(o).toFixed(1)} m`}function re(o){if(o)return o.level.name??`${l?"Level ":"第 "}${o.level.label}${l?"":" 层"}`}function Me(o){let a=2166136261;for(let i=0;i<o.length;i++)a^=o.charCodeAt(i),a=Math.imul(a,16777619);return a>>>0}function ke(o){let a=o;return()=>{a|=0,a=a+1831565813|0;let i=Math.imul(a^a>>>15,1|a);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function oe({level:o,className:a}){const{cuts:i,core:h}=s.useMemo(()=>{const u=ke(Me(o.id)),k=2+Math.floor(u()*3),y=[];for(let E=0;E<k;E++)if(u()>.5){const v=14+u()*68;y.push({x1:v,y1:6,x2:v,y2:66})}else{const v=12+u()*48;y.push({x1:6,y1:v,x2:90,y2:v})}return{cuts:y,core:{x:10+u()*58,y:10+u()*42,w:10+u()*12,h:8+u()*10}}},[o.id]);return r.jsxs("svg",{viewBox:"0 0 96 72",className:a,"aria-hidden":"true",focusable:"false",children:[r.jsx("rect",{x:2,y:2,width:92,height:68,className:"text-border",fill:"none",stroke:"currentColor",strokeWidth:1.5}),i.map((u,k)=>r.jsx("line",{x1:u.x1,y1:u.y1,x2:u.x2,y2:u.y2,className:"text-border",stroke:"currentColor",strokeWidth:1},k)),r.jsx("rect",{x:h.x,y:h.y,width:h.w,height:h.h,className:"text-ns-muted",fill:"currentColor",fillOpacity:.28,stroke:"currentColor",strokeWidth:1})]})}function Ne({label:o,levels:a,value:i,defaultValue:h,onValueChange:u,name:k,className:y=""}){const E=s.useId(),v=k??E,C=ye(),W=s.useRef(C);W.current=C;const g=s.useMemo(()=>[...a].sort((t,e)=>e.elevation-t.elevation),[a]),d=s.useMemo(()=>{let t=0;return g.map(e=>{const n=Math.max(0,e.height)*pe,c=t;return t+=n,{level:e,top:c,height:n,bottom:c+n}})},[g]),T=d.length?d[d.length-1].bottom:0,f=s.useMemo(()=>new Map(d.map(t=>[t.level.id,t])),[d]),H=s.useMemo(()=>new Map(g.map((t,e)=>[t.id,e])),[g]),ae=s.useMemo(()=>g.find(e=>e.elevation===0)?.id??g[0]?.id??"",[g]),F=i!==void 0,[ie,le]=s.useState(()=>h??ae),m=F?i:ie,z=s.useCallback(t=>{F||le(t),t!==m&&u?.(t)},[F,m,u]),[x,X]=s.useState(m),D=s.useRef(x),N=s.useRef(!1);s.useEffect(()=>{N.current||(D.current=m,X(m))},[m]);const Z=s.useRef(null),b=s.useRef(null);if(!b.current){const t=f.get(m)?.bottom??0;b.current={raf:0,last:0,y:t,vy:0,target:t,zeta:1,deadline:0}}const $=s.useCallback(t=>{const e=Z.current;e&&(e.style.transform=`translateY(${t}px)`)},[]),w=s.useCallback(t=>{const e=b.current;e.raf&&cancelAnimationFrame(e.raf),e.raf=0,e.y=t,e.vy=0,e.target=t,$(t)},[$]),B=s.useCallback(t=>{const e=b.current;e.raf=0;const n=e.last?Math.min(.033,(t-e.last)/1e3):1/60;e.last=t;const c=2*e.zeta*Math.sqrt(ne);if(e.vy+=(-ne*(e.y-e.target)-c*e.vy)*n,e.y+=e.vy*n,t>=e.deadline||Math.abs(e.y-e.target)<.3&&Math.abs(e.vy)<4){e.y=e.target,e.vy=0,$(e.y);return}$(e.y),e.raf=requestAnimationFrame(B)},[$]),S=s.useCallback((t,e)=>{if(W.current){w(t);return}const n=b.current;n.target=t,n.zeta=Math.max(ge,1-(e-1)*ve),n.deadline=performance.now()+Math.min(he,me+(e-1)*fe),n.last=0,n.raf||(n.raf=requestAnimationFrame(B))},[B,w]);s.useEffect(()=>()=>{const t=b.current;t?.raf&&cancelAnimationFrame(t.raf)},[]);const j=s.useRef(null);s.useEffect(()=>{const t=H.get(m),e=f.get(m);if(t===void 0||!e)return;if(j.current===null){w(e.bottom),j.current=t;return}if(j.current===t)return;const n=Math.max(1,Math.abs(t-j.current));j.current=t,S(e.bottom,n)},[m,H,f,S,w]);const O=s.useRef(null),K=s.useCallback(t=>{let e,n=1/0;for(const c of d){const p=Math.abs(c.bottom-t);p<n&&(n=p,e=c)}return e},[d]),I=s.useCallback(t=>{const e=O.current;if(!e||d.length===0)return;const n=e.getBoundingClientRect(),c=Math.min(T,Math.max(0,t-n.top)),p=K(c);if(!p)return;const q=p.height*be,L=Math.abs(c-p.bottom)<q/2;w(L?p.bottom:c),D.current=p.level.id,X(p.level.id)},[d,T,K,w]),ce=s.useCallback(t=>{d.length!==0&&(N.current=!0,O.current?.setPointerCapture(t.pointerId),I(t.clientY))},[d.length,I]),ue=s.useCallback(t=>{N.current&&I(t.clientY)},[I]),U=s.useCallback(()=>{if(!N.current)return;N.current=!1;const t=D.current,e=f.get(t);z(t),e&&S(e.bottom,1)},[f,z,S]),[de,J]=s.useState(""),P=s.useRef(null);s.useEffect(()=>{const t=f.get(m);if(!t)return;const e=t.level.elevation;if(P.current===null){P.current=e;return}const n=e-P.current;if(P.current=e,n===0){J(`${l?"Level ":"已选择第 "}${t.level.label}${l?" selected":" 层"}`);return}const c=n>0?"up":"down";J(`${c} ${Math.abs(n).toFixed(1)}${l?" m to Level ":" 米，到达第 "}${t.level.label}${l?"":" 层"}`)},[m,f]);const[R,A]=s.useState(null),Q=s.useRef(null),Y=s.useRef(x);if(s.useEffect(()=>{if(x===Y.current)return;const t=Y.current;if(Y.current=x,C){A(null);return}A(f.get(t)?.level??null)},[x,C,f]),s.useEffect(()=>{if(!R)return;const t=Q.current;if(!t||typeof t.animate!="function"){A(null);return}const e=t.animate([{opacity:1},{opacity:0}],{duration:xe,easing:"ease-out",fill:"forwards"}),n=()=>A(c=>c===R?null:c);e.onfinish=n,e.oncancel=n},[R]),d.length===0)return r.jsx("p",{className:`font-mono text-xs text-ns-muted ${y}`,children:l?"No levels to show.":"暂无可显示的等级。"});const M=f.get(x)?.level??g[0];return r.jsxs("div",{className:`ns-sp-root flex flex-wrap items-start gap-6 ${y}`,children:[r.jsxs("div",{ref:O,role:"radiogroup","aria-label":o,className:"ns-sp-section touch-none",style:{height:T},onPointerDown:ce,onPointerMove:ue,onPointerUp:U,onPointerCancel:U,children:[d.map((t,e)=>{const n=t.level,c=n.id===m,p=n.id===x,q=n.elevation<0,L=re(d[e+1]),V=re(d[e-1]),_=[];L&&_.push(`${l?"directly above ":"位于 "}${L}${l?"":" 正上方"}`),V&&_.push(`${l?"below ":"位于 "}${V}${l?"":" 下方"}`);const ee=[`${l?"Level ":"第 "}${n.label}${l?"":" 层"}`,se(n.elevation)];n.name&&ee.push(n.name);let te=ee.join(", ");return _.length&&(te+=`; ${_.join(", ")}`),r.jsxs("div",{className:"ns-sp-row",style:{height:t.height},children:[r.jsx("input",{type:"radio",className:"ns-sp-input",name:v,value:n.id,checked:c,onChange:()=>z(n.id),"aria-label":te}),r.jsxs("span",{className:"ns-sp-visual","data-checked":p||void 0,children:[r.jsx("span",{className:"ns-sp-bar","data-checked":p||void 0,children:q&&r.jsx("span",{"aria-hidden":"true",className:"ns-sp-hatch"})}),r.jsxs("span",{className:"ns-sp-info",children:[r.jsx("span",{className:"ns-sp-code","data-checked":p||void 0,children:n.label}),r.jsx("span",{className:"ns-sp-elev",children:we(n.elevation)}),n.name&&r.jsx("span",{className:"ns-sp-name",children:n.name})]})]})]},n.id)}),r.jsx("div",{ref:Z,"aria-hidden":"true",className:"ns-sp-datum",style:{transform:`translateY(${b.current.y}px)`}})]}),r.jsxs("div",{className:"ns-sp-side min-w-[180px] max-w-[240px] flex-1",children:[r.jsxs("div",{className:"ns-sp-plan-stack",children:[r.jsx(oe,{level:M,className:"ns-sp-plan-glyph"},M.id),R&&r.jsx("div",{ref:Q,className:"ns-sp-plan-overlay",children:r.jsx(oe,{level:R,className:"ns-sp-plan-glyph"})})]}),r.jsxs("div",{className:"ns-sp-readout",children:[r.jsx("span",{className:"ns-sp-readout-code",children:M.label}),r.jsx("span",{className:"ns-sp-readout-elev",children:se(M.elevation)}),M.name&&r.jsx("span",{className:"ns-sp-readout-name",children:M.name})]})]}),r.jsx("div",{className:"sr-only",role:"status","aria-live":"polite",children:de}),r.jsx("style",{children:`
        .ns-sp-section {
          position: relative;
          width: ${G+8}px;
          min-width: max-content;
        }
        .ns-sp-row {
          position: relative;
        }
        .ns-sp-input {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
          outline: none;
        }
        .ns-sp-visual {
          display: flex;
          align-items: stretch;
          height: 100%;
          border-radius: 4px;
        }
        .ns-sp-input:focus-visible + .ns-sp-visual {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }
        .ns-sp-bar {
          position: relative;
          flex: 0 0 ${G}px;
          width: ${G}px;
          box-sizing: border-box;
          border: 1px solid var(--border);
          background: var(--background);
          transition: background-color 160ms ease;
          overflow: hidden;
        }
        .ns-sp-bar[data-checked] {
          background: color-mix(in oklab, var(--foreground) 8%, transparent);
        }
        .ns-sp-row:hover .ns-sp-bar:not([data-checked]) {
          background: color-mix(in oklab, var(--foreground) 4%, transparent);
        }
        .ns-sp-hatch {
          position: absolute;
          inset: 0 auto 0 0;
          width: 9px;
          background-image: repeating-linear-gradient(
            45deg,
            var(--border) 0 1.5px,
            transparent 1.5px 5px
          );
        }
        .ns-sp-info {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 10px 0 12px;
          white-space: nowrap;
        }
        .ns-sp-code {
          font-family: var(--font-mono, monospace);
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--ns-muted);
          min-width: 1.5em;
          transition: color 160ms ease;
        }
        .ns-sp-code[data-checked] {
          color: var(--foreground);
          font-weight: 700;
        }
        .ns-sp-elev {
          font-family: var(--font-mono, monospace);
          font-size: 0.6875rem;
          color: var(--ns-muted);
          font-variant-numeric: tabular-nums;
        }
        .ns-sp-name {
          font-size: 0.75rem;
          color: var(--ns-muted);
        }
        .ns-sp-datum {
          position: absolute;
          left: 0;
          right: 0;
          top: -1px;
          height: 2px;
          background: var(--foreground);
          pointer-events: none;
          will-change: transform;
        }

        .ns-sp-side {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ns-sp-plan-stack {
          position: relative;
          aspect-ratio: 4 / 3;
          width: 100%;
          border-radius: 8px;
          background: var(--background);
        }
        .ns-sp-plan-overlay {
          position: absolute;
          inset: 0;
        }
        .ns-sp-plan-glyph {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .ns-sp-readout {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 6px 8px;
        }
        .ns-sp-readout-code {
          font-family: var(--font-mono, monospace);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--foreground);
        }
        .ns-sp-readout-elev {
          font-family: var(--font-mono, monospace);
          font-size: 0.75rem;
          color: var(--ns-muted);
        }
        .ns-sp-readout-name {
          font-size: 0.8125rem;
          color: var(--ns-muted);
        }

        @media (prefers-reduced-motion: reduce) {
          .ns-sp-bar {
            transition: none;
          }
          .ns-sp-code {
            transition: none;
          }
        }
      `})]})}function Re(){return r.jsx("div",{className:"ns-stage",children:r.jsx(Ne,{label:l?"Sample":"示例",levels:[{id:"a",label:l?"Sample":"示例",elevation:42,height:42},{id:"b",label:l?"Second item":"第二项",elevation:18,height:18}],name:l?"Sample":"示例"})})}export{Re as default};
