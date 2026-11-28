(()=>{'use strict';
const documentRoot=document.documentElement;
// Soft department color palettes reused by featured-work roles and filmography.
const palette={
 '导演':'director','副导演':'assistant','剪辑':'editor','调色':'colour','摄影':'camera','灯光':'lighting',
 '灯光指导':'lighting','编剧':'writer','场记':'script','声音':'sound','声音设计':'sound',
 '现场录音':'sound','录音':'sound','制片':'producer'
};
for(const el of document.querySelectorAll('#more .role-pill,#v30-directory .v44-directory-pill')){
 const role=(el.getAttribute('data-zh')||el.textContent||'').trim();
 el.classList.add('v58-role');
 el.dataset.roleHue=palette[role]||'neutral';
}
// Stage all project frames without duplicating a still or cropping its composition.
// Avoid rebuilding the original JS gallery; mutate its finished DOM once.
const gallery=document.getElementById('v32-detail-gallery');
if(gallery){
 const arrange=()=>{
  for(const set of gallery.querySelectorAll('.v46-gallery-set')){
   const strip=set.querySelector('.v57-all-stills');if(!strip)continue;
   const images=[...set.querySelectorAll('img')];const count=images.length;
   set.classList.add('v58-natural-gallery');
   set.dataset.imageCount=String(count);
   set.classList.toggle('v58-gallery-many',count>=7);
   // The former lead occupies the main area, every remaining image is in a
   // responsive, non-cropped full-frame grid below it.
   images.forEach(img=>{img.loading='eager';img.decoding='async';});
  }
 };
 arrange();
 // Existing language observer may reinitialize panels; reuse DOM when updated.
 new MutationObserver(arrange).observe(gallery,{childList:true});
}
// Scroll entrance on award figures, with no hidden content if JS is disabled.
const awards=document.getElementById('awards');
if(awards){
 const nodes=[awards.querySelector('.v16-awards-head h2'),awards.querySelector('.v16-award-total'),
  ...awards.querySelectorAll('.v16-cert'),...awards.querySelectorAll('.v16-awards-notes span')].filter(Boolean);
 nodes.forEach((n,i)=>{n.classList.add('v58-award-reveal');n.style.setProperty('--v58-delay',Math.min(i,10)*65+'ms')});
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(reduced||!('IntersectionObserver' in window)){nodes.forEach(n=>n.classList.add('v58-in-view'));}
 else {
  const obs=new IntersectionObserver(entries=>{
   for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('v58-in-view');obs.unobserve(entry.target)}}
  },{threshold:.10,rootMargin:'0px 0px -24px 0px'});
  nodes.forEach(n=>obs.observe(n));
 }
}
})();