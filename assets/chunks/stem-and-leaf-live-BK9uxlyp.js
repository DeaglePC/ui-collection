import{r as l,j as r}from"./client-C42KW-Vk.js";import{s as d}from"./stage-i18n-CrbE8SK_.js";const Y=440,K=320,P="cubic-bezier(0.34, 1.56, 0.64, 1)",W=360,J=900;function Q(){const[i,s]=l.useState(!1);return l.useEffect(()=>{const f=window.matchMedia("(prefers-reduced-motion: reduce)");s(f.matches);const m=()=>s(f.matches);return f.addEventListener("change",m),()=>f.removeEventListener("change",m)},[]),i}function v(i){return Number.isInteger(i)?String(i):i.toFixed(1)}function X(i){if(i.length===0)return[];const s=i.map(u=>{const b=Math.round(u.value);return{sid:String(u.id),id:u.id,value:b,raw:u.value,digit:(b%10+10)%10,meta:u.meta}}),f=s.map(u=>Math.floor(u.value/10)),m=Math.min(...f),c=Math.max(...f),w=[];for(let u=m;u<=c;u++){const b=s.filter(y=>Math.floor(y.value/10)===u).sort((y,$)=>y.digit-$.digit);w.push({stem:u,lo:u*10,hi:u*10+9,leaves:b})}return w}function G(i,s,f){let m=s+f;for(;m>=0&&m<i.length&&i[m].leaves.length===0;)m+=f;return m<0||m>=i.length||i[m].leaves.length===0?s:m}function Z(i){const s=i.length;if(s===0)return 0;const f=Math.floor(s/2);return s%2?i[f]:(i[f-1]+i[f])/2}function V({records:i,unit:s="",label:f=d?"Distribution":"分布",className:m=""}){const c=l.useMemo(()=>X(i),[i]),w=Q(),u=l.useRef(new Map),b=l.useRef(new Map),y=l.useRef(new Map),$=l.useRef(new Set),_=l.useRef(null),k=l.useRef(!1),[N,I]=l.useState(null),[A,R]=l.useState(null),[z,B]=l.useState(null),T=l.useRef(void 0),[U,q]=l.useState(""),D=l.useRef(0),L=l.useRef(void 0),h=l.useMemo(()=>{const n=i.map(t=>Math.round(t.value)).sort((t,x)=>t-x),e=n.length;return{n:e,median:Z(n),min:e?n[0]:0,max:e?n[e-1]:0}},[i]),F=l.useRef(h);F.current=h;const C=l.useMemo(()=>{if(N&&c.some(e=>e.leaves.some(t=>t.sid===N)))return N;const n=c.find(e=>e.leaves.length>0)?.leaves[0];return n?n.sid:null},[N,c]);l.useLayoutEffect(()=>{const n=new Set;c.forEach(a=>a.leaves.forEach(p=>n.add(p.sid)));const e=$.current,t=[];n.forEach(a=>{e.has(a)||t.push(a)});const x=new Map,o=[],j=_.current?.getBoundingClientRect();if(n.forEach(a=>{const p=u.current.get(a);if(!p)return;const g=p.getBoundingClientRect();if(x.set(a,g),w)return;if(t.includes(a)){if(j){const M=j.left-g.left,S=j.top-g.top;o.push({el:p,dx:M,dy:S,enter:!0})}}else{const M=y.current.get(a);if(!M)return;const S=M.left-g.left,O=M.top-g.top;(Math.abs(S)>.5||Math.abs(O)>.5)&&o.push({el:p,dx:S,dy:O,enter:!1})}}),o.length&&(o.forEach(({el:a,dx:p,dy:g})=>{a.style.transition="none",a.style.opacity="",a.style.transform=`translate(${p}px, ${g}px)`}),requestAnimationFrame(()=>{o.forEach(({el:a,enter:p})=>{a.style.transition=`transform ${p?Y:K}ms ${P}`,a.style.transform="translate(0px, 0px)"})})),y.current=x,$.current=n,!w&&t.length&&k.current){const a=t[t.length-1],p=c.flatMap(g=>g.leaves).find(g=>g.sid===a);p&&(window.clearTimeout(T.current),B(p.digit),T.current=window.setTimeout(()=>B(null),W))}k.current&&t.length&&(D.current+=t.length,window.clearTimeout(L.current),L.current=window.setTimeout(()=>{const a=D.current;D.current=0;const{median:p,n:g}=F.current;a>0&&g>0&&q(`${d?"":"新增 "}${a}${d?" new value":" 个数值"}${d?a===1?"":"s":""}${d?", median now ":"，中位数现为 "}${v(p)}${s}${d?".":"。"}`)},J)),k.current=!0},[c,w]),l.useEffect(()=>()=>{window.clearTimeout(T.current),window.clearTimeout(L.current)},[]);const H=n=>{if(!C)return;let e=-1,t=-1;for(let o=0;o<c.length;o++){const j=c[o].leaves.findIndex(a=>a.sid===C);if(j!==-1){e=o,t=j;break}}if(e===-1)return;switch(n.key){case"ArrowRight":t=Math.min(c[e].leaves.length-1,t+1);break;case"ArrowLeft":t=Math.max(0,t-1);break;case"ArrowDown":e=G(c,e,1),t=Math.min(t,c[e].leaves.length-1);break;case"ArrowUp":e=G(c,e,-1),t=Math.min(t,c[e].leaves.length-1);break;case"Home":t=0;break;case"End":t=c[e].leaves.length-1;break;default:return}n.preventDefault();const x=c[e]?.leaves[t];x&&(I(x.sid),R(x.sid),b.current.get(x.sid)?.focus())},E=A?c.flatMap(n=>n.leaves).find(n=>n.sid===A):null;return r.jsxs("div",{className:`w-full ${m}`,children:[r.jsxs("div",{className:"mb-2 flex items-baseline justify-between gap-4",children:[r.jsx("span",{className:"font-mono text-[11px] uppercase tracking-[0.18em] text-ns-muted",children:f}),r.jsx("span",{ref:_,"aria-hidden":"true",className:"ns-sift-staging","data-active":z!==null||void 0,children:z??"·"})]}),r.jsx("div",{className:"ns-sift-frame overflow-x-auto rounded-sm border border-border bg-background",children:r.jsxs("table",{className:"ns-sift-table w-full border-collapse",children:[r.jsxs("caption",{className:"sr-only",children:[f,d?" stem-and-leaf plot. ":" 茎叶图。 ",h.n,d?" value":" 数值",h.n===1?"":"s",d?", median":"，中位数"," ",v(h.median),s,d?", range ":"，范围 ",v(h.min),s,d?" to ":" 至 ",v(h.max),s,d?". Each row is a stem of ten":"。每一行以十位数为茎",s?` ${s}`:"",d?"; each leaf digit is one value's ones digit.":"，每片叶子代表一个数的个位。"]}),r.jsxs("tbody",{onKeyDown:H,children:[c.map(n=>r.jsxs("tr",{className:"ns-sift-row",children:[r.jsxs("th",{scope:"row",className:"ns-sift-stem",children:[n.lo,"–",n.hi,s?` ${s}`:"",r.jsxs("span",{className:"sr-only",children:[" ","· ",n.leaves.length,d?" value":" 数值",n.leaves.length===1?"":"s"]})]}),r.jsx("td",{className:"ns-sift-cell",children:r.jsxs("div",{className:"ns-sift-leaves",children:[n.leaves.length===0&&r.jsx("span",{"aria-hidden":"true",className:"ns-sift-empty",children:"—"}),n.leaves.map(e=>{const t=e.sid===C,x=`${v(e.raw)}${s?` ${s}`:""}${e.meta?`, ${e.meta}`:""}`;return r.jsx("span",{ref:o=>{o?u.current.set(e.sid,o):u.current.delete(e.sid)},className:"ns-sift-leaf-wrap",children:r.jsx("button",{ref:o=>{o?b.current.set(e.sid,o):b.current.delete(e.sid)},type:"button",className:"ns-sift-leaf",tabIndex:t?0:-1,"aria-label":x,"data-detail":e.sid===A||void 0,onClick:()=>{I(e.sid),R(e.sid)},onFocus:()=>{I(e.sid),R(e.sid)},onBlur:()=>R(o=>o===e.sid?null:o),onMouseEnter:()=>R(e.sid),onMouseLeave:()=>R(o=>o===e.sid?null:o),children:e.digit})},e.sid)})]})})]},n.stem)),c.length===0&&r.jsx("tr",{children:r.jsx("td",{colSpan:2,className:"ns-sift-none",children:d?"no data yet":"暂无数据"})})]})]})}),r.jsxs("div",{className:"mt-1.5 flex items-baseline justify-between font-mono text-[10px] tabular-nums text-ns-muted",children:[r.jsxs("span",{children:["n ",h.n]}),r.jsx("span",{className:"text-foreground/80","aria-live":"off",children:E?`${v(E.raw)}${s}${E.meta?` · ${E.meta}`:""}`:`${d?"median ":"中位数 "}${v(h.median)}${s}${d?" · range ":" · 范围 "}${v(h.min)}–${v(h.max)}${s}`}),r.jsx("span",{children:d?"stem = tens":"茎表示十位数"})]}),r.jsx("span",{role:"status","aria-live":"polite",className:"sr-only",children:U}),r.jsx("style",{children:`
        .ns-sift-staging {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.7em;
          height: 1.5em;
          border: 1px dashed var(--border);
          border-radius: 6px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--ns-muted);
          transition: color 200ms ease, border-color 200ms ease;
        }
        .ns-sift-staging[data-active] {
          color: var(--foreground);
          border-style: solid;
          border-color: var(--foreground);
        }

        .ns-sift-table {
          font-family: var(--font-mono);
        }
        .ns-sift-row + .ns-sift-row .ns-sift-stem,
        .ns-sift-row + .ns-sift-row .ns-sift-cell {
          border-top: 1px solid var(--border);
        }
        .ns-sift-stem {
          text-align: right;
          vertical-align: baseline;
          white-space: nowrap;
          padding: 5px 10px 5px 8px;
          font-size: 11px;
          font-weight: 400;
          color: var(--ns-muted);
          border-right: 1px solid var(--border);
        }
        .ns-sift-cell {
          padding: 5px 8px;
          vertical-align: baseline;
          width: 100%;
        }
        .ns-sift-none {
          padding: 20px 8px;
          text-align: center;
          font-size: 12px;
          color: var(--ns-muted);
        }
        .ns-sift-leaves {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 1px;
          min-height: 1.5em;
        }
        .ns-sift-empty {
          font-size: 11px;
          color: var(--border);
          padding-left: 2px;
        }
        .ns-sift-leaf-wrap {
          display: inline-block;
        }
        .ns-sift-leaf {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.6em;
          height: 1.5em;
          padding: 0;
          border: none;
          border-radius: 4px;
          background: transparent;
          color: var(--foreground);
          font-family: var(--font-mono);
          font-size: 13px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: transform 120ms ease-out, background-color 120ms ease-out;
        }
        .ns-sift-leaf:hover,
        .ns-sift-leaf[data-detail] {
          transform: translateY(-2px);
          background: color-mix(in oklab, var(--foreground) 6%, transparent);
        }
        .ns-sift-leaf:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .ns-sift-staging {
            transition: none;
          }
          .ns-sift-leaf {
            transition: background-color 120ms ease-out;
          }
        }
      `})]})}function se(){return r.jsx("div",{className:"ns-stage",children:r.jsx(V,{records:[{id:"a",value:42},{id:"b",value:18}]})})}export{se as default};
