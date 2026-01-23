create extension if not exists pgcrypto;

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  name text not null,
  industry text,
  employee_count int,
  primary_contact_name text,
  primary_contact_email text,
  primary_contact_phone text,
  address text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  client_id uuid not null references public.clients(id) on delete cascade,
  title text not null default 'IT & Security Assessment',
  scope text,
  assessor_name text,
  status text not null default 'draft',
  started_at timestamptz default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessment_answers (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  question_id text not null,
  answer_value text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(assessment_id, question_id)
);

create table if not exists public.assessment_evidence (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  question_id text,
  file_path text not null,
  file_name text,
  content_type text,
  size_bytes bigint,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_reports (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  summary_json jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  entity text not null,
  entity_id uuid,
  action text not null,
  detail jsonb,
  created_at timestamptz not null default now()
);

alter table public.clients enable row level security;
alter table public.assessments enable row level security;
alter table public.assessment_answers enable row level security;
alter table public.assessment_evidence enable row level security;
alter table public.assessment_reports enable row level security;
alter table public.audit_log enable row level security;

create policy "clients_owner" on public.clients
for all using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);

create policy "assessments_owner" on public.assessments
for all using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);

create policy "answers_via_assessment" on public.assessment_answers
for all using (
  exists(select 1 from public.assessments a where a.id = assessment_id and a.owner_user_id = auth.uid())
) with check (
  exists(select 1 from public.assessments a where a.id = assessment_id and a.owner_user_id = auth.uid())
);

create policy "evidence_via_assessment" on public.assessment_evidence
for all using (
  exists(select 1 from public.assessments a where a.id = assessment_id and a.owner_user_id = auth.uid())
) with check (
  exists(select 1 from public.assessments a where a.id = assessment_id and a.owner_user_id = auth.uid())
);

create policy "reports_via_assessment" on public.assessment_reports
for all using (
  exists(select 1 from public.assessments a where a.id = assessment_id and a.owner_user_id = auth.uid())
) with check (
  exists(select 1 from public.assessments a where a.id = assessment_id and a.owner_user_id = auth.uid())
);

create policy "audit_owner" on public.audit_log
for all using (auth.uid() = owner_user_id) with check (auth.uid() = owner_user_id);
