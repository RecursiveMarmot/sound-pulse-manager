<template>
  <div class="playlist-list">
    <div class="table-header" style="display: flex; justify-content: space-between">
      <a-form layout="inline" @finish="handleSearch">
        <a-form-item label="歌单名">
          <a-input v-model:value="searchParams.playlistName" placeholder="请输入歌单名" />
        </a-form-item>
        <a-form-item label="标签">
          <a-input v-model:value="searchParams.tags" placeholder="请输入标签" />
        </a-form-item>
        <a-form-item label="公开状态">
          <a-select v-model:value="searchParams.isPublic" style="width: 120px" allow-clear placeholder="请选择">
            <a-select-option :value="1">公开</a-select-option>
            <a-select-option :value="0">私有</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit">搜索</a-button>
        </a-form-item>
      </a-form>
      <a-button type="primary" @click="handleAdd">新增歌单</a-button>
    </div>
    <a-table
      :columns="columns"
      :data-source="playlistList"
      :loading="loading"
      :pagination="pagination"
      row-key="id"
      style="margin-top: 24px"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'coverUrl'">
          <a-image :src="record.coverUrl" :width="50" />
        </template>
        <template v-else-if="column.key === 'isPublic'">
          <a-tag :color="record.isPublic === 1 ? 'green' : 'orange'">
            {{ record.isPublic === 1 ? '公开' : '私有' }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a @click="handleDetail(record)">详情</a>
          <a-divider type="vertical" />
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical" />
          <a-popconfirm
            title="确定要删除这个歌单吗？"
            @confirm="handleDelete(record)"
          >
            <a style="color: red">删除</a>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
    <playlist-modal v-model:visible="modalVisible" :record="currentRecord" @success="loadData" />
    <a-modal v-model:visible="detailModalVisible" title="歌单歌曲列表" width="800px" @cancel="closeDetailModal" :footer="null">
      <div style="margin-bottom: 16px;">
        <a-button type="primary" @click="openAddSongModal">添加歌曲</a-button>
      </div>
      <a-table
        :columns="songColumns"
        :data-source="songList"
        :loading="detailLoading"
        row-key="id"
        :pagination="false"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'coverUrl'">
            <a-image :src="record.coverUrl" :width="50" />
          </template>
          <template v-else-if="column.key === 'songUrl'">
            <audio v-if="record.songUrl" :src="record.songUrl" controls style="height: 32px; max-width: 250px;"></audio>
            <span v-else>无音频</span>
          </template>
        </template>
      </a-table>
    </a-modal>
    <a-modal v-model:visible="addSongModalVisible" title="添加歌曲到歌单" width="800px" @cancel="closeAddSongModal" :footer="null">
      <div style="margin-bottom: 16px;">
        <a-form layout="inline" @finish="loadAllSongs">
          <a-form-item label="歌曲名">
             <a-input v-model:value="allSongSearchParams.songName" placeholder="请输入歌曲名" />
          </a-form-item>
          <a-form-item>
             <a-button type="primary" html-type="submit">搜索</a-button>
          </a-form-item>
        </a-form>
      </div>
      <a-table
        :columns="addSongColumns"
        :data-source="allSongList"
        :loading="allSongLoading"
        :pagination="allSongPagination"
        @change="handleAddSongTableChange"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'coverUrl'">
            <a-image :src="record.coverUrl" :width="50" />
          </template>
          <template v-else-if="column.key === 'action'">
            <a-button type="link" @click="doAddSong(record)">添加</a-button>
          </template>
        </template>
      </a-table>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { deletePlaylist, listPlaylistVOByPage, getSongsByPlaylistId, addPlaylistSong } from '@/api/playlist';
import { listSongVOByPage } from '@/api/song';
import { message } from 'ant-design-vue';
import PlaylistModal from './PlaylistModal.vue';

const loading = ref(false);
const modalVisible = ref(false);
const currentRecord = ref(null);
const playlistList = ref([]);
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
});

const detailModalVisible = ref(false);
const detailLoading = ref(false);
const songList = ref([]);
const currentPlaylistId = ref(null);

const addSongModalVisible = ref(false);
const allSongLoading = ref(false);
const allSongList = ref([]);
const allSongPagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
});
const allSongSearchParams = reactive({
  songName: '',
});

const addSongColumns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '封面', key: 'coverUrl' },
  { title: '歌曲名', dataIndex: 'songName', key: 'songName' },
  { title: '歌手', dataIndex: 'artistName', key: 'artistName' },
  { title: '操作', key: 'action' },
];

const songColumns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '封面', key: 'coverUrl' },
  { title: '歌曲名', dataIndex: 'songName', key: 'songName' },
  { title: '歌手', dataIndex: 'artistName', key: 'artistName' },
  { title: '时长(s)', dataIndex: 'duration', key: 'duration' },
  { title: '播放', key: 'songUrl' },
];

const searchParams = reactive({
  playlistName: '',
  tags: '',
  isPublic: undefined,
});

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '封面', key: 'coverUrl' },
  { title: '歌单名', dataIndex: 'playlistName', key: 'playlistName' },
  { title: '作者ID', dataIndex: 'userId', key: 'userId' },
  { title: '歌曲数', dataIndex: 'songCount', key: 'songCount' },
  { title: '播放量', dataIndex: 'playCount', key: 'playCount' },
  { title: '状态', key: 'isPublic' },
  { title: '操作', key: 'action' },
];

const loadData = async () => {
  loading.value = true;
  try {
    const res = await listPlaylistVOByPage({
      ...searchParams,
      current: pagination.current,
      pageSize: pagination.pageSize,
    });
    playlistList.value = res.records;
    pagination.total = res.total;
  } catch (error) {
  } finally {
    loading.value = false;
  }
};

onMounted(loadData);

const handleSearch = () => {
  pagination.current = 1;
  loadData();
};

const handleAdd = () => {
  currentRecord.value = null;
  modalVisible.value = true;
};

const handleEdit = (record) => {
  currentRecord.value = record;
  modalVisible.value = true;
};

const handleDelete = async (record) => {
  try {
    await deletePlaylist(record.id);
    message.success('删除成功');
    loadData();
  } catch (error) {
  }
};

const handleDetail = async (record) => {
  currentPlaylistId.value = record.id;
  detailModalVisible.value = true;
  detailLoading.value = true;
  try {
    const res = await getSongsByPlaylistId(record.id);
    songList.value = res || [];
  } catch (error) {
    message.error('获取歌曲列表失败');
  } finally {
    detailLoading.value = false;
  }
};

const closeDetailModal = () => {
  detailModalVisible.value = false;
  songList.value = [];
  currentPlaylistId.value = null;
};

const loadAllSongs = async () => {
  allSongLoading.value = true;
  try {
    const res = await listSongVOByPage({
      ...allSongSearchParams,
      current: allSongPagination.current,
      pageSize: allSongPagination.pageSize,
    });
    allSongList.value = res.records;
    allSongPagination.total = res.total;
  } catch (error) {
  } finally {
    allSongLoading.value = false;
  }
};

const handleAddSongTableChange = (pag) => {
  allSongPagination.current = pag.current;
  loadAllSongs();
};

const openAddSongModal = () => {
  addSongModalVisible.value = true;
  allSongPagination.current = 1;
  loadAllSongs();
};

const closeAddSongModal = () => {
  addSongModalVisible.value = false;
};

const doAddSong = async (record) => {
  try {
    await addPlaylistSong({
      playlistId: currentPlaylistId.value,
      songId: record.id,
    });
    message.success('添加成功');
    // Refresh the songs in the current playlist
    const res = await getSongsByPlaylistId(currentPlaylistId.value);
    songList.value = res || [];
  } catch (error) {
  }
};
</script>
