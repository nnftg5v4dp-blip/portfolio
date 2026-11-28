(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function once(el, onVisible, threshold=.14){if(!el)return; if(reduce||!('IntersectionObserver'in window)){onVisible();return;}
 const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){onVisible();io.disconnect()}},{threshold,rootMargin:'0px 0px -4% 0px'});io.observe(el);}
// Story: attach reveal as a single block only if initially below the visible viewport.
const story=document.querySelector('.v39-story-card');if(story){const below=story.getBoundingClientRect().top>innerHeight*.85;
 if(below&&!reduce){story.classList.add('v43-story-pending');once(story,()=>{story.classList.remove('v43-story-pending');story.classList.add('v43-story-in')},.13)}}
// Stills: no zoom navigation; each frame only brightens and enlarges inside its own frame.
const stills=document.querySelector('.film-stills');if(stills&&!reduce){const shots=[...stills.querySelectorAll('.q43-shot')];shots.forEach((sh,i)=>sh.style.setProperty('--v43-card',i%6));
 if(stills.getBoundingClientRect().top>innerHeight*.88){stills.classList.add('v43-stills-ready');once(stills,()=>stills.classList.add('v43-stills-shown'),.09)}}
const awards=document.querySelector('.quack-awards');if(awards&&!reduce&&awards.getBoundingClientRect().top>innerHeight*.9){awards.classList.add('v43-awards-ready');once(awards,()=>awards.classList.add('v43-awards-shown'),.09)}
// Crew: 40 individually sequenced people, never flashing the entire column.
const credits=document.querySelector('.credits');if(credits){const items=[...credits.querySelectorAll('.c-item')];if(!reduce&&credits.getBoundingClientRect().top>innerHeight*.86){
 credits.classList.add('v43-crew-ready');once(credits,()=>{items.forEach((el,i)=>setTimeout(()=>el.classList.add('v43-crew-visible'),i*63))},.1)}else items.forEach(el=>el.classList.add('v43-crew-visible'));
}
})();
