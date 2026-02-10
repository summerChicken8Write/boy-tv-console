'use client';

import { useState, useEffect } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '../store/authStore';
import { post } from '../utils/api';
import { AUTH_API } from '../config/api';

export default function LoginClient() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated } = useAuthStore();
  const [form] = Form.useForm();

  // 如果已登录，重定向到首页或原访问页面
  useEffect(() => {
    if (isAuthenticated) {
      const redirect = searchParams.get('redirect') || '/';
      router.push(redirect);
    }
  }, [isAuthenticated, router, searchParams]);

  const handleSubmit = async (values) => {
    setLoading(true);

    try {
      // 调用真实后端登录接口
      // API 工具会自动解析 { code: 200, data: { token } } 格式，返回 data 部分
      const response = await post(
        AUTH_API.LOGIN,
        {
          username: values.username,
          password: values.password,
        },
        { requireAuth: false } // 登录接口不需要 token
      );

      // 后端只返回 token，用户信息使用用户名作为临时数据
      // TODO: 如果需要用户详细信息，可以调用获取用户信息的接口
      const userData = {
        id: values.username,
        name: values.username,
        avatar: undefined,
      };

      // 保存 token 和用户信息
      login(response?.token, userData);

      message.success('登录成功');

      // 跳转到原访问页面或首页
      const redirect = searchParams.get('redirect') || '/';
      router.push(redirect);
    } catch (error) {
      console.error('登录失败:', error);
      message.error(error?.message || '登录失败，请检查用户名和密码');
    } finally {
      setLoading(false);
    }
  };

  // 如果已登录，显示加载中
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#667eea] to-[#764ba2] p-5">
      <Card className="w-full max-w-[400px] shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
        <div className="text-center mb-8">
          <h1 className="text-[28px] font-bold m-0 text-[#1890ff]">动画管理后台</h1>
          <p className="text-[#666] mt-2">请登录您的账户</p>
        </div>

        <Form form={form} name="login" onFinish={handleSubmit} autoComplete="off" size="large">
          <Form.Item
            name="username"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 3, message: '用户名至少3个字符' },
            ]}
          >
            <Input
              prefix={<UserOutlined style={{ color: 'white' }} />}
              placeholder="用户名"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password
              prefix={<LockOutlined style={{ color: 'white' }} />}
              placeholder="密码"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              className="h-11 text-base"
            >
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}


