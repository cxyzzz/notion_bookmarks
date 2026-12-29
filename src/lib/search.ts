import type { Link } from '@/types';

/** 归一化搜索词：转小写并去掉首尾空白 */
export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

/**
 * 按名称、描述、网址、分类、标签过滤链接。
 * 多关键词（空格分隔）需全部命中（AND），单个词做子串匹配。
 */
export function filterLinks(links: Link[], query: string): Link[] {
  const normalized = normalizeQuery(query);
  if (!normalized) return links;

  const terms = normalized.split(/\s+/).filter(Boolean);

  return links.filter((link) => {
    const haystack = [
      link.name,
      link.desc,
      link.url,
      link.category1,
      link.category2,
      ...link.tags,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}
