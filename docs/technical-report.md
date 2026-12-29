# Smart School Learning & National Examination Revision Platform — Technical Report

**Student:** UMUSANASE KARABO Carine · **Class:** L5 SOD A  
**School:** World Mission High School · **Program:** Level 5 Software Development  
**Repository:** https://github.com/karabocarine100-tech/smart-school-platform.git

---

## 1. Project Overview

This web application is a revision and study platform for **World Mission High School**, built as the Level 5 Software Development vacation assignment. It brings together 12 subjects in one combined library and provides four independent learning sections plus an Administrator Dashboard:

- **Learning Materials** — structured topic notes with definitions, explanations, examples, important points, summaries, and curated external links.
- **Past Papers** — a clearly labelled placeholder repository ready for verified official PDFs.
- **Practice Questions** — instant-feedback multiple-choice questions with explanations and difficulty levels.
- **Quizzes** — timed-style subject evaluations with answers revealed only at submission and automatic marking.
- **Student Dashboard & Progress** — real saved results, completed topics, progress percentages, and Continue Learning.
- **Administrator Dashboard** — browser-based CRUD for subjects, topics, materials, practice questions, quizzes, past papers, and students.

The application is deliberately **client-side only**: all accounts, progress, and content edits are stored in the browser's `localStorage`, with no database or backend server.

---

## 2. Requirements Mapping

### 2.1 Eleven Compulsory Features

| # | Requirement | Implementation | Key Files |
|---|---|---|---|
| 1 | Homepage | Introduction, trust-first blue hero, real seed counts, featured subjects, Continue Learning, quick links | `app/page.js` |
| 2 | Navbar | Responsive desktop links + mobile drawer, role-aware links, academic SVG logo, Light/Dark toggle | `components/Navbar.js`, `components/AcademicLogo.js` |
| 3 | Login & Registration | Email/password validation, duplicate-email check, student-only public registration, `localStorage` sessions | `app/login/page.js`, `app/register/page.js`, `components/AuthProvider.js`, `lib/validation.js` |
| 4 | Student Dashboard | Quiz attempts, completed topics/materials, average score, per-subject progress bars, best/weak subjects, Continue Learning | `app/dashboard/page.js`, `components/DashboardStats.js`, `components/ProgressBar.js` |
| 5 | Subjects & Learning Materials | 12 unified subjects (General + Tech/IT), dynamic `/subjects/[slug]` routes with topics/lessons, 38 structured notes | `data/subjects.js`, `data/materials.js`, `data/topicMaterials.js`, `app/materials/page.js` |
| 6 | National Exam Practice Questions | 61 MCQs with instant feedback, explanations, Easy/Medium/Hard filters | `data/practiceQuestions.js`, `app/practice/page.js`, `components/PracticeQuestion.js` |
| 7 | Interactive Quiz | 12 subject quizzes / 73 questions; answers hidden until submission; question review | `data/quizzes.js`, `app/quizzes/page.js`, `app/quizzes/[slug]/page.js`, `components/QuizQuestion.js` |
| 8 | Automatic Marking | `(correct / total) * 100` percentage, pass/fail feedback, per-question correctness review | `lib/quizUtils.js`, `app/quizzes/[slug]/page.js` |
| 9 | Progress Tracking | Completed topics, completed materials, quiz history, last learning position, theme preference | `lib/storage.js`, `app/dashboard/page.js` |
| 10 | Search & Filtering | Keyword search plus category, subject, year, topic, difficulty, and review-status filters | `app/subjects/page.js`, `app/materials/page.js`, `app/past-papers/page.js`, `app/practice/page.js`, `app/quizzes/page.js` |
| 11 | Responsive Design | Mobile-first Tailwind CSS layout verified at 390 px, 768 px, and 1440 px with no horizontal overflow | `app/globals.css`, all page layouts |

### 2.2 Additional Assignment Features

- **Admin CRUD** for subjects (with ≥3 topics enforced), learning materials, practice questions, quizzes, past papers, and student accounts.
- **Light / Dark Mode** with a navbar toggle and preference saved in `localStorage`.
- **Academic SVG Logo** (open book + graduation cap) replacing generic initials.
- **Topic-level completion** and **Continue Learning** that returns to the last unfinished topic.
- **Difficulty badges and filters** (Easy, Medium, Hard) across practice questions and quizzes.
- **Subject descriptions**, completed/remaining topic counts, progress percentages, and previous quiz results.
- **No XP, daily streaks, or gamification** — progress is reported as honest academic completion and scores.

---

## 3. Architecture & Technology Stack

| Layer | Technology / Pattern |
|---|---|
| Framework | Next.js 16 (App Router), JavaScript (ES6+), React 19 |
| Styling | Tailwind CSS v4 with a shared `@theme` color scale and class-based `.dark` overrides |
| State | React Context (`AuthProvider`, `ThemeProvider`), `useState`, `useEffect`, `useMemo`, `useCallback` |
| Persistence | Browser `localStorage` via a single helper module (`lib/storage.js`) |
| Validation | Reusable pure functions in `lib/validation.js` |
| Version control | Git, ready to push to GitHub |

### 3.1 Directory Structure

```text
app/            App Router pages and shared root admin layouts
components/     17 reusable UI components (cards, badges, providers, navigation, modals)
data/           Seed subjects, structured notes, MCQs, quizzes, past-paper entries, accounts
lib/            Storage/seeding, quiz marking & statistics, form validation
public/samples/ Downloadable sample PDF study sheets and past-paper placeholder
screenshots/    Desktop and mobile UI captures (light and dark modes)
docs/           This technical report
```

### 3.2 Data Flow

1. On mount, `ensureSeeded()` in `lib/storage.js` populates missing `localStorage` keys from `data/*` and upgrades older browser data without overwriting administrator edits.
2. `AuthProvider` reads `ss_session`, matches it against `ss_users`, and exposes a password-free `user` object plus `login`, `logout`, `registerStudent`, and `updateProfile`.
3. Pages read collections through `getSubjects()`, `getMaterials()`, `getPracticeQuestions()`, and `getQuizzes()` (which combine static seed banks with administrator-created records).
4. Writes go through `writeStorage()`, which dispatches a `ss-storage-updated` event so open pages stay in sync. `ensureSeeded()` is guarded against re-entrancy during migrations.
5. Quiz submission calls `calculateQuizResult()` and appends an attempt to `ss_quiz_attempts`, which the dashboard aggregates into progress statistics.

---

## 4. LocalStorage Schema

| Key | Shape | Purpose |
|---|---|---|
| `ss_users` | Array of user objects | Seeded + registered accounts |
| `ss_session` | `{ id, role }` | Current signed-in user |
| `ss_subjects` | Array of subject objects with topics | Subject catalog (admin-editable) |
| `ss_materials` | Array of material objects | 38 structured notes (admin-editable) |
| `ss_past_papers` | Array of paper objects | Past-paper catalog (admin-editable) |
| `ss_practice_questions` | Array | Administrator-created extra MCQs |
| `ss_admin_quizzes` | Array | Administrator-created extra quizzes |
| `ss_quiz_attempts` | Array of attempt objects | Saved quiz history and scores |
| `ss_completed_materials` | Map by user ID | Completed material IDs |
| `ss_completed_topics` | Map by user ID | Completed topic keys (`subjectSlug::topicId`) |
| `ss_last_position` | Map by user ID | Last visited subject/topic/material for Continue Learning |
| `ss_theme` | `"light"` or `"dark"` | Persisted theme preference |
| `ss_seeded_version` | `"1.4.0"` | Migration marker |

**Migration strategy:** `CURRENT_SEED_VERSION = "1.4.0"`. When an older version is detected, unedited seeded notes are upgraded, newly introduced topics are added, and legacy label/demo wording in stored records is cleaned — while administrator-edited content is preserved.

---

## 5. Core Logic

### 5.1 Automatic Marking

```js
percentage = (correctAnswers / totalQuestions) * 100
```

Every quiz question carries `id`, `question`, `options`, `correctIndex`, `difficulty`, and `explanation`. Submission first validates that every question has an answer, then computes the score, saves the attempt (with `userId`, `quizSlug`, `score`, `total`, `percentage`, `date`), and displays a full review showing the learner's choice, the correct answer, and the explanation.

### 5.2 Progress & Continue Learning

- **Topic completion** is keyed by `subjectSlug::topicId`, so progress remains stable even if topic titles are edited.
- **Subject progress** = completed topics / total topics × 100.
- **Continue Learning** uses `ss_last_position` to find the learner's last opened topic; if it is already complete, the dashboard advances to the next unfinished topic in that subject.
- **Best / weak subjects** are derived from average saved quiz percentages (weak = below 75%).

### 5.3 Authentication & Roles

- Public `/register` always creates `role: "student"`; there is no role selector.
- `/admin/*` is wrapped in a role-aware layout that renders an access screen for non-admins.
- This is a **client-side demonstration guard only** — see Section 7.

---

## 6. UI/UX Design System

- **Trust-first institutional blue palette:** remapped once via `@theme` in `app/globals.css` so all primary buttons, links, badges, tinted surfaces, borders, focus rings, and hero gradients share a coherent hue (~210°): deep navy `#0b3660`, hover `#104476`, ice tints `#eef6ff` / `#d9ebff`, hero gradient `#07223f → #0b3660 → slate-900`.
- **Light / Dark Mode:** class-based `@custom-variant dark (&:where(.dark, .dark *));` with shared `.dark` token overrides for light tinted surfaces and dark text utilities, avoiding per-page `dark:` rewrites. Dark mode pairs every tinted surface and dark text color with a light, legible counterpart.
- **Accessibility:** visible focus outline, `aria-label` on icon controls, semantic landmarks, color-not-status-only badges (difficulty, verification, correctness), and verified text contrast.
- **Academic branding:** inline SVG open-book + graduation-cap logo.

---

## 7. Content Integrity & Security Limitations

### 7.1 Content Honesty

- All study notes follow a consistent structure: **Definition**, **Explanation**, **Examples**, **Important Points**, and **Summary**, with external links to trusted references (e.g. MDN, W3C, Khan Academy, BBC Bitesize, Python docs).
- Practice and quiz questions are **original revision items** and are **not** official NESA past examination papers.
- Past-paper entries are explicitly marked **`Placeholder template`** until verified official PDFs are uploaded by an administrator through `/admin/past-papers`.
- Topics whose exact syllabus emphasis may differ by school or exam cycle carry a caution to confirm weighting with the teacher.
- No Kinyarwanda content is included in this version.
- Surface wording does not include generation labels; honesty is maintained through accurate content status labels (`Admin verified`, `School Notes`, `Practice Bank`, `School Quiz`, `Placeholder template`) and the storage/security notices in the README and footer.

### 7.2 Security Notice

Storing passwords in client-side code or `localStorage`, and enforcing admin checks in the browser, is **not production-secure**. It is suitable for an offline classroom assignment only. A real deployment would require:

- A backend server with hashed passwords (e.g. `bcrypt` or `argon2`),
- Server-side sessions and authorization checks on every protected route and API,
- A real database for accounts, progress, and content,
- Cloud or server file storage for genuine past-paper PDFs.

`localStorage` is also limited to roughly 5 MB and is tied to a single browser profile.

---

## 8. Testing & Verification

| Check | Result |
|---|---|
| `npm run lint` (ESLint) | 0 errors, 0 warnings |
| `npm run build` (Next.js production build) | Compiled successfully; 20/20 routes generated |
| Live browser sweep (18 routes × Light/Dark) | 0 console errors, 0 horizontal overflow, dark mode applied on all routes |
| Dark-mode text contrast audit | No low-contrast text across audited student and admin pages |
| Registration flow | New student account created with Full Name, Email, Password, Confirm Password; stored without a class field; dashboard shows `Student` badge |
| Login / role guard | Student and admin sessions resolve correctly; `/admin` blocks non-admins |
| Quiz auto-marking | `(correct / total) × 100` verified; attempt saved to `ss_quiz_attempts` and reflected on dashboard |
| Admin CRUD | Subject, material, practice question, quiz, past paper, and student edits persist across reloads |
| Theme & position persistence | `ss_theme` and `ss_last_position` survive refresh; Continue Learning resumes last topic |
| Storage migration (1.3.0 → 1.4.0) | Legacy status/source wording cleaned; 38 materials, 61 practice questions, 12 quizzes / 73 questions intact; no admin edits overwritten |
| Responsive checks | 390 px mobile, 768 px tablet, 1440 px desktop — no overflow |
| Sample PDFs | 5 PDFs parse as valid documents with neutral, accurate labels |

---

## 9. Screenshot Index

Desktop captures are 1440 × 900; mobile captures are 390 × 844.

| File | Screen |
|---|---|
| `screenshots/01-home-desktop-light.png` | Homepage (light) |
| `screenshots/02-subjects-desktop.png` | Unified subject library |
| `screenshots/03-subject-detail-desktop.png` | Subject detail & topics |
| `screenshots/04-materials-desktop.png` | Structured learning notes |
| `screenshots/05-past-papers-desktop.png` | Past papers catalog |
| `screenshots/06-practice-desktop.png` | Practice questions with difficulty filters |
| `screenshots/07-quizzes-desktop.png` | Quiz catalog |
| `screenshots/08-quiz-runner-desktop.png` | Interactive quiz runner |
| `screenshots/09-login-desktop.png` | Login |
| `screenshots/10-register-desktop.png` | Student registration |
| `screenshots/11-dashboard-desktop.png` | Student dashboard |
| `screenshots/12-admin-overview-desktop.png` | Administrator overview |
| `screenshots/13-admin-students-desktop.png` | Administrator student management |
| `screenshots/14-admin-practice-questions-desktop.png` | Administrator practice question CRUD |
| `screenshots/15-home-desktop-dark.png` | Homepage (dark) |
| `screenshots/16-dashboard-desktop-dark.png` | Student dashboard (dark) |
| `screenshots/17-home-mobile.png` | Homepage (mobile) |
| `screenshots/18-subjects-mobile.png` | Subject library (mobile) |
| `screenshots/19-materials-mobile.png` | Learning materials (mobile) |
| `screenshots/20-dashboard-mobile.png` | Student dashboard (mobile) |

---

## 10. Conclusion

The platform satisfies all eleven compulsory features plus the additional administrator, difficulty, progress, and accessibility requirements. The final design uses a calm trust-first blue palette with a fully verified Light/Dark Mode, structured notes with external references, transparent content notices, and a clean responsive layout on mobile and desktop. All known limitations — browser-local authentication, `localStorage` capacity, and placeholder past papers — are documented honestly in the README and this report.
