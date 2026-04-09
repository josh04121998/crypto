# KeetaCash Tech Stack and Architecture

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| App shell | Expo + React Native + Expo Router | One codebase for iOS, Android, and Web/PWA |
| Language | TypeScript | Full-stack type safety and better AI-assisted generation |
| State | Zustand | Lightweight client state for auth, wallet session, feature flags |
| Server state | TanStack Query | Great for caching, retries, optimistic updates, and invalidation |
| UI system | Tamagui | Cross-platform design system with native/web consistency |
| Forms | React Hook Form + Zod | Typed validation and reliable onboarding/payment flows |
| Secure storage | expo-secure-store | Device-backed secure storage |
| Crypto utils | expo-crypto | Expo-safe crypto primitives |
| SDK integration | `@keetanetwork/keetanet-client` | Native JS/TS integration with Keeta |
| Backend | Supabase | Fast auth, Postgres, edge functions, storage, RLS |
| Webhooks/compliance | Supabase Edge Functions | Thin orchestration only if Keeta flows require backend event handling |

## High-Level Architecture

```mermaid
flowchart TD
    A[Expo App<br/>iOS / Android / Web] --> B[State Layer<br/>Zustand + TanStack Query]
    B --> C[Keeta SDK Adapter]
    C --> D[Keeta Network]

    A --> E[Secure Storage<br/>expo-secure-store]
    A --> F[Crypto Utilities<br/>expo-crypto]

    A --> G[Supabase]
    G --> H[Auth]
    G --> I[Postgres]
    G --> J[Edge Functions]

    D --> L[Keeta Network Events / Compliance Integrations]
    L --> J
    J --> I
```

## Keeta SDK Integration

Keeta should be treated as an SDK-first runtime dependency. The app talks to Keeta through `@keetanetwork/keetanet-client`, and a backend is only added where product operations genuinely require it.

### Client Responsibilities
- wallet creation and recovery
- key management and signing
- balance and activity reads
- send transaction creation
- recipient resolution UX

### Server Responsibilities
- auth bootstrap
- alias and contact mapping
- optional compliance/webhook ingestion
- optional payout orchestration
- push notifications

## Security and Key Management
- Self-custodial by default
- Keys generated client-side
- Seed/private material never stored in plaintext on backend
- Device-backed secure storage for encrypted key material
- Separate session auth from signing auth
