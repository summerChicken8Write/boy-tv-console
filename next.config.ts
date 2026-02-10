import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 启用静态导出
  output: 'export',
  // 禁用图片优化（静态导出不支持）
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i0.hdslb.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.hdslb.com',
        pathname: '/**',
      },
      // 可以根据需要添加更多图片域名
    ],
  },
  // 确保动态路由在客户端正常工作
  trailingSlash: false,
};

export default nextConfig;
