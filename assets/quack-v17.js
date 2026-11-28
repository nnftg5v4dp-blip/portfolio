(()=>{'use strict';
const hero=document.querySelector('.q-hero');const bg=document.querySelector('#q-hero-bg');
if(hero){const run=()=>hero.classList.add('is-ready'); if(bg?.complete){requestAnimationFrame(run)}else{bg?.addEventListener('load',run,{once:true});bg?.addEventListener('error',run,{once:true})}}
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const all=[...document.querySelectorAll('.q-v17 .reveal')];
if(reduced||!('IntersectionObserver' in window)){all.forEach(el=>el.classList.add('is-visible'))}
else{const io=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}},{rootMargin:'0px 0px 45px 0px',threshold:.08});all.forEach(el=>io.observe(el))}
// On language changes, existing data-zh/en elements are updated by the shared site script; layout remains stable.
})();