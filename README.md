# Accreditation Solutions MVP

A Next.js 14 MVP for agency accreditation workflows with Supabase, Stripe billing, and OpenAI-assisted policy generation.

## Tech stack
- Next.js 14 + TypeScript + Tailwind CSS
- Supabase (Auth, Postgres, Storage)
- Stripe Billing subscriptions
- OpenAI policy analysis/generation endpoint

## Features implemented
1. Agency signup/login (`/signup`, `/login`)
2. Protected dashboard (`/dashboard` guarded by middleware)
3. Policy upload endpoint for PDF/DOCX (`/api/upload-policy`)
4. Standards import endpoint from `data/calea_standards_seed.csv` (`/api/import-standards`)
5. Readiness dashboard widget (`/api/readiness`)
6. Missing standards list (`/api/missing-standards`)
7. Policy generation endpoint (`/api/generate-policy`)
8. Stripe checkout endpoint (`/api/create-checkout-session`)

## Setup

### 1) Install
```bash
npm install
```

### 2) Create `.env.local`
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000

NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...

OPENAI_API_KEY=sk-...
```

### 3) Supabase schema
Run in Supabase SQL editor:

```sql
create table if not exists calea_standards (
  standard_id text primary key,
  chapter text,
  title text,
  description text
);

create table if not exists agency_policies (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid,
  file_name text not null,
  storage_path text not null,
  extracted_text text,
  created_at timestamptz default now()
);

create table if not exists policy_standard_mappings (
  id uuid primary key default gen_random_uuid(),
  policy_id uuid references agency_policies(id) on delete cascade,
  standard_id text references calea_standards(standard_id),
  confidence numeric,
  created_at timestamptz default now()
);
```

Create a public/private storage bucket named `policies`.

### 4) Import standards
Start the app and call:
```bash
curl -X POST http://localhost:3000/api/import-standards
```

### 5) Run
```bash
npm run dev
```

Visit `http://localhost:3000`.
