'use client';

import { Form, Input, InputNumber, Button, Space } from 'antd';

export default function EpisodeForm({ episode, onSubmit, onCancel }) {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      onSubmit(values);
    } catch (error) {
      console.error('表单验证失败:', error);
    }
  };

  const onValuesChange = (changedValues) => {
    if (changedValues.playUrl) {
      let url = changedValues.playUrl.trim();
      try {
        const parser = new DOMParser();
        const frameDom = parser.parseFromString(url, 'text/html').querySelector('iframe');

        url = frameDom?.src || url;
        if (url?.startsWith('http://')) {
          url = url.replace('http://', 'https://');
        }
      } catch (error) {
        console.error('格式化失败', error);
      } finally {
        form.setFieldsValue({ playUrl: url });
      }
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={episode ? {
        name: episode.name,
        playUrl: episode.playUrl,
        episodeNum: episode.episodeNum,
        description: episode.description || '',
      } : {}}
      onValuesChange={onValuesChange}
    >
      <Form.Item
        label="剧集名称"
        name="name"
        rules={[{ required: true, message: '请输入剧集名称' }]}
      >
        <Input placeholder="请输入剧集名称" allowClear />
      </Form.Item>

      <Form.Item
        label="集数"
        name="episodeNum"
        rules={[{ required: true, message: '请输入集数'}]}
      >
        <InputNumber min={1} placeholder="请输入集数" style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        label="播放链接"
        name="playUrl"
        rules={[
          { required: true, message: '请输入播放链接' },
        ]}
      >
        <Input placeholder="请输入播放链接URL" allowClear />
      </Form.Item>

      <Form.Item
        label="描述"
        name="description"
      >
        <Input.TextArea 
          rows={3} 
          placeholder="请输入剧集描述"
          maxLength={200}
          showCount
          allowClear
        />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" onClick={handleSubmit}>
            {episode ? '更新' : '创建'}
          </Button>
          <Button onClick={onCancel}>取消</Button>
        </Space>
      </Form.Item>
    </Form>
  );
}

