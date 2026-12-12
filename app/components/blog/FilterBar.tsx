"use client";

import Link from "next/link";
import { BLOG_CATEGORIES } from "@/content/categories";
import { getCategorySlug } from "@/lib/blogFilters";
import { trackEvent } from "@/lib/analytics";

interface FilterBarProps {
  categories?: readonly string[];
  selectedCategory: string;
  sortOrder: string;
  onSortChange: (order: string) => void;
}

/** Categories as crawlable links (scrolls sideways on phones), with the sort order at the end. */
export default function FilterBar({ categories = BLOG_CATEGORIES, selectedCategory, sortOrder, onSortChange }: FilterBarProps) {
  const all = ["All", ...categories];
  return (
    <div className="post-filter">
      <nav className="post-tabs" aria-label="Article categories">
        {all.map((c) => (
          <Link
            key={c}
            href={c === "All" ? "/blog" : `/blog/category/${getCategorySlug(c)}`}
            aria-current={selectedCategory === c ? "page" : undefined}
            onClick={() => trackEvent("content_filter", { where: "articles", choice: c })}
          >
            {c}
          </Link>
        ))}
      </nav>
      <button type="button" className="post-sort" onClick={() => onSortChange(sortOrder === "oldest" ? "latest" : "oldest")}>
        <span>Sort</span>
        {sortOrder === "oldest" ? "Oldest first" : "Latest first"}
      </button>
    </div>
  );
}
