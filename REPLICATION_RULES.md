# Antigravity Website Reference Replication Rules

These instructions are permanent project rules. Follow them for every website section, animation, interaction, or design copied from a reference website, folder, screenshot, or supplied source.

## 1. Replication, Not Inspiration

- The goal is to reproduce the requested reference as accurately as possible—not create a loosely inspired version.
- Treat the supplied reference/source as the source of truth.
- Do not redesign, simplify, embellish, or creatively reinterpret the reference unless the user explicitly requests it.
- Copy only the specific section requested. Never copy the entire reference website, its header, footer, navigation, or neighbouring sections unless explicitly requested.

## 2. Inspect Before Coding

Before changing project files:
1. Inspect the reference folder and identify the exact requested section.
2. Locate its original source files, HTML/JS/TS, CSS, components, images, fonts, animation assets, libraries, and configuration.
3. Understand how the section is built and how its interactions/animations work.
4. Inspect the existing website and identify the exact insertion point and relevant files.
5. Briefly report the source files and implementation approach before coding when useful.
6. Back up the affected files.

Do not guess when source code or assets are available. Do not begin implementation until you have investigated the reference.

## 3. Reuse Original Source

Prioritize:
1. Original source code and components.
2. Original animation/interaction logic.
3. Original assets, images, fonts, and media.
4. Original CSS values and layout.
5. Original dependencies/libraries, when compatible.

Port/adapt the original implementation with the smallest necessary changes to fit the existing project. Do not replace complex effects with generic fade-ins, parallax, scaling, or approximations if the original implementation is available.

If direct reuse is impossible, explain the concrete technical limitation and recreate the behaviour as closely as possible.

## 4. Scope Must Be Exact

- Implement only the section or feature the user explicitly requested.
- Keep it self-contained/modular so future sections can be added.
- Do not include neighbouring sections from the reference.
- Do not create a full-page experience unless explicitly requested.
- Do not alter unrelated pages, routes, shared components, global styles, data, or functionality.
- Preserve existing header, footer, and page content unless the user explicitly asks to change them.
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

Do not add effects that are not present in the reference. Apply user-requested exceptions (for example, explicitly removing an effect) without changing other behaviours.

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

Compilation is not proof of completion. Run the reference and project in a browser whenever possible.

Use identical viewport dimensions and compare screenshots at matching states. For animations, check at least:
- Initial state (0%).
- 25% progress.
- 50% progress.
- 75% progress.
- 100% progress.
- Completed state and transition into the next section.

Compare and correct differences in position, dimensions, typography, spacing, image crop, timing, scroll progression, transitions, and composition. Repeat comparison after corrections until as close as technically possible.

Do not claim a match without visual inspection and interaction testing. If browser access/reference execution is unavailable, state that limitation honestly and do not pretend it was verified.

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

**SOURCE-FIRST. SCOPE-EXACT. REUSE-ORIGINAL. COMPARE-IN-BROWSER. ITERATE-UNTIL-MATCH.**

These rules apply to every future reference-copying task in this project. Do not make the user repeat them in every prompt.
