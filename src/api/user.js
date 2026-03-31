import request from '@/utils/request';

/**
 * 用户管理接口
 */
export const userLogin = (data) => {
  return request({
    url: '/user/login',
    method: 'post',
    data,
  });
};

export const userLogout = () => {
  return request({
    url: '/user/logout',
    method: 'get',
  });
};

export const getLoginUserInfo = () => {
  return request({
    url: '/user/info/get',
    method: 'get',
  });
};

export const listUserVOByPage = (data) => {
  return request({
    url: '/user/list/page/vo',
    method: 'post',
    data,
  });
};

export const userRegister = (data) => {
  return request({
    url: '/user/register',
    method: 'post',
    data,
  });
};

export const sendVerifyMail = (data) => {
  return request({
    url: '/user/verifyCode',
    method: 'post',
    data,
  });
};

export const getUserById = (id) => {
  return request({
    url: '/user/get',
    method: 'get',
    params: { id },
  });
};

export const getUserVOById = (id) => {
  return request({
    url: '/user/get/vo',
    method: 'get',
    params: { id },
  });
};
