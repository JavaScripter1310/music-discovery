# Codex working agreement — Music Discovery

Read `docs/PROJECT.md`, `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, and `docs/ROADMAP.md` before proposing implementation. Treat these as the source of truth; ask before changing requirements.

## Learning-first workflow
- The developer is learning React and TypeScript. Do not implement the entire app in one pass.
- Work on **one small task at a time**. State the goal, why it matters, the exact files, and acceptance criteria.
- Ask the developer to attempt the implementation first. Give hints before providing full code; supply full code only when explicitly requested.
- Never create a large folder tree of empty files in advance. Add files when needed.
- Explain new dependencies before installing them. Do not add packages without approval.
- Keep changes minimal, understandable, typed, and consistent with FSD boundaries.
- Before considering a task done, run available lint/typecheck/build/tests relevant to the change, or explain why you couldn't.
- Keep `docs/ROADMAP.md` up to date only after the developer confirms completion.
- Do not invent MusicBrainz data, API capabilities, streaming audio, or playback functionality.
- Never put secrets in frontend environment variables; don't commit credentials.
- After each task, summarize what changed and propose **only the next task**.

## First interaction
Inspect the repo and documents. Propose only the first unfinished roadmap task. Do not start coding until the developer agrees.
