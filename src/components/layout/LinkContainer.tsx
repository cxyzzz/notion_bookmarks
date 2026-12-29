// src/components/LinkContainer.tsx
"use client";

import React, { useState, useEffect, useMemo, useRef, memo } from "react";
import { filterLinks, normalizeQuery } from "@/lib/search";
import LinkCard from "@/components/ui/LinkCard";
import * as Icons from "lucide-react";
import { Link, Category } from '@/types';

interface LinkContainerProps {
  initialLinks: Link[];
  enabledCategories: Set<string>;
  categories: Category[];
}

const LinkContainer = memo(function LinkContainer({
  initialLinks,
  enabledCategories,
  categories,
}: LinkContainerProps) {
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    setCurrentTime(new Date());
  }, []);

  // Ctrl/⌘ + K 聚焦搜索框，Esc 清空
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      } else if (event.key === "Escape" && document.activeElement === searchRef.current) {
        setQuery("");
        searchRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalizedQuery = normalizeQuery(query);
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return filterLinks(
      initialLinks.filter((link) => enabledCategories.has(link.category1)),
      normalizedQuery
    );
  }, [initialLinks, enabledCategories, normalizedQuery]);

  // 按一级和二级分类组织链接，只包含启用的分类
  const linksByCategory = useMemo(() => initialLinks.reduce((acc, link) => {
    const cat1 = link.category1;
    const cat2 = link.category2;

    if (enabledCategories.has(cat1)) {
      if (!acc[cat1]) {
        acc[cat1] = {};
      }
      if (!acc[cat1][cat2]) {
        acc[cat1][cat2] = [];
      }
      acc[cat1][cat2].push(link);
    }
    return acc;
  }, {} as Record<string, Record<string, Link[]>>), [initialLinks, enabledCategories]);

  const formatDate = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(/\//g, '-');
  };

  return (
    <div className="w-full min-w-0">
      <div className="relative z-20 mb-8">
        <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索名称、描述、网址、分类或标签…（Ctrl/⌘ + K）"
          aria-label="搜索书签"
          className="w-full h-11 pl-10 pr-10 rounded-lg border border-border bg-card/80 text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="清空搜索"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <Icons.X className="w-4 h-4" />
          </button>
        )}
      </div>

      {normalizedQuery ? (
        <section className="space-y-4 pb-12" aria-live="polite">
          <div className="text-sm text-muted-foreground">
            找到 {searchResults.length} 个结果
          </div>
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 w-full">
              {searchResults.map((link) => (
                <LinkCard key={link.id} link={link} className="w-full" />
              ))}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">没有找到匹配的链接</div>
          )}
        </section>
      ) : (
        <div className="space-y-16 pb-12">
      {categories.map((category) => {
        const categoryLinks = linksByCategory[category.name];
        if (!categoryLinks) return null;

        return (
          <section key={category.id} id={category.id} className="space-y-8">
            <div className="section-heading flex items-center gap-3 pb-2 border-b">
              {category.iconName &&
              Icons[category.iconName as keyof typeof Icons] ? (
                <div className="section-heading-icon w-7 h-7 p-1 rounded-lg bg-primary/5 text-primary">
                  {React.createElement(
                    Icons[
                      category.iconName as keyof typeof Icons
                    ] as React.ComponentType<{ className: string }>,
                    { className: "w-5 h-5" }
                  )}
                </div>
              ) : null}
              <h2 className="section-heading-title text-2xl font-bold tracking-tight">{category.name}</h2>
            </div>

            <div className="space-y-12">
              {Object.entries(categoryLinks).map(([subCategory, links]) => (
                <div
                  key={`${category.id}-${subCategory
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  id={`${category.id}-${subCategory
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-1 h-1 rounded-full bg-primary"></div>
                    <h3 className="text-lg font-medium text-foreground/90">
                      {subCategory}
                    </h3>
                    <div className="text-sm text-muted-foreground">({links.length})</div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 w-full">
                    {links.map((link) => (
                      <LinkCard key={link.id} link={link} className="w-full" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
      {mounted && currentTime && (
        <div className="mt-12 text-center text-sm text-muted-foreground">
          最近更新：{formatDate(currentTime)}
        </div>
      )}
        </div>
      )}
    </div>
  );
});

export default LinkContainer;
