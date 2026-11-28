(()=>{'use strict';
// Name uses the same single-line presentation in either language; no empty cipher cells.
const heading=document.querySelector('.home-name');if(heading){const name=()=>{if(document.documentElement.lang.startsWith('en')){const c=heading.querySelector('.v43-cipher-cell');if(c){c.textContent='Kerui Gong';c.classList.remove('v43-emoji');c.classList.add('v43-locked')}}};new MutationObserver(()=>requestAnimationFrame(name)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});document.getElementById('lang')?.addEventListener('click',()=>setTimeout(name,90));name()}
})();
