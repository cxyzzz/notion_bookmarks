'use client';

import React, { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useSearchStore } from '@/lib/search-store';

export default function SearchBox() {
  const query = useSearchStore((state) => state.query);
  const setQuery = useSearchStore((state) => state.setQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl/⌘ + K 聚焦搜索框，Esc 清空
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      } else if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        setQuery('');
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setQuery]);

  return (
    <div className="relative w-full max-w-xs" data-search-box>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜索书签…"
        aria-label="搜索书签"
        title="Ctrl/⌘ + K 聚焦，Esc 清空"
        className="w-full h-11 md:h-9 pl-9 pr-2 rounded-lg border border-border bg-card/80 text-base md:text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
