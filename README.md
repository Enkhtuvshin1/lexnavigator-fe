# LegalIdea — Frontend

A modern web application that helps users explore Mongolian legal information, consult on legal matters through a conversational interface, and navigate legal references — built for both general users and legal professionals.

## Overview

LegalIdea FE is a React + TypeScript single-page application. It connects to the [LegalIdea backend API](../legalidea-BE) to provide authentication, case-based chat sessions, law article browsing, and user profile management.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| UI components | shadcn/ui (Radix UI primitives) |
| Routing | React Router v6 |
| Forms | React Hook Form + Zod |
| Server state | TanStack Query v5 |
| Notifications | Sonner |
| Testing | Vitest + Testing Library, Playwright (e2e) |

## Features

- **Authentication** — Sign up and sign in with JWT-based session management
- **Role-based access** — Separate flows for general users and lawyers (bar number, specialization, law firm)
- **Case chat** — Create and continue legal consultation sessions with AI-assisted responses
- **Law browser** — Browse law categories and read full article content
- **Law search** — Full-text search across Mongolian legal articles
- **Reference panel** — View cited law references alongside AI responses
- **Protected routes** — All sensitive views require an active session
- **Disclaimer banner** — Visible legal disclaimer on all AI-generated content

## Getting Started

### Prerequisites

- Node.js 18 or higher
- The [LegalIdea backend](../legalidea-BE) running locally on port `8000`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/legalidea-FE.git
cd legalidea-FE

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

Open `.env` and set the backend URL:

```env
VITE_API_URL=http://localhost:8000
```

### Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Base URL of the LegalIdea backend API | `http://localhost:8000` |

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── components/        # Shared and UI components
│   └── ui/            # shadcn/ui component library
├── contexts/          # React context providers (auth)
├── hooks/             # Custom React hooks
├── lib/               # API client and utilities
├── pages/             # Route-level page components
└── main.tsx           # Application entry point
```

## License

This project was built as a diploma project. All rights reserved.
