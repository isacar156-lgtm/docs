# Review instructions

Failure in this repo means: a published page is wrong, broken or misleading, a link or navigation entry points nowhere, or a secret/internal detail ends up in public docs. Those are Important.

- A claim about behavior needs a file and a line as evidence.
- If a problem is part of a pattern (same broken link or wrong term on several pages), say so, so every case gets fixed.
- When `docs.json` changes, check every navigation entry has a page and nothing is orphaned.
- Skip `.agents/skills/` and `skills-lock.json` (vendored skills), and anything CI already checks (`scripts/check.sh`).
- Style and naming are a Nit (see AGENTS.md style preferences). Report five of those at most.
