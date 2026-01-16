# Repository Guidelines

## Project Structure & Module Organization
- `app/`: Next.js App Router entry (routes, layout, `app/globals.css`).
- `components/`: feature and page sections (e.g. `editor-section.tsx`, `hero.tsx`).
- `components/ui/`: shared UI primitives (shadcn-style components).
- `hooks/`: reusable React hooks.
- `lib/`: utilities and shared helpers (import via `@/lib/...`).
- `public/`: static assets served at `/` (images, icons).
- `styles/`: additional global styles (prefer `app/globals.css` unless a file is clearly wired in).

Path aliases are configured in `tsconfig.json` (e.g. `@/components/...`).

## Build, Test, and Development Commands
This repo uses `pnpm` (see `pnpm-lock.yaml`).
- `pnpm install`: install dependencies.
- `pnpm dev`: run the local dev server.
- `pnpm build`: production build.
- `pnpm start`: run the production server after `build`.
- `pnpm lint`: run ESLint on the codebase.

## Coding Style & Naming Conventions
- TypeScript + React (Next.js). Keep types explicit; avoid `any` unless unavoidable.
- Indentation: 2 spaces (match existing TSX formatting).
- Filenames: prefer kebab-case (`editor-section.tsx`); components: PascalCase exports (`EditorSection`).
- UI components should live in `components/ui/` and be reused instead of duplicating patterns.

## Testing Guidelines
No automated test runner is configured yet. If you add tests, colocate them near code (e.g. `components/foo.test.tsx`) and ensure CI can run them via a `pnpm test` script.

## Commit & Pull Request Guidelines
This checkout does not include a `.git` history, so no existing commit convention can be inferred. Use Conventional Commits:
- `feat: ...`, `fix: ...`, `chore: ...`, `refactor: ...` (subject ≤ 72 chars).

PRs should include a clear description, screenshots for UI changes, and steps to verify. Before opening, run `pnpm lint` and `pnpm build`.

## Configuration & Security Notes
- No `.env*` files are tracked; use `.env.local` for local secrets (do not commit).
- `next.config.mjs` currently ignores TypeScript build errors—treat this as a dev convenience and keep `tsc`/IDE errors at zero for production-quality changes.
