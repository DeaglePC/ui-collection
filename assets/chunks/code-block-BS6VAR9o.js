import{r as l,j as a}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";function I({code:o,language:i,filename:t,showLineNumbers:s=!1,highlightLines:n,wrap:d=!1,maxHeight:c,copyable:f=!0,onCopy:b,className:v,style:E}){const x=typeof o=="string"?o:o==null?"":String(o),_=x.replace(/\r\n?/g,`
`).replace(/\n$/,""),g=O(i),k=l.useMemo(()=>D(X(_,g)),[_,g]),z=l.useMemo(()=>new Set(Array.isArray(n)?n:[]),[n]),m=t||F(i),j=l.useRef(null),[y,T]=l.useState(!1),[u,S]=l.useState(!1);l.useLayoutEffect(()=>{const r=j.current;if(!r)return;const p=()=>T(r.scrollWidth>r.clientWidth+1||r.scrollHeight>r.clientHeight+1);p();const h=new ResizeObserver(p);return h.observe(r),r.firstElementChild&&h.observe(r.firstElementChild),()=>h.disconnect()},[_,d,c,s]),l.useEffect(()=>{if(!u)return;const r=window.setTimeout(()=>S(!1),1400);return()=>window.clearTimeout(r)},[u]);const $=()=>H(x).then(r=>{r&&(S(!0),b?.(x))}),M=!!m||f,P=String(k.length).length;return a.jsxs("figure",{className:["ui-code",v].filter(Boolean).join(" "),"data-wrap":d||void 0,"data-numbers":s||void 0,style:{...E,"--ui-code-digits":P},children:[a.jsx("style",{href:"ui-code-block",precedence:"default",children:U}),M&&a.jsxs("figcaption",{className:"ui-code__head",children:[a.jsx("span",{className:"ui-code__label",dir:"auto",title:m||void 0,children:m}),f&&a.jsxs("button",{type:"button",className:"ui-code__copy","data-copied":u||void 0,"aria-label":u?e?"Copied":"已复制":e?"Copy code":"复制代码",title:u?e?"Copied":"已复制":e?"Copy code":"复制代码",onClick:$,children:[a.jsxs("svg",{className:"ui-code__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[a.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),a.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),a.jsx("svg",{className:"ui-code__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:a.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),f&&a.jsx("span",{className:"ui-code__sr",role:"status",children:u?e?"Copied":"已复制":""}),a.jsx("div",{ref:j,className:"ui-code__scroll",style:c!=null?{maxHeight:c}:void 0,tabIndex:y?0:void 0,role:y?"region":void 0,"aria-label":y?`${m||"Code"}${e?", code":"，代码"}`:void 0,children:a.jsx("pre",{className:"ui-code__pre",dir:"ltr",children:a.jsx("code",{className:"ui-code__code",children:k.map((r,p)=>a.jsxs("span",{className:"ui-code__line","data-marked":z.has(p+1)||void 0,children:[s&&a.jsx("span",{className:"ui-code__ln","aria-hidden":"true",children:p+1}),a.jsx("span",{className:"ui-code__text",children:r.map(([h,C],B)=>h?a.jsx("span",{className:`ui-code__t-${h}`,children:C},B):C)})]},p))})})})]})}const R={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},J={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},O=o=>o?R[o.toLowerCase()]??null:null,F=o=>o?J[o.toLowerCase()]??o:"",w="(?![\\s\\S])",N=`\\/\\*[\\s\\S]*?(?:\\*\\/|${w})`,Z={js:[["com",`\\/\\/[^\\n]*|${N}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${N}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${w})|'''[\\s\\S]*?(?:'''|${w})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},A=new Map;function L(o){let i=A.get(o);if(!i){const t=Z[o];i={re:new RegExp(t.map(([,s])=>`(${s})`).join("|"),"gm"),kinds:t.map(([s])=>s)},A.set(o,i)}return i}function X(o,i){if(!i||!o)return[[null,o]];const{re:t,kinds:s}=L(i);t.lastIndex=0;const n=[];let d=0,c;for(;c=t.exec(o);){if(!c[0]){t.lastIndex++;continue}c.index>d&&n.push([null,o.slice(d,c.index)]);const f=c.findIndex((b,v)=>v>0&&b!==void 0);n.push([s[f-1]??null,c[0]]),d=c.index+c[0].length}return d<o.length&&n.push([null,o.slice(d)]),n}function D(o){const i=[[]];for(const[t,s]of o)s.split(`
`).forEach((n,d)=>{d&&i.push([]),n&&i[i.length-1].push([t,n])});return i}async function H(o){try{return await navigator.clipboard.writeText(o),!0}catch{const i=document.createElement("textarea");i.value=o,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let t=!1;try{t=document.execCommand("copy")}catch{t=!1}return i.remove(),t}}const U=`
/* Colors as variables – override them on .ui-code (see Theming in the docs) */
.ui-code {
  --ui-code-tray: var(--aui-subtle, #f4f4f4);
  --ui-code-bg: var(--aui-surface, #ffffff);
  --ui-code-line: var(--aui-border, #e7e7e7);
  --ui-code-ink: var(--aui-ink, #171717);
  --ui-code-muted: var(--aui-muted, #737373);
  --ui-code-faint: #b4b4b4;
  --ui-code-icon: var(--aui-muted, #8a8a8a);
  --ui-code-wash: rgba(0, 0, 0, 0.05);
  --ui-code-mark: rgba(0, 96, 226, 0.06);
  --ui-code-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-code-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-code-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-code-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  --ui-code-r: calc(var(--aui-radius, 10px) + 2px);
  --ui-code-pad: 3px;
  /* Tokens */
  --ui-code-com: #9a9a9a;
  --ui-code-str: #0b8576;
  --ui-code-kw: #8a35d6;
  --ui-code-num: #b25e00;
  --ui-code-lit: #b25e00;
  --ui-code-fn: #1f63c9;
  --ui-code-key: #171717;
  --ui-code-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  padding: var(--ui-code-pad);
  border-radius: var(--ui-code-r);
  background: var(--ui-code-tray);
  color: var(--ui-code-ink);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-code *, .ui-code *::before, .ui-code *::after { box-sizing: border-box; }

/* Header on the tray: the name on the left, copy on the right – the button as far from the right edge as from the top */
.ui-code__head {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 3px 0 13px;
}
.ui-code__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12.5px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-code-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-code__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a ghost button on the tray; the copy glyph blurs into a check */
.ui-code__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: calc(var(--ui-code-r) - 5px);
  color: var(--ui-code-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-code__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-code-ease), filter 200ms ease;
}
.ui-code__copy-icon rect { fill: none; stroke: currentColor; }
.ui-code__copy .ui-code__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-code__copy[data-copied] { color: var(--ui-code-ink); }
.ui-code__copy[data-copied] .ui-code__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-code__copy[data-copied] .ui-code__copy-done { opacity: 1; transform: none; filter: none; }
.ui-code__copy:focus-visible { outline: 2px solid var(--ui-code-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-code__copy:hover { background: var(--ui-code-wash); color: var(--ui-code-ink); }
}

/* The white card with the code: scrolls sideways (or wraps) and, past maxHeight, down – never wider than its container */
.ui-code__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  border-radius: calc(var(--ui-code-r) - var(--ui-code-pad));
  background: var(--ui-code-bg);
  box-shadow: 0 0 0 1px var(--ui-code-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.18) transparent;
}
.ui-code__scroll:focus-visible { outline: 2px solid var(--ui-code-focus); outline-offset: -2px; }
.ui-code__pre {
  margin: 0;
  padding: 12px 0;
  font-family: var(--ui-code-mono);
  font-size: 12.5px;
  line-height: 20px;
  color: var(--ui-code-ink);
  tab-size: 2;
  text-align: left;
}
.ui-code__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-code[data-wrap] .ui-code__code { width: auto; }

.ui-code__line { display: flex; min-height: 20px; padding: 0 16px; }
.ui-code__text { flex: 1 0 auto; white-space: pre; }
.ui-code[data-wrap] .ui-code__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-code__line[data-marked] { background: var(--ui-code-mark); box-shadow: inset 2px 0 0 var(--ui-code-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-code[data-numbers] .ui-code__line { padding-left: 0; }
.ui-code__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-code-digits, 2) * 1ch + 32px);
  padding: 0 14px 0 18px;
  background: var(--ui-code-bg);
  color: var(--ui-code-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-code__line[data-marked] .ui-code__ln {
  background: linear-gradient(var(--ui-code-mark), var(--ui-code-mark)), var(--ui-code-bg);
  box-shadow: inset 2px 0 0 var(--ui-code-mark-edge);
  color: var(--ui-code-muted);
}

.ui-code__t-com { color: var(--ui-code-com); }
.ui-code__t-str { color: var(--ui-code-str); }
.ui-code__t-kw { color: var(--ui-code-kw); }
.ui-code__t-num { color: var(--ui-code-num); }
.ui-code__t-lit { color: var(--ui-code-lit); }
.ui-code__t-fn { color: var(--ui-code-fn); }
.ui-code__t-key { color: var(--ui-code-key); }
.ui-code__t-var { color: var(--ui-code-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-code__copy::after { content: ""; position: absolute; inset: -5px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-code__copy, .ui-code__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-code {
  --ui-code-tray: var(--aui-subtle, #1d1d20);
  --ui-code-bg: var(--aui-surface, #161618);
  --ui-code-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-code-ink: var(--aui-ink, #ededed);
  --ui-code-muted: var(--aui-muted, #8b8b92);
  --ui-code-faint: #55555b;
  --ui-code-icon: var(--aui-muted, #8b8b92);
  --ui-code-wash: rgba(255, 255, 255, 0.07);
  --ui-code-mark: rgba(77, 141, 255, 0.1);
  --ui-code-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-code-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-code-com: #6e6e75;
  --ui-code-str: var(--aui-teal, #4fc3b4);
  --ui-code-kw: #cfaef5;
  --ui-code-num: var(--aui-orange, #f2a15c);
  --ui-code-lit: var(--aui-orange, #f2a15c);
  --ui-code-fn: #7cb4ff;
  --ui-code-key: #ededed;
  --ui-code-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-code__scroll { box-shadow: 0 0 0 1px var(--ui-code-line); scrollbar-color: rgba(255, 255, 255, 0.2) transparent; }
`;function W(){return a.jsx("div",{className:"stage",children:a.jsx(I,{items:[{id:"a",label:e?"Sample":"示例",value:"a",href:"#",name:e?"Sample":"示例",title:e?"Sample":"示例",text:e?"Preview text":"预览文字",status:"done",quote:e?"Preview":"预览"}],options:[{label:e?"Sample":"示例",value:"a"}],steps:[{id:"a",label:e?"Step 1":"一步"}],nodes:[{id:"a",label:e?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:e?"Preview":"预览",text:e?"Preview":"预览"}],notifications:[{id:"a",title:e?"Sample":"示例",body:e?"Preview":"预览"}],tips:[{title:e?"Sample":"示例",body:e?"Preview":"预览"}],logos:[e?"A":"甲",e?"B":"乙",e?"C":"丙"],testimonials:[{name:"Ada",quote:e?"Preview":"预览",role:e?"Design":"设计"}],links:[{label:e?"Sample":"示例",href:"#"}],columns:[{id:"a",header:e?"Column":"列",accessorKey:"a"}],data:[{a:e?"Sample":"示例"}],text:e?"Preview text":"预览文字",value:e?"Preview":"预览",label:e?"Sample":"示例",code:"const n = 1",title:e?"Title":"标题",placeholder:e?"Type here":"输入"})})}export{W as default};
