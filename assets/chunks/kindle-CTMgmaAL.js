import{r as n,j as e}from"./client-C42KW-Vk.js";import{s as R}from"./stage-i18n-CrbE8SK_.js";import{u as N}from"./use-reduced-motion-Di2stSNt.js";import{u as C}from"./use-visibility-pause-DhUfuEUa.js";import{c as M}from"./utils-nMyXSn7x.js";import"./clsx-B-dksMZM.js";import"./bundle-mjs-BMYCqTks.js";const A=1500;function F(k){let d=2166136261;for(let l=0;l<k.length;l++)d=Math.imul(d^k.charCodeAt(l),16777619);return(d>>>0)/4294967296*Math.PI*2}function $({children:k,className:d,style:l,color:f="rgba(255,255,255,0.55)",rimColor:v="rgba(255,255,255,0.3)",radius:p=240,borderGlow:x=!0,idle:y=!0,...w}){const r=N(),s=n.useRef(!1),c=n.useRef(0),h=n.useRef({on:!1,since:0}),b=F(n.useId()),g=n.useRef(null),i=C(u=>{const a=g.current,t=h.current;if(!a||s.current)return;const o=performance.now()-c.current>A;if(o!==t.on&&(t.on=o,a.setAttribute("data-hover",o?"ghost":"false")),!o)return;const m=50+34*Math.sin(u*.37+b),E=42+30*Math.sin(u*.26+b*1.7+1.3);a.style.setProperty("--kindle-x",`${m.toFixed(2)}%`),a.style.setProperty("--kindle-y",`${E.toFixed(2)}%`)},{paused:!y||r});n.useEffect(()=>{g.current=i.current}),n.useEffect(()=>{c.current=performance.now()},[]);const j=n.useCallback(u=>{if(r)return;const a=i.current;if(!a)return;c.current=performance.now(),s.current||(s.current=!0,h.current.on=!1,a.setAttribute("data-hover","true"));const t=a.getBoundingClientRect(),o=(u.clientX-t.left)/t.width*100,m=(u.clientY-t.top)/t.height*100;a.style.setProperty("--kindle-x",`${o.toFixed(2)}%`),a.style.setProperty("--kindle-y",`${m.toFixed(2)}%`)},[r,i]),z=n.useCallback(()=>{r||(s.current=!0,h.current.on=!1,c.current=performance.now(),i.current?.setAttribute("data-hover","true"))},[r,i]),P=n.useCallback(()=>{s.current=!1,h.current.on=!1,c.current=performance.now(),i.current?.setAttribute("data-hover","false")},[i]);return e.jsxs("div",{ref:i,"data-crucible":"kindle","data-hover":"false","data-reduced-motion":r,onPointerMove:j,onPointerEnter:z,onPointerLeave:P,className:M("group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900",d),style:{"--kindle-color":f,"--kindle-rim":v,"--kindle-radius":`${p}px`,"--kindle-haze-radius":`${p*1.5}px`,"--kindle-x":"50%","--kindle-y":"30%",...l},...w,children:[e.jsx("style",{children:`
        @property --kindle-x {
          syntax: "<percentage>";
          inherits: true;
          initial-value: 50%;
        }
        @property --kindle-y {
          syntax: "<percentage>";
          inherits: true;
          initial-value: 30%;
        }
        [data-crucible="kindle"] {
          isolation: isolate;
          /* Registered custom properties interpolate, so the glow trails the
             pointer with a soft eased lag instead of snapping per-frame.
             Unregistered fallback (older engines) just follows instantly. */
          transition:
            --kindle-x 240ms cubic-bezier(0.22, 1, 0.36, 1),
            --kindle-y 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        [data-crucible="kindle"] .kindle-grain,
        [data-crucible="kindle"] .kindle-bevel,
        [data-crucible="kindle"] .kindle-rest,
        [data-crucible="kindle"] .kindle-sheen,
        [data-crucible="kindle"] .kindle-core,
        [data-crucible="kindle"] .kindle-haze,
        [data-crucible="kindle"] .kindle-border {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
        }

        /* Machined depth: top-lit inner bevel (bright top return, dark bottom),
           a hairline inner ring, and a soft inner vignette that seats the
           surface. Always on — this is the card's material, not an effect. */
        [data-crucible="kindle"] .kindle-bevel {
          box-shadow:
            inset 0 1px 0 color-mix(in oklab, var(--kindle-rim) 55%, transparent),
            inset 0 2px 10px -6px color-mix(in oklab, var(--kindle-rim) 60%, transparent),
            inset 0 -1px 0 rgba(0, 0, 0, 0.55),
            inset 0 -18px 34px -22px rgba(0, 0, 0, 0.7),
            inset 0 0 0 1px rgba(255, 255, 255, 0.03);
          background: radial-gradient(
            135% 120% at 50% -20%,
            transparent 55%,
            rgba(0, 0, 0, 0.28) 100%
          );
        }

        /* Fine grain over the surface (under the content) — kills gradient
           banding and gives the light a shader-like, non-flat read. */
        [data-crucible="kindle"] .kindle-grain {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='k'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23k)'/%3E%3C/svg%3E");
          opacity: 0.05;
          mix-blend-mode: overlay;
        }

        /* Idle breathing glow: a soft top-lit haze that swells and recedes so
           the card has life at rest. Signature hue, slow. */
        [data-crucible="kindle"] .kindle-rest {
          opacity: 1;
          transform-origin: 50% -10%;
          background:
            radial-gradient(
              120% 80% at 50% -18%,
              color-mix(in oklab, var(--kindle-rim) 34%, transparent),
              color-mix(in oklab, var(--kindle-rim) 10%, transparent) 46%,
              transparent 70%
            ),
            radial-gradient(
              70% 50% at 50% 118%,
              color-mix(in oklab, var(--kindle-color) 12%, transparent),
              transparent 72%
            );
          animation: kindle-breathe 6400ms ease-in-out infinite;
          transition: opacity 400ms ease;
        }
        [data-crucible="kindle"][data-hover="true"] .kindle-rest {
          opacity: 0.5;
        }
        [data-crucible="kindle"][data-hover="ghost"] .kindle-rest {
          opacity: 0.75;
        }

        /* Drifting sheen: a wide diagonal light bar that slides slowly across
           the face — a second, independent thread of idle motion. */
        [data-crucible="kindle"] .kindle-sheen {
          opacity: 0.55;
          background: linear-gradient(
            114deg,
            transparent 38%,
            color-mix(in oklab, var(--kindle-rim) 16%, transparent) 50%,
            transparent 62%
          );
          background-size: 230% 100%;
          background-repeat: no-repeat;
          background-position: -20% 0;
          mix-blend-mode: screen;
          animation: kindle-sheen-drift 12s ease-in-out infinite alternate;
          transition: opacity 400ms ease;
        }
        [data-crucible="kindle"][data-hover="true"] .kindle-sheen {
          opacity: 0.28;
        }

        /* Wide signature-hue halo with a faint conic sheen woven in — the
           volumetric outer glow that the hot core rides inside of. */
        [data-crucible="kindle"] .kindle-haze {
          opacity: 0;
          background:
            conic-gradient(
              from 130deg at var(--kindle-x) var(--kindle-y),
              transparent,
              color-mix(in oklab, var(--kindle-rim) 10%, transparent) 22%,
              transparent 46%,
              color-mix(in oklab, var(--kindle-rim) 8%, transparent) 72%,
              transparent
            ),
            radial-gradient(
              var(--kindle-haze-radius) circle at var(--kindle-x) var(--kindle-y),
              color-mix(in oklab, var(--kindle-rim) 34%, transparent),
              color-mix(in oklab, var(--kindle-rim) 14%, transparent) 45%,
              transparent 78%
            );
          mix-blend-mode: screen;
          transform-origin: var(--kindle-x) var(--kindle-y);
          animation: kindle-pulse 3200ms ease-in-out infinite;
          transition: opacity 350ms ease;
        }

        /* Tight hot core: white-hot center melting into the signature hue —
           the two-layer read is what makes the light feel volumetric. */
        [data-crucible="kindle"] .kindle-core {
          opacity: 0;
          background: radial-gradient(
            calc(var(--kindle-radius) * 0.58) circle at var(--kindle-x) var(--kindle-y),
            color-mix(in oklab, var(--kindle-color) 72%, white),
            color-mix(in oklab, var(--kindle-color) 52%, transparent) 30%,
            color-mix(in oklab, var(--kindle-color) 22%, transparent) 58%,
            transparent 76%
          );
          mix-blend-mode: screen;
          transition: opacity 350ms ease;
        }

        /* Border bloom: a 1px gradient ring that brightens — and softly
           blooms — on the edge segment nearest the cursor. */
        [data-crucible="kindle"] .kindle-border {
          opacity: 0;
          padding: 1px;
          background: radial-gradient(
            calc(var(--kindle-radius) * 0.95) circle at var(--kindle-x) var(--kindle-y),
            color-mix(in oklab, var(--kindle-color) 40%, white),
            color-mix(in oklab, var(--kindle-color) 75%, transparent) 32%,
            transparent 64%
          );
          filter: drop-shadow(0 0 5px color-mix(in oklab, var(--kindle-color) 45%, transparent));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          mask-composite: exclude;
          transition: opacity 350ms ease;
        }

        [data-crucible="kindle"][data-hover="true"] .kindle-core,
        [data-crucible="kindle"][data-hover="true"] .kindle-haze,
        [data-crucible="kindle"][data-hover="true"] .kindle-border {
          opacity: 1;
        }
        /* Ghost spotlight: a deliberate, dimmer pass — never a full hover. Slow
           fades so its arrival and departure read as light, not a toggle. */
        [data-crucible="kindle"][data-hover="ghost"] .kindle-core,
        [data-crucible="kindle"][data-hover="ghost"] .kindle-haze,
        [data-crucible="kindle"][data-hover="ghost"] .kindle-border {
          opacity: 0.5;
          transition-duration: 900ms;
        }
        [data-crucible="kindle"][data-hover="ghost"] {
          transition:
            --kindle-x 600ms linear,
            --kindle-y 600ms linear;
        }

        @keyframes kindle-breathe {
          0%, 100% { opacity: 0.82; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        @keyframes kindle-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes kindle-sheen-drift {
          from { background-position: -25% 0; }
          to { background-position: 125% 0; }
        }

        /* Reduced motion: a designed, legible static frame — machined bevel,
           grain, a still resting glow, a fixed sheen, and a soft centered
           spotlight pinned at the default position. Never blank, never frozen
           mid-animation. */
        [data-crucible="kindle"][data-reduced-motion="true"] {
          transition: none;
        }
        [data-crucible="kindle"][data-reduced-motion="true"] .kindle-rest {
          opacity: 1;
          transform: scale(1);
          animation: none;
          transition: none;
        }
        [data-crucible="kindle"][data-reduced-motion="true"] .kindle-sheen {
          opacity: 0.4;
          background-position: 62% 0;
          animation: none;
          transition: none;
        }
        [data-crucible="kindle"][data-reduced-motion="true"] .kindle-core {
          opacity: 0.42;
          animation: none;
          transition: none;
        }
        [data-crucible="kindle"][data-reduced-motion="true"] .kindle-haze {
          opacity: 0.32;
          transform: scale(1);
          animation: none;
          transition: none;
        }
        [data-crucible="kindle"][data-reduced-motion="true"] .kindle-border {
          opacity: 0.5;
          transition: none;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-crucible="kindle"] .kindle-rest,
          [data-crucible="kindle"] .kindle-sheen,
          [data-crucible="kindle"] .kindle-haze {
            animation: none;
          }
        }
      `}),e.jsx("div",{className:"kindle-grain","aria-hidden":!0}),e.jsx("div",{className:"kindle-bevel","aria-hidden":!0}),e.jsx("div",{className:"kindle-rest","aria-hidden":!0}),e.jsx("div",{className:"kindle-sheen","aria-hidden":!0}),e.jsx("div",{className:"kindle-haze","aria-hidden":!0}),e.jsx("div",{className:"kindle-core","aria-hidden":!0}),x&&e.jsx("div",{className:"kindle-border","aria-hidden":!0}),e.jsx("div",{className:"relative z-10",children:k})]})}function q(){return e.jsx("div",{className:"stage",children:e.jsx($,{data:[18,34,28,52,46,68,61,84],children:R?"Yuanji · Live Preview":"源集 · 实时预览"})})}export{q as default};
