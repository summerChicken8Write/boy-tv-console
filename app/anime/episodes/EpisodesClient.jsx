'use client';

import { useState } from 'react';
import { Table, Button, Space, Modal, message, Spin, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useRequest, useAntdTable } from 'ahooks';
import Layout from '../../components/Layout';
import EpisodeForm from '../../components/EpisodeForm';
import { useRouter, useSearchParams } from 'next/navigation';
import { getEpisodes, createEpisode, updateEpisode, deleteEpisode } from '../../services/animeService';

export default function EpisodesClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const animeId = searchParams.get('animeId');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEpisode, setEditingEpisode] = useState(undefined);

  // 使用 useAntdTable 处理列表分页（后端当前返回全量列表，这里交给 Table 做前端分页）
  const { tableProps, refresh } = useAntdTable(
    async () => {
      const list = (await getEpisodes(animeId)) || [];
      return {
        list,
        total: list.length,
      };
    },
    {
      defaultPageSize: 10,
      ready: !!animeId,
      refreshDeps: [animeId],
      onError: (error) => {
        console.error('获取剧集列表失败:', error);
        message.error('获取剧集列表失败');
      },
    }
  );

  const { run: runCreate, loading: createLoading } = useRequest((data) => createEpisode(animeId, data), {
    manual: true,
    onSuccess: () => {
      message.success('创建成功');
      setIsModalOpen(false);
      setEditingEpisode(undefined);
      refresh();
    },
    onError: (error) => {
      console.error('创建失败:', error);
      message.error('创建失败');
    },
  });

  const { run: runUpdate, loading: updateLoading } = useRequest(
    ({ episodeId, data }) => updateEpisode(animeId, episodeId, data),
    {
      manual: true,
      onSuccess: () => {
        message.success('更新成功');
        setIsModalOpen(false);
        setEditingEpisode(undefined);
        refresh();
      },
      onError: (error) => {
        console.error('更新失败:', error);
        message.error('更新失败');
      },
    }
  );

  const { run: runDelete, loading: deleteLoading } = useRequest((episodeId) => deleteEpisode(animeId, episodeId), {
    manual: true,
    onSuccess: () => {
      message.success('删除成功');
      refresh();
    },
    onError: (error) => {
      console.error('删除失败:', error);
      message.error('删除失败');
    },
  });

  const handleAdd = () => {
    setEditingEpisode(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (episode) => {
    setEditingEpisode(episode);
    setIsModalOpen(true);
  };

  const handleSubmit = (values) => {
    if (!animeId) {
      message.error('缺少 animeId 参数');
      return;
    }

    if (editingEpisode?.id) {
      runUpdate({ episodeId: editingEpisode.id, data: values });
    } else {
      runCreate(values);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingEpisode(undefined);
  };

  const columns = [
    { title: '剧集名称', dataIndex: 'name', key: 'name' },
    {
      title: '集数',
      dataIndex: 'episodeNum',
      key: 'episodeNum',
      width: 80,
      render: (_, record) => record.episodeNum || 0,
      sorter: (a, b) => (a.episodeNum || 0) - (b.episodeNum || 0),
    },
    {
      title: '播放链接',
      dataIndex: 'playUrl',
      key: 'playUrl',
      ellipsis: true,
      render: (url) => (
        <a href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 194,
      render: (_, record) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个剧集吗？"
            onConfirm={() => runDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" icon={<DeleteOutlined />} danger>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Layout>
      <div>
        <Button type="link" icon={<ArrowLeftOutlined />} onClick={() => router.push('/')} className="p-0">
          返回动画列表
        </Button>

        <div className="mb-4 flex justify-between items-center">
          <h1 className="m-0 text-2xl font-bold">剧集管理</h1>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd} disabled={!animeId}>
            添加剧集
          </Button>
        </div>

        {!animeId ? (
          <div className="text-gray-500">缺少 animeId 参数，请从“动画列表 → 管理剧集”进入。</div>
        ) : (
          <Spin spinning={tableProps.loading || createLoading || updateLoading || deleteLoading}>
            <Table
              {...tableProps}
              columns={columns}
              rowKey={(record) => String(record?.id)}
              pagination={{
                ...tableProps.pagination,
                showSizeChanger: true,
                showTotal: (total) => `共 ${total} 条记录`,
                pageSizeOptions: ['10', '20', '50', '100'],
              }}
            />
          </Spin>
        )}

        <Modal
          title={editingEpisode?.id ? '编辑剧集' : '添加剧集'}
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null}
          width={600}
          destroyOnHidden
        >
          <EpisodeForm episode={editingEpisode} onSubmit={handleSubmit} onCancel={handleCancel} />
        </Modal>
      </div>
    </Layout>
  );
}


