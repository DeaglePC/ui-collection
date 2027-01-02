import{r as f,j as e}from"./client-C42KW-Vk.js";import{s as d}from"./stage-i18n-CrbE8SK_.js";import{c as p}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const b=`
@keyframes crucible-armature-spin-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes crucible-armature-spin-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
@keyframes crucible-armature-counter-cw { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
@keyframes crucible-armature-counter-ccw { from { transform: rotate(-360deg); } to { transform: rotate(0deg); } }
@keyframes crucible-armature-ember {
  0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 0.85; transform: translate(-50%, -50%) scale(1.12); }
}
[data-crucible="armature"][data-paused="true"] .armature-spin {
  /* !important: the spin animation is set as an inline style whose shorthand
     implies animation-play-state:running, and inline wins over a plain rule. */
  animation-play-state: paused !important;
}
@media (prefers-reduced-motion: reduce) {
  [data-crucible="armature"] .armature-spin,
  [data-crucible="armature"] .armature-ember {
    animation: none !important;
  }
}
`;function y({center:t,children:n,pauseOnHover:r=!0,emberColor:i="#ffffff",className:o,onMouseEnter:m,onMouseLeave:c,...u}){const[l,s]=f.useState(!1);return e.jsxs("div",{"data-crucible":"armature","data-paused":r&&l,className:p("relative flex items-center justify-center",o),onMouseEnter:a=>{m?.(a),r&&s(!0)},onMouseLeave:a=>{c?.(a),r&&s(!1)},...u,children:[e.jsx("style",{children:b}),e.jsx("span",{"aria-hidden":!0,className:"armature-ember pointer-events-none absolute top-1/2 left-1/2 h-24 w-24 rounded-full blur-2xl",style:{background:`radial-gradient(circle, ${i}66, transparent 70%)`,transform:"translate(-50%, -50%)",opacity:.7,animation:"crucible-armature-ember 4s ease-in-out infinite"}}),t&&e.jsx("div",{className:"relative z-10 flex items-center justify-center",children:t}),n]})}function w(){return e.jsx("div",{className:"stage",children:e.jsx(y,{children:d?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{w as default};
