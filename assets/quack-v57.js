(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const view=(node,action,threshold=.13)=>{
 if(!node)return;
 if(reduced||!('IntersectionObserver'in window)){action();return;}
 const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){
  action();io.disconnect();
 }},{threshold,rootMargin:'0px 0px -3% 0px'});io.observe(node);
};
// One self-contained synopsis-card reveal, independent of its image/text content.
const card=document.querySelector('.v39-story-card');
if(card){
 const top=card.getBoundingClientRect().top;
 if(top>innerHeight*.85&&!reduced){card.classList.add('v57-story-pending');
  view(card,()=>{card.classList.remove('v57-story-pending');requestAnimationFrame(()=>card.classList.add('v57-story-visible'))},.12);
 }else card.classList.add('v57-story-visible');
}
// Restore person-by-person credits, without changing names, columns or order.
const credits=document.querySelector('#credits');
if(credits){const items=[...credits.querySelectorAll('.c-item')];
 if(!reduced&&credits.getBoundingClientRect().top>innerHeight*.9){
  items.forEach((el,i)=>{el.classList.add('v57-credit-pending');el.style.setProperty('--v57-credit-delay',Math.min(i,24)*35+'ms')});
  view(credits,()=>{items.forEach(el=>{el.classList.remove('v57-credit-pending');el.classList.add('v57-credit-visible')})},.05);
 }else items.forEach(el=>el.classList.add('v57-credit-visible'));
}
})();