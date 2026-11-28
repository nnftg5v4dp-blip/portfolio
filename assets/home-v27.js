(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Native click interactions. Old modal and hover-preview scripts deliberately removed.
/* V30 controls work-card details in a non-reflowing dialog. */
const toggle=document.getElementById('v16-archive-toggle'), archive=document.getElementById('v16-archive-list');
if(toggle&&archive){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));if(open){archive.hidden=false;requestAnimationFrame(()=>archive.classList.add('is-open'))}else{archive.classList.remove('is-open');setTimeout(()=>{if(toggle.getAttribute('aria-expanded')==='false')archive.hidden=true},720)}})}
// Varied perspective entrance animation without obscuring content when JS unavailable.
const reveal=[...document.querySelectorAll('.v16-more-heading,.v16-work-card,.v16-archive-area,.v16-awards-head,.v16-cert,.v16-awards-notes,.v27-footer-intro,.v27-footer-links')];
if('IntersectionObserver'in window&&!reduced){const obs=new IntersectionObserver(entries=>{for(const ent of entries)if(ent.isIntersecting){ent.target.classList.add('is-revealed');obs.unobserve(ent.target)}},{threshold:.06,rootMargin:'0px 0px 105px 0px'});reveal.forEach((el,i)=>{el.style.setProperty('--entrance-y',(42+(i%4)*21)+'px');el.style.setProperty('--entrance-angle',((i%3)*2+2)+'deg');el.style.setProperty('--entrance-duration',(0.9+(i%5)*.17)+'s');el.classList.add('v27-scroll-in');obs.observe(el)})}
})();
