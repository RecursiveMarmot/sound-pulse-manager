<template>
  <a-modal
    :open="visible"
    title="更换歌手头像"
    @ok="handleOk"
    @cancel="$emit('update:visible', false)"
    :confirmLoading="loading"
  >
    <div style="text-align: center; margin-bottom: 16px">
      <a-avatar :src="previewUrl || record?.artistAvatar" :size="80" />
    </div>
    <a-upload
      :show-upload-list="false"
      :before-upload="beforeUpload"
      accept="image/*"
    >
      <a-button>
        <upload-outlined />
        选择图片
      </a-button>
      <span v-if="selectedFile" style="margin-left: 8px; color: #666">
        {{ selectedFile.name }}
      </span>
    </a-upload>
    <div style="margin-top: 8px; color: #999; font-size: 12px">
      支持 JPG、PNG、GIF 格式，建议尺寸 200×200 px
    </div>
  </a-modal>
</template>

<script setup>
import { ref, watch } from 'vue';
import { UploadOutlined } from '@ant-design/icons-vue';
import { updateArtistAvatar } from '@/api/artist';
import { message } from 'ant-design-vue';

const props = defineProps({
  visible: Boolean,
  record: Object,
});
const emit = defineEmits(['update:visible', 'success']);

const loading = ref(false);
const selectedFile = ref(null);
const previewUrl = ref('');

watch(
  () => props.visible,
  (val) => {
    if (!val) {
      selectedFile.value = null;
      previewUrl.value = '';
    }
  }
);

const beforeUpload = (file) => {
  selectedFile.value = file;
  previewUrl.value = URL.createObjectURL(file);
  return false; // prevent auto-upload
};

const handleOk = async () => {
  if (!selectedFile.value) {
    message.warning('请先选择一张图片');
    return;
  }
  try {
    loading.value = true;
    await updateArtistAvatar(props.record.id, selectedFile.value);
    message.success('头像更新成功');
    emit('success');
    emit('update:visible', false);
  } catch (err) {
    // error handled by request interceptor
  } finally {
    loading.value = false;
  }
};
</script>
