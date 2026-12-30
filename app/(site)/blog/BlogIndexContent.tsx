"use client";

import { useState, useCallback } from "react";
import FeaturedPost from "@/app/components/blog/FeaturedPost";
import BlogCard from "@/app/components/blog/BlogCard";
import FilterBar from "@/app/components/blog/FilterBar";
import SearchBar from "@/app/components/blog/SearchBar";
import Pagination from "@/app/components/blog/Pagination";
import { Breadcrumbs } from "@/app/components/v2/ui";
import { searchPosts, paginatePosts, type PostMeta } from "@/lib/blogFilters";
import { trackEvent } from "@/lib/analytics";

interface BlogIndexContentProps {
  posts: PostMeta[];
  editorsChoice?: PostMeta[];
  initialCategory?: string;
  trail?: { name: string; path: string }[];
}

export default function BlogIndexContent({
  posts,
  editorsChoice = [],
  initialCategory = "All",
  trail,
}: BlogIndexContentProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOrder, setSortOrder] = useState("latest");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const getFilteredPosts = useCallback(() => {
    let result = searchQuery
      ? searchPosts(posts, searchQuery)
      : selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

    if (sortOrder === "oldest") {
      result = [...result].reverse();
    }

    if (editorsChoice.length > 0 && !searchQuery && selectedCategory === "All") {
      return result.filter((post) => !post.isEditorsChoice);
    }

    return result;
  }, [posts, editorsChoice.length, selectedCategory, sortOrder, searchQuery]);

  const activeCategories = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  const filteredPosts = getFilteredPosts();
  const paginatedData = paginatePosts(filteredPosts, currentPage, 24);

  // True once the reader has filtered, searched, sorted or paged: from then on the grid eases in on each change.
  const [moved, setMoved] = useState(false);

  const handleSortChange = (order: string) => {
    setMoved(true);
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handleSearch = useCallback((query: string) => {
    const term = query.trim();
    if (term.length >= 2) trackEvent("site_search", { where: "articles", search_term: term.slice(0, 80), results: searchPosts(posts, term).length });
    if (query) setMoved(true);
    setSearchQuery(query);
    setCurrentPage(1);
    if (query) {
      setSelectedCategory("All");
    }
  }, [posts]);

  const handlePageChange = (page: number) => {
    setMoved(true);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="v2 lesson">
      <header className="wrap exam-head !pb-8">
        {trail && <Breadcrumbs trail={trail} />}
        <p className="kick">Articles</p>
        <h1 className="h1 mt-5">
          {selectedCategory !== "All" ? (
            <span className="acc">{selectedCategory}.</span>
          ) : (
            <>
              Articles on exams, CBME and <span className="acc">AI in medicine.</span>
            </>
          )}
        </h1>
        <p className="lead mt-6">Clinical reasoning, study systems, CBME insights, and medical learning science.</p>
      </header>

      <div className="wrap">
        <div className="post-bar">
          <SearchBar onSearch={handleSearch} />
          <FilterBar
            categories={activeCategories}
            selectedCategory={selectedCategory}
            sortOrder={sortOrder}
            onSortChange={handleSortChange}
          />
        </div>
      </div>

      <div className="wrap post-main">
        {/* Editor's Choice (up to 2) */}
        {editorsChoice.length > 0 && !searchQuery && selectedCategory === "All" && (
          <div className="post-leads">
            {editorsChoice.map((post) => (
              <FeaturedPost key={post.slug} post={post} />
            ))}
          </div>
        )}

        {paginatedData.posts.length > 0 ? (
          <>
            <div className="post-grid" data-swap={moved ? "" : undefined} key={`${selectedCategory}|${searchQuery}|${sortOrder}|${currentPage}`}>
              {paginatedData.posts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            <Pagination currentPage={paginatedData.currentPage} totalPages={paginatedData.totalPages} onPageChange={handlePageChange} />
          </>
        ) : (
          <div className="lidx-empty">
            <p className="h3">No articles found.</p>
            <p className="mt-2" style={{ color: "var(--body)" }}>
              Try adjusting your search or filter to find what you&apos;re looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
