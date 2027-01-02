import{r as u,j as i}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";function ua({value:A,defaultValue:G=[],onChange:H,label:B,hint:m,error:c,optional:J=!1,placeholder:Q=o?"Add…":"添加…",validate:C,normalize:W=d=>d.trim(),splitOnSpace:p=!1,max:l,avatar:X=!1,disabled:w=!1,name:T,id:Z,className:O,"aria-label":aa,ref:x}){const d=u.useId(),E=Z??`${d}-input`,ea=`${d}-label`,R=`${d}-message`,S=`${d}-live`,[ta,ia]=u.useState(G),r=A??ta,[s,v]=u.useState(""),[k,y]=u.useState(""),[M,f]=u.useState(!1),[P,F]=u.useState(null),[ra,K]=u.useState(""),h=u.useRef(null),U=u.useRef(null),j=l!=null&&r.length>=l,D=c!=null&&typeof c!="boolean"&&c!==""?c:k||null,L=!!c||!!k,b=D??(m!=null&&typeof m!="boolean"&&m!==""?m:null),N=p?/[\s,;]+/:/[,;\n]+/,q=a=>{A===void 0&&ia(a),H?.(a)},_=(a,e="")=>{const t=a.split(N).map(W).filter(Boolean);if(!t.length){v(e);return}const n=[],z=[];let I="";for(const g of t){const Y=C?C(g):!0;Y!==!0?(z.push(g),I||=Y):r.includes(g)||n.includes(g)?F({tag:g,n:Date.now()}):l!=null&&r.length+n.length>=l?(z.push(g),I||=`Up to ${l} at a time.`):n.push(g)}n.length&&(q([...r,...n]),K(n.length===1?`${o?"":"已添加 "}${n[0]}${o?" added":""}`:`${o?"":"已添加 "}${n.length}${o?" added":""}`)),v([z.join(p?" ":", "),e].filter(Boolean).join(p?" ":", ")),y(I)},$=(a,e=!0)=>{q(r.filter(t=>t!==a)),K(`${o?"":"已移除 "}${a}${o?" removed":""}`),e&&h.current?.focus()},V=()=>[...U.current?.querySelectorAll(".ui-tag__chip")??[]],na=a=>{if(a.nativeEvent.isComposing)return;const e=a.key===","||a.key===";"||p&&a.key===" ";if((a.key==="Enter"||a.key==="Tab"||e)&&s.trim()){a.preventDefault(),_(s);return}if(e){a.preventDefault();return}if(a.key==="Backspace"&&!s&&r.length){a.preventDefault(),M?($(r[r.length-1]),f(!1)):f(!0);return}if(a.key==="ArrowLeft"&&a.currentTarget.selectionStart===0&&r.length){a.preventDefault(),V().at(-1)?.focus();return}a.key==="Escape"&&s&&(a.preventDefault(),v(""),y("")),f(!1)},oa=(a,e)=>{const t=V();if(a.key==="ArrowLeft")a.preventDefault(),t[Math.max(0,e-1)]?.focus();else if(a.key==="ArrowRight")a.preventDefault(),e+1<t.length?t[e+1].focus():h.current?.focus();else if(a.key==="Backspace"||a.key==="Delete"){a.preventDefault();const n=t[e+1]??null;$(r[e],!1),window.setTimeout(()=>n&&n.isConnected?n.focus():h.current?.focus())}},sa=a=>{const e=a.clipboardData.getData("text");N.test(e.trim())&&(a.preventDefault(),_(s+(s?p?" ":",":"")+e))};return i.jsxs("div",{className:["ui-tag",O].filter(Boolean).join(" "),"data-invalid":L||void 0,"data-disabled":w||void 0,children:[i.jsx("style",{href:"ui-tag-input",precedence:"default",children:la}),B!=null&&i.jsxs("div",{className:"ui-tag__head",children:[i.jsx("label",{className:"ui-tag__label",id:ea,htmlFor:E,children:B}),J&&i.jsx("span",{className:"ui-tag__optional",children:o?"Optional":"可选"})]}),i.jsxs("div",{ref:U,className:"ui-tag__box",onPointerDown:a=>{a.target===a.currentTarget&&(a.preventDefault(),h.current?.focus())},children:[r.map((a,e)=>i.jsxs("span",{className:"ui-tag__chip",tabIndex:-1,title:a,"data-armed":M&&e===r.length-1||void 0,"data-flash":P?.tag===a?P.n:void 0,onKeyDown:t=>oa(t,e),onAnimationEnd:t=>t.animationName==="ui-tag-flash"&&F(null),children:[X&&i.jsx("span",{className:"ui-tag__avatar","aria-hidden":"true",children:(Array.from(a)[0]??"").toUpperCase()}),i.jsx("span",{className:"ui-tag__text",children:a}),!w&&i.jsx("button",{type:"button",className:"ui-tag__remove",tabIndex:-1,"aria-label":`${o?"Remove ":"移除 "}${a}`,onPointerDown:t=>t.preventDefault(),onClick:()=>$(a),children:i.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:i.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},a)),i.jsx("input",{ref:a=>{h.current=a,typeof x=="function"?x(a):x&&(x.current=a)},id:E,className:"ui-tag__input",value:s,placeholder:j?"":r.length?o?"Add more…":"继续添加…":Q,disabled:w||j,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":aa,"aria-invalid":L||void 0,"aria-describedby":[b?R:null,S].filter(Boolean).join(" "),onChange:a=>{const e=a.target.value;f(!1),k&&y("");const t=e.split(N);t.length>1?_(t.slice(0,-1).join(","),t[t.length-1]):v(e)},onKeyDown:na,onPaste:sa,onBlur:()=>{f(!1),s.trim()&&_(s)}})]}),T&&r.map(a=>i.jsx("input",{type:"hidden",name:T,value:a},a)),(b||l!=null)&&i.jsxs("div",{className:"ui-tag__foot",children:[b&&i.jsx("p",{className:"ui-tag__message",id:R,"aria-live":D?"polite":void 0,children:b},D?"error":"hint"),l!=null&&i.jsxs("span",{className:"ui-tag__count","data-full":j||void 0,children:[r.length,"/",l]})]}),i.jsx("span",{className:"ui-tag__sr",id:S,role:"status",children:ra})]})}const la=`
/* Colors and motion as variables – override them on .ui-tag (see Theming in the docs) */
.ui-tag {
  --ui-tag-title: var(--aui-ink, #171717);
  --ui-tag-ink: var(--aui-ink, #171717);
  --ui-tag-muted: var(--aui-muted, #404040);
  --ui-tag-subtle: var(--aui-muted, #8f8f8f);
  --ui-tag-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tag-surface: var(--aui-surface, #ffffff);
  --ui-tag-line: var(--aui-border, #e6e6e8);
  --ui-tag-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tag-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tag-chip: #f4f4f5;
  --ui-tag-chip-edge: #e6e6e8;
  --ui-tag-chip-armed: #e4e4e7;
  --ui-tag-avatar: #e9e9ec;
  --ui-tag-flash: rgba(0, 96, 226, 0.14);
  --ui-tag-danger: var(--aui-danger, #c4320a);
  --ui-tag-danger-edge: #ff8a7a;
  --ui-tag-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tag-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tag-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13.5px;

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tag-ink);
  -webkit-font-smoothing: antialiased;
}
@media (pointer: coarse) {
  .ui-tag { --fs: 16px; }
}

.ui-tag__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tag__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tag-title); overflow-wrap: anywhere; cursor: default; }
.ui-tag__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tag-subtle); }

/* The box: the Text Field's look; chips wrap onto new lines and it grows with them */
.ui-tag__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  min-height: 36px;
  min-width: 0;
  max-height: 168px;
  padding: 5px 6px;
  border-radius: var(--aui-radius, 10px);
  background: var(--ui-tag-surface);
  box-shadow: 0 0 0 1px var(--ui-tag-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-tag__box:hover { box-shadow: 0 0 0 1px var(--ui-tag-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tag__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tag-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tag[data-invalid] .ui-tag__box { background: var(--ui-tag-danger-wash); box-shadow: 0 0 0 1px var(--ui-tag-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tag[data-disabled] { opacity: 0.55; }
.ui-tag[data-disabled] .ui-tag__box { cursor: not-allowed; }

/* A chip: a soft gray pill with the text and a small × */
.ui-tag__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 24px;
  box-sizing: border-box;
  padding: 0 3px 0 8px;
  border-radius: 7px;
  background: var(--ui-tag-chip);
  box-shadow: inset 0 0 0 1px var(--ui-tag-chip-edge);
  font-size: 13px;
  color: var(--ui-tag-ink);
  outline: none;
  animation: ui-tag-in 220ms var(--ui-tag-ease) both;
  transition: background-color 140ms ease;
}
.ui-tag__chip:has(.ui-tag__avatar) { padding-left: 3px; }
.ui-tag__chip:focus-visible { outline: 2px solid var(--ui-tag-focus); outline-offset: 2px; }
.ui-tag__chip[data-armed] { background: var(--ui-tag-chip-armed); }
.ui-tag__chip[data-flash] { animation: ui-tag-flash 700ms ease; }
.ui-tag__avatar { display: grid; flex: none; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--ui-tag-avatar); font-size: 10px; font-weight: 500; color: var(--ui-tag-muted); }
.ui-tag__text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tag__remove {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-tag-subtle);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tag__remove::before { content: ""; position: absolute; inset: -4px; }
.ui-tag__remove:hover { background: var(--ui-tag-chip-armed); color: var(--ui-tag-ink); }
.ui-tag__remove svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

.ui-tag__input {
  flex: 1 0 80px;
  min-width: 80px;
  height: 24px;
  margin: 0;
  padding: 0 6px;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tag-ink);
}
.ui-tag__input::placeholder { color: var(--ui-tag-faint); opacity: 1; }
.ui-tag__input:disabled { cursor: not-allowed; }

.ui-tag__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-tag__message { flex: 1; min-width: 0; margin: 0; font-size: 12.5px; line-height: 17px; color: var(--ui-tag-subtle); overflow-wrap: anywhere; animation: ui-tag-message 260ms var(--ui-tag-ease); }
.ui-tag[data-invalid] .ui-tag__message { color: var(--ui-tag-danger); }
.ui-tag__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tag-faint); }
.ui-tag__count[data-full] { color: var(--ui-tag-muted); }
.ui-tag__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Touch screens: taller chips and a bigger × */
@media (pointer: coarse) {
  .ui-tag__box { min-height: 40px; }
  .ui-tag__chip { height: 30px; font-size: 14px; }
  .ui-tag__remove { width: 24px; height: 24px; }
  .ui-tag__input { height: 30px; }
}

@keyframes ui-tag-in {
  from { opacity: 0; transform: scale(0.85); filter: blur(2px); }
}
@keyframes ui-tag-flash {
  20%, 60% { background: var(--ui-tag-flash); }
}
@keyframes ui-tag-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tag * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tag {
  --ui-tag-title: var(--aui-ink, #ededed);
  --ui-tag-ink: var(--aui-ink, #ededed);
  --ui-tag-muted: var(--aui-muted, #c8c8cc);
  --ui-tag-subtle: var(--aui-muted, #8b8b92);
  --ui-tag-faint: var(--aui-placeholder, #5c5c63);
  --ui-tag-surface: var(--aui-surface, #19191b);
  --ui-tag-line: var(--aui-border, #2a2a2e);
  --ui-tag-edge: var(--aui-border-strong, #3a3a40);
  --ui-tag-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tag-chip: #232326;
  --ui-tag-chip-edge: #2f2f34;
  --ui-tag-chip-armed: #303035;
  --ui-tag-avatar: #2c2c31;
  --ui-tag-flash: rgba(77, 141, 255, 0.28);
  --ui-tag-danger: var(--aui-danger, #ff8a7a);
  --ui-tag-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tag-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tag-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function ca(){return i.jsx("div",{className:"stage",children:i.jsx(ua,{})})}export{ca as default};
