const l=[["#045f64","#0f3f42","#c6f56f","#9fd4d6"],["#1e293b","#0f172a","#38bdf8","#cbd5e1"],["#312e81","#1e1b4b","#c084fc","#e0e7ff"],["#14532d","#052e16","#86efac","#dcfce7"],["#7c2d12","#431407","#fdba74","#ffedd5"],["#3f3f46","#18181b","#f4f4f5","#a1a1aa"],["#0c4a6e","#082f49","#67e8f9","#cffafe"],["#4c1d95","#2e1065","#f0abfc","#f5d0fe"]];function d(c){let t=2166136261;for(let e=0;e<c.length;e++)t^=c.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function y(c){const t=d(c),[e,o,f,i]=l[t%l.length],a=180+t%440,r=120+(t>>4)%240,s=90+(t>>8)%90,n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${e}"/>
        <stop offset="100%" stop-color="${o}"/>
      </linearGradient>
      <radialGradient id="o" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${f}" stop-opacity="0.78"/>
        <stop offset="100%" stop-color="${f}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="560" fill="url(#g)"/>
    <circle cx="${a}" cy="${r}" r="${s*1.9}" fill="url(#o)"/>
    <circle cx="${a}" cy="${r}" r="${Math.round(s*.55)}" fill="${i}" opacity="0.22"/>
    <path d="M0 420 Q220 ${310+t%80} 420 390 T800 350 L800 560 L0 560 Z" fill="${o}" opacity="0.65"/>
    <g stroke="${i}" stroke-opacity="0.12" stroke-width="1">
      <line x1="0" y1="140" x2="800" y2="140"/><line x1="0" y1="280" x2="800" y2="280"/><line x1="0" y1="420" x2="800" y2="420"/>
      <line x1="200" y1="0" x2="200" y2="560"/><line x1="400" y1="0" x2="400" y2="560"/><line x1="600" y1="0" x2="600" y2="560"/>
    </g>
  </svg>`;return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n)}export{y as t};
