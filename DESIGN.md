---
name: Exam Vault
version: 4.1.0
specification: Design, academic content, engineering and release contract
repository: https://github.com/DebarshiGuin/examvault
production: https://examvault.letmecook.workers.dev/
---

# Exam Vault — DESIGN.md

**Baseline: v4.1.0 | 18 December 2026**

This specification governs all future changes to Exam Vault. It supersedes older SEM/7 and v3.x design specifications. The v4.1.0 repository build, based on the supplied v4.0.3 repository archive, is the implementation reference; this document describes its contracts and the acceptance requirements for later releases. It is not a request to redesign the site from scratch.

## 1. Product and non-negotiable rules

Exam Vault is a static, responsive, exam-oriented academic reference for MAKAUT Electronics and Communication Engineering students in semesters V and VII. Its primary purpose is studying, not marketing. Prioritize readable answers, accurate mathematics, fast navigation and reliable personal study tracking.

- Start from the latest complete release or the current verified repository commit, not an old prototype or a standalone subject page.
- Implement only requested changes and verified fixes. Preserve all unrelated functionality, appearance, content, question IDs and saved data. Do not trade content quality for smaller files or a cleaner screenshot.
- Keep one coherent shared design system. Fix the underlying component or layout rather than adding layers of contradictory per-page overrides. No gratuitous redesigns, animated gradients, giant hero blocks, decorative pills, shadows, stock imagery, excessive cards or marketing language.
- Do not introduce frameworks, remote fonts, analytics, accounts, databases, CDN math libraries or other dependencies without explicit approval and a demonstrated need. Native HTML, CSS, JavaScript, MathML and SVG are the baseline.
- All seven subject pages must share identical shell, reading components and interactions. Preserve all three appearance modes and nine palettes.
- No fabricated claims about academic completeness, exam certainty, marks, year/frequency or test results. Record verified corrections and intentional content removals; report untested environments honestly.

## 2. Repository and runtime architecture

```text
examvault/
├── assets/
│   ├── catalog.json
│   ├── dashboard.js
│   ├── favicon.svg
│   ├── question-bank.js
│   ├── study-plan.js
│   ├── study-store.js
│   ├── styles.css
│   ├── syllabus.js
│   └── theme.js
├── index.html
├── syllabus.html
├── study-plan.html
├── adaptive-signal-processing.html
├── satellite-communication.html
├── embedded-system.html
├── entrepreneurship.html
├── principles-of-management.html
├── digital-signal-processing.html
├── nano-electronics.html
├── .assetsignore
├── README.md
├── DESIGN.md
└── wrangler.jsonc
```

The runtime consists of ten HTML pages and nine shared assets (19 files). The four root configuration/documentation files shown are repository-only. The v4.1.0 GitHub release ZIP contains the flat runtime tree plus these four repository-only files (23 files). Use relative URLs, including `./assets/`, so deployment and local HTTP previews work. Do not flatten or rename the assets directory. Do not expose raw PDFs, notes, scripts, backups, test screenshots or secrets in production.

| File | Responsibility |
|---|---|
| `styles.css` | Theme tokens, shared layout, controls, academic rendering, responsive and print styles |
| `theme.js` | Appearance & Data popover, persistence, backup import/export, recovery UI, print lifecycle |
| `study-store.js` | Validated storage, migrations, state updates, counts, dashboard initialization, recovery |
| `question-bank.js` | Search, filters, question state UI, notes, links, diagram viewer, keyboard navigation |
| `dashboard.js` | Exam-date dialog, dashboard synchronization, catalog fallback/retry |
| `study-plan.js` | Dated schedule navigation, independent checklist persistence and task progress |
| `syllabus.js` | Semester/subject anchor navigation and opening target accordion |
| `catalog.json` | Subject IDs, metadata, publication status, exact question IDs/counts |
| `favicon.svg` | Existing cube-style identity; keep header/logo consistent |

Version shared stylesheet/script references and catalog fetch URLs consistently (v4.1.0 uses `?v=4.1.0`). Update all HTML entry points together on release. Small inline bootstrap scripts are intentional; do not defer them blindly or duplicate entire application logic. No remote fetch of whole question-bank HTML for counts. Use embedded dashboard catalog and validated fallback.

## 3. Academic inventory and preservation baseline

| Semester | Subject | ID | Course code | Theory | Derivations | Numericals | Other | Total |
|---|---|---|---|---:|---:|---:|---:|---|---:|
| VII | Adaptive Signal Processing | `asp` | PE-EC702A | 27 | 7 | 14 | — | 48 |
| VII | Satellite Communication | `sat` | PE-EC701B | 25 | 7 | 15 | — | 47 |
| VII | Embedded System | `emb` | PE-EC703A | 20 | 0 | 3 | 4 programming | 27 |
| VII | Entrepreneurship | `ent` | OE-EC704C | 19 | 0 | 4 | — | 23 |
| VII | Principles of Management | `pom` | HS-HU701 | 26 | 0 | 5 | — | 31 |
| V | Digital Signal Processing | `dsp` | EC504 | 9 | 4 | 9 | 2 realizations | 24 |
| V | Nano Electronics | `nano` | PE-EC505A | 11 | 5 | 8 | — | 24 |
| | **Total** | | | **137** | **23** | **58** | **6** | **224** |

All seven are published (`ready`). Preserve the semester order and exact course codes. Use Semester V rather than “backlog” in the UI. Each group is one tracked unit regardless of marks/subparts.

Verified inventory of the v4.0.3 runtime:

| Subject ID | MathML elements | Technical figures | Answer tables | Code blocks | Keyword highlights |
|---|---:|---:|---:|---:|---:|
| asp | 872 | 50 | 39 | 0 | 177 |
| sat | 219 | 62 | 23 | 0 | 129 |
| emb | 64 | 71 | 64 | 17 | 96 |
| ent | 126 | 16 | 56 | 0 | 84 |
| pom | 84 | 32 | 53 | 0 | 126 |
| dsp | 1150 | 45 | 23 | 0 | 87 |
| nano | 102 | 25 | 7 | 0 | 65 |
| **Total** | **2617** | **301** | **265** | **17** | **764** |

The seven extracted syllabuses are also protected. Preserve Satellite Communication supplementary rapid recall and answer-local study aids where present. Nano Electronics rapid recall, accompanying coverage map and source list were intentionally removed in 4.0.0; do not restore them. Standalone scope/source sections were removed across the site. Keep question-specific PYQ references and genuine marks. Counts alone are not proof of preservation; compare underlying content and structure.

## 4. Content-only authoring instructions

When generating or revising a subject question bank, use the finalized question set, official applicable syllabus, supplied PYQs and organizer as the sources of truth. Exclude out-of-syllabus material when constructing a new set. Prioritize high-yield questions based on verified evidence; consolidate short questions into complete long-answer groups only during question-set preparation, not after the final set is approved. Do not promise a question will definitely appear.

- Produce MAKAUT examination-oriented, paragraph-based explanations with sufficient depth for the assigned marks. Explain definitions, principles, working, significance, limitations, applications and comparisons where relevant. A 15-mark answer must not be reduced to a thin bullet summary; use appropriate subheadings, paragraphs, examples, equations, diagrams and tables. Match the finalized answer length and quality, not an arbitrary word count.
- Keep every approved question, subpart, solution and answer. Do not shorten, merge, paraphrase or replace existing correct answers during design work. Correct only verified academic errors, explicitly recording what changed. Never invent PYQ years, exact marks or frequencies. Distinguish a study target/combined question from actual exam marks.
- Derivations: define variables and assumptions, present the governing equation and justified steps, and clearly identify the final expression. Preserve mathematical signs, domains, units, indices, factors and boundary conditions. Do not skip necessary steps merely to save space.
- Numericals: state given data and what is required, choose the relevant relation, show substitution, intermediate calculations and final result with units and sensible precision. Check arithmetic and dimensional consistency. Use diagrams for realizations and programming explanations when useful.
- Code: retain comments, indentation and complete examples using `<pre><code>`. Escape HTML correctly. Do not claim compilation or hardware testing unless performed.
- Output semantic content only, no standalone CSS, scripts, page header, nav, duplicate theme controls, progress widgets or note/bookmark buttons. Integration supplies the shared shell and controls.

```html
<section id="questions" data-subject="asp">
  <article id="Q01" data-kind="Theory" data-module="1" data-priority="A">
    <details>
      <summary>
        <span class="qid">Q01</span>
        <span class="summarytitle">Descriptive title
          <small>Module 1 · <span class="priority-a">Priority A</span></small>
        </span>
        <span class="chevron" aria-hidden="true"></span>
      </summary>
      <div class="answer">
        <div class="question"><span>Question</span><p>Full question and all subparts.</p></div>
        <h2>Answer</h2>
        <h3>Introduction</h3>
        <p>Complete answer with a <mark class="study-key">key term</mark>.</p>
        <div class="equation">
          <math display="block" xmlns="http://www.w3.org/1998/Math/MathML">
            <mrow><mi>y</mi><mo>=</mo><mi>x</mi></mrow>
          </math>
        </div>
      </div>
    </details>
  </article>
</section>
```

This is a structural illustration, not an adequate answer or a new question to publish. Direct children of the question section must be article groups, one stable ID per group, native `details`/`summary`, `.answer`, `.question` and the metadata shown. Use existing module/unit names and numeric `data-module`; preserve A/B priorities and actual metadata. Use actual category strings (`Theory`, `Derivations`, `Numericals`, `Programming`, `Realizations`). Effective category is `data-academic-kind || data-kind`: existing Embedded programming and DSP realizations use this compatibility mechanism. Do not normalize IDs or categories in a manner that breaks old links or study records. IDs must match `[A-Za-z][A-Za-z0-9_-]{0,39}`. Prefer T/D/N/P prefixes for newly authored material where appropriate; existing IDs take precedence. Long original source references may be placed in `.question-reference` inside the answer while retaining full searchable text.

## 5. Appearance and design tokens

Use `assets/styles.css` as the canonical numeric color and typography reference. Do not copy outdated v3.x token values into new page styles. Root `html[data-theme][data-accent]` selects independent mode and palette. Default is Light/Pine. Exact stored IDs and display names:

| ID | Display name |
|---|---|
| `pine` | Pine |
| `blue` | Ocean |
| `indigo` | Indigo |
| `violet` | Lavender |
| `rose` | Rose |
| `crimson` | Crimson |
| `amber` | Amber |
| `teal` | Teal |
| `slate` | Slate |

Modes: `light`, `dark`, `amoled`. The latter must keep `--bg` and `--paper` pure `#000000` for every accent. All 27 combinations are intentional full appearances, not just recolored buttons. Keep primary text, muted text, borders, focus indicators, links, hover states, surfaces, diagrams, highlights and equations coordinated. Use `--bg`, `--paper`, `--soft`, `--diagram`, `--ink`, `--muted`, `--line`, `--line-strong`, `--accent`, `--on-accent`, `--status-mastered`, `--status-revise`, `--warning`, `--error`, `--on-mastered`, and existing swatch/series tokens. Status colors must remain distinguishable from the appearance accent; do not rely on color alone.

Pre-paint inline bootstrap restores validated `sem7-theme` and `sem7-accent` before styles display. Use safe try/catch for unavailable or invalid storage. Keep theme-color metadata synchronized. Never flash the default theme while loading a stored one. No hard-coded yellow highlights, white math surfaces in dark modes, or black text on black backgrounds. Aim for at least WCAG AA contrast (4.5:1 normal text, 3:1 large text and meaningful UI boundaries where applicable); measure actual composited foreground/background, including hover and selected states.

Appearance & Data popover: existing mode selector, nine circular swatches, selected accent label, reset appearance, export/import controls, confirmation and feedback. Keep accessible `aria-pressed`, focus rings, outside-click and Escape dismissal, and sensible focus return. Appearance reset must not clear study data. Preserve local theme and cross-tab changes.

## 6. Layout, typography and component system

Effective v4.0.3 layout uses system sans for both display and body (`--display:var(--sans)`), monospace for codes and IDs, native math font fallback. Do not revive Georgia page headings from older specs. Body 16px/1.65, max page width 1000px, desktop gutter 28px, academic content max 884px, prose measure up to 72ch, desktop answer padding 20px 30px 24px. Preserve text readability at narrow widths and browser zoom. Use tabular numerals for counters/IDs, restrained hierarchy, 1px borders, small consistent radii (general 6px) and flat surfaces. No card hover lifts or distracting motion; respect reduced motion preferences.

- Shared header: existing cube identity, Exam Vault label, Subjects, Syllabus and Study plan navigation, appearance control, correct active state. Desktop 60px, mobile 54px. Header/footer must remain consistent across routes. Footer is a simple identity and browser-local-data notice. Keep skip link and semantic landmarks.
- Major responsive rules: compact mobile layout at max 700px; extra adjustments below 360px; desktop dashboard metadata grid at min 900px; collapsed question toolbar sticky only from 701px width and 481px height. Expanded filters should not trap the viewport. Use measured toolbar height for anchor offset (`--filter-offset`), with ResizeObserver and resize handling. Test exact boundaries, short landscape and long translated/wrapping titles.
- Dashboard: clear `Question bank` heading and compact semester sections, with syllabus buttons adjacent to respective semester headings (blue for VII, lavender for V), distinct from subject rows. Keep colored subject icons, course code, question count and arrow. No duplicate “Subjects” heading, no syllabus link masquerading as another subject row. Keep exam-date button aligned.
- Subject rows: `.subject-row` grid has icon, `.subject-info`, arrow. On desktop `.subject-info` uses title and metadata in the same first row, progress in reserved 4px second row, `align-items:baseline`; metadata columns 84px and 94px at >=900px. On mobile the title, metadata and reserved track use three rows. `.subject-progress[hidden]` uses `visibility:hidden` with space reserved. Never collapse that track or center the metadata vertically against an expanding title+progress group. When one, several or no subjects have progress, names, codes, counts, icons and arrows retain the same positions and row heights. Handle long course codes without clipping or overflow.
- Question bank: one compact toolbar, actual category tabs, search and Filters control; module, priority, quick-state/bookmark filters in collapsible panel; active filter count and clear-filter action. Keep results count and expand/collapse visible. Uniform compact title/metadata rows, no full organizer references sprawling across collapsed summaries. Preserve priority styling and all study controls inside each answer. No permanent oversized toolbars.
- Syllabus: extracted academic syllabus only, two semester sections, seven subject accordions with existing anchor IDs. No semester selector, subject filter, search, external PDF/source links, coverage/source notes or extraneous navigation toolbar. Homepage links target `syllabus.html#semester-vii` and `#semester-v`; individual subject anchors use their page slug. `syllabus.js` opens a targeted subject and scrolls to it. Keep content and ordering, not invented hours/outcomes.
- Icons: shared inline SVG sprite, consistent stroke style, accessible labels on icon-only actions; do not replace with emoji or arbitrary Unicode UI glyphs. Technical diagrams are a separate scope. Provide visible focus for keyboard navigation, usable mobile hit targets, semantic buttons/links, native dialog and labels; do not hide essential functionality on touch devices.

### Study plan page (v4.1.0)

- Keep the plan at `study-plan.html`, reachable from every shared header and a compact homepage link. Active navigation must identify the plan; the mobile label may shorten to “Plan” with an accessible full label.
- Use the shared theme tokens, native disclosure rows, readable task text and responsive spacing. Preserve all five preparation/exam phases, 28 dated entries, 100 preparation rows, eight exam-week review rows, ten quick-check results, priority table and ten reserve rows. No content truncation or invented question mappings.
- The schedule's question IDs and page numbers refer to the separate PDF banks (235 groups in the plan source), not the website's 224 groups. Link subject names to the relevant bank page, never blindly to question anchors. Retain the source provisional exam dates and verification links; do not overwrite personal exam dates.
- Use Asia/Kolkata for today's date; highlight/open today's entry on initial load and support dated deep links. Before or after the schedule, jump to the first or last day. Quick checks remain collapsed initially to avoid spoiling answers.
- Track the 80 required preparation tasks and eight exam-week review tasks independently from the 20 optional tasks. Completion is a checklist action, not exam attendance, mastery, question-bank progress or a streak event. Store versioned task IDs in `examvault-plan-2026-12-18-v1` (`{"version":1,"completed":["2026-12-18:1"]}`). Keep existing question-bank and backup schemas unchanged; the plan checklist is not included in those backups. Validate IDs before use, merge latest valid records on changes, synchronize across tabs, and avoid replacing invalid records. Storage failure permits tab-only changes with a visible notice.
- Preserve the existing study-store, catalog, question content and syllabus. No extra frameworks, remote content requests or date-based removal of old tasks. On print, expand the schedule using the existing disclosure print lifecycle.

## 7. Highlighting and academic rendering

### Selective emphasis

Use semantic `<mark class="study-key">` only for useful terms, definitions, phrases and key concepts relevant to the current answer. Prefer first meaningful occurrences and sparse emphasis. Preserve existing bold/italic hierarchy; do not highlight every repetition, complete paragraphs, question metadata, code, MathML, SVG labels, interface controls or irrelevant prose. Avoid runtime regex rewriting of DOM or search highlighting that corrupts text nodes. Existing marks must be removable without changing original academic text.

Current CSS contract:

```css
.answer .study-key {
  color: var(--ink);
  background: var(--soft);
  background: color-mix(in srgb, var(--accent) 14%, var(--paper));
  font-weight: 600;
  padding: 0 .08em;
  border-radius: 2px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
```

All 27 appearances must retain readable contrast. In print, remove the tint and keep semibold emphasis. Search must continue to match phrases spanning mark tags. Keyword selection is editorial/subject-specific; it is not proof of academic correctness.

### Equations

Native MathML is the source of truth. Use `<math display="block">` in `.equation`, `.equation.result` for important final results, and inline `<math>` for symbols and short expressions. Use actual MathML elements for fractions, superscripts, subscripts, matrices, roots, sums, integrals and operators. Do not flatten equations to images, plain-text pseudo-math, broken LaTeX or manually spaced strings. Preserve all existing MathML trees and namespaces; rendering changes belong in CSS. Use `math, 'Cambria Math', 'STIX Two Math', serif` font fallback, base 1.06em, inline 1em with baseline alignment, display 1.12em on screen. Preserve native math-style and operator spacing. No external font downloads. Equation containers use `--diagram` surface, result surfaces `--soft` with accent edge; contain horizontal scrolling within wide equations while maintaining readable size. Never clip the rightmost term or widen the entire viewport. Verify short formulas, long derivations, matrices, complex exponentials, units and inline baseline in every theme.

### Diagrams, tables and code

Keep original SVG viewBox, geometry, labels, text anchors, font sizes, arrows and semantic series colors. Use responsive `figure > svg` sizing (100% width/max-width, auto height, no blanket mobile minimum width). Caption and Expand control share the figure's lower row. Complex diagrams may use the existing zoom viewer rather than force all figures to scroll. Keep SVG IDs unique and accessible names; ensure all `url(#id)`, `href` and ARIA references resolve. Preserve Entrepreneurship series-specific green/blue/violet/amber/red chart mapping and per-diagram alignment rules, including cloned viewer SVGs. Do not globally override fills/strokes or text anchors that encode technical meaning. Keep DSP/Nano/Satellite/POM diagram-specific fixes unless a verified replacement is better. Viewer IDs: `diagram-dialog`, `diagram-scroll`, `diagram-caption`, `diagram-close`; zoom `data-zoom="1|1.5|2"`. Clone and namespace IDs and references; reset zoom on open, restore focus on close/Escape, remove clone after close.

Use semantic `<table>` and `.tablewrap` for overflow; maintain column headers, units and all rows/cells. Code uses `--mono`, 13px/1.6, `--diagram`, preserved whitespace and contained scrolling. All wide content must remain reachable by scrolling or viewer zoom, not page overflow. No blanket CSS clipping via `overflow:hidden` on academic content.

### Printing

Force light neutral tokens regardless of saved theme. Hide application controls, header/footer, progress, notes, dialogs and diagram buttons; keep academic text, references, tables, equations and figures. Expand visible details for printing and restore previous open states afterwards. Respect filters; do not modify study data or appearance. Use 15mm page margins, 11pt body, avoid breaks inside tables/figures/equations where practical, wrap code for print. Retain current targeted wide-equation print fixes (Satellite D10 and D07; DSP N07) and chart colors. Revalidate those rules if academic elements are inserted/reordered because they currently depend on child positions. Test actual pagination and clipping, not only computed widths.

## 8. Progress, study interactions and initialization

Progress = number of current question IDs marked `revise` or `mastered`, not marks, pages opened or notes/bookmarks. Each group counts at most once. Unread (including absent state) counts zero. Switching between Revise and Mastered changes state but not count. Unread removes count. Filtering/searching does not change denominator or total progress. Bookmarking or adding notes does not mark a question studied.

**Permanent subject progress row (v4.0.2+):** maintain `.progress.study-progress`, native `#progress`, `#progressText` with `aria-live`. At zero the row remains visible as `0 / N studied`. Do not hide it at zero or collapse its height. Saved nonzero value must not briefly flash zero on reload. Initial HTML has reserved layout, hidden progress element and blank label until validated data is available; synchronous `study-store.js` in the head, followed by the inline `ExamStudy.renderSubjectProgress(subject, exactQuestionIds)` at the progress section, restores the count during parsing. Deferred controller runs afterwards and updates it on state changes. Ensure early IDs exactly match the direct articles and catalog. If storage/script unavailable, show an honest unavailable state, not fabricated zero or loading indefinitely. Do not animate startup from zero. Keep visible states and bar in sync.

Dashboard initial catalog is embedded as `#initial-catalog` JSON, must match `assets/catalog.json`; parse/validate it and render saved statistics immediately via `ExamStudy.renderDashboardFromMarkup()`. Network fetch is fallback/retry only; if both fail, retain question-bank navigation and storage, display a clear recoverable notice, do not invent totals. Empty dashboard statistics may remain hidden; unlike subject pages the per-row track is reserved but visually hidden at zero. Keep exam-date label and countdown initialization consistent. Study buttons and bookmarks are disabled until handlers initialize and their selected states are restored; never flash incorrect Unread state or permit lost clicks.

Controls: Revise, Mastered, Unread, bookmark, personal notes (Save/Clear), Copy link. Use existing `data-state`, `.bookmark`, `.note-toggle`, `.note-editor`, `.note-save`, `.note-clear`, `.copy` contracts. State indicators, note dots and aria labels must update immediately. Academic search indexes question ID, summary and answer text including references, not generated controls, note editor labels or figure buttons. Use normalized text; maintain phrase matches across inline highlighting. Keep All/category/module/priority/state/bookmark combinations and visible results count; expanding/collapsing acts on visible groups. Clear advanced filters resets their corresponding values. Deep links open target and reset incompatible filters; measure scroll offset so heading is not hidden. Keyboard `/` focuses search, J/K navigates visible groups, Escape clears search or closes modal/popover as appropriate. Never intercept typing in editable fields or modified shortcuts.

Exam dates: existing modal `#exam-dialog` and `#exam-form`, seven subjects, calendar dates only; empty values clear dates. Save/Cancel aligned and accessible; scrollable interior on mobile with accessible actions, focus returns to opener. No invented exam schedule. Sort upcoming countdowns first; Today/Done and days remaining computed by calendar date. Daily streak counts consecutive local study days ending today or yesterday. Add date only for a deliberate state change to Revise/Mastered, not repeat clicks, browsing, bookmarks or notes.

## 9. Local data, recovery and privacy

Keep exact keys: `sem7-theme`, `sem7-accent`, `sem7-study-v1`, legacy `asp-studied`, `sem7-study-change` event, existing `sem7-status` metadata where used, recovery prefix `sem7-study-recovery-v1:` and session dismissal key `sem7-recovery-dismissed`. The historical prefix is intentional even with Semester V. Never rename or reset them for UI releases. Stable question keys use `subjectId:articleId`, not title text.

```json
{
  "version": 1,
  "states": {"asp:Q01": "mastered"},
  "bookmarks": {"asp:Q01": true},
  "notes": {"asp:Q01": "Example revision note"},
  "examDates": {"asp": "2027-01-01"},
  "studyDays": ["2026-12-10"]
}
```

Example dates are illustrative only. Validated schema: version 1, plain object maps; state enum unread/revise/mastered (unread may be absent); Boolean bookmarks; notes <=1000 characters; exact subject IDs; valid ISO calendar dates; unique local study dates. Migrate legacy ASP studied array only when primary record absent. Read latest valid data before individual mutations, notify via `sem7-study-change`, synchronize storage events, restore current data after back/forward cache navigation. Do not overwrite valid persisted data with stale or default values. Use `ExamStudy` API (including `get`, `today`, `storageOK`, `recovery`, `setState`, `bookmark`, `note`, `dates`, `streak`, `coverage`, `renderSubjectProgress`, `checkedCatalog`, `initialCatalog`, `renderDashboard`, `renderDashboardFromMarkup`, `backup`, `parseBackup`, `restore`). Render user content as text, not unsafe HTML.

Corruption safeguards: preserve exact invalid primary bytes under separate recovery key before replacing anything. Confirm recovery write succeeded. If unavailable or fails, do not replace damaged primary; allow tab-only changes with explicit warning. Keep visible recovery notice and raw recovery download. Do not silently discard or “repair” malformed data. Avoid overwriting a valid backup with corrupted input. Cross-tab storage and unavailable storage require careful testing.

Backup format: `{ "format": "examvault-backup", "version": 1, "theme": "light", "accent": "pine", "study": { ... } }`. Export `examvault-backup-YYYY-MM-DD.json`; import <=5 MB, validate before applying, require explicit replacement confirmation, allow cancel without changes. Restore both study data and appearance; report errors honestly. Recovery raw download uses `examvault-study-recovery-YYYY-MM-DD.txt`. No accounts or centralized study storage. LocalStorage is per origin/browser profile; keep production URL to preserve users' data. Browser clearing, origin migration or changing profiles can remove access to local records. Recommend backup before risky migrations.

## 10. GitHub and Cloudflare deployment

Production repository: `DebarshiGuin/examvault`, branch `main`. Production Worker: `examvault`. Keep the existing `examvault.letmecook.workers.dev` origin. The GitHub repository currently uses a flat runtime tree (HTML files and `assets/` at repository root). Do not move to `public/` without updating deployment configuration and checking all paths.

Root `wrangler.jsonc` for this layout:

```jsonc
{
  "name": "examvault",
  "compatibility_date": "2026-12-11",
  "assets": {
    "directory": "./"
  }
}
```

Retain the configured Worker name and compatibility date unless there is a deliberate migration. This example matches the configuration agreed during repository setup; the actual live repository/Worker settings must be verified before changing them. Root `.assetsignore`:

```gitignore
.git/
.github/
node_modules/
README.md
DESIGN.md
LICENSE
wrangler.jsonc
wrangler.toml
*.zip
.env*
```

Extend exclusions whenever adding non-runtime files (e.g. tests, reports, scripts, source PDFs, temporary artifacts). Never commit secrets, tokens, private backups or third-party materials without redistribution permission. The ignore file is an asset-upload exclusion, not a guarantee that secrets are safe in a public repository. Use `.gitignore` for local/generated/private files as appropriate.

Connect the existing Worker via Cloudflare Dashboard → Workers & Pages → examvault → Settings → Builds. Production branch `main`; builds enabled; build command empty (no compilation); deploy command `npx wrangler deploy`; root directory repository root (`/` in dashboard); preview builds optional, disabled for the simple production-only workflow. Retain appropriate scoped credentials and never paste them into source files. A push/commit to the configured production branch triggers deployment once the integration is active. Check the build log and production URL; a GitHub commit is not proof that deployment succeeded. Do not create a new Worker merely to deploy this project. Prefer atomic commits containing all mutually dependent changed HTML, CSS, JS and catalog files. Do not upload the ZIP itself as the website.

Local preview from the runtime root:

```sh
python -m http.server 8080
```

Open `http://localhost:8080/`. Use a local HTTP origin instead of `file://` for fetch/storage/clipboard testing. The development origin has independent LocalStorage; never assume production study records are present there. If Cloudflare routing or build requirements change, verify current official documentation before changing deployment settings.

## 11. Integration and release workflow

1. Obtain the latest archive or verified Git commit; record version and baseline file/content counts. Inspect the actual affected files and existing requirements before editing.
2. Make targeted changes to shared components. When integrating new academic content, validate finalized groups, unique IDs, effective category counts and module metadata; use existing subject shell and action/note/viewer templates. Preserve all unrelated subjects and supplementary material.
3. Synchronize the external catalog, embedded dashboard catalog, per-subject bootstrap ID list, dashboard counts and progress max, course code, links, syllabus anchors, categories, page metadata and publication state. If introducing a new subject, extend validated subject keys, exam-date form, backups and any subject-specific navigation safely; never change existing stored keys.
4. Compare all old and new question-group DOM trees and syllabus text. For visual-only work, compare after removing only intentional presentation wrappers and generated UI; preserve exact question titles/subparts, references, answer text, MathML trees, SVG geometry/IDs, table contents and code whitespace. Explicitly list authorized academic removals/corrections; no silent data loss.
5. Run regression gates below. Inspect screenshots of actual rendered pages; do not treat a screenshot, static parse or simulated storage test as equivalent to full integration testing.
6. Bump version references consistently; verify no stale asset version URLs or old catalog IDs. Update README/project version and this DESIGN.md as necessary. Prepare a complete flat runtime ZIP, `ExamVault-vX.Y.Z-final.zip`, with the 19 deployable files for the current seven-subject release, or a complete flat repository ZIP including README.md, DESIGN.md, .assetsignore and wrangler.jsonc when requested for GitHub. No nested root wrapper, no old builds mixed in.
7. For GitHub deployment, commit all related changed files together, then inspect Cloudflare build/deploy logs and smoke-test the live site. Retain the current production origin and storage compatibility. If a regression is detected, revert the offending commit/redeploy a known-good version; do not clear user data to hide the bug.

Use descriptive commit messages, e.g. `fix: align dashboard subject metadata`, `feat: improve academic equation rendering`, `docs: update design specification for v4.0.3`. For a user request to provide a build, supply a real verified download link and report changed files, intentional decisions and test limitations. Do not claim “error-free” without evidence.

## 12. Release acceptance checklist

A release is acceptable only after applicable checks pass. For untested checks, explicitly say they were not run; do not invent counts, browsers, device results or deployment success.

### A. Static and academic integrity

- [ ] ZIP opens and passes integrity test; all expected runtime files present, correct paths and names; no extra deployable documentation/private files.
- [ ] All internal links, asset paths, anchor IDs, SVG references and script/style version queries resolve; no duplicate IDs, missing assets or malformed JSON.
- [ ] JS syntax checks pass; scripts load in intended order; HTML/MathML/SVG structure and namespace handling are valid. Catalog and embedded IDs match actual direct question articles exactly.
- [ ] 224 existing groups, seven syllabuses, 2,617 MathML elements, 301 figures, 265 answer tables, 17 code blocks and 764 highlight marks match the baseline unless explicitly changed. Compare content hashes/DOM as well as counts. Verify Satellite rapid recall preserved and Nano rapid recall/scope/source/syllabus filters/PDF links not reintroduced.
- [ ] Check academic changes against sources and rework calculations only when verified; report exactly what was changed. A UI release is not an independent audit of academic correctness.

### B. Appearance and responsive rendering

- [ ] Test all ten pages in Light, Dark and AMOLED and each of nine accents. Test at 320, 360, 390, 699, 700, 701, 768, 899, 900, 1024 and 1440px (or equivalent breakpoint coverage), plus short landscape and zoom. Prioritize all 27 appearances on every subject with expanded answers and key elements. Record the actual tested matrix rather than asserting all combinations if sampled.
- [ ] No horizontal page overflow, overlap, clipped text, misplaced icons, excessive empty space or inaccessible controls. Wide academic elements contain their own scrolling. Long POM/Nano titles and DSP categories remain usable.
- [ ] All theme/palette combinations: background, foreground, muted text, marks, equations, series colors, focus, pressed and hover states are readable. AMOLED main surfaces stay true black. Verify appearance persists on navigation, refresh, reset and cross-tab events; no default-theme flash.
- [ ] Dashboard rows: compare coordinates of title, code, count, arrow, icon and row heights with zero/one/multiple subjects studied. Progress tracks never shift metadata. Syllabus links visually distinct and correct for both semesters. Test exam dialog at small screen heights.
- [ ] Inspect real rendered screenshots, including equations, diagrams, long answers and all main page types. Test physical devices and Firefox/WebKit where available; report absence of those tests instead of assuming compatibility.

### C. Initialization, functionality and storage

- [ ] Test fresh origin with no data, valid saved record (zero/nonzero), throttled scripts, reload, browser back/forward cache, cross-tab change and unavailable storage. No flash of incorrect zero or wrong state, no disappearing subject progress row at zero. Dashboard statistics and countdowns initialize correctly from embedded catalog; failed fetch has recovery/retry.
- [ ] Unread → Revise → Mastered → Unread updates correct count and state immediately; same-state click does not double-count. Bookmark/note/filter do not affect progress. Counts derive only from current IDs, not all stored historical IDs. Reopening restores saved state. Test all seven subjects.
- [ ] Combined search/category/module/priority/state/bookmark filters, zero results, clear advanced filters, result count, expand/collapse and deep links. Search across highlighted phrases, references and mathematical text; UI control labels excluded. Sticky offset and J/K navigation correct at breakpoints.
- [ ] Notes save/clear and persist, bookmark toggle/indicator, copy-link and fallback, keyboard shortcuts, dialog focus return, escape and accessible controls. No unsafe user input insertion.
- [ ] Exam date set/edit/clear, Today/Done/sorting, streak day boundaries, date validation, persistence; no fabricated dates. Check backup export/import/cancel, invalid data rejection, cross-tab updates, legacy migration, damaged record recovery byte preservation and recovery-write failure. No inadvertent deletion or replacement of valid data.
- [ ] Diagram expand/zoom/reset/close, unique cloned IDs and marker/ARIA references, original untouched. Entrepreneurship series colors and label alignment preserved. Verify every figure fits or is viewable via contained scrolling/zoom.
- [ ] Print preview/pagination: relevant visible questions expanded, hidden UI, all academic content reachable on paper, wide equations (sat D10/D07 and dsp N07), charts, code, highlights, and previous accordion state restored. Report if only width checks ran.

- [ ] Study plan: compare every task and reference cell to source; verify all 28 dates, 88 required and 20 optional tasks, navigation, correct subject links without invented anchors, current-day behavior, checkbox persistence, optional-task independence, corrupt storage handling, theme switching and narrow layouts. Confirm task tracking does not mutate existing question-bank data.

### D. Hosting and quality gates

- [ ] Serve via local HTTP: all runtime files load; correct MIME types; console has no unexpected exceptions; network requests are bounded and successful except deliberately simulated failures. Test actual navigation/reload, not only `set_content` or mocked storage. If simulation is necessary, disclose exactly what was simulated.
- [ ] Confirm GitHub repository has entire `assets/` folder and correct branch/config. `.assetsignore` excludes repository-only files; no public secrets or backup data. Cloudflare integration active and deployment succeeded for the intended commit. Production smoke-test homepage, all subjects, syllabus links, CSS/JS, progress persistence and reload; report if not tested live.
- [ ] No unnecessary dependencies or substantial performance regression. Keep shared styling compact and maintainable, preserve content rather than minifying away meaningful whitespace, avoid loading all subject HTML on homepage. Use real measurements for any performance claim.

## 13. Version history and known limits

- **v3.6.1:** storage corruption preservation/recovery; catalog retry; academic-search exclusions; Entrepreneurship chart colors/alignment and Satellite print equation fixes.
- **v3.8–3.9:** seven published subjects, two semester sections, compact filters, responsive figures, consistent question metadata, modal exam-date editing, measured sticky-toolbar offset, distinct semester syllabus links.
- **v4.0.0:** consolidated visual layer, system sans typography, simplified syllabus, removed standalone scope/source sections and Nano rapid recall/coverage/source material.
- **v4.0.1:** initial progress flicker addressed by withholding incorrect default values.
- **v4.0.2:** permanent subject progress including zero, early validated initialization, embedded catalog, restored button state and cached-page synchronization.
- **v4.0.3:** 764 selective theme-aware academic highlights, improved native MathML presentation and stable dashboard alignment with reserved progress space and fixed desktop metadata columns.

- **v4.1.0:** Added the dated study plan, independent task tracking, navigation and updated repository documentation without changing the academic question banks.

Native MathML rendering depends on browser support and available math fonts; consistent styling does not guarantee identical glyph metrics in every browser. Browser-local study data is not automatically synchronized across devices. The supplied v4.0.3 repository archive and the integrated v4.1.0 build are the inspected basis for this specification; current live GitHub content, Cloudflare connection/deployment, independent academic correctness and physical-device or cross-browser behavior are not certified by this document. The checklist states requirements for future work, not claims that every test has already run.
