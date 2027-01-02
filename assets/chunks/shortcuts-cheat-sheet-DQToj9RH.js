import{r as o,j as n}from"./client-C42KW-Vk.js";import{s as c}from"./stage-i18n-CrbE8SK_.js";const U=new Set(["Shift","Control","Alt","Meta","CapsLock","OS"]),L=1200,B=60,F={esc:"ESC",escape:"ESC",enter:"ENTER",return:"ENTER",tab:"TAB",space:"SPACE",spacebar:"SPACE",backspace:"BACKSPACE",delete:"DELETE",del:"DELETE",up:"↑",down:"↓",left:"←",right:"→",arrowup:"↑",arrowdown:"↓",arrowleft:"←",arrowright:"→"};function M(r){return r===" "?"SPACE":r.length===1?r.toUpperCase():F[r.toLowerCase()]??r.toUpperCase()}function Y(r,s){const p=[[]];for(const d of r)/^(then|>)$/i.test(d)?p.push([]):p[p.length-1].push(d);return p.filter(d=>d.length>0).map(d=>{const u={tokens:d,base:"",ctrl:!1,meta:!1,shift:!1,alt:!1};for(const y of d)switch(y.toLowerCase()){case"mod":s?u.meta=!0:u.ctrl=!0;break;case"ctrl":case"control":case"⌃":u.ctrl=!0;break;case"meta":case"cmd":case"command":case"⌘":u.meta=!0;break;case"shift":case"⇧":u.shift=!0;break;case"alt":case"opt":case"option":case"⌥":u.alt=!0;break;default:u.base=M(y)}return u})}function Q(r,s){return M(s.key)===r.base?!0:!s.code||r.base.length!==1||!r.ctrl&&!r.meta&&!r.alt?!1:r.base>="A"&&r.base<="Z"?s.code===`Key${r.base}`:r.base>="0"&&r.base<="9"?s.code===`Digit${r.base}`:!1}function j(r,s,p=!1){if(!r.base||s.ctrlKey!==r.ctrl||s.metaKey!==r.meta||s.altKey!==r.alt)return!1;if(p){if(r.shift||!s.shiftKey||r.base.length!==1)return!1}else if(s.shiftKey!==r.shift)return!1;return Q(r,s)}function R(r,s){switch(r.toLowerCase()){case"mod":return s?"⌘":"Ctrl";case"meta":case"cmd":case"command":return s?"⌘":"Win";case"ctrl":case"control":return s?"⌃":"Ctrl";case"shift":return s?"⇧":"Shift";case"alt":case"opt":case"option":return s?"⌥":"Alt";case"space":return"Space";default:return r}}const W={"⌘":"Command","⇧":"Shift","⌥":"Option","⌃":"Control","↑":c?"Up arrow":"向上箭头","↓":"Down arrow","←":"Left arrow","→":"Right arrow","?":"Question mark","/":"Slash",",":"Comma",".":"Period"};function G(r,s){return r.map(p=>p.tokens.map(d=>{const u=R(d,s);return W[u]??u}).join(" plus ")).join(", then ")}function Z({sections:r,open:s,defaultOpen:p=!1,onOpenChange:d,title:u=c?"Keyboard Shortcuts":"键盘快捷键",columns:y=2,liveEcho:A=!0,echoDuration:v=180,className:P=""}){const C=o.useRef(null),T=o.useRef(0),b=o.useRef([]),m=o.useRef(null),k=o.useRef(0),E=o.useId(),[D,I]=o.useState(p),f=s??D,[O,h]=o.useState(null),[S,_]=o.useState(!1);o.useEffect(()=>{const t=navigator.userAgentData?.platform||navigator.platform||navigator.userAgent||"";_(/mac|iphone|ipad|ipod/i.test(t))},[]);const N=o.useMemo(()=>r.map((e,t)=>({...e,items:e.items.map((a,l)=>({...a,rowKey:`${t}-${l}`,chords:Y(a.keys,S)}))})),[r,S]),q=o.useMemo(()=>N.flatMap(e=>e.items),[N]),x=o.useCallback(()=>{b.current.forEach(clearTimeout),b.current=[]},[]),g=o.useCallback(()=>{d?.(!1),s===void 0&&I(!1)},[d,s]),$=o.useCallback((e,t)=>{x(),h(`${e}:${t}`),b.current.push(window.setTimeout(()=>h(null),Math.max(40,v)))},[x,v]),z=o.useCallback((e,t)=>{x();const a=Math.max(40,v)+B;h(`${e}:0`);for(let l=1;l<t;l+=1)b.current.push(window.setTimeout(()=>h(`${e}:${l}`),l*a));b.current.push(window.setTimeout(()=>h(null),t*a))},[x,v]);return o.useEffect(()=>{const e=C.current;if(!e)return;if(f){clearTimeout(T.current),e.removeAttribute("data-closing"),e.open||e.showModal();return}if(!e.open||e.hasAttribute("data-closing"))return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.close();return}e.setAttribute("data-closing",""),T.current=window.setTimeout(()=>{e.removeAttribute("data-closing"),e.close()},150)},[f]),o.useEffect(()=>{const e=C.current;if(!e)return;const t=i=>{i.preventDefault(),g()},a=()=>{f&&g()},l=i=>{i.target===e&&g()};return e.addEventListener("cancel",t),e.addEventListener("close",a),e.addEventListener("click",l),()=>{e.removeEventListener("cancel",t),e.removeEventListener("close",a),e.removeEventListener("click",l)}},[f,g]),o.useEffect(()=>{if(!f||!A)return;const e=t=>{if(U.has(t.key))return;if(t.key==="Escape"||t.key==="Tab"){m.current=null;return}if((t.key==="Enter"||t.key===" ")&&t.target?.closest?.("button"))return;const a=m.current;if(a){const i=q.find(K=>K.rowKey===a.row),w=i?.chords[a.step];if(i&&w&&(j(w,t)||j(w,t,!0))){t.preventDefault(),t.stopPropagation(),$(i.rowKey,a.step),clearTimeout(k.current),m.current=a.step+1<i.chords.length?{row:i.rowKey,step:a.step+1}:null,m.current&&(k.current=window.setTimeout(()=>{m.current=null},L));return}m.current=null,clearTimeout(k.current)}const l=q.find(i=>i.chords[0]&&j(i.chords[0],t))??q.find(i=>i.chords[0]&&j(i.chords[0],t,!0));l&&(t.preventDefault(),t.stopPropagation(),$(l.rowKey,0),l.chords.length>1&&(m.current={row:l.rowKey,step:1},clearTimeout(k.current),k.current=window.setTimeout(()=>{m.current=null},L)))};return window.addEventListener("keydown",e,{capture:!0}),()=>window.removeEventListener("keydown",e,{capture:!0})},[f,A,q,$]),o.useEffect(()=>{f||(x(),clearTimeout(k.current),m.current=null,h(null))},[f,x]),o.useEffect(()=>()=>{b.current.forEach(clearTimeout),b.current=[],clearTimeout(k.current),clearTimeout(T.current)},[]),n.jsxs("dialog",{ref:C,"aria-labelledby":E,className:`ns-qk m-auto w-[min(40rem,calc(100vw-2rem))] overflow-visible p-0 ${P}`,children:[n.jsxs("div",{autoFocus:!0,tabIndex:-1,className:"ns-qk-panel",children:[n.jsxs("header",{className:"flex items-baseline justify-between gap-4 px-6 pb-4 pt-5",children:[n.jsx("h2",{id:E,className:"text-base font-semibold tracking-tight text-foreground",children:u}),n.jsx("p",{className:"shrink-0 text-xs text-ns-muted",children:c?"Press a shortcut to try it":"按快捷键试试"})]}),n.jsx("div",{className:`grid gap-x-8 gap-y-6 px-6 pb-2 ${y===2?"sm:grid-cols-2":"grid-cols-1"}`,children:N.map((e,t)=>n.jsxs("section",{"aria-labelledby":`${E}-s${t}`,children:[n.jsx("h3",{id:`${E}-s${t}`,className:"mb-2 px-2 text-[11px] font-medium uppercase tracking-[0.06em] text-ns-muted",children:e.title}),n.jsx("ul",{className:"flex flex-col gap-0.5",children:e.items.map(a=>n.jsx("li",{children:n.jsxs("button",{type:"button","data-rehearse":!0,onClick:()=>z(a.rowKey,a.chords.length),"aria-label":`${a.label}: ${G(a.chords,S)}`,className:"ns-qk-row",children:[n.jsx("span",{"aria-hidden":!0,className:"min-w-0 truncate text-[13px] text-foreground",children:a.label}),n.jsx("span",{"aria-hidden":!0,className:"flex shrink-0 items-center gap-1",children:a.chords.map((l,i)=>n.jsxs("span",{className:"flex items-center gap-1",children:[i>0&&n.jsx("span",{className:"ns-qk-then",children:c?"then":"然后"}),l.tokens.map((w,K)=>n.jsx("kbd",{className:"ns-qk-cap","data-pressed":O===`${a.rowKey}:${i}`?"":void 0,children:R(w,S)},K))]},i))})]})},a.rowKey))})]},`${e.title}-${t}`))}),n.jsxs("footer",{className:"mt-2 flex items-center justify-between gap-4 border-t border-border px-6 py-3",children:[n.jsxs("p",{className:"flex items-center gap-2 text-xs text-ns-muted",children:[n.jsx("kbd",{className:"ns-qk-cap","aria-hidden":!0,children:"Esc"}),c?"to close":"关闭"]}),n.jsx("button",{type:"button",onClick:g,className:"ns-qk-close",children:c?"Close":"关闭"})]})]}),n.jsx("style",{children:`
        .ns-qk {
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--surface);
          color: var(--foreground);
          box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.45);
          animation: ns-qk-panel-in 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .ns-qk[data-closing] { animation: ns-qk-panel-out 150ms ease-in both; }
        .ns-qk::backdrop {
          background: color-mix(in oklab, var(--background) 72%, transparent);
          backdrop-filter: blur(2px);
          animation: ns-qk-scrim-in 120ms linear both;
        }
        .ns-qk[data-closing]::backdrop { animation: ns-qk-scrim-out 150ms linear both; }
        .ns-qk-panel { outline: none; }

        @keyframes ns-qk-panel-in {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: none; }
        }
        @keyframes ns-qk-panel-out {
          from { opacity: 1; transform: none; }
          to { opacity: 0; transform: translateY(4px) scale(0.99); }
        }
        @keyframes ns-qk-scrim-in { from { opacity: 0 } to { opacity: 1 } }
        @keyframes ns-qk-scrim-out { from { opacity: 1 } to { opacity: 0 } }

        .ns-qk-row {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 5px 8px;
          border: 1px solid transparent;
          border-radius: 6px;
          background: transparent;
          text-align: left;
          transition: background-color 140ms ease-out, border-color 140ms ease-out;
        }
        .ns-qk-row:hover {
          background: color-mix(in oklab, var(--foreground) 6%, transparent);
          border-color: var(--border);
        }
        .ns-qk-row:active {
          background: color-mix(in oklab, var(--ns-accent) 12%, transparent);
          border-color: color-mix(in oklab, var(--ns-accent) 45%, var(--border));
        }
        .ns-qk-row:focus-visible {
          outline: 2px solid var(--ns-accent);
          outline-offset: 2px;
        }

        .ns-qk-then {
          font-size: 11px;
          color: var(--ns-muted);
          padding: 0 2px;
        }

        .ns-qk-cap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 26px;
          height: 26px;
          padding: 0 7px;
          border: 1px solid var(--border);
          border-radius: 6px;
          /* the panel is --surface, so caps sit on --background to read as a
             separate physical object in both themes */
          background: var(--background);
          box-shadow: 0 2px 0 var(--border);
          color: var(--foreground);
          font: 500 12px/1 var(--font-mono, ui-monospace, monospace);
          white-space: nowrap;
          /* release: slow settle back up */
          transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 140ms cubic-bezier(0.22, 1, 0.36, 1),
            background-color 200ms ease-out, border-color 200ms ease-out, color 200ms ease-out;
        }
        .ns-qk-cap[data-pressed] {
          transform: translateY(2px);
          box-shadow: 0 0 0 var(--border);
          border-color: var(--ns-accent);
          background: color-mix(in oklab, var(--ns-accent) 14%, var(--surface));
          color: var(--ns-accent);
          /* press-in: immediate */
          transition: transform 60ms linear, box-shadow 60ms linear,
            background-color 60ms linear, border-color 60ms linear, color 60ms linear;
        }

        .ns-qk-close {
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--background);
          color: var(--foreground);
          font-size: 12px;
          padding: 4px 12px;
          transition: background-color 140ms ease-out, border-color 140ms ease-out;
        }
        .ns-qk-close:hover {
          border-color: var(--ns-accent);
          background: color-mix(in oklab, var(--ns-accent) 10%, var(--background));
        }
        .ns-qk-close:focus-visible { outline: 2px solid var(--ns-accent); outline-offset: 2px; }

        @media (prefers-reduced-motion: reduce) {
          /* opacity only, one frame; the flash drops travel and becomes a pure
             colour change — still a real pixel change, so headless
             hover/keydown verification keeps working */
          .ns-qk, .ns-qk[data-closing] {
            animation-duration: 1ms;
            animation-timing-function: linear;
          }
          @keyframes ns-qk-panel-in { from { opacity: 0 } to { opacity: 1 } }
          @keyframes ns-qk-panel-out { from { opacity: 1 } to { opacity: 0 } }
          .ns-qk-cap, .ns-qk-cap[data-pressed] {
            transform: none;
            box-shadow: 0 2px 0 var(--border);
            transition: background-color 200ms ease-out, border-color 200ms ease-out,
              color 200ms ease-out;
          }
        }
      `})]})}function V(){return n.jsx("div",{className:"ns-stage",children:n.jsx(Z,{defaultOpen:!0,sections:[{title:c?"Sample":"示例",items:[{keys:[c?"Sample":"示例",c?"Second item":"第二项"],label:c?"Sample":"示例"},{keys:[c?"Sample":"示例",c?"Second item":"第二项"],label:c?"Second item":"第二项"}]},{title:c?"Second item":"第二项",items:[{keys:[c?"Sample":"示例",c?"Second item":"第二项"],label:c?"Sample":"示例"},{keys:[c?"Sample":"示例",c?"Second item":"第二项"],label:c?"Second item":"第二项"}]}]})})}export{V as default};
