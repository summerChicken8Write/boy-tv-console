'use client';

import { create } from 'zustand';

// 获取存储对象（安全地处理服务端渲染）
const getStorage = () => {
  if (typeof window !== 'undefined') {
    return localStorage; // 使用 localStorage（持久化）
    // 如果需要更安全（标签页关闭后清除），可以改为 sessionStorage
  }
  return null;
};

// 从存储读取初始 token
const getInitialToken = () => {
  const storage = getStorage();
  if (storage) {
    return storage.getItem('token');
  }
  return null;
};

// 从存储读取初始用户信息
const getInitialUser = () => {
  const storage = getStorage();
  if (storage) {
    const userStr = storage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
  }
  return null;
};

export const useAuthStore = create((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  init: () => {
    const token = getInitialToken();
    const user = getInitialUser();
    set({
      token,
      user,
      isAuthenticated: !!token,
    });
  },
  login: (token, user) => {
    const storage = getStorage();
    if (storage) {
      storage.setItem('token', token);
      storage.setItem('user', JSON.stringify(user));
    }
    set({
      token,
      user,
      isAuthenticated: true,
    });
  },
  logout: () => {
    const storage = getStorage();
    if (storage) {
      storage.removeItem('token');
      storage.removeItem('user');
    }
    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
  },
  setUser: (user) => {
    const storage = getStorage();
    if (storage) {
      storage.setItem('user', JSON.stringify(user));
    }
    set({ user });
  },
}));

