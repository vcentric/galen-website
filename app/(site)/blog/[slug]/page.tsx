import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPostsMeta, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { formatDate, getCategorySlug, type PostMeta } from "@/lib/blogFilters";
import {
  BlogViewTracker,
  BlogPrintButton,
  BlogShareButtons,
  BlogToc,
  type TOCItem,
} from "./BlogPostClient";
import { buildMetadata, breadcrumbLd, faqLd } from "@/lib/seo";
import { publicImageSize } from "@/lib/imageSize";
import JsonLd from "@/app/components/v2/JsonLd";
import BlogCard from "@/app/components/blog/BlogCard";
import { AppLink } from "@/app/components/v2/CtaLink";

const BASE_URL = "https://www.galenai.io";

// Absolute, crawlable URL for the cover image (Keystatic stores it root-relative).
// Social previews and structured data use the JPEG copy written by scripts/optimize_blog_images.py when
// it exists, because some platforms do not read WebP.
function absoluteImageUrl(coverImage: string): string | null {
  if (!coverImage) return null;
  if (coverImage.startsWith("http")) return coverImage;
  let rel = coverImage.startsWith("/") ? coverImage : `/${coverImage}`;
  const og = rel.replace(/\.webp$/i, ".og.jpg");
  if (og !== rel && fs.existsSync(path.join(process.cwd(), "public", og))) rel = og;
  return `${BASE_URL}${encodeURI(rel)}`;
}

// BlogPosting structured data (schema.org) — makes the post eligible for Google's
// rich results (thumbnail, author, date) and Discover. Built entirely from fields
// the author already fills in; nothing extra for the marketing team to do.
function buildArticleJsonLd(meta: PostMeta, slug: string) {
  const pageUrl = `${BASE_URL}/blog/${slug}`;
  const imageUrl = absoluteImageUrl(meta.coverImage);
  const publishedIso = new Date(meta.date).toISOString();

  // A named person shows author E-E-A-T; the generic "Team GalenAI" byline isn't a
  // person, so it's expressed as the Organization instead.
  const author =
    meta.authorType === "galenai_team"
      ? { "@type": "Organization", name: meta.authorName }
      : {
          "@type": "Person",
          name: meta.authorName,
          ...(meta.authorRole ? { jobTitle: meta.authorRole } : {}),
        };

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.metaDescription || meta.excerpt,
    ...(imageUrl ? { image: imageUrl } : {}),
    datePublished: publishedIso,
    dateModified: publishedIso,
    author,
    publisher: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "GalenAI",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/galenai-logo.webp`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    url: pageUrl,
    ...(meta.category ? { articleSection: meta.category } : {}),
    ...(meta.tags.length ? { keywords: meta.tags.join(", ") } : {}),
  };
}

// Only published slugs (from generateStaticParams) resolve; a typed draft URL 404s.
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPostsMeta();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  // Long headlines keep their full wording but drop the brand suffix, so less of the title is cut in results.
  const base = (post.meta.metaTitle || post.meta.title).replace(/\s*\|\s*GalenAI\s*$/, "").trim();
  const raw = (post.meta.metaDescription || post.meta.excerpt || "").trim();
  const description = raw.length > 160 ? `${raw.slice(0, 157).replace(/\s+\S*$/, "")}...` : raw;
  const md = buildMetadata({
    title: base,
    description,
    path: `/blog/${slug}`,
    type: "article",
    image: absoluteImageUrl(post.meta.coverImage) ?? undefined,
  });
  return base.length > 50 ? { ...md, title: { absolute: base } } : md;
}

function buildToc(contentHtml: string): TOCItem[] {
  return [...contentHtml.matchAll(/<(h[23])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m, index) => ({
    id: `heading-${index}`,
    text: m[2]
      .replace(/<[^>]+>/g, "")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&"),
    level: m[1],
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const { meta, html: contentHtml, faqs } = post;
  const all = await getAllPostsMeta();
  const relatedPosts = getRelatedPosts(meta, all, 3);
  const coverSize = publicImageSize(meta.coverImage);
  const toc = buildToc(contentHtml);

  const jsonLd = buildArticleJsonLd(meta, slug);
  const breadcrumb = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Articles", path: "/blog" },
    { name: meta.category, path: `/blog/category/${getCategorySlug(meta.category)}` },
    { name: meta.title, path: `/blog/${slug}` },
  ]);
  const ldData = [jsonLd, breadcrumb, ...(faqs.length > 0 ? [faqLd(faqs)] : [])];

  return (
    <>
      <JsonLd data={ldData} />
      <BlogViewTracker slug={meta.slug} category={meta.category} />
      <div className="v2 min-h-screen blog-article-root">
        {/* Breadcrumb */}
        <div className="no-print wrap pt-28 md:pt-32">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold opacity-70">
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li className="flex gap-x-2">
                <span aria-hidden>/</span>
                <Link href="/blog">Articles</Link>
              </li>
              <li className="flex gap-x-2">
                <span aria-hidden>/</span>
                <Link href={`/blog/category/${getCategorySlug(meta.category)}`}>{meta.category}</Link>
              </li>
            </ol>
          </nav>
        </div>

        <div className="exam-band post-band">
          <div className="blog-article-grid wrap pt-8 pb-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17rem] gap-14">
            <article className="min-w-0">
              {/* Header */}
              <header className="mb-12">
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <span className="kick">{meta.category}</span>
                  {meta.isPressRelease && (
                    <span className="inline-flex items-center gap-2 bg-dark text-white font-primary text-[0.7rem] font-bold px-4 py-2 rounded-full uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                      Press Release
                      {meta.partnerName ? ` · ${meta.partnerName}` : ""}
                    </span>
                  )}
                </div>
                <h1 className="font-primary text-[clamp(2.2rem,5.5vw,3.75rem)] font-bold text-dark leading-[1.08] mb-8 tracking-[-0.04em] text-balance">
                  {meta.title}
                </h1>
                <p className="font-secondary text-[clamp(1.15rem,2.2vw,1.5rem)] text-text-secondary leading-[1.55] mb-10 max-w-[720px]">
                  {meta.subtitle || meta.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-3 font-secondary text-[0.9rem] text-text-muted font-medium">
                  <span className="text-dark font-bold underline decoration-orange/30 decoration-2 underline-offset-4">
                    {meta.authorName}
                    {meta.authorRole ? `, ${meta.authorRole}` : ""}
                  </span>
                  <span className="text-black/10">•</span>
                  <span>{formatDate(meta.date)}</span>
                  <span className="text-black/10">•</span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {meta.readingTime} min read
                  </span>
                  {meta.isB2B && <BlogPrintButton slug={meta.slug} />}
                </div>
              </header>

              {/* Cover Image */}
              {meta.coverImage && (
                <figure className="mb-16">
                  <div className="rounded-[20px] overflow-hidden shadow-[0_0_0_1px_rgba(46,46,46,0.1),0_24px_50px_-20px_rgba(46,46,46,0.3)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={meta.coverImage}
                      alt={meta.title}
                      width={coverSize?.width}
                      height={coverSize?.height}
                      className="w-full h-auto block"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                  {(meta.heroCaption || meta.heroSource) && (
                    <figcaption className="mt-4 px-2 font-secondary text-[0.85rem] text-text-muted leading-relaxed">
                      {meta.heroCaption}
                      {meta.heroCaption && meta.heroSource ? " " : ""}
                      {meta.heroSource && (
                        <span className="text-text-muted/70 italic">{meta.heroSource}</span>
                      )}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Content Body */}
              <div
                className="blog-content font-secondary text-[1.15rem] text-dark leading-[1.8] max-w-[800px]"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Sources */}
              {meta.sources.length > 0 && (
                <div className="mt-16 pt-10 border-t border-black/5 max-w-[800px]">
                  <h4 className="font-primary text-[0.75rem] font-bold text-dark uppercase tracking-widest mb-6">
                    Sources &amp; References
                  </h4>
                  <ol className="flex flex-col gap-3 list-none p-0 m-0">
                    {meta.sources.map((source, index) => (
                      <li
                        key={index}
                        className="flex gap-3 font-secondary text-[0.9rem] text-text-secondary leading-relaxed"
                      >
                        <span className="font-primary font-bold text-orange shrink-0">
                          {index + 1}.
                        </span>
                        {/* A web address has no spaces to break at, so it may break anywhere: otherwise a long one pushes the page sideways on phones. */}
                        <span className="min-w-0 [overflow-wrap:anywhere]">
                          {source.split(/(https?:\/\/[^\s)]+)/).map((part, i) =>
                            i % 2 ? (
                              <a
                                key={i}
                                href={part}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="underline decoration-orange/50 underline-offset-2 hover:text-dark"
                              >
                                {part}
                              </a>
                            ) : (
                              part
                            )
                          )}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Share Buttons */}
              <div className="no-print mt-20 pt-12 border-t border-black/5">
                <h4 className="exam-nav-h !mb-4">Share this article</h4>
                <BlogShareButtons slug={meta.slug} title={meta.title} />
              </div>
            </article>

            {/* Sidebar */}
            <aside className="no-print lg:block">
              <div className="sticky top-24 flex flex-col gap-8">
                {/* Table of Contents */}
                <BlogToc toc={toc} />

                {/* App card */}
                <div className="lesson-appcard tone-dark">
                  <p className="h3">
                    Master Medicine <span className="acc">with GalenAI.</span>
                  </p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: "var(--body)" }}>
                    Get personalized guidance and understanding for your medical journey.
                  </p>
                  <AppLink intent="download" source="blog_post_sidebar" className="btn btn-primary mt-5 w-full">
                    Try GalenAI Free
                  </AppLink>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="no-print wrap pt-14 pb-20">
            <h3 className="h2 !text-[clamp(1.5rem,3vw,2.1rem)]">
              Related <span className="acc">articles.</span>
            </h3>
            <div className="post-grid mt-8">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
