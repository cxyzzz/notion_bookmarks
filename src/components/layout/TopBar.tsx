'use client';

import React from 'react';
import { Rocket } from 'lucide-react';
import SearchBox from '@/components/layout/SearchBox';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';

interface TopBarProps {
  siteTitle?: string;
  showThemeSwitcher?: string;
}

/** 固定在最顶部的工具栏，桌面与移动端共用同一个搜索框 */
export default function TopBar({ siteTitle = '', showThemeSwitcher }: TopBarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur border-b"
      style={{ height: 'var(--topbar-height)' }}
      data-topbar
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
      >
        跳到主内容
      </a>
      <div className="flex h-full items-center gap-3 px-4">
        {/* 标题两端都可见；移动端允许收缩让位给搜索框，桌面固定宽度与侧栏对齐 */}
        <div className="flex items-center gap-2 min-w-0 max-w-[38%] sm:max-w-none lg:w-[268px] lg:shrink-0">
          <Rocket className="w-5 h-5 shrink-0 text-foreground" />
          <h1 className="neon-title text-base font-semibold text-foreground whitespace-nowrap truncate">
            {siteTitle}
          </h1>
        </div>
        <div className="flex-1 min-w-0 flex justify-center lg:justify-start">
          <SearchBox />
        </div>
        {showThemeSwitcher !== 'false' && (
          <div className="shrink-0">
            <ThemeSwitcher />
          </div>
        )}
      </div>
    </header>
  );
}
