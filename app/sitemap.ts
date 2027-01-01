import type { MetadataRoute } from "next";
import { getAllPostsMeta } from "@/lib/posts";
import { getCategorySlug } from "@/lib/blogFilters";
import { specPages, staticRoutes, howToPaths, HOW_TO_LIVE } from "@/content/site";
import { SITE } from "@/lib/site";
import { EXAM_PAGES, EXAM_PAGES_LIVE, mcqPageIndexable } from "@/lib/exams";
import { getAllLessons } from "@/lib/learn";

/**
 * Generated on every build from the page registry and live post data.
 * A page appears here only when it is live:
 *   - bespoke routes: `live: true` in staticRoutes (content/site/index.ts)
 *   - spec pages:     `status: "live"` on the PageSpec
 *   - how-to guides:  HOW_TO_LIVE
 *   - blog posts:     published in Keystatic
 * /go/*, /qr, /keystatic and skeleton pages never appear.
 * (The old static public/sitemap.xml that shadowed this file has been deleted.)
 */
// Honest per-route modification dates (no single build stamp across untouched pages).
const DEFAULT_CONTENT_UPDATED = new Date("2026-12-26");
const LEARN_FALLBACK_DATE = new Date("2026-12-15");

const STATIC_LAST_MOD: Record<string, string> = {
  "": "2026-12-29",
  "/institutions": "2027-01-01",
  "/team": "2026-12-29",
  "/privacy": "2026-11-20",
  "/terms": "2026-11-20",
  "/features": "2026-12-29",
  "/how-to-use": "2026-12-29",
  "/contact": "2027-01-01",
};

const specLastMod = (path: string): Date => {
  if (path.startsWith("/institutions/")) return new Date("2026-12-29");
  if (path.startsWith("/features/") || path.startsWith("/for/") || path.startsWith("/vs/")) {
    return new Date("2026-12-26");
  }
  return DEFAULT_CONTENT_UPDATED;
};

const HOW_TO_UPDATED_PHASE_10 = new Set([
  "/how-to-use/students/ai-tutor",
  "/how-to-use/students/question-bank",
]);

const EXAM_LAST_MOD: Record<string, string> = {
  "/exams": "2026-12-26",
  "/exams/neet-pg": "2027-01-01",
  "/exams/neet-pg-eligibility-and-application": "2026-12-11",
  "/exams/neet-pg-exam-pattern-and-syllabus": "2026-11-15",
  "/exams/neet-pg-test-day-guide": "2026-12-11",
  "/exams/neet-pg-result-and-counselling": "2026-12-30",
  "/exams/neet-pg-preparation-guide": "2027-01-01",
  "/exams/neet-pg-mcq-practice": "2027-01-01",
  "/exams/fmge-syllabus-and-pattern": "2027-01-01",
};

const maxDate = (dates: (string | undefined)[], fallback: Date): Date => {
  const times = dates.map((d) => (d ? new Date(d).getTime() : NaN)).filter((t) => Number.isFinite(t));
  return times.length ? new Date(Math.max(...times)) : fallback;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostsMeta();
  const url = (path: string) => `${SITE.url}${path}`;
  const blogLastMod = maxDate(
    posts.map((p) => p.date),
    new Date("2026-12-30"),
  );

  const staticEntries: MetadataRoute.Sitemap = staticRoutes
    .filter((r) => r.live)
    .map((r) => ({
      url: url(r.path),
      lastModified:
        r.path === "/blog"
          ? blogLastMod
          : STATIC_LAST_MOD[r.path]
            ? new Date(STATIC_LAST_MOD[r.path])
            : DEFAULT_CONTENT_UPDATED,
      changeFrequency: r.path === "" || r.path === "/blog" ? "weekly" : "monthly",
      priority: r.priority,
    }));

  const specEntries: MetadataRoute.Sitemap = specPages
    .filter((p) => p.status === "live")
    .map((p) => ({ url: url(p.path), lastModified: specLastMod(p.path), changeFrequency: "monthly", priority: 0.7 }));

  const howToEntries: MetadataRoute.Sitemap = HOW_TO_LIVE
    ? howToPaths().map((p) => ({
        url: url(p),
        lastModified: new Date(HOW_TO_UPDATED_PHASE_10.has(p) ? "2027-01-01" : "2026-12-26"),
        changeFrequency: "monthly",
        priority: 0.5,
      }))
    : [];

  const lessons = getAllLessons();
  const published = lessons.filter((l) => l.isPublished);
  const anyReviewed = published.length > 0;
  const learnLastMod = maxDate(
    published.map((l) => l.reviewedOn || l.publishDate),
    LEARN_FALLBACK_DATE,
  );
  const learnEntries: MetadataRoute.Sitemap = [
    ...(anyReviewed ? [{ url: url("/learn"), lastModified: learnLastMod, changeFrequency: "weekly" as const, priority: 0.8 }] : []),
    ...[...new Set(lessons.map((l) => l.subject))]
      .filter((sub) => lessons.filter((l) => l.subject === sub).length >= 5 && published.some((l) => l.subject === sub))
      .map((sub) => ({
        url: url(`/learn/${sub}`),
        lastModified: maxDate(
          published.filter((l) => l.subject === sub).map((l) => l.reviewedOn || l.publishDate),
          LEARN_FALLBACK_DATE,
        ),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ...published.map((l) => ({
      url: url(l.path),
      lastModified: l.reviewedOn || l.publishDate ? new Date(l.reviewedOn || l.publishDate) : LEARN_FALLBACK_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const examEntries: MetadataRoute.Sitemap = EXAM_PAGES_LIVE
    ? EXAM_PAGES.filter((p) => p !== "/exams/neet-pg-mcq-practice" || mcqPageIndexable(anyReviewed)).map((p) => ({
        url: url(p),
        lastModified: new Date(EXAM_LAST_MOD[p] ?? "2026-12-26"),
        changeFrequency: "monthly",
        priority: 0.7,
      }))
    : [];

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Only categories that actually have a published post: no empty pages in the index.
  const activeCategories = Array.from(new Set(posts.map((post) => post.category)));
  const categoryEntries: MetadataRoute.Sitemap = activeCategories.map((category) => ({
    url: url(`/blog/category/${getCategorySlug(category)}`),
    lastModified: maxDate(
      posts.filter((p) => p.category === category).map((p) => p.date),
      blogLastMod,
    ),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticEntries, ...specEntries, ...howToEntries, ...learnEntries, ...examEntries, ...postEntries, ...categoryEntries];
}
