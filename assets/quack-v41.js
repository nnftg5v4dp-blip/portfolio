(()=>{'use strict';
// Don't hide content until JS is ready, and only for below-the-fold sections.
const nodes=[...document.querySelectorAll('.q41 .v39-story-card,.q41 .credits .v41-crew-title,.q41 .credits .v41-crew-panel')];
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const io=new IntersectionObserver((entries)=>{for(const e of entries){if(!e.isIntersecting)continue;e.target.classList.add('v41-visible');io.unobserve(e.target)}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
nodes.forEach((node,i)=>{const rect=node.getBoundingClientRect();if(rect.top<innerHeight*.87){node.classList.add('v41-visible');return;}node.classList.add('v41-card-reveal');node.style.transitionDelay=((i%3)*.12)+'s';io.observe(node);});
})();
