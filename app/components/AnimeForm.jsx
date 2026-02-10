'use client';

import { Form, Input, Button, message, Space } from 'antd';

export default function AnimeForm({ anime, onSubmit, onCancel }) {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      onSubmit(values);
      message.success(anime ? '更新成功' : '创建成功');
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={anime ? {
        name: anime.name,
        description: anime.description,
      } : {}}
    >
      <Form.Item
        label="动画名称"
        name="name"
        rules={[{ required: true, message: '请输入动画名称' }]}
      >
        <Input placeholder="请输入动画名称" allowClear />
      </Form.Item>

      <Form.Item
        label="描述"
        name="description"
      >
        <Input.TextArea 
          rows={4} 
          placeholder="请输入动画描述"
          maxLength={200}
          showCount
          allowClear
        />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" onClick={handleSubmit}>
            {anime ? '更新' : '创建'}
          </Button>
          <Button onClick={onCancel}>取消</Button>
        </Space>
      </Form.Item>
    </Form>
  );
}

