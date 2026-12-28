# Smart School Learning & National Examination Revision Platform

A modern, responsive educational web application built for the **World Mission High School — Level 5 Software Development** vacation assignment.

It helps students browse school subjects, study learning notes, access past examination papers, practise exam-style questions with instant feedback, take auto-marked interactive quizzes, and monitor their academic progress. It also includes an Administrator Dashboard for managing subjects, materials, past papers, and student accounts without editing source code.

---

## Features

### Compulsory Student & Public Features
1. **Homepage** — Clear introduction, featured subjects, real seed counts, and quick links to the four learning sections.
2. **Role-Aware Navigation Bar** — Responsive desktop and mobile drawer navigation linking Home, Subjects, Materials, Past Papers, Practice, Quiz, Dashboard, Login/Register, and Admin (when signed in as admin).
3. **Login & Student Registration** — Validated forms (empty fields, email format, password length, confirmation match, duplicate email prevention) persisted in `localStorage`. Self-registration always creates a `student` account.
4. **Student Dashboard** — Displays real saved quiz attempts, completed lesson counts, average score, per-subject progress bars, best-performing subjects, and subjects needing improvement.
5. **Combined Subject Library & Dynamic Routes** — 12 unified subjects across **General Subjects** and **Tech / IT Subjects** (no Level 3/4/5 split), each with at least 3 topics and its own dynamic route (e.g. `/subjects/mathematics`, `/subjects/javascript`, `/subjects/python`).
6. **Predefined Practice Questions** — Instant-feedback multiple-choice questions with answer highlights and clear explanations (includes 12 Mathematics, 12 JavaScript Fundamentals, and 10 Python Programming questions, plus starter sets for English, Physics, Website Development, and React).
7. **Interactive Quizzes** — Separate quiz bank where answers are revealed only upon submission.
8. **Automatic Quiz Marking** — Computes score using `(correctAnswers / totalQuestions) * 100`, assigns encouraging performance feedback, and provides a full answer review.
9. **Progress Tracking** — All quiz attempts and completed learning materials persist in `localStorage` across browser refreshes.
10. **Search & Filtering** — Search bars and working category, subject, year, topic, and verification-status filters across the platform.
11. **Responsive Design** — Mobile-first Tailwind CSS layout tested for mobile, tablet, and desktop screens.

### Four Independent Learning Sections
- **Section A — Learning Materials (`/materials`)**: Study notes, expandable explanations, sample downloadable PDFs, and clear **`AI-generated`** / **`Admin verified`** labels.
- **Section B — Past Papers (`/past-papers`)**: Organized by subject and examination year, with honest **`Placeholder template`** notices until verified official PDFs are uploaded.
- **Section C — Practice Questions (`/practice`)**: Immediate feedback and explanations to learn step by step.
- **Section D — Quizzes (`/quizzes`)**: Separate evaluation mode with automatic marking and saved score history.

### Administrator Dashboard (`/admin`)
- **Overview**: Live KPI counts and recent student quiz activity.
- **Subject Management**: Add, edit, and delete subjects & categories (enforces at least 3 topics).
- **Learning Materials Management**: Add, edit, delete, and approve (`Admin verified`) resources.
- **Past Papers Management**: Add, edit, delete, and organize papers by subject and year.
- **Student Management**: View, search, edit, and remove registered student accounts.
- **Platform Statistics**: Visual progress bars for category balance, verified content ratio, and quiz pass rate.

---

## Technologies Used

- **Next.js 16 (App Router)**
- **React 19** (`useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`, `use`)
- **JavaScript (ES6+)**
- **Tailwind CSS v4**
- **Browser `localStorage`** (for accounts, content updates, completed lessons, and quiz history)
- **Git & GitHub**

---

## Demo Accounts

These accounts are seeded automatically on first visit:

| Role | Email | Password |
|---|---|---|
| **Student** | `student@smartschool.rw` | `Student123!` |
| **Administrator** | `admin@smartschool.rw` | `Admin123!` |

> **Security & Storage Notice:** This classroom prototype uses browser `localStorage` for demonstration purposes only. Storing passwords in client-side code or enforcing role checks in the browser is **not production-secure**. Likewise, `localStorage` (~5 MB limit) is not a permanent file server; sample PDFs live in `public/samples/`. Real deployments should use a backend server, database, hashed passwords, server-side sessions, and cloud file storage.

---

## Content Accuracy Notice

- No Kinyarwanda content is included in this initial version.
- AI-generated study notes, practice questions, and quiz items are clearly badged **`AI-generated`** and are **not** official NESA examination questions.
- Sample past paper entries are marked **`Placeholder template`** so they are never confused with authentic national examination papers.

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js 20+ (tested on Node.js 26)
- npm 10+

### Installation & Run
```bash
# 1. Clone the repository
git clone <your-github-repo-url>
cd smart-school-platform

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check
```bash
npm run build
npm run start
```

---

## Folder Structure

```text
smart-school-platform/
├── app/
│   ├── layout.js                 # Root layout (AuthProvider, Navbar, Footer)
│   ├── globals.css               # Tailwind CSS setup and theme tokens
│   ├── page.js                   # Homepage
│   ├── login/page.js             # Validated login page
│   ├── register/page.js          # Student-only registration page
│   ├── dashboard/page.js         # Student performance dashboard
│   ├── subjects/
│   │   ├── page.js               # Unified searchable subject library
│   │   └── [slug]/page.js        # Dynamic subject detail route
│   ├── materials/page.js         # Section A: Learning Materials
│   ├── past-papers/page.js       # Section B: Past Examination Papers
│   ├── practice/page.js          # Section C: Practice Questions
│   ├── quizzes/
│   │   ├── page.js               # Section D: Quiz catalog
│   │   └── [slug]/page.js        # Interactive quiz runner & auto-marking
│   └── admin/
│       ├── layout.js             # Role-aware admin guard + AdminSidebar
│       ├── page.js               # Admin Overview
│       ├── subjects/page.js      # Subject CRUD
│       ├── materials/page.js     # Material CRUD + approval
│       ├── past-papers/page.js   # Past Paper CRUD
│       ├── students/page.js      # Student CRUD
│       └── statistics/page.js    # Visual platform statistics
├── components/
│   ├── AdminSidebar.js
│   ├── AuthProvider.js
│   ├── ConfirmModal.js
│   ├── DashboardStats.js
│   ├── Footer.js
│   ├── MaterialCard.js
│   ├── Navbar.js
│   ├── PastPaperCard.js
│   ├── PracticeQuestion.js
│   ├── ProgressBar.js
│   ├── QuizQuestion.js
│   ├── StatusBadge.js
│   ├── SubjectCard.js
│   └── SubjectIcon.js
├── data/
│   ├── materials.js              # Seeded learning notes
│   ├── pastPapers.js             # Seeded past paper placeholders
│   ├── practiceQuestions.js      # Predefined MCQs (12 Math, 12 JS, 10 Python+)
│   ├── quizzes.js                # Separate quiz bank
│   ├── seedUsers.js              # Demo student & admin accounts
│   └── subjects.js               # 12 subjects & topics
├── lib/
│   ├── quizUtils.js              # Auto-marking formula & dashboard stats helpers
│   ├── storage.js                # Safe localStorage helpers & initial seeding
│   └── validation.js             # Reusable form validators
├── public/
│   └── samples/                  # Sample downloadable PDFs
└── README.md
```

---

## Author Information

- **Student Name:** *[Add your full name here]*
- **School:** World Mission High School
- **Program:** Level 5 Software Development
- **GitHub:** *[Add your GitHub profile link here]*
