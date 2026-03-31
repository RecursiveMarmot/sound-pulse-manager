<template>
  <div class="album-list">
    <div class="table-header" style="display: flex; justify-content: space-between">
      <a-form layout="inline" @finish="handleSearch">
        <a-form-item label="专辑名">
          <a-input v-model:value="searchParams.albumName" placeholder="请输入专辑名" />
        </a-form-item>
        <a-form-item label="歌手名">
          <a-input v-model:value="searchParams.artistName" placeholder="请输入歌手名" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit">搜索</a-button>
        </a-form-item>
      </a-form>
      <a-button type="primary" @click="handleAdd">新增专辑</a-button>
    </div>
    <a-table
      :columns="columns"
      :data-source="albumList"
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
        <template v-else-if="column.key === 'action'">
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical" />
          <a-popconfirm
            title="确定要删除这张专辑吗？"
            @confirm="handleDelete(record)"
          >
            <a style="color: red">删除</a>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
    <album-modal v-model:visible="modalVisible" :record="currentRecord" @success="loadData" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { deleteAlbum, listAlbumVOByPage } from '@/api/album';
import { message } from 'ant-design-vue';
import AlbumModal from './AlbumModal.vue';

const loading = ref(false);
const modalVisible = ref(false);
const currentRecord = ref(null);
const albumList = ref([]);
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
});

const searchParams = reactive({
  albumName: '',
  artistName: '',
});

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '封面', key: 'coverUrl' },
  { title: '专辑名', dataIndex: 'albumName', key: 'albumName' },
  { title: '歌手', dataIndex: 'artistName', key: 'artistName' },
  { title: '歌曲数', dataIndex: 'songCount', key: 'songCount' },
  { title: '发行日期', dataIndex: 'releaseDate', key: 'releaseDate' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '操作', key: 'action' },
];

const loadData = async () => {
  loading.value = true;
  try {
    const res = await listAlbumVOByPage({
      ...searchParams,
      current: pagination.current,
      pageSize: pagination.pageSize,
    });
    albumList.value = res.records;
    pagination.total = res.total;
  } catch (error) {
    // Handle or use mock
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
  modalVisible.value = true;
};

const handleEdit = (record) => {
  currentRecord.value = record;
  modalVisible.value = true;
};

const handleDelete = async (record) => {
  try {
    await deleteAlbum(record.id);
    message.success('删除成功');
    loadData();
  } catch (error) {
  }
};
</script>
