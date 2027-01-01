import type { PageSpec } from "./types";
import { features } from "./features";
import { audiences, comparisons } from "./audiences";
import { institutionPages, institutionResources } from "./institutions";
import { howToRoles, howToRoleKeys } from "./howto";

export * from "./types";
export { features, audiences, comparisons, institutionPages, institutionResources };
export { goPages } from "./go";
export { howToRoles, howToRoleKeys } from "./howto";

export const specPages: PageSpec[] = [
  ...features,
  ...audiences,
  ...comparisons,
  ...institutionPages,
  ...institutionResources,
];

export const findSpec = (list: PageSpec[], slug: string) => list.find((p) => p.slug === slug);

/**
 * Bespoke routes (not spec-driven). `live` controls sitemap inclusion.
 * Flip to true as each page passes its checklist in docs/v2/EXECUTION.md.
 */
export const staticRoutes: { path: string; live: boolean; priority: number }[] = [
  { path: "", live: true, priority: 1 },
  { path: "/institutions", live: true, priority: 0.9 },
  { path: "/blog", live: true, priority: 0.8 },
  { path: "/team", live: true, priority: 0.5 },
  { path: "/privacy", live: true, priority: 0.2 },
  { path: "/terms", live: true, priority: 0.2 },
  { path: "/features", live: true, priority: 0.8 },
  { path: "/how-to-use", live: true, priority: 0.7 },
  { path: "/contact", live: true, priority: 0.4 },
  // /go/* is deliberately absent: noindex. /download and /qr redirect to the app (netlify.toml).
];

/** How-to routes go live together, once the port from the source page is checked. */
export const HOW_TO_LIVE = true;

const BESPOKE_LABELS: Record<string, string> = {
  "/": "GalenAI for students",
  "/institutions": "GalenAI for medical colleges",
  "/institutions/book-demo": "Book a college demo",
  "/contact": "Contact GalenAI",
  "/features": "All features",
  "/how-to-use": "How to use GalenAI",
  "/learn": "Free MBBS lessons",
  "/exams": "Exam guides",
  "/exams/neet-pg": "NEET PG complete guide",
  "/exams/neet-pg-mcq-practice": "Free NEET PG MCQ practice",
  "/exams/fmge-syllabus-and-pattern": "FMGE syllabus and pattern",
  "/blog/best-study-apps-and-ai-tools-for-mbbs-students-india": "Best Study Apps & AI Tools for MBBS",
  "/blog/best-ai-tools-for-mbbs-and-neet-pg-students-2026-guide": "AI Tutor Workflows for NEET PG & Cases",
  "/blog/how-to-turn-mbbs-lecture-pdfs-into-mcqs-and-flashcards": "Turn MBBS Lecture PDFs into MCQs & Flashcards",
  "/blog/aetcom-modules-and-cbme-timetable-guide-for-medical-faculty": "AETCOM Modules & CBME Timetable Guide for Faculty",
  "/blog/pathology-and-microbiology-mcqs-guide-for-mbbs-and-neet-pg": "Pathology & Microbiology MCQs Guide",
  "/blog/physiology-and-pharmacology-mcqs-guide-for-mbbs": "Physiology & Pharmacology MCQs Guide",
  "/blog/anatomy-viva-questions-and-table-viva-guide-for-first-year-mbbs": "Anatomy Viva & Table Viva Guide (1st Year MBBS)",
  "/blog/neet-pg-2027-exam-date-pattern-and-preparation-timeline": "NEET PG 2027 Exam Date & Preparation Timeline",
  "/blog/clinical-cases-and-ward-postings-guide-for-mbbs-students": "Clinical Cases & Ward Postings Guide",
  "/blog/fmge-preparation-strategy-study-plan-and-high-yield-revision": "FMGE Preparation Strategy & Revision Plan",
  "/blog/nmc-foreign-medical-college-recognition-portal-2028-29": "NMC Foreign Medical College Recognition Portal",
  "/blog/ask-medical-ai-are-you-sure-study": "Ask Medical AI 'Are You Sure?' Study",
  "/blog/hallucinated-pedagogy-the-hidden-danger-of-using-chat-gpt-for-medical-studies": "Hallucinated Pedagogy: ChatGPT Risks in Medicine",
  "/blog/cbme-decoded-the-complete-guide-to-competency-based-medical-education-for-students-and-faculty": "CBME Decoded: Complete Guide for Students & Faculty",
  "/blog/nmc-mercy-attempt-for-first-prof-mbbs-rules-and-reset-plan": "NMC Mercy Attempt for First Prof MBBS",
  "/blog/why-generic-chatbots-fall-short-in-medicine-and-what-a-curriculum-aligned-ai-companion-does-differently": "Why Generic Chatbots Fall Short in Medicine",
  "/blog/high-yield-biochemistry-and-physiology-for-mbbs-and-neet-pg": "High-Yield Biochemistry & Physiology Notes",
  "/blog/anatomy-paper-cbme-style-seven-university-study": "Seven-University Anatomy CBME Paper Study",
  "/blog/ai-for-medical-colleges-india-cbme-implementation-guide": "AI for Medical Colleges in India: CBME Guide",
};

/** Human label for an internal path, for related-link lists. */
export function pageLabel(path: string): string {
  if (BESPOKE_LABELS[path]) return BESPOKE_LABELS[path];
  const spec = specPages.find((p) => p.path === path);
  if (spec) return spec.kicker.replace(/ · Coming soon$/, "");
  const m = path.match(/^\/how-to-use\/(\w+)(?:\/([\w-]+))?$/);
  if (m) {
    const role = howToRoles[m[1] as keyof typeof howToRoles];
    const guide = role?.guides.find((g) => g.slug === m[2]);
    if (role) return guide ? `${role.label} guide: ${guide.title}` : `${role.label} guide`;
  }
  return path;
}

export const howToPaths = () =>
  howToRoleKeys.flatMap((role) => [
    `/how-to-use/${role}`,
    ...howToRoles[role].guides.map((g) => `/how-to-use/${role}/${g.slug}`),
  ]);
