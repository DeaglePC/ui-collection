import{r as a,j as r}from"./client-Ctb0PJXS.js";import{c as Me}from"./utils-BKayxw4g.js";import"./bundle-mjs-BGKYBunL.js";const Ke=`
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = (a_pos + 1.0) * 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,Qe=`
precision mediump float;
varying vec2 v_uv;

uniform vec2 u_resolution;
uniform int u_variant;
uniform float u_pitch;
uniform float u_thickness;
uniform float u_angle;
uniform float u_relAngle;
uniform vec2 u_offsetB;
uniform float u_pitchScaleB;
uniform vec3 u_colorA;
uniform vec3 u_colorB;
uniform vec3 u_bg;
uniform int u_calm;
uniform float u_calmAmount;

void main() {
  vec2 p = v_uv * u_resolution;
  float covA = 0.0;
  float covB = 0.0;

  float duty = 0.20 + 0.50 * u_thickness;
  float dotRadius = 0.12 + 0.32 * u_thickness;

  if (u_variant == 0) {
    vec2 nA = vec2(cos(u_angle), sin(u_angle));
    float dA = dot(p, nA);
    float distA = abs(mod(dA + 0.5 * u_pitch, u_pitch) - 0.5 * u_pitch);
    float wA = duty * u_pitch;
    covA = 1.0 - smoothstep(wA * 0.5 - 0.5, wA * 0.5 + 0.5, distA);

    float angB = u_angle + u_relAngle;
    vec2 nB = vec2(cos(angB), sin(angB));
    float pB = u_pitch * u_pitchScaleB;
    float dB = dot(p, nB) - u_offsetB.x;
    float distB = abs(mod(dB + 0.5 * pB, pB) - 0.5 * pB);
    float wB = duty * pB;
    covB = 1.0 - smoothstep(wB * 0.5 - 0.5, wB * 0.5 + 0.5, distB);
  } else if (u_variant == 1) {
    vec2 cA = u_resolution * 0.5;
    float rA = length(p - cA);
    float distA = abs(mod(rA + 0.5 * u_pitch, u_pitch) - 0.5 * u_pitch);
    float wA = duty * u_pitch;
    covA = 1.0 - smoothstep(wA * 0.5 - 0.5, wA * 0.5 + 0.5, distA);

    vec2 cB = cA + u_offsetB;
    float rB = length(p - cB);
    float pB = u_pitch * u_pitchScaleB;
    float distB = abs(mod(rB + 0.5 * pB, pB) - 0.5 * pB);
    float wB = duty * pB;
    covB = 1.0 - smoothstep(wB * 0.5 - 0.5, wB * 0.5 + 0.5, distB);
  } else {
    float cA = cos(-u_angle);
    float sA = sin(-u_angle);
    vec2 pRotA = vec2(cA * p.x - sA * p.y, sA * p.x + cA * p.y);
    vec2 dCellA = mod(pRotA + 0.5 * u_pitch, u_pitch) - 0.5 * u_pitch;
    float rA = length(dCellA);
    float radA = dotRadius * u_pitch;
    covA = 1.0 - smoothstep(radA - 0.5, radA + 0.5, rA);

    float angB = u_angle + u_relAngle;
    float cB = cos(-angB);
    float sB = sin(-angB);
    vec2 pShiftB = p - u_offsetB;
    vec2 pRotB = vec2(cB * pShiftB.x - sB * pShiftB.y, sB * pShiftB.x + cB * pShiftB.y);
    float pB = u_pitch * u_pitchScaleB;
    vec2 dCellB = mod(pRotB + 0.5 * pB, pB) - 0.5 * pB;
    float rB = length(dCellB);
    float radB = dotRadius * pB;
    covB = 1.0 - smoothstep(radB - 0.5, radB + 0.5, rB);
  }

  float edgeX = smoothstep(0.0, 0.08, v_uv.x) * (1.0 - smoothstep(0.92, 1.0, v_uv.x));
  float edgeY = smoothstep(0.0, 0.08, v_uv.y) * (1.0 - smoothstep(0.92, 1.0, v_uv.y));
  float edgeFade = edgeX * edgeY;

  float calmMask = 1.0;
  if (u_calm == 1) {
    calmMask = mix(1.0 - u_calmAmount, 1.0, smoothstep(0.15, 0.7, v_uv.x));
  } else if (u_calm == 2) {
    calmMask = mix(1.0 - u_calmAmount, 1.0, smoothstep(0.85, 0.3, v_uv.x));
  } else if (u_calm == 3) {
    float dCenter = length(v_uv - vec2(0.5)) * 2.0;
    calmMask = mix(1.0 - u_calmAmount, 1.0, smoothstep(0.2, 0.8, dCenter));
  } else if (u_calm == 4) {
    calmMask = mix(1.0 - u_calmAmount, 1.0, smoothstep(0.25, 0.8, v_uv.y));
  }

  float totalMask = edgeFade * calmMask;
  float alphaA = covA * totalMask;
  float alphaB = covB * 0.35 * totalMask;

  vec3 rgbA = u_colorA * alphaA;
  vec3 rgbB = u_colorB * alphaB;
  vec3 moire = rgbA + rgbB - (rgbA * rgbB);

  vec3 finalColor = u_bg + moire * (vec3(1.0) - u_bg);
  gl_FragColor = vec4(finalColor, 1.0);
}
`;function ae(w){if(w.startsWith("#")){let v=w.slice(1);v.length===3&&(v=v.split("").map(p=>p+p).join(""));const _=parseInt(v.slice(0,6),16);return[(_>>16&255)/255,(_>>8&255)/255,(_&255)/255]}const g=w.match(/\d+/g);return g&&g.length>=3?[Number(g[0])/255,Number(g[1])/255,Number(g[2])/255]:[0,0,0]}const Je=a.forwardRef(function({variant:g="lines",pitch:v=9,thickness:_=.5,angle:p=-24,drift:P=.5,interactive:j=!0,calm:c="none",calmAmount:b=.7,colorA:C,colorB:Ne,background:Ee,paused:x=!1,className:ze,children:se,...le},Pe){const U=a.useRef(null),ce=a.useRef(null),[je,D]=a.useState(!1),[Ue,Fe]=a.useState(!1),[X,Te]=a.useState({lime:"#84ff00",text:"#f5f5f7",bg:"#08090a"});a.useImperativeHandle(Pe,()=>U.current),a.useEffect(()=>{if(!U.current)return;const s=window.getComputedStyle(U.current),l=s.getPropertyValue("--peel-lime").trim(),S=s.getPropertyValue("--peel-text-primary").trim(),e=s.getPropertyValue("--peel-base").trim();Te({lime:l||"#84ff00",text:S||"#f5f5f7",bg:e||"#08090a"})},[]);const G=C||X.lime,K=Ne||X.text,F=Ee||X.bg,k=Math.min(32,Math.max(6,v)),V=Math.min(1,Math.max(0,_)),Ie=.2+.5*V,O=k*Ie,Q=g==="rings"?1:g==="dots"?2:0,J=c==="left"?1:c==="right"?2:c==="center"?3:c==="bottom"?4:0,f=a.useRef({variantId:Q,clampedPitch:k,clampedThickness:V,angle:p,drift:P,interactive:j,calmId:J,calmAmount:b,resolvedColorA:G,resolvedColorB:K,resolvedBg:F,paused:x}),q=a.useRef(null),H=a.useRef(null),Z=a.useRef(!1);a.useEffect(()=>{f.current={variantId:Q,clampedPitch:k,clampedThickness:V,angle:p,drift:P,interactive:j,calmId:J,calmAmount:b,resolvedColorA:G,resolvedColorB:K,resolvedBg:F,paused:x},q.current&&(x||Z.current)&&q.current()},[Q,k,V,p,P,j,J,b,G,K,F,x]);const ue=a.useRef(x);return a.useEffect(()=>{ue.current&&!x&&H.current&&H.current(),ue.current=x},[x]),a.useEffect(()=>{const s=ce.current,l=U.current;if(!s||!l)return;const S={alpha:!1,antialias:!1,powerPreference:"low-power"};let e=s.getContext("webgl2",S)||s.getContext("webgl",S);if(!e){D(!0);return}function me(n,o,h){const i=n.createShader(o);return i?(n.shaderSource(i,h),n.compileShader(i),n.getShaderParameter(i,n.COMPILE_STATUS)?i:(n.deleteShader(i),null)):null}function fe(n){const o=me(n,n.VERTEX_SHADER,Ke),h=me(n,n.FRAGMENT_SHADER,Qe);if(!o||!h)return null;const i=n.createProgram();return i?(n.attachShader(i,o),n.attachShader(i,h),n.linkProgram(i),n.getProgramParameter(i,n.LINK_STATUS)?i:(n.deleteProgram(i),null)):null}let t=fe(e);if(!t){D(!0);return}const de=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,de),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let m={resolution:e.getUniformLocation(t,"u_resolution"),variant:e.getUniformLocation(t,"u_variant"),pitch:e.getUniformLocation(t,"u_pitch"),thickness:e.getUniformLocation(t,"u_thickness"),angle:e.getUniformLocation(t,"u_angle"),relAngle:e.getUniformLocation(t,"u_relAngle"),offsetB:e.getUniformLocation(t,"u_offsetB"),pitchScaleB:e.getUniformLocation(t,"u_pitchScaleB"),colorA:e.getUniformLocation(t,"u_colorA"),colorB:e.getUniformLocation(t,"u_colorB"),bg:e.getUniformLocation(t,"u_bg"),calm:e.getUniformLocation(t,"u_calm"),calmAmount:e.getUniformLocation(t,"u_calmAmount")},L=Math.min(window.devicePixelRatio||1,2),ee=l.clientWidth||300,te=l.clientHeight||150;function $(){!s||!l||!e||(ee=l.clientWidth,te=l.clientHeight,s.width=Math.round(ee*L),s.height=Math.round(te*L),e.viewport(0,0,s.width,s.height))}$();let ne=0,re=0,oe=0,A=0,W=1,ie=1,R=!0,y=document.visibilityState==="visible",u=window.matchMedia("(prefers-reduced-motion: reduce)").matches;Z.current=u;let d=0;const pe=performance.now();let M=pe;const N=[];let T=null;function E(n){if(!e||!t)return;const o=f.current,h=Math.min((n-M)/1e3,.1);M=n;const i=(n-pe)/1e3;N.length<40?N.push(h*1e3):(N.shift(),N.push(h*1e3),N.reduce((z,Y)=>z+Y,0)/N.length>22&&L>.75&&(L=L>1.5?1.5:L>1?1:.75,$()));const Le=1-Math.exp(-h/.35);oe+=(ne-oe)*Le,A+=(re-A)*Le;const Ce=1-Math.exp(-h/.4);ie+=(W-ie)*Ce;let Re=2*(Math.PI/180),I=[0,0];if(!u)if(Re=(1.8+.8*Math.sin(2*Math.PI*i/18)*o.drift+oe)*(Math.PI/180),o.variantId===0)I=[i*.15*o.clampedPitch*o.drift+A,0];else if(o.variantId===1){const z=.6*o.clampedPitch*o.drift,Y=2*Math.PI*i/24;I=[z*Math.cos(Y)+A,z*Math.sin(Y)+A]}else I=[i*.05*o.clampedPitch*o.drift+A,A];e.useProgram(t);const ye=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(ye),e.bindBuffer(e.ARRAY_BUFFER,de),e.vertexAttribPointer(ye,2,e.FLOAT,!1,0,0),e.uniform2f(m.resolution,ee,te),e.uniform1i(m.variant,o.variantId),e.uniform1f(m.pitch,o.clampedPitch),e.uniform1f(m.thickness,o.clampedThickness),e.uniform1f(m.angle,o.angle*(Math.PI/180)),e.uniform1f(m.relAngle,Re),e.uniform2f(m.offsetB,I[0],I[1]),e.uniform1f(m.pitchScaleB,u?1:ie);const[De,Ve,Oe]=ae(o.resolvedColorA),[qe,He,$e]=ae(o.resolvedColorB),[We,Ye,Xe]=ae(o.resolvedBg);e.uniform3f(m.colorA,De,Ve,Oe),e.uniform3f(m.colorB,qe,He,$e),e.uniform3f(m.bg,We,Ye,Xe),e.uniform1i(m.calm,o.calmId),e.uniform1f(m.calmAmount,o.calmAmount),e.drawArrays(e.TRIANGLES,0,3)}q.current=()=>E(performance.now()),H.current=()=>{!f.current.paused&&R&&y&&!u&&(cancelAnimationFrame(d),M=performance.now(),d=requestAnimationFrame(B))};function B(n){!f.current.paused&&R&&y&&!u&&(E(n),d=requestAnimationFrame(B))}E(performance.now()),Fe(!0),!u&&!f.current.paused&&(d=requestAnimationFrame(B));const he=new IntersectionObserver(([n])=>{R=n.isIntersecting,R&&y&&!f.current.paused&&!u&&(cancelAnimationFrame(d),M=performance.now(),d=requestAnimationFrame(B))});he.observe(l);const ge=new ResizeObserver(()=>{$(),E(performance.now())});ge.observe(l);function ve(){y=document.visibilityState==="visible",y&&R&&!f.current.paused&&!u&&(cancelAnimationFrame(d),M=performance.now(),d=requestAnimationFrame(B))}document.addEventListener("visibilitychange",ve);const be=window.matchMedia("(prefers-reduced-motion: reduce)");function xe(n){u=n.matches,Z.current=u,u?(cancelAnimationFrame(d),E(performance.now())):R&&y&&!f.current.paused&&(M=performance.now(),d=requestAnimationFrame(B))}be.addEventListener("change",xe);function we(n){if(!f.current.interactive||u)return;const o=l?.getBoundingClientRect();if(!o)return;const h=((n.clientX-o.left)/o.width-.5)*2,i=((n.clientY-o.top)/o.height-.5)*2;ne=h*3,re=i*2*f.current.clampedPitch}function _e(){!f.current.interactive||u||(W=.85)}function Ae(){!f.current.interactive||u||(W=1)}function Be(){ne=0,re=0,W=1}l.addEventListener("pointermove",we,{passive:!0}),l.addEventListener("pointerdown",_e,{passive:!0}),window.addEventListener("pointerup",Ae,{passive:!0}),l.addEventListener("pointerleave",Be,{passive:!0});function ke(n){n.preventDefault(),cancelAnimationFrame(d),T=window.setTimeout(()=>{D(!0)},2e3)}function Se(){T&&clearTimeout(T),D(!1),s&&(e=s.getContext("webgl2",S)||s.getContext("webgl",S),e&&(t=fe(e),t&&(m={resolution:e.getUniformLocation(t,"u_resolution"),variant:e.getUniformLocation(t,"u_variant"),pitch:e.getUniformLocation(t,"u_pitch"),thickness:e.getUniformLocation(t,"u_thickness"),angle:e.getUniformLocation(t,"u_angle"),relAngle:e.getUniformLocation(t,"u_relAngle"),offsetB:e.getUniformLocation(t,"u_offsetB"),pitchScaleB:e.getUniformLocation(t,"u_pitchScaleB"),colorA:e.getUniformLocation(t,"u_colorA"),colorB:e.getUniformLocation(t,"u_colorB"),bg:e.getUniformLocation(t,"u_bg"),calm:e.getUniformLocation(t,"u_calm"),calmAmount:e.getUniformLocation(t,"u_calmAmount")},$(),E(performance.now()),!u&&!f.current.paused&&(d=requestAnimationFrame(B)))))}return s.addEventListener("webglcontextlost",ke),s.addEventListener("webglcontextrestored",Se),()=>{q.current=null,H.current=null,cancelAnimationFrame(d),T&&clearTimeout(T),he.disconnect(),ge.disconnect(),document.removeEventListener("visibilitychange",ve),be.removeEventListener("change",xe),l.removeEventListener("pointermove",we),l.removeEventListener("pointerdown",_e),window.removeEventListener("pointerup",Ae),l.removeEventListener("pointerleave",Be),s.removeEventListener("webglcontextlost",ke),s.removeEventListener("webglcontextrestored",Se),e&&t&&e.deleteProgram(t)}},[]),r.jsxs("div",{...le,ref:U,className:Me("relative overflow-hidden",ze),style:{backgroundColor:F,...le.style},children:[je?r.jsx("div",{"aria-hidden":"true","data-testid":"moire-fallback",className:"pointer-events-none absolute inset-0 size-full",style:{backgroundColor:F,backgroundImage:`
                repeating-linear-gradient(${p+2}deg, rgba(245, 245, 247, 0.40) 0px, rgba(245, 245, 247, 0.40) ${O}px, transparent ${O}px, transparent ${k}px),
                repeating-linear-gradient(${p}deg, rgba(132, 255, 0, 0.90) 0px, rgba(132, 255, 0, 0.90) ${O}px, transparent ${O}px, transparent ${k}px)
              `,opacity:1,maskImage:"radial-gradient(ellipse at center, black 65%, transparent 95%)",WebkitMaskImage:"radial-gradient(ellipse at center, black 65%, transparent 95%)"}}):r.jsx("canvas",{ref:ce,"aria-hidden":"true",className:"pointer-events-none absolute inset-0 size-full",style:{opacity:Ue?1:0,transition:"opacity 0.4s ease-out"}}),se&&r.jsx("div",{className:"relative z-10 size-full",children:se})]})});function Ze(){const[w,g]=a.useState("lines"),[v,_]=a.useState(9),[p,P]=a.useState(50),j=a.useSyncExternalStore(c=>{const b=window.matchMedia("(max-width: 640px)");return b.addEventListener("change",c),()=>b.removeEventListener("change",c)},()=>window.matchMedia("(max-width: 640px)").matches,()=>!1);return r.jsx("div",{className:"w-full max-w-[540px] mx-auto p-0 sm:p-2",children:r.jsx("div",{className:"relative min-h-[480px] sm:min-h-[560px] w-full overflow-hidden rounded-2xl border border-[var(--peel-border,#232730)] bg-[#08090a] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)]",children:r.jsx(Je,{variant:w,pitch:v,thickness:p/100,calm:j?"bottom":"left",calmAmount:.75,className:"absolute inset-0 size-full",children:r.jsxs("div",{className:"relative z-10 flex min-h-[480px] sm:min-h-[560px] flex-col justify-between p-4 sm:p-12",children:[r.jsxs("div",{className:"max-w-md pt-4 sm:pt-8",children:[r.jsx("span",{className:"text-xs font-medium text-zinc-400 sm:text-sm",children:"Northfield"}),r.jsx("h1",{className:"mt-3 text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.05] tracking-tight text-[#f5f5f7]",children:"Plan the week once."}),r.jsx("p",{className:"mt-4 max-w-[28ch] text-sm leading-relaxed text-zinc-400 sm:text-base",children:"Northfield turns scattered calendars into one calm schedule."}),r.jsxs("div",{className:"mt-8 flex flex-col gap-3 sm:flex-row sm:items-center",children:[r.jsx("button",{type:"button",className:"h-[44px] w-full rounded-[10px] bg-[#84ff00] px-6 text-sm font-medium text-[#08090a] transition-opacity hover:opacity-90 active:scale-[0.98] sm:w-auto",children:"Start free"}),r.jsx("button",{type:"button",className:"h-[44px] w-full rounded-[10px] border border-zinc-700 px-6 text-sm font-medium text-[#f5f5f7] transition-colors hover:border-zinc-500 active:scale-[0.98] sm:w-auto",children:"See how it works"})]})]}),r.jsxs("div",{className:"mt-6 flex w-full flex-col gap-3 rounded-xl border border-[var(--peel-border,#232730)] bg-[var(--peel-surface,#12141a)] p-2.5 sm:mt-0 sm:w-fit sm:flex-row sm:items-center sm:gap-4 sm:p-1.5 sm:px-3",children:[r.jsx("div",{role:"group","aria-label":"Select pattern variant",className:"flex items-center gap-1",children:["lines","rings","dots"].map(c=>{const b={lines:"Lines",rings:"Rings",dots:"Dots"},C=w===c;return r.jsx("button",{type:"button","aria-pressed":C,onClick:()=>g(c),className:Me("flex-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors sm:flex-initial",C?"bg-white/[0.12] text-white":"text-zinc-400 hover:text-zinc-200"),children:b[c]},c)})}),r.jsx("div",{className:"hidden h-4 w-px bg-[var(--peel-border,#232730)] sm:block"}),r.jsxs("div",{className:"flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-4",children:[r.jsxs("div",{className:"flex flex-1 items-center gap-2 sm:flex-initial",children:[r.jsx("label",{htmlFor:"moire-size",className:"text-xs font-sans text-zinc-400 select-none",children:"Size"}),r.jsx("input",{id:"moire-size",type:"range",min:6,max:32,step:1,value:v,onChange:c=>_(Number(c.target.value)),"aria-label":"Size",className:"h-5 w-full sm:w-20 cursor-pointer appearance-none bg-transparent outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#84ff00] focus-visible:ring-offset-1 focus-visible:ring-offset-[#12141a] rounded [&::-webkit-slider-runnable-track]:h-[2px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[#232730] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#84ff00] [&::-webkit-slider-thumb]:-mt-[6px] [&::-moz-range-track]:h-[2px] [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[#232730] [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[14px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#84ff00]"}),r.jsx("span",{className:"w-5 text-right font-sans text-xs tabular-nums text-zinc-300 select-none",children:v})]}),r.jsxs("div",{className:"flex flex-1 items-center gap-2 sm:flex-initial",children:[r.jsx("label",{htmlFor:"moire-thickness",className:"text-xs font-sans text-zinc-400 select-none",children:"Thickness"}),r.jsx("input",{id:"moire-thickness",type:"range",min:0,max:100,step:1,value:p,onChange:c=>P(Number(c.target.value)),"aria-label":"Thickness",className:"h-5 w-full sm:w-20 cursor-pointer appearance-none bg-transparent outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#84ff00] focus-visible:ring-offset-1 focus-visible:ring-offset-[#12141a] rounded [&::-webkit-slider-runnable-track]:h-[2px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[#232730] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#84ff00] [&::-webkit-slider-thumb]:-mt-[6px] [&::-moz-range-track]:h-[2px] [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[#232730] [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[14px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#84ff00]"}),r.jsx("span",{className:"w-6 text-right font-sans text-xs tabular-nums text-zinc-300 select-none",children:p})]})]})]})]})})})})}function rt(){return r.jsx("div",{className:"stage",style:{width:"min(960px, 100%)"},children:r.jsx(Ze,{})})}export{rt as default};
