# CMA Coach contributor instructions

Start with [PROJECT_STATUS.md](PROJECT_STATUS.md), the [README](README.md), [guided learning](docs/GUIDED_LEARNING.md), [content trust audit](docs/CONTENT_TRUST_AUDIT.md) and the [Part 1 curriculum](data/part1_curriculum.json). Check current issues, PRs and CI before selecting work.

Preserve reviewed question IDs, answer keys, editorial provenance and bank revision semantics. For content changes, verify arithmetic and direction, plausible distractors, explicit outcome/skill mappings and duplicates. Provide question-specific teaching where authored. Preserve assisted versus independent grading, delayed recall, legacy history, and SQLite/Postgres compatibility. Get approval before resetting real study history.

Run the bank validator and relevant Python and frontend regressions. Use the [CI workflow](.github/workflows/cma-tests.yml) for browser and legacy Postgres checks. Verify required checks on the exact PR head before requesting merge approval. Keep changes scoped and obtain David's authorization for merges and releases.

Report application and content coverage separately from exam readiness. Keep individual study results, credentials and exam plans in approved private records.
