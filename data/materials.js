// data/materials.js
import { topicMaterials } from "@/data/topicMaterials";
// Learning Materials (notes, study guides, and PDFs).
// Content accuracy rule: Clearly label AI-generated content as "AI-generated"
// until reviewed by an administrator ("Admin verified"). Flag syllabus topics
// whose exact weighting should be confirmed with the teacher.

const baseMaterials = [
  {
    id: "mat-1",
    title: "Solving Quadratic Equations Step by Step",
    subjectSlug: "mathematics",
    topic: "Linear and Quadratic Equations",
    type: "Study Notes",
    summary:
      "Complete guide to factoring quadratics, completing the square, and applying the quadratic formula with worked examples.",
    content: `DEFINITION
A quadratic equation is a second-degree polynomial equation of the form ax² + bx + c = 0, where a, b, and c are constants and a ≠ 0.

EXPLANATION
A quadratic equation has the standard form: ax² + bx + c = 0 (where a ≠ 0).

1. Factoring Method
Example: Solve x² - 5x + 6 = 0
• Look for two numbers that multiply to +6 and add to -5 → (-2) and (-3).
• Factor: (x - 2)(x - 3) = 0
• Set each factor to 0: x = 2 or x = 3.

2. The Quadratic Formula
When factoring is hard, use: x = (-b ± √(b² - 4ac)) / (2a)
• Discriminant Δ = b² - 4ac tells you how many real solutions exist:
  - Δ > 0: two distinct real roots
  - Δ = 0: one repeated real root
  - Δ < 0: no real roots

3. Common Exam Tip
Always move all terms to one side (= 0) before reading a, b, and c, and watch negative signs carefully.

KEY POINTS TO REMEMBER
• Always rewrite the equation in standard form (ax² + bx + c = 0) before choosing a method.
• Check the discriminant Δ = b² − 4ac first: Δ > 0 gives two real roots, Δ = 0 gives one repeated root, Δ < 0 gives no real roots.
• Factoring is fastest when integer factors exist; the quadratic formula works for every quadratic equation.
• Substitute your answers back into the original equation to verify them.

SUMMARY
Complete guide to factoring quadratics, completing the square, and applying the quadratic formula with worked examples.`,
    references: [
      { title: "Khan Academy — Quadratics", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:quadratic-functions-equations" },
      { title: "Math is Fun — Quadratic Equations", url: "https://www.mathsisfun.com/algebra/quadratic-equation.html" },
    ],
    status: "Admin verified",
    curriculumFlag: "Standard foundational algebra topic (confirm exact syllabus weighting with teacher).",
    fileUrl: "/samples/mathematics-equations-notes.pdf",
    fileName: "mathematics-equations-notes.pdf",
    uploadedAt: "2026-10-05T10:00:00.000Z",
  },
  {
    id: "mat-2",
    title: "Functions, Slope and Graph Reading",
    subjectSlug: "mathematics",
    topic: "Functions and Graphs",
    type: "Study Guide",
    summary:
      "Understand domain, range, gradient (slope), intercepts, perpendicular lines, and the vertical line test.",
    content: `DEFINITION
A function assigns exactly one output value y to each input x; a linear function has the form y = mx + c, where m is the gradient and c is the y-intercept.

EXPLANATION
A linear function has the equation y = mx + c:
• m = gradient (slope) = (y₂ - y₁) / (x₂ - x₁)
• c = y-intercept (the point where the line crosses the y-axis, x = 0)

Worked Example:
Find the equation of the line through (1, 2) and (3, 8).
• Step 1: m = (8 - 2) / (3 - 1) = 6 / 2 = 3
• Step 2: Plug (1, 2) into y = mx + c → 2 = 3(1) + c → c = -1
• Result: y = 3x - 1

Parallel & Perpendicular Lines:
• Parallel lines have equal slopes: m₁ = m₂
• Perpendicular lines multiply to -1: m₁ × m₂ = -1

Vertical Line Test:
If any vertical line touches a graph more than once, it is NOT a function.

KEY POINTS TO REMEMBER
• Gradient m = (y₂ − y₁) / (x₂ − x₁); read it as rise over run.
• Parallel lines share the same gradient; perpendicular lines satisfy m₁ × m₂ = −1.
• The vertical line test identifies whether a graph represents a function.
• Domain is the set of allowed x-values; range is the set of resulting y-values.

SUMMARY
Understand domain, range, gradient (slope), intercepts, perpendicular lines, and the vertical line test.`,
    references: [
      { title: "Khan Academy — Linear Equations & Graphs", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:linear-equations-graphs" },
      { title: "Desmos Graphing Calculator", url: "https://www.desmos.com/calculator" },
    ],
    status: "Admin verified",
    fileUrl: "/samples/mathematics-equations-notes.pdf",
    fileName: "mathematics-equations-notes.pdf",
    uploadedAt: "2026-10-12T08:30:00.000Z",
  },
  {
    id: "mat-3",
    title: "Subject-Verb Agreement & Verb Tenses",
    subjectSlug: "english",
    topic: "Grammar and Verb Tenses",
    type: "Study Notes",
    summary:
      "Practical grammar rules and exam traps covering singular/plural agreement, perfect tenses, and formal writing tone.",
    content: `DEFINITION
Subject–verb agreement means the verb form matches the number of its subject (singular or plural), and verb tenses place actions correctly in time.

EXPLANATION
1. Core Subject-Verb Agreement Rules
• Singular subject → singular verb: "The student writes clearly."
• Plural subject → plural verb: "The students write clearly."
• Phrases between subject and verb do NOT change agreement:
  "The list of revision notes IS on the desk." (Subject = list, singular)
• With "neither...nor" / "either...or", match the verb to the closest subject:
  "Neither the teacher nor the students ARE late."

2. Keeping Tenses Consistent
• Past simple for finished actions: "She submitted the quiz yesterday."
• Past perfect for an earlier past action: "She had revised before the exam began."
• Present perfect for past actions linked to now: "I have completed three topics today."

3. Formal Letter Closings
• Know the recipient's name (Dear Mr. Kamali): "Yours sincerely,"
• Unknown recipient (Dear Sir/Madam): "Yours faithfully,"

WORKED EXAMPLE
Singular: "The list of notes IS on the desk." (subject = list). Past perfect: "She had revised before the exam began."

KEY POINTS TO REMEMBER
• Ignore words between the subject and verb when deciding singular or plural agreement.
• With neither...nor / either...or, match the verb to the closest subject.
• Use past simple for finished past actions and present perfect for past actions connected to now.
• Pair "Yours sincerely" with a named recipient and "Yours faithfully" with Dear Sir/Madam.

SUMMARY
Practical grammar rules and exam traps covering singular/plural agreement, perfect tenses, and formal writing tone.`,
    references: [
      { title: "British Council — Grammar Reference", url: "https://learnenglish.britishcouncil.org/grammar" },
      { title: "Purdue OWL — Academic Writing", url: "https://owl.purdue.edu/owl/general_writing/index.html" },
    ],
    status: "AI-generated",
    fileUrl: "/samples/english-grammar-guide.pdf",
    fileName: "english-grammar-guide.pdf",
    uploadedAt: "2026-10-15T11:20:00.000Z",
  },
  {
    id: "mat-4",
    title: "Ohm's Law, Circuits & Electrical Power",
    subjectSlug: "physics",
    topic: "Electricity and Ohm's Law",
    type: "PDF Guide",
    summary:
      "Clear breakdown of voltage, current, resistance, series vs. parallel resistors, and worked power calculations.",
    content: `DEFINITION
Ohm's Law states that voltage V across a conductor equals current I multiplied by resistance R (V = I × R), and electrical power is the rate of energy transfer P = V × I.

EXPLANATION
1. Ohm's Law
V = I × R
• V = Voltage (Volts, V)
• I = Current (Amperes, A)
• R = Resistance (Ohms, Ω)

2. Series vs. Parallel Circuits
• Series: Current is the same everywhere; resistances ADD: R_total = R₁ + R₂
  Example: 6 Ω + 6 Ω = 12 Ω
• Parallel: Voltage is the same across branches: 1/R_total = 1/R₁ + 1/R₂
  Example: Two 6 Ω resistors in parallel → 1/R = 1/6 + 1/6 = 2/6 → R_total = 3 Ω

3. Electrical Power
P = V × I = I² × R = V² / R (measured in Watts, W)
Tip: Always write units at the end of every Physics calculation!

KEY POINTS TO REMEMBER
• In a series circuit, current is the same through every component and resistances add.
• In a parallel circuit, voltage is the same across each branch and 1/R_total = 1/R₁ + 1/R₂.
• Use P = V × I = I²R = V²/R depending on which quantities are given.
• Always include SI units: volts (V), amperes (A), ohms (Ω), and watts (W).

SUMMARY
Clear breakdown of voltage, current, resistance, series vs. parallel resistors, and worked power calculations.`,
    references: [
      { title: "The Physics Classroom — Electric Circuits", url: "https://www.physicsclassroom.com/class/circuits" },
      { title: "Khan Academy — Circuits", url: "https://www.khanacademy.org/science/physics/circuits-topic" },
    ],
    status: "Admin verified",
    fileUrl: "/samples/physics-electricity-notes.pdf",
    fileName: "physics-electricity-notes.pdf",
    uploadedAt: "2026-10-18T14:00:00.000Z",
  },
  {
    id: "mat-5",
    title: "Semantic HTML5, Flexbox & Responsive Design",
    subjectSlug: "website-development",
    topic: "Semantic HTML5 Structure",
    type: "Study Notes",
    summary:
      "Build clean, accessible, mobile-first webpages using semantic landmarks, Flexbox, Grid, and media queries.",
    content: `DEFINITION
Semantic HTML uses elements that describe their meaning (header, nav, main, footer), while Flexbox, CSS Grid, and media queries arrange those elements across screen sizes.

EXPLANATION
1. Why Semantic HTML Matters
Use tags that describe meaning instead of endless <div> wrappers:
• <header> — logo and top banner
• <nav> — main navigation links
• <main> — unique core content (one per page)
• <section> / <article> — logical groups & standalone cards
• <footer> — credits and bottom links

2. Flexbox vs. CSS Grid
• Flexbox (1D): ideal for navbars, button rows, and aligning items in one line (justify-content / align-items).
• Grid (2D): ideal for card libraries and dashboard panels (grid-template-columns).

3. Mobile-First Rule
Design base styles for narrow phone screens first, then add tablet/desktop columns using media queries or Tailwind breakpoints (sm:, md:, lg:).

WORKED EXAMPLE
A page shell uses <header>, <nav>, <main>, and <footer>; a navbar uses display: flex, and a card gallery uses display: grid with a media query at 768 px.

KEY POINTS TO REMEMBER
• Use semantic landmarks so assistive technologies can navigate the page.
• Choose Flexbox for one-dimensional alignment and Grid for two-dimensional layouts.
• Write mobile-first base styles, then add columns with min-width media queries.
• Test for horizontal overflow and keep touch targets at least 44 px.

SUMMARY
Build clean, accessible, mobile-first webpages using semantic landmarks, Flexbox, Grid, and media queries.`,
    references: [
      { title: "MDN Web Docs — HTML Guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { title: "web.dev — Learn Responsive Design", url: "https://web.dev/learn/design" },
    ],
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-20T09:15:00.000Z",
  },
  {
    id: "mat-6",
    title: "JavaScript Array Methods: map, filter & reduce",
    subjectSlug: "javascript",
    topic: "Arrays, Objects and Array Methods",
    type: "PDF Guide",
    summary:
      "Write clean modern JavaScript without mutating original arrays, with real examples from score tracking.",
    content: `DEFINITION
Array methods .map(), .filter(), and .reduce() transform, select, and combine array items into a new result without mutating the original array.

EXPLANATION
These three methods are essential in React and Next.js:

1. .map() — Transform every item (same length output)
const scores = [40, 60, 80];
const bonus = scores.map(s => s + 5); // [45, 65, 85]

2. .filter() — Keep only items passing a condition
const passed = scores.filter(s => s >= 50); // [60, 80]

3. .reduce() — Combine all items into one value
const total = scores.reduce((sum, s) => sum + s, 0); // 180
const avg = total / scores.length; // 60

Exam Tip: Remember .map() and .filter() return a NEW array — they never modify the original array.

WORKED EXAMPLE
const scores = [40, 60, 80];
const passed = scores.filter(s => s >= 50); // [60, 80]
const average = scores.reduce((sum, s) => sum + s, 0) / scores.length; // 60
// scores is still [40, 60, 80]

KEY POINTS TO REMEMBER
• .map() produces a new array of the same length with each item transformed.
• .filter() keeps only items that satisfy a condition (length may shrink).
• .reduce() accumulates all items into a single value using an initial accumulator.
• Because these methods do not mutate the source array, they are safe for React state updates.

SUMMARY
Write clean modern JavaScript without mutating original arrays, with real examples from score tracking.`,
    references: [
      { title: "MDN — Array Methods", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
      { title: "javascript.info — Modern JS Tutorial", url: "https://javascript.info/array-methods" },
    ],
    status: "Admin verified",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-22T12:45:00.000Z",
  },
  {
    id: "mat-7",
    title: "DOM Events, Forms & Browser localStorage",
    subjectSlug: "javascript",
    topic: "DOM Events and localStorage",
    type: "Study Notes",
    summary:
      "How to handle clicks and form submissions properly and save JSON data safely in the browser.",
    content: `DEFINITION
DOM events are browser signals (such as click or submit) that trigger JavaScript handlers, and localStorage is a browser key–value store that persists string data across visits.

EXPLANATION
1. Preventing Page Reload on Form Submit
Always call e.preventDefault() inside your submit handler so React/JavaScript can validate inputs and save state smoothly.

2. Saving & Reading localStorage
localStorage ONLY stores strings. Always wrap objects/arrays in JSON:
• Save: localStorage.setItem("scores", JSON.stringify([80, 90]))
• Read: JSON.parse(localStorage.getItem("scores") || "[]")
• Delete one key: localStorage.removeItem("scores")

3. Error Handling
Wrap JSON.parse inside try { ... } catch (err) { ... } in case stored data becomes corrupted. Also remember localStorage is NOT encrypted — never store real production passwords there.

WORKED EXAMPLE
Save with localStorage.setItem("scores", JSON.stringify([80, 90])); read with JSON.parse(localStorage.getItem("scores") || "[]").

KEY POINTS TO REMEMBER
• Call e.preventDefault() on form submit to stop the browser from reloading the page.
• localStorage stores only strings — always use JSON.stringify and JSON.parse for arrays or objects.
• Wrap JSON.parse in try/catch to handle corrupted data safely.
• localStorage is unencrypted and client-side only: never store real passwords or secrets there.

SUMMARY
How to handle clicks and form submissions properly and save JSON data safely in the browser.`,
    references: [
      { title: "MDN — Window.localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" },
      { title: "MDN — Introduction to Events", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events" },
    ],
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-25T16:10:00.000Z",
  },
  {
    id: "mat-8",
    title: "Visual Hierarchy, Color Contrast & Typography",
    subjectSlug: "graphic-design",
    topic: "Principles of Visual Design",
    type: "Study Notes",
    summary:
      "Design clean posters, interfaces, and school projects using contrast, alignment, spacing, and readable fonts.",
    content: `DEFINITION
Visual hierarchy arranges elements so the most important information stands out first, supported by contrast, repetition, alignment, and proximity (CRAP).

EXPLANATION
Strong design follows 4 simple rules (CRAP):
• Contrast: Make headings clearly bigger/bolder than body text and ensure dark-on-light (or light-on-dark) readability.
• Repetition: Reuse the same button radius, icon style, and brand palette on every page.
• Alignment: Snap edges cleanly to a grid instead of placing elements randomly.
• Proximity: Keep related labels and inputs close together, with generous white space between separate sections.

Color Tip: Limit your palette to 1 primary color, 1 accent color, and neutral backgrounds/text.

WORKED EXAMPLE
Make a heading 24 px bold dark navy above 16 px slate body text, aligned to the same left grid edge, with generous space before the next section.

KEY POINTS TO REMEMBER
• Contrast: differentiate headings from body text and check WCAG readability (≥4.5:1 for normal text).
• Repetition: reuse consistent buttons, spacing, and colour palette.
• Alignment: snap content to a grid instead of placing items randomly.
• Proximity: group related labels and inputs; separate unrelated sections with white space.

SUMMARY
Design clean posters, interfaces, and school projects using contrast, alignment, spacing, and readable fonts.`,
    references: [
      { title: "W3C — Contrast & Accessibility", url: "https://www.w3.org/WAI/tips/designing/" },
      { title: "Canva Design School", url: "https://www.canva.com/design-school/" },
    ],
    status: "AI-generated",
    curriculumFlag: "Design principles are enrichment — confirm required notation and terminology with teacher.",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-28T11:00:00.000Z",
  },
  {
    id: "mat-9",
    title: "Wireframing User Flows & Usability Testing",
    subjectSlug: "ui-ux-design",
    topic: "Wireframing and Prototyping",
    type: "Summary Sheet",
    summary:
      "Sketch clear user journeys and test prototypes with real users before spending time coding complex pages.",
    content: `DEFINITION
Wireframing is sketching a low-detail layout to test structure and navigation, while usability testing observes real users attempting tasks with a prototype.

EXPLANATION
UX (User Experience) focuses on how easy and enjoyable a product feels. UI (User Interface) focuses on how it looks visually.

Simple Workflow:
1. Define the user's goal (e.g. "Take a Maths quiz and see my score").
2. Draw low-fidelity wireframes (boxes + labels) to check navigation.
3. Add clear states: empty state, loading state, validation error, and success confirmation.
4. Test with 2–3 classmates: watch where they hesitate without helping them.

WORKED EXAMPLE
Goal: "Take a Maths quiz and see my score" → sketch home, quiz, and results screens → ask two classmates to complete the flow without hints.

KEY POINTS TO REMEMBER
• UX is about how easy and useful a product feels; UI is about how it looks.
• Define a concrete user goal before drawing wireframes.
• Include empty, loading, error, and success states in a flow.
• Watch where users hesitate instead of explaining the interface to them.

SUMMARY
Sketch clear user journeys and test prototypes with real users before spending time coding complex pages.`,
    references: [
      { title: "Nielsen Norman Group — Usability Basics", url: "https://www.nngroup.com/articles/usability-101-introduction-to-usability/" },
      { title: "Figma Help Center", url: "https://help.figma.com/" },
    ],
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-01T08:00:00.000Z",
  },
  {
    id: "mat-10",
    title: "Python Lists, Dictionaries, Loops & Functions",
    subjectSlug: "python",
    topic: "Functions, Lists and Dictionaries",
    type: "Study Notes",
    summary:
      "Master Python's most useful data structures, indentation rules, and reusable function syntax.",
    content: `DEFINITION
In Python, a list is an ordered mutable sequence, a dictionary maps keys to values, and a function is a reusable named block defined with def and indentation.

EXPLANATION
1. Lists (ordered, changeable)
scores = [70, 85, 90]
scores.append(95)
print(len(scores))   # 4
print(scores[-1])    # 95

2. Dictionaries (key-value lookups)
student = {"name": "Aline", "score": 85}
print(student.get("score", 0))  # 85 (safe lookup)

3. Functions
def average(values):
    if len(values) == 0:
        return 0
    return sum(values) / len(values)

Tip: Python uses 4-space indentation instead of { } braces to define code blocks.

WORKED EXAMPLE
scores = [70, 85, 90]
scores.append(95)
student = {"name": "Aline", "score": 85}
print(average(scores))          # 85.0
print(student.get("score", 0))  # 85

KEY POINTS TO REMEMBER
• Lists use square brackets and zero-based indexes; scores[-1] returns the last item.
• Dictionaries use key–value pairs; .get(key, default) avoids KeyError.
• Python defines code blocks with consistent indentation (4 spaces), not braces.
• Guard against division by zero when calculating averages from an empty list.

SUMMARY
Master Python's most useful data structures, indentation rules, and reusable function syntax.`,
    references: [
      { title: "Python Official Tutorial", url: "https://docs.python.org/3/tutorial/" },
      { title: "W3Schools — Python Reference", url: "https://www.w3schools.com/python/" },
    ],
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-03T13:30:00.000Z",
  },
  {
    id: "mat-11",
    title: "React Props, State, useEffect & Next.js App Router",
    subjectSlug: "react",
    topic: "State and Event Handling",
    type: "Study Notes",
    summary:
      "Clear explanation of components, one-way data flow, React hooks, and dynamic routing for your project defence.",
    content: `DEFINITION
Props are read-only inputs passed from a parent React component to a child, state is data a component owns and updates, and Next.js App Router files map to URL routes.

EXPLANATION
1. Props vs. State
• Props pass data FROM parent TO child and are read-only inside the child.
• State (useState) stores changing data inside a component. Calling setState triggers a re-render.

2. Server vs. Client Components in Next.js App Router
• Server Components (default): render on the server, fast, cannot use useState/useEffect/localStorage.
• Client Components ("use client"): run interactively in the browser, can use hooks and event handlers.

3. Dynamic Routes
Creating app/subjects/[slug]/page.js automatically handles /subjects/mathematics, /subjects/python, etc.

4. Always include a unique key prop when rendering lists with .map().

WORKED EXAMPLE
Creating app/subjects/[slug]/page.js serves /subjects/mathematics; a Client Component ("use client") can call useState, while a Server Component cannot.

KEY POINTS TO REMEMBER
• Props flow one way (parent → child) and must never be mutated in the child.
• useState stores changing values and triggers a re-render when updated with setState.
• Server Components render on the server and cannot access browser APIs such as localStorage.
• Always give each item in a .map() list a unique, stable key prop.

SUMMARY
Clear explanation of components, one-way data flow, React hooks, and dynamic routing for your project defence.`,
    references: [
      { title: "React Official Docs — Quick Start", url: "https://react.dev/learn" },
      { title: "Next.js App Router Docs", url: "https://nextjs.org/docs/app" },
    ],
    status: "Admin verified",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-05T15:00:00.000Z",
  },
  {
    id: "mat-12",
    title: "REST API Methods & HTTP Status Codes",
    subjectSlug: "nodejs",
    topic: "HTTP Requests and REST APIs",
    type: "Summary Sheet",
    summary:
      "Quick guide to CRUD HTTP verbs, JSON responses, status codes, and protecting API secrets on the server.",
    content: `DEFINITION
REST uses standard HTTP verbs (GET, POST, PUT/PATCH, DELETE) to perform CRUD operations on resources, with numeric status codes reporting the outcome.

EXPLANATION
REST HTTP Verbs:
• GET — read/fetch records
• POST — create a new record
• PUT / PATCH — update an existing record
• DELETE — remove a record

Key Status Codes:
• 200 OK · 201 Created
• 400 Bad Request (validation failed)
• 401 Unauthorized (not logged in)
• 403 Forbidden (wrong role)
• 404 Not Found
• 500 Internal Server Error

Security Note: Keep secret API keys in server-side .env files — never commit .env to GitHub!

WORKED EXAMPLE
GET /api/students → 200 OK with a JSON list; POST /api/students with missing fields → 400 Bad Request; requesting a missing ID → 404 Not Found.

KEY POINTS TO REMEMBER
• GET reads, POST creates, PUT/PATCH updates, and DELETE removes resources.
• 200 = OK, 201 = Created, 400 = Bad Request, 401 = Unauthorised, 403 = Forbidden, 404 = Not Found, 500 = Server Error.
• Keep secret API keys server-side in .env and add .env to .gitignore.
• Return JSON responses with clear error messages for validation failures.

SUMMARY
Quick guide to CRUD HTTP verbs, JSON responses, status codes, and protecting API secrets on the server.`,
    references: [
      { title: "Node.js Official Docs", url: "https://nodejs.org/en/learn" },
      { title: "MDN — HTTP Status Codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status" },
    ],
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-08T10:15:00.000Z",
  },
  {
    id: "mat-13",
    title: "Linear Search, Binary Search & Big O Basics",
    subjectSlug: "data-structures",
    topic: "Searching Algorithms",
    type: "Study Notes",
    summary:
      "Compare step counts, LIFO stacks vs. FIFO queues, and understand why binary search requires sorted arrays.",
    content: `DEFINITION
Big O notation describes how an algorithm's work grows with input size n; a stack is LIFO (last in, first out) and a queue is FIFO (first in, first out).

EXPLANATION
1. Stacks vs. Queues
• Stack (LIFO — Last In, First Out): like a stack of plates (used for Undo / Back button).
• Queue (FIFO — First In, First Out): like a line at a counter (used for print jobs).

2. Searching Comparison
• Linear Search: checks items one by one. Works on unsorted data. Worst case: O(n).
• Binary Search: checks the middle and discards half each step. Requires SORTED data! Worst case: O(log n).

Example: On 1,000,000 sorted items, binary search takes at most ~20 comparisons instead of 1,000,000!

KEY POINTS TO REMEMBER
• Linear search checks items one by one and works on unsorted data (worst case O(n)).
• Binary search halves the remaining range each step but requires sorted data (worst case O(log n)).
• Stacks support undo history and browser Back; queues support print jobs and scheduling.
• On 1,000,000 sorted items, binary search needs about 20 comparisons at most.

SUMMARY
Compare step counts, LIFO stacks vs. FIFO queues, and understand why binary search requires sorted arrays.`,
    references: [
      { title: "Khan Academy — Algorithms", url: "https://www.khanacademy.org/computing/computer-science/algorithms" },
      { title: "VisuAlgo — Data Structure Visualizers", url: "https://visualgo.net/en" },
    ],
    status: "AI-generated",
    curriculumFlag: "Big O notation depth varies by school — confirm expected complexity topics with teacher.",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-10T09:00:00.000Z",
  },
  {
    id: "mat-14",
    title: "Mobile UI Patterns & Offline-First Thinking",
    subjectSlug: "mobile-development",
    topic: "Touch-Friendly Navigation and UI",
    type: "Study Notes",
    summary:
      "Design thumb-friendly buttons, responsive navigation bars, and resilient experiences for slow networks.",
    content: `DEFINITION
Mobile-first UI design prioritises thumb-reachable controls, simple navigation, and graceful behaviour when the network is slow or unavailable.

EXPLANATION
1. Thumb-Friendly Sizing
Keep tappable buttons at least 44px tall with enough spacing to prevent accidental taps.

2. Clear Navigation
On phones, keep main actions reachable via bottom tabs or a clean hamburger menu. Avoid cramming 8 links onto one narrow line.

3. Handling Weak Connectivity
Always show loading indicators while fetching, clear error messages when offline, and cache lightweight study data locally when possible.

WORKED EXAMPLE
Use a bottom tab bar with 44 px tall targets on a 360 px phone, show a loading spinner while data loads, and display a clear offline message with a Retry button.

KEY POINTS TO REMEMBER
• Keep tappable targets at least 44 × 44 px with enough spacing to avoid mis-taps.
• Use bottom tabs or a clean hamburger menu rather than crowding many links on one row.
• Show loading and error states instead of leaving users guessing.
• Cache small, non-sensitive study data on-device for offline revision.

SUMMARY
Design thumb-friendly buttons, responsive navigation bars, and resilient experiences for slow networks.`,
    references: [
      { title: "React Native Official Docs", url: "https://reactnative.dev/docs/getting-started" },
      { title: "Flutter Official Docs", url: "https://docs.flutter.dev/" },
    ],
    status: "AI-generated",
    curriculumFlag: "Optional enrichment — verify specific framework requirements with your teacher.",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-12T11:45:00.000Z",
  },
];

export const seedMaterials = [...baseMaterials, ...topicMaterials];
