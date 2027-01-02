import{A as J,d as V}from"./runtime-Cj9diCct.js";const _=`
<div class="stage" id="s-nm">
  <div class="nm-outer">
    <div class="nm">
      <div class="dim"></div>
      <div class="cutin" aria-hidden="true">
        <svg viewBox="0 0 600 90" preserveAspectRatio="none">
          <!-- Radiating high-speed manga speedlines -->
          <g stroke="#ffffff" stroke-opacity="0.32" stroke-width="2">
            <line x1="0" y1="12" x2="600" y2="12"/><line x1="0" y1="24" x2="600" y2="24"/>
            <line x1="0" y1="68" x2="600" y2="68"/><line x1="0" y1="79" x2="600" y2="79"/>
          </g>
          <g stroke="#34d8ff" stroke-opacity="0.55" stroke-width="3">
            <line x1="40" y1="36" x2="580" y2="32"/><line x1="10" y1="56" x2="550" y2="59"/>
          </g>
          <!-- Fierce stylized anime power-eye glint (pure abstract graphic silhouette) -->
          <g transform="translate(260, 45)">
            <path d="M-86 4 Q-22 -24 72 -12 Q24 14 -86 4 Z" fill="#090b18" stroke="#34d8ff" stroke-width="2.5"/>
            <path d="M-46 0 Q-6 -14 42 -6 Q6 10 -46 0 Z" fill="#ffffff"/>
            <circle cx="0" cy="-2" r="9" fill="#ffbe2e"/>
            <circle cx="0" cy="-2" r="4.5" fill="#e8194a"/>
            <circle cx="2" cy="-4" r="2" fill="#ffffff"/>
            <!-- Blazing horizontal eye-glint flare -->
            <path d="M-160 -2 L0 -6 L190 -2 L0 2 Z" fill="#ffffff" opacity="0.92"/>
            <path d="M-4 -36 L0 -2 L4 34 L-4 -2 Z" fill="#34d8ff" opacity="0.88"/>
          </g>
        </svg>
      </div>
      <div class="toast-slot">
        <div class="toast" role="status" aria-live="polite">
          <div class="ico">!</div>
          <div>
            <b>NEW MESSAGE</b>
            <span class="msg"></span>
          </div>
          <button class="x" type="button" aria-label="Dismiss notification">×</button>
        </div>
      </div>
    </div>
    <button class="nm-send" type="button">Send cut-in alert</button>
  </div>
</div>
<p class="line" id="l-nm">Trigger a super cut-in alert, then click × to bisect it.</p>
`;class tt extends J{static key="nm";static markup=_;setup(y){const{document:x,soloKey:at,state:st,ELEMENTS:ot,getElement:S,elStyleIdx:rt,sound:L,spawnSfx:E,mountLiveSfx:it,layoutCallbacks:M,api:R,makeAura:W,makeFx:P,shake:T,flashHot:F,rgbRecoil:C,announce:A}=y;(()=>{const b=x.getElementById("s-nm"),U=b.closest(".cell"),s=b.querySelector(".nm"),D=s.querySelector(".dim"),Q=s.querySelector(".cutin"),o=s.querySelector(".toast-slot"),t=s.querySelector(".toast"),Y=t.querySelector(".msg"),Z=t.querySelector(".x"),G=b.querySelector(".nm-send"),v=x.getElementById("l-nm"),d=W(s,{mode:"flameBar",palette:"solar",height:22,speed:1.5,z:6}),f=P(s,{z:9,bleed:0}),z=["Challenger approaching — lobby match ready in 5s.","Combo rank S++ achieved! Replay saved to gallery.","Super gauge full — Overdrive deployment unlocked.","Frame data updated: zero dropped frames on GPU."];let O=0,p=!1,u=!1,N=0;function X(){const e=o.offsetLeft,l=o.offsetTop,a=t.offsetWidth||s.clientWidth-36,c=t.offsetHeight||68;d.place(e-16,l-48,a+32,c+48+14,{cx:16+a/2,cy:48+c/2,hw:a/2,hh:c/2,r:14}),d.p1=16+a,d.level=1.6}M.push(X);function q(i){if(u)return;B=typeof i=="string"?i:null,u=!0,p=!1,d.snap(0),t.classList.remove("up"),t.style.opacity="0",Y.textContent=B??y.host.getAttribute("message")??z[O++%z.length],F(U,1700),L.cutIn(),v.textContent="SUPER CUT-IN INTERRUPT!";const n=s.clientWidth,r=s.clientHeight;D.animate([{opacity:0},{opacity:.72,offset:.14},{opacity:.65,offset:.74},{opacity:0}],{duration:920,fill:"forwards"}),Q.animate([{opacity:1,transform:"rotate(-7deg) translateX(-110%) scaleY(0.45)"},{opacity:1,transform:"rotate(-7deg) translateX(0%) scaleY(1.06)",offset:.15},{opacity:1,transform:"rotate(-7deg) translateX(2%) scaleY(1.0)",offset:.74},{opacity:0,transform:"rotate(-7deg) translateX(110%) scaleY(0.35)"}],{duration:820,easing:"cubic-bezier(0.14, 0.9, 0.25, 1)",fill:"forwards"}),f.speedLines(0,r*.45,n,r*.45,{n:18,spreadY:56,dur:640,color:"#38e4ff"}),E(s,"カッ!!",{x:n*.76,y:r*.28,palette:"cyan",size:32,tilt:-14,dur:760}),setTimeout(()=>{X(),t.classList.add("up"),t.animate([{opacity:0,transform:"translateY(-38px) scale(1.08, 0.88)"},{opacity:1,transform:"translateY(4px) scale(0.98, 1.04)",offset:.52},{opacity:1,transform:"translateY(0) scale(1)"}],{duration:280,easing:"cubic-bezier(0.2, 1.5, 0.35, 1)",fill:"forwards"}),T(s,5,220),C(t);const e=S(),l=o.offsetLeft+t.offsetWidth/2,a=o.offsetTop+t.offsetHeight/2;f.ring(l,a,{r0:26,r1:155,dur:360,color:e.hex.sec,outerColor:e.hex.pri,width:7,aspect:.32}),f.bolt(o.offsetLeft+10,o.offsetTop+6,o.offsetLeft+t.offsetWidth-10,o.offsetTop+t.offsetHeight-6,{dur:280,width:2.2,midColor:e.hex.boltMid,outerColor:e.hex.boltOut,outerColorDark:e.hex.boltDark}),f.sparks(l,a,{n:18,speed:230,dur:440,colors:e.hex.sparks}),d.on=!0,p=!0,u=!1,v.textContent="Alert landed with live HDR flame border. Click × to katana-bisect it.",A(`New message: ${Y.textContent}`)},580)}let B=null;function H({holdMs:i=0}={}){if(!p||u)return;y.emit("aura-dismiss"),p=!1,u=!0,d.snap(0),t.classList.remove("up");const n=S(),r=o.offsetLeft,e=o.offsetTop,l=t.offsetWidth,a=t.offsetHeight;t.getAnimations().forEach(h=>h.cancel());const c=t.cloneNode(!0),m=t.cloneNode(!0);c.className="toast half",m.className="toast half",c.style.opacity="1",m.style.opacity="1",c.style.clipPath="polygon(0 0, 100% 0, 100% 24%, 0 76%)",m.style.clipPath="polygon(0 76%, 100% 24%, 100% 100%, 0 100%)";const g=x.createElement("div");g.className="bisect-seam",t.style.opacity="0",o.append(c,m,g),L.slash(1.28),T(s,7,260),C(s),f.slash(r+l+16,e+a*.14,r-16,e+a*.86,{dur:340,bend:-10,width:18,color:n.hex.slash,midColor:n.hex.slashMid});for(const h of[.22,.5,.78]){const K=r+l*h,$=e+a*(.76-h*.52);f.sparks(K,$,{n:10,speed:235,dur:460,colors:n.hex.sparks,size:3.4})}f.glint(r+l*.52,e+a*.49,{r:30,dur:280,color:"#ffffff"}),E(s,"一刀両断!!",{x:r+l*.54,y:e+a+38,palette:n.sfx,size:26,tilt:-11,dur:740});const k=540+i,I=i>0?.18:.2,w=i>0?.78:.22;g.animate([{opacity:0,transform:"translateY(-50%) rotate(-10.5deg) scaleX(0.08) scaleY(1.8)"},{opacity:1,transform:"translateY(-50%) rotate(-10.5deg) scaleX(1.06) scaleY(1.25)",offset:.14},{opacity:.95,transform:"translateY(-50%) rotate(-10.5deg) scaleX(1.02) scaleY(0.95)",offset:w},{opacity:0,transform:"translateY(-50%) rotate(-10.5deg) scaleX(1.12) scaleY(0.15)"}],{duration:k,easing:"cubic-bezier(0.18, 0.9, 0.3, 1)",fill:"forwards"});const j=c.animate([{transform:"translate(0, 0) rotate(0deg)",opacity:1},{transform:"translate(-2px, -1px) rotate(0deg)",opacity:1,offset:I},{transform:"translate(-22px, -14px) rotate(-2.4deg)",opacity:i>0?.96:.45,offset:w},{transform:"translate(-34px, -22px) rotate(-4deg)",opacity:0}],{duration:k,easing:"cubic-bezier(0.22, 0.85, 0.35, 1)",fill:"forwards"});m.animate([{transform:"translate(0, 0) rotate(0deg)",opacity:1},{transform:"translate(2px, 1px) rotate(0deg)",opacity:1,offset:I},{transform:"translate(24px, 15px) rotate(2.6deg)",opacity:i>0?.96:.45,offset:w},{transform:"translate(38px, 24px) rotate(4.2deg)",opacity:0}],{duration:k,easing:"cubic-bezier(0.22, 0.85, 0.35, 1)",fill:"forwards"}),j.onfinish=()=>{c.remove(),m.remove(),g.remove(),u=!1,v.textContent='Clean 14° katana bisect! Press "Send cut-in alert" to fire again.',A("Notification dismissed")}}(function i(n){if(requestAnimationFrame(i),p&&f.visible&&n-N>1100+Math.random()*700){N=n;const r=o.offsetLeft,e=o.offsetTop,l=t.offsetWidth,a=r+20+Math.random()*(l-60);f.bolt(a,e,a+42,e-6,{dur:170,width:1.5,jag:.25,anchorFlare:!1})}})(performance.now()),G.addEventListener("click",q),Z.addEventListener("click",()=>H()),R.nm={get up(){return p},arrive:q,dismiss:H}})()}bridge({root:y}){this.hasAttribute("heading")&&(y.querySelector(".toast b").textContent=this.getAttribute("heading"))}get open(){return this.up}}V("aura-toast",tt);export{tt as AuraToast};
