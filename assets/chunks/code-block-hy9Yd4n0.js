import{j as e}from"./client-C42KW-Vk.js";import{s}from"./stage-i18n-CrbE8SK_.js";import{D as N}from"./demo-frame-B99rPERF.js";import{l as D,u as E,C as L,d as S,e as k,L as T,a as l,b as F,c as R}from"./code-lines-CJ2jHVJn.js";import"./react-CiEN5COe.js";import"./proxy-DvB90SpV.js";import"./single-value-B0lc4aGt.js";import"./is-motion-value-Dc6ulDTj.js";import"./frame-DYvwsQad.js";import"./is-svg-element-D28zhA44.js";import"./is-object-BXFza5Ij.js";import"./index-CXHAiFMv.js";import"./LayoutGroupContext-H5tj9Cia.js";import"./MotionConfigContext-aYp2F--C.js";import"./use-presence-DWmvXmzm.js";import"./use-isomorphic-effect-BjuI_DMf.js";import"./index-CXkKg7As.js";import"./is-html-element-CRg0Qz-J.js";import"./text-swap-ByZfNKIR.js";import"./motion-T9e3__5i.js";import"./use-motion-value-BwCo8gUs.js";import"./index-D9Xj--Af.js";import"./index-Bey4Ryjn.js";import"./press-CJng92R_.js";import"./auto-height-mPKs5ue7.js";import"./progressive-blur-BVjwadwz.js";import"./scroll-fade-P57ZU2Hu.js";function U({code:r,lang:c,title:t,icon:d,showLang:m=!0,lineNumbers:p=!1,startLine:f,collapseAfter:h=20,defaultExpanded:x,copy:o=!0,onCopy:i,wrap:g,tokens:y,highlight:j,focus:v,added:b,removed:w,className:C=""}){const a=c??D(t)??void 0,{lines:n}=E(r,a,y),u=t?`${s?"Copy ":"复制 "}${t}`:s?"Copy code":"复制代码";return e.jsxs("figure",{className:`m-0 ${L} ${C}`,children:[t!==void 0&&e.jsxs("figcaption",{className:S,children:[d??e.jsx(k,{lang:a}),e.jsx("span",{className:"min-w-0 flex-1 truncate font-mono text-ui-sm text-text-secondary",children:t}),m&&e.jsx(T,{lang:a}),o&&e.jsx(l,{text:r,label:u,onCopy:i})]}),e.jsx(F,{lines:n.length,collapseAfter:h,defaultExpanded:x,children:e.jsx(R,{lines:n,lineNumbers:p,startLine:f,wrap:g,label:t,highlight:j,focus:v,added:b,removed:w,className:t===void 0&&o?"[&_[data-line]:first-child]:pr-12":""})}),t===void 0&&o&&e.jsx("div",{className:"absolute top-1.5 right-1.5 z-10 rounded-control-sm bg-surface-sunken transition-opacity duration-150 ease-standard pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-within:opacity-100",children:e.jsx(l,{text:r,label:u,showLabel:!1,onCopy:i})})]})}const q=`import { useEffect, useRef, useState } from "react";

/**
 * The value, but only once it has stopped changing for \`delay\` ms.
 * Use it to search as someone types without a request per keystroke.
 */
export function useDebouncedValue<T>(value: T, delay = 250): T {
  const [settled, setSettled] = useState(value);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = window.setTimeout(() => setSettled(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);

  return settled;
}

// Usage
export function SearchUsers() {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 300);
  const { data, isLoading } = useUsers({ search: debounced });

  return (
    <SearchField value={query} onValueChange={setQuery} busy={isLoading}>
      {data?.map((user) => <UserRow key={user.id} user={user} />)}
    </SearchField>
  );
}
`;function O(){return e.jsx(N,{children:e.jsxs("div",{className:"min-h-0 flex-1 overflow-y-auto p-4 [scrollbar-width:thin]",children:[e.jsx("h3",{className:"text-ui font-medium text-text",children:s?"Debounce a value":"数值防抖"}),e.jsx("p",{className:"mt-1 text-ui-sm text-pretty text-text-secondary",children:s?"The search waits for a pause in typing. Lines 7–8 keep the settled value; the timer is further down.":"输入暂停后才会搜索。第 7–8 行保存稳定值，计时器在下方。"}),e.jsx(U,{className:"mt-3 rounded-control",title:"use-debounced-value.ts",code:q,lineNumbers:!0,highlight:"7-8, 16-17",collapseAfter:12})]})})}function le(){return e.jsx("div",{className:"stage",children:e.jsx(O,{children:s?"Preview":"预览"})})}export{le as default};
