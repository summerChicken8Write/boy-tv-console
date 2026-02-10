'use client';

import { useState } from 'react';
import { Table, Button, Space, Modal, Tag, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useRequest, useAntdTable } from 'ahooks';
import Layout from './components/Layout';
import AnimeForm from './components/AnimeForm';
import { useRouter } from 'next/navigation';
import { getAnimeList, createAnime, updateAnime, deleteAnime } from './services/animeService';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnime, setEditingAnime] = useState(undefined);
  const router = useRouter();

  // 使用 useAntdTable 处理列表分页
  const { tableProps, refresh } = useAntdTable(
    async ({ current, pageSize }) => {
      const data = await getAnimeList({ page: current, pageSize });
      return {
        list: data.list || [],
        total: data.total || 0,
      };
    },
    {
      defaultPageSize: 10,
    }
  );

  // 使用 useRequest 处理创建动画
  const { run: runCreate } = useRequest(createAnime, {
    manual: true,
    onSuccess: () => {
      message.success('创建成功');
      setIsModalOpen(false);
      setEditingAnime(undefined);
      refresh();
    },
    onError: (error) => {
      console.error('创建失败:', error);
      message.error('创建失败');
    },
  });

  // 使用 useRequest 处理更新动画
  const { run: runUpdate } = useRequest(
    ({ id, data }) => updateAnime(id, data),
    {
      manual: true,
      onSuccess: () => {
        message.success('更新成功');
        setIsModalOpen(false);
        setEditingAnime(undefined);
        refresh();
      },
      onError: (error) => {
        console.error('更新失败:', error);
        message.error('更新失败');
      },
    }
  );

  // 使用 useRequest 处理删除动画
  const { run: runDelete } = useRequest(deleteAnime, {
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
    setEditingAnime(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (anime) => {
    setEditingAnime(anime);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    runDelete(String(id));
  };

  const handleSubmit = (values) => {
    if (editingAnime?.id) {
      // 更新动画
      runUpdate({ id: String(editingAnime.id), data: values });
    } else {
      // 创建动画
      runCreate(values);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingAnime(undefined);
  };

  const handleManageEpisodes = (animeId) => {
    router.push(`/anime/episodes?animeId=${encodeURIComponent(String(animeId))}`);
  };

  const columns = [
    {
      title: '动画名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: '剧集数',
      dataIndex: 'episodeCount',
      key: 'episodeCount',
      width: 100,
      render: (episodeCount) => (
        <Tag color="blue">
          {episodeCount || 0} 集
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 322,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<PlayCircleOutlined />}
            onClick={() => handleManageEpisodes(record.id)}
          >
            管理剧集
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个动画吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
            >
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
        <div className="mb-4 flex justify-between items-center">
          <h1 className="m-0 text-2xl font-bold">动画管理</h1>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加动画
          </Button>
        </div>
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
        <Modal
          title={editingAnime?.id ? '编辑动画' : '添加动画'}
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null}
          width={600}
          key={editingAnime?.id}
        >
          <AnimeForm
            anime={editingAnime}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </Modal>
      </div>
    </Layout>
  );
}

