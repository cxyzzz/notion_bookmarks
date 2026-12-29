// src/app/page.tsx
import LinkContainer from '@/components/layout/LinkContainer';
import Navigation from '@/components/layout/Navigation';
import { getLinks, getCategories, getWebsiteConfig } from '@/lib/notion';
import Footer from '@/components/layout/Footer';
import React from 'react';
import HomeWidgets from '@/components/widgets/HomeWidgets';
import TopBar from '@/components/layout/TopBar';

// Optimize revalidation
export const revalidate = 43200;

export default async function HomePage() {
  // 获取数据 - Parallel Fetching
  const [notionCategories, links, config] = await Promise.all([
    getCategories(),
    getLinks(),
    getWebsiteConfig(),
  ]);

  // 获取启用的分类名称集合
  const enabledCategories = new Set(notionCategories.map(cat => cat.name));

  // 处理链接数据，只保留启用分类中的链接
  const processedLinks = links
    .map(link => ({
      ...link,
      category1: link.category1 || '未分类',
      category2: link.category2 || '默认'
    }))
    .filter(link => enabledCategories.has(link.category1));

  // 获取有链接的分类集合
  const categoriesWithLinks = new Set(processedLinks.map(link => link.category1));

  // 过滤掉没有链接的分类
  const activeCategories = notionCategories.filter(category => 
    categoriesWithLinks.has(category.name)
  );

  // 为 Notion 分类添加子分类信息
  const categoriesWithSubs = activeCategories.map(category => {
    const subCategories = new Set(
      processedLinks
        .filter(link => link.category1 === category.name)
        .map(link => link.category2)
    );

    return {
      ...category,
      subCategories: Array.from(subCategories).map(subCat => ({
        id: subCat.toLowerCase().replace(/\s+/g, '-'),
        name: subCat
      }))
    };
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* 固定顶栏：移动/PC 共用的搜索框 */}
      <TopBar siteTitle={config.SITE_TITLE} showThemeSwitcher={config.SHOW_THEME_SWITCHER} />
      {/* 移动端：Navigation 会渲染自己的 fixed 分类导航；PC 端由 aside 控制显隐 */}
      <div className="lg:hidden">
        <Navigation categories={categoriesWithSubs} config={config} />
      </div>
      {/* PC端侧边栏导航 */}
      <aside className="fixed left-0 w-[300px] z-20 hidden lg:block pb-24" style={{ top: 'var(--topbar-height)', height: 'calc(100vh - var(--topbar-height))' }}>
        <Navigation categories={categoriesWithSubs} config={config} />
      </aside>
      <main id="main-content" tabIndex={-1} className="ml-0 lg:ml-[300px] min-h-screen flex flex-col outline-none" style={{ paddingTop: 'var(--main-top-padding)' }}>
        {config.WIDGET_CONFIG && (
          <div className="w-full">
              <HomeWidgets config={config} />
          </div>
        )}
        <div className="flex-1 w-full min-w-0 overflow-x-hidden px-4 py-4 pb-24">
          <LinkContainer 
            initialLinks={processedLinks} 
            enabledCategories={enabledCategories}
            categories={activeCategories}
          />
        </div>
      </main>
      <Footer config={config} className="fixed left-0 right-0 bottom-0 z-30" />
    </div>
  );
}