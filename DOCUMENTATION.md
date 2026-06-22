# Documentation: Key Solutions, Decisions & Progress

Time Spent: around 4 hours

## Agentic Development

### Tooling

- **Claude Code** — AI coding agent running as a VSCode extension, used for code exploration, implementation, code review, and iterating on tasks
- **VSCode** — primary editor; used alongside Claude Code for manual edits, visual review, and linting feedback
- **`CLAUDE.md`** — project context file created at the start to give the agent persistent knowledge of the project structure, conventions, API shape, and constraints (e.g. "do not modify component APIs")

### Process

1. **Bootstrapping** — read all READMEs and source files to understand the assignment scope and existing code. Created `CLAUDE.md` so the agent could operate with full context in every session.
2. **Task prioritization** — decided on the order (bugs → styling → Button component → data features → server → stories) before starting implementation. This was a human decision based on dependency analysis — the agent executed the work.
3. **Implementation loop** — for each task: describe the goal to Claude, review the proposed changes, adjust or accept, commit with the task ID prefix. Most features were implemented in a single prompt-response cycle.
4. **Polish phase** — after core features were complete, asked Claude to assess the codebase against best practices. Used its analysis as a checklist, then selectively chose which improvements to apply (error handling, tests, accessibility, input validation, env config).
5. **Code review** — used Claude's `/review` command to get a structured review of the full branch, then fixed the valid findings one by one.

### How I Directed the Agent

- **Specific, scoped requests** — rather than "implement all features", each prompt targeted a single task or improvement (e.g. "fix error handling on mutations", "add form input validation — don't allow empty text"). This kept changes atomic and reviewable.
- **Iterative refinement** — when Claude produced code with duplication (`setMutationError` repeated in every handler), I asked it to make it DRY. It extracted the `mutate` helper. When it added a cancel button that replaced the clear button, I corrected it: "no, the cross button clears the text — add another".
- **Manual adjustments** — I made direct edits in VSCode for layout/styling tweaks (rearranging form buttons, adjusting CSS) while Claude handled the logic-heavy changes. The linter auto-formatted on save.

### What Worked Well

- **`CLAUDE.md` as persistent context** — avoided re-explaining the project structure in every prompt. The agent immediately knew the tech stack, API shape, and constraints.
- **Using the agent for code review** — having it review its own work (and the full branch) surfaced real issues: empty `<div>` wrapper, missing accessibility attributes, dialog close animation, redundant code.
- **Best practices assessment** — asking "what am I using and what am I missing?" produced a prioritized list of improvements. I chose which to implement based on time and impact.

---

## Key Decisions

### 1. Task Order

Bug fixes and styling first (B1, B2, F1, UI1–UI3), then the Button component (F9) since it's used by subsequent features, then data features (F2–F8), server work (S1), and optional stories last.

**Rationale**: Fixing the visual foundation first means every subsequent feature can be visually verified as correct from the start.

### 2. State Management

State is lifted to `App.tsx`. The app is small enough that React Context would add indirection without real benefit. If it grew significantly, a context or state library could be introduced without changing the component APIs.

### 3. Data Fetching — Custom Hook + API Layer

- **`api.ts`** — centralized API module with all fetch calls (`getItems`, `createItem`, `updateItem`, `deleteItem`). Swapping `fetch` for axios or another library is a single-file change.
- **`hooks/useItems.ts`** — custom hook wrapping the API layer, exposing `items`, `isLoading`, `error`, and `refetch`. Could be replaced with React Query or SWR later without changing component code.

### 4. Mutation Strategy — Refetch After Mutate

After each mutation (create/update/delete), the full list is re-fetched from the server rather than optimistically updating local state.

**Tradeoff**: Slightly slower UX (extra round-trip), but guarantees UI is always in sync with the server. For a small dataset this is negligible, and it avoids subtle bugs from client-side state diverging from the server.

### 5. Shared Types

`types.ts` defines the `Item` type used across the client. The server is plain JS so type sharing across client/server isn't practical here, but the type mirrors the API shape documented in `CLAUDE.md`.
