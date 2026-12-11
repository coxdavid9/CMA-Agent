# CMA Coach Project Status

Last verified: 2026-12-11 against GitHub by Codex.

## Current state
CMA Coach is a personal study app with React/mobile UI, FastAPI, SQLite/Postgres history, adaptive practice, cases, exam practice, and a guided-learning home.

Content inventory: **408 reviewed standalone MCQs (293 Part 1 / 115 Part 2), 17 cases (14 Part 1) with 34 short MCQ prompts and 46 written prompts, and 11 original guided lessons (8 Part 1 / 3 Part 2).** Inventory counts describe available material.

## Development since the November status baseline

- [#20](https://github.com/coxdavid9/CMA-Agent/pull/20) added weighted exam-mix practice and spaced formula drills. [#21](https://github.com/coxdavid9/CMA-Agent/pull/21) added written Part 1 practice cases and a timed gate drill alongside existing short MCQ cases. [#22](https://github.com/coxdavid9/CMA-Agent/pull/22), [#23](https://github.com/coxdavid9/CMA-Agent/pull/23) and [#24](https://github.com/coxdavid9/CMA-Agent/pull/24) added typed formula recall, drill results and dashboard statistics, and in-tab restart.
- [#25](https://github.com/coxdavid9/CMA-Agent/pull/25) removed the mandatory review checkbox and added 37 authored teaching entries across 12 domains. Remaining questions use their reviewed explanations. [PR CI](https://github.com/coxdavid9/CMA-Agent/actions/runs/46453782279) passed on head `7b9863e`, and [main CI](https://github.com/coxdavid9/CMA-Agent/actions/runs/46454053954) passed on merge `e98daa5` across bank audit, Python tests, frontend, browser and Postgres checks. Production use was outside this GitHub review.
- [#11](https://github.com/coxdavid9/CMA-Agent/pull/11) remains open and has merge conflicts. Main includes legacy Postgres checks, but the original production grading failure is unverified. Reproduce or check authorized logs before reviving the old patch.

## Exam readiness

David's actual readiness has not been assessed in this repository review. Use fresh, timed, independent Part 1 practice, delayed recall and case performance recorded privately. Keep aided and repeated attempts out of readiness evidence. The [Part 1 course checklist](data/part1_curriculum.json), [guided learning guide](docs/GUIDED_LEARNING.md) and [content audit](docs/CONTENT_TRUST_AUDIT.md) hold the existing curriculum and coverage roadmap.

## Completed
- Reviewed bank audit and study-guide import, duplicate retirement, arithmetic validation, skill tagging, and CI.
- The November baseline added 12 Part 1 case scenarios. #21 subsequently added written variants and a distinct special-order case.
- Optional practice hints and teach-before-retest review (PR #12).
- Reasoning-first flexible-budget workshop: a month-end story, a fully worked cost bridge, an ungraded live budget explorer, misconception-specific discussion, and a formula recap before calculation. Previous first-lesson history is preserved under its older revision; the revised path starts fresh. Reopening teaching during an independent check counts as assistance.
- Guided lessons for flexible budgets, absorption/variable costing, special orders, working capital/cash conversion cycle, and NPV.
- Each lesson teaches a concept, guides three steps, checks a fresh numeric answer and a reasoning choice, and schedules a delayed check. Examples use varied parameters and keep answer keys on the server.
- Persistent lesson progress and hint usage. Guided/assisted checks cannot establish independent success. Initial independent success and delayed recall are separate labels; no full-topic mastery claim.
- Practice hint usage survives hiding/reload. Assisted attempts remain in history but are excluded from independent question/domain mastery, and return sooner for review. Old history without hint metadata cannot be retrospectively classified.
- Official 41-subtopic inventory with an editorial skill-tag crosswalk and five lessons mapped to specific lettered outcomes. The crosswalk explicitly does not claim a complete individual-outcome or cognitive-depth audit.
- Running correctness removed from the exam screen. Existing practice, case, exam, dashboard, and study-plan modes remain available.
- CI covers bank integrity, regressions, frontend build, browser flows/screenshots, and legacy Postgres migrations.

## Remaining / next milestone
1. Exercise the starter lessons, timed gate and formula recall using fresh material. Use observed teaching gaps to prioritize the next authored entries and workshops.
2. Audit individual lettered IMA learning outcomes against question reasoning and depth. Tag matching is only candidate coverage; missing outcomes can exist in any tagged subtopic.
3. Add substantive Corporate Finance and Professional Ethics content. Part 2 simulation still lacks 7 Corporate Finance and 6 Ethics questions just to form one weighted 100-question set; those minima are not sufficient learning breadth.
4. Build integrated ~250-word cases and numeric/list/matching response formats. Treat the merged written-case practice as a starting point. Expanded CBQ formats and representative exam coverage remain open.
5. Add exam review/flagging navigation, separate section diagnostics, robust timed-session persistence, and fix timeout completion totals. The current raw percentage is not an official scaled-score estimate.
6. Consider conversational explanations only after the deterministic teaching path is useful. No paid LLM dependency is required for the current lessons.

## Quality guardrails
Preserve existing reviewed questions and answer keys. New content needs arithmetic/direction checks, plausible distractors, explicit CMA mappings, and duplicate review. Do not call a bank metric or same-day repeated answer exam readiness. Review dates are in-app prompts, not push notifications.

## Practice teaching bridge (2026-11-16)
- Question Practice offers concept teaching where reviewed skill links fit an existing lesson. Flexible-budget links explicitly exclude revenue and sales-contribution variance questions outside the cost lesson's scope.
- Teaching opens inline; the current question, choice, confidence, and review stay in place and draft state survives refresh on the current device. Previewing does not create or alter Learn runs. Teaching used before grading counts as assistance; new attempts reset that support flag.
- Learn and all practice modes share the same green brand palette while retaining their layouts. Semantic success/error colors remain distinct.


## All starter scenarios now teach first (2026-11-16)
- Rebuilt the remaining four lessons with worked reasoning, ungraded explorers, misconception feedback, and a formula recap before calculation. All five starter topics now have this flow in Learn and matching Question Practice support.
- Explored inventory buildup/release, idle/constrained capacity, negative/zero/positive cash cycles, and positive/zero/negative NPV with timing and required-return controls.
- Existing flexible-budget v2 progress stays intact. Earlier v1 attempts for the other four remain stored; their rebuilt versions start fresh. Reopened teaching during checks is assisted practice.
- Added independent arithmetic/model checks and full desktop/mobile browser paths for each new workshop. This remains five starter topics, not full-syllabus instruction or a complete CBQ simulator.

## Financial reporting curriculum batch — 2026-11-16
Six new focused workshops cover statement links, accrual timing, indirect cash reconciliation, a simple single-obligation service contract, periodic FIFO/weighted-average/NRV, and allowance adjustments/write-offs. Original teaching uses progressive entries and an ungraded ledger with undo/reset, followed by three guided steps and two independent checks. Relevant reviewed question IDs open the same teaching in Practice without changing Learn runs.

The Part 1 course build checklist lists 55 proposed units across all 22 official subtopics. Eight units are available; this is content availability, not user progress or complete outcome coverage. The plan is provisional and can split as lettered outcomes are audited. In particular, advanced recognition, factoring, multi-obligation contracts, inventory errors/LIFO, consolidations and integrated reporting remain unfinished.

New automated checks cover randomized server answers, balanced statement entries, cash-flow signs, inventory cost reconciliation, write-off neutrality, precise question links, all six mobile learning/preview flows, and existing persistence/assistance/history guarantees. Existing lesson IDs and revisions stay unchanged.
