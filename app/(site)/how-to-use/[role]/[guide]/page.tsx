import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { howToRoles, howToRoleKeys, HOW_TO_LIVE } from "@/content/site";
import type { HowToRole } from "@/content/site/howto";
import { faqsFromHtml, guideSection } from "@/content/howto";
import { buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import JsonLd from "@/app/components/v2/JsonLd";
import CtaLink from "@/app/components/v2/CtaLink";
import HowToShell from "@/app/components/v2/HowToShell";

type Props = { params: Promise<{ role: string; guide: string }> };

const find = (role: string, guide: string) => {
  const r = howToRoles[role as HowToRole];
  const idx = r?.guides.findIndex((g) => g.slug === guide) ?? -1;
  return r && idx >= 0 ? { r, idx, g: r.guides[idx] } : null;
};

export const dynamicParams = false;
export const generateStaticParams = () =>
  howToRoleKeys.flatMap((role) => howToRoles[role].guides.map((g) => ({ role, guide: g.slug })));

const ROLE_SINGULAR: Record<string, string> = {
  Students: "Student",
  Administration: "Admin",
  Faculty: "Faculty",
};

const GUIDE_PRODUCT_LINK: Record<string, { label: string; href: string }> = {
  "ai-tutor": { label: "Explore AI Tutor", href: "/features/ai-tutor" },
  "tutor-modes": { label: "Explore Tutor Modes", href: "/features/tutor-modes" },
  "profiles-notes-sources": { label: "Explore Tutor Modes", href: "/features/tutor-modes" },
  "guided-lessons": { label: "Explore Guided Lessons", href: "/features/guided-lessons" },
  "faculty-lessons": { label: "Explore Guided Lessons", href: "/features/guided-lessons" },
  "question-bank": { label: "Explore Question Bank", href: "/features/question-bank" },
  flashcards: { label: "Explore Flashcards", href: "/features/flashcards" },
  "clinical-cases": { label: "Explore Clinical Cases", href: "/features/clinical-cases" },
  dashboard: { label: "Explore Dashboard", href: "/features/dashboard" },
  "voice-viva": { label: "Explore Voice Viva (Coming soon)", href: "/features/voice-viva" },
  "lesson-planning": { label: "Explore AI Lesson Plan Generator", href: "/features/ai-lesson-plan-generator" },
  "ai-workspace": { label: "Explore AI Workspace for Faculty", href: "/institutions/faculty" },
  "content-bank": { label: "Explore AI Workspace for Faculty", href: "/institutions/faculty" },
  assessments: { label: "Explore AI Quiz Generator", href: "/features/ai-quiz-generator" },
  "cohort-analytics": { label: "Explore CBME Analytics", href: "/institutions/administration" },
  "cbme-analytics": { label: "Explore CBME Analytics", href: "/institutions/administration" },
  "cbme-timetable": { label: "Explore CBME Administration", href: "/institutions/administration" },
  roles: { label: "Explore CBME Administration", href: "/institutions/administration" },
};

const ROLE_FALLBACK_LINK: Record<HowToRole, { label: string; href: string }> = {
  students: { label: "Explore all student features", href: "/features" },
  faculty: { label: "Explore GalenAI for faculty", href: "/institutions/faculty" },
  administration: { label: "Explore GalenAI for administration", href: "/institutions/administration" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { role, guide } = await params;
  const hit = find(role, guide);
  if (!hit) return {};
  const roleLabel = ROLE_SINGULAR[hit.r.label] ?? hit.r.label;
  return buildMetadata({
    title: `${hit.g.title}: GalenAI ${roleLabel} Guide`,
    description: `${hit.g.description} A step-by-step GalenAI guide for ${hit.r.label.toLowerCase()}, with screenshots of every screen.`.slice(0, 160),
    path: `/how-to-use/${role}/${guide}`,
    noindex: !HOW_TO_LIVE,
    image: "/og/how-to-use.png",
  });
}

/** One guide, ported verbatim from the approved How to Use page (scripts/build-howto.py). */
export default async function HowToGuidePage({ params }: Props) {
  const { role, guide } = await params;
  const hit = find(role, guide);
  const section = guideSection(role as HowToRole, guide);
  if (!hit || !section) notFound();
  const { r, idx, g } = hit;
  const prev = r.guides[idx - 1];
  const next = r.guides[idx + 1];
  const trail = [
    { name: "Home", path: "/" },
    { name: "How to use", path: "/how-to-use" },
    { name: r.label, path: `/how-to-use/${role}` },
    { name: g.title, path: `/how-to-use/${role}/${guide}` },
  ];
  const faqs = faqsFromHtml(section.html);
  const ld: object[] = [breadcrumbLd(trail)];
  if (faqs.length) ld.push(faqLd(faqs));

  return (
    <HowToShell
      role={role as HowToRole}
      current={guide}
      toc={section.toc}
      trail={trail}
      footer={
        <div className="mt-14">
          <nav className="exam-pager !max-w-none" aria-label="More guides">
            <Link className="exam-pager-a" href={prev ? `/how-to-use/${role}/${prev.slug}` : `/how-to-use/${role}`}>
              <span>
                <span aria-hidden>←</span> Previous
              </span>
              <b>{prev ? prev.title : "Start here"}</b>
            </Link>
            {next ? (
              <Link className="exam-pager-a exam-pager-next" href={`/how-to-use/${role}/${next.slug}`}>
                <span>
                  Next <span aria-hidden>→</span>
                </span>
                <b>{next.title}</b>
              </Link>
            ) : (
              <span />
            )}
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CtaLink
              intent={role === "students" ? "try-web" : "faculty-live"}
              source={`howto_${role}_${guide}_open`}
              label={role === "students" ? "Open GalenAI" : "Open GalenAI for faculty"}
            />
            <Link href={(GUIDE_PRODUCT_LINK[guide] ?? ROLE_FALLBACK_LINK[role as HowToRole]).href} className="vs-link">
              {(GUIDE_PRODUCT_LINK[guide] ?? ROLE_FALLBACK_LINK[role as HowToRole]).label} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      }
    >
      <JsonLd data={ld} />
      <div dangerouslySetInnerHTML={{ __html: section.html }} />
    </HowToShell>
  );
}
