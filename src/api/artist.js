import request from '@/utils/request';

/**
 * 歌手管理接口
 */
export const addArtist = (data) => {
  return request({
    url: '/artist/add',
    method: 'post',
    data,
  });
};

export const updateArtistProfile = (data) => {
  return request({
    url: '/artist/update/profile',
    method: 'post',
    data,
  });
};

export const updateArtistAvatar = (id, avatarFile) => {
  const formData = new FormData();
  formData.append('avatar', avatarFile);
  return request({
    url: `/artist/update/avatar?id=${id}`,
    method: 'post',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const deleteArtist = (id) => {
  return request({
    url: '/artist/delete',
    method: 'post',
    data: { id },
  });
};

export const listArtistVOByPage = (data) => {
  return request({
    url: '/artist/list/page/vo',
    method: 'post',
    data,
  });
};

export const getArtistVOById = (id) => {
  return request({
    url: '/artist/get/vo',
    method: 'get',
    params: { id },
  });
};
