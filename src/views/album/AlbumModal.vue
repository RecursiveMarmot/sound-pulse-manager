<template>
  <a-modal
    :visible="visible"
    :title="record ? '编辑专辑' : '新增专辑'"
    @ok="handleOk"
    @cancel="$emit('update:visible', false)"
    :confirmLoading="loading"
  >
    <a-form :model="formState" layout="vertical" ref="formRef">
      <a-form-item label="专辑名" name="albumName" :rules="[{ required: true }]">
        <a-input v-model:value="formState.albumName" />
      </a-form-item>
      <a-form-item label="歌手" name="artistId" :rules="[{ required: true }]">
        <a-select
          v-model:value="formState.artistId"
          show-search
          placeholder="选择歌手"
          :filter-option="false"
          @search="handleArtistSearch"
        >
          <a-select-option v-for="a in artistOptions" :key="a.id" :value="a.id">
            {{ a.artistName }}
          </a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item label="封面地址" name="coverUrl">
        <a-input v-model:value="formState.coverUrl" placeholder="http://..." />
      </a-form-item>
      <a-form-item label="发行日期" name="releaseDate">
        <a-date-picker 
          v-model:value="formState.releaseDate" 
          value-format="YYYY-MM-DD HH:mm:ss" 
          style="width: 100%" 
        />
      </a-form-item>
      <a-form-item label="专辑描述" name="description">
        <a-textarea v-model:value="formState.description" :rows="3" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import { addAlbum, updateAlbum } from '@/api/album';
import { listArtistVOByPage } from '@/api/artist';
import { message } from 'ant-design-vue';

const props = defineProps({
  visible: Boolean,
  record: Object,
});
const emit = defineEmits(['update:visible', 'success']);

const loading = ref(false);
const formRef = ref();
const artistOptions = ref([]);

const formState = reactive({
  albumName: '',
  artistId: undefined,
  artistName: '',
  coverUrl: '',
  description: '',
  releaseDate: null,
});

watch(() => props.visible, (val) => {
  if (val && props.record) {
    Object.assign(formState, props.record);
    // Option list doesn't have the initial artist unless we fetched, but the record has artistId and artistName
    // Add current artist to options so it displays correctly
    if (props.record.artistId && props.record.artistName) {
      if (!artistOptions.value.find(a => a.id === props.record.artistId)) {
        artistOptions.value.push({
          id: props.record.artistId,
          artistName: props.record.artistName
        });
      }
    }
  } else if (val) {
    Object.assign(formState, { albumName: '', artistId: undefined, artistName: '', coverUrl: '', description: '', releaseDate: null });
  }
});

const handleArtistSearch = async (val) => {
  if (!val) return;
  const res = await listArtistVOByPage({ artistName: val, pageSize: 20 });
  artistOptions.value = res.records;
};

const handleOk = async () => {
  try {
    await formRef.value.validate();
    loading.value = true;
    
    // Auto-fill artistName if artistId exists
    const selectedArtist = artistOptions.value.find(a => a.id === formState.artistId);
    if (selectedArtist) {
      formState.artistName = selectedArtist.artistName;
    }
    
    if (props.record) {
      await updateAlbum({ ...formState, id: props.record.id });
    } else {
      await addAlbum(formState);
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
