(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const showOnce=(el,method,threshold=.1)=>{if(!el)return;if(reduced||!('IntersectionObserver'in window)){method();return}const ob=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){method();ob.disconnect()}},{threshold,rootMargin:'0px 0px -5% 0px'});ob.observe(el)};
// Preserve V43's original stills and awards sequence; story/crew are governed by V60 alone.
const stills=document.querySelector('.film-stills');if(stills&&!reduced){
 const shots=[...stills.querySelectorAll('.q43-shot')];shots.forEach((sh,i)=>sh.style.setProperty('--v43-card',i%6));
 if(stills.getBoundingClientRect().top>innerHeight*.88){stills.classList.add('v43-stills-ready');showOnce(stills,()=>stills.classList.add('v43-stills-shown'),.08)}
}
const awards=document.querySelector('.quack-awards');if(awards&&!reduced&&awards.getBoundingClientRect().top>innerHeight*.9){
 awards.classList.add('v43-awards-ready');showOnce(awards,()=>awards.classList.add('v43-awards-shown'),.07);
}
})();
