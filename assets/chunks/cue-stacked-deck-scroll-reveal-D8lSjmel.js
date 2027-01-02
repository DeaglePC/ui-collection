import{r as _,j as s}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";import{g as o}from"./index-I1jVCVBc.js";import{S as m}from"./ScrollTrigger-DIOrBQLF.js";class v{constructor(l){}raf(l){}on(l,h){}destroy(){}}const j=[{title:"Fable",index:"01",lede:e?"A brand book for a slow-fashion label based in Kyoto.":"为京都一家慢时尚品牌设计的品牌手册。",body:e?"Editorial identity, print system, and a season one lookbook — built for a label that ships four collections a year and takes its time between them.":"为每年发布四个系列的品牌设计编辑视觉、印刷系统与第一季型录。",ctaLabel:e?"View the case":"查看案例",ctaHref:"#",image:"https://i.pinimg.com/1200x/c6/55/aa/c655aa60b6f4ddabf2bf277d43c1a0f6.jpg",tone:"1"},{title:"Contour",index:"02",lede:e?"Motion identity for an eyewear studio.":"为一家眼镜工作室设计的动态视觉标识。",body:e?"A logotype that opens, closes, and folds like a pair of frames — plus the motion kit for social, retail screens, and short films.":"字标像眼镜架一样开合和折叠，并配有适合社交平台、零售屏幕与短片的动效套件。",ctaLabel:e?"See the loops":"查看循环动效",ctaHref:"#",image:"https://i.pinimg.com/736x/cd/31/03/cd31039a8e616b2cd2dae9bda9be4160.jpg",tone:"2"},{title:e?"Ember":"余烬",index:"03",lede:e?"Packaging and print for a natural incense line.":"为天然线香系列设计的包装和印刷品。",body:e?"Six scents, six labels, one folded card that opens into a burn guide. All screen-printed on uncoated stock — the ink smells almost as good as the box.":"六种香气，六张标签，一张展开就能读到燃烧指南的折卡。丝网印刷落在未经涂布的纸上，油墨闻起来和礼盒一样好。",ctaLabel:e?"Read the case":"阅读案例",ctaHref:"#",image:"https://i.pinimg.com/736x/d6/d3/c9/d6d3c9cdf076cbfe41366bc5ee34f1ec.jpg",tone:"3"},{title:"Halo",index:"04",lede:"Art direction for a jewelry season.",body:e?"Twenty-four pieces, four sittings, one lookbook — shot in raking daylight across a single week in early spring. Prop-free, colour-graded warm.":"早春一周，四次拍摄，二十四件作品，一本造型册。借用斜照的日光，不加道具，后期调成暖色。",ctaLabel:e?"Browse the book":"浏览书籍",ctaHref:"#",image:"https://i.pinimg.com/736x/f3/a6/86/f3a686ce4bc1941f5559a17dafbc17c9.jpg",tone:"4"},{title:"Bloom",index:"05",lede:"Editorial layout for a print quarterly.",body:e?"Issue No. 07 — a 148-page magazine on slow craft, printed once a season on a single Heidelberg. We handle every stage from grid to bindery brief.":"第 07 期，一本 148 页的慢工艺杂志。每季用同一台海德堡印刷机印制，从版式网格到装订说明均由我们完成。",ctaLabel:e?"Read Issue 07":"阅读第 07 期",ctaHref:"#",image:"https://i.pinimg.com/1200x/6e/6e/2f/6e6e2fcce0e3c824f254ed8f9f7cbacd.jpg",tone:"5"}],y=42,N=.045;function S({introHint:p=e?"Scroll down":"向下滚动",outroHint:l=e?"End · Scroll up to replay":"已到底部，向上滚动重播",sectionTitle:h=e?"Our practice":"我们的工作",cards:g=j}){const u=_.useRef(null);return _.useEffect(()=>{o.registerPlugin(m);const a=new v({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:!0});a.on("scroll",m.update);const c=t=>a.raf(t*1e3);o.ticker.add(c),o.ticker.lagSmoothing(0);const i=o.utils.toArray(u.current?.querySelectorAll(".ss-card")??[]);if(!i.length)return;const d=t=>({y:t*y,scale:1-t*N});i.forEach((t,r)=>{o.set(t,{zIndex:i.length-r,y:window.innerHeight*.72+r*y,scale:d(r).scale*.9,rotate:0,transformOrigin:"50% 0%"})});const n=o.timeline({scrollTrigger:{trigger:"#ss-stack",start:"top top",end:()=>`+=${i.length*window.innerHeight}`,pin:!0,scrub:!0,invalidateOnRefresh:!0}});i.forEach((t,r)=>{n.to(t,{...d(r),ease:"power3.out",duration:1.35},r*.06)}),n.to({},{duration:.35});const w=n.duration();i.slice(0,-1).forEach((t,r)=>{const b=w+r,k=i.slice(r+1);n.to(t,{y:()=>-window.innerHeight*1.15,rotate:-25,scale:.94,ease:"none",duration:1},b),n.to(k,{y:f=>d(f).y,scale:f=>d(f).scale,ease:"none",duration:1},b)}),n.to({},{duration:.4});const x=()=>m.refresh();return window.addEventListener("resize",x),()=>{window.removeEventListener("resize",x),o.ticker.remove(c),a.destroy(),m.getAll().forEach(t=>t.kill()),n.kill()}},[g]),s.jsxs("div",{ref:u,children:[s.jsx("section",{className:"ss-plain ss-plain--intro",children:s.jsxs("div",{className:"ss-plain__inner",children:[s.jsx("span",{children:p}),s.jsx("span",{className:"ss-arrow",children:"↓"})]})}),s.jsxs("section",{className:"ss-stack",id:"ss-stack",children:[s.jsx("div",{className:"ss-stack__header",children:s.jsx("h2",{children:h})}),s.jsx("div",{className:"ss-stack__stage",children:s.jsx("div",{className:"ss-stack__deck",children:g.map((a,c)=>s.jsxs("article",{className:"ss-card","data-tone":a.tone,children:[s.jsxs("div",{className:"ss-card__content",children:[s.jsxs("div",{className:"ss-card__top",children:[s.jsx("h3",{className:"ss-card__title",children:a.title}),s.jsx("span",{className:"ss-card__index",children:a.index})]}),s.jsx("p",{className:"ss-card__lede",children:a.lede}),s.jsx("p",{className:"ss-card__body",children:a.body}),s.jsxs("a",{className:"ss-card__cta",href:a.ctaHref,children:[a.ctaLabel,s.jsx("span",{className:"ss-card__cta-arrow","aria-hidden":"true",children:"→"})]})]}),s.jsx("div",{className:"ss-card__media",children:s.jsx("div",{className:"ss-card__frame",children:s.jsx("img",{src:a.image,alt:a.imageAlt??a.title,referrerPolicy:"no-referrer"})})})]},c))})})]}),s.jsx("section",{className:"ss-plain ss-plain--outro",id:"ss-outro",children:s.jsxs("div",{className:"ss-plain__inner",children:[s.jsx("span",{className:"ss-arrow",children:"↑"}),s.jsx("span",{children:l})]})}),s.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');

        html, body { margin: 0; padding: 0; background: #ffffff; }
        html { scroll-behavior: auto; }
        html.lenis, html.lenis body { height: auto; }

        .ss-card, .ss-plain, .ss-stack, .ss-stack * {
          box-sizing: border-box;
          font-family: "DM Sans", system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .ss-plain {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          background: #ffffff;
        }
        .ss-plain__inner {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #5c5c5c;
        }
        .ss-arrow { display: inline-block; animation: ss-nudge 1.8s ease-in-out infinite; }
        .ss-plain--outro .ss-arrow { animation: ss-nudgeUp 1.8s ease-in-out infinite; }
        @keyframes ss-nudge   { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px);  } }
        @keyframes ss-nudgeUp { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

        .ss-stack {
          position: relative;
          background: #121212;
          color: #fff;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: clamp(1.75rem, 4vh, 2.75rem) 1.25rem clamp(2rem, 5vh, 3.5rem);
        }
        .ss-stack__header {
          flex-shrink: 0;
          text-align: center;
          z-index: 20;
          pointer-events: none;
          margin: 2rem 0 clamp(1.5rem, 5vh, 3.5rem);
        }
        .ss-stack__header h2 {
          font-family: "Instrument Serif", serif;
          font-size: clamp(1.75rem, 3.5vw, 2.5rem);
          font-weight: 400;
          margin: 0;
        }
        .ss-stack__stage { position: relative; width: min(1100px, 100%); flex: 0 0 auto; margin: auto 0; }
        .ss-stack__deck  { position: relative; width: 100%; height: min(62vh, 540px); }

        .ss-card {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(1rem, 3vw, 2.5rem);
          padding: clamp(1.25rem, 3vw, 2.25rem);
          border-radius: 2px;
          transform-origin: center top;
          will-change: transform;
          box-shadow: 0 18px 50px rgba(0,0,0,0.28);
        }
        .ss-card[data-tone="1"] { background: #d6ef4a; color: #141414; }
        .ss-card[data-tone="2"] { background: #f4f4f2; color: #141414; }
        .ss-card[data-tone="3"] { background: #6db5a8; color: #141414; }
        .ss-card[data-tone="4"] { background: #e8d5c4; color: #141414; }
        .ss-card[data-tone="5"] { background: #c8b8e8; color: #141414; }

        .ss-card__content { display: flex; flex-direction: column; min-width: 0; }
        .ss-card__top {
          display: flex; justify-content: space-between; align-items: flex-start;
          gap: 1rem; margin-bottom: 0.65rem;
        }
        .ss-card__title {
          font-family: "Instrument Serif", serif;
          font-size: clamp(2rem, 4.5vw, 3.4rem);
          line-height: 1;
          letter-spacing: -0.02em;
          margin: 0;
        }
        .ss-card__index {
          font-family: "Instrument Serif", serif;
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          opacity: 0.35; line-height: 1; flex-shrink: 0;
        }
        .ss-card__lede { font-size: clamp(0.85rem, 1.4vw, 1rem);  line-height: 1.45; max-width: 28ch; opacity: 0.75; margin: 0 0 auto; }
        .ss-card__body { font-size: clamp(0.8rem,  1.2vw, 0.92rem); line-height: 1.55; max-width: 36ch; opacity: 0.85; margin: 1.5rem 0 1.25rem; }

        .ss-card__cta {
          display: inline-flex; align-items: center; gap: 0.75rem;
          align-self: flex-start;
          background: #111; color: #fff;
          text-decoration: none;
          font-size: 0.85rem;
          padding: 0.55rem 0.55rem 0.55rem 1rem;
          transition: transform 0.25s ease;
        }
        .ss-card__cta:hover { transform: translateY(-1px); }
        .ss-card__cta-arrow {
          display: grid; place-items: center;
          width: 1.75rem; height: 1.75rem;
          background: #d6ef4a; color: #111;
          font-size: 0.95rem;
        }

        .ss-card__media { position: relative; min-height: 0; display: flex; justify-content: flex-end; align-items: stretch; }
        .ss-card__frame {
          width: 100%; height: 100%;
          overflow: hidden;
          background: #1a1a1a;
          box-shadow: 0 10px 28px rgba(0,0,0,0.14);
        }
        .ss-card__frame img {
          width: 100%; height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          animation: ss-kenburns 12s ease-in-out infinite alternate;
        }
        @keyframes ss-kenburns {
          from { transform: scale(1);    }
          to   { transform: scale(1.08); }
        }

        @media (max-width: 768px) {
          .ss-stack__header { margin-bottom: clamp(1.75rem, 5vh, 2.75rem); }
          .ss-card {
            grid-template-columns: 1fr;
            grid-template-rows: minmax(220px, 55%) 1fr;
          }
          .ss-card__media { order: -1; height: 100%; }
          .ss-card__frame { width: 100%; height: 100%; aspect-ratio: auto; }
          .ss-card__body  { margin: 0.75rem 0 1rem; font-size: 0.8rem; }
          .ss-card__lede  { font-size: 0.85rem; }
          .ss-stack__deck { height: min(72vh, 620px); }
        }
      `})]})}function I(){return s.jsx("div",{className:"stage",children:s.jsx(S,{items:[{id:"1",title:e?"Quick Start":"快速上手",label:e?"Overview":"概览",value:"1",content:e?"Interactive content preview.":"第一段交互内容预览。",description:e?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:e?"Xia Lin":"林夏"},{id:"2",title:e?"Motion Craft":"动效细节",label:e?"Motion":"动效",value:"2",content:e?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:e?"Built around natural physics.":"遵循物理运动节奏。",name:e?"Ning Zhou":"周宁"},{id:"3",title:e?"Open Source":"开源可追溯",label:e?"Source code":"源码",value:"3",content:e?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:e?"Copy directly into your project.":"一键复制到项目中。",name:e?"He":"阿禾"}],title:e?"Component Preview":"源集组件预览"})})}export{I as default};
