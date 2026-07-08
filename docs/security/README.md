# Security

## Checklist (to implement)
- [ ] Row Level Security enabled on every table
- [ ] Least-privilege RLS policies per role (customer, restaurant, rider, admin)
- [ ] Supabase Auth with email/phone + social providers
- [ ] Secrets managed via environment variables / Vercel & EAS secrets (never committed)
- [ ] Rate limiting on edge functions
- [ ] Input validation via Zod at every boundary
- [ ] Audit logging for admin actions
