# Eventra — Event Ticket Booking System

A full-stack event discovery and ticket booking SPA built for the TDD Kata. The frontend uses React, TypeScript, Tailwind CSS and Framer Motion; the REST API uses Node.js, Express and MySQL. MySQL is used intentionally because the assessment setup requested MySQL rather than MongoDB.

## Features

- Customer registration/login with bcrypt password hashing and JWT bearer authentication.
- Public upcoming-event list and search by event name/code, category, venue, date range and price range (`GET /api/events/search`).
- Admin-only create, update, delete and add-seats operations.
- Transactional ticket booking with row locks, integer ticket validation, availability checks and price snapshots.
- User-scoped booking history; cancellation only by the owner, only before event start, once only, and with tickets returned atomically.
- Unique event codes, clear HTTP errors, request validation, Helmet, CORS and auth rate limiting.
- Responsive dark UI, animated event cards, filter controls, ticket quantity modal, admin studio and booking history.
- Backend unit tests for ticket count validation.

## Requirements

- Node.js 20+ and npm
- MySQL 8+ running locally

## Setup

### 1. Database

The backend creates the `event_ticket_booking` database and tables on startup. In MySQL Workbench, ensure your local MySQL server is running. The example configuration uses `root` and `MySQL@1234` as requested; change these values if they do not match your local MySQL account.

```sql
CREATE DATABASE IF NOT EXISTS event_ticket_booking;
```

### 2. Backend API

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

On Windows PowerShell, if `cp` is unavailable, use `Copy-Item .env.example .env`. Edit `.env` to set your MySQL host/user/password and a long random `JWT_SECRET`. API base URL: `http://localhost:5000/api`. Health check: `http://localhost:5000/api/health`.

### 3. Frontend

Open another terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

## Admin account

Public registration creates customer accounts only. To promote your own account, register normally, then run the following SQL in MySQL Workbench:

```sql
USE event_ticket_booking;
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

Sign out and sign in again so the new JWT contains the admin role. Never expose admin registration publicly.

## API overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register customer |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/events` | Public | Upcoming events |
| GET | `/api/events/search?q=&category=&venue=&from=&to=&minPrice=&maxPrice=` | Public | Search/filter upcoming events |
| POST | `/api/events` | Admin | Create event |
| PUT | `/api/events/:id` | Admin | Update event |
| DELETE | `/api/events/:id` | Admin | Delete event without booking history |
| POST | `/api/events/:id/book` | Authenticated | Book tickets; body `{ "tickets": 2 }` |
| POST | `/api/events/:id/add-seats` | Admin | Add seats; body `{ "seats": 50 }` |
| GET | `/api/bookings/me` | Authenticated | Own booking history |
| POST | `/api/bookings/:id/cancel` | Booking owner | Cancel before event starts |

Use `Authorization: Bearer <token>` on protected endpoints. Event categories are `concert`, `conference`, `sports`, `theatre`, `workshop`, and `other`.

## Tests and build

```bash
cd backend
npm install
npm test
```

```bash
cd frontend
npm install
npm run build
```

The included automated test currently covers the ticket-count validation rule. For a production submission, expand this into database-backed integration tests for authentication, duplicate event codes, concurrent bookings, ownership, cancellation and seat restoration. Keep test results from your own environment in the submission; do not claim a test passed unless you ran it.

## Screenshots

Add screenshots captured from your running app to `screenshots/` and embed them here before submitting. Example: `![Event discovery](screenshots/discover.png)`.

## My AI Usage

I used ChatGPT as an AI coding assistant to help plan the API structure, draft initial application scaffolding and UI styles, identify validation and transaction requirements, and prepare a starter test. I reviewed and integrated the generated code, and I am responsible for understanding, testing, and correcting the final implementation. AI suggestions are a starting point: I must verify the database behavior, run the API and frontend locally, test edge cases, and explain the implementation in an interview.

## TDD and Git history

Use a Red-Green-Refactor workflow: write a failing test, implement the smallest change to pass, refactor, and commit each meaningful step. This generated starter does not manufacture historical commits. Create your own fresh repository and make honest commits as you work; include the required AI co-author trailer on commits where AI was used, following the assessment's exact format.

## AI prompts archive

Place the complete, unedited export of every AI conversation used for this assessment in `prompts/`. This README does not substitute for the original chat export. Add your actual export before submitting.

## Security notes

- `.env` is intentionally ignored and should never be committed.
- Change `JWT_SECRET` before deployment.
- The requested database password is supplied only as a local setup default in `.env.example`; use environment variables and your own credentials in real deployments.
- Configure production CORS, TLS, backups, monitoring and payment processing before public deployment.
