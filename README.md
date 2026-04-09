# KeetaCash

Sprint 1 foundation for a consumer neo-bank and global wallet powered by Keeta Network.

## Workspace

- `apps/mobile`: Expo app for iOS, Android, and Web
- `packages/core`: shared domain helpers and types
- `packages/keeta`: Keeta SDK wrapper layer
- `docs`: product, architecture, roadmap, risk, and design source of truth

## Quick Start

1. Install dependencies with `pnpm install`
2. Copy `.env.example` to `.env`
3. Run `pnpm --filter mobile start`

## Core Docs

- `docs/PROJECT_VISION.md`
- `docs/PRODUCT_BRIEF.md`
- `docs/TECH_STACK_AND_ARCHITECTURE.md`
- `docs/MVP_FEATURE_SPEC.md`
- `docs/FOLDER_STRUCTURE.md`
- `docs/GETTING_STARTED.md`
- `docs/DEVELOPMENT_ROADMAP.md`
- `docs/RISKS_AND_DECISIONS.md`
- `docs/DESIGN_DIRECTION.md`

## Keeta Integration Note

Keeta runtime integration is SDK-first via `@keetanetwork/keetanet-client`.

- App/runtime: use the Keeta SDK directly
- Developer research/docs: use the `keeta-docs` MCP server if configured

Example MCP setup:

```bash
claude mcp add --transport http keeta-docs https://docs.keeta.com/~gitbook/mcp
```
