# Eventra — Event Ticket Booking System

A full-stack event ticket booking application that allows users to discover events, book tickets, and manage their bookings. Administrators can create and manage events and update ticket availability.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Application Routes](#application-routes)
- [API Endpoints](#api-endpoints)
- [Booking Rules](#booking-rules)
- [Testing](#testing)
- [Test Results](#test-results)
- [Screenshots](#screenshots)
- [Test-Driven Development](#test-driven-development)
- [My AI Usage](#my-ai-usage)
- [AI Conversation History](#ai-conversation-history)
- [Security Considerations](#security-considerations)
- [Known Limitations](#known-limitations)

## Project Overview

Eventra is a full-stack Event Ticket Booking System developed as a software engineering assessment.

The application provides a user-facing interface for browsing events and booking tickets, together with an administrative interface for managing event information and ticket availability.

The project uses a React frontend, a Node.js and Express backend, and a MySQL relational database.

MySQL is used for persistent storage, including users, events, and bookings.

## Features

### User Authentication

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected endpoints for authenticated users.
- Role-based authorization for administrative operations.

### Event Discovery

- View available upcoming events.
- Search events using supported event attributes.
- Filter events using available filtering options.
- View event information, including ticket prices and availability.

### Ticket Booking

- Select the number of tickets to book.
- Validate ticket quantities.
- Check ticket availability before completing a booking.
- Prevent bookings that exceed available ticket quantities.
- Store booking information in the database.
- Maintain the ticket price associated with a booking when the booking is created.

### Booking Management

- View the authenticated user's booking history.
- Cancel eligible bookings.
- Restrict booking access to the booking owner.
- Prevent cancellation after the event has started.
- Restore ticket availability when a cancellation succeeds.
- Use database transactions to help maintain consistency during booking and cancellation operations.

### Administrative Event Management

- Restrict administrative operations to authorized administrators.
- Create events.
- Update event information.
- Delete events, subject to the application's implemented rules.
- Add tickets or update ticket availability through the supported administrative functionality.

### Validation and Error Handling

- Validate user input.
- Reject invalid ticket quantities.
- Handle unavailable events and insufficient ticket availability.
- Return appropriate HTTP status codes for API errors.
- Apply the security and request-handling middleware configured in the backend.

### User Interface

- Responsive React application.
- Event browsing and search interface.
- Ticket quantity selection.
- Booking history interface.
- Administrative interface for event management.
- Dark-themed styling and interactive UI elements.

> **Note:** The feature list above describes the intended application behavior. Before submitting, verify each feature against the current implementation and remove any feature that is not working or has not been implemented.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion

### Backend

- Node.js
- Express.js
- REST APIs
- JSON Web Tokens (JWT)
- bcrypt

### Database

- MySQL 8 or a compatible version supported by the application

### Testing and Development

- Automated tests using the test framework configured in the project
- Git and GitHub
- Visual Studio Code or another suitable code editor
- MySQL Workbench or the MySQL command-line client

## Prerequisites

Install the following software before running the application:

- Node.js 20 or a version supported by the project.
- npm.
- MySQL Server.
- Git.

Verify the Node.js and npm installations:

```bash
node --version
npm --version
```

Verify that Git is installed:

```bash
git --version
```

Ensure that the MySQL server is running before starting the backend.

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/thejasree25/event-ticket-booking-tdd.git
cd event-ticket-booking-tdd
```

If the repository URL changes, replace the URL above with the final repository URL.

### 2. Configure the Database

Start MySQL and create the application database if it does not already exist:

```sql
CREATE DATABASE IF NOT EXISTS event_ticket_booking;
```

The backend must be configured with valid MySQL connection details.

Check the backend configuration and database initialization code to confirm whether tables are created automatically or require separate initialization steps.

### 3. Configure the Backend

Open a terminal in the repository root and run:

```powershell
cd backend
Copy-Item .env.example .env
npm install
```

If `backend/.env` already exists, edit that file instead of overwriting it.

Open `backend/.env` and configure the variables using the names expected by the backend code. For example:

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=event_ticket_booking
JWT_SECRET=replace_with_a_long_random_secret
```

These are example variable names. Check the backend source code and `.env.example` to ensure that the actual variable names match.

Replace all example values with your local configuration. Do not commit real passwords, tokens, or secrets.

### 4. Install Frontend Dependencies

Open a second terminal from the repository root:

```powershell
cd frontend
npm install
```

If the frontend requires an environment file, create it using the provided example:

```powershell
Copy-Item .env.example .env
```

Only run this command if `frontend/.env.example` exists. Configure the API base URL using the variable name expected by the frontend code.

For example, if the frontend uses Vite and `VITE_API_BASE_URL`:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
```

### 5. Start the Application

Start the backend in the first terminal:

```powershell
cd backend
npm run dev
```

Start the frontend in the second terminal:

```powershell
cd frontend
npm run dev
```

Run these commands from the appropriate directories. Confirm the available scripts in each `package.json` if a command is not defined.

The default local addresses, if configured as described above, are:

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

The health-check URL is available only if the backend implements that route.

## Environment Configuration

The application uses environment variables to configure its database connection, server port, authentication secret, and frontend API URL.

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `DB_HOST` | MySQL server hostname |
| `DB_PORT` | MySQL server port |
| `DB_USER` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | Application database name |
| `JWT_SECRET` | Secret used for JWT signing and verification |
| `VITE_API_BASE_URL` | Frontend API base URL, if used by the frontend |

This table lists common example variables. Use the exact variable names supported by the project.

Do not include actual passwords, private tokens, or production secrets in this README.

## Database Setup

The application uses the `event_ticket_booking` database by default in the example configuration.

To create the database manually:

```sql
CREATE DATABASE IF NOT EXISTS event_ticket_booking;
```

Next, verify how the application initializes its tables. If the backend initializes the required schema automatically, start the backend after configuring the database. Otherwise, execute the schema or migration files supplied with the project.

### Administrator Setup

Administrator access should be granted only to an account you own and are authorized to administer.

If the application uses a `role` column in the `users` table, an existing account may be promoted using a query like the following, provided that the schema and role values match the implementation:

```sql
USE event_ticket_booking;

UPDATE users
SET role = 'admin'
WHERE email = 'your-email@example.com';
```

Replace the email with the email address of your registered account.

Verify the table name, column names, and expected role values before running this query. Do not expose account credentials in the repository.

## Application Routes

The following are example route responsibilities. Confirm the actual route paths in the frontend router before relying on them.

| Page | Purpose |
|---|---|
| Registration | Create a user account |
| Login | Authenticate an existing user |
| Events | Browse and search events |
| Event details | View event information and available tickets |
| My Bookings | View and manage personal bookings |
| Admin Dashboard | Manage events and ticket availability |

## API Endpoints

The following table describes the expected API responsibilities. Check the Express route files before submitting and update the paths or HTTP methods if the implementation differs.

| Method | Example endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Check backend health, if implemented |
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/login` | Log in a user |
| `GET` | `/api/events` | Retrieve events |
| `GET` | `/api/events/search` | Search or filter events, if implemented |
| `GET` | `/api/events/:id` | Retrieve event details, if implemented |
| `POST` | `/api/bookings` | Create a booking |
| `GET` | `/api/bookings/my-bookings` | Retrieve the current user's bookings, if implemented |
| `PATCH` | `/api/bookings/:id/cancel` | Cancel an eligible booking, if implemented |
| `POST` | `/api/admin/events` | Create an event |
| `PUT` | `/api/admin/events/:id` | Update an event |
| `DELETE` | `/api/admin/events/:id` | Delete an event |
| `PATCH` | `/api/admin/events/:id/seats` | Update ticket availability, if implemented |

These paths are illustrative, not a verified API specification. Replace them with the actual routes implemented in the project. Include only endpoints that exist and work.

## Booking Rules

The booking workflow should enforce the following rules where implemented:

1. The user must be authenticated to create a booking.
2. The requested ticket quantity must be a valid positive whole number.
3. The requested quantity must not exceed the available ticket quantity.
4. Booking creation must update the booking record and available ticket quantity consistently.
5. A user must not be able to access or cancel another user's booking.
6. Cancellation must be rejected when the booking is no longer eligible for cancellation, including after the event starts.
7. A successful cancellation must restore the associated ticket quantity exactly once.
8. Concurrent booking attempts must not cause ticket availability to become negative.

Database transactions and appropriate locking or equivalent concurrency controls should be used where necessary to preserve consistency.

## Testing

Run tests from the relevant project directory.

### Backend Tests

```powershell
cd backend
npm install
npm test
```

The backend test suite should be expanded as needed to cover authentication, event management, booking, cancellation, authorization, and database-related edge cases.

### Frontend Tests

If a frontend test script is configured:

```powershell
cd frontend
npm install
npm test
```

Check `frontend/package.json` for the exact test command. If the frontend does not have a test script, do not report frontend automated tests as passing.

### Frontend Build Check

```powershell
cd frontend
npm run build
```

A successful build checks whether the frontend compiles. It does not, by itself, prove that all user workflows work correctly.

### Manual Verification

Where supported by the implementation, verify:

- User registration and login.
- Event listing and search.
- Valid and invalid ticket quantities.
- Successful booking and insufficient-seat handling.
- Booking history for the authenticated user.
- Cancellation eligibility and seat restoration.
- Authorization restrictions for administrative operations.
- Event creation, editing, deletion, and ticket updates.
- Behavior when the database or API is unavailable.

## Test Results

Record the actual results from the final version of the project.

| Check | Result |
|---|---|
| Backend automated tests | Update with the actual result |
| Frontend automated tests | Update with the actual result, or mark not configured |
| Frontend production build | Update with the actual result |
| Manual workflow verification | Update with the actual result |

Do not mark a test as passed unless you have run it successfully against the version being submitted.

Include the test command, pass/fail counts, and any known failures where useful. If a test fails, describe the failure honestly rather than presenting it as successful.

## Screenshots

Add screenshots of the actual running application to the repository.

Suggested directory structure:

```text
screenshots/
├── events-page.png
├── login-page.png
├── booking-flow.png
├── my-bookings.png
└── admin-dashboard.png
```

Use only screenshots that you have actually captured. Remove entries for pages that do not exist or are not working.

Once the screenshots have been added, reference them here:

### Events Page

![Event listing page](screenshots/events-page.png)

### Booking Flow

![Booking flow](screenshots/booking-flow.png)

### My Bookings

![My Bookings page](screenshots/my-bookings.png)

### Admin Dashboard

![Admin dashboard](screenshots/admin-dashboard.png)

If a screenshot has not yet been created, add it before submitting or remove its reference until it is available.

## Test-Driven Development

This project assessment emphasizes Test-Driven Development (TDD).

The intended TDD cycle is:

1. **Red:** Write a test for the expected behavior and confirm that it fails for the intended reason.
2. **Green:** Implement the minimum code required to make the test pass.
3. **Refactor:** Improve the implementation while keeping the relevant tests passing.

Use small, meaningful commits that reflect the actual work performed. Where practical, keep test additions and implementation changes traceable in the Git history.

Example commit-message formats:

```text
test: cover invalid ticket quantities
feat: validate ticket quantities before booking
test: verify booking cancellation rules
fix: restore ticket availability on cancellation
test: cover event search behavior
docs: document local setup and testing
```

These are examples only. Use a commit message only when it accurately describes the changes in that commit. Do not create artificial historical commits or claim that a Red-Green-Refactor cycle occurred unless the history supports it.

## My AI Usage

I used ChatGPT as an AI coding assistant during the development of Eventra. I used it to discuss application structure, plan API endpoints, troubleshoot database and frontend issues, identify validation requirements, and develop or review automated tests.

I reviewed AI suggestions against the project requirements and my implementation, made changes where necessary, and used local testing to check application behavior. AI-generated suggestions were treated as assistance rather than automatically accepted as correct.

AI assistance helped me explore implementation approaches and troubleshoot issues. I remain responsible for the code I submit and for understanding the API design, authentication, database operations, booking and cancellation rules, and tests. I should be able to explain my implementation decisions, the issues encountered, how fixes were verified, and the limitations of the current test coverage.

The complete original AI conversation histories used during this assessment are provided in the `prompts/` directory, subject to the assessment's permitted redactions.

*Keep this description only if it accurately reflects your work and the conversation archives are actually included.*

## AI Conversation History

The `prompts/` directory is intended to contain the complete, unedited exported AI conversation histories used during this assessment.

For example:

```text
prompts/
├── README.md
├── ChatGPT_2026-12-10.txt
├── ChatGPT_2026-12-12.txt
└── ChatGPT_2026-12-13.txt
```

Use filenames that accurately identify the AI tool and date. If the assessment requires a separate file for each session, keep each session separate.

Important requirements:

- Export and include the original conversation history, not a summary.
- Include all relevant sessions used during the assessment.
- Do not replace an original export with this README or a reconstructed summary.
- Apply only the redactions permitted by the assessment instructions.
- Do not include passwords, API keys, access tokens, or other credentials.

The filenames above are examples. Replace them with the actual exports and dates. Do not claim that the archive is complete until you have verified it.

## Security Considerations

- Keep `.env` files out of Git.
- Provide `.env.example` files with placeholder values rather than real credentials.
- Use a strong, randomly generated JWT secret.
- Do not commit database passwords, API keys, or authentication tokens.
- Validate user input on the backend.
- Enforce authentication and authorization on protected endpoints.
- Use database transactions and appropriate concurrency controls for ticket booking and cancellation.
- Avoid exposing sensitive implementation details or stack traces in production error responses.

## Known Limitations

Document any incomplete functionality, failing tests, known bugs, or missing automated coverage here before submission.

Examples of areas to verify include:

- Automated integration tests for booking and cancellation.
- Concurrent booking behavior and database rollback.
- Authentication and authorization edge cases.
- Frontend error and loading states.
- Deployment configuration, if deployment is attempted.

Replace these examples with the actual limitations of the submitted version. Remove any item that does not apply, and do not claim a limitation is resolved unless you have verified the fix.

---

## Submission Checklist

Before submitting the repository, confirm the following:

- [ ] The repository contains the complete frontend and backend source code.
- [ ] The README setup instructions work on a clean local environment.
- [ ] Database configuration uses placeholders and contains no real credentials.
- [ ] The backend starts and connects to MySQL successfully.
- [ ] The frontend starts and communicates with the backend.
- [ ] The advertised features have been verified against the implementation.
- [ ] Automated tests and the frontend build have been run, with truthful results documented.
- [ ] Actual application screenshots have been added.
- [ ] The `prompts/` directory contains the required original AI conversation exports.
- [ ] The Git history accurately reflects the development work and testing performed.
- [ ] AI co-author trailers have been added to relevant commits where required by the assessment.
- [ ] No `.env` files, credentials, or private tokens are committed.
- [ ] The repository is accessible to the assessment reviewers.

**Final note:** This README documents the intended project structure and workflow. Verify all example endpoint paths, scripts, environment variable names, screenshots, test results, and feature claims against the actual repository before submitting.
