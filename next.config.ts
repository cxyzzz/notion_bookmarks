import type { NextConfig } from "next";

// 静态导出（GitHub Actions 构建时置 STATIC_EXPORT=1）；本地 Vercel/next dev 不受影响
const staticExport = process.env.STATIC_EXPORT === '1';
// GitHub Pages 项目页挂在 /<repo> 下；自定义域名时留空即可
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const config: NextConfig = {
  ...(staticExport ? { output: 'export' as const } : {}),
  basePath,
  assetPrefix: basePath,
  // 让每个页面导出成 目录/index.html，兼容 GitHub Pages 的 URL 解析
  trailingSlash: true,

  images: {
    // 禁用图片优化以避免付费服务
    unoptimized: true,
  },

  // 优化资源加载
  experimental: {
    optimizeCss: true,
  },
  // 优化预加载
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
};

export default config;