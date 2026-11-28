(()=>{'use strict';
const works=document.querySelectorAll('.v32-work-browser .v16-work-card');
const detail=document.querySelector('#v32-work-detail');
// Keep the original V32 master/detail mechanism. Update the film still counter after it renders.
const update=()=>{if(!detail)return;const count=detail.querySelectorAll('.v32-detail-gallery .v32-detail-photo').length;const current=[...works].findIndex(x=>x.classList.contains('v32-is-active'));const label=detail.querySelector('.v38-frame-count');if(label)label.textContent=`${String(Math.max(0,current)+1).padStart(2,'0')} / ${String(count).padStart(2,'0')} 幅影像`;};
if(detail){new MutationObserver(update).observe(detail.querySelector('.v32-detail-gallery'),{childList:true});update();}
// All three fixed cover images are requested before scroll, reducing late image paints.
const cover=['assets/home-quack.webp','assets/home-bts.webp','assets/rebirth-hero.webp'];
for(const src of cover){const img=new Image();img.decoding='async';img.src=src;img.decode?.().catch(()=>{});}
})();
