import{r as s,j as a}from"./client-C42KW-Vk.js";import{s as i}from"./stage-i18n-CrbE8SK_.js";const xa=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function q({id:t,children:m,className:x}){const v=s.useRef({id:t,node:m}),[$,z]=s.useState(t),[_,S]=s.useState(null);return $!==t&&(z(t),S(v.current)),v.current={id:t,node:m},s.useEffect(()=>{if(!_)return;const w=window.setTimeout(()=>S(null),300);return()=>window.clearTimeout(w)},[_]),a.jsxs("span",{className:["ui-ma__swap",x].filter(Boolean).join(" "),children:[_&&a.jsx("span",{className:"ui-ma__swap-item","data-out":"","aria-hidden":"true",children:_.node},`out-${_.id}`),a.jsx("span",{className:"ui-ma__swap-item",children:m},t)]})}const o=({d:t})=>a.jsx("svg",{viewBox:"0 0 24 24",className:"ui-ma__glyph","aria-hidden":"true",children:a.jsx("path",{d:t})}),u={copy:"M9 9.5A1.5 1.5 0 0 1 10.5 8h8A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 9 18.5zM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H9",check:"M5.5 12.5l4.2 4.2L18.5 7.8",redo:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9M19.5 4.5V9H15",thumb:"M7.5 10.5v9M7.5 10.5l3.3-6a1.8 1.8 0 0 1 3.3 1.2l-.6 3.8H18a2 2 0 0 1 2 2.3l-1.2 6.4a2 2 0 0 1-2 1.8H5a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1z",speaker:"M11 5.5 6.8 9H4v6h2.8l4.2 3.5zM15.2 9.2a4 4 0 0 1 0 5.6M17.9 6.6a7.8 7.8 0 0 1 0 10.8",prev:"m14.5 7-5 5 5 5",next:"m9.5 7 5 5-5 5",close:"m7.5 7.5 9 9m0-9-9 9"},I=["copy","regenerate","feedback","speak"],ba=t=>Array.isArray(t)?[...new Set(t)].filter(m=>I.includes(m)):I,O=(t,m)=>typeof t=="number"&&Number.isFinite(t)?Math.floor(t):m,g=t=>t.toLocaleString("en-US"),ga=[i?"Not accurate":"不准确",i?"Too long":"内容太长",i?"Didn't follow instructions":"未遵循指令",i?"Other":"其他"];function va({text:t,actions:m=I,versions:x,version:v,defaultVersion:$,onVersionChange:z,onCopy:_,onRegenerate:S,regenerating:w=!1,onFeedback:y,reasons:T=ga,onSpeak:B,speaking:C,speakDuration:R,quiet:aa=!0,label:ea=i?"Message actions":"消息操作",className:ia}){const M=s.useId(),V=ba(m),n=Math.max(1,O(typeof x=="number"?x:Array.isArray(x)?x.length:1,1)),[ta,D]=s.useState(()=>Math.min(n-1,Math.max(0,O($,n-1)))),[H,sa]=s.useState(n),[k,j]=s.useState(null),[A,b]=s.useState(!1),[d,L]=s.useState(null),[P,U]=s.useState(""),[r,Y]=s.useState(!1);H!==n&&(n>H&&(D(n-1),j(null),b(!1)),sa(n));const c=Math.min(n-1,Math.max(0,O(v,ta))),W=e=>{const h=Math.min(n-1,Math.max(0,e));h!==c&&(v===void 0&&D(h),z?.(h),p(`${i?"Version ":"版本 "}${g(h+1)}${i?" of ":" / "}${g(n)}`))},[na,ra]=s.useState(""),p=e=>ra(h=>h===e?`${e} `:e),[l,F]=s.useState(0);s.useEffect(()=>{if(!l)return;const e=window.setTimeout(()=>F(0),1600);return()=>window.clearTimeout(e)},[l]);const oa=()=>{try{t!==void 0&&navigator.clipboard?.writeText(t).catch(()=>{})}catch{}_?.(t),F(Date.now()),p("Copied")},[G,ua]=s.useState(0),ma=()=>{ua(e=>e+1),S?.(),p("Regenerating")},la=()=>{if(k==="up"){j(null),y?.(null);return}j("up"),b(!1),y?.("up"),p("Marked as good response")},da=()=>{if(k==="down"){j(null),b(!1),y?.(null);return}j("down"),b(!0),Y(!1),L(null),U(""),y?.("down"),p("Marked as bad response. Tell us what went wrong below")},K=()=>{!d||r||(y?.("down",d==="Other"?P.trim()||"Other":d),Y(!0),p("Thanks for the feedback"))};s.useEffect(()=>{if(!r)return;const e=window.setTimeout(()=>b(!1),xa()?1200:1500);return()=>window.clearTimeout(e)},[r]);const J=s.useRef(null),Q=()=>{b(!1),J.current?.focus()},[E,X]=s.useState(!1),f=C??E,ca=t?t.trim().split(/\s+/).length:0,Z=typeof R=="number"&&R>0?R:Math.max(2600,ca*380);s.useEffect(()=>{if(C!==void 0||!E)return;const e=window.setTimeout(()=>{X(!1),B?.(!1),p("Finished reading")},Z);return()=>window.clearTimeout(e)},[E,C,Z]);const pa=()=>{const e=!f;C===void 0&&X(e),B?.(e),p(e?"Reading aloud":"Stopped reading")},ha=!!l||A||f||w,N=e=>a.jsxs("span",{className:"ui-ma__item","data-flash":e.flash?"":void 0,children:[a.jsx("button",{ref:e.refEl,type:"button",className:`ui-ma__btn ui-ma__btn--${e.key}`,"aria-label":e.labelText,"aria-pressed":e.pressed,"aria-expanded":e.expanded,"aria-controls":e.controls,onClick:e.onClick,...e.extra,children:e.children}),a.jsx("span",{className:"ui-ma__tip","aria-hidden":"true",children:a.jsx(q,{id:e.tip,children:e.tip})})]},e.key),_a=V.map(e=>e==="copy"?N({key:"copy",tip:l?i?"Copied":"已复制":i?"Copy":"复制",labelText:l?i?"Copied":"已复制":i?"Copy message":"复制消息",onClick:oa,flash:!!l,extra:{"data-done":l?"":void 0},children:a.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[a.jsx("span",{className:"ui-ma__layer","data-on":l?void 0:"",children:a.jsx(o,{d:u.copy})}),a.jsx("span",{className:"ui-ma__layer ui-ma__layer--check","data-on":l?"":void 0,children:a.jsx(o,{d:u.check})})]})}):e==="regenerate"?a.jsxs("span",{className:"ui-ma__regen",children:[N({key:"regenerate",tip:w?"Writing…":i?"Regenerate":"重新生成",labelText:i?"Regenerate response":"重新生成回复",onClick:ma,extra:{"data-busy":w?"":void 0},children:a.jsx("span",{className:"ui-ma__icon",children:a.jsx("span",{className:"ui-ma__spin","data-spin":G?"":void 0,children:a.jsx(o,{d:u.redo})},G)})}),a.jsx("span",{className:"ui-ma__versions","data-open":n>1?"":void 0,inert:n<2,children:a.jsxs("span",{className:"ui-ma__versions-clip",role:"group","aria-label":i?"Versions":"版本",children:[a.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"prev","aria-label":i?"Previous version":"上一版",disabled:c===0,onClick:()=>W(c-1),children:a.jsx(o,{d:u.prev})}),a.jsxs("span",{className:"ui-ma__count","aria-label":`${i?"Version ":"版本 "}${g(c+1)}${i?" of ":" / "}${g(n)}`,children:[a.jsx(q,{id:String(c),className:"ui-ma__count-now",children:g(c+1)}),a.jsx("span",{"aria-hidden":"true",children:"/"}),a.jsx(q,{id:String(n),children:g(n)})]}),a.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"next","aria-label":i?"Next version":"下一版",disabled:c>=n-1,onClick:()=>W(c+1),children:a.jsx(o,{d:u.next})})]})})]},"regenerate"):e==="feedback"?a.jsxs(s.Fragment,{children:[N({key:"up",tip:k==="up"?"Thanks!":i?"Good response":"回答有帮助",labelText:i?"Good response":"回答有帮助",pressed:k==="up",onClick:la,children:a.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:a.jsx(o,{d:u.thumb})})}),N({key:"down",tip:i?"Bad response":"回答没帮助",labelText:i?"Bad response":"回答没帮助",pressed:k==="down",expanded:A,controls:`${M}-feedback`,onClick:da,refEl:J,children:a.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:a.jsx(o,{d:u.thumb})})})]},"feedback"):N({key:"speak",tip:f?"Stop":i?"Read aloud":"朗读",labelText:f?i?"Stop reading":"停止朗读":i?"Read aloud":"朗读",pressed:f,onClick:pa,children:a.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[a.jsx("span",{className:"ui-ma__layer","data-on":f?void 0:"",children:a.jsx(o,{d:u.speaker})}),a.jsxs("span",{className:"ui-ma__layer ui-ma__eq","data-on":f?"":void 0,children:[a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{}),a.jsx("i",{})]})]})})),fa=e=>{e.key==="Escape"&&(e.stopPropagation(),Q())};return a.jsxs("div",{className:["ui-ma",ia].filter(Boolean).join(" "),"data-quiet":aa?"":void 0,"data-active":ha?"":void 0,children:[a.jsx("style",{href:"ui-message-actions",precedence:"default",children:wa}),a.jsx("div",{className:"ui-ma__bar",role:"group","aria-label":ea,children:_a}),V.includes("feedback")&&a.jsx("div",{id:`${M}-feedback`,className:"ui-ma__fold","data-open":A?"":void 0,inert:!A,children:a.jsx("div",{className:"ui-ma__clip",children:a.jsxs("div",{className:"ui-ma__panel",role:"group","aria-labelledby":`${M}-ask`,onKeyDown:fa,children:[a.jsxs("div",{className:"ui-ma__panel-head",children:[a.jsx("span",{id:`${M}-ask`,className:"ui-ma__ask",children:i?"What went wrong?":"出了什么问题？"}),a.jsx("button",{type:"button",className:"ui-ma__close","aria-label":i?"Close feedback":"关闭反馈",onClick:Q,children:a.jsx(o,{d:u.close})})]}),a.jsxs("div",{className:"ui-ma__chips",children:[(Array.isArray(T)?T:[]).map((e,h)=>a.jsx("button",{type:"button",className:"ui-ma__chip","aria-pressed":d===e,disabled:r,onClick:()=>L(d===e?null:e),title:e,dir:"auto",children:e},`${e}-${h}`)),a.jsx("button",{type:"button",className:"ui-ma__send","data-sent":r?"":void 0,disabled:!d,"aria-disabled":r||void 0,onClick:K,children:a.jsx(q,{id:r?"sent":"send",children:r?a.jsxs(a.Fragment,{children:[a.jsx(o,{d:u.check}),i?"Thanks!":"谢谢！"]}):i?"Send":"发送"})})]}),Array.isArray(T)&&T.includes("Other")&&a.jsx("div",{className:"ui-ma__fold","data-open":d==="Other"&&!r?"":void 0,inert:d!=="Other"||r,children:a.jsx("div",{className:"ui-ma__clip",children:a.jsx("input",{className:"ui-ma__input",value:P,placeholder:i?"Tell us more (optional)":"补充说明（可选）",dir:"auto","aria-label":i?"What went wrong, in your words":"请描述遇到的问题",onChange:e=>U(e.target.value),onKeyDown:e=>{e.key==="Enter"&&K()}})})})]})})}),a.jsx("span",{className:"ui-ma__sr","aria-live":"polite",children:na})]})}const wa=`
.ui-ma {
  --ui-ma-card: var(--aui-surface, #ffffff);
  --ui-ma-line: #ececec;
  --ui-ma-ink: var(--aui-ink, #171717);
  --ui-ma-text: var(--aui-ink, #404040);
  --ui-ma-muted: var(--aui-muted, #8f8f8f);
  --ui-ma-well: var(--aui-subtle, #f4f4f5);
  --ui-ma-hover: var(--aui-subtle, rgba(23, 23, 23, 0.06));
  --ui-ma-accent: var(--aui-blue, #4fb0fe);
  --ui-ma-accent-bg: color-mix(in srgb, var(--aui-blue, #0190fe) 10%, transparent);
  --ui-ma-ok: var(--aui-success, #1e8a4f);
  --ui-ma-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 11%, transparent);
  --ui-ma-tip-bg: #171717;
  --ui-ma-tip-text: #ffffff;
  --ui-ma-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ma-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ma-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-ma *, .ui-ma *::before, .ui-ma *::after { box-sizing: border-box; }
:where(.ui-ma) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-ma button:focus-visible { outline: 2px solid var(--ui-ma-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-ma .ui-ma__input:is(:focus, :focus-visible) { outline: none; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-ma-ink) 14%, transparent); }
.ui-ma svg { display: block; flex: none; }
.ui-ma__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-ma__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 30px; transition: opacity 240ms ease; }
.ui-ma[data-quiet] .ui-ma__bar { opacity: 0.6; }
.ui-ma[data-quiet]:hover .ui-ma__bar,
.ui-ma[data-quiet]:focus-within .ui-ma__bar,
.ui-ma[data-quiet][data-active] .ui-ma__bar,
:where([data-ui-message]:hover, [data-ui-message]:focus-within) .ui-ma[data-quiet] .ui-ma__bar { opacity: 1; }

.ui-ma__item { position: relative; display: inline-flex; flex: none; }
.ui-ma__btn { display: grid; place-items: center; width: 30px; height: 30px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease; }
.ui-ma__btn:hover { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__btn:active .ui-ma__icon { transform: scale(0.9); }
.ui-ma__btn[aria-pressed="true"] { color: var(--ui-ma-ink); }
.ui-ma__btn--speak[aria-pressed="true"] { color: var(--ui-ma-accent); background: var(--ui-ma-accent-bg); }
.ui-ma__btn--copy[data-done] { color: var(--ui-ma-ok); }

.ui-ma__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-ma-ease); }
.ui-ma__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-ma__morph { display: grid; }
.ui-ma__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-ma-ease), filter 200ms ease; }
.ui-ma__layer[data-on] { opacity: 1; transform: none; filter: none; }
.ui-ma__layer--check .ui-ma__glyph { stroke-width: 2; stroke-dasharray: 22; stroke-dashoffset: 22; }
.ui-ma__layer--check[data-on] .ui-ma__glyph { stroke-dashoffset: 0; transition: stroke-dashoffset 340ms var(--ui-ma-ease) 60ms; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-ma__spin { display: grid; place-items: center; }
.ui-ma__spin[data-spin] { animation: ui-ma-spin 640ms var(--ui-ma-ease); }
.ui-ma__btn[data-busy] { color: var(--ui-ma-ink); }
.ui-ma__btn[data-busy] .ui-ma__spin { animation: ui-ma-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned around; a vote fills it with a little pop */
.ui-ma__btn--down .ui-ma__glyph { transform: rotate(180deg); }
.ui-ma__thumb .ui-ma__glyph { transition: fill 200ms ease; }
.ui-ma__btn[aria-pressed="true"] .ui-ma__thumb { animation: ui-ma-pop 420ms var(--ui-ma-ease); }
.ui-ma__btn[aria-pressed="true"] .ui-ma__thumb .ui-ma__glyph { fill: currentColor; }

/* Read aloud: four bars that bounce while it plays */
.ui-ma__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; }
.ui-ma__eq i { display: block; width: 2px; height: 12px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-ma__eq[data-on] i { animation: ui-ma-eq 900ms ease-in-out infinite; }
.ui-ma__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-ma__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-ma__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: above the button, on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-ma__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 3px 7px; border-radius: 6px; background: var(--ui-ma-tip-bg); font-size: 11.5px; font-weight: 500; line-height: 16px; color: var(--ui-ma-tip-text); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-ma-ease); }
.ui-ma__btn:focus-visible + .ui-ma__tip,
.ui-ma__item[data-flash] .ui-ma__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-ma__item:hover .ui-ma__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-ma__regen { display: inline-flex; align-items: center; flex: none; }
.ui-ma__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-ma-ease), opacity 220ms ease; }
.ui-ma__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-ma-ease), opacity 320ms ease 100ms; }
.ui-ma__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-ma__step { display: grid; flex: none; place-items: center; width: 20px; height: 30px; border-radius: var(--aui-radius-sm, 7px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-ma__step .ui-ma__glyph { width: 14px; height: 14px; }
.ui-ma__step:hover:not(:disabled) { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__step:disabled { cursor: default; opacity: 0.4; }
.ui-ma__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 1px; font-size: 12px; color: var(--ui-ma-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-ma__count-now { color: var(--ui-ma-ink); font-weight: 500; }

/* ----- Swapping text ----- */
.ui-ma__swap { display: inline-grid; min-width: 0; }
.ui-ma__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-ma-in 300ms ease both; }
.ui-ma__swap-item[data-out] { animation: ui-ma-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar ----- */
.ui-ma__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-ma-ease), opacity 220ms ease; }
.ui-ma__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-ma-ease), opacity 320ms ease 80ms; }
.ui-ma__clip { min-height: 0; overflow: hidden; margin: -1px; padding: 1px; }  /* the 1px keeps the card's hairline from being clipped */
.ui-ma__panel { max-width: 440px; margin: 6px 0 0; padding: 12px 14px 14px; border-radius: var(--aui-radius-lg, 16px); background: var(--ui-ma-card); box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, var(--ui-ma-line)), 0 1px 2px rgba(0, 0, 0, 0.04)); }
.ui-ma__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-ma__ask { font-size: 12.5px; font-weight: 500; color: var(--ui-ma-ink); }
.ui-ma__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: var(--aui-radius-sm, 7px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease; }
.ui-ma__close .ui-ma__glyph { width: 14px; height: 14px; }
.ui-ma__close:hover { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 6px; }
.ui-ma__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 26px; padding: 0 9px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); background: var(--ui-ma-well); font-size: 12px; color: var(--ui-ma-text); white-space: nowrap; transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease, opacity 200ms ease; }
.ui-ma__chip:hover:not(:disabled) { background: var(--ui-ma-line); color: var(--ui-ma-ink); }
.ui-ma__chip[aria-pressed="true"], .ui-ma__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-ma-accent-bg); color: var(--ui-ma-accent); }
.ui-ma__chip:disabled { cursor: default; }
.ui-ma__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
.ui-ma__send { display: inline-flex; align-items: center; justify-content: center; min-width: 58px; height: 26px; margin-left: auto; padding: 0 11px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); background: var(--aui-primary, var(--ui-ma-ink)); font-size: 12px; font-weight: 500; color: var(--aui-on-primary, var(--ui-ma-card)); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-ma__send:disabled { cursor: default; opacity: 0.32; }
.ui-ma__send[data-sent] { cursor: default; background: var(--ui-ma-ok-bg); color: var(--ui-ma-ok); }
.ui-ma__send .ui-ma__glyph { width: 13px; height: 13px; stroke-width: 2.2; }
.ui-ma__input { display: block; width: 100%; height: 30px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 10px) - 2px); background: var(--ui-ma-well); font: inherit; font-size: 12.5px; color: var(--ui-ma-ink); outline: none; }
.ui-ma__input::placeholder { color: var(--aui-placeholder, var(--ui-ma-muted)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-ma-text { overflow: hidden; transition: height 360ms var(--ui-ma-ease, cubic-bezier(0.32, 0.72, 0.24, 1)); }
.ui-ma-text__swap { display: grid; }
.ui-ma-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-ma-text__swap > .ui-ma__swap-item { display: block; animation: ui-ma-text-in 420ms ease both; }
.ui-ma-text__swap > .ui-ma__swap-item[data-out] { animation: ui-ma-out 260ms ease both; }

@keyframes ui-ma-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-ma-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-ma-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-ma-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-ma-pop { 0% { transform: scale(1); } 40% { transform: scale(1.28) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-ma-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the chips */
@container (max-width: 320px) {
  .ui-ma__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-ma[data-quiet] .ui-ma__bar { opacity: 1; }
  .ui-ma__btn { width: 38px; height: 38px; border-radius: calc(var(--aui-radius-sm, 7px) + 3px); }
  .ui-ma__step { width: 28px; height: 38px; }
  .ui-ma__chip, .ui-ma__send { height: 34px; }
  .ui-ma__close { width: 32px; height: 32px; }
  .ui-ma__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ma *, .ui-ma *::before, .ui-ma *::after, .ui-ma-text, .ui-ma-text * { animation: none !important; transition: none !important; }
  .ui-ma__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-ma__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ma {
  --ui-ma-card: var(--aui-surface, #19191b);
  --ui-ma-line: #2a2a2e;
  --ui-ma-ink: var(--aui-ink, #ededed);
  --ui-ma-text: var(--aui-ink, #c8c8cc);
  --ui-ma-muted: var(--aui-muted, #8b8b92);
  --ui-ma-well: var(--aui-subtle, #222225);
  --ui-ma-hover: var(--aui-subtle, rgba(255, 255, 255, 0.07));
  --ui-ma-accent: #90cdfe;
  --ui-ma-accent-bg: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-ma-ok: var(--aui-success, #7dcf9f);
  --ui-ma-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 12%, transparent);
  --ui-ma-tip-bg: #ededed;
  --ui-ma-tip-text: #171717;
  --ui-ma-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function ja(){return a.jsx("div",{className:"stage",children:a.jsx(va,{})})}export{ja as default};
