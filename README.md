# Bommastock

Premium digital image marketplace for Indian cultural and devotional artwork.

This repository is a **pnpm + Turborepo monorepo**. See `AGENTS.md` (project constitution) and `/docs` for the locked architecture and product decisions.

## Requirements

- Node.js >= 22
- pnpm 10 (via Corepack: `corepack enable`)

## Workspace layout

```text
apps/storefront   Customer storefront (Next.js App Router)  → http://localhost:3000
apps/admin        Admin application (Next.js App Router)     → http://localhost:3001
packages/ui       Shared presentational components (shadcn/ui target)
docs/             Locked architecture, product, and security documentation
```

Additional domain packages (`database`, `auth`, `storage`, `payments`, `commerce`,
`image-processing`, `types`, `config`) are defined in `docs/ARCHITECTURE.md` and will be
added incrementally per the phased development method in `AGENTS.md`.

## Getting started

```bash
corepack enable
pnpm install
pnpm dev        # runs all apps (storefront :3000, admin :3001)
```

Run a single app:

```bash
pnpm --filter @bommastock/storefront dev
pnpm --filter @bommastock/admin dev
```

## Common tasks

```bash
pnpm build       # build all apps and packages
pnpm lint        # lint all workspaces
pnpm typecheck   # TypeScript type-check all workspaces
pnpm format      # format with Prettier
```

All tasks are orchestrated by Turborepo (`turbo.json`).
