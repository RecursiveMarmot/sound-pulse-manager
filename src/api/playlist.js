import request from '@/utils/request';

/**
 * 歌单管理接口
 */
export const addPlaylist = (data) => {
  return request({
    url: '/playlist/add',
    method: 'post',
    data,
  });
};

export const updatePlaylist = (data) => {
  return request({
    url: '/playlist/update',
    method: 'post',
    data,
  });
};

export const deletePlaylist = (id) => {
  return request({
    url: '/playlist/delete',
    method: 'post',
    data: { id },
  });
};

export const getPlaylistById = (id) => {
  return request({
    url: '/playlist/get',
    method: 'get',
    params: { id },
  });
};

export const listPlaylistVOByPage = (data) => {
  return request({
    url: '/playlist/list/page/vo',
    method: 'post',
    data,
  });
};

/**
 * 歌单-歌曲关联管理
 */
export const addPlaylistSong = (data) => {
  return request({
    url: '/playlistSong/add',
    method: 'post',
    data,
  });
};

export const deletePlaylistSong = (id) => {
  return request({
    url: '/playlistSong/delete',
    method: 'post',
    data: { id },
  });
};

export const getSongsByPlaylistId = (playlistId) => {
  return request({
    url: '/playlistSong/get/songs',
    method: 'get',
    params: { playlistId },
  });
};

/**
 * 用户-歌单关系管理
 */
export const addUserPlaylist = (data) => {
  return request({
    url: '/userPlaylist/add',
    method: 'post',
    data,
  });
};

export const deleteUserPlaylist = (id) => {
  return request({
    url: '/userPlaylist/delete',
    method: 'post',
    data: { id },
  });
};
