import{r as l,j as t}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";const n="https://wsrv.nl/?url=",h=[{num:"01",question:e?"What are these components?":"这些组件是什么？",answer:e?"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.":"这些 Framer 组件注重流畅的动效、清晰的结构和现代交互方式，体积轻巧，无需额外设置就能用在项目中。",img:n+encodeURIComponent("i.pinimg.com/1200x/97/86/c7/9786c75cf0594852c0097f263268f1b9.jpg")},{num:"02",question:e?"Can I customize them?":"我可以自定义吗？",answer:e?"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.":"每个文件开头都列出了可调节的属性、颜色和缓动曲线。可以直接接入自己的设计变量，自由更换字体、间距和时长，保留协调的动效。",img:n+encodeURIComponent("i.pinimg.com/1200x/3d/2e/90/3d2e90b8d9f0f2212c4bb0d4cb00d1ab.jpg")},{num:"03",question:e?"Are they responsive?":"支持响应式布局吗？",answer:e?"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.":"所有组件都设有移动端断点。触控、布局和字体可适配最窄 320 像素的屏幕，并保留桌面端的交互手感和节奏。",img:n+encodeURIComponent("i.pinimg.com/1200x/a7/2c/6b/a72c6b401485df6e19218348f3fb2130.jpg")},{num:"04",question:e?"Can I use them commercially?":"可以商用吗？",answer:e?"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.":"可以。可用于正式网站、客户项目或个人项目。欢迎署名，但不强制要求。唯一的限制是不能把整个合集作为模板重新分发。",img:n+encodeURIComponent("i.pinimg.com/1200x/86/d7/70/86d77085718d949e7052ecc12a0d6114.jpg")},{num:"05",question:e?"Do they work well together?":"它们可以搭配使用吗？",answer:e?"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.":"组件共用一套设计变量、间距尺度和缓动曲线。首屏、筛选栏和行动按钮可以自然地组合在一起。",img:n+encodeURIComponent("i.pinimg.com/736x/e8/89/cc/e889ccd45a9edd0642d42b53b6d597d0.jpg")}];function g({eyebrow:p=e?"tab switcher":"标签页切换器",items:o=h,defaultOpen:s=0}){const[r,c]=l.useState(s),[f,d]=l.useState(s),m=a=>{if(r===a){c(null);return}c(a),d(a)};return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:u}),t.jsxs("div",{className:"fa-stage",children:[t.jsxs("aside",{className:"fa-panel-left",children:[t.jsx("span",{className:"fa-eyebrow",children:p}),t.jsx("div",{className:"fa-faq",children:o.map((a,i)=>t.jsxs("div",{className:`fa-item${r===i?" open":""}`,children:[t.jsxs("button",{className:"fa-row",type:"button",onClick:()=>m(i),children:[t.jsx("span",{className:"fa-num",children:a.num}),t.jsx("span",{className:"fa-q",children:a.question}),t.jsxs("span",{className:"fa-icon",children:[t.jsx("span",{className:"fa-v"}),t.jsx("span",{className:"fa-h"})]})]}),t.jsxs("div",{className:"fa-body",children:[t.jsx("span",{className:"fa-spacer1"}),t.jsx("div",{className:"fa-content-wrap",children:t.jsx("div",{className:"fa-content",children:t.jsx("p",{children:a.answer})})}),t.jsx("span",{className:"fa-spacer2"})]})]},a.num))})]}),t.jsx("aside",{className:"fa-panel-right",children:o.map((a,i)=>t.jsx("img",{className:f===i?"active":"",src:a.img,alt:"",draggable:!1},a.num))})]})]})}const u=`
@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;700&family=Inter+Tight:wght@400;500;600&family=Inter:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  font-family: 'Inter Tight', 'Inter', -apple-system, sans-serif;
  background: #000;
  color: #fff;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

.fa-stage {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  height: 100vh;
}

/* ============ LEFT PANEL ============ */
.fa-panel-left {
  position: relative;
  background: #000;
  padding: 56px 72px;
  display: flex; flex-direction: column;
}
.fa-eyebrow {
  font-family: 'Geist Mono', 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: #fff;
  margin-bottom: auto;
}
.fa-faq { margin-top: 0; }
.fa-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.20);
}
.fa-row {
  appearance: none;
  border: none; background: transparent;
  width: 100%;
  display: grid;
  grid-template-columns: 40px 1fr 22px;
  column-gap: 24px;
  align-items: center;
  padding: 22px 0;
  cursor: pointer;
  color: #fff;
  text-align: left;
  opacity: 0.30;
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  font-family: inherit;
}
.fa-item.open .fa-row { opacity: 1; }
.fa-item:not(.open):hover .fa-row { opacity: 0.55; }

.fa-num {
  font-family: 'Geist Mono', monospace;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  line-height: 1;
}
.fa-q {
  font-family: 'Inter Tight', 'Inter', sans-serif;
  font-size: 18px;
  letter-spacing: -0.01em;
  line-height: 1;
}

.fa-icon {
  position: relative;
  width: 14px; height: 14px;
  justify-self: end;
  display: inline-block;
}
.fa-icon .fa-v, .fa-icon .fa-h {
  position: absolute;
  background: #fff;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-icon .fa-v { left: 50%; top: 0;  width: 1px; height: 100%; transform: translateX(-50%); }
.fa-icon .fa-h { left: 0;  top: 50%; width: 100%; height: 1px; transform: translateY(-50%); }
.fa-item.open .fa-icon .fa-v { transform: translateX(-50%) rotate(90deg); }
.fa-item.open .fa-icon .fa-h { transform: translateY(-50%) rotate(180deg); }

.fa-body {
  display: grid;
  grid-template-columns: 40px 1fr 22px;
  column-gap: 24px;
}
.fa-content-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-item.open .fa-content-wrap { grid-template-rows: 1fr; }
.fa-content { overflow: hidden; min-height: 0; }
.fa-body p {
  padding: 0 0 26px 0;
  margin: 0;
  font-family: 'Inter Tight', 'Inter', sans-serif;
  font-size: 15px;
  line-height: 1.48;
  letter-spacing: -0.005em;
  color: rgba(255, 255, 255, 0.6);
}

/* ============ RIGHT PANEL ============ */
.fa-panel-right {
  position: relative;
  overflow: hidden;
  background: #0E1214;
}
.fa-panel-right img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  filter: blur(28px) saturate(1.15);
  transform: scale(1.18);
  opacity: 0;
  transition:
    opacity   0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 1.2s cubic-bezier(0.22, 1, 0.36, 1),
    filter    0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-panel-right img.active {
  opacity: 1;
  transform: scale(1.10);
}
.fa-panel-right::after {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(80% 60% at 60% 40%,
    rgba(255, 255, 255, 0.22) 0%,
    rgba(255, 255, 255, 0.04) 55%,
    rgba(0,  10,  20, 0.20) 100%);
  mix-blend-mode: overlay;
  pointer-events: none;
}

@media (max-width: 900px) {
  .fa-stage { grid-template-columns: 1fr; grid-template-rows: 1fr 40vh; }
  .fa-panel-left { padding: 32px 24px; }
  .fa-q { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .fa-content-wrap, .fa-row, .fa-icon .fa-v, .fa-icon .fa-h {
    transition-duration: 0.15s !important;
  }
}
`;function w(){return t.jsx("div",{className:"stage",children:t.jsx(g,{items:[{id:"1",title:e?"Quick Start":"快速上手",label:e?"Overview":"概览",value:"1",content:e?"Interactive content preview.":"第一段交互内容预览。",description:e?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:e?"Xia Lin":"林夏"},{id:"2",title:e?"Motion Craft":"动效细节",label:e?"Motion":"动效",value:"2",content:e?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:e?"Built around natural physics.":"遵循物理运动节奏。",name:e?"Ning Zhou":"周宁"},{id:"3",title:e?"Open Source":"开源可追溯",label:e?"Source code":"源码",value:"3",content:e?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:e?"Copy directly into your project.":"一键复制到项目中。",name:e?"He":"阿禾"}]})})}export{w as default};
