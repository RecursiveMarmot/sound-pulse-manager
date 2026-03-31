<template>
  <a-modal
    :open="visible"
    title="编辑歌手简介"
    @ok="handleOk"
    @cancel="$emit('update:visible', false)"
    :confirmLoading="loading"
  >
    <a-form :model="formState" layout="vertical" ref="formRef">
      <a-form-item label="歌手名" name="artistName" :rules="[{ required: true, message: '请输入歌手名' }]">
        <a-input v-model:value="formState.artistName" />
      </a-form-item>
      <a-form-item label="所属地区" name="region">
        <a-select v-model:value="formState.region">
          <a-select-option value="华语">华语</a-select-option>
          <a-select-option value="欧美">欧美</a-select-option>
          <a-select-option value="日韩">日韩</a-select-option>
          <a-select-option value="其他">其他</a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item label="歌手简介" name="artistProfile">
        <a-textarea v-model:value="formState.artistProfile" :rows="4" placeholder="请输入歌手简介" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import { updateArtistProfile } from '@/api/artist';
import { message } from 'ant-design-vue';

const props = defineProps({
  visible: Boolean,
  record: Object,
});
const emit = defineEmits(['update:visible', 'success']);

const loading = ref(false);
const formRef = ref();

const formState = reactive({
  artistName: '',
  region: '华语',
  artistProfile: '',
});

watch(
  () => props.visible,
  (val) => {
    if (val && props.record) {
      formState.artistName = props.record.artistName || '';
      formState.region = props.record.region || '华语';
      formState.artistProfile = props.record.artistProfile || '';
    }
  }
);

const handleOk = async () => {
  try {
    await formRef.value.validate();
    loading.value = true;
    await updateArtistProfile({ ...formState, id: props.record.id });
    message.success('更新成功');
    emit('success');
    emit('update:visible', false);
  } catch (err) {
    // validation or request error
  } finally {
    loading.value = false;
  }
};
</script>
