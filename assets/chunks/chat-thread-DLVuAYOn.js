import{j as t,r as l}from"./client-C42KW-Vk.js";import{s as d}from"./stage-i18n-CrbE8SK_.js";const b=`
.cth{display:grid;gap:clamp(32px,5vw,64px)}
.cth-t{display:grid;gap:12px}
.cth-b{margin:0;padding:14px 20px;border-radius:24px;font-size:16px;line-height:1.5;max-width:min(620px,86%)}
.cth-q{justify-self:end;border-bottom-right-radius:8px;background:var(--cth-qb);color:var(--cth-qc);font-size:1.2em;font-weight:600;letter-spacing:-.02em;line-height:1.25;
transform-origin:100% 100%;opacity:0;transform:translateY(22px) scale(.92);filter:blur(6px);
transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1),filter .7s cubic-bezier(.22,1,.36,1)}
.cth-t:not([data-s="0"]) .cth-q{opacity:1;transform:none;filter:none}
.cth-as{display:grid;grid-template-columns:40px 1fr;align-items:start;gap:12px}
.cth-av{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--cth-ab);color:var(--cth-ac);font-weight:700;font-size:14px;
box-shadow:0 0 0 2px var(--cth-x);overflow:hidden;opacity:0;transform:scale(.6);transition:opacity .5s cubic-bezier(.22,1,.36,1),transform .8s cubic-bezier(.34,1.56,.64,1)}
.cth-av img{width:70%;height:70%;object-fit:contain}
.cth-t[data-s="2"] .cth-av,.cth-t[data-s="3"] .cth-av{opacity:1;transform:none}
.cth-st{display:grid;gap:8px;justify-items:start}
.cth-a{position:relative;background:var(--cth-ab);color:var(--cth-ac);border-bottom-left-radius:8px;max-width:100%}
.cth-a .cth-x{display:block;opacity:0;transform:translateY(6px);transition:opacity .6s cubic-bezier(.22,1,.36,1) .25s,transform .8s cubic-bezier(.22,1,.36,1) .25s}
.cth-a.cth-1{clip-path:inset(0 calc(100% - 68px) calc(100% - 48px) 0 round 24px 24px 24px 8px);opacity:0;
transition:clip-path .9s cubic-bezier(.65,0,.2,1),opacity .4s cubic-bezier(.22,1,.36,1)}
.cth-t[data-s="2"] .cth-a.cth-1,.cth-t[data-s="3"] .cth-a.cth-1{opacity:1}
.cth-t[data-s="3"] .cth-a.cth-1{clip-path:inset(0 0 0 0 round 24px 24px 24px 8px)}
.cth-d{position:absolute;left:20px;top:20px;display:flex;gap:6px;transition:opacity .3s}
.cth-t[data-s="3"] .cth-d{opacity:0}
.cth-d i{width:8px;height:8px;border-radius:50%;background:var(--cth-x);animation:cth-typing 1s infinite ease-in-out}
.cth-d i:nth-child(2){animation-delay:.15s}.cth-d i:nth-child(3){animation-delay:.3s}
@keyframes cth-typing{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-5px);opacity:1}}
.cth-a:not(.cth-1){opacity:0;transform:translateY(18px) scale(.96);transform-origin:0 100%;
transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1);transition-delay:calc(.55s * var(--k))}
.cth-a:not(.cth-1) .cth-x{transition-delay:calc(.55s * var(--k))}
.cth-t[data-s="3"] .cth-a:not(.cth-1){opacity:1;transform:none}
.cth-t[data-s="3"] .cth-a .cth-x{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.cth-b,.cth-x,.cth-av{transition:none!important}.cth-d i{animation:none}}
`;function y({item:e,avatar:c,typingDelay:i,typingTime:s,trigger:n}){const m=l.useRef(null),[f,r]=l.useState(0);return l.useEffect(()=>{const o=m.current;if(!o)return;const a=[],h=()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return r(3);r(1),a.push(window.setTimeout(()=>r(2),i)),a.push(window.setTimeout(()=>r(3),i+s))};if(n==="mount")return a.push(window.setTimeout(h,0)),()=>a.forEach(clearTimeout);const p=new IntersectionObserver(([u])=>{u.isIntersecting&&(p.disconnect(),h())},{rootMargin:"0px 0px -22% 0px"});return p.observe(o),()=>{p.disconnect(),a.forEach(clearTimeout)}},[n,i,s]),t.jsxs("div",{className:"cth-t",ref:m,"data-s":f,children:[t.jsx("p",{className:"cth-b cth-q",children:e.q}),t.jsxs("div",{className:"cth-as",children:[t.jsx("span",{className:"cth-av","aria-hidden":"true",children:c}),t.jsx("div",{className:"cth-st",children:e.a.map((o,a)=>t.jsxs("p",{className:`cth-b cth-a${a===0?" cth-1":""}`,style:{"--k":a},children:[a===0&&t.jsxs("span",{className:"cth-d","aria-hidden":"true",children:[t.jsx("i",{}),t.jsx("i",{}),t.jsx("i",{})]}),t.jsx("span",{className:"cth-x",children:o})]},a))})]})]})}function g({items:e,avatar:c="A",typingDelay:i=650,typingTime:s=1050,questionBg:n="#141414",questionColor:m="#f4f4f2",answerBg:f="#ffffff",answerColor:r="#141414",accent:o="#e6ff5c",trigger:a="view",className:h,style:p}){return t.jsxs("div",{className:`cth${h?` ${h}`:""}`,style:{"--cth-qb":n,"--cth-qc":m,"--cth-ab":f,"--cth-ac":r,"--cth-x":o,...p},children:[t.jsx("style",{href:"spimi-chat-thread",precedence:"default",children:b}),e.map((u,x)=>t.jsx(y,{item:u,avatar:c,typingDelay:i,typingTime:s,trigger:a},x))]})}const v=[{q:d?"Can I copy a component into my own project?":"我可以把组件复制到自己的项目里吗？",a:[d?"Yes. Every component is one React file you own. Paste it in or pull it with the shadcn CLI.":"可以。每个组件都是一个独立的 React 文件，可以直接复制，也可以使用 shadcn 命令行工具导入。"]},{q:d?"Does it need a UI framework?":"需要搭配界面框架吗？",a:[d?"No. Styles ship inside the file, so it works next to Tailwind, CSS modules or plain CSS.":"不需要。文件内已包含样式，可与 Tailwind、CSS 模块或普通 CSS 一起使用。",d?"Colours are props, so it can match any brand.":"还可以用属性自定义颜色，与品牌配色保持一致。"]}],w={questionBg:"#141414",answerBg:"#ffffff",accent:"#e6ff5c",typingTime:1050};function j(e){const[c,i]=l.useState(0);return l.useEffect(()=>{const s=window.setTimeout(()=>i(n=>n+1),7e3+(e.typingTime??1050)*2);return()=>clearTimeout(s)},[c,e.typingTime]),t.jsx("div",{style:{position:"absolute",inset:0,overflow:"auto",background:"#efede6",color:"#141414",containerType:"size"},children:t.jsx("div",{style:{padding:"clamp(24px, 20cqh, 190px) clamp(16px, 5cqw, 56px) 80px"},children:t.jsx(g,{...w,...e,items:v,trigger:"mount",style:{maxWidth:640,margin:"0 auto"}},c)})})}function z(){return t.jsx("div",{className:"spimi-stage",children:t.jsx(j,{})})}export{z as default};
