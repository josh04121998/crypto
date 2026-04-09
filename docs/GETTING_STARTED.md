# KeetaCash Getting Started

## Goal
Bootstrap the first working version of KeetaCash with:
- Expo app
- TypeScript
- Tamagui
- Zustand
- TanStack Query
- Supabase
- Keeta SDK
- EAS Build

## Keeta Setup Assumption
Keeta runtime integration is through `@keetanetwork/keetanet-client`. There is no required `KEETA_MVP_SERVER_URL` in the current repo setup.

## Setup

### Install dependencies
```bash
pnpm install
```

### Copy environment variables
```bash
cp .env.example .env
```

### Run the app
```bash
pnpm --filter mobile start
```

## First Sprint Outcome
- Expo app boots on iOS, Android, and Web
- Tamagui theme works
- Keeta test client initializes
- one basic Keeta handshake/query works

## MCP Note
The Keeta docs MCP server is a developer research tool, not a runtime dependency:

```bash
claude mcp add --transport http keeta-docs https://docs.keeta.com/~gitbook/mcp
```
