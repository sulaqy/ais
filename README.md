# AIS

AIS is a minimal public AI news stream for Chinese readers.

It aggregates English AI industry news, AI tool updates, vibe coding content, and business product updates, then uses DeepSeek to generate Chinese summaries with links back to the original English sources.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Postgres
- Vercel Cron
- DeepSeek API

## MVP Scope

- Public homepage with latest AI updates
- Category pages for industry, tools, vibe coding, and business
- Article detail pages
- RSS fetch endpoint at `/api/cron/fetch`
- Twice-daily cron schedule: 00:00 and 08:00 UTC, which maps to 08:00 and 16:00 in Asia/Shanghai
- Supabase schema in `supabase/migrations`

## Repository

GitHub:

```text
https://github.com/sulaqy/ais
```

## Local Setup

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the values:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
CRON_SECRET=
```

Without Supabase credentials, the site falls back to demo articles so the UI can still be developed locally.

## Database

Apply the migration in `supabase/migrations/0001_initial_schema.sql` to create:

- `articles`
- `fetch_logs`

The public site reads only `published` articles. The cron endpoint uses `SUPABASE_SERVICE_ROLE_KEY` on the server to insert fetched articles.

## Deployment

See `docs/deployment.md` for the Supabase, DeepSeek, and Vercel deployment checklist.

## Cron

Vercel reads the schedule from `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/fetch",
      "schedule": "0 0,8 * * *"
    }
  ]
}
```

Set `CRON_SECRET` in Vercel and send it as a bearer token if you trigger the endpoint manually.
