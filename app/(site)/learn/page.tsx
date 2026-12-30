import Link from "next/link";
import { getAllLessons, getAllMcqs, subjectName, SUBJECTS } from "@/lib/learn";
import { buildMetadata, breadcrumbLd, faqLd, itemListLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { Breadcrumbs, FaqBlock } from "@/app/components/v2/ui";
import LessonIndex from "@/app/components/v2/LessonIndex";

const lessons = getAllLessons();
const publishedLessons = lessons.filter((l) => l.isPublished);
const totalMcqs = getAllMcqs(true).length;

const FAQS = [
  {
    q: "What subjects and how many lessons are included on GalenAI Learn?",
    a: `GalenAI Learn currently includes ${publishedLessons.length} published MBBS notes and lessons across 6 core subjects: Anatomy, Physiology, Biochemistry, Pathology, Microbiology, and Pharmacology. Each lesson focuses on one syllabus topic with diagrams where available, viva questions, and flashcards.`,
  },
  {
    q: "Are the lessons mapped to NMC CBME competencies and do they include MCQs?",
    a: `Yes. Every lesson maps directly to its NMC CBME competency codes and includes ${totalMcqs} total practice MCQs across the ${publishedLessons.length} published lessons, each with an explanation. Lessons are reviewed by medical faculty before publishing.`,
  },
  {
    q: "Is GalenAI free to use for MBBS and NEET PG preparation?",
    a: `All ${publishedLessons.length} lessons, viva questions, and ${totalMcqs} practice MCQs on the website are free to read and practise. Full access to the GalenAI mobile and web app, including the AI tutor, question bank, and flashcards, is currently free for a limited time.`,
  },
];

export const metadata = buildMetadata({
  title: "Learn: Free MBBS Notes & Lessons Mapped to NMC CBME",
  description:
    "Free MBBS notes and lessons for Anatomy, Physiology, Biochemistry, Pathology, Microbiology, and Pharmacology, with NMC CBME codes, MCQs, viva, and flashcards.",
  path: "/learn",
  noindex: !lessons.some((l) => l.isPublished),
  image: "/og/learn.png",
});

/** /learn hub: every subject that has lessons, with its lesson cards. */
export default function LearnHub() {
  const subjects = Object.keys(SUBJECTS).filter((s) => lessons.some((l) => l.subject === s));
  const trail = [
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
  ];
  return (
    <div className="v2 lesson">
      <JsonLd
        data={[
          breadcrumbLd(trail),
          itemListLd("Free MBBS notes and lessons", lessons.map((l) => ({ name: l.title, path: l.path }))),
          faqLd(FAQS),
        ]}
      />
      <header className="wrap pt-28 pb-10 md:pt-36">
        <Breadcrumbs trail={trail} />
        <p className="kick">Free MBBS notes &amp; lessons</p>
        <h1 className="h1 mt-5 max-w-[16ch]">
          Learn the topic, then <span className="acc">test yourself.</span>
        </h1>
        <p className="lead mt-6">
          {publishedLessons.length} free MBBS notes and lessons across Anatomy, Physiology, Biochemistry, Pathology, Microbiology, and
          Pharmacology, mapped to NMC CBME competencies with diagrams where available, {totalMcqs} practice MCQs, viva questions, and flashcards.
          {lessons.some((l) => l.reviewedBy) ? " Reviewed by faculty." : ""}
        </p>
        <p className="mt-4 text-sm font-semibold leading-relaxed" style={{ color: "var(--body)" }}>
          Built for{" "}
          <Link href="/for/mbbs-students" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
            MBBS students
          </Link>
          . Pair these lessons with our{" "}
          <Link href="/features/ai-tutor" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
            AI tutor
          </Link>
          ,{" "}
          <Link href="/features/question-bank" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
            question bank
          </Link>
          ,{" "}
          <Link href="/exams/neet-pg-mcq-practice" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
            free NEET PG MCQs
          </Link>
          , and the{" "}
          <Link href="/exams/neet-pg" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
            NEET PG guide
          </Link>
          .
        </p>
      </header>
      <LessonIndex
        subjects={subjects.map((s) => ({
          id: s,
          name: subjectName(s),
          blurb: SUBJECTS[s]?.blurb ?? "",
          lessons: lessons
            .filter((l) => l.subject === s)
            .map((l) => ({ path: l.path, title: l.title, subtitle: l.subtitle, code: l.cbmeCodes[0], draft: !l.isPublished })),
        }))}
      />
      <section className="wrap pb-24" aria-labelledby="learn-faqs">
        <h2 id="learn-faqs" className="h2 !text-[clamp(1.5rem,3vw,2.1rem)] mb-4">
          Common <span className="acc">questions.</span>
        </h2>
        <FaqBlock faqs={FAQS} />
      </section>
    </div>
  );
}
