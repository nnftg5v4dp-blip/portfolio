(()=>{'use strict';
// A single video-still preview region, no popup and no forced reflow.
// The native background is retained; predecode cover images before the visitor scrolls.
const filenames=['home-quack.webp','home-bts.webp','rebirth-hero.webp'];
for(const name of filenames){const img=new Image();img.decoding='async';img.src='assets/'+name;img.decode?.().catch(()=>{});}
})();
