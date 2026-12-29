# Smart School Learning & National Examination Revision Platform

A modern, responsive educational web application built for the **World Mission High School — Level 5 Software Development** vacation assignment.

It helps students browse school subjects, study structured learning notes, access sample past-paper entries, practise exam-style questions with instant feedback, take auto-marked interactive quizzes, and monitor their academic progress. It also includes an Administrator Dashboard for managing subjects, topics, learning materials, practice questions, quizzes, past papers, and student accounts without editing source code.

---

## Features

### Compulsory Student & Public Features
1. **Homepage** — Clear introduction, featured subjects, real content counts, Continue Learning highlight, and quick links to the four learning sections.
2. **Role-Aware Navigation Bar** — Responsive desktop and mobile drawer navigation linking Home, Subjects, Materials, Past Papers, Practice, Quiz, Dashboard, Login/Register, and Admin (when signed in as admin), plus a saved Light/Dark Mode toggle.
3. **Login & Student Registration** — Validated forms (empty fields, email format, password length, confirmation match, duplicate email prevention) persisted in `localStorage`. Self-registration always creates a `student` account.
4. **Student Dashboard** — Displays real saved quiz attempts, completed topic and material counts, average score, per-subject progress bars, Continue Learning (last unfinished topic), best-performing subjects, and subjects needing improvement.
5. **Combined Subject Library & Dynamic Routes** — 12 unified subjects across **General Subjects** and **Tech / IT Subjects** (no Level 3/4/5 split), each with at least 3 topics and its own dynamic route (e.g. `/subjects/mathematics`, `/subjects/javascript`, `/subjects/python`).
6. **Predefined Practice Questions** — 61 instant-feedback multiple-choice questions with answer highlights and clear explanations, tagged Easy / Medium / Hard (includes 12 Mathematics, 12 JavaScript Fundamentals, and 10 Python Programming questions, plus sets for other subjects).
7. **Interactive Quizzes** — 12 subject quizzes (73 questions) where answers are revealed only upon submission.
8. **Automatic Quiz Marking** — Computes score using `(correctAnswers / totalQuestions) * 100`, assigns encouraging performance feedback, and provides a full answer review.
9. **Progress Tracking** — Quiz attempts, completed topics/materials, last learning position, and theme preference persist in `localStorage` across browser refreshes.
10. **Search & Filtering** — Search bars and working category, subject, year, topic, difficulty, and review-status filters across the platform.
11. **Responsive Design** — Mobile-first Tailwind CSS layout with a trust-first blue palette, tested for mobile, tablet, and desktop screens in light and dark modes.

### Four Independent Learning Sections
- **Learning Materials (`/materials`)**: 38 structured notes (Definition, Explanation, Examples, Important Points, Summary) with trustworthy external references, sample downloadable PDFs, and **`Admin verified`** review badges.
- **Past Papers (`/past-papers`)**: Organized by subject and examination year, with honest **`Placeholder template`** notices until verified official PDFs are uploaded.
- **Practice Questions (`/practice`)**: Immediate feedback, difficulty filters, and explanations to learn step by step.
- **Quizzes (`/quizzes`)**: Separate evaluation mode with automatic marking and saved score history.

### Administrator Dashboard (`/admin`)
- **Overview**: Live KPI counts and recent student quiz activity.
- **Subject Management**: Add, edit, and delete subjects & categories (enforces at least 3 topics).
- **Learning Materials Management**: Add, edit, delete, and approve (`Admin verified`) resources.
- **Practice Questions Management**: Add, edit, and delete MCQs with subject, topic, difficulty, and explanation.
- **Quiz Management**: Build and edit subject quizzes and their questions.
- **Past Papers Management**: Add, edit, delete, and organize papers by subject and year.
- **Student Management**: View, search, edit, and remove registered student accounts.
- **Platform Statistics**: Visual progress bars for category balance, verified content ratio, and quiz pass rate.

### Design & Accessibility
- Academic SVG logo (open book + graduation cap), replacing generic initials.
- Trust-first institutional blue accent scale with soft ice-blue surfaces and strong text contrast in both Light and Dark Mode.
- No XP, daily streaks, or gamification; progress is presented as honest academic completion and quiz scores.

---

## Technologies Used

- **Next.js 16 (App Router)**
- **React 19** (`useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`, `use`)
- **JavaScript (ES6+)**
- **Tailwind CSS v4**
- **Browser `localStorage`** (for accounts, content updates, completed topics, last position, theme, and quiz history)
- **Git & GitHub**

---

## Seeded Accounts

These accounts are seeded automatically on first visit:

| Role | Email | Password |
|---|---|---|
| **Student** | `student@smartschool.rw` | `Student123!` |
| **Administrator** | `admin@smartschool.rw` | `Admin123!` |

> **Security & Storage Notice:** This application uses browser `localStorage` for accounts, progress, and content updates. Storing passwords in client-side code or enforcing role checks in the browser is **not production-secure**. Likewise, `localStorage` (~5 MB limit) is not a permanent file server; sample PDFs live in `public/samples/`. Real deployments should use a backend server, database, hashed passwords, server-side sessions, and cloud file storage.

---

## Content Accuracy Notice

- No Kinyarwanda content is included in this initial version.
- Study notes, practice questions, and quiz items are original revision content and are **not** official NESA examination questions.
- Sample past paper entries are marked **`Placeholder template`** so they are never confused with authentic national examination papers.
- Some syllabus weighting details may vary by school or examination cycle; confirm exact topics and emphasis with your teacher.

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js 20+ (tested on Node.js 26)
- npm 10+

### Installation & Run
```bash
# 1. Clone the repository
git clone https://github.com/karabocarine100-tech/smart-school-platform.git
cd smart-school-platform

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check
```bash
npm run lint
npm run build
npm run start
```

---

## Folder Structure

```text
smart-school-platform/
├── app/
│   ├── layout.js                       # Root layout (AuthProvider, ThemeProvider, Navbar, Footer)
│   ├── globals.css                     # Tailwind CSS setup, trust-blue palette & dark-mode tokens
│   ├── page.js                         # Homepage
│   ├── login/page.js                   # Validated login page
│   ├── register/page.js                # Student-only registration page
│   ├── dashboard/page.js               # Student performance dashboard & Continue Learning
│   ├── subjects/
│   │   ├── page.js                     # Unified searchable subject library
│   │   └── [slug]/page.js              # Dynamic subject detail route & topic navigation
│   ├── materials/page.js               # Learning Materials
│   ├── past-papers/page.js             # Past Examination Papers
│   ├── practice/page.js                # Practice Questions
│   ├── quizzes/
│   │   ├── page.js                     # Quiz catalog
│   │   └── [slug]/page.js              # Interactive quiz runner & auto-marking
│   └── admin/
│       ├── layout.js                   # Role-aware admin guard + AdminSidebar
│       ├── page.js                     # Admin Overview
│       ├── subjects/page.js            # Subject & topic CRUD
│       ├── materials/page.js           # Material CRUD + approval
│       ├── practice-questions/page.js  # Practice question CRUD
│       ├── quizzes/page.js             # Quiz CRUD
│       ├── past-papers/page.js         # Past paper CRUD
│       ├── students/page.js            # Student CRUD
│       └── statistics/page.js          # Visual platform statistics
├── components/                         # 17 reusable UI components
│   ├── AcademicLogo.js, AdminSidebar.js, AuthProvider.js, ConfirmModal.js,
│   ├── DashboardStats.js, DifficultyBadge.js, Footer.js, MaterialCard.js,
│   ├── Navbar.js, PastPaperCard.js, PracticeQuestion.js, ProgressBar.js,
│   ├── QuizQuestion.js, StatusBadge.js, SubjectCard.js, SubjectIcon.js,
│   └── ThemeProvider.js
├── data/
│   ├── materials.js                    # Base seeded learning notes
│   ├── topicMaterials.js               # Structured notes for all subject topics
│   ├── pastPapers.js                   # Seeded past paper placeholders
│   ├── practiceQuestions.js            # Predefined MCQs with difficulty tags
│   ├── quizzes.js                      # Separate quiz bank
│   ├── seedUsers.js                    # Seeded student & admin accounts
│   └── subjects.js                     # 12 subjects & topics
├── lib/
│   ├── quizUtils.js                    # Auto-marking formula & dashboard stats helpers
│   ├── storage.js                      # Safe localStorage helpers, seeding & migration
│   └── validation.js                   # Reusable form validators
├── public/
│   └── samples/                        # Sample downloadable PDFs
├── screenshots/                        # Desktop & mobile UI captures (light/dark)
├── docs/
│   ├── technical-report.pdf            # Formatted printable technical report (8 pages)
│   └── technical-report.md             # Editable Markdown source
└── README.md
```

---

## Documentation & Screenshots

- [Technical Report (PDF)](docs/technical-report.pdf) — formatted printable document covering architecture, requirements mapping, verification, and honest limitations.
- [Technical Report (Markdown)](docs/technical-report.md) — editable source of the report.
- [Screenshots](screenshots/) — desktop and mobile captures of the student and administrator interfaces.

---

## Author Information

- **Student Name:** UMUSANASE KARABO Carine
- **Class:** L5 SOD A
- **School:** World Mission High School
- **Program:** Level 5 Software Development
- **GitHub Username:** [karabocarine100-tech](https://github.com/karabocarine100-tech)
- **Repository:** [https://github.com/karabocarine100-tech/smart-school-platform.git](https://github.com/karabocarine100-tech/smart-school-platform.git)
