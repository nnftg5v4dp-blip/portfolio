(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Film-production emoji decoder. Each slot locks once; no competing legacy name animation.
const cells=[...document.querySelectorAll('.v43-cipher-cell')],heading=document.querySelector('.home-name');
const emoji=['🎬','🎥','📽️','🎞️','🎭','🎧','🎤','💡'];
let cycle=0;
function nameLang(){const en=document.documentElement.lang==='en';
 if(en){if(cells[0])cells[0].textContent='KERUI GONG';cells.slice(1).forEach(x=>x.textContent='');heading?.classList.add('v43-name-lit');return;}
 if(reduced){cells.forEach(c=>{c.textContent=c.dataset.final;c.classList.add('v43-locked')});heading?.classList.add('v43-name-lit');return;}
 const thisCycle=++cycle;cells.forEach(c=>{c.classList.remove('v43-locked');c.classList.add('v43-emoji')});
 const duration=[570,810,1030];
 cells.forEach((el,i)=>{let step=0;function tick(){if(thisCycle!==cycle||document.documentElement.lang==='en')return;
  if(step*123>=duration[i]){el.textContent=el.dataset.final;el.classList.remove('v43-emoji');el.classList.add('v43-locked');if(i===2)heading?.classList.add('v43-name-lit');return}
  el.textContent=emoji[(step*3+i*2)%emoji.length];step++;setTimeout(tick,123)}setTimeout(tick,i*145)});
}
nameLang();const lang=document.querySelector('#lang');lang?.addEventListener('click',()=>{cycle++;setTimeout(nameLang,40)});
// One controller for the editorial index and its right-hand pop-up sheet.
const browser=document.querySelector('#more .v32-work-browser'),list=browser?.querySelector('.v16-more-grid'),panel=document.querySelector('#v32-work-detail');
if(browser&&list&&panel){
 const cards=[...list.querySelectorAll('.v16-work-card')],close=panel.querySelector('.v43-detail-close');
 const title=panel.querySelector('#v32-detail-title'),roles=panel.querySelector('#v32-detail-roles'),gallery=panel.querySelector('#v32-detail-gallery');let active=null;
 browser.classList.add('v43-panel-closed');panel.hidden=true;panel.setAttribute('aria-hidden','true');
 function items(card){const seen=new Set();return [...card.querySelectorAll('.v16-card-media img,.v27-expanded-images img')].flatMap(img=>{
  const src=img.getAttribute('src');if(!src||seen.has(src))return [];seen.add(src);return [{src,alt:img.getAttribute('alt')||'作品剧照'}]});}
 function open(card,shouldScroll=true){if(!card)return;const wasClosed=panel.hidden;
  active=card;cards.forEach(c=>{const on=c===card;c.classList.toggle('v32-is-active',on);c.setAttribute('aria-pressed',String(on))});
  title.textContent=card.querySelector('.v16-card-title b')?.textContent.trim()||'';
  roles.textContent=[...card.querySelectorAll('.role-pill')].map(e=>e.textContent.trim()).join(' / ');
  const fragment=document.createDocumentFragment();items(card).forEach((item,i)=>{const fig=document.createElement('figure');fig.className='v32-detail-photo'+(i===0?' v32-detail-photo--lead':'')+' v43-photo-enter';fig.style.setProperty('--photo-index',i);
   const img=new Image();img.src=item.src;img.alt=item.alt;img.decoding='async';img.loading=i<2?'eager':'lazy';fig.append(img);fragment.append(fig)});gallery.replaceChildren(fragment);
  panel.hidden=false;panel.setAttribute('aria-hidden','false');panel.classList.remove('v32-changing','v43-panel-visible');browser.classList.remove('v43-panel-closed');browser.classList.add('v43-panel-open');
  requestAnimationFrame(()=>{panel.classList.add('v43-panel-visible');if(shouldScroll&&innerWidth<=720)panel.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});});
 }
 function hide(){browser.classList.remove('v43-panel-open');browser.classList.add('v43-panel-closed');panel.classList.remove('v43-panel-visible');panel.hidden=true;panel.setAttribute('aria-hidden','true');
 cards.forEach(c=>{c.classList.remove('v32-is-active');c.setAttribute('aria-pressed','false')});active=null;}
 list.addEventListener('click',e=>{const button=e.target.closest('.v16-work-card');if(button&&list.contains(button))open(button)});
 list.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;const i=cards.indexOf(document.activeElement);if(i<0)return;e.preventDefault();cards[(i+(e.key==='ArrowDown'?1:-1)+cards.length)%cards.length].focus();});
 close?.addEventListener('click',()=>hide());document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){const previous=active;hide();previous?.focus()}});
 // Refresh only the text on language toggles; do not reset the panel animation.
 new MutationObserver(()=>{if(active){title.textContent=active.querySelector('.v16-card-title b')?.textContent.trim()||'';roles.textContent=[...active.querySelectorAll('.role-pill')].map(e=>e.textContent.trim()).join(' / ')}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
})();
