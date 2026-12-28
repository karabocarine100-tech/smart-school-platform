// data/materials.js
// Learning Materials (Section A).
// Content accuracy rule: Clearly label AI-generated content as "AI-generated"
// until reviewed by an administrator ("Admin verified").

export const seedMaterials = [
  {
    id: "mat-1",
    title: "Solving Quadratic Equations Step by Step",
    subjectSlug: "mathematics",
    topic: "Linear and Quadratic Equations",
    type: "Study Notes",
    summary:
      "A clear guide covering factoring, completing the square, and the quadratic formula with worked examples.",
    content:
      "A quadratic equation has the form ax^2 + bx + c = 0 where a ≠ 0. Start by checking if it factors cleanly. Otherwise, use the quadratic formula: x = (-b ± √(b^2 - 4ac)) / (2a). Remember to check the discriminant (b^2 - 4ac): positive gives 2 real roots, zero gives 1 repeated root, and negative gives no real roots.",
    status: "Admin verified",
    fileUrl: "/samples/mathematics-equations-notes.pdf",
    fileName: "mathematics-equations-notes.pdf",
    uploadedAt: "2026-10-05T10:00:00.000Z",
    curriculumFlag: "Standard foundational algebra topic (confirm exact syllabus weighting with teacher).",
  },
  {
    id: "mat-2",
    title: "Functions, Slope and Graph Reading",
    subjectSlug: "mathematics",
    topic: "Functions and Graphs",
    type: "Summary Sheet",
    summary:
      "How to find the slope between two points, identify y-intercepts, and test whether a relation is a function.",
    content:
      "A linear function is written as y = mx + c, where m is the slope (rise / run) and c is the y-intercept. Between points (x1, y1) and (x2, y2), slope m = (y2 - y1) / (x2 - x1). Use the vertical line test on a graph: if any vertical line crosses more than once, the graph is not a function.",
    status: "AI-generated",
    fileUrl: "/samples/mathematics-equations-notes.pdf",
    fileName: "mathematics-equations-notes.pdf",
    uploadedAt: "2026-10-12T08:30:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-3",
    title: "Subject-Verb Agreement & Common Tense Errors",
    subjectSlug: "english",
    topic: "Grammar and Verb Tenses",
    type: "Study Notes",
    summary:
      "Quick checklist to avoid the most common grammar mistakes in national English examinations.",
    content:
      "Singular subjects take singular verbs (The student writes well), while plural subjects take plural verbs (The students write well). Watch out for collective nouns and phrases between the subject and verb, such as 'The list of books is on the desk.' Keep tense consistent inside one paragraph unless time changes.",
    status: "AI-generated",
    fileUrl: "/samples/english-grammar-guide.pdf",
    fileName: "english-grammar-guide.pdf",
    uploadedAt: "2026-10-15T11:20:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-4",
    title: "Ohm's Law and Simple DC Circuits",
    subjectSlug: "physics",
    topic: "Electricity and Ohm's Law",
    type: "PDF Guide",
    summary:
      "Explains voltage, current, resistance, series vs. parallel resistors, and electrical power formulas.",
    content:
      "Ohm's Law states that V = I × R (Voltage in volts = Current in amperes × Resistance in ohms). In series, total resistance adds up (R_total = R1 + R2). In parallel, 1/R_total = 1/R1 + 1/R2. Electrical power is P = V × I, measured in watts (W).",
    status: "Admin verified",
    fileUrl: "/samples/physics-electricity-notes.pdf",
    fileName: "physics-electricity-notes.pdf",
    uploadedAt: "2026-10-18T14:00:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-5",
    title: "Semantic HTML5 Tags Cheat Sheet",
    subjectSlug: "website-development",
    topic: "Semantic HTML5 Structure",
    type: "Study Notes",
    summary:
      "Why semantic tags like <header>, <nav>, <main>, <article>, and <footer> improve accessibility and SEO.",
    content:
      "Instead of wrapping everything in <div> tags, semantic HTML describes meaning. Use <header> for top branding, <nav> for main links, <main> once per page for primary content, <section> for grouped topics, <article> for standalone cards/posts, and <footer> for closing links and credits.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-20T09:15:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-6",
    title: "JavaScript Array Methods: map, filter and reduce",
    subjectSlug: "javascript",
    topic: "Arrays, Objects and Array Methods",
    type: "PDF Guide",
    summary:
      "Learn how to transform, filter, and summarize lists in modern JavaScript without mutating the original array.",
    content:
      "Use .map() when you want a new array of the same length with transformed items (e.g. turning numbers into squares). Use .filter() to keep only items that match a condition (e.g. score >= 50). Use .reduce() to combine all items into one value (e.g. calculating the total sum of quiz scores).",
    status: "Admin verified",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-22T12:45:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-7",
    title: "Working with DOM Events and localStorage",
    subjectSlug: "javascript",
    topic: "DOM Events and localStorage",
    type: "Study Notes",
    summary:
      "How browser storage works with JSON.stringify and JSON.parse, plus common pitfalls to avoid.",
    content:
      "localStorage only stores strings. Before saving an array or object, convert it with JSON.stringify(data). When reading it back, parse it with JSON.parse(raw). Remember that localStorage is cleared if the user wipes browser data and is NOT secure for storing passwords or private server secrets.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-25T16:10:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-8",
    title: "Visual Hierarchy & Contrast for Beginners",
    subjectSlug: "graphic-design",
    topic: "Principles of Visual Design",
    type: "Study Notes",
    summary:
      "Practical design tips using alignment, spacing, and contrast so posters and web screens feel professional.",
    content:
      "Good visual hierarchy guides the reader's eye in order of importance: Title -> Subtitle -> Key Action -> Details. Keep strong contrast between text and background colors, group related items closer together (proximity), and leave generous white space so pages do not feel crowded.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-10-28T11:00:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-9",
    title: "Wireframing User Flows Before Coding",
    subjectSlug: "ui-ux-design",
    topic: "Wireframing and Prototyping",
    type: "Summary Sheet",
    summary:
      "How sketching screens early saves time and catches confusing navigation before writing React components.",
    content:
      "Start with low-fidelity wireframes using boxes, labels, and arrows. Ask three questions: What is the user trying to do? What is the next clear button? What happens if there is an error or empty state? Test the flow with one classmate before building the final UI.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-01T08:00:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-10",
    title: "Python Lists, Dictionaries and Loops",
    subjectSlug: "python",
    topic: "Functions, Lists and Dictionaries",
    type: "Study Notes",
    summary:
      "Beginner-friendly guide with examples showing how to iterate lists and look up values in dictionaries.",
    content:
      "A Python list keeps ordered items using square brackets: scores = [70, 85, 90]. A dictionary stores key-value pairs using curly braces: student = {'name': 'Aline', 'score': 85}. Loop over lists with 'for score in scores:' and safely access dictionary keys with student.get('score').",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-03T13:30:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-11",
    title: "Understanding React Props, State and useEffect",
    subjectSlug: "react",
    topic: "State and Event Handling",
    type: "Study Notes",
    summary:
      "Clear comparison between read-only props and changing state, with a simple guide for defence explanations.",
    content:
      "Props pass data from a parent component down to a child component and should not be edited by the child. State (created with useState) stores data that changes over time inside a component and triggers a re-render when updated. Use useEffect for side effects such as reading localStorage after the page mounts.",
    status: "Admin verified",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-05T15:00:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-12",
    title: "REST API Methods & HTTP Status Codes",
    subjectSlug: "nodejs",
    topic: "HTTP Requests and REST APIs",
    type: "Summary Sheet",
    summary:
      "Essential reference for GET, POST, PUT, DELETE requests and common status codes (200, 201, 400, 401, 404, 500).",
    content:
      "GET reads data, POST creates data, PUT/PATCH updates data, and DELETE removes data. Key status codes: 200 OK, 201 Created, 400 Bad Request (invalid user input), 401 Unauthorized (not logged in), 403 Forbidden (wrong role), 404 Not Found, and 500 Internal Server Error.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-08T10:15:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-13",
    title: "Linear Search vs. Binary Search Explained",
    subjectSlug: "data-structures",
    topic: "Searching Algorithms",
    type: "Study Notes",
    summary:
      "Compare step-by-step performance and understand why binary search requires sorted input data.",
    content:
      "Linear search checks items one by one from start to end — simple, works on unsorted arrays, worst case O(n). Binary search repeatedly splits a sorted array in half — much faster on large lists with worst case O(log n). If the list is unsorted, sort it first or use linear search.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-10T09:00:00.000Z",
    curriculumFlag: "",
  },
  {
    id: "mat-14",
    title: "Mobile UI Ergonomics & Offline Awareness",
    subjectSlug: "mobile-development",
    topic: "Touch-Friendly Navigation and UI",
    type: "Study Notes",
    summary:
      "Guidelines for button sizes, bottom tab navigation, and designing screens that handle slow connections.",
    content:
      "On phones, users tap with thumbs instead of a mouse cursor. Keep buttons at least 44px tall, place primary actions within easy thumb reach, show clear loading spinners when fetching data, and cache key content locally when possible so students can still read notes offline.",
    status: "AI-generated",
    fileUrl: "/samples/javascript-fundamentals-notes.pdf",
    fileName: "javascript-fundamentals-notes.pdf",
    uploadedAt: "2026-11-12T11:45:00.000Z",
    curriculumFlag: "Optional enrichment — verify specific framework requirements with your teacher.",
  },
];
