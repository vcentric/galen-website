"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export interface TOCItem {
  id: string;
  text: string;
  level: string;
}

export function BlogViewTracker({
  slug,
  category,
}: {
  slug: string;
  category: string;
}) {
  // Fire once per article load: "how many people viewed this blog + which one".
  useEffect(() => {
    trackEvent("content_view", {
      content_type: "article",
      content_id: slug,
      content_group: category,
    });
  }, [slug, category]);

  return null;
}

export function BlogPrintButton({ slug }: { slug: string }) {
  const handlePrint = () => {
    trackEvent("pdf_download", { content_type: "article", content_id: slug });
    if (typeof window !== "undefined") window.print();
  };

  return (
    <button
      onClick={handlePrint}
      className="no-print btn btn-ghost ml-auto !min-h-10 !gap-2 !px-4 !text-sm"
    >
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />
      </svg>
      Download as PDF
    </button>
  );
}

export function BlogShareButtons({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const handleShare = (platform: string) => {
    trackEvent("share", { method: platform, content_type: "article", content_id: slug });
    const url = typeof window !== "undefined" ? window.location.href : "";

    switch (platform) {
      case "copy":
        navigator.clipboard.writeText(url);
        break;
      case "linkedin":
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");
        break;
      case "twitter":
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, "_blank");
        break;
    }
  };

  const buttons = [
    {
      id: "copy",
      label: "Copy Link",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      ),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
      ),
    },
    {
      id: "twitter",
      label: "Twitter",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex gap-3 flex-wrap">
      {buttons.map((btn) => (
        <button
          key={btn.id}
          onClick={() => handleShare(btn.id)}
          className="btn btn-ghost !min-h-11 !gap-2.5 !px-5 !text-sm"
        >
          {btn.icon}
          {btn.label}
        </button>
      ))}
    </div>
  );
}

export function BlogToc({ toc }: { toc: TOCItem[] }) {
  const [activeHeading, setActiveHeading] = useState("");

  useEffect(() => {
    const content = document.querySelector(".blog-content");
    if (content) {
      const headings = content.querySelectorAll("h2, h3");
      headings.forEach((heading, index) => {
        heading.id = `heading-${index}`;
      });
    }

    let rafId: number | null = null;
    const headings = Array.from(document.querySelectorAll(".blog-content h2, .blog-content h3"));

    const updateActiveHeading = () => {
      rafId = null;
      let current = "";
      for (const heading of headings) {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 120) {
          current = heading.id;
        }
      }
      setActiveHeading(current);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveHeading);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <nav aria-label="On this page">
      <p className="exam-nav-h">On this page</p>
      <ol className="legal-toc">
        {toc.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-here={activeHeading === item.id ? "" : undefined}
              className={item.level === "h3" ? "!pl-7 !text-[0.82rem]" : undefined}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(item.id);
                if (element) {
                  window.scrollTo({ top: element.offsetTop - 120, behavior: "smooth" });
                }
              }}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
