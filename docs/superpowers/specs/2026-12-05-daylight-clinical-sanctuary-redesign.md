# DentistDSS "Daylight Clinical Sanctuary" Redesign Spec

Date: 2026-12-05
Scope: `dentistdss-pwa` public patient experience, practice-facing pages, onboarding, and signed-in dashboard polish.

## 1. Visual Direction

DentistDSS serves two distinct audiences that both value calm clarity over marketing noise:

- **Patients** looking for an Australian dentist, reading oral health guides, or checking symptoms before booking.
- **Practice teams** managing front-desk bookings, shared records, staff approvals, and daily schedules.

The "Daylight Clinical Sanctuary" aesthetic grounds the product in sunlit porcelain surfaces, eucalyptus-pine clinical authority, warm mineral-brass accents, and hairline architectural borders rather than drop shadows or decorative chips.

## 2. Colour Tokens and Surface System

| Role | Light Mode | Dark Mode | Purpose |
| --- | --- | --- | --- |
| Ground (`background.default`) | `#FAFCFB` | `#0A1614` | Page canvas |
| Subtle surface (`--dss-surface-subtle`) | `#EFF4F2` | `#11211E` | Secondary panels, table headers, media mats |
| Porcelain (`background.paper`) | `#FFFFFF` | `#132622` | Primary resting cards and forms |
| Primary (`primary.main`) | `#0D5C50` | `#6ED0BA` | Primary actions, active nav, clinical brand |
| Primary light / dark | `#287A6D` / `#08473D` | `#96DFCE` / `#4EB49E` | Hover and pressed states |
| Secondary accent (`secondary.main`) | `#A85D22` | `#E8A66A` | Gentle attention markers and waiting counts |
| Primary ink (`text.primary`) | `#0B2420` | `#ECF4F1` | Headings and body text |
| Muted ink (`text.secondary`) | `#4A615C` | `#9AB2AC` | Supporting prose and metadata |
| Divider / Border | `#DCE5E2` / `#C2D1CC` | `#213631` / `#324C46` | 1px hairlines and input outlines |
| Executive band (`--dss-executive-bg`) | `#082D28` | `#0C2521` | Practice-facing chapters and auth brand panel |
| Executive ink / muted | `#F1F7F5` / `#AECAC2` | `#F1F7F5` / `#AECAC2` | High-contrast copy over dark harbour pine |

## 3. Typography Discipline

The application loads at most two font families:

1. **Plus Jakarta Sans** (geometric sans display, weights 500 to 700) for editorial `h1` and `h2` display headings on public pages (`clamp(2.75rem, 1.75rem + 3.4vw, 4.5rem)` for `h1`, `clamp(1.75rem, 1.3rem + 1.5vw, 2.35rem)` for `h2`).
2. **Atkinson Hyperlegible Next** for all body prose (`1rem`), metadata (`0.875rem`), UI labels, buttons (`0.9375rem`), and the entire signed-in dashboard. Numeric times, slots, and table metrics use `font-variant-numeric: tabular-nums` instead of introducing a third monospace face.

Below the hero, public pages maintain a disciplined three-size rhythm (`h2`, `1rem` body and lists, `0.875rem` metadata), with `0.8125rem` (`13px`) reserved for dense dashboard table headers and captions. No text smaller than `13px` appears above the fold.

## 4. Layout and Shell Contracts

- **Seamless Homepage Hero**: `src/pages/Home/index.tsx` sets `pt: 0` on `/` so the hero bleeds cleanly to `y = 0` behind the fixed borderless header. All interior public routes retain `pt: { xs: '60px', md: '68px' }`.
- **Single-Line Public Header**: Transparent and borderless at `y = 0` on `/`, transitioning explicitly (`background-color`, `border-color`, `200ms cubic-bezier(0.22, 1, 0.36, 1)`) into a frosted porcelain surface (`alpha(paper, 0.92)` + `blur(12px)`) with a 1px hairline border once scrolled. Brand wordmark carries stronger optical weight than navigation items.
- **Patient-First Homepage**: Centered Plus Jakarta Sans headline, unified clinic search bar, and a wide interactive CarePreviewStage pairing sunlit clinic photography with interactive visit-type previews, followed by a three-step booking sequence, an asymmetric Dentabot care section, curated plain-English oral health guides, and a harbour-pine executive chapter for practices.
- **Interior Public Pages**: Directory, search, guide, quiz, and reading list routes open directly into live content without marketing hero banners. Decorative chip tags are replaced with plain typographic metadata, and filter walls use connected `Tabs` or `<Select>` controls.
- **Practice Pages and Dashboard**: `/for-clinics` opens with a full-width harbour-pine executive band over `ClinicSchedulePreview`, while signed-in dashboard views (`Sidebar`, `Header`, `OverviewPage`) stay 100% pure Atkinson Hyperlegible Next sans-serif for rapid clinical scanning.

## 5. Art-Directed Imagery

Three custom photographs saved under `public/images/redesign/` share sunlit Australian architectural light and pale stone / eucalyptus-pine materiality:

1. `/images/redesign/sanctuary-hero.png` (16:9): Coastal Australian dental lounge with calm negative space.
2. `/images/redesign/dentabot-care.png` (3:4 / 4:5 frame): Morning still life on honed stone with fresh glass of water and eucalyptus.
3. `/images/redesign/practice-desk.png` (16:9): Contemporary clinic reception in travertine and deep eucalyptus-pine timber.

## 6. Copy, Accessibility, and Motion Standards

- Australian English (`en-AU`) spelling and clear benefit-led headings.
- Sentence-case UI labels throughout; no pre-heading eyebrow kickers, decorative badges, or invented metrics.
- Explicit CSS transition property lists (`160ms` to `220ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), never `transition: all`.
- Global `@media (prefers-reduced-motion: reduce)` support across CSS and MUI baseline rules.
- Full preservation of all existing Vitest, SEO, prerender single-`<h1>`, and Playwright E2E test contracts.
