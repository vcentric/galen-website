import CtaLink from "@/app/components/v2/CtaLink";
import Link from "next/link";
import TrackedLink from "@/app/components/v2/TrackedLink";
import { notFound } from "next/navigation";
import { getAllLessons, getLesson, subjectName, SUBJECT_GUIDES } from "@/lib/learn";
import { buildMetadata, breadcrumbLd, faqLd, learningResourceLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import { Breadcrumbs } from "@/app/components/v2/ui";
import LessonEnhancer from "@/app/components/v2/LessonEnhancer";
import LessonCard from "@/app/components/v2/LessonCard";
import PrintButton from "@/app/components/v2/PrintButton";
import StickyMobileCta from "@/app/components/v2/StickyMobileCta";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ subject: l.subject, topic: l.topic }));
}

type Params = { params: Promise<{ subject: string; topic: string }> };

export async function generateMetadata({ params }: Params) {
  const { subject, topic } = await params;
  const lesson = getLesson(subject, topic);
  if (!lesson) return {};
  const m = lesson.meta;
  // Long titles keep their full wording without the brand suffix (matching blog/[slug]), capped at 60 chars.
  const rawBase = (m.metaTitle || m.title).replace(/\s*\|\s*GalenAI\s*$/, "").trim();
  const base =
    rawBase.length > 60
      ? rawBase.slice(0, 60).replace(/\s+\S*$/, "").replace(/[,:;&-]+$/, "").trim()
      : rawBase;
  const md = buildMetadata({
    title: base,
    description: m.metaDescription,
    path: m.path,
    type: "article",
    noindex: !m.isPublished,
    image: firstImage(lesson.html) ?? "/og/learn.png",
  });
  return base.length > 50
    ? {
        ...md,
        title: { absolute: base },
        openGraph: { ...md.openGraph, title: base },
        twitter: { ...md.twitter, title: base },
      }
    : md;
}

/** First figure in the lesson, used for the social preview and the structured data. */
const firstImage = (html: string) => html.match(/src="(\/learn-images\/[^"]+)"/)?.[1];

const fmtDate = (d: string) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

export default async function LessonPage({ params }: Params) {
  const { subject, topic } = await params;
  const lesson = getLesson(subject, topic);
  if (!lesson) notFound();
  const m = lesson.meta;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: subjectName(subject), path: `/learn/${subject}` },
    { name: m.title, path: m.path },
  ];
  const minutes = Math.max(1, Math.round(lesson.words / 200));
  // Other lessons in the same subject: the ones next to this one in the list, so every lesson is linked from several others.
  const siblings = getAllLessons().filter((l) => l.subject === subject && l.isPublished);
  const at = siblings.findIndex((l) => l.topic === topic);
  const related = siblings.length > 1 ? Array.from({ length: Math.min(6, siblings.length - 1) }, (_, i) => siblings[(at + 1 + i) % siblings.length]) : [];
  const jumpTargets = [
    { id: "practice-mcqs", label: "MCQs" },
    { id: "viva-questions", label: "Viva" },
    { id: "flashcards", label: "Flashcards" },
  ].filter((j) => lesson.toc.some((t) => t.id === j.id));

  return (
    <div className="v2 lesson exam lesson-page">
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd
        data={learningResourceLd({
          name: m.title,
          description: m.metaDescription,
          path: m.path,
          subject: subjectName(subject),
          competencyCodes: m.cbmeCodes,
          reviewedBy: m.reviewedBy || undefined,
          dateModified: m.reviewedOn || m.publishDate || undefined,
          datePublished: m.publishDate || undefined,
          image: firstImage(lesson.html),
          minutes,
          keywords: [m.primaryKeyword, ...m.cbmeCodes.map((c) => `NMC ${c}`)].filter(Boolean),
        })}
      />
      {lesson.vivas.length > 0 && <JsonLd data={faqLd(lesson.vivas)} />}

      <header className="wrap exam-head">
        <Breadcrumbs trail={trail} />
        {!m.isPublished && (
          <p className="exam-status !mt-0 mb-6" role="note">
            <b>Draft preview.</b> Generated from verified sources and waiting for faculty review. Not
            indexed by search engines.
          </p>
        )}
        <p className="kick">
          {subjectName(subject)}
          {m.phase ? ` · ${m.phase}` : ""}
        </p>
        <h1 className="h1 mt-5 max-w-[18ch]">{m.title}</h1>
        {m.subtitle && <p className="lead mt-6">{m.subtitle}</p>}
        <dl className="lesson-meta">
          {m.cbmeCodes.length > 0 && (
            <div>
              <dt>NMC competency</dt>
              <dd title={m.competencyText || "NMC CBME competency"}>{m.cbmeCodes.join(", ")}</dd>
            </div>
          )}
          {m.region && (
            <div>
              <dt>Region</dt>
              <dd>{m.region}</dd>
            </div>
          )}
          <div>
            <dt>Reading time</dt>
            <dd>{minutes} min</dd>
          </div>
          <div>
            <dt>Comes with</dt>
            <dd>6 MCQs · viva · flashcards</dd>
          </div>
        </dl>
        {jumpTargets.length > 0 && (
          <nav className="mt-5 flex flex-wrap items-center gap-2 lg:hidden no-print" aria-label="Jump to practice">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider opacity-70">Jump to:</span>
            {jumpTargets.map((j) => (
              <a
                key={j.id}
                href={`#${j.id}`}
                className="inline-flex min-h-9 items-center rounded-full border border-[rgba(46,46,46,0.22)] bg-white px-3.5 py-1.5 text-sm font-bold text-[#2e2e2e] transition-colors hover:border-[#eb602d] hover:text-[#c94d20]"
              >
                {j.label}
              </a>
            ))}
          </nav>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="lesson-byline">
            {m.authorName}
            {m.publishDate ? ` · ${fmtDate(m.publishDate)}` : ""}
            {m.reviewedBy ? ` · Reviewed by ${m.reviewedBy}` : !m.isPublished ? " · Faculty review pending" : ""}
          </p>
          <PrintButton contentType="lesson" contentId={`${subject}/${topic}`} label="Save revision PDF" />
        </div>
      </header>

      <div className="exam-band">
      <div className="wrap lesson-grid lesson-read">
        {lesson.toc.length > 0 && (
          <details className="exam-fold lg:hidden no-print mb-6">
            <summary>On this page</summary>
            <ol className="legal-toc">
              {lesson.toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.text}</a>
                </li>
              ))}
            </ol>
          </details>
        )}
        <LessonEnhancer>
          <article className="lesson-body" dangerouslySetInnerHTML={{ __html: lesson.html }} />
        </LessonEnhancer>
        <div className="lesson-appcard tone-dark mt-10 lg:hidden no-print">
          <p className="h3">
            Stuck on a step? <span className="acc">Ask the tutor.</span>
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--body)" }}>
            GalenAI explains {m.title.toLowerCase()} step by step, then tests you on it.
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            {m.appPracticeUrl ? (
              <TrackedLink href={m.appPracticeUrl} source={`learn_${subject}_${topic}_mobile`} label={`Practise ${m.cbmeCodes[0] ?? "this topic"}`} className="btn btn-primary w-full">
                Practise {m.cbmeCodes[0] ?? "this topic"}
              </TrackedLink>
            ) : (
              <CtaLink intent="download" source={`learn_${subject}_${topic}_mobile`} label="Get the app" className="w-full" />
            )}
            <CtaLink intent="try-web" source={`learn_${subject}_${topic}_mobile`} variant="ghost" label="Try it on web" className="w-full" />
          </div>
        </div>

        <aside className="lesson-side">
          <div className="lesson-side-inner">
            {lesson.toc.length > 0 && (
              <nav aria-label="On this page">
                <p className="exam-nav-h">On this page</p>
                <ol className="legal-toc">
                  {lesson.toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="lesson-appcard tone-dark">
              <p className="h3">
                Stuck on a step? <span className="acc">Ask the tutor.</span>
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--body)" }}>
                GalenAI explains {m.title.toLowerCase()} step by step, then tests you on it.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                {m.appPracticeUrl ? (
                  <TrackedLink href={m.appPracticeUrl} source={`learn_${subject}_${topic}_sidebar`} label={`Practise ${m.cbmeCodes[0] ?? "this topic"}`} className="btn btn-primary w-full">
                    Practise {m.cbmeCodes[0] ?? "this topic"}
                  </TrackedLink>
                ) : (
                  <CtaLink intent="download" source={`learn_${subject}_${topic}_sidebar`} label="Get the app" className="w-full" />
                )}
                <CtaLink intent="try-web" source={`learn_${subject}_${topic}_sidebar`} variant="ghost" label="Try it on web" className="w-full" />
              </div>
            </div>
          </div>
        </aside>
      </div>
      </div>

      {related.length > 0 && (
        <section className="wrap pt-14 pb-16" aria-labelledby="more-lessons">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 id="more-lessons" className="h2 !text-[clamp(1.5rem,3vw,2.1rem)]">
              More {subjectName(subject).toLowerCase()} <span className="acc">lessons.</span>
            </h2>
            <Link className="font-bold text-[#c94d20] hover:underline" href={`/learn/${subject}`}>
              All {subjectName(subject).toLowerCase()} →
            </Link>
          </div>
          <div className="lesson-cards">
            {related.map((l) => (
              <LessonCard key={l.path} lesson={l} />
            ))}
          </div>
          <p className="mt-8 font-semibold leading-relaxed" style={{ color: "var(--body)" }}>
            Studying for{" "}
            <Link href="/for/mbbs-students" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              MBBS exams
            </Link>{" "}
            or{" "}
            <Link href="/for/neet-pg" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              NEET PG
            </Link>
            ?{" "}
            <Link href="/exams/neet-pg-mcq-practice" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              Practise free MCQs
            </Link>
            , read the{" "}
            <Link href="/exams/neet-pg" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              NEET PG guide
            </Link>
            , use the{" "}
            <Link href="/exams/neet-pg-result-and-counselling" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              NEET PG Percentile Calculator
            </Link>{" "}
            or{" "}
            <Link href="/exams/fmge-syllabus-and-pattern" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              FMGE syllabus and pattern
            </Link>
            , or explore the{" "}
            <Link href="/features/ai-tutor" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              AI tutor
            </Link>
            ,{" "}
            <Link href="/features/question-bank" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              question bank
            </Link>
            , and{" "}
            <Link href="/features/flashcards" className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
              spaced-repetition flashcards
            </Link>
            .
          </p>
          {(SUBJECT_GUIDES[subject]?.length ?? 0) > 0 && (
            <p className="mt-4 font-semibold leading-relaxed" style={{ color: "var(--body)" }}>
              Related {subjectName(subject).toLowerCase()} guides:{" "}
              {SUBJECT_GUIDES[subject].map((g, i) => (
                <span key={g.href}>
                  {i > 0 && ", "}
                  <Link href={g.href} className="text-[#2e2e2e] underline decoration-[#eb602d] decoration-2 underline-offset-4">
                    {g.label}
                  </Link>
                </span>
              ))}
              .
            </p>
          )}
        </section>
      )}

      {m.sources.length > 0 && (
        <section className="wrap pb-20">
          <div className="lesson-sources">
            <p className="lesson-toc-h">Sources</p>
            <ul>
              {m.sources.map((s) => (
                <li key={s}>{s.replace(/\s*\(retrieved from the GalenAI library[^)]*\)?/i, "")}</li>
              ))}
              <li>Image credits are given under each figure. All images are openly licensed.</li>
            </ul>
          </div>
        </section>
      )}
      <StickyMobileCta intent="download" source={`learn_${subject}_${topic}`} label="Ask a doubt in the app" />
    </div>
  );
}
