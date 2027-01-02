import{r as h,j as r}from"./client-C42KW-Vk.js";import{s}from"./stage-i18n-CrbE8SK_.js";const p=260,v=40;function $(a){return typeof a!="string"}function w(a,i){return((a.length+i)%2===0?1:-1)*.3}function N({scopes:a,record:i,className:b=""}){const[o,x]=h.useState(()=>Object.fromEntries(a.map(e=>[e.id,e.defaultShared??!0]))),g=h.useId(),f=e=>{x(n=>({...n,[e]:!n[e]}))},m={},d=a.filter(e=>o[e.id]).map(e=>e.label),c=a.filter(e=>!o[e.id]).map(e=>e.label),k=c.length===0?`${s?"Sharing everything below: ":"将分享以下全部内容，"}${d.join(", ")}${s?".":"。"}`:d.length===0?`${s?"Withholding everything below: ":"将隐藏以下全部内容，"}${c.join(", ")}${s?".":"。"}`:`${s?"Sharing ":"将分享 "}${d.join(", ")}${s?". Withholding ":"。隐藏 "}${c.join(", ")}${s?".":"。"}`;return r.jsxs("div",{className:`ns-lampblack w-full max-w-lg rounded-xl border border-border bg-surface ${b}`,children:[r.jsx("style",{children:`
        .ns-lampblack-bar {
          transition: transform ${p}ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ns-lampblack-glyph {
          transition: color ${p}ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ns-lampblack-thumb {
          transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .ns-lampblack-track {
          transition: background-color 200ms ease-out, border-color 200ms ease-out, box-shadow 200ms ease-out;
        }
        .ns-lampblack-track:hover {
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--foreground) 12%, transparent);
        }
        @media (prefers-reduced-motion: reduce) {
          .ns-lampblack-bar, .ns-lampblack-glyph, .ns-lampblack-thumb, .ns-lampblack-track {
            transition: none;
          }
        }
      `}),r.jsx("header",{className:"border-b border-border px-5 py-3",children:r.jsx("span",{className:"font-mono text-xs tracking-widest text-ns-muted",children:s?"DATA SHARING PREVIEW":"数据共享预览"})}),r.jsx("div",{className:"px-5 py-5 text-sm leading-[1.9] text-foreground",children:r.jsx("p",{children:i.map((e,n)=>{if(!$(e))return r.jsx("span",{children:e},n);const t=m[e.scope]??0;m[e.scope]=t+1;const l=!o[e.scope],j=e.kind??e.scope,u=t*v,y=w(e.text,t);return r.jsxs("span",{className:"relative inline-block whitespace-nowrap rounded-[3px] px-[2px] align-baseline",children:[r.jsx("span",{"aria-hidden":l,className:"ns-lampblack-glyph relative z-0",style:{color:l?"transparent":"var(--foreground)",transitionDelay:`${u}ms`},children:e.text}),l&&r.jsx("span",{className:"sr-only",children:`${s?"[withheld: ":"［已隐藏 "}${j}${s?"]":"］"}`}),r.jsx("span",{"aria-hidden":!0,"data-lampblack-bar":e.scope,"data-withheld":l?"true":"false",className:"ns-lampblack-bar absolute inset-0 z-10 rounded-[2px] bg-foreground",style:{transform:`rotate(${y}deg) scaleX(${l?1:0})`,transformOrigin:"left center",transitionDelay:`${u}ms`}})]},n)})})}),r.jsx("div",{className:"border-t border-border px-5 py-2",children:a.map(e=>{const n=`${g}-${e.id}-label`,t=o[e.id];return r.jsxs("div",{className:"flex items-start justify-between gap-4 py-2.5 first:pt-3 last:pb-3",children:[r.jsxs("div",{className:"min-w-0",children:[r.jsx("div",{id:n,className:"text-sm text-foreground",children:e.label}),e.hint&&r.jsx("div",{className:"mt-0.5 text-xs text-ns-muted",children:e.hint})]}),r.jsx("button",{type:"button",role:"switch","aria-checked":t,"aria-labelledby":n,"data-lampblack-switch":e.id,onClick:()=>f(e.id),className:"ns-lampblack-track relative h-5 w-9 shrink-0 rounded-full border border-border p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ns-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",style:{backgroundColor:t?"var(--ns-accent)":"var(--border)",borderColor:t?"var(--ns-accent)":"var(--border)"},children:r.jsx("span",{"aria-hidden":!0,className:"ns-lampblack-thumb block h-4 w-4 rounded-full bg-background",style:{transform:t?"translateX(16px)":"translateX(0)"}})})]},e.id)})}),r.jsx("p",{"aria-live":"polite",className:"border-t border-border px-5 py-3 text-xs text-ns-muted",children:k})]})}function z(){return r.jsx("div",{className:"ns-stage",children:r.jsx(N,{scopes:[{id:"a",label:s?"Sample":"示例"},{id:"b",label:s?"Second item":"第二项"}],record:[s?"Sample":"示例",{text:s?"Secondary placeholder description text.":"第二段用来占位的说明。",scope:s?"Second item":"第二项"}]})})}export{z as default};
