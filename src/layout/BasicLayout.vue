<template>
  <a-layout style="min-height: 100vh">
    <a-layout-sider v-model:collapsed="collapsed" collapsible>
      <div class="logo">
        <img src="/favicon.svg" alt="logo" />
        <span v-if="!collapsed" class="title">SoundPulse</span>
      </div>
      <a-menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline">
        <a-menu-item key="Dashboard" @click="router.push('/')">
          <dashboard-outlined />
          <span>控制台</span>
        </a-menu-item>
        <a-menu-item key="UserManage" @click="router.push('/user-manage')">
          <user-outlined />
          <span>用户管理</span>
        </a-menu-item>
        <a-menu-item key="SongManage" @click="router.push('/song-manage')">
          <customer-service-outlined />
          <span>歌曲管理</span>
        </a-menu-item>
        <a-menu-item key="ArtistManage" @click="router.push('/artist-manage')">
          <team-outlined />
          <span>歌手管理</span>
        </a-menu-item>
        <a-menu-item key="AlbumManage" @click="router.push('/album-manage')">
          <ordered-list-outlined />
          <span>专辑管理</span>
        </a-menu-item>
        <a-menu-item key="PlaylistManage" @click="router.push('/playlist-manage')">
          <unordered-list-outlined />
          <span>歌单管理</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="background: #fff; padding: 0 24px; display: flex; justify-content: flex-end; align-items: center">
        <a-dropdown>
          <a class="ant-dropdown-link" @click.prevent>
            <a-avatar :src="userStore.loginUser?.userAvatar" />
            <span style="margin-left: 8px">{{ userStore.loginUser?.userName || 'User' }}</span>
          </a>
          <template #overlay>
            <a-menu>
              <a-menu-item @click="handleLogout">退出登录</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </a-layout-header>
      <a-layout-content style="margin: 0 16px">
        <a-breadcrumb style="margin: 16px 0">
          <a-breadcrumb-item>Admin</a-breadcrumb-item>
          <a-breadcrumb-item>{{ selectedKeys[0] }}</a-breadcrumb-item>
        </a-breadcrumb>
        <div :style="{ padding: '24px', background: '#fff', minHeight: '360px' }">
          <router-view />
        </div>
      </a-layout-content>
      <a-layout-footer style="text-align: center">
        SoundPulse Admin ©2026 Created by DeepMind Antigravity
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { ref, watchEffect } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUserStore } from '@/store/user';
import {
  DashboardOutlined,
  UserOutlined,
  CustomerServiceOutlined,
  TeamOutlined,
  OrderedListOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons-vue';

const collapsed = ref(false);
const selectedKeys = ref(['Dashboard']);
const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

watchEffect(() => {
  if (route.name) {
    selectedKeys.value = [route.name];
  }
});

const handleLogout = async () => {
  await userStore.logout();
  router.push('/user/login');
};
</script>

<style scoped>
.logo {
  height: 32px;
  margin: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo img {
  height: 100%;
}
.title {
  color: white;
  font-size: 18px;
  font-weight: bold;
  margin-left: 10px;
}
</style>
