import{r as s,j as e}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const f=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),e.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]}),k=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),e.jsx("polyline",{points:"14 2 14 8 20 8"}),e.jsx("line",{x1:"16",y1:"13",x2:"8",y2:"13"}),e.jsx("line",{x1:"16",y1:"17",x2:"8",y2:"17"}),e.jsx("polyline",{points:"10 9 9 9 8 9"})]}),j=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17"}),e.jsx("polyline",{points:"16 7 22 7 22 13"})]}),F=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),w=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),e.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),E=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"}),e.jsx("path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"})]}),N=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),e.jsx("polyline",{points:"16 17 21 12 16 7"}),e.jsx("line",{x1:"21",y1:"12",x2:"9",y2:"12"})]}),C=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"12",cy:"12",r:"5"}),e.jsx("line",{x1:"12",y1:"1",x2:"12",y2:"3"}),e.jsx("line",{x1:"12",y1:"21",x2:"12",y2:"23"}),e.jsx("line",{x1:"4.22",y1:"4.22",x2:"5.64",y2:"5.64"}),e.jsx("line",{x1:"18.36",y1:"18.36",x2:"19.78",y2:"19.78"}),e.jsx("line",{x1:"1",y1:"12",x2:"3",y2:"12"}),e.jsx("line",{x1:"21",y1:"12",x2:"23",y2:"12"}),e.jsx("line",{x1:"4.22",y1:"19.78",x2:"5.64",y2:"18.36"}),e.jsx("line",{x1:"18.36",y1:"5.64",x2:"19.78",y2:"4.22"})]}),B=e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"})}),M=e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),e.jsx("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),e.jsx("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]}),A=[[{label:o?"Home":"首页",icon:f},{label:o?"Pages":"页面",icon:k},{label:o?"Activity stream":"动态流",icon:j},{label:o?"Site settings":"站点设置",icon:F}],[{label:o?"My preferences & profile":"偏好与个人资料",icon:w},{label:o?"Documentations":"文档",icon:E},{label:o?"Sign out":"退出登录",icon:N,danger:!0}]];function D({name:x="Tanvir Hasan",email:g="tanvir@hugeicons.com",badge:l=o?"Admin":"管理员",avatarSrc:h="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=150&h=150",sections:d=A,defaultTheme:b="light",applyThemeToBody:p=!0}){const[u,c]=s.useState(!1),[t,a]=s.useState(b),m=s.useRef(null);return s.useEffect(()=>{if(!p)return;const i=r=>document.body.classList.toggle("dark-mode",r);if(t==="dark")i(!0);else if(t==="light")i(!1);else{const r=matchMedia("(prefers-color-scheme: dark)");i(r.matches);const n=()=>i(r.matches);return r.addEventListener("change",n),()=>r.removeEventListener("change",n)}},[t,p]),s.useEffect(()=>{const i=r=>{m.current?.contains(r.target)||c(!1)};return document.addEventListener("click",i),()=>document.removeEventListener("click",i)},[]),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:z}),e.jsxs("div",{ref:m,className:`epm-wrapper${u?" epm-expanded":""}`,children:[e.jsx("div",{className:"epm-content-grid",children:e.jsx("div",{className:"epm-content-inner",children:e.jsxs("div",{className:"epm-content",children:[e.jsx("div",{className:"epm-white-box",children:d.map((i,r)=>e.jsxs("div",{children:[e.jsx("ul",{className:"epm-list",children:i.map((n,v)=>e.jsxs("li",{className:n.danger?"epm-sign-out":"",onClick:y=>{y.stopPropagation(),n.onClick?.()},children:[n.icon,n.label]},v))}),r<d.length-1&&e.jsx("div",{className:"epm-divider"})]},r))}),e.jsxs("div",{className:"epm-theme-switcher",children:[e.jsx("button",{type:"button",className:`epm-theme-btn${t==="light"?" epm-active":""}`,onClick:i=>{i.stopPropagation(),a("light")},"aria-label":o?"Light theme":"浅色主题",children:C}),e.jsx("button",{type:"button",className:`epm-theme-btn${t==="dark"?" epm-active":""}`,onClick:i=>{i.stopPropagation(),a("dark")},"aria-label":o?"Dark theme":"深色主题",children:B}),e.jsx("button",{type:"button",className:`epm-theme-btn${t==="system"?" epm-active":""}`,onClick:i=>{i.stopPropagation(),a("system")},"aria-label":o?"System theme":"跟随系统",children:M})]})]})})}),e.jsxs("div",{className:"epm-profile-trigger",onClick:()=>c(i=>!i),children:[e.jsx("img",{src:h,alt:"",className:"epm-avatar"}),e.jsxs("div",{className:"epm-profile-info",children:[e.jsxs("div",{className:"epm-name-row",children:[e.jsx("span",{className:"epm-name",children:x}),l&&e.jsx("span",{className:"epm-badge",children:l})]}),e.jsx("span",{className:"epm-email",children:g})]})]})]})]})}const z=`
.epm-wrapper {
  background: #F6F5F0;
  border-radius: 16px;
  border: 1px solid rgba(0,0,0,0.05);
  width: 320px;
  max-width: calc(100vw - 32px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #333333;
}

.epm-content-grid {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.epm-wrapper.epm-expanded .epm-content-grid { grid-template-rows: 1fr; }

.epm-content-inner {
  overflow: hidden;
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.epm-wrapper.epm-expanded .epm-content-inner {
  opacity: 1;
  transform: translateY(0);
}

.epm-content { display: flex; flex-direction: column; }

.epm-white-box {
  background: #FFFFFF;
  border-radius: 12px;
  margin: 4px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.epm-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.epm-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  transition: background 0.2s, color 0.2s;
}
.epm-list li:hover { background: #F3F4F6; color: #111827; }
.epm-list li svg {
  width: 18px;
  height: 18px;
  stroke: #9CA3AF;
  fill: none;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex-shrink: 0;
  transition: stroke 0.2s;
}
.epm-list li:hover svg { stroke: #4B5563; }

.epm-divider {
  height: 1px;
  background: #F3F4F6;
  margin: 0 4px;
}

.epm-list li.epm-sign-out { color: #DC2626; }
.epm-list li.epm-sign-out svg { stroke: #DC2626; }
.epm-list li.epm-sign-out:hover { background: #FEF2F2; color: #B91C1C; }
.epm-list li.epm-sign-out:hover svg { stroke: #B91C1C; }

.epm-theme-switcher {
  display: flex;
  background: rgba(0,0,0,0.04);
  padding: 4px;
  border-radius: 12px;
  margin: 0 4px 4px 4px;
}
.epm-theme-btn {
  flex: 1;
  border: none;
  background: transparent;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9CA3AF;
  transition: all 0.2s;
}
.epm-theme-btn svg {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.epm-theme-btn.epm-active {
  background: #FFFFFF;
  color: #111827;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
}

.epm-profile-trigger {
  background: transparent;
  padding: 12px 16px 16px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: background 0.2s;
}
.epm-profile-trigger:hover { background: rgba(0,0,0,0.02); }

.epm-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #FFFFFF;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  flex-shrink: 0;
}

.epm-profile-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.epm-name-row { display: flex; align-items: center; gap: 8px; }
.epm-name { font-size: 15px; font-weight: 600; color: #111827; }
.epm-badge {
  font-size: 11px;
  font-weight: 500;
  color: #6B7280;
  border: 1px solid #E5E7EB;
  background: rgba(255,255,255,0.5);
  padding: 2px 6px;
  border-radius: 12px;
}
.epm-email {
  font-size: 13px;
  font-weight: 400;
  color: #9CA3AF;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Dark theme — driven by body.dark-mode */
body.dark-mode .epm-wrapper {
  background: #1A1A1A;
  border-color: rgba(255,255,255,0.1);
}
body.dark-mode .epm-white-box { background: #262626; }
body.dark-mode .epm-list li { color: #D1D5DB; }
body.dark-mode .epm-list li:hover { background: #333333; color: #FFFFFF; }
body.dark-mode .epm-list li svg { stroke: #9CA3AF; }
body.dark-mode .epm-list li:hover svg { stroke: #E5E7EB; }
body.dark-mode .epm-divider { background: #333333; }
body.dark-mode .epm-theme-switcher { background: rgba(255,255,255,0.05); }
body.dark-mode .epm-theme-btn.epm-active { background: #333333; color: #FFFFFF; }
body.dark-mode .epm-profile-trigger:hover { background: rgba(255,255,255,0.05); }
body.dark-mode .epm-name { color: #FFFFFF; }
body.dark-mode .epm-badge {
  border-color: #404040;
  background: rgba(255,255,255,0.1);
  color: #D1D5DB;
}
body.dark-mode .epm-list li.epm-sign-out { color: #EF4444; }
body.dark-mode .epm-list li.epm-sign-out svg { stroke: #EF4444; }
body.dark-mode .epm-list li.epm-sign-out:hover { background: rgba(239,68,68,0.1); color: #F87171; }
body.dark-mode .epm-list li.epm-sign-out:hover svg { stroke: #F87171; }
body { transition: background-color 0.3s ease; }
body.dark-mode { background-color: #000000; }

@media (prefers-reduced-motion: reduce) {
  .epm-wrapper, .epm-content-grid, .epm-content-inner {
    transition: none !important;
  }
  .epm-content-inner { transform: none !important; }
}
`;function L(){return e.jsx("div",{className:"stage",children:e.jsx(D,{items:[{id:"1",title:o?"Quick Start":"快速上手",label:o?"Overview":"概览",value:"1",content:o?"Interactive content preview.":"第一段交互内容预览。",description:o?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:o?"Xia Lin":"林夏"},{id:"2",title:o?"Motion Craft":"动效细节",label:o?"Motion":"动效",value:"2",content:o?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:o?"Built around natural physics.":"遵循物理运动节奏。",name:o?"Ning Zhou":"周宁"},{id:"3",title:o?"Open Source":"开源可追溯",label:o?"Source code":"源码",value:"3",content:o?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:o?"Copy directly into your project.":"一键复制到项目中。",name:o?"He":"阿禾"}],label:o?"Interactive Demo":"交互示例"})})}export{L as default};
