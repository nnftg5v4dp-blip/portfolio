(()=>{'use strict';
// No-JS/slow-device fallback: the content is never hidden by default.
if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window){
 const elements=[...document.querySelectorAll('.q25-rise')];
 const obs=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('q25-in');obs.unobserve(entry.target)}
 },{threshold:.045,rootMargin:'0px 0px 70px 0px'});
 for(const el of elements)obs.observe(el);
 document.body.classList.add('q25-enhanced');
}else document.querySelectorAll('.q25-rise').forEach(el=>el.classList.add('q25-in'));
// Override V24's white-to-red overlay to consistently deep red-to-darker-red.
// Since listeners from V24 also paint the same nodes, run our own final pass on each animation frame.
const art=document.querySelector('.q24-quote-art');
if(art){
 const glyphs=[...art.querySelectorAll('.q24-accent-glyph')];let p=null;
 art.addEventListener('pointermove',e=>{p={x:e.clientX,y:e.clientY}},{passive:true});
 art.addEventListener('pointerleave',()=>{p=null},{passive:true});
 const paint=()=>{
  const width=art.getBoundingClientRect().width;
  for(const el of glyphs){
   const b=el.getBoundingClientRect();
   const d=p?Math.hypot(p.x-(b.left+b.width/2),p.y-(b.top+b.height/2)):9999;
   const t=Math.max(0,1-d/Math.max(95,Math.min(215,width*.21)));
   const v=t*t*(3-2*t);
   el.style.setProperty('--accent-brightness',(0.78-.34*v).toFixed(3));
   el.style.opacity='1';
   el.style.setProperty('--q24-thickness',(0.2+1.25*v).toFixed(3)+'px');
  }
  requestAnimationFrame(paint);
 };requestAnimationFrame(paint);
}
})();
