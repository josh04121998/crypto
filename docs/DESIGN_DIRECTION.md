# KeetaCash Design Direction

## Design North Star
KeetaCash should feel like premium consumer finance, not like a developer wallet. The visual system should communicate trust, speed, and global sophistication the moment the app opens.

## Experience Goals
- Cash App clarity
- Revolut-level density and polish
- Crypto complexity hidden by default
- Clear hierarchy around balances, actions, and safety
- Motion that feels intentional, not decorative

## Visual Language

### Personality
- Dark-first
- Confident
- Elegant
- Fast
- Quietly premium

### Color System
- Background: deep midnight navy, not pure black
- Primary accent: electric green for success, money movement, positive action
- Secondary accent: cool ice blue for data, network, and trust
- Warning accent: warm amber
- Destructive accent: restrained red

### Typography
- Use a modern grotesk or neo-grotesk style
- Large, assertive balance numbers
- Tight hierarchy and minimal clutter
- Monospace only for advanced wallet and network detail

## Layout Principles
- Home screen should feel balance-first and action-second
- Quick actions must be reachable with one thumb
- Every send flow must bias toward confidence and recipient clarity
- Risky actions must slow the user down just enough to confirm safely

## Component Priorities for Sprint 1
- App shell and navigation chrome
- balance card
- asset row
- quick action button
- amount keypad/input
- recipient row
- activity list item
- sheet/modal pattern
- confirmation screen pattern

## UX Guardrails
- Never lead with blockchain terminology in default mode
- Never show raw public keys unless the user opts in
- Always summarize destination, asset, fees, and ETA before send
- Make pending states feel intentional and trustworthy

## Motion Direction
- Short spring transitions
- Balance reveals and card lifts
- Minimal loading shimmer for asset rows
- No noisy or novelty animation in money movement flows
