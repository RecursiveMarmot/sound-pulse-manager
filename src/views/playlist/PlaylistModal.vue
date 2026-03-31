<template>
  <a-modal
    :visible="visible"
    :title="record ? '编辑歌单' : '新增歌单'"
    @ok="handleOk"
    @cancel="$emit('update:visible', false)"
    :confirmLoading="loading"
  >
    <a-form :model="formState" layout="vertical" ref="formRef">
      <a-form-item label="歌单名称" name="playlistName" :rules="[{ required: true }]">
        <a-input v-model:value="formState.playlistName" />
      </a-form-item>
      <a-form-item label="创建者ID" name="userId" :rules="[{ required: true }]">
        <a-input-number v-model:value="formState.userId" style="width: 100%" placeholder="请输入创建者用户ID" />
      </a-form-item>
      <a-form-item label="封面地址" name="coverUrl">
        <a-input v-model:value="formState.coverUrl" placeholder="http://..." />
      </a-form-item>
      <a-form-item label="描述" name="description">
        <a-textarea v-model:value="formState.description" :rows="3" />
      </a-form-item>
      <a-form-item label="标签" name="tags">
        <a-input v-model:value="formState.tags" placeholder="多个标签用逗号分隔" />
      </a-form-item>
      <a-form-item label="是否公开" name="isPublic">
        <a-switch v-model:checked="formState.isPublic" :unCheckedValue="0" :checkedValue="1" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import { addPlaylist, updatePlaylist } from '@/api/playlist';
import { message } from 'ant-design-vue';

const props = defineProps({
  visible: Boolean,
  record: Object,
});
const emit = defineEmits(['update:visible', 'success']);

const loading = ref(false);
const formRef = ref();

const formState = reactive({
  playlistName: '',
  userId: undefined,
  coverUrl: '',
  description: '',
  tags: '',
  isPublic: 1,
});

watch(() => props.visible, (val) => {
  if (val && props.record) {
    Object.assign(formState, props.record);
  } else if (val) {
    Object.assign(formState, { playlistName: '', userId: undefined, coverUrl: '', description: '', tags: '', isPublic: 1 });
  }
});

const handleOk = async () => {
  try {
    await formRef.value.validate();
    loading.value = true;
    if (props.record) {
      await updatePlaylist({ ...formState, id: props.record.id });
    } else {
      await addPlaylist(formState);
    }
    message.success('操作成功');
    emit('success');
    emit('update:visible', false);
  } catch (err) {
  } finally {
    loading.value = false;
  }
};
</script>
