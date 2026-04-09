# KeetaCash Risks and Decisions

## Open Product Decisions

| Decision | Options | Recommendation | Why |
|---|---|---|---|
| Brand name | KeetaCash vs premium abstract brand | Start with KeetaCash | Fastest user clarity |
| Positioning | Crypto wallet vs global money app | Global money app | Broader appeal and less fear |
| Default UX mode | Crypto visible vs hidden | Hide by default | Better mainstream onboarding |
| Backend | Supabase vs custom Node backend | Supabase first | Faster MVP, lower ops burden |
| UI stack | Tamagui vs NativeWind | Tamagui | Better design-system consistency |

## Red Lines
- no plaintext seed storage
- no public-key-first primary send flow
- no fake claims about cards or yield
- no unsupported geographies enabled by default
- no custom backend ledger in MVP

## Primary Risks
- Expo compatibility with the Keeta SDK
- key management and recovery complexity
- multi-rail transaction state complexity
- contact-based send safety
- compliance and webhook reliability

## Clarification
The Keeta docs MCP server is only for development-time documentation access. It is not part of the KeetaCash application runtime architecture.
