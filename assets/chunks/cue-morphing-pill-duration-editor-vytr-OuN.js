import{r,j as e}from"./client-C42KW-Vk.js";import{s as t}from"./stage-i18n-CrbE8SK_.js";function f({defaultHours:p=2,defaultMinutes:u=30,onChange:g}){const[n,x]=r.useState(!1),[o,m]=r.useState(String(p)),[s,h]=r.useState(String(u)),a=r.useRef(null),d=r.useRef(null);r.useEffect(()=>{if(n){const i=setTimeout(()=>{a.current?.focus(),a.current?.select()},300);return()=>clearTimeout(i)}else a.current?.blur(),d.current?.blur(),g?.(Number(o)||0,Number(s)||0)},[n]);const l=i=>i.replace(/[^0-9]/g,"").slice(0,2),c=i=>i.length>1?26:14;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:b}),e.jsxs("div",{className:`tde-container${n?" editing":""}`,children:[e.jsx("div",{className:"tde-pill tde-part-1",children:e.jsxs("div",{className:"tde-value-wrapper",children:[e.jsx("input",{ref:a,type:"text",inputMode:"numeric",value:o,style:{width:n?32:c(o)},onChange:i=>m(l(i.target.value))}),e.jsx("span",{className:"tde-label",children:t?"Hr.":"小时"})]})}),e.jsx("div",{className:"tde-pill tde-part-2",children:e.jsxs("div",{className:"tde-value-wrapper",children:[e.jsx("input",{ref:d,type:"text",inputMode:"numeric",value:s,style:{width:n?32:c(s)},onChange:i=>h(l(i.target.value))}),e.jsx("span",{className:"tde-label",children:t?"Min.":"分钟"})]})}),e.jsxs("button",{type:"button",className:"tde-pill tde-part-3",onClick:()=>x(i=>!i),"aria-label":n?t?"Save duration":"保存时长":t?"Edit duration":"编辑时长",children:[e.jsx("svg",{className:"tde-icon tde-icon-pencil",viewBox:"0 0 24 24",children:e.jsx("path",{d:"M20.71 7.04c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.37-.39-1.02-.39-1.41 0l-1.84 1.83 3.75 3.75M3 17.25V21h3.75L17.81 9.93l-3.75-3.75L3 17.25z"})}),e.jsx("svg",{className:"tde-icon tde-icon-check",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})})]})]})]})}const b=`
.tde-container {
  display: inline-flex;
  gap: 0;
  transition: gap 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
.tde-pill {
  background-color: #F4F5F8;
  height: 60px;
  display: flex;
  align-items: center;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  box-sizing: border-box;
  border: none;
}
.tde-part-1 { border-radius: 16px 0 0 16px; padding: 0 6px 0 24px; }
.tde-part-2 { border-radius: 0; padding: 0 12px 0 6px; }
.tde-part-3 {
  border-radius: 0 16px 16px 0;
  padding: 0 24px 0 12px;
  cursor: pointer;
  position: relative;
  width: 60px;
  justify-content: center;
}

.tde-container.editing { gap: 12px; }
.tde-container.editing .tde-pill { border-radius: 16px; }
.tde-container.editing .tde-part-1 { padding: 0 24px; }
.tde-container.editing .tde-part-2 { padding: 0 24px; }
.tde-container.editing .tde-part-3 { padding: 0; width: 60px; }

.tde-value-wrapper {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.tde-container input {
  width: 14px;
  font-size: 22px;
  font-weight: 700;
  color: #000;
  background: transparent;
  border: none;
  outline: none;
  padding: 0;
  margin: 0;
  font-family: inherit;
  text-align: right;
  pointer-events: none;
  transition: width 0.3s ease;
}
.tde-container.editing input {
  pointer-events: auto;
  text-align: center;
}
.tde-container.editing input:focus { color: #2563EB; }
.tde-container input::selection { background: rgba(37, 99, 235, 0.2); }

.tde-label {
  font-size: 22px;
  font-weight: 500;
  color: #A0A4AB;
}

.tde-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.tde-icon-pencil {
  color: #717680;
  fill: currentColor;
  transform: translate(calc(-50% - 4px), -50%);
  opacity: 1;
}
.tde-container.editing .tde-icon-pencil {
  transform: translate(-50%, 150%);
  opacity: 0;
}
.tde-icon-check {
  color: #000;
  stroke-width: 3;
  transform: translate(-50%, -150%);
  opacity: 0;
}
.tde-container.editing .tde-icon-check {
  transform: translate(-50%, -50%);
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .tde-container, .tde-pill, .tde-icon, .tde-container input {
    transition: none !important;
  }
}
`;function j(){return e.jsx("div",{className:"stage",children:e.jsx(f,{items:[{id:"1",title:t?"Quick Start":"快速上手",label:t?"Overview":"概览",value:"1",content:t?"Interactive content preview.":"第一段交互内容预览。",description:t?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:t?"Xia Lin":"林夏"},{id:"2",title:t?"Motion Craft":"动效细节",label:t?"Motion":"动效",value:"2",content:t?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:t?"Built around natural physics.":"遵循物理运动节奏。",name:t?"Ning Zhou":"周宁"},{id:"3",title:t?"Open Source":"开源可追溯",label:t?"Source code":"源码",value:"3",content:t?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:t?"Copy directly into your project.":"一键复制到项目中。",name:t?"He":"阿禾"}]})})}export{j as default};
