# ApplyZen - AI-Assisted Job Application Platform

ApplyZen is a full-stack MVP designed to streamline the job application process using AI. It features job tracking, resume matching, and automated summaries.

## Tech Stack

**Frontend**: React, Vite, TypeScript, Tailwind CSS, Framer Motion, Zustand.
**Backend**: Node.js, Express, PostgreSQL, Prisma, OpenAI API.

## Prerequisites

- Node.js (v18+)
- PostgreSQL (Running locally or hosted)
- OpenAI API Key

## Setup Instructions

### 1. Database Setup
Ensure you have a MongoDB instance running (local or Atlas).
The connection string should be updated in the `.env` file.

### 2. Backend Setup
Navigate to the `backend` directory:
```bash
cd backend
```

**Install Dependencies:**
```bash
npm install
```

**Configuration:**
Create a `.env` file in the `backend` folder (or use the provided template) and populate it:
```env
PORT=3000
DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.mongodb.net/applyzen?retryWrites=true&w=majority"
JWT_SECRET="super-secret-key"
OPENAI_API_KEY="sk-..."
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
GOOGLE_REDIRECT_URI="http://localhost:3000/api/auth/google/callback"
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."
GITHUB_REDIRECT_URI="http://localhost:3000/api/auth/github/callback"
```

**Generate Prisma Client:**
```bash
npx prisma generate
```
*(MongoDB does not require `prisma migrate` like SQL databases. Ensure the DB user has read/write permissions.)*

**Start Server:**
```bash
npm run dev
```
The backend will run on `http://localhost:3000`.

### 3. Frontend Setup
Navigate to the `frontend` directory:
```bash
cd frontend
```

**Install Dependencies:**
```bash
npm install
```

**Start Development Server:**
```bash
npm run dev
```
The frontend will run on `http://localhost:5173`.

## Features
- **OAuth Login**: Google & GitHub integration.
- **Onboarding**: Capture career preferences and resume.
- **Dashboard**: Track job stats and see AI-recommended jobs.
- **Job Management**: Add jobs manually, view AI match scores, and approve/ignore matches.
- **Application Tracker**: Kanban-style status tracking.
- **Profile**: Manage settings.

## Folder Structure
- `backend/src`: API logic, Prisma schema.
- `frontend/src`: React components, pages, store.

---
**Note**: This is an MVP. Some features like file upload storage and full third-party scraping are stubbed or simplified for local demonstration.
