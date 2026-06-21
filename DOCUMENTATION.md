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
State is lifted to `App.tsx` with prop drilling to child components. The app is small enough that React Context would add indirection without real benefit. If it grew significantly, a context or state library could be introduced without changing the component APIs.

### 3. Data Fetching — Custom Hook + API Layer
- **`api.ts`** — centralized API module with all fetch calls (`getItems`, `createItem`, `updateItem`, `deleteItem`). Swapping `fetch` for axios or another library is a single-file change.
- **`hooks/useItems.ts`** — custom hook wrapping the API layer, exposing `items`, `isLoading`, `error`, and `refetch`. Could be replaced with React Query or SWR later without changing component code.

### 4. Mutation Strategy — Refetch After Mutate
After each mutation (create/update/delete), the full list is re-fetched from the server rather than optimistically updating local state.

**Tradeoff**: Slightly slower UX (extra round-trip), but guarantees UI is always in sync with the server. For a small dataset this is negligible, and it avoids subtle bugs from client-side state diverging from the server.

### 5. Shared Types
`types.ts` defines the `Item` type used across the client. The server is plain JS so type sharing across client/server isn't practical here, but the type mirrors the API shape documented in `CLAUDE.md`.

---

## Bugs Found During Code Review

| Location | Bug | Related Task |
|----------|-----|-------------|
| `Footer.tsx:15` | Shows `todoItems` for both "Todo" and "Done" labels (second should be `doneItems`) | F1 |
| `ListItem.tsx:22-26` | Delete and edit button handlers are swapped — TrashIcon has no onClick, PencilIcon calls `onItemDelete` | — |
| `ListItem.tsx:7` | Typo in type name: `LiteeItemProp` | — |
