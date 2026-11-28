(()=>{'use strict';
const el=document.querySelector('.v27-quote');
if(el){const parts=[...el.querySelectorAll('.q24-accent-glyph')];parts.forEach((p,i)=>p.style.setProperty('--letter-delay',i));
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(reduced||!('IntersectionObserver'in window))el.classList.add('is-visible');
else{const obs=new IntersectionObserver(entries=>{for(const en of entries)if(en.isIntersecting){en.target.classList.add('is-visible');obs.unobserve(en.target)}},{threshold:.17});obs.observe(el)}
let mouse=null,last=0,current=parts.map(()=>0);
el.addEventListener('pointermove',e=>mouse={x:e.clientX,y:e.clientY},{passive:true});el.addEventListener('pointerleave',()=>mouse=null,{passive:true});
const tick=t=>{const dt=Math.min(45,t-last||16);last=t;if(document.visibilityState==='visible')parts.forEach((p,i)=>{const b=p.getBoundingClientRect(),d=mouse?Math.hypot(mouse.x-b.left-b.width/2,mouse.y-b.top-b.height/2):9999;const goal=Math.pow(Math.max(0,1-d/155),1.4);current[i]+=(goal-current[i])*(1-Math.exp(-dt/53));const v=current[i];p.style.setProperty('--v27-accent-scale',(1+.125*v).toFixed(3));p.style.setProperty('--v27-accent-brightness',(.68+.28*v).toFixed(3));p.style.setProperty('--v27-accent-saturation',(.72+.48*v).toFixed(3))});requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
// Permit native horizontal panning and pointer drag; reduce heavy effects on large production decks.
for(const rail of document.querySelectorAll('.docs-rail')){
 rail.style.scrollBehavior='auto';rail.style.contain='layout style';
 for(const img of rail.querySelectorAll('img'))img.draggable=false;
}
})();
