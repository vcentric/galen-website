import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllLessons, getAllMcqs, subjectName, SUBJECTS, SUBJECT_GUIDES } from "@/lib/learn";
import { buildMetadata, breadcrumbLd, faqLd, itemListLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { Breadcrumbs, FaqBlock } from "@/app/components/v2/ui";
import CtaLink from "@/app/components/v2/CtaLink";
import LessonCard from "@/app/components/v2/LessonCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...new Set(getAllLessons().map((l) => l.subject))].map((subject) => ({ subject }));
}

type Params = { params: Promise<{ subject: string }> };

export async function generateMetadata({ params }: Params) {
  const { subject } = await params;
  const lessons = getAllLessons().filter((l) => l.subject === subject);
  const subjectMcqs = getAllMcqs(true).filter((q) => q.subject === subject);
  const name = subjectName(subject);
  return buildMetadata({
    title: `${name} for MBBS: ${lessons.length} Lessons, MCQs & Viva`,
    description: `Study ${lessons.length} free ${name.toLowerCase()} lessons for MBBS, mapped to NMC CBME competencies, with ${subjectMcqs.length} practice MCQs, viva questions, diagrams, and flashcards on GalenAI.`,
    path: `/learn/${subject}`,
    noindex: !lessons.some((l) => l.isPublished) || lessons.length < 5,
    image: "/og/learn.png",
  });
}

function buildSubjectFaqs(subject: string, lessonCount: number, mcqCount: number) {
  const name = subjectName(subject);
  const lower = name.toLowerCase();
  const blurb = (SUBJECTS[subject]?.blurb ?? `${name} topics for MBBS.`).replace(/\.$/, "").toLowerCase();
  return [
    {
      q: `What topics and NMC competencies does the ${name} hub cover?`,
      a: `The ${name} hub includes ${lessonCount} free MBBS lessons covering ${blurb}. Every lesson maps directly to its NMC CBME competency codes and pairs concise explanations with diagrams where available.`,
    },
    {
      q: `How do the ${mcqCount} free ${name} MCQs and viva questions work?`,
      a: `Across the ${lessonCount} ${lower} lessons, you get ${mcqCount} practice MCQs with step-by-step explanations, plus viva questions and flashcards inside every lesson. You can also practise mixed sets on our free NEET PG MCQ practice page.`,
    },
    {
      q: `How can I use the AI tutor and flashcards for ${name}?`,
      a: `Open any ${lower} lesson to review high-yield concepts and viva prompts, or continue in the GalenAI app to ask follow-up doubts with the AI tutor, drill competency-tagged questions in the question bank, and revise with spaced flashcards.`,
    },
  ];
}

export default async function SubjectHub({ params }: Params) {
  const { subject } = await params;
  const lessons = getAllLessons().filter((l) => l.subject === subject);
  if (!lessons.length) notFound();
  const name = subjectName(subject);
  const subjectMcqs = getAllMcqs(true).filter((q) => q.subject === subject);
  const mcqCountByPath = new Map<string, number>();
  for (const q of subjectMcqs) {
    mcqCountByPath.set(q.lessonPath, (mcqCountByPath.get(q.lessonPath) ?? 0) + 1);
  }
  const cbmeRows = lessons
    .filter((l) => l.isPublished && l.cbmeCodes.length > 0)
    .slice()
    .sort((a, b) => (a.cbmeCodes[0] ?? "").localeCompare(b.cbmeCodes[0] ?? "", undefined, { numeric: true }));
  const guides = SUBJECT_GUIDES[subject] ?? [];
  const faqs = buildSubjectFaqs(subject, lessons.length, subjectMcqs.length);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name, path: `/learn/${subject}` },
  ];
  return (
    <div className="v2 lesson">
      <JsonLd
        data={[
          breadcrumbLd(trail),
          itemListLd(`${name} lessons for MBBS`, lessons.map((l) => ({ name: l.title, path: l.path }))),
          faqLd(faqs),
        ]}
      />
      <header className="wrap pt-24 pb-10 md:pt-28">
        <Breadcrumbs trail={trail} />
        <p className="kick">Learn</p>
        <h1 className="h1 mt-5">
          {name} <span className="acc">lessons.</span>
        </h1>
        <p className="lead mt-6">
          {SUBJECTS[subject]?.blurb} {lessons.length} free lessons for MBBS students and {subjectMcqs.length} practice MCQs, each mapped to its NMC
          competency, with viva questions and flashcards.
        </p>
      </header>
      <section className="wrap pb-24">
        <div className="lesson-cards">
          {lessons.map((l) => (
            <LessonCard key={l.path} lesson={l} />
          ))}
        </div>

        {cbmeRows.length > 0 && (
          <section className="mt-14" aria-labelledby="cbme-code-index">
            <h2 id="cbme-code-index" className="h2 !text-[clamp(1.5rem,3vw,2.1rem)] mb-3">
              NMC CBME competency code <span className="acc">index.</span>
            </h2>
            <p className="mb-5 text-[0.95rem] leading-relaxed" style={{ color: "var(--body)" }}>
              Published {name} lessons mapped to their verbatim NMC CBME competency codes, unit or region, phase, and practice MCQ count.
            </p>
            <div className="ltable" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">CBME Code(s)</th>
                    <th scope="col">Lesson</th>
                    <th scope="col">Unit / Region</th>
                    <th scope="col">Phase</th>
                    <th scope="col">MCQs</th>
                  </tr>
                </thead>
                <tbody>
                  {cbmeRows.map((l) => (
                    <tr key={l.path}>
                      <td>
                        <code className="font-mono text-[0.875rem] font-semibold text-[#2e2e2e] whitespace-nowrap">
                          {l.cbmeCodes.join(", ")}
                        </code>
                      </td>
                      <td>
                        <Link
                          href={l.path}
                          className="font-semibold text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4 hover:text-[#c94d20]"
                        >
                          {l.title}
                        </Link>
                      </td>
                      <td>{l.region || "-"}</td>
                      <td className="whitespace-nowrap">{l.phase || "-"}</td>
                      <td className="whitespace-nowrap">{mcqCountByPath.get(l.path) ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div className="lesson-appcard tone-dark mt-12">
          <p className="h3">
            Practise {name} MCQs &amp; viva prep <span className="acc">on GalenAI.</span>
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--body)" }}>
            Pair these {lessons.length} {name.toLowerCase()} lessons and {subjectMcqs.length} practice MCQs with{" "}
            <Link href="/exams/neet-pg-mcq-practice" className="text-white underline decoration-[#eb602d] decoration-2 underline-offset-4">
              free NEET PG MCQ practice
            </Link>
            ,{" "}
            <Link href="/for/mbbs-students" className="text-white underline decoration-[#eb602d] decoration-2 underline-offset-4">
              GalenAI for MBBS students
            </Link>
            , the{" "}
            <Link href="/features/question-bank" className="text-white underline decoration-[#eb602d] decoration-2 underline-offset-4">
              question bank
            </Link>
            , and the{" "}
            <Link href="/features/ai-tutor" className="text-white underline decoration-[#eb602d] decoration-2 underline-offset-4">
              AI tutor
            </Link>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CtaLink intent="download" source={`learn_${subject}`} />
            <CtaLink intent="try-web" source={`learn_${subject}`} variant="ghost" label="Try it on web" />
          </div>
        </div>

        {guides.length > 0 && (
          <section className="mt-12" aria-labelledby="subject-guides">
            <h2 id="subject-guides" className="h2 !text-[clamp(1.5rem,3vw,2.1rem)] mb-4">
              {name} <span className="acc">study guides.</span>
            </h2>
            <ul className="space-y-2.5 text-[0.98rem]">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="font-semibold text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4 hover:text-[#c94d20]">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-14" aria-labelledby="subject-faqs">
          <h2 id="subject-faqs" className="h2 !text-[clamp(1.5rem,3vw,2.1rem)] mb-4">
            Common <span className="acc">questions.</span>
          </h2>
          <FaqBlock faqs={faqs} />
        </section>
      </section>
    </div>
  );
}
