V65 — V64 regression fixes. Homepage featured cover markup, assets and wallpaper CSS/JS unchanged. Changes: portrait/contact entry, strip playback/ratios, CTA hover, aligned project rows, directory reveal, award counter, Quack overlay and replay, shorter logo blur, texture and page backing, Thomas detail composition.


V66: 修复首页 CTA 仅按钮悬停、45° 箭头、人物照片缩放与右侧边缘；奖项加奖杯；Quack 主题居中、3 秒模糊淡出、全页连续黑化、书页投影翻转、固定返回按钮。三张首页大封面不变。


V67: Portrait ink-mask reveal; compact unified navigation on four pages; revised directory reveal. Feature covers and film source assets unchanged.

V68: compact shared nav, restored portrait, justified lead-first gallery rows, directory reveal, animated award image/text lanes; original homepage film covers preserved.

V69: common text navigation and continuously fading header; homepage Quack creative-process preview and two future-material placeholders; independently animated award elements; image ingress/egress and catalogue reveals; shared detail back button; Reincarnate quote font applied to main text; Thomas detail hero entrance. Thomas and Reincarnate homepage covers use separate 16:9 edge-reflection extensions with the original image preserved in the center; these are not generative outpaints. Original assets remain intact.


V70: gallery visibility repaired; compact photo collage; ink pool portrait reveal; centered award bullets; uniform related links. True outpainting unavailable (Adobe authorization denied; AI test did not retain the original shot). Restored original cover stills, no blurred expansion.

V71: portrait reveal and gallery crossfade, aligned eight-image Quack process mosaic, count impact, single-canvas desktop book, 3s quote fade, Thomas detail clean gallery and cover entrance. Original media unchanged.


V72: collage reflow and 2s swaps; staggered work-gallery transitions; documentary row alignment; award field gated by heading; footer animation; Quack quote and synopsis and return visibility.


## V73
Homepage: mixed, full-width process collage, 2s image changes with soft scale crossfade; refined award count finish without ripple. Reincarnate: complete director statement (Chinese source, English translation), per-text reveals, remove credit indices/dividers. Four authentic archival stills from V43 supplement the existing gallery. Notion page was readable but image binary download failed, so no Notion image replacement is claimed.


## V74
Thomas: removed stills 11, 12 and 14 from all galleries and site assets. Compact responsive 16-frame gallery. Bilingual post-production notes based on Major Project Working Journal & Reflective Summary, pp. 10, 37, 41–42, 46, 58–67 and 76. All three film detail pages share a single footer layout. Original feature covers unchanged.


## V75
Homepage only: correct two film credits and swap the names/roles of the existing qinv and metamorphosis gallery entries, larger right gallery (nine stills 1/2/3/3), stable award counter finish. All original images and detail pages unchanged.


## V76
Homepage: align the gallery to the heading on wide displays, show three adjacent titles in compact layouts, remove the end-of-gallery fade overlay, restore a small trophy above the award heading. All film stills, feature covers, and detail pages unchanged.


## V77
Based on the original V76 archive. Complete reconciliation with the Notion Awards database on 2026-12-06: 67 rows, 61 awards/selections associated with 17 projects, plus six personal honours. Quack: 14 records at the end of its detail page; Reincarnate: five records. The other 15 projects have 42 compact catalogue annotations. A complete homepage archive contains all 67 records. Fifty authentic certificate/laurel/programme assets are linked to 46 records; the remaining 21 retain text, including two certificate-level conflicts kept faithful to the Notion table. No award is inferred from an unassigned festival graphic.

Award controls support bilingual text, native modal dialogs, keyboard dismissal, and full-image viewing. New files: assets/awards-v77.css, assets/awards-v77.js, assets/awards/*. Original V76 photo browser, covers, video, film stills and Thomas detail page are preserved.

Local verification: exact source-ID coverage, local asset existence and image decoding, unchanged original media, JavaScript syntax, 1280px desktop and 390px mobile browser checks, language switch, certificate dialog and archive interaction. No horizontal overflow or browser script errors observed. Not pushed to GitHub or deployed by this revision.


## V78
Simplified the V77 awards to one small visual per record, preferring laurels and then certificates. Image-backed awards have no adjacent title, year or description; text names appear only when a certificate or laurel is unavailable. Every modal also contains at most one image. All 67 source records remain available; 61 project records are displayed with their projects and the full archive is collapsed by default. 43 records use one image and 24 use text.

Removed added paper/dark image backplates and large award cards. Restored the original alpha channel in three grayscale laurels. Two opaque laurel scans use a transparent CSS display mask. Certificates retain their original paper backgrounds. Original V76 media and Thomas page remain unchanged.

Verified exact record coverage, single-image controls, embedded data, asset decoding, original media preservation and JavaScript syntax. Browser checks at 1280px and 390px verified compact rows, transparent laurels, no horizontal overflow and image-dialog viewing. This revision has not been pushed or deployed.


## V79
All 67 award records now use a single laurel: 13 records retain their existing festival laurel and 54 use a custom transparent SVG typeset directly from the recorded award, festival name and year. New laurels have separate Chinese and English versions, switched with the site language. Each custom graphic is identified as a portfolio graphic in its image description and enlarged-view caption. Certificates and text placeholders are no longer used in the project annotations or record archive.

Laurels use equal optical frames with proportional scaling and regular spacing. Desktop film pages show seven columns at 1280px; mobile film pages use three columns. Homepage project annotations remain smaller. All source records and existing notes are preserved. Original V76 media and Thomas page remain unchanged.

Verified all 108 new bilingual SVGs for text fidelity and transparent backgrounds. Browser proof checked all typeset text bounds; desktop and 390px mobile checks confirmed regular placement, language switching and enlarged viewing. Exact record coverage and original laurel/media preservation passed. Not pushed or deployed.


## V80
Compact static laurels replace all award controls: no modal, links or enlarged viewing. Homepage laurels are 46px wide, with a shared title/credit row for every project and responsive, balanced award lines. Detail laurels are 100px on desktop and 88px on mobile. Exact award/festival text is independently fitted into each typeset laurel at a larger size where space permits.

The two opaque festival scans use self-contained SVG transparency filters, replacing the CSS masks that failed in Safari. Their original image bytes remain embedded unchanged. Verified both without white backplates in Safari using local file URLs. Deleted the REINCARNATE puzzle-game entry and its award from this revision; moved Ganzi Heritage to Documentary; removed the full award-record archive. All other 60 project-award records remain displayed exactly once. Six personal honours remain in the data without an archive surface.

Verified Safari local-file homepage and Quack rendering, compact rows, both transparency fixes; 390px mobile layout, 106 bilingual typeset text bounds, language switching, no horizontal overflow and no award links/buttons/dialogs. Original V76 media and Thomas page remain unchanged. Not pushed or deployed.


## V81
Removed four duplicate entries from More Projects because they already appear in More Works: One Hundred, Stone Stone, Spring Jingming and Hidden Silver Hair. Their 22 laurels now follow the corresponding More Works titles, including all 13 records for One Hundred. Compact responsive wrapping preserves the still-image project browser and allows longer English titles to fit.

Moved Quack's 14 laurels and Reincarnate's five laurels immediately after each film's opening hero. The strips contain only static laurel images, without headings, descriptive copy or click-to-open controls. Thomas has no award record in the supplied data, so it has no invented laurels or empty award section; its main content remains unchanged.

Verified no overlap between More Works titles and More Projects entries, exact preservation of all 60 displayed project-award IDs, all moved laurels, identical media/artwork bytes, unchanged Thomas main content, JavaScript syntax, Chinese and English desktop layouts, 390px mobile wrapping and hero/award order. Not pushed or deployed.


## V82
Added Quack's 2026 Official Selection at CINEMODAE Film and Fashion Festival from the original supplied PNG. The original PNG bytes and alpha channel are preserved. Quack now displays 15 non-interactive laurels directly below its opening hero, with no extra text. The provided image specifies 2026; no precise selection day is invented. All previous award records, media and layouts are preserved. Browser verified the new transparent laurel loaded and aligned with the existing strip. Not pushed or deployed; no Notion write was performed.


## V83
Quack only: replaced the old red-paper award background with a full-width #050505 field, matching the following statement section. The hero's bottom edge fades into the same black without obscuring the metadata. Laurels are smaller (80px desktop / 64px mobile), arranged in a narrower centred group. Flex wrapping centres every row, including incomplete rows. All 15 laurels and original artwork are retained.

Verified desktop layout at 1280px: three rows of five, each centred exactly at x=640, in a 480px-wide group. Checked 390px mobile rendering: smaller four-column wrapping, centred final row and no horizontal overflow. All non-Quack pages, award data and existing assets are byte-identical to V82; Quack main markup is unchanged. JavaScript syntax passed. Not pushed or deployed.
