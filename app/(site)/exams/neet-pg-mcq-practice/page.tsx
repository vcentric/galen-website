import Link from "next/link";
import { getAllMcqs, getAllLessons, subjectName } from "@/lib/learn";
import { buildMetadata, breadcrumbLd, articleLd, faqLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { ExamBody, ExamHeader } from "@/app/components/v2/ExamFacts";
import { mcqPageIndexable } from "@/lib/exams";
import McqPractice from "@/app/components/v2/McqPractice";

const path = "/exams/neet-pg-mcq-practice";
const lessons = getAllLessons();
const anyReviewed = lessons.some((l) => l.isPublished);
const indexable = mcqPageIndexable(anyReviewed);
// When the page is public, serve reviewed questions only. Drafts are visible only while the page is noindex.
const mcqs = getAllMcqs(indexable);
const TITLE = `Free NEET PG & FMGE MCQ Practice (${mcqs.length} Qs)`;
const DESCRIPTION = `Practise ${mcqs.length} free NEET PG, INI-CET and FMGE MCQs with no login required. Mapped to NMC competencies with explanations linking to full MBBS lessons.`;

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

const SUBJECT_HUBS: [string, string, string][] = [
  ["anatomy", "Anatomy", "/learn/anatomy"],
  ["physiology", "Physiology", "/learn/physiology"],
  ["biochemistry", "Biochemistry", "/learn/biochemistry"],
  ["pathology", "Pathology", "/learn/pathology"],
  ["microbiology", "Microbiology", "/learn/microbiology"],
  ["pharmacology", "Pharmacology", "/learn/pharmacology"],
];

export default function Page() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Exam guides", path: "/exams" },
    { name: "NEET PG guide", path: "/exams/neet-pg" },
    { name: "MCQ practice", path },
  ];
  const countBySubject = new Map<string, number>();
  for (const q of mcqs) {
    countBySubject.set(q.subject, (countBySubject.get(q.subject) ?? 0) + 1);
  }
  const subjects = [...countBySubject.keys()].map((key) => ({ key, name: subjectName(key) }));
  return (
    <div className="v2 lesson exam">
      <JsonLd
        data={[
          breadcrumbLd(trail),
          articleLd({ headline: TITLE, description: DESCRIPTION, path, datePublished: "2026-11-15", dateModified: "2027-01-01" }),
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
          {mcqs.length} free MCQs across {subjects.length} subjects · No login required · Updated 1 January 2027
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
            Every question above comes from an NMC-mapped MBBS lesson. Browse each subject hub with live question counts, or see how GalenAI supports each exam:
          </p>
          <ul className="!list-none !pl-0 flex flex-wrap gap-2.5 my-5">
            {SUBJECT_HUBS.map(([key, label, href]) => {
              const count = countBySubject.get(key) ?? 0;
              return (
                <li key={href} className="!m-0">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(46,46,46,0.18)] bg-white px-3.5 py-1.5 text-sm font-semibold !no-underline hover:border-[var(--color-orange)]"
                  >
                    <span>{label}</span>
                    <span className="rounded-full bg-[rgba(46,46,46,0.07)] px-2 py-0.5 text-xs font-bold tabular-nums opacity-85">
                      {count} MCQs
                    </span>
                  </Link>
                </li>
              );
            })}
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
