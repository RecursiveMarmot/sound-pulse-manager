<template>
  <a-modal
    :visible="visible"
    title="编辑用户信息"
    @ok="handleOk"
    @cancel="$emit('update:visible', false)"
    :confirmLoading="loading"
  >
    <a-form :model="formState" layout="vertical" ref="formRef">
      <a-form-item label="用户昵称" name="userName" :rules="[{ required: true }]">
        <a-input v-model:value="formState.userName" />
      </a-form-item>
      <a-form-item label="用户角色" name="userRole">
        <a-select v-model:value="formState.userRole">
          <a-select-option value="user">User</a-select-option>
          <a-select-option value="admin">Admin</a-select-option>
          <a-select-option value="ban">Ban</a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item label="用户头像" name="userAvatar">
        <a-input v-model:value="formState.userAvatar" placeholder="URL" />
      </a-form-item>
      <a-form-item label="用户简介" name="userProfile">
        <a-textarea v-model:value="formState.userProfile" :rows="3" />
      </a-form-item>
      <a-form-item label="用户状态" name="status">
        <a-radio-group v-model:value="formState.status">
          <a-radio :value="0">正常</a-radio>
          <a-radio :value="1">封禁</a-radio>
        </a-radio-group>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import request from '@/utils/request';
import { message } from 'ant-design-vue';

const props = defineProps({
  visible: Boolean,
  record: Object,
});
const emit = defineEmits(['update:visible', 'success']);

const loading = ref(false);
const formRef = ref();

const formState = reactive({
  userName: '',
  userRole: 'user',
  userAvatar: '',
  userProfile: '',
  status: 0,
});

watch(() => props.visible, (val) => {
  if (val && props.record) {
    Object.assign(formState, props.record);
  }
});

const handleOk = async () => {
  try {
    await formRef.value.validate();
    loading.value = true;
    // Guessing /user/update endpoint based on pattern
    await request.post('/user/update', { ...formState, id: props.record.id });
    message.success('更新成功');
    emit('success');
    emit('update:visible', false);
  } catch (err) {
  } finally {
    loading.value = false;
  }
};
</script>
