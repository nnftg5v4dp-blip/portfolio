(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Film-tool cipher: shorter, slower, no scale jumps or emoji width changes.
const cells=[...document.querySelectorAll('.v28-cipher-cell')],symbols=['▣','◈','▦','◇','◉','▤','▥','✧','⏵','◐','◧'];
if(cells.length===3 && !reduced){cells.forEach((el,i)=>{el.classList.add('is-scrambling');let count=0;const total=6+i*2;const tick=()=>{if(document.documentElement.lang==='en')return;if(count>=total){el.textContent=el.dataset.final;el.classList.remove('is-scrambling');el.classList.add('is-locked');return;}el.textContent=symbols[(count*3+i*5)%symbols.length];count++;setTimeout(tick,98)};setTimeout(tick,180+i*225)})}
// Single dialog per project; grid never changes height or location.
const modal=document.querySelector('#v30-work-dialog');
function openCard(card){if(!modal)return;const title=card.querySelector('.v16-card-title b')?.textContent?.trim()||'作品';const roles=card.querySelector('.role-badges')?.textContent?.replace(/\s+/g,' ').trim()||'';modal.querySelector('.v30-dialog-title').textContent=title;modal.querySelector('.v30-dialog-roles').textContent=roles;const gallery=modal.querySelector('.v30-dialog-gallery');gallery.replaceChildren();const assets=[card.querySelector('.v16-card-media img'),...card.querySelectorAll('.v27-expanded-images img')].filter(Boolean);assets.forEach((img,i)=>{const c=document.createElement('img');c.src=img.getAttribute('src');c.alt=img.alt||title;c.decoding='async';c.style.setProperty('--item',i);gallery.appendChild(c)});if(!modal.open)modal.showModal();}
document.querySelectorAll('.v16-work-card').forEach(card=>card.addEventListener('click',()=>openCard(card)));
if(modal){modal.querySelector('.v30-dialog-close').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});}
const qmodal=document.querySelector('#v30-qinv-dialog');const qcard=document.querySelector('.v30-qinv-gallery[role=button]');if(qmodal&&qcard){const open=()=>qmodal.showModal();qcard.addEventListener('click',open);qcard.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});qmodal.querySelector('.v30-qinv-close').addEventListener('click',()=>qmodal.close());qmodal.addEventListener('click',e=>{if(e.target===qmodal)qmodal.close()})}
})();
