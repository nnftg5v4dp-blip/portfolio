(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const figures=[...document.querySelectorAll('.reincarnate-v51 .cinema-sequence .v51-white-frame,.reincarnate-v51 .image-section .v51-white-frame')];
if(!figures.length)return;
const observer=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('v64-photo-in');observer.unobserve(e.target)}}},{rootMargin:'0px 0px -4% 0px',threshold:.04});
for(const f of figures){if(reduced){f.classList.add('v64-photo-in')}else{f.classList.add('v64-photo-enter');observer.observe(f)}}
let raf=0;function sync(){raf=0;if(reduced)return;for(const f of figures){const r=f.getBoundingClientRect(),vh=innerHeight||800;if(r.bottom<0||r.top>vh)continue;let progress=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height)));const drift=(.5-progress)*26;f.style.setProperty('--v64-photo-shift',drift.toFixed(2)+'px')}}
function queue(){if(!raf)raf=requestAnimationFrame(sync)}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});queue();
})();