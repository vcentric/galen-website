import { AppLink } from "@/app/components/v2/CtaLink";
import Link from "next/link";
import { buildMetadata, breadcrumbLd, articleLd, faqLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { ExamBody, ExamHeader, FactTable, VerifiedBox, StatusBanner } from "@/app/components/v2/ExamFacts";
import { EXAM_PAGES_LIVE, NEET_PG_LAST_CHECKED } from "@/lib/exams";

const path = "/exams/neet-pg-exam-pattern-and-syllabus";
const TITLE = "NEET PG Pattern & Syllabus: 180 MCQs, +4/-1 Rules";
const DESCRIPTION =
  "NEET PG pattern and syllabus from the NBEMS bulletin: 180 MCQs, 720 total marks (+4/-1), 3 h 30 min across five timed sections, and NMC syllabus rules.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  noindex: !EXAM_PAGES_LIVE,
  image: "/og/exams.png",
});

const SUBJECTS: [string, string][] = [
  ["Anatomy", "/learn/anatomy"],
  ["Physiology", "/learn/physiology"],
  ["Biochemistry", "/learn/biochemistry"],
  ["Pathology", "/learn/pathology"],
  ["Microbiology", "/learn/microbiology"],
  ["Pharmacology", "/learn/pharmacology"],
];

const FAQS = [
  {
    q: "When is NEET PG 2027 exam date announced?",
    a: `NBEMS publishes official exam dates and information bulletins on natboard.edu.in. As of ${NEET_PG_LAST_CHECKED}, NBEMS has not released an official exam date or bulletin for NEET PG 2027.`,
  },
  {
    q: "What are the total marks in NEET PG?",
    a: "Based on the NEET PG 2026 NBEMS bulletin's 180 multiple choice questions and +4 marks per correct answer (-1 for wrong, 0 for unattempted), NEET PG total marks are 720. The bulletin states the marking scheme rather than printing the total figure.",
  },
  {
    q: "How many questions and marks are in the NEET PG exam?",
    a: "Per the NEET PG 2026 bulletin, the exam has 180 multiple choice questions with 4 options each, in English only, over 3 hours 30 minutes. Each right answer earns 4 marks and each wrong answer deducts 1 mark (0 for unattempted), for a maximum of 720 marks.",
  },
  {
    q: "How do the five timed sections in NEET PG work?",
    a: "The paper is divided into five time-bound sections, A to E, each with 36 questions and 42 minutes. You cannot move to the next section early, and once a section's 42 minutes end, you cannot review or change answers in it.",
  },
  {
    q: "Is the NEET PG syllabus the same as MBBS?",
    a: "Yes. Per the 2026 NBEMS bulletin, the syllabus comprises the subjects and knowledge areas in the NMC CBME MBBS curriculum (and the MCI curriculum before it), without a separate topic list or official subject-wise weightage.",
  },
  {
    q: "Does the NBEMS bulletin publish subject-wise weightage for NEET PG?",
    a: "No. The bulletin defines the syllabus as the subjects and knowledge areas in the MBBS curriculum issued by the NMC (and the MCI before it), without a separate topic list or subject-wise weightage.",
  },
  {
    q: "How are ties broken in NEET PG?",
    a: "If candidates score the same, NBEMS ranks fewer wrong answers across the whole paper higher, followed by fewer wrong answers in Section A, then B, C, D, and E, and then MBBS professional examination marks.",
  },
];

export default function Page() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Exam guides", path: "/exams" },
    { name: "NEET PG guide", path: "/exams/neet-pg" },
    { name: "NEET PG exam pattern and syllabus", path },
  ];
  return (
    <div className="v2 lesson exam">
      <JsonLd
        data={[
          breadcrumbLd(trail),
          articleLd({ headline: TITLE, description: DESCRIPTION, path, datePublished: "2026-11-15", dateModified: "2026-11-15" }),
          faqLd(FAQS),
        ]}
      />
      <ExamHeader
        trail={trail}
        kick="NEET PG"
        title={<>NEET PG 2026 exam pattern <span className="acc">and syllabus.</span></>}
        lead="Everything on this page is taken from the official NBEMS information bulletin for NEET PG 2026. Where the bulletin does not say something, this page does not either."
      >
        <StatusBanner checked={NEET_PG_LAST_CHECKED} />
      </ExamHeader>

      <ExamBody
        path={path}
        faqs={FAQS}
        source={
          <VerifiedBox
            source="NEET PG 2026 information bulletin, NBEMS"
            href="https://natboard.edu.in/viewnbeexam?exam=neetpg"
            pages="section 5, Scheme of NEET-PG 2026, bulletin pages 32 and 33; tie-breaker criteria, pages 92 and 93"
            verified={NEET_PG_LAST_CHECKED}
            note="This is the bulletin for the 30 August 2026 exam. When NBEMS publishes the next bulletin, check it before relying on these numbers."
          />
        }
      >
          <nav aria-label="On this page" className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--hair)] pb-4 text-sm font-semibold">
            <span className="text-[var(--muted)]">On this page:</span>
            <a href="#exam-pattern">Exam pattern</a>
            <a href="#timed-sections">Timed sections</a>
            <a href="#tie-breaker">Tie-breaker rules</a>
            <a href="#syllabus">Syllabus</a>
            <a href="#exam-faqs">FAQs</a>
          </nav>

          <h2 id="exam-pattern">Exam pattern at a glance</h2>
          <FactTable
            rows={[
              ["Exam date (2026 session)", "30 August 2026, in a single shift"],
              ["Mode", "Computer-based test, in a single day"],
              ["Questions", "180 multiple choice questions, each with 4 response options"],
              ["Language", "English only"],
              ["Time allowed", "3 hours 30 minutes"],
              ["Correct answer", "4 marks"],
              ["Wrong answer", "1 mark deducted"],
              ["Unattempted question", "Zero marks"],
              ["Maximum marks", "720 (180 questions at 4 marks each)"],
              ["Sections", "Five time-bound sections, A to E, of 36 questions each, 42 minutes per section"],
            ]}
          />
          <p>
            <strong>NEET PG total marks: 720</strong> (180 questions at 4 marks each). This total is worked out from the bulletin&apos;s
            question count and marking scheme; the bulletin states the marking scheme but does not print the total.
          </p>

          <h2 id="timed-sections">How the timed sections work</h2>
          <ul>
            <li>The paper is split into five sections, A to E. Each has 36 questions and 42 minutes.</li>
            <li>You cannot move to the next section until the time for the current section is over.</li>
            <li>Once a section&apos;s time ends, you cannot review or change your answers in it.</li>
            <li>The next section starts on its own when the previous one ends.</li>
            <li>You can mark any question, attempted or not, for review and come back to it, but only within the same section. A question marked for review is still marked as answered or not.</li>
            <li>The bulletin notes that the actual number of timed sections may vary with the total number of questions and practical arrangements.</li>
          </ul>

          <h2 id="tie-breaker">How ties are broken</h2>
          <p>If two or more candidates score the same, the bulletin applies these in order, with fewer wrong answers ranking higher each time:</p>
          <ol>
            <li>Fewer wrong answers across the whole paper.</li>
            <li>Fewer wrong answers in Section A, then Section B, then C, then D, then E.</li>
            <li>After that, the bulletin goes on to marks in the MBBS professional examinations. Read that clause in the bulletin before relying on it.</li>
          </ol>

          <h2 id="syllabus">Syllabus</h2>
          <p>
            The bulletin defines the syllabus in one line: the syllabus for the exam comprises the subjects and knowledge areas in the
            MBBS curriculum issued by the National Medical Commission (and the Medical Council of India before it). There is no separate
            topic list in the bulletin, and it does not give subject-wise weightage. This page therefore does not publish one.
          </p>
          <p>
            The practical reading: any topic in the NMC competency-based MBBS curriculum can be asked. GalenAI lessons are mapped to NMC
            competency codes so you can see which part of the curriculum a topic covers.
          </p>
          <h3>Start with the basic subjects on GalenAI</h3>
          <ul>
            {SUBJECTS.map(([n, href]) => (
              <li key={n}>
                <Link href={href}>{n} lessons</Link>
              </li>
            ))}
          </ul>
          <p>
            Want to test yourself? <Link href="/exams/neet-pg-mcq-practice">Try the practice questions</Link>, check how scores translate in the{" "}
            <Link href="/exams/neet-pg-result-and-counselling">NEET PG percentile and counselling guide</Link>, explore the{" "}
            <Link href="/features/question-bank">competency-tagged question bank</Link>, see{" "}
            <Link href="/for/neet-pg">GalenAI for NEET PG</Link>, or{" "}
            <AppLink intent="download" source="exam_neet_pg_exam_pattern_and_syllabus_inline">get the app</AppLink>.
          </p>
      </ExamBody>
    </div>
  );
}
