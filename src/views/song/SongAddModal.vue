<template>
  <a-modal
    :visible="visible"
    :title="record ? '编辑歌曲' : '新增歌曲'"
    @ok="handleOk"
    @cancel="$emit('update:visible', false)"
    :confirmLoading="loading"
    width="600px"
  >
    <a-form :model="formState" layout="vertical" ref="formRef">
      <a-form-item label="歌曲名称" name="songName" :rules="[{ required: true }]">
        <a-input v-model:value="formState.songName" />
      </a-form-item>
      <a-form-item label="歌手" name="artistId" :rules="[{ required: true }]">
        <a-select
          v-model:value="formState.artistId"
          show-search
          placeholder="搜索歌手"
          :filter-option="false"
          @search="handleArtistSearch"
        >
          <a-select-option v-for="a in artistOptions" :key="a.id" :value="a.id">
            {{ a.artistName }}
          </a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item label="专辑" name="albumName">
        <a-input v-model:value="formState.albumName" />
      </a-form-item>
      <a-form-item label="歌词" name="lyrics">
        <a-textarea v-model:value="formState.lyrics" :rows="12" placeholder="请输入歌词..." />
      </a-form-item>
      <a-form-item label="音频文件" required>
        <a-upload
          :file-list="fileList"
          :before-upload="beforeUploadFile"
          :max-count="1"
          @remove="handleRemoveFile"
        >
          <a-button>
            <upload-outlined />
            选择文件
          </a-button>
        </a-upload>
      </a-form-item>
      <a-form-item label="封面图片" required>
        <a-upload
          list-type="picture-card"
          :file-list="coverList"
          :before-upload="beforeUploadCover"
          :max-count="1"
          @remove="handleRemoveCover"
        >
          <div v-if="coverList.length < 1">
            <plus-outlined />
            <div style="margin-top: 8px">上传</div>
          </div>
        </a-upload>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import { UploadOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { listArtistVOByPage } from '@/api/artist';
import { addSong, updateSong } from '@/api/song';
import { message } from 'ant-design-vue';

const props = defineProps({
  visible: Boolean,
  record: Object,
});
const emit = defineEmits(['update:visible', 'success']);

const loading = ref(false);
const formRef = ref();
const artistOptions = ref([]);
const fileList = ref([]);
const coverList = ref([]);

const formState = reactive({
  songName: '',
  artistId: undefined,
  albumName: '',
  lyrics: '',
});

const fetchArtists = async (val) => {
  const res = await listArtistVOByPage({ artistName: val, pageSize: 20 });
  artistOptions.value = res.records;
};

watch(() => props.visible, (val) => {
  if (val) {
    fetchArtists(); // Load initial artist list
    if (props.record) {
      Object.assign(formState, {
        songName: props.record.songName,
        artistId: props.record.artistId,
        albumName: props.record.albumName,
        lyrics: props.record.lyrics,
      });
      // Ensure the current artist is in the options or at least selected correctly
      // if artistId is present but not in the searched list, 
      // Ant Design Vue's a-select usually shows the value (ID) unless 
      // we add it to the options.
      if (props.record.artistId && props.record.artistName) {
        if (!artistOptions.value.find(a => a.id === props.record.artistId)) {
          artistOptions.value.push({
            id: props.record.artistId,
            artistName: props.record.artistName
          });
        }
      }
    } else {
      Object.assign(formState, { songName: '', artistId: undefined, albumName: '', lyrics: '' });
      fileList.value = [];
      coverList.value = [];
    }
  }
});

const handleArtistSearch = (val) => {
  fetchArtists(val);
};

const beforeUploadFile = (file) => {
  fileList.value = [file];
  return false;
};
const handleRemoveFile = () => {
  fileList.value = [];
};

const beforeUploadCover = (file) => {
  coverList.value = [file];
  return false;
};
const handleRemoveCover = () => {
  coverList.value = [];
};

const handleOk = async () => {
  try {
    await formRef.value.validate();
    loading.value = true;
    
    if (props.record) {
      await updateSong({ ...formState, id: props.record.id });
    } else {
      if (fileList.value.length === 0 || coverList.value.length === 0) {
        message.error('请上传音频文件和封面图片');
        loading.value = false;
        return;
      }
      const formData = new FormData();
      formData.append('songInfo', new Blob([JSON.stringify(formState)], { type: 'application/json' }));
      formData.append('file', fileList.value[0]);
      formData.append('cover-file', coverList.value[0]);
      await addSong(formData);
    }
    
    message.success('操作成功');
    emit('success');
    emit('update:visible', false);
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>
