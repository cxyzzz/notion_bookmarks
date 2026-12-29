'use client';

import { useEffect } from 'react';
import { useTheme } from 'next-themes';
import { getThemeMode } from '@/themes/registry';

/** 让原生控件与 meta color-scheme 跟随当前主题明暗 */
export default function ColorSchemeSync() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const scheme = getThemeMode(resolvedTheme || '') === 'dark' ? 'dark' : 'light';
    document.documentElement.style.colorScheme = scheme;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'color-scheme';
      document.head.appendChild(meta);
    }
    meta.content = scheme;
  }, [resolvedTheme]);

  return null;
}
