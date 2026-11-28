(()=>{'use strict';
const reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
const queue=(node,handler,margin='0px 0px -22% 0px')=>{
 if(!node){return}
 if(reduced||!('IntersectionObserver' in window)){handler();return}
 const io=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){handler();io.disconnect()}
 },{rootMargin:margin,threshold:.12});
 io.observe(node);
};
// Do not let the earlier V43/V57/V60 one-shot observers control the V61 card.
const story=document.querySelector('#story .v60-story-card');
if(story){
 story.classList.remove('v43-story-pending','v43-story-in','v57-story-pending','v57-story-visible','v60-card-pending','v60-card-visible');
 const show=()=>{story.classList.add('v61-card-play')};
 if(reduced){show()}
 else {story.classList.add('v61-card-armed');queue(story,show,'0px 0px -25% 0px')}
}
// The names of every section remain intact; apply one tailored reveal per heading.
for(const [sectionSelector,headingSelector] of [
 ['#story','#story .story-contents h2'],
 ['#stills','#stills .section-head h2'],
 ['#quack-awards','#quack-awards .section-head h2'],
 ['#production','#production .v39-book-title h2'],
 ['#behind','#behind .section-head h2'],
 ['#credits','#credits .section-head h2']
]){
 const section=document.querySelector(sectionSelector),title=document.querySelector(headingSelector);
 if(!section||!title)continue;
 section.classList.remove('v60-title-ready');section.classList.add('v60-title-shown');
 title.classList.add('v61-title');
 const show=()=>title.classList.add('v61-title-in');
 if(reduced){show()} else queue(title,show,'0px 0px -19% 0px');
}
})();
