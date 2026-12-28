// data/topicMaterials.js
// Additional AI-generated topic notes covering the remaining topics in data/subjects.js.
// Every note uses the same structure: Definition, Explanation, Worked Example,
// Key Points to Remember, and Summary, plus trustworthy external references.
// All items are explicitly labeled "AI-generated" until reviewed by an administrator.

export const topicMaterials = [
  {
    id: "mat-15",
    title: "Laws of Indices and Logarithms",
    subjectSlug: "mathematics",
    topic: "Exponents and Logarithms",
    type: "Study Notes",
    summary:
      "Learn the laws of indices, negative and zero powers, and how logarithms reverse exponentiation.",
    content: `DEFINITION
An exponent (index) tells you how many times a base is multiplied by itself: aⁿ = a × a × ... × a (n times). A logarithm answers the question "what power gives this value?": if aˣ = b, then logₐ(b) = x (a > 0, a ≠ 1, b > 0).

EXPLANATION
Core laws of indices:
• aᵐ × aⁿ = aᵐ⁺ⁿ
• aᵐ ÷ aⁿ = aᵐ⁻ⁿ
• (aᵐ)ⁿ = aᵐⁿ
• a⁰ = 1 (a ≠ 0)
• a⁻ⁿ = 1 / aⁿ
• (ab)ⁿ = aⁿbⁿ

Core laws of logarithms:
• logₐ(xy) = logₐ(x) + logₐ(y)
• logₐ(x / y) = logₐ(x) − logₐ(y)
• logₐ(xⁿ) = n·logₐ(x)
• logₐ(a) = 1 and logₐ(1) = 0

WORKED EXAMPLE
Simplify 2³ × 2⁴ and evaluate log₁₀(1000):
• 2³ × 2⁴ = 2⁷ = 128.
• 1000 = 10³, so log₁₀(1000) = 3.
Solve 2ˣ = 32: write 32 = 2⁵, therefore x = 5.

KEY POINTS TO REMEMBER
• You can only add exponents when the bases are the same.
• A negative exponent means a reciprocal, not a negative number.
• log₁₀ is called the common logarithm; logₑ (ln) uses Euler's number e ≈ 2.718.

SUMMARY
Indices are shorthand for repeated multiplication, and logarithms are the inverse operation used to solve for unknown powers. Master the laws above and always rewrite both sides with the same base before comparing exponents.`,
    references: [
      { title: "Khan Academy — Exponent Properties", url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:exponent-properties" },
      { title: "Math is Fun — Logarithms", url: "https://www.mathsisfun.com/algebra/logarithms.html" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-16",
    title: "Right-Angle Trigonometry and Basic Probability",
    subjectSlug: "mathematics",
    topic: "Trigonometry and Probability",
    type: "Study Notes",
    summary:
      "Use SOH-CAH-TOA to solve right-angled triangles and calculate simple event probabilities.",
    content: `DEFINITION
In a right-angled triangle, relative to an acute angle θ: sin(θ) = opposite / hypotenuse, cos(θ) = adjacent / hypotenuse, tan(θ) = opposite / adjacent. Probability of an equally likely event E is P(E) = (favourable outcomes) / (total possible outcomes), from 0 to 1.

EXPLANATION
SOH-CAH-TOA is a memory aid for the three trigonometric ratios. Label the hypotenuse (longest side, opposite the 90° angle), then the side opposite θ and the side adjacent to θ. To find a missing angle, use the inverse functions sin⁻¹, cos⁻¹, or tan⁻¹.
For probability, list the sample space first. Complementary events satisfy P(not E) = 1 − P(E). Mutually exclusive events cannot occur together, so P(A or B) = P(A) + P(B).

WORKED EXAMPLE
A right triangle has opposite = 3 cm and hypotenuse = 5 cm, so sin(θ) = 3/5 = 0.6 and θ ≈ 36.9°.
A fair 6-sided die is rolled: P(even) = 3/6 = 1/2; P(not even) = 1 − 1/2 = 1/2.

KEY POINTS TO REMEMBER
• Trigonometric ratios only apply directly to right-angled triangles.
• Use Pythagoras (a² + b² = c²) to find a missing side before using a ratio.
• Probabilities always lie between 0 and 1, and all outcomes of a sample space sum to 1.

SUMMARY
Trigonometry links angles to side ratios in right-angled triangles, while probability measures how likely an event is. Label the triangle carefully and list the sample space before calculating.`,
    references: [
      { title: "Khan Academy — Right Triangle Trigonometry", url: "https://www.khanacademy.org/math/geometry/hs-geo-trig" },
      { title: "Math is Fun — Probability", url: "https://www.mathsisfun.com/data/probability.html" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-17",
    title: "Reading Comprehension: Main Ideas and Inference",
    subjectSlug: "english",
    topic: "Reading Comprehension",
    type: "Study Notes",
    summary:
      "Identify main ideas, supporting evidence, tone, and implied meaning in exam passages.",
    content: `DEFINITION
Reading comprehension is the ability to understand, interpret, and evaluate a written passage. The main idea is the central point; supporting details are the facts or examples that develop it; an inference is a conclusion suggested by the text but not stated directly.

EXPLANATION
A strong exam answer uses evidence from the passage:
1. Read the questions first to know what to look for.
2. Skim for the topic sentence, often near the start or end of a paragraph.
3. Underline keywords and signal words (however, therefore, in contrast, for example).
4. For "infer" or "imply" questions, combine stated facts with context — never invent information.
5. For tone questions, look at descriptive word choices (formal, sarcastic, hopeful, critical).

WORKED EXAMPLE
Passage: "Although the new bus route reduced travel time by 20 minutes, residents near the depot complained about early-morning noise."
Question: What is the writer's attitude?
Answer: Balanced/objective — the writer presents a benefit and a drawback with "although", without taking sides.
Inference: The route solved one problem but created another for some residents.

KEY POINTS TO REMEMBER
• Distinguish what the text says from what you assume.
• Quote or paraphrase short phrases to support answers.
• Watch contrast markers ("however", "although") — they often introduce the main point.
• Answer "in your own words" questions without copying whole sentences.

SUMMARY
Read actively, locate the main idea and supporting evidence, and base every inference on stated details. Evidence-based answers score more reliably than guesses.`,
    references: [
      { title: "Purdue OWL — Reading Comprehension Strategies", url: "https://owl.purdue.edu/owl/general_writing/academic_writing/reading/index.html" },
      { title: "BBC Bitesize — Reading Comprehension", url: "https://www.bbc.co.uk/bitesize/topics/zsjxg2p" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-18",
    title: "Formal Letters and Structured Essay Writing",
    subjectSlug: "english",
    topic: "Formal and Essay Writing",
    type: "Study Notes",
    summary:
      "Plan introductions, cohesive body paragraphs, and formal letter layout for examinations.",
    content: `DEFINITION
Formal writing uses clear, precise, standard English without slang or contractions. An essay presents a controlled argument or discussion; a formal letter communicates with an organisation, official, or employer using a set layout.

EXPLANATION
Essay structure:
• Introduction: hook/context + clear thesis statement stating your position.
• Body paragraphs: one main idea each, beginning with a topic sentence, supported by evidence and explanation (PEEL: Point, Evidence, Explanation, Link).
• Conclusion: restate the argument in fresh words and give a final judgement.
• Cohesion: use logical linkers (furthermore, however, consequently, in contrast).

Formal letter layout:
Sender address → date → recipient address → salutation (Dear Sir/Madam or Dear Mr/Ms ...) → subject/purpose → body paragraphs → closing (Yours faithfully / Yours sincerely) → signature and printed name.

WORKED EXAMPLE
Thesis: "School libraries remain essential because they support independent research, provide equitable access to books, and quiet study space."
Topic sentence: "First, a library teaches students how to find and evaluate sources independently."
Notice how each paragraph previews one reason from the thesis.

KEY POINTS TO REMEMBER
• Never use emojis, text abbreviations, or "gonna/wanna" in formal writing.
• Keep paragraphs focused: one idea per paragraph.
• "Yours faithfully" pairs with Dear Sir/Madam; "Yours sincerely" pairs with a named recipient.
• Reserve 5 minutes to proofread spelling, punctuation, and agreement.

SUMMARY
Plan before writing, state your position clearly, develop each point with evidence, and close formally. Clear structure and accurate language matter more than complex vocabulary.`,
    references: [
      { title: "Purdue OWL — Writing an Essay", url: "https://owl.purdue.edu/owl/general_writing/academic_writing/essay_writing/index.html" },
      { title: "BBC Bitesize — Formal Writing", url: "https://www.bbc.co.uk/bitesize/guides/ztjmbk7/revision/1" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-19",
    title: "Speed, Velocity, Acceleration and Motion Graphs",
    subjectSlug: "physics",
    topic: "Kinematics and Linear Motion",
    type: "Study Notes",
    summary:
      "Distinguish scalar and vector motion quantities and interpret distance-time and speed-time graphs.",
    content: `DEFINITION
Speed = distance / time (scalar, SI unit m/s). Velocity = displacement / time (vector: magnitude plus direction). Acceleration = change in velocity / time (m/s²). Displacement is the straight-line change in position with direction.

EXPLANATION
Graph interpretation:
• Distance–time graph: gradient = speed; a horizontal line means stationary.
• Displacement–time graph: gradient = velocity; a negative gradient means motion in the opposite direction.
• Speed–time graph: gradient = acceleration; area under the graph = distance travelled.
• Constant acceleration obeys v = u + at and s = ut + ½at² (u = initial velocity, v = final velocity, s = displacement, t = time).

WORKED EXAMPLE
A cyclist travels 150 m in 30 s: speed = 150 / 30 = 5 m/s.
A car accelerates uniformly from 4 m/s to 16 m/s in 6 s: a = (16 − 4) / 6 = 2 m/s².
On a speed–time triangle of base 10 s and height 20 m/s, distance = ½ × 10 × 20 = 100 m.

KEY POINTS TO REMEMBER
• Convert km/h to m/s by dividing by 3.6.
• Average speed = total distance ÷ total time (not the mean of two speeds).
• The area under a speed–time graph gives distance, even when speed changes.
• State direction when answering a velocity question.

SUMMARY
Kinematics describes motion with speed, velocity, and acceleration. Read gradients for rates of change and areas for distance, and always check units before substituting into equations.`,
    references: [
      { title: "Khan Academy — Motion in One Dimension", url: "https://www.khanacademy.org/science/physics/one-dimensional-motion" },
      { title: "BBC Bitesize — Motion and Forces", url: "https://www.bbc.co.uk/bitesize/topics/zq6t7ty" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm which kinematic equations are required for your national exam.",
  },
  {
    id: "mat-20",
    title: "Newton's Laws, F = ma and Equilibrium",
    subjectSlug: "physics",
    topic: "Newton's Laws and Forces",
    type: "Study Notes",
    summary:
      "Apply the three laws of motion, resultant force, and friction to solve force problems.",
    content: `DEFINITION
A force is a push or pull measured in newtons (N) that can change an object's motion or shape. Newton's first law: an object stays at rest or in uniform straight-line motion unless a non-zero resultant force acts. Second law: F = ma (resultant force = mass × acceleration). Third law: every action has an equal and opposite reaction on a different body.

EXPLANATION
• Resultant force is the vector sum of all forces. If it is zero, forces are balanced and acceleration is zero.
• Weight = mg, where g ≈ 9.8 m/s² near Earth's surface; mass (kg) differs from weight (N).
• Friction opposes motion; it increases with surface roughness and normal contact force.
• Free-body diagrams show all forces with arrows whose length represents magnitude.

WORKED EXAMPLE
A 5 kg box is pulled with 30 N to the right while friction is 10 N to the left.
Resultant force = 30 − 10 = 20 N to the right.
a = F / m = 20 / 5 = 4 m/s² to the right.

KEY POINTS TO REMEMBER
• Always calculate the resultant force before using F = ma.
• Action–reaction pairs act on two different objects, so they do not cancel each other.
• Balanced forces mean constant velocity, not necessarily rest.
• Weight changes on other planets; mass does not.

SUMMARY
Forces determine acceleration through F = ma. Draw a free-body diagram, sum forces with direction, and check that units are newtons, kilograms, and m/s².`,
    references: [
      { title: "Khan Academy — Newton's Laws of Motion", url: "https://www.khanacademy.org/science/physics/forces-newtons-laws" },
      { title: "OpenStax — Dynamics: Newton's Laws", url: "https://openstax.org/books/college-physics/pages/5-1-forces" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-21",
    title: "CSS Flexbox and Grid Layouts",
    subjectSlug: "website-development",
    topic: "CSS Flexbox and Grid",
    type: "Study Notes",
    summary:
      "Arrange page elements with Flexbox for one-dimensional rows and Grid for two-dimensional layouts.",
    content: `DEFINITION
Flexbox is a CSS layout model for distributing space along one axis (a row or a column). CSS Grid is a two-dimensional layout model that controls rows and columns simultaneously.

EXPLANATION
Flexbox (display: flex on the parent):
• flex-direction: row | column (main axis direction)
• justify-content: controls spacing along the main axis (center, space-between, space-around)
• align-items: controls alignment on the cross axis (stretch, center, flex-start)
• flex-wrap: allows items to move to a new line
• flex: 1 makes an item grow to share available space

CSS Grid (display: grid on the parent):
• grid-template-columns: repeat(3, 1fr) defines three equal columns
• gap: spacing between tracks
• grid-column: span 2 lets an item occupy two columns
• Use fr units for flexible tracks and minmax() for responsive minimums.

WORKED EXAMPLE
.card-row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.gallery .featured { grid-column: span 2; }

KEY POINTS TO REMEMBER
• Use Flexbox for navigation bars, button groups, and single-row/column alignment.
• Use Grid for page shells, card galleries, and aligned multi-row content.
• Set gap instead of margins for predictable spacing.
• Check overflow on narrow screens; combine with responsive breakpoints.

SUMMARY
Flexbox handles one-dimensional alignment, while Grid handles rows and columns together. Most modern pages use Grid for the overall structure and Flexbox inside individual components.`,
    references: [
      { title: "MDN — CSS Flexbox", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox" },
      { title: "MDN — CSS Grid Layout", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-22",
    title: "Responsive Design and Media Queries",
    subjectSlug: "website-development",
    topic: "Responsive Design and Media Queries",
    type: "Study Notes",
    summary:
      "Build layouts that adapt smoothly from mobile phones to wide desktop screens.",
    content: `DEFINITION
Responsive web design makes a page usable on any screen size using flexible layouts, scalable media, and CSS media queries that apply different styles at specified viewport widths.

EXPLANATION
Core techniques:
• Set <meta name="viewport" content="width=device-width, initial-scale=1"> in the document head.
• Use relative units (%, rem, fr, vw) rather than fixed pixel widths for containers.
• Use max-width: 100% on images so they never overflow their parent.
• Mobile-first CSS: write the base styles for small screens, then add @media (min-width: 768px) enhancements.
• Common breakpoints: 640 px (large phones), 768 px (tablets), 1024 px (desktops), 1280 px (wide screens).
• Test both layout (no horizontal scroll) and touch targets (at least 44 px).

WORKED EXAMPLE
.cards { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(3, 1fr); }
}

KEY POINTS TO REMEMBER
• Mobile-first styles are shorter and easier to maintain than desktop-first overrides.
• Avoid fixed widths on body or main containers; use max-width with auto margins instead.
• Test with browser DevTools device emulation and check document.scrollWidth <= window.innerWidth.
• Never disable zoom in the viewport meta tag (accessibility issue).

SUMMARY
Responsive design combines fluid widths, flexible images, and well-chosen media queries. Start with the smallest screen, add columns as space allows, and verify there is no horizontal overflow.`,
    references: [
      { title: "MDN — Responsive Design", url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design" },
      { title: "web.dev — Responsive Web Design Basics", url: "https://web.dev/articles/responsive-web-design-basics" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-23",
    title: "JavaScript Variables, Data Types and Operators",
    subjectSlug: "javascript",
    topic: "Variables, Data Types and Operators",
    type: "Study Notes",
    summary:
      "Declare variables safely, distinguish primitive types, and use comparison and logical operators correctly.",
    content: `DEFINITION
A variable is a named container for a value. JavaScript has primitive types (string, number, boolean, null, undefined, symbol, bigint) and objects (including arrays and functions). Operators manipulate or compare values.

EXPLANATION
Declarations:
• const for values that will not be reassigned (default choice)
• let for values that change (for loop counters, scores)
• Avoid var because of function-scope and hoisting surprises

Operators:
• Arithmetic: +, -, *, /, % (remainder), ** (exponent)
• Strict equality: === compares value AND type; == converts types and can mislead
• Logical: && (AND), || (OR), ! (NOT)
• typeof null returns "object" (a well-known JavaScript quirk)
• Template literals use backticks: \`Score: \${score}%\`

WORKED EXAMPLE
const price = 25;
let total = price * 2;
console.log(5 === "5"); // false (number vs string)
console.log(5 == "5");  // true (type coercion)
console.log(total > 40 && price < 30); // true

KEY POINTS TO REMEMBER
• Prefer const, then let; never use var in new code.
• Always use === and !== to avoid unexpected type coercion.
• Numbers are floating-point: 0.1 + 0.2 is 0.30000000000000004, so round when displaying money.
• undefined means "declared but no value"; null means "intentionally empty".

SUMMARY
Use const/let, strict comparisons, and clear types. Understanding coercion and floating-point arithmetic prevents many common exam and debugging mistakes.`,
    references: [
      { title: "MDN — JavaScript Data Types", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures" },
      { title: "javascript.info — Variables", url: "https://javascript.info/variables" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-24",
    title: "Functions, Scope, Conditions and Loops",
    subjectSlug: "javascript",
    topic: "Functions, Scope and Control Flow",
    type: "Study Notes",
    summary:
      "Write reusable functions and control execution with if/else, for, and while statements.",
    content: `DEFINITION
A function is a named block of reusable code that takes inputs (parameters) and optionally returns a value. Scope determines where a variable is accessible: block scope ({ }), function scope, or module/global scope. Control flow statements choose which instructions run and how often.

EXPLANATION
• Declare functions with function name(params) { ... } or const fn = (params) => { ... } (arrow function).
• return exits the function and sends a value back; without return, the result is undefined.
• if / else if / else branches on a boolean condition; use && and || to combine tests.
• for (let i = 0; i < n; i++) repeats a known number of times.
• while (condition) repeats while a condition is true — ensure the condition eventually becomes false.
• Use break to exit a loop early and continue to skip to the next iteration.
• Variables declared with let/const inside { } are block-scoped.

WORKED EXAMPLE
function getGrade(mark) {
  if (mark >= 80) return "A";
  if (mark >= 50) return "Pass";
  return "Needs revision";
}
let sum = 0;
for (let i = 1; i <= 5; i++) sum += i; // sum = 15

KEY POINTS TO REMEMBER
• Always provide a stopping condition in a while loop to avoid an infinite loop.
• Prefer declarative array methods (.map, .filter, .reduce) when transforming arrays.
• Keep functions short and focused on one task.
• A return statement ends the function immediately.

SUMMARY
Functions organise logic into reusable units, while conditions and loops decide the flow of execution. Scope rules with let/const keep variables predictable and prevent accidental overwrites.`,
    references: [
      { title: "MDN — Functions", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
      { title: "MDN — Control Flow", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-25",
    title: "Color Theory and Accessible Contrast",
    subjectSlug: "graphic-design",
    topic: "Color Theory and Contrast",
    type: "Study Notes",
    summary:
      "Use the color wheel, harmony, and WCAG contrast ratios to build readable visual designs.",
    content: `DEFINITION
Color theory studies how colors relate on the color wheel (hue, saturation, lightness). Contrast is the difference in luminance between foreground and background text, which determines readability.

EXPLANATION
• Primary colors (traditional RYB): red, yellow, blue. Secondary: orange, green, purple.
• Complementary colors sit opposite each other (blue/orange) and create strong emphasis.
• Analogous colors sit next to each other (blue/teal/green) and feel harmonious.
• Triadic schemes use three evenly spaced colors for balanced variety.
• WCAG 2.2 minimum contrast: 4.5:1 for normal body text, 3:1 for large text (≥18 pt or ≥14 pt bold) and UI components.
• Use one dominant color (~60%), a supporting color (~30%), and an accent (~10%).

WORKED EXAMPLE
Dark navy #0f172a text on white #ffffff has a contrast ratio above 15:1 — passes AAA.
Light grey #94a3b8 text on white #ffffff is about 2.6:1 — fails body-text requirements; darken it to #475569 (~7.5:1) instead.

KEY POINTS TO REMEMBER
• Never rely on color alone to convey meaning (add icons or labels).
• Check contrast with a WCAG contrast checker before publishing.
• Limit accent colors so important actions stand out.
• Desaturated backgrounds with saturated call-to-action buttons improve focus.

SUMMARY
Choose a simple harmonious palette, reserve accents for emphasis, and verify text contrast against WCAG ratios. Attractive design must remain legible for every user.`,
    references: [
      { title: "W3C — Understanding Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
      { title: "Interaction Design Foundation — Color Theory", url: "https://www.interaction-design.org/literature/topics/color-theory" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-26",
    title: "Typography and Visual Hierarchy",
    subjectSlug: "graphic-design",
    topic: "Typography and Hierarchy",
    type: "Study Notes",
    summary:
      "Guide the reader's eye using type scale, spacing, alignment, and clear heading structure.",
    content: `DEFINITION
Typography is the art of arranging text for legibility and meaning. Visual hierarchy is the ordering of elements so the most important information is noticed first.

EXPLANATION
Typography basics:
• Font families: serif (formal/editorial), sans-serif (clean/screen-friendly), monospace (code).
• Type scale: use 2–3 sizes with clear contrast (e.g. 2rem H1, 1.25rem H2, 1rem body).
• Line height: about 1.5× font size for body paragraphs; line length 45–75 characters.
• Weight and color distinguish headings from body text.

Hierarchy principles:
• Size and weight: larger, bolder elements dominate.
• Position: top-left is usually read first in left-to-right languages.
• Spacing (white space): group related items closely and separate sections generously.
• Alignment and repetition create order; contrast signals what is different.

WORKED EXAMPLE
A study card uses: bold 20 px title → small colored subject tag → 14 px summary with 1.5 line height → clear "Read Notes" button. The reader's eye moves from title to action without confusion.

KEY POINTS TO REMEMBER
• Use at most two font families in one design.
• Body text should never be smaller than 16 px on the web.
• Consistent heading levels (H1 → H2 → H3) help both readers and screen readers.
• Empty space is an active design element, not wasted space.

SUMMARY
Good typography makes text effortless to read, and hierarchy tells the reader where to look first. Combine a clear type scale with consistent spacing and alignment.`,
    references: [
      { title: "web.dev — Typography and Readability", url: "https://web.dev/articles/fonts" },
      { title: "Interaction Design Foundation — Visual Hierarchy", url: "https://www.interaction-design.org/literature/topics/visual-hierarchy" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-27",
    title: "User Research and Personas",
    subjectSlug: "ui-ux-design",
    topic: "User Research and Personas",
    type: "Study Notes",
    summary:
      "Gather evidence about real users and turn findings into clear personas and user needs.",
    content: `DEFINITION
User research is the systematic study of users' goals, behaviours, and pain points. A persona is a fictional but evidence-based profile representing a key user group, used to keep design decisions user-centred.

EXPLANATION
Research methods:
• Interviews: open-ended questions to understand motivations and context.
• Surveys: collect quantitative patterns from a larger group.
• Observation / usability testing: watch users attempt real tasks and record where they struggle.
• Analytics: review actual usage data where available.

Building a persona:
1. Group similar behaviours and needs from research notes.
2. Give the persona a name, role, goal, technical confidence, and constraints.
3. Write 2–3 specific needs and frustrations (e.g. "wants to find practice questions by difficulty quickly").
4. Base every statement on evidence — avoid invented stereotypes.

WORKED EXAMPLE
Persona: "Aline, Level 5 student — revises on a low-cost Android phone after school. Goal: find one topic's notes and 5 practice questions in under 3 minutes. Pain point: confusing section codes and long page loads."

KEY POINTS TO REMEMBER
• Research solves the right problem before you design the solution.
• Ask about past behaviour, not just hypothetical opinions ("What did you do last time?" vs "Would you use this?").
• Test with at least 5 users to catch most obvious usability issues.
• A persona should include goals and constraints, not just a photo and age.

SUMMARY
User research replaces assumptions with evidence, and personas make those findings actionable. Interview, observe, group patterns, and design for the goals and constraints of real users.`,
    references: [
      { title: "Nielsen Norman Group — Personas", url: "https://www.nngroup.com/articles/personas/" },
      { title: "Interaction Design Foundation — User Research", url: "https://www.interaction-design.org/literature/topics/user-research" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-28",
    title: "Usability, Accessibility and WCAG Basics",
    subjectSlug: "ui-ux-design",
    topic: "Usability and Accessibility",
    type: "Study Notes",
    summary:
      "Design interfaces that are easy to learn, keyboard-friendly, screen-reader compatible, and readable.",
    content: `DEFINITION
Usability measures how effectively, efficiently, and satisfactorily users can complete tasks. Accessibility ensures people with disabilities (visual, motor, hearing, cognitive) can use the product equally.

EXPLANATION
Key WCAG 2.2 principles (POUR):
• Perceivable: text alternatives for images, captions for media, contrast ≥4.5:1.
• Operable: full keyboard access, visible focus rings, sufficient time, no seizure-inducing flashes.
• Understandable: clear labels, consistent navigation, helpful error messages.
• Robust: valid semantic HTML (button, nav, main, label) that works with assistive tech.

Practical checks:
• Every form input has a <label> or aria-label.
• Interactive elements are reachable with Tab and activated with Enter/Space.
• Buttons have descriptive text ("Submit Quiz", not just "Click here").
• Test with zoom to 200% and on a 360 px-wide screen.

WORKED EXAMPLE
An image-only icon button with no accessible name fails screen-reader users. Fix: add aria-label="Open menu" and a visible focus outline (e.g. outline: 2px solid #2563eb).

KEY POINTS TO REMEMBER
• Accessibility is not an optional extra; it improves usability for everyone.
• Semantic HTML solves many accessibility problems automatically.
• Colour must never be the only indicator of status — add text or icons.
• Error messages should say how to fix the problem, not just "Invalid input".

SUMMARY
Build with semantic HTML, keyboard navigation, readable contrast, and clear labels. Accessibility and usability reinforce each other and should be checked throughout design, not at the end.`,
    references: [
      { title: "W3C — WCAG 2.2 Quick Reference", url: "https://www.w3.org/WAI/WCAG22/quickref/" },
      { title: "MDN — Accessibility", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-29",
    title: "Python Syntax, Variables and Data Types",
    subjectSlug: "python",
    topic: "Python Syntax and Data Types",
    type: "Study Notes",
    summary:
      "Use indentation, variables, and core Python data types (int, float, str, bool, list, dict).",
    content: `DEFINITION
Python is a high-level, dynamically typed language where code blocks are defined by indentation (usually 4 spaces) instead of braces. A variable name refers to an object; its type is inferred at runtime.

EXPLANATION
Common built-in types:
• int: whole numbers (7, -3)
• float: decimals (3.14)
• str: text in quotes ("Hello")
• bool: True or False
• list: ordered, changeable collection [1, 2, 3]
• tuple: ordered, unchangeable (1, 2, 3)
• dict: key–value pairs {"name": "Aline", "mark": 85}
• set: unordered unique values {1, 2, 3}

Useful functions: type(x), len(x), int(x), float(x), str(x), input("Prompt: ").
Comments start with #. f-strings format values: f"Score: {mark}%".

WORKED EXAMPLE
name = "Aline"
mark = 85
passed = mark >= 50
print(f"{name}: {mark}% — passed={passed}")
scores = [78, 85, 92]
student = {"name": name, "scores": scores}
print(student["scores"][0])  # 78

KEY POINTS TO REMEMBER
• Indentation is syntax: inconsistent spaces cause an IndentationError.
• Python uses = for assignment and == for equality comparison.
• Lists are indexed from 0; list[-1] gives the last item.
• input() always returns a string, so convert with int() before arithmetic.

SUMMARY
Python readability relies on clean indentation and meaningful variable names. Know the core data types and how to convert between them before moving on to conditions and loops.`,
    references: [
      { title: "Python Documentation — Tutorial", url: "https://docs.python.org/3/tutorial/introduction.html" },
      { title: "W3Schools — Python Data Types", url: "https://www.w3schools.com/python/python_datatypes.asp" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-30",
    title: "Python Conditionals and Loops",
    subjectSlug: "python",
    topic: "Conditionals and Loops",
    type: "Study Notes",
    summary:
      "Branch with if/elif/else and repeat tasks using for and while loops in Python.",
    content: `DEFINITION
Conditionals run different code depending on whether a boolean expression is True. Loops repeat a block of code: a for loop iterates over a sequence, while a while loop repeats as long as a condition remains True.

EXPLANATION
Conditionals use if, elif, and else with a colon and indented body:
if mark >= 80:
    grade = "A"
elif mark >= 50:
    grade = "Pass"
else:
    grade = "Needs revision"

Loops:
• for item in iterable: runs once per item; range(5) produces 0, 1, 2, 3, 4.
• while condition: check that something changes inside the loop so it terminates.
• break exits the loop; continue skips to the next iteration.
• Boolean operators: and, or, not (lowercase in Python).

WORKED EXAMPLE
scores = [45, 72, 88]
total = 0
for score in scores:
    if score < 50:
        continue
    total += score
print(total)  # 160 (45 was skipped)

KEY POINTS TO REMEMBER
• Do not forget the colon (:) at the end of if/elif/else/for/while lines.
• Indent the entire body by the same number of spaces.
• range(a, b) includes a but excludes b.
• An infinite while loop can freeze your program — always check the exit condition.

SUMMARY
Conditionals make decisions and loops handle repetition. Use for loops when you know the collection, while loops when waiting for a condition to change, and keep indentation consistent.`,
    references: [
      { title: "Python Documentation — Control Flow Tools", url: "https://docs.python.org/3/tutorial/controlflow.html" },
      { title: "W3Schools — Python Loops", url: "https://www.w3schools.com/python/python_loops.asp" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-31",
    title: "React Components, JSX and Props",
    subjectSlug: "react",
    topic: "Components, JSX and Props",
    type: "Study Notes",
    summary:
      "Build reusable UI pieces with JSX and pass data downwards through immutable props.",
    content: `DEFINITION
A React component is a JavaScript function that returns JSX describing a piece of the user interface. JSX is syntax that looks like HTML inside JavaScript. Props are read-only inputs passed from a parent component to a child.

EXPLANATION
• Component names start with a capital letter (function SubjectCard() {...}).
• JSX uses className instead of class, and htmlFor instead of for.
• Expressions are inserted with single braces: {subject.name}, {count + 1}.
• Lists need a stable key prop: items.map(item => <li key={item.id}>{item.title}</li>).
• Props flow one way (parent → child); a child must never mutate its props.
• Children can be passed via the special props.children or by nesting JSX.

WORKED EXAMPLE
function StatusBadge({ label, tone = "slate" }) {
  return <span className={\`badge badge-\${tone}\`}>{label}</span>;
}
// Parent:
<StatusBadge label="Admin verified" tone="emerald" />

KEY POINTS TO REMEMBER
• Components should be small and reusable (e.g. Badge, Card, ProgressBar).
• Always provide a unique, stable key when rendering lists — avoid array index if items can reorder.
• Destructuring props in the parameter list keeps code readable.
• Use \"use client\" at the top of a file that uses hooks or browser events in Next.js App Router.

SUMMARY
Components split a page into manageable pieces, JSX describes the markup, and props pass data down predictably. Design components to be reusable rather than copying markup.`,
    references: [
      { title: "React Docs — Your First Component", url: "https://react.dev/learn/your-first-component" },
      { title: "React Docs — Passing Props", url: "https://react.dev/learn/passing-props-to-a-component" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-32",
    title: "useEffect, Dependencies and Conditional Rendering",
    subjectSlug: "react",
    topic: "Effects and Conditional Rendering",
    type: "Study Notes",
    summary:
      "Synchronise with external systems using useEffect and show UI conditionally with && and ternaries.",
    content: `DEFINITION
useEffect is a React Hook that runs code after render to synchronise a component with an external system (localStorage, timers, event listeners, document title). Conditional rendering shows different JSX depending on state or props.

EXPLANATION
useEffect(setup, dependencies):
• Runs after the component renders; re-runs when a value in the dependency array changes.
• Empty array [] means run once after mount.
• Return a cleanup function to remove listeners, timers, or subscriptions.
• Avoid calling setState directly inside an effect for data already derivable during render (React 19 lint rule); prefer deriving values with useMemo or updating in event handlers.

Conditional rendering patterns:
• condition && <Component /> (render only when true)
• condition ? <A /> : <B /> (choose between two branches)
• Early return for loading, error, or empty states keeps the main JSX clean.

WORKED EXAMPLE
useEffect(() => {
  const onUpdate = () => setItems(readFromStorage());
  window.addEventListener("ss-storage-updated", onUpdate);
  return () => window.removeEventListener("ss-storage-updated", onUpdate);
}, []);

{loading ? <Skeleton /> : items.length === 0 ? <EmptyState /> : <List items={items} />}

KEY POINTS TO REMEMBER
• Every event listener added in useEffect must be removed in its cleanup.
• Include all reactive values used inside the effect in the dependency array.
• Do not skip hooks inside if/else — Hooks must be called at the top level.
• Prefer derived values over duplicating state in effects.

SUMMARY
useEffect connects React to the outside world and must clean up after itself. Combine it with clear conditional rendering for loading, empty, and populated states.`,
    references: [
      { title: "React Docs — useEffect", url: "https://react.dev/reference/react/useEffect" },
      { title: "React Docs — Conditional Rendering", url: "https://react.dev/learn/conditional-rendering" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-33",
    title: "Node.js Runtime, Modules and npm",
    subjectSlug: "nodejs",
    topic: "Node.js Runtime and Modules",
    type: "Study Notes",
    summary:
      "Understand how Node.js runs JavaScript outside the browser, uses modules, and manages packages.",
    content: `DEFINITION
Node.js is a JavaScript runtime built on Chrome's V8 engine that executes JavaScript on servers and in command-line tools. A module is a file that exports reusable code; npm is the package manager used to install and script dependencies.

EXPLANATION
• Built-in core modules include fs (files), path, http, os, and crypto.
• Modern Node.js supports ES Modules (import/export) when "type": "module" is in package.json, or CommonJS (require/module.exports).
• package.json lists dependencies, scripts (npm run dev, npm run build), and project metadata.
• package-lock.json locks exact installed versions for reproducible installs.
• Node.js is single-threaded with an event loop, handling I/O asynchronously via callbacks, promises, and async/await.

WORKED EXAMPLE
// ES Module
import { readFile } from "node:fs/promises";
const text = await readFile("notes.txt", "utf8");
console.log(text.length);

// package.json script
"scripts": { "start": "node server.js" }

KEY POINTS TO REMEMBER
• Use await only inside an async function or top-level ES module.
• Never commit node_modules to Git; commit package.json and package-lock.json instead.
• Use built-in modules before adding third-party packages.
• Unhandled promise rejections can crash a Node process — use try/catch.

SUMMARY
Node.js brings JavaScript to the server with an event-driven runtime, built-in modules, and npm for packages. Learn module syntax, package scripts, and async I/O as the foundation for backend work.`,
    references: [
      { title: "Node.js Docs — Getting Started", url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs" },
      { title: "npm Docs — package.json", url: "https://docs.npmjs.com/cli/v10/configuring-npm/package-json" },
    ],
    status: "AI-generated",
  },
  {
    id: "mat-34",
    title: "Environment Variables and Secret Safety",
    subjectSlug: "nodejs",
    topic: "Environment Variables and Security Basics",
    type: "Study Notes",
    summary:
      "Keep API keys and configuration out of source code using environment variables and .gitignore.",
    content: `DEFINITION
An environment variable is a configuration value supplied to a running process outside the source code (for example DATABASE_URL or API_KEY). A secret is any credential that must not be exposed to unauthorised people.

EXPLANATION
• Store local secrets in a .env file and load them with a library or runtime loader (e.g. process.env.API_KEY in Node.js).
• Add .env to .gitignore before the first commit so secrets are never pushed to GitHub.
• Provide a .env.example file with placeholder names (no real values) so teammates know what to set.
• In Next.js, only variables prefixed with NEXT_PUBLIC_ are sent to the browser — never put private keys behind that prefix.
• Rotate (replace) a secret immediately if it was ever committed or shared publicly.

WORKED EXAMPLE
.env (local only, ignored by Git):
API_KEY=replace_with_your_key

server code (Node/Next.js server side):
const key = process.env.API_KEY;
if (!key) throw new Error("API_KEY is not configured");

KEY POINTS TO REMEMBER
• Anything shipped to the browser can be read by users — keep secrets server-side.
• Client-side role checks (like this demo's localStorage auth) are demonstration only, not security.
• Validate and parse environment variables at startup with clear error messages.
• Never paste real keys into screenshots, README files, or assignment documents.

SUMMARY
Environment variables separate configuration from code. Combine .gitignore, .env.example, and server-only access to protect credentials, and remember that browser-side code is never secret.`,
    references: [
      { title: "Next.js Docs — Environment Variables", url: "https://nextjs.org/docs/app/guides/environment-variables" },
      { title: "OWASP — Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-35",
    title: "Arrays, Stacks and Queues",
    subjectSlug: "data-structures",
    topic: "Arrays, Stacks and Queues",
    type: "Study Notes",
    summary:
      "Compare linear data structures and their push, pop, peek, and enqueue/dequeue operations.",
    content: `DEFINITION
An array stores elements in contiguous memory accessible by index in O(1). A stack is a Last-In-First-Out (LIFO) collection: the last item added is removed first. A queue is a First-In-First-Out (FIFO) collection: the earliest item added is removed first.

EXPLANATION
Array operations:
• Read by index: O(1)
• Insert/delete at the end: O(1) amortised
• Insert/delete in the middle: O(n) because elements shift

Stack operations: push (add to top), pop (remove top), peek (view top) — all O(1).
Uses: undo history, browser back stack, function call stack, balanced-bracket checking.

Queue operations: enqueue (add to rear), dequeue (remove from front), peek (view front) — all O(1) with a linked or circular implementation.
Uses: print queues, request handling, breadth-first search (BFS).

WORKED EXAMPLE
Stack: push("A"), push("B"), push("C") → pop() returns "C".
Queue: enqueue("A"), enqueue("B"), enqueue("C") → dequeue() returns "A".

KEY POINTS TO REMEMBER
• Choose a stack for "most recent first"; choose a queue for "oldest first".
• JavaScript arrays can simulate both, but shift() on a large array is O(n) — prefer an index pointer for large queues.
• State the time complexity of operations when comparing structures.

SUMMARY
Arrays give fast indexed access, stacks enforce LIFO order, and queues enforce FIFO order. Matching the structure to the access pattern is the core skill in data-structure questions.`,
    references: [
      { title: "MDN — JavaScript Arrays", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
      { title: "freeCodeCamp — Data Structures Explained", url: "https://www.freecodecamp.org/news/data-structures-in-javascript/" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-36",
    title: "Sorting Algorithms and Big O Complexity",
    subjectSlug: "data-structures",
    topic: "Sorting and Time Complexity",
    type: "Study Notes",
    summary:
      "Compare bubble, insertion, merge, and quick sort using Big O time and space complexity.",
    content: `DEFINITION
Sorting arranges data in a defined order (ascending or descending). Big O notation describes how an algorithm's runtime or memory grows as input size n increases, ignoring constant factors.

EXPLANATION
Common complexities (best → worst growth): O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n) linearithmic, O(n²) quadratic.

Sorting comparison:
• Bubble sort: repeatedly swaps adjacent out-of-order items — O(n²), O(1) space, easy to learn but slow.
• Insertion sort: builds a sorted prefix one item at a time — O(n²) average, O(n) on nearly sorted data, stable.
• Merge sort: divide into halves, sort, then merge — O(n log n) always, O(n) extra space, stable.
• Quick sort: partition around a pivot, then sort sub-arrays — O(n log n) average, O(n²) worst case, usually fast in practice.

Binary search on a sorted array runs in O(log n), which is why sorting is often worth the upfront cost.

WORKED EXAMPLE
Searching 1,000,000 sorted records linearly takes up to 1,000,000 comparisons (O(n)); binary search takes at most about 20 (log₂ 1,000,000 ≈ 20).

KEY POINTS TO REMEMBER
• Big O describes growth for large n, not exact milliseconds.
• O(n log n) is the practical benchmark for general-purpose comparison sorting.
• "Stable" sorting preserves the relative order of equal keys.
• Always state whether you are analysing worst-case, average-case, or best-case.

SUMMARY
Sorting trades time for order; merge sort and quick sort scale to large data with O(n log n) average performance, while bubble and insertion sort are simpler but O(n²). Use Big O to justify your choice.`,
    references: [
      { title: "freeCodeCamp — Big O Notation", url: "https://www.freecodecamp.org/news/big-o-notation-2/" },
      { title: "Khan Academy — Algorithms", url: "https://www.khanacademy.org/computing/computer-science/algorithms" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-37",
    title: "Mobile Platforms and Cross-Platform Frameworks",
    subjectSlug: "mobile-development",
    topic: "Mobile Platforms and Frameworks",
    type: "Study Notes",
    summary:
      "Compare native Android/iOS development with cross-platform options such as React Native and Flutter.",
    content: `DEFINITION
A mobile platform is the operating system and SDK on which an app runs, primarily Android or iOS. A cross-platform framework lets developers write shared code that targets both platforms.

EXPLANATION
Native development:
• Android: Kotlin/Java with Android Studio and Android SDK.
• iOS: Swift with Xcode and iOS SDK.
• Advantages: full access to OS features, best performance and platform-consistent UI.
• Trade-off: separate codebases for each platform.

Cross-platform frameworks:
• React Native: JavaScript/React rendering native UI components; shares logic with web React skills.
• Flutter: Dart language with its own rendering engine and widget set.
• Progressive Web Apps (PWA): web apps installable on the home screen using service workers.
• Advantages: shared code and faster delivery; trade-off: occasional platform-specific gaps.

Design considerations: screen sizes, safe areas/notches, touch targets (≥44×44 px), offline behaviour, and app-store review rules.

WORKED EXAMPLE
A school revision app built in React Native shares quiz logic and data models between Android and iOS, while using platform-specific navigation styling for each OS.

KEY POINTS TO REMEMBER
• Choose native when deep hardware/OS integration or maximum performance is essential.
• Choose cross-platform when time, budget, and shared web expertise matter.
• Always test on real devices, not only emulators.
• Respect platform guidelines (Material Design for Android, Human Interface Guidelines for iOS).

SUMMARY
Android (Kotlin) and iOS (Swift) offer the deepest native integration, while React Native and Flutter share code across both. Pick the approach that matches the project's performance needs and team skills.`,
    references: [
      { title: "Android Developers — Get Started", url: "https://developer.android.com/docs" },
      { title: "React Native Documentation", url: "https://reactnative.dev/docs/getting-started" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
  {
    id: "mat-38",
    title: "Mobile Local Storage and App Lifecycle",
    subjectSlug: "mobile-development",
    topic: "Local Storage and App Lifecycle",
    type: "Study Notes",
    summary:
      "Persist small data on-device, handle app state changes, and plan for offline use.",
    content: `DEFINITION
Local storage is on-device persistence that keeps small amounts of data available between app launches without a server. App lifecycle refers to the states an app moves through: active/foreground, background, suspended, and terminated.

EXPLANATION
Storage options:
• Key–value preferences: SharedPreferences (Android), UserDefaults (iOS), AsyncStorage/MMKV (React Native), localStorage (web/PWA). Best for settings and small records.
• SQLite / local database: structured queries for larger datasets (Room on Android, Core Data/SQLite on iOS).
• Files: documents, cached images, downloadable PDFs.

Lifecycle hooks:
• On app backgrounding, save unsaved progress immediately — the OS may terminate a background app without warning.
• On resume, reload state and sync any queued updates when connectivity returns.
• Clear caches safely; never store passwords or secrets in plain local storage.

WORKED EXAMPLE
A revision app saves the last opened topic and completed lesson IDs whenever the student closes a note, then restores them on launch so "Continue Learning" works offline.

KEY POINTS TO REMEMBER
• Treat local storage as convenience data, not a secure database.
• Save progress on every meaningful state change rather than waiting for app exit.
• Handle offline gracefully with a clear "No connection" message and retry option.
• Keep local data small; browser localStorage is typically limited to about 5 MB.

SUMMARY
On-device storage keeps settings and progress available offline, while lifecycle events tell you when to save and restore state. Persist small preferences as key–value data, protect secrets, and never assume the app will stay running.`,
    references: [
      { title: "Android Developers — Save UI State", url: "https://developer.android.com/guide/fragments/save-and-restore" },
      { title: "MDN — Window: localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" },
    ],
    status: "AI-generated",
    curriculumFlag: "AI-generated revision summary — confirm exact national exam syllabus weighting with your teacher.",
  },
];
