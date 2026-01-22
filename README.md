# Nasru Assess (MVP)

Guided IT & cybersecurity assessments with instant branded PDF reports.

## Setup
```bash
npm install
npm run dev
```

## Supabase
1) Create project in Supabase  
2) Run `supabase/schema.sql` in SQL Editor  
3) Storage → create bucket `evidence` (private)  
4) Auth → create your team users (email/password)

## Environment
Create `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=YOUR_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

## Deploy (Vercel)
- Import GitHub repo in Vercel
- Add env vars in Vercel (same as above)
- Deploy

## GitHub (CLI)
```bash
git init
git add .
git commit -m "Initial commit - Nasru Assess MVP"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nasru-assess.git
git push -u origin main
```
