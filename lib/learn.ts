import "server-only";

import fs from "node:fs";
import path from "node:path";
import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import YAML from "yaml";
import { publicImageSize } from "@/lib/imageSize";

/**
 * /learn topic lessons. Source: content/learn/{subject}/{topic}/index.mdoc, produced by the
 * RAG lesson generator (galenai-agents/tools/lessons) and copied in after review.
 * Images live in public/learn-images/{subject}/{topic}/. The optional app_link.json beside
 * a lesson holds the competency text and the in-app question bank link for that competency.
 *
 * Publishing gate: a lesson renders at its URL either way (so it can be checked in place),
 * but it is noindex, carries a draft banner and stays out of the sitemap until
 * `is_published: true` is set after faculty sign-off.
 */

const ROOT = path.join(process.cwd(), "content", "learn");

export const SUBJECTS: Record<string, { name: string; blurb: string }> = {
  anatomy: { name: "Anatomy", blurb: "Gross anatomy, neuroanatomy, embryology and histology." },
  physiology: { name: "Physiology", blurb: "How each system works, from the cell to the whole body." },
  biochemistry: { name: "Biochemistry", blurb: "Metabolism, enzymes, molecular biology and clinical chemistry." },
  pathology: { name: "Pathology", blurb: "General and systemic pathology: how disease changes cells and organs." },
  microbiology: { name: "Microbiology", blurb: "Bacteria, viruses, fungi, parasites, immunity and lab diagnosis." },
  pharmacology: { name: "Pharmacology", blurb: "How drugs act, and how they are used safely." },
};

export const SUBJECT_GUIDES: Record<string, { href: string; label: string }[]> = {
  anatomy: [
    { href: "/blog/anatomy-viva-questions-and-table-viva-guide-for-first-year-mbbs", label: "Anatomy Viva Questions and Table Viva Guide for 1st Year MBBS" },
    { href: "/blog/anatomy-paper-cbme-style-seven-university-study", label: "Is Your Anatomy Paper Really CBME-Style? A Seven-University Study" },
    { href: "/blog/brachial-plexus-and-ankle-joint-anatomy-notes-for-mbbs", label: "Brachial Plexus & Ankle Joint Anatomy Notes for MBBS" },
    { href: "/blog/cranial-nerves-and-facial-nerve-anatomy-notes-for-mbbs", label: "Cranial Nerves & Facial Nerve Anatomy Notes for MBBS" },
    { href: "/blog/hip-joint-anatomy-ligaments-and-clinical-notes-for-mbbs", label: "Hip Joint Anatomy, Ligaments & Clinical Notes for MBBS" },
    { href: "/blog/adductor-canal-cubital-popliteal-fossa-and-circle-of-willis-anatomy-notes", label: "Adductor Canal, Cubital & Popliteal Fossa & Circle of Willis Notes" },
    { href: "/blog/inguinal-canal-peritoneum-and-portal-vein-anatomy-notes", label: "Inguinal Canal, Peritoneum & Portal Vein Anatomy Notes" },
    { href: "/blog/shoulder-joint-elbow-joint-and-blood-supply-of-heart-anatomy-notes", label: "Shoulder Joint, Elbow Joint & Blood Supply of Heart Notes" },
    { href: "/blog/brain-stem-cerebellum-and-spinal-cord-neuroanatomy-notes", label: "Brain Stem, Cerebellum & Spinal Cord Neuroanatomy Notes" },
    { href: "/blog/larynx-pharynx-and-thoracic-duct-anatomy-notes", label: "Larynx, Pharynx & Thoracic Duct Anatomy Notes" },
    { href: "/blog/lumbar-plexus-and-sacral-plexus-anatomy-notes", label: "Lumbar & Sacral Plexus Anatomy Notes" },
    { href: "/blog/nmc-cbme-anatomy-competency-codes-revision-map", label: "NMC CBME Anatomy Competency Codes: Revision Map" },
  ],
  biochemistry: [
    { href: "/blog/beta-oxidation-and-cholesterol-synthesis-biochemistry-notes", label: "Beta-Oxidation and Cholesterol Synthesis: High-Yield Biochemistry Notes for MBBS" },
    { href: "/blog/gluconeogenesis-and-urea-cycle-high-yield-notes-for-mbbs", label: "Gluconeogenesis and Urea Cycle High-Yield Notes for MBBS" },
    { href: "/blog/ketone-bodies-and-oxidative-phosphorylation-biochemistry-notes", label: "Ketone Bodies, Thiophorase & Electron Transport Chain Notes for MBBS" },
    { href: "/blog/complement-system-and-pentose-phosphate-pathway-notes-for-mbbs", label: "Complement System & Pentose Phosphate Pathway Notes for MBBS" },
    { href: "/blog/glycolysis-and-lipoproteins-high-yield-biochemistry-notes", label: "Glycolysis & Lipoproteins High-Yield Biochemistry Notes for MBBS" },
    { href: "/blog/dna-replication-protein-synthesis-and-lac-operon-biochemistry-notes", label: "DNA Replication, Protein Synthesis & Lac Operon Biochemistry Notes" },
  ],
  pathology: [
    { href: "/blog/pathology-and-microbiology-mcqs-guide-for-mbbs-and-neet-pg", label: "Pathology and Microbiology MCQs Guide for MBBS and NEET PG" },
    { href: "/blog/cell-injury-adaptation-and-granuloma-pathology-notes", label: "Cell Injury, Adaptation & Granuloma Pathology Notes for MBBS" },
    { href: "/blog/hemodynamics-thrombosis-and-embolism-pathology-notes", label: "Hemodynamics, Thrombosis & Embolism Pathology Notes for MBBS" },
    { href: "/blog/amyloidosis-apoptosis-and-wound-healing-pathology-notes", label: "Amyloidosis, Apoptosis & Wound Healing Pathology Notes for MBBS" },
  ],
  pharmacology: [
    { href: "/blog/physiology-and-pharmacology-mcqs-guide-for-mbbs", label: "Physiology and Pharmacology MCQs Guide for MBBS: High-Yield Tables and Active Recall" },
    { href: "/blog/antibiotics-classification-and-mechanism-notes-for-mbbs", label: "Classification of Antibiotics & Mechanism of Action Notes for MBBS" },
    { href: "/blog/pharmacokinetics-pharmacodynamics-and-cyp450-pharmacology-notes", label: "Pharmacokinetics, Pharmacodynamics & CYP450 Notes for MBBS" },
  ],
  physiology: [
    { href: "/blog/physiology-and-pharmacology-mcqs-guide-for-mbbs", label: "Physiology and Pharmacology MCQs Guide for MBBS: High-Yield Tables and Active Recall" },
    { href: "/blog/high-yield-biochemistry-and-physiology-for-mbbs-and-neet-pg", label: "High-Yield Biochemistry and Physiology for MBBS and NEET PG" },
    { href: "/blog/cardiac-output-and-cardiac-cycle-physiology-notes-for-mbbs", label: "Cardiac Output & Cardiac Cycle Physiology Notes for MBBS" },
    { href: "/blog/coagulation-cascade-and-bleeding-disorders-notes-for-mbbs", label: "Coagulation Cascade & Bleeding Disorders Notes for MBBS" },
    { href: "/blog/nephron-and-gfr-physiology-notes-for-mbbs", label: "Nephron & GFR Physiology Notes for MBBS" },
    { href: "/blog/action-potential-and-neuromuscular-junction-physiology-notes", label: "Action Potential & Neuromuscular Junction Physiology Notes for MBBS" },
    { href: "/blog/acid-base-balance-and-lung-volumes-physiology-notes", label: "Acid-Base Balance & Lung Volumes Physiology Notes for MBBS" },
    { href: "/blog/blood-groups-muscle-contraction-and-reflex-arc-physiology-notes", label: "Blood Groups, Muscle Contraction & Reflex Arc Notes for MBBS" },
  ],
  microbiology: [
    { href: "/blog/pathology-and-microbiology-mcqs-guide-for-mbbs-and-neet-pg", label: "Pathology and Microbiology MCQs Guide for MBBS and NEET PG" },
    { href: "/blog/who-zoliflodacin-gonorrhoea-guideline-mbbs-exam-notes", label: "WHO's New Gonorrhoea Pill: What Changed, What Didn't, Exam and Viva Notes" },
    { href: "/blog/complement-system-and-pentose-phosphate-pathway-notes-for-mbbs", label: "Complement System & Pentose Phosphate Pathway Notes for MBBS" },
    { href: "/blog/antigen-antibody-reactions-and-culture-media-microbiology-notes", label: "Antigen-Antibody Reactions & Culture Media Microbiology Notes" },
    { href: "/blog/gram-staining-and-sterilization-microbiology-notes-for-mbbs", label: "Gram Staining & Sterilization Microbiology Notes for MBBS" },
  ],
};

export type LessonMeta = {
  subject: string;
  topic: string;
  path: string;
  title: string;
  subtitle: string;
  excerpt: string;
  phase: string;
  region: string;
  cbmeCodes: string[];
  competencyText: string;
  appPracticeUrl: string;
  authorName: string;
  publishDate: string;
  reviewedBy: string;
  reviewedOn: string;
  isPublished: boolean;
  sources: string[];
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
};

export type Lesson = {
  meta: LessonMeta;
  html: string;
  toc: { id: string; text: string }[];
  vivas: { q: string; a: string }[];
  imageCount: number;
  words: number;
};

const str = (v: unknown) => (v == null ? "" : String(v));

function readSource(subject: string, topic: string) {
  const dir = path.join(ROOT, subject, topic);
  const file = path.join(dir, "index.mdoc");
  if (!fs.existsSync(file)) return null;
  const source = fs.readFileSync(file, "utf-8");
  let app: Record<string, string> = {};
  const appFile = path.join(dir, "app_link.json");
  if (fs.existsSync(appFile)) {
    try {
      app = JSON.parse(fs.readFileSync(appFile, "utf-8"));
    } catch {
      app = {};
    }
  }
  return { source, app };
}

function toMeta(subject: string, topic: string, fm: Record<string, unknown>, app: Record<string, string>): LessonMeta {
  const codes = Array.isArray(fm.cbme_codes) ? (fm.cbme_codes as unknown[]).map(str).filter(Boolean) : [];
  return {
    subject,
    topic,
    path: `/learn/${subject}/${topic}`,
    title: str(fm.title),
    subtitle: str(fm.subtitle),
    excerpt: str(fm.excerpt),
    phase: str(fm.phase),
    region: str(fm.region),
    cbmeCodes: codes,
    competencyText: str(app.competency_text),
    appPracticeUrl: safeUrl(str(app.app_link)),
    authorName: str(fm.author_name) || "Team GalenAI",
    publishDate: str(fm.publish_date),
    reviewedBy: str(fm.reviewed_by),
    reviewedOn: str(fm.reviewed_on),
    isPublished: fm.is_published === true,
    sources: Array.isArray(fm.sources) ? (fm.sources as unknown[]).map(str) : [],
    metaTitle: str(fm.meta_title),
    metaDescription: str(fm.meta_description) || str(fm.excerpt),
    primaryKeyword: str(fm.primary_keyword),
  };
}

/** Allow only https, http and root-relative URLs in content-supplied links. */
export function safeUrl(u: string): string {
  const v = (u ?? "").trim();
  return /^(https?:\/\/|\/(?!\/))/i.test(v) ? v : "";
}

let lessonCache: LessonMeta[] | null = null;

/** Every lesson on disk, published or not. Cached for the lifetime of a production build. */
export function getAllLessons(): LessonMeta[] {
  if (process.env.NODE_ENV === "production" && lessonCache) return lessonCache;
  const all = loadAllLessons();
  if (process.env.NODE_ENV === "production") lessonCache = all;
  return all;
}

function loadAllLessons(): LessonMeta[] {
  if (!fs.existsSync(ROOT)) return [];
  const out: LessonMeta[] = [];
  for (const subject of fs.readdirSync(ROOT)) {
    const sdir = path.join(ROOT, subject);
    if (!fs.statSync(sdir).isDirectory()) continue;
    for (const topic of fs.readdirSync(sdir)) {
      const src = readSource(subject, topic);
      if (!src) continue;
      const ast = Markdoc.parse(src.source);
      const fm = (YAML.parse(ast.attributes.frontmatter ?? "") ?? {}) as Record<string, unknown>;
      out.push(toMeta(subject, topic, fm, src.app));
    }
  }
  const order = Object.keys(SUBJECTS);
  return out.sort(
    (a, b) => order.indexOf(a.subject) - order.indexOf(b.subject) || a.title.localeCompare(b.title)
  );
}

export const subjectName = (s: string) => SUBJECTS[s]?.name ?? s.charAt(0).toUpperCase() + s.slice(1);

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const textOf = (n: RenderableTreeNode): string =>
  typeof n === "string"
    ? n
    : n && typeof n === "object" && "children" in n
      ? ((n as { children: RenderableTreeNode[] }).children ?? [])
          .map(textOf)
          .join(" ")
          .replace(/\s+([.,;:!?)\]])/g, "$1")
          .replace(/([(\[])\s+/g, "$1")
          .replace(/\s+/g, " ")
          .trim()
      : "";

const RELATED_ALIASES: Record<string, string> = {
  "/learn/biochemistry/citric-acid-cycle": "/learn/biochemistry/krebs-cycle",
  "/learn/biochemistry/tca-cycle": "/learn/biochemistry/krebs-cycle",
  "/learn/biochemistry/beta-oxidation-of-fatty-acids": "/learn/biochemistry/fatty-acid-oxidation",
  "/learn/anatomy/brainstem": "/learn/anatomy/brain-stem",
  "/learn/biochemistry/hmp-shunt": "/learn/biochemistry/pentose-phosphate-pathway",
  "/learn/biochemistry/cholesterol-metabolism": "/learn/biochemistry/cholesterol-synthesis",
  "/learn/microbiology/antigen-antibody-reactions": "/learn/microbiology/antigen-antibody-reaction",
  "/learn/physiology/glomerular-filtration": "/learn/physiology/gfr",
};

function buildConfig(known: Map<string, string>, vivas: { q: string; a: string }[]): Config {
  let figureCount = 0;
  const T = (name: string, attrs: Record<string, unknown>, kids: RenderableTreeNode[] = []) =>
    new Markdoc.Tag(name, attrs, kids);

  return {
    nodes: {
      heading: {
        children: ["inline"],
        attributes: { level: { type: Number, required: true } },
        transform(node: Node, config: Config) {
          const kids = node.transformChildren(config);
          const level = node.attributes.level as number;
          const id = slugify(kids.map(textOf).join(" "));
          return T(`h${level}`, { id }, kids);
        },
      },
      table: {
        transform(node: Node, config: Config) {
          return T("div", { class: "ltable" }, [T("table", {}, node.transformChildren(config))]);
        },
      },
    },
    tags: {
      callout: {
        attributes: { type: { type: String, default: "tip" } },
        transform(node: Node, config: Config) {
          const a = node.transformAttributes(config);
          return T("div", { class: `lcallout lcallout-${a.type}` }, node.transformChildren(config));
        },
      },
      // Competency codes are shown in the lesson header, not in the body.
      cbmeTags: {
        selfClosing: true,
        attributes: { codes: { type: String }, phase: { type: String } },
        transform() {
          return null;
        },
      },
      figure: {
        selfClosing: true,
        attributes: {
          src: { type: String, required: true },
          alt: { type: String, default: "" },
          caption: { type: String, default: "" },
          credit: { type: String, default: "" },
          license: { type: String, default: "" },
          source: { type: String, default: "" },
          width: { type: String },
          height: { type: String },
        },
        transform(node: Node, config: Config) {
          const a = node.transformAttributes(config);
          const cap: RenderableTreeNode[] = [];
          if (a.caption) cap.push(T("span", { class: "lfig-cap" }, [a.caption]));
          if (a.credit)
            cap.push(
              T("span", { class: "lfig-credit" }, [
                safeUrl(String(a.source ?? "")) ? T("a", { href: safeUrl(String(a.source)), rel: "noopener noreferrer", target: "_blank" }, [a.credit]) : a.credit,
              ])
            );
          const fallback = !a.width || !a.height ? publicImageSize(String(a.src)) : null;
          const width = a.width ?? fallback?.width;
          const height = a.height ?? fallback?.height;
          const isFirst = figureCount++ === 0;
          return T("figure", { class: "lfig" }, [
            T("img", {
              src: a.src,
              alt: a.alt,
              ...(width ? { width } : {}),
              ...(height ? { height } : {}),
              ...(isFirst
                ? { loading: "eager", fetchpriority: "high", decoding: "async" }
                : { loading: "lazy", decoding: "async" }),
            }),
            T("figcaption", {}, cap),
          ]);
        },
      },
      mcq: {
        attributes: { answer: { type: String, required: true }, explanation: { type: String, default: "" } },
        transform(node: Node, config: Config) {
          const a = node.transformAttributes(config);
          return T("section", { class: "lmcq", "data-answer": String(a.answer).trim().toUpperCase() }, [
            ...node.transformChildren(config),
            T("details", { class: "lmcq-reveal" }, [
              T("summary", {}, ["Show answer"]),
              T("p", {}, [T("strong", {}, [`Answer: ${a.answer}. `]), a.explanation]),
            ]),
          ]);
        },
      },
      viva: {
        attributes: { question: { type: String, required: true } },
        transform(node: Node, config: Config) {
          const a = node.transformAttributes(config);
          const kids = node.transformChildren(config);
          const q = String(a.question ?? "").trim();
          const ans = kids.map(textOf).join(" ").replace(/\s+/g, " ").trim();
          if (q && ans) vivas.push({ q, a: ans });
          return T("details", { class: "lviva" }, [
            T("summary", {}, [a.question]),
            T("div", { class: "lviva-a" }, kids),
          ]);
        },
      },
      flashcard: {
        selfClosing: true,
        attributes: { front: { type: String, required: true }, back: { type: String, required: true } },
        transform(node: Node, config: Config) {
          const a = node.transformAttributes(config);
          return T("button", { type: "button", class: "lflash", "aria-pressed": "false" }, [
            T("span", { class: "lflash-front" }, [a.front]),
            T("span", { class: "lflash-back" }, [a.back]),
          ]);
        },
      },
      related: {
        selfClosing: true,
        attributes: { links: { type: String, default: "" } },
        transform(node: Node, config: Config) {
          const a = node.transformAttributes(config);
          const resolved = [
            ...new Set(
              String(a.links)
                .split(",")
                .map((s) => {
                  const href = s.trim();
                  return RELATED_ALIASES[href] ?? href;
                })
                .filter((href) => known.has(href))
            ),
          ];
          const items = resolved.map((href) => T("li", {}, [T("a", { href }, [known.get(href) as string])]));
          if (!items.length) return null;
          return T("nav", { class: "lrelated", "aria-label": "Related lessons" }, [
            T("p", { class: "lrelated-h" }, ["Related"]),
            T("ul", {}, items),
          ]);
        },
      },
      cta: {
        transform(node: Node, config: Config) {
          return T("div", { class: "lcta" }, node.transformChildren(config));
        },
      },
    },
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** In-app practice card placed straight after the lesson's last MCQ. */
function practiceCard(m: LessonMeta): string {
  const code = m.cbmeCodes[0] ? `<span class="lpractice-code">${esc(m.cbmeCodes[0])}</span>` : "";
  if (!m.appPracticeUrl) {
    return (
      `<aside class="lpractice no-print">${code}<p class="lpractice-h">Practise ${esc(m.title.toLowerCase())} questions and ask doubts in GalenAI</p>` +
      `<a class="btn btn-primary" href="https://app.galenai.io/download?utm_source=website&utm_medium=learn_practice&utm_campaign=galenweb" rel="noopener">Get the free app</a></aside>`
    );
  }
  const what = m.competencyText ? `<p class="lpractice-comp">${esc(m.competencyText)}</p>` : "";
  return (
    `<aside class="lpractice no-print">${code}<p class="lpractice-h">Practise more ${esc(m.title.toLowerCase())} questions in the app</p>` +
    `${what}<a class="btn btn-primary" href="${esc(m.appPracticeUrl)}" rel="noopener">Open the question bank</a></aside>`
  );
}

export function getLesson(subject: string, topic: string): Lesson | null {
  const src = readSource(subject, topic);
  if (!src) return null;
  const all = getAllLessons();
  const known = new Map<string, string>(all.map((l) => [l.path, l.title]));
  for (const s of new Set(all.map((l) => l.subject))) known.set(`/learn/${s}`, `All ${subjectName(s).toLowerCase()} lessons`);

  const ast = Markdoc.parse(src.source);
  const fm = (YAML.parse(ast.attributes.frontmatter ?? "") ?? {}) as Record<string, unknown>;
  const meta = toMeta(subject, topic, fm, src.app);
  const vivas: { q: string; a: string }[] = [];
  const tree = Markdoc.transform(ast, buildConfig(known, vivas));
  let html = Markdoc.renderers.html(tree);

  const card = practiceCard(meta);
  const last = html.lastIndexOf("</section>");
  if (card && last !== -1) html = html.slice(0, last + 10) + card + html.slice(last + 10);

  const cleanText = (s: string) =>
    s
      .replace(/<[^>]+>/g, " ")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();

  const toc = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({
    id: m[1],
    text: cleanText(m[2]),
  }));
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const imageCount = (html.match(/<figure class="lfig"/g) ?? []).length;
  return { meta, html, toc, vivas, imageCount, words };
}

export type PracticeMcq = {
  id: string;
  subject: string;
  topic: string;
  lesson: string;
  lessonPath: string;
  appUrl: string;
  stem: string;
  options: string[];
  answer: string;
  explanation: string;
  reviewed: boolean;
};

/** Every MCQ from every lesson, for the practice page. Source of truth stays the lesson files. */
export function getAllMcqs(onlyReviewed = false): PracticeMcq[] {
  const out: PracticeMcq[] = [];
  for (const m of getAllLessons()) {
    if (onlyReviewed && !m.isPublished) continue;
    const file = path.join(ROOT, m.subject, m.topic, "index.mdoc");
    const body = fs.readFileSync(file, "utf-8").split(/^---\s*$/m).slice(2).join("---");
    const re = /\{% mcq answer="([A-E])" explanation="([^"]*)" %\}\s*\n([\s\S]*?)\n\{% \/mcq %\}/g;
    let k = 0;
    for (const x of body.matchAll(re)) {
      const lines = x[3].split("\n").map((l) => l.trim()).filter(Boolean);
      const options = lines.slice(1).map((l) => l.replace(/^- /, ""));
      out.push({
        id: `${m.subject}/${m.topic}#${++k}`,
        subject: m.subject,
        topic: m.topic,
        lesson: m.title,
        lessonPath: m.path,
        appUrl: m.appPracticeUrl,
        stem: lines[0],
        options,
        answer: x[1],
        explanation: x[2],
        reviewed: m.isPublished,
      });
    }
  }
  return out;
}
