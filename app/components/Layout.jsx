'use client';

import { Layout as AntLayout, Menu, Avatar, Dropdown, Space, message } from 'antd';
import {
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { useState, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '../store/authStore';

const { Header, Sider, Content } = AntLayout;

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  // 当前登录用户
  const currentUser = user || {
    name: '管理员',
    avatar: null,
  };

  // 菜单配置
  const menuItems = [
    {
      key: '/',
      icon: <VideoCameraOutlined style={{ color: 'white' }} />,
      label: '动画管理',
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      label: '个人资料',
    },
    {
      key: 'logout',
      label: '退出登录',
    },
  ];

  // 根据当前路径计算选中的菜单项
  const selectedKeys = useMemo(() => {
    // 如果是首页，选中 '/'
    if (pathname === '/') {
      return ['/'];
    }
    // 如果是动画详情页，也选中动画管理
    if (pathname.startsWith('/anime/')) {
      return ['/'];
    }
    // 其他情况直接使用 pathname
    return [pathname];
  }, [pathname]);

  const handleMenuClick = ({ key }) => {
    router.push(key);
  };

  const handleUserMenuClick = ({ key }) => {
    if (key === 'logout') {
      // 处理退出登录
      logout();
      message.success('已退出登录');
      router.push('/login');
    } else if (key === 'profile') {
      // 处理个人资料（可以后续实现）
      message.info('个人资料功能开发中');
    }
  };

  return (
    <AntLayout className="min-h-screen">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="overflow-auto h-screen fixed left-0 top-0 bottom-0"
      >
        <div className={`
          h-16 m-4 bg-white/20 rounded-md flex items-center justify-center text-white font-bold
          ${collapsed ? 'text-base' : 'text-lg'}
        `}>
          {collapsed ? 'TV' : '动画管理'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selectedKeys}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <AntLayout className={`transition-all duration-200`}>
        <Header className="px-6 bg-white flex items-center justify-between shadow-sm">
          <div
            className="text-lg cursor-pointer"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <MenuUnfoldOutlined style={{ color: 'white' }} /> : <MenuFoldOutlined style={{ color: 'white' }} />}
          </div>
          <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenuClick }} placement="bottomRight">
            <Space className="cursor-pointer">
              <Avatar
                src={currentUser.avatar}
                icon={!currentUser.avatar && <UserOutlined style={{ color: 'white' }} />}
              />
              <span>{currentUser.name}</span>
            </Space>
          </Dropdown>
        </Header>
        <Content className="my-6 mx-4 p-6 bg-white min-h-[280px]">
          {children}
        </Content>
      </AntLayout>
    </AntLayout>
  );
}

