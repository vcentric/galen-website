import type { PageSpec, Screen } from "./types";

/**
 * /features/{slug}. One page per capability. Each answers "what is it, how does it
 * work, how is it different from what I do today" and ends in the download CTA.
 * Product facts: docs/v2/reference/how-to-use-source/CONTEXT.md.
 * Screens: public/how-to-use/img (approved How to Use page captures).
 */

const phone = (name: string, alt: string, caption?: string): Screen => ({
  src: `/how-to-use/img/${name}.webp`,
  alt,
  frame: "phone",
  caption,
});
/** Real app capture from public/app (see components/v2/AppScreen.tsx). */
const app = (name: string, alt: string, caption?: string): Screen => ({ src: name, alt, frame: "app", caption });
const desk = (name: string, alt: string, caption?: string): Screen => ({
  src: `/how-to-use/img/${name}.webp`,
  alt,
  frame: "desk",
  caption,
});

export const features: PageSpec[] = [
  {
    slug: "ai-tutor",
    path: "/features/ai-tutor",
    status: "live",
    audience: "student",
    title: "AI Tutor for MBBS Students: Referenced Answers",
    description:
      "Ask any MBBS doubt and get a referenced, step-by-step answer with diagrams, videos, and quick quizzes. Free for a limited time while we gather feedback.",
    keywords: ["ai tutor 22,200", "ai tutor for students 1,300", "best ai for medical students 1,000", "ai study assistant 880"],
    kicker: "AI Tutor",
    h1: "Ask anything. Get it",
    h1Accent: "explained.",
    answer:
      "GalenAI's AI tutor is a medical tutor on your phone for medical students everywhere. You ask a doubt in your own words, and it answers step by step with references, related figures and teaching videos, then offers follow-up questions and a quick quiz so the concept sticks.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      { id: "demo", kind: "demo", heading: "See a real answer", notes: "Tutor demo.", content: { demo: "tutor" } },
      {
        id: "how",
        kind: "steps",
        heading: "How the AI tutor works",
        notes: "How-to st-tutor.",
        content: {
          items: [
            { t: "Ask in your own words", b: "Type a doubt, or tap the paperclip to attach a PDF or an image, like a diagram or your notes, and ask about it." },
            { t: "Read the answer", b: "Every reply has References you can open, plus related figures, tables and videos where they help." },
            { t: "Keep going", b: "Tap a follow-up chip, ask for a quiz, or switch the tutor mode." },
          ],
        },
      },
      {
        id: "why",
        kind: "features",
        heading: "Why students use it instead of searching",
        notes: "",
        content: {
          items: [
            { t: "References on every reply", b: "Open them to see where the answer came from." },
            { t: "Watch next, from trusted teaching channels", b: "The right video for the topic, starting at the right minute." },
            { t: "Follow-ups that push you further", b: "\"Quiz me on this\" and the next question you should be asking." },
            { t: "Five tutor modes", b: "Explain, Socratic, Case-based, Quick Q&A or Auto.", href: "/features/tutor-modes" },
            { t: "Your chat history", b: "Every conversation saved, so revision starts where you stopped." },
          ],
          screens: [app("chat-history", "Chat history in the GalenAI app")],
        },
      },
      { id: "cta", kind: "cta", heading: "Ask your first question", notes: "" },
    ],
    faqs: [
      { q: "Is the GalenAI AI tutor free?", a: "GalenAI is currently free for a limited time while we gather feedback from students." },
      { q: "Where do the tutor's answers come from?", a: "Answers are written from standard medical references, and each reply lists its references so you can check them. In colleges that use GalenAI, the tutor also answers from the college's approved content." },
      { q: "Can I use it for NEET PG, INI-CET or FMGE?", a: "Yes. You can ask exam-style doubts, switch to Quick Q&A for rapid revision, and practise in the question bank in the same app." },
      { q: "Can I ask about a diagram or my own notes?", a: "Yes. Attach an image or a PDF with the paperclip and ask the tutor about it." },
      { q: "Can the tutor make quizzes and flashcards for me?", a: "Yes. Ask it to quiz you on any topic, or to turn a topic into flashcards, right inside the chat." },
    ],
    related: [
      "/features/tutor-modes",
      "/features/question-bank",
      "/features/ai-quiz-generator",
      "/features/dashboard",
      "/features/guided-lessons",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/for/mbbs-students",
      "/vs/chatgpt",
      "/blog/best-ai-tools-for-mbbs-and-neet-pg-students-2026-guide",
      "/blog/why-generic-chatbots-fall-short-in-medicine-and-what-a-curriculum-aligned-ai-companion-does-differently",
      "/how-to-use/students/ai-tutor",
    ],
  },
  {
    slug: "tutor-modes",
    path: "/features/tutor-modes",
    status: "live",
    audience: "student",
    title: "AI Tutor Modes: Explain, Socratic, Case-based",
    description:
      "Pick how GalenAI teaches you: Explain for clarity, Socratic to be questioned, Case-based for clinical thinking, Quick Q&A for revision, or your own profile.",
    keywords: ["socratic tutor ai 40", "ai tutor for students 1,300"],
    kicker: "Tutor modes",
    h1: "One tutor. Five ways to",
    h1Accent: "teach.",
    answer:
      "GalenAI lets you choose how the tutor answers. Auto picks for you, Explain breaks the topic down, Socratic questions you until you reach the answer, Case-based teaches through a patient, and Quick Q&A fires short answers for revision. You can also build a Tutor Profile with your own instructions.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      { id: "explorer", kind: "demo", heading: "Try each mode", notes: "Mode explorer.", content: { demo: "modes" } },
      {
        id: "how",
        kind: "steps",
        heading: "How to switch modes",
        notes: "How-to st-modes.",
        content: {
          items: [
            { t: "Tap the pill next to Send", b: "It shows the mode you are in. Default is plain chat." },
            { t: "Open Tutor Mode", b: "Pick Auto, Explain, Socratic, Case-based or Quick Q&A." },
            { t: "Ask as usual", b: "Switch at any point in the chat if you want a different style." },
          ],
        },
      },
      {
        id: "profile",
        kind: "explain",
        heading: "Build your own tutor with Tutor Profile",
        notes: "How-to st-extras.",
        content: {
          paragraphs: [
            "A Tutor Profile is a tutor you build yourself. In Manage profiles you write instructions for how it teaches, what it should refer to and how answers should be formatted.",
            "Use one profile for clinical reasoning and another for memorising, then switch between them. A profile and Tutor Mode are used one at a time.",
          ],
          items: [
            { t: "How to build a Tutor Profile", href: "/how-to-use/students/profiles-notes-sources" },
            { t: "Free MBBS lessons", href: "/learn" },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Pick a mode and ask", notes: "" },
    ],
    faqs: [
      { q: "What are the five tutor modes in GalenAI?", a: "Auto picks the best style for your question, Explain breaks topics down step by step, Socratic questions you until you reach the answer, Case-based teaches through a patient scenario, and Quick Q&A gives short answers for rapid revision." },
      { q: "When should I use Socratic mode?", a: "Use Socratic mode when preparing for vivas or concept-heavy exams like INI-CET. Instead of giving the answer straight away, the tutor asks guiding questions and offers hints if you get stuck." },
      { q: "What is a Tutor Profile?", a: "A Tutor Profile lets you write your own instructions for how the tutor teaches, what references it should focus on, and how replies should be formatted. You can switch between profiles anytime." },
    ],
    related: [
      "/features/ai-tutor",
      "/features/clinical-cases",
      "/features/voice-viva",
      "/for/inicet",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/vs/chatgpt",
      "/blog/best-ai-tools-for-mbbs-and-neet-pg-students-2026-guide",
      "/how-to-use/students/tutor-modes",
    ],
  },
  {
    slug: "question-bank",
    path: "/features/question-bank",
    status: "live",
    audience: "student",
    title: "MBBS & NEET PG Question Bank: Clinical MCQs",
    description:
      "Practise clinical MCQs in Pathology, Microbiology, and all MBBS subjects with step-by-step reasoning, mapped to CBME for NEET PG, INI-CET, and FMGE.",
    keywords: [
      "neet pg question bank 880",
      "mbbs question bank app 170",
      "clinical mcqs for mbbs",
      "pathology mcq 4,400",
      "microbiology mcq 2,900",
    ],
    kicker: "Question bank",
    h1: "Practise until it",
    h1Accent: "sticks.",
    answer:
      "The GalenAI question bank gives MBBS students clinical MCQs with step-by-step reasoning for every answer. Questions are organised by subject and competency, so you can practise for university exams and for NEET PG, INI-CET and FMGE, then ask the tutor about anything you got wrong.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      { id: "demo", kind: "demo", heading: "Try one question", notes: "MCQ demo.", content: { demo: "mcq", intro: "Pick an answer. You get the reasoning straight away." } },
      {
        id: "how",
        kind: "steps",
        heading: "How practice works",
        notes: "How-to st-qbank.",
        content: {
          items: [
            { t: "Pick a subject", b: "Every subject, with competencies shown on each question." },
            { t: "Answer", b: "One question at a time, in practice or exam mode." },
            { t: "Read the reasoning", b: "Why the right answer is right, and why yours was not." },
            { t: "Close the gap", b: "Ask the tutor, then check your weak topics on the dashboard." },
          ],
        },
      },
      {
        id: "screens",
        kind: "screens",
        heading: "Inside the question bank",
        notes: "",
        content: {
          screens: [
            app("question-bank", "Question bank subjects by year and phase", "Subjects by phase"),
            app("question-bank-answer", "A question answered with the explanation", "Answer and reasoning"),
            app("tutor-s2", "Asking the AI tutor why", "Ask the tutor why"),
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Get 4 questions now", notes: "" },
    ],
    faqs: [
      { q: "Does the question bank cover NEET PG and FMGE?", a: "Yes. You can practise clinical MCQs for university exams and PG entrance in the same app, including an exam mode." },
      { q: "Are questions mapped to NMC CBME competencies?", a: "Yes. Questions are organised by MBBS subject and mapped to NMC competencies, so you can track which competencies you have covered." },
      { q: "What happens when I get a question wrong?", a: "Every question includes step-by-step reasoning for why the right option is correct and why the others are not. You can also ask the AI tutor follow-up questions about any option." },
    ],
    related: [
      "/features/dashboard",
      "/features/ai-quiz-generator",
      "/exams/neet-pg-mcq-practice",
      "/for/neet-pg",
      "/for/inicet",
      "/learn",
      "/blog/pathology-and-microbiology-mcqs-guide-for-mbbs-and-neet-pg",
      "/blog/physiology-and-pharmacology-mcqs-guide-for-mbbs",
      "/how-to-use/students/question-bank",
    ],
  },
  {
    slug: "flashcards",
    path: "/features/flashcards",
    status: "live",
    audience: "student",
    title: "Medical Flashcards with Spaced Revision",
    description:
      "Flashcards for MBBS subjects with spaced revision, in the same app as your AI tutor and question bank. Revise high-yield facts in minutes a day.",
    keywords: ["neet pg flashcards 140", "medical flashcards app 40", "pharmacology mnemonics 720", "anatomy mnemonics 720"],
    kicker: "Flashcards",
    h1: "Revise in minutes, not",
    h1Accent: "hours.",
    answer:
      "GalenAI flashcards help MBBS students revise high-yield facts with spaced revision, so cards you find hard come back sooner. They sit in the same app as the tutor and question bank, so a card you do not understand is one tap away from an explanation.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      {
        id: "screens",
        kind: "screens",
        heading: "Flip, rate, repeat",
        notes: "",
        content: {
          screens: [
            app("flashcards", "Flashcard decks by subject, with cards due", "Decks"),
            app("flashcard-front", "A flashcard, front", "Recall"),
            app("flashcard-back", "A flashcard, back, rated Easy, Medium or Hard", "Rate it"),
          ],
        },
      },
      {
        id: "how",
        kind: "explain",
        heading: "How spaced revision works",
        notes: "No retention statistics.",
        content: {
          paragraphs: [
            "After each card you say how well you knew it. Cards you knew well come back later; cards you struggled with come back sooner. Over a few days, your revision time goes to the facts you actually forget.",
            "Faculty in colleges that use GalenAI can also publish their own decks to the class.",
          ],
          items: [
            { t: "Free MBBS lessons", href: "/learn" },
            { t: "Free NEET PG MCQ practice", href: "/exams/neet-pg-mcq-practice" },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Start your first deck", notes: "" },
    ],
    faqs: [
      { q: "How does spaced revision work in GalenAI flashcards?", a: "After flipping each card, you rate it as Easy, Medium, or Hard. Cards you know well return later, while cards you find hard come back sooner so your revision focuses on what you forget." },
      { q: "Can I generate flashcards from my own notes?", a: "Yes. You can ask the AI tutor to turn any topic, PDF, or image of your notes into flashcards directly inside the chat." },
      { q: "Can college faculty publish flashcard decks?", a: "Yes. In colleges using GalenAI, faculty can generate and review flashcard decks in the AI Workspace and publish them to their class." },
    ],
    related: [
      "/features/ai-flashcard-generator",
      "/features/question-bank",
      "/features/dashboard",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/for/mbbs-students",
      "/blog/how-to-turn-mbbs-lecture-pdfs-into-mcqs-and-flashcards",
      "/how-to-use/students/flashcards",
    ],
  },
  {
    slug: "clinical-cases",
    path: "/features/clinical-cases",
    status: "live",
    audience: "student",
    title: "AI Clinical Cases for Medical Students",
    description:
      "Work through patient cases step by step with AI: history, examination, investigations, diagnosis and management, with feedback at each stage.",
    keywords: ["clinical cases for medical students 70", "ai osce practice 70"],
    kicker: "Clinical cases",
    h1: "Think like a",
    h1Accent: "clinician.",
    answer:
      "GalenAI clinical cases let medical students work through a patient from presentation to management. You decide what to ask, examine and order at each stage, and the AI responds and gives feedback, so you practise clinical reasoning and not only recall.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      {
        id: "screens",
        kind: "screens",
        heading: "Open a case",
        notes: "",
        content: {
          screens: [
            app("clinical-case-list", "Cardiology cases in GalenAI, with attempts and scores", "Pick a case"),
            app("clinical-case-intro", "Case introduction: the patient, the competencies assessed and the stages", "Meet the patient"),
            app("clinical-case-step", "History and examination step: choosing the key positives", "Decide, one step at a time"),
          ],
        },
      },
      {
        id: "how",
        kind: "steps",
        heading: "How a case runs",
        notes: "How-to st-cases.",
        content: {
          items: [
            { t: "History", b: "Ask the questions you would ask on the ward." },
            { t: "Examination and investigations", b: "Choose what to examine and what to order." },
            { t: "Diagnosis and management", b: "Commit to a diagnosis and a plan." },
            { t: "Feedback and score", b: "See what you missed and why it mattered." },
          ],
        },
      },
      {
        id: "more",
        kind: "explain",
        heading: "Want quick cases inside a chat?",
        notes: "",
        content: {
          paragraphs: ["Switch the tutor to Case-based mode and ask for a case on any topic, like chest pain or painless jaundice. It walks you through one decision at a time."],
          items: [
            { t: "Tutor modes", href: "/features/tutor-modes" },
            { t: "How to use Clinical Cases", href: "/how-to-use/students/clinical-cases" },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Take your first case", notes: "" },
    ],
    faqs: [
      { q: "How does a clinical case simulation work?", a: "Each case moves stage by stage: history, examination, investigations, diagnosis, and management. You choose what to ask, examine, and order, and receive feedback and a score at the end." },
      { q: "Are clinical cases mapped to NMC competencies?", a: "Yes. Each case lists the competencies it assesses before you begin, helping you connect clinical postings with your CBME curriculum." },
      { q: "Can I practise quick clinical cases in chat?", a: "Yes. Switch the AI tutor to Case-based mode and ask for a case on any presentation, such as chest pain or painless jaundice, to work through one decision at a time." },
    ],
    related: [
      "/features/ai-tutor",
      "/features/tutor-modes",
      "/features/voice-viva",
      "/for/inicet",
      "/for/mbbs-students",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/blog/clinical-cases-and-ward-postings-guide-for-mbbs-students",
      "/how-to-use/students/clinical-cases",
    ],
  },
  {
    slug: "dashboard",
    path: "/features/dashboard",
    status: "live",
    audience: "student",
    title: "MBBS Study Dashboard: Track Weak CBME Topics",
    description:
      "Track your MBBS accuracy, daily streak, and CBME competencies in one study dashboard. Spot your weakest subject and jump straight into targeted practice.",
    keywords: [
      "mbbs study dashboard",
      "cbme progress tracker",
      "neet pg weak topic tracker",
      "medical student study tracker",
    ],
    kicker: "Dashboard",
    h1: "See exactly what is",
    h1Accent: "weak.",
    answer:
      "The GalenAI dashboard shows MBBS students their questions attempted, accuracy, streak and progress by subject and CBME competency. It points to the topic you are weakest in and takes you straight to practice, so you stop guessing what to study next.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      {
        id: "what",
        kind: "features",
        heading: "What it tracks",
        notes: "How-to st-dashboard. Sample data.",
        content: {
          items: [
            { t: "Questions, accuracy and completion", b: "Today, the past 7 days and overall." },
            { t: "Your focus area", b: "The subject where your accuracy is lowest, with a Practise now button." },
            { t: "Weekly activity and streak", b: "So consistency is visible." },
            { t: "Competencies covered", b: "Progress across the CBME competencies." },
          ],
          screens: [app("dashboard", "GalenAI dashboard (sample data)")],
        },
      },
      { id: "cta", kind: "cta", heading: "Find your weak topic", notes: "" },
    ],
    faqs: [
      { q: "What does the GalenAI study dashboard track?", a: "It tracks your questions attempted, accuracy today and over the past 7 days, weekly study activity, daily streak, and CBME competencies covered." },
      { q: "How does GalenAI help me fix weak subjects?", a: "The dashboard highlights your focus area (the subject where your accuracy is lowest) with a Practise now button that takes you straight to targeted questions." },
      { q: "Is the study dashboard free for students?", a: "GalenAI is currently free for a limited time while we gather feedback from students." },
    ],
    related: [
      "/features/question-bank",
      "/features/ai-quiz-generator",
      "/for/neet-pg",
      "/for/mbbs-students",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/how-to-use/students/dashboard",
    ],
  },
  {
    slug: "guided-lessons",
    path: "/features/guided-lessons",
    status: "live",
    audience: "student",
    title: "Guided Lessons and Lessons from Your Faculty",
    description:
      "Learn a topic step by step with guided lessons, and get the lessons your own faculty publish, on your college calendar, inside the same app.",
    keywords: ["how to study mbbs 1st year 40"],
    kicker: "Guided lessons",
    h1: "A lesson, not a",
    h1Accent: "lecture.",
    answer:
      "Guided lessons take you through a topic in order: must know, good to know and nice to know, with a quiz at the end. If your college uses GalenAI, the lessons your faculty publish appear on your calendar in the same app.",
    primaryCta: "download",
    secondaryCta: "try-web",
    sections: [
      {
        id: "screens",
        kind: "screens",
        heading: "Inside a guided lesson",
        notes: "",
        content: {
          screens: [
            phone("d_lesson_must", "Must know section of a lesson", "Must know"),
            phone("d_lesson_good", "Good to know section", "Good to know"),
            phone("d_quiz_q", "End-of-lesson quiz", "Quick quiz"),
          ],
        },
      },
      {
        id: "college",
        kind: "explain",
        heading: "Lessons from your own faculty",
        notes: "How-to st-lessons.",
        content: {
          paragraphs: [
            "When your college uses GalenAI, the lessons and materials your faculty publish arrive on your calendar, mapped to the competency, with slides, questions and files attached.",
          ],
          items: [
            { t: "GalenAI for colleges", href: "/institutions" },
            { t: "Browse free MBBS lessons", href: "/learn" },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Start a guided lesson", notes: "" },
    ],
    faqs: [
      { q: "How are guided lessons structured?", a: "Each guided lesson organises a topic into Must know, Good to know, and Nice to know levels, followed by a quick quiz at the end to check your understanding." },
      { q: "How do faculty-published lessons appear in the app?", a: "If your medical college uses GalenAI, lessons, slides, and materials published by your faculty appear automatically on your college calendar inside the app." },
      { q: "Can I read free MBBS lessons on the website?", a: "Yes. You can browse free MBBS topic lessons mapped to NMC competency codes on the GalenAI website, complete with MCQs, viva questions, and flashcards." },
    ],
    related: [
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/for/mbbs-students",
      "/institutions",
      "/vs/lms",
      "/features/ai-lesson-plan-generator",
      "/features/ai-mind-map-generator",
      "/blog/high-yield-biochemistry-and-physiology-for-mbbs-and-neet-pg",
      "/blog/anatomy-paper-cbme-style-seven-university-study",
      "/how-to-use/students/guided-lessons",
    ],
  },
  {
    slug: "voice-viva",
    path: "/features/voice-viva",
    status: "live",
    audience: "student",
    title: "AI Voice Viva Practice for MBBS (Coming Soon)",
    description: "Practise anatomy, physiology and clinical viva questions out loud with an AI examiner, in the same app as your tutor. Voice viva is coming soon to GalenAI.",
    keywords: ["anatomy viva questions 260", "physiology viva questions 170", "ent viva questions 6,600"],
    kicker: "Voice viva · Coming soon",
    h1: "Practise your viva out",
    h1Accent: "loud.",
    answer:
      "Voice viva is a coming-soon GalenAI feature that lets medical students practise viva questions by speaking to an AI examiner. Until it launches, you can practise viva-style questions in text with the AI tutor's Socratic mode.",
    primaryCta: "download",
    sections: [
      {
        id: "preview",
        kind: "screens",
        heading: "What it will look like",
        notes: "Coming soon pill everywhere.",
        content: { pill: "Coming soon", screens: [app("viva", "Voice viva preview (coming soon)")] },
      },
      {
        id: "now",
        kind: "explain",
        heading: "What you can do today",
        notes: "",
        content: {
          paragraphs: ["Socratic mode asks before it tells. Ask a \"why\" or \"how\" question and answer the tutor in your own words, the way a viva works. Tap Give me a hint when you are stuck."],
          items: [{ t: "Tutor modes", href: "/features/tutor-modes" }],
        },
      },
      { id: "cta", kind: "cta", heading: "Practise in Socratic mode now", notes: "" },
    ],
    faqs: [
      { q: "When will Voice Viva launch on GalenAI?", a: "Voice viva is coming soon to GalenAI. It will let medical students practise viva questions by speaking aloud with an AI examiner." },
      { q: "How can I practise viva questions on GalenAI today?", a: "Until Voice Viva launches, you can practise viva-style questions in text using the AI tutor's Socratic mode, which questions you step by step and offers hints when needed." },
      { q: "Which subjects will Voice Viva support?", a: "It is designed for MBBS pre-clinical, para-clinical, and clinical subjects including anatomy, physiology, and clinical viva preparation." },
    ],
    related: [
      "/features/tutor-modes",
      "/features/ai-tutor",
      "/for/mbbs-students",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/blog/anatomy-viva-questions-and-table-viva-guide-for-first-year-mbbs",
    ],
  },

  /* ── Generator pages: keyword-led (9,900 / 3,600 / 2,900 / 2,400 monthly).
     Blocked on a product answer: what can a logged-in STUDENT generate today?
     Content below describes the faculty AI Workspace, which is confirmed. */
  {
    slug: "ai-quiz-generator",
    path: "/features/ai-quiz-generator",
    status: "live",
    audience: "all",
    title: "AI Quiz Generator for Medical Students: PDF to MCQ",
    description:
      "AI quiz generator for medical students: turn any MBBS topic, note, or PDF to MCQ practice with answers and reasoning. Faculty draft CBME assessments.",
    keywords: [
      "ai quiz generator for medical students",
      "pdf to mcq",
      "ai quiz generator 9,900",
      "ai mcq generator 390",
      "mcq generator from pdf 140",
      "ai assessment generator 110",
    ],
    kicker: "AI quiz generator",
    h1: "Any topic. Quizzed in",
    h1Accent: "seconds.",
    answer:
      "GalenAI is an AI quiz generator for medical students that turns any topic, note, or PDF to MCQ practice with the correct answer and reasoning. Students ask the AI tutor to quiz them on any topic or attached PDF; faculty use the AI Workspace to draft competency-based assessments from their own references.",
    primaryCta: "download",
    secondaryCta: "faculty-live",
    sections: [
      {
        id: "students",
        kind: "steps",
        heading: "For students: quiz yourself in the chat",
        notes: "",
        content: {
          items: [
            { t: "Ask about a topic, or attach your notes", b: "A topic, a PDF or an image of your notes all work." },
            { t: "Tap \"Quiz me on this\"", b: "Or type \"Give me 5 questions on heart sounds\"." },
            { t: "Answer and learn", b: "Every question comes with the reasoning." },
          ],
        },
      },
      {
        id: "faculty",
        kind: "screens",
        heading: "For faculty: assessments from your references",
        notes: "",
        content: {
          intro: "In the AI Workspace Studio, choose Assessment. AI drafts competency-based questions with the answer and rationale. Faculty review, then schedule.",
          screens: [desk("a_ws_assess", "Assessment draft in the AI Workspace")],
        },
      },
      { id: "cta", kind: "cta", heading: "Make your first quiz", notes: "" },
    ],
    faqs: [
      { q: "Can students use this AI quiz generator for PDF to MCQ practice?", a: "Yes. Attach a PDF or an image of your notes in the AI tutor chat and ask for practice questions, or tap Quiz me on this after any explanation to turn notes into MCQs with reasoning." },
      { q: "How do medical faculty use the AI quiz generator?", a: "In the AI Workspace Studio, faculty upload their own references and generate competency-based assessments with answers and rationales, then review and edit before scheduling." },
      { q: "Is the AI quiz generator for medical students free?", a: "GalenAI is currently free for a limited time while we gather feedback from students." },
    ],
    related: [
      "/features/question-bank",
      "/features/ai-flashcard-generator",
      "/features/ai-mind-map-generator",
      "/exams/neet-pg-mcq-practice",
      "/institutions/faculty",
      "/learn",
      "/blog/how-to-turn-mbbs-lecture-pdfs-into-mcqs-and-flashcards",
    ],
  },
  {
    slug: "ai-flashcard-generator",
    path: "/features/ai-flashcard-generator",
    status: "live",
    audience: "all",
    title: "AI Flashcard Generator from PDF & Medical Notes",
    description:
      "Turn any medical PDF, lecture note, or MBBS topic into spaced-revision flashcards in seconds. Built for students and faculty, free for a limited time.",
    keywords: [
      "ai flashcard generator 3,600",
      "ai flashcard generator from pdf",
      "medical flashcards",
      "ai flashcard generator for medical students",
    ],
    kicker: "AI flashcard generator",
    h1: "Your notes, turned into",
    h1Accent: "flashcards.",
    answer:
      "GalenAI is an AI flashcard generator for medical students and faculty. Turn any PDF, lecture note, or MBBS topic into flashcards and revise them with spaced revision so hard cards return sooner. Students ask the AI tutor in chat; faculty generate decks from their own references in the AI Workspace and publish them to the class.",
    primaryCta: "download",
    secondaryCta: "faculty-live",
    sections: [
      {
        id: "students",
        kind: "steps",
        heading: "For students: flashcards from the tutor",
        notes: "",
        content: {
          items: [
            { t: "Ask about a topic, or attach your notes", b: "A topic, a PDF or an image all work." },
            { t: "Ask for flashcards", b: "\"Make flashcards on the brachial plexus.\"" },
            { t: "Revise", b: "Cards you find hard come back sooner." },
          ],
        },
      },
      {
        id: "demo",
        kind: "screens",
        heading: "For faculty: decks for the whole class",
        notes: "",
        content: { screens: [desk("a_flash", "Flashcards generated in the AI Workspace")] },
      },
      {
        id: "how",
        kind: "steps",
        heading: "How faculty create a deck",
        notes: "",
        content: {
          items: [
            { t: "Add your sources", b: "Your references, notes or slides." },
            { t: "Studio, then Flashcards", b: "AI drafts the deck." },
            { t: "Review and publish", b: "Students revise it with spaced revision." },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Generate a deck", notes: "" },
    ],
    faqs: [
      { q: "Can I use this AI flashcard generator from PDF or lecture notes?", a: "Yes. Attach a PDF or an image of your lecture notes in the AI tutor chat and ask GalenAI to turn it into flashcards on any medical topic." },
      { q: "Do generated medical flashcards use spaced revision?", a: "Yes. After flipping each card you rate it Easy, Medium, or Hard. Spaced revision brings hard cards back sooner and easy cards back later." },
      { q: "Is the AI flashcard generator for medical students free?", a: "GalenAI is currently free for a limited time while we gather feedback from students." },
      { q: "How do faculty create flashcard decks for a class?", a: "Faculty upload their own references in the AI Workspace, select Flashcards in Studio, review and edit the draft deck, and publish it to their students." },
    ],
    related: [
      "/features/flashcards",
      "/features/ai-quiz-generator",
      "/features/ai-mind-map-generator",
      "/for/mbbs-students",
      "/institutions/faculty",
      "/learn",
      "/exams/neet-pg-mcq-practice",
      "/blog/how-to-turn-mbbs-lecture-pdfs-into-mcqs-and-flashcards",
    ],
  },
  {
    slug: "ai-mind-map-generator",
    path: "/features/ai-mind-map-generator",
    status: "live",
    audience: "faculty",
    title: "AI Mind Map Generator for Medical Faculty & CBME",
    description:
      "Turn any medical topic into a structured mind map from your own references in the AI Workspace. Faculty review, edit, and publish maps to MBBS classes.",
    keywords: [
      "ai mind map generator 2,400",
      "medical mind map generator",
      "concept map generator for medical faculty",
    ],
    kicker: "AI mind map generator",
    h1: "A whole topic on one",
    h1Accent: "map.",
    answer:
      "GalenAI's AI Workspace turns a medical topic and your uploaded references into a mind map. Faculty review and edit it, then publish it to the class so students see how the concepts connect.",
    primaryCta: "faculty-live",
    secondaryCta: "demo",
    sections: [
      { id: "demo", kind: "screens", heading: "A generated mind map", notes: "", content: { screens: [desk("a_mindmap", "Mind map generated in the AI Workspace")] } },
      {
        id: "how",
        kind: "steps",
        heading: "How it works",
        notes: "",
        content: {
          items: [
            { t: "Add your sources", b: "Upload references for the topic." },
            { t: "Studio, then Mind map", b: "AI drafts the map from your sources only." },
            { t: "Review and publish", b: "Edit, then publish to your class." },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Try it live", notes: "" },
    ],
    faqs: [
      { q: "What sources does the AI mind map generator use?", a: "It generates mind maps only from the references, notes, or slides that the faculty member uploads to the AI Workspace." },
      { q: "Do students see generated mind maps automatically?", a: "No. Everything AI generates is a draft. Faculty review and edit the mind map first, then publish it to their class." },
      { q: "How do mind maps help MBBS students?", a: "A mind map puts an entire medical topic on one visual map, helping students see how concepts connect before revising details." },
    ],
    related: [
      "/institutions/faculty",
      "/features/ai-lesson-plan-generator",
      "/features/ai-flashcard-generator",
      "/features/ai-quiz-generator",
      "/learn",
      "/blog/how-to-turn-mbbs-lecture-pdfs-into-mcqs-and-flashcards",
    ],
  },
  {
    slug: "ai-lesson-plan-generator",
    path: "/features/ai-lesson-plan-generator",
    status: "live",
    audience: "faculty",
    title: "AI Lesson Plan Generator for Medical Faculty (NMC)",
    description:
      "Generate NMC CBME lesson plans with Must, Good, and Nice to know levels from your own references. Built for medical faculty: AI drafts, you review.",
    keywords: [
      "ai lesson plan generator 2,900",
      "nmc cbme lesson plan generator",
      "lesson plan generator for medical faculty",
    ],
    kicker: "AI lesson plan generator",
    h1: "Lesson plans, mapped to",
    h1Accent: "competencies.",
    answer:
      "GalenAI drafts a CBME lesson from your own reference library: competencies prefilled from the class, content split into Must know, Good to know and Nice to know, with an optional focus. Nothing is saved or reaches students until the faculty member reviews and publishes it.",
    primaryCta: "faculty-live",
    secondaryCta: "demo",
    sections: [
      {
        id: "demo",
        kind: "screens",
        heading: "Generate lesson content",
        notes: "",
        content: { screens: [{ src: "/brand/ui/desktop_lesson_page.webp", alt: "Cardiac cycle lesson page with Must know, Good to know and Nice to know sections", frame: "desk" }] },
      },
      {
        id: "how",
        kind: "steps",
        heading: "From timetable to published lesson",
        notes: "Brochure steps.",
        content: {
          items: [
            { t: "Upload the timetable", b: "Your CBME timetable, validated on upload." },
            { t: "See every competency", b: "A live calendar mapped to competencies." },
            { t: "Create lessons", b: "Plan with your own references, material and notes." },
            { t: "Create with AI", b: "Generate Must, Good and Nice to know content." },
            { t: "Review and publish", b: "Edit anything, then publish to your class." },
            { t: "Track and report", b: "Analytics by competency and student." },
          ],
        },
      },
      { id: "cta", kind: "cta", heading: "Try it live", notes: "" },
    ],
    faqs: [
      { q: "How does GalenAI map lesson plans to CBME competencies?", a: "When a college uploads its CBME timetable, competencies are prefilled from the classes attached to each lesson. Faculty can then generate content competency by competency." },
      { q: "What are Must know, Good to know, and Nice to know sections?", a: "GalenAI structures each lesson into Must know, Good to know, and Nice to know levels so students focus on core competencies first." },
      { q: "Does AI publish lesson plans to students automatically?", a: "No. AI drafts the lesson solely from the faculty member's own reference library, and nothing is saved or shown to students until faculty review and publish it." },
    ],
    related: [
      "/institutions/faculty",
      "/institutions/book-demo",
      "/features/ai-mind-map-generator",
      "/features/ai-quiz-generator",
      "/features/guided-lessons",
      "/learn",
      "/blog/aetcom-modules-and-cbme-timetable-guide-for-medical-faculty",
      "/how-to-use/faculty/lesson-planning",
    ],
  },
];
