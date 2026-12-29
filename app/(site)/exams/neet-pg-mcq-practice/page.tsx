import Link from "next/link";
import { getAllMcqs, getAllLessons, subjectName } from "@/lib/learn";
import { buildMetadata, breadcrumbLd, articleLd, faqLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { ExamBody, ExamHeader } from "@/app/components/v2/ExamFacts";
import { mcqPageIndexable } from "@/lib/exams";
import McqPractice from "@/app/components/v2/McqPractice";

const path = "/exams/neet-pg-mcq-practice";
const TITLE = "Free NEET PG & FMGE MCQ Practice";
const DESCRIPTION =
  "Free MCQ practice for NEET PG, INI-CET and FMGE, built from GalenAI lessons and mapped to NMC competencies, with an explanation for every answer.";
const lessons = getAllLessons();
const anyReviewed = lessons.some((l) => l.isPublished);
const indexable = mcqPageIndexable(anyReviewed);
// When the page is public, serve reviewed questions only. Drafts are visible only while the page is noindex.
const mcqs = getAllMcqs(indexable);

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  noindex: !indexable, // stays hidden until faculty have reviewed the lesson MCQs
  image: "/og/exams.png",
});

const FAQS = [
  {
    q: "Are these NEET PG and FMGE practice MCQs free?",
    a: "Yes. Every practice question on this page is free to attempt without logging in, and comes with an explanation for the answer.",
  },
  {
    q: "Which MBBS subjects are covered in the free MCQ practice?",
    a: "The questions come from GalenAI lessons mapped to NMC competencies across basic and para-clinical MBBS subjects: Anatomy, Physiology, Biochemistry, Pathology, Microbiology, and Pharmacology.",
  },
  {
    q: "Do the practice questions include explanations?",
    a: "Yes. Every question shows why the right option is correct and links back to its full NMC-mapped lesson.",
  },
  {
    q: "Where can I practise the full competency-tagged question bank?",
    a: "You can practise the full question bank by NMC competency and review mistakes with the AI tutor inside the GalenAI app.",
  },
];

const SUBJECT_HUBS: [string, string][] = [
  ["Anatomy", "/learn/anatomy"],
  ["Physiology", "/learn/physiology"],
  ["Biochemistry", "/learn/biochemistry"],
  ["Pathology", "/learn/pathology"],
  ["Microbiology", "/learn/microbiology"],
  ["Pharmacology", "/learn/pharmacology"],
];

export default function Page() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Exam guides", path: "/exams" },
    { name: "NEET PG guide", path: "/exams/neet-pg" },
    { name: "MCQ practice", path },
  ];
  const subjects = [...new Set(mcqs.map((q) => q.subject))].map((key) => ({ key, name: subjectName(key) }));
  return (
    <div className="v2 lesson exam">
      <JsonLd
        data={[
          breadcrumbLd(trail),
          articleLd({ headline: TITLE, description: DESCRIPTION, path, datePublished: "2026-11-15", dateModified: "2026-12-29" }),
          faqLd(FAQS),
        ]}
      />
      <ExamHeader
        trail={trail}
        kick="Practice"
        title={<>Free MCQ practice, <span className="acc">with explanations.</span></>}
        lead="Questions come from GalenAI lessons on basic medical subjects. Pick a subject, answer, and read why. Every question links back to its lesson."
      >
        <p className="mt-4 text-sm font-semibold opacity-80">
          {mcqs.length} free MCQs across {subjects.length} subjects · Updated 29 December 2026
        </p>
        {!indexable && (
          <p className="exam-status" role="note">
            <b>Preview.</b> This page is not indexed by search engines yet.
          </p>
        )}
      </ExamHeader>
      <ExamBody path={path} plain faqs={FAQS}>
        <McqPractice mcqs={mcqs} subjects={subjects} />
        <section className="lesson-body exam-body mt-12" aria-labelledby="explore-subjects">
          <h2 id="explore-subjects">Explore lessons and exam prep</h2>
          <p>
            Every question above comes from an NMC-mapped MBBS lesson. Browse subject hubs or see how GalenAI supports each exam:
          </p>
          <ul>
            {SUBJECT_HUBS.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label} lessons</Link>
              </li>
            ))}
          </ul>
          <p>
            Preparing for a specific exam? Explore <Link href="/for/neet-pg">GalenAI for NEET PG</Link>,{" "}
            <Link href="/for/inicet">GalenAI for INI-CET</Link>, <Link href="/for/fmge">GalenAI for FMGE</Link>, or the{" "}
            <Link href="/features/question-bank">competency-tagged question bank</Link>. For planning and scores, read the{" "}
            <Link href="/exams/neet-pg-preparation-guide">NEET PG preparation guide</Link> or check percentiles with the{" "}
            <Link href="/exams/neet-pg-result-and-counselling">NEET PG Percentile Calculator</Link>.
          </p>
        </section>
      </ExamBody>
    </div>
  );
}
