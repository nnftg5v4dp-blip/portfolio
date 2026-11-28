(()=>{'use strict';
// Trigger early decoding of all lead previews but do not synthesize, delete, or clone stills.
for(const img of document.querySelectorAll('#more .v46-gallery-set .v32-detail-photo--lead img')){
 img.loading='eager';img.decode?.().catch(()=>{});
}
})();