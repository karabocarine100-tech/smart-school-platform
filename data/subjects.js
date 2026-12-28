// data/subjects.js
// One combined subject library containing 12 subjects (3 General + 9 Tech/IT).
// No Level 3/4/5 division is used in the student-facing library.
// Administrators can add, edit, or delete subjects via the Admin Dashboard.

export const SUBJECT_CATEGORIES = ["General Subjects", "Tech / IT Subjects"];

export const seedSubjects = [
  {
    slug: "mathematics",
    name: "Mathematics",
    category: "General Subjects",
    description:
      "Build strong problem-solving skills in algebra, functions, trigonometry, and introductory calculus for national examinations.",
    icon: "calculator",
    accent: "indigo",
    topics: [
      {
        id: "math-1",
        title: "Linear and Quadratic Equations",
        summary: "Solving linear equations, factoring quadratics, and applying the quadratic formula.",
      },
      {
        id: "math-2",
        title: "Functions and Graphs",
        summary: "Domain, range, slope, intercepts, and interpreting linear and quadratic graphs.",
      },
      {
        id: "math-3",
        title: "Exponents and Logarithms",
        summary: "Laws of indices, simplifying powers, and basic logarithmic properties.",
      },
      {
        id: "math-4",
        title: "Trigonometry and Probability",
        summary: "SOH-CAH-TOA ratios, right-angle triangles, and basic event probability.",
      },
    ],
  },
  {
    slug: "english",
    name: "English",
    category: "General Subjects",
    description:
      "Improve grammar accuracy, reading comprehension, academic vocabulary, and formal essay writing for exams.",
    icon: "book",
    accent: "sky",
    topics: [
      {
        id: "eng-1",
        title: "Grammar and Verb Tenses",
        summary: "Mastering present, past, future, and perfect tenses with subject-verb agreement.",
      },
      {
        id: "eng-2",
        title: "Reading Comprehension",
        summary: "Identifying main ideas, supporting evidence, tone, and inference in passages.",
      },
      {
        id: "eng-3",
        title: "Formal and Essay Writing",
        summary: "Structuring introductions, body paragraphs, transitions, and formal letters.",
      },
    ],
  },
  {
    slug: "physics",
    name: "Physics",
    category: "General Subjects",
    description:
      "Understand core physical laws covering motion, forces, electricity, energy, and wave behaviour.",
    icon: "atom",
    accent: "violet",
    topics: [
      {
        id: "phy-1",
        title: "Kinematics and Linear Motion",
        summary: "Speed, velocity, acceleration, and interpreting distance-time graphs.",
      },
      {
        id: "phy-2",
        title: "Newton's Laws and Forces",
        summary: "Inertia, F = ma, action-reaction pairs, friction, and equilibrium.",
      },
      {
        id: "phy-3",
        title: "Electricity and Ohm's Law",
        summary: "Current, voltage, resistance, series and parallel circuits, and electric power.",
      },
    ],
  },
  {
    slug: "website-development",
    name: "Website Development",
    category: "Tech / IT Subjects",
    description:
      "Learn semantic HTML5, modern CSS layouts, responsive design, and web accessibility from the ground up.",
    icon: "globe",
    accent: "emerald",
    topics: [
      {
        id: "web-1",
        title: "Semantic HTML5 Structure",
        summary: "Using header, nav, main, section, article, forms, and accessible attributes.",
      },
      {
        id: "web-2",
        title: "CSS Flexbox and Grid",
        summary: "Building flexible navigation bars, card grids, and page layouts cleanly.",
      },
      {
        id: "web-3",
        title: "Responsive Design and Media Queries",
        summary: "Mobile-first styling, fluid typography, and adapting layouts to all screen sizes.",
      },
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript Fundamentals",
    category: "Tech / IT Subjects",
    description:
      "Master variables, functions, arrays, objects, DOM manipulation, and asynchronous programming for interactive web apps.",
    icon: "code",
    accent: "amber",
    topics: [
      {
        id: "js-1",
        title: "Variables, Data Types and Operators",
        summary: "Using let and const, primitives, equality comparisons, and template literals.",
      },
      {
        id: "js-2",
        title: "Functions, Scope and Control Flow",
        summary: "Function declarations, arrow functions, conditionals, loops, and block scope.",
      },
      {
        id: "js-3",
        title: "Arrays, Objects and Array Methods",
        summary: "Storing structured data and transforming lists with map, filter, and reduce.",
      },
      {
        id: "js-4",
        title: "DOM Events and localStorage",
        summary: "Handling clicks and form submissions, updating UI state, and persisting browser data.",
      },
    ],
  },
  {
    slug: "graphic-design",
    name: "Basic Graphic Design",
    category: "Tech / IT Subjects",
    description:
      "Explore visual hierarchy, color theory, typography, and layout principles for clean digital and print communication.",
    icon: "palette",
    accent: "rose",
    topics: [
      {
        id: "gd-1",
        title: "Principles of Visual Design",
        summary: "Balance, contrast, alignment, proximity, repetition, and white space.",
      },
      {
        id: "gd-2",
        title: "Color Theory and Contrast",
        summary: "Primary, complementary, and analogous color schemes plus readability contrast.",
      },
      {
        id: "gd-3",
        title: "Typography and Hierarchy",
        summary: "Pairing fonts, sizing headings vs. body text, and improving legibility.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    category: "Tech / IT Subjects",
    description:
      "Design user-centered digital products through research, wireframing, prototyping, and usability testing.",
    icon: "layout",
    accent: "teal",
    topics: [
      {
        id: "ux-1",
        title: "User Research and Personas",
        summary: "Understanding learner/user goals, pain points, and mapping user journeys.",
      },
      {
        id: "ux-2",
        title: "Wireframing and Prototyping",
        summary: "Low-fidelity sketches, interactive Figma prototypes, and clear navigation flows.",
      },
      {
        id: "ux-3",
        title: "Usability and Accessibility",
        summary: "Evaluating clarity, keyboard navigation, color contrast, and feedback states.",
      },
    ],
  },
  {
    slug: "python",
    name: "Python Programming",
    category: "Tech / IT Subjects",
    description:
      "Write clean Python programs using variables, loops, functions, lists, dictionaries, and basic file handling.",
    icon: "terminal",
    accent: "cyan",
    topics: [
      {
        id: "py-1",
        title: "Python Syntax and Data Types",
        summary: "Variables, strings, integers, floats, booleans, and user input/output.",
      },
      {
        id: "py-2",
        title: "Conditionals and Loops",
        summary: "Using if/elif/else, for loops, while loops, and break/continue cleanly.",
      },
      {
        id: "py-3",
        title: "Functions, Lists and Dictionaries",
        summary: "Modular functions, return values, list slicing, and key-value lookups.",
      },
    ],
  },
  {
    slug: "react",
    name: "React Development",
    category: "Tech / IT Subjects",
    description:
      "Build reusable user interfaces with React components, props, state, hooks, and modern Next.js routing.",
    icon: "layers",
    accent: "blue",
    topics: [
      {
        id: "react-1",
        title: "Components, JSX and Props",
        summary: "Breaking interfaces into small reusable functions and passing data down with props.",
      },
      {
        id: "react-2",
        title: "State and Event Handling",
        summary: "Managing dynamic UI data with useState and handling forms and button clicks.",
      },
      {
        id: "react-3",
        title: "Effects and Conditional Rendering",
        summary: "Synchronizing with localStorage via useEffect and showing loading/error states.",
      },
    ],
  },
  {
    slug: "nodejs",
    name: "Node.js Development",
    category: "Tech / IT Subjects",
    description:
      "Understand server-side JavaScript, npm packages, REST APIs, and request-response architecture.",
    icon: "server",
    accent: "lime",
    topics: [
      {
        id: "node-1",
        title: "Node.js Runtime and Modules",
        summary: "How JavaScript runs outside the browser, CommonJS vs. ES modules, and npm scripts.",
      },
      {
        id: "node-2",
        title: "HTTP Requests and REST APIs",
        summary: "GET, POST, PUT, DELETE methods, JSON payloads, and standard HTTP status codes.",
      },
      {
        id: "node-3",
        title: "Environment Variables and Security Basics",
        summary: "Keeping API keys on the server with .env files and validating incoming data.",
      },
    ],
  },
  {
    slug: "data-structures",
    name: "Data Structures and Algorithms",
    category: "Tech / IT Subjects",
    description:
      "Strengthen logical thinking with arrays, stacks, queues, searching, sorting, and Big O complexity basics.",
    icon: "network",
    accent: "purple",
    topics: [
      {
        id: "dsa-1",
        title: "Arrays, Stacks and Queues",
        summary: "LIFO vs. FIFO behavior and choosing the right structure for a task.",
      },
      {
        id: "dsa-2",
        title: "Searching Algorithms",
        summary: "Comparing linear search and binary search step counts on sorted data.",
      },
      {
        id: "dsa-3",
        title: "Sorting and Time Complexity",
        summary: "Understanding bubble/insertion/merge sort ideas and Big O notation basics.",
      },
    ],
  },
  {
    slug: "mobile-development",
    name: "Mobile Application Development",
    category: "Tech / IT Subjects",
    description:
      "Learn core mobile UI patterns, navigation stacks, responsive screens, and offline-friendly app concepts.",
    icon: "smartphone",
    accent: "orange",
    topics: [
      {
        id: "mob-1",
        title: "Mobile Platforms and Frameworks",
        summary: "Comparing native development with cross-platform tools like React Native and Flutter.",
      },
      {
        id: "mob-2",
        title: "Touch-Friendly Navigation and UI",
        summary: "Bottom tabs, safe areas, tap target sizing, and screen density awareness.",
      },
      {
        id: "mob-3",
        title: "Local Storage and App Lifecycle",
        summary: "Handling foreground/background states and saving data when connectivity is weak.",
      },
    ],
  },
];
