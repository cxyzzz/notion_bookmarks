'use client';

import { create } from 'zustand';

interface SearchState {
  query: string;
  setQuery: (query: string) => void;
}

/** 顶栏输入框与内容区结果列表共享的搜索状态 */
export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  setQuery: (query) => set({ query }),
}));
