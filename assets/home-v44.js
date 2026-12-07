(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* V43 animated film-emoji name, preserved from the approved homepage. */
const cells=[...document.querySelectorAll('.v43-cipher-cell')],heading=document.querySelector('.home-name');
const emoji=['🎬','🎥','📽️','🎞️','🎭','🎧','🎤','💡'];
let cycle=0;
function nameLang(){
 const en=document.documentElement.lang==='en';
 if(en){if(cells[0])cells[0].textContent='KERUI GONG';cells.slice(1).forEach(x=>x.textContent='');heading?.classList.add('v43-name-lit');return;}
 if(reduced){cells.forEach(c=>{c.textContent=c.dataset.final;c.classList.add('v43-locked')});heading?.classList.add('v43-name-lit');return;}
 const current=++cycle;cells.forEach(c=>{c.classList.remove('v43-locked');c.classList.add('v43-emoji')});
 [570,810,1030].forEach((duration,i)=>{
  const el=cells[i];if(!el)return;let step=0;
  function tick(){if(current!==cycle||document.documentElement.lang==='en')return;
   if(step*123>=duration){el.textContent=el.dataset.final;el.classList.remove('v43-emoji');el.classList.add('v43-locked');if(i===2)heading?.classList.add('v43-name-lit');return;}
   el.textContent=emoji[(step*3+i*2)%emoji.length];step++;setTimeout(tick,123);
  }setTimeout(tick,i*145);
 });
}
nameLang();document.querySelector('#lang')?.addEventListener('click',()=>{cycle++;setTimeout(nameLang,40)});

/* V46: project panels are created once and crossfade. Never replace image DOM while
   scrolling: it would alter sticky heights / cause scroll anchoring jumps. */
const section=document.getElementById('more');
const list=section?.querySelector('.v16-more-grid');
const detail=section?.querySelector('#v32-work-detail');
const scrollStage=section?.querySelector('.v52-more-stage');
if(section&&list&&detail){
 const cards=[...list.querySelectorAll('.v16-work-card')];
 const title=detail.querySelector('#v32-detail-title');
 const gallery=detail.querySelector('#v32-detail-gallery');
 const roles=detail.querySelector('#v32-detail-roles');
 let active=-1,scheduled=false;
 let listVisual=0,listTarget=0,listAnimation=0;
 function animateList(){
  listAnimation=0;
  const delta=listTarget-listVisual;
  listVisual+=delta*.115;
  if(Math.abs(delta)<.18)listVisual=listTarget;
  list.style.setProperty('--v53-list-offset',listVisual.toFixed(2)+'px');
  if(Math.abs(listTarget-listVisual)>.17)listAnimation=requestAnimationFrame(animateList);
 }
 function moveList(target){listTarget=target;if(!listAnimation)listAnimation=requestAnimationFrame(animateList)}
 detail.hidden=false;detail.setAttribute('aria-hidden','false');detail.removeAttribute('tabindex');
 detail.classList.remove('v43-panel-visible','v32-changing','v44-switching');
 section.querySelector('.v43-detail-close')?.remove();
 const all=[];
 cards.forEach((card,i)=>{
  const seen=new Set();
  const sources=[...card.querySelectorAll('.v16-card-media img,.v27-expanded-images img')].flatMap(img=>{
   const src=img.getAttribute('src');if(!src||seen.has(src))return [];
   seen.add(src);return [{src,alt:img.alt||'电影静帧'}];
  });
  const set=document.createElement('div');set.className='v46-gallery-set';set.dataset.work=String(i);set.setAttribute('aria-hidden','true');
  const extras=document.createElement('div');extras.className='v57-all-stills';extras.setAttribute('aria-label','完整静帧画廊，可横向滑动');
  sources.forEach((item,j)=>{
   const figure=document.createElement('figure');figure.className='v32-detail-photo'+(j===0?' v32-detail-photo--lead':'');
   const image=document.createElement('img');image.src=item.src;image.alt=item.alt;image.decoding='async';image.loading=j===0?'eager':'lazy';
   figure.append(image);(j===0?set:extras).append(figure);
  });
  set.append(extras);
  all.push(set);
 });
 gallery.replaceChildren(...all);
 const covers=all.map(set=>set.querySelector('img'));
 covers.forEach(img=>{if(img?.decode)img.decode().catch(()=>{});});
 function activate(i){
  if(i<0||i>=cards.length||i===active)return;
  active=i;
  const windowStart=Math.max(0,Math.min(cards.length-3,i-1));
  cards.forEach((card,n)=>{card.classList.toggle('v76-nearby',n>=windowStart&&n<windowStart+3);card.classList.toggle('v44-current',n===i);card.classList.remove('v32-is-active');card.removeAttribute('aria-pressed')});
  all.forEach((set,n)=>{set.classList.toggle('v46-active',n===i);set.setAttribute('aria-hidden',n===i?'false':'true')});
  title.textContent=cards[i].querySelector('.v16-card-title b')?.textContent.trim()||'';
  if(roles)roles.textContent=[...cards[i].querySelectorAll('.role-pill')].map(e=>e.textContent.trim()).join('  ');
 }
 function choose(){
  scheduled=false;
  if(!cards.length)return;
  // V52: the titles stay visually close, while the page itself provides
  // a longer, stable scroll runway. Selection is based on scroll progress
  // instead of the short physical distance between title rows.
  if(scrollStage){
   const bounds=scrollStage.getBoundingClientRect();
   const viewport=window.innerHeight;
   const browser=scrollStage.querySelector('.v32-work-browser');
   const stickyTop=parseFloat(getComputedStyle(browser).top)||56;
   const travel=Math.max(1,scrollStage.offsetHeight-browser.offsetHeight);
   const progress=Math.max(0,Math.min(1,(stickyTop-bounds.top)/travel));
   const index=Math.min(cards.length-1,Math.floor(progress*cards.length));
   // V53: glide the compact left-hand list over the long page scroll runway.
   // Layout height never changes, so sticky scrolling cannot jump.
   const maxShift=window.innerWidth<=960?0:Math.min(75,viewport*.09);
   moveList(-Math.pow(progress,.9)*maxShift);
   activate(index);return;
  }
  const viewportHeight=window.innerHeight;
  const targetY=window.innerWidth<=720?viewportHeight*.72:viewportHeight*.48;
  let closest=Infinity,best=0;
  cards.forEach((card,i)=>{
   const r=card.getBoundingClientRect();const centre=(r.top+r.bottom)/2;
   const distance=Math.abs(centre-targetY);
   if(distance<closest){closest=distance;best=i;}
  });
  if(active>=0 && best!==active){
   const r=cards[active].getBoundingClientRect();
   const here=Math.abs((r.top+r.bottom)/2-targetY);
   const there=closest;
   if(here-there<Math.min(90,viewportHeight*.095))return;
  }
  activate(best);
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(choose)}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
 addEventListener('pageshow',queue,{passive:true});
 new MutationObserver(()=>{const i=active;active=-1;activate(Math.max(0,i));queue();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 activate(0);queue();
}
})();
