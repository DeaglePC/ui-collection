import{r as a,j as r}from"./client-C42KW-Vk.js";import{s as h}from"./stage-i18n-CrbE8SK_.js";import{c as Me}from"./utils-BWMEDRzX.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const Qe=`
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = (a_pos + 1.0) * 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,Je=`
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
`;function se(_){if(_.startsWith("#")){let b=_.slice(1);b.length===3&&(b=b.split("").map(p=>p+p).join(""));const A=parseInt(b.slice(0,6),16);return[(A>>16&255)/255,(A>>8&255)/255,(A&255)/255]}const v=_.match(/\d+/g);return v&&v.length>=3?[Number(v[0])/255,Number(v[1])/255,Number(v[2])/255]:[0,0,0]}const Ze=a.forwardRef(function({variant:v="lines",pitch:b=9,thickness:A=.5,angle:p=-24,drift:j=.5,interactive:U=!0,calm:c="none",calmAmount:x=.7,colorA:D,colorB:Ee,background:ze,paused:w=!1,className:Pe,children:le,...ce},je){const F=a.useRef(null),ue=a.useRef(null),[Ue,V]=a.useState(!1),[Fe,Te]=a.useState(!1),[G,Ie]=a.useState({lime:"#84ff00",text:"#f5f5f7",bg:"#08090a"});a.useImperativeHandle(je,()=>F.current),a.useEffect(()=>{if(!F.current)return;const s=window.getComputedStyle(F.current),l=s.getPropertyValue("--peel-lime").trim(),L=s.getPropertyValue("--peel-text-primary").trim(),e=s.getPropertyValue("--peel-base").trim();Ie({lime:l||"#84ff00",text:L||"#f5f5f7",bg:e||"#08090a"})},[]);const K=D||G.lime,Q=Ee||G.text,T=ze||G.bg,S=Math.min(32,Math.max(6,b)),O=Math.min(1,Math.max(0,A)),Ce=.2+.5*O,q=S*Ce,J=v==="rings"?1:v==="dots"?2:0,Z=c==="left"?1:c==="right"?2:c==="center"?3:c==="bottom"?4:0,f=a.useRef({variantId:J,clampedPitch:S,clampedThickness:O,angle:p,drift:j,interactive:U,calmId:Z,calmAmount:x,resolvedColorA:K,resolvedColorB:Q,resolvedBg:T,paused:w}),H=a.useRef(null),$=a.useRef(null),ee=a.useRef(!1);a.useEffect(()=>{f.current={variantId:J,clampedPitch:S,clampedThickness:O,angle:p,drift:j,interactive:U,calmId:Z,calmAmount:x,resolvedColorA:K,resolvedColorB:Q,resolvedBg:T,paused:w},H.current&&(w||ee.current)&&H.current()},[J,S,O,p,j,U,Z,x,K,Q,T,w]);const me=a.useRef(w);return a.useEffect(()=>{me.current&&!w&&$.current&&$.current(),me.current=w},[w]),a.useEffect(()=>{const s=ue.current,l=F.current;if(!s||!l)return;const L={alpha:!1,antialias:!1,powerPreference:"low-power"};let e=s.getContext("webgl2",L)||s.getContext("webgl",L);if(!e){V(!0);return}function fe(n,o,g){const i=n.createShader(o);return i?(n.shaderSource(i,g),n.compileShader(i),n.getShaderParameter(i,n.COMPILE_STATUS)?i:(n.deleteShader(i),null)):null}function de(n){const o=fe(n,n.VERTEX_SHADER,Qe),g=fe(n,n.FRAGMENT_SHADER,Je);if(!o||!g)return null;const i=n.createProgram();return i?(n.attachShader(i,o),n.attachShader(i,g),n.linkProgram(i),n.getProgramParameter(i,n.LINK_STATUS)?i:(n.deleteProgram(i),null)):null}let t=de(e);if(!t){V(!0);return}const pe=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,pe),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let m={resolution:e.getUniformLocation(t,"u_resolution"),variant:e.getUniformLocation(t,"u_variant"),pitch:e.getUniformLocation(t,"u_pitch"),thickness:e.getUniformLocation(t,"u_thickness"),angle:e.getUniformLocation(t,"u_angle"),relAngle:e.getUniformLocation(t,"u_relAngle"),offsetB:e.getUniformLocation(t,"u_offsetB"),pitchScaleB:e.getUniformLocation(t,"u_pitchScaleB"),colorA:e.getUniformLocation(t,"u_colorA"),colorB:e.getUniformLocation(t,"u_colorB"),bg:e.getUniformLocation(t,"u_bg"),calm:e.getUniformLocation(t,"u_calm"),calmAmount:e.getUniformLocation(t,"u_calmAmount")},R=Math.min(window.devicePixelRatio||1,2),te=l.clientWidth||300,ne=l.clientHeight||150;function W(){!s||!l||!e||(te=l.clientWidth,ne=l.clientHeight,s.width=Math.round(te*R),s.height=Math.round(ne*R),e.viewport(0,0,s.width,s.height))}W();let re=0,oe=0,ie=0,B=0,Y=1,ae=1,y=!0,N=document.visibilityState==="visible",u=window.matchMedia("(prefers-reduced-motion: reduce)").matches;ee.current=u;let d=0;const he=performance.now();let M=he;const E=[];let I=null;function z(n){if(!e||!t)return;const o=f.current,g=Math.min((n-M)/1e3,.1);M=n;const i=(n-he)/1e3;E.length<40?E.push(g*1e3):(E.shift(),E.push(g*1e3),E.reduce((P,X)=>P+X,0)/E.length>22&&R>.75&&(R=R>1.5?1.5:R>1?1:.75,W()));const Re=1-Math.exp(-g/.35);ie+=(re-ie)*Re,B+=(oe-B)*Re;const De=1-Math.exp(-g/.4);ae+=(Y-ae)*De;let ye=2*(Math.PI/180),C=[0,0];if(!u)if(ye=(1.8+.8*Math.sin(2*Math.PI*i/18)*o.drift+ie)*(Math.PI/180),o.variantId===0)C=[i*.15*o.clampedPitch*o.drift+B,0];else if(o.variantId===1){const P=.6*o.clampedPitch*o.drift,X=2*Math.PI*i/24;C=[P*Math.cos(X)+B,P*Math.sin(X)+B]}else C=[i*.05*o.clampedPitch*o.drift+B,B];e.useProgram(t);const Ne=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(Ne),e.bindBuffer(e.ARRAY_BUFFER,pe),e.vertexAttribPointer(Ne,2,e.FLOAT,!1,0,0),e.uniform2f(m.resolution,te,ne),e.uniform1i(m.variant,o.variantId),e.uniform1f(m.pitch,o.clampedPitch),e.uniform1f(m.thickness,o.clampedThickness),e.uniform1f(m.angle,o.angle*(Math.PI/180)),e.uniform1f(m.relAngle,ye),e.uniform2f(m.offsetB,C[0],C[1]),e.uniform1f(m.pitchScaleB,u?1:ae);const[Ve,Oe,qe]=se(o.resolvedColorA),[He,$e,We]=se(o.resolvedColorB),[Ye,Xe,Ge]=se(o.resolvedBg);e.uniform3f(m.colorA,Ve,Oe,qe),e.uniform3f(m.colorB,He,$e,We),e.uniform3f(m.bg,Ye,Xe,Ge),e.uniform1i(m.calm,o.calmId),e.uniform1f(m.calmAmount,o.calmAmount),e.drawArrays(e.TRIANGLES,0,3)}H.current=()=>z(performance.now()),$.current=()=>{!f.current.paused&&y&&N&&!u&&(cancelAnimationFrame(d),M=performance.now(),d=requestAnimationFrame(k))};function k(n){!f.current.paused&&y&&N&&!u&&(z(n),d=requestAnimationFrame(k))}z(performance.now()),Te(!0),!u&&!f.current.paused&&(d=requestAnimationFrame(k));const ge=new IntersectionObserver(([n])=>{y=n.isIntersecting,y&&N&&!f.current.paused&&!u&&(cancelAnimationFrame(d),M=performance.now(),d=requestAnimationFrame(k))});ge.observe(l);const ve=new ResizeObserver(()=>{W(),z(performance.now())});ve.observe(l);function be(){N=document.visibilityState==="visible",N&&y&&!f.current.paused&&!u&&(cancelAnimationFrame(d),M=performance.now(),d=requestAnimationFrame(k))}document.addEventListener("visibilitychange",be);const xe=window.matchMedia("(prefers-reduced-motion: reduce)");function we(n){u=n.matches,ee.current=u,u?(cancelAnimationFrame(d),z(performance.now())):y&&N&&!f.current.paused&&(M=performance.now(),d=requestAnimationFrame(k))}xe.addEventListener("change",we);function _e(n){if(!f.current.interactive||u)return;const o=l?.getBoundingClientRect();if(!o)return;const g=((n.clientX-o.left)/o.width-.5)*2,i=((n.clientY-o.top)/o.height-.5)*2;re=g*3,oe=i*2*f.current.clampedPitch}function Ae(){!f.current.interactive||u||(Y=.85)}function Be(){!f.current.interactive||u||(Y=1)}function ke(){re=0,oe=0,Y=1}l.addEventListener("pointermove",_e,{passive:!0}),l.addEventListener("pointerdown",Ae,{passive:!0}),window.addEventListener("pointerup",Be,{passive:!0}),l.addEventListener("pointerleave",ke,{passive:!0});function Se(n){n.preventDefault(),cancelAnimationFrame(d),I=window.setTimeout(()=>{V(!0)},2e3)}function Le(){I&&clearTimeout(I),V(!1),s&&(e=s.getContext("webgl2",L)||s.getContext("webgl",L),e&&(t=de(e),t&&(m={resolution:e.getUniformLocation(t,"u_resolution"),variant:e.getUniformLocation(t,"u_variant"),pitch:e.getUniformLocation(t,"u_pitch"),thickness:e.getUniformLocation(t,"u_thickness"),angle:e.getUniformLocation(t,"u_angle"),relAngle:e.getUniformLocation(t,"u_relAngle"),offsetB:e.getUniformLocation(t,"u_offsetB"),pitchScaleB:e.getUniformLocation(t,"u_pitchScaleB"),colorA:e.getUniformLocation(t,"u_colorA"),colorB:e.getUniformLocation(t,"u_colorB"),bg:e.getUniformLocation(t,"u_bg"),calm:e.getUniformLocation(t,"u_calm"),calmAmount:e.getUniformLocation(t,"u_calmAmount")},W(),z(performance.now()),!u&&!f.current.paused&&(d=requestAnimationFrame(k)))))}return s.addEventListener("webglcontextlost",Se),s.addEventListener("webglcontextrestored",Le),()=>{H.current=null,$.current=null,cancelAnimationFrame(d),I&&clearTimeout(I),ge.disconnect(),ve.disconnect(),document.removeEventListener("visibilitychange",be),xe.removeEventListener("change",we),l.removeEventListener("pointermove",_e),l.removeEventListener("pointerdown",Ae),window.removeEventListener("pointerup",Be),l.removeEventListener("pointerleave",ke),s.removeEventListener("webglcontextlost",Se),s.removeEventListener("webglcontextrestored",Le),e&&t&&e.deleteProgram(t)}},[]),r.jsxs("div",{...ce,ref:F,className:Me("relative overflow-hidden",Pe),style:{backgroundColor:T,...ce.style},children:[Ue?r.jsx("div",{"aria-hidden":"true","data-testid":"moire-fallback",className:"pointer-events-none absolute inset-0 size-full",style:{backgroundColor:T,backgroundImage:`
                repeating-linear-gradient(${p+2}deg, rgba(245, 245, 247, 0.40) 0px, rgba(245, 245, 247, 0.40) ${q}px, transparent ${q}px, transparent ${S}px),
                repeating-linear-gradient(${p}deg, rgba(132, 255, 0, 0.90) 0px, rgba(132, 255, 0, 0.90) ${q}px, transparent ${q}px, transparent ${S}px)
              `,opacity:1,maskImage:"radial-gradient(ellipse at center, black 65%, transparent 95%)",WebkitMaskImage:"radial-gradient(ellipse at center, black 65%, transparent 95%)"}}):r.jsx("canvas",{ref:ue,"aria-hidden":"true",className:"pointer-events-none absolute inset-0 size-full",style:{opacity:Fe?1:0,transition:"opacity 0.4s ease-out"}}),le&&r.jsx("div",{className:"relative z-10 size-full",children:le})]})});function et(){const[_,v]=a.useState("lines"),[b,A]=a.useState(9),[p,j]=a.useState(50),U=a.useSyncExternalStore(c=>{const x=window.matchMedia("(max-width: 640px)");return x.addEventListener("change",c),()=>x.removeEventListener("change",c)},()=>window.matchMedia("(max-width: 640px)").matches,()=>!1);return r.jsx("div",{className:"w-full max-w-[540px] mx-auto p-0 sm:p-2",children:r.jsx("div",{className:"relative min-h-[480px] sm:min-h-[560px] w-full overflow-hidden rounded-2xl border border-[var(--peel-border,#232730)] bg-[#08090a] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)]",children:r.jsx(Ze,{variant:_,pitch:b,thickness:p/100,calm:U?"bottom":"left",calmAmount:.75,className:"absolute inset-0 size-full",children:r.jsxs("div",{className:"relative z-10 flex min-h-[480px] sm:min-h-[560px] flex-col justify-between p-4 sm:p-12",children:[r.jsxs("div",{className:"max-w-md pt-4 sm:pt-8",children:[r.jsx("span",{className:"text-xs font-medium text-zinc-400 sm:text-sm",children:"Northfield"}),r.jsx("h1",{className:"mt-3 text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.05] tracking-tight text-[#f5f5f7]",children:h?"Plan the week once.":"一次排好一周日程。"}),r.jsx("p",{className:"mt-4 max-w-[28ch] text-sm leading-relaxed text-zinc-400 sm:text-base",children:h?"Northfield turns scattered calendars into one calm schedule.":"Northfield 把分散的日历整合成一份清晰的日程。"}),r.jsxs("div",{className:"mt-8 flex flex-col gap-3 sm:flex-row sm:items-center",children:[r.jsx("button",{type:"button",className:"h-[44px] w-full rounded-[10px] bg-[#84ff00] px-6 text-sm font-medium text-[#08090a] transition-opacity hover:opacity-90 active:scale-[0.98] sm:w-auto",children:h?"Start free":"免费开始"}),r.jsx("button",{type:"button",className:"h-[44px] w-full rounded-[10px] border border-zinc-700 px-6 text-sm font-medium text-[#f5f5f7] transition-colors hover:border-zinc-500 active:scale-[0.98] sm:w-auto",children:h?"See how it works":"了解使用方法"})]})]}),r.jsxs("div",{className:"mt-6 flex w-full flex-col gap-3 rounded-xl border border-[var(--peel-border,#232730)] bg-[var(--peel-surface,#12141a)] p-2.5 sm:mt-0 sm:w-fit sm:flex-row sm:items-center sm:gap-4 sm:p-1.5 sm:px-3",children:[r.jsx("div",{role:"group","aria-label":h?"Select pattern variant":"选择图案样式",className:"flex items-center gap-1",children:["lines","rings","dots"].map(c=>{const x={lines:h?"Lines":"线条",rings:h?"Rings":"圆环",dots:h?"Dots":"圆点"},D=_===c;return r.jsx("button",{type:"button","aria-pressed":D,onClick:()=>v(c),className:Me("flex-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors sm:flex-initial",D?"bg-white/[0.12] text-white":"text-zinc-400 hover:text-zinc-200"),children:x[c]},c)})}),r.jsx("div",{className:"hidden h-4 w-px bg-[var(--peel-border,#232730)] sm:block"}),r.jsxs("div",{className:"flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-4",children:[r.jsxs("div",{className:"flex flex-1 items-center gap-2 sm:flex-initial",children:[r.jsx("label",{htmlFor:"moire-size",className:"text-xs font-sans text-zinc-400 select-none",children:h?"Size":"尺寸"}),r.jsx("input",{id:"moire-size",type:"range",min:6,max:32,step:1,value:b,onChange:c=>A(Number(c.target.value)),"aria-label":h?"Size":"尺寸",className:"h-5 w-full sm:w-20 cursor-pointer appearance-none bg-transparent outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#84ff00] focus-visible:ring-offset-1 focus-visible:ring-offset-[#12141a] rounded [&::-webkit-slider-runnable-track]:h-[2px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[#232730] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#84ff00] [&::-webkit-slider-thumb]:-mt-[6px] [&::-moz-range-track]:h-[2px] [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[#232730] [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[14px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#84ff00]"}),r.jsx("span",{className:"w-5 text-right font-sans text-xs tabular-nums text-zinc-300 select-none",children:b})]}),r.jsxs("div",{className:"flex flex-1 items-center gap-2 sm:flex-initial",children:[r.jsx("label",{htmlFor:"moire-thickness",className:"text-xs font-sans text-zinc-400 select-none",children:h?"Thickness":"厚度"}),r.jsx("input",{id:"moire-thickness",type:"range",min:0,max:100,step:1,value:p,onChange:c=>j(Number(c.target.value)),"aria-label":h?"Thickness":"厚度",className:"h-5 w-full sm:w-20 cursor-pointer appearance-none bg-transparent outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#84ff00] focus-visible:ring-offset-1 focus-visible:ring-offset-[#12141a] rounded [&::-webkit-slider-runnable-track]:h-[2px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[#232730] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:w-[14px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#84ff00] [&::-webkit-slider-thumb]:-mt-[6px] [&::-moz-range-track]:h-[2px] [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[#232730] [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[14px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#84ff00]"}),r.jsx("span",{className:"w-6 text-right font-sans text-xs tabular-nums text-zinc-300 select-none",children:p})]})]})]})]})})})})}function at(){return r.jsx("div",{className:"stage",style:{width:"min(960px, 100%)"},children:r.jsx(et,{})})}export{at as default};
