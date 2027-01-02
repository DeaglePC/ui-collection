import{r as o,j as e}from"./client-C42KW-Vk.js";import{s as a}from"./stage-i18n-CrbE8SK_.js";const w={name:"",description:"",category:"",price:"",compare:"",currency:"USD",images:[],publish:!0,guest:!0,inventory:!1,email:!1},C=["General","Pricing","Files","Settings"];function U({open:x,onClose:k,onPublish:N,storageKey:u="mantra.addProduct.draft"}){const[n,m]=o.useState(1),[t,c]=o.useState(w),[z,b]=o.useState({}),[v,S]=o.useState(null),[p,j]=o.useState("edit"),[F,y]=o.useState(!1),g=o.useRef(null);if(o.useEffect(()=>{if(x)try{const r=localStorage.getItem(u);r&&(c({...w,...JSON.parse(r)}),h("Draft restored"))}catch{}},[x,u]),o.useEffect(()=>()=>{g.current&&clearTimeout(g.current)},[]),!x)return null;function h(r,s=!1){S({msg:r,error:s}),g.current&&clearTimeout(g.current),g.current=setTimeout(()=>S(null),1800)}function D(r){return r===1&&!t.name.trim()?(b({name:!0}),h("Name is required",!0),!1):r===2&&(!t.price||Number(t.price)<=0)?(b({price:!0}),h("Enter a valid price",!0),!1):!0}function T(r){if(r<=n){m(r);return}D(n)&&m(n+1)}function L(){D(n)&&(n<C.length?m(n+1):Y())}function E(){localStorage.setItem(u,JSON.stringify(t)),h("Draft saved")}async function Y(){j("publishing"),await new Promise(r=>setTimeout(r,900)),localStorage.removeItem(u),await N?.(t),j("done")}function P(){(p==="done"||confirm("Discard this product?"))&&(localStorage.removeItem(u),c(w),m(1),j("edit"),b({}),k())}function l(r,s){c(i=>({...i,[r]:s})),z[r]&&b(i=>({...i,[r]:!1}))}function I(r){r&&[...r].forEach(s=>{if(!s.type.startsWith("image/"))return;if(t.images.length>=10){h("Max 10 images",!0);return}const i=new FileReader;i.onload=()=>{c(f=>({...f,images:[...f.images,{name:s.name,data:i.result}]}))},i.readAsDataURL(s)})}const B=n===C.length,M=p==="publishing"?a?"Publishing…":"正在发布…":B?a?"Publish product":"发布产品":a?"Next step →":"下一步 →";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:$}),e.jsxs("div",{className:"apm-scrim",children:[e.jsx("div",{className:"apm-modal",role:"dialog","aria-modal":"true","aria-labelledby":"apm-title",children:e.jsxs("div",{className:"apm-inner",children:[e.jsxs("div",{className:"apm-header",children:[e.jsx("div",{className:"apm-brand-mark",children:e.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),e.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),e.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]})}),e.jsxs("div",{className:"apm-header-text",children:[e.jsx("div",{className:"apm-title",id:"apm-title",children:a?"Add Product":"添加商品"}),e.jsx("div",{className:"apm-subtitle",children:a?"Add a new product to your store.":"为店铺添加一件新商品。"})]}),e.jsx("button",{className:"apm-close",onClick:P,"aria-label":a?"Close":"关闭",children:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:[e.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),e.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),p!=="done"&&e.jsx("div",{className:"apm-stepper",children:C.map((r,s)=>{const i=s+1,f=i===n?"active":i<n?"done":"";return e.jsxs("div",{className:`apm-step ${f}`,onClick:()=>T(i),children:[e.jsx("span",{className:"apm-step-num",children:i<n?"":i}),r]},r)})}),e.jsx("div",{className:"apm-panels",children:p==="done"?e.jsx("div",{className:"apm-panel",children:e.jsxs("div",{className:"apm-success",children:[e.jsx("div",{className:"apm-success-icon",children:e.jsx("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})})}),e.jsx("div",{className:"apm-success-title",children:a?"Product added":"商品已添加"}),e.jsx("div",{className:"apm-success-desc",children:a?"Your product is live on the store.":"商品已在店铺上架。"}),e.jsxs("dl",{className:"apm-summary",children:[e.jsx("dt",{children:a?"Name":"姓名"}),e.jsx("dd",{children:t.name}),e.jsx("dt",{children:a?"Price":"价格"}),e.jsxs("dd",{children:[t.currency," ",Number(t.price).toFixed(2),t.compare&&e.jsxs("span",{className:"apm-compare",children:[" ",t.currency," ",Number(t.compare).toFixed(2)]})]}),e.jsx("dt",{children:a?"Images":"图片"}),e.jsxs("dd",{children:[t.images.length,a?" attached":" 已附加"]}),e.jsx("dt",{children:a?"Published":"已发布"}),e.jsx("dd",{children:t.publish?a?"Yes, live now":"是，立即上架":a?"Draft only":"仅保存草稿"})]})]})}):n===1?e.jsxs("div",{className:"apm-panel",children:[e.jsxs("div",{className:"apm-form-panel",children:[e.jsxs(d,{label:a?"Name":"姓名",required:!0,children:[e.jsx("input",{className:`apm-input ${z.name?"error":""}`,value:t.name,onChange:r=>l("name",r.target.value),placeholder:a?"e.g. Universal Design System":"例如，通用设计系统"}),e.jsx("div",{className:"apm-help",children:a?"Give your product a short and clear name.":"为商品取一个简短清楚的名称。"})]}),e.jsxs(d,{label:a?"Description":"描述",children:[e.jsx("textarea",{className:"apm-textarea",value:t.description,onChange:r=>l("description",r.target.value),placeholder:a?"Powerful Figma Design System for creating landing pages, websites and dashboards.":"适合创建落地页、网站和数据看板的 Figma 设计系统。"}),e.jsx("div",{className:"apm-help",children:a?"Give your product a short and clear description.":"用几句话清楚介绍商品。"})]}),e.jsx(d,{label:a?"Category":"分类",children:e.jsxs("select",{className:"apm-input",value:t.category,onChange:r=>l("category",r.target.value),children:[e.jsx("option",{value:"",children:a?"Select a category…":"选择分类…"}),["Design System","Template","Icons","Illustrations","Font","Other"].map(r=>e.jsx("option",{children:r},r))]})})]}),e.jsx("div",{className:"apm-bottom-help",children:a?"Set the basics that appear on the product page and search results.":"设置商品页和搜索结果中显示的基本信息。"})]}):n===2?e.jsxs("div",{className:"apm-panel",children:[e.jsxs("div",{className:"apm-form-panel",children:[e.jsxs("div",{className:"apm-row-2",children:[e.jsxs(d,{label:a?"Price":"价格",required:!0,children:[e.jsxs("div",{className:"apm-price-wrap",children:[e.jsx("span",{className:"apm-prefix",children:"$"}),e.jsx("input",{className:`apm-input ${z.price?"error":""}`,type:"number",step:"0.01",min:"0",value:t.price,onChange:r=>l("price",r.target.value),placeholder:"49.00"})]}),e.jsx("div",{className:"apm-help",children:a?"Base list price.":"基础售价。"})]}),e.jsxs(d,{label:a?"Compare-at":"原价",children:[e.jsxs("div",{className:"apm-price-wrap",children:[e.jsx("span",{className:"apm-prefix",children:"$"}),e.jsx("input",{className:"apm-input",type:"number",step:"0.01",min:"0",value:t.compare,onChange:r=>l("compare",r.target.value),placeholder:"79.00"})]}),e.jsx("div",{className:"apm-help",children:a?"Shows as strikethrough.":"将以删除线显示。"})]})]}),e.jsx(d,{label:a?"Currency":"货币",children:e.jsx("select",{className:"apm-input",value:t.currency,onChange:r=>l("currency",r.target.value),children:["USD","EUR","GBP","INR","JPY"].map(r=>e.jsx("option",{children:r},r))})})]}),e.jsx("div",{className:"apm-bottom-help",children:a?"Buyers see the base price; compare-at renders next to it as strikethrough.":"顾客会看到基础售价，旁边以删除线标明原价。"})]}):n===3?e.jsxs("div",{className:"apm-panel",children:[e.jsx("div",{className:"apm-form-panel",children:e.jsxs(d,{label:a?"Product images":"商品图片",children:[e.jsxs("label",{className:`apm-dropzone ${F?"drag":""}`,onDragEnter:r=>{r.preventDefault(),y(!0)},onDragOver:r=>{r.preventDefault(),y(!0)},onDragLeave:()=>y(!1),onDrop:r=>{r.preventDefault(),y(!1),I(r.dataTransfer.files)},children:[e.jsx("div",{className:"apm-dd-icon",children:e.jsxs("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"15",rx:"2"}),e.jsx("circle",{cx:"8",cy:"8",r:"1.5"}),e.jsx("polyline",{points:"21 12 16 7 7 16"}),e.jsx("line",{x1:"12",y1:"18",x2:"12",y2:"23"}),e.jsx("polyline",{points:"9 21 12 18 15 21"})]})}),e.jsx("div",{className:"apm-dd-text",children:a?"Drop your images here, or":"将图片拖到这里，或"}),e.jsx("span",{className:"apm-dd-btn",children:a?"Click to browse":"点击浏览"}),e.jsx("input",{type:"file",accept:"image/*",multiple:!0,hidden:!0,onChange:r=>I(r.target.files)})]}),t.images.length>0&&e.jsx("div",{className:"apm-preview-grid",children:t.images.map((r,s)=>e.jsx("div",{className:"apm-preview",style:{backgroundImage:`url("${r.data}")`},children:e.jsx("button",{className:"apm-preview-remove",type:"button",onClick:()=>c(i=>({...i,images:i.images.filter((f,O)=>O!==s)})),children:"×"})},s))})]})}),e.jsxs("div",{className:"apm-bottom-help",children:[a?"Add up to 10 images. Used in checkout, email and social sharing. ":"最多添加 10 张图片，用于结账页面、邮件和社交分享。 ",t.images.length,a?"/10 selected.":"/10 项已选。"]})]}):e.jsxs("div",{className:"apm-panel",children:[e.jsx("div",{className:"apm-form-panel",children:[["publish","Publish immediately","Product is visible in the storefront on save."],["guest","Allow guest checkout","Buyers can purchase without an account."],["inventory","Track inventory","Deduct stock automatically on purchase."],["email","Send launch email","Notify subscribers when this product goes live."]].map(([r,s,i])=>e.jsxs("div",{className:"apm-toggle-row",children:[e.jsxs("div",{children:[e.jsx("div",{className:"apm-toggle-name",children:s}),e.jsx("div",{className:"apm-toggle-desc",children:i})]}),e.jsx("div",{className:`apm-toggle ${t[r]?"on":""}`,onClick:()=>l(r,!t[r]),role:"switch","aria-checked":t[r]})]},r))}),e.jsx("div",{className:"apm-bottom-help",children:a?"These settings can be changed later from the product's settings tab.":"稍后也可以到商品设置中更改这些选项。"})]})}),e.jsx("div",{className:"apm-footer",children:p==="done"?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"apm-btn apm-btn-draft",onClick:()=>{c(w),m(1),j("edit")},children:a?"Add another":"继续添加"}),e.jsx("button",{className:"apm-btn apm-btn-primary",onClick:P,children:a?"View product →":"查看商品 →"})]}):e.jsxs(e.Fragment,{children:[n>1&&e.jsx("button",{className:"apm-btn apm-btn-back",onClick:()=>m(n-1),children:a?"← Back":"← 返回"}),e.jsx("button",{className:"apm-btn apm-btn-draft",onClick:E,disabled:p==="publishing",children:a?"Save as draft":"保存为草稿"}),e.jsx("button",{className:"apm-btn apm-btn-primary",onClick:L,disabled:p==="publishing",children:M})]})})]})}),v&&e.jsxs("div",{className:"apm-toast show",children:[e.jsx("span",{className:"apm-tick",style:{color:v.error?"var(--apm-red)":"var(--apm-green-fg)"},children:v.error?"!":"✓"}),e.jsx("span",{children:v.msg})]})]})]})}function d({label:x,required:k,children:N}){return e.jsxs("div",{className:"apm-form-group",children:[e.jsxs("label",{className:"apm-label",children:[x,k&&e.jsx("span",{className:"apm-req",children:" *"})]}),N]})}const $=`
:root {
  --apm-card-bg: #ffffff;
  --apm-border: #ececf1;
  --apm-border-strong: #dedee5;
  --apm-divider: #f2f2f5;
  --apm-text: #0f1114;
  --apm-muted: #7a7d85;
  --apm-brand-50: #eaf0ff;
  --apm-brand-500: #3358df;
  --apm-brand-600: #2949c2;
  --apm-green-bg: #dcf7e3;
  --apm-green-fg: #16a34a;
  --apm-red: #ef4444;
  --apm-chip-bg: #efefef;
}
.apm-scrim {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.35);
  display: flex; align-items: center; justify-content: center;
  padding: 20px; z-index: 1000;
  font-family: 'Inter', system-ui, sans-serif;
  color: var(--apm-text);
}
.apm-modal {
  background: var(--apm-card-bg); border-radius: 18px;
  width: 100%; max-width: 480px; max-height: calc(100vh - 40px);
  position: relative; overflow: hidden;
  display: flex; flex-direction: column;
  box-shadow: 0 24px 60px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.06);
}
.apm-modal::before {
  content: ''; position: absolute; inset: 0 0 auto 0; height: 140px;
  background-image:
    linear-gradient(to right, var(--apm-divider) 1px, transparent 1px),
    linear-gradient(to bottom, var(--apm-divider) 1px, transparent 1px);
  background-size: 20px 20px;
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 0%, transparent 100%);
  pointer-events: none;
}
.apm-inner { position: relative; padding: 20px 24px 22px; display: flex; flex-direction: column; min-height: 0; flex: 1; }
.apm-header { display: flex; gap: 12px; margin-bottom: 14px; flex-shrink: 0; }
.apm-brand-mark {
  width: 40px; height: 40px; border-radius: 11px;
  background: linear-gradient(180deg, var(--apm-brand-500) 0%, var(--apm-brand-600) 100%);
  display: flex; align-items: center; justify-content: center;
  color: #fff; flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(51,88,223,0.35), inset 0 -1px 0 rgba(0,0,0,0.1);
}
.apm-header-text { flex: 1; padding-top: 2px; }
.apm-title { font-size: 17px; font-weight: 600; letter-spacing: -0.3px; }
.apm-subtitle { font-size: 12.5px; color: var(--apm-muted); margin-top: 2px; }
.apm-close {
  background: transparent; border: none;
  width: 30px; height: 30px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: var(--apm-muted); cursor: pointer;
  align-self: flex-start; transition: background 0.15s;
}
.apm-close:hover { background: var(--apm-divider); color: var(--apm-text); }
.apm-stepper {
  background: var(--apm-chip-bg); border-radius: 12px;
  padding: 5px; display: flex; gap: 4px;
  margin-bottom: 14px; flex-shrink: 0;
}
.apm-step {
  flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
  padding: 7px 6px; border-radius: 8px;
  font-size: 11.5px; font-weight: 500; color: #4b4f57;
  cursor: pointer; user-select: none; transition: all 0.2s;
}
.apm-step:hover { color: var(--apm-text); }
.apm-step.active { background: #fff; color: var(--apm-text); box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
.apm-step.done { color: var(--apm-brand-600); }
.apm-step-num {
  width: 18px; height: 18px; border-radius: 50%;
  background: var(--apm-border-strong); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: 9px; font-weight: 700; font-variant-numeric: tabular-nums;
  transition: all 0.2s;
}
.apm-step.active .apm-step-num { background: var(--apm-brand-500); }
.apm-step.done .apm-step-num { background: var(--apm-green-fg); }
.apm-step.done .apm-step-num::after { content: '✓'; font-size: 10px; }
.apm-panels { flex: 1; min-height: 0; overflow-y: auto; margin: 0 -6px; padding: 0 6px; }
.apm-panels::-webkit-scrollbar { width: 6px; }
.apm-panels::-webkit-scrollbar-thumb { background: var(--apm-border-strong); border-radius: 3px; }
.apm-panel { animation: apmFadeIn 0.25s ease; }
@keyframes apmFadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
.apm-form-panel { border: 1px solid var(--apm-border); border-radius: 12px; padding: 14px; margin-bottom: 10px; }
.apm-form-group { margin-bottom: 12px; }
.apm-form-group:last-child { margin-bottom: 0; }
.apm-label { display: block; font-size: 12px; font-weight: 600; color: var(--apm-text); margin-bottom: 6px; }
.apm-req { color: var(--apm-red); }
.apm-input, .apm-textarea {
  width: 100%; background: #fff;
  border: 1px solid var(--apm-border-strong); border-radius: 8px;
  padding: 9px 11px; font-size: 13px; font-family: inherit; color: var(--apm-text);
  outline: none; transition: border-color 0.15s, box-shadow 0.15s;
}
.apm-input:focus, .apm-textarea:focus { border-color: var(--apm-brand-500); box-shadow: 0 0 0 3px rgba(51,88,223,0.18); }
.apm-input.error { border-color: var(--apm-red); }
.apm-input.error:focus { box-shadow: 0 0 0 3px rgba(239,68,68,0.15); }
.apm-textarea { resize: none; min-height: 56px; line-height: 1.4; }
.apm-help { font-size: 11px; color: var(--apm-muted); margin-top: 5px; }
.apm-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.apm-price-wrap { position: relative; }
.apm-price-wrap .apm-prefix { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: var(--apm-muted); font-size: 13px; pointer-events: none; }
.apm-price-wrap .apm-input { padding-left: 24px; }
.apm-dropzone {
  border: 1.5px dashed var(--apm-border-strong); border-radius: 10px;
  padding: 20px 14px; text-align: center; background: #fafafb;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  cursor: pointer; transition: all 0.2s;
}
.apm-dropzone.drag { border-color: var(--apm-brand-500); background: var(--apm-brand-50); }
.apm-dd-icon { color: var(--apm-brand-500); }
.apm-dd-text { font-size: 12px; color: var(--apm-muted); }
.apm-dd-btn {
  background: #fff; border: 1px solid var(--apm-border-strong); border-radius: 7px;
  padding: 6px 12px; font-size: 11.5px; font-weight: 500; color: var(--apm-text);
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}
.apm-preview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 8px; margin-top: 12px; }
.apm-preview { aspect-ratio: 1; border-radius: 8px; background: var(--apm-divider); background-size: cover; background-position: center; position: relative; overflow: hidden; }
.apm-preview-remove {
  position: absolute; top: 4px; right: 4px;
  width: 18px; height: 18px; border-radius: 50%;
  background: rgba(0,0,0,0.6); color: #fff; border: none;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; font-size: 12px; line-height: 1;
}
.apm-toggle-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 0; border-top: 1px solid var(--apm-divider);
}
.apm-toggle-row:first-child { border-top: none; padding-top: 0; }
.apm-toggle-name { font-size: 13px; font-weight: 500; }
.apm-toggle-desc { font-size: 11px; color: var(--apm-muted); margin-top: 2px; }
.apm-toggle {
  width: 34px; height: 20px; border-radius: 999px;
  background: var(--apm-border-strong); position: relative; cursor: pointer;
  transition: background 0.2s; flex-shrink: 0;
}
.apm-toggle::after {
  content: ''; position: absolute; left: 2px; top: 2px;
  width: 16px; height: 16px; border-radius: 50%; background: #fff;
  transition: transform 0.2s; box-shadow: 0 1px 2px rgba(0,0,0,0.15);
}
.apm-toggle.on { background: var(--apm-brand-500); }
.apm-toggle.on::after { transform: translateX(14px); }
.apm-bottom-help { font-size: 11px; color: var(--apm-muted); margin: -4px 0 0; line-height: 1.4; }
.apm-success { text-align: center; padding: 12px 8px 4px; }
.apm-success-icon {
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--apm-green-bg); color: var(--apm-green-fg);
  margin: 0 auto 14px; display: flex; align-items: center; justify-content: center;
  animation: apmPop 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes apmPop { 0% { transform: scale(0); } 100% { transform: scale(1); } }
.apm-success-title { font-size: 18px; font-weight: 600; }
.apm-success-desc { font-size: 12.5px; color: var(--apm-muted); margin-top: 6px; }
.apm-summary {
  margin: 18px 0 0; padding: 14px; background: var(--apm-divider);
  border-radius: 10px; text-align: left; font-size: 12px;
}
.apm-summary dt { color: var(--apm-muted); font-weight: 500; margin-top: 6px; }
.apm-summary dt:first-child { margin-top: 0; }
.apm-summary dd { color: var(--apm-text); font-weight: 600; margin: 2px 0 0; }
.apm-compare { color: var(--apm-muted); font-weight: 500; text-decoration: line-through; }
.apm-footer { display: flex; gap: 8px; margin-top: 12px; padding-top: 4px; flex-shrink: 0; }
.apm-btn {
  padding: 10px 16px; border-radius: 9px;
  font-size: 12.5px; font-weight: 600; cursor: pointer; border: none;
  font-family: inherit; transition: all 0.15s;
  display: flex; align-items: center; justify-content: center; gap: 6px;
}
.apm-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.apm-btn-draft { background: var(--apm-chip-bg); color: var(--apm-text); }
.apm-btn-draft:hover:not(:disabled) { background: var(--apm-border-strong); }
.apm-btn-primary { background: var(--apm-brand-500); color: #fff; flex: 1; }
.apm-btn-primary:hover:not(:disabled) { background: var(--apm-brand-600); }
.apm-btn-back { background: transparent; color: var(--apm-muted); }
.apm-btn-back:hover:not(:disabled) { color: var(--apm-text); background: var(--apm-divider); }
.apm-toast {
  position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%) translateY(20px);
  background: #0f1114; color: #fff;
  padding: 10px 16px; border-radius: 10px;
  font-size: 12.5px; font-weight: 500;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  opacity: 0; transition: all 0.25s; z-index: 1001; pointer-events: none;
  display: flex; align-items: center; gap: 8px;
}
.apm-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
@media (max-width: 520px) {
  .apm-modal { max-width: 100%; }
  .apm-inner { padding: 18px 18px 20px; }
  .apm-title { font-size: 16px; }
  .apm-step { font-size: 0; }
  .apm-step-num { margin: 0 auto; }
}
@media (max-width: 380px) { .apm-row-2 { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) {
  .apm-panel, .apm-success-icon, .apm-toast { animation: none !important; transition: none !important; }
}
`;function R(){return e.jsx("div",{className:"stage",children:e.jsx(U,{items:[{id:"1",title:a?"Quick Start":"快速上手",label:a?"Overview":"概览",value:"1",content:a?"Interactive content preview.":"第一段交互内容预览。",description:a?"Lightweight, smooth, zero bloat.":"轻量、流畅、无多余依赖。",name:a?"Xia Lin":"林夏"},{id:"2",title:a?"Motion Craft":"动效细节",label:a?"Motion":"动效",value:"2",content:a?"Critically damped spring motion.":"弹簧阻尼曲线平滑过渡。",description:a?"Built around natural physics.":"遵循物理运动节奏。",name:a?"Ning Zhou":"周宁"},{id:"3",title:a?"Open Source":"开源可追溯",label:a?"Source code":"源码",value:"3",content:a?"Full MIT attribution preserved.":"所有代码保留完整 MIT 声明。",description:a?"Copy directly into your project.":"一键复制到项目中。",name:a?"He":"阿禾"}],text:a?"Yuanji · Open-source UI":"源集 · 开源 UI 美学",target:2048,label:a?"Interactive Demo":"交互示例",name:"preview_task",data:[18,34,28,52,46,68,61,84],images:["./previews/fx-a.svg","./previews/fx-b.svg"],children:a?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{R as default};
