(()=>{'use strict';
// A single fixed plane, rooted under <body>: it CANNOT scroll with a film article.
const plane=document.querySelector('#v36-viewport-backdrop');
if(!plane)return;
const scenes=[
 {id:'film-quack',filter:'none'},
 {id:'film-thomas',filter:'grayscale(1) brightness(.55) contrast(1.12)'},
 {id:'film-reincarnate',filter:'brightness(.79) saturate(.9)'}
].map(x=>({...x,el:document.querySelector('#'+x.id+' .v34-stage-runway'),img:document.querySelector('#'+x.id+' .v16-feature-hero>img:first-child')})).filter(x=>x.el&&x.img);
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=t=>t*t*(3-2*t);
let active='',pending=false;
function update(){pending=false;
 const vh=innerHeight;
 // Activate a cinema photograph only while its own runway intersects the viewport.
 // Do not read mouse position; it has no influence on either position or scale.
 let current=null, best=-Infinity;
 for(const s of scenes){
  const r=s.el.getBoundingClientRect();
  const intersection=Math.max(0,Math.min(r.bottom,vh)-Math.max(r.top,0));
  if(intersection>best && intersection>0){best=intersection;current={s,r};}
 }
 if(!current){plane.classList.remove('v36-visible');plane.dataset.scene='';return;}
 const {s,r}=current;
 if(s.id!==active){
  active=s.id;
  plane.style.setProperty('--v36-bg-image',`url("${s.img.src}")`);
  plane.style.setProperty('--v36-photo-filter',s.filter);
  plane.dataset.scene=s.id;
 }
 const distance=Math.max(1,r.height-vh);
 const progress=ease(clamp(-r.top/distance));
 const scale=reduced.matches?1:1.24-.24*progress;
 plane.style.setProperty('--v36-scale',scale.toFixed(5));
 plane.dataset.progress=progress.toFixed(3);
 // The runway naturally exits when its END crosses the top of the viewport.
 plane.classList.add('v36-visible');
}
const tick=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};
addEventListener('scroll',tick,{passive:true});
addEventListener('resize',tick,{passive:true});
reduced.addEventListener('change',tick);
// Image preload to avoid flashes when the user scrolls between film sections.
for(const s of scenes){if(s.img.decode)s.img.decode().catch(()=>{});}
tick();
})();