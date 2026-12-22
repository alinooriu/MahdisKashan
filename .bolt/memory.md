# Project memory

## Product intent & audience

- Vite + React project using Supabase (backend, RLS security policies) and a Gemini API integration.
- Persian-speaking user; UI likely targets Persian (RTL) audience.

## Brand personality & voice

- User communicates in Persian; assistant responses in Persian.

## Visual design & UX direction

- (No design signals yet.)

## Decisions, constraints & rationale

- Source is pushed to GitHub; `.env` is gitignored and must never be committed. Only `.env.example` (placeholder values only) is tracked.
- Secrets belong in GitHub Secrets (or local `.env`), never in files or git history.
- `node_modules`, `dist`, `build` are excluded via `.gitignore`.
- Supabase relies on anon key + row-level security; anon key alone treated as non-secret, but real Gemini key must stay out of the repo.
- Pending offer: audit git history to confirm no sensitive files were committed earlier.

## Open questions & assumptions

- Has any sensitive file been committed in git history? (User has not yet requested the audit.)
- Gemini API key handling: assume user stores the real key locally / in GitHub Secrets — this is an assumption, unconfirmed.