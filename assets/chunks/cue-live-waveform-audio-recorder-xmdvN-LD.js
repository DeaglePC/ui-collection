import{r,j as t}from"./client-C42KW-Vk.js";import{s as l}from"./stage-i18n-CrbE8SK_.js";const E=20,Q=54,v={record:'<svg viewBox="0 0 24 24" class="icon-record"><circle cx="12" cy="12" r="8" /></svg>',pause:'<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 5l11 7-11 7z" /></svg>'},te=a=>a==="IDLE"?l?"Ready to record":"录制就绪":a==="RECORDING"?"Recording...":a==="PAUSED"?"Paused":a==="PLAYING"?"Playing audio...":"New Audio from you",q=a=>{const b=Math.floor(a/60).toString().padStart(2,"0"),U=(a%60).toString().padStart(2,"0");return`${b}:${U}`};function ne(){const[a,b]=r.useState("IDLE"),[U,z]=r.useState(0),G=r.useRef(null),X=r.useRef(null),w=r.useRef(null),d=r.useRef(null),R=r.useRef(null),c=r.useRef(null),S=r.useRef(null),D=r.useRef(null),L=r.useRef(null),F=r.useRef(null),x=r.useRef(null),h=r.useRef(null),B=r.useRef([]),P=r.useRef("IDLE"),I=r.useRef(new Array(E).fill(2)),N=r.useRef(new Array(E).fill({text:"",mark:!1})),O=r.useRef([]),j=r.useRef(0),$=r.useRef(0),T=r.useRef(!1),A=r.useRef(null),g=r.useRef(null),k=r.useRef([]),C=r.useRef([]),M=r.useRef([]),H=r.useRef([]);P.current=a,r.useEffect(()=>{const n=w.current;if(n){k.current=[],C.current=[],M.current=[];for(let o=0;o<E;o++){const s=document.createElement("div");s.className="bar-wrapper";const e=document.createElement("span");e.className="tick-label";const i=document.createElement("div");i.className="tick-mark",i.style.opacity="0";const u=document.createElement("div");u.className="bar",o<E-10&&u.classList.add("dim"),s.append(e,i,u),n.appendChild(s),k.current.push(u),C.current.push(e),M.current.push(i)}return x.current=new Audio,x.current.onended=()=>{b("STOPPED"),c.current&&(c.current.innerHTML=v.play),d.current&&(d.current.style.left="0%"),Y(0)},()=>{A.current&&cancelAnimationFrame(A.current),g.current&&clearInterval(g.current),D.current&&D.current.close().catch(()=>{}),h.current&&URL.revokeObjectURL(h.current)}}},[]),r.useEffect(()=>{const n=o=>{A.current=requestAnimationFrame(n);const s=P.current;if(s==="RECORDING"&&L.current){if(o-$.current>50){const e=new Uint8Array(L.current.frequencyBinCount);L.current.getByteFrequencyData(e);let i=0;for(let y=0;y<e.length;y++)i+=e[y];const u=i/e.length;let p=Math.max(2,u/64*60);p>60&&(p=60),I.current.shift(),I.current.push(p),O.current.push(p),j.current++;let f="",m=!1;j.current%20===0?(f=q(j.current/20),m=!0):j.current%10===0&&(m=!0),N.current.shift(),N.current.push({text:f,mark:m}),$.current=o}for(let e=0;e<E;e++)k.current[e]&&(k.current[e].style.height=`${I.current[e]}px`),C.current[e]&&(C.current[e].innerText=N.current[e].text),M.current[e]&&(M.current[e].style.opacity=N.current[e].mark?"1":"0")}else if(s==="PLAYING"&&!T.current){const e=x.current;if(e&&e.duration){const i=e.currentTime/e.duration;d.current&&(d.current.style.left=`${i*100}%`),Y(i)}}else if(s==="IDLE"){for(let e=0;e<E;e++)k.current[e]&&(k.current[e].style.height="2px"),I.current[e]=2,C.current[e]&&(C.current[e].innerText=""),M.current[e]&&(M.current[e].style.opacity="0");N.current.fill({text:"",mark:!1})}};return A.current=requestAnimationFrame(n),()=>{A.current&&cancelAnimationFrame(A.current)}},[]),r.useEffect(()=>{const n=X.current;if(!n)return;const o=u=>{const p=n.getBoundingClientRect();let f=u.clientX-p.left;f=Math.max(0,Math.min(f,p.width));const m=f/p.width;d.current&&(d.current.style.left=`${m*100}%`),Y(m);const y=x.current;y&&y.duration&&(y.currentTime=m*y.duration)},s=u=>{P.current!=="STOPPED"&&P.current!=="PLAYING"||(T.current=!0,o(u))},e=u=>{T.current&&o(u)},i=()=>{T.current&&(T.current=!1,P.current==="PLAYING"&&x.current?.play())};return n.addEventListener("pointerdown",s),document.addEventListener("pointermove",e),document.addEventListener("pointerup",i),()=>{n.removeEventListener("pointerdown",s),document.removeEventListener("pointermove",e),document.removeEventListener("pointerup",i)}},[]);const V=async()=>{if(F.current)return;const n=await navigator.mediaDevices.getUserMedia({audio:!0}),o=window.AudioContext||window.webkitAudioContext;D.current=new o,L.current=D.current.createAnalyser(),L.current.fftSize=256,D.current.createMediaStreamSource(n).connect(L.current);const e=new MediaRecorder(n);e.ondataavailable=i=>B.current.push(i.data),e.onstop=()=>{const i=new Blob(B.current,{type:"audio/mp3"});h.current&&URL.revokeObjectURL(h.current),h.current=URL.createObjectURL(i),x.current&&(x.current.src=h.current),B.current=[]},F.current=e},Y=n=>{const o=H.current,s=Math.floor(n*o.length);for(let e=0;e<o.length;e++)e<=s?o[e].classList.remove("dim"):o[e].classList.add("dim")},W=()=>{const n=w.current;if(!n)return;n.innerHTML="",H.current=[];const o=Math.max(1,O.current.length/Q);for(let s=0;s<Q;s++){const e=Math.floor(s*o),i=O.current[e]||2,u=document.createElement("div");u.className="bar-wrapper";const p=document.createElement("span");p.className="tick-label";const f=document.createElement("div");f.className="tick-mark",f.style.opacity="0",e>0&&e%20===0?(p.innerText=q(e/20),f.style.opacity="1"):e>0&&e%10===0&&(f.style.opacity="1");const m=document.createElement("div");m.className="bar dim",m.style.height=`${i}px`,u.append(p,f,m),n.appendChild(u),H.current.push(m)}},_=()=>{const n=w.current;if(n){n.innerHTML="";for(let o=0;o<E;o++)n.appendChild(k.current[o].parentElement)}},Z=()=>{g.current&&clearInterval(g.current),g.current=setInterval(()=>z(n=>n+1),1e3)},K=()=>{g.current&&(clearInterval(g.current),g.current=null)},J=async()=>{a==="IDLE"?(await V(),G.current?.classList.add("expanded"),B.current=[],O.current=[],j.current=0,N.current.fill({text:"",mark:!1}),F.current?.start(),b("RECORDING"),z(0),w.current?.classList.remove("playback-mode"),_(),R.current&&(R.current.style.display="block"),d.current&&(d.current.style.left="50%"),c.current&&(c.current.innerHTML=v.pause),S.current?.classList.add("active"),Z()):a==="RECORDING"?(F.current?.pause(),K(),b("PAUSED"),c.current&&(c.current.innerHTML=v.record),S.current?.classList.remove("active")):a==="PAUSED"?(F.current?.resume(),b("RECORDING"),c.current&&(c.current.innerHTML=v.pause),S.current?.classList.add("active"),Z()):a==="STOPPED"?(x.current?.play(),b("PLAYING"),c.current&&(c.current.innerHTML=v.pause)):a==="PLAYING"&&(x.current?.pause(),b("STOPPED"),c.current&&(c.current.innerHTML=v.play))},ee=()=>{a!=="RECORDING"&&a!=="PAUSED"||(F.current?.stop(),K(),b("STOPPED"),c.current&&(c.current.innerHTML=v.play),S.current?.classList.remove("active"),w.current?.classList.add("playback-mode"),R.current&&(R.current.style.display="none"),d.current&&(d.current.style.left="0%"),W())},re=()=>{a==="STOPPED"&&(h.current&&URL.revokeObjectURL(h.current),h.current=null,b("IDLE"),z(0),c.current&&(c.current.innerHTML=v.record),w.current?.classList.remove("playback-mode"),_(),R.current&&(R.current.style.display="block"),d.current&&(d.current.style.left="50%"),I.current.fill(2),j.current=0,G.current?.classList.remove("expanded"))};return t.jsxs("div",{className:"ar-body",children:[t.jsx("style",{children:oe}),t.jsxs("div",{ref:G,className:"recorder-widget",children:[t.jsxs("div",{className:"recorder-screen",children:[t.jsxs("div",{ref:X,className:"waveform-container",children:[t.jsx("div",{ref:w,className:"waveform-bars"}),t.jsx("div",{ref:d,className:"scrubber"}),t.jsx("div",{ref:R,className:"waveform-dotted-line"})]}),t.jsx("div",{className:"time-display",children:q(U)}),t.jsxs("div",{className:"meta-info",children:[t.jsx("span",{className:"meta-text",children:te(a)}),t.jsx("div",{className:"meta-avatar"})]})]}),t.jsxs("div",{className:"recorder-controls",children:[t.jsx("button",{className:"control-btn btn-side",onClick:ee,disabled:a!=="RECORDING"&&a!=="PAUSED",children:t.jsx("div",{className:"stop-square"})}),t.jsxs("button",{className:"control-btn btn-main",onClick:J,children:[t.jsx("div",{ref:c,className:"play-pause-icon",children:t.jsxs("svg",{viewBox:"0 0 24 24",width:"20",height:"20",fill:"#FFFFFF",children:[t.jsx("path",{d:"M4 4 L 13 12 L 4 20 Z"}),t.jsx("rect",{x:"15",y:"5",width:"3",height:"14",rx:"1"}),t.jsx("rect",{x:"20",y:"5",width:"3",height:"14",rx:"1"})]})}),t.jsx("div",{ref:S,className:"recording-dot"})]}),t.jsx("button",{className:"control-btn btn-side",onClick:re,disabled:a!=="STOPPED",children:t.jsx("svg",{viewBox:"0 0 24 24",children:t.jsx("path",{d:"M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"})})})]})]})]})}const oe=`
  .ar-body {
    margin: 0; padding: 0;
    display: flex; justify-content: center; align-items: flex-end;
    padding-bottom: 80px; box-sizing: border-box;
    min-height: 100vh;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
  }
  .ar-body .recorder-widget {
    width: 300px; background: #1C1C1E;
    border-radius: 5px; padding: 12px; box-sizing: border-box;
    box-shadow: 0 30px 60px rgba(0,0,0,0.4), 0 10px 20px rgba(0,0,0,0.2);
    display: flex; flex-direction: column;
    transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .ar-body .recorder-widget.expanded { border-radius: 5px; padding: 12px 12px 20px 12px; }
  .ar-body .recorder-screen {
    background: linear-gradient(180deg, #0A0A0C 0%, #1C1C1E 100%);
    border-radius: 20px; height: 0; margin-bottom: 0;
    opacity: 0; position: relative;
    display: flex; flex-direction: column; align-items: center;
    box-shadow:
      inset 0 24px 32px -10px rgba(0,0,0,1),
      inset 0 6px 12px rgba(0,0,0,0.9),
      inset 0 1px 2px rgba(0,0,0,0.9),
      0 1px 0 rgba(255,255,255,0.08);
    overflow: hidden; padding-top: 0;
    transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .ar-body .recorder-widget.expanded .recorder-screen { height: 160px; margin-bottom: 20px; padding-top: 30px; opacity: 1; }
  .ar-body .waveform-container {
    width: 100%; height: 50px;
    position: relative;
    display: flex; align-items: center;
    margin-bottom: 12px; cursor: pointer; touch-action: none;
  }
  .ar-body .waveform-bars {
    position: absolute; left: 0; width: 50%; height: 100%;
    display: flex; align-items: center; gap: 3px;
    z-index: 2; justify-content: flex-end; padding-right: 4px;
  }
  .ar-body .waveform-bars.playback-mode {
    width: 100%; justify-content: flex-start; padding-right: 0; padding-left: 4px;
  }
  .ar-body .bar-wrapper { position: relative; height: 50px; width: 2px; display: flex; align-items: center; }
  .ar-body .tick-label {
    position: absolute; top: -18px; left: 50%; transform: translateX(-50%);
    font-size: 10px; color: #8E8E93; white-space: nowrap; font-variant-numeric: tabular-nums;
  }
  .ar-body .tick-mark {
    position: absolute; top: -4px; left: 50%; transform: translateX(-50%);
    width: 2px; height: 4px; background-color: #555; border-radius: 1px;
  }
  .ar-body .bar { width: 2px; background-color: #FFFFFF; border-radius: 2px; height: 2px; transition: height 0.05s ease; }
  .ar-body .bar.dim { background-color: rgba(255,255,255,0.25); }

  .ar-body .waveform-dotted-line {
    position: absolute; left: 50%; right: 0; top: 50%;
    height: 1px;
    background-image: linear-gradient(to right, #555 50%, transparent 50%);
    background-size: 5px 1px;
    background-repeat: repeat-x;
    opacity: 0.8;
    padding-left: 4px;
    background-position: 4px 0;
  }

  .ar-body .scrubber {
    position: absolute; left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    width: 2px; height: 74px;
    background-color: #0A84FF;
    z-index: 3;
    border-radius: 2px;
    cursor: pointer;
  }
  .ar-body .scrubber::before, .ar-body .scrubber::after {
    content: '';
    position: absolute; left: 50%; transform: translateX(-50%);
    width: 5px; height: 5px;
    background-color: #0A84FF; border-radius: 50%;
  }
  .ar-body .scrubber::before { top: -1px; }
  .ar-body .scrubber::after  { bottom: -1px; }

  .ar-body .time-display {
    font-size: 32px; font-weight: 700; color: #FFFFFF;
    margin-top: 4px; margin-bottom: 2px;
    font-variant-numeric: tabular-nums;
  }
  .ar-body .meta-info { display: flex; align-items: center; gap: 6px; }
  .ar-body .meta-text { font-size: 12px; font-weight: 400; color: #8E8E93; }
  .ar-body .meta-avatar {
    width: 16px; height: 16px; border-radius: 50%;
    background-color: #555;
    background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23ccc"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>');
    background-size: cover;
    border: 1px solid #333;
  }

  .ar-body .recorder-controls {
    display: flex; justify-content: center; align-items: center;
    gap: 32px; width: 100%;
  }
  .ar-body .control-btn {
    background-color: #2C2C2E; border: none; border-radius: 50%;
    display: flex; justify-content: center; align-items: center;
    color: #8E8E93; cursor: pointer;
    position: relative; box-shadow: none;
    transition: transform 0.1s, opacity 0.2s;
  }
  .ar-body .control-btn:active   { transform: scale(0.96); opacity: 0.8; }
  .ar-body .control-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .ar-body .btn-side { width: 40px; height: 40px; }
  .ar-body .btn-side svg {
    width: 16px; height: 16px;
    fill: none; stroke: #FFFFFF;
    stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round;
  }
  .ar-body .btn-main {
    width: 48px; height: 48px;
    flex-direction: column; gap: 4px;
    background-color: #4A4A4F;
    box-shadow: 0 0 0 3px #1C1C1E, 0 0 0 5px #4A4A4F;
  }
  .ar-body .btn-main:active { box-shadow: 0 0 0 3px #1C1C1E, 0 0 0 5px #4A4A4F; }
  .ar-body .play-pause-icon {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 4px;
  }
  .ar-body .play-pause-icon svg { width: 20px !important; height: 20px !important; fill: #FF3B30 !important; }
  .ar-body .icon-record { fill: #FF3B30 !important; width: 26px !important; height: 26px !important; }

  .ar-body .recording-dot {
    width: 4px; height: 4px;
    background-color: #FF3B30;
    border-radius: 50%;
    box-shadow: 0 0 6px rgba(255,59,48,0.9);
    position: absolute; bottom: 10px;
    opacity: 0; transition: opacity 0.3s;
  }
  .ar-body .recording-dot.active {
    opacity: 1;
    animation: ar-pulse 1s infinite alternate;
  }
  @keyframes ar-pulse { from { opacity: 1; } to { opacity: 0.4; } }

  .ar-body .stop-square { width: 16px; height: 16px; background-color: #FFFFFF; border-radius: 6px; }
`;function ce(){return t.jsx("div",{className:"stage",children:t.jsx(ne,{items:[{id:"1",title:l?"Quick Start":"快速上手",label:l?"Overview":"概览",value:"1",content:l?"Interactive content preview.":"第一段交互内容预览。",description:l?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:l?"Xia Lin":"林夏"},{id:"2",title:l?"Motion Craft":"动效细节",label:l?"Motion":"动效",value:"2",content:l?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:l?"Built around natural physics.":"遵循物理运动节奏。",name:l?"Ning Zhou":"周宁"},{id:"3",title:l?"Open Source":"开源可追溯",label:l?"Source code":"源码",value:"3",content:l?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:l?"Copy directly into your project.":"一键复制到项目中。",name:l?"He":"阿禾"}],text:l?"Yuanji · Open-source UI":"源集 · 开源 UI 美学",data:[18,34,28,52,46,68,61,84]})})}export{ce as default};
