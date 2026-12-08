# DESIGN.md

The rules every page on sanketbhatt.com follows. If a style isn't written
here, it doesn't go on the site.

**Who it's for:** a co-op recruiter with 20 to 40 seconds.
**What they need to leave with:** who Sanket is, the one thing he did that's
hard, and how to get his CV or email him. All three without scrolling on a
laptop, and within one scroll on a phone.

**The idea:** *the site is an index.* Sanket's own description of his ISC
redesign is that finding things went from a linear search to a binary
search. The site works the same way. Every section is labelled in the
left margin, so you can jump straight to it instead of reading top to
bottom.

Light only. No theme toggle.

---

## 1. Colour

Five colours. Every one has a single job.

| Token      | Hex       | Role |
|------------|-----------|------|
| `paper`    | `#FFFFFF` | Page background. |
| `wash`     | `#F2F3F5` | The one full-bleed band (the ISC case study). Nowhere else. |
| `ink`      | `#0F1B2D` | All headings and body text. A navy-black, not grey-black, taken from aviation charts. 17.3:1 on paper. |
| `graphite` | `#4B5567` | Secondary text: dates, section labels, captions. 7.5:1 on paper, 6.8:1 on wash. |
| `rule`     | `#D5D9E0` | 1px dividers between list rows. Decorative only, never text. |
| `signal`   | `#FF4F00` | The accent. International orange, the colour of flight recorders and runway markings. |

**`signal` appears in exactly two places on the whole site** (three counting the social preview image):

1. **Hero availability mark.** A small solid square before "Looking for a Summer 2027 co-op".
2. **The CV button.** Solid `signal` fill with `ink` text (5.2:1). It's the only filled button on the site.

`signal` is 3.3:1 on white, so it's never used for text. It's only used as
a fill or a mark next to `ink` text. Links, hover and focus states all use
`ink`, so the accent stays rare.

**Removed:** purple, cyan, both glows, the starfield, the gradient scroll
bar, glass, and dark mode.

## 2. Typography

**One family: Schibsted Grotesk** (Google Fonts, loaded with `next/font`,
variable 400 to 800). It's a grotesk with a slightly condensed, newspaper
build, so headlines can be set large and tight without looking like
Inter or Space Grotesk. One family means hierarchy comes only from size,
weight and colour. Tabular figures (`font-variant-numeric: tabular-nums`)
are on for every date, so date columns line up.

Scale: a 1.25 ratio (major third) on a 17px base. Seven sizes:

| Token  | Size / line height | Weight | Use |
|--------|--------------------|--------|-----|
| `xs`   | 13 / 18 px | 500 | Section labels in the margin, captions |
| `sm`   | 15 / 22 px | 400 | Dates, tech lists, footer |
| `base` | 17 / 28 px | 400 | Body copy |
| `md`   | 21 / 30 px | 600 | Role and project titles |
| `lg`   | 27 / 34 px | 600 | Case study headline |
| `xl`   | 34 / 40 px | 700 | Hero statement on a phone |
| `2xl`  | 54 / 58 px | 700 | Hero statement at 1024px and up. Letter-spacing −0.02em. |

- **Measure:** body paragraphs max 62ch. The hero statement max 20ch, so it breaks into three or four deliberate lines.
- **Never:** all-caps labels, letter-spaced eyebrows, a single highlighted word in a headline, middle-dot meta strings, or `→` added to link text.

## 3. Layout and spacing

- **Spacing:** a 4px base. Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. No other values.
- **Container:** max width 1200px, side padding 24px on phones and 48px from 768px up.
- **Grid:** 12 columns with a 24px gutter.
  - **Columns 1–3:** the margin. Section labels sit here in `xs` `graphite` sentence case ("Work", "Experience", "Education", "Contact"). They stick to the top while their section scrolls by. This is the index.
  - **Columns 4–11:** all content. Column 12 stays empty, so the page keeps a quiet right edge.
  - **Below 768px:** the margin label sits directly above its section, still in `xs` `graphite`.
- **Section rhythm:** 96px between sections on desktop, 64px on phones. Sections are separated by space, not by boxes.
- **Alignment:** everything is left-aligned. Nothing is centred, including the 404 page.

```
desktop 1440                                           
| SB  Sanket Bhatt                     Work  Experience  CV |
|                                                           |
|            I teach C to first-years and keep the          |
|            International Student Centre's website         |
|            easy to find things on.                        |
|            ■ Looking for a Summer 2027 co-op, software/IT |
|            [Download CV]  email  GitHub  LinkedIn          |
|                                                           |
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ wash, full bleed ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓ Work      International Student Centre website          ▓|
|▓           problem / decision / outcome                  ▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|            This portfolio (smaller, one paragraph)        |
| Experience October 2026 - Present    TA, COMP 1400        |
|            September 2026 - Present  Front Desk Rep, ISC  |
| Education  ...                                            |
| Contact    sanketbhatt006@gmail.com (large)               |
```

### The deliberate grid break

The ISC case study is the only element that leaves the content column.
It runs edge to edge on a `wash` band, its headline starts in column 4
like everything else, and the content runs to column 10.
It's the one part of the page that's visibly heavier than everything
else, which is the point: it's the strongest work.

### Unequal weight

There are no project cards.
- **ISC:** the full band, with problem, what changed, and outcome.
- **This portfolio:** a plain text block half that height.
- **Experience:** a ledger. Date in the left column, role and organisation on the right, two lines of detail, separated by 1px `rule` lines.

## 4. Shape and depth

- **Radius:** 6px on the two button styles only. Everything else is square, because nothing else is a box.
- **Shadows:** none.
- **Borders:** 1px `rule`, horizontal only, between ledger rows and above the footer. No outlined boxes anywhere.

## 5. Components

| Component | Spec |
|---|---|
| **Primary button** | One per page: "Download CV (PDF)". `signal` fill, `ink` text, `sm`/600, 12×20 padding, 6px radius. Hover darkens the fill to `#E64600`. Shown only when `public/cv.pdf` exists. Until then, the transcript link takes its place as a quiet link. |
| **Quiet button** | `ink` text, 1px `ink` border, 6px radius. Used for "Read the case study" only. |
| **Links** | `ink`, underlined with 1px offset 3px. Hover thickens the underline to 2px. External links get a visually hidden "(opens in new tab)". |
| **Focus** | 2px solid `ink` outline, 3px offset, on everything. A skip link "Skip to content" is the first tab stop. |
| **Header** | Solid `paper`, not glass. Glyph mark + name on the left. On the right: Work, Experience, Education, Contact anchors, plus a CV link. 1px `rule` underneath only after scrolling. On phones, the nav collapses to Work · CV · Email as plain text links (no hamburger: there are only four destinations). |
| **Footer** | One line: email, GitHub, LinkedIn as text links, then © year. |
| **Icons** | None in the UI. Text labels instead. lucide-react is removed. |

## 6. Motion and interaction

Subtle, and always tied to something the reader is doing. One client
component (`ScrollSpy`) drives the scroll behaviour.

- **Hero entrance:** the four hero lines rise 10px and fade in once on load, staggered 80ms, 600ms each. This is the only motion that isn't triggered by the reader.
- **Reading progress:** under each margin label, a 48px `rule` line fills with `ink` as you read through that section (desktop only).
- **Active section:** the header link for the section in view turns `ink` and underlined (`aria-current="location"`). Skills counts as Experience and Courses as Education.
- **Header border:** the header shows its 1px `rule` border only after the page scrolls.
- **Copy email:** a quiet button next to the email in Contact, which reads "Copied" for 2 seconds.
- **Links:** a 120ms underline thickening on hover.
- With reduced motion turned on, the entrance and all transitions are effectively instant.
- No scroll reveals, page transitions or parallax.

## 7. Imagery

- **Brand mark:** the letters SB as a monoline drawing in `ink`, no container. S is two stacked circles of radius 4; B is a stem with two bowls, the lower one wider. In the header it sits at 20px high next to the name. The favicon puts the same drawing on a white rounded tile so it stays visible on dark browser tabs (`scripts/make-icons.py`).
- **Photos and screenshots:** none yet. If a screenshot of the ISC homepage is added later, it goes in the ISC band at full content width with a 1px `rule` border and no radius.
- **Social preview:** a 1200×630 image generated at build time with `next/og` (already part of Next): `ink` text on `paper`, name plus the hero statement, and one `signal` square.

## 8. Information architecture (behaviour change)

The current site has seven nav pages for about four screens of content. The new one:

| Now | After |
|---|---|
| `/` | `/`: one page with Hero, Work, Experience, Education, Contact |
| `/projects/isc-website`, `/projects/portfolio-website` | Kept as full case studies |
| `/work`, `/experience`, `/education`, `/contact`, `/about`, `/skills` | Permanent redirects to the matching `/#section` (bio goes in the hero and contact block, skills appear inline per project and role) |
| `/extras` | Redirects to `/`. Comes back once Stratosphere has a URL. |
| `/music` | Still hidden (404), code kept |
| `/transcript.pdf`, CS50 links | Unchanged |

No old URL breaks; each one redirects.

## 9. Copy rules

- Write for a recruiter who doesn't know the university. Never use an internal code alone: give the course or office its real name first ("Introduction to Algorithms and Programming I (COMP 1400)", "International Student Centre", not "ISC").
- Expand standards on first use: "web accessibility requirements (Ontario's AODA and WCAG)".
- No jokes or metaphors in the work descriptions. State the problem, what changed and the result.
