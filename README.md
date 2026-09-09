# AI E-Learning Platform

A full-stack e-learning platform with role-based dashboards for **Admins, Tutors, and Students**, featuring **AI-generated assessments** — tutors can upload a PDF/Word document or a topic title, and the platform uses OpenAI to automatically generate multiple-choice and subjective questions, assign them to students, and grade responses.

## Features

- **Role-based access control** — separate Admin, Tutor, and Student dashboards, enforced with JWT auth and middleware-level role checks.
- **AI-generated assessments** — generate MCQs and subjective questions from a topic title, or from an uploaded PDF/Word file (text is extracted server-side and sent to OpenAI).
- **Course management** — tutors/admins can create courses with an image and study material uploads.
- **Assessment assignment & submission** — tutors assign generated assessments to specific students; students submit answers; tutors review and grade.
- **Calendar** — scheduling for course-related events.
- **Admin panel** — manage users, courses, and assessments.

## Tech Stack

**Frontend**
- Angular 19 (standalone routing, Angular Material)
- TypeScript / SCSS

**Backend**
- Node.js + Express
- Sequelize ORM on MySQL
- JWT authentication, bcrypt password hashing
- OpenAI API for question generation
- Multer for file uploads, `pdf-parse` / `mammoth` for extracting text from uploaded documents

## Project Structure

```
AI-E-learning-Platform-main/
├── backend/
│   ├── index.js                # Express app entry point
│   └── src/
│       ├── config/             # DB (Sequelize) and OpenAI client config
│       ├── middlewares/        # JWT auth, role checks, file upload
│       ├── models/             # Sequelize models
│       └── routes/             # API routes (auth, courses, assessments, ai, admin, calendar)
└── frontend/
    └── src/app/
        ├── admin/ tutor/ student/   # Role-specific dashboards
        ├── auth/                    # Login / register
        ├── guards/                  # Route guards
        └── services/                # HTTP services per domain
```

## Getting Started

### Prerequisites
- Node.js 18+
- MySQL 8+
- An OpenAI API key

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env   # then fill in your DB credentials, JWT secret, and OpenAI key
npm run dev             # or: node index.js
```

The server starts on `http://localhost:5000` (or the `PORT` set in `.env`) and syncs the Sequelize models to your MySQL database on startup.

### 2. Frontend setup

```bash
cd frontend
npm install
npm start
```

The Angular dev server runs on `http://localhost:4200` by default.

### 3. Environment variables

See `backend/.env.example` for the full list. At minimum you'll need:

| Variable | Description |
|---|---|
| `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_HOST` | MySQL connection details |
| `JWT_SECRET` | Secret used to sign auth tokens |
| `OPENAI_API_KEY` | Used for AI question generation |

## API Overview

| Route | Description |
|---|---|
| `POST /api/auth/register`, `/login` | User registration & login |
| `GET/DELETE /api/auth/users` | Admin-only user management |
| `POST /api/courses` | Create a course (tutor/admin, with file upload) |
| `POST /api/ai/generate` | Generate an AI assessment from a topic (tutor/admin) |
| `POST /api/ai/generate-from-file` | Generate an AI assessment from an uploaded PDF/DOCX (tutor/admin) |
| `POST /api/ai/assign` | Assign an assessment to students (tutor) |
| `POST /api/ai/submit` | Submit student answers |
| `GET /api/admin/*` | Admin-only management endpoints |

All protected routes require an `Authorization: Bearer <token>` header.

## Roadmap / Known Limitations

- No automated test suite yet.
- File uploads are stored on local disk (`/uploads`) rather than cloud storage — fine for local dev, would need S3/Cloud Storage for production.
- No deployment pipeline configured yet.

## License

This project is for educational/portfolio purposes.
