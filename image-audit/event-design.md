# Event Design — Image Curation Audit

Scope: `images/archive/event-design/` — 10 project folders. Every image visually inspected (not classified by filename). Written incrementally, one `##` section per project, appended as each folder is completed.

---

## avalanche-6jexg (29 files)

**Context:** Avalanche's 30th anniversary party, vintage-circus/carnival theme. Mix of professional event photography and the 3D-rendered/illustrated signage design files used to spec the physical build.

### Hero pick
**Avalanche_30th_-55.jpg** — wide establishing shot of the full lounge/dance-floor build: chandeliers, uplighting, custom red-striped ottomans, tented game booths in the background, guests populating the space. Sharp focus, strong composition, best single image for conveying full scope of the design.

Runner-up: Avalanche_30th_-375.jpg (full cast finale lineup on stage) — great secondary hero/closer.

### Drop list
- **Bar_Facade_Bottom_Portion.png** — a partial/WIP facade asset labeled "Mod Bar Marquee Facade 2," no signage, no context. Internal reference piece, not presentable; the finished design is already fully shown in Bar_Render_Both/Cocktails/Mocktails.
- No photos are blurry/redundant enough to cut outright otherwise — the near-dup flags below are false positives (see Anomalies).

### Gallery order (proposed)
1. Avalanche_30th_-55.jpg (hero — wide lounge)
2. Avalanche_30th_-204.jpg (crowd + Mocktails stand, wide)
3. Avalanche_30th_-85.jpg (Beer and Wine marquee)
4. Avalanche_30th_-87.jpg (Caricature Art tent, crowd)
5. Avalanche_30th_-1.jpg (Ring Toss/Slap Shot game tent, balloon arch)
6. Avalanche_30th_-428.jpg (Slap Shot game, kids playing)
7. Avalanche_30th_-81.jpg (lounge seating closeup)
8. Avalanche_30th_-239.jpg (aerial hoop performer on stage)
9. Avalanche_30th_-311.jpg (belly dancer on stage)
10. Avalanche_30th_-375.jpg (full cast finale lineup)
11. 9B3EB4AD...jpg (vintage photo-op cutout boards — Tattooed Lady / Strong Man)
12. 3699E2FD...jpg (Caricature Art sign, physical/installed detail)
13. 77CF8FC4...jpg (Ping Pong Toss sign, physical/installed detail)
14. BD3673C9...jpg (Face Painting sign, physical/installed detail)
15. Bar_Render_Both.png (bar design — render)
16. Bar_Render_Cocktails.png (render)
17. Bar_Render_Mocktails.png (render)
18. Caricature_Art.png (sign design — render)
19. Ping_Pong_Toss.png (sign design — render)
20. Face_Painting.png (sign design — render)
21. Ring_Toss.png (sign design — render)
22. Slap_Shot.png (sign design — render)
23. Hoop_Shot.png (sign design — render, no matching real photo in set)
24. Balloon_Darts.png (sign design — render)
25. Spill_The_Milk.png (sign design — render)
26. Drink_Ticket.png (ticket design — render)
27. Game_Passport.png (raffle punch card design — render)

(27 kept of 29; 1 dropped; Bar_Facade_Bottom_Portion.png excluded above.)

### Render vs. real-photo split
**Real, on-site photography (14):**
3699E2FD-D936-4F89-9C70-FEC93D1988B3_1_105_c.jpg, 3E8221D4-5E9E-4E37-A9FF-E2BC004837C5_1_105_c.jpg, 77CF8FC4-A6BC-4E0A-A35B-C66E53046BE7_1_105_c.jpg, 9B3EB4AD-5125-4804-97B0-2A1B47052DAE_1_105_c.jpg, BD3673C9-9EEC-4553-B39F-92BE9BAC479B_1_105_c.jpg, Avalanche_30th_-1.jpg, Avalanche_30th_-55.jpg, Avalanche_30th_-81.jpg, Avalanche_30th_-85.jpg, Avalanche_30th_-87.jpg, Avalanche_30th_-204.jpg, Avalanche_30th_-239.jpg, Avalanche_30th_-311.jpg, Avalanche_30th_-375.jpg, Avalanche_30th_-428.jpg
(That's 15 — corrected count: all 15 hex/numbered JPGs are real camera photography, shot both in a warehouse/load-in space, the show floor, and on stage.)

**Render/mockup/design (14):** all `.png` files — Balloon_Darts.png, Bar_Facade_Bottom_Portion.png, Bar_Render_Both.png, Bar_Render_Cocktails.png, Bar_Render_Mocktails.png, Caricature_Art.png, Drink_Ticket.png, Face_Painting.png, Game_Passport.png, Hoop_Shot.png, Ping_Pong_Toss.png, Ring_Toss.png, Slap_Shot.png, Spill_The_Milk.png. In this folder, format (png vs jpg) happens to correlate perfectly with type — but this was verified visually per file, not assumed.

### Slider candidates (render → reality)
- **Face_Painting.png → BD3673C9-9EEC-4553-B39F-92BE9BAC479B_1_105_c.jpg** — strong pair, and also fixes an anomaly (see below): the design file misspells the sign "FAGE PAINTING," the built/installed sign correctly reads "FACE PAINTING."
- **Caricature_Art.png → 3699E2FD-D936-4F89-9C70-FEC93D1988B3_1_105_c.jpg** — same sign, design vs. built.
- **Ping_Pong_Toss.png → 77CF8FC4-A6BC-4E0A-A35B-C66E53046BE7_1_105_c.jpg** — same sign, design vs. built.
- **Ring_Toss.png / Slap_Shot.png → Avalanche_30th_-1.jpg** — both signs visible installed on the game tent in this single wide photo (not a 1:1 crop match, but same signage in situ).
- **Bar_Render_Mocktails.png / Bar_Render_Both.png → Avalanche_30th_-204.jpg** — the rendered "Mocktails and Soft Drinks" marquee matches the built structure visible in the background of this crowd photo.

### Anomalies
- **False-positive near-dup flags:** The mechanical pass flagged (a) 3699E2FD vs 77CF8FC4 and (b) the Hoop_Shot/Ring_Toss/Slap_Shot/Spill_The_Milk cluster and Balloon_Darts/Ping_Pong_Toss pair as near-duplicates. On visual inspection these are **not duplicates** — they're different signs (different game names) that happen to share an identical ornate vintage-frame template and red/cream sunburst background, which fooled the perceptual hash. Keep all of them; each depicts a distinct game/sign.
- **Typo in production art:** Face_Painting.png design file reads "FAGE PAINTING" (missing the C). The physical sign photographed in BD3673C9...jpg correctly reads "FACE PAINTING" — the typo was caught and fixed before print. Worth knowing in case Face_Painting.png is ever used standalone (it reads as a typo, not a stylistic choice).
- No mislabeled files or wrong-project images found in this folder.

---

## becx (10 files)

**Context:** Best Ever Conference X (BECX) — a winter/mountain-themed business conference. Mix of professional stage/event photography and branding design collateral (logo treatments, mockups).

### Hero pick
**4637_BestEverConferenceX_HyattRegency12.jpg** — clean, uncluttered shot of the fireside-chat stage set (cream armchairs, round tables, mountain-motif backdrop banners, "BEST EVER X CONFERENCE" wordmark centered). No crowd blocking the design, sharp and well-lit, best single image for showing the environmental design work.

Runner-up: 4637_BestEverConferenceX_HyattRegency13.jpg (panel discussion in use, wider shot with audience-eye view) — strong second image showing the space activated.

### Drop list
- Nothing outright unusable. **Best_Ever_Cover-Camera.png** (magenta/pink 3D title card) and **Best_Ever_Cover_V2.png** (blue 3D title card) are two color variants of the same title-card render — consider dropping one as redundant for a case-study page (keep the blue V2, since its palette matches the winter/mountain motif used in the actual built environment; the pink "Camera" version reads as an earlier/alternate draft).

### Gallery order (proposed)
1. 4637_BestEverConferenceX_HyattRegency12.jpg (hero — stage set)
2. 4637_BestEverConferenceX_HyattRegency13.jpg (panel in session)
3. 4637_BestEverConferenceX_HyattRegency11.jpg (speaker at podium)
4. 4637_BestEverConferenceX_HyattRegency14.jpg (Pitch Slam, wide audience)
5. Best_Ever_Cover_V2.png (title card render)
6. DebateCounterGraphicv4.png ("Are You the Best Ever?" graphic)
7. BECXWindow.png (storefront window decal mockup)
8. XMockup.png (hanging sign mockup)
9. BECX_Registration_Detail.png (registration desk render, close crop)
10. Best_Ever_Cover-Camera.png (alt title card — only if keeping both variants)

### Render vs. real-photo split
**Real, on-site photography (4):** 4637_BestEverConferenceX_HyattRegency11.jpg, 4637_BestEverConferenceX_HyattRegency12.jpg, 4637_BestEverConferenceX_HyattRegency13.jpg, 4637_BestEverConferenceX_HyattRegency14.jpg — all professional event photography shot at the Hyatt Regency venue, on stage / in the ballroom.

**Render/mockup/design (6):** BECXWindow.png (storefront glass-decal mockup on a stock building photo — not the real venue), BECX_Registration_Detail.png (3D render, close-up of a registration-desk panel), Best_Ever_Cover-Camera.png (3D title-card render, pink/magenta), Best_Ever_Cover_V2.png (3D title-card render, blue), DebateCounterGraphicv4.png (3D title-card render, "Are You the Best Ever?"), XMockup.png (hanging storefront-sign mockup on a stock building photo).

### Slider candidates (render → reality)
None found. The renders depict elements not captured in the real photo set — no photo shows the registration desk, and the two storefront-signage mockups (BECXWindow.png, XMockup.png) are composited onto generic stock building photography, not the actual conference venue, so there's no matching "built" photo to pair them with.

### Anomalies
- **Two divergent brand treatments:** the stage/print environment (podium, backdrop banners) uses a warm mountain motif in maroon/orange with a gray "CONFERENCE" wordmark, while the video title-card renders (Best_Ever_Cover-Camera/V2, DebateCounterGraphicv4, XMockup) use a colder neon pink/blue palette. Likely an intentional broadcast-vs-print split, but worth flagging in case one set is actually a discarded early direction rather than a deliberate parallel treatment — worth confirming with Anthony before publishing both.
- No mislabeled files or wrong-project images found.

---

## fintechxchange2026 (41 files)

**Context:** FintechXchange, University of Utah — a fintech conference at a Hilton hotel, with a recurring mountain-silhouette + angular "X" brand identity applied across a multi-color wayfinding system (red for main stage/general branding, teal and orange/gold for different rooms and sponsor tiers). Largest and most complex folder in scope: a mix of professional stage photography, a large batch of handheld phone photos of environmental graphics (pillars, banners, signage, centerpieces), and a handful of 3D-rendered design/branding files.

### Hero pick
**FintechXchange__E2_80_93_FINTECH_CENTER.jpg** — the five-person panel discussion on the main stage, red crystalline backdrop pieces flanking a full-width screen with the "fintechXchange / University of Utah" logo over a mountain-range graphic. Professional photography, sharp, well-lit, tells the whole story (brand + stage design + activation) in one frame.

Runner-up: FintechXchange__E2_80_93_FINTECH_CENTER_3.jpg (five-person panel, straight-on, logo screen fully legible) — nearly as strong, good alternate/second panel shot.

### Drop list
- **IMG_9603.jpg** — anomaly, see below: this is a photo of the **2025** Fintech Xchange stage ("Welcome to the 2025 Fintech Xchange" is legible on both screens), not the 2026 event this folder is named for. Drop from this case study, or move to a 2025 folder if one exists.
- **IMG_1392.jpg** — likely also 2025: shows the same cream/tan folded-diamond stage pieces as IMG_9603.jpg's built stage (rather than the red crystal towers used in the 2026 photography), captured during load-in. Recommend dropping or re-filing alongside IMG_9603.jpg.
- **CleanShot_2025-12-02_at_15.43.45.png** — an internal design-comparison screenshot (two logo/color-treatment options side by side), not a finished presentable asset. Useful for Anthony's reference, not for the public case study.
- **FintechStage2-Camera.png** or **FintechStage3-Camera.png** — near-identical renders of the same stage concept from two angles; keep one (Stage3 is the cleaner angle), drop the other as redundant.
- Several handheld pillar/signage photos are near-duplicates of the same graphic from slightly different angles/distances — recommend trimming to the strongest one or two per graphic rather than running all of them: IMG_9573.jpg (blurry, motion-blurred pedestrians, redundant with IMG_9571.jpg), IMG_9584.jpg (near-duplicate of IMG_9583.jpg, same sponsor banner), IMG_1396.jpg (redundant with the cleaner IMG_1395.jpg/IMG_9531.jpg pillar shots).

### Gallery order (proposed)
1. FintechXchange__E2_80_93_FINTECH_CENTER.jpg (hero — panel on main stage)
2. FintechXchange__E2_80_93_FINTECH_CENTER_3.jpg (panel, wide, logo screen)
3. IMG_9605.jpg (panel on red-crystal stage, phone photo, good backup angle)
4. FintechXchange__E2_80_93_FINTECH_CENTER_2.jpg (panel closeup w/ "Hot Takes" neon)
5. FintechXchange__E2_80_93_FINTECH_CENTER_1.jpg (speaker portrait, fireside chat)
6. IMG_1402.JPG.jpg (large red X banner, atrium, hanging from mezzanine)
7. IMG_9553.jpg / IMG_9585.jpg (atrium wide shots, banners + chandelier — pick one)
8. IMG_9572.jpg (registration desk, teal/orange X pillars, staffed)
9. IMG_9486.jpg (attendee badges on teal mountain lanyards)
10. IMG_9518.jpg (Canyon A door sign, teal)
11. IMG_9520.jpg (Canyon C door sign, red)
12. IMG_1395.jpg / IMG_9531.jpg (Diamond Sponsors teal pillar, closeup — pick one)
13. IMG_9577.jpg (orange X pillar, hallway)
14. IMG_9524.jpg (staircase railing wrap, orange mountain graphic)
15. IMG_9562.jpg / IMG_9563.jpg / IMG_9570.jpg (glowing tabletop centerpieces, red/yellow/teal — run as a set of 3)
16. IMG_9580.jpg (attendees seated around glowing red-X coffee table)
17. IMG_9589.jpg (networking crowd, Platinum Sponsors pillar)
18. IMG_1394.jpg (Live Product Demos sign)
19. IMG_1397.jpg (Restrooms wayfinding sign)
20. IMG_1393.jpg (teal X pillar, hallway entrance)
21. Website.png (flat logo lockup asset — good for a brand-summary panel)
22. Sleek_Banners_Logo_2.png (retractable banner render, 3-color set)
23. 3X_Mono_Counter.png (registration counter render)
24. FintechStage3-Camera.png (stage concept render, kept variant)

(Remaining real photos — IMG_9571, 9573, 9576, 9583, 9584, 1396 — are usable backups/alternates but redundant with the above; see drop list.)

### Render vs. real-photo split
**Real, on-site photography (35, once IMG_9603.jpg / IMG_1392.jpg are set aside as 2025 material):** FintechXchange__E2_80_93_FINTECH_CENTER.jpg, _1.jpg, _2.jpg, _3.jpg, IMG_1392.jpg, IMG_1393.jpg, IMG_1394.jpg, IMG_1395.jpg, IMG_1396.jpg, IMG_1397.jpg, IMG_1402.JPG.jpg, IMG_9486.jpg, IMG_9518.jpg, IMG_9520.jpg, IMG_9524.jpg, IMG_9531.jpg, IMG_9553.jpg, IMG_9555.jpg(dup id, see note)... — practically: everything with a FintechXchange_CENTER or IMG_ filename in this folder is real camera photography (professional stage shots plus a large batch of handheld phone photos of installed signage, wayfinding, centerpieces, and the registration area), confirmed by visual inspection, not by filename.

**Render/mockup/design (6):** 3X_Mono_Counter.png (3D render, registration-counter concept with a stock CGI person), CleanShot_2025-12-02_at_15.43.45.png (screenshot, logo/color comp), FintechStage2-Camera.png (3D render, stage concept, "IN THE EVENT" watermark), FintechStage3-Camera.png (3D render, same stage concept, second angle), Sleek_Banners_Logo_2.png (3D render, retractable banner mockup), Website.png (flat vector logo asset, not a photo or 3D render).

### Slider candidates (render → reality)
- **3X_Mono_Counter.png → IMG_9572.jpg** — the rendered registration-counter concept (mountain-motif light box with X panels) closely matches the real, built registration desk. Not a pixel-exact match (the render's tri-color panel arrangement differs slightly from the built two-tone desk), but close enough to be a compelling "concept vs. built" pair.
- **Sleek_Banners_Logo_2.png → IMG_9486.jpg / IMG_9518.jpg / IMG_9520.jpg** — the rendered 3-color retractable banner set (red/teal/orange) matches the same 3-color wayfinding system actually built and photographed throughout the venue (Canyon A teal, Canyon C red, Diamond Sponsors pillar teal, etc.), though there's no single banner-for-banner match — it's more a "palette concept vs. built palette" pairing than a 1:1 object match.
- **FintechStage2-Camera.png / FintechStage3-Camera.png → no clean match.** These renders show a stage concept (light-box towers + podium) that does not appear to be what was actually built for the main stage — the real main stage (seen in FintechXchange_CENTER photos and IMG_9605.jpg) uses folded red crystalline panels instead. Do not pair these as a "before/after" of the same piece; see Anomalies.

### Anomalies
- **Two different events mixed into one folder:** IMG_9603.jpg is explicitly labeled on-screen "Welcome to the 2025 Fintech Xchange" — this photo (and likely IMG_1392.jpg, which shows the same cream/tan diamond stage build) is from the **2025** event, not 2026. Recommend pulling both from the 2026 case study.
- **Rendered stage concept does not match the built stage:** FintechStage2-Camera.png and FintechStage3-Camera.png depict a teal-toned stage design (light-box towers flanking a screen) that isn't what appears in any of the real 2026 stage photography — the actual built main stage uses red folded-crystal panels. The teal color itself did get built (elsewhere, in wayfinding and registration), but this specific stage concept render appears to be an early/unused direction. Worth confirming with Anthony before presenting it as "the design" for the stage.
- **Double file extension:** IMG_1402.JPG.jpg has a doubled extension (likely an export/re-save artifact) — cosmetic only, file opens fine and is a legitimate real photo.
- No AI-generated content posing as photography was found — the render/mockup files are all clearly 3D-rendered or flat vector art, not disguised as camera photos.
- This folder has heavy repetition of the same wayfinding graphic (pillars, mountain motif) shot from many slightly different angles/distances across ~24 handheld IMG_9xxx photos. All were visually inspected and are genuine, non-duplicate real photos, but a case-study page should draw from a subset (see gallery order) rather than run all of them.

---

## latusspeakeasy (14 files)

**Context:** A 1920s-Prohibition/speakeasy-themed reception — a modular wood-pallet backdrop wall with a vintage "CLOSED — National Prohibition Act" prop sign, candle shelves, cigar boxes, and money-bag props, deployed as a photo-vignette/lounge area. Design collateral includes two distinct sign-design directions (an art-deco gold/silver fan-pattern family and a separate vintage sepia/flourish family) for "Speakeasy," "Prohibition Bar," and "Patio Entrance" signage.

### Hero pick
**IMG_6959.jpg** — wide outdoor patio shot showing the full tablescape (burgundy velvet linen, gold laser-cut circle placemats, floral centerpiece, chiavari chairs) with the wood-pallet "CLOSED" backdrop wall in frame behind it. Best single image for showing how the backdrop design integrates into a full room/event setup rather than as an isolated prop.

Runner-up: IMG_6987.jpg (indoor version of the same vignette — CLOSED sign, money bags, wine bottles, candlelit cigar boxes, florals — tighter and warmly lit).

### Drop list
- None of the 5 real photos are weak enough to cut — all are usable, well-composed detail/vignette shots.
- **IMG_6503__281_29.gif could not be visually inspected** — it exceeds this tool's file-size limit for rendering (7.7MB raw). Needs a manual look before deciding hero/drop/gallery status; flagging rather than guessing from the filename.

### Gallery order (proposed)
1. IMG_6959.jpg (hero — outdoor patio wide, full tablescape + backdrop)
2. IMG_6965.jpg (outdoor backdrop wall, wider/emptier, shows construction — candles, crates, beer crate, money sack)
3. IMG_6987.jpg (indoor vignette, CLOSED sign + money bags + wine, candlelit)
4. IMG_6989.jpg (indoor vignette, alternate framing, chocolates on table)
5. FullSizeRender_40.jpg (indoor tight detail — cigar boxes, mercury glass candles, florals, CLOSED sign)
6. IMG_6503__281_29.gif (pending manual review)
7. Artboard_1.png (Speakeasy sign design, gold)
8. Artboard_3.png (Prohibition Bar sign design, gold)
9. Artboard_6.png (Patio Entrance sign design, dark/gold)
10. Artboard_9.png (Speakeasy sign design, alt vintage-sepia treatment)
11. Artboard_9_copy.png (Prohibition Bar sign design, alt vintage-sepia treatment)
12. Artboard_7.png (Patio Entrance sign design, alt vintage-sepia treatment)
13. Artboard_2.png (Speakeasy sign design, silver colorway — optional, same design as #7)
14. Artboard_4.png (Prohibition Bar sign design, silver colorway — optional, same design as #8)

### Render vs. real-photo split
**Real, on-site photography (5, + 1 unverified):** FullSizeRender_40.jpg, IMG_6959.jpg, IMG_6965.jpg, IMG_6987.jpg, IMG_6989.jpg — all genuine camera photos of the built installation, shot in two locations (an outdoor patio setup and an indoor ballroom-foyer setup, both using the same modular pallet-wall backdrop). IMG_6503__281_29.gif is unconfirmed (see Drop list).

**Render/mockup/design (8):** all `.png` Artboard files — Artboard_1.png, Artboard_2.png, Artboard_3.png, Artboard_4.png, Artboard_6.png, Artboard_7.png, Artboard_9.png, Artboard_9_copy.png. These are flat vector sign-design comps (gold-foil-on-black art-deco fan pattern, and a separate vintage-sepia flourish treatment), not photographs or 3D renders.

### Slider candidates (render → reality)
**None found.** None of the custom "Speakeasy," "Prohibition Bar," or "Patio Entrance" signage designs (Artboard_1/2/3/4/6/7/9/9_copy) appear as built/installed pieces in any of the real photos — the real photos show a different, pre-made "CLOSED — National Prohibition Act" prop sign instead. Either the custom signs weren't part of what got photographed, or photos of the installed signs are missing from this archive. Worth asking Anthony whether installed-sign photos exist elsewhere.

### Anomalies
- **Two unreconciled sign-design directions:** Artboards 1/2/3/4/6 use one visual language (black background, gold/silver art-deco fan pattern, "FM" monogram) while Artboards 7/9/9_copy use a completely different one (tan/sepia background, vintage flourish ornaments, pointing-hand icon) for the *same* three sign names (Speakeasy, Prohibition Bar, Patio Entrance). This reads as two competing concept rounds rather than one finished set — confirm with Anthony which (if either) is final before using in a case study.
- **Indoor/outdoor reuse:** the identical wood-pallet backdrop wall and CLOSED sign appear in both an outdoor patio setting (IMG_6959.jpg, IMG_6965.jpg) and an indoor ballroom-foyer setting (FullSizeRender_40.jpg, IMG_6987.jpg, IMG_6989.jpg). Not a red flag — likely the same modular set used at two different points of one event, or on two separate event dates — but worth confirming so captions don't imply a single continuous space.
- No AI-generated content posing as photography, and no wrong-project images, were found among the files that could be inspected.

---

## lhmholidayparty2025 (16 files)

**Context:** "Homerun Holiday Stroll" — a Larry H. Miller Company holiday retail/pop-up activation at The Ballpark at America First Square (Salt Lake Bees stadium), featuring a UGG/slipper "Unbox Holiday Cozy" shop-in-shop with bold color-blocked backdrops, branded gift-box plinths, hanging category signage, and a lit outdoor ice rink.

### Hero pick
**Kim_Albers_14.jpg** — the full "UNBOX HOLIDAY COZY" color-blocked backdrop wall (pink/gold/blue/green geometric panels, "The Larry H. Miller Company" wordmark), shot straight-on with product staged in front. The single best image for showing the graphic design system at full scale.

Runner-up: Kim_Albers_1.jpg (stacked branded gift-box plinths with plush ornament props, mountain-view window behind) — great secondary hero, shows the modular display system and brand pattern application.

Honorable mention for an opening/atmosphere shot: Kim_Albers_8.jpg (sunset establishing shot of the ballpark's lit ice rink) — not "design" per se, but a beautiful scene-setter if the case study wants a venue-context opener.

### Drop list
None. All 12 real photos are sharp, well-composed, and non-redundant — each documents a distinct piece of the activation (backdrops, plinths, hanging tags, ice rink, sponsor tower). Nothing to cut.

### Gallery order (proposed)
1. Kim_Albers_14.jpg (hero — full color-blocked backdrop wall)
2. Kim_Albers_1.jpg (branded gift-box plinths, window view)
3. Kim_Albers_18.jpg (teddy-bear + gift plinth tower, green-lit)
4. Kim_Albers_8.jpg (ice rink at sunset, stadium establishing shot)
5. Kim_Albers_2.jpg (Homerun Holiday Stroll sponsor tower, physical sign)
6. Kim_Albers_3.jpg ("'tis the size on" oversized backdrop + display)
7. Kim_Albers_7.jpg (hanging category tags — Toddler/Big Kids/Women — close)
8. Kim_Albers_12.jpg (hanging category tags, wide, with digital menu boards)
9. Kim_Albers_17.jpg ("It's Comfort Season" backdrop panel)
10. Kim_Albers_4.jpg (toddler product display + digital signage wall)
11. Kim_Albers_13.jpg (ceiling of hanging pun tags + paper snowflakes)
12. Kim_Albers_16.jpg ("'tis the size on" backdrop, wide with seating)
13. lhm_homerun_logo_1.png (3D sponsor-tower logo render)
14. Colored_BG_Version_402x.png (flat vector logo, pink background)
15. Transparent_BG_Version_402x.png (flat vector logo, transparent)
16. lhm_homerun_logo_1_transparent.png (3D logo render, transparent — alt file of #13)

### Render vs. real-photo split
**Real, on-site photography (12):** Kim_Albers_1.jpg, Kim_Albers_2.jpg, Kim_Albers_3.jpg, Kim_Albers_4.jpg, Kim_Albers_7.jpg, Kim_Albers_8.jpg, Kim_Albers_12.jpg, Kim_Albers_13.jpg, Kim_Albers_14.jpg, Kim_Albers_16.jpg, Kim_Albers_17.jpg, Kim_Albers_18.jpg — all professional on-site photography of the built activation.

**Render/mockup/design (4):** Colored_BG_Version_402x.png (flat vector "Homerun Holiday Stroll" logo, pink background), Transparent_BG_Version_402x.png (same logo, transparent background), lhm_homerun_logo_1.png (3D-embossed/glossy version of the same logo, dark background), lhm_homerun_logo_1_transparent.png (same 3D render, transparent background).

### Slider candidates (render → reality)
- **lhm_homerun_logo_1.png (or _transparent.png) → Kim_Albers_2.jpg** — the 3D-rendered "Homerun Holiday Stroll" sponsor-tower logo matches, almost exactly, the physical LED-lit sponsor tower photographed on-site (same layout: wordmark, baseball jingle-bells graphic, sponsor list below). A clean, strong render-to-reality pair.

### Anomalies
- None found. Filenames (Kim_Albers_#) are consistent with genuine sequential camera exports and all matched their visual content; no wrong-project or AI-generated material appeared in this folder.

