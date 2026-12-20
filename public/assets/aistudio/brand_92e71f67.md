# brand.md — Auto Care Workshop Auckland Park

Design system for acworkshop.co.za. Derived from the supplied logo (navy + orange slanted stripes), the live site (navy sections, orange circular icons), and real workshop photography (blue two-post lift, green-painted floor, red/blue/white wall stripe, BMWs on stands).

**Facts to use verbatim**
- Tagline: Reliable Auto Care & Diagnostics in the Heart of Auckland Park
- Tel 011 482 1738 · Cell 078 331 5434 · info@acworkshop.co.za
- Address: 4 Marie Rd, Richmond, Johannesburg, 2092 (note: the live site currently says "No. 2 Marie Road… 2000". Confirm with the owner before launch and use one version everywhere.)
- 4.6★ Google rating, 35 reviews (show as a plain fact, never inflate)

---

## 1. Brand Identity & Creative Direction

**Personality:** a dependable neighbourhood workshop run by people who show you the worn part and explain it. Direct, practical, unfussy, and a little proud of the work. Not a franchise, not a luxury garage.

**Aesthetic:** "Workshop signage." Deep navy planes, a single hot-orange accent, white type, and the logo's steep parallelogram slash as the one recurring graphic device. Think painted workshop wall and service-bay signage rather than glossy dealership or neon "performance" culture. Structure is bold and blocky; surfaces are flat.

**Visual references:** the logo's slanted navy/orange/white stripe sequence; the red-blue-white stripe along the bay wall; the yellow handles and blue lift arms in the photos; South African independent-workshop signage; a mechanic's job card (clear labels, numbers, plain lists).

**Differentiation:**
- Show the real bay, real cars, real mechanics. Most local competitors use stock imagery.
- Use evidence-style content: the dirty vs new air filter, worn disc, open engine. These are the most persuasive assets and should be featured large.
- Make contact effortless: phone, WhatsApp-style call button and address are visible on every screen.
- Lead with services and diagnostics, with proof (rating, photos), not slogans.

**Avoid:**
- Chrome/carbon-fibre, flames, speedometers, "racing" tropes, neon glows
- Glassmorphism, gradient meshes, floating blobs
- Stock-photo smiling mechanics and generic gear/cog icon wallpaper
- Mixing in blues, greens or reds that aren't in the brand (the floor green and lift blue appear only inside photos)

## 2. Brand Voice & Tone

- **Plain and hands-on:** write like a workshop owner talking across the counter. Short sentences, concrete nouns ("brake pads and discs", "timing chain", "battery test"), no jargon without a one-line explanation. Address the visitor as "you", the business as "we".
- **Persuade with specifics, not superlatives:** state what is checked, what is replaced, and how the customer is kept informed. Back trust with real facts (4.6★ from 35 Google reviews, location near the university). Never use "best in Johannesburg", "guaranteed lowest prices", "world-class", or invented warranties/turnaround times.
- **Approachable but professional, never repetitive:** warm and calm in tone, confident in expertise. Each service page gets its own opening angle and wording (no copy-paste "we offer top quality X"). Mention "Auckland Park", "Richmond" or "Johannesburg" only where natural (a maximum of once or twice per page), no keyword lists or stuffed footers.

## 3. Color Palette

Sampled from the logo and site; do not add new brand hues.

| Role | Hex | Notes |
|---|---|---|
| Primary (navy) | `#17233F` | Logo/site navy. Headers, hero, footer, dark sections |
| Secondary (deep navy) | `#0F1830` | Darker band for footer base, overlays, pressed states |
| Accent (workshop orange) | `#F77009` | Logo stripe and site icon circles. CTAs, key numbers, icon discs |
| Accent hover | `#DB5F00` | Button hover/active |
| Background | `#F5F6F8` | Main light page background |
| Surface | `#FFFFFF` | Panels, forms, light sections |
| Primary text | `#111A2E` | On light backgrounds |
| Muted text | `#5A6478` | On light backgrounds (contrast ≈ 5.6:1) |
| Muted text on navy | `#B8C1D6` | The current site's grey-on-navy is too faint; use this instead |
| Border | `#D8DCE4` | On light; use `#2D3B5E` on navy |
| Signage yellow (micro-use) | `#F2B01E` | Only for review stars and small highlight marks |

**Distribution (≈ 60/30/10):** ~60% light neutrals (`#F5F6F8`/`#FFFFFF`), ~30% navy (hero, one mid-page band, footer), ~10% orange.

**Rules**
- Orange is for actions, numbers, icon discs and the slash motif. Never body text, never large flat page areas.
- **Contrast:** orange on white fails for text. Use navy (`#17233F`) text on orange buttons; orange text only on navy.
- Alternate light and navy sections deliberately; don't stripe every section.
- White logo text sits only on navy. Use the supplied logo file as-is; do not recolour, stretch or redraw it.

## 4. Typography

- **Headings:** **Poppins** (700, 600). Matches the geometric bold headings already on the site and the logo's heavy sans.
- **Body:** **Source Sans 3** (400, 600, 700). Highly legible, slightly industrial, matches the site's current body face.
- **Accent:** none needed.

| Style | Desktop | Mobile | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| H1 | 56px / 3.5rem | 36px | 700 | 1.08 | -0.02em |
| H2 | 40px | 28px | 700 | 1.15 | -0.015em |
| H3 | 26px | 22px | 600 | 1.25 | -0.01em |
| H4 | 19px | 18px | 600 | 1.3 | 0 |
| Body | 18px | 17px | 400 | 1.6 | 0 |
| Lead paragraph | 20px | 18px | 400 | 1.55 | 0 |
| Small / caption | 14px | 14px | 400 | 1.5 | 0.01em |
| Eyebrow label | 13px uppercase | 13px | 600 | 1.3 | 0.12em |
| Button | 16px | 16px | 600 Poppins | 1 | 0.02em |

- Body text max line length 65–70ch.
- Don't use the current site's wide letter-spacing on body copy; it hurts readability.
- Use Poppins uppercase only for short eyebrows, never for full headings.

## 5. Layout & Spacing Philosophy

- **Approach:** asymmetric, content-led layouts built on a 12-column grid with an 8px base unit. Vary section structure: split hero, a services index list, a photo-led diagnostics feature, a proof strip, a map/contact band. No three identical card rows in a row.
- **Container:** max-width 1200px (text-only blocks 720px), side padding 24px mobile / 40px desktop.
- **Section spacing:** 96px vertical desktop, 64px tablet, 48px mobile. Tighter (32–48px) inside grouped content like a service list.
- **Grid:** services as a 2-column list on desktop (number/icon, name, one-line description), not boxed tiles. Feature sections 7/5 or 5/7 text-to-image splits, alternating side. Gallery uses mixed spans (see section 6).
- **Image-to-text:** roughly 50/50 on feature sections; hero image carries more weight than text on desktop; on mobile image first (shorter crop), then text.
- **Mobile:** single column, sticky bottom call bar (Call · Directions), min tap target 48px, nav in a full-screen navy drawer.
- **Whitespace vs density:** generous whitespace around the hero and headline statements; dense, scannable lists for services, contact details, and opening hours.
- **Signature divider:** between a light and navy section, use a slanted edge via `clip-path: polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 48px))`, with an optional 8px orange stripe parallel to it. Use at most 2–3 times on the page.

## 6. Image & Video Direction

**Principle:** authentic first. The asset set mixes real workshop photos and polished illustrative stock-style images; the real ones lead.

**Asset roles**
- **Hero / "who we are":** the real bay photos (white and grey BMW on stands, blue lift). Use landscape, `object-fit: cover`, position `center 60%`. Darken lightly with a navy overlay at 35% so type is readable.
- **Proof/evidence:** the dirty vs new air filter photo, worn brake disc and caliper, and open engine/timing chain photos. Show these large and uncropped; they are the trust builders. Caption each in one plain line (e.g. "Old filter, left; replacement, right").
- **Service illustrations:** the clean, polished images (brake/suspension on lift, oil pour, battery test, diagnostics tablet, gearbox parts). Use as supporting service imagery only, never as the hero or as claims of the workshop's actual premises. Prefer pairing each with a real workshop photo where possible.
- **Portrait photos** (mechanic at work on the BMW, engine bay, brake disc): keep portrait in 4:5 containers or in a tall column of a split layout; never force into landscape.
- Logo banner: use on navy header only; provide a transparent or white-backed version for light footers.

**Aspect ratios**
- Hero: 16:9 desktop, 4:5 mobile (choose a mobile-specific crop where the car and lift remain visible).
- Feature images: 4:3 or 4:5, per the asset's native orientation.
- Gallery: mixed 1:1, 4:5, 4:3. Never normalise to one ratio.
- Thumbnails/service rows: 4:3.

**Cropping & fit**
- `object-fit: cover` for hero, feature and gallery tiles; set `object-position` per image (keep faces, number plates are tolerable but prefer crops that avoid them, and blur plates in published images).
- `object-fit: contain` on neutral `#EEF0F4` backing for evidence photos (filters, parts) when any cropping would hide the point, and for logos.
- Never crop mid-component (cutting a disc, a caliper or a mechanic's hands). Set explicit `width`/`height`/`aspect-ratio` to prevent layout shift.
- Very bright photos (the overexposed mechanic shot) need a navy overlay (25%) or placement in a small tile; low-resolution images (e.g. the 400px filter image) must not be shown wider than ~480px.

**Gallery:** 3-column masonry-style on desktop (CSS columns or grid with mixed row spans), 2 on tablet, 1–2 on mobile. 8px gaps, 4px radius, click opens a lightbox preserving the original ratio. Group by "The workshop", "Diagnostics & engine", "Parts & wear".

**Before/after:** side-by-side on desktop, stacked on mobile; labels "Old" / "New" as small badges (navy bg, white text) pinned top-left of each image; same container ratio per pair; no sliders needed.

**Video:** if used, place a short workshop clip below the hero or in the "How we work" section. Muted autoplay-on-view loop only if under 10 seconds; otherwise click-to-play with a poster frame and an orange circular play button (64px). Always include captions text alternative nearby, no background video in the hero on mobile.

**Performance:** WebP/AVIF, `loading="lazy"` below the fold, `srcset` at 480/800/1200/1600.

## 7. UI Components & Interaction Rules

**Radii:** buttons 4px; inputs 4px; images 4px; icon discs 50%; badges 2px. Keep sharp, workshop-like; no pill buttons.

**Buttons** (height 52px desktop/48px mobile, padding 0 28px, Poppins 600 16px)
- Primary: bg `#F77009`, text `#17233F`, no border; hover bg `#DB5F00`; active translateY(1px).
- Secondary: transparent, 2px border `#17233F` (on navy: `#FFFFFF`), text same colour; hover fills with that colour and flips text.
- Text link: underlined 2px orange offset 4px.
- Icon discs (phone, mail, address): 56px orange circle, navy glyph, as on the live site.

**Navigation**
- Desktop: 80px tall navy bar, logo left, links 16px Poppins 500 white, 32px gaps, one orange "Call 011 482 1738" button right. Active link has a 3px orange underline.
- Sticky on scroll, compresses to 64px; no transparency tricks.
- Mobile: hamburger (48px target) opens a full-screen navy drawer, links 24px, call and directions buttons at the bottom. Fixed bottom bar on mobile with Call and Directions.

**Content containers**
- Prefer open layouts: rows divided by 1px borders, not boxed cards. Where a container is warranted (quotes, form, contact panel): `#FFFFFF` bg, 1px `#D8DCE4` border, 4px radius, 24–32px padding, no shadow.
- Service rows: orange numeral or icon, H3, 1-sentence description, hairline divider between rows.

**Forms:** labels above fields (14px, 600). Inputs 52px high, 1px `#C3C9D4` border, 4px radius, 16px text (prevents iOS zoom). Focus: 2px `#F77009` outline, 2px offset. Errors: text `#B42318` plus icon and message (functional colour only). Required fields: vehicle make/model, name, phone; message optional.

**Badges/labels:** 12px uppercase Poppins 600, tracking 0.08em, padding 4px 10px, navy bg/white text, or orange bg/navy text for emphasis (max one orange badge per view).

**Dividers:** 1px `#D8DCE4`; on navy `#2D3B5E`. The slash divider from section 5 for major changes.

**Hover/focus:** links shift underline colour; image tiles scale 1.02; buttons per above. Every interactive element has a visible 2px orange focus ring (on navy, white 2px ring with orange inner). Min contrast AA.

**Review/rating:** "4.6 ★ · 35 Google reviews" in one line with yellow stars; link to Google reviews. Quote reviews verbatim only if real.

## 8. Motion & Animation

- **Philosophy:** purposeful and quiet. Motion confirms interaction or gently introduces content, nothing decorative.
- **Speed:** hover/focus 150ms; reveals 400–500ms; drawer 250ms.
- **Easing:** `cubic-bezier(0.2, 0.7, 0.2, 1)` for entrances; `ease-out` for hovers.
- **Scroll reveal:** fade + 16px upward translate, triggered once at 15% visibility via IntersectionObserver; stagger siblings by 60ms (max 4). No parallax, no scroll-jacking.
- **Hover:** buttons darken; image tiles zoom to 1.02 over 300ms inside an `overflow:hidden` frame; service rows shift the orange numeral/arrow 4px.
- **Image transitions:** opacity fades (200ms) for lightbox; no sliding carousels in the hero.
- **Mobile:** disable hover transforms and reduce reveals to opacity-only; no autoplay video.
- **Accessibility:** honour `prefers-reduced-motion: reduce` by disabling all transforms and reveals.

## 9. Design Do's & Don'ts

**Do**
- Keep one consistent system: navy/orange/white, Poppins + Source Sans 3, 4px radii, 8px spacing grid.
- Lead each page with a clear action (call, book, get directions) and the service in plain words.
- Use real workshop photos first; place evidence photos (filters, discs, engine) prominently.
- Keep hierarchy natural: one H1, eyebrow → heading → short paragraph → action.
- Use the slanted slash sparingly as the single signature device.
- Give the phone number, address and hours a permanent home in the header, footer and mobile bar.
- Verify contrast (navy on orange; light muted text on navy).

**Don't**
- Don't wrap everything in cards or boxes; prefer rows, dividers and open space.
- Don't repeat the same section pattern (icon grid, then icon grid again) or build to a generic "hero, 3 features, testimonials, CTA" template.
- Don't use gradients (except the 35% navy photo overlay) or box-shadows; separation comes from colour and 1px borders.
- Don't force images into one ratio or crop through parts, hands or vehicles' key features.
- Don't scatter decorative shapes, cogs, flames or glow effects; the only decorative element is the slash.
- Don't introduce new brand colours (green floor, lift blue, red wall stripe stay in photos).
- Don't use orange for body text or large fills, or grey-on-navy text below AA contrast.
- Don't pad copy with repeated slogans, superlatives or keyword strings.
- Don't publish photos with legible number plates unblurred.
