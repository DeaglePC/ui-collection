import{r as l,j as n}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";const I=[{type:"scanning",top:e?"Analyzing 14,204 tokens":"正在分析 14,204 个词元",bottom:e?"Thinking":"思考中",color:"#ffc18f",duration:2500},{type:"reading",files:["__root.tsx","app-sidebar.tsx","api/auth.ts","tooltip.tsx","utils.ts"],bottom:e?"Reading files":"正在读取文件",color:"#ff99a8",duration:4500},{type:"planning",top:e?"Synthesizing knowledge":"正在整合资料",bottom:e?"Drafting plan":"正在拟定计划",color:"#c299ff",duration:2500},{type:"writing",file:"DynamicNotch.html",bottom:e?"Writing code":"正在编写代码",color:"#82ff9e",duration:5e3},{type:"terminal",commands:["npm run lint","tsc --noEmit","vite build","vitest run"],bottom:e?"Running checks":"正在运行检查",color:"#ffeb85",duration:3500},{type:"success",top:e?"Task completed successfully":"任务已完成",bottom:e?"Done":"完成",color:"#8ab4ff",duration:3e3}];function $(s,f){const o=parseInt(s.slice(1,3),16),p=parseInt(s.slice(3,5),16),h=parseInt(s.slice(5,7),16);return`rgba(${o}, ${p}, ${h}, ${f})`}function x(s,f){const o=document.createElement("div");o.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-family:"Inter",sans-serif;padding:0 28px;display:flex;flex-direction:column',o.innerHTML=`
    <div style="font-size:13px;font-weight:500;">${s}</div>
    <div style="display:flex;gap:10px;font-size:15px;font-weight:600;">
      <div style="width:14px;"></div><div>${f}</div>
    </div>`,document.body.appendChild(o);const p=o.offsetWidth+12;return document.body.removeChild(o),p}function R({states:s=I,active:f=!0,controlled:o=!1,state:p,onCycle:h}){const a=l.useRef(null),g=l.useRef(null),[k,u]=l.useState(e?"Initializing…":"正在初始化…"),[j,T]=l.useState(e?"Agent booting":"智能体正在启动"),c=l.useRef(null),y=l.useRef(null),m=l.useRef(-1);function z(t){const i=a.current;i&&(i.style.setProperty("--glow-color",t),i.style.setProperty("--glow-color-dim",$(t,.15)))}function w(t){g.current&&(g.current.style.opacity=String(t))}function v(t){c.current&&(clearInterval(c.current),c.current=null),w(0),setTimeout(()=>{if(z(t.color),T(t.bottom),t.type==="scanning"||t.type==="planning"||t.type==="success")a.current&&(a.current.style.width=x(t.top||"",t.bottom)+"px"),u(t.top||"");else if(t.type==="reading"&&t.files){a.current&&(a.current.style.width=x("Read app-sidebar.tsx 999 lines",t.bottom)+"px");let i=0,r=10;const d=()=>{const b=t.files[i%t.files.length];r+=Math.floor(Math.random()*40)+12,u(`${e?"Read ":"读取 "}${b} <span style="opacity:0.6">${r}${e?" lines</span>":" 行</span>"}`),i++,i%3===0&&(r=10)};d(),c.current=setInterval(d,180)}else if(t.type==="writing"&&t.file){a.current&&(a.current.style.width=x("Update DynamicNotch.html +999 lines",t.bottom)+"px");let i=0;const r=()=>{i+=Math.floor(Math.random()*6)+1,u(`${e?"Update ":"更新 "}${t.file} <span style="opacity:0.6;color:#82ff9e">+${i}${e?" lines</span>":" 行</span>"}`)};r(),c.current=setInterval(r,90)}else if(t.type==="terminal"&&t.commands){a.current&&(a.current.style.width=x("> vite build 850ms",t.bottom)+"px");let i=0;const r=()=>{const d=t.commands[i%t.commands.length],b=Math.floor(Math.random()*600)+120;u(`> ${d} <span style="opacity:0.6">${b}ms</span>`),i++};r(),c.current=setInterval(r,800)}w(1)},250)}return l.useEffect(()=>{o&&p&&v(p)},[o,p]),l.useEffect(()=>{if(o)return;let t=!1;const i=()=>{if(t)return;m.current=(m.current+1)%s.length;const d=s[m.current];v(d),h?.(m.current,d),y.current=setTimeout(i,d.duration??3e3)},r=setTimeout(i,800);return()=>{t=!0,clearTimeout(r),y.current&&clearTimeout(y.current),c.current&&clearInterval(c.current)}},[o,s]),n.jsxs(n.Fragment,{children:[n.jsx("style",{children:M}),n.jsx("div",{className:"dn-bezel"}),n.jsx("div",{ref:a,className:`dn-notch ${f?"active":""}`,children:n.jsxs("div",{ref:g,className:"dn-content",children:[n.jsx("div",{className:"dn-top",dangerouslySetInnerHTML:{__html:k}}),n.jsxs("div",{className:"dn-bottom-row",children:[n.jsxs("div",{className:"dn-pixel",children:[n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{}),n.jsx("span",{})]}),n.jsx("div",{className:"dn-bottom",children:j})]})]})})]})}const M=`
.dn-bezel {
  position: absolute; top: 0; left: 0; right: 0;
  height: 14px; background: #000; z-index: 10;
}
.dn-notch {
  position: absolute;
  top: 14px; left: 50%;
  transform: translate(-50%, -100%);
  background: #000;
  border-bottom-left-radius: 22px;
  border-bottom-right-radius: 22px;
  height: 58px; padding: 0 28px;
  display: flex; align-items: center; justify-content: center;
  z-index: 9;
  --glow-color: #ff99a8;
  --glow-color-dim: rgba(255,153,168,0.15);
  box-shadow:
    0 15px 35px rgba(0,0,0,0.10),
    0 25px 60px var(--glow-color-dim);
  transition:
    width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
    transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.6s ease;
  will-change: width, transform;
  font-family: 'Inter', system-ui, sans-serif;
}
.dn-notch.active { transform: translate(-50%, 0); }

.dn-notch::before,
.dn-notch::after {
  content: '';
  position: absolute; top: -1px;
  width: 20px; height: 20px;
  background: transparent; pointer-events: none;
}
.dn-notch::before {
  right: 100%;
  border-top-right-radius: 20px;
  box-shadow: 10px -10px 0 10px #000;
}
.dn-notch::after {
  left: 100%;
  border-top-left-radius: 20px;
  box-shadow: -10px -10px 0 10px #000;
}

.dn-content {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 6px; width: 100%;
  white-space: nowrap;
  transition: opacity 0.2s ease;
  opacity: 1;
}
.dn-top {
  color: #8c8c8c; font-size: 13px; font-weight: 500;
  letter-spacing: -0.2px;
  font-variant-numeric: tabular-nums;
}
.dn-bottom-row {
  display: flex; align-items: center; gap: 10px;
}
.dn-pixel {
  width: 14px; height: 14px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 1px;
  color: var(--glow-color);
  filter: drop-shadow(0 0 6px currentColor);
}
.dn-pixel span {
  background: currentColor;
  border-radius: 0.5px;
  animation: dn-flicker 1s infinite alternate ease-in-out;
}
.dn-pixel span:nth-child(5) { opacity: 0; animation: none; }
.dn-pixel span:nth-child(1) { animation-delay: 0.1s; }
.dn-pixel span:nth-child(2) { animation-delay: 0.8s; }
.dn-pixel span:nth-child(3) { animation-delay: 0.3s; }
.dn-pixel span:nth-child(4) { animation-delay: 0.9s; }
.dn-pixel span:nth-child(6) { animation-delay: 0.4s; }
.dn-pixel span:nth-child(7) { animation-delay: 0.7s; }
.dn-pixel span:nth-child(8) { animation-delay: 0.2s; }
.dn-pixel span:nth-child(9) { animation-delay: 0.6s; }
@keyframes dn-flicker {
  0%, 15%   { opacity: 0.1; }
  85%, 100% { opacity: 1; }
}
.dn-bottom {
  font-size: 15px; font-weight: 600; letter-spacing: 0.1px;
  background: linear-gradient(110deg,
    #ffffff 0%,
    rgba(255,255,255,0.7) 20%,
    var(--glow-color) 40%,
    #ffffff 60%,
    rgba(255,255,255,0.7) 80%,
    var(--glow-color) 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
          background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: dn-shimmer 3s linear infinite;
}
@keyframes dn-shimmer { to { background-position: -200% center; } }

@media (max-width: 480px) {
  .dn-top { font-size: 12px; }
  .dn-bottom { font-size: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .dn-pixel span, .dn-bottom { animation: none !important; }
  .dn-notch { transition: width 0.2s ease, transform 0.2s ease !important; }
}
`;function C(){return n.jsx("div",{className:"stage",children:n.jsx(R,{items:[{id:"1",title:e?"Quick Start":"快速上手",label:e?"Overview":"概览",value:"1",content:e?"Interactive content preview.":"第一段交互内容预览。",description:e?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:e?"Xia Lin":"林夏"},{id:"2",title:e?"Motion Craft":"动效细节",label:e?"Motion":"动效",value:"2",content:e?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:e?"Built around natural physics.":"遵循物理运动节奏。",name:e?"Ning Zhou":"周宁"},{id:"3",title:e?"Open Source":"开源可追溯",label:e?"Source code":"源码",value:"3",content:e?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:e?"Copy directly into your project.":"一键复制到项目中。",name:e?"He":"阿禾"}]})})}export{C as default};
