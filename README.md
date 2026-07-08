# FoodDel

**AI-first food delivery platform.** Built as a production-grade Turborepo monorepo,
architected to expand beyond food delivery into **grocery, pharmacy, parcel, and ride
booking** without major restructuring.

## Tech Stack

| Layer            | Choice                                   |
|-------------------|-------------------------------------------|
| Language           | TypeScript (strict)                       |
| Monorepo           | Turborepo + pnpm workspaces                |
| Mobile             | Expo, React Native, Expo Router            |
| Web / Admin        | Next.js                                    |
| Backend            | Supabase (Postgres, Auth, Realtime, Storage) |
| Maps               | Google Maps                                |
| Push Notifications | Firebase Cloud Messaging                   |
| Client state        | Zustand                                    |
| Server state         | TanStack Query                             |
| Forms              | React Hook Form                            |
| Validation         | Zod                                        |
| Styling            | NativeWind / Tailwind CSS                  |
| Icons              | Lucide                                     |
| Testing            | Vitest, Jest, Playwright                   |
| CI/CD              | GitHub Actions                             |
| Deployment          | Vercel, Expo EAS, Supabase                 |

## Repository Structure

```
apps/
  mobile/       Expo Router app — Customer, Restaurant, Rider experiences
  admin/        Next.js admin dashboard
packages/
  ui/           Shared cross-platform component library
  api/          Typed API client layer
  hooks/        Shared React hooks
  services/     Shared domain/business services
  utils/        Generic utilities
  constants/    App-wide constants
  types/        Shared TypeScript types
  theme/        Design tokens
  config/       Shared ESLint/TS/Tailwind config presets
  database/     Supabase-generated types & query helpers
  validation/   Shared Zod schemas
  assets/       Shared static assets
supabase/
  migrations/, functions/, edge-functions/, seed/, storage/,
  sql/, views/, triggers/, policies/, types/
docs/
  architecture/, database/, api/, security/, testing/,
  deployment/, roadmap/, meeting-notes/, developer-guide/, prompt-library/
```

## Getting Started

### Prerequisites
- Node.js >= 20
- pnpm >= 9
- Supabase CLI (for local backend development)
- Expo CLI / EAS CLI (for mobile builds)

### Install
```bash
pnpm install
```

### Environment variables
```bash
cp .env.example .env
# fill in Supabase, Google Maps, Firebase, and payment provider keys
```

### Run everything
```bash
pnpm dev
```

### Run a single app
```bash
pnpm dev:mobile   # Expo
pnpm dev:admin    # Next.js
```

### Quality checks
```bash
pnpm lint
pnpm typecheck
pnpm test
```

## Documentation

See [`docs/`](./docs) for architecture, database schema, API, security,
testing strategy, deployment, and the product roadmap.

## Status

🚧 **Foundation phase.** This repository is a production-ready **skeleton**:
folder structure, module boundaries, and tooling are in place. Business logic,
UI, and backend implementation are intentionally not yet built — see
[`docs/roadmap/README.md`](./docs/roadmap/README.md) for what comes next.

## License

Proprietary — All rights reserved.
