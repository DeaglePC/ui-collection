import{r as n,j as t}from"./client-C42KW-Vk.js";import{a as R,s as e}from"./stage-i18n-CrbE8SK_.js";const N={monthly:{revenue:326,labelLeft:e?"MAY $3,250":"5 月 3,250 美元",labelRight:e?"JUN $12,392":"6 月 12,392 美元",raw:[{val:2,type:"light"},{val:2,type:"light"},{val:2,type:"light"},{val:3,type:"light"},{val:6,type:"light"},{val:8,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:4,type:"light"},{val:5,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:1,type:"light"},{val:1,type:"light"},{val:2,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:1,type:"light"},{val:3,type:"dark"},{val:4,type:"dark"},{val:5,type:"dark"},{val:7,type:"dark"},{val:13,type:"dark"},{val:9,type:"dark"},{val:7,type:"dark"},{val:8,type:"dark"},{val:6,type:"dark"},{val:5,type:"dark"},{val:4,type:"dark"},{val:4,type:"dark"},{val:3,type:"dark"},{val:2,type:"dark"},{val:2,type:"dark"},{val:1,type:"dark"},{val:2,type:"dark"},{val:1,type:"dark"},{val:4,type:"dark"},{val:2,type:"dark"},{val:3,type:"dark"},{val:4,type:"dark"},{val:5,type:"dark"},{val:4,type:"dark"},{val:3,type:"dark"},{val:4,type:"dark"}]},weekly:{revenue:84,labelLeft:"LAST WK $1,120",labelRight:"THIS WK $2,840",raw:[{val:1,type:"light"},{val:2,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:5,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:4,type:"light"},{val:5,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:2,type:"light"},{val:4,type:"dark"},{val:5,type:"dark"},{val:8,type:"dark"},{val:11,type:"dark"},{val:9,type:"dark"},{val:7,type:"dark"},{val:6,type:"dark"},{val:8,type:"dark"},{val:5,type:"dark"},{val:4,type:"dark"},{val:3,type:"dark"},{val:6,type:"dark"}]},daily:{revenue:12,labelLeft:"YESTERDAY $420",labelRight:"TODAY $680",raw:[{val:1,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:3,type:"light"},{val:4,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:3,type:"dark"},{val:5,type:"dark"},{val:7,type:"dark"},{val:4,type:"dark"},{val:6,type:"dark"},{val:8,type:"dark"},{val:5,type:"dark"},{val:3,type:"dark"},{val:4,type:"dark"}]}},T=["daily","weekly","monthly"],$=p=>1-Math.pow(1-p,4);function L(){const[p,b]=n.useState("monthly"),m=n.useRef(null),x=n.useRef(null),y=n.useRef(null),u=n.useRef(null),f=n.useRef(null),v=n.useRef(0),d=n.useRef(null),w=a=>{d.current&&cancelAnimationFrame(d.current);const o=1200,c=v.current,h=a-c,k=performance.now(),r=g=>{const l=g-k,i=Math.min(l/o,1),s=$(i);v.current=Math.round(c+h*s),y.current&&(y.current.innerText=String(v.current)),i<1?d.current=requestAnimationFrame(r):(v.current=a,y.current&&(y.current.innerText=String(a)))};d.current=requestAnimationFrame(r)};return n.useEffect(()=>{const a=m.current,o=x.current;if(!a||!o)return;const c=N[p];a.innerHTML="",u.current&&(u.current.innerText=c.labelLeft),f.current&&(f.current.innerText=c.labelRight),w(c.revenue);let h=1;return c.raw.map((r,g)=>{let l="";return p==="monthly"&&(l=r.type==="light"?"May":"Jun"),p==="weekly"&&(l=r.type==="light"?"Last Wk":"This Wk"),p==="daily"&&(l=r.type==="light"?"Yest":"Today"),g>0&&c.raw[g-1].type!==r.type&&(h=1),{val:r.val,type:r.type,label:`${l} ${h++}`,amount:`$${(r.val*240+100).toLocaleString(R)}`}}).forEach((r,g)=>{const l=document.createElement("div");l.className="graph-col",l.addEventListener("mouseenter",()=>{const i=l.getBoundingClientRect(),s=a.getBoundingClientRect(),j=i.left-s.left+i.width/2;o.innerHTML=`${r.label} <span class="amount">${r.amount}</span>`,o.style.opacity="1",o.style.left=`${j}px`,o.style.top="-15px"}),l.addEventListener("mouseleave",()=>{o.style.opacity="0"});for(let i=0;i<r.val;i++){const s=document.createElement("div");s.className=`dot ${r.type}`,s.style.animationDelay=`${g*.02+i*.04}s`,l.appendChild(s)}a.appendChild(l)}),()=>{d.current&&cancelAnimationFrame(d.current)}},[p]),t.jsxs("div",{className:"dgc-root",children:[t.jsx("style",{children:`
        .dgc-root {
          display: flex; justify-content: center; align-items: center;
          min-height: 100vh;
          background-color: #e5e5e5;
          margin: 0;
          font-family: 'Inter', sans-serif;
        }
        .dgc-root .graph-card {
          width: 460px;
          background-color: #f9f9f9;
          border-radius: 24px;
          border: 1px solid #eaeaea;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          display: flex; flex-direction: column;
          overflow: hidden; position: relative;
        }
        .dgc-root .card-header {
          display: flex; justify-content: space-between; align-items: flex-start;
          padding: 24px 32px 20px 32px;
        }
        .dgc-root .header-left { display: flex; flex-direction: column; gap: 4px; }
        .dgc-root .label-title {
          font-size: 11px; font-weight: 500; color: #777;
          letter-spacing: 0.5px; text-transform: uppercase;
        }
        .dgc-root .revenue-value {
          font-size: 42px; font-weight: 300; color: #111;
          line-height: 1; letter-spacing: -1px;
          display: flex; align-items: baseline;
        }
        .dgc-root .revenue-value .percent {
          font-size: 24px; font-weight: 300; margin-left: 2px;
        }
        .dgc-root .header-right { display: flex; gap: 16px; padding-top: 4px; }
        .dgc-root .time-tab {
          font-size: 11px; font-weight: 500; color: #aaa;
          letter-spacing: 0.5px; text-transform: uppercase;
          cursor: pointer; transition: color 0.2s;
          background: none; border: none; padding: 0;
          font-family: inherit;
        }
        .dgc-root .time-tab:hover  { color: #666; }
        .dgc-root .time-tab.active { color: #111; }
        .dgc-root .divider { height: 1px; background-color: #eaeaea; width: 100%; }
        .dgc-root .card-body { padding: 32px 32px 24px 32px; position: relative; }
        .dgc-root .graph-container {
          display: flex; align-items: flex-end; gap: 5px;
          height: 120px;
          -webkit-mask-image: linear-gradient(to right, black 85%, transparent 100%);
                  mask-image: linear-gradient(to right, black 85%, transparent 100%);
          position: relative;
        }
        .dgc-root .graph-col {
          display: flex; flex-direction: column-reverse; gap: 5px;
          cursor: crosshair;
          padding: 20px 0 0 0; margin-top: -20px;
          transition: opacity 0.3s ease;
        }
        .dgc-root .graph-container:hover .graph-col { opacity: 0.25; }
        .dgc-root .graph-container .graph-col:hover { opacity: 1; }
        .dgc-root .graph-col:hover .dot             { transform: scale(1.4); }

        .dgc-root .dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background-color: #555;
          opacity: 0;
          animation: dgc-popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .dgc-root .dot.light { background-color: #c4c4c4; }
        .dgc-root .dot.dark  { background-color: #555;    }

        @keyframes dgc-popIn {
          0%   { opacity: 0; transform: translateY(10px) scale(0); }
          100% { opacity: 1; transform: translateY(0)    scale(1); }
        }

        .dgc-root .graph-labels {
          display: flex; justify-content: space-between;
          margin-top: 16px;
          font-size: 12px; font-weight: 500;
          font-family: 'Inter', monospace;
        }
        .dgc-root .label-may { color: #a0a0a0; padding-left: 0px; }
        .dgc-root .label-jun { color: #111; position: absolute; left: 215px; }

        .dgc-root .tooltip {
          position: absolute; top: 0; left: 0;
          background: #111; color: #fff;
          padding: 6px 10px; border-radius: 6px;
          font-size: 11px; font-weight: 500;
          pointer-events: none; opacity: 0;
          transform: translate(-50%, -10px);
          transition: opacity 0.2s, transform 0.1s ease-out;
          z-index: 10; white-space: nowrap;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .dgc-root .tooltip .amount { color: #a0a0a0; margin-left: 4px; }

        @media (prefers-reduced-motion: reduce) {
          .dgc-root .dot { animation: none !important; opacity: 1; transform: none; }
          .dgc-root .graph-col,
          .dgc-root .time-tab,
          .dgc-root .tooltip { transition: none !important; }
        }
      `}),t.jsxs("div",{className:"graph-card",children:[t.jsxs("div",{className:"card-header",children:[t.jsxs("div",{className:"header-left",children:[t.jsx("div",{className:"label-title",children:e?"Revenue":"收入"}),t.jsxs("div",{className:"revenue-value",children:["+",t.jsx("span",{ref:y,children:"0"}),t.jsx("span",{className:"percent",children:"%"})]})]}),t.jsx("div",{className:"header-right",children:T.map(a=>t.jsx("button",{type:"button",className:`time-tab${p===a?" active":""}`,"data-tab":a,onClick:()=>b(a),children:e?a.charAt(0).toUpperCase()+a.slice(1):(o=>({Daily:"按日",Weekly:"按周",Monthly:"按月"})[o]??o)(a.charAt(0).toUpperCase()+a.slice(1))},a))})]}),t.jsx("div",{className:"divider"}),t.jsxs("div",{className:"card-body",children:[t.jsx("div",{ref:x,className:"tooltip"}),t.jsx("div",{ref:m,className:"graph-container"}),t.jsxs("div",{className:"graph-labels",children:[t.jsx("div",{ref:u,className:"label-may",children:e?"MAY $3,250":"5 月 3,250 美元"}),t.jsx("div",{ref:f,className:"label-jun",children:e?"JUN $12,392":"6 月 12,392 美元"})]})]})]})]})}function C(){return t.jsx("div",{className:"stage",children:t.jsx(L,{items:[{id:"1",title:e?"Quick Start":"快速上手",label:e?"Overview":"概览",value:"1",content:e?"Interactive content preview.":"第一段交互内容预览。",description:e?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:e?"Xia Lin":"林夏"},{id:"2",title:e?"Motion Craft":"动效细节",label:e?"Motion":"动效",value:"2",content:e?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:e?"Built around natural physics.":"遵循物理运动节奏。",name:e?"Ning Zhou":"周宁"},{id:"3",title:e?"Open Source":"开源可追溯",label:e?"Source code":"源码",value:"3",content:e?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:e?"Copy directly into your project.":"一键复制到项目中。",name:e?"He":"阿禾"}],target:2048,label:e?"Interactive Demo":"交互示例"})})}export{C as default};
