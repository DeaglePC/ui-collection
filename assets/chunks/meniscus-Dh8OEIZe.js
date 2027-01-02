import{r as s,j as e}from"./client-C42KW-Vk.js";import{s as x}from"./stage-i18n-CrbE8SK_.js";import{m as d}from"./react-CiEN5COe.js";import{c as Y}from"./utils-nMyXSn7x.js";import{u as $}from"./use-reduced-motion-Di2stSNt.js";import{u as E}from"./use-scroll-Di2dLt6E.js";import{u as S}from"./use-spring-xB9yikQK.js";import{a as w}from"./use-transform-CKYsmBzk.js";import{u as P}from"./use-motion-value-event-CY16XatV.js";import"./proxy-DvB90SpV.js";import"./single-value-B0lc4aGt.js";import"./is-motion-value-Dc6ulDTj.js";import"./frame-DYvwsQad.js";import"./is-svg-element-D28zhA44.js";import"./is-object-BXFza5Ij.js";import"./index-CXHAiFMv.js";import"./LayoutGroupContext-H5tj9Cia.js";import"./MotionConfigContext-aYp2F--C.js";import"./use-presence-DWmvXmzm.js";import"./use-isomorphic-effect-BjuI_DMf.js";import"./index-CXkKg7As.js";import"./is-html-element-CRg0Qz-J.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";import"./use-motion-value-BwCo8gUs.js";function L({scroller:f,colors:r=["#4c6a92","#dbe9ff"],height:t=4,label:g=x?"Scroll progress":"滚动进度",className:y,style:j,...M}){const i=$(),a=s.useRef(null),[R,k]=s.useState(0),p=s.useRef(0),c=s.useRef(void 0),n=s.useRef(!1),{scrollYProgress:N}=E(f?{container:f}:void 0),u=S(N,{stiffness:i?1e3:300,damping:i?100:40,restDelta:.001}),T=w(u,l=>`${Math.max(0,Math.min(1,l))*100}%`),v=w(u,[0,.02],[0,1]);return P(u,"change",l=>{const b=Math.max(0,Math.min(1,l)),m=Math.round(b*100);m!==p.current&&(p.current=m,k(m));const o=a.current;if(!o)return;i||(o.dataset.active="true",window.clearTimeout(c.current),c.current=setTimeout(()=>{a.current&&(a.current.dataset.active="false")},200));const h=b>=.995;h&&!n.current?(n.current=!0,o.dataset.complete="true"):!h&&n.current&&(n.current=!1,o.dataset.complete="false")}),s.useEffect(()=>()=>window.clearTimeout(c.current),[]),e.jsxs("div",{"data-crucible":"meniscus",role:"progressbar","aria-label":g,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":R,className:Y("relative w-full overflow-visible rounded-full bg-black/40",y),style:{height:t,...j},...M,children:[e.jsx("style",{children:`
        [data-crucible="meniscus"] .meniscus-fill {
          transition: filter 200ms ease-out;
          filter: drop-shadow(0 0 2px var(--meniscus-hot)) brightness(0.85);
        }
        [data-crucible="meniscus"] .meniscus-fill[data-active="true"] {
          filter: drop-shadow(0 0 8px var(--meniscus-hot)) brightness(1.15);
        }
        [data-crucible="meniscus"] .meniscus-fill[data-complete="true"] {
          animation: crucible-meniscus-temper 700ms ease-out forwards;
        }
        @keyframes crucible-meniscus-temper {
          0% { filter: drop-shadow(0 0 14px #ffffff) brightness(1.6); }
          60% { filter: drop-shadow(0 0 10px var(--meniscus-hot)) brightness(1.3); }
          100% { filter: drop-shadow(0 0 4px rgba(255,255,255,0.35)) brightness(1.05) saturate(0.35); }
        }
        [data-crucible="meniscus"] .meniscus-wave {
          animation: crucible-meniscus-wave 1.6s ease-in-out infinite;
        }
        @keyframes crucible-meniscus-wave {
          0%, 100% { transform: translateY(-1px) scaleY(1); }
          50% { transform: translateY(1px) scaleY(1.15); }
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="meniscus"] .meniscus-fill,
          [data-crucible="meniscus"] .meniscus-fill[data-active="true"],
          [data-crucible="meniscus"] .meniscus-fill[data-complete="true"] {
            filter: none;
            animation: none;
          }
          [data-crucible="meniscus"] .meniscus-wave {
            animation: none;
          }
        }
      `}),e.jsxs(d.div,{ref:a,className:"meniscus-fill relative h-full overflow-visible rounded-full",style:{width:T,background:`linear-gradient(90deg, ${r[0]}, ${r[1]})`,"--meniscus-hot":r[1]},children:[!i&&e.jsx(d.svg,{"aria-hidden":!0,className:"meniscus-wave absolute right-0 -translate-y-1/2 translate-x-1/2 overflow-visible",style:{top:"50%",width:t*4,height:t*4,opacity:v},viewBox:"0 0 24 24",fill:"none",children:e.jsx("path",{d:"M0 12 Q6 5 12 12 T24 12",stroke:r[1],strokeWidth:1.5,strokeLinecap:"round"})}),!i&&e.jsx(d.span,{"aria-hidden":!0,className:"absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 rounded-full bg-white",style:{width:t*2,height:t*2,boxShadow:`0 0 ${t*3}px ${t}px ${r[1]}`,opacity:v}})]})]})}function ae(){return e.jsx("div",{className:"stage",children:e.jsx(L,{children:x?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{ae as default};
