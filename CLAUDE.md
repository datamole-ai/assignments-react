# Datamole React/TypeScript Assignment

## Project Structure
- **Monorepo** managed with pnpm workspaces (`pnpm@10.12.1`)
- `client/` — React 19 + Vite + TypeScript + CSS Modules + Storybook 9
- `server/` — json-server v0.17 serving `/items` endpoint on port 3000

## Running the App
- Install: `pnpm install` (from root)
- Server: `cd server && pnpm dev` (port 3000)
- Client: `cd client && pnpm dev` (Vite dev server)
- Storybook: `cd client && pnpm dev:storybook` (port 6006)

## Code Quality
- Linting: `cd client && pnpm lint`
- Formatting: `cd client && pnpm format`
- Prettier config at root `.prettierrc`
- ESLint config at `client/.eslintrc.cjs`

## Key Conventions
- CSS Modules (`.module.css`) for styling — no styled-components, no Tailwind, no component libraries
- Radix UI primitives for icons (`@radix-ui/react-icons`) and checkbox (`@radix-ui/react-checkbox`)
- Radix UI color tokens (`--olive-*`, `--grass-*`, `--black-alpha-*`) via CSS custom properties
- Components are pure/presentational — state and data logic lives outside them
- Storybook uses CSF3 format
- Do NOT modify existing component APIs (props)

## API
- Base URL: `http://localhost:3000`
- Endpoint: `/items` (json-server REST conventions)
- Item shape: `{ id: number, label: string, isDone: boolean, createdAt: number, finishedAt?: number }`
- POST requests auto-set `createdAt` via server middleware

## Git Conventions
- Atomic commits
- Prefix commit messages with task ID (e.g., "B1: fix content alignment in List")
