(()=>{'use strict';
const node=document.querySelector('#v77-award-data');if(!node)return;
const records=new Map(JSON.parse(node.textContent).records.map(r=>[r.id,r]));
function translate(){const en=document.documentElement.lang.startsWith('en'),suffix=en?'En':'Zh';document.querySelectorAll('[data-laurel-id]').forEach(mark=>{const r=records.get(mark.dataset.laurelId);if(!r)return;const m=r.media[0],img=mark.querySelector('img');if(!img)return;const src=m['image'+suffix]||m.image;if(img.getAttribute('src')!==src)img.src=src;img.alt=[r['festival'+suffix],r['award'+suffix],r.date.slice(0,4)].filter(Boolean).join(' · ')})}
function balance(strip){const mobile=matchMedia('(max-width:760px)').matches,size=mobile?88:100,gap=mobile?18:28,count=strip.children.length,capacity=Math.max(1,Math.floor((strip.clientWidth+gap)/(size+gap))),lines=Math.ceil(count/capacity),columns=Math.ceil(count/lines);strip.style.setProperty('--laurel-columns',columns)}
function balanceDirectory(strip){const work=strip.classList.contains('v81-work-laurels'),gap=work?(matchMedia('(max-width:960px)').matches?4:5):(matchMedia('(max-width:760px)').matches?6:7),size=work?28:46,count=strip.children.length,capacity=Math.max(1,Math.floor((strip.clientWidth+gap)/(size+gap))),lines=Math.ceil(count/capacity);strip.style.setProperty('--directory-columns',Math.ceil(count/lines))}
const directories=[...document.querySelectorAll('.v77-project-awards,.v81-work-laurels')],dirObserver=new ResizeObserver(entries=>{for(const entry of entries)balanceDirectory(entry.target)});directories.forEach(s=>{balanceDirectory(s);dirObserver.observe(s)});
const strips=[...document.querySelectorAll('.v78-film-award-strip')],observer=new ResizeObserver(entries=>{for(const entry of entries)balance(entry.target)});strips.forEach(s=>{balance(s);observer.observe(s)});
new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});translate();
})();
