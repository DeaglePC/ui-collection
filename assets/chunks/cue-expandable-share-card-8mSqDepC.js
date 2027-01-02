import{r as c,j as e}from"./client-C42KW-Vk.js";import{s as o}from"./stage-i18n-CrbE8SK_.js";const u="acme.com/enterprise/note/453",L=i=>i.includes("@")?i.split("@")[0].split(/[._-]/).map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(" "):i.charAt(0).toUpperCase()+i.slice(1),m=i=>{const l=i.toLowerCase();if(l==="chloe"||l==="chloe@acme.com")return{id:Date.now()+Math.random(),email:"chloe@acme.com",name:"Chloe",avatar:"https://i.pravatar.cc/150?u=chloe"};const s=L(i);return{id:Date.now()+Math.random(),email:i,name:s,avatar:`https://ui-avatars.com/api/?name=${encodeURIComponent(s)}&background=e0f2fe&color=0369a1&rounded=true&size=40`}};function S(){const[i,l]=c.useState(!0),[s,p]=c.useState([]),[x,f]=c.useState([]),[g,h]=c.useState(!1),n=c.useRef(null),d=c.useRef(null);c.useEffect(()=>()=>{d.current&&clearTimeout(d.current)},[]);const v=()=>{const r=!i;l(r),r||setTimeout(()=>n.current?.focus(),0)},b=async()=>{try{await navigator.clipboard.writeText(u),h(!0),d.current&&clearTimeout(d.current),d.current=setTimeout(()=>h(!1),2e3)}catch{}},k=r=>p(t=>[...t,m(r)]),w=r=>p(t=>t.filter(a=>a.id!==r)),y=r=>{if(r.key==="Enter"||r.key===","){r.preventDefault();const t=n.current?.value.trim()??"";t&&(k(t),n.current&&(n.current.value=""))}else r.key==="Backspace"&&n.current?.value===""&&p(t=>t.slice(0,-1))},j=()=>{const r=n.current?.value.trim()??"";let t=s;if(r){const a=m(r);t=[...t,a],n.current&&(n.current.value="")}t.length>0&&(f(a=>[...a,...t]),p([]))},N=r=>f(t=>t.filter(a=>a.id!==r)),C=!i,z=x.length>0;return e.jsxs("div",{className:"sc-root",children:[e.jsx("style",{children:T}),e.jsxs("div",{className:"share-card",children:[e.jsx("div",{className:"card-title",children:o?"Share":"分享"}),e.jsxs("div",{className:"access-pill",children:[e.jsx("div",{className:"icon-box",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("line",{x1:"2",y1:"12",x2:"22",y2:"12"}),e.jsx("path",{d:"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"})]})}),e.jsxs("div",{className:"pill-content",children:[e.jsx("div",{className:"pill-title",children:o?"Anyone":"任何人"}),e.jsx("div",{className:"pill-subtitle",children:o?"Everyone with link can access":"拥有链接的任何人都能访问"})]}),e.jsx("div",{className:`toggle ${i?"active":"inactive"}`,onClick:v,children:e.jsx("div",{className:"thumb"})})]}),e.jsxs("div",{className:"link-row",children:[e.jsx("div",{className:"link-text",children:u}),e.jsx("div",{className:"copy-btn",onClick:b,title:o?"Copy link":"复制链接",children:g?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"#10b981",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})}):e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2",ry:"2"}),e.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]})})]}),e.jsx("div",{className:`invite-wrapper${C?" expanded":""}`,children:e.jsxs("div",{className:"invite-inner",children:[e.jsx("div",{className:"invite-title",children:o?"Invite":"邀请"}),e.jsxs("div",{className:"invite-input-container",children:[e.jsx("div",{className:"input-icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}),e.jsx("circle",{cx:"8.5",cy:"7",r:"4"}),e.jsx("line",{x1:"20",y1:"8",x2:"20",y2:"14"}),e.jsx("line",{x1:"23",y1:"11",x2:"17",y2:"11"})]})}),e.jsx("div",{className:"tokens-wrapper",children:s.map(r=>e.jsxs("div",{className:"user-token",children:[e.jsx("img",{src:r.avatar,alt:r.name}),e.jsx("span",{children:r.name}),e.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>w(r.id),children:[e.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),e.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})]},r.id))}),e.jsx("input",{ref:n,type:"text",className:"invite-input",placeholder:s.length>0?"":o?"Enter email to share":"输入邮箱进行分享",autoComplete:"off",onKeyDown:y}),e.jsxs("button",{className:"invite-btn",onClick:j,children:[e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"})}),o?"Invite":"邀请"]})]}),e.jsx("div",{className:`shared-users-wrapper${z?" expanded":""}`,children:e.jsx("div",{className:"shared-users-inner",children:e.jsx("div",{className:"shared-users-list",children:x.map((r,t)=>e.jsxs("div",{className:"shared-user-card",style:{animationDelay:`${t*.05}s`},children:[e.jsx("img",{src:r.avatar,alt:r.name}),e.jsxs("div",{className:"shared-user-info",children:[e.jsx("div",{className:"shared-user-name",children:r.name}),e.jsx("div",{className:"shared-user-email",children:r.email})]}),e.jsx("div",{className:"remove-btn",onClick:()=>N(r.id),children:o?"Remove":"移除"})]},r.id))})})})]})})]})]})}const T=`
  .sc-root {
    background-color: #fafafa;
    font-family: 'Inter', sans-serif;
    display: flex; justify-content: center; align-items: center;
    min-height: 100vh; margin: 0;
  }
  .sc-root .share-card {
    width: 400px; background: #ffffff;
    border-radius: 16px; padding: 24px;
    box-shadow: 0 12px 32px rgba(0,0,0,0.05), 0 2px 8px rgba(0,0,0,0.02);
    border: 1px solid rgba(0,0,0,0.04); box-sizing: border-box;
    will-change: transform;
  }
  .sc-root .card-title { font-size: 18px; font-weight: 700; color: #111827; margin-bottom: 16px; letter-spacing: -0.2px; }

  .sc-root .access-pill {
    display: flex; align-items: center;
    background-color: #f4f4f7;
    border-radius: 14px; padding: 8px 12px 8px 8px;
    margin-bottom: 12px;
    transition: background-color 0.3s ease;
  }
  .sc-root .icon-box {
    width: 40px; height: 40px; background-color: #ffffff;
    border-radius: 10px;
    display: flex; justify-content: center; align-items: center;
    box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    color: #6b7280; flex-shrink: 0;
  }
  .sc-root .icon-box svg { width: 20px; height: 20px; stroke: currentColor; }
  .sc-root .pill-content { flex: 1; margin-left: 12px; }
  .sc-root .pill-title    { font-size: 14px; font-weight: 600; color: #111827; margin-bottom: 2px; }
  .sc-root .pill-subtitle { font-size: 12px; color: #6b7280; }

  .sc-root .toggle {
    width: 44px; height: 24px; background-color: #111827;
    border-radius: 12px; position: relative; cursor: pointer;
    transition: background-color 0.3s ease; flex-shrink: 0;
  }
  .sc-root .toggle .thumb {
    width: 20px; height: 20px; background-color: #ffffff; border-radius: 50%;
    position: absolute; top: 2px; left: 2px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .sc-root .toggle.active   .thumb { transform: translateX(20px); }
  .sc-root .toggle.inactive         { background-color: #d1d5db; }
  .sc-root .toggle.inactive .thumb { transform: translateX(0); }

  .sc-root .link-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 0 4px;
  }
  .sc-root .link-text {
    font-size: 13px; color: #9ca3af;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .sc-root .copy-btn {
    color: #9ca3af; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    padding: 4px; border-radius: 6px;
    transition: color 0.2s, background-color 0.2s;
  }
  .sc-root .copy-btn:hover { color: #111827; background-color: #f3f4f6; }
  .sc-root .copy-btn svg   { width: 16px; height: 16px; stroke: currentColor; }

  .sc-root .invite-wrapper {
    display: grid; grid-template-rows: 0fr;
    opacity: 0;
    transition: grid-template-rows 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
  }
  .sc-root .invite-wrapper.expanded { grid-template-rows: 1fr; opacity: 1; }
  .sc-root .invite-inner {
    min-height: 0; overflow: visible;
    padding-top: 0;
    transition: padding-top 0.4s ease;
  }
  .sc-root .invite-wrapper.expanded .invite-inner { padding-top: 24px; }

  .sc-root .invite-title { font-size: 14px; font-weight: 600; color: #111827; margin-bottom: 12px; }
  .sc-root .invite-input-container {
    display: flex; align-items: center; flex-wrap: wrap;
    border: 1px solid #e5e7eb; border-radius: 10px;
    padding: 4px; background-color: #ffffff;
    box-shadow: 0 1px 2px rgba(0,0,0,0.02);
    transition: border-color 0.2s;
    min-height: 40px;
  }
  .sc-root .invite-input-container:focus-within { border-color: #d1d5db; }

  .sc-root .input-icon { padding: 0 10px; color: #9ca3af; display: flex; align-items: center; }
  .sc-root .input-icon svg { width: 16px; height: 16px; stroke: currentColor; }

  .sc-root .tokens-wrapper { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }

  .sc-root .user-token {
    display: flex; align-items: center;
    background-color: #ffffff;
    border: 1px solid #e5e7eb; border-radius: 20px;
    padding: 2px 8px 2px 2px;
    animation: sc-tokenPop 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  @keyframes sc-tokenPop {
    0%   { transform: scale(0.9); opacity: 0; }
    100% { transform: scale(1);   opacity: 1; }
  }
  .sc-root .user-token img  { width: 20px; height: 20px; border-radius: 50%; margin-right: 6px; object-fit: cover; }
  .sc-root .user-token span { font-size: 13px; font-weight: 500; color: #111827; margin-right: 4px; }
  .sc-root .user-token svg  { width: 14px; height: 14px; stroke: #9ca3af; cursor: pointer; transition: stroke 0.2s; }
  .sc-root .user-token svg:hover { stroke: #ef4444; }

  .sc-root .invite-input {
    flex: 1; border: none; outline: none;
    font-size: 13px; color: #111827;
    padding: 8px 0 8px 4px;
    background: transparent;
    min-width: 120px;
  }
  .sc-root .invite-input::placeholder { color: #9ca3af; }

  .sc-root .invite-btn {
    background-color: #111827; color: #ffffff;
    border: none; border-radius: 8px;
    padding: 8px 14px;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    display: flex; align-items: center; gap: 6px;
    transition: background-color 0.2s, transform 0.1s;
    margin-left: auto;
  }
  .sc-root .invite-btn:hover  { background-color: #000000; }
  .sc-root .invite-btn:active { transform: scale(0.96); }
  .sc-root .invite-btn svg    { width: 14px; height: 14px; fill: currentColor; }

  .sc-root .shared-users-wrapper {
    display: grid; grid-template-rows: 0fr;
    opacity: 0;
    transition: grid-template-rows 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
  }
  .sc-root .shared-users-wrapper.expanded { grid-template-rows: 1fr; opacity: 1; }
  .sc-root .shared-users-inner {
    min-height: 0; overflow: hidden;
    padding-top: 0;
    transition: padding-top 0.4s ease;
  }
  .sc-root .shared-users-wrapper.expanded .shared-users-inner { padding-top: 16px; }
  .sc-root .shared-users-list { display: flex; flex-direction: column; gap: 8px; }

  .sc-root .shared-user-card {
    display: flex; align-items: center;
    border: 1px solid #e5e7eb; border-radius: 12px;
    padding: 12px; background-color: #ffffff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.02);
    animation: sc-cardDrop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
  }
  @keyframes sc-cardDrop {
    0%   { opacity: 0; transform: translateY(-10px); }
    100% { opacity: 1; transform: translateY(0);     }
  }
  .sc-root .shared-user-card img {
    width: 36px; height: 36px; border-radius: 50%;
    margin-right: 12px;
    border: 2px solid #e0f2fe; object-fit: cover;
  }
  .sc-root .shared-user-info { flex: 1; overflow: hidden; }
  .sc-root .shared-user-name  { font-size: 14px; font-weight: 600; color: #111827; margin-bottom: 2px;
                                white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sc-root .shared-user-email { font-size: 12px; color: #6b7280;
                                white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .sc-root .remove-btn {
    font-size: 13px; font-weight: 500; color: #ef4444;
    cursor: pointer; padding: 6px; border-radius: 6px;
    transition: background-color 0.2s; flex-shrink: 0;
  }
  .sc-root .remove-btn:hover { background-color: #fef2f2; }
`;function I(){return e.jsx("div",{className:"stage",children:e.jsx(S,{items:[{id:"1",title:o?"Quick Start":"快速上手",label:o?"Overview":"概览",value:"1",content:o?"Interactive content preview.":"第一段交互内容预览。",description:o?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:o?"Xia Lin":"林夏"},{id:"2",title:o?"Motion Craft":"动效细节",label:o?"Motion":"动效",value:"2",content:o?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:o?"Built around natural physics.":"遵循物理运动节奏。",name:o?"Ning Zhou":"周宁"},{id:"3",title:o?"Open Source":"开源可追溯",label:o?"Source code":"源码",value:"3",content:o?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:o?"Copy directly into your project.":"一键复制到项目中。",name:o?"He":"阿禾"}],name:"preview_task"})})}export{I as default};
