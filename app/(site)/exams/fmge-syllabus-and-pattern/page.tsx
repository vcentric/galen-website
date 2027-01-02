import { AppLink } from "@/app/components/v2/CtaLink";
import Link from "next/link";
import { buildMetadata, breadcrumbLd, articleLd, faqLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { ExamBody, ExamHeader, FactTable, VerifiedBox } from "@/app/components/v2/ExamFacts";
import { EXAM_PAGES_LIVE } from "@/lib/exams";

const path = "/exams/fmge-syllabus-and-pattern";
const TITLE = "FMGE Syllabus, Subject Marks & Pattern (300 MCQs)";
const DESCRIPTION =
  "FMGE exam pattern, pass mark and the official subject-wise marks from the NBEMS bulletin: 300 MCQs in two parts, no negative marking, 150 out of 300 to pass.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path,
  noindex: !EXAM_PAGES_LIVE,
  image: "/og/exams.png",
});

const PRE: [string, number][] = [
  ["Anatomy", 17], ["Physiology", 17], ["Biochemistry", 17], ["Pathology", 13], ["Microbiology", 13], ["Pharmacology", 13], ["Forensic Medicine", 10],
];
const CLIN: [string, string, number][] = [
  ["Medicine and allied", "Medicine", 33], ["Medicine and allied", "Psychiatry", 5], ["Medicine and allied", "Dermatology and STD", 5], ["Medicine and allied", "Radiotherapy", 5],
  ["General Surgery and allied", "General Surgery", 32], ["General Surgery and allied", "Anaesthesiology", 5], ["General Surgery and allied", "Orthopaedics", 5], ["General Surgery and allied", "Radiodiagnosis", 5],
  ["Paediatrics", "Paediatrics", 15], ["Ophthalmology", "Ophthalmology", 15], ["Otorhinolaryngology", "Otorhinolaryngology", 15],
  ["Obstetrics and Gynaecology", "Obstetrics and Gynaecology", 30], ["Community Medicine", "Community Medicine", 30],
];

const FAQS = [
  {
    q: "How many questions and parts are in the FMGE exam?",
    a: "Per the NBEMS FMGE June 2026 bulletin, the paper has 300 multiple choice questions in English only, held on a single day in two parts of 150 questions and 150 minutes each, with a scheduled break between them.",
  },
  {
    q: "Is there negative marking in FMGE?",
    a: "No. There is no negative marking in FMGE.",
  },
  {
    q: "What is the pass mark for FMGE?",
    a: "You need at least 150 marks out of 300 to pass FMGE. Part-wise marks are not published; only the pass or fail result is shown.",
  },
  {
    q: "How are the 300 marks divided across FMGE subjects?",
    a: "The official NBEMS blueprint allocates 100 marks to pre-clinical and para-clinical subjects (Anatomy 17, Physiology 17, Biochemistry 17, Pathology 13, Microbiology 13, Pharmacology 13, Forensic Medicine 10) and 200 marks to clinical subjects.",
  },
  {
    q: "Is FMGE MCQ based?",
    a: "Yes. Per the NBEMS FMGE June 2026 bulletin, FMGE is a computer-based exam of 300 multiple choice questions (MCQs), each with 4 options in English only. It is held on a single day in two parts of 150 questions and 150 minutes each, with no negative marking.",
  },
  {
    q: "What is the difference between FMGE Part I and Part II?",
    a: "Both parts belong to the same single-day 300-MCQ paper, with 150 questions and 150 minutes in each part separated by a scheduled break (for the June 2026 session, Part I ran from 9:00 AM to 11:30 AM and Part II from 2:00 PM to 4:30 PM). Each part is split into timed sections that lock once time ends, so you cannot return to an earlier section. NBEMS does not publish part-wise marks; only the combined pass or fail result is shown, with at least 150 out of 300 required to pass.",
  },
  {
    q: "When is the last date to apply for the NMC Eligibility Certificate for FMGE?",
    a: "Under NMC Public Notice R.15015/(Gen.)(34)/2024-Regn (EMRB), the online Eligibility Certificate application window runs from 7 December 2026 (10:00 AM) to 6 January 2027 (6:00 PM) at application.nmc.org.in/register. Candidates who have already applied do not need to submit a repeat application. Check natboard.edu.in directly for the revised official FMGE January/February 2027 exam date and bulletin.",
  },
  {
    q: "Where can I practise free FMGE MCQs?",
    a: "You can start with GalenAI's free NEET PG and FMGE MCQ practice page, which covers NMC MBBS subjects shared with the FMGE syllabus, with an explanation for every answer. Dedicated FMGE modules coming soon.",
  },
];

export default function Page() {
  const trail = [
    { name: "Home", path: "/" },
    { name: "Exam guides", path: "/exams" },
    { name: "FMGE", path: "/for/fmge" },
    { name: "FMGE syllabus and pattern", path },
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
        kick="FMGE"
        title={<>FMGE syllabus, marks <span className="acc">and pattern.</span></>}
        lead="The FMGE bulletin publishes a subject-wise marks blueprint, so this page can show real numbers. Everything below is from the official NBEMS bulletin."
      >
        <p className="exam-status" role="note">
          <b>FMGE January/February 2027 status</b>
          <strong className="font-semibold">NMC Eligibility Certificate window:</strong> Under NMC Public Notice{" "}
          <code>R.15015/(Gen.)(34)/2024-Regn</code> (EMRB), online applications are open from{" "}
          <strong className="font-semibold">7 December 2026 (10:00 AM) to 6 January 2027 (6:00 PM)</strong> at{" "}
          <a href="https://application.nmc.org.in/register" rel="noopener noreferrer" className="underline">
            application.nmc.org.in/register
          </a>
          . Candidates who have already applied do not need to submit a repeat application.{" "}
          <strong className="font-semibold">Exam date and bulletin:</strong> The previously tentative 9 January 2027
          slot was deferred/rescheduled; verify the revised official FMGE January/February 2027 date and bulletin directly on{" "}
          <a href="https://natboard.edu.in/viewnbeexam?exam=fmge" rel="noopener noreferrer" className="underline">
            natboard.edu.in
          </a>
          .
        </p>
        <p className="mt-4 text-xs opacity-75">Updated 1 January 2027.</p>
      </ExamHeader>

      <ExamBody
        path={path}
        faqs={FAQS}
        source={
          <VerifiedBox
            source="FMGE June 2026 information bulletin, NBEMS"
            href="https://natboard.edu.in/viewnbeexam?exam=fmge"
            pages="section 5, Scheme of FMG Examination, bulletin pages 36 to 38; section 12, Syllabus and Exam Blue Print, page 98"
            verified="15 November 2026"
            note="This is the bulletin for the June 2026 session (exam on 28 June 2026). Timings and details can change between sessions, so read the bulletin for the session you are applying to."
          />
        }
      >
          <h2>Exam pattern at a glance</h2>
          <FactTable
            rows={[
              ["Papers", "One paper of 300 multiple choice questions, taken on a computer"],
              ["Options per question", "4, in English only"],
              ["Parts", "Two parts in a single day, 150 questions each, 150 minutes each, with a scheduled break between them"],
              ["Part I timing (June 2026 session)", "9:00 AM to 11:30 AM"],
              ["Part II timing (June 2026 session)", "2:00 PM to 4:30 PM"],
              ["Timed sections", "Each part is split into timed sections. The bulletin gives the example of three sections of 50 questions and 50 minutes. Once a section ends you cannot go back to it."],
              ["Negative marking", "None"],
              ["Pass mark", "At least 150 marks out of 300"],
              ["Part-wise marks", "Not published. Only the pass or fail result is shown."],
              ["Attempts", "No limit, but once you qualify you cannot take FMGE again"],
              ["Re-evaluation", "No re-totalling, re-evaluation or grace marks"],
            ]}
          />

          <h2>Subject-wise marks (official blueprint)</h2>
          <p>
            The syllabus is the NMC competency-based MBBS curriculum. The bulletin adds this blueprint, which shows how the 300 marks are
            shared between subjects.
          </p>
          <h3>Pre-clinical and para-clinical subjects: 100 marks</h3>
          <div className="ltable">
            <table>
              <thead><tr><th>Subject</th><th>Marks</th></tr></thead>
              <tbody>
                {PRE.map(([s, m]) => (<tr key={s}><td>{s}</td><td>{m}</td></tr>))}
                <tr><th scope="row">Total</th><td>100</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Clinical subjects: 200 marks</h3>
          <div className="ltable">
            <table>
              <thead><tr><th>Group</th><th>Subject</th><th>Marks</th></tr></thead>
              <tbody>
                {CLIN.map(([g, s, m]) => (<tr key={s}><td>{g}</td><td>{s}</td><td>{m}</td></tr>))}
                <tr><th scope="row" colSpan={2}>Total</th><td>200</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Where to start</h2>
          <p>
            Anatomy, physiology and biochemistry are worth 17 marks each, and pathology, microbiology and pharmacology are worth 13 marks each.
            Each of these six subjects has GalenAI lessons mapped to NMC competencies:
          </p>
          <ul>
            <li><Link href="/learn/anatomy">Anatomy lessons</Link></li>
            <li><Link href="/learn/physiology">Physiology lessons</Link></li>
            <li><Link href="/learn/biochemistry">Biochemistry lessons</Link></li>
            <li><Link href="/learn/pathology">Pathology lessons</Link></li>
            <li><Link href="/learn/microbiology">Microbiology lessons</Link></li>
            <li><Link href="/learn/pharmacology">Pharmacology lessons</Link></li>
          </ul>
          <p>
            See how <Link href="/for/fmge">GalenAI for FMGE</Link> fits your study plan, test yourself with the{" "}
            <Link href="/exams/neet-pg-mcq-practice">practice questions</Link> (dedicated FMGE modules coming soon), or{" "}
            <AppLink intent="download" source="exam_fmge_syllabus_and_pattern_inline">get the app</AppLink>.
          </p>
      </ExamBody>
    </div>
  );
}
