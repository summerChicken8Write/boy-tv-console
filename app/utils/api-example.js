/**
 * API 使用示例
 * 展示如何在组件中使用 API 工具
 */

import { get, post, put, del } from './api';
import { ANIME_API, AUTH_API } from '../config/api';

// ========== 认证相关 API 示例 ==========

// 登录
export const loginApi = async (username, password) => {
  return post(
    AUTH_API.LOGIN,
    { username, password },
    { requireAuth: false } // 登录接口不需要 token
  );
};

// 获取用户信息
export const getUserProfile = async () => {
  return get(AUTH_API.PROFILE);
};

// ========== 动画相关 API 示例 ==========

// 获取动画列表
export const getAnimeList = async (params) => {
  return get(ANIME_API.LIST, params);
};

// 获取动画详情
export const getAnimeDetail = async (id) => {
  return get(ANIME_API.DETAIL(id));
};

// 创建动画
export const createAnime = async (data) => {
  return post(ANIME_API.CREATE, data);
};

// 更新动画
export const updateAnime = async (id, data) => {
  return put(ANIME_API.UPDATE(id), data);
};

// 删除动画
export const deleteAnime = async (id) => {
  return del(ANIME_API.DELETE(id));
};

// 获取动画的剧集列表
export const getEpisodes = async (animeId) => {
  return get(ANIME_API.EPISODES(animeId));
};

// 创建剧集
export const createEpisode = async (animeId, data) => {
  return post(ANIME_API.CREATE_EPISODE(animeId), data);
};

// 更新剧集
export const updateEpisode = async (animeId, episodeId, data) => {
  return put(ANIME_API.UPDATE_EPISODE(animeId, episodeId), data);
};

// 删除剧集
export const deleteEpisode = async (animeId, episodeId) => {
  return del(ANIME_API.DELETE_EPISODE(animeId, episodeId));
};

// ========== 在组件中使用示例 ==========

/*
// 在组件中使用：
import { getAnimeList, createAnime } from '@/utils/api-example';
import { message } from 'antd';

const MyComponent = () => {
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    try {
      const data = await getAnimeList({ page: 1, pageSize: 10 });
      console.log('动画列表:', data);
    } catch (error) {
      message.error(error?.message || '获取失败');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (values) => {
    try {
      await createAnime(values);
      message.success('创建成功');
    } catch (error) {
      message.error(error?.message || '创建失败');
    }
  };

  return <div>...</div>;
};
*/

