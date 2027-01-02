import{r as A,j as L}from"./client-C42KW-Vk.js";const F=30,O=2,P=`#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`;let d=null,f=null,T=!1,b=new Map;const x=new Set;let R=null,m=0,w=0,y=0,S=null;function M(){return d?!0:T||typeof document>"u"?!1:(f=document.createElement("canvas"),d=f.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"low-power"}),d?(f.addEventListener("webglcontextlost",t=>{t.preventDefault(),b=new Map,cancelAnimationFrame(m),m=0}),f.addEventListener("webglcontextrestored",()=>g()),R=new IntersectionObserver(t=>{for(const e of t)for(const n of x)n.cv===e.target&&(n.on=e.isIntersecting);g()}),S=matchMedia("(prefers-reduced-motion: reduce)"),S.addEventListener("change",g),y=performance.now(),!0):(T=!0,!1))}function N(t){const e=d,n=b.get(t);if(n)return n;const r=(h,u)=>{const c=e.createShader(h);return e.shaderSource(c,u),e.compileShader(c),e.getShaderParameter(c,e.COMPILE_STATUS)?c:(console.error("[instrument] glass shader:",e.getShaderInfoLog(c)),null)},a=r(e.VERTEX_SHADER,P),o=r(e.FRAGMENT_SHADER,`#version 300 es
`+t);if(!a||!o)return null;const s=e.createProgram();if(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS))return console.error("[instrument] glass program:",e.getProgramInfoLog(s)),null;const i=new Map;for(let h=0,u=e.getProgramParameter(s,e.ACTIVE_UNIFORMS);h<u;h++){const c=e.getActiveUniform(s,h);i.set(c.name.replace(/\[0\]$/,""),c.type)}const l={p:s,loc:new Map,types:i};return b.set(t,l),l}function p(t,e,n){const r=d;t.loc.has(e)||t.loc.set(e,r.getUniformLocation(t.p,e));const a=t.loc.get(e);if(!a)return;const o=typeof n=="number"?[n]:n;switch(t.types.get(e)){case r.FLOAT:r.uniform1fv(a,o);break;case r.FLOAT_VEC2:r.uniform2fv(a,o);break;case r.FLOAT_VEC3:r.uniform3fv(a,o);break;case r.FLOAT_VEC4:r.uniform4fv(a,o);break;case r.INT:r.uniform1i(a,o[0]);break}}function E(t){m=0;const e=d;if(!e||e.isContextLost())return;const n=[...x].filter(o=>o.on);if(!n.length)return;const r=S.matches;if(r||(m=requestAnimationFrame(E)),!r&&t-w<1e3/F-4)return;w=t;const a=Math.min(devicePixelRatio||1,O);for(const o of n){const s=Math.round(o.cv.clientWidth*a),i=Math.round(o.cv.clientHeight*a);if(!s||!i)continue;(o.cv.width!==s||o.cv.height!==i)&&(o.cv.width=s,o.cv.height=i),(f.width<s||f.height<i)&&(f.width=Math.max(f.width,s),f.height=Math.max(f.height,i));const l=N(o.draw.frag);if(!l)continue;const h=r?o.draw.still??0:(t-y)/1e3;e.useProgram(l.p),e.viewport(0,0,s,i),p(l,"R",[s,i]),p(l,"T",h),p(l,"D",a);for(const[u,c]of Object.entries(o.draw.uniforms(h)))p(l,u,c);e.drawArrays(e.TRIANGLES,0,3),o.ctx.drawImage(f,0,f.height-i,s,i,0,0,s,i)}}function g(){!m&&d&&(m=requestAnimationFrame(E))}function q(t,e){if(!M())return null;const n=t.getContext("2d");if(!n)return null;const r={cv:t,ctx:n,draw:e,on:!1};return x.add(r),R.observe(t),g(),()=>{x.delete(r),R?.unobserve(t)}}const G=["blue","red","violet","green"],D=`precision highp float;
uniform vec2 R; uniform float T, D;
uniform vec3 uStop[5]; uniform vec3 uBright; uniform vec3 uBg;
out vec4 o;
const float TAU=6.2831853, LOOP=8.9, PHASE=.8;
/* the Edge's setting: the form is 1.5 times the screen's long side across, turned 200 degrees */
const float ZOOM=1.5, TURN=200., DIR=208., SPREAD=.8, BEND=.5, BLEND=.27, FLOW=.8;
const vec2 LIGHT=vec2(.35,.11); const float TRAVEL=.41, STRENGTH=.3, HIGH=.3, RIM=.5, RIMTINT=.7, HALO=.3, HALOK=.4;
const float SOFT=4., GRAIN=.16, GRAINPX=1.5;

vec3 lab2lin(vec3 c){
  vec3 l=vec3(c.x+.3963377774*c.y+.2158037573*c.z,c.x-.1055613458*c.y-.0638541728*c.z,c.x-.0894841775*c.y-1.2914855480*c.z); l=l*l*l;
  return vec3(4.0767416621*l.x-3.3077115913*l.y+.2309699292*l.z,-1.2684380046*l.x+2.6097574011*l.y-.3413193965*l.z,-.0041960863*l.x-.7034186147*l.y+1.7076147010*l.z); }
vec3 lin2srgb(vec3 c){ c=clamp(c,0.,1.); return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }
/* highlights roll off instead of clipping */
vec3 roll(vec3 c){ vec3 k=.8+.2*tanh((c-.8)/.2); return mix(max(c,0.),k,step(.8,c)); }
float hash(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y); }
/* the ramp: light at 0, dark at 1, the stops evenly spaced; blend eases each step */
vec3 ramp(float t){ t=clamp(t,0.,1.)*4.; int i=int(min(floor(t),3.)); float f=t-float(i); f=mix(f,f*f*(3.-2.*f),BLEND);
  return mix(uStop[i],uStop[i+1],f); }
/* the form: a river stone, a little lopsided. Form space, radius about 1 */
float sdForm(vec2 p){ float a=atan(p.y,p.x); return (length(p)-(1.+.07*sin(2.*a+1.)+.045*sin(3.*a-.4)))*.8; }
/* the light: a slow figure on a closed path, home again at the end of the loop */
vec2 lightAt(float ph){ return LIGHT+TRAVEL*.5*vec2(sin(ph)+.35*sin(3.*ph),.7*(sin(2.*ph+.7)-sin(.7))); }

void main(){
  float ph=TAU*fract(T/LOOP+PHASE);
  float unit=.5*max(R.x,R.y);                        /* device px per screen unit: the long side */
  float Rf=.62*ZOOM;
  vec2 p=(gl_FragCoord.xy-.5*R)/unit;
  float cr=cos(radians(TURN)), sr=sin(radians(TURN));
  mat2 toForm=mat2(cr,-sr,sr,cr), toScreen=mat2(cr,sr,-sr,cr);
  vec2 f=toForm*p/Rf;
  float br=1.+.025*sin(ph);                           /* breathing */
  float d=sdForm(f/br)*br*Rf;
  vec2 e=vec2(.003,0);
  vec2 g=toScreen*normalize(vec2(sdForm((f+e.xy)/br)-sdForm((f-e.xy)/br),sdForm((f+e.yx)/br)-sdForm((f-e.yx)/br))+1e-6);
  /* surface: a dome rising from the edge */
  float h=sqrt(clamp(-d/(.55*Rf),0.,1.));
  vec3 n=normalize(vec3(-dFdx(h),-dFdy(h),1.2/(.55*Rf*unit)));
  /* colour: the ramp runs along a direction, bent round the form's middle, stirred by a slow flow */
  vec2 pq=d>0.?p-g*d:p; vec2 qb=pq/Rf;
  float dir=radians(DIR)+.06*sin(ph); vec2 ax=vec2(cos(dir),sin(dir));
  float u=dot(qb,ax), v=dot(qb,vec2(-ax.y,ax.x));
  float t=.5+.5*(u-BEND*.55*(v*v-.3));
  vec2 fl=.8*vec2(cos(ph),sin(ph));
  float n1=noise(qb*1.4+fl), n2=noise(qb*1.4+vec2(n1,-n1)*1.3-fl.yx);
  t+=.08*sin(ph)+.3*FLOW*(n2-.5);
  t=.5+(t-.5)/SPREAD*.8;
  vec3 lab=ramp(t);
  /* a soft edge, in CSS px */
  float dpx=d*unit, w=max(1.5,SOFT*D);
  float cov=1.-smoothstep(-.5*w,.5*w,dpx);
  /* light: a soft bloom where it falls, a rim on the side that faces it */
  vec2 L2=lightAt(ph); vec3 L=normalize(vec3(L2,.8));
  vec3 rgb=lab2lin(lab);
  vec3 hot=lab2lin(vec3(min(uBright.x+.08,1.),uBright.yz*.6));
  vec2 dq=pq-L2*Rf*.5; float sg=Rf*mix(.15,.55,HIGH);
  rgb+=hot*exp(-dot(dq,dq)/(sg*sg))*STRENGTH*.6*(.5+.5*max(dot(n,L),0.));
  vec2 Lxy=normalize(L2+1e-6);
  float rim=pow(1.-n.z,4.)*smoothstep(-.3,.9,dot(g,Lxy))*smoothstep(.4,1.,cov);
  rgb+=mix(hot,lab2lin(vec3(lab.x+.12,lab.yz*1.5)),RIMTINT)*rim*RIM*2.5;
  /* halo: the form's colour carried into the glass, a little further on the lit side */
  float lean=.6+.4*smoothstep(-1.,1.,dot(g,Lxy));
  float hs=max(HALO*Rf*unit*lean*(1.+.2*sin(ph+2.)),1.);
  float k=exp(-max(dpx,0.)/hs);
  float a=clamp(cov+(1.-cov)*HALOK*k*k,0.,1.);
  vec3 c=lin2srgb(roll(mix(uBg,rgb,a)));
  /* grain: fixed cells in CSS px, still, on the form and just past its edge */
  float gz=hash(floor(gl_FragCoord.xy/max(GRAINPX*D,1.)))*2.-1.;
  c+=gz*GRAIN*.11*(1.-smoothstep(0.,max(.4*Rf*unit,w),dpx));
  o=vec4(clamp(c,0.,1.),1.); }`,v=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4;function k(t){const e=t.trim(),n=/^#([0-9a-f]{6})$/i.exec(e);if(n){const a=parseInt(n[1],16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}const r=/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/i.exec(e);return r?[+r[1]/255,+r[2]/255,+r[3]/255]:null}function z([t,e,n]){t=v(t),e=v(e),n=v(n);const r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);return[.2104542553*r+.793617785*a-.0040720468*o,1.9779984951*r-2.428592205*a+.4505937099*o,.0259040371*r+.7827717662*a-.808675766*o]}function _({tint:t}){const e=A.useRef(null);return A.useEffect(()=>{const n=e.current;if(!n)return;const r=getComputedStyle(n),a=c=>k(r.getPropertyValue(`--sk-glass-${t}-${c}`)),o=["1","2","3","4","5"].map(a),s=a("bg");if(o.some(c=>!c)||!s)return;const i=o.map(c=>z(c)),l=new Float32Array(15);i.forEach((c,I)=>l.set(c,I*3));const h={uStop:l,uBright:i[0],uBg:s.map(v)},u=q(n,{frag:D,uniforms:()=>h,still:0});return()=>u?.()},[t]),L.jsx("div",{className:"sk-gls-edge","aria-hidden":!0,children:L.jsx("canvas",{ref:e})})}export{G as GLASS_TINTS,_ as GlassEdge};
