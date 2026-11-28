(()=>{'use strict';
/* All stills are unique; each reel glides towards its natural end once, at a
   clearly perceptible speed. There is no cloning or wrap-around flash. */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(const strip of document.querySelectorAll('#works [data-auto-strip]')){
 const track=strip.querySelector('.v18-strip-track');if(!track)continue;
 const images=[...track.querySelectorAll('img')];const seen=new Set();
 for(const img of images){const src=img.getAttribute('src');if(!src||seen.has(src)){img.remove();continue;}
  seen.add(src);img.loading='eager';img.decoding='async';if(img.decode)img.decode().catch(()=>{});
 }
 let isVisible=false,delayUntil=performance.now()+700,last=0,mouseDown=null,completed=false;
 if('IntersectionObserver' in window){
  new IntersectionObserver(es=>{isVisible=es.some(x=>x.isIntersecting)},
   {rootMargin:'0px 0px',threshold:.05}).observe(strip);
 }else isVisible=true;
 function pause(ms){delayUntil=performance.now()+ms}
 track.addEventListener('touchstart',()=>pause(2800),{passive:true});
 track.addEventListener('wheel',()=>pause(1700),{passive:true});
 track.addEventListener('pointerdown',e=>{
  pause(2200);if(e.pointerType==='mouse'&&e.button===0)mouseDown={id:e.pointerId,x:e.clientX,start:track.scrollLeft};
 },{passive:true});
 track.addEventListener('pointermove',e=>{
  if(mouseDown&&e.pointerId===mouseDown.id){track.scrollLeft=mouseDown.start-(e.clientX-mouseDown.x);pause(1800)}
 },{passive:true});
 for(const event of ['pointerup','pointercancel','pointerleave'])track.addEventListener(event,()=>{mouseDown=null;pause(1250)},{passive:true});
 track.addEventListener('focusin',()=>pause(1000),{passive:true});
 function tick(t){
  const dt=last?Math.min(60,t-last):0;last=t;
  if(!reduced&&isVisible&&!completed&&!mouseDown&&t>=delayUntil&&document.visibilityState==='visible'){
    const end=Math.max(0,track.scrollWidth-track.clientWidth);
    if(end>1){const next=Math.min(end,track.scrollLeft+dt*.065);
      track.scrollLeft=next;if(next>=end-.6)completed=true;
    }
  }
  if(!reduced)requestAnimationFrame(tick);
 }
 if(!reduced)requestAnimationFrame(tick);
}
})();