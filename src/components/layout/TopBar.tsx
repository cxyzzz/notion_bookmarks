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
      <div className="flex h-full items-center gap-3 px-4">
        <div className="hidden lg:flex items-center gap-2 shrink-0 w-[268px]">
          <Rocket className="w-5 h-5 text-foreground" />
          <span className="neon-title truncate">{siteTitle}</span>
        </div>
        <div className="flex-1 flex justify-center lg:justify-start">
          <SearchBox />
        </div>
        {showThemeSwitcher !== 'false' && (
          <div className="shrink-0 lg:hidden">
            <ThemeSwitcher />
          </div>
        )}
      </div>
    </header>
  );
}
