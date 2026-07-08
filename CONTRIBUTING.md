# Contributing to FoodDel

## Workflow
1. Branch from `develop`: `feature/<name>`, `fix/<name>`, `chore/<name>`
2. Follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`)
3. Run `pnpm lint && pnpm typecheck && pnpm test` before opening a PR
4. Open a PR against `develop` using the PR template
5. Require at least 1 approving review + passing CI before merge

## Code style
- Strict TypeScript everywhere — no `any` without justification
- Feature-based architecture (see `docs/architecture`)
- Keep packages framework-agnostic where possible; app-specific glue lives in `apps/*`
- No duplicated logic — share via `packages/*`

## Commit messages
Enforced via commitlint + Conventional Commits, e.g.:
```
feat(mobile-orders): add order tracking screen
fix(admin-payments): correct refund calculation
```
