# Creative direction and design decisions

## The idea

Sarvodaya's own 2004 homepage carried one good sentence: *the art of working with highly inconsistent
material*. Its method pages carried one good promise: *paper-thin joints*. The site is built on those two
things and nothing borrowed.

- **The joint is the motif.** Sections meet at a hairline. Swatches are laid edge to edge with a one-pixel
  joint, the way the company lays stone. Corners are square everywhere, because stone is cut square.
- **The catalogue is the hero.** The headline is a slab of paper inlaid into a floor of real catalogue swatches,
  the way an inlay panel is set into marble. The stone wraps it in an L.
- **An atlas of names.** Many stones are named for places (Kota, Jaisalmer, Dholpur, Udaipur); the home page sets
  sixteen of them large, each with its swatch, as a typographic map.
- **The client list is an index.** Resting on a project brings its archive plate up beside the list.
- **The method is shown, not claimed.** A plan-and-section drawing of two slabs closes its joint once when
  first seen, and can be switched between "laid like tile" and "cut on site".
- **Photographs are plates.** The surviving project photographs are small, so they are mounted at their true
  size with captions, like prints from an archive, instead of being stretched into banners.

Directions considered and dropped: a full-bleed photographic "luxury hotel" site (the photographs cannot carry
it, and stock would misrepresent the work); a black-and-gold palette (generic); a scroll-driven "quarry to
floor" story (no authentic imagery of quarries or workshops exists yet).

## System

| | |
| --- | --- |
| Palette | Taken from the catalogue. Base: Dholpur beige (paper) and Kota blue-black (ink). Four section themes reassign the same role tokens, each a field of one stone: Udaipur green (enquiry band), Red Agra (client list), Jaisalmer yellow (atlas, mosaic), Kota blue (rock index, company arms). All are in `globals.css`; every text pair in every theme measures 6.2:1 or better |
| Type | Bodoni Moda for display, with its optical-size axis pinned to a text cut so the thin strokes hold at headline sizes; (chosen from nine faces set on the real headline: richest contrast, true italic, optical sizing, and hairlines that echo the joint), Hanken Grotesk for text. One scale, defined once in `@theme` |
| Grid | Twelve columns, shared margins, asymmetric placement; text columns capped near 60 characters |
| Motion | First-load stagger in the hero, a one-time reveal on a few image groups, the joint drawing closing in a wave, an oversized line of rock names that drifts only with the reader's scroll, arrows and photographs that respond to hover, press feedback on buttons. All of it respects reduced motion |
| Chrome | Sticky header with a two-pixel reading-progress bar, a slim custom scrollbar, a back-to-top button whose border fills with progress, and a WhatsApp button in the service's own green |
| Icons | Lucide, at a 1.25–1.5 stroke to match the text weight, used only where they name something: contact details, the menu, method steps, enquiry routes, direction arrows |
| Contrast | Measured in the browser: every text pair is 5.4:1 or better; body text 16.3:1 |

## Pages

Home · Stone library (filter by rock, by use, by name; pick a stone, switch finish, enquire about it) ·
six rock pages · Craft (method, inlay, mosaic, tumbled stone) · Projects and six project pages · About ·
Enquire. No individual page per stone: with one swatch and a name each, they would be empty pages.

## Skills applied

`better-interface` (review order), `better-typography` (scale, line-heights, measure, wrapping, tabular
figures, 16px inputs), `better-colors` (ramps, role tokens, measured contrast), `better-layout` (grouping by
space, shared edges, logical properties, 320px reflow), `better-ui` (image outlines, hover gating),
`better-motion` and `emil-design-eng` (what should move at all, easing, durations, reduced motion),
`better-writing` (labels, errors, empty states), `better-accessibility` (native dialog, labels, focus,
announcements), `break-ui` and `fix-layout-shift` (checks below).

## Checks run

- `next build`, `eslint`, `tsc`: clean.
- Every route returns 200; unknown routes 404; all 26 legacy URLs redirect (308).
- Viewports 320, 375, 768, 1440, 1920: no horizontal overflow on any page.
- Layout shift measured on six pages at 320px: 0.
- Enquiry form: prefill from links, validation with focus on the message, and the "not connected" state.
- Mobile menu: opens, traps focus, closes on Escape and on navigation.

Not verified: real-device touch testing, screen-reader walkthrough, slow-network recording, Safari and Firefox.

## Third-party components

The footer is the Halftone Wordmark Footer from 21st.dev (`kedhareswer/halftone-wordmark-footer`), kept in
`src/components/ui/`. Changes: internal links use `next/link`, small type raised to 12px with stronger contrast,
the site's own colours and links passed in. The wordmark is set in the heavy sans because a didone's hairlines
do not survive being broken into dots.

The menu is the Curved Menu from 21st.dev (`ishamsu/curved-menu`), in `src/components/ui/curved-menu.tsx`, with
`framer-motion`. Changes: the trigger is a real button in the header, the panel is a labelled dialog that traps
focus, closes on Escape or the backdrop and returns focus, page scroll locks while it is open, the unused audio
hooks are removed, and reduced motion swaps the slide for a fade.

## Marble ground

The hero slab, the menu panel and the enquiry band sit on a drawn marble surface (`.marble` in `globals.css`):
fractal noise turned into thin vein lines by an SVG filter. It is a ground for type and is never presented as
one of Sarvodaya's stones. The enquiry band no longer uses the green theme.
