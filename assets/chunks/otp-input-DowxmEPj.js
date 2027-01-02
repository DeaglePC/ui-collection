import{r as a,j as o}from"./client-C42KW-Vk.js";import{s as u}from"./stage-i18n-CrbE8SK_.js";const W=p=>String(p).padStart(2,"0"),Nt=p=>p>=86400?`${Math.floor(p/86400)}d ${Math.floor(p%86400/3600)}h`:p>=3600?`${Math.floor(p/3600)}:${W(Math.floor(p%3600/60))}:${W(p%60)}`:`${Math.floor(p/60)}:${W(p%60)}`,Mt=24,St=p=>p.normalize("NFKC").replace(/[\u0660-\u0669]/g,h=>String(h.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,h=>String(h.charCodeAt(0)-1776)),Rt=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,st={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function $t({length:p=6,separator:h=!1,numeric:m=!0,value:F,defaultValue:pt="",onChange:ut,onComplete:ct,status:c="idle",errorMessage:S=u?"That code didn't work. Try again.":"验证码有误，请重试。",clearOnError:lt=!0,successLabel:R=u?"Verified":"已验证",onResend:$,resendIn:E=30,align:dt="start",disabled:g=!1,autoFocus:H=!1,label:ft=u?"Verification code":"验证码",className:ht}){const n=Number.isFinite(p)?Math.min(Mt,Math.max(1,Math.floor(p))):6,T=Number.isFinite(E)&&E>0?Math.floor(E):0,x=t=>{let e="";for(const i of St(String(t??""))){const s=m?/[0-9]/.test(i)?i:"":/[a-z0-9]/i.test(i)?i.toUpperCase():"";s&&e.length<n&&(e+=s)}return e},[mt,gt]=a.useState(()=>x(pt)),r=x(F??mt),[K,C]=a.useState(Math.min(r.length,n-1)),[V,Y]=a.useState(!1),[U,A]=a.useState(!1),[xt,G]=a.useState(!1),[J,Q]=a.useState(!1),[w,Z]=a.useState(T),[vt,v]=a.useState(""),D=a.useRef(null),y=a.useRef(null),X=a.useRef(null),k=a.useRef(null),I=a.useRef(null),j=a.useRef([]),P=a.useRef([]),tt=a.useId(),L=a.useRef(r),et=a.useRef([]),it=a.useRef([]),_t=a.useRef(0);if(L.current!==r){const t=L.current,e=[...r].map((d,f)=>d!==t[f]),i=e.indexOf(!0),s=e.filter(Boolean).length>1;e.forEach((d,f)=>{d&&(et.current[f]=++_t.current,it.current[f]=s?(f-i)*45:0)}),L.current=r}const l=Math.min(K,r.length,n-1),_=h===!0?Math.floor(n/2):typeof h=="number"?h:0,z=c==="verifying"||c==="success",B=z||J||g,N=c==="error"&&U,bt=!z&&!g&&(V||r.length>0&&r.length<n),M=(t,e,i=!0)=>{F===void 0&&gt(t),t!==r&&ut?.(t),C(Math.max(0,Math.min(e,t.length,n-1))),i&&(U&&t.length&&A(!1),t.length===n&&t!==r&&ct?.(t))},wt=t=>{if(B)return;const e=t.value,i=t.selectionStart??e.length,s=x(e),d=x(e.slice(0,i)).length;if(s===r){t.value=r,b();return}M(s,d)},yt=t=>{if(t.preventDefault(),B)return;const e=x(t.clipboardData.getData("text"));if(!e)return;if(e.length>=n)return M(e.slice(0,n),n-1);const i=(r.slice(0,l)+e+r.slice(l+e.length)).slice(0,n);M(i,l+e.length)},kt=t=>{const e=Math.min(r.length,n-1),i={ArrowLeft:l-1,ArrowRight:l+1,Home:0,End:e,ArrowUp:0,ArrowDown:e};t.key in i&&!t.shiftKey&&!t.metaKey&&(t.preventDefault(),C(Math.max(0,Math.min(i[t.key],e))))},jt=t=>{let e=j.current.findIndex(i=>i&&t<i.getBoundingClientRect().right+4);e<0&&(e=n-1),C(Math.min(e,r.length,n-1)),requestAnimationFrame(b)},b=()=>{const t=D.current;if(!t||document.activeElement!==t)return;const e=Math.min(K,r.length,n-1);e<r.length?t.setSelectionRange(e,e+1):t.setSelectionRange(e,e)};a.useLayoutEffect(b),a.useEffect(()=>{H&&D.current?.focus({preventScroll:!0})},[H]),a.useLayoutEffect(()=>{const t=X.current,e=j.current[l];if(t&&e){const d=!t.dataset.ready;d&&(t.style.transition="none"),t.style.width=`${e.offsetWidth}px`,t.style.height=`${e.offsetHeight}px`,t.style.transform=`translate(${e.offsetLeft}px, ${e.offsetTop}px)`,d&&(t.dataset.ready="1",t.offsetWidth,t.style.transition="")}const i=k.current,s=y.current;if(i&&s&&I.current){const d=c==="success"?I.current.offsetWidth:s.offsetWidth;i.style.width=`${d}px`;const f=s.parentElement?.parentElement;let O=0;if(f&&d>s.offsetWidth){const at=f.getBoundingClientRect(),nt=s.getBoundingClientRect(),rt=nt.left+nt.width/2-d/2;O=Math.min(Math.max(rt,at.left),at.right-d)-rt}i.style.marginLeft=O?`${O}px`:""}}),a.useEffect(()=>{const t=y.current;if(!t)return;const e=new ResizeObserver(()=>{const i=X.current,s=j.current[l];i&&s&&(i.style.width=`${s.offsetWidth}px`,i.style.height=`${s.offsetHeight}px`,i.style.transform=`translate(${s.offsetLeft}px, ${s.offsetTop}px)`),k.current&&c!=="success"&&(k.current.style.width=`${t.offsetWidth}px`)});return e.observe(t),()=>e.disconnect()},[l,c]);const ot=a.useRef(c);a.useEffect(()=>{const t=ot.current;if(ot.current=c,c!==t){if(c==="verifying"&&v(u?"Verifying code":"正在验证代码"),c==="success"&&v(R),c!=="error"){A(!1);return}A(!0),v(typeof S=="string"?S:u?"That code didn't work":"验证码不正确"),Rt()||y.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),lt&&(Q(!0),P.current.push(window.setTimeout(()=>G(!0),700),window.setTimeout(()=>{G(!1),Q(!1),M("",0,!1)},980)))}},[c]),a.useEffect(()=>()=>P.current.forEach(clearTimeout),[]),a.useEffect(()=>{if(w<=0){$&&T>0&&v(u?"You can resend the code now":"现在可以重新发送验证码");return}const t=window.setTimeout(()=>Z(e=>e-1),1e3);return()=>clearTimeout(t)},[w]);const zt=()=>{$?.(),Z(T),v(u?"A new code is on its way":"新的验证码已发送")},q=[];for(let t=0;t<n;t++){_>0&&_<n&&t===_&&q.push(o.jsx("span",{className:"ui-otp__sep"},"sep"));const e=r[t];q.push(o.jsx("span",{ref:i=>{j.current[t]=i},className:"ui-otp__box","data-filled":e?"":void 0,style:{"--i":t},children:e&&o.jsx("span",{className:"ui-otp__char",style:{animationDelay:`${it.current[t]??0}ms`},children:e},et.current[t])},t))}return o.jsxs("div",{className:["ui-otp",ht].filter(Boolean).join(" "),"data-status":c,"data-error":N||void 0,"data-align":dt,"data-disabled":g||void 0,children:[o.jsx("style",{href:"ui-otp-input",precedence:"default",children:Et}),o.jsx("div",{className:"ui-otp__field",children:o.jsxs("div",{ref:y,className:"ui-otp__slots",dir:"ltr","data-clearing":xt||void 0,style:{"--n":n,"--sep-w":_>0&&_<n?"calc(var(--ui-otp-gap) + 10px)":"0px"},children:[q,o.jsx("span",{ref:X,className:"ui-otp__ring","data-show":bt||void 0,"aria-hidden":"true",children:o.jsx("span",{className:"ui-otp__caret","data-show":V&&!r[l]&&!B||void 0})}),o.jsx("span",{ref:k,className:"ui-otp__pill","aria-hidden":"true",children:o.jsxs("span",{ref:I,className:"ui-otp__pill-inner",children:[o.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otp__check","aria-hidden":"true",children:o.jsx("path",{d:st.check,pathLength:1})}),o.jsx("span",{className:"ui-otp__pill-text",title:R,children:R})]})}),o.jsx("input",{ref:D,className:"ui-otp__input",type:"text",value:r,inputMode:m?"numeric":"text",pattern:m?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:m?"off":u?"characters":"个字符",autoCorrect:"off",spellCheck:!1,enterKeyHint:u?"done":"完成","aria-label":`${ft}, ${n} ${m?n===1?u?"digit":"位数字":u?"digits":"位数字":n===1?u?"character":"个字符":u?"characters":"个字符"}`,"aria-invalid":N||void 0,"aria-describedby":N?`${tt}-msg`:void 0,disabled:g,readOnly:z||J,onChange:t=>wt(t.currentTarget),onPaste:yt,onKeyDown:kt,onFocus:()=>{Y(!0),requestAnimationFrame(b)},onBlur:()=>Y(!1),onPointerUp:t=>jt(t.clientX),onSelect:t=>{const e=t.currentTarget,i=l<r.length?[l,l+1]:[l,l];(e.selectionStart!==i[0]||e.selectionEnd!==i[1])&&b()}})]})}),o.jsx("div",{className:"ui-otp__msg","data-show":N||void 0,children:o.jsx("div",{className:"ui-otp__msg-inner",children:o.jsxs("p",{id:`${tt}-msg`,className:"ui-otp__msg-text",children:[o.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otp__alert","aria-hidden":"true",children:o.jsx("path",{d:st.alert})}),o.jsx("span",{children:S})]})})}),$&&o.jsxs("div",{className:"ui-otp__resend","data-hidden":c==="success"||void 0,children:[o.jsx("span",{className:"ui-otp__resend-q",children:u?"Didn't get a code?":"没收到验证码？"})," ",w>0?o.jsxs("span",{className:"ui-otp__swap ui-otp__wait",children:[u?"Resend in":"重新发送倒计时"," ",o.jsx("span",{className:"ui-otp__time",children:Nt(w)})]},"wait"):o.jsx("button",{type:"button",className:"ui-otp__swap ui-otp__resend-btn",onClick:zt,disabled:g||z,children:u?"Resend code":"重新发送验证码"},"go")]}),o.jsx("span",{className:"ui-otp__live","aria-live":"polite",children:vt})]})}const Et=`
/* Colors, size and motion as variables – override them on .ui-otp */
.ui-otp {
  --ui-otp-box: 48px;
  --ui-otp-gap: 8px;
  --ui-otp-bg: var(--aui-subtle, #fafafa);
  --ui-otp-card: var(--aui-surface, #ffffff);
  --ui-otp-line: var(--aui-border, #e4e4e7);
  --ui-otp-line-strong: var(--aui-border-strong, #cfcfd4);
  --ui-otp-ink: var(--aui-ink, #171717);
  --ui-otp-text: var(--aui-ink, #404040);
  --ui-otp-muted: var(--aui-muted, #8f8f8f);
  --ui-otp-faint: #c4c4c8;
  --ui-otp-halo: rgba(23, 23, 23, 0.07);
  --ui-otp-wait: #f2f2f3;
  --ui-otp-shine: rgba(255, 255, 255, 0.95);
  --ui-otp-danger: var(--aui-red, #f04438);
  --ui-otp-danger-line: color-mix(in srgb, var(--aui-red, #f04438) 60%, transparent);
  --ui-otp-danger-halo: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-otp-success: var(--aui-success, #1e8a4f);
  --ui-otp-accent: var(--aui-blue, #4fb0fe);
  --ui-otp-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-otp-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: grid;
  justify-self: stretch; /* it sizes the boxes from its own width, so it must never shrink to fit them */
  width: 100%;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--ui-otp-text);
  -webkit-font-smoothing: antialiased;
}
.ui-otp *, .ui-otp *::before, .ui-otp *::after { box-sizing: border-box; }
.ui-otp[data-align="center"] { justify-items: center; text-align: center; }
.ui-otp[data-disabled] { opacity: 0.55; }

.ui-otp__field { display: flex; min-width: 0; }
.ui-otp[data-align="center"] .ui-otp__field { justify-content: center; }

/* The boxes scale down to fit their container (phones at 320px), up to --ui-otp-box */
.ui-otp__slots {
  --size: min(var(--ui-otp-box), calc((100cqi - (var(--n) - 1) * var(--ui-otp-gap) - var(--sep-w)) / var(--n)));
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--ui-otp-gap);
}
.ui-otp__box {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: calc(var(--size) * 1.18);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.24);
  background: var(--ui-otp-bg);
  box-shadow: inset 0 0 0 1px var(--ui-otp-line);
  font-size: calc(var(--size) * 0.46);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otp-ink);
  transition: box-shadow 220ms ease, background-color 220ms ease, transform 380ms var(--ui-otp-ease), opacity 260ms ease;
}
.ui-otp__box[data-filled] { background: var(--ui-otp-card); box-shadow: inset 0 0 0 1px var(--ui-otp-line-strong); }
.ui-otp__sep { flex: none; width: 10px; height: 2px; border-radius: 1px; background: var(--ui-otp-faint); transition: opacity 200ms ease; }

/* Digits pop in – a small lift out of a blur, no bounce */
.ui-otp__char { display: block; animation: ui-otp-pop 280ms var(--ui-otp-ease) both; }
.ui-otp__slots[data-clearing] .ui-otp__char { animation: ui-otp-out 240ms ease both; animation-delay: calc((var(--n) - var(--i)) * 22ms) !important; }

/* One ring glides from box to box; its caret blinks softly in an empty box */
.ui-otp__ring {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  border-radius: calc(var(--size) * 0.24);
  box-shadow: inset 0 0 0 1.5px var(--ui-otp-ink), 0 0 0 4px var(--ui-otp-halo);
  opacity: 0;
  pointer-events: none;
  transition: transform 260ms var(--ui-otp-ease), width 260ms var(--ui-otp-ease), opacity 180ms ease, box-shadow 220ms ease;
}
.ui-otp__ring[data-show] { opacity: 1; }
.ui-otp__caret { width: 1.5px; height: 40%; border-radius: 1px; background: var(--ui-otp-ink); opacity: 0; }
.ui-otp__caret[data-show] { animation: ui-otp-blink 1.1s ease-in-out infinite; }

/* The real input lies over the boxes, invisible – it takes taps, keys, paste and SMS autofill */
.ui-otp__input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: transparent;
  font-size: 16px; /* iOS doesn't zoom into inputs of 16px and up */
  letter-spacing: -1em;
  cursor: text;
  appearance: none;
}
.ui-otp__input::selection { background: transparent; }
.ui-otp__input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px transparent inset; transition: background-color 9999s; }
.ui-otp__input[readonly], .ui-otp__input:disabled { cursor: default; }

/* Verifying: a soft light passes over the boxes, one after another */
.ui-otp__box::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 20%, var(--ui-otp-shine) 50%, transparent 80%);
  transform: translateX(-120%);
  opacity: 0;
  pointer-events: none;
}
.ui-otp[data-status="verifying"] .ui-otp__box::after { opacity: 1; animation: ui-otp-shimmer 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 70ms); }
.ui-otp[data-status="verifying"] .ui-otp__box { background: var(--ui-otp-wait); box-shadow: inset 0 0 0 1px var(--ui-otp-line); color: var(--ui-otp-text); }

/* Error: only the borders turn red */
.ui-otp[data-error] .ui-otp__box { box-shadow: inset 0 0 0 1px var(--ui-otp-danger-line); }
.ui-otp[data-error] .ui-otp__ring { box-shadow: inset 0 0 0 1.5px var(--ui-otp-danger), 0 0 0 4px var(--ui-otp-danger-halo); }
.ui-otp[data-error] .ui-otp__caret { background: var(--ui-otp-danger); }

/* Success: the boxes slide together and fade while one frame morphs into the "Verified" pill */
.ui-otp__pill {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  height: calc(var(--size) * 1.18);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.24);
  background: var(--ui-otp-card);
  box-shadow: inset 0 0 0 1px var(--ui-otp-line-strong);
  opacity: 0;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: width 300ms var(--ui-otp-ease), height 300ms var(--ui-otp-ease), border-radius 300ms var(--ui-otp-ease), opacity 160ms ease 140ms;
}
.ui-otp__pill-inner {
  display: inline-flex;
  max-width: 100cqi; /* a long label shortens instead of leaving the field */
  align-items: center;
  gap: 6px;
  padding: 0 15px 0 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: var(--ui-otp-ink);
  opacity: 0;
  transition: opacity 160ms ease;
}
.ui-otp__pill-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-otp__check { flex: none; width: 17px; height: 17px; fill: none; stroke: var(--ui-otp-success); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.ui-otp__check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms ease; }
.ui-otp[data-status="success"] .ui-otp__box {
  transform: translateX(calc(((var(--n) - 1) / 2 - var(--i)) * (var(--size) + var(--ui-otp-gap)))) scale(0.7);
  opacity: 0;
  transition: transform 340ms var(--ui-otp-ease), opacity 220ms ease 120ms;
}
.ui-otp[data-status="success"] .ui-otp__sep { opacity: 0; }
/* The pill settles at a compact height, not the height of the boxes */
.ui-otp[data-status="success"] .ui-otp__pill {
  height: 36px;
  border-radius: 999px;
  opacity: 1;
  transition: width 460ms var(--ui-otp-ease) 220ms, height 460ms var(--ui-otp-ease) 220ms, border-radius 460ms var(--ui-otp-ease) 220ms, opacity 160ms ease 120ms;
}
.ui-otp[data-status="success"] .ui-otp__pill-inner { opacity: 1; transition: opacity 240ms ease 460ms; }
.ui-otp[data-status="success"] .ui-otp__check path { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms var(--ui-otp-ease) 560ms; }

/* The error message grows in below, then folds away */
.ui-otp__msg { display: grid; grid-template-rows: 0fr; width: 100%; transition: grid-template-rows 300ms var(--ui-otp-ease); }
.ui-otp__msg[data-show] { grid-template-rows: 1fr; }
.ui-otp__msg-inner { min-height: 0; overflow: hidden; }
.ui-otp__msg-text {
  margin: 0;
  overflow-wrap: anywhere;
  padding-top: 10px;
  font-size: 13px;
  text-wrap: balance;
  color: var(--ui-otp-text);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 200ms ease, transform 300ms var(--ui-otp-ease);
}
.ui-otp__msg[data-show] .ui-otp__msg-text { opacity: 1; transform: none; transition-delay: 60ms; }
/* The icon sits inline, so a wrapped message stays centered with it */
.ui-otp__alert { display: inline-block; width: 15px; height: 15px; margin-right: 6px; vertical-align: -3px; fill: none; stroke: var(--ui-otp-danger); stroke-width: 2; stroke-linecap: round; }

/* Resend: a countdown that turns into a button */
.ui-otp__resend { margin-top: 14px; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--ui-otp-muted); transition: opacity 220ms ease; }
.ui-otp__resend[data-hidden] { opacity: 0; visibility: hidden; transition: opacity 220ms ease, visibility 0s 220ms; }
.ui-otp__swap { display: inline-block; animation: ui-otp-in 260ms var(--ui-otp-ease) both; }
.ui-otp__wait { color: var(--ui-otp-text); }
.ui-otp__time { display: inline-block; min-width: 3.4ch; text-align: left; }
.ui-otp__resend-btn {
  position: relative;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 500;
  border-radius: 4px;
  color: var(--ui-otp-accent);
  cursor: pointer;
}
.ui-otp__resend-btn::before { content: ""; position: absolute; inset: -6px -8px; border-radius: 8px; }
.ui-otp__resend-btn:hover { text-decoration: underline; text-underline-offset: 3px; }
.ui-otp__resend-btn:focus-visible { outline: 2px solid var(--ui-otp-focus); outline-offset: 2px; }
.ui-otp__resend-btn:disabled { color: var(--ui-otp-muted); cursor: default; text-decoration: none; }
.ui-otp__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@keyframes ui-otp-pop { from { opacity: 0; transform: translateY(4px) scale(0.7); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-otp-out { to { opacity: 0; transform: translateY(-4px) scale(0.8); filter: blur(2px); } }
@keyframes ui-otp-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes ui-otp-shimmer { 0% { transform: translateX(-120%); } 55%, 100% { transform: translateX(120%); } }
@keyframes ui-otp-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Narrow containers (phones): tighter gaps, the question before "Resend" drops first */
@container (max-width: 360px) {
  .ui-otp__slots { --ui-otp-gap: 6px; }
  .ui-otp__sep { width: 8px; }
}
@container (max-width: 250px) {
  .ui-otp__resend-q { display: none; }
}
/* Touch screens: a bigger target for Resend */
@media (hover: none) and (pointer: coarse) {
  .ui-otp__resend-btn::before { inset: -11px -12px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-otp *, .ui-otp *::before, .ui-otp *::after { animation: none !important; transition: none !important; }
  .ui-otp__caret[data-show] { opacity: 1; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-otp {
  --ui-otp-bg: var(--aui-subtle, #1d1d20);
  --ui-otp-card: var(--aui-surface, #19191b);
  --ui-otp-line: var(--aui-border, #2a2a2e);
  --ui-otp-line-strong: var(--aui-border-strong, #3a3a40);
  --ui-otp-ink: var(--aui-ink, #ededed);
  --ui-otp-text: var(--aui-ink, #c8c8cc);
  --ui-otp-muted: var(--aui-muted, #8b8b92);
  --ui-otp-faint: #4a4a50;
  --ui-otp-halo: rgba(255, 255, 255, 0.08);
  --ui-otp-wait: #1d1d20;
  --ui-otp-shine: rgba(255, 255, 255, 0.07);
  --ui-otp-danger: var(--aui-red, #ff6b5f);
  --ui-otp-danger-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 55%, transparent);
  --ui-otp-danger-halo: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-otp-success: var(--aui-green, #5fc88a);
  --ui-otp-accent: var(--aui-blue, #4fb0fe);
  --ui-otp-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function At(){return o.jsx("div",{className:"stage",children:o.jsx($t,{})})}export{At as default};
