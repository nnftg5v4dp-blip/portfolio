(()=>{'use strict';
const slots=[...document.querySelectorAll('.v28-cipher-cell')];
const lang=document.documentElement.lang;
const glyphs=['🎬','🎥','🎞','🎦','🎭','🎤','🎧','📽','▣','◇','▦','╳','▤','▥','◈'];
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// three independent 'cipher wheels', glyphs occupy exactly the eventual character slot.
/* V30 now owns the cipher timing. */
// Catalog is visible and not an accordion; do not leave aria-expanded semantics on placeholders.
document.querySelectorAll('.v28-always-open .v27-archive-card').forEach(el=>{el.removeAttribute('aria-expanded');el.setAttribute('aria-label',el.querySelector('strong')?.textContent||'作品')});
// Lang toggle switches both the bilingual Quack info and the film caption.
const setLang=()=>{let en=document.documentElement.lang==='en';const node=document.querySelector('.v28-film-intro');if(node){node.querySelector('p').textContent=node.dataset[en?'en':'zh'];node.querySelector('.v28-film-english').style.display=en?'none':'';}if(en){slots[0].textContent='KERUI GONG';slots[1].textContent='';slots[2].textContent=''}else{slots.forEach((el,i)=>{el.textContent='龚科瑞'[i]})}};
const btn=document.getElementById('lang');if(btn)btn.addEventListener('click',()=>setTimeout(setLang,30));
})();