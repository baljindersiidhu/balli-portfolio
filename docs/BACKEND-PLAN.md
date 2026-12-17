# Phase 2 — Spring Boot backend (plan only, not implemented)

Goal: store enquiries in your own database and manage them from a private admin dashboard, without complicating the public site.

## Architecture

```
Browser (React, Vercel)
   │  POST /api/inquiries        (public, rate-limited)
   │  /api/admin/**              (JWT, ADMIN role)
   ▼
Spring Boot 3 API  (Render / Railway / Fly.io / a small VPS)
   ├─ Spring Web       REST controllers
   ├─ Spring Security  JWT auth for /api/admin/**
   ├─ Spring Data JPA  + Flyway migrations
   ├─ Bean Validation  same rules as the front-end form
   └─ Mail (optional)  notify panjabicoder@gmail.com on each new enquiry
   ▼
PostgreSQL (Neon / Supabase / Railway)
```

## Data model

```sql
inquiry(
  id            uuid primary key,
  full_name     varchar(120) not null,
  business_name varchar(160) not null,
  email         varchar(254) not null,
  website       varchar(255),
  industry      varchar(60)  not null,
  budget        varchar(60)  not null,
  message       text         not null,
  status        varchar(20)  not null default 'NEW',  -- NEW, CONTACTED, MOCKUP_SENT, WON, LOST, SPAM
  source_path   varchar(255),                          -- page the form was sent from
  created_at    timestamptz  not null default now(),
  updated_at    timestamptz  not null default now()
)
admin_user(id, email unique, password_hash /* BCrypt */, role, created_at)
```

## Endpoints

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/inquiries` | public | Create an enquiry (validated, honeypot checked, rate-limited per IP) |
| POST | `/api/auth/login` | public | Email + password → short-lived JWT (httpOnly cookie preferred) |
| GET | `/api/admin/inquiries?status=&q=&page=&size=` | ADMIN | List and filter enquiries |
| GET | `/api/admin/inquiries/{id}` | ADMIN | Detail |
| PATCH | `/api/admin/inquiries/{id}` | ADMIN | Update `status` (and notes) |
| GET | `/api/admin/stats` | ADMIN | Basic analytics: counts by status, industry, budget, per week |

## Connecting the current front end

The form is already isolated in `src/components/ui/ContactForm.jsx`, and every value it sends has a `name`. Switching is a small change:

1. Add `VITE_API_URL` to the env.
2. In `onSubmit`, when `VITE_API_URL` is set, `POST` JSON to `${VITE_API_URL}/api/inquiries` instead of Formspree. Keep Formspree as the fallback while you test.
3. Configure CORS in Spring to allow only your domain (and the Vercel preview domain).
4. The success, error and duplicate-submission handling stays exactly as it is.

The admin dashboard should be a **separate** app (for example `admin.your-domain.com`, also React + Vite) so the public site never ships admin code. Routes: `/login`, `/inquiries` (table with status filter and search), `/inquiries/:id`, `/stats`.

## Security checklist

- BCrypt password hashes. No sign-up endpoint (create the admin user with a migration or a CLI command).
- JWT in an httpOnly, Secure, SameSite=Strict cookie. Short expiry.
- Rate-limit `POST /api/inquiries` (for example with Bucket4j). Keep the honeypot and optionally verify Cloudflare Turnstile server-side.
- Validate everything server-side. Never trust the front-end validation alone.
- Secrets (`DB_URL`, `JWT_SECRET`, SMTP) live only in environment variables.
