import request from '@/utils/request';

/**
 * 歌曲管理接口
 */
export const addSong = (formData) => {
  return request({
    url: '/song/add',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const updateSong = (data) => {
  return request({
    url: '/song/update',
    method: 'post',
    data,
  });
};

export const deleteSong = (id) => {
  return request({
    url: '/song/delete',
    method: 'post',
    data: { id },
  });
};

export const listSongVOByPage = (data) => {
  return request({
    url: '/song/list/page/vo',
    method: 'post',
    data,
  });
};

export const getSongVOById = (id) => {
  return request({
    url: '/song/get/vo',
    method: 'get',
    params: { id },
  });
};

/**
 * 用户-歌曲关系管理
 */
export const addUserSong = (data) => {
  return request({
    url: '/userSong/add',
    method: 'post',
    data,
  });
};

export const deleteUserSong = (id) => {
  return request({
    url: '/userSong/delete',
    method: 'post',
    data: { id },
  });
};
