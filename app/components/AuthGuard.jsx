'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '../store/authStore';
import { Spin } from 'antd';

/**
 * 路由保护组件
 * 检查用户是否已登录，未登录则重定向到登录页
 */
export default function AuthGuard({ children }) {
  const { isAuthenticated, init } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 初始化时从 sessionStorage 读取认证信息
    init();
    
    // 排除登录页和公开页面
    const publicPaths = ['/login'];
    const isPublicPath = publicPaths.includes(pathname);

    // 检查认证状态
    const checkAuth = () => {
      const { isAuthenticated: authStatus } = useAuthStore.getState();
      if (!authStatus && !isPublicPath) {
        // 保存当前路径，登录后可以跳转回来
        const redirect = encodeURIComponent(pathname);
        router.push(`/login?redirect=${redirect}`);
      } else {
        setLoading(false);
      }
    };

    // 稍微延迟，确保 init 完成
    const timer = setTimeout(checkAuth, 50);
    return () => clearTimeout(timer);
  }, [pathname, router, init]);

  // 如果是登录页，直接显示
  if (pathname === '/login') {
    return <>{children}</>;
  }

  // 如果未登录，显示加载中（实际会重定向）
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  // 如果已登录，显示子组件
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  return <>{children}</>;
}

