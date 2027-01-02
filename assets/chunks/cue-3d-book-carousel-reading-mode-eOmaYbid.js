import{r as d,j as e}from"./client-C42KW-Vk.js";import{s as t}from"./stage-i18n-CrbE8SK_.js";const ce=[{title:t?"DESIGN & ILLUSTRATION":"设计与插画",color:"#FFC82C",textColor:"#111",spineW:50,h:330,img:"https://i.pinimg.com/736x/aa/fc/98/aafc9885e670f6473561bdb46b6f78c8.jpg"},{title:t?"Made in North Korea":"朝鲜制造",color:"#D661A3",textColor:"#fff",spineW:25,h:300,img:"https://i.pinimg.com/736x/3f/7b/19/3f7b1918ce4af46d415765bedd9a2034.jpg"},{title:t?"DESIGN BY ACCIDENT":"偶然的设计",color:"#2E5296",textColor:"#fff",spineW:70,h:370,img:"https://i.pinimg.com/736x/d2/4b/42/d24b420671770075dbadfc74f14dd64a.jpg"},{title:t?"The creative act":"创作之道",color:"#E03F35",textColor:"#fff",spineW:20,h:350,rotZ:-2.5,img:"https://i.pinimg.com/736x/9d/e4/54/9de454a3fe3e35afd3e6449e70178561.jpg"},{title:"S M L XL",color:"#7C3AED",textColor:"#fff",spineW:35,h:360,img:"https://i.pinimg.com/1200x/80/04/48/800448a167edfba20cd2f87208845428.jpg"},{title:t?"OPTIC":"光学",color:"#D97706",textColor:"#fff",spineW:50,h:340,img:"https://i.pinimg.com/736x/05/24/fc/0524fc736181bb269e5398cfff4c3792.jpg"},{title:t?"DEAD THIRTEEN":"死亡十三号",color:"#FFC82C",textColor:"#111",spineW:25,h:320,img:"https://i.pinimg.com/736x/a9/45/9c/a9459c6f5e71d8d69cd44c864e5c7b0e.jpg"},{title:t?"VISIBLE SIGNS":"可见符号",color:"#192041",textColor:"#fff",spineW:45,h:360,isMain:!0,img:"https://i.pinimg.com/1200x/dc/e3/c2/dce3c2012dcd0eb45649f4adb414843c.jpg"},{title:t?"THE IDEAL MANUAL OF STYLE":"理想风格手册",color:"#555555",textColor:"#b0b0b0",spineW:60,h:370,img:"https://i.pinimg.com/736x/52/09/0f/52090ff1b38bbc2d2db6a2de3e24aeb9.jpg"},{title:t?"DESIGN & ILLUSTRATION":"设计与插画",color:"#EE8EBD",textColor:"#111",spineW:55,h:380,img:"https://i.pinimg.com/1200x/45/7d/7f/457d7f2b139558049e8e5782bbdb9a33.jpg"},{title:t?"DESIGN EMERGENCY":"设计急救",color:"#227B36",textColor:"#fff",spineW:25,h:300,img:"https://i.pinimg.com/736x/3f/7b/19/3f7b1918ce4af46d415765bedd9a2034.jpg"},{title:t?"MINIMAL":"极简",color:"#0D9488",textColor:"#fff",spineW:15,h:280,img:"https://i.pinimg.com/736x/aa/fc/98/aafc9885e670f6473561bdb46b6f78c8.jpg"},{title:t?"PRINTABLE":"可打印",color:"#95C6EF",textColor:"#174391",spineW:45,h:360,rotZ:-5,img:"https://i.pinimg.com/1200x/80/04/48/800448a167edfba20cd2f87208845428.jpg"}],g=240,le=80,m=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2;function pe({books:s=ce,initialIndex:w=7,onOpenBook:P}){const q=d.useRef(null),y=d.useRef(null),E=d.useRef([]),x=d.useRef(null),[H,K]=d.useState(s[w]?.title??""),[C,M]=d.useState(!1),n=d.useRef({target:w,current:w,dragging:!1,startX:0,scrollStart:0,opened:-1,openness:new Array(s.length).fill(0)});d.useEffect(()=>{const o=s.map(r=>r.spineW||40),l=s.map(r=>r.rotZ||0);function i(){const r=n.current;r.current+=(r.target-r.current)*.08;const j=[];let W=0;for(let a=0;a<s.length;a++){j[a]=W;const c=a-r.current,f=Math.max(0,1-Math.abs(c)),h=m(f),p=o[a]+h*(g-o[a]);W+=p+le}const z=(a,c)=>{const f=a-c,h=Math.max(0,1-Math.abs(f)),p=m(h),v=o[a]+p*(g-o[a]);return j[a]+v/2},N=Math.floor(r.current),R=N+1,Y=r.current-N,D=z(N,r.current),Q=R<s.length?z(R,r.current):D,V=D*(1-Y)+Q*Y,ee=Math.max(0,Math.min(s.length-1,Math.round(r.current)));K(s[ee].title),E.current.forEach((a,c)=>{if(!a)return;const f=c-r.current,h=Math.max(0,1-Math.abs(f)),p=m(h);let v=j[c]-V+(1-p)*(o[c]/2),X=p*60,$=0;const te=(1-p)*90,re=Math.round(100-Math.abs(f)*10),ne=1+p*.05,oe=l[c]*(1-p),se=r.opened===c?1:0;r.openness[c]+=(se-r.openness[c])*.06;const Z=r.openness[c],ie=Math.min(1,Z*2),ae=Math.max(0,(Z-.5)*2),F=m(ie),O=m(ae);v+=O*(g/2),X+=F*150,$+=F*-120,a.style.zIndex=String(re),a.style.transform=`translateX(${v}px) translateY(${$}px) translateZ(${X}px) scale(${ne}) rotateZ(${oe}deg)`;const B=a.querySelector(".bc-book");B&&(B.style.transform=`rotateY(${te}deg)`);const G=a.querySelector(".bc-hinge");G&&(G.style.transform=`translateZ(${o[c]/2}px) rotateY(${O*-140}deg)`);const U=a.querySelector(".bc-spine");U&&(U.style.filter=`brightness(${.6+p*.4})`)}),y.current&&(y.current.style.width=`${r.current/(s.length-1)*100}%`),x.current=requestAnimationFrame(i)}x.current=requestAnimationFrame(i);const b=r=>Math.max(0,Math.min(r,s.length-1)),L=r=>{n.current.opened===-1&&(n.current.target=b(n.current.target+Math.sign(r.deltaY)*.3))},S=r=>{n.current.opened===-1&&(n.current.dragging=!0,n.current.startX=r.clientX,n.current.scrollStart=n.current.target)},I=r=>{!n.current.dragging||n.current.opened!==-1||(n.current.target=b(n.current.scrollStart+(r.clientX-n.current.startX)*-.01))},u=()=>n.current.dragging=!1,k=r=>{n.current.opened===-1&&(n.current.dragging=!0,n.current.startX=r.touches[0].clientX,n.current.scrollStart=n.current.target)},T=r=>{!n.current.dragging||n.current.opened!==-1||(n.current.target=b(n.current.scrollStart+(r.touches[0].clientX-n.current.startX)*-.01))},A=()=>n.current.dragging=!1;return window.addEventListener("wheel",L,{passive:!0}),window.addEventListener("mousedown",S),window.addEventListener("mousemove",I),window.addEventListener("mouseup",u),window.addEventListener("mouseleave",u),window.addEventListener("touchstart",k,{passive:!0}),window.addEventListener("touchmove",T,{passive:!0}),window.addEventListener("touchend",A),()=>{x.current&&cancelAnimationFrame(x.current),window.removeEventListener("wheel",L),window.removeEventListener("mousedown",S),window.removeEventListener("mousemove",I),window.removeEventListener("mouseup",u),window.removeEventListener("mouseleave",u),window.removeEventListener("touchstart",k),window.removeEventListener("touchmove",T),window.removeEventListener("touchend",A)}},[s]);function _(o){const l=n.current;if(Math.round(l.current)===o){const i=l.opened===o?-1:o;l.opened=i,M(i!==-1),i!==-1&&P?.(o,s[o])}else l.target=o}function J(){n.current.opened=-1,M(!1)}return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:de}),e.jsx("div",{className:"bc-tl",children:"JZA"}),e.jsx("div",{className:"bc-tr",children:t?"ABOUT":"关于"}),e.jsx("button",{className:`bc-close ${C?"visible":""}`,onClick:J,"aria-label":t?"Close book":"合上书本",children:e.jsxs("div",{className:"bc-close-wrap",children:[e.jsx("span",{className:"bc-line bc-line-1"}),e.jsx("span",{className:"bc-line bc-line-2"})]})}),e.jsx("div",{className:`bc-header ${C?"hidden":""}`,children:e.jsx("h1",{className:"bc-title",children:H})}),e.jsx("div",{className:"bc-scene",children:e.jsx("div",{ref:q,className:"bc-track",children:s.map((o,l)=>{const i=o.spineW||40;return e.jsx("div",{ref:b=>E.current[l]=b,className:"bc-wrapper",onClick:()=>_(l),children:e.jsxs("div",{className:"bc-book",style:{height:`${o.h}px`},children:[e.jsxs("div",{className:"bc-face bc-hinge",style:{transform:`translateZ(${i/2}px)`},children:[e.jsxs("div",{className:"bc-face bc-front",style:{width:g,background:o.color},children:[e.jsx("div",{className:"bc-overlay"}),o.img?e.jsx("img",{src:o.img,alt:o.title,className:"bc-cover-img"}):e.jsx("div",{className:"bc-cover-text",style:{color:o.textColor},children:o.title})]}),e.jsx("div",{className:"bc-face bc-inside",style:{width:g}})]}),e.jsx("div",{className:"bc-face bc-page",style:{transform:`translateZ(${i/2-1}px)`},children:e.jsxs("div",{className:"bc-page-inner",children:[e.jsx("div",{className:"bc-page-eyebrow",children:t?"Selected Work":"精选作品"}),e.jsx("h3",{className:"bc-page-title",children:o.title}),e.jsx("div",{className:"bc-page-rule"})]})}),e.jsx("div",{className:"bc-face bc-back",style:{width:g,background:o.color,transform:`rotateY(180deg) translateZ(${i/2}px)`}}),e.jsx("div",{className:"bc-face bc-spine",style:{width:i,left:-i/2,background:o.isMain?"#121830":o.color},children:e.jsx("div",{className:"bc-spine-text",style:{color:o.textColor},children:o.title})}),e.jsx("div",{className:"bc-face bc-pages bc-pages-right",style:{width:i,left:g-i/2}}),e.jsx("div",{className:"bc-face bc-pages bc-pages-top",style:{height:i,top:-i/2}}),e.jsx("div",{className:"bc-face bc-pages bc-pages-bottom",style:{height:i,bottom:-i/2}})]})},l)})})}),e.jsx("div",{className:"bc-progress",children:e.jsx("div",{ref:y,className:"bc-progress-bar"})})]})}const de=`
:root { --bc-text: #1a1a1a; }
.bc-tl, .bc-tr { position: absolute; top: 40px; z-index: 10; opacity: 0.8; font-family: 'Inter', sans-serif; }
.bc-tl { left: 40px; font-family: 'Cormorant Garamond', serif; font-size: 20px; }
.bc-tr { right: 40px; font-size: 12px; font-weight: 500; }

.bc-header {
  position: absolute; bottom: calc(4% + 400px); left: 0; width: 100%;
  text-align: center; z-index: 10; pointer-events: none;
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.bc-header.hidden { opacity: 0; transform: translateY(-10px); }
.bc-title {
  font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 400;
  text-transform: uppercase; letter-spacing: 3px; margin: 0; color: var(--bc-text);
}

.bc-close {
  position: fixed; top: 40px; right: 40px;
  width: 44px; height: 44px; border: 1px solid rgba(0,0,0,0.1);
  border-radius: 50%; background: transparent; cursor: pointer; z-index: 100;
  opacity: 0; pointer-events: none;
  display: flex; align-items: center; justify-content: center;
  transition: opacity 0.4s ease, transform 0.4s ease, border-color 0.4s ease;
}
.bc-close:hover { transform: scale(1.08); border-color: rgba(0,0,0,0.3); }
.bc-close.visible { opacity: 1; pointer-events: auto; }
.bc-close-wrap { position: relative; width: 14px; height: 14px; }
.bc-line {
  position: absolute; top: 50%; left: 0; width: 100%; height: 1px;
  background: #111; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.bc-close.visible .bc-line-1 { transform: translateY(-50%) rotate(45deg); }
.bc-close.visible .bc-line-2 { transform: translateY(-50%) rotate(-45deg); }
.bc-close:hover .bc-line-1  { transform: translateY(-50%) rotate(135deg); }
.bc-close:hover .bc-line-2  { transform: translateY(-50%) rotate(45deg); }

.bc-scene { position: absolute; inset: 0; perspective: 3000px; overflow: hidden; }
.bc-track {
  position: absolute; bottom: 4%; left: 50%;
  transform-style: preserve-3d; will-change: transform;
}

.bc-wrapper {
  position: absolute; bottom: 0;
  transform-style: preserve-3d; will-change: transform;
  cursor: pointer;
}
.bc-book {
  position: relative; width: 240px;
  transform-style: preserve-3d; transform-origin: left center;
}

.bc-face {
  position: absolute; backface-visibility: hidden;
  display: flex; align-items: center; justify-content: center; overflow: hidden;
}
.bc-hinge {
  position: absolute; width: 240px; height: 100%; top: 0; left: 0;
  transform-origin: left center; transform-style: preserve-3d; will-change: transform;
}
.bc-front { width: 100%; height: 100%; top: 0; left: 0; }
.bc-inside {
  width: 100%; height: 100%; top: 0; left: 0;
  background: #e0e0e0; transform: rotateY(180deg) translateZ(1px);
  background-image: linear-gradient(to right, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 10%);
}
.bc-page {
  width: 236px; height: calc(100% - 4px); top: 2px; left: 2px;
  background: #fdfdfd; box-sizing: border-box;
  box-shadow: inset -5px 0 10px rgba(0,0,0,0.02); border-radius: 1px 3px 3px 1px;
}
.bc-page-inner { text-align: center; padding: 20px; }
.bc-page-eyebrow { font-family: 'Inter', sans-serif; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; color: #888; margin-bottom: 15px; }
.bc-page-title { font-family: 'Inter', sans-serif; font-size: 18px; font-weight: 400; letter-spacing: 2px; text-transform: uppercase; color: #111; margin: 0; line-height: 1.4; }
.bc-page-rule { width: 20px; height: 1px; background: #111; margin: 20px auto 0; }

.bc-overlay {
  position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to right, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 10%, rgba(0,0,0,0.1) 95%, rgba(0,0,0,0.2) 100%);
}
.bc-cover-img { width: 100%; height: 100%; object-fit: cover; }
.bc-cover-text {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  padding: 20px; box-sizing: border-box;
  font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 500;
  text-transform: uppercase; letter-spacing: 1px; line-height: 1.4;
  text-align: center;
}

.bc-back { width: 240px; height: 100%; top: 0; left: 0; }

.bc-spine {
  width: 40px; height: 100%; top: 0; left: -20px;
  transform: rotateY(-90deg);
  box-shadow: inset 5px 0 10px rgba(255,255,255,0.2), inset -5px 0 10px rgba(0,0,0,0.3);
  border-right: 1px solid rgba(0,0,0,0.1);
}
.bc-spine-text {
  writing-mode: vertical-rl; text-orientation: mixed;
  transform: rotate(180deg);
  font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
  white-space: nowrap; padding: 20px 0; width: 100%;
  text-align: center; display: flex; align-items: center; gap: 15px;
}

.bc-pages {
  background: #f4f4f4;
  background-image: repeating-linear-gradient(to right, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 3px);
}
.bc-pages-right  { width: 40px; height: 100%; top: 0; left: 220px; transform: rotateY(90deg); }
.bc-pages-top    { width: 240px; height: 40px; left: 0; top: -20px; transform: rotateX(90deg);
                   background-image: repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 3px); }
.bc-pages-bottom { width: 240px; height: 40px; left: 0; bottom: -20px; transform: rotateX(-90deg);
                   background-image: repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 3px);
                   box-shadow: 0 0 15px 5px rgba(0,0,0,0.2); }

.bc-progress {
  position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%);
  width: 200px; height: 2px; background: rgba(0,0,0,0.1); z-index: 20;
}
.bc-progress-bar { height: 100%; width: 0%; background: var(--bc-text); will-change: width; }

@media (max-width: 900px) {
  .bc-progress { width: 140px; }
}
@media (max-width: 600px) {
  .bc-tl, .bc-tr, .bc-header { display: none; }
  .bc-scene { perspective: 2000px; }
}
@media (prefers-reduced-motion: reduce) {
  .bc-book, .bc-hinge, .bc-header, .bc-close, .bc-line { transition: none !important; }
}
`;function be(){return e.jsx("div",{className:"stage",children:e.jsx(pe,{items:[{id:"1",title:t?"Quick Start":"快速上手",label:t?"Overview":"概览",value:"1",content:t?"Interactive content preview.":"第一段交互内容预览。",description:t?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:t?"Xia Lin":"林夏"},{id:"2",title:t?"Motion Craft":"动效细节",label:t?"Motion":"动效",value:"2",content:t?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:t?"Built around natural physics.":"遵循物理运动节奏。",name:t?"Ning Zhou":"周宁"},{id:"3",title:t?"Open Source":"开源可追溯",label:t?"Source code":"源码",value:"3",content:t?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:t?"Copy directly into your project.":"一键复制到项目中。",name:t?"He":"阿禾"}],text:t?"Yuanji · Open-source UI":"源集 · 开源 UI 美学",title:t?"Component Preview":"源集组件预览"})})}export{be as default};
