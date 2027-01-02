import{r as i,j as e}from"./client-C42KW-Vk.js";import{s as j}from"./stage-i18n-CrbE8SK_.js";import{C as M,u as T,a as k}from"./react-three-fiber.esm-CZezO848.js";import{m as b}from"./react-CiEN5COe.js";import{u as I}from"./use-reduced-motion-Bh1h3gzd.js";import{m as N,V as L}from"./three.module-B_dyRva5.js";import"./with-selector-Bmo5Zylw.js";import"./proxy-DvB90SpV.js";import"./single-value-B0lc4aGt.js";import"./is-motion-value-Dc6ulDTj.js";import"./frame-DYvwsQad.js";import"./is-svg-element-D28zhA44.js";import"./is-object-BXFza5Ij.js";import"./index-CXHAiFMv.js";import"./LayoutGroupContext-H5tj9Cia.js";import"./MotionConfigContext-aYp2F--C.js";import"./use-presence-DWmvXmzm.js";import"./use-isomorphic-effect-BjuI_DMf.js";import"./index-CXkKg7As.js";import"./is-html-element-CRg0Qz-J.js";const C=6e3,_={w:22,h:12},A=170,z=.62,S=new N(999,999),E=.09,F=`
  uniform float uTime;
  uniform vec2 uCursor;
  uniform float uRadius;
  uniform float uPush;
  attribute float aSeed;
  void main() {
    vec3 p = position;
    // ambient drift — two desynced sines per dot
    p.x += sin(uTime * 0.4 + aSeed) * 0.3;
    p.y += cos(uTime * 0.32 + aSeed * 1.7) * 0.3;
    // reversed-polarity magnet: displace outward along (dot - cursor),
    // strongest at the pointer, decaying smoothly to zero at uRadius
    vec2 d = p.xy - uCursor;
    float dist = length(d);
    float falloff = 1.0 - smoothstep(0.0, uRadius, dist);
    // ease-out shaping so the shove is soft at the rim and firm at the core
    falloff = falloff * falloff * (3.0 - 2.0 * falloff);
    vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
    p.xy += dir * falloff * uRadius * uPush;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = 42.0 / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,V=`
  uniform vec3 uColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.15, d) * 0.55;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;function G(r){const o=r.trim(),u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(o);if(!u)return null;let a=u[1];a.length===3&&(a=a.split("").map(l=>l+l).join(""));const c=parseInt(a,16);return[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]}function O({still:r,visible:o}){const u=i.useRef(null),a=i.useRef(!1),c=i.useRef(new N),{viewport:l,pointer:h,size:d,gl:p}=T(),{positions:v,seeds:x}=i.useMemo(()=>{const t=new Float32Array(C*3),n=new Float32Array(C);for(let s=0;s<C;s++)t[s*3]=(Math.random()-.5)*_.w,t[s*3+1]=(Math.random()-.5)*_.h,t[s*3+2]=0,n[s]=Math.random()*Math.PI*2;return{positions:t,seeds:n}},[]),g=i.useMemo(()=>({uTime:{value:0},uCursor:{value:S.clone()},uRadius:{value:1},uPush:{value:0},uColor:{value:new L(.561,.561,.561)}}),[]);return i.useEffect(()=>{const t=p.domElement,n=()=>a.current=!0,s=()=>a.current=!1;return t.addEventListener("pointerenter",n),t.addEventListener("pointerleave",s),()=>{t.removeEventListener("pointerenter",n),t.removeEventListener("pointerleave",s)}},[p]),i.useEffect(()=>{const t=()=>{const s=u.current?.uniforms;if(!s)return;const m=getComputedStyle(document.documentElement),f=G(m.getPropertyValue("--ns-muted"))??[.561,.561,.561];s.uColor.value.set(...f)};t();const n=new MutationObserver(t);return n.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>n.disconnect()},[]),k(({clock:t})=>{if(!u.current||!o.current)return;const n=u.current.uniforms;if(n.uRadius.value=A*l.width/d.width,r)return;n.uTime.value=t.elapsedTime;const s=a.current,m=c.current;s?m.set(h.x*l.width/2,h.y*l.height/2):m.copy(S);const f=n.uCursor.value;f.x+=(m.x-f.x)*E,f.y+=(m.y-f.y)*E;const R=n.uPush;R.value+=((s?z:0)-R.value)*E}),e.jsxs("points",{children:[e.jsxs("bufferGeometry",{children:[e.jsx("bufferAttribute",{attach:"attributes-position",args:[v,3]}),e.jsx("bufferAttribute",{attach:"attributes-aSeed",args:[x,1]})]}),e.jsx("shaderMaterial",{ref:u,vertexShader:F,fragmentShader:V,uniforms:g,transparent:!0,depthWrite:!1})]})}let w=null;function U(){if(w!==null)return w;const r=document.createElement("canvas"),o=r.getContext("webgl2")||r.getContext("webgl");return w=!!o,o?.getExtension("WEBGL_lose_context")?.loseContext(),w}function W(){const[r,o]=i.useState(!0);return i.useEffect(()=>{o(U())},[]),r}const B={hidden:{opacity:0,y:24,filter:"blur(8px)"},show:r=>({opacity:1,y:0,filter:"blur(0px)",transition:{delay:.15+r*.12,type:"spring",stiffness:90,damping:16}})},P="inline-flex items-center justify-center rounded-sm bg-ns-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-ns-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-accent",y=(r,o)=>({variants:B,initial:r?!1:"hidden",animate:"show",custom:o});function D({eyebrow:r="ns-ui",headline:o=j?"Interfaces with gravity.":"自带引力的界面。",subline:u=j?"A registry of components built one at a time, each earning its place.":"逐个精心挑选、构建的组件集合。",cta:a=j?"Browse components":"浏览组件",ctaHref:c,onCtaClick:l}){const h=W(),d=I()??!1,p=i.useRef(null),v=i.useRef(!0);return i.useEffect(()=>{const x=p.current;if(!x)return;const g=new IntersectionObserver(([t])=>{v.current=t.isIntersecting});return g.observe(x),()=>g.disconnect()},[]),e.jsxs("section",{ref:p,className:"relative flex min-h-screen items-center justify-center overflow-hidden bg-background",children:[h?e.jsx("div",{className:"absolute inset-0","aria-hidden":!0,children:e.jsx(M,{camera:{position:[0,0,8],fov:50},dpr:[1,2],children:e.jsx(O,{still:d,visible:v})})}):e.jsx("div",{"aria-hidden":!0,className:"absolute inset-0 [background-image:radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:22px_22px]"}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,transparent_30%,var(--background)_100%)]"}),e.jsxs("div",{className:"relative z-10 mx-auto max-w-2xl px-6 text-center",children:[e.jsx(b.p,{className:"font-mono text-xs uppercase tracking-[0.2em] text-ns-muted",...y(d,0),children:r}),e.jsx(b.h1,{className:"ns-phw-h1 mt-4 text-5xl font-semibold tracking-tight sm:text-6xl",...y(d,1),children:o}),e.jsx(b.p,{className:"mx-auto mt-5 max-w-lg text-base text-ns-muted",...y(d,2),children:u}),e.jsx(b.div,{className:"mt-8",...y(d,3),children:c?e.jsx("a",{href:c,className:P,children:a}):e.jsx("button",{onClick:l,className:P,children:a})})]})]})}function de(){return e.jsx("div",{className:"ns-stage",children:e.jsx(D,{ctaHref:"#",onCtaClick:()=>{}})})}export{de as default};
