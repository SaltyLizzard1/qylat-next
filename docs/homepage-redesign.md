# Homepage redesign: decisions and launch requirements

Branch: `prototype/homepage-redesign` (isolated preview, not merged).
Status: design approved 2026-12-20. No further homepage redesign is planned.

## Approved design (preserve)

- Palette: linen #F6F1EB, oat #E5D9CB, mushroom #B7A79A, taupe #796B63, espresso #302B29, sunset
  gradient peach #E6C3B1, linen, lavender #D9CEDF.
- Type: Fraunces (headlines), Inter (text), Caveat (signature and one caption only).
- Four sections: Hero (split, vertical 9:16 still in an arch), Life in Motion (one combined journal and
  portfolio showcase), About Liz (the bridge), Work With Me (capability mosaic, five-step sequence,
  inquiry).
- Header: Explore, Watch, About, Work With Me. Footer: brand, Make the Leap links, newsletter, social and
  legal.

## Decisions

1. **Photography.** Journal and creative sections will use distinct, representative video stills when
   real content is populated. Current placeholders are acceptable until then.
2. **Find Your Path** (`/assessment`). Functionality and URL preserved. Not a footer link. It belongs on
   the Make the Leap resource page with the other tools.
3. **About copy.** Approved paragraph and the line "An analytical mind. An adventurous spirit." are in
   place.
4. **Capability labels** (homepage-wide, mosaic and showcase): Product Storytelling & UGC, Travel &
   Destination Content, Lifestyle & Experience Content, Video Editing & Compilation.
5. **Make the Leap.** A simple resource landing page organising existing tools (My Story, Leap
   Calculator, What's Stopping You, Find Your Path) and relevant Leap Log articles. No new functionality,
   no rebuilding of existing tools.

## Launch requirements (before merge to production)

- [ ] Actual video stills for the hero, the six showcase tiles and the three capability tiles, each
      distinct between journal and creative sections
- [ ] Individual watch-page links: showcase tiles open `/videos/[slug]`, not `/videos`
- [ ] Functional hero playback (the play disc currently does nothing)
- [ ] Updated homepage metadata (title, description, OG image) reflecting the new positioning
- [ ] New visual identity applied consistently to the remaining public-facing pages (they still use
      the Cormorant and gold styling under the new header and footer)
- [ ] Make the Leap resource page, then point "Dreaming of making your own leap?" at it (currently
      `/whats-stopping-you`)

## Open items to resolve before launch

- Wording consistency: the hero credibility line and the Work With Me intro say "nearly two decades";
  the approved About copy says "Two decades". Pick one.
- `/creative` service names differ from the four approved capability labels.
- Leap Log has no index page now that the feed is off the homepage (post URLs still work).
- Discover Your Idea form no longer has a homepage placement.
- Confirm the footer Instagram and Facebook links are the intended brand accounts.
- Explore (`/#life-in-motion`) and Watch (`/videos`) both lead to the same videos.

## Safeguards

No production merge or deploy, no Sanity writes or Studio deploy, no IdeaToPlan changes, and the
existing feature branches stay untouched until Liz approves.
