import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title =
    "CodingSushi | DSA Tutorials, Coding Crash Courses, HTML CSS JS React Basics with Sushi-Style Diagrams";
  const description =
    "Learn Data-Structures & Algorithms, coding basics, and crash courses on HTML, CSS, JavaScript, React and more. Fun sushi-themed diagrams, beginner-friendly explanations, free guides and YouTube videos.";
  const url = "https://codingsushi.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "CodingSushi",
        "DSA tutorials",
        "data structures and algorithms",
        "beginner coding lessons",
        "HTML CSS JS crash course",
        "React crash course",
        "coding diagrams",
        "sushi mascot coding",
        "learn programming basics",
        "free coding guides",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#fbbf24" }, // amber-yellow sushi vibe
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   COMPONENTS
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-amber-200 bg-white p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "CodingSushi",
        url: "https://codingsushi.com/",
        description:
          "Free sushi-illustrated coding tutorials: Data Structures & Algorithms (DSA), HTML, CSS, JS, React, coding crash courses, cheat-sheets, and video lessons.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What makes CodingSushi different?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "CodingSushi explains coding fundamentals and DSA concepts with playful sushi-themed diagrams, animations, and step-by-step examples that make abstract topics easier to grasp.",
            },
          },
          {
            "@type": "Question",
            name: "Who is CodingSushi for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It’s designed for beginners starting their first language, students preparing for data-structures & algorithm interviews, and visual learners who benefit from diagram-driven explanations.",
            },
          },
          {
            "@type": "Question",
            name: "Are the lessons free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All written guides, sushi-illustrated diagrams, and linked YouTube tutorials are free to access. Optional premium PDF cheat-sheets may be offered later.",
            },
          },
          {
            "@type": "Question",
            name: "Which languages do you cover?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Initial tutorials use JavaScript and Python for DSA examples, plus HTML, CSS, JS, and React basics. More languages such as C++, Java, and TypeScript will be added over time.",
            },
          },
          {
            "@type": "Question",
            name: "Do you include coding interview prep?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. CodingSushi focuses on core interview-friendly topics such as arrays, strings, recursion, trees, graphs, and Big-O analysis with diagrams and code walk-throughs.",
            },
          },
          {
            "@type": "Question",
            name: "Do I need prior experience?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No prior coding background is required. The crash-courses start from zero, covering syntax, loops, conditionals, and debugging before advancing to data structures.",
            },
          },
          {
            "@type": "Question",
            name: "How often is new content added?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "New DSA explainers and coding road-maps are added to the site monthly, while the YouTube channel posts new lessons or shorts weekly.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-amber-50/30 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP BAR */}
      <div className="w-full border-b border-amber-100 bg-amber-50/40">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-amber-800">
          Free sushi-themed coding lessons • Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-amber-900">
              Learn Coding with Sushi-Style Diagrams & Fun Animations
            </h1>
            <p className="text-lg text-amber-800 leading-relaxed">
              CodingSushi helps beginners and self-taught devs master{" "}
              <strong>Data-Structures & Algorithms</strong>, core{" "}
              <strong>coding principles</strong>, and{" "}
              <strong>crash-courses in HTML, CSS, JS, React</strong>. All
              explained using playful <em>sushi illustrations</em> and clear
              step-by-step guides.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#courses"
                className="rounded-xl border border-amber-300 bg-white px-4 py-2 text-amber-800 shadow-sm hover:bg-amber-100"
              >
                Explore Courses
              </a>
              <a
                href="https://youtube.com/@CodingSushiYTYT"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-amber-300 bg-amber-600 px-4 py-2 text-white shadow-sm hover:bg-amber-700"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
          <Card>
            <h2 className="text-base font-semibold text-amber-900">
              What You’ll Learn
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-amber-800 sm:grid-cols-2">
              <li>• DSA explained visually</li>
              <li>• Big-O & problem-solving tips</li>
              <li>• Crash courses: HTML, CSS, JS, React</li>
              <li>• Diagrams & infographics</li>
              <li>• Beginner coding roadmaps</li>
              <li>• Coding interview prep snippets</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* FEATURE SECTIONS */}
      <section
        id="courses"
        className="mx-auto max-w-7xl px-4 py-16 space-y-10 leading-relaxed text-amber-800"
      >
        <h2 className="text-3xl font-bold text-amber-900">
          Free Guides & Crash Courses
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-amber-900">
              Data-Structures & Algorithms
            </h3>
            <p className="text-sm">
              Learn arrays, stacks, queues, linked-lists, trees, graphs, sorting
              and searching, with sushi-roll diagrams to visualize how each
              structure stores and processes data.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-amber-900">
              Coding Fundamentals
            </h3>
            <p className="text-sm">
              Variables, loops, conditionals, functions and debugging explained
              step-by-step for total beginners using JavaScript and Python.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-amber-900">
              HTML & CSS Crash Course
            </h3>
            <p className="text-sm">
              A quick start to building simple web pages: semantic tags,
              layouts, forms, and styling fundamentals with sushi-illustrated
              cheat-sheets.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-amber-900">
              JavaScript for Beginners
            </h3>
            <p className="text-sm">
              The essentials of JS syntax, DOM manipulation, events, and API
              basics,perfect for students moving from theory to building small
              apps.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-amber-900">
              React Basics
            </h3>
            <p className="text-sm">
              Learn how components, props, hooks, and state work together.
              Includes mini-projects and diagram-based explanations.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-amber-900">
              Interview Prep Snippets
            </h3>
            <p className="text-sm">
              Bite-size DSA problems with sushi-style whiteboard sketches to
              practice Big-O reasoning and coding challenge solutions.
            </p>
          </Card>
        </div>
      </section>

      {/* YT PROMO */}
      <section className="mx-auto max-w-7xl px-4 py-16 leading-relaxed text-amber-800">
        <Card>
          <h2 className="text-2xl font-bold text-amber-900">
            Follow the CodingSushi YouTube Channel
          </h2>
          <p className="mt-2 text-sm">
            Weekly <strong>DSA explainers</strong>,{" "}
            <strong>coding shorts</strong>, and beginner-friendly crash courses,
            always visual, always fun. Subscribe to learn at your own pace.
          </p>
          <a
            href="https://youtube.com/@CodingSushiYT"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded-lg bg-amber-600 px-4 py-2 text-white shadow hover:bg-amber-700"
          >
            Go to YouTube →
          </a>
        </Card>
      </section>

      {/* ===============================================
    SEO-Rich Content for CodingSushi
    Place ABOVE FAQ section
=============================================== */}
      <section
        id="learn"
        className="mx-auto max-w-7xl px-4 py-16 space-y-10 leading-relaxed text-emerald-800"
      >
        <article>
          <h2 className="text-3xl font-bold text-emerald-900 mb-4">
            🥢 Learn to Code Visually With Sushi-Themed Tutorials
          </h2>
          <p>
            <strong>CodingSushi</strong> is a free platform built for students,
            self-taught developers, and professionals brushing up for
            interviews. Every lesson is{" "}
            <strong>
              illustrated with playful sushi-themed diagrams and animations
            </strong>{" "}
            that explain abstract concepts in a way that sticks. We cover the
            fundamentals of{" "}
            <strong>
              HTML, CSS, JavaScript, React, and Data Structures &amp; Algorithms
              (DSA)
            </strong>{" "}
            step by step. Whether you are solving your first array problem or
            debugging a React component, CodingSushi keeps it approachable and
            fun.
          </p>
          <p>
            Our goal is to make coding{" "}
            <strong>less intimidating and more visual</strong>. Instead of walls
            of code, you will see color-coded diagrams, flow arrows, and a
            friendly sushi mascot walking you through loops, conditionals, and
            recursion. All tutorials are free to read, with optional printable
            cheat-sheets for those who like study notes on paper.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            🎨 Why Visual Learning Works for Coding
          </h2>
          <p>
            Most beginners struggle when tutorials jump straight into code.
            CodingSushi bridges that gap by pairing
            <strong> conceptual illustrations</strong> with
            <strong> syntax-level walk-throughs</strong>. A balanced combination
            of flowcharts, pseudo-code, and sushi-plate metaphors helps learners
            understand{" "}
            <strong>
              how data moves inside arrays, linked lists, stacks, queues, and
              graphs
            </strong>{" "}
            before they write a single line of code.
          </p>
          <p>
            Visual explanation accelerates problem-solving skills, boosts
            retention for interview prep, and makes complex topics like
            <strong> recursion, dynamic programming, and tree traversal</strong>
            much less daunting.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            🚀 Crash-Course Tracks Available
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Data Structures &amp; Algorithms (DSA):</strong> Arrays,
              strings, hash maps, stacks, queues, linked lists, binary search,
              sorting algorithms, recursion, tree/graph traversal - with
              <strong> JavaScript &amp; Python</strong> code and Big-O diagrams.
            </li>
            <li>
              <strong>HTML &amp; CSS Basics:</strong> Semantic tags, responsive
              layouts, Flexbox &amp; Grid using sushi-plate diagrams to explain
              alignment.
            </li>
            <li>
              <strong>JavaScript Essentials:</strong> Variables, functions,
              loops, array methods, DOM manipulation, ES6 features, debugging
              tips - all with
              <strong> doodle-style flowcharts</strong>.
            </li>
            <li>
              <strong>React Fundamentals:</strong> Components, props, state,
              hooks, and rendering patterns explained with{" "}
              <em>mini sushi-app</em> demos.
            </li>
            <li>
              <strong>Interview Prep &amp; Big-O:</strong> Visualized problem
              patterns (two-pointer, sliding-window, recursion trees, BFS vs
              DFS) and conveyor-belt metaphors for complexity growth.
            </li>
          </ul>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            📄 Cheat-Sheets, Road-maps &amp; Projects
          </h2>
          <p>
            CodingSushi provides{" "}
            <strong>
              free algorithm road-maps, printable cheat-sheets, and beginner
              project guides
            </strong>
            . Learners can follow a structured path: syntax → small challenges →
            intermediate projects → DSA patterns → front-end integration - all
            visually explained.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            📺 Weekly YouTube Lessons &amp; Shorts
          </h2>
          <p>
            The <strong>CodingSushi YouTube channel</strong> complements written
            guides with <strong>animated shorts</strong> that explain tricky DSA
            concepts in under 60 seconds. Full-length tutorials walk through
            LeetCode-style problems in JavaScript and Python. Expect{" "}
            <strong>weekly shorts and one in-depth lesson each week</strong>{" "}
            with the sushi mascot guiding the steps live on code.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            🥢 Beginner-Friendly Learning Path
          </h2>
          <ol className="list-decimal list-inside space-y-1">
            <li>Start with Syntax: variables, loops, functions.</li>
            <li>Master Core Data Structures: arrays, strings, hash maps.</li>
            <li>Dive Into Algorithms: sorting, searching, recursion, DP.</li>
            <li>Move to Front-End Skills: HTML, CSS, DOM.</li>
            <li>Build Projects: sushi-menu app, calculators, to-do lists.</li>
            <li>
              Advance to React &amp; Interview Patterns: hooks, API calls.
            </li>
          </ol>
          <p className="mt-2">
            No prior experience is required - every concept is taught with
            side-by-side diagrams and code examples.
          </p>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            💻 Coding Interview Prep Made Visual
          </h2>
          <p>
            Preparing for a technical interview is easier when you can picture
            the algorithm’s steps. Our{" "}
            <strong>
              sushi-platter diagrams of recursion trees, pointer movements, and
              graph traversal
            </strong>{" "}
            make it clear what happens at each iteration. Learners quickly grasp{" "}
            <strong>
              Big-O analysis, memory trade-offs, and optimization strategies
            </strong>
            .
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Two-pointer &amp; sliding-window patterns</li>
            <li>Binary search on sorted arrays</li>
            <li>Recursion vs iterative approaches</li>
            <li>Breadth-First Search (BFS) vs Depth-First Search (DFS)</li>
            <li>Dynamic programming breakdowns</li>
          </ul>
        </article>

        <article>
          <h2 className="text-2xl font-bold text-emerald-900 mb-3">
            📚 Why Choose CodingSushi
          </h2>
          <ul className="list-disc list-inside space-y-1">
            <li>100% free written guides &amp; diagrams</li>
            <li>Beginner-first explanations that don’t skip fundamentals</li>
            <li>Fun sushi illustrations that make abstract ideas memorable</li>
            <li>Weekly YouTube integration for ongoing practice</li>
            <li>
              Covers both <strong>front-end web development</strong> &amp;
              <strong> DSA interview prep</strong>
            </li>
          </ul>
        </article>
      </section>

      {/* =========================================================
   SEO-RICH CONTENT ABOVE FAQ
========================================================= */}
      <section
        id="learn"
        className="mx-auto max-w-7xl px-4 py-16 space-y-12 leading-relaxed text-amber-900"
      >
        {/* --- Intro / Why CodingSushi --- */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-amber-900">
            Why Learn Coding & DSA with CodingSushi
          </h2>
          <p>
            CodingSushi is built for curious beginners and self-taught devs who
            learn best through <strong>visual storytelling</strong>. We explain
            abstract concepts like{" "}
            <strong>arrays, recursion, trees, and Big-O</strong> using
            sushi-themed diagrams that turn intimidating code into something fun
            and memorable. Every lesson on the site and YouTube channel focuses
            on{" "}
            <em>
              clear visuals, bite-sized explanations, and practical examples
            </em>
            .
          </p>
          <p>
            Whether you want to <strong>ace coding interviews</strong>,
            <strong>switch careers into web development</strong>, or just build
            your first side project, our free tutorials, diagrams, and crash
            courses will give you a structured learning path.
          </p>
        </div>

        {/* --- Coding Road-Map --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900">
            Beginner-Friendly Coding Road-Map
          </h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              <strong>Step 1:</strong> Learn basic syntax in{" "}
              <strong>JavaScript</strong> or <strong>Python</strong> -
              variables, loops, conditionals.
            </li>
            <li>
              <strong>Step 2:</strong> Build tiny console projects (counter
              apps, calculators) to practice logic.
            </li>
            <li>
              <strong>Step 3:</strong> Add <strong>HTML + CSS + DOM</strong> to
              create interactive web pages.
            </li>
            <li>
              <strong>Step 4:</strong> Start{" "}
              <strong>Data Structures & Algorithms</strong> - arrays, strings,
              hash-maps, stacks, queues.
            </li>
            <li>
              <strong>Step 5:</strong> Learn <strong>Big-O Notation</strong>{" "}
              with sushi-diagram cheat-sheets.
            </li>
            <li>
              <strong>Step 6:</strong> Move to <strong>React</strong> for
              front-end projects (to-do list, weather app, API fetch).
            </li>
            <li>
              <strong>Step 7:</strong> Practice{" "}
              <strong>30-50 LeetCode-style problems</strong> using the patterns
              taught in videos.
            </li>
            <li>
              <strong>Step 8:</strong> Build 2–3 portfolio projects and prep for
              technical interviews.
            </li>
          </ol>
        </div>

        {/* --- Who It’s For --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900">
            Who Can Benefit from CodingSushi
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-amber-900">
                Absolute Beginners
              </h3>
              <p>
                Start from zero: learn basic syntax, loops, and functions with
                sushi-illustrated diagrams - no CS degree required.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-amber-900">
                Students & Interview Prep
              </h3>
              <p>
                Reinforce <strong>DSA</strong> concepts - arrays, recursion,
                trees, graphs - for school exams or coding-interview questions.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-amber-900">
                Career-Switchers
              </h3>
              <p>
                Follow a step-by-step <strong>coding road-map</strong> to
                transition into front-end development or full-stack roles.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="text-lg font-semibold text-amber-900">
                Visual Learners
              </h3>
              <p>
                Get more out of{" "}
                <strong>
                  animations, doodles, and sushi-themed memory aids
                </strong>{" "}
                to retain abstract coding concepts.
              </p>
            </article>
          </div>
        </div>

        {/* --- Free Resources --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900">
            Free Resources Included
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              Sushi-illustrated <strong>DSA diagrams</strong> for arrays,
              recursion, linked-lists, stacks & queues.
            </li>
            <li>
              <strong>Crash-course notes</strong> for HTML, CSS, JavaScript,
              React fundamentals.
            </li>
            <li>
              Printable <strong>cheat-sheets</strong> for Big-O, sorting
              algorithms, JavaScript methods.
            </li>
            <li>
              Weekly <strong>short coding challenges</strong> with explained
              solutions.
            </li>
            <li>
              GitHub repo of <strong>starter code-snippets</strong> for
              practice.
            </li>
          </ul>
        </div>

        {/* --- Popular Guides --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900">
            Popular Coding Guides
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-amber-900">
                What is DSA & Why It Matters
              </h3>
              <p>
                Understand why companies test{" "}
                <strong>data structures & algorithms</strong> and how to prepare
                efficiently.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-amber-900">
                Choosing Your First Language
              </h3>
              <p>
                Compare <strong>JavaScript vs Python vs C++</strong> for
                beginners - pros, cons, and typical use-cases.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-amber-900">
                Big-O Made Simple
              </h3>
              <p>
                Learn <strong>time & space complexity</strong> with sushi-plate
                visual metaphors for O(1), O(n), O(log n), O(n²).
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-amber-900">
                Beginner Projects
              </h3>
              <p>
                10 easy but useful <strong>mini-projects</strong> - to-do list,
                number-guess game, step-tracker - for portfolio building.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-amber-900">
                Common Coding Mistakes
              </h3>
              <p>
                A guide to typical beginner pitfalls such as{" "}
                <em>off-by-one errors</em>, bad variable naming, and infinite
                loops.
              </p>
            </article>
            <article className="rounded-xl border border-amber-200 bg-white/60 p-4 shadow-sm">
              <h3 className="font-semibold text-amber-900">
                HTML + CSS + JS Crash Course
              </h3>
              <p>
                Fast-track guide to build your first responsive web page, handle
                forms, and manipulate the DOM with JS.
              </p>
            </article>
          </div>
        </div>

        {/* --- Community Section --- */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-amber-900">
            Join the CodingSushi Community
          </h2>
          <p>
            As CodingSushi grows, we aim to launch a{" "}
            <strong>Discord / forum</strong>
            for peer-to-peer help, open-source contributions, and
            project-collaboration spaces. You’ll be able to share solutions, ask
            interview questions, and connect with other learners worldwide.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-16 space-y-6">
        <h2 className="text-2xl font-bold text-amber-900">
          Frequently Asked Questions
        </h2>
        <dl className="space-y-6 text-amber-800">
          <div>
            <dt className="font-semibold">Who is CodingSushi designed for?</dt>
            <dd className="mt-1">
              CodingSushi is built for <strong>beginners</strong> learning their
              first programming language, as well as students preparing for
              <strong> Data-Structures & Algorithm</strong> interviews. We also
              welcome hobby coders who want fun, visual explanations of core
              concepts.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">What languages do you teach?</dt>
            <dd className="mt-1">
              We start with <strong>JavaScript</strong> and
              <strong> Python</strong> for DSA examples because they are
              beginner-friendly and widely used in interviews. Crash-courses
              cover <strong>HTML, CSS, JS, React</strong> for web dev basics.
              Other languages like Java, C++, and TypeScript will be added over
              time.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              Do I need prior coding experience?
            </dt>
            <dd className="mt-1">
              No. Our <strong>crash-courses</strong> on coding fundamentals,
              syntax, loops, conditionals, and debugging assume zero experience.
              You can follow along step-by-step.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              Are the lessons and diagrams free?
            </dt>
            <dd className="mt-1">
              Yes. All written guides, diagrams, and YouTube videos are
              <strong> 100% free to access</strong>. Optional premium PDF packs
              or cheat-sheet bundles may come later but are not required to
              learn.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              What makes CodingSushi unique compared to other sites?
            </dt>
            <dd className="mt-1">
              We use <strong>sushi-themed characters and animations</strong> to
              explain abstract concepts like recursion, sorting, or Big-O
              notation. Visual learners find these diagrams far easier to grasp
              than plain text.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              How do the Data-Structures & Algorithms tutorials work?
            </dt>
            <dd className="mt-1">
              Each DSA topic includes a written explanation, a{" "}
              <strong>step-by-step diagram</strong> of how the structure stores
              data, annotated <strong>code examples</strong> in JS/Python, and a
              <strong> short YouTube walkthrough</strong>. We emphasize
              understanding operations (insert, delete, traverse) and their
              time/space complexity.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              Do you provide coding practice problems?
            </dt>
            <dd className="mt-1">
              Yes. We link to curated <strong>LeetCode / HackerRank</strong>
              problems plus offer our own practice snippets with
              sushi-illustrated whiteboard explanations.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              Will there be downloadable cheat-sheets?
            </dt>
            <dd className="mt-1">
              Absolutely. Most core lessons include a{" "}
              <strong>1-page sushi infographic</strong> summarizing syntax or
              algorithms that you can download or print for quick revision.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">How often is new content added?</dt>
            <dd className="mt-1">
              New <strong>DSA explainers</strong> or crash-course modules are
              added to the website monthly, while the{" "}
              <strong>YouTube channel posts weekly videos</strong> and several
              <strong> coding shorts</strong> per week.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              Do you cover coding interview preparation?
            </dt>
            <dd className="mt-1">
              Yes. We focus on the most common{" "}
              <strong>array, string, recursion, tree, graph</strong> problems
              and teach
              <strong> Big-O analysis</strong> with diagrams to help you reason
              about time and space complexity during interviews.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">
              Is CodingSushi suitable for kids or teens?
            </dt>
            <dd className="mt-1">
              Yes. Our <strong>cartoon-style sushi mascots</strong> and
              step-by-step examples make abstract topics approachable for
              motivated teens, though younger learners may need guidance.
            </dd>
          </div>

          <div>
            <dt className="font-semibold">Can I request a topic?</dt>
            <dd className="mt-1">
              Definitely. Visitors can use the contact form or comment on
              YouTube videos to suggest new topics, languages, or diagrams they
              want covered.
            </dd>
          </div>
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-amber-200 bg-amber-50/40 py-6 text-center text-sm text-amber-800">
        © {new Date().getFullYear()} CodingSushi • Sushi-style coding lessons
      </footer>
    </main>
  );
}
