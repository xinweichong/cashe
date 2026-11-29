# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.5.1] - 2026-11-29

### Changed

- **A warmer landing page** — faint teal, tangerine and coral glows now sit behind the landing page in both light and dark. In light mode the page uses a softer ground, off-white cards and stronger contour lines, so it no longer reads as a blank white sheet. The phone in the tour still shows the app's own colours

## [3.5.0] - 2026-11-29

### Added

- **Estimated subscription totals** — a subscription with no matched charge yet counts at its next expected charge, so the Plan header reads "≈ $133.96/mo" in honey instead of "$0.00/mo"; Telegram's `/subscriptions` shows the same "≈"
- **Empty states that say what's next** — a new account sees "No purchases yet this month. Connect Gmail" instead of a flat daily chart, and Income vs. spending and Your usual week explain when they will appear. An empty Activity offers Connect Gmail and Add a purchase, or Clear filters when filters hide everything
- **Category icons in rows** — Activity, Home, Evidence and Merchants rows show each category's chosen icon, as a purchase's details already did

### Changed

- **Readable category colours in light mode** — category and status colours used as text (chart legends, health scores, budget figures, merchant avatars) are mixed toward the text colour and now read at 5:1 or better, up from as low as 1.7:1
- **Whole money figures** — stat tiles never cut off an amount; a narrow tile steps the figure down a size. Home's top row gives its figures more room on desktop
- **Category chips** — selected chips take the category colour and a dot, and unselected chips are neutral, so what's charted on Explore is clear at a glance. A purchase's category picker keeps every colour
- **Charts** — y-axes land on even steps ($0 / $30 / $60 / $90), spending bars are tangerine like every other spend figure, the category trend draws lines without a dot on every day, and the category donut shows the month's total and stacks its legend in narrow cards
- A month with no change reads "Same as Oct" rather than an increase of $0.00
- Plan's calendar opens on the month of the next charge when nothing is due this month, and an empty "Scheduled" amount is hidden
- Quieter details: no shouty uppercase labels, no blur behind dialogs, no emoji or sparkle icons in the interface, sentence-case labels, short dates everywhere ("25 Nov"), and plain words instead of arrows and dashes in sentences
- Review uses a switch for "Show handled Telegram entries"; the Health and Worth a look pages no longer repeat their title

### Fixed

- Explore's summary line no longer overlaps itself at the Larger text size
- A phone view switcher with only one view is hidden
- The transaction detail's "Where it came from" heading level, the command palette's missing focus ring, and section links on Home now have a full-size tap target

## [3.4.0] - 2026-10-15

### Added

- **A new landing page** — the first screen pairs "cash, caught." with raw purchase messages (a bank alert, a Wallet tap, a Telegram `/cash`) drifting over a contour map in the brand spectrum. One by one they are caught as a merchant, category and amount while the week's total rolls up to "All caught up"
- **A live phone tour** — See it work glides to a phone that plays Home, Activity, Plan and Explore. It is drawn from the app's own colours rather than screenshots, so it follows light and dark. On iPad and desktop the phone stays pinned while each stretch of scrolling moves to the next page, with pills to jump between them and cards beside it showing each page's key parts. On iPhone each page is a chapter with its cards in a swipeable row and a floating pill bar in the thumb band
- Landing sections on how purchases arrive (a Wallet tap and its bank email become one record), a total you can filter that says partial when a rate is missing, a three-step setup timeline, and privacy questions

### Changed

- The browser tab and link previews read "cashe · cash, caught."; the home-screen app name stays "cashe"

### Removed

- The landing page's screenshot tour and its capture script

## [3.3.1] - 2026-10-07

### Changed

- **Home on iPad and desktop** — a cockpit that fills the first screen: the month card with income, money left after spending and the change against last month, then the daily trend and category mix, then Needs a look, Coming up and the latest purchases
- **Activity on iPad and desktop** — until a purchase is chosen, the detail pane summarises this month: figures, spending by day, by category and top merchants
- **Plan on desktop** — two columns that fit one screen: the projection and upcoming charges on the left, savings, budgets, goals and subscriptions on the right. Charges are compact rows; their edit and dismiss actions open in the charge's detail
- **Explore on desktop** — the health card shares a row with the month's four figures, and an empty Worth a look is a single row
- **Activity on iPhone** — the title, actions, search and view switch stay fixed while only the purchases scroll
- Smoother landing page scrolling: an opaque header instead of a blur, only the current tour screen mounted, and the hero lines paused off screen

### Fixed

- Activity's view switch no longer wraps "Review 2" onto two lines when a scrollbar narrows the list
- A stray scrollbar no longer appears beside the category chips in a transaction's details
- The landing page's rotating capture sources no longer draw two words on top of each other mid-change

## [3.3.0] - 2026-10-07

### Changed

- **One screen per tab on iPhone** — below the `md` breakpoint, Home, Plan and Explore are one screen each: the spectrum card and a status line on top, one view in the middle, and the view switcher in the thumb band above the tab bar. Home shows Month (category mix and figures), Trend and Changed; Plan keeps the projection while Soon, Budgets, Goals and Subs switch beneath it; Explore opens on the health card with Time, Category, Merchant and Week charts in place. A tall view scrolls inside itself with a fade at its foot; the Larger text size scrolls the page instead. iPad and desktop are unchanged
- **Activity on iPhone** — search, filters and the All / Review / Income / Refunds switch sit in a frosted band above the tab bar, and category names take their colour
- **Colour on figures** — spend totals in tangerine, money in, money left and drops in teal, increases and overspend in coral, estimates in honey; individual purchases stay neutral
- Landing page tour screenshots show the new phone screens

### Fixed

- The landing page's moving lines ran at 15–30 fps on Retina screens; they now move on the GPU at full frame rate

## [3.2.0] - 2026-10-06

### Added

- **Landing page** — signed-out visitors at `/` now see a public landing page: a hero with moving lines and the capture sources, a product tour of Home, Activity, Plan and Explore beside a pinned phone (pinned above the captions on phones), privacy principles and a sign-in call to action. Sign In opens the login screen at `/login`; other signed-out links still show the login screen in place. Tour screenshots use an invented demo account (`scripts/showcase_server.py`)
- **Prerendered landing page** — the build renders the landing page to HTML, served to visitors without a session so it paints before the app loads (Lighthouse mobile performance 92, from 82)
- **Rolling totals** — the spending total on Home and the projection on Plan roll their digits to a new value when it changes

### Changed

- Animation runs on the `motion` package (formerly `framer-motion`), with its features loaded after first paint

### Fixed

- Signing in could occasionally bounce straight back to an empty login screen
- The daily subscription job failed for any subscription with a charge linked by hand, so it stopped scheduling that subscription's upcoming charges; migration 25 repairs affected rows
- "Last capture" on Home showed eight hours early in Singapore time
- Evidence opened from Explore now returns to the same Explore view, not Home

## [3.1.1] - 2026-10-03

### Added

- **Privacy policy and terms of service** — public pages at `/privacy` and `/terms` (reachable signed out, for the login screen and Google's OAuth consent screen), linked from the login screen and Settings → About

## [3.1.0] - 2026-10-01

A visual and interaction redesign of the web dashboard, following Apple's Human Interface Guidelines for structure and behaviour in cashe's own look ("Direction B"). No data, API or Telegram changes.

### Added

- **iOS/iPadOS/Mac navigation** — a floating frosted tab bar on phone; a collapsible, frosted inset sidebar on iPad and desktop (icon rail at `md`, ⌘⌥S to toggle), which now also holds Review and Settings; large titles that collapse into a frosted bar as you scroll
- **List and detail everywhere** — `ListDetail`: a detail is a pushed page on a phone (Back, browser Back, or an edge swipe in the home-screen app), a split view on iPad/desktop (Activity, Merchants, Admin) or an inspector column (Plan). The detail stays mounted across breakpoints, so rotating an iPad never discards an in-progress edit
- **Mac list conventions** — ↑/↓ moves through a list, ⌫ asks to delete the selected item, Esc closes the detail, ⌘F focuses search; rows are 36pt with a mouse and 44pt with touch
- **Task sheets** — Add, Filters, category/type changes, confirmations, and admin create/reset/delete open as sheets with medium and large heights; Back closes them, and an unsaved form asks before discarding
- **Row actions** — swipe a transaction right for Category or left for Delete (confirmed in the row), long-press or right-click for Open, Change category, Add to trip and Delete
- **Spectrum card** — one per screen at the top of Home (month spending against budget), Plan (the month's projection) and Explore (health score), replacing the glow hero cards
- **Explore on phone** — a summary list in the style of Apple Health: the health score, Worth a look, and Patterns rows with small previews, each opening its own page
- **Grouped lists** — `ListGroup`/`ListRow`, a segmented-control look for tabs and form choices, a pinned toolbar for detail actions, and filled 44pt text fields

### Changed

- Home, Activity, Plan, Explore, Evidence, Review, Settings, sign-in, set-password, onboarding and the admin panel rebuilt on the components above; every page now scrolls naturally (the fixed-height phone "lens" screens and viewport grids are gone)
- Type: Plus Jakarta Sans for titles, Inter for everything else, JetBrains Mono for money only — no mono eyebrow labels
- Home is "now" only: the month's spectrum card, Needs a look (only what actually does, or "All caught up") and This month, with one row each linking to Plan, Activity and Explore; the category, trend and change detail lives on Explore
- Settings and the subscription detail use grouped rows: password changes and category edits open sheets, sessions and connections use text actions, and a subscription's actions are labelled rows (Pause tracking, Mark as cancelled, Delete) instead of icons
- Plan shows savings once beside the projection, folds its estimate explanations into disclosures, and offers to add a subscription when the timeline is empty; Review folds each group's explanation into "About this"
- The Add sheet saves from its header, labels every field, opens a decimal keypad, and takes an optional SGD rate for foreign currencies; Review shows only groups with items, or All clear
- Plainer wording throughout: dates in words, correct singular/plural counts, and "Added to cashe" / "Where it came from" in place of capture jargon
- Activity's filters live in one Filters sheet at every size; Plan details open beside the page on iPad/desktop; Merchants is a list with profiles

### Removed

- `PhoneScreen`, `DrillSheet`, `SlideOver`, `useDrill`, `EdgeGrip`, `useDragDismiss`, `BulkActionBar`, and the `page-grid-*` / `area-*` / `grid-scroll-panel` layout utilities (no remaining callers)

### Fixed

- Amounts in zero-decimal currencies (JPY, KRW, VND) showed 100× too small in Activity (¥45 as ¥0.45), and Review flagged the correct records; also present in 3.0.0
- On the first days of a month the health score read "100 Excellent" and month comparisons flagged a jump against a single day; both now wait for a week of data
- Category initials were hard to read in light mode; trips and subscriptions used their own "S$" format instead of the shared one
- Screens disagreed: the health page graded a month the card called too early, Plan showed savings Home hid, and one record needing review was counted twice; income needing a category was called a purchase
- Phone details could leave their Delete row under the tab bar; small buttons were under 44pt on touch screens; pressing Esc straight after opening a detail on desktop could be missed
- Budget, goal and category rows could stay invisible behind a stalled stagger animation; rows now render at rest
- Opening a dialog from a context-menu item no longer fights the menu for focus
- Set-password and admin form labels are tied to their fields; onboarding checkboxes use teal rather than the foreground-coloured accent token
- The desktop sidebar wordmark no longer shows in the icon rail

## [3.0.0] - 2026-09-27

The next-level rewrite. Every financial number in the app is now computed from one canonical, integer-minor-unit money representation and one shared spending-facts engine — reused identically by the web dashboard, the Telegram bot, CSV export, and scheduled reports, closing a long tail of currency-conversion and double-counting bugs. Capture is now durable and replay-safe end to end. The dashboard's classic/new-experience toggle is gone — Home, Activity, Plan, and Explore are the only navigation. Optional Gemini-backed AI intelligence gained a fail-closed policy gate and now writes period narratives, not just anomaly one-liners.

This is a breaking/major release: the classic Overview/Analytics pages are archived, several legacy `/api/analytics/*` and `/api/overview/*` endpoints were removed with no replacement (unused by the current frontend), and money is no longer read from raw `amount * exchange_rate`.

### Added

- **Canonical money (R02)** — `src/money.py` / `src/canonical_money.py`: integer minor-unit arithmetic with explicit Decimal rounding; `reporting_minor_units` computed and backfilled for every existing transaction; `ExchangeRateService.get_rate` returns a `RateResult` with explicit `resolved` / `indicative` / `unresolved` status instead of a bare float, so a legacy `1.0` rate can never again be silently counted as a real conversion
- **Shared spending-facts engine** — `src/spending_facts.py` computes day/week/month totals, comparisons, and evidence once, with one classification/rounding/timezone contract; backs the web dashboard, `/today` `/yesterday` `/week` `/month` `/balance`, the morning digest, and scheduled Telegram reports
- **Refunds and transfers as first-class types** — a refund nets against spending in its own period across every money-aggregating surface (budgets, goals, trips, health score, analytics — not just Home); transfers are excluded everywhere; explicit refund→purchase linking with evidence and currency-mismatch warnings
- **Capture-trust foundation** — durable `source_events` for every intake channel (web, Gmail, Apple Wallet, Telegram `/add`/`/cash`/`/income`, confirmed NL drafts); idempotent replay via `Idempotency-Key` (web) and per-channel private keys (Telegram); revision-numbered transactions with safe undo and 409-on-stale-revision; cross-source reconciliation now requires explicit minute/second precision on both sides — date-only or unknown-precision observations never silently merge
- **Review & merchant maintenance** — all-history review summary (unresolved money, missing merchant/category, undated records) surfaced on Home and Activity; refund-match auto-proposals; merchant display aliases with a category-rule-impact preview and bulk backfill; duplicate-transaction detection with merge/undo
- **Single navigation experience** — Home `/`, Activity `/activity`, Plan `/plan` (+ `/plan/manage` for budgets/goals/subscriptions/trips), Explore `/explore`; Settings and capture Review moved behind the profile menu; every legacy bare URL (`/transactions`, `/analytics`, `/merchants`, `/finance`, `/overview`) redirects to its new-experience equivalent with suffix/query/hash preserved
- **Explore rebuilt around five direct questions** — what drove the spending change, which recurring costs changed, what a normal week looks like, top merchants by category, and trip impact on the month — each with an evidence drill-down
- **Home driver explanations** — deterministic merchant/category contribution, frequency-vs-size change detection, one-off flags, and trip attribution behind each spending change; an overall spending-target line
- **Subscriptions & Plan (R11–R13)** — charge-level date/amount provenance distinguishing a confirmed schedule from a confirmed bill amount; full-horizon generation of every eligible pending cycle with stable per-period identity (corrections/dismissals never regenerate or duplicate); overdue review, price-change and annualized-impact comparisons, annual-renewal surfacing; a weekday-median forecast engine (`src/forecast.py`) with historical scenario bands, replacing the old straight-line projection; an overall spending target, dated goal-progress contribution rate, and baseline-exclusion flags (trip/one-off/date-range — API only, no dedicated UI yet)
- **Telegram durability** — replayable recurring-suggestion acceptance keyed to exact message identity; durable full-merchant suggestion records usable even without a linked Telegram account, surfaced in the web Review page too
- **AI period narratives** — daily/weekly/monthly narrative generation (`LLMService.generate_period_insight`) cached in `app_settings` and shown in the morning digest, `/yesterday`, `/week`, and `/month` when generated fresh that morning; the Gemini layer now requires an explicit `gemini_policy_confirmed` config flag in addition to an API key (fail-closed, not just key-presence)
- **Telegram voice pass** — command/notification copy rewritten against the cashe voice guide (docs/design-language.md §8); decorative emoji formally adopted as a documented Telegram-only exception, since the bot has no colour or iconography to lean on otherwise
- **Typed v2 API + generated TypeScript contracts** — transactions, budgets, goals, trips, merchants, analytics, and subscription endpoints migrated to a typed `/api/v2/*` surface with contracts generated from the OpenAPI schema and gated on drift in CI
- **Production operational hardening** — `job_runs` health tracking, `GET /admin/api/health`, a systemd backup timer with a live encrypted-snapshot restore-and-audit drill against production (which found and fixed two real bugs — orphaned `goal_contributions` rows and a `delete_transaction` foreign-key gap — then enabled `PRAGMA foreign_keys = ON`), and a healthchecks.io dead-man's-switch heartbeat
- **UI component consolidation** — a full audit ("U01–U20") found and resolved duplicate button/card/field/switch implementations between the old and new dashboards; several new shared owners (`Switch`, category/colour pickers, `SegmentedChoice`, `ChoiceChip`, `StatusDot`, `ProgressBar`) approved and registered in the design-language component registry
- **Phone/mobile layout pass** — one-screen phone layouts for Activity, Plan, and Explore with a slide-in drill system, scaling text, and safe-area-correct status bar/home-indicator handling

### Changed

- **Activity** — migrated to typed v2 transactions with day-grouping and shared-fact daily totals (immune to pagination-boundary double-counting); full search across merchant/alias/description/category/amount; URL-encoded shareable filters (type, trip, review-state); scroll-anchor restoration across remounts; bulk select/categorize/reclassify/undo; two-tap category picker on the detail view
- **Quick entry** — redesigned amount/merchant-first with progressive disclosure for the remaining fields
- Every financial reader (Overview, Analytics, Telegram summaries, CSV export, scheduled reports) now reads canonical money instead of recomputing `amount * exchange_rate`; several real conversion bugs found and fixed along the way

### Removed

- **Classic Overview/Analytics dashboard** — archived at `archive/legacy-overview-2026-09-26/`, no longer reachable except via redirect; the classic/new-experience toggle (`settings.home_briefing_enabled` branching) removed from the frontend
- `.btn-action` CSS class — fully migrated to the shared `Button` component
- Unused legacy endpoints with no frontend caller: `/api/analytics/{comparison,merchants,velocity,alerts}`, `/api/analytics/yoy`, `/api/income-vs-expense`, `/api/v2/overview/*`

### Deferred (scoped, explicitly not shipped this release)

- CSV bank-statement import (blocked on sanitized sample statements)
- Category splits (a single transaction across multiple categories)
- Local/offline receipt OCR drafts
- Offline/PWA support and Web Push notification preferences
- A local, non-cloud alternative to the optional Gemini AI path
- Native mobile app (always scoped as a separate future decision, not a gap)

### Tests

- 1677 tests passing (1454 backend + 223 frontend), up from 591 in v2.1.0
- Cross-surface money-parity regression suite (`test_r04_exit_check_parity.py`) verifying Home/Explore/Telegram/CSV export agree on every total

## [2.1.0] - 2026-06-26

### Added

- **LLM Intelligence** — optional Gemini Flash integration (`gemini_api_key` in `config.yaml`); `LLMService` wraps the Gemini API for three tasks: anomaly explanations, natural-language Telegram parsing, and weekly/monthly insight generation; the service is `None` when the key is absent — all callers guard before use
- **Subscriptions system** — `subscriptions` and `upcoming_transactions` tables; `SubscriptionMatcher` daily job (6 AM) generates upcoming charges for each active subscription, auto-matches incoming transactions against pending upcoming entries, and flags subscriptions as `possibly_cancelled` when charges are overdue by more than 1.5× their interval; full CRUD API at `/api/subscriptions/*`; `subscriptions_enabled` feature toggle in Settings
- **LLM anomaly explanations** — Analytics page unusual-spend alerts now carry a one-line AI explanation of why each transaction was flagged, generated by `LLMService.explain_anomaly()` when `gemini_api_key` is configured
- **LLM Telegram parsing** — natural-language transaction entry via bot (e.g. "spent 12 at toast box") parsed by `LLMService.parse_telegram_message()` into structured fields; falls back silently to the regex parser when LLM is absent or returns low confidence
- **LLM weekly/monthly insights** — AI-generated spending narrative appended to Sunday weekly and monthly-1st Telegram digests; insights cached in `app_settings` (`llm_weekly_insight_content`, `llm_monthly_insight_content`) and exposed via `GET /api/analytics/insight/weekly` and `/monthly`; daily digest insight at `GET /api/analytics/insight`

### Fixed

- Weekly/monthly Telegram summary crash — `_weekly_summary` and `_monthly_summary` called non-existent `storage.get_total_spent()`; rewritten to use `bot.format_weekly_summary` / `format_monthly_summary`

### Tests

- 591 tests passing (up from 528 in v2.0.0)
- New test files: `test_subscriptions.py`, `test_llm_service.py`

## [2.0.0] - 2026-05-12

### Design Language v2 — "cash, caught."

**Brand:**
- New wordmark: `ca$he` (lowercase, with warm-gradient `$` glyph)
- New brand-mark meaning: cashe = cash + cache
- New brand hook: "cash, caught."
- Retired the teal-square check-sparkline logo

**Color:**
- New 5-anchor spectrum: teal (#00D4AA) → mint → honey → tangerine → coral
- Yellow `#FFD60A` retired; "notable" alerts now use tangerine
- 20-color category palette replaced with 10-color spectrum-derived palette
- Existing custom category colors auto-snap to nearest spectrum match on first load

**Typography:**
- Display: Plus Jakarta Sans (700, 800)
- Body: Inter (kept)
- Mono: JetBrains Mono (new)
- Modular scale 1.250

**Components:**
- New `<HeroCard>` and `<HighlightCard>` wrappers
- New `<Button variant="hero">` with gradient sweep
- New `<Badge tone={...}>` spectrum API
- Ghost-button bug fixed (no more teal bleed on hover)

**Voice:**
- Matter-of-fact, slightly knowing. No cheerleader, no emoji in microcopy.

See `docs/design-language.md` for the full reference.

## [1.0.0] - 2026-04-25

### Added

- **Budget system** — `budgets` table with CRUD, per-category spend-progress calculation, and `budgets_enabled` feature toggle; Finance tab in the dashboard with a dedicated budgets section and an Overview budget summary card; Telegram alerts at 80% and 100% threshold crossings
- **Financial goals** — `goals` and `goal_contributions` tables; goal CRUD with target amount, target date, and status; manual contributions with `contributed_date` and full edit/delete history; monthly savings auto-contribute scheduler with Telegram completion notification; progress rings and savings overview in the Finance tab; goals summary card on Overview; `goals_enabled` feature toggle
- **Financial Health Score** — composite score computed from savings rate, spending trends, and needs/wants/neutral category classification; `get_health_score()` storage method; `GET /api/health-score` endpoint; compact score card on Overview; full breakdown panel on Analytics; category type editor (needs / wants / neutral) in Settings; `categories.type` column
- **Trips** — `trips` and `trip_transactions` tables; trip CRUD with activate/deactivate, end-date, and daily elapsed tracking; transactions auto-assigned to the active trip across all ingestion paths (Gmail, Apple Wallet, Telegram, web); `trips_enabled` feature toggle; `/trip` Telegram command shows active trip summary with spend breakdown; trip context injected into transaction notifications; `TripsPage` with `TripRow` list, bidirectional toggle, pagination, and end-date field; `ActiveTripCard` on Overview left panel; trip membership shown in `TransactionDetail`
- **Merchant Intelligence** — `merchant_tags` table; merchant storage methods for list, profile, tags, notes, and monthly trend; merchant intelligence API (`/api/merchant-intelligence/*`); `MerchantsPage` with split-panel profile view, transaction history, and sparkline chart; merchant link in `TransactionRow`; merchant tags: subscription, online, foreign, essential, recurring
- **Transaction Detail panel** — `TransactionDetail` side panel with URL-synced routing (`/transactions/:transactionId`); persistent action bar (edit/delete) pinned above the scrollable body; `MerchantProfile` panel with full transaction history and navigation links; clicking an active merchant row toggles the panel closed
- **Timestamp completeness** — time extracted from DBS PayLah! `Date & Time` field and UOB emails; `datetime-local` input in the web transaction form; transaction time displayed in the UI and Telegram notifications; bare `YYYY-MM-DD` dates normalised to `T00:00:00`; `/add`, `/cash`, and `/income` accept `YYYY-MM-DD HH:MM` format
- **Frontend design system** — centralised `chartTheme.ts` (tooltip, axis, cursor, legend, colour constants); three-tier card system (`Card`, `PageCard`/`ChartCard`/`StatCard` in `cards.tsx`); CSS utility classes: `.input-field`, `.btn-action`, `.select-field`, `.grid-scroll-panel`, `.area-*`, `.page-grid-*`
- **Viewport-native grid layout** — all four dashboard pages use viewport-filling CSS Grid on `md+` screens with no page-level scroll; per-page `.page-grid-*` templates defined in `index.css`; Persistent Chrome Rule enforced — action bars pinned outside scroll areas in `TransactionDetail` and `MerchantProfile`; `.grid-scroll-panel` utility (`overflow-y: auto; min-height: 0`) applied to all scrollable grid children; paginated transaction list on Overview (page size 20)
- **Cashe rebrand** — app renamed to Cashe with abstract SVG mark logo; redesigned login screen with branding and slogan; full favicon and PWA icon coverage for all platforms (16×16 to 512×512, maskable, apple-touch-icon)
- **framer-motion animations** — spring SVG rings and progress bars in the Health Score card; count-up stats with spring easing; staggered list entry in `TransactionList`; spring slide-in for detail panels; page transitions; BottomTabs drawer spring; hover-lift on interactive cards; `LoginScreen` entrance animation; `ColorPicker` spring
- **Phase 1 enhancements** — `/delete` and `/edit` conversation handlers in the Telegram bot; CSV export endpoint (`GET /api/transactions/export`) and Export CSV button on the Transactions page; date range filter with quick-select chips (Today, This week, This month, Last 30 days, Last 3 months, This year) on the Transactions page; configurable alert thresholds stored in `app_settings` with a Settings page UI; `app_settings` table with `get_setting`/`set_setting` storage methods; income vs expenses 6-month bar chart on Overview; biweekly recurring transaction detection (13–17 day intervals)
- **Income vs expense chart** — `IncomeExpenseBar` component on the Analytics page showing a 6-month paired bar chart with income/expense colour coding

### Changed

- **UOB parsers consolidated** — `uob_paynow.py` and `uob_card.py` merged into a single `src/parsers/uob.py` (`UobParser`) with 5 email patterns and a `can_parse` collision bug fixed
- **Overview layout** — removed `ResizeObserver` and nested flex/overflow chains; replaced with clean CSS grid; `StatCard` font size scales dynamically; transaction panel fills grid height with dynamic pagination
- **Transaction list** — `TransactionRow` simplified to remove inline edit, source/FX badges, and merchant click; all editing moved to the `TransactionDetail` panel
- **Income in Telegram summaries** — income transactions marked distinctly in all summary views (`/today`, `/week`, `/month`); UOB income transactions trigger a "Received" notification
- **Railway URL auto-config** — dashboard URL auto-derived from `RAILWAY_PUBLIC_DOMAIN` env var; `/dashboard` command and help text updated automatically
- **Merchant tags** — replaced with a curated set: subscription, online, foreign, essential, recurring
- **Daily digest timing** — corrected to 8 am SGT via explicit APScheduler timezone configuration
- **Finance tab navigation** — locked state in Sidebar and mobile More drawer redirects to Settings `#feature-toggles` with smooth scroll when budgets/goals are disabled

### Fixed

- Segmented toggle styling applied consistently to transaction type selector
- 7 narrow/mobile viewport bugs (sidebar icon rail at `md`, card header flex constraints, `StatCard` font size, category legend truncation, and more)
- Toggle thumb positioning in `TripCard` matching the `SettingsPage` pattern
- Trip transaction rows: symmetric side padding and full card width
- MarkdownV2 reserved character escaping in `/trip` output
- `auto_assign_to_active_trip` wrapped as best-effort in the webhook path so a trip error never loses a transaction
- `daysElapsed` in `ActiveTripCard` uses local date arithmetic
- Donut container uses explicit `h-[220px]` for reliable centre text alignment on mobile
- `deactivate_trip` API returns 404 on unknown trip ID
- `uob_transfer` added to Telegram `SOURCE_LABELS`
- `MerchantProfile` header pinned outside scroll area (Persistent Chrome Rule)
- `IncomeExpenseBar` colours aligned to design tokens (`#30D158` income, `#FF453A` expense)
- Timezone-aware date queries using `local_now()` throughout — fixes wrong-day results for SGT users on Railway (UTC)
- Gmail poller skips insert when a cross-source duplicate already exists (Apple Wallet arrives before email)
- Safe area insets for bottom navigation on devices with curved corners

### Tests

- 416 tests passing (up from 206 in v0.3.0)
- New test files: `test_health_score.py`, `test_trips.py`, `test_budgets.py`, `test_goals.py`, `test_merchants.py`

## [0.3.0] - 2026-04-23

### Added

- **React SPA dashboard** — Complete rewrite with Vite, Tailwind CSS, and shadcn/ui components; responsive layout shell with app routing, auth hook, and login screen; API client layer; FastAPI serves SPA with catch-all routing
- **Dashboard: Overview page** — Period selector (Day/Week/Month), donut and trend charts, insights panel, and recent transactions
- **Dashboard: Transactions page** — Filterable/sortable transaction list with infinite scroll, inline edit, and transaction form supporting expense/income/cash entry and multi-currency
- **Dashboard: Analytics page** — Comparison charts, spending velocity ring, merchant table, and unusual-spend alerts with explanatory labels
- **Dashboard: Settings page** — Category CRUD with keyword editor and color/icon picker, merchant override management
- **Transaction CRUD from dashboard** — `POST`, `PATCH`, and `DELETE` `/api/transactions` endpoints; inline edit form includes card/source field; transaction cards show SGD equivalent and exchange rate editing
- **Analytics engine** — Spending velocity, anomaly/unusual-spend detection, new merchant alerts, period-over-period trend comparison, merchant analysis, and cached summary report generation
- **Analytics API endpoints** — `/api/analytics/*` routes backing comparison charts, velocity, and merchant table
- **Telegram: new commands** — `/compare`, `/merchants_report`, `/velocity`, `/summary`, `/menu`, `/dashboard`
- **Telegram: inline keyboards** — Post-command action buttons and `/menu` command; button grid layout for category selection
- **Telegram: daily morning digest** — Yesterday's summary plus anomaly/new-merchant alerts; scheduled weekly and monthly summary report delivery
- **Telegram: transaction notifications** — Instant notification with inline categorization option on every new ingested transaction
- **Telegram: command menu** — Registered via `setMyCommands`; `/help` updated with full command reference
- **Category icons and color system** — Per-category icon pills, unique color picker in settings, consolidated palette, category row tinting in transaction list
- **Source/card badges** — Friendly source labels and card name badges on transaction rows in dashboard and Telegram messages
- **Apple Wallet card name tracking** — Card name stored alongside multi-currency amount and surfaced in dashboard transaction cards
- **UOB card parser** — New `src/parsers/uob_card.py` with transit transaction support
- **Multi-stage Docker build** — Node.js excluded from runtime image; `.dockerignore` added to exclude `node_modules` and secrets; pytest deps moved to `requirements-dev.txt`

### Changed

- **Deduplication** — Replaced time-window cross-source dedup with `source_id`-based dedup for correctness; merchant overrides hot-reloaded from DB on every transaction
- **Exchange rate direction** — Fixed inversion bug causing incorrect SGD conversion
- **Telegram formatting** — Markdown escaping applied to all summary, alert, and confirmation messages; richer `/insights`, `/subscriptions`, and `/balance` output with structured sections
- **Settings page design** — Redesigned to match dark fintech theme; improved mobile responsiveness across dashboard and settings
- **Dashboard accent colour** — Changed to teal `#00D4AA` to avoid visual clash with the Food category colour
- **`match_source` propagation** — Threaded through the full notification pipeline so categorization context is available in Telegram notifications

### Removed

- **Vanilla JS dashboard** — Old Chart.js-based frontend replaced entirely by the React SPA; all legacy dashboard templates and static assets removed

### Fixed

- Inline keyboard callbacks failing on frozen `Update` objects (python-telegram-bot v21+) — now use `SimpleNamespace`
- Telegram menu button not registered on startup — `post_init` called correctly in `_run_bot`
- Category trend chart lines not rendering in Recharts — gap-fill missing data points so all series are continuous
- Missing CSS variables for `--popover` and `--accent-foreground` causing broken select/popover styling
- `401` responses not redirecting to login when session expires — global interceptor added to API client
- Dashboard category chart rendering and transaction period filtering returning wrong results
- Timezone bug, `CategoryDonut` empty state, `TrendLine` duplicate gradient IDs
- Gmail poller crashing on OAuth scope errors; DBS email date parsing failure
- Month-end date overflow in recurring transaction `estimate_next_date`
- `change_percent` being `None` crashing `/compare` Telegram command
- `check_new_merchants` returning duplicates; spending velocity pace semantics corrected
- `googleapiclient` file-cache warning suppressed via `cache_discovery=False`

### Performance

- Expression indexes added on `transaction_date`, `category`, `type`, and `merchant` columns
- Vite vendor chunk splitting (`vendor`, `vendor-ui`) for improved browser caching of third-party bundles

### Tests

- 206 tests passing (up from 127 in v0.2.0)

## [0.2.0] - 2026-04-20

### Added

- **DBS PayLah! email parsing fix** — Updated regex to match real email format (`Amount: SGD8.20`, `To: MERCHANT`, `Transaction Ref`), with HTML body extraction fallback when emails lack `text/plain` MIME parts
- **Cross-source deduplication** — Same transaction reported by both Gmail and Apple Wallet is now counted once (matched by merchant + amount within 10-minute window)
- **Category management** — Full CRUD for categories via web settings page at `/settings` with keyword editor, merchant override cleanup, and category delete with transaction reassignment
- **Merchant override learning** — When a transaction is recategorized via `/recategorize`, the merchant → category mapping is learned and applied to future transactions from the same merchant. Overrides take priority over keyword matching
- **Categorizer match source tracking** — `categorize()` now returns `(category, match_source)` tuple where match_source is `"learned"`, `"keyword:<kw>"`, or `"default"`
- **Cash tracking** — `/cash <amount> <merchant> [category]` command for quick offline transaction entry
- **Multi-currency support** — Tag foreign currency expenses (e.g. `/add 500 THB street food`), auto-converted to SGD using cached exchange rates with fallback rates for offline use
- **Income tracking** — `type` column on transactions (`expense` / `income`), `/income` command to record income, `/balance` command showing earned/spent/net
- **Spending insights** — `/insights` Telegram command showing top merchants and average daily spend; `/api/insights`, `/api/trend`, `/api/merchants` API endpoints for dashboard
- **Recurring transaction detection** — Automatically detects subscriptions and regular payments (monthly/weekly) based on consistent amounts and intervals; `/subscriptions` Telegram command; `/api/recurring` API endpoint
- **Telegram guided UX** — Catch-all handler for unknown commands and plain text, contextual error messages with usage hints and examples, enhanced `/help` with structured command reference, redirects removed commands to web dashboard
- **Dashboard redesign** — Complete frontend rewrite with dark fintech theme (Sora + DM Sans fonts, custom color system), period selector (Day/Week/Month), donut and trend charts, insights panel, filterable/sortable transaction list with infinite scroll, PWA meta tags for iOS home screen
- **Railway deployment** — Dockerfile, environment variable configuration fallback (no `config.yaml` needed), Gmail credential decoding from base64 env vars, persistent volume support, updated setup guide
- **Income vs expense API** — `GET /api/balance` and `GET /api/income-vs-expense` endpoints for net position and monthly comparison

### Changed

- **Gmail poller dedup bug fix** — `is_duplicate()` now uses the parser's `source` (e.g. `"dbs_paylah"`) instead of hardcoded `"gmail"`, fixing a bug where previously-seen emails were re-processed every poll cycle
- **Gmail poller parse failure logging** — Logs full email body at WARNING level when DBS parser returns None, aiding regex tuning
- **Spending summary excludes income** — `get_spending_summary()` now filters to `type = 'expense'` only; income tracked separately via `get_income_summary()`
- **Commit style** — Merge commits required (`--no-ff`) for feature → develop merges

### Tests

- 127 tests passing (up from 66 in v0.1.0)
- New test files: `tests/test_gmail_poller.py`, `tests/test_exchange.py`, `tests/test_recurring.py`
- New test classes: `TestCrossSourceDedup`, `TestWebhookDedup`, `TestCategoryCRUD`, `TestMerchantOverrides`, `TestCategorizerOverrides`, `TestIncomeTracking`, `TestInsights`, `TestEnvConfig`

## [0.1.0] - 2026-04-17

### Added

- SQLite storage layer with CRUD operations and spending queries
- Configuration loader with YAML file + environment variable overrides
- Parser engine with DBS PayLah!, UOB PayNow, and Apple Wallet parsers
- Keyword-based auto-categorization engine
- Gmail polling pipeline with per-bank parser dispatch and OAuth flow
- Apple Wallet webhook receiver with 5-minute deduplication window
- Telegram bot with `/today`, `/week`, `/month`, `/add`, `/help` commands
- Web dashboard with Chart.js visualizations and bcrypt-gated auth
- Main entry point integrating all services with background threads
- Comprehensive `.gitignore` blocking all sensitive files (config, tokens, DBs)
- `README.md` with installation guide and iOS Shortcut setup instructions
- `AGENTS.md` for AI agent context
- `config.example.yaml` template with placeholder values
- 66 passing tests across all modules
