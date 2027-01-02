import{r as w,j as m}from"./client-C42KW-Vk.js";const I=e=>Math.min(1,Math.max(0,e));function H(e,i){if(typeof e!="string")return i;const t=e.trim().match(/^#([\da-f]{3}|[\da-f]{6})$/i);if(!t)return i;const n=t[1].toLowerCase();return`#${n.length===3?n.replace(/./g,s=>s+s):n}`}function G(e){const[i,t,n]=[1,3,5].map(u=>Number.parseInt(e.slice(u,u+2),16)/255),s=Math.max(i,t,n),a=Math.min(i,t,n),r=(s+a)/2,o=s-a;if(o===0)return{h:0,s:0,l:r};const d=o/(1-Math.abs(2*r-1));return{h:((s===i?(t-n)/o%6:s===t?(n-i)/o+2:(i-t)/o+4)*60+360)%360,s:d,l:r}}function B({h:e,s:i,l:t}){const n=(1-Math.abs(2*t-1))*i,s=n*(1-Math.abs(e/60%2-1)),a=t-n/2,[r,o,d]=e<60?[n,s,0]:e<120?[s,n,0]:e<180?[0,n,s]:e<240?[0,s,n]:e<300?[s,0,n]:[n,0,s];return[r+a,o+a,d+a].map(c=>Math.round(I(c)*255))}function Y(e){return`#${B(e).map(i=>i.toString(16).padStart(2,"0")).join("")}`}function T(e,i){const t=G(e),n=G(i);return{hue:n.h-t.h,saturation:t.s>.01?Math.min(3,n.s/t.s):1,lightness:t.l>.01?Math.min(3,n.l/t.l):1}}function A(e,i){return i.find(t=>t.value===e)??i[0]}function j(e,i,t){return i.includes(e)?e:t}function x(e,[i,t,n]){return Number.isFinite(e)?Math.min(n,Math.max(i,e)):t}function K(e){const i=[...new Set(e.map(t=>t.google).filter(t=>!!t))];if(i.length)return`https://fonts.googleapis.com/css2?${i.map(t=>`family=${t}`).join("&")}&display=swap`}function D(e){const{headingFont:i,bodyFont:t,headingWeight:n,bodyWeight:s,primaryColor:a,headingSize:r,bodySize:o,headingLetterSpacing:d,...c}=e;return[{headingFont:i,bodyFont:t,headingWeight:n,bodyWeight:s,primaryColor:a,headingSize:r,bodySize:o,headingLetterSpacing:d},c]}function V(e,i){const{headingFont:t,bodyFont:n,headingWeight:s,bodyWeight:a,primaryColor:r,headingSize:o,bodySize:d,headingLetterSpacing:c}=i;return w.useMemo(()=>{const u=A(t,e.headingFonts),W=A(n,e.bodyFonts),p=H(r,e.primaryColor),$=p===e.primaryColor,v=T(e.primaryColor,p),k=h=>{if($)return h;const g=G(H(h,h));return Y({h:(g.h+v.hue+360)%360,s:I(g.s*v.saturation),l:I(g.l*v.lightness)})},C=h=>{if($)return h;const g=h.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+%?)\s*)?\)$/i);if(!g)return h;const U=`#${[g[1],g[2],g[3]].map(S=>Math.round(Number(S)).toString(16).padStart(2,"0")).join("")}`,[L,F,M]=[1,3,5].map(S=>Number.parseInt(k(U).slice(S,S+2),16));return g[4]===void 0?`rgb(${L}, ${F}, ${M})`:`rgba(${L}, ${F}, ${M}, ${g[4]})`},R=(h=e.primaryColor)=>{if($)return"none";const g=T(h,k(h));return[`hue-rotate(${g.hue.toFixed(2)}deg)`,`saturate(${Math.max(0,g.saturation).toFixed(3)})`,`brightness(${Math.min(2,Math.max(.2,g.lightness)).toFixed(3)})`].join(" ")},N={heading:u.stack,body:W.stack,headingWeight:j(s,e.headingWeights,e.headingWeight),bodyWeight:j(a,e.bodyWeights,e.bodyWeight),primary:p,headingSize:x(o,e.headingSize),bodySize:x(d,e.bodySize),headingLetterSpacing:x(c,e.headingLetterSpacing),retone:k,retoneRgba:C,filter:R};return{css:e.css(N),fontHref:K([u,W]),inlineStyles:e.inlineStyles?.(N)}},[e,t,n,s,a,r,o,d,c])}const z="threeui-page-typography",_="threeui-page-typography-fonts";function E(e,i){const t=e?.contentDocument;if(!t?.head)return;const n=t.getElementById(_);if(i?.fontHref){const a=n??t.createElement("link");a.id=_,a.rel="stylesheet",a.getAttribute("href")!==i.fontHref&&(a.href=i.fontHref),n||t.head.append(a)}else n?.remove();if(!i?.css){t.getElementById(z)?.remove();return}const s=t.getElementById(z)??t.createElement("style");s.id=z,s.textContent!==i.css&&(s.textContent=i.css),t.head.append(s);for(const a of i.inlineStyles??[])for(const r of t.querySelectorAll(a.selector))for(const[o,d]of Object.entries(a.styles))r.style.setProperty(o,d)}const b=e=>Number(e.toFixed(3)),l=e=>`${b(e)}px`,f=e=>`calc(${b(e)} * var(--u))`;function O(e,i){const[t,n,s]=[1,3,5].map(a=>Number.parseInt(e.slice(a,a+2),16));return`rgba(${t}, ${n}, ${s}, ${i})`}const q={headingFonts:[{value:"onest",label:"Onest",stack:"'Onest', system-ui, -apple-system, 'Helvetica Neue', sans-serif"},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"}],bodyFonts:[{value:"onest",label:"Onest",stack:"'Onest', system-ui, -apple-system, 'Helvetica Neue', sans-serif"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"}],headingWeights:["400","500","600","700"],headingWeight:"400",bodyWeights:["300","400","500","600"],bodyWeight:"300",primaryColor:"#e0231c",headingSize:[30,46,72],bodySize:[13,17,24],headingLetterSpacing:[-.06,-.012,.12],css:e=>`
:root {
  --vermilion: ${e.primary};
  --ember: ${e.retone("#ff5a3c")};
}
body { font-family: ${e.body}; }
body, .body, .body-lg, .num { font-weight: ${e.bodyWeight}; }
h1:not(.jp), h2:not(.jp), h3:not(.jp), .display:not(.jp) {
  font-family: ${e.heading};
  font-weight: ${e.headingWeight};
}
.display { letter-spacing: ${e.headingLetterSpacing}em; }
.h-hero { font-size: clamp(26px, 3.05vw, ${l(e.headingSize)}); }
.h-sec { font-size: clamp(30px, 4vw, ${l(e.headingSize*60/46)}); }
.body-lg { font-size: clamp(14px, 1.02vw, ${l(e.bodySize)}); }
.body { font-size: ${l(Math.max(11,e.bodySize-3))}; }
`},X={headingFonts:[{value:"lexend",label:"Lexend",stack:"'Lexend', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"}],bodyFonts:[{value:"lexend",label:"Lexend",stack:"'Lexend', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"}],headingWeights:["200","300","400","500","600"],headingWeight:"300",bodyWeights:["200","300","400","500"],bodyWeight:"300",primaryColor:"#ffffff",headingSize:[40,63,92],bodySize:[12,16.5,24],headingLetterSpacing:[-.06,-.006,.12],css:e=>`
:root {
  --ink: ${e.primary};
  --ink-soft: ${O(e.primary,.62)};
  --ink-faint: ${O(e.primary,.44)};
}
body { font-family: ${e.body}; font-weight: ${e.bodyWeight}; }
.headline, .ghost {
  font-family: ${e.heading};
}
.headline {
  font-weight: ${e.headingWeight};
  font-size: ${f(e.headingSize)};
  line-height: ${f(e.headingSize*65/63)};
  letter-spacing: ${e.headingLetterSpacing}em;
}
.lede {
  font-weight: ${e.bodyWeight};
  font-size: ${f(e.bodySize)};
  line-height: ${f(e.bodySize*22/16.5)};
}
@media (max-width: 900px) {
  .headline {
    font-size: ${f(e.headingSize*62/63)};
    line-height: ${f(e.headingSize*66/63)};
  }
  .lede {
    font-size: ${f(e.bodySize*19/16.5)};
    line-height: ${f(e.bodySize*27/16.5)};
  }
}
`},J={headingFonts:[{value:"iowan-old-style",label:"Iowan Old Style",stack:'"Iowan Old Style", Baskerville, "Times New Roman", serif'},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"}],bodyFonts:[{value:"inter",label:"Inter",stack:"Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"}],headingWeights:["400","500","600"],headingWeight:"400",bodyWeights:["400","500","600"],bodyWeight:"400",primaryColor:"#c87046",headingSize:[32,60,88],bodySize:[10,12,18],headingLetterSpacing:[-.1,-.055,.08],css:e=>`
:root { --accent: ${e.primary}; }
body { font-family: ${e.body}; font-weight: ${e.bodyWeight}; }
.selection__title, .detail-title, .editorial-identity strong, .page-status strong {
  font-family: ${e.heading};
  font-weight: ${e.headingWeight};
}
.selection__title {
  font-size: clamp(32px, 3.4vw, ${l(e.headingSize)});
  letter-spacing: ${e.headingLetterSpacing}em;
}
.detail-title {
  font-size: clamp(56px, 6.3vw, ${l(e.headingSize*107.2/60)});
  letter-spacing: ${b(e.headingLetterSpacing-.01)}em;
}
.selection__note { font-size: ${l(e.bodySize)}; font-weight: ${e.bodyWeight}; }
.detail-deck { font-family: ${e.body}; font-weight: ${e.bodyWeight}; }
@media (max-width: 880px) {
  .selection__title { font-size: clamp(32px, 9vw, ${l(e.headingSize*56/60)}); }
  .detail-title { font-size: clamp(48px, 14vw, ${l(e.headingSize*80/60)}); }
}
@media (max-width: 560px) {
  .selection__title { font-size: ${l(e.headingSize*32/60)}; }
}
`},Q={headingFonts:[{value:"iowan-old-style",label:"Iowan Old Style",stack:'"Iowan Old Style", Baskerville, "Times New Roman", serif'},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"}],bodyFonts:[{value:"iowan-old-style",label:"Iowan Old Style",stack:'"Iowan Old Style", Baskerville, "Times New Roman", serif'},{value:"geist",label:"Geist",stack:'"Geist", system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',google:"Geist:wght@100..900"},{value:"newsreader",label:"Newsreader",stack:'"Newsreader", Georgia, serif',google:"Newsreader:wght@200..700"},{value:"instrument-serif",label:"Instrument Serif",stack:'"Instrument Serif", Georgia, serif',google:"Instrument+Serif"}],headingWeights:["400","500","600","700"],headingWeight:"500",bodyWeights:["400","500","600","700"],bodyWeight:"400",primaryColor:"#c3a47b",headingSize:[184,325,420],bodySize:[12,17,24],headingLetterSpacing:[-.12,-.085,.08],css:e=>`
:root {
  --pink: ${e.primary};
  --pink-bright: ${e.retone("#dbc39c")};
  --periwinkle: ${e.retone("#b7976c")};
}
body { font-family: ${e.body}; font-weight: ${e.bodyWeight}; }
.brand, .hero-word, .detail-title, .cover-title {
  font-family: ${e.heading};
  font-weight: ${e.headingWeight};
}
.hero-word {
  font-size: clamp(184px, 22vw, ${l(e.headingSize)});
  letter-spacing: ${e.headingLetterSpacing}em;
}
.detail-title {
  font-size: clamp(52px, 5.7vw, ${l(e.headingSize*82/325)});
  letter-spacing: ${b(e.headingLetterSpacing+.03)}em;
}
.detail-description { font-size: clamp(12px, 1.28vw, ${l(e.bodySize)}); font-weight: ${e.bodyWeight}; }
@media (max-width: 900px) {
  .hero-word { font-size: clamp(128px, 28vw, ${l(e.headingSize*230/325)}); }
  .detail-title { font-size: clamp(48px, 10vw, ${l(e.headingSize*70/325)}); }
}
@media (max-width: 560px) {
  .hero-word { font-size: calc(${b(e.headingSize/325)} * 38vw); }
}
`},Z="allow-downloads allow-forms allow-modals allow-popups allow-same-origin allow-scripts";function P({className:e="",customization:i,sourceUrl:t,srcDoc:n,style:s,title:a}){const[r,o]=w.useState(!1),d=w.useRef(null);return w.useEffect(()=>{E(d.current,i)},[i]),m.jsx("div",{className:`threeui-background landing-page-frame${e?` ${e}`:""}`,"data-state":r?"ready":"loading",style:{position:"relative",overflow:"hidden",background:"#080808",pointerEvents:"auto",...s},children:m.jsx("iframe",{ref:d,title:a,...n?{srcDoc:n}:{src:t},sandbox:Z,loading:"eager",onLoad:c=>{E(c.currentTarget,i),o(!0)},style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",border:0,background:"#080808"}})})}function y({recipe:e,title:i,sourceUrl:t,...n}){const[s,a]=D(n),r=V(e,s);return m.jsx(P,{...a,customization:r,title:i,sourceUrl:t})}function te(e){return m.jsx(y,{...e,recipe:q,title:"Kage — Where stillness reveals the unseen",sourceUrl:"./threeui/landing-pages/kage.html"})}function ie(e){return m.jsx(y,{...e,recipe:J,title:"Working Volumes — Seven Tools for Making",sourceUrl:"./threeui/landing-pages/complete-shelf-v2.html"})}function ne(e){return m.jsx(y,{...e,recipe:Q,title:"Field Manuals — Tools for Thought",sourceUrl:"./threeui/landing-pages/bestsellers-book-showcase.html"})}function se(e){return m.jsx(P,{...e,title:"Meng To — Singapore Sketchbook",sourceUrl:"./threeui/landing-pages/meng-to-sketchbook.html"})}function ae(e){return m.jsx(y,{...e,recipe:X,title:"Sylva — Into the living world",sourceUrl:"./threeui/landing-pages/inner-green-3d.html"})}export{ne as B,ie as C,te as K,se as M,ae as S};
