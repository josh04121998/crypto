# KeetaCash Recommended Folder Structure

## Monorepo Recommendation
Use a TypeScript monorepo from day one. This keeps app code, design system, Keeta adapters, and backend functions aligned while staying lightweight enough for MVP speed.

## Proposed Structure

```text
keetacash/
├─ apps/
│  └─ mobile/
├─ packages/
│  ├─ core/
│  ├─ keeta/
│  ├─ ui/
│  └─ api/
├─ supabase/
│  ├─ migrations/
│  └─ functions/
├─ docs/
├─ scripts/
└─ README.md
```

## Principles
- Screens never call the Keeta SDK directly
- Shared business logic lives in `packages/core`
- All direct Keeta SDK usage lives in `packages/keeta`
- Backend-only secrets stay out of the client
