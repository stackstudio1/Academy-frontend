# MindWash AI Academy Website & Management Platform

> **Live Production Domain:** [https://mindwash.ai](https://mindwash.ai)  
> **Parent Company:** [MindWash AI](https://mindwashai.com)  
> **Tagline:** Learn AI. Build Skills. Create Impact.  
> **Founder & Principal Instructor:** Abhishek Sharma, MSc in Artificial Intelligence & Machine Learning  

---

## 1. Overview

MindWash AI Academy is the dedicated education and training division of MindWash AI. This application is a production-ready, full-stack web application designed for enterprise L&D procurement, university academic partnerships, and individual professional development.

### Core Architecture & Technologies
- **Runtime:** Node.js (v20+) with TypeScript
- **Backend:** Express 4 server (`server.ts`) hosting RESTful APIs, rate-limiting, honeypot spam protection, dynamic XML sitemaps, and `robots.txt`
- **Frontend:** React 19, Vite 8, Tailwind CSS v4, Lucide React, accessible semantic HTML5
- **Persistence:** Atomic JSON storage (`./data/database.json`) with transactional file-locking and seed data fallback, ready for PostgreSQL connectivity
- **Authentication:** Native Node `crypto.scryptSync` password hashing, timing-safe equality verification, HMAC session tokens, and brute-force throttling

---

## 2. Key Routes & Capabilities

### Public Marketing & Academic Pages
- `/` — Homepage with hero architecture composition, 3 audience pathways, pedagogy flow, featured programmes, sample projects, founder profile, and FAQs
- `/about` — Academy purpose, founder credentials, relationship to MindWash AI, and pedagogical constitution
- `/programmes` — 12-programme interactive catalogue with search, multi-factor filtering (Subject, Level, Audience, Mode), and shareable URL parameters
- `/programmes/:slug` — Individual syllabus pages detailing 5-8 modules, learning outcomes, exercises, sample projects, and direct enquiry modal binding
- `/corporate-training` — Role-based enterprise tracks, 6-stage delivery process, and proposal request forms
- `/college-training` — Higher education workshops, faculty development programmes (FDP), 6 sample outlines, and institutional enquiry forms
- `/workshops` — Workshop catalogue separated into on-request formats, events calendar, and cohort interest registration
- `/workshops/:slug` — Workshop format agenda, trainer details, outcomes, and registration
- `/learning-paths` — 3 structured multi-stage career roadmaps without inflated placement claims
- `/projects` — 6 practical sample learning projects clearly labeled
- `/resources` — 4 original articles with reading times, key takeaways, and author attribution
- `/resources/:slug` — Individual article view with Schema.org `Article` structured data
- `/contact` — Verified contact channels, parent company links, and general enquiry submission
- `/privacy` & `/terms` — Starter legal terms and honest enquiry data collection policies
- `/sitemap.xml` & `/robots.txt` — Dynamic search engine discovery endpoints excluding admin routes

### Protected Administrative Portal
- `/admin/login` — Secure faculty login with brute-force throttling (max 5 failed attempts locks for 15 minutes)
- `/admin` — Complete dashboard:
  - View, search, and filter enquiries by status (`New`, `Contacted`, `Proposal Sent`, `Closed`) and type
  - View workshop cohort interest registrations
  - Update enquiry statuses and append timestamped internal academic notes
  - Export enquiries to CSV with formula injection defense (escaping `=`, `+`, `-`, `@`)
  - Toggle publication visibility for programmes, workshops, and articles
  - Update public contact routing and academy settings

---

## 3. Getting Started & Development

### Prerequisites
- Node.js $\ge$ 20.x
- npm $\ge$ 10.x

### Commands
```bash
# Install dependencies
npm install

# Start full-stack development server (Express + Vite middlewares on port 3000)
npm run dev

# Run TypeScript typechecks
npm run lint

# Build frontend production bundle to ./dist
npm run build

# Start production server
npm run start
```

---

## 4. Default Admin Credentials

Upon initial database initialization, a default administrator account is generated:
- **Email:** `admin@mindwash.ai`
- **Initial Password:** `MindWash@2026` (or the value set in `ADMIN_INITIAL_PASSWORD`)

> **Action required before public launch:** Log into `/admin` and change your password, or set `ADMIN_INITIAL_PASSWORD` and `ADMIN_SESSION_SECRET` in your hosting environment variables.

---

## 5. Deployment Guide (Replit / Cloud Run / VPS)

This is a **full-stack Node.js application**. Do **not** deploy only the `dist` folder to static web hosts (e.g., GitHub Pages) as the backend API routes, form persistence, and admin authentication require the Node runtime (`server.ts`).

### Replit Deployment
1. Ensure the run command is configured as `npm run dev` (for development) or `npm run build && npm run start` (for production deployment).
2. Configure environment variables in Replit Secrets:
   - `ADMIN_SESSION_SECRET`: A long 32-character random string.
   - `ADMIN_EMAIL`: Your primary admin address.
   - `ADMIN_INITIAL_PASSWORD`: A secure password.
   - `APP_URL`: Set to `https://mindwash.ai`.

### Custom Domain Configuration for `mindwash.ai`
1. In your hosting platform's domain settings, enter `mindwash.ai`.
2. Add the exact DNS CNAME or A records provided by your host in your domain registrar (e.g., Cloudflare, Namecheap, Google Domains).
3. Ensure HTTPS is enforced with an automated SSL certificate.
4. Set up an automatic 301 redirect from `www.mindwash.ai` to `mindwash.ai`.
5. Submit `https://mindwash.ai/sitemap.xml` to Google Search Console.

---

## 6. Email Notification Configuration

When a visitor submits an enquiry, the system generates a unique reference number (e.g., `MW-CORP-2026-X8F1`) and stores the record immediately in `./data/database.json`.

If SMTP credentials are not configured, the application:
1. Keeps the enquiry saved and marks its notification status as `unconfigured_logged`.
2. Displays an honest confirmation message to the user that their request has been registered and assigned a reference.
3. Does **not** falsely claim an email was sent.

To enable automated outbound emails, configure the following environment variables:
```env
SMTP_HOST="smtp.mailgun.org"
SMTP_PORT=587
SMTP_USER="postmaster@mindwash.ai"
SMTP_PASS="your_smtp_key"
EMAIL_FROM="admissions@mindwash.ai"
```

---

## 7. Backup and Data Preservation

All enquiries, publications, and settings are saved in `./data/database.json`.
- **Backup:** Periodically download or copy the `./data` directory.
- **Restore:** Place an existing `database.json` file inside `./data/` and restart the server.

---

## 8. Pre-Launch Owner Verification Checklist

- [ ] Confirm and replace the default admin password in `/admin`.
- [ ] Review `/privacy` and `/terms` content with legal counsel.
- [ ] Connect custom domain `https://mindwash.ai` with valid SSL certificate.
- [ ] Verify outbound email credentials (if automated delivery is desired).
- [ ] Submit `/sitemap.xml` to search engines.
