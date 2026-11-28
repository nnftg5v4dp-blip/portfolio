(()=>{'use strict';
// V61 is CSS-led: existing seven-work progress, image sets and motion remain untouched.
// Normalize any old CTA text that a locale handler might have reinserted.
for(const arrow of document.querySelectorAll('#works .v18-hero-cta .cta-arrow')){
 arrow.textContent='↗';
}
})();
