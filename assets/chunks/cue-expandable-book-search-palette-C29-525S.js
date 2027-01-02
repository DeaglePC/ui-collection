import{r as o,j as t}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";const f=[e?"Art":"艺术",e?"Biography":"传记",e?"Business":"商业",e?"Children's":"童书",e?"Christian":"基督教",e?"Classics":"经典",e?"Comics":"漫画",e?"Cookbooks":"烹饪",e?"Ebooks":"电子书",e?"Fantasy":"奇幻",e?"Fiction":"小说",e?"Graphic Novels":"图像小说",e?"Historical Fiction":"历史小说",e?"History":"历史",e?"Horror":"恐怖",e?"Memoir":"回忆录",e?"Music":"音乐",e?"Mystery":"悬疑",e?"Nonfiction":"非虚构",e?"Poetry":"诗歌",e?"Psychology":"心理学",e?"Romance":"爱情",e?"Science":"科学",e?"Science Fiction":"科幻小说",e?"Self Help":"个人成长",e?"Sports":"体育",e?"Thriller":"惊悚",e?"Travel":"旅行",e?"Young Adult":"青少年读物",e?"More genres":"更多类型"];function g({title:d=e?"Search and browse books":"搜索和浏览图书",placeholder:u=e?"Title / Author / ISBN":"书名 / 作者 / ISBN",genres:a=f,onSelect:x}){const[b,i]=o.useState(!1),[s,c]=o.useState(""),n=o.useRef(null),m=o.useRef(null),l=o.useMemo(()=>{if(!s)return a;const r=s.toLowerCase();return a.filter(p=>p.toLowerCase().includes(r))},[s,a]);o.useEffect(()=>{const r=p=>{n.current&&!n.current.contains(p.target)&&i(!1)};return document.addEventListener("click",r),()=>document.removeEventListener("click",r)},[]);function h(r){x?.(r),i(!1),c("")}return t.jsxs(t.Fragment,{children:[t.jsx("style",{children:w}),t.jsxs("div",{ref:n,className:`bsp-wrapper ${b?"expanded":""}`,children:[t.jsx("h2",{className:"bsp-title",children:d}),t.jsxs("div",{className:"bsp-search",children:[t.jsx("input",{ref:m,type:"text",placeholder:u,value:s,onChange:r=>c(r.target.value),onFocus:()=>i(!0)}),t.jsx("svg",{fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:t.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"})})]}),t.jsx("div",{className:"bsp-modal-wrap",children:t.jsx("div",{className:"bsp-modal",children:t.jsx("div",{className:"bsp-content",children:l.length>0?t.jsx("div",{className:"bsp-grid",children:l.map(r=>t.jsx("a",{className:"bsp-link",onClick:()=>h(r),children:r},r))}):t.jsx("div",{className:"bsp-empty",children:e?"No genres found matching your search.":"没有找到符合搜索条件的类型。"})})})})]})]})}const w=`
.bsp-wrapper {
  width: 700px; max-width: 100%;
  display: flex; flex-direction: column; gap: 12px;
  font-family: 'Inter', system-ui, sans-serif;
  color: #1a1a1a;
  animation: bsp-popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes bsp-popIn {
  from { transform: scale(0.95); opacity: 0; }
  to   { transform: scale(1); opacity: 1; }
}

.bsp-title {
  font-size: 18px; font-weight: 500;
  margin: 0 0 4px 4px;
  letter-spacing: -0.2px;
}

.bsp-search {
  background: #fff; border-radius: 12px;
  padding: 16px 20px; display: flex; align-items: center; gap: 12px;
  border: 1px solid transparent;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}
.bsp-search:focus-within {
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
  border-color: #e0e0e0;
}
.bsp-search input {
  border: none; outline: none;
  font-size: 15px; font-family: inherit;
  flex: 1; color: #1a1a1a; background: transparent;
}
.bsp-search input::placeholder { color: #a0a0a0; }
.bsp-search svg { color: #a0a0a0; width: 20px; height: 20px; flex-shrink: 0; }

.bsp-modal-wrap {
  display: grid; grid-template-rows: 0fr;
  opacity: 0; pointer-events: none;
  transform: translateY(-10px);
  transition: grid-template-rows 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.4s ease,
              transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.bsp-wrapper.expanded .bsp-modal-wrap {
  grid-template-rows: 1fr; opacity: 1; pointer-events: auto; transform: translateY(0);
}
.bsp-modal {
  background: #fff; border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);
  overflow: hidden;
  display: flex; flex-direction: column;
  min-height: 0;
}
.bsp-content {
  padding: 24px; max-height: 400px; overflow-y: auto;
}
.bsp-content::-webkit-scrollbar { width: 6px; }
.bsp-content::-webkit-scrollbar-track { background: transparent; }
.bsp-content::-webkit-scrollbar-thumb { background: #ddd; border-radius: 10px; }

.bsp-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 12px 16px;
}
.bsp-link {
  font-size: 13px; color: #00635d;
  text-decoration: none; cursor: pointer;
  padding: 4px 0; display: block;
  transition: color 0.2s;
}
.bsp-link:hover { color: #004d48; text-decoration: underline; }

.bsp-empty {
  text-align: center; padding: 20px;
  color: #888888; font-size: 14px;
}

@media (max-width: 700px) {
  .bsp-wrapper { width: calc(100% - 32px); }
  .bsp-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 500px) {
  .bsp-grid { grid-template-columns: repeat(2, 1fr); }
  .bsp-title { font-size: 16px; }
  .bsp-search { padding: 14px 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .bsp-wrapper { animation: none; }
  .bsp-modal-wrap { transition: opacity 0.2s ease !important; }
}
`;function k(){return t.jsx("div",{className:"stage",children:t.jsx(g,{items:[{id:"1",title:e?"Quick Start":"快速上手",label:e?"Overview":"概览",value:"1",content:e?"Interactive content preview.":"第一段交互内容预览。",description:e?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:e?"Xia Lin":"林夏"},{id:"2",title:e?"Motion Craft":"动效细节",label:e?"Motion":"动效",value:"2",content:e?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:e?"Built around natural physics.":"遵循物理运动节奏。",name:e?"Ning Zhou":"周宁"},{id:"3",title:e?"Open Source":"开源可追溯",label:e?"Source code":"源码",value:"3",content:e?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:e?"Copy directly into your project.":"一键复制到项目中。",name:e?"He":"阿禾"}]})})}export{k as default};
