<template>
  <div class="song-list">
    <div class="table-header" style="display: flex; justify-content: space-between">
      <a-form layout="inline" @finish="handleSearch">
        <a-form-item label="歌曲名">
          <a-input v-model:value="searchParams.songName" placeholder="请输入歌曲名" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit">搜索</a-button>
        </a-form-item>
      </a-form>
      <a-button type="primary" @click="handleAdd">新增歌曲</a-button>
    </div>
    <song-add-modal v-model:visible="addModalVisible" :record="currentRecord" @success="loadData" />
    <a-table
      :columns="columns"
      :data-source="songList"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
      row-key="id"
      style="margin-top: 24px"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'coverUrl'">
          <a-image :src="record.coverUrl" :width="50" />
        </template>
        <template v-else-if="column.key === 'songUrl'">
          <audio v-if="record.songUrl" :src="record.songUrl" controls style="height: 32px; max-width: 250px;"></audio>
          <span v-else>无音频</span>
        </template>
        <template v-else-if="column.key === 'action'">
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical" />
          <a-popconfirm
            title="确定要删除这首歌吗？"
            @confirm="handleDelete(record)"
          >
            <a style="color: red">删除</a>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { listSongVOByPage, deleteSong } from '@/api/song';
import { message } from 'ant-design-vue';
import SongAddModal from './SongAddModal.vue';

const loading = ref(false);
const addModalVisible = ref(false);
const currentRecord = ref(null);
const songList = ref([]);
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
});

const searchParams = reactive({
  songName: '',
});

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '封面', key: 'coverUrl' },
  { title: '歌曲名', dataIndex: 'songName', key: 'songName' },
  { title: '歌手', dataIndex: 'artistName', key: 'artistName' },
  { title: '专辑', dataIndex: 'albumName', key: 'albumName' },
  { title: '时长(s)', dataIndex: 'duration', key: 'duration' },
  { title: '播放', key: 'songUrl' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action' },
];

const loadData = async () => {
  loading.value = true;
  try {
    const res = await listSongVOByPage({
      ...searchParams,
      current: pagination.current,
      pageSize: pagination.pageSize,
    });
    songList.value = res.records;
    pagination.total = res.total;
  } catch (error) {
    // Error handled by interceptor
  } finally {
    loading.value = false;
  }
};

onMounted(loadData);

const handleSearch = () => {
  pagination.current = 1;
  loadData();
};

const handleTableChange = (pag) => {
  pagination.current = pag.current;
  loadData();
};

const handleAdd = () => {
  currentRecord.value = null;
  addModalVisible.value = true;
};

const handleEdit = (record) => {
  currentRecord.value = record;
  addModalVisible.value = true;
};

const handleDelete = async (record) => {
  try {
    await deleteSong(record.id);
    message.success('删除成功');
    loadData();
  } catch (error) {
    // Error handled
  }
};
</script>
