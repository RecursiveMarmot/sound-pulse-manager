import { createRouter, createWebHistory } from 'vue-router';
import { useUserStore } from '@/store/user';

const routes = [
  {
    path: '/user/login',
    name: 'Login',
    component: () => import('@/views/user/Login.vue'),
    meta: { hideInMenu: true },
  },
  {
    path: '/user/register',
    name: 'Register',
    component: () => import('@/views/user/Register.vue'),
    meta: { hideInMenu: true },
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layout/BasicLayout.vue'),
    children: [
      {
        path: '/',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '控制台', icon: 'DashboardOutlined' },
      },
      {
        path: '/user-manage',
        name: 'UserManage',
        component: () => import('@/views/user/UserList.vue'),
        meta: { title: '用户管理', icon: 'UserOutlined' },
      },
      {
        path: '/song-manage',
        name: 'SongManage',
        component: () => import('@/views/song/SongList.vue'),
        meta: { title: '歌曲管理', icon: 'CustomerServiceOutlined' },
      },
      {
        path: '/artist-manage',
        name: 'ArtistManage',
        component: () => import('@/views/artist/ArtistList.vue'),
        meta: { title: '歌手管理', icon: 'TeamOutlined' },
      },
      {
        path: '/album-manage',
        name: 'AlbumManage',
        component: () => import('@/views/album/AlbumList.vue'),
        meta: { title: '专辑管理', icon: 'OrderedListOutlined' },
      },
      {
        path: '/playlist-manage',
        name: 'PlaylistManage',
        component: () => import('@/views/playlist/PlaylistList.vue'),
        meta: { title: '歌单管理', icon: 'UnorderedListOutlined' },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  let loginUser = userStore.loginUser;

  // If not logged in, try to fetch
  if (!loginUser) {
    await userStore.fetchLoginUser();
    loginUser = userStore.loginUser;
  }

  const whiteList = ['Login', 'Register'];

  if (!whiteList.includes(to.name) && !loginUser) {
    next({ name: 'Login' });
  } else if (whiteList.includes(to.name) && loginUser) {
    next({ name: 'Dashboard' });
  } else {
    next();
  }
});

export default router;
