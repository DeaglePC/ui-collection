import{j as r}from"./client-C42KW-Vk.js";import{s as d}from"./stage-i18n-CrbE8SK_.js";import{c as a}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const e={2:"lg:grid-cols-2",3:"lg:grid-cols-3",4:"lg:grid-cols-4",5:"lg:grid-cols-5",6:"lg:grid-cols-6"};function g({children:s,className:t,style:c,columns:l=4,rowHeight:i=140,gap:o=16,...n}){return r.jsxs("div",{"data-crucible":"ingot-grid",className:a("grid grid-cols-1 sm:grid-cols-2",e[l]??e[4],t),style:{gap:typeof o=="number"?`${o}px`:o,gridAutoRows:typeof i=="number"?`${i}px`:i,...c},...n,children:[r.jsx("style",{children:`
        [data-crucible="ingot-grid"]:has(.ingot-cell:hover) .ingot-cell:not(:hover) {
          opacity: 0.45;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="ingot-grid"] .ingot-cell {
            transition: border-color 200ms ease, opacity 200ms ease, box-shadow 200ms ease;
          }
          [data-crucible="ingot-grid"] .ingot-cell:hover {
            transform: none;
          }
        }
      `}),s]})}function b(){return r.jsx("div",{className:"stage",children:r.jsx(g,{children:d?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{b as default};
