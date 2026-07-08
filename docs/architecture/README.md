# Architecture

## Overview
FoodDel is a Turborepo monorepo containing two applications (mobile, admin) and
a set of shared packages. It follows feature-based, modular, clean-architecture
principles so new verticals (grocery, pharmacy, parcel, ride booking) can be
added without restructuring the codebase.

## High-level diagram
```
apps/
  mobile   -> Expo Router app (customer, restaurant, rider experiences)
  admin    -> Next.js admin dashboard
packages/
  ui, theme, hooks, services, api, database, validation,
  types, constants, utils, assets, config
supabase/
  Postgres schema, RLS policies, edge functions, storage
```

## Principles
- Feature-based architecture per module (components/screens/hooks/services/store/types/utils/constants/validation)
- Clean separation between UI, state, and data-access layers
- Strict TypeScript across the entire monorepo
- Shared packages consumed by both apps to avoid duplication
