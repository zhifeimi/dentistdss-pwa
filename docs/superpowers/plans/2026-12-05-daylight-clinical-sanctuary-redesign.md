# DentistDSS "Daylight Clinical Sanctuary" Implementation Plan

Date: 2026-12-05
Repository: `dentistdss-pwa` (Deno 2.9.2+, frozen `deno.lock`, no `node_modules`)

## 1. Execution Model and Worker Boundaries

Work is split into four non-overlapping implementation slices followed by an independent read-only verification pass:

### Worker 1: `theme-shell` (Foundation, Shell, Docs, Art-Directed Imagery)
- **Owned files**:
  - `docs/superpowers/specs/2026-12-05-daylight-clinical-sanctuary-redesign.md`
  - `docs/superpowers/plans/2026-12-05-daylight-clinical-sanctuary-redesign.md`
  - `public/images/redesign/sanctuary-hero.png`, `dentabot-care.png`, `practice-desk.png`
  - `index.html`, `public/favicon.svg`, `public/manifest.webmanifest`
  - `src/styles/index.scss`, `src/context/theme/index.ts`, `src/components/shared/BrandMark.tsx`
  - `src/pages/Home/index.tsx`, `src/components/Home/Header/*`, `src/components/Footer/index.tsx`
  - `src/components/Home/Helper/FloatingChatButton.tsx`, `src/components/Home/Helper/ChatDialog.tsx`
- **Key contracts**: Export `--dss-*` CSS custom properties, Plus Jakarta Sans + Atkinson Hyperlegible Next scale, `Wordmark` `tone="inverse"` support, `pt: 0` on `/`, transparent-to-frosted header, preserved Footer and FloatingChatHelper selectors.

### Worker 2: `welcome-page` (Patient-First Homepage)
- **Owned files**:
  - `src/pages/Home/Welcome/index.tsx`
  - `src/pages/Home/Welcome/sections/HeroSection.tsx`, `HeroLedger.tsx` / `CarePreviewStage.tsx`
  - `src/pages/Home/Welcome/sections/HowItWorks.tsx`, `DentabotSection.tsx`, `ChatPreviewCard.tsx`
  - `src/pages/Home/Welcome/sections/GuidesPreviewSection.tsx`
  - `src/pages/Home/Welcome/sections/ForClinics.tsx`, `ClinicSchedulePreview.tsx`
- **Key contracts**: Single `<h1>` on `/`, wide interactive CarePreviewStage using `/images/redesign/sanctuary-hero.png`, Dentabot section using `/images/redesign/dentabot-care.png`, default export `ClinicSchedulePreview` with zero required props.

### Worker 3: `patient-pages` (Interior Patient Routes)
- **Owned files**:
  - `src/pages/Home/FindAClinic/index.tsx`, `src/components/FindAClinic/*`
  - `src/pages/Dentists/index.tsx`
  - `src/pages/Home/Learn/index.tsx`, `src/pages/Home/LearnArticle/index.tsx`
  - `src/pages/Home/Quiz/index.tsx`
  - `src/pages/Home/Book/index.tsx`, `src/components/Home/Book/BookCard/index.tsx`
  - `src/pages/NotFound/index.tsx`
- **Key contracts**: Direct-to-content workspace layouts, chip-free cards, `Tabs` / `<Select>` filters, emoji-free Australian English quiz questions, preserved FindAClinic, Dentists, and NotFound test selectors.

### Worker 4: `clinics-dashboard` (Practice Pages, Auth, Dashboard Shell, SEO/OG)
- **Owned files**:
  - `src/content/forClinics.ts`, `src/pages/ForClinics/index.tsx`, `Feature.tsx`, `shared.tsx`
  - `src/components/Home/AuthLayout/index.tsx`, `src/components/Home/AuthBrandPanel/index.tsx`
  - `src/pages/Home/Login/index.tsx`, `src/pages/Home/Signup/index.tsx`, `ClinicAdmin/index.tsx`, `ClinicStaff/index.tsx`
  - `src/pages/PendingApproval/index.tsx`
  - `src/components/Dashboard/Sidebar/index.tsx`, `src/components/Dashboard/Header/index.tsx`
  - `src/pages/DashboardPages/OverviewPage/index.tsx`
  - `src/seo/pages.ts`, `src/seo/ogCards.ts`, `tests/og/og-cards.spec.ts`, `public/og/*.png`
- **Key contracts**: Executive harbour-pine `/for-clinics` opening using `/images/redesign/practice-desk.png`, pure sans-serif dashboard, preserved auth/approval/legal-link tests, regenerated OG PNGs via `deno task og-images`.

## 2. Verification Gates

All commands run from `dentistdss-pwa/`:

1. **Per-worker checks**:
   - `theme-shell`: `deno task fmt:check`, `deno task typecheck`, Vitest on `Footer.test.tsx` and `FloatingChatHelper.test.tsx`, confirm all 3 PNGs in `public/images/redesign/`.
   - `welcome-page`: `deno task typecheck` and `deno task lint`.
   - `patient-pages`: `deno task typecheck`, Vitest on `Dentists.test.tsx` and `Seo.test.tsx`.
   - `clinics-dashboard`: `deno task og-images`, `deno task typecheck`, Vitest on `seo.test.ts`, `Seo.test.tsx`, `OverviewPage.test.tsx`, `SignupLegalLinks.test.tsx`.
2. **Final `verifier` CI and E2E gates**:
   - `deno task audit`
   - `deno task check`
   - `deno task test`
   - `deno task build` (including SSR prerender and single-`<h1>` verification)
   - `test ! -e node_modules`
   - Playwright E2E suite (`basic-dashboard`, `find-a-clinic`, `floating-chat-helper`, `approval-signup`, `return-after-login`, `privacy-policy`)
3. **Visual QA**:
   - Live preview inspection across desktop (`1440x900`) and mobile (`390x844`) viewports in light and dark modes, checking zero horizontal overflow, loaded Plus Jakarta Sans and Atkinson fonts, valid image dimensions, and crisp header/footer contrast.
