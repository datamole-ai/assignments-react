# Documentation: Key Solutions, Decisions & Progress

## Agentic Development

### Tooling
- **Claude Code** (CLI) — used for code exploration, implementation, and iterating on tasks
- Claude reads the codebase, plans changes, implements them, and verifies via dev server and linting

### Process
- Started by reading all READMEs and source files to understand the assignment scope and existing code
- Created `CLAUDE.md` to give the AI agent persistent context about the project structure, conventions, and constraints
- Tasks are tackled in a prioritized order: bug fixes first, then styling, then features, then server work, then optional stories
- Each task gets an atomic commit with the task ID prefix

---

## Key Decisions

### 1. Task Order
Bug fixes and styling first (B1, B2, F1, UI1–UI3), then the Button component (F9) since it's used by subsequent features, then data features (F2–F8), server work (S1), and optional stories last.

**Rationale**: Fixing the visual foundation first means every subsequent feature can be visually verified as correct from the start.

### 2. State Management
TBD — will decide between lifting state to App.tsx with prop drilling vs. a lightweight approach like React context.

### 3. Data Fetching
TBD — will decide between plain `fetch` calls vs. a custom hook.

---

## Bugs Found During Code Review

| Location | Bug | Related Task |
|----------|-----|-------------|
| `Footer.tsx:15` | Shows `todoItems` for both "Todo" and "Done" labels (second should be `doneItems`) | F1 |
| `ListItem.tsx:22-26` | Delete and edit button handlers are swapped — TrashIcon has no onClick, PencilIcon calls `onItemDelete` | — |
| `ListItem.tsx:7` | Typo in type name: `LiteeItemProp` | — |
