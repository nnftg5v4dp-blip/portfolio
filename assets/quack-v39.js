(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets=[...document.querySelectorAll('.q39 .v39-enter')];
if(reduce||!('IntersectionObserver' in window))targets.forEach(el=>el.classList.add('v39-in'));
else{
 const observer=new IntersectionObserver((entries)=>{
  for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('v39-in');observer.unobserve(entry.target)}
 },{threshold:.08,rootMargin:'0px 0px 25px 0px'});
 targets.forEach((el,i)=>{if(el.classList.contains('q19-shot'))el.style.transitionDelay=((i%3)*.075)+'s';observer.observe(el)});
}
// Keep both backstage tracks the same visual direction after any JS duplication.
for(const rail of document.querySelectorAll('.q39 .behind .motion-rail'))rail.dataset.direction='1';
})();
