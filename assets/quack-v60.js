(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const observe=(el,show,options={})=>{
 if(!el)return;
 if(reduced||!('IntersectionObserver'in window)||el.getBoundingClientRect().top<innerHeight*.68){show();return;}
 const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){show();io.disconnect()}},{threshold:options.threshold??.1,rootMargin:options.rootMargin||'0px 0px -17% 0px'});
 io.observe(el);
};
// Stage ONE prominent upward entrance for the full story card.
const card=document.querySelector('#story .v60-story-card');
if(card){if(!reduced&&card.getBoundingClientRect().top>innerHeight*.7)card.classList.add('v60-card-pending');
 observe(card,()=>{card.classList.remove('v60-card-pending');requestAnimationFrame(()=>{card.classList.add('v60-card-visible')})},{threshold:.16,rootMargin:'0px 0px -19% 0px'});
}
// Each film-section title has its own cinematic reveal, not the content's entrance.
for(const [selector,parentSelector] of [
 ['#stills .section-head h2','#stills'],
 ['#quack-awards .section-head h2','#quack-awards'],['#production .v39-book-title h2','#production'],
 ['#behind .section-head h2','#behind'],['#credits .section-head h2','#credits']
]){
 const title=document.querySelector(selector),parent=document.querySelector(parentSelector);
 if(!title||!parent)continue;
 title.classList.add('v60-section-title');
 if(!reduced&&title.getBoundingClientRect().top>innerHeight*.77)parent.classList.add('v60-title-ready');
 observe(title,()=>parent.classList.add('v60-title-shown'),{threshold:.1,rootMargin:'0px 0px -11% 0px'});
}
// Cast and crew names appear as one group, with no old per-person opacity toggles.
const credits=document.querySelector('#credits');
if(credits){if(!reduced&&credits.getBoundingClientRect().top>innerHeight*.76)credits.classList.add('v60-crew-ready');
 observe(credits.querySelector('.credits-grid')||credits,()=>credits.classList.add('v60-crew-shown'),{threshold:.07,rootMargin:'0px 0px -16% 0px'});
}
})();
