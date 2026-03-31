<template>
  <div class="dashboard">
    <a-typography-title :level="2">欢迎使用 SoundPulse Admin</a-typography-title>
    <a-row :gutter="16">
      <a-col :span="6">
        <a-card>
          <a-statistic title="今日新增用户" :value="112" />
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card>
          <a-statistic title="活跃歌曲" :value="1258" />
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card>
          <a-statistic title="总播放量" :value="9527" suffix="次" />
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card>
          <a-statistic title="服务器负载" :value="15" suffix="%" />
        </a-card>
      </a-col>
    </a-row>
    <div style="margin-top: 32px">
      <h3>系统动态</h3>
      <a-list :data-source="activities">
        <template #renderItem="{ item }">
          <a-list-item>
            <a-list-item-meta :description="item.time" :title="item.title">
              <template #avatar>
                <a-avatar src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" />
              </template>
            </a-list-item-meta>
          </a-list-item>
        </template>
      </a-list>
    </div>
  </div>
</template>

<script setup>
const activities = [
  { title: '管理员 飞羽 修改了歌曲《晴天》的信息', time: '10分钟前' },
  { title: '用户 123 收藏了歌单《每日推荐》', time: '30分钟前' },
  { title: '新歌手 周杰伦 已入驻平台', time: '1小时前' },
];
</script>
