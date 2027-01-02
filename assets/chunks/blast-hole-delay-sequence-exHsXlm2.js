import{r as h,j as l}from"./client-C42KW-Vk.js";import{s as O}from"./stage-i18n-CrbE8SK_.js";const F=6,T=9,G=32,j=900,d=80,y=120,z=600,L=d+y+z,R=2e3,b=250,k=d+y/2,D=.38;function H(e){const o=Math.round(e/G);return Math.min(T,Math.max(F,o))}function B(e){const o=1-e;return 1-o*o*o}function $(e){return e*e*e}function q(e){if(e<0)return{fire:0,spent:0};if(e<d)return{fire:B(e/d),spent:0};if(e<d+y)return{fire:1,spent:0};if(e<L){const o=$((e-d-y)/z);return{fire:1-o,spent:o}}return{fire:0,spent:1}}function W({className:e="","aria-label":o=O?"Blast round delay sequence":"爆破延迟序列"}){const x=h.useRef(null),E=h.useRef([]),[c,C]=h.useState(F);h.useEffect(()=>{const u=x.current;if(!u)return;const r=new ResizeObserver(a=>{const i=a[0];if(!i)return;const f=i.contentBoxSize?.[0],p=f?f.inlineSize:i.contentRect.width,g=f?f.blockSize:i.contentRect.height;C(H(Math.min(p,g)))});return r.observe(u),()=>r.disconnect()},[]),h.useEffect(()=>{const u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=E.current.slice(0,c),a=c*j,i=a+R+c*b,f=s=>{for(let t=0;t<r.length;t++){const n=r[t];if(!n)continue;const N=t*j,v=a+R+t*b;let P=0,m;if(s<a+R){const _=q(s-N);P=_.fire,m=_.spent}else s<v?m=1:s<v+b?m=1-(s-v)/b:m=0;n.style.setProperty("--fire",P.toFixed(4)),n.style.setProperty("--spent",m.toFixed(4))}};if(u){const s=Math.min(3,c-1);for(let t=0;t<r.length;t++){const n=r[t];n&&(t<s?(n.style.setProperty("--fire","0"),n.style.setProperty("--spent","1")):t===s?(n.style.setProperty("--fire","1"),n.style.setProperty("--spent","0")):(n.style.setProperty("--fire","0"),n.style.setProperty("--spent","0")))}return}let p=0,g=!0;const I=performance.now()-k,w=s=>{if(g){const t=(s-I)%i;f(t<0?t+i:t)}p=requestAnimationFrame(w)},S=new IntersectionObserver(s=>{g=s[0]?.isIntersecting??!0},{threshold:0}),A=x.current;return A&&S.observe(A),p=requestAnimationFrame(w),()=>{cancelAnimationFrame(p),S.disconnect()}},[c]);const M=Array.from({length:c});return l.jsxs("div",{ref:x,role:"img","aria-label":o,className:`relative flex items-center justify-center overflow-hidden bg-background p-[6%] ${e}`,children:[l.jsx("style",{children:`
.ns-bhds-grid{
  display: grid;
  gap: 12%;
  width: 100%;
  height: 100%;
  aspect-ratio: 1 / 1;
  max-width: 100%;
  max-height: 100%;
}
.ns-bhds-row{
  display: contents;
}
.ns-bhds-cell{
  position: relative;
  border-radius: 999px;
  background-color: color-mix(
    in oklch,
    var(--ns-muted),
    var(--foreground) calc(var(--fire, 0) * 100%)
  );
  filter: brightness(calc(1 - var(--spent, 0) * ${1-D}));
  box-shadow: 0 0 calc(var(--fire, 0) * 18%)
    color-mix(in srgb, var(--foreground) calc(var(--fire, 0) * 60%), transparent);
  transition: filter 60ms linear;
}
.ns-bhds-cell::after{
  content: "";
  position: absolute;
  inset: 22%;
  border-radius: 999px;
  background: color-mix(in srgb, var(--background) calc(38% - var(--fire, 0) * 30%), transparent);
}
`}),l.jsx("div",{className:"ns-bhds-grid",style:{gridTemplateColumns:`repeat(${c}, 1fr)`,gridTemplateRows:`repeat(${c}, 1fr)`},children:M.map((u,r)=>l.jsx("div",{ref:a=>{E.current[r]=a},className:"ns-bhds-row",style:{gridRow:r+1},children:M.map((a,i)=>l.jsx("div",{className:"ns-bhds-cell",style:{gridRow:r+1,gridColumn:i+1}},i))},r))})]})}function U(){return l.jsx("div",{className:"ns-stage",children:l.jsx(W,{})})}export{U as default};
