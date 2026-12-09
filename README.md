# GATE PYQ Lab

A minimal, Apple-inspired full-stack GATE CSE learning and Previous Year Question (PYQ) practice platform built with React, Vite, Tailwind CSS, Node.js, Express, Mongoose, MongoDB Atlas, and the Google Gemini API.

## Features

- **Restrained Apple-Inspired UI**: Clean light & dark modes, translucent navigation bar (`macOS` desktop toolbar + `iPhone`-style mobile bottom tab bar), rounded cards, and distraction-free typography.
- **Complete 11-Subject GATE CSE Syllabus**: `Subject → Topic → Subtopic` expandable hierarchy for all 11 GATE CSE subjects, with **DBMS** fully populated with curated notes and verified PYQs from 2018 onwards.
- **Concise Concept Revision + Expandable Deep Explanations**: Short, high-yield GATE summaries with `[Explore in detail ↓]` deep-dive sections and optional **"Ask AI to explain more"** powered by the Gemini API.
- **Verified PYQ Practice (Topic-wise & Year-wise)**: One-question-at-a-time interface supporting `MCQ`, `MSQ`, and `NAT` formats. Answers and step-by-step explanations are never exposed before submission.
- **Persistent MongoDB Atlas Progress**: JWT authentication (`httpOnly` cookies + `bcryptjs`) with all attempts, accuracy, time taken, topic completion, revision bookmarks, and last studied subtopic persisted in MongoDB Atlas.

## Project Structure

```
gate/
├── .env.example
├── package.json
├── backend/
│   └── src/
│       ├── config/db.js
│       ├── middleware/auth.js
│       ├── models/         # Users, Subjects, Topics, Subtopics, LearningNotes, Questions, Attempts, Bookmarks, TopicProgress
│       ├── routes/         # authRoutes, curriculumRoutes, learningRoutes, practiceRoutes, progressRoutes
│       ├── seed/           # syllabusData, dbmsNotesData, dbmsQuestionsData, seedDatabase.js
│       ├── services/geminiService.js
│       └── server.js
└── frontend/
    └── src/
        ├── api/client.js
        ├── context/AuthContext.jsx
        └── components/     # AuthScreen, Navbar, HomeView, SubjectView, LearningView, PyqPractice, YearWiseView, RevisitView
```

## Setup & Running Locally

### 1. Configure Environment Variables

Copy `.env.example` to `.env` in the project root (or `backend/.env`) and fill in your credentials:

```bash
cp .env.example .env
```

Required variables:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `JWT_SECRET`: A strong random secret for signing JWTs
- `GEMINI_API_KEY`: Your Google Gemini API key (optional for curated DBMS notes; required for "Ask AI to explain more" and auto-generating notes for other subtopics)
- `PORT`: Backend port (default `5000`)
- `CLIENT_URL`: Frontend URL (default `http://localhost:5173`)

### 2. Install Dependencies

```bash
npm run install:all
```

### 3. Seed MongoDB Atlas

Populate all 11 GATE CSE subjects, syllabus hierarchy, curated DBMS notes, and verified GATE DBMS PYQs (2018 onwards):

```bash
npm run seed
```

### 4. Start Development Servers

Run the backend and frontend in separate terminals:

```bash
# Terminal 1 (Backend on http://localhost:5000)
npm run dev:backend

# Terminal 2 (Frontend on http://localhost:5173)
npm run dev:frontend
```

Open `http://localhost:5173` in your browser, create an account, and start revising.
