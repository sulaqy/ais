# AIS Deployment Guide

This guide covers the first production deployment of AIS with Supabase, DeepSeek, GitHub, and Vercel.

## 1. Supabase

Create a Supabase project, then apply:

```text
supabase/migrations/0001_initial_schema.sql
```

You can run it in the Supabase SQL editor or through the Supabase CLI.

Required values:

- Project URL
- anon public key
- service role key

Use the service role key only on the server. Do not expose it in client-side code.

## 2. DeepSeek

Create a DeepSeek API key and set:

```env
DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
```

AIS asks DeepSeek to return structured JSON with:

- Chinese title
- Chinese summary
- 3 key points
- category
- tags
- importance score

## 3. Vercel

Import the GitHub repository:

```text
https://github.com/sulaqy/ais
```

Add these environment variables in Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
CRON_SECRET=
```

Deploy the project. Vercel will read `vercel.json` and call:

```text
/api/cron/fetch
```

at:

- 00:00 UTC, Beijing 08:00
- 08:00 UTC, Beijing 16:00

## 4. Manual Fetch Test

After deployment, trigger the fetch endpoint manually:

```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://YOUR_DOMAIN/api/cron/fetch
```

Expected result:

```json
{
  "fetchedCount": 1,
  "errors": []
}
```

## 5. Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

If Supabase is not configured, AIS displays demo articles so the UI remains usable.

## 6. GitHub Push Through Local Proxy

If GitHub is blocked on the current network and a local proxy is available at `127.0.0.1:7890`, configure only this repository:

```bash
git config --local http.proxy http://127.0.0.1:7890
git config --local https.proxy http://127.0.0.1:7890
```

Then push:

```bash
git push
```
