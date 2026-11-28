(()=>{'use strict';
const art=document.querySelector('.q24-quote-art');if(!art)return;
const glyphs=[...art.querySelectorAll('.q24-accent-glyph')];
const motion=matchMedia('(prefers-reduced-motion:reduce)').matches;
let mouse=null;let last=performance.now();const current=glyphs.map(()=>0);
art.addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY}},{passive:true});
art.addEventListener('pointerleave',()=>{mouse=null},{passive:true});
art.addEventListener('pointercancel',()=>{mouse=null},{passive:true});
function frame(now){const dt=Math.min(60,now-last);last=now;
if(document.visibilityState==='visible'){
 const width=art.getBoundingClientRect().width;
 glyphs.forEach((el,i)=>{
  const b=el.getBoundingClientRect(),d=mouse?Math.hypot(mouse.x-(b.left+b.width/2),mouse.y-(b.top+b.height/2)):1e5;
  const t=Math.max(0,1-d/Math.max(120,Math.min(250,width*.32)));
  const goal=motion?0:t*t*(3-2*t);
  current[i]+=(goal-current[i])*(1-Math.exp(-dt/63));
  const v=current[i];
  el.style.opacity='1';
  el.style.setProperty('--q26-glyph-scale',(1+.155*v).toFixed(3));
  el.style.setProperty('--q26-red-brightness',(.79+.31*v).toFixed(3));
  el.style.setProperty('--q26-red-saturation',(1.65+1.05*v).toFixed(3));
  el.style.setProperty('--q26-glow',(6*v).toFixed(2)+'px');
  el.style.setProperty('--q24-thickness',(0.2+.75*v).toFixed(2)+'px');
 });
}
requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();