<template>
  <div class="artist-list">
    <div class="table-header" style="display: flex; justify-content: space-between">
      <a-form layout="inline" @finish="handleSearch">
        <a-form-item label="歌手名">
          <a-input v-model:value="searchParams.artistName" placeholder="请输入歌手名" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit">搜索</a-button>
        </a-form-item>
      </a-form>
      <a-button type="primary" @click="handleAdd">新增歌手</a-button>
    </div>

    <!-- 新增歌手弹窗 -->
    <artist-add-modal v-model:visible="addModalVisible" @success="loadData" />

    <!-- 编辑简介弹窗 -->
    <artist-edit-modal v-model:visible="editModalVisible" :record="currentRecord" @success="loadData" />

    <!-- 更换头像弹窗 -->
    <artist-avatar-modal v-model:visible="avatarModalVisible" :record="currentRecord" @success="loadData" />

    <a-table
      :columns="columns"
      :data-source="artistList"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
      row-key="id"
      style="margin-top: 24px"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'artistAvatar'">
          <a-avatar :src="record.artistAvatar" :size="40" />
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a @click="handleEditProfile(record)">编辑简介</a>
            <a-divider type="vertical" />
            <a @click="handleEditAvatar(record)">更换头像</a>
            <a-divider type="vertical" />
            <a-popconfirm
              title="确定要删除这位歌手吗？"
              @confirm="handleDelete(record)"
            >
              <a style="color: red">删除</a>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { listArtistVOByPage, deleteArtist } from '@/api/artist';
import { message } from 'ant-design-vue';
import ArtistAddModal from './ArtistAddModal.vue';
import ArtistEditModal from './ArtistEditModal.vue';
import ArtistAvatarModal from './ArtistAvatarModal.vue';

const loading = ref(false);
const addModalVisible = ref(false);
const editModalVisible = ref(false);
const avatarModalVisible = ref(false);
const currentRecord = ref(null);
const artistList = ref([]);
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
});

const searchParams = reactive({
  artistName: '',
});

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '头像', key: 'artistAvatar' },
  { title: '歌手名', dataIndex: 'artistName', key: 'artistName' },
  { title: '地区', dataIndex: 'region', key: 'region' },
  { title: '简介', dataIndex: 'artistProfile', key: 'artistProfile', ellipsis: true },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action', width: 220 },
];

const loadData = async () => {
  loading.value = true;
  try {
    const res = await listArtistVOByPage({
      ...searchParams,
      current: pagination.current,
      pageSize: pagination.pageSize,
    });
    artistList.value = res.records;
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
  addModalVisible.value = true;
};

const handleEditProfile = (record) => {
  currentRecord.value = record;
  editModalVisible.value = true;
};

const handleEditAvatar = (record) => {
  currentRecord.value = record;
  avatarModalVisible.value = true;
};

const handleDelete = async (record) => {
  try {
    await deleteArtist(record.id);
    message.success('删除成功');
    loadData();
  } catch (error) {
    // Error handled
  }
};
</script>
