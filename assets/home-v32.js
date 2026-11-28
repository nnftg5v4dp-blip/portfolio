(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Film-tool three-slot decoding, retained from V30 (the old popup script is no longer loaded).
const cells=[...document.querySelectorAll('.v28-cipher-cell')],glyphs=['▣','◈','▦','◇','◉','▤','▥','✧','⏵','◐','◧'];
if(cells.length===3&&!reduce)cells.forEach((el,i)=>{el.classList.add('is-scrambling');let count=0;const total=6+i*2;function tick(){if(document.documentElement.lang==='en')return;if(count>=total){el.textContent=el.dataset.final;el.classList.remove('is-scrambling');el.classList.add('is-locked');return}el.textContent=glyphs[(count*3+i*5)%glyphs.length];count++;setTimeout(tick,98)}setTimeout(tick,180+i*225)});
// Master-detail selection. Original media comes from the same local work cards, not invented content.
const list=document.querySelector('.v32-work-browser .v16-more-grid');
const detail=document.querySelector('#v32-work-detail');
if(list&&detail){
 const cards=[...list.querySelectorAll('.v16-work-card')];
 const title=detail.querySelector('#v32-detail-title');const roles=detail.querySelector('#v32-detail-roles');const gallery=detail.querySelector('#v32-detail-gallery');const indexBadge=detail.querySelector('.v32-detail-eyebrow');
 let active=null;let renderToken=0;
 function render(card,scroll){
  if(!card)return;
  active=card;renderToken++;
  cards.forEach(item=>{const on=item===card;item.classList.toggle('v32-is-active',on);item.setAttribute('aria-pressed',String(on))});
  const label=card.querySelector('.v16-card-title b');
  title.textContent=label?.textContent.trim()||card.dataset.gallery||'';
  const badgeText=[...card.querySelectorAll('.role-pill')].map(x=>x.textContent.trim());
  roles.textContent=badgeText.join(' / ');
  indexBadge.textContent=`SELECTED WORK / ${String(cards.indexOf(card)+1).padStart(2,'0')}`;
  const source=[...card.querySelectorAll('.v16-card-media img,.v27-expanded-images img')];
  const unique=[];const known=new Set();for(const item of source){const src=item.getAttribute('src');if(!src||known.has(src))continue;known.add(src);unique.push({src,alt:item.getAttribute('alt')||title.textContent})}
  gallery.replaceChildren();unique.forEach((item,i)=>{const figure=document.createElement('figure');figure.className='v32-detail-photo'+(!i?' v32-detail-photo--lead':'');figure.style.setProperty('--photo-index',String(i));const img=document.createElement('img');img.src=item.src;img.alt=item.alt;img.decoding='async';img.loading=i<2?'eager':'lazy';figure.append(img);gallery.append(figure)});
  detail.classList.remove('v32-changing');void detail.offsetWidth;detail.classList.add('v32-changing');
  if(scroll && innerWidth<=720){detail.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
 }
 list.addEventListener('click',e=>{const card=e.target.closest('.v16-work-card');if(!card||!list.contains(card))return;render(card,true)});
 list.addEventListener('keydown',e=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;const current=cards.indexOf(document.activeElement);if(current<0)return;e.preventDefault();const next=cards[(current+(e.key==='ArrowDown'?1:-1)+cards.length)%cards.length];next.focus();render(next,false)});
 const updateLang=()=>{if(active)render(active,false)};
 new MutationObserver(updateLang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render(cards[0],false);
}
})();
