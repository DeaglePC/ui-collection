import{r as o,j as e}from"./client-C42KW-Vk.js";import{s as t}from"./stage-i18n-CrbE8SK_.js";const n=[{idx:1,wordmark:"Aether",title:t?"Aether — a study in warmth":"Aether · 暖色研究",img:"https://i.pinimg.com/1200x/97/86/c7/9786c75cf0594852c0097f263268f1b9.jpg"},{idx:2,wordmark:"Marrow",title:t?"Marrow — texture and shadow":"Marrow · 纹理与阴影",img:"https://i.pinimg.com/1200x/3d/2e/90/3d2e90b8d9f0f2212c4bb0d4cb00d1ab.jpg"},{idx:3,wordmark:"Kite",title:t?"Kite — light as a whisper":"Kite · 轻如耳语",img:"https://i.pinimg.com/1200x/a7/2c/6b/a72c6b401485df6e19218348f3fb2130.jpg"},{idx:4,wordmark:"Lume",title:t?"Lume — a slow evening":"Lume · 悠长暮色",img:"https://i.pinimg.com/1200x/86/d7/70/86d77085718d949e7052ecc12a0d6114.jpg"},{idx:5,wordmark:"Halo",title:t?"Halo — reaching for calm":"Halo · 追寻宁静",img:"https://i.pinimg.com/736x/e8/89/cc/e889ccd45a9edd0642d42b53b6d597d0.jpg"}],s=e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M7 17 17 7M8 7h9v9"})});function d(){const[c,a]=o.useState(1);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:l}),e.jsx("div",{className:"cc-cards",children:n.map(i=>e.jsxs("div",{className:`cc-card ${c===i.idx?"active":""}`,onMouseEnter:()=>a(i.idx),onClick:()=>a(i.idx),children:[e.jsx("div",{className:"cc-img",style:{backgroundImage:`url('${i.img}')`}}),e.jsx("div",{className:"cc-v-title",children:i.wordmark}),e.jsxs("div",{className:"cc-content",children:[e.jsxs("div",{className:"cc-idx",children:[String(i.idx).padStart(2,"0")," / 05"]}),e.jsxs("div",{className:"cc-meta",children:[e.jsx("div",{className:"cc-title",children:i.title}),e.jsxs("a",{href:"#",className:"cc-cta",onClick:r=>r.stopPropagation(),children:[t?"View ":"查看 ",s]})]})]})]},i.idx))})]})}const l=`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; padding: 0; }
body {
  height: 100vh;
  background: #0A0A0B;
  color: #FFFFFF;
  font-family: 'Inter', -apple-system, sans-serif;
  display: flex; align-items: center; justify-content: center;
  padding: 32px;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Card row — fills viewport */
.cc-cards {
  display: flex; gap: 10px;
  width: 100%; max-width: 1280px;
  height: 100%;
}

.cc-card {
  position: relative;
  flex: 0.7;
  min-width: 92px;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  transition: flex 0.75s cubic-bezier(0.2, 1, 0.3, 1);
  will-change: flex;
  background: #1a1a1c;
}
.cc-card.active { flex: 2.6; }

.cc-img {
  position: absolute; inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.04);
  transition: transform 0.9s cubic-bezier(0.2, 1, 0.3, 1),
              filter    0.75s cubic-bezier(0.2, 1, 0.3, 1);
  filter: grayscale(30%) brightness(0.75);
}
.cc-card.active .cc-img { transform: scale(1); filter: grayscale(0%) brightness(0.92); }

.cc-card::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(to top,
    rgba(0,0,0,0.65) 0%,
    rgba(0,0,0,0.28) 35%,
    rgba(0,0,0,0.10) 60%,
    rgba(0,0,0,0.40) 100%);
  pointer-events: none;
}

.cc-content {
  position: relative; z-index: 2;
  height: 100%;
  padding: 22px;
  display: flex; flex-direction: column;
  color: #fff;
}
.cc-idx {
  font-size: 11px; letter-spacing: 0.14em;
  color: rgba(255,255,255,0.72); font-weight: 500;
}
.cc-meta {
  margin-top: auto;
  display: flex; align-items: flex-end; justify-content: space-between;
  gap: 12px;
}
.cc-title {
  font-size: 22px; font-weight: 500;
  letter-spacing: -0.015em;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.35s ease 0.15s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.15s;
}
.cc-card.active .cc-title { opacity: 1; transform: translateY(0); }

.cc-v-title {
  position: absolute;
  left: 22px; bottom: 22px;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 13px; font-weight: 500;
  letter-spacing: 0.12em; text-transform: uppercase;
  color: rgba(255,255,255,0.85);
  transition: opacity 0.3s ease;
  z-index: 2;
}
.cc-card.active .cc-v-title { opacity: 0; }

.cc-cta {
  font-size: 11px; letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.85); font-weight: 500;
  text-decoration: none;
  display: inline-flex; align-items: center; gap: 6px;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.35s ease 0.2s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.2s;
}
.cc-card.active .cc-cta { opacity: 1; transform: translateY(0); }
.cc-cta svg { width: 12px; height: 12px; }

@media (max-width: 900px) {
  .cc-title { font-size: 18px; }
}
@media (max-width: 640px) {
  body { padding: 16px; }
  .cc-cards { flex-direction: column; gap: 6px; }
  .cc-card { flex: 0.8; min-height: 0; }
  .cc-card.active { flex: 3; }
  .cc-v-title { writing-mode: horizontal-tb; transform: none; left: 16px; bottom: 14px; }
  .cc-content { padding: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .cc-card, .cc-img, .cc-title, .cc-cta, .cc-v-title { transition-duration: 0.15s !important; }
}
`;function g(){return e.jsx("div",{className:"stage",children:e.jsx(d,{items:[{id:"1",title:t?"Quick Start":"快速上手",label:t?"Overview":"概览",value:"1",content:t?"Interactive content preview.":"第一段交互内容预览。",description:t?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:t?"Xia Lin":"林夏"},{id:"2",title:t?"Motion Craft":"动效细节",label:t?"Motion":"动效",value:"2",content:t?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:t?"Built around natural physics.":"遵循物理运动节奏。",name:t?"Ning Zhou":"周宁"},{id:"3",title:t?"Open Source":"开源可追溯",label:t?"Source code":"源码",value:"3",content:t?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:t?"Copy directly into your project.":"一键复制到项目中。",name:t?"He":"阿禾"}],title:t?"Component Preview":"源集组件预览"})})}export{g as default};
