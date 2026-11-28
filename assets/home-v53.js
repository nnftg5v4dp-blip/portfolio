(()=>{'use strict';
/* V54: every still appears exactly once in each carousel, no cloning,
   looping or scrollLeft jumps. Autoplay gently moves to the last frame and
   then stops. User controls and native touch remain available. */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let pageMovingUntil=0;
addEventListener('scroll',()=>{pageMovingUntil=performance.now()+900},{passive:true});
for(const strip of document.querySelectorAll('#works [data-auto-strip]')){
 const track=strip.querySelector('.v18-strip-track');if(!track)continue;
 const originals=[...track.children];if(originals.length<2)continue;
 // Remove any clones from a previous version (e.g. restored cached documents).
 for(const node of [...track.querySelectorAll('[aria-hidden="true"]')])node.remove();
 const seen=new Set();for(const img of [...track.querySelectorAll('img')]){
  const src=img.getAttribute('src');if(!src||seen.has(src)){img.remove();continue;}
  seen.add(src);img.decoding='async';img.loading='eager';
  if(img.decode)img.decode().catch(()=>{});
 }
 let visible=false,pausedUntil=performance.now()+1900,last=0,drag=null,completed=false;
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{
   visible=entries.some(x=>x.isIntersecting);
 },{rootMargin:'100px 0px',threshold:.01});io.observe(strip)} else visible=true;
 function pause(t){pausedUntil=performance.now()+t}
 for(const event of ['touchstart','pointerdown','wheel','focusin']){
   track.addEventListener(event,()=>pause(event==='touchstart'?5200:2600),{passive:true});
 }
 track.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){drag={id:e.pointerId,x:e.clientX,left:track.scrollLeft};pause(4000)}},{passive:true});
 track.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.id){track.scrollLeft=drag.left-(e.clientX-drag.x);pause(1300)}},{passive:true});
 for(const ev of ['pointerup','pointercancel','pointerleave'])track.addEventListener(ev,()=>{drag=null;pause(1600)},{passive:true});
 for(const btn of strip.querySelectorAll('[data-strip-dir]'))btn.addEventListener('click',()=>{
   completed=false;pause(5000);
   const width=originals[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(track).gap)||0);
   track.scrollBy({left:(btn.dataset.stripDir==='prev'?-1:1)*width,behavior:reduced?'instant':'smooth'});
 });
 function frame(t){
  const dt=Math.min(50,last?t-last:0);last=t;
  if(!reduced&&visible&&!completed&&!drag&&t>pausedUntil&&t>pageMovingUntil&&document.visibilityState==='visible'){
   const end=Math.max(0,track.scrollWidth-track.clientWidth);
   const next=Math.min(end,track.scrollLeft+dt*.022);
   if(next>=end-.5)completed=true;
   else track.scrollLeft=next;
  }
  if(!reduced)requestAnimationFrame(frame);
 }
 if(!reduced)requestAnimationFrame(frame);
}
})();
