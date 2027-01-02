import{r as l,j as a}from"./client-C42KW-Vk.js";import{s as e}from"./stage-i18n-CrbE8SK_.js";const w="cubic-bezier(0.16, 1, 0.3, 1)";function F(t){const o=new Map;for(const s of t){const c=o.get(s.paragraph)??[];c.push(s),o.set(s.paragraph,c)}return Array.from(o.keys()).sort((s,c)=>s-c).map(s=>o.get(s))}function O({versions:t=U,runs:o=V,depth:s,defaultDepth:c=0,onDepthChange:f,onRestore:y,label:k=e?"Scrape depth":"刮削深度",className:$=""}){const[A,j]=l.useState(c),d=s??A,[x,p]=l.useState(null),[N,S]=l.useState(new Set),[M,P]=l.useState(""),R=l.useRef(null),z=l.useMemo(()=>F(o),[o]),v=Math.max(0,t.length-1),h=t[d]??t[t.length-1],g=t.length-d,D=h?`${e?"Version ":"版本 "}${g}${e?" of ":" / "}${t.length}${e?", saved by ":"，由 "}${h.author}${e?", ":" 保存，"}${h.savedAt}`:`${e?"Version ":"版本 "}${g}${e?" of ":" / "}${t.length}`,C=l.useCallback(n=>{const i=Math.min(v,Math.max(0,n));f?.(i),s===void 0&&j(i);const r=new Set;for(const b of o)b.revealedAt!==void 0&&i>=b.revealedAt&&r.add(b.paragraph);const u=r.size,m=t[i]??t[t.length-1];P(`${e?"Showing version ":"正在显示第 "}${t.length-i}${e?" of ":" 个版本，共 "}${t.length}${e?"":" 个版本"}`+(m?`, saved by ${m.author}`:"")+`: ${u} paragraph${u===1?"":"s"} differ.`)},[v,f,s,o,t]),I=n=>{C(n.target.valueAsNumber)},B=n=>p(n),T=()=>p(null),E=n=>{S(i=>{const r=new Set(i);return r.add(n),r}),p(null),y?.(n)};return a.jsxs("div",{className:`flex items-stretch gap-5 ${$}`,children:[a.jsx("style",{children:q}),a.jsxs("div",{className:"ns-vellum-rail relative w-8 shrink-0","data-vellum-rail":"",children:[a.jsx("div",{className:"ns-vellum-ticks pointer-events-none absolute inset-y-1 left-1/2 flex -translate-x-1/2 flex-col justify-between",children:t.map((n,i)=>a.jsx("span",{className:"ns-vellum-tick","data-crossed":i<=d||void 0},n.id))}),a.jsx("input",{ref:R,type:"range",min:0,max:v,step:1,value:d,onChange:I,"aria-label":k,"aria-valuetext":D,className:"ns-vellum-range"})]}),a.jsxs("div",{className:"min-w-0 flex-1",children:[a.jsx("p",{"aria-live":"polite",className:"mb-3 font-mono text-[11px] tabular-nums text-ns-muted",children:M||`${e?"Showing version ":"正在显示第 "}${g}${e?" of ":" 版，共 "}${t.length}${e?".":" 版。"}`}),a.jsx("div",{className:"ns-vellum-doc space-y-4 text-sm leading-relaxed text-foreground",style:{"--scrape-depth":d},children:z.map((n,i)=>a.jsx("p",{children:n.map(r=>{if(!r.ghost||r.revealedAt===void 0)return a.jsx("span",{children:r.current},r.id);const u=N.has(r.id),m=u||d>=r.revealedAt;return a.jsxs("span",{className:"ns-vellum-run","data-restored":u||void 0,style:{"--rd":r.revealedAt},children:[a.jsx("span",{className:"ns-vellum-run-current",children:r.current}),m&&a.jsxs("span",{className:"ns-vellum-ghost-wrap",children:[a.jsxs("span",{className:"ns-vellum-run-fade",children:[a.jsx("span",{className:"ns-vellum-badge","aria-hidden":"true",children:r.overwrittenBy}),a.jsx("span",{children:r.ghost})]}),!u&&(x===r.id?a.jsxs("span",{className:"ns-vellum-confirm",role:"group","aria-label":`${e?"Confirm restoring the text ":"确认恢复 "}${r.overwrittenBy}${e?" overwrote here":" 在这里覆盖的文字"}`,children:[a.jsx("button",{type:"button","data-restore-confirm":"",onClick:()=>E(r.id),className:"ns-vellum-btn ns-vellum-btn-accent",children:e?"Restore":"恢复"}),a.jsx("button",{type:"button",onClick:T,className:"ns-vellum-btn",children:e?"Cancel":"取消"})]}):a.jsx("button",{type:"button","data-restore-trigger":"","aria-expanded":x===r.id,"aria-label":`${e?"Restore the text ":"恢复 "}${r.overwrittenBy}${e?" overwrote here":" 在这里覆盖的文字"}`,onClick:()=>B(r.id),className:"ns-vellum-btn",children:e?"Restore":"恢复"}))]})]},r.id)})},i))})]})]})}const U=[{id:"v9",author:"Dan Okafor",initial:"D",savedAt:"Today 09:14"},{id:"v8",author:"Priya Nair",initial:"P",savedAt:"Yesterday 17:40"},{id:"v7",author:"Priya Nair",initial:"P",savedAt:"Yesterday 11:02"},{id:"v6",author:"Mo Farouk",initial:"M",savedAt:"Tue 16:20"},{id:"v5",author:"Dan Okafor",initial:"D",savedAt:"Tue 09:55"},{id:"v4",author:"Mo Farouk",initial:"M",savedAt:"Mon 14:02"},{id:"v3",author:"Dan Okafor",initial:"D",savedAt:"Mon 08:30"},{id:"v2",author:"Priya Nair",initial:"P",savedAt:"Fri 15:11"},{id:"v1",author:"Mo Farouk",initial:"M",savedAt:"Fri 09:00"}],V=[{id:"r1",paragraph:0,current:e?"The onboarding flow should ":"新手引导流程应该 "},{id:"r2",paragraph:0,current:e?"greet returning users by first name and ":"直呼回访用户的名字表示欢迎，并 ",ghost:e?"show a generic welcome banner and ":"显示通用欢迎横幅，并 ",revealedAt:0,overwrittenBy:"D"},{id:"r3",paragraph:0,current:e?"skip the tutorial for anyone who has completed it before.":"允许已经完成过教程的用户跳过。"},{id:"r4",paragraph:1,current:e?"Rate limiting: ":"请求频率限制 "},{id:"r5",paragraph:1,current:e?"120 requests per minute per API key, ":"每个 API 密钥每分钟 120 次请求， ",ghost:e?"60 requests per minute per API key, ":"每个 API 密钥每分钟 60 次请求， ",revealedAt:2,overwrittenBy:"P"},{id:"r6",paragraph:1,current:e?"with a ":"并 "},{id:"r7",paragraph:1,current:e?"soft warning at 80%":"在达到 80% 时提示",ghost:e?"hard cutoff with no warning":"达到上限时直接停止且不提前提示",revealedAt:5,overwrittenBy:"M"},{id:"r8",paragraph:1,current:e?" of the limit.":" 。"},{id:"r9",paragraph:2,current:"Refunds process "},{id:"r10",paragraph:2,current:"automatically within 24 hours",ghost:"manually, reviewed by support",revealedAt:6,overwrittenBy:"D"},{id:"r11",paragraph:2,current:" of the cancellation request."}],q=`
.ns-vellum-rail{ height: 15rem; }
.ns-vellum-ticks{ z-index: 0; }
.ns-vellum-tick{
  width: 10px;
  height: 1px;
  background: var(--border);
  transition: background-color 200ms ease, height 200ms ease;
}
.ns-vellum-tick[data-crossed]{
  height: 2px;
  background: var(--foreground);
}

.ns-vellum-range{
  position: relative;
  z-index: 1;
  writing-mode: vertical-lr;
  width: 8px;
  height: 100%;
  margin: 0 auto;
  appearance: none;
  -webkit-appearance: none;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
}
.ns-vellum-range:focus-visible{
  outline: 2px solid var(--ns-accent);
  outline-offset: 3px;
  border-radius: 6px;
}
.ns-vellum-range::-webkit-slider-runnable-track{
  width: 2px;
  background: transparent;
}
.ns-vellum-range::-moz-range-track{
  width: 2px;
  background: transparent;
}
.ns-vellum-range::-webkit-slider-thumb{
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: var(--background);
  border: 2px solid var(--foreground);
  margin-left: -6px;
}
.ns-vellum-range::-moz-range-thumb{
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: var(--background);
  border: 2px solid var(--foreground);
}
.ns-vellum-range:hover::-webkit-slider-thumb,
.ns-vellum-range:focus-visible::-webkit-slider-thumb,
.ns-vellum-range:active::-webkit-slider-thumb{
  border-color: var(--ns-accent);
}
.ns-vellum-range:hover::-moz-range-thumb,
.ns-vellum-range:focus-visible::-moz-range-thumb,
.ns-vellum-range:active::-moz-range-thumb{
  border-color: var(--ns-accent);
}

.ns-vellum-run{
  --show: clamp(0, calc(var(--scrape-depth, 0) - var(--rd, 0) + 1), 1);
}

.ns-vellum-run-current{
  color: color-mix(in srgb, var(--foreground) calc(100% - var(--show) * 65%), var(--ns-muted) calc(var(--show) * 65%));
  opacity: calc(1 - var(--show) * 0.65);
  transition: opacity 420ms ease, color 420ms ease;
}
.ns-vellum-run[data-restored]  .ns-vellum-run-current{
  opacity: 0;
  transition-duration: 500ms;
  transition-timing-function: ${w};
}

.ns-vellum-run-fade{
  color: var(--foreground);
  opacity: calc(var(--show) * 0.6);
  filter: blur(calc(var(--show) * 0.5px));
  transition: opacity 420ms ease, filter 420ms ease;
}
@starting-style{
  .ns-vellum-run-fade{ opacity: 0; filter: blur(0px); }
}
.ns-vellum-run[data-restored] .ns-vellum-run-fade{
  opacity: 1;
  filter: blur(0px);
  transition-duration: 500ms;
  transition-timing-function: ${w};
}
.ns-vellum-run[data-restored] .ns-vellum-badge{ display: none; }

.ns-vellum-badge{
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.04em;
  padding: 0 3px;
  margin-right: 3px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--ns-muted);
  vertical-align: 1px;
}

.ns-vellum-btn{
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
  padding: 1px 7px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.02em;
  color: var(--ns-muted);
  background: var(--background);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  transition: color 150ms ease, border-color 150ms ease;
}
.ns-vellum-btn:hover,
.ns-vellum-btn:focus-visible{
  color: var(--ns-accent);
  border-color: var(--ns-accent);
}
.ns-vellum-btn:focus-visible{
  outline: 2px solid var(--ns-accent);
  outline-offset: 2px;
}
.ns-vellum-btn-accent{
  color: var(--ns-accent);
  border-color: var(--ns-accent);
}

.ns-vellum-confirm{ display: inline-flex; align-items: center; }

@media (prefers-reduced-motion: reduce){
  .ns-vellum-run-current,
  .ns-vellum-run-fade,
  .ns-vellum-tick{
    transition: none !important;
  }
}
`;function Y(){return a.jsx("div",{className:"ns-stage",children:a.jsx(O,{onRestore:()=>{}})})}export{Y as default};
