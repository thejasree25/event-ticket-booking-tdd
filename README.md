# Eventra — Event Ticket Booking System

Eventra is a full-stack event discovery and ticket booking application developed as part of a Test-Driven Development (TDD) kata. It allows customers to browse upcoming events, register and log in, book tickets, and view their bookings. Administrators can manage events and ticket availability.

The application uses React and TypeScript for the frontend, Node.js and Express for the backend, and MySQL for database storage.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Test-Driven Development](#test-driven-development)
- [Security Considerations](#security-considerations)
- [AI Usage](#ai-usage)
- [Project Limitations](#project-limitations)
- [Project Demo Video](#project-demo-video)

## Project Overview

Eventra provides an interface for discovering events and a backend API for handling authentication, event management, and ticket bookings.

The project was developed with an emphasis on clean code, RESTful API design, input validation, database integration, automated testing, and iterative development.

## Features

### Customer Features

- User registration and login.
- Password hashing for account security.
- JWT-based authentication.
- Browse and discover available events.
- View event details and ticket availability.
- Book tickets for events.
- View personal booking information.

### Administrator Features

- Access protected administrative functionality.
- Create and manage events.
- Update event information and ticket availability.
- Manage event listings through the backend API.

### Technical Features

- React-based single-page application.
- TypeScript for frontend development.
- Responsive styling using Tailwind CSS.
- RESTful backend API using Express.
- MySQL database integration.
- Authentication middleware for protected endpoints.
- Input validation and error handling.
- Automated tests for selected application behaviour.
- TDD-oriented development workflow.

> Feature availability depends on the implemented and tested code in the repository. Verify each feature before presenting it as complete.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| API | REST |
| Testing | Project-configured test framework and test scripts |
| Version Control | Git, GitHub |

## Project Structure

```text
event-ticket-booking/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── db.js
│   │   └── server.js
│   ├── package.json
│   └── ...
├── prompts/
│   └── AI conversation history files
├── README.md
└── .gitignore
```

The structure above is representative. Keep the directory and file names consistent with the actual repository.

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) — a version supported by the project.
- npm — included with Node.js.
- [MySQL](https://dev.mysql.com/downloads/) — a running MySQL server.
- [Git](https://git-scm.com/) — for cloning the repository.

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/thejasree25/event-ticket-booking-tdd.git
cd event-ticket-booking-tdd
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure the Backend Environment

Create a `.env` file in the backend directory using the variable names expected by your code.

For example, if these names match your implementation:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=eventra
JWT_SECRET=replace_with_a_secure_random_secret
```

Replace the example values with your local configuration. Do not commit your real database password, JWT secret, or other credentials.

If your project uses different environment variable names, use the names defined in your backend source code.

### 4. Set Up the Database

Start your MySQL server and create the database using the name configured in your environment file.

```sql
CREATE DATABASE eventra;
```

Run the SQL schema or migration scripts included in the repository, if provided.

Ensure the required tables, relationships, and constraints are created before starting the application. The database configuration and schema must match the backend implementation.

### 5. Install Frontend Dependencies

Open another terminal from the repository root:

```bash
cd frontend
npm install
```

Configure any frontend environment variables required by the application. For example, if the frontend reads `VITE_API_BASE_URL`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Use the actual variable name and API URL expected by your frontend.

## Running the Application

Start the backend in one terminal:

```bash
cd backend
npm run dev
```

If the backend does not define a `dev` script, use the start command specified in `backend/package.json`.

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite in the terminal, commonly:

```text
http://localhost:5173
```

The backend and frontend ports may differ depending on your configuration.

## Testing

Run the tests using the scripts defined in the respective `package.json` files.

For example, if the backend and frontend both define a `test` script:

Backend:

```bash
cd backend
npm test
```

Frontend:

```bash
cd frontend
npm test
```

Use the test commands actually configured in your repository. If a command is not defined, check the available scripts before running it.

### Test Coverage

Tests should be documented according to the actual test files and results.

Areas to verify include:

- Registration input validation.
- Ticket quantity validation.
- Authentication and protected routes.
- Event listing and event details.
- Booking creation and booking validation.
- Administrative event management.
- Database and API error handling.

**Test results:** Report the actual number of passing and failing tests from your final test run. Do not treat the areas listed above as tested unless corresponding tests exist and pass.

## Test-Driven Development

The project follows a TDD-oriented workflow where applicable:

1. **Red:** Write a test that describes the expected behaviour and observe it fail.
2. **Green:** Implement the minimum code needed to make the test pass.
3. **Refactor:** Improve the implementation while keeping the tests passing.

Git history should reflect the development process accurately. Commit messages should describe the real changes made, and test-related commits should correspond to actual tests or test-driven changes.

Example commit message formats:

```text
test: add registration validation tests
feat: validate registration inputs
test: cover ticket quantity validation
fix: reject invalid ticket quantities
refactor: simplify input validation
```

These are examples only. Do not recreate historical commits or claim TDD cycles that did not occur.

## Security Considerations

- Passwords should be hashed rather than stored as plain text.
- Protected API endpoints should validate authentication and authorization.
- Administrative operations should be restricted to authorized administrators.
- Secrets and credentials should be stored in environment variables.
- User input should be validated on the server.
- Database queries should use parameterized statements or safe query methods.
- Error responses should avoid exposing sensitive implementation details.

These are security expectations, not a claim that every item has been independently audited.

## AI Usage

AI tools were used as development assistance during the project, where applicable, for tasks such as understanding requirements, exploring implementation approaches, debugging, improving code, and developing tests.

The developer remains responsible for reviewing generated suggestions, integrating appropriate changes, and validating the application through code inspection and testing.

AI assistance should be documented honestly and in accordance with the assessment instructions.

### AI Conversation History

If the assessment requires complete AI conversation histories, include the original, unedited conversation exports in the root-level `prompts/` directory.

Example:

```text
prompts/
├── conversation-01.md
├── conversation-02.md
└── ...
```

Use the actual files you have exported. Do not submit summaries as substitutes for complete conversation histories, and do not claim that the history is complete unless all required conversations are included. Follow the assessment's instructions for any permitted redactions.

## Project Limitations

- The application requires a correctly configured MySQL database.
- Local execution requires the backend and frontend to be started separately unless a combined startup script is configured.
- The available functionality depends on the implemented routes, validation, and user interface.
- Deployment and production configuration should be completed and verified separately if required.

Update this section to reflect any additional known limitations in the final implementation.

## Before Submission

- [ ] Confirm the repository can be cloned and installed.
- [ ] Verify environment variable names and database configuration.
- [ ] Confirm the application starts successfully.
- [ ] Run the available backend and frontend tests.
- [ ] Replace unverified test claims with actual results.
- [ ] Add genuine application screenshots if required.
- [ ] Include the required AI conversation exports in `prompts/`.
- [ ] Confirm `.env` files and credentials are excluded from Git.
- [ ] Verify the README commands against the actual project.
- [ ] Test the demo video link in a private browser window.

## Project Demo Video

Watch the recorded demonstration of the Eventra Event Ticket Booking System:

[**Watch the Eventra Project Demo Video**](https://docs.google.com/videos/d/19XndNyu-xZrnR9QryNQua3BkSa5T5gM9G6w5_Pw8SmE/play?usp=sharing)

Make sure the video is accessible to the intended reviewers. If access is restricted, update its sharing permissions to allow anyone with the link to view it, where permitted by your account settings.

---

**Repository:** [Eventra — Event Ticket Booking System](https://github.com/thejasree25/event-ticket-booking-tdd)
