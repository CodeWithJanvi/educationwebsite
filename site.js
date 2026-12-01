(function(){
const b=document.body,nav=document.querySelector(".navbar");
const tp=document.createElement("a");tp.id="top";tp.href="#";tp.setAttribute("aria-label","Back to top");tp.innerHTML='<i class="bi bi-arrow-up"></i>';b.append(tp);
const vb=document.createElement("div");vb.id="vbar";vb.innerHTML='<span id="vfill"></span><b id="vpct">0%</b>';b.append(vb);
const vf=$("vfill"),vp=$("vpct");let t0,drag=false;
const upd=()=>{const h=document.documentElement,mx=h.scrollHeight-h.clientHeight,p=mx>0?h.scrollTop/mx:0;vf.style.height=(p*100)+"%";vp.style.top=(p*100)+"%";vp.textContent=Math.round(p*100)+"%";tp.classList.toggle("show",h.scrollTop>400);if(nav)nav.classList.toggle("sh2",h.scrollTop>10);vb.classList.add("act");clearTimeout(t0);t0=setTimeout(()=>vb.classList.remove("act"),900)};
const go=e=>{const r=vb.getBoundingClientRect(),p=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)),h=document.documentElement;scrollTo({top:p*(h.scrollHeight-h.clientHeight)})};
vb.addEventListener("pointerdown",e=>{drag=true;vb.setPointerCapture(e.pointerId);go(e)});vb.addEventListener("pointermove",e=>{if(drag)go(e)});vb.addEventListener("pointerup",()=>drag=false);
addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd();
tp.onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:"smooth"})};
document.querySelectorAll("[data-d]").forEach(e=>e.style.transitionDelay=(e.dataset.d*.12)+"s");
document.querySelectorAll(".blob").forEach(el=>addEventListener("scroll",()=>{el.style.translate="0 "+(scrollY*.12)+"px"},{passive:true}));
})();
(function(){
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.addEventListener("click",e=>{const b=e.target.closest(".btn");if(!b||red)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),sp=document.createElement("span");sp.className="rip";sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.append(sp);setTimeout(()=>sp.remove(),650)});
document.querySelectorAll(".hero2,.band,.authL").forEach(h=>{if(red)return;for(let i=0;i<14;i++){const sp=document.createElement("span");sp.className="spark";sp.style.cssText=`left:${Math.random()*100}%;bottom:${Math.random()*30}%;animation-delay:${Math.random()*8}s;animation-duration:${6+Math.random()*6}s;width:${4+Math.random()*6}px;height:${4+Math.random()*6}px`;h.append(sp)}});
if(!fine||red)return;
const cg=document.createElement("div");cg.id="cglow";document.body.append(cg);let last=null;
const SEL=".subj,.ofr,.plan:not(.pop),.feat,.step,.cc,.mcs";
document.addEventListener("pointermove",e=>{cg.style.transform=`translate(${e.clientX-210}px,${e.clientY-210}px)`;const c=e.target.closest&&e.target.closest(SEL);if(last&&last!==c){last.style.transform="";last=null}if(!c)return;last=c;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;c.style.setProperty("--mx",px*100+"%");c.style.setProperty("--my",py*100+"%");c.style.transform=`perspective(900px) rotateX(${(.5-py)*7}deg) rotateY(${(px-.5)*9}deg) translateY(-6px)`});
document.addEventListener("pointerleave",()=>{if(last){last.style.transform="";last=null}});
document.querySelectorAll(SEL).forEach(c=>c.classList.add("tilt"));
new MutationObserver(()=>document.querySelectorAll(SEL).forEach(c=>c.classList.add("tilt"))).observe(document.body,{childList:true,subtree:true});
})();

/* ===== video protection: no right-click save, no drag, no long-press menu on players ===== */
(function(){
const inP=e=>e.target.closest&&e.target.closest(".player");
document.addEventListener("contextmenu",e=>{if(inP(e))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(inP(e))e.preventDefault()});
})();
