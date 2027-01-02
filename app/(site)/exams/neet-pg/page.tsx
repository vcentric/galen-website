import { AppLink } from "@/app/components/v2/CtaLink";
import Link from "next/link";
import { buildMetadata, breadcrumbLd, articleLd, faqLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { ExamBody, ExamHeader, FactTable, VerifiedBox, StatusBanner } from "@/app/components/v2/ExamFacts";
import { EXAM_PAGES_LIVE, NEET_PG_LAST_CHECKED } from "@/lib/exams";

const path = "/exams/neet-pg";
const TITLE = "NEET PG Guide: Pattern, Syllabus, Dates & Prep";
const DESCRIPTION =
  "Complete evergreen NEET PG guide: exam pattern, NMC syllabus, eligibility, cycle stages, counselling, and preparation roadmap based on NBEMS bulletins.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  noindex: !EXAM_PAGES_LIVE,
  image: "/og/exams.png",
});

const STEPS: [string, string, string][] = [
  ["1", "Understand the exam", "/exams/neet-pg-exam-pattern-and-syllabus"],
  ["2", "Check you are eligible and know how to apply", "/exams/neet-pg-eligibility-and-application"],
  ["3", "Build your preparation plan", "/exams/neet-pg-preparation-guide"],
  ["4", "Practise questions and learn from the explanations", "/exams/neet-pg-mcq-practice"],
  ["5", "Know what happens on test day", "/exams/neet-pg-test-day-guide"],
  ["6", "Understand result, percentile and counselling", "/exams/neet-pg-result-and-counselling"],
];

const FAQS = [
  {
    q: "When will the NEET PG 2027 exam date be announced?",
    a: `NBEMS publishes official exam dates and information bulletins on natboard.edu.in. As of ${NEET_PG_LAST_CHECKED}, NBEMS has not announced the NEET PG 2027 exam date or bulletin release date. For reference, the 2026 exam was held on 30 August with applications in July; avoid planning around unofficial dates.`,
  },
  {
    q: "Will there be NEET PG in 2027?",
    a: `As of ${NEET_PG_LAST_CHECKED}, NBEMS has not published the NEET PG 2027 notification or information bulletin on natboard.edu.in. Wait for official announcements directly from NBEMS on natboard.edu.in for confirmation and schedule details.`,
  },
  {
    q: "What courses does NEET PG cover?",
    a: "According to the 2026 NBEMS bulletin, NEET PG is the single eligibility-cum-ranking exam for MD, MS and PG Diploma seats, Post MBBS DNB, direct 6-year DrNB and NBEMS Post MBBS Diploma courses.",
  },
  {
    q: "Is the NEET PG syllabus the same as MBBS?",
    a: "Yes. Per the 2026 NBEMS bulletin, the NEET PG syllabus comprises the subjects and knowledge areas in the MBBS curriculum issued by the National Medical Commission (NMC), and the Medical Council of India before it, with no separate topic list.",
  },
  {
    q: "Who conducts the NEET PG exam and counselling?",
    a: "The National Board of Examinations in Medical Sciences (NBEMS) conducts the exam and declares the result. Counselling and seat allotment are run separately by the Medical Counselling Committee (MCC) and state counselling authorities.",
  },
  {
    q: "How many questions and marks are in NEET PG?",
    a: "Per the 2026 bulletin, the computer-based exam has 180 multiple choice questions across five timed sections of 36 questions and 42 minutes each (3 hours 30 minutes total), with +4 marks for a right answer and -1 for a wrong answer.",
  },
];

export default function Page() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Exam guides", path: "/exams" },
    { name: "NEET PG guide", path },
  ];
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
        kick="NEET PG guide"
        title={<>NEET PG, <span className="acc">start to finish.</span></>}
        lead="One exam decides most MD, MS and PG Diploma seats in India. This guide covers what it is, how a cycle runs, and how to start preparing, with every exam fact taken from the official NBEMS bulletin."
      >
        <StatusBanner checked={NEET_PG_LAST_CHECKED} />
        <p className="mt-2 text-xs opacity-75">
          Guide and FAQs updated 1 January 2027. Tracking 2027 dates? See the{" "}
          <Link href="/blog/neet-pg-2027-exam-date-pattern-and-preparation-timeline" className="underline">
            NEET PG 2027 exam date &amp; NBEMS calendar tracker
          </Link>{" "}
          or jump straight to{" "}
          <Link href="/exams/neet-pg-mcq-practice" className="underline">
            free MCQ practice
          </Link>
          .
        </p>
      </ExamHeader>

      <ExamBody
        path={path}
        faqs={FAQS}
        source={
          <VerifiedBox
            source="NEET PG 2026 information bulletin, NBEMS"
            href="https://natboard.edu.in/viewnbeexam?exam=neetpg"
            pages="Important Dates, page 2; Introduction, pages 5 to 8"
            verified={NEET_PG_LAST_CHECKED}
            note="This is the bulletin for the 30 August 2026 exam. When NBEMS publishes the 2027 bulletin, these dates and numbers will change."
          />
        }
      >
          <nav aria-label="On this page" className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[var(--hair)] pb-4 text-sm font-semibold">
            <span className="text-[var(--muted)]">On this page:</span>
            <a href="#what-is-neet-pg">What NEET PG is</a>
            <a href="#cycle-dates">Cycle dates</a>
            <a href="#step-by-step">Step-by-step path</a>
            <a href="#how-galenai-helps">How GalenAI helps</a>
            <a href="#exam-faqs">FAQs</a>
          </nav>

          <h2 id="what-is-neet-pg">What NEET PG is</h2>
          <p>
            NEET PG is the National Eligibility cum Entrance Test for postgraduate medical courses. According to the 2026 bulletin it is a single
            eligibility-cum-ranking exam for MD, MS and PG Diploma seats, Post MBBS DNB, direct 6-year DrNB and NBEMS Post MBBS Diploma courses.
            The exam is conducted by the National Board of Examinations in Medical Sciences (NBEMS).
          </p>
          <p>
            NBEMS only conducts the exam and declares the result. It has no role in counselling or seat allotment, which are run by the Medical
            Counselling Committee (MCC) and by state authorities. See our{" "}
            <Link href="/exams/neet-pg-result-and-counselling">result, percentile calculator and counselling guide</Link> for how scores and
            allotment work.
          </p>

          <h2 id="cycle-dates">A cycle at a glance (2026 dates as the example)</h2>
          <FactTable
            rows={[
              ["Application window", "1 July 2026 (5:00 PM) to 21 July 2026 (11:55 PM)"],
              ["Edit window", "25 to 28 July 2026"],
              ["Test city shown", "11 August 2026"],
              ["Admit card", "27 August 2026"],
              ["Exam", "30 August 2026, one shift, computer-based"],
              ["Result", "By 30 September 2026"],
              ["Internship completion cut-off", "30 September 2026"],
            ]}
          />
          <p>
            These are the 2026 dates. NBEMS has not published 2027 dates as of {NEET_PG_LAST_CHECKED}. If the 2027 cycle follows a similar order,
            you would apply first, then edit, get a test city, get an admit card, sit the exam and wait for the result. Do not plan around a date
            until NBEMS publishes it. For the latest cycle watch and study schedule, read our{" "}
            <Link href="/blog/neet-pg-2027-exam-date-pattern-and-preparation-timeline">
              NEET PG 2027 exam date, pattern, and preparation timeline
            </Link>
            .
          </p>

          <h2 id="step-by-step">Your path, step by step</h2>
          <ol>
            {STEPS.map(([, label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ol>

          <h2 id="how-galenai-helps">Where GalenAI helps</h2>
          <ul>
            <li><Link href="/for/neet-pg">GalenAI for NEET PG</Link>: how the app organises your preparation around NMC competencies.</li>
            <li><Link href="/blog/neet-pg-2027-exam-date-pattern-and-preparation-timeline">NEET PG 2027 exam date, pattern, and preparation timeline</Link>: cycle watch and phased preparation milestones.</li>
            <li><Link href="/learn">Lessons</Link> mapped to NMC competencies, each with MCQs, viva questions and flashcards.</li>
            <li><Link href="/exams/neet-pg-mcq-practice">Free practice questions</Link> with an explanation for every answer.</li>
            <li><Link href="/features/question-bank">Competency-tagged question bank</Link> and the <Link href="/features/ai-tutor">AI tutor</Link> inside <AppLink intent="download" source="exam_neet_pg_inline">the GalenAI app</AppLink>.</li>
          </ul>
      </ExamBody>
    </div>
  );
}
