/**
 * API 请求工具
 * 统一处理请求方法、token 管理、错误处理等
 */

import { useAuthStore } from '../store/authStore';
import { API_BASE_URL } from '../config/api';

// 错误类
export class ApiError extends Error {
  constructor(code, message, data) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.data = data;
  }
}

/**
 * 获取认证 token
 * 从 localStorage 读取（与 authStore 保持一致）
 */
const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

/**
 * 构建请求 URL（处理查询参数）
 */
const buildUrl = (url, params) => {
  if (!params || Object.keys(params).length === 0) {
    return url.startsWith('http') ? url : `${API_BASE_URL}${url}`;
  }

  const queryString = new URLSearchParams(
    Object.entries(params).reduce((acc, [key, value]) => {
      if (value !== undefined && value !== null) {
        acc[key] = String(value);
      }
      return acc;
    }, {})
  ).toString();

  const baseUrl = url.startsWith('http') ? url : `${API_BASE_URL}${url}`;
  return `${baseUrl}${queryString ? `?${queryString}` : ''}`;
};

/**
 * 构建请求头
 */
const buildHeaders = (config) => {
  const headers = {
    'Content-Type': 'application/json',
    ...config.headers,
  };

  // 如果需要认证，添加 token
  if (config.requireAuth !== false) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
};

/**
 * 处理响应
 */
const handleResponse = async (response) => {
  // 处理 401 未授权
  if (response.status === 401) {
    const authStore = useAuthStore.getState();
    authStore.logout();
    
    // 如果在浏览器环境，跳转到登录页
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    
    throw new ApiError(401, '未授权，请重新登录');
  }
  
  // 处理其他错误状态
  if (!response.ok) {
    let errorMessage = `请求失败: ${response.status} ${response.statusText}`;
    let errorData = null;

    try {
      const errorJson = await response.json();
      errorMessage = errorJson.message || errorMessage;
      errorData = errorJson.data;
    } catch {
      // 如果响应不是 JSON，使用默认错误信息
    }

    throw new ApiError(response.status, errorMessage, errorData);
  }

  // 解析响应数据
  // 后端返回格式：{ code: 200, message: "success", data: {...} }
  try {
    const data = await response.json();
    // 根据后端返回的数据结构处理
    // 后端统一返回 { code, message, data } 格式
    if (data && typeof data === 'object' && 'code' in data) {
      // 成功状态码为 200
      if (data.code === 200) {
        return data.data;
      } else {
        // 错误情况，抛出异常
        throw new ApiError(data.code, data.message || '请求失败', data.data);
      }
    }
    
    // 如果后端直接返回数据（不是包装格式），直接返回
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // 如果响应不是 JSON，尝试返回文本
    const text = await response.text();
    return text;
  }
};

/**
 * 通用请求方法
 */
export const request = async (url, config = {}) => {
  const {
    method = 'GET',
    body,
    params,
    requireAuth = true,
    headers: customHeaders,
  } = config;

  const requestUrl = buildUrl(url, params);
  const headers = buildHeaders({ ...config, requireAuth });

  const requestConfig = {
    method,
    headers,
  };

  // 添加请求体（GET 请求不需要）
  if (body && method !== 'GET') {
    if (body instanceof FormData) {
      // FormData 不需要设置 Content-Type，浏览器会自动设置
      requestConfig.body = body;
      // 删除 Content-Type，让浏览器自动设置
      delete headers['Content-Type'];
    } else {
      requestConfig.body = JSON.stringify(body);
    }
  }

  try {
    const response = await fetch(requestUrl, requestConfig);
    return await handleResponse(response);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // 网络错误或其他错误
    throw new ApiError(0, error instanceof Error ? error.message : '网络请求失败');
  }
};

/**
 * 便捷方法：GET 请求
 */
export const get = (url, params, config) => {
  return request(url, { ...config, method: 'GET', params });
};

/**
 * 便捷方法：POST 请求
 */
export const post = (url, body, config) => {
  return request(url, { ...config, method: 'POST', body });
};

/**
 * 便捷方法：PUT 请求
 */
export const put = (url, body, config) => {
  return request(url, { ...config, method: 'PUT', body });
};

/**
 * 便捷方法：PATCH 请求
 */
export const patch = (url, body, config) => {
  return request(url, { ...config, method: 'PATCH', body });
};

/**
 * 便捷方法：DELETE 请求
 */
export const del = (url, params, config) => {
  return request(url, { ...config, method: 'DELETE', params });
};

