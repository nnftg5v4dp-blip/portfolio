(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Each home strip displays originals once, reversing naturally at the end.
for(const strip of document.querySelectorAll('#works [data-auto-strip]')){
 const track=strip.querySelector('.v18-strip-track');if(!track)continue;
 const images=[...track.querySelectorAll('img')],seen=new Set();
 for(const img of images){let src=img.getAttribute('src');if(seen.has(src)){img.remove();continue}seen.add(src);img.loading='eager';img.decode?.().catch(()=>{});}
 let direction=1,visible=false,pauseUntil=0,last=0,drag=null,pos=track.scrollLeft;
 const hold=ms=>{pauseUntil=performance.now()+ms};
 const observer=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting)},{threshold:.03});observer.observe(strip);
 track.addEventListener('pointerdown',e=>{hold(2200);if(e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,scroll:track.scrollLeft,id:e.pointerId}},{passive:true});
 track.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.id){track.scrollLeft=drag.scroll+drag.x-e.clientX;pos=track.scrollLeft;hold(1500)}},{passive:true});
 for(const evt of ['pointerup','pointercancel','pointerleave'])track.addEventListener(evt,()=>{drag=null;hold(1400)},{passive:true});
 track.addEventListener('wheel',()=>hold(1600),{passive:true});track.addEventListener('touchstart',()=>hold(2200),{passive:true});
 function tick(t){const delta=last?Math.min(65,t-last):0;last=t;const end=Math.max(0,track.scrollWidth-track.clientWidth);
 if(!reduced&&visible&&!drag&&t>pauseUntil&&end>2&&document.visibilityState==='visible'){
 if(Math.abs(pos-track.scrollLeft)>2)pos=track.scrollLeft;
 let next=pos+direction*delta*.045;
 if(next>=end){next=end;direction=-1;hold(420)}else if(next<=0){next=0;direction=1;hold(420)}
 pos=next;track.scrollLeft=Math.round(next);
 }else{pos=track.scrollLeft;}if(!reduced)requestAnimationFrame(tick)}if(!reduced)requestAnimationFrame(tick);
}
const awards=document.getElementById('awards');if(awards){
 const strong=awards.querySelector('.v16-award-total strong');
 if(strong){strong.innerHTML='<span class="v64-award-count">0</span><sup>+</sup>';}
 let started=false;function start(){if(started)return;started=true;awards.classList.add('v64-celebrate');
  if(reduced){strong.querySelector('.v64-award-count').textContent='60';return}
  const el=strong?.querySelector('.v64-award-count');if(!el)return;const t0=performance.now(),duration=2000;
  function update(now){const p=Math.max(0,Math.min(1,(now-t0)/duration));const ease=1-Math.pow(1-p,3);el.textContent=String(Math.round(60*ease));if(p<1)requestAnimationFrame(update);else awards.classList.add('v71-award-impact')}requestAnimationFrame(update);
 }
 if('IntersectionObserver' in window)new IntersectionObserver((es,obs)=>{if(es.some(e=>e.isIntersecting)){start();obs.disconnect()}},{threshold:.1}).observe(strong||awards);else start();
}
})();