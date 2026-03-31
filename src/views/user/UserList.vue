<template>
  <div class="user-list">
    <div class="table-header">
      <a-form layout="inline" @finish="handleSearch">
        <a-form-item label="用户名">
          <a-input v-model:value="searchParams.userName" placeholder="请输入用户名" />
        </a-form-item>
        <a-form-item label="角色">
          <a-select v-model:value="searchParams.userRole" style="width: 120px" placeholder="请选择">
            <a-select-option value="user">User</a-select-option>
            <a-select-option value="admin">Admin</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit">搜索</a-button>
        </a-form-item>
      </a-form>
    </div>
    <a-table
      :columns="columns"
      :data-source="userList"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
      row-key="id"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'userAvatar'">
          <a-avatar :src="record.userAvatar" />
        </template>
        <template v-else-if="column.key === 'status'">
          <a-tag :color="record.status === 0 ? 'green' : 'red'">
            {{ record.status === 0 ? '正常' : '封禁' }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a @click="handleEdit(record)">编辑</a>
          <a-divider type="vertical" />
          <a-popconfirm
            title="确定要封禁该用户吗？"
            @confirm="handleBan(record)"
          >
            <a style="color: red">封禁</a>
          </a-popconfirm>
        </template>
      </template>
    </a-table>
    <user-edit-modal v-model:visible="editModalVisible" :record="currentRecord" @success="loadData" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { listUserVOByPage } from '@/api/user';
import UserEditModal from './UserEditModal.vue';

const loading = ref(false);
const editModalVisible = ref(false);
const currentRecord = ref(null);
const userList = ref([]);
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
});

const searchParams = reactive({
  userName: '',
  userRole: undefined,
});

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id' },
  { title: '头像', key: 'userAvatar' },
  { title: '用户名', dataIndex: 'userName', key: 'userName' },
  { title: '角色', dataIndex: 'userRole', key: 'userRole' },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime' },
  { title: '状态', key: 'status' },
  { title: '操作', key: 'action' },
];

const loadData = async () => {
  loading.value = true;
  try {
    const res = await listUserVOByPage({
      ...searchParams,
      current: pagination.current,
      pageSize: pagination.pageSize,
    });
    userList.value = res.records;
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

const handleEdit = (record) => {
  currentRecord.value = record;
  editModalVisible.value = true;
};

const handleBan = (record) => {
  console.log('Ban user', record);
};
</script>

<style scoped>
.table-header {
  margin-bottom: 24px;
}
</style>
