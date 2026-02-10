/**
 * API 接口地址配置
 * 将请求地址集中管理，便于维护和修改
 */

// 根据环境变量获取 API 基础地址
// 本地开发：http://localhost:8080
// 线上环境：通过 NEXT_PUBLIC_API_BASE_URL 配置（待定）
const getApiBaseUrl = () => {
  // 如果设置了环境变量，优先使用环境变量
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    return process.env.NEXT_PUBLIC_API_BASE_URL;
  }
  
  // 默认使用本地开发环境
  return 'http://124.70.95.93:9000';
};

export const API_BASE_URL = getApiBaseUrl();

const PREFIX = '/api';
const API_VERSION = 'v1';
const API_PREFIX = `${PREFIX}/${API_VERSION}`;

// 认证相关接口
export const AUTH_API = {
  LOGIN: `${API_PREFIX}/auth/login`,
  LOGOUT: `${API_PREFIX}/auth/logout`, // TODO: 确认后端退出登录接口路径
  PROFILE: `${API_PREFIX}/auth/profile`, // TODO: 确认后端获取用户信息接口路径
  REFRESH_TOKEN: `${API_PREFIX}/auth/refresh`, // TODO: 确认后端刷新 token 接口路径
};

// 动画相关接口
export const ANIME_API = {
  LIST: `${API_PREFIX}/animes`, // 获取动画列表
  DETAIL: (id) => `${API_PREFIX}/animes/${id}`, // 获取动画详情
  CREATE: `${API_PREFIX}/animes`, // 创建动画
  UPDATE: (id) => `${API_PREFIX}/animes/${id}`, // 更新动画
  DELETE: (id) => `${API_PREFIX}/animes/${id}`, // 删除动画
  EPISODES: `${API_PREFIX}/episodes`, // 获取动画的剧集列表（使用查询参数 animeId）
  EPISODE_DETAIL: (animeId, episodeId) => `${API_PREFIX}/animes/${animeId}/episodes/${episodeId}`, // 获取剧集详情
  CREATE_EPISODE: `${API_PREFIX}/episodes`, // 创建剧集
  UPDATE_EPISODE: (episodeId) => `${API_PREFIX}/episodes/${episodeId}`, // 更新剧集
  DELETE_EPISODE: (episodeId) => `${API_PREFIX}/episodes/${episodeId}`, // 删除剧集
};

// 导出所有 API 配置
export const API_ENDPOINTS = {
  AUTH: AUTH_API,
  ANIME: ANIME_API,
};

