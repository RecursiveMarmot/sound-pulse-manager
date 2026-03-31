import request from '@/utils/request';

/**
 * 专辑管理接口
 */
export const addAlbum = (data) => {
  return request({
    url: '/album/add',
    method: 'post',
    data,
  });
};

export const updateAlbum = (data) => {
  return request({
    url: '/album/update',
    method: 'post',
    data,
  });
};

export const deleteAlbum = (id) => {
  return request({
    url: '/album/delete',
    method: 'post',
    data: { id },
  });
};

export const getAlbumById = (id) => {
  return request({
    url: '/album/get',
    method: 'get',
    params: { id },
  });
};

export const listAlbumVOByPage = (data) => {
  return request({
    url: '/album/list/page/vo',
    method: 'post',
    data,
  });
};
