# Frontend Engineer Assessment

**Estimated time:** 10 hours
**Deadline:** 3 calendar days from when you receive access
**Compensation:** 10 hours paid at agreed rate

---

## Overview

You are building the frontend for a **Student Management System** used by cosmetology and beauty schools. The backend API is already built and ready to use. Your job is to set up the frontend tooling, refactor an existing component, and build the UI from scratch.

**There is no design file.** You are expected to make your own UI/UX decisions. We are evaluating your ability to create a clean, professional, and usable interface — not pixel-perfect design replication.

---

## Getting Started

This repo contains a Next.js 15 application with:
- API routes (already implemented — **do not modify files in `src/app/api/`**)
- A PostgreSQL database (containerized)
- One existing component that needs refactoring
- TypeScript strict mode enabled

**Your first task is to get the project running.** The database is containerized. The repo includes an `.env.example` file.

**Note:** The project will NOT build successfully out of the box. The existing `StudentList.tsx` component has TypeScript errors that intentionally break the build. You can run the dev server (`npm run dev`) to work with the API while you fix things. The build (`npm run build`) should pass after you complete the refactoring task.

Once the dev server is running, verify the API is working by visiting: `http://localhost:3000/api/dashboard/stats`

---

## Submission

1. Copy this repo to a **private repository** under your own GitHub account
2. Add `akshaheen` as a collaborator
3. Work on a branch called `assessment/[your-name]`
4. Commit your work regularly with clear, descriptive commit messages
5. When finished, open a Pull Request from your branch to `main` within your repo
6. Send us the PR link

**Important:**
- We review your full git history (commit messages, frequency, progression)
- Commit as you go — do not squash everything into one commit
- Your commit messages matter — they are part of the evaluation

---

## API Reference

All endpoints are under `/api/`. The backend is complete and working.

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/stats` | Overview stats (counts by status, clocked-in today) |

### Programs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/programs` | List all programs (includes student count) |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | List students. Query params: `status`, `program_id`, `search`, `sort` |
| GET | `/api/students/:id` | Get student detail (includes program + recent attendance) |
| POST | `/api/students` | Create student. Required: `first_name`, `last_name`, `email` |
| PUT | `/api/students/:id` | Update student fields |
| DELETE | `/api/students/:id` | Delete student |

### Attendance
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/attendance` | List records. Query params: `student_id`, `from`, `to` |
| POST | `/api/students/:id/clock-in` | Clock in a student for today |
| POST | `/api/students/:id/clock-out` | Clock out a student (calculates hours) |

---

## Tasks

### Task 1: Project Setup (Estimated: 1.5 hours)

Set up the frontend tooling and project architecture:

- [ ] Get the database running and the application started
- [ ] Install and configure **Tailwind CSS**
- [ ] Set up your preferred project structure for components, hooks, utilities, and types
- [ ] Define TypeScript types/interfaces for the API responses (check the API endpoints to understand the data shapes)
- [ ] Set up a data fetching approach (you may use any pattern: `fetch`, SWR, React Query, or custom hooks)

**We expect:** A clean, scalable project structure that demonstrates how you organize a real production codebase.

---

### Task 2: Refactor (Estimated: 2.5 hours)

The file `src/components/StudentList.tsx` is a working but poorly written component. Your task:

- [ ] **Refactor this component** to meet production quality standards
- [ ] Fix all TypeScript issues (the file currently uses `@ts-nocheck`)
- [ ] Replace inline styles with Tailwind CSS
- [ ] Extract reusable logic into custom hooks where appropriate
- [ ] Break the monolithic component into smaller, focused components
- [ ] Improve error handling (no empty catch blocks, no `alert()`, no `confirm()`)
- [ ] Add proper TypeScript types throughout
- [ ] Ensure accessibility basics (semantic HTML, ARIA where needed, keyboard navigation)

**Rules:**
- The refactored version must have the **same functionality** as the original
- You may split it into multiple files/components
- You must NOT modify the API routes — only the frontend code

**We expect:** The refactored code should demonstrate your understanding of React patterns, component composition, TypeScript, and code quality.

---

### Task 3: Build Features (Estimated: 5 hours)

Build the following pages/features from scratch. **There is no Figma design** — use your judgment to create a clean, professional UI.

#### 3a. Dashboard Page (`/`)
- Display key stats from `/api/dashboard/stats` (active students, inactive, graduated, clocked-in today)
- Show a summary of programs from `/api/programs` (name, student count, total hours)
- Navigation to Students page
- Should feel like a real admin dashboard landing page

#### 3b. Students List Page (`/students`)
- Use your **refactored** StudentList component as the foundation
- Add client-side URL state for filters (status, search, sort) so the page state survives refresh
- Responsive grid layout for student cards
- Loading and empty states

#### 3c. Student Detail Page (`/students/[id]`)
- Display all student information (personal info, program, enrollment date, hours progress)
- Show attendance history from `/api/attendance?student_id=:id`
- Clock in / Clock out functionality (only for active students)
- Edit student information (inline or modal — your choice)
- Navigation back to list

#### 3d. Layout & Navigation
- Create a sidebar or top navigation layout
- Active route indicators
- Responsive design (works on desktop and tablet at minimum)

**We expect:** Pages that look and feel like a real production application. Clean layout, consistent spacing, good use of color, proper loading/error/empty states, and intuitive UX.

---

### Task 4: Bonus (Estimated: 1 hour)

These are not required but will strengthen your submission:

- [ ] **Unit tests** for at least 2 components (use any testing framework)
- [ ] **Add a student form** with proper validation (required fields, email format, etc.)
- [ ] **Dark mode** toggle
- [ ] **Animated transitions** between pages or on modals
- [ ] **Responsive design** down to mobile

---

## Evaluation Criteria

| Category | Weight | What we look for |
|----------|--------|-----------------|
| **Code quality** | 25% | TypeScript strictness, no `any`, clean abstractions, readable code |
| **Component architecture** | 20% | Reusable components, proper composition, separation of concerns |
| **Refactoring ability** | 20% | How you improved the messy component — structure, types, patterns |
| **UI/UX quality** | 15% | Visual design decisions, consistency, spacing, color, usability |
| **Project setup** | 10% | Folder structure, tooling choices, Tailwind config, type definitions |
| **Git workflow** | 10% | Commit history, message quality, logical progression of work |

### What disqualifies a submission
- Modifying any file inside `src/app/api/`
- Using `any` type (except in the original messy component before refactoring)
- A single giant commit with all work
- Submitting after the 3-day deadline
- Non-functional application (doesn't build or run)

---

## FAQ

**Can I install additional npm packages?**
Yes. Use whatever libraries you'd normally use in production. We want to see your real toolkit.

**Can I use a component library (Shadcn, Radix, etc.)?**
You may use **headless** UI libraries (Radix, Headless UI). Do NOT use pre-styled component libraries (Material UI, Ant Design, Chakra). We need to see your Tailwind/styling skills.

**Can I change the database schema or API routes?**
No. The backend is fixed. Build your frontend against the existing API.

**What if I can't finish everything in 10 hours?**
Prioritize quality over quantity. A well-executed Task 1 + Task 2 + partial Task 3 is better than a rushed complete submission. We value clean, thoughtful code over speed.

**Can I use AI tools (Copilot, ChatGPT, etc.)?**
You may use AI for assistance, but you must be able to **explain every line of your code** in a follow-up call. Code that you can't explain will count against you. We review commit patterns and code consistency to assess authenticity.
