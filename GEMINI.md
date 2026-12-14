# JIVADAYA website: agent instructions

Next.js 16 (App Router) + React 19 + Tailwind 4. The whole UI is a client app in
`src/App.tsx` + `src/components/`, loaded by `src/app/page.tsx`. The only server code is
`src/app/api/wisdom/route.ts` (Gemini, with an offline fallback). Read `AGENTS.md` too:
this Next.js version has breaking changes.

- Dev server: `npm run dev` (http://localhost:3000)
- Type check: `npm run lint`
- Production build: `npm run build`

## Deploying

Full guide: [DEPLOY.md](DEPLOY.md). The short version:

**Deploy = commit + `npm run deploy`** (`git push production HEAD:main`). The VPS builds the
app and serves it at https://test.jivadaya.org.

When the user asks you to deploy / publish / push live / update the test site:

1. Run `npm run build` locally. If it fails, fix it and don't deploy.
2. `git status`. Commit the intended changes with a clear message. Never commit `.env*`
   files, `node_modules/`, `.next/` or `dist/` (they are git-ignored; keep it that way).
3. Run `npm run deploy` and read the `[deploy]` lines in the output.
4. Success = `[deploy] Live: https://test.jivadaya.org (...)`. Open the URL to confirm.
   `[deploy] BUILD FAILED` = the live site is unchanged. Fix and redeploy.
5. If the `production` remote is missing or SSH fails, follow "One-time setup" in DEPLOY.md.
   Don't invent other deploy methods (FTP, scp, manual server edits).

Rules:
- Only `main` is deployed. Deploy only when the user asks.
- The deploy key is git-only. Don't try to open a shell on the server with it.
- Secrets (e.g. `GEMINI_API_KEY`) live on the server, not in the repo. Changing them needs
  the server admin.
- Keep large media in `public/` reasonable in size. Every new file is uploaded on push.

---

# Antigravity Website Reference Replication Rules

These instructions are permanent project rules. Follow them for every
website section, animation, interaction, or design copied from a
reference website, folder, screenshot, or supplied source.

## 1. Replication, Not Inspiration

- The goal is to reproduce the requested reference as accurately as
  possible—not create a loosely inspired version.
- Treat the supplied reference/source as the source of truth.
- Do not redesign, simplify, embellish, or creatively reinterpret the
  reference unless the user explicitly requests it.
- Copy only the specific section requested. Never copy the entire
  reference website, its header, footer, navigation, or neighbouring
  sections unless explicitly requested.

## 2. Inspect Before Coding

Before changing project files:
1. Inspect the reference folder and identify the exact requested section.
2. Locate its original source files, HTML/JS/TS, CSS, components, images,
   fonts, animation assets, libraries, and configuration.
3. Understand how the section is built and how its interactions/animations work.
4. Inspect the existing website and identify the exact insertion point and
   relevant files.
5. Briefly report the source files and implementation approach before coding
   when useful.
6. Back up the affected files.

Do not guess when source code or assets are available. Do not begin
implementation until you have investigated the reference.

## 3. Reuse Original Source

Prioritize:
1. Original source code and components.
2. Original animation/interaction logic.
3. Original assets, images, fonts, and media.
4. Original CSS values and layout.
5. Original dependencies/libraries, when compatible.

Port/adapt the original implementation with the smallest necessary
changes to fit the existing project. Do not replace complex effects with
generic fade-ins, parallax, scaling, or approximations if the original
implementation is available.

If direct reuse is impossible, explain the concrete technical limitation
and recreate the behaviour as closely as possible.

## 4. Scope Must Be Exact

- Implement only the section or feature the user explicitly requested.
- Keep it self-contained/modular so future sections can be added.
- Do not include neighbouring sections from the reference.
- Do not create a full-page experience unless explicitly requested.
- Do not alter unrelated pages, routes, shared components, global
  styles, data, or functionality.
- Preserve existing header, footer, and page content unless the user
  explicitly asks to change them.
- Do not delete, rename, move, or modify the reference folder.
- Avoid unnecessary project rewrites and dependency changes.

## 5. Preserve the Reference's Visual and Behavioural Details

Match as closely as possible:
- Layout, composition, proportions, dimensions, spacing, alignment.
- Typography, font weights, sizes, line heights, letter spacing.
- Colors, backgrounds, borders, shadows.
- Image/video assets, crop, scale, placement.
- Animation sequence, timing, easing, transitions.
- Scroll-driven progress, pinning, release, reversibility.
- Hover, click, and other interactions.
- Responsive behaviour.

Do not add effects that are not present in the reference. Apply
user-requested exceptions (for example, explicitly removing an effect)
without changing other behaviours.

## 6. Scroll and Animation Requirements

For scroll-driven sections:
- Study the original scroll implementation.
- Make animation progress follow scroll position if the reference does.
- Match the start, intermediate stages, and final state.
- Ensure reverse scrolling behaves as in the reference.
- Do not trap the user in a section.
- Pin only as long and only in the way the reference does.
- At the intended end, allow natural scrolling into the next section.
- Keep completed elements visible if the reference does.
- Avoid autoplay substitutes for scroll-driven animation.

## 7. Mandatory Browser Comparison

Compilation is not proof of completion. Run the reference and project in
a browser whenever possible.

Use identical viewport dimensions and compare screenshots at matching
states. For animations, check at least:
- Initial state (0%).
- 25% progress.
- 50% progress.
- 75% progress.
- 100% progress.
- Completed state and transition into the next section.

Compare and correct differences in position, dimensions, typography,
spacing, image crop, timing, scroll progression, transitions, and
composition. Repeat comparison after corrections until as close as
technically possible.

Do not claim a match without visual inspection and interaction testing.
If browser access/reference execution is unavailable, state that
limitation honestly and do not pretend it was verified.

## 8. Test Functionality and Responsive Layout

Verify:
- Interactions work.
- Scrolling down and up works.
- Animation does not skip, jitter, or break.
- The section finishes at the intended point.
- Normal scrolling continues into subsequent content.
- Desktop, tablet, and mobile layouts are checked.
- Existing header, footer, and unrelated pages still work.

## 9. Minimal-Diff Workflow

- Make the smallest targeted changes.
- Do not rewrite the homepage or project architecture.
- Do not change unrelated files.
- Keep the implementation modular and maintainable.
- Use existing project conventions.

## 10. Completion Report

When finished, report concisely:
- What was implemented.
- Which original reference files/assets were reused.
- Which project files were changed.
- Any necessary adaptations and why.
- What visual/functional tests were performed.
- Any remaining discrepancies or limitations.

## Final Rule

**SOURCE-FIRST. SCOPE-EXACT. REUSE-ORIGINAL. COMPARE-IN-BROWSER.
ITERATE-UNTIL-MATCH.**

These rules apply to every future reference-copying task in this
project. Do not make the user repeat them in every prompt.

---

# Permanent Rule: Never Compromise Homepage Performance

This is a permanent rule for the entire Jivadaya project. Treat the
optimized homepage as the performance baseline for every future task.

## 1. Performance Must Always Be Preserved

Whenever adding, modifying, removing, redesigning, or optimizing anything:
- Keep scrolling smooth (never laggy or stuttering).
- Keep animations and section transitions fluid and responsive.
- Do not introduce performance regressions or let one section degrade another.

## 2. Before Every Modification

1. Understand the existing performance architecture (single Lenis + GSAP
   `ScrollTrigger` sync, event-driven scroll sync instead of idle RAF loops,
   and `IntersectionObserver`-gated WebGL pause/resume via `SET_ACTIVE`).
2. Check how the current scroll and animation systems interact.
3. Reuse existing optimized patterns; avoid duplicate scroll listeners,
   competing smooth-scroll libraries, infinite RAF polling, unnecessary React
   re-renders, and unguarded per-frame ticker work.

## 3. After Every Modification (Mandatory)

Test the entire homepage in the browser, not just the modified section:
- Scroll top-to-bottom and reverse-scroll.
- Verify all section transitions, animations, 3D Books, and the
  paper-tearing effect trigger reliably.
- Check for console errors, failed network requests, layout shifts, or frame drops.
- Fix any regression before considering the task complete.

## 4. Never Sacrifice Existing Performance

Do not break or bypass smooth-scroll architecture, animation timing, GPU
pausing, lazy loading, or existing performance optimizations.

**DESIGN QUALITY + ORIGINAL ANIMATIONS + SMOOTH SCROLLING + STABLE PERFORMANCE MUST ALWAYS WORK TOGETHER.**
