/**
 * 动画相关 API 服务
 * 封装所有动画相关的 API 调用
 */

import { get, post, put, del } from '../utils/api';
import { ANIME_API } from '../config/api';

/**
 * 获取动画列表
 * 支持分页参数：page, pageSize
 * 后端返回格式：{ code: 200, data: { list: Anime[], total: number, page: number, pageSize: number } }
 */
export const getAnimeList = async (params = {}) => {
  const { page = 1, pageSize = 10, ...otherParams } = params;
  const response = await get(ANIME_API.LIST, {
    page,
    pageSize,
    ...otherParams,
  });
  
  // 返回完整的分页数据
  return {
    list: response?.list || [],
    total: response?.total || 0,
    page: response?.page || page,
    pageSize: response?.pageSize || pageSize,
  };
};

/**
 * 获取动画详情
 */
export const getAnimeDetail = async (id) => {
  return get(ANIME_API.DETAIL(id));
};

/**
 * 创建动画
 */
export const createAnime = async (data) => {
  return post(ANIME_API.CREATE, data);
};

/**
 * 更新动画
 */
export const updateAnime = async (id, data) => {
  return put(ANIME_API.UPDATE(id), data);
};

/**
 * 删除动画
 */
export const deleteAnime = async (id) => {
  return del(ANIME_API.DELETE(id));
};

/**
 * 获取动画的剧集列表
 * 后端接口：GET /api/v1/episodes?animeId={animeId}
 */
export const getEpisodes = async (animeId) => {
  return get(ANIME_API.EPISODES, { animeId: Number(animeId) });
};

/**
 * 获取剧集详情
 */
export const getEpisodeDetail = async (animeId, episodeId) => {
  return get(ANIME_API.EPISODE_DETAIL(animeId, episodeId));
};

/**
 * 创建剧集
 * 后端接口：POST /api/v1/episodes
 * 请求体需要包含：name, cover, description, animeId, EpisodeNum, playUrl
 */
export const createEpisode = async (animeId, data) => {
  // 将前端字段映射为后端字段
  const requestData = {
    name: data.name,
    cover: data.cover,
    description: data.description || '',
    animeId: Number(animeId),
    episodeNum: data.episodeNum,
    playUrl: data.playUrl,
  };
  return post(ANIME_API.CREATE_EPISODE, requestData);
};

/**
 * 更新剧集
 */
export const updateEpisode = async (animeId, episodeId, data) => {
  // 将前端字段映射为后端字段
  const requestData = {
    name: data.name,
    cover: data.cover,
    description: data.description || '',
    animeId: Number(animeId),
    episodeNum: data.episodeNum,
    playUrl: data.playUrl,
  };
  return put(ANIME_API.UPDATE_EPISODE(episodeId), requestData);
};

/**
 * 删除剧集
 */
export const deleteEpisode = async (animeId, episodeId) => {
  return del(ANIME_API.DELETE_EPISODE(episodeId));
};

