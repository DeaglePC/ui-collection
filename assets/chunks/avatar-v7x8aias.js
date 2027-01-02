import{r as y,j as e}from"./client-C42KW-Vk.js";import{s as t}from"./stage-i18n-CrbE8SK_.js";function T({name:r,src:a,size:i=32,shape:n,status:o,kind:s="person",seed:u,color:l,working:S,className:j,style:f,...m}){const[q,I]=y.useState(null),[A,b]=y.useState(null),d=s==="agent",z=L.includes(i)?i:32,E=n==="circle"||n==="square"?n:d?"square":"circle",c=(u??r??"").trim(),_=!!a&&q!==a,P=_&&A===a,h=r?.trim(),g=m["aria-label"]??(h?o&&p[o]?`${h}, ${p[o]}`:h:void 0);return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-avatar",precedence:"default",children:$}),e.jsxs("span",{className:["ui-avt",j].filter(Boolean).join(" "),"data-size":z,"data-shape":E,"data-kind":d?"agent":"person","data-hue":d||!c?void 0:C(c),"data-ready":P?"":void 0,"data-working":d&&S?"":void 0,role:g?"img":void 0,"aria-label":g,"aria-hidden":g?void 0:!0,style:d&&l?{"--ui-avt-mark":l,...f}:f,...m,children:[e.jsxs("span",{className:"ui-avt__face",children:[d?e.jsx(W,{cells:F(c||"agent")}):e.jsx(M,{name:r??""}),_&&e.jsx("img",{className:"ui-avt__img",src:a,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>b(a),onError:()=>I(a),ref:x=>{x?.complete&&x.naturalWidth>0&&b(a)}})]}),o&&p[o]&&e.jsx("span",{className:"ui-avt__status","data-status":o,"aria-hidden":"true"})]})]})}const L=[20,24,32,40],p={online:t?"online":"在线",away:t?"away":"离开",busy:t?"busy":"忙碌"},C=r=>{let a=7;for(const i of r)a=a*31+i.codePointAt(0)>>>0;return String(a%8)};let v;const w=r=>{if(v===void 0){const a=Intl.Segmenter;v=a?new a(void 0,{granularity:"grapheme"}):null}return v?Array.from(v.segment(r),a=>a.segment):Array.from(r)},k=/[\p{L}\p{N}]/u,N=new RegExp("\\p{Extended_Pictographic}|\\p{Regional_Indicator}","u"),B=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function R(r){const a=r.trim().split(/\s+/).filter(Boolean);if(!a.length)return"";const i=w(a[0])[0];if(i&&N.test(i)&&!k.test(i))return i;const n=a.filter((s,u,l)=>!(u>0&&u===l.length-1&&B.test(s))).map(s=>w(s).find(u=>k.test(u))).filter(s=>!!s);return n.length?(n.length>1?n[0]+n[n.length-1]:n[0]).toLocaleUpperCase():i??""}function M({name:r}){const a=R(r);return e.jsx("span",{className:"ui-avt__initials",dir:"auto","aria-hidden":"true",children:a||e.jsxs("svg",{className:"ui-avt__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),e.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})}const U=[0,120,240,120,240,360,240,360,480],F=r=>{let a=0;for(const i of r)a=a*31+i.charCodeAt(0)>>>0;for(let i=0;i<64;i++){const n=a>>i%26&63,o=[0,1,2].flatMap(s=>{const u=n>>s*2&1,l=n>>s*2+1&1;return[u,l,u]});if(o.filter(Boolean).length>=5)return o;a=a*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function W({cells:r}){return e.jsx("span",{className:"ui-avt__mark","aria-hidden":"true",children:r.map((a,i)=>e.jsx("i",{"data-on":a?"":void 0,style:{animationDelay:`${U[i]}ms`}},i))})}const $=`
/* Colors as variables – override them on .ui-avt or .ui-avt__group (see Theming in the docs) */
.ui-avt,
.ui-avt__group {
  --ui-avt-ink: var(--aui-ink, #171717);
  --ui-avt-text: #616161;
  --ui-avt-fill: var(--aui-subtle, #f0f0f0);
  --ui-avt-tile: var(--aui-surface, #ffffff);
  --ui-avt-edge: rgba(0, 0, 0, 0.1);
  --ui-avt-tile-low: #f7f7f8;
  /* The ring that cuts each avatar out of the one before – set it to the background the group sits on */
  --ui-avt-ring: var(--aui-surface, #ffffff);
  --ui-avt-mark: rgba(0, 96, 226, 0.78);
  --ui-avt-online: var(--aui-green, #5fc88a);
  --ui-avt-away: var(--aui-amber, #e8b000);
  --ui-avt-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avt-bg-l: 92%;
  --ui-avt-bg-s: 70%;
  --ui-avt-fg-l: 36%;
  --ui-avt-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avt[data-size="20"], .ui-avt__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avt[data-size="24"], .ui-avt__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avt[data-size="40"], .ui-avt__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avt {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avt__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avt-fill);
  color: var(--ui-avt-text);
}
/* Rounded squares keep the same curve at every size: 30% of the side */
.ui-avt[data-shape="square"] .ui-avt__face { border-radius: calc(var(--s) * 0.3); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avt[data-hue] .ui-avt__face {
  background: hsl(var(--h) var(--ui-avt-bg-s) var(--ui-avt-bg-l));
  color: hsl(var(--h) var(--ui-avt-fg-s) var(--ui-avt-fg-l));
}
.ui-avt[data-hue="0"] { --h: 214; }
.ui-avt[data-hue="1"] { --h: 152; }
.ui-avt[data-hue="2"] { --h: 40; }
.ui-avt[data-hue="3"] { --h: 22; }
.ui-avt[data-hue="4"] { --h: 330; }
.ui-avt[data-hue="5"] { --h: 268; }
.ui-avt[data-hue="6"] { --h: 174; }
.ui-avt[data-hue="7"] { --h: 196; }

.ui-avt__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avt__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded – they show while it loads and when it fails */
.ui-avt__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avt[data-ready] .ui-avt__img { opacity: 1; }
.ui-avt[data-ready] .ui-avt__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avt[data-ready] .ui-avt__face::after,
.ui-avt[data-kind="agent"] .ui-avt__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--ui-avt-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile with a soft lift */
.ui-avt[data-kind="agent"] .ui-avt__face { background: linear-gradient(var(--ui-avt-tile), var(--ui-avt-tile-low)); }
.ui-avt__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avt__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avt-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avt__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avt[data-working] .ui-avt__mark i { animation: ui-avt-pixel 1.2s ease-in-out infinite both; }
.ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avt-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avt__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avt-online);
  box-shadow: 0 0 0 1.5px var(--ui-avt-ring);
}
.ui-avt[data-shape="square"] .ui-avt__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avt__status[data-status="away"] { background: var(--ui-avt-away); }
.ui-avt__status[data-status="busy"] { background: var(--ui-avt-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avt__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avt__group > .ui-avt .ui-avt__face { box-shadow: 0 0 0 2px var(--ui-avt-ring); }
.ui-avt__group > :is(.ui-avt, .ui-avt__more) + :is(.ui-avt, .ui-avt__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avt__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avt-fill), var(--ui-avt-fill)), var(--ui-avt-ring);
  box-shadow: 0 0 0 2px var(--ui-avt-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  color: var(--ui-avt-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avt__more[data-shape="square"] { border-radius: calc(var(--s) * 0.3); }

@media (prefers-reduced-motion: reduce) {
  .ui-avt__img { transition: none; }
  .ui-avt__mark i { transition: none; }
  .ui-avt[data-working] .ui-avt__mark i { animation: none; }
  .ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avt, .ui-avt__group) {
  --ui-avt-ink: var(--aui-ink, #ededed);
  --ui-avt-text: #a1a1a6;
  --ui-avt-fill: var(--aui-subtle, #26262a);
  --ui-avt-tile: var(--aui-surface, #222226);
  --ui-avt-tile-low: #1b1b1e;
  --ui-avt-edge: rgba(255, 255, 255, 0.1);
  --ui-avt-ring: var(--aui-surface, #19191b);
  --ui-avt-mark: rgba(77, 141, 255, 0.85);
  --ui-avt-online: var(--aui-green, #7dcf9f);
  --ui-avt-away: var(--aui-amber, #e6c24d);
  --ui-avt-busy: var(--aui-red, #ff6b5f);
  --ui-avt-bg-l: 24%;
  --ui-avt-bg-s: 28%;
  --ui-avt-fg-l: 80%;
  --ui-avt-fg-s: 60%;
}
`;function V(){return e.jsx("div",{className:"stage",children:e.jsx(T,{items:[{id:"a",label:t?"Sample":"示例",value:"a",href:"#",name:t?"Sample":"示例",title:t?"Sample":"示例",text:t?"Preview text":"预览文字",status:"done",quote:t?"Preview":"预览"}],options:[{label:t?"Sample":"示例",value:"a"}],steps:[{id:"a",label:t?"Step 1":"一步"}],nodes:[{id:"a",label:t?"Sample":"示例",children:[]}],comments:[{id:"a",author:"Ada",body:t?"Preview":"预览",text:t?"Preview":"预览"}],notifications:[{id:"a",title:t?"Sample":"示例",body:t?"Preview":"预览"}],tips:[{title:t?"Sample":"示例",body:t?"Preview":"预览"}],logos:[t?"A":"甲",t?"B":"乙",t?"C":"丙"],testimonials:[{name:"Ada",quote:t?"Preview":"预览",role:t?"Design":"设计"}],links:[{label:t?"Sample":"示例",href:"#"}],columns:[{id:"a",header:t?"Column":"列",accessorKey:"a"}],data:[{a:t?"Sample":"示例"}],text:t?"Preview text":"预览文字",value:t?"Preview":"预览",label:t?"Sample":"示例",code:"const n = 1",title:t?"Title":"标题",placeholder:t?"Type here":"输入"})})}export{V as default};
