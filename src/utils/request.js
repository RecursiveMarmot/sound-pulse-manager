import axios from 'axios';
import { message } from 'ant-design-vue';

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Request interceptor
request.interceptors.request.use(
  (config) => {
    // Add token or other headers here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
request.interceptors.response.use(
  (response) => {
    const { data } = response;
    // Standard response structure: { code: 0, data: ..., message: ... }
    if (data.code === 0) {
      return data.data;
    } else {
      message.error(data.message || 'Error');
      return Promise.reject(new Error(data.message || 'Error'));
    }
  },
  (error) => {
    message.error(error.message || 'System Error');
    return Promise.reject(error);
  }
);

export default request;
