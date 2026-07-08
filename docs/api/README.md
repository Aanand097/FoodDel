# API

FoodDel does not run a custom backend server — API access is via:
- Supabase auto-generated REST/PostgREST API
- Supabase Edge Functions (`supabase/edge-functions`) for custom server logic
- `packages/api` — typed client wrappers consumed by both apps

Document each edge function and RPC here as it is implemented.
