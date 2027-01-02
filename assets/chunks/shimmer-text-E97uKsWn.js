import{j as i}from"./client-C42KW-Vk.js";import{s as a}from"./stage-i18n-CrbE8SK_.js";import{P as h}from"./primitive-shell-By5jLMiH.js";import"./index-F2pGANHr.js";import{f,j as x,h as k,g as s,a as b,t as j,i as r}from"./theme-bdtPsPvA.js";import{G as t}from"./glyph-Dv3L9pHU.js";import{S as o}from"./glyphs-Bc79lsta.js";const y=`
@keyframes icn-shimmer { from { background-position: 100% 0; } to { background-position: 0% 0; } }
.icn-shimmer {
  color: transparent; -webkit-background-clip: text; background-clip: text;
  background-image: var(--icn-shimmer); background-size: 300% 100%;
  animation: icn-shimmer var(--icn-dur) linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .icn-shimmer { animation: none; color: var(--icn-fg); background-image: none; }
}
`,m=({children:c,color:n=s.secondary,highlight:d=s.primary,size:e=x.compactText,duration:l=1.8,style:p})=>{const g=f(),u={"--icn-dur":`${l}s`,"--icn-fg":n,"--icn-shimmer":`linear-gradient(90deg, ${n} 0%, ${n} 38%, ${d} 50%, ${n} 62%, ${n} 100%)`,color:n,fontFamily:k,fontSize:e,fontWeight:600,letterSpacing:j(e),lineHeight:"20px",whiteSpace:"nowrap",display:"inline-block",WebkitFontSmoothing:"antialiased",...p};return i.jsxs("span",{className:g?void 0:"icn-shimmer",style:u,children:[i.jsx(b,{id:"shimmer",css:y}),c]})};function w(){return i.jsx(h,{id:"demo-shimmer-text",compactLeading:i.jsx(t,{icon:o,color:r.blue,size:18}),compactTrailing:i.jsx(m,{children:a?"Thinking…":"正在思考…"}),expanded:{leading:i.jsx(t,{icon:o,color:r.blue,size:22}),center:i.jsx(m,{size:16,children:a?"Reasoning across 14 documents…":"正在交叉分析 14 份文档…"})}})}export{w as default};
