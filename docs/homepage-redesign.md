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
4. **Service categories vs portfolio capabilities.** The four commercial service categories are
   Product Storytelling & UGC, Travel & Destination Content, Lifestyle & Experience Content and Video
   Editing & Compilation. They label the homepage mosaic and the /creative services list
   (`lib/creativeOffer.ts`). Each showcase video keeps its own accurate portfolio capability, which may be
   more specific: Motorbike licence is Educational and Instructional Content, 4SEAS coworking is
   Business and Experience Storytelling. Never force a video into a category that does not describe it.
5. **Make the Leap.** A simple resource landing page organising existing tools (My Story, Leap
   Calculator, What's Stopping You, Find Your Path) and relevant Leap Log articles. No new functionality,
   no rebuilding of existing tools.
6. **Experience statement.** "Over two decades of technology and consulting experience" (Liz, 2026-12-28) wherever a
   professional experience statement appears (`EXPERIENCE_STATEMENT` in `lib/creativeOffer.ts`): the
   homepage hero and /creative. The approved About paragraph is narrative copy and stays as written.

7. **Two audiences, one page** (Liz, 2026-12-28). Visitors come to watch videos and clients come to hire. The
   headline "Life beyond the familiar" stays; the line under it says what Liz makes. The showcase is the six
   videos Liz chose; their titles are drafts until Liz approves them.
8. **Direction C, "Blend"** (Liz, 2026-12-28; supersedes the headline in 7). Chosen from three mockups on
   the design board "QYLAT homepage: two directions" (A confident modern, B warm editorial, C blend):
   A's structure and fit, B's colours. Hero: eyebrow "Life beyond the familiar · Chiang Mai", Fraunces
   headline "Short videos that show how your product fits *real life.*", two buttons, the experience
   statement. The intro reel ("Meet Liz in 30 seconds", not filmed yet) sits in the signature arch frame;
   until it has a YouTube ID the frame shows a still with no play button. The arch is also a small mark
   beside the wordmark, for reuse on reel thumbnails and end cards. Showcase "Selected work": filters by
   service category (only categories with videos appear), a format label on each tile. The 3D arch film
   (HeroArch, blender/) is kept in the repo, unused on the homepage.

9. **Real video records in code** (Liz, 2026-12-28: "get the videos in and referenced"). The six videos are
   real records in `data/videos.ts`, using the public Shorts on her channel (@lizinthailand) and the draft
   titles, summaries, topics and capabilities from her doc "Living Portfolio: first six video records".
   `lib/videos.ts` merges them with Sanity (Sanity wins on the same slug), so they have watch pages, appear
   on /videos and /creative, and the homepage tiles link to them. No Sanity write: moving a record to
   Sanity later is a copy. Service categories (homepage filters) stay separate from each video's own
   capability (zipline: Narrative video editing).

10. **Layout tightened, About last** (Liz, 2026-12-28). Section order: Hero, Selected work, Work With Me,
    About Liz. Less space between and inside sections. Videos play in place in their own tile on the
    homepage, /videos and /creative, never in a new page or pop-up; titles still link to watch pages.

## Launch requirements (before merge to production)

- [ ] Actual video stills for the hero, the six showcase tiles and the three capability tiles, each
      distinct between journal and creative sections
- [x] Individual watch-page links: showcase tiles open `/videos/[slug]` (2026-12-28)
- [ ] Clearance for each of the six videos (Liz's doc): music, people in frame, King Kong Smile, the Makro
      line. A video that is not cleared gets `showOnCreative: false` in `data/videos.ts` before merge
- [ ] Liz approves the six titles and summaries in `data/videos.ts`
- [ ] Functional hero playback (the play disc currently does nothing)
- [ ] Updated homepage metadata (title, description, OG image) reflecting the new positioning
- [ ] New visual identity applied consistently to the remaining public-facing pages. Done for /videos,
      /videos/[slug] and /creative (2026-12-21). Still old styling: /story, /about, /faq, the tools,
      Leap Log posts, legal pages and result pages
- [ ] Make the Leap resource page, then point "Dreaming of making your own leap?" at it (currently
      `/whats-stopping-you`)

## Open items to resolve before launch

- Leap Log has no index page now that the feed is off the homepage (post URLs still work).
- Discover Your Idea form no longer has a homepage placement.
- Confirm the footer Instagram and Facebook links are the intended brand accounts.
- Explore (`/#life-in-motion`) and Watch (`/videos`) both lead to the same videos.

## Safeguards

No production merge or deploy, no Sanity writes or Studio deploy, no IdeaToPlan changes, and the
existing feature branches stay untouched until Liz approves.
